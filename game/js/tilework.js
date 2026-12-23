// The brick and glazed tile of the court round the mosque, after the old builders of Isfahan, Kashan and Baghdad: buff brick with
// glazed bricks set into it, eight-pointed stars and crosses, painted tiles with spiralling vines, and the floor that ties it all together.
// Every picture carries in its alpha how high each spot lies: joints lowest, fired clay in the middle, glaze highest, and what is highest shines.
import * as THREE from 'three';
import { NOISE_GLSL, patch } from './shading.js';
import { random } from './world.js';
import { PATIO, TERRACE, TREES } from './decks.js';
import { allRound, bud, flower, leaf, star } from './ornament.js';

const TAU = Math.PI * 2, JOINT = 62, CLAY = 150, GLAZE = 240;
const TURQUOISE = ['#1f9d9b', '#27aaa4', '#178a8c', '#2fb3a6'], COBALT = ['#1d3f8f', '#24499c', '#17347a'], CREAM = '#ece2c8', OCHRE = '#d2a24a', RUST = '#a5512f';
const hue = (c, k) => { const n = parseInt(c.slice(1), 16); return `rgb(${[16, 8, 0].map(s => Math.min(255, Math.round(((n >> s) & 255) * k))).join(',')})`; };

/** Draws a picture twice over, its colours and its heights, and packs both into one. `ink(shape, colour, height)` draws on both. */
function laid(w, h, k, draw) {
  const W = Math.round(w * k), H = Math.round(h * k), [skin, rise] = [0, 1].map(() => { const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true }); x.scale(k, k); x.lineJoin = x.lineCap = 'round'; return x; });
  const ink = (shape, colour, high) => { for (const [c, tint] of [[skin, colour], [rise, `rgb(${high},${high},${high})`]]) { c.fillStyle = c.strokeStyle = tint; shape(c); } };
  draw(ink, skin, rise);
  const a = skin.getImageData(0, 0, W, H).data, b = rise.getImageData(0, 0, W, H).data, out = new Uint8Array(W * H * 4);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const from = (y * W + x) * 4, to = ((H - 1 - y) * W + x) * 4; out[to] = a[from]; out[to + 1] = a[from + 1]; out[to + 2] = a[from + 2]; out[to + 3] = b[from]; }
  const map = new THREE.DataTexture(out, W, H);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.magFilter = THREE.LinearFilter; map.minFilter = THREE.LinearMipmapLinearFilter; map.generateMipmaps = true;
  map.anisotropy = 8; map.colorSpace = THREE.SRGBColorSpace; map.needsUpdate = true;
  return map;
}
const speckle = (c, w, h, rnd, n, dark, light) => { for (let i = 0; i < n; i++) { c.fillStyle = rnd() < 0.55 ? dark : light; const s = 0.8 + rnd() * 2.2; c.fillRect(rnd() * w, rnd() * h, s, s); } };
/** One brick or tile, its edges a little worn. */
const block = (ink, skin, rnd, x, y, w, h, colour, high) => {
  const r = 3 + rnd() * 3, wob = () => (rnd() - 0.5) * 2.4, p = [[x + wob(), y + wob()], [x + w + wob(), y + wob()], [x + w + wob(), y + h + wob()], [x + wob(), y + h + wob()]];
  ink(c => { c.beginPath(); c.moveTo((p[0][0] + p[1][0]) / 2, p[0][1]); for (let k = 1; k <= 4; k++) c.arcTo(...p[k % 4], ...p[(k + 1) % 4], r); c.closePath(); c.fill(); }, colour, high);
  skin.fillStyle = 'rgba(255,240,210,.13)'; skin.fillRect(x + 2, y + 1.5, w - 4, 3); skin.fillStyle = 'rgba(50,25,8,.16)'; skin.fillRect(x + 2, y + h - 4, w - 4, 3);
  if (high < 200) for (let k = 0; k < 5; k++) { skin.fillStyle = `rgba(${rnd() < 0.5 ? '70,38,16' : '255,226,176'},${0.05 + rnd() * 0.09})`; skin.beginPath(); skin.ellipse(x + rnd() * w, y + rnd() * h, 4 + rnd() * w * 0.2, 2 + rnd() * h * 0.2, rnd() * 3, 0, TAU); skin.fill(); }
  else { const g = skin.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, 'rgba(255,255,255,.13)'); g.addColorStop(0.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,10,30,.2)'); skin.fillStyle = g; skin.fillRect(x, y, w, h); }
};

