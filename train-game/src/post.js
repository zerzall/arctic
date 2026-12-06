// Post-processing: a half-float multisampled scene target, a dual-filter bloom chain and a composite pass
// with a colour grade tied to the region's atmosphere, a vignette and dither.
//
// The scene target is "display referred": it is flagged like a WebXR target so every material still applies its own
// tone mapping and sRGB encoding (fog, sky and clouds keep exactly the look they have on the bare canvas), while the
// half-float storage lets emissive materials exceed 1.0, which is what the bloom picks up.
import * as THREE from 'three';
import { HDR } from './util.js';

const VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

// 13-tap downsample from "Next generation post processing in Call of Duty: Advanced Warfare".
// The first pass also applies the brightness threshold and a Karis average so single hot pixels don't sparkle.
const DOWN_FRAG = /* glsl */ `
uniform sampler2D tSrc;
uniform vec2 uTexel;
uniform float uFirst;
uniform float uThreshold;
uniform float uKnee;
varying vec2 vUv;

vec3 pre(vec3 c) {
  if (uFirst < 0.5) return c;
  float br = max(c.r, max(c.g, c.b));
  float soft = clamp(br - uThreshold + uKnee, 0.0, 2.0 * uKnee);
  soft = soft * soft / (4.0 * uKnee + 1e-5);
  float k = max(soft, br - uThreshold) / max(br, 1e-5);
  return c * max(k, 0.0);
}
vec3 tap(vec2 o) { return pre(texture2D(tSrc, vUv + o * uTexel).rgb); }
float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

void main() {
  vec3 a = tap(vec2(-2.0, 2.0)), b = tap(vec2(0.0, 2.0)), c = tap(vec2(2.0, 2.0));
  vec3 d = tap(vec2(-2.0, 0.0)), e = tap(vec2(0.0, 0.0)), f = tap(vec2(2.0, 0.0));
  vec3 g = tap(vec2(-2.0, -2.0)), h = tap(vec2(0.0, -2.0)), i = tap(vec2(2.0, -2.0));
  vec3 j = tap(vec2(-1.0, 1.0)), k = tap(vec2(1.0, 1.0)), l = tap(vec2(-1.0, -1.0)), m = tap(vec2(1.0, -1.0));
  vec3 g0 = (a + b + d + e) * 0.25;
  vec3 g1 = (b + c + e + f) * 0.25;
  vec3 g2 = (d + e + g + h) * 0.25;
  vec3 g3 = (e + f + h + i) * 0.25;
  vec3 g4 = (j + k + l + m) * 0.25;
  vec3 col;
  if (uFirst > 0.5) {
    float w0 = 0.125 / (1.0 + lum(g0)), w1 = 0.125 / (1.0 + lum(g1)), w2 = 0.125 / (1.0 + lum(g2));
    float w3 = 0.125 / (1.0 + lum(g3)), w4 = 0.5 / (1.0 + lum(g4));
    col = (g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3 + g4 * w4) / (w0 + w1 + w2 + w3 + w4);
  } else {
    col = (g0 + g1 + g2 + g3) * 0.125 + g4 * 0.5;
  }
  gl_FragColor = vec4(col, 1.0);
}`;

// 3x3 tent upsample, added onto the larger level
const UP_FRAG = /* glsl */ `
uniform sampler2D tSrc;
uniform vec2 uTexel;
uniform float uWeight;
varying vec2 vUv;
void main() {
  vec2 t = uTexel;
  vec3 s = texture2D(tSrc, vUv + vec2(-t.x, t.y)).rgb + 2.0 * texture2D(tSrc, vUv + vec2(0.0, t.y)).rgb + texture2D(tSrc, vUv + vec2(t.x, t.y)).rgb
         + 2.0 * texture2D(tSrc, vUv + vec2(-t.x, 0.0)).rgb + 4.0 * texture2D(tSrc, vUv).rgb + 2.0 * texture2D(tSrc, vUv + vec2(t.x, 0.0)).rgb
         + texture2D(tSrc, vUv + vec2(-t.x, -t.y)).rgb + 2.0 * texture2D(tSrc, vUv + vec2(0.0, -t.y)).rgb + texture2D(tSrc, vUv + vec2(t.x, -t.y)).rgb;
  gl_FragColor = vec4(s * (uWeight / 16.0), 1.0);
}`;

