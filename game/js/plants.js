// Everything knee-high: grass that follows the player, ferns, rocks and glowcaps.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { FALLS, HALF, PLACES, SIZE, addSolid, fbm, heightAt, mix, noise, pathAt, random, riverAt, slopeAt, smooth, solidsNear } from './world.js';
import { ROCK, WAYS, along, rockAt } from './deep.js';
import { MOTHER, OLD } from './old.js';
import { CLOSE_GLSL, HER_GLSL, NOISE_GLSL, STEPS_GLSL, SUN, SWAY_GLSL, patch } from './shading.js';
import { HEIGHT_GLSL, ground } from './terrain.js';
import { fields, scatter } from './scatter.js';
import { fern, frondPicture } from './ferns.js';
import { allBarks, barkNear } from './forest.js';

const TAU = Math.PI * 2;
export const eye = { value: new THREE.Vector2() };
export const feet = { value: new THREE.Vector3() };

/**
 * A patch of grass that wraps around the camera, planted entirely on the GPU.
 * `from`: nothing grows nearer than this; a second, plainer patch takes over there and reaches much further.
 */
export function addGrass(scene, { count, reach, blades = 7, from = 0, broad = 1 }) {
  const rnd = random(8), position = [], normal = [], tip = [], ear = [], edge = [], index = [], lite = [], plain = blades < 7;
  for (let b = 0; b < blades; b++) {
    const a = b / blades * TAU + rnd() * 0.6, d = (0.04 + rnd() * 0.22) * (plain ? 2.2 : 1), x = Math.cos(a) * d, z = Math.sin(a) * d;
    const face = rnd() * TAU, wide = (0.011 + rnd() * 0.008) * broad, tall = 0.26 + rnd() * 0.32, lean = 0.1 + rnd() * 0.2;
    const sx = Math.cos(face) * wide, sz = Math.sin(face) * wide, lx = Math.cos(a) * lean, lz = Math.sin(a) * lean;
    const base = position.length / 3;
    for (const [s, w] of plain ? [[0, 1], [1, 0]] : [[0, 0.85], [0.36, 1], [0.7, 0.68], [1, 0]]) {
      const ox = x + lx * s * s, oz = z + lz * s * s, y = tall * s * (1 - 0.12 * s);
      for (const side of w ? [-1, 1] : [0]) {
        position.push(ox + sx * w * side, y, oz + sz * w * side);
        normal.push(lx * 0.8 + sx / wide * side * 0.55, 1, lz * 0.8 + sz / wide * side * 0.55); // each blade a little hollow, so its two halves catch the light differently
        tip.push(s);
        ear.push(0);
        edge.push(side);
      }
    }
    if (plain) index.push(base, base + 1, base + 2);
    else { index.push(base, base + 1, base + 3, base, base + 3, base + 2, base + 2, base + 3, base + 5, base + 2, base + 5, base + 4, base + 4, base + 5, base + 6); lite.push(base, base + 1, base + 6); }
  }
  // One stalk in seed, which only some tufts bring up.
  if (!plain) for (const turn of [0, 1.57]) {
    const base = position.length / 3, cx = Math.cos(turn), cz = Math.sin(turn);
    for (const [y, w] of [[0, 0.004], [0.6, 0.0035], [0.66, 0.0145], [0.88, 0.0085]]) for (const side of [-1, 1]) {
      const bow = 0.16 * (y / 0.86) ** 2.2;
      edge.push(side);
      position.push(bow + cx * w * side, y, bow * 0.5 + cz * w * side); normal.push(cx * side * 0.4, 1, cz * side * 0.4); tip.push(y / 0.86); ear.push(y > 0.6 ? 2 : 1);
    }
    for (let k = 0; k < 3; k++) { const b = base + k * 2; index.push(b, b + 1, b + 3, b, b + 3, b + 2); if (!turn) lite.push(b, b + 1, b + 3, b, b + 3, b + 2); }
  }
  const shared = { edge: new THREE.Float32BufferAttribute(edge, 1), ear: new THREE.Float32BufferAttribute(ear, 1), position: new THREE.Float32BufferAttribute(position, 3), normal: new THREE.Float32BufferAttribute(normal, 3), tip: new THREE.Float32BufferAttribute(tip, 1) };
  const shapes = [index, plain ? index : lite].map(list => new THREE.Uint16BufferAttribute(list, 1));

  const width = reach * 2;
  const material = patch(new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.9, envMapIntensity: 0.75 }), `grass${from}`, shader => {
    Object.assign(shader.uniforms, { uHeights: ground.heights, uGround: ground.map, uEye: eye, uFeet: feet });
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        attribute float tip, ear, edge; varying vec2 vEar; attribute vec4 spot; uniform vec2 uEye; uniform vec3 uFeet; uniform sampler2D uGround;
        varying float vTip; varying vec3 vTone;
        float drift2(vec2 p){ return .5 + .25 * (sin(p.x * .21 + 2.1 * sin(p.y * .13)) + sin(p.y * .27 + 1.7 * sin(p.x * .17 + 1.))); }
        ${HEIGHT_GLSL} ${SWAY_GLSL} ${STEPS_GLSL} uniform float uNight; varying float vLit2;`)
      .replace('#include <begin_vertex>', `
        const float W = ${width.toFixed(1)};
        vec2 at = mod(spot.xy * W - uEye, W) - W * .5 + uEye;
        vec4 g = texture2D(uGround, (at + ${HALF.toFixed(1)}) / ${SIZE.toFixed(1)});
        float far = smoothstep(W * .5, W * .3, length(at - uEye))${from ? ` * smoothstep(${(from * 0.75).toFixed(1)}, ${(from * 1.15).toFixed(1)}, length(at - uEye))` : ''};
        float grow = smoothstep(spot.z * .8, spot.z * .8 + .25, g.a) * far * (.55 + spot.w * .75) * step(max(abs(at.x), abs(at.y)), 198.) * smoothstep(9., 4., uFeet.y - landHeight(uEye)); // not from up in the trees
        float turn = spot.z * 6.283; mat2 r = mat2(cos(turn), sin(turn), -sin(turn), cos(turn));
        vec3 transformed = position * vec3(1. + (1. - far) * 1.5, 1., 1. + (1. - far) * 1.5);
        // Lush in one place, cropped in the next; some of it dry, some in seed.
        float lush = drift2(at), dry = drift2(at.yx * 1.7 + 40.), odd = fract(spot.z * 37.7 + spot.w * 11.3);
        grow *= mix(.62, 1.3, smoothstep(.2, .85, lush)) * (.8 + .4 * odd);
        grow *= mix(1., min(1., max(cameraPosition.y - .3 - landHeight(at), .06) / (grow * .7 + .01)), smoothstep(2.7, 1.5, distance(cameraPosition.xz, at))); // short in front of the lens, never across it
        float seeded = step(.5, ear) * step(odd, .1 + .34 * smoothstep(.5, .8, dry));
        transformed *= ear > .5 ? seeded * 1.15 : 1.;
        transformed.xz = r * transformed.xz; transformed *= grow;
        transformed.xz += sway(at, tip * tip * .22 * grow);
        vec2 away = at + transformed.xz - uFeet.xz; float close = smoothstep(.75, .1, length(away)) * tip;
        transformed.xz += normalize(away + 1e-4) * close * .28; transformed.y *= 1. - close * .55;
        transformed += vec3(at.x, landHeight(at) - .02, at.y);
        if (grow < .03) transformed = vec3(0., -1e4, 0.);
        vTip = tip; vEar = vec2(edge, ear > .5 ? position.y : 0.);
        vTone = mix(vec3(.108,.168,.034), vec3(.07,.142,.046), spot.w) * (.6 + .4 * g.b) * (.82 + .36 * fract(odd * 7.3 + ear * .5));
        vTone = mix(vTone, vec3(.2, .185, .06), smoothstep(.45, .95, dry) * (.25 + .5 * odd) * (.35 + .65 * tip));
        vTone = mix(vTone, vec3(.05, .122, .036), smoothstep(.55, .95, lush) * .55);
        if (odd > .93) vTone = mix(vTone, vec3(.26, .2, .09), .7);
        if (ear > 1.5) vTone = mix(vec3(.25, .2, .1), vec3(.22, .16, .13), spot.w);
        vLit2 = uNight > 0. ? uNight * ((length(at - uEye) < 11. ? trodden(vec3(at.x, transformed.y - tip * .2, at.y)) : 0.) * 1.1 + step(.9, odd) * (.35 + .3 * sin(uTime * .8 + spot.z * 40.))) * tip * tip : 0.; // tips that shine
        // The wind can be seen running over it.
        vTone *= 1. + .3 * tip * smoothstep(.55, 1., sin(at.x * .16 + at.y * .1 - uTime * 1.25 + 1.6 * sin(at.y * .07 + uTime * .2)) * .5 + .5);`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uDusk; varying float vLit2; varying vec2 vEar; varying float vTip; varying vec3 vTone;')
      .replace('#include <map_fragment>', `float husk = 1.;
        if (vEar.y > .6) { // grains in turn left and right, each lying on the next
          float up = (vEar.y - .6) / .28, out_ = abs(vEar.x), f = fract(vEar.y * 58. + step(0., vEar.x) * .5 - out_ * 1.15), fat = smoothstep(0., .22, f) * sqrt(max(1. - f, 0.));
          if (out_ > (.13 + .87 * fat) * smoothstep(0., .1, up) * (1. - .72 * up * up) + .1 * step(up, .12)) discard;
          husk = mix(1., .5 + .75 * smoothstep(.02, .3, f) * (1. - .35 * f), 1. - smoothstep(.15, .5, fwidth(vEar.y * 58.))) * (1. - .3 * smoothstep(.25, .0, out_)); }
        else { float across = abs(vEar.x), fine_ = fwidth(vEar.x); // seen close, a blade has a pale rib and fine veins
          husk = 1. + (.3 * smoothstep(.16, .03, across) - .1 * (.5 + .5 * cos(across * 25.)) * step(.16, across)) * smoothstep(.22, .06, fine_) * smoothstep(1., .5, vTip); }
        diffuseColor.rgb = (vTone * mix(.2, 1.42, sqrt(max(vTip, 0.)) * .45 + vTip * .55) + vec3(.05,.045,.0) * vTip * vTip) * husk; // dark where the blades stand close, light at their tips`)
      .replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;')
      .replace('#include <emissivemap_fragment>', `
        vec3 sunDir = normalize((viewMatrix * vec4(${SUN.toArray().map(v => v.toFixed(4)).join(',')}, 0.)).xyz);
        totalEmissiveRadiance += diffuseColor.rgb * mix(vec3(1.2,1.1,.5), vec3(.8,.3,.1), uDusk) * pow(max(dot(-normalize(vViewPosition), sunDir), 0.), 4.) * vTip * .55 + vec3(.04,.72,.6) * vLit2;`);
  });
  // Planted in squares, so that those off screen are left out and the far ones get blades of one piece.
  const field = new THREE.Group(), squares = [], N = plain ? 8 : 7, side = width / N, each = Math.ceil(count / (N * N));
  field.userData.unmirrored = true;
  for (let k = 0; k < N * N; k++) {
    const i = k % N, j = Math.floor(k / N), spot = new Float32Array(each * 4);
    for (let n = 0; n < each; n++) spot.set([(i + rnd()) / N, (j + rnd()) / N, rnd(), rnd()], n * 4);
    const spots = new THREE.InstancedBufferAttribute(spot, 4);
    const meshes = shapes.map(shape => {
      const g = new THREE.InstancedBufferGeometry();
      for (const name in shared) g.setAttribute(name, shared[name]);
      g.setAttribute('spot', spots);
      g.setIndex(shape);
      g.instanceCount = each;
      const mesh = new THREE.Mesh(g, material);
      mesh.frustumCulled = mesh.matrixAutoUpdate = mesh.visible = false;
      mesh.receiveShadow = true;
      field.add(mesh);
      return mesh;
    });
    squares.push({ meshes, x: (i + 0.5) * side, z: (j + 0.5) * side });
  }
  scene.add(field);
  fields.push(field);
  const ball = new THREE.Sphere();
  field.userData.thin = part => squares.forEach(q => q.meshes.forEach(m => { m.geometry.instanceCount = Math.round(each * part); }));
  /** Before each picture: which squares does the camera see? */
  field.userData.cull = (view, camera) => {
    if (!field.visible) return;
    const e = eye.value;
    for (const q of squares) {
      let sees = false, near = 1e9;
      // The field wraps round, so a square at its rim may stand on two sides at once.
      const at = (v, c) => { const a = ((v - c) % width + width) % width - width / 2; return Math.abs(a) > width / 2 - side / 2 ? [a, a - Math.sign(a) * width] : [a]; };
      for (const x of at(q.x, e.x)) for (const z of at(q.z, e.y)) {
        const off = Math.hypot(x, z), half = side * 0.71;
        if (off - half > reach || off + half < from * 0.75) continue;
        const wx = x + e.x, wz = z + e.y;
        ball.center.set(wx, heightAt(clamp(wx), clamp(wz)) + 0.3, wz);
        ball.radius = half + 1.6 + side * 0.25;
        if (!view.intersectsSphere(ball)) continue;
        sees = true;
        near = Math.min(near, Math.hypot(wx - camera.position.x, wz - camera.position.z) - half);
      }
      const far = near > 6.5 ? 1 : 0;
      q.meshes[far].visible = sees;
      q.meshes[1 - far].visible = false;
    }
  };
  return field;
}
/** Leaves that have come down from the great trees, and the small things that sprout between them: a carpet that follows the player, lying where the grass does not. */
export function addFallen(scene, { count, reach }) {
  const rnd = random(61), position = [], normal = [], edge = [], index = [], outline = [[0, 0.3], [0.5, 0.3], [1, 0.3]];
  for (const [s, w] of outline) for (const side of [-1, 0, 1]) { position.push((s - 0.5) * 0.125, Math.abs(side) * w * 0.05 + Math.sin(s * 3.1) * 0.016, side * w * 0.125); normal.push(0, 1, -side * 0.7); edge.push(side, s); }
  for (let k = 0; k < outline.length - 1; k++) for (const j of [0, 1]) { const a = k * 3 + j, b = a + 3; index.push(a, a + 1, b + 1, a, b + 1, b); }
  const g = new THREE.InstancedBufferGeometry(), spot = new Float32Array(count * 4), width = reach * 2;
  for (let i = 0; i < count * 4; i++) spot[i] = rnd();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
  g.setAttribute('edge', new THREE.Float32BufferAttribute(edge, 2));
  g.setAttribute('spot', new THREE.InstancedBufferAttribute(spot, 4));
  g.setIndex(index);
  g.instanceCount = count;
  const material = patch(new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.72, envMapIntensity: 0.8 }), 'fallen', shader => {
    Object.assign(shader.uniforms, { uHeights: ground.heights, uGround: ground.map, uEye: eye, uFeet: feet });
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        attribute vec2 edge; attribute vec4 spot; uniform vec2 uEye; uniform vec3 uFeet; uniform sampler2D uGround; varying vec2 vEdge; varying vec3 vTone; ${HEIGHT_GLSL}
        mat3 lie; vec2 at; vec4 g; float grow;`)
      .replace('#include <beginnormal_vertex>', `
        at = mod(spot.xy * ${width.toFixed(1)} - uEye, ${width.toFixed(1)}) - ${reach.toFixed(1)} + uEye;
        g = texture2D(uGround, (at + ${HALF.toFixed(1)}) / ${SIZE.toFixed(1)});
        float drift = .5 + .25 * (sin(at.x * .63 + 1.9 * sin(at.y * .41)) + sin(at.y * .77 + 1.6 * sin(at.x * .5 + 2.)));
        grow = smoothstep(${reach.toFixed(1)}, ${(reach * 0.72).toFixed(1)}, length(at - uEye)) * step(spot.z, mix(.2, 1., smoothstep(.3, .8, drift)) * (1. - .55 * g.a)) * step(max(abs(at.x), abs(at.y)), 197.) * smoothstep(9., 4., uFeet.y - landHeight(uEye));
        float here = landHeight(at), hx = landHeight(at + vec2(.25, 0.)) - here, hz = landHeight(at + vec2(0., .25)) - here;
        grow *= step(.09, here) * step(length(vec2(hx, hz)), .22);
        float turn = spot.w * 40., tip = (fract(spot.w * 91.) - .5) * .55; vec3 u = normalize(vec3(-hx * 4., 1., -hz * 4.) + vec3(sin(turn * 3.), 0., cos(turn * 5.)) * tip), f = normalize(cross(u, vec3(cos(turn), 0., sin(turn))));
        lie = mat3(cross(u, f), u, f);
        vec3 objectNormal = lie * normal;`)
      .replace('#include <begin_vertex>', `
        float odd = fract(spot.z * 57.3 + spot.w * 13.1), size = (.4 + .75 * fract(spot.w * 23.7)) * grow;
        vec3 transformed = grow < .03 ? vec3(0., -1e4, 0.) : vec3(at.x, here + .028, at.y) + lie * position * size;
        vEdge = edge;
        vTone = odd < .34 ? vec3(.46, .17, .035) : odd < .6 ? vec3(.5, .3, .06) : odd < .76 ? vec3(.22, .125, .065) : odd < .93 ? vec3(.2, .26, .06) : vec3(.42, .06, .035);
        vTone *= (.55 + .7 * fract(spot.w * 61.)) * (.5 + .5 * g.b);`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vEdge; varying vec3 vTone;')
      .replace('#include <map_fragment>', 'float s_ = vEdge.y, half_ = s_ < .1 ? .1 : .16 + .84 * sin(3.1416 * pow((s_ - .1) / .9, .72)) * (.9 + .1 * abs(sin(s_ * 34.))); if (abs(vEdge.x) > half_) discard; float rib = smoothstep(.1, .0, abs(vEdge.x)) + .4 * smoothstep(.25, .0, abs(fract(vEdge.y * 6. - abs(vEdge.x) * 1.3) - .5)); diffuseColor.rgb = vTone * (.82 + .5 * rib) * (1. - .35 * smoothstep(.6, 1., abs(vEdge.x) / half_));');
  });
  const mesh = new THREE.Mesh(g, material);
  mesh.frustumCulled = mesh.matrixAutoUpdate = false;
  mesh.receiveShadow = true;
  mesh.userData.unmirrored = true;
  scene.add(mesh);
  return mesh;
}
const clamp = v => Math.min(HALF - 1, Math.max(1 - HALF, v));

/** Split a model file into its separate pieces, each centred on its own foot. */
export const isFlower = name => /^(flower_|periwinkle)/.test(name);
export function pieces(gltf) {
  const out = [];
  gltf.scene.updateMatrixWorld(true);
  gltf.scene.traverse(node => {
    if (!node.isMesh) return;
    const g = node.geometry.clone().applyMatrix4(node.matrixWorld);
    for (const name of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(name)) g.deleteAttribute(name);
    g.computeBoundingBox();
    const b = g.boundingBox;
    g.translate(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2);
    const size = new THREE.Vector3().subVectors(b.max, b.min);
    out.push({ geometry: g, material: node.material, height: size.y, width: Math.max(size.x, size.z) });
  });
  return out;
}

export function leafy(material, key, stiffness, more) {
  const cut = material.alphaTest || 0, m = new THREE.MeshStandardMaterial({ map: material.map || null, normalMap: material.normalMap || null, roughness: 0.62, side: THREE.DoubleSide, alphaTest: cut, alphaToCoverage: cut > 0, vertexColors: !!material.vertexColors });
  return patch(m, key, shader => {
    shader.uniforms.uFeet = feet;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\nuniform vec3 uFeet;\n${SWAY_GLSL}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        #ifdef USE_INSTANCING
          float size = length(instanceMatrix[0].xyz), lift = position.y * size;
          vec2 at = instanceMatrix[3].xz, away = at - uFeet.xz;
          vec2 push = sway(at + position.xz, .1 * lift * ${stiffness.toFixed(2)}) + normalize(away + 1e-4) * smoothstep(.9, .2, length(away)) * lift * .45;
          ${key === 'reeds' ? 'float clear_ = smoothstep(.5, 2.3, distance(cameraPosition.xz, at)); transformed *= mix(.16, 1., clear_); push *= clear_; // tall stems by the lens stay low, never bars across the picture' : ''}
          transformed.xz += (transpose(mat2(instanceMatrix[0].xz, instanceMatrix[2].xz)) * push) / (size * size);
        #endif`);
    // What grows right before the eye would hide her: there it thins out.
    if (stiffness > 0.45) shader.fragmentShader = shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
        if (hidesHer(vViewPosition)) discard;`).replace('#include <common>', `#include <common>\n${HER_GLSL}`);
    if (cut) shader.fragmentShader = shader.fragmentShader.replace('#include <alphatest_fragment>', `
        { vec2 texel = vMapUv * vec2(textureSize(map, 0)), ddx = dFdx(texel), ddy = dFdy(texel); diffuseColor.a *= 1. + max(0., .5 * log2(max(dot(ddx, ddx), dot(ddy, ddy)))) * .3; } // far off, leaflets keep their weight
        #include <alphatest_fragment>`);
    shader.fragmentShader = shader.fragmentShader // a leaf is thin: its underside takes light from above as well, only less of it
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(normal * (gl_FrontFacing ? 1. : .35) + (viewMatrix * vec4(0., 1., 0., 0.)).xyz * (gl_FrontFacing ? .35 : .85)); if (!gl_FrontFacing) diffuseColor.rgb *= .8;');
    shader.fragmentShader = 'uniform float uDusk;\n' + shader.fragmentShader.replace('#include <emissivemap_fragment>', `
        vec3 sunDir = normalize((viewMatrix * vec4(${SUN.toArray().map(v => v.toFixed(4)).join(',')}, 0.)).xyz);
        totalEmissiveRadiance += diffuseColor.rgb * mix(vec3(1.2,1.15,.55), vec3(.8,.3,.1), uDusk) * (.05 * (1. - uDusk) + .75 * pow(max(dot(-normalize(vViewPosition), sunDir), 0.), 4.));`)
      .replace('#include <opaque_fragment>', 'outgoingLight = clamp(outgoingLight, vec3(0.), vec3(3.));\n#include <opaque_fragment>');
    more?.(shader);
  });
}

