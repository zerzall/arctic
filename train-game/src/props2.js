// Props for Frostpeak (zone 2) and Red Rock Canyon (zone 3).
import * as THREE from 'three';
import { GeoBuilder, M, mulberry32, noise2, clamp, TAU } from './util.js';
import { def, W } from './props.js';

const C = (h) => new THREE.Color(h);
const mix = (a, b, t) => C(a).lerp(C(b), clamp(t, 0, 1));
const ico = (r, d = 1) => new THREE.IcosahedronGeometry(r, d);
const PI = Math.PI;

// ================================================================== Frostpeak

function crystal(b, px, pz, tiltX, tiltZ, r, h, ry = 0) {
  const base = M(px, 0, pz, tiltX, ry, tiltZ);
  const body = new THREE.CylinderGeometry(r, r * 1.1, h * 0.68, 6);
  body.translate(0, h * 0.34, 0);
  const tip = new THREE.ConeGeometry(r, h * 0.36, 6);
  tip.translate(0, h * 0.68 + h * 0.18, 0);
  const col = (v) => mix(0x3f86d4, 0xe6f8ff, v.y / 3.4 + 0.1 * noise2(v.x * 3, v.z * 3));
  b.add(body, base, col);
  b.add(tip, base, col);
}

def('iceCrystal', () => {
  const b = new GeoBuilder();
  const rng = mulberry32(61);
  crystal(b, 0, 0, 0.06, -0.05, 0.55, 3.6, 0.3);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU + rng() * 0.7;
    const d = 0.55 + rng() * 0.55;
    const lean = 0.35 + rng() * 0.25;
    crystal(b, Math.sin(a) * d, Math.cos(a) * d, Math.cos(a) * lean, -Math.sin(a) * lean, 0.22 + rng() * 0.2, 1.3 + rng() * 1.7, rng() * 3);
  }
  b.add(ico(0.9, 0), M(0, 0.0, 0, 0, 0.4, 0, 1.2, 0.5, 1.1), 0xcfe6f8);
  return b;
});

def('iceGlow', () => {
  const b = new GeoBuilder();
  const rng = mulberry32(62);
  for (let i = 0; i < 5; i++) {
    const a = rng() * TAU, d = 0.3 + rng() * 0.8;
    b.cone(Math.sin(a) * d, 0.35, Math.cos(a) * d, 0.12, 0.7 + rng() * 0.5, 5, mix(0x66d8ff, 0xe8ffff, rng()));
  }
  return b;
}, { glow: true, cast: false, receive: false, small: true });

def('iceSpire', () => {
  const b = new GeoBuilder();
  const rng = mulberry32(88);
  const col = (v) => mix(0x4f8fd6, 0xeaf9ff, v.y / 17 + 0.08 * noise2(v.x * 2, v.z * 2));
  let x = 0, z = 0, y = 0;
  for (const [r0, r1, h] of [[2.3, 1.9, 5], [1.9, 1.4, 4.6], [1.4, 0.8, 4.2]]) {
    b.add(new THREE.CylinderGeometry(r1, r0, h, 6), M(x, y + h / 2, z, 0.05, rng() * 6, 0.04), col);
    y += h;
    x += (rng() - 0.5) * 0.7;
    z += (rng() - 0.5) * 0.7;
  }
  b.add(new THREE.ConeGeometry(0.85, 3.6, 6), M(x, y + 1.8, z), col);
  crystal(b, 2.0, 0.6, 0.0, -0.5, 0.55, 5.5, 0.4);
  crystal(b, -1.8, -0.9, 0.2, 0.45, 0.5, 4.6, 1.1);
  crystal(b, 0.4, 2.2, -0.45, 0.1, 0.4, 3.6, 2.0);
  return b;
});

