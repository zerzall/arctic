// Procedural terrain: a height field that follows the track elevation, shaped per region,
// plus the chunk meshes (heights, colours, water) built from it.
import * as THREE from 'three';
import { ZONE_COUNT, SEA_Y } from './config.js';
import { noise2, fbm2, ridged2, smoothstep, clamp, lerp, hash2 } from './util.js';

export const CHUNK = 96;
export const CELLS = 32;
export const CELL = CHUNK / CELLS;

const P = (hex) => {
  const c = new THREE.Color(hex);
  return [c.r, c.g, c.b];
};
const mix3 = (o, a, b, t) => {
  o[0] = a[0] + (b[0] - a[0]) * t;
  o[1] = a[1] + (b[1] - a[1]) * t;
  o[2] = a[2] + (b[2] - a[2]) * t;
  return o;
};

const PAL = {
  grassA: P(0x4f9d3c), grassB: P(0x3b8133), meadow: P(0x72b64c), needle: P(0x3c7733), dirt: P(0x7d6040),
  gravel: P(0x8d877b), rock: P(0x7b7d76), mud: P(0x5a4a38),
  autumnA: P(0x9c8c2e), autumnB: P(0xb8742e), autumnLitter: P(0xc9552a), autumnGrass: P(0x7f9c3a), autumnRock: P(0x8a7a68),
  snowA: P(0xf3f8ff), snowB: P(0xd3e2f7), snowRock: P(0x69708a), snowDirty: P(0xdde5ef), ice: P(0xaed8f2),
  sand: P(0xe8c382), band: [P(0xc9633a), P(0xe08a4c), P(0xa8482c), P(0xf0c27a), P(0xd2744a), P(0xb85a34), P(0xe9a35e)],
  canyonFloor: P(0x93502f),
  beachSand: P(0xf2dca0), wetSand: P(0xd2b980), deepSea: P(0x167196), shallowSea: P(0x7fd6d0), jungle: P(0x2f8f4a), dune: P(0x8cd070), coastRock: P(0x8a8a8e),
  candy: [P(0xff9ecb), P(0x9be7ff), P(0xb9f0a8), P(0xffe58f), P(0xd2a8ff), P(0xffb98f)], cream: P(0xfff1dc),
  asphalt: P(0x383a50), line: P(0x6a6f96), dash: P(0xc9b24a), park: P(0x2a7a5c), concrete: P(0x50536e),
  moss: P(0x3a5242), moss2: P(0x504e70), path: P(0x5b4b41), hollowRock: P(0x6a7078),
};

const _c = [0, 0, 0];
const _c2 = [0, 0, 0];

export class TerrainField {
  constructor(track) {
    this.track = track;
    this.info = { d: 0, s: 0, y: 0, lat: 0, i: 0 };
    this.w = new Float32Array(ZONE_COUNT);
    // extras filled by height() for colour/prop code
    this.last = { h: 0, d: 0, s: 0, ty: 0, lat: 0, flat: 0, bridge: 0, tunnel: 0, dome: 0, domeId: 0, river: 0 };
    this._dome = { h: 0, id: 0 };
    // water level of river-like bridges
    for (const b of track.bridges) {
      if (b.water) b.waterY = track.elevAt(b.sc) - b.depth + 3.6;
    }
  }

