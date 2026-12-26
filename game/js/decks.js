// The treetop town as plain numbers: where its decks, bridges and ramp are, and
// what is underfoot at any height. town.js builds what this file describes.
import { heightAt, mix } from './world.js';
import { PRAYER } from './prayer.js';
import { LIBRARY, MOTHER, OLD, RISE, WIND } from './old.js';
import { LEDGE, deepFloors } from './deep.js';
import { secretFloors } from './secrets.js';
import { isleDecks } from './isle.js';

const TAU = Math.PI * 2;
export const WIDER = 5.4;        // everything on the decks was laid out for thinner trunks; this moves it outward
export const DECK = 10.4 + WIDER; // corner to middle of a deck, metres
export const WALK = DECK - 0.5;         // how far out feet may go
export const RAIL = 0.32;        // how far inside an edge the railing stops you
export const STEP = 0.55;        // the highest step up she takes without jumping
export const BRIDGE = 1.15;      // half a bridge's width

// Five great trees in a ring, and one in the middle that carries the town hall. The southern one is a stump: ships land on it.
export const TREES = {
  pad: { x: 45.8, z: 145.6, y: 34, stump: true },
  garden: { x: 79.4, z: 133.6, y: 35.4 },
  loft: { x: RISE.x, z: RISE.z, y: 38.4 },
  stair: { x: 17, z: 89.6, y: 37.4 },
  hearth: { x: 9.8, z: 126.4, y: 35.8 },
  mosque: { x: 66.4, z: 37.9, y: 392, r: 22, stump: true, apart: true }, // north of the ring, above the clouds, on the very top of the tallest tree of all
  library: { x: OLD.library.x, z: OLD.library.z, y: LIBRARY.y, r: 24.1, apart: true, old: true }, // inside the thickest tree of all
  hall: { x: 45, z: 112, y: 35.6, r: 14, stump: true, apart: true }, // in the middle: every deck has a bridge to it
};
/** How far a tree's deck reaches. */
export const rim = t => t.r || DECK;
/** The town's trees: how thick at the foot, how tall, and the trunk's radius at a height. */
export const TRUNK = { r: 10, height: 380 };
export const trunkRadius = y => TRUNK.r * (0.34 + 0.66 * Math.pow(1 - Math.min(1, y / TRUNK.height), 1.15)) * 1.06;
/** The tree that carries the mosque would have grown to MAST metres; it is cut where the mosque stands. */
export const MAST = 640, mastRadius = y => TRUNK.r * (0.34 + 0.66 * Math.pow(1 - Math.min(1, y / MAST), 1.15)) * 1.06;
export const BRIDGES = [['pad', 'garden', 0.35], ['garden', 'loft', 0.8], ['loft', 'stair', 2.1], ['stair', 'hearth', 0.4], ['hearth', 'pad', 0.8], ['hearth', 'library', 0.6],
  ['hall', 'pad', 0.25], ['hall', 'garden', 0.5], ['hall', 'loft', 0.6], ['hall', 'stair', 0.35], ['hall', 'hearth', 0.5], ['loft', 'mosque', 1.2]]
  .map(([a, b, sag]) => {
    const p = TREES[a], q = TREES[b], length = Math.hypot(q.x - p.x, q.z - p.z);
    return { a, b, p, q, sag, length, dx: (q.x - p.x) / length, dz: (q.z - p.z) / length, from: rim(p) - 0.5, to: length - rim(q) + 0.5 }; // from and to: where its boards lie, metres from the middle of p
  });

// Nobody could climb a bridge that steep. Beside the loft's deck a stage rises between living roots, and at the top a bridge of glass leads over to the mosque.
const LAST = BRIDGES.pop();
export const LIFT = { gap: 21.5, over: LAST.length - 21.5, x: LAST.p.x + LAST.dx * 21.5, z: LAST.p.z + LAST.dz * 21.5, low: LAST.p.y, top: LAST.q.y, r: 2.15, ring: 4.6, y: LAST.p.y }; // y: where the stage is now
{
  const { dx, dz, p, q } = LAST, { x, z, low, top, gap, over, ring, r } = LIFT;
  BRIDGES.push({ a: 'loft', b: 'lift', p, q: { x, z, y: low, r, apart: true }, sag: 0, length: gap, dx, dz, from: rim(p) - 0.5, to: gap - r - 0.1, short: true });
  BRIDGES.push({ a: 'lift', b: 'mosque', p: { x, z, y: top, r: ring }, q, sag: -0.3, length: over, dx, dz, from: ring - 0.5, to: over - rim(q) + 0.5, half: 1.7, glass: true });
}

