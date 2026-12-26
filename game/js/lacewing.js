// The Lacewing: a winged boat that carries whoever steps aboard round the valley and up to the mosque. A slender hull of
// overlapping boards, a rail to stand at, a cushioned bench in the stern, and four clear wings that fold when she rests.
import * as THREE from 'three';
import { Kit, vec } from './kit.js';
import { LACE, laceBeam } from './decks.js';
import { clamp, mix, random, smooth } from './world.js';
import { hour, time } from './shading.js';
import { glowTexture } from './forest.js';
import { blade, boatStuff, lantern } from './boats.js';

const TAU = Math.PI * 2, HONEY = [1.5, 0.98, 0.6], ROSE = [1.0, 0.53, 0.34], PALE = [1.95, 1.5, 1.0], DARK = [0.5, 0.34, 0.24], ROPE = [1.6, 1.34, 0.95], BRASS = [1.5, 0.86, 0.3];
const LEAF = [0.06, 0.15, 0.04], LIME = [0.13, 0.22, 0.045], WARM = [1, 0.42, 0.12], COOL = [0.1, 0.62, 0.46], WINE = [0.3, 0.05, 0.06], SEA = [0.03, 0.15, 0.18];
const H = LACE.half, sheer = t => 0.4 + 0.24 * Math.abs(t) ** 2.4 + (t > 0 ? 0.3 * t ** 5 : 0.12 * t ** 4), keel = t => -0.95 + 0.9 * Math.abs(t) ** 3.4, HAND = 1.0;
/** Where a wing grows from: how far out, how high, how far forward, and how long and wide it is. */
export const WINGS = [[1, -0.42, 4.5, 1], [-1, -0.42, 4.5, 1], [1, -1.45, 3.7, 0.92], [-1, -1.45, 3.7, 0.92]].map(([side, z, long, wide]) => ({ side, z, long, wide, x: side * (laceBeam(z) + 0.2), y: 0.86 }));

