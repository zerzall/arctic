// Tileable procedural detail textures. Four greyscale patterns are packed into the channels of one RGBA texture,
// so a shader fetches all of them with a single tap and picks one with per-vertex weights.
//
//   ground: R grass strokes   G pebbles / soil   B cracked, layered rock   A fine grain (sand, snow, sugar, asphalt)
//   props:  R leaf clumps     G bark streaks     B stone speckle           A soft blotches
//
// Everything has a mean of 0.5 so it can be applied as `colour *= 1 + (t - 0.5) * k` without changing the overall tone,
// and mipmapping fades it out gracefully with distance.
import * as THREE from 'three';
import { mulberry32 } from './util.js';

// Resolution of the texture being generated. Both are 512: at 256 the texels grow into visible squares as soon as a
// surface is closer than a few metres on a high density screen. Every pixel-sized parameter below scales with S.
let N = 256;
let M = N - 1;
let S = 1;
function setSize(n) { N = n; M = n - 1; S = n / 256; }
const idx = (x, y) => (y & M) * N + (x & M);

/** Spatial hash for tileable lattices. */
function lattice(seed, cells) {
  const r = mulberry32(seed);
  const a = new Float32Array(cells * cells);
  for (let i = 0; i < a.length; i++) a[i] = r();
  return a;
}

/** Tileable value noise with `cells` lattice cells across the texture, smooth interpolation. */
function valueNoise(seed, cx, cy) {
  const lat = lattice(seed, Math.max(cx, cy));
  const w = Math.max(cx, cy);
  const out = new Float32Array(N * N);
  for (let y = 0; y < N; y++) {
    const fy = (y / N) * cy;
    const y0 = Math.floor(fy), ty = fy - y0, sy = ty * ty * (3 - 2 * ty);
    for (let x = 0; x < N; x++) {
      const fx = (x / N) * cx;
      const x0 = Math.floor(fx), tx = fx - x0, sx = tx * tx * (3 - 2 * tx);
      const a = lat[(y0 % cy) * w + (x0 % cx)], b = lat[(y0 % cy) * w + ((x0 + 1) % cx)];
      const c = lat[((y0 + 1) % cy) * w + (x0 % cx)], d = lat[((y0 + 1) % cy) * w + ((x0 + 1) % cx)];
      out[y * N + x] = (a + (b - a) * sx) * (1 - sy) + (c + (d - c) * sx) * sy;
    }
  }
  return out;
}

/** Fractal sum of tileable value noise, 0..1. */
function fbm(seed, cx, cy, octaves = 4) {
  const out = new Float32Array(N * N);
  let amp = 0.5, tot = 0;
  for (let o = 0; o < octaves; o++) {
    const n = valueNoise(seed + o * 101, cx << o, cy << o);
    for (let i = 0; i < out.length; i++) out[i] += n[i] * amp;
    tot += amp;
    amp *= 0.5;
  }
  for (let i = 0; i < out.length; i++) out[i] /= tot;
  return out;
}

/** Tileable cellular noise: F1 and F2 distances in units of a cell, and a random 0..1 value per cell. */
function worley(seed, cells, jitter = 0.9) {
  const r = mulberry32(seed);
  const px = new Float32Array(cells * cells), py = new Float32Array(cells * cells), pv = new Float32Array(cells * cells);
  for (let i = 0; i < px.length; i++) { px[i] = 0.5 + (r() - 0.5) * jitter; py[i] = 0.5 + (r() - 0.5) * jitter; pv[i] = r(); }
  const f1 = new Float32Array(N * N), f2 = new Float32Array(N * N), id = new Float32Array(N * N);
  for (let y = 0; y < N; y++) {
    const fy = (y / N) * cells, cy = Math.floor(fy);
    for (let x = 0; x < N; x++) {
      const fx = (x / N) * cells, cx = Math.floor(fx);
      let a = 9, b = 9, v = 0;
      for (let j = -1; j <= 1; j++) {
        for (let i = -1; i <= 1; i++) {
          const gx = ((cx + i) % cells + cells) % cells, gy = ((cy + j) % cells + cells) % cells;
          const dx = cx + i + px[gy * cells + gx] - fx, dy = cy + j + py[gy * cells + gx] - fy;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < a) { b = a; a = d; v = pv[gy * cells + gx]; } else if (d < b) b = d;
        }
      }
      f1[y * N + x] = a; f2[y * N + x] = b; id[y * N + x] = v;
    }
  }
  return { f1, f2, id };
}

