// The train: five articulated cars riding the track, physics, cab controls, steam, and the
// train-space <-> world-space mapping the player uses to walk around inside it.
import * as THREE from 'three';
import { MAT, clamp, lerp, smoothstep, damp, approach, hash2, mod } from './util.js';
import { makeFrame } from './track.js';
import * as MD from './models.js';
import { RouteMap } from './routemap.js';
import { ZONES } from './config.js';
import { patch, annotateTrain } from './props.js';

export const GAP = 1.0;
const WHEEL_R = 0.46;
const A0 = 1.55; // engine acceleration at standstill (m/s^2)
const VMAXE = 46; // speed at which the engine runs out of steam
const C1 = 0.0032, C2 = 0.00027; // rolling + air drag
const BRAKE_MAX = 2.3;
export const V_TOP = 40;
const ZONE_SPEED = [26, 24, 24, 29, 25, 21, 23, 19];

/** Lambert + a warm "inside the carriage" ambient that fades in when the camera is in the train. */
export function makeTrainMaterial() {
  const uni = { uInterior: { value: 0 }, uWarm: { value: new THREE.Color(1.0, 0.84, 0.6) } };
  // wood grain and soft mottling on the bodywork come from the shared prop detail patch
  const m = patch(new THREE.MeshLambertMaterial({ vertexColors: true }), { ao: false, detail: true });
  const detailCompile = m.onBeforeCompile;
  m.customProgramCacheKey = () => 'train-clearcoat-detail';
  m.onBeforeCompile = (sh) => {
    detailCompile(sh);
    sh.uniforms.uInterior = uni.uInterior;
    sh.uniforms.uWarm = uni.uWarm;
    sh.fragmentShader =
      'uniform float uInterior;\nuniform vec3 uWarm;\n' +
      sh.fragmentShader.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
  reflectedLight.indirectDiffuse += diffuseColor.rgb * uWarm * uInterior;
  {
    // a clear-coat look: a tight glint of the sun plus a sky-coloured sheen that grows towards grazing angles
    vec3 vv_ = normalize(vViewPosition);
    vec3 nn_ = normalize(normal);
    float outside_ = 1.0 - uInterior;
    float fres_ = pow(1.0 - clamp(dot(nn_, vv_), 0.0, 1.0), 4.0);
    #if NUM_DIR_LIGHTS > 0
    float sunLit_ = dot(reflectedLight.directDiffuse, vec3(0.3333)) / max(dot(diffuseColor.rgb, vec3(0.3333)), 0.03);
    float nh_ = max(dot(nn_, normalize(directionalLights[0].direction + vv_)), 0.0);
    reflectedLight.directDiffuse += directionalLights[0].color * (pow(nh_, 70.0) * 0.5 + pow(nh_, 9.0) * 0.05) * smoothstep(0.02, 0.3, sunLit_) * outside_;
    #endif
    #if NUM_HEMI_LIGHTS > 0
    reflectedLight.indirectDiffuse += hemisphereLights[0].skyColor * fres_ * 0.3 * outside_;
    #endif
  }`);
  };
  m.userData.uni = uni;
  return m;
}

// ------------------------------------------------------------------------------ steam
const PUFF_VS = `
attribute float aSize;
attribute float aAlpha;
uniform float uPx;
varying float vAlpha;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = max(1.0, aSize * uPx / max(0.5, -mv.z));
  gl_Position = projectionMatrix * mv;
  vAlpha = aAlpha;
}`;
const PUFF_FS = `
uniform vec3 uColor;
varying float vAlpha;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float a = smoothstep(0.5, 0.12, d) * vAlpha;
  if (a < 0.01) discard;
  gl_FragColor = vec4(uColor, a);
}`;

export class Puffs {
  constructor(n = 110, color = 0xf4f6fa) {
    this.n = n;
    this.pos = new Float32Array(n * 3);
    this.size = new Float32Array(n);
    this.alpha = new Float32Array(n);
    this.vel = new Float32Array(n * 3);
    this.age = new Float32Array(n).fill(99);
    this.life = new Float32Array(n).fill(1);
    this.s0 = new Float32Array(n);
    this.s1 = new Float32Array(n);
    this.a0 = new Float32Array(n);
    this.next = 0;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage));
    this.mat = new THREE.ShaderMaterial({
      vertexShader: PUFF_VS, fragmentShader: PUFF_FS, transparent: true, depthWrite: false,
      uniforms: { uPx: { value: 600 }, uColor: { value: new THREE.Color(color) } },
    });
    this.points = new THREE.Points(g, this.mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 8;
  }

  emit(x, y, z, vx, vy, vz, life, s0, s1, a0) {
    const i = this.next;
    this.next = (this.next + 1) % this.n;
    this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z;
    this.vel[i * 3] = vx; this.vel[i * 3 + 1] = vy; this.vel[i * 3 + 2] = vz;
    this.age[i] = 0; this.life[i] = life; this.s0[i] = s0; this.s1[i] = s1; this.a0[i] = a0;
  }

  update(dt) {
    for (let i = 0; i < this.n; i++) {
      const a = (this.age[i] += dt);
      if (a >= this.life[i]) { this.alpha[i] = 0; this.size[i] = 0; continue; }
      const t = a / this.life[i];
      const k = Math.exp(-0.9 * dt);
      this.vel[i * 3] *= k; this.vel[i * 3 + 2] *= k;
      this.vel[i * 3 + 1] = this.vel[i * 3 + 1] * Math.exp(-0.4 * dt) + 0.35 * dt;
      this.pos[i * 3] += this.vel[i * 3] * dt;
      this.pos[i * 3 + 1] += this.vel[i * 3 + 1] * dt;
      this.pos[i * 3 + 2] += this.vel[i * 3 + 2] * dt;
      this.size[i] = lerp(this.s0[i], this.s1[i], Math.sqrt(t));
      this.alpha[i] = this.a0[i] * (1 - t) * Math.min(1, t * 8);
    }
    const g = this.points.geometry;
    g.attributes.position.needsUpdate = true;
    g.attributes.aSize.needsUpdate = true;
    g.attributes.aAlpha.needsUpdate = true;
  }
}

// ------------------------------------------------------------------------------ canvases
function makeCanvas(w, h) {
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  const ctx = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  return { cv, ctx, tex };
}

function dial(c, cx, cy, r, t, max, major, minor, labelEvery, redFrom, title, valueText) {
  const a0 = 0.75 * Math.PI, sweep = 1.5 * Math.PI;
  c.save();
  c.beginPath(); c.arc(cx, cy, r + 9, 0, Math.PI * 2); c.fillStyle = '#c9a24a'; c.fill();
  c.beginPath(); c.arc(cx, cy, r + 3, 0, Math.PI * 2); c.fillStyle = '#7a5d1f'; c.fill();
  c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.fillStyle = '#f4efdf'; c.fill();
  if (redFrom != null) {
    c.beginPath();
    c.arc(cx, cy, r - 9, a0 + sweep * (redFrom / max), a0 + sweep);
    c.lineWidth = 8; c.strokeStyle = '#d8332c'; c.stroke();
  }
  for (let v = 0; v <= max + 0.001; v += minor) {
    const a = a0 + sweep * (v / max);
    const isMajor = Math.abs(v / major - Math.round(v / major)) < 0.001;
    const r0 = r - (isMajor ? 22 : 14), r1 = r - 5;
    c.beginPath();
    c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    c.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    c.lineWidth = isMajor ? 4 : 2; c.strokeStyle = '#22262e'; c.stroke();
    if (isMajor && Math.abs(v / labelEvery - Math.round(v / labelEvery)) < 0.001) {
      c.fillStyle = '#22262e'; c.font = `700 ${Math.round(r * 0.16)}px "Trebuchet MS", sans-serif`;
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(String(Math.round(v)), cx + Math.cos(a) * (r - 38), cy + Math.sin(a) * (r - 38));
    }
  }
  c.fillStyle = '#4a4f59'; c.font = `700 ${Math.round(r * 0.13)}px "Trebuchet MS", sans-serif`;
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText(title, cx, cy + r * 0.38);
  if (valueText) {
    c.fillStyle = '#d8332c'; c.font = `800 ${Math.round(r * 0.26)}px "Trebuchet MS", sans-serif`;
    c.fillText(valueText, cx, cy + r * 0.62);
  }
  const a = a0 + sweep * clamp(t, 0, 1);
  c.beginPath();
  c.moveTo(cx - Math.cos(a) * 14, cy - Math.sin(a) * 14);
  c.lineTo(cx + Math.cos(a - 0.05) * (r - 12), cy + Math.sin(a - 0.05) * (r - 12));
  c.lineTo(cx + Math.cos(a + 0.05) * (r - 12), cy + Math.sin(a + 0.05) * (r - 12));
  c.closePath(); c.fillStyle = '#d8332c'; c.fill();
  c.beginPath(); c.arc(cx, cy, 9, 0, Math.PI * 2); c.fillStyle = '#22262e'; c.fill();
  c.restore();
}

function lamp(c, x, y, w, label, on, color) {
  c.save();
  c.fillStyle = on ? color : '#2c303a';
  c.strokeStyle = '#0d0f14';
  c.lineWidth = 3;
  c.beginPath(); c.roundRect(x, y, w, 36, 8); c.fill(); c.stroke();
  c.fillStyle = on ? '#1a1306' : '#7a8190';
  c.font = '800 20px "Trebuchet MS", sans-serif';
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText(label, x + w / 2, y + 19);
  c.restore();
}

function drawGauges(ctx, W, H, st) {
  ctx.clearRect(0, 0, W, H);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2a2f3a'); g.addColorStop(1, '#171a21');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.roundRect(0, 0, W, H, 26); ctx.fill();
  ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.roundRect(5, 5, W - 10, H - 10, 22); ctx.stroke();
  const kmh = Math.abs(st.v) * 3.6;
  dial(ctx, 190, 138, 118, kmh / 160, 160, 20, 10, 40, 140, 'KM/H', Math.round(kmh) + '');
  dial(ctx, 512, 150, 92, st.pressure / 12, 12, 2, 1, 2, 10.5, 'BOILER BAR', null);
  dial(ctx, 790, 150, 92, st.pipe / 6, 6, 1, 0.5, 1, null, 'BRAKE PIPE', null);
  const y = H - 54;
  lamp(ctx, 330, y - 130 + 4, 120, 'LAMP', st.lamp, '#ffd34a');
  lamp(ctx, 330, y - 86 + 4, 120, 'AUTO', st.auto, '#6bf08a');
  lamp(ctx, 330, y - 42 + 4, 120, st.dir < 0 ? 'REVERSE' : 'FORWARD', true, st.dir < 0 ? '#ff9a4a' : '#8fd3ff');
  lamp(ctx, 575, y - 130 + 4, 120, 'BELL', st.bell, '#ffd34a');
  ctx.fillStyle = '#7a8190'; ctx.font = '700 22px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('THROTTLE', 905, 40);
  ctx.fillText('BRAKE', 975, 40);
  for (const [x, v, col] of [[905, st.throttle, '#6bf08a'], [975, st.brakeIn, '#ff7a5a']]) {
    ctx.fillStyle = '#0d0f14'; ctx.fillRect(x - 20, 56, 40, 170);
    ctx.fillStyle = col; const hgt = 166 * clamp(v, 0, 1); ctx.fillRect(x - 17, 224 - hgt, 34, hgt);
  }
}

// ------------------------------------------------------------------------------ train
const CAR_BOGIE = [3.9, 5.4, 5.4, 5.0, 5.6];

export class Train {
  constructor(scene, track) {
    this.track = track;
    this.root = new THREE.Group();
    this.root.name = 'train';
    scene.add(this.root);
    this.mat = makeTrainMaterial();

    const defs = [MD.buildLocomotive(), MD.buildCoach(), MD.buildDiner(), MD.buildLounge(), MD.buildObservation()];
    this.cars = [];
    let u = 0;
    defs.forEach((def, i) => {
      const group = new THREE.Group();
      group.name = def.name;
      group.matrixAutoUpdate = false;
      const litGeo = def.b.build();
      annotateTrain(litGeo);
      const lit = new THREE.Mesh(litGeo, this.mat);
      lit.castShadow = true; lit.receiveShadow = true;
      const glow = new THREE.Mesh(def.g.build(), MAT.glow);
      group.add(lit, glow);
      this.root.add(group);
      this.cars.push({
        def, index: i, L: def.L, u0: u, u1: u + def.L, group, bz: CAR_BOGIE[i],
        pos: new THREE.Vector3(), ax: new THREE.Vector3(), ay: new THREE.Vector3(), az: new THREE.Vector3(),
        mat: new THREE.Matrix4(), quat: new THREE.Quaternion(),
      });
      u += def.L + GAP;
    });
    this.length = u - GAP;

    // bogies and wheels (instanced)
    const nb = this.cars.length * 2;
    this.bogies = new THREE.InstancedMesh(MD.buildBogieFrame(), MAT.lit, nb);
    this.wheels = new THREE.InstancedMesh(MD.buildWheelPair(WHEEL_R), MAT.lit, nb * 2);
    for (const m of [this.bogies, this.wheels]) { m.frustumCulled = false; m.castShadow = true; m.matrixAutoUpdate = false; this.root.add(m); }

    // state
    this.s = 0;
    this.v = 0;
    this.dist = 0;
    this.throttle = 0;
    this.brake = 0;
    this.brakeIn = 0;
    this.dir = 1;
    this.horn = false;
    this.bell = false;
    this.lampMode = 0; // 0 auto, 1 on, 2 off
    this.auto = false;
    this.dwell = 0;
    this.skipStation = -1;
    this.pressure = 8;
    this.curv = 0;
    this.grade = 0;
    this.squeal = 0;
    this.accel = 0;
    this.chuffPhase = 0;
    this.chuffs = 0;
    this.events = [];
    this.stopScored = -1;
    this.interior = 0;
    this._fa = makeFrame();
    this._fb = makeFrame();
    this._m = new THREE.Matrix4();
    this._l = new THREE.Matrix4();
    this._back = new THREE.Vector3();
    this._v = new THREE.Vector3();
    this._v2 = new THREE.Vector3();
    this._q = new THREE.Quaternion();
    this.hornAmt = 0;
    this.bellAmt = 0;
    this.gaugeTimer = 0;
    this.mapTimer = 0;

    this.puffs = new Puffs(110);
    this.root.add(this.puffs.points);
    this.steam = new Puffs(40, 0xffffff);
    this.root.add(this.steam.points);
    this.puffs.points.name = 'puffs';

    this.buildCab();
    this.buildExtras();
    this.buildHeadlight();
    this.place();
  }

  // ---------------------------------------------------------------- dynamic parts
  buildCab() {
    const loco = this.cars[0];
    const g = new THREE.Group();
    g.name = 'cab';
    loco.group.add(g);
    const brass = new THREE.MeshLambertMaterial({ color: 0xc9a24a });
    const dark = new THREE.MeshLambertMaterial({ color: 0x2a2c33 });
    const knob = (c) => new THREE.MeshLambertMaterial({ color: c });
    const deskY = 2.05, deskZ = -5.3;
    const lever = (x, color, scale = 1) => {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 0.05, 10), dark);
      base.position.set(x, deskY + 0.025, deskZ);
      const pivot = new THREE.Group();
      pivot.position.set(x, deskY + 0.04, deskZ);
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.024, 0.55 * scale, 8), brass);
      rod.position.y = 0.275 * scale;
      const k = new THREE.Mesh(new THREE.SphereGeometry(0.058 * (scale > 0.8 ? 1 : 1.2), 10, 8), knob(color));
      k.position.y = 0.58 * scale;
      pivot.add(rod, k);
      g.add(base, pivot);
      return pivot;
    };
    this.levers = { throttle: lever(0.78, 0xd8332c), brake: lever(-0.78, 0x2fa05a), reverser: lever(0.3, 0xe0b84a, 0.7) };
    // gauge cluster
    this.gauge = makeCanvas(1024, 256);
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 0.425), new THREE.MeshBasicMaterial({ map: this.gauge.tex }));
    panel.position.set(0, 2.27, -5.6);
    panel.rotation.x = -0.5;
    g.add(panel);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.5, 0.05), dark);
    frame.position.set(0, 2.25, -5.65);
    frame.rotation.x = -0.5;
    g.add(frame);
    // whistle cord
    this.cord = new THREE.Group();
    this.cord.position.set(0.95, 3.45, -5.0);
    const cordLine = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.95, 0.014), knob(0x5a3a22));
    cordLine.position.y = -0.475;
    const tassel = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), knob(0xe0b84a));
    tassel.position.y = -1.0;
    this.cord.add(cordLine, tassel);
    g.add(this.cord);
    // roof bell
    this.bellPivot = new THREE.Group();
    this.bellPivot.position.set(0, 4.52, -4.2);
    const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.2, 0.3, 10, 1, true), new THREE.MeshLambertMaterial({ color: 0xd9b24a, side: THREE.DoubleSide }));
    bell.position.y = -0.2;
    const clap = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 6), dark);
    clap.position.y = -0.38;
    this.bellPivot.add(bell, clap);
    g.add(this.bellPivot);
    for (const sx of [-0.22, 0.22]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.4, 0.04), dark);
      post.position.set(sx, 4.32, -4.2);
      g.add(post);
    }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.04, 0.04), dark);
    beam.position.set(0, 4.52, -4.2);
    g.add(beam);
  }

  buildExtras() {
    this.fx = {};
    for (const car of this.cars) {
      for (const ex of car.def.extras) {
        if (ex.type === 'fire') {
          this.fx.fireMat = new THREE.MeshBasicMaterial({ color: 0xff7a1a });
          const m = new THREE.Mesh(new THREE.PlaneGeometry(ex.w, ex.h), this.fx.fireMat);
          m.position.set(ex.x, ex.y, ex.z);
          m.rotation.y = Math.PI;
          car.group.add(m);
          this.fx.fireMesh = m;
        } else if (ex.type === 'jukeboxGlow') {
          this.fx.jukeMat = new THREE.MeshBasicMaterial({ color: 0xff4fa8 });
          const m = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.78), this.fx.jukeMat);
          m.position.set(ex.x - 0.012, ex.y + 0.45, ex.z);
          m.rotation.y = -Math.PI / 2;
          car.group.add(m);
        } else if (ex.type === 'map') {
          this.mapCanvas = makeCanvas(768, 400);
          this.mapRoute = new RouteMap(this.track, 768, 400, { parchment: true, labels: true, pad: 52, line: 8, labelSize: 21, station: 9 });
          this.mapCar = car;
          const m = new THREE.Mesh(new THREE.PlaneGeometry(ex.w, ex.h), new THREE.MeshBasicMaterial({ map: this.mapCanvas.tex }));
          m.position.set(ex.x - 0.012, ex.y, ex.z);
          m.rotation.y = -Math.PI / 2;
          car.group.add(m);
          this.mapMesh = m;
        } else if (ex.type === 'flag') {
          const seg = 8;
          const geo = new THREE.PlaneGeometry(1, 1, seg, 1);
          this.fx.flagGeo = geo;
          this.fx.flagMat = new THREE.MeshLambertMaterial({ color: 0xff7a59, side: THREE.DoubleSide });
          const m = new THREE.Mesh(geo, this.fx.flagMat);
          m.position.set(ex.x, ex.y, ex.z);
          car.group.add(m);
          this.fx.flagBase = Float32Array.from(geo.attributes.position.array);
        }
      }
    }
  }

  buildHeadlight() {
    const loco = this.cars[0];
    this.headlight = new THREE.SpotLight(0xfff0cc, 0, 150, 0.55, 0.7, 1.4);
    this.headlight.position.set(0, 3.9, -6.5);
    this.headlight.target.position.set(0, 1.5, -60);
    loco.group.add(this.headlight, this.headlight.target);
    this.headlightGlow = null;
  }

  // ---------------------------------------------------------------- placement
  /** Put every car on the rails given the head position this.s (front buffer of the locomotive). */
  place() {
    const T = this.track;
    const fa = this._fa, fb = this._fb, B = this._m, L = this._l, back = this._back;
    let bi = 0, wi = 0;
    const wheelAngle = -this.dist / WHEEL_R;
    for (const c of this.cars) {
      const sc = this.s - (c.u0 + c.L / 2);
      T.frameAt(sc + c.bz, fa);
      T.frameAt(sc - c.bz, fb);
      c.pos.copy(fa.pos).add(fb.pos).multiplyScalar(0.5);
      c.az.copy(fb.pos).sub(fa.pos).normalize();
      c.ay.copy(fa.up).add(fb.up).normalize();
      c.ax.crossVectors(c.ay, c.az).normalize();
      c.ay.crossVectors(c.az, c.ax).normalize();
      c.mat.makeBasis(c.ax, c.ay, c.az).setPosition(c.pos);
      c.quat.setFromRotationMatrix(c.mat);
      c.group.matrix.copy(c.mat);
      c.group.matrixWorldNeedsUpdate = true;
      for (const sb of [sc + c.bz, sc - c.bz]) {
        T.frameAt(sb, fa);
        back.copy(fa.tan).negate();
        B.makeBasis(fa.right, fa.up, back).setPosition(fa.pos);
        this.bogies.setMatrixAt(bi++, B);
        for (const k of [-1.1, 1.1]) {
          L.makeRotationX(wheelAngle);
          L.setPosition(0, WHEEL_R, k);
          this.wheels.setMatrixAt(wi++, this._v2m(B, L));
        }
      }
    }
    this.bogies.instanceMatrix.needsUpdate = true;
    this.wheels.instanceMatrix.needsUpdate = true;
    this.root.updateMatrixWorld(true);
  }

  _v2m(a, b) {
    if (!this._tmpM) this._tmpM = new THREE.Matrix4();
    return this._tmpM.multiplyMatrices(a, b);
  }

  // ---------------------------------------------------------------- space conversion
  carIndexAt(u) {
    for (let i = 0; i < this.cars.length; i++) {
      const c = this.cars[i];
      if (u >= c.u0 - 1e-6 && u <= c.u1 + 1e-6) return i;
    }
    return -1; // in a gap
  }

  /** Train space (u from the front buffer, x to the right, y up from the rail) to world. */
  toWorld(u, x, y, outPos, outQuat) {
    const cars = this.cars;
    u = clamp(u, 0, this.length);
    for (let i = 0; i < cars.length; i++) {
      const c = cars[i];
      if (u <= c.u1 + 1e-6) {
        if (u >= c.u0 - 1e-6) {
          const zl = u - (c.u0 + c.L / 2);
          outPos.copy(c.pos).addScaledVector(c.ax, x).addScaledVector(c.ay, y).addScaledVector(c.az, zl);
          if (outQuat) outQuat.copy(c.quat);
          return i;
        }
        // gap before car i
        const p = cars[i - 1];
        const t = (u - p.u1) / GAP;
        const a = this._v.copy(p.pos).addScaledVector(p.ax, x).addScaledVector(p.ay, y).addScaledVector(p.az, p.L / 2 + (u - p.u1));
        const b = this._v2.copy(c.pos).addScaledVector(c.ax, x).addScaledVector(c.ay, y).addScaledVector(c.az, -c.L / 2 - (c.u0 - u));
        outPos.copy(a).lerp(b, t);
        if (outQuat) outQuat.copy(p.quat).slerp(c.quat, t);
        return -1;
      }
    }
    return -1;
  }

  /** Is a walker of radius r at train-space (u, x) inside a wall or furniture? */
  blocked(u, x, r) {
    const cars = this.cars;
    if (this.npcBlockers) for (const n of this.npcBlockers) if (Math.hypot(u - n.def.u, x - n.def.x0) < r + 0.2) return true;
    for (let i = 0; i < cars.length; i++) {
      const c = cars[i];
      if (u >= c.u0 && u <= c.u1) return this._blockedIn(c, u - (c.u0 + c.L / 2), x, r);
      const nx = cars[i + 1];
      if (nx && u > c.u1 && u < nx.u0) return Math.abs(x) > 0.62 - r;
    }
    return true;
  }

  _blockedIn(c, zl, x, r) {
    const def = c.def, hw = c.L / 2;
    let maxX = 1.38 - r;
    if (def.rearDeck && zl > def.deckFrom) maxX = 1.43 - r;
    if (Math.abs(x) > maxX) return true;
    const fz = zl + hw;
    if (fz < r + 0.1) {
      if (def.cab) return true;
      if (Math.abs(x) > MD.DOOR_HALF - 0.05) return true;
    }
    const bz = hw - zl;
    if (bz < r + 0.1) {
      if (def.rearDeck) return true;
      if (Math.abs(x) > MD.DOOR_HALF - 0.05) return true;
    }
    for (const k of def.colliders) {
      if (x > k.x0 - r && x < k.x1 + r && zl > k.z0 - r && zl < k.z1 + r) return true;
    }
    return false;
  }

  /** Seat list in train space. */
  seats() {
    if (this._seats) return this._seats;
    const out = [];
    for (const c of this.cars) {
      for (const s of c.def.seats) {
        out.push({ car: c.index, u: c.u0 + c.L / 2 + s.z, x: s.x, y: s.y, yaw: s.yaw, driver: !!s.driver, bench: !!s.bench, taken: false, ref: s });
      }
    }
    this._seats = out;
    return out;
  }

  interactables() {
    if (this._inter) return this._inter;
    const out = [];
    for (const c of this.cars) {
      for (const it of c.def.interact) out.push({ ...it, car: c.index, u: c.u0 + c.L / 2 + it.z });
    }
    this._inter = out;
    return out;
  }

  // ---------------------------------------------------------------- driving
  setThrottle(v) { this.throttle = clamp(v, 0, 1); }

  autoControl(dt) {
    const T = this.track;
    const fr = this._fb;
    const zone = T.zoneAt(this.s);
    const v = Math.abs(this.v);
    let vt = ZONE_SPEED[zone];
    // corners
    for (let d = 0; d <= 320; d += 40) {
      T.frameAt(this.s + d, fr);
      const k = Math.abs(fr.curv);
      if (k > 1e-4) {
        const vl = Math.sqrt(2.4 / k);
        vt = Math.min(vt, Math.sqrt(vl * vl + 2 * 1.1 * d));
      }
    }
    // the station we are at (stopped within a few metres of its marker) or the next one ahead
    let here = null, hereD = 1e9;
    for (const st of T.stations) {
      const e = T.delta(this.s, st.stopS);
      if (Math.abs(e) < Math.abs(hereD)) { hereD = e; here = st; }
    }
    const ns = T.nextStation(this.s);
    const st = ns.station;
    let brakeFF = 0; // feed-forward brake effort
    let hold = false;
    if (this.dwell > 0) {
      vt = 0;
      hold = true;
      this.dwell -= dt;
      if (this.dwell <= 0) { this.skipStation = here ? here.index : st.index; this.events.push({ type: 'depart', station: here || st }); }
    } else if (st && this.skipStation !== st.index) {
      if (ns.dist < 520) {
        // stop 1 m short of the marker, braking at a gentle constant rate
        const dd = Math.max(0.2, ns.dist - 1.0 - 0.25 * v);
        const aNeed = (v * v) / (2 * dd);
        const prof = Math.sqrt(2 * 0.95 * Math.max(0, ns.dist - 1.0));
        vt = Math.min(vt, prof);
        if (aNeed > 0.55) brakeFF = clamp((aNeed * 1.05 + 0.12) / BRAKE_MAX, 0, 1);
        if (ns.dist < 3.5) { vt = 0; }
      }
    }
    // arrived (also covers a train that came to rest a little past the marker)
    if (this.dwell <= 0 && here && this.skipStation !== here.index && Math.abs(hereD) < 14 && v < 0.35) this.dwell = 10;
    if (this.skipStation >= 0) {
      const st2 = T.stations[this.skipStation];
      if (T.delta(this.s, st2.stopS) > 60) this.skipStation = -1;
    }
    const err = vt - this.v;
    let thr = 0, brk = 0;
    if (err > 0.4) thr = clamp(err * 0.3, 0.08, 1);
    else if (err < -0.25) brk = clamp(-err * 0.3, 0.05, 0.9);
    else thr = this.v > 1 ? 0.05 : 0;
    if (brakeFF > 0) { brk = Math.max(brk, brakeFF); thr = 0; }
    if (hold || (vt === 0 && v < 1.2)) { brk = 1; thr = 0; }
    this.dir = 1;
    this.throttle = damp(this.throttle, thr, 2.2, dt);
    this.brakeIn = damp(this.brakeIn, brk, brk > this.brakeIn ? 6 : 3, dt);
  }

  /** Advance physics by dt seconds. */
  update(dt, time) {
    const T = this.track;
    if (this.auto) this.autoControl(dt);
    this.brake = damp(this.brake, this.brakeIn, this.brakeIn > this.brake ? 7 : 3.5, dt);

    T.frameAt(this.s - 25, this._fa);
    const grade = this._fa.grade;
    this.grade = grade;
    this.curv = this._fa.curv;
    const sp = Math.abs(this.v);
    const power = this.brake > 0.04 ? 0 : this.throttle;
    let a = this.dir * power * A0 * (1 - Math.pow(Math.min(1, sp / VMAXE), 1.4));
    a -= 9.81 * grade * 0.5;
    const drag = C1 * sp + C2 * sp * sp;
    let v = this.v + a * dt;
    const dv = (this.brake * BRAKE_MAX + drag) * dt;
    if (Math.abs(v) <= dv) v = 0;
    else v -= Math.sign(v) * dv;
    if (Math.abs(v) < 0.04 && power < 0.02 && Math.abs(a) < 0.24) v = 0;
    v = clamp(v, -10, V_TOP);
    this.accel = (v - this.v) / Math.max(dt, 1e-4);
    this.v = v;
    const ds = v * dt;
    this.s = T.wrap(this.s + ds);
    this.dist += ds;
    this.squeal = clamp((v * v * Math.abs(this.curv)) / 3.2 - 0.35, 0, 1);

    // steam gauge: follows the throttle
    this.pressure = damp(this.pressure, 6.2 + 4.2 * this.throttle - 0.3 * this.brake, 0.8, dt);

    // chuffs
    const rate = 1.7 + 0.3 * Math.abs(v) + this.throttle * 2.5;
    this.chuffPhase += rate * dt;
    if (this.chuffPhase >= 1) {
      this.chuffPhase -= Math.floor(this.chuffPhase);
      this.chuffs++;
      this.emitChuff();
    }

    this.stationLogic(dt);
    this.place();
    this.updateLight(time);
  }

  emitChuff() {
    const loco = this.cars[0];
    const p = this._v.set(0, 6.5, 0.9).applyMatrix4(loco.mat);
    const tan = this._v2.copy(loco.az).negate();
    const k = this.v;
    const j = () => (Math.random() - 0.5);
    const pw = 0.5 + 0.5 * this.throttle;
    this.puffs.emit(p.x, p.y, p.z, tan.x * k + j() * 0.6, 2.4 + 3 * pw + Math.random(), tan.z * k + j() * 0.6, 1.8 + pw * 1.6, 0.5, 2.8 + pw, 0.5 * (0.4 + pw));
  }

  /** whistle steam */
  emitWhistle() {
    const loco = this.cars[0];
    const p = this._v.set(0, 5.75, 4.3).applyMatrix4(loco.mat);
    const tan = this._v2.copy(loco.az).negate();
    const k = this.v;
    this.steam.emit(p.x, p.y, p.z, tan.x * k + (Math.random() - 0.5), 2.2 + Math.random(), tan.z * k + (Math.random() - 0.5), 1.1, 0.25, 1.6, 0.55);
  }

  stationLogic(dt) {
    const T = this.track;
    // did we come to rest near a station? (manual and automatic)
    let near = null, best = 1e9;
    for (const st of T.stations) {
      const e = T.delta(this.s, st.stopS);
      if (Math.abs(e) < Math.abs(best)) { best = e; near = st; }
    }
    if (!near) return;
    if (Math.abs(best) > 120 && this.stopScored === near.index) this.stopScored = -1;
    if (Math.abs(this.v) < 0.12 && Math.abs(best) < 26 && this.stopScored !== near.index) {
      this.stopScored = near.index;
      const err = best;
      const a = Math.abs(err);
      const grade = a < 2.5 ? 3 : a < 7 ? 2 : a < 16 ? 1 : 0;
      this.events.push({ type: 'stop', station: near, error: err, grade });
    }
  }

  updateLight(time) {
    const auto = this.lightAuto ?? 0;
    const want = this.lampMode === 1 ? 1 : this.lampMode === 2 ? 0 : auto;
    this.headlight.intensity = damp(this.headlight.intensity, want * 260, 6, 1 / 60);
  }

  // ---------------------------------------------------------------- visuals
  setInterior(v) {
    this.interior = v;
    this.mat.userData.uni.uInterior.value = v;
  }

  updateVisuals(dt, time, ctx) {
    // levers follow the controls
    this.levers.throttle.rotation.x = 0.5 - this.throttle * 1.0;
    this.levers.brake.rotation.x = -0.5 + this.brakeIn * 1.0;
    this.levers.reverser.rotation.x = -this.dir * 0.45;
    this.hornAmt = damp(this.hornAmt, this.horn ? 1 : 0, 14, dt);
    this.cord.position.y = 3.45 - this.hornAmt * 0.16;
    this.bellAmt = damp(this.bellAmt, this.bell ? 1 : 0, 3, dt);
    this.bellPivot.rotation.x = Math.sin(time * 9.5) * 0.65 * this.bellAmt;

    if (this.fx.fireMat) {
      const f = 0.75 + 0.25 * Math.sin(time * 17) * Math.sin(time * 7.3) + 0.1 * Math.sin(time * 41);
      this.fx.fireMat.color.setRGB(1.0, 0.35 + 0.3 * f, 0.05 + 0.1 * f);
      this.fx.fireMesh.scale.set(0.9 + 0.1 * f, 0.85 + 0.2 * f, 1);
    }
    if (this.fx.jukeMat) {
      const playing = ctx && ctx.music;
      this.fx.jukeMat.color.setHSL((time * 0.2) % 1, playing ? 0.95 : 0.2, playing ? 0.55 : 0.12);
    }
    if (this.fx.flagGeo) {
      const pos = this.fx.flagGeo.attributes.position;
      const base = this.fx.flagBase;
      const wave = 0.04 + Math.abs(this.v) * 0.004;
      for (let i = 0; i < pos.count; i++) {
        const bx = base[i * 3], by = base[i * 3 + 1];
        const u = bx + 0.5; // 0 at the pole .. 1 at the tip
        pos.setXYZ(i, Math.sin(u * 7 - time * 11) * wave * u, by * 0.5, u * 0.95 + 0.03);
      }
      pos.needsUpdate = true;
      this.fx.flagGeo.computeVertexNormals();
      if (ctx && ctx.accent) {
        if (!this._flagTarget) this._flagTarget = new THREE.Color();
        this.fx.flagMat.color.lerp(this._flagTarget.set(ctx.accent), 1 - Math.exp(-2 * dt));
      }
    }
    // gauges (15 Hz)
    this.gaugeTimer -= dt;
    if (this.gaugeTimer <= 0 && (!ctx || ctx.cabNear !== false)) {
      this.gaugeTimer = 1 / 15;
      drawGauges(this.gauge.ctx, 1024, 256, {
        v: this.v, throttle: this.throttle, brakeIn: this.brakeIn, pressure: this.pressure,
        pipe: 5 - 4.6 * this.brake, lamp: this.headlight.intensity > 30, auto: this.auto, dir: this.dir, bell: this.bell,
      });
      this.gauge.tex.needsUpdate = true;
    }
    // lounge map (3 Hz, only when someone can see it)
    this.mapTimer -= dt;
    if (this.mapTimer <= 0 && this.mapCanvas && (!ctx || ctx.mapNear)) {
      this.mapTimer = 0.33;
      this.mapRoute.draw(this.mapCanvas.ctx, this.s, time, this.length);
      this.mapCanvas.tex.needsUpdate = true;
    }
    this.puffs.update(dt);
    this.steam.update(dt);
    if (this.horn) {
      this._whistleT = (this._whistleT || 0) - dt;
      if (this._whistleT <= 0) { this._whistleT = 0.05; this.emitWhistle(); }
    }
  }

  setViewScale(px) {
    this.puffs.mat.uniforms.uPx.value = px;
    this.steam.mat.uniforms.uPx.value = px;
  }

  /** Put the nose of the train at arc length s, standing still. */
  reset(s, auto = false) {
    this.s = this.track.wrap(s);
    this.v = 0;
    this.throttle = 0;
    this.brake = 0;
    this.brakeIn = 0;
    this.dir = 1;
    this.auto = auto;
    this.dwell = 0;
    this.skipStation = -1;
    this.stopScored = -1;
    this.place();
  }

  /** Number of rail joints the wheels of a car passed over since the last call (12 m rails). */
  jointsPassed(carIndex, prevDist, dist) {
    const c = this.cars[carIndex];
    const offs = [c.bz + 1.1, c.bz - 1.1, -c.bz + 1.1, -c.bz - 1.1];
    let n = 0;
    for (const o of offs) n += Math.abs(Math.floor((dist + o) / 12) - Math.floor((prevDist + o) / 12));
    return n;
  }
}
