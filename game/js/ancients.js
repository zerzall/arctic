// What there is to find in and round the very old trees: ways through the wood, a stair that winds up inside,
// a fallen giant to walk along, a hollow of glowing mushrooms, and a field where wishes hang.
import * as THREE from 'three';
import { PLACES, addSolid, heightAt, mix, noise, pathAt, random, smooth } from './world.js';
import { NOISE_GLSL, SWAY_GLSL, byHour, patch } from './shading.js';
import { LOG, OLD, WIND, addBox } from './hollows.js';
import { allBarks, cutsOf, glowTexture, lamps } from './forest.js';
import { addPool } from './light.js';
import { Kit, vec } from './kit.js';
import { scatter } from './scatter.js';
import { CYAN, GOLD, Nook, VIOLET, hollow, nookMaterials, passage, springWater } from './nook.js';

const TAU = Math.PI * 2;
const WOOD = [1.2, 0.95, 0.7], DARK = [0.62, 0.48, 0.36], PALE = [1.6, 1.3, 0.96], ROPE = [1.6, 1.34, 0.95];
const polar = (t, a, r, y) => vec(t.x + Math.cos(a) * r, y, t.z + Math.sin(a) * r);

/** A cluster of crystals growing out of something, along `up`. */
export function crystals(nook, at, up, size, colour, n = 7) {
  const { rnd } = nook, q = new THREE.Quaternion().setFromUnitVectors(vec(0, 1, 0), up.clone().normalize());
  for (let k = 0; k < n; k++) {
    const lean = k ? 0.25 + rnd() * 0.65 : 0.05, a = k * 2.4 + rnd(), long = size * (k ? 0.35 + rnd() * 0.55 : 1), wide = long * (0.13 + rnd() * 0.05), dir = vec(Math.sin(a) * Math.sin(lean), Math.cos(lean), Math.cos(a) * Math.sin(lean)).applyQuaternion(q);
    const s = vec().crossVectors(dir, vec(0.3, 0.2, 0.9)).normalize(), w = vec().crossVectors(dir, s), foot = at.clone().addScaledVector(dir, -0.1);
    const ring = (h, r) => Array.from({ length: 6 }, (_, i) => foot.clone().addScaledVector(dir, h).addScaledVector(s, Math.cos(i / 6 * TAU) * r).addScaledVector(w, Math.sin(i / 6 * TAU) * r));
    const low = ring(0, wide * 0.8), mid = ring(long * 0.78, wide), tip = foot.clone().addScaledVector(dir, long);
    for (let i = 0; i < 6; i++) {
      const j = (i + 1) % 6, f = [0.32, 0.16, 0.42, 0.22, 0.5, 0.26][i], c = [colour[0] * f, colour[1] * f, colour[2] * f];
      nook.gem.quad(low[i], low[j], mid[j], mid[i], [0, 0, 1, 1], c, [0.25, 0.25, 1, 1]);
      nook.gem.quad(mid[i], mid[j], tip, tip, [0, 0, 1, 1], c, [1.2, 1.2, 2.2, 2.2]);
    }
  }
  nook.shine(at.clone().addScaledVector(up, size * 0.6), size * 0.8, colour);
}
/** A mushroom that glows below its cap. */
export function mushroom(nook, at, size, colour, lean = 0) {
  const m = new THREE.Matrix4().makeRotationZ(lean).setPosition(at), was = nook.glow.at.clone();
  for (const k of ['glow', 'stone']) nook[k].at.multiply(m);
  nook.glow.lathe([[0.1, 0], [0.065, 0.4], [0.075, 0.92]].map(([r, h]) => [r * size, h * size]), 7, colour.map(c => c * 0.3), { shade: h => 0.4 + h / size });
  nook.glow.lathe([[0.075, 0.92], [0.3, 0.86], [0.48, 0.8]].map(([r, h]) => [r * size, h * size]), 14, colour.map(c => c * 0.75), { inside: true });
  const hat = [[0.48, 0.8], [0.495, 0.835], [0.47, 0.9], [0.41, 0.985], [0.32, 1.055], [0.2, 1.11], [0.09, 1.135], [0.005, 1.14]], skin = [0.32 + colour[0] * 0.2, 0.2 + colour[1] * 0.12, 0.16 + colour[2] * 0.16];
  nook.stone.lathe(hat.map(([r, h]) => [r * size, h * size]), 16, skin, { shade: h => 1.15 - 0.85 * Math.max(0, (h / size - 0.8) / 0.34) ** 1.5 }); // darker to the crown
  nook.stone.lathe([[0.07, 0.6], [0.13, 0.57], [0.15, 0.53]].map(([r, h]) => [r * size, h * size]), 9, skin.map(c => c * 1.1)); // the veil round the stem
  if (size > 0.2) { // scales left on the cap by the veil
    const top = nook.stone.at.clone();
    for (let k = 0; k < 9; k++) {
      const a = k * 2.4, d = 0.1 + 0.36 * Math.sqrt((k + 0.4) / 9), i = hat.findIndex(([r]) => r < d), [ra, ha] = hat[i - 1], [rb, hb] = hat[i], h = ha + (hb - ha) * (ra - d) / (ra - rb), w = (0.05 - 0.05 * d) * size;
      nook.stone.at.copy(top).multiply(m.makeRotationY(a)).multiply(new THREE.Matrix4().makeTranslation(d * size, h * size, 0)).multiply(new THREE.Matrix4().makeRotationZ(-d * 1.9));
      nook.stone.lathe([[w, -0.012 * size], [w * 0.75, 0.018 * size], [0.001, 0.024 * size]], 5, [0.62, 0.52, 0.42]);
    }
  }
  for (const k of ['glow', 'stone']) nook[k].at.copy(was);
}
/** Shelves of fungus on a wall; `out` points away from the wood. */
export function shelf(nook, at, out, size, colour) {
  const flat = vec(out.x, 0, out.z).normalize(), m = new THREE.Matrix4().makeRotationY(Math.atan2(flat.x, flat.z)), was = nook.glow.at.clone(), { rnd } = nook;
  for (let k = 0; k < 3; k++) {
    const s = size * (1 - k * 0.22) * (0.8 + rnd() * 0.4), p = at.clone().add(vec((rnd() - 0.5) * size * flat.z, k * size * 0.55, -(rnd() - 0.5) * size * flat.x)).addScaledVector(flat, -size * 0.18);
    for (const kit of [nook.glow, nook.stone]) kit.at.multiply(m.clone().setPosition(p));
    nook.glow.lathe([[0.02, -0.16], [0.6, -0.08], [1, 0]].map(([r, h]) => [r * s, h * s]), 10, colour.map(c => c * 0.6), { inside: true, from: -1.75, sweep: 3.5 });
    nook.stone.lathe([[1, 0], [0.96, 0.09], [0.6, 0.2], [0.02, 0.26]].map(([r, h]) => [r * s, h * s]), 10, [0.4 + colour[0] * 0.2, 0.27 + colour[1] * 0.14, 0.2 + colour[2] * 0.18], { from: -1.75, sweep: 3.5, shade: h => 0.55 + 2.2 * h / s });
    for (const kit of [nook.glow, nook.stone]) kit.at.copy(was);
  }
}
/** Mushrooms along the foot of a passage's walls, and shelves of them higher up. */
function fringe(nook, t, o, from, long, colour, n) {
  const { rnd } = nook, put = (on, s, h) => { const x = t.x + Math.cos(o.a) * on - Math.sin(o.a) * s, z = t.z + Math.sin(o.a) * on + Math.cos(o.a) * s; return vec(x, h, z); };
  for (let k = 0; k < n; k++) {
    const side = rnd() < 0.5 ? -1 : 1, on = from + 0.8 + rnd() * (long - 1.6), spot = put(on, side * (o.half - 0.12 - rnd() * 0.1), t.level + o.up - 0.1);
    for (let i = 0; i < 2 + rnd() * 3; i++) mushroom(nook, spot.clone().add(vec((rnd() - 0.5) * 0.4, 0, (rnd() - 0.5) * 0.4)), 0.16 + rnd() * 0.3, colour, (rnd() - 0.5) * 0.3);
    if (k % 2 === 0) nook.shine(spot.clone().add(vec(0, 0.3, 0)), 0.22, colour, false);
  }
}

