// Makes assets/animals.glb: the bodies of the valley's animals. Each is a handful of round-ended cones melted into one
// skin, cut into triangles, painted and tied to its bones. Run with: node tools/animals.mjs
import { writeFileSync } from 'node:fs';

const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub = (a, b) => add(a, b, -1);
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = a => Math.hypot(...a), unit = a => a.map(v => v / (len(a) || 1));
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const mix = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const mixc = (a, b, t) => a.map((v, i) => mix(v, b[i], t));
function hash(x, y, z) { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
function noise(x, y, z) { const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), s = t => t * t * (3 - 2 * t), u = s(x - i), v = s(y - j), w = s(z - k), c = (a, b, d) => hash(i + a, j + b, k + d); return mix(mix(mix(c(0, 0, 0), c(1, 0, 0), u), mix(c(0, 1, 0), c(1, 1, 0), u), v), mix(mix(c(0, 0, 1), c(1, 0, 1), u), mix(c(0, 1, 1), c(1, 1, 1), u), v), w); }
const fbm = (x, y, z) => noise(x, y, z) * 0.55 + noise(x * 2.1 + 5, y * 2.1, z * 2.1) * 0.3 + noise(x * 4.3, y * 4.3 + 9, z * 4.3) * 0.15;

/** A cone with round ends, from a (radius r) to b (radius s); flat: [normal, how many times thinner that way]. */
function cone(p, q) {
  let { a, b, r, s, flat } = q, v = p;
  if (flat) { const k = dot(sub(p, a), flat[0]); v = add(p, flat[0], k * (flat[1] - 1)); b = add(b, flat[0], dot(sub(b, a), flat[0]) * (flat[1] - 1)); }
  const ba = sub(b, a), l2 = dot(ba, ba), rr = r - s, a2 = l2 - rr * rr, il2 = 1 / (l2 || 1e-9), pa = sub(v, a), y = dot(pa, ba), z = y - l2;
  const x = [0, 1, 2].map(i => pa[i] * l2 - ba[i] * y), x2 = dot(x, x), y2 = y * y * l2, z2 = z * z * l2, k = Math.sign(rr) * rr * rr * x2;
  let d;
  if (l2 < 1e-9) d = len(pa) - r;
  else if (Math.sign(z) * a2 * z2 > k) d = Math.sqrt(x2 + z2) * il2 - s;
  else if (Math.sign(y) * a2 * y2 < k) d = Math.sqrt(x2 + y2) * il2 - r;
  else d = (Math.sqrt(x2 * a2 * il2) + y * rr) * il2 - r;
  return flat ? d / Math.sqrt(flat[1]) : d;
}

