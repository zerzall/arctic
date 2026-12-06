// Library of low-poly prop geometries (trees, rocks, plants, buildings) shared by all chunks.
// Pure white vertex colour = "accent": it takes the per-instance colour, so one mesh comes in many hues.
import * as THREE from 'three';
import { GeoBuilder, M, mulberry32, noise2, smoothstep, lerp, clamp, TAU, glowMats } from './util.js';
import { propDetail, BUMP_GLSL } from './detail.js';

export const W = 0xffffff; // accent marker

/** Shared shader uniforms for animated / night-aware prop materials (updated by World.updateEnvironment). */
export const propUniforms = { uTime: { value: 0 }, uLamp: { value: 0 } };
/** Ground cover shrinks into the ground between these two camera distances (set per quality level). */
export const coverUniforms = { uFade: { value: new THREE.Vector2(60, 95) } };

export function patch(mat, opts = {}) {
  const ao = opts.ao !== false && mat.type !== 'MeshBasicMaterial';
  const sway = !!opts.sway;
  const swayK = opts.swayK ?? 1;
  const fade = !!opts.fade;
  const detail = !!opts.detail;
  mat.onBeforeCompile = (sh) => {
    if (sway) sh.uniforms.uTime = propUniforms.uTime;
    if (detail) sh.uniforms.uPropDetail = { value: propDetail() };
    if (fade) sh.uniforms.uFade = coverUniforms.uFade;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
        varying vec3 vAccent;
        varying float vAccentMask;
        varying vec3 vBase;
        ${ao ? 'attribute float aoH;\nvarying float vAO;' : ''}
        ${sway ? 'uniform float uTime;' : ''}
        ${fade ? 'uniform vec2 uFade;' : ''}
        ${detail ? 'attribute vec2 aDet;\nvarying vec3 vOP;\nvarying vec3 vON;\nvarying vec2 vDetCls;' : ''}`)
      .replace('#include <color_vertex>', `#include <color_vertex>
        #ifdef USE_INSTANCING_COLOR
          vAccent = instanceColor.rgb;
        #else
          vAccent = vec3(1.0);
        #endif
        vAccentMask = step(0.985, min(color.r, min(color.g, color.b)));
        vColor.rgb = color.rgb;
        // the body colour is settled per vertex, so it blends smoothly where a model changes colour
        vec3 base_ = mix(color.rgb, vAccent, vAccentMask);
        ${detail ? '// class 4: foliage in shade, painted a neutral grey in the model; it keeps the instance colour but darker\n        if (aDet.x > 3.5) base_ = vAccent * (color.r * 0.85);' : ''}
        vBase = base_;`);
    if (ao || sway || fade || detail) {
      sh.vertexShader = sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        #ifdef USE_INSTANCING
          float isc_ = length(instanceMatrix[0].xyz);
          vec3 ipos_ = instanceMatrix[3].xyz;
        #else
          float isc_ = 1.0;
          vec3 ipos_ = vec3(0.0);
        #endif
        ${ao ? 'vAO = mix(0.68, 1.0, smoothstep(0.0, clamp(aoH * isc_ * 0.3, 0.3, 1.7), position.y * isc_));' : ''}
        ${sway ? `float hg_ = max(position.y, 0.0) * isc_;
        float ph_ = ipos_.x * 0.37 + ipos_.z * 0.53;
        float gust_ = sin(uTime * 0.8 + ph_) * 0.65 + sin(uTime * 2.1 + ph_ * 1.9) * 0.35;
        float sw_ = gust_ * ${(0.035 * swayK).toFixed(4)} * pow(hg_, 1.15) / isc_;
        transformed.x += sw_;
        transformed.z += sw_ * 0.6;` : ''}
        ${fade ? 'transformed *= 1.0 - smoothstep(uFade.x, uFade.y, distance(ipos_, cameraPosition));' : ''}
        ${detail ? 'vOP = position * isc_ + ipos_ * 0.173;\nvON = normal;\nvDetCls = aDet;' : ''}`);
    }
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vAccent;
        varying float vAccentMask;
        varying vec3 vBase;
        ${ao ? 'varying float vAO;' : ''}
        ${detail ? `uniform sampler2D uPropDetail;
        varying vec3 vOP;
        varying vec3 vON;
        varying vec2 vDetCls;
        ${BUMP_GLSL}` : ''}`)
      .replace('#include <color_fragment>', `diffuseColor.rgb *= vBase;${ao ? '\ndiffuseColor.rgb *= vAO;' : ''}${detail ? `
        float dvBump = 0.5;
        float dvFade = 0.0;
        int dCls = int(vDetCls.x + 0.5);
        if (dCls == 4) dCls = 0;
        {
          // leaf clumps, bark furrows, stone speckle or soft blotches, projected from three sides in object space
          vec3 aw = pow(abs(vON), vec3(3.0));
          aw /= aw.x + aw.y + aw.z + 1e-4;
          vec4 tt = texture2D(uPropDetail, vOP.zy * 0.5, 0.5) * aw.x + texture2D(uPropDetail, vOP.xz * 0.5, 0.5) * aw.y + texture2D(uPropDetail, vOP.xy * 0.5, 0.5) * aw.z;
          // the bump takes its height from a blurred copy: hairline strokes change within a pixel and would shatter the
          // screen-space derivatives into 2x2 pixel blocks
          vec4 tg = texture2D(uPropDetail, vOP.zy * 0.5, 2.0) * aw.x + texture2D(uPropDetail, vOP.xz * 0.5, 2.0) * aw.y + texture2D(uPropDetail, vOP.xy * 0.5, 2.0) * aw.z;
          float dv = dCls == 0 ? tt.x : (dCls == 1 ? tt.y : (dCls == 2 ? tt.z : tt.w));
          float amp = dCls == 0 ? 1.3 : (dCls == 1 ? 1.1 : (dCls == 2 ? 1.0 : 0.7));
          float far = 1.0 - smoothstep(70.0, 190.0, length(vViewPosition));
          diffuseColor.rgb *= 1.0 + (dv - 0.5) * amp * vDetCls.y * far;
          dvBump = dCls == 0 ? tg.x : tg.y;
          // bumps only read once a clump or furrow spans a handful of pixels; smaller than that they turn into noise
          float fpx = max(length(dFdx(vOP)), length(dFdy(vOP)));
          dvFade = smoothstep(4.0, 13.0, (dCls == 0 ? 0.3 : 0.09) / max(fpx, 1e-5));
        }` : ''}`);
    if (detail) {
      sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        {
          float hb = (dvBump - 0.5) * (dCls == 0 ? 0.075 : (dCls == 1 ? 0.04 : 0.0)) * vDetCls.y * dvFade;
          normal = bumpN(-vViewPosition, normal, hb, 1.0 - smoothstep(25.0, 100.0, length(vViewPosition)));
        }`);
    }
  };
  mat.customProgramCacheKey = () => 'accent-' + mat.type + (ao ? '-ao' : '') + (sway ? '-sway' + swayK : '') + (fade ? '-fade' : '') + (detail ? '-detail' : '');
  return mat;
}

