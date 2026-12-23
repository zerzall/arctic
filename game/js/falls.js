// Silverveil Falls and the lesser one: curtains of water, the rocks they split on, and their spray.
import * as THREE from 'three';
import { FALLS, heightAt, noise, random } from './world.js';
import { NOISE_GLSL, byHour, mistHue, patch, time } from './shading.js';
import { pieces } from './plants.js';

/** Water falls faster and faster until the air holds it back; at FAST metres a second it gains no more. */
const FAST = 17, HEAD = 0.5, G = 9.8; // HEAD: as if it had already come down this far when it leaves the brink
const FELL = /* glsl */`float fell(float d, float fast){ float x = d * ${G} / (fast * fast); return fast / ${G} * (x + log(1. + sqrt(max(1. - exp(-2. * x), 0.)))); }`;
/** Rocks that stand in the way: those at the brink and those hidden in the wall behind: how far across (metres from the middle), how far down, half their width, and how long the gap below them is. */
const BREAKS = [
  [[1.9, 0.3, 1.05, 9], [-4.6, 0.3, 0.85, 6], [-3.6, 14, 1, 11], [3.4, 21, 0.8, 9]],
  [[0.6, 0.2, 0.55, 6], [-1.2, 13, 0.7, 9]],
];
/** GLSL: the colours of water full of air, from its hollows to what stands in the light. */
const WHITE = /* glsl */`vec3 whitewater(float light){ return mix(mix(vec3(.082,.096,.092), vec3(.46,.475,.462), smoothstep(.08, .5, light)), vec3(1.,.985,.96), smoothstep(.38, .82, light)); }`;

