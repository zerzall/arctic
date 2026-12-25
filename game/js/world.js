// The lie of the land: one 400 x 400 m valley, described by plain functions.
// Everything else (mesh, plants, water, footsteps) reads heights from here.

import { LOG, MOTHER, OLD, hollowGap, motherGap } from './old.js';
import { MOON, RUIN } from './secrets.js';
import { isleHeight, isleSolids, offshore } from './isle.js';

export const SIZE = 400;
export const HALF = SIZE / 2;
export const WATER = 0; // the river's surface

export const PLACES = {
  landing: { x: 45, z: 112, r: 21, name: 'Underbough Glade' },
  bridge: { x: -8, z: 9, r: 9, name: 'Lantern bridge' },
  stones: { x: -98, z: -48, r: 18, name: 'The Listening Stones' },
  falls: { x: 36, z: -122, r: 24, name: 'Silverveil Falls' },
  elder: { x: 104, z: 18, r: 22, name: 'The Elder Tree' },
  gloam: { x: 88, z: -104, r: 12, name: 'Gloamcap Hollow', later: true },
  wishes: { x: -92, z: 38, r: 13, name: 'The Field of Wishes', later: true },
};

// -- repeatable randomness ----------------------------------------------------

export function random(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash(x, y) {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export function noise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const fx = x - xi, fy = y - yi;
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

export function fbm(x, y, octaves = 4) {
  let sum = 0, gain = 0.5, total = 0;
  for (let i = 0; i < octaves; i++) {
    sum += noise(x, y) * gain;
    total += gain;
    gain *= 0.5;
    x = x * 2.03 + 17.1;
    y = y * 2.03 + 9.7;
  }
  return sum / total;
}

export const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const mix = (a, b, t) => a + (b - a) * t;
export const smooth = (lo, hi, v) => {
  const t = clamp((v - lo) / (hi - lo));
  return t * t * (3 - 2 * t);
};

// -- river and paths ------------------------------------------------------------

function curve(points, step = 2.5) {
  const out = [];
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)], p1 = points[i], p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    const n = Math.max(2, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / step));
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map(a => 0.5 * (2 * p1[a] + (p2[a] - p0[a]) * t
        + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * t2
        + (3 * p1[a] - p0[a] - 3 * p2[a] + p3[a]) * t3)));
    }
  }
  out.push(points.at(-1));
  return out;
}

const RIVER = curve([[38, -141], [31, -112], [10, -82], [22, -46], [2, -10], [-18, 28], [-50, 52],
  [-62, 92], [-110, 118], [-152, 148], [-215, 168]]);
// Two more rivers run below the town: one leaves the first and winds south between the great
// trees, the other drops off the eastern wall and joins it under the glade.
const STREAMS = [
  curve([[17, -38], [27, -18], [33, 6], [37, 28], [45, 50], [54, 72], [60.5, 90], [62.5, 104], [61.5, 117], [55.5, 126.5], [45.4, 129], [34, 132], [26.5, 138],
    [18, 148], [2, 152], [-26, 148], [-54, 134], [-84, 126], [-108, 118]]),
  curve([[165, 102], [142, 108], [118, 104], [100, 110], [84, 113.5], [70, 113], [62.5, 112]]),
];
const BROAD = 4.6, BROOK = 2; // how much wider than a mere stream the water is on each side: the first river, and the two others
export const FALLS = [ // where water comes over the valley's wall: the way it runs, how wide, how high
  { x: 38, z: -141, dx: 0, dz: 1, width: 13, high: 39 },
  { x: 163, z: 102, dx: -1, dz: 0, width: 6.5, high: 33 },
];
export const PATHS = [
  curve([[36, 93], [31, 77], [28, 48], [10, 18], [-8, 9], [-26, 0], [-62, -24], [-98, -48]]),
  curve([[28, 48], [43, 36], [54, 8], [58, -44], [60, -88], [52, -113]]),
  curve([[54, 8], [70, 15], [83, 16]]),
  curve([[36, 93], [35, 94.4], [33.6, 95.4], [32.7, 96]]), // to the foot of the town's ramp
  // Ways for those who like to wander: east through the winding tree, west along the fallen one, and under the library.
  curve([[57.2, -32], [68, -30.4], [79, -37], [88, -50], [102, -50], [114.6, -55], [120, -72], [110.4, -84.8], [101, -98], [88, -104], [73, -98], [58, -100]]),
  curve([[-98, -48], [-114, -42], [-125, -26], [-126, -3], [-124, 16], [-110, 31], [-92, 38], [-77, 25], [-68, 6], [-48, 0], [-33, -4]]),
  curve([[36, 93], [36.2, 97.5], [32.6, 102.6], [26, 106.8], [13.4, 108], [-1.3, 109.2], [-26, 96], [-35, 69.5], [-33, 56], [-21, 50], [-6, 60], [10, 62], [21, 57], [27, 49]]),
  curve([[-114, -42], [-113.2, -49], [-118.4, -58.8], [-123, -70], [-121.5, -81], [-114.6, -88.5], [-112.8, -95.6]]), // to what fell in the wood
  curve([[-44, -12.6], [-42, -24], [-36.5, -35], [-32.6, -45], [-31.9, -52.7], [-34.9, -60.2], [-40.8, -75], [-48.3, -80], [-55.9, -78.1], [-67.3, -66.9], [-71.6, -62.7], [-79, -58.6], [-88, -53], [-98, -48]]), // through the Skymother
];
const FIRST = 4, WAS = 7; // so many paths were there when the trees were planted, and when the last of the wood was laid out

