// Knotted rugs, drawn once on one sheet: two round ones, a large one for a reading room, a runner that repeats, and
// small mats. Close by, every knot is seen on its own, and the wool changes a little from row to row as real dye does.
import * as THREE from 'three';
import { random } from './world.js';
import { CLOSE_GLSL, NOISE_GLSL } from './shading.js';

const TAU = Math.PI * 2, S = 1024;
/** Where each rug lies on the sheet: x, y, width, height. */
const LIES = { sun: [4, 4, 504, 504], night: [516, 4, 504, 504], hall: [4, 516, 640, 434], lake: [4, 516, 640, 434], runner: [656, 512, 160, 512], mat0: [832, 518, 188, 80], mat1: [832, 606, 188, 80], mat2: [832, 694, 188, 80], mat3: [832, 782, 188, 80] };
const MADDER = '#702a1e', DEEP = '#4d140f', NIGHT = '#17223f', INK = '#0e1428', CREAM = '#d8c19a', OCHRE = '#b9782c', TEAL = '#1d4d4c', MOSS = '#4d5a2a', ROSE = '#b5553c';

let sheet;
function picture(size) {
  const canvas = document.createElement('canvas'), c = canvas.getContext('2d'), rnd = random(515);
  canvas.width = canvas.height = size;
  c.scale(size / S, size / S);
  c.lineCap = c.lineJoin = 'round';
  const leaf = (x, y, a, l, w, fill) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = fill; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(l * 0.4, -w, l, 0); c.quadraticCurveTo(l * 0.4, w, 0, 0); c.fill(); c.restore(); };
  const flower = (x, y, r, petals, fill, heart, turn = 0) => { for (let i = 0; i < petals; i++) leaf(x, y, turn + i / petals * TAU, r, r * 1.5 / petals * 1.7, fill); c.fillStyle = heart; c.beginPath(); c.arc(x, y, r * 0.3, 0, TAU); c.fill(); };
  const diamond = (x, y, w, h, fill) => { c.fillStyle = fill; c.beginPath(); c.moveTo(x - w, y); c.lineTo(x, y - h); c.lineTo(x + w, y); c.lineTo(x, y + h); c.fill(); };
  const curl = (points, colour, wide) => { c.strokeStyle = colour; c.lineWidth = wide; c.beginPath(); c.moveTo(...points[0]); c.bezierCurveTo(...points[1], ...points[2], ...points[3]); c.stroke(); };
  const disc = (r, fill) => { c.fillStyle = fill; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); };
  const about = (n, draw) => { for (let i = 0; i < n; i++) { c.save(); c.rotate(i / n * TAU); draw(i); c.restore(); } };
  const star = (n, out, inn, fill, turn = 0) => { c.fillStyle = fill; c.beginPath(); for (let i = 0; i <= n * 2; i++) { const a = turn + i / n / 2 * TAU, r = i % 2 ? inn : out; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.fill(); };

  const round = (at, [field, border, thread, warm, accent], draw) => {
    c.save(); c.translate(at[0] + at[2] / 2, at[1] + at[3] / 2);
    about(230, () => { c.strokeStyle = rnd() < 0.5 ? '#cbb58d' : '#a8946c'; c.lineWidth = 1.7; c.beginPath(); c.moveTo(238, 0); c.lineTo(246 + rnd() * 5, (rnd() - 0.5) * 5); c.stroke(); }); // the fringe
    disc(241, INK); disc(237, thread); disc(233, border);
    about(36, i => { flower(214, 0, 13, 6, i % 2 ? thread : warm, accent, 0.3); curl([[214, 7], [226, 14], [200, 22], [213, 30]], accent, 2.2); leaf(222, 18, 0.7, 10, 3.4, MOSS); leaf(205, 20, 2.4, 10, 3.4, MOSS); });
    disc(196, thread); disc(192, INK); about(72, i => { c.fillStyle = i % 2 ? warm : thread; c.fillRect(184, -3.4, 6, 6.8); });
    disc(182, thread); disc(179, field);
    draw();
    c.restore();
  };
  // The sun of the town hall: a tree of leaves turning round a many-pointed star.
  round(LIES.sun, [MADDER, NIGHT, CREAM, OCHRE, ROSE], () => {
    about(16, i => {
      curl([[92, 0], [118, 22], [136, -20], [160, 2]], OCHRE, 2.6); curl([[118, 5], [130, 26], [148, 24], [150, 34]], OCHRE, 1.9); curl([[118, 5], [126, -14], [140, -26], [156, -26]], OCHRE, 1.9);
      flower(163, 2, 15, 8, i % 2 ? CREAM : '#c98d4a', DEEP); flower(151, 34, 8, 5, TEAL, CREAM);
      for (const [x, y, a] of [[110, 11, 1.2], [128, 2, -0.9], [140, -8, 0.7], [134, 26, 1.1], [138, -23, -1.2], [104, 6, -0.7]]) leaf(x, y, a, 14, 5, i % 2 ? MOSS : '#6b6a34');
    });
    star(16, 104, 84, CREAM); star(16, 99, 80, NIGHT); star(16, 88, 62, OCHRE, TAU / 32); star(16, 84, 60, DEEP, TAU / 32);
    about(16, i => leaf(30, 0, 0, 46, 8, i % 2 ? CREAM : OCHRE)); disc(33, CREAM); disc(30, NIGHT); star(8, 27, 12, OCHRE); disc(8, CREAM);
  });
  // The night rug: the ringed giant in the middle, moons and stars about it.
  round(LIES.night, [NIGHT, TEAL, CREAM, OCHRE, MADDER], () => {
    for (let i = 0; i < 90; i++) { const a = rnd() * TAU, r = 62 + Math.sqrt(rnd()) * 112, s = 1.5 + rnd() * 2.5; c.save(); c.translate(Math.cos(a) * r, Math.sin(a) * r); c.rotate(rnd() * TAU); star(4, s * 2, s * 0.7, rnd() < 0.7 ? CREAM : OCHRE); c.restore(); }
    about(8, i => { c.save(); c.translate(132, 0); disc(20, i % 2 ? OCHRE : CREAM); c.translate([0, 6, 11, 16, 26, -16, -11, -6][i], 0); disc(19, i ? NIGHT : CREAM); c.restore(); }); // a moon, waxing and waning
    about(8, () => { c.save(); c.rotate(TAU / 16); star(8, 0, 0, CREAM); curl([[96, -14], [112, 10], [134, -10], [152, 14]], TEAL, 3); flower(156, 16, 10, 6, OCHRE, MADDER); c.restore(); });
    star(24, 88, 74, OCHRE); star(24, 84, 71, INK); disc(48, ROSE);
    c.save(); c.beginPath(); c.arc(0, 0, 48, 0, TAU); c.clip(); for (const [y, h, f] of [[-34, 9, OCHRE], [-16, 12, CREAM], [4, 7, MADDER], [18, 10, OCHRE], [34, 6, CREAM]]) { c.fillStyle = f; c.fillRect(-60, y - h / 2, 120, h); } c.restore();
    c.save(); c.rotate(-0.38); c.strokeStyle = CREAM; c.lineWidth = 6; c.beginPath(); c.ellipse(0, 0, 76, 17, 0, -0.12, Math.PI + 0.12); c.stroke(); c.strokeStyle = OCHRE; c.lineWidth = 2; c.beginPath(); c.ellipse(0, 0, 67, 13, 0, -0.1, Math.PI + 0.1); c.stroke(); c.restore();
  });
  { // the great rug of the reading hall: a border of flowers, corners, a long medallion on a field of vines
    const [x, y, w, h] = LIES.hall; c.save(); c.translate(x + w / 2, y + h / 2);
    for (let i = 0; i < 150; i++) for (const s of [-1, 1]) { const q = (i / 149 - 0.5) * (h - 8); c.strokeStyle = rnd() < 0.5 ? '#cbb58d' : '#a8946c'; c.lineWidth = 1.7; c.beginPath(); c.moveTo(s * (w / 2 - 12), q); c.lineTo(s * (w / 2 - 1 - rnd() * 3), q + (rnd() - 0.5) * 3); c.stroke(); }
    const W = w / 2 - 12, H = h / 2 - 2, box = (g, f) => { c.fillStyle = f; c.fillRect(-W + g, -H + g, (W - g) * 2, (H - g) * 2); };
    box(0, INK); box(4, CREAM); box(8, MADDER); box(14, CREAM); box(17, NIGHT); box(62, CREAM); box(65, OCHRE); box(70, INK); box(73, MADDER);
    const side = (n, long, put) => { for (let i = 0; i < n; i++) for (const s of [-1, 1]) { c.save(); put((i + 0.5) / n * long - long / 2, s); c.restore(); } };
    const tendril = k => { flower(0, 0, 15, 8, k % 2 ? CREAM : ROSE, k % 2 ? MADDER : CREAM); for (const s of [-1, 1]) { curl([[s * 8, 6], [s * 18, 16], [s * 22, -14], [s * 31, -6]], OCHRE, 2.4); leaf(s * 19, 4, s > 0 ? 0.9 : 2.2, 14, 4.6, TEAL); leaf(s * 22, -4, s > 0 ? -1.1 : 4.2, 13, 4.6, MOSS); } };
    let k = 0; side(9, (W - 40) * 2 - 30, (q, s) => { c.translate(q, s * (H - 40)); tendril(k++ >> 1); }); side(5, (H - 40) * 2 - 60, (q, s) => { c.translate(s * (W - 40), q); c.rotate(Math.PI / 2); tendril(k++ >> 1); });
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) { c.save(); c.translate(sx * (W - 40), sy * (H - 40)); star(8, 20, 11, OCHRE); disc(6, INK); c.restore(); }
    c.save(); c.beginPath(); c.rect(-W + 73, -H + 73, (W - 73) * 2, (H - 73) * 2); c.clip();
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) { c.save(); c.translate(sx * (W - 73), sy * (H - 73)); star(16, 92, 78, CREAM); star(16, 88, 75, TEAL); star(16, 62, 50, OCHRE); star(16, 58, 47, NIGHT); about(12, () => flower(38, 0, 9, 5, CREAM, ROSE)); c.restore(); }
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) { c.save(); c.scale(sx, sy); curl([[20, 118], [70, 96], [96, 128], [150, 104]], OCHRE, 2.6); curl([[118, 6], [160, 26], [150, 58], [204, 48]], OCHRE, 2.6); curl([[150, 104], [186, 84], [176, 62], [204, 48]], OCHRE, 2.2); for (const [a, b, r, p, f] of [[70, 110, 14, 8, CREAM], [150, 104, 11, 6, '#c98d4a'], [204, 48, 14, 8, CREAM], [160, 34, 9, 5, TEAL], [112, 114, 8, 5, TEAL], [186, 78, 8, 5, ROSE]]) flower(a, b, r, p, f, DEEP); for (const [a, b, t] of [[44, 108, -0.8], [92, 114, 0.9], [130, 110, -0.9], [140, 18, 1.0], [156, 46, 2.4], [176, 52, 0.7], [172, 94, -0.4], [190, 62, 2.2]]) leaf(a, b, t, 16, 5.4, a % 4 ? MOSS : '#6b6a34'); c.restore(); }
    c.save(); c.scale(1.5, 1); star(16, 100, 86, CREAM); star(16, 96, 83, NIGHT); star(16, 72, 60, OCHRE); star(16, 68, 57, DEEP); c.restore();
    about(12, i => { c.save(); c.scale(1.5, 1); c.restore(); }); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; flower(Math.cos(a) * 118, Math.sin(a) * 78, 9, 6, i % 2 ? CREAM : OCHRE, MADDER); }
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; leaf(Math.cos(a) * 34, Math.sin(a) * 22, Math.atan2(Math.sin(a) * 0.66, Math.cos(a)), 44, 7, i % 2 ? CREAM : OCHRE); } star(8, 26, 13, CREAM); star(8, 21, 10, TEAL); disc(6, OCHRE);
    c.restore(); c.restore();
  }
  { // the runner: lozenges down the middle, a small border; its two ends meet
    const [x, y, w, h] = LIES.runner; c.save(); c.translate(x + w / 2, y);
    for (const [g, f] of [[0, INK], [3, OCHRE], [6, NIGHT], [26, CREAM], [28, '#451320']]) { c.fillStyle = f; c.fillRect(-w / 2 + g, 0, w - g * 2, h); }
    for (let i = 0; i < 16; i++) for (const s of [-1, 1]) { flower(s * 64, (i + 0.5) * 32, 9, 6, i % 2 ? CREAM : OCHRE, MADDER); leaf(s * 64, i * 32 + 4, 0.4, 8, 3, MOSS); leaf(s * 64, i * 32 - 4 + (i ? 0 : 512), Math.PI - 0.4, 8, 3, MOSS); }
    for (let i = 0; i < 4; i++) { const q = (i + 0.5) * 128; diamond(0, q, 48, 60, CREAM); diamond(0, q, 45, 56, i % 2 ? TEAL : MADDER); diamond(0, q, 32, 40, OCHRE); diamond(0, q, 29, 36, NIGHT); flower(0, q, 21, 8, CREAM, ROSE); for (const s of [-1, 1]) { flower(s * 36, i * 128, 8, 6, OCHRE, CREAM); if (!i) flower(s * 36, h, 8, 6, OCHRE, CREAM); for (const t of [-1, 1]) leaf(s * 24, q + t * 44, s > 0 ? t * 0.6 : Math.PI - t * 0.6, 17, 4.5, MOSS); } }
    c.restore();
  }
  [[MADDER, NIGHT, CREAM, OCHRE], [NIGHT, MADDER, OCHRE, CREAM], ['#8a5a20', DEEP, CREAM, TEAL], [TEAL, DEEP, CREAM, OCHRE]].forEach(([field, mid, thread, warm], n) => { // mats before the stalls
    const [x, y, w, h] = LIES['mat' + n]; c.save(); c.translate(x + w / 2, y + h / 2);
    for (let i = 0; i < 34; i++) for (const s of [-1, 1]) { c.strokeStyle = '#bda77f'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(s * (w / 2 - 8), (i / 33 - 0.5) * (h - 5)); c.lineTo(s * (w / 2 - 1), (i / 33 - 0.5) * (h - 5) + (rnd() - 0.5) * 2); c.stroke(); }
    for (const [g, f] of [[0, INK], [2, thread], [4, mid], [13, thread], [15, field]]) { c.fillStyle = f; c.fillRect(-w / 2 + 8 + g, -h / 2 + g, w - 16 - g * 2, h - g * 2); }
    for (let i = 0; i < 20; i++) for (const s of [-1, 1]) diamond((i / 19 - 0.5) * (w - 34), s * (h / 2 - 8.5), 3.4, 3, i % 2 ? thread : warm);
    for (const q of [-46, 0, 46]) { diamond(q, 0, 25, 23, thread); diamond(q, 0, 22, 20, mid); if (n % 2) flower(q, 0, 13, 6, warm, thread); else { diamond(q, 0, 12, 11, warm); diamond(q, 0, 6, 5.5, field); } }
    for (const q of [-23, 23]) for (const s of [-1, 1]) flower(q, s * 15, 7, 6, warm, thread);
    c.restore();
  });
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8; map.flipY = false;
  return map;
}