/** A sheet of water that follows the ledge, bends over its lip and drops to the pool. */
function sheet(fall, columns, spread, push, seed) {
  const position = [], uv = [], index = [], rows = 46, back0 = 9, brink = [];
  const spot = (o, s) => [fall.x + fall.dx * s - fall.dz * o, fall.z + fall.dz * s + fall.dx * o]; // o: sideways, s: the way the water runs
  const land = (o, s) => heightAt(...spot(o, s));
  for (let c = 0; c <= columns; c++) {
    const o = (c / columns - 0.5) * fall.width * spread;
    let lip = 0;
    for (let s = -24; s < 3; s += 0.25) if (land(o, s) > fall.high * 0.74) lip = s;
    brink.push({ lip, top: land(o, lip - 1.2) + 0.32 });
  }
  for (let k = 0; k < 6; k++) { // an even brink, whatever the rock does
    for (let c = 1; c < columns; c++) {
      brink[c].lip = (brink[c - 1].lip + 2 * brink[c].lip + brink[c + 1].lip) / 4;
      brink[c].top = (brink[c - 1].top + 2 * brink[c].top + brink[c + 1].top) / 4;
    }
  }
  brink.forEach((b, c) => { b.lip += (noise(c * 0.7 + seed * 5, 8) - 0.5) * 0.9; b.top += (noise(c * 0.55 + seed * 3, 5) - 0.5) * 0.24; }); // but no ruler has drawn it
  // How far out the water hangs at each height: its own curve, or just clear of the rock where that juts out further.
  const front = rows - 8, reach = brink.map(({ lip, top }, c) => {
    const u = c / columns, o = (u - 0.5) * fall.width * spread, wander = (noise(u * 6 + seed, 2) - 0.5) * 1.6;
    return Array.from({ length: front + 1 }, (_, r) => {
      const t = r / front, y = (top - 0.25) * (1 - t) - 0.35 * t, own = lip + 0.4 + (3 + push + wander) * Math.sqrt(t);
      for (let s = lip + 11; s > own - 0.8; s -= 0.25) if (land(o * (1 + 0.12 * t), s) > y) return s + 0.8;
      return own;
    });
  });
  for (let k = 0; k < 5; k++) { // drawn smooth, sideways and down, but never back into the rock
    const old = reach.map(a => a.slice()), at = (c, r) => old[Math.min(Math.max(c, 0), columns)][Math.min(Math.max(r, 0), front)];
    for (let c = 0; c <= columns; c++) for (let r = 1; r <= front; r++) reach[c][r] = Math.max(at(c, r) - 0.08, (at(c - 1, r) + at(c + 1, r) + at(c, r - 1) + at(c, r + 1) + 2 * at(c, r)) / 6);
  }
  for (let c = 0; c <= columns; c++) {
    const u = c / columns, o = (u - 0.5) * fall.width * spread, { lip, top } = brink[c];
    let along = 0, last = null;
    for (let r = 0; r <= rows; r++) {
      const back = r < 8, t = back ? r / 8 : (r - 8) / (rows - 8);
      const s = back ? lip - back0 + (back0 + 0.4) * t : reach[c][r - 8];
      const fallTo = (top - 0.25) * (1 - t) - 0.35 * t, [x, z] = spot(o * (back ? 1 : 1 + 0.12 * t), s);
      const y = back ? Math.max(top - 0.25 * t * t, heightAt(x, z) + 0.12) : Math.max(fallTo, heightAt(x, z) + 0.35);
      const p = [x, y, z];
      if (last) along += Math.hypot(p[1] - last[1], (s - last.s));
      last = Object.assign(p, { s });
      position.push(p[0], p[1], p[2]);
      uv.push(u, along);
    }
  }
  for (let c = 0; c < columns; c++) {
    for (let r = 0; r < rows; r++) {
      const a = c * (rows + 1) + r, b = a + rows + 1;
      index.push(a, a + 1, b, b, a + 1, b + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.userData.line = u => { const c = Math.min(Math.max(u, 0), 1) * columns, i = Math.min(Math.floor(c), columns - 1), q = c - i, on = v => v(i) * (1 - q) + v(i + 1) * q; return { lip: on(j => brink[j].lip), top: on(j => brink[j].top), foot: on(j => reach[j][front]) }; };
  g.userData.foot = reach.reduce((sum, a) => sum + a[front], 0) / reach.length; // how far out it strikes the pool
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

function curtain(k, seed, wide, high, front, strength, maps) {
  const rocks = BREAKS[k], n = v => v.toFixed(2);
  return patch(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6, transparent: true, depthWrite: false, side: THREE.DoubleSide }), `curtain${seed}`, shader => {
    shader.uniforms.tFalls = { value: maps.falls };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vFall;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvFall = uv;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec2 vFall; uniform float uTime, uDusk, uNight; uniform sampler2D tFalls; float light_, glass;\n${NOISE_GLSL}\n${FELL}\n${WHITE}
        const vec4 ROCKS[${rocks.length}] = vec4[${rocks.length}](${rocks.map(r => `vec4(${r.map(n).join(', ')})`).join(', ')});
        /** The picture of falling water, carried down as real water is: \`tile\`: metres across, seconds down. */
        vec3 water(float x, float since, vec2 tile, float off){ return texture2D(tFalls, vec2(x / tile.x + off, since / tile.y + off * 3.7)).rgb; }`)
      .replace('#include <map_fragment>', `
        float drop = max(vFall.y - 9.2, 0.), deep = drop / ${n(high)}, x = (vFall.x - .5) * ${n(wide)}, age = fell(drop + ${HEAD}, ${n(FAST)});
        float since = uTime - age, swing = (vnoise(vec2(since * .8, ${n(seed)})) - .5) * deep * 1.5; // gusts and surges travel down with the water
        float much = vnoise(vec2(x * .3 + ${n(seed * 9)}, since * .22)) * .6 + vnoise(vec2(x * .95 + ${n(seed * 5)}, since * .5)) * .4; // heavier here, thinner there
        float side = abs(vFall.x - .5) * 2.; vec2 at = vec2(x + swing, since);
        vec3 a = water(at.x, at.y, vec2(14.6, 1.9), ${n(seed * 0.37)}), b = water(-at.x * .96, uTime * ${front ? '.94' : '1.06'} - fell(drop + ${HEAD}, ${front ? '15.' : '19.'}), vec2(8.9, 1.2), ${n(seed * 0.61 + 0.2)}), c = water(at.x * .9, uTime - fell(drop + ${HEAD}, 18.), vec2(31., 4.1), ${n(seed * 0.23 + 0.5)});
        float over = smoothstep(.35, .8, b.r * .7 + much * .5), D = 1. - (1. - a.r) * (1. - b.r * over * .9); light_ = mix(a.g, b.g, over * b.r);
        float close_ = smoothstep(26., 7., length(vViewPosition)); if (close_ > 0.) { vec3 d = water(at.x + .7, at.y, vec2(4.7, .62), .31); D = mix(D, clamp(D * (.6 + .75 * d.r), 0., 1.), close_ * .8); light_ = mix(light_, light_ * (.62 + .72 * d.g), close_ * .8); } // more threads for whoever stands near
        float bulk = smoothstep(.3, .74, c.r * .5 * c.g * 1.6 + much * .62), solid_ = smoothstep(.42, .02, deep + (much - .5) * .3), pile = 0., gap = 0., shear = 0.;
        for (int i = 0; i < ${rocks.length}; i++) { vec4 r = ROCKS[i]; vec2 q = vec2(x - r.x, drop - r.y); if (abs(q.x) > r.z * 2.6 || q.y < -r.z * 2. || q.y > r.w) continue;
          float half_ = r.z * (1. - .75 * smoothstep(0., r.w, q.y)) * (1. + .5 * (vnoise(vec2(since * 2.2, r.x)) - .5)), dome = q.y - q.x * q.x / r.z * .9 - (vnoise(vec2(q.x * 3. + r.x, since * 1.7)) - .4) * .7, down = smoothstep(-.1, r.z * .9, dome);
          gap = max(gap, down * smoothstep(1.12, .7, abs(q.x) / half_ + (D - .5) * .7) * smoothstep(r.w, r.w * .45, q.y + (a.r - .5) * r.w * .6));
          shear = max(shear, down * exp(-pow((abs(q.x) - half_ * 1.12) / .34, 2.)) * smoothstep(r.w, 0., q.y));
          pile = max(pile, exp(-dot(q * vec2(.9, 1.15) + vec2(0., r.z * .35), q * vec2(.9, 1.15) + vec2(0., r.z * .35)) / (r.z * r.z) * 1.1)); }
        bulk = max(bulk, solid_ * .72);
        D = clamp(D + pile * .6 + shear * .45, 0., 1.); light_ = clamp(light_ + pile * .3 + shear * .22, 0., 1.);
        float rim = smoothstep(.5, 1.02, side + (much - .5) * .62 + (vnoise(vec2(drop * .16 + (vFall.x > .5 ? 7. : 0.), ${n(seed)})) - .5) * .3); // towards its sides it comes apart into threads
        float veil = pow(D, mix(${front ? '1.9' : '.8'}, 5.5, rim)) * mix(${front ? '.3' : '.62'}, 1.15, bulk);
        float cover = clamp(max(veil, solid_ * ${front ? '.35' : '.86'} * (1. - rim)) * (1. - smoothstep(.85, 1., side)), 0., 1.); // near the brink it is still one sheet
        glass = smoothstep(2.6, .2, drop) * smoothstep(1., .75, side); // it rolls over the edge thick and clear, with white threads drawn out in it
        light_ = (light_ - .12) * mix(.55, 1.34, bulk) * mix(1., .8, rim); light_ = mix(light_, .5 + .42 * light_, smoothstep(.5, 1., deep) * .55); light_ += .16 * smoothstep(35., 110., length(vViewPosition));
        vec3 foam_ = whitewater(light_); float thread = smoothstep(.45, .9, D * .6 + a.g * .5);
        diffuseColor.rgb = mix(foam_, mix(vec3(.05,.095,.085), foam_, thread * .85), glass);
        diffuseColor.rgb *= mix(.2, 1., smoothstep(-.2, 1.5, vFall.y - 9.2 + (D - .5) * .8)); cover = mix(cover, max(cover, .8), glass); cover *= 1. - gap * .96;
        diffuseColor.rgb += a.b * (1. - glass) * .1 * smoothstep(.05, .3, deep);
        cover = max(cover, a.b * .55 * smoothstep(.95, .6, side) * (1. - gap));
        diffuseColor.a = cover * ${n(strength)} * smoothstep(8.7, 9.5, vFall.y + (D - .5) * 1.1) * mix(1., .6, smoothstep(.9, 1., deep + (much - .5) * .1));`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(roughness, .12, glass);')
      .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.directDiffuse *= mix(.22, .03, glass); reflectedLight.directSpecular *= .02; reflectedLight.indirectSpecular *= .3; // it hangs in the shade of its own cliff')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb * (.35 + .65 * light_) * (1. - .7 * glass) * mix(vec3(.2,.205,.2), mix(vec3(.075,.075,.11), vec3(.05,.085,.11), uNight), uDusk);');
  });
}

/** What the water throws up where it strikes, and the spray that drifts off. `seen`: the last picture, so that no puff is cut by what stands in it. */
function addSpray(scene, foot, fine, maps, seen) {
  const at = [], way = [], rnd = random(6021);
  const put = (f, k, o, s, y, kind) => { at.push(f.x + f.dx * s - f.dz * o, y, f.z + f.dz * s + f.dx * o, rnd()); way.push(f.dx, f.dz, kind, rnd()); };
  FALLS.forEach((f, k) => {
    const many = fine ? 1 : 0.75;
    for (let i = 0; i < f.width * 4.5 * many; i++) put(f, k, (rnd() - 0.5) * f.width * 1.3, foot[k] - 1.6 + rnd() * 6, 0.2, 0); // drifting puffs
    for (let i = 0; i < f.width * 3.4 * many; i++) put(f, k, (rnd() - 0.5) * f.width * 1.12, foot[k] - 1 + rnd() * 1.8, -0.15, 1); // bursts from the pool
  });
  const g = new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(1, 1));
  g.setAttribute('at', new THREE.InstancedBufferAttribute(new Float32Array(at), 4));
  g.setAttribute('way', new THREE.InstancedBufferAttribute(new Float32Array(way), 4));
  g.instanceCount = at.length / 4;
  const lit = { value: new THREE.Color() }, shaded = { value: new THREE.Color() };
  byHour(() => { lit.value.copy(mistHue.value).multiplyScalar(1.16); shaded.value.copy(mistHue.value).multiplyScalar(0.55); });
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { uTime: time, uLit: lit, uShaded: shaded, tSpray: { value: maps.spray }, ...seen },
    vertexShader: /* glsl */`attribute vec4 at, way; uniform float uTime; varying vec2 vUv_; varying float vA, vFar, vDrop; varying vec4 vClip;
      void main(){ vec3 p = at.xyz; float h = at.w, kind = way.z, w, t, turn = 0., sprite = floor(way.w * 3.999), life; vec2 q = position.xy; vec3 out_ = vec3(way.x, 0., way.y), side = vec3(-way.y, 0., way.x);
        if (kind < .5) { life = fract(uTime * (.05 + h * .06) + h * 17.); p += out_ * life * (3. + 6. * way.w) + side * (sin(h * 40.) * 2.6 * life); p.y += .6 + life * (2. + 8.5 * h * h); w = t = 2.6 + life * (5.5 + 4. * h); turn = (h - .5) * 5. + life * (way.w - .5) * 1.6;
          vA = smoothstep(0., .16, life) * pow(1. - life, 1.4) * .48; vUv_ = vec2((uv.x * .97 + .015 + sprite) * .25, uv.y * .49 + .004); vDrop = 0.; }
        else { life = fract(uTime * (.75 + h * .5) + h * 23.); float n = floor(uTime * (.75 + h * .5) + h * 23.), r = fract(sin(n * 7.13 + h * 91.) * 43.7); p += side * (r - .5) * 1.6; w = (1.5 + 1.9 * r) * (.55 + .65 * life); t = (1.3 + 2.2 * r) * sqrt(life) * 1.35; p.y += t * .24 - life * life * .9; p += out_ * life * (.4 + r);
          vA = smoothstep(0., .08, life) * (1. - life) * 1.15; sprite = floor(r * 3.999); vUv_ = vec2((uv.x * .97 + .015 + sprite) * .25, .506 + uv.y * .49); vDrop = 1.; }
        vec3 to = cameraPosition - p, across = normalize(cross(vec3(0., 1., 0.), to)), up = kind < .5 ? normalize(cross(to, across)) : vec3(0., 1., 0.);
        q = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * q; p += across * q.x * w + up * q.y * t;
        vec4 mv = viewMatrix * vec4(p, 1.); vFar = -mv.z; vA *= smoothstep(.8, 5., vFar) * exp(-max(vFar - 40., 0.) * .006); vClip = gl_Position = projectionMatrix * mv; }`,
    fragmentShader: /* glsl */`varying vec2 vUv_; varying float vA, vFar, vDrop; varying vec4 vClip; uniform sampler2D tSpray, uLast; uniform float uLastOn; uniform vec3 uLit, uShaded;
      void main(){ vec3 t = texture2D(tSpray, vUv_).rgb; float a = max(t.r, t.b * vDrop) * vA; if (a < .003) discard;
        if (uLastOn > 0.) a *= smoothstep(0., mix(1.6, .5, vDrop), texelFetch(uLast, ivec2((vClip.xy / vClip.w * .5 + .5) * vec2(textureSize(uLast, 0))), 0).a - vFar);
        gl_FragColor = vec4(mix(uShaded, uLit, t.g), min(a, 1.)); }`,
  }));
  mesh.frustumCulled = false; mesh.renderOrder = 5; mesh.userData.unmirrored = true;
  scene.add(mesh);
}

/** Dark, streaming rocks at the brink, that the water parts on. */
function addBreaks(scene, line, model) {
  const rnd = random(771), rocks = pieces(model), stone = rocks[0].material, sets = rocks.map(() => []);
  FALLS.forEach((f, k) => BREAKS[k].filter(([, d]) => d < 5).forEach(([o, d, r]) => {
    const c = line[k](o / f.width + 0.5), i = Math.floor(rnd() * rocks.length), at = new THREE.Vector3(f.x + f.dx * (c.lip - 0.4) - f.dz * o, c.top - d + 0.7 - r * 0.9, f.z + f.dz * (c.lip - 0.4) + f.dx * o);
    sets[i].push(new THREE.Matrix4().compose(at, new THREE.Quaternion().setFromEuler(new THREE.Euler((rnd() - 0.5) * 0.3, rnd() * 6.3, (rnd() - 0.5) * 0.3, 'YXZ')), new THREE.Vector3(r * 2.1 / rocks[i].width, r * 1.8 / rocks[i].height, r * 2.1 / rocks[i].width)));
  }));
  const material = patch(new THREE.MeshStandardMaterial({ map: stone.map, normalMap: stone.normalMap, roughness: 0.4, color: 0x7d8783 }), 'streaming', shader => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb = mix(vec3(dot(diffuseColor.rgb, vec3(.33))), diffuseColor.rgb, .4);');
  });
  rocks.forEach((r, i) => { if (!sets[i].length) return; const mesh = new THREE.InstancedMesh(r.geometry, material, sets[i].length); sets[i].forEach((m, j) => mesh.setMatrixAt(j, m)); mesh.receiveShadow = true; mesh.computeBoundingSphere(); mesh.matrixAutoUpdate = false; scene.add(mesh); });
}

/** Gives back where each fall strikes its pool. */
export function addFalls(scene, { tex, rocks, fine, seen }) {
  const maps = { falls: tex.falls, spray: tex.spray }, line = [], foot = [];
  FALLS.forEach((f, k) => {
    [[1, 1, 0, 1], [2, 0.86, 1.1, 0.85]].forEach(([seed, spread, push, strength], front) => {
      const g = sheet(f, 30, spread, push, seed + k * 4), mesh = new THREE.Mesh(g, curtain(k, seed + k * 4, f.width * spread, f.high, front, strength, maps));
      foot[k] = Math.max(foot[k] || 0, g.userData.foot);
      if (!front) line[k] = g.userData.line;
      mesh.renderOrder = 2 + front;
      scene.add(mesh);
    });
  });
  addBreaks(scene, line, rocks);
  addSpray(scene, foot, fine, maps, seen);
  return FALLS.map((f, k) => new THREE.Vector2(f.x + f.dx * (foot[k] - 1.5), f.z + f.dz * (foot[k] - 1.5)));
}
