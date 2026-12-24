// What wakes at night: flowers that open and shine, moths of light over them, and driftlings, soft lanterns that rise out of the rivers.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RIVER_LINE, heightAt, pathAt, random, riverAt, slopeAt, solidsNear } from './world.js';
import { SWAY_GLSL, byHour, night, patch, time } from './shading.js';
import { barkNear, glowTexture } from './forest.js';
import { scatter } from './scatter.js';
import { TREES } from './decks.js';

const TAU = Math.PI * 2, her = { value: new THREE.Vector3(0, -99, 0) };
const HUES = 'vec3 hueOf(float s){ return s < .34 ? vec3(.05,.78,.95) : s < .6 ? vec3(.42,.3,1.) : s < .82 ? vec3(1.,.28,.62) : vec3(1.,.72,.3); }';

/** The heart of the flower: thin threads that lean outwards, each with a grain of light at its end, round a taller one. */
function stamens(fine) {
  const at = [], normal = [], own = [], tris = [], many = fine ? 9 : 6;
  const point = (x, y, z, n, t) => { at.push(x, 0.5 + y, z); normal.push(...n); own.push(0, t, 0, 3); return at.length / 3 - 1; };
  for (let k = 0; k <= many; k++) {
    const mid = k === many, a = k / many * TAU + 0.2 * Math.sin(k * 7), c = Math.cos(a), s = Math.sin(a), out = mid ? 0 : 0.034 + 0.012 * Math.sin(k * 3.7), up = mid ? 0.066 : 0.05 + 0.012 * Math.sin(k * 2.3), w = mid ? 0.0028 : 0.0014, rows = [];
    for (let i = 0; i <= 3; i++) { const t = i / 3, x = out * t * t, y = up * t; rows.push([0, 1, 2].map(j => { const b = j / 3 * TAU + a, nx = Math.cos(b), nz = Math.sin(b); return point(c * x + nx * w, y, s * x + nz * w, [nx, 0, nz], t * 0.5); })); }
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const l = (j + 1) % 3; tris.push(rows[i][j], rows[i + 1][j], rows[i][l], rows[i][l], rows[i + 1][j], rows[i + 1][l]); }
    const r = mid ? 0.0075 : 0.0062, h = mid ? 0.008 : 0.0095, X = c * out, Z = s * out, top = point(X, up + h, Z, [0, 1, 0], 1), low = point(X, up - h * 0.6, Z, [0, -1, 0], 1), ring = Array.from({ length: 6 }, (_, j) => { const b = j / 6 * TAU, nx = Math.cos(b), nz = Math.sin(b); return point(X + nx * r, up + h * 0.2, Z + nz * r, [nx, 0.2, nz], 1); });
    for (let j = 0; j < 6; j++) { const l = (j + 1) % 6; tris.push(top, ring[l], ring[j], low, ring[j], ring[l]); }
  }
  const g = new THREE.BufferGeometry(); g.setIndex(tris);
  for (const [name, list, n] of [['position', at, 3], ['normal', normal, 3], ['petal', own, 4]]) g.setAttribute(name, new THREE.Float32BufferAttribute(list, n));
  return g;
}

