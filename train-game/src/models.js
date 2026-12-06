// Procedural geometry for the train: locomotive with driving cab, and four carriages.
// Car-local axes: x right, y up (0 = rail head), z BACK (the front of the train is at -z).
import * as THREE from 'three';
import { GeoBuilder, M, mulberry32, TAU, clamp } from './util.js';

export const FLOOR_Y = 1.2;
export const HALF_W = 1.4; // inner half width
export const DOOR_HALF = 0.55; // end doorway half width

const C = {
  wood: 0x8b6a47, woodDark: 0x5f4430, woodLight: 0xb08a5c, cream: 0xf0e4c8, ceiling: 0xf3ead2, brass: 0xc9a24a,
  steel: 0x3a3e47, steelLight: 0x7c828d, rubber: 0x24262c, floor: 0x6d5038, carpet: 0x8d2c35, glassDark: 0x1d2a38,
  gold: 0xe0b84a, white: 0xf6f3ea, black: 0x1b1c20, red: 0xc23a32, copper: 0xb8683a,
};

/** Windows along a side wall: returns [{a, b}] z ranges. */
function windowSpans(L, margin, ww, pitch) {
  const usable = L - margin * 2;
  const n = Math.max(1, Math.floor(usable / pitch));
  const total = n * pitch;
  const start = -total / 2;
  const spans = [];
  for (let i = 0; i < n; i++) {
    const c = start + (i + 0.5) * pitch;
    spans.push({ a: c - ww / 2, b: c + ww / 2, c });
  }
  return spans;
}

function wallBox(b, side, y0, y1, z0, z1, outer, inner, edge) {
  if (z1 - z0 < 0.001) return;
  const xa = side * 1.38, xb = side * 1.5;
  const x0 = Math.min(xa, xb), x1 = Math.max(xa, xb);
  const cols = { top: edge, bottom: edge, nz: edge, pz: edge };
  if (side < 0) { cols.nx = outer; cols.px = inner; } else { cols.px = outer; cols.nx = inner; }
  b.box(x0, y0, z0, x1, y1, z1, cols);
}

/**
 * The shared car body: floor, walls with windows, vaulted roof, undercarriage.
 * P: { L, lower, upper, roof, wood, spans, front:'door'|'solid'|'cab', rear:'door'|'solid'|'deck', doors:[z] , windowTop }
 */
function buildBody(b, g, P) {
  const L = P.L;
  const z0 = -L / 2, z1 = L / 2;
  const { lower, upper } = P;
  const wood = P.wood ?? C.wood;
  const zw1 = P.wallEnd ?? z1;
  const zr1 = P.roofEnd ?? z1;
  // floor slab and underframe
  b.box(-1.5, 0.98, z0, 1.5, FLOOR_Y, z1, { top: P.floor ?? C.floor, side: C.steel, bottom: C.steel });
  b.box(-1.0, 0.55, z0 + 4.4, 1.0, 0.98, z1 - 4.4, C.black);
  b.box(-1.2, 0.8, z0 + 0.4, 1.2, 0.98, z0 + 1.4, C.black);
  b.box(-1.2, 0.8, z1 - 1.4, 1.2, 0.98, z1 - 0.4, C.black);
  b.box(-1.5, 0.86, z0, -1.4, 1.2, z1, lower);
  b.box(1.4, 0.86, z0, 1.5, 1.2, z1, lower);
  // buffers beam
  b.box(-1.5, 0.82, z0 - 0.05, 1.5, 1.0, z0 + 0.1, C.steel);
  b.box(-1.5, 0.82, z1 - 0.1, 1.5, 1.0, z1 + 0.05, C.steel);

  const sideEdge = 0x4a4038;
  for (const side of [-1, 1]) {
    // lower panel
    wallBox(b, side, FLOOR_Y, 2.15, z0, zw1, lower, wood, sideEdge);
    // gold pinstripe
    const sx = side * 1.505;
    b.box(Math.min(sx, side * 1.52), 2.1, z0, Math.max(sx, side * 1.52), 2.15, zw1, C.gold);
    // upper panel
    wallBox(b, side, 3.25, 3.58, z0, zw1, upper, C.ceiling, sideEdge);
    // window pillars
    let cursor = z0;
    const spans = P.spans;
    for (const s of spans) {
      if (s.a > cursor) wallBox(b, side, 2.15, 3.25, cursor, s.a, upper, wood, sideEdge);
      cursor = s.b;
      // frame: sill and brass top rail on the inside
      const ix = side * 1.38;
      b.box(Math.min(ix, ix - side * 0.05), 2.13, s.a, Math.max(ix, ix - side * 0.05), 2.2, s.b, C.woodDark);
      b.box(Math.min(ix, ix - side * 0.03), 3.22, s.a, Math.max(ix, ix - side * 0.03), 3.27, s.b, C.brass);
    }
    if (cursor < zw1) wallBox(b, side, 2.15, 3.25, cursor, zw1, upper, wood, sideEdge);
    // doors on the outside
    for (const dz of P.doors || []) {
      const ox = side * 1.506;
      const xa = Math.min(ox, side * 1.535), xb = Math.max(ox, side * 1.535);
      b.box(xa, FLOOR_Y, dz - 0.5, xb, 3.25, dz + 0.5, P.doorColor ?? lower);
      b.box(xa, 2.35, dz - 0.38, xb + 0.003 * side, 3.1, dz + 0.38, C.glassDark);
      b.box(xa, 1.9, dz + 0.36, xb + 0.01 * side, 2.1, dz + 0.4, C.brass);
    }
  }

  // roof (outer shell) and ceiling vault, built from slices across x
  const slices = 8;
  const roofPt = (x) => 3.58 + 0.42 * (1 - (x / 1.5) ** 2);
  const ceilPt = (x) => 3.5 + 0.34 * (1 - (x / 1.4) ** 2);
  for (let i = 0; i < slices; i++) {
    const xa = -1.5 + (3 * i) / slices, xb = -1.5 + (3 * (i + 1)) / slices;
    b.quad([xa, roofPt(xa), zr1], [xb, roofPt(xb), zr1], [xb, roofPt(xb), z0], [xa, roofPt(xa), z0], P.roof);
    const ca = Math.max(-1.4, xa), cb = Math.min(1.4, xb);
    if (cb > ca) b.quad([cb, ceilPt(cb), zr1], [ca, ceilPt(ca), zr1], [ca, ceilPt(ca), z0], [cb, ceilPt(cb), z0], C.ceiling);
  }
  // roof end caps are hidden by the end walls; add roof ventilators
  for (let z = z0 + 2; z < zr1 - 1.5; z += 3.2) b.box(-0.25, 3.98, z, 0.25, 4.08, z + 0.6, C.steelLight);

  // end walls
  const endWall = (zEdge, dir, kind) => {
    const t = 0.12;
    const za = dir < 0 ? zEdge : zEdge - t, zb = dir < 0 ? zEdge + t : zEdge;
    const faceCols = (x0, x1, y0, y1) => {
      b.box(x0, y0, za, x1, y1, zb, { side: C.cream, nz: dir < 0 ? C.steelLight : wood, pz: dir < 0 ? wood : C.steelLight, top: C.cream, bottom: C.cream });
    };
    if (kind === 'solid') faceCols(-1.4, 1.4, FLOOR_Y, 3.6);
    else if (kind === 'door') {
      faceCols(-1.4, -DOOR_HALF, FLOOR_Y, 3.6);
      faceCols(DOOR_HALF, 1.4, FLOOR_Y, 3.6);
      faceCols(-DOOR_HALF, DOOR_HALF, 3.4, 3.6);
    }
  };
  endWall(z0, -1, P.front);
  endWall(z1, 1, P.rear);

  // gangway rings poking out of door ends (visible between cars)
  const ring = (zEdge, dir) => {
    const d = 0.5 * dir;
    const zA = Math.min(zEdge, zEdge + d), zB = Math.max(zEdge, zEdge + d);
    b.box(-0.78, 1.0, zA, -0.62, 3.5, zB, C.rubber);
    b.box(0.62, 1.0, zA, 0.78, 3.5, zB, C.rubber);
    b.box(-0.78, 3.34, zA, 0.78, 3.5, zB, C.rubber);
    b.box(-0.78, 1.0, zA, 0.78, FLOOR_Y, zB, { top: 0x3a3d46, side: C.steel, bottom: C.steel });
  };
  if (P.front === 'door') ring(z0, -1);
  if (P.rear === 'door') ring(z1, 1);
}