/** The trunk of a tree fern: a mat of dark root fibres, with the oval scars of fallen fronds in crossing rows. uv: round it and up it in metres; past 1.5 the stub of a frond; below zero the fronds themselves. */
const fernTrunk = shader => {
  shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vStem;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvStem = uv;');
  shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec2 vStem;\n${NOISE_GLSL}
    vec2 scarAt(vec2 b){ vec2 q = vec2(b.x * 8., b.y * 5.4); q.x += .5 * mod(floor(q.y), 2.); vec2 i = floor(q), c = fract(q) - .5; c += (vec2(hash21(mod(i, vec2(8., 99.))), hash21(i.yx + 3.)) - .5) * .16; float d = length(c * vec2(1.25, 1.) + vec2(0., c.x * c.x * .9)); return vec2(d, hash21(mod(i, vec2(8., 99.)) + 9.)); }
    float fibres(vec2 b){ return vnoise(vec2(b.x * 64. + 3. * vnoise(b * vec2(9., 3.)), b.y * 5.)) * .62 + vnoise(vec2(b.x * 150. + 2. * vnoise(b * vec2(13., 5.) + 7.), b.y * 11.)) * .38; }
    float stemHeight(vec2 b){ vec2 s = scarAt(b); return fibres(b) * .5 * smoothstep(.2, .34, s.x) + .75 * smoothstep(.36, .29, s.x) - .45 * smoothstep(.27, .1, s.x); }`)
    .replace('#include <color_fragment>', `#include <color_fragment>
      float stemmy = step(-.5, vStem.x), stub_ = step(1.5, vStem.x), fine_ = 0., wide_ = fwidth(vStem.y);
      if (stemmy > .5 && stub_ < .5) {
        fine_ = smoothstep(.03, .006, wide_);
        vec2 s = scarAt(vStem); float f = mix(.5, fibres(vStem), fine_), worn = smoothstep(.25, .6, vnoise(vec2(vStem.x * 40., vStem.y * 14.)) * .5 + s.y * .6), rim = smoothstep(.36, .3, s.x) * smoothstep(.2, .28, s.x), bowl = smoothstep(.27, .2, s.x);
        vec3 mat_ = mix(vec3(.022, .013, .008), vec3(.125, .078, .046), f * f * 1.3), scar = mix(vec3(.15, .105, .066), vec3(.085, .058, .037), s.y) * (.35 + 1.2 * f);
        diffuseColor.rgb = mix(mat_, scar, max(rim * worn, bowl * .4) * mix(.55, 1., fine_));
        diffuseColor.rgb *= 1. - .55 * smoothstep(.1, .04, abs(s.x - .4)) * fine_;
        float moss = smoothstep(.5, .68, vnoise(vec2(vStem.x * 5., vStem.y * 1.7)) * .6 + vnoise(vec2(vStem.x * 23., vStem.y * 9.)) * .4 + .22 * smoothstep(1.6, .1, vStem.y));
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.028, .048, .014), vec3(.085, .1, .03), vnoise(vStem * vec2(90., 26.))) * (.45 + 1.1 * f), moss * .7);
      } else if (stub_ > .5) diffuseColor.rgb *= .7 + .6 * vnoise(vec2((vStem.x - 2.) * 7., vStem.y * 3.));`)
    .replace('#include <lights_physical_fragment>', `vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition); vec2 onX = vStem + dFdx(vStem), onY = vStem + dFdy(vStem);
      if (fine_ > 0.) {
        vec3 r1 = cross(dy, normal), r2 = cross(normal, dx); float det = dot(dx, r1), h0 = stemHeight(vStem), k = .011 * fine_;
        normal = normalize(abs(det) * normal - sign(det) * ((stemHeight(onX) - h0) * r1 + (stemHeight(onY) - h0) * r2) * k);
      }
      if (stemmy > .5) roughnessFactor = .95;
      #include <lights_physical_fragment>`);
};