export const propMaterial = patch(new THREE.MeshLambertMaterial({ vertexColors: true }), { detail: true });
/** Same as propMaterial, but vegetation sways in the wind. */
export const foliageMaterial = patch(new THREE.MeshLambertMaterial({ vertexColors: true }), { sway: true, detail: true });
/** Ground cover: grass that waves harder than trees do, and rigid bits (pebbles, leaves). Both shrink away with distance. */
export const coverGrassMaterial = patch(new THREE.MeshLambertMaterial({ vertexColors: true }), { sway: true, swayK: 3.2, fade: true });
export const coverStaticMaterial = patch(new THREE.MeshLambertMaterial({ vertexColors: true }), { fade: true });
export const propGlowMaterial = patch(new THREE.MeshBasicMaterial({ vertexColors: true }));
glowMats.push(propGlowMaterial);

export const BUILD = {};
export const INFO = {}; // name -> { glow, cast, receive }
const cache = {};

// Which props are plants, sweets and rock decides which surface pattern their colours get (see classify()).
const VEG = /^(pine|snowPine|oak|birch|bush|fern|grass|flower|palm|umbrellaTree|bananaPlant|willow|deadTree|neonTree|yucca|cactus|barrelCactus|mushroom)/;
const SWEET = /^(cottonTree|gumdropTree|candy|lollipop|cupcake|donut|iceCream|gingerbread|marshmallow|rockCandy|bean)/;
const ROCK = /^(rock|hoodoo|totem|tomb|crypt|stoneArch|standingStone|iceSpire|iceCrystal|snowCap|snowDrift)/;
const SMOOTH = /^(pine|snowPine|oak|birch|bush|palm|umbrellaTree|bananaPlant|willow|gumdropTree|cottonTree|yucca|barrelCactus|cactus|rock|snowDrift|bean)/;

