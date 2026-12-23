// The Great Library of Highbough, inside the thickest tree of the valley: a round hall with aisles of bookcases,
// two galleries, a balcony over the river, and something behind one of the shelves. Measures are from the middle
// of the hall's floor, the main door towards +z; angles as in old.js, x = sin, z = cos.
import * as THREE from 'three';
import { addSolid, mix, noise, random, smooth } from './world.js';
import { byHour, time } from './shading.js';
import { LIBRARY as L, OLD, addBox } from './hollows.js';
import { cutsOf, lamps } from './forest.js';
import { addPool } from './light.js';
import { Kit, vec } from './kit.js';
import { layRound, layRug } from './rugs.js';
import { CYAN, GOLD, Nook, VIOLET, hollow, nookMaterials, ownMaterial, passage } from './nook.js';

const TAU = Math.PI * 2, PI = Math.PI;
const OAK = [1.05, 0.72, 0.47], DARK = [0.56, 0.37, 0.25], PALE = [1.5, 1.14, 0.8], FLOOR = [1.28, 0.95, 0.66], ROPE = [1.6, 1.34, 0.95];
const TEAL = [0.09, 0.3, 0.32], RUST = [0.62, 0.2, 0.09], OCHRE = [0.86, 0.5, 0.14], CREAM = [0.95, 0.86, 0.68], PLUM = [0.34, 0.12, 0.2];
const ROWS = 8, LONG = 5.2, TALL = 0.35; // the picture of books: so many shelves, each so many metres of spines
const LABELS = ['Rivers', 'Stars', 'Beasts', 'Songs', 'Voyages', 'Roots', 'Rain', 'Ropework', 'Bridges', 'Moons', 'Letters', 'Recipes'];
const at = (a, r, y = 0) => vec(Math.sin(a) * r, y, Math.cos(a) * r);
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));

/** Spines on shelves, and the same as relief. */
function bookPictures(size) {
  const w = 2048 * size, h = 1024 * size, make = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  const [canvas, c] = make(), [relief, n] = make(), rnd = random(909), row = h / ROWS, px = w / LONG;
  c.fillStyle = '#150b06'; c.fillRect(0, 0, w, h);
  n.fillStyle = 'rgb(128,128,255)'; n.fillRect(0, 0, w, h);
  const hues = [[12, 52, 28], [355, 45, 24], [205, 34, 26], [165, 34, 21], [38, 48, 38], [28, 42, 30], [90, 20, 24], [280, 18, 24], [32, 34, 52], [18, 22, 18], [45, 30, 60], [190, 40, 18]];
  for (let j = 0; j < ROWS; j++) {
    let x = 0;
    const foot = (j + 1) * row;
    while (x < w - 3) {
      const run = 1 + Math.floor(rnd() ** 2 * 7), hue = hues[Math.floor(rnd() * hues.length)], wide = (0.022 + rnd() ** 1.6 * 0.05) * px, tall = row * (0.6 + rnd() * 0.35), kind = Math.floor(rnd() * 5);
      if (rnd() < 0.05) { x += (0.03 + rnd() * 0.12) * px; continue; }
      for (let q = 0; q < run && x < w - 2; q++) {
        const b = Math.min(wide * (run > 2 ? 1 : 0.9 + rnd() * 0.3), w - x), high = tall * (run > 2 ? 1 : 0.94 + rnd() * 0.06), top = foot - high, l = hue[2] + (rnd() - 0.5) * 7;
        const g = c.createLinearGradient(x, 0, x + b, 0), tone = k => `hsl(${hue[0] + rnd() * 4}, ${hue[1]}%, ${l * k}%)`;
        g.addColorStop(0, tone(0.35)); g.addColorStop(0.22, tone(1)); g.addColorStop(0.55, tone(1.22)); g.addColorStop(0.85, tone(0.8)); g.addColorStop(1, tone(0.3));
        c.fillStyle = g; c.fillRect(x, top, b, high);
        const gold = hue[2] > 45 ? 'rgba(90,42,20,.8)' : 'rgba(222,176,92,.85)';
        c.fillStyle = gold;
        const band = (y, t) => c.fillRect(x + b * 0.08, top + high * y, b * 0.84, Math.max(1, t * size));
        if (kind < 3) { band(0.1, 2); band(0.88, 2); }
        if (kind === 1) { band(0.14, 1); band(0.84, 1); band(0.5, 2); }
        if (kind === 2) for (const y of [0.26, 0.42, 0.58, 0.74]) band(y, 3);
        if (kind === 3) { c.fillStyle = 'rgba(232,214,170,.8)'; c.fillRect(x + b * 0.14, top + high * 0.2, b * 0.72, high * 0.2); }
        if (b > 0.03 * px) { c.fillStyle = kind === 3 ? 'rgba(60,30,14,.8)' : gold; for (let k = 0; k < 3; k++) c.fillRect(x + b * 0.44, top + high * (0.3 + k * 0.1), b * 0.14, high * (0.03 + rnd() * 0.05)); }
        const r = n.createLinearGradient(x, 0, x + b, 0);
        r.addColorStop(0, 'rgb(28,128,170)'); r.addColorStop(0.3, 'rgb(88,128,236)'); r.addColorStop(0.5, 'rgb(128,128,255)'); r.addColorStop(0.7, 'rgb(168,128,236)'); r.addColorStop(1, 'rgb(228,128,170)');
        n.fillStyle = r; n.fillRect(x, top, b, high);
        x += b + rnd() * 0.6;
      }
    }
    const shade = c.createLinearGradient(0, foot - row, 0, foot); // dark under the shelf above
    shade.addColorStop(0, 'rgba(8,3,1,.8)'); shade.addColorStop(0.4, 'rgba(8,3,1,.12)'); shade.addColorStop(1, 'rgba(8,3,1,.1)');
    c.fillStyle = shade; c.fillRect(0, foot - row, w, row);
  }
  return [canvas, relief].map((q, k) => { const map = new THREE.CanvasTexture(q); if (!k) map.colorSpace = THREE.SRGBColorSpace; map.wrapS = THREE.RepeatWrapping; map.anisotropy = 8; return map; });
}
/** The painted dome in the upper part, below it the name over the door and what stands in each aisle. */
function signPicture(size) {
  const canvas = document.createElement('canvas'), w = canvas.width = 1024 * size, h = canvas.height = 2048 * size, c = canvas.getContext('2d'), rnd = random(77);
  c.scale(size, size);
  const g = c.createRadialGradient(512, 512, 30, 512, 512, 520);
  g.addColorStop(0, '#2c4a6e'); g.addColorStop(0.55, '#162a4c'); g.addColorStop(1, '#0c1730');
  c.fillStyle = g; c.fillRect(0, 0, 1024, 1024);
  c.strokeStyle = 'rgba(226,184,104,.55)'; c.lineWidth = 2;
  for (const r of [120, 238, 360, 470]) { c.beginPath(); c.arc(512, 512, r, 0, TAU); c.stroke(); }
  c.lineWidth = 6; c.beginPath(); c.arc(512, 512, 500, 0, TAU); c.stroke(); c.lineWidth = 2;
  for (let k = 0; k < 24; k++) { const a = k / 24 * TAU, q = k % 2 ? 360 : 120; c.beginPath(); c.moveTo(512 + Math.cos(a) * q, 512 + Math.sin(a) * q); c.lineTo(512 + Math.cos(a) * 500, 512 + Math.sin(a) * 500); c.stroke(); }
  const star = (x, y, r) => { c.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU - PI / 2, q = i % 2 ? r * 0.42 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.fill(); };
  for (let k = 0; k < 420; k++) { const a = rnd() * TAU, r = Math.sqrt(rnd()) * 490; c.fillStyle = `rgba(255,${220 + rnd() * 30},${160 + rnd() * 60},${0.4 + rnd() * 0.6})`; c.beginPath(); c.arc(512 + Math.cos(a) * r, 512 + Math.sin(a) * r, 0.8 + rnd() ** 3 * 3, 0, TAU); c.fill(); }
  for (let k = 0; k < 12; k++) { // pictures in the sky, joined star by star
    const a0 = k / 12 * TAU + 0.13, spots = Array.from({ length: 6 }, (_, i) => { const a = a0 + (rnd() - 0.5) * 0.36, r = 262 + i * 34 + rnd() * 20; return [512 + Math.cos(a) * r, 512 + Math.sin(a) * r]; });
    c.strokeStyle = 'rgba(240,206,130,.7)'; c.beginPath(); spots.forEach(p => c.lineTo(...p)); c.stroke();
    c.fillStyle = '#ffe2a0'; for (const p of spots) star(...p, 5 + rnd() * 5);
  }
  const board = (x, y, w, h) => { c.fillStyle = '#4a2a16'; c.fillRect(x, y, w, h); for (let k = 0; k < 40; k++) { c.fillStyle = `rgba(${rnd() < 0.5 ? '20,8,0' : '190,130,80'},.12)`; c.fillRect(x, y + rnd() * h, w, 1 + rnd() * 3); } c.strokeStyle = '#e0b464'; c.lineWidth = 4; c.strokeRect(x + 10, y + 10, w - 20, h - 20); };
  c.textAlign = 'center'; c.textBaseline = 'middle';
  board(0, 1024, 1024, 200);
  c.lineWidth = 2; c.strokeRect(20, 1044, 984, 160);
  c.font = 'italic 600 104px Georgia, "Times New Roman", serif';
  c.fillStyle = '#1c0f07'; c.fillText('The Great Library', 515, 1130); c.fillStyle = '#f4d28c'; c.fillText('The Great Library', 512, 1126);
  c.font = 'italic 600 62px Georgia, "Times New Roman", serif';
  LABELS.forEach((name, i) => { const x = (i % 3) * 341, y = 1230 + Math.floor(i / 3) * 128; board(x, y, 341, 128); c.fillStyle = '#f4d28c'; c.fillText(name, x + 170, y + 66); });
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return map;
}
const labelAt = i => { const x = (i % 3) * 341 / 1024, y = 1 - (1230 + Math.floor(i / 3) * 128) / 2048; return [x, y - 128 / 2048, x + 341 / 1024, y]; };

