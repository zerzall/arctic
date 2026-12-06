// Props for Sunset Cove (zone 4) and Candy Meadows (zone 5).
import * as THREE from 'three';
import { GeoBuilder, M, mulberry32, noise2, clamp, TAU } from './util.js';
import { def, W } from './props.js';
import { C, mix, ico, tube, ribbon, tri2, frondPts, placePts, PI } from './propkit.js';

const CREAM = 0xf6efdc;

// ================================================================== Sunset Cove

function palm(v) {
  return () => {
    const b = new GeoBuilder();
    const rng = mulberry32(300 + v);
    const H = [9.6, 8.2, 6.4][v];
    const lean = [1.3, 3.4, 0.6][v];
    const N = [10, 9, 9][v];
    const FL = [4.3, 3.9, 3.4][v];
    const pts = [], rad = [];
    for (let i = 0; i <= 6; i++) {
      const t = i / 6;
      pts.push([lean * t * t, H * t, 0.25 * lean * Math.sin(t * 3)]);
      rad.push(0.32 - 0.16 * t);
    }
    tube(b, pts, rad, 6, (vv, n, k, i) => (i & 1 ? C(0xa88a64) : C(0xbf9f76)), false);
    const top = pts[6];
    b.add(ico(0.34, 1), M(top[0], top[1] + 0.05, top[2]), 0x8a6a46);
    for (let k = 0; k < N; k++) {
      const a = (k / N) * TAU + (rng() - 0.5) * 0.35;
      const len = FL * (0.85 + rng() * 0.3);
      const rise = 1.0 + (k % 2) * 0.9 + rng() * 0.5;
      const droop = 2.4 + rng() * 1.1;
      const p = placePts(frondPts(len, rise, droop, 7), a, top[0], top[1] + 0.1, top[2]);
      const sd = [Math.sin(a), 0, Math.cos(a)];
      ribbon(b, p, (t, i) => 1.25 * Math.sin(PI * Math.pow(t, 0.6)) * (i % 2 ? 0.74 : 1) + 0.05, sd, W, W);
    }
    for (let k = 0; k < 3; k++) {
      const a = k * 2.1 + rng();
      b.add(ico(0.2, 0), M(top[0] + Math.cos(a) * 0.3, top[1] - 0.25, top[2] + Math.sin(a) * 0.3), 0x5a4128);
    }
    return b;
  };
}
for (let v = 0; v < 3; v++) def('palm' + v, palm(v));

def('umbrellaTree', () => {
  const b = new GeoBuilder();
  const rng = mulberry32(55);
  tube(b, [[0, 0, 0], [0.4, 1.8, 0.1], [-0.2, 3.4, 0], [0.3, 4.8, 0.1]], [0.3, 0.24, 0.18, 0.14], 6, 0x9a7c58, false);
  for (const [x, y, z, r, sy] of [[0.2, 5.1, 0, 3.0, 0.42], [-1.1, 4.4, 0.6, 2.0, 0.4], [1.5, 4.5, -0.5, 2.1, 0.4]]) {
    b.add(ico(r, 1), M(x, y, z, 0, rng() * 6, 0, 1, sy, 1), (vv) => (vv.y < y - r * sy * 0.3 ? C(0x4a8a3a) : C(W)));
  }
  return b;
});

def('bananaPlant', () => {
  const b = new GeoBuilder();
  const rng = mulberry32(77);
  tube(b, [[0, 0, 0], [0.05, 1.1, 0], [0.1, 2.2, 0]], [0.22, 0.18, 0.12], 6, 0x7fa23c, false);
  for (let k = 0; k < 7; k++) {
    const a = (k / 7) * TAU + rng() * 0.5;
    const len = 2.9 + rng() * 0.9;
    const p = placePts(frondPts(len, 1.5 + rng() * 0.5, 2.6 + rng() * 0.8, 6), a, 0.1, 2.2, 0);
    const sd = [Math.sin(a), 0, Math.cos(a)];
    ribbon(b, p, (t) => 1.15 * Math.sin(PI * Math.pow(t, 0.7)) + 0.05, sd, W, W);
  }
  b.add(ico(0.26, 0), M(0.2, 1.95, 0.25, 0, 0, 0, 1, 1.6, 1), 0xc9d24a);
  return b;
});

