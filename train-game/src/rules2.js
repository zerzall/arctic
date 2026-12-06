// Placement rules for regions 2..7 (Frostpeak, Red Rock Canyon, Sunset Cove, Candy Meadows, Neon Metropolis, Hollow Hallow).
import { SEA_Y } from './config.js';
import { CHUNK } from './terrain.js';
import { smoothstep, noise2, fbm2, hash2, clamp, TAU } from './util.js';
import { pick, yawToLine, spot, inChunk, atLine, landmark, addBoth } from './rulehelp.js';

const PI = Math.PI;

// ------------------------------------------------------------------ 2: Frostpeak
const Z2 = {
  special(c, chunk) {
    if (c.w[2] < 0.25) return;
    const h = hash2(chunk.cx * 7 + 11, chunk.cz * 5 + 3);
    if (h < 0.13 && spot(c, chunk, 14, 24, 85, 0.12)) {
      const yaw = yawToLine(c);
      const s = 1 + c.r() * 0.3;
      addBoth(c, 'iglu', 'igluGlow', c.x, c.h - 0.25, c.z, s, yaw);
      c.coll.blockers.push({ x: c.x, z: c.z, r: 5.5 });
      c.add('snowman', c.x + Math.cos(yaw) * 6, c.h, c.z - Math.sin(yaw) * 6, 1 + c.r() * 0.2, yaw + 0.3);
      if (c.r() < 0.6) {
        const ox = c.x - Math.cos(yaw) * 7.5, oz = c.z + Math.sin(yaw) * 7.5;
        c.at(ox, oz);
        if (c.slope < 0.3) { addBoth(c, 'iglu', 'igluGlow', ox, c.h - 0.25, oz, 0.8, yaw + 0.4); c.coll.blockers.push({ x: ox, z: oz, r: 4.5 }); }
      }
    } else if (h > 0.86 && spot(c, chunk, 14, 30, 120, 0.2)) {
      c.add('iceSpire', c.x, c.h - 0.6, c.z, 0.7 + c.r() * 0.7, c.r() * TAU);
      c.coll.blockers.push({ x: c.x, z: c.z, r: 5 });
      for (let i = 0; i < 4; i++) {
        const a = c.r() * TAU, d = 3 + c.r() * 4;
        c.add('iceCrystal', c.x + Math.cos(a) * d, c.h - 0.2, c.z + Math.sin(a) * d, 0.7 + c.r() * 0.9, c.r() * TAU);
        c.add('iceGlow', c.x + Math.cos(a) * d, c.h - 0.2, c.z + Math.sin(a) * d, 1.2, c.r() * TAU);
      }
    }
    // a little village by the station
    const G = { maxSlope: 0.8, maxDy: 9, base: 3.2, minLat: 12 };
    landmark(c, chunk, 0.2765, -25, (cc, p) => {
      addBoth(cc, 'iglu', 'igluGlow', p.x, p.base - 0.3, p.z, 1.5, p.face);
      cc.coll.blockers.push({ x: p.x, z: p.z, r: 6 });
    }, G);
    landmark(c, chunk, 0.2745, -24, (cc, p) => {
      addBoth(cc, 'iglu', 'igluGlow', p.x, p.base - 0.3, p.z, 1.3, p.face);
      cc.coll.blockers.push({ x: p.x, z: p.z, r: 5.5 });
    }, G);
    landmark(c, chunk, 0.2785, 26, (cc, p) => {
      addBoth(cc, 'iglu', 'igluGlow', p.x, p.base - 0.3, p.z, 1.25, p.face);
      cc.coll.blockers.push({ x: p.x, z: p.z, r: 5 });
    }, G);
    landmark(c, chunk, 0.2755, 22, (cc, p) => {
      cc.add('snowman', p.x, cc.h, p.z, 1.3, p.face);
      cc.add('penguin', p.x + 2, cc.h, p.z + 1, 1, p.face + 2);
    }, G);
    landmark(c, chunk, 0.292, 50, (cc, p) => {
      cc.add('iceSpire', p.x, cc.h - 0.8, p.z, 1.6, 0.4);
      cc.coll.blockers.push({ x: p.x, z: p.z, r: 8 });
    }, { maxSlope: 0.5, maxDy: 40 });
  },
  big(c, dens) {
    if (c.d < 7.2 || c.bridge > 0.3 || c.tunnel > 0.2 || c.slope > 0.9) return;
    const grove = smoothstep(-0.3, 0.35, noise2(c.x * 0.008 + 90, c.z * 0.008 + 5));
    const edge = smoothstep(7.2, 24, c.d);
    const alt = smoothstep(45, 140, c.h - c.ty);
    const p = 0.52 * (0.2 + 0.8 * grove) * (0.25 + 0.75 * edge) * (1 - 0.85 * alt) * dens;
    if (c.r() > p) return;
    if (c.coll.blocked(c.x, c.z, 1.5)) return;
    const k = c.r();
    const sc = 0.85 + c.r() * 0.8;
    const y = c.h - 0.2;
    if (k < 0.74) c.add('snowPine' + Math.floor(c.r() * 3), c.x, y, c.z, sc, c.r() * TAU, null, sc * (0.9 + c.r() * 0.3));
    else if (k < 0.82) c.add('iceCrystal', c.x, c.h - 0.1, c.z, 0.8 + c.r() * 1.1, c.r() * TAU);
    else if (k < 0.97) c.add('rockSnow', c.x, c.h - 0.2, c.z, 0.9 + c.r() * 1.8, c.r() * TAU);
    else c.add('iceSpire', c.x, c.h - 0.6, c.z, 0.6 + c.r() * 0.6, c.r() * TAU);
  },
  small(c, dens) {
    if (c.d < 5.0 || c.bridge > 0.5 || c.tunnel > 0.2) return;
    const near = smoothstep(5.2, 8.5, c.d);
    const y = c.h - 0.03;
    const r = c.r();
    let a = 0.15 * near * dens;
    if (r < a) c.add('snowDrift', c.x, y - 0.12, c.z, 0.6 + c.r() * 0.9, c.r() * TAU);
    else if (r < (a += 0.1 * near * dens)) c.add('grass', c.x, y, c.z, 0.7 + c.r() * 0.7, c.r() * TAU, pick([0xeaf3ff, 0xd8e8fa, 0xf4f9ff], c.r()));
    else if (r < (a += 0.012 * near)) {
      c.add('iceGlow', c.x, y, c.z, 0.8 + c.r() * 1.0, c.r() * TAU);
      c.add('iceCrystal', c.x, y - 0.05, c.z, 0.35 + c.r() * 0.4, c.r() * TAU);
    } else if (r < (a += 0.006 * near)) {
      const yw = yawToLine(c);
      const n = 1 + Math.floor(c.r() * 3);
      for (let i = 0; i < n; i++) c.add('penguin', c.x + (c.r() - 0.5) * 2.5, y, c.z + (c.r() - 0.5) * 2.5, 0.9 + c.r() * 0.3, yw + (c.r() - 0.5) * 1.2);
    } else if (r < (a += 0.003 * near)) c.add('snowman', c.x, y, c.z, 0.9 + c.r() * 0.4, yawToLine(c) + (c.r() - 0.5));
    else if (r < (a += 0.02 * near)) c.add('rockSnow', c.x, y - 0.1, c.z, 0.35 + c.r() * 0.6, c.r() * TAU);
  },
};