function hull(fine) {
  const wood = new Kit(13), leaf = new Kit(15), glow = new Kit(17), rnd = random(417), N = fine ? 40 : 26, STRAKES = 7, sides = fine ? 8 : 6;
  const wide = t => laceBeam(t * H) + 0.05;
  const skin = (t, u, out = 0) => { const a = u * Math.PI / 2, top = sheer(t), low = Math.min(keel(t), top - 0.12); return [(wide(t) + out + 0.1 * Math.sin(u * Math.PI)) * Math.pow(Math.sin(a), 0.62), mix(low, top, 1 - Math.pow(Math.cos(a), 0.9)) - out * (1 - u) * 0.6]; };
  const at = (side, t, u, out) => { const [x, y] = skin(t, u, out); return vec(side * x, y, t * H); };
  const ts = Array.from({ length: N + 1 }, (_, i) => Math.sin((i / N - 0.5) * Math.PI) * 0.45 + (i / N * 2 - 1) * 0.55), gated = z => Math.abs(z - LACE.gate) < LACE.wide;
  for (const side of [-1, 1]) {
    for (let k = 0; k < STRAKES; k++) { // each board laps over the one below
      const u0 = k / STRAKES, u1 = (k + 1) / STRAKES, tone = 0.84 + rnd() * 0.26, c = (k === STRAKES - 1 ? ROSE : k === STRAKES - 2 ? DARK : HONEY).map(v => v * tone);
      for (let i = 0; i < N; i++) {
        const t0 = ts[i], t1 = ts[i + 1], q = [at(side, t0, u0, 0.05), at(side, t1, u0, 0.05), at(side, t1, u1, 0.018), at(side, t0, u1, 0.018)], z = [t0 * H, t1 * H], g = k * 0.29, dim = [0.5, 0.5, 1, 1];
        if (side < 0) wood.quad(q[0], q[1], q[2], q[3], [g, 0, g + 0.16, 1], c, dim); else wood.quad(q[1], q[0], q[3], q[2], [g, 0, g + 0.16, 1], c, dim);
        const n = wood.count * 2 - 8; // the grain runs from stern to bow
        for (const [j, across, along] of side < 0 ? [[0, 0, 0], [1, 0, 1], [2, 1, 1], [3, 1, 0]] : [[0, 0, 1], [1, 0, 0], [2, 1, 0], [3, 1, 1]]) { wood.uv[n + j * 2] = g + across * 0.16; wood.uv[n + j * 2 + 1] = z[along]; }
      }
    }
    for (let i = 0; i < N; i++) { // inside, from the floor to the rim
      const w = t => wide(t) - 0.04, a = vec(side * (w(ts[i]) - 0.02), -0.02, ts[i] * H), b = vec(side * (w(ts[i + 1]) - 0.02), -0.02, ts[i + 1] * H), c = vec(side * w(ts[i + 1]), sheer(ts[i + 1]), ts[i + 1] * H), d = vec(side * w(ts[i]), sheer(ts[i]), ts[i] * H), g = [0.2, ts[i] * H, 0.5, ts[i + 1] * H];
      if (side > 0) wood.quad(d, a, b, c, g, HONEY, [0.95, 0.45, 0.45, 0.95]); else wood.quad(c, b, a, d, [g[0], g[3], g[2], g[1]], HONEY, [0.95, 0.45, 0.45, 0.95]);
    }
    wood.pole(ts.map(t => at(side, t, 1, 0).add(vec(0, 0.015, 0))), ts.map(t => 0.034 + 0.024 * (1 - t * t)), sides, PALE);
    glow.pole(ts.slice(2, -1).map(t => at(side, t, 0.845, 0.055)), ts.slice(2, -1).map(t => 0.014 * (1 - 0.6 * t * t)), 4, COOL.map(v => v * 0.85));
    glow.pole(ts.slice(5, -4).map(t => at(side, t, 0.56, 0.062)), ts.slice(5, -4).map(t => 0.009 * (1 - 0.6 * t * t)), 4, COOL.map(v => v * 0.45));
    // A handrail on turned posts, open where one steps aboard.
    const line = z => vec(side * (laceBeam(z) + 0.055), HAND + 0.05 * smooth(1.6, 3, z), z), runs = side < 0 ? [[-3.2, LACE.gate - LACE.wide - 0.04], [LACE.gate + LACE.wide + 0.04, 3.36]] : [[-3.2, 3.36]];
    for (const [a, b] of runs) {
      const n = Math.max(3, Math.round((b - a) / 0.22)), m = Math.max(1, Math.round((b - a) / 0.36));
      wood.pole(Array.from({ length: n + 1 }, (_, i) => line(mix(a, b, i / n))), 0.034, sides, PALE);
      for (let i = 0; i <= m; i++) {
        const p = line(mix(a, b, i / m)), low = sheer(p.z / H), tall = p.y - low, stout = i === 0 || i === m ? 1.5 : 1;
        wood.at.makeTranslation(p.x - side * 0.03, low, p.z);
        wood.lathe([[0.03, 0], [0.03, 0.05], [0.014, 0.1], [0.024, tall * 0.42], [0.026, tall * 0.55], [0.012, tall * 0.8], [0.022, tall * 0.92], [0.022, tall]].map(([r, y]) => [r * stout, y]), fine ? 8 : 6, i % 2 ? ROSE : PALE);
        wood.at.identity();
      }
      for (const z of [a, b]) if (gated(z + (z === a ? -0.1 : 0.1)) && side < 0) { // beside the gate a small light on either hand
        const p = line(z), top = vec(p.x, HAND + 0.16, z);
        wood.pole([vec(p.x + 0.03, sheer(z / H) - 0.05, z), p, top], [0.05, 0.04, 0.026], 7, DARK);
        lantern(wood, glow, top.clone().add(vec(0, 0.1, 0)), 0.075, fine);
      }
    }
    for (const w of WINGS) if (w.side === side) { // carved knuckles the wings turn in
      const p = vec(w.x, w.y, w.z);
      wood.pole([at(side, w.z / H, 0.75, 0), vec(w.x + side * 0.05, 0.42, w.z + 0.04), p.clone().add(vec(0, -0.06, 0))], [0.09, 0.075, 0.06], sides, ROSE);
      wood.add(new THREE.SphereGeometry(0.105, 12, 9), new THREE.Matrix4().makeTranslation(p.x, p.y, p.z), BRASS);
      glow.add(new THREE.SphereGeometry(0.05, 8, 6), new THREE.Matrix4().makeTranslation(p.x, p.y + 0.09, p.z), COOL);
    }
    for (let k = 0; k < (fine ? 14 : 8); k++) { // young leaves sprout below the rim
      const t = -0.86 + rnd() * 1.72, p = at(side, t, 0.93, 0.03), a = (rnd() - 0.5) * 2, l = 0.15 + rnd() * 0.16; if (side < 0 && gated(t * H)) continue;
      blade(leaf, p, p.clone().add(vec(side * Math.cos(a) * l * 0.8, -0.05 - rnd() * 0.12, Math.sin(a) * l)), l * 0.36, vec(0, 1, 0), { across: 2, along: 3, colour: rnd() < 0.3 ? LIME : LEAF });
    }
  }
  { // a bar across the bow to hold on to, and the brass star-dial under it that knows the way
    const z = 2.66, w = laceBeam(z) + 0.05, bar = Array.from({ length: 15 }, (_, i) => { const u = i / 7 - 1; return vec(u * w, HAND + 0.03 + 0.03 * (1 - u * u), z + 0.2 * (1 - u * u)); });
    wood.pole(bar, 0.036, sides, PALE);
    for (const u of [-0.5, 0.5]) wood.pole([vec(u * w * 0.8, 0, z + 0.24), vec(u * w * 0.95, 0.5, z + 0.2), vec(u * w, HAND + 0.03, z + 0.15)], [0.035, 0.022, 0.026], 6, ROSE);
    wood.at.makeTranslation(0, 0, z + 0.3); wood.lathe([[0.15, 0], [0.15, 0.04], [0.05, 0.1], [0.045, 0.5], [0.07, 0.62], [0.16, 0.72], [0.17, 0.76], [0.16, 0.79]], fine ? 18 : 12, ROSE); wood.lathe([[0.172, 0.745], [0.182, 0.77], [0.165, 0.8]], fine ? 18 : 12, BRASS); wood.at.identity();
    glow.add(new THREE.SphereGeometry(0.13, 14, 7, 0, TAU, 0, Math.PI / 2), new THREE.Matrix4().makeScale(1, 0.45, 1).setPosition(0, 0.785, z + 0.3), [0.16, 0.13, 0.05]);
  }
  // The floor: narrow boards from stern to bow round a star of light and dark.
  for (let x = -1.24; x < 1.25; x += 0.155) {
    const reach = s => { let z = 0; while (z < H - 0.12 && laceBeam(s * z) > Math.max(Math.abs(x), Math.abs(x + 0.15))) z += 0.05; return z; }, a = -reach(-1), b = reach(1), cut = mix(a, b, 0.2 + 0.6 * rnd());
    for (const [z0, z1] of [[a, cut - 0.004], [cut + 0.004, b]]) if (z1 - z0 > 0.1) { const c = HONEY.map(v => v * (0.6 + rnd() * 0.22)); wood.plank(vec(x, 0, z1), vec(x + 0.147, 0, z1), vec(x + 0.147, 0, z0), vec(x, 0, z0), 0.03, c); }
  }
  for (let k = 0; k < 16; k++) { const a = k / 16 * TAU, r = k % 2 ? 0.22 : 0.5, b = a + TAU / 16, s = k % 2 ? 0.5 : 0.22; wood.quad(vec(0, 0.004, 1.5), vec(Math.sin(a) * r, 0.004, 1.5 + Math.cos(a) * r), vec(Math.sin(b) * s, 0.004, 1.5 + Math.cos(b) * s), vec(0, 0.004, 1.5), [0, 0, 0.2, 0.4], k % 2 ? PALE : DARK); }
  // Bow and stern unroll like young ferns; the taller carries the lantern.
  const curl = (z, y, s, turns, size) => { const points = [], n = fine ? 44 : 28; for (let i = 0; i <= n; i++) { const f = i / n; if (f < 0.42) { const g = f / 0.42; points.push(vec(0, mix(y, y + size * 1.55, g), z + s * size * (0.34 * Math.sin(g * Math.PI * 0.5)))); } else { const g = (f - 0.42) / 0.58, a = g * turns * TAU, r = size * 0.34 * (1 - 0.8 * g); points.push(vec(0, y + size * 1.55 + Math.sin(a) * r, z + s * (size * 0.34 - size * 0.34 + Math.cos(a) * r))); } } return points; };
  const prow = curl(H * 0.985, sheer(1) - 0.2, 1, 1.4, 0.5), tail = curl(-H * 0.985, sheer(-1) - 0.14, -1, 1.35, 1.05);
  for (const [points, r] of [[prow, 0.085], [tail, 0.09]]) wood.pole(points, points.map((_, i) => mix(r, 0.02, i / points.length)), sides + 2, PALE);
  for (const s of [1, -1]) wood.pole([vec(0, keel(0.4) - 0.02, s * H * 0.4), vec(0, keel(0.7) - 0.03, s * H * 0.7), vec(0, keel(0.9) - 0.02, s * H * 0.92), vec(0, sheer(1) - 0.3, s * H * 1.0), vec(0, sheer(1) - 0.08, s * H * 0.985)], [0.05, 0.065, 0.075, 0.08, 0.085], sides, PALE);
  wood.pole([vec(0, keel(0.4) - 0.02, H * 0.4), vec(0, keel(0) - 0.05, 0), vec(0, keel(0.4) - 0.02, -H * 0.4)], 0.055, sides, PALE);
  for (const [points, back] of [[prow, -1], [tail, 1]]) for (let k = 0; k < 8; k++) { const p = points[Math.round((0.08 + k * 0.045) * points.length)], l = 0.36 - k * 0.024; for (const s of [-1, 1]) blade(leaf, p, p.clone().add(vec(s * l * 0.8, 0.07, back * l * 0.5)), 0.078, vec(0, 0.7, -back), { across: 2, along: 5, colour: k % 2 ? LIME : LEAF }); }
  const lamps = [];
  for (const [points, size, s] of [[prow, 0.105, 1], [tail, 0.17, -1]]) {
    const hook = points.at(-1), c = hook.clone().add(vec(0, (s > 0 ? -0.16 : -0.32) - size, 0));
    wood.pole([hook, c.clone().add(vec(0, size * 1.4, 0))], 0.009, 4, ROPE);
    lantern(wood, glow, c, size, fine); lamps.push(c);
  }
  // Aft a bench bends round the stern under a back like a fan of petals, with cushions and a rug.
  const seat = (u, r, y) => { const a = mix(-1.32, 1.32, u); return vec(Math.sin(a) * r, y, -1.7 - Math.cos(a) * r * 1.12); };
  for (let i = 0; i < 12; i++) { const a = i / 12, b = (i + 1) / 12; wood.plank(seat(a, 0.62, 0.42), seat(b, 0.62, 0.42), seat(b, 1.06, 0.42), seat(a, 1.06, 0.42), 0.05, PALE.map(v => v * 0.75)); wood.quad(seat(a, 0.64, 0), seat(b, 0.64, 0), seat(b, 0.64, 0.38), seat(a, 0.64, 0.38), [0, 0, 0.3, 0.4], ROSE, [0.4, 0.4, 0.9, 0.9]); }
  for (let i = 0; i < 6; i++) { // cushions
    const cushion = new THREE.SphereGeometry(1, 14, 8), P = cushion.attributes.position, p = seat((i + 0.5) / 6, 0.83, 0.475), a = mix(-1.32, 1.32, (i + 0.5) / 6), sq = v => Math.sign(v) * Math.abs(v) ** 0.5;
    for (let k = 0; k < P.count; k++) P.setXYZ(k, sq(P.getX(k)) * 0.185, P.getY(k) * 0.07, sq(P.getZ(k)) * 0.205);
    cushion.computeVertexNormals();
    leaf.add(cushion, new THREE.Matrix4().makeRotationY(Math.PI - a).setPosition(p), i % 2 ? WINE : SEA, [1, -1]);
  }
  for (let i = 0; i < 9; i++) { const u = (i + 0.5) / 9, tall = 0.62 + 0.42 * Math.sin(u * Math.PI), p = seat(u, 1.08, 0.4), q = seat(u, 1.24, 0.4 + tall), way = q.clone().sub(p), side = vec(way.z, 0, -way.x).normalize().multiplyScalar(0.15); // the back
    const m = 5, row = Array.from({ length: m + 1 }, (_, j) => { const v = j / m, w = Math.sin(Math.PI * mix(0.32, 0.97, v)) ** 0.7; return [p.clone().lerp(q, v).addScaledVector(side, -w), p.clone().lerp(q, v).addScaledVector(side, w)]; }), c = i % 2 ? ROSE : HONEY;
    for (let j = 0; j < m; j++) { wood.quad(row[j][0], row[j][1], row[j + 1][1], row[j + 1][0], [i * 0.2, j * 0.2, i * 0.2 + 0.18, j * 0.2 + 0.2], c); wood.quad(row[j][1], row[j][0], row[j + 1][0], row[j + 1][1], [i * 0.2, j * 0.2, i * 0.2 + 0.18, j * 0.2 + 0.2], c); }
    glow.add(new THREE.SphereGeometry(0.03, 7, 5), new THREE.Matrix4().makeTranslation(q.x, q.y + 0.02, q.z), COOL); }
  lamps.push(...[-1, 1].map(s => vec(-(laceBeam(LACE.gate + s * LACE.wide) + 0.055), HAND + 0.26, LACE.gate + s * (LACE.wide + 0.04))));
  return { wood: wood.geometry(), leaf: leaf.geometry(), glow: glow.geometry(), lamps };
}

