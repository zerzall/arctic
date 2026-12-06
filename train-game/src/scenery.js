// Fills terrain chunks with props. Placement rules are written per region; the chunk's cached
// terrain grid supplies height, distance to the line and region weights without recomputation.
import * as THREE from 'three';
import { ZONE_COUNT, SEA_Y } from './config.js';
import { CHUNK, CELLS, CELL, sampleGrid } from './terrain.js';
import { getGeo, INFO, propMaterial, propGlowMaterial, foliageMaterial } from './props.js';
import './props2.js';
import './props3.js';
import './props4.js';
import { mulberry32, hash2, smoothstep, clamp, lerp, noise2, fbm2, TAU } from './util.js';
import { ZONE_RULES } from './rules.js';

// vegetation that moves in the wind (everything else keeps the rigid prop material)
const SWAY = /^(pine|snowPine|oak|birch|bush|fern|grass|flower|palm|umbrellaTree|bananaPlant|willow|cottonTree|gumdropTree|candyFlower|lollipop|yucca)/;
for (const n of Object.keys(INFO)) if (SWAY.test(n)) INFO[n].sway = true;

const E = CELLS + 3;

// shuffled visiting order shared by all chunks (so thinning by count stays spatially uniform)
function shuffled(n, seed) {
  const a = Array.from({ length: n }, (_, i) => i);
  const r = mulberry32(seed);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const BIG_N = 28;
const SMALL_N = 40;
const BIG_ORDER = shuffled(BIG_N * BIG_N, 11);
const SMALL_ORDER = shuffled(SMALL_N * SMALL_N, 23);

const _pos = new THREE.Vector3();
const _scl = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _m = new THREE.Matrix4();
const _col = new THREE.Color();
const WHITE = new THREE.Color(1, 1, 1);

class Collector {
  constructor() {
    this.items = new Map();
    this.blockers = [];
  }

  /** Add an instance. color: hex | THREE.Color | null. */
  add(name, x, y, z, s = 1, yaw = 0, color = null, sy = s, tiltX = 0, tiltZ = 0, sz = s) {
    let it = this.items.get(name);
    if (!it) this.items.set(name, (it = { mats: [], cols: [], n: 0 }));
    _pos.set(x, y, z);
    _e.set(tiltX, yaw, tiltZ, 'YXZ');
    _q.setFromEuler(_e);
    _scl.set(s, sy, sz);
    _m.compose(_pos, _q, _scl);
    const e = _m.elements;
    for (let i = 0; i < 16; i++) it.mats.push(e[i]);
    if (color == null) it.cols.push(1, 1, 1);
    else {
      _col.set(color);
      it.cols.push(_col.r, _col.g, _col.b);
    }
    it.n++;
  }

  blocked(x, z, pad = 0) {
    for (const b of this.blockers) {
      const dx = x - b.x, dz = z - b.z;
      if (dx * dx + dz * dz < (b.r + pad) * (b.r + pad)) return true;
    }
    return false;
  }
}

/** Per-candidate context handed to region rules. */
function makeCtx(chunk, field, coll, rng, quality) {
  const track = field.track;
  return {
    chunk, field, track, coll, r: rng, q: quality,
    station: 0, x: 0, z: 0, h: 0, d: 0, s: 0, ty: 0, lat: 0, flat: 0, bridge: 0, tunnel: 0, dome: 0, domeId: 0, river: 0, slope: 0,
    w: new Float32Array(ZONE_COUNT),
    waterY: SEA_Y,
    riverY: undefined,
    add(name, x, y, z, s, yaw, color, sy, tx, tz, sz) { coll.add(name, x, y, z, s, yaw, color, sy, tx, tz, sz); },
    at(x, z) { fillCtx(this, chunk, x, z); },
  };
}

function fillCtx(c, chunk, x, z) {
  const k0 = Math.round((z - chunk.z0) / CELL) + 1, k1 = Math.round((x - chunk.x0) / CELL) + 1;
  const iz = clamp(k0, 1, E - 2), ix = clamp(k1, 1, E - 2);
  const k = iz * E + ix;
  const H = chunk.heights, X = chunk.EX, Wt = chunk.EW;
  c.x = x; c.z = z;
  c.h = sampleGrid(chunk, x, z);
  c.slope = Math.hypot(H[k + 1] - H[k - 1], H[k + E] - H[k - E]) / (2 * CELL);
  const o = k * 10;
  c.d = X[o]; c.s = X[o + 1]; c.ty = X[o + 2]; c.lat = X[o + 3]; c.flat = X[o + 4]; c.bridge = X[o + 5];
  c.dome = X[o + 6]; c.domeId = X[o + 7]; c.river = X[o + 8]; c.tunnel = X[o + 9];
  for (let i = 0; i < ZONE_COUNT; i++) c.w[i] = Wt[k * ZONE_COUNT + i];
  c.station = 0;
  const ns = chunk.nearStations;
  if (ns && ns.length && c.d < 24) {
    for (const st of ns) {
      if (Math.abs(c.track.delta(c.s, st.sc)) < st.len / 2 + 6) { c.station = 1; break; }
    }
  }
}

function pickZone(c) {
  let r = c.r();
  for (let i = 0; i < ZONE_COUNT; i++) {
    r -= c.w[i];
    if (r <= 0) return i;
  }
  return ZONE_COUNT - 1;
}

/**
 * Create the prop meshes for one chunk. Returns a Group (possibly empty).
 * quality: { density: 0..1 }
 */
export function buildProps(chunk, field, quality) {
  const group = new THREE.Group();
  group.name = 'props';
  const rng = mulberry32(((chunk.cx * 73856093) ^ (chunk.cz * 19349663)) >>> 0);
  const coll = new Collector();
  const c = makeCtx(chunk, field, coll, rng, quality);
  const track = field.track;

  // water level for the chunk (rivers) so trees stay out of streams
  for (const b of track.bridges) if (b.waterY !== undefined) c.riverY = b.waterY;

  chunk.nearStations = track.stations.filter((st) => {
    const i = Math.round(track.wrap(st.sc) / track.ds) % track.n;
    return Math.hypot(track.px[i] - (chunk.x0 + CHUNK / 2), track.pz[i] - (chunk.z0 + CHUNK / 2)) < 160;
  });

  // distance of the chunk to the line decides whether small stuff is worth building
  const cxm = chunk.x0 + CHUNK / 2, czm = chunk.z0 + CHUNK / 2;
  let nearest = 1e9;
  {
    const mid = (CELLS / 2 + 1) * E + (CELLS / 2 + 1);
    nearest = chunk.EX[mid * 10];
  }

  // specials (buildings, landmarks) first so trees can avoid them
  for (let zi = 0; zi < ZONE_COUNT; zi++) {
    let any = false;
    for (let k = 0; k < 5; k++) {
      const kx = chunk.x0 + (k === 4 ? 0.5 : (k & 1)) * CHUNK, kz = chunk.z0 + (k === 4 ? 0.5 : (k >> 1)) * CHUNK;
      const ix = clamp(Math.round((kx - chunk.x0) / CELL) + 1, 1, E - 2), iz = clamp(Math.round((kz - chunk.z0) / CELL) + 1, 1, E - 2);
      if (chunk.EW[(iz * E + ix) * ZONE_COUNT + zi] > 0.02) { any = true; break; }
    }
    if (any && ZONE_RULES[zi] && ZONE_RULES[zi].special) {
      fillCtx(c, chunk, cxm, czm);
      ZONE_RULES[zi].special(c, chunk, zi);
    }
  }

  const cell = CHUNK / BIG_N;
  const dens = quality.density;
  for (let n = 0; n < BIG_ORDER.length; n++) {
    const idx = BIG_ORDER[n];
    const i = idx % BIG_N, j = (idx / BIG_N) | 0;
    const x = chunk.x0 + (i + 0.12 + rng() * 0.76) * cell;
    const z = chunk.z0 + (j + 0.12 + rng() * 0.76) * cell;
    fillCtx(c, chunk, x, z);
    if ((c.bridge > 0.5 && c.d < 30) || c.station) continue;
    const zi = pickZone(c);
    const rule = ZONE_RULES[zi];
    if (rule && rule.big) rule.big(c, dens);
  }

  if (nearest < 150) {
    const cell2 = CHUNK / SMALL_N;
    for (let n = 0; n < SMALL_ORDER.length; n++) {
      const idx = SMALL_ORDER[n];
      const i = idx % SMALL_N, j = (idx / SMALL_N) | 0;
      const x = chunk.x0 + (i + 0.1 + rng() * 0.8) * cell2;
      const z = chunk.z0 + (j + 0.1 + rng() * 0.8) * cell2;
      fillCtx(c, chunk, x, z);
      if (c.d > 85 || c.station) continue;
      const zi = pickZone(c);
      const rule = ZONE_RULES[zi];
      if (rule && rule.small) rule.small(c, dens);
    }
  }

  chunk.blockers = coll.blockers;

  // turn collected instances into instanced meshes
  for (const [name, it] of coll.items) {
    if (!it.n) continue;
    const info = INFO[name];
    const mesh = new THREE.InstancedMesh(getGeo(name), info.mat || (info.glow ? propGlowMaterial : info.sway ? foliageMaterial : propMaterial), it.n);
    mesh.instanceMatrix.array.set(it.mats);
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(it.cols), 3);
    mesh.castShadow = info.cast;
    mesh.receiveShadow = info.receive;
    mesh.matrixAutoUpdate = false;
    mesh.computeBoundingSphere();
    mesh.userData.total = it.n;
    mesh.userData.small = !!info.small;
    mesh.userData.keep = !!info.keep;
    mesh.name = name;
    group.add(mesh);
  }
  return group;
}

/** Thin out instanced props with distance (random order makes this spatially uniform). */
export function applyLOD(group, dist, quality) {
  for (const m of group.children) {
    const total = m.userData.total;
    if (!total) continue;
    if (m.userData.keep) { m.visible = true; continue; }
    let f;
    if (m.userData.small) f = 1 - smoothstep(35, 105, dist);
    else f = 1 - 0.78 * smoothstep(110, 400, dist);
    m.count = Math.floor(total * f);
    m.visible = m.count > 0;
  }
}