export function addAncients(scene, tex, forest, quality) {
  const fine = quality.town, nooks = [], details = [];
  /** Build what a nook holds. The walls always stand, for an opening shows them from afar; small things only close by. */
  const finish = (nook, t, materials, shade, far) => {
    const group = nook.build({ heart: materials.heart, rind: materials.rind, timber: materials.timber }, shade), small = nook.build({ stone: materials.stone, cloth: materials.cloth, brass: materials.brass, glow: materials.glow, gem: materials.gem }, shade);
    scene.add(group, small);
    details.push({ group: small, x: t.x, z: t.z, y: t.level, far });
    nooks.push(nook);
  };
  /** The bark lips of a tree's openings, in the same bark as the tree. */
  const lips = (kit, tree) => {
    const mesh = new THREE.Mesh(kit.geometry(), forest.bark);
    mesh.receiveShadow = true;
    mesh.matrixAutoUpdate = false;
    scene.add(mesh);
  };
  const daylight = t => (x, y, z, ny) => { const d = Math.hypot(x - t.x, z - t.z), f = smooth(t.room * 0.9, t.r * 1.3, d); return mix(0.13, 0.95, f * f) * (ny < -0.4 ? 0.6 : 1); };

  for (const [key, t] of Object.entries(OLD)) {
    const nook = new Nook(t.seed, fine), bark = new Kit(t.seed), materials = nookMaterials(tex, cutsOf(t), t), foot = t.level;
    const runs = t.doors.map(o => passage(nook, t, o, t.room * 1.0, { bark, sill: o.up > 0, lip: o.up ? 0.24 : 0.42 }));
    hollow(nook, t, t.room, foot - 0.5, foot + t.dome, { sides: Math.round(t.room * 9), rows: Math.round(t.dome * 1.5) });
    t.doors.forEach((o, i) => {
      if (o.up) return;
      const colour = key === 'way' ? CYAN : key === 'cross' ? GOLD : key === 'well' ? VIOLET : CYAN, long = runs[i].long, axis = on => polar(t, o.a, on, foot + o.tall - 0.12);
      for (let k = 1; k <= Math.max(1, Math.round(long / 4)); k++) lampAt(nook.lantern(axis(t.room + long * (k - 0.35) / Math.max(1, Math.round(long / 4))), 0.15, 0.35, 0.75));
      fringe(nook, t, o, t.room, long, colour, Math.round(long * 1.1 * fine) + 2);
    });

    if (key === 'way') { // crystals have grown in the dark, on both sides
      for (const s of [1, -1]) {
        const a = t.doors[0].a + s * Math.PI / 2;
        for (const [da, h, size] of [[0, 0.1, 1.5], [0.42, 0.05, 0.8], [-0.4, 0.05, 1.0], [0.16, 2.6, 0.7], [-0.25, 3.7, 0.55]]) { const p = polar(t, a + da, t.room + 0.05, foot + h); crystals(nook, p, vec(-Math.cos(a + da), h < 1 ? 1.1 : 0.1, -Math.sin(a + da)).normalize(), size, s > 0 ? CYAN : VIOLET); }
        const p = polar(t, a, t.room - 0.2, 0);
        addSolid(p.x, p.z, 0.75, foot - 1, foot + 1.6);
      }
      lampAt(nook.lantern(vec(t.x, foot + t.dome - 0.3, t.z), 0.3, 1.6, 1.2));
    }
    if (key === 'cross') { // a root like a pillar in the middle, with a pointer for each way
      for (let k = 0; k < 7; k++) nook.rind.pole(Array.from({ length: 9 }, (_, i) => { const h = i / 8, a = k / 7 * TAU + h * 2.6, r = 0.2 + 1.7 * (2 * h - 1) ** 4 * (h > 0.5 ? 1.2 : 0.7); return vec(t.x + Math.cos(a) * r, foot - 0.3 + h * (t.dome - 0.2), t.z + Math.sin(a) * r); }), 0.2, 7, WOOD, { grain: 0.32 });
      addSolid(t.x, t.z, 0.85, foot - 1, foot + 9);
      t.doors.forEach((o, i) => {
        const c = vec(t.x, foot + 2.0 + i * 0.3, t.z), d = vec(Math.cos(o.a), 0, Math.sin(o.a)), s = vec(-d.z, 0, d.x), p = (on, w, h) => c.clone().addScaledVector(d, on).addScaledVector(s, w).add(vec(0, h, 0));
        nook.timber.beam(p(0.35, 0, 0), p(1.25, 0, 0), 0.05, 0.24, PALE);
        nook.timber.quad(p(1.25, 0.03, -0.2), p(1.25, 0.03, 0.2), p(1.52, 0.03, 0), p(1.52, 0.03, 0), [0, 0, 0.4, 0.3], PALE);
        nook.timber.quad(p(1.25, -0.03, 0.2), p(1.25, -0.03, -0.2), p(1.52, -0.03, 0), p(1.52, -0.03, 0), [0, 0, 0.4, 0.3], PALE);
      });
      for (let k = 0; k < 6; k++) { const a = k / 6 * TAU + 0.3; lampAt(nook.lantern(polar(t, a, 2.6, foot + t.dome - 1.4), 0.2, 1.0 + (k % 3) * 0.7, 0.8)); }
      // Three ribbons for every traveller who has come by, tied to the root.
      for (let k = 0; k < 34; k++) { const a = nook.rnd() * TAU, h = 2.9 + nook.rnd() * 2.2, c = [[0.62, 0.2, 0.09], [0.09, 0.3, 0.32], [0.86, 0.5, 0.14], [0.95, 0.86, 0.68]][k % 4], long = 0.5 + nook.rnd() * 0.7, r = 0.42; nook.cloth.sheet((u, v) => polar(t, a + (u - 0.5) * 0.12, r + 0.05 * Math.sin(v * 5 + k), foot + h - v * long), 1, 5, c); }
    }
    if (key === 'well') winding(nook, t, bark, runs[2], lampAt);
    if (key === 'library') { // under the library: a pool that shines, with roots coming down to drink
      const c = vec(t.x, foot, t.z), R = 2.5;
      nook.glow.at.makeTranslation(c.x, 0, c.z); nook.stone.at.makeTranslation(c.x, 0, c.z);
      const spring = springWater(R - 0.22); spring.position.set(t.x, foot + 0.2, t.z); scene.add(spring);
      nook.stone.lathe([[R, foot - 0.4], [R - 0.05, foot + 0.24], [R - 0.27, foot + 0.24], [R - 0.3, foot]], 26, [0.1, 0.11, 0.09]); // the stones round it are laid in plants.js
      nook.glow.at.identity(); nook.stone.at.identity();
      addPool(vec(t.x, foot + 1.2, t.z), 0.8);
      nook.shine(c.clone().add(vec(0, 2.2, 0)), 2.2, CYAN, false);
      addSolid(t.x, t.z, R + 0.3, foot - 1, foot + 1);
      const hung = quality.town < 1 ? 13 : 22;
      for (let k = 0; k < hung; k++) { // each winds down from the dome to a fine tip; some hold a drop of light
        const a = k * 2.4, r = 0.35 + (k % 5) * 0.62, long = 2.6 + (k * 7 % 5), drop = t.dome - 0.9 - (k % 3 ? long * 0.4 : 0.1), wide = 0.13 + (k * 5 % 4) * 0.045, n = 12;
        const at = h => polar(t, a + h * 0.7, r * (1.6 - 0.8 * h) + (0.1 + 0.12 * h) * Math.sin(h * 9 + k) + 0.05 * Math.sin(h * 21 + k * 2), foot + t.dome - 0.6 - h * drop);
        nook.rind.pole(Array.from({ length: n + 1 }, (_, i) => at(i / n)), Array.from({ length: n + 1 }, (_, i) => wide * (1.7 - 1.2 * Math.min(1, i / 3)) * (1 - i / n) ** 0.7 + 0.012), 7, WOOD, { grain: 0.32 });
        for (const h of [0.45, 0.62, 0.78]) { const p = at(h), b = a + k + h * 9; nook.rind.pole([0, 1, 2, 3].map(i => p.clone().add(vec(Math.cos(b) * 0.13 * i, -0.17 * i * i * 0.6, Math.sin(b) * 0.13 * i))), [0.035, 0.025, 0.014, 0.004], 5, WOOD, { grain: 0.32 }); }
        if (k % 3) { const p = at(1); nook.glow.at.makeTranslation(p.x, p.y - 0.05, p.z); nook.glow.lathe([[0.004, 0.07], [0.022, 0.01], [0.03, -0.03], [0.018, -0.055], [0.002, -0.062]], 8, [0.35, 1, 0.92]); nook.glow.at.identity(); nook.shine(p, 0.4, [0.08, 0.32, 0.3]); }
      }
      for (let k = 0; k < 9; k++) { const a = k / 9 * TAU + 0.2; if (t.doors.some(o => Math.cos(a - o.a) > 0.9)) continue; const p = polar(t, a, t.room - 0.15, foot - 0.05); k % 2 ? crystals(nook, p, vec(-Math.cos(a), 1.2, -Math.sin(a)).normalize(), 0.9 + (k % 3) * 0.35, CYAN) : [0.9, 0.6, 1.2].forEach((s, i) => mushroom(nook, p.clone().add(vec(-Math.cos(a) * 0.4 * i, 0, -Math.sin(a) * 0.4 * i + 0.3 * (i - 1))), s, GOLD)); addSolid(p.x, p.z, 0.7, foot - 1, foot + 1.5); }
      for (let k = 0; k < 7; k++) { const a = k / 7 * TAU; lampAt(nook.lantern(polar(t, a, 5.6, foot + 8), 0.22, 2.2 + (k % 3) * 0.8, 1.0)); }
    }
    finish(nook, t, materials, daylight(t), quality.town < 1 ? 38 : 60);
    lips(bark, t);
  }
  fallen(scene, tex, forest, finish, lampAt);
  emberShelves(scene, quality);
  const glow = gloamcaps(scene, quality), wishes = wishField(scene, quality);
  function lampAt(p) { lamps.push(p); }

  return {
    show(eye) { for (const d of details) d.group.visible = Math.hypot(eye.x - d.x, eye.z - d.z) < d.far && eye.y < d.y + 40; },
    update(dt, at) { glow(dt, at); wishes(dt, at); },
  };
}

