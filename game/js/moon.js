// The Fallen Moon: a great ball of pale stone, half sunk into a clearing. By day it is only a stone. After dark the
// signs on it wake, its round door rolls aside, and inside there is a night sky one can walk about in.
import * as THREE from 'three';
import { addSolid, clamp, fbm, heightAt, mix, noise, random, smooth } from './world.js';
import { CLOSE_GLSL, NOISE_GLSL, byHour, patch, time } from './shading.js';
import { cutting, glowTexture } from './forest.js';
import { Kit, vec } from './kit.js';
import { Nook, nookMaterials } from './nook.js';
import { addBox } from './hollows.js';
import { MOON } from './secrets.js';

const TAU = Math.PI * 2, { x: X, z: Z, level: L, r: R, c: C, room: IN, foot: FOOT, door: O } = MOON;
const dx = Math.cos(O.a), dz = Math.sin(O.a), FLOOR = L - 0.09;
const PALE = [0.62, 0.63, 0.6], SILVER = [0.78, 0.86, 1], BRASS = [0.95, 0.66, 0.3], WARM = [1, 0.8, 0.52];
/** A spot by how far out through the door, how far to the side and how high. */
const put = (on, s, y) => vec(X + dx * on - dz * s, L + y, Z + dz * on + dx * s);
const awake = { value: 0 }; // how strongly the signs shine

