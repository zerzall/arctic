// Pearlwater, the island: its sand, its sea, and what grows, stands and swims there. Laid out in isle.js.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { ARCH, BED, ISLE, LANDING, LIGHT, NAUTILUS, PALM, PIER, POOL, POOLS, PUFFER, bed, isleHeight, lie, ramp } from './isle.js';
import { clamp, mix, noise, random, smooth } from './world.js';
import { NOISE_GLSL, byHour, night, patch, time } from './shading.js';
import { Kit, vec } from './kit.js';

const TAU = Math.PI * 2, { x: X, z: Z } = ISLE, at = (u, y, v) => vec(X + u, y, Z + v);
const PEARL = [1, 0.93, 0.86], CORAL = [0.93, 0.5, 0.4], CREAM = [0.95, 0.86, 0.72];
const tide = { value: 0 }; // how high the water stands at the shore: it breathes in and out

/** GLSL: the net of light that waves throw on the bottom. */
const NET_GLSL = /* glsl */`float lightNet(vec2 p, float t){ float a = abs(vnoise(p + vec2(t * .5, t * .3) + 1.5 * vnoise(p * .7 - t * .2)) - .5), b = abs(vnoise(p * 1.35 - vec2(t * .35, -t * .4) + 11.) - .5); return pow(1. - min(a, b) * 2., 9.); }`;
const at3 = 'vec3 inWorld = cameraPosition - vViewPosition * mat3(viewMatrix);';

// -- the ground ----------------------------------------------------------------------------------
function land(tex, fine) {
  const parts = [], own = {};
  const sheet = (u0, v0, wide, step, inset) => {
    const n = Math.round(wide / step) + 1, P = new Float32Array(n * n * 3), M = new Float32Array(n * n * 3), index = [], pu = POOLS.x - X, pv = POOLS.z - Z;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const u = u0 + i * step, v = v0 + j * step, k = (j * n + i) * 3, y = lie(u, v, own), inner = Math.max(Math.abs(u - pu), Math.abs(v - pv));
      P[k] = u; P[k + 1] = y - (!inset && inner < 11 ? 0.6 : 0); P[k + 2] = v; // the pools have a finer sheet of their own
      M[k] = own.green; M[k + 1] = own.rock; M[k + 2] = 1;
      if (i < n - 1 && j < n - 1) { const a = j * n + i; index.push(a, a + n, a + 1, a + 1, a + n, a + n + 1); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('aMade', new THREE.BufferAttribute(M, 3)); g.setIndex(index); g.computeVertexNormals();
    parts.push(g);
  };
  sheet(-ISLE.half, -ISLE.half, ISLE.half * 2, 1);
  sheet(POOLS.x - X - 12, POOLS.z - Z - 12, 24, fine ? 0.125 : 0.25, true);
  const material = patch(new THREE.MeshStandardMaterial({ roughness: 0.95 }), 'isle-ground', shader => {
    Object.assign(shader.uniforms, { t_cliff: { value: tex.cliff }, t_cliff_n: { value: tex.cliff_n }, t_moss: { value: tex.moss }, uTide: tide });
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aMade; varying vec3 vMade, vLie;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMade = aMade; vLie = position;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vMade, vLie; uniform sampler2D t_cliff, t_cliff_n, t_moss; uniform float uTime, uTide, uNight, uDusk; ${NOISE_GLSL} ${NET_GLSL}
      // One line of bare footprints along the lagoon: how deep (x), and which way its walls lean (yz).
      vec3 footprints(vec2 p, float y){ float on = -log(max(1. - y / 1.9, .02)) / .075, a = atan(p.x, p.y), s = a * 54., n = floor(s / .62), side = mod(n, 2.) * 2. - 1.;
        vec2 q = vec2(on - 2.9 - .3 * sin(s * .21) - .2 * sin(s * .083), (s / .62 - n - .5) * .62) + vec2(side * .1 + .03 * (hash21(vec2(n, 3.)) - .5), .08 * (hash21(vec2(n, 7.)) - .5));
        vec2 ball = vec2(q.x, q.y - .06) / vec2(.052, .075), heel = vec2(q.x, q.y + .075) / vec2(.036, .046); float b = dot(ball, ball), h = dot(heel, heel); vec2 w = b < h ? ball : heel; float d = min(b, h), much = step(length(p), 60.);
        vec2 out2 = normalize(p + 1e-4), way = vec2(out2.y, -out2.x), lean = (out2 * w.x + way * w.y) * smoothstep(.25, .9, d) * smoothstep(2.1, 1.1, d); return vec3(smoothstep(1.2, .5, d) - .4 * smoothstep(1., 1.5, d) * smoothstep(2.6, 1.6, d), lean) * much; }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      vec2 p_ = vLie.xz; float off_ = length(vViewPosition), high_ = vLie.y - uTide, wide_ = fbm2(p_ * .09), fine_ = vnoise(p_ * 34.) * smoothstep(9., 2., off_), grain_ = vnoise(p_ * 5.3), steep_ = smoothstep(.86, .6, normalize(vNormal * mat3(viewMatrix)).y);
      float near1_ = dot(texture2D(t_cliff, mix(p_, vec2(p_.x + p_.y, vLie.y * 1.4), step(.5, steep_)) * .71 + .37).rgb, vec3(.33)), tuft_ = dot(texture2D(t_moss, p_ * .31).rgb, vec3(.5)) * .7 + dot(texture2D(t_moss, p_ * .083 + .3).rgb, vec3(.5)) * .5;
      vec3 sand_ = mix(vec3(.50, .375, .235), vec3(.60, .485, .335), wide_) * (.93 + .1 * grain_ + .2 * (fine_ - .5 * smoothstep(9., 2., off_)));
      // Wind has combed the dry sand in places; elsewhere it is trodden.
      float comb_ = dot(p_, vec2(.87, .49)) * 40. + 9. * vnoise(p_ * .55) + 2.2 * vnoise(p_ * 2.1), dry_ = smoothstep(.42, .7, high_), combed_ = dry_ * smoothstep(.38, .62, vnoise(p_ * .19 + 6.)) * smoothstep(22., 6., off_); sand_ *= 1. + .13 * sin(comb_) * combed_;
      vec3 print_ = footprints(p_, vLie.y) * smoothstep(26., 12., off_); sand_ *= 1. - .42 * print_.x;
      float shells_ = step(.972, hash21(floor(p_ * 13.))) * smoothstep(.34, .2, length((fract(p_ * 13.) - .5) * vec2(1., 1.5))) * smoothstep(11., 4., off_) * smoothstep(1.5, .5, high_); sand_ = mix(sand_, mix(vec3(.84, .72, .64), vec3(.33, .25, .19), step(.5, hash21(floor(p_ * 13.) + 5.))), shells_);
      float weed_ = vnoise(p_ * vec2(33., 21.)) * .45 + vnoise(p_.yx * vec2(83., 47.) + 5.) * .35 + vnoise(p_ * 4.3) * .2, line_ = exp(-pow((high_ - .46 - .2 * (wide_ - .5) - .1 * vnoise(p_ * 1.3)) * 21., 2.)); sand_ = mix(sand_, vec3(.13, .085, .045), smoothstep(.47, .38, weed_ + .22 * (1. - line_)) * smoothstep(.12, .5, line_) * .8); // what the last high water left behind
      float damp_ = smoothstep(.30, .03, high_ + .05 * (vnoise(p_ * .8) - .5) + .02 * (grain_ - .5)); sand_ *= mix(vec3(1.), vec3(.52, .47, .44), damp_ * smoothstep(-.6, .0, high_));
      // Turf and stone end where their own tufts and cracks say, not in a haze.
      float edge_ = vMade.x + .34 * (vnoise(p_ * 1.3) - .5) + .2 * (vnoise(p_ * 7.) - .5) + .95 * (tuft_ - .40) - .62 * smoothstep(.56, .9, vnoise(p_ * .7 + 3.) * .8 + .2 * vnoise(p_ * 3.1)), green_ = smoothstep(.42, .53, edge_), rock_ = smoothstep(.42, .54, vMade.y + .16 * (grain_ - .5) + 1.5 * (near1_ - .115));
      sand_ *= mix(vec3(1.), vec3(.72, .69, .6), smoothstep(.02, .42, edge_) * dry_);
      vec3 turf_ = mix(vec3(.085, .125, .03), vec3(.20, .215, .062), smoothstep(.3, .7, wide_ + .3 * (grain_ - .5))) * (.35 + 2.1 * tuft_) * mix(.55, 1., smoothstep(.45, .75, edge_));
      vec3 stone_ = mix(texture2D(t_cliff, p_ * .17).rgb, texture2D(t_cliff, vec2(p_.x + p_.y, vLie.y * 1.4) * .17).rgb, steep_); float fine2_ = dot(texture2D(t_cliff, p_.yx * 1.9 + .11).rgb, vec3(.33)); stone_ = (.32 + 1.5 * dot(stone_, vec3(.33))) * (.35 + 1.1 * near1_ + 1.1 * fine2_) * mix(vec3(.60, .53, .44), vec3(.70, .66, .59), wide_);
      stone_ = mix(stone_, vec3(.10, .115, .06) * (.4 + 2. * near1_), smoothstep(.42, .08, high_ + 1.2 * (near1_ - .115)) * .75); // weed at the waterline
      diffuseColor.rgb = mix(mix(sand_, turf_, green_), stone_, rock_);
      float under_ = smoothstep(.02, -.12, high_);
      diffuseColor.rgb *= mix(vec3(1.), vec3(.8, .95, .92) * exp(min(high_, 0.) * vec3(.85, .10, .13)), under_); // the red goes first
      float damper_ = max(damp_ * (1. - under_) * (1. - green_), 0.);`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, mix(.24, .55 + near1_, rock_), damper_ * .85);')
      .replace('#include <normal_fragment_maps>', `{ float bare_ = (1. - green_) * (1. - rock_); vec3 l = vec3(0.);
        vec2 g = vec2(vnoise(p_ * 21. + 3.), vnoise(p_ * 21. + 9.)) - .5, lump = vec2(vnoise(p_ * 6.1 + 3.), vnoise(p_ * 6.1 + 9.)) - .5;
        l.xz -= (vec2(.87, .49) * cos(comb_) * .34 * combed_ + (g * .5 * smoothstep(8., 2., off_) + lump * .55 * smoothstep(30., 6., off_) * (1. - .7 * combed_)) * dry_) * bare_;
        l.xz -= print_.yz * .55 * bare_;
        vec2 wall = vec2(p_.x + p_.y, vLie.y * 1.4), a = mix(texture2D(t_cliff_n, p_ * .43).xy, texture2D(t_cliff_n, wall * .43).xy, steep_) * 2. - 1., b = mix(texture2D(t_cliff_n, p_ * 1.6 + .4).xy, texture2D(t_cliff_n, wall * 1.6 + .4).xy, steep_) * 2. - 1.; a = a * 1.1 + b * .8 * smoothstep(22., 5., off_);
        l += mix(vec3(a.x, 0., a.y), vec3(a.x * .7, a.y, a.x * .7), steep_) * rock_;
        normal = normalize(normal + mat3(viewMatrix) * l); }`)
      .replace('#include <opaque_fragment>', `if (high_ < 0.) { float deep = -high_; outgoingLight *= 1. + (lightNet(p_ * 1.15, uTime) - .22) * 1.5 * smoothstep(0., .5, deep) * smoothstep(5., 1.2, deep) * (1. - .8 * uDusk) * smoothstep(60., 15., off_);
        outgoingLight += vec3(.02, .5, .55) * uNight * vMade.y * pow(vnoise(p_ * 3.3 + uTime * .06), 5.) * 2.2 * smoothstep(0., .1, deep); }
      #include <opaque_fragment>`);
  });
  return parts.map((g, i) => { const m = new THREE.Mesh(g, material); m.position.set(X, 0, Z); m.receiveShadow = true; m.castShadow = !i; return m; });
}

// -- the sea --------------------------------------------------------------------------------------
function sea() {
  const half = new Uint16Array(BED * BED), h = bed();
  for (let i = 0; i < half.length; i++) half[i] = THREE.DataUtils.toHalfFloat(h[i]);
  const map = new THREE.DataTexture(half, BED, BED, THREE.RedFormat, THREE.HalfFloatType); map.magFilter = map.minFilter = THREE.LinearFilter; map.needsUpdate = true;
  // The pools have a closer map of their own, or their edges would be cut in steps.
  const PN = 193, pool = new Uint16Array(PN * PN); for (let j = 0; j < PN; j++) for (let i = 0; i < PN; i++) pool[j * PN + i] = THREE.DataUtils.toHalfFloat(lie(POOLS.x - X - 12 + i / 8, POOLS.z - Z - 12 + j / 8));
  const close = new THREE.DataTexture(pool, PN, PN, THREE.RedFormat, THREE.HalfFloatType); close.magFilter = close.minFilter = THREE.LinearFilter; close.needsUpdate = true;
  const g = new THREE.CircleGeometry(880, 90).rotateX(-TAU / 4);
  const material = patch(new THREE.MeshStandardMaterial({ transparent: true, roughness: 0.1, depthWrite: false, envMapIntensity: 1.15 }), 'isle-sea', shader => {
    Object.assign(shader.uniforms, { uBed: { value: map }, uPool: { value: close }, uTide: tide });
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTide; varying vec2 vSea;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvSea = position.xz; transformed.y += uTide;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>
      varying vec2 vSea; uniform sampler2D uBed, uPool; uniform float uTime, uTide, uDusk, uNight; ${NOISE_GLSL}
      float swell(vec2 p){ float t = uTime; return vnoise(p * .34 + vec2(t * .32, t * .5)) * 1.1 + vnoise(p * .9 - vec2(t * .55, -t * .4)) * .5 + vnoise(p * 2.3 + vec2(-t * .8, t * .9)) * .2; }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      float off_ = length(vViewPosition); vec2 b_ = (vSea + ${ISLE.half.toFixed(1)}) / ${(ISLE.half * 2).toFixed(1)}; float land_ = texture2D(uBed, clamp(b_, .002, .998)).r, far_ = max(max(abs(vSea.x), abs(vSea.y)) - ${(ISLE.half - 1).toFixed(1)}, 0.);
      vec2 pool_ = vSea - vec2(${(POOLS.x - X).toFixed(1)}, ${(POOLS.z - Z).toFixed(1)}); float calm_ = smoothstep(9.2, 7.6, length(pool_ - vec2(0., .6))); land_ = mix(land_, texture2D(uPool, clamp((pool_ + 12.) / 24., .003, .997)).r, step(max(abs(pool_.x), abs(pool_.y)), 11.8));
      float deep_ = max(uTide - land_ + .03 * calm_, 0.) + far_ * .3, still_ = max(smoothstep(68., 50., length(vSea)), calm_);
      float wob_ = vnoise(vSea * .55 + uTime * .05), lace_ = vnoise(vSea * 3.4 + vec2(uTime * .22, -uTime * .17)) * .6 + vnoise(vSea * 8.5 - uTime * .3) * .4;
      vec3 body_ = mix(vec3(.035, .50, .47), vec3(.008, .27, .42), smoothstep(.5, 2.8, deep_)); body_ = mix(body_, vec3(.006, .10, .24), smoothstep(3., 10., deep_ + wob_)); body_ *= .9 + .2 * fbm2(vSea * .03 + uTime * .01);
      float thick_ = 1. - exp(-deep_ * mix(.5, .85, smoothstep(.6, 3., deep_)));
      float beat_ = sin(deep_ * mix(5.2, 9., still_) + uTime * .95 - wob_ * 5.), run_ = smoothstep(.72, 1., beat_) * smoothstep(1.5, .25, deep_) * mix(1., .35, still_);
      float edge_ = smoothstep(.13 + .06 * wob_, .0, deep_), foam_ = clamp(edge_ * smoothstep(.2, .52, lace_ + edge_ * .3) + run_ * smoothstep(.42, .66, lace_), 0., 1.);
      foam_ = max(foam_, (1. - still_) * smoothstep(.8, .95, vnoise(vSea * .21 + vec2(uTime * .13, uTime * .2))) * smoothstep(.45, .8, lace_) * smoothstep(2., 5., deep_) * .5 * smoothstep(90., 30., off_));
      foam_ = mix(foam_, smoothstep(.09, .02, deep_) * smoothstep(.45, .75, lace_) * .22, calm_); body_ = mix(body_, vec3(.03, .20, .19), calm_ * .8);
      diffuseColor.rgb = mix(body_, vec3(.94, .98, .97), foam_);`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(mix(.07, .26, smoothstep(20., 260., off_)), .8, foam_);')
      .replace('#include <normal_fragment_maps>', `vec2 e_ = vec2(.06 + off_ * .004, 0.); float s0_ = swell(vSea); vec2 lean_ = vec2(swell(vSea + e_) - s0_, swell(vSea + e_.yx) - s0_) / e_.x * mix(.13, .055, still_) * smoothstep(0., .5, deep_) / (1. + off_ * .006);
      normal = normalize(mat3(viewMatrix) * vec3(-lean_.x, 1., -lean_.y));
      float skim_ = pow(1. - max(dot(normal, normalize(vViewPosition)), 0.), 5.); diffuseColor.a = max(max(thick_, foam_ * .92), skim_) * smoothstep(0., .015, deep_);`)
      .replace('#include <opaque_fragment>', `outgoingLight += vec3(.01, .30, .34) * uNight * smoothstep(1.6, .1, deep_) * smoothstep(.45, .8, lace_) * smoothstep(.3, .95, beat_) * 1.6; // at night the waves glow as they break
      #include <opaque_fragment>`);
  });
  const mesh = new THREE.Mesh(g, material); mesh.position.set(X, 0, Z); mesh.renderOrder = 2; mesh.receiveShadow = true;
  const floor = new THREE.Mesh(new THREE.RingGeometry(ISLE.half * 0.98, 880, 60).rotateX(-TAU / 4), new THREE.MeshBasicMaterial({ color: 0x04202e })); floor.position.set(X, -11.5, Z);
  return [mesh, floor];
}

// -- palms, bushes and grass ------------------------------------------------------------------------
const paint = (g, colour) => { g = g.index ? g.toNonIndexed() : g; const n = g.attributes.position.count, c = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.set(typeof colour === 'function' ? colour(g.attributes.position.getX(i), g.attributes.position.getY(i), g.attributes.position.getZ(i)) : colour, i * 3); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.deleteAttribute('uv'); return g; };
/** What bends in the wind: `aBend` says how much, 0 where it holds on. */
const swaying = (key, options, more = '') => patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, side: THREE.DoubleSide, ...options }), key, shader => {
  shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nattribute float aBend; uniform float uTime; varying float vBend; varying vec3 vStem;')
    .replace('#include <begin_vertex>', `#include <begin_vertex>
      vBend = aBend; vStem = position; { vec3 o_ = vec3(instanceMatrix[3].x, 0., instanceMatrix[3].z); float t_ = uTime + o_.x * .13 + o_.z * .09, b_ = aBend * aBend; vec3 push_ = vec3(sin(t_ * .8) * .6 + .5, 0., cos(t_ * .63) * .4) * b_ * .3; push_.y -= b_ * .12 * (1. + sin(t_ * 1.7 + position.x * 1.3)); push_ += normalize(position + .001) * sin(t_ * 4.3 + position.x * 3. + position.z * 2.1) * .035 * b_; transformed += push_ * mat3(instanceMatrix) / dot(instanceMatrix[0].xyz, instanceMatrix[0].xyz); }`);
  shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vBend; varying vec3 vStem; uniform float uDusk;').replace('#include <color_fragment>', '#include <color_fragment>\nif (vBend < .001) { float r = fract(vStem.y * 6.5 + .25 * sin(atan(vStem.z, vStem.x) * 2.)), f = fract(sin(dot(floor(vec2(vStem.y * 6.5, atan(vStem.z, vStem.x) * 9.)), vec2(12.9, 78.2))) * 43758.5); diffuseColor.rgb *= mix(1., (.55 + .75 * smoothstep(.0, .3, r) * smoothstep(1.25, .6, r)) * (.86 + .28 * f), smoothstep(30., 8., length(vViewPosition))); }').replace('#include <opaque_fragment>', `#if NUM_DIR_LIGHTS > 0
      { float through = max(dot(-directionalLights[0].direction, normalize(vViewPosition)) * -1., 0.); outgoingLight += diffuseColor.rgb * vec3(1., 1.05, .45) * pow(max(dot(directionalLights[0].direction, -normalize(vViewPosition)), 0.), 2.) * directionalLights[0].color * .10 * step(.02, vBend); }
      #endif
      ${more}
      #include <opaque_fragment>`);
});
const bendy = (g, bend) => { const P = g.attributes.position, b = new Float32Array(P.count); for (let i = 0; i < P.count; i++) b[i] = typeof bend === 'function' ? bend(P.getX(i), P.getY(i), P.getZ(i)) : bend; g.setAttribute('aBend', new THREE.BufferAttribute(b, 1)); return g; };