/**
 * Per-vertex surface class for the detail textures, guessed from the colours the prop was built with, because the
 * geometry builder carries no material information: 0 leaf clumps, 1 bark, 2 stone, 3 soft blotches, 4 shaded foliage. attribute aDet = (class, strength).
 */
function classify(geo, name) {
  const C = geo.attributes.color;
  if (!C) return;
  const n = C.count, det = new Float32Array(n * 2);
  const veg = VEG.test(name), sweet = SWEET.test(name), rock = ROCK.test(name);
  for (let i = 0; i < n; i++) {
    const r = C.getX(i), g = C.getY(i), b = C.getZ(i);
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), sat = mx > 0 ? (mx - mn) / mx : 0;
    let cls = 3, str = 0.6;
    if (r > 0.985 && g > 0.985 && b > 0.985) { cls = veg ? 0 : 3; str = veg ? 1 : 0.7; } // accent: takes the instance colour
    else if (g > r * 1.08 && g >= b && sat > 0.2) { cls = 0; str = 0.9; } // green
    else if (r > g && g >= b && mx < 0.62 && sat > 0.25) { cls = 1; str = 1; } // brown: wood
    else if (veg && sat < 0.08 && mx > 0.3 && mx < 0.75) { cls = 4; str = 0.9; } // grey on a plant: foliage in shade
    else if (sat < 0.24) { cls = rock || mx < 0.55 ? 2 : 3; str = rock ? 1 : 0.8; } // grey: stone
    if (sweet) { cls = 3; str = 0.55; }
    if (rock && cls !== 3) { cls = 2; str = 1; }
    det[i * 2] = cls; det[i * 2 + 1] = str;
  }
  geo.setAttribute('aDet', new THREE.BufferAttribute(det, 2));
}

/** Surface classes for the train, from its colours: wood grain on browns, soft mottling on the rest (aDet = class, strength). */
export function annotateTrain(geo) {
  const C = geo.attributes.color;
  if (!C) return;
  const n = C.count, det = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    const r = C.getX(i), g = C.getY(i), b = C.getZ(i);
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), sat = mx > 0 ? (mx - mn) / mx : 0;
    let cls = 3, str = 0.55;
    if (r > g && g >= b && mx < 0.62 && sat > 0.25) { cls = 1; str = 0.9; } // brown: wood
    else if (mx < 0.1) str = 0.15; // near black: iron, rubber
    det[i * 2] = cls; det[i * 2 + 1] = str;
  }
  geo.setAttribute('aDet', new THREE.BufferAttribute(det, 2));
}

/**
 * Smooth the normals of a triangle soup wherever neighbouring faces meet at less than `crease` degrees. Props are
 * built flat-shaded; canopies and trunks look better soft, while hard edges stay hard.
 */
