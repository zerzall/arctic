// The Skymother: the great hall inside the greatest tree of the valley, the way that winds up through it, the window over
// the falls, and the bough that reaches out across the river to a nest. Where one can stand is in decks.js; her trunk grows in forest.js.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { addSolid, heightAt, mix, noise, pathAt, random, smooth } from './world.js';
import { byHour, time } from './shading.js';
import { MOTHER } from './hollows.js';
import { crownOf, cutsOf, glowTexture, lamps, limb } from './forest.js';
import { addPool } from './light.js';
import { Kit, vec } from './kit.js';
import { CYAN, GOLD, Nook, VIOLET, hollow, inwardLight, nookMaterials, passage, springWater, wallOf } from './nook.js';
import { crystals, fringe, mushroom, shelf } from './ancients.js';
import { signpost } from './signs.js';

const TAU = Math.PI * 2, WOOD = [1.2, 0.95, 0.7], DARK = [0.62, 0.48, 0.36], PALE = [1.6, 1.3, 0.96], ROPE = [1.6, 1.34, 0.95], ROOT = [1.0, 0.76, 0.54], CORE = [0.62, 0.44, 0.3], AMBER = [1, 0.55, 0.16];
const CLOTHS = [[0.07, 0.3, 0.32], [0.62, 0.2, 0.09], [0.86, 0.5, 0.14], [0.95, 0.86, 0.68], [0.32, 0.14, 0.34]];
const t = MOTHER, W = t.ramp, B = t.bough, L = t.look, foot = t.level, TOP = foot + t.up;
const polar = (a, r, y) => vec(t.x + Math.cos(a) * r, y, t.z + Math.sin(a) * r);
/** On the bough: so far out, so far to the side, so high above its boards. */
const bough = (on, side = 0, h = 0) => { const [x, y, z] = B.at(on, side); return vec(x, y + h, z); };

/** On the balcony: so far out from the middle, so far to the side, so high above its boards. */
const porch = (on, w, h = 0) => vec(t.x + Math.cos(L.a) * on - Math.sin(L.a) * w, foot + L.up + h, t.z + Math.sin(L.a) * on + Math.cos(L.a) * w);
const NEST = (a, r, h = 0) => vec(B.tip.x + Math.cos(a) * r, B.tip.y + h, B.tip.z + Math.sin(a) * r), BENCH = B.a + 0.75;

/** Who is found here. */
export const motherFolk = (() => {
  const who = (spot, to, does, more) => ({ x: spot.x, y: spot.y, z: spot.z, yaw: Math.atan2(to.x - spot.x, to.z - spot.z), does, ...more }), seat = W.end + W.landing + 0.38 + 0.66 * 4;
  return [
    who(polar(-1.9, 5.6, foot), polar(0, 0, foot), 'stand', { name: 'Linnea', body: 'maren', look: 'linnea', lines: ['Put your hand on the bark and wait. That slow beat is not yours.', 'She was already old when the river found its way round her.', 'Up is the only way that is not a way out. Mind the little doors as you go.'] }),
    who(NEST(BENCH + 0.44, 4.2), NEST(BENCH + 0.44, 0), 'sit', { name: 'Rowan', body: 'teo', look: 'rowan', lines: ['Under us, sixty steps of air and then the river. Lovely, is it not?', 'The big leaf by the rail holds. I have tried it. Twice.', 'At night her bark lights up from the roots. Come back for that.'] }),
    who(porch(31.0, 1.75), porch(32.2, 2.05), 'stand', { name: 'Vesna', body: 'sefa', look: 'vesna', lines: ['I have painted these falls every day for a year. They have not held still once.', 'Look through the glass. There is somebody living up beside the water, I am sure of it.'] }),
    who(polar(W.from - seat, t.room - 0.68, TOP), polar(W.from - seat, 0, TOP), 'sit', { name: 'Ebbe', body: 'dorrin', look: 'ebbe', lines: ['I meant to walk straight to the top. I have been sitting here since breakfast.', 'Every lantern in here was hung by somebody who was glad to have arrived.'] }),
  ];
})();

