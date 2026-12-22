// Beside the mosque: a fountain to wash at before prayer, the Breezeway that dries wet feet as one walks to the steps,
// and a washroom with a seat that opens, rinses and dries by itself.
import * as THREE from 'three';
import { Kit, vec } from './kit.js';
import { arch, dome, slab, turned, voussoirs } from './mosque.js';
import { TREES, WASH, alongWalk, inCourt } from './decks.js';
import { addBox } from './hollows.js';
import { addSolid, clamp, mix, smooth } from './world.js';
import { signpost, write } from './signs.js';
import { NOISE_GLSL, dusk, time } from './shading.js';

const TAU = Math.PI * 2, C8 = Math.cos(Math.PI / 8), none = new THREE.Matrix4();
const HONEY = [1.3, 1.15, 0.95], WALNUT = [0.42, 0.33, 0.28], PLASTER = [0.8, 0.7, 0.56], PALE = [0.88, 0.79, 0.65], MILK = [1.02, 0.99, 0.92], GOLD = [1, 0.72, 0.3], WHITE = [1, 1, 1];
const TURQUOISE = [0.07, 0.72, 0.7], DEEP = [0.03, 0.3, 0.42], BARK = [0.34, 0.2, 0.13], WATER = [0.03, 0.42, 0.46];
const shift = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z), turn = a => new THREE.Matrix4().makeRotationY(a);
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const taps = Array.from({ length: 8 }, (_, k) => k / 8 * TAU);