/** A flower whose petals are bent by the graphics card: `petal` says which way each points, how far along we are, how far across, and in which ring. */
function flower(fine) {
  const position = [], normal = [], petal = [], index = [], N = fine ? 8 : 6, across = fine ? [-1, -0.55, 0, 0.55, 1] : [-1, 0, 1], C = across.length;
  for (const [ring, count] of [[0, 7], [1, 5]]) for (let k = 0; k < count; k++) {
    const a = (k + ring * 0.5 + 0.09 * Math.sin(k * 5.1 + ring)) / count * TAU, base = position.length / 3;
    for (let i = 0; i <= N; i++) { const t = 1 - (1 - i / N) ** 1.35, w = Math.sin(Math.PI * Math.min(1, 0.1 + t * 0.9) ** 0.95) ** 0.72 * (ring ? 0.045 : 0.057); // full in the middle, round at the end, with a small point
      for (const side of across) { position.push(0, 0.5, 0); normal.push(side, 1, 0); petal.push(a, t, side * w, ring); } }
    for (let i = 0; i < N; i++) for (let j = 0; j < C - 1; j++) { const o = base + i * C + j; index.push(o, o + 1, o + C, o + 1, o + C + 1, o + C); }
  }
  const petals = new THREE.BufferGeometry();
  petals.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  petals.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
  petals.setAttribute('petal', new THREE.Float32BufferAttribute(petal, 4));
  petals.setIndex(index);
  const plain = (g, kind) => { g.deleteAttribute('uv'); g.setAttribute('petal', new THREE.Float32BufferAttribute(Array.from({ length: g.attributes.position.count }, () => [0, 0, 0, kind]).flat(), 4)); return g; };
  const stem = plain(new THREE.CylinderGeometry(0.006, 0.012, 0.5, 5, 6, true).translate(0, 0.25, 0), 2), heart = stamens(fine);
  { const p = stem.attributes.position; for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) + 0.022 * Math.sin(p.getY(i) * TAU)); } // no stem is quite straight
  // Leaves that rise, arch over and hang, folded along the middle.
  const leaf = (k, long, up) => { const g = new THREE.BufferGeometry(), a = k * 2.4, c = Math.cos(a), s = Math.sin(a), at = [], own = [], tris = [], M = 6;
    for (let i = 0; i <= M; i++) { const t = i / M, w = 0.034 * Math.sin(Math.PI * Math.min(1, 0.06 + t * 0.94) ** 0.75), r = long * (t - 0.12 * t * t), y = 0.015 + up * Math.sin(t * 2.3);
      for (const side of [-1, 0, 1]) { at.push(c * r - s * w * side, y + Math.abs(side) * w * 0.42, s * r + c * w * side); own.push(0, t, side, 2); } }
    for (let i = 0; i < M; i++) for (const e of [0, 1]) { const o = i * 3 + e; tris.push(o, o + 1, o + 3, o + 1, o + 4, o + 3); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); g.setIndex(tris); g.computeVertexNormals(); g.setAttribute('petal', new THREE.Float32BufferAttribute(own, 4)); return g; };
  return mergeGeometries([petals, stem, heart, leaf(0, 0.27, 0.13), leaf(1, 0.34, 0.1), leaf(2, 0.22, 0.17), leaf(3.3, 0.3, 0.07)]);
}

