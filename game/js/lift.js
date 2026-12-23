// The way up to the high mosque: three living roots wind round each other from the loft's deck to the
// top of the wood, and a round stage of tile rides up between them. From where it stops, a bridge with
// a floor of glass leads to the gate, between two walls of water full of fish and coral.
import * as THREE from 'three';
import { BRIDGES, LIFT, TREES, bridgeHeight, mastRadius, trunkRadius } from './decks.js';
import { rooted } from './forest.js';
import { NOISE_GLSL, byHour, patch } from './shading.js';
import { FISH_GLSL, fishShape } from './fish.js';
import { addSolid, clamp, mix, noise, random, smooth } from './world.js';
import { Kit, vec } from './kit.js';
import { turned } from './mosque.js';

const TAU = Math.PI * 2, PALE = [0.88, 0.79, 0.65], GOLD = [1, 0.72, 0.3], WHITE = [1, 1, 1], ROOT = [0.92, 0.7, 0.5], OAKEN = [2.5, 1.55, 0.95];
const TANK = { from: 4.95, to: 12.35, half: 4.3, lane: 2.06, top: 3.2, floor: -2.5, under: -0.34 }; // along the bridge from the middle of the lift, to each side, up and down from the deck; the lane one walks in, and how far below it the water begins
const span = BRIDGES.at(-1), way = Math.atan2(span.dz, span.dx);