// ------------------------------------------------------------------ 3: Red Rock Canyon
const CACTUS = [0x5a9a4a, 0x6aa84e, 0x4a8a50, 0x7aa84a, 0x5f9f6a];
const HOODOO = [0xc9602f, 0xe08a4a, 0xb04a28, 0xd9703c];
const SALOON = [0xc8543a, 0x4a86b8, 0xd9a03a, 0x8a5a9a];

const Z3 = {
  special(c, chunk) {
    if (c.w[3] < 0.25) return;
    const h = hash2(chunk.cx * 5 + 17, chunk.cz * 3 + 5);
    if (h < 0.06 && spot(c, chunk, 14, 30, 90, 0.14)) {
      const yaw = yawToLine(c);
      c.add('windmill', c.x, c.h - 0.1, c.z, 1.1, yaw + c.r());
      c.coll.blockers.push({ x: c.x, z: c.z, r: 4 });
    } else if (h > 0.94 && spot(c, chunk, 14, 30, 100, 0.14)) {
      c.add('waterTower', c.x, c.h - 0.1, c.z, 1.0, c.r() * TAU);
      c.coll.blockers.push({ x: c.x, z: c.z, r: 4 });
    } else if (h > 0.4 && h < 0.46 && spot(c, chunk, 14, 25, 80, 0.12)) {
      c.add('wagon', c.x, c.h, c.z, 1.1, c.r() * TAU);
      c.add('totem', c.x + 6, c.h, c.z + 3, 1.0 + c.r() * 0.4, yawToLine(c));
      c.coll.blockers.push({ x: c.x, z: c.z, r: 6 });
    }
    // the town by the station
    const G = { maxSlope: 0.55, maxDy: 10, base: 5, minLat: 13 };
    landmark(c, chunk, 0.4025, -22, (cc, p) => {
      addBoth(cc, 'saloon', 'saloonWin', p.x, p.base - 0.2, p.z, 1, p.face, SALOON[0]);
      cc.coll.blockers.push({ x: p.x, z: p.z, r: 9 });
    }, G);
    landmark(c, chunk, 0.4062, -22, (cc, p) => {
      addBoth(cc, 'saloon', 'saloonWin', p.x, p.base - 0.2, p.z, 0.85, p.face, SALOON[1]);
      cc.coll.blockers.push({ x: p.x, z: p.z, r: 8 });
    }, G);
    landmark(c, chunk, 0.3985, -22, (cc, p) => {
      addBoth(cc, 'saloon', 'saloonWin', p.x, p.base - 0.2, p.z, 0.9, p.face, SALOON[2]);
      cc.coll.blockers.push({ x: p.x, z: p.z, r: 8 });
    }, G);
    landmark(c, chunk, 0.404, 28, (cc, p) => {
      cc.add('waterTower', p.x, p.base - 0.1, p.z, 1.2, 0.3);
      cc.coll.blockers.push({ x: p.x, z: p.z, r: 5 });
    }, G);
    landmark(c, chunk, 0.409, 30, (cc, p) => {
      cc.add('windmill', p.x, p.base - 0.1, p.z, 1.25, p.face);
      cc.coll.blockers.push({ x: p.x, z: p.z, r: 4 });
    }, G);
    landmark(c, chunk, 0.3995, 22, (cc, p) => {
      cc.add('wagon', p.x, p.base, p.z, 1.2, p.face + 1.6);
    }, G);
    landmark(c, chunk, 0.4115, -18, (cc, p) => {
      cc.add('totem', p.x, p.base, p.z, 1.3, p.face);
    }, G);
    // a natural arch the line runs through
    landmark(c, chunk, 0.428, 0, (cc, p) => {
      cc.add('stoneArch', p.x, p.y - 0.7, p.z, 1.0, p.along);
    });
    landmark(c, chunk, 0.372, 0, (cc, p) => {
      cc.add('stoneArch', p.x, p.y - 0.7, p.z, 0.9, p.along);
    });
  },
  big(c, dens) {
    if (c.d < 8 || c.bridge > 0.3 || c.tunnel > 0.2) return;
    const flatish = 1 - smoothstep(0.25, 0.75, c.slope);
    const edge = smoothstep(8, 28, c.d);
    const k = c.r();
    const y = c.h - 0.15;
    if (k < 0.45) {
      if (c.slope > 0.6 || c.r() > 0.075 * (0.3 + 0.7 * edge) * dens) return;
      if (c.coll.blocked(c.x, c.z, 1.5)) return;
      c.add('cactus' + Math.floor(c.r() * 3), c.x, y, c.z, 0.8 + c.r() * 0.7, c.r() * TAU, pick(CACTUS, c.r()));
    } else if (k < 0.62) {
      if (c.slope > 0.5 || c.d < 20 || c.r() > 0.16 * flatish * dens) return;
      if (c.coll.blocked(c.x, c.z, 3)) return;
      c.add('hoodoo', c.x, c.h - 0.5, c.z, 0.9 + c.r() * 1.5, c.r() * TAU, pick(HOODOO, c.r()));
    } else if (k < 0.97) {
      if (c.r() > 0.34 * (0.2 + 0.8 * smoothstep(0.1, 0.6, c.slope) + 0.2 * edge) * dens) return;
      if (c.coll.blocked(c.x, c.z, 1.5)) return;
      c.add('rockRed', c.x, c.h - 0.25, c.z, 0.9 + c.r() * 2.4, c.r() * TAU);
    } else if (c.r() < 0.3 * dens) {
      c.add('yucca', c.x, y, c.z, 1 + c.r() * 0.7, c.r() * TAU, pick([0x6a8a52, 0x7a9a58], c.r()));
    }
  },
  small(c, dens) {
    if (c.d < 5.0 || c.bridge > 0.5 || c.tunnel > 0.2) return;
    const near = smoothstep(5.2, 8.5, c.d);
    const y = c.h - 0.03;
    const r = c.r();
    let a = 0.05 * near * dens;
    if (r < a) c.add('yucca', c.x, y, c.z, 0.7 + c.r() * 0.7, c.r() * TAU, pick([0x6a8a52, 0x7a9a58], c.r()));
    else if (r < (a += 0.014 * near)) c.add('barrelCactus', c.x, y, c.z, 0.8 + c.r() * 0.9, c.r() * TAU, pick(CACTUS, c.r()));
    else if (r < (a += 0.012 * near)) c.add('tumbleweed', c.x, y, c.z, 0.7 + c.r() * 0.8, c.r() * TAU);
    else if (r < (a += 0.05 * near)) c.add('grass', c.x, y, c.z, 0.6 + c.r() * 0.7, c.r() * TAU, pick([0xd9b05a, 0xc89a48, 0xb8964a], c.r()));
    else if (r < (a += 0.03 * near)) c.add('rockRed', c.x, y - 0.1, c.z, 0.35 + c.r() * 0.7, c.r() * TAU);
  },
};

