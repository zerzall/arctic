// The river, its pool, and Silverveil Falls.
import * as THREE from 'three';
import { FALLS, HALF, SIZE } from './world.js';
import { NOISE_GLSL, RINGS_GLSL, ROOF, STEPS_GLSL, byHour, hour, patch, time } from './shading.js';
import { heavens } from './hours.js';
import { HEIGHT_GLSL, ground } from './terrain.js';
import { RUIN } from './secrets.js';
import { addFalls } from './falls.js';

/** What the water mirrors: the wood as seen from a few spots along the rivers, pictured once by day and once in the evening. Other hours tint them. */
const mirror = { a: { value: null }, aLate: { value: null }, b: { value: null }, bLate: { value: null }, mix: { value: 0 }, tint: { value: new THREE.Vector3(1, 1, 1) } };
byHour(() => { const { y: n, z: low } = hour.value, l = Math.abs(low); mirror.tint.value.set(...[[0.26, 1.3, 1.25], [0.5, 0.86, 1.02], [0.8, 0.62, 0.98]].map(([deep, set, rise]) => (1 + (deep - 1) * n) * (1 + ((low > 0 ? set : rise) - 1) * l))); });
let spots = [], shown = 0, next = 0;
/** And what the camera itself saw a moment ago: colour, and in the fourth channel how far off it was. */
export const seen = { uLast: { value: null }, uLastEye: { value: new THREE.Matrix4() }, uLastOn: { value: 0 } };
/** `turn` sets the hour: 0 for day, 1 for evening. */
export function pictureMirrors(renderer, scene, size, cull, turn, album) {
  const [day, late] = album ? [0, 1].map(k => SPOTS.map(([x, z], i) => ({ x, z, map: album[k * SPOTS.length + i] }))) : [0, 1].map(k => { turn(k); return takePictures(renderer, scene, size, cull); });
  spots = day.map((s, i) => ({ ...s, late: late[i].map, lateTarget: late[i].target }));
  mirror.a.value = mirror.b.value = spots[0].map;
  mirror.aLate.value = mirror.bLate.value = spots[0].late;
}
/** The dots of a picture file. */
export async function dots(url) {
  const image = new Image(), c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true });
  await new Promise((done, failed) => { image.onload = done; image.onerror = () => failed(new Error(url)); image.src = url; });
  c.width = image.naturalWidth; c.height = image.naturalHeight;
  g.drawImage(image, 0, 0);
  const all = g.getImageData(0, 0, c.width, c.height);
  c.width = c.height = 0;
  return all;
}
const SPOTS = [[54, 112], [-14, 22], [36, -122]];
/** The pictures as they stand, for tools/mirrors.js to put into an album. */
export const mirrorsNow = () => [...spots.map(s => s.target), ...spots.map(s => s.lateTarget)];
/**
 * The same six pictures taken beforehand (tools/mirrors.js): drawing them means drawing the whole valley thirty-six times, too much for a phone.
 * A row for each picture, a square for each side; every colour c is kept as the root of c / (1 + c).
 */