/** Steps that wind up the inside of a tree, and the balcony they lead to. */
function winding(nook, t, bark, exit, lampAt) {
  const { timber, rnd } = nook, W = WIND, end = W.up / W.turn * TAU, foot = t.level, rise = q => foot - 0.1 + (W.up + 0.1) * Math.min(1, Math.max(0, q / end));
  const at = (q, r, h = 0) => polar(t, W.from + q, r, rise(q) + h), n = Math.round((end + W.landing) * 4.5 / 0.34);
  for (let i = 0; i < n; i++) {
    const a = i / n * (end + W.landing), b = (i + 0.93) / n * (end + W.landing), h = (rnd() - 0.5) * 0.015;
    timber.plank(at(b, W.in - 0.12, h), at(b, t.room + 0.35, h), at(a, t.room + 0.35, h), at(a, W.in - 0.12, h), 0.09, nook.tone(WOOD, 0.4));
  }
  const line = (r, h, from, to, step = 0.14) => Array.from({ length: Math.ceil((to - from) / step) + 1 }, (_, i, l) => at(mix(from, to, i / Math.ceil((to - from) / step)), r, h));
  timber.pole(line(W.in, -0.2, 0.2, end + W.landing), 0.12, 6, DARK);
  timber.pole(line(W.in, 1.0, 0.1, end + W.landing), 0.05, 6, PALE);
  timber.pole(line(W.in, 0.55, 0.1, end + W.landing), 0.025, 5, ROPE);
  for (let q = 0.1; q < end + W.landing; q += 0.36) timber.pole([at(q, W.in, -0.25), at(q, W.in, 1.02)], 0.04, 5, DARK);
  for (let q = 0.7; q < end; q += 0.92) { // brackets with lamps on the wall side, and little shelves of mushrooms
    const p = at(q, t.room - 0.12, 2.5), o = at(q, t.room - 0.6, 2.62);
    timber.pole([p, o], 0.035, 5, DARK);
    lampAt(nook.lantern(o, 0.13, 0.12, 0.8));
    const s = at(q + 0.42, t.room + 0.02, 1.2 + rnd() * 1.4);
    shelf(nook, s, vec(t.x - s.x, 0, t.z - s.z), 0.24 + rnd() * 0.14, VIOLET);
  }
  // What the stair winds round: threads of glass beads, from the dome down to a still pool.
  for (let k = 0; k < 13; k++) {
    const a = k * 2.4, r = 0.3 + 0.62 * Math.sqrt(k) * 0.75, top = foot + t.dome - 1.2, low = foot + 1.6 + (k * 5 % 7) * 0.8;
    timber.pole([polar(t, a, r, top), polar(t, a, r, low)], 0.008, 4, ROPE);
    for (let h = low; h < top - 1; h += 1.15 + (k % 3) * 0.3) { const p = polar(t, a, r, h), c = [CYAN, VIOLET, GOLD][(k + Math.round(h)) % 3]; nook.glow.at.makeTranslation(p.x, p.y, p.z); nook.glow.lathe([[0.01, -0.12], [0.075, 0], [0.01, 0.12]], 6, c.map(v => v * 0.75)); nook.glow.at.identity(); }
    if (k % 3 === 0) for (const h of [3, 8, 13, 17]) nook.shine(polar(t, a, r, foot + h), 0.8, k % 2 ? VIOLET : CYAN, false);
  }
  nook.stone.at.makeTranslation(t.x, 0, t.z); nook.glow.at.makeTranslation(t.x, 0, t.z);
  nook.glow.lathe([[1.46, foot + 0.2], [0.01, foot + 0.2]], 26, [0.16, 0.1, 0.4]);
  nook.stone.lathe([[1.62, foot - 0.4], [1.6, foot + 0.24], [1.45, foot + 0.24], [1.42, foot]], 24, [0.1, 0.1, 0.12]);
  nook.stone.at.identity(); nook.glow.at.identity();
  addPool(vec(t.x, foot + 1.2, t.z), 0.8);
  addSolid(t.x, t.z, 1.95, foot - 1, foot + 1);
  // The balcony.
  const o = t.doors[2], y = foot + W.up, c = Math.cos(o.a), s = Math.sin(o.a), put = (on, w, h = 0) => vec(t.x + c * on - s * w, y + h, t.z + s * on + c * w);
  for (let w = -3.6; w < 3.6; w += 0.29) timber.plank(put(Math.abs(w) < 1.3 ? 8 : 10, w, 0), put(Math.abs(w) < 1.3 ? 8 : 10, w + 0.27, 0), put(16.4 - 0.05 * w * w + rnd() * 0.1, w + 0.27, 0), put(16.4 - 0.05 * w * w, w, 0), 0.08, nook.tone(WOOD, 0.4));
  for (const w of [-2.4, 0, 2.4]) { timber.beam(put(9, w, -0.22), put(16.0, w, -0.22), 0.2, 0.24, DARK); timber.pole([put(9.4, w * 0.8, -4.6), put(12.6, w, -2.2), put(15.2, w, -0.3)], [0.24, 0.2, 0.14], 7, DARK); }
  const edge = [[11.2, -3.45], [13, -3.45], [14.6, -3.4], [15.75, -2.6], [16.15, -1.2], [16.2, 0], [16.15, 1.2], [15.75, 2.6], [14.6, 3.4], [13, 3.45], [11.2, 3.45]];
  for (const [on, w] of edge) timber.pole([put(on, w, -0.2), put(on, w, 1.14)], 0.055, 6, DARK);
  for (const [h, r] of [[1.08, 0.05], [0.72, 0.022], [0.38, 0.022]]) timber.pole(edge.map(([on, w]) => put(on, w, h)), r, 5, h > 1 ? PALE : ROPE);
  for (const w of [-3.3, 3.3]) { timber.pole([put(14.4, w, 0), put(14.4, w, 2.5), put(14.1, w * 0.85, 2.75)], 0.05, 6, DARK); lampAt(nook.lantern(put(14.1, w * 0.85, 2.75), 0.17, 0.2, 1.3)); addPool(put(14.1, w * 0.85, 2.4)); }
  // A spyglass on a stand, for whoever came all the way up.
  const eye = put(15.2, 0.9, 1.3);
  for (const k of [0, 1, 2]) timber.pole([eye.clone().add(vec(0, -0.1, 0)), eye.clone().add(vec(Math.cos(k * 2.09) * 0.36, -1.3, Math.sin(k * 2.09) * 0.36))], 0.025, 5, DARK);
  const aim = vec(c, 0.06, s);
  nook.brass.pole([-0.42, 0.05, 0.06, 0.42, 0.43, 0.62].map(d => eye.clone().addScaledVector(aim, d)), [0.035, 0.035, 0.05, 0.05, 0.065, 0.065], 12, [0.75, 0.5, 0.2]);
  addSolid(eye.x, eye.z, 0.3, y - 0.5, y + 1.3);
  const bench = put(12.6, -2.6, 0.45);
  timber.plank(put(11.7, -2.95, 0.45), put(11.7, -2.45, 0.45), put(13.7, -2.45, 0.45), put(13.7, -2.95, 0.45), 0.07, PALE);
  for (const on of [11.95, 13.45]) timber.beam(put(on, -2.7, 0), put(on, -2.7, 0.4), 0.36, 0.09, DARK);
  addSolid(bench.x, bench.z, 0.5, y - 0.5, y + 0.5);
}

