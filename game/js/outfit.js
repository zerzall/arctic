// Tamsin's canopy dress (tools/canopy.py): moss-green linen with a stitched vine, a skirt of overlapping leaves, a belt and
// boots of chestnut leather. All patterns are worked out in metres of cloth, so they are crisp close by and fade to an even
// tone before they could shimmer. The skirt hangs from her hips on short strings; her legs push it out (gown.js, without a train).
import * as THREE from 'three';
import { drape, trueColour } from './cloth.js';
import { NOISE_GLSL, SUN, patch, time, wind } from './shading.js';
import { clamp, smooth } from './world.js';

const sun = `vec3(${SUN.toArray().map(v => v.toFixed(4)).join(',')})`, f = v => v.toFixed(4);
const TOP = 1.007, MID = 0.012; // how high the skirt begins, and how far forward the middle of it lies
const RINGS = 3;
const MOSS = [0.057, 0.074, 0.031], LEAF = [0.100, 0.122, 0.051], AMBER = [0.54, 0.255, 0.048], CHESTNUT = [0.145, 0.060, 0.026], BRONZE = [0.66, 0.35, 0.13], LEGS = [0.030, 0.019, 0.013];
const rgb = c => `vec3(${c.map(f).join(', ')})`;
const PARTS = ['dress', 'skirt', 'belt', 'leggings', 'shoe', 'sock'];

/** The skirt as it hangs, found from its mesh: how long it is. Shared by the skirt itself and by what lies in its shade. */
const skirt = { uLong: { value: 0.52 }, uBelt: { value: new THREE.Vector2(0.93, 1) }, uRing: { value: Array.from({ length: RINGS + 1 }, () => new THREE.Vector4()) }, uLeg: { value: Array.from({ length: 6 }, () => new THREE.Vector3(0, 0.5, 0)) },
  uFlare: { value: 0 }, uLap: { value: 0 }, uBreeze: { value: new THREE.Vector3() }, uHeavy: { value: 0 }, uAstride: { value: 0 }, uRaise: { value: 0 }, uUnder: { value: 0 }, uSeat: { value: new THREE.Vector2() } };

// -- what the mesh tells about the cut: its open edges, its leaves, which of them lies outside

/** Follows the open edges of a mesh. Gives which vertices are one, which piece each belongs to, and the edges as closed lines. */
function cut(geometry) {
  const at = geometry.attributes.position, index = geometry.index ? geometry.index.array : Uint32Array.from({ length: at.count }, (_, i) => i), n = at.count, one = new Uint32Array(n), P = new Float32Array(n * 3), seen = new Map();
  for (let i = 0; i < n; i++) {
    const x = P[i * 3] = at.getX(i), y = P[i * 3 + 1] = at.getY(i), z = P[i * 3 + 2] = at.getZ(i), key = ((Math.round(x * 5e3) + 16384) * 32768 + Math.round(y * 5e3) + 16384) * 32768 + Math.round(z * 5e3) + 16384, had = seen.get(key);
    if (had === undefined) seen.set(key, one[i] = i); else one[i] = had;
  }
  const root = Uint32Array.from({ length: n }, (_, i) => i), find = i => { while (root[i] !== i) i = root[i] = root[root[i]]; return i; }, sides = new Map();
  for (let t = 0; t < index.length; t += 3) {
    const c = [one[index[t]], one[index[t + 1]], one[index[t + 2]]];
    if (c[0] === c[1] || c[1] === c[2] || c[2] === c[0]) continue;
    for (let k = 0; k < 3; k++) { const a = c[k], b = c[(k + 1) % 3]; root[find(a)] = find(b); const back = b * n + a; if (sides.has(back)) sides.delete(back); else sides.set(a * n + b, [a, b]); }
  }
  const next = new Map(), lines = [];
  for (const [a, b] of sides.values()) next.set(a, b);
  const led = new Set(next.values()), ends = [...next.keys()].filter(a => !led.has(a)); // a line that does not close is followed from its end
  while (next.size) {
    const line = [];
    for (let a = ends.length ? ends.pop() : next.keys().next().value; next.has(a);) { line.push(a); const b = next.get(a); next.delete(a); a = b; if (!next.has(a) && a !== line[0]) { line.push(a); line.open = true; break; } }
    if (line.length > 8) lines.push(line);
  }
  const piece = Uint32Array.from({ length: n }, (_, i) => find(one[i]));
  return { P, piece, index, lines: lines.map(line => {
    const mid = [0, 0, 0], far = [0];
    line.forEach((a, i) => { const b = line[(i + 1) % line.length]; for (let k = 0; k < 3; k++) mid[k] += P[a * 3 + k] / line.length; far.push(far[i] + Math.hypot(P[a * 3] - P[b * 3], P[a * 3 + 1] - P[b * 3 + 1], P[a * 3 + 2] - P[b * 3 + 2])); });
    return { line, mid, far, long: line.open ? 1e3 : far[line.length], open: !!line.open, piece: piece[line[0]] };
  }) };
}

