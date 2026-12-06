// Shared math helpers, seeded noise and a small flat-shaded geometry builder.
import * as THREE from 'three';

export const PI = Math.PI;
export const TAU = Math.PI * 2;
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const mod = (a, n) => ((a % n) + n) % n;
export const sign = (v) => (v < 0 ? -1 : 1);
export const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
export const saturate = (v) => clamp(v, 0, 1);
export const damp = (a, b, lambda, dt) => a + (b - a) * (1 - Math.exp(-lambda * dt));
export const dampAngle = (a, b, lambda, dt) => {
  let d = mod(b - a + PI, TAU) - PI;
  return a + d * (1 - Math.exp(-lambda * dt));
};
export const approach = (v, target, step) => (v < target ? Math.min(v + step, target) : Math.max(v - step, target));

// ---------- seeded random ----------
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function ihash(x, y) {
  let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return (h ^ (h >>> 16)) >>> 0;
}
export const hash2 = (x, y) => ihash(x | 0, y | 0) / 4294967296;

const GX = [1, -1, 1, -1, 1, -1, 0, 0];
const GY = [1, 1, -1, -1, 0, 0, 1, -1];

/** Gradient noise, roughly in [-1, 1]. */
export function noise2(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10);
  const v = yf * yf * yf * (yf * (yf * 6 - 15) + 10);
  const a = ihash(xi, yi) & 7, b = ihash(xi + 1, yi) & 7, c = ihash(xi, yi + 1) & 7, d = ihash(xi + 1, yi + 1) & 7;
  const n00 = GX[a] * xf + GY[a] * yf;
  const n10 = GX[b] * (xf - 1) + GY[b] * yf;
  const n01 = GX[c] * xf + GY[c] * (yf - 1);
  const n11 = GX[d] * (xf - 1) + GY[d] * (yf - 1);
  const x0 = n00 + (n10 - n00) * u;
  const x1 = n01 + (n11 - n01) * u;
  return (x0 + (x1 - x0) * v) * 1.15;
}

export function fbm2(x, y, oct = 4, lac = 2.03, gain = 0.5) {
  let amp = 1, f = 1, sum = 0, norm = 0;
  for (let i = 0; i < oct; i++) {
    sum += amp * noise2(x * f + i * 17.31, y * f + i * 9.17);
    norm += amp;
    amp *= gain;
    f *= lac;
  }
  return sum / norm;
}

/** Ridged noise in [0, 1], sharp peaks. */
export function ridged2(x, y, oct = 4) {
  let amp = 1, f = 1, sum = 0, norm = 0, prev = 1;
  for (let i = 0; i < oct; i++) {
    let n = 1 - Math.abs(noise2(x * f + i * 31.7, y * f + i * 5.3));
    n = n * n;
    sum += n * amp * prev;
    prev = clamp(n * 1.6, 0.2, 1);
    norm += amp;
    amp *= 0.5;
    f *= 2.07;
  }
  return sum / norm;
}

// ---------- colour helpers ----------
const colorCache = new Map();
export function col(hex) {
  let c = colorCache.get(hex);
  if (!c) {
    c = new THREE.Color(hex);
    colorCache.set(hex, c);
  }
  return c;
}
export function mixColor(out, a, b, t) {
  out.r = a.r + (b.r - a.r) * t;
  out.g = a.g + (b.g - a.g) * t;
  out.b = a.b + (b.b - a.b) * t;
  return out;
}
/** Return a new colour = base * (1 + delta) with a hue wiggle. */
export function tint(base, amount, rng) {
  const c = new THREE.Color(base);
  const k = 1 + (rng() - 0.5) * 2 * amount;
  c.r = clamp(c.r * k * (1 + (rng() - 0.5) * amount * 0.5), 0, 1);
  c.g = clamp(c.g * k, 0, 1);
  c.b = clamp(c.b * k * (1 + (rng() - 0.5) * amount * 0.5), 0, 1);
  return c;
}

// ---------- transforms ----------
const _e = new THREE.Euler();
const _q = new THREE.Quaternion();
const _s = new THREE.Vector3();
const _p = new THREE.Vector3();
/** Build a Matrix4 from translation, Euler rotation and scale. */
export function M(x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
  _e.set(rx, ry, rz, 'YXZ');
  _q.setFromEuler(_e);
  _p.set(x, y, z);
  _s.set(sx, sy, sz);
  return new THREE.Matrix4().compose(_p, _q, _s);
}

// ---------- geometry builder ----------
const _v = new THREE.Vector3();
const _n = new THREE.Vector3();
const _nm = new THREE.Matrix3();
const _tc = new THREE.Color();
const IDENT = new THREE.Matrix4();

function toColor(c) {
  if (c && c.isColor) return c;
  return _tc.set(c);
}

/**
 * Accumulates flat-shaded, vertex-coloured triangles from primitives.
 * Colour can be a hex number, a THREE.Color, or a function (v, n) => colour.
 */
export class GeoBuilder {
  constructor() {
    this.p = [];
    this.n = [];
    this.c = [];
  }

