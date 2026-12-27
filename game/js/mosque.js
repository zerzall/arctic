// The mosque of Highbough, on the crown of a cut tree above the clouds: white walls clad in carved wood. A tall gate where the bridge
// arrives, a court with a fountain, steps up to a stone terrace, and there an eight-sided hall under
// one great turquoise dome, with an arcade round it and four minarets. Its carved doors are in gates.js.
//
// The words on it are real ones: "In the name of God, the Most Gracious, the Most Merciful" over the
// door and the niche, "Enter it in peace, safe" (15:46) on the gate, and the first and the 112th
// chapter in the open books. Keep them whole, the right way round, and off the floor. What stands inside is in prayerhall.js.
import * as THREE from 'three';
import { hallTurn, litHall, patch, thins, NOISE_GLSL } from './shading.js';
import { basinWater, threads } from './fountain.js';
import { addSolid, mix, random } from './world.js';
import { TERRACE } from './decks.js';
import { LOW, PRAYER, TALL } from './prayer.js';
import { ornaments, painted, star } from './ornament.js';
import { LAID, tilework } from './tilework.js';
import { inscribe, room } from './calligraphy.js';
import { vec } from './kit.js';
import { wares } from './ware.js';
import { slack } from './light.js';

const TAU = Math.PI * 2;
const HONEY = [1.3, 1.15, 0.95], REDWOOD = [0.95, 0.62, 0.46];
const PLASTER = [0.8, 0.7, 0.56], PALE = [0.88, 0.79, 0.65], SHADE = [0.62, 0.54, 0.45], TURQUOISE = [0.07, 0.72, 0.7], COBALT = [0.05, 0.16, 0.5], GOLD = [1, 0.72, 0.3], WHITE = [1, 1, 1], WOOD = [1.7, 1.2, 0.8], WALNUT = [0.42, 0.33, 0.29], ROSE = [0.72, 0.4, 0.3];
const shaded = (c, k) => [c[0] * k, c[1] * k, c[2] * k];

// -- its materials, painted here ------------------------------------------------------------------


/**
 * Carved wood, drawn twice over: its colours, and how high each part stands. It repeats on every side.
 * draw gets `all(shape, colour, height)`, where shape draws itself on the canvas it is given.
 */
function carving(size, seed, draw) {
  const rnd = random(seed), [skin, rise] = [0, 1].map(() => { const c = document.createElement('canvas'); c.width = c.height = size; return c.getContext('2d'); }), k = size / 1024;
  for (const c of [skin, rise]) c.scale(k, k);
  const all = (shape, colour, high) => { for (const [c, ink] of [[skin, colour], [rise, `rgb(${high},${high},${high})`]]) { c.fillStyle = c.strokeStyle = ink; c.lineJoin = 'round'; c.lineCap = 'round'; shape(c); } };
  draw(all, rnd);
  for (let i = 0; i < 1500; i++) { // the grain, over everything
    const x = rnd() * 1024, y = rnd() * 1024, long = 80 + rnd() * 300, sway = (rnd() - 0.5) * 9;
    skin.strokeStyle = rnd() < 0.6 ? 'rgba(14,5,1,.13)' : 'rgba(255,200,130,.07)';
    skin.lineWidth = 1 + rnd() * 2;
    for (const d of [0, -1024]) { skin.beginPath(); skin.moveTo(x, y + d); skin.quadraticCurveTo(x + sway, y + d + long / 2, x, y + d + long); skin.stroke(); }
  }
  return [skin, rise].map((c, i) => { const map = new THREE.CanvasTexture(c.canvas); map.wrapS = map.wrapT = THREE.RepeatWrapping; map.anisotropy = 8; if (!i) map.colorSpace = THREE.SRGBColorSpace; return map; });
}
const filled = path => c => { path(c); c.fill(); }, drawn = (path, w) => c => { path(c); c.lineWidth = w; c.stroke(); };
/** A strap that stands up from the ground: its shaded edge, its face, and the light along its ridge. */
const strap = (all, path, w) => { all(drawn(path, w + 12), '#2b1407', 45); all(drawn(path, w), '#b87a42', 200); all(drawn(path, w * 0.35), '#e2ab69', 240); };