/** Everything about it that stands still goes into the yard; what moves is added to the scene. */
export function addLift(scene, yard, pool, quality) {
  const { stone, tile, gold, timber } = yard, rnd = random(909), { low, top, r: R, ring } = LIFT;
  const frame = new THREE.Matrix4().makeBasis(vec(span.dx, 0, span.dz), vec(0, 1, 0), vec(-span.dz, 0, span.dx)).setPosition(LIFT.x, top, LIFT.z); // x along the bridge, z to its right
  const world = p => p.clone().applyMatrix4(frame), shine = (p, power) => pool(world(p), power);
  yard.place(frame);

  // -- the roots, and hoops that hold them; the gap between two of them faces the deck below and the bridge above
  const winds = TAU * (5 + 5 / 6), rise = top - low, foot = low - 5, girdle = 2.62;
  const root = (k, y) => { const a = Math.PI + (k + 0.5) / 3 * TAU + (y - low) / rise * winds; return vec(Math.cos(a) * girdle, y - top, Math.sin(a) * girdle); };
  for (let k = 0; k < 3; k++) {
    const path = [], n = Math.round(rise * (quality.town < 1 ? 0.36 : 0.6));
    for (let i = 0; i <= n; i++) path.push(root(k, mix(foot, top - 0.42, i / n)).add(vec((rnd() - 0.5) * 0.09, 0, (rnd() - 0.5) * 0.09)));
    timber.pole(path, path.map((_, i) => 0.34 + 0.07 * Math.sin(i * 0.9 + k) + 0.12 * (1 - i / n)), 8, ROOT);
    for (const s of [0, 2.4]) timber.pole(Array.from({ length: n * 2 }, (_, i) => { const y = mix(foot, top, i / n / 2), q = root(k, y), a = y * 1.1 + s; return q.add(vec(Math.cos(a) * 0.38, 0, Math.sin(a) * 0.38)); }), 0.06, 4, [0.7, 0.62, 0.4]);
    for (let y = low + 3 + k * 1.4; y < top - 3; y += y < low + 14 || y > top - 22 ? 5 : 12) {
      yard.lantern(root(k, y).multiplyScalar(1).add(vec(0, -0.1, 0)).multiply(vec(1.13, 1, 1.13)), 0.13, 0.25, false);
      const q = root(k, y - 0.6).multiply(vec(1.13, 1, 1.13)).setY(y - top - 0.55); if (y < low + 9 || y > top - 9) shine(q, 0.8); yard.haloAt(q);
    }
    for (let y = low - 2; y < top - 1; y += 3) if (rnd() < 0.72) yard.bush(root(k, y).multiply(vec(1.12, 1, 1.12)), 0.34 + rnd() * 0.34, 5, rnd() < 0.5 ? 1 : 0);
    for (const y of [low, top]) { const q = world(root(k, y)); addSolid(q.x, q.z, 0.36, y - 0.5, y + 3); }
  }
  const hoop = (y, r, thick, kit = gold, colour = GOLD) => kit.pole(Array.from({ length: 36 }, (_, i) => vec(Math.cos(i / 36 * TAU) * r, y - top, Math.sin(i / 36 * TAU) * r)), thick, 6, colour, { closed: true });
  for (let y = low + 7; y < top - 3; y += 12) hoop(y, girdle + 0.02, 0.06);
  hoop(low - 0.12, R + 0.14, 0.07);
  // Arms from the loft's trunk.
  for (const y of [low - 4, 58, 92, 130, 170, 215, 262, 310, 352]) {
    hoop(y, girdle, 0.16, timber, ROOT);
    for (const s of [-1, 1]) timber.pole([vec(-LIFT.gap + rooted(TREES.loft, Math.atan2(LIFT.z - TREES.loft.z, LIFT.x - TREES.loft.x) + s * 0.2, y - 3.2, trunkRadius(y - 3)) - 0.6, y - top - 3.2, s * 2.4), vec(-LIFT.gap * 0.5, y - top - 0.9, s * 2.5), vec(-girdle * 0.6, y - top, s * girdle * 0.8)], [0.34, 0.25, 0.17], 7, ROOT);
  }

  // -- the landing at the top: a ring of pale stone on ribs that open like a flower
  const annulus = (r0, r1) => { const s = new THREE.Shape().absarc(0, 0, r1, 0, TAU); s.holes.push(new THREE.Path().absarc(0, 0, r0, 0, TAU, true)); return s; };
  const flat = y => new THREE.Matrix4().makeRotationX(-Math.PI / 2).setPosition(0, y, 0);
  stone.add(new THREE.ExtrudeGeometry(annulus(R + 0.05, ring), { depth: 0.34, bevelEnabled: false, curveSegments: 40 }), flat(-0.34), PALE);
  tile.add(new THREE.ShapeGeometry(annulus(R + 0.35, ring - 0.45), 40), flat(0.012), WHITE, 0.9);
  hoop(top - 0.17, ring + 0.03, 0.09);
  for (let k = 0; k < 14; k++) {
    const a = (k + 0.5) / 14 * TAU, at = (r, y) => vec(Math.cos(a) * r, y, Math.sin(a) * r);
    timber.pole([at(girdle, -6.5), at(girdle + 0.35, -3.6), at(ring - 0.9, -1.4), at(ring - 0.2, -0.3)], [0.1, 0.17, 0.15, 0.1], 7, ROOT);
  }
  const open = 0.44, plain = quality.town < 1, posts = plain ? 42 : 58;
  /** A moulding drawn along a line of points: profile is [across, up] from the inside round to the outside. */
  const moulding = (kit, points, profile, colour) => {
    const side = points.map((p, i) => { const d = points[Math.min(points.length - 1, i + 1)].clone().sub(points[Math.max(0, i - 1)]); return vec(-d.z, 0, d.x).normalize(); });
    const at = (i, [q, y]) => points[i].clone().addScaledVector(side[i], q).add(vec(0, y, 0));
    let u = 0;
    for (let i = 1; i < points.length; i++) {
      const long = points[i].distanceTo(points[i - 1]); let v = 0;
      for (let k = 1; k < profile.length; k++) { const w = Math.hypot(profile[k][0] - profile[k - 1][0], profile[k][1] - profile[k - 1][1]); kit.quad(at(i - 1, profile[k - 1]), at(i, profile[k - 1]), at(i, profile[k]), at(i - 1, profile[k]), [u, v, u + long, v + w], colour); v += w; }
      u += long;
    }
  };
  const HANDRAIL = [[0.06, 0.84], [0.075, 0.865], [0.075, 0.885], [0.11, 0.905], [0.115, 0.94], [0.085, 0.975], [0.045, 0.99], [-0.045, 0.99], [-0.085, 0.975], [-0.115, 0.94], [-0.11, 0.905], [-0.075, 0.885], [-0.075, 0.865], [-0.06, 0.84], [0.06, 0.84]];
  const PLINTH = [[0.13, 0], [0.13, 0.055], [0.1, 0.075], [-0.1, 0.075], [-0.13, 0.055], [-0.13, 0]];
  /** Turned balusters between a foot and a moulded rail, with a thread of gold let into the top. */
  const balustrade = (points, count) => {
    moulding(stone, points, HANDRAIL, PALE); moulding(stone, points, PLINTH, PALE);
    gold.pole(points.map(p => p.clone().add(vec(0, 0.99, 0))), 0.017, 5, GOLD);
    const run = [0]; for (let i = 1; i < points.length; i++) run.push(run[i - 1] + points[i].distanceTo(points[i - 1]));
    for (let k = 0; k < count; k++) {
      const d = run.at(-1) * (k + 0.5) / count, i = Math.min(points.length - 1, Math.max(1, run.findIndex(v => v >= d))), p = points[i - 1].clone().lerp(points[i], (d - run[i - 1]) / (run[i] - run[i - 1]));
      turned(stone, p, [[0.066, 0.075], [0.066, 0.115], [0.044, 0.135], [0.036, 0.16], [0.06, 0.215], [0.078, 0.29], [0.072, 0.37], [0.046, 0.5], [0.032, 0.63], [0.034, 0.7], [0.054, 0.722], [0.036, 0.744], [0.05, 0.78], [0.066, 0.81], [0.066, 0.86]], plain ? 7 : 11, PALE);
    }
  };
  /** The square post a balustrade ends on, with a gilded bud. */
  const pier = p => {
    const box = (w, h, y) => stone.add(new THREE.BoxGeometry(w, h, w), new THREE.Matrix4().makeTranslation(p.x, p.y + y + h / 2, p.z), PALE);
    box(0.34, 0.1, 0); box(0.3, 0.04, 0.1); box(0.25, 0.84, 0.14); box(0.3, 0.035, 0.98); box(0.35, 0.06, 1.015);
    turned(stone, p, [[0.13, 1.075], [0.075, 1.1], [0.06, 1.13]], 12, PALE);
    turned(gold, p, [[0.06, 1.13], [0.1, 1.17], [0.115, 1.23], [0.09, 1.3], [0.04, 1.36], [0.004, 1.45]], plain ? 10 : 16, GOLD);
  };
  balustrade(Array.from({ length: 49 }, (_, i) => { const a = mix(open, TAU - open, i / 48); return vec(Math.cos(a) * (ring - 0.16), 0, Math.sin(a) * (ring - 0.16)); }), posts);
  const torch = (x, z, h = 0) => {
    turned(stone, vec(x, h, z), [[0.2, 0], [0.2, 0.14], [0.12, 0.22], [0.1, 1.15], [0.2, 1.28], [0.2, 1.34], [0.05, 1.35]], 8, PALE);
    const p = vec(x, h + 1.56, z);
    yard.lantern(p.clone().add(vec(0, 0.42, 0)), 0.19, 0.12, false);
    yard.haloAt(p); shine(p, 0.9);
  };

  // -- the bridge: a kerb and a balustrade on each side, ribs of gold, and glass between
  const a0 = ring - 0.3, a1 = span.to + 0.4, high = s => bridgeHeight(span, s) - top, half = span.half, n = 26;
  const along = Array.from({ length: n + 1 }, (_, i) => mix(a0, a1, i / n));
  for (const s of [-1, 1]) {
    for (let i = 0; i < n; i++) stone.beam(vec(along[i], high(along[i]) - 0.08, s * (half + 0.16)), vec(along[i + 1] + 0.01, high(along[i + 1]) - 0.08, s * (half + 0.16)), 0.36, 0.3, PALE);
    for (const [x0, x1] of [[4.2, TANK.from - 0.06], [TANK.to + 0.06, a1]]) {
      const line = Array.from({ length: 5 }, (_, i) => { const x = mix(x0, x1, i / 4); return vec(x, high(x) + 0.06, s * (half + 0.2)); });
      balustrade(line, Math.max(2, Math.round((x1 - x0) / 0.3)));
    }
    pier(vec(4.15, 0, s * (half + 0.2))); pier(vec(a1, high(a1), s * (half + 0.2)));
    yard.cedar.pole(along.map(x => vec(x, high(x) - 0.08, s * (half + 0.35))), 0.045, 5, [0.42, 0.33, 0.29]);
    torch(a1 - 0.75, s * (half + 0.75), high(a1 - 0.75) - 0.1);
    for (let x = a0; x < a1 + 0.3; x += 0.42) { const q = world(vec(x, 0, s * (half + 0.3))); addSolid(q.x, q.z, 0.2, top - 0.6, top + 1.5); }
  }
  for (let i = 0; i <= 8; i++) { const x = mix(a0 + 0.2, a1 - 0.2, i / 8); gold.beam(vec(x, high(x) - 0.03, -half), vec(x, high(x) - 0.03, half), 0.07, 0.06, GOLD); }
  gold.pole(along.map(x => vec(x, high(x) - 0.03, 0)), 0.025, 4, GOLD);

  // -- the tank's frame: a stone bed on two beams, and gold along every edge
  const { from, to, half: W, lane: C, top: T, floor: F } = TANK;
  stone.beam(vec(from - 0.12, F - 0.2, 0), vec(to + 0.12, F - 0.2, 0), 2 * W + 0.3, 0.4, PALE);
  tile.beam(vec(from - 0.14, F - 0.2, 0), vec(to + 0.14, F - 0.2, 0), 2 * W + 0.34, 0.26, WHITE);
  const many = quality.town < 1 ? 10 : 18;
  /** A moulded bar: a square rod with a lip above and below, and a row of little buds along the top if it is crowned. */
  const rail = (a, b, crowned = false) => {
    gold.beam(a, b, 0.075, 0.1, GOLD); for (const q of [-0.052, 0.052]) gold.beam(a.clone().add(vec(0, q, 0)), b.clone().add(vec(0, q, 0)), 0.115, 0.022, GOLD);
    if (!crowned) return;
    const n = Math.round(a.distanceTo(b) / 0.42);
    for (let k = 0; k < n; k++) turned(gold, a.clone().lerp(b, (k + 0.5) / n).add(vec(0, 0.06, 0)), [[0.022, 0], [0.012, 0.018], [0.036, 0.05], [0.03, 0.075], [0.001, 0.13]], many < 12 ? 6 : 9, GOLD);
  };
  /** A slender column with foot, ring, capital, and a finial over the top bar. */
  const column = (foot, k = 1) => {
    const h = T - foot.y, r = 0.042 * k;
    turned(gold, foot, [[r * 2.1, 0], [r * 2.1, 0.05], [r * 1.5, 0.075], [r * 1.7, 0.11], [r, 0.15], [r, h * 0.5 - 0.05], [r * 1.5, h * 0.5 - 0.03], [r * 1.5, h * 0.5 + 0.03], [r, h * 0.5 + 0.05], [r * 0.95, h - 0.3], [r * 1.5, h - 0.28], [r * 1.05, h - 0.25], [r * 1.4, h - 0.16], [r * 2.2, h - 0.085], [r * 2.2, h - 0.05]], many, GOLD);
    if (k === 1) turned(gold, vec(foot.x, T + 0.06, foot.z), [[0.075, 0], [0.08, 0.03], [0.035, 0.06], [0.03, 0.1], [0.085, 0.17], [0.075, 0.23], [0.025, 0.3], [0.001, 0.44]], many, GOLD);
  };
  /** Pointed arches hung under the top bar between a and b, with a bead at each spring. */
  const lancets = (a, b, count) => {
    const w = a.distanceTo(b) / count, go = b.clone().sub(a).normalize(), rise = Math.min(0.62, w * 0.5), foot = T - 0.08 - rise;
    for (let k = 0; k < count; k++) {
      const m = a.clone().addScaledVector(go, (k + 0.5) * w), half_ = w / 2 - 0.02, side = s => Array.from({ length: 9 }, (_, i) => { const q = i / 8; return vec(m.x, foot + rise * Math.sin(q * 1.35) / Math.sin(1.35), m.z).addScaledVector(go, s * half_ * (1 - q ** 2.1 * 0.62 - q * 0.38)); });
      for (const s of [-1, 1]) gold.pole(side(s), 0.019, 6, GOLD);
      if (k) { const p = a.clone().addScaledVector(go, k * w); turned(gold, vec(p.x, foot - 0.1, p.z), [[0.001, -0.05], [0.028, 0], [0.036, 0.04], [0.02, 0.08], [0.03, 0.12]], 8, GOLD); gold.pole([vec(p.x, foot, p.z), vec(p.x, T, p.z)], 0.016, 6, GOLD); }
    }
  };
  for (const s of [-1, 1]) {
    { // glazed tiles from outside, as high as the sand lies within
      const h = 0.3 - F, face = (wide, turn, x, z) => { stone.add(new THREE.BoxGeometry(wide, h, 0.08), new THREE.Matrix4().makeRotationY(turn).setPosition(x, F + h / 2, z), PALE); const out = vec(Math.sin(turn) * 0.045, 0, Math.cos(turn) * 0.045); tile.add(new THREE.PlaneGeometry(wide - 0.1, h - 0.1), new THREE.Matrix4().makeRotationY(turn).setPosition(x + out.x, F + h / 2, z + out.z), WHITE, 0.9); };
      face(to - from, s > 0 ? 0 : Math.PI, (from + to) / 2, s * (W + 0.03));
      for (const [x, a] of [[from - 0.03, -Math.PI / 2], [to + 0.03, Math.PI / 2]]) face(W - C, a, x, s * (W + C) / 2);
      gold.beam(vec(from - 0.05, 0.3, s * (W + 0.03)), vec(to + 0.05, 0.3, s * (W + 0.03)), 0.12, 0.05, GOLD);
      for (const x of [from - 0.03, to + 0.03]) gold.beam(vec(x, 0.3, s * C), vec(x, 0.3, s * W), 0.12, 0.05, GOLD);
    }
    rail(vec(from - 0.05, F, s * W), vec(to + 0.05, F, s * W)); rail(vec(from - 0.05, T, s * W), vec(to + 0.05, T, s * W), true); rail(vec(from - 0.05, T, s * C), vec(to + 0.05, T, s * C), true);
    for (const x of [from, to]) {
      if (s > 0) rail(vec(x, F, -W), vec(x, F, W));
      rail(vec(x, T, s * C), vec(x, T, s * W), true); lancets(vec(x, 0, s * C), vec(x, 0, s * W), 2);
      column(vec(x, 0, s * C));
    }
    for (const x of [from, mix(from, to, 1 / 3), mix(from, to, 2 / 3), to]) column(vec(x, 0.3, s * W), x === from || x === to ? 1 : 0.8);
    for (let k = 0; k < 3; k++) lancets(vec(mix(from, to, k / 3), 0, s * W), vec(mix(from, to, (k + 1) / 3), 0, s * W), 1);
    lancets(vec(from, 0, s * C), vec(to, 0, s * C), 4);
    timber.pole([vec(1.95, -9.2, s * 1.75), vec(from - 0.6, F - 1.9, s * 2.4), vec(mix(from, to, 0.5), F - 0.7, s * 2.7), vec(to + 1, F - 1.9, s * 2.4), vec(LIFT.over - mastRadius(top - 10) + 0.4, -10, s * 1.8)], [0.4, 0.42, 0.4, 0.44, 0.5], 8, OAKEN);
    timber.beam(vec(from - 0.5, F - 0.66, s * 2.7), vec(LIFT.over - mastRadius(top - 5) + 0.3, F - 0.66, s * 2.7), 0.4, 0.56, OAKEN); // two long beams that run on into the great trunk
    for (const x of [from + 0.6, to - 0.6]) timber.pole([vec(x, F - 1.75, s * 2.4), vec(x, F - 0.3, s * 2.8)], 0.17, 6, OAKEN);
  for (const [y, r] of [[-8.9, 0.3], [-9.5, 0.3]]) timber.pole(Array.from({ length: 28 }, (_, i) => vec(Math.cos(i / 28 * TAU) * 2.62, y, Math.sin(i / 28 * TAU) * 2.62)), r, 8, OAKEN, { closed: true }); // the collar they start from
  }
  for (let k = 0; k < 4; k++) { // pointed arches of gold over the lane, two with a lantern
    const x = mix(from, to, k / 3), R = C * 1.45, c = R - C, end = Math.acos(c / R), curve = Array.from({ length: 13 }, (_, i) => { const a = end * i / 12; return [c - Math.cos(a) * R, T + Math.sin(a) * R]; });
    for (const s of [-1, 1]) gold.pole(curve.map(([z, y]) => vec(x, y, z * s)), 0.045, 6, GOLD);
    const tip = vec(x, curve.at(-1)[1], 0);
    turned(gold, tip, [[0.1, -0.1], [0.12, 0], [0.03, 0.12], [0.07, 0.2], [0.004, 0.42]], 10, GOLD);
    if (k % 3) { yard.lantern(tip, 0.2, 0.7, false); const p = tip.clone().add(vec(0, -1, 0)); yard.haloAt(p); shine(p, 1); }
  }
  for (const x of [from + 1.5, to - 1.5]) for (const s of [-1, 1]) { yard.lantern(vec(x, F - 0.4, s * 2), 0.2, 0.5, false); shine(vec(x, F - 1.2, s * 2), 1.4); }
  yard.place(new THREE.Matrix4());
  const tank = aquarium(scene, frame, quality, high, a0, a1);

  // -- the stage that rides up and down
  const moving = new THREE.Group(), kits = { tile: new Kit(3), gold: new Kit(4), stone: new Kit(5) };
  kits.stone.add(new THREE.CylinderGeometry(R, R - 0.25, 0.26, 40), new THREE.Matrix4().makeTranslation(0, -0.135, 0), PALE);
  kits.tile.add(new THREE.CircleGeometry(R - 0.12, 40), flat(0.004), WHITE, 0.9);
  for (const [r, y, t] of [[R - 0.05, 0, 0.05], [R - 0.25, -0.28, 0.06], [0.7, 0.012, 0.018]]) kits.gold.pole(Array.from({ length: 40 }, (_, i) => vec(Math.cos(i / 40 * TAU) * r, y, Math.sin(i / 40 * TAU) * r)), t, 6, GOLD, { closed: true });
  for (const side of [Math.PI / 2, -Math.PI / 2]) { // a low rail on the sides one does not leave by
    const arc = Array.from({ length: 13 }, (_, i) => { const a = side + (i / 12 - 0.5) * 1.5; return vec(Math.cos(a) * (R - 0.1), 0.94, Math.sin(a) * (R - 0.1)); });
    kits.gold.pole(arc, 0.035, 6, GOLD);
    for (let i = 0; i < 13; i += 2) kits.gold.pole([arc[i].clone().setY(0), arc[i]], 0.022, 5, GOLD);
  }
  kits.gold.pole([vec(0, -0.3, 0), vec(0, -0.75, 0), vec(0, -1.15, 0)], [0.5, 0.16, 0.01], 12, GOLD);
  moving.matrixAutoUpdate = true;
  moving.rotation.y = -way;
  moving.position.set(LIFT.x, LIFT.y, LIFT.z);
  scene.add(moving);
  return {
    /** Called by the town once its materials are at hand. */
    dress(mats) { for (const k in kits) { const m = new THREE.Mesh(kits[k].geometry(), mats[k]); m.receiveShadow = true; m.castShadow = k === 'stone'; moving.add(m); } },
    update(dt, eye) { moving.position.y = LIFT.y; tank.show(Math.hypot(eye.x - LIFT.x, eye.z - LIFT.z, (eye.y - top) * 0.6) < (quality.town < 1 ? 70 : 130), eye.y > 150); },
  };
}