function smoothNormals(geo, crease) {
  if (geo.index) return;
  const P = geo.attributes.position, N = geo.attributes.normal;
  const count = P.count, tris = (count / 3) | 0;
  const fx = new Float32Array(tris), fy = new Float32Array(tris), fz = new Float32Array(tris); // area weighted
  const ux = new Float32Array(tris), uy = new Float32Array(tris), uz = new Float32Array(tris); // unit
  for (let t = 0; t < tris; t++) {
    const a = t * 3;
    const ax = P.getX(a + 1) - P.getX(a), ay = P.getY(a + 1) - P.getY(a), az = P.getZ(a + 1) - P.getZ(a);
    const bx = P.getX(a + 2) - P.getX(a), by = P.getY(a + 2) - P.getY(a), bz = P.getZ(a + 2) - P.getZ(a);
    const nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx;
    const l = Math.hypot(nx, ny, nz) || 1;
    fx[t] = nx; fy[t] = ny; fz[t] = nz;
    ux[t] = nx / l; uy[t] = ny / l; uz[t] = nz / l;
  }
  const keys = new Array(count), map = new Map();
  for (let i = 0; i < count; i++) {
    const k = Math.round(P.getX(i) * 400) + ',' + Math.round(P.getY(i) * 400) + ',' + Math.round(P.getZ(i) * 400);
    keys[i] = k;
    let a = map.get(k);
    if (!a) map.set(k, (a = []));
    a.push((i / 3) | 0);
  }
  const cosC = Math.cos((crease * Math.PI) / 180);
  for (let i = 0; i < count; i++) {
    const t = (i / 3) | 0;
    let sx = 0, sy = 0, sz = 0;
    for (const u of map.get(keys[i])) {
      if (ux[t] * ux[u] + uy[t] * uy[u] + uz[t] * uz[u] >= cosC) { sx += fx[u]; sy += fy[u]; sz += fz[u]; }
    }
    const l = Math.hypot(sx, sy, sz);
    if (l > 1e-9) N.setXYZ(i, sx / l, sy / l, sz / l);
  }
  N.needsUpdate = true;
}

export function getGeo(name) {
  if (!cache[name]) {
    if (!BUILD[name]) throw new Error('unknown prop ' + name);
    const g = BUILD[name]();
    cache[name] = g.isBufferGeometry ? g : g.build();
    cache[name].userData.shared = true;
    // the height of the prop, so the shader can darken its foot (cheap contact shading)
    const geo = cache[name];
    geo.computeBoundingBox();
    const n = geo.attributes.position.count;
    geo.setAttribute('aoH', new THREE.BufferAttribute(new Float32Array(n).fill(Math.max(0.2, geo.boundingBox.max.y)), 1));
    if (!INFO[name].noDetail) {
      if (SMOOTH.test(name) && !INFO[name].flat) smoothNormals(geo, ROCK.test(name) ? 30 : 58);
      classify(geo, name);
    }
  }
  return cache[name];
}

export const def = (name, fn, info = {}) => {
  BUILD[name] = fn;
  INFO[name] = { glow: false, cast: true, receive: true, ...info };
};

const _c = new THREE.Color();
const grad = (a, b, y0, y1) => {
  const ca = new THREE.Color(a), cb = new THREE.Color(b);
  return (v) => _c.copy(ca).lerp(cb, clamp((v.y - y0) / (y1 - y0), 0, 1));
};

// ---------------------------------------------------------------- trees
function pineBuilder(v, snow) {
  return () => {
    const b = new GeoBuilder();
    const rng = mulberry32(100 + v * 7 + (snow ? 50 : 0));
    const h = [6.8, 8.2, 9.6][v];
    const r0 = [2.0, 2.3, 2.6][v];
    const dark = [0x1d5a34, 0x1e5846, 0x2b6528][v];
    const light = [0x3f8f4a, 0x3a8a60, 0x58a043][v];
    b.cyl(0, 1.1, 0, 0.17, 0.28, 2.2, 5, 0x5b4030);
    const tiers = 4;
    for (let i = 0; i < tiers; i++) {
      const t = i / tiers;
      const y0 = 1.25 + t * (h - 2.6);
      const r = r0 * (1 - t * 0.74);
      const ch = ((h - 1.25) / tiers) * 1.5;
      const cd = new THREE.Color(dark).lerp(new THREE.Color(light), t * 0.8 + 0.1);
      const cl = new THREE.Color(light).lerp(new THREE.Color(dark), 0.0);
      const snowC = new THREE.Color(0xf2f7ff);
      const snowB = new THREE.Color(0xc9dcf2);
      const col = (vv) => {
        const k = clamp((vv.y - y0) / ch, 0, 1);
        if (snow && k > 0.22 + 0.15 * noise2(vv.x * 3 + i, vv.z * 3)) return _c.copy(snowC).lerp(snowB, 1 - k);
        return _c.copy(cd).lerp(cl, k);
      };
      b.add(new THREE.ConeGeometry(r, ch, 7, 1, true), M(0, y0 + ch / 2, 0, 0, rng() * 6, 0), col);
    }
    return b;
  };
}
for (let v = 0; v < 3; v++) {
  def('pine' + v, pineBuilder(v, false));
  def('snowPine' + v, pineBuilder(v, true));
}