function palm(seed, fine) {
  const rnd = random(seed), tall = 6.4 + rnd() * 2.6, lean = 1.6 + rnd() * 2.2, spine = k => vec(lean * k * k, tall * k, 0.5 * Math.sin(k * 2.4) * (seed % 2 ? 1 : -1)), parts = [], rings = fine ? 26 : 15, sides = fine ? 11 : 7;
  { const P = [], N = [], C = [], I = [], n = vec();
    for (let j = 0; j <= rings; j++) { const k = j / rings, c = spine(k), r = (0.13 + 0.15 * Math.exp(-k * 9) + 0.03 * (1 - k)) * (j % 2 ? 1.09 : 0.95);
      for (let i = 0; i <= sides; i++) { const a = i / sides * TAU; n.set(Math.cos(a), 0.12 * (j % 2 ? 1 : -1), Math.sin(a)); P.push(c.x + n.x * r, c.y - 0.3 * (j ? 0 : 1), c.z + n.z * r); N.push(n.x, n.y, n.z); const t = (j % 2 ? 0.46 : 0.3) * (0.85 + 0.3 * rnd()); C.push(t, t * 0.88, t * 0.74); if (j < rings && i < sides) { const b = j * (sides + 1) + i; I.push(b, b + sides + 1, b + 1, b + 1, b + sides + 1, b + sides + 2); } } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I);
    parts.push(bendy(g.toNonIndexed(), (x, y) => 0.0)); }
  const top = spine(1), P = [], N = [], C = [], B = [], tri = (a, b, c, n, ca, cb, cc, ba, bb, bc) => { for (const [p, q, e] of [[a, ca, ba], [b, cb, bb], [c, cc, bc]]) { P.push(p.x, p.y, p.z); N.push(n.x, n.y, n.z); C.push(...q); B.push(e); } };
  const fronds = fine ? 19 : 14, leaves = fine ? 30 : 17;
  for (let f = 0; f < fronds; f++) {
    const a = f * 2.4 + rnd() * 0.4, up = 1.15 - 1.55 * (f / fronds) + rnd() * 0.15, long = 3.1 + rnd() * 0.8, old = smooth(0.8, 1, f / fronds), side = vec(-Math.sin(a), 0, Math.cos(a)), out = vec(Math.cos(a), 0, Math.sin(a));
    const rib = k => top.clone().addScaledVector(out, long * (k - 0.16 * k * k * k) * Math.cos(up * (1 - 0.3 * k))).add(vec(0, long * (Math.sin(up) * k - 0.62 * k * k), 0));
    const hue = k => { const t = 0.75 + 0.4 * k + 0.12 * rnd(); return [mix(0.2, 0.42, old) * t, mix(0.33, 0.3, old) * t, mix(0.055, 0.1, old) * t]; };
    for (let s = 0; s < 7; s++) { const k0 = s / 7, k1 = (s + 1) / 7, p0 = rib(k0), p1 = rib(k1), w = 0.035 * (1 - k0) + 0.008, c = [0.42, 0.42, 0.14]; tri(p0.clone().addScaledVector(side, w), p0.clone().addScaledVector(side, -w), p1, vec(0, 1, 0), c, c, c, k0, k0, k1); }
    for (let l = 1; l <= leaves; l++) for (const e of [-1, 1]) {
      const k = 0.1 + 0.9 * l / leaves, p = rib(k), ahead = rib(Math.min(1, k + 0.03)).sub(p).normalize(), wide = 0.95 * Math.sin(Math.PI * (0.12 + 0.82 * k)) ** 0.7 * (0.85 + 0.3 * rnd());
      const way = side.clone().multiplyScalar(e * 0.86).addScaledVector(ahead, 0.55).add(vec(0, 0.22, 0)).normalize(), mid = p.clone().addScaledVector(way, wide * 0.55), tip = p.clone().addScaledVector(way, wide).add(vec(0, -0.32 * wide - 0.12 * old, 0)), n = ahead.clone().cross(way).multiplyScalar(-e).normalize().add(vec(0, 0.35, 0)).normalize(), h = 0.03 + 0.012 * Math.sin(k * 3), c0 = hue(0), c1 = hue(0.6), c2 = hue(1);
      const a0 = p.clone().addScaledVector(ahead, -h * 0.6), a1 = p.clone().addScaledVector(ahead, h * 0.6), m0 = mid.clone().addScaledVector(ahead, -h), m1 = mid.clone().addScaledVector(ahead, h);
      tri(a0, a1, m0, n, c0, c0, c1, k, k, k + 0.12); tri(m0, a1, m1, n, c1, c0, c1, k + 0.12, k, k + 0.12); tri(m0, m1, tip, n, c1, c1, c2, k + 0.12, k + 0.12, k + 0.26);
    }
  }
  const crown = new THREE.BufferGeometry(); for (const [name, list, size] of [['position', P, 3], ['normal', N, 3], ['color', C, 3], ['aBend', B, 1]]) crown.setAttribute(name, new THREE.Float32BufferAttribute(list, size));
  parts.push(crown);
  for (let k = 0; k < 6; k++) { const a = k * 1.1; parts.push(bendy(paint(new THREE.SphereGeometry(0.13, 9, 7).scale(1, 1.2, 1).translate(top.x + Math.cos(a) * 0.2, top.y - 0.16 - 0.05 * (k % 2), top.z + Math.sin(a) * 0.2), k % 3 ? [0.3, 0.34, 0.09] : [0.46, 0.27, 0.1]), 0)); }
  return mergeGeometries(parts);
}
/** Leaves out of one root: broad ones for bushes, narrow ones for grass. */
function tuft(seed, { count, tall, wide, droop, hue, flower }) {
  const rnd = random(seed), P = [], N = [], C = [], B = [], push = (p, n, c, b) => { P.push(p.x, p.y, p.z); N.push(n.x, n.y, n.z); C.push(...c); B.push(b); };
  for (let i = 0; i < count; i++) {
    const a = i * 2.4 + rnd(), h = tall * (0.55 + 0.6 * rnd()), out = vec(Math.cos(a), 0, Math.sin(a)), side = vec(-Math.sin(a), 0, Math.cos(a)), from = out.clone().multiplyScalar(0.05 + 0.1 * rnd() * wide * 6), lean = 0.35 + 0.9 * i / count, tone = 0.75 + 0.45 * rnd(), rows = 4;
    const spot = k => from.clone().addScaledVector(out, h * lean * k * k * droop + h * 0.15 * k).add(vec(0, h * (k - 0.42 * lean * droop * k * k), 0)), w = k => wide * (0.7 + 0.5 * rnd() * 0) * Math.sin(Math.PI * Math.min(1, 0.12 + 0.88 * k)) ** 0.8;
    for (let r = 0; r < rows; r++) { const k0 = r / rows, k1 = (r + 1) / rows, p0 = spot(k0), p1 = spot(k1), up = k => { const n = side.clone().cross(spot(Math.min(1, k + 0.06)).sub(spot(k - 0.06))).normalize(); if (n.y < 0) n.negate(); return n.add(vec(0, 0.5, 0)).normalize(); }, n0 = up(k0), n1 = up(k1);
      const l0 = p0.clone().addScaledVector(side, w(k0)), r0 = p0.clone().addScaledVector(side, -w(k0)), l1 = p1.clone().addScaledVector(side, w(k1)), r1 = p1.clone().addScaledVector(side, -w(k1)), c0 = hue.map(q => q * tone * (0.45 + 0.65 * k0)), c1 = hue.map(q => q * tone * (0.45 + 0.65 * k1));
      const e = wide > 0.05 ? 0.34 : 0, L0 = n0.clone().addScaledVector(side, e), R0 = n0.clone().addScaledVector(side, -e), L1 = n1.clone().addScaledVector(side, e), R1 = n1.clone().addScaledVector(side, -e); // broad leaves are rounded across
      for (const [p, n, c, b] of [[l0, L0, c0, k0], [r0, R0, c0, k0], [l1, L1, c1, k1], [l1, L1, c1, k1], [r0, R0, c0, k0], [r1, R1, c1, k1]]) push(p, n, c, b * 0.6); }
  }
  if (flower) for (let i = 0; i < 5; i++) { const a = i * 2.2 + rnd(), c = vec(Math.cos(a) * tall * 0.42, tall * (0.62 + 0.2 * rnd()), Math.sin(a) * tall * 0.42), face = c.clone().setY(c.y * 0.6).normalize(), u = face.clone().cross(vec(0, 1, 0)).normalize(), v = u.clone().cross(face);
    for (let k = 0; k < 5; k++) { // petals: narrow at the throat, round and a little curled at the end
      const t0 = k / 5 * TAU, e = (r, q, lift) => c.clone().addScaledVector(u, Math.cos(t0 + q) * r).addScaledVector(v, Math.sin(t0 + q) * r).addScaledVector(face, lift), m = q => face.clone().addScaledVector(u, -Math.cos(t0 + q) * 0.45).addScaledVector(v, -Math.sin(t0 + q) * 0.45).normalize(), deep = [flower[0] * 0.45, flower[1] * 0.18, flower[2] * 0.3], pale = flower.map(q => Math.min(1, q * 0.85 + 0.12));
      const l = e(0.085, -0.6, 0.045), r = e(0.085, 0.6, 0.045), a = e(0.145, -0.36, 0.035), b = e(0.145, 0.36, 0.035), t = e(0.152, 0, 0.012);
      for (const [p, q, h] of [[c, 0, deep], [l, -0.6, flower], [r, 0.6, flower], [l, -0.6, flower], [a, -0.36, pale], [t, 0, pale], [l, -0.6, flower], [t, 0, pale], [r, 0.6, flower], [r, 0.6, flower], [t, 0, pale], [b, 0.36, pale]]) push(p, m(q), h, 0.5); }
    { const top = c.clone().addScaledVector(face, 0.13), gold = [1, 0.75, 0.2]; push(c.clone().addScaledVector(u, 0.012), u, gold, 0.5); push(top, face, gold, 0.5); push(c.clone().addScaledVector(u, -0.012), u, gold, 0.5); } }
  const g = new THREE.BufferGeometry(); for (const [name, list, size] of [['position', P, 3], ['normal', N, 3], ['color', C, 3], ['aBend', B, 1]]) g.setAttribute(name, new THREE.Float32BufferAttribute(list, size));
  return g;
}
function strew(geometry, material, spots, shade = true) {
  const mesh = new THREE.InstancedMesh(geometry, material, spots.length), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = vec();
  spots.forEach(([u, y, v, turn, size, tip = 0, flat = 1], i) => mesh.setMatrixAt(i, m.compose(at(u, y, v), q.setFromEuler(e.set(tip, turn, tip * 0.6)), s.set(size, size * flat, size))));
  mesh.castShadow = shade; mesh.receiveShadow = true; mesh.computeBoundingSphere(); return mesh;
}
/** Keeps the ways and the built things clear. */
const clearOf = (u, v, more = 0) => [[LANDING, 8], [LIGHT, 13], [NAUTILUS, 6.5], [ARCH, 6], [PUFFER, 6], [POOLS, 10], [PIER, 4]].every(([o, r]) => Math.hypot(u - o.x + X, v - o.z + Z) > r + more) && !(Math.abs(u - LANDING.x + X + 3) < 2.6 && v > 40 && v < 66);
function growing(fine) {
  const rnd = random(4242), own = {}, green = [], palms = [[], [], []], trunks = [];
  const spot = (most, want) => { for (let i = 0; i < most; i++) { const a = rnd() * TAU, r = 38 + rnd() * 50, u = Math.sin(a) * r, v = -Math.cos(a) * r, y = lie(u, v, own); if (want(u, v, y, own)) return [u, y, v]; } return null; };
  for (let i = 0; i < (fine ? 74 : 52); i++) { const p = spot(300, (u, v, y, o) => (o.green > 0.45 || (y > 0.8 && o.rock < 0.1 && rnd() < 0.05)) && clearOf(u, v, 1) && trunks.every(q => Math.hypot(q[0] - u, q[1] - v) > 3.6)); if (!p) continue;
    trunks.push([p[0], p[2]]); palms[i % 3].push([p[0], p[1] - 0.1, p[2], Math.atan2(-p[2] + 20 * (rnd() - 0.5), p[0] + 20 * (rnd() - 0.5)) * (rnd() < 0.7 ? 1 : -1) , 0.85 + rnd() * 0.4]); }
  palms[0].push([PALM.x - X, isleHeight(PALM.x, PALM.z) - 0.1, PALM.z - Z, 2.2, 1.2]); trunks.push([PALM.x - X, PALM.z - Z]);
  const leaf = swaying('isle-leaf', {}), all = [];
  palms.forEach((list, i) => all.push(strew(palm(i * 7 + 3, fine), leaf, list)));
  const kinds = [[{ count: 26, tall: 1.25, wide: 0.13, droop: 0.9, hue: [0.07, 0.16, 0.035], flower: [0.95, 0.2, 0.28] }, fine ? 120 : 70, 0.5, 0.6], [{ count: 30, tall: 1.0, wide: 0.1, droop: 1, hue: [0.12, 0.215, 0.045], flower: [1, 0.72, 0.2] }, fine ? 120 : 70, 0.5, 0.6], [{ count: fine ? 30 : 20, tall: 0.8, wide: 0.016, droop: 1.1, hue: [0.27, 0.28, 0.1] }, fine ? 1500 : 620, 0.12, 0.5]];
  kinds.forEach(([shape, count, least, size], k) => { const list = []; for (let i = 0; i < count; i++) { const p = spot(60, (u, v, y, o) => o.green > least && o.green < (k === 2 ? 2 : 2) && o.rock < 0.2 && clearOf(u, v)); if (p) list.push([p[0], p[1] - 0.03, p[2], rnd() * TAU, size + rnd() * 0.7]); } all.push(strew(tuft(k + 31, shape), leaf, list, fine || k < 2)); });
  return { all, trunks };
}

