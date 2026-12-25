// Words cut into wood: signposts with arrow boards, shop signs, and the map of the valley. Every word is drawn on one
// sheet and every board hangs in one mesh, so signs cost next to nothing.
import * as THREE from 'three';
import { Kit, vec } from './kit.js';
import { byHour, patch } from './shading.js';
import { HALF, PATHS, PLACES, SIZE, addSolid, clamp, fbm, heightAt, mix, pathAt, random, smooth } from './world.js';
import { BRIDGES, PATIO, TREES, rim } from './decks.js';
import { ROCK } from './deep.js';
import { MOTHER } from './old.js';

const TAU = Math.PI * 2, OAK = [1.15, 0.9, 0.66], PALE = [1.7, 1.38, 1.0], DARK = [0.55, 0.42, 0.32], IRON = [0.16, 0.15, 0.15], POST = [0.95, 0.74, 0.55];

// -- the sheet of words ------------------------------------------------------------------------------

const DOTS = matchMedia('(pointer: coarse)').matches ? 0.75 : 1; // a phone gets a smaller sheet
const W = 1024, H = 3840, ROW = 64, // two lines side by side: room for 120
  known = new Map(), board = new Kit(91);
let sheet, place = 0;
/** Where a line of words is on the sheet: [u0, v0, u1, v1, how many times wider than tall]. */
function words(text, { fancy = false } = {}) {
  const key = text + fancy;
  if (known.has(key)) return known.get(key);
  if (!sheet) { sheet = document.createElement('canvas'); sheet.width = W * DOTS; sheet.height = H * DOTS; sheet.getContext('2d').scale(DOTS, DOTS); }
  const c = sheet.getContext('2d'), x = place % 2 * W / 2, y = Math.floor(place / 2) * ROW, size = fancy ? 42 : 40;
  if (++place > H / ROW * 2) console.error('no room on the sheet for the words', text);
  c.save();
  c.font = `${fancy ? 'italic 600' : '700'} ${size}px Georgia, "Times New Roman", serif`;
  if ('letterSpacing' in c && !fancy) c.letterSpacing = '1.5px';
  c.textBaseline = 'middle';
  const wide = Math.min(W / 2 - 16, c.measureText(text).width), room = W / 2 - 16;
  c.fillStyle = 'rgba(18,8,2,.95)'; // the cut, and the pale paint rubbed into it
  for (const [dx, dy] of [[2.5, 2.5], [1.5, 2.5], [-1, -1]]) c.fillText(text, x + 8 + dx, y + ROW / 2 + dy, room);
  c.fillStyle = fancy ? '#ffd98c' : '#ffeec8';
  c.fillText(text, x + 8, y + ROW / 2, room);
  c.restore();
  const out = [(x + 2) / W, 1 - (y + ROW - 2) / H, (x + wide + 14) / W, 1 - (y + 2) / H, (wide + 12) / (ROW - 4)];
  known.set(key, out);
  return out;
}
/** Words on a flat spot: `at` is the middle, `right` the way they run, `high` the height of the line. Given `most`, they shrink to fit. */
export function write(text, at, right, high, { most = 1e9, up = vec(0, 1, 0), fancy, colour = [1, 1, 1], lift = 0.006, within } = {}) { // within: the kit in whose measure the spot is given
  const [u0, v0, u1, v1, ratio] = words(text, { fancy }), h = Math.min(high, most / ratio), w = h * ratio, out = vec().crossVectors(right, up).normalize().multiplyScalar(lift);
  const p = (s, t) => at.clone().addScaledVector(right, s * w / 2).addScaledVector(up, t * h / 2).add(out);
  if (within) board.at.copy(within.at); else board.at.identity();
  board.quad(p(-1, -1), p(1, -1), p(1, 1), p(-1, 1), [u0, v0, u1, v1], colour);
  return w;
}
/** How many lines there are on the sheet. */
export const written = () => place;
export const wideness = (text, how) => words(text, how)[4];

