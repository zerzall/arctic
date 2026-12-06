// The railway: a closed star-shaped loop, sampled every ~2 m, with frames, banking,
// fast nearest-point queries and the placement of stations, bridges and tunnels.
import * as THREE from 'three';
import { LOOP, ELEVATION, ZONES, ZONE_SPAN, ZONE_BLEND, FEATURES, ZONE_COUNT } from './config.js';
import { TAU, mod, lerp, clamp, smoothstep } from './util.js';

export const GAUGE = 1.435;

function windinessAt(u, W) {
  const n = W.length;
  const f = mod(u, 1) * n - 0.5;
  const i0 = Math.floor(f);
  const t = f - i0;
  const a = W[mod(i0, n)], b = W[mod(i0 + 1, n)];
  return a + (b - a) * (t * t * (3 - 2 * t));
}

export function loopRadius(theta, P = LOOP) {
  let r = P.R0;
  for (const [k, a, ph] of P.terms) r += a * Math.cos(k * theta + ph);
  r += P.wiggle.amp * windinessAt(theta / TAU, P.windiness) * Math.cos(P.wiggle.k * theta + P.wiggle.phase);
  return r;
}

/** Periodic monotone-ish Hermite interpolation through the elevation keys. */
export function makeElevation(keys = ELEVATION) {
  const pts = keys.slice(0, -1); // drop the duplicated end key
  const n = pts.length;
  const U = pts.map((p) => p[0]);
  const Y = pts.map((p) => p[1]);
  const slope = [];
  for (let i = 0; i < n; i++) {
    const ip = (i + n - 1) % n, inx = (i + 1) % n;
    const up = U[ip] + (ip > i ? -1 : 0), un = U[inx] + (inx < i ? 1 : 0);
    const dyp = Y[i] - Y[ip], dyn = Y[inx] - Y[i];
    let m = (Y[inx] - Y[ip]) / (un - up);
    if (dyp * dyn <= 0) m = 0;
    slope.push(m);
  }
  return function elevationAt(u) {
    u = mod(u, 1);
    let i = 0;
    for (let k = 0; k < n; k++) if (U[k] <= u) i = k;
    const j = (i + 1) % n;
    const u0 = U[i], u1 = j === 0 ? U[0] + 1 : U[j];
    const h = u1 - u0;
    const t = (u - u0) / h;
    const t2 = t * t, t3 = t2 * t;
    return (
      (2 * t3 - 3 * t2 + 1) * Y[i] + (t3 - 2 * t2 + t) * h * slope[i] +
      (-2 * t3 + 3 * t2) * Y[j] + (t3 - t2) * h * slope[j]
    );
  };
}

// ---------- spatial index ----------
const KEY = (cx, cz) => ((cx + 2048) << 12) | (cz + 2048);

class Grid {
  constructor(cell, step, xs, zs, n) {
    this.cell = cell;
    this.step = step;
    this.m = new Map();
    for (let i = 0; i < n; i += step) {
      const k = KEY(Math.floor(xs[i] / cell), Math.floor(zs[i] / cell));
      let a = this.m.get(k);
      if (!a) this.m.set(k, (a = []));
      a.push(i);
    }
  }
}

export function makeFrame() {
  return {
    pos: new THREE.Vector3(), tan: new THREE.Vector3(), right: new THREE.Vector3(), up: new THREE.Vector3(),
    bank: 0, curv: 0, grade: 0,
  };
}

export class Track {
  constructor(P = LOOP) {
    this.P = P;
    this.build();
    this.placeFeatures();
  }