/** ceiling lamps (glow) */
function ceilingLamps(g, zs, y = 3.8, color = 0xfff0c0) {
  for (const z of zs) {
    g.box(-0.16, y - 0.04, z - 0.16, 0.16, y, z + 0.16, color);
    g.box(-0.5, y - 0.02, z - 0.03, 0.5, y, z + 0.03, 0xfff6d8);
  }
}

// -------- furniture helpers --------
function seatPair(b, xc, z, upholstery, frame = C.woodDark, facing = -1) {
  // facing -1: faces the front of the train (backrest toward +z)
  const back = facing < 0 ? 1 : -1;
  const sw = 0.5;
  b.box(xc - sw * 1.0, FLOOR_Y, z - 0.22, xc + sw * 1.0, FLOOR_Y + 0.18, z + 0.22, C.black);
  b.box(xc - sw, FLOOR_Y + 0.18, z - 0.26, xc + sw, FLOOR_Y + 0.46, z + 0.26, { top: upholstery, side: upholstery, bottom: C.black });
  const zb0 = z + back * 0.2 - 0.07, zb1 = z + back * 0.2 + 0.07;
  b.box(xc - sw, FLOOR_Y + 0.46, Math.min(zb0, zb1), xc + sw, FLOOR_Y + 1.0, Math.max(zb0, zb1), { side: upholstery, top: frame, bottom: upholstery });
  // headrest strip and armrests
  b.box(xc - sw, FLOOR_Y + 0.92, Math.min(zb0, zb1) - 0.0, xc + sw, FLOOR_Y + 1.03, Math.max(zb0, zb1), frame);
  b.box(xc - sw - 0.05, FLOOR_Y + 0.46, z - 0.25, xc - sw, FLOOR_Y + 0.62, z + 0.25, frame);
  b.box(xc + sw, FLOOR_Y + 0.46, z - 0.25, xc + sw + 0.05, FLOOR_Y + 0.62, z + 0.25, frame);
}

function plant(b, x, z, scale = 1) {
  b.cyl(x, FLOOR_Y + 0.22 * scale, z, 0.22 * scale, 0.17 * scale, 0.44 * scale, 8, 0x8a4a34);
  const rng = mulberry32(Math.floor(x * 100 + z * 10));
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU;
    b.add(new THREE.ConeGeometry(0.14 * scale, 0.8 * scale, 4), M(x + Math.cos(a) * 0.12 * scale, FLOOR_Y + 0.8 * scale, z + Math.sin(a) * 0.12 * scale, Math.sin(a) * 0.5, a, -Math.cos(a) * 0.5), i % 2 ? 0x3c8a44 : 0x2e7a3a);
  }
  b.sphere(x, FLOOR_Y + 1.0 * scale, z, 0.2 * scale, 0x4aa04e, 0);
}

// ----------------------------------------------------------------------------
// carriages

/**
 * Each builder returns:
 *  { L, geo: {lit, glow}, colliders, seats, interact, extras }
 *  seats: { x, z, y (seat surface), yaw (0 faces front/-z), id }
 */
function newParts() {
  return { b: new GeoBuilder(), g: new GeoBuilder(), colliders: [], seats: [], interact: [], extras: [] };
}