export function addPlants(scene, models, quality) {
  const rnd = random(404);
  const hsl = (h, s, l) => new THREE.Color().setHSL(h, s, l);
  const free = (x, z, gap) => solidsNear(x, z).every(s => Math.hypot(s.x - x, s.z - z) > s.r + gap)
    && barkNear(x, z, 2).every(b => Math.hypot(b.x - x, b.z - z) > b.skin(Math.atan2(z - b.z, x - b.x), heightAt(x, z) + 0.3) + Math.max(gap, 0.1) + 0.25); // nothing grows inside a trunk
  const place = (count, test) => {
    const list = [];
    for (let tries = 0; tries < count * 14 && list.length < count; tries++) {
      const x = (rnd() - 0.5) * 376, z = (rnd() - 0.5) * 376;
      if (test(x, z)) list.push({ x, z });
    }
    return list;
  };
  const landing = PLACES.landing, stones = PLACES.stones;
  const kept = (x, z) => Math.hypot(x - landing.x, z - landing.z) > 3 && Math.hypot(x - stones.x, z - stones.z) > 9;
  const damp = (x, z) => riverAt(x, z).d < 16;
  const soil = (x, z, path, gap) => heightAt(x, z) > 0.32 && pathAt(x, z) > path && slopeAt(x, z) < 0.7 && kept(x, z) && free(x, z, gap);

  const grow = (file, spots, { size, far, tint, stiffness = 1, cast = false, light = false }) => {
    const all = pieces(models[file]), kinds = light ? all.filter(k => k.geometry.index.count < 2700) : all, material = leafy(kinds[0].material, file, stiffness), sets = kinds.map(() => []);
    for (const s of spots) {
      const k = Math.floor(rnd() * kinds.length), scale = size[0] + rnd() * (size[1] - size[0]);
      sets[k].push({ ...s, y: heightAt(s.x, s.z) - 0.03, ry: rnd() * TAU, s: scale, tilt: (rnd() - 0.5) * 0.16, colour: tint() });
    }
    kinds.forEach((kind, i) => sets[i].length && scatter(scene, kind.geometry, material, sets[i], { far, cast }));
  };
  const q = quality.plants;
  const frond = leafy({ map: frondPicture(), alphaTest: 0.42, vertexColors: true }, 'fern', 1), ferns = [fern(1, 13, q >= 1), fern(2, 10, q >= 1), fern(3, 15, q >= 1)];
  const growFerns = (spots, { size, far, tint, cast = false }) => {
    const sets = ferns.map(() => []);
    for (const s of spots) sets[Math.floor(rnd() * 3)].push({ ...s, y: heightAt(s.x, s.z) - 0.03, ry: rnd() * TAU, s: size[0] + rnd() * (size[1] - size[0]), tilt: (rnd() - 0.5) * 0.16, colour: tint() });
    ferns.forEach((g, i) => sets[i].length && scatter(scene, g, frond, sets[i], { far, cast }));
  };
  const clump = (x, z, f, cut) => fbm(x * f + 60, z * f, 2) > cut;
  growFerns(place(1500 * q, (x, z) => clump(x, z, 0.06, 0.47) && soil(x, z, 1.7, -0.2)),
    { size: [1.0, 2.3], far: q >= 1 ? 62 : 46, tint: () => hsl(0.24 + rnd() * 0.12, 0.45, 0.62 + rnd() * 0.15), cast: quality.plantShadows });
  grow('shrub_sorrel_01', place(1900 * q, (x, z) => clump(x + 90, z, 0.08, 0.45) && soil(x, z, 1.1, -0.3)),
    { size: [1.3, 2.4], far: 34, tint: () => hsl(0.3 + rnd() * 0.12, 0.4, 0.7) });
  grow('calathea_orbifolia_01', place(420 * q, (x, z) => (damp(x, z) || clump(x, z + 40, 0.05, 0.6)) && soil(x, z, 2.2, 0)),
    { size: [1.3, 2.6], far: 60, tint: () => hsl(0.35 + rnd() * 0.08, 0.3, 0.74).multiplyScalar(2.3), cast: quality.plantShadows });
  grow('anthurium_botany_01', place(380 * q, (x, z) => (damp(x, z) || clump(x - 50, z, 0.05, 0.58)) && soil(x, z, 2.2, 0)),
    { size: [1.2, 2.4], far: 60, tint: () => hsl(0.29 + rnd() * 0.1, 0.35, 0.7).multiplyScalar(1.7), cast: quality.plantShadows });
  grow('weed_plant_02', place(700 * q, (x, z) => clump(x, z - 70, 0.07, 0.5) && soil(x, z, 1.4, -0.2)),
    { size: [1.0, 2.0], far: 42, tint: () => hsl(0.22 + rnd() * 0.1, 0.45, 0.68) });
  grow('shrub_04', place(170 * q, (x, z) => soil(x, z, 3, 0.4)),
    { size: [1.1, 2.4], far: 85, tint: () => hsl(0.3 + rnd() * 0.14, 0.35, 0.62), cast: true, stiffness: 0.5 });

  // At the feet of the great trees, where the grass gives up: ferns and low leaves close against the bark and between the roots.
  const feet = [[], [], []];
  for (const t of [...allBarks(), ...Object.values(OLD), MOTHER]) {
    if (!t.skin) continue;
    const floor = heightAt(t.x, t.z), n = Math.round(t.r * 17 * q);
    for (let i = 0; i < n; i++) {
      const a = (i + rnd()) / n * TAU, out = rnd() ** 2 * 2.8, d = t.skin(a, floor + 0.4) + 0.2 + out, x = t.x + Math.cos(a) * d, z = t.z + Math.sin(a) * d;
      if (fbm(x * 0.21 + 14, z * 0.21, 2) < 0.42 || heightAt(x, z) < 0.3 || pathAt(x, z) < 1.4 || slopeAt(x, z) > 0.9 || !kept(x, z)) continue;
      feet[rnd() < 0.42 ? 0 : rnd() < 0.6 ? 1 : 2].push({ x, z });
    }
  }
  growFerns(feet[0], { size: [0.8, 1.9], far: q >= 1 ? 48 : 30, tint: () => hsl(0.25 + rnd() * 0.1, 0.48, 0.62 + rnd() * 0.16) });
  grow('shrub_sorrel_01', feet[1], { size: [1.4, 2.6], far: 32, light: true, tint: () => hsl(0.27 + rnd() * 0.13, 0.42, 0.72) });
  grow('weed_plant_02', feet[2], { size: [0.9, 1.7], far: 36, light: true, tint: () => hsl(0.22 + rnd() * 0.1, 0.45, 0.68) });

  // The banks: ferns and broad leaves crowd down to the water, with reeds standing at its edge.
  const bank = (x, z, a, b) => { const r = riverAt(x, z); return r.d > a && r.d < b && pathAt(x, z) > 1.8 && heightAt(x, z) > 0.12 && slopeAt(x, z) < 1 && kept(x, z) && free(x, z, -0.2); };
  growFerns(place(620 * q, (x, z) => bank(x, z, 1.5, 11) && fbm(x * 0.11, z * 0.11 + 30, 2) > 0.42),
    { size: [1.1, 2.6], far: q >= 1 ? 75 : 54, tint: () => hsl(0.27 + rnd() * 0.1, 0.45, 0.62 + rnd() * 0.15), cast: quality.plantShadows });
  grow('calathea_orbifolia_01', place(230 * q, (x, z) => bank(x, z, 1.5, 9) && fbm(x * 0.09 + 50, z * 0.09, 2) > 0.48),
    { size: [1.5, 3], far: 70, tint: () => hsl(0.34 + rnd() * 0.1, 0.3, 0.72).multiplyScalar(2.3), cast: quality.plantShadows });
  addReeds(scene, rnd, place(900 * q, (x, z) => { const h = heightAt(x, z); return h > -0.3 && h < 0.42 && riverAt(x, z).d < 9 && pathAt(x, z) > 2.4 && z > -136 && fbm(x * 0.13 + 9, z * 0.13, 2) > 0.5; }));
  addPebbles(scene, rnd, place(2600 * q, (x, z) => { const h = heightAt(x, z); return h > -0.35 && h < 0.5 && riverAt(x, z).d < 14 && fbm(x * 0.2, z * 0.2 + 5, 2) > 0.4; }));

  // Tree ferns stand in the damp hollows and lean over the streams.
  const crowns = [treeFern(3, 15, q >= 1), treeFern(8, 12, q >= 1)], stand = crowns.map(() => []);
  place(150 * q, (x, z) => soil(x, z, 2.8, 0.9) && kept(x, z) && (riverAt(x, z).d < 13 ? riverAt(x, z).d > 2.5 && fbm(x * 0.07, z * 0.07 + 80, 2) > 0.42 : fbm(x * 0.045 + 20, z * 0.045, 2) > 0.6)
    && Object.values(PLACES).every(p => Math.hypot(p.x - x, p.z - z) > p.r + 1)).forEach(p => {
    const s = 0.6 + rnd() * 0.75;
    stand[rnd() < 0.55 ? 0 : 1].push({ ...p, y: heightAt(p.x, p.z) - 0.1, ry: rnd() * TAU, s, sy: s * (0.75 + rnd() * 0.6), tilt: (rnd() - 0.5) * 0.2, colour: hsl(0.2 + rnd() * 0.14, 0.4, 0.68 + rnd() * 0.2) });
    addSolid(p.x, p.z, 0.3 * s);
  });
  const ferny = leafy({}, 'treefern', 0.22, fernTrunk);
  ferny.vertexColors = true;
  crowns.forEach((g, i) => scatter(scene, g, ferny, stand[i], { far: 130, cell: 60, cast: quality.plantShadows }));

  // Wildflowers in drifts through the open grass, each kind keeping to its own patches.
  const blooms = leafy({}, 'blooms', 0.55);
  blooms.vertexColors = true;
  const GOLDEN = [0.85, 0.46, 0.04];
  [ // moon daisies, buttercups, star-bells and field poppies
    [[0.92, 0.89, 0.82], 0, { petals: 12, wide: 0.17, cup: 0.12, tip: 1.1, heart: 0.26, eye: GOLDEN, throat: [0.62, 0.66, 0.42], size: 1.25 }],
    [[0.92, 0.6, 0.05], 40, { petals: 5, wide: 0.52, cup: 0.62, tip: 1.04, heart: 0.2, eye: [0.7, 0.5, 0.05], throat: [0.72, 0.3, 0.02], size: 0.95 }],
    [[0.4, 0.29, 0.9], 90, { petals: 6, wide: 0.3, cup: 0.38, tip: 1.32, heart: 0.14, eye: GOLDEN, throat: [0.82, 0.78, 0.95], size: 1.1 }],
    [[0.85, 0.13, 0.16], 150, { petals: 5, wide: 0.66, cup: 0.8, tip: 1.02, heart: 0.2, eye: [0.05, 0.05, 0.035], throat: [0.09, 0.015, 0.03], size: 1.2 }],
  ].forEach(([colour, off, kind], k) => {
    const spots = place(1500 * q, (x, z) => fbm(x * 0.055 + off, z * 0.055 - off, 2) > 0.555 && soil(x, z, 1.2, -0.2) && slopeAt(x, z) < 0.8 && free(x, z, 0.4));
    scatter(scene, flowerClump(60 + k, colour, kind, q >= 1), blooms, spots.map(p => ({ ...p, y: heightAt(p.x, p.z) - 0.03, ry: rnd() * TAU, s: 1.05 + rnd() * 0.75 })), { far: q >= 1 ? 55 : 36, cell: 25 });
  });

  // Mossy rocks: river stones, hillside boulders, and a scatter along the paths.
  const rocks = pieces(models.rock_moss_set_01), sets = rocks.map(() => []);
  const rock = (x, z, s, sink = 0.22, solid = s > 0.9) => {
    const k = Math.floor(rnd() * rocks.length), r = rocks[k];
    const scale = s / r.width;
    sets[k].push({ x, y: heightAt(x, z) - r.height * scale * sink - 0.2 * s * Math.min(1.2, slopeAt(x, z)), z, ry: rnd() * TAU, s: scale, tilt: (rnd() - 0.5) * 0.3, roll: (rnd() - 0.5) * 0.3 });
    if (solid) addSolid(x, z, s * 0.4, -Infinity, heightAt(x, z) + s);
  };
  place(150, (x, z) => { const d = riverAt(x, z).d; return d > 2.2 && d < 7 && z > -138 && Math.hypot(x + 8, z - 9) > 9; }).forEach(p => rock(p.x, p.z, 0.5 + rnd() ** 2 * 2.6));
  place(110, (x, z) => pathAt(x, z) > 2.6 && kept(x, z) && free(x, z, 1)).forEach(p => rock(p.x, p.z, 0.6 + rnd() ** 3 * 4.4));
  place(60, (x, z) => slopeAt(x, z) > 0.6 && slopeAt(x, z) < 1.1).forEach(p => rock(p.x, p.z, 2 + rnd() * 5, 0.4));
  for (let i = 0; i < 26; i++) {
    const a = rnd() * Math.PI + Math.PI, d = 11 + rnd() * 6;
    rock(PLACES.falls.x + Math.cos(a) * d * 1.1, PLACES.falls.z + Math.sin(a) * d + 2, 1.2 + rnd() * 2.6, 0.3);
  }
  // Stones laid round the pools: the one of the wishes, and those inside the old trees.
  for (const [q, r, n] of [[PLACES.wishes, 1.62, 15], [OLD.library, 2.5, 22], [OLD.well, 1.62, 15]]) for (let i = 0; i < n; i++) { const a = (i + 0.3 * noise(i, r)) / n * Math.PI * 2; rock(q.x + Math.cos(a) * r, q.z + Math.sin(a) * r, 0.84 + 0.3 * noise(i * 2.7, 3), 0.1, false); } // the pools themselves keep her out
  // Boulders at the foot of each fall, where the pool ends against the rock: low ones in the spray, bigger ones to the sides.
  const own = random(9139), foot = [];
  for (const f of FALLS) for (let o = -19; o <= 19; o += 0.62) for (const row of [0, 1, 2]) {
    let edge = null;
    for (let s = 9; s > -3 && edge === null; s -= 0.25) if (heightAt(f.x + f.dx * s - f.dz * o, f.z + f.dz * s + f.dx * o) > 0.15) edge = s;
    const mid = 1 - smooth(f.width * 0.42, f.width * 0.8, Math.abs(o)), s = [1.25, 2.1, 0.7][row] * mix(1.2, 0.9, mid) * (0.7 + own() * 0.9), out = [0.5, -0.5, 1.9][row] + (own() - 0.5) * [1.3, 0.8, 2.6][row], turn = [own(), own(), own(), own()];
    if (edge === null || edge > 8.5 || own() < [0.1, 0.2, 0.6][row]) continue;
    const x = f.x + f.dx * (edge + out) - f.dz * o, z = f.z + f.dz * (edge + out) + f.dx * o, k = Math.floor(turn[0] * rocks.length), r = rocks[k], scale = s / r.width, y = Math.max(Math.min(heightAt(x, z), 0.2), [-0.4, 0.25, -0.25][row]) + (own() - 0.5) * 0.3;
    sets[k].push({ x, y: y - r.height * scale * 0.3, z, ry: turn[1] * TAU, s: scale, sy: scale * (0.8 + turn[2] * 0.4), tilt: (turn[2] - 0.5) * 0.7, roll: (turn[3] - 0.5) * 0.7 });
    if (s > 1.1) foot.push([x, z, s * 0.4, -Infinity, y + s * 0.7]);
  }
  { // and round the pool inside the Skymother
    const own = random(97), t = MOTHER, n = 27;
    for (let i = 0; i < n; i++) { const a = (i + 0.5 * own()) / n * TAU, s = 1.0 + own() * 0.45, k = Math.floor(own() * rocks.length), r = rocks[k], scale = s / r.width; sets[k].push({ x: t.x + Math.cos(a) * (4.52 + own() * 0.14), y: t.level - r.height * scale * 0.12 - 0.04, z: t.z + Math.sin(a) * (4.52 + own() * 0.14), ry: own() * TAU, s: scale, sy: scale * (0.75 + own() * 0.35), tilt: (own() - 0.5) * 0.3, roll: (own() - 0.5) * 0.3 }); }
  }
  const stone = rocks[0].material;
  const rockMaterial = mossy(new THREE.MeshStandardMaterial({ map: stone.map, normalMap: stone.normalMap, roughness: 0.85, color: 0xc9d2cf }));
  rocks.forEach((r, i) => scatter(scene, r.geometry, rockMaterial, sets[i], { far: 120, cast: true }));

  // Fallen trunks, thick with age and moss, lying in the grass.
  const log = pieces(models.dead_tree_trunk)[0], logs = [];
  log.geometry.computeBoundingBox();
  const lies = log.geometry.boundingBox.max.x > log.geometry.boundingBox.max.z, stout = 1.9;
  log.geometry.scale(lies ? 1 : stout, stout, lies ? stout : 1);
  log.height *= stout;
  place(13, (x, z) => pathAt(x, z) > 5 && soil(x, z, 5, 2.5) && slopeAt(x, z) < 0.25).forEach(p => {
    const long = 5 + rnd() * 4, s = long / log.width, ry = rnd() * TAU, a = lies ? -ry : Math.PI / 2 - ry, dx = Math.cos(a), dz = Math.sin(a);
    logs.push({ ...p, y: heightAt(p.x, p.z) - log.height * s * 0.2, ry, s });
    for (const k of [-0.4, -0.2, 0, 0.2, 0.4]) addSolid(p.x + dx * long * k, p.z + dz * long * k, log.height * s * 0.42);
  });
  const logStone = log.material;
  scatter(scene, log.geometry, mossy(new THREE.MeshStandardMaterial({ map: logStone.map, normalMap: logStone.normalMap, roughness: 0.95, color: new THREE.Color(3.1, 2.5, 1.95) })), logs, { far: 120, cast: true });

  addGlowcaps(scene, rnd, place, free);
  for (const f of foot) addSolid(...f);
  dressBanks(scene, frond, ferns, rocks, rockMaterial, quality);
  dressCliff(scene, frond, ferns, rocks, rockMaterial, quality);
}