/**
 * One bay of a bookcase, `wide` across and `tall` high. put(s, h, o) gives a point: s along the shelf from its middle, h up, o out
 * towards the reader; the books' backs stand at o = 0.
 */
function bay(nook, put, wide, tall, { side = true, back = true } = {}) {
  const { timber, books, rnd } = nook, n = Math.max(2, Math.floor((tall - 0.22) / 0.41)), step = (tall - 0.22) / n, half = wide / 2, deep = 0.27;
  const face = (kit, s0, s1, h0, h1, o, uv, c, shades) => kit.quad(put(s0, h0, o), put(s1, h0, o), put(s1, h1, o), put(s0, h1, o), uv, c, shades);
  if (back) face(timber, -half, half, 0, tall, -deep, [0, 0, wide, tall], DARK, [0.5, 0.5, 0.5, 0.5]);
  for (let i = 0; i <= n; i++) {
    const h = 0.1 + i * step, c = nook.tone(OAK), u = rnd() * 3;
    face(timber, -half, half, h - 0.035, h, 0.05, [u, 0, u + 0.035, wide], c);
    timber.quad(put(-half, h, 0.05), put(half, h, 0.05), put(half, h, -deep), put(-half, h, -deep), [u, 0, u + 0.3, wide], c, [1, 1, 0.4, 0.4]);
    if (i) timber.quad(put(-half, h - 0.035, -deep), put(half, h - 0.035, -deep), put(half, h - 0.035, 0.05), put(-half, h - 0.035, 0.05), [u, 0, u + 0.3, wide], c, [0.3, 0.3, 0.6, 0.6]);
    if (i === n) continue;
    const row = Math.floor(rnd() * ROWS), from = rnd(), gap = rnd() < 0.16 ? 0.15 + rnd() * 0.3 : 0.02, s0 = -half + 0.03, s1 = half - gap, o = -0.02 - rnd() * 0.025, high = Math.min(step - 0.045, TALL);
    face(books, s0, s1, h, h + high, o, [from, 1 - (row + 1) / ROWS, from + (s1 - s0) / LONG, 1 - (row + 1) / ROWS + (high / TALL) / ROWS], [1, 1, 1], [0.92, 0.92, 1, 1]);
    if (gap > 0.1) books.quad(put(s1, h, o), put(s1, h, -deep), put(s1, h + high * 0.86, -deep), put(s1, h + high * 0.86, o), [from, 1 - (row + 0.9) / ROWS, from + 0.004, 1 - (row + 0.5) / ROWS], [0.8, 0.8, 0.8]);
  }
  face(timber, -half, half, 0, 0.1, 0.07, [0, 0, 0.1, wide], DARK);
  face(timber, -half, half, tall - 0.12, tall, 0.06, [0, 0, 0.12, wide], OAK);
  if (side) for (const s of [-half, half]) { face(timber, s - 0.035, s + 0.035, 0, tall, 0.065, [0, 0, 0.07, tall], OAK); for (const e of [-0.035, 0.035]) timber.quad(put(s + e, 0, 0.065), put(s + e, 0, -deep), put(s + e, tall, -deep), put(s + e, tall, 0.065), [0, 0, 0.3, tall], DARK); }
}