// -- stone, coral and what the sea leaves --------------------------------------------------------------
function boulder(seed, detail, dent = 0.32) {
  let g = new THREE.IcosahedronGeometry(1, detail); g.deleteAttribute('uv'); g.deleteAttribute('normal'); g = mergeVertices(g); // one skin, so that the light runs over it without facets
  const P = g.attributes.position, p = vec(), rnd = seed * 13.7;
  for (let i = 0; i < P.count; i++) { p.fromBufferAttribute(P, i); const w = noise(p.x * 1.4 + rnd, p.y * 1.4 + p.z * 1.7) * 0.6 + noise(p.x * 3.7 + p.y * 2 + rnd, p.z * 3.7 - p.y) * 0.28 + noise(p.x * 9 + p.y * 5, p.z * 9 + rnd - p.y * 4) * 0.12; p.multiplyScalar(1 - dent + dent * 2 * w); P.setXYZ(i, p.x, p.y, p.z); }
  g.computeVertexNormals(); return g;
}
const stony = tex => patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.93, flatShading: false }), 'isle-stone', shader => {
  Object.assign(shader.uniforms, { t_cliff: { value: tex.cliff }, t_cliff_n: { value: tex.cliff_n }, uTide: tide });
  shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt, vOut;').replace('#include <project_vertex>', `#include <project_vertex>
    { vec4 w_ = vec4(transformed, 1.); vec3 n_ = normal;
    #ifdef USE_INSTANCING
      w_ = instanceMatrix * w_; n_ = mat3(instanceMatrix) * n_;
    #endif
      vAt = (modelMatrix * w_).xyz - vec3(1500., 0., 0.); vOut = normalize(mat3(modelMatrix) * n_); }`);
  shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vAt, vOut; uniform sampler2D t_cliff, t_cliff_n; uniform float uTide; ${NOISE_GLSL}`)
    .replace('#include <color_fragment>', `#include <color_fragment>
      vec3 k_ = pow(abs(vOut), vec3(4.)); k_ /= k_.x + k_.y + k_.z; vec3 lean_ = vec3(0.); float off_ = length(vViewPosition);
      { vec3 k = k_, q = vAt * .23; vec3 t = texture2D(t_cliff, q.zy).rgb * k.x + texture2D(t_cliff, q.xz).rgb * k.y + texture2D(t_cliff, q.xy).rgb * k.z; float m = dot(t, vec3(.33)), pit = vnoise(vAt.xz * 4.1 + vAt.y * 3.);
        for (int i = 0; i < 2; i++) { float s = i == 0 ? .37 : 1.45, much = i == 0 ? 1. : smoothstep(24., 5., off_); vec3 p = vAt * s + .3; vec2 a = texture2D(t_cliff_n, p.zy).xy * 2. - 1., b = texture2D(t_cliff_n, p.xz).xy * 2. - 1., c = texture2D(t_cliff_n, p.xy).xy * 2. - 1.; lean_ += (vec3(0., a.y, a.x) * k.x + vec3(b.x, 0., b.y) * k.y + vec3(c, 0.) * k.z) * much; }
        float grit = dot(texture2D(t_cliff, vAt.zy * 1.45 + .3).rgb * k.x + texture2D(t_cliff, vAt.xz * 1.45 + .3).rgb * k.y + texture2D(t_cliff, vAt.xy * 1.45 + .3).rgb * k.z, vec3(.33)); // close to, the same stone again and smaller
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(.33))), .35) * (.3 + 1.7 * m) * (.8 + .25 * smoothstep(.2, .6, pit)) * mix(1., .5 + 4.3 * grit, smoothstep(30., 6., off_)); float high = vAt.y - uTide; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.075, .1, .05), smoothstep(.75, .1, high + .5 * (pit - .5) + 1.4 * (grit - .115)) * .85); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.16, .2, .07) * (.4 + 3. * grit), .8 * smoothstep(.45, .8, vOut.y + 1.2 * (grit - .115)) * smoothstep(4., 6., vAt.y) * smoothstep(.4, .55, vnoise(vAt.xz * 1.3) * .7 + .3 * pit)); }`)
    .replace('#include <normal_fragment_maps>', 'normal = normalize(normal + mat3(viewMatrix) * lean_ * .75);');
});
function rocks(tex, fine) {
  const rnd = random(77), stone = stony(tex), lists = [[], [], []], own = {}, tone = [1.0, 0.86, 0.69], detail = fine ? 12 : 7;
  const put = (u, v, size, flat = 0.7, sink = 0.35) => lists[Math.floor(rnd() * 3)].push([u, lie(u, v, own) - size * sink, v, rnd() * TAU, size, 0.3 * (rnd() - 0.5), flat]);
  for (let i = 0; i < 34; i++) { const a = rnd() * TAU, r = 13 + rnd() * 8; put(LIGHT.x - X + Math.cos(a) * r, LIGHT.z - Z + Math.sin(a) * r, 0.5 + rnd() * 1.7); }
  for (let i = 0; i < 22; i++) { const a = rnd() * TAU, r = 7 + rnd() * 5; put(PUFFER.x - X + Math.cos(a) * r, PUFFER.z - Z + Math.sin(a) * r, 0.35 + rnd() * 1.1); }
  for (let i = 0; i < 20; i++) { const a = rnd() * TAU, r = 9.5 + rnd() * 4; put(POOLS.x - X + Math.cos(a) * r, POOLS.z - Z + Math.sin(a) * r, 0.3 + rnd() * 0.9); }
  for (let i = 0; i < 26; i++) { const a = (rnd() < 0.5 ? -1 : 1) * (0.55 + rnd() * 2.6), r = 84 + rnd() * 22; put(Math.sin(a) * r, -Math.cos(a) * r, 1 + rnd() * 3.2, 0.6 + rnd() * 0.7, 0.2); } // stacks out at sea
  const all = lists.map((l, i) => { const m = strew(paint(boulder(i + 1, detail), tone), stone, l); return m; });
  // The arch: two feet in the sand and a back worn thin.
  const g = new THREE.TorusGeometry(1, 1, fine ? 34 : 20, fine ? 84 : 48, Math.PI * 1.16), P = g.attributes.position, U = g.attributes.uv, p = vec(), c = vec(), S = ARCH.span;
  for (let i = 0; i < P.count; i++) { const t = -0.08 * Math.PI + U.getX(i) * Math.PI * 1.16, a = U.getY(i) * TAU, thick = 1.5 + 2.5 * Math.abs(Math.cos(t)) ** 1.8 + 0.7 * Math.sin(t * 2.3); c.set(Math.cos(t) * S, Math.sin(t) * ARCH.high * 0.9, 0.9 * Math.sin(t * 2)); const w = noise(U.getX(i) * 14 + Math.cos(a) * 1.6, Math.sin(a) * 1.6 + 5) * 0.62 + noise(U.getX(i) * 40 + Math.cos(a) * 3, Math.sin(a) * 3) * 0.3, r = thick * (0.62 + 0.72 * w);
    p.set(Math.cos(t) * Math.cos(a) * r, Math.sin(t) * Math.cos(a) * r * 0.85, Math.sin(a) * r * 1.15).add(c); P.setXYZ(i, p.x, p.y, p.z); }
  g.computeVertexNormals(); { const N = g.attributes.normal, n = (fine ? 84 : 48) + 1, m = fine ? 34 : 20; for (let i = 0; i < n; i++) { const a = i, b = m * n + i, s = [0, 1, 2].map(k => N.array[a * 3 + k] + N.array[b * 3 + k]), l = Math.hypot(...s); s.forEach((q, k) => { N.array[a * 3 + k] = N.array[b * 3 + k] = q / l; }); } }
  const arch = new THREE.Mesh(paint(g, [1.04, 0.88, 0.69]), stone); arch.position.set(ARCH.x, isleHeight(ARCH.x, ARCH.z) - 0.6, ARCH.z); arch.rotation.y = ARCH.a; arch.castShadow = arch.receiveShadow = true;
  return [...all, arch];
}
/** Coral on the floor of the lagoon, and starfish in the pools. */
function reef(fine) {
  const rnd = random(9090), own = {}, parts = [[], [], []], stars = [], HUES = [[0.95, 0.36, 0.34], [0.98, 0.62, 0.22], [0.75, 0.32, 0.72], [0.95, 0.78, 0.36], [0.35, 0.62, 0.85], [0.96, 0.55, 0.62]];
  const branchy = () => { const k = new Kit(5), r = random(8), grow = (p, way, len, thick, n) => { const q = p.clone().addScaledVector(way, len); k.pole([p, p.clone().lerp(q, 0.5).add(vec(0.02, 0.01, 0)), q], [thick, thick * 0.85, thick * (n ? 0.75 : 0.5)], 5, n ? [0.8, 0.8, 0.8] : [1.25, 1.2, 1.2]); if (n) for (let i = 0; i < 3; i++) grow(q, way.clone().add(vec((r() - 0.5) * 1.6, 0.35, (r() - 0.5) * 1.6)).normalize(), len * 0.72, thick * 0.72, n - 1); }; for (let i = 0; i < 4; i++) grow(vec(0, -0.05, 0), vec(Math.cos(i * 1.6) * 0.8, 1, Math.sin(i * 1.6) * 0.8).normalize(), 0.24, 0.045, 2); const g = k.geometry(); g.deleteAttribute('uv'); return g; };
  const brain = () => paint(boulder(6, fine ? 9 : 6, 0.1).scale(0.45, 0.32, 0.45), (x, y, z) => { const v = 0.7 + 0.45 * Math.sin(x * 26 + 5 * Math.sin(z * 9)) * Math.sin(z * 22 + 4 * Math.sin(x * 11)); return [v, v, v]; });
  const fan = () => { const k = new Kit(4); for (let i = 0; i < 7; i++) { const a = -1.1 + i * 0.36, t = vec(Math.sin(a) * 0.55, Math.cos(a) * 0.62, 0.05 * Math.sin(i)); k.pole([vec(0, 0, 0), t.clone().multiplyScalar(0.5), t], [0.03, 0.022, 0.012], 4, [1, 1, 1]); for (let j = 1; j < 6; j++) { const m = t.clone().multiplyScalar(j / 6), b = m.clone().add(vec(0.1, 0.08, 0)), c = m.clone().add(vec(-0.1, 0.08, 0)); k.pole([m, b], 0.009, 3, [1.1, 1.1, 1.1]); k.pole([m, c], 0.009, 3, [1.1, 1.1, 1.1]); } } const g = k.geometry(); g.deleteAttribute('uv'); return g; };
  const heads = []; for (let i = 0; i < 26; i++) { const a = rnd() * TAU, r = 8 + rnd() * 31; heads.push([Math.sin(a) * r, -Math.cos(a) * r]); } heads.push([-2, 24], [2, 29], [-9, 30], [-11, 24]);
  for (const [hu, hv] of heads) for (let i = 0, n = 5 + rnd() * 9; i < n; i++) { const u = hu + (rnd() - 0.5) * 5, v = hv + (rnd() - 0.5) * 5, y = lie(u, v, own); if (y > -0.95 || y < -4) continue; const k = Math.floor(rnd() * 3), most = Math.min(1.5, (-y - 0.35) / 0.8); parts[k].push([u, y - 0.03, v, rnd() * TAU, Math.min(most, 0.6 + rnd() * 1)]); }
  const material = patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 }), 'isle-coral', shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt;').replace('#include <project_vertex>', '#include <project_vertex>\nvAt = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vAt; uniform float uTime, uNight, uDusk; ${NOISE_GLSL} ${NET_GLSL}`).replace('#include <opaque_fragment>', 'outgoingLight *= 1. + (lightNet((vAt.xz - 1500.) * 1.15, uTime) - .2) * (1. - .8 * uDusk); outgoingLight += diffuseColor.rgb * uNight * (.25 + .5 * vnoise(vAt.xz * 2. + uTime * .3));\n#include <opaque_fragment>'); });
  const hued = mesh => { const c = new THREE.Color(); for (let i = 0; i < mesh.count; i++) mesh.setColorAt(i, c.setRGB(...HUES[Math.floor(rnd() * HUES.length)])); return mesh; };
  const star = () => { const s = new THREE.SphereGeometry(1, 30, 6, 0, TAU, 0, TAU / 4), P = s.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), a = Math.atan2(z, x), r = Math.hypot(x, z), k = 0.3 + 0.7 * Math.abs(Math.cos(a * 2.5)) ** 2.6; P.setXYZ(i, x * k * 0.17, y * 0.035 * (0.5 + 0.5 * k) + (r > 0.98 ? 0 : 0.004), z * k * 0.17); } s.computeVertexNormals(); return paint(s, (x, y, z) => { const v = 0.8 + 0.5 * smooth(0.01, 0.035, y); return [v, v, v]; }); };
  for (let i = 0; i < 60; i++) { const [x, z, r] = POOL[i % POOL.length], a = rnd() * TAU, d = Math.sqrt(rnd()) * r * 0.75, u = POOLS.x - X + x + Math.cos(a) * d, v = POOLS.z - Z + z + Math.sin(a) * d, y = lie(u, v, own); if (y < -0.12) parts[i % 3 ? 1 : 0].push([u, y - 0.02, v, rnd() * TAU, 0.18 + rnd() * 0.22]); }
  for (let i = 0; i < 40; i++) { const [x, z, r] = POOL[i % POOL.length], a = rnd() * TAU, d = Math.sqrt(rnd()) * r * 0.85, u = POOLS.x - X + x + Math.cos(a) * d, v = POOLS.z - Z + z + Math.sin(a) * d; stars.push([u, lie(u, v, own) + 0.005, v, rnd() * TAU, 0.6 + rnd() * 0.7]); }
  for (let i = 0; i < 14; i++) { const a = 1 + rnd() * 4.2, r = 41 + rnd() * 5, u = Math.sin(a) * r, v = -Math.cos(a) * r, y = lie(u, v, own); if (y > -0.4 && y < 0.5) stars.push([u, y + 0.005, v, rnd() * TAU, 0.7 + rnd() * 0.5]); }
  return [strew(branchy(), material, parts[0], fine), strew(brain(), material, parts[1], fine), strew(fan(), material, parts[2], false), strew(star(), material, stars, false)].map(hued);
}

