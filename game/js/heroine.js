// Tamsin Vale. She walks and runs as a recorded person did (gait.js), with her feet planted by
// motion.js; standing, jumping, looking and gestures are worked out here.
import * as THREE from 'three';
import { drape, trueColour } from './cloth.js';
import { GAITS } from './gait.js';
import { clothe } from './outfit.js';
import { along, createLegs, turnBy } from './motion.js';
import { NOISE_GLSL, SUN, patch, time, wind } from './shading.js';
import { slack } from './light.js';
import { clamp, mix, random, smooth } from './world.js';
import { createIdles } from './idles.js';

const RAD = Math.PI / 180, TAU = Math.PI * 2;
const Y = new THREE.Vector3(0, 1, 0);

const sun = `vec3(${SUN.toArray().map(v => v.toFixed(4)).join(',')})`;

// The colour of light that comes through her hair: gold by day, pale in a portrait.
const GOLD = new THREE.Vector3(1.15, 1.0, 0.82), PALE = new THREE.Vector3(1.35, 1.24, 1.12);
const rim = { value: GOLD.clone() }, sheen = { value: 0.5 };
/** How far down her scarf has come: above this height her hair is under it. */
export const veil = { value: 9 };
/** How wet the rain has made her, 0 to 1. */
export const soak = { value: 0 };
/** How high up the water of a river has made her clothes wet, in metres above her soles; below 0 they are dry. */
export const waded = { value: -1 };
const strands = [];
/** GLSL: near lanterns, in the evening, she stands in their warm light and not in the blue of the sky alone. much: how strong it is. calm: how much of the blue it takes away. */
const lantern = (much, calm, always = 0, hue = '1., .72, .49', dim = '1.12, .99, .87') => `{ ${always ? `{ float shade_ = ${always.toFixed(2)} * clamp((1. - uSheen) * 2., 0., 1.); vec3 c_ = max(diffuseColor.rgb, vec3(.01)), l_ = reflectedLight.indirectDiffuse / c_; reflectedLight.indirectDiffuse = c_ * mix(l_, dot(l_, vec3(.3333)) * vec3(1.03, 1., .97), shade_); } // white cloth and grey do not turn blue in the shade\n` : ''} float by_ = (1. - exp(-lampHue.r * 1.4)) * clamp((1. - uSheen) * 2., 0., 1.); if (by_ > 0.) { vec3 key_ = normalize(normalize(vViewPosition) + viewMatrix[1].xyz * .7 + vec3(-.55, 0., 0.)), own2_ = max(diffuseColor.rgb, vec3(.01)), sky2_ = reflectedLight.indirectDiffuse / own2_;
              float fall_ = pow(max(dot(normalize(normal), key_) * .72 + .28, 0.), 1.4); reflectedLight.indirectDiffuse = own2_ * mix(sky2_, dot(sky2_, vec3(.3333)) * vec3(${dim}), ${calm.toFixed(2)} * by_); reflectedLight.directDiffuse += own2_ * vec3(${hue}) * fall_ * by_ * ${much.toFixed(2)}; } }`;
export function paleHair(k, who = TAMSIN) {
  who.rim.value.lerpVectors(GOLD, PALE, k);
  who.sheen.value = 0.5 + 0.5 * k;
  for (const o of who.strands) o.receiveShadow = k < 0.5; // one lock's shade on the next is too coarse to be looked at closely
}

// Her running shirt, and her sweatpants, whose larger folds are really there (tools/sweats.py).
const TEE = { hip: 1.04, hem: 0.945, waist: 1.03, chest: 1.17, deep: 0.007, calm: 0.42, pulled: true }, SWEATS = { hip: 0.88, hem: 0.7, waist: 0.8, chest: 0.94, deep: 0.0012, crumple: 0.22, creased: 0.18 };
const SHEATH = { hip: 0.86, hem: 0.62, waist: 0.985, chest: 1.12, deep: 0.0015, crumple: 0.3, creased: 0.12, swing: 0.1 }; // Liv's fitted dress

// Her hair is woven of pale thread and takes its colour here: `far` out of doors, `near` in a portrait; `curve` holds the threads apart;
// `shine` is how bright the light on it is, of its own and by how pale a thread is; `glint` and `glow` colour the narrow and the wide shine; `gloss` is how much sky it mirrors out of doors.
const BLACK = { curve: 2.1, far: [0.0265, 0.0243, 0.0235], near: [0.034, 0.032, 0.036], shine: [0.12, 0.75], glint: [0.95, 0.96, 1.0], glow: [0.086, 0.08, 0.081], inside: [0.42, 0.41, 0.43], rim: [0.4, 0.46, 0.56], lit: [1.34, 1.49] };
const rgb = list => `vec3(${list.map(v => v.toFixed(3)).join(', ')})`;

// Where the bands of her sweatpants begin (tools/sweats.py), and what is stitched on their hip.
const CUFF = 0.172, BAND = 0.928;
let sewn = null;
function label() {
  if (sewn) return sewn;
  const c = document.createElement('canvas'), g = c.getContext('2d');
  c.width = 512; c.height = 256;
  g.fillStyle = '#000'; g.fillRect(0, 0, 512, 256);
  g.fillStyle = g.strokeStyle = '#fff'; g.textAlign = 'center';
  g.save(); g.translate(256, 74); g.rotate(-0.5); // the leaf of the valley, as on her shoes
  g.beginPath(); g.moveTo(-84, 0); g.bezierCurveTo(-40, -52, 34, -44, 88, 0); g.bezierCurveTo(34, 44, -40, 52, -84, 0); g.fill();
  g.strokeStyle = '#000'; g.lineWidth = 6; g.beginPath(); g.moveTo(-96, 0); g.lineTo(70, 0);
  for (const x of [-40, -8, 24]) for (const s of [-1, 1]) { g.moveTo(x, 0); g.lineTo(x + 26, s * 26); }
  g.stroke(); g.restore();
  g.font = '700 62px Georgia, "Times New Roman", serif';
  try { g.letterSpacing = '5px'; } catch { /* older browsers set it a little closer */ }
  g.fillText('Highbough', 256, 196, 500);
  g.font = '700 23px Helvetica, Arial, sans-serif';
  try { g.letterSpacing = '6px'; } catch { /* as above */ }
  g.fillText('TREETOP ATHLETICS', 256, 238, 440);
  sewn = new THREE.CanvasTexture(c);
  sewn.anisotropy = 8;
  return sewn;
}

/** Whose skin, hair and eyes are being drawn. `tucked`: the hair on her left lies behind her ear, so that cheek is open to the light. `eye`: how far from the middle her eyes are; `lips`: how much higher her mouth lies than Tamsin's; `bones`: how much narrower and lower her collarbones. */
/** Where the hair begins on her brow, from the parting outwards: way round and height as seen from the middle of her head (tools/hair.py), her right side and her left; `over`: the edge of what is swept back over her left temple; `ends`: how far along it is seen (metres); `mid`: the middle of her head (height, forwards); `draws`: how far it draws back beneath her locks towards its end; `reach` and `soft`: how far the single hairs run out onto the skin, and how dark they are; `skin`: the colour between them. */
const ARCH = [[0, .51], [.1, .478], [.19, .425], [.265, .355], [.33, .27], [.385, .165]], EDGE = { right: ARCH, left: ARCH, over: [[.6, .34], [.71, .3], [.9, .14], [1.064, -.01], [1.25, -.065], [1.44, -.1]], ends: [.07, .07], draws: .0085, mid: [1.5326, .0215], reach: .0066, soft: .7, skin: [.79, .555, .47], tint: 'vec3(.021, .018, .018)' };
/** The short hairs of her brow, each drawn by itself: from the shade under her locks they run out onto the skin, one farther than the next. */
const browHairs = edge => {
  const list = k => edge[k].map(p => `vec2(${p.map(v => (v * .122).toFixed(5)).join(', ')})`).join(', '), n = edge.right.length;
  return `if (vRest.y > 1.5 && vRest.z > .02) {
    vec3 q_ = vRest - vec3(0., ${(edge.mid ?? [1.529, .02]).join(', ')}); vec2 p_ = vec2(atan(abs(q_.x), q_.z), asin(clamp(q_.y / length(q_), -1., 1.))) * .122, px2_ = fwidth(p_);
    vec2 edge_[${n}] = vec2[${n}](${list('right')}); if (vRest.x > 0.) edge_ = vec2[${n}](${list('left')});${edge.over ? ` bool over_ = vRest.x > 0. && p_.x > .062; if (over_) edge_ = vec2[${n}](${list('over')});` : ''}
    float near_ = 1., out_ = 1., s_ = 0., run_ = 0., px_ = clamp(max(px2_.x, px2_.y), 1e-5, .01), ends_ = vRest.x > 0. ? ${edge.ends[1].toFixed(3)} : ${edge.ends[0].toFixed(3)};
    if (vRest.x > 0. && p_.x > .098 && p_.y < .03) { // over her ear too, where the picture has but a shadow: it is taken apart into hairs that lie down and back, dense above and single at the edge
      float dark_ = clamp(1. - diffuseColor.r / ${(edge.skin ?? [.575])[0].toFixed(3)}, 0., 1.), on_ = smoothstep(.098, .107, p_.x) * smoothstep(.06, .2, dark_) * smoothstep(.03, .015, p_.y) * smoothstep(.143, .137, p_.x), cover_ = 0.;
      for (int i = 0; i < 4; i++) { float f = float(i), w = .0004 + .00011 * f, lean = .2 + .13 * f, c = (p_.x + lean * p_.y + 3. * p_.y * p_.y + .0002 * sin(p_.y * 800. + f * 2.)) / w, id = floor(c);
        vec2 h = fract(sin(vec2(id * 15.731 + f * 53.7, id * 31.917 + f * 17.3)) * 43758.5453); float thick = mix(.00005, .0001, h.y) * smoothstep(h.x * .8 + .02, h.x * .8 + .3, dark_), half_ = max(thick, .5 * px_);
        float one = clamp((half_ - abs(fract(c) - .3 - .4 * h.y) * w) / px_ + .5, 0., 1.) * min(1., thick / half_), mean = .00015 / w * dark_;
        cover_ = 1. - (1. - cover_) * (1. - .92 * mix(one, mean, smoothstep(.35, .8, px_ / w))); }
      diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(${(edge.skin ?? [.575, .355, .285]).join(', ')}) * (1. - .25 * dark_), ${edge.tint} * 1.3, max(cover_, smoothstep(.7, .93, dark_))), on_);
    }
    for (int i = 0; i < ${n - 1}; i++) { vec2 a = edge_[i], ab = edge_[i + 1] - a, ap = p_ - a; float l = length(ab), t = clamp(dot(ap, ab) / (l * l), i == 0 ? -1. : 0., 1.), far = length(ap - ab * t); if (far < near_) { near_ = far; out_ = ab.x * ap.y > ab.y * ap.x ? -far : far; s_ = run_ + l * t; } run_ += l; }${edge.draws ? ` if (${edge.over ? '!over_' : 'true'}) out_ += ${edge.draws.toFixed(4)} * smoothstep(ends_ - .044, ends_ - .006, s_);` : ''}
    if (out_ < .013) {
      float cover_ = 0.;
      for (int i = 0; i < 4; i++) { float f = float(i), w = .00052 + .00013 * f, lean = .45 + .27 * f, c = (s_ + lean * out_ + (9. - 5. * f) * out_ * max(out_, 0.) + .0002 * sin(out_ * 700. + s_ * 260. + f * 2.)) / w, id = floor(c);
        vec2 h = fract(sin(vec2(id * 12.9898 + f * 71.3 + (vRest.x > 0. ? 37. : 0.), id * 39.346 + f * 11.1)) * 43758.5453); float grows = .0004 + ${(edge.reach ?? .0088).toFixed(4)} * pow(h.x, 2.4) * (.75 + .25 * sin(s_ * 210. + f)), thick = mix(.00005, .000105, h.y) * smoothstep(grows + .0004, grows - .003, out_), half_ = max(thick, .5 * px_);
        float one = clamp((half_ - abs(fract(c) - .3 - .4 * h.y) * w) / px_ + .5, 0., 1.) * min(1., thick / half_), mean = .00015 / w * (1. - pow(clamp((out_ - .0004) / ${(edge.reach ?? .0088).toFixed(4)}, 0., 1.), .42));
        cover_ = 1. - (1. - cover_) * (1. - ${(edge.soft ?? .92).toFixed(2)} * mix(one, mean, smoothstep(.35, .8, px_ / w))); }
      float under_ = smoothstep(.0045, -.003, out_), shown_ = ${edge.over ? 'over_ ? smoothstep(.001, .014, s_) : ' : ''}smoothstep(ends_, ends_ - .018, s_);
      diffuseColor.rgb = mix(diffuseColor.rgb, ${edge.tint}, shown_ * (1. - (1. - cover_) * (1. - .9 * under_ * under_)));
    }
  }`;
};
/** GLSL: how wet cloth is from wading; the water creeps up a little unevenly in it. */
const WADED = 'smoothstep(.034, -.022, vCut.y - uWaded - .009 * sin(vCut.x * 23. + 3. * sin(vCut.z * 19. + vCut.x * 7.)) - .006 * sin(vCut.x * 61. - vCut.z * 43. + 2. * sin(vCut.x * 29. + 1.)) - .004 * sin(vCut.x * 157. + vCut.z * 131.)) * step(0., uWaded)';

const SOFT_NOISE = /* glsl */`
float vnoise_(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); i = mod(i, 289.); vec4 h = fract(sin(mod(i.x + vec4(0., 1., 0., 1.), 289.) * 12.9898 + mod(i.y + vec4(0., 0., 1., 1.), 289.) * 78.233) * 43758.5453); /* each corner reckoned alike from every side, or fine lines show between the squares */ return mix(mix(h.x, h.y, f.x), mix(h.z, h.w, f.x), f.y); }
`;
/** GLSL for her skin, seen close: what is known of her face by where it lies (`vRest`). */
const SKIN_GLSL = /* glsl */`${SOFT_NOISE}
float hill(vec2 p, vec2 at, vec2 wide){ p = (p - at) / wide; return exp(-dot(p, p)); }
/** Where her skin is a little oily and takes the light: down her nose, on her brow, along her cheekbones, on her chin. */
float lidded(vec3 p){ return hill(vec2(abs(p.x), p.y), vec2(.0305, 1.5254), vec2(.0165, .0056)) * step(.07, p.z); } // on her upper lids
float shelled(vec3 p){ return smoothstep(.07, .058, p.z) * smoothstep(.0587, .0657, abs(p.x) + max(.035 - p.z, 0.) * .4) * smoothstep(1.45, 1.465, p.y) * smoothstep(1.56, 1.545, p.y); } // on her ears
float oily(vec3 p){ float x = abs(p.x), nose = exp(-x * x / .000075) * smoothstep(1.466, 1.476, p.y) * smoothstep(1.535, 1.515, p.y);
  return smoothstep(.03, .07, p.z) * max(max(nose, .75 * hill(vec2(x, p.y), vec2(.006, 1.551), vec2(.032, .017))), max(.8 * hill(vec2(x, p.y), vec2(.0465, 1.4933), vec2(.015, .0085)), .55 * hill(vec2(x, p.y), vec2(0., 1.4262), vec2(.011, .008)))); }
