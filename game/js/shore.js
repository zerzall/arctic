// What grows where the land meets the water: bulrushes, flag irises and lily pads, near ones in full and far ones as plainer
// shapes, so that a bank across the river is as green as the one she stands on.
import * as THREE from 'three';
import { PLACES, fbm, heightAt, mix, pathAt, random, riverAt, slopeAt, smooth, solidsNear } from './world.js';
import { NOISE_GLSL, patch } from './shading.js';
import { leafy } from './plants.js';
import { scatter } from './scatter.js';

const TAU = Math.PI * 2;

class Stems {
  constructor() { this.p = []; this.n = []; this.c = []; this.uv = []; this.i = []; }
  point(x, y, z, n, c, u = 0, v = 0) { this.p.push(x, y, z); this.n.push(...n); this.c.push(...c); this.uv.push(u, v); return this.p.length / 3 - 1; }
  /** A long leaf from (x, z) that leans out along the angle a and bends over; its flat side is turned by `face`. */
  blade(x, z, a, { tall, lean, wide, steps = 3, face = a + TAU / 4, low, high, foot = 0, widest = 0.25 }) {
    const cx = Math.cos(a), cz = Math.sin(a), fx = Math.cos(face), fz = Math.sin(face), first = this.p.length / 3;
    for (let k = 0; k <= steps; k++) {
      const s = k / steps, out = lean * s * s, w = wide * (s < widest ? mix(0.7, 1, s / widest) : 1 - ((s - widest) / (1 - widest)) ** 2), c = low.map((v, i) => mix(v, high[i], s));
      const y = foot + tall * (s - 0.22 * lean / tall * s * s);
      for (const side of k === steps ? [0] : [-1, 1]) this.point(x + cx * out + fx * w * side, y, z + cz * out + fz * w * side, [cx * 0.5 + fx * side * 0.3, 0.85, cz * 0.5 + fz * side * 0.3], c);
      if (k === steps) this.i.push(first + k * 2 - 2, first + k * 2 - 1, first + k * 2); else if (k) { const q = first + k * 2; this.i.push(q - 2, q - 1, q + 1, q - 2, q + 1, q); }
    }
  }
  /** Something round about a line from `from` to `to`: rings of [how far along, how thick]. */
  round(from, to, rings, sides, colour) {
    const first = this.p.length / 3;
    rings.forEach(([s, r], j) => { for (let k = 0; k <= sides; k++) {
      const a = k / sides * TAU, c = Math.cos(a), d = Math.sin(a);
      this.point(mix(from[0], to[0], s) + c * r, mix(from[1], to[1], s), mix(from[2], to[2], s) + d * r, [c, 0.25, d], colour);
      if (j && k < sides) { const q = first + j * (sides + 1) + k, u = q - sides - 1; this.i.push(u, q, u + 1, u + 1, q, q + 1); }
    } });
  }
  /** A petal from the middle `m` along the angle a: up says how steeply it starts, over how far it falls back. */
  petal(m, a, { long, wide, up, over, base, tip, edge = tip }) {
    const cx = Math.cos(a), cz = Math.sin(a), first = this.p.length / 3, n = 4; let out = 0.004, y = 0;
    for (let k = 0; k <= n; k++) {
      const s = k / n, turn = up - over * s, w = wide * Math.sin(Math.PI * Math.min(1, 0.12 + s * 0.88)) ** 0.7, c = base.map((v, i) => mix(v, tip[i], smooth(0.1, 0.55, s)));
      for (const side of [-1, 0, 1]) this.point(m[0] + cx * out - cz * w * side, m[1] + y + Math.abs(side) * w * 0.25, m[2] + cz * out + cx * w * side, [-cx * Math.sin(turn) * 0.6 - cz * side * 0.3, 0.7, -cz * Math.sin(turn) * 0.6 + cx * side * 0.3], side ? c.map((v, i) => mix(v, edge[i], 0.5)) : c, 2, s);
      if (k) for (const q of [0, 1]) { const o = first + k * 3 + q, u = o - 3; this.i.push(u, u + 1, o, u + 1, o + 1, o); }
      out += Math.cos(turn) * long / n; y += Math.sin(turn) * long / n;
    }
  }
  /** A water lily's petal, hollow like a spoon: broad in the middle, with a small point, and shaded deep in the cup. */
  spoon(m, a, { long, wide, up, over, deep, heart, body, tip }) {
    const cx = Math.cos(a), cz = Math.sin(a), first = this.p.length / 3, n = 6; let out = 0.006, y = 0;
    for (let k = 0; k <= n; k++) {
      const s = k / n, turn = up - over * s, si = Math.sin(turn), co = Math.cos(turn), w = wide * Math.max(k === n ? 0.05 : 0, Math.sin(Math.PI * (0.1 + 0.9 * s ** 1.25)) ** 0.62), shade = mix(1 - deep, 1, smooth(0.05, 0.5, s));
      for (const side of [-1, -0.5, 0, 0.5, 1]) {
        const lift = w * 0.42 * side * side, c = heart.map((v, i) => mix(mix(v, body[i], smooth(0, 0.3, s)), tip[i], smooth(0.35, 1, s) * (0.7 + 0.3 * side * side)) * shade * (side ? 1 : 0.94));
        this.point(m[0] + cx * (out - si * lift) - cz * w * side, m[1] + y + co * lift, m[2] + cz * (out - si * lift) + cx * w * side, [-cx * si + cz * side * 0.62, co, -cz * si - cx * side * 0.62], c, 2, s);
      }
      if (k) for (let q = 0; q < 4; q++) { const o = first + k * 5 + q, u = o - 5; this.i.push(u, u + 1, o, u + 1, o + 1, o); }
      out += co * long / n; y += si * long / n;
    }
  }
  /** A flower too small to be looked at petal by petal. */
  bloom(m, a, long, wide, up, c) {
    const cx = Math.cos(a), cz = Math.sin(a), n = [-cx * 0.4, 0.85, -cz * 0.4], q = this.point(...m, n, c.map(v => v * 0.55), 2, 0);
    for (const side of [-1, 1]) this.point(m[0] + cx * long * 0.6 - cz * wide * side, m[1] + long * 0.6 * up, m[2] + cz * long * 0.6 + cx * wide * side, n, c, 2, 0.6);
    this.point(m[0] + cx * long, m[1] + long * up * 0.7, m[2] + cz * long, n, c, 2, 1);
    this.i.push(q, q + 1, q + 2, q + 2, q + 1, q + 3);
  }
  geometry() {
    const g = new THREE.BufferGeometry().setIndex(this.i);
    for (const [name, list, n] of [['position', this.p, 3], ['normal', this.n, 3], ['color', this.c, 3], ['uv', this.uv, 2]]) g.setAttribute(name, new THREE.Float32BufferAttribute(list, n));
    return g;
  }
}