/** GLSL for the wool: colour from the sheet read knot by knot, with the pile and the dye of each row. */
export const WOOL = `{ vec2 on = vMapUv * ${S}., spot = fract(on) - .5, row = floor(on); float thin = max(fwidth(on.x), fwidth(on.y)), near = smoothstep(.75, .2, thin);
  vec4 soft = texture2D(map, vMapUv), knot = near > 0. ? textureLod(map, (row + .5) / ${S}., 0.) : soft; soft = mix(soft, knot, near); if (soft.a < .5) discard;
  float dye = .84 + .32 * vnoise(vec2(row.y * .13, floor(row.x / 160.) * 3.)) * .6 + .12 * vnoise(row * vec2(.021, .37)); // rows from different baths
  vec2 lean = spot + vec2(hash21(row) - .5, hash21(row + 9.) - .5) * .3; float tuft = mix(.86, 1.12 - 1.5 * dot(lean, lean), near) * (1. + (hash21(row + 3.) - .5) * .3 * near);
  diffuseColor.rgb *= soft.rgb * dye * tuft * mix(.82, 1.06, smoothstep(.2, .7, vnoise(on * .035 + 3.))); }`;

let wool;
/** The wool itself, for places with their own lamplight; `own` is ownMaterial from nook.js. */
export function rugMaterial(own) {
  return wool ||= own(new THREE.MeshStandardMaterial({ map: sheet ||= picture(matchMedia('(pointer: coarse)').matches ? S / 2 : S), vertexColors: true, roughness: 1, side: THREE.DoubleSide }), 'rug');
}
export const WOOL_GLSL = NOISE_GLSL + CLOSE_GLSL;