function blobTree(v, canopyDark) {
  return () => {
    const b = new GeoBuilder();
    const rng = mulberry32(900 + v);
    const th = 2.0 + v * 0.5;
    b.cyl(0, th / 2, 0, 0.2, 0.34, th, 6, 0x6b4a32);
    b.cyl(0.35, th * 0.85, 0.1, 0.07, 0.12, 1.2, 4, 0x6b4a32, 0, 0, -0.9);
    const blobs = [
      [0, th + 1.35, 0, 2.2],
      [1.3, th + 0.7, 0.4, 1.5],
      [-1.2, th + 0.9, -0.5, 1.6],
      [0.2, th + 2.4, -0.2, 1.4],
    ];
    for (const [x, y, z, r] of blobs) {
      b.add(new THREE.IcosahedronGeometry(r, 1), M(x, y, z, rng() * 3, rng() * 6, 0, 1, 0.88, 1), (vv) => {
        // slightly darker underneath, but keep the accent marker on top surfaces
        return vv.y < y - r * 0.35 ? _c.setRGB(canopyDark, canopyDark, canopyDark) : _c.set(W);
      });
    }
    return b;
  };
}
def('oak0', blobTree(0, 0.4));
def('oak1', blobTree(1, 0.45));

def('birch', () => {
  const b = new GeoBuilder();
  const rng = mulberry32(31);
  b.cyl(0, 2.6, 0, 0.13, 0.19, 5.2, 6, 0xeeeadf);
  for (let i = 0; i < 7; i++) {
    const y = 0.5 + i * 0.7 + rng() * 0.3;
    b.cyl(0, y, 0, 0.145, 0.15, 0.1, 6, 0x2c2c2c);
  }
  const blobs = [[0, 5.6, 0, 1.5], [0.7, 4.8, 0.3, 1.0], [-0.7, 5.0, -0.3, 1.1]];
  for (const [x, y, z, r] of blobs) {
    b.add(new THREE.IcosahedronGeometry(r, 1), M(x, y, z, rng() * 3, rng() * 6, 0, 0.9, 1.15, 0.9), (vv) => (vv.y < y - r * 0.5 ? _c.setRGB(0.55, 0.55, 0.55) : _c.set(W)));
  }
  return b;
});

def('bush', () => {
  const b = new GeoBuilder();
  const rng = mulberry32(5);
  for (let i = 0; i < 3; i++) {
    const r = 0.5 + rng() * 0.35;
    b.add(new THREE.IcosahedronGeometry(r, 1), M((rng() - 0.5) * 0.9, r * 0.6, (rng() - 0.5) * 0.9, 0, rng() * 6, 0, 1, 0.8, 1), (vv) => (vv.y < 0.08 ? _c.setRGB(0.35, 0.35, 0.35) : _c.set(W)));
  }
  return b;
}, { cast: false });

def('fern', () => {
  const b = new GeoBuilder();
  const n = 6;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU;
    const g = new THREE.ConeGeometry(0.14, 1.1, 3, 1, true);
    g.translate(0, 0.55, 0);
    b.add(g, M(Math.cos(a) * 0.1, 0.0, Math.sin(a) * 0.1, Math.sin(a) * 1.0, a, Math.cos(a) * 0.0 + 0.0), (vv) => (vv.y < 0.3 ? _c.setRGB(0.18, 0.3, 0.12) : _c.set(W)));
  }
  return b;
}, { small: true, cast: false });

def('grass', () => {
  const b = new GeoBuilder();
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * TAU + 0.3;
    const h = 0.55 + (i % 2) * 0.3;
    const g = new THREE.ConeGeometry(0.075, h, 3, 1, true);
    g.translate(0, h / 2, 0);
    b.add(g, M(Math.cos(a) * 0.12, 0, Math.sin(a) * 0.12, Math.sin(a) * 0.28, a, -Math.cos(a) * 0.28), (vv) => (vv.y < h * 0.4 ? _c.setRGB(0.1, 0.22, 0.07) : _c.set(W)));
  }
  return b;
}, { small: true, cast: false, receive: false });