/** A line's stretches as plain numbers (from, along, length squared), and boxes round every eight of them: this is asked millions of times while the valley is made. */
const laid = new Map(), BUNCH = 8;
function lay(line) {
  const n = line.length - 1, at = new Float64Array(n * 5), box = new Float64Array(Math.ceil(n / BUNCH) * 4);
  for (let i = 0; i < n; i++) {
    const [ax, az] = line[i], [cx, cz] = line[i + 1], bx = cx - ax, bz = cz - az, o = (i / BUNCH | 0) * 4, first = i % BUNCH === 0;
    at.set([ax, az, bx, bz, bx * bx + bz * bz], i * 5);
    box[o] = Math.min(first ? 1e9 : box[o], ax, cx); box[o + 1] = Math.max(first ? -1e9 : box[o + 1], ax, cx);
    box[o + 2] = Math.min(first ? 1e9 : box[o + 2], az, cz); box[o + 3] = Math.max(first ? -1e9 : box[o + 3], az, cz);
  }
  const made = { at, box, n, last: 0 };
  laid.set(line, made);
  return made;
}
/** Which stretch is nearest; the one found last time is tried first, as neighbours are asked one after another. */
let far = 0, offX = 0, offZ = 0;
function nearest(l, x, z) {
  const { at, box, n } = l, off = i => {
    const o = i * 5, ax = at[o], az = at[o + 1], bx = at[o + 2], bz = at[o + 3], t = clamp(((x - ax) * bx + (z - az) * bz) / at[o + 4]);
    offX = x - ax - bx * t; offZ = z - az - bz * t;
    return offX * offX + offZ * offZ;
  };
  let best = l.last, d2 = off(best), d = Math.hypot(offX, offZ);
  for (let k = 0, o = 0; o < box.length; k += BUNCH, o += 4) {
    const u = Math.max(box[o] - x, 0, x - box[o + 1]), v = Math.max(box[o + 2] - z, 0, z - box[o + 3]);
    if (u * u + v * v > d2 * 1.000001) continue;
    for (let i = k, end = Math.min(n, k + BUNCH); i < end; i++) {
      const q = off(i);
      if (q > d2 * 1.000001) continue;
      const e = Math.hypot(offX, offZ);
      if (e < d || (e === d && i < best)) { d2 = q; d = e; best = i; }
    }
  }
  l.last = best;
  far = d;
  return best * 5;
}
const offCurve = (line, x, z) => { nearest(laid.get(line) || lay(line), x, z); return far; };
function toCurve(line, x, z) {
  const l = laid.get(line) || lay(line), o = nearest(l, x, z), long = Math.hypot(l.at[o + 2], l.at[o + 3]);
  return { d: far, dx: l.at[o + 2] / long, dz: l.at[o + 3] / long };
}

