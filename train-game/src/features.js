// Bridges, tunnels and stations: built lazily around the camera and dropped when far away.
import * as THREE from 'three';
import { GeoBuilder, MAT, hash2, noise2, smoothstep, clamp, lerp, TAU } from './util.js';
import { makeFrame } from './track.js';
import { SEA_Y, ZONES } from './config.js';

const _f = makeFrame();
const _g = makeFrame();

const rect = (x0, x1, y0, y1) => [[x0, y1], [x1, y1], [x1, y0], [x0, y0]]; // seg 0 = top, 1 = +x side, 2 = bottom, 3 = -x side
const C = (h) => new THREE.Color(h);
const tmpC = new THREE.Color();

/** World point at local (x lateral, y up, z along travel) of a track frame. */
function W(f, x, y, z = 0) {
  return [
    f.pos.x + f.right.x * x + f.up.x * y + f.tan.x * z,
    f.pos.y + f.right.y * x + f.up.y * y + f.tan.y * z,
    f.pos.z + f.right.z * x + f.up.z * y + f.tan.z * z,
  ];
}

/**
 * Sweep a closed 2D profile along the track. colorFn(k, j) gives the colour of ring k, profile edge j (or null to skip).
 * inward: surfaces face the profile centre (tunnel lining).
 */
function sweep(b, track, sA, sB, step, prof, colorFn, inward = false) {
  const n = Math.max(1, Math.ceil((sB - sA) / step));
  let prev = null;
  const m = prof.length;
  for (let k = 0; k <= n; k++) {
    const s = sA + ((sB - sA) * k) / n;
    track.frameAt(s, _f);
    const ring = prof.map(([x, y]) => W(_f, x, y));
    let cx = 0, cy = 0, cz = 0;
    for (const p of ring) { cx += p[0]; cy += p[1]; cz += p[2]; }
    const cur = { ring, c: [cx / m, cy / m, cz / m] };
    if (prev) {
      for (let j = 0; j < m; j++) {
        const j2 = (j + 1) % m;
        const colr = colorFn(k, j);
        if (colr == null) continue;
        const cc = colr.isColor ? colr : tmpC.set(colr);
        const A = prev.ring[j], B = prev.ring[j2], Cc = ring[j2], D = ring[j];
        const e1 = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], e2 = [D[0] - A[0], D[1] - A[1], D[2] - A[2]];
        let nx = e1[1] * e2[2] - e1[2] * e2[1], ny = e1[2] * e2[0] - e1[0] * e2[2], nz = e1[0] * e2[1] - e1[1] * e2[0];
        const nl = Math.hypot(nx, ny, nz) || 1;
        nx /= nl; ny /= nl; nz /= nl;
        const qx = (A[0] + B[0] + Cc[0] + D[0]) / 4 - prev.c[0], qy = (A[1] + B[1] + Cc[1] + D[1]) / 4 - prev.c[1], qz = (A[2] + B[2] + Cc[2] + D[2]) / 4 - prev.c[2];
        const outward = nx * qx + ny * qy + nz * qz > 0;
        const flip = outward === inward;
        const order = flip ? [A, D, Cc, A, Cc, B] : [A, B, Cc, A, Cc, D];
        const sg = flip ? -1 : 1;
        for (const v of order) {
          b.p.push(v[0], v[1], v[2]);
          b.n.push(nx * sg, ny * sg, nz * sg);
          b.c.push(cc.r, cc.g, cc.b);
        }
      }
    }
    prev = cur;
  }
}

function mesh(b, mat, shadow = true) {
  const m = new THREE.Mesh(b.build(), mat);
  m.castShadow = shadow;
  m.receiveShadow = true;
  return m;
}

const stoneNoise = (base, x, y, z, amt = 0.14) => {
  const n = noise2(x * 0.31 + z * 0.17, y * 0.8 + z * 0.23);
  const k = 1 + n * amt;
  tmpC.set(base);
  tmpC.multiplyScalar(k);
  return tmpC;
};

