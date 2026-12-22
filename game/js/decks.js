// The treetop town as plain numbers: where its decks, bridges and ramp are, and
// what is underfoot at any height. town.js builds what this file describes.
import { heightAt, mix } from './world.js';

const TAU = Math.PI * 2;
export const WIDER = 5.4;        // everything on the decks was laid out for thinner trunks; this moves it outward
export const DECK = 10.4 + WIDER; // corner to middle of a deck, metres
export const WALK = DECK - 0.5;         // how far out feet may go
export const RAIL = 0.32;        // how far inside an edge the railing stops you
export const STEP = 0.55;        // the highest step up she takes without jumping
export const BRIDGE = 1.15;      // half a bridge's width

// Five great trees in a ring round the glade. The southern one is a stump: ships land on it.
export const TREES = {
  pad: { x: 46, z: 154, y: 34, stump: true },
  garden: { x: 88, z: 139, y: 35.4 },
  loft: { x: 88, z: 88, y: 38.4 },
  stair: { x: 10, z: 84, y: 37.4 },
  hearth: { x: 1, z: 130, y: 35.8 },
  mosque: { x: 66, z: 36, y: 41.4, r: 22, stump: true, apart: true }, // north of the ring and above it, on a cut tree of its own
};
/** How far a tree's deck reaches. */
export const rim = t => t.r || DECK;
/** The town's trees: how thick at the foot, how tall, and the trunk's radius at a height. */
export const TRUNK = { r: 10, height: 380 };
export const trunkRadius = y => TRUNK.r * (0.34 + 0.66 * Math.pow(1 - Math.min(1, y / TRUNK.height), 1.15)) * 1.06;
export const BRIDGES = [['pad', 'garden', 1.9], ['garden', 'loft', 2.2], ['loft', 'stair', 3.4], ['stair', 'hearth', 1.9], ['hearth', 'pad', 2.3], ['loft', 'mosque', 1.2]]
  .map(([a, b, sag]) => {
    const p = TREES[a], q = TREES[b], length = Math.hypot(q.x - p.x, q.z - p.z);
    return { a, b, p, q, sag, length, dx: (q.x - p.x) / length, dz: (q.z - p.z) / length, from: rim(p) - 0.5, to: length - rim(q) + 0.5 }; // from and to: where its boards lie, metres from the middle of p
  });

/** Height of a bridge's boards, s metres from the middle of the tree it starts at. */
export function bridgeHeight(b, s) {
  const t = Math.min(1, Math.max(0, (s - b.from) / (b.to - b.from)));
  return mix(b.p.y, b.q.y, t) - b.sag * 4 * t * (1 - t);
}

// The mosque stands on a stone terrace on its deck: eight-sided, up a flight of steps from the side the bridge comes to.
const LAST = BRIDGES.at(-1);
export const TERRACE = { rise: 3, back: 5, apothem: 11.8, half: 2.7, steps: 12, tread: 0.38, way: Math.atan2(-LAST.dx, -LAST.dz) };
/** A spot given from the middle of the hall, z towards the door. */
export function inHall(x, z) {
  const t = TREES.mosque, s = Math.sin(TERRACE.way), c = Math.cos(TERRACE.way), far = z - TERRACE.back;
  return { x: t.x + x * c + far * s, y: t.y + TERRACE.rise, z: t.z - x * s + far * c };
}
/** Where people sit and read in it: x, z, and which way they face. */
export const READERS = [...[2.5, -0.35, -1.9].map(a => [-2.75 + Math.sin(a) * 1.5, -0.9 + Math.cos(a) * 1.5, a + Math.PI]), [3.3, -0.2, Math.PI]];

// A ramp winds twice round the north-western tree, from the forest floor up to its deck.
export const RAMP = { tree: TREES.stair, in: DECK + 0.05, out: DECK + 2.1, from: 0.5, sweep: 5.2 + TAU, landing: 0.42, foot: 0 };
export const layRamp = () => {
  const r = (RAMP.in + RAMP.out) / 2, t = RAMP.tree;
  RAMP.foot = heightAt(t.x + Math.cos(RAMP.from) * r, t.z + Math.sin(RAMP.from) * r) + 0.04;
};
export const rampHeight = t => mix(RAMP.foot, RAMP.tree.y, Math.min(1, Math.max(0, t)));

const surfaces = [];
for (const t of Object.values(TREES)) {
  surfaces.push({ x: t.x, z: t.z, r: rim(t), at: (dx, dz, inset) => Math.hypot(dx, dz) < rim(t) - 0.5 - inset ? t.y : null });
}
for (const b of BRIDGES) {
  surfaces.push({
    x: (b.p.x + b.q.x) / 2, z: (b.p.z + b.q.z) / 2, r: b.length / 2, at(dx, dz, inset) {
      const s = dx * b.dx + dz * b.dz + b.length / 2, side = Math.abs(dz * b.dx - dx * b.dz);
      return side < BRIDGE - inset * 0.75 && s > b.from - 1.3 && s < b.to + 1.3 ? bridgeHeight(b, s) : null;
    },
  });
}
surfaces.push({
  x: TREES.mosque.x, z: TREES.mosque.z, r: TREES.mosque.r, at(dx, dz, inset) {
    const { rise, back, apothem, half, steps, tread, way } = TERRACE, s = Math.sin(way), c = Math.cos(way), x = dx * c - dz * s, z = dx * s + dz * c + back, base = TREES.mosque.y;
    let out = 0;
    for (let k = 0; k < 8; k++) out = Math.max(out, x * Math.sin(k * TAU / 8) + z * Math.cos(k * TAU / 8));
    if (out < apothem - inset) return base + rise;
    const down = Math.floor((z - apothem) / tread) + 1;
    if (Math.abs(x) > half - inset || down < -1 || down >= steps) return null;
    return base + rise * (1 - Math.max(0, down) / steps);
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

const every = Object.values(TREES), ring = every.filter(t => !t.apart);
function edgeGap(x, z) {
  let best = 1e9, inside = false;
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length], bx = b.x - a.x, bz = b.z - a.z;
    const t = Math.min(1, Math.max(0, ((x - a.x) * bx + (z - a.z) * bz) / (bx * bx + bz * bz)));
    best = Math.min(best, Math.hypot(x - a.x - bx * t, z - a.z - bz * t));
    if ((a.z > z) !== (b.z > z) && x < a.x + (z - a.z) / bz * bx) inside = !inside;
  }
  const { p, q, length, dx, dz } = BRIDGES.at(-1), s = Math.min(length, Math.max(0, (x - p.x) * dx + (z - p.z) * dz));
  best = Math.min(best, Math.hypot(x - p.x - dx * s, z - p.z - dz * s) - 6, Math.hypot(x - q.x, z - q.z) - rim(q) - 6); // here the crowns of small trees would be at eye level
  return { best, inside };
}
/** True where a tree would crowd the town: close to a deck or bridge, or inside the ring if `within`. */
export function crowdsTown(x, z, gap, within) {
  const e = edgeGap(x, z);
  return (within && e.inside) || e.best < gap || every.some(t => Math.hypot(t.x - x, t.z - z) < gap + 9 + WIDER + rim(t) - DECK);
}