/** The nearest water: d from its middle (as if every river were a narrow one, so below nothing far out on a wide one), and which way it runs. */
export function riverAt(x, z, broad = BROAD, brook = BROOK) {
  let best = toCurve(RIVER, x, z);
  best.d -= broad * smooth(-150, -96, z) * (1 - smooth(-150, -185, x) * 0.5);
  for (const line of STREAMS) {
    const r = toCurve(line, x, z);
    r.d -= brook * (1 - smooth(140, 158, x));
    r.side = true;
    if (r.d < best.d) best = r;
  }
  return best;
}
/** As it was when the great trees took root. */
export const riverWas = (x, z) => riverAt(x, z, 0, -0.2);
/** The first river, from the falls to where it leaves the valley. */
export const RIVER_LINE = RIVER;
const OLDEST = PATHS.slice(0, FIRST), OLD_ONES = PATHS.slice(0, WAS), NEW_ONES = PATHS.slice(WAS);
const toAny = (lines, x, z) => { let d = Infinity; for (const p of lines) d = Math.min(d, offCurve(p, x, z)); return d; };
const pathDistance = (x, z) => toAny(OLD_ONES, x, z), newest = (x, z) => toAny(NEW_ONES, x, z), older = (x, z) => toAny(OLDEST, x, z);

const near = (place, x, z) => Math.hypot(x - place.x, z - place.z);

/** `before`: without the clearing of the fallen moon and the lake. */
function shape(x, z, river, path, before) {
  let h = 2.5 + (fbm(x * 0.013 + 4, z * 0.013, 4) - 0.5) * 9 + (fbm(x * 0.07, z * 0.07 + 8, 3) - 0.5) * 1.5;
  h = 1.05 + Math.log1p(Math.exp((h - 1.05) * 1.6)) / 1.6; // never dips into the river by itself

  // A low rise under the stones and level ground at the landing glade.
  h = mix(h, 5.6 + (h - 3) * 0.1, 1 - smooth(9, 34, near(PLACES.stones, x, z)));
  h = mix(h, 2.7 + (h - 3) * 0.08, 1 - smooth(12, 30, near(PLACES.landing, x, z)));
  h = mix(h, 3.6 + (h - 3) * 0.2, 1 - smooth(10, 28, near(PLACES.elder, x, z)));
  h = mix(h, 3 + (h - 3) * 0.1, 1 - smooth(6, 16, Math.hypot(x - 32.6, z - 97.5))); // where the town's ramp comes down
  h = mix(h, 2.6 + (h - 3) * 0.12, 1 - smooth(9, 24, near(PLACES.gloam, x, z)));
  h = mix(h, 3 + (h - 3) * 0.12, 1 - smooth(9, 26, near(PLACES.wishes, x, z)));
  for (const t of Object.values(OLD)) h = mix(h, t.level, 1 - smooth(t.r * 1.25, t.r * 2.1, near(t, x, z))); // the old trees have trodden their own ground level
  { const c = Math.cos(LOG.a), s = Math.sin(LOG.a), on = Math.abs((x - LOG.x) * c + (z - LOG.z) * s), side = Math.abs((z - LOG.z) * c - (x - LOG.x) * s);
    h = mix(h, LOG.level, (1 - smooth(LOG.half, LOG.half + 9, on)) * (1 - smooth(4, 11, side))); }
  if (!before) h = mix(h, MOON.level, 1 - smooth(MOON.r + 2.5, MOON.r + 13, near(MOON, x, z)));
  if (!before) h = mix(h, MOTHER.level, 1 - smooth(MOTHER.r * 1.12, MOTHER.r * 1.95, near(MOTHER, x, z)));
  h -= (1 - smooth(0.4, 2.2, path)) * 0.12;

  // Valley walls close the edges; the falls spill over the northern one.
  const wobble = (fbm(x * 0.03 + 30, z * 0.03, 3) - 0.5) * 30;
  const edge = Math.max(Math.abs(x), Math.abs(z)) + wobble;
  const wall = smooth(163, 186, edge);
  const crag = fbm(x * 0.09, z * 0.09, 4) * 6;
  const outflow = 1 - smooth(8, 26, river.d);
  const exit = x < -120 ? outflow : 0;
  h += wall * (27 + crag * 1.6) * (1 - exit * 0.95);
  for (const f of FALLS) {
    const back = -((x - f.x) * f.dx + (z - f.z) * f.dz), side = Math.abs((x - f.x) * f.dz - (z - f.z) * f.dx);
    const ledge = fbm((x + z) * 0.12, 3 + f.x, 2) - 0.5;
    const chute = 1 - smooth(f.width * 0.55, f.width * 1.1, side); // where the water runs, the rock is cut back sheer
    const cliff = mix(smooth(0, 7, back - ledge * 7) * 0.72 + smooth(4, 13, back + ledge * 9) * 0.28, smooth(1.5, 4.5, back), chute); // elsewhere it has a broken top
    h = mix(h, Math.min(h, 1.9), smooth(1.5, -1, back) * smooth(-34, -12, back) * (1 - smooth(f.width * 0.7, f.width * 1.9, side + ledge * 5))); // a gorge below it
    const shoulder = smooth(f.width * 0.5, f.width * 0.95, side) * (1 - smooth(f.width * 1.5, f.width * 3.4, side)) * (7 + ledge * 9); // the water has worn its way down between two crags
    h = Math.max(h, cliff * (1 - smooth(f.width * 2.6, f.width * 4.8, side)) * (f.high + crag * 0.5 + shoulder));
  }

  // The river bed, widening into a pool below the falls and a slow bend.
  const pool = near(PLACES.falls, x, z);
  const width = 3.1 + (fbm(x * 0.05, z * 0.05 + 50, 2) - 0.5) * 2.4;
  let bed = smooth(width + 6.5, width - 0.6, river.d);
  if (z < -139 || x > 161) bed = 0;
  // Shallow where a path wades through, and where the two streams meet in the glade.
  const wade = river.side ? Math.max(1 - smooth(2.2, 5, path), 1 - smooth(19, 24, near(PLACES.landing, x, z))) : 0;
  h = mix(h, mix(-1.05, -0.34, wade), bed);
  h = mix(h, -1.7, smooth(19, 9, pool + (fbm(x * 0.11, z * 0.11, 2) - 0.5) * 8) * (z > -146 ? 1 : 0));
  if (!before) h = mix(h, -1.75, smooth(19.5, 13, near(RUIN, x, z) + (fbm(x * 0.1 + 60, z * 0.1, 2) - 0.5) * 7)); // the lake round the drowned hall
  return h;
}