/** Buff brick, course upon course; the glazed ends of single bricks step up through it and join into a net of lozenges. 1.28 m. */
const ROWS = 20;
const brick = k => laid(1024, 1024, k, (ink, skin) => {
  const rnd = random(211), u = 1024 / ROWS, gap = 6, H = ROWS / 2, glazed = (i, j) => { const a = (i + j) % ROWS, b = (i - j + 2 * ROWS) % ROWS, x = Math.abs(i - H), y = Math.abs(j - 0), v = Math.min(y, ROWS - y), w = Math.min(i, ROWS - i), z = Math.abs(j - H); return a === H || b === H ? 1 : (x + v === 2 && x !== 1) || (w + z === 2 && w !== 1) || x + v === 0 || w + z === 0 ? 2 : 0; };
  ink(c => c.fillRect(0, 0, 1024, 1024), '#94795a', JOINT);
  speckle(skin, 1024, 1024, rnd, 3000, 'rgba(40,26,12,.2)', 'rgba(255,238,205,.16)');
  const buff = () => { const v = rnd(); return hue(v < 0.1 ? '#bb8157' : v < 0.32 ? '#ddbd8c' : '#d2a872', 0.9 + rnd() * 0.17); };
  for (let j = 0; j < ROWS; j++) for (let i = 0; i < ROWS;) {
    const g = glazed(i, j), long = !g && i < ROWS - 1 && !glazed(i + 1, j) ? 2 : 1;
    block(ink, skin, rnd, i * u + gap / 2, j * u + gap / 2, u * long - gap, u - gap, g ? hue((g > 1 ? COBALT : TURQUOISE)[Math.floor(rnd() * 3)], 0.86 + rnd() * 0.26) : buff(), g ? GLAZE : CLAY - 12 + rnd() * 24);
    i += long;
  }
});

