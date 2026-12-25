// The insides of the old trees: hollow rooms, passages through the wood, and materials that carry their own
// lamplight. Light from every lamp is worked out once, corner by corner, and kept in the shapes.
import * as THREE from 'three';
import { mix, noise, random, smooth } from './world.js';
import { CLOSE_GLSL, NOISE_GLSL, byHour, dusk, patch, time, PEBBLES_GLSL } from './shading.js';
import { cutting, glowTexture } from './forest.js';
import { wares } from './ware.js';
import { Kit, vec } from './kit.js';
import { WOOL, WOOL_GLSL, rugMaterial } from './rugs.js';

const TAU = Math.PI * 2;
export const GOLD = [1, 0.62, 0.3], CYAN = [0.25, 0.95, 0.9], VIOLET = [0.62, 0.42, 1];

/** Lamplight baked into the corners, and a share of the light from outside. */
/** GLSL: the inside of a great tree, cut by hand. Rings about the middle of the tree, upright grain, a few cracks, and the hollows the adze left. */
const HEARTWOOD = /* glsl */`uniform vec2 uCore; uniform sampler2D tGrain, nGrain; float carved; vec3 grained = vec3(0.);
vec2 adzeAt(vec2 p){ p *= vec2(4.6, 2.7); vec2 i = floor(p), f = fract(p) - .5; float near = 9., tone = 0.; // the nearest stroke and its shade
  for (int a = -1; a < 2; a++) for (int b = -1; b < 2; b++) { vec2 o = vec2(float(a), float(b)), h = vec2(hash21(i + o), hash21(i + o + 31.7)), d = o - f + (h - .5) * .8; float l = dot(d * vec2(1., .72), d * vec2(1., .72)); if (l < near) { near = l; tone = h.x; } }
  return vec2(near, tone); }
vec3 heartwood(vec3 p, out float height){
  vec3 face = normalize(cross(dFdx(p), dFdy(p))), w = abs(face); w /= w.x + w.y + w.z;
  vec2 away = p.xz - uCore, way = away / max(length(away), 2.) * 3.4; float bent = fbm2(vec2(way.x + p.y * .075, way.y - p.y * .05)) * 3.4 + vnoise(vec2(p.y * .8, (away.x + away.y) * 2.6)) * .07; // tall flames, as where a saw goes along the rings
  float ring = (length(away) + bent) * 6., year = floor(ring), within = fract(ring), late = smoothstep(.25, .8, within) * (1. - smoothstep(.8, 1., within)) * (.35 + .65 * hash21(vec2(year, 3.))) * smoothstep(.7, .2, fwidth(ring));
  // Real old wood, seen from three sides at two sizes, gives it its fibres, its checks and its knots; the rings and the colour are the tree's own.
  float side = smoothstep(.4, .6, w.x / max(w.x + w.z, 1e-3)), flat_ = smoothstep(.55, .75, w.y); vec2 lean = vec2((bent - 1.7) * .035, 0.), at = mix(mix(p.xy, p.zy + vec2(3.7, 0.), step(.5, side)), p.xz, step(.5, flat_)) * vec2(.52, .27) + lean, wide = at.yx * vec2(-.37, .31) + at * vec2(.4, .36) + .3;
  vec2 dx = dFdx(p.xy) * .3 + dFdx(p.zy) * .3, dy = dFdy(p.xy) * .3 + dFdy(p.zy) * .3; vec3 mean = textureLod(tGrain, at, 9.).rgb, seen = textureGrad(tGrain, at, dx, dy).rgb / mean, far = textureGrad(tGrain, vec2(at.x * .31 + .2, at.y * .29), dx * .3, dy * .3).rgb / mean;
  vec3 tilt = textureGrad(nGrain, at, dx, dy).xyz * 2. - 1.; grained = flat_ > .5 ? vec3(tilt.x, 0., tilt.y) : side > .5 ? vec3(0., tilt.y, tilt.x) : vec3(tilt.xy, 0.);
  float close = nearness(14.), fibre = clamp(dot(seen, vec3(.33)) * .55 + dot(far, vec3(.33)) * .45, .12, 2.2);
  vec2 stroke = mix(adzeAt(p.xy), adzeAt(p.zy), step(w.z, w.x)); if (w.y > .55) stroke = adzeAt(p.xz);
  float c = mix(vnoise(vec2(p.x * 4.3, p.y * .38)), vnoise(vec2(p.z * 4.3 + 5., p.y * .38)), step(w.z, w.x)), thin = max(fwidth(c) * 2.4, .024), crack = (1. - smoothstep(0., thin, abs(c - .5))) * min(1., .03 / thin) * smoothstep(.52, .66, vnoise(vec2(p.y * .5 + 9., (p.x + p.z) * .7))) * (1. - w.y);
  float broad = fbm2(vec2((p.x - p.z) * .45, p.y * .28));
  height = stroke.x * .5;
  vec3 wood = mix(vec3(.215, .147, .092), vec3(.112, .062, .034), late * .72);
  wood = mix(wood, wood * vec3(1.18, 1.08, .92), smoothstep(.45, .7, broad)) * mix(.72, 1.12, smoothstep(.25, .6, broad));
  return wood * mix(vec3(1.), mix(vec3(1.), seen / max(dot(seen, vec3(.33)), .05), .6), close) * (.16 + .84 * pow(fibre, 1.25)) * (.95 + .1 * stroke.y) * (1. - .14 * smoothstep(.18, .5, stroke.x)) * (1. - .8 * crack);
}`;
/** GLSL: chance, soft grain and small round holes, in which no rows or columns show. */
export const SPECK_GLSL = /* glsl */`float speck(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); } // no rows or columns show in this one
float sandy(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(speck(i), speck(i + vec2(1, 0)), f.x), mix(speck(i + vec2(0, 1)), speck(i + 1.), f.x), f.y); }
float hollows(vec2 p){ vec2 i = floor(p), f = fract(p); float h = speck(i + 7.), r = .06 + .2 * fract(h * 57.); return step(.62, h) * smoothstep(r, r * .45, length((f - .3 - .4 * vec2(fract(h * 13.7), fract(h * 91.3))) * vec2(1., .7 + .6 * fract(h * 31.)))); }`;
/** GLSL: the same through solid space, for things that are carved round, where a flat picture would show its seams (needs SPECK_GLSL). */
export const SOLID_GLSL = /* glsl */`float speck(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float sandy(vec3 p){ vec3 i = floor(p), f = p - i; f = f * f * (3. - 2. * f); vec2 o = vec2(1., 0.);
  return mix(mix(mix(speck(i), speck(i + o.xyy), f.x), mix(speck(i + o.yxy), speck(i + o.xxy), f.x), f.y), mix(mix(speck(i + o.yyx), speck(i + o.xyx), f.x), mix(speck(i + o.yxx), speck(i + 1.), f.x), f.y), f.z); }
float grit3(vec3 p){ return (sandy(p.yzx * 1.1 + p.xyz * .5) + sandy(p.zxy * 1.7 - p.yzx * .6 + 31.)) * .5; }
float hollows(vec3 p){ vec3 i = floor(p), f = p - i; float h = speck(i + 7.); return step(.8, h) * smoothstep(.06 + .22 * fract(h * 57.), .03 + .09 * fract(h * 57.), length(f - .35 - .3 * vec3(fract(h * 13.7), fract(h * 91.3), fract(h * 31.)))); }`;
/** GLSL: stone as it comes out of the river: cloudy, gritty, pitted, with a little lichen. */
const RIVERSTONE = /* glsl */`float carved;
${SPECK_GLSL}
vec3 riverstone(vec3 colour, vec3 p){
  vec3 w = abs(normalize(cross(dFdx(p), dFdy(p)))); float most = max(w.x, max(w.y, w.z)); vec2 q = mat2(.8, .6, -.6, .8) * (w.x == most ? p.zy : w.y == most ? p.xz : p.xy); w = pow(w, vec3(3.)); w /= w.x + w.y + w.z;
  float close = nearness(16.) * smoothstep(.55, .72, most), broad = fbm2(vec2(p.x + p.y * .7, p.z - p.y * .6) * 1.9), knob = sandy(p.zy * 7.3) * w.x + sandy(p.xz * 7.3 + 5.) * w.y + sandy(p.xy * 7.3 + 11.) * w.z;
  float px = length(fwidth(q)), grit = .5 + ((sandy(q * 23.) - .5) * .62 + (sandy(q.yx * 61.) - .5) * .5 * smoothstep(.02, .006, px)) * close, pit = close * max(hollows(q * 11.), hollows(q.yx * 23. + 3.) * .7) * smoothstep(.018, .005, px);
  float moss = smoothstep(.56, .72, broad + knob * .14) * .55;
  carved = knob * .8 + grit * .2 - pit * .2;
  return mix(colour * (.62 + .76 * broad) * (.82 + .36 * grit) * (1. - .3 * pit) * (.86 + .28 * knob), colour * vec3(.78, 1.02, .56), moss);
}`;
const grain = { map: { value: null }, relief: { value: null } };
export function ownMaterial(material, key, cuts, core) {
  const wooden = key === 'heart' || key === 'rind';
  const cut = cuts && (cuts.glsl ? cuts : cutting(cuts));
  material.onBeforeCompile = shader => {
    shader.uniforms.uTime = time;
    shader.uniforms.uDusk = dusk;
    if (wooden) { shader.uniforms.tGrain = grain.map; shader.uniforms.nGrain = grain.relief; shader.uniforms.uCore = { value: new THREE.Vector2(core?.x || 0, core?.z || 0) }; }
    if (cut) Object.assign(shader.uniforms, cut.uniforms);
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 lit; varying vec4 vLit; varying vec3 vSpot;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLit = lit; vSpot = position;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec4 vLit; varying vec3 vSpot; uniform float uTime, uDusk;\n${cut ? cut.glsl : ''}${wooden ? NOISE_GLSL + CLOSE_GLSL + HEARTWOOD : key === 'stone' ? NOISE_GLSL + CLOSE_GLSL + RIVERSTONE : key === 'rug' ? WOOL_GLSL : key === 'brass' ? NOISE_GLSL + CLOSE_GLSL : ''}`)
      .replace('#include <map_fragment>', `${cut ? 'if (cutAway(vSpot)) discard;' : ''}\n${wooden ? 'diffuseColor.rgb = heartwood(vSpot, carved);' : key === 'rug' ? WOOL : '#include <map_fragment>'}${key === 'cloth' ? '\ndiffuseColor.rgb = vec3(dot(diffuseColor.rgb, vec3(.4,.4,.2))) * 1.5;' : ''}`)
      .replace('#include <color_fragment>', `#include <color_fragment>${key === 'stone' ? '\ndiffuseColor.rgb = riverstone(diffuseColor.rgb, vSpot);' : key === 'brass' ? `
{ float tarnish = vnoise(vSpot.xz * 5.3 + vSpot.y * 3.1) * .6 + vnoise(vSpot.zy * 17. + vSpot.x * 9.) * .4; // handled bright in places, brown in others
  diffuseColor.rgb *= mix(vec3(.5, .4, .34), vec3(1.05, 1., .95), smoothstep(.22, .62, tarnish)); }` : ''}`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        reflectedLight.indirectDiffuse *= vLit.a * mix(vec3(1.), vec3(.85, .8, .8), uDusk);
        reflectedLight.indirectSpecular *= vLit.a * ${key === 'brass' ? '1.6' : '.5'};
        reflectedLight.directDiffuse *= smoothstep(.3, .8, vLit.a); reflectedLight.directSpecular *= smoothstep(.3, .8, vLit.a);
        { vec3 lamp = vLit.rgb * (1. + .04 * sin(uTime * 6.1 + vSpot.x) * sin(uTime * 2.7 + vSpot.z)) * mix(1.05, 1.2, uDusk) * material.diffuseColor; float peak = max(lamp.r, max(lamp.g, lamp.b)), over = max(peak - .42, 0.);
          reflectedLight.directDiffuse += lamp * (peak - over + over / (1. + over * 1.7)) / max(peak, 1e-4); } // white things close to a lamp keep their shape
        ${key === 'brass' ? `{ vec3 back = reflect(-normalize(vViewPosition), normal); // brass shows bright and dark as it turns
          reflectedLight.directSpecular += min(vLit.rgb, 1.5) * material.specularColor * (.07 + .34 * smoothstep(-.1, .95, back.y) * (.45 + 1.1 * vnoise(back.xz * 3.4 + 2.)) + 1.5 * pow(max(dot(back, vec3(.45, .62, .64)), 0.), 14.) + .5 * pow(max(dot(back, vec3(-.7, .3, .64)), 0.), 20.)); }`
    : 'reflectedLight.directSpecular += vLit.rgb * material.specularColor * .12;'}`);
  };
  if (wooden || key === 'stone') { const before = material.onBeforeCompile; material.onBeforeCompile = shader => { before(shader); shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_maps>', `
    { vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), r1 = cross(py, normal), r2 = cross(normal, px); float det = dot(px, r1);
      normal = normalize(max(abs(det), 1e-9) * normal - sign(det) * (dFdx(carved) * r1 + dFdy(carved) * r2) * ${wooden ? '.055' : '.026'} * nearness(26.)); ${wooden ? 'normal = normalize(normal + (viewMatrix * vec4(grained, 0.)).xyz * .9 * nearness(30.));' : ''} }`); }; }
  if (key === 'brass') { const before = material.onBeforeCompile; material.onBeforeCompile = shader => { before(shader); shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_maps>', `
    { float close = nearness(9.); vec3 beat = vec3(vnoise(vSpot.zy * 34.), vnoise(vSpot.xz * 34. + 5.), vnoise(vSpot.xy * 34. + 9.)) - .5; normal = normalize(normal + (viewMatrix * vec4(beat, 0.)).xyz * .2 * close); }`); }; } // beaten by hand
  material.customProgramCacheKey = () => `own-${key}-${cuts ? cuts.length : 0}`;
  return material;
}

/** Materials for such a place; `cuts` are openings that the bark-like walls leave out. */
export function nookMaterials(tex, cuts, core) {
  grain.map.value = tex.timber; grain.relief.value = tex.timber_n;
  const S = o => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, ...o });
  return {
    heart: ownMaterial(S({ roughness: 0.78 }), 'heart', cuts, core),
    rind: ownMaterial(S({ roughness: 0.78 }), 'rind', null, core),
    timber: ownMaterial(S({ map: tex.timber, normalMap: tex.timber_n, roughness: 0.72 }), 'timber'),
    cloth: ownMaterial(S({ map: tex.cloth, normalMap: tex.cloth_n, roughness: 0.95 }), 'cloth'),
    stone: wares(ownMaterial(S({ roughness: 0.7 }), 'stone')),
    brass: ownMaterial(S({ roughness: 0.3, metalness: 0.8 }), 'brass'),
    glow: glowing(),
    gem: gemstone(),
    rug: rugMaterial(ownMaterial),
  };
}
let lamplike;
const glowing = () => lamplike ||= (() => {
  const m = inwardLight(new THREE.MeshBasicMaterial({ vertexColors: true }), 'glow');
  byHour(k => m.color.setScalar(1.5 + 0.6 * k)); return m; })();
/** Things that shine from within: fullest where one looks straight in, deeper in colour at the rim, with fibres and clouds inside; under a mushroom's cap the light comes out between its gills. */
export const inwardLight = (material, key, extra = '') => patch(material, `inward-${key}`, shader => {
  shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vIn, vOf; varying vec2 vAlong;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvIn = (modelMatrix * vec4(position, 1.)).xyz; vOf = mat3(modelMatrix) * normal; vAlong = uv;');
  shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vIn, vOf; varying vec2 vAlong; uniform float uTime;\n${NOISE_GLSL}`)
    .replace('#include <color_fragment>', `#include <color_fragment>
      { vec3 out_ = normalize(vOf), eye = cameraPosition - vIn; float far = length(eye), full = abs(dot(out_, eye / far)), close = smoothstep(26., 5., far), side = vIn.x * .8 + vIn.z * .6;
        float fibre = vnoise(vec2(side * 31., vIn.y * 3.1)) * .6 + vnoise(vec2(side * 73., vIn.y * 9.)) * .4, cloud = vnoise(vec2(side * 6.3 + 3., vIn.y * 2.2 - uTime * .12));
        vec3 tone = max(diffuseColor.rgb, vec3(0.)); float peak = max(tone.r, max(tone.g, tone.b)) + 1e-4;
        tone = mix(tone, peak * pow(tone / peak, vec3(1.55)), (1. - full) * .8); // the rim is seen through more of it
        tone *= mix(1., (.62 + .62 * fibre) * (.72 + .56 * cloud), close) * mix(.46, 1.16, pow(full, .8));
        if (vAlong.x > 50.) { // paper, folded over hoops, with a flame behind it
          float fold = abs(fract(vAlong.y * 4.5) - .5) * 2.; tone *= mix(1., .7 + .42 * smoothstep(0., .4, fold), smoothstep(12., 3., far)) * (.82 + .5 * exp(-(vAlong.y + .25) * (vAlong.y + .25) * 6.));
        } else if (out_.y < -.5) tone *= mix(1., .38 + .95 * pow(abs(sin(vAlong.x * 75.)), 1.6), close);
        ${extra}
        diffuseColor.rgb = tone; }`);
});

