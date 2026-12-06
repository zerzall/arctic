// Ground cover: thousands of small instanced things (grass tufts, flowers, pebbles, fallen leaves, sprinkles) that
// make the ground read as ground instead of as a coloured sheet. It is built per terrain chunk, only for chunks the
// camera is near, from the terrain grid the chunk already holds, and each chunk is split in four so that distance
// culling and thinning work on small pieces. Instances shrink into the ground with distance in the vertex shader.
import * as THREE from 'three';
import { ZONE_COUNT, SEA_Y } from './config.js';
import { CHUNK, CELLS, CELL } from './terrain.js';
import { def, getGeo, INFO, coverGrassMaterial, coverStaticMaterial } from './props.js';
import { mulberry32, noise2, smoothstep, clamp, TAU } from './util.js';

const E = CELLS + 3;
const W = CELLS + 1;
const HALF = CHUNK / 2;

// ------------------------------------------------------------------------------------------------ geometry
const UP = new THREE.Vector3(0, 1, 0);
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3();
const _n = new THREE.Vector3(), _n2 = new THREE.Vector3();

/** Triangle soup builder with per-vertex colours and normals leaning towards up, so cover shades like the ground under it. */
class Soup {
  constructor() { this.p = []; this.n = []; this.c = []; }

  /** Double sided triangle. lean: how far the normal follows the face (0 = straight up). */
  tri(a, b, c, col, lean = 0.45) {
    _a.set(...a); _b.set(...b); _c.set(...c);
    _n.subVectors(_b, _a).cross(_n2.subVectors(_c, _a)).normalize();
    for (const side of [1, -1]) {
      const n = new THREE.Vector3().copy(_n).multiplyScalar(lean * side).add(UP).normalize();
      const order = side > 0 ? [a, b, c] : [a, c, b];
      for (const v of order) {
        this.p.push(v[0], v[1], v[2]);
        this.n.push(n.x, n.y, n.z);
        this.c.push(col[0], col[1], col[2]);
      }
    }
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

const WHITE = [1, 1, 1]; // accent: takes the instance colour

/** A fan of leaning blades. */
function tuftGeometry(seed, blades, h0, h1, radius, width) {
  const r = mulberry32(seed);
  const s = new Soup();
  for (let i = 0; i < blades; i++) {
    const a = (i / blades) * TAU + r() * 0.9;
    const rr = radius * (0.2 + 0.8 * r());
    const bx = Math.cos(a) * rr, bz = Math.sin(a) * rr;
    const h = h0 + (h1 - h0) * r();
    const lean = h * (0.25 + 0.5 * r());
    const dx = Math.cos(a), dz = Math.sin(a);
    const px = -dz * width, pz = dx * width;
    s.tri([bx + px, 0, bz + pz], [bx - px, 0, bz - pz], [bx + dx * lean, h, bz + dz * lean], WHITE, 0.5);
  }
  return s.build();
}

def('cvTuft', () => tuftGeometry(7, 7, 0.38, 0.8, 0.16, 0.05), { cast: false, receive: true, cover: 'grass' });
def('cvTuftWide', () => tuftGeometry(19, 9, 0.5, 1.05, 0.34, 0.075), { cast: false, receive: true, cover: 'grass' });

def('cvBloom', () => {
  const s = new Soup();
  const stem = [0.2, 0.46, 0.15];
  s.tri([-0.012, 0, 0], [0.012, 0, 0], [0.0, 0.46, 0.0], stem, 0.2);
  s.tri([0, 0, -0.012], [0, 0, 0.012], [0.0, 0.46, 0.0], stem, 0.2);
  // two small leaves
  s.tri([0, 0.06, 0], [0.02, 0.07, 0], [0.14, 0.2, 0.02], stem, 0.3);
  s.tri([0, 0.1, 0], [0, 0.11, 0.02], [-0.02, 0.22, 0.13], stem, 0.3);
  // petals: a shallow dish tilted towards +z so the head shows from the side as well as from above
  const cy = 0.46, R = 0.12, n = 7;
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * TAU, a1 = ((i + 1) / n) * TAU;
    const p = (a, rad) => [Math.cos(a) * rad, cy + Math.sin(a) * rad * 0.34 + 0.015, Math.sin(a) * rad * 0.94];
    s.tri([0, cy + 0.025, 0.012], p(a0, R), p(a1, R), WHITE, 0.5);
  }
  const gold = [1.0, 0.62, 0.08];
  for (let i = 0; i < 5; i++) {
    const a0 = (i / 5) * TAU, a1 = ((i + 1) / 5) * TAU;
    s.tri([0, cy + 0.05, 0.012], [Math.cos(a0) * 0.04, cy + 0.03, Math.sin(a0) * 0.04 + 0.01], [Math.cos(a1) * 0.04, cy + 0.03, Math.sin(a1) * 0.04 + 0.01], gold, 0.1);
  }
  return s.build();
}, { cast: false, receive: true, cover: 'grass' });

def('cvPebble', () => {
  const g = new THREE.IcosahedronGeometry(0.2, 0);
  const P = g.attributes.position;
  const r = mulberry32(31);
  const seen = new Map();
  for (let i = 0; i < P.count; i++) {
    const key = P.getX(i).toFixed(3) + ',' + P.getY(i).toFixed(3) + ',' + P.getZ(i).toFixed(3);
    let k = seen.get(key);
    if (!k) seen.set(key, (k = [0.78 + r() * 0.44, 0.9 + r() * 0.2]));
    P.setXYZ(i, P.getX(i) * k[0] * 1.15, P.getY(i) * k[1] * 0.62 + 0.03, P.getZ(i) * k[0]);
  }
  const out = new THREE.BufferGeometry();
  g.computeVertexNormals(); // the icosahedron is non-indexed, so these are face normals
  const N = g.attributes.normal;
  for (let i = 0; i < N.count; i++) {
    _n.fromBufferAttribute(N, i).multiplyScalar(0.6).add(UP).normalize();
    N.setXYZ(i, _n.x, _n.y, _n.z);
  }
  out.setAttribute('position', g.attributes.position);
  out.setAttribute('normal', N);
  out.setAttribute('color', new THREE.BufferAttribute(new Float32Array(N.count * 3).fill(1), 3));
  return out;
}, { cast: false, receive: true, cover: 'static' });

def('cvLeaf', () => {
  const s = new Soup();
  const L = 0.15, Wd = 0.075, ridge = 0.02;
  const t0 = [0, 0, L], t1 = [0, 0.004, -L], l = [-Wd, 0, 0.0], r = [Wd, 0, 0.0], c = [0, ridge, 0];
  s.tri(t0, l, c, WHITE, 0.35);
  s.tri(t0, c, r, WHITE, 0.35);
  s.tri(t1, c, l, WHITE, 0.35);
  s.tri(t1, r, c, WHITE, 0.35);
  return s.build();
}, { cast: false, receive: true, cover: 'static' });

def('cvSprinkle', () => {
  const s = new Soup();
  const L = 0.17, Wd = 0.045;
  s.tri([-L, 0.01, -Wd], [L, 0.01, -Wd], [L, 0.01, Wd], WHITE, 0.1);
  s.tri([-L, 0.01, -Wd], [L, 0.01, Wd], [-L, 0.01, Wd], WHITE, 0.1);
  return s.build();
}, { cast: false, receive: true, cover: 'static' });

// ------------------------------------------------------------------------------------------------ palettes
const lin = (hex) => {
  const c = new THREE.Color(hex);
  return [c.r, c.g, c.b];
};
const pal = (arr) => arr.map(lin);

const GREEN = pal([0x5fae45, 0x4f9d3c, 0x74b84a, 0x86bf50, 0x3f8a35]);
const FERN = pal([0x3f8a35, 0x2f7a3a, 0x4a9a3e, 0x57a043]);
const AMBER = pal([0xd9a93a, 0xc47f2e, 0xb89a3a, 0xe0b84a, 0x9aa03a]);
const LEAVES = pal([0xd9531e, 0xe8a317, 0xc2402a, 0xf2c230, 0x9a5a1e, 0xe07a1a]);
const FROST = pal([0xb9d4c8, 0xd6e6ea, 0x9cc0b8, 0xc8d8e6]);
const SNOWSTONE = pal([0x7a8396, 0x939bad, 0x6a7088, 0xa5adbc]);
const DESERT = pal([0xb9a05a, 0xa38a4a, 0x8a9a4e, 0xc7b068]);
const REDROCK = pal([0x9a4a2c, 0xb8603a, 0x8a5a44, 0xc9784a, 0x7a4a38, 0x5e3a30, 0xcfa070, 0x6e4a44, 0xa8866a]);
const BEACH = pal([0xb8c46a, 0x9fb85a, 0xc9c880, 0x8ab860]);
const JUNGLE = pal([0x2f9a4a, 0x3fae56, 0x1f8a46, 0x58c060]);
const SHELLS = pal([0xe8dcc0, 0xf2e8d0, 0xd8c8a8, 0xffd8d0, 0xd8e8f0]);
const CANDY = pal([0xff9ecb, 0x9be7ff, 0xb9f0a8, 0xffe58f, 0xd2a8ff, 0xffb98f, 0xffffff]);
const CANDYGRASS = pal([0xffb0d8, 0xa8f0d8, 0xb8d0ff, 0xfff0a8]);
const MOSS = pal([0x4a7a6a, 0x3a6a5a, 0x5a8a7a, 0x6a7ab0]);
const SPOOK = pal([0x8a7aff, 0x7af0e0, 0xff7ad0, 0xc8c8ff]);
const STONE = pal([0x6f716d, 0x8a8a84, 0x75706a, 0x9a9c96, 0x686a70]);
const MOSSSTONE = pal([0x3c4a40, 0x56665a, 0x4a5a50]);
const FLOWERS = pal([0xff6b6b, 0xffd24a, 0xffffff, 0xb78bff, 0xff9ad0, 0x6bc7ff]);
const ASTERS = pal([0xb78bff, 0xffffff, 0xffd24a, 0xff9ad0]);
const WEEDS = pal([0x6f8a4a, 0x7f9a52, 0x5f7a44]);

/**
 * One entry per kind of cover in a region.
 *  kind      geometry name          dens   instances per m² at full quality
 *  minD/ramp distance to the rails  maxD   where it starts, how far it takes to reach full density, where it ends
 *  size      [min, max] scale       mix    how much of the ground colour shows in the instance colour
 *  patch     [lo, hi] noise window that makes cover grow in clumps; floor keeps some density outside the clumps
 *  align     lie flat on the surface  green  only on ground that is green (city parks)
 */
const RECIPES = [
  // 0 Whispering Pines
  [
    { kind: 'cvTuft', dens: 1.35, minD: 3.3, ramp: 3.4, maxD: 100, size: [0.55, 1.0], pal: GREEN, mix: 0.22, patch: [-0.5, 0.2], floor: 0.55, maxSlope: 0.9 },
    { kind: 'cvTuftWide', dens: 0.17, minD: 4.5, ramp: 4, maxD: 100, size: [0.8, 1.35], pal: FERN, mix: 0.1, patch: [-0.2, 0.5], floor: 0.15, maxSlope: 0.9 },
    { kind: 'cvBloom', dens: 0.15, minD: 4.2, ramp: 4, maxD: 80, size: [0.8, 1.3], pal: FLOWERS, mix: 0, patch: [0.02, 0.5], floor: 0.02, maxSlope: 0.7 },
    { kind: 'cvPebble', dens: 0.17, minD: 3.2, ramp: 2.5, maxD: 70, size: [0.35, 0.95], pal: STONE, mix: 0.1, floor: 1, align: true, maxSlope: 1.4 },
  ],
  // 1 Amber Hollow
  [
    { kind: 'cvTuft', dens: 1.1, minD: 3.3, ramp: 3.4, maxD: 100, size: [0.5, 0.95], pal: AMBER, mix: 0.28, patch: [-0.5, 0.2], floor: 0.5, maxSlope: 0.9 },
    { kind: 'cvLeaf', dens: 1.8, minD: 3.4, ramp: 3, maxD: 70, size: [0.9, 1.6], pal: LEAVES, mix: 0, patch: [-0.3, 0.35], floor: 0.35, align: true, maxSlope: 1.2 },
    { kind: 'cvPebble', dens: 0.1, minD: 3.2, ramp: 2.5, maxD: 70, size: [0.35, 0.9], pal: STONE, mix: 0.12, floor: 1, align: true, maxSlope: 1.4 },
    { kind: 'cvBloom', dens: 0.05, minD: 3.2, ramp: 2.5, maxD: 70, size: [0.7, 1.1], pal: ASTERS, mix: 0, patch: [0.1, 0.5], floor: 0.02, maxSlope: 0.7 },
  ],
  // 2 Frostpeak
  [
    { kind: 'cvTuft', dens: 0.4, minD: 3.8, ramp: 4, maxD: 90, size: [0.35, 0.8], pal: FROST, mix: 0.3, patch: [-0.4, 0.3], floor: 0.3, maxSlope: 0.75 },
    { kind: 'cvPebble', dens: 0.32, minD: 4.4, ramp: 5, maxD: 80, size: [0.3, 1.0], pal: SNOWSTONE, mix: 0.05, floor: 1, align: true, maxSlope: 1.6 },
  ],
  // 3 Red Rock Canyon
  [
    { kind: 'cvTuft', dens: 0.42, minD: 3.8, ramp: 4, maxD: 90, size: [0.35, 0.9], pal: DESERT, mix: 0.25, patch: [-0.2, 0.5], floor: 0.2, maxSlope: 0.7 },
    { kind: 'cvPebble', dens: 0.8, minD: 4.2, ramp: 4, maxD: 90, size: [0.28, 1.0], pal: REDROCK, mix: 0.35, floor: 1, align: true, maxSlope: 1.6 },
  ],
  // 4 Sunset Cove
  [
    { kind: 'cvTuft', dens: 0.6, minD: 3.8, ramp: 4, maxD: 100, size: [0.5, 1.0], pal: BEACH, mix: 0.25, patch: [-0.4, 0.3], floor: 0.35, minAbove: 0.9, maxSlope: 0.8 },
    { kind: 'cvTuftWide', dens: 0.7, minD: 7, ramp: 8, maxD: 100, size: [0.7, 1.3], pal: JUNGLE, mix: 0.1, floor: 1, minAbove: 1.2, lat: [-1e9, -14], maxSlope: 0.9 },
    { kind: 'cvPebble', dens: 0.32, minD: 4.4, ramp: 4, maxD: 80, size: [0.25, 0.6], pal: SHELLS, mix: 0.15, floor: 1, align: true, minAbove: 0.12, maxSlope: 1.2 },
  ],
  // 5 Candy Dunes
  [
    { kind: 'cvSprinkle', dens: 1.0, minD: 3.4, ramp: 3, maxD: 70, size: [0.8, 1.4], pal: CANDY, mix: 0, floor: 1, align: true, maxSlope: 1.4 },
    { kind: 'cvTuft', dens: 0.6, minD: 4.8, ramp: 5, maxD: 90, size: [0.4, 0.9], pal: CANDYGRASS, mix: 0.1, patch: [-0.4, 0.3], floor: 0.3, maxSlope: 0.8 },
    { kind: 'cvPebble', dens: 0.2, minD: 3.4, ramp: 3, maxD: 70, size: [0.35, 0.9], pal: CANDY, mix: 0, floor: 1, align: true, maxSlope: 1.4 },
  ],
  // 6 Neon City: grass in parks, weeds along the verge, the odd stone
  [
    { kind: 'cvTuft', dens: 1.0, minD: 4.8, ramp: 5, maxD: 90, size: [0.4, 0.8], pal: GREEN, mix: 0.3, floor: 1, green: true, maxSlope: 0.6 },
    { kind: 'cvTuft', dens: 0.14, minD: 4.4, ramp: 2, maxD: 16, size: [0.3, 0.6], pal: WEEDS, mix: 0.2, floor: 1, maxSlope: 0.6 },
  ],
  // 7 Haunted Hollow
  [
    { kind: 'cvTuft', dens: 1.0, minD: 3.3, ramp: 3.4, maxD: 100, size: [0.5, 1.0], pal: MOSS, mix: 0.3, patch: [-0.5, 0.2], floor: 0.5, maxSlope: 0.9 },
    { kind: 'cvBloom', dens: 0.16, minD: 4.2, ramp: 4, maxD: 80, size: [0.7, 1.1], pal: SPOOK, mix: 0, patch: [0.0, 0.5], floor: 0.05, maxSlope: 0.7 },
    { kind: 'cvPebble', dens: 0.22, minD: 3.2, ramp: 2.5, maxD: 70, size: [0.35, 0.95], pal: MOSSSTONE, mix: 0.1, floor: 1, align: true, maxSlope: 1.4 },
  ],
];

// ------------------------------------------------------------------------------------------------ instance batches
class Batch {
  constructor() {
    this.n = 0;
    this.cap = 256;
    this.m = new Float32Array(this.cap * 16);
    this.c = new Float32Array(this.cap * 3);
  }