export function addMother(scene, tex, forest, quality) {
  const fine = quality.town, full = fine >= 1, nook = new Nook(t.seed, fine), out = new Nook(171, fine), bark = new Kit(t.seed), wild = { limbs: [] }, veins = new Kit(3), { rnd } = nook, glade = [];
  let lit = 0;
  const lampAt = p => { if (lit++ % 2) lamps.push(p); return p; }; // the roaming lights need not stop at each
  /** On the way up: so far round it, so far from the middle, so high above its boards. */
  const way = (q, r, h = 0) => polar(W.from - q, r, foot + 0.04 + W.rise(Math.min(q, W.end)) + h);

  // -- the hall -----------------------------------------------------------------------------------------
  const runs = t.doors.map(o => passage(nook, t, o, t.room, { bark, sill: o.up > 0, lip: o.up ? 0.34 : 0.8 }));
  hollow(nook, t, t.room, foot - 0.5, foot + t.dome, { sides: full ? 120 : 72, rows: full ? 76 : 46, straight: 0.8, rough: 0.05 });
  t.doors.slice(0, 2).forEach((o, i) => { // the two long ways in
    const long = runs[i].long, n = Math.round(long / 4.2);
    for (let k = 1; k <= n; k++) for (const s of [-1, 1]) { const on = t.room + long * (k - 0.45) / n, x = t.x + Math.cos(o.a) * on - Math.sin(o.a) * s * o.half * 0.55, z = t.z + Math.sin(o.a) * on + Math.cos(o.a) * s * o.half * 0.55; lampAt(nook.lantern(vec(x, foot + o.tall * 0.86, z), 0.2, 0.3 + (k % 2) * 0.5, 0.62)); }
    fringe(nook, t, o, t.room, long, i ? VIOLET : CYAN, Math.round(long * 1.4 * fine));
  });

  // The way that winds up.
  const last = W.end + W.landing, n = Math.round(last * 10.8 / 0.36);
  for (let i = 0; i < n; i++) {
    const a = i / n * last, b = (i + 0.94) / n * last, h = (rnd() - 0.5) * 0.014;
    nook.timber.plank(way(a, W.in - 0.14, h), way(a, t.room + 0.4, h), way(b, t.room + 0.4, h), way(b, W.in - 0.14, h), 0.1, nook.tone(WOOD, 0.42));
  }
  const line = (r, h, from, to, step = 0.09) => Array.from({ length: Math.ceil((to - from) / step) + 1 }, (_, i) => way(mix(from, to, i / Math.ceil((to - from) / step)), r, h));
  // Roots of the wall carry it: each leaves the wood, bends under the boards and holds their edge.
  for (let q = 0.75, k = 0; q < last; q += 0.42, k++) {
    const drop = Math.min(4.2, W.rise(Math.min(q, W.end)) - 0.2), p = (r, h, turn = 0) => way(q + turn, r, h);
    nook.rind.pole([p(t.room + 0.3, -drop, 0.05), p(t.room - 0.35, -drop * 0.8, 0.035), p(t.room - 1.3, -drop * 0.42), p(W.in + 0.9, -0.62, -0.02), p(W.in + 0.06, -0.3, -0.05), p(W.in - 0.12, -0.06, -0.06)], [0.34, 0.27, 0.21, 0.18, 0.13, 0.09].map(r => r * (0.85 + (k * 7 % 5) * 0.09)), full ? 9 : 6, ROOT, { grain: 0.32 });
    if (k % 2) nook.rind.pole([p(t.room + 0.2, -drop * 0.5, 0.16), p(t.room - 0.7, -drop * 0.3, 0.1), p(t.room - 1.6, -0.28, 0.02)], [0.16, 0.11, 0.07], 6, ROOT, { grain: 0.32 });
  }
  nook.timber.pole(line(W.in, -0.2, 0, last), 0.13, 7, DARK);
  /** A rail: roots for posts, a smooth top, ropes below. points: where the posts stand. */
  const rail = (kit, points, top, { ropes = true, posts = true, closed = false } = {}) => {
    kit.timber.pole(points.map(p => p.clone().add(vec(0, top, 0))), 0.055, 7, PALE, { closed });
    if (ropes) for (const [h, r] of [[0.68, 0.024], [0.36, 0.024]]) kit.timber.pole(points.map((p, i) => p.clone().add(vec(0, h * top - (i % 2 ? 0.035 : 0), 0))), r, 5, ROPE, { closed });
    if (posts) points.forEach((p, i) => { if (i % 2 === 0) kit.timber.pole([p.clone().add(vec(0, -0.24, 0)), p.clone().add(vec(0, top * 0.5, 0)), p.clone().add(vec(0, top + 0.05, 0))], [0.062, 0.045, 0.06], 6, DARK); });
  };
  rail(nook, line(W.in, 0, 0.06, W.end + 0.02, 0.105), 1.02);
  for (let q = 0.55, k = 0; q < last - 0.2; q += 0.46, k++) { // lamps on the wall's side, with fungus and small gardens between them
    const p = way(q, t.room - 0.12, 2.75), o = way(q, t.room - 0.62, 2.9);
    nook.timber.pole([p, way(q, t.room - 0.36, 2.98), o], 0.034, 5, DARK);
    lampAt(nook.lantern(o, 0.15, 0.12, 1.0, k % 5 === 3 ? CYAN : GOLD));
    const s = way(q + 0.23, t.room + 0.02, 1.7 + rnd() * 1.6), hue = [GOLD, VIOLET, CYAN][Math.floor(k / 6) % 3];
    shelf(nook, s, vec(t.x - s.x, 0, t.z - s.z), 0.26 + rnd() * 0.2, hue);
    if (k % 3 === 1) for (let i = 0; i < 4; i++) mushroom(nook, way(q + 0.2 + i * 0.035, t.room - 0.18 - (i % 2) * 0.2, 0), 0.22 + rnd() * 0.36, hue, (rnd() - 0.5) * 0.4);
  }
  // Somebody small lives along the way: doors no higher than a knee, with lamps lit behind their windows.
  for (const [q, c] of [[1.62, GOLD], [2.62, GOLD], [3.5, GOLD], [4.48, CYAN], [5.9, GOLD], [6.82, GOLD], [8.7, GOLD], [9.66, VIOLET], [10.6, GOLD], [11.5, GOLD]]) littleHome(nook, way(q, t.room - 0.06), W.from - q + Math.PI, 0.85 + rnd() * 0.3, c);
  { // no way through below its first steps: roots stand there
    for (let q = 0.2; q < 0.95; q += 0.15) { const p = way(q, 10.9), high = p.y - 0.4; addSolid(p.x, p.z, 1.75, foot - 1, high); }
    for (let k = 0; k < 15; k++) { const q = 0.32 + k * 0.045, r = k % 2 ? W.in + 0.1 : W.in + 0.6 + rnd(), p = way(q, r), h = p.y - foot; nook.rind.pole([polar(W.from - q - 0.05, r - 0.3, foot - 0.2), polar(W.from - q, r + 0.15 * Math.sin(k * 3), foot + h * 0.5), way(q + 0.03, r, -0.1)], [0.3, 0.17, 0.24], 7, ROOT, { grain: 0.32 }); }
  }

  // The gallery at its end, all but once round.
  const from = W.end + W.landing, to = W.end + W.gallery, count = Math.round((to - from) * 10.8 / 0.4);
  for (let i = 0; i < count; i++) {
    const a = mix(from, to, i / count), b = mix(from, to, (i + 0.95) / count), h = (rnd() - 0.5) * 0.012, p = (q, r) => polar(W.from - q, r, TOP + h);
    nook.timber.plank(p(a, W.in - 0.14), p(a, t.room + 0.4), p(b, t.room + 0.4), p(b, W.in - 0.14), 0.1, nook.tone(WOOD, 0.42));
  }
  const round = (r, a, b, step = 0.11) => Array.from({ length: Math.ceil((b - a) / step) + 1 }, (_, i, l) => polar(W.from - mix(a, b, i / Math.ceil((b - a) / step)), r, TOP));
  rail(nook, round(W.in, W.end + 0.02, to), 1.02);
  rail(nook, Array.from({ length: 5 }, (_, i) => polar(W.from - to, mix(W.in, t.room - 0.1, i / 4), TOP)), 1.02);
  nook.timber.pole(round(W.in, W.end, to).map(p => p.setY(TOP - 0.2)), 0.13, 7, DARK);
  for (let q = from; q < to; q += 0.42) { const p = (r, h) => polar(W.from - q, r, TOP + h); nook.rind.pole([p(t.room + 0.3, -2.6), p(t.room - 0.5, -1.9), p(t.room - 1.7, -0.75), p(W.in + 0.1, -0.24)], [0.3, 0.23, 0.17, 0.1], full ? 8 : 6, ROOT, { grain: 0.32 }); }
  for (let k = 0; k < 9; k++) { // long banners, let down into the hall
    const q = W.end + 0.62 + k * 0.52, a = W.from - q, c = CLOTHS[k % 5], c2 = CLOTHS[(k + 2) % 5], long = 7.5 + (k * 3 % 4) * 1.6, half = 0.062;
    nook.cloth.sheet((u, v) => polar(a + (u - 0.5) * half * 2, W.in - 0.17 - 0.06 * Math.sin(v * 9 + k) * v - 0.03 * Math.cos(u * 14 + v * 5) * v, TOP - 0.1 - v * (long - Math.abs(u - 0.5) * 1.3)), full ? 14 : 8, full ? 34 : 18, c, { trim: (u, v) => (u < 0.1 || u > 0.9 || v > 0.94 || Math.abs((v * 4 + 0.5) % 1 - 0.5) < 0.05 ? c2 : null) });
  }
  for (let k = 0; k < 7; k++) { // seats against the wall, with cushions
    const q = from + 0.38 + k * 0.66, seat = (dq, r, h) => polar(W.from - q - dq, r, TOP + h);
    if (k === 3) continue;
    nook.timber.plank(seat(-0.09, t.room - 0.95, 0.44), seat(-0.09, t.room - 0.42, 0.44), seat(0.09, t.room - 0.42, 0.44), seat(0.09, t.room - 0.95, 0.44), 0.07, PALE);
    for (const d of [-0.07, 0.07]) nook.timber.beam(seat(d, t.room - 0.9, 0.19), seat(d, t.room - 0.46, 0.19), 0.09, 0.38, DARK);
    for (const d of [-0.05, 0.045]) { const p = seat(d, t.room - 0.62, 0.52); nook.cloth.at.makeRotationY(-(W.from - q - d)).setPosition(p); nook.cloth.lathe([[0.01, -0.08], [0.2, -0.06], [0.235, 0], [0.2, 0.06], [0.01, 0.085]], 14, CLOTHS[(k + (d > 0 ? 1 : 3)) % 5]); nook.cloth.at.identity(); }
    lampAt(nook.lantern(polar(W.from - q - 0.33, t.room - 0.9, TOP + 3.6), 0.19, 0.5, 1.1));
    const p = seat(0, t.room - 0.6, 0); addSolid(p.x, p.z, 0.62, TOP - 0.5, TOP + 0.6);
  }

  // -- what the way winds round ------------------------------------------------------------------------
  // Great roots come down from the crown, twist about each other and stand in a pool; her sap shines between them.
  const twist = (k, h, off = 0) => { const a = k / 7 * TAU + h * (5.4 + (k % 3) * 1.1) + 0.35 * Math.sin(h * 9 + k * 2.3) + off, r = 0.95 + 0.3 * (k % 2) + 2.3 * Math.abs(2 * h - 1) ** 5 + 0.34 * Math.sin(h * 13 + k * 1.9) + 2.6 * Math.max(0, h - 0.8) ** 1.5 * 6; return polar(a, r, foot - 0.4 + h * (t.dome - 0.4)); };
  const steps = full ? 64 : 36;
  for (let k = 0; k < 7; k++) {
    const stout = h => (0.2 + 0.09 * (k * 5 % 4)) * (1 + 0.9 * Math.abs(2 * h - 1) ** 3) + 0.045 * Math.sin(h * 40 + k * 2) + 0.03 * Math.sin(h * 97 + k);
    nook.rind.pole(Array.from({ length: steps + 1 }, (_, i) => twist(k, i / steps)), Array.from({ length: steps + 1 }, (_, i) => stout(i / steps)), full ? 18 : 8, CORE, { grain: 0.32 });
    for (const q of k % 2 ? [0, 3] : [1.4]) veins.pole(Array.from({ length: steps * 2 + 1 }, (_, i) => { const h = i / steps / 2, w = h * 34 + k + q, g = stout(h) * 0.97; return twist(k, h).add(vec(Math.cos(w) * g, 0, Math.sin(w) * g)); }), Array.from({ length: steps * 2 + 1 }, (_, i) => 0.032 + 0.016 * Math.sin(i * 0.9 + k)), 5, k % 3 ? AMBER : [0.3, 0.9, 0.8]);
  }
  for (let k = 0; k < (full ? 14 : 7); k++) { // finer ones cling to them
    const of = k % 7, from = 0.02 + (k * 5 % 9) * 0.05, to = Math.min(0.97, from + 0.4 + (k % 4) * 0.12), n = full ? 44 : 22, stout = h => (0.2 + 0.09 * (of * 5 % 4)) * (1 + 0.9 * Math.abs(2 * h - 1) ** 3), w0 = k * 1.9;
    nook.rind.pole(Array.from({ length: n + 1 }, (_, i) => { const h = mix(from, to, i / n), w = w0 + h * (k % 2 ? 26 : -19), g = stout(h) + 0.05; return twist(of, h).add(vec(Math.cos(w) * g, 0, Math.sin(w) * g)); }), Array.from({ length: n + 1 }, (_, i) => (0.055 + (k % 3) * 0.022) * Math.sin(Math.PI * Math.min(1, 0.06 + i / n * 0.96)) ** 0.4), full ? 8 : 5, [0.72, 0.53, 0.37], { grain: 0.32 });
  }
  for (let k = 0; k < 5; k++) { // and her sap goes up through the middle, in strands that wind about each other
    const n = steps * 2, wide = k ? 0.17 + 0.04 * (k % 2) : 0.02, girth = [0.13, 0.085, 0.06, 0.075, 0.05][k];
    veins.pole(Array.from({ length: n + 1 }, (_, i) => { const h = i / n, w = h * (31 + k * 3.7) + k * 1.61; return polar(h * 21, 0.13, foot + 0.12 + h * (t.dome - 3)).add(vec(Math.cos(w) * wide * (0.75 + 0.45 * Math.sin(h * 23 + k)), 0, Math.sin(w) * wide * (0.75 + 0.45 * Math.sin(h * 19 + k * 2)))); }),
      Array.from({ length: n + 1 }, (_, i) => girth * (1 + 0.28 * Math.sin(i * 0.8 + k) + 0.16 * Math.sin(i * 1.9 + k * 3)) * Math.min(1, (n - i) / 14 + 0.1) * (1 + 0.9 * Math.max(0, 1 - i / 5))), full ? 9 : 5, k % 3 === 2 ? [0.95, 0.66, 0.3] : [0.9, 0.46, 0.13]);
  }
  { // It climbs in the wall as well, in veins that part and wander.
    const own = random(613), wall = wallOf(t, t.room, foot - 0.5, foot + t.dome, 0.05, 0.8), run = (a, y, top, thick, hue, deep) => {
      const points = [], radii = []; let lean = (own() - 0.5) * 0.5;
      for (let d = 0; y < top; d++) {
        points.push(polar(a, wall(a, y) - 0.012, y)); radii.push(thick * (1 - 0.8 * smooth(top - 9, top, y)) * (0.8 + 0.4 * own()));
        lean = mix(lean, (own() - 0.5) * 1.3, 0.35); y += 0.62; a += lean * 0.62 / t.room;
        if (d % 9 === 5 && d) nook.shine(polar(a, wall(a, y) - 0.4, y), 0.34 * thick / 0.03, hue === AMBER ? GOLD : CYAN, false);
        if (deep && own() < 0.075) run(a, y, y + 5 + own() * 11, thick * 0.62, hue, deep - 1);
      }
      if (points.length > 3) veins.pole(points, radii, 5, hue);
    };
    for (let k = 0; k < (full ? 13 : 8); k++) run(k * 2.39996 + 0.7, foot + 0.2 + (Math.min(...t.doors.slice(0, 2).map(o => 1 - Math.cos(k * 2.39996 + 0.7 - o.a))) < 0.05 ? 9 : 0), foot + 30 + own() * 24, 0.026 + own() * 0.012, k % 3 === 1 ? [0.3, 0.9, 0.8] : AMBER, 2);
  }
  for (let k = 0; k < 16; k++) { // thinner ones hang free, some with a drop of light at the end
    const a = k * 2.4, r0 = 2.6 + (k % 5) * 1.05, long = 9 + (k * 7 % 11) * 1.6, at = h => polar(a + h * 0.5 + 0.05 * Math.sin(h * 11 + k), r0 * (1.25 - 0.35 * h) + 0.12 * Math.sin(h * 14 + k * 2), foot + t.dome - 1.8 - h * long);
    nook.rind.pole(Array.from({ length: 15 }, (_, i) => at(i / 14)), Array.from({ length: 15 }, (_, i) => 0.17 * (1 - i / 14) ** 0.8 + 0.014), 6, ROOT, { grain: 0.32 });
    if (k % 2) { const p = at(1); veins.at.makeTranslation(p.x, p.y - 0.08, p.z); veins.lathe([[0.004, 0.13], [0.05, 0.02], [0.065, -0.05], [0.04, -0.1], [0.003, -0.12]], 9, k % 4 === 1 ? AMBER : [0.3, 1, 0.9]); veins.at.identity(); nook.shine(p, 0.7, k % 4 === 1 ? GOLD : CYAN); }
  }
  for (let h = 3; h < t.dome - 6; h += 3.6) nook.shine(polar(h * 2.1, 0.3, foot + h), 0.85, h % 7 < 3.5 ? GOLD : [1, 0.5, 0.18], false);
  for (let k = 0; k < (full ? 26 : 15); k++) { // paper moons on long cords, at every height
    const a = k * 2.39996 + 0.3, r = 4.6 + (k % 4) * 1.05, high = foot + 7 + (k * 11 % 26) / 26 * 40, top = Math.min(foot + t.dome - 1.2 - r * 0.42, 1e3);
    lampAt(nook.lantern(polar(a, r, top), 0.28 + (k * 5 % 4) * 0.09, top - high, 1.9, k % 6 === 4 ? CYAN : k % 9 === 7 ? [1, 0.45, 0.4] : GOLD));
  }
  { // the pool
    const R = 4.4;
    nook.stone.at.makeTranslation(t.x, 0, t.z);
    nook.stone.lathe([[R + 0.35, foot - 0.4], [R + 0.3, foot + 0.2], [R + 0.12, foot + 0.32], [R - 0.12, foot + 0.3], [R - 0.2, foot]], 48, [0.12, 0.125, 0.11]);
    nook.stone.at.identity();
    const water = springWater(R - 0.1, [1.5, 1, 0.62]); water.position.set(t.x, foot + 0.2, t.z); scene.add(water);
    const own = random(97);
    for (let k = 0; k < 30; k++) { // stones round it, no two alike
      const a = (k + own() * 0.4) / 30 * TAU, s = 0.34 + own() * 0.24, ball = new THREE.IcosahedronGeometry(1, full ? 3 : 2), g = (ball.deleteAttribute('normal'), ball.deleteAttribute('uv'), mergeVertices(ball)), P = g.attributes.position, c = 0.12 + own() * 0.09;
      for (let i = 0; i < P.count; i++) { const v = vec(P.getX(i), P.getY(i), P.getZ(i)), q = 0.86 + 0.28 * noise(v.x * 1.7 + k * 3, v.z * 1.7 + v.y * 1.3); P.setXYZ(i, v.x * q, v.y * q, v.z * q); }
      g.computeVertexNormals(); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(P.count * 2), 2));
      nook.stone.add(g, new THREE.Matrix4().compose(polar(a, R + 0.1 + own() * 0.12, foot + 0.12), new THREE.Quaternion().setFromEuler(new THREE.Euler(own() * 0.5, -a + own() * 0.6, own() * 0.4)), vec(s * 0.8, s * 0.62, s * 1.25)), [c * 0.8, c * 0.82, c * 0.7]);
    }
    addSolid(t.x, t.z, R + 0.42, foot - 1, foot + 1);
    addPool(vec(t.x, foot + 1.2, t.z), 1.2);
    for (let k = 0; k < 6; k++) nook.shine(polar(k / 6 * TAU, 2.6, foot + 0.9), 0.5, k % 2 ? [1, 0.7, 0.4] : CYAN, false);
  }
  // A garden of glowing things round the wall, wherever there is no way through.
  for (let k = 0; k < 17; k++) {
    const a = 1.55 + k * 0.295, clearOf = t.doors.slice(0, 2).every(o => Math.cos(a - o.a) < 0.93), p = polar(a, t.room - 0.55 - (k % 3) * 0.3, foot - 0.05), hue = [CYAN, GOLD, VIOLET, CYAN][k % 4], into = vec(-Math.cos(a), 0, -Math.sin(a));
    if (!clearOf || a > TAU + 0.25) continue;
    if (k % 3 === 0) { crystals(nook, p, into.clone().setY(1.3).normalize(), 1.5 + rnd() * 1.1, hue, 8); addSolid(p.x, p.z, 0.95, foot - 1, foot + 2); }
    else for (let i = 0; i < 5; i++) { const s = [2.1, 1.3, 0.8, 0.55, 0.4][i] * (0.75 + rnd() * 0.5), q = p.clone().addScaledVector(into, [0, 0.75, 1.15, 0.5, 1.4][i]).addScaledVector(vec(-into.z, 0, into.x), [0, 0.7, -0.5, -0.95, 0.5][i]); mushroom(nook, q, s, hue, (rnd() - 0.5) * 0.25); if (i < 2) addSolid(q.x, q.z, 0.22 * s + 0.1, foot - 1, foot + 2); }
  }
  { const p = polar(0.66, 8.3, foot); signpost(nook, vec(p.x, heightAt(p.x, p.z), p.z), [['The Long Bough', 0.39 - 0.5 - 0.9], ['Falls Window', 0.39 - 0.62 - 0.9], ['Lantern Bridge', 1.3], ['Listening Stones', 2.5]]); }

  // -- outside -----------------------------------------------------------------------------------------------
  arches(wild, full, glade);
  girdle(out, full);
  for (const o of t.doors.slice(0, 2)) for (const s of [-1, 1]) { // tall lamps before the doors
    const on = t.skin(o.a, foot + 2) + 4.2, x = t.x + Math.cos(o.a) * on - Math.sin(o.a) * s * 3.7, z = t.z + Math.sin(o.a) * on + Math.cos(o.a) * s * 3.7, y = heightAt(x, z), i = vec(Math.sin(o.a) * s, 0, -Math.cos(o.a) * s);
    wild.limbs.push(limb([vec(x, y - 0.5, z), vec(x, y + 1.6, z).addScaledVector(i, -0.18), vec(x, y + 3.1, z).addScaledVector(i, 0.02), vec(x, y + 3.75, z).addScaledVector(i, 0.5), vec(x, y + 3.6, z).addScaledVector(i, 0.95)], [0.24, 0.15, 0.12, 0.09, 0.05], 9));
    for (let k = 0; k < 5; k++) { const a = k / 5 * TAU; wild.limbs.push(limb([vec(x + Math.cos(a) * 0.55, y - 0.15, z + Math.sin(a) * 0.55), vec(x + Math.cos(a) * 0.22, y + 0.2, z + Math.sin(a) * 0.22), vec(x, y + 0.75, z)], [0.05, 0.1, 0.12], 6)); }
    const p = lampAt(out.lantern(vec(x, y + 3.62, z).addScaledVector(i, 0.95), 0.3, 0.25, 1.6)); addPool(p, 1.1); addSolid(x, z, 0.3, y - 1, y + 3);
  }
  lookout(out, wild, lampAt, full);
  longBough(out, wild, full, lampAt, rail, glade);

  // -- put together ------------------------------------------------------------------------------------------
  const inside = nookMaterials(tex, cutsOf(t), t), shade = (x, y, z, ny) => { const d = Math.hypot(x - t.x, z - t.z), f = smooth(t.room * 0.95, t.r * 1.05, d), sky = 0.1 * smooth(foot + 20, foot + t.dome, y); return mix(0.15 + sky, 0.95, f * f) * (ny < -0.4 ? 0.6 : 1); };
  const shell = nook.build({ heart: inside.heart, rind: inside.rind, timber: inside.timber }, shade), small = nook.build({ stone: inside.stone, cloth: inside.cloth, brass: inside.brass, glow: inside.glow, gem: inside.gem }, shade);
  const open = nookMaterials(tex, null, t), yard = out.build({ timber: open.timber, stone: open.stone, cloth: open.cloth, brass: open.brass, glow: open.glow }, (x, y, z, ny) => (ny < -0.4 ? 0.62 : 0.97));
  yard.children.forEach(m => { if (!m.material.isMeshBasicMaterial) m.receiveShadow = m.castShadow = true; });
  const lips = bark.geometry(); lips.deleteAttribute('color');
  const skin = new THREE.Mesh(mergeGeometries([lips, ...wild.limbs]), forest.bark);
  skin.receiveShadow = skin.castShadow = true;
  const greens = new THREE.Group();
  for (const g of glade) { const m = new THREE.Mesh(g, forest.leaves); m.receiveShadow = m.castShadow = true; greens.add(m); }
  // Her sap: it climbs in slow pulses.
  const sap = new THREE.Mesh(veins.geometry(), inwardLight(new THREE.MeshBasicMaterial({ vertexColors: true }), 'sap', `
        float turn = atan(vIn.z - ${t.z.toFixed(1)}, vIn.x - ${t.x.toFixed(1)}), climb = pow(.5 + .5 * sin(vIn.y * .62 - uTime * 1.15 + turn), 5.), quick = pow(.5 + .5 * sin(vIn.y * 2.3 - uTime * 3.1 + turn * 3.), 9.);
        tone *= .32 + 1.9 * climb + .7 * quick * climb; tone += vec3(.5, .4, .25) * climb * climb * .6 * full;`));
  byHour(k => sap.material.color.setScalar(1.1 + 0.6 * k));
  const dust = motes(full ? 520 : 220), all = new THREE.Group();
  all.add(skin, greens, shell, yard);
  for (const m of [skin, sap]) m.matrixAutoUpdate = false;
  scene.add(all, small, sap, dust);
  return {
    lamps: nook.lamps.length,
    show(eye) {
      const d = Math.hypot(eye.x - t.x, eye.z - t.z), low = eye.y < 150;
      shell.visible = low && d < 170; small.visible = sap.visible = dust.visible = low && d < 62;
      yard.visible = low && Math.hypot(eye.x - t.x - 30, eye.z - t.z) < (full ? 150 : 95);
    },
  };
}

