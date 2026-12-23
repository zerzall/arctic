// Coffee shops: a counter with a brass machine under a striped awning, shelves of cups, and tables to sit at.
// They stand on the decks of Highbough and in the cave town alike.
import * as THREE from 'three';
import { vec } from './kit.js';
import { addSolid } from './world.js';
import { addBox } from './hollows.js';
import { shopSign, write } from './signs.js';
import { GLAZED, POWDER, RIBBED, ware } from './ware.js';

const TAU = Math.PI * 2, OAK = [1.15, 0.85, 0.58], PALE = [1.7, 1.36, 0.96], DARK = [0.5, 0.37, 0.27], POST = [0.9, 0.7, 0.52];
const CREAM = [0.95, 0.86, 0.68], CUP = [0.92, 0.88, 0.78], CLAY = [0.5, 0.2, 0.1], BRASS = [0.72, 0.46, 0.18], COPPER = [0.6, 0.27, 0.13], COFFEE = [0.05, 0.022, 0.01], SACK = [0.62, 0.48, 0.3];
const dim = (c, k) => [c[0] * k, c[1] * k, c[2] * k];

/** A shape turned on a lathe, standing at `at`. */
export function turn(kit, at, profile, sides, colour, how) {
  const keep = kit.at.clone();
  kit.at.multiply(new THREE.Matrix4().makeTranslation(at.x, at.y, at.z));
  kit.lathe(profile, sides, colour, how);
  kit.at.copy(keep);
}
/** Where those who serve and those who sit are to be: [name] = { x, y, z, yaw }. */
export const posts = {};
const metalOf = yard => yard.brass || yard.gold;

export function cup(yard, at, size = 1, colour = CUP, full = true) {
  const s = 0.045 * size, n = yard.fine < 1 ? 16 : 26;
  turn(yard.stone, at, [[s * 1.1, 0.0015], [s * 1.72, 0.008], [s * 1.95, 0.0145], [s * 1.88, 0.0165], [s * 1.6, 0.0125], [s * 0.6, 0.0115]], n, dim(colour, 0.9)); // its saucer
  turn(yard.stone, at, [[s * 0.55, 0.012], [s * 0.95, 0.03 * size], [s * 1.08, 0.075 * size], [s * 1.03, 0.0775 * size], [s * 0.96, 0.073 * size]], n, colour);
  turn(yard.stone, at, [[s * 1.0, 0.066 * size], [0.002, 0.066 * size]], n - 2, full ? COFFEE : dim(colour, 0.7));
  { // its handle: an ear bent round, both ends sunk in the side
    const steps = yard.fine < 1 ? 6 : 10;
    yard.stone.pole(Array.from({ length: steps }, (_, i) => { const b = -1.75 + i / (steps - 1) * 3.5; return vec(at.x + s * (0.98 + 0.56 * Math.cos(b) + (b < 0 ? -0.1 : 0.04)), at.y + (0.049 + 0.021 * Math.sin(b)) * size, at.z); }), Array.from({ length: steps }, (_, i) => (0.0052 + 0.0016 * Math.abs(i / (steps - 1) * 2 - 1)) * size), 7, colour);
  }
}

