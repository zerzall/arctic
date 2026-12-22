// The mountain and the town inside it, as plain numbers: how far its rock reaches, what is hollow, and what is underfoot.
// mountain.js builds what this file describes; decks.js adds its floors to those of the town.
import { clamp, mix, noise, smooth } from './world.js';

const TAU = Math.PI * 2;
export const ROCK = { x: 138, z: 158, top: 131, foot: 45, far: 54 };
/** The cavern: an oval room round x, z; y is its floor. */
export const CAVE = { name: 'Emberdeep', x: 140, z: 158, y: 35.4, a: 19.5, b: 16.5, high: 17, sky: 1.9 };
const { x: X, z: Z, y: F, a: A, b: B, high: H } = CAVE;
export const UP = F + 4.2; // the gallery
/** Where the bridge from the garden deck lands, and the ledge that looks out over the valley. */
export const LEDGE = { x: 103.28, z: 151.76, y: F, r: 6 }, LOOKOUT = { x: 134.2, z: 121.4, y: UP, r: 3.4 };
/** Ways through the rock: points along the middle, half how wide, how high the sides, how high the crown. */
export const WAYS = {
  door: { points: [[104.4, 152.1], [109.5, 153.1], [113.8, 156.6], [116.8, 161.2], [120.8, 163.7], [125, 163.2]], y: F, half: 1.75, spring: 1.9, tall: 3.7 },
  passage: { points: [[135.2, 144.2], [134.8, 140.4], [131.3, 137.2], [130.8, 133.2], [134.2, 129.6], [134.4, 125.4], [134.2, 122]], y: UP, half: 1.05, spring: 1.6, tall: 2.75 },
  crawl: { points: [[134, 129.9], [137.4, 129.1], [140.4, 130.7]], y: UP, half: 0.85, spring: 1.4, tall: 2.35 },
};
export const GROTTO = { x: 143.6, z: 131.4, y: UP, r: 3.9, high: 4.6 };
export const POOL = { x: X - 3, z: Z - 0.6, r: 4.1, rim: 4.65 };
/** The cantina's floor and stage, from the middle of the cavern: how far east each begins, half how wide, how high. */
export const CANTINA = { from: 7.6, half: 12.6, rise: 0.36, stage: { from: 13.4, half: 4.5, rise: 0.74 } };
const D = Math.PI / 180;
export const STAIR = { from: 188 * D, to: 222 * D, in: 0.3, out: 2.25, steps: 21 }, GALLERY = { from: 222 * D, to: 322 * D, wide: 2.95 };

/** From the middle of the cavern to its wall, near the floor. */
export const oval = t => 1 / Math.hypot(Math.cos(t) / A, Math.sin(t) / B);
/** A spot in the cavern: at an angle (0 is east, 90 degrees south), so far in from the wall. */
export const spot = (t, g) => { const r = oval(t) - g; return { x: X + Math.cos(t) * r, z: Z + Math.sin(t) * r }; };
export const turnOf = (dx, dz) => (Math.atan2(dz, dx) + TAU) % TAU;