/** The upright folds of her lips, 0 between them and 1 deep in one: fine lines that lean outwards from the middle, some of them running together. */
float folds(vec2 p){ float dy = p.y - 1.4576, u = p.x * (1. - 9. * abs(dy)) * 600. + .9 * vnoise_(vec2(p.x * 330., p.y * 200.)), a = abs(2. * vnoise_(vec2(u, p.y * 60. + 3.)) - 1.), b = abs(2. * vnoise_(vec2(u * 1.9 + 11., p.y * 80.)) - 1.);
  float long_ = .45 + .75 * vnoise_(vec2(p.x * 210. + 40., 2.)); return (pow(1. - a, 2.4) * .6 + pow(1. - b, 2.2) * .34) * smoothstep(1.15, .3, abs(dy) / (.0095 * long_)); }`;
/** GLSL: the shade of her lids on the ball, the bowl of the iris, and what the wet eye mirrors. The bright window stays where the light is, wherever she looks. */
const WET_EYES = who => `
            vec2 at = vec2(vBall.x - sign(vBall.x) * ${who.eye.toFixed(4)}, vBall.y - 1.5169); float r_ = length(at), in_ = smoothstep(.0064, .0055, r_), across_ = abs(at.x);
            outgoingLight = totalDiffuse + totalEmissiveRadiance; // the mirror image is laid on last
            outgoingLight *= 1. + in_ * (.55 * smoothstep(.0012, -.0046, at.y + at.x * sign(vBall.x) * .25) + .25 * smoothstep(.0034, .0021, r_));
            float lum_ = dot(outgoingLight, vec3(.3, .55, .15)); outgoingLight = mix(mix(outgoingLight, lum_ * vec3(1.2, .97, .9), .75) * mix(1.68, .84, smoothstep(.0066, .0135, across_)), mix(outgoingLight, lum_ * ${who.iris}), in_);
            outgoingLight = mix(outgoingLight, outgoingLight * vec3(1.14, .93, .87), (1. - in_) * smoothstep(.007, .0125, across_)); // redder towards the corners
            float under_ = smoothstep(1.5128, 1.5216, vBall.y + .16 * max(at.x * sign(vBall.x), 0.)); // the upper lid and its lashes throw a soft shade
            outgoingLight *= mix(vec3(1.), vec3(.42, .36, .35), under_) * mix(1., at.x * vBall.x > 0. ? .4 : .7, smoothstep(.006, .0145, across_)) * mix(1., .74, smoothstep(1.5133, 1.5097, vBall.y));
            outgoingLight *= mix(vec3(1.), mix(vec3(.84) / (1. + .4 * lum_), vec3(.52, .53, .54) / (1. + 2.4 * lum_), in_), clamp((1. - uSheen) * 2., 0., 1.)); // seen from afar the iris is one dark spot: its pupil and its ring are finer than a dot of the screen
            float size_ = max(fwidth(at.x), fwidth(at.y)), nose_ = -at.x * sign(vBall.x);
            { // hair-fine veins run in from the corners and lose themselves before the iris
              float close_ = smoothstep(.00022, .00008, size_) * (1. - in_) * smoothstep(.0072, .0118, across_); vec2 w_ = at * vec2(330., 620.) + 1.5 * vec2(vnoise_(at * 760. + 3.), vnoise_(at * 760. + 41.));
              float vein_ = smoothstep(.07, .0, abs(vnoise_(w_) - .5)) * .7 + smoothstep(.06, .0, abs(vnoise_(w_ * 2.3 + 17.) - .5)) * .4; outgoingLight *= mix(vec3(1.), vec3(.93, .6, .56), vein_ * close_ * .62); }
            float flesh_ = smoothstep(.0091, .0104, nose_ + .00035 * sin(at.y * 1500. + .6) - 60. * (at.y + .0006) * (at.y + .0006)), moist_ = flesh_ * smoothstep(.45, 1., vnoise_(at * 950. + 7.)) * .6; // the small pink corner beside her nose
            outgoingLight = mix(outgoingLight, dot(outgoingLight, vec3(.3, .55, .15)) * mix(vec3(1.72, .9, .82), vec3(1.45, .64, .56), vnoise_(at * 1500.)) * 1.05, flesh_ * .75) + moist_ * vec3(.12, .108, .104);
            outgoingLight *= 1. - .22 * smoothstep(.0088, .0096, nose_) * (1. - flesh_); // the fold where the white of the eye ends
            { vec3 out_ = normalize(vViewPosition), n_ = normalize(vRound), back_ = reflect(-out_, n_); const vec3 lamp_ = vec3(-.2, .215, .956); vec3 u_ = normalize(cross(vec3(0., 1., 0.), lamp_)), v_ = cross(lamp_, u_);
              vec2 q_ = vec2(dot(back_, u_), dot(back_, v_)); q_.y += .5 * q_.x * q_.x; vec2 pane_ = abs(q_) - vec2(.008, .02); float d_ = length(max(pane_, 0.)) + min(max(pane_.x, pane_.y), 0.), e_ = clamp(fwidth(d_) * 1.2, .035, .3), on_ = step(0., dot(back_, lamp_)); // a large soft lamp, brightest above, with her lashes before it
              float comb_ = smoothstep(.35, .75, vnoise_(vec2(q_.x * 95., 3.))) * smoothstep(-.01 + .09 * vnoise_(vec2(q_.x * 60., 9.)), .13, q_.y) * smoothstep(.2, .05, e_), spot_ = smoothstep(e_, -e_, d_ - .06) * on_ * mix(.55, 1., smoothstep(-.16, .1, q_.y)) * (1. - .6 * comb_), low_ = smoothstep(.55, .1, length((back_.xy - vec2(.34, -.42)) * vec2(1., 1.5)));
              float shine_ = mix(1., .7, uNight), wet_ = 1. - .75 * under_;
              outgoingLight += vec3(.95, .97, 1.) * spot_ * .88 * (.3 + .7 * wet_) * shine_ + vec3(.5, .52, .54) * low_ * .05 * wet_ * shine_ + min(totalSpecular, vec3(.08)) * wet_; }
            #include <opaque_fragment>`;
/** Light goes a little way round a curve under the skin, red the farthest, and evens out the pores. */
const underSkin = () => THREE.ShaderChunk.lights_physical_pars_fragment.replace('reflectedLight.directDiffuse += irradiance * diffuseBRDF', `{ const vec3 round_ = vec3(.045, .027, .021); float at_ = mix(dot(geometryNormal, directLight.direction), dot(normalize(vNormal), directLight.direction), .5); irradiance = clamp((at_ + round_) / (1. + round_), 0., 1.) * directLight.color; }
	reflectedLight.directDiffuse += irradiance * diffuseBRDF`);
/** Single hairs that stand off her crown and the sides of her hair, each a thin ribbon that turns to the eye and fades instead of breaking up when it is finer than a dot of the screen. */
function strayHairs(lock, count = 340) {
  const g = lock.geometry, at = g.attributes.position, way = g.attributes._along, rnd = random(77), P = [], D = [], S = [], I = [], W = [], index = [], p = new THREE.Vector3(), d = new THREE.Vector3(), out = new THREE.Vector3(), q = new THREE.Vector3(), was = new THREE.Vector3(), STEPS = 8;
  for (let k = 0, tries = 0; k < count && tries < 60000; tries++) {
    const i = Math.floor(rnd() * at.count); p.fromBufferAttribute(at, i); d.set(way.getX(i), way.getY(i), way.getZ(i)).normalize();
    out.set(p.x, p.y - 1.5, p.z - 0.02); if (p.y < 1.5) out.y *= 0.15;
    const r = out.length(), crown = p.y > 1.53; out.normalize();
    if (!(d.lengthSq() > 0.5) || p.y < 1.3 || (crown ? r < 0.098 : r < 0.085) || !crown && (rnd() < 0.55 || p.z > 0.05) || p.z > 0.1 || Math.abs(d.dot(out)) > 0.5) continue; // from the outside only, and none across her face
    const long = 0.03 + 0.075 * rnd() ** 1.6, lift = 0.0015 + 0.0085 * rnd() ** 2.2, bend = (crown ? 5.2 : 1.6) * long * long, side = (rnd() - 0.5) * 0.022, base = P.length / 3, thick = 0.6 + 0.6 * rnd();
    d.addScaledVector(out, -d.dot(out)).normalize(); q.crossVectors(d, out);
    for (let s = 0; s <= STEPS; s++) { const t = s / STEPS, here = new THREE.Vector3().copy(p).addScaledVector(d, long * t).addScaledVector(out, -0.001 + lift * Math.sin(Math.min(1, t * 1.25) * 2.2) - bend * t * t).addScaledVector(q, side * t * t);
      was.copy(d).multiplyScalar(long).addScaledVector(out, lift * 2 * (1 - t) - 2 * bend * t).normalize();
      for (const e of [-1, 1]) { P.push(here.x, here.y, here.z); D.push(was.x, was.y, was.z); S.push(e, thick * Math.min(1, t * 6 + 0.2) * (1 - 0.85 * t * t)); for (let b = 0; b < 4; b++) { I.push(g.attributes.skinIndex.getComponent(i, b)); W.push(g.attributes.skinWeight.getComponent(i, b)); } }
      if (s) { const a = base + s * 2; index.push(a - 2, a - 1, a, a, a - 1, a + 1); } }
    k++;
  }
  const fine = new THREE.BufferGeometry(), put = (name, list, n, Kind = Float32Array) => fine.setAttribute(name, new THREE.BufferAttribute(new Kind(list), n));
  put('position', P, 3); put('normal', D, 3); put('across', S, 2); put('skinIndex', I, 4, Uint16Array); put('skinWeight', W, 4); fine.setIndex(index);
  const m = new THREE.MeshStandardMaterial({ name: 'stray', color: 0x000000, transparent: true, depthWrite: false, side: THREE.DoubleSide, roughness: 1 }), mesh = new THREE.SkinnedMesh(fine, m);
  mesh.bind(lock.skeleton, lock.bindMatrix); mesh.position.copy(lock.position); mesh.quaternion.copy(lock.quaternion); mesh.scale.copy(lock.scale); mesh.name = 'stray'; mesh.renderOrder = 2;
  return mesh;
}

export const TAMSIN = { tag: '', edge: EDGE, tucked: true, hair: BLACK, eye: 0.0295, iris: 'vec3(.98, 1.1, 1.05), .87', lips: .0075, bones: [1, 0], rim, sheen, veil, soak, strands };