export function buildCoach() {
  const P = newParts();
  const L = 16;
  const spans = windowSpans(L, 2.2, 1.35, 1.9);
  const lower = 0x1f7078, upper = 0xefe5c9;
  buildBody(P.b, P.g, { L, lower, upper, roof: 0xd9d6cf, spans, front: 'door', rear: 'door', doors: [-6.9, 6.9], doorColor: 0x185a62 });
  const rows = 12;
  const z0 = -5.35;
  for (let i = 0; i < rows; i++) {
    const z = z0 + i * 0.93;
    for (const side of [-1, 1]) {
      const xc = side * 0.92;
      seatPair(P.b, xc, z, 0xa83a44);
      P.colliders.push({ x0: xc - 0.52, x1: xc + 0.52, z0: z - 0.3, z1: z + 0.32 });
      for (const k of [-0.25, 0.25]) P.seats.push({ x: xc + k, z, y: FLOOR_Y + 0.46, yaw: 0 });
    }
  }
  // carpet runner
  P.b.box(-0.32, FLOOR_Y, -L / 2 + 0.12, 0.32, FLOOR_Y + 0.012, L / 2 - 0.12, { top: C.carpet, side: C.carpet });
  // luggage racks and curtains
  for (const side of [-1, 1]) {
    P.b.box(side * 1.0 - 0.38, 3.0, -L / 2 + 1.7, side * 1.0 + 0.38, 3.05, L / 2 - 1.7, C.brass);
    for (const s of spans) {
      P.b.box(side * 1.34 - 0.025, 2.35, s.a - 0.04, side * 1.34 + 0.025, 3.2, s.a + 0.12, 0xb8453f);
      P.b.box(side * 1.34 - 0.025, 2.35, s.b - 0.12, side * 1.34 + 0.025, 3.2, s.b + 0.04, 0xb8453f);
    }
  }
  ceilingLamps(P.g, [-5, -2.5, 0, 2.5, 5]);
  plant(P.b, -1.1, -6.2); plant(P.b, 1.1, 6.2);
  P.colliders.push({ x0: -1.4, x1: -0.8, z0: -6.45, z1: -5.95 }, { x0: 0.8, x1: 1.4, z0: 5.95, z1: 6.45 });
  // luggage trolley at one end
  P.b.box(-1.35, FLOOR_Y, 6.0, -0.8, FLOOR_Y + 0.9, 7.2, 0x6b4a32);
  P.colliders.push({ x0: -1.4, x1: -0.78, z0: 5.9, z1: 7.3 });
  return { L, ...P, name: 'COACH', lower, upper, spans, doors: [-6.9, 6.9] };
}

export function buildDiner() {
  const P = newParts();
  const L = 16;
  const spans = windowSpans(L, 2.2, 1.35, 1.9);
  const lower = 0x7a2433, upper = 0xefe5c9;
  buildBody(P.b, P.g, { L, lower, upper, roof: 0xd9d6cf, spans, front: 'door', rear: 'door', doors: [-6.9, 6.9], doorColor: 0x5e1a27, wood: 0x6e4a32 });
  const zt = [-4.4, -1.5, 1.4];
  for (const side of [-1, 1]) {
    const xc = side * 0.98;
    for (const z of zt) {
      // table with cloth
      P.b.box(xc - 0.42, FLOOR_Y + 0.74, z - 0.46, xc + 0.42, FLOOR_Y + 0.78, z + 0.46, { top: 0xf5efe0, side: 0xf5efe0, bottom: 0xf5efe0 });
      P.b.box(xc - 0.42, FLOOR_Y + 0.781, z - 0.08, xc + 0.42, FLOOR_Y + 0.79, z + 0.08, 0xc23a32);
      P.b.cyl(xc, FLOOR_Y + 0.37, z, 0.06, 0.06, 0.74, 6, C.steel);
      P.b.cyl(xc, FLOOR_Y + 0.02, z, 0.24, 0.24, 0.04, 8, C.steel);
      // lamp, cups
      P.b.cyl(xc, FLOOR_Y + 0.88, z, 0.03, 0.05, 0.2, 6, C.brass);
      P.g.add(new THREE.ConeGeometry(0.1, 0.12, 8), M(xc, FLOOR_Y + 1.04, z), 0xffd78a);
      P.b.cyl(xc - 0.18, FLOOR_Y + 0.82, z + 0.2, 0.04, 0.03, 0.07, 6, 0xffffff);
      P.b.cyl(xc + 0.16, FLOOR_Y + 0.82, z - 0.22, 0.04, 0.03, 0.07, 6, 0xffffff);
      // benches facing the table
      for (const k of [-1, 1]) {
        const zb = z + k * 0.78;
        P.b.box(xc - 0.44, FLOOR_Y, zb - 0.22, xc + 0.44, FLOOR_Y + 0.2, zb + 0.22, C.black);
        P.b.box(xc - 0.44, FLOOR_Y + 0.2, zb - 0.23, xc + 0.44, FLOOR_Y + 0.46, zb + 0.23, 0x2f7a55);
        P.b.box(xc - 0.44, FLOOR_Y + 0.46, zb + k * 0.14 - 0.06, xc + 0.44, FLOOR_Y + 1.02, zb + k * 0.14 + 0.06, 0x2f7a55);
        P.seats.push({ x: xc, z: zb, y: FLOOR_Y + 0.46, yaw: k > 0 ? 0 : Math.PI, bench: true });
      }
      P.colliders.push({ x0: xc - 0.46, x1: xc + 0.46, z0: z - 1.06, z1: z + 1.06 });
    }
  }
  // kitchen counter on the right at the rear, pantry on the left
  P.b.box(0.62, FLOOR_Y, 4.0, 1.38, FLOOR_Y + 0.95, 6.3, { top: 0xe8e4da, side: 0xb8453f });
  P.b.box(0.62, FLOOR_Y + 0.95, 4.0, 1.38, FLOOR_Y + 1.0, 6.3, C.steelLight);
  P.b.box(0.65, FLOOR_Y + 1.0, 4.3, 1.0, FLOOR_Y + 1.28, 4.7, C.steelLight);
  P.b.cyl(1.0, FLOOR_Y + 1.15, 5.4, 0.2, 0.2, 0.3, 8, C.steelLight);
  P.b.box(-1.38, FLOOR_Y, 4.2, -0.98, FLOOR_Y + 2.1, 6.2, 0x5b3d2a);
  for (let i = 0; i < 4; i++) P.b.box(-0.98, FLOOR_Y + 0.15 + i * 0.5, 4.3, -0.96, FLOOR_Y + 0.55 + i * 0.5, 6.1, 0x7a5638);
  P.colliders.push({ x0: 0.6, x1: 1.4, z0: 3.95, z1: 6.35 }, { x0: -1.4, x1: -0.96, z0: 4.15, z1: 6.25 });
  // menu board on a wall
  P.g.box(-1.37, 2.3, 3.0, -1.35, 3.0, 3.9, 0x2a3a2e);
  for (let i = 0; i < 4; i++) P.g.box(-1.355, 2.45 + i * 0.13, 3.1, -1.345, 2.51 + i * 0.13, 3.1 + 0.45 + (i % 3) * 0.12, 0xf3ead2);
  ceilingLamps(P.g, [-4.4, -1.5, 1.4, 4.8]);
  plant(P.b, -1.12, -6.5, 0.8);
  P.colliders.push({ x0: -1.38, x1: -0.86, z0: -6.76, z1: -6.24 });
  // steam from a pot is added at runtime (extras)
  P.interact.push({ type: 'food', x: 1.0, z: 5.2, y: FLOOR_Y + 1.1, r: 1.7, label: 'Grab a snack' });
  return { L, ...P, name: 'DINING', lower, upper, spans, doors: [-6.9, 6.9] };
}