/** Bulrushes: grey-green blades as tall as she is, with brown heads among them. */
function rushes(seed, full) {
  const rnd = random(seed), o = new Stems();
  for (let b = 0; b < (full ? 17 : 8); b++) {
    const a = rnd() * TAU, d = Math.sqrt(rnd()) * 0.34, dry = rnd() < 0.2, t = 0.8 + rnd() * 0.35;
    o.blade(Math.cos(a) * d, Math.sin(a) * d, a + (rnd() - 0.5), { tall: 1.05 + rnd() * 0.85, lean: 0.08 + rnd() ** 2 * 0.75, wide: (full ? 0.011 : 0.028) + rnd() * 0.007, steps: full ? 5 : 3, face: rnd() * TAU, low: [0.05 * t, 0.075 * t, 0.028 * t], high: dry ? [0.3 * t, 0.23 * t, 0.09 * t] : [0.15 * t, 0.23 * t, 0.075 * t] });
  }
  for (let b = 0; b < (full ? 4 : 2); b++) {
    const a = rnd() * TAU, d = rnd() * 0.26, tall = 1.45 + rnd() * 0.5, lean = 0.05 + rnd() * 0.12, foot = [Math.cos(a) * d, 0, Math.sin(a) * d], top = [Math.cos(a) * (d + lean), tall, Math.sin(a) * (d + lean)], at = s => foot.map((v, i) => mix(v, top[i], s)), h = (0.15 + rnd() * 0.06) / tall, r = full ? 0.0165 : 0.026;
    o.round(foot, top, [[0, 0.0055], [1 - h, 0.0045]], 3, [0.12, 0.17, 0.06]);
    o.round(at(1 - h), top, [[0, 0.004], [0.05, r * 0.85], [0.5, r], [0.94, r * 0.88], [1, 0.003]], full ? 8 : 4, [0.13, 0.058, 0.024]);
    if (full) o.round(at(1), at(1 + 0.09), [[0, 0.004], [0.8, 0.0035], [1, 0.0005]], 3, [0.36, 0.27, 0.11]);
  }
  return o.geometry();
}