export function addWashing(scene, yard, court, mats, pool, quality) {
  const { stone, tile, glaze, carved, cedar, gold, screen, timber, glow, cloth } = yard, fine = quality.town, floor = TREES.mosque.y;
  let base = none;
  const place = (m = none) => yard.place(base.clone().multiply(m)), world = (x, y, z, m = none) => vec(x, y, z).applyMatrix4(m).applyMatrix4(base);
  const solid = (x, z, r, high, m) => { const p = world(x, 0, z, m); addSolid(p.x, p.z, r, floor - 0.6, floor + high); };
  const panel = (kit, points, holes, depth, colour, size = 1, at = [0, 0, 0]) => kit.add(slab(points, holes, depth), shift(...at), colour, size);
  const trim = (points, r, z, kit = gold, colour = GOLD, closed = false) => kit.pole(points.map(([a, b]) => vec(a, b, z)), r, 6, colour, { closed });
  const gem = (at, size, colour) => { const from = glow.count; turned(glow, at, [[0.01, -1], [0.7, -0.7], [1, 0], [0.7, 0.7], [0.01, 1]].map(([r, y]) => [r * size, y * size]), 10, colour); for (let i = from; i < glow.count; i++) glow.uv.splice(i * 2, 2, 0.985, 0.985); };
  const sign = (text, x, y, z, high, back = 0.05) => { const w = write(text, vec(x, y, z), vec(1, 0, 0), high, { fancy: true, within: timber, lift: 0.004 }); cedar.beam(vec(x - w / 2 - 0.16, y, z - back / 2), vec(x + w / 2 + 0.16, y, z - back / 2), back, high * 1.55, WALNUT); for (const s of [-1, 1]) gold.beam(vec(x - w / 2 - 0.13, y + s * high * 0.7, z), vec(x + w / 2 + 0.13, y + s * high * 0.7, z), 0.012, 0.016, GOLD); };

  // -- the washing place: eight pointed arches under a glazed dome, and in the middle a fountain with a tap on every side
  const pavilion = court.clone().multiply(shift(WASH.x, WASH.sill, WASH.z)).multiply(turn(WASH.turn));
  base = pavilion;
  place();
  {
    const A = WASH.r, R = A / C8, side = 2 * A * Math.tan(Math.PI / 8), w = side - 0.42, spring = 1.85, high = 3.85, E = { from: Math.PI / 8 };
    stone.lathe([[R + 0.3, -0.16], [R + 0.3, -0.02], [R + 0.27, 0], [0.01, 0.001]], 8, PALE, E);
    tile.lathe([[R - 0.18, 0.006], [R - 0.62, 0.007]], 8, WHITE, { ...E, tile: 0.44 });
    glaze.lathe([[2.42, 0.006], [1.4, 0.007]], 8, DEEP, { ...E, tile: 0.5 });
    for (let k = 0; k < 8; k++) {
      const m = turn(k / 8 * TAU), a = (k + 0.5) / 8 * TAU, p = vec(Math.sin(a) * R, 0, Math.cos(a) * R);
      place();
      turned(cedar, p, [[0.24, 0], [0.24, 0.12], [0.17, 0.2], [0.125, 0.3], [0.115, spring - 0.32], [0.15, spring - 0.26], [0.13, spring - 0.2], [0.23, spring - 0.04], [0.25, spring], [0.25, spring + 0.06]], 12, HONEY);
      turned(gold, p.clone().setY(spring - 0.28), [[0.12, -0.05], [0.16, 0], [0.14, 0.05]], 12, GOLD);
      turned(glaze, p.clone().setY(0.34), [[0.128, 0], [0.125, 0.42]], 12, TURQUOISE);
      solid(p.x, p.z, 0.24, 3.4);
      const face = m.clone().multiply(shift(0, 0, A - 0.12));
      place(face);
      panel(carved, [[-side / 2, spring + 0.05], ...arch(w, spring + 0.05, spring + 0.05).slice(1, -1), [side / 2, spring + 0.05], [side / 2, high], [-side / 2, high]], [], 0.2, WHITE);
      for (const back of [0, 1]) {
        place(back ? face.clone().multiply(shift(0, 0, 0.2)).multiply(turn(Math.PI)) : face);
        voussoirs(cedar, 0, w, spring + 0.05, 0.2, [HONEY, WALNUT], 0.206, 8);
        trim(arch(w - 0.01, spring + 0.05, spring + 0.05).slice(1, -1), 0.016, 0.21);
      }
      place(m);
      cedar.beam(vec(-side / 2 - 0.1, high + 0.05, A), vec(side / 2 + 0.1, high + 0.05, A), 0.44, 0.13, HONEY);
      for (let i = 0; i < 7; i++) cedar.beam(vec((i - 3) * side / 6.6, high + 0.13, A - 0.3), vec((i - 3) * side / 6.6 * 1.13, high + 0.03, A + 0.62), 0.06, 0.09, WALNUT, 0.8);
      if (k === 0) sign('The Breezeway', 0, 3.52, A + 0.14, 0.17);
      if (k === 1 || k === 7 || k === 2) sign('Wudu Fountain', 0, 3.52, A + 0.14, 0.17);
      if (k >= 3 && k <= 5) { // towards the railing: a lattice, with flowers along it and towels over it
        place(face);
        const n = 5, x0 = -side / 2 + 0.2, x1 = side / 2 - 0.2;
        panel(cedar, rect(x0, 0.06, x1, 0.84), Array.from({ length: n }, (_, i) => arch((x1 - x0) / n - 0.1, 0.18, 0.5, 5).map(([x, y]) => [x + mix(x0, x1, (i + 0.5) / n), y])), 0.08, HONEY, 1, [0, 0, 0.06]);
        cedar.beam(vec(x0, 0.88, 0.1), vec(x1, 0.88, 0.1), 0.2, 0.08, HONEY);
        for (let i = -4; i <= 4; i++) solid(i * 0.25, A - 0.02, 0.2, 1.2, m);
        for (const i of [-0.62, 0.02, 0.64]) {
          const c = [[0.86, 0.82, 0.72], [0.12, 0.42, 0.42], [0.86, 0.82, 0.72]][(k + Math.round(i * 2 + 3)) % 3];
          cloth.sheet((u, v) => { const q = v * 1.05 - 0.38; return vec(i + (u - 0.5) * 0.36, q < 0 ? 0.55 - q * 0.02 + (0.38 + q) * 0.95 : 0.93 - Math.max(0, q - 0.03) * 0.98, q < 0 ? 0.215 : -0.012 - 0.012 * Math.sin(u * 9 + k)); }, 8, 12, c, { trim: (u, v) => (v > 0.88 && v < 0.94 ? [0.6, 0.36, 0.12] : null) });
        }
        const box = vec(0, 0.1, 0.42);
        cedar.beam(box.clone().setX(-0.9), box.clone().setX(0.9), 0.26, 0.24, WALNUT);
        for (let x = -0.8; x < 0.85; x += 0.27) { yard.bush(vec(x, 0.3, 0.43), 0.26, 6, 0); yard.flowers(vec(x, 0.32, 0.43), 0.2, 9, [[1.45, 1.38, 1.22], [0.72, 0.42, 1.35], [1.45, 0.72, 0.72]][k % 3]); }
      }
    }
    place();
    // roof: wide eaves of shingle, a drum, a turquoise dome; within, a vault of joined stars
    glaze.lathe([[R + 0.95, high - 0.02], [R + 0.95, high + 0.06], [2.62, high + 0.86]], 8, BARK, { ...E, tile: 0.9 });
    timber.lathe([[2.5, high + 0.3], [R + 0.93, high - 0.03]], 8, [0.6, 0.45, 0.34], { ...E, inside: true });
    turned(stone, vec(0, high + 0.7, 0), [[2.5, 0], [2.5, 0.36], [2.62, 0.42], [2.62, 0.5], [2.3, 0.52]], 48, PLASTER);
    tile.lathe([[2.515, high + 0.82], [2.515, high + 1.04]], 48, WHITE, { tile: 0.44 });
    dome(yard, vec(0, high + 1.18, 0), 2.34, 16, fine < 1 ? 64 : 96, fine < 1 ? 20 : 28, TURQUOISE);
    carved.lathe([[R - 0.1, high - 0.05], [2.5, high + 0.2]], 8, WHITE, { ...E, inside: true });
    tile.lathe(Array.from({ length: 10 }, (_, k) => { const a = k / 9 * Math.PI / 2; return [Math.max(0.01, Math.cos(a) * 2.5), high + 0.2 + Math.sin(a) * 1.5]; }), 40, WHITE, { inside: true, tile: 0.9 });
    gold.pole(Array.from({ length: 40 }, (_, k) => vec(Math.sin(k / 40 * TAU) * 2.48, high + 0.2, Math.cos(k / 40 * TAU) * 2.48)), 0.03, 6, GOLD, { closed: true });
    // the fountain
    const F = { from: Math.PI / 8 };
    stone.lathe([[1.56, 0], [1.56, 0.1], [1.46, 0.12], [1.44, 0.36], [1.52, 0.41], [1.52, 0.47], [1.3, 0.47], [1.26, 0.43], [1.24, 0.24]], 8, MILK, F);
    glaze.lathe([[1.462, 0.13], [1.448, 0.35]], 8, TURQUOISE, { ...F, tile: 0.24 });
    stone.lathe([[0.7, 0.2], [0.68, 0.34]], 8, MILK, F);
    glaze.lathe([[0.66, 0.3], [0.62, 1.02]], 8, TURQUOISE, { ...F, tile: 0.36 });
    stone.lathe([[0.66, 1.0], [0.74, 1.06], [0.74, 1.14], [0.6, 1.16], [0.34, 1.18], [0.24, 1.32], [0.22, 1.44], [0.5, 1.6], [0.76, 1.7], [0.8, 1.75], [0.72, 1.76], [0.6, 1.68]], 8, MILK, F);
    gold.lathe([[0.1, 1.64], [0.06, 1.8], [0.13, 1.9], [0.17, 2.0], [0.1, 2.03], [0.02, 2.02]], 14, GOLD);
    for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; gold.beam(vec(Math.sin(a) * 0.1, 1.98, Math.cos(a) * 0.1), vec(Math.sin(a) * 0.26, 2.12, Math.cos(a) * 0.26), 0.07, 0.012, GOLD, 0.2); }
    solid(0, 0, 1.5, 1.9);
    for (const [k, a] of taps.entries()) {
      place(turn(a));
      gold.pole([[0.6, 0.86], [0.72, 0.9], [0.82, 0.92], [0.9, 0.89], [0.93, 0.81]].map(([z, y]) => vec(0, y, z)), [0.034, 0.028, 0.026, 0.026, 0.03], 8, GOLD);
      turned(gold, vec(0, 0.92, 0.78), [[0.022, 0], [0.03, 0.03], [0.016, 0.06], [0.034, 0.075], [0.01, 0.09]], 8, GOLD);
      gold.beam(vec(-0.055, 1.0, 0.78), vec(0.055, 1.0, 0.78), 0.02, 0.014, GOLD);
      if (k % 4) { // a stool before each tap, but for the two where one comes and goes
        turned(cedar, vec(0, 0, 2.06), [[0.17, 0], [0.18, 0.04], [0.12, 0.1], [0.1, 0.2], [0.15, 0.33], [0.23, 0.37], [0.24, 0.41], [0.22, 0.43], [0.01, 0.42]], 16, HONEY);
        turned(gold, vec(0, 0.2, 2.06), [[0.1, -0.02], [0.115, 0], [0.1, 0.02]], 14, GOLD);
        solid(0, 2.06, 0.25, 0.7, turn(a));
        for (const s of [-1, 1]) for (const [z, up] of [[2.42, 0.045]]) { // wooden clogs, waiting
          cedar.beam(vec(s * 0.07 - 0.3, up, z - 0.12), vec(s * 0.07 - 0.3, up, z + 0.12), 0.085, 0.022, WALNUT);
          for (const d of [-0.07, 0.06]) cedar.beam(vec(s * 0.07 - 0.34, up - 0.025, z + d), vec(s * 0.07 - 0.26, up - 0.025, z + d), 0.03, 0.04, WALNUT);
          cloth.sheet((u, v) => vec(s * 0.07 - 0.3 + (u - 0.5) * 0.09, up + 0.012 + 0.04 * Math.sin(u * Math.PI), z + 0.01 + v * 0.045), 6, 1, [0.12, 0.4, 0.4]);
        }
      }
    }
    place();
    yard.lantern(vec(0, high + 1.6, 0), 0.24, 1.35, false);
    pool(world(0, 3.0, 0), 1.1);
    for (const a of taps.filter((_, k) => k % 2)) { const p = vec(Math.sin(a) * 2.75, high - 0.1, Math.cos(a) * 2.75); yard.lantern(p, 0.12, 0.12, false); }
  }

  // -- the Breezeway: a grating over a glowing channel, brass lilies that lean in and blow, and three hoops overhead
  const walk = court.clone().multiply(shift(WASH.walk.x, 0, WASH.walk.z)).multiply(turn(WASH.turn)), { long: L, half: H } = WASH.walk;
  base = walk;
  place();
  const lilies = [];
  {
    for (const s of [-1, 1]) {
      stone.beam(vec(s * (H + 0.1), 0.02, -L), vec(s * (H + 0.1), 0.02, L), 0.2, 0.14, PALE);
      gold.beam(vec(s * (H + 0.02), 0.075, -L), vec(s * (H + 0.02), 0.075, L), 0.03, 0.03, GOLD);
      glaze.beam(vec(s * (H + 0.13), 0.092, -L + 0.05), vec(s * (H + 0.13), 0.092, L - 0.05), 0.09, 0.008, TURQUOISE);
      cedar.beam(vec(s * H * 0.34, 0.034, -L), vec(s * H * 0.34, 0.034, L), 0.035, 0.026, WALNUT);
    }
    const bars = fine < 1 ? 62 : 84;
    for (let k = 0; k <= bars; k++) { // each bar has a wave in it
      const z = mix(-L + 0.03, L - 0.03, k / bars), wave = q => z + 0.03 * Math.sin(q * 9);
      for (let i = 0; i < 6; i++) { const a = mix(-H, H, i / 6), b = mix(-H, H, (i + 1) / 6), w = 0.014; gold.quad(vec(a, 0.05, wave(a) + w), vec(b, 0.05, wave(b) + w), vec(b, 0.05, wave(b) - w), vec(a, 0.05, wave(a) - w), [0, 0, 1, 1], GOLD); }
    }
    for (let k = 0; k < 9; k++) for (const s of [-1, 1]) {
      const z = mix(-L + 0.35, L - 0.35, k / 8) + s * 0.09, x = s * (H + 0.12);
      gold.pole([[0.02, 0.06], [0.07, 0.2], [0.05, 0.33], [-0.03, 0.4], [-0.1, 0.39]].map(([o, y]) => vec(x + s * o, y, z)), [0.022, 0.017, 0.015, 0.016, 0.02], 7, GOLD);
      for (const q of [-1, 1]) cedar.beam(vec(x + s * 0.05, 0.1, z), vec(x + s * 0.1, 0.24, z + q * 0.13), 0.045, 0.008, [0.25, 0.5, 0.22], 0.15);
      lilies.push({ x: x - s * 0.1, y: 0.39, z, s });
    }
    for (const z of [-L + 0.75, 0, L - 0.75]) {
      const line = arch(2.36, 0.05, 1.62);
      place(shift(0, 0, z));
      panel(cedar, [...arch(2.5, 0, 1.62), ...arch(2.24, 0, 1.62).reverse()], [], 0.12, HONEY, 1, [0, 0, -0.06]);
      for (const o of [-0.066, 0.066]) trim(line, 0.012, o);
      const top = vec(0, 1.62 + 2.3 * 0.755, 0);
      yard.lantern(top, 0.13, 0.1, false);
      for (const s of [-1, 1]) solid(s * 1.19, z, 0.14, 2.6);
      place();
    }
    place(shift(0, 0, L - 0.75).multiply(shift(0, 0, 0.09)));
    sign('The Breezeway', 0, 2.02, 0.03, 0.15);
    for (const s of [-1, 1]) gold.pole([vec(s * 0.5, 2.1, 0), vec(s * 0.5, 2.9, 0)], 0.008, 5, GOLD);
    place();
    pool(world(0, 1.9, -1.4), 0.55); pool(world(0, 1.9, 1.4), 0.55);
  }

  // -- the washroom
  const R = WASH.room, room = court.clone().multiply(shift(R.x, WASH.sill, R.z));
  base = room;
  const seat = room.clone().multiply(shift(R.hx - 0.17, 0, -1.2)).multiply(turn(-Math.PI / 2)); // its back to the outer wall: whoever sits looks across the way of prayer, never along it
  {
    const { hx, hz, high, door, wide } = R, T = 0.16, blockAt = (x, z, a, b, y0, y1) => { const p = world(x, 0, z); addBox(p.x, p.z, a, b, -Math.atan2(court.elements[8], court.elements[0]), floor + y0, floor + y1); };
    place();
    stone.beam(vec(0, -0.07, -hz - 0.12), vec(0, -0.07, hz + 0.12), hx * 2 + 0.24, 0.14, PALE);
    glaze.add(new THREE.PlaneGeometry(hx * 2 - 0.7, hz * 2 - 0.4), new THREE.Matrix4().makeRotationX(-Math.PI / 2).setPosition(0.1, 0.009, 0), DEEP, [0.25, 0.2]);
    for (const x of [-hx + 0.32, hx - 0.2]) tile.beam(vec(x, 0.004, -hz + 0.12), vec(x, 0.004, hz - 0.12), 0.24, 0.012, WHITE);
    const walls = [[-Math.PI / 2, hz, hx, [-1.6], [door, wide]], [Math.PI / 2, hz, hx, [-1.35, 1.2]], [0, hx, hz, [0]], [Math.PI, hx, hz, [0]]];
    for (const [a, half, out, windows, way] of walls) {
      const face = turn(a).multiply(shift(0, 0, out)), opening = way ? arch(way[1], 0, 1.7).map(([x, y]) => [x + way[0], y]) : [], holes = windows.map(x => arch(0.74, 1.72, 2.06, 6).map(([u, v]) => [u + x, v]));
      place(face);
      panel(stone, [[-half, 0], ...opening, [half, 0], [half, high], [-half, high]], holes, T, PLASTER, 1, [0, 0, -T]);
      for (const x of windows) {
        screen.add(new THREE.ShapeGeometry(new THREE.Shape(arch(0.74, 1.72, 2.06, 6).map(q => new THREE.Vector2(...q)))), shift(x, 0, -T / 2), WHITE, 0.4);
        for (const o of [0.012, -T - 0.012]) trim(arch(0.8, 1.7, 2.06, 6).map(([u, v]) => [u + x, v]), 0.035, o, cedar, WALNUT, true);
        voussoirs(cedar, x, 0.86, 2.06, 0.2, [HONEY, WALNUT], 0.01, 6);
      }
      const spans = way ? [[-half, way[0] - way[1] / 2 - 0.05], [way[0] + way[1] / 2 + 0.05, half]] : [[-half, half]];
      for (const [x0, x1] of spans) {
        panel(tile, rect(x0, 0.1, x1, 0.92), [], 0.03, WHITE, 0.82);
        for (const y of [0.08, 0.96]) cedar.beam(vec(x0, y, 0.03), vec(x1, y, 0.03), 0.1, 0.09, HONEY);
      }
      cedar.beam(vec(-half, high - 0.08, 0.03), vec(half, high - 0.08, 0.03), 0.12, 0.16, HONEY);
      for (const s of [-1, 1]) cedar.beam(vec(s * half, 0, 0), vec(s * half, high, 0), 0.2, 0.2, WALNUT);
      if (way) {
        voussoirs(cedar, way[0], way[1] + 0.06, 1.7, 0.3, [HONEY, WALNUT], 0.036, 8);
        for (const o of [0.02, -T - 0.01]) trim(arch(way[1] + 0.02, 0, 1.7).map(([u, v]) => [u + way[0], v]), 0.04, o, cedar, WALNUT);
        sign('Comfort Room', way[0], high + 0.09, 0.54, 0.17);
        const leaf = arch(way[1], 0.04, 1.7).filter(([x]) => x <= 0.001); // two leaves, folded back against the wall
        for (const s of [-1, 1]) {
          const points = leaf.map(([x, y]) => [s * (way[1] + 0.02 + x) + way[0], y]).concat([[s * (way[1] + 0.02) + way[0], 0.04]]);
          panel(carved, s < 0 ? points.reverse() : points, [], 0.05, WHITE, 0.6, [0, 0, 0.09]);
          trim(points, 0.022, 0.14, cedar, HONEY, true);
          turned(gold, vec(way[0] + s * (way[1] - 0.12), 1.05, 0.155), [[0.004, -0.045], [0.035, -0.03], [0.045, 0], [0.035, 0.03], [0.004, 0.045]], 10, GOLD);
        }
      }
      // within: fish-scale tiles to the shoulder, a band of joined stars above
      place(turn(a).multiply(shift(0, 0, out - T)).multiply(turn(Math.PI)));
      const inside = way ? [[-half + 0.1, -way[0] - way[1] / 2 - 0.06], [-way[0] + way[1] / 2 + 0.06, half - 0.1]] : [[-half + 0.1, half - 0.1]];
      for (const [x0, x1] of inside) {
        panel(glaze, rect(x0, 0.02, x1, 1.36), [], 0.02, TURQUOISE, 0.62);
        cedar.beam(vec(x0, 0.06, 0.03), vec(x1, 0.06, 0.03), 0.06, 0.12, WALNUT);
        cedar.beam(vec(x0, 1.4, 0.03), vec(x1, 1.4, 0.03), 0.07, 0.07, HONEY);
        gold.beam(vec(x0, 1.45, 0.04), vec(x1, 1.45, 0.04), 0.03, 0.014, GOLD);
      }
      panel(tile, rect(-half + 0.1, high - 0.36, half - 0.1, high - 0.08), [], 0.02, WHITE, 0.56);
    }
    // roof: four slopes of shingle, a little dome with coloured glass under it, boards within
    place();
    const y0 = high - 0.03, y1 = high + 1.05, ex = hx + 0.42, ez = hz + 0.42, rz = 0.95, rx = 0.42, corners = [[-1, 1], [1, 1], [1, -1], [-1, -1]];
    for (let k = 0; k < 4; k++) {
      const [a, b] = [corners[k], corners[(k + 1) % 4]], out = ([x, z], y, q) => (q ? vec(x * rx, y, z * rz) : vec(x * ex, y, z * ez)), wide = k % 2 ? ez * 2 : ex * 2;
      glaze.quad(out(a, y0), out(b, y0), out(b, y1, 1), out(a, y1, 1), [0, 0, wide / 0.9, 2.4], BARK);
      cedar.beam(out(a, y0 - 0.02), out(b, y0 - 0.02), 0.1, 0.13, HONEY);
      cedar.beam(out(a, y0 + 0.02), out(a, y1 + 0.02, 1), 0.12, 0.08, WALNUT);
    }
    timber.beam(vec(0, y0, -ez + 0.03), vec(0, y0, ez - 0.03), ex * 2 - 0.06, 0.08, [0.8, 0.6, 0.45]);
    for (let z = -hz + 0.35; z < hz; z += 0.48) cedar.beam(vec(-hx, high - 0.1, z), vec(hx, high - 0.1, z), 0.09, 0.12, HONEY);
    turned(stone, vec(0, y1 - 0.12, 0), [[0.7, 0], [0.7, 0.24], [0.78, 0.28], [0.78, 0.34], [0.6, 0.35]], 24, PLASTER);
    dome(yard, vec(0, y1 + 0.22, 0), 0.66, 12, 36, 14, TURQUOISE);
    // walls hold whoever walks here, and the eye that follows
    blockAt(hx - T / 2, 0, T / 2 + 0.02, hz, -0.5, high + 1);
    for (const s of [-1, 1]) blockAt(0, s * (hz - T / 2), hx, T / 2 + 0.02, -0.5, high + 1);
    { const a = door - wide / 2, b = door + wide / 2; blockAt(-hx + T / 2, (a - hz) / 2, T / 2 + 0.02, (a + hz) / 2, -0.5, high + 1); blockAt(-hx + T / 2, (b + hz) / 2, T / 2 + 0.02, (hz - b) / 2, -0.5, high + 1); blockAt(-hx + T / 2, door, T / 2 + 0.02, wide / 2, 2.3, high + 1); }
    blockAt(0, 0, hx, hz, high - 0.1, high + 1.3);

    // a carved screen between the door and the seat
    const px0 = -hx + T, px1 = -0.35, pz = 0.02;
    place(shift(0, 0, pz));
    panel(carved, [[px0, 0], [px1, 0], [px1, 1.7], [px0, 2.05]], [], 0.05, WHITE, 0.8, [0, 0, -0.025]);
    cedar.beam(vec(px1, 0, 0), vec(px1, 1.78, 0), 0.1, 0.1, HONEY);
    turned(gold, vec(px1, 1.78, 0), [[0.05, 0], [0.065, 0.05], [0.02, 0.1], [0.04, 0.14], [0.005, 0.18]], 10, GOLD);
    cedar.beam(vec(px0, 2.07, 0), vec(px1, 1.72, 0), 0.1, 0.07, HONEY);
    blockAt((px0 + px1) / 2, pz, (px1 - px0) / 2, 0.07, -0.5, 1.95);

    // the seat: pale stone, a ring of warm wood, and a back with three lit stones for water, warmth and scent
    const oval = m => m.clone().multiply(new THREE.Matrix4().makeScale(1, 1, 1.24));
    base = seat;
    place();
    cedar.beam(vec(0, 0, 0.08), vec(0, 1.0, 0.08), 0.16, 0.62, WALNUT);
    place(shift(0, 0, 0.165));
    panel(carved, [[-0.27, 0.5], [0.27, 0.5], ...arch(0.54, 0.98, 0.98, 6).slice(1, -1).reverse()], [], 0.02, WHITE, 0.54);
    trim([[-0.28, 0.48], ...arch(0.56, 0.98, 0.98, 6), [0.28, 0.48]], 0.013, 0.02);
    for (const [x, c] of [[-0.14, [0.25, 0.9, 1.4]], [0, [1.5, 0.75, 0.25]], [0.14, [0.5, 1.3, 0.5]]]) { gem(vec(x, 0.8, 0.045), 0.034, c); gold.pole(Array.from({ length: 14 }, (_, k) => vec(x + Math.cos(k / 14 * TAU) * 0.044, 0.8 + Math.sin(k / 14 * TAU) * 0.044, 0.024)), 0.007, 5, GOLD, { closed: true }); }
    place(oval(shift(0, 0, 0.42)));
    stone.lathe([[0.2, 0], [0.215, 0.03], [0.19, 0.08], [0.15, 0.17], [0.155, 0.24], [0.2, 0.33], [0.225, 0.39], [0.225, 0.425], [0.155, 0.425], [0.135, 0.36], [0.08, 0.27], [0.01, 0.255]], 28, MILK);
    glaze.lathe([[0.118, 0.322], [0.01, 0.323]], 24, WATER, { tile: 9 });
    cedar.lathe([[0.15, 0.425], [0.152, 0.45], [0.17, 0.46], [0.21, 0.458], [0.232, 0.444], [0.232, 0.425]], 28, HONEY);
    gold.lathe([[0.226, 0.4], [0.234, 0.408], [0.226, 0.416]], 28, GOLD);
    place();
    gold.pole([[0.17, 0.5], [0.2, 0.5], [0.23, 0.47], [0.235, 0.42], [0.25, 0.385], [0.28, 0.372]].map(([z, y]) => vec(0, y, z)), [0.014, 0.013, 0.012, 0.011, 0.011, 0.013], 8, GOLD); // the swan's neck that rinses
    for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; gold.beam(vec(0, 0.372, 0.28), vec(Math.cos(a) * 0.028, 0.372 + Math.sin(a) * 0.028, 0.302), 0.016, 0.004, GOLD, 0.3); }
    gold.pole([vec(0.31, 0.72, 0.1), vec(0.38, 0.72, 0.1), vec(0.38, 0.72, 0.18)], 0.011, 6, GOLD); // a hand spray on a hook, with its hose
    gold.pole([vec(0.38, 0.6, 0.18), vec(0.38, 0.72, 0.18), vec(0.38, 0.79, 0.2), vec(0.38, 0.81, 0.25)], [0.012, 0.014, 0.018, 0.03], 8, GOLD);
    gold.pole(Array.from({ length: 15 }, (_, i) => { const t = i / 14; return vec(0.38 - 0.06 * t, 0.6 - 0.4 * Math.sin(t * Math.PI * 0.86) + 0.02 * t, 0.18 - 0.09 * t); }), 0.007, 6, [0.9, 0.75, 0.5]);
    for (const [y, z] of [[0.66, 0.14]]) { cedar.pole([vec(-0.36, y, z - 0.05), vec(-0.36, y, z + 0.17)], 0.013, 6, WALNUT); stone.pole([vec(-0.36, y, z), vec(-0.36, y, z + 0.12)], 0.056, 16, MILK); cloth.sheet((u, v) => vec(-0.305 - 0.004 * v, y - v * 0.16, z + u * 0.12), 1, 2, [0.92, 0.9, 0.84]); }
    { const p = world(0, 0, 0.36), q = world(0, 0, 0.56); for (const o of [p, q]) addSolid(o.x, o.z, 0.27, floor - 0.5, floor + 0.9); }

    // the basin, under a mirror of polished brass
    base = room.clone().multiply(shift(hx - T, 0, 1.25)).multiply(turn(-Math.PI / 2));
    place();
    cedar.beam(vec(-0.55, 0.4, 0.27), vec(0.55, 0.4, 0.27), 0.46, 0.72, HONEY);
    for (const x of [-0.275, 0.275]) { panel(carved, rect(x - 0.23, 0.12, x + 0.23, 0.68), [], 0.012, WHITE, 0.6, [0, 0, 0.5]); turned(gold, vec(x * 0.35, 0.42, 0.52), [[0.02, -0.02], [0.024, 0], [0.02, 0.02]], 8, GOLD); }
    stone.beam(vec(-0.62, 0.79, 0.28), vec(0.62, 0.79, 0.28), 0.54, 0.06, MILK);
    turned(stone, vec(0, 0.8, 0.3), [[0.1, 0], [0.2, 0.05], [0.25, 0.13], [0.25, 0.15], [0.225, 0.15], [0.17, 0.08], [0.01, 0.055]], 28, MILK);
    turned(glaze, vec(0, 0.8, 0.3), [[0.2, 0.112], [0.01, 0.113]], 24, WATER, { tile: 9 });
    gold.pole([[0.05, 0.8], [0.05, 1.05], [0.08, 1.12], [0.16, 1.14], [0.22, 1.1], [0.235, 1.05]].map(([z, y]) => vec(0, y, z)), 0.016, 8, GOLD);
    const mirror = Array.from({ length: 30 }, (_, k) => vec(Math.cos(k / 30 * TAU) * 0.33, 1.78 + Math.sin(k / 30 * TAU) * 0.44, 0.045));
    const mid = gold.vertex(vec(0, 1.78, 0.045), vec(0, 0, 1), 0, 0, [0.9, 0.86, 0.78]), rim = mirror.map(p => gold.vertex(p, vec(0, 0, 1), 0, 0, [0.9, 0.86, 0.78]));
    rim.forEach((i, k) => gold.index.push(mid, i, rim[(k + 1) % 30]));
    cedar.pole(mirror, 0.035, 8, WALNUT, { closed: true });
    gold.pole(mirror.map(p => p.clone().setZ(0.075)), 0.01, 6, GOLD, { closed: true });
    for (const x of [-0.46, 0.46]) { yard.lantern(vec(x, 2.12, 0.16), 0.09, 0.12, false); gold.pole([vec(x, 2.12, 0), vec(x, 2.15, 0.1), vec(x, 2.12, 0.16)], 0.01, 6, GOLD); }
    turned(stone, vec(0.42, 0.82, 0.28), [[0.04, 0], [0.05, 0.05], [0.035, 0.12], [0.015, 0.15], [0.02, 0.17]], 12, [0.2, 0.5, 0.5]);
    yard.pot(vec(-0.44, 0.82, 0.28), 0.42, [1.45, 1.38, 1.22]);
    { const p = world(0, 0, 0.27); addBox(p.x, p.z, 0.27, 0.6, -Math.atan2(court.elements[8], court.elements[0]), floor - 0.5, floor + 1.4); }

    base = room;
    place();
    for (const [i, x] of [-0.7, 0, 0.7].entries()) { // towels on a rail
      const c = [[0.86, 0.82, 0.72], [0.1, 0.4, 0.42], [0.82, 0.5, 0.28]][i], z = hz - T - 0.13;
      cloth.sheet((u, v) => vec(x + (u - 0.5) * 0.46, 1.3 - v * 0.72, z - 0.012 * Math.sin(u * 11 + i)), 10, 6, c, { trim: (u, v) => (v > 0.84 && v < 0.92 ? [0.62, 0.38, 0.14] : null) });
    }
    gold.pole([vec(-1.1, 1.31, hz - T - 0.12), vec(1.1, 1.31, hz - T - 0.12)], 0.013, 6, GOLD);
    yard.pot(vec(-hx + 0.45, 0, -hz + 0.45), 0.95, [0.72, 0.42, 1.35]);
    { const p = world(-hx + 0.45, 0, -hz + 0.45); addSolid(p.x, p.z, 0.24, floor - 0.5, floor + 1); }
    yard.lantern(vec(0.1, high - 0.16, -0.9), 0.17, 0.16, false);
    pool(world(0, 2.0, -1.0), 1.0); pool(world(0, 2.0, 1.2), 0.9);
    for (const z of [-hz + 0.35, hz + 0.25]) { const x = -hx - 0.42; yard.pot(vec(x - 0.02, -WASH.sill, z), 1.0, [1.45, 0.72, 0.72]); const p = world(x, 0, z); addSolid(p.x, p.z, 0.24, floor - 0.5, floor + 1); }
    yard.lantern(vec(-hx - 0.35, high - 0.05, door), 0.15, 0.1, false);
    pool(world(-hx - 0.8, 2.2, door), 0.6);
  }

  base = court;
  place();
  { // which way is which
    const at = vec(10.6, 0, 12.6), to = (x, z) => { const p = world(at.x, 0, at.z), q = world(x, 0, z); return Math.atan2(q.z - p.z, q.x - p.x); };
    yard.place(none);
    signpost(yard, world(at.x, 0, at.z), [['Wudu Fountain', to(WASH.x, WASH.z)], ['Comfort Room', to(R.x - 3, R.z)], ['Mosque', to(0, 11)]]);
  }
  yard.place(none);

  return bringToLife(scene, { court, pavilion, walk, seat, lilies, mats, fine });
}

