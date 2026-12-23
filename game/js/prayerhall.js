// Inside the mosque: a ring of eight marble pillars inlaid with flowers carries the dome. Over their arches runs an open gallery of
// small arches, a walk with a painted cup in the ceiling of every bay goes round behind them, rows of little niches line the walls,
// and a balcony of carved cedar hangs above the door. There is one inscription, "In the name of God", over the niche; the user asked
// for no more than one or two in the whole building, and none that runs up or down.
import * as THREE from 'three';
import { LOW, PRAYER, TALL } from './prayer.js';
import { READERS, SHOES } from './decks.js';
import { inscribe, room } from './calligraphy.js';
import { apex, arch, dome, muqarnas, turned, voussoirs, within, words } from './mosque.js';
import { mix, smooth } from './world.js';
import { vec } from './kit.js';

const TAU = Math.PI * 2, C8 = Math.cos(Math.PI / 8), T8 = Math.tan(Math.PI / 8), none = new THREE.Matrix4();
const WHITE = [1, 1, 1], GOLD = [1, 0.72, 0.3], LEAF = [1.2, 0.94, 0.5], HONEY = [1.3, 1.15, 0.95], WALNUT = [0.42, 0.33, 0.29], ROSE = [0.62, 0.3, 0.22], PLASTER = [0.94, 0.88, 0.78], WOOD = [1.7, 1.2, 0.8], TURQUOISE = [0.07, 0.72, 0.7], AZURE = [0.1, 0.42, 0.62];
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const shift = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z), turn = a => new THREE.Matrix4().makeRotationY(a);