/** Stars and crosses, joined of cedar, walnut, maple and pear, with straps between them. */
const starWood = () => carving(1024, 12, all => {
  const s = 512, at = (x, y, r, notch) => c => star(c, x, y, r, notch);
  all(c => c.fillRect(0, 0, 1024, 1024), '#8a5128', 120);
  for (let j = -1; j < 3; j++) for (let i = -1; i < 3; i++) {
    const x = (i + 0.5) * s, y = (j + 0.5) * s, odd = (i + j) % 2;
    all(filled(at(x + s / 2, y + s / 2, s * 0.2, 0.55)), '#4a2410', 80);
    all(filled(at(x + s / 2, y + s / 2, s * 0.13, 0.55)), '#e0b070', 190);
    all(filled(at(x, y, s * 0.485)), odd ? '#5a2c13' : '#74401d', 90);
    strap(all, at(x, y, s * 0.47), 15);
    for (let k = 0; k < 8; k++) { const a = (k + 0.5) / 8 * TAU; all(filled(at(x + Math.cos(a) * s * 0.335, y + Math.sin(a) * s * 0.335, s * 0.05, 0.6)), '#d9a560', 175); }
    strap(all, at(x, y, s * 0.27), 12);
    all(filled(at(x, y, s * 0.245)), odd ? '#c98d4e' : '#9b5a2a', 150);
    for (let k = 0; k < 16; k++) { const a = k / 16 * TAU; all(drawn(c => { c.beginPath(); c.moveTo(x + Math.cos(a) * s * 0.1, y + Math.sin(a) * s * 0.1); c.lineTo(x + Math.cos(a) * s * 0.19, y + Math.sin(a) * s * 0.19); }, 7), '#5a2e14', 95); }
    all(filled(at(x, y, s * 0.085)), '#2a1208', 90);
    all(filled(at(x, y, s * 0.05)), '#efca8c', 220);
  }
});
/** Leaves on stems that cross and cross again, cut deep into the board. */
const vineWood = () => carving(1024, 31, all => {
  const n = 4, w = 1024 / n, h = 512;
  all(c => c.fillRect(0, 0, 1024, 1024), '#4b2611', 40);
  const leaf = (x, y, a, l, fat) => c => { const u = Math.cos(a), v = Math.sin(a), p = (f, g) => [x + u * l * f - v * l * g, y + v * l * f + u * l * g]; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(...p(0.45, fat), ...p(1, 0.06)); c.quadraticCurveTo(...p(0.5, -fat * 0.75), x, y); };
  for (let j = -1; j < 3; j++) for (let i = -1; i <= n; i++) for (const half of [0, 1]) {
    const x = (i + 0.5 + half / 2) * w, y = (j + 0.5 + half / 2) * h; // the heart of an almond
    for (const a of [-1.2, -0.6, 0, 0.6, 1.2]) all(filled(leaf(x, y + 48, -Math.PI / 2 + a, 128 - Math.abs(a) * 34, 0.36)), a ? '#a4652f' : '#c98a49', a ? 165 : 200);
    for (const a of [-1.2, -0.6, 0, 0.6, 1.2]) all(drawn(c => { const q = -Math.PI / 2 + a, l = 92 - Math.abs(a) * 24; c.beginPath(); c.moveTo(x, y + 48); c.lineTo(x + Math.cos(q) * l, y + 48 + Math.sin(q) * l); }, 5), '#5a2e14', 110);
    for (const s of [-1, 1]) all(filled(leaf(x, y + 62, Math.PI / 2 + s * 0.75, 74, 0.4)), '#a4652f', 160);
    all(filled(c => { c.beginPath(); c.arc(x, y + 52, 17, 0, TAU); }), '#e9bd7c', 230);
  }
  for (let i = -1; i <= n; i++) for (const s of [-1, 1]) strap(all, c => { c.beginPath(); for (let k = -4; k <= 68; k++) { const y = k / 64 * 1024, x = (i + 0.5) * w + s * w / 2 * Math.cos(y / h * TAU); if (k === -4) c.moveTo(x, y); else c.lineTo(x, y); } }, 13);
});
/** Plain planed boards, oiled till they shine. */
const plainWood = () => carving(512, 77, (all, rnd) => {
  all(c => c.fillRect(0, 0, 1024, 1024), '#b98352', 150);
  // Broad bands that wander, dark late wood between them, and here and there a flame where the saw met the heart.
  const vein = (x, w, sway, turn, slip) => c => { for (const d of [-1024, 0, 1024]) { c.beginPath(); for (let j = 0; j <= 16; j++) { const y = j / 16 * 1024, q = y / 1024 * TAU; c[j ? 'lineTo' : 'moveTo'](x + d + Math.sin(q * turn + slip) * sway + Math.sin(q * 3 + slip * 2.3) * sway * 0.35, y); } c.lineWidth = w; c.stroke(); } };
  for (let i = 0; i < 46; i++) { const dark = rnd() < 0.5; all(vein(rnd() * 1024, 8 + rnd() * 46, 4 + rnd() * 12, 1 + (rnd() < 0.4), rnd() * 6.3), dark ? 'rgba(112,64,32,.13)' : 'rgba(220,166,108,.12)', dark ? 143 : 154); }
  for (let i = 0; i < 64; i++) all(vein(rnd() * 1024, 1.2 + rnd() * 3.2, 4 + rnd() * 12, 1 + (rnd() < 0.4), rnd() * 6.3), 'rgba(74,36,14,.2)', 136);
  for (let i = 0; i < 5; i++) { const x = 90 + i * 205 + rnd() * 60, y = rnd() * 1024, wide = 34 + rnd() * 26, long = 330 + rnd() * 240; for (let k = 0; k < 7; k++) all(c => { for (const d of [-1024, 0, 1024]) { const w = wide * (k + 1) / 7, h = long * (0.42 + 0.58 * k / 6); c.beginPath(); c.moveTo(x - w, y + d + h); c.bezierCurveTo(x - w * 0.9, y + d + h * 0.2, x - w * 0.3, y + d - h * 0.12, x, y + d - h * 0.16); c.bezierCurveTo(x + w * 0.3, y + d - h * 0.12, x + w * 0.9, y + d + h * 0.2, x + w, y + d + h); c.lineWidth = 2 + k % 3; c.stroke(); } }, 'rgba(86,44,18,.17)', 138); }
});
/** Shingles with rounded ends, laid like the scales of a fish: tinted by whatever wears them. */
const shingles = () => painted(512, 512, (c, w) => {
  const n = 8, s = w / n, rnd = random(5);
  c.fillStyle = '#4c5458';
  c.fillRect(0, 0, w, w);
  for (let j = -1; j <= n; j++) for (let i = -1; i <= n; i++) {
    const tint = random(9 + (i + n) % n + ((j + n) % n) * 31)(), k = 178 + tint * 70, x = (i + (j & 1) / 2) * s, y = j * s;
    c.fillStyle = 'rgba(20,28,32,.55)'; c.beginPath(); c.moveTo(x + 1, y); c.lineTo(x + 1, y + s * 0.75); c.quadraticCurveTo(x + s / 2, y + s * 1.5, x + s - 1, y + s * 0.75); c.lineTo(x + s - 1, y); c.fill();
    c.fillStyle = `rgb(${k},${k},${k})`; c.beginPath(); c.moveTo(x + 3, y); c.lineTo(x + 3, y + s * 0.68); c.quadraticCurveTo(x + s / 2, y + s * 1.36, x + s - 3, y + s * 0.68); c.lineTo(x + s - 3, y); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.16)'; c.lineWidth = 2; c.stroke();
  }
  for (let i = 0; i < 700; i++) { c.fillStyle = `rgba(${rnd() < 0.5 ? '255,255,255' : '0,15,25'},.06)`; c.fillRect(rnd() * w, rnd() * w, 2, 8 + rnd() * 26); }
});
/** Lamplight behind a pierced screen. */
/** The pages of the open books, on one picture: each one's place on it, in pixels from the top left. */
const WORDS = { first: [0, 0, 255, 340], last: [257, 0, 255, 340] };
const script = () => painted(512, 340, c => {
  const face = '"Geeza Pro", "Noto Naskh Arabic", Amiri, "Traditional Arabic", "DejaVu Sans", serif';
  c.direction = 'rtl';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  const write = (text, x, y, wide, size) => { c.font = `700 ${size}px ${face}`; const w = c.measureText(text).width; if (w > wide) c.font = `700 ${size * wide / w}px ${face}`; c.fillText(text, x, y); };
  const pages = { first: ['\u0628\u0633\u0645 \u0627\u0644\u0644\u0647 \u0627\u0644\u0631\u062d\u0645\u0646 \u0627\u0644\u0631\u062d\u064a\u0645', '\u0627\u0644\u062d\u0645\u062f \u0644\u0644\u0647 \u0631\u0628 \u0627\u0644\u0639\u0627\u0644\u0645\u064a\u0646', '\u0627\u0644\u0631\u062d\u0645\u0646 \u0627\u0644\u0631\u062d\u064a\u0645', '\u0645\u0627\u0644\u0643 \u064a\u0648\u0645 \u0627\u0644\u062f\u064a\u0646', '\u0625\u064a\u0627\u0643 \u0646\u0639\u0628\u062f \u0648\u0625\u064a\u0627\u0643 \u0646\u0633\u062a\u0639\u064a\u0646', '\u0627\u0647\u062f\u0646\u0627 \u0627\u0644\u0635\u0631\u0627\u0637 \u0627\u0644\u0645\u0633\u062a\u0642\u064a\u0645', '\u0635\u0631\u0627\u0637 \u0627\u0644\u0630\u064a\u0646 \u0623\u0646\u0639\u0645\u062a \u0639\u0644\u064a\u0647\u0645', '\u063a\u064a\u0631 \u0627\u0644\u0645\u063a\u0636\u0648\u0628 \u0639\u0644\u064a\u0647\u0645 \u0648\u0644\u0627 \u0627\u0644\u0636\u0627\u0644\u064a\u0646'],
    last: ['\u0628\u0633\u0645 \u0627\u0644\u0644\u0647 \u0627\u0644\u0631\u062d\u0645\u0646 \u0627\u0644\u0631\u062d\u064a\u0645', '\u0642\u0644 \u0647\u0648 \u0627\u0644\u0644\u0647 \u0623\u062d\u062f', '\u0627\u0644\u0644\u0647 \u0627\u0644\u0635\u0645\u062f', '\u0644\u0645 \u064a\u0644\u062f \u0648\u0644\u0645 \u064a\u0648\u0644\u062f', '\u0648\u0644\u0645 \u064a\u0643\u0646 \u0644\u0647 \u0643\u0641\u0648\u0627 \u0623\u062d\u062f'] };
  for (const [key, lines] of Object.entries(pages)) {
    const [x, y, w, h] = WORDS[key], gap = Math.min(34, (h - 70) / lines.length);
    c.fillStyle = '#f7efda'; c.fillRect(x, y, w, h);
    c.strokeStyle = '#14607a'; c.lineWidth = 9; c.strokeRect(x + 13, y + 13, w - 26, h - 26);
    c.strokeStyle = '#c79a3e'; c.lineWidth = 3; c.strokeRect(x + 21, y + 21, w - 42, h - 42);
    lines.forEach((text, i) => { c.fillStyle = i ? '#201a14' : '#14607a'; write(text, x + w / 2, y + h / 2 + (i - (lines.length - 1) / 2) * gap, w - 60, 24); });
  }
});