  // ----- region height functions: return absolute height -----
  zoneHeight(i, x, z, d, lat, ty, s) {
    const small = noise2(x * 0.045 + 11.3, z * 0.045 - 4.1);
    switch (i) {
      case 0: {
        const hill = fbm2(x * 0.0029, z * 0.0029, 4) * 0.5 + 0.5;
        const rel = 52 * Math.pow(hill, 1.45) * smoothstep(12, 115, d);
        return ty + rel + 1.9 * small * smoothstep(5, 26, d);
      }
      case 1: {
        const hill = fbm2(x * 0.0034 + 40, z * 0.0034, 4) * 0.5 + 0.5;
        const ridge = ridged2(x * 0.0042 + 9, z * 0.0042, 3);
        const rel = 62 * Math.pow(hill, 1.3) * smoothstep(10, 95, d) + 34 * ridge * smoothstep(30, 150, d);
        return ty + rel + 2.4 * small * smoothstep(5, 26, d);
      }
      case 2: {
        const m = ridged2(x * 0.0021 + 7, z * 0.0021 + 3, 5);
        const rel = 250 * Math.pow(m, 1.8) * smoothstep(14, 150, d);
        return ty + rel + 3.2 * small * smoothstep(4, 30, d) + 12 * fbm2(x * 0.01, z * 0.01, 2) * smoothstep(20, 110, d);
      }
      case 3: {
        const m = fbm2(x * 0.0033 + 5, z * 0.0033 + 17, 3) * 0.5 + 0.5;
        const lv = clamp(m * 5.2 - 0.3, 0, 5);
        const fl = Math.floor(lv);
        const f = lv - fl;
        const terr = (fl + smoothstep(0.5, 0.88, f)) / 5;
        const rel = 108 * terr * smoothstep(13, 62, d);
        return ty + rel + 2.4 * small * smoothstep(6, 30, d);
      }
      case 4: {
        // coast: sea on the right side of the line, jungle hills on the left
        const wob = noise2(s * 0.0042, 3.3) * 14;
        const beachLat = lat + wob;
        const bed = ty - 0.6;
        let h;
        if (beachLat >= 0) {
          h = bed - (bed - (SEA_Y - 0.9)) * smoothstep(3, 56, beachLat) - 20 * smoothstep(90, 340, beachLat);
          h += 0.9 * small * smoothstep(60, 120, beachLat);
        } else {
          const land = fbm2(x * 0.0055 + 70, z * 0.0055, 3) * 0.5 + 0.5;
          h = bed + (3 + 40 * Math.pow(land, 1.5)) * smoothstep(14, 105, -beachLat) + 1.4 * small * smoothstep(5, 30, -beachLat);
          h = Math.max(h, SEA_Y + 0.35);
        }
        return h;
      }
      case 5: {
        const dm = this.candyDomes(x, z);
        const rel = dm.h * smoothstep(9, 70, d);
        this._dome.h = dm.h; this._dome.id = dm.id;
        return ty - 0.4 + rel + 0.9 * small * smoothstep(5, 24, d);
      }
      case 6: {
        const far = 26 * smoothstep(380, 1100, d) * (fbm2(x * 0.004, z * 0.004, 3) * 0.5 + 0.6);
        return ty - 15.2 + far + 0.3 * small;
      }
      case 7: {
        const hill = fbm2(x * 0.0037 + 90, z * 0.0037 + 20, 4) * 0.5 + 0.5;
        const tor = ridged2(x * 0.0055, z * 0.0055 + 40, 3);
        const rel = 40 * Math.pow(hill, 1.5) * smoothstep(10, 100, d) + 26 * Math.pow(tor, 2.4) * smoothstep(40, 190, d);
        return ty + rel + 3 * small * smoothstep(5, 28, d);
      }
    }
    return ty;
  }

  /** Gumdrop hills: jittered domes on a grid; returns height and an id for colouring. */
  candyDomes(x, z) {
    const C = 120;
    const cx = Math.floor(x / C), cz = Math.floor(z / C);
    let best = 0, bid = 0;
    for (let a = -1; a <= 1; a++) {
      for (let b = -1; b <= 1; b++) {
        const gx = cx + a, gz = cz + b;
        const h1 = hash2(gx, gz * 7 + 1), h2 = hash2(gx * 13 + 5, gz), h3 = hash2(gx + 71, gz * 3 + 9), h4 = hash2(gx * 5 + 2, gz * 11 + 8);
        const px = (gx + 0.2 + 0.6 * h1) * C, pz = (gz + 0.2 + 0.6 * h2) * C;
        const r = 36 + h3 * 46;
        const dx = x - px, dz = z - pz;
        const q = (dx * dx + dz * dz) / (r * r);
        if (q < 1) {
          const v = (20 + h4 * 52) * Math.pow(1 - q, 0.62);
          if (v > best) { best = v; bid = (gx * 31 + gz * 17) & 0xffff; }
        }
      }
    }
    return { h: best, id: bid };
  }