function build(spec) {
  const { parts, cuts = [], cell, bones, paint } = spec, all = [];
  for (const p of parts) { all.push(p); if (p.twin) all.push({ ...p, a: [-p.a[0], p.a[1], p.a[2]], b: [-p.b[0], p.b[1], p.b[2]], flat: p.flat && [[-p.flat[0][0], p.flat[0][1], p.flat[0][2]], p.flat[1]], bone: p.bone.replace(/L$/, 'R') }); }
  const holes = cuts.flatMap(c => [c, { ...c, a: [-c.a[0], c.a[1], c.a[2]], b: [-c.b[0], c.b[1], c.b[2]], flat: c.flat && [[-c.flat[0][0], c.flat[0][1], c.flat[0][2]], c.flat[1]] }]);
  const field = p => {
    let d = 1e9;
    for (const q of all) { const e = cone(p, q), k = q.k ?? spec.k, h = Math.max(k - Math.abs(d - e), 0) / k; d = Math.min(d, e) - h * h * h * k / 6; }
    for (const q of holes) { const e = -cone(p, q), k = q.k ?? 0.012, h = Math.max(k - Math.abs(d - e), 0) / k; d = Math.max(d, e) + h * h * h * k / 6; }
    return d;
  };
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (const q of all) for (const [c, r] of [[q.a, q.r], [q.b, q.s]]) for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], c[i] - r - cell * 3); hi[i] = Math.max(hi[i], c[i] + r + cell * 3); }
  const n = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i]) / cell) + 1), at = (i, j, k) => (k * n[1] + j) * n[0] + i, F = new Float32Array(n[0] * n[1] * n[2]);
  for (let k = 0; k < n[2]; k++) for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++) F[at(i, j, k)] = field([lo[0] + i * cell, lo[1] + j * cell, lo[2] + k * cell]);
  // One vertex in every cell the skin passes through, then a square across every edge it cuts.
  const spot = new Map(), P = [], tri = [];
  for (let k = 0; k < n[2] - 1; k++) for (let j = 0; j < n[1] - 1; j++) for (let i = 0; i < n[0] - 1; i++) {
    let c = [0, 0, 0], m = 0;
    const v = q => F[at(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2))];
    for (let a = 0; a < 8; a++) for (const bit of [1, 2, 4]) if (!(a & bit)) { const u = v(a), w = v(a | bit); if (u < 0 !== w < 0) { const t = u / (u - w); c[0] += (a & 1) + (bit === 1 ? t : 0); c[1] += (a >> 1 & 1) + (bit === 2 ? t : 0); c[2] += (a >> 2) + (bit === 4 ? t : 0); m++; } }
    if (m) { spot.set(at(i, j, k), P.length); P.push([lo[0] + (i + c[0] / m) * cell, lo[1] + (j + c[1] / m) * cell, lo[2] + (k + c[2] / m) * cell]); }
  }
  for (let k = 1; k < n[2] - 1; k++) for (let j = 1; j < n[1] - 1; j++) for (let i = 1; i < n[0] - 1; i++) {
    const f = F[at(i, j, k)];
    for (const [d, a, b] of [[[1, 0, 0], [0, 1, 0], [0, 0, 1]], [[0, 1, 0], [0, 0, 1], [1, 0, 0]], [[0, 0, 1], [1, 0, 0], [0, 1, 0]]]) {
      const g = F[at(i + d[0], j + d[1], k + d[2])];
      if (f < 0 === g < 0) continue;
      const q = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([s, t]) => spot.get(at(i - a[0] * s - b[0] * t, j - a[1] * s - b[1] * t, k - a[2] * s - b[2] * t)));
      if (q.includes(undefined)) continue;
      if (f < 0) tri.push(q[0], q[1], q[2], q[0], q[2], q[3]); else tri.push(q[0], q[2], q[1], q[0], q[3], q[2]);
    }
  }
  const slope = (p, e = cell * 0.3) => unit([0, 1, 2].map(i => { const a = [...p], b = [...p]; a[i] += e; b[i] -= e; return field(a) - field(b); }));
  const N = P.map((p, i) => { for (let k = 0; k < 3; k++) p = add(p, slope(p), -field(p) * 0.9); P[i] = p; return slope(p, cell * 0.5); });
  const names = bones.map(b => b[0]), C = [], X = [], J = [], W = [];
  P.forEach((p, i) => {
    const near = all.map(q => [cone(p, q), q]), w = near.map(([d]) => Math.exp(-Math.max(0, d) / (spec.soft ?? 0.018))), total = w.reduce((a, b) => a + b);
    let c = [0, 0, 0], fur = 0, glow = 0;
    near.forEach(([, q], k) => { const s = w[k] / total; c = add(c, q.colour, s); fur += (q.fur ?? spec.fur) * s; glow += (q.glow ?? 0) * s; });
    const out = paint({ p, n: N[i], c, fur, glow, noise, fbm });
    let shade = 1; // hollows are darker
    for (const s of [0.6, 1.5, 3]) shade -= clamp((s * spec.ao - field(add(p, N[i], s * spec.ao))) / (s * spec.ao)) * 0.22;
    C.push(...out.c.map(v => clamp(Math.round(Math.sqrt(Math.max(0, v)) * 255), 0, 255)), 255); // square root: finer steps in the dark
    X.push(...[out.fur, out.glow, shade, hash(i, 3, 7)].map(v => clamp(Math.round(v * 255), 0, 255)));
    const joint = new Map(); // each bone holds the skin that is nearest to the parts it carries
    near.forEach(([d, q]) => { const s = Math.exp(-Math.max(0, d) / (spec.bend ?? 0.03)); for (const [name, share] of q.along ? [[q.bone, 1 - along(p, q)], [q.along, along(p, q)]] : [[q.bone, 1]]) joint.set(name, Math.max(joint.get(name) || 0, s * share)); });
    const top = [...joint].sort((a, b) => b[1] - a[1]).slice(0, 4), sum = top.reduce((s, t) => s + t[1], 0), whole = top.map(t => Math.round(t[1] / sum * 255));
    whole[0] += 255 - whole.reduce((a, b) => a + b);
    for (let k = 0; k < 4; k++) { J.push(top[k] ? names.indexOf(top[k][0]) : 0); W.push(whole[k] || 0); if (top[k] && names.indexOf(top[k][0]) < 0) throw Error(top[k][0]); }
  });
  /** From inside the head outwards to its skin. */
  const surface = (from, way) => { const d = unit(way); let t = 0; while (field(add(from, d, t)) < 0 && t < 2) t += cell * 0.1; return add(from, d, t); };
  const extras = {};
  for (const [key, list] of Object.entries(spec.marks || {})) extras[key] = list.map(({ from, way, r, sink = 0.4, bone }) => { const at = add(surface(from, way), unit(way), -r * sink); return { at, r, bone, way: slope(add(at, unit(way), r * sink)) }; });
  if (spec.garden) { const rows = []; for (let i = 0; i < P.length; i++) if (N[i][1] > 0.72 && P[i][2] > spec.garden[0] && P[i][2] < spec.garden[1] && hash(i, 11, 2) < spec.garden[2]) rows.push([...P[i], ...N[i]].map(v => +v.toFixed(3))); extras.garden = rows; }
  console.log(spec.name, P.length, 'points', tri.length / 3, 'triangles', extras.garden?.length ?? '');
  const big = Math.max(...P.flat().map(Math.abs)) * 1.001;
  return { name: spec.name, bones, legs: spec.legs, extras, count: P.length, scale: big, data: [Int16Array.from(P.flat(), v => Math.round(v / big * 32767)), Int8Array.from(N.flatMap(q => [...q, 0]), v => Math.round(v * 127)), Uint8Array.from(C), Uint8Array.from(X), Uint8Array.from(J), Uint8Array.from(W), Uint16Array.from(tri)] };
}
function along(p, q) { const ba = sub(q.b, q.a); return smooth(0, 1, clamp(dot(sub(p, q.a), ba) / dot(ba, ba))); }