  grow() {
    this.cap *= 2;
    const m = new Float32Array(this.cap * 16); m.set(this.m); this.m = m;
    const c = new Float32Array(this.cap * 3); c.set(this.c); this.c = c;
  }

  /** Basis columns (right, up, forward) already scaled, then translation and colour. */
  push(rx, ry, rz, ux, uy, uz, fx, fy, fz, x, y, z, r, g, b) {
    if (this.n === this.cap) this.grow();
    const o = this.n * 16, k = this.n * 3;
    const m = this.m;
    m[o] = rx; m[o + 1] = ry; m[o + 2] = rz; m[o + 3] = 0;
    m[o + 4] = ux; m[o + 5] = uy; m[o + 6] = uz; m[o + 7] = 0;
    m[o + 8] = fx; m[o + 9] = fy; m[o + 10] = fz; m[o + 11] = 0;
    m[o + 12] = x; m[o + 13] = y; m[o + 14] = z; m[o + 15] = 1;
    this.c[k] = r; this.c[k + 1] = g; this.c[k + 2] = b;
    this.n++;
  }
}

// ------------------------------------------------------------------------------------------------ terrain lookups
const _s = { h: 0, nx: 0, ny: 1, nz: 0 };

/** Height and normal of the rendered terrain triangle under (x, z) in a chunk, matching the mesh's diagonals exactly. */
function surface(chunk, x, z) {
  const fx = (x - chunk.x0) / CELL, fz = (z - chunk.z0) / CELL;
  let i = Math.floor(fx), j = Math.floor(fz);
  i = i < 0 ? 0 : i > CELLS - 1 ? CELLS - 1 : i;
  j = j < 0 ? 0 : j > CELLS - 1 ? CELLS - 1 : j;
  const tx = fx - i, tz = fz - j;
  const H = chunk.heights, k = (j + 1) * E + (i + 1);
  const ha = H[k], hb = H[k + 1], hc = H[k + E], hd = H[k + E + 1];
  let h, dx, dz;
  if (((i + j) & 1) === 0) {
    if (tx + tz <= 1) { h = ha + (hb - ha) * tx + (hc - ha) * tz; dx = hb - ha; dz = hc - ha; }
    else { h = hd + (hc - hd) * (1 - tx) + (hb - hd) * (1 - tz); dx = hd - hc; dz = hd - hb; }
  } else if (tz >= tx) { h = ha + (hd - hc) * tx + (hc - ha) * tz; dx = hd - hc; dz = hc - ha; }
  else { h = ha + (hb - ha) * tx + (hd - hb) * tz; dx = hb - ha; dz = hd - hb; }
  const gx = dx / CELL, gz = dz / CELL;
  const il = 1 / Math.sqrt(gx * gx + 1 + gz * gz);
  _s.h = h; _s.nx = -gx * il; _s.ny = il; _s.nz = -gz * il;
  return _s;
}

const _col = [0, 0, 0];
/** Bilinear terrain vertex colour at (x, z). */
function groundColour(chunk, x, z) {
  const fx = (x - chunk.x0) / CELL, fz = (z - chunk.z0) / CELL;
  let i = Math.floor(fx), j = Math.floor(fz);
  i = i < 0 ? 0 : i > CELLS - 1 ? CELLS - 1 : i;
  j = j < 0 ? 0 : j > CELLS - 1 ? CELLS - 1 : j;
  const tx = fx - i, tz = fz - j;
  const C = chunk.colors, o = (j * W + i) * 3, o2 = o + W * 3;
  for (let q = 0; q < 3; q++) {
    const a = C[o + q] + (C[o + 3 + q] - C[o + q]) * tx;
    const b = C[o2 + q] + (C[o2 + 3 + q] - C[o2 + q]) * tx;
    _col[q] = a + (b - a) * tz;
  }
  return _col;
}

// ------------------------------------------------------------------------------------------------ building
/**
 * Build the cover for one chunk. Returns a Group of InstancedMeshes (possibly empty).
 * q.density scales how much there is (0..1).
 */
export function buildCover(chunk, field, q) {
  const group = new THREE.Group();
  group.name = 'cover';
  const track = field.track;
  const rng = mulberry32(((chunk.cx * 668265263) ^ (chunk.cz * 374761393) ^ 0x5bd1e995) >>> 0);
  const { EW, EX } = chunk;
  const batches = new Map();
  const blockers = chunk.blockers || [];
  const stations = chunk.nearStations || [];
  let riverY;
  for (const b of track.bridges) if (b.waterY !== undefined) riverY = b.waterY;

  // regions present in this chunk
  const present = new Float32Array(ZONE_COUNT);
  for (let k = 0; k < 9; k++) {
    const ix = clamp(((k % 3) * (CELLS / 2)) + 1, 1, E - 2), iz = clamp((((k / 3) | 0) * (CELLS / 2)) + 1, 1, E - 2);
    for (let z = 0; z < ZONE_COUNT; z++) present[z] = Math.max(present[z], EW[(iz * E + ix) * ZONE_COUNT + z]);
  }

  for (let zone = 0; zone < ZONE_COUNT; zone++) {
    if (present[zone] < 0.02) continue;
    for (const r of RECIPES[zone]) {
      const dens = r.dens * q.density;
      const sp = 1 / Math.sqrt(dens);
      const cells = Math.ceil(CHUNK / sp);
      const minAbove = r.minAbove ?? 0.3;
      const sizeLo = r.size[0], sizeSpan = r.size[1] - r.size[0];
      const nPal = r.pal.length;
      for (let gz = 0; gz < cells; gz++) {
        for (let gx = 0; gx < cells; gx++) {
          const x = chunk.x0 + (gx + rng()) * sp, z = chunk.z0 + (gz + rng()) * sp;
          if (x >= chunk.x0 + CHUNK || z >= chunk.z0 + CHUNK) continue;
          const ix = Math.round((x - chunk.x0) / CELL) + 1, iz = Math.round((z - chunk.z0) / CELL) + 1;
          const kk = iz * E + ix, o = kk * 10;
          const d = EX[o];
          if (d < r.minD || d > r.maxD) continue;
          if (rng() >= EW[kk * ZONE_COUNT + zone]) continue;
          let p = smoothstep(r.minD, r.minD + r.ramp, d);
          if (r.patch) p *= r.floor + (1 - r.floor) * smoothstep(r.patch[0], r.patch[1], noise2(x * 0.045 + zone * 17, z * 0.045 - zone * 5));
          if (rng() >= p) continue;
          if (EX[o + 5] > 0.5 || EX[o + 9] > 0.2) continue; // bridge, tunnel
          if (r.lat && (EX[o + 3] < r.lat[0] || EX[o + 3] > r.lat[1])) continue;
          if (d < 26 && stations.length) {
            let near = false;
            for (const st of stations) if (Math.abs(track.delta(EX[o + 1], st.sc)) < st.len / 2 + 7) { near = true; break; }
            if (near) continue;
          }
          let blocked = false;
          for (let bi = 0; bi < blockers.length; bi++) {
            const b = blockers[bi], dx = x - b.x, dz = z - b.z;
            if (dx * dx + dz * dz < (b.r + 0.6) * (b.r + 0.6)) { blocked = true; break; }
          }
          if (blocked) continue;

          const sf = surface(chunk, x, z);
          const water = EX[o + 8] > 0.03 && riverY !== undefined ? riverY : SEA_Y;
          if (sf.h - water < minAbove) continue;
          const slope = Math.sqrt(1 - sf.ny * sf.ny) / sf.ny;
          if (slope > r.maxSlope) continue;
          const gc = groundColour(chunk, x, z);
          if (r.green && !(gc[1] > gc[0] * 1.12 && gc[1] > gc[2] * 1.4)) continue;

          // colour: the palette, nudged towards the ground it stands on, with some brightness variation
          const pc = r.pal[(rng() * nPal) | 0];
          const v = 0.85 + 0.3 * rng();
          const m = r.mix;
          const cr = (pc[0] + (gc[0] * 1.6 - pc[0]) * m) * v, cg = (pc[1] + (gc[1] * 1.6 - pc[1]) * m) * v, cb = (pc[2] + (gc[2] * 1.6 - pc[2]) * m) * v;

          const s = sizeLo + sizeSpan * rng();
          const sy = r.align ? s * (0.8 + 0.4 * rng()) : s * (0.8 + 0.5 * rng());
          const yaw = rng() * TAU;
          const cy = Math.cos(yaw), sn = Math.sin(yaw);
          const y = sf.h - (r.align ? 0.015 : 0.05);
          const key = r.kind + ((x - chunk.x0 > HALF ? 1 : 0) | (z - chunk.z0 > HALF ? 2 : 0));
          let bt = batches.get(key);
          if (!bt) batches.set(key, (bt = new Batch()));
          if (r.align) {
            // up = the surface normal, right = perpendicular to it along the yaw, forward completes the frame
            const nx = sf.nx, ny = sf.ny, nz = sf.nz;
            const ax = ny * cy, ay = nz * sn - nx * cy, az = -ny * sn; // cross(up, (sin yaw, 0, cos yaw))
            const al = 1 / Math.hypot(ax, ay, az);
            const Rx = ax * al, Ry = ay * al, Rz = az * al;
            const Fx = Ry * nz - Rz * ny, Fy = Rz * nx - Rx * nz, Fz = Rx * ny - Ry * nx; // cross(right, up)
            bt.push(Rx * s, Ry * s, Rz * s, nx * sy, ny * sy, nz * sy, Fx * s, Fy * s, Fz * s, x, y, z, cr, cg, cb);
          } else {
            bt.push(cy * s, 0, -sn * s, 0, sy, 0, sn * s, 0, cy * s, x, y, z, cr, cg, cb);
          }
        }
      }
    }
  }

  // meshes: instances are shuffled so that thinning by count stays spatially even
  for (const [key, bt] of batches) {
    if (!bt.n) continue;
    const kind = key.slice(0, -1), quad = +key.slice(-1);
    const n = bt.n;
    const perm = new Uint32Array(n);
    for (let i = 0; i < n; i++) perm[i] = i;
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const t = perm[i]; perm[i] = perm[j]; perm[j] = t;
    }
    const mesh = new THREE.InstancedMesh(getGeo(kind), INFO[kind].cover === 'grass' ? coverGrassMaterial : coverStaticMaterial, n);
    const ma = mesh.instanceMatrix.array, ca = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const src = perm[i];
      ma.set(bt.m.subarray(src * 16, src * 16 + 16), i * 16);
      ca[i * 3] = bt.c[src * 3]; ca[i * 3 + 1] = bt.c[src * 3 + 1]; ca[i * 3 + 2] = bt.c[src * 3 + 2];
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor = new THREE.InstancedBufferAttribute(ca, 3);
    mesh.castShadow = false;
    mesh.receiveShadow = true;
    mesh.matrixAutoUpdate = false;
    mesh.computeBoundingSphere();
    mesh.userData.total = n;
    const qx = chunk.x0 + (quad & 1 ? HALF : 0), qz = chunk.z0 + (quad & 2 ? HALF : 0);
    mesh.userData.box = [qx, qz, qx + HALF, qz + HALF];
    mesh.name = kind;
    group.add(mesh);
  }
  return group;
}

/** Hide or thin cover pieces that are far from the camera. range = distance at which everything has faded out. */
export function applyCoverLOD(group, camX, camZ, range) {
  for (const m of group.children) {
    const b = m.userData.box;
    const dx = Math.max(b[0] - camX, 0, camX - b[2]), dz = Math.max(b[1] - camZ, 0, camZ - b[3]);
    const dist = Math.sqrt(dx * dx + dz * dz);
    const f = 1 - smoothstep(range * 0.28, range, dist);
    m.count = dist >= range ? 0 : Math.max(1, Math.floor(m.userData.total * (0.12 + 0.88 * f)));
    m.visible = m.count > 0;
  }
}