// -- the map ------------------------------------------------------------------------------------------------

let chart;
/** The valley as it is, drawn from the land itself. */
export function valleyMap(big = true) {
  if (chart) return chart;
  const n = big ? 1024 : 512, canvas = document.createElement('canvas'), c = canvas.getContext('2d'), k = n / SIZE, at = (x, z) => [(x + HALF) * k, (z + HALF) * k], half = document.createElement('canvas'), m = big ? 400 : 256;
  canvas.width = canvas.height = n;
  half.width = half.height = m;
  const h = half.getContext('2d'), image = h.createImageData(m, m);
  for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) {
    const x = (i + 0.5) / m * SIZE - HALF, z = (j + 0.5) / m * SIZE - HALF, y = heightAt(x, z), slope = heightAt(x + 2, z + 2) - y, stain = 0.86 + 0.24 * fbm(x * 0.03 + 5, z * 0.03, 3);
    const paper = [206, 178, 122], wood = smooth(0.4, 0.66, fbm(x * 0.05, z * 0.05, 3)) * 0.55, hill = smooth(9, 20, y) * 0.5;
    const wet = 1 - smooth(-0.1, 0.55, y), bank = 1 - 1.7 * wet * (1 - wet);
    const rgb = paper.map((v, q) => mix(mix(mix(v, [164, 160, 100][q], wood), [150, 112, 74][q], hill), [92, 140, 140][q], wet) * bank);
    const light = stain * (1 + clamp(slope * 0.09, -0.35, 0.3)), o = (j * m + i) * 4;
    for (let q = 0; q < 3; q++) image.data[o + q] = rgb[q] * light;
    image.data[o + 3] = 255;
  }
  h.putImageData(image, 0, 0);
  c.imageSmoothingQuality = 'high';
  c.drawImage(half, 0, 0, n, n);
  c.scale(n / 1024, n / 1024);
  const K = 1024 / SIZE, put = (x, z) => [(x + HALF) * K, (z + HALF) * K];
  c.lineCap = c.lineJoin = 'round';
  { // a hand-drawn wood: a small tree for every stand of great ones, hills at the edge, and the mountain
    const rnd = random(515), far = (x, z) => pathAt(x, z) > 6 && Object.values(TREES).every(t => Math.hypot(t.x - x, t.z - z) > 24) && Object.values(PLACES).every(p => Math.hypot(p.x - x, p.z - z) > 11) && Math.hypot(ROCK.x - x, ROCK.z - z) > 34, marks = [];
    for (let k = 0; k < 2600 && marks.length < 420; k++) { const x = (rnd() - 0.5) * 384, z = (rnd() - 0.5) * 384, y = heightAt(x, z); if (y > 0.8 && far(x, z) && fbm(x * 0.05, z * 0.05, 3) > 0.42 && marks.every(m => Math.hypot(m[0] - x, m[1] - z) > 9)) marks.push([x, z, y, rnd()]); }
    marks.sort((a, b) => a[1] - b[1]);
    for (const [x, z, y, r] of marks) {
      const [a, b] = put(x, z), s = 0.85 + r * 0.5;
      c.strokeStyle = '#4b2a12'; c.lineWidth = 2;
      if (y > 14) { c.fillStyle = 'rgba(170,130,84,.95)'; c.beginPath(); c.moveTo(a - 20 * s, b + 9); c.quadraticCurveTo(a - 5, b - 22 * s, a + 2, b - 17 * s); c.quadraticCurveTo(a + 9, b - 12 * s, a + 20 * s, b + 9); c.fill(); c.stroke(); for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(a + 3 * k, b - 14 * s + k * 5); c.lineTo(a + 5 * k, b + 5); c.stroke(); } continue; }
      c.fillStyle = ['#7f8a4c', '#8d9152', '#6f7f48'][Math.floor(r * 3)];
      c.beginPath(); c.moveTo(a - 2, b + 12 * s); c.lineTo(a - 1, b); c.moveTo(a + 2, b + 12 * s); c.lineTo(a + 1, b); c.stroke();
      c.beginPath(); for (let k = 0; k <= 6; k++) { const t = Math.PI + k / 6 * Math.PI, q = 9.5 * s; k ? c.quadraticCurveTo(a + Math.cos(t - 0.26) * q * 1.35, b + Math.sin(t - 0.26) * q * 1.75, a + Math.cos(t) * q, b + Math.sin(t) * q * 1.35) : c.moveTo(a - q, b); } c.quadraticCurveTo(a, b + 5, a - 9.5 * s, b); c.fill(); c.stroke();
    }
    for (const [dx, dz, s] of [[14, -12, 0.75], [-16, 6, 0.8], [2, 0, 1.45], [20, 14, 0.8]]) { // peaks, with snow
      const [a, b] = put(ROCK.x + dx, ROCK.z + dz), w = 46 * s, h = 82 * s; c.lineWidth = 3; c.strokeStyle = '#3f2110';
      c.fillStyle = '#b99566'; c.beginPath(); c.moveTo(a - w, b + 20); c.lineTo(a - w * 0.42, b - h * 0.5); c.lineTo(a - w * 0.28, b - h * 0.45); c.lineTo(a, b - h); c.lineTo(a + w * 0.34, b - h * 0.42); c.lineTo(a + w * 0.5, b - h * 0.34); c.lineTo(a + w, b + 20); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = 'rgba(80,44,22,.42)'; c.beginPath(); c.moveTo(a, b - h); c.lineTo(a + w * 0.34, b - h * 0.42); c.lineTo(a + w * 0.5, b - h * 0.34); c.lineTo(a + w, b + 20); c.lineTo(a + w * 0.12, b + 20); c.lineTo(a - w * 0.1, b - h * 0.3); c.fill();
      c.fillStyle = '#f6e8c8'; c.beginPath(); c.moveTo(a, b - h); c.lineTo(a - w * 0.19, b - h * 0.66); c.lineTo(a - w * 0.05, b - h * 0.72); c.lineTo(a + w * 0.04, b - h * 0.6); c.lineTo(a + w * 0.2, b - h * 0.65); c.closePath(); c.fill(); c.stroke();
    }
  }
  c.strokeStyle = '#5b2f14'; c.lineWidth = 4; c.setLineDash([12, 9]);
  for (const line of PATHS) { c.beginPath(); line.forEach(q => c.lineTo(...put(...q))); c.stroke(); }
  c.setLineDash([]);
  c.strokeStyle = '#f7dda0'; c.lineWidth = 8;
  for (const b of BRIDGES) { c.beginPath(); c.moveTo(...put(b.p.x, b.p.z)); c.lineTo(...put(b.q.x, b.q.z)); c.stroke(); }
  c.strokeStyle = '#6a2f12'; c.lineWidth = 2.5;
  for (const b of BRIDGES) { c.beginPath(); c.moveTo(...put(b.p.x, b.p.z)); c.lineTo(...put(b.q.x, b.q.z)); c.stroke(); }
  for (const t of Object.values(TREES)) { c.beginPath(); { const q = t === TREES.mosque ? PATIO : t; c.arc(...put(q.x, q.z), rim(q) * K * 0.8, 0, TAU); } c.fillStyle = '#d99a4a'; c.fill(); c.lineWidth = 4; c.strokeStyle = '#4b200b'; c.stroke(); }
  { // the Skymother: her crown from above, her roots, and the bough
    const [a, b] = put(MOTHER.x, MOTHER.z), [e, f] = put(MOTHER.bough.tip.x, MOTHER.bough.tip.z), R = 27 * K;
    c.lineCap = 'round'; c.strokeStyle = '#4b200b';
    for (let k = 0; k < 9; k++) { const q = k / 9 * TAU + 0.5; c.lineWidth = 9; c.beginPath(); c.moveTo(a + Math.cos(q) * R, b + Math.sin(q) * R); c.quadraticCurveTo(a + Math.cos(q + 0.15) * R * 1.6, b + Math.sin(q + 0.15) * R * 1.6, a + Math.cos(q - 0.05) * R * 2, b + Math.sin(q - 0.05) * R * 2); c.stroke(); }
    c.lineWidth = 13; c.beginPath(); c.moveTo(a, b); c.lineTo(e, f); c.stroke(); c.lineWidth = 6; c.strokeStyle = '#d99a4a'; c.stroke();
    c.strokeStyle = '#3f2110'; c.lineWidth = 4; c.fillStyle = '#7d8f45';
    c.beginPath(); for (let k = 0; k <= 72; k++) { const q = k / 72 * TAU, r = R * (1.28 + 0.13 * Math.abs(Math.sin(q * 6))); c.lineTo(a + Math.cos(q) * r, b + Math.sin(q) * r); } c.fill(); c.stroke();
    c.lineWidth = 2; c.strokeStyle = 'rgba(63,33,16,.55)'; for (const [r, n] of [[0.98, 5], [0.66, 4], [0.34, 3]]) { c.beginPath(); for (let k = 0; k <= 60; k++) { const q = k / 60 * TAU, w = R * (r + 0.08 * Math.abs(Math.sin(q * n))); c.lineTo(a + Math.cos(q) * w, b + Math.sin(q) * w); } c.stroke(); }
    c.fillStyle = '#d99a4a'; c.strokeStyle = '#4b200b'; c.lineWidth = 3; c.beginPath(); c.arc(e, f, 5.2 * K, 0, TAU); c.fill(); c.stroke();
  }
  c.textAlign = 'center'; c.textBaseline = 'middle';
  const label = (text, x, z, dy = 0, size = 21) => { const [a, b] = put(x, z); c.font = `700 ${size}px Georgia, serif`; c.lineWidth = 6; c.strokeStyle = 'rgba(247,226,176,.92)'; c.strokeText(text, a, b + dy); c.fillStyle = '#35140a'; c.fillText(text, a, b + dy); };
  const { pad, garden, loft, stair, hearth, mosque, library, hall } = TREES;
  for (const [text, t, dy] of [['Landing', pad, 0], ['Garden', garden, 0], ['Loft', loft, 0], ['Stair', stair, 0], ['Hearth', hearth, 0], ['Mosque', mosque, 0], ['Library', library, 0], ['Town Hall', hall, 0]]) label(text, t.x, t.z, dy);
  for (const p of Object.values(PLACES)) if (p !== PLACES.landing) label(p.name, clamp(p.x, -135, 135), p.z, 34, 19);
  label('Emberdeep', ROCK.x - 2, ROCK.z, 38, 25);
  label('The Skymother', MOTHER.x, MOTHER.z, 0, 25);
  for (const [text, x, z] of more) label(text, x, z, 0, 21);
  { const g = c.createRadialGradient(512, 512, 380, 512, 512, 720); g.addColorStop(0, 'rgba(90,48,18,0)'); g.addColorStop(1, 'rgba(80,40,14,.62)'); c.fillStyle = g; c.fillRect(0, 0, 1024, 1024); }
  c.save(); c.translate(120, 900); c.strokeStyle = '#4b200b'; c.fillStyle = '#4b200b'; c.lineWidth = 3; // north
  c.beginPath(); c.arc(0, 0, 44, 0, TAU); c.stroke();
  for (let q = 0; q < 4; q++) { c.rotate(TAU / 4); c.beginPath(); c.moveTo(0, -60); c.lineTo(9, -9); c.lineTo(-9, -9); c.fill(); }
  c.font = '700 30px Georgia, serif'; c.fillText('N', 0, -78); c.restore();
  c.strokeStyle = '#4b200b'; c.lineWidth = 14; c.strokeRect(12, 12, 1000, 1000); c.lineWidth = 3; c.strokeRect(27, 27, 970, 970);
  chart = new THREE.CanvasTexture(canvas);
  chart.colorSpace = THREE.SRGBColorSpace;
  chart.anisotropy = 8;
  return chart;
}
const more = [];
/** Something else for the map to name. */
export const mapped = (text, x, z) => more.push([text, x, z]);
const charts = new Kit(92);
/** The map, flat on a spot: `right` and `up` are the ways it runs, `size` its side. */
export function hangMap(at, right, up, size, within) {
  if (within) charts.at.copy(within.at); else charts.at.identity();
  const p = (s, t) => at.clone().addScaledVector(right, s * size / 2).addScaledVector(up, t * size / 2);
  charts.quad(p(-1, -1), p(1, -1), p(1, 1), p(-1, 1), [0, 0, 1, 1], [1, 1, 1]);
}

