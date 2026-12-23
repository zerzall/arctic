// The river, its pool, and Silverveil Falls.
import * as THREE from 'three';
import { FALLS, HALF, SIZE, heightAt, noise } from './world.js';
import { NOISE_GLSL, RINGS_GLSL, ROOF, STEPS_GLSL, byHour, hour, mistHue, patch, time } from './shading.js';
import { heavens } from './hours.js';
import { HEIGHT_GLSL, ground } from './terrain.js';
import { RUIN } from './secrets.js';

/** What the water mirrors: the wood as seen from a few spots along the rivers, pictured once by day and once in the evening. Other hours tint them. */
const mirror = { a: { value: null }, aLate: { value: null }, b: { value: null }, bLate: { value: null }, mix: { value: 0 }, tint: { value: new THREE.Vector3(1, 1, 1) } };
byHour(() => { const { y: n, z: low } = hour.value, l = Math.abs(low); mirror.tint.value.set(...[[0.26, 1.3, 1.25], [0.5, 0.86, 1.02], [0.8, 0.62, 0.98]].map(([deep, set, rise]) => (1 + (deep - 1) * n) * (1 + ((low > 0 ? set : rise) - 1) * l))); });
let spots = [], shown = 0, next = 0;
/** And what the camera itself saw a moment ago: colour, and in the fourth channel how far off it was. */
export const seen = { uLast: { value: null }, uLastEye: { value: new THREE.Matrix4() }, uLastOn: { value: 0 } };
/** `turn` sets the hour: 0 for day, 1 for evening. */
export function pictureMirrors(renderer, scene, size, cull, turn) {
  const [day, late] = [0, 1].map(k => { turn(k); return takePictures(renderer, scene, size, cull); });
  spots = day.map((s, i) => ({ ...s, late: late[i].map }));
  mirror.a.value = mirror.b.value = spots[0].map;
  mirror.aLate.value = mirror.bLate.value = spots[0].late;
}
function takePictures(renderer, scene, size, cull) {
  const hidden = [], spots = [];
  scene.traverse(o => { if (o.userData.unmirrored && o.visible) { o.visible = false; hidden.push(o); } });
  for (const [x, z] of [[54, 112], [-14, 22], [36, -122]]) {
    const target = new THREE.WebGLCubeRenderTarget(size, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    const eye = new THREE.CubeCamera(0.5, 600, target);
    eye.position.set(x, 1.3, z);
    eye.layers.enableAll();
    cull({ x, z }, 0.45);
    eye.update(renderer, scene);
    spots.push({ x, z, map: target.texture });
  }
  cull({ x: 0, z: 0 }, 1e6);
  for (const o of hidden) o.visible = true;
  return spots;
}
/** Fade to the picture nearest to where she is. */
export function turnMirrors(dt, at) {
  if (!spots.length) return;
  if (shown === next) {
    const near = spots.map((s, i) => [Math.hypot(s.x - at.x, s.z - at.z), i]).sort((p, q) => p[0] - q[0])[0];
    if (near[1] === shown || near[0] > Math.hypot(spots[shown].x - at.x, spots[shown].z - at.z) - 8) return;
    next = near[1];
    mirror.b.value = spots[next].map;
    mirror.bLate.value = spots[next].late;
    mirror.mix.value = 0;
  }
  mirror.mix.value = Math.min(1, mirror.mix.value + dt / 2.5);
  if (mirror.mix.value === 1) { mirror.a.value = mirror.b.value; mirror.aLate.value = mirror.bLate.value; mirror.mix.value = 0; shown = next; }
}


/** Where every leafboat is: x, z and the way it looks; then how fast it goes. */
/** Six boats, and one more place for whatever else moves through the water: x, z, which way; speed, and how much shorter it is than a boat. */
export const BOATS = 7, wakes = { value: Array.from({ length: BOATS * 2 }, () => new THREE.Vector4(1e4, 1e4, 0, 1)) };

const feet = FALLS.map(f => new THREE.Vector2(f.x, f.z)); // where each fall strikes its pool

export function addWater(scene, steps = 26) {
  const geometry = new THREE.PlaneGeometry(SIZE, SIZE, 40, 40).rotateX(-Math.PI / 2);
  const material = patch(new THREE.MeshStandardMaterial({
    color: 0xffffff, roughness: 0.13, metalness: 0, transparent: true, depthWrite: false, envMapIntensity: 0,
  }), 'river', shader => {
    Object.assign(shader.uniforms, { uHeights: ground.heights, uFlow: ground.flow, uMirrorA: mirror.a, uMirrorB: mirror.b, uLateA: mirror.aLate, uLateB: mirror.bLate, uMirrorTint: mirror.tint, uMirror: mirror.mix, uHour: hour, uSunAt: heavens.uSunAt, uFoot: { value: feet }, uBoats: wakes }, seen);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vAt;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = position.xz;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec2 vAt; uniform float uTime, uMirror; uniform vec2 uFoot[${FALLS.length}]; uniform vec4 uBoats[${BOATS * 2}]; uniform sampler2D uFlow; uniform vec3 uHour, uSunAt, uMirrorTint; uniform samplerCube uMirrorA, uMirrorB, uLateA, uLateB; uniform sampler2D uLast; uniform mat4 uLastEye; uniform float uLastOn;
        const int REACH = ${steps};
        ${NOISE_GLSL} ${HEIGHT_GLSL} ${STEPS_GLSL} ${ROOF.glsl} ${RINGS_GLSL} uniform vec4 uWeather;
        vec3 ripple, alight = vec3(0.); float foam, deepness, calm;
        vec3 pictured(samplerCube day, samplerCube late, vec3 way, float lod){ return uHour.x <= 0. ? textureLod(day, way, lod).rgb : uHour.x >= 1. ? textureLod(late, way, lod).rgb : mix(textureLod(day, way, lod).rgb, textureLod(late, way, lod).rgb, uHour.x); }
        float swell(vec2 p){ return vnoise(p) * .55 + vnoise(p * 2.3 + 4.) * .3 + vnoise(p * 5.3 + 9.) * .15; }
        vec3 slope(vec2 p){ float e = .11, a = swell(p); return vec3(a - swell(p + vec2(e, 0.)), a - swell(p + vec2(0., e)), a); }
        float lastFar(vec2 uv){ return texelFetch(uLast, ivec2(uv * vec2(textureSize(uLast, 0))), 0).a; }
        /** Follow the mirrored line of sight through the last picture until it goes behind something. Fourth: how sure. */
        vec4 mirrored(vec3 from, vec3 way, float away){
          float t = .12 + away * .012, before = 0., grow = pow(170. / t, 1. / float(REACH));
          for (int i = 0; i < REACH; i++) {
            vec4 q = uLastEye * vec4(from + way * t, 1.);
            if (q.w < .1) break;
            vec2 uv = q.xy / q.w * .5 + .5;
            if (uv != clamp(uv, .002, .998)) break;
            float gap = q.w - lastFar(uv);
            if (gap > 0. && gap < (t - before) * 1.3 + .35) {
              float lo = before, hi = t;
              for (int k = 0; k < 5; k++) { float m = (lo + hi) * .5; q = uLastEye * vec4(from + way * m, 1.); vec2 at = q.xy / q.w * .5 + .5; if (q.w > lastFar(at)) { hi = m; uv = at; } else lo = m; }
              vec2 rim = smoothstep(vec2(0.), vec2(.1, .16), min(uv, 1. - uv));
              return vec4(textureLod(uLast, uv, 0.).rgb, rim.x * rim.y);
            }
            before = t; t *= grow;
          }
          vec4 q = uLastEye * vec4(way, 0.); vec2 uv = q.xy / q.w * .5 + .5; // open sky
          if (q.w > 0. && uv == clamp(uv, .002, .998) && lastFar(uv) > 400.) { vec2 rim = smoothstep(vec2(0.), vec2(.1, .16), min(uv, 1. - uv)); return vec4(textureLod(uLast, uv, 0.).rgb, rim.x * rim.y); }
          return vec4(0.);
        }
        float web(vec2 p){ p += (vec2(vnoise(p * .9 + 3.), vnoise(p * .9 + 17.)) - .5) * 1.1; float a = 1. - abs(2. * vnoise(p) - 1.), b = 1. - abs(2. * vnoise(p * 2.1 + 8.) - 1.); return a * a * .62 + b * b * .38; } // threads, as foam leaves them
        float streaks(vec2 p, vec2 way){ float q = 0.; for (int k = 0; k < 5; k++) q += vnoise((p + way * (float(k) - 2.) * .3) * 3.4); return clamp((q / 5. - .5) * 1.9 + .5, 0., 1.); } // smeared along the current`)
      .replace('#include <map_fragment>', `
        float land = landHeight(vAt), depth = -land;
        if (depth < -.05 || distance(vAt, vec2(${RUIN.x.toFixed(1)}, ${RUIN.z.toFixed(1)})) < ${(RUIN.r - 0.6).toFixed(2)}) discard;
        vec2 drift = (texture2D(uFlow, (vAt + ${HALF.toFixed(1)}) / ${SIZE.toFixed(1)}).xy - .5) * 2.;
        float quick = length(drift), away = length(vViewPosition);
        vec2 way = drift / max(quick, .01);
        float churn = 0.;
        ${FALLS.map((f, k) => `{ vec2 q = vAt - uFoot[${k}]; churn = max(churn, smoothstep(${(f.width * 1.35).toFixed(1)}, 2., length(q * ${f.dx ? 'vec2(1., .8)' : 'vec2(.8, 1.)'}))); }`).join('\n        ')}
        // Ripples ride the current, drawn out along it; a second set of slow swells keeps them from repeating.
        // Everything that drifts does so in two short runs that fade into each other: the current differs from place to place and would tear a pattern apart in time.
        float p0 = fract(uTime * .055), p1 = fract(uTime * .055 + .5), w = abs(p0 * 2. - 1.);
        vec3 s = mix(slope(vAt * 1.05 - drift * (p0 - .5) * 6.), slope(vAt * 1.05 + 31. - drift * (p1 - .5) * 6.), w);
        s.xy += slope(vAt * .23 + uTime * vec2(.045, .03)).xy * .9 + slope(vAt * 2.6 + vec2(0., -uTime * 1.6)).xy * churn * 1.4;
        // Small quick wavelets where one stands close enough to see them.
        float near = smoothstep(26., 3., away);
        if (near > 0.) s.xy += mix(slope(vAt * 4.3 - drift * (p0 - .5) * 5.5 + vec2(uTime * .12, 0.)).xy, slope(vAt * 3.4 - drift * (p1 - .5) * 4.4 - vec2(0., uTime * .14) + 11.).xy, w) * .55 * near;
        float struck = uWeather.x > 0. ? uWeather.x * smoothstep(34., 12., away) * step(roofAt(vAt), 3.) : 0.; // raindrops
        if (struck > 0.) s.xy += dropRings(vAt, struck * .95, uTime);
        s.xy += (vec2(vnoise(vAt * 7. + uTime * 3.), vnoise(vAt * 7. - uTime * 2.7 + 9.)) - .5) * uWeather.x * .14;
        float wash = 0., stir = 0.;
        for (int k = 0; k < ${BOATS}; k++) { // soft rings round a boat, and two long folds that spread behind it
          vec2 q = vAt - uBoats[k * 2].xy; float d2 = dot(q, q);
          if (d2 > 260.) continue;
          vec2 fore = uBoats[k * 2].zw, side = vec2(fore.y, -fore.x); float speed = clamp(uBoats[k * 2 + 1].x * .55, 0., 1.4), l = dot(q, fore), o = dot(q, side), fine = 2.4 - uBoats[k * 2 + 1].z, behind = fine - l;
          float hull = length(vec2(max(abs(o) - .55, 0.), max(abs(l) - fine, 0.)));
          float ring = exp(-hull * 1.5) * (.25 + speed * .5) * sin(hull * 8. - uTime * 2.2);
          s.xy += (side * sign(o) * smoothstep(0., .5, abs(o)) + fore * l * .15) * ring * .3;
          stir = max(stir, exp(-hull * 1.1) * (.35 + speed * .8) * (.6 + .4 * sin(hull * 8. - uTime * 2.2)));
          if (behind > 0. && speed > .02) {
            float arm = abs(o) - .6 - behind * .3, k2 = exp(-arm * arm * 2.6) * exp(-behind * .17) * speed;
            s.xy += (side * sign(o) * .8 - fore * .4) * k2 * sin(arm * 5. + 1.) * .5;
            stir = max(stir, (k2 * 1.1 + exp(-abs(o) * 1.4) * exp(-behind * .2) * speed * .7) * smoothstep(0., .6, behind));
            wash = max(wash, k2 * smoothstep(1.2, 0., abs(arm)) * smoothstep(3.6, 0., behind) * .9);
          }
        }
        calm = 1. / (1. + away * .03);
        ripple = vec3(s.x, 0., s.y) * (.62 + churn * 3.1) * smoothstep(-.02, .3, depth);
        float edge = 1. - smoothstep(.0, .2 + .16 * s.z, depth + .02);
        float threads = mix(web(vAt * 1.9 - drift * (p0 - .5) * 2.5), web(vAt * 1.9 + 23. - drift * (p1 - .5) * 2.5), w), lace = smoothstep(.5, .95, threads + edge * .28 - .1);
        // White water where the bed is shallow or the banks close in, in streaks that run with the river.
        float riffle = smoothstep(.75, .3, depth) * smoothstep(.52, .7, vnoise(vAt * .13 + 5.)) * quick * .35, run = 0.;
        if (riffle > .01) run = mix(streaks(vAt - drift * (p0 - .5) * 5., way), streaks(vAt + 9. - drift * (p1 - .5) * 5., way), w);
        foam = clamp(lace * edge * .75 + churn * smoothstep(.42, .84, s.z * .6 + threads * .5 + churn * .3) + riffle * smoothstep(.55, .78, run) * (.35 + .65 * threads) * .75 + wash * smoothstep(.4, .8, threads + wash * .4), 0., 1.);
        deepness = smoothstep(.05, 1.2, depth);
        if (uHour.y > 0.) { // small living things in it light up wherever it is stirred, and dream a little where it is not
          float dream = smoothstep(.5, .78, vnoise(vAt * .16 + uTime * .02) * .6 + vnoise(vAt * .43 - uTime * .03) * .4);
          vec2 cell = floor(vAt * 5.), spot = fract(vAt * 5.) - .5; float pick = hash21(cell), motes = step(.86, pick) * smoothstep(.2, .02, length(spot + .25 * vec2(sin(uTime * .7 + pick * 60.), cos(uTime * .6 + pick * 90.)))) * (.5 + .5 * sin(uTime * (.8 + pick) + pick * 400.)) * smoothstep(22., 6., away);
          float veil = threads * threads, step1 = away < 16. ? trodden(vec3(vAt.x, -.1, vAt.y)) : 0.;
          alight = mix(vec3(.02,.42,.6), vec3(.06,.95,.72), clamp(stir + step1, 0., 1.)) * (min(stir, 1.) * (.12 + 1.15 * veil) * .72 + step1 * 1.6 + dream * (.1 + .5 * veil * veil) + motes * (.35 + dream * 1.6 + stir * 2.) + edge * lace * .3 + churn * smoothstep(.45, .8, s.z * .5 + threads * .5) * .55) * uHour.y * smoothstep(-.03, .12, depth); }
        diffuseColor.rgb = mix(vec3(.06,.12,.085), vec3(.008,.045,.043), deepness);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.62,.7,.68) * mix(1., .62 + .7 * smoothstep(.2, .7, threads), churn), foam);
        diffuseColor.a = max(smoothstep(-.05, .06, depth) * mix(.3, .93, deepness), foam * .85);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(roughness, .9, foam);')
      .replace('#include <normal_fragment_maps>', 'normal = normalize(normal + mat3(viewMatrix) * ripple);')
      .replace('#include <opaque_fragment>', `
        outgoingLight += reflectedLight.directSpecular / (1. + reflectedLight.directSpecular * 1.5) - reflectedLight.directSpecular; // glints that fade at their edges
        vec3 look = normalize(vViewPosition), upright = normalize(mat3(viewMatrix) * vec3(ripple.x * .5 * calm, 1., ripple.z * .5 * calm));
        float glance = .035 + .965 * pow(1. - max(dot(look, upright), 0.), 5.);
        vec3 back = reflect(-look, upright) * mat3(viewMatrix); back.y = abs(back.y) + .02;
        vec3 seen = pictured(uMirrorA, uLateA, vec3(-back.x, back.yz), 1.2 * (1. - calm));
        if (uMirror > 0.) seen = mix(seen, pictured(uMirrorB, uLateB, vec3(-back.x, back.yz), 1.2 * (1. - calm)), uMirror);
        seen *= uMirrorTint;
        { float bright = dot(seen, vec3(.3, .59, .11)); seen *= mix(1., .62, smoothstep(.25, 1.1, bright)) / (1. + .35 * bright); } // the pictures were taken under open sky, but most of the water lies under trees
        if (uLastOn > 0. && foam < .8) { vec4 m = mirrored(vec3(vAt.x, .02, vAt.y), normalize(back), away); seen = mix(seen, m.rgb, m.a * uLastOn); }
        float shine = clamp(glance * 1.3 + .09, 0., 1.) * (1. - foam);
        outgoingLight = outgoingLight * (1. - shine) + min(seen, vec3(3.)) * shine;
        float gold = abs(uHour.z);
        if (gold > 0.) { // the low sun lays its road over the ripples
          vec3 bent = normalize(back + vec3(ripple.x, 0., ripple.z) * .5); float toSun = max(dot(normalize(bent.xz + 1e-5), normalize(uSunAt.xz)), 0.), flatly = smoothstep(.75, .05, back.y);
          outgoingLight += mix(vec3(1.,.42,.1), vec3(1.,.5,.36), step(uHour.z, 0.)) * gold * (1. - foam) * flatly * (.025 + pow(toSun, 5.) * .1 + pow(toSun, 30.) * smoothstep(.6, .8, vnoise(vAt * 9. + uTime * .5) * .5 + vnoise(vAt * 17. - uTime * .7) * .5) * mix(.05, .8, smoothstep(8., 45., away))); }
        outgoingLight += alight;
        diffuseColor.a = max(diffuseColor.a, shine * smoothstep(-.03, .1, depth));
        #include <opaque_fragment>`);
  });
  const river = new THREE.Mesh(geometry, material);
  river.receiveShadow = true;
  river.renderOrder = 1;
  river.userData.unmirrored = true;
  scene.add(river);
  addFalls(scene);
}

/** A sheet of water that follows the ledge, bends over its lip and drops to the pool. */
function sheet(fall, columns, spread, push, seed) {
  const position = [], uv = [], index = [], rows = 46, back0 = 9, brink = [];
  const spot = (o, s) => [fall.x + fall.dx * s - fall.dz * o, fall.z + fall.dz * s + fall.dx * o]; // o: sideways, s: the way the water runs
  const land = (o, s) => heightAt(...spot(o, s));
  for (let c = 0; c <= columns; c++) {
    const o = (c / columns - 0.5) * fall.width * spread;
    let lip = 0;
    for (let s = -24; s < 3; s += 0.25) if (land(o, s) > fall.high * 0.74) lip = s;
    brink.push({ lip, top: land(o, lip - 1.2) + 0.32 });
  }
  for (let k = 0; k < 6; k++) { // an even brink, whatever the rock does
    for (let c = 1; c < columns; c++) {
      brink[c].lip = (brink[c - 1].lip + 2 * brink[c].lip + brink[c + 1].lip) / 4;
      brink[c].top = (brink[c - 1].top + 2 * brink[c].top + brink[c + 1].top) / 4;
    }
  }
  // How far out the water hangs at each height: its own curve, or just clear of the rock where that juts out further.
  const front = rows - 8, reach = brink.map(({ lip, top }, c) => {
    const u = c / columns, o = (u - 0.5) * fall.width * spread, wander = (noise(u * 6 + seed, 2) - 0.5) * 1.6;
    return Array.from({ length: front + 1 }, (_, r) => {
      const t = r / front, y = (top - 0.25) * (1 - t) - 0.35 * t, own = lip + 0.4 + (3 + push + wander) * Math.sqrt(t);
      for (let s = lip + 11; s > own - 0.8; s -= 0.25) if (land(o * (1 + 0.12 * t), s) > y) return s + 0.8;
      return own;
    });
  });
  for (let k = 0; k < 5; k++) { // drawn smooth, sideways and down, but never back into the rock
    const old = reach.map(a => a.slice()), at = (c, r) => old[Math.min(Math.max(c, 0), columns)][Math.min(Math.max(r, 0), front)];
    for (let c = 0; c <= columns; c++) for (let r = 1; r <= front; r++) reach[c][r] = Math.max(at(c, r) - 0.08, (at(c - 1, r) + at(c + 1, r) + at(c, r - 1) + at(c, r + 1) + 2 * at(c, r)) / 6);
  }
  for (let c = 0; c <= columns; c++) {
    const u = c / columns, o = (u - 0.5) * fall.width * spread, { lip, top } = brink[c];
    let along = 0, last = null;
    for (let r = 0; r <= rows; r++) {
      const back = r < 8, t = back ? r / 8 : (r - 8) / (rows - 8);
      const s = back ? lip - back0 + (back0 + 0.4) * t : reach[c][r - 8];
      const fallTo = (top - 0.25) * (1 - t) - 0.35 * t, [x, z] = spot(o * (back ? 1 : 1 + 0.12 * t), s);
      const y = back ? Math.max(top - 0.25 * t * t, heightAt(x, z) + 0.12) : Math.max(fallTo, heightAt(x, z) + 0.35);
      const p = [x, y, z];
      if (last) along += Math.hypot(p[1] - last[1], (s - last.s));
      last = Object.assign(p, { s });
      position.push(p[0], p[1], p[2]);
      uv.push(u, along);
    }
  }
  for (let c = 0; c < columns; c++) {
    for (let r = 0; r < rows; r++) {
      const a = c * (rows + 1) + r, b = a + rows + 1;
      index.push(a, a + 1, b, b, a + 1, b + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.userData.foot = reach.reduce((sum, a) => sum + a[front], 0) / reach.length; // how far out it strikes the pool
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

function addFalls(scene) {
  const veil = (seed, strength, wide, high) => patch(new THREE.MeshStandardMaterial({
    color: 0xffffff, roughness: 0.55, transparent: true, depthWrite: false, side: THREE.DoubleSide,
  }), `veil${seed}`, shader => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vFall;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvFall = uv;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec2 vFall; uniform float uTime, uDusk;\n${NOISE_GLSL}`)
      .replace('#include <map_fragment>', `
        float drop = max(vFall.y - 9., 0.), deep = drop / ${high.toFixed(1)}, x = (vFall.x - .5) * ${wide.toFixed(1)} + ${(seed * 13).toFixed(1)};
        // Water speeds up as it falls: thin threads at the brink, long torn plumes below that swing a little.
        float time = uTime * 1.25, run = sqrt(drop + 1.) * 5.2 - time * 3.1; x += (vnoise(vec2(run * .35, ${seed.toFixed(1)})) - .5) * deep * 1.6;
        float threads = vnoise(vec2(x * 3.1, run * .5)) * .42 + vnoise(vec2(x * 7.7, run * .9)) * .3 + vnoise(vec2(x * 1.15, run * .7 + 5.)) * .28;
        float plume = vnoise(vec2(x * .55, run * .42 + 9.)) * .65 + vnoise(vec2(x * 1.7, run * .8)) * .35;
        float side = abs(vFall.x - .5) * 2., edge = smoothstep(1., .66, side + (threads - .5) * .8 + (vnoise(vec2(deep * 5. + (vFall.x > .5 ? 7. : 0.), 2.)) - .5) * .34);
        float torn = smoothstep(.3, .72, mix(threads, plume, smoothstep(.0, .5, deep) * .6));
        diffuseColor.rgb = mix(vec3(.17,.33,.33), vec3(.86,.94,.93), torn);
        float gaps = smoothstep(.1 + deep * .24, .46 + deep * .1, mix(threads, plume, .45) + .1);
        float brink = smoothstep(.075, .012, deep); gaps = max(gaps, brink); torn = mix(torn, .5 + .5 * smoothstep(.4, .75, threads), brink); // it rolls over the edge thick and glassy
        diffuseColor.rgb = mix(vec3(.17,.33,.33), vec3(.86,.94,.93), torn);
        diffuseColor.a = edge * gaps * mix(.55, 1., torn) * ${strength.toFixed(2)} * smoothstep(8.2, 9.5, vFall.y + (threads - .5) * 1.2) * mix(1., .1, smoothstep(.86, .985, deep + (plume - .5) * .1)); diffuseColor.a = mix(diffuseColor.a, 1., brink * edge);`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb * mix(vec3(.2,.21,.19), vec3(.07,.075,.12), uDusk) * torn;');
  });
  const foot = [];
  FALLS.forEach((fall, k) => {
    for (const [seed, spread, push, strength] of [[1.0, 1, 0, 0.95], [2.0, 0.78, 1.3, 0.7]]) {
      const mesh = new THREE.Mesh(sheet(fall, 26, spread, push, seed + k * 4), veil(seed + k * 4, strength, fall.width * spread, fall.high));
      foot[k] = Math.max(foot[k] || 0, mesh.geometry.userData.foot);
      mesh.renderOrder = 2 + push;
      scene.add(mesh);
    }
  });

  FALLS.forEach((f, k) => feet[k].set(f.x + f.dx * (foot[k] - 1.5), f.z + f.dz * (foot[k] - 1.5)));
  // Mist: soft puffs that rise from the pools.
  const position = [], seed = [], way = [];
  FALLS.forEach((f, k) => {
    for (let i = 0; i < f.width * 5; i++) {
      const o = (noise(i * 3.7, 1 + k) - 0.5) * f.width * 1.5, s = foot[k] - 2 + noise(i * 1.9, 7 + k) * 8;
      position.push(f.x + f.dx * s - f.dz * o, 0, f.z + f.dz * s + f.dx * o);
      seed.push(noise(i * 5.3, 11 + k));
      way.push(f.dx, f.dz);
    }
  });
  // Spray that leaps where the water strikes; its seed is above 1.
  FALLS.forEach((f, k) => {
    for (let i = 0; i < f.width * 7; i++) {
      const o = (noise(i * 2.3, 31 + k) - 0.5) * f.width * 1.75, s = foot[k] - 1.2 + noise(i * 1.1, 17 + k) * 2.6;
      position.push(f.x + f.dx * s - f.dz * o, 0, f.z + f.dz * s + f.dx * o);
      seed.push(1 + noise(i * 4.1, 23 + k));
      way.push(f.dx, f.dz);
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute('seed', new THREE.Float32BufferAttribute(seed, 1));
  g.setAttribute('way', new THREE.Float32BufferAttribute(way, 2));
  const mist = new THREE.Points(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { uTime: time, uMist: mistHue, uTall: { value: 900 } },
    vertexShader: /* glsl */`attribute float seed; attribute vec2 way; uniform float uTime, uTall; varying float vA; varying float vS; varying float vFar;
      void main(){ float life = fract(uTime * (.045 + seed * .045) + seed * 7.3); vec3 p = position;
        p.y += life * (3. + seed * 11.); p.xz += way * life * 7.; p.x += sin(seed * 40. + uTime * .2) * 1.5 * life;
        vA = smoothstep(0., .2, life) * (1. - life); vS = seed; float wide = 3. + life * 8.;
        if (seed > 1.) { float q = seed - 1.; life = fract(uTime * (.42 + q * .3) + q * 17.); p = position; p.y += (2.2 + q * 3.4) * 4. * life * (1. - life * .92); p.xz += way * life * (1.5 + q * 2.6); p.x += (fract(q * 57.) - .5) * 2.4 * life; vA = smoothstep(0., .12, life) * pow(1. - life, 1.3) * 2.4; wide = 1.1 + life * 3.4; }
        vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; vFar = exp(-max(-mv.z - 30., 0.) * .011);
        gl_PointSize = min(wide * uTall / max(-mv.z, 1.), 420.); vA *= smoothstep(1.5, 8., -mv.z); }`,
    fragmentShader: /* glsl */`varying float vA; varying float vS; varying float vFar; uniform float uTime; uniform vec3 uMist; ${NOISE_GLSL}
      void main(){ vec2 p = gl_PointCoord - .5; float d = smoothstep(.5, .05, length(p));
        float n = fbm2(p * 4. + vS * 30. + uTime * .1); gl_FragColor = vec4(uMist * mix(.55, .95, vFar), d * n * vA * .3 * vFar); }`,
  }));
  mist.frustumCulled = false;
  mist.renderOrder = 5;
  scene.add(mist);
}
