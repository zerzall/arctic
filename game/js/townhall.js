// The town hall of Highbough, in the middle of the ring of trees: eight walls of plaster and dark timber, windows of coloured
// glass, two sweeping roofs, a bell under a ringed world of brass, and inside, the table with the map that the town meets round.
import * as THREE from 'three';
import { addSolid, mix, random, smooth } from './world.js';
import { byHour } from './shading.js';
import { HALL, TREES } from './decks.js';
import { addBox } from './hollows.js';
import { lamps } from './forest.js';
import { Kit, vec } from './kit.js';
import { layRound } from './rugs.js';
import { addPool } from './light.js';
import { GOLD as WARM, Nook, nookMaterials, ownMaterial } from './nook.js';
import { apex, arch, slab, turned, voussoirs } from './mosque.js';
import { hangMap, shopSign, write } from './signs.js';

const TAU = Math.PI * 2, T8 = Math.tan(Math.PI / 8);
const OAK = [1.25, 0.88, 0.58], DARK = [0.62, 0.42, 0.28], PALE = [1.65, 1.3, 0.92], POST = [0.95, 0.7, 0.5], LIME = [0.86, 0.76, 0.6], GILT = [1, 0.72, 0.3], BRONZE = [0.55, 0.32, 0.15], STONE = [0.33, 0.28, 0.22];
const RUST = [0.62, 0.18, 0.08], TEAL = [0.06, 0.26, 0.3], OCHRE = [0.86, 0.5, 0.14], CREAM = [0.95, 0.86, 0.68];
const dim = (c, k) => [c[0] * k, c[1] * k, c[2] * k];