def('beachUmbrella', () => {
  const b = new GeoBuilder();
  b.cyl(0, 1.2, 0, 0.035, 0.04, 2.45, 5, 0xe9e2d0, 0, 0, 0.1);
  const g = new THREE.ConeGeometry(1.5, 0.62, 8, 1, false);
  b.add(g, M(-0.12, 2.5, 0, 0, 0, 0.1), (vv, n) => {
    const a = Math.atan2(vv.z, vv.x + 0.12);
    return Math.floor((a + PI) / (PI / 4)) & 1 ? C(W) : C(CREAM);
  });
  b.add(ico(0.07, 0), M(-0.14, 2.82, 0, 0, 0, 0.1), 0xf2d34a);
  return b;
}, { small: true });

def('lounger', () => {
  const b = new GeoBuilder();
  const frame = 0xf1ead8;
  b.box(-0.35, 0.28, -0.8, 0.35, 0.36, 0.45, W);
  b.add(new THREE.BoxGeometry(0.7, 0.07, 0.85), M(0, 0.78, -1.1, -0.9, 0, 0), W);
  for (const sx of [-1, 1]) {
    b.box(sx * 0.37 - 0.03, 0, -0.75, sx * 0.37 + 0.03, 0.3, -0.69, frame);
    b.box(sx * 0.37 - 0.03, 0, 0.35, sx * 0.37 + 0.03, 0.3, 0.41, frame);
    b.box(sx * 0.37 - 0.025, 0.3, -0.8, sx * 0.37 + 0.025, 0.34, 0.45, frame);
  }
  return b;
}, { small: true });

def('towel', () => {
  const b = new GeoBuilder();
  for (let i = 0; i < 6; i++) b.box(-0.5 + i * 0.167, 0.0, -0.9, -0.5 + (i + 1) * 0.167, 0.045, 0.9, i & 1 ? CREAM : W);
  return b;
}, { cast: false, small: true });

def('sandcastle', () => {
  const b = new GeoBuilder();
  const sand = 0xf0d9a2, dark = 0xdcc08a;
  b.box(-0.9, 0, -0.9, 0.9, 0.7, 0.9, sand);
  for (const [x, z] of [[-0.9, -0.9], [0.9, -0.9], [0.9, 0.9], [-0.9, 0.9]]) {
    b.cyl(x, 0.55, z, 0.22, 0.28, 1.1, 8, sand);
    b.cone(x, 1.35, z, 0.26, 0.4, 8, dark);
  }
  b.cyl(0, 1.1, 0, 0.4, 0.5, 0.8, 8, sand);
  b.cone(0, 1.8, 0, 0.45, 0.6, 8, dark);
  b.cyl(0, 2.35, 0, 0.012, 0.012, 0.9, 4, 0x7a5a38);
  b.add(new THREE.PlaneGeometry(0.4, 0.26), M(0.2, 2.6, 0), W);
  b.add(new THREE.PlaneGeometry(0.4, 0.26), M(0.2, 2.6, 0, 0, PI, 0), W);
  return b;
}, { small: true });

def('surfboard', () => {
  const b = new GeoBuilder();
  const g = ico(1, 1);
  b.add(g, M(0, 1.15, 0, -0.15, 0, 0.08, 0.3, 1.15, 0.055), (vv) => (Math.abs(vv.x) < 0.07 ? C(CREAM) : C(W)));
  b.add(new THREE.ConeGeometry(0.14, 0.4, 3), M(0, 0.38, 0.14, -0.15, 0, 0.08, 1, 1, 0.3), 0x3a3a44);
  return b;
}, { small: true });

def('tikiTorch', () => {
  const b = new GeoBuilder();
  b.cyl(0, 1.0, 0, 0.05, 0.065, 2.1, 6, 0xa57c52);
  for (const y of [0.5, 0.9, 1.3]) b.cyl(0, y, 0, 0.075, 0.075, 0.07, 6, 0x4a3320);
  b.cyl(0, 2.2, 0, 0.2, 0.1, 0.28, 8, 0x3a2a1c);
  return b;
}, { small: true });
def('tikiFlame', () => {
  const b = new GeoBuilder();
  b.cone(0, 2.55, 0, 0.14, 0.5, 6, 0xff9a2a);
  b.cone(0, 2.5, 0, 0.08, 0.34, 6, 0xffe27a);
  return b;
}, { glow: true, cast: false, receive: false, small: true });