export const HOLY = ['stone', 'tile', 'glaze', 'gold', 'screen', 'carpet', 'script', 'carved', 'cedar', 'marble', 'inlay', 'lapis', 'vault', ...LAID];
export function mosqueMaterials(fine = 1) {
  const standard = extra => new THREE.MeshStandardMaterial({ vertexColors: true, ...extra });
  const [stars_, starsHigh] = starWood(), [vine, vineHigh] = vineWood(), [plain, plainHigh] = plainWood();
  const warm = shader => { // the green light by day would take the red out of the wood
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uDusk;').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= mix(vec3(1.5, 1.04, .84), vec3(1.), uDusk);')
      .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.directSpecular *= 1. - .82 * smoothstep(.85, .97, (vec4(normalize(vNormal), 0.) * viewMatrix).y * faceDirection); // wood laid in a floor is walked dull')
      // Out in the open sun it turns the colour of honey, not of oranges.
      .replace('#include <opaque_fragment>', '{ float l = dot(outgoingLight, vec3(.32, .55, .13)), lit = smoothstep(.22, .75, l) * (1. - .7 * uDusk); outgoingLight = mix(outgoingLight, l * vec3(1.42, .93, .56), .5 * lit) * (1. - .2 * lit); }\n#include <opaque_fragment>');
  };
  const mats = {
    ...ornaments(), ...tilework(fine < 1 ? 0.5 : 1),
    stone: wares(patch(standard({ roughness: 0.82 }), 'plaster', shader => {
      thins(shader);
      shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = position;');
      // Lime laid on by hand: sweeps of the trowel, a grain of sand, a hair crack here and there, and years of weather.
      shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vAt; uniform float uDusk;\n${NOISE_GLSL}
          float sweeps(vec2 p){ vec2 q = p + (vec2(vnoise(p * .7 + 3.), vnoise(p * .7 + 17.)) - .5) * 2.4; q = mat2(.8, .6, -.6, .8) * q; return vnoise(vec2(q.x * 1.3, q.y * 6.5)) * .7 + vnoise(vec2(q.x * 3.7 + 5., q.y * 15.)) * .3; }
          // Sand: grains laid three ways over each other, so that no rows of them show.
          float grit(vec2 p){ vec2 i = floor(p), f = p - i; f = f * f * (3. - 2. * f); vec4 q = vec4(i, i + 1.); vec3 a; float h[4]; for (int k = 0; k < 4; k++) { vec2 c = vec2((k & 1) == 0 ? q.x : q.z, k < 2 ? q.y : q.w); a = fract(vec3(c.xyx) * .1031); a += dot(a, a.yzx + 33.33); h[k] = fract((a.x + a.y) * a.z); } return mix(mix(h[0], h[1], f.x), mix(h[2], h[3], f.x), f.y); }
          float sand(vec2 p){ return (grit(mat2(.8, .6, -.6, .8) * p * 83.) + grit(mat2(.28, .96, -.96, .28) * p * 107. + 31.) + grit(mat2(-.6, .8, -.8, -.6) * p * 149. + 57.)) / 3.; }
          float lime(vec2 p, float near_){ return sweeps(p) * .0055 + (near_ > 0. ? sand(p) * .0021 * near_ : 0.); }
          vec2 onWall = vec2(0.); float sandy = 0., nearBy = 0.;`)
        .replace('#include <color_fragment>', `#include <color_fragment>
          diffuseColor.rgb *= mix(vec3(1.35, 1.07, 1.), vec3(1.), uDusk); // the light under the leaves is green: lime wash stays white in it
          vec3 facing = abs(cross(dFdx(vAt), dFdy(vAt)));
          onWall = facing.y > max(facing.x, facing.z) ? vAt.xz : facing.x > facing.z ? vAt.zy : vAt.xy; // laid flat on each wall, so it never draws out into stripes
          float pixel = length(fwidth(vAt)), upright = step(facing.y, max(facing.x, facing.z)); sandy = 1. - smoothstep(.002, .008, pixel); nearBy = 1. - smoothstep(9., 22., length(vViewPosition));
          vec2 lean = mat2(.8, .6, -.6, .8) * onWall; float worn = fbm2(lean * .7 + vec2(vnoise(lean * 1.9), vnoise(lean * 1.9 + 9.)) * .7), sweep = sweeps(onWall);
          float runs = smoothstep(.5, .95, vnoise(vec2(onWall.x * 4.3 + 7., onWall.y * .4)) * .7 + vnoise(vec2(onWall.x * 13., onWall.y * .9 + 3.)) * .3) * upright; // where rain runs down
          diffuseColor.rgb *= (.8 + .3 * worn + .07 * (sweep - .5)) * (1. - .16 * runs) * mix(vec3(1.), vec3(1.035, .995, .93), smoothstep(.35, .7, vnoise(lean * .45 + 21.)));
          float ridge = vnoise(lean * .9 + vec2(vnoise(lean * 5.), vnoise(lean * 5. + 40.)) * .5) - .5, vein = abs(ridge) / max(length(vec2(dFdx(ridge), dFdy(ridge))) / max(pixel, 1e-5), .35); // metres from a hair crack
          if (sandy > 0.) {
            diffuseColor.rgb *= 1. + (sand(onWall) - .5) * .3 * sandy;
            diffuseColor.rgb *= 1. - .42 * sandy * (1. - smoothstep(.0005, .0016 + pixel * .6, vein)) * smoothstep(.56, .68, vnoise(lean * .55 + 5.));
          }`)
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
          { vec2 wx = dFdx(onWall), wy = dFdy(onWall); vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition);
            if (nearBy > 0.) { float h = lime(onWall, sandy); vec3 r1 = cross(py, normal), r2 = cross(normal, px); float det = dot(px, r1);
              vec3 slope = sign(det) * ((lime(onWall + wx, sandy) - h) * r1 + (lime(onWall + wy, sandy) - h) * r2); normal = normalize(abs(det) * normal - slope * nearBy * faceDirection); } }`);
    })),
    tile: patch(standard({ map: stars_, bumpMap: starsHigh, bumpScale: 2.4, roughness: 0.55, color: new THREE.Color(1.75, 1.95, 2.05) }), 'tile', warm), // stars of joined wood
    carved: patch(standard({ map: vine, bumpMap: vineHigh, bumpScale: 2.6, roughness: 0.6, color: new THREE.Color(1.7, 1.9, 2.0) }), 'carved', warm),
    cedar: patch(standard({ map: plain, bumpMap: plainHigh, bumpScale: 0.8, roughness: 0.5, color: new THREE.Color(1, 1.12, 1.15) }), 'cedar', warm),
    glaze: patch(standard({ map: shingles(), roughness: 0.27, envMapIntensity: 1.25 }), 'glaze', thins),
    gold: patch(standard({ metalness: 1, roughness: 0.24, envMapIntensity: 1.5, emissive: 0x3a1f06, emissiveIntensity: 0.22 }), 'gold', shader => {
      shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = position;');
      shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vAt; uniform float uDusk;\n${NOISE_GLSL}`)
        .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
          { float before = length(vViewPosition); if (before < 1.7 && fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) > smoothstep(.9, 1.7, before)) discard; } // the bars of a lamp right before the lens thin away`)
        // Leaf laid by hand: a little uneven, darker where it turns away, and not green under green leaves.
        .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= mix(mix(vec3(1.22, .86, .62), vec3(1.12, .82, .76), indoors(cameraPosition - vViewPosition * mat3(viewMatrix))), vec3(1.), uDusk);')
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor += (vnoise(vAt.xy * 5. + vAt.z * 4.) - .5) * .2;')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(.2, .125, .04) * (step(1.15, vColor.r) + 2. * step(1.45, vColor.r)); // the writing stays readable in the shade')
        .replace('#include <opaque_fragment>', 'outgoingLight *= mix(.42, 1.35, smoothstep(.02, .55, dot(outgoingLight, vec3(.33))));\n{ float peak = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b)); if (peak > .6) outgoingLight *= (.6 + 1.3 * (1. - exp((.6 - peak) * .7))) / peak; } // beside a lamp it stays gold, not white\n#include <opaque_fragment>');
    }),
    script: (map => patch(new THREE.MeshStandardMaterial({ vertexColors: true, map, emissiveMap: map, emissive: 0xffffff, emissiveIntensity: 0.12, roughness: 0.55 }), 'script', () => {}))(script()),
  };
  for (const k of ['stone', 'tile', 'glaze', 'carved', 'cedar']) slack(mats[k], 0.14); // the low sun grazes the insides of the arches
  return mats;
}

// -- its shapes -----------------------------------------------------------------------------------------

/** The outline of a pointed arch, up one side and down the other: w wide, straight up to `spring`. */
export function arch(w, foot, spring, n = 9) {
  const R = w * 0.82, c = R - w / 2, top = Math.acos(c / R), out = [[-w / 2, foot]];
  for (let k = 0; k <= n; k++) { const a = top * k / n; out.push([c - Math.cos(a) * R, spring + Math.sin(a) * R]); }
  for (let k = n - 1; k >= 0; k--) { const a = top * k / n; out.push([Math.cos(a) * R - c, spring + Math.sin(a) * R]); }
  out.push([w / 2, foot]);
  return out;
}
export const apex = (w, spring) => spring + Math.sin(Math.acos(0.32 / 0.82)) * w * 0.82;
const shape = (points, holes = []) => {
  const s = new THREE.Shape(points.map(p => new THREE.Vector2(...p)));
  for (const h of holes) s.holes.push(new THREE.Path(h.map(p => new THREE.Vector2(...p))));
  return s;
};
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
export const slab = (points, holes, depth) => new THREE.ExtrudeGeometry(shape(points, holes), { depth, bevelEnabled: false });
/** The onion curve, for a dome of radius 1: [radius, height], from the tip down. */
const onion = n => new THREE.SplineCurve([[0.012, 1.42], [0.06, 1.3], [0.17, 1.17], [0.38, 1.0], [0.63, 0.81], [0.85, 0.59], [0.99, 0.36], [1.03, 0.17], [0.97, 0]].map(p => new THREE.Vector2(...p))).getPoints(n);