  build() {
    const P = this.P;
    const N0 = 36000;
    const dx = new Float64Array(N0 + 1), dz = new Float64Array(N0 + 1), cum = new Float64Array(N0 + 1);
    for (let i = 0; i <= N0; i++) {
      const th = (i / N0) * TAU;
      const r = loopRadius(th, P);
      dx[i] = r * Math.cos(th);
      dz[i] = r * Math.sin(th);
      if (i) cum[i] = cum[i - 1] + Math.hypot(dx[i] - dx[i - 1], dz[i] - dz[i - 1]);
    }
    const L = cum[N0];
    const n = Math.round(L / 2);
    const ds = L / n;
    this.L = L;
    this.n = n;
    this.ds = ds;

    const px = new Float32Array(n), py = new Float32Array(n), pz = new Float32Array(n);
    let j = 0;
    const elev = makeElevation();
    for (let k = 0; k < n; k++) {
      const target = k * ds;
      while (j < N0 - 1 && cum[j + 1] < target) j++;
      const t = (target - cum[j]) / Math.max(1e-9, cum[j + 1] - cum[j]);
      px[k] = dx[j] + (dx[j + 1] - dx[j]) * t;
      pz[k] = dz[j] + (dz[j + 1] - dz[j]) * t;
      py[k] = elev(k / n);
    }
    this.px = px; this.py = py; this.pz = pz;

    // tangents
    const tx = new Float32Array(n), ty = new Float32Array(n), tz = new Float32Array(n);
    const hx = new Float32Array(n), hz = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const a = (i + n - 1) % n, b = (i + 1) % n;
      let x = px[b] - px[a], y = py[b] - py[a], z = pz[b] - pz[a];
      const l = Math.hypot(x, y, z);
      tx[i] = x / l; ty[i] = y / l; tz[i] = z / l;
      const lh = Math.hypot(x, z);
      hx[i] = x / lh; hz[i] = z / lh;
    }
    // horizontal curvature (positive = turning right), smoothed
    const kap = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const a = (i + n - 2) % n, b = (i + 2) % n;
      const dhx = hx[b] - hx[a], dhz = hz[b] - hz[a];
      // right vector of horizontal tangent is (-hz, 0, hx)
      kap[i] = (dhx * -hz[i] + dhz * hx[i]) / (4 * ds);
    }
    const smooth = (arr, w) => {
      const out = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        let s = 0;
        for (let k = -w; k <= w; k++) s += arr[(i + k + n) % n];
        out[i] = s / (2 * w + 1);
      }
      return out;
    };
    this.kappa = smooth(kap, 6);
    const kapBank = smooth(this.kappa, 10);

    const rx = new Float32Array(n), ry = new Float32Array(n), rz = new Float32Array(n);
    const ux = new Float32Array(n), uy = new Float32Array(n), uz = new Float32Array(n);
    const bank = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const b = clamp(kapBank[i] * 30, -0.14, 0.14);
      bank[i] = b;
      // r0 = normalize(cross(T, up)) = (-Tz, 0, Tx)
      let r0x = -tz[i], r0z = tx[i];
      const rl = Math.hypot(r0x, r0z);
      r0x /= rl; r0z /= rl;
      // u0 = r0 x T
      const u0 = new THREE.Vector3(r0x, 0, r0z).cross(new THREE.Vector3(tx[i], ty[i], tz[i]));
      const cb = Math.cos(b), sb = Math.sin(b);
      ux[i] = u0.x * cb + r0x * sb; uy[i] = u0.y * cb; uz[i] = u0.z * cb + r0z * sb;
      rx[i] = r0x * cb - u0.x * sb; ry[i] = -u0.y * sb; rz[i] = r0z * cb - u0.z * sb;
    }
    this.tx = tx; this.ty = ty; this.tz = tz;
    this.rx = rx; this.ry = ry; this.rz = rz;
    this.ux = ux; this.uy = uy; this.uz = uz;
    this.bank = bank;

    // spatial index for nearest queries
    this.grids = [new Grid(48, 1, px, pz, n), new Grid(192, 8, px, pz, n), new Grid(768, 32, px, pz, n)];
    this._best = -1;
    this._bd = Infinity;

    // zone boundaries in metres
    this.zoneStart = [];
    let acc = 0;
    for (let i = 0; i < ZONE_COUNT; i++) {
      this.zoneStart.push(acc * L);
      acc += ZONE_SPAN[i];
    }
    // bounds
    let minX = 1e9, maxX = -1e9, minZ = 1e9, maxZ = -1e9;
    for (let i = 0; i < n; i++) {
      minX = Math.min(minX, px[i]); maxX = Math.max(maxX, px[i]);
      minZ = Math.min(minZ, pz[i]); maxZ = Math.max(maxZ, pz[i]);
    }
    this.bounds = { minX, maxX, minZ, maxZ };
  }

  /** Smallest curvature window search: the straightest place near a given distance. */
  findStraight(sCenter, searchHalf, window) {
    let best = sCenter, bestScore = Infinity;
    const step = 10;
    for (let o = -searchHalf; o <= searchHalf; o += step) {
      const s0 = sCenter + o;
      let worst = 0;
      for (let w = -window / 2; w <= window / 2; w += 8) {
        const i = mod(Math.round((s0 + w) / this.ds), this.n);
        worst = Math.max(worst, Math.abs(this.kappa[i]) * 1000, Math.abs(this.ty[i]) * 8);
      }
      worst += Math.abs(o) * 0.0008;
      if (worst < bestScore) { bestScore = worst; best = s0; }
    }
    return best;
  }

  placeFeatures() {
    const L = this.L;
    this.stations = FEATURES.stations.map((st, idx) => {
      const sc = this.findStraight(st.u * L, 360, 200);
      return { ...st, index: idx, sc, len: 118, s0: sc - 59, s1: sc + 59, stopS: sc + 40, name: ZONES[st.zone].name };
    });
    this.bridges = FEATURES.bridges.map((b) => ({ ...b, s0: b.u0 * L, s1: b.u1 * L, sc: ((b.u0 + b.u1) / 2) * L }));
    this.tunnels = FEATURES.tunnels.map((t) => ({ ...t, s0: t.u0 * L, s1: t.u1 * L, sc: ((t.u0 + t.u1) / 2) * L }));
  }

  wrap(s) {
    return mod(s, this.L);
  }

  /** Signed shortest distance (a - b) on the loop. */
  delta(a, b) {
    let d = mod(a - b, this.L);
    if (d > this.L / 2) d -= this.L;
    return d;
  }

  frameAt(s, out) {
    const n = this.n;
    const f = mod(s, this.L) / this.ds;
    let i = Math.floor(f);
    const t = f - i;
    if (i >= n) i = n - 1;
    const j = (i + 1) % n;
    out.pos.set(lerp(this.px[i], this.px[j], t), lerp(this.py[i], this.py[j], t), lerp(this.pz[i], this.pz[j], t));
    out.tan.set(lerp(this.tx[i], this.tx[j], t), lerp(this.ty[i], this.ty[j], t), lerp(this.tz[i], this.tz[j], t)).normalize();
    out.right.set(lerp(this.rx[i], this.rx[j], t), lerp(this.ry[i], this.ry[j], t), lerp(this.rz[i], this.rz[j], t)).normalize();
    out.up.set(lerp(this.ux[i], this.ux[j], t), lerp(this.uy[i], this.uy[j], t), lerp(this.uz[i], this.uz[j], t)).normalize();
    out.bank = lerp(this.bank[i], this.bank[j], t);
    out.curv = lerp(this.kappa[i], this.kappa[j], t);
    out.grade = out.tan.y / Math.max(0.0001, Math.hypot(out.tan.x, out.tan.z));
    return out;
  }

  elevAt(s) {
    const f = mod(s, this.L) / this.ds;
    const i = Math.floor(f) % this.n;
    const j = (i + 1) % this.n;
    return lerp(this.py[i], this.py[j], f - Math.floor(f));
  }

  _scan(g, x, z) {
    const cx = Math.floor(x / g.cell), cz = Math.floor(z / g.cell);
    const px = this.px, pz = this.pz;
    let best = -1, bd = Infinity;
    for (let a = -1; a <= 1; a++) {
      for (let b = -1; b <= 1; b++) {
        const arr = g.m.get(KEY(cx + a, cz + b));
        if (!arr) continue;
        for (let k = 0; k < arr.length; k++) {
          const i = arr[k];
          const ddx = px[i] - x, ddz = pz[i] - z;
          const d2 = ddx * ddx + ddz * ddz;
          if (d2 < bd) { bd = d2; best = i; }
        }
      }
    }
    this._best = best;
    this._bd = bd;
  }

  /**
   * Nearest point on the line to (x, z).
   * out: { d, s, y, lat, i }  (lat > 0 means the point is to the right of the track)
   */
  nearest(x, z, out) {
    const n = this.n;
    const px = this.px, pz = this.pz;
    let idx = -1, step = 1;
    this._scan(this.grids[0], x, z);
    if (this._best >= 0 && this._bd < 48 * 48) { idx = this._best; step = 1; }
    else {
      this._scan(this.grids[1], x, z);
      if (this._best >= 0 && this._bd < 192 * 192) { idx = this._best; step = 8; }
      else {
        this._scan(this.grids[2], x, z);
        if (this._best >= 0) { idx = this._best; step = 32; }
        else {
          // far outside the map: brute force on the coarsest samples
          let bd = Infinity;
          for (let i = 0; i < n; i += 32) {
            const ddx = px[i] - x, ddz = pz[i] - z, d2 = ddx * ddx + ddz * ddz;
            if (d2 < bd) { bd = d2; idx = i; }
          }
          step = 32;
        }
      }
    }
    // refine to the exact nearest fine sample
    let bi = idx, bd = Infinity;
    if (step > 1) {
      for (let o = -step; o <= step; o++) {
        const i = (idx + o + n) % n;
        const ddx = px[i] - x, ddz = pz[i] - z, d2 = ddx * ddx + ddz * ddz;
        if (d2 < bd) { bd = d2; bi = i; }
      }
    }
    // project onto the two adjacent segments
    let bestD2 = Infinity, bs = 0, by = 0, lat = 0, bseg = 0;
    for (let sgn = -1; sgn <= 0; sgn++) {
      const a = (bi + sgn + n) % n, b = (a + 1) % n;
      const ax = px[a], az = pz[a];
      const ex = px[b] - ax, ez = pz[b] - az;
      let t = ((x - ax) * ex + (z - az) * ez) / (ex * ex + ez * ez);
      t = clamp(t, 0, 1);
      const qx = ax + ex * t, qz = az + ez * t;
      const d2 = (x - qx) * (x - qx) + (z - qz) * (z - qz);
      if (d2 < bestD2) {
        bestD2 = d2;
        bseg = a;
        bs = (a + t) * this.ds;
        by = lerp(this.py[a], this.py[b], t);
        // right vector is (-tz, tx) horizontally
        const rxh = -ez, rzh = ex;
        lat = ((x - qx) * rxh + (z - qz) * rzh) / Math.hypot(rxh, rzh);
      }
    }
    out.d = Math.sqrt(bestD2);
    out.s = bs;
    out.y = by;
    out.lat = lat;
    out.i = bseg;
    return out;
  }

  /** Blend weights of each region at distance s. */
  zoneWeights(s, out) {
    const L = this.L;
    const r = (j, delta) => {
      const bw = ZONE_BLEND[j % ZONE_COUNT] * 0.5;
      return smoothstep(-bw, bw, delta);
    };
    let sum = 0;
    for (let i = 0; i < ZONE_COUNT; i++) {
      const a = this.delta(s, this.zoneStart[i]);
      const nxt = (i + 1) % ZONE_COUNT;
      const b = this.delta(s, this.zoneStart[nxt]);
      const w = Math.max(0, r(i, a) - r(nxt, b));
      out[i] = w;
      sum += w;
    }
    if (sum < 1e-6) {
      out.fill(0);
      out[this.zoneAt(s)] = 1;
    } else for (let i = 0; i < ZONE_COUNT; i++) out[i] /= sum;
    return out;
  }

  zoneAt(s) {
    const u = mod(s, this.L) / this.L;
    let acc = 0;
    for (let i = 0; i < ZONE_COUNT; i++) {
      acc += ZONE_SPAN[i];
      if (u < acc) return i;
    }
    return ZONE_COUNT - 1;
  }

  // ----- feature masks (0..1) used by the terrain -----
  bridgeInfo(s) {
    for (const b of this.bridges) {
      const rampLen = b.style === 'city' ? 260 : b.style === 'stone' ? 140 : b.style === 'steel' ? 50 : 40;
      const a0 = this.delta(s, b.s0);
      const e = this.delta(s, b.s1);
      if (a0 < 0 || e > 0) continue;
      const m = smoothstep(0, rampLen, a0) * smoothstep(0, rampLen, -e);
      return { b, m, a: this.delta(s, b.sc), a0, e };
    }
    return null;
  }

  tunnelInfo(s) {
    for (const t of this.tunnels) {
      const a = this.delta(s, t.s0);
      const e = this.delta(s, t.s1);
      if (a > -80 && e < 80) {
        const m = smoothstep(-3, 14, a) * (1 - smoothstep(-14, 3, e));
        return { t, m, a, e };
      }
    }
    return null;
  }

  stationMask(s) {
    let m = 0;
    for (const st of this.stations) {
      const d = Math.abs(this.delta(s, st.sc));
      m = Math.max(m, 1 - smoothstep(st.len / 2, st.len / 2 + 70, d));
    }
    return m;
  }

  /** The station nearest ahead of s (within the loop). */
  nextStation(s) {
    let best = null, bd = Infinity;
    for (const st of this.stations) {
      let d = mod(st.stopS - s, this.L);
      if (d < bd) { bd = d; best = st; }
    }
    return { station: best, dist: bd };
  }
}