// ------------------------------------------------------------------ 4: Sunset Cove
const FROND = [0x56a83a, 0x6cc044, 0x3f9a46, 0x7ac84e];
const UMBRELLA = [0xff5a5a, 0x3fb5ff, 0xffd23a, 0xff8ad0, 0x3fe0a8];
const SAND_STUFF = [0xff6b6b, 0x4dd0e1, 0xffd23a, 0xff9ad0, 0x7bd96a];
const SAIL = [0xff6b6b, 0xffd23a, 0xf4f4ff, 0x4dd0e1, 0xff9a4a];

const Z4 = {
  special(c, chunk) {
    if (c.w[4] < 0.25) return;
    // little beach camps down at the waterline
    const h = hash2(chunk.cx * 3 + 29, chunk.cz * 11 + 7);
    if (h < 0.3 && spot(c, chunk, 18, 22, 110, 0.2, 0.4, 2.8) && c.lat > 0) {
      const yw = yawToLine(c);
      const n = 1 + Math.floor(c.r() * 3);
      for (let i = 0; i < n; i++) {
        const ox = c.x + (c.r() - 0.5) * 12, oz = c.z + (c.r() - 0.5) * 12;
        c.at(ox, oz);
        if (c.h < SEA_Y + 0.35 || c.h > SEA_Y + 2.8 || c.slope > 0.25) continue;
        c.add('beachUmbrella', ox, c.h - 0.02, oz, 1.1 + c.r() * 0.3, c.r() * TAU, pick(UMBRELLA, c.r()));
        c.add('lounger', ox + 1.7, c.h, oz + 0.4, 1, yw + (c.r() - 0.5) * 0.5, pick(SAND_STUFF, c.r()));
        c.add('lounger', ox - 1.7, c.h, oz - 0.3, 1, yw + (c.r() - 0.5) * 0.5, pick(SAND_STUFF, c.r()));
        c.add('towel', ox + 0.4, c.h, oz + 2.4, 1, c.r() * 3, pick(SAND_STUFF, c.r()));
        if (c.r() < 0.5) c.add('sandcastle', ox - 3, c.h, oz + 2, 1.2, c.r() * TAU, pick(SAND_STUFF, c.r()));
        c.coll.blockers.push({ x: ox, z: oz, r: 4 });
      }
      // a hut and a couple of torches
      if (c.r() < 0.5) {
        const hx = c.x + 9, hz = c.z - 3;
        c.at(hx, hz);
        if (c.h > SEA_Y + 0.5 && c.h < SEA_Y + 3 && c.slope < 0.25) {
          c.add('beachHut', hx, c.h - 0.1, hz, 1.2, yw, pick(UMBRELLA, c.r()));
          c.add('tikiTorch', hx + 2.4, c.h, hz + 2.4, 1, 0);
          c.add('tikiFlame', hx + 2.4, c.h, hz + 2.4, 1, 0);
        }
      }
    }
    // lighthouse on an islet out in the bay
    landmark(c, chunk, 0.5395, 78, (cc, p) => {
      for (let i = 0; i < 5; i++) {
        const a = i * 1.3;
        cc.add('rockCoast', p.x + Math.cos(a) * 6, SEA_Y - 1.4, p.z + Math.sin(a) * 6, 2.2 + (i % 2), a);
      }
      cc.add('lighthouse', p.x, SEA_Y - 1.2, p.z, 1.0, p.face + PI);
      cc.add('lighthouseLamp', p.x, SEA_Y - 1.2, p.z, 1.0, p.face + PI);
      cc.coll.blockers.push({ x: p.x, z: p.z, r: 12 });
    });
    // the station beach
    landmark(c, chunk, 0.5265, 26, (cc, p) => {
      cc.add('flamingo', p.x, cc.h, p.z, 1.2, p.face);
      cc.add('flamingo', p.x + 2.2, cc.h, p.z + 1.4, 1.1, p.face + 0.6);
    });
  },
  big(c, dens) {
    if (c.d < 7.2 || c.bridge > 0.3 || c.tunnel > 0.2) return;
    const above = c.h - SEA_Y;
    const y = c.h - 0.2;
    if (above < 0) {
      // open water: the odd sailboat, buoys near the shore
      if (c.d > 60 && c.d < 340 && above < -1.3 && c.bridge < 0.05) {
        const q = c.r();
        if (q < 0.0035 * dens) c.add('sailboat', c.x, SEA_Y - 0.2, c.z, 1.1 + c.r() * 0.6, c.r() * TAU, pick(SAIL, c.r()), undefined, 0.05, 0.04);
        else if (q < 0.0035 * dens + 0.0016) { c.add('buoy', c.x, SEA_Y - 0.25, c.z, 1, 0); c.add('buoyLamp', c.x, SEA_Y - 0.25, c.z, 1, 0); }
      }
      return;
    }
    if (c.slope > 0.95 || above < 0.6) return;
    const left = c.lat < 0;
    const jungle = left ? smoothstep(8, 60, -c.lat) : 0;
    const k = c.r();
    const edge = smoothstep(7.2, 22, c.d);
    if (left) {
      const grove = smoothstep(-0.4, 0.3, noise2(c.x * 0.01 + 33, c.z * 0.01));
      const p = (0.2 + 0.55 * jungle) * (0.3 + 0.7 * grove) * (0.25 + 0.75 * edge) * dens;
      if (c.r() > p) return;
      if (c.coll.blocked(c.x, c.z, 1.5)) return;
      const sc = 0.85 + c.r() * 0.7;
      if (k < 0.56) c.add('palm' + Math.floor(c.r() * 3), c.x, y, c.z, sc, c.r() * TAU, pick(FROND, c.r()));
      else if (k < 0.72) c.add('bananaPlant', c.x, y, c.z, sc, c.r() * TAU, pick(FROND, c.r()));
      else if (k < 0.8) c.add('umbrellaTree', c.x, y, c.z, sc * 0.9, c.r() * TAU, pick([0x6ab845, 0x7ac84e, 0x5fae45], c.r()));
      else if (k < 0.9) c.add('bush', c.x, y, c.z, 0.9 + c.r() * 1.0, c.r() * TAU, pick([0x4f9a3c, 0x66b048], c.r()));
      else if (k < 0.96) c.add('rockCoast', c.x, c.h - 0.2, c.z, 0.8 + c.r() * 1.8, c.r() * TAU);
      else c.add('rockMoss', c.x, c.h - 0.2, c.z, 0.8 + c.r() * 1.4, c.r() * TAU);
    } else if (above > 0.9) {
      const p = 0.08 * edge * dens;
      if (c.r() > p) return;
      if (c.coll.blocked(c.x, c.z, 1.5)) return;
      if (k < 0.7) c.add('palm' + Math.floor(c.r() * 3), c.x, y, c.z, 0.85 + c.r() * 0.6, c.r() * TAU, pick(FROND, c.r()));
      else if (k < 0.85) c.add('rockCoast', c.x, c.h - 0.2, c.z, 0.8 + c.r() * 1.8, c.r() * TAU);
      else c.add('bush', c.x, y, c.z, 0.9 + c.r() * 0.9, c.r() * TAU, pick([0x4f9a3c, 0x6fb04a], c.r()));
    }
  },
  small(c, dens) {
    if (c.d < 5.0 || c.bridge > 0.5 || c.tunnel > 0.2) return;
    const above = c.h - SEA_Y;
    const near = smoothstep(5.2, 8.5, c.d);
    const y = c.h - 0.03;
    const r = c.r();
    if (above < -0.1) {
      if (above > -0.8 && c.d < 80 && r < 0.003) c.add('flamingo', c.x, SEA_Y - 0.35, c.z, 1.1, c.r() * TAU);
      return;
    }
    if (above < 2.4) {
      // beach
      let a = 0.01 * dens;
      if (r < a) c.add('starfish', c.x, y, c.z, 0.9 + c.r() * 0.6, c.r() * TAU, pick([0xff7a59, 0xffb04a, 0xff9ad0], c.r()));
      else if (r < (a += 0.012 * dens)) c.add('shell', c.x, y, c.z, 0.8 + c.r() * 0.8, c.r() * TAU, pick([0xffa07a, 0xffd1b0, 0xf4f4ff], c.r()));
      else if (r < (a += 0.004 * dens)) c.add('crab', c.x, y, c.z, 0.9 + c.r() * 0.5, c.r() * TAU, pick([0xe0442a, 0xff7a3a], c.r()));
      else if (r < (a += 0.003 * dens)) { c.add('tikiTorch', c.x, y, c.z, 1, 0); c.add('tikiFlame', c.x, y, c.z, 1, 0); }
      return;
    }
    if (c.lat < 0 && r < 0.14 * near * dens) c.add('fern', c.x, y, c.z, 0.9 + c.r() * 0.8, c.r() * TAU, pick([0x3f9a46, 0x56a83a, 0x2f8a40], c.r()));
    else if (r < 0.2 * near * dens) c.add('grass', c.x, y, c.z, 0.8 + c.r() * 0.8, c.r() * TAU, pick([0x7ab04a, 0x8ac04e, 0xb8b45a], c.r()));
    else if (r < 0.215 * near) c.add('flower', c.x, y, c.z, 0.9 + c.r() * 0.7, c.r() * TAU, pick([0xff7ab8, 0xff9a4a, 0xffd23a], c.r()));
  },
};