// ----------------------------------------------------------------------------- bridges
function woodBridge(T, field, br) {
  const b = new GeoBuilder();
  const g = new GeoBuilder();
  const { s0, s1 } = br;
  const PLANK_A = 0x8d6c48, PLANK_B = 0x7a5b3c, DARK = 0x4b3626, POST = 0x6a4b32;
  sweep(b, T, s0, s1, 1.5, rect(-3.1, 3.1, -1.4, -0.8), (k, j) => (j === 0 ? (k % 2 ? PLANK_A : PLANK_B) : DARK));
  for (const sx of [-1, 1]) {
    const x0 = sx > 0 ? 2.9 : -3.05, x1 = sx > 0 ? 3.05 : -2.9;
    sweep(b, T, s0, s1, 6, rect(x0, x1, 0.82, 0.95), () => POST);
    sweep(b, T, s0, s1, 6, rect(x0, x1, 0.3, 0.42), () => POST);
  }
  for (let s = s0 + 1; s < s1; s += 3) {
    T.frameAt(s, _f);
    for (const sx of [-1, 1]) b.boxO(W(_f, sx * 2.98, 0.1), _f.right, _f.up, _f.tan, 0.09, 0.95, 0.09, POST);
  }
  // trestle bents
  const spacing = 9;
  const count = Math.max(2, Math.round((s1 - s0) / spacing));
  for (let i = 0; i <= count; i++) {
    const s = s0 + ((s1 - s0) * i) / count;
    T.frameAt(s, _f);
    const posts = [];
    for (const xt of [-2.5, -0.85, 0.85, 2.5]) {
      const top = W(_f, xt, -1.5);
      const splay = Math.sign(xt) * (Math.abs(xt) > 1 ? 1.3 : 0.15);
      const fx = top[0] + _f.right.x * splay, fz = top[2] + _f.right.z * splay;
      const fy = field.height(fx, fz) - 0.3;
      posts.push({ top, foot: [fx, fy, fz] });
      b.beam(top, [fx, fy, fz], 0.52, 0.52, POST, _f.tan);
      b.boxO([fx, fy + 0.15, fz], _f.right, _f.up, _f.tan, 0.55, 0.25, 0.55, 0x8a8478);
    }
    // cap beam
    b.boxO(W(_f, 0, -1.78), _f.right, _f.up, _f.tan, 3.0, 0.3, 0.38, DARK);
    // braces at levels
    for (const lv of [0.35, 0.7]) {
      const pts = posts.map((p) => [lerp(p.top[0], p.foot[0], lv), lerp(p.top[1], p.foot[1], lv), lerp(p.top[2], p.foot[2], lv)]);
      for (let a = 0; a < 3; a++) b.beam(pts[a], pts[a + 1], 0.3, 0.3, DARK, _f.tan);
      const lo = lv - 0.35;
      if (lo >= 0 || lv === 0.35) {
        const lower = posts.map((p) => [lerp(p.top[0], p.foot[0], lv - (lv === 0.35 ? 0.35 : 0.35)), lerp(p.top[1], p.foot[1], lv - 0.35), lerp(p.top[2], p.foot[2], lv - 0.35)]);
        for (let a = 0; a < 3; a++) {
          b.beam(lower[a], pts[a + 1], 0.22, 0.22, DARK, _f.tan);
          b.beam(lower[a + 1], pts[a], 0.22, 0.22, DARK, _f.tan);
        }
      }
    }
    // fore/aft diagonal braces to the next bent
    if (i < count) {
      T.frameAt(s0 + ((s1 - s0) * (i + 1)) / count, _g);
      for (const xt of [-2.5, 2.5]) {
        const a = W(_f, xt, -1.5), c = W(_g, xt, -1.5);
        const mid = [lerp(posts[0].top[0], posts[0].foot[0], 0.6), 0, 0];
        const fa = field.height(a[0], a[2]);
        const lowA = [a[0], lerp(a[1], fa, 0.55), a[2]];
        const fc = field.height(c[0], c[2]);
        const lowC = [c[0], lerp(c[1], fc, 0.55), c[2]];
        b.beam(a, lowC, 0.3, 0.3, DARK);
        b.beam(c, lowA, 0.3, 0.3, DARK);
        void mid;
      }
    }
  }
  // lanterns at both ends
  for (const s of [s0 + 8, s1 - 8]) {
    T.frameAt(s, _f);
    for (const sx of [-1, 1]) {
      b.boxO(W(_f, sx * 3.0, 1.4), _f.right, _f.up, _f.tan, 0.05, 0.6, 0.05, POST);
      g.boxO(W(_f, sx * 3.0, 2.15), _f.right, _f.up, _f.tan, 0.16, 0.2, 0.16, 0xffd98a);
    }
  }
  const grp = new THREE.Group();
  grp.add(mesh(b, MAT.lit), mesh(g, MAT.glow, false));
  return grp;
}

