// Per-region placement rules. `big` runs on a jittered grid of ~3.4 m cells over the whole chunk;
// `small` runs on a finer grid but only near the line. `special` places buildings and landmarks first.
import { SEA_Y } from './config.js';
import { CHUNK } from './terrain.js';
import { smoothstep, noise2, fbm2, hash2, clamp, lerp, TAU } from './util.js';
import { pick, waterOf, yawToLine, spot } from './rulehelp.js';
import { Z2, Z3, Z4, Z5, Z6, Z7 } from './rules2.js';

const GREENS = [0x4f9d3c, 0x5fae45, 0x3f8a35, 0x74b84a, 0x46933f];
const AUTUMN = [0xd9531e, 0xe8a317, 0xc2402a, 0xf2c230, 0x9a5a1e, 0xe07a1a];
const GRASS_G = [0x6fb04a, 0x5c9e40, 0x86b84e, 0x4f9038];
const GRASS_A = [0xd9a93a, 0xc47f2e, 0xb89a3a, 0xe0b84a];
const FLOWERS = [0xff6b6b, 0xffd24a, 0xffffff, 0xb78bff, 0xff9ad0, 0x6bc7ff];

// ------------------------------------------------------------------ 0: Whispering Pines
const Z0 = {
  special(c, chunk) {
    if (c.w[0] < 0.2) return;
    if (hash2(chunk.cx * 3 + 1, chunk.cz * 7 + 2) < 0.16 && spot(c, chunk, 14, 26, 80, 0.13)) {
      const yaw = yawToLine(c);
      c.add('cabin', c.x, c.h - 0.1, c.z, 1, yaw);
      c.add('cabinWin', c.x, c.h - 0.1, c.z, 1, yaw);
      c.coll.blockers.push({ x: c.x, z: c.z, r: 7.5 });
      c.add('log', c.x + Math.sin(yaw + 1.4) * 5, c.h, c.z + Math.cos(yaw + 1.4) * 5, 1, yaw + 0.3);
      c.add('stump', c.x - Math.cos(yaw) * 4.3, c.h, c.z + Math.sin(yaw) * 4.3, 1, 0);
    }
  },
  big(c, dens) {
    if (c.d < 7.2 || c.bridge > 0.3 || c.tunnel > 0.2 || c.slope > 0.95) return;
    if (c.h < waterOf(c) + 0.6) return;
    const grove = smoothstep(-0.4, 0.3, noise2(c.x * 0.009 + 4, c.z * 0.009));
    const edge = smoothstep(7.2, 22, c.d);
    const p = 0.7 * (0.3 + 0.7 * grove) * (0.25 + 0.75 * edge) * dens;
    if (c.r() > p) return;
    if (c.coll.blocked(c.x, c.z, 1.5)) return;
    const k = c.r();
    const sc = (0.8 + c.r() * 0.75) * (1 + 0.2 * smoothstep(12, 70, c.d));
    const y = c.h - 0.2;
    if (k < 0.58) c.add('pine' + Math.floor(c.r() * 3), c.x, y, c.z, sc, c.r() * TAU, null, sc * (0.9 + c.r() * 0.3));
    else if (k < 0.76) c.add('oak' + (c.r() < 0.5 ? 0 : 1), c.x, y, c.z, sc * 0.9, c.r() * TAU, pick(GREENS, c.r()));
    else if (k < 0.92) c.add('birch', c.x, y, c.z, sc * 0.9, c.r() * TAU, pick([0x9bc24a, 0xb5cc55, 0x86b548], c.r()));
    else if (k < 0.96) c.add('log', c.x, c.h, c.z, 0.8 + c.r() * 0.5, c.r() * TAU);
    else c.add('rock' + Math.floor(c.r() * 3), c.x, c.h - 0.2, c.z, 0.8 + c.r() * 1.6, c.r() * TAU);
  },
  small(c, dens) {
    if (c.d < 5.0 || c.bridge > 0.5 || c.tunnel > 0.2 || c.h < waterOf(c) + 0.3) return;
    const near = smoothstep(5.2, 8.5, c.d);
    const y = c.h - 0.03;
    if (c.r() < 0.8 * near * dens) c.add('grass', c.x, y, c.z, 0.75 + c.r() * 0.9, c.r() * TAU, pick(GRASS_G, c.r()));
    const meadow = noise2(c.x * 0.013 + 2, c.z * 0.013 - 7);
    if (meadow > 0.12 && c.r() < 0.2 * near) c.add('flower', c.x, y, c.z, 0.9 + c.r() * 0.8, c.r() * TAU, pick(FLOWERS, c.r()));
    const k = c.r();
    if (k < 0.05 * near) c.add('bush', c.x, y, c.z, 0.8 + c.r(), c.r() * TAU, pick(GREENS, c.r()));
    else if (k < 0.1 * near) c.add('fern', c.x, y, c.z, 0.9 + c.r() * 0.7, c.r() * TAU, pick([0x4a9a3e, 0x5aaa44, 0x3a8a36], c.r()));
    else if (k < 0.118 * near) c.add('rock' + Math.floor(c.r() * 3), c.x, y - 0.1, c.z, 0.35 + c.r() * 0.6, c.r() * TAU);
    else if (k < 0.127 * near) c.add('mushroom', c.x, y, c.z, 0.8 + c.r(), c.r() * TAU, pick([0xd7392e, 0xe8883a, 0xf2d35b], c.r()));
  },
};

