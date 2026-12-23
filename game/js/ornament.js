// The painted grounds of the prayer hall: marble inlaid with climbing flowers, lapis with scrolls of gold for the writing to lie
// on, a net of lozenges that closes towards the crown of the dome, coloured glass, and the carpet. Every picture repeats without a seam.
import * as THREE from 'three';
import { NOISE_GLSL, patch } from './shading.js';
import { random } from './world.js';

const TAU = Math.PI * 2;
export function painted(w, h, draw, colour = true) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  draw(canvas.getContext('2d'), w, h);
  const map = new THREE.CanvasTexture(canvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 8;
  if (colour) map.colorSpace = THREE.SRGBColorSpace;
  return map;
}
/** An eight-pointed star: two squares, one turned. */
export function star(c, x, y, r, notch = 0.765, turn = 0) {
  c.beginPath();
  for (let k = 0; k < 16; k++) { const a = turn + k / 16 * TAU, q = k % 2 ? r * notch : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
  c.closePath();
}
/** Draws the same thing nine times, so that what runs over one edge comes in at the other. */
export const allRound = (c, w, h, draw) => { for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) { c.save(); c.translate(dx, dy); draw(c); c.restore(); } };

const GILT = '#c8973c', LEAVES = ['#1d6b52', '#2f8465', '#17564a'], BLUE = ['#1c3f95', '#2a5cb4', '#15306f'], SKY = ['#1f97a0', '#48b3b4'], RED = ['#b3432a', '#c9603f', '#8f2f22'], PEARL = '#fbf3e2', AMBER = '#d9a045';
/** A leaf from (0, 0) along x, laid in two halves of stone and edged with gold. */
export function leaf(c, x, y, turn, long, wide, hue, dark) {
  c.save(); c.translate(x, y); c.rotate(turn);
  for (const s of [1, -1]) { c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(long * 0.25, s * wide * 1.15, long * 0.7, s * wide * 0.85, long, 0); c.closePath(); c.fillStyle = s > 0 ? hue : dark; c.fill(); }
  c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(long * 0.25, wide * 1.15, long * 0.7, wide * 0.85, long, 0); c.bezierCurveTo(long * 0.7, -wide * 0.85, long * 0.25, -wide * 1.15, 0, 0); c.closePath();
  c.lineWidth = Math.max(1.6, wide * 0.14); c.strokeStyle = GILT; c.stroke();
  c.beginPath(); c.moveTo(long * 0.08, 0); c.lineTo(long * 0.86, 0); c.lineWidth = Math.max(1, wide * 0.07); c.stroke();
  c.restore();
}
/** A flower seen from above: rings of petals, the outer ones first. */
export function flower(c, x, y, r, n, hues, turn = 0) {
  for (const [ring, [size, wide, off]] of [[1, 0.36, 0], [0.66, 0.27, 0.5]].entries()) for (let k = 0; k < n; k++) {
    const a = turn + (k + off) / n * TAU;
    c.save(); c.translate(x, y); c.rotate(a);
    c.beginPath(); c.moveTo(r * 0.1, 0); c.bezierCurveTo(r * size * 0.35, r * wide * (9 / n), r * size * 0.85, r * wide * (9 / n), r * size, 0); c.bezierCurveTo(r * size * 0.85, -r * wide * (9 / n), r * size * 0.35, -r * wide * (9 / n), r * 0.1, 0); c.closePath();
    const g = c.createLinearGradient(0, 0, r * size, 0); g.addColorStop(0, hues[ring ? 1 : 2]); g.addColorStop(0.75, hues[ring ? 3 : 0]); g.addColorStop(1, hues[1]);
    c.fillStyle = g; c.fill(); c.lineWidth = Math.max(1.4, r * 0.035); c.strokeStyle = GILT; c.stroke();
    c.restore();
  }
  c.beginPath(); c.arc(x, y, r * 0.2, 0, TAU); c.fillStyle = GILT; c.fill(); c.beginPath(); c.arc(x, y, r * 0.12, 0, TAU); c.fillStyle = PEARL; c.fill();
}
/** A tulip or a bud on its stalk, opening along x. */
export function bud(c, x, y, turn, r, hues) {
  c.save(); c.translate(x, y); c.rotate(turn);
  for (const s of [-1, 1]) { c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(r * 0.2, s * r * 0.75, r * 0.9, s * r * 0.6, r * 1.35, s * r * 0.62); c.bezierCurveTo(r * 1.05, s * r * 0.28, r * 0.9, s * r * 0.1, r * 0.9, 0); c.closePath(); c.fillStyle = hues[s > 0 ? 0 : 1]; c.fill(); c.lineWidth = Math.max(1.4, r * 0.07); c.strokeStyle = GILT; c.stroke(); }
  c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(r * 0.5, r * 0.42, r * 1.0, r * 0.3, r * 1.5, 0); c.bezierCurveTo(r * 1.0, -r * 0.3, r * 0.5, -r * 0.42, 0, 0); c.closePath(); c.fillStyle = hues[2]; c.fill(); c.stroke();
  c.restore();
}