/** The brass machine: two domes, an eagle's perch of pipes, taps and levers. */
export function machine(yard, at) {
  const m = metalOf(yard), p = (x, y, z) => at.clone().add(vec(x, y, z));
  m.beam(p(-0.34, 0.06, 0), p(0.34, 0.06, 0), 0.34, 0.11, dim(BRASS, 0.7));
  for (const [x, s, c] of [[-0.17, 1, COPPER], [0.18, 0.84, BRASS]]) {
    turn(m, p(x, 0.11, -0.03), [[0.15, 0], [0.16, 0.02], [0.15, 0.05], [0.15, 0.3], [0.162, 0.31], [0.162, 0.335], [0.145, 0.36], [0.115, 0.42], [0.06, 0.465], [0.018, 0.48], [0.014, 0.54], [0.036, 0.56], [0.03, 0.595], [0.002, 0.61]].map(([r, h]) => [r * s, h * s]), 22, c);
    for (const h of [0.08, 0.25]) turn(m, p(x, 0.11 + h * s, -0.03), [[0.153 * s, -0.008], [0.162 * s, 0], [0.153 * s, 0.008]], 22, dim(BRASS, 1.15));
  }
  for (const x of [-0.24, -0.1, 0.12, 0.25]) { // taps over the cups
    m.pole([p(x, 0.3, 0.1), p(x, 0.31, 0.19), p(x, 0.25, 0.2)], 0.016, 7, BRASS);
    m.pole([p(x, 0.33, 0.16), p(x + 0.012, 0.44, 0.21)], [0.008, 0.012], 6, dim(BRASS, 0.8));
    turn(yard.timber, p(x + 0.014, 0.44, 0.213), [[0.013, 0], [0.018, 0.03], [0.012, 0.055], [0.001, 0.06]], 7, DARK);
  }
  m.pole([p(-0.17, 0.62, -0.03), p(-0.1, 0.72, -0.05), p(0.1, 0.72, -0.05), p(0.18, 0.6, -0.03)], 0.014, 7, COPPER);
  turn(yard.stone, p(0.02, 0.4, 0.115), [[0.045, 0], [0.045, 0.01], [0.002, 0.012]], 14, CUP);
}

/**
 * The shop itself, facing +z with its counter at the middle. yard needs timber, cloth, stone, a metal kit, lantern() and prop().
 * angle: which way +z looks, as an angle about the upright.
 */