const LINE = [[-8, 49], [0, 45], [12, 39.5], [35, 33], [55, 30.5], [78, 22.5], [100, 13.5], [118, 6.5], [ROCK.top, 0]];
const line = y => { let i = 1; while (i < LINE.length - 1 && y > LINE[i][0]) i++; const [a, p] = LINE[i - 1], [b, q] = LINE[i]; return mix(p, q, clamp((y - a) / (b - a))); };
const MOUTHS = [[LEDGE, 32.4, 9], [LOOKOUT, 33, 6]].map(([l, r, wide]) => ({ a: Math.atan2(l.z - ROCK.z, l.x - ROCK.x), y: l.y + 1.5, r, wide }));
/** How far the rock reaches from the mountain's middle: buttresses, crags, and beds of stone that step back one above the other. */
export function rockAt(a, y) {
  const c = Math.cos(a), s = Math.sin(a), base = line(y), big = noise(c * 2.3 + 5 + y * 0.011, s * 2.3 + 9 - y * 0.007), fold = 1 - Math.abs(noise(c * 5.2 + 21, s * 5.2 + y * 0.03 + 3) - 0.5) * 2;
  const bed = y / 7.4 + noise(c * 1.6 + 40, s * 1.6 + 2) * 2.4 + noise(c * 5.5 + 12, s * 5.5 + 31 + y * 0.02) * 2.2, f = bed - Math.floor(bed), step = (f < 0.84 ? f / 0.84 : 1 - smooth(0.84, 1, f)) - 0.5, small = noise(c * 17 + y * 0.31, s * 17 - y * 0.27) - 0.5;
  const thin = smooth(ROCK.top, ROCK.top - 40, y);
  let r = base * (1 + (big - 0.5) * 0.36 * (0.55 + 0.45 * thin)) + (fold - 0.6) * 5.5 * thin + step * 2.5 * (0.35 + 0.65 * thin) + small * 1.7 * (0.3 + 0.7 * thin);
  if (y > 28 && y < 58) r = Math.max(r, 28.2); // never thinner than what is hollow inside
  for (const m of MOUTHS) {
    const side = Math.atan2(Math.sin(a - m.a), Math.cos(a - m.a)) * m.r, w = smooth(m.wide, m.wide * 0.45, Math.hypot(side, (y - m.y) * 0.95));
    if (w > 0) r = mix(r, m.r + small * 0.9 + (y - m.y) * 0.06, w);
  }
  return Math.max(0, r * smooth(ROCK.top + 0.5, ROCK.top - 3, y));
}
/** How deep in the mountain a spot is; less than nothing outside. */
export function rockDepth(x, y, z) {
  const ox = x - ROCK.x, oz = z - ROCK.z, d = Math.hypot(ox, oz);
  return d > ROCK.far || y > ROCK.top ? -9 : rockAt(Math.atan2(oz, ox), y) - d;
}

/** The nearest spot on a way: how far to the side, how far along (0 to 1). */
export function along(way, x, z) {
  const P = way.points;
  let best = 1e9, on = 0;
  for (let i = 1; i < P.length; i++) {
    const [ax, az] = P[i - 1], bx = P[i][0] - ax, bz = P[i][1] - az, t = clamp(((x - ax) * bx + (z - az) * bz) / (bx * bx + bz * bz)), d = Math.hypot(x - ax - bx * t, z - az - bz * t);
    if (d < best) { best = d; on = (i - 1 + t) / (P.length - 1); }
  }
  return [best, on];
}
/** The cavern's wall at an angle and height: straight at first, then a dome. */
export function caveWall(t, y) {
  const up = clamp((y - F) / H), k = up < 0.34 ? 1 : Math.sqrt(Math.max(0, 1 - ((up - 0.34) / 0.66) ** 2)), c = Math.cos(t), s = Math.sin(t);
  const rough = 0.25 + 1.5 * noise(c * 3.1 + 7, s * 3.1 + y * 0.12) + 0.8 * (1 - Math.abs(noise(c * 8 + 3, s * 8 + y * 0.3) - 0.5) * 2);
  return oval(t) * k + rough * (0.4 + 0.6 * k);
}
/** How far inside something hollow a spot is, seen as the eye sees it; less than nothing in the rock. */
export function hollowDepth(x, y, z) {
  let best = -9;
  const ox = x - X, oz = z - Z;
  if (y > F - 0.6 && y < F + H) best = Math.min(caveWall(Math.atan2(oz, ox), y) - Math.hypot(ox, oz), F + H - 0.6 - y);
  for (const w of Object.values(WAYS)) {
    const up = y - w.y;
    if (up < -0.6 || up > w.tall) continue;
    best = Math.max(best, w.half * (up < w.spring ? 1 : Math.sqrt(1 - ((up - w.spring) / (w.tall - w.spring)) ** 2)) - along(w, x, z)[0]);
  }
  const up = y - GROTTO.y;
  if (up > -0.6 && up < GROTTO.high) best = Math.max(best, GROTTO.r * Math.sqrt(1 - Math.max(0, up / GROTTO.high) ** 2) - Math.hypot(x - GROTTO.x, z - GROTTO.z));
  return best;
}
/** True where the eye would be inside stone. */
export const inRock = (x, y, z) => Math.hypot(x - ROCK.x, z - ROCK.z) < ROCK.far && rockDepth(x, y, z) > -0.3 && hollowDepth(x, y, z) < 0.3;
/** True where someone standing on the ground would walk into the mountain. */
export const atRock = (x, y, z) => y < 25 && Math.hypot(x - ROCK.x, z - ROCK.z) < ROCK.far && rockDepth(x, y + 1, z) > -0.45;
/** Where the eye is: 0 outside, 1 in a way near its mouth, 2 so deep that nothing of the valley can be seen. */
export function depthOf(x, y, z) {
  if (y < F - 1 || y > F + H + 1 || Math.hypot(x - ROCK.x, z - ROCK.z) > 36 || hollowDepth(x, y, z) < -0.6) return 0;
  const [d, on] = along(WAYS.door, x, z), [e, off] = along(WAYS.passage, x, z);
  if (d < 3 && y < F + 4 && on < 0.62) return on < 0.08 ? 0 : 1;
  if (e < 3 && y > UP - 1 && off > 0.58) return off > 0.95 ? 0 : 1;
  return 2;
}