// -- the lighthouse, the shell and the pier ----------------------------------------------------------
/** Mother-of-pearl and worn shell: `aSheen` in the green of the uv. */
const shelly = (key, inside) => patch(new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: inside ? 0.22 : 0.5, clearcoat: inside ? 0.6 : 0.25, clearcoatRoughness: 0.3, iridescence: inside ? 1 : 0, iridescenceIOR: 1.7, side: inside ? THREE.BackSide : THREE.FrontSide }), key, shader => {
  const tower = key === 'isle-tower';
  shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt, vOut;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = position; vOut = normal;');
  // How it grew: on the tower in bands that climb with the ramp, on the shell in rings round the coil.
  shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vAt, vOut; uniform mat3 normalMatrix; uniform float uNight, uDusk, uTime; ${NOISE_GLSL}
      ${tower ? `float grew(vec3 p){ float a = atan(p.z, p.x), s = (p.y / ${LIGHT.climb.toFixed(2)} - (a - ${LIGHT.start.toFixed(2)}) / 6.28319) * 24.; return .5 + .5 * sin(s * 6.28319); }` : `float grew(vec3 p){ float a = atan(p.y, p.z); return .5 + .5 * sin(a * ${inside ? '46' : '92'}. + 2.5 * vnoise(p.xy * 1.3 + p.z)); }`}`)
    .replace('#include <color_fragment>', `#include <color_fragment>
      float off_ = length(vViewPosition), ring_ = grew(vAt), wear_ = fbm2(vec2(vAt.x + vAt.z, vAt.y) * 1.7), speck_ = vnoise(vec2(vAt.x - vAt.z, vAt.y) * 31.);
      diffuseColor.rgb *= .8 + .3 * wear_ + ${inside ? '.05' : tower ? '.06' : '.12'} * (ring_ - .5) * smoothstep(45., 12., off_) + .1 * (speck_ - .5) * smoothstep(12., 3., off_);
      ${tower ? `{ float foot = vAt.y + 1.1 * (wear_ - .5) + .35 * (vnoise(vec2(vAt.x + vAt.z, vAt.y) * 6.) - .5), rain = vnoise(vec2(atan(vAt.z, vAt.x) * 46., vAt.y * .35)), side = smoothstep(.8, .3, abs(vOut.y)); // moss from the ground, and where the rain runs down
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.13, .155, .05) * (.5 + .9 * speck_), smoothstep(.75, .05, foot) * .85); diffuseColor.rgb *= 1. - .2 * side * smoothstep(.5, .95, rain) * smoothstep(.3, .6, vnoise(vec2(atan(vAt.z, vAt.x) * 5., vAt.y * .5))); diffuseColor.rgb *= 1. - .22 * smoothstep(.5, .9, vOut.y) * smoothstep(.35, .65, wear_); }` : ''}`)
    .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n{ float w = .012; vec3 l = vec3(grew(vAt + vec3(w, 0., 0.)), grew(vAt + vec3(0., w, 0.)), grew(vAt + vec3(0., 0., w))) - ring_; normal = normalize(normal - normalMatrix * l * ${inside ? '-.25' : tower ? '.42' : '.75'} * smoothstep(38., 8., off_)); }`)
    .replace('#include <opaque_fragment>', `${inside ? 'outgoingLight += (diffuseColor.rgb * vec3(1., .72, .62) * .16 + vec3(.16, .5, .56) * uNight * .55 * (.7 + .3 * sin(uTime * .7 + vAt.y))) ;' : ''}\n#include <opaque_fragment>`); });