function crescent(kit, at, size) {
  const P = [], g = 0.5, c = size * 0.3, tip = [Math.sin(g) * size, Math.cos(g) * size], r = Math.hypot(tip[0], tip[1] - c), b = Math.atan2(tip[0], tip[1] - c);
  for (let k = 0; k <= 20; k++) { const a = g + (TAU - 2 * g) * k / 20; P.push([Math.sin(a) * size, Math.cos(a) * size]); }
  for (let k = 1; k < 20; k++) { const a = TAU - b - (TAU - 2 * b) * k / 20; P.push([Math.sin(a) * r, c + Math.cos(a) * r]); }
  kit.add(slab(P, [], size * 0.16), new THREE.Matrix4().makeTranslation(at.x, at.y + size, at.z - size * 0.08), GOLD);
}
function finial(kit, at, s) {
  kit.pole([at.clone().add(vec(0, -0.25 * s, 0)), at.clone().add(vec(0, 1.7 * s, 0))], [0.09 * s, 0.035 * s], 8, GOLD);
  for (const [y, r] of [[0.15, 0.3], [0.68, 0.2], [1.08, 0.13]]) {
    const ball = Array.from({ length: 9 }, (_, k) => { const a = -Math.PI / 2 + k / 8 * Math.PI; return [Math.max(0.004, Math.cos(a) * r * s), at.y + (y + Math.sin(a) * r * 0.8) * s]; });
    const keep = kit.at.clone();
    kit.at.multiply(new THREE.Matrix4().makeTranslation(at.x, 0, at.z));
    kit.lathe(ball, 12, GOLD);
    kit.at.copy(keep);
  }
  crescent(kit, at.clone().add(vec(0, 1.6 * s, 0)), 0.42 * s);
}
/** A ribbed, glazed dome with its finial. */
export function dome(yard, at, R, ribs, sides, rows, colour) {
  const curve = onion(rows);
  yard.glaze.sheet((u, v) => {
    const q = curve[Math.round(v * rows)], a = Math.PI + u * TAU, r = q.x * R * (1 + (ribs ? 0.035 * Math.abs(Math.sin(a * ribs / 2)) * Math.min(1, q.x * 2) : 0));
    return vec(at.x + Math.sin(a) * r, at.y + q.y * R, at.z + Math.cos(a) * r);
  }, sides, rows, colour, { uv: [Math.max(3, Math.round(R * 3)), R * 0.95] });
  finial(yard.gold, at.clone().add(vec(0, 1.4 * R, 0)), 0.3 + R * 0.17);
}
/** Something turned on a lathe away from the middle. */
export function turned(kit, at, ...rest) {
  const keep = kit.at.clone();
  kit.at.multiply(new THREE.Matrix4().makeTranslation(at.x, at.y, at.z));
  kit.lathe(...rest);
  kit.at.copy(keep);
}


/** Half the width of such an arch at a height above its spring. */
export const within = w => h => Math.max(0.01, Math.sqrt(Math.max(0, (w * 0.82) ** 2 - h * h)) - w * 0.32);
/** Stones of two colours round an arch, standing on the plane z. */
export function voussoirs(kit, x, w, spring, grow, colours, z, n = 7) {
  const a = arch(w, spring, spring, n).slice(1, -1), b = arch(w + grow, spring, spring, n).slice(1, -1), at = ([q, y]) => vec(q + x, y, z);
  for (let i = 0; i < a.length - 1; i++) kit.quad(at(a[i]), at(a[i + 1]), at(b[i + 1]), at(b[i]), [0, 0, 0.3, 0.3], colours[i % 2]);
}
/**
 * Honeycomb vaulting: tiers of little hollow cells, each tier reaching past the one below.
 * profile(h) is the radius at height h above `at`. It closes over a niche, or, where the radius grows, carries a balcony.
 */
export function muqarnas(yard, at, profile, height, tiers, cells, from = 0, sweep = TAU, tone = [[yard.cedar, HONEY], [yard.cedar, WALNUT], [yard.cedar, REDWOOD], [yard.cedar, WALNUT]]) {
  const whole = sweep > 6.2, grows = profile(height) > profile(0);
  for (let j = 0; j < tiers; j++) {
    const y0 = height * j / tiers, y1 = height * (j + 1) / tiers, r0 = profile(y0), r1 = profile(y1), [kit, colour] = tone[j % tone.length], each = sweep / cells, odd = j % 2 / 2;
    for (let i = whole ? 0 : -1; i < cells; i++) {
      const a0 = Math.max(from, from + (i + odd) * each), a1 = Math.min(from + sweep, from + (i + 1 + odd) * each);
      if (!whole && a1 - a0 < 0.01) continue;
      const on = (a, v, edge) => { const r = r0 + (r1 - r0) * mix(v ** 2, v ** 0.7, edge); return vec(at.x + Math.sin(a) * r, at.y + mix(y0, y1, v), at.z + Math.cos(a) * r); };
      // Each cell is a small pointed niche: hollow under its arch, standing forward beside and above it.
      const front = (u, v) => { const k = (v - 0.92 * (1 - Math.abs(2 * u - 1) ** 1.7)) / 0.4; return Math.min(1, Math.max(0, k)); };
      const cell = (u, v) => on(mix(whole ? from + (i + odd) * each : a0, whole ? from + (i + 1 + odd) * each : a1, u), v, front(u, v));
      kit.sheet((u, v) => cell(u, grows ? 1 - v : v), 8, 6, colour, { trim: (u, v) => { const h = grows ? 1 - v : v, f = front(u, h); return shaded(colour, 0.5 + 0.25 * h * (1 - f) + 0.55 * f); } });
      if (r1 > 0.05) yard.gold.pole([0, 0.3, 0.65, 1].map(v => on(whole ? from + (i + odd) * each : a0, v, 1.02)), 0.013, 4, GOLD);
    }
  }
}

const { a: A, high: H, wall: WALL, walk: WALK } = PRAYER, S = 2 * A * Math.tan(Math.PI / 8), CORNER = A / Math.cos(Math.PI / 8); // the hall: middle to wall, height, thickness, the arcade round it; a side, middle to corner
const WALK_CORNER = WALK / Math.cos(Math.PI / 8), WALK_SIDE = 2 * WALK * Math.tan(Math.PI / 8), OUT = PRAYER.drum + 0.6; // OUT: the drum from outside
export const words = key => { const [x, y, w, h] = WORDS[key]; return [x / 512, 1 - (y + h) / 340, (x + w) / 512, 1 - y / 340]; };