export function dressUp(root, sway, stride, who = TAMSIN) {
  const { hair: HAIR, strands, rim, sheen, veil, soak } = who, real = who.fine ?? !who.tag, dark = !HAIR.fair, high = y => (y + who.lips).toFixed(4), low = y => (y + (real ? 0 : who.lips)).toFixed(4);
  // The finest ends and edges of her hair are drawn a second time, softly, over what lies behind them.
  const locks = [];
  root.traverse(o => { if (o.isMesh && o.material.name === 'hair') locks.push(o); });
  strands.length = 0;
  root.traverse(o => { if (o.isMesh && o.material.name.startsWith('hair')) strands.push(o); });
  for (const o of locks) {
    const soft = o.clone(), m = soft.material = o.material.clone();
    Object.assign(m, { transparent: true, depthWrite: false, alphaTest: 0.02, forceSinglePass: true });
    m.userData.soft = true;
    o.parent.add(soft);
    strands.push(soft);
  }
  if (real && locks[0]) locks[0].parent.add(strayHairs(locks.reduce((a, b) => b.geometry.attributes.position.count > a.geometry.attributes.position.count ? b : a)));
  let canopy = false; // the canopy dress is known by its leggings
  root.traverse(o => { if (o.isMesh && o.material.name === 'leggings') canopy = true; });
  root.traverse(o => {
    if (!o.isMesh) return;
    o.frustumCulled = false;
    o.castShadow = o.receiveShadow = true;
    const m = o.material;
    if (m.map) m.map.anisotropy = 8;
    if (canopy && clothe(o, m, { sway, stride, lights: { rim, sheen, soak, waded, lantern, WADED } })) return;
    if (m.name === 'hair' || m.name === 'hair-under') {
      m.map.wrapT = THREE.ClampToEdgeWrapping;
      m.envMapIntensity = 0.65;
      slack(m, 0.09);
      m.alphaToCoverage = !m.userData.soft;
      if (m.userData.soft) o.castShadow = false;
      patch(m, m.name + (m.userData.soft ? '-soft' : '') + who.tag, shader => {
        shader.uniforms.uSway = sway;
        shader.uniforms.uVeil = veil;
        shader.uniforms.uSoak = soak;
        shader.uniforms.uRim = rim;
        shader.uniforms.uSheen = sheen;
        shader.vertexShader = shader.vertexShader
          .replace('#include <common>', '#include <common>\nvarying vec3 vLock, vAlong; varying float vTurn, vDeep; attribute vec4 _along; uniform vec3 uSway; uniform float uTime; uniform vec2 uWind;')
          // At the parting every lock lies flat on the crown, whichever way its root is bent into her head.
          .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal = normalize(mix(objectNormal, normalize(position - vec3(0., 1.5, .02)), smoothstep(.02, .008, abs(position.x)) * smoothstep(1.565, 1.585, position.y)));')
          .replace('#include <defaultnormal_vertex>', '#include <defaultnormal_vertex>\nvAlong = normalMatrix * (skinMatrix * vec4(_along.xyz / max(length(_along.xyz), .1), 0.)).xyz;')
          // Locks that touch keep their order along their whole way: how short their direction is says how far each counts as nearer to the eye.
          .replace('#include <project_vertex>', `#include <project_vertex>
            { float before_ = clamp(1. - length(_along.xyz), 0., .5); vec4 nearer = projectionMatrix * (mvPosition + vec4(0., 0., before_ * .016 + (before_ > .4925 ? ${real ? '-.26' : '.27'} : ${HAIR.long ? 'before_ > .43 ? .3 : ' : ''}before_) * .03 * max(smoothstep(1.515, 1.545, position.y), smoothstep(-.035, -.06, position.z)), 0.)); // on her crown and down her back, where they all lie flat, by more; the short hairs of her brow go in under the locks
              gl_Position.z = nearer.z / nearer.w * gl_Position.w; vec4 step_ = projectionMatrix * (mvPosition + vec4(0., 0., .001, 0.)), here_ = projectionMatrix * mvPosition; vDeep = (step_.z / step_.w - here_.z / here_.w) * .5; }`)
          .replace('#include <begin_vertex>', `#include <begin_vertex>
            float loose = smoothstep(1.53, 1.34, position.y); loose *= loose;
            float flutter = sin(uTime * 2.3 + position.x * 14. + position.y * 9.) * .5 + sin(uTime * 4.1 + position.z * 21.) * .25;
            vec2 off_ = normalize(position.xz - vec2(0., .02) + 1e-5); float low_ = smoothstep(1.42, 1.34, position.y); // what lies on her shoulders cannot swing into them
            ${HAIR.long ? `loose *= 1. + ${HAIR.long.toFixed(2)} * smoothstep(1.32, 1.08, position.y);` : ''} vec3 swing_ = uSway + vec3(.006, .002, .006) * flutter; swing_.xz -= off_ * min(dot(swing_.xz, off_), 0.) * low_; transformed += loose * swing_ * (1. - .35 * low_);
            vLock = position; vTurn = .3 + 2.84 * _along.w; // which strand of her hair it is, as the way round her head from her face`);
        const top = m.name === 'hair';
        shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vLock, vAlong; varying float vTurn, vDeep; uniform vec3 uRim;\n#define vFall (vLock.x > 0. ? vTurn : 6.28 - vTurn)\n uniform float uSheen, uVeil, uSoak; float thread_ = .7, part_ = 1., scalp_ = 0.; ${NOISE_GLSL}`)
          // Every hair of a lock lies a little higher or lower than the next, so that where two locks pass through one another they mingle and neither ends in a cut.
          .replace('#include <alphatest_fragment>', `${m.name === 'hair' ? `gl_FragDepth = gl_FragCoord.z + vDeep * 1.25 * (vnoise(vec2(vMapUv.x * 900., vMapUv.y * 3. + vFall * 40.)) - .5) * 2. * clamp(.0014 / max(fwidth(vMapUv.x), 1e-6), 0., 1.);\n` : ''}#include <alphatest_fragment>`)
          .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor *= 1. - .3 * uSoak * clamp((1. - uSheen) * 2., 0., 1.);')
          // Which side of a lock one sees says nothing about where it lies: every strand is lit as the outside of her head.
          .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(vNormal); nonPerturbedNormal = normal;')
          // The pale thread it is woven from takes the colour of her own hair here.
          .replace('#include <color_fragment>', `#include <color_fragment>
            ${m.userData.soft ? 'diffuseColor.a = min(1., diffuseColor.a * 2.);' : ''}
            ${m.name === 'hair' ? '' : `{ float in_ = (vTurn - .3) / 2.84, much_ = in_ / .06 + 2. * smoothstep(1.49, 1.55, vLock.y) + 9. * smoothstep(.012, .005, abs(vLock.x)) * smoothstep(1.56, 1.58, vLock.y), wide_ = fwidth(in_), thin_ = mix(vnoise(vec2(in_ * 640., vLock.y * 5.)), .5, smoothstep(.3, .8, wide_ * 640.)) * .6 + mix(vnoise(vec2(in_ * 1500., vLock.y * 8.)), .5, smoothstep(.3, .8, wide_ * 1500.)) * .4; diffuseColor.a = sampledDiffuseColor.a * smoothstep(-.06, .06, min(much_, vColor.a * 1.15 + 9. * smoothstep(.009, .004, abs(vLock.x)) * smoothstep(1.575, 1.585, vLock.y)${real ? ' * smoothstep(.1205, .1145, vLock.z)' : ''}) - thin_ * 1.05); if (diffuseColor.a < .05) discard; } /* beside her cheek, over her shoulders and at its end it frays into single hairs */`}
            { float near_ = (uSheen - .5) * 2.; vec3 pale = max(diffuseColor.rgb, vec3(0.)); diffuseColor.rgb = pow(pale, vec3(${HAIR.curve})) * mix(${rgb(HAIR.far)}, ${rgb(HAIR.near)}, near_); thread_ = pale.g; part_ = mix(1., ${HAIR.fair ? '.8 + .2 * smoothstep(.001, .02, abs(vLock.x))' : real ? 'mix(.66, .42, near_) + mix(.34, .58, near_) * smoothstep(.001, mix(.011, .022, near_), abs(vLock.x))' : '.42 + .58 * smoothstep(.001, .022, abs(vLock.x))'}, smoothstep(1.56, 1.6, vLock.y)); // the two sides meet in the dark
              { // the parting: a thin line of scalp, and hairs that begin at either side of it, none quite where its neighbour does
                float on_ = ${HAIR.fair ? '.3 * ' : ''}smoothstep(1.585, 1.6, vLock.y) * (.35 * smoothstep(-.02, .03, vLock.z) + .65 * smoothstep(.04, .105, vLock.z)) * (1. - ${real ? '.9' : '0.'} * smoothstep(.00035, .0011, fwidth(vLock.x))), side_ = abs(vLock.x - .0007 * sin(vLock.z * 70.) - .0004 * sin(vLock.z * 190.)), slant_ = vLock.z + .22 * abs(vLock.x), ragged = vnoise(vec2(slant_ * 3100., vLock.x > 0. ? 3. : 9.)) * .8 + vnoise(vec2(slant_ * 600., vLock.x > 0. ? 5. : 1.)) * .2;
                ${top && real ? `ragged = mix(ragged, .42, smoothstep(.6, 1.8, fwidth(slant_) * 2000.)); float off_ = side_ - (.0003 + .0017 * ragged * ragged) * on_ + .004 * (1. - smoothstep(.1, .3, on_)); diffuseColor.a *= clamp(off_ / max(fwidth(off_), 1e-5) + .5, 0., 1.);` : top ? `if (side_ < (.0011 + .0046 * ragged * ragged) * on_) discard;` : real ? `ragged = mix(ragged, .42, smoothstep(.6, 1.8, fwidth(slant_) * 2000.)); float brow_ = smoothstep(.1215, .1285, vLock.z); scalp_ = on_ * (1. - smoothstep(ragged * .6, ragged * .6 + .5, 1.3 * smoothstep(.0001, .0021 - .0007 * brow_, side_)));
                float over_ = mix(vnoise(vec2(slant_ * 2300., side_ * 260.)), .5, smoothstep(.3, .8, fwidth(slant_) * 2300.)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.36, .285, .255) * (.3 + .75 * smoothstep(.25, .7, over_)), .8 * scalp_ * (1. - .55 * brow_)); part_ *= (1. - scalp_) * (1. - .8 * smoothstep(.055, .09, vLock.z)); /* single hairs cross it; what lies under her locks at her brow is in their shade */` : 'float brow_ = smoothstep(.1215, .1285, vLock.z); scalp_ = on_ * (1. - smoothstep(ragged, ragged + .3, 1.25 * smoothstep(.0006, .0046 - .0024 * brow_, side_))); diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.23, .14, .11), vec3(.34, .21, .165), brow_), .8 * scalp_); part_ *= (1. - scalp_) * (1. - .85 * brow_);'} }
              ${HAIR.roots ? `{ float grown_ = vnoise(vec2(vFall * 60., 3.)) * .6 + vnoise(vec2(vFall * 170., 9.)) * .4, off2_ = length(vec2(vLock.x, 1.7 * max(0., .03 - vLock.z) * step(vLock.z, .03))) - .012 - .022 * grown_; diffuseColor.rgb *= mix(${rgb(HAIR.roots)}, vec3(1.), max(smoothstep(-.005, .035, off2_), 1. - smoothstep(1.55, 1.585, vLock.y))); } // darker where it has grown since` : ''}
              diffuseColor.rgb *= mix(${rgb(HAIR.inside)}, vec3(1.), smoothstep(-.35, .1, dot(normalize(vNormal), normalize(vViewPosition))));
              if (uSoak > 0.) { float turn_ = vFall, clump = vnoise(vec2(turn_ * 14., vLock.y * 5.)) * .6 + vnoise(vec2(turn_ * 41., vLock.y * 9.)) * .4; // rain draws it together into darker strands
                diffuseColor.rgb *= mix(vec3(1.), vec3(.8, .77, .73) * (.72 + .56 * clump), uSoak * (1. - near_)); } }`) // in a portrait she has dried it // the inside of it, behind her neck, lies in the dark
          .replace('#include <aomap_fragment>', `#include <aomap_fragment>
            { vec3 own_ = max(diffuseColor.rgb, vec3(.02)), falls_ = reflectedLight.indirectDiffuse / own_; // out of doors the green light of the wood must not turn her hair khaki
              reflectedLight.indirectDiffuse = own_ * mix(falls_, dot(falls_, vec3(.3, .59, .11)) * vec3(1.07, .99, .93), .75 * clamp((1. - uSheen) * 2., 0., 1.)); }
            { float out_ = clamp((1. - uSheen) * 2., 0., 1.), much_ = dot(reflectedLight.directDiffuse, vec3(.3333)), sun_ = out_ * 1.9 * max(much_ - .1, 0.); // nor full sun make it yellow
              reflectedLight.directDiffuse = mix(reflectedLight.directDiffuse, much_ * ${real && dark ? 'vec3(.98, .985, 1.03), .9' : 'vec3(1.02, .99, .97), .7'} * out_) / (1. + sun_${real ? ' * 1.5' : ''}); reflectedLight.directSpecular /= 1. + sun_; }
            // The light lies on it in thin streaks, along threads and between locks, and hardly at all on the inside.
            float turned_ = vFall, streak_ = vnoise(vec2(turned_ * 34. + vLock.y * 4., vLock.y * 3.)) * .55 + vnoise(vec2(turned_ * 90., vLock.y * 6.)) * .45;
            float pale_ = part_ * smoothstep(.02, .25, thread_) * (.12 + 1.1 * smoothstep(.25, .8, thread_)) * (.25 + 1.2 * smoothstep(.3, .75, streak_)) * .42 * smoothstep(-.1, .35, dot(normalize(vNormal), normalize(vViewPosition)))${m.name === 'hair' ? '' : ' * .3'}; // the sheet beneath has no strands to shine
            reflectedLight.directSpecular = mix(reflectedLight.directSpecular, dot(reflectedLight.directSpecular, vec3(.3333)) * vec3(1.02, 1., .98), .7) * pale_ * ${real ? '.6 * (.3 + 1.2 * hairs_)' : '.8'} * (1.5 - uSheen) * (1.7 - 1.4 * uSheen) * (1. + .5 * uSoak * clamp((1. - uSheen) * 2., 0., 1.)); reflectedLight.indirectSpecular = dot(reflectedLight.indirectSpecular, vec3(.33)) * vec3(.97, .99, 1.04) * pale_ * ${real ? '1.6 * (.4 + 1.2 * hairs_)' : '2.2'};
            // Out of doors sky and lamps lie on it as a soft band round her crown, and in long glints where the locks bend towards one.
            float open_ = clamp((1. - uSheen) * 2., 0., 1.);
            if (open_ > 0.) { vec3 sky_ = normalize(vec3(.1, .85, .55)); float bend_ = .2 + (vnoise(vec2(vFall * 7., vLock.y * 9. + vFall * 3.)) - .5) * .85 + (vnoise(vec2(vFall * 31., vLock.y * 5.)) - .5) * .32 + own * .5;
              float a3 = dot(normalize(thread + n * bend_), normalize(toEye + sky_)), band_ = pow(max(1. - a3 * a3, 0.), 22.) * smoothstep(-.1, .6, dot(n, sky_)) * ${real ? '(.35 + .75 * smoothstep(.3, .75, streak_)) * (.12 + .8 * smoothstep(.3, .85, hairs_))' : '(.3 + 1.1 * smoothstep(.3, .75, streak_))'} * smoothstep(.02, .25, thread_) * (.35 + .65 * part_);
              float falls2_ = dot((reflectedLight.indirectDiffuse + reflectedLight.directDiffuse * .5) / max(diffuseColor.rgb, vec3(.02)), vec3(.3, .59, .11));
              reflectedLight.indirectSpecular += ${rgb(HAIR.glint)} * band_ * open_ * ${(HAIR.gloss ?? 1).toFixed(2)} * (.01 + .21 * falls2_)${m.name === 'hair' ? '' : ' * .5'};
              float by_ = open_ * (1. - exp(-lampHue.r * 1.4)); if (by_ > 0.) { // in the evening lantern light runs down it, warm and thin
                vec3 from_ = normalize(toEye + viewMatrix[1].xyz * .8 + vec3(-.5, 0., 0.)); float a4 = dot(normalize(thread + n * (bend_ - .12)), normalize(toEye + from_)), a5 = dot(normalize(thread + n * (bend_ * .6 + .25)), normalize(toEye + from_)), on2_ = smoothstep(-.2, .7, dot(n, from_)) * smoothstep(.02, .25, thread_) * (.35 + .65 * part_)${m.name === 'hair' ? '' : ' * .4'};
                float fine2_ = mix(vnoise(vec2(vFall * 260., vLock.y * 5.)), .5, smoothstep(.3, .8, fwidth(vFall) * 260.));
                reflectedLight.indirectSpecular += vec3(1., .7, .44) * by_ * on2_ * (.075 * pow(max(1. - a4 * a4, 0.), 60.) * (.1 + 1.5 * smoothstep(.35, .75, streak_)) * (.4 + 1.2 * fine2_) + .0075 * pow(max(1. - a5 * a5, 0.), 6.) * (.3 + 1.4 * fine2_)); } }
              { float high = dot(normalize(vNormal), normalize((viewMatrix * vec4(${sun}, 0.)).xyz)); // in a portrait the lamp behind her only rims the crown
                reflectedLight.directDiffuse *= 1. - (uSheen - .5) * 2. * mix(.45, .95, smoothstep(-.1, .4, high)); } // dark roots do not glare`)
          .replace('#include <emissivemap_fragment>', `
            if (vLock.y > uVeil) discard;
            vec3 toEye = normalize(vViewPosition), sunDir = normalize((viewMatrix * vec4(${sun}, 0.)).xyz);
            float rim = pow(1. - abs(dot(normalize(vNormal), toEye)), 2.5);
            totalEmissiveRadiance += diffuseColor.rgb * uRim * ${rgb(HAIR.rim)} * (rim * .55${m.name === 'hair' ? '' : ' * .25'} + .2) * (.5 + .5 * max(dot(-toEye, sunDir), 0.));
            // Seen from afar her hair parts into locks; up close (uSheen at 1) it is left as it is.
            float round_ = vFall, lock = vnoise(vec2(round_ * 9. + vLock.y * 3., vLock.y * 2.)) * .6 + vnoise(vec2(round_ * 23., vLock.y * 5.)) * .4;
            float parted = (1. - uSheen) * 2.;
            diffuseColor.rgb *= mix(1., (.62 + .62 * lock) * mix(.8, 1.04, smoothstep(1.37, 1.5, vLock.y)), parted * .8);
            // Each hair is a thin round thread: a pale glint where it lies across the light, and a wider warm one nearer the root.
            vec3 n = normalize(vNormal), thread = normalize(vAlong + vec3(0., -1e-4, 0.)), from = normalize(vec3(-.25, .75, .6)), half_ = normalize(toEye + from);
            ${real ? `float line_ = ${top ? 'vMapUv.x * 8. + vFall * 5.' : 'vFall * 5.'}, dots_ = fwidth(line_); // across a lock
            float hairs_ = mix(vnoise(vec2(line_ * 13., vLock.y * 5.)), .5, smoothstep(.3, .9, dots_ * 13.)) * .3 + mix(vnoise(vec2(line_ * 37. + 5., vLock.y * 7.)), .5, smoothstep(.3, .9, dots_ * 37.)) * .4 + mix(vnoise(vec2(line_ * 96. + 9., vLock.y * 9.)), .5, smoothstep(.3, .9, dots_ * 96.)) * .3; // no two hairs shine at quite the same place` : ''}
            float own = ${real ? '(hairs_ - .5) * .9 + ' : ''}(sampledDiffuseColor.g - .7) * clamp(.0011 / max(fwidth(vMapUv.x), 1e-6), 0., 1.) + (lock - .5) * .3 * parted, a1 = dot(normalize(thread + n * (own * .34 - .1)), half_), a2 = dot(normalize(thread + n * (own * .5 + .16)), half_), lum = ${real ? '(.25 + 1.35 * smoothstep(.22, .78, hairs_)) * ' : ''}(${HAIR.shine[0].toFixed(3)} + ${HAIR.shine[1].toFixed(3)} * thread_ * thread_) * part_ * smoothstep(.02, .25, thread_) * mix(.35, 1., smoothstep(${HAIR.lit[0].toFixed(2)}, ${HAIR.lit[1].toFixed(2)}, vLock.y));
            totalEmissiveRadiance += mix(vec3(.0125, .0121, .0119), vec3(.0195, .0184, .0205), uSheen * 2. - 1.) * thread_ * thread_ * (.12 + 1.7 * pow(vnoise(vec2(vFall * 60., vLock.y * 5.)) * .6 + vnoise(vec2(vFall * 17., vLock.y * 3.)) * .4, 1.6)) * part_${real ? ' * (1.45 - .45 * uSheen)' : ''}${m.name === 'hair' ? '' : ' + vec3(.0085, .0072, .0072) * part_ * smoothstep(.3, .8, vnoise(vec2(vFall * 150., vLock.y * 4.)) * .5 + vnoise(vec2(vFall * 420., vLock.y * 7.)) * .5)'}; // even in its deepest shade one sees that it is hair
            { float in_ = smoothstep(.25, -.15, dot(normalize(vNormal), toEye)), fine_ = vnoise(vec2(vFall * 150., vLock.y * 3.)) * .55 + vnoise(vec2(vFall * 330. + 7., vLock.y * 6.)) * .45, y_ = smoothstep(1.3, 1.42, vLock.y) * smoothstep(1.585, 1.5, vLock.y); // behind her neck a little warm light comes back from her skin
              totalEmissiveRadiance += diffuseColor.rgb * vec3(1.25, 1.02, .92) * (.05 + 1.5 * smoothstep(.38, .8, fine_)) * in_ * y_ * uSheen; }
            float lit = smoothstep(-.25, .55, dot(n, from)), glint = pow(max(1. - a1 * a1, 0.), 42.), warm = pow(max(1. - a2 * a2, 0.), 14.);
            totalEmissiveRadiance += (${rgb(HAIR.glint)} * glint * lum * .4 + ${rgb(HAIR.glow)} * warm * (.1 + .5 * lum)) * lit * uSheen;`);
        if (real && dark) shader.fragmentShader = shader.fragmentShader.replace('#include <tonemapping_fragment>', `{ float day_ = clamp((1. - uSheen) * 2., 0., 1.) * exp(-lampHue.r * 1.4); // black hair in the sun shines cool, not brown
          gl_FragColor.rgb = mix(gl_FragColor.rgb, dot(gl_FragColor.rgb, vec3(.3, .59, .11)) * vec3(.955, .98, 1.035) * .82, .8 * day_ * (1. - scalp_)); }
          #include <tonemapping_fragment>`);
      });
    } else if (m.name === 'skin' || m.name === 'arm' || m.name === 'face') {
      m.envMapIntensity = 1.7;
      slack(m, 0.03);
      patch(m, m.name + who.tag, shader => {
        shader.uniforms.uSheen = sheen;
        shader.uniforms.uSoak = soak;
        trueColour(shader, 0.35, '1.05, 1., .97', `${real ? '2.1' : '4.'} * clamp((1. - uSheen) * 2., 0., 1.)`);
        if (real) shader.fragmentShader = shader.fragmentShader.replace('#include <lights_physical_pars_fragment>', underSkin);
        // Outdoors her skin stays as fair as it is up close.
        // On her neck, where the picture of her face ends, its fine grain fades into the smoother skin of her body.
        shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uSheen, uSoak; float facial_ = 1.;' + (real && m.name === 'face' ? '\n#define EDGE_HELD held_\n#define SUN_HELD behind_\nfloat held_ = 0., hung_ = 0., behind_ = 0.;' : ''))
          .replace('#include <map_fragment>', m.name === 'face' ? `facial_ = smoothstep(${low(1.41)}, ${low(1.445)}, vRest.y - .35 * max(.07 - vRest.z, 0.)) * smoothstep(-.03, .02, vRest.z);\n#include <map_fragment>` : m.name === 'skin' ? `facial_ = 1. - smoothstep(${low(1.35)}, ${low(1.385)}, vRest.y);\n#include <map_fragment>` : '#include <map_fragment>')
          .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor *= 1. - .3 * uSoak * clamp((1. - uSheen) * 2., 0., 1.);' + (real ? ' roughnessFactor *= mix(mix(1.08, .72, oil_), mix(1., .7, smoothstep(.2, 2.6, lipd_)), lip_) * (.94 + .12 * grain_(floor(vRest * 900.)));' : ''))
          .replace('#include <map_fragment>', '#include <map_fragment>\n' + (m.name !== 'arm' ? 'diffuseColor.rgb *= mix(max(texture2D(map, vMapUv, 3.2).rgb, vec3(.02)) / max(sampledDiffuseColor.rgb, vec3(.02)), vec3(1.), ' + (who.tag ? 'facial_' : m.name === 'face' ? 'smoothstep(-.03, .02, vRest.z)' : '1.') + ');\n' : '') + 'diffuseColor.rgb = mix(diffuseColor.rgb * vec3(.94, 1., 1.08), ' + (real ? 'pow(diffuseColor.rgb, vec3(1.35)) * vec3(.94, .94, 1.19)' : 'pow(diffuseColor.rgb, vec3(.93, .9, .89)) * vec3(.95, .93, .92)') + ', (1. - uSheen) * 2.);' + (m.name === 'face' && who.edge ? '\n' + browHairs(who.edge) : '') + (real ? `
            float lip_ = 0., oil_ = 0., lipd_ = -9., fold_ = 0., lipform_ = 0.;
            { vec3 own_ = max(sampledDiffuseColor.rgb, vec3(.01)); float l_ = dot(diffuseColor.rgb, vec3(.3, .59, .11));
              ${m.name === 'face' ? `lipd_ = (vColor.a - .5) * 8. + (vnoise_(vRest.xy * vec2(1500., 900.)) - .5) * .3 + (vnoise_(vRest.xy * vec2(3100., 1700.) + 5.) - .5) * .15; lip_ = smoothstep(-1.6, 2.1, lipd_) * smoothstep(.0235, .0195, abs(vRest.x)); float pit_ = hill(vec2(abs(vRest.x), vRest.y), vec2(.0203, 1.4563), vec2(.0024, .0011)) * smoothstep(-2.5, -.2, lipd_); /* the corners of her mouth, where no light gets in */ oil_ = oily(vRest) * facial_;
              { float far_ = smoothstep(.00045, .0012, max(length(dFdx(vRest)), length(dFdy(vRest)))), x_ = abs(vRest.x), least_ = far_ * max(.66 * hill(vec2(x_, vRest.y), vec2(.0192, 1.4556), vec2(.0046, .0036)), .6 * smoothstep(1.4, .8, length((vec2(x_, vRest.y) - vec2(.0065, 1.4765)) / vec2(.0085, .0062))) * step(.09, vRest.z)); // from afar a line finer than a dot of the screen, or the hollows of her nose, would break up into single dark dots
                { float t_ = (vRest.y - 1.49) / .06, hang_ = ((((-2.85 * t_ - 5.47) * t_ - 7.68) * t_ - .72) * t_ + 50.6) * .001; hung_ = smoothstep(hang_ - .0036, hang_ + .0012, x_) * smoothstep(1.416, 1.436, vRest.y) * smoothstep(1.552, 1.535, vRest.y) * smoothstep(.05, .075, vRest.z); behind_ = .92 * clamp(uSheen * 2. - 1., 0., 1.) * smoothstep(.055, .085, vRest.z) * smoothstep(1.404, 1.424, vRest.y); /* the lamp behind her in a portrait does not come through her hair onto her face */ hung_ *= hung_; diffuseColor.rgb *= 1. - vec3(.77, .8, .81) * hung_ * ${(who.hangs ?? 1).toFixed(2)}; } /* where her hair hangs before her cheek it leaves the skin in its shade */
                least_ = max(least_, .34 * smoothstep(1.4, .8, length((vec2(x_, vRest.y) - vec2(.0065, 1.4765)) / vec2(.0085, .0062))) * step(.09, vRest.z)); /* and never quite black */
                diffuseColor.rgb *= mix(max(vColor.rgb, vec3(least_)), 1. - vec3(.47, .56, .57) * hill(vec2(x_, vRest.y), vec2(.0084, 1.4778), vec2(.0036, .0021)), .85 * far_ * smoothstep(1.5, .8, length((vec2(x_, vRest.y) - vec2(.0068, 1.4768)) / vec2(.0085, .0055))) * step(.12, vRest.z)) / max(vColor.rgb, vec3(.02));
                { vec2 b_ = (vec2(x_, vRest.y) - vec2(.031, 1.5325)) / vec2(.0235, .0062); diffuseColor.rgb *= mix(vec3(1.), clamp(diffuseColor.rgb / vec3(.7, .46, .4), .4, 1.), .4 * far_ * smoothstep(1.15, .85, length(b_ * b_)) * step(.06, vRest.z)); } // her brows keep their weight pit_ *= 1. - .85 * far_;
                float above_ = vRest.y - 1.51945 + 23.5 * (x_ - .0295) * (x_ - .0295); // over the edge of her upper lid, where her lashes are too fine to be seen from there
                diffuseColor.rgb *= mix(vec3(1.), vec3(.36, .31, .31), .8 * far_ * smoothstep(.0022, .0005, above_) * smoothstep(-.004, -.002, above_) * smoothstep(.0185, .023, x_) * smoothstep(.0445, .04, x_) * step(.1, vRest.z)); }
              diffuseColor.rgb *= 1. + .055 * exp(-(lipd_ + 1.1) * (lipd_ + 1.1) * 2.6) * smoothstep(1.4565, 1.4625, vRest.y); /* the pale rim above her upper lip */
              { float up_ = smoothstep(1.4569, 1.4584, vRest.y), dy_ = (vRest.y - 1.4576) / .0024, wet_ = exp(-dy_ * dy_), full_ = (1. - up_) * hill(vRest.xy, vec2(0., 1.4512), vec2(.0125, .0042)), blot_ = vnoise_(vRest.xy * 420.) - .5; float size_ = max(fwidth(vRest.x), fwidth(vRest.y));
                l_ *= mix(1., dot(texture2D(map, vMapUv, 3.6).rgb, vec3(.3, .59, .11)) / max(dot(sampledDiffuseColor.rgb, vec3(.3, .59, .11)), .02), .92); // no pores on her lips
                float pad_ = up_ * (hill(vRest.xy, vec2(0., 1.4614), vec2(.0036, .0032)) + .55 * hill(vec2(abs(vRest.x), vRest.y), vec2(.0083, 1.4624), vec2(.0054, .0029))) + (1. - up_) * .7 * hill(vec2(abs(vRest.x), vRest.y), vec2(.0068, 1.4515), vec2(.0056, .0038)), side_ = smoothstep(.009, .0195, abs(vRest.x)); // the full places of her lips
                float rim_ = smoothstep(2.2, .3, lipd_);
                fold_ = folds(vRest.xy) * smoothstep(.0011, .00025, size_) * lip_;
                vec3 rose_ = mix(vec3(.535, .41, .478), vec3(.52, .472, .545), up_); rose_ = mix(rose_, rose_ * vec3(.86, .68, .7), wet_); rose_ *= mix(vec3(1.), vec3(1.03, .9, 1.02) * (1. - .09 * up_), clamp((1. - uSheen) * 2., 0., 1.)); rose_ *= 1. + full_ * vec3(.05, .09, .08) + pad_ * vec3(.07, .11, .1) - side_ * vec3(.05, .09, .08) + rim_ * vec3(.03, .07, .06) + blot_ * vec3(.05, .12, .1);
                ${who.lipstick ? `rose_ *= ${who.lipstick};` : ''} lipform_ = pad_;
                diffuseColor.rgb = mix(diffuseColor.rgb, vec3(l_, l_, l_) * vec3(1.42, .93, .82) * rose_ * (1. - fold_ * vec3(.1, .19, .17)), lip_ * .89); diffuseColor.rgb *= 1. - pit_ * vec3(.34, .43, .43); lipform_ -= .4 * pit_; }
              { float ear_ = shelled(vRest), blood_ = vnoise_(vRest.yz * 260.) * .6 + vnoise_(vRest.yz * 700. + 9.) * .4 - .5; diffuseColor.rgb *= mix(vec3(1.), vec3(1.) + blood_ * vec3(.1, .26, .24), ear_); } /* blood shimmers through unevenly */` : ''} }` : ''));
        // The inner edge of her lower lip lies in the shade of the upper one, however low the sun.
        if (real && m.name === 'face') shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nuniform float uSheen;').replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n{ vec2 off_ = (vec2(abs(position.x), position.y) - vec2(.0205, 1.4538)) / .0048; objectNormal = normalize(mix(objectNormal, vec3(sign(position.x) * .64, -.24, .73), .85 * clamp((1. - uSheen) * 2., 0., 1.) * exp(-dot(off_, off_)) * step(.1, position.z))); off_ = (vec2(abs(position.x), position.y) - vec2(.0072, 1.4772)) / vec2(.0085, .0052); objectNormal = normalize(mix(objectNormal, vec3(sign(position.x) * .2, -.5, .84), .85 * clamp((1. - uSheen) * 2., 0., 1.) * smoothstep(1.5, .7, length(off_)) * step(.12, position.z))); off_ = (vec2(abs(position.x), position.y) - vec2(.0132, 1.4865)) / vec2(.0062, .0075); objectNormal = normalize(mix(objectNormal, vec3(sign(position.x) * .56, .14, .82), .68 * clamp((1. - uSheen) * 2., 0., 1.) * exp(-dot(off_, off_)) * step(.112, position.z))); } // while playing, the little hollows at the corners of her mouth and round the wings of her nose are finer than a dot of the screen')
        shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying float vInner, vLid;')
          .replace('#include <begin_vertex>', '#include <begin_vertex>\nvInner = smoothstep(.35, .75, normal.y) * smoothstep(' + (real ? '.0212, .0172' : '.0265, .0235') + ', abs(position.x)) * smoothstep(' + high(1.438) + ', ' + high(1.443) + ', position.y) * smoothstep(' + high(1.459) + ', ' + high(1.454) + ', position.y) * step(.105, position.z);\nvLid = smoothstep(.6, .8, normal.y) * step(.016, abs(position.x)) * smoothstep(.049, .046, abs(position.x)) * smoothstep(' + (real ? '1.507, 1.51' : '1.505, 1.508') + ', position.y) * smoothstep(' + (real ? '1.519, 1.516' : '1.517, 1.514') + ', position.y) * step(.105, position.z);' + (real ? '\nvLid = max(vLid, smoothstep(.2, .55, -normal.x * sign(position.x)) * smoothstep(.0385, .0405, abs(position.x)) * smoothstep(.053, .05, abs(position.x)) * smoothstep(1.51, 1.513, position.y) * smoothstep(1.5245, 1.5215, position.y) * step(.095, position.z));' : ''));
        shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vInner, vLid;')
          .replace('#include <opaque_fragment>', (real ? 'outgoingLight = mix(outgoingLight, min(outgoingLight, vec3(.22, .115, .1)) + min(totalSpecular, vec3(.05)), clamp(vLid, 0., 1.));' : 'outgoingLight = mix(outgoingLight, min(outgoingLight, vec3(.13, .07, .06)), clamp(vLid, 0., 1.));') + ' outgoingLight = mix(outgoingLight, min(outgoingLight, vec3(.105, .04, .034)), clamp(vInner, 0., 1.));\n#include <opaque_fragment>');
        // Light that has wandered through skin comes back warm, most of all at the edges.
        shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>', `
            vec3 toEye = normalize(vViewPosition);
            float rim = pow(1. - max(dot(normalize(vNormal), toEye), 0.), 2.);${real && m.name === 'face' ? ' rim *= 1. - .85 * hill(vec2(abs(vRest.x), vRest.y), vec2(.009, 1.48), vec2(.013, .018)) * step(.11, vRest.z); float corner_ = hill(vec2(abs(vRest.x), vRest.y), vec2(.0205, 1.4535), vec2(.0055, .0055)) * step(.09, vRest.z); rim *= 1. - .9 * corner_; /* no glow round her nose, before her cheeks */\n            held_ = max(max(.95 * corner_, .95 * hill(vec2(abs(vRest.x), vRest.y), vec2(.012, 1.479), vec2(.011, .015)) * step(.1, vRest.z)), .8 * smoothstep(.1, .6, -dot(normalize(vNormal), viewMatrix[1].xyz)));' : ''}
            totalEmissiveRadiance += diffuseColor.rgb * (${real ? 'mix(vec3(.13, .113, .103), vec3(.115, .11, .112), clamp(uSheen * 2. - 1., 0., 1.))' : 'vec3(.15, .11, .092)'} + mix(${real ? 'vec3(.115, .078, .062)' : 'vec3(.2, .085, .05)'}, ${real ? 'vec3(.12, .076, .06)' : 'vec3(.15, .085, .062)'}, clamp(uSheen * 2. - 1., 0., 1.)) * rim);`)
          // In a portrait the lamp behind her must not get through between her hair and her ear.
          .replace('#include <aomap_fragment>', `${real ? `{ vec3 c_ = max(diffuseColor.rgb, vec3(.01)), l_ = reflectedLight.directDiffuse / c_; float by_ = clamp((1. - uSheen) * 2., 0., 1.) * (1. - exp(-lampHue.r * 1.4)); vec3 cream_ = mix(vec3(1.), vec3(.97, 1.09, .87), by_); reflectedLight.directDiffuse = c_ * mix(l_, dot(l_, vec3(.3, .59, .11)) * vec3(1.04, .99, .95), .55 * by_) * cream_; reflectedLight.indirectDiffuse *= cream_; } // neither the moon nor the low sun dyes her fair skin\n${lantern(0.36, 0.72, 0, '1., .82, .67', '1.06, .99, .93')}` : lantern(0.36, 0.65)}{ float shut_ = ${real && m.name === 'face' ? 'max(.5 * hung_, ' : '('}max(vHid, smoothstep(${real ? '1.5775, 1.587' : '1.572, 1.58'}, vRest.y) * .97) * clamp(uSheen * 2. - 1., 0., 1.)); reflectedLight.directDiffuse *= 1. - .8 * shut_; reflectedLight.directSpecular *= 1. - .95 * shut_; reflectedLight.indirectSpecular *= 1. - .6 * shut_;${who.tucked ? ' float strip_ = smoothstep(.112, .085, vRest.z) * smoothstep(.042, .062, vRest.z) * smoothstep(.03, .05, vRest.x) * smoothstep(1.4, 1.44, vRest.y) * clamp(uSheen * 2. - 1., 0., 1.); reflectedLight.directSpecular *= 1. - .92 * strip_; reflectedLight.indirectSpecular *= 1. - .6 * strip_; reflectedLight.directDiffuse *= 1. - .3 * strip_;' : ''}${m.name === 'face' ? ` float ear_ = smoothstep(.07, .058, vRest.z) * smoothstep(${real ? '.0587, .0637' : '.061, .066'}, abs(vRest.x) + max(.035 - vRest.z, 0.) * .4) * smoothstep(${low(1.43)}, ${low(1.45)}, vRest.y) * clamp((1. - uSheen) * 2., 0., 1.); reflectedLight.directDiffuse *= 1. - .6 * ear_; reflectedLight.directSpecular *= 1. - .85 * ear_; /* out of doors her hair and the shell of her ear keep the sun from most of it */` : ''} }\n${real ? `{ // what the pressed-down sun lost in strength it keeps in shape; and where she is thin, at her ear and the wings of her nose, light from behind shines through red
              reflectedLight.directDiffuse *= mix(1., .8, clamp((1. - uSheen) * 2., 0., 1.)); ${m.name === 'face' ? `
              #if NUM_DIR_LIGHTS > 0
              float shell_ = shelled(vRest), wing_ = hill(vec2(abs(vRest.x), vRest.y), vec2(.0148, 1.478), vec2(.005, .006)) * step(.1, vRest.z);
              vec3 from_ = directionalLights[0].direction; float back_ = smoothstep(.1, .9, -dot(normalize(vViewPosition), from_)), away_ = smoothstep(.35, -.5, dot(normalize(vNormal), from_)), near_ = clamp(uSheen * 2. - 1., 0., 1.);
              reflectedLight.directDiffuse *= mix(vec3(1.), vec3(.62, .46, .42), shell_ * near_); reflectedLight.directSpecular *= 1. - .7 * shell_ * near_;
              reflectedLight.directDiffuse += directionalLights[0].color * vec3(.0115, .0042, .0029) * (shell_ * (.35 + .65 * vColor.g) + .22 * wing_ * vColor.g * vColor.g) * (.25 + .75 * away_) * back_ * mix(.3, 1., near_);
              reflectedLight.indirectDiffuse *= mix(vec3(1.), (.45 + .55 * vColor.g) * mix(vec3(1.07, .98, .93), vec3(1.), near_), shell_); reflectedLight.directDiffuse *= mix(1., .55 + .45 * vColor.g, shell_); reflectedLight.indirectSpecular *= mix(1., .45 * vColor.g, shell_); // deep in her ear it is darker still
              { float sheen_ = mix(1., mix(.3, .85, smoothstep(.2, 2.8, lipd_)) * (1. - .45 * fold_) * mix(1., .6, smoothstep(1.4574, 1.4604, vRest.y)), lip_); reflectedLight.directSpecular *= sheen_; reflectedLight.directSpecular = mix(reflectedLight.directSpecular, .22 * reflectedLight.directSpecular / (reflectedLight.directSpecular + .22), lip_); reflectedLight.indirectSpecular *= mix(1., .8, lip_); } // satin, not varnish
              { // in a portrait soft light from the front reaches the hollows under her brows
                float socket_ = hill(vec2(abs(vRest.x), vRest.y - .12 * (abs(vRest.x) - .03)), vec2(.0305, 1.5265), vec2(.0155, .0042)) * step(.07, vRest.z) * near_; reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(.19, .185, .18) * socket_ * RECIPROCAL_PI * 3.; }
              { float lid_ = lidded(vRest), out_ = 1. - near_; reflectedLight.directSpecular *= 1. - (.62 + .33 * out_) * lid_; reflectedLight.directDiffuse *= mix(vec3(1.), vec3(1.08, 1., .88), lid_ * out_); reflectedLight.indirectSpecular *= 1. - .3 * lid_; } // her lids are dry and soft
              #endif
` : ''} }` : ''}\n#include <aomap_fragment>`)
          .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>\n${m.name === 'arm' ? 'roughnessFactor = mix(roughnessFactor, .2, clamp(vNail, 0., 1.)); // her nails shine' : ''}`)
          // Pores, seen only from close by.
          .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
            { vec3 at = vRest * ${m.name === 'face' ? '1500.' : '1300.'}, wide_ = fwidth(at); float seen_ = smoothstep(1.1, .3, max(max(wide_.x, wide_.y), wide_.z));
              if (seen_ > 0.) { // the same grain all over her, however her pictures are laid out
                vec3 up_ = pores(at) * .6 + pores(at * 2.3 + 7.) * .92, px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), r1 = cross(py, normal), r2 = cross(normal, px); float det = dot(px, r1) * faceDirection;
                normal = normalize(normal - ${m.name === 'face' ? (real ? 'mix(.00004, .000062, facial_ * (1. - .3 * oil_)) * (1. - .92 * lip_) * mix(.5, 1., clamp(uSheen * 2. - 1., 0., 1.))' : 'mix(.00006, .000085, facial_)') : '.00006'} * seen_ * smoothstep(.12, .5, dot(normal, normalize(vViewPosition))) * sign(det) / max(abs(det), 1e-12) * (dot(up_, dFdx(at)) * r1 + dot(up_, dFdy(at)) * r2)); } }`)
          .replace('#include <normal_fragment_maps>', !real || m.name !== 'face' ? '#include <normal_fragment_maps>' : `#include <normal_fragment_maps>
            { // the finest folds of her lids, along the edge they close on, and the crossing lines of thin skin below her eyes
              float x_ = abs(vRest.x) - .0305, bow_ = vRest.y + 11. * x_ * x_, fine_ = fwidth(bow_) * 1500., h_ = (vnoise_(vec2(x_ * 190., bow_ * 1500.)) * .6 + vnoise_(vec2(x_ * 420. + 5., bow_ * 2600.)) * .4) * .000085 * smoothstep(1.1, .3, fine_) * lidded(vRest);
              float below_ = hill(vec2(x_, vRest.y), vec2(0., 1.501), vec2(.015, .0055)) * step(.07, vRest.z), sag_ = vRest.y - 9. * x_ * x_; h_ += (vnoise_(vec2(x_ * 260. + sag_ * 240., sag_ * 1100.)) + vnoise_(vec2(x_ * 260. - sag_ * 300., sag_ * 1000. + 30.))) * .00003 * smoothstep(1.1, .3, fine_) * below_;
              vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), r1 = cross(py, normal), r2 = cross(normal, px); float det = dot(px, r1) * faceDirection; normal = normalize(normal - sign(det) / max(abs(det), 1e-12) * (dFdx(h_) * r1 + dFdy(h_) * r2)); }
            { // the fine lines of her lips
              float h_ = -fold_ * .000105 + lip_ * (vnoise_(vRest.xy * vec2(1500., 900.)) * .000018 + .00012 * smoothstep(-.4, 1.4, lipd_) + .00042 * lipform_);
              vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), r1 = cross(py, normal), r2 = cross(normal, px); float det = dot(px, r1) * faceDirection; normal = normalize(normal - sign(det) / max(abs(det), 1e-12) * (dFdx(h_) * r1 + dFdy(h_) * r2)); }`)
          // Under the skin of her neck and chest: the two cords from behind her ears to the pit of her throat, her collarbones and the hollows above them.
          .replace('#include <normal_fragment_maps>', m.name !== 'skin' ? '#include <normal_fragment_maps>' : `#include <normal_fragment_maps>
            if (vRest.y > 1.27 && vRest.z > -.02) {
              vec3 at = vec3(abs(vRest.x) * ${who.bones[0].toFixed(3)}, vRest.y + ${who.bones[1].toFixed(4)}, vRest.z), up_ = vec3(0.); float high = 0.;
              up_ += ridge(at, vec3(.0125, 1.334, .066), vec3(.047, 1.405, .03), .0085, .0019 * smoothstep(1.415, 1.375, at.y), high);
              up_ += ridge(at, vec3(.013, 1.3235, .071), vec3(.05, 1.331, .056), .0068, .0019, high) + ridge(at, vec3(.05, 1.331, .056), vec3(.13, 1.347, .02), .0072, .0018, high);
              up_ += ridge(at, vec3(0., 1.335, .064), vec3(0., 1.3385, .063), .0095, -.0024, high) + ridge(at, vec3(.043, 1.346, .05), vec3(.08, 1.353, .03), .0125, -.0026, high);
              up_ += ridge(at, vec3(0., 1.352, .062), vec3(0., 1.395, .078), .0115, .0014, high); up_.x *= sign(vRest.x);
              vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), r1 = cross(py, normal), r2 = cross(normal, px); float det = dot(px, r1) * faceDirection;
              normal = normalize(normal - sign(det) / max(abs(det), 1e-12) * (dot(up_, dFdx(vRest)) * r1 + dot(up_, dFdy(vRest)) * r2));
              diffuseColor.rgb *= pow(vec3(clamp(1. + 62. * high, .8, 1.06)), vec3(.7, 1.1, 1.2));
            }`)
          .replace('#include <common>', `#include <common>\nvarying vec3 vRest; varying float vHid, vNail;${real ? SKIN_GLSL : ''}
            vec3 ridge(vec3 p, vec3 a, vec3 b, float w, float h, inout float high){ vec3 ab = b - a, v = p - a - ab * clamp(dot(p - a, ab) / dot(ab, ab), 0., 1.); h *= exp(-dot(v, v) / (w * w)); high += h; return -2. * h / (w * w) * v; } // which way it rises
            float grain_(vec3 p){ p = fract(p * vec3(.1031, .1103, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
            vec3 pores(vec3 p){ // which way small hills rise
              vec3 i = floor(p), f = p - i, u = f * f * (3. - 2. * f), du = 6. * f * (1. - f);
              float a = grain_(i), b = grain_(i + vec3(1, 0, 0)), c = grain_(i + vec3(0, 1, 0)), d = grain_(i + vec3(1, 1, 0)), e = grain_(i + vec3(0, 0, 1)), g = grain_(i + vec3(1, 0, 1)), h = grain_(i + vec3(0, 1, 1)), k = grain_(i + vec3(1, 1, 1));
              float k1 = b - a, k2 = c - a, k3 = e - a, k4 = a - b - c + d, k5 = a - c - e + h, k6 = a - b - e + g, k7 = -a + b + c - d + e - g - h + k;
              return du * vec3(k1 + k4 * u.y + k6 * u.z + k7 * u.y * u.z, k2 + k5 * u.z + k4 * u.x + k7 * u.z * u.x, k3 + k6 * u.x + k5 * u.y + k7 * u.x * u.y); }`);
        shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vRest; varying float vHid, vNail;' + (m.name === 'arm' ? ' attribute vec3 _along;' : '')).replace('#include <begin_vertex>', '#include <begin_vertex>\nvNail = ' + (m.name === 'arm' ? '_along.z' : '0.') + ';\nvHid = ' + (who.tucked ? '(position.x > 0. ? smoothstep(.045, -.005, position.z) : smoothstep(.13, .07, position.z))' : 'smoothstep(.13, .07, position.z)') + ' * smoothstep(.04, .055, abs(position.x)) * smoothstep(1.4, 1.44, position.y);\nvRest = position;' + (real ? ' vHid = max(vHid, .9 * smoothstep(.046, .018, position.z) * smoothstep(.02, .038, abs(position.x)) * smoothstep(1.27, 1.3, position.y));' : ''));
      });
    } else if (m.name === 'tee' || m.name === 'sweats') {
      const tee = m.name === 'tee';
      m.envMapIntensity = tee ? 1.2 : 1;
      m.emissive.setRGB(...(tee ? [0.02, 0.02, 0.02] : [0.006, 0.006, 0.0065]));
      patch(m, m.name, shader => {
        shader.uniforms.uRim = rim;
        shader.uniforms.uSheen = sheen;
        shader.uniforms.uSoak = soak;
        shader.uniforms.uWaded = who.tag ? { value: -1 } : waded;
        if (!tee) shader.uniforms.uLabel = { value: label() };
        drape(shader, { ...(tee ? TEE : SWEATS), stride, sway, sleeves: true, swing: tee ? 0.08 : 0 });
        trueColour(shader, 0.3, '1., 1., .99', `${tee ? '1.5' : '.9'} * clamp((1. - uSheen) * 2., 0., 1.)`);
        shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vEdge;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvEdge = uv;' + (tee ? ' transformed += objectNormal * .0042 * smoothstep(.08, .03, distance(vec3(abs(position.x), position.y, position.z * .7), vec3(.158, 1.182, .012))); // under her arm sleeve and side press together, and no light gets through' : ''));
        // Seams, trim and knit are drawn from how far each spot is from an edge, so they stay crisp at any size.
        shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>
            varying vec2 vEdge; uniform float uWaded; ${tee ? '' : `uniform sampler2D uLabel;
            float grain_(vec3 p){ p = fract(p * vec3(.1031, .1103, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
            float wool(vec3 p){ vec3 i = floor(p), f = p - i; f = f * f * (3. - 2. * f); return mix(mix(mix(grain_(i), grain_(i + vec3(1, 0, 0)), f.x), mix(grain_(i + vec3(0, 1, 0)), grain_(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(grain_(i + vec3(0, 0, 1)), grain_(i + vec3(1, 0, 1)), f.x), mix(grain_(i + vec3(0, 1, 1)), grain_(i + vec3(1, 1, 1)), f.x), f.y), f.z); }`} uniform vec3 uRim; uniform float uSheen, uSoak;
            float line(float at, float where, float half_){ float w = fwidth(at) + 1e-6; return clamp((half_ - abs(at - where)) / w + .5, 0., 1.) * min(1., half_ * 2. / w); }`)
          .replace('#include <color_fragment>', tee ? `#include <color_fragment>
            { float round_ = atan(vCut.x, vCut.z), soft_ = max(fwidth(vEdge.y), 1e-5), collar = 1. - smoothstep(-soft_, soft_, vEdge.y - .017);
              float day_ = clamp((1. - uSheen) * 2., 0., 1.); vec3 navy = mix(vec3(.045, .075, .13), vec3(.022, .036, .078), day_);
              diffuseColor.rgb = mix(diffuseColor.rgb, navy * (.8 + .4 * sin(round_ * 260.) * smoothstep(2., .5, length(vViewPosition))), collar);
              float stitch = max(line(vEdge.x, .019, .0007), line(vEdge.x, .0225, .0007)) + line(vEdge.y, .0205, .0006);
              diffuseColor.rgb *= 1. - .32 * min(stitch, 1.);
              float arm = smoothstep(.17, .19, abs(vCut.x)) * step(1., vCut.y); // a navy band round each sleeve
              diffuseColor.rgb = mix(diffuseColor.rgb, navy, arm * line(vEdge.x, .036, .0035));
              diffuseColor.rgb *= 1. - .21 * day_ * (1. - collar); float knit = sin(vCut.x * 2600.) * sin(vCut.y * 2600.); vec3 step_ = fwidth(vCut) * 2600.; diffuseColor.rgb *= 1. + .07 * knit * smoothstep(1., .4, max(step_.x, step_.y));
              float damp_ = uSoak * clamp((1. - uSheen) * 2., 0., 1.) * smoothstep(.35, .75, smoothstep(1.22, 1.44, vCut.y) * .85 + .18 * sin(vCut.x * 31. + sin(vCut.y * 27.) * 1.4) * sin(vCut.y * 38. + vCut.z * 21.) + .3 * (uSoak - .6)); // rain darkens the shoulders first
              diffuseColor.rgb *= mix(vec3(1.), vec3(.74, .77, .81), max(damp_, ${WADED})); }` : `#include <color_fragment>
            { // Brushed fleece, spun from grey and white wool: short dashes of thread, a little uneven in the piece.
              vec2 at = vEdge; float left = step(0., vCut.x), cord = step(3., at.y), w = max(fwidth(at.x), fwidth(at.y)), near_ = clamp(.0011 / max(w, 1e-6), 0., 1.);
              float fleck = (wool(vCut * vec3(2300., 900., 2300.)) - .5) * .44 * near_ + (wool(vCut * vec3(1050., 330., 1050.) + 9.) - .5) * .42 * clamp(near_ * 1.8, 0., 1.) + (vnoise(vec2(vCut.x + vCut.z, vCut.y) * vec2(70., 30.) + 3.) - .5) * .025;
              float dark = smoothstep(.7, .88, wool(vCut * vec3(1700., 520., 1700.) + 40.)) * near_, cuff = smoothstep(${CUFF + 0.0015}, ${CUFF - 0.0015}, at.y), band = smoothstep(${BAND - 0.0012}, ${BAND + 0.0012}, at.y) * (1. - cord), body_ = (1. - cuff) * (1. - band) * (1. - cord);
              diffuseColor.rgb *= 1. + fleck * (1. - cord); diffuseColor.rgb *= 1. - .3 * dark * (1. - cord);
              // Ribs: deep at the cuffs, fine and gathered in the waistband.
              float ribs = cuff * sin(at.x * 1450.) * smoothstep(2., .7, fwidth(at.x) * 1450.) * .3 + band * sin(at.x * 1900. + 2. * vnoise(at * 90.)) * smoothstep(2., .7, fwidth(at.x) * 1900.) * .16;
              diffuseColor.rgb *= 1. + ribs - .05 * (cuff + band);
              float rows_ = band * (line(at.y, .9425, .0005) + line(at.y, .9565, .0005)) * (.55 + .45 * sin(at.x * 2600.));
              float edges = line(at.y, ${CUFF}, .0009) + line(at.y, ${BAND}, .0009);
              // The seam down the outside with a row of stitches at each hand; slanting pockets before it; one seam down the front and back.
              float side_ = body_ * line(at.x, 0., .0008), rowed = body_ * (line(abs(at.x), .0034, .00045)) * (.5 + .5 * sin(at.y * 2400.)), middle = body_ * line(vCut.x, 0., .0007) * step(.72, at.y);
              vec2 from = vec2(.066, .926), to = vec2(.007, .782), way = to - from; float t_ = clamp(dot(at - from, way) / dot(way, way), 0., 1.), off = dot(at - from, normalize(vec2(-way.y, way.x))), on_ = body_ * step(.001, t_) * step(t_, .999);
              float mouth = on_ * line(off, 0., .0011), hem_ = on_ * (line(off, .0065, .00045) + line(off, .0085, .00045)) * (.5 + .5 * sin(t_ * 380.)), under = on_ * smoothstep(-.011, -.001, off) * step(off, 0.);
              float bar = body_ * (line(at.y - from.y + .004, 0., .0016) * line(at.x, from.x - .004, .006) + line(at.y, to.y, .0014) * line(at.x, to.x, .006));
              diffuseColor.rgb *= 1. - .42 * min(side_ + middle * .8 + mouth * 1.4 + edges, 1.4) - .2 * min(rowed + hem_ + rows_ + bar * .8, 1.) - .2 * under;
              // Her own label, sewn on the left hip.
              vec2 spot = vec2((.186 - at.x) / .076, (.802 - at.y) / .038 + .5); float sewn = left * body_ * step(0., spot.x) * step(spot.x, 1.) * step(0., spot.y) * step(spot.y, 1.);
              if (sewn > 0.) { float ink = texture2D(uLabel, vec2(spot.x, 1. - spot.y)).r; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.035, .062, .115) * (.8 + .4 * sin((at.x + at.y) * 5200.) * smoothstep(1.6, .6, w * 5200.)), ink); }
              // Eyelets, and the cords that come out of them.
              float hole = length(vec2(abs(vCut.x) - .0135, vCut.y - ${BAND + 0.011})) + step(vCut.z, .05); vec3 metal = vec3(.32, .33, .35);
              diffuseColor.rgb = mix(diffuseColor.rgb, metal, band * smoothstep(.0052 + w, .0052, hole)); diffuseColor.rgb *= 1. - .85 * band * smoothstep(.0027 + w, .0027, hole);
              float plait = sin(at.x * 25.13 + at.y * 1500.) * .5 + sin(at.x * 25.13 - at.y * 1500.) * .5;
              diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.72, .72, .7) * (1. + .22 * plait * near_), cord);
              float damp_ = uSoak * clamp((1. - uSheen) * 2., 0., 1.) * smoothstep(.3, .7, vnoise(vCut.xy * vec2(16., 9.)) * .7 + .35 * uSoak); diffuseColor.rgb *= mix(vec3(1.), vec3(.56, .58, .62), max(damp_, ${WADED})); }`)
          .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
            { float seen_ = smoothstep(.02, .3, abs(dot(normalize(vNormal), normalize(vViewPosition)))); // the last thread of the outline must not sparkle
              reflectedLight.directDiffuse *= mix(.3, 1., seen_); reflectedLight.directSpecular *= seen_; ${tee ? 'float near2_ = 1. + .42 * clamp(uSheen * 2. - 1., 0., 1.); reflectedLight.directDiffuse *= near2_; reflectedLight.indirectDiffuse *= near2_; /* white stays white in a portrait */ float pit_ = smoothstep(.062, .02, distance(vec3(abs(vCut.x), vCut.y, vCut.z * .7), vec3(.158, 1.182, .012))); reflectedLight.directDiffuse *= 1. - .92 * pit_; reflectedLight.directSpecular *= 1. - pit_; reflectedLight.indirectDiffuse *= 1. - .3 * pit_; /* sleeve and side lie against one another here */' : ''} ${lantern(tee ? 0.4 : 0.48, 0.92, tee ? 0.5 : 0.62)} }`)
          .replace('#include <emissivemap_fragment>', `
            { // Out of doors the low light catches her outline.
              vec3 toEye = normalize(vViewPosition), sunDir = normalize((viewMatrix * vec4(${sun}, 0.)).xyz); float turned = 1. - max(dot(normalize(vNormal) * faceDirection, toEye), 0.);
              totalEmissiveRadiance += (diffuseColor.rgb * .8 + .03) * uRim * pow(turned, 2.6) * smoothstep(1., .86, turned) * (.25 + .75 * max(dot(-toEye, sunDir), 0.)) * smoothstep(-.35, .35, dot(normalize(vNormal) * faceDirection, sunDir)) * clamp((1. - uSheen) * 2., 0., 1.) * 1.5${tee ? ' * smoothstep(.02, .062, distance(vec3(abs(vCut.x), vCut.y, vCut.z * .7), vec3(.158, 1.182, .012)))' : ''}; }` + (tee ? '' : `
            { float edge = 1. - max(dot(normalize(vNormal) * faceDirection, normalize(vViewPosition)), 0.); // the soft nap of the fleece stands in the light at its outline
              totalEmissiveRadiance += diffuseColor.rgb * edge * edge * vec3(.1, .1, .105); }`));
      });
    } else if (m.name === 'gold') {
      m.envMapIntensity = 1.3;
      m.color.setRGB(1, 0.58, 0.27);
      patch(m, 'gold', shader => { // it mirrors the green of the wood, and must still look like gold
        shader.fragmentShader = shader.fragmentShader.replace('#include <aomap_fragment>', 'reflectedLight.indirectSpecular = dot(reflectedLight.indirectSpecular, vec3(.35, .35, .3)) * vec3(1.5, 1.02, .5);\n#include <aomap_fragment>');
      });
    } else if (m.name === 'sock') { // only worn where shoes are left at the door
      o.visible = false;
      patch(m, 'sock', shader => {
        trueColour(shader, 0.4, '1., 1., .99', '.5');
        shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vFoot;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvFoot = position;');
        shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vFoot;').replace('#include <color_fragment>', `#include <color_fragment>
          { float cuff = smoothstep(.085, .092, vFoot.y), a = atan(vFoot.x - sign(vFoot.x) * .1, vFoot.z + .01), rib = sin(a * 30.), fine = fwidth(a) * 30.; // ribbed above the ankle, with a navy line, and a grey heel and toe
            diffuseColor.rgb *= 1. + .12 * rib * cuff * smoothstep(1.6, .5, fine);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.42, .44, .47), max(smoothstep(.158, .164, vFoot.z), smoothstep(.041, .035, length(vec2(vFoot.z + .012, vFoot.y - .022)))) * .6); }`);
      });
    } else if (m.name === 'shoe') {
      patch(m, 'shoe', shader => {
        shader.uniforms.uWaded = who.tag ? { value: -1 } : waded;
        shader.uniforms.uSheen = sheen;
        shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying float vTall;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvTall = position.y;');
        shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vTall; uniform float uWaded, uSheen;').replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\n${lantern(0.24, 0.8, 0.5)}`).replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= mix(1., .7, smoothstep(.02, -.01, vTall - uWaded));');
        trueColour(shader, 0.4, '1., 1., .99', '1.7');
      });
    } else if (m.name === 'dress' || m.name === 'seam' || m.name === 'heel') { // white satin, and shoes of white leather
      m.envMapIntensity = m.name === 'heel' ? 1.1 : 1.25;
      if (m.name !== 'heel') m.emissive.setRGB(0.045, 0.043, 0.042);
      patch(m, m.name + who.tag, shader => {
        shader.uniforms.uSheen = sheen;
        if (m.name !== 'heel') drape(shader, { ...SHEATH, stride, sway });
        shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uSheen;').replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\n${lantern(0.24, 0.8, 0.3)}`);
        trueColour(shader, 0.25, '1., 1., .985', '2.1 * clamp((1. - uSheen) * 2., 0., 1.)');
      });
    } else if (m.name === 'pearl') {
      m.envMapIntensity = 1.2;
      patch(m, 'pearl', shader => {
        trueColour(shader, 0.35, '1.02, 1., .96');
        // Each pearl holds one small warm light and glows a little at its rim.
        shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>', `
            vec3 toEye = normalize(vViewPosition), n = normalize(vNormal), back = reflect(-toEye, n);
            float spark = pow(max(dot(back, normalize(vec3(-.28, .55, .8))), 0.), 48.), edge = 1. - max(dot(n, toEye), 0.);
            totalEmissiveRadiance += vec3(1.1, .98, .86) * spark + vec3(.12, .085, .065) * edge * edge;`);
      });
    } else if (m.name === 'eyes') {
      m.envMapIntensity = 0.45;
      patch(m, 'eyes' + who.tag, shader => {
        shader.uniforms.uSheen = sheen;
        // The upper lid and its lashes shade the ball beneath them.
        shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vBall;' + (real ? ' varying vec3 vRound;' : '')).replace('#include <begin_vertex>', '#include <begin_vertex>\nvBall = position;' + (real ? ` vRound = normalMatrix * (skinMatrix * vec4(position - vec3(sign(position.x) * ${who.eye.toFixed(4)}, 1.5169, .1102), 0.)).xyz; // the round of the ball, which the hollow of the iris must not break` : ''));
        shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vBall;' + (real ? ' varying vec3 vRound; uniform float uNight, uSheen;' + SOFT_NOISE : ''))
          .replace('#include <opaque_fragment>', real ? WET_EYES(who) : `vec2 iris = vec2(abs(vBall.x) - ${who.eye.toFixed(4)}, vBall.y - 1.5149);
            outgoingLight *= mix(vec3(1.), vec3(.4, .34, .32), smoothstep(1.5135, 1.5205, vBall.y)) * mix(1., .72, smoothstep(.007, .0155, abs(iris.x)));
            { // a bright window high on each iris, and a fainter one low on the other side
              vec2 at = vec2(vBall.x - sign(vBall.x) * ${who.eye.toFixed(4)}, vBall.y - 1.5149); float e = max(fwidth(at.y), 1e-5);
              vec2 pane = abs(mat2(.98, .17, -.17, .98) * (at - vec2(-.0016, .002))) - vec2(.00036, .00052); float spot = smoothstep(.00042 + e, .00042 - e, length(max(pane, 0.)) + min(max(pane.x, pane.y), 0.)) * smoothstep(.0009, .0024, at.y), low = smoothstep(.0011, .0002, length((at - vec2(.0021, -.0021)) * vec2(.8, 1.)));
              float r_ = length(at), in_ = smoothstep(.0062, .0052, r_); /* light that came in from above lies in the bowl of the iris below; a paler ring stands round the pupil */
              outgoingLight *= 1. + in_ * (.75 * smoothstep(.0012, -.0046, at.y + at.x * sign(vBall.x) * .25) + .3 * smoothstep(.0034, .0021, r_)); outgoingLight = mix(outgoingLight, outgoingLight * vec3(1.12, .97, .93) + vec3(.012, .004, .003), (1. - in_) * smoothstep(.0085, .0125, abs(at.x)));
              float lum_ = dot(outgoingLight, vec3(.3, .55, .15)); outgoingLight = mix(mix(outgoingLight, lum_ * vec3(1.3, 1.2, 1.14), .7), mix(outgoingLight, lum_ * ${who.iris}), in_);
              outgoingLight += vec3(.95, .97, 1.) * spot * .85 + vec3(.5, .5, .48) * low * .22; }
            #include <opaque_fragment>`);
        // Warm light must not turn her blue-grey eyes olive: what falls on them is half white.
        shader.fragmentShader = shader.fragmentShader.replace('#include <aomap_fragment>', '{ diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(.3, .59, .11))), .22); vec3 own_ = max(diffuseColor.rgb, vec3(.02)), sun_ = reflectedLight.directDiffuse / own_, sky_ = reflectedLight.indirectDiffuse / own_; reflectedLight.directDiffuse = own_ * mix(sun_, vec3(.93, 1., 1.1) * dot(sun_, vec3(.3333)), .75); reflectedLight.indirectDiffuse = own_ * mix(sky_, vec3(.95, 1., 1.08) * dot(sky_, vec3(.3333)), .6); }\n#include <aomap_fragment>');
        // A little light inside the iris.
        shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb * .1;');
      });
    } else if (m.name === 'teeth' || m.name === 'tongue' || m.name === 'mouth') {
      m.envMapIntensity = real && m.name !== 'mouth' ? 0.4 : 0.12;
      m.roughness = real && m.name !== 'mouth' ? 0.32 : 0.75; // wet
      insideMouth(o, (real && m.name === 'teeth' ? 'mix(vec3(1.06, 1.03, 1.05)' : 'mix(vec3(.5, .4, .36)') + ', vec3(.16, .075, .06), smoothstep(.006, .017, vSide))', 'outgoingLight = mix(outgoingLight, vec3(.2, .095, .075), smoothstep(.0195, .0225, vSide));'); // where the lips meet it is only a soft shade
    } else if (m.name === 'lashes' || m.name === 'brows') {
      o.castShadow = false;
      m.depthWrite = false;
      if (real) { m.color.setRGB(0.72, 0.6, 0.55); m.envMapIntensity = 0.5; } // dark, as her hair is
    } else if (m.name === 'stray') {
      o.castShadow = o.receiveShadow = false;
      patch(m, 'stray' + who.tag, shader => {
        Object.assign(shader.uniforms, { uSway: sway, uVeil: veil, uSheen: sheen, uRim: rim });
        shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 across; varying vec3 vThread; varying vec2 vThin; varying float vTall; uniform vec3 uSway; uniform float uTime;')
          .replace('#include <begin_vertex>', `#include <begin_vertex>
            float loose = smoothstep(1.53, 1.34, position.y), tip_ = 1. - min(across.y, 1.); vec2 off_ = normalize(position.xz - vec2(0., .02) + 1e-5); vTall = position.y;
            vec3 swing_ = uSway + vec3(.006, .002, .006) * (sin(uTime * 2.3 + position.x * 14. + position.y * 9.) * .5 + sin(uTime * 4.1 + position.z * 21.) * .25); swing_.xz -= off_ * min(dot(swing_.xz, off_), 0.) * smoothstep(1.42, 1.34, position.y); transformed += loose * loose * swing_ + (uSway * .06 + vec3(.0009, .0004, .0009) * sin(uTime * 2.7 + position.x * 90.)) * tip_;`)
          .replace('#include <project_vertex>', `#include <project_vertex>
            { vThread = normalize(normalMatrix * (skinMatrix * vec4(normal, 0.)).xyz); vec3 beside_ = normalize(cross(vThread, normalize(-mvPosition.xyz)) + 1e-6); float dot_ = -mvPosition.z / projectionMatrix[1][1] / 520., thick_ = .00005 * across.y, half_ = max(thick_, dot_); // never thinner than a dot, but paler
              mvPosition.xyz += beside_ * across.x * half_; gl_Position = projectionMatrix * mvPosition; vThin = vec2(across.x, thick_ / half_); }`);
        shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vThread; varying vec2 vThin; varying float vTall; uniform vec3 uRim; uniform float uVeil, uSheen;')
          .replace('#include <opaque_fragment>', `if (vTall > uVeil) discard;
            { vec3 out_ = normalize(vViewPosition), l_ = vec3(0., 1., 0.), c_ = vec3(0.);
              #if NUM_DIR_LIGHTS > 0
              l_ = directionalLights[0].direction; c_ = directionalLights[0].color;
              #endif
              float a_ = dot(vThread, normalize(out_ + l_)), glint_ = pow(max(1. - a_ * a_, 0.), 24.), through_ = pow(max(-dot(out_, l_), 0.), 4.);
              ${dark ? 'outgoingLight = vec3(.012, .0112, .011) + c_ * (.004 + .03 * glint_ + .02 * through_)' : 'outgoingLight = vec3(.1, .086, .062) * (.35 + .5 * uSheen) + c_ * vec3(1., .88, .66) * (.022 + .07 * glint_ + .08 * through_)'}; diffuseColor.a = vThin.y * .85 * smoothstep(1., .3, abs(vThin.x)); if (diffuseColor.a < .01) discard; }
            #include <opaque_fragment>`);
      });
    }
  });
}