// -- signposts -------------------------------------------------------------------------------------------

/**
 * A crooked post with a board for every way. ways: [words, angle] where the angle is Math.atan2(dz, dx) of the way to go.
 * yard: anything with timber, gold and lantern().
 */
export function signpost(yard, at, ways, { tall = 1.72 + ways.length * 0.29, lamp = true, solid = true, seed = at.x * 3 + at.z } = {}) {
  const { timber } = yard, iron = yard.iron || yard.gold || yard.brass, rnd = random(Math.round(Math.abs(seed) * 10) + 7), bend = (rnd() - 0.5) * 0.12, turn = rnd() * TAU, on = h => at.clone().add(vec(Math.cos(turn) * bend * (h / tall) ** 2, h, Math.sin(turn) * bend * (h / tall) ** 2));
  timber.pole([-0.4, 0, tall * 0.35, tall * 0.7, tall].map(on), [0.125, 0.105, 0.088, 0.08, 0.072], 8, POST);
  timber.pole([on(tall - 0.02), on(tall + 0.06), on(tall + 0.2)], [0.105, 0.1, 0.012], 8, DARK);
  for (let k = 0; k < 7; k++) { const a = k / 7 * TAU + rnd(), r = 0.17 + rnd() * 0.1; const low = at.clone().add(vec(Math.cos(a) * r, -0.05, Math.sin(a) * r)), high = at.clone().add(vec(Math.cos(a) * r * 0.75, 0.13 + rnd() * 0.12, Math.sin(a) * r * 0.75)); timber.pole([low, high, high.clone().addScaledVector(high.clone().sub(low).normalize(), 0.012), high.clone().addScaledVector(high.clone().sub(low).normalize(), 0.013)], [0.085, 0.058, 0.046, 0.001], 7, shadedOf(OAK, 0.6 + rnd() * 0.4)); } // wedges that hold it upright
  ways.forEach(([text, a], i) => {
    const h = tall - 0.24 - i * 0.29, tilt = (rnd() - 0.5) * 0.07, d = vec(Math.cos(a), tilt, Math.sin(a)).normalize(), s = vec(-Math.sin(a), 0, Math.cos(a)), up = vec().crossVectors(s, d).normalize();
    const size = 0.125, wide = wideness(text) * size, back = -0.2 - rnd() * 0.05, long = wide + 0.45, c = on(h), tone = shadedOf(OAK, 0.72 + rnd() * 0.22), y = 0.122;
    const p = (x, t, o) => c.clone().addScaledVector(d, x).addScaledVector(up, t).addScaledVector(s, o), T = 0.021, u = rnd() * 3;
    const line = [[back, -y], [back + long, -y], [back + long + 0.17, 0], [back + long, y], [back, y], [back + 0.05, 0.02]]; // a swallow's tail behind, a point before
    for (const o of [1, -1]) { // both faces, a fan from the middle
      const mid = timber.vertex(p(back + long / 2, 0, o * T), s.clone().multiplyScalar(o), u, long / 2, tone), first = timber.count;
      for (const [x, t] of line) timber.vertex(p(x, t, o * T), s.clone().multiplyScalar(o), u + t, x - back, tone, 0.85);
      for (let q = 0; q < line.length; q++) { const e = first + q, f = first + (q + 1) % line.length; if (o > 0) timber.index.push(mid, e, f); else timber.index.push(mid, f, e); }
    }
    line.forEach(([x, t], q) => { const [x1, t1] = line[(q + 1) % line.length]; timber.quad(p(x, t, T), p(x, t, -T), p(x1, t1, -T), p(x1, t1, T), [u, 0, u + 0.04, 0.4], shadedOf(PALE, 0.8)); });
    write(text, p(0.17 + wide / 2, 0.002, T), d, size, { up, within: timber });
    write(text, p(0.17 + wide / 2, 0.002, -T), d.clone().negate(), size, { up, within: timber });
    for (const o of [0.092, -0.092]) { timber.beam(p(-0.094, 0, o * 0.98), p(0.094, 0, o * 0.98), 0.01, 0.034, shadedOf(DARK, 0.42)); for (const x of [-0.068, 0.068]) iron.beam(p(x, -0.008, o * 1.03), p(x, 0.008, o * 1.03), 0.012, 0.016, IRON); } // a dark strap, nailed twice, holds each to the post
  });
  if (lamp) { // a lantern on an iron hook, away from most of the boards
    const mean = ways.reduce((q, [, a]) => q.add(vec(Math.cos(a), 0, Math.sin(a))), vec()), a = mean.length() < 0.2 ? turn : Math.atan2(-mean.z, -mean.x), top = on(tall - 0.05), o = vec(Math.cos(a), 0, Math.sin(a));
    iron.pole([top, top.clone().addScaledVector(o, 0.16).add(vec(0, 0.16, 0)), top.clone().addScaledVector(o, 0.36).add(vec(0, 0.13, 0))], 0.016, 5, IRON);
    yard.lantern(top.clone().addScaledVector(o, 0.36).add(vec(0, 0.13, 0)), 0.12, 0.1);
  }
  if (solid) { const w = timber.world(at); addSolid(w.x, w.z, 0.14, w.y - 0.6, w.y + 2); }
}
const shadedOf = (c, k) => [c[0] * k, c[1] * k, c[2] * k];

