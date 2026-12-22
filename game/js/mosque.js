// The mosque of Highbough: an eight-sided prayer hall of pale plaster and glazed tile under one
// great turquoise dome, with two minarets, on the crown of a cut tree. Its doors stand open.
import * as THREE from 'three';
import { patch, NOISE_GLSL } from './shading.js';
import { addSolid, mix, random } from './world.js';
import { vec } from './kit.js';

const TAU = Math.PI * 2;
const PLASTER = [0.86, 0.79, 0.68], PALE = [0.95, 0.9, 0.8], SHADE = [0.62, 0.54, 0.45], TURQUOISE = [0.07, 0.72, 0.7], COBALT = [0.05, 0.16, 0.5], GOLD = [1, 0.72, 0.3], WHITE = [1, 1, 1], WOOD = [0.7, 0.5, 0.36];

// -- its materials, painted here ------------------------------------------------------------------

function painted(w, h, draw, colour = true) {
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
function star(c, x, y, r, notch = 0.765) {
  c.beginPath();
  for (let k = 0; k < 16; k++) { const a = k / 16 * TAU, q = k % 2 ? r * notch : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
  c.closePath();
}

/** Stars and crosses in cobalt, turquoise and cream. */
const starTiles = () => painted(512, 512, (c, w) => {
  const s = w / 2, rnd = random(12);
  c.fillStyle = '#e9dcc0';
  c.fillRect(0, 0, w, w);
  for (let j = -1; j < 3; j++) for (let i = -1; i < 3; i++) {
    const x = (i + 0.5) * s, y = (j + 0.5) * s;
    star(c, x, y, s * 0.49); c.fillStyle = (i + j) % 2 ? '#12758a' : '#17408c'; c.fill();
    star(c, x, y, s * 0.4); c.lineWidth = 6; c.strokeStyle = '#e9dcc0'; c.stroke();
    star(c, x, y, s * 0.25); c.fillStyle = '#e8d9b4'; c.fill();
    star(c, x, y, s * 0.18); c.fillStyle = (i + j) % 2 ? '#b9812c' : '#1d8f95'; c.fill();
    star(c, x, y, s * 0.07); c.fillStyle = '#f1e6cb'; c.fill();
    star(c, x + s / 2, y + s / 2, s * 0.15, 0.55); c.fillStyle = '#c08a34'; c.fill();
  }
  for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(${rnd() < 0.5 ? '255,255,255' : '0,10,30'},${rnd() * 0.07})`; c.fillRect(rnd() * w, rnd() * w, 8 + rnd() * 30, 8 + rnd() * 30); }
});
/** Rows of small glazed bricks in two shades that make lozenges: tinted by whatever wears them. */
const glazedBricks = () => painted(512, 512, (c, w) => {
  const n = 16, s = w / n, rnd = random(5);
  c.fillStyle = '#5d6468';
  c.fillRect(0, 0, w, w);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const u = (i + 0.5) % 8 - 4, v = (j + 0.5) % 8 - 4, d = Math.abs(u) + Math.abs(v), l = d < 1.6 ? 255 : d > 3.3 && d < 4.7 ? 236 : 196;
    const k = Math.min(255, l + (rnd() - 0.5) * 36);
    c.fillStyle = `rgb(${k},${k},${k})`;
    c.fillRect(i * s + 1.5, j * s + 1.5, s - 3, s - 3);
    c.fillStyle = 'rgba(255,255,255,.13)';
    c.fillRect(i * s + 3, j * s + 3, s - 8, 5);
  }
});
/** Lamplight behind a pierced screen. */
const screen = () => painted(256, 256, (c, w) => {
  const s = w / 2;
  c.fillStyle = '#ffb95c';
  c.fillRect(0, 0, w, w);
  c.strokeStyle = '#3a1c0a';
  for (let j = -1; j < 3; j++) for (let i = -1; i < 3; i++) {
    const x = (i + 0.5) * s, y = (j + 0.5) * s;
    star(c, x, y, s * 0.3); c.fillStyle = '#ffe3a4'; c.fill(); c.lineWidth = 9; c.stroke();
    star(c, x + s / 2, y + s / 2, s * 0.17); c.lineWidth = 7; c.stroke();
    c.lineWidth = 8;
    for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; c.beginPath(); c.moveTo(x + Math.cos(a) * s * 0.3, y + Math.sin(a) * s * 0.3); c.lineTo(x + Math.cos(a) * s * 0.56, y + Math.sin(a) * s * 0.56); c.stroke(); }
  }
});
/** Carpet: rows of niches, each a place to pray. */
const carpet = () => painted(256, 512, (c, w, h) => {
  const rnd = random(9);
  c.fillStyle = '#5c1018'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#c39a52'; c.fillRect(0, 0, w, 7); c.fillRect(0, 0, 7, h);
  c.fillStyle = '#16314f'; c.fillRect(10, 10, w - 13, h - 13);
  for (let i = 0; i < 24; i++) for (const [x, y] of [[26, 26 + i * 20], [w - 20, 26 + i * 20]]) { star(c, x, y, 7); c.fillStyle = i % 2 ? '#c39a52' : '#a8323a'; c.fill(); }
  c.fillStyle = '#8c1f28'; c.fillRect(46, 26, w - 86, h - 48);
  c.beginPath(); c.moveTo(62, h - 36); c.lineTo(62, 190); c.quadraticCurveTo(66, 100, w / 2 + 3, 54); c.quadraticCurveTo(w - 60, 100, w - 56, 190); c.lineTo(w - 56, h - 36); c.closePath();
  c.fillStyle = '#6d131d'; c.fill(); c.lineWidth = 6; c.strokeStyle = '#d2ab62'; c.stroke();
  star(c, w / 2 + 3, 250, 34); c.fillStyle = '#c39a52'; c.fill(); star(c, w / 2 + 3, 250, 22); c.fillStyle = '#16314f'; c.fill();
  for (let i = 0; i < 5000; i++) { c.fillStyle = `rgba(${rnd() < 0.5 ? '255,220,180' : '0,0,0'},.07)`; c.fillRect(rnd() * w, rnd() * h, 1.5, 4); }
});

export const HOLY = ['stone', 'tile', 'glaze', 'gold', 'screen', 'carpet'];
export function mosqueMaterials() {
  const standard = extra => new THREE.MeshStandardMaterial({ vertexColors: true, ...extra });
  return {
    stone: patch(standard({ roughness: 0.82 }), 'plaster', shader => {
      shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = position;');
      shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vAt;\n${NOISE_GLSL}`)
        .replace('#include <color_fragment>', `#include <color_fragment>
          float worn = fbm2(vAt.xy * 1.3 + vAt.z * 1.1), grain = vnoise((vAt.xz + vAt.y) * 23.);
          diffuseColor.rgb *= .78 + .34 * worn + .07 * grain;`);
    }),
    tile: patch(standard({ map: starTiles(), roughness: 0.3 }), 'tile', () => {}),
    glaze: patch(standard({ map: glazedBricks(), roughness: 0.27, envMapIntensity: 1.25 }), 'glaze', () => {}),
    gold: patch(standard({ metalness: 1, roughness: 0.3, envMapIntensity: 1.7, emissive: 0x3a1f06, emissiveIntensity: 0.35 }), 'gold', () => {}),
    screen: new THREE.MeshStandardMaterial({ color: 0x120a05, emissive: 0xffffff, emissiveMap: screen(), emissiveIntensity: 1.2, roughness: 0.6, side: THREE.DoubleSide }),
    carpet: patch(standard({ map: carpet(), roughness: 1 }), 'carpet', () => {}),
  };
}