export function buildLounge() {
  const P = newParts();
  const L = 15;
  const spans = windowSpans(L, 2.2, 1.35, 1.9);
  const lower = 0x233f78, upper = 0xefe5c9;
  buildBody(P.b, P.g, { L, lower, upper, roof: 0xd9d6cf, spans, front: 'door', rear: 'door', doors: [-6.4, 6.4], doorColor: 0x1a2f5e, wood: 0x6a4a34 });
  // rug
  P.b.box(-0.9, FLOOR_Y, -4.2, 0.9, FLOOR_Y + 0.014, 1.8, { top: 0x2c4f8f, side: 0x2c4f8f });
  P.b.box(-0.7, FLOOR_Y + 0.014, -4.0, 0.7, FLOOR_Y + 0.02, 1.6, { top: 0xe8c14a, side: 0xe8c14a });
  P.b.box(-0.55, FLOOR_Y + 0.02, -3.85, 0.55, FLOOR_Y + 0.026, 1.45, { top: 0x2c4f8f, side: 0x2c4f8f });
  // sofa along the left wall
  const sofaZ0 = -5.6, sofaZ1 = -1.8;
  P.b.box(-1.38, FLOOR_Y, sofaZ0, -0.78, FLOOR_Y + 0.22, sofaZ1, C.black);
  P.b.box(-1.38, FLOOR_Y + 0.22, sofaZ0, -0.78, FLOOR_Y + 0.5, sofaZ1, 0x3558a8);
  P.b.box(-1.38, FLOOR_Y + 0.5, sofaZ0, -1.2, FLOOR_Y + 1.0, sofaZ1, 0x3558a8);
  P.b.box(-1.38, FLOOR_Y + 0.5, sofaZ0, -0.78, FLOOR_Y + 0.7, sofaZ0 + 0.15, 0x2b4a8a);
  P.b.box(-1.38, FLOOR_Y + 0.5, sofaZ1 - 0.15, -0.78, FLOOR_Y + 0.7, sofaZ1, 0x2b4a8a);
  P.colliders.push({ x0: -1.4, x1: -0.76, z0: sofaZ0 - 0.02, z1: sofaZ1 + 0.02 });
  for (const z of [-4.9, -3.7, -2.5]) P.seats.push({ x: -1.05, z, y: FLOOR_Y + 0.5, yaw: -Math.PI / 2, sofa: true });
  // armchairs on the right
  for (const z of [-5.0, -3.2]) {
    P.b.box(0.78, FLOOR_Y, z - 0.38, 1.38, FLOOR_Y + 0.2, z + 0.38, C.black);
    P.b.box(0.78, FLOOR_Y + 0.2, z - 0.38, 1.38, FLOOR_Y + 0.5, z + 0.38, 0xc7a02e);
    P.b.box(1.22, FLOOR_Y + 0.5, z - 0.38, 1.38, FLOOR_Y + 1.0, z + 0.38, 0xc7a02e);
    P.b.box(0.78, FLOOR_Y + 0.5, z - 0.38, 1.38, FLOOR_Y + 0.66, z - 0.26, 0xa5841f);
    P.b.box(0.78, FLOOR_Y + 0.5, z + 0.26, 1.38, FLOOR_Y + 0.66, z + 0.38, 0xa5841f);
    P.colliders.push({ x0: 0.76, x1: 1.4, z0: z - 0.4, z1: z + 0.4 });
    P.seats.push({ x: 1.05, z, y: FLOOR_Y + 0.5, yaw: Math.PI / 2 });
  }
  // coffee table
  P.b.cyl(0, FLOOR_Y + 0.3, -3.0, 0.32, 0.32, 0.04, 10, C.woodLight);
  P.b.cyl(0, FLOOR_Y + 0.15, -3.0, 0.05, 0.05, 0.3, 6, C.steel);
  // jukebox on the right wall
  const jz = 0.6;
  P.b.box(0.8, FLOOR_Y, jz - 0.5, 1.38, FLOOR_Y + 1.35, jz + 0.5, 0x8a2a3a);
  P.b.add(new THREE.CylinderGeometry(0.5, 0.5, 0.58, 14, 1, false, 0, Math.PI), M(1.09, FLOOR_Y + 1.35, jz, 0, 0, Math.PI / 2, 1, 1, 1), 0x8a2a3a);
  P.b.box(0.78, FLOOR_Y + 0.05, jz - 0.46, 0.8, FLOOR_Y + 0.25, jz + 0.46, C.steelLight);
  P.colliders.push({ x0: 0.78, x1: 1.4, z0: jz - 0.52, z1: jz + 0.52 });
  P.interact.push({ type: 'jukebox', x: 0.95, z: jz, y: FLOOR_Y + 1.1, r: 1.7, label: 'Change the music' });
  // glowing jukebox panel (colour cycled at runtime)
  P.extras.push({ type: 'jukeboxGlow', x: 0.79, y: FLOOR_Y + 0.55, z: jz });
  // bookshelf on the left
  P.b.box(-1.38, FLOOR_Y, 0.2, -1.0, FLOOR_Y + 2.1, 3.2, 0x5b3d2a);
  const rng = mulberry32(12);
  for (let sh = 0; sh < 4; sh++) {
    P.b.box(-1.0, FLOOR_Y + 0.35 + sh * 0.5, 0.2, -0.99, FLOOR_Y + 0.38 + sh * 0.5, 3.2, 0x7a5638);
    let z = 0.3;
    while (z < 3.1) {
      const w = 0.05 + rng() * 0.07;
      const h = 0.25 + rng() * 0.16;
      const colr = [0xb8453f, 0x2f7a55, 0x2b4a8a, 0xe0b84a, 0x7a3a8a, 0xe8e0d0][Math.floor(rng() * 6)];
      P.b.box(-1.0, FLOOR_Y + 0.38 + sh * 0.5, z, -0.74, FLOOR_Y + 0.38 + sh * 0.5 + h, z + w, colr);
      z += w + 0.005;
    }
  }
  P.colliders.push({ x0: -1.4, x1: -0.7, z0: 0.15, z1: 3.25 });
  // route map on the right wall (a plane textured at runtime)
  P.extras.push({ type: 'map', x: 1.372, y: 2.55, z: 3.9, w: 2.7, h: 1.4 });
  P.b.box(1.36, 1.8, 2.5, 1.385, 3.3, 5.3, C.woodDark);
  // globe on a stand
  P.b.cyl(-1.05, FLOOR_Y + 0.5, 4.9, 0.03, 0.03, 1.0, 6, C.brass);
  P.b.sphere(-1.05, FLOOR_Y + 1.15, 4.9, 0.28, 0x3a78b8, 1);
  P.b.sphere(-1.0, FLOOR_Y + 1.18, 4.75, 0.2, 0x5aa04e, 0);
  P.colliders.push({ x0: -1.3, x1: -0.78, z0: 4.6, z1: 5.2 });
  plant(P.b, 1.1, 6.15, 1.0);
  P.colliders.push({ x0: 0.85, x1: 1.4, z0: 5.9, z1: 6.45 });
  plant(P.b, -1.1, -6.15, 0.9);
  ceilingLamps(P.g, [-4.5, -2, 0.5, 3, 5.5]);
  return { L, ...P, name: 'LOUNGE', lower, upper, spans, doors: [-6.4, 6.4] };
}