/** Flag irises: a fan of sword leaves, and flowers whose outer petals hang over. */
function irises(seed, full, hue) {
  const rnd = random(seed), o = new Stems(), spin = rnd() * TAU, pale = hue.map(v => Math.min(1, v * 1.35 + 0.08)), gold = [0.95, 0.62, 0.06];
  for (let b = 0; b < (full ? 13 : 7); b++) {
    const a = spin + (rnd() < 0.5 ? 0 : Math.PI) + (rnd() - 0.5) * 1.5, d = rnd() * 0.16, t = 0.85 + rnd() * 0.3;
    o.blade(Math.cos(a) * d, Math.sin(a) * d, a, { tall: 0.55 + rnd() * 0.4, lean: 0.06 + rnd() * 0.28, wide: full ? 0.017 : 0.03, steps: full ? 5 : 2, face: spin + (rnd() - 0.5) * 0.8, low: [0.05 * t, 0.1 * t, 0.04 * t], high: [0.12 * t, 0.24 * t, 0.085 * t], widest: 0.4 });
  }
  for (let b = 0; b < (full ? 4 : 3); b++) {
    const a = rnd() * TAU, d = 0.04 + rnd() * 0.12, tall = 0.72 + rnd() * 0.3, top = [Math.cos(a) * (d + 0.05), tall, Math.sin(a) * (d + 0.05)], turn = rnd() * TAU, k = full ? 1 : 1.35;
    o.round([Math.cos(a) * d, 0, Math.sin(a) * d], top, [[0, 0.006], [1, 0.005]], 3, [0.09, 0.17, 0.06]);
    for (let i = 0; i < 3; i++) {
      o.petal(top, turn + i / 3 * TAU, { long: 0.1 * k, wide: 0.03 * k, up: 0.75, over: 2.1, base: gold, tip: hue, edge: hue.map(v => v * 0.8) });
      if (full) o.petal(top, turn + (i + 0.5) / 3 * TAU, { long: 0.075, wide: 0.017, up: 1.35, over: 0.1, base: hue, tip: pale });
    }
  }
  return o.geometry();
}

