// What stands in the court round the mosque, built the way it was built in old Persia and in Baghdad under the caliphs: domed kiosks on
// four arches, a wind tower, a columned porch, a cone of honeycomb like the one over Zumurrud Khatun's tomb, little spiral towers after
// the one at Samarra, a pool with a tiled rim, and a parapet of pierced brick round it all. Brick, glazed tile, cedar and stone.
import * as THREE from 'three';
import { vec } from './kit.js';
import { arch, dome, slab, turned } from './mosque.js';
import { DOCKS, LACE, PATIO, TERRACE } from './decks.js';
import { addBox } from './hollows.js';
import { addSolid, mix } from './world.js';
import { basinWater, threads } from './fountain.js';

const TAU = Math.PI * 2, C8 = Math.cos(Math.PI / 8), WHITE = [1, 1, 1], GOLD = [1, 0.72, 0.3], HONEY = [1.3, 1.15, 0.95], WALNUT = [0.42, 0.33, 0.29], REDWOOD = [0.95, 0.62, 0.46], TURQUOISE = [0.07, 0.72, 0.7], COBALT = [0.05, 0.16, 0.5], LIMESTONE = [0.82, 0.74, 0.6], SOIL = [0.09, 0.06, 0.045], CLAY = [0.92, 0.84, 0.72];
const BRICK = 1.28, STAR = 0.45, VINE = 1.4; // metres that one picture of brick, one star, one picture of vines covers
const shift = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z), turn = a => new THREE.Matrix4().makeRotationY(a), none = new THREE.Matrix4();
const shade = (c, k) => c.map(v => v * k), rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
/** A merlon in steps, as on the walls of Baghdad and Susa. */
const stepped = (w, h) => [[-w / 2, 0], [w / 2, 0], [w / 2, h * 0.36], [w * 0.3, h * 0.36], [w * 0.3, h * 0.68], [w * 0.13, h * 0.68], [w * 0.13, h], [-w * 0.13, h], [-w * 0.13, h * 0.68], [-w * 0.3, h * 0.68], [-w * 0.3, h * 0.36], [-w / 2, h * 0.36]];

/** An eight-sided tub of star tiles, filled with earth. */
export function tub({ stone, stars, glaze }, x, z, r = 0.55, high = 0.62) {
  const o = vec(x, 0, z), E = { from: Math.PI / 8 };
  turned(stone, o, [[r * 0.98, 0], [r * 0.98, 0.07], [r * 0.86, 0.1]], 8, LIMESTONE, E);
  turned(stars, o, [[r * 0.86, 0.1], [r * 0.95, high - 0.08]], 8, WHITE, { ...E, tile: Math.min(0.9, r * TAU / 4) });
  const first = glaze.count;
  for (const [y, k] of [[0.11, 0.87], [high - 0.09, 0.955]]) turned(glaze, o, [[r * k, y - 0.014], [r * k + 0.02, y], [r * k, y + 0.014]], 8, TURQUOISE, E);
  glaze.glazed(first);
  turned(stone, o, [[r * 0.95, high - 0.08], [r * 1.08, high - 0.04], [r * 1.08, high + 0.02], [r * 0.86, high + 0.03], [r * 0.84, high - 0.04]], 8, LIMESTONE, E);
  turned(stone, o, [[r * 0.88, high - 0.03], [0.01, high - 0.01]], 12, SOIL);
}