function steelBridge(T, field, br) {
  const b = new GeoBuilder();
  const g = new GeoBuilder();
  const { s0, s1 } = br;
  const STEEL = 0x2d7391, STEEL_D = 0x1f5068, DECK = 0x4a4f58, HI = 0xe6edf2;
  const TOP = 8.4;
  sweep(b, T, s0, s1, 3, rect(-3.5, 3.5, -2.0, -0.8), (k, j) => (j === 0 ? DECK : STEEL_D));
  const len = s1 - s0;
  const panels = Math.round(len / 8);
  const pitch = len / panels;
  const pts = [];
  for (let i = 0; i <= panels; i++) {
    T.frameAt(s0 + i * pitch, _f);
    pts.push({ lo: [W(_f, -3.6, -0.6), W(_f, 3.6, -0.6)], hi: [W(_f, -3.6, TOP), W(_f, 3.6, TOP)], fr: { right: _f.right.clone(), up: _f.up.clone(), tan: _f.tan.clone() }, mid: W(_f, 0, TOP) });
  }
  for (let i = 0; i <= panels; i++) {
    const p = pts[i];
    for (let side = 0; side < 2; side++) {
      b.beam(p.lo[side], p.hi[side], 0.5, 0.5, STEEL);
      if (i < panels) {
        const q = pts[i + 1];
        b.beam(p.lo[side], q.lo[side], 0.62, 0.62, STEEL_D);
        b.beam(p.hi[side], q.hi[side], 0.7, 0.7, STEEL);
        // warren diagonals
        if (i % 2 === 0) b.beam(p.lo[side], q.hi[side], 0.34, 0.34, STEEL);
        else b.beam(p.hi[side], q.lo[side], 0.34, 0.34, STEEL);
        // rivet highlights on the top chord
        g.boxO([(p.hi[side][0] + q.hi[side][0]) / 2, (p.hi[side][1] + q.hi[side][1]) / 2 + 0.4, (p.hi[side][2] + q.hi[side][2]) / 2], p.fr.right, p.fr.up, p.fr.tan, 0.06, 0.04, pitch * 0.38, HI);
      }
    }
    // top lateral beam + sway braces
    b.beam(p.hi[0], p.hi[1], 0.4, 0.4, STEEL_D);
    if (i % 4 === 0) {
      const top = p.hi;
      const m0 = [p.lo[0][0], p.lo[0][1] + 5.2, p.lo[0][2]], m1 = [p.lo[1][0], p.lo[1][1] + 5.2, p.lo[1][2]];
      b.beam(m0, top[1], 0.26, 0.26, STEEL);
      b.beam(m1, top[0], 0.26, 0.26, STEEL);
    }
    // floor beams under the deck
    b.beam(p.lo[0], p.lo[1], 0.4, 0.5, STEEL_D);
  }
  // towers
  const towerEvery = 64;
  for (let s = s0 + 40; s < s1 - 30; s += towerEvery) {
    T.frameAt(s, _f);
    const legs = [];
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const top = W(_f, sx * 3.2, -2.0, sz * 2.2);
      const fx = top[0] + _f.right.x * sx * 5.6 + _f.tan.x * sz * 4.2;
      const fz = top[2] + _f.right.z * sx * 5.6 + _f.tan.z * sz * 4.2;
      const fy = field.height(fx, fz) - 0.4;
      legs.push({ top, foot: [fx, fy, fz] });
      b.beam(top, [fx, fy, fz], 1.0, 1.0, STEEL_D);
      b.boxO([fx, fy + 0.4, fz], _f.right, _f.up, _f.tan, 1.5, 0.5, 1.5, 0x7d8089);
    }
    const levels = Math.max(3, Math.round((legs[0].top[1] - legs[0].foot[1]) / 11));
    const at = (l, t) => [lerp(legs[l].top[0], legs[l].foot[0], t), lerp(legs[l].top[1], legs[l].foot[1], t), lerp(legs[l].top[2], legs[l].foot[2], t)];
    // legs index: 0:(-,-) 1:(-,+) 2:(+,-) 3:(+,+)
    const ring = [[0, 1], [1, 3], [3, 2], [2, 0]];
    for (let lv = 1; lv <= levels; lv++) {
      const t0 = (lv - 1) / levels, t1 = lv / levels;
      for (const [a, c] of ring) {
        b.beam(at(a, t1), at(c, t1), 0.45, 0.45, STEEL);
        b.beam(at(a, t0), at(c, t1), 0.3, 0.3, STEEL);
        b.beam(at(c, t0), at(a, t1), 0.3, 0.3, STEEL);
      }
    }
  }
  // end portals: tall posts with beacons
  for (const s of [s0 + 0.5, s1 - 0.5]) {
    T.frameAt(s, _f);
    for (const sx of [-1, 1]) g.boxO(W(_f, sx * 3.6, TOP + 0.9), _f.right, _f.up, _f.tan, 0.2, 0.3, 0.2, 0xff5a4a);
  }
  const grp = new THREE.Group();
  grp.add(mesh(b, MAT.lit), mesh(g, MAT.glow, false));
  return grp;
}

function stoneBridge(T, field, br) {
  const b = new GeoBuilder();
  const g = new GeoBuilder();
  const { s0, s1 } = br;
  const STONE = 0xb4a58d, STONE_D = 0x8c7f6c, CAP = 0xcdbfa6;
  sweep(b, T, s0, s1, 4, rect(-3.5, 3.5, -2.5, -0.8), (k, j) => (j === 0 ? 0x7b756c : STONE));
  for (const sx of [-1, 1]) {
    const x0 = sx > 0 ? 3.0 : -3.5, x1 = sx > 0 ? 3.5 : -3.0;
    sweep(b, T, s0, s1, 4, rect(x0, x1, -0.8, 1.05), (k, j) => (j === 0 ? CAP : k % 2 ? STONE : 0xa99a82));
    sweep(b, T, s0, s1, 4, rect(x0 - 0.1 * sx, x1 + 0.1 * sx, 1.05, 1.22), () => CAP);
  }
  const N = Math.max(2, Math.round((s1 - s0) / 17));
  const ps = (s1 - s0) / N;
  const a = (ps - 3.4) / 2;
  const basis = new THREE.Matrix4();
  for (let i = 0; i < N; i++) {
    const s = s0 + (i + 0.5) * ps;
    T.frameAt(s, _f);
    // seabed under this span
    let bed = 1e9;
    for (const dz of [-ps / 2, 0, ps / 2]) for (const dx of [-3, 0, 3]) {
      const p = W(_f, dx, 0, dz);
      bed = Math.min(bed, field.height(p[0], p[2]));
    }
    const vb = bed - 1.2 - _f.pos.y;
    const water = SEA_Y - _f.pos.y;
    const crown = -2.1;
    let vs = Math.min(water + 0.4, crown - 1.3);
    vs = Math.max(vs, vb + 0.5);
    const rise = Math.max(0.9, crown - vs);
    const pts = [];
    pts.push(new THREE.Vector2(-ps / 2, vb), new THREE.Vector2(-ps / 2, -1.0), new THREE.Vector2(ps / 2, -1.0), new THREE.Vector2(ps / 2, vb), new THREE.Vector2(a, vb), new THREE.Vector2(a, vs));
    for (let k = 1; k < 14; k++) {
      const ang = (k / 14) * Math.PI;
      pts.push(new THREE.Vector2(a * Math.cos(ang), vs + rise * Math.sin(ang)));
    }
    pts.push(new THREE.Vector2(-a, vs), new THREE.Vector2(-a, vb));
    const shape = new THREE.Shape(pts);
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 6.6, bevelEnabled: false, curveSegments: 1 });
    basis.makeBasis(_f.tan, _f.up, _f.right);
    const p0 = W(_f, -3.3, 0);
    basis.setPosition(p0[0], p0[1], p0[2]);
    b.add(geo, basis, (v, n) => {
      const row = Math.floor(v.y * 1.15);
      const h = 0.92 + hash2(row * 7 + i * 13, Math.floor((v.x + v.z) * 0.5)) * 0.16;
      tmpC.set(n.y > 0.5 ? 0x9a8f80 : STONE_D).multiplyScalar(h);
      return tmpC;
    });
    geo.dispose();
  }
  // lanterns
  for (let s = s0 + 16; s < s1; s += 34) {
    T.frameAt(s, _f);
    for (const sx of [-1, 1]) {
      b.boxO(W(_f, sx * 3.25, 1.9), _f.right, _f.up, _f.tan, 0.07, 0.7, 0.07, 0x3a342e);
      g.boxO(W(_f, sx * 3.25, 2.75), _f.right, _f.up, _f.tan, 0.17, 0.22, 0.17, 0xffd48a);
    }
  }
  const grp = new THREE.Group();
  grp.add(mesh(b, MAT.litDouble), mesh(g, MAT.glow, false));
  return grp;
}