{ // the bridge to the mountain
  const p = TREES.garden, q = { ...LEDGE, apart: true }, length = Math.hypot(q.x - p.x, q.z - p.z);
  BRIDGES.splice(-2, 0, { a: 'garden', b: 'cave', p, q, sag: 0.2, length, dx: (q.x - p.x) / length, dz: (q.z - p.z) / length, from: rim(p) - 0.5, to: length - q.r + 0.7 });
}

/** Height of a bridge's boards, s metres from the middle of the tree it starts at. */
export function bridgeHeight(b, s) {
  const t = Math.min(1, Math.max(0, (s - b.from) / (b.to - b.from)));
  return mix(b.p.y, b.q.y, t) - b.sag * 4 * t * (1 - t);
}

// The mosque stands on a stone terrace on its deck: eight-sided, up a flight of steps from the side the bridge comes to.
export const TERRACE = { rise: 3, back: 8.6, apothem: 15.4, half: 2.7, steps: 12, tread: 0.38, way: Math.atan2(-LAST.dx, -LAST.dz) };
// Beside the terrace: the washing place, the walk that dries one's feet on the way to the steps, and the washroom. x and z as in the court, z towards the gate.
export const WASH = { x: 15.8, z: 8.1, r: 3.3, sill: 0.1, walk: { x: 9.6, z: 10.2, long: 3.1, half: 0.78, rise: 0.05 }, turn: Math.atan2(-0.944, 0.331), room: { x: 20.3, z: -3.4, hx: 1.9, hz: 2.6, door: 0.95, wide: 1.2, high: 2.9 } };
/** The patio reaches far out on both sides and behind the mosque; its front edge, where the bridge comes in, is where the tree's deck would end. `x` and `z` are its middle, `off` how far that lies behind the trunk. */
export const PATIO = { r: 28.4, off: 6.2 };
PATIO.x = TREES.mosque.x - Math.sin(TERRACE.way) * PATIO.off; PATIO.z = TREES.mosque.z - Math.cos(TERRACE.way) * PATIO.off; PATIO.y = TREES.mosque.y;
// The Lacewing, a winged boat, goes from the landing to the mosque and back. At each end a short pier leaves the edge at the angle `a`;
// she lies across its end, her gate towards it. `s`: how far along her course she is, `at`: the dock she lies at, or -1 under way.
export const LACE = { half: 3.75, beam: 1.28, gate: 1, wide: 0.85, pier: 1.2, x: 0, y: 0, z: 0, yaw: 0, at: 0 };
/** Half her width inside the rails, so far fore or aft of her middle. */
export const laceBeam = l => LACE.beam * Math.pow(Math.max(0, 1 - Math.pow(Math.min(1, Math.abs(l) / LACE.half), 2.9)), 0.66) * (l > 0 ? 1 : 1 - 0.08 * Math.min(1, -l / 2));
export const DOCKS = [[TREES.pad, -2.02], [PATIO, Math.PI / 4]].map(([t, a]) => {
  const half = Math.PI / 12, R = (t.r || DECK) * Math.cos(half) / Math.cos(((a / (2 * half)) % 1 + 1) % 1 * 2 * half - half), dx = Math.cos(a), dz = Math.sin(a), out = R + 0.72 + LACE.beam;
  return { a, dx, dz, R, y: t.y, X: t.x, Z: t.z, x: t.x + dx * out, z: t.z + dz * out, yaw: Math.atan2(-dz, dx), out };
});
/** From the world to the boat as she lies at a dock: how far to her left, how far forward. */
export const aboard = (d, x, z) => { const ox = x - d.x, oz = z - d.z, s = Math.sin(d.yaw), c = Math.cos(d.yaw); return [ox * c - oz * s, ox * s + oz * c]; };
/** The food stop on it, seen from the court: where its counter stands and which way that looks. */
export const GRILL = { x: -20.4, z: 4.6, face: 1.22 };
/** A place in the world, seen from the mosque's court. */
export const inCourt = (x, z) => { const s = Math.sin(TERRACE.way), c = Math.cos(TERRACE.way), dx = x - TREES.mosque.x, dz = z - TREES.mosque.z; return { x: dx * c - dz * s, z: dx * s + dz * c }; };
/** The same, seen from the middle of the washing place or the walk: x across, z along the walk. */
export const alongWalk = (q, o) => { const s = Math.sin(WASH.turn), c = Math.cos(WASH.turn), x = q.x - o.x, z = q.z - o.z; return { x: x * c - z * s, z: x * s + z * c }; };
export const inWashroom = (x, z, y) => { const R = WASH.room; if (y < TREES.mosque.y - 0.5 || y > TREES.mosque.y + 2.9) return false; const q = inCourt(x, z); return Math.abs(q.x - R.x) < R.hx && Math.abs(q.z - R.z) < R.hz; };
/** The washroom's walls: a better spot for someone of a certain girth who was at `before`, or null if this one is fine. */
export function keepWashroom(x, z, y, girth, before) {
  const R = WASH.room, m = TREES.mosque;
  if (y < m.y - 0.5 || y > m.y + 2.9 || Math.hypot(x - PATIO.x, z - PATIO.z) > PATIO.r) return null;
  const q = inCourt(x, z), b = inCourt(before.x, before.z), lx = q.x - R.x, lz = q.z - R.z, most = girth + 0.18, inX = R.hx - most, inZ = R.hz - most, gap = R.wide / 2 - girth, ajar = Math.abs(lz - R.door) < gap + 0.12;
  if (Math.abs(lx) > R.hx + girth || Math.abs(lz) > R.hz + girth) return null;
  let nx = lx, nz = lz;
  if (lx < -inX && ajar) nz = Math.max(R.door - gap, Math.min(R.door + gap, lz)); // in the doorway
  else if (Math.abs(b.x - R.x) < R.hx - 0.1 && Math.abs(b.z - R.z) < R.hz - 0.1) { nx = Math.max(-inX, Math.min(inX, lx)); nz = Math.max(-inZ, Math.min(inZ, lz)); }
  else if (R.hx - Math.abs(lx) < R.hz - Math.abs(lz)) nx = Math.sign(lx) * (R.hx + girth);
  else nz = Math.sign(lz) * (R.hz + girth);
  if (nx === lx && nz === lz) return null;
  const s = Math.sin(TERRACE.way), c = Math.cos(TERRACE.way), X = R.x + nx, Z = R.z + nz;
  return [m.x + X * c + Z * s, m.z - X * s + Z * c];
}
// The town hall in the middle of everything: eight-sided, on a low plinth, with a door to the south and one to the north.
export const HALL = { a: 5.7, walk: 7.5, step: 7.86, sill: 0.36, door: 1.15 }; // from the middle to: its walls, the edge of its porch, the edge of the step; heights; half a doorway
const eight = (x, z) => { let out = 0; for (let k = 0; k < 8; k++) out = Math.max(out, x * Math.sin(k * TAU / 8) + z * Math.cos(k * TAU / 8)); return out; };
/** A spot given from the middle of the hall, z towards the door. */
export function inHall(x, z) {
  const t = TREES.mosque, s = Math.sin(TERRACE.way), c = Math.cos(TERRACE.way), far = z - TERRACE.back;
  return { x: t.x + x * c + far * s, y: t.y + TERRACE.rise, z: t.z - x * s + far * c };
}
/** Whether a spot lies within the prayer hall, on its carpet, where nobody wears shoes. */
export const onCarpet = (x, z, y) => { if (y < TREES.mosque.y - 1) return false; const c = inCourt(x, z); return eight(c.x, c.z + TERRACE.back) < PRAYER.a - 0.1; };
/** The rack beside its door: from here to there, how deep, the height of its upper shelf, and the place that is kept for a guest. */
export const SHOES = { from: -2.52, to: -1.44, z: PRAYER.a - 0.74, high: 0.415, hers: [-1.62, PRAYER.a - 0.82] };
/** Where people sit and read in it: x, z, and which way they face. */
export const READERS = [...[2.5, -0.35, -1.9].map(a => [-3.1 + Math.sin(a) * 1.5, -2.2 + Math.cos(a) * 1.5, a + Math.PI]), [3.1, -1.6, Math.PI]];