/** The usual four legs: from, bend, heel and toe of a fore and a hind leg on the left. */
const leg = (key, parent, joints, r, paw, colour, sock, extra = {}) => ({
  bones: [['L', 1], ['R', -1]].flatMap(([side, m]) => [[`${key}1${side}`, parent, joints[0]], [`${key}2${side}`, `${key}1${side}`, joints[1]], [`${key}3${side}`, `${key}2${side}`, joints[2]]].map(([n, p, a]) => [n, p, [a[0] * m, a[1], a[2]]])),
  parts: [
    { a: joints[0], b: joints[1], r: r[0], s: r[1], bone: `${key}1L`, twin: true, colour, ...extra },
    { a: joints[1], b: joints[2], r: r[1] * 0.96, s: r[2], bone: `${key}2L`, twin: true, colour, k: r[1] * 0.6, ...extra },
    { a: joints[2], b: joints[3], r: r[2], s: r[3], bone: `${key}3L`, twin: true, colour: sock, k: r[2] * 0.7, fur: 0.25, ...extra.low },
    ...paw.map(q => ({ bone: `${key}3L`, twin: true, colour: sock, k: r[3] * 0.6, fur: 0.18, ...q })),
  ],
  toe: joints[3],
});

// -- Lanterntail: small, big-eared and curious, with a tail that glows at the tip ------------------------------
const COPPER = [0.36, 0.13, 0.045], CREAM = [0.72, 0.56, 0.38], SOOT = [0.045, 0.03, 0.03], TEAL = [0.05, 0.25, 0.24];
const ff = leg('f', 'chest', [[0.066, 0.36, 0.165], [0.074, 0.24, 0.12], [0.072, 0.105, 0.158], [0.072, 0.03, 0.175]], [0.056, 0.035, 0.024, 0.024], [{ a: [0.072, 0.027, 0.175], b: [0.073, 0.024, 0.208], r: 0.03, s: 0.026 }], COPPER, SOOT);
const fh = leg('h', 'hips', [[0.064, 0.37, -0.175], [0.086, 0.235, -0.1], [0.08, 0.128, -0.235], [0.078, 0.03, -0.2]], [0.088, 0.046, 0.022, 0.024], [{ a: [0.078, 0.027, -0.2], b: [0.079, 0.024, -0.165], r: 0.03, s: 0.026 }], COPPER, SOOT);
const earNormal = unit([0.42, 0.12, 1]);
const lanterntail = {
  name: 'lanterntail', cell: 0.0145, k: 0.07, fur: 0.55, ao: 0.03, soft: 0.02, bend: 0.028,
  bones: [['hips', null, [0, 0.38, -0.18]], ['spine', 'hips', [0, 0.4, -0.02]], ['chest', 'spine', [0, 0.4, 0.13]], ['neck', 'chest', [0, 0.45, 0.22]], ['head', 'neck', [0, 0.59, 0.3]], ['earL', 'head', [0.055, 0.685, 0.295]], ['earR', 'head', [-0.055, 0.685, 0.295]],
    ['tail1', 'hips', [0, 0.41, -0.27]], ['tail2', 'tail1', [0, 0.42, -0.4]], ['tail3', 'tail2', [0, 0.46, -0.53]], ['tail4', 'tail3', [0, 0.53, -0.65]], ...ff.bones, ...fh.bones],
  legs: { f: ff.toe, h: fh.toe },
  parts: [
    { a: [0, 0.385, -0.18], b: [0, 0.395, 0], r: 0.1, s: 0.092, bone: 'hips', along: 'spine', colour: COPPER },
    { a: [0, 0.395, 0], b: [0, 0.385, 0.15], r: 0.092, s: 0.112, bone: 'spine', along: 'chest', colour: COPPER },
    { a: [0, 0.385, 0.2], b: [0, 0.32, 0.22], r: 0.088, s: 0.05, bone: 'chest', colour: CREAM, fur: 1 },
    { a: [0, 0.41, 0.19], b: [0, 0.555, 0.285], r: 0.092, s: 0.076, bone: 'chest', along: 'neck', colour: COPPER, fur: 0.8 },
    { a: [0, 0.62, 0.3], b: [0, 0.612, 0.345], r: 0.1, s: 0.09, bone: 'head', colour: COPPER, fur: 0.38 },
    { a: [0, 0.588, 0.4], b: [0, 0.573, 0.468], r: 0.05, s: 0.0265, bone: 'head', colour: CREAM, fur: 0.16, k: 0.045 },
    { a: [0.058, 0.582, 0.33], b: [0.066, 0.56, 0.3], r: 0.05, s: 0.028, bone: 'head', twin: true, colour: CREAM, fur: 0.9, k: 0.05 },
    { a: [0.056, 0.675, 0.297], b: [0.142, 0.885, 0.262], r: 0.062, s: 0.012, flat: [earNormal, 2.7], bone: 'earL', twin: true, colour: COPPER, fur: 0.22, k: 0.035 },
    { a: [0, 0.4, -0.25], b: [0, 0.42, -0.4], r: 0.04, s: 0.066, bone: 'tail1', along: 'tail2', colour: COPPER, fur: 1, k: 0.03 },
    { a: [0, 0.42, -0.4], b: [0, 0.465, -0.54], r: 0.066, s: 0.083, bone: 'tail2', along: 'tail3', colour: COPPER, fur: 1 },
    { a: [0, 0.465, -0.54], b: [0, 0.54, -0.665], r: 0.083, s: 0.068, bone: 'tail3', along: 'tail4', colour: COPPER, fur: 1 },
    { a: [0, 0.54, -0.665], b: [0, 0.655, -0.76], r: 0.066, s: 0.012, bone: 'tail4', colour: [0.85, 0.4, 0.1], fur: 1, glow: 1 },
    ...ff.parts, ...fh.parts],
  cuts: [{ a: add([0.062, 0.7, 0.297], earNormal, 0.024), b: add([0.133, 0.855, 0.268], earNormal, 0.014), r: 0.043, s: 0.008, flat: [earNormal, 2.4], k: 0.014 }],
  marks: {
    eyes: [1, -1].map(m => ({ from: [0, 0.612, 0.33], way: [0.58 * m, 0.2, 0.86], r: 0.0235, sink: 0.62, bone: 'head' })),
    nose: [{ from: [0, 0.585, 0.44], way: [0, 0.35, 1], r: 0.0125, sink: 0.5, bone: 'head' }],
  },
  paint({ p: [x, y, z], n, c, fur, glow }) {
    const ax = Math.abs(x), belly = smooth(0.35, 0.31, y - 0.05 * n[1]) * smooth(0.05, -0.5, n[1]) * smooth(-0.24, -0.12, z) * smooth(0.066, 0.036, ax); c = mixc(c, CREAM, belly * 0.9);
    const back = smooth(0.45, 0.95, n[1]) * smooth(0.36, 0.42, y) * (y < 0.56 ? 1 : 0.35); c = mixc(c, [0.16, 0.05, 0.03], back * 0.55); // a dark saddle
    if (y > 0.69 && z > 0.2) { const inner = smooth(0.25, 0.7, dot(n, [Math.sign(x) * 0.42, 0.12, 0.9])); c = mixc(c, inner > 0.5 ? [0.5, 0.26, 0.2] : c, inner); c = mixc(c, TEAL, smooth(0.79, 0.85, y)); if (inner > 0.5) fur *= 0.5; }
    const blaze = smooth(0.024, 0.008, ax) * smooth(0.6, 0.63, y) * smooth(0.34, 0.38, z); c = mixc(c, CREAM, blaze * 0.85);
    if (z > 0.25 && y > 0.5 && y < 0.72) { const d = Math.hypot(ax - 0.053, (y - 0.632) * 0.9); c = mixc(c, [0.09, 0.04, 0.025], smooth(0.042, 0.026, d) * smooth(0.3, 0.35, z) * 0.85); fur *= 1 - 0.75 * smooth(0.05, 0.028, d); }
    c = c.map(v => v * (0.82 + 0.36 * fbm(x * 30, y * 30, z * 30)));
    return { c, fur, glow: glow > 0.35 ? smooth(0.35, 0.85, glow) : 0 };
  },
};