/** Carries whoever steps onto the stage, and comes when it is wanted. */
export function createLift(player, look) {
  const { low, top } = LIFT, turnTo = (now, end, k) => now + Math.atan2(Math.sin(end - now), Math.cos(end - now)) * k;
  let v = 0, wait = 0, spent = false, goal = low, note = 0, tone = 0;
  const move = (dt, most) => {
    const left = goal - LIFT.y, want = Math.sign(left) * Math.min(most, 0.35 + Math.sqrt(9 * Math.abs(left)));
    v += (want - v) * (1 - Math.exp(-(Math.abs(v) > Math.abs(want) ? 9 : 1.7) * dt));
    LIFT.y += v * dt;
    if (Math.abs(goal - LIFT.y) < 0.02 || (goal - LIFT.y) * left < 0) { LIFT.y = goal; v = 0; return true; }
    return false;
  };
  const lift = {
    on: false,
    /** True while she is carried; walking is left alone then. */
    step(dt, input, chime, posing) {
      const p = player.at, d = Math.hypot(p.x - LIFT.x, p.z - LIFT.z);
      if (!lift.on) {
        if (d > 2.5) spent = false;
        const docked = LIFT.y === low || LIFT.y === top;
        if (docked && !spent && d < 1.5 && Math.abs(p.y - LIFT.y) < 0.5 && player.grounded) {
          if ((wait += dt) < 0.45) return false;
          lift.on = true; wait = 0; note = 0; tone = 0;
          goal = LIFT.y === low ? top : low;
        } else {
          wait = 0;
          if (d < 30 && d > 2.45) { const near = Math.abs(p.y - low) < 4 ? low : Math.abs(p.y - top) < 5 ? top : null; if (near !== null) goal = near; }
          if (LIFT.y !== goal) move(dt, 60);
          return false;
        }
      }
      if (d > 7 || Math.abs(p.y - LIFT.y) > 6) { lift.on = false; return false; } // taken elsewhere
      const there = move(dt, 24), k = 1 - Math.exp(-1.6 * dt);
      p.y = LIFT.y;
      p.x += (LIFT.x - p.x) * k; p.z += (LIFT.z - p.z) * k;
      player.v.set(0, 0, 0); player.rise = 0; player.grounded = true;
      const face = Math.PI / 2 - way + (goal === top ? 0 : Math.PI);
      if (!posing && Math.abs(goal - LIFT.y) < 40) { player.yaw = turnTo(player.yaw, face, k * 0.8); if (!input.lookX) look.yaw = turnTo(look.yaw, face, k * 0.8); }
      if ((tone -= dt) < 0) { tone = 0.62; chime?.(note++, goal === top ? 1 : -1); }
      if (there) { lift.on = false; spent = true; }
      return true;
    },
  };
  return lift;
}