// -- its shapes -----------------------------------------------------------------------------------------

/** The outline of a pointed arch, up one side and down the other: w wide, straight up to `spring`. */
function arch(w, foot, spring, n = 9) {
  const R = w * 0.82, c = R - w / 2, top = Math.acos(c / R), out = [[-w / 2, foot]];
  for (let k = 0; k <= n; k++) { const a = top * k / n; out.push([c - Math.cos(a) * R, spring + Math.sin(a) * R]); }
  for (let k = n - 1; k >= 0; k--) { const a = top * k / n; out.push([Math.cos(a) * R - c, spring + Math.sin(a) * R]); }
  out.push([w / 2, foot]);
  return out;
}
const apex = (w, spring) => spring + Math.sin(Math.acos(0.32 / 0.82)) * w * 0.82;
const shape = (points, holes = []) => {
  const s = new THREE.Shape(points.map(p => new THREE.Vector2(...p)));
  for (const h of holes) s.holes.push(new THREE.Path(h.map(p => new THREE.Vector2(...p))));
  return s;
};
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const slab = (points, holes, depth) => new THREE.ExtrudeGeometry(shape(points, holes), { depth, bevelEnabled: false });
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
function dome(yard, at, R, ribs, sides, rows, colour) {
  const curve = onion(rows);
  yard.glaze.sheet((u, v) => {
    const q = curve[Math.round(v * rows)], a = Math.PI + u * TAU, r = q.x * R * (1 + (ribs ? 0.035 * Math.abs(Math.sin(a * ribs / 2)) * Math.min(1, q.x * 2) : 0));
    return vec(at.x + Math.sin(a) * r, at.y + q.y * R, at.z + Math.cos(a) * r);
  }, sides, rows, colour, { uv: [Math.max(3, Math.round(R * 3)), R * 0.95] });
  finial(yard.gold, at.clone().add(vec(0, 1.4 * R, 0)), 0.3 + R * 0.17);
}
/** Something turned on a lathe away from the middle. */
function turned(kit, at, ...rest) {
  const keep = kit.at.clone();
  kit.at.multiply(new THREE.Matrix4().makeTranslation(at.x, at.y, at.z));
  kit.lathe(...rest);
  kit.at.copy(keep);
}