/** Builds it on the deck of tree `t`; pool(at, power) sheds lamplight. */
export function addMosque(yard, t, pool) {
  const { rise, back, apothem: P, half, steps, tread, way } = TERRACE;
  const { stone, tile, glaze, carved, cedar, gold, screen: glass, lapis, timber, glow } = yard, fine = yard.fine, round = Math.round(56 * Math.max(0.6, fine));
  const shift = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z), turn = a => new THREE.Matrix4().makeRotationY(a), none = new THREE.Matrix4();
  const court = turn(way).setPosition(t.x, t.y, t.z), hall = court.clone().multiply(shift(0, rise, -back));
  let base = court; // what everything is measured from
  const place = (m = none) => yard.place(base.clone().multiply(m));
  const solid = (x, z, r, high, m = none, low = -0.6) => { const p = vec(x, 0, z).applyMatrix4(m).applyMatrix4(base); addSolid(p.x, p.z, r, p.y + low, p.y + high); };
  const shine = (x, y, z, power, m = none) => pool(vec(x, y, z).applyMatrix4(m).applyMatrix4(base), power);
  const lamp = (at, size) => { // a glass lamp, standing or hanging
    const start = glow.count;
    const line = size < 0.16 ? [[0.03, -1], [0.62, -0.72], [0.82, -0.15], [0.7, 0.34], [0.48, 0.64], [0.6, 0.95], [0.04, 1]] : [[0.03, -1], [0.4, -0.92], [0.68, -0.68], [0.82, -0.32], [0.84, 0], [0.75, 0.29], [0.57, 0.52], [0.47, 0.68], [0.5, 0.84], [0.6, 0.96], [0.04, 1]], sides = size < 0.16 ? 10 : 18;
    turned(glow, at, line.map(([r, y]) => [r * size, y * size]), sides, WHITE);
    const row = sides + 1; // the flame stands low in it: brightest there, amber towards the neck and the foot
    for (let i = start; i < glow.count; i++) { const y = line[Math.floor((i - start) / row) % line.length][1], k = 0.42 + 0.72 * Math.exp(-((y + 0.12) ** 2) * 2.6); glow.uv.set([0.985, 0.985], i * 2); glow.colour.set([k, k * (0.72 + 0.26 * k), k * (0.42 + 0.48 * k)], i * 3); }
    if (size > 0.16) { // held by bars of brass that follow its belly
      for (let b = 0; b < 6; b++) { const a = b / 6 * TAU; gold.pole(line.slice(0, -1).map(([r, y]) => vec(at.x + Math.sin(a) * (r * size + 0.004), at.y + y * size, at.z + Math.cos(a) * (r * size + 0.004))), 0.03 * size, 4, GOLD); }
      for (const [r, y] of [[0.69, -0.67], [0.49, 0.68]]) turned(gold, vec(at.x, at.y + y * size, at.z), [[r * size, -0.025 * size], [(r + 0.055) * size, 0], [r * size, 0.045 * size]], sides, GOLD);
    }
  };
  const panel = (kit, points, holes, depth, colour, size = 1, at = [0, 0, 0]) => kit.add(slab(points, holes, depth), shift(...at), colour, size);
  const trim = (points, r, z, kit = gold, colour = GOLD, closed = false) => kit.pole(points.map(([a, b]) => vec(a, b, z)), r, 6, colour, { closed });
  /** An inscription in gold on a board of lapis, `wide` and `high` at most. */
  const words_ = (key, x, y, z, wide, high) => { const [w, low, top] = room(key), em = Math.min(wide / w, high / (top - low)); inscribe(gold, key, { em, at: (a, b, c) => vec(x + a, y + b, z + c), deep: 0.03, rough: 0.003 }); };
  const hoop = (w, top) => [[-w, 0.72], [-w, top], [w, top], [w, 0.72]];
  const merlons = (n, x0, x1, y, z) => { for (let i = 0; i < n; i++) panel(cedar, arch((x1 - x0) / n * 0.92, 0, 0.16, 3), [], 0.16, HONEY, 1, [mix(x0, x1, (i + 0.5) / n), y, z]); };
  const column = (x, z, high, r = 0.17) => {
    turned(cedar, vec(x, 0, z), [[r * 1.9, 0], [r * 1.9, 0.14], [r * 1.35, 0.22], [r, 0.34], [r * 0.92, high - 0.55], [r * 1.15, high - 0.5], [r * 1.05, high - 0.42], [r * 1.9, high - 0.12], [r * 2.1, high - 0.08], [r * 2.1, high]], 12, HONEY);
    turned(gold, vec(x, high - 0.52, z), [[r * 0.98, -0.05], [r * 1.25, 0], [r * 1.12, 0.05]], 12, GOLD);
    turned(carved, vec(x, 0.36, z), [[r * 1.03, 0], [r * 1.02, 0.4]], 12, WHITE);
  };
  const torch = (x, y, z, m = none) => { // a lamp on a post of stone
    turned(stone, vec(x, y, z), [[0.24, 0], [0.24, 0.13], [0.225, 0.16], [0.18, 0.185], [0.15, 0.24], [0.138, 0.6], [0.13, 0.93], [0.15, 0.955], [0.15, 0.975], [0.17, 1.0], [0.225, 1.06], [0.24, 1.08], [0.24, 1.14], [0.05, 1.15]], 8, PALE);
    lamp(vec(x, y + 1.34, z), 0.2);
    turned(gold, vec(x, y + 1.14, z), [[0.13, 0], [0.15, 0.015], [0.12, 0.03], [0.03, 0.035]], 16, GOLD);
    turned(gold, vec(x, y + 1.53, z), [[0.1, -0.01], [0.15, 0], [0.155, 0.018], [0.125, 0.045], [0.085, 0.085], [0.05, 0.14], [0.022, 0.185], [0.03, 0.205], [0.022, 0.225], [0.008, 0.25], [0.001, 0.3]], 16, GOLD);
    yard.halos.push(timber.world(vec(x, y + 1.34, z)));
    shine(x, y + 1.34, z, 0.75, m);
  };

  // -- the terrace: eight walls with tiled recesses, a pierced parapet, and the steps
  const PS = 2 * P * Math.tan(Math.PI / 8);
  for (let k = 0; k < 8; k++) {
    const m = shift(0, 0, -back).multiply(turn(k / 8 * TAU)), face = m.clone().multiply(shift(0, 0, P)), front = k === 0;
    place(face);
    const bays = front ? [[-3.95, 0.8], [3.95, 0.8]] : [[-3.15, 2], [0, 2], [3.15, 2]], holes = bays.map(([x, w]) => arch(w, 0.4, front ? 1.6 : 1.05).map(([a, b]) => [a + x, b]));
    panel(stone, box(-PS / 2, -0.1, PS / 2, rise - 0.02), holes, 0.34, PLASTER, 1, [0, 0, -0.34]);
    panel(tile, box(-PS / 2 + 0.2, 0.3, PS / 2 - 0.2, rise - 0.2), [], 0.02, WHITE, 0.9, [0, 0, -0.32]);
    for (const h of holes) trim(h.map(([a, b]) => [a, b]), 0.045, 0.01, cedar, WALNUT);
    if (!front) for (const [x, w] of bays) voussoirs(cedar, x, w + 0.06, 1.05, 0.34, [HONEY, WALNUT], 0.006);
    cedar.beam(vec(-PS / 2 - 0.05, 0.12, 0.04), vec(PS / 2 + 0.05, 0.12, 0.04), 0.24, 0.26, SHADE);
    cedar.beam(vec(-PS / 2 - 0.05, rise - 0.12, 0.05), vec(PS / 2 + 0.05, rise - 0.12, 0.05), 0.34, 0.22, HONEY);
    place(m.clone().multiply(shift(0, rise, P - 0.3)));
    for (const [x0, x1] of front ? [[-PS / 2, -half - 0.25], [half + 0.25, PS / 2]] : [[-PS / 2, PS / 2]]) {
      const n = Math.round((x1 - x0) / 0.52), cut = Array.from({ length: n }, (_, i) => arch(0.3, 0.16, 0.5, 4).map(([a, b]) => [a + mix(x0, x1, (i + 0.5) / n), b]));
      panel(cedar, box(x0, 0, x1, 0.86), cut, 0.13, HONEY);
      cedar.beam(vec(x0, 0.9, 0.065), vec(x1, 0.9, 0.065), 0.25, 0.1, HONEY);
    }
    const c = vec(PS / 2, 0, P - 0.28);
    place(m.clone().multiply(shift(0, rise, 0)));
    torch(c.x - 0.12, 0, c.z, m.clone().multiply(shift(0, rise, 0)));
    for (let x = -PS / 2; x <= PS / 2 + 0.01; x += PS / 12) if (!front || Math.abs(x) > half + 0.2) solid(x, P - 0.36, 0.4, rise + 3.2, m);
  }
  const octagon = r => Array.from({ length: 8 }, (_, k) => { const a = (k + 0.5) / 8 * TAU; return [Math.sin(a) * r, Math.cos(a) * r]; }), flat = y => new THREE.Matrix4().makeRotationX(-Math.PI / 2).setPosition(0, y, 0);
  const floor = (kit, out, hole, y, colour, size) => kit.add(new THREE.ShapeGeometry(shape(octagon(out).reverse(), hole ? [octagon(hole)] : [])), flat(y), colour, size);
  base = hall;
  place();
  floor(stone, P / Math.cos(Math.PI / 8) - 0.05, 0, 0, [0.8, 0.74, 0.64]);
  floor(tile, WALK_CORNER + 0.95, WALK_CORNER + 0.35, 0.012, WHITE, 0.9);
  floor(tile, CORNER + 1.35, CORNER + 0.55, 0.012, WHITE, 0.9);
  for (let i = 0; i < steps - 1; i++) {
    const y = -rise * (i + 1) / steps, z = P + i * tread;
    panel(stone, box(-half, -rise - 0.05, half, y), [], tread + 0.02, i % 2 ? PALE : [0.88, 0.81, 0.7], 1, [0, 0, z]);
    panel(tile, box(-half + 0.12, y - 0.215, half - 0.12, y - 0.035), [], 0.012, WHITE, 0.36, [0, 0, z + tread + 0.02]);
  }
  panel(tile, box(-half + 0.12, -0.215, half - 0.12, -0.035), [], 0.012, WHITE, 0.36, [0, 0, P]);
  const foot = P + (steps - 1) * tread;
  for (const s of [-1, 1]) { // the walls beside the steps
    const side = turn(-Math.PI / 2).setPosition(s * (half + 0.18) + 0.17, 0, 0);
    stone.add(slab([[P - 0.4, -rise], [foot + 0.35, -rise], [foot + 0.35, -rise + 0.85], [P - 0.1, 0.85], [P - 0.4, 0.85]], [], 0.34), side, PLASTER);
    cedar.beam(vec(s * (half + 0.18), 0.9, P - 0.1), vec(s * (half + 0.18), -rise + 0.9, foot + 0.4), 0.46, 0.12, HONEY);
    carved.beam(vec(s * (half + 0.36), 0.42, P + 0.1), vec(s * (half + 0.36), -rise + 0.42, foot + 0.2), 0.03, 0.3, WHITE);
    turned(stone, vec(s * (half + 0.18), -rise, foot + 0.5), [[0.42, 0], [0.42, 0.18], [0.32, 0.26], [0.32, 1.02], [0.42, 1.12], [0.42, 1.2], [0.05, 1.2]], 8, PALE, { from: Math.PI / 8 });
    torch(s * (half + 0.18), -rise + 1.2, foot + 0.5);
    for (let z = P - 0.2; z < foot + 0.7; z += 0.4) solid(s * (half + 0.3), z, 0.3, 1.4, none, -rise - 0.6);
  }

  // -- the hall's walls, with windows in two rows, a niche at the back and the door in front
  for (let k = 0; k < 8; k++) {
    const m = turn(k / 8 * TAU), front = k === 0, { w: W, foot: low, spring } = LOW;
    const windows = k % 4 ? LOW.at : [], high = front ? [] : k === 4 ? [-2.95, 2.95] : TALL.at, tall = w => arch(w, TALL.foot, TALL.spring, 6);
    const holes = [...windows.map(x => arch(W, low, spring).map(([a, b]) => [a + x, b])), ...high.map(x => tall(TALL.w).map(([a, b]) => [a + x, b]))];
    const door = front ? arch(2.6, 0, 2.6) : k === 4 ? arch(2.2, 0, 2.95) : [];
    place(m.clone().multiply(shift(0, 0, A - WALL)));
    panel(stone, [[-S / 2, 0], ...door, [S / 2, 0], [S / 2, H], [-S / 2, H]], holes, WALL, PLASTER);
    place(m.clone().multiply(shift(0, 0, A)));
    const pane = (x, w, y0, y1, frame) => {
      glass.add(new THREE.ShapeGeometry(shape(arch(w, y0, y1))), shift(x, 0, -0.24), WHITE, y0 > 5 ? 0.7 : 0.85);
      for (const [r, out, kit, colour] of [[0.075, 0.02, cedar, WALNUT], [0.035, 0.08, gold, GOLD], [0.05, -WALL - 0.01, gold, GOLD]]) trim(arch(w + 0.1, y0, y1).map(([a, b]) => [a + x, b]), r * frame, out, kit, colour);
    };
    for (const x of windows) {
      pane(x, W, low, spring, 1);
      voussoirs(cedar, x, W + 0.26, spring, 0.36, [HONEY, WALNUT], 0.012);
      cedar.beam(vec(x - 0.85, low - 0.06, 0.06), vec(x + 0.85, low - 0.06, 0.06), 0.3, 0.12, HONEY);
    }
    for (const x of high) pane(x, TALL.w, TALL.foot, TALL.spring, 0.7);
    panel(tile, box(-S / 2, H - 0.86, S / 2, H - 0.16), [], 0.05, WHITE, 0.92);
    for (const s of k % 4 ? [0] : [-1, 1]) panel(tile, box(s < 0 || !s ? -S / 2 : 1.4, 0, s > 0 || !s ? S / 2 : -1.4, 0.72), [], 0.05, WHITE, 0.92);
    for (const y of [0.76, H - 0.9, H - 0.1]) if (k % 4 || y > 1) cedar.beam(vec(-S / 2 - 0.03, y, 0.05), vec(S / 2 + 0.03, y, 0.05), 0.2, 0.1, HONEY);
    if (k % 4) { // a tall carved board between the windows
      panel(carved, box(-0.72, 1.2, 0.72, 4.5), [], 0.04, WHITE, 0.85);
      trim(box(-0.72, 1.2, 0.72, 4.5), 0.03, 0.04, cedar, WALNUT, true);
    }
    place(m.clone().multiply(shift(0, 0, A - 0.2)));
    if (!front) merlons(12, -S / 2, S / 2, H + 0.05, 0);
    place();
    // a slim column with its own little dome on every corner
    const a = (k + 0.5) / 8 * TAU, c = vec(Math.sin(a) * CORNER, 0, Math.cos(a) * CORNER);
    turned(stone, c, [[0.4, 0], [0.4, 0.5], [0.27, 0.62], [0.25, H - 0.3], [0.36, H - 0.1], [0.4, H + 0.12], [0.3, H + 0.2], [0.26, H + 0.75], [0.34, H + 0.85]], 12, PALE);
    dome(yard, c.clone().setY(H + 0.85), 0.4, 0, 12, 10, TURQUOISE);
    // nobody walks through a wall
    for (let x = -S / 2; x <= S / 2 + 0.01; x += S / 14) if (!front || Math.abs(x) > 1.6) solid(x, A - 0.2, 0.4, 9, m);
  }

  // -- the arcade: pointed arches of two colours on slim columns, small domes above
  for (let k = 0; k < 8; k++) {
    const m = turn(k / 8 * TAU), a = (k + 0.5) / 8 * TAU, bay = WALK_SIDE / 4, w = bay - 0.36, spring = 2.6, bays = [-1.5, -0.5, 0.5, 1.5];
    place();
    column(Math.sin(a) * WALK_CORNER, Math.cos(a) * WALK_CORNER, spring, 0.22);
    solid(Math.sin(a) * WALK_CORNER, Math.cos(a) * WALK_CORNER, 0.3, 3);
    if (!k) continue;
    place(m.clone().multiply(shift(0, 0, WALK - 0.18)));
    const line = bays.flatMap(i => arch(w, spring, spring).slice(1, -1).map(([x, y]) => [x + i * bay, y]));
    panel(carved, [[-WALK_SIDE / 2, spring], ...line, [WALK_SIDE / 2, spring], [WALK_SIDE / 2, 5.05], [-WALK_SIDE / 2, 5.05]], [], 0.36, WHITE);
    for (const i of bays) voussoirs(cedar, i * bay, w, spring, 0.32, [HONEY, WALNUT], 0.366);
    for (const i of bays) trim(arch(w - 0.02, spring, spring).slice(1, -1).map(([x, y]) => [x + i * bay, y]), 0.03, 0.37);
    panel(tile, box(-WALK_SIDE / 2, 4.55, WALK_SIDE / 2, 4.95), [], 0.04, WHITE, 0.53, [0, 0, 0.36]);
    cedar.beam(vec(-WALK_SIDE / 2 - 0.1, 5.05, 0.34), vec(WALK_SIDE / 2 + 0.1, 5.05, 0.34), 0.36, 0.14, HONEY);
    merlons(16, -WALK_SIDE / 2, WALK_SIDE / 2, 5.1, 0.24);
    for (const x of [-bay, 0, bay]) { column(x, 0.18, spring); solid(x, WALK, 0.24, 3, m); }
    yard.lantern(vec(0, 4.7, -1.35), 0.2, 0.7, false);
    shine(0, 3.6, WALK - 1.5, 0.8, m);
    place(m);
    turned(stone, vec(0, 5.1, (A + WALK) / 2), [[1.02, 0], [1.02, 0.42], [1.12, 0.48], [1.12, 0.56], [0.95, 0.58]], 16, PLASTER);
    turned(tile, vec(0, 5.24, (A + WALK) / 2), [[1.035, 0], [1.035, 0.24]], 16, WHITE, { tile: 0.36 });
    dome(yard, vec(0, 5.66, (A + WALK) / 2), 0.92, 12, 36, 14, TURQUOISE);
  }
  place();
  stone.lathe([[WALK_CORNER + 0.1, 5.06], [CORNER, 5.3]], 7, SHADE, { from: Math.PI / 8, sweep: TAU * 7 / 8 });
  carved.lathe([[CORNER - 0.1, 4.98], [WALK_CORNER, 4.98]].reverse(), 7, WHITE, { inside: true, from: Math.PI / 8, sweep: TAU * 7 / 8 });

  // -- the great portal: a deep pointed vault, honeycombed above the door
  const PW = 6.4, PH = 11.7, deep = 3.3, PA = 3.8, SPRING = 4.55, front = A - 0.05 + deep, vault = arch(PA, 0, SPRING, 12);
  panel(stone, [[-PW / 2, 0], ...vault, [PW / 2, 0], [PW / 2, PH], [-PW / 2, PH]], [], deep, PLASTER, 1, [0, 0, A - 0.05]);
  muqarnas(yard, vec(0, SPRING, A + 1.9), within(PA - 0.06), 2.8, 7, 14, Math.PI / 2, Math.PI);
  panel(tile, [...arch(2.8, 2.5, 2.6), [1.86, 2.5], [1.86, SPRING + 0.1], [-1.86, SPRING + 0.1], [-1.86, 2.5]], [], 0.04, WHITE, 0.6, [0, 0, A]);
  panel(tile, [[-PW / 2 + 0.12, 0.7], [-PW / 2 + 0.7, 0.7], [-PW / 2 + 0.7, PH - 0.86], [PW / 2 - 0.7, PH - 0.86], [PW / 2 - 0.7, 0.7], [PW / 2 - 0.12, 0.7], [PW / 2 - 0.12, PH - 0.2], [-PW / 2 + 0.12, PH - 0.2]], [], 0.05, WHITE, 1.1, [0, 0, front]);
  panel(carved, [...arch(PA + 0.12, 4.3, SPRING, 12), [PW / 2 - 0.8, 4.3], [PW / 2 - 0.8, PH - 0.96], [-PW / 2 + 0.8, PH - 0.96], [-PW / 2 + 0.8, 4.3]], [], 0.03, WHITE, 0.8, [0, 0, front]);
  panel(lapis, box(-2.2, 8.55, 2.2, 10.3), [], 0.05, WHITE, [3.5, 1.75], [0, 0, front]);
  trim(box(-2.2, 8.55, 2.2, 10.3), 0.045, front + 0.05, gold, GOLD, true); trim(box(-2.08, 8.67, 2.08, 10.18), 0.014, front + 0.055, gold, GOLD, true);
  words_('name', 0, 9.43, front + 0.052, 3.7, 1.2);
  trim(arch(PA + 0.04, 0.05, SPRING, 12), 0.07, front + 0.05);
  trim(hoop(PW / 2 - 0.75, PH - 0.9), 0.035, front + 0.06);
  trim(arch(2.66, 0.03, 2.6), 0.06, A + 0.02);
  for (const s of [-1, 1]) for (const [x, y, r] of [[1.9, 7.25, 0.3], [1.95, 6.6, 0.16]]) { // stars above the arch
    panel(tile, Array.from({ length: 16 }, (_, k) => { const q = k % 2 ? r * 0.765 : r, a = k / 16 * TAU; return [s * x + Math.cos(a) * q, y + Math.sin(a) * q]; }), [], 0.05, WHITE, r * 2.4, [0, 0, front]);
    trim(Array.from({ length: 16 }, (_, k) => { const q = k % 2 ? r * 0.8 : r * 1.05, a = k / 16 * TAU; return [s * x + Math.cos(a) * q, y + Math.sin(a) * q]; }), 0.025, front + 0.05, gold, GOLD, true);
  }
  cedar.beam(vec(-PW / 2 - 0.12, PH + 0.06, A + deep / 2), vec(PW / 2 + 0.12, PH + 0.06, A + deep / 2), deep + 0.25, 0.2, HONEY);
  merlons(11, -PW / 2, PW / 2, PH + 0.15, front - 0.2);
  for (const s of [-1, 1]) {
    // tall engaged columns, and a bench of tile inside the vault
    const x = s * (PW / 2 + 0.05);
    turned(cedar, vec(x, 0, front - 0.1), [[0.42, 0], [0.42, 0.6], [0.3, 0.72], [0.28, PH - 0.4], [0.42, PH - 0.1], [0.44, PH + 0.3], [0.34, PH + 0.36], [0.34, PH + 0.9], [0.42, PH + 0.98]], 14, PALE);
    cedar.pole(Array.from({ length: 60 }, (_, k) => vec(x + Math.sin(k * 0.42) * 0.29, 0.8 + k * (PH - 1.4) / 59, front - 0.1 + Math.cos(k * 0.42) * 0.29)), 0.045, 5, WALNUT);
    dome(yard, vec(x, PH + 0.98, front - 0.1), 0.48, 10, 24, 12, TURQUOISE);
    place(shift(s * (PA / 2), 0, A + 1.62).multiply(turn(-s * Math.PI / 2)));
    panel(tile, box(-1.55, 0.05, 1.55, 1.3), [], 0.03, WHITE, 0.8);
    panel(carved, arch(1.5, 1.6, 2.9), [], 0.03, WHITE, 0.7);
    trim(arch(1.52, 1.6, 2.9), 0.035, 0.03);
    place();
    for (let z = A + 0.3; z < front; z += 0.6) solid(s * (PA / 2 + 0.42), z, 0.45, 9);
  }
  yard.lantern(vec(0, 6.2, A + 1.9), 0.3, 1.1, false);
  shine(0, 5.2, A + 2.1, 0.7);

  // -- roof, drum and dome
  stone.lathe([[CORNER - 0.1, H + 0.02], [OUT + 0.05, H + 0.75]], 8, SHADE, { from: Math.PI / 8 });
  stone.lathe([[OUT + 0.2, H + 0.6], [OUT + 0.2, H + 0.95], [OUT, H + 1.0], [OUT, H + 2.5], [OUT + 0.2, H + 2.6], [OUT + 0.28, H + 2.85], [OUT, H + 2.9]], round, PLASTER);
  tile.lathe([[OUT + 0.03, H + 2.12], [OUT + 0.03, H + 2.5]], round, WHITE, { tile: 0.92 });
  const lights = 20;
  for (let k = 0; k < lights; k++) {
    const m = turn((k + 0.5) / lights * TAU);
    place(m);
    for (const z of [OUT + 0.02, PRAYER.drum - 0.04]) glass.add(new THREE.ShapeGeometry(shape(arch(0.72, 1.1, 1.55))), shift(0, H, z), WHITE, 0.5);
    trim(arch(0.8, H + 1.08, H + 1.55), 0.05, OUT + 0.04, cedar, WALNUT);
    trim(arch(0.8, H + 1.08, H + 1.55), 0.035, PRAYER.drum - 0.05);
    voussoirs(cedar, 0, 0.9, H + 1.55, 0.2, [HONEY, WALNUT], OUT + 0.03, 4);
    place(turn(k / lights * TAU));
    turned(cedar, vec(0, H + 0.95, OUT + 0.1), [[0.14, 0], [0.1, 0.1], [0.1, 1.35], [0.16, 1.5]], 8, HONEY);
  }
  place();
  dome(yard, vec(0, H + 2.85, 0), OUT, 28, fine > 0.8 ? 168 : 112, fine > 0.8 ? 40 : 28, TURQUOISE);
  for (const [r, y] of [[OUT + 0.07, 2.92]]) gold.pole(Array.from({ length: 48 }, (_, k) => vec(Math.sin(k / 48 * TAU) * r, H + y, Math.cos(k / 48 * TAU) * r)), 0.07, 6, GOLD, { closed: true });

  const ring = (r, y, n) => Array.from({ length: n }, (_, k) => vec(Math.sin(k / n * TAU) * r, y, Math.cos(k / n * TAU) * r));

  // -- four minarets, on feet of their own beside the terrace
  base = court.clone().multiply(shift(0, 0, -back));
  place();
  for (const [sx, sz] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) {
    const q = (P + 0.75) * Math.SQRT1_2, m = vec(sx * q, 0, sz * q), n = fine > 0.8 ? 24 : 14, one = 14.2, two = 21.4;
    turned(stone, m, [[1.36, 0], [1.36, 0.35], [1.2, 0.42], [1.2, 4.1], [1.32, 4.2], [1.32, 4.42], [0.86, 4.8]], 8, PLASTER, { from: Math.PI / 8 });
    turned(tile, m, [[1.22, 0.9], [1.22, 3.6]], 8, WHITE, { from: Math.PI / 8, tile: 0.92 });
    turned(stone, m, [[0.9, 4.7], [0.8, one - 0.75]], n, PLASTER);
    turned(stone, m, [[0.72, one], [0.64, two - 0.7]], n, PLASTER);
    turned(stone, m, [[0.5, two], [0.5, two + 0.2]], n, PLASTER);
    for (const [y, r] of [[one, 0.78], [two, 0.64]]) {
      muqarnas(yard, m.clone().setY(y - 0.8), h => r + 0.62 * (h / 0.72) ** 1.15, 0.72, 3, 14);
      turned(stone, m, [[r + 0.6, y - 0.09], [r + 0.68, y - 0.05], [r + 0.68, y + 0.06], [0.3, y + 0.07]], n, PALE);
      const posts = 14, R = r + 0.58;
      for (let k = 0; k < posts; k++) { const a = k / posts * TAU, p = m.clone().add(vec(Math.sin(a) * R, y, Math.cos(a) * R)); cedar.pole([p, p.clone().add(vec(0, 0.64, 0))], 0.035, 5, HONEY); }
      cedar.pole(ring(R, y + 0.66, n).map(p => p.add(m)), 0.05, 5, HONEY, { closed: true });
      shine(m.x * 1.14, y - 1.1, m.z * 1.14, 1);
      shine(m.x * 0.87, y - 1.1, m.z * 0.87, 0.8);
    }
    for (const phase of [0, Math.PI]) for (const [y0, y1, r0, r1, from_, to_] of [[5.1, one - 1.05, 0.9, 0.8, 4.7, one - 0.75], [one + 0.45, two - 1, 0.72, 0.64, one, two - 0.7]]) { // bands of glazed stars that climb it
      const on = (v, up, off) => { const a = phase + v * 7, r = mix(r0, r1, (mix(y0, y1, v) + up - from_) / (to_ - from_)) + off; return m.clone().add(vec(Math.sin(a) * r, mix(y0, y1, v) + up, Math.cos(a) * r)); }, half = 0.225, long = Math.hypot(7 * (r0 + r1) / 2, y1 - y0);
      yard.stars.sheet((u, v) => on(u, half - v * 2 * half, 0.018), 84, 1, WHITE, { uv: [Math.round(long / 0.45), 1], tile: 1 });
      for (const side of [-1, 1]) { const from = glaze.count; glaze.pole(Array.from({ length: 56 }, (_, k) => on(k / 55, side * half, 0.012)), 0.034, 4, TURQUOISE); glaze.glazed(from); }
    }
    for (let k = 0; k < 8; k++) { const a = k / 8 * TAU, p = m.clone().add(vec(Math.sin(a) * 0.5, two + 0.1, Math.cos(a) * 0.5)); cedar.pole([p, p.clone().add(vec(0, 1.85, 0))], 0.055, 6, HONEY); }
    lamp(m.clone().setY(two + 1.05), 0.42);
    yard.haloAt(m.clone().setY(two + 1.05));
    turned(stone, m, [[0.5, two + 1.9], [0.76, two + 2.05], [0.76, two + 2.2], [0.62, two + 2.26]], n, PALE);
    dome(yard, m.clone().setY(two + 2.25), 0.7, 12, n * 2, 16, TURQUOISE);
    solid(m.x, m.z, 1.36, 20);
  }

  // -- the gate, where the bridge arrives
  base = court;
  const GZ = 17.9, thick = 1.5, GW = 7.6, GH = 8.3, GA = 3.7, GS = 2.95; // the arch ends well below the words
  place(shift(0, 0, GZ));
  panel(stone, [[-GW / 2, 0], ...arch(GA, 0, GS, 12), [GW / 2, 0], [GW / 2, GH], [-GW / 2, GH]], [], thick, PLASTER);
  for (const f of [0, Math.PI]) {
    const m = shift(0, 0, GZ + thick / 2).multiply(turn(f)).multiply(shift(0, 0, thick / 2));
    place(m);
    panel(tile, [[-GW / 2 + 0.2, 0.7], [-GW / 2 + 0.95, 0.7], [-GW / 2 + 0.95, GH - 0.95], [GW / 2 - 0.95, GH - 0.95], [GW / 2 - 0.95, 0.7], [GW / 2 - 0.2, 0.7], [GW / 2 - 0.2, GH - 0.2], [-GW / 2 + 0.2, GH - 0.2]], [], 0.05, WHITE, 1.25);
    panel(carved, [...arch(GA + 0.75, 2.75, GS, 12), [GW / 2 - 1.05, 2.75], [GW / 2 - 1.05, GH - 1.05], [-GW / 2 + 1.05, GH - 1.05], [-GW / 2 + 1.05, 2.75]], [], 0.03, WHITE, 0.8);
    voussoirs(cedar, 0, GA, GS, 0.72, [HONEY, WALNUT], 0.035, 13);
    panel(lapis, box(-2.3, 6.5, 2.3, 7.36), [], 0.07, WHITE, [1.72, 0.86]);
    trim(box(-2.3, 6.5, 2.3, 7.36), 0.04, 0.07, gold, GOLD, true);
    for (const v of [-1, 1]) gold.pole(Array.from({ length: 57 }, (_, i) => vec(-2.24 + i * 0.08, 6.93 + v * Math.sin(i / 7 * Math.PI) * 0.29, 0.092 + v * 0.012 * Math.cos(i / 7 * Math.PI))), 0.024, 6, GOLD); // two bands that cross
    for (let i = 0; i < 8; i++) panel(gold, Array.from({ length: 16 }, (_, q) => { const a = q / 16 * TAU, r = q % 2 ? 0.1 : 0.15; return [-1.96 + i * 0.56 + Math.cos(a) * r, 6.93 + Math.sin(a) * r]; }), [], 0.02, GOLD, 1, [0, 0, 0.07]);
    trim(arch(GA + 0.02, 0.05, GS, 12), 0.06, 0.04);
    trim(arch(GA + 0.75, GS, GS, 12).slice(1, -1), 0.045, 0.05);
    trim(hoop(GW / 2 - 1, GH - 1), 0.035, 0.06);
    merlons(13, -GW / 2, GW / 2, GH + 0.2, -0.18);
    shine(0, 5.6, 1.3, 0.45, m);
  }
  place(shift(0, 0, GZ + thick / 2));
  cedar.beam(vec(-GW / 2 - 0.15, GH + 0.1, 0), vec(GW / 2 + 0.15, GH + 0.1, 0), thick + 0.3, 0.2, HONEY);
  dome(yard, vec(0, GH + 0.2, 0), 0.62, 12, 32, 14, TURQUOISE);
  yard.lantern(vec(0, 5.6, 0), 0.26, 0.9, false);
  for (const s of [-1, 1]) {
    const x = s * (GW / 2 + 0.45);
    turned(stone, vec(x, 0, 0), [[0.95, 0], [0.95, 0.5], [0.8, 0.62], [0.74, GH - 0.5], [0.95, GH - 0.1], [0.95, GH + 0.25], [0.6, GH + 0.3], [0.6, GH + 1.3], [0.76, GH + 1.42], [0.76, GH + 1.55], [0.6, GH + 1.6]], 8, PLASTER, { from: Math.PI / 8 });
    turned(tile, vec(x, 0, 0), [[0.79, 3.2], [0.775, 4.4]], 8, WHITE, { from: Math.PI / 8, tile: 0.6 });
    dome(yard, vec(x, GH + 1.6, 0), 0.66, 12, 32, 14, TURQUOISE);
    // low arcaded walls that close the court
    const x0 = s < 0 ? -9.7 : GW / 2 + 1.1, x1 = s < 0 ? -GW / 2 - 1.1 : 9.7, bay = (x1 - x0) / 3;
    panel(stone, box(x0, 0, x1, 2.5), [0, 1, 2].map(i => arch(bay - 0.5, 0.75, 1.3).map(([a, b]) => [a + x0 + (i + 0.5) * bay, b])), 0.3, PLASTER, 1, [0, 0, -0.15]);
    for (const z of [-0.156, 0.156]) for (const i of [0, 1, 2]) trim(arch(bay - 0.48, 0.75, 1.3).map(([a, b]) => [a + x0 + (i + 0.5) * bay, b]), 0.045, z, cedar, WALNUT, true);
    cedar.beam(vec(x0 - 0.1, 2.55, 0), vec(x1, 2.55, 0), 0.46, 0.14, HONEY);
    merlons(8, x0, x1, 2.6, -0.08);
    const m = shift(0, 0, GZ + thick / 2);
    for (const z of [-0.4, 0.4]) for (const d of [0.45, 1.15, 1.85]) solid(s * (GA / 2 + d), z, 0.46, 9, m);
    for (let d = GW / 2 + 0.5; d < 9.8; d += 0.5) solid(s * d, 0, 0.36, 3, m);
  }

  // -- the court: a tiled way to the steps round a basin for washing
  place();
  const b = vec(0, 0, 13.9), B = TAU / 16;
  turned(stone, b, [[1.35, 0], [1.35, 0.14], [1.14, 0.18], [1.14, 0.54], [1.28, 0.6], [1.28, 0.68], [1.06, 0.68], [1.02, 0.46]], 8, PALE, { from: B });
  turned(yard.stars, b, [[1.155, 0.19], [1.15, 0.53]], 8, WHITE, { from: B, tile: 0.68 });
  { // the water in it, a little more in the bowl above, and what runs over between the two
    const lines = Array.from({ length: 8 }, (_, k) => { const a = k / 8 * TAU, p = (r, y) => vec(b.x + Math.sin(a) * r, y, b.z + Math.cos(a) * r); return [p(0.41, 1.205), p(0.462, 1.203), p(0.495, 1.15), p(0.53, 1.0), p(0.56, 0.78), p(0.575, 0.55)]; });
    for (const [mesh, y] of [[basinWater(0.12, 1.12, { sides: 8, turn: TAU / 16, drops: 8, at: 0.575 }), 0.555], [basinWater(0.03, 0.41, { drops: 1, at: 0, deep: 0.06 }), 1.196], [threads(lines), 0]]) { mesh.applyMatrix4(court.clone().multiply(shift(b.x * (y ? 1 : 0), y, b.z * (y ? 1 : 0)))); mesh.updateMatrixWorld(); mesh.matrixAutoUpdate = false; if (!y) mesh.renderOrder = 2; (yard.waters ||= []).push(mesh); }
  }
  turned(stone, b, [[0.18, 0.45], [0.11, 0.6], [0.1, 1.0], [0.42, 1.14], [0.45, 1.21], [0.36, 1.21], [0.02, 1.14]], 14, PALE);
  finial(gold, b.clone().setY(1.2), 0.22);
  solid(b.x, b.z, 1.32, 1.4);
  for (const [x, z] of [[8, 14.2], [-8, 14.2], [14.2, 14.2], [18.4, -9.6], [-17.9, -7.6]]) { torch(x, 0, z); solid(x, z, 0.24, 2); }
  const q = (P + 0.75) * Math.SQRT1_2, p0 = vec(-q + 0.8, 11.6, q - back + 0.9), p1 = vec(q - 0.8, 11.6, q - back + 0.9), cord = v => p0.clone().lerp(p1, v).add(vec(0, -1.3 * 4 * v * (1 - v), 2.2 * 4 * v * (1 - v)));
  timber.pole(Array.from({ length: 21 }, (_, i) => cord(i / 20)), 0.014, 4, [1.6, 1.36, 0.98]);
  for (let i = 1; i < 16; i++) yard.lantern(cord(i / 16), i % 2 ? 0.1 : 0.14, 0.12, false);

  // -- lamps turned up to the great dome
  base = hall;
  for (let k = 0; k < 10; k++) { const a = (k + 0.5) / 10 * TAU; shine(Math.sin(a) * (OUT + 2.4), H + 3.4, Math.cos(a) * (OUT + 2.4), 0.85); }
  yard.place(none);
  litHall.value.set(hall.elements[12], hall.elements[13], hall.elements[14], Math.cos(way));
  hallTurn.value = Math.sin(way);
  base = hall;
  return { court, tools: { place, solid, shine, lamp, panel, trim, floor }, tub: (x, z) => vec(x, 0, z).applyMatrix4(court), doorways: [{ frame: court.clone().multiply(shift(0, 0.035, GZ + 0.12)), w: GA, spring: GS }, { frame: hall.clone().multiply(shift(0, 0.02, A - 0.21)), w: 2.6, spring: 2.6 }] };
}