export function cafe(yard, { name, stripe = [0.62, 0.2, 0.09], wide = 2.9, angle = 0, menu = ['Black root', 'Honey & cream', 'Ember spice', 'Cloud milk'], roof = true, y0 = 0 } = {}) {
  const { timber, cloth, stone } = yard, metal = metalOf(yard), rnd = yard.rnd, w = wide / 2, tone = c => yard.tone(c, 0.25);
  const world = p => timber.world(p), box = (x, z, along, across, low, high) => { const c = world(vec(x, 0, z)); addBox(c.x, c.z, along, across, -angle, c.y + low, c.y + high); };
  // The counter: panelled boards, a thick top and a foot rail of brass.
  for (let k = 0, n = Math.round(wide / 0.17); k < n; k++) { const x = -w + (k + 0.5) / n * wide; timber.beam(vec(x, 0.04, 0.24), vec(x, 0.98, 0.24), 0.04, wide / n - 0.008, tone(k % 6 === 0 ? PALE : OAK)); }
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) timber.beam(vec(s * w, 0.04, -0.2 + k * 0.2), vec(s * w, 0.98, -0.2 + k * 0.2), 0.19, 0.04, tone(OAK));
  for (const h of [0.1, 0.86]) timber.beam(vec(-w - 0.02, h, 0.27), vec(w + 0.02, h, 0.27), 0.05, 0.09, DARK);
  timber.plank(vec(-w - 0.12, 1.06, 0.38), vec(w + 0.12, 1.06, 0.38), vec(w + 0.12, 1.06, -0.32), vec(-w - 0.12, 1.06, -0.32), 0.075, dim(PALE, 0.86));
  metal.pole([vec(-w, 0.2, 0.42), vec(w, 0.2, 0.42)], 0.022, 7, BRASS);
  for (const x of [-w + 0.1, 0, w - 0.1]) metal.pole([vec(x, 0.2, 0.42), vec(x, 0.2, 0.26)], 0.014, 5, BRASS);
  box(0, 0.02, w + 0.1, 0.32, -0.5, 1.5);
  machine(yard, vec(w * 0.42, 1.06, -0.05));
  for (let k = 0; k < 5; k++) cup(yard, vec(-w * 0.1 + k * 0.13, 1.06, 0.2 + (k % 2) * 0.05), 1, [CUP, [0.2, 0.34, 0.36], CUP, [0.62, 0.24, 0.12], CUP][k], k % 2 === 0);
  for (let k = 0; k < 4; k++) for (let i = 0; i < 4; i++) turn(stone, vec(w * 0.86, 1.06 + i * 0.038, -0.18 + k * 0.105), [[0.022, 0], [0.043, 0.045], [0.048, 0.06], [0.04, 0.055]], 10, k % 2 ? CUP : dim(CLAY, 1.5)); // cups in stacks
  { // cakes under a bell of brass wire
    const c = vec(-w * 0.62, 1.06, 0.05);
    turn(stone, c, [[0.08, 0], [0.03, 0.03], [0.03, 0.09], [0.2, 0.11], [0.21, 0.125], [0.01, 0.12]], 18, CUP);
    for (let k = 0; k < 3; k++) yard.prop('croissant', world(c.clone().add(vec(Math.cos(k * 2.1) * 0.09, 0.125, Math.sin(k * 2.1) * 0.09))), 0.95, k * 2.1 + angle);
    for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; metal.pole(Array.from({ length: 7 }, (_, i) => { const q = i / 6 * TAU / 4; return c.clone().add(vec(Math.cos(a) * Math.cos(q) * 0.2, 0.13 + Math.sin(q) * 0.2, Math.sin(a) * Math.cos(q) * 0.2)); }), 0.004, 4, BRASS); }
    turn(metal, c.clone().add(vec(0, 0.33, 0)), [[0.008, 0], [0.02, 0.025], [0.002, 0.045]], 8, BRASS);
  }
  turn(timber, vec(-w * 0.32, 1.06, -0.12), [[0.075, 0], [0.075, 0.13], [0.085, 0.14], [0.085, 0.155], [0.03, 0.17]], 12, DARK); // the grinder
  turn(metal, vec(-w * 0.32, 1.23, -0.12), [[0.03, 0], [0.09, 0.09], [0.094, 0.1], [0.085, 0.1]], 14, BRASS);
  metal.pole([vec(-w * 0.32, 1.33, -0.12), vec(-w * 0.32, 1.38, -0.12), vec(-w * 0.32 + 0.14, 1.38, -0.12), vec(-w * 0.32 + 0.14, 1.42, -0.12)], 0.009, 5, BRASS);

  // Shelves behind, with everything a coffee shop hoards.
  const back = -1.42;
  for (const x of [-w, 0, w]) timber.beam(vec(x, 0, back), vec(x, 2.15, back), 0.26, 0.07, tone(DARK));
  for (let k = 0; k < 8; k++) timber.beam(vec(-w, 0.14 + k * 0.265, back - 0.13), vec(w, 0.14 + k * 0.265, back - 0.13), 0.03, 0.255, tone(dim(OAK, 0.66)));
  for (const h of [0.55, 1.05, 1.5, 1.95]) timber.plank(vec(-w - 0.03, h, back + 0.17), vec(w + 0.03, h, back + 0.17), vec(w + 0.03, h, back - 0.12), vec(-w - 0.03, h, back - 0.12), 0.035, tone(PALE));
  for (const [h, kinds] of [[1.05, 'jar'], [1.5, 'cups'], [1.95, 'pots'], [0.55, 'jar']]) for (let x = -w + 0.17; x < w - 0.1; x += kinds === 'cups' ? 0.115 : 0.21) {
    if (Math.abs(x) < 0.07) continue;
    const at = vec(x + (rnd() - 0.5) * 0.03, h, back + 0.03 + (rnd() - 0.5) * 0.05);
    if (kinds === 'cups') turn(stone, at, [[0.024, 0], [0.044, 0.05], [0.049, 0.07], [0.04, 0.066]], 9, [CUP, dim(CLAY, 1.6), [0.2, 0.34, 0.36]][Math.floor(rnd() * 3)]);
    else if (kinds === 'jar') { const s = 0.85 + rnd() * 0.4; ware(stone, at, [[0.05, 0], [0.068, 0.03], [0.068, 0.14], [0.045, 0.165], [0.045, 0.18]].map(([r, y]) => [r * s, y * s]), 14, [[0.2, 0.09, 0.04], [0.34, 0.2, 0.08], [0.12, 0.17, 0.12], [0.44, 0.3, 0.16]][Math.floor(rnd() * 4)], s < 1.05 ? GLAZED : RIBBED); turn(timber, at.clone().add(vec(0, 0.18 * s, 0)), [[0.05 * s, 0], [0.05 * s, 0.022], [0.002, 0.024]], 9, PALE); }
    else turn(metal, at, [[0.05, 0], [0.066, 0.05], [0.04, 0.11], [0.03, 0.16], [0.045, 0.18], [0.004, 0.2]], 10, rnd() < 0.5 ? COPPER : BRASS);
  }
  box(0, back, w + 0.05, 0.2, -0.5, 2.2);
  for (const [x, z, s] of [[w + 0.4, -1.1, 1], [w + 0.42, -0.62, 0.9], [w + 0.78, -1.0, 0.85]]) { // sacks of beans, one of them open
    turn(cloth, vec(x, 0, z), [[0.2, 0], [0.26, 0.1], [0.255, 0.36], [0.215, 0.47], [0.24, 0.53], [0.2, 0.5]].map(([r, y]) => [r * s, y * s]), 14, SACK, { tile: 0.4 });
    ware(stone, vec(x, 0.47 * s, z), [[0.215 * s, 0], [0.12 * s, 0.035], [0.003, 0.05]], 16, [0.12, 0.055, 0.025], POWDER);
    const c = world(vec(x, 0, z)); addSolid(c.x, c.z, 0.26 * s, c.y - 0.5, c.y + 0.7);
  }
  // Posts, a striped awning, the name, lanterns, and what there is today.
  if (roof) {
    const posts = [[-w - 0.22, 0.95, 2.35], [w + 0.22, 0.95, 2.35], [-w - 0.14, back - 0.1, 2.85], [w + 0.14, back - 0.1, 2.85]];
    for (const [x, z, h] of posts) { timber.pole([vec(x, 0, z), vec(x, h, z)], [0.065, 0.05], 8, tone(POST)); const c = world(vec(x, 0, z)); addSolid(c.x, c.z, 0.12, c.y - 0.5, c.y + 2.2); }
    for (const [i, j] of [[0, 1], [2, 3], [0, 2], [1, 3]]) timber.pole([posts[i], posts[j]].map(([x, z, h]) => vec(x, h - 0.05, z)), 0.045, 6, POST);
    cloth.sheet((u, v) => vec((u - 0.5) * (wide + 0.75), 2.92 - v * 0.62 - 0.1 * Math.sin(u * Math.PI) * Math.sin(v * Math.PI) - (v > 0.94 ? 0.075 * (1 + Math.cos(u * TAU * 9)) + 0.05 : 0), mix2(back - 0.3, 1.32, Math.min(1, v * 1.06))), 70, 9, stripe, { pattern: u => (Math.floor(u * 14) % 2 ? CREAM : null) });
  }
  const signAt = vec(0, 2.02, 1.0);
  shopSign(yard, signAt, vec(1, 0, 0), name, { high: 0.19, hang: 0.14 });
  for (const s of [-1, 1]) yard.lantern(vec(s * (w - 0.08), 2.28, 0.86), 0.125, 0.12);
  yard.lantern(vec(0, 2.62, -0.6), 0.13, 0.12);
  { // the board with the day's coffees, leaning by the counter
    const x = -w - 0.62, z = 0.62, p = (s, h, o = 0) => vec(x + s, h, z - h * 0.16 + o);
    timber.quad(p(-0.27, 0.1), p(0.27, 0.1), p(0.27, 0.98), p(-0.27, 0.98), [0, 0, 0.5, 0.9], [0.1, 0.1, 0.105]);
    for (const s of [-1, 1]) { timber.beam(p(s * 0.29, 0), p(s * 0.29, 1.03), 0.05, 0.05, PALE); timber.beam(vec(x + s * 0.27, 0, z - 0.5), p(s * 0.27, 1.0), 0.035, 0.035, DARK); }
    for (const h of [0.08, 1.02]) timber.beam(p(-0.29, h), p(0.29, h), 0.05, 0.05, PALE);
    const up = vec(0, 1, -0.16).normalize();
    write('Today', p(0, 0.88, 0.012), vec(1, 0, 0), 0.1, { up, fancy: true, within: timber });
    menu.forEach((text, i) => write(text, p(0, 0.72 - i * 0.145, 0.012), vec(1, 0, 0), 0.078, { up, most: 0.48, fancy: true, within: timber }));
    const c = world(vec(x, 0, z - 0.2)); addSolid(c.x, c.z, 0.28, c.y - 0.5, c.y + 0.95);
  }
  { const c = world(vec(-w * 0.2, 0, -0.62)); posts[name] = { x: c.x, y: c.y, z: c.z, yaw: angle }; }
  yard.smokes?.push([world(vec(w * 0.42, 1.72, 0)), 0.12]);
}
const mix2 = (a, b, t) => a + (b - a) * t;