/** The mason's hands. `base` is where the piece stands; every method measures from there. `hang(at, size)` is the mosque's glass lamp. */
export function mason(yard, floor, { hang, pool, quality }) {
  const { brick, stars, vines, stone, glaze, cedar, carved, gold, vault, carpet, timber } = yard, fine = quality.town;
  let base = none;
  const me = {
    at(m) { base = m; me.place(); return me; },
    place: (m = none) => yard.place(base.clone().multiply(m)),
    world: (x, y, z, m = none) => vec(x, y, z).applyMatrix4(m).applyMatrix4(base),
    solid(x, z, r, high, m) { const p = me.world(x, 0, z, m); addSolid(p.x, p.z, r, floor - 0.6, floor + high); },
    /** A box that nobody walks through, its sides along the axes of `m`. */
    wall(x, z, a, b, high, m = none) { const p = me.world(x, 0, z, m), q = me.world(x + 1, 0, z, m); addBox(p.x, p.z, a, b, Math.atan2(q.z - p.z, q.x - p.x), floor - 0.5, floor + high); },
    /** Brickwork: with glazed bricks in it, or plain. */
    laid(points, holes, depth, at = [0, 0, 0], plain = false, colour = WHITE) { const from = brick.count; brick.add(slab(points, holes, depth), shift(...at), colour, BRICK); if (plain) me.plain(from); },
    plain(from) { for (let i = from; i < brick.count; i++) brick.uv[i * 2] += 64; },
    /** An upright block with its courses level on every side. */
    block(kit, x0, y0, z0, x1, y1, z1, size, colour = WHITE, plain = false) {
      const from = kit.count, q = (a, b, c, d, w, u0 = 0) => kit.quad(a, b, c, d, [u0 / size, y0 / size, (u0 + w) / size, y1 / size], colour), W = x1 - x0, D = z1 - z0;
      q(vec(x0, y0, z1), vec(x1, y0, z1), vec(x1, y1, z1), vec(x0, y1, z1), W); q(vec(x1, y0, z0), vec(x0, y0, z0), vec(x0, y1, z0), vec(x1, y1, z0), W);
      q(vec(x1, y0, z1), vec(x1, y0, z0), vec(x1, y1, z0), vec(x1, y1, z1), D, W); q(vec(x0, y0, z0), vec(x0, y0, z1), vec(x0, y1, z1), vec(x0, y1, z0), D, W);
      kit.quad(vec(x0, y1, z1), vec(x1, y1, z1), vec(x1, y1, z0), vec(x0, y1, z0), [0, 0, W / size, D / size], colour);
      kit.quad(vec(x0, y0, z0), vec(x1, y0, z0), vec(x1, y0, z1), vec(x0, y0, z1), [0, 0, W / size, D / size], shade(colour, 0.6));
      if (plain) me.plain(from);
    },
    /** A field of star tiles, whole stars only, with a thin moulding of glaze round it. */
    starry(x0, y0, x1, y1, z, pitch = STAR, frame = 0.016) {
      const nu = Math.max(1, Math.round((x1 - x0) / pitch)), nv = Math.max(1, Math.round((y1 - y0) / pitch));
      stars.quad(vec(x0, y0, z), vec(x1, y0, z), vec(x1, y1, z), vec(x0, y1, z), [0, 0, nu / 2, nv / 2], WHITE);
      if (frame) me.line(rect(x0, y0, x1, y1), frame, z, true);
    },
    line(points, r, z, closed = false, kit = glaze, colour = TURQUOISE) { const from = kit.count; kit.pole(points.map(([a, b]) => vec(a, b, z)), r, quality.town < 1 ? 5 : 7, colour, { closed }); if (kit === glaze) kit.glazed(from); },
    /** The two corners above an arch, in painted tile; the arch springs at `spring`, the frame ends at `top`. */
    spandrel(x, w, spring, half, top, z) {
      const m = shift(x, 0, z);
      vines.add(slab([...arch(w + 0.1, spring - 0.02, spring, 8), [half, spring - 0.02], [half, top], [-half, top], [-half, spring - 0.02]], [], 0.018), m, WHITE, VINE);
      me.line(arch(w + 0.02, 0.02, spring, 8).map(([a, b]) => [a + x, b]), 0.03, z + 0.012);
      me.line([[-half, spring - 0.02], [-half, top], [half, top], [half, spring - 0.02]].map(([a, b]) => [a + x, b]), 0.017, z + 0.018);
    },
    /** Courses that step out under the edge of a roof, and stepped merlons above, along x from x0 to x1. */
    crown(x0, x1, y, z, { merlons = 0.42, tall = 0.36, back = 0.3 } = {}) {
      for (const [h, out] of [[0.03, 0.03], [0.09, 0.07], [0.15, 0.11]]) { const from = brick.count; brick.beam(vec(x0 - out, y + h, z + out - back / 2), vec(x1 + out, y + h, z + out - back / 2), back, 0.06, shade(CLAY, 0.8 + h * 1.6)); me.plain(from); }
      stone.beam(vec(x0 - 0.14, y + 0.205, z + 0.14 - back / 2), vec(x1 + 0.14, y + 0.205, z + 0.14 - back / 2), back + 0.03, 0.05, LIMESTONE);
      const n = merlons ? Math.round((x1 - x0) / merlons) : 0;
      for (let i = 0; i < n; i++) { const x = mix(x0, x1, (i + 0.5) / n); me.laid(stepped((x1 - x0) / n * 0.88, tall).map(([a, b]) => [a + x, b]), [], 0.13, [0, y + 0.23, z - 0.08], true); }
    },
    /** A slim column of cedar, its foot of stone, its head opening like a flower. */
    column(x, z, high, r = 0.1, head = 0.6) {
      turned(stone, vec(x, 0, z), [[r * 2.4, 0], [r * 2.4, 0.1], [r * 1.9, 0.14], [r * 2.1, 0.2], [r * 1.5, 0.3]], 8, LIMESTONE, { from: Math.PI / 8 });
      turned(cedar, vec(x, 0, z), [[r * 1.3, 0.28], [r, 0.42], [r * 0.86, high - head - 0.1], [r * 1.2, high - head - 0.04], [r, high - head]], 12, HONEY);
      for (let k = 0; k < 4; k++) { const y0 = high - head + k * head / 4, a = r * (1 + k * 0.62), b = r * (1 + (k + 1) * 0.62); turned(k % 2 ? carved : cedar, vec(x, y0, z), [[a, 0], [a * 1.02, head / 4 * 0.45], [b, head / 4 * 0.94], [b, head / 4]], 8, k % 2 ? WHITE : [HONEY, WALNUT, REDWOOD][k % 3], { from: Math.PI / 8 }); }
      for (const y of [high - head - 0.06, 0.4]) turned(gold, vec(x, y, z), [[r, -0.03], [r * 1.35, 0], [r, 0.03]], 12, GOLD);
      { const from = glaze.count; turned(glaze, vec(x, 0, z), [[r * 1.02, 0.5], [r * 1.0, 0.92]], 12, TURQUOISE); glaze.glazed(from); }
    },
    /** A brass-bound lamp on a chain; `drop` is how far below `at` it hangs. */
    lamp(at, size, drop, power = 0) {
      gold.pole([at, at.clone().add(vec(0, -drop + size, 0))], 0.008, 4, GOLD);
      hang(at.clone().add(vec(0, -drop, 0)), size);
      yard.haloAt(at.clone().add(vec(0, -drop, 0)));
      if (power) pool(timber.world(at.clone().add(vec(0, -drop, 0))), power);
    },

    /** A lamp that stands on a pier, under a cap of brass. */
    lantern(x, y, z, power = 0) {
      hang(vec(x, y + 0.21, z), 0.19);
      turned(gold, vec(x, y, z), [[0.12, 0], [0.14, 0.015], [0.11, 0.03], [0.03, 0.035]], 14, GOLD);
      turned(gold, vec(x, y + 0.39, z), [[0.1, -0.01], [0.15, 0], [0.155, 0.018], [0.125, 0.045], [0.085, 0.085], [0.05, 0.14], [0.022, 0.185], [0.03, 0.205], [0.008, 0.25], [0.001, 0.3]], 14, GOLD);
      yard.haloAt(vec(x, y + 0.21, z));
      if (power) pool(me.world(x, y + 0.21, z), power);
    },

    /** Four piers, four pointed arches, a painted vault, and a ribbed dome on a drum of stars. */
    kiosk({ half = 1.52, spring = 1.55, high = 3.86, ribs = 16, colour = TURQUOISE, lit = 0.7 } = {}) {
      const pier = 0.49, w = 2 * (half - pier), deep = 0.32;
      for (let k = 0; k < 4; k++) {
        const m = turn(k / 4 * TAU);
        me.place(m);
        me.laid([[-half, 0], ...arch(w, 0, spring, 8), [half, 0], [half, high], [-half, high]], [], deep, [0, 0, half - deep]);
        me.spandrel(0, w, spring, w / 2 + 0.16, high - 0.62, half);
        me.starry(-half + 0.06, high - 0.53, half - 0.06, high - 0.06, half + 0.012);
        for (const s of [-1, 1]) { me.block(stone, s * (half - pier / 2) - pier / 2 - 0.03, 0, half - deep - 0.03, s * (half - pier / 2) + pier / 2 + 0.03, 0.2, half + 0.03, 1, LIMESTONE); me.starry(s * (half - pier / 2) - 0.135, 0.42, s * (half - pier / 2) + 0.135, 1.5, half + 0.006, 0.27, 0.011); }
        me.line(arch(w - 0.01, 0.2, spring, 8), 0.018, half - deep - 0.008);
        me.crown(-half, half, high, half, { merlons: 0.44, tall: 0.3 });
        me.solid(half - pier / 2, half - pier / 2, 0.3, 3.4, m);
      }
      me.place();
      me.block(stone, -half + 0.05, high - 0.02, -half + 0.05, half - 0.05, high + 0.16, half - 0.05, 1, shade(LIMESTONE, 0.9));
      const r = half - deep - 0.06, corner = u => { const a = u * TAU, d = r / Math.max(Math.abs(Math.sin(a)), Math.abs(Math.cos(a))); return [Math.sin(a) * d, Math.cos(a) * d]; };
      vines.sheet((u, v) => { const [x, z] = corner(1 - u), a = (1 - u) * TAU, q = v * v * (3 - 2 * v); return vec(mix(Math.sin(a) * r * 0.98, x, q), high - 0.04 - 0.62 * v, mix(Math.cos(a) * r * 0.98, z, q)); }, 48, 5, WHITE, { uv: [10, 0.7] }); // from the square to the round
      vault.lathe(Array.from({ length: 9 }, (_, k) => { const a = k / 8 * Math.PI / 2; return [Math.max(0.01, Math.cos(a) * r * 0.99), high - 0.05 + Math.sin(a) * r * 0.82]; }), 32, WHITE, { inside: true, tile: 0.55 });
      turned(gold, vec(0, high - 0.05, 0), [[r * 0.95, -0.02], [r * 0.93, 0], [r * 0.95, 0.02]], 32, GOLD);
      const R = half * 0.78;
      turned(stone, vec(0, high + 0.14, 0), [[R + 0.16, 0], [R + 0.16, 0.08], [R + 0.03, 0.12]], 8, LIMESTONE, { from: Math.PI / 8 });
      turned(stars, vec(0, high + 0.24, 0), [[R, 0], [R, 0.46]], 24, WHITE, { tile: 0.92 });
      turned(stone, vec(0, high + 0.7, 0), [[R, 0], [R + 0.08, 0.04], [R + 0.08, 0.1], [R - 0.05, 0.12]], 24, LIMESTONE);
      dome(yard, vec(0, high + 0.8, 0), R - 0.02, ribs, fine < 1 ? 48 : 64, fine < 1 ? 16 : 22, colour);
      me.lamp(vec(0, high + 0.6, 0), 0.19, 1.5, lit);
    },

    /** A cone of honeycomb, tier on tier, each cell a pointed niche swelling outwards, with an eye of glass; closed by a gilded cap. */
    cone(radius, y, height, tiers, cells) {
      const line = h => radius * (1 - 0.86 * Math.min(1, h / height) ** 0.94), row = height / tiers, nu = fine < 1 ? 6 : 10, nv = fine < 1 ? 5 : 8, each = TAU / cells, SAND = [0.74, 0.53, 0.32];
      turned(stone, vec(0, 0, 0), Array.from({ length: tiers * 2 + 1 }, (_, k) => [line(k * row / 2) * (k ? 1 : 1.06), y + k * row / 2]), cells * 2, shade(SAND, 0.5), { from: each / 4 }); // what lies behind the cells
      for (let j = 0; j < tiers; j++) for (let i = 0; i < cells; i++) {
        const a0 = (i + j % 2 / 2) * each, tone = shade(SAND, 0.92 + 0.13 * ((i * 7 + j * 3) % 5) / 4), r0 = line(j * row), puff = r0 * each * 0.5;
        stone.sheet((u, v) => { // full below, drawn in at the sides, closing in a point above
          const edge = Math.abs(2 * u - 1), top = 1.42 - 0.62 * edge ** 1.35, h = (1 - v) * top, swell = (1 - edge ** 3.2) ** 0.5 * Math.max(0, 1 - (1 - v) ** 2.4) ** 0.6 * Math.min(1, 0.62 + (1 - v) * 1.5), a = a0 + u * each, r = line((j + h) * row) + puff * swell + 0.006;
          return vec(Math.sin(a) * r, y + (j + h) * row, Math.cos(a) * r);
        }, nu, nv, tone, { trim: (u, v) => { const edge = Math.abs(2 * u - 1); return shade(tone, (0.3 + 0.78 * Math.max(0, 1 - edge ** 3)) * (1 - 0.55 * Math.max(0, v - 0.8) / 0.2) * (1 - 0.35 * Math.max(0, 0.25 - v) / 0.25)); }, uv: [0.5, 0.5], tile: 1 });
        stone.pole(Array.from({ length: 9 }, (_, k) => { const u = k / 8, edge = Math.abs(2 * u - 1), h = 1.42 - 0.62 * edge ** 1.35, a = a0 + u * each, r = line((j + h) * row) + 0.012; return vec(Math.sin(a) * r, y + (j + h) * row, Math.cos(a) * r); }), Math.max(0.012, r0 * each * 0.035), 4, shade(SAND, 1.12)); // the rib round each cell
        if (j < tiers - 1) { const a = a0 + each / 2, h = 0.5, r = line((j + h) * row) + puff * 0.99, e = vec(Math.sin(a), 0.3, Math.cos(a)), size = Math.min(0.12, r0 * each * 0.15); glaze.add(new THREE.SphereGeometry(size, 10, 6, 0, TAU, 0, Math.PI / 2), new THREE.Matrix4().lookAt(e, vec(0, 0, 0), vec(0, 1, 0)).multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2)).scale(vec(1, 0.35, 1)).setPosition(Math.sin(a) * r, y + (j + h) * row, Math.cos(a) * r), (i + j) % 2 ? TURQUOISE : COBALT); }
      }
      const top = y + height, r = line(height);
      turned(glaze, vec(0, top - 0.03, 0), [[r + 0.04, 0], [r + 0.05, 0.12], [r * 0.7, 0.3], [0.02, 0.55]], 16, TURQUOISE);
      gold.pole([vec(0, top + 0.4, 0), vec(0, top + 1.25, 0)], [0.035, 0.012], 8, GOLD);
      for (const [h, s] of [[0.56, 0.12], [0.8, 0.085], [0.97, 0.055]]) turned(gold, vec(0, top + h, 0), [[0.005, -s], [s * 0.8, -s * 0.6], [s, 0], [s * 0.8, s * 0.6], [0.005, s]], 12, GOLD);
    },

    /** A tower that catches the wind: a brick shaft, tall slots on every side, and the ends of its beams sticking out. */
    windTower(x, y, z, w, high) {
      const h = w / 2, neck = y + high * 0.42, top = y + high;
      me.block(brick, x - h, y, z - h, x + h, neck, z + h, BRICK);
      for (let k = 0; k < 4; k++) {
        const m = shift(x, 0, z).multiply(turn(k / 4 * TAU)), n = 3, bay = (w - 0.1) / n, slots = Array.from({ length: n }, (_, i) => arch(bay - 0.09, neck + 0.16, top - 0.36, 4).map(([a, b]) => [a + (i - (n - 1) / 2) * bay, b]));
        me.place(m);
        me.laid(rect(-h, neck, h, top), slots, 0.12, [0, 0, h - 0.12], true);
        stone.quad(vec(-h + 0.05, neck, h - 0.13), vec(h - 0.05, neck, h - 0.13), vec(h - 0.05, top, h - 0.13), vec(-h + 0.05, top, h - 0.13), [0, 0, 1, 1], [0.05, 0.04, 0.035]);
        me.starry(-h + 0.04, neck - 0.36, h - 0.04, neck - 0.04, h + 0.008, 0.3, 0.012);
        for (const s of slots) me.line(s, 0.011, h + 0.004);
        for (const [hh, i] of [[neck + 0.06, -1], [neck + 0.06, 1], [top - 0.12, -1], [top - 0.12, 1]]) cedar.pole([vec(i * w * 0.27, hh, h - 0.06), vec(i * w * 0.27, hh, h + 0.2)], 0.028, 6, WALNUT);
        me.crown(-h, h, top, h, { merlons: 0.3, tall: 0.2, back: 0.2 });
      }
      me.place();
      me.block(stone, x - h, top, z - h, x + h, top + 0.18, z + h, 1, shade(LIMESTONE, 0.8));
    },

    /** A little tower with a way winding up outside it, after the great one at Samarra; a lamp in the pavilion on top. */
    spiral(x, z, high = 1.7, power = 0.8) {
      const turns = 3.6, n = 84, r0 = 0.5, r1 = 0.17, foot = 0.46, rad = t => mix(r0, r1, Math.min(1.12, Math.max(0, t / turns))), rise = t => foot + Math.min(high, Math.max(0, high * t / turns)), at = (t, r, y) => vec(x + Math.sin(t * TAU) * r, y, z + Math.cos(t * TAU) * r);
      me.block(brick, x - 0.6, 0, z - 0.6, x + 0.6, foot, z + 0.6, BRICK);
      me.block(stone, x - 0.65, 0, z - 0.65, x + 0.65, 0.09, z + 0.65, 1, LIMESTONE); me.block(stone, x - 0.64, foot - 0.03, z - 0.64, x + 0.64, foot + 0.02, z + 0.64, 1, LIMESTONE);
      for (let k = 0; k < 4; k++) { me.place(shift(x, 0, z).multiply(turn(k / 4 * TAU))); me.starry(-0.45, 0.13, 0.45, 0.39, 0.608, 0.3, 0.012); }
      me.place();
      for (let i = 0; i < n; i++) {
        const t0 = i / n * (turns + 1), t1 = (i + 1) / n * (turns + 1), wall = (t, low) => at(t, rad(t), low ? Math.max(foot, rise(t - 1) - 0.02) : rise(t)), u = i / n * 9, from = brick.count;
        brick.quad(wall(t0, 1), wall(t1, 1), wall(t1), wall(t0), [u, 0, u + 9 / n, 0.42], CLAY); me.plain(from);
        if (t0 < turns) { stone.quad(at(t0, rad(t0) + 0.012, rise(t0)), at(t1, rad(t1) + 0.012, rise(t1)), at(t1, rad(t1 + 1) - 0.02, rise(t1)), at(t0, rad(t0 + 1) - 0.02, rise(t0)), [0, 0, 1, 1], shade(LIMESTONE, 0.95)); }
      }
      { const from = glaze.count; glaze.pole(Array.from({ length: 60 }, (_, i) => { const t = i / 59 * turns; return at(t, rad(t) + 0.012, rise(t) - 0.02); }), 0.018, 5, TURQUOISE); glaze.glazed(from); }
      const y = foot + high;
      turned(stone, vec(x, y - 0.02, z), [[0.17, 0], [0.24, 0.05], [0.24, 0.1], [0.05, 0.11]], 12, LIMESTONE);
      hang(vec(x, y + 0.27, z), 0.16); yard.haloAt(vec(x, y + 0.27, z)); if (power) pool(me.world(x, y + 0.3, z), power);
      for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; gold.pole([vec(x + Math.sin(a) * 0.19, y + 0.08, z + Math.cos(a) * 0.19), vec(x + Math.sin(a) * 0.19, y + 0.47, z + Math.cos(a) * 0.19)], 0.012, 5, GOLD); }
      turned(glaze, vec(x, y + 0.46, z), [[0.23, 0], [0.24, 0.03], [0.2, 0.1], [0.1, 0.19], [0.02, 0.29]], 14, TURQUOISE);
      turned(gold, vec(x, y + 0.72, z), [[0.02, 0], [0.035, 0.03], [0.008, 0.06], [0.02, 0.1], [0.001, 0.2]], 8, GOLD);
      me.solid(x, z, 0.66, 2.2);
    },

    /** A broad seat with a low railing on three sides, spread with a rug: where one sits with one's shoes off and drinks tea. */
    takht(cushion, hues, { a = 1.12, b = 0.72 } = {}) {
      const h = 0.44;
      for (const x of [-a + 0.08, 0, a - 0.08]) for (const z of [-b + 0.08, b - 0.08]) turned(cedar, vec(x, 0, z), [[0.05, 0], [0.065, 0.05], [0.04, 0.12], [0.06, 0.24], [0.045, 0.3], [0.065, h - 0.06]], 8, WALNUT);
      for (const s of [-1, 1]) { cedar.beam(vec(-a, h - 0.05, s * (b - 0.03)), vec(a, h - 0.05, s * (b - 0.03)), 0.06, 0.13, HONEY); cedar.beam(vec(s * (a - 0.03), h - 0.05, -b), vec(s * (a - 0.03), h - 0.05, b), 0.06, 0.13, HONEY); }
      cedar.beam(vec(-a + 0.04, h - 0.01, 0), vec(a - 0.04, h - 0.01, 0), 2 * b - 0.08, 0.04, REDWOOD);
      carpet.add(new THREE.PlaneGeometry(2 * b - 0.16, 2 * a - 0.16), shift(0, h + 0.018, 0.02).multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2)).multiply(new THREE.Matrix4().makeRotationZ(Math.PI / 2)), WHITE, [1, 1]);
      const rail = (long, m) => { me.place(m); const n = Math.round(long / 0.2); carved.add(slab(rect(-long / 2, 0, long / 2, 0.36), Array.from({ length: n }, (_, i) => arch(long / n - 0.055, 0.05, 0.2, 3).map(([x, y]) => [x + (i - (n - 1) / 2) * long / n, y])), 0.035), shift(0, h, -0.0175), WHITE, 0.6); cedar.beam(vec(-long / 2 - 0.02, h + 0.38, 0), vec(long / 2 + 0.02, h + 0.38, 0), 0.07, 0.045, HONEY); };
      rail(2 * a - 0.08, shift(0, 0, -b + 0.04)); for (const s of [-1, 1]) rail(2 * b - 0.08, shift(s * (a - 0.04), 0, 0).multiply(turn(Math.PI / 2)));
      me.place();
      for (const x of [-a + 0.04, a - 0.04]) for (const z of [-b + 0.04, b - 0.04]) { cedar.pole([vec(x, h, z), vec(x, h + 0.46, z)], 0.035, 6, WALNUT); turned(gold, vec(x, h + 0.46, z), [[0.03, 0], [0.045, 0.03], [0.004, 0.09]], 8, GOLD); }
      for (const [k, x] of [-0.62, 0, 0.62].entries()) cushion(vec(x, h + 0.2, -b + 0.2), 0.56, 0.4, 0.16, hues[k % hues.length], new THREE.Matrix4().makeRotationX(1.2));
      for (const s of [-1, 1]) cushion(vec(s * (a - 0.24), h + 0.12, 0.12), 0.24, 0.8, 0.2, hues[(s + 3) % hues.length], none);
      for (const x of [-0.75, 0, 0.75]) me.solid(x, 0, 0.62, 1);
    },

    /** A bed for flowers, its sides laid with stars: from (x0, z0) to (x1, z1). */
    trough(x0, z0, x1, z1, high) {
      const w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
      me.block(brick, x0, 0, z0, x1, high, z1, BRICK, WHITE, true);
      me.block(stone, x0 - 0.04, 0, z0 - 0.04, x1 + 0.04, 0.06, z1 + 0.04, 1, LIMESTONE);
      for (const [k, long, off] of [[0, w, d / 2], [1, d, w / 2], [2, w, d / 2], [3, d, w / 2]]) { const m = shift(cx, 0, cz).multiply(turn(k / 4 * TAU)); me.place(m); me.starry(-long / 2 + 0.03, 0.09, long / 2 - 0.03, high - 0.04, off + 0.006, (high - 0.13), 0.012); stone.beam(vec(-long / 2 - 0.03, high + 0.02, off - 0.04), vec(long / 2 + 0.03, high + 0.02, off - 0.04), 0.14, 0.055, LIMESTONE); }
      me.place();
      stone.quad(vec(x0 + 0.08, high + 0.005, z1 - 0.08), vec(x1 - 0.08, high + 0.005, z1 - 0.08), vec(x1 - 0.08, high + 0.005, z0 + 0.08), vec(x0 + 0.08, high + 0.005, z0 + 0.08), [0, 0, w, d], SOIL);
    },
    /** An eight-sided pool with a rim of stone, water to the brim, and a low jet. Returns its waters. */
    pool(r = 1.9) {
      const E = { from: Math.PI / 8 }, waters = [];
      turned(stone, vec(0, 0, 0), [[r + 0.42, 0], [r + 0.42, 0.1], [r + 0.3, 0.13], [r + 0.28, 0.36], [r + 0.38, 0.4], [r + 0.38, 0.46], [r + 0.02, 0.46], [r, 0.42], [r, 0.1]], 8, LIMESTONE, E);
      turned(stars, vec(0, 0, 0), [[r + 0.297, 0.135], [r + 0.283, 0.355]], 8, WHITE, { ...E, tile: 0.44 });
      { const from = glaze.count; glaze.lathe([[r - 0.01, 0.4], [r - 0.012, 0.445]], 8, TURQUOISE, { ...E, inside: true, tile: 0.3 }); glaze.glazed(from); }
      turned(stone, vec(0, 0, 0), [[0.32, 0.1], [0.3, 0.48], [0.4, 0.56], [0.42, 0.62], [0.36, 0.63], [0.1, 0.56]], 8, LIMESTONE, E);
      turned(gold, vec(0, 0.56, 0), [[0.05, 0], [0.03, 0.12], [0.06, 0.18], [0.02, 0.24]], 10, GOLD);
      const lines = Array.from({ length: 12 }, (_, k) => { const a = k / 12 * TAU, p = (q, y) => vec(Math.sin(a) * q, y, Math.cos(a) * q); return [p(0.02, 0.8), p(0.1, 1.18), p(0.24, 1.36), p(0.42, 1.36), p(0.62, 1.12), p(0.8, 0.72), p(0.9, 0.42)]; });
      for (const [mesh, y] of [[basinWater(0.32, r / C8 - 0.02, { sides: 8, turn: Math.PI / 8 + Math.PI / 8, drops: 8, at: 0.9 }), 0.4], [threads(lines), 0]]) { mesh.applyMatrix4(base.clone().multiply(shift(0, y, 0))); waters.push(mesh); }
      for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; me.solid(Math.sin(a) * (r - 0.3), Math.cos(a) * (r - 0.3), 0.8, 1); }
      me.solid(0, 0, r * 0.7, 1.2);
      return waters;
    },
  };
  return me;
}