function cityViaduct(T, field, br) {
  const b = new GeoBuilder();
  const g = new GeoBuilder();
  const { s0, s1 } = br;
  const CONC = 0x6a6f86, CONC_D = 0x4c5068;
  sweep(b, T, s0, s1, 4, rect(-3.7, 3.7, -2.4, -0.8), (k, j) => (j === 0 ? 0x4a4e60 : j === 2 ? 0x2c2e3c : CONC));
  for (const sx of [-1, 1]) {
    const x0 = sx > 0 ? 3.2 : -3.7, x1 = sx > 0 ? 3.7 : -3.2;
    sweep(b, T, s0, s1, 4, rect(x0, x1, -0.8, 0.95), (k, j) => (j === 0 ? 0x8c92ac : CONC));
    // neon strip
    const sx0 = sx > 0 ? 3.62 : -3.7, sx1 = sx > 0 ? 3.7 : -3.62;
    sweep(g, T, s0, s1, 8, rect(sx0, sx1, 0.35, 0.5), (k, j) => (k % 2 ? (sx > 0 ? 0x42f2ff : 0xff4fd8) : (sx > 0 ? 0x2ac9e0 : 0xd83ab8)));
  }
  // piers
  for (let s = s0 + 14; s < s1 - 8; s += 28) {
    T.frameAt(s, _f);
    const top = W(_f, 0, -2.4);
    const base = field.height(top[0], top[2]) - 0.5;
    b.boxO([top[0], (top[1] + base) / 2 - 0.35, top[2]], _f.right, _f.up, _f.tan, 1.0, (top[1] - base) / 2 - 0.35, 1.0, CONC_D);
    b.boxO(W(_f, 0, -2.9), _f.right, _f.up, _f.tan, 3.4, 0.5, 1.5, CONC);
    g.boxO(W(_f, 0, -3.42), _f.right, _f.up, _f.tan, 3.2, 0.04, 1.4, 0x6aa8ff);
  }
  // street lamps on the rail edge
  for (let s = s0 + 20; s < s1; s += 56) {
    T.frameAt(s, _f);
    for (const sx of [-1, 1]) {
      b.boxO(W(_f, sx * 3.45, 2.4), _f.right, _f.up, _f.tan, 0.06, 2.0, 0.06, 0x2a2c38);
      g.boxO(W(_f, sx * 3.1, 4.45), _f.right, _f.up, _f.tan, 0.5, 0.06, 0.12, 0xfff0c8);
    }
  }
  const grp = new THREE.Group();
  grp.add(mesh(b, MAT.litDouble), mesh(g, MAT.glowDouble, false));
  return grp;
}

// ----------------------------------------------------------------------------- tunnels
const TUN = { a: 2.95, wall: 3.2, rise: 3.7, floor: -1.4 };
function tunnelProfile() {
  const p = [[-TUN.a, TUN.floor]];
  const N = 14;
  for (let i = 0; i <= N; i++) {
    const ang = Math.PI * (1 - i / N);
    p.push([TUN.a * Math.cos(ang), TUN.wall + TUN.rise * Math.sin(ang)]);
  }
  p.push([TUN.a, TUN.floor]);
  return p;
}

function tunnelStyle(style) {
  switch (style) {
    case 'ice': return { wall: [0xa9dcf2, 0xc9ecfb, 0x8fcbe8], lamp: 0xbff3ff, face: 0xcfeaf7, rib: 0xeaf8ff };
    case 'candy': return { wall: [0xff9ac8, 0xfff0f6], lamp: 0xffd0ea, face: 0xffb0d4, rib: 0xffffff };
    default: return { wall: [0x5d5148, 0x6b5e53, 0x504640], lamp: 0xffd890, face: 0x7a6a5a, rib: 0x8a7a68 };
  }
}