/** How Tamsin stands: arms loose, and after a while in one of many postures (idles.js); `live`: she shifts, glances, breathes and lands as a living person does. */
export const TAMSIN_STANDS = { hang: [10.5, 12], poise: 1.7, stance: 0.066, idles: true, live: 1, lids: 0.07 };

/** Behind the lips it is dim: towards the corners, and more and more the farther back. Teeth, tongue and the hollow itself share this. */
export function insideMouth(mesh, sides = 'vec3(1.)', last = '') {
  const g = mesh.geometry, m = mesh.material;
  if (!g.boundingBox) g.computeBoundingBox();
  m.polygonOffset = true; m.polygonOffsetFactor = m.polygonOffsetUnits = 2; // seen edge-on, its slimmest triangles came out in front of the skin here and there: single dark dots round her mouth
  const front = { value: g.boundingBox.max.z + (m.name === 'tongue' ? 0.009 : 0) };
  patch(m, `${m.name}-dim${sides.length}`, shader => {
    shader.uniforms.uFront = front;
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying float vSide, vDeep; uniform float uFront;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvSide = abs(position.x); vDeep = uFront - position.z;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vSide, vDeep;')
      .replace('#include <opaque_fragment>', `outgoingLight *= ${sides} * ${m.name === 'teeth' ? 'mix(vec3(1.), vec3(.2, .13, .11), smoothstep(.008, .034, vDeep))' : m.name === 'mouth' ? 'mix(vec3(.62, .55, .52), vec3(.07, .035, .03), smoothstep(.003, .024, vDeep))' : 'mix(vec3(.85), vec3(.1, .05, .045), smoothstep(.008, .034, vDeep))'};\n${last}\n#include <opaque_fragment>`);
  });
}