// A ramp winds twice round the north-western tree, from the forest floor up to its deck.
export const RAMP = { tree: TREES.stair, in: DECK + 0.05, out: DECK + 2.1, from: 0.5, sweep: 5.2 + TAU, landing: 0.42, foot: 0 };
export const layRamp = () => {
  const r = (RAMP.in + RAMP.out) / 2, t = RAMP.tree;
  RAMP.foot = heightAt(t.x + Math.cos(RAMP.from) * r, t.z + Math.sin(RAMP.from) * r) + 0.04;
};
export const rampHeight = t => mix(RAMP.foot, RAMP.tree.y, Math.min(1, Math.max(0, t)));

// Above the four house trees' decks are two more floors. A stair climbs to each through an opening in its outer edge,
// two sides of the twelve wide; angles count from the first side of the opening above the main deck.
export const UPPER = { rise: 9, r: 15, cut: 11.75, in: 12.3, out: 14.1, sweep: TAU / 6, steps: 45 };
const OPENING = { stair: 8, hearth: 2, garden: 6, loft: 4 };
export const FLOORS = Object.entries(OPENING).flatMap(([name, side]) => [1, 2].map(level => {
  const tree = TREES[name], cut = (side + (level - 1) * 5) % 12;
  return { name, tree, level, cut, from: cut * TAU / 12, y: tree.y + UPPER.rise * level, start: side * TAU / 12 };
}));
/** Angle past the start of a floor's opening, 0 to a full turn. */
const past = (f, dx, dz) => ((Math.atan2(dz, dx) - f.from) % TAU + TAU) % TAU;
/** Height of the stair's treads up to a floor, at an angle past its foot. */
export const treadHeight = (f, a) => f.y - UPPER.rise + UPPER.rise * Math.min(1, Math.max(0, Math.floor(a / UPPER.sweep * UPPER.steps) + 1) / UPPER.steps);