/** The tree that fell: bark outside, a round tunnel inside, holes that let the light in. */
function fallen(scene, tex, forest, finish, lampAt) {
  const t = LOG, nook = new Nook(71), bark = new Kit(8), c = Math.cos(t.a), s = Math.sin(t.a), mid = t.level + t.in - t.sunk;
  const at = (on, a, r) => vec(t.x + c * on - s * Math.sin(a) * r, mid + Math.cos(a) * r, t.z + s * on + c * Math.sin(a) * r); // a: 0 is up
  const holes = [[-7, 0.5, 1.2], [0.5, -0.45, 1.5], [7.6, 0.35, 1.0]], open = (on, a) => holes.some(([o, b, r]) => Math.hypot(on - o, (a - b) * t.out) < r);
  const across = 72, along = 110, torn = (a, end) => end * (t.half + 0.9 * noise(a * 2.4 + 9, end * 3) + 0.5 * noise(a * 7, 5)), skin = (on, a) => t.out * (0.98 + 0.13 * noise(Math.cos(a) * 3 + 5, on * 0.12 + Math.sin(a) * 3) + 0.06 * noise(a * 9, on * 0.1));
  const tube = (kit, r, colour) => {
    const base = kit.count;
    for (let j = 0; j <= along; j++) for (let i = 0; i <= across; i++) {
      const a = (i / across - 0.5) * TAU, on = mix(torn(a, -1), torn(a, 1), j / along), q = r(on, a);
      kit.vertex(at(on, a, q), vec(-s * Math.sin(a), Math.cos(a), c * Math.sin(a)), i / across * 6, on / 3.4, colour);
    }
    for (let j = 0; j < along; j++) for (let i = 0; i < across; i++) {
      const a = ((i + 0.5) / across - 0.5) * TAU, on = mix(torn(a, -1), torn(a, 1), (j + 0.5) / along);
      if (open(on, a)) continue;
      const k = base + j * (across + 1) + i, l = k + across + 1;
      if (kit === bark) kit.index.push(k, k + 1, l, k + 1, l + 1, l); else kit.index.push(k, l, k + 1, k + 1, l, l + 1);
    }
  };
  tube(bark, skin, [1, 1, 1]);
  tube(nook.rind, (on, a) => t.in * (1 + 0.07 * noise(a * 4, on * 0.5)), [1.1, 0.84, 0.6]);
  const rim = (points, r, closed = false) => bark.pole(points, r, 7, [1, 1, 1], { closed, grain: 0.32 });
  for (const end of [-1, 1]) rim(Array.from({ length: 40 }, (_, i) => { const a = (i / 40 - 0.5) * TAU; return at(torn(a, end), a, (t.in + skin(torn(a, end), a)) / 2); }), 0.42, true);
  for (const [o, b, r] of holes) for (const q of [t.in + 0.06, (t.in + t.out) / 2, t.out]) { // the edges of the holes, healed over
    rim(Array.from({ length: 20 }, (_, i) => { const k = i / 20 * TAU, e = r * (1.12 + 0.12 * noise(k * 2.2, o)); return at(o + Math.cos(k) * e, b + Math.sin(k) * e / t.out, q); }), 0.3, true);
  }
  // The plate of its roots at one end, and broken boughs.
  for (let k = 0; k < 15; k++) { const a = k / 15 * TAU + 0.2, long = 2.2 + 2.4 * noise(k * 3.1, 7); if (Math.cos(a) < -0.6) continue; rim([at(-t.half + 0.8, a, 3.1), at(-t.half - 0.7, a + 0.05, 3.6 + long * 0.35), at(-t.half - 1.2 - noise(k, 3), a + 0.2, 3.4 + long)], [0.5, 0.28, 0.07]); }
  for (const [on, a, long] of [[4, 0.9, 3.2], [-3, -1.0, 2.6], [10, -0.6, 3.6]]) rim([at(on, a, 3.1), at(on + 0.7, a, 3.4 + long * 0.5), at(on + 1.8, a + 0.08, 3.4 + long)], [0.55, 0.38, 0.22]);
  for (let k = 0; k < 26; k++) { const on = (nook.rnd() - 0.5) * 24, side = nook.rnd() < 0.5 ? -1 : 1, up = 1.25 + nook.rnd() * 0.65, p = at(on, side * up, t.in * 0.99); shelf(nook, p, vec(s * side, 0, -c * side), 0.17 + nook.rnd() * 0.17, k % 3 ? CYAN : GOLD); if (k % 3 === 0) nook.shine(p, 0.4, k % 3 ? CYAN : GOLD, false); }
  for (const on of [-9.5, -3.4, 4, 10]) lampAt(nook.lantern(at(on, 0, t.in * 1.0), 0.16, 0.35, 0.9));
  const mesh = new THREE.Mesh(bark.geometry(), forest.bark);
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.matrixAutoUpdate = false;
  scene.add(mesh);
  finish(nook, t, nookMaterials(tex), (x, y, z) => { const on = Math.abs((x - t.x) * c + (z - t.z) * s), near = Math.min(...holes.map(([o]) => Math.abs((x - t.x) * c + (z - t.z) * s - o))); return 0.2 + 0.7 * smooth(t.half - 5, t.half, on) + 0.45 * smooth(3, 0.5, near); }, 60);
}