/** The tongue lies in the lower jaw and goes down with it: its own shape for an open mouth hardly moves, so it takes over the way of the lower teeth. */
function jaw(model) {
  let teeth, tongue;
  model.traverse(o => { if (o.isMesh && o.material.name === 'teeth') teeth = o; if (o.isMesh && o.material.name === 'tongue') tongue = o; });
  const move = teeth?.geometry.morphAttributes.position?.[teeth.morphTargetDictionary?.open], own = tongue?.geometry.morphAttributes.position?.[tongue.morphTargetDictionary?.open];
  if (!move || !own || tongue.geometry.userData.jaw) return;
  let far = 0;
  for (let i = 1; i < move.count; i++) if (move.getY(i) < move.getY(far)) far = i;
  const at = tongue.geometry.attributes.position, dy = move.getY(far), dz = move.getZ(far), front = teeth.geometry.attributes.position.getZ(far), out = new Float32Array(at.count * 3);
  for (let i = 0; i < at.count; i++) { const k = clamp(1 - (front - at.getZ(i)) / 0.115); out[i * 3 + 1] = dy * k - 0.007 * k; out[i * 3 + 2] = dz * k * 0.8; }
  tongue.geometry.morphAttributes.position[tongue.morphTargetDictionary.open] = new THREE.BufferAttribute(out, 3);
  tongue.geometry.userData.jaw = true;
}