// Houses one can walk into. a: the angle on the tree; the door looks at the trunk. floor: 0 is the main deck.
export const HOUSE = { r: 2.9, tall: 1.12, door: 0.62, reach: 15, sill: 0.065 };
const at = (tree, level, a, name, theme) => {
  const t = TREES[tree], reach = level ? HOUSE.reach - 0.4 : HOUSE.reach, base = level ? OPENING[tree] * TAU / 12 : 0;
  return { tree, level, a: a + base, name, theme, reach, x: t.x + Math.cos(a + base) * reach, y: t.y + level * UPPER.rise, z: t.z + Math.sin(a + base) * reach, in: 2.84, out: 3.14, dx: -Math.cos(a + base), dz: -Math.sin(a + base) };
};
export const HOUSES = [
  at('stair', 0, 2.62, 'Dorrin', 'rope'), at('stair', 0, 3.55, 'Sefa', 'letters'),
  at('hearth', 0, 2.42, 'Maren', 'wool'), at('hearth', 0, 4.42, 'Isa', 'kitchen'),
  at('garden', 0, 0.15, 'Ilva', 'garden'), at('garden', 0, 1.15, 'Wren', 'music'),
  at('loft', 0, -0.35, 'Teo', 'stars'), at('loft', 0, 0.6, 'Bram', 'carving'), at('loft', 0, 5.13, 'Osk', 'harbour'),
  at('stair', 1, 4.35, 'Tea room', 'tea'), at('hearth', 1, 4.35, 'Book nook', 'books'), at('garden', 1, 4.35, 'Looms', 'loom'), at('loft', 1, 4.35, 'Games', 'games'),
  at('stair', 2, 6.0, 'Map room', 'maps'), at('hearth', 2, 6.0, 'Star loft', 'stars'), at('garden', 2, 6.0, 'Seed store', 'garden'), at('loft', 2, 6.0, 'Treasury', 'treasure'),
];
/** The house at a spot, counting its walls; y is where the feet are. */
export const houseAt = (x, z, y, more = 0) => HOUSES.find(h => y > h.y - 1.2 && y < h.y + 4.6 && Math.hypot(x - h.x, z - h.z) < h.out + more);
/** Where the doorway is seen from the middle of the house: how far towards the trunk, and how far to the side. */
const doorway = (h, x, z) => { const ox = x - h.x, oz = z - h.z; return { on: ox * h.dx + oz * h.dz, side: -ox * h.dz + oz * h.dx }; };
/** Keeps someone of a certain girth out of the walls, on the side they were (`inside`): gives a better spot, or null if this one is fine. */
export function keepOut(x, z, y, girth, inside) {
  const h = houseAt(x, z, y, girth);
  if (!h) return null;
  const ox = x - h.x, oz = z - h.z, d = Math.hypot(ox, oz) || 1e-3;
  if (d < h.in - girth) return null;
  const { on, side } = doorway(h, x, z), half = HOUSE.door;
  if (on > 0 && Math.abs(side) < half) {
    const s = Math.max(girth - half, Math.min(half - girth, side)) - side;
    return Math.abs(s) < 1e-4 ? null : [x - h.dz * s, z + h.dx * s];
  }
  const r = inside ? h.in - girth : h.out + girth;
  return [h.x + ox / d * r, h.z + oz / d * r];
}
/** True where a wall or roof would stand in the camera's way, seen from inside or outside. */
export function walled(x, y, z, inside) {
  const h = houseAt(x, z, y, 0.15);
  if (inside) {
    const near = h === inside, d = near ? Math.hypot(x - h.x, z - h.z) : 9;
    if (d < h?.in - 0.22) return y > inside.y + 2.62 + (h.in - d) * 0.5;
    const { on, side } = doorway(inside, x, z);
    return !(on > 0 && Math.abs(side) < HOUSE.door - 0.12 && y < inside.y + 2);
  }
  if (!h) return false;
  const { on, side } = doorway(h, x, z);
  return !(on > 0 && Math.abs(side) < HOUSE.door - 0.12 && y < h.y + 2);
}