/**
 * Light in a six-sided crystal: it bends on its way in, bounces from face to face, takes on more colour the farther it goes, and leaves again towards the lamps, the walls or the sky.
 * Here the crystal stands upright at the origin, one unit thick to its corners and `tall` high; its point begins at .78 of that.
 */
const CRYSTAL_GLSL = /* glsl */`
vec3 crystalRoom(vec3 d, float s){ // what stands round it: lamps along the walls, daylight from above, darkness below
  float lamps = 1.5 * smoothstep(.6, .82, vnoise(d.xz * 3.3 + d.y * 2.1 + s)) * smoothstep(-.35, .05, d.y) * smoothstep(1., .45, d.y), walls = vnoise(d.xz * 1.7 + d.y * 3. + 5.);
  return mix(vec3(.012, .02, .024), vec3(.62, .72, .74), smoothstep(.15, 1., d.y)) + vec3(1., .6, .3) * (.07 * walls * smoothstep(-.6, .3, d.y) + .95 * lamps); }
void meet(float along, float gap, vec3 n, inout float t, inout vec3 at){ if (along > 1e-4 && gap / along < t) { t = gap / along; at = n; } }
vec3 crystalInside(vec3 p, vec3 d, float tall, float s, vec3 hue, float lit, mat3 out_, float close){
  vec3 sum = vec3(0.), left = vec3(1.), thirst = (1.08 - hue) * .62, own = pow(hue, vec3(2.)) * lit; float k = .866 * .2 / (.78 * tall), top = .866 / (.22 * tall);
  for (int b = 0; b < 4; b++) {
    float t = 1e3; vec3 n = vec3(0., -1., 0.); meet(-d.y, max(p.y, 0.), n, t, n);
    for (int i = 0; i < 3; i++) { float a = (float(i) + .5) * 1.0471976; vec2 m = vec2(cos(a), sin(a)); float q = dot(d.xz, m), o = dot(p.xz, m);
      meet(q - d.y * k, .6928 + k * p.y - o, vec3(m.x, -k, m.y), t, n); meet(-q - d.y * k, .6928 + k * p.y + o, vec3(-m.x, -k, -m.y), t, n);
      meet(q + d.y * top, 3.9364 - top * p.y - o, vec3(m.x, top, m.y), t, n); meet(-q + d.y * top, 3.9364 - top * p.y + o, vec3(-m.x, top, -m.y), t, n); }
    t = clamp(t, 0., 12.);
    if (b == 0) { // healed cracks that catch the light like oil on water, and milk that rises from its foot
      for (int j = 0; j < 2; j++) { float w = s * 3.7 + float(j) * 2.3; vec3 m = normalize(vec3(sin(w), .75 - .9 * float(j), cos(w))); float e = m.y * tall * (.36 + .3 * float(j)) + sin(w * 1.9) * .3, c = dot(m, d), u = (e - dot(m, p)) / (abs(c) < 1e-3 ? 1e-3 : c);
        if (u > 0. && u < t) { vec3 q = p + d * u; float veil = smoothstep(.5, .66, vnoise(q.xz * 1.9 + q.y * 1.3 + w)) * (.45 + .55 * vnoise(q.xz * 9. + q.y * 7.)); vec3 film = .5 + .5 * cos(6.283 * (vec3(0., .33, .67) + abs(c) * 1.6 + vnoise(q.xz * 1.3 + q.y) * 1.2));
          sum += exp(-u * thirst) * veil * mix(vec3(.6), film, .5) * (.09 + .42 * lit) * (.35 + .65 * abs(c)); } }
      for (int j = 0; j < 3; j++) { vec3 q = p + d * min(t, 2.2) * (.12 + .33 * float(j)); float low = smoothstep(tall * .55, 0., q.y), mist = smoothstep(.34, .8, vnoise(q.xz * 1.8 + vec2(q.y * 1.1, s)) * .6 + vnoise(q.xz * 5.3 - q.y * 3.1) * .25 + .3 * low), thread = smoothstep(.07, 0., abs(vnoise(q.xz * 2.7 + q.y * .8) - .5)) * close;
        sum += exp(-length(q - p) * thirst) * mix(hue, vec3(1.), .25) * lit * (mist * (.16 + .8 * low) + thread * .22) * .5; }
    }
    sum += left * own * min(t, 3.) * (.16 + .42 * smoothstep(tall * .8, 0., p.y + d.y * t * .5)) * .5; left *= exp(-t * thirst);
    if (n.y < -.5) { sum += left * own * 1.1; break; } // its foot, where it glows most
    n = normalize(n); vec3 away = refract(d, -n, 1.47); p += d * t;
    if (dot(away, away) > 0.) { float f = .04 + .96 * pow(1. - clamp(dot(away, n), 0., 1.), 5.); sum += left * (1. - f) * crystalRoom(out_ * away, s); left *= f; }
    d = reflect(d, n);
  }
  return sum + left * own * .5; }`;