/** Stars and crosses, as the potters of Kashan made them: painted stars, and between them crosses of plain turquoise. 0.9 m. */
const stars = k => laid(1024, 1024, k, (ink, skin) => {
  const rnd = random(94), s = 512;
  ink(c => c.fillRect(0, 0, 1024, 1024), '#1f9a98', GLAZE);
  allRound(skin, 1024, 1024, c => { for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { // each cross fired a little differently, darker where the glaze ran together
    const x = i * s, y = j * s, g = c.createRadialGradient(x, y, 10, x, y, 230); g.addColorStop(0, ['rgba(84,205,190,.5)', 'rgba(50,170,176,.35)', 'rgba(30,140,150,.3)', 'rgba(70,190,170,.4)'][i + j * 2]); g.addColorStop(1, 'rgba(6,66,84,.45)'); c.fillStyle = g; c.fillRect(x - 256, y - 256, 512, 512);
    for (let q = 0; q < 4; q++) { const a = q / 4 * TAU; leaf(c, x + Math.cos(a) * 16, y + Math.sin(a) * 16, a, 116, 26, 'rgba(20,112,118,.75)', 'rgba(14,92,102,.75)'); }
    c.beginPath(); c.arc(x, y, 20, 0, TAU); c.fillStyle = '#c99a3f'; c.fill();
  } });
  for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) {
    const x = (i + 0.5) * s, y = (j + 0.5) * s, night = (i + j) % 2 === 0;
    ink(c => { star(c, x, y, 254); c.fill(); }, '#d9c9a2', JOINT + 20);
    ink(c => { star(c, x, y, 243); c.fill(); }, night ? '#1c3d8c' : CREAM, GLAZE);
    skin.save(); star(skin, x, y, 243); skin.clip();
    { const g = skin.createRadialGradient(x, y, 20, x, y, 243); g.addColorStop(0, night ? 'rgba(70,120,205,.5)' : 'rgba(255,252,240,.4)'); g.addColorStop(1, night ? 'rgba(6,16,58,.5)' : 'rgba(170,130,70,.28)'); skin.fillStyle = g; skin.fillRect(x - 256, y - 256, 512, 512); }
    const [vine, one, two] = night ? ['#e8dcbc', '#33b3aa', '#1f8f92'] : ['#8a5a24', '#2f62a8', '#1c3d8c'];
    star(skin, x, y, 226); skin.lineWidth = 6; skin.strokeStyle = night ? CREAM : '#1c3d8c'; skin.stroke();
    for (let q = 0; q < 8; q++) { // eight shoots that curl towards the tips
      const a = q / 8 * TAU, at = v => { const b = a + 0.55 * Math.sin(v * 3.3), r = 62 + v * 138; return [x + Math.cos(b) * r, y + Math.sin(b) * r]; };
      skin.beginPath(); for (let v = 0; v <= 12; v++) skin.lineTo(...at(v / 12)); skin.lineWidth = 5; skin.strokeStyle = vine; skin.stroke();
      const [px, py] = at(0.52); leaf(skin, px, py, a + 1.5, 46, 13, one, two); leaf(skin, ...at(0.3), a - 0.6, 40, 11, one, two);
      bud(skin, ...at(0.86), a - 0.25, 17, night ? ['#e2b04a', '#f0cf86', '#c2502f'] : ['#b3432a', '#d98a5a', '#8f2f22']);
    }
    flower(skin, x, y, 84, 8, night ? ['#f2e7cb', '#dcc58d', '#c2502f', '#fff6e2'] : ['#1f9d9b', '#7fd0c4', '#17347a', '#e9f3e6'], TAU / 16);
    skin.restore();
  }
  speckle(skin, 1024, 1024, rnd, 1500, 'rgba(0,14,30,.12)', 'rgba(255,255,255,.12)');
});