export async function openAlbum(url) {
  const image = await dots(url), { data } = image, n = image.width / 6, rows = image.height / n;
  const bright = Uint16Array.from({ length: 256 }, (_, i) => { const v = (i / 255) ** 2; return THREE.DataUtils.toHalfFloat(v / Math.max(1 - v, 0.02)); }), one = THREE.DataUtils.toHalfFloat(1);
  const all = Array.from({ length: rows }, (_, r) => {
    const sides = Array.from({ length: 6 }, (_, s) => {
      const out = new Uint16Array(n * n * 4);
      for (let y = 0, i = 0; y < n; y++) for (let x = 0, o = ((r * n + y) * image.width + s * n) * 4; x < n; x++, i += 4, o += 4) { for (let k = 0; k < 3; k++) out[i + k] = bright[data[o + k]]; out[i + 3] = one; }
      const side = new THREE.DataTexture(out, n, n, THREE.RGBAFormat, THREE.HalfFloatType);
      return side;
    });
    const map = new THREE.CubeTexture(sides, THREE.CubeReflectionMapping, undefined, undefined, THREE.LinearFilter, THREE.LinearMipmapLinearFilter, THREE.RGBAFormat, THREE.HalfFloatType);
    map.generateMipmaps = true;
    map.needsUpdate = true;
    return map;
  });
  return all;
}
function takePictures(renderer, scene, size, cull) {
  const hidden = [], spots = [];
  scene.traverse(o => { if (o.userData.unmirrored && o.visible) { o.visible = false; hidden.push(o); } });
  for (const [x, z] of SPOTS) {
    const target = new THREE.WebGLCubeRenderTarget(size, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    const eye = new THREE.CubeCamera(0.5, 600, target);
    eye.position.set(x, 1.3, z);
    eye.layers.enableAll();
    cull({ x, z }, 0.45);
    eye.update(renderer, scene);
    spots.push({ x, z, map: target.texture, target });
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

/** Where she wades: x, z, how fast she goes, how deep she stands in it (0: she is on land). */
export const wading = { value: new THREE.Vector4(1e4, 1e4, 0, 0) };

const feet = FALLS.map(f => new THREE.Vector2(f.x, f.z)); // where each fall strikes its pool

export function addWater(scene, steps, falls) {
  const geometry = new THREE.PlaneGeometry(SIZE, SIZE, 40, 40).rotateX(-Math.PI / 2);
  const material = patch(new THREE.MeshStandardMaterial({
    color: 0xffffff, roughness: 0.13, metalness: 0, transparent: true, depthWrite: false, envMapIntensity: 0,
  }), 'river', shader => {
    Object.assign(shader.uniforms, { uHeights: ground.heights, uFlow: ground.flow, uMirrorA: mirror.a, uMirrorB: mirror.b, uLateA: mirror.aLate, uLateB: mirror.bLate, uMirrorTint: mirror.tint, uMirror: mirror.mix, uHour: hour, uSunAt: heavens.uSunAt, uFoot: { value: feet }, uBoats: wakes, uWade: wading, tFoam: { value: falls.tex.foam } }, seen);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vAt;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = position.xz;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec2 vAt; uniform float uTime, uMirror; uniform vec2 uFoot[${FALLS.length}]; uniform vec4 uBoats[${BOATS * 2}], uWade; uniform sampler2D uFlow; uniform vec3 uHour, uSunAt, uMirrorTint; uniform samplerCube uMirrorA, uMirrorB, uLateA, uLateB; uniform sampler2D uLast, tFoam; uniform mat4 uLastEye; uniform float uLastOn;
        const int REACH = ${steps};
        ${NOISE_GLSL} ${HEIGHT_GLSL} ${STEPS_GLSL} ${ROOF.glsl} ${RINGS_GLSL} uniform vec4 uWeather;
        vec3 ripple, alight = vec3(0.); float foam, deepness, calm;
        vec3 pictured(samplerCube day, samplerCube late, vec3 way, float lod){ return uHour.x <= 0. ? textureLod(day, way, lod).rgb : uHour.x >= 1. ? textureLod(late, way, lod).rgb : mix(textureLod(day, way, lod).rgb, textureLod(late, way, lod).rgb, uHour.x); }
        float kept(float often, float dot_){ return 1. - smoothstep(.16, .5, often * dot_); } // how much shows of waves that come so often in a metre, in a dot that covers so many metres
        float swell(vec2 p, vec2 k){ float h = .5 + (vnoise(p) - .5) * .55; if (k.x > 0.) h += (vnoise(p * 2.3 + 4.) - .5) * .3 * k.x; if (k.y > 0.) h += (vnoise(p * 5.3 + 9.) - .5) * .15 * k.y; return h; }
        /** Waves finer than a dot of the picture are left out: from afar they would only sparkle. d: how much of the pattern one dot covers. */
        vec3 slope(vec2 p, float d){ float all_ = kept(1., d); if (all_ <= 0.) return vec3(0., 0., .5); vec2 k = vec2(kept(2.3, d), kept(5.3, d)); float e = .11, a = swell(p, k); return vec3((a - swell(p + vec2(e, 0.), k)) * all_, (a - swell(p + vec2(0., e), k)) * all_, mix(.5, a, all_)); }
        float lastFar(vec2 uv){ return texelFetch(uLast, ivec2(uv * vec2(textureSize(uLast, 0))), 0).a; }
        /** Over the water, how high is what the last picture shows on the way to a spot? */
        float standing(vec3 spot, float off, float seenOff){ return cameraPosition.y + (spot.y - cameraPosition.y) * seenOff / off; }
        /** Follow the mirrored line of sight through the last picture until it goes behind something. Fourth: how sure. */
        vec4 mirrored(vec3 from, vec3 way, float away){
          float blur = clamp(log2(away * .06), 0., 3.), t = .12 + away * .012, before = 0., grow = pow(170. / t, 1. / float(REACH));
          for (int i = 0; i < REACH; i++) {
            vec4 q = uLastEye * vec4(from + way * t, 1.);
            if (q.w < .1) break;
            vec2 uv = q.xy / q.w * .5 + .5;
            if (uv != clamp(uv, .002, .998)) break;
            float there = lastFar(uv), gap = q.w - there;
            if (gap > 0. && gap < (t - before) * 1.3 + .35 && standing(from + way * t, q.w, there) > .11) { // lily pads and the bed itself mirror nothing: they lie in the water's own plane
              float lo = before, hi = t, rest = gap;
              for (int k = 0; k < 5; k++) { float m = (lo + hi) * .5; q = uLastEye * vec4(from + way * m, 1.); vec2 at = q.xy / q.w * .5 + .5; float g = q.w - lastFar(at); if (g > 0.) { hi = m; uv = at; rest = g; } else lo = m; }
              vec2 rim = smoothstep(vec2(0.), vec2(.1, .16), min(uv, 1. - uv));
              float slack = (hi - lo) * 1.5 + .02 + .006 * away, sure = mix(1. - smoothstep(slack * .6, slack * 1.6, rest), 1., smoothstep(.5, 1.6, t)) * smoothstep(.11, .19, standing(from + way * hi, lastFar(uv) + rest, lastFar(uv))); // small things close by, whose far side the picture does not hold, are mirrored softly
              vec2 px = exp2(blur) * .5 / vec2(textureSize(uLast, 0)); vec3 c = textureLod(uLast, uv, 0.).rgb * .28; for (int k = -2; k <= 2; k++) if (k != 0) c += min(textureLod(uLast, uv + vec2(k & 1, k) * px, 0.).rgb, vec3(3.)) * .18; // drawn out upwards, more so from afar, as ripples do it
              return vec4(c, rim.x * rim.y * sure);
            }
            before = t; t *= grow;
          }
          vec4 q = uLastEye * vec4(way, 0.); vec2 uv = q.xy / q.w * .5 + .5; // open sky
          if (q.w > 0. && uv == clamp(uv, .002, .998) && lastFar(uv) > 400.) { vec2 rim = smoothstep(vec2(0.), vec2(.1, .16), min(uv, 1. - uv)); return vec4(textureLod(uLast, uv, 0.).rgb, rim.x * rim.y); }
          return vec4(0.);
        }
        vec2 web(vec2 p){ vec2 a = texture2D(tFoam, p * .2).rg, b = texture2D(tFoam, mat2(.62, .78, -.78, .62) * p * .47 + .3).rg; return vec2(a.x * .68 + b.x * .42 - .03, a.y * .55 + b.y * .45); } // foam, with the bubbles that wear it thin; and its light
        float streaks(vec2 p, vec2 way){ float q = 0.; for (int k = 0; k < 5; k++) q += vnoise((p + way * (float(k) - 2.) * .3) * 3.4); return clamp((q / 5. - .5) * 1.9 + .5, 0., 1.); } // smeared along the current`)
      .replace('#include <map_fragment>', `
        float dot_; { vec2 a = dFdx(vAt), b = dFdy(vAt); dot_ = max(length(a), length(b)); dot_ = mix(dot_, sqrt(dot_ * min(length(a), length(b))), .35); } // how many metres of water one dot of the picture covers
        float land = landHeight(vAt), depth = -land;
        float lap = .015 + .1 * vnoise(vAt * 1.15) + .045 * vnoise(vAt * 4.3 + 3.) + .016 * sin(uTime * .85 + 7. * vnoise(vAt * .3)), wet = depth - lap; // its edge wanders along the bank, and laps a little
        if (wet < 0. || distance(vAt, vec2(${RUIN.x.toFixed(1)}, ${RUIN.z.toFixed(1)})) < ${(RUIN.r - 0.6).toFixed(2)}) discard;
        vec2 drift = (texture2D(uFlow, (vAt + ${HALF.toFixed(1)}) / ${SIZE.toFixed(1)}).xy - .5) * 2.;
        float quick = length(drift), away = length(vViewPosition);
        vec2 way = drift / max(quick, .01);
        float churn = 0.;
        ${FALLS.map((f, k) => `{ vec2 q = vAt - uFoot[${k}]; churn = max(churn, smoothstep(${(f.width * 1.35).toFixed(1)}, 2., length(q * ${f.dx ? 'vec2(1., .8)' : 'vec2(.8, 1.)'}))); }`).join('\n        ')}
        // Ripples ride the current, drawn out along it; a second set of slow swells keeps them from repeating.
        // Everything that drifts does so in two short runs that fade into each other: the current differs from place to place and would tear a pattern apart in time.
        float p0 = fract(uTime * .055), p1 = fract(uTime * .055 + .5), w = abs(p0 * 2. - 1.);
        vec3 s = mix(slope(vAt * 1.05 - drift * (p0 - .5) * 6., dot_ * 1.05), slope(vAt * 1.05 + 31. - drift * (p1 - .5) * 6., dot_ * 1.05), w);
        s.xy += slope(vAt * .23 + uTime * vec2(.045, .03), dot_ * .23).xy * .9; if (churn > 0.) s.xy += slope(vAt * 2.6 + vec2(0., -uTime * 1.6), dot_ * 2.6).xy * churn * 1.4;
        // Small quick wavelets where one stands close enough to see them.
        float near = smoothstep(26., 3., away);
        if (near > 0.) s.xy += mix(slope(vAt * 4.3 - drift * (p0 - .5) * 5.5 + vec2(uTime * .12, 0.), max(dot_ * 4.3, .12)).xy, slope(vAt * 3.4 - drift * (p1 - .5) * 4.4 - vec2(0., uTime * .14) + 11., max(dot_ * 3.4, .12)).xy, w) * .55 * near; // without their finest layer, which looks like sand
        float struck = uWeather.x > 0. ? uWeather.x * smoothstep(34., 12., away) * step(roofAt(vAt), 3.) : 0.; // raindrops
        if (struck > 0.) s.xy += dropRings(vAt, struck * .95, uTime);
        { float k = uWeather.x * kept(7., dot_); if (k > 0.) s.xy += (vec2(vnoise(vAt * 7. + uTime * 3.), vnoise(vAt * 7. - uTime * 2.7 + 9.)) - .5) * k * .14; }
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
        { // rings round her legs, and a collar of foam that thickens as she goes
          vec2 q = vAt - uWade.xy; float d2 = dot(q, q);
          if (d2 < 30. && uWade.w > 0.) {
            float d = sqrt(d2), go = min(uWade.z, 1.5), fade = exp(-d * mix(2.2, .95, min(go, 1.))) * smoothstep(.02, .16, uWade.w), thick = .12 + .12 * smoothstep(.45, .9, uWade.w);
            s.xy += q / max(d, .04) * sin(d * 15. - uTime * mix(2.6, 7., min(go, 1.))) * fade * (.42 + .7 * go) * smoothstep(0., thick, d);
            stir = max(stir, fade * (.3 + go));
            wash = max(wash, smoothstep(thick + .1 + .3 * go, thick, d) * smoothstep(.02, .1, uWade.w) * (.34 + .5 * min(go, 1.)));
          }
        }
        calm = 1. / (1. + away * .03);
        ripple = vec3(s.x, 0., s.y) * (.62 + churn * 3.1) * smoothstep(-.02, .3, depth);
        float edge = (1. - smoothstep(.0, .1 + .16 * s.z, wet)) * smoothstep(.3, .62, vnoise(vAt * .42 + uTime * .03) + .25 * quick), rimmed = smoothstep(.02, .004, wet) * smoothstep(20., 8., away);
        vec2 bubbles = mix(web(vAt - drift * (p0 - .5) * 1.4), web(vAt + 23. - drift * (p1 - .5) * 1.4), w); float threads = bubbles.x, lace = smoothstep(.5, .95, threads + edge * .28 - .1);
        // White water where the bed is shallow or the banks close in, in streaks that run with the river.
        float riffle = smoothstep(.75, .3, depth) * smoothstep(.52, .7, vnoise(vAt * .13 + 5.)) * quick * .35, run = 0.;
        if (riffle > .01) run = mix(streaks(vAt - drift * (p0 - .5) * 5., way), streaks(vAt + 9. - drift * (p1 - .5) * 5., way), w);
        foam = clamp(lace * edge * mix(.62, .3, smoothstep(9., 2.5, away)) + rimmed * (.05 + .34 * smoothstep(.3, .8, threads)) + churn * smoothstep(.42, .84, s.z * .6 + threads * .5 + churn * .3) + riffle * smoothstep(.55, .78, run) * (.35 + .65 * threads) * .75 + wash * smoothstep(.4, .8, threads + wash * .4), 0., 1.);
        deepness = smoothstep(.05, 1.2, depth);
        if (uHour.y > 0.) { // small living things in it light up wherever it is stirred, and dream a little where it is not
          float dream = smoothstep(.5, .78, vnoise(vAt * .16 + uTime * .02) * .6 + vnoise(vAt * .43 - uTime * .03) * .4);
          vec2 cell = floor(vAt * 5.), spot = fract(vAt * 5.) - .5; float pick = hash21(cell), motes = step(.86, pick) * smoothstep(.2, .02, length(spot + .25 * vec2(sin(uTime * .7 + pick * 60.), cos(uTime * .6 + pick * 90.)))) * (.5 + .5 * sin(uTime * (.8 + pick) + pick * 400.)) * smoothstep(22., 6., away);
          float veil = threads * threads, step1 = away < 16. ? trodden(vec3(vAt.x, -.1, vAt.y)) : 0.;
          alight = mix(vec3(.02,.42,.6), vec3(.06,.95,.72), clamp(stir + step1, 0., 1.)) * (min(stir, 1.) * (.12 + 1.15 * veil) * .72 + step1 * 1.6 + dream * (.1 + .5 * veil * veil) + motes * (.35 + dream * 1.6 + stir * 2.) + edge * lace * .3 + churn * smoothstep(.45, .8, s.z * .5 + threads * .5) * .55) * uHour.y * smoothstep(-.03, .12, depth); }
        diffuseColor.rgb = mix(vec3(.06,.12,.085), vec3(.008,.045,.043), deepness);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.66,.7,.67) * mix(1., .5 + .8 * bubbles.y, .5 + .5 * churn) * mix(1., .72 + .5 * smoothstep(.2, .7, s.z), churn), foam);
        diffuseColor.a = max(smoothstep(0., .09, wet) * mix(mix(.3, .93, deepness), .985, smoothstep(.45, .9, depth)), foam * .85); // the bed is lost to sight where it is deep: its grain would lie on the water like sand`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(roughness + .16 * (1. - kept(4., dot_)), .9, foam);')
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
          outgoingLight += mix(vec3(1.,.42,.1), vec3(1.,.5,.36), step(uHour.z, 0.)) * gold * (1. - foam) * flatly * (.025 + pow(toSun, 5.) * .1 + pow(toSun, 30.) * mix(.16, smoothstep(.6, .8, vnoise(vAt * 9. + uTime * .5) * .5 + vnoise(vAt * 17. - uTime * .7) * .5), kept(11., dot_)) * mix(.05, .8, smoothstep(8., 45., away))); }
        outgoingLight += alight;
        diffuseColor.a = max(diffuseColor.a, shine * smoothstep(0., .07, wet));
        #include <opaque_fragment>`);
  });
  const river = new THREE.Mesh(geometry, material);
  river.receiveShadow = true;
  river.renderOrder = 1;
  river.userData.unmirrored = true;
  scene.add(river);
  addFalls(scene, { ...falls, seen }).forEach((at, k) => feet[k].copy(at));
}