const COMP_FRAG = /* glsl */ `
uniform sampler2D tScene;
uniform sampler2D tBloom;
uniform float uBloom;
uniform float uSat;
uniform float uContrast;
uniform float uVig;
uniform float uTime;
uniform float uAspect;
uniform vec3 uShadow;
uniform vec3 uHigh;
uniform vec2 uTexel;
uniform float uSharp;
varying vec2 vUv;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec3 c = texture2D(tScene, vUv).rgb;
  if (uSharp > 0.0) {
    // contrast adaptive sharpening (after AMD CAS): crisper edges without halos, strongest where there is headroom
    vec3 b = texture2D(tScene, vUv + vec2(0.0, -uTexel.y)).rgb;
    vec3 d = texture2D(tScene, vUv + vec2(-uTexel.x, 0.0)).rgb;
    vec3 f = texture2D(tScene, vUv + vec2(uTexel.x, 0.0)).rgb;
    vec3 h = texture2D(tScene, vUv + vec2(0.0, uTexel.y)).rgb;
    vec3 mn = min(min(min(b, d), min(f, h)), c);
    vec3 mx = max(max(max(b, d), max(f, h)), c);
    vec3 amp = sqrt(clamp(min(mn, 1.0 - mx) / max(mx, vec3(1e-4)), 0.0, 1.0));
    vec3 w = amp * (-1.0 / mix(8.0, 5.0, clamp(uSharp, 0.0, 1.0)));
    c = (c + (b + d + f + h) * w) / (1.0 + 4.0 * w);
  }
  c += texture2D(tBloom, vUv).rgb * uBloom;
  // split toning: shadows lean towards the sky, highlights towards the sun
  float l = dot(clamp(c, 0.0, 1.0), vec3(0.2126, 0.7152, 0.0722));
  c *= mix(uShadow, uHigh, smoothstep(0.1, 0.9, l));
  vec3 d = min(c, vec3(16.0));
  float g = dot(d, vec3(0.299, 0.587, 0.114));
  d = max(mix(vec3(g), d, uSat), 0.0);
  // gentle S curve around mid grey; only the displayable part is bent, anything hotter than 1.0 is left alone
  vec3 dc = clamp(d, 0.0, 1.0);
  d += (dc * dc * (3.0 - 2.0 * dc) - dc) * uContrast;
  // hot colours roll off towards white instead of clipping one channel at a time, so a cyan window stays cyan
  float mx = max(d.r, max(d.g, d.b));
  if (mx > 1.0) d = mix(d / mx, vec3(1.0), clamp((mx - 1.0) * 0.35, 0.0, 0.8));
  vec2 q = (vUv - 0.5) * vec2(uAspect, 1.0);
  float v = smoothstep(0.45, 1.35, length(q) * 1.25);
  d *= 1.0 - uVig * v * v;
  // triangular dither hides banding in the sky gradients
  float n = hash12(gl_FragCoord.xy + fract(uTime * 7.31) * 113.0) + hash12(gl_FragCoord.yx * 1.37 + fract(uTime * 3.17) * 71.0) - 1.0;
  d += n * (1.4 / 255.0);
  gl_FragColor = vec4(d, 1.0);
}`;

const _v2 = new THREE.Vector2();
const _c = new THREE.Color();

export class Post {
  constructor(renderer) {
    this.renderer = renderer;
    this.supported = renderer.extensions.has('EXT_color_buffer_half_float') || renderer.extensions.has('EXT_color_buffer_float');
    this.enabled = false;
    this.level = 0;
    this.sceneRT = null;
    this.mips = [];
    this.w = 0;
    this.h = 0;
    /** values that follow the atmosphere, set by setAtmosphere() */
    this.p = { bloom: 0.5, sat: 1.05, contrast: 0.12, vig: 0.2 };
    this.threshold = 1.0;
    this.sharp = 0.3;
    this.knee = 0.18;
    renderer.info.autoReset = false;

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.mDown = new THREE.ShaderMaterial({
      uniforms: { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uFirst: { value: 1 }, uThreshold: { value: this.threshold }, uKnee: { value: this.knee } },
      vertexShader: VERT, fragmentShader: DOWN_FRAG, depthTest: false, depthWrite: false, toneMapped: false,
    });
    this.mUp = new THREE.ShaderMaterial({
      uniforms: { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uWeight: { value: 1 } },
      vertexShader: VERT, fragmentShader: UP_FRAG, depthTest: false, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending,
    });
    this.mComp = new THREE.ShaderMaterial({
      uniforms: {
        tScene: { value: null }, tBloom: { value: null }, uBloom: { value: 0.5 }, uSat: { value: 1 }, uContrast: { value: 0 }, uVig: { value: 0.2 },
        uTime: { value: 0 }, uAspect: { value: 1.6 }, uTexel: { value: new THREE.Vector2() }, uSharp: { value: 0.3 }, uShadow: { value: new THREE.Color(1, 1, 1) }, uHigh: { value: new THREE.Color(1, 1, 1) },
      },
      vertexShader: VERT, fragmentShader: COMP_FRAG, depthTest: false, depthWrite: false, toneMapped: false,
    });
    this.quad = new THREE.Mesh(geo, this.mDown);
    this.quad.frustumCulled = false;
    this.fsScene = new THREE.Scene();
    this.fsScene.add(this.quad);
  }

  setSharpness(k) { this.sharp = k; }