/** A board that hangs from an arm, or stands on a wall: words on both sides. right: the way its front reads. */
export function shopSign(yard, at, right, text, { high = 0.2, hang = true, fancy = true, colour = [0.62, 0.42, 0.28], both = true, back = text } = {}) {
  const { timber } = yard, iron = yard.iron || yard.gold || yard.brass, w = Math.max(wideness(text, { fancy }), wideness(back, { fancy })) * high + high * 1.5, h = high * 1.9, out = vec().crossVectors(right, vec(0, 1, 0)).normalize(), p = (s, t, o = 0) => at.clone().addScaledVector(right, s).addScaledVector(out, o).add(vec(0, t, 0));
  timber.beam(p(-w / 2, 0), p(w / 2, 0), 0.05, h, colour);
  for (const t of [-1, 1]) timber.beam(p(-w / 2 - 0.03, t * h / 2), p(w / 2 + 0.03, t * h / 2), 0.075, 0.045, PALE);
  for (const s of [-1, 1]) timber.beam(p(s * w / 2, -h / 2), p(s * w / 2, h / 2), 0.075, 0.045, PALE);
  write(text, p(0, 0, 0.026), right, high, { fancy, within: timber });
  if (both) write(back, p(0, 0, -0.026), right.clone().negate(), high, { fancy, within: timber });
  if (hang) for (const s of [-0.38, 0.38]) iron.pole([p(s * w, h / 2), p(s * w, h / 2 + (hang === true ? 0.28 : hang))], 0.01, 4, IRON); // or as long as there is room for
  return { w, h };
}