/** `dress` sets up the materials; `style`: how wide and long the steps are, how much the hips and arms move, how far out and how bent the arms hang, where (if anywhere) a hand may rest on her waist, how far she leans into one hip (`poise`) and how far apart her feet are (`stance`) when she stands, and how `live` she is (0: only the recorded walk and a quiet stance). */
export function createHeroine(gltf, { dress = dressUp, style = {}, seed = 0 } = {}) {
  const group = new THREE.Group(), model = gltf.scene, bone = {}, sway = { value: new THREE.Vector3() }, stride_ = { value: 0 };
  group.add(model);
  const lids = [];
  model.traverse(o => {
    if (o.isBone) bone[o.name] = o;
    if (o.morphTargetInfluences) lids.push([o, ['blink', 'open', 'smile', 'round', 'brows'].map(n => o.morphTargetDictionary[n] ?? -1)]); // by name: teeth and tongue have fewer shapes than the face
  });
  jaw(model);
  let nextBlink = 1.5 + seed % 3, blinking = 0;
  dress(model, sway, stride_);
  model.traverse(o => { if (o.isMesh) o.material.defines = { ...o.material.defines, OWN_LIGHT: '' }; });

  const { width = 0.6, step = 1, hips = 1.12, arms = 1, kick = 1, stride: run = 1, hang = [10.5, 12], idles: waits = false, live = 0, poise: rests_ = hips, stance } = style;
  const legs = createLegs(bone, { width, step, kick, stride: run, live, stance }), IS = legs.is;
  const hipsRest = bone.hips.position.clone();
  const rest = {};
  for (const s of 'LR') {
    const upper = bone[`foreArm${s}`].position.clone().normalize(), fore = bone[`hand${s}`].position.clone().normalize();
    const hinge = new THREE.Vector3().crossVectors(upper, fore).normalize();
    const middle = bone[`finger3-2${s}`].position.clone().normalize(), flat = new THREE.Vector3(s === 'L' ? -0.35 : 0.35, -1, 0), ahead = bone[`finger3-1${s}`].position.clone().normalize();
    flat.addScaledVector(ahead, -flat.dot(ahead)).normalize();
    rest[s] = { upper, fore, hinge, bent: upper.angleTo(fore), hang: along(upper, hinge, new THREE.Quaternion()).invert(), lay: along(ahead, flat, new THREE.Quaternion()).invert(), fingers: [] };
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

  const q = new THREE.Quaternion(), q2 = new THREE.Quaternion(), squat = new THREE.Quaternion(), v = new THREE.Vector3(), w = new THREE.Vector3(), place = new THREE.Vector3(), tilt = new THREE.Euler(0, 0, 0, 'YXZ');
  const state = { air: 0, lean: 0, crouch: 0, look: new THREE.Vector2(), sway: new THREE.Vector3(), swayV: new THREE.Vector3(), lag: { L: 0, R: 0 }, still: 0 };
  const lastV = new THREE.Vector3();
  const alive = { over: 1, overV: 0, up: 1, side: 0, set: 0, breath: seed, puff: 0, pitch: 0, pitchV: 0, dip: 0, dipV: 0, give: 0, fell: 0, fly: 0, legs: 0, arms: 0, wait: 2, to: [0, 0], v: [0, 0], dice: 48271 + Math.floor(seed * 1301) };
  const chance = () => (alive.dice = (alive.dice * 16807) % 2147483647) / 2147483647;
  const idles = waits ? createIdles(chance) : null, waiting = idles?.state, more = (name, axis) => idles ? idles.turn(name, axis) : 0;
  /** What a recording of steps does not hold: where her weight is, how she breathes, looks about, leans into a start and gives way as she lands. */
  function live_(dt, t, { speed, velocity, yaw, grounded, rise, ground, gaze, idle, run }) {
    const a = alive, st = state, h = Math.min(dt, 0.05), ease = k => 1 - Math.exp(-k * dt);
    // Her weight goes from one leg to the other every few seconds, never evenly; the shoulders follow the hips.
    const wave = Math.sin(t * 0.61 + 0.5) + 0.65 * Math.sin(t * 0.37 + 2) + 0.12, goal = waiting?.pose === 'hip' ? (waiting.side === 'L' ? 1 : -1) : clamp(wave * 5, -1, 1) * (1 - 0.85 * (waiting?.even || 0));
    a.overV += (12 * (goal - a.over) - 6.6 * a.overV) * h;
    a.over += a.overV * h;
    a.up += (a.over - a.up) * ease(3.2);
    // Once a leg is free she may set that foot a little differently.
    const side = a.over > 0.9 ? 1 : a.over < -0.9 ? -1 : 0;
    a.set = side && side === a.side ? a.set + dt : 0;
    if (side) a.side = side;
    if (idle > 0.99 && a.set > 0.7 && a.set - dt <= 0.7 && chance() < 0.7) legs.shuffle(side > 0 ? 'R' : 'L', 0.03 * chance() - 0.006, 0.07 * chance() - 0.025);
    // Breath: in faster than out, and deeper for a while after a run.
    a.puff += (run - a.puff) * ease(run > a.puff ? 0.16 : 0.12);
    a.breath += dt * (1.4 + 2 * a.puff);
    // Forward as she sets off, back as she stops, and forward up a stair.
    const push = grounded && dt > 1e-4 ? ((velocity.x - lastV.x) * Math.sin(yaw) + (velocity.z - lastV.z) * Math.cos(yaw)) / dt : 0, steep = legs.state.steep * legs.state.moving;
    const lean = clamp(push * 0.75, -4.5, 6) + (steep > 0 ? 9 : 3) * steep;
    a.pitchV += (64 * (lean - a.pitch) - 10.5 * a.pitchV) * h;
    a.pitch += a.pitchV * h;
    // Coming down, her knees and hips take the weight.
    if (!grounded) a.fly = a.fell = rise; // kept on the ground, so that her flying pose fades without a jump
   
    else if (a.fell < -1) { a.dipV += Math.min(-a.fell, 8) * mix(0.5, 0.3, smooth(0.5, 3, speed)); a.fell = 0; }
    a.dipV += (-100 * a.dip - 20 * a.dipV) * h;
    a.dip = Math.max(0, a.dip + a.dipV * h);
    a.give += (a.dip - a.give) * ease(11);
    const soon = !grounded && rise < 0 && ground ? (group.position.y - ground(group.position.x, group.position.z)) / -rise : 9;
    a.legs += ((grounded ? 0 : smooth(0.03, 0.17, soon)) - a.legs) * ease(grounded ? 26 : soon < 0.2 ? 20 : 10);
    // Quick looks at this and that, and a while of rest between them.
    a.wait -= dt;
    if (a.wait < 0) { a.wait = 1.5 + 3.4 * chance(); const wide = mix(10, 23, idle); if (chance() < 0.4) a.to[0] = a.to[1] = 0; else { a.to[0] = (chance() * 2 - 1) * wide; a.to[1] = (chance() * 2 - 1.1) * 6; } }
  }
  const spin = (name, x = 0, y = 0, z = 0) => bone[name].rotation.set(x * RAD, y * RAD, z * RAD, 'YXZ');
  const turned = (x, y, z, out) => out.setFromEuler(tilt.set(x * RAD, y * RAD, z * RAD));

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

  // Which way each part of her trunk faces, seen from the way she is going; a bone turns by the difference from its parent.
  const facing = { hips: new THREE.Quaternion(), spine: new THREE.Quaternion(), chest: new THREE.Quaternion(), upperChest: new THREE.Quaternion(), neck: new THREE.Quaternion(), head: new THREE.Quaternion() };
  const TRUNK = [['hips', 'pelvis'], ['spine', 'spine'], ['chest', 'chest'], ['upperChest', 'upper']];
  const parent = { spine: 'hips', chest: 'spine', upperChest: 'chest', neck: 'upperChest', head: 'neck' };

  /** Her body as it was in the recording, mixed over how she stands by `m`. */
  function walkingTrunk(m, lean, run, bent = 0) {
    const c = legs.state.centre, g = legs.gait, big = mix(0.35, 1, clamp(g.reach));
    for (const [name, part] of TRUNK) {
      const wide = name === 'hips' ? hips : 1, along_ = { hips: 0.25, spine: 0.5, chest: 0.8, upperChest: 1 }[name];
      // She holds herself straighter than the runner did.
      const forward = mix(4.5, g.lean.upper * 0.7, run) * along_ + bent * along_ + (name === 'hips' ? 3 : 0);
      turnBy(c[IS[part + 'x']] * big + forward, c[IS[part + 'y']] * big, c[IS[part + 'z']] * big * wide - lean / RAD * mix(0.55, 1, along_), facing[name]);
    }
    const lookX = state.look.y, lookY = state.look.x;
    turned(c[IS.headx] * 0.5 + lookX, c[IS.heady] * 0.5 + lookY, c[IS.headz] * 0.5 - lean / RAD * 0.3, facing.head);
    facing.neck.slerpQuaternions(facing.upperChest, facing.head, 0.45);
    bone.hips.quaternion.slerp(facing.hips, m);
    for (const name in parent) bone[name].quaternion.slerp(q.copy(facing[parent[name]]).invert().multiply(facing[name]), m);
  }

  const reach = new THREE.Vector3(), axis = new THREE.Vector3();

  const hold = { place: new THREE.Vector3(), turn: new THREE.Quaternion(), to: new THREE.Vector3(), pole: new THREE.Vector3(), knee: new THREE.Vector3(), up: new THREE.Quaternion(), low: new THREE.Quaternion(), hand: new THREE.Quaternion(), palm: new THREE.Vector3(), along: new THREE.Vector3(), at: new THREE.Vector3(), held: new THREE.Quaternion() };
  const UP = { hips: [], chest: ['spine', 'chest'], head: ['spine', 'chest', 'upperChest', 'neck', 'head'] }, restAt = {};
  for (const name in UP) { const p = restAt[name] = hipsRest.clone(); for (const part of UP[name]) p.add(bone[part].position); }
  /** Where something she carries on a bone is now, and how it has turned, as seen from her hips. */
  function carried(on, side, at, out, turn) {
    out.set(0, 0, 0); turn.identity();
    for (const part of UP[on]) { out.add(v.copy(bone[part].position).applyQuaternion(turn)); turn.multiply(bone[part].quaternion); }
    return out.add(v.set(side * at[0], at[1], at[2]).sub(restAt[on]).applyQuaternion(turn));
  }
  /** Lays a hand somewhere by `k` (see idles.js): worked out as seen from her hips, so that it stays there as she breathes and sways. */
  function layHand(side, k, hand) {
    const s = side === 'L' ? 1 : -1, r = rest[side], H = hold;
    carried(hand.on, s, hand.at, H.to, H.held);
    if (hand.then) { carried(hand.then, s, hand.at, H.at, H.turn); H.to.lerp(H.at, hand.k); H.held.slerp(H.turn, hand.k); }
    H.place.set(0, 0, 0); H.turn.identity();
    for (const name of ['spine', 'chest', 'upperChest', `clavicle${side}`]) { H.place.add(v.copy(bone[name].position).applyQuaternion(H.turn)); H.turn.multiply(bone[name].quaternion); }
    H.to.sub(H.place.add(v.copy(bone[`upperArm${side}`].position).applyQuaternion(H.turn)));
    const a = bone[`foreArm${side}`].position.length(), b = bone[`hand${side}`].position.length(), far = Math.min(H.to.length(), a + b - 0.002), way = ([x, y, z], out) => out.set(s * x, y, z).applyQuaternion(H.held);
    H.to.setLength(far);
    way(hand.elbow, H.pole); H.pole.addScaledVector(H.to, -H.pole.dot(H.to) / (far * far)).normalize();
    const on_ = (a * a - b * b + far * far) / (2 * far), off = Math.sqrt(Math.max(a * a - on_ * on_, 0));
    H.knee.copy(H.to).multiplyScalar(on_ / far).addScaledVector(H.pole, off); // the elbow
    v.copy(H.knee).normalize();
    w.copy(H.to).sub(H.knee).normalize();
    axis.crossVectors(v, w).normalize();
    along(v, axis, H.up).multiply(r.hang);
    H.low.setFromAxisAngle(r.hinge, v.angleTo(w) - r.bent);
    bone[`foreArm${side}`].quaternion.slerp(H.low, k);
    H.low.premultiply(H.up);
    way(hand.along, H.along).normalize(); // where her fingers point, and where her palm faces
    way(hand.palm, H.palm); H.palm.addScaledVector(H.along, -H.palm.dot(H.along)).normalize();
    along(H.along, H.palm, H.hand).multiply(r.lay);
    bone[`hand${side}`].quaternion.slerp(H.hand.premultiply(H.low.invert()), k);
    bone[`upperArm${side}`].quaternion.slerp(H.up.premultiply(H.turn.invert()), k);
  }

  const usually = name => mix(GAITS[legs.armGait.i].waves[name][0], GAITS[legs.armGait.i + 1].waves[name][0], legs.armGait.k);
  function walkingArm(side, m, run, dt) {
    const s = side === 'L' ? 1 : -1, r = rest[side], p = legs.sides[side][live ? 'arm' : 'pose'], big = mix(0.3, 1, clamp(legs.armGait.reach)) * arms;
    const upper = bone[`upperArm${side}`], fore = bone[`foreArm${side}`], hand = bone[`hand${side}`];
    // No two arms swing alike: one goes a little wider, and how far changes from step to step.
    const own = live ? 1 + live * ((s > 0 ? 0.07 : -0.13) + 0.08 * Math.sin(time.value * 0.83 + s) + 0.05 * Math.sin(time.value * 1.37 + 2 * s)) * (1 - 0.5 * run) : 1, usual = live ? usually('armx') : 0;
    turnBy((usual + (p[IS.armx] - usual) * own) * mix(big, 1, run), p[IS.army] * mix(0.6, 1, run) * own, p[IS.armz] * (0.8 - 0.2 * live * (1 - run)), q);
    reach.set(0, -1, 0).applyQuaternion(q);
    axis.set(-1, 0, 0).applyQuaternion(q);
    along(reach, axis, q2).multiply(r.hang);
    q.copy(facing.upperChest).multiply(bone[`clavicle${side}`].quaternion).invert().multiply(q2);
    upper.quaternion.slerp(q, m);
    const bent = p[IS.elbow] * mix(0.85, 0.92, run);
    fore.quaternion.slerp(q.setFromAxisAngle(r.hinge, bent * RAD - r.bent), m);
    // A loose wrist follows a little behind the arm.
    const lag = state.lag, swing = Math.atan2(reach.z, -reach.y), rate = clamp((swing - (lag[side + 'was'] ?? swing)) / Math.max(dt, 1e-3), -4, 4);
    lag[side + 'was'] = swing;
    lag[side] += (rate - lag[side]) * (1 - Math.exp(-10 * dt));
    hand.quaternion.multiply(q.setFromAxisAngle(r.hinge, (-lag[side] * 5 + 4) * RAD * m * (1 - run * 0.5)));
    return s;
  }

  /**
   * speed: metres a second along the ground; velocity: world velocity; yaw: facing.
   * ground: optional, the height of the ground at x, z. gaze: optional world point to look at.
   * portrait: 0 to 1, how far she tilts her head for a close-up.
   * act: for the townspeople. sit: 0 to 1; bow: degrees; L and R: where an arm goes, [forward, out, elbow, how much].
   * act.floor: kneels on the floor instead of sitting on a stool.
   * free: whether she may raise her arms as she waits (not under a scarf that lies over them).
   * seat: whether the ground is fit for sitting down when she has waited for long. stir: she is about to go: whatever she is doing, she leaves off.
   * look: optional [mouth open, smile, lips rounded, brows raised], each 0 to 1.
   */
  function update(dt, { speed, velocity, yaw, turn, grounded, rise, ground, gaze, portrait = 0, act = null, look = null, free: ease_ = true, seat = false, stir = false }) {
    const t = time.value + seed, sit = act?.sit || waiting?.sit || 0, floor = act ? act.floor : sit > 0, bow = act?.bow || 0, st = state, ease = k => 1 - Math.exp(-k * dt);
    st.air += ((grounded ? 0 : 1) - st.air) * ease(grounded ? 13 : 8);
    st.lean += (clamp(turn * speed * 0.03, -0.15, 0.15) - st.lean) * ease(5);
    const steps = legs.step(dt, { at: group.position, yaw, speed, grounded, ground: sit > 0.5 ? null : ground }) && speed > 0.3;

    if (!live) alive.legs = st.air;
    const free = (1 - st.air) * (1 - sit), m = legs.state.moving * free, idle = 1 - m - st.air * (1 - m), air = st.air;
    const run = smooth(1.75, 2.6, live ? legs.state.easy : legs.state.pace) * legs.state.moving;
    if (live) live_(dt, t, { speed, velocity, yaw, grounded, rise, ground, gaze, idle, run });
    const breath = live ? Math.sin(alive.breath + 0.4 * Math.sin(alive.breath)) * (1.5 + 0.2 * Math.sin(t * 0.11) + 1.1 * alive.puff) : Math.sin(t * 1.55);
    const shift = live ? 0.9 * Math.sin(t * 0.71) + 0.6 * Math.sin(t * 1.13 + 1) : Math.sin(t * 0.33);
    // Standing, she rests on one leg, that hip high and the shoulder above it low, and changes over now and then: 1 on the left, -1 on the right.
    const over = clamp((Math.sin(t * 0.19 + 0.5) + 0.3) * 6, -1, 1), even = k => k * (k < 0 ? 0.72 : 1), on = live ? even(alive.over) : over * (1.5 - 0.5 * over * over) * (over < 0 ? 0.72 : 1), poise = rests_ * free * (1 - 0.55 * portrait) * (act ? 0.5 : 1), lie = on * poise, high = live ? even(alive.up) * poise : lie;
    const pitch = live * (alive.pitch + 170 * alive.give) * (1 - sit) * (act ? 0 : 1), about = live * st.look.x * 0.16 * idle * (1 - 0.7 * portrait); // her shoulders turn a little with a look

    // After a while of standing she takes up a posture, and later another.
    if (idles) { st.still = !act && !stir && grounded && idle > 0.98 && portrait < 0.5 ? st.still + dt : 0; idles.update(dt, st.still, on, !ease_, seat); }

    // Standing, sitting and jumping: the trunk.
    spin('hips', -5 * sit + bow * 0.4 + 0.3 * pitch, 4 * lie, (4 + 1.2 * live) * lie + shift * 0.5 * (1 - sit) + more('hips', 2));
    spin('spine', (live ? mix(-7, 9, smooth(2.6, -2.4, alive.fly)) : -6) * air + 7 * sit + bow * 0.3 + 0.35 * pitch + more('spine', 0), about * 0.3 + more('spine', 1), -3.1 * lie - shift * 0.4 + more('spine', 2));
    spin('chest', breath * 0.5 + bow * 0.3 + 0.2 * pitch + more('chest', 0), -2.4 * high + about * 0.3 + more('chest', 1), -2.2 * high - shift * 0.4 + more('chest', 2));
    spin('upperChest', -breath * 0.7 - 1.6 * poise + 0.15 * pitch + more('upperChest', 0), -2.4 * high + about * 0.4 + more('upperChest', 1), -1.1 * high + more('upperChest', 2));

    // Her head stays level and drifts towards whatever has her attention.
    let lookY = Math.sin(t * 0.21) * mix(16, 7, m) * smooth(-0.2, 0.7, Math.sin(t * 0.13 + 1)), lookX = Math.sin(t * 0.17 + 2) * mix(4, 2, m);
    if (live) { lookY = alive.to[0]; lookX = alive.to[1]; }
    if (waiting?.eyes) { lookY = waiting.eyes[0] * (waiting.side === 'L' ? 1 : -1); lookX = waiting.eyes[1]; } else if (waiting?.seek) { lookY = 34 * Math.sin((waiting.age - 1) * 0.75) * waiting.seek; lookX = -3; } // she searches the distance
    if (gaze && !waiting?.eyes && !waiting?.seek) {
      v.copy(gaze).sub(group.position).applyAxisAngle(Y, -yaw);
      lookY = clamp(Math.atan2(v.x, v.z) / RAD, -58, 58);
      lookX = clamp(-Math.atan2(v.y - 1.5 + 0.7 * (waiting?.sit || 0), Math.hypot(v.x, v.z)) / RAD, -24, 24);
    } else lookY += clamp(turn * 9, -22, 22) * m; // looks into a turn
    if (live) { // a head sets off and comes to rest softly
      const h = Math.min(dt, 0.05), v2 = alive.v;
      v2[0] += (40 * (lookY - st.look.x) - 12.6 * v2[0]) * h; st.look.x += v2[0] * h;
      v2[1] += (40 * (lookX - st.look.y) - 12.6 * v2[1]) * h; st.look.y += v2[1] * h;
    } else {
      st.look.x += (lookY - st.look.x) * ease(4);
      st.look.y += (lookX - st.look.y) * ease(4);
    }
    spin('neck', st.look.y * 0.4 - bow * 0.3 + 0.8 * poise - 0.4 * pitch + more('neck', 0), st.look.x * 0.4 - about * 0.5 + more('neck', 1), 1.1 * high - 2.5 * portrait + more('neck', 2));
    spin('head', st.look.y * 0.6 + 1.5 * idle + (live ? 0.6 : 3.5) * portrait - 0.35 * pitch + more('head', 0), st.look.x * 0.6 - about * 0.5 + more('head', 1), 0.7 * high + shift * 0.7 + about * 0.35 - 6 * portrait + more('head', 2));
    walkingTrunk(m, st.lean, run, pitch);
    // Her arms take up the swing with her steps, but when she stops they come to rest later than she does.
    alive.arms = live ? Math.min(free, alive.arms + (m - alive.arms) * ease(m > alive.arms ? 14 : 5.5)) : m;
    if (alive.arms < 2e-3) alive.arms = 0;
    const mArm = alive.arms, lead = Math.abs(legs.state.land % 1) < 0.25 ? 1 : -1, leaps = smooth(0.6, 2.6, speed), rising = clamp(alive.fly / 4.7, -1, 1);

    for (const side of 'LR') {
      const s = side === 'L' ? 1 : -1, p = legs.sides[side].pose;
      const loose = (0.5 - 0.5 * s * on) * poise; // the arm over her resting leg hangs a little forward and bent
      const flies = live ? mix(mix(10, 26, smooth(-0.8, 0.6, rising)), s === lead ? -26 : 34, leaps) : side === 'L' ? -18 : 26; // the arm across from the leading leg goes forward
      const swing = (0.5 + 4.5 * loose) * idle + flies * air;
      const [forward, out, elbow, held] = act?.[side] || [0, 0, 0, 0], laid = waiting?.hands[side], rests = laid ? smooth(0, 1, waiting.much[side]) * idle : 0;
      if (live) { // the shoulder goes with its arm, forward and back, and up with her breath; the recordings do not hold this
        const fore = (usually('armx') - legs.sides[side].arm[IS.armx]) * mArm;
        spin(`clavicle${side}`, 0, -s * clamp(fore * 0.26, -5, 5), s * (-7 + breath * 0.9 + 0.07 * Math.abs(fore) + 4 * air + 50 * alive.give + (laid?.lift || 0) * rests));
      } else spin(`clavicle${side}`, 0, p[IS.shouldery] * 0.6 * m, s * (-7 + breath * 0.5 * idle) + p[IS.shoulderz] * 0.6 * m);
      arm(side, mix(swing, forward, held), mix(hang[0] + 3.2 * s * lie * idle + (live ? mix(18, 32, smooth(0.5, -0.8, rising)) + 60 * alive.give : 26) * air + breath * 0.4 + live * 150 * alive.give * (1 - air), out, held), mix((hang[1] + 11 * loose) * idle + 46 * air, elbow, held));
      if (mArm > 0) walkingArm(side, mArm * (1 - held), run, dt);
      if (rests > 0) layHand(side, rests, laid);
      const curl = mix(mix(20, live ? 42 : 46, run * m) + breath * (live ? 0.5 : 1.2), laid?.curl || 0, rests), trail = live * state.lag[side] * mArm * 5, loosely = live * (1 - rests) * (1 - 0.6 * run);
      for (const { b, f, k, axis, gather } of rest[side].fingers) {
        // Each finger has its own way, a little open or closed as time goes by, and trails behind the swinging hand.
        const own = loosely ? loosely * ((f === 2 ? -5 : f === 5 ? 3 : 0) + s * 1.5 + 4 * Math.sin(t * (0.31 + 0.07 * f) + f * 1.9 + s * 1.3) + trail * (0.5 + 0.14 * f)) * (f === 1 ? 0.5 : 1) : 0;
        b.quaternion.setFromAxisAngle(axis, (f === 1 ? curl * 0.35 + own : (curl + own) * (0.7 + f * 0.12) * (k === 1 ? 0.75 : 1)) * RAD).premultiply(gather);
      }
    }

    // Hips and legs. Standing, her hips are over the leg that carries her.
    group.rotation.set(0, yaw, 0);
    model.position.set(0, 0, 0);
    legs.sway(place);
    place.x -= Math.sin(st.lean) * place.y * 0.35;
    v.set((0.03 + 0.012 * live) * lie + shift * 0.003, legs.stand + 0.01 * poise - 0.003, 0.012 - 0.018 * lie + live * 0.004 * Math.sin(t * 0.83 + 2));
    place.lerpVectors(v, place, legs.state.moving);
    place.y -= live * alive.dip; place.z -= live * alive.dip * 0.35 * idle; // the knees give, the hips go back
    legs.bend(dt, group.position, yaw, place);
    const ride = act?.astride || 0, kneels = !act && waiting?.legs ? sit : 0, sinks = smooth(0, 0.55, kneels), turns = smooth(0.42, 1, kneels), loose = Math.max(alive.legs, kneels ? sinks : sit, ride); // sitting down she first bends her knees over her feet, then goes over to one side
    if (loose > 0.001) { // sitting or in the air, the legs follow the body instead of the ground
      bone.hips.position.lerp(v.copy(hipsRest), loose);
      bone.hips.position.z -= 0.17 * sinks;
      for (const side of 'LR') {
        const s = side === 'L' ? 1 : -1, left = side === 'L';
        const pose = (name, x, y = 0, z = 0) => bone[name + side].quaternion.slerp(turned(x, y, z, q), loose);
        if (act?.hang > 0 && !sit) { pose('thigh', left ? 6 : 15, s * 2); pose('shin', left ? 16 : 34); pose('foot', 38); continue; } // hanging from her hands, legs trailing
        if (ride) { pose('thigh', -62, s * 6, s * 30); pose('shin', 72); pose('foot', 4); continue; } // astride a broad back
        if (!act && waiting?.legs) { // on the ground, legs to one side
          const [raised, about_, out_, knee, foot] = waiting.legs[side === waiting.side ? 0 : 1], w_ = waiting.side === 'L' ? 1 : -1;
          turned(-raised, 0, 0, q2).premultiply(q.setFromAxisAngle(Y, w_ * out_ * RAD)).multiply(q.setFromAxisAngle(Y, w_ * about_ * RAD));
          turned(-86, s * 2, 0, squat).slerp(q2, turns);
          bone[`thigh${side}`].quaternion.slerp(squat, loose); pose('shin', mix(118, knee, turns)); pose('foot', mix(-27, foot, turns));
          continue;
        }
        if (floor) { pose('thigh', -80, s * 7); pose('shin', 150); pose('foot', 42); continue; } // on the heels
        if (live && !sit) { // off the ground: a push, a tuck, and legs that reach for the ground again
          const ahead = s === lead, up = smooth(0.25, 1, rising), down = smooth(0.1, -0.75, rising), way = (a, b, c) => mix(mix(b, a, up), c, down);
          pose('thigh', mix(ahead ? way(-10, -36, -20) : way(-3, -27, -13), ahead ? way(-46, -50, -30) : way(20, 8, 2), leaps), s * 3);
          pose('shin', mix(ahead ? way(16, 60, 32) : way(10, 50, 25), ahead ? way(70, 56, 20) : way(18, 46, 42), leaps));
          pose('foot', mix(way(38, 24, 10), ahead ? way(18, 10, -2) : way(36, 26, 16), leaps));
          continue;
        }
        pose('thigh', sit ? (left ? -87 : -84) : (left ? -42 : 4), sit ? s * 9 : 0);
        pose('shin', sit ? (left ? 78 : 88) : (left ? 62 : 30));
        pose('foot', sit ? (left ? 9 : -4) : 22);
      }
      if (ride) model.position.y = (act.seat - hipsRest.y + 0.1) * ride;
      if (sit) { // rest the lower foot on the ground
        group.updateMatrixWorld(true);
        let low = 1e9;
        for (const side of 'LR') low = Math.min(low, bone[`foot${side}`].localToWorld(v.set(0, -0.078, -0.045)).y, bone[`toe${side}`].localToWorld(v.set(0, -0.034, 0.055)).y);
        if (floor) for (const side of 'LR') low = Math.min(low, bone[`shin${side}`].getWorldPosition(v).y - 0.055, bone[`foot${side}`].getWorldPosition(v).y - 0.045);
        const soles = low;
        if (!act) { low = bone.hips.getWorldPosition(v).y - 0.105; for (const side of 'LR') low = Math.min(low, bone[`shin${side}`].getWorldPosition(v).y - 0.045, bone[`foot${side}`].getWorldPosition(v).y - 0.036, bone[`toe${side}`].getWorldPosition(v).y - 0.034); } // on the ground nothing stands on its sole
        model.position.y = kneels ? (group.position.y - mix(Math.min(low, soles), low, turns)) * smooth(0, 0.16, kneels) : (group.position.y - low) * sit;
      }
    }
    stride_.value = mix(legs.stride, bone.thighR.rotation.x - bone.thighL.rotation.x, loose);
    st.crouch += ((grounded || live || rise > 0 ? 0 : -0.02) - st.crouch) * ease(12);
    model.position.y += st.crouch;

    nextBlink -= dt;
    if (nextBlink < 0) {
      blinking = 0.2;
      nextBlink = Math.random() < 0.15 ? 0.28 : 2.2 + Math.random() * 3.6;
    }
    blinking = Math.max(0, blinking - dt);
    const shut = mix(style.lids ?? 0, 1, Math.sin(Math.min(1, blinking / 0.2) * Math.PI)); // `lids`: how low they rest
    for (const [o, at] of lids) {
      if (at[0] >= 0) o.morphTargetInfluences[at[0]] = shut * (o.material.name === 'lashes' ? 1.04 : 1.17); // the lid goes on until it meets the other; its lashes lie along that edge
      if (look) for (let n = 0; n < 4; n++) if (at[n + 1] >= 0) o.morphTargetInfluences[at[n + 1]] = look[n];
    }

    // Hair trails behind changes in speed, like a soft spring.
    v.copy(velocity).sub(lastV).divideScalar(Math.max(dt, 1e-3)).clampLength(0, 30);
    lastV.copy(velocity);
    v.multiplyScalar(-0.0022).addScaledVector(velocity, -0.0085);
    v.y = clamp(-rise * 0.012, -0.03, 0.07) + mix(0.004, 0.012, run) * m * Math.sin(legs.state.phase * 2 * TAU);
    v.x += wind.value.x * 0.006;
    v.applyAxisAngle(Y, -yaw);
    const h = Math.min(dt, 0.033);
    st.swayV.addScaledVector(w.copy(v).sub(st.sway), 90 * h).multiplyScalar(Math.exp(-7 * h));
    st.sway.addScaledVector(st.swayV, h).clampLength(0, 0.1);
    sway.value.copy(st.sway);
    return steps;
  }

  return { group, bone, update, legs, idles, head: out => bone.head.getWorldPosition(out) };
}