/** Sedge: a tussock whose long blades rise and fall over. */
function sedge(seed, blades, steps, broad = 1) {
  const rnd = random(seed), position = [], normal = [], tone = [], index = [];
  for (let b = 0; b < blades; b++) {
    const a = rnd() * TAU, long = 0.5 + rnd() * 0.55, first = 0.1 + rnd() * 0.45, last = 1.5 + rnd() * 1.1, w = (0.011 + rnd() * 0.009) * broad, cx = Math.cos(a), cz = Math.sin(a), base = position.length / 3, hue = rnd();
    let out = 0.02 + rnd() * 0.05, up = 0;
    for (let i = 0; i <= steps; i++) {
      const k = i / steps, lean = mix(first, last, k ** 1.3), t = 0.28 + 0.82 * k;
      for (const side of i === steps ? [0] : [-1, 1]) {
        position.push(cx * out - cz * w * side * (1 - k * 0.7), up, cz * out + cx * w * side * (1 - k * 0.7));
        normal.push(-cx * Math.cos(lean) * 0.5 - cz * side * 0.25, 0.9, -cz * Math.cos(lean) * 0.5 + cx * side * 0.25);
        tone.push(mix(0.085, 0.15, hue) * t + 0.05 * k * k, mix(0.17, 0.19, hue) * t, 0.045 * t);
      }
      out += Math.sin(lean) * long / steps; up += Math.cos(lean) * long / steps;
      if (i === steps) index.push(base + i * 2 - 2, base + i * 2 - 1, base + i * 2); else if (i) { const q = base + i * 2; index.push(q - 2, q - 1, q + 1, q - 2, q + 1, q); }
    }
  }
  const g = new THREE.BufferGeometry().setIndex(index);
  for (const [name, list] of [['position', position], ['normal', normal], ['color', tone]]) g.setAttribute(name, new THREE.Float32BufferAttribute(list, 3));
  return g;
}

