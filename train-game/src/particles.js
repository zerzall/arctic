// Ambient particles that follow the camera: pollen, maple leaves, snow, dust, confetti, embers, fireflies.
import * as THREE from 'three';
import { ZONE_COUNT } from './config.js';

// size (m), fall speed (m/s, negative rises), sway (m), alpha, colour
const PARAMS = [
  [0.07, 0.12, 0.7, 0.55, [1.0, 0.96, 0.72]],
  [0.2, 0.85, 1.7, 0.95, [0.95, 0.5, 0.16]],
  [0.1, 1.15, 0.9, 0.95, [1.0, 1.0, 1.0]],
  [0.12, 0.04, 1.3, 0.35, [0.92, 0.72, 0.46]],
  [0.11, 0.1, 0.9, 0.45, [1.0, 0.82, 0.62]],
  [0.2, 0.55, 1.5, 0.95, [1.0, 0.5, 0.8]],
  [0.1, -0.4, 0.6, 0.7, [0.4, 0.9, 1.0]],
  [0.17, 0.0, 2.0, 1.0, [0.65, 1.0, 0.5]],
];

const VS = `
uniform float uTime;
uniform vec3 uCam;
uniform float uPx;
uniform vec3 uBox;
uniform float uVis;
uniform float uW[8];
uniform vec3 uCol[8];
uniform vec4 uP[8];
attribute vec4 aSeed;
varying vec3 vCol;
varying float vA;
vec3 hsv(float h) { return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0); }
void main() {
  float sz = 0.0, fall = 0.0, sway = 0.0, al = 0.0;
  vec3 col = vec3(0.0);
  for (int i = 0; i < 8; i++) {
    float w = uW[i];
    sz += w * uP[i].x; fall += w * uP[i].y; sway += w * uP[i].z; al += w * uP[i].w; col += w * uCol[i];
  }
  col = mix(col, 0.35 + 0.65 * hsv(aSeed.w), uW[5]);
  col = mix(col, mix(vec3(0.4, 0.9, 1.0), vec3(1.0, 0.35, 0.85), step(0.5, aSeed.w)), uW[6]);
  vec3 p = aSeed.xyz * uBox;
  p.y -= fall * uTime * (0.6 + aSeed.w * 0.8);
  p.x += sin(uTime * 0.7 + aSeed.w * 40.0) * sway;
  p.z += cos(uTime * 0.5 + aSeed.w * 31.0) * sway;
  vec3 rel = mod(p - uCam, uBox) - uBox * 0.5;
  float edge = 1.0 - smoothstep(0.36, 0.5, length(rel / uBox));
  vec4 mv = viewMatrix * vec4(uCam + rel, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(sz * (0.55 + aSeed.w * 0.9) * uPx / max(0.3, -mv.z), 1.0, 40.0);
  float tw = 0.7 + 0.3 * sin(uTime * (1.5 + aSeed.w * 3.0) + aSeed.w * 90.0);
  float flies = uW[7] * (0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * 1.3 + aSeed.w * 77.0)));
  vA = al * edge * uVis * mix(tw, flies, uW[7]) * step(0.0, -mv.z);
  vCol = col;
}`;

const FS = `
varying vec3 vCol;
varying float vA;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float a = smoothstep(0.5, 0.2, d) * vA;
  if (a < 0.02) discard;
  gl_FragColor = vec4(vCol, a);
}`;

export class AmbientParticles {
  constructor(count = 1500) {
    const seed = new Float32Array(count * 4);
    for (let i = 0; i < count * 4; i++) seed[i] = Math.random();
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 4));
    const cols = PARAMS.map((p) => new THREE.Vector3(...p[4]));
    this.mat = new THREE.ShaderMaterial({
      vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false,
      uniforms: {
        uTime: { value: 0 }, uCam: { value: new THREE.Vector3() }, uPx: { value: 600 }, uBox: { value: new THREE.Vector3(56, 28, 56) },
        uVis: { value: 1 }, uW: { value: new Array(ZONE_COUNT).fill(0) }, uCol: { value: cols },
        uP: { value: PARAMS.map((p) => new THREE.Vector4(p[0], p[1], p[2], p[3])) },
      },
    });
    this.points = new THREE.Points(g, this.mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 9;
  }

  update(time, camPos, weights, px, vis = 1) {
    const u = this.mat.uniforms;
    u.uTime.value = time;
    u.uCam.value.copy(camPos);
    u.uPx.value = px;
    u.uVis.value = vis;
    for (let i = 0; i < ZONE_COUNT; i++) u.uW.value[i] = weights[i];
  }
}