/** Crystal and cut glass, with a light of its own that slowly breathes. A crystal carries, in place of its normals, where each point lies on it; `uv` is how slender it is and what sets it apart. */
let crystalline;
const gemstone = () => crystalline ||= (() => {
  const bright = { value: 1 }, m = patch(new THREE.MeshBasicMaterial({ vertexColors: true }), 'gem', shader => {
    shader.uniforms.uBright = bright;
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vGem; varying vec2 vFace; varying vec3 vGrown;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvGem = (modelMatrix * vec4(position, 1.)).xyz; vFace = uv; vGrown = normal;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vGem; varying vec2 vFace; varying vec3 vGrown; uniform float uBright, uTime;\n${NOISE_GLSL}\n${CRYSTAL_GLSL}`)
      .replace('#include <color_fragment>', `
        vec3 eye = normalize(cameraPosition - vGem), face = normalize(cross(dFdx(vGem), dFdy(vGem))); if (dot(face, eye) < 0.) face = -face;
        vec3 tone = vColor.rgb; float most = max(tone.r, max(tone.g, tone.b)), away = 1. - max(dot(face, eye), 0.), far = length(cameraPosition - vGem);
        vec3 hue = tone / max(most, 1e-3), into = refract(-eye, face, .68), cloud = vec3(0.), stepG = dFdx(vGem), stepL = dFdx(vGrown); float fine = length(fwidth(vGrown)), wideF = fwidth(vFace.x);
        float breath = .88 + .12 * sin(uTime * .9 + vGem.x + vGem.z * 1.3);
        if (vFace.x > 2.) {
          float tall = vFace.x, s = vFace.y, k = .866 * .2 / (.78 * tall), top = .866 / (.22 * tall), belt = .78 * tall, near_ = smoothstep(.09, .015, fine); vec3 p = vGrown; vec2 m = vec2(0.); float best = -1., which = 0.;
          for (int i = 0; i < 3; i++) { float a = (float(i) + .5) * 1.0471976; vec2 c = vec2(cos(a), sin(a)); float o = dot(p.xz, c); if (abs(o) > best) { best = abs(o); m = c * sign(o); which = float(i) + step(0., o) * 3.; } }
          bool tip = p.y > belt; vec3 n = normalize(vec3(m.x, tip ? top : -k, m.y)), T = normalize(stepG), t = normalize(stepL), B = cross(face, T), b = cross(n, t);
          mat3 grow = mat3(t, n, b), stand = mat3(T, face, B), out_ = stand * transpose(grow), in_ = grow * transpose(stand);
          vec2 across = vec2(-m.y, m.x); float r = tip ? (tall - p.y) / (.22 * tall) : .8 + .2 * p.y / belt, u = dot(p.xz, across), corner = r * .5 - abs(u), ring = abs(p.y - belt), edge = min(corner, ring);
          float chip = .55 + .9 * vnoise(vec2(p.y * 5. + which * 3., u * 5. + s)), chamfer = (1. - smoothstep(.009 * chip, .017 * chip + fine, edge)) * min(1., .024 / max(fine, 1e-4)) * smoothstep(tall, tall - .12, p.y);
          vec3 worn = n; // steps of its growth: fine level ridges on the sides, flat hillocks on the point
          if (tip) worn += (vec3(vnoise(p.xz * 6. + s), 0., vnoise(p.xz * 6. + s + 9.)) - vec3(.5, 0., .5)) * .05 * near_; else worn.y += ((vnoise(vec2(p.y * 6.1 + s * 9. + which * 7., u * .7)) - .5) * .1 + (vnoise(vec2(p.y * 21. + which * 3., u * 1.3 + s)) - .5) * .13 + (vnoise(vec2(p.y * 57. + which, u * 2.)) - .5) * .1) * near_;
          worn += chamfer * (corner < ring ? vec3(across.x, 0., across.y) * sign(u) * .55 : vec3(0., tip ? -.35 : .45, 0.)); worn = normalize(worn);
          vec3 look = in_ * -eye; if (dot(look, worn) > -.05) worn = normalize(worn - look * (dot(look, worn) + .05)); vec3 d = refract(look, worn, .68); if (dot(d, n) > -.03) d = normalize(d - n * (dot(d, n) + .03));
          float f = .04 + .96 * pow(1. - clamp(-dot(look, worn), 0., 1.), 5.);
          vec3 sum = crystalInside(p, d, tall, s, hue, most, out_, near_) * (1. - f) + crystalRoom(out_ * reflect(look, worn), s) * f + mix(hue, vec3(1.), .4) * chamfer * (.02 + .5 * most * smoothstep(.35, .8, vnoise(vec2(p.y * 2.3 + which * 5., u * 2. - s))));
          diffuseColor.rgb = sum * breath * uBright;
        } else {
        for (int i = 0; i < 3; i++) { // veins at three depths
          vec3 q = vGem + into * (.06 + .16 * float(i)); float a = vnoise(vec2(q.x * 5. + q.z * 3.7, q.y * 2.6 + float(i) * 7.)), b = vnoise(vec2(q.z * 6.3 - q.x * 4., q.y * 3.4 + 11. * float(i)));
          cloud += (smoothstep(.12, 0., abs(a - b)) * .55 + smoothstep(.55, .95, a) * .5) / (1. + float(i) * .7); }
        float planes = 0.; // flaws and far faces seen through the near one: sharp on one side, fading on the other
        for (int i = 0; i < 3; i++) { float t = float(i); vec3 m = normalize(vec3(sin(t * 2.1 + .4), .45 - .4 * t, cos(t * 2.1 + .4))); float s = fract(dot(vGem, m) * (1.5 + t * .8) + dot(into, m) * 1.9 + t * .37); planes += smoothstep(0., .02, s) * (1. - s) * (1. - s); }
        planes *= smoothstep(40., 10., far);
        vec3 mirrored = reflect(-eye, face); float room = smoothstep(.35, .75, vnoise(mirrored.xz * 3.1 + mirrored.y * 2.)) * (.35 + .65 * smoothstep(-.2, .6, mirrored.y));
        float side = min(vFace.x, 1. - vFace.x), line = smoothstep(.0, 1., 1. - side / max(wideF * 1.6, .035)) * smoothstep(26., 6., far);
        vec3 back = reflect(-eye, face); float sheen = pow(max(back.y, 0.), 6.) * .5 + pow(max(dot(back, normalize(vec3(.6, .5, .6))), 0.), 24.) * .9;
        float along = vFace.y, near_ = smoothstep(16., 4., far), grown = vnoise(vec2(along * 46. + dot(floor(face * 7.), vec3(3., 7., 13.)), side * 1.3)) * .6 + vnoise(vec2(along * 131., side * 2. + 9.)) * .4; // fine ridges across the faces, as it grew
        float milky = smoothstep(.95, .1, along) * smoothstep(.3, .75, vnoise(vec2(vGem.x * 2.3 + vGem.z * 1.7, vGem.y * 1.4)) + .28 * (1. - along)); // cloudy at the foot, clear towards the point
        vec3 body = pow(hue, vec3(2.6));
        diffuseColor.rgb = (body * (.03 + most * .2) * (.35 + 1.5 * planes) + mix(hue, hue.gbr, .35) * planes * planes * planes * .1 + vec3(1., .82, .6) * room * (.03 + .5 * pow(away, 2.5)) * .55 * mix(1., .5 + grown, near_)
          + pow(hue, vec3(1.5)) * (cloud * (.04 + most * .2) + milky * (.03 + .13 * most)) + mix(hue, vec3(1.), .5) * (line * (.14 + .34 * grown) + pow(away, 3.) * .26 + sheen * (.2 + .5 * grown * near_))) * breath * uBright; }`);
  });
  byHour(k => { bright.value = 1.1 + 0.35 * k; });
  return m;
})();

/** Still water with light in it: nets of brightness that wander over a dark deep. */
export const dreamWater = (r, hue = [1, 1, 1]) => new THREE.Mesh(new THREE.CircleGeometry(r, 48).rotateX(-TAU / 4), new THREE.ShaderMaterial({ uniforms: { uTime: time, uDusk: dusk, uHue: { value: new THREE.Vector3(...hue) } }, vertexShader: 'varying vec3 vAt; void main(){ vAt = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `varying vec3 vAt; uniform float uTime, uDusk; uniform vec3 uHue; ${NOISE_GLSL}
        void main(){ vec2 p = vAt.xz * ${(4.1 / r).toFixed(3)}; float r = length(p); vec2 q = p * 1.5 + vec2(vnoise(p * 1.3 + uTime * .22), vnoise(p * 1.3 - uTime * .19 + 7.)) * 1.4;
          float net = pow(1. - abs(vnoise(q + uTime * .1) - .5) * 2., 3.) * .5 + .3 * pow(1. - abs(vnoise(q * 2.1 - uTime * .13) - .5) * 2., 5.), ring = .5 + .5 * sin(r * 9. - uTime * 1.6);
          vec3 c = mix(vec3(.03, .42, .46), vec3(.004, .06, .1), smoothstep(.4, 4., r)); c += vec3(.35, 1., .95) * net * (.1 + .5 * smoothstep(4., .6, r)) + vec3(.5, .9, 1.) * ring * .05 * smoothstep(3., .5, r); c *= uHue;
          c = mix(c, vec3(1., .78, .5), .16 * smoothstep(.55, .8, vnoise(p * vec2(3., 1.1) + uTime * .3))); gl_FragColor = vec4(c, 1.); }` }));

/** A clear spring: pebbles on its bed, nets of light that wander over them, and what it mirrors. */
export const springWater = (r, hue = [1, 1, 1]) => new THREE.Mesh(new THREE.CircleGeometry(r, 48).rotateX(-TAU / 4), new THREE.ShaderMaterial({
  uniforms: { uTime: time, uDusk: dusk, uHue: { value: new THREE.Vector3(...hue) } },
  vertexShader: 'varying vec3 vAt, vTo; void main(){ vAt = position; vec4 w = modelMatrix * vec4(position, 1.); vTo = cameraPosition - w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
  fragmentShader: `varying vec3 vAt, vTo; uniform float uTime, uDusk; uniform vec3 uHue; ${NOISE_GLSL}
    ${PEBBLES_GLSL}
    float swell(vec2 p){ return vnoise(p * 1.7 + uTime * vec2(.21, .13)) * .6 + vnoise(p * 4.1 - uTime * vec2(.17, .29)) * .28 + vnoise(p * 9.3 + uTime * vec2(.4, -.3)) * .12; }
    void main(){ vec2 p = vAt.xz; float out_ = length(p) / ${r.toFixed(2)}, e = .05, h = swell(p), rings = .012 * sin(out_ * ${(r * 7).toFixed(1)} - uTime * 1.7) * smoothstep(1., .2, out_);
      vec3 n = normalize(vec3((h - swell(p + vec2(e, 0.))) * 1.5, 1., (h - swell(p + vec2(0., e))) * 1.5) + vec3(p.x, 0., p.y) * rings), v = normalize(vec3(vTo.x, abs(vTo.y), vTo.z));
      float deep = smoothstep(1.02, .25, out_); vec2 down = p - v.xz / max(v.y, .3) * deep * .55 + n.xz * (.12 + .5 * deep); // light bends on its way to the bed
      vec3 big = pebbles(down * 3.1), small = pebbles(down * 8.3 + 5.); float grit = vnoise(down * 37.), pick = step(.45, big.y);
      vec3 bed = mix(mix(vec3(.075, .085, .07), vec3(.21, .19, .145), small.y) * (.1 + .9 * small.x), mix(vec3(.11, .12, .11), vec3(.27, .25, .2), fract(big.y * 7.)) * (.08 + .92 * big.x), pick * step(.12, big.x)) * (.72 + .56 * grit);
      vec2 q = down * 1.9 + vec2(vnoise(down * 1.6 + uTime * .24), vnoise(down * 1.6 - uTime * .2 + 7.)) * 1.3;
      float net = pow(1. - abs(vnoise(q + uTime * .1) - .5) * 2., 9.) * .7 + pow(1. - abs(vnoise(q * 1.9 - uTime * .13) - .5) * 2., 11.) * .5;
      vec3 dims = exp(-deep * vec3(3.1, .85, .8)), c = bed * dims * (1. + 1.7 * net) * .62 + vec3(.003, .026, .027) * (1. - dims.r) + vec3(.003, .055, .058) * pow(deep, 2.5) * (.6 + .4 * h);
      float f = .02 + .98 * pow(1. - max(dot(n, v), 0.), 5.); vec3 back = reflect(-v, n); back.y = abs(back.y);
      c = mix(c, mix(vec3(.1, .09, .065), vec3(.05, .075, .075), back.y) * (.6 + .8 * vnoise(back.xz * 3. + p)), f);
      c += vec3(1., .74, .42) * (pow(max(dot(back, normalize(vec3(.5, .8, .3))), 0.), 1500.) + pow(max(dot(back, normalize(vec3(-.6, .7, -.4))), 0.), 1900.) + .35 * pow(max(dot(back, normalize(vec3(-.1, .5, .85))), 0.), 900.)) * .8;
      gl_FragColor = vec4(c * uHue, 1.); }` }));

const halos = [];
/** Soft light round every lamp of these places, all in one draw. */
export function addHalos(scene) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(halos.flatMap(h => h[0].toArray()), 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(halos.flatMap(h => h[1]), 3));
  g.setAttribute('wide', new THREE.Float32BufferAttribute(halos.map(h => h[2]), 1));
  const m = new THREE.PointsMaterial({ map: glowTexture(), vertexColors: true, size: 2.3, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  m.onBeforeCompile = shader => { // drawn a little nearer than they are, or whatever stands behind the lamp cuts them off in a straight line
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nattribute float wide;').replace('#include <logdepthbuf_vertex>', `gl_PointSize *= wide;
      { vec4 nearer = projectionMatrix * vec4(mvPosition.xyz * max(.5, 1. - .4 * wide / max(length(mvPosition.xyz), .01)), 1.); gl_Position.z = nearer.z / nearer.w * gl_Position.w; }
      #include <logdepthbuf_vertex>`);
  };
  m.customProgramCacheKey = () => 'halo';
  byHour(k => { m.color.setScalar(0.34 + 0.16 * k); });
  const all = new THREE.Points(g, m);
  all.userData.stay = true;
  scene.add(all);
}

/** The paper of a lantern: round, brightest round its middle, with a hoop under the skin at every fold. */
const paperRadius = (size, i, rows) => { const h = i / rows * 2 - 1; return size * (0.42 + 0.6 * Math.sqrt(Math.max(0, 1 - Math.abs(h) ** 2.3))) * (i % 2 ? 1.012 : 0.985); };
export function paper(kit, size, sides, rows, [r, g, b]) {
  const from = kit.count; kit.lathe(Array.from({ length: rows + 1 }, (_, i) => [paperRadius(size, i, rows), (i / rows * 2 - 1) * size * 1.2]), sides, [1, 1, 1]);
  for (let i = from; i < kit.count; i++) {
    const row = Math.floor((i - from) / (sides + 1)), h = Math.abs(row / rows * 2 - 1), k = (row % 2 ? 1.04 : 0.86) * (1 - 0.34 * h * h), deep = 0.5 * h * h; kit.colour.set([r * k, g * k * (1 - deep * 0.55), b * k * (1 - deep)], i * 3);
    kit.uv.set([100 + (i - from) % (sides + 1) / sides, row / rows * 2 - 1], i * 2); // tells the shader that this is paper
  }
}
/** The bent staves outside it. They run where the paper has its corners, so that neither cuts through the other. */
export function staves(kit, size, sides, rows, count, thick, colour, at = [0, 0, 0]) {
  for (let k = 0; k < count; k++) { const a = Math.floor(k * sides / count) / sides * TAU; kit.pole(Array.from({ length: rows + 1 }, (_, i) => { const r = paperRadius(size, i, rows) + thick * 0.6; return new THREE.Vector3(at[0] + Math.sin(a) * r, at[1] + (i / rows * 2 - 1) * size * 1.2, at[2] + Math.cos(a) * r); }), thick, 4, colour); }
}
const KINDS = ['heart', 'rind', 'timber', 'cloth', 'stone', 'brass', 'glow', 'books', 'art', 'gem', 'rug'];
export class Nook {
  constructor(seed, fine = 1) {
    this.rnd = random(seed);
    this.fine = fine;
    this.lamps = [];
    this.sets = {};
    for (const k of KINDS) this[k] = new Kit(seed);
  }
  place(m) { for (const k of KINDS) this[k].at.copy(m); }
  tone(c, spread = 0.18) { const k = 1 - spread / 2 + this.rnd() * spread; return [c[0] * k, c[1] * k, c[2] * k]; }
  /** Something that shines, at a spot in the place's own measure. */
  shine(at, power = 1, colour = GOLD, halo = true) {
    const p = this.timber.world(at);
    this.lamps.push([p, power, colour]);
    if (halo) halos.push([p, colour, halo === true ? 1 : halo]);
    return p;
  }
  /** A paper lantern hanging from `at`. */
  lantern(at, size = 0.2, drop = 0.5, power = 1, colour = GOLD) {
    const y = at.y - drop - size * 1.4, spot = new THREE.Matrix4().makeTranslation(at.x, y, at.z), was = this.glow.at.clone();
    this.timber.pole([at, vec(at.x, y + size * 1.35, at.z)], 0.011, 4, [0.6, 0.45, 0.3]);
    for (const k of ['glow', 'timber']) this[k].at.multiply(spot);
    const [sides, rows] = this.fine < 1 ? [10, 6] : [16, 12];
    paper(this.glow, size, sides, rows, [colour[0], colour[1] * 0.92, colour[2] * 0.85]);
    for (const h of [-1.2, 1.2]) this.timber.lathe([[0.3 * size, h * size - 0.02], [0.47 * size, h * size - 0.02], [0.47 * size, h * size + 0.03], [0.1 * size, h * size + 0.05]], 10, [0.5, 0.36, 0.26]);
    staves(this.timber, size, sides, rows, 5, 0.008, [0.55, 0.4, 0.28]);
    for (const k of ['glow', 'timber']) this[k].at.copy(was);
    return this.shine(vec(at.x, y, at.z), power, colour);
  }
  /** The lamplight at one spot, for things too small to need more. */
  lightAt(x, y, z) {
    const sum = [0, 0, 0];
    for (const [p, power, c] of this.lamps) { const d2 = (p.x - x) ** 2 + (p.y - y) ** 2 + (p.z - z) ** 2; if (d2 > 196) continue; const edge = 1 - d2 / 196, k = power * edge * edge * 0.6 * 3.4 / (d2 + 1.1); for (let i = 0; i < 3; i++) sum[i] += k * c[i]; }
    const most = Math.max(...sum, 1e-6), soft = most / (1 + most * 0.42) / most;
    return sum.map(v => v * soft);
  }
  /** One geometry with the lamplight worked in. shade(p, n): how much light from outside reaches a spot. */
  bake(kit, shade) {
    const g = kit.geometry(), P = g.attributes.position.array, N = g.attributes.normal.array, n = P.length / 3, lit = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2], nx = N[i * 3], ny = N[i * 3 + 1], nz = N[i * 3 + 2];
      let r = 0, gr = 0, b = 0;
      for (const [p, power, c] of this.lamps) {
        const dx = p.x - x, dy = p.y - y, dz = p.z - z, d2 = dx * dx + dy * dy + dz * dz;
        if (d2 > 196) continue;
        const d = Math.sqrt(d2), facing = Math.abs((dx * nx + dy * ny + dz * nz) / (d + 0.05)), edge = 1 - d2 / 196, k = power * edge * edge * (facing * 0.75 + 0.25) * 3.4 / (d2 + 1.1);
        r += k * c[0]; gr += k * c[1]; b += k * c[2];
      }
      const most = Math.max(r, gr, b, 1e-6), soft = most / (1 + most * 0.42) / most;
      lit.set([r * soft, gr * soft, b * soft, shade(x, y, z, ny)], i * 4);
    }
    g.setAttribute('lit', new THREE.BufferAttribute(lit, 4));
    return g;
  }
  /** Everything as meshes in a group. */
  build(materials, shade, group = new THREE.Group()) {
    for (const [k, material] of Object.entries(materials)) {
      if (!this[k]?.count) continue;
      const mesh = new THREE.Mesh(k === 'glow' || k === 'gem' ? this[k].geometry() : this.bake(this[k], shade), material);
      mesh.receiveShadow = false;
      mesh.matrixAutoUpdate = false;
      group.add(mesh);
    }
    return group;
  }
}