/** What holds the banks together: sedge falling over the edge, ferns leaning out of the slope, stones half in the earth and half in the water. */
function dressBanks(scene, frond, ferns, rocks, rockMaterial, quality) {
  const rnd = random(6171), fine = quality.plants >= 1, step = fine ? 1.15 : 1.8, hanging = [[], []], out = ferns.map(() => []), stones = rocks.map(() => []);
  for (let x0 = -186; x0 < 186; x0 += step) for (let z0 = -137; z0 < 186; z0 += step) {
    const x = x0 + rnd() * step, z = z0 + rnd() * step, pick = rnd(), size = rnd(), turn = rnd(), hue = rnd(), h = heightAt(x, z);
    if (h < -0.5 || h > 6 || riverAt(x, z).d > 17) continue;
    const slope = slopeAt(x, z), wet = h < 0.35;
    if ((slope < 0.42 && !wet && (h > 2.6 || slope < 0.24 || turn > 0.5)) || slope < 0.2 || slope > 1.5 || pathAt(x, z) < 1.25 || solidsNear(x, z).some(s => Math.hypot(s.x - x, s.z - z) < s.r + 0.15) || barkNear(x, z, 1).some(b => Math.hypot(b.x - x, b.z - z) < b.skin(Math.atan2(z - b.z, x - b.x), h + 0.3) + 0.2)) continue;
    const dx = heightAt(x - 0.6, z) - heightAt(x + 0.6, z), dz = heightAt(x, z - 0.6) - heightAt(x, z + 0.6), down = Math.atan2(dx, dz), lean = Math.atan(slope), thick = fbm(x * 0.17 + 7, z * 0.17, 2);
    if (h > -0.05 && pick < (wet ? 0.6 : 0.66) * smooth(0.36, 0.5, thick)) {
      hanging[size < 0.5 ? 0 : 1].push({ x, y: h - 0.05, z, ry: down + (turn - 0.5) * 1.2, tilt: lean * 0.8, s: 0.8 + size * 0.95, colour: new THREE.Color().setHSL(0.17 + hue * 0.14, 0.42, 0.66 + turn * 0.14) });
    } else if (h > 0.3 && pick > 0.86 - 0.16 * smooth(0.4, 0.6, fbm(x * 0.13 + 70, z * 0.13, 2))) {
      out[Math.floor(turn * 3)].push({ x, y: h - 0.04, z, ry: down + (hue - 0.5), tilt: lean * 0.75, s: 0.65 + size * 0.95, colour: new THREE.Color().setHSL(0.25 + hue * 0.11, 0.46, 0.6 + size * 0.14) });
    } else if (h < 0.5 && pick > 0.82) {
      const k = Math.floor(turn * rocks.length), s = 0.3 + size ** 3 * 1.5, r = rocks[k], scale = s / r.width;
      stones[k].push({ x, y: h - r.height * scale * 0.35, z, ry: hue * TAU, s: scale, sy: scale * (0.7 + turn * 0.4), tilt: (size - 0.5) * 0.5, roll: (hue - 0.5) * 0.5 });
    }
  }
  const material = leafy({}, 'reeds', 1.2);
  material.vertexColors = true;
  const near = fine ? 62 : 40, far = fine ? 170 : 125; // beyond that, plainer shapes: a bank across the river is green too
  hanging.forEach((list, i) => { scatter(scene, sedge(31 + i, fine ? 34 : 18, fine ? 5 : 3), material, list, { far: near }); scatter(scene, sedge(41 + i, 9, 2, 3.4), material, list, { past: near, far }); });
  out.forEach((list, i) => { if (!list.length) return; scatter(scene, ferns[i], frond, list, { far: near, cast: quality.plantShadows }); scatter(scene, fern(11 + i, 7, false), frond, list.map(p => ({ ...p, s: p.s * 1.15 })), { past: near, far }); });
  stones.forEach((list, i) => list.length && scatter(scene, rocks[i].geometry, rockMaterial, list, { far: fine ? 70 : 45 }));
}