const surfaces = [...deepFloors, ...secretFloors, ...isleDecks];
for (const f of FLOORS) {
  const { x, z } = f.tree, half = TAU / 24;
  surfaces.push({
    x, z, r: UPPER.r, at(dx, dz, inset) {
      const d = Math.hypot(dx, dz), a = past(f, dx, dz);
      if (d > UPPER.r - 0.5 - inset) return null;
      if (a < UPPER.sweep) return d * Math.cos(a % (2 * half) - half) < UPPER.cut - inset ? f.y : null;
      if (d > UPPER.cut - inset && (TAU - a) * d < inset) return null; // the drop where the opening starts
      return d > UPPER.out - inset && (a - UPPER.sweep) * d < inset ? null : f.y;
    },
  });
  surfaces.push({
    x, z, r: UPPER.out, at(dx, dz, inset) {
      const d = Math.hypot(dx, dz), a = past(f, dx, dz);
      return d > UPPER.in + inset && d < UPPER.out - inset && a < UPPER.sweep + 0.04 ? treadHeight(f, a) : null;
    },
  });
}
for (const h of HOUSES) surfaces.push({ x: h.x, z: h.z, r: h.in + 0.1, at: () => h.y + HOUSE.sill }); // its walls hold her, not a railing
for (const t of Object.values(TREES)) if (!t.old && t !== TREES.mosque) {
  surfaces.push({ x: t.x, z: t.z, r: rim(t), at: (dx, dz, inset) => Math.hypot(dx, dz) < rim(t) - 0.5 - inset ? t.y : null });
}
surfaces.push({ x: PATIO.x, z: PATIO.z, r: PATIO.r, at: (dx, dz, inset) => { // twelve-sided, right up to its railing
  let out = 0;
  for (let k = 0; k < 12; k++) out = Math.max(out, dx * Math.cos((k + 0.5) * TAU / 12) + dz * Math.sin((k + 0.5) * TAU / 12));
  return out < PATIO.r * Math.cos(TAU / 24) - 0.42 - inset ? PATIO.y : null;
} });
for (const b of BRIDGES) {
  surfaces.push({
    x: (b.p.x + b.q.x) / 2, z: (b.p.z + b.q.z) / 2, r: b.length / 2, at(dx, dz, inset) {
      const s = dx * b.dx + dz * b.dz + b.length / 2, side = Math.abs(dz * b.dx - dx * b.dz);
      return side < (b.half || BRIDGE) - inset * 0.75 && s > b.from - 1.3 && s < b.to + (!b.short ? 1.3 : LIFT.y === LIFT.low ? 1 : -inset) ? bridgeHeight(b, s) : null;
    },
  });
}
surfaces.push({ x: TREES.hall.x, z: TREES.hall.z, r: 9, at: (dx, dz) => { const out = eight(dx, dz); return out < HALL.walk ? TREES.hall.y + HALL.sill : out < HALL.step ? TREES.hall.y + HALL.sill / 2 : null; } });
DOCKS.forEach((d, k) => surfaces.push({ x: d.x, z: d.z, r: LACE.half + 2.6, at(dx, dz, inset) { // the pier, and the boat while she is there
  const [o, l] = aboard(d, dx + d.x, dz + d.z), here = LACE.at === k;
  if (here && l > -1.75 + inset * 0.5 && l < 2.5 - inset * 0.5 && Math.abs(o) < laceBeam(l) - inset * 0.8) return d.y; // between the bench and the bar in the bow
  const n = LACE.gate, side = Math.abs(l - n), far = here ? -LACE.beam + 0.6 : -LACE.beam - 0.06 - inset;
  return side < (o > -LACE.beam - 0.02 ? LACE.wide : LACE.pier) - inset * 0.7 && o > -d.out + d.R - 1.7 && o < far ? d.y : null;
} }));
surfaces.push({ x: LIFT.x, z: LIFT.z, r: LIFT.r, at: (dx, dz, inset) => Math.hypot(dx, dz) < LIFT.r - inset ? LIFT.y : null });
surfaces.push({ x: LIFT.x, z: LIFT.z, r: LIFT.ring, at(dx, dz, inset) { // the landing at the top, round the opening it comes up through
  const d = Math.hypot(dx, dz);
  return d < LIFT.ring - 0.1 - inset && (LIFT.y === LIFT.top || d > LIFT.r + inset) ? LIFT.top : null;
} });
surfaces.push({
  x: TREES.mosque.x, z: TREES.mosque.z, r: TREES.mosque.r + 4, at(dx, dz, inset) { // its back corners stand out past the round deck
    const { rise, back, apothem, half, steps, tread, way } = TERRACE, s = Math.sin(way), c = Math.cos(way), x = dx * c - dz * s, z = dx * s + dz * c + back, base = TREES.mosque.y;
    const out = eight(x, z);
    if (out < apothem - inset) return base + rise;
    const down = Math.floor((z - apothem) / tread) + 1;
    if (Math.abs(x) > half - inset || down < -1 || down >= steps) return null;
    return base + rise * (1 - Math.max(0, down) / steps);
  },
});
surfaces.push({
  x: TREES.mosque.x, z: TREES.mosque.z, r: TREES.mosque.r, at(dx, dz) {
    const q = inCourt(dx + TREES.mosque.x, dz + TREES.mosque.z), { room: R, walk: W, sill } = WASH, base = TREES.mosque.y;
    if (q.x < 4) return null;
    if (Math.abs(q.x - R.x) < R.hx + 0.1 && Math.abs(q.z - R.z) < R.hz + 0.1) return base + sill;
    const p = alongWalk(q, WASH);
    if (eight(p.x, p.z) < WASH.r + 0.22) return base + sill;
    const w = alongWalk(q, W);
    return Math.abs(w.x) < W.half + 0.05 && Math.abs(w.z) < W.long ? base + W.rise : null;
  },
});
surfaces.push({
  x: RAMP.tree.x, z: RAMP.tree.z, r: RAMP.out, at(dx, dz, inset, y) {
    const d = Math.hypot(dx, dz);
    if (d > RAMP.out - inset || d < DECK - 2) return null;
    const turn = ((Math.atan2(dz, dx) - RAMP.from) % TAU + TAU) % TAU;
    for (let a = turn + TAU * Math.floor(RAMP.sweep / TAU); a > -0.01; a -= TAU) { // from the top turn down
      const h = a > RAMP.sweep + RAMP.landing - inset / d ? null : a > RAMP.sweep - 0.02 ? RAMP.tree.y : d > RAMP.in + inset ? rampHeight(a / RAMP.sweep) : null;
      if (h !== null && h <= y) return h;
    }
    return null;
  },
});

