// Everything knee-high: grass that follows the player, ferns, rocks and glowcaps.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { HALF, PLACES, SIZE, addSolid, fbm, heightAt, noise, pathAt, random, riverAt, slopeAt, solidsNear } from './world.js';
import { NOISE_GLSL, SUN, SWAY_GLSL, patch } from './shading.js';
import { HEIGHT_GLSL, ground } from './terrain.js';
import { scatter } from './scatter.js';

const TAU = Math.PI * 2;
export const eye = { value: new THREE.Vector2() };
export const feet = { value: new THREE.Vector3() };

/**
 * A patch of grass that wraps around the camera, planted entirely on the GPU.
 * `from`: nothing grows nearer than this; a second, plainer patch takes over there and reaches much further.
 */
export function addGrass(scene, { count, reach, blades = 7, from = 0, broad = 1 }) {
  const rnd = random(8), position = [], normal = [], tip = [], index = [], plain = blades < 7;
  for (let b = 0; b < blades; b++) {
    const a = b / blades * TAU + rnd() * 0.6, d = (0.04 + rnd() * 0.22) * (plain ? 2.2 : 1), x = Math.cos(a) * d, z = Math.sin(a) * d;
    const face = rnd() * TAU, wide = (0.011 + rnd() * 0.008) * broad, tall = 0.26 + rnd() * 0.32, lean = 0.1 + rnd() * 0.2;
    const sx = Math.cos(face) * wide, sz = Math.sin(face) * wide, lx = Math.cos(a) * lean, lz = Math.sin(a) * lean;
    const base = position.length / 3;
    for (const [s, w] of plain ? [[0, 1], [1, 0]] : [[0, 1], [0.5, 0.8], [1, 0]]) {
      const ox = x + lx * s * s, oz = z + lz * s * s, y = tall * s * (1 - 0.12 * s);
      for (const side of w ? [-1, 1] : [0]) {
        position.push(ox + sx * w * side, y, oz + sz * w * side);
        normal.push(lx * 0.8, 1, lz * 0.8);
        tip.push(s);
      }
    }
    if (plain) index.push(base, base + 1, base + 2);
    else index.push(base, base + 1, base + 3, base, base + 3, base + 2, base + 2, base + 3, base + 4);
  }
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
  g.setAttribute('tip', new THREE.Float32BufferAttribute(tip, 1));
  g.setIndex(index);
  const spot = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) spot.set([rnd(), rnd(), rnd(), rnd()], i * 4);
  g.setAttribute('spot', new THREE.InstancedBufferAttribute(spot, 4));
  g.instanceCount = count;

  const width = reach * 2;
  const material = patch(new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.9, envMapIntensity: 0.75 }), `grass${from}`, shader => {
    Object.assign(shader.uniforms, { uHeights: ground.heights, uGround: ground.map, uEye: eye, uFeet: feet });
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        attribute float tip; attribute vec4 spot; uniform vec2 uEye; uniform vec3 uFeet; uniform sampler2D uGround;
        varying float vTip; varying vec3 vTone;
        ${HEIGHT_GLSL} ${SWAY_GLSL}`)
      .replace('#include <begin_vertex>', `
        const float W = ${width.toFixed(1)};
        vec2 at = mod(spot.xy * W - uEye, W) - W * .5 + uEye;
        vec4 g = texture2D(uGround, (at + ${HALF.toFixed(1)}) / ${SIZE.toFixed(1)});
        float far = smoothstep(W * .5, W * .3, length(at - uEye))${from ? ` * smoothstep(${(from * 0.75).toFixed(1)}, ${(from * 1.15).toFixed(1)}, length(at - uEye))` : ''};
        float grow = smoothstep(spot.z * .8, spot.z * .8 + .25, g.a) * far * (.55 + spot.w * .75) * step(max(abs(at.x), abs(at.y)), 198.) * smoothstep(9., 4., uFeet.y - landHeight(uEye)); // not from up in the trees
        float turn = spot.z * 6.283; mat2 r = mat2(cos(turn), sin(turn), -sin(turn), cos(turn));
        vec3 transformed = position * vec3(1. + (1. - far) * 1.5, 1., 1. + (1. - far) * 1.5);
        transformed.xz = r * transformed.xz; transformed *= grow;
        transformed.xz += sway(at, tip * tip * .22 * grow);
        vec2 away = at + transformed.xz - uFeet.xz; float close = smoothstep(.75, .1, length(away)) * tip;
        transformed.xz += normalize(away + 1e-4) * close * .28; transformed.y *= 1. - close * .55;
        transformed += vec3(at.x, landHeight(at) - .02, at.y);
        if (grow < .03) transformed = vec3(0., -1e4, 0.);
        transformed.y -= 1.3 * smoothstep(1.7, .8, distance(cameraPosition, transformed)); // never across the lens
        vTip = tip;
        vTone = mix(vec3(.105,.18,.04), vec3(.10,.19,.09), spot.w) * (.6 + .4 * g.b);`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uDusk; varying float vTip; varying vec3 vTone;')
      .replace('#include <map_fragment>', 'diffuseColor.rgb = vTone * mix(.35, 1.45, vTip) + vec3(.05,.045,.0) * vTip * vTip;')
      .replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;')
      .replace('#include <emissivemap_fragment>', `
        vec3 sunDir = normalize((viewMatrix * vec4(${SUN.toArray().map(v => v.toFixed(4)).join(',')}, 0.)).xyz);
        totalEmissiveRadiance += diffuseColor.rgb * mix(vec3(1.2,1.1,.5), vec3(.8,.3,.1), uDusk) * pow(max(dot(-normalize(vViewPosition), sunDir), 0.), 4.) * vTip * .55;`);
  });
  const mesh = new THREE.Mesh(g, material);
  mesh.frustumCulled = false;
  mesh.receiveShadow = true;
  mesh.userData.unmirrored = true;
  scene.add(mesh);
  return mesh;
}

/** Split a model file into its separate pieces, each centred on its own foot. */
function pieces(gltf) {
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

function leafy(material, key, stiffness) {
  const m = new THREE.MeshStandardMaterial({ map: material.map || null, normalMap: material.normalMap || null, roughness: 0.62, side: THREE.DoubleSide });
  return patch(m, key, shader => {
    shader.uniforms.uFeet = feet;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\nuniform vec3 uFeet;\n${SWAY_GLSL}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        #ifdef USE_INSTANCING
          float size = length(instanceMatrix[0].xyz), lift = position.y * size;
          vec2 at = instanceMatrix[3].xz, away = at - uFeet.xz;
          vec2 push = sway(at + position.xz, .1 * lift * ${stiffness.toFixed(2)}) + normalize(away + 1e-4) * smoothstep(.9, .2, length(away)) * lift * .45;
          transformed.xz += (transpose(mat2(instanceMatrix[0].xz, instanceMatrix[2].xz)) * push) / (size * size);
        #endif`);
    shader.fragmentShader = 'uniform float uDusk;\n' + shader.fragmentShader.replace('#include <emissivemap_fragment>', `
        vec3 sunDir = normalize((viewMatrix * vec4(${SUN.toArray().map(v => v.toFixed(4)).join(',')}, 0.)).xyz);
        totalEmissiveRadiance += diffuseColor.rgb * mix(vec3(1.2,1.15,.55), vec3(.8,.3,.1), uDusk) * (.05 * (1. - uDusk) + .75 * pow(max(dot(-normalize(vViewPosition), sunDir), 0.), 4.));`)
      .replace('#include <opaque_fragment>', 'outgoingLight = clamp(outgoingLight, vec3(0.), vec3(3.));\n#include <opaque_fragment>');
  });
}