function tunnelBuild(T, field, tn) {
  const b = new GeoBuilder();
  const g = new GeoBuilder();
  const st = tunnelStyle(tn.style);
  const sA = tn.s0 + 4, sB = tn.s1 - 4;
  const prof = tunnelProfile();
  const cols = st.wall.map(C);
  // the lining is unlit (baked light pools around each lamp) so tunnels stay readable and cheap
  const lenL = (sB + 4) - (sA - 4);
  const nL = Math.max(1, Math.ceil(lenL / 2.5));
  const lampAt = (s) => {
    const d = (((s - (sA + 6)) % 13) + 13) % 13;
    const dl = Math.min(d, 13 - d);
    return 0.5 + 0.5 * Math.cos((Math.PI * dl) / 6.5);
  };
  const shade = (k, j) => {
    const s = sA - 4 + (lenL * k) / nL;
    const pool = lampAt(s);
    const edge = 1 - smoothstep(0, 16, Math.min(s - tn.s0, tn.s1 - s));
    const wallBias = 0.82 + 0.18 * Math.sin((Math.PI * j) / (prof.length - 1));
    return (0.5 + 0.38 * pool + 0.45 * edge) * wallBias;
  };
  sweep(g, T, sA - 4, sB + 4, 2.5, prof, (k, j) => {
    if (j === prof.length - 1) return null;
    let base;
    if (tn.style === 'candy') base = cols[(k + (j >> 1)) % 2];
    else {
      const r = hash2(k * 3 + 1, j * 5 + 2);
      base = k % 5 === 0 ? C(st.rib) : cols[(r * cols.length) | 0];
      tmpC.copy(base).multiplyScalar(0.92 + r * 0.16);
      base = tmpC;
    }
    const out = new THREE.Color().copy(base).multiplyScalar(shade(k, j));
    return out;
  }, true);
  // floor so you never see through to the terrain
  sweep(g, T, sA - 4, sB + 4, 5, rect(-TUN.a, TUN.a, -2.0, -0.85), (k, j) => (j === 0 ? 0x3d3a36 : 0x2a2825));
  // lamps
  for (let s = sA + 6; s < sB; s += 13) {
    T.frameAt(s, _f);
    for (const sx of [-1, 1]) {
      g.boxO(W(_f, sx * (TUN.a - 0.08), 2.7), _f.right, _f.up, _f.tan, 0.06, 0.28, 0.14, st.lamp);
    }
    if (tn.style === 'ice') for (const sx of [-0.8, 0.8]) g.boxO(W(_f, sx, TUN.wall + TUN.rise - 0.1), _f.right, _f.up, _f.tan, 0.04, 0.05, 1.2, 0x9de6ff);
    if (tn.style === 'candy') g.boxO(W(_f, 0, TUN.wall + TUN.rise - 0.08), _f.right, _f.up, _f.tan, 0.9, 0.04, 0.3, k2(s));
  }
  function k2(s) { return hash2(Math.floor(s), 3) < 0.5 ? 0xffe27a : 0x9ef0ff; }

  // portals
  const mat = new THREE.Matrix4();
  for (const end of ['in', 'out']) {
    const s = end === 'in' ? tn.s0 - 0.4 : tn.s1 + 0.4;
    T.frameAt(s, _f);
    const W2 = 8.2, H2 = 13.5, depth = 4.5;
    const shape = new THREE.Shape([new THREE.Vector2(-W2, -3), new THREE.Vector2(W2, -3), new THREE.Vector2(W2, H2), new THREE.Vector2(-W2, H2)]);
    const hp = new THREE.Path();
    hp.moveTo(-(TUN.a + 0.12), -3);
    hp.lineTo(-(TUN.a + 0.12), TUN.wall);
    for (let i = 1; i < 24; i++) {
      const ang = Math.PI * (1 - i / 24);
      hp.lineTo((TUN.a + 0.12) * Math.cos(ang), TUN.wall + (TUN.rise + 0.1) * Math.sin(ang));
    }
    hp.lineTo(TUN.a + 0.12, TUN.wall);
    hp.lineTo(TUN.a + 0.12, -3);
    hp.lineTo(-(TUN.a + 0.12), -3);
    shape.holes.push(hp);
    const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 1 });
    mat.makeBasis(_f.right, _f.up, _f.right.clone().cross(_f.up));
    const off = end === 'in' ? depth : 0;
    mat.setPosition(_f.pos.x + _f.tan.x * off, _f.pos.y + _f.tan.y * off, _f.pos.z + _f.tan.z * off);
    b.add(geo, mat, (v, n) => {
      const r = hash2(Math.floor(v.y * 1.4), Math.floor((v.x + v.z) * 0.9));
      if (tn.style === 'candy') {
        const row = Math.floor((v.y - _f.pos.y) / 1.5);
        tmpC.set(row % 2 ? 0xfff2f8 : 0xff8fc0);
        return tmpC;
      }
      tmpC.set(st.face).multiplyScalar(0.84 + r * 0.3);
      return tmpC;
    });
    geo.dispose();
    // voussoir ring
    const nSt = 22;
    for (let i = 0; i < nSt; i++) {
      const ang = Math.PI * (1 - (i + 0.5) / nSt);
      const cx = (TUN.a + 0.6) * Math.cos(ang), cy = TUN.wall + (TUN.rise + 0.6) * Math.sin(ang);
      const tx = -Math.sin(ang), ty = Math.cos(ang);
      const dirTan = end === 'in' ? 1 : -1;
      const center = W(_f, cx, cy, (end === 'in' ? -0.15 : 0.15) + dirTan * 0);
      const ru = [_f.right.x * tx + _f.up.x * ty, _f.right.y * tx + _f.up.y * ty, _f.right.z * tx + _f.up.z * ty];
      const rr = [_f.right.x * Math.cos(ang) + _f.up.x * Math.sin(ang), _f.right.y * Math.cos(ang) + _f.up.y * Math.sin(ang), _f.right.z * Math.cos(ang) + _f.up.z * Math.sin(ang)];
      const colr = tn.style === 'candy' ? (i % 2 ? 0xffffff : 0xff5fa8) : tn.style === 'ice' ? (i % 2 ? 0xf2fbff : 0xbfe6f7) : (i % 2 ? 0x9a8a76 : 0x857563);
      b.boxO(center, ru, rr, _f.tan, 0.36, 0.5 + (i % 2) * 0.08, 0.9, colr);
    }
    // flair
    const rnd = hash2(Math.floor(s), 9);
    if (tn.style === 'ice') {
      for (let i = 0; i < 16; i++) {
        const ang = Math.PI * (0.06 + 0.88 * (i / 15));
        const cx = (TUN.a + 0.18) * Math.cos(ang), cy = TUN.wall + (TUN.rise + 0.1) * Math.sin(ang);
        const len = 0.8 + hash2(i, Math.floor(s)) * 1.8;
        const p = W(_f, cx, cy - len / 2, end === 'in' ? 0.6 : -0.6);
        const m = new THREE.Matrix4().makeBasis(_f.right, _f.up, _f.right.clone().cross(_f.up));
        m.setPosition(p[0], p[1], p[2]);
        const cone = new THREE.ConeGeometry(0.16, len, 5);
        cone.rotateX(Math.PI);
        b.add(cone, m, 0xe3f6ff);
        cone.dispose();
      }
    } else if (tn.style === 'candy') {
      for (const sx of [-1, 1]) {
        const p = W(_f, sx * (TUN.a + 1.8), 0, end === 'in' ? -0.8 : 0.8);
        const cane = new THREE.CylinderGeometry(0.4, 0.4, 7.2, 10);
        const m = new THREE.Matrix4().makeTranslation(p[0], p[1] + 3.6, p[2]);
        b.add(cane, m, (v) => (Math.floor(((v.y - p[1]) + (Math.atan2(v.x - p[0], v.z - p[2]) * 0.9)) * 1.2) % 2 === 0 ? 0xffffff : 0xff3b78));
        cane.dispose();
        const ball = new THREE.IcosahedronGeometry(0.8, 1);
        b.add(ball, new THREE.Matrix4().makeTranslation(p[0], p[1] + 7.5, p[2]), sx > 0 ? 0xffd24a : 0x6ee0ff);
        ball.dispose();
      }
    } else {
      for (let i = 0; i < 5; i++) {
        const sx = (hash2(i, 5) - 0.5) * 14;
        const p = W(_f, sx, 11 + hash2(i, 7) * 2, end === 'in' ? 1.2 : -1.2);
        const rk = new THREE.IcosahedronGeometry(0.9 + hash2(i, 11) * 1.1, 0);
        b.add(rk, new THREE.Matrix4().makeTranslation(p[0], p[1], p[2]).multiply(new THREE.Matrix4().makeScale(1.4, 0.8, 1.0)), 0x6a5e52);
        rk.dispose();
      }
    }
    void rnd;
  }
  const grp = new THREE.Group();
  grp.add(mesh(b, MAT.litDouble), mesh(g, MAT.glowDouble, false));
  return grp;
}

