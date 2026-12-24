// Pearlwater: how the island lies. A broken ring of sand round a lagoon, open to the north, far out to sea from the
// valley but in the same world, so that everything she can do works there too. Nothing here needs the rest of the game.
const { PI, abs, atan2, cos, exp, floor, hypot, max, min, sin } = Math, TAU = PI * 2;
const clamp = (v, a = 0, b = 1) => min(b, max(a, v)), mix = (a, b, k) => a + (b - a) * k, smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const hash = (i, j) => { const s = sin(i * 127.1 + j * 311.7) * 43758.5453; return s - floor(s); };
const noise = (x, z) => { const i = floor(x), j = floor(z), u = x - i, v = z - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return mix(mix(hash(i, j), hash(i + 1, j), a), mix(hash(i, j + 1), hash(i + 1, j + 1), a), b); };
const rough = (x, z) => noise(x, z) * 0.55 + noise(x * 2.1 + 7, z * 2.1) * 0.3 + noise(x * 4.3, z * 4.3 + 3) * 0.15;

/** The middle of the lagoon, and how far the island's own map reaches. All other spots here are measured in the world. */
export const ISLE = { x: 1500, z: 0, half: 132, step: 0.5, name: 'Pearlwater' };
const at = (u, v, more) => ({ x: ISLE.x + u, z: ISLE.z + v, ...more });
export const LANDING = at(3, 66, { yaw: PI + 0.45 }); // where the Swallow sets down
export const PIER = { ...at(-5, 47), to: 31, half: 1.05, y: 0.62, deck: at(-5, 25, { r: 5.6 }) };
export const LIGHT = at(63, -24, { name: 'The Snailshell Light', y: 5.4, wide: 10.2, less: 1.95, way: 1.95, turns: 3, climb: 4.6, start: 2.6, top: 2.5 });
export const NAUTILUS = at(-31, 43, { name: 'The Listening Shell', yaw: 1.25, size: 5.6 });
export const ARCH = at(-60, -14, { name: 'The Sea Door', a: 0.12, span: 7.4, high: 9.5 });
export const PUFFER = at(76, 34, { name: 'Old Puffer', r: 0.8 });
export const POOLS = at(-73, 30, { name: 'The Starfish Pools', r: 9 });
export const PALM = at(2, -67, { name: 'The Last Palm', r: 7 });
export const POOL = [[0, 0, 1.9], [3.6, 1.2, 1.3], [-3.2, 2.1, 1.5], [1.4, 4.2, 1.2], [-1.6, -3.7, 1.6], [3.1, -3.2, 1.1], [-5.2, -1.6, 1.1], [-1.5, 6.2, 1.0], [5.9, -1.2, 0.9]];

/** Metres to the edge of the dry sand: below zero on the island. And how broad it is there. */
function shore(u, v) {
  const r = hypot(u, v), a = abs(atan2(u, -v)), ring = 62 + 5 * (rough(u * 0.03 + 5, v * 0.03) - 0.5);
  const half = mix(-9, mix(8, 21, smooth(1.2, 2.7, a)), smooth(0.42, 0.72, a)) + 5 * (rough(u * 0.07, v * 0.07 + 9) - 0.5);
  return { d: abs(r - ring) - half, out: smooth(-5, 5, r - ring), half };
}
/** The lie of the land, in metres above the sea; and what it is made of: `rock` and `green`, each 0 to 1. */
export function lie(u, v, out) {
  const { d, out: open } = shore(u, v), wob = rough(u * 0.16, v * 0.16) - 0.5;
  let h = d < 0 ? 1.9 * (1 - exp(d * 0.075)) + smooth(6, 16, -d) * (0.9 + 1.5 * wob) + 0.05 * wob : mix(-2.7 * (1 - exp(-d * 0.055)) + 0.35 * wob * smooth(2, 10, d), -11 * (1 - exp(-d * 0.017)) + 0.5 * wob * smooth(2, 14, d), open);
  let rock = 0;
  const put = (to, k, stone = 1) => { h = mix(h, to, k); rock = max(rock, k * stone); };
  { const q = hypot(u - LIGHT.x + ISLE.x, v - LIGHT.z + ISLE.z), k = smooth(24, 12, q + wob * 3); put(LIGHT.y, k); if (k < 1 && k > 0) h += k * (1 - k) * 3 * wob; }
  { const q = hypot(u - PUFFER.x + ISLE.x, v - PUFFER.z + ISLE.z), k = smooth(12, 6, q + wob * 6); put(1.25 + 0.5 * wob + 0.75 * smooth(2.6, 0.9, q) - 2.6 * smooth(0.85, 0.4, q), k); }
  { const pu = u - POOLS.x + ISLE.x, pv = v - POOLS.z + ISLE.z, k = smooth(12, 7.5, hypot(pu, pv) + wob * 5);
    if (k > 0) { let shelf = 0.17 + 0.3 * rough(u * 0.6, v * 0.6); for (const [x, z, r] of POOL) { const q = hypot(pu - x, pv - z) / (r * (0.9 + 0.3 * noise(u * 1.3, v * 1.3))); shelf += 0.12 * exp(-((q - 1.12) ** 2) * 18); shelf = mix(shelf, -0.34 * (1 - q * q * 0.75), smooth(1.12, 0.88, q)); } put(shelf, k); } }
  { const q = hypot(u - PALM.x + ISLE.x, v - PALM.z + ISLE.z); h = max(h, 1.25 * (1 - (q / (PALM.r + wob * 3)) ** 2) + 0.05); // the islet, and the bar of sand that leads out to it
    const a = [40, -47], b = [PALM.x - ISLE.x + 3, PALM.z - ISLE.z + 2], bx = b[0] - a[0], bz = b[1] - a[1], t = clamp(((u - a[0]) * bx + (v - a[1]) * bz) / (bx * bx + bz * bz)), side = hypot(u - a[0] - bx * t, v - a[1] - bz * t - 3 * sin(t * PI)); h = max(h, -0.24 + 0.12 * sin(t * 9) - (side / 3.4) ** 2 * 0.5); }
  { const q = hypot(u - LANDING.x + ISLE.x, v - LANDING.z + ISLE.z); h = mix(h, 1.75, smooth(12, 6.5, q)); }
  { const q = hypot(u - NAUTILUS.x + ISLE.x, v - NAUTILUS.z + ISLE.z); h = mix(h, 1.05, smooth(10, 5.5, q)); }
  { const x = u - PIER.x + ISLE.x; if (abs(x) < 4 && v > 40 && v < 52) h = mix(h, min(h, 0.62), smooth(4, 1.6, abs(x)) * smooth(52, 48, v)); }
  if (out) { out.rock = rock; out.green = d < 0 ? smooth(5.5, 10.5, -d + wob * 7) * (1 - rock) * smooth(7, 11, hypot(u - LANDING.x + ISLE.x, v - LANDING.z + ISLE.z)) * smooth(5, 8, hypot(u - NAUTILUS.x + ISLE.x, v - NAUTILUS.z + ISLE.z)) : 0; }
  return h;
}