// -- Mossback: a slow, heavy grazer that carries a garden --------------------------------------------------------
const UMBER = [0.12, 0.075, 0.042], MOSS = [0.075, 0.13, 0.03], STRAW = [0.34, 0.25, 0.14], SLATE = [0.05, 0.045, 0.042];
const mf = leg('f', 'chest', [[0.3, 0.84, 0.5], [0.33, 0.52, 0.44], [0.32, 0.25, 0.52], [0.32, 0.08, 0.54]], [0.22, 0.155, 0.125, 0.135], [{ a: [0.32, 0.07, 0.54], b: [0.32, 0.065, 0.62], r: 0.14, s: 0.12 }], UMBER, SLATE, { low: { fur: 0.5 } });
const mh = leg('h', 'hips', [[0.28, 0.84, -0.58], [0.34, 0.55, -0.42], [0.32, 0.28, -0.62], [0.32, 0.08, -0.57]], [0.27, 0.17, 0.12, 0.13], [{ a: [0.32, 0.07, -0.57], b: [0.32, 0.065, -0.49], r: 0.135, s: 0.115 }], UMBER, SLATE, { low: { fur: 0.5 } });
const mossback = {
  name: 'mossback', cell: 0.045, k: 0.2, fur: 0.75, ao: 0.1, soft: 0.06, bend: 0.09,
  bones: [['hips', null, [0, 0.9, -0.5]], ['spine', 'hips', [0, 1, -0.05]], ['chest', 'spine', [0, 0.95, 0.4]], ['neck', 'chest', [0, 0.95, 0.78]], ['head', 'neck', [0, 0.9, 1.08]], ['earL', 'head', [0.21, 1.03, 1.12]], ['earR', 'head', [-0.21, 1.03, 1.12]],
    ['tail1', 'hips', [0, 1.02, -1.0]], ['tail2', 'tail1', [0, 0.84, -1.1]], ...mf.bones, ...mh.bones],
  legs: { f: mf.toe, h: mh.toe },
  parts: [
    { a: [0, 0.93, -0.52], b: [0, 0.98, 0], r: 0.42, s: 0.47, bone: 'hips', along: 'spine', colour: UMBER },
    { a: [0, 0.98, 0], b: [0, 0.95, 0.42], r: 0.47, s: 0.41, bone: 'spine', along: 'chest', colour: UMBER },
    { a: [0, 1.12, 0.3], b: [0, 1.06, 0.6], r: 0.32, s: 0.27, bone: 'chest', colour: UMBER },
    { a: [0, 0.96, 0.55], b: [0, 0.94, 1.02], r: 0.33, s: 0.25, bone: 'chest', along: 'neck', colour: UMBER, fur: 1 },
    { a: [0, 0.94, 1.1], b: [0, 0.8, 1.38], r: 0.24, s: 0.17, bone: 'head', colour: UMBER, fur: 0.5 },
    { a: [0.055, 0.76, 1.42], b: [-0.055, 0.76, 1.42], r: 0.145, s: 0.145, bone: 'head', colour: STRAW, fur: 0.14, k: 0.12 },
    { a: [0.15, 0.82, 1.08], b: [0.12, 0.72, 1.16], r: 0.13, s: 0.1, bone: 'head', twin: true, colour: UMBER, fur: 1, k: 0.12 },
    { a: [0.19, 1.05, 1.1], b: [0.43, 0.9, 1.04], r: 0.085, s: 0.05, flat: [unit([0.35, 0.7, 0.62]), 2.4], bone: 'earL', twin: true, colour: UMBER, fur: 0.5, k: 0.07 },
    { a: [0, 1.0, -0.94], b: [0, 0.84, -1.08], r: 0.07, s: 0.045, bone: 'tail1', colour: UMBER, k: 0.08 },
    { a: [0, 0.84, -1.08], b: [0, 0.62, -1.1], r: 0.045, s: 0.07, bone: 'tail2', colour: STRAW, fur: 1, k: 0.05 },
    ...mf.parts, ...mh.parts],
  marks: {
    eyes: [1, -1].map(m => ({ from: [0, 0.93, 1.16], way: [0.9 * m, 0.32, 0.62], r: 0.036, sink: 0.6, bone: 'head' })),
    nose: [1, -1].map(m => ({ from: [0.05 * m, 0.79, 1.42], way: [0.4 * m, 0.25, 1], r: 0.03, sink: 0.15, bone: 'head' })),
  },
  garden: [-0.75, 0.62, 0.5],
  paint({ p: [x, y, z], n, c, fur, glow }) {
    const f = fbm(x * 5, y * 5, z * 5), top = smooth(0.35, 0.8, n[1] + (f - 0.5) * 0.7) * smooth(1.1, 1.25, y) * smooth(1.0, 0.75, z);
    c = mixc(c, STRAW, smooth(0.2, -0.6, n[1]) * smooth(0.45, 0.6, y) * 0.5); // paler below
    c = mixc(c, MOSS.map(v => v * (0.7 + 0.9 * f)), top);
    if (z > 1.0) { const d = Math.hypot(Math.abs(x) - 0.21, y - 1.0, (z - 1.24) * 0.8); fur *= 1 - 0.8 * smooth(0.13, 0.05, d); c = mixc(c, STRAW, smooth(0.13, 0.07, d) * 0.6); }
    if (y < 0.2) c = mixc(c, SLATE, 0.6);
    c = c.map(v => v * (0.7 + 0.6 * fbm(x * 11 + 3, y * 11, z * 11)));
    return { c, fur: mix(fur, 0.35, top), glow };
  },
};

