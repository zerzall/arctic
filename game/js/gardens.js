// The garden round the mosque: raised beds on either side of the way in, a border under the terrace with roses climbing its
// wall, orange trees by the steps, cypresses, and butterflies over it all.
import * as THREE from 'three';
import { addSolid, random } from './world.js';
import { patch } from './shading.js';
import { TERRACE } from './decks.js';
import { addBox } from './hollows.js';
import { vec } from './kit.js';
import { turned } from './mosque.js';

const TAU = Math.PI * 2, OAK = [1.1, 0.72, 0.46], CEDAR = [1.35, 0.72, 0.42], STONE = [0.86, 0.79, 0.66], SOIL = [0.1, 0.066, 0.042], BARK = [0.5, 0.36, 0.26];
const ROSE = [1.25, 0.14, 0.24], BLUSH = [1.45, 0.72, 0.72], WHITE = [1.45, 1.38, 1.22], ORANGE = [1.4, 0.5, 0.05], LILAC = [0.72, 0.42, 1.35], DEEP = [0.05, 0.1, 0.035];
const shade = (c, k) => c.map(v => v * k);

/** A raised bed with its corners at `corners` (x, z), going round so that each edge has the bed on its left as seen from above. */
function bed(yard, corners, high, rnd) {
  const { stone, cedar } = yard, n = corners.length, mid = corners.reduce((m, [x, z]) => [m[0] + x / n, m[1] + z / n], [0, 0]);
  const inset = ([x, z], d) => { const l = Math.hypot(x - mid[0], z - mid[1]); return [x - (x - mid[0]) / l * d, z - (z - mid[1]) / l * d]; };
  const i = stone.count, h = high - 0.07;
  stone.vertex(vec(mid[0], h + 0.03, mid[1]), vec(0, 1, 0), 0, 0, SOIL);
  for (const c of corners) { const [x, z] = inset(c, 0.12); stone.vertex(vec(x, h, z), vec(0, 1, 0), x, z, shade(SOIL, 0.8)); }
  corners.forEach((c, k) => {
    const d = corners[(k + 1) % n], long = Math.hypot(d[0] - c[0], d[1] - c[1]), q = Math.max(1, Math.round(long / 0.62));
    stone.index.push(i, i + 1 + (k + 1) % n, i + 1 + k, i, i + 1 + k, i + 1 + (k + 1) % n);
    for (let s = 0; s < q; s++) { // the kerb, block by block
      const at = u => [c[0] + (d[0] - c[0]) * u, c[1] + (d[1] - c[1]) * u], a = at(s / q + 0.012 / long), b = at((s + 1) / q - 0.012 / long), tone = shade(STONE, 0.78 + rnd() * 0.34);
      stone.quad(vec(a[0], 0, a[1]), vec(b[0], 0, b[1]), vec(b[0], high - 0.05, b[1]), vec(a[0], high - 0.05, a[1]), [0, 0, 0.62, 0.4], tone, [0.6, 0.6, 1, 1]);
    }
    const [a, b] = [inset(c, 0.06), inset(d, 0.06)];
    cedar.beam(vec(a[0], high - 0.01, a[1]), vec(b[0], high - 0.01, b[1]), 0.24, 0.08, shade(CEDAR, 0.85 + rnd() * 0.3));
  });
}
/** Low leaves with a close head of flowers. */
function clump(yard, x, y, z, size, colour, n, rnd) {
  yard.bush(vec(x, y + size * 0.42, z), size * (0.9 + rnd() * 0.25), 5, 0);
  yard.flowers(vec(x, y + size * 0.35, z), size * 0.98, n, colour);
}
function hedge(yard, a, b, y, size, rnd, gap = 0.24) {
  const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / gap / (yard.fine < 1 ? 0.75 : 1)));
  for (let k = 0; k <= n; k++) yard.bush(vec(a[0] + (b[0] - a[0]) * k / n, y + size * 0.55 + rnd() * 0.03, a[1] + (b[1] - a[1]) * k / n), size * (0.92 + rnd() * 0.16), 6, 0);
}
/** A clipped cypress, slim and dark. */
function cypress(yard, x, y, z, high, rnd) {
  const wide = t => 0.4 * Math.sin(Math.PI * Math.min(1, 0.2 + t * 0.86)) ** 0.8;
  turned(yard.cloth, vec(x, y, z), [0, 0.12, 0.3, 0.55, 0.8, 0.97].map(t => [Math.max(0.01, wide(t) * 0.78), high * t]).map(([r, h]) => [r, h + 0.12]), 10, shade(DEEP, 0.55));
  yard.timber.pole([vec(x, y - 0.05, z), vec(x, y + 0.3, z)], 0.07, 6, BARK);
  // Scale-like sprays close over each other like flames, all the way up; the young tips are the lightest.
  for (let k = Math.round(high / 0.2); k > 0; k--) rnd();
  const kit = yard.cloth, own = random(Math.round(x * 71 + z * 193 + high * 1000) >>> 0), n = Math.round(high * (yard.fine < 1 ? 95 : 190));
  for (let k = 0; k < n; k++) {
    const t = ((k + own()) / n) ** 0.93, a = k * 2.39996 + own() * 0.7, r = wide(t) * (0.76 + own() * 0.2), c = Math.cos(a), q = Math.sin(a), size = (0.6 + 0.4 * wide(t) / 0.4) * (0.8 + own() * 0.5) * (yard.fine < 1 ? 1.35 : 1);
    const lean = (own() - 0.5) * 0.07, half = 0.046 * size, long = 0.21 * size, y0 = y + 0.12 + high * t * 0.97, tone = 0.75 + own() * 0.9, green = [0.05 + own() * 0.03, 0.105, 0.036];
    const at = (o, s_, up) => vec(x + c * (r + o) - q * (s_ + lean * up / 0.2), y0 + up, z + q * (r + o) + c * (s_ + lean * up / 0.2)), out = (s_, up) => vec(c - q * s_, up, q + c * s_).normalize();
    const i = kit.vertex(at(0.005, 0, -0.02), out(0, -0.3), 0, 0, green, tone * 0.42);
    kit.vertex(at(0.02, -half, long * 0.36), out(-0.75, 0.2), 0, 0.1, green, tone * 0.8); kit.vertex(at(0.055 * size, 0, long * 0.4), out(0, 0.25), 0.04, 0.1, green, tone);
    kit.vertex(at(0.02, half, long * 0.36), out(0.75, 0.2), 0.08, 0.1, green, tone * 0.8); kit.vertex(at(0.03 * size, 0, long), out(0, 0.6), 0.04, 0.2, green, tone * 1.7);
    kit.index.push(i, i + 2, i + 1, i, i + 3, i + 2, i + 1, i + 2, i + 4, i + 2, i + 3, i + 4);
  }
}
/** A small tree grown to a ball on one stem: roses, or oranges. */
function standard(yard, x, y, z, high, size, colour, rnd, fruit = false) {
  yard.timber.pole([vec(x, y - 0.05, z), vec(x + 0.03, y + high * 0.5, z - 0.02), vec(x, y + high, z)], [0.045, 0.034, 0.03], 7, BARK);
  const c = vec(x, y + high + size * 0.45, z);
  yard.cloth.add(new THREE.SphereGeometry(size * 0.72, 12, 9), new THREE.Matrix4().setPosition(c), DEEP);
  for (let k = 0; k < 13; k++) { const h = 1 - (k + 0.5) / 13 * 1.8, w = Math.sqrt(1 - Math.min(1, h * h)), a = k * 2.4; yard.bush(c.clone().add(vec(Math.cos(a) * w, h, Math.sin(a) * w).multiplyScalar(size * 0.62)), size * 0.56, 7, fruit ? 1 : 0); }
  if (fruit) for (let k = 0; k < 16; k++) { const h = 0.75 - k / 16 * 1.5, w = Math.sqrt(1 - h * h), a = k * 2.4 + 1; yard.stone.add(new THREE.SphereGeometry(0.062, 10, 8), new THREE.Matrix4().setPosition(c.clone().add(vec(Math.cos(a) * w, h, Math.sin(a) * w).multiplyScalar(size * 1.02))), shade(ORANGE, 0.8 + rnd() * 0.3)); }
  else { yard.flowers(c, size * 1.0, 46, colour); yard.flowers(c.clone().add(vec(0, -size * 0.35, 0)), size * 0.98, 16, colour); }
}