// The Great Library: a floor and two galleries joined by stairs, a porch, a balcony, and what lies behind one bookcase.
{
  const { x, z } = OLD.library, L = LIBRARY, S = L.stair, Q = L.secret, y = L.y;
  const spot = (dx, dz) => { const d = Math.hypot(dx, dz), t = L.door - Math.atan2(dz, dx); return [d, Math.atan2(Math.sin(t), Math.cos(t)), dx * Math.cos(L.door) + dz * Math.sin(L.door), dx * Math.sin(L.door) - dz * Math.cos(L.door)]; };
  const over = (t, from) => ((t - from) % TAU + TAU) % TAU; // how far past an angle
  surfaces.push({ x, z, r: L.back + 5, at(dx, dz, inset, h) {
    const [d, t, on, side] = spot(dx, dz);
    if (d < L.r) {
      const q = over(t, Q.from);
      if (d > S.in - 0.15 - inset && q < Q.sweep + Q.end) return null; // the hidden stair
      if (d > S.in - 0.15 && (TAU - q) * d < inset && !LIBRARY.open) return null;
      return y;
    }
    if (on > 0) return on < 25.2 && Math.abs(side) < (on < 22.8 ? 1.7 : 2.6) - inset ? y : null;
    return Math.abs(side) < (on > -22.6 ? 1.7 : 6 - inset) && d < L.back - inset ? y : null;
  } });
  L.floors.forEach((up, k) => {
    const wells = L.stairs.filter(s => s[1] === k - 1).map(s => s[0]);
    if (k) surfaces.push({ x, z, r: L.r, at(dx, dz, inset) {
      const [d, t] = spot(dx, dz);
      if (d < L.ring + inset || d > L.r) return null;
      for (const w of wells) {
        const a = over(t, w);
        if (d > S.in - inset && a < S.sweep) return null;
        if (d > S.in - inset && (TAU - a) * d < inset) return null;
      }
      return y + up;
    } });
  });
  for (const [from, k] of L.stairs) surfaces.push({ x, z, r: S.out + 0.4, at(dx, dz, inset) {
    const [d, t] = spot(dx, dz), a = over(t, from);
    return d > S.in + inset && d < S.out + 0.35 - inset && a < S.sweep + 0.04 ? y + L.floors[k] + 4.6 * Math.min(1, (Math.floor(a / S.sweep * S.steps) + 1) / S.steps) : null;
  } });
  surfaces.push({ x, z, r: L.r, at(dx, dz, inset) { // down behind the bookcase
    const [d, t] = spot(dx, dz), a = over(t, Q.from), steps = 25, low = y - Q.deep;
    if (d > S.in + inset * 0.6 && d < S.out + 0.3 - inset && a < Q.sweep + Q.end - inset * 0.5 / d && LIBRARY.open) return Math.max(low, y - Q.deep * (Math.floor(a / Q.sweep * steps) + 1) / steps);
    const c = Q.from + Q.sweep + Q.end / 2, on = d * Math.cos(t - c), side = Math.abs(d * Math.sin(t - c));
    return d < Q.room - inset || (on > 0 && on < S.in + 0.4 && side < 0.92 - inset * 0.8) ? low : null;
  } });
}
// The way that winds up inside another tree, to a balcony on its bark.
{
  const t = OLD.well, W = WIND, end = W.up / W.turn * TAU, exit = t.doors[2].a;
  surfaces.push({ x: t.x, z: t.z, r: 19, at(dx, dz, inset, y) {
    const d = Math.hypot(dx, dz), a = Math.atan2(dz, dx), on = dx * Math.cos(exit) + dz * Math.sin(exit), side = Math.abs(dx * Math.sin(exit) - dz * Math.cos(exit)), top = t.level + W.up;
    if (top <= y && on > W.in + inset && side < 1.25 - inset * 0.7 && on < 13.5) return top;
    if (top <= y && on > 11.6 && side < 3.6 - inset && on < 16.4 - inset) return top;
    if (d < W.in + inset || d > t.room) return null;
    const turn = ((a - W.from) % TAU + TAU) % TAU;
    for (let q = turn + TAU * 2; q > -0.01; q -= TAU) {
      const h = q > end + W.landing - inset / d ? null : t.level - 0.1 + (W.up + 0.1) * Math.min(1, q / end);
      if (h !== null && h <= y) return h;
    }
    return null;
  } });
}