/** A front door for somebody no taller than a hand is long, in the wall at `at`; it looks along the angle `a`. */
function littleHome(nook, at, a, s, colour) {
  const { rnd } = nook, m = new THREE.Matrix4().makeRotationY(Math.PI / 2 - a).setPosition(at).multiply(new THREE.Matrix4().makeScale(s, s, s));
  nook.place(m);
  const { timber, glow, stone, brass } = nook, arc = (w, h, z, grow = 0, x0 = 0, y0 = 0) => [[-w - grow, 0], [-w - grow, h * 0.55], ...Array.from({ length: 9 }, (_, i) => { const q = Math.PI * (1 - i / 8); return [Math.cos(q) * (w + grow), h * 0.6 + Math.sin(q) * (h * 0.4 + grow)]; }), [w + grow, h * 0.55], [w + grow, 0]].map(([x, y]) => vec(x + x0, y + y0, z));
  const fill = (kit, points, colour_) => { for (let i = 1; i < points.length - 1; i++) kit.quad(points[0], points[i + 1], points[i], points[0], [0, 0, 0.3, 0.3], colour_); };
  const wood = [[0.5, 0.2, 0.12], [0.16, 0.34, 0.3], [0.62, 0.42, 0.14], [0.3, 0.2, 0.36]][Math.floor(rnd() * 4)].map(v => v * 1.7);
  timber.beam(vec(-0.24, 0.02, 0.14), vec(0.24, 0.02, 0.14), 0.24, 0.05, PALE);
  fill(timber, arc(0.15, 0.46, 0.06, 0, 0, 0.045), wood);
  timber.pole(arc(0.15, 0.46, 0.065, 0.015, 0, 0.045), 0.02, 5, DARK);
  for (const x of [-0.07, 0, 0.07]) timber.beam(vec(x, 0.06, 0.066), vec(x, 0.42, 0.066), 0.006, 0.004, DARK);
  brass.add(new THREE.SphereGeometry(0.014, 8, 6), new THREE.Matrix4().makeTranslation(0.09, 0.24, 0.078), [0.9, 0.6, 0.25]);
  for (const [x, y, r] of [[0.36, 0.3, 0.085], [-0.37, 0.26, 0.07], [0.12, 0.84, 0.075]]) { // round windows
    const ring = Array.from({ length: 12 }, (_, i) => vec(x + Math.cos(i / 12 * TAU) * r, y + Math.sin(i / 12 * TAU) * r, 0.055));
    fill(glow, [...ring, ring[0]].reverse(), colour.map(c => c * 0.8)); timber.pole(ring, 0.016, 5, DARK, { closed: true });
    timber.beam(vec(x - r, y, 0.062), vec(x + r, y, 0.062), 0.01, 0.01, DARK); timber.beam(vec(x, y - r, 0.062), vec(x, y + r, 0.062), 0.01, 0.01, DARK);
  }
  // A toadstool's cap for a porch, a chimney, and a lamp on a hook.
  stone.at.multiply(new THREE.Matrix4().makeTranslation(0, 0.56, 0.05));
  stone.lathe([[0.02, -0.02], [0.3, -0.05], [0.31, -0.02], [0.24, 0.07], [0.12, 0.13], [0.004, 0.15]], 14, [0.42, 0.12, 0.08], { from: -1.57, sweep: 3.14, shade: h => 0.6 + h * 4 });
  timber.pole([vec(-0.2, 0.84, 0.02), vec(-0.2, 1.0, 0.09), vec(-0.21, 1.12, 0.1)], [0.035, 0.03, 0.034], 6, DARK);
  timber.pole([vec(0.22, 0.5, 0.04), vec(0.25, 0.54, 0.13)], 0.008, 4, DARK);
  glow.at.multiply(new THREE.Matrix4().makeTranslation(0.25, 0.49, 0.13)); glow.lathe([[0.004, -0.035], [0.026, -0.01], [0.026, 0.015], [0.004, 0.035]], 8, colour);
  nook.place(new THREE.Matrix4());
  nook.shine(vec(0, 0.35, 0.35).applyMatrix4(m), 0.36, colour, false);
}

