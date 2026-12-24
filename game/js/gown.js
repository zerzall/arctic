// An evening gown of chiffon (tools/gown.py). It hangs from her hips and swings a little behind them, her legs push it
// out as she walks, it flares as she turns, and the train is drawn along the floor behind her like the end of a rope.
import * as THREE from 'three';
import { trueColour } from './cloth.js';
import { NOISE_GLSL, SUN, patch, time, wind } from './shading.js';
import { clamp } from './world.js';

const WAIST = 0.985, BACK = 0.3; // how high the skirt begins, and how far behind her the train leaves the bell
const RINGS = 4, ROPE = 6, LINK = 0.115;
const sun = `vec3(${SUN.toArray().map(v => v.toFixed(4)).join(',')})`;

const HANG = /* glsl */`
  uniform vec4 uRing[${RINGS + 1}]; uniform vec3 uLeg[8]; uniform vec2 uRope[${ROPE}]; uniform float uTime, uFlare, uFloor; uniform vec3 uBreeze; uniform float uLie[${ROPE}], uTuck;
  vec2 turned(vec2 p, float a){ float c = cos(a), s = sin(a); return vec2(c * p.x + s * p.y, c * p.y - s * p.x); }
  float past(float x, float soft){ return .5 * (x + sqrt(x * x + soft)); } // max(x, 0.) without a corner
  float far_(vec2 c, vec2 way, float r, float best){ float d = dot(c, way) + r, h = clamp(.5 + .5 * (d - best) / .07, 0., 1.); return mix(best, d, h) + .07 * h * (1. - h); }
  vec3 hang(vec3 p, mat4 hips){
    float down = clamp((${WAIST} - p.y) / ${WAIST}, 0., 1.);
    vec3 sewn = (bindMatrixInverse * (hips * (bindMatrix * vec4(p, 1.)))).xyz, belt = (bindMatrixInverse * (hips * (bindMatrix * vec4(0., ${WAIST}, .012, 1.)))).xyz;
    float at = down * ${RINGS}., i = min(floor(at), ${RINGS - 1}.), f = at - i;
    vec4 ring = mix(uRing[int(i)], uRing[int(i) + 1], f);
    vec2 middle = vec2(0., .012) + ring.xy, out_ = turned(p.xz - vec2(0., .012), ring.z);
    float wide = length(out_); vec2 way = out_ / max(wide, 1e-4);
    // Air under it: it flares as she turns, and small waves run down it.
    float round_ = atan(p.x, p.z), soft = down * down;
    wide += uFlare * soft + soft * (.006 * sin(round_ * 5. - uTime * 1.9 + p.y * 7.) + .004 * sin(round_ * 9. + uTime * 2.7 + p.y * 12.)) * (.6 + uBreeze.z);
    // Her legs are under it. Seen from its middle, the cloth has to go round the furthest of them.
    float y = p.y, need = -1.;
    for (int s = 0; s < 2; s++) {
      vec3 hip = uLeg[s * 4], knee = uLeg[s * 4 + 1], ankle = uLeg[s * 4 + 2], toe = uLeg[s * 4 + 3];
      // Thigh and shin run into each other in a bow, for cloth makes no corner at a knee; and below it, it falls on from there.
      float a = min((hip.y - y) / max(hip.y - knee.y, .05), 1.4), b = max((knee.y - y) / max(knee.y - ankle.y, .05), -.4), k = smoothstep(-.13, .13, y - knee.y), off = y - knee.y;
      vec2 leg = mix(mix(knee.xz, ankle.xz, 1. - past(1. - b, .03)), mix(hip.xz, knee.xz, max(a, 0.)), k);
      need = far_(leg - middle, way, mix(mix(.05, .04, clamp(b, 0., 1.)), mix(.088, .055, clamp(a, 0., 1.)), k), need);
      need = far_(knee.xz - middle, way, .066 - .24 * sqrt(off * off + .006), need);
      need = far_(toe.xz - middle, way, .034 - .3 * past(y - toe.y - .03, .0012), need);
    }
    float push = need + APART - wide, given = .5 * (push + sqrt(push * push + .0004));
    wide += given * smoothstep(.07, .42, down);
    vec3 q = vec3(middle + way * wide, p.y + (belt.y - ${WAIST}) * (1. - down)).xzy;
    q.xz += uBreeze.xy * soft * (.7 + .3 * sin(uTime * 1.3 + p.x * 3.));
    q = mix(sewn, q, smoothstep(.015, .26, down));
    // The train.
    float step_ = 0.; float behind = -p.z - ${BACK}, lies = (1. - smoothstep(.02, .62, p.y)) * smoothstep(-.2, .1, behind);
    if (lies > 0.) {
      float s = max(behind, 0.) / ${LINK}, k = min(floor(s), ${ROPE - 2}.), g = s - k; int n = int(k);
      vec2 a = uRope[n], b = uRope[n + 1], ahead = n > 0 ? uRope[n - 1] : 2. * a - b, after = n < ${ROPE - 2} ? uRope[n + 2] : 2. * b - a;
      vec2 spot = mix(a, b, g), along_ = normalize(mix(b - ahead, after - a, clamp(g, 0., 1.)) + vec2(0., -1e-4));
      if (behind < 0.) spot = a + normalize(b - a + vec2(0., -1e-4)) * behind;
      vec2 across = vec2(-along_.y, along_.x);
      q.xz = mix(q.xz, spot + across * p.x * (1. + .8 * uFlare) * (1. - .55 * uTuck * smoothstep(0., .2, behind)), lies);
      step_ = mix(uLie[n], uLie[n + 1], clamp(g, 0., 1.)) * lies * smoothstep(-.12, .1, behind); q.y += step_; // down a stair, or over a sill
    }
    q.y = max(q.y, uFloor + step_ + max(p.y, .003));
    return q;
  }`;