/** A date palm: a scarred trunk, a crown of long feathers, dates below it. */
export function palm(yard, x, y, z, high, rnd) {
  const { timber, cloth, stone } = yard, fine = yard.fine, lean = vec((rnd() - 0.5) * 0.5, 0, (rnd() - 0.5) * 0.5), n = Math.round(high / 0.13), line = Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return vec(x, y + high * t, z).addScaledVector(lean, t * t); }), top = line.at(-1);
  timber.pole(line.flatMap(p => [p, p.clone().add(vec(0, 0.085, 0))]), line.flatMap((_, i) => { const r = mix(0.2, 0.135, Math.min(1, i / n * 1.5)) * (i > n - 4 ? 1.2 : 1); return [r * 0.9, r * 1.12]; }), 9, [0.85, 0.62, 0.42]);
  const fronds = fine < 1 ? 20 : 30, leaflets = fine < 1 ? 17 : 26;
  for (let k = 0; k < fronds; k++) {
    const a = k * 2.39996, up = 1.25 - 1.75 * (k / fronds) ** 1.15, long = 2.15 + rnd() * 0.45, hue = shade([0.2, 0.36, 0.1], 0.75 + rnd() * 0.5), d = vec(Math.cos(a), 0, Math.sin(a)), side = vec(-d.z, 0, d.x);
    const rib = t => { const bend = up - t * (1.15 + 0.25 * (1 - up)), r = long * (t - 0.1 * t * t); return top.clone().addScaledVector(d, r * Math.cos(up - t * 0.55)).add(vec(0, r * Math.sin(bend * 0.8), 0)); };
    timber.pole(Array.from({ length: 8 }, (_, i) => rib(i / 7)), [0.03, 0.024, 0.02, 0.016, 0.013, 0.01, 0.007, 0.004], 4, [0.8, 0.85, 0.4]);
    for (let i = 2; i <= leaflets; i++) {
      const t = i / leaflets, p = rib(t), ahead = rib(Math.min(1, t + 0.05)).sub(rib(t - 0.05)).normalize(), size = 0.5 * Math.sin(Math.PI * Math.min(1, 0.16 + t * 0.8)) ** 0.7 + 0.06;
      for (const s of [-1, 1]) {
        const tip = p.clone().addScaledVector(side, s * size * 0.82).addScaledVector(ahead, size * 0.62).add(vec(0, -size * 0.2 * (0.6 + rnd() * 0.8), 0)), w = ahead.clone().multiplyScalar(0.02), mid = p.clone().lerp(tip, 0.45).add(vec(0, 0.035, 0)), c = cloth.count, N = vec(-s * side.x * 0.35, 1, -s * side.z * 0.35).normalize(), tone = shade(hue, 0.8 + rnd() * 0.4);
        cloth.vertex(p, N, 0, 0, tone, 0.7); cloth.vertex(mid.clone().add(w), N, 0.02, 0.02, tone); cloth.vertex(mid.clone().sub(w), N, 0.02, 0, tone); cloth.vertex(tip, N, 0.05, 0.01, shade(tone, 1.15));
        cloth.index.push(c, c + 1, c + 2, c + 1, c + 3, c + 2);
      }
    }
  }
  for (let k = 0; k < 5; k++) { // heavy strings of dates
    const a = k / 5 * TAU + 0.4, d = vec(Math.cos(a), 0, Math.sin(a)), end = top.clone().addScaledVector(d, 0.42).add(vec(0, -0.32, 0));
    timber.pole([top.clone().add(vec(0, -0.05, 0)), top.clone().addScaledVector(d, 0.28).add(vec(0, 0.02, 0)), end], [0.02, 0.016, 0.01], 5, [1.3, 0.9, 0.3]);
    for (let i = 0; i < (fine < 1 ? 16 : 30); i++) { const q = i / 30, b = i * 2.4; stone.add(new THREE.SphereGeometry(0.028, 6, 5), new THREE.Matrix4().makeScale(1, 1.5, 1).setPosition(end.clone().add(vec(Math.cos(b) * 0.09, -q * 0.42 * (fine < 1 ? 1.8 : 1), Math.sin(b) * 0.09))), shade([0.5, 0.22, 0.05], 0.7 + rnd() * 0.7)); }
  }
}