export function addPlants(scene, models, quality) {
  const rnd = random(404);
  const hsl = (h, s, l) => new THREE.Color().setHSL(h, s, l);
  const free = (x, z, gap) => solidsNear(x, z).every(s => Math.hypot(s.x - x, s.z - z) > s.r + gap);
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

  const grow = (file, spots, { size, far, tint, stiffness = 1, cast = false }) => {
    const kinds = pieces(models[file]), material = leafy(kinds[0].material, file, stiffness), sets = kinds.map(() => []);
    for (const s of spots) {
      const k = Math.floor(rnd() * kinds.length), scale = size[0] + rnd() * (size[1] - size[0]);
      sets[k].push({ ...s, y: heightAt(s.x, s.z) - 0.03, ry: rnd() * TAU, s: scale, tilt: (rnd() - 0.5) * 0.16, colour: tint() });
    }
    kinds.forEach((kind, i) => sets[i].length && scatter(scene, kind.geometry, material, sets[i], { far, cast }));
  };
  const q = quality.plants;
  const clump = (x, z, f, cut) => fbm(x * f + 60, z * f, 2) > cut;
  grow('fern_02', place(1500 * q, (x, z) => clump(x, z, 0.06, 0.47) && soil(x, z, 1.7, -0.2)),
    { size: [1.0, 2.3], far: 62, tint: () => hsl(0.24 + rnd() * 0.12, 0.45, 0.62 + rnd() * 0.15), cast: quality.plantShadows });
  grow('shrub_sorrel_01', place(1900 * q, (x, z) => clump(x + 90, z, 0.08, 0.45) && soil(x, z, 1.1, -0.3)),
    { size: [1.3, 2.4], far: 34, tint: () => hsl(0.3 + rnd() * 0.12, 0.4, 0.7) });
  grow('calathea_orbifolia_01', place(420 * q, (x, z) => (damp(x, z) || clump(x, z + 40, 0.05, 0.6)) && soil(x, z, 2.2, 0)),
    { size: [1.3, 2.6], far: 60, tint: () => hsl(0.42 + rnd() * 0.08, 0.35, 0.7), cast: quality.plantShadows });
  grow('anthurium_botany_01', place(380 * q, (x, z) => (damp(x, z) || clump(x - 50, z, 0.05, 0.58)) && soil(x, z, 2.2, 0)),
    { size: [1.2, 2.4], far: 60, tint: () => hsl(0.33 + rnd() * 0.1, 0.4, 0.66), cast: quality.plantShadows });
  grow('weed_plant_02', place(700 * q, (x, z) => clump(x, z - 70, 0.07, 0.5) && soil(x, z, 1.4, -0.2)),
    { size: [1.0, 2.0], far: 42, tint: () => hsl(0.22 + rnd() * 0.1, 0.45, 0.68) });
  grow('shrub_04', place(170 * q, (x, z) => soil(x, z, 3, 0.4)),
    { size: [1.1, 2.4], far: 85, tint: () => hsl(0.3 + rnd() * 0.14, 0.35, 0.62), cast: true, stiffness: 0.5 });

  // The banks: ferns and broad leaves crowd down to the water, with reeds standing at its edge.
  const bank = (x, z, a, b) => { const r = riverAt(x, z); return r.d > a && r.d < b && pathAt(x, z) > 1.8 && heightAt(x, z) > 0.12 && slopeAt(x, z) < 1 && kept(x, z) && free(x, z, -0.2); };
  grow('fern_02', place(620 * q, (x, z) => bank(x, z, 1.5, 11) && fbm(x * 0.11, z * 0.11 + 30, 2) > 0.42),
    { size: [1.1, 2.6], far: 75, tint: () => hsl(0.27 + rnd() * 0.1, 0.45, 0.62 + rnd() * 0.15), cast: quality.plantShadows });
  grow('calathea_orbifolia_01', place(230 * q, (x, z) => bank(x, z, 1.5, 9) && fbm(x * 0.09 + 50, z * 0.09, 2) > 0.48),
    { size: [1.5, 3], far: 70, tint: () => hsl(0.4 + rnd() * 0.1, 0.35, 0.68), cast: quality.plantShadows });
  addReeds(scene, rnd, place(900 * q, (x, z) => { const h = heightAt(x, z); return h > -0.3 && h < 0.42 && riverAt(x, z).d < 9 && pathAt(x, z) > 2.4 && z > -136 && fbm(x * 0.13 + 9, z * 0.13, 2) > 0.5; }));
  addPebbles(scene, rnd, place(2600 * q, (x, z) => { const h = heightAt(x, z); return h > -0.35 && h < 0.5 && riverAt(x, z).d < 14 && fbm(x * 0.2, z * 0.2 + 5, 2) > 0.4; }));

  // Tree ferns stand in the damp hollows and lean over the streams.
  const crowns = [treeFern(3, 15), treeFern(8, 12)], stand = crowns.map(() => []);
  place(150 * q, (x, z) => soil(x, z, 2.8, 0.9) && kept(x, z) && (riverAt(x, z).d < 13 ? riverAt(x, z).d > 2.5 && fbm(x * 0.07, z * 0.07 + 80, 2) > 0.42 : fbm(x * 0.045 + 20, z * 0.045, 2) > 0.6)
    && Object.values(PLACES).every(p => Math.hypot(p.x - x, p.z - z) > p.r + 1)).forEach(p => {
    const s = 0.6 + rnd() * 0.75;
    stand[rnd() < 0.55 ? 0 : 1].push({ ...p, y: heightAt(p.x, p.z) - 0.1, ry: rnd() * TAU, s, sy: s * (0.75 + rnd() * 0.6), tilt: (rnd() - 0.5) * 0.2, colour: hsl(0.2 + rnd() * 0.14, 0.4, 0.68 + rnd() * 0.2) });
    addSolid(p.x, p.z, 0.3 * s);
  });
  const ferny = leafy({}, 'treefern', 0.22);
  ferny.vertexColors = true;
  crowns.forEach((g, i) => scatter(scene, g, ferny, stand[i], { far: 130, cell: 60, cast: quality.plantShadows }));

  // Mossy rocks: river stones, hillside boulders, and a scatter along the paths.
  const rocks = pieces(models.rock_moss_set_01), sets = rocks.map(() => []);
  const rock = (x, z, s, sink = 0.22) => {
    const k = Math.floor(rnd() * rocks.length), r = rocks[k];
    const scale = s / r.width;
    sets[k].push({ x, y: heightAt(x, z) - r.height * scale * sink, z, ry: rnd() * TAU, s: scale, tilt: (rnd() - 0.5) * 0.3, roll: (rnd() - 0.5) * 0.3 });
    if (s > 0.9) addSolid(x, z, s * 0.4, -Infinity, heightAt(x, z) + s);
  };
  place(150, (x, z) => { const d = riverAt(x, z).d; return d > 2.2 && d < 7 && z > -138 && Math.hypot(x + 8, z - 9) > 9; }).forEach(p => rock(p.x, p.z, 0.5 + rnd() ** 2 * 2.6));
  place(110, (x, z) => pathAt(x, z) > 2.6 && kept(x, z) && free(x, z, 1)).forEach(p => rock(p.x, p.z, 0.6 + rnd() ** 3 * 4.4));
  place(60, (x, z) => slopeAt(x, z) > 0.6 && slopeAt(x, z) < 1.1).forEach(p => rock(p.x, p.z, 2 + rnd() * 5, 0.4));
  for (let i = 0; i < 26; i++) {
    const a = rnd() * Math.PI + Math.PI, d = 11 + rnd() * 6;
    rock(PLACES.falls.x + Math.cos(a) * d * 1.1, PLACES.falls.z + Math.sin(a) * d + 2, 1.2 + rnd() * 2.6, 0.3);
  }
  const stone = rocks[0].material;
  const rockMaterial = mossy(new THREE.MeshStandardMaterial({ map: stone.map, normalMap: stone.normalMap, roughness: 0.85, color: 0xc9d2cf }));
  rocks.forEach((r, i) => scatter(scene, r.geometry, rockMaterial, sets[i], { far: 120, cast: true }));

  const log = pieces(models.dead_tree_trunk)[0], logs = [];
  place(13, (x, z) => pathAt(x, z) > 5 && soil(x, z, 5, 2.5) && slopeAt(x, z) < 0.25).forEach(p => {
    const s = (3 + rnd() * 3.5) / log.width;
    logs.push({ ...p, y: heightAt(p.x, p.z) - log.height * s * 0.18, ry: rnd() * TAU, s });
    addSolid(p.x, p.z, 0.9);
  });
  const logStone = log.material;
  scatter(scene, log.geometry, new THREE.MeshStandardMaterial({ map: logStone.map, normalMap: logStone.normalMap, roughness: 0.95, color: 0xb9c4a6 }), logs, { far: 120, cast: true });

  addGlowcaps(scene, rnd, place, free);
}