export function addLibrary(scene, tex, forest, quality) {
  const t = OLD.library, fine = quality.town, nook = new Nook(640, fine), quiet = new Nook(641, fine), bark = new Kit(6), door = new Nook(642, fine), M = new THREE.Matrix4().makeRotationY(PI / 2 - L.door).setPosition(t.x, L.y, t.z);
  const { timber, books, cloth, stone, brass, glow, art, rug, rnd } = nook, S = L.stair, Q = L.secret, stopQ = Q.from + Q.sweep + Q.end;
  const [spines, relief] = bookPictures(fine < 1 ? 0.5 : 1), picture = signPicture(fine < 1 ? 0.5 : 1), cuts = cutsOf(t), base = nookMaterials(tex, cuts, t);
  const materials = { ...base, books: ownMaterial(new THREE.MeshStandardMaterial({ map: spines, normalMap: relief, vertexColors: true, roughness: 0.55, side: THREE.DoubleSide }), 'books'), art: ownMaterial(new THREE.MeshStandardMaterial({ map: picture, vertexColors: true, roughness: 0.7, side: THREE.DoubleSide }), 'art') };
  const past = (a, from) => ((a - from) % TAU + TAU) % TAU, inPit = a => past(a, Q.from) < Q.sweep + Q.end, inWell = (a, k) => L.stairs.some(([from, f]) => f === k - 1 && past(a, from) < S.sweep);
  const world = p => p.clone().applyMatrix4(M), solid = (p, r, low, high) => { const w = world(p); addSolid(w.x, w.z, r, L.y + low, L.y + high); };
  const box = (x, z, along, across, a, low, high) => { const w = world(vec(x, 0, z)); addBox(w.x, w.z, along, across, -(a + PI / 2 - L.door), L.y + low, L.y + high); }; // a: turned about the upright, as matrices count it
  const lamp = p => { lamps.push(p); addPool(p, 0.8); };

  // -- the wood round it, in the world's own measure
  hollow(nook, t, L.r, L.y - 0.4, L.y + L.top, { sides: 84, rows: 22, rough: 0.012, straight: 0.7, warm: [0.92, 0.64, 0.42] });
  L.doors.forEach(o => { const way = passage(nook, t, o, L.r, { bark, sill: true, warm: [1.05, 0.76, 0.52], rough: 0.5, lip: 0.5 }); for (const on of [16.4, 19]) lamp(nook.lantern(way.put(on, 0, o.tall - 0.1), 0.17, 0.3, 0.9)); });
  const panes = new Kit(3);
  for (const o of L.windows) {
    const way = passage(nook, t, o, L.r, { bark, sill: true, warm: [1.05, 0.76, 0.52], rough: 0.2, lip: 0.26 }), line = o.spring, on = 16.1;
    // A pane in leaded pieces, set deep in the wood.
    const cells = 5, h0 = 0, c = [[1, 0.62, 0.22], [1, 0.42, 0.16], [0.95, 0.74, 0.36], [0.35, 0.62, 0.6]];
    for (let j = 0; j < 9; j++) for (let i = 0; i < cells; i++) {
      const s = k => (k / cells - 0.5) * 2 * o.half, y = k => k / 9 * o.tall, up = q => { const w = Math.min(1, Math.abs(q) / o.half); return line + Math.sqrt(1 - w * w) * (o.tall - line); }, p = (a, b) => way.put(on, s(a), Math.min(y(b), up(s(a))) + h0);
      if (y(j) >= Math.max(up(s(i)), up(s(i + 1)))) continue;
      const hue = c[(i * 3 + j * 5 + (i * j) % 3) % 4], k = 0.75 + 0.35 * noise(i * 3.1, j * 2.7);
      panes.quad(p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1), [0, 0, 1, 1], hue.map(v => v * k));
      nook.brass.pole([p(i, j), p(i, j + 1)], 0.018, 4, [0.12, 0.1, 0.08]);
      nook.brass.pole([p(i, j), p(i + 1, j)], 0.018, 4, [0.12, 0.1, 0.08]);
    }
    nook.brass.pole([way.put(on, o.half, 0), way.put(on, o.half, line)], 0.018, 4, [0.12, 0.1, 0.08]);
  }

  nook.place(M);
  // -- floors, with darkness between the boards
  const under = [0.09, 0.055, 0.035]; timber.lathe([[12.5, -0.022], [0.01, -0.022]], 48, under); timber.lathe([[15.1, -0.02], [12.3, -0.02]], 64, under, { from: Q.from + Q.sweep + Q.end + 0.01, sweep: TAU - Q.sweep - Q.end - 0.02 });
  const slab = (a0, a1, r0, r1, y, c, under) => { // a board that lies across the ring
    const p = (a, r, h) => at(a, r, y + h);
    timber.quad(p(a0, r0, 0), p(a0, r1, 0), p(a1, r1, 0), p(a1, r0, 0), [0, rnd(), r1 - r0, 0], c); // laid flat
    const i = timber.count - 4, u = rnd() * 4; for (const [k, uu, vv] of [[0, 0, 0], [1, 0, r1 - r0], [2, 0.26, r1 - r0], [3, 0.26, 0]]) { timber.uv[(i + k) * 2] = u + uu; timber.uv[(i + k) * 2 + 1] = vv; }
    if (under) { timber.quad(p(a0, r0, -0.1), p(a1, r0, -0.1), p(a1, r1, -0.1), p(a0, r1, -0.1), [u, 0, u + 0.26, r1 - r0], c, [0.5, 0.5, 0.5, 0.5]); timber.quad(p(a0, r0, -0.1), p(a0, r0, 0), p(a1, r0, 0), p(a1, r0, -0.1), [0, 0, 0.1, 0.26], DARK); }
  };
  for (let z = -12.5; z < 12.5; z += 0.25) { // boards across the middle
    const a = Math.sqrt(Math.max(0, 12.55 ** 2 - Math.max(z * z, (z + 0.25) ** 2)));
    for (let x = -a; x < a;) { const l = Math.min(a - x, 0.9 + rnd() * 1.3), end = a - x - l < 0.4 ? a : x + l, c = nook.tone(FLOOR, 0.4), u = rnd() * 4, h = (rnd() - 0.5) * 0.006; timber.quad(vec(x, h, z + 0.244), vec(end - 0.006, h, z + 0.244), vec(end - 0.006, h, z), vec(x, h, z), [0, 0, 1, 1], c); const i = timber.count - 4; [[0, 0], [0, end - x], [0.24, end - x], [0.24, 0]].forEach(([q, v], k) => { timber.uv[(i + k) * 2] = u + q; timber.uv[(i + k) * 2 + 1] = v; }); x = end; }
  }
  const boards = Math.round(TAU * 13.5 / 0.3);
  for (let k = 0; k < boards; k++) { const a = k / boards * TAU, b = (k + 0.97) / boards * TAU; if (!inPit((a + b) / 2)) slab(a, b, 12.35, 15.05, 0.002, nook.tone(FLOOR, 0.35)); }
  // A compass of coloured woods and brass in the middle.
  for (let k = 0; k < 16; k++) { const a = k / 16 * TAU, r = k % 4 === 0 ? 2.2 : k % 2 === 0 ? 1.6 : 1.15, w = 0.2, y = 0.012 + (k % 4 === 0 ? 0.004 : k % 2 === 0 ? 0.002 : 0); for (const s of [1, -1]) { const p = [at(0, 0, y), at(a + s * w, r * 0.32, y), at(a, r, y)]; timber.quad(p[0], s > 0 ? p[1] : p[2], s > 0 ? p[2] : p[1], s > 0 ? p[2] : p[1], [0, 0, 0.5, 1], s > 0 ? PALE : [0.5, 0.2, 0.1]); } }
  timber.lathe([[2.32, 0.007], [0.01, 0.007]], 40, [0.75, 0.5, 0.32], { tile: 0.8 });
  for (const [r, w] of [[2.3, 0.022], [2.235, 0.01], [1.2, 0.016]]) brass.lathe([[r, 0.02], [r - w, 0.021]], 96, [0.5, 0.32, 0.13]);

  // -- pillars, from the floor through both galleries, and ribs that carry the dome
  const ends = L.rows.map(z => Math.sqrt(10.5 ** 2 - z * z)), posts = [];
  L.rows.forEach((z, i) => { for (const sx of [1, -1]) for (const sz of [1, -1]) posts.push(Math.atan2(sx * ends[i], sz * z)); });
  posts.sort((a, b) => a - b).forEach((a, i) => {
    timber.pole([[0, 0.34], [0.25, 0.34], [0.32, 0.25], [3.6, 0.2], [4.2, 0.27], [4.5, 0.32]].map(([y]) => at(a, 10.55, y)), [0.34, 0.34, 0.25, 0.2, 0.26, 0.34], 10, OAK);
    timber.pole([4.65, 5, 8.2, 8.8, 9.1].map(y => at(a, 10.55, y)), [0.25, 0.19, 0.17, 0.22, 0.3], 9, OAK);
    timber.pole([[10.55, 9.25], [10.55, 12.4], [10.2, 14.1], [8.4, 15.9], [5, 17.1], [0.8, 17.5]].map(([r, y]) => at(a, r, y)), [0.22, 0.18, 0.18, 0.17, 0.15, 0.12], 8, OAK);
    for (const [y, r] of [[0.42, 0.26], [3.45, 0.215]]) brass.pole(Array.from({ length: 14 }, (_, k) => at(a, 10.55, y).add(at(k / 14 * TAU, r))), 0.024, 5, [0.34, 0.22, 0.09], { closed: true });
    solid(at(a, 10.55), 0.3, -0.5, 4.4);
    for (const [y, k] of [[3.1, 1], [7.4, 1], [12.1, 0.8]]) if (y < 5 || i % 2 === (y > 10 ? 1 : 0)) { const b = at(a, 9.75, y + 0.05); timber.pole([at(a, 10.4, y - 0.45), at(a, 10.1, y - 0.05), b], 0.035, 5, DARK); const p = nook.lantern(b, 0.17, 0.12, k); if (y < 5) lamp(p); else lamps.push(p); }
  });
  for (const y of [13.25]) timber.pole(Array.from({ length: 48 }, (_, k) => at(k / 48 * TAU, 14.7, y)), 0.2, 6, OAK, { closed: true });

  // -- the galleries
  for (const k of [1, 2]) {
    const y = L.floors[k], n = Math.round(TAU * 12.6 / 0.3);
    for (let i = 0; i < n; i++) { const a = i / n * TAU, b = (i + 0.97) / n * TAU, m = (a + b) / 2; slab(a, b, L.ring, inWell(m, k) ? S.in - 0.06 : 15.05, y, nook.tone(FLOOR, 0.35), true); }
    for (let i = 0; i < 36; i++) { const a = i / 36 * TAU; timber.beam(at(a, L.ring + 0.1, y - 0.2), at(a, inWell(a, k) ? S.in - 0.1 : 15, y - 0.2), 0.13, 0.2, DARK); }
    const ringOf = (r, h, w) => timber.pole(Array.from({ length: 72 }, (_, i) => at(i / 72 * TAU, r, y + h)), w, 6, OAK, { closed: true });
    ringOf(L.ring + 0.05, -0.18, 0.15); ringOf(L.ring + 0.1, 1.02, 0.055); ringOf(L.ring + 0.1, 0.16, 0.03);
    for (let i = 0; i < 168; i++) { const p = at(i / 168 * TAU, L.ring + 0.1, y); timber.pole([0.0, 0.32, 0.5, 0.68, 1.0].map(h => p.clone().setY(y + h)), [0.022, 0.03, 0.014, 0.03, 0.022], fine < 1 ? 4 : 5, i % 14 ? DARK : OAK); }
    for (const [from, f] of L.stairs) if (f === k - 1) { // a rail round the opening above the stair
      const line = [at(from, 14.35), ...Array.from({ length: 9 }, (_, i) => at(from + i / 8 * S.sweep, S.in - 0.08))];
      for (const [h, w] of [[1.02, 0.05], [0.5, 0.022]]) timber.pole(line.map(p => p.clone().setY(y + h)), w, 6, h > 1 ? OAK : DARK);
      for (const [i, p] of line.entries()) timber.pole([p.clone().setY(y - 0.1), p.clone().setY(y + 1.06)], i % 4 ? 0.028 : 0.05, 5, DARK);
      timber.pole([at(from, 13.4, y - 0.1), at(from, 13.4, y + 1.04)], 0.035, 5, DARK);
    }
  }
  for (const [from, f] of L.stairs) {
    const y0 = L.floors[f], n = S.steps, rise = 4.6 / n, p = (a, r, h) => at(from + a, r, y0 + h);
    for (let i = 0; i < n; i++) { const a = i / n * S.sweep, b = (i + 1.12) / n * S.sweep, h = (i + 1) * rise; timber.plank(p(a, S.in, h), p(a, S.out, h), p(b, S.out, h), p(b, S.in, h), 0.055, nook.tone(PALE, 0.25)); timber.quad(p(a + 0.004, S.in + 0.04, h - rise), p(a + 0.004, S.out - 0.02, h - rise), p(a + 0.004, S.out - 0.02, h), p(a + 0.004, S.in + 0.04, h), [0, 0, 1, 0.2], DARK); }
    for (const r of [S.in + 0.03, S.out - 0.03]) timber.pole(Array.from({ length: 10 }, (_, i) => p(i / 9 * S.sweep, r, i / 9 * 4.6 - 0.12)), 0.11, 6, OAK);
    for (const [h, w] of [[1.05, 0.05], [0.55, 0.02]]) timber.pole(Array.from({ length: 11 }, (_, i) => p(i / 10 * S.sweep, S.in + 0.03, i / 10 * 4.6 + h)), w, 6, OAK);
    for (let i = 0; i <= 12; i++) { const q = p(i / 12 * S.sweep, S.in + 0.03, i / 12 * 4.6); timber.pole([q, q.clone().add(vec(0, 1.07, 0))], i % 12 ? 0.024 : 0.07, 6, i % 12 ? DARK : OAK); }
    glow.at.multiply(new THREE.Matrix4().makeTranslation(...p(0, S.in + 0.03, 1.24).toArray())); glow.lathe([[0.01, -0.13], [0.11, -0.05], [0.13, 0.03], [0.07, 0.13], [0.01, 0.15]], 10, [1, 0.6, 0.28]); glow.at.copy(M); lamps.push(nook.shine(p(0, S.in + 0.03, 1.24), 0.7));
  }

  // -- books along the wall, on every floor
  const holes = [...L.doors.map((o, i) => [i ? PI : 0, 0, 0.165]), ...L.windows.map(o => [L.door - o.a, o.up > 41 ? 2 : 1, 0.078])];
  L.floors.forEach((y, k) => {
    const tall = [3.7, 3.7, 3.45][k], n = Math.round(TAU * 14.62 / 1.02), w = 2 * 14.62 * Math.tan(PI / n);
    for (let i = 0; i < n; i++) {
      const a = (i + 0.5) / n * TAU;
      if (holes.some(([b, f, half]) => f === k && Math.abs(wrap(a - b)) < half + PI / n * 0.6) || (!k && past(a + 0.03, Q.from) < Q.sweep + Q.end + 0.06)) continue;
      const m = at(a, 14.62, y), s = vec(-Math.cos(a), 0, Math.sin(a)), o = vec(-Math.sin(a), 0, -Math.cos(a));
      bay(nook, (x, h, d) => m.clone().addScaledVector(s, x).addScaledVector(o, d).setY(y + h), w, tall, { back: false });
    }
  });

  // -- the aisles: two-sided bookcases across the hall
  let label = 0;
  for (const z of [...L.rows, ...L.rows.map(v => -v)]) for (const sx of [1, -1]) {
    const x0 = L.aisle, x1 = Math.sqrt(10.5 ** 2 - z * z) - 0.35, long = x1 - x0, n = Math.max(1, Math.round(long / 1.0)), w = long / n, tall = 2.95;
    if (long < 0.7) continue;
    for (let i = 0; i < n; i++) for (const f of [1, -1]) { const c = sx * (x0 + (i + 0.5) * w); bay(nook, (s, h, d) => vec(c + s * f, h, z + f * (0.3 + d)), w, tall, { back: false }); }
    const a = Math.min(sx * x0, sx * x1), b = Math.max(sx * x0, sx * x1);
    timber.plank(vec(a - 0.06, tall + 0.05, z - 0.4), vec(a - 0.06, tall + 0.05, z + 0.4), vec(b + 0.06, tall + 0.05, z + 0.4), vec(b + 0.06, tall + 0.05, z - 0.4), 0.09, OAK);
    for (const e of [a, b]) { timber.beam(vec(e, 0, z), vec(e, tall, z), 0.66, 0.07, OAK); for (const h of [0.35, 1.5]) timber.beam(vec(e + Math.sign(e) * (e === sx * x0 ? -0.05 : 0.05), h, z), vec(e + Math.sign(e) * (e === sx * x0 ? -0.05 : 0.05), h + 0.95, z), 0.46, 0.03, DARK); }
    { const e = sx * (x0 - 0.06), uv = labelAt(label++ % 12), q = (s, h) => vec(e - sx * 0.03, h, z + s * sx); art.quad(q(-0.31, 2.52), q(0.31, 2.52), q(0.31, 2.76), q(-0.31, 2.76), uv, [1.2, 1.2, 1.2]); }
    box((a + b) / 2, z, (b - a) / 2 + 0.04, 0.37, 0, -0.5, tall + 0.6);
    lamps.push(nook.lantern(vec(sx * (x0 + 0.55), 4.1, z + 1.3 * Math.sign(z) * (Math.abs(z) > 9 ? 0 : 1)), 0.12, 0.25, 0.65));
  }

  // -- where people read
  const book = (p, turn, open, size = 1) => {
    const c = Math.cos(turn), s = Math.sin(turn), q = (x, z, h = 0) => vec(p.x + (x * c + z * s) * size, p.y + h * size, p.z + (z * c - x * s) * size), hue = [RUST, TEAL, OCHRE, PLUM, [0.12, 0.16, 0.1]][Math.floor(rnd() * 5)];
    if (!open) { const h = 0.035 + rnd() * 0.03; cloth.quad(q(-0.1, 0.15, h), q(0.1, 0.15, h), q(0.1, -0.15, h), q(-0.1, -0.15, h), [0, 0, 0.3, 0.3], hue); for (const [a, b] of [[[-0.1, 0.15], [0.1, 0.15]], [[0.1, 0.15], [0.1, -0.15]], [[0.1, -0.15], [-0.1, -0.15]], [[-0.1, -0.15], [-0.1, 0.15]]]) cloth.quad(q(...a, 0), q(...b, 0), q(...b, h), q(...a, h), [0, 0, 0.1, 0.05], a[0] < 0 && b[0] < 0 ? hue : CREAM); return h; }
    for (const f of [1, -1]) for (let i = 0; i < 3; i++) { const x = k => f * (0.004 + k * 0.066), h = k => 0.022 + 0.02 * Math.sin(Math.min(1, k / 3 + 0.12) * PI); const e = [q(x(i), 0.16, h(i)), q(x(i + 1), 0.16, h(i + 1)), q(x(i + 1), -0.16, h(i + 1)), q(x(i), -0.16, h(i))]; if (f < 0) e.reverse(); cloth.quad(...e, [0, 0, 0.1, 0.4], [1.0, 0.93, 0.76], i ? [1, 1, 1, 1] : [0.6, 0.6, 0.6, 0.6]); for (let l = 0; l < 6; l++) { const zz = 0.12 - l * 0.045, y = 0.001; const w = [q(x(i + 0.12), zz, h(i + 0.12) + y), q(x(i + (i === 2 ? 0.7 : 1)), zz, h(i + (i === 2 ? 0.7 : 1)) + y), q(x(i + (i === 2 ? 0.7 : 1)), zz - 0.012, h(i + (i === 2 ? 0.7 : 1)) + y), q(x(i + 0.12), zz - 0.012, h(i + 0.12) + y)]; if (f < 0) w.reverse(); cloth.quad(...w, [0, 0, 0.1, 0.1], [0.2, 0.13, 0.08]); } }
    timber.quad(q(-0.215, 0.17, 0.005), q(0.215, 0.17, 0.005), q(0.215, -0.17, 0.005), q(-0.215, -0.17, 0.005), [0, 0, 0.3, 0.3], [0.5, 0.2, 0.12]);
    return 0.04;
  };
  const pile = (x, y, z, n) => { let h = y; for (let i = 0; i < n; i++) h += book(vec(x + (rnd() - 0.5) * 0.04, h, z + (rnd() - 0.5) * 0.04), rnd() * TAU, false, 0.9 + rnd() * 0.3); };
  const candle = (x, y, z, power = 0.5) => { stone.at.multiply(new THREE.Matrix4().makeTranslation(x, y, z)); glow.at.multiply(new THREE.Matrix4().makeTranslation(x, y, z)); brass.at.multiply(new THREE.Matrix4().makeTranslation(x, y, z));
    brass.lathe([[0.1, 0], [0.102, 0.008], [0.088, 0.02], [0.04, 0.032], [0.02, 0.05], [0.016, 0.1], [0.027, 0.12], [0.016, 0.14], [0.018, 0.2], [0.05, 0.222], [0.06, 0.236]], 16, [0.75, 0.5, 0.2]); glow.lathe(Array.from({ length: 9 }, (_, i) => { const b = (i / 8 - 0.5) * 2.7; return [0.115 * Math.cos(b) + 0.004, 0.345 + 0.126 * Math.sin(b)]; }), 20, [1, 0.66, 0.34]);
    for (const k of [stone, glow, brass]) k.at.copy(M); return nook.shine(vec(x, y + 0.36, z), power); };
  for (const sx of [1, -1]) {
    const x = sx * 6.6, half = 2.1;
    for (let i = 0; i < 5; i++) { const z = -0.62 + i * 0.25; timber.plank(vec(x - half, 0.78, z), vec(x - half, 0.78, z + 0.243), vec(x + half, 0.78, z + 0.243), vec(x + half, 0.78, z), 0.06, nook.tone(PALE, 0.2)); }
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) timber.pole([0, 0.1, 0.4, 0.72].map(h => vec(x + a * 1.85, h, b * 0.48)), [0.07, 0.045, 0.07, 0.055], 8, OAK);
    timber.beam(vec(x - 1.85, 0.16, 0), vec(x + 1.85, 0.16, 0), 0.08, 0.1, DARK);
    box(x, 0, half, 0.62, 0, -0.5, 1.2);
    for (const c of [-1.05, 1.05]) lamps.push(candle(x + c, 0.78, 0, 0.75));
    for (const [cx, cz] of [[-1.45, 1], [0, 1], [1.45, 1], [-1.45, -1], [0, -1], [1.45, -1]]) {
      const X = x + cx, Z = cz * 1.02;
      readingChair(cloth, timber, X, Z, cz, [RUST, TEAL, OCHRE][Math.abs(Math.round(cx * 2 + cz)) % 3]);
      if (cx || sx < 0) solid(vec(X, 0, Z + cz * 0.1), 0.24, -0.5, 1.2);
      const kind = rnd(); if (kind < 0.55) book(vec(X, 0.785, cz * 0.36), cz > 0 ? 0 : PI, true); else pile(X, 0.785, cz * 0.34, 2 + Math.floor(rnd() * 4));
    }
    layRug(rug, sx > 0 ? 'hall' : 'lake', (u, v) => vec(x + (u - 0.5) * 6.2, 0.02, (v - 0.5) * 4.2), 26, 18);
  }
  for (const k of [0, 1]) layRug(rug, 'runner', (u, v) => vec((u - 0.5) * 1.9, 0.018 + 0.003 * Math.sin((k + v) * 30), mix(14.8, 2.5, (k + v) / 2)), 6, 14);
  for (const k of [0, 1]) layRug(rug, 'runner', (u, v) => vec((u - 0.5) * 1.9, 0.018 + 0.003 * Math.sin((k + v) * 30), mix(-2.5, -14.8, (k + v) / 2)), 6, 14);
  // The keeper's lectern, a globe of Oru, ladders against the shelves, books left lying about.
  { const c = at(0.62, 3.25), a = 0.62; timber.pole([0, 0.1, 0.6, 1.02].map(h => c.clone().setY(h)), [0.26, 0.12, 0.08, 0.1], 10, OAK); const s = vec(Math.cos(a), 0, -Math.sin(a)).multiplyScalar(0.34), o = vec(Math.sin(a), 0, Math.cos(a)).multiplyScalar(0.24), p = (i, j) => c.clone().addScaledVector(s, i).addScaledVector(o, j).setY(1.08 - j * 0.09); timber.plank(p(-1, -1), p(-1, 1), p(1, 1), p(1, -1), 0.05, PALE); book(c.clone().setY(1.09), a + PI, true, 1.15); solid(c, 0.34, -0.5, 1.4); }
  { const c = vec(-3.1, 0, -2.5); brass.at.multiply(new THREE.Matrix4().makeTranslation(c.x, 1.02, c.z)); stone.at.copy(brass.at); stone.lathe(Array.from({ length: 13 }, (_, i) => { const b = (i / 12 - 0.5) * PI; return [Math.max(0.004, Math.cos(b) * 0.46), Math.sin(b) * 0.46]; }), 28, [0.5, 0.24, 0.14], { shade: (h, q) => 0.7 + 0.75 * noise(h * 11, Math.sin(q) * 0.7) }); for (const [r0, r1, h, hue] of [[0.62, 0.72, 0.008, [0.6, 0.36, 0.16]], [0.728, 0.86, 0.013, [0.82, 0.56, 0.23]], [0.868, 0.9, 0.006, [0.5, 0.3, 0.14]], [0.908, 0.98, 0.011, [0.72, 0.48, 0.2]]]) brass.lathe([[r0, -h], [r1, -h], [r1, h], [r0, h], [r0, -h]], 64, hue); brass.pole(Array.from({ length: 24 }, (_, i) => vec(Math.cos(i / 24 * TAU) * 0.52, Math.sin(i / 24 * TAU) * 0.52, 0)), 0.02, 6, [0.7, 0.46, 0.18], { closed: true }); stone.at.copy(M); brass.at.copy(M); for (let k = 0; k < 3; k++) { const a = k / 3 * TAU; timber.pole([c.clone().add(vec(Math.cos(a) * 0.45, 0, Math.sin(a) * 0.45)), c.clone().add(vec(Math.cos(a) * 0.1, 0.45, Math.sin(a) * 0.1))], 0.035, 6, OAK); } solid(c, 0.6, -0.5, 1.6); }
  for (const [a, y, h] of [[0.45, 0, 3.5], [-2.45, 0, 3.5], [-0.35, 4.6, 3.4], [2.6, 9.2, 3.2]]) { const s = vec(Math.cos(a), 0, -Math.sin(a)); for (const q of [-0.22, 0.22]) timber.pole([at(a, 13.5, y).addScaledVector(s, q), at(a, 14.45, y + h).addScaledVector(s, q)], 0.03, 6, PALE); for (let r = 1; r < 11; r++) { const p = at(a, mix(13.5, 14.45, r / 11), y + h * r / 11); timber.pole([p.clone().addScaledVector(s, -0.22), p.clone().addScaledVector(s, 0.22)], 0.017, 5, PALE); } solid(at(a, 13.65), 0.25, y - 0.3, y + 2); }
  for (const [a, r, y, n] of [[0.3, 13.9, 0, 5], [-0.6, 13.8, 0, 7], [-1.02, 13.7, 4.6, 6], [1.9 + 0.5, 13.8, 4.6, 8], [0.4, 13.8, 9.2, 5], [-1.5, 13.7, 9.2, 7], [2.7, 11.3, 0, 4]]) { const p = at(a, r, y); pile(p.x, y, p.z, n); }
  for (const o of L.windows) { // a cushioned seat under every window, and a rug before it
    const a = L.door - o.a, y = L.floors[o.up > 41 ? 2 : 1], s = vec(Math.cos(a), 0, -Math.sin(a)), p = (x, r, h) => at(a, r, y + h).addScaledVector(s, x);
    timber.plank(p(0.85, 14.15, 0.44), p(-0.85, 14.15, 0.44), p(-0.85, 15.1, 0.44), p(0.85, 15.1, 0.44), 0.06, PALE);
    timber.quad(p(-0.85, 14.18, 0), p(-0.85, 14.18, 0.4), p(0.85, 14.18, 0.4), p(0.85, 14.18, 0), [0, 0, 0.4, 1.7], OAK);
    const hue = [RUST, TEAL, OCHRE, PLUM][Math.abs(Math.round(a * 3)) % 4];
    cloth.sheet((u, v) => p((u - 0.5) * 1.62, 14.18 + v * 0.8, 0.46 + 0.1 * (Math.sin(u * PI) * Math.sin(v * PI)) ** 0.4), 10, 6, hue);
    for (const x of [-0.6, 0.62]) cloth.sheet((u, v) => p(x + (u - 0.5) * 0.4, 14.86 - 0.12 * Math.sin(u * PI) * Math.sin(v * PI) + 0.06 * (1 - v), 0.92 - v * 0.38), 6, 6, x < 0 ? CREAM : OCHRE);
    const w = world(at(a, 14.65)); addSolid(w.x, w.z, 0.6, L.y + y - 0.3, L.y + y + 1.2);
  }

  // -- the painted dome
  { const n = 60, rows = 10, r = 14.7, b = art.count; for (let j = 0; j <= rows; j++) for (let i = 0; i <= n; i++) { const k = j / rows * PI / 2, a = i / n * TAU, q = Math.cos(k) * r, p = at(a, q, 13.3 + Math.sin(k) * 4.35), e = 1 - k / (PI / 2); art.vertex(p, vec(-Math.sin(a) * Math.cos(k), -Math.sin(k) - 0.3, -Math.cos(a) * Math.cos(k)).normalize(), 0.5 + Math.sin(a) * e * 0.49, 1 - (0.5 + Math.cos(a) * e * 0.49) * 0.5, [3.4, 3.4, 3.4]); } for (let j = 0; j < rows; j++) for (let i = 0; i < n; i++) { const a = b + j * (n + 1) + i, c = a + n + 1; art.index.push(a, c, a + 1, a + 1, c, c + 1); } }

  // -- outside: the porch where the bridge arrives, and the balcony at the back
  const deck = (r0, r1, half, sign, round) => { for (let s = -half; s < half; s += 0.28) { const e = round ? Math.sqrt(r1 * r1 - s * s) : r1, i = Math.abs(s) < 1.55 ? r0 : r0 + 1.2; timber.plank(...[vec(s, 0, sign * i), vec(s, 0, sign * e), vec(s + 0.265, 0, sign * e), vec(s + 0.265, 0, sign * i)][sign > 0 ? 'slice' : 'reverse'](), 0.08, nook.tone(OAK, 0.4)); } for (const s of [-half * 0.75, 0, half * 0.75]) { timber.beam(vec(s, -0.2, sign * 19.5), vec(s, -0.2, sign * (r1 - 0.7)), 0.22, 0.26, DARK); timber.pole([vec(s * 0.8, -5.2, sign * 21.4), vec(s, -2.6, sign * (22 + (r1 - 22) * 0.45)), vec(s, -0.3, sign * (r1 - 0.8))], [0.36, 0.28, 0.18], 8, DARK); } };
  deck(20.4, 25.2, 2.75, 1);
  deck(20.4, L.back, 5.9, -1, true);
  const rail = line => { for (const [h, r] of [[1.05, 0.055], [0.7, 0.024], [0.36, 0.024]]) timber.pole(line.map(p => p.clone().setY(h)), r, 6, h > 1 ? PALE : ROPE); for (const p of line) timber.pole([p.clone().setY(-0.15), p.clone().setY(1.12)], 0.055, 6, OAK); };
  for (const s of [-2.6, 2.6]) rail([vec(s, 0, 21.8), vec(s, 0, 23.4), vec(s, 0, 25.1), vec(s * 0.66, 0, 25.1)]);
  rail([vec(5.8, 0, -21), vec(5.8, 0, -23), vec(5.8, 0, -25), vec(5.8, 0, -26.8), ...[4.4, 2.9, 1.45, 0, -1.45, -2.9, -4.4].map(s => vec(s, 0, -Math.sqrt((L.back - 0.2) ** 2 - s * s))), vec(-5.8, 0, -26.8), vec(-5.8, 0, -25), vec(-5.8, 0, -23), vec(-5.8, 0, -21)]);
  for (const [s, z] of [[2.5, 24.9], [-2.5, 24.9], [5.6, -26.7], [-5.6, -26.7]]) { timber.pole([vec(s, 0, z), vec(s, 2.4, z), vec(s * 0.86, 2.75, z), vec(s * 0.76, 2.7, z)], 0.055, 7, OAK); lamp(nook.lantern(vec(s * 0.76, 2.7, z), 0.22, 0.12, 1.6)); }
  { const c = vec(0, 5.5, 23.7), q = (s, h) => c.clone().add(vec(s, h, -h * 0.12)); // the name over the door
    art.quad(q(-2, -0.4), q(2, -0.4), q(2, 0.4), q(-2, 0.4), [0, 1 - 1224 / 2048, 1, 1 - 1024 / 2048], [1.5, 1.5, 1.5]); timber.beam(q(-2.1, -0.46), q(2.1, -0.46), 0.1, 0.09, OAK); timber.beam(q(-2.1, 0.46), q(2.1, 0.46), 0.1, 0.09, OAK); for (const s of [-1.5, 1.5]) timber.pole([vec(s, 5.95, 23.6), vec(s * 0.9, 7.4, 21.4)], 0.06, 6, DARK);
    lamps.push(nook.lantern(vec(-2.35, 5.75, 23.9), 0.15, 0.1, 0.9), nook.lantern(vec(2.35, 5.75, 23.9), 0.15, 0.1, 0.9)); }
  for (const [x, z, n] of [[-3.6, -25.3, 0], [3.6, -25.3, 1]]) { timber.plank(vec(x - 0.8, 0.45, z - 0.22), vec(x - 0.8, 0.45, z + 0.22), vec(x + 0.8, 0.45, z + 0.22), vec(x + 0.8, 0.45, z - 0.22), 0.07, PALE); for (const s of [-0.6, 0.6]) timber.beam(vec(x + s, 0, z), vec(x + s, 0.4, z), 0.36, 0.09, DARK); n ? book(vec(x + 0.3, 0.46, z), 0.4, true) : pile(x - 0.3, 0.46, z, 3); box(x, z, 0.8, 0.22, 0, -0.5, 1); }

  // -- a bay of shelves that is not what it seems
  const front = 12.42, bays = 8, step = (Q.sweep + Q.end) / bays;
  for (let i = 0; i < bays; i++) { const a = Q.from + (i + 0.5) * step, m = at(a, front, 0), s = vec(-Math.cos(a), 0, Math.sin(a)), o = vec(-Math.sin(a), 0, -Math.cos(a)); bay(nook, (x, h, d) => m.clone().addScaledVector(s, x).addScaledVector(o, d - 0.0).setY(h), 2 * front * Math.tan(step / 2), 3.7, { side: i % 1 === 0 }); }
  const wall = (kit, r, y0, y1, a0, a1, c) => { const n = 12; for (let i = 0; i < n; i++) { const a = mix(a0, a1, i / n), b = mix(a0, a1, (i + 1) / n); for (let j = 0; j < 4; j++) { const l = mix(y0, y1, j / 4), h = mix(y0, y1, (j + 1) / 4); kit.quad(at(a, r, l), at(b, r, l), at(b, r, h), at(a, r, h), [a * r / 3.1, l / 3.1, b * r / 3.1, h / 3.1], c); } } };
  timber.quad(at(stopQ, front, 0), at(stopQ, 14.95, 0), at(stopQ, 14.95, 3.9), at(stopQ, front, 3.9), [0, 0, 2.4, 3.9], DARK);
  timber.quad(at(Q.from, 12.05, 3.6), at(Q.from, 15, 3.6), at(Q.from, 15, 4.5), at(Q.from, 12.05, 4.5), [0, 0, 0.9, 2.9], OAK);
  hiddenRoom(quiet, M, { t, wall, world, solid, lamp });

  // The case that turns aside, hung at the wall.
  door.lamps = nook.lamps;
  door.place(M);
  { const w = (14.52 - 12.5) / 2; for (let i = 0; i < 2; i++) { const c = 12.5 + (i + 0.5) * w, a = Q.from, r = vec(Math.sin(a), 0, Math.cos(a)), o = vec(-Math.cos(a), 0, Math.sin(a)); bay(door, (s, h, d) => r.clone().multiplyScalar(c - s).addScaledVector(o, d - 0.02).setY(h), w, 3.6); } }

  // The brass heavens that turn over the middle: Oru with its rings, and the little worlds round it.
  const sky = new Nook(643, fine), hub = vec(0, 7.6, 0);
  sky.lamps = nook.lamps;
  sky.place(M.clone().multiply(new THREE.Matrix4().makeTranslation(hub.x, hub.y, hub.z)));
  sky.stone.lathe(Array.from({ length: 21 }, (_, i) => { const b = (i / 20 - 0.5) * PI; return [Math.max(0.005, Math.cos(b) * 0.85), Math.sin(b) * 0.85]; }), 40, [0.62, 0.3, 0.17], { shade: (h, a) => 0.62 + 0.9 * noise(h * 9 + 3, 1 + Math.sin(a) * 0.3) });
  { const tilt = sky.brass.at.clone(); sky.brass.at.multiply(new THREE.Matrix4().makeRotationX(0.32)); for (const [a, b] of [[1.15, 1.42], [1.48, 1.86], [1.92, 2.05]]) for (const y of [0.012, -0.012]) sky.brass.lathe([[a, y], [b, y]], 72, [0.85, 0.6, 0.27]); sky.brass.at.copy(tilt); }
  const moons = [[2.7, 0.4, 0.2, CYAN], [3.3, 2.3, 0.15, GOLD], [3.7, 4.1, 0.24, VIOLET], [2.9, 5.2, 0.12, GOLD]];
  for (const [r, a, size, c] of moons) { const p = vec(Math.cos(a) * r, Math.sin(a * 2.3) * 0.7, Math.sin(a) * r); sky.brass.pole([vec(0, 1.0, 0), vec(p.x * 0.4, 1.25, p.z * 0.4), p.clone().add(vec(0, 0.35, 0)), p], 0.018, 6, [0.8, 0.55, 0.22]); sky.glow.at.multiply(new THREE.Matrix4().makeTranslation(p.x, p.y, p.z)); sky.glow.lathe(Array.from({ length: 9 }, (_, i) => { const b = (i / 8 - 0.5) * PI; return [Math.max(0.004, Math.cos(b) * size), Math.sin(b) * size]; }), 16, c.map(v => v * 0.6), { shade: (h, q) => 0.7 + 0.5 * noise(h * 20, q * 3) }); sky.place(M.clone().multiply(new THREE.Matrix4().makeTranslation(hub.x, hub.y, hub.z))); }
  brass.pole([vec(0, 17.6, 0), vec(0, 8.3, 0)], 0.03, 6, [0.7, 0.46, 0.18]);
  for (const r of [1.9]) { const y = 11.2; brass.pole(Array.from({ length: 32 }, (_, i) => at(i / 32 * TAU, r, y)), 0.045, 6, [0.8, 0.55, 0.22], { closed: true }); for (let k = 0; k < 8; k++) { const p = at(k / 8 * TAU, r, y); brass.pole([p, vec(0, 13, 0)], 0.012, 4, [0.7, 0.46, 0.18]); nook.lantern(p, 0.2, 0.1, 1.5); } }
  nook.shine(vec(0, 8.8, 0), 4.5, GOLD, false);
  for (let k = 0; k < 5; k++) { nook.shine(at(k / 5 * TAU, 7.5, 6.6), 2.6, GOLD, false); nook.shine(at((k + 0.5) / 5 * TAU, 8.5, 12.2), 2.8, GOLD, false); nook.shine(at(k / 5 * TAU + 0.3, 6.5, 3.2), 1.7, GOLD, false); }
  for (let k = 0; k < 10; k++) for (const y of [3.2, 7.8, 12.3]) nook.shine(at((k + 0.5) / 10 * TAU, 12.6, y), 1.5, GOLD, false);
  addPool(world(vec(0, 5, 0)), 2.2);

  // -- lamplight worked in, and into the world
  const shade = (x, y, z, ny) => { const d = Math.hypot(x - t.x, z - t.z); return mix(0.1, 0.95, smooth(15.5, 20.5, d) ** 2) + (y > L.y + 3 ? 0.04 : 0); };
  const shell = new THREE.Group(), small = new THREE.Group(), hidden = new THREE.Group(), pivot = new THREE.Group(), heavens = new THREE.Group();
  nook.build({ heart: materials.heart, rind: materials.rind, timber: materials.timber, art: materials.art }, shade, shell);
  nook.build({ books: materials.books, cloth: materials.cloth, rug: materials.rug, stone: materials.stone, brass: materials.brass, glow: materials.glow }, shade, small);
  quiet.build(materials, () => 0.05, hidden);
  /** Meshes baked where they rest, then hung so that they can turn about an upright through `p`. */
  const hang = (group, from, p) => { const w = world(p); from.build(materials, shade, group); for (const m of group.children) { m.geometry.translate(-w.x, -w.y, -w.z); m.geometry.computeBoundingSphere(); } group.position.copy(w); };
  hang(pivot, door, at(Q.from, 14.5));
  hang(heavens, sky, hub);
  const pane = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide });
  byHour((k, n) => pane.color.setScalar(0.9 + 0.35 * k - 0.25 * n));
  const glass = new THREE.Mesh(panes.geometry(), pane), lips = new THREE.Mesh(bark.geometry(), forest.bark);
  for (const m of [glass, lips]) { m.matrixAutoUpdate = false; shell.add(m); }
  lips.receiveShadow = true;
  scene.add(shell, small, hidden, pivot, heavens);

  let ajar = 0, wide = 0, creaked = false;
  const mouth = world(at(Q.from - 0.06, 13.4));
  return {
    show(eye) {
      const d = Math.hypot(eye.x - t.x, eye.z - t.z), near = d < (fine < 1 ? 34 : 48) && Math.abs(eye.y - L.y - 5) < 16;
      small.visible = pivot.visible = heavens.visible = near;
      hidden.visible = d < 16 && eye.y < L.y + 4 && eye.y > L.y - 7 && (ajar > 0.01 || eye.y < L.y);
    },
    update(dt, at, creak) {
      heavens.rotation.y = time.value * 0.09;
      const near = Math.hypot(at.x - mouth.x, at.z - mouth.z) < 1.9 && Math.abs(at.y - L.y) < 1.5, below = at.y < L.y - 0.2 && at.y > L.y - 7 && Math.hypot(at.x - t.x, at.z - t.z) < 16;
      if (near || below) wide = 1; else if (Math.hypot(at.x - mouth.x, at.z - mouth.z) > 6) wide = 0;
      if (wide && !creaked && creak) { creak(); creaked = true; }
      if (!wide) creaked = false;
      ajar += (wide - ajar) * (1 - Math.exp(-2.2 * dt));
      pivot.rotation.y = -1.52 * smooth(0, 1, ajar);
      L.open = ajar > 0.72;
    },
  };
}