/** Tiles painted in seven colours: a vine that curls through deep blue, with lotus and leaves on it. 1.4 m. */
const vines = k => laid(1024, 1024, k, (ink, skin) => {
  const rnd = random(612);
  ink(c => c.fillRect(0, 0, 1024, 1024), '#17367f', GLAZE);
  for (let i = 0; i < 200; i++) { const x = rnd() * 1024, y = rnd() * 1024, r = 50 + rnd() * 120, light = rnd() < 0.5; allRound(skin, 1024, 1024, c => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, light ? 'rgba(46,92,184,.2)' : 'rgba(8,20,66,.2)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }); }
  allRound(skin, 1024, 1024, c => {
    c.lineCap = 'round';
    for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) {
      const s = (i + j) % 2 ? 1 : -1, x = (i + 0.5) * 512, y = (j + 0.5) * 512, curl = v => { const a = Math.PI + s * v * 8.6, r = 256 * (1 - v * 0.8); return [x + Math.cos(a) * r, y + Math.sin(a) * r, a]; }, over = v => { const a = Math.PI - s * v * Math.PI; return [x + Math.cos(a) * 256, y + Math.sin(a) * 256, a]; };
      for (const [wide, tint] of [[17, '#0c1f56'], [9.5, '#e9dfc4'], [3, '#fffaf0']]) { c.lineWidth = wide; c.strokeStyle = tint; for (const [line, n] of [[curl, 90], [over, 30]]) { c.beginPath(); for (let q = 0; q <= n; q++) { const [a, b] = line(q / n); c.lineTo(a, b); } c.stroke(); } }
      for (let q = 1; q < 21; q++) { const v = q / 22, [a, b, t] = curl(v), side = q % 2 ? 1 : -1, big = 1 - v * 0.5; leaf(c, a, b, t + s * Math.PI / 2 + side * 0.9, 76 * big, 21 * big, q % 3 ? '#2fb0a6' : '#d9a23e', q % 3 ? '#1b7f86' : '#a8702a'); }
      for (let q = 1; q < 10; q++) { const [a, b, t] = over(q / 10); leaf(c, a, b, t - s * Math.PI / 2 + (q % 2 ? 0.85 : -0.85), 70, 19, '#2fb0a6', '#1b7f86'); }
      { const [a, b] = curl(1); flower(c, a, b, 78, 9, i === j ? ['#f4ead2', '#e0c78f', '#c2502f', '#fff8e8'] : ['#e2b04a', '#f2d492', '#8f2f22', '#fff1cf'], i); }
      for (const [v, h] of [[0.31, ['#c2502f', '#e08a5e', '#f1e4c2']], [0.62, ['#f1e4c2', '#ffffff', '#e2b04a']]]) { const [a, b, t] = curl(v); bud(c, a, b, t + 0.4 * s, 27, h); }
      flower(c, i * 512, y, 52, 8, ['#2fb0a6', '#8fd8cb', '#17347a', '#f4ead2'], 0.2);
      for (let q = 0; q < 4; q++) leaf(c, i * 512 + Math.cos(q / 4 * TAU + 0.78) * 14, j * 512 + Math.sin(q / 4 * TAU + 0.78) * 14, q / 4 * TAU + 0.78, 74, 20, '#e9dfc4', '#c9b78c');
      flower(c, i * 512, j * 512, 36, 6, ['#c2502f', '#e59a6a', '#8f2f22', '#f4ead2'], 0.4);
    }
  });
  for (let i = 0; i < 4; i++) for (const c of [0, 1]) ink(x => (c ? x.fillRect(i * 256 - 2, 0, 4, 1024) : x.fillRect(0, i * 256 - 2, 1024, 4)), 'rgba(24,26,40,.62)', JOINT + 40); // the joints between tiles of a hand's length
  speckle(skin, 1024, 1024, rnd, 1200, 'rgba(0,8,30,.14)', 'rgba(255,255,255,.1)');
});

/** Bricks for walking on, laid as a herringbone. 1.76 m. */
const herringbone = k => laid(1024, 1024, k, (ink, skin) => {
  const rnd = random(77), u = 64, gap = 6;
  ink(c => c.fillRect(0, 0, 1024, 1024), '#6e563f', JOINT);
  speckle(skin, 1024, 1024, rnd, 3600, 'rgba(30,18,8,.24)', 'rgba(230,205,165,.2)');
  const tone = () => { const v = rnd(); return hue(v < 0.16 ? '#9c6444' : v < 0.34 ? '#cba27a' : v < 0.42 ? '#a07a5c' : '#b98560', 0.86 + rnd() * 0.24); };
  for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) {
    const at = ((i - j) % 4 + 4) % 4; if (at !== 0 && at !== 3) continue;
    const w = at ? 1 : 2, h = at ? 2 : 1, c = tone(), y = CLAY - 14 + rnd() * 28;
    for (const dx of i + w > 16 ? [0, -1024] : [0]) for (const dy of j + h > 16 ? [0, -1024] : [0]) { const own = random(i * 31 + j * 7 + 5); block(ink, skin, own, i * u + dx + gap / 2, j * u + dy + gap / 2, w * u - gap, h * u - gap, c, y); }
  }
});