def('snowman', () => {
  const b = new GeoBuilder();
  const snow = (v) => mix(0xd2e1f4, 0xf6faff, v.y / 2.4 + 0.2);
  b.add(ico(0.74, 1), M(0, 0.62, 0), snow);
  b.add(ico(0.54, 1), M(0, 1.55, 0), snow);
  b.add(ico(0.38, 1), M(0, 2.24, 0), snow);
  for (const sx of [-1, 1]) b.box(sx * 0.14 - 0.035, 2.3, 0.33, sx * 0.14 + 0.035, 2.37, 0.38, 0x15151a);
  b.add(new THREE.ConeGeometry(0.06, 0.36, 5), M(0, 2.2, 0.5, PI / 2), 0xf07a1a);
  for (const y of [1.2, 1.5, 1.8]) b.box(-0.04, y, 0.5, 0.04, y + 0.08, 0.55, 0x15151a);
  b.add(new THREE.TorusGeometry(0.4, 0.075, 6, 12), M(0, 1.95, 0, PI / 2), W);
  b.box(0.18, 1.5, 0.3, 0.3, 1.93, 0.4, W);
  b.cyl(0, 2.65, 0, 0.24, 0.26, 0.4, 8, 0x1a1a22);
  b.cyl(0, 2.46, 0, 0.4, 0.4, 0.05, 8, 0x1a1a22);
  b.beam([0.5, 1.6, 0], [1.25, 2.1, 0.1], 0.06, 0.06, 0x6a4a2c);
  b.beam([-0.5, 1.6, 0], [-1.25, 2.05, 0.1], 0.06, 0.06, 0x6a4a2c);
  return b;
});

def('iglu', () => {
  const b = new GeoBuilder();
  // dome of ice blocks, laid in rows with a brick offset; blue and pale blocks so it reads against the snow
  const Rh = 2.7, Hv = 2.3, ROWS = 5, SEC = 12;
  const P = (e, a) => [Rh * Math.cos(e) * Math.cos(a), Hv * Math.sin(e), Rh * Math.cos(e) * Math.sin(a)];
  const BLOCK = [0xf4f9ff, 0x86aee2, 0xcfe2f8, 0x6f9bd6, 0xe4f0ff];
  for (let r = 0; r < ROWS; r++) {
    const e0 = (r / ROWS) * (PI / 2), e1 = ((r + 1) / ROWS) * (PI / 2);
    for (let j = 0; j < SEC; j++) {
      const a0 = ((j + (r & 1) * 0.5) / SEC) * TAU, a1 = ((j + 1 + (r & 1) * 0.5) / SEC) * TAU;
      const col = BLOCK[(j * 2 + r * 3 + (j >> 1)) % BLOCK.length];
      b.quad(P(e0, a0), P(e1, a0), P(e1, a1), P(e0, a1), col);
    }
  }
  // entrance tunnel
  b.box(-0.9, 0, 2.0, 0.9, 1.1, 3.9, 0x8fb4e6);
  b.add(new THREE.CylinderGeometry(0.9, 0.9, 1.9, 8, 1, false, 0, PI), M(0, 1.1, 2.95, PI / 2, PI / 2, 0), 0xdcecff);
  b.box(-0.58, 0, 3.55, 0.58, 1.0, 3.95, 0x1c2230);
  // lantern post beside the door
  b.beam([1.5, 0, 4.2], [1.5, 1.5, 4.2], 0.1, 0.1, 0x5a3a24);
  b.sphere(1.5, 1.62, 4.2, 0.2, 0x3a2a20, 1);
  return b;
});
def('igluGlow', () => {
  const b = new GeoBuilder();
  b.box(-0.5, 0.05, 3.9, 0.5, 0.95, 3.97, 0xffb347);
  // round window on the dome and a lantern flame
  b.add(new THREE.CylinderGeometry(0.42, 0.42, 0.08, 10), M(0, 1.5, 2.12, 1.0, 0, 0), 0xffc66b);
  b.sphere(1.5, 1.64, 4.2, 0.27, 0xffb347, 1);
  return b;
}, { glow: true, cast: false, receive: false });

def('snowDrift', () => {
  const b = new GeoBuilder();
  b.add(ico(1, 1), M(0, 0.05, 0, 0, 0, 0, 2.4, 0.55, 1.5), (v) => mix(0xcfdff3, 0xf6faff, v.y / 0.5 + 0.3));
  return b;
}, { cast: false, small: true });