/** The outline of an opening from its left foot over the crown to the right: [across, up]. */
export function arch(o, n = 14, grow = 0) {
  const out = [], half = o.half + grow, over = o.tall - o.spring + grow;
  if (o.pane) out.push([-half * 0.02, 0]);
  out.push([-half, -0.35]);
  for (const k of [0.33, 0.7]) out.push([-half, o.spring * k]);
  for (let i = 0; i <= n; i++) { const a = Math.PI * (1 - i / n); out.push([Math.cos(a) * half, o.spring + Math.sin(a) * over]); }
  for (const k of [0.7, 0.33]) out.push([half, o.spring * k]);
  out.push([half, -0.35]);
  return o.pane ? out.slice(1).map(([s, h]) => [s, Math.max(0, h)]) : out;
}

/** Where a tree has closed round a wound: wood swollen into thick strands that run round the opening and spread like toes at the foot. */
function healed(bark, o, outer, put, lip, fine) {
  const line = arch(o, 60, lip * 0.35), step = fine ? 0.2 : 0.36, path = [], far = [], seed = o.a * 5, TIGHT = 2.6;
  let left = 0;
  for (let i = 1; i < line.length; i++) { // the same distance from one to the next all the way
    const [s0, h0] = line[i - 1], [s1, h1] = line[i], d = Math.hypot(s1 - s0, h1 - h0);
    for (; left <= d; left += step) path.push([mix(s0, s1, left / d), mix(h0, h1, left / d)]);
    left -= d;
  }
  path.push(line[line.length - 1]);
  const n = path.length - 1, near = Math.round(0.8 / step);
  for (const [s, h] of path) far.push(outer(s, h, 0.02));
  const calm = far.map((_, i) => { let sum = 0, all = 0; for (let k = -near; k <= near; k++) { const w = Math.exp(-((k / near) ** 2) * 2); sum += w * far[Math.min(n, Math.max(0, i + k))]; all += w; } return sum / all; });
  const mids = path.map(([s, h], i) => put(calm[i], s + Math.sign(s) * lip * 0.55 * Math.exp(-Math.max(0, h + 0.2) / 0.5), h)), out = put(1, 0, 0).sub(put(0, 0, 0)).setY(0).normalize();
  const girth = path.map(([, h], i) => lip * (0.78 + 0.42 * noise(i * step * 0.55 + seed, 3) + 0.62 * Math.exp(-Math.max(0, h + 0.1) / 0.55)));
  const spot = f => { const i = Math.min(n - 1, Math.floor(f)); return [i, f - i]; }, ax = vec(), sx = vec(), sy = vec();
  bark.shift += 0.317;
  bark.sheet((u, v) => {
    const f = v * n, [i, k] = spot(f), run = f * step, r = mix(girth[i], girth[i + 1], k), at = mids[i].clone().lerp(mids[i + 1], k);
    ax.subVectors(mids[Math.min(n, i + 2)], mids[Math.max(0, i - 1)]).normalize();
    sx.copy(out).addScaledVector(ax, -out.dot(ax)).normalize(); sy.crossVectors(ax, sx);
    const a = Math.PI - u * TAU, twist = a + run * 0.22 + noise(run * 0.35, seed) * 1.6; // the join lies at the back, in the wood
    const strands = 0.13 * Math.abs(Math.sin(twist * TIGHT)) ** 0.7 + 0.07 * Math.sin(twist * 5 + run * 0.7) + 0.16 * (noise(Math.cos(a) * 1.4 + seed, Math.sin(a) * 1.4 + run * 0.9) - 0.5) - 0.06;
    return at.addScaledVector(sx, Math.cos(a) * r * (1 + strands)).addScaledVector(sy, Math.sin(a) * r * (1 + strands));
  }, fine ? 26 : 14, n, [1, 1, 1], { tile: 3.1, uv: [Math.max(0.4, lip * 0.95 * TAU / 3.1), n * step / 3.1] });
}

