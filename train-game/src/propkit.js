// Small geometry helpers shared by the prop libraries (props2/3/4).
import * as THREE from 'three';
import { clamp } from './util.js';

export const PI = Math.PI;
export const C = (h) => new THREE.Color(h);
export const mix = (a, b, t) => C(a).lerp(C(b), clamp(t, 0, 1));
export const ico = (r, d = 1) => new THREE.IcosahedronGeometry(r, d);

const _y = new THREE.Vector3(0, 1, 0);
const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _d = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _s = new THREE.Vector3(1, 1, 1);

/** Tapered tube through a polyline. col: hex | Color | (v, n, k, segIndex) => colour. */
export function tube(b, pts, radii, seg, col, capEnd = true) {
  const last = pts.length - 2;
  for (let i = 0; i <= last; i++) {
    _a.set(pts[i][0], pts[i][1], pts[i][2]);
    _b.set(pts[i + 1][0], pts[i + 1][1], pts[i + 1][2]);
    _d.copy(_b).sub(_a);
    const len = _d.length();
    if (len < 1e-5) continue;
    _d.divideScalar(len);
    _q.setFromUnitVectors(_y, _d);
    const m = new THREE.Matrix4().compose(_a.clone().add(_b).multiplyScalar(0.5), _q, _s);
    const c = typeof col === 'function' ? (v, n, k) => col(v, n, k, i) : col;
    b.add(new THREE.CylinderGeometry(radii[i + 1], radii[i], len, seg, 1, !(capEnd && i === last)), m, c);
  }
}

/**
 * Double sided ribbon along a polyline. widthFn(t) = full width at t in 0..1, side = direction of the
 * width (array). col / colBack: hex | Color | (t, i) => colour.
 */
export function ribbon(b, pts, widthFn, side, col, colBack = col) {
  const n = pts.length;
  const L = [], R = [];
  for (let i = 0; i < n; i++) {
    const w = widthFn(i / (n - 1), i) / 2;
    L.push([pts[i][0] - side[0] * w, pts[i][1] - side[1] * w, pts[i][2] - side[2] * w]);
    R.push([pts[i][0] + side[0] * w, pts[i][1] + side[1] * w, pts[i][2] + side[2] * w]);
  }
  const toC = (c) => (c && c.isColor ? c : C(c));
  const put = (p0, p1, p2, nr, c) => {
    for (const p of [p0, p1, p2]) { b.p.push(p[0], p[1], p[2]); b.n.push(nr[0], nr[1], nr[2]); b.c.push(c.r, c.g, c.b); }
  };
  for (let i = 0; i < n - 1; i++) {
    const t = (i + 0.5) / (n - 1);
    const c = toC(typeof col === 'function' ? col(t, i) : col);
    const cb = toC(typeof colBack === 'function' ? colBack(t, i) : colBack);
    // one upward-ish normal for both faces: foliage is lit the same from above and below
    const al = [pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1], pts[i + 1][2] - pts[i][2]];
    let nx = side[1] * al[2] - side[2] * al[1], ny = side[2] * al[0] - side[0] * al[2], nz = side[0] * al[1] - side[1] * al[0];
    const nl = Math.hypot(nx, ny, nz) || 1;
    nx /= nl; ny /= nl; nz /= nl;
    if (ny < 0) { nx = -nx; ny = -ny; nz = -nz; }
    // blend towards straight up so drooping tips still catch light
    nx *= 0.6; nz *= 0.6; ny = ny * 0.6 + 0.4;
    const nn = [nx, ny, nz];
    put(L[i], R[i], R[i + 1], nn, c);
    put(L[i], R[i + 1], L[i + 1], nn, c);
    put(L[i], R[i + 1], R[i], nn, cb);
    put(L[i], L[i + 1], R[i + 1], nn, cb);
  }
}

/** Double sided triangle (front uses a,b,c counter-clockwise). */
export function tri2(b, a, p, c, col, colBack = col) {
  b.tri(a, p, c, col);
  b.tri(a, c, p, colBack);
}

/** Arch of points for a leaf/frond: starts at origin heading outward (+x) and up, then droops. */
export function frondPts(len, rise, droop, n = 7) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    pts.push([len * t, rise * t - droop * t * t, 0]);
  }
  return pts;
}

/** Rotate point arrays about Y by `a` and translate. */
export function placePts(pts, a, ox, oy, oz) {
  const ca = Math.cos(a), sa = Math.sin(a);
  return pts.map((p) => [ox + p[0] * ca + p[2] * sa, oy + p[1], oz - p[0] * sa + p[2] * ca]);
}