/** A spot on the tower's wall: `q` how far round, `y` how high above its foot, `lift` how far out from it. */
function wall(q, y, lift = 0) {
  const foot = q > TAU ? ramp.rise(q - TAU) - 0.1 : -1.6, k = clamp((y - foot) / (ramp.rise(q) + 0.42 - foot)), r = ramp.out(q) + (Math.sin(k * Math.PI) ** 0.8 * 0.34) + 0.05 * Math.sin(q * 22) ** 2 * Math.sin(k * Math.PI) + lift, a = LIGHT.start + q;
  return vec(Math.cos(a) * r, y, Math.sin(a) * r);
}
const PORTS = [[4.0, 1.75], [5.3, 2.1], [TAU + 1.75, 3.75], [TAU + 3.1, 4.75], [TAU + 4.6, 5.85], [TAU * 2 + 0.2, 7.2], [TAU * 2 + 1.9, 8.4], [TAU * 2 + 3.6, 9.7]], DOOR = { q: TAU + 0.62, y: 0.42, half: 0.58, high: 1.62 };
const arched = x => DOOR.high + 0.52 * Math.sqrt(Math.max(0, 1 - x * x));
/** What is of wood on the tower: a boarded door, and shutters. It goes into the pier's own mesh. */
function towerWood(kit) {
  const o = vec(LIGHT.x, LIGHT.y, LIGHT.z), boards = 7, patchOf = (corner, colour, m, uv) => { const p = (i, j) => corner(i, j).add(o), n = 5; for (let j = 0; j < n; j++) kit.quad(p(1, j / n), p(0, j / n), p(0, (j + 1) / n), p(1, (j + 1) / n), [uv, j / n * m, uv + 0.12, (j + 1) / n * m], colour); };
  for (let b = 0; b < boards; b++) { const x0 = b / boards * 2 - 1 + 0.02, x1 = (b + 1) / boards * 2 - 1 - 0.02, v = 0.85 + 0.35 * noise(b * 3.3, 1); patchOf((i, j) => { const x = mix(x0, x1, i); return wall(DOOR.q + x * DOOR.half / 8.3, DOOR.y - 0.15 + j * (arched(x) + 0.15), 0.05 + 0.015 * (b % 2)); }, [0.5 * v, 1.25 * v, 1.3 * v], 1.6, b * 0.13); }
  for (const y of [0.42, 1.4]) kit.pole(Array.from({ length: 6 }, (_, i) => wall(DOOR.q + (i / 5 * 1.7 - 0.85) * DOOR.half / 8.3, DOOR.y + y, 0.08).add(o)), 0.035, 5, [0.22, 0.2, 0.18]); // iron bands
}
function lighthouse(fine) {
  const P = [], C = [], I = [], steps = Math.round(ramp.end / TAU * (fine ? 84 : 48)), prof = [[0, 0.42], [-0.02, 0.62], [-0.13, 0.7], [-0.24, 0.62], [-0.27, 0.42], [-0.3, 0.02], [-LIGHT.way - 0.12, 0]], bulge = 9, across = bulge + prof.length, tail = 0.35;
  for (let i = 0; i <= steps; i++) { const q = i / steps * ramp.end, a = LIGHT.start + q, out = ramp.out(q), h = ramp.rise(q), below = Math.max(q - TAU, -1), foot = q > TAU ? ramp.rise(below) - 0.1 : -1.6, inner = 0;
    const flute = 0.05 * Math.sin(q * 22) ** 2, put = (r, y, c) => { P.push(Math.cos(a) * r, y, Math.sin(a) * r); C.push(...c); };
    for (let j = 0; j < bulge; j++) { const k = j / (bulge - 1), belly = Math.sin(k * Math.PI) ** 0.8 * 0.34, y = mix(foot, h + 0.42, k), band = Math.sin(k * 9 + q * 0.5) > 0.35 ? CORAL : CREAM; put(out - inner + belly + flute * Math.sin(k * Math.PI), y, band.map((v, n) => mix(v, PEARL[n], 0.25) * (0.72 + 0.28 * k))); }
    for (const [r, y] of prof) put(out + r, h + y, r > -0.28 ? [1, 0.9, 0.8] : [0.86, 0.72, 0.6].map(v => v * (0.94 + 0.06 * Math.sin(q * 40)))); }
  for (let i = 0; i < steps; i++) for (let j = 0; j < across - 1; j++) { const a = i * across + j, b = a + across; I.push(a, a + 1, b, a + 1, b + 1, b); }
  for (const i of [0, steps]) { const at = P.length / 3, ends = [...Array(bulge).keys()].map(j => i * across + j), low = (i * across + bulge + 4) * 3; // both ends of the wall are closed
    for (const e of ends) { P.push(P[e * 3], P[e * 3 + 1], P[e * 3 + 2], P[low], P[e * 3 + 1], P[low + 2]); C.push(1, 0.88, 0.76, 1, 0.88, 0.76); }
    for (let j = 0; j < bulge - 1; j++) { const a = at + j * 2; I.push(...(i ? [a, a + 2, a + 1, a + 1, a + 2, a + 3] : [a, a + 1, a + 2, a + 1, a + 3, a + 2])); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals();
  const flat = g.toNonIndexed(), kit = new Kit(12), H = ramp.high, T = LIGHT.top;
  kit.lathe([[T + 0.12, H - 7], [T + 0.12, H - 0.7], [T + 0.24, H - 0.4], [T + 0.2, H - 0.12], [T + 0.1, H], [0, H]], fine ? 48 : 28, [0.9, 0.78, 0.66]); // the floor at the top
  { const end = LIGHT.start + ramp.end, gap = 0.62; const rail = r => Array.from({ length: 31 }, (_, k) => { const a = end + 0.12 + (TAU - gap - 0.12) * k / 30; return vec(Math.cos(a) * (T - 0.1), H + r, Math.sin(a) * (T - 0.1)); }); kit.pole(rail(0.95), 0.045, 8, [1, 0.86, 0.72]); kit.pole(rail(0.5), 0.025, 6, [0.93, 0.5, 0.4]); for (let k = 0; k <= 10; k++) { const p = rail(0)[k * 3]; kit.pole([p, p.clone().setY(H + 0.95)], 0.032, 6, [1, 0.86, 0.72]); } }
  for (let k = 0; k < 5; k++) { const a = k / 5 * TAU + 0.3, n = 9; kit.pole(Array.from({ length: n + 1 }, (_, i) => { const t = i / n, r = 1.15 * (1 - t * t) + 0.35 * Math.sin(t * Math.PI); return vec(Math.cos(a + t * 1.3) * r, H + 0.05 + t * 3.6, Math.sin(a + t * 1.3) * r); }), Array.from({ length: n + 1 }, (_, i) => 0.11 - 0.07 * i / n), 7, [1, 0.88, 0.76]); } // twisted ribs hold the light
  kit.lathe([[1.2, H], [1.05, H + 0.35], [0.5, H + 0.6], [0.42, H + 1.05], [0.62, H + 1.12]], 24, [0.93, 0.56, 0.44]);
  const panes = [], SHELL = [1, 0.84, 0.7], ROSE = [0.93, 0.5, 0.4];
  for (const [q, end] of [[0.02, 0], [ramp.end - 0.02, 1]]) { const a = LIGHT.start + q, r = ramp.out(q) + 0.02, h = ramp.rise(q), x = Math.cos(a) * r, z = Math.sin(a) * r, from = kit.count; // a post with a pearl on it where the wall begins and ends
    kit.lathe([[0.34, h - (end ? 0.9 : 1.6)], [0.33, h - 0.1], [0.27, h], [0.25, h + 0.62], [0.36, h + 0.7], [0.36, h + 0.78], [0.14, h + 0.82], ...Array.from({ length: 10 }, (_, i) => { const a = 0.45 + i / 9 * (Math.PI - 0.45); return [Math.sin(a) * 0.31, h + 1.1 - Math.cos(a) * 0.31]; })], fine ? 28 : 16, SHELL);
    for (let i = from; i < kit.count; i++) { kit.position[i * 3] += x; kit.position[i * 3 + 2] += z; } }
  for (const [q, y] of PORTS) { // round windows, each in a ring of shell
    const w = 0.4, r = Math.hypot(wall(q, y).x, wall(q, y).z), spot = (a, m, lift) => wall(q + Math.cos(a) * m / r, y + Math.sin(a) * m, lift), P = [], n = 18;
    kit.pole(Array.from({ length: n }, (_, i) => spot(i / n * TAU, w + 0.05, 0.03)), 0.085, fine ? 8 : 6, ROSE, { closed: true }); for (const a of [0, TAU / 4]) kit.pole([-1, -0.33, 0.33, 1].map(m => spot(a, m * w, 0.045)), 0.022, 5, SHELL);
    kit.pole([-1.2, -0.4, 0.4, 1.2].map(m => wall(q + m * w / r, y - w - 0.12, 0.07)), 0.075, 6, SHELL);
    for (let i = 0; i < n; i++) for (const p of [spot(0, 0, 0.02), spot((i + 1) / n * TAU, w, 0.02), spot(i / n * TAU, w, 0.02)]) P.push(p.x, p.y, p.z);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); paint(g, [0.17, 0.29, 0.31]); panes.push(g); }
  { const rim = m => Array.from({ length: 21 }, (_, i) => { const k = i / 20, x = -Math.cos(clamp((k - 0.28) / 0.44) * Math.PI), y = k < 0.28 ? DOOR.high * k / 0.28 : k > 0.72 ? DOOR.high * (1 - k) / 0.28 : arched(x); return wall(DOOR.q + x * (DOOR.half + m) / 8.3, DOOR.y - 0.12 + y + m, 0.06); }); kit.pole(rim(0.07), 0.1, 8, ROSE); kit.pole(rim(0.21), 0.06, 6, SHELL);
    for (let i = -3; i <= 3; i++) { const a = i * 0.36, c = (m, l) => wall(DOOR.q + Math.sin(a) * m / 8.3, DOOR.y + arched(0) + 0.12 + Math.cos(a) * m, l); kit.pole([c(0.05, 0.1), c(0.3, 0.17), c(0.52 - 0.03 * Math.abs(i), 0.09)], [0.04, 0.09, 0.05], 6, i % 2 ? SHELL : ROSE); } // a scallop over the door
    for (const e of [-1, 1]) { const p = wall(DOOR.q + e * 1.02 / 8.3, DOOR.y + 1.72, 0.17), b = wall(DOOR.q + e * 1.02 / 8.3, DOOR.y + 1.98, 0); kit.pole([b, p.clone().setY(b.y + 0.04), p.clone().setY(p.y + 0.13)], 0.018, 5, [0.3, 0.27, 0.22]); const g = new THREE.SphereGeometry(0.11, 12, 9).scale(1, 1.25, 1).translate(p.x, p.y, p.z).toNonIndexed(); panes.push(paint(g, [0.95, 0.72, 0.42])); } }
  const body = kit.geometry(); body.deleteAttribute('uv'); const whole = mergeGeometries([flat, body.toNonIndexed()]);
  const mesh = new THREE.Mesh(whole, shelly('isle-tower')); mesh.position.set(LIGHT.x, LIGHT.y, LIGHT.z); mesh.castShadow = mesh.receiveShadow = true;
  const glass = new THREE.Mesh(mergeGeometries(panes), new THREE.MeshStandardMaterial({ vertexColors: true, emissive: 0xffb060, roughness: 0.12 })); glass.position.copy(mesh.position); byHour(k => { glass.material.emissiveIntensity = mix(0.03, 1.9, k); });
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.52, 28, 18), new THREE.MeshStandardMaterial({ color: 0xfff1da, emissive: 0xffc983, roughness: 0.2 })); lamp.position.set(LIGHT.x, LIGHT.y + H + 1.68, LIGHT.z);
  const beam = new THREE.Mesh(mergeGeometries([0, Math.PI].map(a => new THREE.CylinderGeometry(0.45, 7.5, 95, 26, 1, true).translate(0, -47.5, 0).rotateZ(Math.PI / 2 + 0.035).rotateY(a))), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uMuch: { value: 0 } },
    vertexShader: 'varying float vFar; varying vec3 vN, vV; void main(){ vFar = length(position.xz) / 95.; vec4 p = modelViewMatrix * vec4(position, 1.); vN = normalMatrix * normal; vV = -p.xyz; gl_Position = projectionMatrix * p; }',
    fragmentShader: 'varying float vFar; varying vec3 vN, vV; uniform float uMuch; void main(){ float e = abs(dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(vec3(1., .8, .52) * uMuch * pow(e, 2.2) * pow(1. - vFar, 2.2) * smoothstep(0., .04, vFar) * .34, 1.); }' }));
  beam.position.copy(lamp.position); beam.renderOrder = 4;
  byHour((k, n) => { lamp.material.emissiveIntensity = mix(0.5, 5, k); beam.material.uniforms.uMuch.value = k * (0.5 + 0.5 * n); beam.visible = k > 0.03; });
  return { all: [mesh, glass, lamp, beam], beam };
}
function nautilus(fine) {
  const S = NAUTILUS.size, grow = 3, b = Math.log(grow) / TAU, turns = 2.6, long = fine ? 170 : 96, sides = fine ? 34 : 22, build = (thin, dark) => {
    const P = [], C = [], I = [];
    for (let i = 0; i <= long; i++) { const q = i / long * turns * TAU, e = Math.exp(-b * q), outer = S * e, tube = outer * (1 - 1 / grow) / 2 * 1.12, mid = outer - tube / 1.12, a = -Math.PI / 2 - 0.0 - q; // opens at the bottom and goes up behind
      for (let j = 0; j < sides; j++) { const t = j / sides * TAU, r = tube * thin * (1 + 0.035 * Math.sin(q * 26) * (dark ? 0 : 1)), n = mid + Math.cos(t) * r, w = Math.sin(t) * r * 1.12; P.push(w, Math.sin(a) * n, Math.cos(a) * n);
        const stripe = smooth(0.1, 0.45, Math.sin(q * 7 + 2.4 * Math.cos(t * 1)) * (0.5 + 0.5 * Math.cos(t))) * smooth(0.05, 0.9, q); C.push(...(dark ? [1, 0.80, 0.74].map((v, k) => v * (0.12 + 0.88 * Math.exp(-q * (1.5 + 0.35 * k)))) : CREAM.map((v, k) => mix(v, [0.62, 0.24, 0.14][k], stripe)))); } }
    for (let i = 0; i < long; i++) for (let j = 0; j < sides; j++) { const p = i * sides + j, e = i * sides + (j + 1) % sides; I.push(p, p + sides, e, e, p + sides, e + sides); } // round and closed: no seam
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals(); return g; };
  const out = new THREE.Mesh(build(1), shelly('isle-shell')), inn = new THREE.Mesh(build(0.955, true), shelly('isle-pearl', true)), lip = new Kit(3), group = new THREE.Group(), tube = S / 3 * 1.12, mid = S - S / 3;
  lip.pole(Array.from({ length: 40 }, (_, j) => { const t = j / 40 * TAU, r = tube * 0.985; return vec(Math.sin(t) * r * 1.12, -(mid + Math.cos(t) * r), 0); }), 0.11, 9, [1, 0.88, 0.78], { closed: true }); const rim = lip.geometry(); rim.deleteAttribute('uv');
  group.add(out, inn, new THREE.Mesh(rim, out.material)); for (const m of group.children) m.castShadow = m.receiveShadow = true;
  group.position.set(NAUTILUS.x + Math.sin(NAUTILUS.yaw) * 1.6, isleHeight(NAUTILUS.x, NAUTILUS.z) + S - 0.42, NAUTILUS.z + Math.cos(NAUTILUS.yaw) * 1.6); group.rotation.y = NAUTILUS.yaw; return group;
}
/** Along the high water line: bleached branches (in the pier's mesh), and shells one can see from standing height. */
const beach = (rnd, least, most, inside) => { const own = {}; for (let i = 0; i < 80; i++) { const a = rnd() * TAU, r = 38 + rnd() * 46, u = Math.sin(a) * r, v = -Math.cos(a) * r, y = lie(u, v, own); if (y > least && y < most && own.rock < 0.05 && own.green < 0.2 && (!inside || r < 60) && clearOf(u, v, -1.5)) return [u, y, v, a]; } return null; };
function driftwood(kit) {
  const rnd = random(616);
  for (let i = 0; i < 13; i++) { const p = beach(rnd, 0.5, 0.95, i % 3); if (!p) continue; const [u, , v, a] = p, long = 0.9 + 1.9 * rnd(), r = 0.035 + 0.03 * long, way = TAU / 4 - a + TAU / 4 + (rnd() - 0.5) * 0.9, t = 0.95 + 0.4 * rnd(), c = [2.9 * t, 2.8 * t, 2.7 * t], b = rnd() * 6, ground = (s, o, up) => { const x = X + u + Math.cos(way) * s - Math.sin(way) * o, z = Z + v + Math.sin(way) * s + Math.cos(way) * o; return vec(x, isleHeight(x, z) + up, z); };
    const line = Array.from({ length: 9 }, (_, k) => { const s = (k / 8 - 0.5) * long; return ground(s, 0.09 * long * Math.sin(k * 0.6 + b), r * 0.55 + 0.05 * long * Math.max(0, Math.sin(k * 0.5 + b))); }); kit.pole(line, line.map((_, k) => r * [0.05, 0.85, 1.12, 1, 0.92, 0.84, 0.7, 0.5, 0.05][k] * (0.92 + 0.16 * rnd())), 8, c);
    for (let j = 0; j < 2; j++) { const from = line[3 + j * 2], e = j ? 1 : -1, s = (3 + j * 2) / 8 * long - long / 2; kit.pole([from, ground(s + 0.16 * long, e * 0.12 * long, r + 0.07 * long), ground(s + 0.27 * long, e * 0.26 * long, r + (0.05 + 0.13 * rnd()) * long)], [r * 0.6, r * 0.42, r * 0.06], 6, c); } }
}
function flotsam(fine) {
  const rnd = random(5150), P = [], C = [], I = [], across = 14, up = 4;
  for (let j = 0; j <= up; j++) for (let i = 0; i <= across; i++) { const a = (i / across - 0.5) * 2.5, k = j / up, rib = 1 + 0.07 * Math.cos(i * Math.PI), r = k * (0.96 + 0.04 * Math.cos(i * Math.PI)); P.push(Math.sin(a) * r, 0.42 * Math.sin(k * 2.6 + 0.12) * Math.cos(a * 0.75) * rib, Math.cos(a) * r - 0.45); const t = (0.74 + 0.26 * Math.abs(Math.sin(k * 9))) * rib; C.push(t, t * 0.96, t * 0.9); }
  for (let j = 0; j < up; j++) for (let i = 0; i < across; i++) { const a = j * (across + 1) + i, b = a + across + 1; I.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals();
  const spots = []; for (let i = 0; i < (fine ? 260 : 130); i++) { const p = beach(rnd, 0.16, 0.8, i % 4); if (p) spots.push([p[0], p[1] - 0.004, p[2], rnd() * TAU, 0.035 + 0.055 * rnd() ** 2, (rnd() - 0.5) * 0.7]); }
  const mesh = strew(g, patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, side: THREE.DoubleSide }), 'isle-bits', () => {}), spots, false), hues = [[0.95, 0.85, 0.74], [0.9, 0.55, 0.42], [0.86, 0.68, 0.72], [0.6, 0.42, 0.3], [0.96, 0.93, 0.88]], c = new THREE.Color(); spots.forEach((_, i) => mesh.setColorAt(i, c.setRGB(...hues[Math.floor(rnd() * 5)]))); return mesh;
}
function pier(tex) {
  const kit = new Kit(21), thatch = new Kit(22), lamps = [], rnd = random(5), D = PIER.deck, y = PIER.y, WOOD = [0.62, 0.5, 0.38], tone = () => { const v = 0.8 + rnd() * 0.35; return WOOD.map(c => c * v); }, from = PIER.z + 1.5, post = (x, z, up) => { const low = isleHeight(x, z) - 0.6; kit.pole([vec(x, low, z), vec(x + 0.03, (low + up) / 2, z), vec(x, up, z)], [0.12, 0.11, 0.1], 9, tone()); };
  for (let z = from; z > D.z + D.r - 0.5; z -= 0.27) { const j = () => (rnd() - 0.5) * 0.09; kit.plank(vec(PIER.x - PIER.half + j(), y, z - 0.25), vec(PIER.x - PIER.half + j(), y, z), vec(PIER.x + PIER.half + j(), y, z), vec(PIER.x + PIER.half + j(), y, z - 0.25), 0.05, tone()); }
  for (let z = D.z - D.r + 0.14; z < D.z + D.r; z += 0.27) { const w = Math.sqrt(Math.max(0, D.r ** 2 - (z - D.z + 0.12) ** 2)); if (w > 0.4) kit.plank(vec(D.x - w, y, z), vec(D.x - w, y, z + 0.25), vec(D.x + w, y, z + 0.25), vec(D.x + w, y, z), 0.05, tone()); }
  for (const s of [-1, 1]) { kit.beam(vec(PIER.x + s * 0.8, y - 0.14, from - 0.2), vec(PIER.x + s * 0.8, y - 0.14, D.z + 4), 0.12, 0.16, tone()); for (let k = 0; k < 6; k++) { const z = from - 0.8 - k * 3; if (z < D.z + D.r - 0.2) break; post(PIER.x + s * (PIER.half + 0.02), z, y + (k % 2 ? 0.12 : 1.02)); } }
  const round = (r, a, up) => vec(D.x + Math.cos(a) * r, up, D.z + Math.sin(a) * r), gate = 0.27, ring = up => Array.from({ length: 41 }, (_, k) => { const a = Math.PI / 2 + gate + (TAU - gate * 2) * k / 40; return round(D.r - 0.08, a, up - 0.07 * Math.abs(Math.sin(k / 40 * 13 * Math.PI))); });
  for (let k = 0; k <= 13; k++) { const p = round(D.r - 0.08, Math.PI / 2 + gate + (TAU - gate * 2) * k / 13, 0); post(p.x, p.z, y + 1.02); }
  kit.pole(ring(y + 0.98), 0.03, 6, [0.8, 0.7, 0.5]); kit.pole(ring(y + 0.55), 0.024, 6, [0.8, 0.7, 0.5]); // ropes
  const hut = { x: D.x, z: D.z - 1.3, r: 2.7, up: y + 2.35 }, corner = (k, r = hut.r, up = hut.up) => { const a = k / 7 * TAU + 0.22; return vec(hut.x + Math.cos(a) * r, up, hut.z + Math.sin(a) * r); };
  for (let k = 0; k < 7; k++) { const p = corner(k), low = isleHeight(p.x, p.z) - 0.6; kit.pole([vec(p.x, low, p.z), vec(p.x + 0.05, y + 1.1, p.z), p], [0.11, 0.1, 0.085], 9, tone()); kit.pole([p, corner(k + 1)], 0.07, 7, tone()); kit.pole([p, vec(hut.x, hut.up + 2.35, hut.z)], [0.06, 0.05], 6, tone()); }
  for (let row = 0; row < 7; row++) { const k0 = row / 7, n = Math.round(70 - row * 8); for (let i = 0; i < n; i++) { const a = i / n * TAU + row * 0.3 + rnd() * 0.05, r0 = (hut.r + 0.75) * (1 - k0) + 0.1, r1 = r0 * 0.6 - 0.02, p = (r, t, up) => vec(hut.x + Math.cos(a + t) * r, up, hut.z + Math.sin(a + t) * r), h = r => hut.up - 0.42 + (1 - r / (hut.r + 0.85)) * 2.95, w = 2.4 * Math.PI / n, v = 0.65 + rnd() * 0.5, c = [1.05 * v, 0.84 * v, 0.52 * v], hang = 0.08 * rnd(); thatch.quad(p(r0 + hang, -w / 2, h(r0) - hang), p(r0 + hang, w / 2, h(r0) - hang + 0.03), p(r1, w / 2, h(r1) + 0.1), p(r1, -w / 2, h(r1) + 0.1), [i * 0.4, 0, i * 0.4 + 0.3, 1.2], c, [0.72, 0.72, 1, 1]); } }
  kit.cushion(1.7, 0.09, 0.5, new THREE.Matrix4().makeTranslation(hut.x - 0.4, y + 0.45, hut.z - 1.75), tone(), { round: 0.03 }); for (const s of [-0.7, 0.7]) kit.beam(vec(hut.x - 0.4 + s, y, hut.z - 1.75), vec(hut.x - 0.4 + s, y + 0.42, hut.z - 1.75), 0.09, 0.4, tone());
  { const a = corner(1, hut.r - 0.05, y + 1.5), b = corner(3, hut.r - 0.05, y + 1.5); kit.sheet((u, v) => { const c = a.clone().lerp(b, u), e = Math.sin(u * Math.PI); return c.add(vec(0, -0.85 * e + 0.14 * e * (2 * v - 1) ** 2, (v - 0.5) * 0.85 * (0.08 + e))); }, 26, 8, [0.9, 0.42, 0.32], { pattern: u => (Math.floor(u * 26) % 6 < 2 ? [0.95, 0.88, 0.74] : Math.floor(u * 26) % 6 === 4 ? [0.2, 0.5, 0.52] : [0.86, 0.38, 0.28]) }); } // a hammock
  const floats = [], glassy = []; for (let k = 0; k < 7; k++) { const p = corner(k + 0.5, hut.r + 0.1, hut.up - 0.55 - 0.18 * (k % 3)); kit.pole([vec(p.x, hut.up, p.z), p], 0.008, 4, [0.7, 0.6, 0.45]); floats.push(p); } for (let k = 1; k < 13; k += 3) floats.push(round(D.r - 0.08, Math.PI / 2 + gate + (TAU - gate * 2) * k / 13, y + 1.17));
  for (const p of floats) glassy.push(new THREE.SphereGeometry(0.15, 18, 12).translate(p.x, p.y, p.z));
  towerWood(kit); driftwood(kit);
  const wood = new THREE.Mesh(kit.geometry(), new THREE.MeshStandardMaterial({ map: tex.timber, normalMap: tex.timber_n, vertexColors: true, roughness: 0.85, side: THREE.DoubleSide })), roof = new THREE.Mesh(thatch.geometry(), new THREE.MeshStandardMaterial({ map: tex.weave || tex.timber, vertexColors: true, roughness: 1, side: THREE.DoubleSide }));
  patch(wood.material, 'isle-wood', () => {}); patch(roof.material, 'isle-thatch', () => {});
  const glass = new THREE.Mesh(mergeGeometries(glassy), new THREE.MeshStandardMaterial({ color: 0x2f8d88, emissive: 0x37d8c8, roughness: 0.08, metalness: 0.1 })); byHour(k => { glass.material.emissiveIntensity = mix(0.02, 1.5, k); });
  for (const m of [wood, roof]) m.castShadow = m.receiveShadow = true;
  const light = new THREE.PointLight(0xffc27a, 0, 9, 1.6); light.position.set(hut.x, y + 1.95, hut.z); byHour(k => { light.intensity = 9 * k; });
  const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.16, 18, 12).scale(1, 1.25, 1), new THREE.MeshStandardMaterial({ color: 0xffd9a0, emissive: 0xffa850 })); lantern.position.copy(light.position); byHour(k => { lantern.material.emissiveIntensity = mix(0.3, 3.4, k); });
  return { all: [wood, roof, glass, lantern, light], light };
}