/** One wing, lying straight out along +x from its root, its front edge towards +z. */
function wing(long, wide, fine) {
  const nu = fine ? 6 : 4, nv = fine ? 26 : 16, at = [], uv = [], index = [];
  const front = v => 0.07 + 0.2 * smooth(0, 0.3, v) - 0.34 * v ** 3.2 - 0.06 * smooth(0.45, 0.5, v) * smooth(0.55, 0.5, v), back = v => -0.05 - 1.02 * wide * Math.pow(Math.sin(Math.PI * Math.pow(clamp(v * 0.965 + 0.012), 1.25)), 0.72);
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const v = j / nv, u = i / nu, z = mix(front(v), back(v), u); at.push(v * long, 0.05 * Math.sin(u * Math.PI) * Math.sin(v * Math.PI) + 0.012 * Math.sin(u * 14), z); uv.push(u, v); }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + nu + 1; index.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(index); g.computeVertexNormals();
  return g;
}

function membrane() {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: time, uHour: hour, uBend: { value: 0 }, uLong: { value: 1 }, uAwake: { value: 0 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false,
    vertexShader: `uniform float uBend, uLong; varying vec2 vUv; varying vec3 vN, vP; void main(){ vUv = uv; float s = uv.y; vec3 p = position; p.y += uBend * s * s * uLong; p.y += uBend * .25 * uv.x * s; vec3 n = normalize(normal + vec3(-2. * uBend * s, 0., 0.));
      vN = mat3(modelMatrix) * n; vec4 w = modelMatrix * vec4(p, 1.); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform float uTime, uAwake; uniform vec3 uHour; varying vec2 vUv; varying vec3 vN, vP;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      void main(){
        vec3 e = cameraPosition - vP; float far_ = length(e); vec3 n = normalize(vN); float face_ = abs(dot(n, e / far_)); float u = vUv.x, v = vUv.y;
        float c = pow(u, .8) * mix(5., 9., smoothstep(.0, .55, v)) - v * 1.4 * u + .1 * sin(v * 31. + u * 9.), i = floor(c), f = fract(c), wc = fwidth(c), longways = smoothstep(.065 + wc, .02, min(f, 1. - f)); // long veins fan out from the root
        float odd = mod(i, 2.) < .5 ? f : 1. - f, r = v * 21. + hash(vec2(i, 9.)) * .4 + .5 * mod(i, 2.) + .55 * odd + .3 * sin(v * 17. + i * 2.1), g = fract(r), wr = fwidth(r), across = smoothstep(.075 + wr, .02, min(g, 1. - g)) * smoothstep(1.6, .4, wr); // slanting rungs between them make the cells
        float edge = smoothstep(.055 + fwidth(u), .02, u), rim = smoothstep(.985, 1., u) + smoothstep(.992, 1., v), vein = clamp(max(longways * smoothstep(1.4, .3, wc), across * .7) + rim * .6, 0., 1.);
        float spot = smoothstep(.12, .05, length(vec2((u - .1) * .9, (v - .86) * 1.9))); // a dark window near the tip, as such wings have
        float phase = face_ * 1.25 + u * .42 + v * .55 + .12 * hash(vec2(i, floor(r))); vec3 film = .5 + .5 * cos(6.2832 * (vec3(.02, .36, .66) + phase));
        float light = mix(1.05, mix(.55, .3, uHour.y), uHour.x), breath = .75 + .25 * sin(uTime * 1.7 - v * 5.);
        vec3 glow = mix(vec3(.12, .75, .55), vec3(1., .5, .16), smoothstep(.45, .0, v)) * breath;
        vec3 col = mix(vec3(.55, .8, .78), film, .62) * light + glow * vein * mix(.35, 1.5, uHour.x) * mix(.6, 1.25, uAwake) + vec3(1., .62, .25) * edge * mix(.45, .9, uHour.x);
        col = mix(col, vec3(.05, .2, .22), spot * .7);
        float a = mix(.17, .62, pow(1. - face_, 2.2)) + vein * .42 + edge * .6 + spot * .4;
        a *= smoothstep(1.1, 2.3, far_); if (a < .004) discard; // right before the lens it thins away
        gl_FragColor = vec4(col, min(a, .95));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
}

/** The boat with everything on her. `pose` sets the wings; `lamps` are where her lanterns hang. */
export function createLacewing(scene, tex, quality) {
  const fine = quality.town === 1, { wood, leafy, light } = boatStuff(tex), { lamps, ...parts } = hull(fine), ship = new THREE.Group();
  for (const [key, material] of [['wood', wood], ['leaf', leafy], ['glow', light]]) { const mesh = new THREE.Mesh(parts[key], material); mesh.castShadow = mesh.receiveShadow = key !== 'glow'; mesh.frustumCulled = false; ship.add(mesh); }
  const skin = membrane(), shapes = [wing(4.5, 1, fine), wing(3.7, 0.92, fine)], state = { beat: 0, bend: 0, awake: 0 };
  const wings = WINGS.map((w, k) => {
    const mesh = new THREE.Mesh(shapes[k >> 1], skin), root = new THREE.Group();
    mesh.scale.x = w.side; mesh.frustumCulled = false; mesh.renderOrder = 4.2;
    mesh.onBeforeRender = () => { const u = skin.uniforms; u.uBend.value = mesh.userData.bend || 0; u.uLong.value = w.long; u.uAwake.value = state.awake; skin.uniformsNeedUpdate = true; };
    root.position.set(w.x, w.y, w.z); root.rotation.order = 'YZX'; root.add(mesh); ship.add(root);
    return { ...w, root, mesh };
  });
  const g = new THREE.BufferGeometry().setFromPoints(lamps), halo = new THREE.Points(g, new THREE.PointsMaterial({ map: glowTexture(), color: 0xffa050, size: 1.7, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, opacity: 0.5 }));
  halo.frustumCulled = false; ship.add(halo);
  ship.rotation.order = 'YXZ';
  ship.traverse(o => { o.userData.unmirrored = o.userData.stay = o.userData.flies = true; });
  scene.add(ship);
  return {
    ship, lamps, wings,
    /** spread: 0 folded up as she rests, 1 out; tuck: swept back in narrow places; stroke: how hard they beat; pace: beats a second. */
    pose(dt, { spread, tuck, stroke, pace }) {
      state.beat = (state.beat + dt * pace * TAU) % (TAU * 64); state.awake += (Math.min(1, spread + stroke) - state.awake) * (1 - Math.exp(-3 * dt));
      halo.material.opacity = (0.35 + 0.4 * hour.value.x) * (1 - 0.55 * spread); halo.material.size = 1.7 - 0.7 * spread;
      for (const [k, w] of wings.entries()) {
        const fore = k < 2, at = state.beat - (fore ? 0 : 1.5), up = Math.sin(at) * stroke, rest = 0.03 * Math.sin(time.value * 1.3 + k * 0.4);
        const lift = mix(mix(fore ? 1.32 : 1.18, fore ? 0.2 : 0.08, spread), 0.62, tuck) + up * 0.62 * (1 - tuck * 0.75) + rest, sweep = mix(mix(fore ? -0.5 : -0.85, fore ? 0.24 : -0.3, spread), fore ? -1.42 : -1.47, tuck), twist = -Math.cos(at) * stroke * 0.38;
        w.root.rotation.set(twist, -w.side * sweep, w.side * lift);
        w.mesh.userData.bend = -Math.cos(at + 0.35) * stroke * 0.13 + 0.035 * spread;
      }
    },
  };
}

/** What stays at a dock: boards from the edge of the deck to the boat, two lit posts, and a board that says where she goes. */
export function laceDock(yard, d, { gate = true, OAK: oak, POST: post, sign }) {
  const { timber, rnd } = yard, u = vec(d.dx, 0, d.dz), f = vec(-d.dz, 0, d.dx), at = (r, s, h = 0) => vec(d.X + d.dx * r, d.y + h, d.Z + d.dz * r).addScaledVector(f, s + LACE.gate), end = d.out - LACE.beam - 0.06, from = d.R - 0.5, W = LACE.pier;
  for (let r = from; r < end - 0.05; r += 0.24) { const w = W + rnd() * 0.05, q = Math.min(end, r + 0.215), h = 0.012 + rnd() * 0.006; timber.plank(at(q, -w, h), at(q, w, h), at(r, w, h), at(r, -w, h), 0.06, yard.tone(oak, 0.4)); }
  for (const s of [-W + 0.15, 0, W - 0.15]) { timber.beam(at(from - 0.4, s, -0.16), at(end - 0.06, s, -0.16), 0.13, 0.17, yard.tone(post)); timber.pole([at(from - 0.3, s, -1.5), at(from + 0.25, s, -0.8), at(end - 0.12, s, -0.24)], [0.11, 0.08, 0.06], 7, yard.tone(post)); }
  if (gate) yard.gate(at(d.R - 0.05, 0), u, W + 0.32, 3.0);
  for (const s of [-1, 1]) { // mooring posts at the end, each with its rope and lamp
    const foot = at(end - 0.12, s * (W + 0.02), -0.5), top = at(end - 0.12, s * (W + 0.02), 1.12);
    timber.pole([foot, at(end - 0.12, s * (W + 0.03), 0.4), top], [0.085, 0.075, 0.055], 8, yard.tone(post));
    timber.add(new THREE.SphereGeometry(0.075, 10, 7), new THREE.Matrix4().makeTranslation(top.x, top.y, top.z), yard.tone(oak));
    timber.pole(Array.from({ length: 15 }, (_, i) => at(end - 0.12 + Math.cos(i * 0.95) * 0.078, s * (W + 0.02) + Math.sin(i * 0.95) * 0.078, 0.66 + i * 0.011)), 0.013, 4, ROPE);
    timber.pole(Array.from({ length: 9 }, (_, i) => at(mix(end - 0.12, d.R - 0.1, i / 8), s * (W + 0.03 + 0.14 * (i / 8)), 0.92 - 0.12 * Math.sin(i / 8 * Math.PI))), 0.018, 5, ROPE);
    timber.pole([top, at(end - 0.1, s * (W + 0.04), 1.7), at(end - 0.1, s * (W - 0.02), 2.05), at(end - 0.1, s * (W - 0.2), 2.12)], [0.05, 0.036, 0.026, 0.016], 6, yard.tone(post));
    yard.lantern(at(end - 0.1, s * (W - 0.2), 2.12), 0.15, 0.1);
  }
  sign?.(at(d.R - 0.05, 0, 3.24), f);
}