/** Roots that leave her high up, arch over the ground, and go down into it far out; two of them stand over the paths. */
function arches(wild, full, glade) {
  const rnd = random(8123), drapes = [], n = full ? 22 : 13;
  // from: angle, height; to: angle, how far out; how thick
  for (const [a0, h0, a1, far, thick] of [[1.72, 14, 0.8, 53, 2.0], [2.92, 12.5, 1.98, 52, 1.7], [-0.44, 15, -0.13, 60, 1.9], [0.66, 12, 0.36, 55, 1.6], [-1.44, 14, -1.02, 55, 1.8], [-2.16, 13, -1.86, 54, 1.7], [-2.3, 10, -2.72, 50, 1.4], [3.1, 9.5, 3.42, 53, 1.4], [0.8, 8, 0.62, 47, 1.1]]) {
    const start = t.skin(a0, foot + h0) - thick * 1.6, wave = rnd() * TAU, points = [], radii = [], end = polar(a1, far, 0), land = Math.max(-1.4, heightAt(end.x, end.z));
    for (let i = 0; i <= n; i++) {
      const s = i / n, a = mix(a0, a1, s ** 1.25) + 0.02 * Math.sin(wave + s * 9) * s, d = mix(start, far, s) + 0.5 * Math.sin(wave + s * 6) * s, y = mix(foot + h0, land - thick * 1.5, s ** 2.3) + (2.4 + thick * 0.4) * Math.sin(Math.PI * Math.min(1, s * 1.15)) ** 1.2 * (1 - s * 0.6), g = thick * (1.35 * (1 - s) ** 3 + 0.92 - 0.38 * s) * (1 + 0.09 * Math.sin(s * 23 + wave));
      const p = polar(a, d, y);
      points.push(p); radii.push(g);
      const ground = heightAt(p.x, p.z);
      if (y - g < ground + 2.1 && y + g > ground && d > t.skin(a, foot + 1) - 1) addSolid(p.x, p.z, g * 0.86, -Infinity, y + g * 0.8);
      if (i > 2 && i < n - 4 && i % (full ? 2 : 4) === 0) drapes.push({ at: p.clone().add(vec(0, -g * 0.7, 0)), long: Math.min(5.5, (y - g - ground) * (0.3 + rnd() * 0.35)), wide: 1.5 + rnd() * 1.4 });
      if (i === n - 5 || i === n - 8) for (const q of [-1, 1]) { // smaller ones part from it and go down on their own
        const w = a + q * (0.07 + rnd() * 0.06), e = polar(w, d + 7 + rnd() * 4, 0), l = Math.max(-1.2, heightAt(e.x, e.z)) - 0.6, r = g * 0.42;
        wildLimb(wild, [p, p.clone().lerp(e.clone().setY(y), 0.35).add(vec(0, 0.5, 0)), p.clone().lerp(e.clone().setY(mix(y, l, 0.45)), 0.72), e.clone().setY(l)], [r * 1.25, r, r * 0.75, r * 0.45]);
        addSolid(e.x, e.z, r * 0.8, -Infinity, l + 2);
      }
    }
    { // where it comes down it does not end: it runs on along the ground, slimmer and slimmer, with its toes spread, and goes under
      const own = random(Math.round(far * 100 + h0)), lie = (from, heading, g, long, steps, more) => {
        const [path, size] = more || [[], []]; let { x, z } = from, h = heading, turn = own() * TAU;
        for (let k = 1; k <= steps; k++) {
          const s = k / steps, r = g * (1 - 0.86 * s ** 0.8); h += Math.sin(turn + s * 5) * 0.16; x += Math.cos(h) * long / steps; z += Math.sin(h) * long / steps;
          const low = heightAt(x, z); path.push(vec(x, Math.max(-1.6, low) + r * (0.42 - 1.75 * s ** 3) - smooth(3, 1.6, pathAt(x, z)) * (0.5 + 1.6 * r) - smooth(0.5, -0.3, low) * 0.6, z)); size.push(r);
          if (r > 0.38 && low > 0.2 && pathAt(x, z) > 3) addSolid(x, z, r * 0.7, -Infinity, low + 1.2);
        }
        return [path, size];
      };
      const at = n - 1, g = radii[at], foot_ = points[at], back = points[at - 2], heading = Math.atan2(foot_.z - back.z, foot_.x - back.x), ground = Math.max(-1.4, heightAt(foot_.x, foot_.z));
      foot_.y = Math.max(foot_.y, ground + g * 0.45); points.length = radii.length = n;
      for (let k = 0; k < (full ? 5 : 3); k++) { const q = (k - (full ? 2 : 1)) * (full ? 0.55 : 0.8) + (own() - 0.5) * 0.3, r = g * (0.34 + own() * 0.2); wildLimb(wild, ...lie(foot_, heading + q, r, g * (3.4 + own() * 2.6), full ? 7 : 5, [[foot_.clone().add(vec(-Math.cos(heading) * g * 0.6, g * 0.1, -Math.sin(heading) * g * 0.6))], [r * 1.5]])); }
      lie(foot_, heading, g * 0.95, g * 7, 6, [points, radii]);
    }
    wildLimb(wild, points, radii);
  }
  glade.push(crownOf({ clumps: [], drapes, climbers: [] }, 1, 991, {}));
  /** Limbs carry their own bark; they are gathered in one mesh. */
  function wildLimb(kit, points, radii) { kit.limbs.push(limb(new THREE.CatmullRomCurve3(points).getPoints(points.length * 2), Array.from({ length: points.length * 2 + 1 }, (_, i) => { const f = i / 2 / points.length * (points.length - 1), k = Math.min(points.length - 2, Math.floor(f)); return mix(radii[k], radii[k + 1], f - k); }), radii[0] > 0.9 ? (full ? 18 : 12) : full ? 12 : 7)); }
}