// -- what moves ------------------------------------------------------------------------------------------
function turtles() {
  const shell = new THREE.SphereGeometry(1, 30, 16), P = shell.attributes.position; for (let i = 0; i < P.count; i++) P.setXYZ(i, P.getX(i) * 0.4 * (1 - 0.16 * P.getZ(i)), P.getY(i) * (P.getY(i) > 0 ? 0.17 : 0.07), P.getZ(i) * 0.52); shell.computeVertexNormals();
  const top = paint(shell, (x, y, z) => { if (y < 0.005) return [0.75, 0.68, 0.42]; const c = Math.min(Math.abs(((x * 4.6 + (Math.floor(z * 4.4) % 2 ? 0.5 : 0)) % 1 + 1) % 1 - 0.5), Math.abs(((z * 4.4) % 1 + 1) % 1 - 0.5)), k = smooth(0.32, 0.46, Math.max(Math.abs(((x * 4.6) % 1 + 1) % 1 - 0.5), Math.abs(((z * 4.4) % 1 + 1) % 1 - 0.5))); return [mix(0.26, 0.62, k), mix(0.2, 0.5, k), mix(0.07, 0.24, k) + c * 0]; });
  const skin = [0.36, 0.42, 0.24], head = paint(new THREE.SphereGeometry(0.115, 16, 12).scale(0.9, 0.85, 1.35).translate(0, 0.02, 0.66), skin), neck = paint(new THREE.CapsuleGeometry(0.085, 0.16, 4, 10).rotateX(TAU / 4).translate(0, 0, 0.53), skin), eyes = [-1, 1].map(s => paint(new THREE.SphereGeometry(0.02, 8, 6).translate(s * 0.085, 0.045, 0.72), [0.02, 0.02, 0.02]));
  const fin = (long, wide) => { const g = new THREE.SphereGeometry(1, 16, 8).scale(long / 2, 0.022, wide / 2).translate(long / 2, 0, 0), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i) / long; q.setZ(i, q.getZ(i) * (1.25 - x) - 0.36 * long * x * x); } g.computeVertexNormals(); return paint(g, (x, y, z) => { const v = 0.85 + 0.4 * noise(x * 30 + 5, z * 30 + 5); return skin.map(c => c * v); }); };
  const m = patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55 }), 'isle-turtle', () => {}), body = mergeGeometries([top, head, neck, ...eyes]), big = fin(0.62, 0.24), small = fin(0.28, 0.17);
  return [[14, 16, 0, 1, 1.15], [20, 24, 2.4, -1, 0.95], [9, 27, 4.4, 1, 0.75]].map(([ru, rv, phase, way, size]) => {
    const g = new THREE.Group(), fins = [[0.27, 0.32, big, 1], [-0.27, 0.32, big, -1], [0.24, -0.4, small, 1], [-0.24, -0.4, small, -1]].map(([x, z, geo, s], k) => { const f = new THREE.Group(), mesh = new THREE.Mesh(geo, m); if (s < 0) mesh.scale.x = -1; mesh.castShadow = true; f.add(mesh); f.position.set(x, 0, z); f.userData = { s, back: k > 1 }; g.add(f); return f; });
    const b = new THREE.Mesh(body, m); b.castShadow = true; g.add(b); g.scale.setScalar(size); let beat = phase;
    return { g, step(dt) { beat += dt; const a = phase + way * beat * 0.045, spot = q => [Math.sin(q) * ru + 3 * Math.sin(q * 3), Math.cos(q) * rv * 0.8 - 3], [u, v] = spot(a), [u2, v2] = spot(a + way * 0.02), rise = 0.5 + 0.5 * Math.sin(beat * 0.11 + phase), low = isleHeight(X + u, Z + v); // now and then it comes up for air
      g.position.set(X + u, Math.max(low + 0.3, mix(-1.15, -0.13, smooth(0.45, 0.95, rise))), Z + v); g.rotation.set(-0.12 * Math.cos(beat * 0.11 + phase), Math.atan2(u2 - u, v2 - v), 0); const s = Math.sin(beat * 1.5); for (const f of fins) { f.rotation.z = f.userData.s * (f.userData.back ? 0.12 * Math.sin(beat * 1.5 + 1) : 0.62 * s); f.rotation.y = f.userData.s * (f.userData.back ? -0.7 : 0.25 * Math.cos(beat * 1.5)); } } };
  });
}
/** Little fish in shoals that part round her, and gulls on the wind. */
function shoals(count) {
  const g = mergeGeometries([paint(new THREE.SphereGeometry(1, 12, 8).scale(0.022, 0.05, 0.1), (x, y, z) => (Math.sin(z * 90) > 0.2 ? [1, 0.82, 0.2] : [0.15, 0.4, 0.85])), paint(new THREE.CircleGeometry(0.05, 3).rotateY(TAU / 4).translate(0, 0, -0.12), [1, 0.7, 0.15]).deleteAttribute('aBend')]);
  const mesh = new THREE.InstancedMesh(g, patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.35, side: THREE.DoubleSide }), 'isle-fish', shader => { shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;').replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.x += sin(uTime * 13. + position.z * 22. + instanceMatrix[3].x * 5.) * .02 * (.4 - position.z * 4.);'); }), count);
  const rnd = random(31), fish = Array.from({ length: count }, (_, i) => ({ s: i % 5, a: rnd() * TAU, r: 0.4 + rnd() * 1.5, y: rnd(), w: 0.6 + rnd() * 0.5, p: vec(0, 0, 0), size: 0.8 + rnd() * 0.8 })), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = vec();
  const HOME = [[-9, 22, 5], [2, 20, 6], [-1, 30, 4], [22, 8, 9], [-24, 4, 9]]; mesh.frustumCulled = false;
  return { mesh, step(dt, player) { const t = time.value; fish.forEach((f, i) => { const [cu, cv, cr] = HOME[f.s], b = t * 0.13 * (f.s % 2 ? 1 : -1) + f.s * 2, u = cu + Math.cos(b) * cr + Math.cos(f.a + t * 0.5 * f.w) * f.r, v = cv + Math.sin(b) * cr + Math.sin(f.a + t * 0.5 * f.w) * f.r; let x = X + u, z = Z + v; const ox = x - player.x, oz = z - player.z, d = Math.hypot(ox, oz) || 1; if (d < 2 && player.y < 0.3) { x += ox / d * (2 - d); z += oz / d * (2 - d); }
    const low = isleHeight(x, z), y = mix(low + 0.12, -0.16, 0.15 + 0.6 * f.y); const yaw = f.p.y ? Math.atan2(x - f.p.x, z - f.p.z) : 0; f.p.set(x, 1, z); m.compose(s.set(x, y, z), q.setFromEuler(e.set(0, yaw, 0)), s.clone().setScalar(low < -0.45 ? f.size : 0)); mesh.setMatrixAt(i, m); }); mesh.instanceMatrix.needsUpdate = true; } };
}
function gulls() {
  const wing = s => { const g = new THREE.BufferGeometry(), p = [[0, 0, 0.11], [0, 0, -0.1], [0.32, 0.05, 0.13], [0.32, 0.05, -0.06], [0.72, 0, 0.0], [0.72, 0, -0.1]].map(([x, y, z]) => [x * s, y, z]); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 2, 1, 1, 2, 3, 2, 4, 3, 3, 4, 5].flatMap(i => p[i]), 3)); g.computeVertexNormals(); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(24), 2)); return paint(g, x => (Math.abs(x) > 0.6 ? [0.12, 0.12, 0.13] : [0.92, 0.93, 0.94])); };
  const body = paint(new THREE.SphereGeometry(1, 12, 8).scale(0.075, 0.07, 0.25), [0.97, 0.97, 0.97]), beak = paint(new THREE.ConeGeometry(0.02, 0.08, 6).rotateX(TAU / 4).translate(0, 0, 0.28), [0.95, 0.6, 0.12]), g = mergeGeometries([body, beak, wing(1), wing(-1)]);
  const mesh = new THREE.InstancedMesh(g, patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, side: THREE.DoubleSide }), 'isle-gull', shader => { shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;').replace('#include <begin_vertex>', '#include <begin_vertex>\n{ float i_ = float(gl_InstanceID), t_ = uTime * 5.2 + i_ * 2., go_ = smoothstep(.1, .7, sin(uTime * .5 + i_ * 1.9)); transformed.y += abs(position.x) * (.18 + sin(t_ - abs(position.x) * 1.6) * .75 * go_); }'); }), 11), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = vec(), one = vec(1, 1, 1); mesh.frustumCulled = false; mesh.castShadow = true;
  return { mesh, step() { const t = time.value; for (let i = 0; i < 11; i++) { const c = [[63, -24], [0, 10], [-50, 20], [2, -60]][i % 4], r = 9 + i * 1.7, w = (i % 2 ? 1 : -1) * (0.21 - i * 0.006), a = t * w + i * 1.3; p.set(X + c[0] + Math.cos(a) * r, 13 + (i % 4 ? 0 : 9) + i * 0.7 + 1.6 * Math.sin(t * 0.3 + i), Z + c[1] + Math.sin(a) * r); mesh.setMatrixAt(i, m.compose(p, q.setFromEuler(e.set(0, Math.atan2(-Math.sin(a) * w, Math.cos(a) * w), w > 0 ? 0.38 : -0.38, 'YXZ')), one)); } mesh.instanceMatrix.needsUpdate = true; } };
}
/** The hole that spouts. */
const EVERY = 13;
function puffer(count) {
  const g = new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(1, 1)), a = new Float32Array(count * 4), rnd = random(3); for (let i = 0; i < a.length; i++) a[i] = rnd(); g.setAttribute('aLot', new THREE.InstancedBufferAttribute(a, 4)); g.instanceCount = count;
  const u = { uAge: { value: 99 }, uLit: { value: new THREE.Color(1, 1, 1) } }, mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: u, vertexShader: `attribute vec4 aLot; varying vec2 vUv; varying float vSeen; uniform float uAge; void main(){ float t = uAge - aLot.x * 1.5, up = 8. + 4.5 * aLot.y; vec2 way = (aLot.zw - .5) * (1.2 + aLot.y); vec3 p = vec3(way.x * t, .6 + up * t - 4.9 * t * t, way.y * t); vUv = uv; vSeen = step(0., t) * step(0., p.y + .5) * smoothstep(2.9, 1.2, t); float s = (.25 + .9 * t * (.4 + aLot.z)); vec4 q = modelViewMatrix * vec4(p, 1.); q.xy += position.xy * s * vec2(.7, 1.); gl_Position = projectionMatrix * q; }`,
    fragmentShader: 'varying vec2 vUv; varying float vSeen; uniform vec3 uLit; void main(){ float d = length(vUv - .5) * 2.; gl_FragColor = vec4(uLit, smoothstep(1., .1, d) * vSeen * .42); }' })); mesh.position.set(PUFFER.x, 1.6, PUFFER.z); mesh.frustumCulled = false; mesh.renderOrder = 3;
  byHour((k, n) => u.uLit.value.setRGB(mix(0.95, 0.5, k), mix(0.98, 0.47 + 0.1 * n, k), mix(1, 0.62, k)));
  let age = 6; return { mesh, step(dt, blow) { age += dt; if (age > EVERY) { age = 0; blow(); } u.uAge.value = age; mesh.visible = age < 4.6; }, get age() { return age; } };
}