/** Flowers of a wet bank, as high as her waist or higher: spires set round with small blooms, or loose creamy plumes. */
function spires(seed, full, hue, plume) {
  const rnd = random(seed), o = new Stems(), many = full ? 7 : 5;
  for (let b = 0; b < many; b++) {
    const a = b / many * TAU + rnd(), d = 0.08 + rnd() * 0.2, tall = 0.75 + rnd() * 0.5, lean = 0.06 + rnd() * 0.18, foot = [Math.cos(a) * d, 0, Math.sin(a) * d], top = [Math.cos(a) * (d + lean), tall, Math.sin(a) * (d + lean)], at = s => foot.map((v, i) => mix(v, top[i], i === 1 ? s : s * s)), t = 0.8 + rnd() * 0.4;
    for (let k = 0; k < 3; k++) o.round(at(k / 3), at((k + 1) / 3), [[0, 0.007 - k * 0.0015], [1, 0.0055 - k * 0.0015]], 3, [0.12 * t, 0.12 * t, 0.045]);
    for (let k = 0; k < (full ? 9 : 4); k++) { // leaves, in pairs that take turns, smaller towards the top
      const h = 0.08 + k / (full ? 9 : 4) * 0.56, p = at(h), q = k * 1.57 + a, size = (0.2 - 0.12 * h) * (full ? 1 : 1.5);
      for (const s of [0, Math.PI]) o.petal(p, q + s, { long: size, wide: size * 0.14, up: 0.55, over: 0.9, base: [0.055 * t, 0.12 * t, 0.04], tip: [0.1 * t, 0.21 * t, 0.06 * t] });
    }
    const from = plume ? 0.78 : 0.55;
    if (!full) { o.round(at(from), at(1.06), plume ? [[0, 0.01], [0.4, 0.062], [0.7, 0.04], [1, 0.006]] : [[0, 0.02], [0.2, 0.034], [0.7, 0.022], [1, 0.004]], 5, plume ? hue.map(v => v * 0.62) : hue); continue; }
    for (let k = 0, n = plume ? 84 : 58; k < n; k++) {
      const s = k / n, p = at(mix(from, 1.05, s)), q = k * 2.39996 + rnd() * 0.4, shade = 0.72 + rnd() * 0.45, out = plume ? 0.006 + 0.075 * Math.sin(Math.PI * Math.min(1, 0.12 + s * 0.84)) * Math.sqrt(rnd()) : 0.004;
      o.bloom([p[0] + Math.cos(q) * out, p[1] + (plume ? out * 0.7 + rnd() * 0.012 : 0), p[2] + Math.sin(q) * out], q, plume ? 0.014 + rnd() * 0.006 : mix(0.042, 0.014, s), plume ? 0.008 : mix(0.014, 0.006, s), 0.35 + rnd() * 0.5, hue.map(v => v * shade));
    }
  }
  return o.geometry();
}

/** A raft of lily pads, notched and a little turned up at the rim, with one or two flowers. */
function lilies(seed, full, hue) {
  const rnd = random(seed), o = new Stems(), many = full ? 9 : 6, m = full ? 52 : 10, taken = [];
  for (let k = 0, tries = 0; k < many && tries < 90; tries++) {
    const s = 0.15 + rnd() ** 1.5 * 0.2, a = rnd() * TAU, d = Math.sqrt(rnd()) * 0.95, x = Math.cos(a) * d, z = Math.sin(a) * d;
    if (taken.some(t => Math.hypot(t[0] - x, t[1] - z) < (t[2] + s) * 1.01)) continue;
    taken.push([x, z, s]); k++;
    const turn = rnd() * TAU, lift = 0.004 * k, t = 0.75 + rnd() * 0.5, old = rnd() < 0.2, c = old ? [0.125 * t, 0.115 * t, 0.028] : [0.044 * t, 0.12 * t, 0.034 * t], wave = rnd() * 9;
    const mid = o.point(x, lift, z, [0, 1, 0], c.map(v => v * 1.5), 0, 0), first = mid + 1;
    for (const [r, up] of [[0.88, 0], [1, 1]]) for (let i = 0; i <= m; i++) {
      const q = turn + 0.17 + i / m * (TAU - 0.34), e = s * r * (1 + 0.02 * Math.sin(q * 5 + wave) + 0.008 * Math.sin(q * 13 - wave)) * (1 - 0.07 * Math.exp(-(((i < m / 2 ? i : m - i) / m * 22) ** 2))), cx = Math.cos(q), cz = Math.sin(q);
      o.point(x + cx * e, lift + up * (0.009 + 0.008 * Math.sin(q * 3 + wave) + 0.004 * Math.sin(q * 7 + wave * 2)), z + cz * e, [-cx * up * 0.5, 1, -cz * up * 0.5], up ? [c[0] * 1.5 + 0.03, c[1] * 0.95, c[2]] : c, cx * r, cz * r);
    }
    for (let i = 0; i < m; i++) { const u = first + i, w = u + m + 1; o.i.push(mid, u + 1, u, u, u + 1, w, u + 1, w + 1, w); }
  }
  for (let b = 0; b < (rnd() < 0.5 ? 1 : 2); b++) {
    const t = taken[b * 3 + 1] || taken[0], a = rnd() * TAU, at = [t[0] + Math.cos(a) * t[2] * 0.95, 0.03, t[1] + Math.sin(a) * t[2] * 0.95], turn = rnd() * TAU, pale = hue.map(v => Math.min(1, v * 0.4 + 0.6));
    if (full) [[8, 0.125, 0.027, 0.2, 0.1], [8, 0.115, 0.026, 0.55, 0.25], [7, 0.097, 0.023, 0.85, 0.4], [6, 0.075, 0.018, 1.1, 0.5]].forEach(([count, long, wide, up, deep], row) => { for (let i = 0; i < count; i++) {
      const own = Math.sin(i * 12.9 + row * 4.7 + seed); // no two alike
      o.spoon([at[0], at[1] + row * 0.003, at[2]], turn + (row % 2) * Math.PI / count + row * 0.21 + (i + own * 0.09) / count * TAU, { long: long * (1 + own * 0.06), wide, up: up + own * 0.07, over: -0.55, deep, heart: [0.72, 0.66, 0.3], body: pale, tip: hue });
    } });
    else for (const [count, long, wide, up] of [[7, 0.13, 0.034, 0.5], [5, 0.1, 0.028, 1.1]]) for (let i = 0; i < count; i++) o.petal(at, turn + up * 2 + i / count * TAU, { long, wide, up, over: -0.5, base: pale, tip: hue });
    for (let i = 0; i < (full ? 22 : 0); i++) { const q = i * 2.4, e = Math.sqrt(i / 22); o.bloom([at[0] + Math.cos(q) * e * 0.014, at[1] + 0.014, at[2] + Math.sin(q) * e * 0.014], q, 0.014 + e * 0.01, 0.0035, 2.6 - e * 1.1, [1, 0.62, 0.08]); }
  }
  return o.geometry();
}