/** A way through the wood from the room at `from` metres out to the bark, with a swollen lip where the tree has healed. */
export function passage(nook, t, o, from, { warm = [1.15, 0.86, 0.62], rough = 1, lip = 0.3, bark, sill = false } = {}) {
  const dx = Math.cos(o.a), dz = Math.sin(o.a), foot = t.level + o.up, line = arch(o), put = (on, s, h) => vec(t.x + dx * on - dz * s, foot + h, t.z + dz * on + dx * s);
  const outer = (s, h, more = 0) => { let on = t.skin(o.a, foot + h); for (let i = 0; i < 4; i++) { const p = put(on, s, h); on = Math.sqrt(Math.max(1, t.skin(Math.atan2(p.z - t.z, p.x - t.x), p.y) ** 2 - s * s)); } return on + more; };
  const outs = line.map(([s, h]) => outer(s, h, 0.06)), ins = line.map(([s]) => Math.sqrt(from * from - s * s)), long = Math.max(...outs) - from, rows = Math.max(3, Math.round(long / 0.8)), n = line.length - 1;
  nook.heart.shift += 0.4;
  const base = nook.rind.count;
  nook.rind.sheet((u, v) => {
    const f = u * n, i = Math.min(n - 1, Math.floor(f)), k = f - i, s = mix(line[i][0], line[i + 1][0], k), h = mix(line[i][1], line[i + 1][1], k), on = mix(mix(ins[i], ins[i + 1], k), mix(outs[i], outs[i + 1], k), v);
    const swell = rough * Math.sin(v * Math.PI) ** 0.5 * (0.1 + 0.42 * noise(on * 0.8 + o.a * 9, (u * 7 + 3))) * (h > 0.2 ? 1 : 0), l = Math.hypot(s, h - o.spring * 0.6) || 1;
    return put(on, s * (1 + swell * 0.55 / l), h + swell * (h > o.spring ? 0.5 : 0) * 0.6);
  }, n * 2, rows, warm, { tile: 3.1 });
  if (sill) nook.timber.quad(put(from - 0.1, -o.half, 0), put(from - 0.1, o.half, 0), put(outer(0, 0, -0.1), o.half, 0), put(outer(0, 0, -0.1), -o.half, 0), [0, 0, o.half * 2, long], [1.1, 0.88, 0.66]);
  // The lips: outside thick and uneven, inside a rounded edge.
  if (bark && o.pane) {
    const wide = arch(o, 18, lip * 0.35), far = wide.map(([s, h]) => outer(s, h, 0.02)), pts = wide.map(([s, h], i) => put((2 * far[i] + far[Math.max(0, i - 1)] + far[Math.min(far.length - 1, i + 1)]) / 4, s, h));
    bark.pole(pts, wide.map((_, i) => lip * (0.8 + 0.5 * noise(i * 0.7 + o.a * 5, 3))), 7, [1, 1, 1], { closed: true, grain: 0.32 });
  } else if (bark) healed(bark, o, outer, put, lip, nook.fine >= 1);
  const inside = arch(o, 14, 0.04).map(([s, h]) => put(Math.sqrt(from * from - s * s) - 0.02, s, h));
  nook.rind.pole(inside, o.pane ? 0.1 : 0.17, 6, warm.map(c => c * 1.15), { grain: 0.32 });
  return { put, outer, long, base };
}