/** `aTrim`: for every vertex how far along the nearest edge it lies, counted both ways from where the line begins, and how far from that edge, in metres; and how much a cloth above it shades it. */
function trim(geometry, kind, { P, piece, lines }, begin) {
  const told = geometry.attributes._along; // the model may say it itself (tools/canopy.py)
  const crossed = kind === 'dress' && told, over = v => crossed && told.getY(v) > 0 && told.getY(v) < told.getX(v); // nearer to the crossing than to neck or sleeve
  const n = P.length / 3, out = new Float32Array(n * 3), CELL = 0.05, cells = new Map(), key = (x, y, z) => (Math.floor(x / CELL) + 64) * 65536 + (Math.floor(y / CELL) + 64) * 256 + Math.floor(z / CELL) + 64;
  for (const l of lines) {
    const from = begin(l); if (from < 0) continue;
    l.line.forEach((a, i) => { if (l.open && i === l.line.length - 1) return; const k = key(P[a * 3], P[a * 3 + 1], P[a * 3 + 2]); if (!cells.has(k)) cells.set(k, []); if (!crossed || told.getX(a) <= Math.abs(told.getY(a))) cells.get(k).push([l, i, from]); });
  }
  for (let v = 0; v < n; v++) {
    if (over(v)) { out[v * 3] = (1.4 - P[v * 3 + 1]) * 1.13; out[v * 3 + 1] = told.getY(v); continue; } // along the crossing, which runs slantwise down
    const x = P[v * 3], y = P[v * 3 + 1], z = P[v * 3 + 2]; let best = 0.0081, along = 0;
    out[v * 3 + 1] = 0.09;
    for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (let k = -1; k < 2; k++) for (const [l, e, from] of cells.get(key(x + i * CELL, y + j * CELL, z + k * CELL)) || []) {
      if (l.piece !== piece[v] ) continue;
      const a = l.line[e] * 3, b = l.line[(e + 1) % l.line.length] * 3, ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], s = clamp(((x - P[a]) * ux + (y - P[a + 1]) * uy + (z - P[a + 2]) * uz) / (ux * ux + uy * uy + uz * uz || 1));
      const d = (x - P[a] - ux * s) ** 2 + (y - P[a + 1] - uy * s) ** 2 + (z - P[a + 2] - uz * s) ** 2;
      if (d < best) { best = d; const w = Math.abs(l.far[e] + (l.far[e + 1] - l.far[e]) * s - l.far[from]); along = Math.min(w, l.long - w); }
    }
    out[v * 3] = along; out[v * 3 + 1] = Math.sqrt(best);
    if (crossed) { const y = told.getY(v); out[v * 3 + 1] = told.getX(v); out[v * 3 + 2] = y < 0 ? smooth(-0.03, -0.001, y) : 0; } // the front is crossed: the upper cloth bears the vine, the lower lies in its shade
  }
  geometry.setAttribute('aTrim', new THREE.BufferAttribute(out, 3));
}
const lowest = (l, P, score) => l.line.reduce((best, a, i) => (score(P[a * 3], P[a * 3 + 1], P[a * 3 + 2]) < score(P[l.line[best] * 3], P[l.line[best] * 3 + 1], P[l.line[best] * 3 + 2]) ? i : best), 0);

/** `aLeaf`: across its leaf and down it in metres, which green, and how much the leaves above shade it; `aOut`: how far it lies outside the innermost cloth. */
function leaves(geometry, { P, piece, index }) {
  const n = P.length / 3, A = 72, B = 20, near = new Float32Array(A * B).fill(9), all = new Map(), way = new Float32Array(n), wide = new Float32Array(n), row = new Float32Array(n), colour = geometry.attributes.color;
  let low = 9; for (let i = 0; i < n; i++) low = Math.min(low, P[i * 3 + 1]);
  const long = TOP - low; skirt.uLong.value = long;
  for (let i = 0; i < n; i++) {
    const x = P[i * 3], z = P[i * 3 + 2] - MID, a = way[i] = Math.atan2(x, z), r = wide[i] = Math.hypot(x, z), p = piece[i]; row[i] = clamp((TOP - P[i * 3 + 1]) / long);
    if (!all.has(p)) all.set(p, { x: 0, z: 0, r: 0, n: 0, over: 0 });
    const o = all.get(p); o.x += Math.sin(a); o.z += Math.cos(a); o.n++;
    const c = Math.floor((a / Math.PI / 2 + 0.5) * A) % A, b = Math.min(B - 1, Math.floor(row[i] * B));
    for (let k = -1; k < 2; k++) { const s = b * A + (c + k + A) % A; near[s] = Math.min(near[s], r); }
  }
  for (let b = 1; b < B; b++) for (let c = 0; c < A; c++) if (near[b * A + c] > 8) near[b * A + c] = near[(b - 1) * A + c];
  const under = (a, d) => { // the innermost cloth there, evened out
    const y = clamp(d * B - 0.5, 0, B - 1), j = Math.min(B - 2, Math.floor(y)), t = y - j, c0 = (a / Math.PI / 2 + 0.5) * A - 0.5 + A, c = Math.floor(c0), g = c0 - c, at = (q, w) => { const m = near[q * A + (w + A) % A]; return m > 8 ? 0 : m; };
    return (at(j, c) * (1 - g) + at(j, c + 1) * g) * (1 - t) + (at(j + 1, c) * (1 - g) + at(j + 1, c + 1) * g) * t;
  };
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) { out[i] = Math.max(0, wide[i] - under(way[i], row[i])); const o = all.get(piece[i]); o.over += out[i]; }
  // Where an outer leaf hangs, drawn into a small picture and softened: beneath it, it is dimmer.
  const outer = p => { const o = all.get(p); return all.size > 1 && o.over / o.n > 0.0035; }, U = 180, V = 48; let shade = new Float32Array(U * V);
  for (let t = 0; t < index.length; t += 3) {
    const q = [index[t], index[t + 1], index[t + 2]]; if (!outer(piece[q[0]])) continue;
    const a0 = way[q[0]], u = q.map(i => (a0 + Math.atan2(Math.sin(way[i] - a0), Math.cos(way[i] - a0))) / Math.PI / 2 * U + U * 1.5), w = q.map(i => row[i] * (V - 1));
    for (let y = Math.floor(Math.min(...w)); y <= Math.ceil(Math.max(...w)); y++) for (let x = Math.floor(Math.min(...u)); x <= Math.ceil(Math.max(...u)); x++) if (y >= 0 && y < V) shade[y * U + x % U] = 1;
  }
  for (let k = 0; k < 2; k++) { const s = new Float32Array(U * V); for (let y = 0; y < V; y++) for (let x = 0; x < U; x++) { let sum = 0; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) sum += shade[clamp(y + j, 0, V - 1) * U + (x + i + U) % U]; s[y * U + x] = sum / 9; } shade = s; }
  const leaf = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    const o = all.get(piece[i]), a = Math.atan2(o.x, o.z), one = Math.hypot(o.x, o.z) / o.n > 0.55, top = outer(piece[i]); // a piece that goes all the way round has no middle
    leaf[i * 4] = one ? Math.atan2(Math.sin(way[i] - a), Math.cos(way[i] - a)) * wide[i] : 0.5 + way[i] * wide[i];
    leaf[i * 4 + 1] = row[i] * long;
    leaf[i * 4 + 2] = colour ? colour.getY(i) : top ? 1 : 0;
    leaf[i * 4 + 3] = top ? 0 : shade[Math.round(row[i] * (V - 1)) * U + Math.floor((way[i] / Math.PI / 2 + 0.5) * U) % U];
  }
  geometry.setAttribute('aLeaf', new THREE.BufferAttribute(leaf, 4));
  geometry.setAttribute('aOut', new THREE.BufferAttribute(out, 1));
}

// -- how the skirt moves

