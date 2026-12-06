// Props for Neon Metropolis (zone 6) and Hollow Hallow (zone 7).
import * as THREE from 'three';
import { GeoBuilder, M, mulberry32, noise2, clamp, TAU, HDR } from './util.js';
import { def, W, patch, propUniforms } from './props.js';
import { C, mix, ico, tube, ribbon, tri2, PI } from './propkit.js';

// ================================================================== materials

/** Towers: instanced boxes scaled to size; a shader paints windows, a lit-window glow and a neon roof band. */
const HASH = `
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
`;
export const towerMaterial = (() => {
  const mat = patch(new THREE.MeshLambertMaterial({ vertexColors: true }));
  const base = mat.onBeforeCompile;
  mat.onBeforeCompile = (sh, r) => {
    base(sh, r);
    sh.uniforms.uLamp = propUniforms.uLamp;
    sh.uniforms.uHdr = HDR;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vLocal;\nvarying vec3 vNrm;\nvarying vec2 vSeed;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vec3 isc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
        vLocal = position * isc;
        vNrm = normal;
        vSeed = vec2(floor(mod(instanceMatrix[3].x * 0.173 + instanceMatrix[3].z * 0.311, 251.0)), isc.y);`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uLamp;\nuniform float uHdr;\nvarying vec3 vLocal;\nvarying vec3 vNrm;\nvarying vec2 vSeed;' + HASH)
      .replace('diffuseColor.rgb *= mix(vColor.rgb, vAccent, vAccentMask);', `diffuseColor.rgb *= mix(vColor.rgb, vAccent, vAccentMask);
        vec3 winGlow = vec3(0.0);
        float sideFace = step(abs(vNrm.y), 0.5);
        if (sideFace > 0.5) {
          float hh = vSeed.y;
          float across = abs(vNrm.x) > 0.5 ? vLocal.z : vLocal.x;
          vec2 cell = vec2(across / 2.7, vLocal.y / 3.6);
          vec2 id = floor(cell);
          vec2 f = fract(cell);
          float body = step(4.2, vLocal.y) * step(vLocal.y, hh - 2.2);
          float pane = step(0.2, f.x) * step(f.x, 0.8) * step(0.26, f.y) * step(f.y, 0.78) * body;
          vec3 nq = floor(vNrm + 0.5);
          float sd = floor(vSeed.x + 0.5);
          float rnd = h21(id + sd * 3.7 + nq.x * 5.0 + nq.z * 11.0);
          float lit = step(1.0 - (0.16 + 0.5 * uLamp), rnd);
          float tone = h21(id * 1.7 + sd);
          vec3 wc = tone < 0.5 ? vec3(1.0, 0.68, 0.28) : (tone < 0.72 ? vec3(0.2, 0.78, 1.0) : (tone < 0.88 ? vec3(1.0, 0.28, 0.72) : vec3(0.42, 1.0, 0.52)));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.03, 0.045, 0.085), pane * (1.0 - lit) * 0.92);
          winGlow = wc * pane * lit * (0.3 + 0.55 * uLamp);
          // neon band under the parapet
          float band = step(hh - 1.5, vLocal.y) * step(vLocal.y, hh - 0.95);
          float ph = h21(vec2(sd, 3.1));
          vec3 nc = ph < 0.34 ? vec3(1.0, 0.2, 0.7) : (ph < 0.67 ? vec3(0.2, 0.85, 1.0) : vec3(1.0, 0.6, 0.15));
          float on = step(0.35, h21(vec2(sd, 9.7)));
          winGlow += nc * band * on * (0.5 + 0.9 * uLamp);
          // street glow washes the lower facade so towers read as colour, not black
          float up = 1.0 - smoothstep(0.0, hh, vLocal.y);
          winGlow += diffuseColor.rgb * (0.12 + 0.55 * up) * uLamp * (1.0 - pane);
          // dark podium
          diffuseColor.rgb *= mix(0.6, 1.0, step(3.4, vLocal.y));
        }`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n        totalEmissiveRadiance += winGlow;')
      .replace('#include <colorspace_fragment>', '#include <colorspace_fragment>\n        gl_FragColor.rgb += winGlow * 1.5 * uHdr;');
  };
  mat.customProgramCacheKey = () => 'tower-v2';
  return mat;
})();

/** Floating / swaying material for ghosts and wisps. */
function animMat(base, key, bob, sway, hs) {
  const mat = patch(base);
  const prev = mat.onBeforeCompile;
  mat.onBeforeCompile = (sh, r) => {
    prev(sh, r);
    sh.uniforms.uTime = propUniforms.uTime;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uTime;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        float ph = instanceMatrix[3].x * 0.37 + instanceMatrix[3].z * 0.23;
        float lowK = 1.0 - clamp(position.y / ${hs.toFixed(2)}, 0.0, 1.0);
        transformed.y += sin(uTime * 1.4 + ph) * ${bob.toFixed(2)};
        transformed.x += sin(uTime * 2.3 + position.y * 2.0 + ph) * ${sway.toFixed(2)} * lowK;
        transformed.z += cos(uTime * 1.9 + position.y * 1.6 + ph) * ${sway.toFixed(2)} * lowK;`);
  };
  mat.customProgramCacheKey = () => key;
  return mat;
}
const ghostMat = animMat(new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.8, depthWrite: false }), 'ghost-v1', 0.22, 0.12, 2.6);
const wispMat = animMat(new THREE.MeshBasicMaterial({ vertexColors: true }), 'wisp-v1', 0.3, 0.0, 1.0);