// -- Reedstag: tall and quiet, dappled with lights -----------------------------------------------------------------
const DUSK = [0.2, 0.16, 0.19], PEARL = [0.62, 0.55, 0.53], HOOF = [0.04, 0.035, 0.045];
const rf = leg('f', 'chest', [[0.095, 1.0, 0.31], [0.115, 0.76, 0.24], [0.105, 0.4, 0.31], [0.103, 0.075, 0.32]], [0.1, 0.05, 0.029, 0.023], [{ a: [0.103, 0.06, 0.322], b: [0.103, 0.03, 0.345], r: 0.032, s: 0.034 }], DUSK, HOOF, { low: { colour: DUSK } });
const rh = leg('h', 'hips', [[0.1, 1.04, -0.36], [0.135, 0.78, -0.22], [0.112, 0.5, -0.5], [0.108, 0.075, -0.45]], [0.15, 0.062, 0.031, 0.023], [{ a: [0.108, 0.06, -0.448], b: [0.108, 0.03, -0.425], r: 0.032, s: 0.034 }], DUSK, HOOF, { low: { colour: DUSK } });
const reedstag = {
  name: 'reedstag', cell: 0.0225, k: 0.11, fur: 0.32, ao: 0.05, soft: 0.03, bend: 0.045,
  bones: [['hips', null, [0, 1.06, -0.34]], ['spine', 'hips', [0, 1.09, -0.02]], ['chest', 'spine', [0, 1.06, 0.26]], ['neck', 'chest', [0, 1.17, 0.42]], ['neck2', 'neck', [0, 1.43, 0.56]], ['head', 'neck2', [0, 1.68, 0.65]], ['earL', 'head', [0.055, 1.77, 0.62]], ['earR', 'head', [-0.055, 1.77, 0.62]],
    ['tail1', 'hips', [0, 1.12, -0.53]], ['tail2', 'tail1', [0, 1.02, -0.6]], ...rf.bones, ...rh.bones],
  legs: { f: rf.toe, h: rh.toe },
  parts: [
    { a: [0, 1.07, -0.34], b: [0, 1.06, -0.02], r: 0.165, s: 0.152, bone: 'hips', along: 'spine', colour: DUSK },
    { a: [0, 1.06, -0.02], b: [0, 1.03, 0.27], r: 0.152, s: 0.178, bone: 'spine', along: 'chest', colour: DUSK },
    { a: [0, 1.06, 0.33], b: [0, 1.43, 0.55], r: 0.145, s: 0.085, bone: 'chest', along: 'neck2', colour: DUSK, fur: 0.6 },
    { a: [0, 1.43, 0.55], b: [0, 1.7, 0.65], r: 0.085, s: 0.062, bone: 'neck2', along: 'head', colour: DUSK },
    { a: [0, 1.735, 0.66], b: [0, 1.7, 0.75], r: 0.079, s: 0.062, bone: 'head', colour: DUSK, fur: 0.2, k: 0.05 },
    { a: [0, 1.7, 0.75], b: [0, 1.648, 0.875], r: 0.058, s: 0.037, bone: 'head', colour: PEARL, fur: 0.12, k: 0.05 },
    { a: [0.05, 1.775, 0.625], b: [0.225, 1.875, 0.58], r: 0.043, s: 0.008, flat: [unit([0.12, 0.35, 0.92]), 2.2], bone: 'earL', twin: true, colour: DUSK, fur: 0.25, k: 0.03 },
    { a: [0, 1.13, -0.49], b: [0, 1.0, -0.6], r: 0.05, s: 0.035, bone: 'tail1', along: 'tail2', colour: PEARL, fur: 0.9, k: 0.05 },
    ...rf.parts, ...rh.parts],
  marks: {
    eyes: [1, -1].map(m => ({ from: [0, 1.725, 0.68], way: [0.9 * m, 0.16, 0.42], r: 0.0215, sink: 0.55, bone: 'head' })),
    nose: [{ from: [0, 1.655, 0.84], way: [0, 0.25, 1], r: 0.017, sink: 0.55, bone: 'head' }],
  },
  paint({ p: [x, y, z], n, c, fur, glow }) {
    c = mixc(c, PEARL, Math.max(smooth(0.1, -0.7, n[1]) * smooth(0.78, 0.9, y) * smooth(1.2, 1.05, y), smooth(0.3, 0.8, n[2]) * smooth(1.0, 1.1, y) * smooth(1.66, 1.5, y) * 0.75));
    c = mixc(c, [0.1, 0.08, 0.12], smooth(0.5, 0.95, n[1]) * 0.55);
    if (y > 0.5) c = mixc(c, [0.09, 0.075, 0.1], smooth(0.74, 0.55, y) * 0.5); else if (y > 0.09) c = mixc(c, [0.09, 0.075, 0.1], 0.5);
    if (z > 0.6 && y > 1.6) { const d = Math.hypot(Math.abs(x) - 0.06, y - 1.74, (z - 0.71) * 0.9); c = mixc(c, PEARL, smooth(0.055, 0.03, d) * 0.8); fur *= 1 - 0.6 * smooth(0.05, 0.03, d); }
    // Round lights along the back and flanks.
    let light = 0; const s = 13;
    if (y > 0.93 && y < 1.4 && n[1] > -0.25) for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (let k = -1; k < 2; k++) { const a = Math.floor(x * s) + i, b = Math.floor(y * s) + j, d = Math.floor(z * s) + k, r = hash(a, b, d); if (r < 0.5) light = Math.max(light, smooth(0.034, 0.02, Math.hypot(x - (a + hash(b, d, a)) / s, y - (b + hash(d, a, b)) / s, z - (d + hash(a, d, b)) / s))); }
    c = mixc(c, [0.5, 0.75, 0.7], light * 0.9);
    c = c.map(v => v * (0.85 + 0.3 * fbm(x * 22, y * 22, z * 22)));
    return { c, fur, glow: light * 0.75 };
  },
};