/** The stone of it: dust-grey plains, small pits, moss below, and rows of signs that shine at night. */
export function moonstone(key, { cut, signs = false, ground = L, carved = '', weather = '' } = {}) {
  return patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.86 }), `moon-${key}`, shader => {
    shader.uniforms.uAwake = awake;
    if (cut) Object.assign(shader.uniforms, cut.uniforms);
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vStone;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvStone = position;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vStone; uniform float uTime, uAwake; float shine = 0., green = 0.; ${NOISE_GLSL} ${CLOSE_GLSL} ${cut ? cut.glsl : ''}
        vec3 hash33(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
        float solid(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); vec2 o = vec2(0., 1.); // noise all through the stone, so that nothing shows from which side it was painted
          return mix(mix(mix(hash33(i).x, hash33(i + o.yxx).x, f.x), mix(hash33(i + o.xyx).x, hash33(i + o.yyx).x, f.x), f.y), mix(mix(hash33(i + o.xxy).x, hash33(i + o.yxy).x, f.x), mix(hash33(i + o.xyy).x, hash33(i + o.yyy).x, f.x), f.y), f.z); }
        /** Round pits with raised rims: height, and how far inside one lies. */
        vec2 struck(vec3 p, float keep){ ${key === 'ruin' ? 'return vec2(0.);' : ''} vec3 i = floor(p - .5); vec2 got = vec2(0.);
          for (int k = 0; k < 8; k++) { vec3 c = i + vec3(float(k & 1), float((k >> 1) & 1), float(k >> 2)), h = hash33(c + 3.7); if (h.y < keep) continue; float wide = .07 + .42 * h.x * h.x * h.x, l = length(p - c - .3 - .4 * hash33(c + 19.)) / (wide * (.92 + .16 * solid(p * 4.3)));
            if (l < 1.7) { float worn = .35 + .65 * h.z; got.x += wide * worn * ((l < 1. ? (l * l - 1.) * .62 : 0.) + .13 * exp(-(l - 1.) * (l - 1.) * 14.)); got.y = max(got.y, smoothstep(1., .5, l) * worn); } }
          return got; }
        ${carved}
        float skinOf(vec3 p, float close_){ vec2 a = struck(p * .8, .3), b = struck(p * 2.9 + 7., .52); float h = a.x * 1.25 + b.x * .345 + (solid(p * 2.1) * .5 + solid(p * 5.) * .3 + solid(p * 11.) * .2) * .07${carved ? ' + carved(p)' : ''};
          return close_ > 0. ? h + (solid(p * 31.) * .6 + solid(p * 67.) * .4) * .006 * close_ : h; }
        float stroke(float d){ return smoothstep(.075 + fwidth(d), .045, abs(d)); }
        /** One sign in a cell: rings, a crescent, dots about a middle, or a stem with arms. */
        float glyph(vec2 p, float h){ float r = length(p), a = atan(p.y, p.x);
          if (h < .25) return max(stroke(r - .34), smoothstep(.13, .09, r));
          if (h < .5) { float moon = max(r - .36, .3 - length(p - vec2(.17, .05))); return smoothstep(.03, -.02, moon); }
          if (h < .75) return max(smoothstep(.11, .07, length(vec2(r - .31, (fract(a / 6.2832 * 6.) - .5) * 1.7 * r))), smoothstep(.1, .06, r));
          return max(stroke(p.x) * step(abs(p.y), .4), stroke(length(p - vec2(0., .32)) - .3) * step(p.y, .32)); }`)
      .replace('#include <map_fragment>', `${cut ? 'if (cutAway(vStone)) discard;' : ''}
        float close_ = nearness(15.), broad = solid(vStone * .42 + 3.) * .6 + solid(vStone * 1.1 + 9.) * .4, grain = solid(vStone * 9.) * .5 + solid(vStone * 27.) * .5; vec2 big = struck(vStone * .8, .3), few = struck(vStone * 2.9 + 7., .52);
        diffuseColor.rgb *= mix(vec3(.66, .7, .77), vec3(1.16, 1.12, 1.04), smoothstep(.32, .62, broad)) * (.78 + .44 * grain) * (1. - .4 * big.y) * (1. - .3 * few.y) * (1. + 1.5 * max(big.x, 0.));
        float low = vStone.y - ${ground.toFixed(2)}, crumbs = (solid(vStone * 7.) * .5 + solid(vStone * 17.) * .33 + solid(vStone * 43.) * .17 - .5) * (.5 + .5 * nearness(40.));
        green = smoothstep(.6, .73, solid(vStone * vec3(.9, .55, .9) + 9.) * .62 + solid(vStone * vec3(2.6, 1.5, 2.6)) * .38 + smoothstep(${key === 'door' ? '-9., -10.' : key === 'ruin' ? '1.2, -.4' : '2.6, -.2'}, low) * ${key === 'ruin' ? '.17' : '.34'} + crumbs * .34 + big.y * .07);
        { float tuft = solid(vStone * 13.) * .6 + solid(vStone * 41.) * .4; vec3 moss = mix(vec3(.045, .075, .02), vec3(.24, .3, .09), smoothstep(.25, .75, tuft)) * mix(.55, 1.1, green) * mix(vec3(1.), vec3(1.25, 1., .75), smoothstep(.5, .7, broad));
          ${weather}
          diffuseColor.rgb = mix(diffuseColor.rgb, moss, green); }
        ${signs ? `{ vec3 d = vStone - vec3(${X.toFixed(1)}, ${(L + C).toFixed(2)}, ${Z.toFixed(1)}); float round = atan(d.z, d.x), up = atan(d.y, length(d.xz));
          for (int k = 0; k < 2; k++) { // two rows of signs, each between two lines
            float n = k == 0 ? 40. : 22., mid = k == 0 ? .2 : .86, tall = k == 0 ? .125 : .125, along = round / 6.28318 * n, id = floor(along); vec2 p = vec2(fract(along) - .5, (up - mid) / tall);
            float on = glyph(vec2(p.x * 1.05, p.y), hash21(vec2(id, float(k) + 3.))) * step(abs(p.y), .5);
            float rail = smoothstep(.05, .02, abs(abs(p.y) - .66)); float run = .45 + .55 * pow(.5 + .5 * sin(round * 3. - uTime * .7 + float(k) * 2.), 3.);
            shine = max(shine, max(on, rail * .7) * run); diffuseColor.rgb *= 1. - .5 * max(on, rail); }
          float vein = 1. - abs(2. * fbm2(vec2(round * 2.2, up * 3.) + 40.) - 1.); shine = max(shine, smoothstep(.985, 1., vein) * .35 * (1. - green)); }` : ''}`)
      .replace('#include <normal_fragment_maps>', `{ vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), r1 = cross(py, normal), r2 = cross(normal, px); float det = dot(px, r1), near = 1. - smoothstep(16., 70., length(vViewPosition)), here = skinOf(vStone, close_);
        float hx = skinOf(vStone + dFdx(vStone), close_) - here, hy = skinOf(vStone + dFdy(vStone), close_) - here;
        normal = normalize(max(abs(det), 1e-9) * normal - sign(det) * (hx * r1 + hy * r2) * (1. - .6 * green) * near); }`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += vec3(.3, .72, 1.) * shine * uAwake * 5.;');
  });
}

// -- the night inside ------------------------------------------------------------------------------------

const turn = { value: 0 }, shower = { value: 0 }, her = { value: new THREE.Vector4(0, 0, 0, 0) };
const HEAVEN = /* glsl */`uniform float uTime, uTurn, uShower; ${NOISE_GLSL}
  float hash31(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
  vec3 stars(vec3 d, float n, float keep, float size){ vec3 p = d * n, i = floor(p), f = fract(p) - .5; float h = hash31(i); if (h < keep) return vec3(0.);
    vec3 o = (vec3(hash31(i + 1.7), hash31(i + 7.3), hash31(i + 13.1)) - .5) * .5; float wide = max(size, length(fwidth(p)) * .9), r = length(f - o) / wide, k = (h - keep) / (1. - keep);
    float glint = .72 + .28 * sin(uTime * (.8 + k * 3.) + h * 90.); return mix(vec3(.62, .78, 1.), vec3(1., .82, .6), step(.7, hash31(i + 21.))) * exp(-r * r * 3.) * glint * (.35 + 1.5 * k * k) * min(1., size * size / (wide * wide) * 2.2); }
  vec3 heaven(vec3 d){ float c = cos(uTurn), s = sin(uTurn); vec3 way = d; d.xz = mat2(c, s, -s, c) * d.xz;
    float across = dot(d, normalize(vec3(.55, .5, -.67))), band = exp(-across * across * 9.), cloud = fbm2(d.xz * 2.6 + d.y * 1.9), dust = smoothstep(.42, .7, fbm2(d.zy * 3.7 + d.x * 2.3 + 8.));
    vec3 sky = mix(vec3(.006, .011, .035), vec3(.012, .03, .07), smoothstep(-.1, .9, d.y));
    sky += band * (.25 + cloud) * mix(vec3(.05, .085, .17), vec3(.17, .08, .16), smoothstep(.35, .7, fbm2(d.xy * 1.9 + 21.))) * (1. - .75 * dust);
    sky += pow(smoothstep(.5, .85, fbm2(d.xz * 1.7 - 14. + d.y)), 2.) * vec3(.015, .13, .13);
    sky += stars(d, 13., .8, .13) * 1.5 + stars(d, 27., .72, .16) * .8 + stars(d, 52., mix(.8, .5, band), .2) * .45;
    for (int k = 0; k < 4; k++) { // a star falls now and then, and many when the whole sky is awake
      float beat = uTime * (.13 + .021 * float(k)) + float(k) * .37, id = floor(beat), t = fract(beat); if (hash21(vec2(id, float(k))) > .12 + uShower) continue;
      float a = hash21(vec2(id, 5. + float(k))) * 6.283, b = .5 + .6 * hash21(vec2(id, 9.)); vec3 from = vec3(cos(a) * cos(b), sin(b), sin(a) * cos(b)), to = normalize(from + vec3(-sin(a), -.45, cos(a)) * .7);
      vec3 at = normalize(mix(from, to, t * 2.2)), line = normalize(to - from), off = way - at; float back = -dot(off, line), side = length(off + line * back);
      sky += vec3(.8, .92, 1.) * smoothstep(.007, .001, side) * smoothstep(.34, 0., back) * step(0., back) * smoothstep(.45, .38, t) * 1.6; }
    return sky; }`;
const FIGURES = [
  ['The Swallow', [[-60, -30], [-22, -6], [0, -34], [22, -6], [62, -26], [0, 18], [-16, 58], [16, 60]], [[0, 1], [1, 2], [2, 3], [3, 4], [1, 5], [3, 5], [5, 6], [5, 7]]],
  ['The Leafboat', [[-68, -8], [-44, 26], [0, 36], [44, 26], [66, -18], [58, -44], [40, -40], [0, 4]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [0, 7], [7, 4]]],
  ['The Mossback', [[-62, 30], [-50, -2], [-18, -26], [22, -24], [48, 2], [52, 34], [70, -4], [84, 12], [0, 32]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [4, 6], [6, 7], [1, 8], [8, 4]]],
  ['The Lantern', [[0, -62], [-26, -28], [26, -28], [-34, 14], [34, 14], [-16, 46], [16, 46]], [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 5], [4, 6], [5, 6]]],
  ['The Old Tree', [[0, 64], [2, 14], [-30, -10], [34, -14], [-56, -38], [-14, -48], [22, -56], [62, -34]], [[0, 1], [1, 2], [1, 3], [2, 4], [2, 5], [3, 6], [3, 7]]],
  ['The Singer', [[0, -58], [0, -30], [-30, -8], [-52, -34], [34, -12], [50, 18], [0, 16], [-24, 60], [22, 60]], [[0, 1], [1, 2], [2, 3], [1, 4], [4, 5], [1, 6], [6, 7], [6, 8]]],
  ['The Seven Stones', Array.from({ length: 7 }, (_, k) => [Math.cos(k / 7 * TAU) * 52, Math.sin(k / 7 * TAU) * 40]).concat([[0, 0]]), [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0]]],
];

function firmament(fine) {
  const group = new THREE.Group(), centre = vec(X, L + C, Z), cut = cutting([{ ...O, x: X, z: Z, foot: L }]), uniforms = { uTime: time, uTurn: turn, uShower: shower };
  const dome = new THREE.Mesh(new THREE.SphereGeometry(IN, fine ? 64 : 40, fine ? 40 : 26, 0, TAU, 0, 2.2).translate(X, L + C, Z), new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { ...uniforms, ...cut.uniforms },
    vertexShader: 'varying vec3 vAt; void main(){ vAt = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec3 vAt; ${cut.glsl} ${HEAVEN} void main(){ if (cutAway(vAt)) discard; vec3 d = normalize(vAt - vec3(${X.toFixed(1)}, ${(L + C).toFixed(2)}, ${Z.toFixed(1)})); gl_FragColor = vec4(heaven(d), 1.); }` }));
  // A floor as black and still as deep water: the stars go on below it.
  const floor = new THREE.Mesh(new THREE.CircleGeometry(FOOT + 0.12, 64).rotateX(-TAU / 4).translate(X, FLOOR, Z), new THREE.ShaderMaterial({ uniforms: { ...uniforms, uHer: her },
    vertexShader: 'varying vec3 vAt; void main(){ vAt = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec3 vAt; uniform vec4 uHer; ${HEAVEN}
      float line(float d, float w){ float f = fwidth(d); return smoothstep(w + f, w, abs(d)) * min(1., w / max(f, 1e-4) + .35); }
      void main(){ vec3 mid = vec3(${X.toFixed(1)}, ${(L + C).toFixed(2)}, ${Z.toFixed(1)}), at = vAt - mid, d = normalize(vAt - cameraPosition); float r = length(at.xz), a = atan(at.z, at.x), away = length(vAt.xz - uHer.xy);
        float wave = sin(away * 9. - uTime * 3.) * exp(-away * 1.3) * uHer.z; vec3 n = normalize(vec3((vAt.xz - uHer.xy) / max(away, .05) * wave * .05, 1.).xzy), back = reflect(d, n);
        float b = dot(at, back), t = -b + sqrt(max(b * b - dot(at, at) + ${(IN * IN).toFixed(2)}, 0.)); vec3 hit = normalize(at + back * t);
        float glance = pow(1. - clamp(-d.y, 0., 1.), 3.);
        vec3 c = vec3(.004, .006, .012) + heaven(hit) * mix(.5, .95, glance);
        float gold = 0.; for (int k = 0; k < 5; k++) gold = max(gold, line(r - (1.35 + .84 * float(k)), k == 4 ? .035 : .014));
        float ray = abs(fract(a / 6.28318 * 12.) - .5) / 12. * 6.28318 * r; gold = max(gold, line(ray - .5 / 12. * 6.28318 * r, .008) * step(1.35, r) * step(r, 4.71));
        float notch = abs(fract(a / 6.28318 * 96.) - .5) / 96. * 6.28318 * r; gold = max(gold, line(notch, .009) * step(4.71, r) * step(r, 4.86));
        float beam = 1.1 / (1. + r * r * .55); c = mix(c, vec3(.95, .6, .26) * (.05 + beam * .9 + glance * .3), gold * .85);
        c += vec3(.35, .7, 1.) * exp(-away * away * 2.2) * .05 * uHer.z + vec3(1., .72, .42) * beam * .035;
        gl_FragColor = vec4(c, 1.); }` }));
  // The pictures among the stars. Each draws itself when one looks at it.
  const lines = new Kit(3), which = [], dots = [], owner = [], hues = [], ways = [], lit = { value: new Float32Array(FIGURES.length) };
  FIGURES.forEach(([, points, joins], k) => {
    const a = k / FIGURES.length * TAU + 0.25, e = 0.36 + 0.26 * (k % 2) + 0.05 * (k % 3), out = vec(Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)), side = vec(-Math.sin(a), 0, Math.cos(a)), up = vec().crossVectors(out, side).negate().normalize(), size = 0.0062;
    const at = ([x, y], r = IN - 0.12) => out.clone().addScaledVector(side, x * size).addScaledVector(up, -y * size).normalize().multiplyScalar(r);
    ways.push(out.clone().multiplyScalar(IN));
    points.forEach((p, i) => { dots.push(...at(p).toArray()); owner.push(k); hues.push(1 + ((i * 7 + k) % 4) * 0.3); });
    for (const [i, j] of joins) {
      const p = at(points[i]), q = at(points[j]), way = q.clone().sub(p), long = way.length(); way.divideScalar(long);
      p.addScaledVector(way, 0.1); q.addScaledVector(way, -0.1);
      const s = vec().crossVectors(way, p).normalize().multiplyScalar(0.0085);
      lines.quad(p.clone().sub(s), p.clone().add(s), q.clone().add(s), q.clone().sub(s), [0, i / 9, 1, (i + 1) / 9], [1, 1, 1]);
      which.push(k, k, k, k);
    }
  });
  const g = lines.geometry(); g.setAttribute('owner', new THREE.Float32BufferAttribute(which, 1));
  const drawn = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { uLit: lit, uTime: time }, side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float owner; uniform float uLit[${FIGURES.length}]; varying vec2 vAt; varying float vLit; void main(){ vAt = uv; vLit = uLit[int(owner + .5)]; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: 'varying vec2 vAt; varying float vLit; uniform float uTime; void main(){ float k = smoothstep(vAt.y - .02, vAt.y + .1, vLit * 1.15); gl_FragColor = vec4(vec3(1., .82, .5) * k * (.75 + .1 * sin(uTime * 2. + vAt.y * 20.)) * smoothstep(0., .3, vLit), 1.); }' }));
  const p = new THREE.BufferGeometry();
  p.setAttribute('position', new THREE.Float32BufferAttribute(dots, 3)); p.setAttribute('owner', new THREE.Float32BufferAttribute(owner, 1)); p.setAttribute('big', new THREE.Float32BufferAttribute(hues, 1));
  const nodes = new THREE.Points(p, new THREE.ShaderMaterial({ uniforms: { uLit: lit, uTime: time, uMap: { value: glowTexture() }, uTall: { value: 900 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float owner, big; uniform float uLit[${FIGURES.length}], uTall, uTime; varying float vK; void main(){ float l = uLit[int(owner + .5)]; vK = .5 + l * 1.3 + .12 * sin(uTime * 1.7 + big * 30.); vec4 v = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * v; gl_PointSize = big * (.24 + .16 * l) * uTall / -v.z; }`,
    fragmentShader: 'uniform sampler2D uMap; varying float vK; void main(){ vec4 m = texture2D(uMap, gl_PointCoord); gl_FragColor = vec4(m.rgb * m.a * vK * vec3(1., .88, .66), 1.); }' }));
  nodes.onBeforeRender = (renderer, _, camera) => { nodes.material.uniforms.uTall.value = renderer.getDrawingBufferSize(size2).y * camera.projectionMatrix.elements[5] / 2; };
  const wheel = new THREE.Group();
  wheel.position.copy(centre);
  for (const m of [drawn, nodes]) { m.frustumCulled = false; wheel.add(m); }
  group.add(dome, floor, wheel);
  return { group, wheel, ways, lit };
}
const size2 = new THREE.Vector2();