/** Along the foot of the mountain: blocks that came down from it, half sunk in the ground, with ferns between them. */
function dressCliff(scene, frond, ferns, rocks, rockMaterial, quality) {
  const rnd = random(8123), fine = quality.plants >= 1, stones = rocks.map(() => []), out = ferns.map(() => []);
  for (let a = 0; a < TAU; a += (fine ? 0.5 : 0.75) / ROCK.foot) {
    const size = rnd(), turn = rnd(), hue = rnd(), pick = rnd(), off = rnd(), c = Math.cos(a), s = Math.sin(a);
    let r = ROCK.foot; for (let i = 0; i < 6; i++) r = rockAt(a, heightAt(ROCK.x + c * r, ROCK.z + s * r) + 0.1);
    const stone = pick < 0.3 + 0.35 * smooth(0.4, 0.65, noise(c * 9, s * 9)), big = stone ? 0.35 + size ** 3 * 1.5 : 0.7 + size * 0.8, d = r + (stone ? big * 0.12 + off * off * 1.1 : 0.15 + off * 0.9), x = ROCK.x + c * d, z = ROCK.z + s * d;
    if (Math.max(Math.abs(x), Math.abs(z)) > 194) continue;
    const h = heightAt(x, z);
    if (h < -0.2 || h > 20 || pathAt(x, z) < 1.2 + big * 0.5 || Object.values(WAYS).some(w => along(w, x, z)[0] < w.half + 1.2 + big * 0.5) || solidsNear(x, z).some(o => Math.hypot(o.x - x, o.z - z) < o.r + big * 0.5 && o.r < 20)) continue;
    if (stone) { const k = Math.floor(turn * rocks.length), q = rocks[k], scale = big / q.width; stones[k].push({ x, y: h - q.height * scale * (0.18 + hue * 0.2), z, ry: size * TAU * 3, s: scale, sy: scale * (0.8 + turn * 0.5), tilt: (size - 0.5) * 0.7, roll: (hue - 0.5) * 0.6 }); }
    else if (pick > 0.52 && h > 0.2) out[Math.floor(turn * 3)].push({ x, y: h - 0.05, z, ry: Math.atan2(c, s) + (hue - 0.5) * 1.4, tilt: 0.25 + off * 0.2, s: big, colour: new THREE.Color().setHSL(0.24 + hue * 0.1, 0.44, 0.58 + size * 0.14) });
  }
  const near = fine ? 62 : 40;
  stones.forEach((list, i) => list.length && scatter(scene, rocks[i].geometry, rockMaterial, list, { far: fine ? 120 : 75, cast: quality.plantShadows }));
  out.forEach((list, i) => { if (!list.length) return; scatter(scene, ferns[i], frond, list, { far: near, cast: quality.plantShadows }); scatter(scene, fern(11 + i, 7, false), frond, list.map(p => ({ ...p, s: p.s * 1.15 })), { past: near, far: fine ? 150 : 100 }); });
}

/** Moss settles on whatever faces the sky; the water's edge is dark and wet. */
function mossy(material) {
  return patch(material, 'mossy', shader => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vRock; varying float vSky, vBroad;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vRock = (instanceMatrix * vec4(position, 1.)).xyz; vBroad = length(instanceMatrix[0].xyz); vSky = normalize(mat3(instanceMatrix) * normal).y;`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vRock; varying float vSky, vBroad; float wet = 0., moss = 0., cushions = 0.;\n${NOISE_GLSL}\n${CLOSE_GLSL}\nfloat speck(vec3 p){ return (vnoise(p.xy) + vnoise(p.yz + 9.) + vnoise(p.zx + 4.)) / 3.; }`)
      .replace('#include <map_fragment>', `#include <map_fragment>
        float closeBy = nearness(9.), big_ = smoothstep(1.3, 2.6, vBroad) * nearness(26.);
        if (big_ > 0.) { diffuseColor.rgb = max(diffuseColor.rgb * closeUp(map, vMapUv * 3.7 + .13, big_) * closeUp(map, vMapUv * 9.1 + .37, big_ * closeBy * .7), 0.); } // a great block has as fine a grain as a small one
        float grain = dot(diffuseColor.rgb, vec3(.33));
        diffuseColor.rgb = mix(vec3(grain), diffuseColor.rgb, .45) * vec3(1.04, 1.05, 1.) * 1.7; // fine grain in space, not on the skin, where it would tear at the seams
        if (closeBy > 0.) diffuseColor.rgb *= mix(1., clamp(.2 + 1.6 * speck(vRock * 19.) * (.45 + 1.1 * speck(vRock * 61. + 7.)), .3, 1.9), closeBy * .8 * (1. - .75 * big_));
        float lichen = smoothstep(.6, .68, fbm2(vRock.xy * 3.1 + vRock.z * 2.7)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.33, .35, .25) * (.5 + grain * 2.), lichen * .45);
        float patchy = fbm2(vRock.xz * 1.7 + vRock.y * .8) + (grain - .2) * .5, soft = smoothstep(.06, .015, length(fwidth(vRock))), tuft = soft > 0. ? speck(vRock * 7.) * .5 + speck(vRock * 19. + 3.) * .5 : .5;
        tuft = mix(.5, smoothstep(.32, .68, tuft), soft); moss = smoothstep(.6, .84, vSky * .75 + patchy * .75 + (tuft - .5) * .22);
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.034, .056, .016), mix(vec3(.105, .135, .04), vec3(.07, .115, .045), smoothstep(.4, .6, patchy)), tuft) * (.55 + patchy) * mix(1., .55 + .9 * vnoise(vRock.xz * 46. + vRock.y * 31.), closeBy), moss); cushions = tuft * moss * .6 + moss * .5;
        wet = smoothstep(.34, .02, vRock.y); diffuseColor.rgb *= mix(1., .42, wet);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        if (moss > 0.) { vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), r1 = cross(py, normal), r2 = cross(normal, px); float det = dot(px, r1); // it stands in cushions on the stone
          normal = normalize(max(abs(det), 1e-9) * normal - sign(det) * (dFdx(cushions) * r1 + dFdy(cushions) * r2) * .06 * nearness(24.)); }`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(mix(roughness, .97, moss), .3, wet);');
  });
}

/** A handful of wildflowers on thin stems, with a few blades at the foot. */
function flowerClump(seed, colour, kind, fine) {
  const rnd = random(seed), position = [], normal = [], tone = [], index = [];
  const point = (x, y, z, n, c) => { position.push(x, y, z); normal.push(...n); tone.push(...c); return position.length / 3 - 1; };
  const shade = (c, k) => c.map(v => v * k), mixed = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), up = [0, 1, 0];
  for (let f = 0; f < 6; f++) {
    const a = rnd() * TAU, d = 0.05 + rnd() * 0.2, x = Math.cos(a) * d, z = Math.sin(a) * d, tall = 0.34 + rnd() * 0.26, lx = Math.cos(a) * 0.09, lz = Math.sin(a) * 0.09, w = 0.006, green = [0.07, 0.13, 0.03];
    const b = rnd() * TAU, bent = t => [x + lx * t * t, tall * t, z + lz * t * t];
    if (fine) { // a stem that bends under its flower, and leaves folded along their middle that arch away from it
      const rows = 4;
      let last = null;
      for (let i = 0; i <= rows; i++) {
        const [cx, cy, cz] = bent(i / rows), thick = 0.0072 - 0.0028 * i / rows, c = shade(green, 0.5 + 0.6 * i / rows);
        const row = [0, 1, 2].map(k => { const g = a + k / 3 * TAU; return point(cx + Math.cos(g) * thick, cy, cz + Math.sin(g) * thick, [Math.cos(g) * 0.8, 0.6, Math.sin(g) * 0.8], c); });
        if (last) for (let k = 0; k < 3; k++) { const q = (k + 1) % 3; index.push(last[k], row[k], last[q], last[q], row[k], row[q]); }
        last = row;
      }
      for (const [t, len, turn] of [[0.03, 0.2, b + 2.2], [0.05, 0.17, b + 4.3], [0.36, 0.14, b], [0.58, 0.09, b + 2.7]]) {
        const [cx, cy, cz] = bent(t), dx = Math.cos(turn), dz = Math.sin(turn), wide = len * 0.13, tint = 0.75 + (Math.sin(turn * 7) * 0.5 + 0.5) * 0.5;
        let before = null;
        for (const [r, w_, rise] of [[0, 0.25, 0], [0.3, 0.9, 0.42], [0.65, 0.85, 0.62], [1, 0.05, 0.5]]) {
          const o = r * len, h = cy + rise * len * (t < 0.1 ? 0.8 : 1), hw = wide * w_, m = [-dx * 0.35, 0.95, -dz * 0.35], c = shade(green, tint * (0.6 + 0.65 * r));
          const row = [point(cx + dx * o - dz * hw, h + hw * 0.45, cz + dz * o + dx * hw, [m[0] + dz * 0.4, m[1], m[2] - dx * 0.4], c), point(cx + dx * o, h, cz + dz * o, m, shade(c, 1.25)), point(cx + dx * o + dz * hw, h + hw * 0.45, cz + dz * o - dx * hw, [m[0] - dz * 0.4, m[1], m[2] + dx * 0.4], c)];
          if (before) for (const q of [0, 1]) index.push(before[q], row[q], before[q + 1], before[q + 1], row[q], row[q + 1]);
          before = row;
        }
      }
    } else {
      const s = point(x - lz / 0.09 * w, 0, z + lx / 0.09 * w, up, shade(green, 0.5)), e = point(x + lz / 0.09 * w, 0, z - lx / 0.09 * w, up, shade(green, 0.5)), t = point(x + lx, tall, z + lz, up, green);
      index.push(s, e, t);
      const tx = x + lx * 0.6, tz = z + lz * 0.6, l1 = point(tx, tall * 0.45, tz, up, shade(green, 0.8)), l2 = point(tx + Math.cos(b) * 0.07 - Math.sin(b) * 0.014, tall * 0.62, tz + Math.sin(b) * 0.07 + Math.cos(b) * 0.014, up, green), l3 = point(tx + Math.cos(b) * 0.13, tall * 0.6, tz + Math.sin(b) * 0.13, up, shade(green, 1.4));
      index.push(l1, l2, l3);
    }
    // The head looks up and a little outward.
    const n = new THREE.Vector3(lx * 5, 1, lz * 5).normalize(), side = new THREE.Vector3(1, 0, 0).cross(n).normalize(), over = new THREE.Vector3().crossVectors(n, side), size = (0.034 + rnd() * 0.016) * kind.size, turn = rnd() * TAU, lit = 0.85 + rnd() * 0.3;
    const put = (g, r, lift, c, lean = 0) => { const cx = Math.cos(g), cy = Math.sin(g), p = new THREE.Vector3(x + lx, tall, z + lz).addScaledVector(side, cx * r).addScaledVector(over, cy * r).addScaledVector(n, lift), m = n.clone().addScaledVector(side, -cx * lean).addScaledVector(over, -cy * lean).normalize(); return point(p.x, p.y, p.z, [m.x, m.y, m.z], c); };
    for (let k = 0; k < kind.petals; k++) {
      // One petal: a curved blade, hollow along the middle, rising from the heart and turning over at its tip.
      const g = turn + (k + (rnd() - 0.5) * 0.16) / kind.petals * TAU, own = lit * (0.9 + rnd() * 0.2), cup = kind.cup * (0.8 + rnd() * 0.4), long = 0.92 + rnd() * 0.16, layer = (k % 2) * 0.05;
      let last = null;
      for (const [r, wide, deep] of fine ? [[0.12, 0.34, 0.42], [0.42, 0.8, 0.86], [0.76, 1, 1.02], [0.98, 0.62, 1.12]] : [[0.12, 0.34, 0.42], [0.7, 1, 1], [0.98, 0.62, 1.12]]) {
        const w = kind.wide * wide, out = r * long * size, rise = size * (cup * (r - 0.55 * r * r * r) + layer), at = Math.hypot(out, w * size), swing = Math.atan2(w * size, out), c = mixed(kind.throat, colour, Math.min(1, r * 1.9)).map(v => v * deep * own);
        const row = [put(g - swing, at, rise + size * 0.09 * wide, c, 0.5), put(g, out, rise - size * 0.02, c.map(v => v * 0.86), 0.35), put(g + swing, at, rise + size * 0.09 * wide, c, 0.5)];
        if (last) for (const q of [0, 1]) index.push(last[q], row[q], last[q + 1], last[q + 1], row[q], row[q + 1]);
        last = row;
      }
      const tip = put(g, size * long * kind.tip, size * (cup * 0.42 + layer), shade(colour, 1.18 * own), 0.2);
      index.push(last[0], tip, last[1], last[1], tip, last[2]);
    }
    const sides = fine ? 7 : 5, rim = Array.from({ length: sides }, (_, k) => put(k / sides * TAU, size * kind.heart, size * 0.1, shade(kind.eye, 0.55), -0.8)), crown = Array.from({ length: sides }, (_, k) => put((k + 0.5) / sides * TAU, size * kind.heart * 0.62, size * (0.1 + kind.heart * 0.62), kind.eye, -0.4)), top = put(0, 0, size * (0.1 + kind.heart * 0.78), shade(kind.eye, 1.15));
    for (let k = 0; k < sides; k++) { const q = (k + 1) % sides; index.push(rim[k], rim[q], crown[k], rim[q], crown[q], crown[k], crown[k], crown[q], top); }
  }
  const g = new THREE.BufferGeometry().setIndex(index);
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(tone, 3));
  return g;
}

