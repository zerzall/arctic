// The light that travels with whoever is played, as a film crew would carry it: a soft fill where she would be lost in the
// dark, and a thin edge of light on either side, warm towards the sun and cool towards the sky, that lifts her off the wood.
import * as THREE from 'three';
import { SUN, hour, weather } from './shading.js';
import { mix } from './world.js';

const fill = { value: new THREE.Color() }, warm = { value: new THREE.Color() }, cool = { value: new THREE.Color() }, sunward = { value: new THREE.Vector3() }, skyward = { value: new THREE.Vector3() }, enough = { value: 0.1 };
const GLSL = /* glsl */`
  { vec3 n_ = normalize(normal), e_ = normalize(vViewPosition); float light_ = dot(outgoingLight, vec3(.2126, .7152, .0722)), own_ = dot(diffuseColor.rgb, vec3(.2126, .7152, .0722));
    float lost_ = smoothstep(uEnough, 0., light_), edge_ = pow(1. - clamp(dot(n_, e_), 0., 1.), 2.6);
    #ifdef EDGE_HELD
    edge_ *= 1. - EDGE_HELD; // where something of her own stands behind, such as her cheek behind her nose
    #endif
    vec3 cloth_ = diffuseColor.rgb / (1. + 6. * own_); // fair skin and white cloth need less of it
    outgoingLight += cloth_ * uFill * lost_ * (.5 + .5 * dot(n_, vec3(-.45, .62, .64)));
    outgoingLight += (cloth_ + .012) * edge_ * (uWarm * smoothstep(-.15, .75, dot(n_, uSunward)) + uCool * smoothstep(-.15, .75, dot(n_, uSkyward))); }
  #include <opaque_fragment>`;

/** Let this light fall on every part of her. Call it before she is drawn for the first time. */
export function carryLight(root) {
  root.traverse(o => { for (const m of [].concat(o.material || [])) {
    if (!m.isMeshStandardMaterial || m.userData.lit || /^(eyes|teeth|tongue|mouth|lashes|brows)/.test(m.name)) continue;
    m.userData.lit = true;
    const before = m.onBeforeCompile, key = m.customProgramCacheKey;
    m.onBeforeCompile = function (shader, renderer) {
      before.call(this, shader, renderer);
      Object.assign(shader.uniforms, { uFill: fill, uWarm: warm, uCool: cool, uSunward: sunward, uSkyward: skyward, uEnough: enough });
      shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uFill, uWarm, uCool, uSunward, uSkyward; uniform float uEnough;').replace('#include <opaque_fragment>', GLSL);
    };
    m.customProgramCacheKey = function () { return key.call(this) + '|lit'; };
  } });
}

const DAY = { fill: [0.92, 1, 0.98], warm: [1.5, 1.25, 0.9], cool: [0.75, 1, 1.15], much: 0.9 }, LATE = { fill: [1.06, 0.96, 0.86], warm: [1.7, 0.85, 0.42], cool: [0.62, 0.62, 1.05], much: 0.56 };
const DARK = { fill: [0.62, 0.9, 1.2], warm: [0.5, 0.85, 1.3], cool: [0.4, 0.8, 1.05], much: 0.72 }, HOME = { fill: [1.15, 0.95, 0.75], warm: [1.5, 0.95, 0.5], cool: [0.9, 0.7, 0.55], much: 0.5 };
const a = new THREE.Color(), b = new THREE.Color();
/** Each frame, once the camera stands. `near`: how far a portrait has begun, which has lamps of its own; `home`: how far she is under a roof. */
export function aimLight(camera, near, home = 0) {
  const { x: late, y: dark, z: low } = hour.value, on = (1 - near) * mix(1, 0.8, weather.value.x);
  const blend = (to, what, k) => { const hue = (c, h) => c.setRGB(...h[what]).multiplyScalar(h.much); hue(a, DAY).lerp(hue(b, LATE), Math.max(late, Math.abs(low) * 0.7)).lerp(hue(b, DARK), dark).lerp(hue(b, HOME), home); to.value.copy(a).multiplyScalar(k * on); };
  blend(fill, 'fill', 1);
  blend(warm, 'warm', 2.6);
  blend(cool, 'cool', 2);
  enough.value = mix(mix(0.16, 0.09, late), 0.085, dark);
  sunward.value.copy(SUN).transformDirection(camera.matrixWorldInverse);
  skyward.value.set(-Math.sign(sunward.value.x || 1) * 0.72, 0.62, -0.32).normalize();
}