// ----------------------------------------------------------------------------- stations
function signTexture(name, sub, accent) {
  const cv = document.createElement('canvas');
  cv.width = 1024; cv.height = 256;
  const x = cv.getContext('2d');
  x.fillStyle = '#1b2430';
  x.fillRect(0, 0, 1024, 256);
  x.fillStyle = accent;
  x.fillRect(0, 0, 1024, 26);
  x.fillRect(0, 230, 1024, 26);
  x.strokeStyle = '#f6efe0';
  x.lineWidth = 8;
  x.strokeRect(22, 40, 980, 176);
  x.fillStyle = '#f6efe0';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.font = '800 96px "Trebuchet MS", "Segoe UI", sans-serif';
  x.fillText(name.toUpperCase(), 512, 112);
  x.font = '500 38px "Trebuchet MS", "Segoe UI", sans-serif';
  x.fillStyle = accent;
  x.fillText(sub, 512, 183);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 16;
  return t;
}

function stationBuild(T, field, st, out) {
  const b = new GeoBuilder();
  const g = new GeoBuilder();
  const z = ZONES[st.zone];
  const accent = tmpC.set(z.accent).getHex();
  const accentCss = '#' + tmpC.getHexString();
  const sA = st.sc - 56, sB = st.sc + 56;
  const BR = [0xb8603e, 0xa9573a], PLAT = 0xc9bda6, EDGE = 0xf2c230, WOOD = 0x7a5638, DARK = 0x7b8092;
  // platform
  sweep(b, T, sA, sB, 4, rect(2.05, 7.2, -1.8, 1.1), (k, j) => (j === 0 ? (k % 2 ? 0xcfc4ad : 0xc3b79f) : j === 3 ? BR[k % 2] : 0x8c8478));
  sweep(b, T, sA, sB, 4, rect(2.05, 2.55, 1.1, 1.13), () => EDGE);
  // ramps at the ends
  for (const [s, dir] of [[sA, -1], [sB, 1]]) {
    T.frameAt(s, _f);
    const a = W(_f, 2.05, 1.1), c = W(_f, 7.2, 1.1), a2 = W(_f, 2.05, -1.0, dir * 5), c2 = W(_f, 7.2, -1.0, dir * 5);
    b.quad(a, c, c2, a2, 0xc3b79f);
  }
  // canopy
  const cA = st.sc - 30, cB = st.sc + 30;
  sweep(b, T, cA - 1, cB + 1, 3, rect(1.4, 7.9, 5.35, 5.65), (k, j) => (j === 0 ? 0x5a6070 : j === 1 || j === 3 ? accent : 0xefe5cc));
  sweep(b, T, cA - 1, cB + 1, 6, rect(1.4, 7.9, 5.65, 5.75), () => 0xe9e1cc);
  for (let s = cA; s <= cB + 0.1; s += 7.5) {
    T.frameAt(s, _f);
    b.boxO(W(_f, 6.9, 3.2), _f.right, _f.up, _f.tan, 0.14, 2.15, 0.14, DARK);
    b.boxO(W(_f, 6.9, 5.2), _f.right, _f.up, _f.tan, 0.3, 0.14, 0.3, accent);
  }
  // benches, lamps, bins
  for (let s = cA + 4; s <= cB; s += 15) {
    T.frameAt(s, _f);
    b.boxO(W(_f, 6.5, 1.55, 0), _f.right, _f.up, _f.tan, 0.3, 0.05, 1.0, WOOD);
    b.boxO(W(_f, 6.78, 1.95, 0), _f.right, _f.up, _f.tan, 0.05, 0.3, 1.0, WOOD);
    for (const dz of [-0.85, 0.85]) b.boxO(W(_f, 6.5, 1.3, dz), _f.right, _f.up, _f.tan, 0.28, 0.2, 0.05, DARK);
  }
  for (let s = sA + 7; s <= sB - 4; s += 15) {
    T.frameAt(s, _f);
    b.boxO(W(_f, 2.9, 3.1), _f.right, _f.up, _f.tan, 0.06, 2.0, 0.06, DARK);
    g.boxO(W(_f, 2.9, 5.25), _f.right, _f.up, _f.tan, 0.2, 0.22, 0.2, 0xfff0c0);
    b.boxO(W(_f, 2.9, 5.5), _f.right, _f.up, _f.tan, 0.3, 0.05, 0.3, DARK);
  }
  // back fence
  sweep(b, T, sA, sB, 4, rect(7.05, 7.2, 1.1, 2.0), (k, j) => (k % 2 ? WOOD : 0x8c6644));
  // station house
  T.frameAt(st.sc - 14, _f);
  const hc = W(_f, 12.8, 2.6);
  b.boxO(hc, _f.right, _f.up, _f.tan, 4.0, 3.8, 9.0, { side: 0xefe0c0, top: 0xefe0c0 }, true);
  b.boxO(W(_f, 12.8, 6.65), _f.right, _f.up, _f.tan, 4.8, 0.3, 9.8, accent);
  // gable roof as triangular prism
  {
    const r = [_f.right.x, _f.right.y, _f.right.z], u = [_f.up.x, _f.up.y, _f.up.z], t = [_f.tan.x, _f.tan.y, _f.tan.z];
    const P = (x, y, zz) => [hc[0] + r[0] * x + u[0] * y + t[0] * zz, hc[1] + r[1] * x + u[1] * y + t[1] * zz, hc[2] + r[2] * x + u[2] * y + t[2] * zz];
    const roofC = tmpC.set(accent).clone().multiplyScalar(0.8).getHex();
    const A = P(-4.7, 4.4, -9.8), B = P(4.7, 4.4, -9.8), Cp = P(0, 6.6, -9.8), A2 = P(-4.7, 4.4, 9.8), B2 = P(4.7, 4.4, 9.8), C2 = P(0, 6.6, 9.8);
    b.quad(A, A2, C2, Cp, roofC);
    b.quad(B2, B, Cp, C2, roofC);
    b.quad(A2, A, B, B2, 0x3a3d48);
    b.tri(A, Cp, B, 0xefe0c0);
    b.tri(A2, B2, C2, 0xefe0c0);
  }
  // door and windows facing the track
  for (const dz of [-6.0, -2.5, 2.0, 5.4]) {
    g.boxO(W(_f, 10.78, 2.9, dz), _f.right, _f.up, _f.tan, 0.04, 0.55, 0.6, 0xffe2a0);
    b.boxO(W(_f, 10.76, 2.9, dz), _f.right, _f.up, _f.tan, 0.03, 0.7, 0.75, WOOD);
  }
  b.boxO(W(_f, 10.78, 1.7, 0.2), _f.right, _f.up, _f.tan, 0.05, 1.05, 0.6, WOOD);
  // crates and barrels
  const rng = (i) => hash2(Math.floor(st.sc) + i * 17, 41);
  for (let i = 0; i < 6; i++) {
    T.frameAt(st.sc + 8 + i * 3.6, _f);
    const x = 5.2 + rng(i) * 1.2;
    if (i % 2) b.boxO(W(_f, x, 1.1 + 0.4), _f.right, _f.up, _f.tan, 0.4, 0.4, 0.4, [0xa9783f, 0xc08b4a][i % 3 % 2]);
    else b.add(new THREE.CylinderGeometry(0.34, 0.34, 0.8, 8), new THREE.Matrix4().makeTranslation(...W(_f, x, 1.5)), 0x7a4a2c);
  }
  // clock
  T.frameAt(st.sc, _f);
  b.boxO(W(_f, 3.3, 3.4), _f.right, _f.up, _f.tan, 0.08, 2.3, 0.08, DARK);
  g.boxO(W(_f, 3.3, 5.8), _f.right, _f.up, _f.tan, 0.42, 0.42, 0.06, 0xfff7e0);
  b.boxO(W(_f, 3.3, 5.8, 0.0), _f.right, _f.up, _f.tan, 0.03, 0.34, 0.07, DARK);
  // stop marker: a striped post and board where the engine should halt
  T.frameAt(st.stopS + 3, _f);
  b.boxO(W(_f, 2.55, 2.0), _f.right, _f.up, _f.tan, 0.07, 1.6, 0.07, 0xeeeeee);
  b.boxO(W(_f, 2.55, 3.4), _f.right, _f.up, _f.tan, 0.42, 0.32, 0.05, 0xd8332c);
  g.boxO(W(_f, 2.55, 3.4), _f.right, _f.up, _f.tan, 0.3, 0.2, 0.06, 0xfff0f0);
  // painted stop line on the platform edge
  T.frameAt(st.stopS, _f);
  g.boxO(W(_f, 2.3, 1.14), _f.right, _f.up, _f.tan, 0.2, 0.005, 0.3, 0xffffff);
  const grp = new THREE.Group();
  grp.add(mesh(b, MAT.litDouble), mesh(g, MAT.glowDouble, false));
  // signs with the station's name
  const tex = signTexture(st.name, z.sub || '', accentCss);
  out.textures.push(tex);
  const signMat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide });
  out.materials.push(signMat);
  for (const s of [st.sc - 44, st.sc + 6, st.sc + 44]) {
    T.frameAt(s, _f);
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 1.1), signMat);
    const c = W(_f, 6.3, 4.1);
    sg.position.set(c[0], c[1], c[2]);
    // face the track (toward -right): plane normal +z -> -right
    const m = new THREE.Matrix4().makeBasis(_f.tan.clone().negate(), _f.up, _f.right.clone().negate());
    sg.quaternion.setFromRotationMatrix(m);
    grp.add(sg);
    const post = new GeoBuilder();
    post.boxO(W(_f, 6.55, 2.5), _f.right, _f.up, _f.tan, 0.06, 1.4, 0.06, DARK);
    grp.add(mesh(post, MAT.lit));
  }
  return grp;
}