def('flamingo', () => {
  const b = new GeoBuilder();
  b.add(ico(0.3, 1), M(0, 0.95, 0, 0, 0, 0, 1, 0.82, 1.45), W);
  b.add(ico(0.2, 0), M(-0.04, 0.95, -0.42, 0, 0, 0, 0.9, 0.9, 1.0), 0xff9fc6);
  tube(b, [[0, 1.0, 0.3], [0, 1.45, 0.52], [0, 1.9, 0.38], [0, 2.15, 0.52]], [0.065, 0.055, 0.05, 0.05], 5, W);
  b.add(ico(0.1, 0), M(0, 2.2, 0.56), W);
  b.add(new THREE.ConeGeometry(0.045, 0.2, 4), M(0, 2.16, 0.7, PI / 2.4, 0, 0), 0x2a2a30);
  tube(b, [[0.07, 0.78, 0], [0.07, 0.4, 0.02], [0.07, 0.02, 0.0]], [0.028, 0.024, 0.022], 4, 0xf08aa8);
  tube(b, [[-0.07, 0.78, 0], [-0.07, 0.52, 0.2], [-0.07, 0.4, 0.04]], [0.028, 0.024, 0.022], 4, 0xf08aa8);
  return b;
}, { small: true });

def('sailboat', () => {
  const b = new GeoBuilder();
  const hull = new THREE.SphereGeometry(1, 8, 4, 0, TAU, PI / 2, PI / 2);
  b.add(hull, M(0, 0.7, 0, 0, 0, 0, 2.8, 0.7, 1.0), (vv) => (vv.y > 0.52 ? C(0xe9eef4) : C(0x2d4a6d)));
  b.add(new THREE.CircleGeometry(1, 8), M(0, 0.7, 0, -PI / 2, 0, 0, 2.8, 1.0, 1.0), 0xc9a06a);
  b.cyl(0, 3.8, 0, 0.05, 0.07, 6.2, 5, 0xd8d0c0);
  tri2(b, [0.1, 1.0, 0], [0.1, 6.5, 0], [-2.4, 1.2, 0], CREAM, 0xe4dccb);
  tri2(b, [0.0, 1.0, 0], [2.6, 0.9, 0], [0.0, 6.2, 0], W, 0xe8c6d6);
  b.box(-2.55, 0.65, -0.04, -2.2, 1.3, 0.04, 0xc9a06a);
  return b;
}, { cast: false });

def('buoy', () => {
  const b = new GeoBuilder();
  for (let i = 0; i < 4; i++) b.cyl(0, 0.2 + i * 0.28, 0, 0.5 - i * 0.07, 0.55 - i * 0.07, 0.28, 8, i & 1 ? CREAM : 0xd9362b);
  b.cyl(0, 1.5, 0, 0.04, 0.04, 0.8, 4, 0x3a3a44);
  b.add(ico(0.12, 0), M(0, 1.95, 0), 0x3a3a44);
  return b;
}, { cast: false, small: true });
def('buoyLamp', () => {
  const b = new GeoBuilder();
  b.add(ico(0.2, 0), M(0, 2.0, 0), 0xffe07a);
  return b;
}, { glow: true, cast: false, receive: false, small: true });

def('lighthouse', () => {
  const b = new GeoBuilder();
  const bands = 7;
  const H = 27, r0 = 3.6, r1 = 2.15;
  for (let i = 0; i < bands; i++) {
    const t0 = i / bands, t1 = (i + 1) / bands;
    b.cyl(0, (t0 + t1) * 0.5 * H + 1.4, 0, r0 + (r1 - r0) * t1, r0 + (r1 - r0) * t0, (H / bands) + 0.01, 12, i & 1 ? 0xf3ece0 : 0xd7382e);
  }
  b.cyl(0, 0.8, 0, 4.4, 4.9, 1.6, 12, 0x8d867c);
  b.box(-2.1, 0, 4.0, 2.1, 3.0, 8.0, 0xf0e6d4);
  b.add(new THREE.ConeGeometry(3.0, 1.6, 4), M(0, 3.8, 6, 0, PI / 4, 0), 0xb04a32);
  b.box(-0.6, 0, 8.0, 0.6, 1.9, 8.06, 0x4a2f20);
  const top = H + 1.4;
  b.cyl(0, top + 0.1, 0, 3.0, 2.5, 0.35, 12, 0x2a2e38);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU;
    b.cyl(Math.cos(a) * 2.85, top + 0.7, Math.sin(a) * 2.85, 0.05, 0.05, 1.0, 4, 0x2a2e38);
  }
  b.cyl(0, top + 0.5, 0, 3.0, 3.0, 0.07, 12, 0x2a2e38);
  b.cyl(0, top + 1.7, 0, 1.4, 1.6, 2.2, 8, 0xcfe8f0);
  b.cone(0, top + 3.6, 0, 1.9, 1.7, 8, 0xd7382e);
  b.cyl(0, top + 4.7, 0, 0.05, 0.05, 1.4, 4, 0x2a2e38);
  const rng = mulberry32(9);
  for (let i = 0; i < 7; i++) {
    const a = rng() * TAU, d = 5.4 + rng() * 2.4;
    b.add(ico(1.0 + rng() * 1.2, 1), M(Math.cos(a) * d, 0.2, Math.sin(a) * d, 0, rng() * 6, 0, 1.3, 0.7, 1), 0x6d6a66);
  }
  return b;
}, { keep: true });
def('lighthouseLamp', () => {
  const b = new GeoBuilder();
  const top = 27 + 1.4;
  b.cyl(0, top + 1.7, 0, 1.15, 1.25, 1.9, 8, 0xffe9a0);
  return b;
}, { glow: true, cast: false, receive: false, keep: true });