export function buildObservation() {
  const P = newParts();
  const L = 17;
  const bodyL = L;
  const spans = windowSpans(L, 3.0, 1.35, 1.9).filter((s) => s.b < 4.4);
  const lower = 0xc58a1e, upper = 0xefe5c9;
  // rear is open (deck): use 'deck' (no end wall) and build the panoramic wall separately
  const zWall = 4.95; // panoramic rear wall of the saloon
  buildBody(P.b, P.g, { L, lower, upper, roof: 0xd9d6cf, spans, front: 'door', rear: 'deck', doors: [-7.4], doorColor: 0x9a6b12, wood: 0x7a5636, wallEnd: zWall + 0.06, roofEnd: zWall + 0.06 });
  // panoramic wall with a central doorway and big openings
  for (const [xa, xb] of [[-1.4, -0.5], [0.5, 1.4]]) {
    P.b.box(xa, FLOOR_Y, zWall - 0.06, xb, 2.0, zWall + 0.06, { side: 0x6a4a34, pz: C.cream, nz: 0x6a4a34, top: C.cream });
    P.colliders.push({ x0: xa, x1: xb, z0: zWall - 0.1, z1: zWall + 0.1 });
  }
  P.b.box(-1.4, 3.3, zWall - 0.06, 1.4, 3.6, zWall + 0.06, { side: C.cream });
  P.b.box(-1.4, 2.0, zWall - 0.06, -1.3, 3.3, zWall + 0.06, C.cream);
  P.b.box(1.3, 2.0, zWall - 0.06, 1.4, 3.3, zWall + 0.06, C.cream);
  P.b.box(-0.58, FLOOR_Y, zWall - 0.06, -0.5, 3.3, zWall + 0.06, C.cream);
  P.b.box(0.5, FLOOR_Y, zWall - 0.06, 0.58, 3.3, zWall + 0.06, C.cream);
  // deck: floor extends to z = L/2
  P.b.box(-1.5, 0.98, 4.9, 1.5, FLOOR_Y + 0.004, L / 2, { top: 0x7b5b3d, side: C.steel, bottom: C.steel });
  // deck roof (canopy) over the first stretch
  P.b.box(-1.55, 3.7, 4.9, 1.55, 3.78, 6.6, { top: 0xd9d6cf, side: 0xd9d6cf, bottom: C.cream });
  for (const sx of [-1.45, 1.45]) P.b.box(sx - 0.05, FLOOR_Y, 6.5, sx + 0.05, 3.72, 6.6, C.woodDark);
  // railings around the deck
  const railH = 1.05;
  for (const sx of [-1.45, 1.45]) {
    P.b.box(sx - 0.03, FLOOR_Y + railH - 0.04, 4.95, sx + 0.03, FLOOR_Y + railH + 0.02, L / 2 - 0.05, C.brass);
    P.b.box(sx - 0.02, FLOOR_Y + 0.5, 4.95, sx + 0.02, FLOOR_Y + 0.54, L / 2 - 0.05, C.brass);
    for (let z = 5.3; z < L / 2; z += 0.55) P.b.box(sx - 0.02, FLOOR_Y, z, sx + 0.02, FLOOR_Y + railH, z + 0.04, C.brass);
  }
  const zr = L / 2 - 0.08;
  P.b.box(-1.45, FLOOR_Y + railH - 0.04, zr - 0.03, 1.45, FLOOR_Y + railH + 0.02, zr + 0.03, C.brass);
  P.b.box(-1.45, FLOOR_Y + 0.5, zr - 0.02, 1.45, FLOOR_Y + 0.54, zr + 0.02, C.brass);
  for (let x = -1.4; x < 1.45; x += 0.28) P.b.box(x - 0.02, FLOOR_Y, zr - 0.02, x + 0.02, FLOOR_Y + railH, zr + 0.02, C.brass);
  // tail sign (low, in the railing so it never blocks the view) and lamps
  P.b.box(-0.6, FLOOR_Y + 0.58, zr - 0.04, 0.6, FLOOR_Y + 0.98, zr, 0x1f3a64);
  P.g.box(-0.55, FLOOR_Y + 0.62, zr - 0.005, 0.55, FLOOR_Y + 0.94, zr + 0.005, 0x2f5a9a);
  for (const sx of [-1.2, 1.2]) {
    P.b.cyl(sx, FLOOR_Y + 1.35, zr, 0.12, 0.12, 0.12, 8, C.steel, Math.PI / 2, 0, 0);
    P.g.add(new THREE.CylinderGeometry(0.1, 0.1, 0.06, 8), M(sx, FLOOR_Y + 1.35, zr + 0.05, Math.PI / 2, 0, 0), 0xff3030);
  }
  // flagpole with pennant in the corner (flag colour set from accent)
  P.b.cyl(-1.3, FLOOR_Y + 1.9, zr - 0.12, 0.02, 0.025, 1.8, 5, C.steelLight);
  P.extras.push({ type: 'flag', x: -1.3, y: FLOOR_Y + 2.45, z: zr - 0.12 });
  // observation chairs in the saloon facing the rear
  for (const [x, z, yaw] of [[-0.85, 2.7, Math.PI * 0.8], [0.85, 2.7, -Math.PI * 0.8], [-0.85, 0.2, Math.PI * 0.75], [0.85, 0.2, -Math.PI * 0.75]]) {
    P.b.cyl(x, FLOOR_Y + 0.12, z, 0.2, 0.26, 0.24, 8, C.black);
    P.b.box(x - 0.38, FLOOR_Y + 0.24, z - 0.38, x + 0.38, FLOOR_Y + 0.5, z + 0.38, 0xd0a52e);
    P.b.box(x - 0.38, FLOOR_Y + 0.5, z - 0.38, x + 0.38, FLOOR_Y + 1.05, z - 0.26, 0xd0a52e);
    P.colliders.push({ x0: x - 0.42, x1: x + 0.42, z0: z - 0.42, z1: z + 0.42 });
    P.seats.push({ x, z, y: FLOOR_Y + 0.5, yaw: Math.PI });
  }
  // reading table with a lamp, tucked between the two left armchairs
  const tx = -0.95;
  P.b.cyl(tx, FLOOR_Y + 0.4, 1.45, 0.26, 0.26, 0.04, 10, C.woodLight);
  P.b.cyl(tx, FLOOR_Y + 0.2, 1.45, 0.05, 0.05, 0.4, 6, C.steel);
  P.b.cyl(tx, FLOOR_Y + 0.5, 1.45, 0.02, 0.03, 0.2, 6, C.brass);
  P.g.add(new THREE.ConeGeometry(0.1, 0.12, 8), M(tx, FLOOR_Y + 0.64, 1.45), 0xffd78a);
  P.colliders.push({ x0: tx - 0.28, x1: tx + 0.28, z0: 1.17, z1: 1.73 });
  // bench seats along the front part of the saloon
  for (const side of [-1, 1]) {
    P.b.box(side * 1.38 - (side > 0 ? 0.55 : 0), FLOOR_Y, -4.6, side * 1.38 + (side < 0 ? 0.55 : 0), FLOOR_Y + 0.46, -1.8, { side: 0xd0a52e, top: 0xd0a52e });
    P.b.box(side * 1.38 - (side > 0 ? 0.12 : 0), FLOOR_Y + 0.46, -4.6, side * 1.38 + (side < 0 ? 0.12 : 0), FLOOR_Y + 1.0, -1.8, 0xd0a52e);
    P.colliders.push({ x0: side < 0 ? -1.4 : 0.83, x1: side < 0 ? -0.83 : 1.4, z0: -4.65, z1: -1.75 });
    for (const z of [-3.9, -2.7]) P.seats.push({ x: side * 1.1, z, y: FLOOR_Y + 0.46, yaw: side * Math.PI / 2 });
  }
  P.b.box(-0.32, FLOOR_Y, -L / 2 + 0.12, 0.32, FLOOR_Y + 0.012, 4.9, { top: 0x6a2a35, side: 0x6a2a35 });
  plant(P.b, -1.1, -7.1, 0.9);
  P.colliders.push({ x0: -1.4, x1: -0.8, z0: -7.4, z1: -6.8 });
  plant(P.b, 1.1, 4.5, 1.0);
  P.colliders.push({ x0: 0.85, x1: 1.4, z0: 4.15, z1: 4.85 });
  ceilingLamps(P.g, [-5, -2.5, 0, 2.5]);
  P.g.box(-0.2, 3.66, 5.6, 0.2, 3.7, 6.0, 0xfff0c0);
  P.interact.push({ type: 'binoculars', x: 0, z: 7.4, y: FLOOR_Y + 1.5, r: 2.4, label: 'Zoom' });
  return { L, ...P, name: 'OBSERVATION', lower, upper, spans, doors: [-7.4], deckFrom: 4.9, rearDeck: true };
}