// ------------------------------------------------------------------ 5: Candy Meadows
const PASTEL = [0xff8ac8, 0x7ad8ff, 0xffe27a, 0xa8f59a, 0xc79bff, 0xffa07a, 0xff6b9a, 0x6fe0c8];
const COTTON = [0xff9ad0, 0x9ad8ff, 0xd2a8ff, 0xffd0a0, 0xa8f0d0];
const STRIPE = [0xe8423f, 0x3fa8e8, 0x58c45a, 0x9a58d6, 0xf28a2e];

const Z5 = {
  special(c, chunk) {
    if (c.w[5] < 0.25) return;
    const h = hash2(chunk.cx * 9 + 5, chunk.cz * 13 + 1);
    if (h < 0.12 && spot(c, chunk, 14, 24, 90, 0.18)) {
      const yaw = yawToLine(c);
      const k = c.r();
      if (k < 0.45) c.add('cupcake', c.x, c.h - 0.1, c.z, 1.5 + c.r() * 0.9, yaw, pick(PASTEL, c.r()));
      else if (k < 0.8) {
        const col = pick(PASTEL, c.r());
        addBoth(c, 'gingerbread', 'gingerbreadWin', c.x, c.h - 0.1, c.z, 1.15, yaw, col);
      } else c.add('iceCreamCone', c.x, c.h - 0.2, c.z, 1.0 + c.r() * 0.6, c.r() * TAU, pick(PASTEL, c.r()), undefined, (c.r() - 0.5) * 0.25, (c.r() - 0.5) * 0.25);
      c.coll.blockers.push({ x: c.x, z: c.z, r: 6.5 });
    } else if (h > 0.9 && spot(c, chunk, 14, 26, 100, 0.2)) {
      { const ds = 1.1 + c.r() * 0.9; c.add('donut', c.x, c.h + 1.3 * ds, c.z, ds, c.r() * TAU, pick(PASTEL, c.r()), undefined, 1.05 + c.r() * 0.3, 0); }
      c.coll.blockers.push({ x: c.x, z: c.z, r: 5.5 });
    }
    // village near the station
    const G = { maxSlope: 0.3, maxDy: 8, base: 4, minLat: 14 };
    landmark(c, chunk, 0.6655, 30, (cc, p) => {
      addBoth(cc, 'gingerbread', 'gingerbreadWin', p.x, cc.h - 0.1, p.z, 1.3, p.face, 0xff8ac8);
      cc.coll.blockers.push({ x: p.x, z: p.z, r: 7 });
    }, G);
    landmark(c, chunk, 0.6695, 36, (cc, p) => {
      cc.add('cupcake', p.x, cc.h - 0.1, p.z, 2.0, p.face, 0x7ad8ff);
      cc.coll.blockers.push({ x: p.x, z: p.z, r: 6 });
    }, G);
    landmark(c, chunk, 0.667, -26, (cc, p) => {
      cc.add('iceCreamCone', p.x, cc.h - 0.2, p.z, 1.4, 0.4, 0xff8ac8);
      cc.coll.blockers.push({ x: p.x, z: p.z, r: 4 });
    }, G);
    // rainbow gates over the line
    for (const u of [0.644, 0.689, 0.735]) {
      landmark(c, chunk, u, 0, (cc, p) => {
        cc.add('rainbowGate', p.x, p.y - 0.7, p.z, 1.0, p.along);
      });
    }
  },
  big(c, dens) {
    if (c.d < 7.2 || c.bridge > 0.3 || c.tunnel > 0.2 || c.slope > 0.9) return;
    const grove = smoothstep(-0.3, 0.35, noise2(c.x * 0.009 + 12, c.z * 0.009 + 40));
    const edge = smoothstep(7.2, 24, c.d);
    const p = 0.4 * (0.25 + 0.75 * grove) * (0.25 + 0.75 * edge) * dens;
    if (c.r() > p) return;
    if (c.coll.blocked(c.x, c.z, 1.5)) return;
    const k = c.r();
    const y = c.h - 0.2;
    const sc = 0.85 + c.r() * 0.8;
    if (k < 0.2) c.add('lollipop', c.x, y, c.z, sc * 1.35, c.r() * TAU, pick(PASTEL, c.r()));
    else if (k < 0.34) c.add('candyCane', c.x, y, c.z, sc * 1.3, c.r() * TAU, pick(STRIPE, c.r()), undefined, 0, (c.r() - 0.5) * 0.2);
    else if (k < 0.58) c.add('cottonTree', c.x, y, c.z, sc * 1.15, c.r() * TAU, pick(COTTON, c.r()));
    else if (k < 0.8) c.add('gumdropTree', c.x, y, c.z, sc * 1.3, c.r() * TAU, pick(PASTEL, c.r()));
    else if (k < 0.9) c.add('rockCandy', c.x, c.h - 0.2, c.z, 0.9 + c.r() * 1.2, c.r() * TAU, pick(PASTEL, c.r()));
    else c.add('bean', c.x, c.h - 0.2, c.z, 0.8 + c.r() * 1.8, c.r() * TAU, pick(PASTEL, c.r()));
  },
  small(c, dens) {
    if (c.d < 5.0 || c.bridge > 0.5 || c.tunnel > 0.2) return;
    const near = smoothstep(5.2, 8.5, c.d);
    const y = c.h - 0.03;
    const r = c.r();
    let a = 0.16 * near * dens;
    if (r < a) c.add('candyFlower', c.x, y, c.z, 0.8 + c.r() * 1.0, c.r() * TAU, pick(PASTEL, c.r()));
    else if (r < (a += 0.07 * near * dens)) c.add('grass', c.x, y, c.z, 0.7 + c.r() * 0.7, c.r() * TAU, pick([0xa8f0c0, 0xc8f5a0, 0xffd0ee], c.r()));
    else if (r < (a += 0.012 * near)) c.add('marshmallow', c.x, y, c.z, 0.8 + c.r() * 0.9, c.r() * TAU, pick(PASTEL, c.r()));
    else if (r < (a += 0.012 * near)) c.add('bean', c.x, y - 0.1, c.z, 0.35 + c.r() * 0.6, c.r() * TAU, pick(PASTEL, c.r()));
    else if (r < (a += 0.01 * near)) c.add('lollipop', c.x, y, c.z, 0.45 + c.r() * 0.35, c.r() * TAU, pick(PASTEL, c.r()));
  },
};