export function addShore(scene, quality) {
  const rnd = random(8123), fine = quality.plants >= 1, step = fine ? 1.5 : 1.9, stands = [[], [], []], flags = [[], []], rafts = [[], []], tallOnes = [[], []];
  for (let x0 = -184; x0 < 184; x0 += step) for (let z0 = -128; z0 < 184; z0 += step) {
    const x = x0 + rnd() * step, z = z0 + rnd() * step, pick = rnd(), size = rnd(), turn = rnd(), hue = rnd(), h = heightAt(x, z);
    if (h < -1.5 || h > 2.6) continue;
    const river = riverAt(x, z).d;
    if (river > 20 || pathAt(x, z) < 2.6 || Math.hypot(x - PLACES.landing.x, z - PLACES.landing.z) < 9 || solidsNear(x, z).some(s => Math.hypot(s.x - x, s.z - z) < s.r + 0.45)) continue;
    const tall = fbm(x * 0.075 + 31, z * 0.075 + 8, 2), bloom = fbm(x * 0.09 + 71, z * 0.09, 2), calm = fbm(x * 0.06 + 11, z * 0.06 + 90, 2);
    if (h > -0.42 && h < 0.14 && slopeAt(x, z) < 1.1 && pick < smooth(0.47, 0.56, tall) * 0.92) stands[Math.floor(turn * 3)].push({ x, y: h - 0.04, z, ry: hue * TAU, s: 0.72 + size * 0.5, sy: (0.72 + size * 0.5) * (0.85 + turn * 0.3), colour: new THREE.Color().setHSL(0.19 + hue * 0.08, 0.25, 0.62 + size * 0.16) });
    else if (h > -0.12 && h < 0.7 && pick < smooth(0.5, 0.6, bloom) * 0.75) flags[bloom + (hue - 0.5) * 0.08 > 0.6 ? 1 : 0].push({ x, y: h - 0.03, z, ry: hue * TAU, s: 0.85 + size * 0.4, colour: new THREE.Color().setScalar(0.85 + turn * 0.3) });
    else if (h > 0.2 && slopeAt(x, z) < 1 && pick < smooth(0.42, 0.58, fbm(x * 0.065 + 140, z * 0.065 + 20, 2)) * 0.42) tallOnes[fbm(x * 0.04, z * 0.04 + 60, 2) + (hue - 0.5) * 0.2 > 0.5 ? 0 : 1].push({ x, y: h - 0.04, z, ry: hue * TAU, s: 0.75 + size * 0.5, colour: new THREE.Color().setScalar(0.82 + turn * 0.3) });
    else if (h < -0.3 && h > -1.35 && pick < smooth(0.5, 0.62, calm) * 0.6) rafts[turn < 0.6 ? 0 : 1].push({ x, y: 0.03 + size * 0.004, z, ry: hue * TAU, s: 0.8 + size * 0.6, colour: new THREE.Color().setScalar(0.82 + turn * 0.3) });
  }
  const material = leafy({}, 'reeds', 1.2);
  material.vertexColors = true;
  const near = fine ? 70 : 34, far = fine ? 190 : 120, both = (make, list, m, cast = false) => { if (!list.length) return; scatter(scene, make(true), m, list, { far: near, cast }); scatter(scene, make(false), m, list, { past: near, far }); };
  stands.forEach((list, i) => both(full => rushes(51 + i, full), list, material, quality.plantShadows));
  flags.forEach((list, i) => both(full => irises(61 + i, full, i ? [0.9, 0.6, 0.05] : [0.2, 0.13, 0.62]), list, material));
  tallOnes.forEach((list, i) => both(full => spires(81 + i, full, i ? [0.86, 0.8, 0.6] : [0.6, 0.12, 0.42], i > 0), list, material));
  // No raft lies on top of another.
  const placed = [];
  for (let i = 0; i < rafts.length; i++) rafts[i] = rafts[i].filter(a => { if (placed.some(b => Math.hypot(a.x - b.x, a.z - b.z) < (a.s + b.s) * 0.98)) return false; placed.push(a); return true; });
  // Pads ride on the water: they rock a little, and shine where the light slides over them.
  const float = patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, side: THREE.DoubleSide, envMapIntensity: 0.8 }), 'river-lily', shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vPad, vSpot; uniform float uTime;').replace('#include <begin_vertex>', `#include <begin_vertex>
      vPad = uv; vSpot = position.xz * 13. + instanceMatrix[3].xz * 3.; { vec2 at = instanceMatrix[3].xz + position.xz; transformed.y += .006 * sin(uTime * .9 + at.x * 2.1 + at.y * 1.7) + .004 * sin(uTime * 1.6 + at.x * 3.7 - at.y * 2.9); }`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec2 vPad, vSpot; ${NOISE_GLSL}`).replace('#include <color_fragment>', `#include <color_fragment>
      if (vPad.x < 1.5) { // veins that run out from the stem and fork on the way
        float r = length(vPad), a = atan(vPad.y, vPad.x) * 2.2282, w = fwidth(r) * 3.6 / max(r, .05), one = abs(fract(a) - .5) * 2., two = abs(fract(a + .5 + .22 * (r - .5) * sign(fract(a) - .5)) - .5) * 2.;
        float rib = smoothstep(.09 + w, 0., 1. - one) + .7 * smoothstep(.07 + w, 0., 1. - two) * smoothstep(.35, .5, r); diffuseColor.rgb *= 1. + .42 * rib * smoothstep(1.02, .4, r) * smoothstep(.8, .25, w); diffuseColor.rgb *= .88 + .24 * smoothstep(0., .25, r);
        // Each is a little mottled, pale at its heart, and rusts from the rim inwards; here and there a brown spot.
        vec2 q = vSpot; float blot = vnoise(q) * .6 + vnoise(q * 3.3 + 7.) * .4, speck = smoothstep(.8, .9, vnoise(q * 4.7 + 31.)) * smoothstep(.25, .1, w);
        diffuseColor.rgb *= mix(vec3(.62, .74, .66), vec3(1.3, 1.16, .92), smoothstep(.25, .75, blot)); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.9, 1.45, 1.5) + .012, smoothstep(.2, .02, r) * .7);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.17, .062, .03), smoothstep(.86, 1.02, r + (blot - .5) * .22) * .6); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.075, .045, .022), speck * .75); }`);
  });
  rafts.forEach((list, i) => both(full => lilies(71 + i, full, i ? [0.92, 0.9, 0.82] : [0.88, 0.3, 0.5]), list, float));
  return { stands: stands.flat().length, flags: flags.flat().length, rafts: rafts.flat().length, tall: tallOnes.flat().length };
}