/** Mushrooms taller than a house, that light up as one walks among them. */
function gloamcaps(scene, quality) {
  const place = PLACES.gloam, rnd = random(404), near = { value: 0 }, kinds = [[1, 0.5, 0.2], [0.62, 1, 0], [0.8, 0.32, 0.45]].map(([wide, tall, droop]) => {
    const kit = new Kit(3), W = 0.62 * wide;
    kit.lathe([[0.17, -0.05], [0.12, 0.12], [0.085, 0.45], [0.09, 0.78], [0.12, 0.86]], 14, [0, 1, 0.55], { shade: h => 0.45 + h * 0.6 });
    kit.lathe([[0.12, 0.86], [W * 0.5, 0.86 - droop * 0.05], [W * 0.86, 0.8 - droop * 0.14], [W, 0.74 - droop * 0.2]], 40, [0, 1, 1], { inside: true, shade: (h, a) => 0.75 + 0.25 * Math.sign(Math.sin(a * 40)) });
    kit.lathe([[W, 0.74 - droop * 0.2], [W * 1.02, 0.78 - droop * 0.17], [W * 0.92, 0.88 - droop * 0.08], [W * 0.62, 0.98 + tall * 0.05], [W * 0.3, 1.05 + tall * 0.14], [0.005, 1.07 + tall * 0.2]], 30, [1, 0, 0]);
    return kit.geometry();
  });
  const m = patch(new THREE.MeshStandardMaterial({ roughness: 0.55, side: THREE.DoubleSide }), 'gloamcap', shader => {
    shader.uniforms.uNear = near;
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 color; varying vec3 vPart; varying vec3 vLocal; varying float vSeed;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvPart = color; vLocal = position; vSeed = fract(instanceMatrix[3].x * .37 + instanceMatrix[3].z * .71);');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vPart; varying vec3 vLocal; varying float vSeed; uniform float uTime, uDusk, uNear;\n${NOISE_GLSL}`)
      .replace('#include <color_fragment>', `
        vec3 hue = vSeed < .34 ? vec3(.2, .95, .85) : vSeed < .67 ? vec3(.68, .38, 1.) : vec3(1., .56, .2);
        float a = atan(vLocal.x, vLocal.z), r = length(vLocal.xz), spot = smoothstep(.62, .7, vnoise(vec2(a * 2.4 + vSeed * 40., r * 13.)));
        vec3 top = mix(hue * vec3(.34, .2, .3) + .03, hue * .2 + vec3(.5, .46, .4), spot) * (.6 + .6 * vnoise(vec2(a * 9., r * 5.)));
        diffuseColor.rgb = mix(vec3(.42, .37, .34) * (.6 + .5 * vnoise(vec2(a * 14., vLocal.y * 5.))), top, vPart.r);`)
      .replace('#include <emissivemap_fragment>', `
        float breath = .75 + .25 * sin(uTime * .8 + vSeed * 40.), rim = pow(1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.5);
        totalEmissiveRadiance += hue * (vPart.g * vPart.b * vPart.b * 1.25 + vPart.r * (spot * .35 + rim * .3)) * breath * mix(.5, 1., uDusk) * (.65 + .6 * uNear);`);
  });
  const sets = kinds.map(() => []), glows = [], put = (x, z, s, lean) => {
    const y = heightAt(x, z) - 0.05 * s, k = Math.floor(rnd() * 3);
    sets[k].push({ x, y, z, ry: rnd() * TAU, s, tilt: lean });
    if (s > 1) { addSolid(x, z, s * 0.14, -Infinity, y + s); glows.push([x, y + s * 0.72, z, s]); addPool(vec(x, y + s * 0.72, z), Math.min(1.2, s * 0.22)); }
  };
  for (let tries = 0, n = 0; tries < 900 && n < 30; tries++) { // the great ones first
    const a = rnd() * TAU, d = Math.sqrt(rnd()) * (place.r + 3), x = place.x + Math.cos(a) * d, z = place.z + Math.sin(a) * d, s = n < 9 ? 4.2 + rnd() * 3.4 : 1.4 + rnd() * 2.2;
    if (pathAt(x, z) < 0.9 + s * 0.16 || glows.some(g => Math.hypot(g[0] - x, g[2] - z) < (g[3] + s) * 0.3)) continue;
    put(x, z, s, (rnd() - 0.5) * 0.2);
    n++;
  }
  for (let k = 0; k < 150 * quality.plants + 60; k++) { const a = rnd() * TAU, d = Math.sqrt(rnd()) * (place.r + 6), x = place.x + Math.cos(a) * d, z = place.z + Math.sin(a) * d; if (pathAt(x, z) > 0.8) put(x, z, 0.2 + rnd() * 0.6, (rnd() - 0.5) * 0.5); }
  kinds.forEach((g, i) => scatter(scene, g, m, sets[i], { far: 130, cast: quality.plantShadows, cell: 60 }));
  return (dt, at) => { near.value += ((Math.hypot(at.x - place.x, at.z - place.z) < place.r + 3 ? 1 : 0) - near.value) * (1 - Math.exp(-1.1 * dt)); };
}