/** White marble with vines of cut stone let into it: malachite, lapis, turquoise and carnelian, edged with gold. */
const inlay = () => painted(1024, 1024, (c, w, h) => {
  const rnd = random(41);
  c.fillStyle = '#ece5d8'; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { const x = rnd() * w, y = rnd() * h, r = 40 + rnd() * 130, light = rnd() < 0.5; allRound(c, w, h, c => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, light ? 'rgba(255,252,244,.13)' : 'rgba(196,184,170,.10)'); g.addColorStop(1, 'rgba(230,222,210,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }); }
  const mid = i => 256 + i * 512, at = (i, t) => [mid(i) + (i ? -1 : 1) * 118 * Math.sin(t * TAU), t * h], way = (i, t) => { const [a, b] = at(i, t - 0.004), [x, y] = at(i, t + 0.004); return Math.atan2(y - b, x - a); };
  allRound(c, w, h, c => {
    c.lineCap = 'round';
    for (const i of [0, 1]) {
      for (const [wide, hue] of [[13, GILT], [8, '#1d6b52'], [2.4, '#5ea98a']]) { c.beginPath(); for (let k = -6; k <= 126; k++) c.lineTo(...at(i, k / 120)); c.lineWidth = wide; c.strokeStyle = hue; c.stroke(); }
      for (let k = 0; k < 8; k++) { // small shoots on both sides, each curling round a flower or a bud
        const t = (k + 0.5) / 8, [x, y] = at(i, t), a = way(i, t), s = (k + i) % 2 ? 1 : -1, big = Math.abs(Math.sin(t * TAU)) > 0.8;
        if (big) continue;
        const R = 62, cx = x + Math.cos(a + s * Math.PI / 2) * R * 1.35, cy = y + Math.sin(a + s * Math.PI / 2) * R * 1.35, from = Math.atan2(y - cy, x - cx);
        for (const [wide, hue] of [[7, GILT], [3.6, '#2f8465']]) { c.beginPath(); for (let q = 0; q <= 26; q++) { const v = q / 26, b = from + s * v * 4.4, r = R * 1.35 * (1 - v * 0.62); c.lineTo(cx + Math.cos(b) * r, cy + Math.sin(b) * r); } c.lineWidth = wide; c.strokeStyle = hue; c.stroke(); }
        flower(c, cx, cy, 40, 6, k % 4 < 2 ? [RED[0], RED[1], RED[2], AMBER] : [BLUE[1], SKY[1], BLUE[2], PEARL], k);
        const o = from + s * 1.5, px = cx + Math.cos(o) * R * 1.1, py = cy + Math.sin(o) * R * 1.1;
        leaf(c, px, py, o + s * 0.9, 46, 13, LEAVES[1], LEAVES[2]);
        bud(c, x - Math.cos(a + s * Math.PI / 2) * 6, y - Math.sin(a + s * Math.PI / 2) * 6, a - s * Math.PI * 0.42, 27, k % 4 < 2 ? [SKY[0], SKY[1], BLUE[0]] : [RED[1], AMBER, RED[0]]);
      }
      for (let k = 0; k < 24; k++) { const t = (k + 0.2) / 24, [x, y] = at(i, t), a = way(i, t), s = k % 2 ? 1 : -1; leaf(c, x, y, a + s * 0.75, 40 + 8 * Math.sin(k * 2.1), 11, LEAVES[k % 3], LEAVES[2]); }
      for (const [t, hues] of [[0.25, [BLUE[0], SKY[0], BLUE[2], PEARL]], [0.75, [RED[0], RED[1], RED[2], PEARL]]]) { // the great blossoms where the vine swings out
        const [x, y] = at(i, t), v = i ? { 0.25: [RED[0], RED[1], RED[2], PEARL], 0.75: [BLUE[0], SKY[0], BLUE[2], PEARL] }[t] : hues;
        for (let k = 0; k < 6; k++) leaf(c, x, y, k / 6 * TAU + 0.26, 112, 21, LEAVES[k % 2], LEAVES[2]);
        flower(c, x, y, 80, 9, v, 0.2);
      }
    }
  });
});

/** Lapis lazuli with scrolls laid over it, quiet enough for gold letters to stand out. */
const lapis = () => painted(1024, 512, (c, w, h) => {
  const rnd = random(77);
  c.fillStyle = '#0d2b66'; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 420; i++) { const x = rnd() * w, y = rnd() * h, r = 14 + rnd() * 70, k = rnd(); allRound(c, w, h, c => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, k < 0.45 ? 'rgba(28,74,158,.28)' : k < 0.9 ? 'rgba(5,16,48,.26)' : 'rgba(150,176,214,.16)'); g.addColorStop(1, 'rgba(13,43,102,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }); }
  for (let i = 0; i < 340; i++) { c.fillStyle = `rgba(222,180,92,${0.25 + rnd() * 0.5})`; const s = 0.8 + rnd() * 1.6; c.fillRect(rnd() * w, rnd() * h, s, s); } // flecks of gold, as the stone has them
  allRound(c, w, h, c => {
    c.lineCap = 'round';
    for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) { // one vine that swings up and down, and in every bend a shoot curls round its flower
      const s = (i + j) % 2 ? 1 : -1, x = (i + 0.5) * 256, y = (j + 0.5) * 256, spiral = v => { const a = Math.PI + s * v * 9.4, r = 128 * (1 - v * 0.82); return [x + Math.cos(a) * r, y + Math.sin(a) * r, a]; };
      for (const [wide, hue] of [[7, '#0a2050'], [4.2, '#2f69a8'], [1.2, '#6fa3cc']]) {
        c.lineWidth = wide; c.strokeStyle = hue;
        c.beginPath(); for (let q = 0; q <= 70; q++) { const [a, b] = spiral(q / 70); c.lineTo(a, b); } c.stroke();
        c.beginPath(); for (let q = 0; q <= 24; q++) { const a = Math.PI - s * q / 24 * Math.PI; c.lineTo(x + Math.cos(a) * 128, y + Math.sin(a) * 128); } c.stroke();
      }
      c.globalAlpha = 0.8;
      for (let q = 1; q < 15; q++) { const v = q / 16, [a, b, t] = spiral(v), side = q % 2 ? 1 : -1; leaf(c, a, b, t + s * Math.PI / 2 + side * 0.85, 34 * (1 - v * 0.45), 9.5 * (1 - v * 0.4), '#347f8e', '#205c78'); }
      for (let q = 1; q < 8; q++) { const a = Math.PI - s * q / 8 * Math.PI; leaf(c, x + Math.cos(a) * 128, y + Math.sin(a) * 128, a - s * Math.PI / 2 + (q % 2 ? 0.8 : -0.8), 32, 9, '#347f8e', '#205c78'); }
      { const [a, b] = spiral(1); flower(c, a, b, 27, 6, ['#a9b8c4', '#7f98ad', '#5f7b98', '#d9dfe0'], i); }
      c.globalAlpha = 1;
    }
  });
});

/** One lozenge of the net inside the dome: gold lines, a flower in the middle, and a star where four of them meet. */
const vault = () => painted(512, 512, (c, w) => {
  const m = w / 2, rnd = random(5), diamond = r => { c.beginPath(); for (const [x, y] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) c.lineTo(m + x * r, m + y * r); c.closePath(); };
  c.fillStyle = '#0c2a63'; c.fillRect(0, 0, w, w);
  allRound(c, w, w, c => { c.beginPath(); c.arc(0, 0, 150, 0, TAU); const g = c.createRadialGradient(0, 0, 20, 0, 0, 150); g.addColorStop(0, '#1f66b0'); g.addColorStop(1, 'rgba(12,42,99,0)'); c.fillStyle = g; c.fill(); });
  diamond(m); c.fillStyle = '#17848a'; c.fill();
  { const g = c.createRadialGradient(m, m, 10, m, m, m); g.addColorStop(0, 'rgba(90,205,196,.75)'); g.addColorStop(0.7, 'rgba(12,70,96,.35)'); g.addColorStop(1, 'rgba(6,34,70,.7)'); diamond(m); c.fillStyle = g; c.fill(); }
  c.lineJoin = 'round';
  for (const [r, wide, hue] of [[m, 24, '#7c5518'], [m, 17, GILT], [m, 5, '#f2d68e'], [m * 0.8, 6, GILT]]) { diamond(r); c.lineWidth = wide; c.strokeStyle = hue; c.stroke(); }
  for (let k = 0; k < 4; k++) { const a = k / 4 * TAU; leaf(c, m + Math.cos(a) * 58, m + Math.sin(a) * 58, a, 118, 24, '#f0e6cc', '#d9c08a'); for (const s of [-1, 1]) leaf(c, m + Math.cos(a + s * 0.42) * 62, m + Math.sin(a + s * 0.42) * 62, a + s * 0.7, 62, 13, '#e2c57a', '#b98a35'); }
  flower(c, m, m, 74, 8, ['#f7eed8', '#e4cf98', '#c2502f', '#fff6e2'], TAU / 16);
  allRound(c, w, w, c => { star(c, 0, 0, 96); c.fillStyle = '#e8c878'; c.fill(); c.lineWidth = 8; c.strokeStyle = '#8a5f1e'; c.stroke(); star(c, 0, 0, 64); c.fillStyle = '#123a80'; c.fill(); flower(c, 0, 0, 52, 8, ['#f7eed8', '#e4cf98', '#b98a35', '#fff6e2']); for (let k = 0; k < 4; k++) { const a = (k + 0.5) / 4 * TAU; bud(c, Math.cos(a) * 92, Math.sin(a) * 92, a, 24, [SKY[1], SKY[0], '#e8c878']); } });
  for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(${rnd() < 0.5 ? '255,250,230' : '0,8,30'},.05)`; c.fillRect(rnd() * w, rnd() * w, 2, 2); }
});

/** Glass in many colours, held by dark tracery: stars of gold and rose among leaves of blue and green. */
const glass = () => painted(512, 512, (c, w) => {
  const s = w / 2, rnd = random(3), lit = (path, hue, core) => { path(); const [x, y, r] = core; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, hue[0]); g.addColorStop(1, hue[1]); c.fillStyle = g; c.fill(); };
  c.fillStyle = '#1c5fae'; c.fillRect(0, 0, w, w);
  const HUES = [[['#fff0b8', '#ffb53c'], ['#ff9d86', '#d5361f']], [['#ffd9a0', '#f07a28'], ['#9fe8d2', '#138a70']]];
  for (let j = -1; j < 3; j++) for (let i = -1; i < 3; i++) {
    const x = (i + 0.5) * s, y = (j + 0.5) * s, [main, small] = HUES[(i + j + 4) % 2];
    for (let k = 0; k < 8; k++) { const a = (k + 0.5) / 8 * TAU, r = s * 0.44, px = x + Math.cos(a) * r, py = y + Math.sin(a) * r; lit(() => { c.beginPath(); c.arc(px, py, s * 0.13, 0, TAU); }, k % 2 ? ['#a9dcff', '#2b7fd4'] : ['#a4f0e4', '#1a9c9a'], [px, py, s * 0.15]); }
    lit(() => star(c, x, y, s * 0.31), main, [x, y, s * 0.31]);
    lit(() => star(c, x + s / 2, y + s / 2, s * 0.2), small, [x + s / 2, y + s / 2, s * 0.2]);
    lit(() => { c.beginPath(); c.arc(x, y, s * 0.11, 0, TAU); }, ['#ffffff', '#ffe39a'], [x, y, s * 0.12]);
  }
  c.strokeStyle = '#24120a'; c.lineJoin = 'round';
  for (let j = -1; j < 3; j++) for (let i = -1; i < 3; i++) {
    const x = (i + 0.5) * s, y = (j + 0.5) * s;
    star(c, x, y, s * 0.31); c.lineWidth = 15; c.stroke();
    star(c, x + s / 2, y + s / 2, s * 0.2); c.lineWidth = 12; c.stroke();
    c.beginPath(); c.arc(x, y, s * 0.11, 0, TAU); c.lineWidth = 9; c.stroke();
    c.lineWidth = 12;
    for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; c.beginPath(); c.moveTo(x + Math.cos(a) * s * 0.31, y + Math.sin(a) * s * 0.31); c.lineTo(x + Math.cos(a) * s * 0.56, y + Math.sin(a) * s * 0.56); c.stroke(); c.beginPath(); c.moveTo(x + Math.cos(a) * s * 0.11, y + Math.sin(a) * s * 0.11); c.lineTo(x + Math.cos(a + TAU / 16) * s * 0.24, y + Math.sin(a + TAU / 16) * s * 0.24); c.stroke(); }
  }
  for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(255,255,255,${rnd() * 0.05})`; c.beginPath(); c.arc(rnd() * w, rnd() * w, 2 + rnd() * 9, 0, TAU); c.fill(); } // bubbles
});

/** Carpet: rows of niches, each a place to pray, with a border of flowers between them. */
const carpet = () => painted(512, 1024, (c, w, h) => {
  const rnd = random(9), niche = r => { c.beginPath(); c.moveTo(82 + r, h - 62 - r); c.lineTo(82 + r, 330); c.bezierCurveTo(84 + r, 240, 150 + r * 0.6, 170 + r, w / 2, 108 + r * 1.5); c.bezierCurveTo(w - 150 - r * 0.6, 170 + r, w - 84 - r, 240, w - 82 - r, 330); c.lineTo(w - 82 - r, h - 62 - r); c.closePath(); };
  c.fillStyle = '#6a0f1a'; c.fillRect(0, 0, w, h);
  allRound(c, w, h, c => { // the border is shared with the neighbours
    c.fillStyle = '#122c52'; c.fillRect(-34, 0, 68, h); c.fillRect(0, -30, w, 60);
    c.strokeStyle = '#c9a257'; c.lineWidth = 5; for (const x of [-34, 34]) { c.beginPath(); c.moveTo(x, 30); c.lineTo(x, h - 30); c.stroke(); } for (const y of [-30, 30]) { c.beginPath(); c.moveTo(34, y); c.lineTo(w - 34, y); c.stroke(); }
    for (let i = 0; i <= 16; i++) { const y = i * 64; flower(c, 0, y, 19, 6, i % 2 ? ['#c9a257', '#e5cf96', '#8c2a2a', '#f1e4c2'] : ['#b04438', '#d98a5a', '#6a0f1a', '#f1e4c2']); leaf(c, -12, y + 32, -0.9, 26, 7, '#4d8a7a', '#2d6358'); leaf(c, 12, y + 32, Math.PI + 0.9, 26, 7, '#4d8a7a', '#2d6358'); }
    for (let i = 1; i < 8; i++) { const x = i * 64; flower(c, x, 0, 17, 6, i % 2 ? ['#b04438', '#d98a5a', '#6a0f1a', '#f1e4c2'] : ['#c9a257', '#e5cf96', '#8c2a2a', '#f1e4c2']); if (i < 7) leaf(c, x + 20, 0, 0, 24, 7, '#4d8a7a', '#2d6358'); }
  });
  niche(-16); c.fillStyle = '#c9a257'; c.fill(); niche(-10); c.fillStyle = '#123a5c'; c.fill(); niche(8); c.fillStyle = '#c9a257'; c.fill();
  niche(13); { const g = c.createLinearGradient(0, 100, 0, h); g.addColorStop(0, '#9c2430'); g.addColorStop(1, '#7a1520'); c.fillStyle = g; c.fill(); }
  for (const s of [-1, 1]) { // scrolls in the corners above the arch
    const x = w / 2 + s * 150, y = 126;
    c.strokeStyle = '#c9a257'; c.lineWidth = 4; c.beginPath(); for (let q = 0; q <= 40; q++) { const v = q / 40, a = v * 8, r = 52 * (1 - v * 0.8); c.lineTo(x + s * Math.cos(a) * r, y + Math.sin(a) * r * 0.8); } c.stroke();
    flower(c, x, y, 17, 6, ['#e5cf96', '#c9a257', '#8c2a2a', '#f1e4c2']); for (let k = 0; k < 5; k++) { const a = k * 1.25; leaf(c, x + s * Math.cos(a) * 46, y + Math.sin(a) * 37, s > 0 ? a + 1.2 : Math.PI - a - 1.2, 22, 6, '#4d8a7a', '#2d6358'); }
  }
  { // a lamp hangs in the niche, and flowers rise to it
    const x = w / 2; c.strokeStyle = '#dcb968'; c.lineWidth = 3; for (const s of [-1, 0, 1]) { c.beginPath(); c.moveTo(x, 150); c.lineTo(x + s * 26, 262); c.stroke(); }
    c.beginPath(); c.moveTo(x - 30, 258); c.lineTo(x + 30, 258); c.quadraticCurveTo(x + 14, 286, x + 34, 312); c.quadraticCurveTo(x + 40, 356, x, 366); c.quadraticCurveTo(x - 40, 356, x - 34, 312); c.quadraticCurveTo(x - 14, 286, x - 30, 258); c.closePath(); c.fillStyle = '#e5c679'; c.fill(); c.lineWidth = 4; c.strokeStyle = '#123a5c'; c.stroke(); flower(c, x, 324, 20, 6, ['#b04438', '#d98a5a', '#6a0f1a', '#f1e4c2']);
    for (const [wide, hue] of [[7, '#c9a257'], [3, '#2d6358']]) { c.beginPath(); c.moveTo(x, h - 110); c.lineTo(x, 520); c.lineWidth = wide; c.strokeStyle = hue; c.stroke(); for (const s of [-1, 1]) for (const [y, r] of [[860, 92], [720, 78], [600, 56]]) { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + s * r, y + 6, x + s * r, y - 64); c.stroke(); } }
    for (const s of [-1, 1]) for (const [y, r, k] of [[860, 92, 30], [720, 78, 27], [600, 56, 22]]) { flower(c, x + s * r, y - 84, k, 7, y === 720 ? ['#1f5d8c', '#5fa3c4', '#123a5c', '#f1e4c2'] : ['#e5cf96', '#c9a257', '#b04438', '#f6ecd2']); leaf(c, x + s * r * 0.5, y + 2, s > 0 ? 0.5 : Math.PI - 0.5, 44, 11, '#4d8a7a', '#2d6358'); leaf(c, x + s * 4, y - 40, s > 0 ? -0.8 : Math.PI + 0.8, 40, 10, '#4d8a7a', '#2d6358'); }
    flower(c, x, 500, 38, 8, ['#e5cf96', '#c9a257', '#b04438', '#f6ecd2']); flower(c, x, h - 118, 40, 8, ['#1f5d8c', '#5fa3c4', '#123a5c', '#f1e4c2']);
  }
  for (let y = 0; y < h; y += 4) { c.fillStyle = `rgba(0,0,0,${0.07 + 0.04 * rnd()})`; c.fillRect(0, y, w, 1.6); } // the rows of knots
  for (let i = 0; i < 22000; i++) { c.fillStyle = `rgba(${rnd() < 0.5 ? '255,225,190' : '0,0,0'},.06)`; c.fillRect(rnd() * w, rnd() * h, 1.6, 4); }
});