/** Down behind the shelves: a stair along the bark, a low passage, and a round room with a book that shines. */
function hiddenRoom(q, M, { t, wall, world, solid, lamp }) {
  const S = L.stair, Q = L.secret, stop = Q.from + Q.sweep + Q.end, c = Q.from + Q.sweep + Q.end / 2, y = -Q.deep, { timber, rind, stone, glow, cloth, brass, rnd } = q, EARTH = [0.9, 0.64, 0.44];
  q.place(M);
  for (const [r, top] of [[S.in - 0.06, 3.7], [S.out + 0.38, 3.9]]) wall(rind, r, y - 0.3, top, Q.from, stop, EARTH);
  for (let i = 0; i < 25; i++) { const a = Q.from + i / 25 * Q.sweep, b = Q.from + (i + 1.1) / 25 * Q.sweep, h = -Q.deep * (i + 1) / 25, p = (a, r, h) => at(a, r, h); timber.plank(p(a, S.in - 0.05, h), p(a, S.out + 0.38, h), p(b, S.out + 0.38, h), p(b, S.in - 0.05, h), 0.06, q.tone(OAK, 0.3)); timber.quad(p(b, S.in, h - 0.2), p(b, S.out + 0.36, h - 0.2), p(b, S.out + 0.36, h), p(b, S.in, h), [0, 0, 1.9, 0.2], DARK); }
  rind.quad(at(stop, S.in - 0.1, y - 0.2), at(stop, S.out + 0.4, y - 0.2), at(stop, S.out + 0.4, 0.1), at(stop, S.in - 0.1, 0.1), [0, 0, 0.7, 1.6], EARTH);
  rind.quad(at(stop, S.in - 0.1, 0.05), at(stop, S.out + 0.4, 0.05), at(stop - 0.32, S.out + 0.4, 0.05), at(stop - 0.32, S.in - 0.1, 0.05), [0, 0, 0.7, 1.6], EARTH);
  // The passage inwards.
  const d = vec(Math.sin(c), 0, Math.cos(c)), s = vec(Math.cos(c), 0, -Math.sin(c)), p = (on, w, h) => d.clone().multiplyScalar(on).addScaledVector(s, w).setY(y + h), from = Q.room - 0.4, to = S.in + 0.1;
  const line = [[-0.98, -0.1], [-1.0, 1.4], [-0.85, 2.0], [-0.45, 2.42], [0, 2.55], [0.45, 2.42], [0.85, 2.0], [1.0, 1.4], [0.98, -0.1]];
  rind.sheet((u, v) => { const f = u * 8, i = Math.min(7, Math.floor(f)), k = f - i, w = mix(line[i][0], line[i + 1][0], k), h = mix(line[i][1], line[i + 1][1], k), on = mix(from, to, v), bulge = 1 + 0.1 * noise(on * 1.3, u * 6); return p(on, w * bulge, h * (h > 1 ? bulge : 1)); }, 16, 9, EARTH, { tile: 3.1 });
  for (let on = from - 0.2; on < S.out + 0.4; on += 0.3) timber.plank(...[p(on, -1.05, 0), p(on, 1.05, 0), p(on + 0.29, 1.05, 0), p(on + 0.29, -1.05, 0)].reverse(), 0.05, q.tone(FLOOR, 0.35));
  // The wall over the passage's mouth, round the room, and a vault.
  const gap = Math.asin(1.0 / Q.room), R = Q.room + 0.15;
  rind.lathe([[R, y - 0.1], [R, y + 1.2], [R, y + 2.7]], 40, EARTH, { tile: 3.1, inside: true, from: c + gap, sweep: TAU - 2 * gap });
  rind.sheet((u, v) => { const a = c + (u - 0.5) * 2 * gap, w = Math.sin(a - c) * R, h = 2.55 - 0.9 * (Math.abs(w) / 1) ** 2.4; return at(a, R, y + mix(h - 0.05, 2.75, v)); }, 10, 2, EARTH, { tile: 3.1 });
  rind.lathe([[R, y + 2.65], [R * 0.93, y + 3.3], [R * 0.75, y + 3.95], [R * 0.45, y + 4.4], [0.01, y + 4.6]], 40, EARTH, { tile: 3.1, inside: true });
  for (let k = 0; k < 9; k++) { const a = k / 9 * TAU + c + 0.35; timber.pole([[R - 0.1, -0.1], [R - 0.12, 2.6], [R * 0.9, 3.3], [R * 0.72, 3.88], [R * 0.42, 4.32], [0.4, 4.5]].map(([r, h]) => at(a, r, y + h)), [0.24, 0.16, 0.15, 0.13, 0.11, 0.09], 7, OAK); }
  for (let z = -R; z < R; z += 0.26) { const a = Math.sqrt(Math.max(0, R * R - Math.max(z * z, (z + 0.26) ** 2))) + 0.1; for (let x = -a - rnd() * 1.2; x < a; x += 1.6) { const x0 = Math.max(-a, x), x1 = Math.min(a, x + 1.594), u = rnd() * 4; if (x1 <= x0) continue; timber.quad(vec(x0, y, z + 0.254), vec(x1, y, z + 0.254), vec(x1, y, z), vec(x0, y, z), [0, 0, 1, 1], q.tone([0.8, 0.56, 0.38], 0.4)); const i = timber.count - 4; [[0, x0], [0, x1], [0.254, x1], [0.254, x0]].forEach(([s, v], k) => { timber.uv[(i + k) * 2] = u + s; timber.uv[(i + k) * 2 + 1] = u * 3.1 + v; }); } }
  timber.lathe([[R + 0.1, y - 0.02], [0.01, y - 0.02]], 32, [0.09, 0.055, 0.035]);
  for (let k = 0; k < 9; k++) { // shelves between the ribs, their books older than the ones above
    const a = k / 9 * TAU + c + 0.35 + TAU / 18;
    if (Math.abs(wrap(a - c)) < 0.4) continue;
    const m = at(a, R - 0.42), e = vec(-Math.cos(a), 0, Math.sin(a)), o = vec(-Math.sin(a), 0, -Math.cos(a));
    for (const i of [-1, 0, 1]) bay(q, (x, h, z) => m.clone().addScaledVector(e, x + i * 1.18).addScaledVector(o, z + (i ? 0.12 : 0)).setY(y + h), 1.18, 2.5);
  }
  // In the middle, on a stand of roots, one book that nobody has finished.
  stone.at.multiply(new THREE.Matrix4().makeTranslation(0, y, 0)); glow.at.copy(stone.at); brass.at.copy(stone.at);
  stone.lathe([[1.5, 0], [1.46, 0.16], [1.15, 0.18], [1.12, 0.32], [0.01, 0.33]], 30, [0.34, 0.33, 0.36], { shade: (h, a) => 0.8 + 0.4 * noise(a * 5, h * 9) });
  for (const [r, w] of [[1.3, 0.03], [0.98, 0.02]]) glow.lathe([[r + w, r > 1.2 ? 0.182 : 0.335], [r, r > 1.2 ? 0.184 : 0.337]], 40, CYAN.map(v => v * 0.6));
  const vine = (points, radii, sides, colour) => { const n = (points.length - 1) * 3, last = radii.length - 1; rind.pole(new THREE.CatmullRomCurve3(points).getPoints(n), Array.from({ length: n + 1 }, (_, i) => { const f = i / 3, j = Math.min(last - 1, Math.floor(f)); return mix(radii[j], radii[j + 1], f - j); }), sides, colour, { grain: 0.32 }); };
  for (let k = 0; k < 7; k++) { // roots wind up out of the stone, cross, and hold it in their tips
    const a = k / 7 * TAU, line = [[0.72, 0.31, 0], [0.5, 0.345, 0.14], [0.3, 0.48, 0.42], [0.17, 0.7, 0.86], [0.15, 0.9, 1.3], [0.24, 1.08, 1.66], [0.35, 1.2, 1.86], [0.385, 1.31, 1.93], [0.36, 1.36, 1.95]];
    vine(line.map(([r, h, t]) => vec(Math.sin(a + t) * r * (1 + 0.12 * Math.sin(k * 5 + h * 4)), y + h, Math.cos(a + t) * r * (1 + 0.12 * Math.cos(k * 3 + h * 5)))), [0.028, 0.05, 0.062, 0.055, 0.047, 0.036, 0.026, 0.017, 0.006], 9, [1.2, 0.95, 0.7]);
    if (k % 2) vine([[0.24, 0.55, 0.5], [0.38, 0.62, 0.7], [0.44, 0.74, 0.95], [0.4, 0.84, 1.1]].map(([r, h, t]) => vec(Math.sin(a + t) * r, y + h, Math.cos(a + t) * r)), [0.022, 0.017, 0.011, 0.003], 6, [1.1, 0.95, 0.6]);
  }
  const turned = new THREE.Matrix4().makeRotationY(c).multiply(new THREE.Matrix4().makeRotationX(0.16).setPosition(0, 1.27, 0)), laid = M.clone().multiply(new THREE.Matrix4().makeTranslation(0, y, 0)).multiply(turned);
  glow.at.copy(laid); cloth.at.copy(laid);
  const leaf = k => 0.012 + 0.052 * Math.sin(Math.min(1, k * 0.93 + 0.07) * PI) ** 0.8 * (1 - k * 0.45); // how high a page stands, from the fold to its edge
  for (const f of [1, -1]) {
    for (let i = 0; i < 10; i++) {
      const x = k => f * k * 0.033, h = k => leaf(k / 10), face = (d, z, [k0, k1], kit, hue, shades) => { const e = [vec(x(k0), h(k0) - d, z), vec(x(k1), h(k1) - d, z), vec(x(k1), h(k1) - d, -z), vec(x(k0), h(k0) - d, -z)]; if (f < 0) e.reverse(); kit.quad(...e, [0, 0, 1, 1], hue, shades); };
      face(0, 0.235, [i, i + 1], glow, [0.3, 0.37, 0.33], f > 0 ? [0.55 + i * 0.05, 0.6 + i * 0.05, 0.6 + i * 0.05, 0.55 + i * 0.05].map(v => Math.min(1, v)) : [0.6 + i * 0.05, 0.55 + i * 0.05, 0.55 + i * 0.05, 0.6 + i * 0.05].map(v => Math.min(1, v)));
      for (const z of [0.235, -0.235]) { const e = [vec(x(i), -0.012, z), vec(x(i + 1), -0.012, z), vec(x(i + 1), h(i + 1), z), vec(x(i), h(i), z)]; if (f * z < 0) e.reverse(); cloth.quad(...e, [0, 0, 0.2, 0.05], CREAM, [0.45, 0.45, 0.8, 0.8]); }
    }
    { const e = [vec(f * 0.33, -0.012, 0.235), vec(f * 0.33, -0.012, -0.235), vec(f * 0.33, leaf(1), -0.235), vec(f * 0.33, leaf(1), 0.235)]; if (f < 0) e.reverse(); cloth.quad(...e, [0, 0, 0.3, 0.05], CREAM, [0.5, 0.5, 0.85, 0.85]); }
    cloth.cushion(0.352, 0.018, 0.5, new THREE.Matrix4().makeTranslation(f * 0.176, -0.02, 0), PLUM, { round: 0.008, cuts: 3 });
    for (let l = 0; l < 11; l++) { // the writing moves on by itself, line after line
      if (f > 0 && l > 7) continue;
      const z = -0.185 + l * 0.036; let k = 1.3;
      while (k < 9) { const n = 0.12 + rnd() ** 2 * 0.6, k1 = Math.min(9, k + n), g = q => leaf(q / 10) + 0.0035, w = 0.003 + rnd() * 0.0055, e = [vec(f * k * 0.033, g(k), z + w), vec(f * k1 * 0.033, g(k1), z + w), vec(f * k1 * 0.033, g(k1), z - w), vec(f * k * 0.033, g(k), z - w)]; if (f < 0) e.reverse(); glow.quad(...e, [0, 0, 1, 1], [0.12, 0.95, 0.9]); k = k1 + (rnd() < 0.3 ? 0.34 : 0.1); }
    }
  }
  cloth.pole([vec(0.02, 0.03, 0.22), vec(0.03, 0.02, 0.27), vec(0.05, -0.1, 0.29), vec(0.035, -0.24, 0.285)], [0.005, 0.006, 0.006, 0.004], 4, RUST); // a ribbon
  cloth.at.copy(M);
  for (let k = 0; k < 22; k++) { // its pages, on their way up
    const a = k * 2.4, r = 0.2 + 0.034 * k, h = 0.35 + k * 0.115, m = glow.at.clone(); glow.at.multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rnd() * 1.2 - 0.6, a, rnd() * 1.4 - 0.7)).setPosition(Math.cos(a) * r, h, Math.sin(a) * r));
    const curl = 0.02 + rnd() * 0.03, g = i => vec(-0.075 + i * 0.03, curl * Math.sin(i / 5 * PI) - curl * 0.7 * (i > 3 ? i - 3 : 0), 0); for (let i = 0; i < 5; i++) { const [p0, p1] = [g(i), g(i + 1)], e = [[p0, 0.1], [p1, 0.1], [p1, -0.1], [p0, -0.1]].map(([v, z]) => v.clone().setZ(z)), k0 = 0.7 + 0.3 * Math.sin(i * 0.9 + k); glow.quad(...e, [0, 0, 1, 1], [0.36 * k0, 0.58 * k0, 0.53 * k0]); glow.quad(...e.reverse().map(v => v.clone().setY(v.y - 0.003)), [0, 0, 1, 1], [0.26 * k0, 0.44 * k0, 0.41 * k0]); } glow.at.copy(m);
  }
  stone.at.copy(M); glow.at.copy(M); brass.at.copy(M);
  lamp(q.shine(vec(0, y + 1.9, 0), 2.6, CYAN)); q.shine(vec(0, y + 3.2, 0), 1.6, CYAN, false);
  solid(vec(0, 0, 0), 1.1, y - 0.5, y + 1.6);
  for (let k = 0; k < 6; k++) { const a = c + 0.6 + k / 6 * TAU; lamp(q.lantern(at(a, 4.6, y + 3.95), 0.14, 0.4 + (k % 3) * 0.35, 0.9)); }
  for (const on of [8.8, 11.6]) lamp(q.lantern(p(on, 0, 2.5), 0.11, 0.12, 0.6));
  for (const k of [0.2, 0.62, 0.98]) lamp(q.lantern(at(Q.from + Q.sweep * k, S.out - 0.1, 2.3 - Q.deep * k), 0.12, 0.12, 0.7));
  q.rug.at.copy(cloth.at); layRound(q.rug, 'night', (x, z) => vec(x * 3.7, y + 0.015, -z * 3.7), 48, 9);
  for (const k of [0, 1]) { // two deep chairs
    const a = c + PI + (k ? 0.75 : -0.75), m = M.clone().multiply(new THREE.Matrix4().makeRotationY(a + PI).setPosition(at(a, 4.1, y)));
    for (const kit of [cloth, timber]) kit.at.copy(m);
    armchair(cloth, timber, k ? RUST : TEAL, k ? CREAM : OCHRE);
    solid(at(a, 4.1), 0.5, y - 0.5, y + 1.2);
  }
  q.place(M);
}