// ----------------------------------------------------------------------------- manager
export class Features {
  constructor(root, track, field) {
    this.root = new THREE.Group();
    this.root.name = 'features';
    root.add(this.root);
    this.track = track;
    this.field = field;
    this.entries = [];
    const mk = (kind, ref, s0, s1) => {
      const sc = (s0 + s1) / 2;
      const i = Math.round(track.wrap(sc) / track.ds) % track.n;
      this.entries.push({ kind, ref, s0, s1, sc, cx: track.px[i], cz: track.pz[i], half: (s1 - s0) / 2, group: null, owned: { textures: [], materials: [] } });
    };
    track.bridges.forEach((b) => mk('bridge', b, b.s0 - 30, b.s1 + 30));
    track.tunnels.forEach((t) => mk('tunnel', t, t.s0 - 12, t.s1 + 12));
    track.stations.forEach((st) => mk('station', st, st.s0 - 10, st.s1 + 10));
  }

  build(e) {
    const T = this.track, F = this.field;
    if (e.kind === 'bridge') {
      const s = e.ref.style;
      e.group = s === 'wood' ? woodBridge(T, F, e.ref) : s === 'steel' ? steelBridge(T, F, e.ref) : s === 'stone' ? stoneBridge(T, F, e.ref) : cityViaduct(T, F, e.ref);
    } else if (e.kind === 'tunnel') e.group = tunnelBuild(T, F, e.ref);
    else e.group = stationBuild(T, F, e.ref, e.owned);
    e.group.name = e.kind + ' ' + (e.ref.id || e.ref.name);
    this.root.add(e.group);
  }

  drop(e) {
    this.root.remove(e.group);
    e.group.traverse((o) => o.geometry && o.geometry.dispose());
    for (const t of e.owned.textures) t.dispose();
    for (const m of e.owned.materials) m.dispose();
    e.owned = { textures: [], materials: [] };
    e.group = null;
  }

  update(pos, budgetMs = 4) {
    const unlimited = budgetMs > 1e8;
    let built = 0;
    for (const e of this.entries) {
      const d = Math.hypot(e.cx - pos.x, e.cz - pos.z);
      if (!e.group) {
        if (d < e.half + 900 && (unlimited || (built === 0 && budgetMs > 0.5))) {
          this.build(e);
          built++;
        }
      } else if (d > e.half + 1500) this.drop(e);
    }
  }
}