// -- the sampled grid ---------------------------------------------------------------

export const CELLS = 400;
const N = CELLS + 1;
export const heights = new Float32Array(N * N);
const path = new Float32Array(N * N);
const trails = new Float32Array(N * N);
const heightsWas = new Float32Array(N * N), pathWas_ = new Float32Array(N * N); // the land the wood took root on; it stays where it grew when a place is added
const flow = new Float32Array(N * N * 2);

export function buildLand() {
  for (let j = 0; j < N; j++) {
    for (let i = 0; i < N; i++) {
      const x = i - HALF, z = j - HALF, k = j * N + i;
      const river = riverAt(x, z);
      pathWas_[k] = Math.max(0, Math.min(pathDistance(x, z), hollowGap(x, z)));
      path[k] = Math.max(0, Math.min(pathWas_[k], newest(x, z), near(MOON, x, z) - MOON.r + 0.4, motherGap(x, z)));
      trails[k] = older(x, z);
      heights[k] = shape(x, z, river, path[k]);
      heightsWas[k] = near(MOON, x, z) < 21 || near(MOTHER, x, z) < 54 || near(RUIN, x, z) < 27 || (path[k] < 2.3 && path[k] < pathWas_[k]) ? shape(x, z, river, pathWas_[k], true) : heights[k];
      const calm = river.d > 6 ? Math.exp(-(river.d - 6) / 6) : 1;
      flow[k * 2] = river.dx * calm;
      flow[k * 2 + 1] = river.dz * calm;
    }
  }
}

function sample(grid, x, z) {
  const gx = clamp(x + HALF, 0, CELLS - 0.001), gz = clamp(z + HALF, 0, CELLS - 0.001);
  const i = Math.floor(gx), j = Math.floor(gz), u = gx - i, v = gz - j, k = j * N + i;
  return (grid[k] * (1 - u) + grid[k + 1] * u) * (1 - v) + (grid[k + N] * (1 - u) + grid[k + N + 1] * u) * v;
}

export const heightAt = (x, z) => offshore(x) ? isleHeight(x, z) : sample(heights, x, z);
export const pathAt = (x, z) => sample(path, x, z);
/** As pathAt, but only the first paths, by which the great trees were set out. */
export const trailAt = (x, z) => sample(trails, x, z);
export const flowGrid = flow;
export function slopeAt(x, z) {
  return Math.hypot(heightAt(x + 1, z) - heightAt(x - 1, z), heightAt(x, z + 1) - heightAt(x, z - 1)) / 2;
}
export const heightWas = (x, z) => sample(heightsWas, x, z), pathWas = (x, z) => sample(pathWas_, x, z);
export const slopeWas = (x, z) => Math.hypot(heightWas(x + 1, z) - heightWas(x - 1, z), heightWas(x, z + 1) - heightWas(x, z - 1)) / 2;
export function normalAt(x, z, out) {
  return out.set(heightAt(x - 1, z) - heightAt(x + 1, z), 2, heightAt(x, z - 1) - heightAt(x, z + 1)).normalize();
}

