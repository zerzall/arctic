// Tamsin Vale. Her walk, run, jump and idle are worked out from how far she has
// actually moved, so her feet keep pace with the ground.
import * as THREE from 'three';
import { drape, trueColour } from './cloth.js';
import { NOISE_GLSL, SUN, patch, time, wind } from './shading.js';
import { clamp, mix, smooth } from './world.js';

const RAD = Math.PI / 180, TAU = Math.PI * 2;
const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1);

// Joint angles in degrees through one stride, starting as the heel lands.
const GAIT = {
  walk: {
    hip: [23, 18, 10, 2, -6, -11, -7, 8, 21, 25],
    knee: [5, 14, 13, 8, 6, 12, 34, 54, 38, 10],
    ankle: [2, -5, 2, 6, 9, 0, -16, -6, 3, 4],
  },
  run: {
    hip: [32, 26, 13, -2, -15, -19, -6, 18, 36, 39],
    knee: [18, 36, 37, 26, 19, 32, 74, 98, 76, 32],
    ankle: [5, 13, 18, 11, -8, -24, -18, -4, 4, 6],
  },
};
const WALK_CYCLE = 1.32, RUN_CYCLE = 2.75; // metres per full stride

function curve(keys, p) {
  const n = keys.length, x = ((p % 1) + 1) % 1 * n, i = Math.floor(x), t = x - i;
  const a = keys[(i + n - 1) % n], b = keys[i], c = keys[(i + 1) % n], d = keys[(i + 2) % n];
  return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
}

const sun = `vec3(${SUN.toArray().map(v => v.toFixed(4)).join(',')})`;

// The colour of light that comes through her hair: gold by day, pale in a portrait.
const GOLD = new THREE.Vector3(1.2, 0.97, 0.7), PALE = new THREE.Vector3(1.45, 1.18, 1.0);
const rim = { value: GOLD.clone() }, sheen = { value: 0.5 };
export function paleHair(k) {
  rim.value.lerpVectors(GOLD, PALE, k);
  sheen.value = 0.5 + 0.5 * k;
}

const GOWN = { hip: 0.93, hem: 0.56, waist: 1.015, chest: 1.2, deep: 0.017 };