// ================================================================== Neon Metropolis

def('tower', () => {
  const b = new GeoBuilder();
  b.box(-0.5, 0, -0.5, 0.5, 1, 0.5, { side: W, top: 0x39334f, bottom: 0x111018 });
  return b;
}, { mat: towerMaterial });
def('towerStep', () => {
  const b = new GeoBuilder();
  b.box(-0.5, 0, -0.5, 0.5, 0.62, 0.5, { side: W, top: 0x39334f, bottom: 0x111018 });
  b.box(-0.34, 0.62, -0.34, 0.34, 1, 0.34, { side: W, top: 0x39334f, bottom: 0x111018 });
  return b;
}, { mat: towerMaterial });
def('towerCrown', () => {
  const b = new GeoBuilder();
  b.box(-0.5, 0, -0.5, 0.5, 0.8, 0.5, { side: W, top: 0x39334f, bottom: 0x111018 });
  b.box(-0.26, 0.8, -0.26, 0.26, 1, 0.26, { side: W, top: 0x39334f, bottom: 0x111018 });
  return b;
}, { mat: towerMaterial });

def('antenna', () => {
  const b = new GeoBuilder();
  b.cyl(0, 3.5, 0, 0.12, 0.2, 7, 5, 0x6a6a82);
  b.cyl(0, 2.5, 0, 0.04, 0.04, 3, 4, 0x6a6a82, 0, 0, PI / 2);
  b.box(-0.9, 5.2, -0.04, 0.9, 5.3, 0.04, 0x6a6a82);
  return b;
}, { cast: false });
def('antennaLamp', () => {
  const b = new GeoBuilder();
  b.add(ico(0.32, 0), M(0, 7.2, 0), 0xff3d3d);
  return b;
}, { glow: true, cast: false, receive: false });

def('roofTank', () => {
  const b = new GeoBuilder();
  b.cyl(0, 2.4, 0, 1.5, 1.5, 2.4, 8, 0x7a6a62);
  b.cone(0, 4.1, 0, 1.7, 1.0, 8, 0x5a4a44);
  for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) b.beam([x, 0, z], [x * 0.9, 1.2, z * 0.9], 0.12, 0.12, 0x4a4a58);
  return b;
}, { cast: false });
def('acUnit', () => {
  const b = new GeoBuilder();
  b.box(-1.2, 0, -0.8, 1.2, 1.1, 0.8, 0x8a8a9c);
  b.cyl(-0.5, 1.15, 0, 0.5, 0.5, 0.06, 10, 0x3a3a48);
  b.cyl(0.6, 1.15, 0, 0.4, 0.4, 0.06, 10, 0x3a3a48);
  return b;
}, { cast: false, small: true });

def('billboard', () => {
  const b = new GeoBuilder();
  b.box(-4.2, 3.0, -0.25, 4.2, 8.0, 0.25, 0x15131f);
  for (const x of [-3, 3]) b.box(x - 0.15, 0, -0.15, x + 0.15, 3.1, 0.15, 0x2a2838);
  return b;
}, { cast: false });
def('billboardGlow', () => {
  const b = new GeoBuilder();
  const dark = 0.12;
  b.box(-3.9, 3.3, 0.25, 3.9, 7.7, 0.32, W);
  for (const y of [4.1, 5.3, 6.5]) b.box(-3.2, y, 0.32, 3.2 - (y > 6 ? 2 : 0), y + 0.55, 0.36, new THREE.Color(0.02, 0.02, 0.05));
  return b;
}, { glow: true, cast: false, receive: false });