const HANG = /* glsl */`
  attribute float aOut; uniform vec4 uRing[${RINGS + 1}]; uniform vec3 uLeg[6]; uniform float uTime, uLong, uFlare, uLap, uHeavy, uAstride, uRaise; uniform vec3 uBreeze; uniform vec2 uSeat;
  vec2 turned(vec2 p, float a){ float c = cos(a), s = sin(a); return vec2(c * p.x + s * p.y, c * p.y - s * p.x); }
  float past(float x, float soft){ return .5 * (x + sqrt(x * x + soft)); } // max(x, 0.) without a corner
  float far_(vec2 c, vec2 way, float r, float best){ float d = dot(c, way) + r, h = clamp(.5 + .5 * (d - best) / .07, 0., 1.); return mix(best, d, h) + .07 * h * (1. - h); }
  vec3 clear(vec3 q, vec3 a, vec3 b, float r){ // out of a round limb
    vec3 ab = b - a, v = q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0., 1.); float l = length(v); return q + v / max(l, 1e-4) * past(r - l, .0002); }
  vec3 hang(vec3 p, mat4 skin){
    float s = max(${f(TOP)} - p.y, 0.), down = clamp(s / uLong, 0., 1.), out3 = aOut;
    vec3 sewn = (bindMatrixInverse * (skin * (bindMatrix * vec4(p, 1.)))).xyz, belt = (bindMatrixInverse * (skin * (bindMatrix * vec4(0., ${f(TOP)}, ${f(MID)}, 1.)))).xyz;
    float at = down * ${RINGS}., i = min(floor(at), ${RINGS - 1}.);
    vec4 ring = mix(uRing[int(i)], uRing[int(i) + 1], at - i);
    // Round her hips it sits as it was sewn; from there down it hangs by itself.
    float free_ = smoothstep(.1, .5, down); vec2 middle = mix(belt.xz, vec2(0., ${f(MID)}) + ring.xy, free_), out_ = mix(sewn.xz, vec2(0., ${f(MID)}) + ring.xy + turned(p.xz - vec2(0., ${f(MID)}), ring.z), free_) - middle;
    float rest = length(out_), wide = rest, round_ = atan(p.x, p.z), soft = down * down; vec2 way = out_ / max(rest, 1e-4);
    // Air under it: it opens as she turns or falls, and small waves run round it.
    wide += soft * (uFlare + uBreeze.z * (.0052 * sin(round_ * 4. - uTime * 2.3 + p.y * 9.) + .0038 * sin(round_ * 7. + uTime * 3.4 + p.y * 14.)) - .014 * uHeavy);
    float y = p.y + belt.y - ${f(TOP)}, need = -1.;
    for (int n = 0; n < 2; n++) { // her legs are under it: the cloth goes round the furthest of them
      vec3 hip = uLeg[n * 3], knee = uLeg[n * 3 + 1], ankle = uLeg[n * 3 + 2];
      // Thigh and shin run into each other in a bow, for cloth makes no corner at a knee; below it, it falls on from there.
      float a = min((hip.y - y) / max(hip.y - knee.y, .08), 1.4), b = max((knee.y - y) / max(knee.y - ankle.y, .08), -.4), k = smoothstep(-.13, .13, y - knee.y), off = y - knee.y;
      vec2 leg = mix(mix(knee.xz, ankle.xz, min(1. - past(1. - b, .03), .4)), mix(hip.xz, knee.xz, max(a, 0.)), k);
      need = far_(leg - middle, way, mix(mix(.052, .046, clamp(b, 0., 1.)), mix(.074, .058, clamp(a, 0., 1.)), k), need);
      float taut = clamp((dot(knee.xz - middle, way) - .06) / max(belt.y - knee.y, .1), .24, 4.); // from belt to knee it is drawn straight, and does not stand out like a shelf
      need = far_(knee.xz - middle, way, .068 - mix(.24, taut, smoothstep(-.03, .07, off)) * sqrt(off * off + .006), need);
    }
    float push = min(need, rest + .17) + .012 - .005 * uHeavy + out3 - wide;
    wide += past(push, .0005) * smoothstep(mix(.24, .05, uRaise), mix(.54, .3, uRaise), down); // round her hips it is cut wide enough, until she lifts a thigh
    // The cloth is as long as it was: what goes outwards comes up.
    float e0 = .1 * down, e = e0 + max(wide - rest, 0.), fall = sqrt(max(s * s + e0 * e0 - e * e, .3 * s * s));
    vec3 q = vec3(middle + way * wide, belt.y - fall).xzy;
    for (int n = 0; n < 2; n++) { // a shin that swings up behind her carries the hem on it
      vec3 knee = uLeg[n * 3 + 1], ankle = uLeg[n * 3 + 2]; vec2 d = ankle.xz - knee.xz, o = q.xz - knee.xz; float flat_ = dot(d, d), t = clamp(dot(o, d) / max(flat_, 1e-4), 0., 1.), beside = length(o - d * t) / (.1 + out3);
      q.y += past(mix(knee.y, ankle.y, t) + (.058 + out3) * (1. - .5 * beside * beside) - q.y, .0006) * smoothstep(1.3, .5, beside) * smoothstep(.02, .07, flat_) * smoothstep(.35, .6, down); }
    q.xz += uBreeze.xy * soft * (.7 + .3 * sin(uTime * 1.3 + p.x * 3.));
    if (uLap > 0.) { // she sits, or rides astride: it lies on her thighs in front, falls beside them, and hangs down behind her
      float w = smoothstep(-.1, .1, p.x), lean = p.x - mix(-.115, .115, w), aside = abs(p.x) > .115 ? past(abs(p.x) - .17, .001) : 0., side = p.x < 0. ? -1. : 1.;
      vec3 hip = mix(uLeg[3], uLeg[0], w), knee = mix(uLeg[4], uLeg[1], w), T = normalize(knee - hip), N = normalize(vec3(0., 1., 0.) - T * T.y);
      float l = past(s - .12, .002), front = smoothstep(-.25, .45, way.y), back = smoothstep(-.25, -.8, way.y);
      // From the front of her belt it reaches a hand farther than from her hip; what is longer than her thigh goes round the knee and hangs down.
      float lay = l + .14 * smoothstep(0., .2, l), len = length(knee - hip), over_ = max(lay - len, 0.), bow = min(over_ / .08, acos(clamp(-T.y, -1., 1.)));
      vec3 on = hip + T * (min(lay, len) + sin(bow) * (.08 + out3)) + N * (cos(bow) * (.08 + out3) + .012 * smoothstep(.3, 0., l)) + vec3(lean, 0., 0.); // on her lap
      on.x -= side * aside * .5; on.y -= aside * 1.1; on.y -= over_ - bow * .08;
      vec3 by = vec3(hip.x + side * (.075 + out3), hip.y + .04, hip.z) + (T * .62 + vec3(side * .1, -.72, 0.)) * l; // beside her
      float seat = min(l, mix(.04, .09, uAstride)); vec3 rear = vec3(p.x * 1.05, hip.y - .02 - .2 * seat - .95 * (l - seat) + out3, middle.y - .105 - .8 * seat - out3); // behind her, close to her, over the back of the beast or down behind the seat
      vec3 lap = mix(mix(by, on, front), rear, back);
      for (int n = 0; n < 2; n++) { lap = clear(lap, uLeg[n * 3], uLeg[n * 3 + 1], .074 + out3); lap = clear(lap, uLeg[n * 3 + 1], uLeg[n * 3 + 2], .062 + out3); }
      lap += (q - lap) * smoothstep(.3, .0, down); lap.xz += ring.xy * soft * .4; q = mix(q, lap, uLap);
    }
    q = mix(sewn, q, smoothstep(.02, .24, down));
    if (uSeat.x > 0.) { // on the ground: what would hang into it lies spread round her
      vec3 seat = (uLeg[0] + uLeg[3]) * .5; float low = uSeat.y + .006 + .012 * down + out3, into = past(low - q.y, .0003) * uSeat.x; vec2 off = q.xz - seat.xz;
      q.xz += off / max(length(off), .04) * into * .62; q.y += into; q.y += .012 * uSeat.x * smoothstep(0., .1, into) * (.5 + .5 * sin(atan(off.x, off.y) * 17. + into * 9.)); }
    return q;
  }`;