/** A sun of cut stone and glazed tile, for the middle of things: sixteen rays, a ring of stars, a rose. */
const sun = k => laid(1024, 1024, k, (ink, skin) => {
  const m = 512, rnd = random(16), STONE = '#d9ccb0', disc = (r, tint, high) => ink(c => { c.beginPath(); c.arc(m, m, r, 0, TAU); c.fill(); }, tint, high);
  const kite = (a, r0, r1, r2, w, tint, high) => ink(c => { c.beginPath(); c.moveTo(m + Math.cos(a) * r0, m + Math.sin(a) * r0); c.lineTo(m + Math.cos(a + w) * r1, m + Math.sin(a + w) * r1); c.lineTo(m + Math.cos(a) * r2, m + Math.sin(a) * r2); c.lineTo(m + Math.cos(a - w) * r1, m + Math.sin(a - w) * r1); c.closePath(); c.fill(); }, tint, high);
  ink(c => c.fillRect(0, 0, 1024, 1024), STONE, CLAY);
  disc(508, '#5e4a36', JOINT); disc(500, STONE, CLAY); disc(462, '#5e4a36', JOINT); disc(456, COBALT[0], GLAZE);
  for (let q = 0; q < 48; q++) { const a = q / 48 * TAU; ink(c => { star(c, m + Math.cos(a) * 436, m + Math.sin(a) * 436, 17, 0.6, a); c.fill(); }, q % 2 ? OCHRE : CREAM, GLAZE); }
  disc(414, '#5e4a36', JOINT); disc(408, '#c08a62', CLAY);
  const n = 16;
  for (let q = 0; q < n; q++) { // between the rays: kites of turquoise and cream
    const a = (q + 0.5) / n * TAU; kite(a, 214, 322, 410, 0.176, '#5e4a36', JOINT); kite(a, 226, 322, 398, 0.155, TURQUOISE[q % 2], GLAZE); kite(a, 262, 322, 366, 0.09, CREAM, GLAZE);
  }
  for (let q = 0; q < n; q++) { const a = q / n * TAU; kite(a, 120, 262, 410, 0.17, '#5e4a36', JOINT); kite(a, 128, 262, 400, 0.153, STONE, CLAY + 6); kite(a, 190, 268, 366, 0.075, COBALT[1], GLAZE); kite(a, 225, 270, 330, 0.034, OCHRE, GLAZE); }
  for (let q = 0; q < n; q++) { const a = (q + 0.5) / n * TAU; ink(c => { star(c, m + Math.cos(a) * 196, m + Math.sin(a) * 196, 27, 0.68, a); c.fill(); }, q % 2 ? RUST : COBALT[0], GLAZE); }
  disc(166, '#5e4a36', JOINT); disc(160, TURQUOISE[2], GLAZE); ink(c => { star(c, m, m, 158); c.fill(); }, CREAM, GLAZE); ink(c => { star(c, m, m, 140); c.fill(); }, COBALT[0], GLAZE);
  flower(skin, m, m, 108, 8, ['#f2e7cb', '#dcc58d', '#c2502f', '#fff6e2'], TAU / 16);
  speckle(skin, 1024, 1024, rnd, 9000, 'rgba(50,32,16,.13)', 'rgba(255,246,224,.12)');
});