/** A rope of many strands laid round her, with ribbons and bells: every traveller who passes ties one on. */
function girdle(out, full) {
  const { rnd } = out, n = full ? 200 : 110, high = a => foot + 9.6 + 0.5 * Math.sin(a * 5) + 0.25 * Math.sin(a * 11), at = (a, off, dy = 0) => polar(a, t.skin(a, high(a)) + off, high(a) + dy);
  const ring = off => Array.from({ length: n }, (_, i) => { const a = i / n * TAU; return at(a, 0.22 + 0.11 * Math.cos(i * 0.95 + off), 0.12 * Math.sin(i * 0.95 + off)); });
  for (const off of [0, 2.1, 4.2]) out.timber.pole(ring(off), 0.14, full ? 6 : 4, ROPE, { closed: true });
  for (let k = 0; k < (full ? 150 : 70); k++) {
    const a = (k + rnd() * 0.7) / (full ? 150 : 70) * TAU, long = 0.9 + rnd() * 2.2, c = CLOTHS[Math.floor(rnd() * 5)], w = 0.0035 + rnd() * 0.004, sway = rnd() * TAU;
    if (t.doors[0].a - a < 0.1 && a - t.doors[0].a < 0.1 && long > 1.8) continue;
    out.cloth.sheet((u, v) => { const b = a + (u - 0.5) * 2 * w + 0.004 * Math.sin(v * 5 + sway) * v, y = high(a) - 0.1 - v * long; return polar(b, Math.max(t.skin(b, y) + 0.12, t.skin(a, high(a)) + 0.36) + 0.06 * Math.sin(v * 7 + sway) * v, y); }, 1, full ? 7 : 4, c);
  }
  for (let k = 0; k < 22; k++) { const a = (k + 0.5) / 22 * TAU, p = at(a, 0.5, -0.75); out.timber.pole([at(a, 0.4, 0), p.clone().add(vec(0, 0.24, 0))], 0.012, 4, ROPE); out.brass.at.makeTranslation(p.x, p.y, p.z); out.brass.lathe([[0.19, -0.1], [0.165, -0.06], [0.125, 0.05], [0.1, 0.17], [0.05, 0.23], [0.004, 0.245]], 14, [0.8, 0.5, 0.2]); out.brass.at.identity(); }
}