// -- what it is made of

/** GLSL shared by all of it. `vAt`: the place on the cloth in metres. */
const STUFF = /* glsl */`
  ${NOISE_GLSL}
  float fine(float w, float many){ return smoothstep(2.6, .9, w * many); } // 1 while a pattern of so many radians to the metre is wide enough to be seen
  float line(float at, float where, float half_, float w){ return clamp((half_ - abs(at - where)) / w + .5, 0., 1.) * min(1., half_ * 2. / w); }
  // Plain-woven linen: threads over and under, some of them thicker than others. xy: the way the surface rises, z: how light.
  vec3 linen(vec2 m, vec2 w){
    const float K = 5236.; float see = fine(max(w.x, w.y), K); vec2 a = m * K; vec3 o = vec3(0., 0., 1.);
    o.z += .1 * ((vnoise(vec2(m.x * 760., m.y * 30.)) - .5) * smoothstep(1.1, .35, w.x * 760.) + (vnoise(vec2(m.x * 26. + 9., m.y * 700.)) - .5) * smoothstep(1.1, .35, w.y * 700.)) * 2.;
    o.z += .07 * (vnoise(vec2(m.x * 240., m.y * 14.) + 5.) + vnoise(vec2(m.x * 11., m.y * 210.) + 31.) - 1.) * smoothstep(1.1, .35, max(w.x, w.y) * 240.); // the thick threads, seen from farther off
    if (see > 0.) { vec2 s = sin(a), c = cos(a); o.xy = vec2(c.x * s.y, s.x * c.y) * .34 * see; o.z += (.17 * s.x * s.y - .1 * (1. - abs(s.x)) * (1. - abs(s.y))) * see; }
    return o; }
  // A vine in satin stitch: x along the edge, y from it. How much of the cloth it covers, and how light its threads are. grown: 0 to 1, thinner towards its end.
  vec2 vine(vec2 p, float w, float grown){
    const float L = .046; float wave = p.x * 6.2832 / L, stem = .0145 + .0034 * sin(wave), on = line(p.y, stem, .00075 * smoothstep(0., .25, grown), w), light = 1.;
    float half_ = p.x / (L * .5), n = floor(half_), s = mod(n, 2.) < .5 ? 1. : -1.; // a leaf on every bend, on its outer side
    for (int i = 0; i < 2; i++) { float side = i == 0 ? s : -s; vec2 q = vec2((half_ - n - .5) * L * .5 + (i == 0 ? .002 : .0068), (p.y - .0145) * side - (i == 0 ? .0046 : -.0062));
      float turn = i == 0 ? .75 : -.5; q = vec2(cos(turn) * q.x + sin(turn) * q.y, cos(turn) * q.y - sin(turn) * q.x) / mix(.25, 1., grown);
      float u = q.x / (i == 0 ? .0066 : .0042), wide = .0031 * (i == 0 ? 1. : .7) * max(1. - u * u, 0.) * (1. - .35 * u), in_ = clamp((wide - abs(q.y)) / w + .5, 0., 1.) * min(1., wide * 2. / w) * step(abs(u), 1.) * smoothstep(.05, .3, grown);
      light = mix(light, .86 + .2 * sin((q.x * 1.3 + abs(q.y) * 1.6) * 9000.) * fine(w, 9000.) + .2 * step(0., q.y) - .3 * line(q.y, 0., .00022, w), in_); on = max(on, in_); }
    return vec2(on * smoothstep(0., .1, grown), light); }
  // Running stitches along an edge, and the shade of the turned hem beside them.
  float running(float along, float w){ return mix(.6, smoothstep(-.35, .1, sin(along * 1750.)), fine(w, 1750.)); }
  // Lays a relief on the surface: how much it rises from one dot to the next.
  vec3 raised(vec3 n, vec2 up, float face){ vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), r1 = cross(py, n), r2 = cross(n, px); float det = dot(px, r1) * face; return normalize(max(abs(det), 1e-10) * n - sign(det) * (up.x * r1 + up.y * r2)); }`;

/** GLSL: sun that falls on the far side of thin cloth comes through it, warm and green, unless a tree stands before the sun; her own shade does not count. */
const THROUGH = much => `
  #if NUM_DIR_LIGHTS > 0
  { vec3 l_ = directionalLights[0].direction; float behind_ = max(-dot(normal, l_), 0.), glance_ = pow(max(dot(-normalize(vViewPosition), l_), 0.), 3.), lit_ = 1.;
    #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
      lit_ = getShadow(directionalShadowMap[0], directionalLightShadows[0].shadowMapSize, directionalLightShadows[0].shadowIntensity, directionalLightShadows[0].shadowBias - ${(1.5 / 149).toFixed(5)}, directionalLightShadows[0].shadowRadius, vDirectionalShadowCoord[0]);
      #if NUM_DIR_LIGHT_SHADOWS > 1
      lit_ = min(lit_, getShadow(directionalShadowMap[1], directionalLightShadows[1].shadowMapSize, directionalLightShadows[1].shadowIntensity, directionalLightShadows[1].shadowBias, directionalLightShadows[1].shadowRadius, vDirectionalShadowCoord[1]));
      #endif
    #endif
    through_ = directionalLights[0].color * lit_ * (behind_ * .55 + glance_ * .45) * ${much}; }
  #endif`;