/** Soft, wrapped line strokes accumulated into a buffer (values may be negative). */
function strokes(seed, count, lenMin, lenMax, angle0, angleSpread, amp, width = 1.1) {
  const r = mulberry32(seed);
  const out = new Float32Array(N * N);
  for (let s = 0; s < count; s++) {
    const x0 = r() * N, y0 = r() * N;
    const a = angle0 + (r() - 0.5) * angleSpread;
    const len = lenMin + r() * (lenMax - lenMin);
    const v = (r() < 0.5 ? -1 : 1) * (0.35 + 0.65 * r()) * amp;
    const dx = Math.cos(a), dy = Math.sin(a);
    const steps = Math.ceil(len * 2);
    for (let k = 0; k <= steps; k++) {
      const t = k / steps;
      const taper = Math.sin(t * Math.PI); // fade the ends so strokes look like blades, not sticks
      const x = x0 + dx * len * t, y = y0 + dy * len * t;
      const xi = Math.floor(x), yi = Math.floor(y);
      const fx = x - xi, fy = y - yi;
      const w = v * taper * 0.5 * width;
      out[idx(xi, yi)] += w * (1 - fx) * (1 - fy);
      out[idx(xi + 1, yi)] += w * fx * (1 - fy);
      out[idx(xi, yi + 1)] += w * (1 - fx) * fy;
      out[idx(xi + 1, yi + 1)] += w * fx * fy;
    }
  }
  return out;
}

function blur(src, passes = 1) {
  let a = src, b = new Float32Array(N * N);
  for (let p = 0; p < passes; p++) {
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        b[y * N + x] = (a[idx(x, y)] * 4 + a[idx(x - 1, y)] * 2 + a[idx(x + 1, y)] * 2 + a[idx(x, y - 1)] * 2 + a[idx(x, y + 1)] * 2
          + a[idx(x - 1, y - 1)] + a[idx(x + 1, y - 1)] + a[idx(x - 1, y + 1)] + a[idx(x + 1, y + 1)]) / 16;
      }
    }
    [a, b] = [b, a];
  }
  return a;
}

/** Remap so the mean is 0.5 and most values land within about 0.12..0.88. */
function normalise(a, spread = 0.19) {
  let m = 0;
  for (let i = 0; i < a.length; i++) m += a[i];
  m /= a.length;
  let v = 0;
  for (let i = 0; i < a.length; i++) v += (a[i] - m) * (a[i] - m);
  const sd = Math.sqrt(v / a.length) || 1;
  const out = new Float32Array(a.length);
  for (let i = 0; i < a.length; i++) out[i] = Math.min(1, Math.max(0, 0.5 + ((a[i] - m) / sd) * spread));
  return out;
}

function pack(r, g, b, a) {
  const data = new Uint8Array(N * N * 4);
  for (let i = 0; i < N * N; i++) {
    data[i * 4] = Math.round(r[i] * 255);
    data[i * 4 + 1] = Math.round(g[i] * 255);
    data[i * 4 + 2] = Math.round(b[i] * 255);
    data[i * 4 + 3] = Math.round(a[i] * 255);
  }
  const tex = new THREE.DataTexture(data, N, N, THREE.RGBAFormat, THREE.UnsignedByteType);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 16;
  tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// ------------------------------------------------------------------------------------------------ ground

function groundTexture() {
  setSize(512);
  // grass seen from above: round tufts of varying tone, bright blade strokes, a soft mottle
  const gs = blur(strokes(11, 900 * S * S, 4 * S, 10 * S, 0, Math.PI * 2, 1.0, 2.2), 1 + (S > 1 ? 1 : 0));
  const gm = fbm(12, 5, 5, 4);
  const gp = worley(13, 21, 0.95);
  const grass = new Float32Array(N * N);
  for (let i = 0; i < grass.length; i++) {
    const tuft = Math.max(0, 1 - gp.f1[i] * 1.25);
    grass[i] = Math.abs(gs[i]) * 1.8 + (tuft - 0.45) * 0.9 + (gp.id[i] - 0.5) * 0.45 + (gm[i] - 0.5) * 1.0;
  }

  // soil and gravel: pebbles of two sizes, each with its own tone, dark seams, domed highlights
  const w1 = worley(21, 14, 0.9), w2 = worley(23, 33, 0.9), wn = fbm(22, 6, 6, 3);
  const soil = new Float32Array(N * N);
  for (let i = 0; i < soil.length; i++) {
    const d1 = Math.max(0, 1 - w1.f1[i] * 1.2), g1 = Math.min(1, (w1.f2[i] - w1.f1[i]) * 3.0);
    const d2 = Math.max(0, 1 - w2.f1[i] * 1.2), g2 = Math.min(1, (w2.f2[i] - w2.f1[i]) * 3.2);
    const big = d1 * 0.5 * (0.5 + 0.5 * g1) - 0.2 * (1 - g1) + (w1.id[i] - 0.5) * 0.5;
    const small = d2 * 0.4 * (0.5 + 0.5 * g2) - 0.16 * (1 - g2) + (w2.id[i] - 0.5) * 0.4;
    soil[i] = big * 0.7 + small * 0.6 + (wn[i] - 0.5) * 0.5;
  }

  // rock: strata that wobble, a network of cracks, and a tone per block
  const warp = fbm(31, 3, 3, 4), w3 = worley(32, 6, 0.9), rn = fbm(33, 12, 12, 3), w4 = worley(34, 17, 0.9);
  const rock = new Float32Array(N * N);
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const i = y * N + x;
      const band = Math.sin(((y / N) + (warp[i] - 0.5) * 0.22) * Math.PI * 2 * 7);
      const crack = 1 - Math.min(1, (w3.f2[i] - w3.f1[i]) * 6);
      const crack2 = 1 - Math.min(1, (w4.f2[i] - w4.f1[i]) * 8);
      rock[i] = band * 0.32 + (rn[i] - 0.5) * 0.9 - crack * 0.6 - crack2 * 0.12 + (w3.id[i] - 0.5) * 0.4;
    }
  }

  // fine grain: sand, snow, sugar and tarmac all want a soft speckle with the odd glint
  const r = mulberry32(41);
  const raw = new Float32Array(N * N);
  for (let i = 0; i < raw.length; i++) raw[i] = r() - 0.5 + (r() > 0.992 ? 1.4 : 0);
  const grainB = blur(raw, 2 + (S > 1 ? 2 : 0));
  const gb = fbm(42, 6, 6, 3);
  const grain = new Float32Array(N * N);
  for (let i = 0; i < grain.length; i++) grain[i] = grainB[i] * 5.0 + (gb[i] - 0.5) * 0.7;

  return pack(normalise(grass, 0.17), normalise(soil, 0.15), normalise(rock, 0.2), normalise(grain, 0.16));
}