/** A model of the giant and its moons, in brass, that turns by itself round a small sun. */
function orrery(tex, fine) {
  const group = new THREE.Group(), arms = [], y = 1.72, sides = fine ? 20 : 12, S = (r, w = 20) => new THREE.SphereGeometry(r, fine ? w : 12, fine ? 14 : 8), at = (x, h, z) => new THREE.Matrix4().makeTranslation(x, h, z);
  const own = seed => { const n = new Nook(seed, fine ? 1 : 0.6); n.shine(vec(0, y, 0), 1.15, WARM, false); return n; }, materials = nookMaterials(tex), shade = () => 0.12;
  const base = own(61);
  base.stone.lathe([[0.95, 0], [0.95, 0.1], [0.72, 0.16], [0.7, 0.24], [0.42, 0.34], [0.3, 0.42]], 28, [0.34, 0.36, 0.42]);
  base.brass.lathe([[0.3, 0.42], [0.31, 0.47], [0.16, 0.52], [0.1, 0.62], [0.085, 0.9], [0.13, 0.95], [0.13, 1], [0.07, 1.06], [0.05, 1.42], [0.09, 1.45], [0.04, 1.5]], 18, BRASS);
  base.glow.add(S(0.2, 24), at(0, y, 0), [1.5, 1.02, 0.5]);
  for (let k = 0; k < 4; k++) base.brass.pole(Array.from({ length: 13 }, (_, i) => { const a = k / 4 * TAU, u = i / 12 * Math.PI - TAU / 4; return vec(Math.cos(a) * Math.cos(u) * 0.3, y + Math.sin(u) * 0.3, Math.sin(a) * Math.cos(u) * 0.3); }), 0.011, 5, BRASS);
  for (const [r, tilt, way] of [[1.16, 0.34, 0.4], [1.3, -0.24, 2.1]]) { const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(tilt, way, 0, 'YXZ')).setPosition(0, y, 0); base.brass.add(new THREE.TorusGeometry(r, 0.018, 6, fine ? 72 : 40).rotateX(TAU / 4), m, BRASS); for (let k = 0; k < 24; k++) { const a = k / 24 * TAU; base.brass.add(new THREE.BoxGeometry(0.012, 0.05, 0.05), m.clone().multiply(at(Math.cos(a) * r, 0, Math.sin(a) * r)), BRASS); } }
  group.add(base.build(materials, shade));
  const BODIES = [[0.52, 0.075, [0.85, 0.55, 0.4], 0.62, 1.12], [0.8, 0.11, [0.3, 0.62, 0.7], 0.4, 1.2], [1.62, 0.3, [0.95, 0.66, 0.42], 0.2, 1.3], [2.15, 0.15, [0.42, 0.72, 0.4], 0.13, 1.24], [2.6, 0.12, [0.72, 0.74, 0.86], 0.09, 1.16]];
  BODIES.forEach(([r, size, c, pace, low], k) => {
    const n = own(70 + k);
    n.brass.lathe([[0.11, low], [0.11, low + 0.045]], sides, BRASS);
    n.brass.pole([vec(0.08, low + 0.02, 0), vec(r * 0.6, low + 0.02, 0), vec(r - 0.02, low + 0.04, 0), vec(r, low + 0.14, 0), vec(r, y - size, 0)], [0.017, 0.014, 0.013, 0.012, 0.01], 6, BRASS);
    n.brass.add(S(0.045), at(-0.34, low + 0.02, 0), BRASS); n.brass.pole([vec(-0.34, low + 0.02, 0), vec(-0.08, low + 0.02, 0)], 0.012, 5, BRASS);
    const from = n.stone.count; n.stone.add(S(size, 32), at(r, y, 0), c);
    for (let i = from; i < n.stone.count; i++) { const h = (n.stone.position[i * 3 + 1] - y) / size, a = n.stone.position[i * 3 + 2] / size, v = k === 2 ? 0.8 + 0.35 * Math.sin(h * 14 + Math.sin(a * 3) * 0.4) : 0.75 + 0.5 * noise(h * 4 + k * 7, a * 4 + n.stone.position[i * 3] * 9); for (let j = 0; j < 3; j++) n.stone.colour[i * 3 + j] *= v; }
    if (k === 2) { const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0.42, 0, 0.16)).setPosition(r, y, 0); for (const [a, b, q] of [[0.4, 0.5, 1.3], [0.52, 0.58, 0.8], [0.6, 0.7, 1.1]]) n.brass.add(new THREE.RingGeometry(a, b, fine ? 56 : 32).rotateX(-TAU / 4), m, [0.95 * q, 0.74 * q, 0.46 * q]); }
    if (k > 1) for (let j = 0; j < k - 1; j++) { const a = j * 2.3 + k, far = size + 0.2 + j * 0.1; n.stone.add(S(0.035), at(r + Math.cos(a) * far, y + 0.05 * j, Math.sin(a) * far), [0.8, 0.8, 0.78]); n.brass.pole([vec(r, y, 0), vec(r + Math.cos(a) * far, y + 0.05 * j, Math.sin(a) * far)], 0.004, 4, BRASS); }
    const arm = n.build(materials, shade); arm.userData.pace = pace; arm.userData.start = k * 2.2; arms.push(arm); group.add(arm);
  });
  group.position.set(X, FLOOR, Z);
  return { group, arms };
}