/** GLSL: how wet it is, by rain (her shoulders first) and by wading. */
const damp = (WADED, rain) => `float day_ = clamp((1. - uSheen) * 2., 0., 1.), wet_ = max(uSoak * day_ * ${rain}, ${WADED}); diffuseColor.rgb *= mix(vec3(1.), vec3(.42, .46, .44), wet_);`;

/** Dresses one of the meshes named in PARTS. `lights`: what she shares with the rest of her (heroine.js). True if it was one of them. */
export function clothe(mesh, m, { sway, stride, lights }) {
  const kind = m.name;
  if (!PARTS.includes(kind)) return false;
  const { rim, sheen, soak, waded, lantern, WADED } = lights, g = mesh.geometry, linen = kind === 'dress' || kind === 'skirt', loose = kind === 'skirt', leather = kind === 'belt' || kind === 'shoe', pictured = !!m.map;
  if (kind === 'sock') mesh.visible = false; // only worn where shoes are left at the door
  if (linen || kind === 'belt') {
    if (!g.attributes.aTrim) {
      const c = cut(g);
      if (loose) leaves(g, c);
      trim(g, kind, c, l => (loose ? lowest(l, c.P, (x, y) => y) : kind === 'belt' ? 0 : l.mid[1] < 1.07 ? -1 : Math.abs(l.mid[0]) > 0.1 ? lowest(l, c.P, x => -Math.abs(x)) : lowest(l, c.P, (x, y, z) => Math.abs(x) - z)));
      if (kind === 'belt') { g.computeBoundingBox(); skirt.uBelt.value.set(g.boundingBox.min.y, g.boundingBox.max.y); }
    }
    m.color.setRGB(1, 1, 1);
  }
  if (!pictured) { m.roughness = linen ? 0.86 : leather ? 0.55 : 0.9; m.color.setRGB(1, 1, 1); m.metalness = 0; }
  if (linen || kind === 'leggings') m.side = THREE.DoubleSide;
  m.envMapIntensity = linen ? 1.05 : 1;
  const moves = (shader, normals) => {
    Object.assign(shader.uniforms, skirt, { uTime: time });
    const skin = 'mat4 worn_ = skinWeight.x * getBoneMatrix(skinIndex.x) + skinWeight.y * getBoneMatrix(skinIndex.y) + skinWeight.z * getBoneMatrix(skinIndex.z) + skinWeight.w * getBoneMatrix(skinIndex.w);';
    shader.vertexShader = shader.vertexShader.replace('#include <skinning_pars_vertex>', `#include <skinning_pars_vertex>\n${HANG}`).replace('#include <skinning_vertex>', normals ? 'transformed = here_;' : `{ ${skin} transformed = hang(position, worn_); }`);
    if (normals) shader.vertexShader = shader.vertexShader.replace('#include <skinnormal_vertex>', `${skin} vec3 here_ = hang(position, worn_);
      { vec3 a_ = normalize(cross(normal, abs(normal.y) < .9 ? vec3(0., 1., 0.) : vec3(1., 0., 0.))), b_ = cross(normal, a_);
        objectNormal = normalize(cross(hang(position + a_ * .004, worn_) - here_, hang(position + b_ * .004, worn_) - here_) + normal * 1e-9); }`);
  };
  if (loose) {
    mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide });
    mesh.customDepthMaterial.onBeforeCompile = shader => moves(shader, false);
    mesh.customDepthMaterial.customProgramCacheKey = () => 'canopy-skirt-shade';
  }
  patch(m, `canopy-${kind}${pictured ? '-pictured' : ''}`, shader => {
    Object.assign(shader.uniforms, { uRim: rim, uSheen: sheen, uSoak: soak, uWaded: waded, uBelt: skirt.uBelt, uLong: skirt.uLong, uUnder: skirt.uUnder, uSeat: skirt.uSeat, uLegs: { value: 0.62 } }); // under the skirt her leggings lie a little closer, so that they never show through it
    if (loose) moves(shader, true);
    const cutAt = kind === 'dress' ? '' : 'varying vec3 vCut;';
    shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>\n${cutAt} ${kind === 'leggings' ? 'uniform float uLegs;' : ''} varying vec2 vAt; ${linen || kind === 'belt' ? 'varying vec3 vTrim; attribute vec3 aTrim;' : ''} ${loose ? 'varying vec4 vLeaf; attribute vec4 aLeaf;' : kind === 'belt' && g.attributes._along ? 'varying vec4 vLeaf; attribute vec4 _along;' : ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${cutAt && 'vCut = position;'} vAt = ${loose ? 'aLeaf.xy' : 'uv'}; ${linen || kind === 'belt' ? 'vTrim = aTrim;' : ''} ${loose ? 'vLeaf = aLeaf;' : kind === 'belt' && g.attributes._along ? 'vLeaf = _along;' : kind === 'leggings' ? 'transformed -= objectNormal * .009 * smoothstep(uLegs - .02, uLegs + .16, position.y);' : ''}`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\n${cutAt} varying vec2 vAt; ${linen || kind === 'belt' ? 'varying vec3 vTrim;' : ''} ${loose || kind === 'belt' && g.attributes._along ? 'varying vec4 vLeaf;' : ''}
      uniform float uSheen, uSoak, uWaded, uLong, uUnder; ${kind === 'leggings' ? 'uniform vec2 uSeat;' : ''} uniform vec3 uRim; uniform vec2 uBelt; ${kind === 'dress' ? STUFF.replace(NOISE_GLSL, '') : STUFF}
      vec3 rises = vec3(0.), through_ = vec3(0.); float shut = 0., gilt = 0., open_ = 1.;`);
    if (kind === 'dress') drape(shader, { hip: 0.8, hem: 0.7, waist: 1.03, chest: 1.17, deep: 0.002, calm: 0.3, creased: 1, sleeves: true, swing: 0, stride, sway }); // it brings the noise with it
    trueColour(shader, 0.4, '1.02, 1., .94', `${linen ? '.9' : '1.1'} * clamp((1. - uSheen) * 2., 0., 1.)`);
    let F = shader.fragmentShader;
    if (kind === 'leggings') F = F.replace('#include <map_fragment>', '#include <map_fragment>\nif (uSeat.x > .3 && vCut.y > .6) discard; // folded so far, her thighs would come through the skirt that hides them');
    // -- colour
    const opened = '\n#if defined(USE_COLOR) || defined(USE_COLOR_ALPHA)\nopen_ = vColor.r;\n#endif\n';
    const paint = {
      dress: `diffuseColor.rgb = ${rgb(MOSS)} * 1.12;`,
      skirt: `diffuseColor.rgb = mix(${rgb(MOSS)}, ${rgb(LEAF)}, vLeaf.z);`,
    }[kind];
    if (linen) F = F.replace('#include <color_fragment>', `${opened}{ vec2 w = fwidth(vAt), e = fwidth(vTrim.xy); float px_ = max(e.y, 1e-6);
      ${paint}
      vec3 l = linen(vAt, w); diffuseColor.rgb *= l.z * (.94 + .12 * vnoise(vAt * 23. + 3.)); // the dye took a little unevenly
      rises.xy = vec2(dot(l.xy, dFdx(vAt)), dot(l.xy, dFdy(vAt)));
      ${loose ? `float t = vLeaf.y / uLong, grown = smoothstep(.5, .86, t);
      { // every leaf has a rib and veins, stitched in its own green
        float x = abs(vLeaf.x), wx = max(w.x, w.y), in_ = smoothstep(.012, .03, vTrim.y) * step(x, .3) * smoothstep(.1, .22, t), rib = line(vLeaf.x, 0., .0009, wx) * smoothstep(.016, .022, vTrim.y);
        float v_ = vLeaf.y - x * 1.05 + x * x * 2.6, c_ = abs(fract(v_ / .047) - .5) * .047, vein = line(.0235 - c_, 0., .0005, wx * 1.3) * in_ * smoothstep(.002, .012, x);
        float st_ = running(vLeaf.y * 1.1, wx); diffuseColor.rgb *= 1. + (.42 * rib + .3 * vein) * st_ - .16 * in_ * (smoothstep(.006, .001, x) - rib); rises.z += .0003 * (rib + .6 * vein) * st_; }` : 'float grown = 1.;'}
      grown *= smoothstep(5., 2.5, e.x / px_); // where two edges meet, the vine leaves off
      vec2 sew = vine(vTrim.xy, px_, grown); float hem_ = smoothstep(.0052, .0034, vTrim.y), row = line(vTrim.y, .0058, .00045, px_) * running(vTrim.x, max(e.x, e.y));
      diffuseColor.rgb *= 1. - .16 * hem_ - .3 * line(vTrim.y, .0046, .0006, px_);
      gilt = max(sew.x, row * ${loose ? 'mix(.35, .9, grown)' : '.9'}); diffuseColor.rgb = mix(diffuseColor.rgb, ${rgb(AMBER)} * sew.y, gilt); rises.xy *= 1. - gilt; rises.z += .0006 * sew.x + .0004 * hem_;
      ${loose ? 'if (!gl_FrontFacing) diffuseColor.rgb *= .8;' : ''}
      ${damp(WADED, loose ? '.8 * smoothstep(.2, .8, uSoak + .4 * vnoise(vCut.xy * 14.) - .3)' : 'smoothstep(.3, .75, smoothstep(1.2, 1.42, vCut.y) * .85 + .35 * vnoise(vCut.xy * vec2(26., 19.)) + .4 * (uSoak - .6))')} shut = wet_; }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(mix(roughnessFactor, .46, gilt), .5, shut * .85);');
    else if (kind === 'belt') F = F.replace('#include <color_fragment>', `${opened}{ float w = max(max(fwidth(vCut.x), fwidth(vCut.y)), fwidth(vCut.z)), e_ = max(fwidth(vTrim.y), 1e-6); float metal_ = 0.;
      #if defined(USE_COLOR) || defined(USE_COLOR_ALPHA)
        metal_ = smoothstep(.45, .55, vColor.g);
      #endif
      vec2 q = vec2(atan(vCut.x, vCut.z) * .13, vCut.y); float grain = vnoise(q * 1300.) * .6 + vnoise(q * 620. + 7.) * .4, near_ = smoothstep(1.2, .4, w * 900.), worn = vnoise(q * 34.) * .6 + vnoise(q * 90.) * .4;
      diffuseColor.rgb = ${rgb(CHESTNUT)} * (.78 + .44 * worn) * (1. + .34 * (grain - .5) * near_);
      diffuseColor.rgb *= 1. - .45 * smoothstep(.0045, .0005, vTrim.y); // edges burnished dark, and a row of stitches inside them
      float sew = line(vTrim.y, .0065, .0006, e_) * running(vTrim.x, max(w, e_)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.5, .29, .12), sew * .85);
      rises.z = (grain * .00022 * near_ - .0005 * line(vTrim.y, .0065, .001, e_) + .0003 * sew) * (1. - metal_);
      diffuseColor.rgb = mix(diffuseColor.rgb, ${rgb(BRONZE)} * (.75 + .5 * worn), metal_); gilt = metal_; ${g.attributes._along ? `if (metal_ > .5) { vec2 c_ = vLeaf.xy; float el_ = max(fwidth(c_.x), fwidth(c_.y)), at_ = abs(fract((c_.y - abs(c_.x) * .9) / .0062) - .5) * .0062, cut_ = max(line(c_.x, 0., .0006, el_), line(at_, .0031, .0004, el_) * smoothstep(.0002, .0012, abs(c_.x))); diffuseColor.rgb *= 1. - .6 * cut_; } /* the clasp is a leaf with a rib and veins */` : ''} ${damp(WADED, '.5')} shut = wet_ * (1. - metal_); }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(mix(.56 + .12 * (open_ - .5), .34, gilt), .3, shut * .7);')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor = gilt;');
    else F = F.replace('#include <color_fragment>', `${pictured ? '#include <color_fragment>\n' : opened}{ float w = max(max(fwidth(vCut.x), fwidth(vCut.y)), fwidth(vCut.z)), a_ = atan(vCut.x - sign(vCut.x) * .13, vCut.z - .035);
      ${kind === 'shoe' ? (pictured ? '' : `vec2 q = vec2(a_ * .06, vCut.y); float grain = vnoise(q * 1100.) * .6 + vnoise(q * 520.) * .4, near_ = smoothstep(1.2, .4, w * 800.); diffuseColor.rgb = ${rgb(CHESTNUT)} * (.72 + .5 * vnoise(q * 40.)) * (1. + .3 * (grain - .5) * near_); rises.z = grain * .00025 * near_;`)
        : `diffuseColor.rgb = ${rgb(LEGS)} * ${kind === 'sock' ? '.9' : '1.'}; float knit = sin(a_ * ${kind === 'sock' ? '95.' : '150.'}) , see = smoothstep(2.4, .9, w * 2600.); diffuseColor.rgb *= 1. + .2 * knit * see * (.6 + .4 * sin(vCut.y * 3400.) * smoothstep(2.4, .9, w * 3400.)); rises.z = .00016 * knit * see;
        { float bend = exp(-pow((vCut.y - .47) / .05, 2.)) * smoothstep(.03, -.03, vCut.z - .045) + .5 * exp(-pow((vCut.y - .3) / .05, 2.)), n = vnoise(vec2(vCut.y * 58. + a_ * 2.2, a_ * 1.7 + sign(vCut.x) * 5.)); rises.z += .0035 * bend * n * n; } // small creases behind the knee and above the boot`}
      ${damp(WADED, '.6')} shut = wet_; }`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, .32, shut * ${kind === 'shoe' ? '.6' : '.75'});`);
    // -- relief: soft folds, threads and stitches
    F = F.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      { float up_ = rises.z; ${loose ? `
        vec2 d_ = normalize(vCut.xz - vec2(0., ${f(MID)}) + 1e-4); float low_ = smoothstep(.03, .5, vLeaf.y / uLong), n1 = vnoise(d_ * 3.6 + vec2(vCut.y * .9, 7.)), n2 = vnoise(d_ * 7.7 + vec2(3., vCut.y * 1.5)), r_ = (1. - pow(abs(n1 * 2. - 1.), 1.4)) * .62 + (1. - pow(abs(n2 * 2. - 1.), 1.4)) * .38;
        up_ += r_ * .012 * low_; open_ *= mix(1., .66 + .42 * smoothstep(.1, .75, r_), low_);` : ''}
        normal = raised(normal, rises.xy + clamp(vec2(dFdx(up_), dFdy(up_)), -.004, .004), faceDirection); }`);
    // -- light: the shade of belt, hem and overlapping leaves; sun through the cloth; lanterns
    const shade = {
      dress: 'max(smoothstep(uBelt.y + .022, uBelt.y, vCut.y) * .5, vTrim.z * .6)', belt: '0.', leggings: 'smoothstep(-.05, .1, vCut.y - uUnder)', shoe: '0.', sock: '0.',
      skirt: 'max(smoothstep(uBelt.x - .04, uBelt.x, vCut.y) * .7, max(vLeaf.w * .55, gl_FrontFacing ? 0. : .62))',
    }[kind];
    F = F.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      { float hid_ = ${shade}, seen_ = smoothstep(.02, .3, abs(dot(normalize(vNormal), normalize(vViewPosition)))); open_ = clamp(open_, 0., 1.);
        ${linen ? THROUGH(loose ? '.17' : '.04') : ''}
        reflectedLight.indirectDiffuse *= (1. - .72 * hid_) * mix(.5, 1.05, open_); reflectedLight.indirectSpecular *= (1. - .5 * shut) * (1. - .8 * hid_) * mix(.4, 1., open_); reflectedLight.directDiffuse *= mix(.35, 1., seen_) * mix(.75, 1., open_) * (1. - .3 * hid_); reflectedLight.directSpecular *= seen_ * ${linen ? '(1. - .75 * shut)' : '1.'};
        ${kind === 'dress' ? 'float pit_ = smoothstep(.062, .02, distance(vec3(abs(vCut.x), vCut.y, vCut.z * .7), vec3(.158, 1.182, .012))); reflectedLight.directDiffuse *= 1. - .8 * pit_; reflectedLight.indirectDiffuse *= 1. - .3 * pit_;' : ''}
        ${lantern(linen ? 0.46 : 0.36, 0.85, linen ? 0.35 : 0.4)}
        ${linen ? '{ float gleam_ = gilt * clamp(uSheen * 2. - 1., 0., 1.); reflectedLight.directSpecular *= 1. - .9 * gleam_; reflectedLight.directDiffuse /= 1. + .8 * gleam_ * dot(reflectedLight.directDiffuse, vec3(1.)); } // gold thread, not foil, before the lamp of a portrait' : ''}
        ${linen ? `reflectedLight.directDiffuse += through_ * pow(diffuseColor.rgb, vec3(.8)) * vec3(1.04, 1., .5) * (.55 + .5 * open_) * (1. - .45 * vLeafShade) * (1. - .5 * gilt);`.replace('vLeafShade', loose ? 'vLeaf.w' : '0.') : ''} }`)
      .replace('#include <emissivemap_fragment>', `
      { // out of doors the low light catches her outline, in the soft nap of the linen
        vec3 toEye = normalize(vViewPosition), sunDir = normalize((viewMatrix * vec4(${sun}, 0.)).xyz), n_ = normalize(vNormal) * faceDirection; float turned_ = 1. - max(dot(n_, toEye), 0.);
        totalEmissiveRadiance += (diffuseColor.rgb * .8 + ${linen ? '.006' : '.004'}) * uRim * pow(turned_, 2.6) * smoothstep(1., .86, turned_) * (.25 + .75 * max(dot(-toEye, sunDir), 0.)) * smoothstep(-.35, .35, dot(n_, sunDir)) * clamp((1. - uSheen) * 2., 0., 1.) * ${linen ? '1.3' : '.6'}; }`);
    if (kind === 'belt') F = F.replace('#include <aomap_fragment>', 'reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, dot(reflectedLight.indirectSpecular, vec3(.35, .35, .3)) * vec3(1.55, .98, .46), gilt * .95); // bronze must not mirror the wood green\n#include <aomap_fragment>');
    shader.fragmentShader = F;
  });
  return true;
}