// The way up inside the Skymother, the gallery at its end, the window over the falls, and the bough.
{
  const t = MOTHER, W = t.ramp, B = t.bough, L = t.look, top = t.level + t.up, cb = Math.cos(B.a), sb = Math.sin(B.a), cl = Math.cos(L.a), sl = Math.sin(L.a), low = t.level + L.up;
  surfaces.push({ x: t.x, z: t.z, r: B.to + B.nest, at(dx, dz, inset, y) {
    const d = Math.hypot(dx, dz), on = dx * cb + dz * sb, side = dz * cb - dx * sb;
    let best = null;
    const take = h => { if (h <= y && (best === null || h > best)) best = h; };
    if (on > W.in + inset && on < B.from + 3 && Math.abs(side) < 1.4 - inset * 0.7) take(top);
    if (on > B.from && on < B.to && Math.abs(side - B.side(on)) < B.half - inset) take(B.high(on));
    if (Math.hypot(dx + t.x - B.tip.x, dz + t.z - B.tip.z) < B.nest - 0.4 - inset) take(B.tip.y);
    { const o = dx * cl + dz * sl, s = Math.abs(dz * cl - dx * sl);
      if (o > W.in + inset && s < 1.3 - inset * 0.7 && o < 32) take(low);
      if (o > 27 && s < L.half - inset && o < L.to - inset) take(low); }
    if (d > W.in + inset && d < t.room + 0.2) {
      const turn = ((W.from - Math.atan2(dz, dx)) % TAU + TAU) % TAU;
      for (let q = turn; q < W.end + W.gallery; q += TAU) take(q < W.end ? t.level + 0.04 + W.rise(q) : q > W.end + W.gallery - inset / d ? -Infinity : top);
    }
    return best === -Infinity ? null : best;
  } });
}