/** Sheer cloth is seen through itself, so the furthest of it is drawn first: the train, then her back, then her front. */
function fromBehind(geometry) {
  const { position } = geometry.attributes, index = geometry.index.array, many = index.length / 3, depth = new Float32Array(many), order = new Uint32Array(many), sorted = new index.constructor(index.length);
  for (let i = 0; i < many; i++) { depth[i] = position.getZ(index[i * 3]) + position.getZ(index[i * 3 + 1]) + position.getZ(index[i * 3 + 2]); order[i] = i; }
  order.sort((a, b) => depth[a] - depth[b]);
  order.forEach((from, to) => { for (let k = 0; k < 3; k++) sorted[to * 3 + k] = index[from * 3 + k]; });
  geometry.setIndex(new THREE.BufferAttribute(sorted, 1));
}

/** What the gown is made of, and `update`, which moves it. `who.sheen`: as for her hair (heroine.js). */
export function createGown(root) {
  const uniforms = {
    uRing: { value: Array.from({ length: RINGS + 1 }, () => new THREE.Vector4()) }, uLeg: { value: Array.from({ length: 8 }, () => new THREE.Vector3(0, 0.5, 0)) },
    uRope: { value: Array.from({ length: ROPE }, (_, i) => new THREE.Vector2(0, -BACK - i * LINK)) }, uFlare: { value: 0 }, uFloor: { value: 0 }, uBreeze: { value: new THREE.Vector3() }, uLie: { value: new Float32Array(ROPE) }, uTuck: { value: 0 },
  };
  const wet = { value: -1 }; // how high a river has made it wet, in metres above her soles
  const hangs = (shader, normals, apart = 0.012) => { // the sheer layer keeps a finger's breadth outside the lining
    Object.assign(shader.uniforms, uniforms, { uTime: time });
    shader.vertexShader = shader.vertexShader.replace('uniform float uTime;', '').replace('#include <skinning_pars_vertex>', `#include <skinning_pars_vertex>\n#define APART ${apart}\n${HANG}`)
      .replace('#include <skinning_vertex>', normals ? 'transformed = here_;' : 'transformed = hang(position, getBoneMatrix(skinIndex.x));');
    if (normals) shader.vertexShader = shader.vertexShader.replace('#include <skinnormal_vertex>', `
      mat4 hips_ = getBoneMatrix(skinIndex.x); vec3 here_ = hang(position, hips_);
      { vec3 a_ = normalize(cross(normal, abs(normal.y) < .9 ? vec3(0., 1., 0.) : vec3(1., 0., 0.))), b_ = cross(normal, a_);
        objectNormal = normalize(cross(hang(position + a_ * .003, hips_) - here_, hang(position + b_ * .003, hips_) - here_) + normal * 1e-9); }`);
  };
  root.traverse(o => {
    if (!o.isMesh) return;
    const m = o.material, kind = m.name;
    if (!['gown', 'skirt', 'veil', 'strap', 'stud'].includes(kind)) return;
    o.frustumCulled = false;
    if (kind === 'stud') { m.envMapIntensity = 1.6; return; }
    const loose = kind === 'skirt' || kind === 'veil', sheer = kind === 'veil';
    m.envMapIntensity = 1.1;
    if (sheer) { Object.assign(m, { transparent: true, depthWrite: false }); o.castShadow = false; fromBehind(o.geometry); }
    if (kind === 'skirt') { // its edge fades out over a hand's breadth
      m.transparent = true;
      o.renderOrder = -1;
      o.customDepthMaterial = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide });
      o.customDepthMaterial.onBeforeCompile = shader => hangs(shader, false);
      o.customDepthMaterial.customProgramCacheKey = () => 'skirt-shade';
    }
    patch(m, `chiffon-${kind}`, shader => {
      shader.uniforms.uWet = wet;
      if (loose) hangs(shader, true, sheer ? 0.024 : 0.012);
      trueColour(shader, 0.3, '1.02, 1., .965', '1.15');
      shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vCloth; varying vec3 vWorn;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvCloth = uv; vWorn = position;');
      shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec2 vCloth; varying vec3 vWorn; uniform float uWet; ${NOISE_GLSL}
          float crimp(vec2 at){ return vnoise(at * vec2(190., 11.)) * .62 + vnoise(at * vec2(430., 34.) + 5.) * .38; }`)
        .replace('#include <color_fragment>', `
          float deep_ = ${kind === 'strap' ? '1.' : 'vColor.r'}; // how open a spot of it lies: ivory outside, warmer in the folds
          diffuseColor.rgb *= mix(vec3(.74, .67, .58), vec3(1.), smoothstep(.68, .98, deep_));
          { vec3 fine_ = fwidth(vWorn) * 2300.; diffuseColor.rgb *= 1. + .05 * sin(vWorn.x * 2300. + vWorn.z * 1400.) * sin(vWorn.y * 2300.) * smoothstep(1.1, .3, max(max(fine_.x, fine_.y), fine_.z)); }
          if (uWet > 0.) diffuseColor.rgb *= mix(vec3(1.), vec3(.6, .57, .52), smoothstep(.05, -.05, vWorn.y - uWet - .05 * vnoise(vec2(vCloth.x * 60., 2.)))); // wet cloth is darker
          ${sheer ? `diffuseColor.a = vColor.a * mix(1., .82, smoothstep(.1, 0., vWorn.y)); { float facing_ = max(abs(dot(normalize(vNormal), normalize(vViewPosition))), .16); diffuseColor.a = 1. - pow(1. - diffuseColor.a, 1. / facing_); }
          diffuseColor.a *= (1. - smoothstep(${(WAIST - 0.2).toFixed(3)}, ${WAIST}, vWorn.y));` : ''}
          ${kind === 'skirt' ? 'diffuseColor.a = smoothstep(.05, .17, vWorn.y + .02 * vnoise(vec2(vCloth.x * 40., 1.))); if (diffuseColor.a < .02) discard;' : ''}`)
        .replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>
          ${loose ? '{ vec3 out_ = normalize(vNormal), eye_ = normalize(vViewPosition); float d_ = dot(out_, eye_); normal = d_ >= 0. ? out_ : normalize(mix(out_ - 2. * d_ * eye_, -out_, smoothstep(.1, .7, -d_))); nonPerturbedNormal = normal; }' : ''} // both its sides are seen: light falls on the one turned to the eye, and there is no jump where it is seen edge on`)
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
          { // chiffon is never quite smooth: fine crimps run along it
            vec2 px = dFdx(vCloth), py = dFdy(vCloth); if (abs(px.x) + abs(py.x) < .1) { float seen_ = smoothstep(.012, .002, max(abs(px.x), abs(py.x))) * smoothstep(.03, .008, max(abs(px.y), abs(py.y))) * smoothstep(.12, .45, abs(dot(normal, normalize(vViewPosition)))); if (seen_ > 0.) {
              float h = crimp(vCloth), hx = crimp(vCloth + px) - h, hy = crimp(vCloth + py) - h; vec3 ax = dFdx(-vViewPosition), ay = dFdy(-vViewPosition), r1 = cross(ay, normal), r2 = cross(normal, ax); float det = dot(ax, r1)${loose ? '' : ' * faceDirection'};
              normal = normalize(max(abs(det), 1e-9) * normal - sign(det) * ${loose ? '.001' : '.0006'} * seen_ * (hx * r1 + hy * r2)); } } }`)
        .replace('#include <aomap_fragment>', `
          { float turn_ = 1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), open_ = smoothstep(.66, 1., deep_);
            reflectedLight.indirectDiffuse *= (.6 + .44 * open_) * (1. + .55 * turn_ * turn_); reflectedLight.directDiffuse *= .5 + .24 * open_; // light finds its way through thin cloth, most where one looks along it
            reflectedLight.directSpecular *= .5; reflectedLight.indirectSpecular *= .6; }
          #include <aomap_fragment>`)
        .replace('#include <emissivemap_fragment>', `
          { vec3 toEye = normalize(vViewPosition), to_ = normalize((viewMatrix * vec4(${sun}, 0.)).xyz); float against = max(dot(-toEye, to_), 0.);
            totalEmissiveRadiance += diffuseColor.rgb * vec3(1., .9, .74) * (.035 + ${loose ? '.16' : '.05'} * against * against); }`);
    });
  });

  // -- how it hangs: rings from the waist down to the hem, each on short strings from the one above
  const ring = Array.from({ length: RINGS + 1 }, () => ({ at: new THREE.Vector2(), v: new THREE.Vector2(), turn: 0, spin: 0 })), rope = uniforms.uRope.value.map(() => new THREE.Vector2());
  const inside = new THREE.Matrix4(), v = new THREE.Vector3(), a = new THREE.Vector2(), last = { at: new THREE.Vector2(1e6, 0), yaw: 0 };
  const near = x => Math.atan2(Math.sin(x), Math.cos(x));
  let flare = 0;
  /** `puppet`: her, after she has moved; all in the measure she was modelled in. `ground(x, z)`: what is under the train, where that may not be level; `air`: she has left the ground; `rides`: she sits astride, 0 to 1, and has gathered the train in. */
  function update(dt, puppet, yaw, ground = null, air = false, rides = 0) {
    const link = LINK * (1 - 0.8 * rides);
    uniforms.uTuck.value = rides;
    const stands = puppet.group.position.y, floor = air ? Math.max(ground(puppet.group.position.x, puppet.group.position.z), stands - 1) : stands;
    const { group, bone } = puppet, model = group.children[0], cy = Math.cos(yaw), sy = Math.sin(yaw), top = ring[0];
    group.updateWorldMatrix(true, true);
    inside.copy(model.matrixWorld).invert();
    const out = q => { const x = q.x - group.position.x, z = q.y - group.position.z; return a.set(cy * x - sy * z, sy * x + cy * z); }; // from the ground she stands on into her own frame
    // Her hips carry it.
    bone.hips.getWorldPosition(v).applyMatrix4(inside);
    const hx = v.x, hz = v.z + 0.062;
    a.copy(top.at);
    top.at.set(group.position.x + cy * hx + sy * hz, group.position.z - sy * hx + cy * hz);
    top.v.subVectors(top.at, a).divideScalar(Math.max(dt, 1e-3));
    if (Math.hypot(last.at.x - group.position.x, last.at.y - group.position.z) > 0.7) {
      for (const r of ring) { r.at.copy(top.at); r.v.set(0, 0); r.turn = yaw; r.spin = 0; }
      rope.forEach((p, i) => p.set(top.at.x - sy * (BACK + i * LINK), top.at.y - cy * (BACK + i * LINK)));
      last.yaw = yaw;
    }
    last.at.set(group.position.x, group.position.z);
    top.turn += near(yaw - top.turn);
    const parts = Math.max(1, Math.ceil(dt / 0.009)), h = Math.min(dt, 0.1) / parts;
    for (let n = 0; n < parts; n++) {
      for (let i = 1; i <= RINGS; i++) {
        const r = ring[i], up = ring[i - 1], low = ring[i + 1], pull = 44;
        r.v.x += h * (pull * (up.at.x - r.at.x + (low ? low.at.x - r.at.x : 0)) + 7 * (up.v.x - r.v.x) - 0.4 * r.v.x);
        r.v.y += h * (pull * (up.at.y - r.at.y + (low ? low.at.y - r.at.y : 0)) + 7 * (up.v.y - r.v.y) - 0.4 * r.v.y);
        r.spin += h * (34 * (near(up.turn - r.turn) + (low ? near(low.turn - r.turn) : 0)) - 3.2 * r.spin);
      }
      for (let i = 1; i <= RINGS; i++) {
        const r = ring[i], most = 0.03 * i;
        r.at.addScaledVector(r.v, h);
        r.turn += r.spin * h;
        const far = Math.hypot(r.at.x - top.at.x, r.at.y - top.at.y);
        if (far > most) { r.at.sub(top.at).multiplyScalar(most / far).add(top.at); }
        r.turn = yaw + clamp(near(r.turn - yaw), -0.24 * i, 0.24 * i);
      }
    }
    const hem = ring[RINGS];
    flare += (Math.min(0.07, Math.abs(hem.spin) * 0.045) - flare) * (1 - Math.exp(-3 * dt));
    // The train follows the hem, each piece of it drawn along by the one before.
    const ct = Math.cos(hem.turn), st = Math.sin(hem.turn);
    rope[0].set(hem.at.x - st * BACK, hem.at.y - ct * BACK);
    for (let i = 1; i < ROPE; i++) {
      const p = rope[i], q = rope[i - 1], o = i > 1 ? rope[i - 2] : hem.at, wx = q.x - o.x, wz = q.y - o.y, along = Math.atan2(wx, wz);
      let dx = p.x - q.x, dz = p.y - q.y, d = Math.hypot(dx, dz) || 1e-4, way = Math.atan2(dx, dz);
      way = along + clamp(near(way - along), i > 1 ? -0.34 : -0.5, i > 1 ? 0.34 : 0.5); // it cannot fold sharply
      d = clamp(d, link * 0.82, link);
      p.set(q.x + Math.sin(way) * d, q.y + Math.cos(way) * d);
    }
    for (let i = 0; i <= RINGS; i++) { const p = out(ring[i].at); uniforms.uRing.value[i].set(p.x, p.y, near(ring[i].turn - yaw), 0); }
    rope.forEach((p, i) => uniforms.uRope.value[i].copy(out(p)));
    if (!ground) uniforms.uLie.value.fill(0);
    else for (let i = 0, lie = uniforms.uLie.value; i < ROPE; i++) {
      const under = ground(rope[i].x, rope[i].y) - stands, want = air ? Math.max(under, -0.07 * i) : clamp(under, -0.12 * (i + 1), 0.45);
      lie[i] += (want - lie[i]) * (1 - Math.exp(-(want > lie[i] ? 22 : 7) * dt)); // it is lifted quickly, and settles slowly
    }
    let n = 0;
    for (const s of 'LR') for (const name of ['thigh', 'shin', 'foot', 'toe']) {
      const p = uniforms.uLeg.value[n++];
      p.copy(name === 'toe' ? v.set(0, -0.01, 0.06) : v.set(0, 0, 0)).applyMatrix4(bone[name + s].matrixWorld).applyMatrix4(inside);
    }
    uniforms.uFlare.value = flare;
    uniforms.uFloor.value = floor - group.position.y - model.position.y;
    a.set(wind.value.x, wind.value.y);
    uniforms.uBreeze.value.set((cy * a.x - sy * a.y) * 0.018, (sy * a.x + cy * a.y) * 0.018, 0.5 * a.length());
  }
  /** What she stands on has moved and turned, and she and her train with it. */
  function carry(dx, dz, turn, x, z) {
    const c = Math.cos(turn), s = Math.sin(turn);
    for (const p of [...ring.map(r => r.at), ...rope, last.at]) { const px = p.x - x, pz = p.y - z; p.set(x + dx + px * c + pz * s, z + dz - px * s + pz * c); }
    for (const r of ring) r.turn += turn;
  }
  return { update, carry, uniforms, wet };
}