// ----------------------------------------------------------------------------
// locomotive
export function buildLocomotive() {
  const P = newParts();
  const L = 12;
  const z0 = -L / 2;
  const lower = 0xb3282d, upper = 0xefe5c9;
  const cabSpans = [
    { a: -5.55, b: -4.05, c: -4.8 },
    { a: -3.75, b: -2.25, c: -3.0 },
  ];
  const engineSpans = [];
  for (const c of [-0.4, 1.2, 2.8, 4.4]) engineSpans.push({ a: c - 0.45, b: c + 0.45, c });
  const spans = [...cabSpans, ...engineSpans];
  buildBody(P.b, P.g, { L, lower, upper, roof: 0x3a3d45, spans, front: 'cab', rear: 'door', doors: [], wood: 0x6a4a34, floor: 0x3b3f46 });

  // front wall of the cab: lower panel, header and pillars leave three big windows
  const fz = z0, ft = 0.14;
  P.b.box(-1.5, FLOOR_Y, fz, 1.5, 2.1, fz + ft, { nz: lower, pz: C.woodDark, side: lower, top: C.woodDark });
  P.b.box(-1.5, 3.4, fz, 1.5, 3.62, fz + ft, { nz: upper, pz: C.cream, side: upper, bottom: C.cream });
  for (const x of [-0.54, 0.4]) P.b.box(x, 2.1, fz, x + 0.14, 3.4, fz + ft, { nz: upper, pz: C.cream, side: upper });
  P.b.box(-1.5, 2.1, fz, -1.38, 3.4, fz + ft, { nz: upper, pz: C.cream, side: upper });
  P.b.box(1.38, 2.1, fz, 1.5, 3.4, fz + ft, { nz: upper, pz: C.cream, side: upper });
  // cab / engine-room dividing wall with a doorway on the left
  const dz = -1.55;
  P.b.box(-1.4, FLOOR_Y, dz - 0.06, -1.35 + 0.0, 3.6, dz + 0.06, C.cream);
  P.b.box(-0.4, FLOOR_Y, dz - 0.06, 1.4, 3.6, dz + 0.06, { side: C.cream, nz: 0x6a4a34, pz: 0x6a4a34 });
  P.b.box(-1.4, 3.15, dz - 0.06, -0.4, 3.6, dz + 0.06, C.cream);

  P.colliders.push({ x0: -0.4, x1: 1.4, z0: dz - 0.1, z1: dz + 0.1 }, { x0: -1.42, x1: -1.34, z0: dz - 0.1, z1: dz + 0.1 });
  // ---- cab console ----
  const cz0 = z0 + ft, cz1 = z0 + 0.82;
  P.b.box(-1.38, FLOOR_Y, cz0, 1.38, 1.95, cz1, { side: 0x5a3b28, top: 0x3a2a20 });
  P.b.box(-1.38, 1.95, cz0, 1.38, 2.05, cz1, 0x2c2f36);
  P.colliders.push({ x0: -1.4, x1: 1.4, z0: z0, z1: cz1 + 0.02 });
  // driver's seat
  P.b.cyl(0, FLOOR_Y + 0.22, -3.7, 0.16, 0.2, 0.44, 8, C.steel);
  P.b.cyl(0, FLOOR_Y + 0.5, -3.7, 0.34, 0.34, 0.12, 10, 0x6a2a2e);
  P.b.box(-0.3, FLOOR_Y + 0.55, -3.5, 0.3, FLOOR_Y + 1.1, -3.42, 0x6a2a2e);
  P.colliders.push({ x0: -0.38, x1: 0.38, z0: -4.1, z1: -3.3 });
  P.seats.push({ x: 0, z: -3.7, y: FLOOR_Y + 0.52, yaw: 0, driver: true });
  // other cab fittings: bench under the side window, coal bucket
  P.b.box(1.0, FLOOR_Y, -2.7, 1.38, FLOOR_Y + 0.45, -1.75, 0x6a4a34);
  P.colliders.push({ x0: 0.98, x1: 1.4, z0: -2.75, z1: -1.7 });
  P.seats.push({ x: 1.2, z: -2.2, y: FLOOR_Y + 0.46, yaw: Math.PI / 2 });
  // lamp hung in the cab
  P.g.add(new THREE.SphereGeometry(0.1, 8, 6), M(0, 3.45, -3.4), 0xfff0c0);
  P.b.cyl(0, 3.55, -3.4, 0.01, 0.01, 0.2, 4, C.brass);
  P.g.box(0.8, 3.3, -5.0, 0.84, 3.34, -4.4, 0xfff3d0);

  // ---- engine room: boiler on the right, corridor on the left ----
  P.b.box(0.1, FLOOR_Y, -0.55, 1.4, 1.55, 4.6, { side: 0x2c2f36, top: 0x3a3e47 });
  const boiler = new THREE.CylinderGeometry(0.62, 0.62, 5.1, 18);
  P.b.add(boiler, M(0.78, 2.18, 2.0, Math.PI / 2, 0, 0), (v) => (Math.abs(((v.z - 2.0) * 2.0) % 1) < 0.04 ? new THREE.Color(C.brass) : new THREE.Color(C.copper)));
  for (const z of [-0.3, 0.9, 2.1, 3.3, 4.4]) P.b.add(new THREE.CylinderGeometry(0.645, 0.645, 0.1, 18), M(0.78, 2.18, z, Math.PI / 2, 0, 0), C.brass);
  P.b.add(new THREE.SphereGeometry(0.62, 12, 8, 0, TAU, 0, Math.PI / 2), M(0.78, 2.18, -0.55, -Math.PI / 2, 0, 0), C.copper);
  P.colliders.push({ x0: 0.08, x1: 1.4, z0: -0.6, z1: 4.65 });
  // pipes along the ceiling and the left wall
  P.b.cyl(-1.28, 3.25, 2.2, 0.05, 0.05, 7.4, 6, C.brass, Math.PI / 2, 0, 0);
  P.b.cyl(-1.18, 3.1, 2.2, 0.035, 0.035, 7.4, 6, C.steelLight, Math.PI / 2, 0, 0);
  P.b.cyl(0.5, 3.3, 1.0, 0.06, 0.06, 6.0, 6, C.copper, Math.PI / 2, 0, 0);
  // gauges on the boiler end
  for (const [x, y] of [[0.45, 2.55], [0.95, 2.5], [0.7, 2.0]]) {
    P.b.cyl(x, y, -0.62, 0.11, 0.11, 0.05, 10, C.brass, Math.PI / 2, 0, 0);
    P.g.add(new THREE.CylinderGeometry(0.085, 0.085, 0.02, 10), M(x, y, -0.655, Math.PI / 2, 0, 0), 0xf4eedc);
    P.b.box(x - 0.005, y - 0.01, -0.665, x + 0.005, y + 0.07, -0.655, C.black);
  }
  // glowing firebox door
  P.b.box(0.35, 1.5, -0.6, 1.2, 2.0, -0.55, C.black);
  P.extras.push({ type: 'fire', x: 0.78, y: 1.75, z: -0.64, w: 0.55, h: 0.35 });
  // shovel rack, toolbox, extinguisher on the left wall
  P.b.box(-1.38, FLOOR_Y, 1.6, -1.1, FLOOR_Y + 0.5, 2.6, 0x7a2a22);
  P.b.cyl(-1.28, FLOOR_Y + 0.7, 3.4, 0.09, 0.09, 0.5, 8, 0xc23a32);
  P.b.cyl(-1.35, FLOOR_Y + 1.1, 4.3, 0.025, 0.025, 1.5, 4, C.steelLight, 0.1, 0, 0);
  P.colliders.push({ x0: -1.4, x1: -1.1, z0: 1.55, z1: 2.65 });
  // coal heap in a bin
  P.b.box(-1.38, FLOOR_Y, -1.35, -1.0, FLOOR_Y + 0.7, -0.8, 0x3a2a20);
  P.b.add(new THREE.IcosahedronGeometry(0.28, 0), M(-1.2, FLOOR_Y + 0.8, -1.08, 0, 0, 0, 0.8, 0.6, 0.7), 0x16171a);
  P.colliders.push({ x0: -1.4, x1: -0.98, z0: -1.4, z1: -0.75 });
  ceilingLamps(P.g, [1.4, 4.2], 3.78, 0xffe6a8);

  // ---- exterior fittings ----
  // roof boiler hump, chimney, dome, whistle
  P.b.add(new THREE.CylinderGeometry(0.62, 0.62, 5.4, 16), M(0, 4.55, 2.3, Math.PI / 2, 0, 0), (v) => (Math.abs(((v.z - 2.3) * 1.7) % 1) < 0.05 ? new THREE.Color(C.brass) : new THREE.Color(0x2c2f36)));
  P.b.add(new THREE.SphereGeometry(0.62, 12, 8, 0, TAU, 0, Math.PI / 2), M(0, 4.55, -0.4, -Math.PI / 2, 0, 0), 0x2c2f36);
  P.b.add(new THREE.CylinderGeometry(0.26, 0.34, 1.1, 10), M(0, 5.45, 0.9), 0x1d1e22);
  P.b.add(new THREE.CylinderGeometry(0.42, 0.26, 0.4, 10), M(0, 6.15, 0.9), 0x1d1e22);
  P.b.add(new THREE.CylinderGeometry(0.43, 0.43, 0.06, 10), M(0, 6.35, 0.9), C.brass);
  P.b.add(new THREE.SphereGeometry(0.34, 10, 8, 0, TAU, 0, Math.PI / 2), M(0, 5.13, 3.0), C.brass);
  P.b.cyl(0, 5.17, 3.0, 0.2, 0.2, 0.1, 8, C.brass);
  P.b.cyl(0, 5.25, 4.3, 0.1, 0.12, 0.35, 8, C.brass);
  P.b.add(new THREE.SphereGeometry(0.2, 8, 6, 0, TAU, 0, Math.PI / 2), M(0, 5.43, 4.3), C.copper);
  P.b.cyl(0.0, 5.2, -0.1, 0.05, 0.07, 0.35, 6, C.brass);
  P.b.cyl(0.0, 5.43, -0.1, 0.1, 0.05, 0.12, 6, C.brass);
  // handrails along the roof hump
  // front: cow catcher, bumper, headlamp
  const nz = z0 - 0.02;
  P.b.quad([-1.4, 0.75, nz], [1.4, 0.75, nz], [0.0, 0.32, nz - 1.5], [0.0, 0.32, nz - 1.5], 0x4a4e57);
  P.b.tri([-1.4, 1.0, nz], [-1.4, 0.75, nz], [0, 0.32, nz - 1.5], 0x8c9099);
  P.b.tri([1.4, 0.75, nz], [1.4, 1.0, nz], [0, 0.32, nz - 1.5], 0x8c9099);
  P.b.quad([-1.4, 1.0, nz], [-1.4, 0.75, nz], [0, 0.32, nz - 1.5], [0, 1.0, nz - 1.5], 0xb3282d);
  P.b.quad([0, 1.0, nz - 1.5], [0, 0.32, nz - 1.5], [1.4, 0.75, nz], [1.4, 1.0, nz], 0xa3222a);
  P.b.box(-1.5, 1.0, nz - 0.25, 1.5, 1.28, nz, { side: C.gold, top: C.gold, nz: C.gold });
  for (const sx of [-0.95, 0.95]) {
    P.b.cyl(sx, 1.14, nz - 0.5, 0.11, 0.14, 0.5, 8, C.steelLight, Math.PI / 2, 0, 0);
    P.b.cyl(sx, 1.14, nz - 0.78, 0.2, 0.2, 0.06, 8, C.steel, Math.PI / 2, 0, 0);
  }
  P.b.cyl(0, 3.9, nz - 0.1, 0.42, 0.46, 0.4, 14, C.brass, Math.PI / 2, 0, 0);
  P.g.add(new THREE.CylinderGeometry(0.36, 0.36, 0.05, 14), M(0, 3.9, nz - 0.33, Math.PI / 2, 0, 0), 0xfff6d0);
  for (const sx of [-1.25, 1.25]) {
    P.b.cyl(sx, 1.8, nz - 0.06, 0.12, 0.12, 0.1, 8, C.steel, Math.PI / 2, 0, 0);
    P.g.add(new THREE.CylinderGeometry(0.09, 0.09, 0.03, 8), M(sx, 1.8, nz - 0.13, Math.PI / 2, 0, 0), 0xffe9a0);
  }
  // number plate & crest
  P.b.box(-0.42, 1.42, nz - 0.012, 0.42, 1.95, nz + 0.0, C.gold);
  P.b.box(-0.37, 1.47, nz - 0.02, 0.37, 1.9, nz + 0.0, 0x14161a);
  // sand pipes / steps at the sides
  for (const side of [-1, 1]) {
    P.b.box(side * 1.5, 0.88, -5.9, side * 1.7, 0.94, -5.3, C.steel);
    P.b.box(side * 1.5, 0.88, 4.6, side * 1.7, 0.94, 5.4, C.steel);
  }
  // side headboards (gold bands) + "01"
  return { L, ...P, name: 'LOCOMOTIVE', lower, upper, spans, doors: [], cab: true, cabEnd: -1.55 };
}