  /**
   * Terrain height at (x, z). Also leaves intermediate values in this.last / this.w
   * so colouring and props can reuse them without recomputing.
   */
  height(x, z) {
    const tr = this.track, info = this.info, w = this.w, L = this.last;
    tr.nearest(x, z, info);
    const d = info.d, s = info.s, ty = info.y, lat = info.lat;
    tr.zoneWeights(s, w);

    let base = 0;
    let domeH = 0, domeId = 0;
    for (let i = 0; i < ZONE_COUNT; i++) {
      const wi = w[i];
      if (wi > 0.003) {
        base += wi * this.zoneHeight(i, x, z, d, lat, ty, s);
        if (i === 5) { domeH = this._dome.h; domeId = this._dome.id; }
      }
    }

    // bridges: ravines, sea crossings
    let bridgeM = 0;
    const bi = tr.bridgeInfo(s);
    let river = 0;
    if (bi) {
      const b = bi.b;
      bridgeM = bi.m;
      if (b.style === 'sea') {
        const seabed = SEA_Y - 3.8 - 9 * smoothstep(0, 140, d) + 0.7 * noise2(x * 0.03, z * 0.03);
        base = lerp(base, seabed, bi.m);
      } else if (b.depth > 0 && b.style !== 'city') {
        const hl = (b.s1 - b.s0) / 2;
        const prof = 1 - smoothstep(hl * (b.style === 'steel' ? 0.62 : 0.4), hl * 1.02, Math.abs(bi.a));
        const fade = 1 - smoothstep(b.style === 'steel' ? 150 : 90, b.style === 'steel' ? 420 : 240, d);
        base -= b.depth * prof * fade * (b.style === 'steel' ? 1 : 1);
        river = prof * fade;
      }
    }

    // tunnels: a mountain over the line, with a cutting leading to each portal
    let tunM = 0, tunInside = 0;
    const ti = tr.tunnelInfo(s);
    if (ti) {
      const len = ti.t.s1 - ti.t.s0;
      const hillMask = smoothstep(-58, -8, ti.a) * (1 - smoothstep(8, 58, ti.e));
      if (hillMask > 0.001) {
        const inLen = clamp(ti.a / len, 0, 1);
        const bump = Math.sin(inLen * Math.PI);
        const lateral = 1 - smoothstep(14, 120, d);
        const hh = (12 + 24 * bump * (ti.t.style === 'ice' ? 1.3 : 0.7)) * hillMask * lateral;
        base = Math.max(base, ty + hh);
      }
      tunInside = smoothstep(-1.5, 1.5, ti.a) * (1 - smoothstep(-1.5, 1.5, ti.e));
      tunM = hillMask;
    }

    // corridor along the rails (and wider yards at stations)
    const st = tr.stationMask(s);
    const r1 = 12 + 26 * st;
    let flat = (1 - smoothstep(4.6, r1, d)) * (1 - bridgeM) * (1 - tunInside);
    // inside the hill the corridor still gets a cut only outside the tube
    let h = lerp(base, ty - 0.62 - 0.0 * st, flat);

    L.h = h; L.d = d; L.s = s; L.ty = ty; L.lat = lat; L.flat = flat; L.bridge = bridgeM; L.tunnel = tunM;
    L.dome = domeH; L.domeId = domeId; L.river = river;
    return h;
  }

  /** Height only, without disturbing the cached zone weights too much. Safe for props. */
  heightAt(x, z) {
    return this.height(x, z);
  }