// -- things you bump into -------------------------------------------------------------

export const solids = []; // { x, z, r, low, high }: upright cylinders, most of them endless
const buckets = new Map();
const bucket = (x, z) => `${Math.floor(x / 12)},${Math.floor(z / 12)}`;

export function addSolid(x, z, r, low = -Infinity, high = Infinity) {
  const s = { x, z, r, low, high };
  solids.push(s);
  const reach = r + 1;
  for (let i = Math.floor((x - reach) / 12); i <= Math.floor((x + reach) / 12); i++) {
    for (let j = Math.floor((z - reach) / 12); j <= Math.floor((z + reach) / 12); j++) {
      const key = `${i},${j}`;
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key).push(s);
    }
  }
  return s;
}
// Roots that lie over the ground: she steps on the low ones and goes round the high ones.
const humps = new Map(), cell = (i, j) => (i + 200) * 1000 + j + 200, HUMP = 2;
/** A stretch of root from a to b, both { x, y, z }, as thick there as ra and rb. */
export function addHump(a, b, ra, rb) {
  const most = Math.max(ra, rb) + 0.3, h = { x: a.x, z: a.z, y: a.y, r: ra, dx: b.x - a.x, dz: b.z - a.z, dy: b.y - a.y, dr: rb - ra };
  h.l = h.dx * h.dx + h.dz * h.dz || 1e-6;
  for (let i = Math.floor((Math.min(a.x, b.x) - most) / HUMP); i <= Math.floor((Math.max(a.x, b.x) + most) / HUMP); i++) {
    for (let j = Math.floor((Math.min(a.z, b.z) - most) / HUMP); j <= Math.floor((Math.max(a.z, b.z) + most) / HUMP); j++) {
      const key = cell(i, j), list = humps.get(key);
      if (list) list.push(h); else humps.set(key, [h]);
    }
  }
}
/** The ground at x, z with the roots that lie on it, if they are not much higher than y. `close`: their very bark, for a foot; or else a little ramp up to them. */
export function overRoots(x, z, land, y = Infinity, close = false) {
  let best = land;
  for (const h of humps.get(cell(Math.floor(x / HUMP), Math.floor(z / HUMP))) || []) {
    const t = clamp(((x - h.x) * h.dx + (z - h.z) * h.dz) / h.l, 0, 1), r = h.r + h.dr * t, top = h.y + h.dy * t + r * 0.96, d = Math.hypot(x - h.x - h.dx * t, z - h.z - h.dz * t);
    if (close) { if (d < r && top < y + 0.6) best = Math.max(best, h.y + h.dy * t + Math.sqrt(r * r - d * d) * 0.96); } else if (top > best && top < y + 0.5 && d < r + 0.2) best = Math.max(best, land + (top - land) * smooth(r + 0.2, r * 0.45, d));
  }
  return best;
}
/** Pushes someone with their feet at y out of roots too high to step on: [x, z], or null where nothing is in the way. */
export function roundRoots(x, z, y, wide) {
  let moved = null;
  for (const h of humps.get(cell(Math.floor(x / HUMP), Math.floor(z / HUMP))) || []) {
    const t = clamp(((x - h.x) * h.dx + (z - h.z) * h.dz) / h.l, 0, 1), r = h.r + h.dr * t, ox = x - h.x - h.dx * t, oz = z - h.z - h.dz * t, d = Math.hypot(ox, oz) || 1e-3;
    if (h.y + h.dy * t + r * 0.96 < y + 0.5 || h.y + h.dy * t - r > y + 1.7 || d >= r * 0.92 + wide) continue;
    x += ox / d * (r * 0.92 + wide - d); z += oz / d * (r * 0.92 + wide - d); moved = [x, z];
  }
  return moved;
}

for (const s of isleSolids) addSolid(...s);

/** Everything solid near a spot: at height y, or standing on the ground if no height is given. */
export function solidsNear(x, z, y) {
  const all = buckets.get(bucket(x, z)) || [];
  return all.filter(s => (y === undefined ? s.low < -1e6 : y > s.low && y < s.high));
}