export const PICTURES = { inlay, lapis, vault, glass, carpet };

export function ornaments() {
  const standard = extra => new THREE.MeshStandardMaterial({ vertexColors: true, ...extra });
  return {
    marble: patch(standard({ roughness: 0.24, envMapIntensity: 0.85, color: new THREE.Color(0.88, 0.85, 0.8) }), 'marble', shader => {
      shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = position;');
      shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vAt;\n${NOISE_GLSL}`)
        // Clouds, and veins that wander through them, one coarse and one fine.
        .replace('#include <color_fragment>', `#include <color_fragment>
          { vec2 p = vec2(vAt.x * .8 + vAt.z * .6, vAt.y * .8 + (vAt.z * .8 - vAt.x * .6) * .6), q = p + 1.6 * (vec2(vnoise(p * .9), vnoise(p * .9 + 31.)) - .5);
            float cloud = fbm2(q * .8), a = abs(vnoise(q * 1.1 + 3.) - .5), b = abs(vnoise(q * 3.1 + 11.) - .5), soft = fwidth(q.x) + fwidth(q.y);
            float vein = (1. - smoothstep(.004, .035 + soft, a)) * smoothstep(.35, .65, cloud) * .5 + (1. - smoothstep(.003, .03 + soft * 2., b)) * .2 * smoothstep(.3, .6, vnoise(p * .7 + 7.));
            diffuseColor.rgb *= mix(vec3(1.03, 1.02, 1.), vec3(.86, .84, .82), smoothstep(.3, .75, cloud) * .5) * mix(vec3(1.), vec3(.62, .57, .53), vein); }`);
    }),
    inlay: patch(standard({ map: inlay(), roughness: 0.24, envMapIntensity: 0.8 }), 'inlay', () => {}),
    lapis: patch(standard({ map: lapis(), roughness: 0.62, envMapIntensity: 0.7, color: new THREE.Color(1.25, 1.25, 1.25) }), 'lapis', () => {}),
    vault: patch(standard({ map: vault(), color: new THREE.Color(1.3, 1.3, 1.3), roughness: 0.5, envMapIntensity: 0.6 }), 'vault', () => {}),
    carpet: patch(standard({ map: carpet(), roughness: 1 }), 'carpet', () => {}),
    screen: (map => new THREE.MeshStandardMaterial({ color: 0x0a0604, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 1.2, roughness: 0.4, side: THREE.DoubleSide }))(glass()),
  };
}