def('flower', () => {
  const b = new GeoBuilder();
  b.cyl(0, 0.22, 0, 0.012, 0.016, 0.44, 3, 0x3b7a2e);
  b.add(new THREE.IcosahedronGeometry(0.1, 0), M(0, 0.46, 0, 0, 0, 0, 1, 0.65, 1), W);
  b.add(new THREE.ConeGeometry(0.07, 0.04, 5), M(0, 0.5, 0), 0xffd24a);
  return b;
}, { small: true, cast: false, receive: false });

def('mushroom', () => {
  const b = new GeoBuilder();
  b.cyl(0, 0.2, 0, 0.07, 0.1, 0.4, 6, 0xf3ead8);
  b.add(new THREE.IcosahedronGeometry(0.28, 1), M(0, 0.42, 0, 0, 0, 0, 1, 0.62, 1), (vv) => (vv.y < 0.4 ? _c.setRGB(0.8, 0.75, 0.65) : _c.set(W)));
  for (let i = 0; i < 4; i++) {
    const a = i * 1.7;
    b.add(new THREE.IcosahedronGeometry(0.045, 0), M(Math.cos(a) * 0.16, 0.56 - Math.abs(Math.cos(a * 1.3)) * 0.04, Math.sin(a) * 0.16), 0xfff7e8);
  }
  return b;
}, { small: true, cast: false });

def('stump', () => {
  const b = new GeoBuilder();
  b.cyl(0, 0.3, 0, 0.35, 0.42, 0.6, 7, 0x6a4a32);
  b.cyl(0, 0.61, 0, 0.33, 0.33, 0.04, 7, 0xc99a62);
  return b;
});

def('log', () => {
  const b = new GeoBuilder();
  b.cyl(0, 0.3, 0, 0.3, 0.3, 3.2, 7, 0x6d4d34, 0, 0, Math.PI / 2);
  b.cyl(1.61, 0.3, 0, 0.27, 0.27, 0.04, 7, 0xd0a56a, 0, 0, Math.PI / 2);
  b.cyl(-1.61, 0.3, 0, 0.27, 0.27, 0.04, 7, 0xd0a56a, 0, 0, Math.PI / 2);
  return b;
});

// ---------------------------------------------------------------- rocks
function rockBuilder(v, base, top) {
  return () => {
    const g = new THREE.IcosahedronGeometry(1, v === 2 ? 2 : 1);
    const P = g.attributes.position;
    for (let i = 0; i < P.count; i++) {
      const x = P.getX(i), y = P.getY(i), z = P.getZ(i);
      const k = 0.78 + 0.34 * (noise2(x * 1.9 + v * 7, z * 1.9 + y * 1.6) * 0.5 + 0.5) + 0.12 * noise2(x * 5 + v, y * 5 - z * 3);
      P.setXYZ(i, x * k, y * k * 0.78, z * k * (v === 1 ? 1.35 : 1));
    }
    const b = new GeoBuilder();
    const cb = new THREE.Color(base), ct = new THREE.Color(top);
    b.add(g, M(0, 0.28, 0), (vv) => _c.copy(cb).lerp(ct, clamp((vv.y + 0.3) / 1.1, 0, 1)));
    return b;
  };
}
def('rock0', rockBuilder(0, 0x6f716d, 0x9a9c96));
def('rock1', rockBuilder(1, 0x75706a, 0xa29c92));
def('rock2', rockBuilder(2, 0x686a70, 0x9496a0));
def('rockSnow', rockBuilder(0, 0x6a7088, 0xf0f6ff));
def('rockRed', rockBuilder(1, 0x9a4a2c, 0xd9794a));
def('rockCoast', rockBuilder(2, 0x5f6670, 0x9aa0a8));
def('rockMoss', rockBuilder(0, 0x3c4a40, 0x6a7a68));
// jelly-bean/gumdrop style rock in accent colours
def('bean', () => {
  const g = new THREE.IcosahedronGeometry(1, 1);
  const b = new GeoBuilder();
  b.add(g, M(0, 0.4, 0, 0, 0, 0, 1.3, 0.8, 0.85), (vv) => (vv.y < 0 ? _c.setRGB(0.6, 0.6, 0.6) : _c.set(W)));
  return b;
});