const f = v => v.toFixed(5);
const GLSL = /* glsl */`uniform float uDusk; varying vec3 vAt; float glassy = 0.; ${NOISE_GLSL}
vec3 raised(vec3 N, vec3 p, vec2 dh, float deep){ vec3 px = dFdx(p), py = dFdy(p), r1 = cross(py, N), r2 = cross(N, px); float det = dot(px, r1); return normalize(abs(det) * N - deep * sign(det) * (dh.x * r1 + dh.y * r2)); }`;
const placed = shader => { shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = position;'); };
const NEARLY = `{ float before = length(vViewPosition); if (before < 1.9 && fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) > smoothstep(1., 1.9, before)) discard; } // a pier right before the lens thins away`;

/** What stands: walls and piers. A picture moved 64 to the right is the same brickwork without its glazed bricks. */
const walls = (map, key, { clay = 0.86, glaze = 0.2, deep = 0.006, more = {} } = {}) => patch(new THREE.MeshStandardMaterial({ map, vertexColors: true, roughness: 0.8, envMapIntensity: 1, ...more }), key, shader => {
  placed(shader);
  shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\n${GLSL}`).replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>\n${NEARLY}`)
    .replace('#include <map_fragment>', `vec4 laid_ = texture2D(map, vMapUv); glassy = smoothstep(.74, .88, laid_.a);
      ${key === 'brick' ? 'if (vMapUv.x > 48.) { vec2 b = floor(vMapUv * 20.); laid_.rgb = mix(laid_.rgb, vec3(.64, .4, .175) * (.8 + .4 * hash21(b)), glassy); laid_.a = min(laid_.a, .6); glassy = 0.; }' : ''}
      diffuseColor.rgb *= laid_.rgb;`)
    .replace('#include <color_fragment>', `#include <color_fragment>
      { vec3 facing = abs(cross(dFdx(vAt), dFdy(vAt))); vec2 on = facing.x > facing.z ? vAt.zy : vAt.xy; if (facing.y > max(facing.x, facing.z)) on = vAt.xz;
        float worn = fbm2(mat2(.8, .6, -.6, .8) * on * .75), runs = smoothstep(.55, .95, vnoise(vec2(on.x * 5., on.y * .5)));
        diffuseColor.rgb *= mix(vec3(1.32, 1.06, .96), vec3(1.), uDusk) * (.78 + .36 * worn) * (1. - .12 * runs * (1. - glassy)); } // the light under the leaves is green`)
    .replace('#include <roughnessmap_fragment>', `float roughnessFactor = mix(${f(clay)}, ${f(glaze)} + .12 * vnoise(vMapUv * 23.), glassy);`)
    .replace('#include <normal_fragment_maps>', `{ float off = length(vViewPosition); if (off < 13.) { vec2 gx = dFdx(vMapUv), gy = dFdy(vMapUv); float h = laid_.a;
        vec2 dh = vec2(textureGrad(map, vMapUv + gx, gx, gy).a - h, textureGrad(map, vMapUv + gy, gx, gy).a - h); normal = raised(normal, -vViewPosition, dh, ${f(deep)} * smoothstep(13., 7., off) * faceDirection); } }`);
});

/** Where a great sun lies in the floor: [x, z, radius] in the court. */
export const SUNS = [[0, 13.9, 2.36], [-15.4, 4.6, 2.3], [18.9, -20.4, 3.3], [-18.9, -20.4, 2.3], [21.4, 13.2, 1.7]];
/**
 * The floor of the court. Its pattern follows the terrace's eight walls inside and the parapet's twelve sides outside; bands of pale
 * stone run between their corners, and the fields are herringbone brick. All of it is worked out where it is seen, so no edge blurs.
 */