def('streetLamp', () => {
  const b = new GeoBuilder();
  b.cyl(0, 3.0, 0, 0.09, 0.14, 6.0, 6, 0x4a4a5c);
  b.beam([0, 5.9, 0], [1.3, 6.2, 0], 0.1, 0.1, 0x4a4a5c);
  return b;
}, { cast: false, small: true });
def('streetLampGlow', () => {
  const b = new GeoBuilder();
  b.box(1.0, 6.05, -0.22, 1.7, 6.17, 0.22, 0xfff0c8);
  return b;
}, { glow: true, cast: false, receive: false, small: true });

def('car', () => {
  const b = new GeoBuilder();
  b.box(-0.9, 0.3, -2.1, 0.9, 0.95, 2.1, W);
  b.box(-0.78, 0.95, -1.0, 0.78, 1.45, 1.1, 0x151a28);
  for (const sx of [-1, 1]) for (const z of [-1.3, 1.3]) b.cyl(sx * 0.88, 0.32, z, 0.33, 0.33, 0.24, 8, 0x15151a, 0, 0, PI / 2);
  return b;
}, { cast: false, small: true });
def('carLights', () => {
  const b = new GeoBuilder();
  for (const sx of [-1, 1]) {
    b.box(sx * 0.6 - 0.15, 0.55, 2.1, sx * 0.6 + 0.15, 0.75, 2.14, 0xfff2c0);
    b.box(sx * 0.6 - 0.16, 0.6, -2.14, sx * 0.6 + 0.16, 0.72, -2.1, 0xff2a2a);
  }
  return b;
}, { glow: true, cast: false, receive: false, small: true });

def('neonTree', () => {
  const b = new GeoBuilder();
  b.cyl(0, 1.1, 0, 0.12, 0.2, 2.2, 5, 0x2a2240);
  [[0, 3.1, 0, 1.3], [0.7, 2.5, 0.3, 0.8], [-0.7, 2.7, -0.2, 0.9]].forEach(([x, y, z, r]) => b.add(ico(r, 1), M(x, y, z), W));
  return b;
}, { glow: true, cast: false, receive: false });

def('neonRing', () => {
  const b = new GeoBuilder();
  b.add(new THREE.TorusGeometry(16, 0.55, 5, 28), M(0, 0, 0), W);
  b.add(new THREE.TorusGeometry(12.5, 0.3, 5, 28), M(0, 0, 0), 0xe6e0ff);
  return b;
}, { glow: true, cast: false, receive: false, keep: true });

def('needle', () => {
  const b = new GeoBuilder();
  const steel = 0x8a86a6;
  b.cyl(0, 52, 0, 1.4, 2.6, 104, 8, steel);
  b.cyl(0, 3, 0, 4.2, 5.4, 6, 8, 0x5a566e);
  b.add(ico(1, 1), M(0, 108, 0, 0, 0, 0, 13, 3.2, 13), steel);
  b.cyl(0, 111.6, 0, 7, 11, 0.8, 12, 0x2a2840);
  b.cyl(0, 114, 0, 3.0, 4.0, 4.5, 10, 0x55527a);
  b.cyl(0, 124, 0, 0.18, 0.5, 18, 5, steel);
  return b;
}, { keep: true });
def('needleGlow', () => {
  const b = new GeoBuilder();
  b.cyl(0, 108.2, 0, 11.6, 11.6, 0.9, 16, 0x66e0ff);
  b.cyl(0, 105.6, 0, 8.5, 8.5, 0.4, 16, 0xff5ad0);
  b.add(ico(0.9, 0), M(0, 133.5, 0), 0xff3d3d);
  return b;
}, { glow: true, cast: false, receive: false, keep: true });