/** `tools` are the mosque's own: they place, cut and light things from the middle of the hall's floor, z towards the door. */
export function addPrayerHall(yard, tools) {
  const { place, solid, shine, lamp, panel, trim, floor } = tools, { a: A, wall: WALL, high: H, ring: Q, top: T, drum: D, light: UP } = PRAYER;
  const { marble, inlay, lapis, vault, stone, tile, carved, cedar, gold, carpet: rug, script: ink, timber } = yard, fine = yard.fine, round = fine > 0.8 ? 72 : 48, small = fine > 0.8 ? 0.004 : 0.007;
  const I = A - WALL, S = 2 * I * T8, ringSide = 2 * Q * T8; // the wall's inner face, how long each side is there, and a side of the ring
  const ring = (r, y, n) => Array.from({ length: n }, (_, k) => vec(Math.sin(k / n * TAU) * r, y, Math.cos(k / n * TAU) * r));
  const bead = (c, y, r, t = 0.022, colour = GOLD) => turned(gold, vec(c.x, y, c.z), [[r - 0.004, -t], [r + t * 0.8, -t * 0.55], [r + t * 1.15, 0], [r + t * 0.8, t * 0.55], [r - 0.004, t]], fine > 0.8 ? 28 : 18, colour);
  const frame = (x0, y0, x1, y1, z, r = 0.03) => trim(box(x0, y0, x1, y1), r, z, gold, GOLD, true);

  /** A star cut in facets: `n` points, raised by `high` in the middle. `to(x, y, z)` gives the place of a point, z out of the wall. */
  const boss = (kit, to, r, n, notch, high, colour, from = 0) => {
    const c = to(0, 0, high), out = to(0, 0, 1).sub(to(0, 0, 0)), on = i => { const a = from + i / n * Math.PI, q = i % 2 ? r * notch : r; return to(Math.cos(a) * q, Math.sin(a) * q, 0); };
    for (let i = 0; i < 2 * n; i++) {
      let p = on(i), q = on(i + 1); const up = p.clone().sub(c).cross(q.clone().sub(c)).normalize();
      if (up.dot(out) < 0) { [p, q] = [q, p]; up.negate(); }
      const at = kit.count, tone = i % 2 ? colour : colour.map(v => v * 0.72);
      for (const v of [c, p, q]) kit.vertex(v, up, 0.5, 0.5, tone);
      kit.index.push(at, at + 1, at + 2);
    }
  };
  /** Two gold bands that cross and part again along a line, with a small star in every eye. `to(u, v, z)`: u along the line, v across. */
  const braid = (long, wide, to) => {
    const n = Math.max(2, Math.round(long / (wide * 1.12))), each = long / n, turns = n * 10;
    for (const s of [-1, 1]) gold.pole(Array.from({ length: turns + 1 }, (_, i) => { const t = i / 10; return to(t * each, s * Math.sin(t * Math.PI) * wide * 0.4, 0.02 + 0.014 * s * Math.cos(t * Math.PI)); }), wide * 0.036, 6, GOLD);
    for (let i = 0; i < n; i++) { const o = (x, y, z) => to((i + 0.5) * each + x, y, 0.004 + z); boss(marble, o, wide * 0.25, 8, 0.62, 0.035, WHITE); boss(i % 2 ? marble : gold, (x, y, z) => o(x, y, z + 0.02), wide * 0.13, 8, 0.62, 0.03, i % 2 ? AZURE : GOLD, Math.PI / 8); }
  };
  /** A round shield with a star in it. */
  const shield = (x, y, z, r) => {
    const rim = q => Array.from({ length: 40 }, (_, i) => vec(x + Math.cos(i / 40 * TAU) * q, y + Math.sin(i / 40 * TAU) * q, z)), to = (a, b, c) => vec(x + a, y + b, z + 0.002 + c);
    panel(lapis, Array.from({ length: 40 }, (_, i) => [x + Math.cos(i / 40 * TAU) * r, y + Math.sin(i / 40 * TAU) * r]), [], z, WHITE, [1.6, 0.8]);
    gold.pole(rim(r), 0.05, 8, GOLD, { closed: true }); gold.pole(rim(r * 0.85), 0.012, 5, GOLD, { closed: true });
    boss(gold, to, r * 0.8, 16, 0.7, 0.03, GOLD); boss(marble, (a, b, c) => to(a, b, c + 0.012), r * 0.62, 8, 0.72, 0.05, WHITE, Math.PI / 8);
    boss(marble, (a, b, c) => to(a, b, c + 0.045), r * 0.38, 8, 0.72, 0.04, AZURE); boss(gold, (a, b, c) => to(a, b, c + 0.075), r * 0.2, 8, 0.66, 0.05, GOLD, Math.PI / 8);
  };
  /** A cup lined with a net of lozenges that grow smaller towards its crown; `n` of them round, up to `end` of a quarter turn. */
  const net = (x, z, R, y0, TOP, n, rows, round_, end) => {
    const on = e => [Math.cos(e) * R, y0 + Math.sin(e) * TOP], base = vault.count;
    let v = 0;
    for (let j = 0; j <= rows; j++) {
      const e = j / rows * end, [r, y] = on(e), [r0, y1] = on(Math.max(0, e - end / rows));
      if (j) v += Math.hypot(r - r0, y - y1) / Math.max(0.02, (r + r0) / 2 * TAU / n);
      for (let i = 0; i <= round_; i++) { const q = -i / round_ * TAU, k = mix(1, 0.8, e / end); vault.vertex(vec(x + Math.sin(q) * r, y, z + Math.cos(q) * r), vec(-Math.sin(q) * Math.cos(e) * TOP, -Math.sin(e) * R, -Math.cos(q) * Math.cos(e) * TOP).normalize(), i / round_ * n, v, [k, k, k]); }
    }
    for (let j = 0; j < rows; j++) for (let i = 0; i < round_; i++) { const a = base + j * (round_ + 1) + i, b = a + round_ + 1; vault.index.push(a, a + 1, b, a + 1, b + 1, b); }
    return on(end);
  };

  place();
  floor(rug, I / C8, 0, 0.03, WHITE, [1.02, 2.0]);

  // -- the outer walls: star-carved wood below, coloured windows, a field of inlaid marble between them, a verse above
  for (let k = 0; k < 8; k++) {
    const door = k === 0, niche = k === 4, wall = turn(k / 8 * TAU).multiply(shift(0, 0, I)).multiply(turn(Math.PI)), half = S / 2 - 0.12;
    place(wall);
    for (const [x0, x1] of door ? [[-half, -1.62], [1.62, half]] : niche ? [[-half, -2.62], [2.62, half]] : [[-half, half]]) {
      panel(tile, box(x0, 0.04, x1, 1.0), [], 0.04, WHITE, 0.92);
      cedar.beam(vec(x0, 0.08, 0.05), vec(x1, 0.08, 0.05), 0.08, 0.16, WALNUT);
      cedar.beam(vec(x0, 1.05, 0.05), vec(x1, 1.05, 0.05), 0.16, 0.09, HONEY);
      gold.beam(vec(x0, 1.115, 0.05), vec(x1, 1.115, 0.05), 0.05, 0.03, GOLD);
    }
    if (!door && !niche) {
      for (const x of LOW.at) {
        const line = w => arch(w, LOW.foot, LOW.spring).map(([a, b]) => [a + x, b]);
        trim(line(LOW.w + 0.16), 0.075, 0.03, cedar, HONEY); trim(line(LOW.w + 0.36), 0.03, 0.02);
        panel(inlay, [[-1.12, LOW.spring], ...arch(LOW.w + 0.38, LOW.spring, LOW.spring).slice(1, -1), [1.12, LOW.spring], [1.12, 4.74], [-1.12, 4.74]], [], 0.02, WHITE, 1.2, [x, 0, 0]);
        frame(x - 1.13, LOW.foot, x + 1.13, 4.75, 0.02, 0.026);
        marble.beam(vec(x - 1.05, LOW.foot - 0.05, 0.08), vec(x + 1.05, LOW.foot - 0.05, 0.08), 0.28, 0.1, WHITE);
      }
      // between the windows a blind arch of inlaid marble on two slim columns
      panel(inlay, arch(1.12, 1.3, 2.85), [], 0.03, WHITE, 1.12);
      panel(carved, [[-0.82, 2.85], ...arch(1.12, 2.85, 2.85).slice(1, -1), [0.82, 2.85], [0.82, 4.05], [-0.82, 4.05]], [], 0.08, WHITE, 0.6);
      trim(arch(1.14, 1.3, 2.85), 0.028, 0.09); frame(-0.84, 1.24, 0.84, 4.07, 0.07);
      for (const s of [-1, 1]) turned(marble, vec(s * 0.69, 1.16, 0.12), [[0.1, 0], [0.1, 0.07], [0.062, 0.12], [0.056, 1.5], [0.1, 1.64], [0.11, 1.7]], 12, WHITE);
    }
    if (!door && !niche) { // a row of small niches between slim columns
      const n = 11, each = 0.68, foot = 4.98, up = 5.42, w = 0.5, x = i => (i - (n - 1) / 2) * each, L = n * each / 2, holes = Array.from({ length: n }, (_, i) => arch(w, foot, up, 5).map(([a, b]) => [a + x(i), b]));
      for (let i = 0; i < n; i++) panel(i % 2 ? inlay : lapis, box(x(i) - w / 2 - 0.02, foot - 0.02, x(i) + w / 2 + 0.02, up + 0.42), [], 0.012, WHITE, i % 2 ? 0.72 : [1.1, 0.55]);
      panel(marble, box(-L, foot - 0.12, L, up + 0.5), holes, 0.1, WHITE);
      for (let i = 0; i < n; i++) { trim(arch(w + 0.03, foot, up, 5).map(([a, b]) => [a + x(i), b]), 0.016, 0.1); boss(gold, (a, b, c) => vec(x(i) + a, foot + 0.34 + b, 0.013 + c), 0.13, 8, 0.6, 0.04, GOLD, i % 2 * Math.PI / 8); }
      for (let i = 0; i <= n; i++) turned(marble, vec(x(i) - each / 2, foot - 0.02, 0.13), [[0.05, 0], [0.05, 0.04], [0.03, 0.07], [0.027, 0.36], [0.056, 0.43], [0.06, 0.46]], 8, WHITE);
      for (const y of [foot - 0.12, up + 0.52]) { marble.beam(vec(-L, y, 0.07), vec(L, y, 0.07), 0.16, 0.07, WHITE); gold.beam(vec(-L, y + 0.045, 0.07), vec(L, y + 0.045, 0.07), 0.15, 0.018, GOLD); }
    }
    for (const x of door || niche ? [-2.95, 2.95] : TALL.at) { trim(arch(TALL.w + 0.14, TALL.foot, TALL.spring).map(([a, b]) => [a + x, b]), 0.05, 0.03, cedar, HONEY); trim(arch(TALL.w + 0.3, TALL.foot, TALL.spring).map(([a, b]) => [a + x, b]), 0.02, 0.02); }
    if (door) { // round the door a frame of marble and two tall fields of flowers; above it a balcony of carved cedar on curved brackets
      trim(arch(2.78, 0.05, 2.6), 0.09, 0.02, marble, WHITE); trim(arch(2.98, 0.05, 2.6), 0.026, 0.03);
      for (const s of [-1, 1]) { const x0 = s < 0 ? -3.0 : 1.72, x1 = s < 0 ? -1.72 : 3.0; panel(inlay, box(x0, 1.24, x1, 4.1), [], 0.03, WHITE, 1.28); frame(x0, 1.24, x1, 4.1, 0.03, 0.026); }
      const L = 2.94, Z = 1.24, y = 5.08, top = 7.62;
      cedar.beam(vec(-L - 0.08, y, Z / 2 + 0.02), vec(L + 0.08, y, Z / 2 + 0.02), Z + 0.1, 0.16, HONEY);
      gold.beam(vec(-L - 0.09, y, Z / 2 + 0.03), vec(L + 0.09, y, Z / 2 + 0.03), Z + 0.12, 0.03, GOLD);
      tile.quad(vec(-L, y - 0.085, 0), vec(L, y - 0.085, 0), vec(L, y - 0.085, Z), vec(-L, y - 0.085, Z), [0, 0, 2 * L, Z], WHITE);
      for (const x of [-2.9, -2.32, -1.74, 1.74, 2.32, 2.9]) { cedar.pole([[4.22, 0.05], [4.36, 0.14], [4.55, 0.42], [4.8, 0.86], [4.98, 1.16]].map(([b, c]) => vec(x, b, c)), [0.06, 0.075, 0.07, 0.062, 0.06], 8, WALNUT); gold.pole([[4.3, 0.17], [4.5, 0.44], [4.74, 0.86], [4.92, 1.16]].map(([b, c]) => vec(x, b, c)), 0.012, 5, GOLD); turned(gold, vec(x, 4.12, 0.06), [[0.005, -0.07], [0.05, 0], [0.06, 0.06], [0.03, 0.1]], 8, GOLD); }
      const posts = [-L, -L * 0.6, -L * 0.2, L * 0.2, L * 0.6, L], span = L * 0.4;
      panel(carved, box(-L, y + 0.1, L, y + 0.92), [], 0.05, WHITE, 0.6, [0, 0, Z - 0.03]);
      for (const s of [-1, 1]) { place(wall.clone().multiply(shift(s * L, 0, Z / 2)).multiply(turn(s * Math.PI / 2))); panel(carved, box(-Z / 2, y + 0.1, Z / 2, y + 0.92), [], 0.05, WHITE, 0.6, [0, 0, -0.03]); cedar.beam(vec(-Z / 2, y + 0.96, 0), vec(Z / 2, y + 0.96, 0), 0.12, 0.08, HONEY); cedar.beam(vec(-Z / 2, top + 0.06, 0), vec(Z / 2, top + 0.06, 0), 0.16, 0.12, HONEY); }
      place(wall);
      cedar.beam(vec(-L - 0.05, y + 0.96, Z), vec(L + 0.05, y + 0.96, Z), 0.14, 0.08, HONEY); gold.beam(vec(-L - 0.05, y + 1.005, Z), vec(L + 0.05, y + 1.005, Z), 0.06, 0.016, GOLD);
      for (const [i, x] of posts.entries()) {
        turned(cedar, vec(x, y + 0.08, Z), [[0.075, 0], [0.075, 0.84], [0.085, 0.9], [0.05, 0.98], [0.042, 1.1], [0.04, 1.86], [0.07, 1.98], [0.075, 2.04]], 12, HONEY);
        for (const h of [1.02, 1.84]) bead(vec(x, 0, Z), y + 0.08 + h, 0.045, 0.014);
        if (i < 5) { const m = x + span / 2, w = span - 0.16; panel(carved, [[-span / 2, 6.95], ...arch(w, 6.95, 6.95, 6).slice(1, -1), [span / 2, 6.95], [span / 2, top], [-span / 2, top]].map(([a, b]) => [a + m, b]), [], 0.06, WHITE, 0.5, [0, 0, Z - 0.03]); trim(arch(w, 6.95, 6.95, 6).slice(1, -1).map(([a, b]) => [a + m, b]), 0.016, Z + 0.035); boss(gold, (a, b, c) => vec(m + a, y + 0.51 + b, Z + 0.022 + c), 0.24, 8, 0.7, 0.03, GOLD); boss(marble, (a, b, c) => vec(m + a, y + 0.51 + b, Z + 0.045 + c), 0.15, 8, 0.7, 0.03, AZURE, Math.PI / 8); }
      }
      cedar.beam(vec(-L - 0.1, top + 0.06, Z), vec(L + 0.1, top + 0.06, Z), 0.18, 0.12, HONEY); gold.beam(vec(-L - 0.1, top + 0.06, Z + 0.09), vec(L + 0.1, top + 0.06, Z + 0.09), 0.012, 0.03, GOLD);
      for (let i = 0; i < 15; i++) panel(cedar, arch(0.32, 0, 0.13, 3), [], 0.06, HONEY, 1, [(i - 7) * 0.405, top + 0.12, Z - 0.03]);
    } else if (!niche) for (const x of [-3.42, -1.175, 1.175, 3.42]) { const w = Math.abs(x) > 2 ? 0.3 : 0.4; panel(inlay, box(x - w, 6.2, x + w, 8.28), [], 0.02, WHITE, 1.1); frame(x - w, 6.2, x + w, 8.28, 0.02, 0.02); }
    panel(tile, box(-half, T - 0.52, half, T - 0.06), [], 0.04, WHITE, 0.46);
    for (const y of [T - 0.56, T - 0.05]) gold.beam(vec(-half, y, 0.04), vec(half, y, 0.04), 0.06, 0.04, GOLD);
    // in every corner half a pillar, and a rib across the walk to the ring
    const a = (k + 0.5) / 8 * TAU, c = vec(Math.sin(a) * (I / C8 - 0.13), 0, Math.cos(a) * (I / C8 - 0.13));
    place();
    turned(marble, c, [[0.32, 0], [0.32, 0.5], [0.34, 0.56], [0.24, 0.66], [0.185, 0.8], [0.17, 3.7], [0.2, 3.78], [0.38, 4.12], [0.42, 4.15], [0.42, 4.3], [0.01, 4.3]], 16, WHITE);
    for (const y of [0.62, 0.82, 3.72]) bead(c, y, y < 0.7 ? 0.27 : 0.185, 0.02);
    turned(inlay, vec(c.x, 1.2, c.z), [[0.183, 0], [0.178, 1.9]], 16, WHITE, { tile: 1.12 });
    for (const y of [1.2, 3.1]) bead(c, y, 0.185, 0.016);
    {
      const from = Q / C8 + 0.24, to = I / C8 - 0.3, w = to - from, spring = 4.3, rib = shift(0, 0, 0).multiply(turn(a)).multiply(turn(-Math.PI / 2)).multiply(shift(mix(from, to, 0.5), 0, -0.17));
      place(rib);
      const inner = arch(w, spring, spring).slice(1, -1), outer = arch(w + 0.62, spring, spring).slice(1, -1).map(([x, y]) => [Math.max(-w / 2 - 0.12, Math.min(w / 2 + 0.12, x)), y]);
      panel(marble, [...inner, ...outer.reverse()], [], 0.34, WHITE, 1);
      for (const [z, back] of [[0.345, false], [-0.005, true]]) { place(back ? rib.clone().multiply(shift(0, 0, 0)).multiply(turn(Math.PI)) : rib); voussoirs(marble, 0, w + 0.04, spring, 0.42, [WHITE, ROSE], back ? 0.005 : z); trim(arch(w + 0.02, spring, spring).slice(1, -1), 0.02, back ? 0.01 : z + 0.005); }
    }
  }
  // the ceiling of the walk: stars of joined wood between gilded beams, and in the middle of every bay a painted cup
  for (let k = 0; k < 8; k++) {
    place(turn(k / 8 * TAU));
    const z = (Q + I) / 2 + 0.12, r = 0.94, a0 = Q - 0.1, a1 = I + 0.05, s = new THREE.Shape([[-a0 * T8, a0], [a0 * T8, a0], [a1 * T8, a1], [-a1 * T8, a1]].map(p => new THREE.Vector2(...p)));
    s.holes.push(new THREE.Path(Array.from({ length: 28 }, (_, i) => new THREE.Vector2(Math.sin(i / 28 * TAU) * r, z + Math.cos(i / 28 * TAU) * r))));
    tile.add(new THREE.ShapeGeometry(s), new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(0, T, 0), WHITE, 1.05);
    const [e, top] = net(0, z, r, T - 0.01, 0.66, 12, 9, 28, 1.42);
    for (const [q, y, t] of [[r + 0.02, T - 0.02, 0.05], [r + 0.13, T - 0.01, 0.018], [e, top, 0.02]]) gold.pole(Array.from({ length: 28 }, (_, i) => vec(Math.sin(i / 28 * TAU) * q, y, z + Math.cos(i / 28 * TAU) * q)), t, 6, GOLD, { closed: true });
    boss(gold, (x, y, h) => vec(x, top - h, z + y), e, 8, 0.6, 0.05, GOLD);
    for (const x of [-1.42, 1.42]) { cedar.beam(vec(x, T - 0.07, Q + 0.2), vec(x, T - 0.08, I), 0.18, 0.15, HONEY); gold.beam(vec(x, T - 0.15, Q + 0.2), vec(x, T - 0.16, I), 0.06, 0.02, GOLD); }
  }

  // -- the great pillars
  const LEAN = 0.33, SPRING = 4.3;
  const palm = (c, y0, r0, tall, reach, n, off, wide) => { for (let k = 0; k < n; k++) { // gilded leaves that rise and bend over
    const a = (k + off) / n * TAU, out = vec(Math.sin(a), 0, Math.cos(a)), side = vec(out.z, 0, -out.x);
    gold.sheet((u, v) => { const t = 1 - v, w = wide * Math.sin(Math.PI * Math.min(1, 0.16 + t * 0.84)) ** 0.6 * (u - 0.5) * 2, bend = reach * t ** 2.6, fold = 0.018 * (1 - Math.abs(2 * u - 1)) - 0.5 * w * w / r0; return c.clone().addScaledVector(out, r0 + 0.012 + bend + fold + 0.05 * t * tall).addScaledVector(side, w).add(vec(0, y0 + tall * (t - 0.24 * t ** 4.5), 0)); }, 4, 8, GOLD, { trim: (u, v) => (u > 0.4 && u < 0.6 ? [1.2, 0.9, 0.45] : v > 0.8 ? [0.55, 0.36, 0.14] : GOLD) });
  } };
  for (let k = 0; k < 8; k++) {
    const a = (k + 0.5) / 8 * TAU, c = vec(Math.sin(a) * Q / C8, 0, Math.cos(a) * Q / C8), r = LEAN, E = { from: a + Math.PI / 8 };
    place();
    turned(marble, c, [[0.68, 0], [0.68, 0.1], [0.64, 0.14], [0.62, 0.16], [0.62, 0.6], [0.65, 0.63], [0.66, 0.7], [0.6, 0.75], [0.3, 0.76]], 8, WHITE, E);
    turned(lapis, c, [[0.628, 0.24], [0.628, 0.52]], 8, WHITE, { ...E, tile: 0.52 });
    for (const y of [0.22, 0.54]) turned(gold, vec(c.x, y, c.z), [[0.622, -0.016], [0.645, 0], [0.622, 0.016]], 8, GOLD, E);
    // a cushion of petals, then the shaft: twisted flutes, the four praises, a field of flowers, and a neck of straight flutes
    const wave = (y0, y1, r0, r1, n, twist, deep, rows) => marble.sheet((u, v) => { const y = mix(y1, y0, v), q = u * TAU + twist * (y1 - y), R = mix(r1, r0, v) * (1 - deep * Math.abs(Math.cos(u * n * Math.PI))); return vec(c.x + Math.sin(q) * R, y, c.z + Math.cos(q) * R); }, n * (fine > 0.8 ? 4 : 3), rows, WHITE, { trim: (u, v) => { const s = 0.72 + 0.32 * (1 - Math.abs(Math.cos(u * n * Math.PI))); return [s, s, s]; } });
    marble.sheet((u, v) => { const t = 1 - v, q = u * TAU, R = r + 0.02 + 0.17 * Math.sin(Math.PI * Math.min(1, 0.12 + t * 0.88)) * (0.82 + 0.18 * Math.abs(Math.sin(u * 8 * TAU / 2))); return vec(c.x + Math.sin(q) * R, 0.76 + t * 0.3, c.z + Math.cos(q) * R); }, 48, 7, WHITE);
    bead(c, 0.78, 0.4, 0.028); bead(c, 1.08, r + 0.005, 0.03);
    wave(1.1, 1.86, r + 0.012, r + 0.004, 16, 0.75, 0.075, 7);
    bead(c, 1.88, r, 0.026);
    turned(lapis, c, [[r + 0.012, 1.9], [r + 0.012, 2.4]], 32, WHITE, { tile: 1.0 });
    for (const s of [-1, 1]) for (let i = 0; i < 9; i++) gold.pole(Array.from({ length: 7 }, (_, j) => { const q = a + (i + s * j / 6) / 9 * TAU, R = r + 0.017 + 0.003 * s; return vec(c.x + Math.sin(q) * R, 1.9 + j / 12, c.z + Math.cos(q) * R); }), 0.0085, 4, GOLD); // strapwork
    for (let i = 0; i < 9; i++) { const q = a + (i + 0.5) / 9 * TAU, d = vec(Math.sin(q), 0, Math.cos(q)), e = vec(d.z, 0, -d.x); boss(i % 3 ? gold : marble, (x, y, z) => c.clone().addScaledVector(d, r + 0.014 + z).addScaledVector(e, x).setY(2.15 + y), 0.066, 8, 0.6, 0.02, i % 3 ? GOLD : WHITE); }
    bead(c, 2.42, r, 0.026);
    turned(inlay, c, [[r, 2.44], [r - 0.012, 3.16]], 32, WHITE, { tile: 1.04 });
    bead(c, 3.18, r - 0.012, 0.024);
    wave(3.2, 3.52, r - 0.016, r - 0.02, 18, 0, 0.07, 2);
    bead(c, 3.54, r - 0.02, 0.03);
    // the capital: a bell of marble in two rows of gilded leaves, under a slab with corners cut
    turned(marble, c, [[r - 0.03, 3.54], [r, 3.7], [r + 0.05, 3.86], [r + 0.16, 4.0], [r + 0.3, 4.08]], 28, WHITE);
    palm(c, 3.56, r - 0.01, 0.34, 0.13, 10, 0, 0.1); palm(c, 3.68, r + 0.01, 0.42, 0.24, 10, 0.5, 0.11);
    turned(marble, c, [[0.3, 4.06], [0.66, 4.07], [0.72, 4.12], [0.72, 4.24], [0.68, 4.27], [0.68, SPRING], [0.01, SPRING]], 8, WHITE, E);
    turned(gold, vec(c.x, 4.18, c.z), [[0.722, -0.03], [0.745, 0], [0.722, 0.03]], 8, GOLD, E);
    solid(c.x, c.z, 0.56, 4);
  }

  // -- the arches between them, and over them a gallery of small open arches
  const thick = 0.5, near = Q - thick / 2, inner = 2 * near * T8, w = ringSide - 1.44, line = arch(w, SPRING, SPRING, 12), crown = apex(w, SPRING), BAND = [crown + 0.2, T - 0.14];
  const each = 0.74, open = w_ => Array.from({ length: 7 }, (_, i) => arch(w_, BAND[0] + 0.1, BAND[0] + 0.5, 5).map(([a, b]) => [a + (i - 3) * each, b]));
  for (let k = 0; k < 8; k++) {
    const m = turn(k / 8 * TAU), inward = m.clone().multiply(shift(0, 0, near)).multiply(turn(Math.PI));
    place(m.clone().multiply(shift(0, 0, near)));
    panel(marble, [[-ringSide / 2, SPRING], ...line.slice(1, -1), [ringSide / 2, SPRING], [ringSide / 2, T], [-ringSide / 2, T]], open(0.5), thick, WHITE);
    for (const back of [false, true]) {
      const side = back ? ringSide * (Q + thick / 2) / Q : inner;
      place(back ? m.clone().multiply(shift(0, 0, Q + thick / 2)) : inward);
      panel(inlay, [[-side / 2 + 0.1, SPRING + 0.08], ...arch(w + 0.76, SPRING + 0.08, SPRING, 12).slice(1, -1).filter(([, y]) => y > SPRING + 0.08), [side / 2 - 0.1, SPRING + 0.08], [side / 2 - 0.1, BAND[0] - 0.1], [-side / 2 + 0.1, BAND[0] - 0.1]], [], 0.02, WHITE, 1.15);
      voussoirs(marble, 0, w, SPRING, 0.66, [WHITE, ROSE], 0.024, 12);
      trim(line.slice(1, -1), 0.03, 0.02); trim(arch(w + 0.68, SPRING, SPRING, 12).slice(1, -1), 0.026, 0.024);
      panel(back ? tile : lapis, box(-side / 2 + 0.02, BAND[0], side / 2 - 0.02, BAND[1]), open(0.56), 0.03, WHITE, back ? 0.6 : [1.96, 0.98]);
      for (const line_ of open(0.54)) trim(line_, 0.02, 0.03);
      for (const y of BAND) { marble.beam(vec(-side / 2, y, 0.05), vec(side / 2, y, 0.05), 0.14, 0.08, WHITE); gold.beam(vec(-side / 2, y + 0.05, 0.05), vec(side / 2, y + 0.05, 0.05), 0.13, 0.02, GOLD); }
      if (!back) for (let i = 0; i <= 7; i++) { // pairs of slim columns between them
        const x = (i - 3.5) * each; for (const d of i % 7 ? [-0.05, 0.05] : [i ? -0.05 : 0.05]) turned(marble, vec(x + d, BAND[0] + 0.04, 0.08), [[0.045, 0], [0.045, 0.05], [0.027, 0.08], [0.024, 0.4], [0.044, 0.46], [0.05, 0.5]], 8, WHITE);
        if (i % 7) boss(gold, (a, b, c) => vec(x + a, BAND[0] + 0.76 + b, 0.03 + c), 0.1, 8, 0.6, 0.03, GOLD);
      }
    }
    place(turn((k + 0.5) / 8 * TAU).multiply(shift(0, 0, near / C8 - 0.27)).multiply(turn(Math.PI))); // in the corner, above the pillar, a shield
    shield(0, 6.32, 0.03, 0.56);
  }

  // -- from eight sides to a circle, the drum with its windows, and the dome
  place();
  const eight = q => near / Math.cos(((q % (TAU / 8)) + TAU / 8 + Math.PI / 8) % (TAU / 8) - Math.PI / 8);
  vault.sheet((u, v) => { const q = -u * TAU, R = mix(D + 0.02, eight(-q), v ** 1.4); return vec(Math.sin(q) * R, mix(H + 0.12, T, v), Math.cos(q) * R); }, 96, 4, WHITE, { uv: [40 / 0.6 * 0.6, 0.6] });
  muqarnas(yard, vec(0, H - 0.02, 0), h => D + 0.34 - 0.62 * h, 0.62, 2, fine > 0.8 ? 48 : 36, 0, TAU, [[marble, [0.98, 0.86, 0.66]], [marble, WHITE]]);
  marble.lathe([[D, H], [D, H + UP]], round, WHITE, { inside: true });
  tile.lathe([[D - 0.03, H + 0.62], [D - 0.03, H + 1.02]], round, WHITE, { tile: 0.42, inside: true });
  for (const y of [0.6, 1.04, UP - 0.32, UP]) gold.pole(ring(D - 0.03, H + y, 56), y === UP ? 0.06 : 0.03, 6, GOLD, { closed: true });
  lapis.lathe([[D - 0.02, H + UP - 0.3], [D - 0.02, H + UP - 0.03]], round, WHITE, { tile: 0.6, inside: true });
  // The net of lozenges: as many round the crown as round the foot, so each is smaller than the one below it.
  const TOP = 5.5, end = 1.22, [R, crownY] = net(0, 0, D - 0.02, H + UP, TOP, 28, fine > 0.8 ? 30 : 22, round, end);
  { // the crown: a great star of marble and gold on lapis, with leaves of glass between its points
    const y = crownY, down = (r0, h) => (a, b, c) => vec(a, y + h - c, b), rim = q => ring(q, y, 56);
    gold.pole(rim(R), 0.07, 8, GOLD, { closed: true });
    lapis.lathe([[R, y + 0.01], [0.9, y + 0.16], [0.01, y + 0.17]], 48, WHITE, { inside: true, tile: 1.4 });
    boss(gold, down(0, 0.09), R * 0.97, 16, 0.74, 0.1, GOLD); boss(marble, down(0, 0.03), R * 0.8, 16, 0.7, 0.12, WHITE, Math.PI / 16);
    boss(marble, down(0, -0.05), R * 0.58, 16, 0.7, 0.12, AZURE); boss(gold, down(0, -0.13), R * 0.4, 8, 0.6, 0.12, GOLD, Math.PI / 8); boss(marble, down(0, -0.21), R * 0.22, 8, 0.62, 0.1, WHITE);
  }

  // -- the great ring of lamps
  for (const [r, y, many] of [[2.5, 5.35, 18], [1.65, 6.1, 12], [0.85, 6.75, 6]]) { // hoops one above the other, held apart by pins, with the lamps between them
    for (const [up, thick_] of [[0.13, 0.015], [-0.13, 0.02]]) gold.pole(ring(r, y + up, many * 4), thick_, 6, GOLD, { closed: true });
    ring(r, y, many * 4).forEach((p, k) => { if (k % 4) gold.pole([p.clone().setY(y - 0.13), p.clone().setY(y + 0.13)], 0.009, 4, GOLD); });
    ring(r + 0.02, y - 0.02, many).forEach(p => lamp(p, 0.115));
    for (const p of ring(r, y, 6)) { gold.pole([p, vec(p.x * 0.42, y + 1.05, p.z * 0.42), vec(0, 8.4, 0)], 0.009, 4, GOLD); }
  }
  gold.pole([vec(0, 8.4, 0), vec(0, crownY - 0.2, 0)], 0.018, 5, GOLD);
  turned(gold, vec(0, 8.4, 0), [[0.01, -0.2], [0.09, -0.1], [0.12, 0], [0.09, 0.1], [0.02, 0.2]], 14, GOLD);
  for (const p of ring(2.9, 3.0, 6)) shine(p.x, p.y, p.z, 0.85);
  for (const p of ring(4.9, 2.4, 8)) shine(p.x, p.y, p.z, 0.5);
  for (const p of ring(4.4, H + 1.7, 5)) shine(p.x, p.y, p.z, 0.9);
  for (let k = 0; k < 8; k++) if (k !== 4) { // a lamp of glass hangs in every bay of the walk
    place(turn(k / 8 * TAU));
    const z = k ? (Q + I) / 2 + 0.12 : Q + 0.68; // before the balcony, not through it
    lamp(vec(0, 3.7, z), 0.2);
    for (let i = 0; i < 3; i++) { const q = i / 3 * TAU; gold.pole([vec(Math.sin(q) * 0.12, 3.9, z + Math.cos(q) * 0.12), vec(0, 4.5, z)], 0.007, 4, GOLD); }
    gold.pole([vec(0, 4.5, z), vec(0, T - 0.1, z)], 0.008, 4, GOLD);
    yard.haloAt(vec(0, 3.7, z));
    shine(0, 3.4, z, 0.95, turn(k / 8 * TAU));
  }

  // -- the niche that shows which way to pray
  {
    const inward = turn(Math.PI).multiply(shift(0, 0, I)).multiply(turn(Math.PI)), W = 2.2, sp = 2.95, hood = apex(W, sp), X = 1.58, band = 0.94, top = hood + 0.34;
    place(inward);
    panel(inlay, [[-X, 0.05], ...arch(W, 0.05, sp), [X, 0.05], [X, top], [-X, top]], [], 0.12, WHITE, 1.15);
    voussoirs(marble, 0, W + 0.02, sp, 0.5, [WHITE, ROSE], 0.126, 10);
    trim(arch(W, 0.05, sp), 0.045, 0.13); trim(arch(W + 0.52, sp, sp, 10).slice(1, -1), 0.022, 0.128);
    // a broad border of crossing bands goes round it
    const out = X + 0.06 + band, high = top + 0.06 + band;
    panel(lapis, [[-out, 0.95], [-X - 0.06, 0.95], [-X - 0.06, top + 0.06], [X + 0.06, top + 0.06], [X + 0.06, 0.95], [out, 0.95], [out, high], [-out, high]], [], 0.14, WHITE, [1.4, 0.7]);
    for (const [q, h] of [[X + 0.03, top + 0.03], [out + 0.02, high + 0.02]]) trim([[-q, 0.95], [-q, h], [q, h], [q, 0.95]], 0.034, 0.14);
    trim([[-out + 0.07, 1.02], [-out + 0.07, high - 0.07], [out - 0.07, high - 0.07], [out - 0.07, 1.02], [X + 0.13, 1.02], [X + 0.13, top + 0.13], [-X - 0.13, top + 0.13], [-X - 0.13, 1.02]], 0.01, 0.142, gold, GOLD, true);
    for (const s of [-1, 1]) { panel(marble, box(s < 0 ? -out : X + 0.06, 0.05, s < 0 ? -X - 0.06 : out, 0.93), [], 0.16, WHITE); frame(s < 0 ? -out + 0.08 : X + 0.14, 0.16, s < 0 ? -X - 0.14 : out - 0.08, 0.82, 0.16, 0.016); }
    const q = X + 0.06 + band / 2, z0 = 0.142, foot = 1.1, long = high - band - foot;
    for (const s of [-1, 1]) {
      braid(long, band - 0.24, (u, v, z) => vec(s * q + v, foot + u, z0 + z));
      boss(gold, (a, b, c) => vec(s * q + a, high - band / 2 + b, z0 + c), band * 0.4, 8, 0.77, 0.04, GOLD); boss(marble, (a, b, c) => vec(s * q + a, high - band / 2 + b, z0 + 0.02 + c), band * 0.29, 8, 0.77, 0.05, WHITE, Math.PI / 8); boss(marble, (a, b, c) => vec(s * q + a, high - band / 2 + b, z0 + 0.055 + c), band * 0.15, 8, 0.7, 0.04, AZURE);
    }
    braid(2 * X + 0.1, band - 0.24, (u, v, z) => vec(u - X - 0.05, high - band / 2 + v, z0 + z));
    // the hollow: a floor of carpet, inlaid marble, and a honeycomb that closes above it
    rug.lathe([[1.12, 0.04], [0.01, 0.041]], 20, [0.6, 0.55, 0.55], { from: Math.PI / 2, sweep: Math.PI });
    lapis.lathe([[1.115, 0], [1.115, 1.0]], 20, WHITE, { inside: true, from: Math.PI / 2, sweep: Math.PI, tile: 0.7 });
    inlay.lathe([[1.11, 1.0], [1.11, sp]], 20, WHITE, { inside: true, from: Math.PI / 2, sweep: Math.PI, tile: 1.16 });
    stone.lathe([[1.36, 0], [1.36, sp + 1.3], [0.6, sp + 1.9], [0.01, sp + 2.0]], 14, PLASTER, { from: Math.PI / 2, sweep: Math.PI });
    for (const y of [0.98, sp - 0.02]) gold.pole(Array.from({ length: 21 }, (_, i) => { const b = Math.PI / 2 + i / 20 * Math.PI; return vec(Math.sin(b) * 1.1, y, Math.cos(b) * 1.1); }), 0.026, 6, GOLD);
    muqarnas(yard, vec(0, sp, -0.02), within(W + 0.02), hood - sp - 0.02, 6, 9, Math.PI / 2, Math.PI, [[marble, WHITE], [marble, [0.98, 0.86, 0.66]], [marble, [0.36, 0.6, 0.72]]]);
    for (const s of [-1, 1]) { const c_ = vec(s * 1.34, 0, 0.26); turned(marble, c_, [[0.17, 0], [0.17, 0.3], [0.12, 0.38], [0.09, 0.46], [0.082, 2.4], [0.1, 2.46], [0.19, 2.7], [0.2, 2.78]], 16, WHITE); turned(inlay, c_, [[0.092, 0.8], [0.087, 2.1]], 16, WHITE, { tile: 0.58 }); for (const y of [0.44, 0.8, 2.1, 2.42]) bead(c_, y, 0.09, 0.016); }
    lamp(vec(0, 2.62, -0.35), 0.17); for (let i = 0; i < 3; i++) { const b = i / 3 * TAU; gold.pole([vec(Math.sin(b) * 0.1, 2.78, -0.35 + Math.cos(b) * 0.1), vec(0, 3.7, -0.35)], 0.006, 4, GOLD); }
    yard.haloAt(vec(0, 2.62, -0.3));
    shine(0, 2.4, 1.5, 1.5, inward);
    // "In the name of God" above it, and a blind arch of flowers on either side
    const y = (high + T - 0.56) / 2, [wide, lo, hi] = room('name'), en = 1.02 / (hi - lo), L = 2.15;
    panel(lapis, box(-L, y - 0.68, L, y + 0.68), [], 0.05, WHITE, [2.72, 1.36]);
    frame(-L, y - 0.68, L, y + 0.68, 0.05, 0.045); frame(-L + 0.1, y - 0.58, L - 0.1, y + 0.58, 0.052, 0.013);
    inscribe(gold, 'name', { em: en, at: (x, v, z) => vec(x, y + v, z + 0.052), deep: 0.045, colour: LEAF });
    void wide;
    for (const x of [-3.24, 3.24]) {
      const line_ = w => arch(w, 1.3, 4.1, 7).map(([a, b]) => [a + x, b]);
      panel(inlay, line_(0.92), [], 0.03, WHITE, 1.12); trim(line_(0.96), 0.045, 0.03, marble, WHITE); trim(line_(1.08), 0.022, 0.03); shield(x, 5.42, 0.03, 0.3);
    }
  }
  { // the pulpit, right of the niche: steps between sides of star-carved wood, a gate in front and a little dome over the top
    const x = 4.32, z0 = -4.35, n = 11, deep = 0.31, up = 0.2, wide = 0.98, h = wide / 2, z1 = z0 - n * deep, last = z1 - 0.72, seat = n * up;
    place(turn(-Math.PI / 2 * 0).multiply(shift(x, 0, 0)));
    for (let i = 0; i < n; i++) { timber.beam(vec(-h, (i + 0.5) * up, z0 - (i + 0.5) * deep), vec(h, (i + 0.5) * up, z0 - (i + 0.5) * deep), deep + 0.02, up * 1.0, WOOD); rug.quad(vec(-0.3, (i + 1) * up + 0.006, z0 - i * deep), vec(0.3, (i + 1) * up + 0.006, z0 - i * deep), vec(0.3, (i + 1) * up + 0.006, z0 - (i + 1) * deep), vec(-0.3, (i + 1) * up + 0.006, z0 - (i + 1) * deep), [0.3, 0.4, 0.7, 0.55], WHITE); }
    timber.beam(vec(-h, seat - 0.05, (z1 + last) / 2), vec(h, seat - 0.05, (z1 + last) / 2), 0.74, 0.1, WOOD);
    for (const s of [-1, 1]) {
      const side = shift(x + s * (h + 0.05), 0, 0).multiply(turn(s * Math.PI / 2)), f = z => -s * z; // its x runs along the steps
      place(side);
      const T_ = [[f(z0 + 0.05), 0.02], [f(last), 0.02], [f(last), seat], [f(z1), seat], [f(z0 + 0.05), 0.12]], line_ = s > 0 ? T_ : T_.slice().reverse();
      panel(tile, line_, [], 0.05, WHITE, 0.62, [0, 0, -0.02]);
      trim([[f(z0 + 0.05), 0.12], [f(z1), seat], [f(last), seat]], 0.045, 0.02, cedar, HONEY); trim([[f(z0 + 0.05), 0.06], [f(last), 0.06]], 0.05, 0.02, cedar, WALNUT);
      const rail = [[f(z0 + 0.05), 0.92], [f(z1), seat + 0.8], [f(last), seat + 0.8]];
      const pierced = [[f(z0 + 0.05), 0.2], [f(z1), seat + 0.06], [f(z1), seat + 0.76], [f(z0 + 0.05), 0.88]];
      panel(carved, s > 0 ? pierced : pierced.slice().reverse(), [], 0.035, WHITE, 0.5, [0, 0, -0.01]);
      trim(rail, 0.045, 0.01, cedar, HONEY); trim(rail.map(([a, b]) => [a, b + 0.05]), 0.014, 0.01);
      place(shift(x, 0, 0));
      for (const z of [z0 + 0.05, z1 - 0.02, last]) turned(cedar, vec(s * (h + 0.05), 0, z), z === z0 + 0.05 ? [[0.075, 0], [0.075, 0.9], [0.05, 0.98], [0.045, 2.0], [0.08, 2.1], [0.085, 2.16]] : [[0.06, seat - 0.1], [0.06, seat + 0.8], [0.045, seat + 0.9], [0.04, seat + 1.85], [0.075, seat + 1.95], [0.08, seat + 2.02]], 12, HONEY);
      for (const [z, y] of [[z0 + 0.05, 1.98], [z1 - 0.02, seat + 1.83], [last, seat + 1.83]]) bead(vec(s * (h + 0.05), 0, z), y, 0.05, 0.014);
    }
    place(shift(x, 0, z0 + 0.05 - 0.06)); // the gate
    panel(carved, [[-h - 0.1, 2.16], ...arch(wide - 0.08, 2.1, 1.62).filter(([, y]) => y > 2.0).map(([a, b]) => [a, Math.max(b, 2.16)]).slice(0, 0), [h + 0.1, 2.16], [h + 0.1, 2.72], [-h - 0.1, 2.72]], [], 0.12, WHITE, 0.6);
    panel(lapis, box(-h + 0.03, 2.27, h - 0.03, 2.61), [], 0.02, WHITE, [0.7, 0.35], [0, 0, 0.12]); trim(box(-h + 0.03, 2.27, h - 0.03, 2.61), 0.014, 0.14, gold, GOLD, true);
    for (const x_ of [-0.3, 0, 0.3]) boss(x_ ? gold : marble, (a, b, c) => vec(x_ + a, 2.44 + b, 0.141 + c), 0.12, 8, 0.65, 0.03, x_ ? GOLD : WHITE);
    cedar.beam(vec(-h - 0.16, 2.76, 0.06), vec(h + 0.16, 2.76, 0.06), 0.26, 0.08, HONEY);
    for (let i = 0; i < 5; i++) panel(cedar, arch(0.2, 0, 0.1, 3), [], 0.05, HONEY, 1, [(i - 2) * 0.22, 2.8, 0.035]);
    place(shift(x, 0, 0));
    const roof = seat + 2.02, mid = (z1 + last) / 2 - 0.01, half = 0.36; // the roof over the seat
    for (const s of [-1, 1]) { cedar.beam(vec(s * (h + 0.05), roof + 0.03, z1 + 0.04), vec(s * (h + 0.05), roof + 0.03, last - 0.06), 0.14, 0.1, HONEY); cedar.beam(vec(-h - 0.11, roof + 0.03, mid + s * half), vec(h + 0.11, roof + 0.03, mid + s * half), 0.14, 0.1, HONEY); }
    turned(carved, vec(0, roof + 0.08, mid), [[0.56, 0], [0.56, 0.26], [0.6, 0.28], [0.44, 0.34], [0.01, 0.35]], 8, WHITE, { from: Math.PI / 8, tile: 0.4 });
    turned(cedar, vec(0, roof + 0.05, mid), [[0.01, 0.02], [0.5, 0.02]], 8, WALNUT, { from: Math.PI / 8, inside: true });
    dome(yard, vec(0, roof + 0.4, mid), 0.4, 10, 24, 12, TURQUOISE);
    place();
    for (let z = z0; z > last - 0.1; z -= 0.45) solid(x, z, 0.55, 3);
  }
  for (const k of [2, 6]) { // low shelves of books under the windows
    const m = turn(k / 8 * TAU), z = I - 0.24;
    place(m);
    for (const y of [0.06, 0.5, 0.94]) timber.beam(vec(-2.5, y, z), vec(2.5, y, z), 0.36, 0.05, WOOD);
    for (const x of [-2.5, -1.25, 0, 1.25, 2.5]) timber.beam(vec(x, 0, z), vec(x, 0.96, z), 0.36, 0.05, WOOD);
    const covers = [[0.05, 0.2, 0.13], [0.3, 0.05, 0.06], [0.05, 0.1, 0.28], [0.32, 0.18, 0.06]];
    for (const y of [0.09, 0.53]) for (let x = -2.42; x < 2.45; x += 0.085) if (Math.abs(x / 1.25 - Math.round(x / 1.25)) > 0.055 && yard.rnd() < 0.86) {
      const h = 0.26 + yard.rnd() * 0.07, c = covers[Math.floor(yard.rnd() * 4)];
      stone.beam(vec(x, y, z - 0.04), vec(x, y + h, z - 0.04), 0.23, 0.065, c);
      gold.beam(vec(x, y + h * 0.75, z - 0.157), vec(x, y + h * 0.75 + 0.02, z - 0.157), 0.004, 0.05, GOLD);
    }
    for (let x = -2.4; x < 2.6; x += 0.6) solid(x, z - 0.1, 0.3, 1.2, m);
  }
  READERS.forEach(([x, z, a]) => { // an open book on a folding stand before each reader
    place(shift(x, 0, z).multiply(turn(a)));
    const near_ = 0.56, far = 0.86, y = 0.36, up = 0.13;
    for (const s of [-1, 1]) timber.plank(vec(s * 0.2, y + 0.075, near_), vec(s * 0.2 - 0.02, y + 0.055, near_), vec(s * 0.2 - 0.02, y + 0.055 + up, far), vec(s * 0.2, y + 0.075 + up, far), 0.02, WOOD);
    for (const s of [-1, 1]) timber.beam(vec(s * 0.21, y + 0.13, (near_ + far) / 2), vec(-s * 0.17, 0.05, (near_ + far) / 2), 0.26, 0.022, WOOD);
    const p = (q, lift, v) => vec(q, y + 0.03 + lift + up * v, mix(near_, far, v));
    for (const s of [-1, 1]) { // the reader's right hand is towards -x, and the book begins there
      const [l, r] = s < 0 ? [0, -0.185] : [0.185, 0], h = q => Math.abs(q) * 0.24;
      ink.quad(p(l, h(l), 0), p(r, h(r), 0), p(r, h(r), 1), p(l, h(l), 1), words(s < 0 ? 'first' : 'last'), WHITE);
      stone.plank(p(l * 1.04, h(l) - 0.008, -0.02), p(r * 1.04, h(r) - 0.008, -0.02), p(r * 1.04, h(r) - 0.008, 1.02), p(l * 1.04, h(l) - 0.008, 1.02), 0.022, [0.04, 0.2, 0.12]);
    }
    const c = vec(0, 0, 0.7).applyMatrix4(turn(a)).add(vec(x, 0, z));
    solid(c.x, c.z, 0.24, 0.7);
  });
  place();
  { // the rack by the door, where shoes are left: everyone's slippers, and room for a guest's
    const { from, to, z, high } = SHOES;
    for (const x of [from, to]) for (const s of [-0.13, 0.13]) timber.beam(vec(x, 0, z + s), vec(x, high + 0.16, z + s), 0.045, 0.04, WOOD);
    for (const x of [from, to]) timber.beam(vec(x, high + 0.16, z - 0.16), vec(x, high + 0.16, z + 0.16), 0.05, 0.035, WOOD);
    for (const y of [0.13, high - 0.012]) for (const s of [-0.12, -0.04, 0.04, 0.12]) timber.beam(vec(from, y, z + s), vec(to, y, z + s), 0.055, 0.022, WOOD);
    /** A soft slipper, open at the heel, its toe a little turned up. */
    const slipper = (x, y, yaw, colour, inner) => {
      place(shift(x, y, z - 0.1).multiply(turn(yaw)));
      stone.sheet((u, v) => {
        const t = v < 0.42 ? v / 0.42 * 0.46 : 0.46 + (v - 0.42) / 0.58 * 0.54, a = u * TAU, wide = 0.046 * Math.sqrt(Math.max(0, 1 - Math.abs(2 * t - 1) ** 3.4)) * (0.8 + 0.2 * smooth(0.2, 0.7, t)), up = Math.max(0, Math.sin(a));
        const high_ = v < 0.421 ? 0.014 : 0.016 + 0.046 * Math.sqrt(Math.max(0, 1 - ((t - 0.46) / 0.55) ** 2));
        return vec(-Math.cos(a) * wide, 0.002 + (up ** 0.7) * high_ + 0.022 * Math.max(0, t - 0.8) ** 1.3 * 5, t * 0.26);
      }, 14, 19, colour, { trim: (u, v) => u < 0.5 && u > 0.04 && v < 0.43 ? inner : colour });
    };
    const pairs = [[-2.32, 0.145, [0.3, 0.16, 0.07]], [-1.98, 0.145, [0.42, 0.33, 0.2]], [-1.65, 0.145, [0.12, 0.17, 0.2]], [-2.3, high, [0.34, 0.07, 0.06]], [-1.97, high, [0.22, 0.13, 0.07]]];
    pairs.forEach(([x, y, c], i) => { for (const s of [-1, 1]) slipper(x + s * 0.054, y, s * 0.05 + (i % 3 - 1) * 0.08, c, [0.5, 0.4, 0.27]); });
    place();
  }
  for (const s of [-1, 1]) for (const [q, i] of [[-0.9, 0], [-0.1, 1], [0.7, 2]]) { // cushions along the walls
    const a = s * TAU * 3 / 8, m = turn(a), p = vec(q, 0.03, I - 0.42).applyMatrix4(m);
    turned(stone, p, [[0.02, 0], [0.26, 0.02], [0.29, 0.07], [0.26, 0.13], [0.02, 0.15]], 16, [[0.3, 0.06, 0.08], [0.05, 0.16, 0.24], [0.42, 0.26, 0.09]][i]);
  }
}