// ---------------------------------------------------------------- buildings of the countryside
function prism(b, x0, x1, z0, z1, yEave, yRidge, color) {
  // gable roof along x, ridge at z centre
  const zm = (z0 + z1) / 2;
  b.quad([x0, yEave, z0], [x1, yEave, z0], [x1, yRidge, zm], [x0, yRidge, zm], color);
  b.quad([x1, yEave, z1], [x0, yEave, z1], [x0, yRidge, zm], [x1, yRidge, zm], color);
  b.tri([x0, yEave, z1], [x0, yEave, z0], [x0, yRidge, zm], color);
  b.tri([x1, yEave, z0], [x1, yEave, z1], [x1, yRidge, zm], color);
}

def('cabin', () => {
  const b = new GeoBuilder();
  for (let i = 0; i < 6; i++) {
    const c = i % 2 ? 0x7a5232 : 0x6a4529;
    b.box(-2.6, i * 0.42, -2.0, 2.6, (i + 1) * 0.42, 2.0, c);
  }
  b.box(-2.7, 2.52, -2.1, 2.7, 2.62, 2.1, 0x4b3322);
  prism(b, -2.9, 2.9, -2.4, 2.4, 2.55, 4.1, W);
  b.box(-1.0, 0, 2.0, -0.1, 1.9, 2.06, 0x3b281c);
  b.box(0.7, 1.0, 2.0, 1.7, 1.8, 2.06, 0xffe0a0);
  b.box(1.7, 2.0, -1.2, 2.4, 4.6, -0.5, 0x6d6a66);
  return b;
});
def('cabinWin', () => {
  const b = new GeoBuilder();
  b.box(0.75, 1.05, 2.07, 1.65, 1.75, 2.09, 0xffd98a);
  b.box(-2.62, 1.05, -0.5, -2.58, 1.75, 0.5, 0xffd98a);
  return b;
}, { glow: true, cast: false, receive: false });

def('barn', () => {
  const b = new GeoBuilder();
  b.box(-4, 0, -3, 4, 3.4, 3, W);
  prism(b, -4.3, 4.3, -3.4, 3.4, 3.3, 6.2, 0x59443a);
  b.box(-1.3, 0, 3.0, 1.3, 2.7, 3.06, 0xf3efe6);
  b.box(-1.3, 0, 3.0, -1.2, 2.7, 3.08, 0xf3efe6);
  b.quad([-1.3, 0, 3.07], [1.3, 2.7, 3.07], [1.2, 2.7, 3.07], [-1.4, 0, 3.07], 0xf3efe6);
  b.quad([1.3, 0, 3.07], [-1.3, 2.7, 3.07], [-1.2, 2.7, 3.07], [1.4, 0, 3.07], 0xf3efe6);
  return b;
});

def('pumpkin', () => {
  const b = new GeoBuilder();
  b.add(new THREE.IcosahedronGeometry(0.42, 1), M(0, 0.3, 0, 0, 0, 0, 1.15, 0.8, 1.15), (vv) => (vv.y < 0.02 ? _c.setRGB(0.6, 0.35, 0.1) : _c.set(W)));
  b.cyl(0, 0.62, 0, 0.04, 0.06, 0.16, 4, 0x4f6b2a);
  return b;
}, { small: true, cast: false });

def('haystack', () => {
  const b = new GeoBuilder();
  b.cyl(0, 0.9, 0, 1.25, 1.35, 1.8, 8, 0xd8b04a);
  b.cone(0, 2.0, 0, 1.3, 1.0, 8, 0xc99c3c);
  return b;
});

def('leafPile', () => {
  const b = new GeoBuilder();
  b.add(new THREE.IcosahedronGeometry(0.7, 1), M(0, 0.1, 0, 0, 0, 0, 1.5, 0.45, 1.3), (vv) => (vv.y < -0.1 ? _c.setRGB(0.4, 0.3, 0.1) : _c.set(W)));
  return b;
}, { small: true, cast: false });

def('fence', () => {
  const b = new GeoBuilder();
  for (let i = 0; i < 3; i++) b.box(-1.5 + i * 1.5 - 0.06, 0, -0.06, -1.5 + i * 1.5 + 0.06, 1.0, 0.06, 0x7d5a38);
  b.box(-1.5, 0.7, -0.03, 1.5, 0.78, 0.03, 0x8a6642);
  b.box(-1.5, 0.35, -0.03, 1.5, 0.43, 0.03, 0x8a6642);
  return b;
}, { cast: false });