def('ferrisFrame', () => {
  const b = new GeoBuilder();
  const steel = 0x6a6688;
  const hub = 27;
  for (const sz of [-3, 3]) {
    b.beam([-13, 0, sz], [0, hub, sz], 1.1, 1.1, steel);
    b.beam([13, 0, sz], [0, hub, sz], 1.1, 1.1, steel);
    b.beam([-9.6, 6, sz], [9.6, 6, sz], 0.7, 0.7, steel);
  }
  b.beam([0, hub, -3.4], [0, hub, 3.4], 1.4, 1.4, 0x3a3858);
  b.box(-15, 0, -4.5, 15, 1.0, 4.5, 0x2e2c44);
  return b;
}, { keep: true });
def('ferrisWheel', () => {
  const b = new GeoBuilder();
  const hub = 27, R = 22;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * TAU;
    for (const sz of [-1.6, 1.6]) b.beam([0, hub, sz], [Math.cos(a) * R, hub + Math.sin(a) * R, sz], 0.28, 0.28, 0x7a769a);
    const gx = Math.cos(a) * R, gy = hub + Math.sin(a) * R;
    b.box(gx - 1.4, gy - 3.0, -1.7, gx + 1.4, gy - 0.4, 1.7, W);
    b.box(gx - 1.5, gy - 0.5, -1.8, gx + 1.5, gy - 0.2, 1.8, 0x2a2840);
    b.beam([gx, gy - 0.4, -1.5], [gx, gy, -1.5], 0.1, 0.1, 0x7a769a);
    b.beam([gx, gy - 0.4, 1.5], [gx, gy, 1.5], 0.1, 0.1, 0x7a769a);
  }
  return b;
}, { keep: true });
def('ferrisGlow', () => {
  const b = new GeoBuilder();
  const hub = 27, R = 22;
  for (const sz of [-1.6, 1.6]) b.add(new THREE.TorusGeometry(R, 0.4, 4, 40), M(0, hub, sz), sz < 0 ? 0xff5ad0 : 0x66e0ff);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * TAU;
    b.add(ico(0.45, 0), M(Math.cos(a) * R, hub + Math.sin(a) * R, 0), [0xffd23a, 0xff5ad0, 0x66e0ff][i % 3]);
  }
  b.add(ico(1.3, 1), M(0, hub, 0), 0xffe6a0);
  return b;
}, { glow: true, cast: false, receive: false, keep: true });

// ================================================================== Hollow Hallow

function deadTree(v) {
  return () => {
    const b = new GeoBuilder();
    const rng = mulberry32(700 + v);
    const H = [6.2, 8.4, 4.6][v];
    const bend = [0.7, 1.4, 0.4][v];
    const trunk = [], rad = [];
    for (let i = 0; i <= 5; i++) {
      const t = i / 5;
      trunk.push([bend * Math.sin(t * 3.1) * 0.5, H * t, bend * 0.4 * Math.sin(t * 5.3)]);
      rad.push(0.42 * (1 - t * 0.78) + 0.05);
    }
    tube(b, trunk, rad, 6, W, false);
    const branches = [4, 6, 3][v];
    for (let k = 0; k < branches; k++) {
      const t = 0.35 + (k / branches) * 0.6;
      const p = trunk[Math.min(5, Math.floor(t * 5))];
      const a = k * 2.4 + rng();
      const len = (1.6 + rng() * 1.8) * (1.15 - t * 0.55);
      const dx = Math.cos(a), dz = Math.sin(a);
      const p1 = [p[0] + dx * len * 0.5, p[1] + len * 0.45, p[2] + dz * len * 0.5];
      const p2 = [p1[0] + dx * len * 0.5, p1[1] + len * 0.5, p1[2] + dz * len * 0.5];
      tube(b, [p, p1, p2], [0.14, 0.1, 0.04], 5, W, true);
      const q = [p1[0] + dx * len * 0.35 - dz * 0.4, p1[1] + len * 0.55, p1[2] + dz * len * 0.35 + dx * 0.4];
      tube(b, [p1, q], [0.08, 0.025], 4, W, true);
    }
    return b;
  };
}
for (let v = 0; v < 3; v++) def('deadTree' + v, deadTree(v));

def('willow', () => {
  const b = new GeoBuilder();
  const rng = mulberry32(81);
  tube(b, [[0, 0, 0], [0.3, 1.8, 0.1], [-0.1, 3.4, 0], [0.2, 4.4, 0]], [0.55, 0.42, 0.32, 0.28], 6, 0x5a4a52, false);
  b.add(ico(2.6, 1), M(0.2, 5.0, 0, 0, 0, 0, 1, 0.5, 1), W);
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * TAU + rng() * 0.3;
    const r0 = 1.6 + rng() * 1.5;
    const len = 3.2 + rng() * 1.8;
    const p0 = [0.2 + Math.cos(a) * r0, 4.9, Math.sin(a) * r0];
    const p1 = [p0[0] + Math.cos(a) * 0.5, p0[1] - len * 0.5, p0[2] + Math.sin(a) * 0.5];
    const p2 = [p1[0] + Math.cos(a) * 0.15, p0[1] - len, p1[2] + Math.sin(a) * 0.15];
    ribbon(b, [p0, p1, p2], (t) => 0.42 * (1 - t * 0.85), [-Math.sin(a), 0, Math.cos(a)], W, W);
  }
  return b;
});