/** Coloured glass, the clock, a banner, a painted sky and a painted wall, all on one sheet. */
function paintings(big) {
  const canvas = document.createElement('canvas'), c = canvas.getContext('2d'), rnd = random(77);
  canvas.width = canvas.height = big ? 1024 : 512;
  if (!big) c.scale(0.5, 0.5);
  // -- two windows, 256 x 512 each: the tree that holds the town, and the ringed giant over the forest
  for (const k of [0, 1]) {
    c.save();
    c.translate(k * 256, 0);
    c.beginPath(); c.rect(0, 0, 256, 512); c.clip();
    const sky = c.createLinearGradient(0, 0, 0, 512);
    for (const [q, v] of k ? [[0, '#14245c'], [0.4, '#3c5fae'], [0.68, '#f0a23c'], [1, '#c8491d']] : [[0, '#2b7f8e'], [0.45, '#f6c860'], [0.8, '#f08a2e'], [1, '#6f2a12']]) sky.addColorStop(q, v);
    c.fillStyle = sky; c.fillRect(0, 0, 256, 512);
    if (k) {
      c.fillStyle = '#e8b06a'; c.beginPath(); c.arc(128, 172, 62, 0, TAU); c.fill();
      for (const [y, v] of [[-34, '#c86e3a'], [-8, '#f3cf90'], [18, '#b4562b'], [40, '#e09a58']]) { const r = Math.sqrt(62 * 62 - y * y); c.fillStyle = v; c.fillRect(128 - r, 172 + y, r * 2, 11); }
      c.save(); c.translate(128, 172); c.rotate(-0.32); c.scale(1, 0.24); for (const [r, w, v] of [[92, 9, '#ffe9b4'], [106, 6, '#d99a4c'], [117, 4, '#fff3cf']]) { c.strokeStyle = v; c.lineWidth = w; c.beginPath(); c.arc(0, 0, r, -0.12, Math.PI + 0.12); c.stroke(); } c.restore();
      for (let i = 0; i < 9; i++) { const x = i * 31 + 4, h = 90 + rnd() * 120; c.fillStyle = ['#1d5a44', '#2f7d4a', '#12433a'][i % 3]; c.beginPath(); c.moveTo(x - 26, 512); c.lineTo(x, 512 - h); c.lineTo(x + 26, 512); c.fill(); }
    } else {
      c.strokeStyle = '#5a2b12'; c.lineCap = 'round';
      const limb = (x, y, a, l, w) => { const X = x + Math.cos(a) * l, Y = y + Math.sin(a) * l; c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.lineTo(X, Y); c.stroke(); if (w > 4) for (const t of [-0.52, 0.08, 0.56]) limb(X, Y, a + t + (rnd() - 0.5) * 0.2, l * 0.72, w * 0.62); else { c.fillStyle = ['#3f9a4c', '#8cc152', '#1f7a5a', '#e2b13a'][Math.floor(rnd() * 4)]; c.beginPath(); c.arc(X, Y, 15 + rnd() * 9, 0, TAU); c.fill(); } };
      limb(128, 520, -Math.PI / 2, 150, 40);
      for (const [x, y] of [[70, 318], [128, 270], [188, 326], [100, 384], [160, 392]]) { c.fillStyle = '#fff0b8'; c.beginPath(); c.arc(x, y, 9, 0, TAU); c.fill(); c.fillStyle = '#7a2c10'; c.beginPath(); c.moveTo(x - 16, y - 6); c.lineTo(x, y - 24); c.lineTo(x + 16, y - 6); c.fill(); }
    }
    c.strokeStyle = 'rgba(20,10,6,.9)'; c.lineWidth = 3.2; // lead between the panes
    for (let y = 0; y < 560; y += 62) for (let x = -32; x < 290; x += 64) { const o = (y / 62) % 2 * 32; c.beginPath(); c.moveTo(x + o, y); c.lineTo(x + o + 32 + (rnd() - 0.5) * 12, y + 31 + (rnd() - 0.5) * 12); c.lineTo(x + o + 64, y); c.moveTo(x + o + 32, y + 31); c.lineTo(x + o + 32, y + 62); c.stroke(); }
    c.lineWidth = 9; c.strokeRect(2, 2, 252, 508);
    c.restore();
  }
  // -- the clock: Oru's rings go round it, 256 x 256
  c.save(); c.translate(640, 128);
  c.fillStyle = '#efdcae'; c.beginPath(); c.arc(0, 0, 126, 0, TAU); c.fill();
  c.strokeStyle = '#3a1a0a'; c.lineWidth = 10; c.beginPath(); c.arc(0, 0, 120, 0, TAU); c.stroke();
  c.lineWidth = 2; for (const r of [106, 74]) { c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke(); }
  c.fillStyle = '#3a1a0a'; c.font = '700 24px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
  for (let k = 0; k < 12; k++) { const a = k / 12 * TAU - TAU / 4; c.fillText(['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'][k], Math.cos(a) * 90, Math.sin(a) * 90); }
  c.fillStyle = '#b4562b'; c.beginPath(); c.arc(0, 0, 20, 0, TAU); c.fill(); c.strokeStyle = '#b9772e'; c.lineWidth = 6; c.save(); c.rotate(-0.4); c.scale(1, 0.3); c.beginPath(); c.arc(0, 0, 40, 0, TAU); c.stroke(); c.restore();
  c.strokeStyle = '#1b0c05'; c.lineCap = 'round'; for (const [a, l, w] of [[-0.4, 52, 9], [1.9, 82, 6]]) { c.lineWidth = w; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * l, Math.sin(a) * l); c.stroke(); }
  c.restore();
  // -- a banner, 256 x 512
  c.save(); c.translate(768, 0);
  c.fillStyle = '#123f46'; c.fillRect(0, 0, 256, 512);
  c.strokeStyle = '#e0b25a'; c.lineWidth = 9; c.strokeRect(14, 14, 228, 484); c.lineWidth = 3; c.strokeRect(27, 27, 202, 458);
  c.fillStyle = '#f0cf86'; c.beginPath(); c.moveTo(112, 430); c.lineTo(118, 250); c.lineTo(138, 250); c.lineTo(144, 430); c.fill();
  for (const [x, y, r] of [[128, 170, 58], [82, 214, 42], [174, 214, 42], [128, 232, 44]]) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  c.fillStyle = '#a3391a'; for (const [x, y] of [[96, 196], [152, 180], [128, 226], [172, 224]]) { c.beginPath(); c.moveTo(x - 13, y + 10); c.lineTo(x, y - 12); c.lineTo(x + 13, y + 10); c.fill(); }
  c.strokeStyle = '#f0cf86'; c.lineWidth = 6; c.beginPath(); c.ellipse(128, 88, 74, 17, -0.2, 0, TAU); c.stroke();
  c.restore();
  // -- the wall behind the chairs: how the town began, 512 x 512
  c.save(); c.translate(512, 512); c.beginPath(); c.rect(0, 0, 512, 512); c.clip();
  { const g = c.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#2c4d63'); g.addColorStop(0.5, '#c98a45'); g.addColorStop(1, '#5a3418'); c.fillStyle = g; c.fillRect(0, 0, 512, 512); }
  c.fillStyle = 'rgba(240,206,140,.9)'; c.beginPath(); c.arc(370, 110, 52, 0, TAU); c.fill(); c.strokeStyle = 'rgba(250,228,170,.9)'; c.lineWidth = 6; c.beginPath(); c.ellipse(370, 110, 96, 18, -0.25, 0, TAU); c.stroke();
  for (let row = 0; row < 3; row++) for (let i = 0; i < 9; i++) { const x = i * 64 + row * 20 - 20 + rnd() * 20, w = 13 + row * 9; c.fillStyle = ['rgba(92,86,66,.7)', 'rgba(70,54,34,.85)', '#3a2412'][row]; c.beginPath(); c.moveTo(x - w * 1.7, 512); c.quadraticCurveTo(x - w * 0.5, 420, x - w * 0.5, 0); c.lineTo(x + w * 0.5, 0); c.quadraticCurveTo(x + w * 0.5, 420, x + w * 1.7, 512); c.fill(); }
  c.strokeStyle = '#f3d79c'; c.lineWidth = 4; for (const [x0, y0, x1, y1] of [[40, 270, 190, 250], [190, 250, 330, 280], [330, 280, 480, 240], [110, 180, 260, 200]]) { c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + 34, x1, y1); c.stroke(); }
  for (const [x, y, s] of [[40, 262, 1], [190, 240, 1.3], [330, 270, 1.1], [480, 232, 1], [110, 174, 0.9], [260, 192, 0.9]]) { c.fillStyle = '#ffdf96'; c.fillRect(x - 13 * s, y - 20 * s, 26 * s, 22 * s); c.fillStyle = '#8e3216'; c.beginPath(); c.moveTo(x - 23 * s, y - 18 * s); c.lineTo(x, y - 48 * s); c.lineTo(x + 23 * s, y - 18 * s); c.fill(); }
  for (let i = 0; i < 7; i++) { const x = 90 + i * 52, y = 470 + (i % 2) * 10; c.fillStyle = ['#e9d7a8', '#c9572b', '#3f8f8c'][i % 3]; c.beginPath(); c.arc(x, y - 42, 9, 0, TAU); c.fill(); c.beginPath(); c.moveTo(x - 15, y + 20); c.lineTo(x - 6, y - 32); c.lineTo(x + 6, y - 32); c.lineTo(x + 15, y + 20); c.fill(); }
  c.strokeStyle = '#2b1408'; c.lineWidth = 18; c.strokeRect(6, 6, 500, 500); c.strokeStyle = '#dcae58'; c.lineWidth = 4; c.strokeRect(18, 18, 476, 476);
  c.restore();
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return map;
}
/** The ceiling: a night with every star the town has named, on a sheet of its own so that each stays sharp. */
function firmament(big) {
  const canvas = document.createElement('canvas'), c = canvas.getContext('2d'), rnd = random(212), S = canvas.width = canvas.height = big ? 1536 : 768;
  c.scale(S / 1536, S / 1536); c.translate(768, 768); c.lineCap = c.lineJoin = 'round';
  { const g = c.createRadialGradient(0, 0, 20, 0, 0, 768); g.addColorStop(0, '#34569f'); g.addColorStop(0.45, '#182e6a'); g.addColorStop(1, '#0b1438'); c.fillStyle = g; c.fillRect(-768, -768, 1536, 1536); }
  for (let k = 0; k < 260; k++) { // a river of far stars across it
    const q = rnd() * 2 - 1, x = q * 760, y = 210 * Math.sin(q * 2.2) + (rnd() + rnd() - 1) * 150, r = 24 + rnd() * 80, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, ['rgba(150,160,230,.085)', 'rgba(226,170,190,.07)', 'rgba(120,200,220,.06)'][k % 3]); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let k = 0; k < 1900; k++) { const near = k % 2, q = rnd() * 2 - 1, a = rnd() * TAU, d = Math.sqrt(rnd()) * 750, x = near ? q * 760 : Math.cos(a) * d, y = near ? 210 * Math.sin(q * 2.2) + (rnd() + rnd() - 1) * 170 : Math.sin(a) * d; c.fillStyle = `rgba(${[255, 226, 255][k % 3]},${225 + rnd() * 30 | 0},${190 + rnd() * 65 | 0},${(0.25 + rnd() * 0.7).toFixed(2)})`; c.beginPath(); c.arc(x, y, 0.8 + rnd() ** 4 * 2.6, 0, TAU); c.fill(); }
  // Gilded circles, ticked like a compass.
  for (const [r, w] of [[178, 4], [190, 1.6], [360, 4], [372, 1.6], [540, 4], [552, 1.6], [712, 6], [728, 2]]) { c.strokeStyle = 'rgba(224,176,92,.85)'; c.lineWidth = w; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke(); }
  for (let k = 0; k < 144; k++) { const a = k / 144 * TAU, l = k % 12 ? (k % 3 ? 6 : 11) : 22; c.strokeStyle = 'rgba(224,176,92,.8)'; c.lineWidth = k % 12 ? 1.6 : 4; c.beginPath(); c.moveTo(Math.cos(a) * 552, Math.sin(a) * 552); c.lineTo(Math.cos(a) * (552 + l), Math.sin(a) * (552 + l)); c.stroke(); }
  const star = (x, y, r) => { const g = c.createRadialGradient(x, y, 0, x, y, r * 4); g.addColorStop(0, 'rgba(255,226,160,.55)'); g.addColorStop(1, 'rgba(255,226,160,0)'); c.fillStyle = g; c.fillRect(x - r * 4, y - r * 4, r * 8, r * 8); c.fillStyle = '#fff1c8'; c.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, d = i % 2 ? r * 0.42 : r * 1.7; c.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); } c.fill(); };
  // The figures: points in a box of their own, and which are joined.
  const figures = [
    ['The Swallow', [[-60, -30], [-22, -6], [0, -34], [22, -6], [62, -26], [0, 18], [-16, 58], [16, 60]], [[0, 1], [1, 2], [2, 3], [3, 4], [1, 5], [3, 5], [5, 6], [5, 7]]],
    ['The Lantern', [[0, -62], [-26, -28], [26, -28], [-34, 14], [34, 14], [-16, 46], [16, 46]], [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 5], [4, 6], [5, 6]]],
    ['The Old Tree', [[0, 64], [2, 14], [-30, -10], [34, -14], [-56, -38], [-14, -48], [22, -56], [62, -34]], [[0, 1], [1, 2], [1, 3], [2, 4], [2, 5], [3, 6], [3, 7]]],
    ['The Fish', [[-62, 0], [-24, -26], [22, -20], [44, 2], [18, 22], [-26, 24], [70, -24], [72, 28]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [3, 6], [3, 7], [6, 7]]],
    ['The Lute', [[-46, 50], [-60, 14], [-26, -4], [-8, 30], [18, -24], [42, -50], [60, -44]], [[0, 1], [1, 2], [2, 3], [3, 0], [2, 4], [4, 5], [5, 6]]],
    ['The Ladder', [[-34, 60], [2, 64], [-24, 14], [10, 18], [-14, -28], [20, -24], [-6, -66], [30, -62]], [[0, 2], [2, 4], [4, 6], [1, 3], [3, 5], [5, 7], [0, 1], [2, 3], [4, 5], [6, 7]]],
  ];
  figures.forEach(([name, points, lines], k) => {
    const a = k / 6 * TAU + 0.3, x = Math.cos(a) * 452, y = Math.sin(a) * 452;
    c.save(); c.translate(x, y); c.rotate(a - Math.PI / 2); c.scale(1.12, 1.12);
    c.strokeStyle = 'rgba(240,214,150,.75)'; c.lineWidth = 2.2; for (const [i, j] of lines) { c.beginPath(); c.moveTo(...points[i]); c.lineTo(...points[j]); c.stroke(); }
    points.forEach(([px, py], i) => star(px, py, 4 + (i * 7 + k) % 5));
    c.restore();
    [...name].forEach((letter, i) => { const b = a + 0.0 - (i - (name.length - 1) / 2) * 0.034; c.save(); c.rotate(b - Math.PI / 2); c.translate(0, 640); c.fillStyle = '#ecc77c'; c.font = 'italic 700 33px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(letter, 0, 0); c.restore(); });
  });
  for (let k = 0; k < 5; k++) { const a = k / 5 * TAU + 0.7, x = Math.cos(a) * 275, y = Math.sin(a) * 275; k === 2 ? 0 : star(x, y, 9 + k); } // the wanderers, and Oru among them
  c.save(); c.translate(Math.cos(2 / 5 * TAU + 0.7) * 272, Math.sin(2 / 5 * TAU + 0.7) * 272); c.rotate(0.5); { const g = c.createRadialGradient(-12, -14, 4, 0, 0, 44); g.addColorStop(0, '#ffe2a0'); g.addColorStop(0.6, '#e08a3c'); g.addColorStop(1, '#8e3a1c'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 42, 0, TAU); c.fill(); } c.strokeStyle = '#ffe9b8'; c.lineWidth = 6; c.beginPath(); c.ellipse(0, 0, 80, 18, 0, -0.35, Math.PI + 0.35); c.stroke(); c.restore();
  const map = new THREE.CanvasTexture(canvas); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
  return map;
}
const spot = (x, y, w, h) => [x / 1024, 1 - (y + h) / 1024, (x + w) / 1024, 1 - y / 1024];

/** One tier of an eight-sided roof: it sweeps up from the eaves, its corners lifted, under rows of split shingles. */
function roof(yard, m, { r0, y0, r1, y1, rows, lift = 0.5, hollowed = 0.62, each = 0.34, tint = [1.15, 0.62, 0.4] }) {
  const { timber, gold, rnd, fine } = yard, keep = timber.at.clone();
  yard.place(m);
  const at = (k, s, t, out = 0) => {
    const r = mix(r0, r1, t) + out * 0.5, y = y0 + (y1 - y0) * (hollowed * Math.max(0, t) ** 1.9 + (1 - hollowed) * t) + lift * Math.abs(s) ** 3 * Math.max(0, 1 - t) ** 2.4 + out, a = k / 8 * TAU, x = s * r * T8;
    return vec(Math.sin(a) * r + Math.cos(a) * x, y, Math.cos(a) * r - Math.sin(a) * x);
  };
  const n = Math.max(3, Math.round(6 * fine)), steps = Math.max(5, Math.round(rows * 0.6));
  for (let k = 0; k < 8; k++) {
    for (const under of [0, 1]) timber.sheet((u, v) => at(k, (under ? 1 - u : u) * 2 - 1, 1 - v, under ? -0.1 : -0.02), n, steps, under ? dim(DARK, 0.75) : dim(DARK, 0.6), { tile: 1.2 });
    const count = Math.max(6, Math.round(rows * Math.max(0.72, fine)));
    for (let j = 0; j < count; j++) {
      const t0 = j / count, t1 = Math.min(1, t0 + 1.7 / count), wide = 2 * mix(r0, r1, t0) * T8, across = Math.max(2, Math.round(wide / (each / Math.max(0.72, fine))));
      for (let i = 0; i < across; i++) {
        const half = 1 / across * 1.06, s = ((i + 0.5 + (j % 2 ? 0.25 : -0.25)) / across) * 2 - 1, a = Math.max(-1, s - half), b = Math.min(1, s + half), up = 0.05 + rnd() * 0.035, cut = (rnd() - 0.5) * 0.3 / count, mossy = rnd() < 0.13;
        const colour = mossy ? yard.tone([0.6, 0.78, 0.36], 0.3) : yard.tone(tint, 0.55), p = [at(k, a, t0 + cut, up), at(k, b, t0 + cut, up), at(k, b, t1, 0.012), at(k, a, t1, 0.012)], u = rnd() * 3, v = rnd() * 3;
        timber.quad(...p, [u, v, u + 0.34, v + 0.6], colour, [1.08, 1.08, 0.5, 0.5]);
        timber.quad(at(k, a, t0 + cut, up - 0.045), at(k, b, t0 + cut, up - 0.045), p[1], p[0], [u, v, u + 0.34, v + 0.05], colour, [0.4, 0.4, 0.75, 0.75]);
      }
    }
    // Hips of dark timber, gilded where they end; rafters under the eaves.
    const hip = Array.from({ length: 9 }, (_, i) => at(k, 1, i / 8, 0.05));
    timber.pole(hip, 0.1, 7, DARK);
    const tip = at(k, 1, 0, 0.05), o = vec(tip.x, 0, tip.z).normalize();
    gold.pole([tip.clone().addScaledVector(o, -0.12), tip.clone().addScaledVector(o, 0.24).add(vec(0, 0.12, 0)), tip.clone().addScaledVector(o, 0.42).add(vec(0, 0.4, 0)), tip.clone().addScaledVector(o, 0.34).add(vec(0, 0.62, 0))], [0.12, 0.09, 0.055, 0.012], 8, GILT);
    for (let i = -3; i <= 3; i++) timber.beam(at(k, i / 3.4, 0.42, -0.2), at(k, i / 3.4, -0.012, -0.13), 0.09, 0.13, yard.tone(OAK, 0.3), 0.75);
    timber.pole(Array.from({ length: 9 }, (_, i) => at(k, i / 4 - 1, 0, -0.04)), 0.07, 6, yard.tone(DARK));
  }
  yard.place(keep);
  return at;
}

export function addTownHall(scene, yard, tex, quality) {
  const t = TREES.hall, fine = quality.town, base = new THREE.Matrix4().makeTranslation(t.x, t.y, t.z), nook = new Nook(808, fine), picture = paintings(fine >= 1);
  const { a: A, sill, walk, step, door } = HALL, W = A * T8, EAVE = 5.3, side = k => base.clone().multiply(new THREE.Matrix4().makeRotationY(k / 8 * TAU)), glass = new Kit(4), face = new Kit(5), night = new Kit(6);
  const { stone, timber, gold, carved, cedar } = yard, sides = [0, 1, 2, 3, 4, 5, 6, 7], isDoor = k => k === 0 || k === 4;
  const put = (kits, m) => { for (const k of kits) k.at.copy(m); }, both = m => { yard.place(m); nook.place(m); put([glass, face], m); };
  const box = (m, x, z, along, across, low, high, a) => { const p = vec(x, 0, z).applyMatrix4(m); addBox(p.x, p.z, along, across, -a, t.y + low, t.y + high); };
  const pool = (p, power = 1) => addPool(p, power);

  // -- the plinth: one low step all round, then the porch, both edged with stone
  yard.place(base);
  for (const [r, h] of [[step, sill / 2], [walk, sill]]) {
    for (const k of sides) {
      const m = side(k), w = r * T8;
      yard.place(m);
      timber.quad(vec(w, h - sill / 2 - 0.02, r - 0.03), vec(w, h - 0.05, r - 0.03), vec(-w, h - 0.05, r - 0.03), vec(-w, h - sill / 2 - 0.02, r - 0.03), [k * 0.37, k, k * 0.37 + sill / 2, k + w * 2], dim(OAK, 0.5));
      { // a tread of thick boards, its nose worn round, in lengths that meet over the bearers
        const lengths = Math.max(2, Math.round(w * 2 / 1.9)), NOSE = [1.05, 0.74, 0.5], n = 5, long = w * 2 / lengths;
        for (let j = 0; j < lengths; j++) {
          const x0 = -w + j * long, x1 = x0 + long - (j < lengths - 1 ? 0.006 : 0), c = yard.tone(NOSE, 0.3), u = (timber.shift += 0.271), v = (u * 3.7) % 5;
          const end = (x, z) => Math.sign(x) * Math.min(Math.abs(x), z * T8); // mitred where two sides meet
          const row = [[r - 0.42, h, 0, 1], [r - 0.2, h, 0, 1]];
          for (let i = 0; i <= n; i++) { const a = i / n * TAU / 4; row.push([r - 0.035 + Math.sin(a) * 0.035, h - 0.035 + Math.cos(a) * 0.035, a, 1]); }
          row.push([r, h - 0.075, TAU / 4, 0.7]);
          const first = timber.count; let run = 0;
          row.forEach(([z, y, a, lit], i) => {
            if (i) run += Math.hypot(z - row[i - 1][0], y - row[i - 1][1]);
            for (const x of [x0, x1]) timber.vertex(vec(end(x, z), y, z), vec(0, Math.cos(a), Math.sin(a)), u + run, v + x, c, lit);
          });
          for (let i = 0; i < row.length - 1; i++) { const q = first + i * 2; timber.index.push(q, q + 2, q + 3, q, q + 3, q + 1); }
        }
      }
      if (r === walk) for (let z = A - 0.1; z < r - 0.44; z += 0.24) { const z1 = Math.min(r - 0.42, z + 0.23); timber.plank(vec(-z1 * T8, h, z1), vec(z1 * T8, h, z1), vec(z * T8, h, z), vec(-z * T8, h, z), 0.05, yard.tone(OAK, 0.4)); }
    }
  }

  // -- the walls: plaster between dark timbers, a tall window in each but two
  const win = { w: 1.72, foot: 1.35, spring: 3.35 }, gate = { w: door * 2, spring: 2.7 }, top = apex(gate.w, gate.spring);
  for (const k of sides) {
    const m = side(k), a = k / 8 * TAU;
    both(m);
    const hole = isDoor(k) ? arch(gate.w, sill, sill + gate.spring, 8) : arch(win.w, sill + win.foot, sill + win.spring, 8), wall = [[-W, sill], [W, sill], [W, EAVE], [-W, EAVE]];
    if (isDoor(k)) wall.splice(0, 2, [-W, sill], ...hole, [W, sill]);
    const cut = isDoor(k) ? [] : [hole], shape = isDoor(k) ? [[-W, sill], ...hole, [W, sill], [W, EAVE], [-W, EAVE]] : wall;
    stone.add(slab(shape, cut, 0.16), new THREE.Matrix4().makeTranslation(0, 0, A - 0.16), LIME, 1);
    nook.stone.add(slab(shape, cut, 0.12), new THREE.Matrix4().makeTranslation(0, 0, A - 0.32), dim(LIME, 0.62), 1);
    // The frame outside: posts, rails and curved braces, pegged.
    for (const s of [-1, 1]) {
      timber.beam(vec(s * (W - 0.02), sill, A + 0.02), vec(s * (W - 0.02), EAVE, A + 0.02), 0.3, 0.2, yard.tone(DARK));
      timber.pole(Array.from({ length: 7 }, (_, i) => { const q = i / 6 * TAU / 4; return vec(s * (W - 0.12 - (1 - Math.cos(q)) * 0.95), EAVE - 1.45 + Math.sin(q) * 1.3, A + 0.05); }), 0.085, 6, yard.tone(OAK));
      if (!isDoor(k)) timber.pole([vec(s * (W - 0.14), sill + 0.12, A + 0.04), vec(s * 0.98, sill + win.foot - 0.12, A + 0.04)], 0.075, 6, yard.tone(OAK));
    }
    for (const h of isDoor(k) ? [EAVE - 0.14] : [sill + 0.1, sill + win.foot - 0.06, EAVE - 0.14]) timber.beam(vec(-W, h, A + 0.04), vec(W, h, A + 0.04), 0.17, 0.22, yard.tone(DARK));
    const line = hole.map(([x, y]) => vec(x, y, A + 0.07));
    timber.pole(isDoor(k) ? line : [...line, line[0]], isDoor(k) ? 0.15 : 0.1, 8, yard.tone(OAK));
    gold.pole(line.map(p => vec(p.x * 0.93, p.y - (p.y > sill + 1 ? 0.05 : 0), p.z + 0.07)), 0.026, 6, GILT);
    voussoirs(cedar, 0, hole === undefined ? 1 : (isDoor(k) ? gate.w : win.w) + 0.26, sill + (isDoor(k) ? gate.spring : win.spring), 0.42, [[1.25, 0.95, 0.68], [0.6, 0.36, 0.24]], A + 0.05, 8);
    if (!isDoor(k)) { // coloured glass, seen from both sides, with a stone sill full of flowers
      const [u0, v0, u1, v1] = spot(k % 2 * 256, 0, 256, 512), low = sill + win.foot, high = sill + apex(win.w, win.spring), at = ([x, y]) => [mix(u0, u1, x / win.w + 0.5), mix(v0, v1, (y - low) / (high - low))], i = glass.count;
      glass.vertex(vec(0, (low + high) / 2, A - 0.16), vec(0, 0, 1), ...at([0, (low + high) / 2]), [1, 1, 1]);
      for (const q of hole) glass.vertex(vec(q[0], q[1], A - 0.16), vec(0, 0, 1), ...at(q), [1, 1, 1]);
      for (let q = 1; q <= hole.length; q++) glass.index.push(i, i + q, i + 1 + q % hole.length);
      for (const x of [-win.w / 6, win.w / 6]) for (const z of [A - 0.1, A - 0.22]) (z > A - 0.15 ? timber : nook.timber).beam(vec(x, low, z), vec(x, sill + win.spring + 0.9, z), 0.05, 0.05, DARK);
      for (const y of [low + 1, low + 2]) for (const z of [A - 0.1, A - 0.22]) (z > A - 0.15 ? timber : nook.timber).beam(vec(-win.w / 2, y, z), vec(win.w / 2, y, z), 0.05, 0.05, DARK);
      timber.beam(vec(-1.05, low - 0.32, A + 0.3), vec(1.05, low - 0.32, A + 0.3), 0.36, 0.3, yard.tone(OAK));
      for (const x of [-0.8, -0.27, 0.27, 0.8]) { yard.bush(vec(x, low - 0.08, A + 0.32), 0.3, 6, Math.abs(x) > 0.5 ? 1 : 0); yard.flowers(vec(x, low - 0.12, A + 0.32), 0.22, 9, [[1.35, 0.2, 0.32], [1.5, 1.05, 0.2], [1.5, 1.35, 1.15], [0.72, 0.42, 1.35]][k % 4]); }
      box(m, 0, A - 0.15, W, 0.2, -1, EAVE + 1.5, a);
      const p = vec(0, 1.6, A + 1).applyMatrix4(m); pool(p.setY(t.y + 1.6), 0.55);
    } else {
      for (const s of [-1, 1]) box(m, s * (door + (W - door) / 2 + 0.03), A - 0.15, (W - door) / 2, 0.2, -1, EAVE + 1.5, a);
      box(m, 0, A - 0.15, W, 0.2, sill + 3, EAVE + 1.5, a);
      for (const s of [-1, 1]) { // the doors stand open, folded back against the wall
        const hinge = vec(s * (door + 0.05), sill, A + 0.12), o = vec(s * 0.97, 0, 0.24).normalize(), n = vec(-o.z, 0, o.x);
        for (let q = 0; q < 6; q++) { const x = (q + 0.5) / 6, h = gate.spring + (1 - Math.abs(x)) * 0.1 + Math.sin(Math.acos(Math.min(1, 1 - x))) * 0.9 * 0; timber.beam(hinge.clone().addScaledVector(o, x * 1.05).setY(sill + 0.03), hinge.clone().addScaledVector(o, x * 1.05).setY(sill + h + 0.55 * Math.sqrt(x)), 0.07, 0.176, yard.tone([1.3, 0.75, 0.45], 0.25)); }
        for (const h of [0.5, 1.5, 2.45]) gold.beam(hinge.clone().addScaledVector(o, 0.02).addScaledVector(n, -s * 0.05).setY(sill + h), hinge.clone().addScaledVector(o, 0.95).addScaledVector(n, -s * 0.05).setY(sill + h), 0.02, 0.07, BRONZE);
        yard.lantern(vec(s * 1.75, sill + 3.55, A + 0.75), 0.2, 0.3);
        timber.pole([vec(s * 1.75, sill + 3.35, A), vec(s * 1.75, sill + 3.7, A + 0.35), vec(s * 1.75, sill + 3.55, A + 0.75)], 0.035, 6, DARK);
        yard.pot(vec(s * 2.05, sill, A + 0.55), 1.5, s > 0 ? [1.35, 0.2, 0.32] : [1.5, 1.35, 1.15]);
        const c = vec(s * 2.05, 0, A + 0.55).applyMatrix4(m); addSolid(c.x, c.z, 0.32, t.y - 0.5, t.y + 1.4);
      }
      shopSign(yard, vec(0, sill + 4.05, A + 0.32), vec(1, 0, 0), 'Town Hall', { high: 0.34, hang: false, both: false, colour: [0.5, 0.3, 0.18] });
    }
    // The porch: carved posts at the corners, with a rail of brackets under the lower roof.
    const post = vec(W + (walk - 0.45 - A) * T8, 0, walk - 0.45), H = 3.75;
    turned(cedar, post, [[0.2, sill], [0.2, sill + 0.2], [0.14, sill + 0.3], [0.115, sill + 0.45], [0.13, sill + 1.5], [0.1, sill + 1.65], [0.12, sill + 1.8], [0.1, H - 0.4], [0.17, H - 0.2], [0.17, H]], 12, [1.25, 0.88, 0.6]);
    turned(carved, post, [[0.128, sill + 0.55], [0.134, sill + 1.42]], 12, [1, 1, 1]);
    for (const h of [sill + 0.32, sill + 1.56, H - 0.42]) turned(gold, post.clone().add(vec(0, h, 0)), [[0.12, -0.035], [0.148, 0], [0.12, 0.035]], 12, GILT);
    { const p = post.clone().applyMatrix4(m); addSolid(p.x, p.z, 0.2, t.y - 0.5, t.y + 3); }
    const half = (walk - 0.45) * T8;
    timber.beam(vec(-half, H + 0.1, walk - 0.45), vec(half, H + 0.1, walk - 0.45), 0.22, 0.26, yard.tone(DARK));
    for (const s of [-1, 1]) timber.pole(Array.from({ length: 6 }, (_, i) => { const q = i / 5 * TAU / 4; return vec(s * (half - 0.1 - (1 - Math.cos(q)) * 0.75), H - 0.75 + Math.sin(q) * 0.78, walk - 0.45); }), 0.06, 6, yard.tone(OAK));
    timber.pole([vec(post.x, H + 0.15, post.z), vec(W, EAVE - 0.35, A)], 0.08, 6, yard.tone(DARK));
  }

  // -- the roofs, a drum with windows between them, the bell and the brass world on top
  const quarter = base.clone();
  roof(yard, quarter, { r0: walk + 1.05, y0: 3.55, r1: 4.75, y1: 6.75, rows: 13, lift: 0.75 });
  roof(yard, quarter, { r0: 6.1, y0: 8.55, r1: 1.35, y1: 13.4, rows: 17, lift: 0.7, hollowed: 0.7 });
  const D = 4.7, DW = D * T8;
  for (const k of sides) {
    both(side(k));
    stone.quad(vec(-DW, 6.3, D), vec(DW, 6.3, D), vec(DW, 9.1, D), vec(-DW, 9.1, D), [0, 0, 3.6, 2.8], LIME);
    for (const s of [-1, 1]) timber.beam(vec(s * DW, 6.4, D + 0.02), vec(s * DW, 9.1, D + 0.02), 0.24, 0.18, yard.tone(DARK));
    for (const h of [6.75, 8.75]) timber.beam(vec(-DW, h, D + 0.04), vec(DW, h, D + 0.04), 0.16, 0.2, yard.tone(DARK));
    for (const x of [-1.05, 0, 1.05]) { // three little arches of light on each side
      const o = arch(0.62, 7.1, 7.85, 6), i = yard.glow.count, z = D + 0.03;
      yard.glow.vertex(vec(x, 7.6, z), vec(0, 0, 1), 0.985, 0.985, [1, 1, 1]);
      for (const [a, b] of o) yard.glow.vertex(vec(x + a, b, z), vec(0, 0, 1), 0.985, 0.985, [1, 1, 1]);
      for (let q = 1; q <= o.length; q++) yard.glow.index.push(i, i + 1 + q % o.length, i + q);
      timber.pole([...o, o[0]].map(([a, b]) => vec(x + a, b, z + 0.02)), 0.045, 6, yard.tone(OAK));
      timber.beam(vec(x, 7.1, z + 0.02), vec(x, 8.3, z + 0.02), 0.035, 0.035, DARK);
    }
    // The cupola: eight slim posts round the bell.
    const c = 1.12;
    timber.pole([vec(c * T8, 13.1, c), vec(c * T8, 15.0, c)], [0.085, 0.07], 7, yard.tone(OAK));
    timber.pole(Array.from({ length: 7 }, (_, i) => vec((i / 3 - 1) * c * T8, 14.7 + 0.28 * Math.cos((i / 3 - 1) * 1.4), c)), 0.045, 6, yard.tone(DARK));
    timber.beam(vec(-c * T8, 13.75, c), vec(c * T8, 13.75, c), 0.07, 0.08, yard.tone(DARK));
  }
  roof(yard, quarter, { r0: 1.95, y0: 14.85, r1: 0.06, y1: 17.1, rows: 9, lift: 0.4, hollowed: 0.72, each: 0.26 });
  yard.place(base);
  timber.lathe([[1.55, 13.15], [1.5, 13.4], [0.02, 13.42]], 8, DARK, { from: Math.PI / 8 });
  turned(gold, vec(0, 13.95, 0), [[0.4, 0], [0.42, 0.04], [0.33, 0.12], [0.27, 0.32], [0.24, 0.5], [0.15, 0.6], [0.02, 0.63]], 22, [0.9, 0.55, 0.24]);
  turned(gold, vec(0, 13.86, 0), [[0.002, 0], [0.07, 0.04], [0.05, 0.1], [0.012, 0.13], [0.012, 0.4]], 10, BRONZE);
  timber.beam(vec(-1.05, 14.66, 0), vec(1.05, 14.66, 0), 0.12, 0.14, DARK);
  { // Oru, in brass
    const at = vec(0, 18.6, 0);
    gold.pole([vec(0, 17, 0), vec(0, 18.1, 0)], [0.09, 0.045], 8, GILT);
    turned(gold, at, Array.from({ length: 15 }, (_, i) => { const b = (i / 14 - 0.5) * Math.PI; return [Math.max(0.004, Math.cos(b) * 0.5), Math.sin(b) * 0.5]; }), 24, GILT);
    const keep = gold.at.clone();
    gold.at.multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0.42, 0, 0.18)).setPosition(at));
    for (const [r, w] of [[0.78, 0.05], [0.95, 0.032], [1.1, 0.02]]) gold.pole(Array.from({ length: 48 }, (_, i) => vec(Math.cos(i / 48 * TAU) * r, 0, Math.sin(i / 48 * TAU) * r)), w, 6, GILT, { closed: true });
    gold.at.copy(keep);
    gold.pole([vec(0, 19.05, 0), vec(0, 19.9, 0)], [0.03, 0.006], 6, GILT);
  }
  { // the clock looks out over the porch roof towards the landing
    both(side(0));
    const z = 5.62, y = 6.9, r = 0.95, [u0, v0, u1, v1] = spot(512, 0, 256, 256), i = face.count;
    face.vertex(vec(0, y, z), vec(0, 0, 1), (u0 + u1) / 2, (v0 + v1) / 2, [1, 1, 1]);
    for (let q = 0; q <= 32; q++) { const b = q / 32 * TAU; face.vertex(vec(Math.cos(b) * r, y + Math.sin(b) * r, z), vec(0, 0, 1), mix(u0, u1, 0.5 + Math.cos(b) * 0.49), mix(v0, v1, 0.5 + Math.sin(b) * 0.49), [1, 1, 1]); }
    for (let q = 1; q <= 32; q++) face.index.push(i, i + q, i + q + 1);
    gold.pole(Array.from({ length: 36 }, (_, q) => vec(Math.cos(q / 36 * TAU) * r, y + Math.sin(q / 36 * TAU) * r, z + 0.02)), 0.075, 7, GILT, { closed: true });
    for (const s of [-1, 1]) { timber.beam(vec(s * 1.15, 5.7, z - 0.1), vec(s * 1.15, 7.4, z - 0.1), 0.2, 0.3, yard.tone(DARK)); timber.plank(...(s > 0 ? [vec(1.5, 7.32, z + 0.3), vec(1.5, 7.32, z - 1.6), vec(0, 8.4, z - 1.6), vec(0, 8.4, z + 0.3)] : [vec(0, 8.4, z + 0.3), vec(0, 8.4, z - 1.6), vec(-1.5, 7.32, z - 1.6), vec(-1.5, 7.32, z + 0.3)]), 0.09, yard.tone([1.15, 0.62, 0.4])); }
    stone.add(slab([[-1.15, 5.6], [1.15, 5.6], [1.15, 7.5], [0, 8.33], [-1.15, 7.5]], [], 0.3), new THREE.Matrix4().makeTranslation(0, 0, z - 0.34), LIME, 1);
    gold.pole([vec(0, 8.35, z + 0.25), vec(0, 8.95, z + 0.25)], [0.07, 0.01], 7, GILT);
  }

  // -- inside: boards, a dado, the painted sky, beams that meet in a ring of lamps
  nook.place(base); put([glass, face], base);
  const inside = A - 0.33, { rnd } = nook, dome = r => 4.75 + 3.1 * Math.sin(Math.acos(Math.min(1, r / (inside * 1.06)))) ** 1.25; // how high the painted sky is, that far from the middle: always under the roof
  for (let z = -inside; z < inside; z += 0.27) { // boards as long as the eight walls leave room for
    const edge = Math.min(inside, (inside * (1 + T8) - Math.max(Math.abs(z), Math.abs(z + 0.27))) * 1), e = Math.min(inside, edge + 0.35);
    for (let x = -e; x < e; x += 2.1) nook.timber.plank(vec(x, sill, z + 0.264), vec(Math.min(e, x + 2.09), sill, z + 0.264), vec(Math.min(e, x + 2.09), sill, z), vec(x, sill, z), 0.04, nook.tone(OAK, 0.35));
  }
  const upper = [];
  for (const k of sides) {
    const m = side(k), w = inside * T8;
    nook.place(m); put([face], m);
    if (!isDoor(k)) {
      for (let q = 0; q < 9; q++) nook.timber.beam(vec(-w + (q + 0.5) / 9 * 2 * w, sill, inside - 0.02), vec(-w + (q + 0.5) / 9 * 2 * w, sill + 1.12, inside - 0.02), 0.04, 2 * w / 9 - 0.012, nook.tone(q % 3 ? DARK : dim(OAK, 0.8), 0.2));
      nook.timber.beam(vec(-w, sill + 1.16, inside - 0.04), vec(w, sill + 1.16, inside - 0.04), 0.12, 0.09, OAK);
    }
    nook.timber.beam(vec(-w, sill + 0.08, inside - 0.05), vec(isDoor(k) ? -door : w, sill + 0.08, inside - 0.05), 0.06, 0.16, DARK);
    if (isDoor(k)) nook.timber.beam(vec(door, sill + 0.08, inside - 0.05), vec(w, sill + 0.08, inside - 0.05), 0.06, 0.16, DARK);
    // corner posts with capitals, arched ribs up to the ring
    turned(nook.timber, vec(w - 0.05, 0, inside - 0.16), [[0.24, sill], [0.24, sill + 0.25], [0.17, sill + 0.36], [0.15, sill + 0.5], [0.14, 3.9], [0.2, 4.1], [0.27, 4.4], [0.27, 4.5]], 12, OAK);
    turned(nook.brass, vec(w - 0.05, 4.02, inside - 0.16), [[0.15, -0.05], [0.2, 0], [0.15, 0.05]], 12, [0.9, 0.6, 0.26]);
    { const p = vec(w - 0.05, 0, inside - 0.16).applyMatrix4(m); addSolid(p.x, p.z, 0.24, t.y - 0.5, t.y + 3); }
    const corner = 1 / Math.cos(Math.PI / 8), o = vec(T8, 0, 1).normalize();
    nook.timber.pole(Array.from({ length: 13 }, (_, i) => { const r = mix(corner * (inside - 0.16), 1.12, (i / 12) ** 0.8); return o.clone().multiplyScalar(r).setY(Math.max(4.4 + i * 0.05, dome(r) - 0.12)); }), [0.15, 0.145, 0.14, 0.135, 0.13, 0.125, 0.12, 0.12, 0.115, 0.115, 0.11, 0.11, 0.11], 8, DARK);
    nook.timber.beam(vec(-w, 4.55, inside - 0.1), vec(w, 4.55, inside - 0.1), 0.26, 0.3, DARK);
    upper.push(m);
    if (k % 2) { // banners between the posts, on the slanting sides
      const [u0, v0, u1, v1] = spot(768, 0, 256, 512);
      for (const s of [-1, 1]) { const x = s * 1.42; face.quad(vec(x - 0.36, 2.2, inside - 0.09), vec(x + 0.36, 2.2, inside - 0.09), vec(x + 0.36, 3.75, inside - 0.09), vec(x - 0.36, 3.75, inside - 0.09), [u1, v0, u0, v1], [1, 1, 1]); face.index.push(...face.index.splice(-6).reverse()); nook.brass.pole([vec(x - 0.44, 3.78, inside - 0.1), vec(x + 0.44, 3.78, inside - 0.1)], 0.022, 6, [0.9, 0.6, 0.26]); }
    }
  }
  nook.place(base); put([face], base);
  { // the painted night over it all
    const n = 48, rows = 12;
    night.at.copy(base);
    for (let j = 0; j <= rows; j++) for (let q = 0; q <= n; q++) { const r = inside * 1.06 * Math.cos(j / rows * TAU / 4), b = q / n * TAU, f = (1 - j / rows) * 0.49; night.vertex(vec(Math.cos(b) * r, dome(r), Math.sin(b) * r), vec(-Math.cos(b) * 0.7, -0.7, -Math.sin(b) * 0.7), 0.5 + Math.cos(b) * f, 0.5 + Math.sin(b) * f, [0.95, 0.95, 0.95]); }
    for (let j = 0; j < rows; j++) for (let q = 0; q < n; q++) { const a = j * (n + 1) + q, b = a + n + 1; night.index.push(a, a + 1, b, a + 1, b + 1, b); }
    nook.timber.pole(Array.from({ length: 32 }, (_, i) => vec(Math.cos(i / 32 * TAU) * 1.12, dome(1.12) - 0.13, Math.sin(i / 32 * TAU) * 1.12)), 0.13, 8, OAK, { closed: true }); // the ribs meet in a ring
    nook.brass.pole(Array.from({ length: 32 }, (_, i) => vec(Math.cos(i / 32 * TAU) * 1.0, dome(1.0) - 0.16, Math.sin(i / 32 * TAU) * 1.0)), 0.035, 6, [0.9, 0.6, 0.26], { closed: true });
  }
  { // a wheel of lamps on three chains
    const y = 4.1;
    for (const r of [1.5, 0.75]) nook.brass.pole(Array.from({ length: 40 }, (_, i) => vec(Math.cos(i / 40 * TAU) * r, y + (r < 1 ? 0.45 : 0), Math.sin(i / 40 * TAU) * r)), 0.045, 7, [0.85, 0.56, 0.24], { closed: true });
    for (let k = 0; k < 6; k++) { const b = k / 6 * TAU, d = vec(Math.cos(b), 0, Math.sin(b)); nook.brass.pole([d.clone().multiplyScalar(1.5).setY(y), d.clone().multiplyScalar(0.75).setY(y + 0.45), vec(0, y + 1.6, 0)], 0.016, 5, [0.7, 0.45, 0.2]); }
    nook.brass.pole([vec(0, y + 1.6, 0), vec(0, 8.2, 0)], 0.02, 5, [0.6, 0.4, 0.18]);
    for (let k = 0; k < 12; k++) { const b = k / 12 * TAU, p = vec(Math.cos(b) * 1.5, y, Math.sin(b) * 1.5); turned(nook.brass, p, [[0.02, 0], [0.075, 0.05], [0.08, 0.07]], 10, [0.9, 0.6, 0.26]); turned(nook.glow, p.clone().add(vec(0, 0.07, 0)), [[0.03, 0], [0.062, 0.06], [0.05, 0.14], [0.004, 0.23]], 8, [1, 0.62, 0.28]); if (k % 2 === 0) nook.shine(p.clone().add(vec(0, 0.2, 0)), 1.1, WARM); }
    pool(vec(t.x, t.y + 3.4, t.z), 1.8);
    lamps.push(vec(t.x, t.y + 3.2, t.z));
    nook.shine(vec(0, 6.6, 0), 2.4, WARM, false);
  }
  { // the table: the whole valley on it
    const r = 1.62, h = sill + 0.92;
    turned(nook.timber, vec(0, sill, 0), [[0.85, 0], [0.85, 0.09], [0.55, 0.16], [0.34, 0.3], [0.3, 0.5], [0.48, 0.72], [1.2, 0.82], [r + 0.02, 0.84], [r + 0.07, 0.87], [r + 0.07, 0.91], [r - 0.06, 0.92], [0.01, 0.915]], 8, OAK);
    for (let k = 0; k < 8; k++) { const b = k / 8 * TAU; nook.brass.pole([vec(Math.cos(b) * 0.8, sill + 0.1, Math.sin(b) * 0.8), vec(Math.cos(b) * 0.42, sill + 0.35, Math.sin(b) * 0.42), vec(Math.cos(b) * 1.3, sill + 0.83, Math.sin(b) * 1.3)], 0.028, 6, [0.8, 0.52, 0.22]); }
    hangMap(vec(t.x, t.y + h + 0.012, t.z), vec(1, 0, 0), vec(0, 0, -1), 2.05);
    for (const [x, z] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) turned(nook.brass, vec(x * 1.02, h, z * 1.02), [[0.05, 0], [0.055, 0.03], [0.02, 0.05], [0.015, 0.1], [0.03, 0.12], [0.002, 0.14]], 10, [0.95, 0.62, 0.26]);
    for (const [x, z, q] of [[-1.3, 0.3, 0.4], [1.28, -0.35, 2]]) nook.cloth.pole([vec(x, h + 0.035, z), vec(x + Math.cos(q) * 0.4, h + 0.035, z + Math.sin(q) * 0.4)], 0.03, 8, CREAM);
    addSolid(t.x, t.z, r + 0.02, t.y - 0.5, t.y + sill + 0.95);
    nook.shine(vec(0, h + 0.9, 0), 0.9, WARM, false);
  }
  { // west: three chairs under the painting; east: shelves of the town's papers and a bench
    const west = side(6), east = side(2), keep = nook.timber.at.clone(), [u0, v0, u1, v1] = spot(512, 512, 512, 512);
    nook.place(west); put([face], west);
    for (let q = 0; q < 5; q++) nook.timber.plank(vec(-2.0, sill + 0.17, 3.7 + (q + 1) * 0.33), vec(2.0, sill + 0.17, 3.7 + (q + 1) * 0.33), vec(2.0, sill + 0.17, 3.7 + q * 0.33), vec(-2.0, sill + 0.17, 3.7 + q * 0.33), 0.17, nook.tone(OAK, 0.2));
    for (const x of [-1.15, 0, 1.15]) {
      const tall = x ? 1.75 : 2.15, z = 4.85, y = sill + 0.17;
      for (const s of [-1, 1]) { nook.timber.pole([vec(x + s * 0.33, y, z + 0.22), vec(x + s * 0.33, y + tall, z + 0.3)], [0.045, 0.035], 7, DARK); nook.timber.pole([vec(x + s * 0.33, y, z - 0.28), vec(x + s * 0.33, y + 0.7, z - 0.28)], 0.04, 7, DARK); nook.timber.beam(vec(x + s * 0.33, y + 0.7, z - 0.34), vec(x + s * 0.33, y + 0.72, z + 0.26), 0.08, 0.05, OAK); turned(nook.brass, vec(x + s * 0.33, y + tall, z + 0.3), [[0.03, 0], [0.055, 0.05], [0.002, 0.12]], 8, [0.95, 0.62, 0.26]); }
      nook.timber.add(slab([...arch(0.62, 0.45, tall - 0.55, 6)], [], 0.05), new THREE.Matrix4().makeTranslation(x, y, z + 0.24), OAK, 1);
      nook.timber.beam(vec(x - 0.33, y + 0.42, z - 0.02), vec(x + 0.33, y + 0.42, z - 0.02), 0.56, 0.06, OAK);
      nook.cloth.cushion(0.56, 0.11, 0.48, new THREE.Matrix4().makeTranslation(x, y + 0.49, z - 0.04), x ? RUST : TEAL, { round: 0.045, puff: 0.025, shade: (a, b) => 0.8 + 0.2 * b });
      nook.cloth.cushion(0.44, 0.09, 0.78, new THREE.Matrix4().makeRotationX(Math.PI / 2 - 0.08).setPosition(x, y + 0.98, z + 0.2), x ? RUST : TEAL, { round: 0.04, puff: 0.022 });
      for (const [a, b] of [[-0.1, -0.2], [0.1, -0.2], [0, 0], [-0.1, 0.2], [0.1, 0.2]]) nook.brass.pole([vec(x + a, y + 0.98 + b, z + 0.13), vec(x + a, y + 0.98 + b, z + 0.122), vec(x + a, y + 0.98 + b, z + 0.119)], [0.014, 0.01, 0.002], 8, [0.8, 0.52, 0.2]);
      const c = vec(x, 0, z).applyMatrix4(west); addSolid(c.x, c.z, 0.42, t.y - 0.5, t.y + 1.8);
    }
    face.quad(vec(1.3, 2.35, inside - 0.06), vec(-1.3, 2.35, inside - 0.06), vec(-1.3, 4.3, inside - 0.06), vec(1.3, 4.3, inside - 0.06), [u0, v0 + 0.06, u1, v1 - 0.06], [0.95, 0.95, 0.95]);
    nook.place(east); put([face], east);
    for (const y of [0.5, 0.95, 1.4, 1.85, 2.3]) nook.timber.plank(vec(-1.9, sill + y, inside - 0.05), vec(1.9, sill + y, inside - 0.05), vec(1.9, sill + y, inside - 0.42), vec(-1.9, sill + y, inside - 0.42), 0.04, OAK);
    for (const x of [-1.9, -0.63, 0.63, 1.9]) nook.timber.beam(vec(x, sill, inside - 0.24), vec(x, sill + 2.45, inside - 0.24), 0.38, 0.06, DARK);
    // Ledgers with ribbed spines, some leaning; here and there a stack of rolled deeds.
    const LEATHER = [RUST, TEAL, OCHRE, [0.3, 0.16, 0.08], CREAM, [0.16, 0.24, 0.12], [0.36, 0.2, 0.1], [0.22, 0.08, 0.12]], front = inside - 0.385;
    for (const y of [0.5, 0.95, 1.4, 1.85]) for (const [x0, x1] of [[-1.86, -0.67], [-0.59, 0.59], [0.67, 1.86]]) {
      let hue = Math.floor(rnd() * 8), run = 0, tall = 0.3, lean = 0;
      for (let x = x0 + 0.01; x < x1 - 0.05;) {
        if (rnd() < 0.055 && x < x1 - 0.3) { // deeds
          for (const [i, up] of [[0, 0], [1, 0], [2, 0], [0.5, 1], [1.5, 1], [1, 2]]) if (up < 2 || rnd() < 0.6) { const q = 0.036, cx = x + q + 0.01 + i * q * 2.05, cy = sill + y + q + up * q * 1.76, z = front + 0.02 + rnd() * 0.03, c = nook.tone([0.86, 0.74, 0.54], 0.25); nook.cloth.pole([vec(cx, cy, inside - 0.1), vec(cx, cy, z), vec(cx, cy, z)], [q, q, q * 0.72], 10, c); nook.cloth.pole([vec(cx, cy, z), vec(cx, cy, z - 0.001), vec(cx, cy, z - 0.0015)], [q * 0.74, q * 0.5, q * 0.3], 10, c.map(v => v * 0.85)); nook.cloth.pole([vec(cx, cy, z - 0.0015), vec(cx, cy, z - 0.001)], [q * 0.31, 0.002], 8, c.map(v => v * 0.2)); if (i % 1 === 0) nook.cloth.pole([vec(cx, cy, z + 0.1), vec(cx, cy, z + 0.118)], q + 0.002, 10, RUST); }
          x += 0.25; run = 0; continue;
        }
        if (rnd() < 0.06) { x += 0.05 + rnd() * 0.08; lean = 0.16; continue; }
        if (--run < 0) { hue = Math.floor(rnd() * 8); run = Math.floor(rnd() * 6); tall = 0.25 + rnd() * 0.12; }
        const wide = Math.min(x1 - x, 0.032 + rnd() * 0.035), h = tall + (rnd() - 0.5) * 0.014, c = nook.tone(dim(LEATHER[hue], 0.8), 0.22), cx = x + wide / 2 + lean * h * 0.5, on = new THREE.Matrix4().makeRotationZ(lean).setPosition(cx, sill + y + h / 2 * Math.cos(lean) + 0.001, front + 0.115 + rnd() * 0.012);
        nook.cloth.cushion(wide - 0.003, h, 0.23, on, c, { round: Math.min(0.011, wide * 0.3), cuts: 2, shade: (a, b) => 0.8 + 0.2 * b });
        for (const [k, t] of [[-0.36, 0.007], [-0.2, 0.004], [0.22, 0.004], [0.36, 0.007]]) if (rnd() < 0.7) nook.cloth.cushion(wide + 0.001, t * 1.6, 0.012, new THREE.Matrix4().makeTranslation(0, k * h, -0.112).premultiply(on), hue === 4 ? RUST : [0.72, 0.48, 0.2], { round: 0.002, cuts: 1 });
        x += wide + lean * h * 0.35; if (lean) lean = 0;
      }
    }
    box(east, 0, inside - 0.24, 1.95, 0.22, -0.5, 3, 2 / 8 * TAU);
    nook.timber.plank(vec(-1.3, sill + 0.46, 4.42), vec(1.3, sill + 0.46, 4.42), vec(1.3, sill + 0.46, 4.05), vec(-1.3, sill + 0.46, 4.05), 0.06, PALE);
    for (const x of [-1.1, 1.1]) nook.timber.beam(vec(x, sill, 4.24), vec(x, sill + 0.4, 4.24), 0.32, 0.08, DARK);
    for (const x of [-0.8, 0, 0.8]) { const c = vec(x, 0, 4.24).applyMatrix4(east); addSolid(c.x, c.z, 0.24, t.y - 0.5, t.y + 0.9); }
    nook.place(keep); put([face], base);
    write('Every voice, one branch', vec(-inside + 0.12, sill + 1.42, 0).applyMatrix4(base), vec(0, 0, -1), 0.17, { fancy: true });
    for (const k of [6, 2]) for (const s of [-1, 1]) nook.shine(vec(s * 1.9, 2.9, 4.5).applyMatrix4(new THREE.Matrix4().makeRotationY(k / 8 * TAU)), 0.9, WARM, false);
  }
  { // a round rug, the wood showing at its fringe
    nook.rug.at.copy(nook.cloth.at); layRound(nook.rug, 'sun', (x, z) => vec(x * 3.4, sill + 0.014, -z * 3.4), 48, 9);
  }

  // -- what is lit by its own lamps, and what the daylight shows
  const shade = (x, y, z, ny) => y > t.y + 5.5 && Math.hypot(x - t.x, z - t.z) > 5.2 ? 0.9 : 0.16 + 0.75 * Math.max(...[1, -1].map(s => smooth(2.4, 6.4, (z - t.z) * s) * smooth(3, 1.2, Math.abs(x - t.x)))) * (ny < -0.4 ? 0.5 : 1);
  const materials = nookMaterials(tex), art = ownMaterial(new THREE.MeshStandardMaterial({ map: picture, vertexColors: true, roughness: 0.75, side: THREE.DoubleSide }), 'art');
  const rooms = nook.build(materials, shade);
  const paint = new THREE.Mesh(nook.bake(face, shade), art), panes = new THREE.MeshBasicMaterial({ map: picture, vertexColors: true, side: THREE.DoubleSide }), windows = new THREE.Mesh(glass.geometry(), panes);
  byHour(k => panes.color.setScalar(0.95 + 0.55 * k));
  for (const o of [paint, windows]) o.matrixAutoUpdate = false;
  { const sky = new THREE.Mesh(nook.bake(night, shade), ownMaterial(new THREE.MeshStandardMaterial({ map: firmament(fine >= 1), vertexColors: true, roughness: 0.75, side: THREE.DoubleSide }), 'art')); sky.matrixAutoUpdate = false; rooms.add(sky); }
  rooms.add(paint);
  scene.add(rooms, windows);
  return { show(eye) { rooms.visible = Math.hypot(eye.x - t.x, eye.z - t.z) < (fine < 1 ? 60 : 110) && eye.y > 14 && eye.y < 90; } };
}