def('beachHut', () => {
  const b = new GeoBuilder();
  for (let i = 0; i < 6; i++) b.box(-1.5 + i * 0.5, 0, -1.2, -1.0 + i * 0.5, 2.3, 1.2, i & 1 ? CREAM : W);
  const roof = [[-1.8, 2.3, -1.5], [1.8, 2.3, -1.5], [0, 3.3, -1.5], [-1.8, 2.3, 1.5], [1.8, 2.3, 1.5], [0, 3.3, 1.5]];
  b.quad(roof[0], roof[3], roof[5], roof[2], 0xc9634a);
  b.quad(roof[4], roof[1], roof[2], roof[5], 0xb8553d);
  b.tri(roof[0], roof[2], roof[1], 0xd9b88a);
  b.tri(roof[3], roof[4], roof[5], 0xd9b88a);
  b.quad([-1.8, 2.3, -1.5], [1.8, 2.3, -1.5], [1.8, 2.3, 1.5], [-1.8, 2.3, 1.5], 0x8a6a48);
  b.box(-0.45, 0, 1.2, 0.45, 1.8, 1.26, 0x4a3320);
  b.box(-1.3, 0, 1.2, -0.7, 0.9, 1.5, 0x8a6a48);
  return b;
});

def('starfish', () => {
  const b = new GeoBuilder();
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU;
    b.add(new THREE.ConeGeometry(0.11, 0.42, 4), M(Math.cos(a) * 0.2, 0.05, Math.sin(a) * 0.2, PI / 2, -a + PI / 2, 0), W);
  }
  b.add(ico(0.12, 0), M(0, 0.06, 0, 0, 0, 0, 1, 0.5, 1), W);
  return b;
}, { cast: false, small: true });

def('shell', () => {
  const b = new GeoBuilder();
  b.add(new THREE.ConeGeometry(0.2, 0.55, 6), M(0, 0.15, 0, PI / 2.3, 0.4, 0), (vv) => (vv.y > 0.15 ? C(CREAM) : C(W)));
  b.add(ico(0.12, 0), M(0.02, 0.1, 0.14), CREAM);
  return b;
}, { cast: false, small: true });

def('crab', () => {
  const b = new GeoBuilder();
  b.add(ico(0.22, 1), M(0, 0.17, 0, 0, 0, 0, 1.3, 0.55, 1), W);
  for (const s of [-1, 1]) {
    b.add(ico(0.1, 0), M(s * 0.34, 0.2, 0.25, 0, 0, 0, 1.2, 0.8, 1), W);
    b.beam([s * 0.22, 0.17, 0.12], [s * 0.34, 0.2, 0.25], 0.04, 0.04, W);
    for (let i = 0; i < 3; i++) b.beam([s * 0.2, 0.14, -0.1 + i * 0.1], [s * 0.45, 0.02, -0.15 + i * 0.12], 0.025, 0.025, 0xa8302a);
    b.add(ico(0.035, 0), M(s * 0.07, 0.34, 0.15), 0x15151a);
  }
  return b;
}, { cast: false, small: true });

// ================================================================== Candy Meadows