function dressUp(root, sway, stride) {
  root.traverse(o => {
    if (!o.isMesh) return;
    o.frustumCulled = false;
    o.castShadow = o.receiveShadow = true;
    const m = o.material;
    if (m.map) m.map.anisotropy = 8;
    if (m.name === 'hair' || m.name === 'hair-under') {
      m.envMapIntensity = 0.65;
      m.alphaToCoverage = true;
      patch(m, m.name, shader => {
        shader.uniforms.uSway = sway;
        shader.uniforms.uRim = rim;
        shader.uniforms.uSheen = sheen;
        shader.vertexShader = shader.vertexShader
          .replace('#include <common>', '#include <common>\nvarying vec3 vLock; uniform vec3 uSway; uniform float uTime; uniform vec2 uWind;')
          .replace('#include <begin_vertex>', `#include <begin_vertex>
            float loose = smoothstep(1.53, 1.34, position.y); loose *= loose;
            float flutter = sin(uTime * 2.3 + position.x * 14. + position.y * 9.) * .5 + sin(uTime * 4.1 + position.z * 21.) * .25;
            transformed += loose * (uSway + vec3(.006, .002, .006) * flutter);
            vLock = position;`);
        shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vLock; uniform vec3 uRim; uniform float uSheen; ${NOISE_GLSL}`).replace('#include <emissivemap_fragment>', `
            vec3 toEye = normalize(vViewPosition), sunDir = normalize((viewMatrix * vec4(${sun}, 0.)).xyz);
            float rim = pow(1. - abs(dot(normalize(vNormal), toEye)), 2.5);
            totalEmissiveRadiance += diffuseColor.rgb * uRim * (rim * .55 + .2) * (.5 + .5 * max(dot(-toEye, sunDir), 0.));
            // Seen from afar her hair parts into locks; up close (uSheen at 1) it is left as it is.
            float round_ = atan(vLock.x, -vLock.z - .02), lock = vnoise(vec2(round_ * 9. + vLock.y * 3., vLock.y * 2.)) * .6 + vnoise(vec2(round_ * 23., vLock.y * 5.)) * .4;
            float parted = (1. - uSheen) * 2.;
            diffuseColor.rgb *= mix(1., (.62 + .62 * lock) * mix(.8, 1.04, smoothstep(1.37, 1.5, vLock.y)), parted * .8);
            // Sleek hair shines in a band across the strands, which hang almost straight down.
            vec3 n = normalize(vNormal), down = normalize((viewMatrix * vec4(0., -1., 0., 0.)).xyz);
            vec3 strand = normalize(down - n * dot(down, n) + vec3(1e-4)), half_ = normalize(toEye + normalize(vec3(-.25, .75, .6))) + n * (lock - .5) * .35 * parted;
            float along = dot(strand, half_), shine = pow(max(1. - along * along, 0.), 26.), lum = dot(diffuseColor.rgb, vec3(.33));
            totalEmissiveRadiance += diffuseColor.rgb * vec3(1.05, .95, .84) * shine * (.12 + 1.5 * lum * lum) * uSheen;`);
      });
    } else if (m.name === 'skin' || m.name === 'face') {
      m.envMapIntensity = 1.7;
      patch(m, 'skin', shader => {
        shader.uniforms.uSheen = sheen;
        trueColour(shader, 0.35, '1.05, 1., .97');
        // Outdoors her skin stays as fair as it is up close.
        shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uSheen;')
          .replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, pow(diffuseColor.rgb, vec3(.86, .78, .75)) * vec3(.99, 1., 1.), (1. - uSheen) * 2.);');
        // Light that has wandered through skin comes back warm, most of all at the edges.
        shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>', `
            vec3 toEye = normalize(vViewPosition);
            float rim = pow(1. - max(dot(normalize(vNormal), toEye), 0.), 2.);
            totalEmissiveRadiance += diffuseColor.rgb * (vec3(.15, .105, .085) + vec3(.2, .085, .05) * rim);`);
      });
    } else if (m.name === 'dress' || m.name === 'pearl' || m.name === 'seam') {
      m.envMapIntensity = 1.25;
      if (m.name !== 'pearl') {
        m.roughness = 0.52;
        if (m.name === 'dress') { m.emissive.setRGB(0.05, 0.046, 0.043); m.color.setRGB(1, 1.02, 1.08); } // whiter than the thread
        patch(m, m.name, shader => {
          drape(shader, { ...GOWN, stride, sway });
          trueColour(shader, 0.25, '1., 1., .985');
        });
      }
      if (m.name === 'pearl') {
        patch(m, 'pearl', shader => {
          // Each pearl holds one small warm light and glows a little at its rim.
          shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>', `
              vec3 toEye = normalize(vViewPosition), n = normalize(vNormal), back = reflect(-toEye, n);
              float spark = pow(max(dot(back, normalize(vec3(-.28, .55, .8))), 0.), 48.), edge = 1. - max(dot(n, toEye), 0.);
              totalEmissiveRadiance += vec3(3.2, 2.6, 2.1) * spark + vec3(.16, .1, .07) * edge * edge;`);
        });
      }
    } else if (m.name === 'eyes') {
      m.envMapIntensity = 1.2;
      patch(m, 'eyes', shader => {
        // A bright window high on each iris, and a little light inside it.
        shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>', `
            vec3 toEye = normalize(vViewPosition), back = reflect(-toEye, normalize(vNormal));
            float window = smoothstep(.989, .996, dot(back, normalize(vec3(-.26, .3, .9))));
            totalEmissiveRadiance += diffuseColor.rgb * .1 + vec3(1., .97, .92) * window * .8;`);
      });
    } else if (m.name === 'lashes' || m.name === 'brows') {
      o.castShadow = false;
      m.depthWrite = false;
    }
  });
}

/** `dress` sets up the materials; `stride` scales the length of a step to longer or shorter legs. */
export function createHeroine(gltf, { dress = dressUp, stride = 1, seed = 0 } = {}) {
  const group = new THREE.Group(), model = gltf.scene, bone = {}, sway = { value: new THREE.Vector3() }, stride_ = { value: 0 };
  group.add(model);
  const lids = [];
  model.traverse(o => {
    if (o.isBone) bone[o.name] = o;
    if (o.morphTargetInfluences) lids.push(o);
  });
  let nextBlink = 1.5 + seed % 3, blinking = 0;
  dress(model, sway, stride_);

  const hipsRest = bone.hips.position.clone();
  const rest = {};
  for (const s of 'LR') {
    rest[s] = {
      upper: bone[`foreArm${s}`].position.clone().normalize(),
      fore: bone[`hand${s}`].position.clone().normalize(),
      fingers: [],
    };
    const middle = bone[`finger3-2${s}`].position.clone().normalize();
    for (let f = 1; f <= 5; f++) {
      for (let k = 1; k <= 3; k++) {
        const b = bone[`finger${f}-${k}${s}`], next = bone[`finger${f}-${k + 1}${s}`];
        const along = (next ? next.position : b.position).clone().normalize();
        const palm = new THREE.Vector3(s === 'L' ? -0.35 : 0.35, -1, 0);
        palm.addScaledVector(along, -palm.dot(along)).normalize();
        // Fingers rest closer together than the splayed hand she was modelled with.
        const gather = new THREE.Quaternion().slerp(new THREE.Quaternion().setFromUnitVectors(along, middle), k === 1 ? (f > 1 ? 0.75 : 0.45) : 0);
        rest[s].fingers.push({ b, f, k, gather, axis: new THREE.Vector3().crossVectors(along, palm).normalize() });
      }
    }
  }

  const q = new THREE.Quaternion(), q2 = new THREE.Quaternion(), v = new THREE.Vector3(), w = new THREE.Vector3();
  const state = { phase: 0, moving: 0, run: 0, air: 0, lean: 0, crouch: 0, lift: 0, yaw: 0, look: new THREE.Vector2(), sway: new THREE.Vector3(), swayV: new THREE.Vector3() };
  const lastV = new THREE.Vector3();
  const spin = (name, x = 0, y = 0, z = 0) => bone[name].rotation.set(x * RAD, y * RAD, z * RAD, 'YXZ');

  function arm(side, forward, out, elbow) {
    const s = side === 'L' ? 1 : -1, r = rest[side];
    const a = forward * RAD, o = out * RAD;
    v.set(Math.sin(o) * s, -Math.cos(o) * Math.cos(a), Math.sin(a) * Math.cos(o)).normalize();
    bone[`upperArm${side}`].quaternion.copy(q.setFromUnitVectors(r.upper, v));
    const e = (forward + elbow) * RAD;
    w.set(s * (Math.sin(o) * 0.85 - 0.12 * Math.sin(elbow * RAD)), -Math.cos(e), Math.sin(e)).normalize();
    w.applyQuaternion(q2.copy(q).invert());
    bone[`foreArm${side}`].quaternion.setFromUnitVectors(r.fore, w);
    bone[`hand${side}`].quaternion.setFromAxisAngle(r.fore, s * 22 * RAD); // palms towards her sides
  }

  /**
   * speed: metres a second along the ground; velocity: world velocity; yaw: facing.
   * gaze: optional world point to look at.
   * portrait: 0 to 1, how far she tilts her head for a close-up.
   * act: for the townspeople. sit: 0 to 1; bow: degrees; L and R: where an arm goes, [forward, out, elbow, how much].
   */
  function update(dt, { speed, velocity, yaw, turn, grounded, rise, gaze, portrait = 0, act = null }) {
    const t = time.value + seed, sit = act?.sit || 0, bow = act?.bow || 0, st = state, ease = k => 1 - Math.exp(-k * dt);
    st.moving += (smooth(0.15, 1.1, speed) - st.moving) * ease(9);
    st.run += (smooth(2.3, 4.2, speed) - st.run) * ease(7);
    st.air += ((grounded ? 0 : 1) - st.air) * ease(grounded ? 14 : 10);
    st.lean += (clamp(turn * speed * 0.035, -0.16, 0.16) - st.lean) * ease(6);
    const cycle = mix(WALK_CYCLE, RUN_CYCLE, st.run) * stride, before = st.phase;
    st.phase += grounded ? speed * dt / cycle : dt * 0.25;
    const steps = Math.floor(st.phase * 2) !== Math.floor(before * 2) && grounded && speed > 0.5;

    const m = st.moving * (1 - st.air), idle = (1 - st.moving) * (1 - st.air), run = st.run, air = st.air;
    const breath = Math.sin(t * 1.55), shift = Math.sin(t * 0.33);
    const blend = (part, p) => mix(curve(GAIT.walk[part], p), curve(GAIT.run[part], p), run);

    for (const side of 'LR') {
      const s = side === 'L' ? 1 : -1, p = st.phase + (side === 'L' ? 0 : 0.5);
      const rest = side === 'L' ? 1 : 0; // the relaxed leg when she stands
      const hip = blend('hip', p) * m + rest * 7 * idle + (side === 'L' ? 42 : -4) * air;
      const knee = blend('knee', p) * m + (rest * 15 + 1) * idle + (side === 'L' ? 62 : 30) * air;
      const ankle = blend('ankle', p) * m + rest * 8 * idle - 22 * air;
      spin(`thigh${side}`, mix(-hip, -84 - (side === 'L' ? 3 : 0), sit), s * mix(3 * idle, 9, sit), s * (-3.6 * m - 3.4 * idle) - shift * 1.1 * idle);
      spin(`shin${side}`, mix(knee, side === 'L' ? 78 : 88, sit));
      spin(`foot${side}`, mix(-ankle, side === 'L' ? 9 : -4, sit), 0, s * 3 * (m + idle));
      spin(`toe${side}`, -Math.max(0, blend('ankle', p) < -4 ? -blend('ankle', p) - 4 : 0) * 1.2 * m);
      const beat = Math.cos((p + 0.5) * TAU);
      const swing = beat * mix(17, 36, run) * m + 2 * idle + (side === 'L' ? -18 : 26) * air;
      const [forward, out, elbow, held] = act?.[side] || [0, 0, 0, 0];
      arm(side, mix(swing + run * m * 2, forward, held), mix(mix(10.5, 13, run * m) + 26 * air + breath * 0.4, out, held),
        mix(mix(15 + beat * 6, 78 + beat * 14, run) * m + 14 * idle + 46 * air, elbow, held));
      spin(`clavicle${side}`, 0, 0, s * (-7 + breath * 0.5 * idle));
      const curl = mix(20, 44, run * m) + breath * 1.2;
      for (const { b, f, k, axis, gather } of restFingers(side)) {
        b.quaternion.setFromAxisAngle(axis, (f === 1 ? curl * 0.35 : curl * (0.7 + f * 0.12) * (k === 1 ? 0.75 : 1)) * RAD).premultiply(gather);
      }
    }

    stride_.value = bone.thighR.rotation.x - bone.thighL.rotation.x;
    const wave = Math.sin(st.phase * TAU), twist = Math.cos(st.phase * TAU);
    spin('hips', (2 + run * 7) * m - 5 * sit + bow * 0.4, twist * mix(5, 8, run) * m, wave * mix(2.4, 2, run) * m + shift * 2.2 * idle);
    spin('spine', (0.5 + run * 2) * m - 6 * air + 7 * sit + bow * 0.3, -twist * mix(3, 5, run) * m, -wave * 1.6 * m - shift * 1.6 * idle);
    spin('chest', breath * 0.5 * idle + run * m + bow * 0.3, -twist * mix(4, 7, run) * m, -shift * 0.9 * idle);
    spin('upperChest', -breath * 0.7 * (0.4 + idle), -twist * 1.5 * m, 0);

    // Her head stays level and drifts towards whatever has her attention.
    let lookY = Math.sin(t * 0.21) * 16 * idle * smooth(-0.2, 0.7, Math.sin(t * 0.13 + 1)), lookX = Math.sin(t * 0.17 + 2) * 4 * idle;
    if (gaze) {
      v.copy(gaze).sub(group.position).applyAxisAngle(Y, -yaw);
      lookY = clamp(Math.atan2(v.x, v.z) / RAD, -58, 58);
      lookX = clamp(-Math.atan2(v.y - 1.5, Math.hypot(v.x, v.z)) / RAD, -24, 24);
    }
    st.look.x += (lookY - st.look.x) * ease(4);
    st.look.y += (lookX - st.look.y) * ease(4);
    spin('neck', st.look.y * 0.4 - (1 + run * 4) * m - bow * 0.3, st.look.x * 0.4 + twist * 2 * m, -2.5 * portrait);
    spin('head', st.look.y * 0.6 - (1 + run * 4) * m + 1.5 * idle - 3 * portrait, st.look.x * 0.6 + twist * 1.5 * m,
      shift * 1.5 * idle + wave * m - 6 * portrait);

    nextBlink -= dt;
    if (nextBlink < 0) {
      blinking = 0.2;
      nextBlink = Math.random() < 0.15 ? 0.28 : 2.2 + Math.random() * 3.6;
    }
    blinking = Math.max(0, blinking - dt);
    const shut = Math.sin(Math.min(1, blinking / 0.2) * Math.PI);
    for (const o of lids) o.morphTargetInfluences[0] = shut;

    // Keep the lower foot on the ground.
    bone.hips.position.set(hipsRest.x + shift * 0.012 * idle, hipsRest.y, hipsRest.z);
    group.rotation.set(0, yaw, -st.lean * 0.8, 'YXZ');
    model.position.set(0, 0, 0);
    group.updateMatrixWorld(true);
    let low = 1e9;
    for (const side of 'LR') {
      const f = bone[`foot${side}`], toe = bone[`toe${side}`];
      low = Math.min(low, f.localToWorld(v.set(0, -0.078, -0.045)).y, toe.localToWorld(v.set(0, -0.034, 0.055)).y);
    }
    const lift = group.position.y - low;
    st.lift = mix(lift, 0, air);
    st.crouch += ((grounded ? 0 : rise > 0 ? 0 : -0.02) - st.crouch) * ease(12);
    // Running, both feet leave the ground for a moment.
    const flight = run * m * Math.max(0, Math.sin((st.phase * 2 - 0.3) * TAU)) * 0.045;
    model.position.y = st.lift + flight + st.crouch;

    // Hair trails behind changes in speed, like a soft spring.
    v.copy(velocity).sub(lastV).divideScalar(Math.max(dt, 1e-3)).clampLength(0, 30);
    lastV.copy(velocity);
    v.multiplyScalar(-0.0022).addScaledVector(velocity, -0.0085);
    v.y = clamp(-rise * 0.012, -0.03, 0.07) + (run * m * Math.sin(st.phase * 2 * TAU) * 0.012);
    v.x += wind.value.x * 0.006;
    v.applyAxisAngle(Y, -yaw);
    const h = Math.min(dt, 0.033);
    st.swayV.addScaledVector(w.copy(v).sub(st.sway), 90 * h).multiplyScalar(Math.exp(-7 * h));
    st.sway.addScaledVector(st.swayV, h).clampLength(0, 0.1);
    sway.value.copy(st.sway);
    return steps;
  }
  const restFingers = side => rest[side].fingers;

  return { group, bone, update, head: out => bone.head.getWorldPosition(out) };
}