/** Shelves of fungus on the great trunks, wherever a way passes near: by night they show where to walk. */
function emberShelves(scene, quality) {
  const rnd = random(616), few = quality.plants < 1, kinds = [0, 1].map(k => { // half a plate, thick at the bark, with a glowing underside
    const kit = new Kit(3), n = few ? 12 : 30, at = (a, r, y) => vec(Math.cos(a) * r, y, Math.sin(a) * r * (0.82 + k * 0.2)), rim = a => 1 + 0.075 * Math.sin(a * (4 + k * 2) + k) + 0.03 * Math.sin(a * 9 + 1);
    const top = [[0.02, 0.3], [0.3, 0.28], [0.58, 0.215], [0.8, 0.13], [0.93, 0.06], [1, 0.0]], low = [[1, 0.0], [0.985, -0.035], [0.93, -0.055], [0.7, -0.085], [0.4, -0.15], [0.02, -0.3]];
    for (const [ring, part] of [[top, [1, 0, 0]], [low, [0, 1, 0]]]) kit.sheet((u, v) => { const a = (part[0] ? 1 - u : u) * Math.PI, f = v * 5, i = Math.min(4, Math.floor(f)), [r0, y0] = ring[i], [r1, y1] = ring[i + 1], q = f - i, r = mix(r0, r1, q); return at(a, r * mix(1, rim(a), r), mix(y0, y1, q) + 0.05 * Math.sin(a * 5 + k) * r * r + (part[0] ? Math.sin(r * 20) * 0.01 : 0)); }, n, few ? 5 : 10, part);
    return kit.geometry();
  });
  const m = patch(new THREE.MeshStandardMaterial({ roughness: 0.6, side: THREE.DoubleSide }), 'ember-shelf', shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 color; varying vec3 vPart; varying vec3 vLocal; varying float vSeed;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvPart = color; vLocal = position; vSeed = fract(instanceMatrix[3].x * .37 + instanceMatrix[3].y * .53 + instanceMatrix[3].z * .71);');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vPart; varying vec3 vLocal; varying float vSeed; uniform float uTime, uDusk;\n${NOISE_GLSL}`)
      .replace('#include <color_fragment>', `
        float r = length(vLocal.xz), a = atan(vLocal.z, vLocal.x), band = .5 + .5 * sin(r * 21. + vSeed * 9. + vnoise(vec2(a * 3., r * 4.)) * 3.);
        vec3 hue = mix(vec3(1., .5, .16), vec3(1., .68, .3), vSeed);
        diffuseColor.rgb = mix(vec3(.62, .42, .26) * (.8 + .2 * sin(a * 110. + 2. * sin(r * 5.)) * (1. - smoothstep(.4, 1.6, fwidth(a) * 110.))), mix(vec3(.3, .13, .06), vec3(.62, .36, .16), band) * (.7 + .5 * vnoise(vLocal.xz * 9.)) + vec3(.3, .22, .12) * smoothstep(.86, .97, r), vPart.r);`)
      .replace('#include <emissivemap_fragment>', `
        float gills = .74 + .26 * sin(a * 110. + 2. * sin(r * 5.)) * (1. - smoothstep(.4, 1.6, fwidth(a) * 110.)), edge = smoothstep(.72, 1., r);
        totalEmissiveRadiance += hue * (vPart.g * gills * (.55 + .5 * r) + vPart.r * edge * .5) * (.86 + .14 * sin(uTime * .7 + vSeed * 40.)) * mix(.22, 1.15, uDusk);`);
  });
  const sets = [[], []];
  for (const b of allBarks()) {
    const spots = [];
    for (let k = 0; k < 40; k++) { const a = k / 40 * TAU, r = b.skin(a, heightAt(b.x, b.z) + 1.5), x = b.x + Math.cos(a) * (r + 1), z = b.z + Math.sin(a) * (r + 1); spots.push([a, pathAt(x, z), heightAt(x, z)]); }
    spots.sort((p, q) => p[1] - q[1]);
    const taken = [];
    for (const [a, far, y] of spots) {
      if (far > 13 || y < 0.3 || taken.length >= 3 || taken.some(q => Math.abs(Math.atan2(Math.sin(a - q), Math.cos(a - q))) < 0.75)) continue;
      taken.push(a);
      const n = (few ? 5 : 8) + Math.floor(rnd() * 4), way = rnd() < 0.5 ? -1 : 1, high = 0.5 + rnd() * 0.7;
      for (let i = 0; i < n; i++) {
        const up = y + high + i * 0.42 + rnd() * 0.25, t = a + way * (i / n - 0.4) * 3.2 / b.r + (rnd() - 0.5) * 1.3 / b.r, s = (0.24 + rnd() ** 1.5 * 0.5) * (1.15 - i / n * 0.6), r = b.skin(t, up) - 0.05;
        sets[Math.floor(rnd() * 2)].push({ x: b.x + Math.cos(t) * r, y: up, z: b.z + Math.sin(t) * r, ry: Math.PI / 2 - t + (rnd() - 0.5) * 0.3, s });
      }
      const r = b.skin(a, y + 2) + 0.7, p = vec(b.x + Math.cos(a) * r, y + 1.9, b.z + Math.sin(a) * r);
      addPool(p, 0.75);
    }
  }
  kinds.forEach((g, i) => scatter(scene, g, m, sets[i], { far: few ? 90 : 140, cell: 60 }));
}