/** A slender trunk under a wheel of arching fronds, each with its own leaflets. */
function treeFern(seed, fronds, fine) {
  const rnd = random(seed), position = [], normal = [], tone = [], index = [], at = new THREE.Vector3(), way = new THREE.Vector3(), side = new THREE.Vector3(), n = new THREE.Vector3(), last = new THREE.Vector3();
  const uv = [], point = (x, y, z, nx, ny, nz, r, g, b, u = -9, v = 0) => { position.push(x, y, z); normal.push(nx, ny, nz); tone.push(r, g, b); uv.push(u, v); return position.length / 3 - 1; };
  const tall = 4.4, bow = 0.35 + rnd() * 0.3, rings = fine ? 16 : 10, round = fine ? 14 : 9, girth = t => 0.105 - 0.025 * t + 0.1 * Math.exp(-t * 11) + 0.03 * Math.exp(-((t - 1) ** 2) * 60);
  for (let i = 0; i <= rings; i++) for (let k = 0; k <= round; k++) { // see fernTrunk
    const t = i / rings, a = k / round * TAU, r = girth(t) * (1 + 0.05 * Math.sin(a * 3 + t * 9) + 0.04 * Math.sin(t * 40 + a));
    point(bow * t * t + Math.cos(a) * r, tall * t - 0.15, Math.sin(a) * r, Math.cos(a), 0, Math.sin(a), 1, 1, 1, k / round, tall * t);
  }
  for (let i = 0; i < rings; i++) for (let k = 0; k < round; k++) { const a = i * (round + 1) + k, b = a + round + 1; index.push(a, b, a + 1, a + 1, b, b + 1); }
  for (let k = 0; k < 170; k++) rnd(), rnd(), rnd(), rnd(), rnd(), rnd();
  const own = random(seed * 17), stubs = fine ? 330 : 190;
  for (let k = 0; k < stubs; k++) { // what is left of old fronds: thin stalks that lean out and up, thicker and longer towards the crown
    const t = 1 - (1 - (k + own()) / stubs) ** 1.35 * 0.97, a = k * 2.39996 + own() * 0.7, r = girth(t), y = tall * t - 0.12, c = Math.cos(a), s = Math.sin(a), near = t ** 3, w = 0.007 + own() * 0.006 + near * 0.008, long = 0.05 + own() * 0.1 + near * 0.22 * own(), out = long * (0.3 + own() * 0.5), up = long, x = bow * t * t, d = 0.6 + own() * 0.9, red = own() * 0.3, bend = (own() - 0.5) * long * 0.6;
    const at_ = (q, side_, off) => [x + c * (r * 0.96 + off) - s * (side_ * w * q + bend * (1 - q)), 0, s * (r * 0.96 + off) + c * (side_ * w * q + bend * (1 - q))];
    const l_ = at_(1, 1, 0), q_ = at_(1, -1, 0), ml = at_(0.75, 1, out * 0.6), mr = at_(0.75, -1, out * 0.6), e_ = at_(0, 0, out);
    const l = point(l_[0], y, l_[2], c - s * 0.6, 0.2, s + c * 0.6, 0.03 * d, 0.02 * d, 0.012 * d, 2, 0), q = point(q_[0], y, q_[2], c + s * 0.6, 0.2, s - c * 0.6, 0.03 * d, 0.02 * d, 0.012 * d, 3, 0);
    const m = point(ml[0], y + up * 0.5, ml[2], c - s * 0.5, 0.3, s + c * 0.5, 0.085 * d, (0.06 - 0.016 * red) * d, 0.034 * d, 2, 0.6), m2 = point(mr[0], y + up * 0.5, mr[2], c + s * 0.5, 0.3, s - c * 0.5, 0.085 * d, (0.06 - 0.016 * red) * d, 0.034 * d, 3, 0.6), e = point(e_[0], y + up, e_[2], c, 0.5, s, 0.14 * d, (0.105 - 0.03 * red) * d, 0.06 * d, 2.5, 1);
    index.push(l, m, q, q, m, m2, m, e, m2);
  }
  for (let f = 0; f < fronds + 6; f++) {
    const dead = f >= fronds; // brown ones that hang on below the crown
    const young = !dead && f >= fronds - 3, a = f * 2.39996 + rnd() * 0.3, long = (dead ? 1.1 : young ? 1.5 : 2.5) + rnd() * 0.7, lift = dead ? -0.5 - rnd() * 0.3 : young ? 1.25 : 0.55 + rnd() * 0.45, droop = dead ? 0.6 : young ? 0.9 : 1.5 + rnd() * 0.5, pairs = dead ? 9 : fine ? 30 : 25, green = dead ? [0.13, 0.085, 0.04] : [0.085, 0.17, 0.04];
    const curve = s => { // out and up, then over
      const turn = lift - droop * s, reach = long * s;
      return at.set(bow + Math.cos(a) * reach * Math.cos(turn * 0.7) * (1 - 0.12 * s), tall - 0.12 + reach * Math.sin(lift) * (1 - s * 0.55) - 0.32 * long * droop * s * s * s, Math.sin(a) * reach * Math.cos(turn * 0.7) * (1 - 0.12 * s));
    };
    side.set(-Math.sin(a), 0, Math.cos(a));
    curve(0); last.copy(at);
    let stem = -1;
    const shade = 0.8 + rnd() * 0.4;
    for (let i = 1; i <= pairs; i++) {
      const s = i / pairs;
      curve(s);
      way.subVectors(at, last).normalize();
      n.crossVectors(side, way).normalize();
      if (n.y < 0) n.negate();
      const wide = 0.52 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.1 + s * 0.88)), 0.75) * (young ? 0.55 : 1), half = long / pairs * (fine ? 0.5 : 0.46), g = shade * (0.55 + 0.6 * s);
      for (const q of [-1, 1]) {
        const c = (x, back) => [at.x + side.x * q * x * wide + way.x * (x * 0.17 + back), at.y + way.y * (x * 0.17 + back) - x * x * wide * 0.3, at.z + side.z * q * x * wide + way.z * (x * 0.17 + back)];
        const m = [n.x + side.x * q * 0.3, n.y, n.z + side.z * q * 0.3], col = k => green.map(v => v * g * k);
        const long_ = 0.93 + rnd() * 0.14, up_ = n.y * wide * 0.05, sag = (x, back, k) => { const v = c(x * long_, back); v[1] += up_ * k; return v; };
        if (fine) { // a slim blade folded along its middle, its edges lifted
          const foot = point(...c(0, 0), ...m, ...col(0.5)), spine = point(...sag(0.42, 0, -1), ...m, ...col(0.72)), low = point(...sag(0.3, -half * 0.8, 1), ...m, ...col(0.95)), high = point(...sag(0.3, half * 0.8, 1), ...m, ...col(1)), low2 = point(...sag(0.66, -half * 0.55, 0.6), ...m, ...col(1.08)), high2 = point(...sag(0.66, half * 0.55, 0.6), ...m, ...col(1.12)), tip = point(...sag(1, 0, -2), ...m, ...col(1.3));
          index.push(foot, low, spine, foot, spine, high, low, low2, spine, spine, high2, high, low2, tip, spine, spine, tip, high2);
        } else {
          const foot = point(...c(0, 0), ...m, ...col(0.6)), low = point(...c(0.45, -half), ...m, ...col(0.95)), high = point(...c(0.45, half), ...m, ...col(0.95)), tip = point(...c(1, 0), ...m, ...col(1.25));
          index.push(foot, low, high, low, tip, high);
        }
      }
      const l = point(at.x - side.x * 0.014, at.y, at.z - side.z * 0.014, n.x, n.y, n.z, 0.09, 0.075, 0.03), r = point(at.x + side.x * 0.014, at.y, at.z + side.z * 0.014, n.x, n.y, n.z, 0.09, 0.075, 0.03);
      if (stem >= 0) index.push(stem, stem + 1, l, stem + 1, r, l);
      stem = l;
      last.copy(at);
    }
  }
  const g = new THREE.BufferGeometry().setIndex(index);
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(tone, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  return g;
}