  get triangles() {
    return this.p.length / 9;
  }

  /** Append any THREE geometry. */
  add(geo, matrix = IDENT, color = 0xffffff) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    g.computeVertexNormals();
    _nm.getNormalMatrix(matrix);
    const P = g.attributes.position;
    const N = g.attributes.normal;
    const fn = typeof color === 'function';
    let flat = null;
    if (!fn) {
      const cc = toColor(color);
      flat = [cc.r, cc.g, cc.b];
    }
    for (let i = 0; i < P.count; i++) {
      _v.fromBufferAttribute(P, i).applyMatrix4(matrix);
      _n.fromBufferAttribute(N, i).applyMatrix3(_nm).normalize();
      this.p.push(_v.x, _v.y, _v.z);
      this.n.push(_n.x, _n.y, _n.z);
      if (fn) {
        const cc = toColor(color(_v, _n, i));
        this.c.push(cc.r, cc.g, cc.b);
      } else this.c.push(flat[0], flat[1], flat[2]);
    }
    g.dispose();
    return this;
  }

  /** Axis aligned box from min to max corner. col may be one colour or {top,bottom,px,nx,pz,nz,side}. */
  box(x0, y0, z0, x1, y1, z1, col = 0xffffff) {
    const pick = (face) => {
      if (col && !col.isColor && typeof col === 'object') {
        return toColor(col[face] ?? col.side ?? col.all ?? 0xffffff);
      }
      return toColor(col);
    };
    const faces = [
      // [normal], [4 corners]
      ['px', 1, 0, 0, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]],
      ['nx', -1, 0, 0, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]],
      ['top', 0, 1, 0, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]],
      ['bottom', 0, -1, 0, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]],
      ['pz', 0, 0, 1, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]],
      ['nz', 0, 0, -1, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]],
    ];
    for (const f of faces) {
      const c = pick(f[0]);
      const [nx, ny, nz] = [f[1], f[2], f[3]];
      const q = [f[4], f[5], f[6], f[7]];
      for (const idx of [0, 1, 2, 0, 2, 3]) {
        const v = q[idx];
        this.p.push(v[0], v[1], v[2]);
        this.n.push(nx, ny, nz);
        this.c.push(c.r, c.g, c.b);
      }
    }
    return this;
  }

  /** Box by center and size. */
  boxC(cx, cy, cz, sx, sy, sz, col) {
    return this.box(cx - sx / 2, cy - sy / 2, cz - sz / 2, cx + sx / 2, cy + sy / 2, cz + sz / 2, col);
  }

  /** Box with transform matrix (unit box scaled by size). */
  boxM(matrix, sx, sy, sz, col) {
    const b = new THREE.BoxGeometry(sx, sy, sz);
    return this.add(b, matrix, col);
  }

  cyl(cx, cy, cz, rTop, rBot, h, seg, col, rx = 0, ry = 0, rz = 0) {
    return this.add(new THREE.CylinderGeometry(rTop, rBot, h, seg), M(cx, cy, cz, rx, ry, rz), col);
  }

  cone(cx, cy, cz, r, h, seg, col, rx = 0, ry = 0, rz = 0) {
    return this.add(new THREE.ConeGeometry(r, h, seg), M(cx, cy, cz, rx, ry, rz), col);
  }

  sphere(cx, cy, cz, r, col, detail = 1, sx = 1, sy = 1, sz = 1) {
    return this.add(new THREE.IcosahedronGeometry(r, detail), M(cx, cy, cz, 0, 0, 0, sx, sy, sz), col);
  }

  /** A single quad from 4 points (counter-clockwise seen from the front). */
  quad(a, b, c, d, col) {
    const cc = toColor(col);
    const e1 = _v.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).clone();
    const e2 = _n.set(d[0] - a[0], d[1] - a[1], d[2] - a[2]).clone();
    const nrm = e1.cross(e2).normalize();
    for (const idx of [a, b, c, a, c, d]) {
      this.p.push(idx[0], idx[1], idx[2]);
      this.n.push(nrm.x, nrm.y, nrm.z);
      this.c.push(cc.r, cc.g, cc.b);
    }
    return this;
  }

  tri(a, b, c, col) {
    const cc = toColor(col);
    const e1 = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    const e2 = new THREE.Vector3(c[0] - a[0], c[1] - a[1], c[2] - a[2]);
    const nrm = e1.cross(e2).normalize();
    for (const v of [a, b, c]) {
      this.p.push(v[0], v[1], v[2]);
      this.n.push(nrm.x, nrm.y, nrm.z);
      this.c.push(cc.r, cc.g, cc.b);
    }
    return this;
  }

  /** Oriented box: centre c, axes r,u,f (arrays or Vector3), half sizes. col may be a face map. */
  boxO(c, r, u, f, hx, hy, hz, col = 0xffffff, skipBottom = false) {
    const rr = [r.x ?? r[0], r.y ?? r[1], r.z ?? r[2]];
    const uu = [u.x ?? u[0], u.y ?? u[1], u.z ?? u[2]];
    const ff = [f.x ?? f[0], f.y ?? f[1], f.z ?? f[2]];
    const cc = [c.x ?? c[0], c.y ?? c[1], c.z ?? c[2]];
    const P = (sx, sy, sz) => [
      cc[0] + rr[0] * hx * sx + uu[0] * hy * sy + ff[0] * hz * sz,
      cc[1] + rr[1] * hx * sx + uu[1] * hy * sy + ff[1] * hz * sz,
      cc[2] + rr[2] * hx * sx + uu[2] * hy * sy + ff[2] * hz * sz,
    ];
    const pick = (face) => (col && !col.isColor && typeof col === 'object' ? toColor(col[face] ?? col.side ?? col.all ?? 0xffffff) : toColor(col));
    const neg = (a) => [-a[0], -a[1], -a[2]];
    const A = P(-1, -1, -1), B = P(1, -1, -1), C = P(1, 1, -1), D = P(-1, 1, -1);
    const E = P(-1, -1, 1), F = P(1, -1, 1), G = P(1, 1, 1), H = P(-1, 1, 1);
    const faces = [
      ['top', uu, [D, H, G, C]], ['px', rr, [B, F, G, C]], ['nx', neg(rr), [E, A, D, H]],
      ['pz', ff, [F, E, H, G]], ['nz', neg(ff), [A, B, C, D]],
    ];
    if (!skipBottom) faces.push(['bottom', neg(uu), [A, E, F, B]]);
    for (const [name, n, q] of faces) {
      const k = pick(name);
      for (const i of [0, 1, 2, 0, 2, 3]) {
        this.p.push(q[i][0], q[i][1], q[i][2]);
        this.n.push(n[0], n[1], n[2]);
        this.c.push(k.r, k.g, k.b);
      }
    }
    return this;
  }

  /** Square-section beam from point a to point b (arrays). */
  beam(a, b, w, h, col = 0xffffff, up = null) {
    const f = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const len = Math.hypot(f[0], f[1], f[2]);
    if (len < 1e-5) return this;
    f[0] /= len; f[1] /= len; f[2] /= len;
    let ux = up ? (up.x ?? up[0]) : 0, uy = up ? (up.y ?? up[1]) : 1, uz = up ? (up.z ?? up[2]) : 0;
    // r = f x up
    let r = [f[1] * uz - f[2] * uy, f[2] * ux - f[0] * uz, f[0] * uy - f[1] * ux];
    let rl = Math.hypot(r[0], r[1], r[2]);
    if (rl < 1e-3) { ux = 1; uy = 0; uz = 0; r = [f[1] * uz - f[2] * uy, f[2] * ux - f[0] * uz, f[0] * uy - f[1] * ux]; rl = Math.hypot(r[0], r[1], r[2]); }
    r = [r[0] / rl, r[1] / rl, r[2] / rl];
    const u = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]];
    return this.boxO([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], r, u, f, w / 2, h / 2, len / 2, col, false);
  }

  /** Merge another builder, optionally transformed. */
  append(other, matrix) {
    if (!matrix) {
      this.p.push(...other.p);
      this.n.push(...other.n);
      this.c.push(...other.c);
      return this;
    }
    _nm.getNormalMatrix(matrix);
    for (let i = 0; i < other.p.length; i += 3) {
      _v.set(other.p[i], other.p[i + 1], other.p[i + 2]).applyMatrix4(matrix);
      _n.set(other.n[i], other.n[i + 1], other.n[i + 2]).applyMatrix3(_nm).normalize();
      this.p.push(_v.x, _v.y, _v.z);
      this.n.push(_n.x, _n.y, _n.z);
    }
    for (let i = 0; i < other.c.length; i++) this.c.push(other.c[i]);
    return this;
  }

  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.p), 3));
    g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(this.n), 3));
    g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(this.c), 3));
    g.computeBoundingSphere();
    g.computeBoundingBox();
    return g;
  }
}

// ---------- shared materials ----------
export const MAT = {
  lit: new THREE.MeshLambertMaterial({ vertexColors: true }),
  litDouble: new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }),
  glow: new THREE.MeshBasicMaterial({ vertexColors: true }),
  glowDouble: new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }),
};

/** 1 while the post-processing pipeline is on: emissive things may then exceed 1.0 so the bloom picks them up. */
export const HDR = { value: 0 };

/** Materials of glowing things. With post-processing on they skip tone mapping and are pushed past 1.0. */
export const glowMats = [MAT.glow, MAT.glowDouble];
export function setGlowBoost(k, hdr) {
  for (const m of glowMats) {
    m.color.setScalar(k);
    if (m.toneMapped === hdr) { m.toneMapped = !hdr; m.needsUpdate = true; }
  }
}

export function disposeObject(obj) {
  obj.traverse((o) => {
    if (o.geometry && !o.geometry.userData.shared) o.geometry.dispose();
    if (o.isInstancedMesh) o.dispose();
  });
}

// Reusable vector pool for per-frame math
export const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