/** Moss settles on whatever faces the sky; the water's edge is dark and wet. */
function mossy(material) {
  return patch(material, 'mossy', shader => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vRock; varying float vSky;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vRock = (instanceMatrix * vec4(position, 1.)).xyz; vSky = normalize(mat3(instanceMatrix) * normal).y;`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vRock; varying float vSky; float wet = 0.;\n${NOISE_GLSL}`)
      .replace('#include <map_fragment>', `#include <map_fragment>
        float grain = dot(diffuseColor.rgb, vec3(.33));
        diffuseColor.rgb = mix(vec3(grain), diffuseColor.rgb, .45) * vec3(1.02, 1.06, 1.05) * 1.25;
        float patchy = fbm2(vRock.xz * 1.7 + vRock.y * .8) + (grain - .2) * .5, moss = smoothstep(.62, .95, vSky * .75 + patchy * .75);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.085, .125, .042) * (.6 + patchy * 1.3), moss);
        wet = smoothstep(.34, .02, vRock.y); diffuseColor.rgb *= mix(1., .42, wet);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(mix(roughness, .97, moss), .3, wet);');
  });
}

/** A slender trunk under a wheel of arching fronds, each with its own leaflets. */
function treeFern(seed, fronds) {
  const rnd = random(seed), position = [], normal = [], tone = [], index = [], at = new THREE.Vector3(), way = new THREE.Vector3(), side = new THREE.Vector3(), n = new THREE.Vector3(), last = new THREE.Vector3();
  const point = (x, y, z, nx, ny, nz, r, g, b) => { position.push(x, y, z); normal.push(nx, ny, nz); tone.push(r, g, b); return position.length / 3 - 1; };
  const tall = 4.4, bow = 0.35 + rnd() * 0.3, rings = 9;
  for (let i = 0; i <= rings; i++) for (let k = 0; k <= 7; k++) { // shaggy with the stubs of old fronds
    const t = i / rings, a = k / 7 * TAU, r = (0.2 - 0.07 * t + 0.1 * Math.exp(-t * 9)) * (i % 2 ? 1.16 : 0.9), dark = i % 2 ? 1 : 0.55;
    point(bow * t * t + Math.cos(a) * r, tall * t - 0.15, Math.sin(a) * r, Math.cos(a), i % 2 ? 0.4 : -0.3, Math.sin(a), 0.085 * dark, 0.06 * dark, 0.035 * dark);
  }
  for (let i = 0; i < rings; i++) for (let k = 0; k < 7; k++) { const a = i * 8 + k, b = a + 8; index.push(a, b, a + 1, a + 1, b, b + 1); }
  for (let f = 0; f < fronds; f++) {
    const young = f >= fronds - 3, a = f * 2.39996 + rnd() * 0.3, long = (young ? 1.5 : 2.5) + rnd() * 0.7, lift = young ? 1.25 : 0.55 + rnd() * 0.45, droop = young ? 0.9 : 1.5 + rnd() * 0.5, pairs = 17;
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
      const wide = 0.52 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.1 + s * 0.88)), 0.75) * (young ? 0.55 : 1), half = long / pairs * 0.46, g = shade * (0.55 + 0.6 * s);
      for (const q of [-1, 1]) {
        const c = (x, back) => [at.x + side.x * q * x * wide + way.x * (x * 0.17 + back), at.y + way.y * (x * 0.17 + back) - x * x * wide * 0.3, at.z + side.z * q * x * wide + way.z * (x * 0.17 + back)];
        const m = [n.x + side.x * q * 0.3, n.y, n.z + side.z * q * 0.3], col = k => [0.085 * g * k, 0.17 * g * k, 0.04 * g * k];
        const foot = point(...c(0, 0), ...m, ...col(0.6)), low = point(...c(0.45, -half), ...m, ...col(0.95)), high = point(...c(0.45, half), ...m, ...col(0.95)), tip = point(...c(1, 0), ...m, ...col(1.25));
        index.push(foot, low, high, low, tip, high);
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
      sets[Math.floor(rnd() * 3)].push({ x, y: heightAt(x, z) + s * 0.1, z, ry: rnd() * TAU, s, tilt: (rnd() - 0.5) * 0.4, colour: new THREE.Color().setHSL(rnd() < 0.5 ? 0.08 : 0.2, 0.08 + rnd() * 0.12, 0.07 + rnd() ** 2 * 0.2) });
    }
  }
  const material = new THREE.MeshStandardMaterial({ roughness: 0.7, envMapIntensity: 0.6 });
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
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vH; varying float vBeat;')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance *= (smoothstep(.27, .17, vH) * .9 + .16) * vBeat;');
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
      .replace('#include <common>', '#include <common>\nattribute float seed; uniform float uTime, uDusk; uniform vec3 uAt; varying float vGlow; varying float vFly;')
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