// ------------------------------------------------------------------ 1: Amber Hollow
const Z1 = {
  special(c, chunk) {
    if (c.w[1] < 0.3) return;
    const h = hash2(chunk.cx * 5 + 3, chunk.cz * 3 + 9);
    if (h < 0.1 && spot(c, chunk, 14, 30, 90, 0.1)) {
      const yaw = yawToLine(c);
      c.add('barn', c.x, c.h - 0.1, c.z, 1, yaw, 0xb8352a);
      c.coll.blockers.push({ x: c.x, z: c.z, r: 9 });
      for (let i = 0; i < 3; i++) c.add('haystack', c.x + 9 + i * 3.4, c.h, c.z + 3 - i, 0.9 + c.r() * 0.3, c.r() * TAU);
    } else if (h > 0.9 && spot(c, chunk, 14, 24, 80, 0.12)) {
      const yaw = yawToLine(c);
      c.add('cabin', c.x, c.h - 0.1, c.z, 1, yaw, 0xa8432a);
      c.add('cabinWin', c.x, c.h - 0.1, c.z, 1, yaw);
      c.coll.blockers.push({ x: c.x, z: c.z, r: 7.5 });
      for (let i = 0; i < 6; i++) c.add('pumpkin', c.x + (c.r() - 0.5) * 8, c.h, c.z + 3 + c.r() * 3, 0.9 + c.r() * 0.7, c.r() * TAU, pick([0xf08a1c, 0xe9731a, 0xf5a22e], c.r()));
    }
  },
  big(c, dens) {
    if (c.d < 7.2 || c.bridge > 0.3 || c.tunnel > 0.2 || c.slope > 0.95) return;
    if (c.h < waterOf(c) + 0.6) return;
    const grove = smoothstep(-0.5, 0.25, noise2(c.x * 0.008 + 40, c.z * 0.008));
    const edge = smoothstep(7.2, 20, c.d);
    const p = 0.64 * (0.3 + 0.7 * grove) * (0.25 + 0.75 * edge) * dens;
    if (c.r() > p) return;
    if (c.coll.blocked(c.x, c.z, 1.5)) return;
    const k = c.r();
    const sc = (0.85 + c.r() * 0.75) * (1 + 0.2 * smoothstep(12, 70, c.d));
    const y = c.h - 0.2;
    if (k < 0.66) c.add('oak' + (c.r() < 0.5 ? 0 : 1), c.x, y, c.z, sc, c.r() * TAU, pick(AUTUMN, c.r()));
    else if (k < 0.8) c.add('birch', c.x, y, c.z, sc * 0.9, c.r() * TAU, pick([0xf0c030, 0xe8a317, 0xd9902a], c.r()));
    else if (k < 0.9) c.add('pine' + Math.floor(c.r() * 3), c.x, y, c.z, sc, c.r() * TAU);
    else if (k < 0.95) c.add('log', c.x, c.h, c.z, 0.8 + c.r() * 0.5, c.r() * TAU);
    else c.add('rock' + Math.floor(c.r() * 3), c.x, c.h - 0.2, c.z, 0.8 + c.r() * 1.6, c.r() * TAU);
  },
  small(c, dens) {
    if (c.d < 5.0 || c.bridge > 0.5 || c.tunnel > 0.2 || c.h < waterOf(c) + 0.3) return;
    const near = smoothstep(5.2, 8.5, c.d);
    const y = c.h - 0.03;
    if (c.r() < 0.7 * near * dens) c.add('grass', c.x, y, c.z, 0.75 + c.r() * 0.9, c.r() * TAU, pick(GRASS_A, c.r()));
    const k = c.r();
    if (k < 0.12 * near) c.add('leafPile', c.x, y, c.z, 0.8 + c.r() * 1.2, c.r() * TAU, pick(AUTUMN, c.r()));
    else if (k < 0.15 * near) c.add('bush', c.x, y, c.z, 0.8 + c.r(), c.r() * TAU, pick([0xc9602a, 0xd8962a, 0x8a9a3a], c.r()));
    else if (k < 0.165 * near) c.add('mushroom', c.x, y, c.z, 0.9 + c.r() * 1.1, c.r() * TAU, pick([0xd7392e, 0xe8883a], c.r()));
    else if (k < 0.18 * near) c.add('rock' + Math.floor(c.r() * 3), c.x, y - 0.1, c.z, 0.35 + c.r() * 0.6, c.r() * TAU);
    else if (k < 0.2 * near && noise2(c.x * 0.02, c.z * 0.02) > 0.2) c.add('pumpkin', c.x, y, c.z, 0.7 + c.r() * 0.7, c.r() * TAU, pick([0xf08a1c, 0xe9731a], c.r()));
  },
};

export const ZONE_RULES = [Z0, Z1, Z2, Z3, Z4, Z5, Z6, Z7];