  // ----- colour -----
  /** Writes a linear RGB colour for the vertex last evaluated by height(). */
  colorFor(x, z, h, slope, out) {
    const w = this.w, L = this.last;
    const n1 = noise2(x * 0.021 + 3.1, z * 0.021 + 8.2);
    const n2 = noise2(x * 0.07 - 9.4, z * 0.07 + 1.7);
    let r = 0, g = 0, b = 0, tw = 0;
    for (let i = 0; i < ZONE_COUNT; i++) {
      const wi = w[i];
      if (wi < 0.003) continue;
      this.zoneColor(i, x, z, h, slope, L, n1, n2, _c);
      r += _c[0] * wi; g += _c[1] * wi; b += _c[2] * wi; tw += wi;
    }
    r /= tw; g /= tw; b /= tw;
    // track verge: gravel strip beside the rails
    const verge = (1 - smoothstep(3.2, 6.5, L.d)) * (1 - L.bridge);
    if (verge > 0.01) {
      r = lerp(r, PAL.gravel[0], verge * 0.8);
      g = lerp(g, PAL.gravel[1], verge * 0.8);
      b = lerp(b, PAL.gravel[2], verge * 0.8);
    }
    out[0] = r; out[1] = g; out[2] = b;
  }

  zoneColor(i, x, z, h, slope, L, n1, n2, out) {
    const rockT = smoothstep(0.5, 0.85, slope);
    switch (i) {
      case 0: {
        mix3(out, PAL.grassB, PAL.grassA, n1 * 0.5 + 0.5);
        mix3(out, out, PAL.needle, smoothstep(0.0, 0.7, n2) * 0.5 * smoothstep(8, 30, L.d));
        mix3(out, out, PAL.meadow, smoothstep(0.35, 0.7, n1) * 0.7);
        mix3(out, out, PAL.dirt, smoothstep(0.45, 0.8, n2) * 0.5);
        mix3(out, out, PAL.rock, rockT);
        if (L.river > 0.01 && h < (L.ty - 8)) mix3(out, out, PAL.mud, 0.6 * L.river);
        break;
      }
      case 1: {
        mix3(out, PAL.autumnA, PAL.autumnB, n1 * 0.5 + 0.5);
        mix3(out, out, PAL.autumnLitter, smoothstep(0.1, 0.7, n2) * 0.5);
        mix3(out, out, PAL.autumnGrass, smoothstep(0.45, 0.8, -n1) * 0.55);
        mix3(out, out, PAL.autumnRock, rockT);
        break;
      }
      case 2: {
        mix3(out, PAL.snowA, PAL.snowB, clamp(n1 * 0.5 + 0.5, 0, 1) * 0.8);
        mix3(out, out, PAL.snowDirty, (1 - smoothstep(4, 16, L.d)) * 0.8);
        mix3(out, out, PAL.snowRock, smoothstep(0.62, 1.0, slope));
        break;
      }
      case 3: {
        const band = (h + n1 * 2.0) * 0.32;
        const bi = Math.floor(band);
        const bf = band - bi;
        const ca = PAL.band[((bi % 7) + 7) % 7], cb = PAL.band[(((bi + 1) % 7) + 7) % 7];
        mix3(out, ca, cb, smoothstep(0.8, 1.0, bf) * 0.6);
        mix3(out, out, PAL.sand, (1 - smoothstep(0.18, 0.5, slope)) * 0.82);
        if (L.river > 0.01) mix3(out, out, PAL.canyonFloor, L.river * 0.45 * (1 - smoothstep(0.3, 0.7, slope)));
        mix3(out, out, PAL.dirt, smoothstep(0.5, 0.9, n2) * 0.2);
        break;
      }
      case 4: {
        // sea floor / beach / jungle
        const dep = SEA_Y - h;
        if (dep > 0) {
          mix3(out, PAL.beachSand, PAL.shallowSea, smoothstep(0, 1.4, dep));
          mix3(out, out, PAL.deepSea, smoothstep(1.2, 9, dep));
        } else {
          const above = -dep;
          mix3(out, PAL.wetSand, PAL.beachSand, smoothstep(0, 0.8, above));
          if (L.lat < -10 || above > 3.5) {
            mix3(out, out, PAL.dune, smoothstep(2.5, 5, above) * 0.9);
            mix3(out, out, PAL.jungle, smoothstep(14, 40, -L.lat) * (0.5 + 0.5 * n1));
          }
          mix3(out, out, PAL.coastRock, rockT);
        }
        break;
      }
      case 5: {
        const c1 = PAL.candy[((L.domeId % 6) + 6) % 6];
        const hh = L.dome;
        mix3(out, PAL.cream, c1, smoothstep(0.5, 6, hh));
        mix3(out, out, PAL.candy[(((L.domeId >> 3) % 6) + 6) % 6], smoothstep(0.1, 0.8, n1) * 0.25 * smoothstep(3, 14, hh));
        // frosting stripe near the line
        mix3(out, out, PAL.cream, (1 - smoothstep(6, 22, L.d)) * 0.5);
        break;
      }
      case 6: {
        const bx = ((x % 96) + 96) % 96, bz = ((z % 96) + 96) % 96;
        mix3(out, PAL.asphalt, PAL.concrete, smoothstep(-0.2, 0.6, n1) * 0.5);
        const street = Math.min(bx < 7 ? 1 : 0, 1) + Math.min(bz < 7 ? 1 : 0, 1);
        if (street > 0) {
          mix3(out, PAL.asphalt, PAL.line, 0.25);
          if ((bx > 3.2 && bx < 3.8) || (bz > 3.2 && bz < 3.8)) mix3(out, out, PAL.dash, 0.9);
        } else {
          const park = hash2(Math.floor(x / 96), Math.floor(z / 96));
          if (park < 0.14) mix3(out, PAL.park, PAL.moss, n1 * 0.5 + 0.3);
          else mix3(out, PAL.concrete, PAL.asphalt, 0.45 + n2 * 0.2);
        }
        break;
      }
      case 7: {
        mix3(out, PAL.moss, PAL.moss2, n1 * 0.5 + 0.5);
        mix3(out, out, PAL.path, smoothstep(0.4, 0.8, n2) * 0.5);
        mix3(out, out, PAL.hollowRock, rockT);
        break;
      }
    }
    return out;
  }
}