def('lollipop', () => {
  const b = new GeoBuilder();
  b.cyl(0, 1.7, 0, 0.1, 0.12, 3.4, 6, CREAM);
  const cy = 3.9, R = 1.25;
  b.add(new THREE.CylinderGeometry(R, R, 0.2, 18), M(0, cy, 0, PI / 2, 0, 0), CREAM);
  for (const sz of [-1, 1]) {
    const pts = [];
    const turns = 2.1, n = 40;
    for (let i = 0; i <= n; i++) {
      const t = i / n, a = t * turns * TAU, r = 0.12 + (R - 0.18) * t;
      pts.push([Math.cos(a) * r, cy + Math.sin(a) * r, sz * 0.11]);
    }
    const sidePts = pts;
    // ribbon width direction is radial; approximate with a constant z-offset strip
    const L = [], Rr = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, a = t * turns * TAU, r = pts[i] ? Math.hypot(pts[i][0], pts[i][1] - cy) : 0.1;
      const w = 0.22;
      L.push([Math.cos(a) * (r - w * 0.5), cy + Math.sin(a) * (r - w * 0.5), sz * 0.115]);
      Rr.push([Math.cos(a) * (r + w * 0.5), cy + Math.sin(a) * (r + w * 0.5), sz * 0.115]);
    }
    for (let i = 0; i < n; i++) {
      if (sz > 0) b.quad(L[i], Rr[i], Rr[i + 1], L[i + 1], W);
      else b.quad(L[i], L[i + 1], Rr[i + 1], Rr[i], W);
    }
    void sidePts;
  }
  return b;
});

def('candyCane', () => {
  const b = new GeoBuilder();
  const pts = [], rad = [];
  const H = 3.0, R = 0.75;
  for (let i = 0; i <= 8; i++) { pts.push([0, (i / 8) * H, 0]); rad.push(0.17); }
  for (let i = 1; i <= 8; i++) {
    const a = (i / 8) * PI;
    pts.push([R - Math.cos(a) * R, H + Math.sin(a) * R, 0]);
    rad.push(0.17);
  }
  tube(b, pts, rad, 6, (vv, n, k, i) => (i & 1 ? C(CREAM) : C(W)), true);
  return b;
});

def('cottonTree', () => {
  const b = new GeoBuilder();
  b.cyl(0, 1.3, 0, 0.1, 0.16, 2.6, 6, 0xf0e1d0);
  const blobs = [[0, 3.9, 0, 1.7, 1], [-1.2, 3.4, 0.4, 1.1, 0], [1.3, 3.5, -0.3, 1.2, 0], [0.2, 4.9, 0.3, 1.0, 0], [0.1, 3.2, 1.2, 0.9, 0]];
  blobs.forEach(([x, y, z, r, d], i) => b.add(ico(r, d), M(x, y, z, 0, i * 1.3, 0), (vv) => (vv.y < y - r * 0.4 ? C(0xe4d6e6) : C(W))));
  return b;
});

def('gumdropTree', () => {
  const b = new GeoBuilder();
  b.cyl(0, 0.4, 0, 0.14, 0.18, 0.8, 6, 0xf0e1d0);
  [[1.5, 0.5, 1.2], [1.1, 1.6, 1.0], [0.75, 2.5, 0.85]].forEach(([r, y, sy]) => {
    b.add(new THREE.SphereGeometry(r, 8, 4, 0, TAU, 0, PI / 2), M(0, y, 0, 0, y * 3, 0, 1, sy, 1), W);
    b.cyl(0, y, 0, r, r, 0.12, 8, 0xf4ecdc);
  });
  b.add(ico(0.12, 0), M(0, 3.45, 0), 0xfff2c8);
  return b;
});

def('cupcake', () => {
  const b = new GeoBuilder();
  b.add(new THREE.CylinderGeometry(1.5, 1.05, 1.7, 14, 1, true), M(0, 0.85, 0), (vv) => (Math.floor((Math.atan2(vv.z, vv.x) + PI) / (TAU / 14)) & 1 ? C(W) : C(0xe8d8c4)));
  b.cyl(0, 0.04, 0, 1.05, 1.05, 0.08, 14, 0xe8d8c4);
  const fr = [0xffa6cf, 0xff8fc0, 0xff7ab4];
  [[1.55, 1.9, 0.75], [1.15, 2.55, 0.65], [0.7, 3.1, 0.55]].forEach(([r, y, sy], i) => b.add(ico(r, 1), M(0, y, 0, 0, i, 0, 1, sy, 1), fr[i]));
  b.add(ico(0.3, 1), M(0.0, 3.75, 0), 0xd62d3a);
  b.cyl(0.05, 4.0, 0, 0.015, 0.015, 0.4, 3, 0x3a5a2a, 0, 0, 0.4);
  const rng = mulberry32(5);
  for (let i = 0; i < 9; i++) {
    const a = rng() * TAU, h = 1.9 + rng() * 1.1, r = 1.5 - (h - 1.8) * 0.9;
    b.add(new THREE.BoxGeometry(0.28, 0.07, 0.07), M(Math.cos(a) * r * 0.8, h + 0.1, Math.sin(a) * r * 0.8, 0, a, 0.3), [0xfff2a0, 0x7ad8ff, 0xb48aff, 0x9cf59a][i & 3]);
  }
  return b;
}, { });