// Round the light that lifts: the painted room and the nest. While she is carried there is no floor in the middle.
for (const [y, r, rail] of [[RISE.mid, RISE.den, 0], [RISE.top, RISE.nest - 0.35, 1]]) surfaces.push({
  x: RISE.x, z: RISE.z, r, at: (dx, dz, inset) => { const d = Math.hypot(dx, dz); return d > r - inset * rail || (RISE.riding && d < RISE.hole + 0.25) ? null : y; },
});

/** The highest deck at this spot that is not above `y`; -Infinity if there is none. */
export function deckAt(x, z, y = Infinity, inset = 0) {
  let best = -Infinity;
  for (const s of surfaces) {
    const dx = x - s.x, dz = z - s.z;
    if (dx * dx + dz * dz > s.r * s.r) continue;
    const h = s.at(dx, dz, inset, y);
    if (h !== null && h <= y && h > best) best = h;
  }
  return best;
}

const every = Object.values(TREES).filter(t => !t.old), ring = every.filter(t => !t.apart);
function edgeGap(x, z) {
  let best = 1e9, inside = false;
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length], bx = b.x - a.x, bz = b.z - a.z;
    const t = Math.min(1, Math.max(0, ((x - a.x) * bx + (z - a.z) * bz) / (bx * bx + bz * bz)));
    best = Math.min(best, Math.hypot(x - a.x - bx * t, z - a.z - bz * t));
    if ((a.z > z) !== (b.z > z) && x < a.x + (z - a.z) / bz * bx) inside = !inside;
  }
  const { p, q, length, dx, dz } = LAST, s = Math.min(length, Math.max(0, (x - p.x) * dx + (z - p.z) * dz));
  best = Math.min(best, Math.hypot(x - p.x - dx * s, z - p.z - dz * s) - 6, Math.hypot(x - q.x, z - q.z) - rim(q) - 6); // here the crowns of small trees would be at eye level
  return { best, inside };
}
/** True where a tree would crowd the town: close to a deck or bridge, or inside the ring if `within`. */
export function crowdsTown(x, z, gap, within) {
  const e = edgeGap(x, z);
  return (within && e.inside) || e.best < gap || every.some(t => Math.hypot(t.x - x, t.z - z) < gap + 9 + WIDER + rim(t) - DECK);
}