/** A deep chair with rolled arms: a frame, a loose seat, a back that leans, and a small pillow. It looks along +z. */
export function armchair(cloth, timber, hue, other) {
  const place = (x, h, z, tilt = 0, turn = 0, lean = 0) => new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(tilt, turn, lean, 'YXZ')).setPosition(x, h, z);
  const dim = hue.map(v => v * 0.82), low = (x, h) => 0.72 + 0.28 * Math.min(1, h * 0.5 + 0.5), pale = hue.map((v, i) => v * 0.8 + other[i] * 0.16);
  cloth.cushion(0.74, 0.2, 0.72, place(0, 0.265, 0.01), dim, { round: 0.045, shade: low });
  cloth.cushion(0.57, 0.17, 0.64, place(0, 0.435, 0.05), hue, { round: 0.065, puff: 0.028, shade: (x, h, z) => (0.8 + 0.2 * Math.min(1, h + 1)) * (1 - 0.35 * Math.max(0, -z - 0.45) - 0.22 * Math.max(0, Math.abs(x) - 0.75)) });
  cloth.cushion(0.8, 0.13, 0.8, place(0, 0.62, -0.345, Math.PI / 2 - 0.2), dim, { round: 0.06, shade: (x, h, z) => 1 - 0.24 * Math.max(0, z) });
  cloth.cushion(0.56, 0.17, 0.56, place(0, 0.76, -0.24, Math.PI / 2 - 0.22), hue, { round: 0.07, puff: 0.035, shade: (x, h, z) => (1 - 0.3 * Math.max(0, z - 0.4)) * (1 - 0.22 * Math.max(0, Math.abs(x) - 0.72)) });
  for (const e of [-1, 1]) {
    cloth.cushion(0.14, 0.36, 0.72, place(e * 0.355, 0.42, 0.01), dim, { round: 0.05, shade: low });
    cloth.cushion(0.2, 0.17, 0.78, place(e * 0.37, 0.61, 0.02, 0.04), hue, { round: 0.083, cuts: 8, shade: (x, h) => 0.86 + 0.14 * h });
    cloth.cushion(0.1, 0.34, 0.26, place(e * 0.352, 0.86, -0.27, -0.2), dim, { round: 0.045 });
    for (const z of [0.31, -0.29]) timber.pole([vec(e * 0.33, 0, z * 1.06), vec(e * 0.325, 0.09, z * 1.02), vec(e * 0.31, 0.18, z)], [0.017, 0.024, 0.036], 8, DARK);
    const roll = []; for (let i = 0; i < 18; i++) { const t = i / 18 * TAU; roll.push(vec(e * 0.37 + Math.cos(t) * 0.064, 0.602 + Math.sin(t) * 0.05, 0.405)); }
    cloth.pole(roll, 0.006, 5, pale, { closed: true });
  }
  const seam = []; for (let i = 0; i <= 10; i++) { const x = i / 5 - 1; seam.push(vec(x * 0.25, 0.485, 0.352 - 0.012 * x * x)); }
  cloth.pole(seam, 0.006, 5, pale);
  cloth.cushion(0.36, 0.1, 0.34, place(0.1, 0.665, -0.075, Math.PI / 2 - 0.42, 0, 0.12), other, { round: 0.045, puff: 0.045, shade: (x, h, z) => 1 - 0.18 * Math.max(0, z) });
}