function blooms(scene, quality) {
  const rnd = random(2207), spots = [], beds = [], fine = quality.town === 1;
  const clear = (x, z) => solidsNear(x, z).every(s => Math.hypot(s.x - x, s.z - z) > s.r + 0.3) && barkNear(x, z, 2).every(b => Math.hypot(b.x - x, b.z - z) > b.skin(Math.atan2(z - b.z, x - b.x), heightAt(x, z) + 0.3) + 0.5);
  for (let tries = 0; tries < 9000 && beds.length < (fine ? 330 : 170); tries++) {
    const x = (rnd() - 0.5) * 370, z = (rnd() - 0.5) * 370, p = pathAt(x, z), river = riverAt(x, z).d;
    if (heightAt(x, z) < 0.35 || p < 1.5 || slopeAt(x, z) > 0.6 || (p > 9 && river > 9 && rnd() > 0.2) || !clear(x, z)) continue;
    beds.push({ x, z, hue: rnd() });
  }
  for (const b of beds) for (let i = 0, n = 4 + Math.floor(rnd() * 7); i < n; i++) {
    const a = rnd() * TAU, r = Math.sqrt(rnd()) * 1.5, x = b.x + Math.cos(a) * r, z = b.z + Math.sin(a) * r;
    if (heightAt(x, z) < 0.3 || pathAt(x, z) < 1.1 || !clear(x, z)) continue;
    spots.push({ x, y: heightAt(x, z) - 0.02, z, ry: rnd() * TAU, s: 0.75 + rnd() * 0.95, tilt: (rnd() - 0.5) * 0.35, colour: new THREE.Color(b.hue, rnd(), rnd()) });
  }
  const material = patch(new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.95, envMapIntensity: 0.4 }), 'nightbloom', shader => {
    shader.uniforms.uHer = her;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\nattribute vec4 petal; uniform float uNight; uniform vec3 uHer; varying vec4 vPetal; varying vec3 vSeed; varying float vOpen, vSide;\n${SWAY_GLSL}`)
      .replace('#include <color_vertex>', 'vSeed = instanceColor;')
      .replace('#include <beginnormal_vertex>', `
        vec3 stands = instanceMatrix[3].xyz; float late = instanceColor.y * .55, near = smoothstep(4., 1.2, distance(stands.xz, uHer.xz));
        float open = clamp(smoothstep(late, late + .45, uNight) * (.82 + .18 * near), 0., 1.); vOpen = open; vPetal = petal; vSide = petal.w < 1.5 ? normal.x : 0.;
        vec3 objectNormal = normal, bent = position;
        if (petal.w < 1.5) { // out from the heart, in a curve that opens
          float lift = mix(1.5, petal.w > .5 ? .85 : .3, open), curl = mix(.35, -.72, open), t = petal.y, a = petal.x, len = (petal.w > .5 ? .125 : .175) * mix(.72, 1., open) * (.9 + .2 * fract(sin(petal.x * 37. + instanceColor.z * 91.) * 437.5)), own_ = fract(sin(petal.x * 53. + instanceColor.y * 71.) * 917.3) - .5, rise = lift + own_ * .3 * open + curl * t * (.3 + .4 * t);
          vec2 go = vec2(cos(rise), sin(rise)) * t * len; float r = .003 + go.x; vec3 outward = vec3(cos(a), 0., sin(a)), sideways = vec3(-sin(a), 0., cos(a));
          bent = vec3(0., .5, 0.) + outward * r + vec3(0., go.y, 0.) + sideways * petal.z * mix(.5, 1., open);
          vec3 face_ = vec3(0., cos(rise), 0.) - outward * sin(rise); float cup_ = mix(.9, .42, open) * (1. - .5 * t); // hollow like a hand, its edges raised
          bent += face_ * abs(petal.z) * abs(normal.x) * cup_ + sideways * own_ * .03 * t * t * open;
          objectNormal = normalize(face_ - sideways * normal.x * cup_ * 1.5); }
        else if (petal.w > 2.5) bent = vec3(0., .5, 0.) + (position - vec3(0., .5, 0.)) * vec3(mix(.15, 1., open), mix(.5, 1., open), mix(.15, 1., open));`)
      .replace('#include <begin_vertex>', 'vec3 transformed = bent; transformed.xz += sway(stands.xz, .09 * bent.y * bent.y * 2.); transformed *= smoothstep(.45, 1., distance(stands.xz, cameraPosition.xz)); // never right before the lens');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nuniform float uTime, uNight; varying vec4 vPetal; varying vec3 vSeed; varying float vOpen, vSide;\n${HUES}`)
      .replace('#include <color_fragment>', `vec3 own = hueOf(vSeed.x); own = mix(own, own.yzx, vSeed.z * .12); bool leafy = vPetal.w > 1.5 && vPetal.w < 2.5;
        float rib = abs(vPetal.z), fan = vSide * (.35 + .65 * sin(3.14 * min(vPetal.y * .9 + .1, 1.))), wide_ = fwidth(fan * 17.), streak = mix(.5 + .5 * cos(fan * 17.), .5, smoothstep(1.2, 3., wide_)); // veins that fan out from the foot and come together at the tip
        float mid_ = smoothstep(.16, .02, abs(vSide)), edge_ = smoothstep(.72, 1., abs(vSide)), grain_ = vPetal.w < 1.5 ? .5 + .5 * sin(vPetal.y * 46. - abs(vSide) * 9.) : .5; grain_ = mix(grain_, .5, smoothstep(1., 3., fwidth(vPetal.y * 46.)));
        // By day a bud: green scales below, and the colour it will have showing at the tip.
        vec3 bud = mix(vec3(.13,.21,.06) * (.7 + .45 * streak), mix(vec3(.62, .64, .55), own, .42) * (.5 + .3 * streak) * (1. - .25 * mid_), smoothstep(.35, 1.05, vPetal.y + (streak - .5) * .2)) * mix(.55, 1., smoothstep(0., .35, vPetal.y));
        diffuseColor.rgb = leafy ? mix(vec3(.05,.12,.035), vec3(.1,.19,.05), vPetal.y) * (.84 + .16 * cos(rib * 30.)) * (1. + .55 * smoothstep(.12, .02, rib) * step(.01, vPetal.y)) : mix(bud, mix(mix(vec3(.55), own, .5), own * own, .55 * mid_) * (.2 + .12 * streak + .03 * grain_) * (1. + .7 * edge_), vOpen);`)
      .replace('#include <emissivemap_fragment>', `
        if (!leafy) { float beat = .82 + .18 * sin(uTime * .9 + vSeed.y * 40.), vein = (.35 + .9 * streak * streak) * (.93 + .14 * grain_) * (1. - .6 * mid_ * smoothstep(.1, .4, vPetal.y)), glow_ = 1.5 * exp(-vPetal.y * 4.6) + .085 + .16 * smoothstep(.65, 1., vPetal.y) + .34 * edge_ * smoothstep(.15, .5, vPetal.y); vec3 deep_ = mix(own * own * 1.15, mix(own, vec3(1.), .28), clamp(1.2 * exp(-vPetal.y * 5.) + .55 * edge_, 0., 1.));
          totalEmissiveRadiance += (vPetal.w > 2.5 ? mix(mix(own, vec3(1.), .3) * .5, vec3(1., .86, .5) * 2.4, smoothstep(.55, .95, vPetal.y)) : deep_ * glow_ * vein) * vOpen * beat; }
        else totalEmissiveRadiance += own * .02 * vOpen;`);
  });
  scatter(scene, flower(fine), material, spots, { far: fine ? 60 : 34, cell: 44 });
  // The shine each bed throws round itself.
  const g = new THREE.BufferGeometry(), hue = [[0.05, 0.7, 0.85], [0.36, 0.28, 0.9], [0.9, 0.26, 0.55], [0.9, 0.6, 0.25]];
  g.setAttribute('position', new THREE.Float32BufferAttribute(beds.flatMap(b => [b.x, heightAt(b.x, b.z) + 0.45, b.z]), 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(beds.flatMap(b => hue[b.hue < 0.34 ? 0 : b.hue < 0.6 ? 1 : b.hue < 0.82 ? 2 : 3]), 3));
  const soft = new THREE.PointsMaterial({ map: glowTexture(), size: 2.6, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexColors: true, fog: false }), halo = new THREE.Points(g, soft);
  byHour((k, n) => { soft.color.setScalar(0.15 * n); halo.visible = n > 0.01; });
  scene.add(halo);
  return beds;
}