  /** 0 = off (render straight to the canvas), 1 = 2x MSAA + 4 bloom levels, 2 = 4x MSAA + 5 bloom levels */
  setLevel(level) {
    if (!this.supported) level = 0;
    this.level = level;
    this.enabled = level > 0;
    HDR.value = this.enabled ? 1 : 0;
    if (!this.enabled) { this.disposeTargets(); return; }
    this.disposeTargets();
    this.build();
  }

  disposeTargets() {
    if (this.sceneRT) { this.sceneRT.dispose(); this.sceneRT = null; }
    for (const m of this.mips) m.dispose();
    this.mips = [];
  }

  /** (Re)create the targets for the canvas's current drawing buffer size. */
  build() {
    if (!this.enabled) return;
    const r = this.renderer;
    r.getDrawingBufferSize(_v2);
    const w = Math.max(2, Math.floor(_v2.x)), h = Math.max(2, Math.floor(_v2.y));
    this.w = w; this.h = h;
    this.disposeTargets();
    const samples = this.level >= 2 ? 4 : 2;
    this.sceneRT = new THREE.WebGLRenderTarget(w, h, {
      type: THREE.HalfFloatType, samples, depthBuffer: true, stencilBuffer: false,
      minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false,
    });
    // render with the canvas's tone mapping and sRGB output, like a WebXR layer does
    this.sceneRT.isXRRenderTarget = true;
    this.sceneRT.texture.colorSpace = THREE.SRGBColorSpace;
    const levels = this.level >= 2 ? 5 : 4;
    let mw = w, mh = h;
    for (let i = 0; i < levels; i++) {
      mw = Math.max(2, Math.ceil(mw / 2)); mh = Math.max(2, Math.ceil(mh / 2));
      this.mips.push(new THREE.WebGLRenderTarget(mw, mh, {
        type: THREE.HalfFloatType, depthBuffer: false, stencilBuffer: false,
        minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false,
      }));
    }
  }

  resize() {
    if (this.enabled) this.build();
  }

  /** Pull the grade from the blended atmosphere state. */
  setAtmosphere(st, enclosure) {
    const p = this.p;
    p.bloom = st.bloom; p.sat = st.sat; p.contrast = st.contrast; p.vig = st.vig * 0.75 + enclosure * 0.22;
    const U = this.mComp.uniforms;
    // tints are normalised so they only pull colour, never change overall brightness much
    _c.copy(st.sunColor); let m = Math.max(_c.r, _c.g, _c.b, 1e-4);
    U.uHigh.value.setRGB(1, 1, 1).lerp(_c.multiplyScalar(1 / m), 0.2);
    _c.copy(st.hemiSky); m = Math.max(_c.r, _c.g, _c.b, 1e-4);
    U.uShadow.value.setRGB(1, 1, 1).lerp(_c.multiplyScalar(1 / m), 0.16);
  }

  render(scene, camera, time) {
    const r = this.renderer;
    const U = this.mComp.uniforms;
    r.info.reset();
    r.setRenderTarget(this.sceneRT);
    r.render(scene, camera);

    // bloom: threshold + downsample chain
    const mips = this.mips;
    this.quad.material = this.mDown;
    const D = this.mDown.uniforms;
    D.uThreshold.value = this.threshold; D.uKnee.value = this.knee;
    for (let i = 0; i < mips.length; i++) {
      const src = i === 0 ? this.sceneRT : mips[i - 1];
      D.tSrc.value = src.texture;
      D.uTexel.value.set(1 / src.width, 1 / src.height);
      D.uFirst.value = i === 0 ? 1 : 0;
      r.setRenderTarget(mips[i]);
      r.render(this.fsScene, this.cam);
    }
    // upsample chain, each level added onto the next larger one
    this.quad.material = this.mUp;
    const UP = this.mUp.uniforms;
    const prevAuto = r.autoClear;
    r.autoClear = false;
    for (let i = mips.length - 1; i >= 1; i--) {
      UP.tSrc.value = mips[i].texture;
      UP.uTexel.value.set(1 / mips[i].width, 1 / mips[i].height);
      UP.uWeight.value = 1;
      r.setRenderTarget(mips[i - 1]);
      r.render(this.fsScene, this.cam);
    }
    r.autoClear = prevAuto;

    // composite to the canvas
    this.quad.material = this.mComp;
    U.tScene.value = this.sceneRT.texture;
    U.tBloom.value = mips[0].texture;
    U.uBloom.value = this.p.bloom;
    U.uSat.value = this.p.sat;
    U.uContrast.value = this.p.contrast;
    U.uVig.value = this.p.vig;
    U.uTime.value = time;
    U.uAspect.value = this.w / this.h;
    U.uTexel.value.set(1 / this.w, 1 / this.h);
    U.uSharp.value = this.sharp;
    r.setRenderTarget(null);
    r.render(this.fsScene, this.cam);
  }
}