const A = 6.4, S = 2 * A * Math.tan(Math.PI / 8), H = 5.6, CORNER = A / Math.cos(Math.PI / 8), WALL = 0.42; // the hall: middle to wall, side, height, middle to corner, thickness

/** Builds it round the middle of the deck `t`, its door towards `way` (an angle, as for makeRotationY). */
export function addMosque(yard, t, way, pool) {
  const { stone, tile, glaze, gold, screen: glass, carpet: rug, timber, glow } = yard, fine = yard.fine, round = Math.round(56 * Math.max(0.6, fine));
  const home = new THREE.Matrix4().makeRotationY(way).setPosition(t.x, t.y, t.z), none = new THREE.Matrix4();
  yard.place(home);
  const solid = (x, z, r, high) => { const p = vec(x, 0, z).applyMatrix4(home); addSolid(p.x, p.z, r, t.y - 0.6, t.y + high); };
  const shine = (x, y, z, power) => pool(vec(x, y, z).applyMatrix4(home), power);

  // -- the walls, with windows on six sides, a niche at the back and the door in front
  for (let k = 0; k < 8; k++) {
    const turn = new THREE.Matrix4().makeRotationY(k / 8 * TAU), face = (out = 0) => turn.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0, A + out));
    const place = m => { for (const kit of [stone, tile, glaze, gold, glass]) kit.at.multiplyMatrices(home, m); };
    const windows = k % 4 ? [-1.22, 1.22] : [], W = 1.3, low = 1.15, spring = 2.95;
    const holes = k === 0 ? [arch(2.6, -0.01, 2.6)] : windows.map(x => arch(W, low, spring).map(([a, b]) => [a + x, b]));
    const outline = k === 0 ? [[-S / 2, 0], ...arch(2.6, 0, 2.6), [S / 2, 0], [S / 2, H], [-S / 2, H]] : box(-S / 2, 0, S / 2, H);
    place(face(-WALL));
    stone.add(slab(outline, k === 0 ? [] : holes, WALL), none, PLASTER);
    place(face());
    for (const x of windows) {
      glass.add(new THREE.ShapeGeometry(shape(arch(W, low, spring))), new THREE.Matrix4().makeTranslation(x, 0, -0.24), WHITE, 0.62);
      for (const [r, out, kit, colour] of [[0.075, 0.02, glaze, TURQUOISE], [0.035, 0.08, gold, GOLD], [0.05, -WALL - 0.01, gold, GOLD]]) kit.pole(arch(W + 0.1, low, spring).map(([a, b]) => vec(a + x, b, out)), r, 6, colour);
      stone.beam(vec(x - 0.85, low - 0.06, 0.06), vec(x + 0.85, low - 0.06, 0.06), 0.3, 0.12, PALE);
    }
    const band = (y0, y1, out, x0 = -S / 2, x1 = S / 2) => tile.add(slab(box(x0, y0, x1, y1), [], out), none, WHITE, 0.92);
    band(4.72, 5.42, 0.05);
    if (k) band(0, 0.72, 0.05); else for (const s of [-1, 1]) band(0, 0.72, 0.05, s < 0 ? -S / 2 : 1.4, s < 0 ? -1.4 : S / 2);
    for (const y of [0.76, 4.67, 5.47]) if (k || y > 1) stone.beam(vec(-S / 2 - 0.03, y, 0.05), vec(S / 2 + 0.03, y, 0.05), 0.2, 0.1, PALE);
    // the tiles go on inside
    place(turn.clone().multiply(new THREE.Matrix4().makeRotationY(Math.PI)).multiply(new THREE.Matrix4().makeTranslation(0, 0, -(A - WALL))));
    const inner = S / 2 - 0.16;
    if (k) band(0.05, 0.95, 0.03, -inner, inner);
    band(4.5, 5.2, 0.03, -inner, inner);
    if (k === 4) { // the niche that shows which way to pray
      tile.add(slab(box(-1.55, 0.05, 1.55, 4.3), [arch(1.7, 0.06, 2.3)], 0.13), none, WHITE, 0.6);
      glaze.add(new THREE.ShapeGeometry(shape(arch(1.7, 0.05, 2.3))), new THREE.Matrix4().makeTranslation(0, 0, 0.02), COBALT, 0.7);
      gold.pole(arch(1.76, 0.05, 2.3).map(([a, b]) => vec(a, b, 0.14)), 0.05, 6, GOLD);
      gold.pole(box(-1.6, 0.05, 1.6, 4.35).map(([a, b]) => vec(a, b, 0.1)), 0.045, 6, GOLD, { closed: true });
      yard.lantern(vec(0, 2.55, 0.32).applyMatrix4(new THREE.Matrix4().multiplyMatrices(home.clone().invert(), stone.at)), 0.12, 0.5);
    }
    // battlements like a row of leaves
    place(face(-0.2));
    for (let i = 0; i < 8; i++) stone.add(slab(arch(0.5, 0, 0.14, 3), [], 0.16), new THREE.Matrix4().makeTranslation((i + 0.5) / 8 * S - S / 2, H + 0.05, 0), PALE);
    yard.place(home);
    // a slim column with its own little dome on every corner
    const a = (k + 0.5) / 8 * TAU, c = vec(Math.sin(a) * CORNER, 0, Math.cos(a) * CORNER);
    turned(stone, c, [[0.4, 0], [0.4, 0.5], [0.27, 0.62], [0.25, H - 0.3], [0.36, H - 0.1], [0.4, H + 0.12], [0.3, H + 0.2], [0.26, H + 0.75], [0.34, H + 0.85]], 12, PALE);
    glaze.pole([c.clone().setY(1.7), c.clone().setY(1.95)], 0.285, 12, TURQUOISE);
    dome(yard, c.clone().setY(H + 0.85), 0.36, 0, 12, 10, TURQUOISE);
    // nobody walks through a wall
    for (let x = -S / 2; x <= S / 2 + 0.01; x += S / 8) if (k || Math.abs(x) > 1.6) { const q = vec(x, 0, A - 0.2).applyMatrix4(turn); solid(q.x, q.z, 0.4, 8); }
  }

  // -- the portal: a tall frame of tile round a pointed vault
  const PW = 5, PH = 7.5, deep = 0.95, tall = arch(3.3, 0, 3.5, 12);
  stone.add(slab([[-PW / 2, 0], ...tall, [PW / 2, 0], [PW / 2, PH], [-PW / 2, PH]], [], deep), new THREE.Matrix4().makeTranslation(0, 0, A - 0.05), PLASTER);
  const front = A - 0.05 + deep, at = z => new THREE.Matrix4().makeTranslation(0, 0, z);
  tile.add(slab([[-PW / 2 + 0.12, 0.7], [-PW / 2 + 0.62, 0.7], [-PW / 2 + 0.62, PH - 0.72], [PW / 2 - 0.62, PH - 0.72], [PW / 2 - 0.62, 0.7], [PW / 2 - 0.12, 0.7], [PW / 2 - 0.12, PH - 0.16], [-PW / 2 + 0.12, PH - 0.16]], [], 0.05), at(front), WHITE, 0.98);
  glaze.add(slab([...arch(3.42, 3.3, 3.5, 12), [PW / 2 - 0.72, 3.3], [PW / 2 - 0.72, PH - 0.82], [-PW / 2 + 0.72, PH - 0.82], [-PW / 2 + 0.72, 3.3]], [], 0.03), at(front), COBALT, 0.8);
  for (const s of [-1, 1]) for (const [y, r] of [[5.75, 0.36], [6.2, 0.15]]) { // two bosses above the arch
    const x = s * (y > 6 ? 0.9 : 1.32);
    tile.add(slab(Array.from({ length: 16 }, (_, k) => [x + Math.cos(k / 16 * TAU) * r, y + Math.sin(k / 16 * TAU) * r]), [], 0.05), at(front), WHITE, r * 2.4);
    gold.pole(Array.from({ length: 16 }, (_, k) => vec(x + Math.cos(k / 16 * TAU) * r, y + Math.sin(k / 16 * TAU) * r, front + 0.05)), 0.03, 5, GOLD, { closed: true });
  }
  gold.pole(arch(3.34, 0.05, 3.5, 12).map(([a, b]) => vec(a, b, front + 0.05)), 0.055, 6, GOLD);
  gold.pole(box(-PW / 2 + 0.66, 0.72, PW / 2 - 0.66, PH - 0.76).map(([a, b]) => vec(a, b, front + 0.05)), 0.03, 5, GOLD, { closed: true });
  gold.pole(arch(2.66, 0.03, 2.6).map(([a, b]) => vec(a, b, A + 0.02)), 0.06, 6, GOLD);
  tile.add(slab([...arch(2.8, 2.5, 2.6), [1.62, 2.5], [1.62, 4.6], [-1.62, 4.6], [-1.62, 2.5]], [], 0.04), at(A), WHITE, 0.6); // above the door, inside the vault
  stone.beam(vec(-PW / 2 - 0.12, PH + 0.06, A + deep / 2), vec(PW / 2 + 0.12, PH + 0.06, A + deep / 2), deep + 0.25, 0.2, PALE);
  for (let i = 0; i < 9; i++) stone.add(slab(arch(0.52, 0, 0.16, 3), [], 0.16), new THREE.Matrix4().makeTranslation((i + 0.5) / 9 * PW - PW / 2, PH + 0.15, front - 0.2), PALE);
  for (const s of [-1, 1]) {
    solid(s * 2.05, A + 0.5, 0.45, 8);
    const leaf = new THREE.Matrix4().makeTranslation(s * 1.28, 0, A - WALL - 0.02).multiply(new THREE.Matrix4().makeRotationY(s * 1.35)); // the open doors
    timber.at.multiplyMatrices(home, leaf);
    gold.at.copy(timber.at);
    for (let i = 0; i < 4; i++) timber.beam(vec(-s * (0.16 + i * 0.3), 0.06, 0), vec(-s * (0.16 + i * 0.3), 3.15, 0), 0.06, 0.29, WOOD);
    for (const y of [0.5, 1.6, 2.8]) gold.beam(vec(-s * 0.02, y, 0), vec(-s * 1.2, y, 0), 0.1, 0.07, GOLD);
    yard.place(home);
  }
  yard.lantern(vec(0, 5.3, A + 0.6), 0.26, 0.75);

  // -- roof, drum and dome
  stone.lathe([[CORNER - 0.1, H + 0.02], [5.15, H + 0.75]], 8, SHADE, { from: Math.PI / 8 });
  stone.lathe([[5.2, H + 0.6], [5.2, H + 0.95], [5.0, H + 1.0], [5.0, H + 2.5], [5.2, H + 2.6], [5.28, H + 2.85], [5.0, H + 2.9]], round, PLASTER);
  tile.lathe([[5.03, H + 2.1], [5.03, H + 2.5]], round, WHITE, { tile: 0.92 });
  const lights = 16;
  for (let k = 0; k < lights; k++) {
    const m = new THREE.Matrix4().makeRotationY((k + 0.5) / lights * TAU).multiply(new THREE.Matrix4().makeTranslation(0, H, 5.02));
    glass.add(new THREE.ShapeGeometry(shape(arch(0.72, 1.1, 1.55))), m, WHITE, 0.5);
    glass.add(new THREE.ShapeGeometry(shape(arch(0.72, 1.1, 1.55))), new THREE.Matrix4().makeRotationY((k + 0.5) / lights * TAU).multiply(new THREE.Matrix4().makeTranslation(0, H, 4.66)), WHITE, 0.5);
    glaze.at.multiplyMatrices(home, m);
    glaze.pole(arch(0.8, 1.08, 1.55).map(([a, b]) => vec(a, b, 0.02)), 0.05, 5, TURQUOISE);
    glaze.at.copy(home);
  }
  dome(yard, vec(0, H + 2.85, 0), 5.0, 24, fine > 0.8 ? 144 : 96, fine > 0.8 ? 36 : 26, TURQUOISE);
  gold.pole(Array.from({ length: 48 }, (_, k) => vec(Math.sin(k / 48 * TAU) * 5.06, H + 2.92, Math.cos(k / 48 * TAU) * 5.06)), 0.07, 6, GOLD, { closed: true });

  // -- inside: carpet, the blue vault, a ring of lamps
  rug.add(new THREE.ShapeGeometry(shape(Array.from({ length: 8 }, (_, k) => { const a = (k + 0.5) / 8 * TAU, r = CORNER - WALL; return [Math.sin(a) * r, Math.cos(a) * r]; }).reverse())),
    new THREE.Matrix4().makeRotationX(-Math.PI / 2).setPosition(0, 0.055, 0), WHITE, [0.98, 1.9]);
  stone.lathe([[4.75, H + 0.02], [CORNER, H - 0.12]].reverse(), 8, PALE, { inside: true, from: Math.PI / 8 });
  stone.lathe([[4.75, H - 0.02], [4.75, H + 2.6]], round, PALE, { inside: true });
  tile.lathe([[4.72, H + 0.1], [4.72, H + 0.8]], round, WHITE, { tile: 0.92, inside: true });
  glaze.lathe(Array.from({ length: 13 }, (_, k) => { const a = k / 12 * Math.PI / 2; return [Math.max(0.01, Math.cos(a) * 4.76), H + 2.6 + Math.sin(a) * 4.3]; }), round, COBALT, { inside: true, tile: 1.6 });
  const ring = (r, y, n) => Array.from({ length: n }, (_, k) => vec(Math.sin(k / n * TAU) * r, y, Math.cos(k / n * TAU) * r));
  for (const [r, y, n] of [[1.75, 3.75, 32], [0.95, 4.35, 24]]) {
    gold.pole(ring(r, y, n), 0.045, 6, GOLD, { closed: true });
    ring(r, y - 0.02, n / 2 > 12 ? 12 : 8).forEach(p => {
      const start = glow.count;
      turned(glow, p, [[0.03, -0.2], [0.075, -0.12], [0.085, 0], [0.05, 0.08], [0.06, 0.12]], 8, WHITE);
      for (let i = start; i < glow.count; i++) glow.uv.splice(i * 2, 2, 0.985, 0.985);
    });
    for (const p of ring(r, y, 6)) gold.pole([p, vec(0, 6.4, 0)], 0.012, 4, GOLD);
  }
  gold.pole([vec(0, 6.4, 0), vec(0, H + 6.6, 0)], 0.02, 5, GOLD);
  for (const p of ring(2.2, 3.6, 4)) shine(p.x, p.y, p.z, 1.7);
  yard.haloAt(vec(0, 3.8, 0));

  // -- two minarets
  for (const s of [-1, 1]) {
    const m = vec(s * 5.7, 0, 7.5), n = fine > 0.8 ? 24 : 14;
    turned(stone, m, [[1.12, 0], [1.12, 0.3], [1.0, 0.36], [1.0, 2.7], [1.1, 2.78], [1.1, 2.95], [0.8, 3.2]], 8, PLASTER, { from: Math.PI / 8 });
    turned(tile, m, [[1.02, 0.7], [1.02, 2.3]], 8, WHITE, { from: Math.PI / 8, tile: 0.8 });
    const balcony = (y, r) => [[r, y - 0.75], [r + 0.12, y - 0.55], [r + 0.16, y - 0.5], [r + 0.3, y - 0.28], [r + 0.34, y - 0.24], [r + 0.52, y], [r + 0.52, y + 0.1], [r - 0.05, y + 0.12]];
    turned(stone, m, [[0.8, 3.1], ...balcony(8.7, 0.73), [0.68, 8.9], ...balcony(13.1, 0.62), [0.5, 13.3]], n, PLASTER);
    for (const [y, r] of [[8.8, 1.2], [13.2, 1.09]]) {
      const posts = 12;
      for (let k = 0; k < posts; k++) { const a = k / posts * TAU, q = m.clone().add(vec(Math.sin(a) * r, y, Math.cos(a) * r)); stone.pole([q, q.clone().add(vec(0, 0.62, 0))], 0.035, 5, PALE); }
      stone.pole(Array.from({ length: n }, (_, k) => m.clone().add(vec(Math.sin(k / n * TAU) * r, y + 0.64, Math.cos(k / n * TAU) * r))), 0.05, 5, PALE, { closed: true });
      const lamp = m.clone().setY(y - 0.95);
      shine(lamp.x + s * 1.2, lamp.y, lamp.z, 1);
    }
    for (const phase of [0, Math.PI]) for (const [y0, y1, r0, r1] of [[3.4, 7.8, 0.8, 0.75], [9.1, 12.2, 0.69, 0.64]]) { // glazed bands that climb it
      const path = Array.from({ length: 40 }, (_, k) => { const v = k / 39, a = phase + v * 7, r = mix(r0, r1, v); return m.clone().add(vec(Math.sin(a) * r, mix(y0, y1, v), Math.cos(a) * r)); });
      glaze.pole(path, 0.075, 5, TURQUOISE);
    }
    for (let k = 0; k < 6; k++) { const a = k / 6 * TAU, q = m.clone().add(vec(Math.sin(a) * 0.47, 13.2, Math.cos(a) * 0.47)); stone.pole([q, q.clone().add(vec(0, 1.75, 0))], 0.065, 6, PALE); }
    const start = glow.count;
    turned(glow, m.clone().setY(14.1), [[0.05, -0.6], [0.2, -0.35], [0.24, 0], [0.18, 0.35], [0.05, 0.55]], 10, WHITE);
    for (let i = start; i < glow.count; i++) glow.uv.splice(i * 2, 2, 0.985, 0.985);
    yard.haloAt(m.clone().setY(14.1));
    turned(stone, m, [[0.5, 14.9], [0.72, 15.02], [0.72, 15.16], [0.6, 15.22]], n, PALE);
    dome(yard, m.clone().setY(15.2), 0.66, 12, n * 2, 16, TURQUOISE);
    solid(m.x, m.z, 1.12, 14);
  }

  // -- the forecourt: a basin for washing, lanterns, a string of lights between the minarets
  const b = vec(0, 0, 11.4), B = TAU / 16;
  turned(stone, b, [[1.2, 0], [1.2, 0.12], [1.02, 0.16], [1.02, 0.5], [1.14, 0.56], [1.14, 0.64], [0.94, 0.64], [0.9, 0.44]], 8, PALE, { from: B });
  turned(tile, b, [[1.035, 0.17], [1.035, 0.49]], 8, WHITE, { from: B, tile: 0.42 });
  turned(glaze, b, [[0.96, 0.5], [0.01, 0.501]], 8, [0.03, 0.16, 0.18], { from: B, tile: 9 });
  turned(stone, b, [[0.16, 0.45], [0.1, 0.6], [0.09, 0.95], [0.34, 1.08], [0.36, 1.14], [0.28, 1.14], [0.02, 1.08]], 14, PALE);
  finial(gold, b.clone().setY(1.12), 0.2);
  solid(b.x, b.z, 1.16, 1.3);
  const post = (x, z) => {
    const f = vec(x, 0, z);
    timber.pole([f, f.clone().setY(2.1), vec(x * 0.985, 2.6, z * 0.985), vec(x * 0.95, 2.72, z * 0.95)], [0.07, 0.055, 0.045, 0.035], 6, WOOD);
    yard.lantern(vec(x * 0.95, 2.72, z * 0.95), 0.2, 0.14);
    solid(x, z, 0.14, 2);
  };
  for (const [x, z] of [[3.6, 12.6], [-3.6, 12.6], [11.6, 7.6], [-11.6, 7.6], [13.4, -3], [-13.4, -3], [8.6, -11], [-8.6, -11], [0, -13.6]]) post(x, z);
  const p0 = vec(-5.7, 8.7, 8.7), p1 = vec(5.7, 8.7, 8.7), cord = q => p0.clone().lerp(p1, q).add(vec(0, -1.1 * 4 * q * (1 - q), 0.25));
  timber.pole(Array.from({ length: 15 }, (_, i) => cord(i / 14)), 0.014, 4, [1.6, 1.36, 0.98]);
  for (let i = 1; i < 10; i++) yard.lantern(cord(i / 10), i % 2 ? 0.1 : 0.14, 0.12, false);
  for (let k = 0; k < 10; k++) { const a = (k + 0.5) / 10 * TAU; shine(Math.sin(a) * 7.4, H + 3.4, Math.cos(a) * 7.4, 0.8); } // lamps along the roof, turned up to the dome
  yard.place(none);
  return { tub: (x, z) => vec(x, 0, z).applyMatrix4(home) };
}