def('gingerbread', () => {
  const b = new GeoBuilder();
  const dough = 0xa8642f, icing = 0xf6efe4;
  b.box(-2.7, 0, -2.2, 2.7, 3.1, 2.2, dough);
  b.box(-2.78, 0, 2.14, 2.78, 0.18, 2.26, icing);
  b.box(-2.78, 2.95, 2.14, 2.78, 3.1, 2.26, icing);
  for (const x of [-2.78, 2.7]) b.box(x, 0, -2.26, x + 0.08, 3.1, 2.26, icing);
  const rA = [[-3.2, 3.0, -2.6], [3.2, 3.0, -2.6], [0, 5.2, -2.6]], rB = [[-3.2, 3.0, 2.6], [3.2, 3.0, 2.6], [0, 5.2, 2.6]];
  b.quad(rA[0], rB[0], rB[2], rA[2], W);
  b.quad(rB[1], rA[1], rA[2], rB[2], W);
  b.tri(rB[0], rB[1], rB[2], dough);
  b.tri(rA[1], rA[0], rA[2], dough);
  b.box(-3.25, 2.92, -2.65, 3.25, 3.05, 2.65, icing);
  for (let i = 0; i < 6; i++) {
    const t = (i + 0.5) / 6;
    b.add(ico(0.2, 0), M(-2.7 + t * 5.4, 3.0 + Math.min(t, 1 - t) * 4.0 + 0.08, 2.64), [0xff4d6d, 0x4dd0e1, 0xffd23a, 0x7bd96a, 0xff8a3d, 0xb48aff][i]);
  }
  b.box(-0.55, 0, 2.2, 0.55, 1.9, 2.28, 0x5a3320);
  b.add(ico(0.1, 0), M(0.3, 1.0, 2.32), 0xffd23a);
  b.box(1.4, 3.6, -1.4, 2.2, 5.6, -0.7, 0xc9573a);
  b.box(1.35, 5.5, -1.45, 2.25, 5.7, -0.65, icing);
  for (const [x, z] of [[-2.7, 2.2], [2.7, 2.2]]) {
    b.cyl(x, 1.2, z + 0.3, 0.09, 0.09, 2.4, 5, CREAM);
    b.add(ico(0.2, 0), M(x, 2.5, z + 0.3), 0xff4d6d);
  }
  return b;
});
def('gingerbreadWin', () => {
  const b = new GeoBuilder();
  b.box(-2.1, 1.1, 2.2, -1.0, 2.3, 2.26, 0xffd27a);
  b.box(1.0, 1.1, 2.2, 2.1, 2.3, 2.26, 0xffd27a);
  b.box(-0.3, 3.5, 2.62, 0.3, 4.1, 2.68, 0xffd27a);
  return b;
}, { glow: true, cast: false, receive: false });

def('donut', () => {
  const b = new GeoBuilder();
  const dough = 0xdcA25e;
  b.add(new THREE.TorusGeometry(1.6, 0.7, 8, 14), M(0, 0, 0, PI / 2), (vv, n) => (n.y > 0.35 ? C(W) : C(dough)));
  const rng = mulberry32(11);
  for (let i = 0; i < 14; i++) {
    const a = rng() * TAU, rr = 1.6 + (rng() - 0.5) * 0.7;
    b.add(new THREE.BoxGeometry(0.34, 0.08, 0.08), M(Math.cos(a) * rr, 0.62, Math.sin(a) * rr, 0, -a + rng(), 0), [0xfff2a0, 0x7ad8ff, 0xf6efe0, 0x9cf59a, 0xff6b6b][i % 5]);
  }
  return b;
});