const way = w => ({ x: (Math.min(...w.points.map(p => p[0])) + Math.max(...w.points.map(p => p[0]))) / 2, z: (Math.min(...w.points.map(p => p[1])) + Math.max(...w.points.map(p => p[1]))) / 2, r: 15, at(dx, dz, inset) {
  return along(w, this.x + dx, this.z + dz)[0] < w.half - 0.2 - inset * 0.6 ? w.y : null;
} });
const shelf = l => ({ x: l.x, z: l.z, r: l.r, at: (dx, dz, inset) => Math.hypot(dx, dz) < l.r - 0.4 - inset && rockDepth(l.x + dx, l.y + 1, l.z + dz) < -0.12 - inset ? l.y : null });
/** Everything one can stand on, in the way decks.js wants it. */
export const deepFloors = [shelf(LEDGE), shelf(LOOKOUT), ...Object.values(WAYS).map(way),
  { x: X, z: Z, r: A, at(dx, dz, inset) {
    const t = Math.atan2(dz, dx), g = oval(t) - Math.hypot(dx, dz);
    if (g < 0.3 + inset) return null;
    const { from, half, rise, stage } = CANTINA;
    if (dx > stage.from && Math.abs(dz) < stage.half) return F + stage.rise;
    return Math.abs(dz) > half || dx < from - 0.34 ? F : dx < from ? F + rise / 2 : F + rise;
  } },
  { x: X, z: Z, r: A, at(dx, dz, inset) {
    const t = turnOf(dx, dz), g = oval(t) - Math.hypot(dx, dz), k = (t - STAIR.from) / (STAIR.to - STAIR.from);
    return k > 0 && k < 1.01 && g > STAIR.in + inset * 0.5 && g < STAIR.out - inset ? F + (UP - F) * Math.min(1, Math.ceil(k * STAIR.steps) / STAIR.steps) : null;
  } },
  { x: X, z: Z, r: A, at(dx, dz, inset) {
    const t = turnOf(dx, dz), d = Math.hypot(dx, dz), g = oval(t) - d;
    if (t < GALLERY.from || (GALLERY.to - t) * d < inset || g < 0.3 + inset * 0.6 || g > GALLERY.wide - inset) return null;
    return g > STAIR.out - inset && (t - GALLERY.from) * d < inset ? null : UP;
  } },
  { x: GROTTO.x, z: GROTTO.z, r: GROTTO.r, at: (dx, dz, inset) => Math.hypot(dx, dz) < GROTTO.r - 0.45 - inset ? UP : null },
];