def('penguin', () => {
  const b = new GeoBuilder();
  const dark = 0x1d2433;
  b.add(ico(0.3, 1), M(0, 0.44, 0, 0, 0, 0, 1, 1.4, 0.85), dark);
  b.add(ico(0.24, 1), M(0, 0.42, 0.1, 0, 0, 0, 0.9, 1.3, 0.7), 0xf4f6fb);
  b.add(ico(0.2, 1), M(0, 0.96, 0.02), dark);
  b.add(new THREE.ConeGeometry(0.055, 0.18, 4), M(0, 0.92, 0.22, PI / 2), 0xf29a2e);
  for (const sx of [-1, 1]) {
    b.box(sx * 0.08 - 0.025, 1.0, 0.15, sx * 0.08 + 0.025, 1.06, 0.2, 0xffffff);
    b.beam([sx * 0.27, 0.72, 0], [sx * 0.38, 0.3, -0.05], 0.05, 0.12, dark);
    b.box(sx * 0.09 - 0.07, 0, 0.02, sx * 0.09 + 0.07, 0.05, 0.26, 0xf29a2e);
  }
  return b;
}, { small: true });

def('snowCap', () => {
  // little white hat for rocks and stumps
  const b = new GeoBuilder();
  b.add(ico(1, 1), M(0, 0, 0, 0, 0, 0, 1, 0.45, 1), 0xf4f9ff);
  return b;
}, { cast: false, small: true });

// ================================================================== Red Rock Canyon

function saguaro(v) {
  return () => {
    const b = new GeoBuilder();
    const h = [3.8, 4.9, 3.1][v];
    b.cyl(0, h / 2, 0, 0.32, 0.4, h, 7, W);
    b.add(ico(0.32, 1), M(0, h, 0), W);
    const arms = [
      [[-1, 0.5, 1.0, 1.5], [1, 0.62, 0.9, 1.15]],
      [[1, 0.5, 1.1, 1.9], [-1, 0.68, 0.8, 1.3], [-1, 0.34, 0.7, 0.8]],
      [[1, 0.55, 0.9, 1.2]],
    ][v];
    for (const [s, fy, len, up] of arms) {
      const y = h * fy;
      b.cyl(s * len * 0.5, y, 0, 0.19, 0.19, len, 6, W, 0, 0, PI / 2);
      b.add(ico(0.2, 1), M(s * len, y, 0), W);
      b.cyl(s * len, y + up / 2, 0, 0.18, 0.19, up, 6, W);
      b.add(ico(0.18, 1), M(s * len, y + up, 0), W);
    }
    b.add(ico(0.1, 0), M(0.08, h + 0.28, 0.1), 0xff5aa8);
    return b;
  };
}
for (let v = 0; v < 3; v++) def('cactus' + v, saguaro(v));

def('barrelCactus', () => {
  const b = new GeoBuilder();
  b.add(ico(0.5, 1), M(0, 0.4, 0, 0, 0, 0, 1, 0.85, 1), W);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU;
    b.box(Math.cos(a) * 0.46 - 0.025, 0.12, Math.sin(a) * 0.46 - 0.025, Math.cos(a) * 0.46 + 0.025, 0.62, Math.sin(a) * 0.46 + 0.025, 0xf0e8c0);
  }
  b.add(ico(0.12, 0), M(0, 0.82, 0), 0xffd23a);
  return b;
}, { small: true });

def('yucca', () => {
  const b = new GeoBuilder();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * TAU, tilt = 0.5 + (i % 3) * 0.22;
    const g = new THREE.ConeGeometry(0.07, 1.5, 3);
    g.translate(0, 0.75, 0);
    b.add(g, M(0, 0.1, 0, tilt, a, 0), (v) => (v.y < 0.3 ? C(0x4b6a3a) : C(W)));
  }
  b.cyl(0, 0.9, 0, 0.025, 0.035, 1.8, 4, 0xd9c79a);
  for (let i = 0; i < 4; i++) b.add(ico(0.08, 0), M(Math.sin(i * 2) * 0.07, 1.4 + i * 0.12, Math.cos(i * 2) * 0.07), 0xfff3d0);
  return b;
}, { small: true, cast: false });