export function buildWheelPair(radius = 0.46, spokes = true) {
  const b = new GeoBuilder();
  const gauge = 0.7175;
  for (const sx of [-1, 1]) {
    b.cyl(sx * gauge, 0, 0, radius, radius, 0.1, 14, 0x2d3139, 0, 0, Math.PI / 2);
    b.cyl(sx * (gauge + 0.04), 0, 0, radius * 0.5, radius * 0.5, 0.06, 10, 0x8a8f99, 0, 0, Math.PI / 2);
    b.box(sx * (gauge + 0.085) - 0.01, radius * 0.1, -0.03, sx * (gauge + 0.085) + 0.01, radius * 0.92, 0.03, 0xe8e8e8);
  }
  b.cyl(0, 0, 0, 0.06, 0.06, gauge * 2, 6, 0x23262c, 0, 0, Math.PI / 2);
  return b.build();
}

export function buildBogieFrame() {
  const b = new GeoBuilder();
  b.box(-1.0, 0.42, -1.5, -0.88, 0.7, 1.5, 0x2a2d33);
  b.box(0.88, 0.42, -1.5, 1.0, 0.7, 1.5, 0x2a2d33);
  b.box(-1.0, 0.6, -0.1, 1.0, 0.72, 0.1, 0x2a2d33);
  b.box(-1.0, 0.6, -1.5, 1.0, 0.72, -1.3, 0x2a2d33);
  b.box(-1.0, 0.6, 1.3, 1.0, 0.72, 1.5, 0x2a2d33);
  for (const x of [-0.94, 0.94]) for (const z of [-0.9, 0.9]) {
    b.cyl(x, 0.5, z, 0.09, 0.09, 0.4, 6, 0x8a8f99);
  }
  return b.build();
}