// -- Pufflet: a round river bird ---------------------------------------------------------------------------------
const LAGOON = [0.03, 0.2, 0.24], APRICOT = [0.75, 0.34, 0.12], MILK = [0.8, 0.72, 0.58];
const pufflet = {
  name: 'pufflet', cell: 0.0105, k: 0.05, fur: 0.75, ao: 0.022, soft: 0.014, bend: 0.018,
  bones: [['body', null, [0, 0.16, 0]], ['head', 'body', [0, 0.25, 0.045]], ['wingL', 'body', [0.105, 0.2, 0.01]], ['wingR', 'body', [-0.105, 0.2, 0.01]], ['tail1', 'body', [0, 0.17, -0.11]], ['footL', 'body', [0.045, 0.075, 0.005]], ['footR', 'body', [-0.045, 0.075, 0.005]]],
  legs: null,
  parts: [
    { a: [0, 0.155, -0.02], b: [0, 0.165, 0.03], r: 0.112, s: 0.108, bone: 'body', colour: LAGOON },
    { a: [0, 0.27, 0.05], b: [0, 0.27, 0.06], r: 0.078, s: 0.076, bone: 'head', colour: LAGOON, k: 0.07, fur: 0.6 },
    { a: [0.1, 0.2, 0.03], b: [0.118, 0.13, -0.1], r: 0.048, s: 0.014, flat: [unit([1, 0.15, 0.15]), 2.4], bone: 'wingL', twin: true, colour: [0.02, 0.1, 0.16], k: 0.012, fur: 0.4 },
    { a: [0, 0.165, -0.11], b: [0, 0.215, -0.2], r: 0.036, s: 0.016, flat: [unit([0, 1, 0.55]), 2], bone: 'tail1', colour: [0.02, 0.1, 0.16], k: 0.03 },
    { a: [0.045, 0.08, 0.005], b: [0.045, 0.02, 0.012], r: 0.011, s: 0.009, bone: 'footL', twin: true, colour: APRICOT, fur: 0, k: 0.012 },
    ...[-0.5, 0, 0.5].map(a => ({ a: [0.045, 0.012, 0.012], b: [0.045 + Math.sin(a) * 0.038, 0.009, 0.012 + Math.cos(a) * 0.04], r: 0.009, s: 0.007, bone: 'footL', twin: true, colour: APRICOT, fur: 0, k: 0.012 })),
  ],
  marks: {
    eyes: [1, -1].map(m => ({ from: [0, 0.27, 0.055], way: [0.72 * m, 0.2, 0.7], r: 0.0145, sink: 0.55, bone: 'head' })),
    nose: [{ from: [0, 0.262, 0.06], way: [0, -0.05, 1], r: 0.016, sink: 0.1, bone: 'head' }],
  },
  paint({ p: [x, y, z], n, c, fur, glow }) {
    const front = smooth(-0.01, 0.06, z + (0.17 - y) * 0.25) * smooth(0.235, 0.2, y) * smooth(0.02, 0.05, y) * (Math.abs(x) > 0.108 ? 0 : 1); c = mixc(c, y > 0.03 ? APRICOT : c, front * 0.95);
    if (y > 0.2 && z > 0.03) { const d = Math.hypot(Math.abs(x) - 0.052, y - 0.272); c = mixc(c, MILK, smooth(0.034, 0.022, d) * smooth(0.06, 0.09, z)); fur *= 1 - 0.7 * smooth(0.03, 0.018, d); }
    c = mixc(c, MILK, smooth(0.225, 0.21, y) * smooth(0.195, 0.21, y) * smooth(0, 0.06, z) * 0.9);
    c = c.map(v => v * (0.85 + 0.3 * fbm(x * 60, y * 60, z * 60)));
    return { c, fur, glow };
  },
};