/** How high such a table is. */
export const TABLE = 0.804;
/** A table with cups on it and stools round it; back come the seats: where in the world, and which way they face. */
export function cafeTable(yard, at, seats, { angle = 0, sweet = true, candle = true, shade } = {}) {
  const { timber } = yard, c = timber.world(at);
  yard.prop('round_wooden_table_01', c, 0.8);
  addSolid(c.x, c.z, 0.55, c.y - 0.5, c.y + 1);
  const top = at.clone().add(vec(0, TABLE, 0));
  if (candle) { turn(yard.stone, top, [[0.052, 0], [0.06, 0.008], [0.062, 0.016], [0.057, 0.017], [0.034, 0.012], [0.026, 0.02], [0.027, 0.046], [0.031, 0.05], [0.024, 0.049]], 20, CLAY); turn(yard.stone, top.clone().add(vec(0, 0.045, 0)), [[0.0185, 0], [0.0175, 0.06], [0.0185, 0.068], [0.015, 0.0715], [0.008, 0.066], [0.001, 0.065]], 14, CREAM, { shade: (y, t) => (y > 0.05 ? 1.15 : 0.95 + 0.07 * Math.sin(t * 5 + y * 40)) }); if (yard.flame) yard.flame(top.clone().add(vec(0, 0.14, 0))); }
  if (sweet) yard.prop('croissant', timber.world(top.clone().add(vec(-0.2, 0, -0.12))), 1, 1.2);
  if (shade) {
    timber.pole([at, at.clone().add(vec(0, 2.7, 0))], [0.05, 0.035], 7, POST);
    yard.cloth.sheet((u, v) => at.clone().add(vec(Math.cos(u * TAU) * v * 1.6, 2.78 - v * v * 0.5 - v * 0.12 - (v > 0.95 ? 0.1 * (1 + Math.cos(u * TAU * 12)) : 0), Math.sin(u * TAU) * v * 1.6)), 72, 6, shade, { pattern: u => (Math.floor(u * 12) % 2 ? CREAM : null) });
  }
  return seats.map(a => {
    const p = at.clone().add(vec(Math.sin(a) * 1.08, 0, Math.cos(a) * 1.08)), s = timber.world(p);
    yard.prop('wooden_stool_01', s, 1, a);
    addSolid(s.x, s.z, 0.2, s.y - 0.5, s.y + 0.95);
    cup(yard, top.clone().add(vec(Math.sin(a) * 0.31, 0, Math.cos(a) * 0.31)), 1, a % 1 > 0.5 ? CUP : [0.62, 0.24, 0.12]);
    return { x: s.x, y: s.y, z: s.z, yaw: Math.atan2(c.x - s.x, c.z - s.z) };
  });
}