/** A roofed board with the map on it, facing along the angle `a`. */
export function mapBoard(yard, at, a, size = 1.5) {
  const { timber } = yard, out = vec(Math.cos(a), 0, Math.sin(a)), right = vec(out.z, 0, -out.x), p = (s, h, o = 0) => at.clone().addScaledVector(right, s).addScaledVector(out, o).add(vec(0, h, 0)), low = 0.72, w = size / 2 + 0.12, tone = c => shadedOf(c, 0.9);
  for (const s of [-1, 1]) { timber.pole([p(s * w, -0.3), p(s * w, low + size + 0.42)], [0.085, 0.07], 8, POST); timber.pole([p(s * w, 0.1, 0.42), p(s * w, 0.75, 0.02)], 0.04, 6, POST); const c = timber.world(p(s * w, 0)); addSolid(c.x, c.z, 0.16, c.y - 0.5, c.y + 2); }
  for (let k = 0; k < 6; k++) timber.beam(p(-w, low + (k + 0.5) * size / 6), p(w, low + (k + 0.5) * size / 6), 0.05, size / 6 - 0.008, tone(OAK));
  for (const h of [low - 0.02, low + size + 0.02]) timber.beam(p(-w - 0.1, h, 0.02), p(w + 0.1, h, 0.02), 0.11, 0.09, tone(PALE));
  hangMap(p(0, low + size / 2, 0.035), right, vec(0, 1, 0), size - 0.06, timber);
  for (const s of [-1, 1]) for (let k = 0; k < 4; k++) { const f = k / 4, y = h => low + size + 0.62 - h * 0.36, q = (x, h, o) => p(x, y(h) + o * 0, s * h * 0.55); timber.plank(...(s > 0 ? [[-w - 0.25, f + 0.3], [w + 0.25, f + 0.3], [w + 0.25, f], [-w - 0.25, f]] : [[-w - 0.25, f], [w + 0.25, f], [w + 0.25, f + 0.3], [-w - 0.25, f + 0.3]]).map(([x, h]) => q(x, h, 0)), 0.035, tone(k % 2 ? [0.95, 0.62, 0.42] : [0.8, 0.54, 0.38])); }
  const c = timber.world(at);
  for (const s of [-0.5, 0, 0.5]) { const q = timber.world(p(s, 0)); addSolid(q.x, q.z, 0.2, c.y - 0.5, c.y + 2); }
  yard.lantern(p(0, low + size + 0.55, 0.42), 0.12, 0.06);
  shopSign(yard, p(0, low - 0.22, 0.04), right, 'The Valley', { high: 0.13, hang: false, both: false });
}