const made = [lanterntail, mossback, reedstag, pufflet].map(build), pieces = [];
let far = 0;
const kinds = made.map(({ data, ...rest }) => ({ ...rest, buffers: data.map(d => { const spot = [far, d.length]; const b = Buffer.from(d.buffer, d.byteOffset, d.byteLength), pad = Buffer.alloc((4 - b.length % 4) % 4); pieces.push(b, pad); far += b.length + pad.length; return spot; }) }));
const chunk = (type, body, fill) => { const pad = Buffer.alloc((4 - body.length % 4) % 4, fill), head = Buffer.alloc(8); head.writeUInt32LE(body.length + pad.length, 0); head.write(type, 4, 'latin1'); return Buffer.concat([head, body, pad]); };
const json = chunk('JSON', Buffer.from(JSON.stringify({ asset: { version: '2.0' }, buffers: [{ byteLength: far }], extras: { kinds } })), ' '), bin = chunk('BIN\0', Buffer.concat(pieces), 0), head = Buffer.alloc(12);
head.write('glTF', 0, 'latin1'); head.writeUInt32LE(2, 4); head.writeUInt32LE(12 + json.length + bin.length, 8);
writeFileSync(new URL('../assets/animals.glb', import.meta.url), Buffer.concat([head, json, bin]));
console.log(((12 + json.length + bin.length) / 1024).toFixed(0), 'KB');