/** The balcony before the window that looks to the falls. */
function lookout(out, wild, lampAt, full) {
  const { timber, rnd } = out, y = foot + L.up, c = Math.cos(L.a), s = Math.sin(L.a), put = (on, w, h = 0) => vec(t.x + c * on - s * w, y + h, t.z + s * on + c * w), wall = w => { let on = 28; for (let i = 0; i < 4; i++) on = Math.sqrt(Math.max(1, t.skin(L.a + Math.atan2(w, on), y) ** 2 - w * w)); return on; };
  for (let w = -L.half - 0.35; w < L.half + 0.3; w += 0.29) timber.plank(put(wall(w) - 0.8, w), put(wall(w) - 0.8, w + 0.27), put(L.to + 0.3 - 0.06 * w * w + rnd() * 0.08, w + 0.27), put(L.to + 0.3 - 0.06 * w * w, w), 0.09, out.tone(WOOD, 0.4));
  for (const w of [-2.5, 0, 2.5]) { timber.beam(put(wall(w) - 1, w, -0.24), put(L.to, w, -0.24), 0.2, 0.26, DARK); wild.limbs.push(limb([put(wall(w) - 1, w * 0.7, -5.4), put(wall(w) + 1.6, w * 0.85, -3.3), put(L.to - 1.4, w, -1.2), put(L.to - 0.4, w, -0.35)], [0.42, 0.3, 0.2, 0.12], 8)); }
  const edge = [[wall(-3.2) - 0.1, -3.2], [31.6, -3.22], [32.9, -3.15], [33.9, -2.5], [34.4, -1.2], [34.5, 0], [34.4, 1.2], [33.9, 2.5], [32.9, 3.15], [31.6, 3.22], [wall(3.2) - 0.1, 3.2]];
  for (const [on, w] of edge) timber.pole([put(on, w, -0.2), put(on, w, 1.12)], 0.055, 6, DARK);
  for (const [h, r] of [[1.08, 0.055], [0.72, 0.024], [0.38, 0.024]]) timber.pole(edge.map(([on, w]) => put(on, w, h)), r, 6, h > 1 ? PALE : ROPE);
  for (const w of [-3, 3]) { timber.pole([put(32.6, w, 0), put(32.6, w, 2.6), put(32.4, w * 0.84, 2.85)], 0.05, 6, DARK); lampAt(out.lantern(put(32.4, w * 0.84, 2.85), 0.18, 0.2, 1.3)); }
  easel(out, put, full);
  const eye = put(33.3, -0.9, 1.3), aim = vec(38 - eye.x, 26 - eye.y, -141 - eye.z).normalize(); // a spyglass that looks at the falls
  for (const k of [0, 1, 2]) timber.pole([eye.clone().add(vec(0, -0.1, 0)), eye.clone().add(vec(Math.cos(k * 2.09) * 0.36, -1.3, Math.sin(k * 2.09) * 0.36))], 0.025, 5, DARK);
  out.brass.pole([-0.42, 0.05, 0.06, 0.42, 0.43, 0.62].map(d => eye.clone().addScaledVector(aim, d)), [0.035, 0.035, 0.05, 0.05, 0.065, 0.065], 12, [0.75, 0.5, 0.2]);
  addSolid(eye.x, eye.z, 0.3, y - 0.5, y + 1.3);
  timber.plank(put(30.6, -2.95, 0.45), put(30.6, -2.5, 0.45), put(32.2, -2.5, 0.45), put(32.2, -2.95, 0.45), 0.07, PALE);
  for (const on of [30.8, 32]) timber.beam(put(on, -2.72, 0), put(on, -2.72, 0.4), 0.36, 0.09, DARK);
  { const b = put(31.4, -2.75); addSolid(b.x, b.z, 0.55, y - 0.5, y + 0.5); }
}