export function addMoon(scene, tex, quality) {
  const fine = quality.town === 1, rnd = random(515), cut = cutting([{ ...O, x: X, z: Z, foot: L }]);
  // -- the ball
  const pits = [];
  for (let tries = 0; pits.length < 34 && tries < 900; tries++) {
    const a = rnd() * TAU, y = mix(-0.25, 0.98, rnd()), k = Math.sqrt(1 - y * y), d = vec(Math.cos(a) * k, y, Math.sin(a) * k), size = 0.07 + rnd() ** 2.4 * 0.3;
    if (Math.acos(d.dot(vec(dx, -0.1, dz).normalize())) < size + 0.36 || Math.abs(Math.asin(y) - 0.2) < size * 0.5 + 0.1 || pits.some(p => Math.acos(clamp(p.d.dot(d), -1, 1)) < (p.size + size) * 0.85)) continue;
    pits.push({ d, size, deep: size * (0.5 + rnd() * 0.5) });
  }
  const shell = new THREE.SphereGeometry(1, fine ? 176 : 96, fine ? 112 : 60), P = shell.attributes.position, colour = new Float32Array(P.count * 3), d = vec();
  for (let i = 0; i < P.count; i++) {
    d.fromBufferAttribute(P, i).normalize();
    let h = (fbm(d.x * 3 + 9, d.z * 3 + d.y * 4, 3) - 0.5) * 0.16, tone = 1;
    for (const p of pits) { const t = Math.acos(clamp(p.d.dot(d), -1, 1)) / p.size; if (t < 1.5) { h -= p.deep * (t < 1 ? (1 - t * t) ** 0.8 : 0); h += p.deep * 0.3 * Math.exp(-(((t - 1) / 0.17) ** 2)); tone *= t < 1 ? 0.72 + 0.28 * t : 1 + 0.12 * smooth(1.5, 1, t); } }
    const calm = smooth(0.3, 0.42, Math.acos(clamp(d.x * dx * 0.985 + d.z * dz * 0.985 - d.y * 0.17, -1, 1)));
    d.multiplyScalar(R + Math.min(0.12, h) * calm);
    P.setXYZ(i, X + d.x, L + C + d.y, Z + d.z);
    colour.set(PALE.map(c => c * (1 + (tone - 1) * calm)), i * 3);
  }
  shell.setAttribute('color', new THREE.BufferAttribute(colour, 3));
  shell.setIndex([...shell.index.array].reduce((out, v, i, all) => { if (i % 3 === 0 && [0, 1, 2].some(k => P.getY(all[i + k]) > L - 0.8)) out.push(v, all[i + 1], all[i + 2]); return out; }, []));
  shell.computeVertexNormals();
  const ball = new THREE.Mesh(shell, moonstone(fine ? 'ball' : 'ball-low', { cut, signs: true })), plain = moonstone('plain');
  // -- the way in: a lining through the stone, a carved arch, the groove for the door, and what broke off in the fall
  const kit = new Kit(4), line = [[-O.half, -0.3], [-O.half, O.spring * 0.5], ...Array.from({ length: 17 }, (_, i) => { const a = Math.PI * (1 - i / 16); return [Math.cos(a) * O.half, O.spring + Math.sin(a) * (O.tall - O.spring)]; }), [O.half, O.spring * 0.5], [O.half, -0.3]];
  const far = (r, s, y) => Math.sqrt(r * r - s * s - (y - C) ** 2), n = line.length - 1;
  kit.sheet((u, v) => { const f = u * n, i = Math.min(n - 1, Math.floor(f)), k = f - i, s = mix(line[i][0], line[i + 1][0], k), y = mix(line[i][1], line[i + 1][1], k); return put(mix(far(IN, s, y) - 0.02, far(R, s, y) + 0.14, v), s, y); }, n, 3, PALE.map(c => c * 0.8));
  for (const [grow, r, on] of [[0.17, 0.17, 0.1], [0.4, 0.09, 0.02]]) kit.pole(line.map(([s, y]) => { const w = s + Math.sign(s) * grow * (y > O.spring ? Math.abs(s) / O.half : 1), h = y + (y > O.spring ? grow * (y - O.spring) / (O.tall - O.spring) : 0); return put(far(R, w, h) + on, w, h); }), r, 8, PALE);
  for (const [on, high] of [[6.93, 0.1], [7.5, 0.13]]) for (let s = -1.9; s < 4.6; s += 0.62) { const w = 0.6, a = put(on, s, high + rnd() * 0.02 - 0.09), b = put(on, s + w, high + rnd() * 0.02 - 0.09); kit.beam(a, b, 0.17, 0.3, PALE.map(c => c * (0.7 + rnd() * 0.25))); }
  for (let k = 0; k < 13; k++) {
    const a = O.a + 0.7 + k / 13 * (TAU - 1.4) + (rnd() - 0.5) * 0.3, far_ = R + 1 + rnd() * 4.6, size = 0.28 + rnd() ** 2 * 1.05, x = X + Math.cos(a) * far_, z = Z + Math.sin(a) * far_, g = new THREE.IcosahedronGeometry(size, fine ? 3 : 2), q = g.attributes.position;
    for (let i = 0; i < q.count; i++) { d.fromBufferAttribute(q, i); const s = 1 + (noise(d.x * 2.2 / size + k * 9, d.z * 2.2 / size + d.y * 2 / size) - 0.5) * 0.6; d.multiplyScalar(s); if (d.x > size * 0.45) d.x = size * 0.45; q.setXYZ(i, d.x, d.y * 0.8, d.z); }
    g.computeVertexNormals();
    kit.add(g, new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rnd(), rnd() * TAU, rnd() * 0.6)).setPosition(x, heightAt(x, z) + size * 0.16, z), PALE.map(c => c * (0.7 + rnd() * 0.35)));
    if (size > 0.45) addSolid(x, z, size * 0.75, -Infinity, heightAt(x, z) + size);
  }
  const rest = new THREE.Mesh(kit.geometry(), plain);
  // -- the door: a wheel of stone with a moon cut into it
  const wheel = new Kit(7), marks = new Kit(8), RIM = 1.62, up = new THREE.Matrix4().makeRotationX(TAU / 4);
  wheel.at.copy(up);
  wheel.lathe([[0.01, -0.17], [RIM - 0.05, -0.17], [RIM, -0.12], [RIM, 0.1], [RIM - 0.06, 0.16], [1.36, 0.17], [1.33, 0.13], [1.16, 0.13], [1.13, 0.18], [0.92, 0.18], [0.89, 0.13], [0.01, 0.13]], fine ? 64 : 40, PALE.map(c => c * 0.95));
  for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; marks.add(new THREE.CircleGeometry(k % 3 ? 0.035 : 0.06, 14), new THREE.Matrix4().makeTranslation(Math.cos(a) * 1.245, Math.sin(a) * 1.245, 0.136), [0.5, 0.86, 1.1]); }
  { const moon = new THREE.Shape(); moon.absarc(0, 0, 0.62, 0.62, TAU - 0.62, false); moon.absarc(0.3, 0, 0.42, TAU - 1.06, 1.06, true);
    marks.add(new THREE.ShapeGeometry(moon, 28), new THREE.Matrix4().makeTranslation(-0.08, 0, 0.136), [0.75, 0.95, 1.05]); marks.add(new THREE.RingGeometry(0.77, 0.8, 48), new THREE.Matrix4().makeTranslation(0, 0, 0.136), [0.4, 0.75, 1]);
    marks.add(new THREE.CircleGeometry(0.075, 18), new THREE.Matrix4().makeTranslation(0.36, 0, 0.136), [1.1, 0.95, 0.7]); }
  const light = new THREE.MeshBasicMaterial({ vertexColors: true }), door = new THREE.Group(), slab = new THREE.Mesh(wheel.geometry(), moonstone('door')), glow = new THREE.Mesh(marks.geometry(), light);
  door.add(slab, glow);
  door.rotation.order = 'YZX';
  door.rotation.y = Math.PI / 2 - O.a;
  for (const m of [ball, rest, slab]) { m.castShadow = m.receiveShadow = true; }
  scene.add(ball, rest, door);
  const stop = addBox(0, 0, RIM - 0.05, 0.24, O.a + Math.PI / 2, L - 1, L + 3);

  // -- within
  const inside = new THREE.Group(), sky = firmament(fine), model = orrery(tex, fine), nook = new Nook(29, fine ? 1 : 0.6);
  nook.shine(vec(X, FLOOR + 1.72, Z), 1.5, WARM, false);
  { // a low bench along the wall with cushions on it
    const from = 0.34, arc = TAU - 2 * from, steps = fine ? 60 : 36, spot = (u, r, y) => { const a = O.a + from + u * arc; return vec(X + Math.cos(a) * r, FLOOR + y, Z + Math.sin(a) * r); }, outer = FOOT + 0.02, section = [[outer, 0.5], [outer - 0.06, 0.46], [outer - 0.5, 0.45], [outer - 0.53, 0.42], [outer - 0.53, 0.36], [outer - 0.47, 0.32], [outer - 0.44, 0]];
    nook.stone.sheet((u, v) => { const f = v * (section.length - 1), i = Math.min(section.length - 2, Math.floor(f)), k = f - i; return spot(u, mix(section[i][0], section[i + 1][0], k), mix(section[i][1], section[i + 1][1], k)); }, steps, 12, [0.3, 0.32, 0.4]);
    for (const u of [0, 1]) { const p = section.map(([r, y]) => spot(u, r, y)), foot = spot(u, outer, 0); for (let i = 1; i < p.length; i++) { const c = u ? [foot, p[i], p[i - 1]] : [foot, p[i - 1], p[i]]; nook.stone.quad(c[0], c[1], c[2], c[2], [0, 0, 1, 1], [0.3, 0.32, 0.4]); } }
    const HUES = [[0.16, 0.2, 0.62], [0.5, 0.16, 0.42], [0.72, 0.42, 0.14], [0.1, 0.42, 0.46]];
    for (let k = 0; k < 11; k++) { const u = 0.06 + k / 11 * 0.9 + rnd() * 0.03, p = spot(u, FOOT - 0.26, 0.55), g = new THREE.SphereGeometry(0.24, 18, 12), q = g.attributes.position; for (let i = 0; i < q.count; i++) { d.fromBufferAttribute(q, i); const s = (Math.abs(d.x) ** 4 + Math.abs(d.z) ** 4) ** 0.25 / (Math.hypot(d.x, d.z) || 1); d.x /= Math.max(0.6, s) * 0.92; d.z /= Math.max(0.6, s) * 0.92; q.setXYZ(i, d.x, d.y * 0.42, d.z); } g.computeVertexNormals(); nook.cloth.add(g, new THREE.Matrix4().makeRotationY(-O.a - from - u * arc + rnd() * 0.4).setPosition(p), HUES[k % 4].map(v => v * 1.7), 0.5); }
  }
  inside.add(sky.group, model.group, nook.build(nookMaterials(tex), () => 0.1));
  scene.add(inside);
  inside.visible = false; // the river's mirrors need no picture of it
  addSolid(X, Z, 0.75, L - 1, L + 1.4);

  let open = 0, wanted = 0, told = '', spin = 0, woken = 0, quietly = 0;
  const seen = vec(), eyeing = vec();
  const place = () => { const s = 2.95 * open, k = clamp(open * 3); door.position.copy(put(7.2 + 0.02 * Math.sin(k * 9) * (1 - open), s, RIM - 0.12)); door.rotation.z = -s / RIM; stop.x = door.position.x; stop.z = door.position.z; O.shut = open < 0.75; };
  place();
  return {
    within: at => Math.hypot(at.x - X, at.z - Z) < IN && at.y < L + 7 && at.y > L - 1,
    show(eye) { const far_ = Math.hypot(eye.x - X, eye.z - Z); inside.visible = far_ < IN + 0.6 || (open > 0.02 && far_ < 60 && (eye.x - X) * dx + (eye.z - Z) * dz > 0); return far_ < IN; },
    update(dt, at, camera, dark, { say, grind, note } = {}) {
      const far_ = Math.hypot(at.x - X, at.z - Z), here = far_ < IN && at.y < L + 7, front = Math.hypot(at.x - put(8, 0, 0).x, at.z - put(8, 0, 0).z);
      if (far_ > 90 && awake.value < 0.01 && open === 0) return;
      awake.value += ((dark ? 1 : 0.035) - awake.value) * (1 - Math.exp(-0.7 * dt));
      light.color.setScalar(0.16 + 1.5 * awake.value);
      const want = here || front < 1.6 ? (dark || open > 0.5 ? 1 : 0) : dark && far_ < 26 ? 1 : 0; // it never shuts on anyone
      if (want !== wanted) { wanted = want; grind?.(); }
      if (open !== want) { open = want > open ? Math.min(1, open + dt / 3.4) : Math.max(0, open - dt / 3.4); place(); }
      if (front < 5 && !here) { const word = dark ? '' : 'A door of stone, shut tight. There is a moon on it.'; if (word && told !== word) { told = word; say?.(word); } }
      if (!inside.visible) return;
      spin += dt;
      turn.value = spin * 0.0075;
      sky.wheel.rotation.y = -turn.value;
      for (const arm of model.arms) arm.rotation.y = arm.userData.start + spin * arm.userData.pace;
      her.value.set(at.x, at.z, here ? 1 : 0, 0);
      const L7 = sky.lit.value;
      if (here && camera) { // the picture she looks at wakes up
        camera.getWorldDirection(eyeing);
        let best = -1, most = 0.93;
        sky.ways.forEach((w, k) => { seen.copy(w).applyAxisAngle(AXIS, -turn.value).add(sky.wheel.position).sub(camera.position).normalize(); const c = seen.dot(eyeing); if (c > most) { most = c; best = k; } });
        for (let k = 0; k < L7.length; k++) { const was = L7[k]; L7[k] = clamp(was + (k === best ? dt / 1.6 : woken ? 0 : -dt / 90)); if (was < 0.6 && L7[k] >= 0.6 && k === best) { note?.(k); if (!woken) say?.(FIGURES[k][0]); } }
        if (!woken && L7.every(v => v > 0.3)) { woken = 1; quietly = 26; say?.('Every picture in the sky is awake.'); note?.(7); }
      }
      if (quietly > 0) quietly -= dt;
      shower.value += ((quietly > 0 ? 0.85 : 0) - shower.value) * (1 - Math.exp(-0.8 * dt));
    },
    glowAt: vec(X, L + 2.1, Z),
  };
}
const AXIS = vec(0, 1, 0);