function tomb(v) {
  return () => {
    const b = new GeoBuilder();
    const moss = 0x4f6a4a;
    if (v === 0) {
      b.box(-0.55, 0, -0.14, 0.55, 1.1, 0.14, W);
      b.add(new THREE.CylinderGeometry(0.55, 0.55, 0.28, 10, 1, false, 0, PI), M(0, 1.1, 0, PI / 2, 0, PI / 2), W);
      b.box(-0.7, 0, -0.4, 0.7, 0.14, 0.4, moss);
    } else if (v === 1) {
      b.box(-0.18, 0, -0.14, 0.18, 1.7, 0.14, W);
      b.box(-0.55, 1.05, -0.14, 0.55, 1.4, 0.14, W);
      b.box(-0.6, 0, -0.5, 0.6, 0.16, 0.5, moss);
    } else if (v === 2) {
      b.add(new THREE.CylinderGeometry(0.2, 0.36, 2.1, 4), M(0, 1.15, 0, 0, PI / 4, 0), W);
      b.add(new THREE.ConeGeometry(0.2, 0.4, 4), M(0, 2.4, 0, 0, PI / 4, 0), W);
      b.box(-0.55, 0, -0.55, 0.55, 0.3, 0.55, moss);
    } else {
      b.box(-0.5, 0, -0.1, 0.5, 0.8, 0.1, W);
      b.box(-0.45, 0, -0.4, 0.45, 0.1, 0.5, moss);
      b.box(-0.35, 0.02, 0.2, 0.35, 0.18, 1.3, 0x6a6674);
    }
    return b;
  };
}
for (let v = 0; v < 4; v++) def('tomb' + v, tomb(v), { small: false });

def('crypt', () => {
  const b = new GeoBuilder();
  const stone = W, dark = 0x2a2634;
  b.box(-3.2, 0, -3.6, 3.2, 3.8, 3.4, stone);
  b.box(-3.5, 3.8, -3.9, 3.5, 4.2, 3.7, 0x6a667a);
  b.tri([-3.3, 4.2, 3.7], [3.3, 4.2, 3.7], [0, 5.9, 3.7], stone);
  b.tri([3.3, 4.2, -3.9], [-3.3, 4.2, -3.9], [0, 5.9, -3.9], stone);
  b.quad([-3.5, 4.2, -3.9], [-3.5, 4.2, 3.7], [0, 5.9, 3.7], [0, 5.9, -3.9], 0x4a4658);
  b.quad([3.5, 4.2, 3.7], [3.5, 4.2, -3.9], [0, 5.9, -3.9], [0, 5.9, 3.7], 0x3e3a4e);
  b.box(-1.0, 0, 3.35, 1.0, 2.9, 3.45, dark);
  for (const x of [-2.4, -1.4, 1.4, 2.4]) b.cyl(x, 1.9, 3.75, 0.22, 0.22, 3.8, 6, 0x9a96a8);
  b.box(-3.0, 0, 3.4, 3.0, 0.25, 4.4, 0x6a667a);
  b.add(ico(0.35, 0), M(0, 6.2, 3.7), 0x9a96a8);
  return b;
});
def('cryptGlow', () => {
  const b = new GeoBuilder();
  b.box(-0.8, 0.1, 3.4, 0.8, 2.7, 3.47, 0x6dffb0);
  return b;
}, { glow: true, cast: false, receive: false });

def('ironFence', () => {
  const b = new GeoBuilder();
  const iron = 0x6a667a;
  b.box(-2.0, 0.35, -0.04, 2.0, 0.5, 0.04, iron);
  b.box(-2.0, 1.05, -0.04, 2.0, 1.2, 0.04, iron);
  for (let i = 0; i < 12; i++) {
    const x = -1.95 + i * (3.9 / 11);
    b.box(x - 0.03, 0, -0.03, x + 0.03, 1.35, 0.03, iron);
    b.cone(x, 1.45, 0, 0.06, 0.2, 4, iron);
  }
  for (const x of [-2.0, 2.0]) {
    b.box(x - 0.1, 0, -0.1, x + 0.1, 1.7, 0.1, 0x5a566a);
    b.add(ico(0.12, 0), M(x, 1.8, 0), 0x5a566a);
  }
  return b;
}, { cast: false, small: true });