/** Vesna's easel, with today's picture of the falls on it. */
function easel(out, put, full) {
  const { timber, cloth } = out, at = put(32.05, 2.0), into = put(31.0, 1.75).sub(at).setY(0).normalize(), side = vec(-into.z, 0, into.x), p = (s, h, o = 0) => at.clone().addScaledVector(side, s).addScaledVector(into, o).add(vec(0, h, 0));
  for (const s of [-1, 1]) timber.pole([p(s * 0.42, 0, 0.16), p(s * 0.08, 1.95, -0.12)], 0.02, 5, PALE);
  timber.pole([p(0, 0, -0.5), p(0, 1.9, -0.12)], 0.02, 5, PALE);
  timber.beam(p(-0.42, 0.93, 0.05), p(0.42, 0.93, 0.05), 0.08, 0.03, PALE);
  const blend = (a, b, k) => a.map((c, i) => mix(c, b[i], Math.min(1, Math.max(0, k))));
  const picture = (q, v) => { // sky, cliffs, the white water and the green bank, in broad strokes
    const u = 1 - q, n = noise(u * 9, v * 5) - 0.5, m = noise(u * 38 + 7, v * 21) - 0.5, stroke = noise(u * 13 + v * 6, v * 60) - 0.5, cliff = 0.27 + 0.2 * Math.abs(u - 0.64) + n * 0.13;
    let c = blend([0.4, 0.56, 0.74], [0.86, 0.76, 0.66], v * 2.4 + n * 0.5); // the sky, paler towards the cliffs
    c = blend(c, [0.96, 0.74, 0.66], smooth(0.012, 0.007, (u - 0.24) ** 2 * 1.9 + (v - 0.13) ** 2)); // Oru
    c = blend(c, blend([0.16, 0.2, 0.19], [0.34, 0.4, 0.3], 0.5 + m * 0.9 + n), smooth(cliff - 0.012, cliff + 0.012, v));
    c = blend(c, [0.2 + m * 0.2, 0.36 + m * 0.3, 0.1], smooth(cliff + 0.09, cliff + 0.02, v) * smooth(cliff - 0.03, cliff, v)); // trees along the top
    c = blend(c, [0.88 + stroke * 0.2, 0.94, 0.97], smooth(0.05 + v * 0.03, 0.03 + v * 0.03, Math.abs(u - 0.68 + n * 0.02)) * smooth(cliff, cliff + 0.03, v) * smooth(0.76, 0.72, v));
    c = blend(c, blend([0.1, 0.34, 0.38], [0.62, 0.84, 0.84], smooth(0.62, 0.8, 0.5 + stroke + n * 0.4)), smooth(0.7, 0.73, v)); // the pool
    c = blend(c, blend([0.13, 0.26, 0.07], [0.5, 0.56, 0.14], 0.5 + m * 1.3), smooth(0.84, 0.87, v + n * 0.12 + (u - 0.5) ** 2 * 0.3));
    return c.map(k => k * (0.9 + stroke * 0.3));
  };
  cloth.sheet((u, v) => p((u - 0.5) * 0.84, 1.6 - v * 0.62, 0.075 - v * 0.02), full ? 96 : 40, full ? 70 : 30, [1, 1, 1], { trim: picture });
  timber.beam(p(-0.43, 1.61, 0.04), p(0.43, 1.61, 0.04), 0.04, 0.03, DARK);
  for (const s of [-1, 1]) timber.beam(p(s * 0.43, 0.96, 0.05), p(s * 0.43, 1.62, 0.04), 0.03, 0.04, DARK);
  for (let k = 0; k < 5; k++) { const q = p(-0.3 + k * 0.13, 0.95, 0.1); out.brass.at.makeTranslation(q.x, q.y, q.z); out.brass.lathe([[0.026, 0], [0.03, 0.05], [0.024, 0.05], [0.004, 0.03]], 8, CLOTHS[k]); out.brass.at.identity(); }
  addSolid(at.x, at.z, 0.36, foot + L.up - 0.5, foot + L.up + 1.6);
}