def('hoodoo', () => {
  const b = new GeoBuilder();
  const rng = mulberry32(12);
  const parts = [[2.0, 1.7, 2.3], [1.6, 1.15, 2.1], [1.2, 0.95, 1.9], [0.95, 1.3, 1.4]];
  let y = 0;
  parts.forEach(([rb, rt, h], i) => {
    const jx = (rng() - 0.5) * 0.35, jz = (rng() - 0.5) * 0.35;
    const light = i % 2 ? 0xe9b070 : null;
    b.add(new THREE.CylinderGeometry(rt, rb, h, 7), M(jx, y + h / 2, jz, 0, rng() * 6, 0), (v) => (light ? C(light).lerp(C(0xc8703c), noise2(v.x * 2, v.z * 2) * 0.5 + 0.2) : C(W)));
    y += h - 0.05;
  });
  b.add(ico(1.55, 1), M(0.05, y + 0.3, 0, 0, 0.5, 0, 1, 0.55, 1), (v) => C(0xa9502f).lerp(C(0xd98a52), clamp((v.y - y) / 0.9, 0, 1)));
  return b;
});

def('tumbleweed', () => {
  const b = new GeoBuilder();
  b.add(ico(0.5, 1), M(0, 0.45, 0, 0, 0, 0, 1, 0.9, 1), (v) => mix(0x7a5c34, 0xc8a566, v.y / 0.9));
  b.add(ico(0.38, 0), M(0.12, 0.55, -0.1, 1, 0.4, 0), 0x5a4426);
  return b;
}, { small: true, cast: false });

def('saloon', () => {
  const b = new GeoBuilder();
  const wood = 0x946440, dark = 0x573a24;
  b.box(-4.6, -4, -3.7, 4.6, 0.3, 4.6, 0x8a5a3a);
  b.box(-4.5, 0, -3.6, 4.5, 5.1, 3.5, { side: wood, top: dark, bottom: dark });
  b.box(-4.8, 5.1, -3.9, 4.8, 5.35, 3.8, dark);
  b.box(-4.8, 5.35, 3.4, 4.8, 7.7, 3.7, W);
  b.box(-3.3, 5.7, 3.71, 3.3, 7.2, 3.78, 0xf1e1b4);
  for (const [x0, x1, y0] of [[-2.6, -1.0, 6.2], [-0.6, 0.9, 6.2], [1.3, 2.6, 6.2]]) b.box(x0, y0, 3.79, x1, y0 + 0.5, 3.83, dark);
  b.box(-4.9, 0, 3.7, 4.9, 0.28, 6.4, wood);
  b.box(-5.0, 3.35, 3.7, 5.0, 3.55, 6.6, dark);
  for (const x of [-4.7, -1.6, 1.6, 4.7]) b.box(x - 0.12, 0, 6.2, x + 0.12, 3.4, 6.45, dark);
  b.box(-4.9, 3.55, 6.4, 4.9, 4.6, 6.46, wood);
  for (const sx of [-1, 1]) {
    b.box(sx * 0.62 - 0.55 * (sx > 0 ? 0 : 1) - 0.0, 0.3, 3.55, sx * 0.62 + 0.55 * (sx > 0 ? 1 : 0), 2.05, 3.62, 0x6a3f24);
  }
  b.box(-1.2, 0.3, 3.5, 1.2, 2.3, 3.54, 0x20140c);
  b.box(2.6, 4.5, 1.5, 4.6, 5.1, 3.4, wood);
  b.box(-4.2, 5.35, -3.0, -3.3, 7.0, -2.2, 0x3a3a40);
  return b;
});
def('saloonWin', () => {
  const b = new GeoBuilder();
  for (const x of [-3.4, 2.5]) b.box(x, 1.0, 3.51, x + 1.5, 2.6, 3.55, 0xffc766);
  for (const x of [-3.4, -0.7, 2.0]) b.box(x, 4.0, 3.51, x + 1.3, 5.0, 3.55, 0xffc766);
  return b;
}, { glow: true, cast: false, receive: false });