// ------------------------------------------------------------------------------------------------ props

function propTexture() {
  setSize(512);
  // leaf clumps: domes with light tips, scattered with small blades
  const w1 = worley(51, 7, 0.9);
  const ls = strokes(52, 1500 * S * S, 6 * S, 14 * S, 0, Math.PI * 2, 1, 1.1);
  const lm = fbm(53, 5, 5, 3);
  const leaf = new Float32Array(N * N);
  for (let i = 0; i < leaf.length; i++) {
    const dome = Math.max(0, 1 - w1.f1[i] * 1.15);
    const edge = Math.min(1, (w1.f2[i] - w1.f1[i]) * 3.0);
    leaf[i] = dome * 0.95 - 0.5 * (1 - edge) + ls[i] * 0.42 + (lm[i] - 0.5) * 0.4;
  }

  // bark: long vertical furrows of varying depth, a few knots
  const bn = valueNoise(61, 26, 3), bn2 = valueNoise(62, 52, 6), bk = fbm(63, 4, 4, 3);
  const bark = new Float32Array(N * N);
  for (let i = 0; i < bark.length; i++) {
    const fur = Math.abs(bn[i] - 0.5) * 2;
    bark[i] = (1 - fur) * 0.9 + (bn2[i] - 0.5) * 0.7 + (bk[i] - 0.5) * 0.5;
  }

  // stone: a granular speckle with the odd crack and soft lichen patches
  const w2 = worley(71, 8, 0.9), sn = fbm(72, 20, 20, 2), sl = fbm(73, 4, 4, 4);
  const sr = mulberry32(74);
  const stone = new Float32Array(N * N);
  for (let i = 0; i < stone.length; i++) {
    const crack = 1 - Math.min(1, (w2.f2[i] - w2.f1[i]) * 7);
    stone[i] = (sn[i] - 0.5) * 1.2 + (sr() - 0.5) * 0.5 + (sl[i] - 0.5) * 0.9 - crack * 0.6;
  }

  // soft blotches for painted or plastered surfaces
  const blot = normalise(fbm(81, 5, 5, 4), 0.14);

  return pack(normalise(leaf, 0.2), normalise(bark, 0.18), normalise(blur(stone, 1 + (S > 1 ? 1 : 0)), 0.2), blot);
}

/**
 * GLSL: perturb a view-space normal by the screen-space slope of a height (metres) at surface point p. The tilt is
 * capped, so detail finer than a pixel can never turn into noise.
 */
export const BUMP_GLSL = `
vec3 bumpN(vec3 p, vec3 n, float hgt, float k) {
  vec3 sx = dFdx(p), sy = dFdy(p);
  vec3 r1 = cross(sy, n), r2 = cross(n, sx);
  float det = dot(sx, r1);
  float gx = dFdx(hgt) / max(length(sx), 1e-4), gy = dFdy(hgt) / max(length(sy), 1e-4);
  k *= min(1.0, 0.4 / max(length(vec2(gx, gy)), 1e-4));
  vec3 grad = sign(det) * (dFdx(hgt) * r1 + dFdy(hgt) * r2) * k;
  return normalize(abs(det) * n - grad);
}`;

let _ground = null, _prop = null;
export function groundDetail() { return _ground || (_ground = groundTexture()); }
export function propDetail() { return _prop || (_prop = propTexture()); }

/** Raw pixel data, for tests that want to look at the patterns. */
export const _internals = { groundTexture, propTexture, N };