/** Lay a rug. at(u, v): where a spot of it lies, u along its picture's width, v along its height; both 0..1. */
export function layRug(kit, which, at, across, down, { from = 0, to = 1 } = {}) {
  const [x, y, w, h] = LIES[which], first = kit.uv.length;
  kit.sheet(at, across, down, which === 'lake' ? [0.62, 1.25, 1.5] : [1, 1, 1], { uv: [1, 1], tile: 1 });
  for (let i = first; i < kit.uv.length; i += 2) { kit.uv[i] = (x + kit.uv[i] * w) / S; kit.uv[i + 1] = (y + (from + (to - from) * kit.uv[i + 1]) * h) / S; }
}
/** A round one: at(x, z) with x, z in -1..1. */
export function layRound(kit, which, at, sides = 40, rings = 8, hole = 0) {
  const [x, y, w, h] = LIES[which], first = kit.uv.length, spots = [], put = (u, v) => { const a = u * TAU, r = hole + (1 - hole) * v; return [Math.cos(a) * r, Math.sin(a) * r]; };
  for (let j = 0; j <= rings; j++) for (let i = 0; i <= sides; i++) spots.push(put(i / sides, j / rings));
  kit.sheet((u, v) => at(...put(u, v)), sides, rings, [1, 1, 1], { uv: [1, 1], tile: 1 });
  spots.forEach(([a, b], i) => { kit.uv[first + i * 2] = (x + (a * 0.5 + 0.5) * w) / S; kit.uv[first + i * 2 + 1] = (y + (b * 0.5 + 0.5) * h) / S; });
}