def('windmill', () => {
  const b = new GeoBuilder();
  const steel = 0x6f7480, wood = 0x9a6a40;
  const H = 10;
  for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) b.beam([sx * 1.4, 0, sz * 1.4], [sx * 0.55, H, sz * 0.55], 0.16, 0.16, steel);
  for (const y of [2.5, 5.2, 7.7]) {
    const k = 1.4 - (0.85 * y) / H;
    for (const [a, c] of [[[-k, y, -k], [k, y, -k]], [[k, y, -k], [k, y, k]], [[k, y, k], [-k, y, k]], [[-k, y, k], [-k, y, -k]]]) b.beam(a, c, 0.09, 0.09, steel);
  }
  b.box(-0.7, H, -0.7, 0.7, H + 0.5, 0.7, 0x4b4f5a);
  b.box(-0.3, H + 0.5, -0.45, 0.3, H + 1.1, 1.1, 0x5a5f6c);
  // wheel faces +z
  b.cyl(0, H + 0.8, 1.2, 0.18, 0.18, 0.5, 6, 0x3a3d46, PI / 2, 0, 0);
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * TAU;
    const c = [Math.sin(a) * 1.7, H + 0.8 + Math.cos(a) * 1.7, 1.5];
    b.add(new THREE.BoxGeometry(0.5, 2.3, 0.05), M(c[0], c[1], c[2], 0, 0, -a), i % 2 ? W : 0xf2f2ee);
  }
  b.beam([0, H + 0.8, -0.4], [0, H + 0.8, -3.6], 0.12, 0.12, steel);
  b.box(-0.04, H + 0.2, -4.4, 0.04, H + 1.7, -3.4, W);
  b.cyl(0, 0.5, 0, 1.6, 1.6, 1.0, 10, wood);
  return b;
});

def('waterTower', () => {
  const b = new GeoBuilder();
  const steel = 0x5a5047;
  for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) b.beam([sx * 1.9, 0, sz * 1.9], [sx * 1.5, 8.2, sz * 1.5], 0.2, 0.2, steel);
  for (const y of [3, 5.8]) {
    const k = 1.9 - (0.4 * y) / 8.2;
    for (const [a, c] of [[[-k, y, -k], [k, y, -k]], [[k, y, -k], [k, y, k]], [[k, y, k], [-k, y, k]], [[-k, y, k], [-k, y, -k]]]) b.beam(a, c, 0.12, 0.12, steel);
  }
  b.beam([-1.85, 0.2, -1.85], [1.55, 5.8, -1.55], 0.07, 0.07, steel);
  b.beam([1.85, 0.2, -1.85], [-1.55, 5.8, -1.55], 0.07, 0.07, steel);
  b.beam([1.85, 0.2, 1.85], [-1.55, 5.8, 1.55], 0.07, 0.07, steel);
  b.beam([-1.85, 0.2, 1.85], [1.55, 5.8, 1.55], 0.07, 0.07, steel);
  b.cyl(0, 9.9, 0, 2.2, 2.2, 3.4, 12, W);
  for (const y of [8.7, 10.0, 11.3]) b.cyl(0, y, 0, 2.27, 2.27, 0.1, 12, 0x3a3228);
  b.cone(0, 12.2, 0, 2.5, 1.6, 12, 0x4a3b30);
  b.cyl(0, 13.2, 0, 0.08, 0.08, 1.2, 4, steel);
  b.box(2.35, 0.2, -0.1, 2.5, 8.3, 0.1, steel);
  return b;
});