def('jackOLantern', () => {
  const b = new GeoBuilder();
  b.add(ico(0.7, 1), M(0, 0.55, 0, 0, 0, 0, 1.15, 0.85, 1.0), W);
  b.cyl(0.02, 1.15, 0, 0.06, 0.1, 0.25, 5, 0x3a5a2a);
  return b;
}, { small: true });
def('jackGlow', () => {
  const b = new GeoBuilder();
  const y = 0.62;
  const g = 0xffc43a;
  b.tri([-0.4, y + 0.08, 0.98], [-0.14, y + 0.08, 1.02], [-0.27, y + 0.32, 1.0], g);
  b.tri([0.14, y + 0.08, 1.02], [0.4, y + 0.08, 0.98], [0.27, y + 0.32, 1.0], g);
  b.quad([-0.35, y - 0.3, 0.97], [0.35, y - 0.3, 0.97], [0.3, y - 0.12, 1.0], [-0.3, y - 0.12, 1.0], g);
  return b;
}, { glow: true, cast: false, receive: false, small: true });

def('ghost', () => {
  const b = new GeoBuilder();
  const H = 2.2;
  // bell body: dome + skirt with wavy hem
  b.add(new THREE.SphereGeometry(0.62, 10, 6, 0, TAU, 0, PI / 2), M(0, 1.45, 0, 0, 0, 0, 1, 1.05, 1), W);
  const skirt = new THREE.CylinderGeometry(0.62, 0.78, 1.25, 10, 2, true);
  const P = skirt.attributes.position;
  for (let i = 0; i < P.count; i++) {
    if (P.getY(i) < -0.4) {
      const a = Math.atan2(P.getZ(i), P.getX(i));
      P.setY(i, P.getY(i) - 0.28 * (0.5 + 0.5 * Math.cos(a * 4)));
    }
  }
  b.add(skirt, M(0, 0.85, 0), W);
  for (const s of [-1, 1]) {
    b.add(ico(0.1, 0), M(s * 0.2, 1.6, 0.54, 0, 0, 0, 1, 1.5, 0.6), 0x101018);
    b.beam([s * 0.6, 1.1, 0.1], [s * 0.95, 1.3 + (s > 0 ? 0.25 : -0.1), 0.35], 0.16, 0.16, W);
  }
  b.add(ico(0.1, 0), M(0, 1.28, 0.58, 0, 0, 0, 1.4, 1.0, 0.6), 0x101018);
  void H;
  return b;
}, { mat: ghostMat, cast: false, receive: false });