def('iceCreamCone', () => {
  const b = new GeoBuilder();
  b.add(new THREE.ConeGeometry(1.2, 3.6, 10), M(0, 1.8, 0, PI, 0, 0), (vv) => (((Math.floor(vv.y * 1.8) + Math.floor((Math.atan2(vv.z, vv.x) + PI) / (TAU / 10))) & 1) ? C(0xd9a45a) : C(0xc08a3e)));
  b.add(ico(1.35, 1), M(0, 4.35, 0), W);
  b.add(new THREE.TorusGeometry(1.15, 0.28, 6, 12), M(0, 3.85, 0, PI / 2), W);
  b.add(ico(1.1, 1), M(0.05, 5.7, 0), 0xfff0d6);
  b.add(new THREE.TorusGeometry(0.95, 0.24, 6, 12), M(0, 5.3, 0, PI / 2), 0xfff0d6);
  b.add(ico(0.3, 1), M(0, 6.85, 0), 0xd62d3a);
  b.cyl(0.06, 7.2, 0, 0.015, 0.015, 0.5, 3, 0x3a5a2a, 0, 0, 0.3);
  return b;
});

def('rainbowGate', () => {
  const b = new GeoBuilder();
  const cols = [0xe8423f, 0xf28a2e, 0xf6d23a, 0x58c45a, 0x3fa8e8, 0x4d62d6, 0x9a58d6];
  cols.forEach((c, i) => {
    const R = 11.9 - i * 0.7;
    b.add(new THREE.TorusGeometry(R, 0.42, 5, 22, PI), M(0, 0, 0), c);
  });
  for (const sx of [-1, 1]) {
    b.add(ico(2.4, 1), M(sx * 10.6, 0.8, 0, 0, 0.5, 0, 1.15, 0.8, 1.0), CREAM);
    b.add(ico(1.7, 1), M(sx * 12.2, 0.4, 1.6, 0, 1.5, 0, 1, 0.8, 1), CREAM);
    b.add(ico(1.5, 1), M(sx * 9.0, 0.5, -1.4, 0, 2.5, 0, 1, 0.7, 1), 0xf2eaff);
  }
  return b;
}, { keep: true });

def('candyFlower', () => {
  const b = new GeoBuilder();
  const H = 1.6;
  b.cyl(0, H / 2, 0, 0.04, 0.05, H, 5, 0x6bbf6a);
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * TAU;
    b.add(new THREE.ConeGeometry(0.2, 0.7, 4), M(Math.cos(a) * 0.3, H + 0.06, Math.sin(a) * 0.3, -Math.sin(a) * 1.3, 0, Math.cos(a) * 1.3), W);
  }
  b.add(ico(0.17, 0), M(0, H + 0.1, 0), 0xffd23a);
  b.add(new THREE.ConeGeometry(0.2, 0.35, 4), M(0.45, 0.45, 0, 0, 0, -0.5), 0x6bbf6a);
  return b;
}, { small: true, cast: false });

def('marshmallow', () => {
  const b = new GeoBuilder();
  [[0, 0, 0.5, 0.8], [0.8, 0.3, 0.42, 0.7], [-0.4, 0.8, 0.45, 0.6]].forEach(([x, z, r, h], i) => {
    b.cyl(x, h / 2, z, r, r, h, 8, (vv, n) => (n.y > 0.5 ? C(0xfff4f6) : C(W)));
  });
  return b;
}, { small: true });

def('rockCandy', () => {
  const b = new GeoBuilder();
  const rng = mulberry32(31);
  b.add(new THREE.CylinderGeometry(0.55, 0.7, 2.6, 6), M(0, 1.3, 0, 0.05, 0.3, -0.04), W);
  b.add(new THREE.ConeGeometry(0.55, 0.9, 6), M(0, 3.05, 0, 0.05, 0.3, -0.04), W);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU + rng(), h = 1.0 + rng() * 1.4;
    const g = new THREE.CylinderGeometry(0.28, 0.38, h, 6);
    b.add(g, M(Math.cos(a) * 0.8, h / 2, Math.sin(a) * 0.8, Math.sin(a) * 0.5, a, -Math.cos(a) * 0.5), W);
    b.add(new THREE.ConeGeometry(0.28, 0.4, 6), M(Math.cos(a) * (0.8 + Math.sin(a) * 0), h + 0.15, Math.sin(a) * 0.8, 0, a, 0), W);
  }
  return b;
});