function paving(bricks, tiles, suns) {
  const { mosque: m } = TREES;
  return patch(new THREE.MeshStandardMaterial({ map: bricks, vertexColors: true, roughness: 0.8, envMapIntensity: 0.9 }), 'paving', shader => {
    placed(shader);
    shader.uniforms.uTiles = { value: tiles }; shader.uniforms.uSuns = { value: suns };
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\n${GLSL}
        uniform sampler2D uTiles, uSuns; vec2 at_, gx_, gy_; int which = 0; float high_ = .5;
        const vec3 SUNS[${SUNS.length}] = vec3[${SUNS.length}](${SUNS.map(q => `vec3(${q.map(f).join(', ')})`).join(', ')});
        void use(int k, vec2 uv, vec2 gx, vec2 gy){ which = k; at_ = uv; gx_ = gx; gy_ = gy; }
        float strip(float d, float wide, float px){ return (1. - smoothstep(wide - px, wide + px, abs(d))) * min(1., wide / px); }`)
      .replace('#include <map_fragment>', `
        vec2 world = vAt.xz - vec2(${f(m.x)}, ${f(m.z)}), c = vec2(world.x * ${f(Math.cos(TERRACE.way))} - world.y * ${f(Math.sin(TERRACE.way))}, world.x * ${f(Math.sin(TERRACE.way))} + world.y * ${f(Math.cos(TERRACE.way))});
        vec2 cx = dFdx(c), cy = dFdy(c); float px = max(length(cx), length(cy)) * .6;
        vec2 q = c + vec2(0., ${f(TERRACE.back)}); float turn_ = floor(atan(q.x, q.y) / ${f(TAU / 8)} + .5) * ${f(TAU / 8)}; vec2 out_ = vec2(sin(turn_), cos(turn_)), side_ = vec2(out_.y, -out_.x);
        float r = dot(q, out_), s = dot(q, side_), mitre = (r * ${f(Math.tan(Math.PI / 8))} - abs(s)) * ${f(Math.cos(Math.PI / 8))};
        vec2 w = vAt.xz - vec2(${f(PATIO.x)}, ${f(PATIO.z)}); float turn2 = (floor(atan(w.y, w.x) / ${f(TAU / 12)}) + .5) * ${f(TAU / 12)}; vec2 out2 = vec2(cos(turn2), sin(turn2)), side2 = vec2(-out2.y, out2.x);
        float e = ${f(PATIO.r * Math.cos(TAU / 24))} - dot(w, out2), s2 = dot(w, side2), mitre2 = (dot(w, out2) * ${f(Math.tan(TAU / 24))} - abs(s2)) * ${f(Math.cos(TAU / 24))};
        vec2 wx = dFdx(vAt.xz), wy = dFdy(vAt.xz);
        float line = 0., blue = 0., near_ = 1e3; vec2 slab = vec2(s, r); vec3 sunny = SUNS[0];
        for (int i = 0; i < ${SUNS.length}; i++) { float d = length(c - SUNS[i].xy) - SUNS[i].z; if (d < near_) { near_ = d; sunny = SUNS[i]; } }
        bool way_ = abs(c.x) < 2.62 && c.y > 10.6 && c.y < 21.;
        mat2 slant = mat2(.70711, .70711, -.70711, .70711) * .56818;
        use(0, slant * vec2(s, r), slant * vec2(dot(cx, side_), dot(cx, out_)), slant * vec2(dot(cy, side_), dot(cy, out_)));
        // a row of small suns down the middle of each field
        { float n = floor(s / 3.6 + .5); vec2 o = vec2(s - n * 3.6, r - 21.15); float d = length(o); if (d < .68 && turn_ != 0.) { use(2, o / 1.32 + .5, vec2(dot(cx, side_), dot(cx, out_)) / 1.32, vec2(dot(cy, side_), dot(cy, out_)) / 1.32); line = strip(d - .67, .008, px); } }
        if (mitre < .36) { which = 3; slab = vec2(r, mitre + 7.); blue = strip(mitre - .29, .028, px); line = strip(mitre - .36, .007, px); }
        if (way_) { float a = abs(c.x); slab = c * vec2(1., 1.) + vec2(.45, 0.); which = 3; if (a > 2.02 && a < 2.47) use(1, vec2(c.y, a - 2.02) / .9, vec2(cx.y, cx.x * sign(c.x)) / .9, vec2(cy.y, cy.x * sign(c.x)) / .9); blue = max(strip(a - 1.96, .028, px), strip(a - 2.53, .028, px)); line = strip(a - 2.61, .008, px); }
        else if (r < 18.15 && r > 15.) { which = 3; slab = vec2(s, r); if (r > 17.15 && r < 17.6) use(1, vec2(s, r - 17.15) / .9, vec2(dot(cx, side_), dot(cx, out_)) / .9, vec2(dot(cy, side_), dot(cy, out_)) / .9); blue = max(strip(r - 17.09, .028, px), strip(r - 17.66, .028, px)); line = strip(r - 18.14, .008, px); }
        if (near_ < .34) { which = 3; vec2 o = c - sunny.xy; slab = vec2(atan(o.x, o.y) * sunny.z, near_ + 9.); blue = strip(near_ - .26, .028, px); line = strip(near_ - .33, .008, px); if (near_ < 0.) use(2, o / sunny.z * .5 + .5, cx / sunny.z * .5, cy / sunny.z * .5); }
        if (e < 2.5) { which = 3; slab = vec2(s2, e + 13.); if (e > .95 && e < 1.85 && mitre2 > .3) use(1, vec2(s2, e - .95) / .9, vec2(dot(wx, side2), -dot(wx, out2)) / .9, vec2(dot(wy, side2), -dot(wy, out2)) / .9); blue = max(max(strip(e - .89, .028, px), strip(e - 1.91, .028, px)), strip(mitre2 - .24, .028, px) * step(.9, e) * step(e, 1.9)); line = max(strip(e - 2.49, .008, px), e > 1.94 ? 0. : 0.); }
        vec3 base_; 
        if (which == 0) { vec4 t = textureGrad(map, at_, gx_, gy_); base_ = t.rgb; high_ = t.a; }
        else if (which == 1) { vec4 t = textureGrad(uTiles, at_, gx_, gy_); base_ = mix(t.rgb, vec3(dot(t.rgb, vec3(.3, .55, .15))), .12) * .92; high_ = t.a; glassy = .75 * smoothstep(.74, .88, t.a); }
        else if (which == 2) { vec4 t = textureGrad(uSuns, at_, gx_, gy_); base_ = t.rgb; high_ = t.a; glassy = .75 * smoothstep(.74, .88, t.a); }
        else { // pale stone, cut in slabs
          vec2 cell = vec2(.9, .45), g = slab / cell; g.x += .5 * mod(floor(g.y), 2.); vec2 i = floor(g), b = (g - i) * cell; float joint = min(min(b.x, cell.x - b.x), min(b.y, cell.y - b.y)), tint = hash21(i + 3.);
          float cloud = fbm2(slab * 1.7 + tint * 40.), vein = abs(vnoise(slab * vec2(2.1, 3.3) + tint * 17.) - .5);
          base_ = mix(vec3(.6, .5, .36), vec3(.74, .65, .5), tint) * (.82 + .32 * cloud) * (1. - .16 * (1. - smoothstep(.0, .05, vein))); line = max(line, .8 * strip(joint, .005, px)); high_ = .6; }
        base_ = mix(base_, vec3(.03, .29, .3) * (.8 + .4 * vnoise(slab * 9.)), blue); glassy = mix(glassy, .8, blue);
        base_ *= 1. - .62 * line; glassy *= 1. - line;
        diffuseColor.rgb *= base_;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        { float worn = fbm2(vAt.xz * .33), fine_ = vnoise(vAt.xz * 2.3), damp = smoothstep(.56, .78, fbm2(vAt.xz * .19 + 11.));
          diffuseColor.rgb *= mix(vec3(1.26, 1.05, .95), vec3(1.), uDusk) * (.76 + .3 * worn + .1 * fine_) * (1. - .16 * damp);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.62, .74, .42), .5 * (1. - smoothstep(.24, .4, high_)) * smoothstep(.5, .7, worn)); } // moss in the joints, here and there`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(which == 3 ? .52 : .84, .24, glassy) + .1 * (vnoise(vAt.xz * 7.) - .5);')
      .replace('#include <normal_fragment_maps>', `{ float off = length(vViewPosition); if (off < 11. && which < 3) { vec2 a = at_ + gx_, b = at_ + gy_; vec2 dh = which == 0 ? vec2(textureGrad(map, a, gx_, gy_).a, textureGrad(map, b, gx_, gy_).a) : which == 1 ? vec2(textureGrad(uTiles, a, gx_, gy_).a, textureGrad(uTiles, b, gx_, gy_).a) : vec2(textureGrad(uSuns, a, gx_, gy_).a, textureGrad(uSuns, b, gx_, gy_).a);
          normal = raised(normal, -vViewPosition, dh - high_, .0065 * smoothstep(11., 6., off)); } }`);
  });
}

export const LAID = ['brick', 'stars', 'vines', 'paving'];
export const pictures = k => ({ brick: brick(k), stars: stars(k), vines: vines(k), herringbone: herringbone(k), sun: sun(k) });
export function tilework(k = 1) {
  const p = pictures(k);
  return { brick: walls(p.brick, 'brick'), stars: walls(p.stars, 'stars', { deep: 0.004 }), vines: walls(p.vines, 'vines', { deep: 0.003 }), paving: paving(p.herringbone, p.stars, p.sun) };
}