// The glazed drop on every pier: a slender foot, a full belly, a drawn-out tip.
const FINIAL = [[0.1, 0], [0.105, 0.025], [0.145, 0.05], [0.172, 0.085], [0.178, 0.12], [0.165, 0.16], [0.13, 0.2], [0.085, 0.238], [0.045, 0.275], [0.018, 0.32], [0.004, 0.36]];
/** The floor of the court and its edge: one paved disc, a coping, a frieze outside, and the parapet, open only where the bridge comes in. */
export function layCourt(yard, me, inner = 6) {
  const { paving, brick, stars, stone, glaze } = yard, R = PATIO.r, F = R * Math.cos(TAU / 24), long = 2 * R * Math.sin(TAU / 24), y = PATIO.y;
  yard.place(none);
  const at = (r, a, h = 0) => vec(PATIO.x + Math.cos(a) * r, y + h, PATIO.z + Math.sin(a) * r);
  for (let k = 0; k < 12; k++) { const a = k / 12 * TAU, b = (k + 1) / 12 * TAU; for (let i = 0; i < 4; i++) paving.quad(at(mix(inner, R, i / 4), a), at(mix(inner, R, i / 4), b), at(mix(inner, R, (i + 1) / 4), b), at(mix(inner, R, (i + 1) / 4), a), [0, 0, 1, 1], WHITE); }
  for (let k = 0; k < 12; k++) {
    // z points outwards, x runs along the edge
    const a = (k + 0.5) / 12 * TAU, m = new THREE.Matrix4().makeRotationY(Math.PI / 2 - a).setPosition(PATIO.x, y, PATIO.z).multiply(shift(0, 0, F)), seen = Math.atan2(Math.sin(Math.PI / 2 - a - TERRACE.way), Math.cos(Math.PI / 2 - a - TERRACE.way)), way = Math.abs(seen) < 0.4 ? -Math.tan(seen) * F : null; // way: where the bridge comes in, if it does so here
    me.at(m);
    stone.beam(vec(-long / 2 - 0.02, -0.05, -0.02), vec(long / 2 + 0.02, -0.05, -0.02), 0.5, 0.12, LIMESTONE); // the coping one sees from outside
    me.block(brick, -long / 2, -0.62, -0.2, long / 2, -0.1, 0.12, BRICK, WHITE, true);
    me.starry(-long / 2 + 0.05, -0.56, long / 2 - 0.05, -0.14, 0.13, 0.42);
    { const n = 26, from = brick.count; for (let i = 0; i < n; i++) { const x = (i + 0.5) / n * long - long / 2; brick.beam(vec(x, -0.7, -0.15), vec(x, -0.7, 0.1), 0.2, 0.16, CLAY); brick.beam(vec(x, -0.86, -0.15), vec(x, -0.86, 0.0), 0.14, 0.16, shade(CLAY, 0.8)); } me.plain(from); }
    const dock = Math.abs(a - DOCKS[1].a) < 0.1, gap = dock ? -LACE.gate : way, half = dock ? LACE.pier + 0.35 : 3.0; // on one side a pier goes out to the Lacewing
    const spans = gap === null ? [[-long / 2 + 0.3, long / 2 - 0.3]] : [[-long / 2 + 0.3, gap - half], [gap + half, long / 2 - 0.3]].filter(([p, q]) => q - p > 0.7), z = -0.3;
    for (const [x0, x1] of spans) {
      const bays = Math.max(1, Math.round((x1 - x0) / 2.35)), bay = (x1 - x0) / bays;
      me.block(brick, x0, 0, z - 0.15, x1, 0.3, z + 0.15, BRICK, WHITE, true);
      me.block(stone, x0, 0.3, z - 0.17, x1, 0.35, z + 0.17, 1, LIMESTONE);
      for (let i = 0; i < bays; i++) { // pierced brick between the piers
        const a0 = x0 + i * bay + 0.2, a1 = x0 + (i + 1) * bay - 0.2, n = Math.max(1, Math.round((a1 - a0) / 0.33)), w = (a1 - a0) / n;
        me.laid(rect(a0, 0.35, a1, 0.94), Array.from({ length: n }, (_, q) => arch(w - 0.1, 0.42, 0.68, 3).map(([u, v]) => [u + a0 + (q + 0.5) * w, v])), 0.13, [0, 0, z - 0.065], true);
      }
      stone.beam(vec(x0, 0.975, z), vec(x1, 0.975, z), 0.27, 0.07, LIMESTONE);
      { const from = glaze.count; glaze.beam(vec(x0, 0.925, z), vec(x1, 0.925, z), 0.17, 0.035, TURQUOISE); glaze.glazed(from); }
      for (let i = 0; i <= bays; i++) {
        const x = x0 + i * bay;
        if (way === null && Math.abs(x) > long / 2 - 0.35) continue; // the corners have their own
        me.block(brick, x - 0.2, 0, z - 0.2, x + 0.2, 1.12, z + 0.2, BRICK, WHITE, true);
        for (const s of [0, Math.PI]) { me.place(shift(x, 0, z).multiply(turn(s))); me.starry(-0.15, 0.42, 0.15, 1.02, 0.206, 0.3, 0.012); }
        me.place();
        me.block(stone, x - 0.24, 1.12, z - 0.24, x + 0.24, 1.19, z + 0.24, 1, LIMESTONE);
        turned(glaze, vec(x, 1.19, z), FINIAL, matchMedia('(pointer: coarse)').matches ? 16 : 28, TURQUOISE);
      }
    }
    if (Math.abs(Math.atan2(Math.sin(Math.PI / 2 - k / 12 * TAU - TERRACE.way), Math.cos(Math.PI / 2 - k / 12 * TAU - TERRACE.way))) > 0.12) { // a stouter pier with a lamp on every corner
      const p = new THREE.Matrix4().makeRotationY(Math.PI / 2 - k / 12 * TAU).setPosition(PATIO.x, y, PATIO.z).multiply(shift(0, 0, R - 0.36));
      me.at(p);
      turned(brick, vec(0, 0, 0), [[0.36, 0.1], [0.36, 1.3]], 8, WHITE, { from: Math.PI / 8, tile: BRICK });
      turned(stone, vec(0, 0, 0), [[0.42, 0], [0.42, 0.1], [0.36, 0.13]], 8, LIMESTONE, { from: Math.PI / 8 });
      turned(stars, vec(0, 0, 0), [[0.366, 0.5], [0.366, 1.06]], 8, WHITE, { from: Math.PI / 8, tile: 0.58 });
      turned(stone, vec(0, 1.3, 0), [[0.36, 0], [0.45, 0.06], [0.45, 0.13], [0.1, 0.15]], 8, LIMESTONE, { from: Math.PI / 8 });
      me.lantern(0, 1.45, 0, 0.7);
      me.solid(0, 0, 0.44, 2);
    }
  }
}