function addReeds(scene, rnd, spots) {
  const position = [], normal = [], tone = [], index = [];
  for (let b = 0; b < 9; b++) {
    const a = rnd() * TAU, d = rnd() * 0.22, x = Math.cos(a) * d, z = Math.sin(a) * d, tall = 0.7 + rnd() * 0.75, lean = 0.12 + rnd() * 0.42, face = rnd() * TAU, wide = 0.012 + rnd() * 0.012;
    const base = position.length / 3;
    for (const s of [0, 0.35, 0.7, 1]) {
      for (const side of s === 1 ? [0] : [-1, 1]) {
        position.push(x + Math.cos(a) * lean * s * s + Math.cos(face) * wide * side * (1.1 - s * 0.7), tall * (s - 0.18 * lean * s * s), z + Math.sin(a) * lean * s * s + Math.sin(face) * wide * side * (1.1 - s * 0.7));
        normal.push(Math.cos(a) * 0.6, 0.9, Math.sin(a) * 0.6);
        const t = 0.35 + 0.75 * s;
        tone.push(0.13 * t + 0.05 * s, 0.2 * t, 0.055 * t);
      }
    }
    index.push(base, base + 1, base + 3, base, base + 3, base + 2, base + 2, base + 3, base + 5, base + 2, base + 5, base + 4, base + 4, base + 5, base + 6);
  }
  const g = new THREE.BufferGeometry().setIndex(index);
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(tone, 3));
  const material = leafy({}, 'reeds', 1.6);
  material.vertexColors = true;
  scatter(scene, g, material, spots.map(p => ({ ...p, y: heightAt(p.x, p.z) - 0.05, ry: rnd() * TAU, s: 0.7 + rnd() * 0.75, colour: new THREE.Color().setHSL(0.16 + rnd() * 0.14, 0.4, 0.72) })), { far: 75 });
}

function addPebbles(scene, rnd, spots) {
  const kinds = [1, 2, 3].map(k => {
    const g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = 0.78 + 0.4 * noise(x * 1.3 + k * 9 + y, z * 1.3 - y + k * 4);
      p.setXYZ(i, x * r * 1.15, y * r * 0.55, z * r);
    }
    g.computeVertexNormals();
    // the flat faces of an icosahedron, rounded off
    const n = g.attributes.normal;
    for (let i = 0; i < p.count; i++) {
      const v = new THREE.Vector3(p.getX(i), p.getY(i) * 2.2, p.getZ(i)).normalize().lerp(new THREE.Vector3(n.getX(i), n.getY(i), n.getZ(i)), 0.25).normalize();
      n.setXYZ(i, v.x, v.y, v.z);
    }
    return g;
  }), sets = kinds.map(() => []);
  for (const p of spots) {
    for (let i = 0, n = 1 + Math.floor(rnd() * 3); i < n; i++) {
      const x = p.x + (rnd() - 0.5) * 0.9, z = p.z + (rnd() - 0.5) * 0.9, s = 0.035 + rnd() ** 3 * 0.2;
      sets[Math.floor(rnd() * 3)].push({ x, y: heightAt(x, z) - s * 0.08, z, ry: rnd() * TAU, s, tilt: (rnd() - 0.5) * 0.4, colour: new THREE.Color().setHSL(rnd() < 0.5 ? 0.08 : 0.2, 0.05 + rnd() * 0.09, 0.27 + rnd() ** 2 * 0.24) });
    }
  }
  // Speckled, some with a pale vein, damp and dark towards the water.
  const material = patch(new THREE.MeshStandardMaterial({ roughness: 0.75, envMapIntensity: 0.6 }), 'pebble', shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vStone; varying vec2 vLies;').replace('#include <begin_vertex>', `#include <begin_vertex>
      vStone = position; vLies = vec2(0.);
      #ifdef USE_INSTANCING
        vLies = vec2((instanceMatrix * vec4(position, 1.)).y, fract(instanceMatrix[3].x * 7.31 + instanceMatrix[3].z * 3.17));
      #endif`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vStone; varying vec2 vLies;\n${NOISE_GLSL}`).replace('#include <color_fragment>', `#include <color_fragment>
      vec2 on_ = vStone.xz + vStone.y * vec2(.7, -.5) + vLies.y * 20.; float grain_ = vnoise(on_ * 9.) * .55 + vnoise(on_ * 23.) * .45, vein_ = smoothstep(.05, .015, abs(vnoise(on_ * 1.3 + 3.) - .5)) * step(.62, vLies.y), wet_ = smoothstep(.14, .02, vLies.x);
      diffuseColor.rgb *= mix(.62, 1.4, grain_) * mix(1., .5, wet_); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.42, .4, .36) * mix(1., .6, wet_), vein_ * .7);`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, .28, wet_);');
  });
  kinds.forEach((g, i) => scatter(scene, g, material, sets[i], { far: 34, cell: 40 }));
}

/** Small cyan mushrooms, clustered at the feet of trees and along the banks. */
function addGlowcaps(scene, rnd, place, free) {
  const cap = new THREE.LatheGeometry([[0, 0.3], [0.07, 0.285], [0.125, 0.235], [0.14, 0.19], [0.1, 0.185], [0.02, 0.2]].map(p => new THREE.Vector2(...p)), 10);
  const stem = new THREE.CylinderGeometry(0.014, 0.024, 0.2, 6, 1, true).translate(0, 0.1, 0);
  const geometry = mergeGeometries([cap, stem]), spots = [];
  const centres = place(150, (x, z) => heightAt(x, z) > 0.3 && pathAt(x, z) > 1.2 && slopeAt(x, z) < 0.7 && !free(x, z, 1.6) && free(x, z, -0.4));
  for (const c of centres) {
    const n = 3 + Math.floor(rnd() * 7);
    for (let i = 0; i < n; i++) {
      const x = c.x + (rnd() - 0.5) * 1.3, z = c.z + (rnd() - 0.5) * 1.3;
      spots.push({ x, y: heightAt(x, z) - 0.02, z, ry: rnd() * TAU, s: 0.45 + rnd() * 1.1, tilt: (rnd() - 0.5) * 0.4 });
    }
  }
  const material = patch(new THREE.MeshStandardMaterial({ color: 0x3a6f74, emissive: 0x35d6d0, roughness: 0.4 }), 'glowcap', shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying float vH; varying float vBeat; uniform float uTime;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vH = position.y; vBeat = .65 + .35 * sin(uTime * .8 + instanceMatrix[3].x * .7);`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uNight; varying float vH; varying float vBeat;')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance *= (smoothstep(.27, .17, vH) * .9 + .16) * vBeat * (1. + 1.1 * uNight);');
  });
  scatter(scene, geometry, material, spots, { far: 55, receive: false });
}

/** Drifting spores that catch the light around the player. */
export function addSpores(scene, count) {
  const g = new THREE.BufferGeometry(), p = new Float32Array(count * 3), s = new Float32Array(count), rnd = random(3);
  for (let i = 0; i < count; i++) {
    p.set([rnd(), rnd(), rnd()], i * 3);
    s[i] = rnd();
  }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  g.setAttribute('seed', new THREE.BufferAttribute(s, 1));
  const material = patch(new THREE.PointsMaterial({ size: 1, sizeAttenuation: false, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }), 'spores', shader => {
    shader.uniforms.uAt = { value: feet.value };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float seed; uniform float uTime, uDusk, uNight; uniform vec3 uAt; varying float vGlow; varying float vFly;')
      .replace('#include <begin_vertex>', `
        vec3 box = vec3(34., 9., 34.);
        vec3 drift = position * box + vec3(uTime * .28 + sin(uTime * .5 + seed * 40.) * .5, sin(uTime * .35 + seed * 90.) * .6, uTime * .16 + cos(uTime * .4 + seed * 70.) * .5);
        vec3 transformed = mod(drift - uAt, box) - box * vec3(.5, .12, .5) + uAt;
        vGlow = (.35 + .65 * sin(uTime * (.6 + seed) + seed * 30.) * .5 + .3) * smoothstep(17., 9., length(transformed.xz - uAt.xz));
        vFly = uDusk * step(.45, fract(seed * 7.31)); // in the evening half of them are fireflies, that wander and blink
        transformed += vFly * vec3(sin(uTime * 1.1 + seed * 50.), sin(uTime * .8 + seed * 31.) * .6, cos(uTime * .9 + seed * 77.)) * .7;
        vGlow = mix(vGlow, vGlow * 2. * smoothstep(.1, .8, sin(uTime * (1.2 + seed) + seed * 200.)) + .04, vFly);`)
      .replace('gl_PointSize = size;', 'gl_PointSize = min((22. + seed * 34.) * (1. + vFly * 1.8) / max(-mvPosition.z, .8), 16. + 14. * vFly) * step(1.2, -mvPosition.z);');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vGlow, vFly;')
      .replace('#include <map_particle_fragment>', `
        float d = length(gl_PointCoord - .5); diffuseColor.rgb = mix(vec3(1., .82, .5), vec3(1.5, 1.7, .4), vFly); diffuseColor.a = mix(smoothstep(.5, .1, d) * .55, exp(-d * d * 60.) + .22 * smoothstep(.5, .0, d), vFly) * vGlow;`);
  });
  const points = new THREE.Points(g, material);
  points.frustumCulled = false;
  scene.add(points);
}
