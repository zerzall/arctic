// Helpers shared by the per-region placement rules.
import { SEA_Y } from './config.js';
import { CHUNK } from './terrain.js';
import { makeFrame } from './track.js';

export const pick = (arr, r) => arr[Math.min(arr.length - 1, Math.floor(r * arr.length))];

export function waterOf(c) {
  return c.river > 0.03 && c.riverY !== undefined ? c.riverY : SEA_Y;
}

const _fr = makeFrame();

/** Yaw that turns a prop's local +z towards the nearest point of the line. */
export function yawToLine(c) {
  c.track.frameAt(c.s, _fr);
  return Math.atan2(_fr.pos.x - c.x, _fr.pos.z - c.z);
}

/**
 * Random clear spot in a chunk. Distance to the line in [minD, maxD], slope below maxSlope, and
 * the ground between minAbove and maxAbove metres over the water level.
 */
export function spot(c, chunk, tries, minD, maxD, maxSlope, minAbove = 1.2, maxAbove = 1e9) {
  for (let t = 0; t < tries; t++) {
    const x = chunk.x0 + 12 + c.r() * (CHUNK - 24), z = chunk.z0 + 12 + c.r() * (CHUNK - 24);
    c.at(x, z);
    const above = c.h - waterOf(c);
    if (c.d < minD || c.d > maxD || c.slope > maxSlope || c.bridge > 0.05 || c.tunnel > 0.05 || above < minAbove || above > maxAbove) continue;
    if (c.coll.blocked(x, z, 4)) continue;
    return true;
  }
  return false;
}

export const inChunk = (chunk, x, z) => x >= chunk.x0 && x < chunk.x0 + CHUNK && z >= chunk.z0 && z < chunk.z0 + CHUNK;

/**
 * Point `lat` metres to the right of the line at loop fraction u.
 * out: { x, z, y (rail height), along (yaw of the tangent), face (yaw looking at the line) }
 */
export function atLine(track, u, lat, out = {}) {
  track.frameAt(u * track.L, _fr);
  out.x = _fr.pos.x + _fr.right.x * lat;
  out.z = _fr.pos.z + _fr.right.z * lat;
  out.y = _fr.pos.y;
  out.along = Math.atan2(_fr.tan.x, _fr.tan.z);
  const side = lat >= 0 ? -1 : 1;
  out.face = Math.atan2(_fr.right.x * side, _fr.right.z * side);
  out.rx = _fr.right.x; out.rz = _fr.right.z;
  return out;
}

const _lm = {};
const _gp = { h: 0, slope: 0 };
/** Terrain height and slope at any world position, independent of the chunk being built. */
export function groundAt(c, x, z, out = _gp) {
  const f = c.field, e = 2.5;
  out.h = f.height(x, z);
  out.slope = Math.hypot(f.height(x + e, z) - f.height(x - e, z), f.height(x, z + e) - f.height(x, z - e)) / (2 * e);
  return out;
}

/**
 * Run fn(c, info) only for the chunk that contains the landmark position.
 * With opts.maxSlope the lateral offset is pulled in towards the line until the ground is gentle enough;
 * every chunk reaches the same decision because it is computed from the terrain function, not the chunk grid.
 */
export function landmark(c, chunk, u, lat, fn, opts = null) {
  let p = atLine(c.track, u, lat, _lm);
  if (opts && opts.maxSlope !== undefined) {
    let ok = false;
    const minLat = opts.minLat ?? 0;
    for (const k of [1, 0.88, 0.76, 0.66, 0.58, 0.5]) {
      if (Math.abs(lat * k) < minLat) break;
      p = atLine(c.track, u, lat * k, _lm);
      const g = groundAt(c, p.x, p.z);
      if (g.slope <= opts.maxSlope && Math.abs(g.h - p.y) <= (opts.maxDy ?? 6)) { ok = true; break; }
    }
    if (!ok) return false;
  }
  if (!inChunk(chunk, p.x, p.z)) return false;
  c.at(p.x, p.z);
  // lowest ground under a footprint of radius opts.base, so buildings sit on the downhill side
  p.base = c.h;
  if (opts && opts.base) {
    const r = opts.base;
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) p.base = Math.min(p.base, c.field.height(p.x + dx * r, p.z + dz * r));
  }
  fn(c, p);
  return true;
}

/** Add a lit prop and its glowing twin with the same transform. */
export function addBoth(c, lit, glow, x, y, z, s, yaw, color = null) {
  c.add(lit, x, y, z, s, yaw, color);
  c.add(glow, x, y, z, s, yaw, color);
}