/** What moves here: water, warm air, lilies, wet footprints, and the lid. */
function bringToLife(scene, { pavilion, walk, seat, lilies, mats, fine }) {
  const all = new THREE.Group(), her = { value: new THREE.Vector3() }, warm = { value: 0 }, wet = { value: 0 };
  scene.add(all);
  const put = (mesh, m) => { mesh.applyMatrix4(m); mesh.frustumCulled = false; all.add(mesh); return mesh; };
  const clear = extra => ({ transparent: true, depthWrite: false, ...extra });

  // Water in the trough, in the upper bowl, and a stream from every tap: some always run, the others when someone comes.
  const ripple = (inner, outer, y) => put(new THREE.Mesh(new THREE.RingGeometry(inner, outer, 8, 6, Math.PI / 8).rotateX(-TAU / 4).translate(0, y, 0), new THREE.ShaderMaterial({ uniforms: { uTime: time, uDusk: dusk },
    vertexShader: 'varying vec3 vAt; varying vec3 vEye; void main(){ vAt = position; vec4 w = modelMatrix * vec4(position, 1.); vEye = cameraPosition - w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `varying vec3 vAt, vEye; uniform float uTime, uDusk; ${NOISE_GLSL}
      void main(){ vec2 p = vAt.xz * 5.; float a = atan(vAt.x, vAt.z), d = abs(fract(a / .7854 + .5) - .5) * .7854 * length(vAt.xz), s = length(vec2(d, length(vAt.xz) - .95));
        float ring = sin(s * 60. - uTime * 11.) * exp(-s * 7.), net = pow(1. - abs(vnoise(p + vec2(uTime * .5, vnoise(p * 1.7 - uTime * .4) * 1.3)) - .5) * 2., 6.);
        float graze = pow(1. - abs(normalize(vEye).y), 3.);
        vec3 c = mix(vec3(.02, .24, .27), vec3(.05, .5, .5), net) + vec3(.6, .9, .9) * max(ring, 0.) * .35 + vec3(.45, .6, .62) * graze * .6;
        gl_FragColor = vec4(c * mix(.9, .75, uDusk) + vec3(.5, .24, .06) * uDusk * net * .5, 1.); }` })), pavilion);
  ripple(0.55, 1.29, 0.31);
  ripple(0.05, 0.7, 1.72);
  const flow = new Kit(3), feel = [];
  const stream = (points, r, tap, mouth) => { const from = flow.count; flow.pole(points, points.map((_, i) => r * mix(1, 0.62, i / (points.length - 1))), 7, WHITE); const each = 8; for (let i = from; i < flow.count; i++) feel.push(tap, Math.floor((i - from) / each) / (points.length - 1), mouth.x, mouth.z); };
  taps.forEach((a, k) => { const at = (r, y) => vec(Math.sin(a) * r, y, Math.cos(a) * r), w = at(1.5, 0).applyMatrix4(pavilion); stream([0, 0.2, 0.4, 0.6, 0.8, 1].map(t => at(0.93 + 0.06 * t, 0.81 - 0.5 * t ** 1.4)), 0.017, k % 3 ? 0 : 1, w); });
  for (let k = 0; k < 8; k++) { const a = (k + 0.5) / 8 * TAU, at = (r, y) => vec(Math.sin(a) * r, y, Math.cos(a) * r); stream([[0.85, 1.75], [0.9, 1.74], [0.93, 1.6], [0.95, 1.2], [0.96, 0.75], [0.97, 0.31]].map(([r, y]) => at(r, y)), 0.012, 1, vec(0, 0, 0)); }
  const water = new THREE.ShaderMaterial(clear({ uniforms: { uTime: time, uHer: her, uDusk: dusk }, side: THREE.DoubleSide,
    vertexShader: 'attribute vec4 feel; uniform vec3 uHer; uniform float uTime; varying float vOn, vDown; varying vec3 vN, vE; void main(){ vDown = feel.y; vOn = max(feel.x, smoothstep(1.35, .85, distance(uHer.xz, feel.zw))); vec3 q = position + normal * .005 * sin(feel.y * 30. - uTime * 26.); vec4 w = modelMatrix * vec4(q, 1.); vN = mat3(modelMatrix) * normal; vE = cameraPosition - w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: 'varying float vOn, vDown; varying vec3 vN, vE; uniform float uTime, uDusk; void main(){ if (vDown > vOn * 1.02) discard; float rim = pow(1. - abs(dot(normalize(vN), normalize(vE))), 1.5), run = .5 + .5 * sin(vDown * 46. - uTime * 30.); vec3 c = mix(vec3(.45, .78, .8), vec3(1., .98, .92), rim * .7 + run * .25); gl_FragColor = vec4(c * mix(1., .72, uDusk), .34 + .5 * rim + .12 * run); }' }));
  const g = flow.geometry(); g.setAttribute('feel', new THREE.Float32BufferAttribute(feel, 4));
  put(new THREE.Mesh(g, water), pavilion);

  // The seat's lid is a leaf; it rises when someone comes, and the swan's neck rinses.
  const leaf = new Kit(5), lid = new THREE.Group();
  for (const up of [1, -1]) leaf.sheet((u, v) => { const w = 0.235 * Math.sin(Math.PI * Math.min(1, 0.2 + v * 0.8) ** 1.05) ** 0.72 + 0.004, x = (u - 0.5) * 2; return vec(x * w * up, 0.02 + up * 0.009 + 0.028 * (1 - x * x) * Math.sin(v * Math.PI), v * 0.56); }, 12, 12, HONEY, { trim: (u, v) => { const x = Math.abs(u - 0.5) * 2, vein = Math.abs(((v * 7 + x * 1.6) % 1) - 0.5); return x < 0.07 || vein < 0.07 ? [0.8, 0.55, 0.3] : HONEY; } });
  const hinge = new THREE.Mesh(leaf.geometry(), mats.cedar.clone());
  hinge.material.onBeforeCompile = mats.cedar.onBeforeCompile; hinge.material.customProgramCacheKey = () => 'cedar-lid'; hinge.material.side = THREE.DoubleSide;
  hinge.position.set(0, 0.462, 0.175);
  lid.add(hinge);
  put(lid, seat);
  const jet = new Kit(7); jet.pole(Array.from({ length: 9 }, (_, i) => { const t = i / 8; return vec(0, 0.374 + 0.26 * t * 0.9 - 0.36 * t * t, 0.3 + 0.27 * t); }), 0.007, 6, WHITE);
  const jetFeel = Array.from({ length: jet.count }, (_, i) => [1, Math.floor(i / 7) / 8, 0, 0]).flat(), jg = jet.geometry(); jg.setAttribute('feel', new THREE.Float32BufferAttribute(jetFeel, 4));
  const rinse = put(new THREE.Mesh(jg, water), seat);

  // Under the grating the channel glows, brighter round whoever walks on it.
  const { long: L, half: H } = WASH.walk;
  put(new THREE.Mesh(new THREE.PlaneGeometry(H * 2, L * 2).rotateX(-TAU / 4).translate(0, 0.036, 0), new THREE.ShaderMaterial({ uniforms: { uTime: time, uHer: her, uWarm: warm, uDusk: dusk },
    vertexShader: 'varying vec3 vAt, vW; void main(){ vAt = position; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `varying vec3 vAt, vW; uniform vec3 uHer; uniform float uTime, uWarm, uDusk; ${NOISE_GLSL}
      void main(){ float n = fbm2(vec2(vAt.x * 3.2, vAt.z * 1.5 - uTime * .8)), wave = pow(.5 + .5 * sin(vAt.z * 3. - uTime * 2.4 + n * 3.), 5.), near = exp(-dot(vW.xz - uHer.xz, vW.xz - uHer.xz) * 2.4) * uWarm;
        float heat = smoothstep(.25, .8, n) * .5 + wave * .4 + near * 1.5; vec3 c = vec3(.16, .035, .008) + vec3(1.25, .42, .08) * heat + vec3(.8, .65, .3) * near * near * .7;
        gl_FragColor = vec4(c * mix(.95, .8, uDusk), 1.); }` })), walk);

  const bell = new Kit(9);
  bell.lathe([[0.016, 0], [0.024, 0.05], [0.036, 0.1], [0.072, 0.15], [0.112, 0.172], [0.106, 0.176], [0.06, 0.15], [0.02, 0.06]], 14, GOLD);
  for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; bell.beam(vec(Math.sin(a) * 0.09, 0.166, Math.cos(a) * 0.09), vec(Math.sin(a) * 0.165, 0.158, Math.cos(a) * 0.165), 0.07, 0.006, GOLD, 0.12); }
  const bells = new THREE.InstancedMesh(bell.geometry(), mats.gold, lilies.length), dummy = new THREE.Object3D(), up = vec(0, 1, 0), aim = vec(0, 0, 0);
  bells.castShadow = false;
  put(bells, walk);

  // Warm air: ribbons that wind round her ankles, and soft motes that rise from the grating.
  const ribbons = 9, steps = 26, P = [], K = [], I = [];
  for (let r = 0; r < ribbons; r++) for (let i = 0; i <= steps; i++) for (const s of [-1, 1]) { P.push(0, 0, 0); K.push(r / ribbons, i / steps, s); if (i < steps && s < 0) { const o = P.length / 3 - 1; I.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); } }
  const air = new THREE.BufferGeometry(); air.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); air.setAttribute('way', new THREE.Float32BufferAttribute(K, 3)); air.setIndex(I);
  const ribbon = put(new THREE.Mesh(air, new THREE.ShaderMaterial(clear({ uniforms: { uTime: time, uHer: her, uWarm: warm }, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec3 way; uniform vec3 uHer; uniform float uTime, uWarm; varying float vK, vS;
      void main(){ float life = fract(uTime * .55 + way.x * 3.7), h = life * .62 + way.y * .2, a = way.x * 25.1 + way.y * 2.7 + uTime * (3.2 + way.x), r = .24 + .13 * sin(way.x * 40.) + .1 * h;
        vec3 q = uHer + vec3(cos(a) * r, .06 + h, sin(a) * r); q.y += way.z * .034 * sin(way.y * 3.14); vS = way.z; vK = sin(way.y * 3.14) * sin(life * 3.14) * uWarm; gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.); }`,
    fragmentShader: 'varying float vK, vS; void main(){ gl_FragColor = vec4(vec3(1., .74, .42) * vK * pow(1. - vS * vS, 1.6) * .3, 1.); }' }))), none);
  const motes = fine < 1 ? 60 : 130, spots = new THREE.BufferGeometry(), seeds = Array.from({ length: motes }, (_, k) => [(k * 0.618) % 1, (k * 0.3819 + 0.13) % 1, (k * 0.7548) % 1]);
  spots.setAttribute('position', new THREE.Float32BufferAttribute(seeds.flatMap(([a, b]) => [(a * 2 - 1) * H, 0.06, (b * 2 - 1) * L]), 3));
  spots.setAttribute('seed', new THREE.Float32BufferAttribute(seeds.map(q => q[2]), 1));
  put(new THREE.Points(spots, new THREE.ShaderMaterial(clear({ uniforms: { uTime: time, uHer: her, uWarm: warm }, blending: THREE.AdditiveBlending,
    vertexShader: 'attribute float seed; uniform vec3 uHer; uniform float uTime, uWarm; varying float vK; void main(){ float h = fract(seed * 7. + uTime * (.25 + .2 * seed)); vec4 w = modelMatrix * vec4(position, 1.); float near = exp(-dot(w.xz - uHer.xz, w.xz - uHer.xz) * 1.1) * uWarm; w.y += h * (.35 + .7 * near); w.x += .06 * sin(uTime * 2. + seed * 60.); w.z += .06 * cos(uTime * 1.7 + seed * 50.); vK = sin(h * 3.14) * (.2 + near); vec4 v = viewMatrix * w; gl_Position = projectionMatrix * v; gl_PointSize = clamp((9. + 12. * seed) / -v.z, 1., 14.); }',
    fragmentShader: 'varying float vK; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(1., .62, .26) * vK * smoothstep(1., 0., d), 1.); }' }))), walk);

  // Wet footprints: they shrink away slowly on boards, and at once on the Breezeway.
  const most = 28, prints = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.105, 0.27).rotateX(-TAU / 4), new THREE.ShaderMaterial(clear({ polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    vertexShader: 'attribute float left; varying float vLeft; varying vec2 vUv; void main(){ vLeft = left; vUv = uv; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.); }',
    fragmentShader: `varying float vLeft; varying vec2 vUv; ${NOISE_GLSL}
      void main(){ vec2 p = (vUv - .5) * vec2(1., 2.); float ball = length((p - vec2(0., .42)) / vec2(.46, .52)), heel = length((p + vec2(0., .62)) / vec2(.36, .34)), arch_ = length((p + vec2(-.06, .15)) / vec2(.27, .6)), d = min(ball, min(heel, arch_)) + (vnoise(vUv * vec2(7., 16.)) - .5) * .35;
        float k = smoothstep(vLeft * 1.02 + .02, vLeft * 1.02 - .16, d); if (k < .02) discard; gl_FragColor = vec4(mix(vec3(.012, .02, .022), vec3(.3, .4, .42), smoothstep(.2, 0., abs(d - vLeft * .86)) * .35), k * .52 * min(1., vLeft * 3.)); }` })), most);
  const left = new Float32Array(most), rate = new Float32Array(most);
  prints.geometry.setAttribute('left', new THREE.InstancedBufferAttribute(left, 1));
  dummy.scale.setScalar(0); dummy.updateMatrix();
  for (let k = 0; k < most; k++) prints.setMatrixAt(k, dummy.matrix);
  put(prints, none);

  let next = 0, foot = 1, near = 0, told = 0, open = 0, blown = 0;
  const bend = lilies.map(() => 0), seatAt = vec(0, 0, 0.5).applyMatrix4(seat);
  const middle = vec(0, 0, 0).applyMatrix4(pavilion);
  return {
    /** How far off the running water is. */
    gap: at => at.distanceTo(middle),
    /** `player` has at and yaw; `stepped` is true as a foot comes down; say(text) shows a line of words. */
    update(dt, player, stepped, say) {
      const at = player.at, d = Math.hypot(at.x - TREES.mosque.x, at.z - TREES.mosque.z);
      all.visible = at.y > TREES.mosque.y - 25 && d < 75;
      if (!all.visible) { wet.value = 0; return; }
      her.value.copy(at);
      const q = inCourt(at.x, at.z), up_ = at.y - TREES.mosque.y, p = alongWalk(q, WASH), w = alongWalk(q, WASH.walk), washing = up_ < 1 && Math.hypot(p.x, p.z) < 2.45, on = up_ < 1 && Math.abs(w.x) < H + 0.15 && Math.abs(w.z) < L + 0.1;
      if (washing) { near += dt; if (near > 0.7) wet.value = Math.min(1, wet.value + dt * 1.6); } else near = 0;
      if (washing && wet.value === 1 && !(told & 1)) { told |= 1; say?.('Fresh, cool water. The Breezeway will dry your feet.'); }
      const was = wet.value;
      if (!washing) wet.value = Math.max(0, wet.value - dt * (on ? 0.34 : 0.045));
      if (on) blown = Math.min(1, blown + dt); else if (was === 0) blown = 0;
      if (was > 0 && wet.value === 0 && blown > 0.5 && !(told & 2)) { told |= 2; say?.('Warm air has dried your feet'); }
      warm.value += ((on ? 1 : 0) - warm.value) * (1 - Math.exp(-3.5 * dt));
      ribbon.visible = warm.value > 0.02;

      if (stepped && wet.value > 0.05 && player.grounded) {
        foot = -foot;
        dummy.position.set(at.x + Math.cos(player.yaw) * 0.085 * foot, at.y + (on ? 0.006 : 0.012), at.z - Math.sin(player.yaw) * 0.085 * foot);
        dummy.rotation.set(0, player.yaw + Math.PI - 0.08 * foot, 0); dummy.scale.set(foot, 1, 1).setX(1); dummy.updateMatrix();
        prints.setMatrixAt(next, dummy.matrix); prints.instanceMatrix.needsUpdate = true;
        left[next] = 0.35 + 0.65 * wet.value; rate[next] = on ? 0.95 : 0.085;
        next = (next + 1) % most;
      }
      for (let k = 0; k < most; k++) if (left[k] > 0) left[k] = Math.max(0, left[k] - rate[k] * dt);
      prints.geometry.attributes.left.needsUpdate = true;

      lilies.forEach((l, k) => { // each leans towards her ankles, opens, and closes behind her
        const gap = Math.hypot(l.x - w.x, l.z - w.z), want = smooth(1.5, 0.75, gap) * warm.value;
        bend[k] += (want - bend[k]) * (1 - Math.exp(-6 * dt));
        const b = bend[k], pull = clamp((w.z - l.z) * 0.8, -0.6, 0.6) * b;
        aim.set(-l.s, -0.12 - 0.42 * b, pull).normalize();
        dummy.position.set(l.x, l.y, l.z); dummy.quaternion.setFromUnitVectors(up, aim);
        const breath = 1 + 0.05 * Math.sin(time.value * 9 + k) * b;
        dummy.scale.set((0.62 + 0.5 * b) * breath, 1 + 0.18 * b, (0.62 + 0.5 * b) * breath); dummy.updateMatrix();
        bells.setMatrixAt(k, dummy.matrix);
      });
      bells.instanceMatrix.needsUpdate = true;

      const by = Math.hypot(at.x - seatAt.x, at.z - seatAt.z) < 1.45 && up_ < 2 ? 1 : 0;
      open += (by - open) * (1 - Math.exp(-3 * dt));
      hinge.rotation.x = -1.82 * open;
      rinse.visible = open > 0.8;
    },
  };
}