// ---------- chunk meshes ----------
const terrainMaterial = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
terrainMaterial.onBeforeCompile = (shader) => {
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\nvarying vec2 vWP;')
    .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP = position.xz;');
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', '#include <common>\nvarying vec2 vWP;\nfloat h21(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }')
    .replace(
      '#include <color_fragment>',
      `#include <color_fragment>
      float nz = h21(floor(vWP * 0.9)) * 0.55 + h21(floor(vWP * 0.23)) * 0.45;
      float nf = 1.0 - smoothstep(40.0, 140.0, length(vViewPosition));
      diffuseColor.rgb *= 1.0 + (nz - 0.5) * 0.16 * nf;`
    );
};
export { terrainMaterial };

const WATER_VERT = /* glsl */ `
#include <fog_pars_vertex>
attribute float depth;
varying float vDepth;
varying vec3 vWorld;
uniform float uTime;
void main() {
  vDepth = depth;
  vec3 p = position;
  p.y += sin(p.x * 0.35 + uTime * 1.3) * 0.06 + sin(p.z * 0.27 - uTime * 1.1) * 0.06;
  vWorld = p;
  vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;

const WATER_FRAG = /* glsl */ `
#include <fog_pars_fragment>
uniform float uTime;
uniform vec3 uShallow;
uniform vec3 uDeep;
uniform vec3 uSkyTint;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
varying float vDepth;
varying vec3 vWorld;
float h21(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
void main() {
  float depthT = smoothstep(0.0, 6.0, vDepth);
  vec3 col = mix(uShallow, uDeep, depthT);
  vec3 vdir = normalize(vWorld - cameraPosition);
  // faceted ripple normal
  vec2 q = vWorld.xz * 0.5;
  float t = uTime * 0.6;
  vec3 n = normalize(vec3(sin(q.x * 1.7 + t) * 0.12 + sin(q.y * 2.3 - t * 1.3) * 0.08, 1.0, cos(q.y * 1.9 + t * 0.8) * 0.12 + cos(q.x * 2.9 - t) * 0.07));
  float fres = pow(1.0 - clamp(dot(-vdir, n), 0.0, 1.0), 3.0);
  col = mix(col, uSkyTint, clamp(fres * 0.7, 0.0, 0.85));
  vec3 hv = normalize(uSunDir - vdir);
  float spec = pow(max(dot(n, hv), 0.0), 140.0);
  col += uSunColor * spec * 1.4;
  float foam = smoothstep(0.7, 0.05, vDepth) * (0.5 + 0.5 * sin(vWorld.x * 0.9 + vWorld.z * 0.8 + uTime * 2.0));
  col = mix(col, vec3(1.0), foam * 0.55);
  float alpha = clamp(smoothstep(-0.05, 0.35, vDepth) * (0.62 + depthT * 0.3) + fres * 0.2, 0.0, 0.94);
  gl_FragColor = vec4(col, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;

export function makeWaterMaterial() {
  const m = new THREE.ShaderMaterial({
    uniforms: THREE.UniformsUtils.merge([
      THREE.UniformsLib.fog,
      {
        uTime: { value: 0 },
        uShallow: { value: new THREE.Color(0x58d0d4) },
        uDeep: { value: new THREE.Color(0x0b5f94) },
        uSkyTint: { value: new THREE.Color(0xbfe0ff) },
        uSunDir: { value: new THREE.Vector3(0.4, 0.6, 0.3).normalize() },
        uSunColor: { value: new THREE.Color(0xfff0d0) },
      },
    ]),
    vertexShader: WATER_VERT,
    fragmentShader: WATER_FRAG,
    transparent: true,
    depthWrite: false,
    fog: true,
  });
  return m;
}

const _col = [0, 0, 0];

/**
 * Build the terrain geometry for chunk (cx, cz). Returns { geometry, minH, maxH, heights, water? }.
 * Heights are stored for reuse by prop placement (bilinear sample).
 */
export function buildChunkGeometry(field, cx, cz) {
  const x0 = cx * CHUNK, z0 = cz * CHUNK;
  const W = CELLS + 1;
  const E = CELLS + 3;
  const H = new Float32Array(E * E);
  // per-sample extras kept from the height pass so colouring needs no second evaluation
  const EW = new Float32Array(E * E * ZONE_COUNT);
  const EX = new Float32Array(E * E * 10);
  const Lc = field.last;
  for (let j = 0; j < E; j++) {
    for (let i = 0; i < E; i++) {
      const k = j * E + i;
      H[k] = field.height(x0 + (i - 1) * CELL, z0 + (j - 1) * CELL);
      for (let q = 0; q < ZONE_COUNT; q++) EW[k * ZONE_COUNT + q] = field.w[q];
      const o = k * 10;
      EX[o] = Lc.d; EX[o + 1] = Lc.s; EX[o + 2] = Lc.ty; EX[o + 3] = Lc.lat; EX[o + 4] = Lc.flat;
      EX[o + 5] = Lc.bridge; EX[o + 6] = Lc.dome; EX[o + 7] = Lc.domeId; EX[o + 8] = Lc.river; EX[o + 9] = Lc.tunnel;
    }
  }
  const pos = new Float32Array(W * W * 3);
  const nor = new Float32Array(W * W * 3);
  const col = new Float32Array(W * W * 3);
  let minH = 1e9, maxH = -1e9;
  for (let j = 0; j < W; j++) {
    for (let i = 0; i < W; i++) {
      const k = j * W + i;
      const ek = (j + 1) * E + (i + 1);
      const hh = H[ek];
      const x = x0 + i * CELL, z = z0 + j * CELL;
      pos[k * 3] = x; pos[k * 3 + 1] = hh; pos[k * 3 + 2] = z;
      const hx = H[(j + 1) * E + i] - H[(j + 1) * E + i + 2];
      const hz = H[j * E + i + 1] - H[(j + 2) * E + i + 1];
      const inv = 1 / (2 * CELL);
      const nx = hx * inv, nz = hz * inv;
      const slope = Math.hypot(nx, nz);
      const nl = Math.hypot(nx, 1, nz);
      nor[k * 3] = nx / nl; nor[k * 3 + 1] = 1 / nl; nor[k * 3 + 2] = nz / nl;
      minH = Math.min(minH, hh); maxH = Math.max(maxH, hh);
      for (let q = 0; q < ZONE_COUNT; q++) field.w[q] = EW[ek * ZONE_COUNT + q];
      const o = ek * 10;
      Lc.d = EX[o]; Lc.s = EX[o + 1]; Lc.ty = EX[o + 2]; Lc.lat = EX[o + 3]; Lc.flat = EX[o + 4];
      Lc.bridge = EX[o + 5]; Lc.dome = EX[o + 6]; Lc.domeId = EX[o + 7]; Lc.river = EX[o + 8]; Lc.tunnel = EX[o + 9];
      field.colorFor(x, z, hh, slope, _col);
      col[k * 3] = _col[0]; col[k * 3 + 1] = _col[1]; col[k * 3 + 2] = _col[2];
    }
  }
  const idx = new Uint32Array(CELLS * CELLS * 6);
  let t = 0;
  for (let j = 0; j < CELLS; j++) {
    for (let i = 0; i < CELLS; i++) {
      const a = j * W + i, b = a + 1, c = a + W, d = c + 1;
      if (((i + j) & 1) === 0) {
        idx[t++] = a; idx[t++] = c; idx[t++] = b;
        idx[t++] = b; idx[t++] = c; idx[t++] = d;
      } else {
        idx[t++] = a; idx[t++] = c; idx[t++] = d;
        idx[t++] = a; idx[t++] = d; idx[t++] = b;
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(x0 + CHUNK / 2, (minH + maxH) / 2, z0 + CHUNK / 2), Math.hypot(CHUNK / 2, CHUNK / 2, (maxH - minH) / 2) + 2);
  g.boundingBox = new THREE.Box3(new THREE.Vector3(x0, minH, z0), new THREE.Vector3(x0 + CHUNK, maxH, z0 + CHUNK));
  return { geometry: g, minH, maxH, heights: H, EW, EX, x0, z0, cx, cz };
}

/** Bilinear height sample from the extended grid of a built chunk. */
export function sampleGrid(chunk, x, z) {
  const E = CELLS + 3;
  const fx = (x - chunk.x0) / CELL + 1, fz = (z - chunk.z0) / CELL + 1;
  const i = clamp(Math.floor(fx), 0, E - 2), j = clamp(Math.floor(fz), 0, E - 2);
  const tx = fx - i, tz = fz - j;
  const H = chunk.heights;
  const a = H[j * E + i], b = H[j * E + i + 1], c = H[(j + 1) * E + i], d = H[(j + 1) * E + i + 1];
  return lerp(lerp(a, b, tx), lerp(c, d, tx), tz);
}

/** Water surface for a chunk, with per-vertex depth. Returns a Mesh geometry or null. */
export function buildWaterGeometry(chunk, level) {
  const E = CELLS + 3, W = CELLS + 1;
  const pos = new Float32Array(W * W * 3);
  const dep = new Float32Array(W * W);
  let any = false;
  for (let j = 0; j < W; j++) {
    for (let i = 0; i < W; i++) {
      const k = j * W + i;
      const hh = chunk.heights[(j + 1) * E + (i + 1)];
      pos[k * 3] = chunk.x0 + i * CELL; pos[k * 3 + 1] = level; pos[k * 3 + 2] = chunk.z0 + j * CELL;
      dep[k] = level - hh;
      if (dep[k] > 0.02) any = true;
    }
  }
  if (!any) return null;
  const idx = [];
  for (let j = 0; j < CELLS; j++) {
    for (let i = 0; i < CELLS; i++) {
      const a = j * W + i, b = a + 1, c = a + W, d = c + 1;
      // skip fully dry cells
      if (dep[a] < -0.3 && dep[b] < -0.3 && dep[c] < -0.3 && dep[d] < -0.3) continue;
      idx.push(a, c, b, b, c, d);
    }
  }
  if (!idx.length) return null;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('depth', new THREE.BufferAttribute(dep, 1));
  g.setIndex(idx);
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(chunk.x0 + CHUNK / 2, level, chunk.z0 + CHUNK / 2), CHUNK * 0.75);
  return g;
}