// ------------------------------------------------------------------ 6: Neon Metropolis
const WALLS = [0x4b5fa6, 0x7a4aa6, 0x2f7f9a, 0xa04a86, 0x3f6f8f, 0x5a5ab0, 0x8a4a6a, 0x3a8f84];
const NEON = [0xff3df0, 0x3df0ff, 0xffd23a, 0x7aff5a, 0xff6a3a];
const CARS = [0xe8423f, 0x3fa8e8, 0xf6d23a, 0xf4f4ff, 0x7a4aa6, 0x2fc8a0];
const _lms = new WeakMap();

function cityLandmarks(track) {
  let l = _lms.get(track);
  if (!l) {
    const mk = (u, lat, r, type) => { const p = atLine(track, u, lat, {}); return { x: p.x, z: p.z, face: p.face, y: p.y, r, type }; };
    l = [mk(0.775, -92, 46, 'needle'), mk(0.836, 88, 52, 'ferris')];
    _lms.set(track, l);
  }
  return l;
}

const Z6 = {
  special(c, chunk) {
    const lms = cityLandmarks(c.track);
    // landmarks
    for (const lm of lms) {
      if (!inChunk(chunk, lm.x, lm.z)) continue;
      c.at(lm.x, lm.z);
      if (lm.type === 'needle') {
        addBoth(c, 'needle', 'needleGlow', lm.x, c.h - 0.5, lm.z, 1.0, 0);
      } else {
        c.add('ferrisFrame', lm.x, c.h - 0.2, lm.z, 1.0, lm.face);
        c.add('ferrisWheel', lm.x, c.h - 0.2, lm.z, 1.0, lm.face, 0xff5ad0);
        c.add('ferrisGlow', lm.x, c.h - 0.2, lm.z, 1.0, lm.face);
      }
    }
    // glowing rings the train runs through
    for (const u of [0.768, 0.8145, 0.846, 0.862]) {
      landmark(c, chunk, u, 0, (cc, p) => {
        cc.add('neonRing', p.x, p.y + 6.8, p.z, 0.58, p.along, pick(NEON, hash2(Math.floor(u * 1000), 3)));
      });
    }

    // city block of this chunk: [x0+7, x0+96) x [z0+7, z0+96)
    c.at(chunk.x0 + 52, chunk.z0 + 52);
    if (c.w[6] < 0.55) return;
    const cx = chunk.cx, cz = chunk.cz;
    const bx = chunk.x0 + 7, bz = chunk.z0 + 7, bs = CHUNK - 7;
    const park = hash2(cx, cz) < 0.14;
    if (park) {
      for (let i = 0; i < 14; i++) {
        const x = bx + 6 + c.r() * (bs - 12), z = bz + 6 + c.r() * (bs - 12);
        c.at(x, z);
        if (c.d < 10) continue;
        c.add('neonTree', x, c.h - 0.1, z, 0.9 + c.r() * 0.7, c.r() * TAU, pick([0x3df0ff, 0xff3df0, 0x7aff5a, 0xffd23a], c.r()));
      }
    } else {
      for (let i = 0; i < 2; i++) {
        for (let j = 0; j < 2; j++) {
          if (c.r() < 0.06) continue;
          const lw = bs / 2;
          const w = 19 + c.r() * 17, dd = 19 + c.r() * 17;
          const lx = bx + (i + 0.5) * lw + (c.r() - 0.5) * (lw - w) * 0.8;
          const lz = bz + (j + 0.5) * lw + (c.r() - 0.5) * (lw - dd) * 0.8;
          let ok = true;
          for (const lm of lms) if (Math.hypot(lx - lm.x, lz - lm.z) < lm.r + Math.max(w, dd) * 0.5) ok = false;
          if (!ok) continue;
          let dmin = 1e9;
          for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, 0]]) {
            c.at(lx + sx * w * 0.5, lz + sz * dd * 0.5);
            dmin = Math.min(dmin, c.d);
          }
          if (dmin < 12) continue;
          c.at(lx, lz);
          const gy = c.h;
          const n = clamp(fbm2(lx * 0.0045 + 7, lz * 0.0045 - 3, 3) * 0.5 + 0.5, 0, 1);
          let hgt = 22 + 135 * Math.pow(n, 1.5) * (0.55 + 0.9 * c.r());
          hgt = Math.min(hgt, 34 + Math.max(0, dmin - 12) * 1.7);
          const kind = c.r();
          const type = kind < 0.45 ? 'tower' : kind < 0.75 ? 'towerStep' : 'towerCrown';
          const col = pick(WALLS, c.r());
          c.add(type, lx, gy - 1.0, lz, w, 0, col, hgt + 1.0, 0, 0, dd);
          const top = gy - 1.0 + hgt + 1.0;
          const r1 = c.r();
          const topX = type === 'tower' ? 1 : type === 'towerStep' ? 0.68 : 0.52;
          if (r1 < 0.55) {
            const s = 0.7 + c.r() * 0.9;
            addBoth(c, 'antenna', 'antennaLamp', lx, top - (type === 'tower' ? 0 : 0.02), lz, s, 0);
          } else if (r1 < 0.8) {
            c.add('roofTank', lx + (c.r() - 0.5) * w * 0.4 * topX, top, lz + (c.r() - 0.5) * dd * 0.4 * topX, 0.8 + c.r() * 0.5, c.r() * TAU);
          } else if (r1 < 0.95 && type === 'tower') {
            // billboard on the roof edge facing the line
            c.at(lx, lz);
            const yw = yawToLine(c);
            const ox = lx + Math.sin(yw) * (Math.min(w, dd) * 0.3), oz = lz + Math.cos(yw) * (Math.min(w, dd) * 0.3);
            const bc = pick(NEON, c.r());
            const bs2 = 0.9 + c.r() * 0.8;
            c.add('billboard', ox, top, oz, bs2, yw);
            c.add('billboardGlow', ox, top, oz, bs2, yw, bc);
          }
        }
      }
    }
    // street furniture on the two strips around the block
    for (let k = 0; k < 2; k++) {
      for (let t = 6 + c.r() * 8; t < CHUNK - 6; t += 11 + c.r() * 9) {
        const alongX = k === 0;
        const lane = c.r() < 0.5 ? 2.0 : 5.0;
        const x = alongX ? chunk.x0 + t : chunk.x0 + lane;
        const z = alongX ? chunk.z0 + lane : chunk.z0 + t;
        if (t < 8) continue;
        c.at(x, z);
        if (c.d < 6 || c.bridge > 0.5) continue;
        const yaw = alongX ? (lane < 3 ? PI / 2 : -PI / 2) : lane < 3 ? 0 : PI;
        const col = pick(CARS, c.r());
        if (c.r() < 0.8) addBoth(c, 'car', 'carLights', x, c.h + 0.02, z, 1, yaw, col);
      }
      for (let t = 12; t < CHUNK - 8; t += 26) {
        const alongX = k === 0;
        const x = alongX ? chunk.x0 + t : chunk.x0 + 7.4;
        const z = alongX ? chunk.z0 + 7.4 : chunk.z0 + t;
        c.at(x, z);
        if (c.d < 6 || c.bridge > 0.5) continue;
        addBoth(c, 'streetLamp', 'streetLampGlow', x, c.h, z, 1, alongX ? PI / 2 : PI);
      }
    }
  },
};