def('wagon', () => {
  const b = new GeoBuilder();
  const wood = 0x7a5232;
  b.box(-1.5, 0.7, -0.75, 1.5, 1.0, 0.75, wood);
  for (const sz of [-1, 1]) b.box(-1.5, 1.0, sz * 0.75 - 0.04, 1.5, 1.45, sz * 0.75 + 0.04, 0x8a6240);
  b.box(-1.54, 1.0, -0.75, -1.46, 1.45, 0.75, 0x8a6240);
  b.box(1.46, 1.0, -0.75, 1.54, 1.45, 0.75, 0x8a6240);
  for (const [x, r] of [[-1.0, 0.62], [1.0, 0.5]]) for (const sz of [-1, 1]) {
    b.cyl(x, r, sz * 0.84, r, r, 0.08, 10, 0x5a3a22, PI / 2, 0, 0);
    b.cyl(x, r, sz * 0.84, r * 0.2, r * 0.2, 0.14, 6, 0x2c2c30, PI / 2, 0, 0);
    for (let k = 0; k < 4; k++) b.add(new THREE.BoxGeometry(r * 1.9, 0.05, 0.06), M(x, r, sz * 0.84, 0, 0, (k / 4) * PI), 0x6a4a2c);
  }
  const A = [-1.4, 1.45, -0.7], B = [-1.4, 1.45, 0.7], T0 = [-1.4, 2.35, 0], T1 = [1.4, 2.35, 0], A1 = [1.4, 1.45, -0.7], B1 = [1.4, 1.45, 0.7];
  b.quad(A, T0, T1, A1, 0xf0e6cc);
  b.quad(B1, T1, T0, B, 0xf0e6cc);
  b.tri(A, B, T0, 0xe4d8b8);
  b.tri(B1, A1, T1, 0xe4d8b8);
  b.beam([1.5, 0.85, 0], [3.3, 0.5, 0], 0.1, 0.1, wood);
  b.box(-0.9, 1.0, -0.4, -0.2, 1.4, 0.3, 0x9a7a4a);
  return b;
}, { small: true });

def('totem', () => {
  const b = new GeoBuilder();
  const segs = [0x3f7d8a, 0xc9402a, 0xf0c030, 0x2e8a5a, 0x7a4aa8];
  segs.forEach((c, i) => {
    const y0 = i * 1.15;
    b.box(-0.55, y0, -0.55, 0.55, y0 + 1.15, 0.55, c);
    for (const sx of [-1, 1]) {
      b.box(sx * 0.27 - 0.1, y0 + 0.65, 0.55, sx * 0.27 + 0.1, y0 + 0.85, 0.58, 0xffffff);
      b.box(sx * 0.27 - 0.04, y0 + 0.69, 0.58, sx * 0.27 + 0.04, y0 + 0.8, 0.6, 0x15151a);
    }
    b.box(-0.3, y0 + 0.22, 0.55, 0.3, y0 + 0.4, 0.6, i % 2 ? 0x15151a : 0xf6f1e6);
    if (i % 2 === 0) b.add(new THREE.ConeGeometry(0.14, 0.4, 4), M(0, y0 + 0.5, 0.7, PI / 2, 0, 0), 0xf29a2e);
  });
  for (const sx of [-1, 1]) {
    b.box(sx * 0.55, 4.3, -0.12, sx * 1.7, 4.55, 0.12, W);
    b.box(sx * 1.2, 4.55, -0.12, sx * 1.85, 4.85, 0.12, 0xf0c030);
  }
  b.cone(0, 5.95, 0, 0.5, 0.5, 4, 0xc9402a);
  return b;
}, { small: false });

/** Natural stone arch standing across the line. Plane x/y; track runs along z. */
def('stoneArch', () => {
  const b = new GeoBuilder();
  const g = new THREE.TorusGeometry(11, 2.7, 9, 22, PI);
  const P = g.attributes.position;
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i), y = P.getY(i), z = P.getZ(i);
    const k = 1 + 0.16 * noise2(x * 0.3 + 4, y * 0.3 + z * 0.4);
    P.setXYZ(i, x * (1 + 0.03 * noise2(y * 0.2, z)), y * (1 + 0.02 * noise2(x * 0.2, z)), z * k * 1.5);
  }
  const col = (v) => {
    const band = Math.floor((v.y + 1.2 * noise2(v.x * 0.3, v.z * 0.5)) * 0.5);
    return C([0xc9633a, 0xe08a4c, 0xa8482c, 0xf0c27a, 0xd2744a][((band % 5) + 5) % 5]);
  };
  b.add(g, M(0, 0, 0), col);
  for (const sx of [-1, 1]) {
    b.add(ico(3.6, 1), M(sx * 12.8, 0.6, 0, 0, 0.3, 0, 1.1, 0.8, 1.4), col);
    b.add(ico(2.2, 1), M(sx * 9.2, 0.0, 2.2, 0, 1.3, 0, 1.0, 0.6, 1.0), col);
  }
  return b;
}, { keep: true });