const N = Math.round(ISLE.half * 2 / ISLE.step) + 1;
let grid = null;
/** The island's heights, half a metre apart. Worked out once, the first time anything asks. */
export function bed() {
  if (grid) return grid;
  grid = new Float32Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) grid[j * N + i] = lie(i * ISLE.step - ISLE.half, j * ISLE.step - ISLE.half);
  return grid;
}
export const BED = N;
export const offshore = x => x > 900;
export function isleHeight(x, z) {
  const g = bed(), gx = clamp((x - ISLE.x + ISLE.half) / ISLE.step, 0, N - 1.001), gz = clamp((z - ISLE.z + ISLE.half) / ISLE.step, 0, N - 1.001), i = floor(gx), j = floor(gz), u = gx - i, v = gz - j, k = j * N + i;
  return (g[k] * (1 - u) + g[k + 1] * u) * (1 - v) + (g[k + N] * (1 - u) + g[k + N + 1] * u) * v;
}

/** The ramp round the lighthouse: `q` is how far round it one has come. */
export const ramp = { end: LIGHT.turns * TAU, rise: q => LIGHT.climb * q / TAU, out: q => LIGHT.wide - LIGHT.less * q / TAU, high: LIGHT.turns * LIGHT.climb };
/** Floors one can walk on, in the form the town's decks have: see decks.js. */
export const isleDecks = [
  { x: PIER.x, z: (PIER.z + PIER.deck.z) / 2, r: 18, at(dx, dz, inset) {
    const z = (PIER.z + PIER.deck.z) / 2 + dz, on = z < PIER.z + 1.5 + inset && z > PIER.deck.z && abs(dx) < PIER.half - inset * 0.6;
    return on || hypot(dx, z - PIER.deck.z) < PIER.deck.r - inset ? PIER.y : null;
  } },
  { x: LIGHT.x, z: LIGHT.z, r: LIGHT.wide + 0.1, at(dx, dz, inset, y) {
    const d = hypot(dx, dz), turn = ((atan2(dz, dx) - LIGHT.start) % TAU + TAU) % TAU, low = LIGHT.y;
    let best = d < LIGHT.top - inset * 0.8 || (d < LIGHT.top + 0.9 && turn > TAU - 0.55) ? low + ramp.high : null;
    if (best !== null && best > y) best = null;
    for (let q = turn; q <= ramp.end; q += TAU) { const wide = ramp.out(q), h = low + ramp.rise(q); if (d < wide - inset * 0.7 * smooth(0.35, 0.8, q) && d > wide - LIGHT.way - 0.1 && h <= y && (best === null || h > best)) best = h; }
    return best;
  } },
];
/** What one bumps into there: [x, z, r, from, up to]. */
export const isleSolids = [];
for (let q = 0.5 * TAU; q < TAU + 0.2; q += 0.09) { const r = ramp.out(q) - 0.55; isleSolids.push([LIGHT.x + cos(LIGHT.start + q) * r, LIGHT.z + sin(LIGHT.start + q) * r, 0.5, LIGHT.y - 3, LIGHT.y + ramp.rise(q) - 0.2]); }
for (let q = 0; q < ramp.end - 1; q += PI / 2) isleSolids.push([LIGHT.x, LIGHT.z, ramp.out(q + PI / 2) - LIGHT.way - 0.25, LIGHT.y + ramp.rise(q) - (q ? 0 : 4), LIGHT.y + ramp.rise(q + PI / 2)]);
isleSolids.push([LIGHT.x, LIGHT.z, 0.8, LIGHT.y + ramp.high - 0.1, LIGHT.y + ramp.high + 5]);
isleSolids.push([PUFFER.x, PUFFER.z, 0.95, -4, 4.5]);
{ const s = sin(NAUTILUS.yaw), c = cos(NAUTILUS.yaw), put = (side, on, r) => isleSolids.push([NAUTILUS.x + s * on + c * side, NAUTILUS.z + c * on - s * side, r, -3, 9]); // `on`: towards its mouth
  for (let on = 2.4; on > -2; on -= 0.5) for (const e of [-1, 1]) put(e * (2.15 - max(0, 1 - on) * 0.12), on, 0.42);
  put(0, -2.6, 1.5); }
export { smooth as isleSmooth, noise as isleNoise, rough as isleRough };