def('hauntedMansion', () => {
  const b = new GeoBuilder();
  const wall = 0x6d6882, slate = 0x35324a, wood = 0x4a3f4e;
  b.box(-9, -6, -6, 9, 0.1, 6, 0x5a566a);                // foundation reaching down the slope
  b.box(-8, 0, -5.5, 8, 7.5, 5.5, wall);
  b.box(-7, 7.5, -5, 7, 11.8, 5, 0x77728e);
  // roofs (steep gables)
  const gable = (x0, x1, y, hw, z0, z1, hgt, col) => {
    b.quad([x0, y, z0 - hw], [x0, y, z1 + hw], [x0, y + hgt, (z0 + z1) / 2], [x0, y + hgt, (z0 + z1) / 2], col);
  };
  void gable;
  const roofA = [[-8.6, 7.5, -5.9], [8.6, 7.5, -5.9], [0, 10.4, 0], [8.6, 7.5, 5.9], [-8.6, 7.5, 5.9]];
  b.tri(roofA[0], roofA[1], roofA[2], slate);
  b.tri(roofA[1], roofA[3], roofA[2], 0x2c2a3e);
  b.tri(roofA[3], roofA[4], roofA[2], slate);
  b.tri(roofA[4], roofA[0], roofA[2], 0x2c2a3e);
  const roofB = [[-7.6, 11.8, -5.4], [7.6, 11.8, -5.4], [7.6, 11.8, 5.4], [-7.6, 11.8, 5.4]];
  b.quad(roofB[0], roofB[3], [-7.6, 15.6, 0], [-7.6, 15.6, 0], slate);
  b.tri(roofB[3], roofB[2], [0, 16.4, 0], slate);
  b.tri(roofB[2], roofB[1], [0, 16.4, 0], 0x2c2a3e);
  b.tri(roofB[1], roofB[0], [0, 16.4, 0], slate);
  b.tri(roofB[0], roofB[3], [0, 16.4, 0], 0x2c2a3e);
  // tower
  b.box(-2.6, 0, 5.2, 2.6, 17.5, 9.6, wall);
  b.cone(0, 21.2, 7.4, 4.2, 7.4, 4, slate, 0, PI / 4, 0);
  b.cyl(0, 25.9, 7.4, 0.06, 0.06, 2.6, 4, 0x2a283a);
  // porch
  b.box(-4, 0, 9.6, 4, 0.3, 12.2, 0x5a566a);
  for (const x of [-3.5, -1.2, 1.2, 3.5]) b.cyl(x, 2.0, 11.7, 0.22, 0.22, 3.8, 6, 0x8a869c);
  b.box(-4.2, 3.9, 9.4, 4.2, 4.4, 12.4, wood);
  b.box(-1.0, 0.3, 9.55, 1.0, 3.2, 9.65, 0x1c1826);
  // chimneys
  for (const x of [-5.5, 5.2]) b.box(x - 0.7, 8.5, -2.5, x + 0.7, 13.2, -1.2, 0x4a4660);
  // bay windows frame
  for (const x of [-6, 6]) b.box(x - 1.4, 0, 5.4, x + 1.4, 4.2, 6.8, wall);
  return b;
}, { keep: true });
def('mansionGlow', () => {
  const b = new GeoBuilder();
  const y = 0xffd36a, g = 0x8dffb0;
  for (const x of [-6, 6]) for (const yy of [1.3, 5.2]) b.box(x - 0.6, yy, 5.53 + (yy < 2 ? 1.3 : 0), x + 0.6, yy + 1.7, 5.57 + (yy < 2 ? 1.3 : 0), yy < 2 ? y : g);
  for (const x of [-3.2, 3.2]) b.box(x - 0.6, 3.0, 5.52, x + 0.6, 5.0, 5.56, y);
  for (const x of [-4.6, 0, 4.6]) b.box(x - 0.55, 8.6, 5.02, x + 0.55, 10.6, 5.06, g);
  b.box(-0.7, 12.4, 9.55, 0.7, 14.4, 9.61, 0xffe39a);
  b.box(-0.7, 7.0, 9.62, 0.7, 9.0, 9.66, y);
  b.add(ico(0.9, 1), M(0, 16.0, 9.6), 0xb8ffd0);
  return b;
}, { glow: true, cast: false, receive: false, keep: true });

def('glowShroom', () => {
  const b = new GeoBuilder();
  b.cyl(0, 0.45, 0, 0.1, 0.16, 0.9, 6, 0xcfe8de);
  b.add(new THREE.SphereGeometry(0.6, 10, 5, 0, TAU, 0, PI / 2), M(0, 0.85, 0, 0, 0, 0, 1, 0.75, 1), W);
  for (let i = 0; i < 5; i++) {
    const a = i * 1.7;
    b.add(ico(0.07, 0), M(Math.cos(a) * 0.34, 1.12 - i * 0.04, Math.sin(a) * 0.34), 0xe6fff2);
  }
  return b;
}, { glow: true, cast: false, receive: false, small: true });

def('lanternPost', () => {
  const b = new GeoBuilder();
  const iron = 0x6a667a;
  b.cyl(0, 1.5, 0, 0.07, 0.12, 3.0, 6, iron);
  b.cyl(0, 0.2, 0, 0.2, 0.28, 0.4, 6, iron);
  tube(b, [[0, 2.9, 0], [0.3, 3.35, 0], [0.8, 3.45, 0], [1.1, 3.25, 0]], [0.05, 0.05, 0.04, 0.04], 4, iron, true);
  b.box(0.92, 2.55, -0.18, 1.28, 2.68, 0.18, iron);
  b.box(0.92, 2.68, -0.02, 1.28, 3.25, 0.02, iron);
  b.cone(1.1, 3.2, 0, 0.28, 0.28, 4, iron, 0, PI / 4, 0);
  return b;
}, { cast: false, small: true });
def('lanternGlow', () => {
  const b = new GeoBuilder();
  b.box(0.95, 2.7, -0.15, 1.25, 3.1, 0.15, 0xffc65a);
  return b;
}, { glow: true, cast: false, receive: false, small: true });