/** Moths as wide as a hand is long, each over its own bed of flowers. All their flight is worked out on the graphics card. */
function moths(scene, beds, count) {
  const rnd = random(41), g = new THREE.InstancedBufferGeometry(), W = [[0, 0.02], [0.45, 0.62], [1, 0.95], [1.08, 0.4], [0.72, 0.02], [0.8, -0.42], [0.45, -0.75], [0.12, -0.45], [0, -0.2]];
  const position = [], index = [];
  for (const side of [-1, 1]) { const o = position.length / 3; position.push(side * 0.4, 0, 0.02); for (const [x, z] of W) position.push(side * x, 0, z); for (let i = 1; i < W.length; i++) index.push(o, o + i, o + i + 1); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setIndex(index);
  const home = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) { const b = beds[Math.floor(rnd() * beds.length)], up = i % 5 === 0 ? 3 + rnd() * 4 : 0.7 + rnd() * 0.9; home.set([b.x, heightAt(b.x, b.z) + up, b.z, rnd()], i * 4); }
  g.setAttribute('home', new THREE.InstancedBufferAttribute(home, 4));
  g.instanceCount = count;
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
    side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uTime: time, uNight: night, uHer: her },
    vertexShader: `attribute vec4 home; uniform float uTime, uNight; uniform vec3 uHer; varying vec2 vWing; varying float vS, vFar;
      vec3 way(float t){ float s = home.w * 60.; vec3 p = home.xyz + vec3(sin(t * .53 + s) * 1.5 + sin(t * 1.31 + s * 2.) * .5, sin(t * .9 + s) * .34 + sin(t * 2.3 + s) * .12, cos(t * .47 + s * 1.7) * 1.5 + cos(t * 1.13 + s) * .5);
        vec3 to = uHer + vec3(sin(t * .8 + s) * .8, 1.75 + sin(t * 1.1 + s) * .3, cos(t * .8 + s) * .8) - p; return p + to * smoothstep(6., 2.5, length(to.xz)) * .45 * step(.5, fract(home.w * 7.)); } // half of them come to look at her
      void main(){ float t = uTime * (.7 + home.w * .5); vec3 p = way(t), on = way(t + .08) - p; vec2 go = normalize(on.xz + 1e-4);
        float beat = sin(uTime * (13. + home.w * 5.) + home.w * 90.), a = beat * .95 + .25; vec3 q = position * .1 * (.8 + home.w * .7) * smoothstep(home.w * .5, home.w * .5 + .4, uNight);
        q = vec3(q.x * cos(a), abs(q.x) * sin(a), q.z); q.y += q.z * .25; vWing = position.xz; vS = fract(home.w * 13.);
        vec4 mv = viewMatrix * vec4(p + vec3(go.y * q.x + go.x * q.z, q.y - beat * .02, -go.x * q.x + go.y * q.z), 1.); vFar = exp(mv.z * .022); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `varying vec2 vWing; varying float vS, vFar; ${HUES}
      void main(){ vec2 w = vec2(abs(vWing.x), vWing.y); float eye = smoothstep(.2, .13, distance(w, vec2(.72, .5))) + smoothstep(.15, .09, distance(w, vec2(.5, -.4))), vein = smoothstep(.75, 1., abs(sin(atan(w.y - .05, w.x) * 9.))), body = smoothstep(.1, .02, w.x);
        gl_FragColor = vec4((hueOf(vS) * (.3 + .45 * vein * w.x + .25 * w.x) + vec3(.9,1.,1.) * (eye * .8 + body * .7)) * vFar * 1.9, 1.); }`,
  }));
  mesh.frustumCulled = false;
  mesh.renderOrder = 4;
  scene.add(mesh);
  byHour((k, n) => { mesh.visible = n > 0.02; });
}

/** Driftlings: bells of light with trailing threads. They sleep on the river bed by day, rise when it is dark, and wander between the trees. */
function driftlings(scene, count) {
  const rnd = random(77), position = [], part = [], index = [], R = 16, H = 7;
  for (let j = 0; j <= H; j++) for (let i = 0; i <= R; i++) { const a = i / R * TAU, t = j / H, r = Math.sin(t * 1.75) * (1 - 0.1 * t), y = Math.cos(t * 1.75) * 0.8; position.push(Math.cos(a) * r, y, Math.sin(a) * r); part.push(t, a, 0); }
  for (let j = 0; j < H; j++) for (let i = 0; i < R; i++) { const a = j * (R + 1) + i, b = a + R + 1; index.push(a, b, a + 1, a + 1, b, b + 1); }
  for (let k = 0; k < 9; k++) { const o = position.length / 3, a = k / 9 * TAU, r = k % 3 ? 0.8 : 0.22, long = k % 3 ? 2 : 3.1; for (let i = 0; i <= 8; i++) for (const s of [-1, 1]) { position.push(Math.cos(a) * r - Math.sin(a) * 0.045 * s, -0.1 - i / 8 * long, Math.sin(a) * r + Math.cos(a) * 0.045 * s); part.push(i / 8, a, s * 1.5); }
    for (let i = 0; i < 8; i++) { const q = o + i * 2; index.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } }
  const g = new THREE.InstancedBufferGeometry(), home = new Float32Array(count * 4), high = new Float32Array(count);
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute('part', new THREE.Float32BufferAttribute(part, 3));
  g.setIndex(index);
  const town = Object.values(TREES), lines = RIVER_LINE;
  for (let i = 0; i < count; i++) {
    let x, z, y;
    if (i % 4 === 3) { const t = town[Math.floor(rnd() * town.length)], a = rnd() * TAU; x = t.x + Math.cos(a) * 15; z = t.z + Math.sin(a) * 15; y = Math.min(t.y, 60) + 1 + rnd() * 8; } // some look in on the town
    else { const p = lines[Math.floor(rnd() * lines.length)]; x = (p.x ?? p[0]) + (rnd() - 0.5) * 9; z = (p.z ?? p[1]) + (rnd() - 0.5) * 9; y = 1.7 + rnd() ** 1.6 * 9; }
    home.set([x, y, z, rnd()], i * 4);
    high[i] = i % 4 === 3 ? 1 : 0;
  }
  g.setAttribute('home', new THREE.InstancedBufferAttribute(home, 4));
  g.setAttribute('high', new THREE.InstancedBufferAttribute(high, 1));
  g.instanceCount = count;
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
    side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uTime: time, uNight: night, uHer: her },
    vertexShader: `attribute vec4 home; attribute vec3 part; attribute float high; uniform float uTime, uNight; uniform vec3 uHer; varying vec3 vPart, vN, vE; varying float vS, vFar, vNear, vPulse;
      void main(){ float s = home.w * 80., t = uTime, pulse = sin(t * (.9 + home.w * .5) + s), up = smoothstep(home.w * .5, home.w * .5 + .5, uNight);
        vec3 c = home.xyz + vec3(sin(t * .035 + s) * 7. + sin(t * .11 + s) * 1.5, sin(t * .16 + s) * .7 + pulse * .1, cos(t * .031 + s * 1.3) * 7. + cos(t * .09 + s) * 1.5);
        c.y = mix(mix(-1.6, home.y - 12., high), c.y, up); // out of the river, and up to where they like it
        vec3 off = c - (uHer + vec3(0., 1.2, 0.)); float d = length(off); vNear = smoothstep(5., 1.5, d); c += off / max(d, .3) * smoothstep(2.6, .8, d) * 1.2; // they make way for her, and brighten
        float size = (.24 + home.w * .3) * mix(1., 1.5, high) * smoothstep(0., .25, up); vec3 q = position; float bell = 1. - step(.5, abs(part.z));
        if (bell > .5) { float squeeze = part.x * part.x * pulse * .16; q.xz *= 1. - squeeze; q.y *= 1. + pulse * .08; }
        else { float l = part.x * part.x; q.xz *= 1. - pulse * .1 * (1. - part.x); q.x += sin(t * 1.1 + part.y * 3. + part.x * 4. + s) * .38 * l; q.z += cos(t * .9 + part.y * 5. + part.x * 3.5 + s) * .38 * l; q.y *= 1. - pulse * .06; }
        vec3 at = c + q * size; vPart = part; vN = normalize(vec3(position.x, position.y * 1.2, position.z)); vE = cameraPosition - at; vS = fract(home.w * 9.); vPulse = pulse;
        vec4 mv = viewMatrix * vec4(at, 1.); vFar = exp(mv.z * .012) * smoothstep(1.2, 3.4, -mv.z); gl_Position = projectionMatrix * mv; if (up <= 0.) gl_Position = vec4(2., 2., 2., 1.); }`,
    fragmentShader: `varying vec3 vPart, vN, vE; varying float vS, vFar, vNear, vPulse; ${HUES}
      void main(){ vec3 own = hueOf(vS), c; float beat = .75 + .25 * vPulse;
        if (abs(vPart.z) < .5) { float rim = pow(max(0., 1. - abs(dot(normalize(vN), normalize(vE)))), 2.2), rib = pow(abs(cos(vPart.y * 4.)), 14.), hem = smoothstep(.86, 1., vPart.x), heart = exp(-vPart.x * vPart.x * 9.);
          c = own * (.05 + rim * .75 + rib * .22 * vPart.x + hem * .55) + mix(own, vec3(1.), .5) * heart * .5 * beat; }
        else { float across = 1. - abs(vPart.z) / 1.5; c = own * (across * .7 + .12) * (1. - vPart.x) * (.55 + .45 * sin(vPart.x * 22. - vPulse * 3.)); }
        gl_FragColor = vec4(max(c, 0.) * vFar * (.75 + vNear * .9), 1.); }`,
  }));
  mesh.frustumCulled = false;
  mesh.renderOrder = 4.1;
  scene.add(mesh);
  byHour((k, n) => { mesh.visible = n > 0.01; });
  return home;
}

export function addNight(scene, quality) {
  const fine = quality.town === 1, beds = blooms(scene, quality);
  moths(scene, beds, fine ? 150 : 70);
  const drift = driftlings(scene, fine ? 64 : 34);
  return { beds, drift, update(at) { her.value.copy(at); } };
}