/** The bough: living wood as thick as a house, boards along its back, and a nest at the end, high over the river. */
function longBough(out, wild, full, lampAt, rail, glade) {
  const { timber, rnd } = out, thick = on => on < 30 ? mix(5.2, 3.1, smooth(20, 30, on)) : mix(3.1, 1.75, (on - 30) / 50) * (1 + 0.05 * Math.sin(on * 0.9)), spine = [], girth = [];
  for (let on = 17; on <= B.to + 1; on += 2.6) { const r = thick(on), p = bough(Math.max(on, 17), 0); spine.push(p.setY(p.y - r - 0.42 + 0.12 * Math.sin(on))); girth.push(r); }
  // Past the nest it parts into three arms, which rise round it and carry leaves.
  const end = spine.at(-1), ahead = vec(Math.cos(B.a), 0, Math.sin(B.a)), across = vec(-Math.sin(B.a), 0, Math.cos(B.a)), clumps = [], drapes = [], arm = (start, moves, r0) => {
    const p = [start.clone()]; for (const [f, s, u] of moves) p.push(p.at(-1).clone().addScaledVector(ahead, f).addScaledVector(across, s).add(vec(0, u, 0)));
    const smoothed = new THREE.CatmullRomCurve3(p).getPoints(full ? 16 : 8);
    wild.limbs.push(limb(smoothed, smoothed.map((_, i, l) => r0 * (1 - 0.82 * i / (l.length - 1))), full ? 12 : 7));
    return p;
  };
  wild.limbs.push(limb(spine, girth, full ? 26 : 14));
  const tips = [arm(end, [[4.5, 0.4, -0.2], [5, 1, 1.6], [5, 0.4, 3.4], [4, -0.8, 3.4]], 1.5), arm(end.clone().addScaledVector(ahead, -5), [[3.5, 4, 0.2], [2.5, 4.6, 2.6], [0.4, 2.6, 4.4], [-1.6, 0.8, 4.2], [-2.6, -1.8, 2.8]], 0.95), arm(end.clone().addScaledVector(ahead, -7), [[3, -4, 0], [2, -4.8, 2.2], [0, -2.8, 4.6], [-2.4, -0.4, 4.4], [-2.8, 2, 2.6]], 0.95)];
  tips.forEach((p, k) => p.forEach((q, i) => { if (i < 2 || (k && i < 3)) return; const f = i / (p.length - 1); clumps.push({ at: q.clone().add(vec(0, 0.6, 0)), size: 2.6 + f * 1.8, dir: q.clone().sub(p[i - 1]).setY(0).normalize() }); if (k) drapes.push({ at: q.clone(), long: 1.6 + rnd() * 1.2, wide: 1.1 }); }));
  for (const [on, s, long, up] of [[38, 1, 11, 2.4], [45, -1, 10, 1.6], [52, 1, 9, 3.2], [58, -1, 9.5, 3], [66, 1, 7.5, 2]]) { // side branches on the way
    const start = bough(on, s * thick(on) * 0.55, -thick(on) * 0.9), p = arm(start, [[long * 0.22, s * long * 0.34, up * 0.15], [long * 0.2, s * long * 0.36, up * 0.4], [long * 0.16, s * long * 0.3, up * 0.45]], thick(on) * 0.3);
    for (const i of [1, 2, 3]) clumps.push({ at: p[i].clone().add(vec(0, 0.3, 0)), size: 2.4 + i * 0.55, dir: vec().copy(across).multiplyScalar(s) });
    drapes.push({ at: p[2], long: 4 + rnd() * 4, wide: 2 }, { at: p[3], long: 3 + rnd() * 3, wide: 1.7 });
  }
  for (let on = 31; on < 78; on += 5.5) drapes.push({ at: bough(on, (on % 2 ? 1 : -1) * thick(on) * 0.6, -thick(on) * 1.4), long: 3 + rnd() * 7, wide: 1.8 + rnd() });
  const leaf = crownOf({ clumps, drapes, climbers: [] }, full ? 17 : 10, 992, {});
  glade.push(leaf);

  // The boards, laid crosswise on its back.
  for (let on = 26.4; on < B.to - B.nest + 1.2; on += 0.33) {
    const h = (rnd() - 0.5) * 0.02, a = -1.5 - rnd() * 0.12, b = 1.5 + rnd() * 0.12;
    timber.plank(bough(on, b, h), bough(on + 0.3, b, h), bough(on + 0.3, a, h), bough(on, a, h), 0.08, out.tone(WOOD, 0.45));
  }
  for (const s of [-1.1, 1.1]) timber.pole(Array.from({ length: 25 }, (_, i) => bough(mix(26.4, B.to - B.nest + 0.8, i / 24), s, -0.16)), 0.13, 6, DARK);
  const first = t.skin(B.a, TOP + 1) + 0.6;
  for (const s of [-1, 1]) rail(out, Array.from({ length: 29 }, (_, i) => bough(mix(first, B.to - B.nest + 0.35, i / 28), s * 1.36)), 1.05);
  for (let k = 0; k < 6; k++) { const s = k % 2 ? 1 : -1, on = 32 + k * 8, p = h => bough(on, s * (1.42 - Math.max(0, h - 2.2) * 0.55), h); timber.pole([p(-0.2), p(1.4), p(2.5), p(2.9)], [0.06, 0.05, 0.045, 0.03], 6, DARK); lampAt(out.lantern(p(2.9), 0.17, 0.16, 1.2)); }

  // The nest.
  const n = B.tip, at = (a, r, h = 0) => vec(n.x + Math.cos(a) * r, n.y + h, n.z + Math.sin(a) * r), back = B.a + Math.PI;
  for (let r = 1.12; r < B.nest - 0.1; r += 0.36) { const m = Math.max(13, Math.round(r * TAU / 1.1)), o = rnd() * TAU; for (let k = 0; k < m; k++) { const a = o + k / m * TAU, b = o + (k + 0.985) / m * TAU, h = (rnd() - 0.5) * 0.012; timber.plank(at(b, r, h), at(b, r + 0.34, h), at(a, r + 0.34, h), at(a, r, h), 0.09, out.tone(r % 1.4 < 0.36 ? PALE : WOOD, 0.4)); } }
  { // in the middle a round of old wood, with her sign cut in it: a tree inside a ring of leaves
    const { timber: T, brass } = out;
    T.at.makeTranslation(n.x, n.y, n.z); T.lathe([[1.16, -0.05], [1.16, 0.035], [1.1, 0.055], [0.98, 0.055], [0.94, 0.03], [0.02, 0.03]], 40, [0.8, 0.6, 0.42]); T.at.identity();
    for (let k = 0; k < 24; k++) { const a = k / 24 * TAU, p = at(a, 0.8, 0.036), q = at(a + 0.16, 0.9, 0.036), w = at(a + 0.2, 0.74, 0.036); brass.quad(p, w, at(a + 0.3, 0.84, 0.036), q, [0, 0, 1, 1], [0.8, 0.52, 0.2]); }
    const f = B.a, put = (x, z) => vec(n.x + Math.cos(f) * x - Math.sin(f) * z, n.y + 0.036, n.z + Math.sin(f) * x + Math.cos(f) * z), stroke = (x0, z0, x1, z1, w0, w1) => { const l = Math.hypot(x1 - x0, z1 - z0), dx = -(z1 - z0) / l, dz = (x1 - x0) / l; brass.quad(put(x0 - dx * w0, z0 - dz * w0), put(x0 + dx * w0, z0 + dz * w0), put(x1 + dx * w1, z1 + dz * w1), put(x1 - dx * w1, z1 - dz * w1), [0, 0, 1, 1], [0.85, 0.56, 0.22]); };
    stroke(-0.5, 0, 0.5, 0, 0.055, 0.015);
    for (const s of [-1, 1]) { stroke(-0.5, 0, -0.62, s * 0.3, 0.04, 0.008); stroke(-0.05, 0, 0.12, s * 0.42, 0.03, 0.008); stroke(0.12, 0, 0.32, s * 0.36, 0.026, 0.007); stroke(0.28, 0, 0.48, s * 0.24, 0.022, 0.006); }
  }
  for (let k = 0; k < 9; k++) { const a = k / 9 * TAU; wild.limbs.push(limb([at(a, 0.6, -2.4), at(a, 2.4, -1.5), at(a, B.nest - 0.4, -0.25)], [0.3, 0.2, 0.12], 7)); }
  for (let k = 0; k < (full ? 30 : 16); k++) { // woven of long withies
    const r = B.nest + (rnd() - 0.3) * 0.34, h = -0.3 + (k % 10) * 0.055 + rnd() * 0.08, a0 = back + 0.42 + rnd() * 1.2, sweep = Math.min(2 + rnd() * 2.6, back + TAU - 0.42 - a0), w = rnd() * TAU;
    timber.pole(Array.from({ length: 18 }, (_, i) => { const a = a0 + sweep * i / 17; return at(a, r + 0.09 * Math.sin(i * 1.3 + w), h + 0.06 * Math.sin(i * 1.7 + w)); }), 0.035 + rnd() * 0.03, 5, out.tone([0.9, 0.7, 0.48], 0.7));
  }
  const gap = Math.asin(1.36 / (B.nest - 0.25));
  rail(out, Array.from({ length: 33 }, (_, i) => at(back + gap + (TAU - gap * 2) * i / 32, B.nest - 0.25)), 1.02);
  for (let k = 0; k < 5; k++) { // tall crooks with lanterns, leaning in over it
    const a = back + 0.75 + k * (TAU - 1.5) / 4, p = (r, h) => at(a, r, h);
    timber.pole([p(B.nest - 0.2, -0.2), p(B.nest - 0.1, 1.6), p(B.nest - 0.5, 2.9), p(B.nest - 1.3, 3.4)], [0.075, 0.06, 0.05, 0.03], 7, DARK);
    lampAt(out.lantern(p(B.nest - 1.3, 3.4), 0.2 + (k % 2) * 0.06, 0.2 + (k % 3) * 0.2, 1.3, k === 2 ? CYAN : GOLD));
    for (let i = 0; i < 6; i++) { const f = 0.15 + i * 0.14, q = p(mix(B.nest - 0.5, B.nest - 1.3, f), mix(2.9, 3.4, f)), len = 0.35 + (i * 3 % 5) * 0.12; if (k % 2) { timber.pole([q, q.clone().add(vec(0, -0.2, 0))], 0.005, 4, ROPE); out.brass.pole([q.clone().add(vec(0, -0.2, 0)), q.clone().add(vec(0, -0.2 - len, 0))], 0.018, 7, [0.85, 0.6, 0.28]); } } // chimes
  }
  { // a round bench against the rail, and cushions on it
    const from = B.a + 0.75, seat = (a, r, h) => at(a, r, h);
    for (let k = 0; k < 12; k++) { const a = from + k * 0.1; timber.plank(seat(a + 0.095, 4.0, 0.44), seat(a + 0.095, 4.55, 0.44), seat(a, 4.55, 0.44), seat(a, 4.0, 0.44), 0.06, out.tone(PALE, 0.3)); if (k % 3 === 0) timber.beam(seat(a + 0.05, 4.05, 0.19), seat(a + 0.05, 4.5, 0.19), 0.08, 0.38, DARK); }
    for (let k = 0; k < 4; k++) { const p = seat(from + 0.15 + k * 0.29, 4.3, 0.53); out.cloth.at.makeRotationY(k * 1.3).setPosition(p); out.cloth.lathe([[0.01, -0.08], [0.2, -0.06], [0.235, 0], [0.2, 0.06], [0.01, 0.085]], 14, CLOTHS[k]); out.cloth.at.identity(); }
    for (const k of [0.15, 0.45, 0.75, 1.05]) { const p = seat(from + k, 4.3, 0); addSolid(p.x, p.z, 0.42, n.y - 0.5, n.y + 0.5); }
  }
}

/** Sparks of her light that drift upwards round the roots. */
function motes(count) {
  const rnd = random(411), g = new THREE.BufferGeometry(), at = [], kind = [];
  for (let i = 0; i < count; i++) { at.push(rnd() * TAU, 1.2 + rnd() ** 0.7 * 9.5, rnd()); kind.push(rnd(), rnd() < 0.62 ? 0 : 1); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); g.setAttribute('kind', new THREE.Float32BufferAttribute(kind, 2));
  const m = new THREE.ShaderMaterial({ uniforms: { uTime: time, uMap: { value: glowTexture() } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec2 kind; uniform float uTime; varying vec3 vC; void main(){ float h = fract(position.z + uTime * (.006 + .008 * kind.x)), a = position.x + h * 3. + uTime * .03; float r = position.y + .5 * sin(uTime * .4 + kind.x * 40.);
      vec4 p = modelViewMatrix * vec4(${t.x.toFixed(1)} + cos(a) * r, ${foot.toFixed(1)} + .3 + h * ${(t.dome - 6).toFixed(1)} + .3 * sin(uTime * .7 + kind.x * 60.), ${t.z.toFixed(1)} + sin(a) * r, 1.);
      float wink = .45 + .55 * sin(uTime * (1. + kind.x * 2.) + kind.x * 90.); vC = mix(vec3(1., .62, .25), vec3(.3, 1., .9), kind.y) * wink * wink * smoothstep(0., .04, h) * smoothstep(1., .9, h) * smoothstep(.5, 2.5, -p.z);
      gl_Position = projectionMatrix * p; gl_PointSize = min(90., (.13 + .12 * kind.x) * 900. / max(-p.z, .1)); }`,
    fragmentShader: 'uniform sampler2D uMap; varying vec3 vC; void main(){ gl_FragColor = vec4(vC * texture2D(uMap, gl_PointCoord).rgb * texture2D(uMap, gl_PointCoord).a, 1.); }' });
  const p = new THREE.Points(g, m); p.frustumCulled = false; p.matrixAutoUpdate = false;
  return p;
}