/** The room itself: a wall that rises to a dome, never nearer the middle than `r`. */
/** How far from the middle the wall of a hollow is, at an angle and a height. */
export const wallOf = (t, r, low, dome, rough = 0.09, straight = 0.62) => (a, up) => { const k = (up - low) / (dome - low);
  return r * (k < straight ? 1 : Math.sqrt(Math.max(0, 1 - ((k - straight) / (1 - straight)) ** 2))) * (1.02 + rough * noise(Math.cos(a) * 3 + t.seed, Math.sin(a) * 3 + up * 0.32) + rough * 0.7 * noise(Math.cos(a) * 8, Math.sin(a) * 8 + up * 0.15)); };
export function hollow(nook, t, r, low, dome, { warm = [1.05, 0.78, 0.56], sides = 40, rows = 14, rough = 0.09, straight = 0.62 } = {}) {
  const wall = wallOf(t, r, low, dome, rough, straight);
  nook.heart.sheet((u, v) => {
    const a = -u * TAU, h = v * 1.0, up = low + (dome - low) * (h < 0.75 ? h / 0.75 * 0.86 : 0.86 + 0.14 * Math.sin((h - 0.75) / 0.25 * Math.PI / 2)), q = wall(a, up);
    return vec(t.x + Math.cos(a) * q, up, t.z + Math.sin(a) * q);
  }, sides, rows, warm, { uv: [Math.round(r * TAU / 3.4) * 3.4 / 3.4, (dome - low) / 3.4], tile: 1 });
}