/** `court` stands where the way in meets the deck, looking out along it (z); `at(x, z)` gives a place in the world. */
export function addGarden(scene, yard, court, at, quality) {
  const rnd = random(2024), { way, back, apothem } = TERRACE, floor = at(0, 0).y, high = 0.46;
  const side_ = new THREE.Matrix4(), plant = (kind, x, y, z, s) => { const p = at(x, z); yard.prop(kind, vec(p.x, floor + y, p.z), s * (0.85 + rnd() * 0.35), rnd() * TAU); };
  yard.place(court);

  // Two square beds, one on each side of the way, planted as a star.
  for (const s of [-1, 1]) {
    const x0 = 3.35, x1 = 7.75, z0 = 12.3, z1 = 16.7, cut = 0.8, cx = s * (x0 + x1) / 2, cz = (z0 + z1) / 2, half = (x1 - x0) / 2;
    const corners = [[x0 + cut, z0], [x0, z0 + cut], [x0, z1 - cut], [x0 + cut, z1], [x1 - cut, z1], [x1, z1 - cut], [x1, z0 + cut], [x1 - cut, z0]].map(([x, z]) => [s * x, z]);
    if (s < 0) corners.reverse();
    bed(yard, corners, high, rnd);
    const inner = corners.map(([x, z]) => [cx + (x - cx) * 0.86, cz + (z - cz) * 0.86]);
    inner.forEach((c, k) => hedge(yard, c, inner[(k + 1) % 8], high - 0.05, 0.24, rnd));
    const p = at(cx, cz);
    addBox(p.x, p.z, half + 0.02, half + 0.02, -way, floor - 1, floor + 1.1);
    standard(yard, cx, high - 0.05, cz, 1.35, 0.62, ROSE, rnd);
    for (const [ex, ez] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      if (ex * s > 0) cypress(yard, cx + ex * 1.35, high - 0.05, cz + ez * 1.35, 2.7, rnd);
      else standard(yard, cx + ex * 1.35, high - 0.05, cz + ez * 1.35, 0.72, 0.34, ez > 0 ? BLUSH : WHITE, rnd);
    }
    for (let i = -6; i <= 6; i++) for (let k = -6; k <= 6; k++) { // a carpet of low flowers, the star picked out in colour
      const px = i * 0.27 + (rnd() - 0.5) * 0.07, pz = k * 0.27 + (rnd() - 0.5) * 0.07, d = Math.hypot(px, pz), most = Math.max(Math.abs(px), Math.abs(pz)), sum = Math.abs(px) + Math.abs(pz);
      if (sum > 2.75 || most > 1.68 || d < 0.2) continue;
      const star = most < 1.0 || sum < 1.42, rim = Math.min(most, sum / 1.42) > 0.8;
      clump(yard, cx + px, high - 0.09, cz + pz, 0.17, star ? (rim ? WHITE : d < 0.55 ? [1.5, 1.05, 0.2] : [1.35, 0.3, 0.5]) : LILAC, 6, rnd);
    }
    const step = yard.fine < 1 ? 0.4 : 0.3;
    for (let x = -1.62; x <= 1.62; x += step) for (let z = -1.62; z <= 1.62; z += step) {
      const px = x + (rnd() - 0.5) * 0.12, pz = z + (rnd() - 0.5) * 0.12, d = Math.hypot(px, pz), a = Math.atan2(pz, px);
      if (Math.abs(px) + Math.abs(pz) > 2.85) continue;
      const star = Math.max(Math.abs(px), Math.abs(pz)) < 1.02 || Math.abs(px) + Math.abs(pz) < 1.44; // two squares, one turned upon the other
      if (d < 0.42) plant('flower_empodium', cx + px, high - 0.06, cz + pz, 1.5);
      else if (star) plant(d < 0.95 ? 'flower_gazania' : 'flower_ursinia', cx + px, high - 0.06, cz + pz, d < 0.95 ? 1.9 : 2.2);
      else if (rnd() < 0.8) plant('periwinkle_plant', cx + px, high - 0.1, cz + pz, 1.25 + 0.2 * Math.sin(a * 8));
    }
  }

  // The border: seven sides of the terrace have earth at their foot, and roses up the wall.
  for (let k = 1; k < 8; k++) {
    side_.makeRotationY(k * TAU / 8).setPosition(0, 0, -back);
    yard.place(court.clone().multiply(side_));
    const c = Math.cos(k * TAU / 8), q = Math.sin(k * TAU / 8), out = (x, z) => [x * c + z * q, -x * q + z * c - back], half = 4.45, z0 = apothem + 0.12, z1 = z0 + 1.02, low = 0.36;
    bed(yard, [[half, z0], [half, z1 - 0.25], [half - 0.25, z1], [-half + 0.25, z1], [-half, z1 - 0.25], [-half, z0]].reverse(), low, rnd);
    { const [x, z] = out(0, (z0 + z1) / 2), p = at(x, z); addBox(p.x, p.z, half, 0.53, -way - k * TAU / 8, floor - 1, floor + 0.9); }
    hedge(yard, [-half + 0.2, z1 - 0.2], [half - 0.2, z1 - 0.2], low - 0.06, 0.2, rnd, 0.27);
    const kinds = [['flower_gazania', 2.0], ['periwinkle_plant', 1.35], ['flower_ursinia', 2.3], ['flower_empodium', 1.9]], hues = [[1.45, 0.55, 0.1], LILAC, [1.5, 1.1, 0.25], [1.35, 0.4, 0.6]];
    for (let x = -half + 0.3; x < half - 0.2; x += 0.27) { const u = (x + half) / (half * 2) * 4 + k * 1.7 + (rnd() - 0.5) * 0.5; clump(yard, x, low - 0.08, z0 + 0.5 + (rnd() - 0.5) * 0.12, 0.19, hues[Math.floor(u) % 4], 6, rnd); }
    for (let x = -half + 0.25; x < half - 0.2; x += yard.fine < 1 ? 0.5 : 0.32) for (const z of [z0 + 0.42, z0 + 0.62]) { // drifts that run into one another
      const u = (x + half) / (half * 2) * 4 + k * 1.7 + (rnd() - 0.5) * 0.7, [name, size] = kinds[Math.floor(u) % 4], [X, Z] = out(x + (rnd() - 0.5) * 0.1, z + (rnd() - 0.5) * 0.14);
      plant(name, X, name === 'periwinkle_plant' ? low - 0.11 : low - 0.06, Z, size);
    }
    for (const [n, x0] of [-3.3, -1.1, 1.1, 3.3].entries()) { // climbers, each fanning out from one stem
      const colour = [ROSE, WHITE, BLUSH, WHITE][(n + k) % 4], face = apothem + 0.1;
      for (let arm = 0; arm < 4; arm++) {
        const lean = (arm - 1.5) * 0.5, tall = 2.55 - Math.abs(lean) * 0.55, pts = Array.from({ length: 6 }, (_, i) => { const t = i / 5; return vec(x0 + lean * t ** 0.8 * 1.25 + 0.07 * Math.sin(t * 9 + arm * 2 + n), low + tall * t, face + 0.05 + 0.05 * Math.sin(t * 7 + arm)); });
        yard.timber.pole(pts, [0.028, 0.024, 0.02, 0.016, 0.012, 0.007], 5, BARK);
        for (let i = 1; i < 6; i++) { const p = pts[i].clone().add(vec((rnd() - 0.5) * 0.2, 0, 0.05)); yard.bush(p, 0.24 + rnd() * 0.1, 5, 0); if (rnd() < 0.8) yard.flowers(p.clone().add(vec(0, 0, 0.02)), 0.2, colour === ROSE ? 6 : 7, colour); }
      }
    }
    for (const x of [-half + 0.1, half - 0.1]) cypress(yard, x, low - 0.05, z0 + 0.45, 3.4, rnd);
  }
  yard.place(court);

  // Orange trees in tubs by the steps and round the outer walk.
  for (const [x, z, fruit] of [[4.1, 10.3, 1], [-4.1, 10.3, 1], [-20.8, -10.2, 1], [-16.2, -8.2, 0], [15.4, -13.6, 1], [-16.2, -13.4, 1], [25.6, -1.2, 1], [25.4, -11.4, 0]]) {
    const { timber, stone } = yard, o = vec(x, 0, z);
    for (let k = 0; k < 14; k++) { const a = (k + 0.5) / 14 * TAU, c = vec(x + Math.cos(a) * 0.4, 0.03, z + Math.sin(a) * 0.4), d = vec(x + Math.cos(a) * 0.5, 0.62, z + Math.sin(a) * 0.5), w = 0.21, t = vec(-Math.sin(a), 0, Math.cos(a)), out = shade(OAK, 0.8 + rnd() * 0.35); timber.quad(c.clone().addScaledVector(t, w * 0.44), c.clone().addScaledVector(t, -w * 0.44), d.clone().addScaledVector(t, -w * 0.52), d.clone().addScaledVector(t, w * 0.52), [0, 0, 0.2, 0.6], out, [0.6, 0.6, 1, 1]); }
    for (const [h, r] of [[0.12, 0.425], [0.5, 0.488]]) turned(yard.gold, o.clone().setY(h), [[r, -0.025], [r + 0.012, 0], [r, 0.025]], 20, [0.55, 0.4, 0.2]);
    turned(timber, o, [[0.5, 0.6], [0.53, 0.63], [0.5, 0.66], [0.45, 0.64]], 20, OAK);
    turned(stone, o, [[0.47, 0.58], [0.01, 0.6]], 16, SOIL);
    if (fruit) standard(yard, x, 0.6, z, 1.05, 0.55, ORANGE, rnd, true); else { cypress(yard, x, 0.58, z, 2.9, rnd); }
    yard.flowers(vec(x, 0.52, z), 0.42, 26, fruit ? WHITE : LILAC); hedge(yard, [x - 0.2, z], [x + 0.2, z], 0.52, 0.22, rnd);
    const p = at(x, z); addSolid(p.x, p.z, 0.55, floor - 0.5, floor + 1.7);
  }
  // Petals that have come down.
  for (let k = 0; k < (yard.fine < 1 ? 110 : 260); k++) {
    const side = rnd() < 0.5 ? -1 : 1, a = rnd() * TAU, r = 1.9 + rnd() * 1.6, x = side * 5.55 + Math.cos(a) * r * 1.3, z = 14.5 + Math.sin(a) * r * 1.3;
    if (Math.abs(x) < 7.95 && Math.abs(x) > 3.2 && z > 12.1 && z < 16.9) continue;
    if (Math.abs(x) < 1.45 && Math.abs(z - 13.9) < 1.45) continue;
    const b = rnd() * TAU, s = 0.014 + rnd() * 0.011, u = vec(Math.cos(b) * s, 0.004, Math.sin(b) * s), v = vec(-Math.sin(b) * s * 0.7, 0.003, Math.cos(b) * s * 0.7), p = vec(x, 0.045, z);
    const hue = [ROSE, BLUSH, WHITE][Math.floor(rnd() * 3)], kit = yard.cloth, i = kit.vertex(p, vec(0, 1, 0), 0, 0, hue, 0.86); // small teardrops, their edges curled up
    for (let q = 0; q < 8; q++) { const a = q / 8 * TAU, w = Math.cos(a), long = w < -0.7 ? 1.45 : 1.05; kit.vertex(p.clone().addScaledVector(u, w * long).addScaledVector(v, Math.sin(a) * (1.25 + 0.35 * w)).add(vec(0, 0.0045 * (w + 1), 0)), vec(-u.x * w * 9, 1, -u.z * w * 9).normalize(), 0.02 * q, 0.03, hue, w < -0.7 ? 0.7 : 1.02); }
    for (let q = 0; q < 8; q++) kit.index.push(i, i + 1 + (q + 1) % 8, i + 1 + q);
  }
  yard.place(new THREE.Matrix4());

  const homes = [];
  for (let k = 0; k < (quality.town < 1 ? 16 : 36); k++) { const s = k % 3; const [x, z, r] = s === 0 ? [5.5, 14.5, 2.4] : s === 1 ? [-5.5, 14.5, 2.4] : (() => { const a = rnd() * 4 - 2 + Math.PI; return [Math.sin(a) * 14, -5 + Math.cos(a) * 14, 1.8]; })(), p = at(x, z); homes.push([p.x, floor + 1.5, p.z, r]); }
  addButterflies(scene, homes);
}