/** Everything written so far, as meshes. */
export function addWords(scene, quality) {
  const map = new THREE.CanvasTexture(sheet);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = quality.town < 1 ? 4 : 8;
  const ink = patch(new THREE.MeshStandardMaterial({ map, emissiveMap: map, emissive: 0xffffff, emissiveIntensity: 0.1, roughness: 0.8, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, vertexColors: true }), 'words', shader => { shader.fragmentShader = shader.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.a *= smoothstep(1.3, 2.1, length(vViewPosition));'); }); // the words go when the board right before the lens thins away
  const paper = patch(new THREE.MeshStandardMaterial({ map: valleyMap(quality.town >= 1), emissiveMap: valleyMap(), emissive: 0xffffff, emissiveIntensity: 0.1, roughness: 0.9, vertexColors: true }), 'chart', () => {});
  byHour(k => { ink.emissiveIntensity = 0.12 + 0.3 * k; paper.emissiveIntensity = 0.05 + 0.16 * k; });
  for (const [kit, m] of [[board, ink], [charts, paper]]) {
    if (!kit.count) continue;
    const mesh = new THREE.Mesh(kit.geometry(), m);
    mesh.matrixAutoUpdate = false;
    mesh.receiveShadow = true;
    mesh.userData.stay = true;
    scene.add(mesh);
  }
}