/** Moves the skirt. All in the measure she was modelled in. */
export function createSkirt(root, wet = { value: -1 }) {
  let worn = false;
  root.traverse(o => { if (o.isMesh && o.material.name === 'skirt') worn = true; });
  if (!worn) return null;
  const ring = Array.from({ length: RINGS + 1 }, () => ({ at: new THREE.Vector2(), v: new THREE.Vector2(), turn: 0, spin: 0 }));
  const inside = new THREE.Matrix4(), v = new THREE.Vector3(), a = new THREE.Vector2(), last = { at: new THREE.Vector3(1e6, 0, 0), rise: 0 };
  const near = x => Math.atan2(Math.sin(x), Math.cos(x));
  let flare = 0, puff = 0, puffs = 0, lap = 0, blown = 0;
  /** `wet`, above: how high a river has wetted her. `puppet`: her, after she has moved; `air`: she has left the ground; `rides`: she sits astride, 0 to 1. */
  function update(dt, puppet, yaw, ground = null, air = false, rides = 0) {
    const { group, bone } = puppet, model = group.children[0], cy = Math.cos(yaw), sy = Math.sin(yaw), top = ring[0], t = time.value, { x: gx, y: gy, z: gz } = group.position;
    group.updateWorldMatrix(true, true);
    inside.copy(model.matrixWorld).invert();
    const out = q => { const x = q.x - gx, z = q.y - gz; return a.set(cy * x - sy * z, sy * x + cy * z); }; // from the ground she stands on into her own frame
    bone.hips.getWorldPosition(v).applyMatrix4(inside);
    const hx = v.x, hz = v.z + 0.062, e = bone.hips.matrixWorld.elements, facing = Math.atan2(e[8], e[10]); // her hips carry it, and turn a little with every step
    a.copy(top.at);
    top.at.set(gx + cy * hx + sy * hz, gz - sy * hx + cy * hz);
    top.v.subVectors(top.at, a).divideScalar(Math.max(dt, 1e-3));
    let rise = (gy - last.at.y) / Math.max(dt, 1e-3);
    if (Math.hypot(last.at.x - gx, last.at.z - gz) > 0.7 || Math.abs(gy - last.at.y) > 1.5) {
      for (const r of ring) { r.at.copy(top.at); r.v.set(0, 0); r.turn = yaw; r.spin = 0; }
      top.v.set(0, 0); rise = puff = puffs = 0;
    }
    last.at.set(gx, gy, gz);
    last.rise += (rise - last.rise) * (1 - Math.exp(-14 * dt));
    top.turn += near(facing - top.turn);
    // Wind comes in gusts; a soaked hem is heavy and moves less.
    const heavy = smooth(-0.04, 0.08, wet.value - (TOP - skirt.uLong.value)), gust = 0.55 + 0.45 * Math.sin(t * 0.9 + gx * 0.11 + gz * 0.07) + 0.25 * Math.sin(t * 2.3), blow = (1 - 0.7 * heavy) * gust;
    const parts = Math.max(1, Math.ceil(dt / 0.009)), h = Math.min(dt, 0.1) / parts, drag = 1.1 - 0.5 * heavy, loose = air && rides < 0.5 ? 0.062 : 0.04;
    for (let n = 0; n < parts; n++) {
      for (let i = 1; i <= RINGS; i++) {
        const r = ring[i], up = ring[i - 1], low = ring[i + 1], pull = 78;
        r.v.x += h * (pull * (up.at.x - r.at.x + (low ? low.at.x - r.at.x : 0)) + 6 * (up.v.x - r.v.x) - drag * (r.v.x - 0.26 * i * blow * wind.value.x));
        r.v.y += h * (pull * (up.at.y - r.at.y + (low ? low.at.y - r.at.y : 0)) + 6 * (up.v.y - r.v.y) - drag * (r.v.y - 0.26 * i * blow * wind.value.y));
        r.spin += h * (62 * (near(up.turn - r.turn) + (low ? near(low.turn - r.turn) : 0)) - 3.4 * r.spin);
      }
      for (let i = 1; i <= RINGS; i++) {
        const r = ring[i], most = loose * i;
        r.at.addScaledVector(r.v, h);
        r.turn += r.spin * h;
        const far = Math.hypot(r.at.x - top.at.x, r.at.y - top.at.y);
        if (far > most) r.at.sub(top.at).multiplyScalar(most / far).add(top.at);
        r.turn = yaw + clamp(near(r.turn - yaw), -0.2 * i, 0.2 * i);
      }
      // Falling, she sinks into it like a parasol; it lands a moment after she does.
      const want = air && rides < 0.5 ? clamp(-last.rise * 0.018, -0.012, 0.085) : 0;
      puffs += h * (90 * (want - puff) - 9 * puffs);
      puff += h * puffs;
    }
    flare += (Math.min(0.075, Math.abs(ring[RINGS].spin) * 0.05) - flare) * (1 - Math.exp(-4 * dt));
    for (let i = 0; i <= RINGS; i++) { const p = out(ring[i].at); skirt.uRing.value[i].set(p.x, p.y, near(ring[i].turn - yaw), 0); }
    let n = 0;
    for (const s of 'LR') for (const name of ['thigh', 'shin', 'foot']) skirt.uLeg.value[n++].set(0, 0, 0).applyMatrix4(bone[name + s].matrixWorld).applyMatrix4(inside);
    // Both thighs raised: it is a lap.
    const L = skirt.uLeg.value, down = [0, 3].map(k => (L[k].y - L[k + 1].y) / Math.max(L[k].distanceTo(L[k + 1]), 0.01)), upright = Math.max(...down);
    lap += (smooth(0.74, 0.5, upright) - lap) * (1 - Math.exp(-16 * dt));
    if (lap < 0.004) lap = 0;
    blown += (Math.hypot(top.v.x - wind.value.x, top.v.y - wind.value.y) - blown) * (1 - Math.exp(-5 * dt));
    skirt.uLap.value = lap;
    skirt.uRaise.value = smooth(0.96, 0.8, Math.min(...down));
    skirt.uHeavy.value = heavy;
    skirt.uAstride.value = rides;
    skirt.uFlare.value = (flare + puff) * (1 - 0.6 * heavy) * (1 - lap);
    skirt.uUnder.value = TOP - skirt.uLong.value + 0.05 + 2 * Math.max(0, puff);
    skirt.uSeat.value.set(puppet.idles?.state.sit || 0, v.set(gx, gy, gz).applyMatrix4(inside).y); // the ground she sits on
    a.set(wind.value.x, wind.value.y).multiplyScalar(0.008 * blow);
    skirt.uBreeze.value.set(cy * a.x - sy * a.y, sy * a.x + cy * a.y, Math.min(2.2, 0.5 + 0.22 * blown) * (1 - 0.7 * heavy));
  }
  /** What she stands on has moved and turned, and she and her skirt with it. */
  function carry(dx, dz, turn, x, z) {
    const c = Math.cos(turn), s = Math.sin(turn);
    for (const r of ring) { const px = r.at.x - x, pz = r.at.y - z; r.at.set(x + dx + px * c + pz * s, z + dz - px * s + pz * c); r.turn += turn; }
    const px = last.at.x - x, pz = last.at.z - z; last.at.x = x + dx + px * c + pz * s; last.at.z = z + dz - px * s + pz * c;
  }
  return { update, carry, uniforms: skirt, wet };
}