// ------------------------------------------------------------------ 7: Hollow Hallow
const BARK = [0x8a7a90, 0x7a8a8a, 0x9a8a78, 0x7a7a9a];
const STONE = [0xa4adb4, 0x9ca4ac, 0xb0b4b0, 0x98a4a8];
const GHOSTC = [0xe6f6ff, 0xd8ffe8, 0xf0e6ff, 0xdff0ff];
const SHROOM = [0x4dffd2, 0x6dff7a, 0xb08aff, 0x4dc8ff, 0xff7ad0];
const WILL = [0x5fae96, 0x6fbf8a, 0x4f9aa6];

const Z7 = {
  special(c, chunk) {
    if (c.w[7] < 0.25) return;
    const h = hash2(chunk.cx * 11 + 7, chunk.cz * 7 + 19);
    if (h < 0.2 && spot(c, chunk, 16, 22, 90, 0.14)) {
      const yaw = yawToLine(c);
      const gx = c.x, gz = c.z, gh = c.h;
      if (c.r() < 0.4) {
        c.add('crypt', gx, gh - 0.1, gz, 1.0, yaw);
        c.add('cryptGlow', gx, gh - 0.1, gz, 1.0, yaw);
        c.coll.blockers.push({ x: gx, z: gz, r: 6 });
      }
      const rows = 2 + Math.floor(c.r() * 2), cols = 3 + Math.floor(c.r() * 3);
      const cy = Math.cos(yaw), sy = Math.sin(yaw);
      // local frame: +x across, +z towards the line
      const W2 = (lx, lz) => [gx + cy * lx + sy * lz, gz - sy * lx + cy * lz];
      for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
          if (c.r() < 0.18) continue;
          const [x, z] = W2((j - (cols - 1) / 2) * 2.5 + (c.r() - 0.5) * 0.5, 6.5 + i * 3.0 + (c.r() - 0.5) * 0.5);
          c.at(x, z);
          if (c.slope > 0.4 || c.d < 7) continue;
          c.add('tomb' + Math.floor(c.r() * 4), x, c.h - 0.08, z, 1.2 + c.r() * 0.3, yaw + (c.r() - 0.5) * 0.4, pick(STONE, c.r()), undefined, (c.r() - 0.5) * 0.12, (c.r() - 0.5) * 0.12);
          c.coll.blockers.push({ x, z, r: 1.4 });
        }
      }
      for (let i = 0; i < 4; i++) {
        const [x, z] = W2((i - 1.5) * 4.1, 6.5 + rows * 3.0 + 0.5);
        c.at(x, z);
        if (c.d < 7) continue;
        c.add('ironFence', x, c.h - 0.05, z, 1.0, yaw);
      }
      c.at(gx, gz);
      c.add('candles', gx + 3, gh, gz + 2, 1.2, 0);
      c.add('jackOLantern', gx - 3, gh, gz + 3, 1.2, yaw);
      c.add('jackGlow', gx - 3, gh, gz + 3, 1.2, yaw);
      c.add('ghost', gx + 1, gh + 0.5, gz + 4, 1.1, yaw + PI, pick(GHOSTC, c.r()));
    }
    // the manor on the hill
    landmark(c, chunk, 0.946, -105, (cc, p) => {
      // look for a flat bit nearby in this chunk
      if (spot(cc, chunk, 40, 55, 150, 0.2)) {
        const yw = yawToLine(cc);
        addBoth(cc, 'hauntedMansion', 'mansionGlow', cc.x, cc.h - 0.2, cc.z, 1.0, yw);
        cc.coll.blockers.push({ x: cc.x, z: cc.z, r: 16 });
        for (let i = 0; i < 5; i++) cc.add('deadTree' + (i % 3), cc.x + (i - 2) * 6.5, cc.h, cc.z + 18, 1.0 + (i % 2) * 0.3, i, pick(BARK, (i * 0.37) % 1));
      }
    });
    // ring of standing stones
    {
      const p = atLine(c.track, 0.905, 58, {});
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * TAU;
        const sx = p.x + Math.cos(a) * 8, sz = p.z + Math.sin(a) * 8;
        if (!inChunk(chunk, sx, sz)) continue;
        c.at(sx, sz);
        c.add('standingStone', sx, c.h - 0.2, sz, 1.0 + (i % 3) * 0.15, a + PI / 2, pick(STONE, (i * 0.31) % 1));
      }
    }
  },
  big(c, dens) {
    if (c.d < 7.2 || c.bridge > 0.3 || c.tunnel > 0.2 || c.slope > 0.95) return;
    const grove = smoothstep(-0.4, 0.3, noise2(c.x * 0.01 + 71, c.z * 0.01 + 9));
    const edge = smoothstep(7.2, 22, c.d);
    const p = 0.42 * (0.25 + 0.75 * grove) * (0.25 + 0.75 * edge) * dens;
    if (c.r() > p) return;
    if (c.coll.blocked(c.x, c.z, 1.5)) return;
    const k = c.r();
    const sc = 0.9 + c.r() * 0.7;
    const y = c.h - 0.2;
    const low = c.h < c.ty - 2;
    if (k < (low ? 0.3 : 0.6)) c.add('deadTree' + Math.floor(c.r() * 3), c.x, y, c.z, sc, c.r() * TAU, pick(BARK, c.r()));
    else if (k < (low ? 0.6 : 0.7)) c.add('willow', c.x, y, c.z, sc, c.r() * TAU, pick(WILL, c.r()));
    else if (k < 0.82) c.add('rockMoss', c.x, c.h - 0.2, c.z, 0.9 + c.r() * 1.8, c.r() * TAU);
    else if (k < 0.9) c.add('tomb' + Math.floor(c.r() * 4), c.x, c.h - 0.08, c.z, 1.1 + c.r() * 0.4, c.r() * TAU, pick(STONE, c.r()), undefined, (c.r() - 0.5) * 0.25, (c.r() - 0.5) * 0.25);
    else c.add('glowShroom', c.x, y, c.z, 1.4 + c.r() * 1.8, c.r() * TAU, pick(SHROOM, c.r()));
  },
  small(c, dens) {
    if (c.d < 5.0 || c.bridge > 0.5 || c.tunnel > 0.2) return;
    const near = smoothstep(5.2, 8.5, c.d);
    const y = c.h - 0.03;
    const r = c.r();
    // lantern posts hug the rails
    if (c.d > 5.6 && c.d < 7.6 && c.r() < 0.025) {
      const yw = yawToLine(c);
      addBoth(c, 'lanternPost', 'lanternGlow', c.x, y, c.z, 1.0, yw + PI / 2 * (c.lat > 0 ? 1 : -1));
      return;
    }
    let a = 0.1 * near * dens;
    if (r < a) c.add('fern', c.x, y, c.z, 0.9 + c.r() * 0.8, c.r() * TAU, pick([0x2f6a5a, 0x3a7a62, 0x2a5a4a], c.r()));
    else if (r < (a += 0.07 * near * dens)) c.add('grass', c.x, y, c.z, 0.7 + c.r() * 0.7, c.r() * TAU, pick([0x3a5a4a, 0x2f4a42, 0x4a6a52], c.r()));
    else if (r < (a += 0.012 * near)) c.add('glowShroom', c.x, y, c.z, 0.8 + c.r() * 0.9, c.r() * TAU, pick(SHROOM, c.r()));
    else if (r < (a += 0.003 * near)) c.add('wisp', c.x, c.h + 0.3 + c.r() * 1.8, c.z, 0.8 + c.r() * 0.6, c.r() * TAU, pick(SHROOM, c.r()));
    else if (r < (a += 0.0022 * near)) c.add('ghost', c.x, c.h + 0.5 + c.r() * 0.8, c.z, 0.9 + c.r() * 0.4, yawToLine(c) + (c.r() - 0.5), pick(GHOSTC, c.r()));
    else if (r < (a += 0.0035 * near)) { c.add('jackOLantern', c.x, y, c.z, 0.9 + c.r() * 0.6, yawToLine(c)); }
    else if (r < (a += 0.0025 * near)) c.add('candles', c.x, y, c.z, 1.1, 0);
    else if (r < (a += 0.0015 * near)) c.add('scarecrow', c.x, y, c.z, 1.1, yawToLine(c), pick([0xb04a3a, 0x3a6aa0, 0x7a4aa0], c.r()));
    else if (r < (a += 0.0009 * near)) c.add('cauldron', c.x, y, c.z, 1.1, c.r() * TAU);
    else if (r < (a += 0.01 * near)) c.add('rockMoss', c.x, y - 0.1, c.z, 0.35 + c.r() * 0.6, c.r() * TAU);
  },
};

export { Z2, Z3, Z4, Z5, Z6, Z7 };