/** Paper wishes on threads, rising and sinking, with a still pool in the middle. */
function wishField(scene, quality) {
  const place = PLACES.wishes, rnd = random(505), near = { value: 0 }, count = quality.plants < 1 ? 90 : 170, items = [], threads = [];
  for (let tries = 0; tries < 4000 && items.length < count; tries++) {
    const a = rnd() * TAU, d = 2.8 + Math.sqrt(rnd()) * (place.r - 1), x = place.x + Math.cos(a) * d, z = place.z + Math.sin(a) * d, y = heightAt(x, z), h = 1.1 + rnd() ** 1.6 * 9, s = 0.16 + rnd() * 0.16;
    if (pathAt(x, z) < (h < 2.6 ? 1.3 : 0.3) || items.some(i => Math.hypot(i.x - x, i.y - y - h, i.z - z) < 0.7)) continue;
    items.push({ x, y: y + h, z, ry: rnd() * TAU, s });
    threads.push({ x, y: y - 0.05, z, s: 1, sy: h - s });
    if (items.length % 9 === 0) { lamps.push(vec(x, y + Math.min(h, 3), z)); addPool(vec(x, y + Math.min(h, 3.2), z), 0.8); }
  }
  const drift = `{ float seed = instanceMatrix[3].x * 1.7 + instanceMatrix[3].z * 2.3; vec2 way = sway(instanceMatrix[3].xz, .3); LIFT }`;
  const kit = new Kit(4);
  kit.lathe([[0.55, -1.15], [0.95, -0.55], [1.05, 0.15], [0.8, 0.85], [0.35, 1.2]], 14, [1, 0.8, 0.56], { shade: h => 1.1 - 0.35 * (h + 0.4) ** 2 });
  kit.lathe([[0.5, -1.2], [0.6, -1.12], [0.55, -1.04]], 12, [0.2, 0.12, 0.08]);
  const paper = patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, side: THREE.DoubleSide }), 'wish', shader => {
    shader.uniforms.uNear = near;
    shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>\n${SWAY_GLSL}\nvarying float vSeed; varying float vUpon;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${drift.replace('LIFT', 'vSeed = fract(seed * .13); vUpon = position.y; float size = length(instanceMatrix[0].xyz); transformed.xz += way / size; transformed.y += sin(uTime * .5 + seed) * .12 / size;')}`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vSeed; varying float vUpon; uniform float uTime, uDusk, uNear;')
      .replace('#include <emissivemap_fragment>', `
        vec3 hue = vSeed < .55 ? vec3(1., .5, .16) : vSeed < .72 ? vec3(1., .32, .24) : vSeed < .88 ? vec3(1., .76, .38) : vec3(.36, .72, 1.);
        totalEmissiveRadiance += hue * hue * vColor.rgb * (.4 + .45 * smoothstep(1.2, -.9, vUpon)) * (.9 + .1 * sin(uTime * 3. + vSeed * 90.)) * mix(.45, .95, uDusk) * (.75 + .45 * uNear);`);
  });
  scatter(scene, kit.geometry(), paper, items, { far: 170, cell: 60, receive: false });
  const thread = patch(new THREE.MeshStandardMaterial({ color: 0x6a5a44, roughness: 1 }), 'wish-thread', shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>\n${SWAY_GLSL}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${drift.replace('LIFT', 'transformed.xz += way * position.y; transformed.y += position.y * sin(uTime * .5 + seed) * .12 / length(instanceMatrix[1].xyz);')}`);
  });
  scatter(scene, new THREE.CylinderGeometry(0.006, 0.006, 1, 4, 1, true).translate(0, 0.5, 0), thread, threads, { far: 45, cell: 60, receive: false });
  const halo = new THREE.BufferGeometry();
  halo.setAttribute('position', new THREE.Float32BufferAttribute(items.flatMap(i => [i.x, i.y, i.z]), 3));
  const soft = new THREE.PointsMaterial({ map: glowTexture(), size: 2.2, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  byHour(k => { soft.color.setRGB(1, 0.5, 0.19).multiplyScalar(0.16 + 0.2 * k); });
  scene.add(new THREE.Points(halo, soft));

  // The pool: a bowl of old stone with the sky in it.
  const bowl = new Kit(5), y = heightAt(place.x, place.z), stone = [0.17, 0.18, 0.14];
  bowl.at.makeTranslation(place.x, y, place.z);
  bowl.lathe([[1.62, -0.3], [1.58, 0.36], [1.35, 0.38], [1.3, 0.1]], 28, stone);
  const basin = new THREE.Mesh(bowl.geometry(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 }));
  basin.castShadow = basin.receiveShadow = true;
  const sky = new THREE.Mesh(new THREE.CircleGeometry(1.33, 32).rotateX(-Math.PI / 2).translate(place.x, y + 0.36, place.z), new THREE.MeshStandardMaterial({ color: 0x0d2a30, roughness: 0.04, metalness: 0.6, emissive: 0x1a7f86, emissiveIntensity: 0.35, envMapIntensity: 1.6 }));
  scene.add(basin, sky);
  addSolid(place.x, place.z, 1.95, -Infinity, y + 0.9);
  return (dt, at) => { near.value += ((Math.hypot(at.x - place.x, at.z - place.z) < place.r + 2 ? 1 : 0) - near.value) * (1 - Math.exp(-1.1 * dt)); };
}