/** A chair to read in: turned legs, a bowed back with slim rods, and a tied cushion. `f`: which way its back is, along z. */
function readingChair(cloth, timber, X, Z, f, hue) {
  const q = (x, h, z) => vec(X + x, h, Z + z * f), back = h => 0.185 + Math.max(0, h - 0.46) * 0.2 + Math.max(0, h - 0.46) ** 2 * 0.12, bow = x => 0.045 * (1 - (x / 0.2) ** 2), LEG = [0, 0.05, 0.13, 0.17, 0.3, 0.45];
  for (const e of [-1, 1]) {
    timber.pole(LEG.map(h => q(e * (0.185 - h * 0.03), h, -0.175 + h * 0.02)), [0.013, 0.019, 0.024, 0.016, 0.021, 0.025], 8, DARK);
    timber.pole([0, 0.2, 0.45, 0.62, 0.82, 1.0].map(h => q(e * (0.18 - Math.max(0, 0.45 - h) * 0.03 + Math.max(0, h - 0.5) * 0.03), h, h < 0.45 ? 0.185 + (0.45 - h) * 0.1 : back(h))), [0.017, 0.022, 0.024, 0.021, 0.018, 0.015], 8, DARK);
    timber.pole([q(e * 0.18, 0.16, -0.172), q(e * 0.182, 0.17, 0), q(e * 0.18, 0.16, 0.2)], [0.009, 0.014, 0.009], 6, OAK);
    timber.beam(q(e * 0.18, 0.425, -0.17), q(e * 0.18, 0.425, 0.185), 0.02, 0.055, OAK);
    timber.beam(q(-0.18, 0.425, e * 0.178), q(0.18, 0.425, e * 0.178), 0.02, 0.055, OAK);
  }
  timber.pole([q(-0.18, 0.165, 0.01), q(0, 0.17, 0.01), q(0.18, 0.165, 0.01)], [0.009, 0.014, 0.009], 6, OAK);
  const place = new THREE.Matrix4(), rail = (h, tall, arch) => timber.cushion(0.4, tall, 0.022, place.makeTranslation(X, h, Z + back(h) * f), OAK, { round: 0.009, cuts: 8, tile: 1, turn: true, bend: at => { const k = 1 - (at.x / 0.2) ** 2; at.z += (0.045 * k + at.y * 0.22) * f; at.y += arch * k * (at.y > 0 ? 1.6 : 1); } });
  timber.cushion(0.43, 0.028, 0.41, place.makeTranslation(X, 0.462, Z), OAK, { round: 0.012, cuts: 4, tile: 1 });
  rail(0.965, 0.1, 0.022); rail(0.6, 0.034, 0);
  for (let i = -2; i <= 2; i++) { const x = i * 0.062; timber.pole([q(x, 0.6, back(0.6) + bow(x)), q(x, 0.77, back(0.77) + bow(x) + 0.004), q(x, 0.94, back(0.94) + bow(x))], [0.007, 0.0105, 0.007], 6, DARK); }
  cloth.cushion(0.39, 0.055, 0.37, place.makeTranslation(X, 0.5, Z - f * 0.012), hue, { round: 0.025, puff: 0.018, cuts: 5, shade: (x, h) => 0.82 + 0.18 * h });
}