def('cauldron', () => {
  const b = new GeoBuilder();
  b.add(ico(0.9, 1), M(0, 0.85, 0, 0, 0, 0, 1, 0.78, 1), 0x2e2c3a);
  b.cyl(0, 1.5, 0, 0.78, 0.7, 0.14, 10, 0x1e1c28);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU + 0.5;
    b.beam([Math.cos(a) * 0.6, 0.5, Math.sin(a) * 0.6], [Math.cos(a) * 0.95, 0, Math.sin(a) * 0.95], 0.12, 0.12, 0x1e1c28);
  }
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * TAU;
    b.beam([Math.cos(a) * 0.7, 0.1, Math.sin(a) * 0.7], [Math.cos(a + 0.5) * 0.2, 0.25, Math.sin(a + 0.5) * 0.2], 0.12, 0.12, 0x5a4030);
  }
  return b;
}, { small: true });
def('cauldronGlow', () => {
  const b = new GeoBuilder();
  b.cyl(0, 1.52, 0, 0.64, 0.64, 0.05, 10, 0x6dff7a);
  b.add(ico(0.12, 0), M(0.2, 1.65, 0.1), 0xb8ffb0);
  b.add(ico(0.09, 0), M(-0.25, 1.75, -0.05), 0xb8ffb0);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * TAU + 0.8;
    b.cone(Math.cos(a) * 0.6, 0.28, Math.sin(a) * 0.6, 0.12, 0.45, 4, i & 1 ? 0xff7a1a : 0xffc43a);
  }
  return b;
}, { glow: true, cast: false, receive: false, small: true });

def('scarecrow', () => {
  const b = new GeoBuilder();
  const wood = 0x7a5e44;
  b.cyl(0, 1.4, 0, 0.05, 0.07, 2.8, 5, wood);
  b.cyl(0, 2.05, 0, 0.045, 0.045, 2.0, 5, wood, 0, 0, PI / 2);
  b.add(new THREE.ConeGeometry(0.45, 1.2, 6), M(0, 1.9, 0), W);
  b.add(ico(0.3, 1), M(0, 2.75, 0.02), 0xd7c08a);
  b.add(new THREE.ConeGeometry(0.3, 0.55, 6), M(0, 3.12, 0), 0x2a2634);
  b.cyl(0, 2.92, 0, 0.45, 0.45, 0.05, 8, 0x2a2634);
  for (const s of [-1, 1]) {
    b.add(ico(0.1, 0), M(s * 0.12, 2.8, 0.27), 0x15151a);
    for (let k = 0; k < 4; k++) b.add(new THREE.ConeGeometry(0.03, 0.4, 3), M(s * (1.0 + k * 0.03), 2.0 - k * 0.07, 0, 0, 0, s * (PI / 2 + k * 0.4 - 0.5)), 0xe8c85a);
  }
  return b;
}, { small: true });

def('candles', () => {
  const b = new GeoBuilder();
  [[0, 0, 0.5], [0.22, 0.12, 0.32], [-0.2, 0.15, 0.4], [0.05, -0.2, 0.26]].forEach(([x, z, h]) => {
    b.cyl(x, h / 2, z, 0.045, 0.05, h, 5, 0xefe6cc);
    b.cone(x, h + 0.08, z, 0.035, 0.14, 4, 0xffc43a);
  });
  return b;
}, { glow: true, cast: false, receive: false, small: true });

def('wisp', () => {
  const b = new GeoBuilder();
  b.add(ico(0.22, 1), M(0, 1.2, 0), W);
  b.add(ico(0.12, 0), M(0.18, 0.88, 0.0), W);
  b.add(ico(0.08, 0), M(-0.1, 0.65, 0.1), W);
  return b;
}, { mat: wispMat, cast: false, receive: false, small: true });

def('standingStone', () => {
  const b = new GeoBuilder();
  const rng = mulberry32(14);
  const g = new THREE.CylinderGeometry(0.7, 1.05, 4.2, 5);
  b.add(g, M(0, 2.1, 0, 0.04, 0.5, -0.05), (v) => (noise2(v.x * 2, v.y * 1.5 + v.z) > 0.25 ? C(0x66798a) : C(W)));
  b.add(new THREE.ConeGeometry(0.7, 0.8, 5), M(0, 4.55, 0, 0.04, 0.5, -0.05), W);
  b.add(ico(0.7, 0), M(0.8, 0.2, 0.6, 0, rng(), 0, 1, 0.5, 1), 0x4f6a4a);
  return b;
});