/** Raises the island. Everything hangs in one group, which is there only while she is near it. */
export async function addIsle(tex, quality, pause) {
  const fine = quality.town === 1, group = new THREE.Group(); group.userData.stay = true; group.visible = false;
  const add = list => { for (const o of [list].flat()) { o.traverse(q => { q.layers.enable(1); q.matrixAutoUpdate = q.matrixAutoUpdate && (q.isGroup || q.isLight || false); q.updateMatrix(); }); group.add(o); } };
  bed(); await pause(); add(land(tex, fine)); await pause(); add(sea()); await pause();
  const green = growing(fine); add(green.all); await pause(); add(rocks(tex, fine)); await pause(); add(reef(fine)); await pause();
  const tower = lighthouse(fine), hut = pier(tex); add(tower.all); add(hut.all); add(flotsam(fine)); tower.beam.matrixAutoUpdate = true; await pause();
  const shell = nautilus(fine), swim = turtles(), fish = shoals(fine ? 130 : 70), birds = gulls(), spout = puffer(fine ? 190 : 100);
  add(shell); add(swim.map(q => q.g)); add([fish.mesh, birds.mesh, spout.mesh]);
  for (const q of swim) q.g.traverse(o => { o.matrixAutoUpdate = true; }); shell.traverse(o => { o.matrixAutoUpdate = true; });
  group.userData.trunks = green.trunks;
  return { group, trunks: green.trunks,
    update(dt, player, hooks) {
      const t = time.value; tide.value = 0.035 * Math.sin(t * 0.55) + 0.02 * Math.sin(t * 0.31 + 1);
      tower.beam.rotation.y = t * 0.22;
      for (const q of swim) q.step(dt); fish.step(dt, player); birds.step();
      const gap = Math.hypot(player.x - PUFFER.x, player.z - PUFFER.z); spout.step(dt, () => { if (gap < 60) hooks.whoosh?.(1 / (1 + (gap / 9) ** 2)); });
    } };
}