/** Butterflies, each wandering round its own home [x, y, z, how far]. */
export function addButterflies(scene, homes) {
  const g = new THREE.InstancedBufferGeometry(), P = [], C = [], index = [], rnd = random(77);
  // Four rounded wings, dark along the rim (mark 0) and light within (1); `lobe`: how far each reaches, going round from the front.
  const lobes = [[[0.1, 0.12], [1.62, 1.28, 1.16, 1.02, 0.72], 0.98, -0.16], [[0.08, -0.02], [0.72, 0.9, 0.98, 0.94, 0.66], 0.02, -1.42]];
  for (const s of [-1, 1]) for (const [root, reach, from, to] of lobes) {
    const b = P.length / 3, n = 11, out = i => { const t = i / n * (reach.length - 1), k = Math.min(reach.length - 2, Math.floor(t)), a = from + (to - from) * i / n, f = t - k, r = 0.78 * (reach[k] + (reach[k + 1] - reach[k]) * f * f * (3 - 2 * f)) * (1 + 0.025 * Math.sin(i * 2.4)); return [Math.cos(a) * r, Math.sin(a) * r]; };
    P.push(root[0] * s * 0.3, 0, root[1]); C.push(0.35);
    for (let i = 0; i <= n; i++) { const [x, z] = out(i); P.push((root[0] * 0.3 + x * 0.72) * s, 0, root[1] + z * 0.72, (root[0] * 0.3 + x) * s, 0, root[1] + z); C.push(1, 0); }
    for (let i = 0; i < n; i++) { const q = b + 1 + i * 2; index.push(b, q, q + 2, q, q + 1, q + 3, q, q + 3, q + 2); }
  }
  { // the body, a slim spindle, and two feelers
    const b = P.length / 3, rows = [[0.46, 0.03], [0.34, 0.075], [0.2, 0.05], [0.05, 0.085], [-0.2, 0.06], [-0.62, 0.012]];
    for (const [z, r] of rows) for (let k = 0; k < 5; k++) { P.push(Math.cos(k / 5 * TAU) * r, 0.02 + Math.sin(k / 5 * TAU) * r, z); C.push(-1); }
    for (let j = 0; j < rows.length - 1; j++) for (let k = 0; k < 5; k++) { const a = b + j * 5 + k, c = b + j * 5 + (k + 1) % 5; index.push(a, a + 5, c, c, a + 5, c + 5); }
    for (const s of [-1, 1]) { const i = P.length / 3; P.push(s * 0.02, 0.05, 0.44, s * 0.045, 0.05, 0.44, s * 0.3, 0.12, 0.92); C.push(-1, -1, -1); index.push(i, i + 1, i + 2); }
  }
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(P.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  g.setAttribute('mark', new THREE.Float32BufferAttribute(C, 1));
  g.setAttribute('home', new THREE.InstancedBufferAttribute(new Float32Array(homes.flat()), 4));
  g.setAttribute('kin', new THREE.InstancedBufferAttribute(new Float32Array(homes.flatMap(() => { const c = [[1, 0.45, 0.06], [0.98, 0.86, 0.5], [0.3, 0.5, 1], [1, 0.95, 0.88], [0.75, 0.35, 0.9]][Math.floor(rnd() * 5)]; return [...c, rnd() * 100]; })), 4));
  g.setIndex(index);
  g.instanceCount = homes.length;
  const m = patch(new THREE.MeshStandardMaterial({ roughness: 0.7, side: THREE.DoubleSide }), 'butterfly', shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>
      attribute float mark; attribute vec4 home, kin; uniform float uTime; varying vec3 vWing; varying vec4 vMark;
      vec3 way_(float t){ float s = kin.w; return home.xyz + vec3(sin(t * .37 + s) * .7 + sin(t * .91 + s * 2.) * .3, sin(t * .53 + s * 3.) * .35 + sin(t * 2.3 + s) * .12, cos(t * .43 + s * 1.7) * .7 + sin(t * 1.07 + s) * .3) * home.w; }`)
      .replace('#include <begin_vertex>', `
        float t = uTime * .8 + kin.w, beat = sin(uTime * 17. + kin.w * 7.) * .5 + .5, rest = smoothstep(.55, .8, sin(uTime * .21 + kin.w)); beat = mix(beat, .75 + .2 * sin(uTime * 2.), rest);
        vec3 at_ = way_(t), ahead = way_(t + .06) - at_; vec2 f = normalize(ahead.xz + 1e-4);
        float open = mix(-.35, 1.35, beat); vec3 q = position * .062 * smoothstep(.75, 1.5, distance(at_, cameraPosition)); // none flies into the lens
         q = vec3(q.x * cos(open), abs(q.x) * sin(open) + q.y, q.z);
        vec3 transformed = at_ + vec3(f.y * q.x + f.x * q.z, q.y, -f.x * q.x + f.y * q.z); vWing = kin.rgb; vMark = vec4(position.x, position.z, mark, kin.w);`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWing; varying vec4 vMark;').replace('#include <color_fragment>', `#include <color_fragment>
      { vec2 at = vec2(abs(vMark.x), vMark.y - (vMark.y < -.02 ? -.02 : .1)); float turn = atan(at.y, at.x), far = length(at), w = fwidth(turn) + .02, vein = 1. - smoothstep(.03, .03 + w, abs(fract(turn * 3.1 + far * .35) - .5) / 3.1) * 1.;
        float rim = smoothstep(.18, .5, vMark.z + .1 * sin(turn * 21.)), dot_ = smoothstep(.055, .03, length(vec2(fract(turn * 4.6) - .5, (vMark.z - .13) * 2.4)) - .1); // veins from the root, a dark hem, and a row of pale dots on it
        vec3 wing = vWing * mix(.62, 1.08, smoothstep(.1, .7, far)) * (1. - .6 * vein * smoothstep(.1, .3, far));
        diffuseColor.rgb = vMark.z < -.01 ? vec3(.035, .026, .02) : mix(mix(vec3(.022, .016, .014), vec3(.85, .82, .74), dot_ * .8), wing, rim); }`);
  });
  const mesh = new THREE.Mesh(g, m);
  mesh.frustumCulled = false;
  scene.add(mesh);
}
