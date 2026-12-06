// Sky dome, sun/moon light, hemisphere light, fog, clouds, and atmosphere blending between regions.
import * as THREE from 'three';
import { ZONES, ZONE_COUNT } from './config.js';
import { GeoBuilder, M, mulberry32, smoothstep, clamp, lerp, TAU, HDR } from './util.js';

const D2R = Math.PI / 180;

const SKY_VERT = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * p;
}`;

const SKY_FRAG = /* glsl */ `
uniform vec3 uTop;
uniform vec3 uHorizon;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uStars;
uniform float uAurora;
uniform float uTime;
uniform float uDark;
uniform float uHdr;
varying vec3 vDir;

float h11(float n) { return fract(sin(n) * 43758.5453123); }
float h31(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
vec3 h33(vec3 p) {
  return fract(sin(vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6)))) * 43758.5453);
}
float n1(float x) { float i = floor(x); float f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(h11(i), h11(i + 1.0), f); }

void main() {
  vec3 dir = normalize(vDir);
  float h = dir.y;
  float t = pow(clamp(h, 0.0, 1.0), 0.5);
  vec3 col = mix(uHorizon, uTop, t);
  // slight band of lighter haze right at the horizon
  col = mix(col, uHorizon, smoothstep(0.0, -0.08, h));
  col = mix(col, uHorizon * 0.9, smoothstep(-0.08, -0.5, h) * 0.5);

  float sd = max(dot(dir, uSunDir), 0.0);
  float disc = smoothstep(0.99935, 0.99965, sd);
  col += uSunColor * (pow(sd, 36.0) * 0.32 + pow(sd, 6.0) * 0.14);
  col = mix(col, uSunColor * 1.6, disc * step(-0.02, h));

  // stars
  if (uStars > 0.01 && h > -0.05) {
    vec3 p = dir * 140.0;
    vec3 ip = floor(p);
    vec3 fp = fract(p) - 0.5;
    float r = h31(ip);
    if (r > 0.965) {
      vec3 o = (h33(ip) - 0.5) * 0.55;
      float d = length(fp - o);
      float tw = 0.65 + 0.35 * sin(uTime * (1.5 + r * 6.0) + r * 100.0);
      float s = smoothstep(0.09, 0.0, d) * tw * (0.5 + 1.2 * (r - 0.965) * 28.0);
      col += vec3(0.85, 0.9, 1.0) * s * uStars * smoothstep(0.0, 0.25, h);
    }
  }

  // aurora curtains
  if (uAurora > 0.01) {
    float az = atan(dir.x, dir.z);
    float wob = n1(az * 3.0 + uTime * 0.25) * 2.0 + n1(az * 7.0 - uTime * 0.4) * 1.0;
    float base = 0.17 + 0.07 * sin(az * 2.0 + uTime * 0.2);
    float band = smoothstep(base, base + 0.12, h) * smoothstep(0.78 + 0.06 * wob * 0.5, 0.3, h);
    float rays = pow(abs(sin(az * 30.0 + wob * 3.0 + uTime * 0.5)), 2.5);
    float sweep = 0.55 + 0.45 * sin(az * 1.3 + uTime * 0.15 + wob);
    vec3 ac = mix(vec3(0.15, 1.0, 0.55), vec3(0.65, 0.3, 1.0), smoothstep(0.32, 0.75, h + 0.05 * wob));
    col += ac * band * (0.25 + 0.75 * rays) * sweep * uAurora * 0.75;
  }
  col *= 1.0 - uDark;
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  // sun disc and its core glow go past 1.0 when the bloom is on
  gl_FragColor.rgb += uSunColor * (disc * 1.6 + pow(sd, 120.0) * 0.8) * step(-0.02, h) * uHdr * (1.0 - uDark);
}`;

const CLOUD_VERT = /* glsl */ `
varying vec3 vN;
varying vec3 vW;
varying float vK;
void main() {
  mat4 im = instanceMatrix;
  vec3 sc = vec3(length(im[0].xyz), length(im[1].xyz), length(im[2].xyz));
  vec4 wp = modelMatrix * im * vec4(position, 1.0);
  vN = normalize(mat3(modelMatrix) * (mat3(im) * (normal / (sc * sc))));
  vW = wp.xyz;
  vK = color.g;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

// Soft, sun-lit clouds: wrapped diffuse from the sun, a cool shadow side, a silver rim when the sun is behind, and a haze that fades them into the horizon.
const CLOUD_FRAG = /* glsl */ `
uniform vec3 uCloud;
uniform vec3 uShade;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uHaze;
uniform float uOpacity;
uniform float uHdr;
varying vec3 vN;
varying vec3 vW;
varying float vK;
void main() {
  vec3 n = normalize(vN);
  vec3 toFrag = vW - cameraPosition;
  float dist = length(toFrag);
  vec3 v = toFrag / dist;
  float lit = smoothstep(-1.0, 0.85, dot(n, uSunDir));
  vec3 col = mix(uShade, uCloud + uSunColor * 0.18, lit);
  col *= mix(0.78, 1.0, smoothstep(0.62, 1.0, vK));
  float facing = abs(dot(n, v));
  float rim = pow(1.0 - facing, 2.5) * pow(max(dot(v, uSunDir), 0.0), 4.0);
  col += uSunColor * rim * 0.6;
  col = mix(col, uHaze, smoothstep(500.0, 2400.0, dist) * 0.75);
  float alpha = uOpacity * mix(0.7, 1.0, smoothstep(0.05, 0.5, facing));
  gl_FragColor = vec4(col, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb += uSunColor * rim * 0.9 * uHdr;
}`;

class AtmoState {
  constructor() {
    this.skyTop = new THREE.Color();
    this.horizon = new THREE.Color();
    this.fog = new THREE.Color();
    this.sunColor = new THREE.Color();
    this.hemiSky = new THREE.Color();
    this.hemiGround = new THREE.Color();
    this.cloud = new THREE.Color();
    this.fogNear = 30; this.fogFar = 450;
    this.sun = 3; this.el = 30; this.az = 100;
    this.hemi = 1;
    this.stars = 0; this.aurora = 0; this.cloudAmount = 0.5; this.exposure = 1; this.lamp = 0;
    this.bloom = 0.5; this.sat = 1.05; this.contrast = 0.1; this.vig = 0.2;
    this.sunDir = new THREE.Vector3(0, 1, 0);
  }
}

const _tc = new THREE.Color();
const ZC = ZONES.map((z) => {
  const a = z.atmo;
  return {
    skyTop: new THREE.Color(a.skyTop), horizon: new THREE.Color(a.horizon), fog: new THREE.Color(a.fog),
    sunColor: new THREE.Color(a.sunColor), hemiSky: new THREE.Color(a.hemiSky), hemiGround: new THREE.Color(a.hemiGround),
    cloud: new THREE.Color(a.cloud), a,
  };
});

export function blendAtmosphere(w, out) {
  const keys = ['skyTop', 'horizon', 'fog', 'sunColor', 'hemiSky', 'hemiGround', 'cloud'];
  for (const k of keys) out[k].setRGB(0, 0, 0);
  const nums = ['fogNear', 'fogFar', 'sun', 'hemi', 'stars', 'aurora', 'cloudAmount', 'exposure', 'lamp', 'bloom', 'sat', 'contrast', 'vig'];
  for (const k of nums) out[k] = 0;
  // pick reference azimuth from dominant zone to blend angles on the short arc
  let dom = 0;
  for (let i = 1; i < ZONE_COUNT; i++) if (w[i] > w[dom]) dom = i;
  const azRef = ZC[dom].a.az;
  let el = 0, az = 0;
  for (let i = 0; i < ZONE_COUNT; i++) {
    const wi = w[i];
    if (wi < 0.001) continue;
    const z = ZC[i];
    for (const k of keys) {
      out[k].r += z[k].r * wi; out[k].g += z[k].g * wi; out[k].b += z[k].b * wi;
    }
    for (const k of nums) out[k] += z.a[k] * wi;
    let a = z.a.az;
    while (a - azRef > 180) a -= 360;
    while (a - azRef < -180) a += 360;
    az += a * wi;
    el += z.a.el * wi;
  }
  out.az = az; out.el = el;
  const ce = Math.cos(el * D2R);
  out.sunDir.set(Math.sin(az * D2R) * ce, Math.sin(el * D2R), -Math.cos(az * D2R) * ce).normalize();
  return out;
}

function buildCloudGeometry() {
  const rng = mulberry32(77);
  const b = new GeoBuilder();
  const blobs = 6;
  for (let i = 0; i < blobs; i++) {
    const x = (i - (blobs - 1) / 2) * 0.55 + (rng() - 0.5) * 0.3;
    const r = 0.55 + rng() * 0.45 - Math.abs(x) * 0.25;
    const y = r * 0.25 + (rng() - 0.5) * 0.1;
    b.add(new THREE.IcosahedronGeometry(r, 1), M(x, y, (rng() - 0.5) * 0.5, 0, rng() * 6, 0, 1.15, 0.62, 1.0), (v) => {
      const k = smoothstep(-0.2, 0.7, v.y);
      return _tc.setRGB(lerp(0.62, 1, k), lerp(0.66, 1, k), lerp(0.78, 1, k));
    });
  }
  return b.build();
}

export class Sky {
  constructor(scene) {
    this.scene = scene;
    this.state = new AtmoState();
    this.time = 0;

    this.uniforms = {
      uTop: { value: new THREE.Color() },
      uHorizon: { value: new THREE.Color() },
      uSunDir: { value: new THREE.Vector3(0, 1, 0) },
      uSunColor: { value: new THREE.Color() },
      uStars: { value: 0 },
      uAurora: { value: 0 },
      uTime: { value: 0 },
      uDark: { value: 0 },
      uHdr: HDR,
    };
    const mat = new THREE.ShaderMaterial({
      uniforms: this.uniforms, vertexShader: SKY_VERT, fragmentShader: SKY_FRAG,
      side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
    });
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(1800, 40, 20), mat);
    this.dome.frustumCulled = false;
    this.dome.renderOrder = -100;
    scene.add(this.dome);

    this.hemi = new THREE.HemisphereLight(0xffffff, 0x666666, 1);
    scene.add(this.hemi);

    this.sun = new THREE.DirectionalLight(0xffffff, 3);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    const sc = this.sun.shadow.camera;
    this.shadowExtent = 62;
    sc.left = -this.shadowExtent; sc.right = this.shadowExtent; sc.top = this.shadowExtent; sc.bottom = -this.shadowExtent;
    sc.near = 5; sc.far = 420;
    this.sun.shadow.bias = -0.0003;
    this.sun.shadow.normalBias = 0.035;
    this.sun.shadow.radius = 1.7; // soft edges even where a shadow texel is bigger than a screen pixel
    scene.add(this.sun, this.sun.target);

    scene.fog = new THREE.Fog(0xcde4f6, 30, 460);
    scene.background = null;

    // clouds
    this.cloudCount = 34;
    const cmat = new THREE.ShaderMaterial({
      uniforms: {
        uCloud: { value: new THREE.Color(1, 1, 1) }, uShade: { value: new THREE.Color(0.6, 0.65, 0.8) },
        uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunColor: { value: new THREE.Color(1, 1, 1) },
        uHaze: { value: new THREE.Color(0.8, 0.9, 1) }, uOpacity: { value: 0.96 }, uHdr: HDR,
      },
      vertexShader: CLOUD_VERT, fragmentShader: CLOUD_FRAG, vertexColors: true, transparent: true, depthWrite: false, fog: false,
    });
    this.cloudMat = cmat;
    this.clouds = new THREE.InstancedMesh(buildCloudGeometry(), cmat, this.cloudCount);
    this.clouds.frustumCulled = false;
    this.clouds.renderOrder = -50;
    const rng = mulberry32(5150);
    this.cloudData = [];
    for (let i = 0; i < this.cloudCount; i++) {
      this.cloudData.push({
        x: (rng() - 0.5) * 3200, z: (rng() - 0.5) * 3200, y: 170 + rng() * 170,
        s: 55 + rng() * 80, r: rng() * TAU, thr: i / this.cloudCount,
      });
    }
    scene.add(this.clouds);
    this._m = new THREE.Matrix4();
    this._q = new THREE.Quaternion();
    this._p = new THREE.Vector3();
    this._sv = new THREE.Vector3();
    this._up = new THREE.Vector3(0, 1, 0);
    this._xl = new THREE.Vector3();
    this._yl = new THREE.Vector3();
    this._c = new THREE.Vector3();
    this.darkness = 0;
  }

  setShadowQuality(size, extent) {
    this.sun.shadow.mapSize.set(size, size);
    if (this.sun.shadow.map) { this.sun.shadow.map.dispose(); this.sun.shadow.map = null; }
    this.shadowExtent = extent;
    const sc = this.sun.shadow.camera;
    sc.left = -extent; sc.right = extent; sc.top = extent; sc.bottom = -extent;
    sc.updateProjectionMatrix();
  }

  /**
   * @param weights  zone weights at the camera
   * @param enclosure 0..1 how much the camera is inside a tunnel
   * @param focus  world position the shadows should follow
   */
  update(dt, camera, weights, enclosure, focus, renderer) {
    this.time += dt;
    const st = this.state;
    blendAtmosphere(weights, st);

    // tunnels darken everything and shorten the fog
    const e = enclosure;
    const U = this.uniforms;
    U.uTop.value.copy(st.skyTop);
    U.uHorizon.value.copy(st.horizon);
    U.uSunDir.value.copy(st.sunDir);
    U.uSunColor.value.copy(st.sunColor);
    U.uStars.value = st.stars;
    U.uAurora.value = st.aurora;
    U.uTime.value = this.time;
    U.uDark.value = e * 0.85;
    this.dome.position.copy(camera.position);

    const fog = this.scene.fog;
    _tc.copy(st.fog);
    fog.color.copy(_tc).lerp(new THREE.Color(0x07080d), e);
    fog.near = lerp(st.fogNear, 4, e);
    fog.far = lerp(st.fogFar, 230, e);

    this.hemi.color.copy(st.hemiSky);
    this.hemi.groundColor.copy(st.hemiGround);
    this.hemi.intensity = st.hemi * lerp(1, 0.3, e);

    // sun with texel-snapped shadow follow
    this.sun.color.copy(st.sunColor);
    this.sun.intensity = st.sun * (1 - e);
    this.sun.castShadow = e < 0.98;
    const dir = st.sunDir;
    this._xl.crossVectors(this._up, dir).normalize();
    this._yl.crossVectors(dir, this._xl).normalize();
    const texel = (this.shadowExtent * 2) / this.sun.shadow.mapSize.x;
    const cx = Math.round(focus.dot(this._xl) / texel) * texel;
    const cy = Math.round(focus.dot(this._yl) / texel) * texel;
    const cd = focus.dot(dir);
    this._c.copy(this._xl).multiplyScalar(cx).addScaledVector(this._yl, cy).addScaledVector(dir, cd);
    this.sun.target.position.copy(this._c);
    this.sun.position.copy(this._c).addScaledVector(dir, 230);
    this.sun.target.updateMatrixWorld();

    renderer.toneMappingExposure = st.exposure;

    // clouds drift and wrap around the camera
    const cm = this.clouds;
    const cp = camera.position;
    const wind = this.time * 3.5;
    for (let i = 0; i < this.cloudCount; i++) {
      const c = this.cloudData[i];
      let x = c.x + wind - cp.x, z = c.z + wind * 0.3 - cp.z;
      x = ((x + 1600) % 3200 + 3200) % 3200 - 1600;
      z = ((z + 1600) % 3200 + 3200) % 3200 - 1600;
      const vis = smoothstep(c.thr, c.thr + 0.12, st.cloudAmount);
      const sc = c.s * vis;
      this._p.set(cp.x + x, Math.max(c.y, cp.y + 110), cp.z + z);
      this._q.setFromAxisAngle(this._up, c.r);
      this._sv.set(sc * 1.5, sc * 0.7, sc);
      this._m.compose(this._p, this._q, this._sv);
      cm.setMatrixAt(i, this._m);
    }
    cm.instanceMatrix.needsUpdate = true;
    const cu = this.cloudMat.uniforms;
    cu.uCloud.value.copy(st.cloud).lerp(st.fog, 0.08);
    cu.uShade.value.copy(st.cloud).lerp(st.skyTop, 0.3).multiplyScalar(0.8);
    cu.uSunDir.value.copy(st.sunDir);
    cu.uSunColor.value.copy(st.sunColor);
    cu.uHaze.value.copy(st.fog).lerp(st.horizon, 0.5);
  }
}