/** Sand, rock and coral, weed that sways, shoals of fish, bubbles, and the water that holds them. */
function aquarium(scene, frame, quality, high, a0, a1) {
  const { from, to, half: W, lane: C, top: T, floor: F, under: U } = TANK, rnd = random(77), fine = quality.town < 1 ? 0.55 : 1, group = new THREE.Group(), bright = { value: 1 };
  group.matrixAutoUpdate = false;
  group.matrix.copy(frame);
  byHour(k => { bright.value = mix(0.62, 0.95, k); });
  const lo = `vec3(${from.toFixed(2)}, ${F.toFixed(2)}, ${(-W).toFixed(2)})`, hi = `vec3(${to.toFixed(2)}, ${T.toFixed(2)}, ${W.toFixed(2)})`, inverse = frame.clone().invert();
  const lane = [`vec3(${(from - 1).toFixed(2)}, ${U.toFixed(2)}, ${(-C).toFixed(2)})`, `vec3(${(to + 1).toFixed(2)}, ${(T + 9).toFixed(2)}, ${C.toFixed(2)})`];
  // How far one looks through water to a spot.
  const WET = /* glsl */`
    varying vec3 vIn; uniform float uTime, uBright; uniform mat4 uTank; ${NOISE_GLSL}
    float within(vec3 eye, vec3 d, vec3 lo, vec3 hi){ vec3 a = (lo - eye) / d, b = (hi - eye) / d, p = min(a, b), q = max(a, b);
      return max(0., clamp(min(q.x, min(q.y, q.z)), 0., 1.) - clamp(max(p.x, max(p.y, p.z)), 0., 1.)); }
    float wet(vec3 at){ vec3 eye = (uTank * vec4(cameraPosition, 1.)).xyz, d = at - eye; // all of the tank but the lane through it
      return max(within(eye, d, ${lo}, ${hi}) - within(eye, d, ${lane[0]}, ${lane[1]}), 0.) * length(d); }
    vec3 deepen(vec3 c, vec3 at){ float w = wet(at), down = (${T.toFixed(2)} - at.y) / ${(T - F).toFixed(2)};
      vec3 sea = mix(vec3(.05, .55, .62), vec3(.01, .17, .33), down);
      return mix(c * mix(vec3(1.), vec3(.35, .85, .95), 1. - exp(-w * .16)), sea, 1. - exp(-w * .085)) * uBright; }
    float caustic(vec2 p){ float t = uTime * .5; vec2 q = p * 1.5 + vec2(vnoise(p * 1.7 + t), vnoise(p * 1.7 - t + 9.)) * 1.3;
      float a = 1. - abs(vnoise(q + t * .6) * 2. - 1.), b = 1. - abs(vnoise(q * 1.7 - t * .7 + 5.) * 2. - 1.); return pow(a, 5.) * .9 + pow(b, 6.) * .7; }`;
  const uniforms = shader => { shader.uniforms.uBright = bright; shader.uniforms.uTank = { value: inverse }; };
  const living = (key, vertex, extra = '', head = '', paint = '') => patch(new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }), key, shader => {
    uniforms(shader);
    shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vIn, vFace; uniform float uTime; ${extra}\n#ifndef USE_ENVMAP\nattribute vec3 normal2;\n#endif`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvFace = normal2;\n${vertex}\nvIn = transformed;`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vFace;\n${WET}\n${head}`)
      .replace('#include <opaque_fragment>', `
        vec3 n = normalize(vFace), sight = normalize((uTank * vec4(cameraPosition, 1.)).xyz - vIn); float gloss = 0.; if (${key === 'reef' ? 'false' : 'dot(n, sight) < 0.'}) n = -n;
        ${paint}
        float up = n.y * .5 + .5, glint = caustic(vIn.xz + vIn.y * .3) * smoothstep(-.1, .7, n.y);
        float wetly = pow(max(dot(n, normalize(sight + vec3(.25, .95, .1))), 0.), 26.) * gloss, edge_ = pow(1. - abs(dot(n, sight)), 3.) * gloss;
        outgoingLight = deepen(diffuseColor.rgb * (mix(vec3(.10, .22, .34), vec3(.8, .86, .8), up * up) + vec3(.55, .62, .52) * glint + vec3(.1, .22, .26) * edge_) + vec3(.55, .7, .7) * wetly, vIn);
        #include <opaque_fragment>`);
  });
  const finish = (kit, material) => { const g = kit.geometry(); g.setAttribute('normal2', g.attributes.normal); const m = new THREE.Mesh(g, material); m.frustumCulled = false; group.add(m); return m; };

  // -- the reef
  const reef = new Kit(8), weed = new Kit(9), aside = z => smooth(C - 0.35, C + 0.45, Math.abs(z)), bed = (x, z) => F + 0.28 + 0.2 * Math.sin(x * 0.9 + 1) * Math.cos(z * 0.8) + 0.1 * Math.sin(x * 2.3 + z * 1.7) + aside(z) * (2.25 + 0.25 * Math.sin(x * 1.3 + z) + 0.75 * smooth(C + 0.7, W, Math.abs(z))), roof = z => (Math.abs(z) < C + 0.12 ? U - 0.12 : T - 0.3), into = (v, a, b) => clamp(v, a, b);
  const nx = 40, nz = 64, parts = []; // sand 0, rock 1, brain coral 2, branches 3, fans 4
  const mark = part => { while (parts.length < reef.count) parts.push(part); };
  reef.sheet((u, v) => { const x = mix(from + 0.03, to - 0.03, u), z = mix(-W + 0.03, W - 0.03, v); return vec(x, bed(x, z), z); }, nx, nz, [0.95, 0.76, 0.47]);
  for (const s of [-1, 1]) { // the sand as one sees it through the outer glass
    reef.sheet((u, v) => { const x = mix(from + 0.03, to - 0.03, s > 0 ? u : 1 - u), z = s * (W - 0.03); return vec(x, mix(F, bed(x, z), v), z); }, nx, 6, [0.5, 0.4, 0.27]);
    reef.sheet((u, v) => { const z = mix(-W + 0.03, W - 0.03, s > 0 ? 1 - u : u), x = s > 0 ? to - 0.03 : from + 0.03; return vec(x, mix(F, bed(x, z), v), z); }, nz, 6, [0.5, 0.4, 0.27]);
  }
  mark(0);
  const blob = (x, y, z, r, colour, squash = 0.7, craggy = true) => {
    const s = rnd() * 9, g = new THREE.IcosahedronGeometry(1, fine > 0.8 ? 7 : 5), p = g.attributes.position, nm = g.attributes.normal, q = vec(), a = vec(), b = vec(), c = vec(), X = vec();
    const lump = (x, y, z) => (noise(x * 1.3 + s, y * 1.3 + z) - 0.5) * 0.55 + (noise(z * 1.7 - s, x * 1.7 + y * 0.6) - 0.5) * 0.4 + (craggy ? (noise(x * 3.7 + z, y * 3.7 + s) - 0.5) * 0.3 - 0.1 * Math.abs(noise(z * 4.1 + s, y * 4.1 - x) - 0.5) : 0);
    const on = (d, out) => { d.normalize(); const k = r * (1 + lump(d.x, d.y, d.z)); return out.set(d.x * k, d.y * k * squash, d.z * k); };
    for (let i = 0; i < p.count; i++) {
      q.fromBufferAttribute(p, i).normalize(); X.set(-q.z, 0.3 - q.y * 0.2, q.x).cross(q).normalize(); const Y = vec().crossVectors(q, X), e = 0.02;
      on(q.clone(), a); on(q.clone().addScaledVector(X, e), b); on(q.clone().addScaledVector(Y, e), c); // its normal from its own bumps, round and not faceted
      p.setXYZ(i, a.x, a.y, a.z); b.sub(a).cross(c.sub(a)).normalize(); nm.setXYZ(i, b.x, b.y, b.z);
    }
    reef.add(g, new THREE.Matrix4().makeRotationY(s).setPosition(x, y, z), colour);
  };
  const HUES = [[0.95, 0.28, 0.32], [1, 0.52, 0.16], [0.85, 0.3, 0.72], [0.98, 0.76, 0.3], [0.5, 0.36, 0.95], [0.3, 0.85, 0.62]];
  const coral = (x, z, size, colour) => { // branches that fork and fork again
    const grow = (at, dir, long, thick, left) => {
      const end = at.clone().addScaledVector(dir, long);
      if (end.y > roof(end.z) || Math.abs(end.z) > W - 0.12 || (at.y > U - 0.12 && Math.abs(end.z) < C + 0.12) || end.x < from + 0.12 || end.x > to - 0.12) return;
      reef.pole([at, at.clone().lerp(end, 0.5).add(vec((rnd() - 0.5) * 0.05, 0, (rnd() - 0.5) * 0.05)), end], [thick, thick * 0.85, thick * 0.72], 6, left ? colour : colour.map(c => mix(c, 1, 0.45)));
      if (left) for (let k = 0; k < (left > 1 ? 3 : 2); k++) grow(end, dir.clone().add(vec((rnd() - 0.5) * 1.5, 0.25 + rnd() * 0.3, (rnd() - 0.5) * 1.5)).normalize(), long * (0.62 + rnd() * 0.25), thick * 0.7, left - 1);
    };
    for (let k = 0; k < 3; k++) grow(vec(x, bed(x, z) - 0.05, z), vec((rnd() - 0.5) * 0.9, 1, (rnd() - 0.5) * 0.9).normalize(), size, size * 0.17, fine > 0.8 ? 3 : 2);
  };
  const place = () => [into(mix(from, to, rnd()), from + 0.5, to - 0.5), rnd() < 0.82 ? (rnd() < 0.5 ? -1 : 1) * mix(C + 0.45, W - 0.45, rnd()) : mix(-C + 0.4, C - 0.4, rnd())];
  for (let k = 0; k < 18; k++) { const [x, z] = place(), r = 0.22 + rnd() * 0.26; blob(x, bed(x, z) + r * 0.15, z, r, [0.34 + rnd() * 0.14, 0.32, 0.36], 0.75); }
  mark(1);
  for (let k = 0; k < 18; k++) { const [x, z] = place(), r = 0.13 + rnd() * 0.2; blob(x, bed(x, z) + r * 0.4, z, r, HUES[k % 6], 0.85, false); }
  mark(2);
  for (let k = 0; k < Math.round(36 * fine); k++) { const [x, z] = place(); coral(x, z, 0.2 + rnd() * 0.2, HUES[(k * 5 + 1) % 6]); }
  mark(3);
  for (let k = 0; k < 9; k++) { // fans
    const [x, z] = place(), turn = rnd() * 3, size = 0.35 + rnd() * 0.35, c = HUES[(k + 2) % 6], y = bed(x, z);
    for (let i = 0; i < 13; i++) { const a = (i / 12 - 0.5) * 2.1, at = (v, w = 0) => vec(x + Math.sin(a * v + w) * v * size * Math.cos(turn), y + Math.cos(a * v + w) * v * size * 1.15, z + Math.sin(a * v + w) * v * size * Math.sin(turn)); reef.pole([at(0), at(0.35), at(0.7, 0.03), at(1)], [0.03, 0.022, 0.016, 0.01], 4, c); }
    for (const v of [0.45, 0.65, 0.85]) reef.pole(Array.from({ length: 13 }, (_, i) => { const a = (i / 12 - 0.5) * 2.1 * v; return vec(x + Math.sin(a) * v * size * Math.cos(turn), y + Math.cos(a) * v * size * 1.15, z + Math.sin(a) * v * size * Math.sin(turn)); }), 0.009, 4, c);
  }
  mark(4);
  finish(reef, living('reef', 'vKind = kind; vSelf = position;', 'attribute float kind; varying float vKind; varying vec3 vSelf;', `varying float vKind; varying vec3 vSelf;
    float h3(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
    float n3(vec3 p){ vec3 i = floor(p), f = p - i; f = f * f * (3. - 2. * f); vec2 o = vec2(0., 1.);
      return mix(mix(mix(h3(i), h3(i + o.yxx), f.x), mix(h3(i + o.xyx), h3(i + o.yyx), f.x), f.y), mix(mix(h3(i + o.xxy), h3(i + o.yxy), f.x), mix(h3(i + o.xyy), h3(i + 1.), f.x), f.y), f.z); }
    float maze(vec3 p){ return abs(fract((n3(p * 8.5) + .35 * n3(p * 17. + 5.)) * 5.) - .5) * 2.; }
    float cups(vec3 p){ vec3 i = floor(p), f = p - i - .5 - .3 * (vec3(h3(i), h3(i + 3.7), h3(i + 9.1)) - .5); return length(f); }
    float high_(vec3 p, float k){ // how far the grown things stand out from their shape
      if (k < .5) return .011 * sin(p.x * 11. + 4. * n3(p * 1.4) + p.z * 5.) + .004 * n3(p * 47.);
      if (k < 1.5) return .06 * n3(p * 6.) + .03 * n3(p * 15.) + .012 * n3(p * 43.);
      if (k < 2.5) return .013 * smoothstep(.1, .75, maze(p));
      return .006 * smoothstep(.42, .2, cups(p * 44.)) + .004 * n3(p * 30.); }`, `
        { vec3 p = vSelf; float k = vKind, far = distance((uTank * vec4(cameraPosition, 1.)).xyz, vIn), near_ = 1. - smoothstep(5., 11., far);
          if (near_ > 0.) { vec3 sx = dFdx(p), sy = dFdy(p), r1 = cross(sy, n), r2 = cross(n, sx); float det = dot(sx, r1), h = high_(p, k); vec2 g = clamp(vec2(high_(p + sx, k) - h, high_(p + sy, k) - h) * near_, -length(sx) * 1.5, length(sx) * 1.5); n = normalize(abs(det) * n - sign(det) * (g.x * r1 + g.y * r2)); }
          vec3 c = diffuseColor.rgb;
          if (k < .5) { c *= (.86 + .2 * n3(p * 2.3)) * (.8 + .4 * n3(p * 63.)); c = mix(c, vec3(.95, .9, .82), .7 * smoothstep(.83, .87, n3(p * 31. + 7.))); c = mix(c, vec3(.35, .22, .16), .6 * smoothstep(.84, .87, n3(p * 27. + 40.))); } // bits of shell in the sand
          else if (k < 1.5) { float m = n3(p * 3.1), f = n3(p * 17.); c *= (.55 + .9 * f) * (.8 + .5 * m); c = mix(c, vec3(.62, .17, .34) * (.6 + .7 * f), .8 * smoothstep(.56, .66, n3(p * 2.6 + 7.) + .12 * (f - .5))); c = mix(c, vec3(.16, .36, .1) * (.5 + f), .75 * smoothstep(.55, .72, n3(p * 3.7 + 21.) * .8 + .3 * n.y)); c = mix(c, vec3(.85, .55, .16), .8 * smoothstep(.72, .76, n3(p * 5.3 + 60.))); } // rose crusts, weed on top, sponges
          else if (k < 2.5) { float w = smoothstep(.1, .75, maze(p)); c = mix(c * vec3(.42, .46, .5), mix(c, vec3(1., .95, .8), .2) * 1.08, w) * (.75 + .5 * n3(p * 4.)); }
          else if (k < 3.5) { float o = cups(p * 44.); c *= .78 + .4 * n3(p * 21.); c = mix(c, mix(c, vec3(1., .97, .85), .7), smoothstep(.42, .25, o) * (1. - smoothstep(.02, .06, fwidth(p.x) * 6.))); }
          else c *= .7 + .6 * n3(p * 38.);
          diffuseColor.rgb = c; gloss = k < .5 ? 0. : .16; }`)).geometry.setAttribute('kind', new THREE.Float32BufferAttribute(parts, 1));
  for (let k = 0; k < Math.round(50 * fine); k++) { // ribbons of weed in tufts
    const [cx, cz] = place(), tall = 0.6 + rnd() ** 2 * 2.6, green = rnd() < 0.7 ? [0.16, 0.62, 0.24] : [0.6, 0.3, 0.16];
    for (let b = 0; b < 6; b++) {
      const x = into(cx + (rnd() - 0.5) * 0.4, from + 0.2, to - 0.2), z = into(cz + (rnd() - 0.5) * 0.4, -W + 0.2, W - 0.2), a = rnd() * TAU, h = Math.max(0.1, Math.min(tall * (0.6 + rnd() * 0.5), roof(z) - bed(x, z))), w = 0.035 + rnd() * 0.03, y = bed(x, z) - 0.05;
      const full = v => w * (0.3 + 0.7 * smooth(0, 0.25, v)) * (1 - smooth(0.55, 1, v)) + 0.002, curl = rnd() * 6, lie = 0.12 + rnd() * 0.2, b_ = a + 1.57; // it narrows at both ends, folds along its rib, and its rim is frilled
      weed.sheet((u, v) => { const k = (u - 0.5) * 2, out = k * full(v), up_ = Math.abs(k) * full(v) * (0.45 + 0.4 * Math.sin(v * 34 + curl + k)) + lie * h * v * v * 0.5; return vec(x + Math.cos(a) * out + Math.cos(b_) * up_, y + v * h, z + Math.sin(a) * out + Math.sin(b_) * up_); }, 2, fine > 0.8 ? 16 : 10, green.map(c => c * (0.7 + rnd() * 0.5)), { uv: [1, 1], tile: 1 });
    }
  }
  finish(weed, living('weed', `{ float up = max(position.y - (abs(position.z) > ${C.toFixed(2)} ? .1 : ${(F + 0.3).toFixed(2)}), 0.); transformed.x += (sin(uTime * .8 + position.x * 1.3 + up * 1.1) * .11 + sin(uTime * 1.7 + position.z * 3. + up * 2.) * .035) * up; transformed.z += cos(uTime * .7 + position.z * 1.1 + up) * .05 * up; } vLeaf = uv;`, 'varying vec2 vLeaf;', 'varying vec2 vLeaf;', `
      float k_ = abs(vLeaf.x - .5) * 2., rib = smoothstep(.16, .05, k_), vein = .5 + .5 * sin((vLeaf.y * 60. - k_ * 5.) * 6.28318 * .5); vein = mix(vein, .5, smoothstep(.4, 1.4, fwidth(vLeaf.y * 190.)));
      diffuseColor.rgb *= (.55 + .75 * vLeaf.y) * (.82 + .3 * vein); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.7, 1.45, .8), rib * .6 + .35 * smoothstep(.75, 1., k_)); gloss = .35;`));

  // -- the fish: one shape, bent and coloured for each, every one on a round of its own
  const shoal = new THREE.InstancedBufferGeometry(), many = Math.round(126 * fine), shape = fishShape(fine > 0.8), forms = [], FORMS = [[1.05, 1.1], [1.5, 0.82], [1.75, 0.75], [0.72, 0.85], [0.98, 0.95], [0.95, 1.15]];
  shoal.index = shape.index;
  for (const k of ['position', 'uv', 'color']) shoal.setAttribute(k, shape.attributes[k]);
  shoal.setAttribute('normal2', shape.attributes.normal);
  const rounds = [], drift = [], one = [], two = [];
  const KINDS = [[[1, 0.36, 0.04], [1, 0.95, 0.85], 3, 0.36], [[0.05, 0.25, 0.95], [1, 0.85, 0.1], 0, 0.34], [[1, 0.8, 0.08], [0.06, 0.06, 0.1], 5, 0.4], [[0.75, 0.86, 0.95], [0.2, 0.75, 0.9], 1, 0.24], [[0.95, 0.2, 0.45], [1, 0.7, 0.8], 0, 0.3], [[1, 0.95, 0.9], [0.95, 0.24, 0.06], 7, 0.95]];
  for (let i = 0; i < many; i++) {
    const big = i < 6, group_ = Math.floor(i / 9), kind = KINDS[big ? 5 : group_ % 5], s = kind[3] * (0.85 + rnd() * 0.35), g = random(300 + group_), school = !big && group_ % 3 > 0;
    const below = big ? i === 5 : group_ % 6 === 5, wall = (big ? i % 2 : group_ % 2) ? 1 : -1; // a few under the floor, the others in the walls, where one sees them eye to eye
    const rx = big ? 2.3 + rnd() * 0.6 : 0.9 + g() * 1.9, rz = below ? 0.8 + g() * 0.6 : big ? 0.4 : 0.25 + g() * 0.4, cx = mix(from + rx + 0.6, to - rx - 0.6, big ? rnd() : g()), cz = below ? 0 : wall * mix(C + rz + 0.32, W - rz - 0.32, big ? 0.5 : g()), cy = below ? U - 0.85 : big ? 1.1 + rnd() * 1.2 : mix(0.75, T - 0.45, g());
    rounds.push(cx + (rnd() - 0.5) * 0.4, below ? cy + (rnd() - 0.5) * 0.6 : into(cy + (rnd() - 0.5) * 0.7, 0.55, T - 0.35), cz + (rnd() - 0.5) * 0.24, s);
    drift.push(rx, rz, (school ? g() * 6 + (i % 9) * 0.17 : rnd() * TAU), (g() < 0.5 ? -1 : 1) * (big ? 0.2 : 0.32 + 0.2 * g()));
    one.push(...kind[0]); two.push(...kind[1], kind[2]); { const [h, w] = FORMS[KINDS.indexOf(kind)]; forms.push(h, w, (i * 0.618) % 1); }
  }
  for (const [name, list, size] of [['round', rounds, 4], ['drift', drift, 4], ['one', one, 3], ['two', two, 4], ['form', forms, 3]]) shoal.setAttribute(name, new THREE.InstancedBufferAttribute(new Float32Array(list), size));
  shoal.instanceCount = many;
  const fish = new THREE.Mesh(shoal, living('fish', `
      float s = round.w, t = drift.z + uTime * drift.w, bob = sin(uTime * .37 + drift.z * 3.);
      vec3 mid = vec3(round.x + cos(t) * drift.x, round.y + bob * .16, round.z + sin(t) * drift.y);
      vec2 on = normalize(vec2(-sin(t) * drift.x, cos(t) * drift.y) * sign(drift.w));
      float beat = sin(uTime * (7. - s * 4.) + drift.z * 9. - position.x * -5.) * .11 * smoothstep(.25, -.6, position.x);
      vec3 q = position * vec3(1., form.xy), face_ = normalize(normal2 / vec3(1., form.xy)); if (uv.x > 3.) q.yz += vec2(sin(uTime * 7. + drift.z * 11.) * .05, sin(uTime * 7. + drift.z * 11. + 1.) * sign(q.z) * .03) * uv.y; q.z += beat; q *= s;
      transformed = mid + vec3(on.x * q.x - on.y * q.z, q.y, on.y * q.x + on.x * q.z);
      vFace = vec3(on.x * face_.x - on.y * face_.z, face_.y, on.y * face_.x + on.x * face_.z);
      vBody = position; vPart = uv; vOne = one; vTwo = two; vOwn = form.z;`, 'attribute vec4 round, drift, two; attribute vec3 one, form; varying vec3 vBody, vOne; varying vec2 vPart; varying vec4 vTwo; varying float vOwn;',
    `varying vec3 vBody, vOne; varying vec2 vPart; varying vec4 vTwo; varying float vOwn;\n${FISH_GLSL}`, 'float cut; diffuseColor.rgb = fishCoat(vBody, vPart, vOne, vTwo.xyz, vTwo.w, vOwn, gloss, cut); if (cut < .5) discard;'));
  fish.frustumCulled = false;
  group.add(fish);

  // -- bubbles
  const nb = Math.round(150 * fine), bub = new THREE.BufferGeometry(), starts = [];
  for (let i = 0; i < nb; i++) { const c = random(900 + i % 7); starts.push(mix(from + 0.6, to - 0.6, c()) + (rnd() - 0.5) * 0.14, rnd(), (i % 7 === 6 ? 0.6 : (i % 7 % 2 ? 1 : -1) * mix(C + 0.4, W - 0.4, c())) + (rnd() - 0.5) * 0.14); }
  bub.setAttribute('position', new THREE.Float32BufferAttribute(starts, 3));
  const bubbles = new THREE.Points(bub, patch(new THREE.PointsMaterial({ size: 0.05, transparent: true, depthWrite: false }), 'bubbles', shader => {
    uniforms(shader);
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime; varying float vRise;').replace('#include <begin_vertex>', `vRise = fract(position.y + uTime * (.09 + .05 * fract(position.y * 17.)));
      vec3 transformed = vec3(position.x + sin(vRise * 21. + position.y * 40.) * .05, (abs(position.z) > ${C.toFixed(2)} ? mix(0., ${T.toFixed(2)}, vRise) : mix(${(F + 0.3).toFixed(2)}, ${U.toFixed(2)}, vRise)), position.z + cos(vRise * 17.) * .05);`)
      .replace('gl_PointSize = size;', 'gl_PointSize = size * (.5 + fract(position.y * 31.));');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uBright;').replace('#include <opaque_fragment>', `
      float r = length(gl_PointCoord - .5) * 2.; if (r > 1.) discard;
      outgoingLight = vec3(.75, 1., 1.) * uBright * (.35 + smoothstep(.55, .95, r) + smoothstep(.35, .1, length(gl_PointCoord - vec2(.35, .32))));
      diffuseColor.a = .75 * (1. - smoothstep(.9, 1., r));
      #include <opaque_fragment>`);
  }));
  bubbles.frustumCulled = false;
  group.add(bubbles);

  // -- the water itself: what one looks through, seen on the far walls of the tank; then its skin, the glass and the floor of the bridge
  const clear = (key, options, body_) => patch(new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, ...options }), key, shader => {
    uniforms(shader);
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vIn;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvIn = position;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\n${WET}`).replace('#include <opaque_fragment>', `${body_}\n#include <opaque_fragment>`);
  });
  const box = new THREE.BoxGeometry(to - from, T - F, 2 * W).translate((from + to) / 2, (T + F) / 2, 0);
  const volume = new THREE.Mesh(box, clear('tank-water', { side: THREE.BackSide }, `outgoingLight = deepen(vec3(.02, .3, .38), vIn); diffuseColor.a = 1. - exp(-wet(vIn) * .2);`));
  const sheen = `vec3 eye = (uTank * vec4(cameraPosition, 1.)).xyz, d = normalize(vIn - eye);`;
  const panes = new Kit(12), pane4 = (...c) => panes.quad(...c.map(q => vec(...q)), [0, 0, 1, 1], WHITE);
  for (const s of [-1, 1]) {
    const [x0, x1] = s > 0 ? [from, to] : [to, from];
    pane4([x0, F, s * W], [x1, F, s * W], [x1, T, s * W], [x0, T, s * W]);
    pane4([x1, U, s * C], [x0, U, s * C], [x0, T, s * C], [x1, T, s * C]);
    pane4([x0, T, s * W], [x1, T, s * W], [x1, T, s * C], [x0, T, s * C]);
    const x = s > 0 ? to : from; // the ends
    for (const [z0, z1, top] of [[-W, -C, T], [-C, C, U], [C, W, T]]) { const [a, b] = s > 0 ? [z1, z0] : [z0, z1]; pane4([x, F, a], [x, F, b], [x, top, b], [x, top, a]); }
  }
  const glass = new THREE.Mesh(panes.geometry(), clear('tank-glass', {}, `${sheen}
      vec3 n = normalize(cross(dFdx(vIn), dFdy(vIn))); float edge = pow(1. - abs(dot(n, d)), 4.);
      float skin = step(${(T - 0.01).toFixed(2)}, vIn.y), ripple = caustic(vIn.xz * .8);
      outgoingLight = mix(vec3(.55, .85, .95), vec3(.4, .85, .92) * (.4 + .8 * ripple), skin) * uBright; diffuseColor.a = mix(.04 + .4 * edge, .07 + .25 * ripple + .4 * edge, skin);`));
  const floor = new Kit(11), n = 26, half = span.half;
  floor.sheet((u, v) => { const x = mix(a0 + 0.1, a1, u); return vec(x, high(x) - 0.005, mix(half, -half, v)); }, n, 1, WHITE);
  const pane = new THREE.Mesh(floor.geometry(), clear('glass-floor', { side: THREE.DoubleSide }, `${sheen}
      float edge = pow(1. - abs(d.y), 3.), streak = smoothstep(.55, .8, vnoise(vec2(vIn.x * .9 + vIn.z * .8, vIn.z * .2 + 3.))), joint = smoothstep(.03, .0, abs(fract(vIn.x / 1.1 + .5) - .5));
      outgoingLight = mix(vec3(.45, .8, .85), vec3(.95, .85, .75), edge) * uBright; diffuseColor.a = .05 + .3 * edge + .06 * streak + .2 * joint;`));
  volume.renderOrder = 1; bubbles.renderOrder = 2; glass.renderOrder = 3; pane.renderOrder = 4;
  group.add(volume, glass, pane);
  scene.add(group);
  group.updateMatrixWorld(true);
  return { show(on, up) { group.visible = on || up; for (const m of [fish, bubbles]) m.visible = on; } };
}
