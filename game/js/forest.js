// Lanternwoods: colossal pale trees with buttress roots, hanging vines and glowing seed pods.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { FALLS, HALF, PLACES, addHump, addSolid, clamp, fbm, heightAt, heightWas, mix, noise, pathAt, pathWas, random, riverAt, riverWas, slopeAt, slopeWas, smooth, solidsNear, trailAt } from './world.js';
import { LIBRARY, LOG, MOTHER, OLD, RISE } from './old.js';
import { MOON, RUIN } from './secrets.js';
import { LEDGE, ROCK } from './deep.js';
import { HOUSES, LIFT, MAST, PATIO, TREES, TRUNK, crowdsTown, trunkRadius } from './decks.js';
import { plate, plateSkin } from './shelves.js';
import { CLOSE_GLSL, HER_GLSL, NOISE_GLSL, closeNormals, SUN, SWAY_GLSL, byHour, patch, time } from './shading.js';
import { barkShade, leafShade } from './light.js';
import { addIvy } from './ivy.js';
import { from, scatter, scatterNear, scatterTrees, watch } from './scatter.js';
import { HEIGHT_GLSL, ground } from './terrain.js';

const TAU = Math.PI * 2;
const vec = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const BARK = 3.4; // metres to one repeat of the bark

/** A tube with bark coordinates measured in metres. */
let simple = false; // while this is set, trees are built from as few faces as will do from far off
/** `gnarled` gives it swellings and strands of its own, as a root has. */
export function limb(points, radii, sides, gnarled = 0) {
  if (simple) { sides = Math.min(sides, 4); if (points.length > 4) { const keep = (_, i, l) => i % 2 === 0 || i === l.length - 1; points = points.filter(keep); radii = radii.filter(keep); } }
  const position = [], uv = [], index = [], n = points.length;
  const axis = new THREE.Vector3(), u = new THREE.Vector3(), w = new THREE.Vector3(), p = new THREE.Vector3();
  const around = Math.max(1, Math.round(radii[0] * TAU / BARK));
  let along = 0;
  for (let i = 0; i < n; i++) {
    axis.subVectors(points[Math.min(n - 1, i + 1)], points[Math.max(0, i - 1)]).normalize();
    // The ring follows the bend of the limb: measured against a fixed direction it would twist over wherever the limb runs that way.
    if (!i) u.crossVectors(axis, p.set(0.13, 0.2, 0.97)); else u.addScaledVector(axis, -u.dot(axis));
    if (u.lengthSq() < 0.01) u.crossVectors(axis, p.set(0.8, 0.55, -0.2));
    u.normalize();
    w.crossVectors(axis, u);
    if (i) along += points[i].distanceTo(points[i - 1]);
    for (let k = 0; k <= sides; k++) {
      const a = k / sides * TAU;
      const c = Math.cos(a), d = Math.sin(a), r = radii[i] * (gnarled && i ? 1 + gnarled * (1.5 * (noise(c * 1.1 + points[0].x, d * 1.1 + along * 0.9) - 0.5) + 0.55 * Math.sin(a * 3 + along * 0.8 + points[0].z) + 0.7 * (noise(points[0].z, along * 1.3) - 0.5)) : 1);
      p.copy(points[i]).addScaledVector(u, c * r).addScaledVector(w, d * r);
      position.push(p.x, p.y, p.z);
      uv.push(k / sides * around, along / BARK);
    }
  }
  for (let i = 0; i < n - 1; i++) {
    for (let k = 0; k < sides; k++) {
      const a = i * (sides + 1) + k, b = a + sides + 1;
      index.push(a, a + 1, b, a + 1, b + 1, b);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

/**
 * One tree. The trunk has buttresses that run out into roots; boughs carry side
 * branches, and those carry plates of leaves with vines hanging from them.
 * All heights and reaches are in metres for a tree of scale 1.
 */
/** The bark of each great trunk that stands on the ground, as it is seen: how far it reaches at an angle and a height. */
const barks = [];
const barkOf = (tree, at, r, top = Infinity) => barks.push({ x: at.x, z: at.z, r, top, skin: (a, y) => { const p = tree.on(a + at.ry, Math.max(0, (y - at.y) / (at.sy || at.s))); return Math.hypot(p.x, p.z) * at.s; } });
export const allBarks = () => barks;
/** How far out the bark of a tree at `at` is really seen: its foot follows the ground, as in barkMaterial, and is drawn in where that falls away. */
const settled = (tree, at) => {
  const here = heightAt(at.x, at.z), c = Math.cos, d = Math.sin;
  return (a, y) => {
    let own = y - at.y, q = tree.drawn(a, Math.max(0, own));
    if (own > 9 || Math.abs(at.y - here) >= 3) return q;
    for (let i = 0; i < 2; i++) {
      const hug = 1 - smooth(0, 7, own), drop = Math.max(here - heightAt(at.x + c(a) * q, at.z + d(a) * q) - 0.8, 0), out = tree.drawn(a, Math.max(0, own)) * (1 - 0.62 * hug * drop / (drop + 3));
      own = y - at.y - Math.min(2.5, Math.max(-9, heightAt(at.x + c(a) * out, at.z + d(a) * out) - here)) * hug; q = out;
    }
    return q;
  };
};
/** How far out the bark of tree `t` stands there, or `r` if nobody knows. */
export const barkAt = (t, a, y, r) => barks.find(q => Math.hypot(q.x - t.x, q.z - t.z) < 1)?.skin(a, y) ?? r;
/** How far from the middle of tree `t` a timber must start to stand in the wood: never further than `r`, and inside every hollow of the bark. */
export function rooted(t, a, y, r) {
  const b = barks.find(q => Math.hypot(q.x - t.x, q.z - t.z) < 1);
  return b ? Math.min(r, ...[-0.05, 0, 0.05].map(d => b.skin(a + d, y) - 0.6)) : r;
}
export const barkNear = (x, z, far) => barks.filter(b => Math.hypot(b.x - x, b.z - z) < b.r * 2.4 + far);
export const inBark = (near, x, y, z, clear = 0.28) => near.some(b => { const d = Math.hypot(x - b.x, z - b.z); return y < b.top && d < b.r * 2.4 && d < b.skin(Math.atan2(z - b.z, x - b.x), y) + clear; });

function growTree(seed, { r, height, sides, rings, boughs, crown, flare, reach: spread = 1, straight = false, cut = 1, detail = 2, roots = 2.6, ivy = 6, low = 2 }) { // low: how closely the rings of its trunk crowd towards the foot
  const rnd = random(seed), parts = [], clumps = [], drapes = [], climbers = [];
  const lean = straight ? 0 : (rnd() - 0.5) * 0.05, bend = rnd() * TAU, wander = straight ? 0.12 : 0.6;
  const spine = t => vec(Math.sin(t * 3 + bend) * r * wander * t + lean * height * t, t * height, Math.cos(t * 2.4 + bend) * r * wander * t);
  const girth = t => r * (0.34 + 0.66 * Math.pow(1 - Math.min(t, 1), 1.15)) * (cut < 1 ? 1 : 1 - 0.93 * smooth(straight ? 0.94 : 0.8, 1, t)); // it ends in a slender tip
  const fins = Array.from({ length: 5 + Math.floor(rnd() * 3) }, (_, k, l) => ({ a: 0, out: 0.6 + rnd() * 0.75, wide: 0.2 + rnd() * 0.13, high: 0.8 + rnd() * 0.9 }));
  fins.forEach((f, k) => { f.a = (k + (rnd() - 0.5) * 0.55) / fins.length * TAU + seed; });
  /** How far the bark is from the middle, at an angle and a height. */
  const skin = (a, y) => {
    let out = 0;
    for (const f of fins) {
      const d = Math.atan2(Math.sin(a - f.a - y * 0.006), Math.cos(a - f.a - y * 0.006)), w = f.wide * (1 + 0.9 * smooth(0, r * 5, y));
      const fin = Math.exp(-(d * d) / (w * w));
      out += fin * f.out * (flare * Math.exp(-Math.max(y, 0) / (r * 0.8 * f.high)) + (straight ? 0.2 : 0.3) * Math.exp(-Math.max(y, 0) / (r * (straight ? 2.6 : 4) * f.high)) + 0.05);
    }
    const grain = noise(Math.cos(a) * 3 + seed, Math.sin(a) * 3 + y * 0.1) - 0.5, ridge = noise(Math.cos(a) * 9 + seed, Math.sin(a) * 9 + y * 0.05) - 0.5;
    return girth(y / height) * (1 + out + grain * 0.2 + ridge * 0.1);
  };
  const on = (a, y, lift = 0) => { const c = spine(clamp(y / height)), q = skin(a, y) + lift; return vec(c.x + Math.cos(a) * q, y, c.z + Math.sin(a) * q); };

  const position = [], uv = [], index = [], around = Math.max(1, Math.round(r * TAU / BARK));
  // Bark is measured along the wood itself, so that it doesn't smear where the foot spreads out.
  const along = [0], tall = i => (i / 60) ** low * cut * height, wide = y => { let q = 0; for (let k = 0; k < 24; k++) q += skin(k / 24 * TAU, y); return q / 24; };
  for (let i = 1, last = wide(0); i <= 60; i++) { const q = wide(tall(i)); along.push(along[i - 1] + Math.hypot(tall(i) - tall(i - 1), q - last)); last = q; }
  const barkAt = t => { const f = Math.min(t * 60, 59.999), i = Math.floor(f); return mix(along[i], along[i + 1], f - i); };
  if (simple) { sides = Math.ceil(sides * 0.42); rings = Math.ceil(rings * 0.5); }
  const longer = new Float32Array(sides + 1); // how much further it is down each line of the trunk than on the average, over the fins of the foot
  for (let i = rings, above = null; i >= 0; i--) {
    const y = (i / rings) ** low * cut * height, v = barkAt(i / rings) - (i ? 0 : 5.5), points = [], round = [0];
    for (let k = 0; k <= sides; k++) {
      const p = on(k / sides * TAU, y);
      points.push(p);
      if (k) round.push(round[k - 1] + Math.hypot(p.x - points[k - 1].x, p.z - points[k - 1].z));
      if (above) longer[k] += p.distanceTo(above[k]) - (barkAt((i + 1) / rings) - barkAt(i / rings));
    }
    above = points;
    points.forEach((p, k) => {
      const o = i * (sides + 1) + k;
      position[o * 3] = p.x; position[o * 3 + 1] = y - (i ? 0 : 5.5); position[o * 3 + 2] = p.z;
      uv[o * 2] = round[k] / round[sides] * around; uv[o * 2 + 1] = (v - longer[k] * 0.75) / BARK; // around the wood and along it, wherever it runs out into a fin
    });
  }
  for (let i = 0; i < rings; i++) {
    for (let k = 0; k < sides; k++) {
      const a = i * (sides + 1) + k, b = a + sides + 1;
      index.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
  const trunk = new THREE.BufferGeometry();
  trunk.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  trunk.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  trunk.setIndex(index);
  trunk.computeVertexNormals();
  parts.push(trunk);

  // Roots run on from the buttresses, snake over the ground and dive into it.
  if (roots) for (const f of fins) {
    for (let fork = 0; fork < (detail > 1 ? 2 : 1); fork++) {
      const from = r * (1 + flare * f.out * 0.62), to = r * (roots + rnd() * roots * 0.55), points = [], radii = [], n = 7, wave = rnd() * TAU, way = (fork ? -1 : 1) * (0.1 + rnd() * 0.3);
      for (let i = 0; i <= n; i++) {
        const s = i / n, d = mix(from, to, s), a = f.a + way * s + Math.sin(wave + s * 5) * 0.09 * s;
        points.push(vec(Math.cos(a) * d, r * 0.3 * (1 - s) ** 2 + r * 0.05 * Math.sin(s * 9 + wave) - 0.1 - s ** 3 * r * 0.22, Math.sin(a) * d));
        radii.push(r * mix(0.17, 0.045, s ** 0.8) * f.out);
      }
      if (r < 4) parts.push(limb(points, radii, detail > 1 ? 8 : 5)); // those of the great trees follow the ground: see addRoots
    }
  }
  // Ivy: strips of leaves that cling to the bark, climbing from the ground.
  for (let k = 0; k < ivy; k++) climbers.push({ a: rnd() * TAU, y: rnd() < 0.6 ? -0.3 : 2 + rnd() * 12, wide: (1.15 + rnd() * 0.75) / r, tall: 5 + rnd() * 7 }); // always the size ivy is, however thick the tree

  // Broken stubs of old boughs, low on the trunk.
  if (detail > 1 && cut === 1) for (let k = 0; k < 3; k++) {
    const y = height * ((straight ? 0.155 : 0.12) + k * (straight ? 0.022 : 0.05) + rnd() * 0.022) /* clear of the town's decks */, a = rnd() * TAU, foot = on(a, y, -0.4), long = r * (0.8 + rnd() * 1.3) * (straight ? 0.45 : 0.8), g = girth(y / height) * 0.17;
    const tip = foot.clone().add(vec(Math.cos(a) * long, long * (0.1 + rnd() * 0.35), Math.sin(a) * long));
    { // it broke off long ago: a knuckled stump that ends in splinters
      const own = random(seed * 31 + k), bend = foot.clone().lerp(tip, 0.55).setY(foot.y + long * 0.05), way = tip.clone().sub(bend).normalize(), curve = new THREE.QuadraticBezierCurve3(foot, bend, tip), n = 9, side = vec(-way.z, 0, way.x).normalize(), over = side.clone().cross(way);
      const points = curve.getPoints(n), radii = points.map((_, i) => { const s = i / n; return g * (1.5 - 1.25 * s + 0.55 * s * s) * (1 + 0.13 * Math.sin(s * 17 + k * 2) + 0.16 * Math.exp(-((s - 0.62) ** 2) / 0.006)); });
      points.push(tip.clone().addScaledVector(way, g * 0.2), tip.clone().addScaledVector(way, g * 0.42)); radii.push(g * 0.5, g * 0.1);
      parts.push(limb(points, radii, 11));
      for (let i = 0; i < 10; i++) {
        const q = i / 10 * TAU + own() * 0.6, d = g * (0.2 + own() * 0.36), off = side.clone().multiplyScalar(Math.cos(q) * d).addScaledVector(over, Math.sin(q) * d), far_ = g * (0.25 + own() ** 2.2 * 1.7), from = tip.clone().addScaledVector(way, -g * 0.5).add(off);
        parts.push(limb([from, from.clone().addScaledVector(way, far_ * 0.6).addScaledVector(off, 0.12), from.clone().addScaledVector(way, far_ + g * 0.5).addScaledVector(off, 0.05)], [g * 0.17, g * 0.1, 0.01], 4));
      }
    }
    if (rnd() < 0.8) drapes.push({ at: tip.clone().lerp(foot, 0.25), long: r * (1.2 + rnd() * 1.6), wide: r * 0.7 });
  }

  for (let b = 0; b < boughs; b++) {
    const t0 = crown + (0.95 - crown) * (b + rnd() * 0.6) / boughs, a = b * 2.4 + rnd() * 0.8, turn = (rnd() - 0.5) * 0.9;
    const start = spine(t0), reach = height * spread * (0.17 + rnd() * 0.1) * (1.3 - t0 * 0.75), rise = 0.34 + 0.5 * t0 + rnd() * 0.12, n = 6;
    const points = [], radii = [], along = s => a + s * turn;
    for (let i = 0; i <= n; i++) {
      const s = i / n;
      points.push(vec(start.x + Math.cos(along(s)) * reach * s, start.y + reach * (rise * s - (rise * 0.72) * s * s) + Math.sin(s * 7 + b) * reach * 0.012, start.z + Math.sin(along(s)) * reach * s));
      radii.push(girth(t0) * 0.46 * Math.pow(1 - s * 0.9, 0.9) * (i ? 1 : 1.5));
    }
    const curve = new THREE.CatmullRomCurve3(points), at = s => curve.getPoint(s);
    parts.push(limb(points, radii, Math.max(5, sides >> 2)));
    if (detail) for (let k = 0; k < 2; k++) drapes.push({ at: at(0.25 + rnd() * 0.6), long: reach * (0.2 + rnd() * 0.35), wide: reach * (0.1 + rnd() * 0.08) });
    const forks = detail ? 7 : 4;
    for (let k = 0; k < forks; k++) {
      const s = mix(0.3, 0.98, (k + rnd() * 0.5) / forks), way = k % 2 ? 1 : -1, from = at(s), heading = along(s) + way * (0.95 - s * 0.45 + rnd() * 0.25);
      const long = reach * (0.42 - 0.26 * s + rnd() * 0.1), up = 0.05 + rnd() * 0.28, dir = vec(Math.cos(heading), 0, Math.sin(heading));
      const tip = from.clone().addScaledVector(dir, long).add(vec(0, long * up, 0)), mid = from.clone().lerp(tip, 0.55).add(vec(0, long * 0.07, 0)), thick = girth(t0) * 0.15 * (1.15 - s);
      if (detail) parts.push(limb([from, mid, tip], [thick, thick * 0.6, thick * 0.25], detail > 1 ? 5 : 4));
      clumps.push({ at: mid, size: long * (0.44 + rnd() * 0.14), dir }, { at: tip, size: long * (0.5 + rnd() * 0.2), dir });
      if (detail > 1 && rnd() < 0.35) drapes.push({ at: mid, long: reach * (0.12 + rnd() * 0.3), wide: reach * (0.07 + rnd() * 0.07) });
    }
    const end = points[n].clone().sub(points[n - 1]).setY(0).normalize();
    clumps.push({ at: points[n], size: reach * (0.17 + rnd() * 0.05), dir: end });
  }
  if (cut === 1) for (let k = 0; k < 5; k++) { const a = k * 2.4; clumps.push({ at: spine(0.98).add(vec(Math.cos(a) * height * 0.035, height * (0.02 * (k % 2) - 0.02), Math.sin(a) * height * 0.035)), size: height * 0.052, dir: vec(Math.cos(a), 0, Math.sin(a)) }); }
  /** The same, but as the trunk is really drawn, from corner to corner: what must sit close on the bark goes by this. */
  const drawn = (a, y) => {
    const f = Math.min(rings - 1e-4, (Math.max(0, y) / (cut * height)) ** (1 / low) * rings), i = Math.floor(f), v = (y - (i / rings) ** low * cut * height) / ((((i + 1) / rings) ** low - (i / rings) ** low) * cut * height);
    const c = Math.cos(a), d = Math.sin(a), q = ((a / TAU * sides) % sides + sides) % sides, k = Math.min(sides - 1, Math.floor(q)), corner = (j, axis) => mix(position[(i * (sides + 1) + j) * 3 + axis], position[((i + 1) * (sides + 1) + j) * 3 + axis], v);
    const x0 = corner(k, 0), z0 = corner(k, 2), x1 = corner(k + 1, 0), z1 = corner(k + 1, 2), e0 = c * z0 - d * x0, e1 = c * z1 - d * x1, s = clamp(Math.abs(e0 - e1) > 1e-9 ? e0 / (e0 - e1) : 0.5);
    return Math.hypot(mix(x0, x1, s), mix(z0, z1, s));
  };
  return { trunk: mergeGeometries(parts), clumps, drapes, climbers, on, drawn, top: height, middle: spine((crown + 1) / 2) };
}

/** Collects leaf cards. kind: 0 broad leaves, 1 fronds, 2 a whole branch, 3 hanging or climbing vines. */
class Leaves {
  constructor() { this.position = []; this.normal = []; this.uv = []; this.leaf = []; this.index = []; }
  get count() { return this.position.length / 3; }
  point(p, n, kind, sx, sy, bend, light) {
    this.position.push(p.x, p.y, p.z);
    this.normal.push(n.x, n.y, n.z);
    this.uv.push(((kind & 1) + 0.004 + sx * 0.992) / 2, (kind > 1 ? 0 : 0.5) + (0.004 + sy * 0.992) / 2);
    this.leaf.push(bend, light); // how far it sways, how much light reaches it
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.position, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.normal, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('leaf', new THREE.Float32BufferAttribute(this.leaf, 2));
    g.setIndex(this.index);
    return g;
  }
}

const tenth = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1];
/** Everything green on a great tree: plates of branches, vines that hang from them, ivy on the trunk. */
export function crownOf(tree, cards, seed, { ivy = true, kind = 2, deep = 1, lite = false, clear } = {}) {
  const rnd = random(seed), out = new Leaves(), up = vec(0, 1, 0);
  const u = vec(), w = vec(), p = vec(), n = vec(), o = vec(), side = vec();
  for (const { at, size, dir } of tree.clumps) {
    side.crossVectors(up, dir);
    for (let c = 0; c < cards; c++) {
      // Along the branch and to both sides of it, in a layer thinner than it is wide.
      const a = (rnd() - 0.5) * 2.5 + (rnd() < 0.18 ? Math.PI : 0), far = Math.sqrt(rnd()), lift = (rnd() - 0.42) * 0.55 * deep;
      o.copy(dir).multiplyScalar(Math.cos(a)).addScaledVector(side, Math.sin(a));
      w.copy(o).addScaledVector(up, (rnd() - (deep > 1 ? 0.62 : 0.42)) * 1.1 * deep).normalize();
      u.crossVectors(w, up).normalize().applyAxisAngle(w, (rnd() - 0.5) * 1.7 + (rnd() < 0.3 ? 1.2 : 0));
      const long = size * (0.95 + rnd() * 0.65) * (lite ? 1.32 : 1), half = long * (0.42 + rnd() * 0.1), flip = rnd() < 0.5 ? 1 : 0, base = out.count;
      if (lite && c % 2) continue; // half the cards, each a little larger
      p.copy(at).addScaledVector(o, size * far * 0.55).addScaledVector(up, size * lift);
      const high = clamp(0.5 + lift * 1.3), foot = p.clone();
      if (clear && tenth.some(i => tenth.some(j => clear(p.copy(foot).addScaledVector(u, (i * 2 - 1) * half).addScaledVector(w, j * long))))) continue;
      for (const [sx, sy] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
        p.copy(foot).addScaledVector(u, (sx - 0.5) * 2 * half).addScaledVector(w, sy * long);
        n.copy(p).sub(at).multiplyScalar(0.8 / size).addScaledVector(up, 0.75).normalize();
        out.point(p, n, kind, flip ? 1 - sx : sx, sy, 0.3 + sy * 0.6, mix(0.42, 1, high) * (0.55 + 0.45 * sy));
      }
      out.index.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }
  }
  for (const { at, long, wide } of tree.drapes) {
    const a = rnd() * Math.PI;
    for (const turn of [a, a + 1.4]) {
      const base = out.count, sx0 = rnd() < 0.5 ? 0 : 1;
      u.set(Math.cos(turn), 0, Math.sin(turn));
      if (clear && tenth.some(i => tenth.some(j => clear(p.copy(at).addScaledVector(u, (i - 0.5) * wide).addScaledVector(up, 0.2 - long * j))))) continue;
      for (let j = 0; j <= 2; j++) for (const s of [0, 1]) {
        p.copy(at).addScaledVector(u, (s - 0.5) * wide).addScaledVector(up, 0.2 - long * j / 2);
        out.point(p, n.set(-u.z * 0.5, 0.8, u.x * 0.5).normalize(), 3, s ? 1 - sx0 : sx0, j / 2, j * 0.9, 0.75);
      }
      for (let j = 0; j < 2; j++) out.index.push(base + j * 2, base + j * 2 + 2, base + j * 2 + 1, base + j * 2 + 1, base + j * 2 + 2, base + j * 2 + 3);
    }
  }
  if (ivy && !lite) for (const { a, y, wide, tall } of tree.climbers) {
    const base = out.count, across = 8, high = 12, fold = v => { const f = v % 2; return f > 1 ? 2 - f : f; }, ragged = [0, 1].map(() => Array.from({ length: across + 1 }, () => rnd())), bow = rnd() * TAU; // no two strands start or end together
    for (let j = 0; j <= high; j++) for (let i = 0; i <= across; i++) {
      const s = i / across, f = j / high, b = a + (s - 0.5) * wide * 2 * (1.1 - 0.45 * f) + Math.sin(bow + f * 3.4) * wide * 0.4 * f, q = tree.on(b, y + (y > 0 ? (1 - f) * (ragged[0][i] - 0.5) * tall * 0.7 : 0) + tall * f * (0.62 + 0.62 * ragged[1][i]), 0.1 + 0.05 * (i % 2));
      n.set(Math.cos(b), 0.35, Math.sin(b)).normalize();
      out.point(q, n, 3, fold(s * 2), fold(f * 3), 0.02, 0.62 + 0.3 * f); // the picture turns over at its edges, so its leaves stay the size of leaves
    }
    for (let j = 0; j < high; j++) for (let i = 0; i < across; i++) { const k = base + j * (across + 1) + i, m = k + across + 1; out.index.push(k, k + 1, m, k + 1, m + 1, m); }
  }
  return out.geometry();
}

/**
 * Leaf sprays on cards that grow outward from the middle of each clump, shaded
 * as if the clump were a soft ball: dark within, bright at the tips. For shrubs,
 * planters and other greenery near the eye.
 */
export function foliage(clumps, cards, seed, kind = 0) {
  const rnd = random(seed), all = new Leaves(), o = vec(), u = vec(), w = vec(), p = vec(), out = vec();
  for (const { at, size, cards: own } of clumps) {
    const count = own || cards;
    for (let c = 0; c < count; c++) {
      const a = (c + rnd() * 0.7) * 2.39996, z = mix(-0.75, 0.95, (c + rnd()) / count), q = Math.sqrt(1 - z * z);
      o.set(Math.cos(a) * q, z * 0.62, Math.sin(a) * q);
      w.set(rnd() - 0.5, rnd() - 0.75, rnd() - 0.5).multiplyScalar(0.7).add(o).normalize();
      u.set(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).cross(w).normalize();
      const start = rnd() * 0.5, long = 0.62 + rnd() * 0.3, half = long * (0.46 + rnd() * 0.1), flip = rnd() < 0.5, base = all.count;
      for (const [sx, sy] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
        p.copy(o).multiplyScalar(start).addScaledVector(u, (sx - 0.5) * 2 * half).addScaledVector(w, sy * long);
        out.set(p.x, p.y / 0.62 + 0.4, p.z).normalize();
        const far = Math.min(1, Math.hypot(p.x, p.y / 0.62, p.z)), light = (0.34 + 0.66 * far * far) * (0.72 + 0.28 * smooth(-0.5, 0.6, p.y));
        p.multiplyScalar(size).add(at);
        all.point(p, out, kind, flip ? 1 - sx : sx, sy, 0.2 + far * 0.65, light);
      }
      all.index.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }
    if (own) leafed(all, { at, size: size * 0.9 }, few ? 5 : 11, rnd, kind, { flat: 0.8, long: Math.min(0.26, 0.09 / size), fine: few ? 0 : 1, steps: few ? 2 : 3 }); // planters stand at hand: real leaves over the painted ones
  }
  return all.geometry();
}

/** A bush seen from close by: many small sprays, each arched like a hand, growing out of the clump's skin. */
const few = globalThis.matchMedia?.('(pointer: coarse)').matches; // a phone keeps to a handful of leaves for every pot
// Single leaves in the first picture of the leaf sheet: foot, tip and half their width, in its 1400 points.
const SINGLE = [[641, 388, 644, 254, 23], [580, 756, 617, 616, 30], [711, 441, 799, 336, 27], [710, 201, 804, 90, 28], [724, 1086, 751, 940, 29], [312, 543, 184, 517, 21], [987, 676, 850, 667, 21], [590, 639, 473, 556, 23], [859, 1082, 932, 990, 21], [516, 1161, 640, 1114, 23], [247, 758, 326, 634, 38], [684, 942, 802, 838, 42]];
/** Real leaves on unseen twigs round a clump: each is cut out in shape and folded along its rib, so near bushes have leaves and not a picture of them. `kind` 1 has them in feathers. */
function leafed(all, { at, size }, twigs, rnd, kind, { flat = 0.72, long = 0.165, fine = 2, steps = kind ? 7 : 5 } = {}) {
  const o = vec(), grow = vec(), side = vec(), face = vec(), foot = vec(), rib = vec(), wide = vec(), n = vec(), p = vec(), out = vec();
  const leaf = (dir, k, slim, lit) => {
    rib.copy(dir).normalize(); wide.crossVectors(rib, face); if (wide.lengthSq() < 1e-4) return; wide.normalize(); n.crossVectors(wide, rib); if (n.dot(o) < 0) { n.negate(); wide.negate(); }
    const [fx, fy, tx, ty, w] = SINGLE[Math.floor(rnd() * SINGLE.length)], ax = tx - fx, ay = ty - fy, l = Math.hypot(ax, ay), half = k * w / l * slim, base = all.count, curl = 0.1 + rnd() * 0.22;
    const point = (f, q) => { // f along the leaf, q across it
      p.copy(foot).addScaledVector(rib, f * k).addScaledVector(wide, q * half).addScaledVector(n, (Math.abs(q) * 0.4 * half - f * f * curl * k));
      out.copy(p).multiplyScalar(0.75).addScaledVector(n, 0.62).addScaledVector(wide, -q * 0.34); out.y += 0.3; out.normalize();
      const far = Math.min(1, p.length()), light = (0.42 + 0.66 * far * far) * (0.78 + 0.3 * smooth(-0.5, 0.6, p.y)) * lit;
      p.y *= flat; p.multiplyScalar(size).add(at);
      all.point(p, out, 0, (fx + ax * f - ay / l * q * w) / 1400, 1 - (fy + ay * f + ax / l * q * w) / 1400, 0.3 + far * 0.6, light);
    };
    if (fine) { point(0.02, 0); point(0.36, -1); if (fine > 1) point(0.4, 0); point(0.36, 1); point(0.72, -0.72); if (fine > 1) point(0.74, 0); point(0.72, 0.72); point(0.985, 0); } else { point(0.02, 0); point(0.45, -1); point(0.45, 1); point(0.985, 0); }
    all.index.push(...(fine > 1 ? [0, 1, 2, 0, 2, 3, 1, 4, 5, 1, 5, 2, 2, 5, 6, 2, 6, 3, 4, 7, 5, 5, 7, 6] : fine ? [0, 1, 2, 1, 3, 4, 1, 4, 2, 3, 5, 4] : [0, 1, 2, 1, 3, 2]).map(i => base + i));
  };
  for (let c = 0; c < twigs; c++) {
    const a = (c + rnd() * 0.7) * 2.39996, z = mix(-0.72, 0.99, (c + rnd()) / twigs), q = Math.sqrt(1 - z * z);
    o.set(Math.cos(a) * q, z, Math.sin(a) * q);
    grow.set(rnd() - 0.5, rnd() * 1.1 - 0.15, rnd() - 0.5).multiplyScalar(1.3).add(o).normalize();
    side.set(rnd() - 0.5, rnd() * 0.5 - 0.25, rnd() - 0.5).cross(grow).normalize(); face.crossVectors(side, grow); if (face.dot(o) + face.y * 0.4 < 0) face.negate();
    const reach = 0.36 + rnd() * 0.16, from = 0.4 + rnd() * 0.24, bow = 0.12 + rnd() * 0.2, lit = 0.88 + rnd() * 0.3;
    for (let k = 0; k <= steps; k++) {
      const f = k / steps, end = k === steps; foot.copy(o).multiplyScalar(from).addScaledVector(grow, reach * f); foot.y -= f * f * bow * reach;
      if (end) { leaf(out.copy(grow).addScaledVector(face, -0.25), kind ? long * 0.8 : long, kind ? 0.72 : 1, lit * 1.1); continue; }
      for (const s of kind ? [-1, 1] : [k % 2 ? 1 : -1]) leaf(out.copy(grow).multiplyScalar(0.55 + rnd() * 0.3).addScaledVector(side, s * (0.8 + rnd() * 0.3)).addScaledVector(face, (rnd() - 0.4) * 0.6), long * (kind ? 0.95 * (1 - 0.35 * f) : 0.82 + rnd() * 0.42), kind ? 0.62 : 1, lit * (0.9 + rnd() * 0.2));
    }
  }
}

function bush(clumps, sprays, seed, kind = 0, twigs = 40, fine = 2) {
  const rnd = random(seed), all = new Leaves(), o = vec(), u = vec(), w = vec(), n = vec(), p = vec(), out = vec();
  for (const { at, size } of clumps) for (let c = 0; c < sprays; c++) {
    const core = c % 6 === 5, a = (c + rnd() * 0.6) * 2.39996, z = mix(-0.55, 0.98, (c + rnd()) / sprays), q = Math.sqrt(1 - z * z); // every sixth is a wide dark one inside, so that one never looks right through
    o.set(Math.cos(a) * q, z, Math.sin(a) * q);
    w.set(rnd() - 0.5, rnd() * 0.9 - 0.2, rnd() - 0.5).multiplyScalar(1.1).add(o).normalize(); // which way it grows
    u.set(-o.z + rnd() - 0.5, (rnd() - 0.5) * 0.9, o.x + rnd() - 0.5).cross(w).cross(w).normalize(); // and how it lies: with its face to the outside
    n.crossVectors(u, w); if (n.dot(o) < 0) n.negate();
    const start = core ? 0.05 : 0.36 + rnd() * 0.36, long = core ? 0.62 : (kind ? 0.5 : 0.37) + rnd() * 0.2, half = long * (0.5 + rnd() * 0.1), flip = rnd() < 0.5, base = all.count, droop = 0.2 + rnd() * 0.3, dome = 0.12 + rnd() * 0.12, lit = 0.86 + rnd() * 0.32;
    for (let j = 0; j <= 2; j++) for (let i = 0; i <= 2; i++) {
      const sx = i / 2, sy = j / 2, s = sx * 2 - 1;
      p.copy(o).multiplyScalar(start).addScaledVector(u, s * half).addScaledVector(w, sy * long).addScaledVector(n, -s * s * dome * long); p.y -= sy * sy * droop * long;
      out.copy(p).multiplyScalar(0.9).addScaledVector(n, 0.45); out.y += 0.32; out.normalize();
      const far = Math.min(1, p.length()), light = (0.6 + 0.5 * far * far) * (0.8 + 0.28 * smooth(-0.5, 0.6, p.y)) * lit * (core ? 0.5 : 0.72) * (kind ? 1.35 : 1.1); // dim: the single leaves in front of it carry the light
      p.y *= 0.72; p.multiplyScalar(size).add(at);
      all.point(p, out, kind, flip ? 1 - sx : sx, sy, 0.2 + far * 0.65, light);
    }
    for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { const k = base + j * 3 + i; all.index.push(k, k + 1, k + 3, k + 1, k + 4, k + 3); }
  }
  for (const clump of clumps) leafed(all, clump, twigs, rnd, kind, { fine });
  return all.geometry();
}

/** GLSL: is this spot inside one of a tree's openings? `cuts` are openings as in old.js, `foot` the height they count from. */
export function cutting(cuts, cores, bark) {
  const n = cuts.length;
  return {
    uniforms: { uCutA: { value: cuts.map(o => new THREE.Vector4(Math.cos(o.a), Math.sin(o.a), o.half, o.spring)) }, uCutB: { value: cuts.map(o => new THREE.Vector4(o.foot, o.tall, ...(bark && o.rim || [-1, -1]))) }, uCutAt: { value: new THREE.Vector2(cuts[0].x, cuts[0].z) } },
    glsl: `uniform vec4 uCutA[${n}]; uniform vec4 uCutB[${n}]; uniform vec2 uCutAt;
      bool cutAway(vec3 at){ vec2 p = at.xz - uCutAt;${(cores || []).map(([r, low, high]) => ` if (at.y > ${low.toFixed(1)} && at.y < ${high.toFixed(1)} && dot(p, p) < ${(r * r).toFixed(2)}) return true;`).join('')}
        for (int i = 0; i < ${n}; i++) { vec4 o = uCutA[i]; float on = dot(p, o.xy), off = p.y * o.x - p.x * o.y, more = on < (off < 0. ? uCutB[i].z : uCutB[i].w) ? .24 : 0., side = abs(off) / (o.z + more), up = at.y - uCutB[i].x; // folds of the bark must not stand in the passage behind the opening
          if (on > 0. && side < 1. && up > -3. && up < o.w + sqrt(1. - side * side) * (uCutB[i].y - o.w + more) && (up > -.02 || uCutB[i].x < 8.)) return true; }
        return false; }`,
  };
}
/** Every opening of an old tree, those of the library included. */
export const cutsOf = t => [...t.doors, ...(t === OLD.library ? [...LIBRARY.doors, ...LIBRARY.windows] : [])].map(o => ({ ...o, x: t.x, z: t.z, foot: t.level + o.up, rim: t.skin ? rimOf(t, o) : null }));
/** How far out the passage of an opening is wood, on its one side and on its other. */
const rimOf = (t, o) => [-1, 1].map(q => Math.min(...[0.5, o.spring].flatMap(h => [0.6, 1].map(k => { const s = q * o.half * k; let on = t.skin(o.a, t.level + o.up + h); for (let i = 0; i < 4; i++) on = Math.sqrt(Math.max(1, t.skin(o.a + Math.atan2(s, on), t.level + o.up + h) ** 2 - s * s)); return on; }))) - 0.1);

export function barkMaterial(tex, deep = true, cuts, cores) {
  const cut = cuts && cutting(cuts, cores, true);
  return patch(new THREE.MeshStandardMaterial({ map: tex.bark, normalMap: tex.bark_n, normalScale: new THREE.Vector2(1.7, 1.7), roughness: 0.92 }),
    cut ? `bark-cut-${cuts.length}${cores ? '-core' : ''}` : 'bark', shader => {
      shader.uniforms.uHeights = ground.heights;
      shader.uniforms.uMoss = { value: tex.moss }; shader.uniforms.uMossN = { value: tex.moss_n };
      if (cut) Object.assign(shader.uniforms, cut.uniforms);
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', `#include <common>\nvarying vec3 vAt; varying float vLow; varying vec3 vOut;\n#ifdef USE_INSTANCING\n${HEIGHT_GLSL}\n#endif`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          vLow = position.y;
          #ifdef USE_INSTANCING
            vAt = (instanceMatrix * vec4(position, 1.)).xyz;
            { // The foot of a tree and its roots lie on the ground as it falls away or climbs, also on a river's bank.
              vec3 stands = instanceMatrix[3].xyz; float here = landHeight(stands.xz), tallBy = length(instanceMatrix[1].xyz), hug = 1. - smoothstep(0., 7., position.y * tallBy);
              if (hug > 0. && abs(stands.y - here) < 3.) {
                float drop = max(here - landHeight(vAt.xz) - .8, 0.), draw = 1. - .62 * hug * drop / (drop + 3.); // drawn in to the trunk where the bank falls away
                transformed.xz *= draw; vAt.xz = mix(stands.xz, vAt.xz, draw);
                float fall = clamp(landHeight(vAt.xz) - here, -9., 2.5) * hug; transformed.y += fall / tallBy; vAt.y += fall;
              }
            }
            vLow *= length(instanceMatrix[1].xyz); vOut = mat3(instanceMatrix) * normal;
          #else
            vAt = (modelMatrix * vec4(position, 1.)).xyz; vOut = mat3(modelMatrix) * normal;
          #endif`);
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', `#include <common>\nvarying vec3 vAt; varying float vLow; varying vec3 vOut; float relief; vec3 alight = vec3(0.); uniform float uTime, uNight; uniform sampler2D uMoss, uMossN; vec3 sprigs = vec3(0.);\n${HIGH_GLSL}\n${NOISE_GLSL}\n${CLOSE_GLSL}\nvec2 folds = vec2(0.);
/** The great folds of old bark, at p metres round the trunk and up it: ridges that wander, meet and part, and break across. How far each spot stands out, 0 to 1. */
float ridges(vec2 p){
  float sway = vnoise(vec2(p.x * .4, p.y * .16)) * 2.4 + vnoise(vec2(p.x * 1.7, p.y * .7) + 7.) * .5, rag = vnoise(p * vec2(6.1, 2.3) + 3.);
  float x = p.x * 1.75 + sway + rag * .16, i = floor(x), a = abs(x - i - .5) * 2.; i = floor(x + .5); float d = smoothstep(.12, .6, vnoise(vec2(i * 3.7, p.y * .31 + i)));
  float z = p.x * 5.1 + sway * 1.7 + vnoise(vec2(p.x * 3., p.y * .9)) * 1.1 + rag * .3, k = floor(z + .5), b = abs(z - floor(z) - .5) * 2., e = smoothstep(.3, .7, vnoise(vec2(k * 5.3, p.y * .55 + k)));
  return clamp(1. - .85 * d * a * a * a * a - .5 * e * b * b * b + .3 * (rag - .5) + .16 * (vnoise(p * vec2(17., 5.)) - .5), 0., 1.2); }
/** The furrows one sees from far off: buttresses two metres wide that wander up the trunk, split and die out, and the plates between them. */
float flutes(vec2 p){
  float sway = vnoise(vec2(p.x * .13, p.y * .045) + 3.) * 2.6 + vnoise(vec2(p.x * .5, p.y * .17) + 21.) * .7;
  float x = p.x * .47 + sway, i = floor(x), a = abs(x - i - .5) * 2.; i = floor(x + .5); float d = smoothstep(.2, .62, vnoise(vec2(i * 3.7, p.y * .075 + i)));
  float z = p.x * 1.31 + sway * 1.9, k = floor(z + .5), b = abs(z - floor(z) - .5) * 2., e = smoothstep(.35, .7, vnoise(vec2(k * 5.3, p.y * .16 + k)));
  return 1. - .72 * d * a * a * a - .46 * e * b * b * b * b; }
/** Moss grown in pads: round heads with creases between them, large ones and small. */
float pads(vec2 p){ return sqrt(abs(2. * vnoise(p * vec2(3.3, 2.7) + 11.) - 1.)) * .62 + sqrt(abs(2. * vnoise(p * vec2(8.7, 7.3) + 5.) - 1.)) * .38; }
float cushion(vec3 p){ float i = floor(p.y), f = p.y - i; return mix(vnoise(p.xz + i * vec2(17.3, 9.1)), vnoise(p.xz + (i + 1.) * vec2(17.3, 9.1)), f * f * (3. - 2. * f)); }\n${cut ? cut.glsl : ''}`)
        .replace('#include <map_fragment>', `
          if (overMosque(vAt, 12.)) discard;
          ${cut ? 'if (cutAway(vAt)) discard;' : ''}
          vec3 facing = normalize(vOut);
          vec2 barkUv = vMapUv + (vec2(vnoise(vMapUv * .7 + 3.), vnoise(vMapUv * .6 + 17.)) - .5) * vec2(.35, .7); // bent a little, so that no two patches line up
          vec2 along = dFdx(barkUv), down = dFdy(barkUv), roundBy = dFdx(vMapUv) * ${BARK.toFixed(1)}, upBy = dFdy(vMapUv) * ${BARK.toFixed(1)};
          float closeBy = nearness(7.);
          ${deep ? `{ // Cracks have depth: follow the line of sight down into them.
            float how = nearness(16.) * smoothstep(.55, .95, dot(normalize(cameraPosition - vAt), facing)) * smoothstep(.9, 2.6, distance(cameraPosition, vAt)); // not along the trunk or with the eye against it, where it would smear
            if (how > 0.) {
              vec3 dx = dFdx(vAt), dy = dFdy(vAt), r1 = cross(dy, facing), r2 = cross(facing, dx), eye = normalize(cameraPosition - vAt);
              float det = dot(dx, r1), lean = max(dot(eye, facing), .3);
              if (abs(det) > 1e-9) {
                vec2 slide = -vec2(dot((r1 * along.x + r2 * down.x) / det, eye), dot((r1 * along.y + r2 * down.y) / det, eye)) / lean * .034 * how;
                slide *= min(1., .02 / max(length(slide), 1e-6));
                float layer = 0., sunk = 1. - smoothstep(.02, .3, textureGrad(map, barkUv, along, down).g), last = sunk;
                for (int i = 0; i < 16; i++) { if (layer >= sunk) break; layer += .0625; barkUv += slide * .0625; last = sunk; sunk = 1. - smoothstep(.02, .3, textureGrad(map, barkUv, along, down).g); }
                float over = layer - sunk, under = last - (layer - .0625); if (layer > 0.) barkUv -= slide * .0625 * clamp(over / max(over + under, 1e-3), 0., 1.);
              }
            }
          }` : ''}
          diffuseColor.rgb *= textureGrad(map, barkUv, along, down).rgb * closeUp(map, barkUv * 4.7 + .31, closeBy * .7) * (1. + .4 * nearness(18.));
          // Broad ridges and hollows, taller than they are wide, so a trunk is never plain from afar.
          vec2 grain = vec2(vMapUv.x * 1.9 + vnoise(vMapUv * vec2(1.3, .35)) * .8, vMapUv.y * .3);
          relief = vnoise(grain * 1.7) * .6 + vnoise(grain * vec2(4.1, 3.)) * .4;
          vec3 broad = texture2D(map, vMapUv * vec2(.27, .19) + .37).rgb;
          diffuseColor.rgb *= .42 + broad * 1.5;
          float fold = .8, folded = nearness(70.) * smoothstep(.09, .02, length(fwidth(vAt)));
          if (folded > 0.) { vec2 q = vMapUv * ${BARK.toFixed(1)}; fold = ridges(q); folds = (vec2(ridges(q + roundBy), ridges(q + upBy)) - fold) * .1 * folded; fold = mix(.8, clamp(fold + (dot(diffuseColor.rgb, vec3(.6, 1.1, .4)) - .22) * .7, 0., 1.2), folded); diffuseColor.rgb *= mix(.36, 1.16, smoothstep(.1, .95, fold)); }
          float flute = 1., broadly = smoothstep(.5, .12, length(fwidth(vAt))); // these are there however far away it stands
          if (broadly > 0.) { vec2 q = vMapUv * ${BARK.toFixed(1)}; flute = flutes(q); folds += (vec2(flutes(q + roundBy), flutes(q + upBy)) - flute) * .3 * broadly; flute = mix(.85, flute, broadly); diffuseColor.rgb *= mix(.34, 1.14, smoothstep(.12, .95, flute)); }
          float lum = dot(diffuseColor.rgb, vec3(.3,.59,.11));
          float deep = smoothstep(.62, .3, relief);
          diffuseColor.rgb = mix(vec3(lum), diffuseColor.rgb, .7) * mix(vec3(1.32,1.16,.98), vec3(.62,.54,.47), deep);
          float blot = fbm2(vec2(vAt.x * .8 + vAt.z, vAt.y * .4) * .55), speck = vnoise(vMapUv * vec2(9., 7.));
          float pale = smoothstep(.56, .7, fbm2(vMapUv * vec2(1.6, 1.1) + 9.)) * smoothstep(.35, .7, speck);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.36,.4,.33) * (.35 + lum * 2.2), pale * .4 * (1. - deep));
          // Moss sits on top of things, low down, and on the side away from the sun.
          float snug = nearness(20.) * smoothstep(.05, .012, length(fwidth(vAt))), tuft = snug > 0. ? cushion(vAt * 9.) * .5 + cushion(vAt * 24.) * .5 : .5; // cushions, and threads on them
          float moss = smoothstep(.5, .74, blot * .62 + smoothstep(16., 0., vLow) * .24 + max(facing.y, 0.) * .5 + dot(facing.xz, vec2(.34, .54)) * .16 + speck * .13 - .035 + (tuft - .5) * .34 * snug + (fold - .8) * .4 - .46 * smoothstep(.36, .64, fbm2(vMapUv * vec2(1.25, .4) + 31.)));
          float pad = .62; vec3 kindOf = vec3(1.);
          if (moss > .02 && folded > 0.) { vec2 q = vMapUv * ${BARK.toFixed(1)}; float h = pads(q); pad = mix(pad, h, folded); moss *= mix(1., smoothstep(-.05, .3, h + moss - .75), folded);
            folds = folds * (1. - .5 * moss) + (vec2(pads(q + roundBy), pads(q + upBy)) - h) * .034 * folded * moss; }
          if (moss > .02) { float grown = fbm2(vMapUv * vec2(.62, .4) + 50.); kindOf = mix(mix(vec3(.86, .98, 1.), vec3(1.12, 1., .95), smoothstep(.3, .46, grown)), vec3(1.75, 1.16, .7), smoothstep(.48, .68, grown)) * mix(.62, 1.3, smoothstep(.1, .95, pad)); } // several mosses, in the dips between them the dark
          float fur = 1.; if (moss > .02) { vec2 n1 = texture2D(uMossN, vAt.zy * .47).xy * 2. - 1., n2 = texture2D(uMossN, vAt.xy * .47).xy * 2. - 1.; sprigs = mix(vec3(0., n1.y, n1.x), vec3(n2, 0.), smoothstep(.3, .7, facing.z * facing.z / max(dot(facing.xz, facing.xz), 1e-4))) * moss * nearness(26.); float side = smoothstep(.3, .7, facing.z * facing.z / max(dot(facing.xz, facing.xz), 1e-4)); // sprigs and threads, from a picture of real moss
            vec3 near_ = mix(texture2D(uMoss, vAt.zy * .47).rgb, texture2D(uMoss, vAt.xy * .47).rgb, side), wide = mix(texture2D(uMoss, vAt.zy * .47, 5.).rgb, texture2D(uMoss, vAt.xy * .47, 5.).rgb, side);
            fur = clamp(dot(near_, vec3(.35, .5, .15)) / max(dot(wide, vec3(.35, .5, .15)), .01), .25, 2.2); }
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(1., fur, .85) * mix(vec3(.042,.062,.02), vec3(.148,.17,.056), clamp(speck * .4 + relief * .3 + tuft * .5 * snug + .12 * (1. - snug), 0., 1.)) * (.72 + lum * 1.15) * mix(.5, 1.12, smoothstep(.15, .95, fold)) * kindOf, moss * .92);
          relief += (tuft - .5) * .16 * nearness(9.) * moss * snug;
          diffuseColor.rgb *= .42 + .58 * smoothstep(-.4, 3., vLow);
          if (uNight > 0.) { // sap of light climbs the old trunks in fine veins
            float reach = smoothstep(62., 6., vLow) * smoothstep(.36, .62, blot + .12), v1 = 1. - abs(2. * vnoise(vec2(vMapUv.x * 1.7 + vnoise(vMapUv * .5) * 1.6, vMapUv.y * .34)) - 1.), v2 = 1. - abs(2. * vnoise(vec2(vMapUv.x * 4.1 + 7., vMapUv.y * .8)) - 1.);
            float climbs = pow(.5 + .5 * sin(vLow * .42 - uTime * .55 + blot * 9.), 3.);
            alight = mix(vec3(.02,.62,.55), vec3(.12,.36,.95), smoothstep(.4, .65, blot)) * ((pow(v1, 26.) * .9 + pow(v2, 22.) * .35) * (.22 + climbs) ) * reach * uNight; }`)
        .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += alight * .8;')
        .replace('#include <normal_fragment_maps>', `${closeNormals('barkUv', 4.7, 0.8)}
          { vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), r1 = cross(py, normal), r2 = cross(normal, px); float det = dot(px, r1);
            vec3 slope = sign(det) * (dFdx(relief) * r1 + dFdy(relief) * r2) * .55;
            normal = normalize(max(abs(det), 1e-9) * normal - slope * smoothstep(120., 30., length(vViewPosition)));
            float most = length(px) * 1.4; folds = clamp(folds, -most, most); normal = normalize(max(abs(det), 1e-9) * normal - sign(det) * (folds.x * r1 + folds.y * r2));
            normal = normalize(normal + mat3(viewMatrix) * sprigs * .75);
            // Roughness on the shaded side must not catch a sun that is behind the tree.
            vec3 toSun = normalize((viewMatrix * vec4(${SUN.toArray().map(v => v.toFixed(4)).join(',')}, 0.)).xyz);
            float turned = smoothstep(.14, 0., dot(normalize(mat3(viewMatrix) * facing), toSun));
            normal = normalize(normal - toSun * max(dot(normal, toSun) + .02, 0.) * turned); } // never nothing to normalise, even at the picture's very edge`);
    });
}

/** No bough or leaf reaches over the high mosque, its bridge, or the way up to it. */
const HIGH_GLSL = (() => {
  const m = TREES.mosque, f = v => v.toFixed(2);
  return /* glsl */`
bool overMosque(vec3 p, float trunk){
  vec2 m = p.xz - vec2(${f(m.x)}, ${f(m.z)}), patio = p.xz - vec2(${f(PATIO.x)}, ${f(PATIO.z)}), l = p.xz - vec2(${f(LIFT.x)}, ${f(LIFT.z)}), way = vec2(${f(LIFT.x - m.x)}, ${f(LIFT.z - m.z)});
  float r = length(m), wave = sin(p.y * .7 + atan(m.y, m.x) * 9.) * 1.2, near_ = length(m - way * clamp(dot(m, way) / dot(way, way), 0., 1.));
  if (r < trunk) return false;
  return (p.y > ${f(m.y - 16)} && (length(patio) < ${f(PATIO.r + 5.5)} + wave || near_ < 9. + wave)) || (p.y > ${f(LIFT.low + 4)} && length(l) < 5.2 + wave * .4); }`;
})();

/** `side` keeps only what is nearer (1) or further (-1) than `near` metres from the eye: a bush has a fine shape and a plain one. */
function leafMaterial(map, facing, side = 0, near = 0) {
  map.wrapS = map.wrapT = THREE.ClampToEdgeWrapping;
  const material = new THREE.MeshStandardMaterial({ map, alphaTest: 0.4, alphaToCoverage: true, side: THREE.DoubleSide, roughness: 0.62, envMapIntensity: 0.8 });
  patch(material, (facing ? 'leaves' : 'leaves-plain') + (side ? side > 0 ? '-near' : '-far' : ''), shader => {
    if (side) shader.uniforms.uFrom = from;
    if (facing) shader.uniforms.uFacing = { value: facing };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\nattribute vec2 leaf; varying vec3 vBall, vPlace; varying float vLight; ${side ? 'uniform vec2 uFrom;' : ''}\n${SWAY_GLSL}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vLight = leaf.y;
        vPlace = vec3(0.);
        #ifdef USE_INSTANCING
          vPlace = (instanceMatrix * vec4(position, 1.)).xyz;
          vBall = mat3(instanceMatrix) * normal;
          transformed.xz += sway(instanceMatrix[3].xz + position.xz, leaf.x * .5);
          ${side ? `if (distance(instanceMatrix[3].xz, uFrom) ${side > 0 ? '>' : '<='} ${near.toFixed(1)}) transformed = vec3(0., -1e4, 0.);` : ''}
        #else
          vBall = normal;
          transformed.xz += sway(position.xz, leaf.x * .3);
        #endif`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${HIGH_GLSL}\n${HER_GLSL}\nvarying vec3 vBall, vPlace; varying float vLight; uniform float uDusk; ${facing ? 'uniform sampler2D uFacing;' : ''}`)
      // In autumn a bush turns leaf by leaf, and one side of it before the other.
      .replace('#include <color_fragment>', `
        #if defined(USE_COLOR) || defined(USE_INSTANCING_COLOR)
          if (vColor.r > vColor.g * 1.4) {
            float ripe = smoothstep(.5, .86, diffuseColor.r / max(diffuseColor.g, 1e-4) + .22 * sin(vPlace.x * 2.1 + 1.7 * sin(vPlace.z * 1.6)) + .14 * sin(vPlace.y * 5. + vPlace.z * 3.));
            diffuseColor.rgb *= mix(vec3(.8, .84, .5), vColor.rgb * mix(1.75, 1.15, ripe), ripe);
          } else diffuseColor.rgb *= vColor.rgb;
        #endif`)
      // Far off, small leaves would melt away between pixels; keep their weight.
      .replace('#include <alphatest_fragment>', `
        if (overMosque(vPlace, 0.) || hidesHer(vViewPosition)) discard;
        vec2 texel = vMapUv * vec2(2048.), ddx = dFdx(texel), ddy = dFdy(texel);
        diffuseColor.a *= smoothstep(1.3, 3., length(vViewPosition)); // never across the lens
        diffuseColor.a *= 1. + max(0., .5 * log2(max(dot(ddx, ddx), dot(ddy, ddy)))) * .28;
        { float off = length(vViewPosition), edge = abs(dot(normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition))), vViewPosition / off)); diffuseColor.a *= mix(1., smoothstep(.1, .36, edge), smoothstep(${side ? '40., 26.' : '34., 16.'}, off)); } // a spray seen from its edge is only a smear
        #include <alphatest_fragment>
        diffuseColor.rgb *= ${side ? 'mix(.3, 1., vLight)' : 'mix(.12, 1., vLight)'};${side > 0 ? ' diffuseColor.rgb = mix(vec3(dot(diffuseColor.rgb, vec3(.3, .6, .1))), diffuseColor.rgb, .86) * .92;' : ''} // the heart of a bush is dim, but never a hole`)
      // Cards face both ways; keep the clump's own soft normal.
      .replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>
        normal = normalize((viewMatrix * vec4(normalize(vBall + vec3(0., 1e-3, 0.)), 0.)).xyz);
        ${facing ? `{ // each leaf in the picture faces its own way
          vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition); vec2 sx = dFdx(vMapUv), sy = dFdy(vMapUv);
          float turned = sx.x * sy.y - sx.y * sy.x; vec3 along = (px * sy.y - py * sx.y) * sign(turned), upward = (py * sx.x - px * sy.x) * sign(turned);
          vec2 lean = texture2D(uFacing, vMapUv).xy * 2. - 1.;
          normal = normalize(normal + (along / max(length(along), 1e-9) * lean.x + upward / max(length(upward), 1e-9) * lean.y) * 1.1); }` : ''}`)
      .replace('#include <opaque_fragment>', 'outgoingLight = clamp(outgoingLight, vec3(0.), vec3(9.)); { float peak = max(outgoingLight.g, max(outgoingLight.r, outgoingLight.b)); if (peak > .3) outgoingLight *= (.3 + .5 * (1. - exp((.3 - peak) * 2.))) / peak; } // full sun makes a leaf glow, not bleach\n#include <opaque_fragment>')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        vec3 toEye = normalize(vViewPosition);
        vec3 sunDir = normalize((viewMatrix * vec4(${SUN.toArray().map(v => v.toFixed(4)).join(',')}, 0.)).xyz);
        float through = pow(max(dot(-toEye, sunDir), 0.), 3.);
        // (specular glare is cut below: whole sprays must not flash like one mirror)
        totalEmissiveRadiance += diffuseColor.rgb * mix(vec3(1.25,1.25,.42), vec3(.8,.3,.1), uDusk) * (${side ? '.2' : '.1'} * (1. - uDusk * .8) + through * .85 * vLight * vLight) + diffuseColor.rgb * vec3(.26, .32, .42) * uDusk;`)
      .replace('vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;', 'vec3 totalSpecular = (reflectedLight.directSpecular + reflectedLight.indirectSpecular) * .16;');
  });
  return material;
}

function podGeometry() {
  const profile = new THREE.SplineCurve([[0, -0.62], [0.12, -0.56], [0.25, -0.36], [0.29, -0.12], [0.22, 0.12], [0.09, 0.28], [0.03, 0.4], [0.0, 0.42]].map(p => new THREE.Vector2(...p))).getPoints(20);
  profile[0].x = profile[20].x = 0;
  return mergeVertices(new THREE.LatheGeometry(profile, 20));
}

export function glowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const c = canvas.getContext('2d'), g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.25, 'rgba(255,255,255,.42)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = g;
  c.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}

export const lamps = []; // glowing spots that the roaming lights visit

export function addForest(scene, tex, quality) {
  const rnd = random(2024), bark = barkMaterial(tex, quality.sides > 40), leaves = leafMaterial(tex.leaves, tex.leaves_n), shade = leafShade(tex.leaves), dark = { big: true, shade: barkShade() };
  const { cards, sides } = quality, fineness = sides > 40 ? 2 : 1, rings = Math.round(sides * 0.75);
  const giantOf = s => [s, { r: 5.9, height: 270, sides, rings, boughs: fineness > 1 ? 15 : 12, crown: 0.21, reach: 0.56, flare: 0.95, roots: 1.8, ivy: 12, detail: fineness }], slimOf = (s, i) => [s, { r: 0.8, height: 54, sides: 12, rings: 10, boughs: i ? 9 : 12, crown: i ? 0.42 : 0.26, reach: i ? 0.8 : 0.62, flare: 0.8, detail: 1, roots: 1.8, ivy: 0 }];
  const giants = [11, 23, 37].map(s => growTree(...giantOf(s))), slim = [5, 9].map((s, i) => growTree(...slimOf(s, i)));
  const elder = growTree(77, { r: 13, height: 325, sides: Math.round(sides * 1.6), rings: rings + 8, boughs: 17, crown: 0.19, reach: 0.58, flare: 0.7, roots: 1.8, ivy: 26, detail: fineness, low: 2.4 });
  const tall = { r: TRUNK.r, height: TRUNK.height, sides: sides + 14, rings: rings + 8, crown: 0.25, flare: 0.17, reach: 0.4, straight: true, roots: 1.2, ivy: 20, detail: fineness };
  const homes = [71, 19].map(s => growTree(s, { ...tall, boughs: fineness > 1 ? 18 : 14 }));
  const cut = TREES.pad.y, stump = growTree(45, { ...tall, boughs: 0, cut: cut / tall.height }), high = TREES.mosque.y, mast = growTree(46, { ...tall, height: MAST, rings: rings + 26, boughs: 0, cut: high / MAST });
  const far = growTree(13, { r: 6.7, height: 270, sides: 9, rings: 6, boughs: 10, crown: 0.24, reach: 0.58, flare: 0.7, detail: 0, roots: 0, ivy: 0 });

  // Keep windows in the canopy, so the ringed giant and the falls show from the town, the glade and the pool.
  const windows = [ // from x, z; towards x, z; starting how far off; how wide; widening; how long
    [TREES.pad.x, TREES.pad.z, -0.03, -1, 0, 22, 0.12, 420],
    [PLACES.landing.x, PLACES.landing.z, 0.03, -1, 14, 17, 0.08, 150], [FALLS[0].x, -100, 0.03, -1, 8, 20, 0.1, 150],
    [FALLS[1].x, FALLS[1].z, 1, 0, -30, 10, 0, 80]];
  const blocksSky = (x, z, wider = 0) => windows.some(([wx, wz, tx, tz, from, wide, more, until]) => {
    const dx = x - wx, dz = z - wz, along = dx * tx + dz * tz, side = Math.abs(dx * tz - dz * tx);
    return along > from && along < until && side < wide + along * more + wider;
  });
  const placed = [];
  const clearOf = (x, z, gap) => placed.every(t => Math.hypot(t.x - x, t.z - z) > gap + t.gap);
  const inClearing = (x, z, extra) => Object.values(PLACES).some(p => !p.later && Math.hypot(p.x - x, p.z - z) < p.r + extra);
  const sets = { giants: giants.map(() => []), slim: slim.map(() => []) };

  const e = PLACES.elder;
  const elderAt = { x: e.x, y: heightAt(e.x, e.z) - 0.6, z: e.z, ry: 1.1, s: 1 };
  placed.push({ x: e.x, z: e.z, gap: 23 });
  addSolid(e.x, e.z, 17);
  barkOf(elder, elderAt, 13);

  const tint = () => new THREE.Color().setHSL(0.15 + rnd() * 0.2, 0.26 + rnd() * 0.16, 0.7 + rnd() * 0.2);
  // The five great trees of the town, then giants that frame the paths, then the rest of the wood.
  const town = homes.map(() => []);
  const stumps = [];
  let riser;
  Object.values(TREES).filter(t => !t.old).forEach((t, i) => {
    const at = { x: t.x, y: heightAt(t.x, t.z) - 0.6, z: t.z, ry: 1.3 + i * 1.9, s: 1, colour: tint() };
    if (t.stump) {
      const it = { ...at, sy: (t.y - at.y - 0.12) / (t === TREES.mosque ? high : cut), colour: undefined, kind: t === TREES.mosque ? mast : stump };
      stumps.push(it); barkOf(it.kind, it, TRUNK.r, t.y - 0.5);
    } else if (t === TREES.loft) { riser = at; barkOf(homes[0], at, TRUNK.r, RISE.foot - 2); } // hollow, see rise.js
    else { town[i % 2].push(at); barkOf(homes[i % 2], at, TRUNK.r); }
    placed.push({ x: t.x, z: t.z, gap: 18 });
    addSolid(t.x, t.z, TRUNK.r * 1.36, -Infinity, 9);
    addSolid(t.x, t.z, trunkRadius(t.y) + 0.2, 9, t.stump ? t.y - 1 : t === TREES.loft ? RISE.foot - 1.4 : Infinity);
  });
  const chosen = [[102, 54, 0.95], [-26, 20, 0.9], [14, -8, 0.8], [4, 48, 0.72]];
  /** Where the old trees, the newer paths and places want room: what was to stand there is left out, and nothing else moves. */
  const crowded = (x, z, r) => pathWas(x, z) < r + 2 || riverAt(x, z).d < 5.2 + r * 0.72 || Math.hypot(x - ROCK.x, z - ROCK.z) < ROCK.foot + 1 + r * 0.8 || Math.hypot(x - LEDGE.x, z - LEDGE.z) < 9 + r * 1.6 || Object.values(OLD).some(t => Math.hypot(t.x - x, t.z - z) < t.r * 1.5 + r) || Object.values(PLACES).some(p => p.later && Math.hypot(p.x - x, p.z - z) < p.r + r * 0.7)
    || Math.abs((z - LOG.z) * Math.cos(LOG.a) - (x - LOG.x) * Math.sin(LOG.a)) < LOG.out + r + 0.5 && Math.hypot(x - LOG.x, z - LOG.z) < LOG.half + r + 2;
  /** What was given up later for the fallen moon, the way there and the lake: such a tree is left out, but still counts for those planted after it. */
  const boughGap = (x, z) => { const { a, to } = MOTHER.bough, dx = x - MOTHER.x, dz = z - MOTHER.z, on = Math.min(to, Math.max(0, dx * Math.cos(a) + dz * Math.sin(a))); return Math.hypot(dx - Math.cos(a) * on, dz - Math.sin(a) * on); };
  const given = (x, z, r, close = 41) => Math.hypot(x - MOTHER.x, z - MOTHER.z) < close + r * 0.6 || (close > 40 && boughGap(x, z) < 7 + r * 0.7) || (pathAt(x, z) < r + 1.6 && pathAt(x, z) < pathWas(x, z)) || Math.hypot(x - MOON.x, z - MOON.z) < 12 + r * 0.6 || Math.hypot(x - RUIN.x, z - RUIN.z) < 13 + r * 0.6;
  const grown = giants.map(() => []); // those left out among them, so that all that is drawn by lot after them stays the same
  const plant = (x, z, s) => {
    const kind = Math.floor(rnd() * giants.length);
    placed.push({ x, z, gap: 7.6 * s + 2 });
    const it = { x, y: heightAt(x, z) - 0.5, z, ry: rnd() * TAU + (HOUSES.some(h => Math.hypot(h.x - x, h.z - z) < 24) ? 0.7 : 0), s, sy: s * (0.92 + rnd() * 0.25), colour: tint(), kind };
    if (crowded(x, z, 8.2 * s)) return;
    grown[kind].push(it);
    if (given(x, z, 8.2 * s)) { it.lost = true; addSolid(x, z, 8.2 * s, -Infinity, -50); return; }
    sets.giants[kind].push(it);
    barkOf(giants[kind], it, 5.9 * s);
    addSolid(x, z, 8.2 * s);
  };
  chosen.forEach(([x, z, s]) => plant(x, z, s));
  for (let tries = 0; tries < 24000 && placed.length < quality.giants; tries++) {
    const x = (rnd() - 0.5) * 376, z = (rnd() - 0.5) * 376, s = 0.62 + rnd() ** 1.4 * 0.72;
    if (riverWas(x, z).d < 6 + s * 10 || trailAt(x, z) < 3 + s * 8.4 || inClearing(x, z, 1 + s * 4)) continue;
    if (slopeWas(x, z) > 0.8 || !clearOf(x, z, 2.5 + s * 6.4) || blocksSky(x, z, s * 7) || crowdsTown(x, z, 8 + s * 7, true)) continue;
    plant(x, z, s);
  }
  const trunks = placed.length;
  for (let tries = 0; tries < 9000 && placed.length < trunks + quality.slim; tries++) {
    const x = (rnd() - 0.5) * 366, z = (rnd() - 0.5) * 366, s = 0.5 + rnd() * 0.75;
    if (riverWas(x, z).d < 5.5 || trailAt(x, z) < 2.6 || blocksSky(x, z, 3) || inClearing(x, z, 0) || slopeWas(x, z) > 0.8 || !clearOf(x, z, 1.6) || crowdsTown(x, z, 6)) continue;
    placed.push({ x, z, gap: 1.4 });
    const kind = Math.floor(rnd() * slim.length), tree = { x, y: heightAt(x, z) - 0.15, z, ry: rnd() * TAU, s, tilt: (rnd() - 0.5) * 0.14, colour: tint() };
    if (HOUSES.some(h => Math.hypot(h.x - x, h.z - z) < 5.5 + s * 5) || crowded(x, z, s + 0.5)) continue; // its leaves would grow into a room
    if (given(x, z, s + 0.5)) { addSolid(x, z, s, -Infinity, -50); continue; }
    sets.slim[kind].push(tree);
    addSolid(x, z, s);
  }

  const plain = (...how) => { simple = true; const tree = growTree(...how); simple = false; return tree; };
  const bare = list => list.map(({ colour, ...t }) => t), big = { big: true };
  giants.forEach((tree, i) => {
    scatterTrees(scene, tree.trunk, plain(...giantOf([11, 23, 37][i])).trunk, bark, bare(sets.giants[i]), { near: fineness > 1 ? 110 : 70, shade: dark.shade });
    scatterTrees(scene, crownOf(tree, cards, 31 + i), crownOf(tree, cards, 31 + i, { lite: true }), leaves, sets.giants[i], { near: fineness > 1 ? 200 : 130, shade });
  });
  slim.forEach((tree, i) => {
    const crown = lite => crownOf(tree, Math.ceil(cards * 0.8), 51 + i, { kind: i ? 1 : 2, deep: 1.7, lite });
    scatterTrees(scene, tree.trunk, plain(...slimOf([5, 9][i], i)).trunk, bark, bare(sets.slim[i]), { near: fineness > 1 ? 60 : 35, reach: 230 });
    scatterTrees(scene, crown(false), crown(true), leaves, sets.slim[i], { near: fineness > 1 ? 90 : 55, shade, reach: 230 });
  });
  homes.forEach((tree, i) => {
    tree.drapes = tree.drapes.map(d => ({ ...d, long: Math.min(d.long, d.at.y - 68) })).filter(d => d.long > 3); // vines end above the highest roofs
    scatter(scene, tree.trunk, bark, bare(town[i]), { ...dark, cell: 60 });
    scatter(scene, crownOf(tree, Math.ceil(cards * 1.25), 81 + i), leaves, town[i], { ...big, shade, cell: 60 });
  });
  { // the one with the way up inside: the same tree, with an opening, a hollow heart, and no leaves across it or in the nest on top
    const at = riser, tree = homes[0], { mid, top, foot, hole, nest } = RISE, c = Math.cos(at.ry), s = Math.sin(at.ry);
    RISE.tree.skin = (a, y) => tree.drawn(a + at.ry, Math.max(0, y - at.y));
    const material = barkMaterial(tex, sides > 40, cutsOf(RISE.tree), [[2.75, foot + 5, mid + 5], [RISE.den - 0.1, mid - 0.1, mid + 3.4], [2.35, mid + 5, top], [RISE.room - 0.1, foot - 0.3, foot + 4]]);
    scatter(scene, tree.trunk, material, bare([at]), dark);
    scatter(scene, crownOf(tree, Math.ceil(cards * 1.25), 81, { clear: p => { const y = p.y + at.y, d = Math.hypot(p.x, p.z); return (y > 60 && d < hole + 1.4) || (Math.abs(y - mid - 4) < 9 && d < 6.2) || (y > top - 9 && d < nest + 3) || (y > top - 3 && d < 26 && p.z * c - p.x * s < 2); } }), leaves, [at], { ...big, shade });
  }
  for (const [tree, at, n] of [...stumps.map(at => [at.kind, at, 1]), [elder, elderAt, Math.ceil(cards * 1.4)]]) {
    scatter(scene, tree.trunk, bark, [at], dark);
    scatter(scene, crownOf(tree, n, 99), leaves, [{ ...at, colour: at === elderAt ? new THREE.Color(1.1, 0.98, 0.66) : tint() }], { ...big, shade });
  }
  // The very old ones, each grown for its place, with openings cut through.
  for (const t of Object.values(OLD)) {
    const fat = t === OLD.library, tree = growTree(t.seed, { r: t.r, height: t.height, sides: Math.round(sides * (fat ? 2.2 : 1.7)), rings: rings + 14, boughs: fineness > 1 ? 16 : 12, crown: fat ? 0.24 : 0.2, reach: fat ? 0.42 : 0.52, straight: true, flare: fat ? 0.1 : 0.32, roots: fat ? 0.42 : 1.1, ivy: 0, detail: fineness, low: 2.6 });
    const at = { x: t.x, y: t.level - 0.15, z: t.z, ry: 0, s: 1 };
    tree.drapes = tree.drapes.filter(d => d.at.y - d.long > 62);
    t.skin = settled(tree, at);
    placed.push({ x: t.x, z: t.z, gap: t.r + 8 });
    scatter(scene, tree.trunk, barkMaterial(tex, sides > 40, cutsOf(t)), [at], dark);
    scatter(scene, crownOf(tree, Math.ceil(cards * 1.2), t.seed + 40), leaves, [{ ...at, colour: tint() }], { ...big, shade });
    addSolid(t.x, t.z, t.r * 1.25, -Infinity, -50); // nothing grows in it; walking about inside is in hollows.js
  }
  { // The Skymother
    const t = MOTHER, tree = growTree(t.seed, { r: t.r, height: t.height, sides: Math.round(sides * 2.8), rings: rings + 30, boughs: fineness > 1 ? 24 : 17, crown: 0.175, reach: 0.6, straight: true, flare: 0.45, roots: 1, ivy: 0, detail: fineness, low: 2.6 });
    const at = { x: t.x, y: t.level - 0.15, z: t.z, ry: 0, s: 1 };
    tree.drapes = tree.drapes.filter(d => d.at.y - d.long > 60);
    t.skin = settled(tree, at);
    t.tree = [tree, at, t.doors];
    scatter(scene, tree.trunk, barkMaterial(tex, sides > 40, cutsOf(t)), [at], dark);
    scatter(scene, crownOf(tree, Math.ceil(cards * 1.3), t.seed + 40), leaves, [{ ...at, colour: new THREE.Color().setHSL(0.21, 0.4, 0.82) }], { ...big, shade });
    addSolid(t.x, t.z, t.r * 1.2, -Infinity, -50);
  }
  addSolid(ROCK.x, ROCK.z, ROCK.foot + 1, -Infinity, -50); // nor in the mountain
  const greats = [...grown.flat().map(t => [giants[t.kind], t]), [elder, elderAt], [homes[0], riser], ...town.flatMap((l, i) => l.map(t => [homes[i], t]))];
  addShelves(scene, rnd, greats.filter(([, t]) => !t.kind && t.kind !== 0 || pathWas(t.x, t.z) < 26), sides > 40);
  addIvy(scene, [...greats, ...stumps.map(t => [t.kind, t]), MOTHER.tree], sides > 40);

  // Undergrowth: leafy mounds that fill the ground between the trunks, some in autumn and plum colours.
  const KIND = [0, 1, 0, 1]; // broad leaves, or feathered ones
  const heaps = [3, 8, 15, 27].map((seed, k) => {
    const r = random(seed), clumps = [];
    for (let i = 0; i < 4 + k % 2; i++) { const a = i * 2.4 + r(), d = i ? 0.45 + r() * 0.4 : 0; clumps.push({ at: vec(Math.cos(a) * d, 0.2 + r() * 0.3 + (i ? 0 : 0.35), Math.sin(a) * d), size: 0.62 + r() * 0.35 }); }
    return clumps;
  }), mounds = heaps.map((clumps, k) => foliage(clumps, 9, 143 + k * 7, KIND[k]));
  const beds = mounds.map(() => []);
  for (let tries = 0, n = 0; tries < quality.mounds * 6 && n < quality.mounds; tries++) {
    const below = tries % 4 === 0; // a good share of it under the town, where it is seen from above
    const x = below ? 48 + (rnd() - 0.5) * 150 : (rnd() - 0.5) * 384, z = below ? 112 + (rnd() - 0.5) * 120 : (rnd() - 0.5) * 384, s = 0.7 + rnd() ** 2 * 1.5;
    if (fbm(x * 0.045 + 7, z * 0.045 + 3, 2) < (below ? 0.34 : 0.4) || heightWas(x, z) < 0.4 || pathWas(x, z) < 1.6 + s || slopeWas(x, z) > 1.35) continue;
    if (Object.values(PLACES).some(p => Math.hypot(p.x - x, p.z - z) < p.r - (p === PLACES.landing ? 7 : 0)) || solidsNear(x, z).some(o => Math.hypot(o.x - x, o.z - z) < o.r + s * 0.7)) continue;
    const mood = rnd(), colour = new THREE.Color();
    if (mood < 0.1) colour.setRGB(1.5, 0.72, 0.34); else if (mood < 0.17) colour.setRGB(1.15, 0.6, 0.85); else colour.setHSL(0.16 + rnd() * 0.19, 0.3, 0.64 + rnd() * 0.22);
    const kind = Math.floor(rnd() * beds.length), it = { x, y: heightAt(x, z) - 0.12 * s, z, ry: rnd() * TAU, s, sy: s * (0.8 + rnd() * 0.4), colour }, lost = given(x, z, s, 30) || heightAt(x, z) < 0.4;
    if (!lost) beds[kind].push(it);
    if (s > 1.1) addSolid(x, z, s * 0.5, -Infinity, lost ? -50 : heightAt(x, z) + s * 1.6);
    n++;
  }
  // More of it, lower, gathers where the great trunks go into the ground.
  { const r = random(929);
    for (const t of [...barks, ...Object.values(OLD), MOTHER]) for (let i = 0, n = Math.round(t.r * (sides > 40 ? 5 : 2.5)); i < n; i++) {
      const a = (i + r()) / n * TAU, s = 0.42 + r() ** 2 * 0.6, d = t.skin(a, heightAt(t.x, t.z) + 0.4) + s * (0.25 + r() ** 2 * 1.8), x = t.x + Math.cos(a) * d, z = t.z + Math.sin(a) * d;
      if (fbm(x * 0.17 + 31, z * 0.17, 2) < 0.4 || heightAt(x, z) < 0.35 || pathAt(x, z) < 1.7 + s || slopeAt(x, z) > 1.2 || Object.values(PLACES).some(p => Math.hypot(p.x - x, p.z - z) < p.r * 0.7)) continue;
      beds[Math.floor(r() * beds.length)].push({ x, y: heightAt(x, z) - 0.16 * s, z, ry: r() * TAU, s, sy: s * (0.7 + r() * 0.5), colour: r() < 0.08 ? new THREE.Color(1.5, 0.72, 0.34) : new THREE.Color().setHSL(0.17 + r() * 0.17, 0.3, 0.62 + r() * 0.24) });
    } }
  { const near = sides > 40 ? 30 : 12, plain = leafMaterial(tex.leaves, tex.leaves_n, -1, near), close = leafMaterial(tex.leaves, tex.leaves_n, 1, near);
    mounds.forEach((g, i) => scatter(scene, g, plain, beds[i], { cast: quality.plantShadows, far: 190, cell: 80 }));
    heaps.forEach((clumps, i) => scatterNear(scene, bush(clumps, (sides > 40 ? 30 : 14), 300 + i, KIND[i], (sides > 40 ? 96 : 60) - KIND[i] * (sides > 40 ? 34 : 20), sides > 40 ? 2 : 1), close, beds[i], near)); }

  // Vines over the edges of the valley's cliffs.
  const veil = new Leaves(), hung = [], tufts = [];
  for (let k = 0; k < 5; k++) {
    const x = (k - 2) * 1.5 + rnd(), z = 0.35 + rnd() * 0.5, long = 3.5 + rnd() * 7, wide = 1.4 + rnd() * 1.6, top = (rnd() - 0.6) * 2.4, base = veil.count;
    tufts.push({ at: vec(x, top - 0.1, z), size: wide * (0.42 + rnd() * 0.2), dir: vec(0, -0.2, 1) }, { at: vec(x + rnd() - 0.5, top - 0.7 - rnd(), z), size: wide * 0.36, dir: vec(rnd() - 0.5, -0.4, 1).normalize() });
    for (let j = 0; j <= 4; j++) for (const u of [0, 1]) veil.point(vec(x + (u - 0.5) * wide, top - long * j / 4, z + Math.sin(j) * 0.25 + (u - 0.5) * 0.3), vec(0, 0.35, 0.94), 3, u, j / 4, j * 0.06, 0.95 - 0.08 * j);
    for (let j = 0; j < 4; j++) veil.index.push(base + j * 2, base + j * 2 + 2, base + j * 2 + 1, base + j * 2 + 1, base + j * 2 + 2, base + j * 2 + 3);
  }
  for (let tries = 0; tries < 6000 && hung.length < quality.mounds * 0.28; tries++) {
    const x = (rnd() - 0.5) * 392, z = (rnd() - 0.5) * 392, dx = heightAt(x + 1.5, z) - heightAt(x - 1.5, z), dz = heightAt(x, z + 1.5) - heightAt(x, z - 1.5), steep = Math.hypot(dx, dz) / 3;
    if (steep < 1.5 || FALLS.some(f => Math.abs((x - f.x) * f.dz - (z - f.z) * f.dx) < f.width * 0.62 && Math.hypot(x - f.x, z - f.z) < 30)) continue;
    const s = 0.7 + rnd() * 0.7;
    hung.push({ x: x - dx / (steep * 3) * 0.9, y: heightAt(x, z) + 1.2, z: z - dz / (steep * 3) * 0.9, ry: Math.atan2(-dx, -dz), tilt: -Math.min(0.5, 1 / steep), s, colour: new THREE.Color().setHSL(0.2 + rnd() * 0.12, 0.35, 0.6 + rnd() * 0.25) });
  }
  const over = mergeGeometries([veil.geometry(), crownOf({ clumps: tufts, drapes: [] }, 6, 17, { ivy: false })]);
  scatter(scene, over, leaves, hung, { far: 200, cell: 80 });

  // A crest of trees and bushes along the top of the falls' cliffs, so that they end in green against the sky.
  {
    const r = random(808), crest = slim.map(() => []), tuft = mounds.map(() => []);
    for (let tries = 0, n = 0; tries < 6000 && n < 150; tries++) {
      const f = FALLS[r() < 0.8 ? 0 : 1], side = (r() - 0.5) * 170, back = 2 + r() ** 1.5 * 46;
      const x = f.x - f.dx * back + f.dz * side, z = f.z - f.dz * back + f.dx * side;
      if (Math.max(Math.abs(x), Math.abs(z)) > HALF - 1 || Math.abs(side) < f.width * 0.62) continue;
      const y = heightAt(x, z), steep = Math.hypot(heightAt(x + 1.5, z) - heightAt(x - 1.5, z), heightAt(x, z + 1.5) - heightAt(x, z - 1.5)) / 3;
      if (y < f.high * 0.62 || steep > 1.1) continue;
      n++;
      const s = 0.2 + r() * 0.26, colour = new THREE.Color().setHSL(0.18 + r() * 0.16, 0.32, 0.72 + r() * 0.2);
      if (n % 3 === 0) crest[n % 2].push({ x, y: y - 0.3, z, ry: r() * TAU, s, tilt: (r() - 0.5) * 0.12, colour });
      else tuft[n % 4].push({ x, y: y - 0.5, z, ry: r() * TAU, s: 1.8 + r() * 2.6, sy: 1.6 + r() * 2.4, colour });
    }
    slim.forEach((tree, i) => {
      if (!crest[i].length) return;
      scatter(scene, plain(...slimOf([5, 9][i], i)).trunk, bark, bare(crest[i]), { cell: 120 });
      scatter(scene, crownOf(tree, Math.ceil(cards * 0.8), 51 + i, { kind: i ? 1 : 2, deep: 1.7, lite: true }), leaves, crest[i], { cell: 120 });
    });
    mounds.forEach((g, i) => tuft[i].length && scatter(scene, g, leaves, tuft[i], { cell: 120 }));
  }

  // Beyond the valley walls: a ring of giants fading into the haze.
  const ring = [];
  for (let i = 0; i < 130; i++) {
    const a = i / 130 * TAU + rnd() * 0.04, d = 1 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a)));
    const reach = (192 + rnd() * 60) * d;
    const x = Math.cos(a) * reach, z = Math.sin(a) * reach;
    if (blocksSky(x, z)) continue;
    const inside = Math.max(Math.abs(x), Math.abs(z)) < HALF;
    ring.push({ x, y: inside ? heightAt(x, z) - 1 : x < -170 && z > 100 && z < 220 ? -1.6 : 18 + rnd() * 8, z, ry: rnd() * TAU, s: 0.75 + rnd() * 0.6, colour: tint() });
  }
  scatter(scene, far.trunk, bark, bare(ring), { cell: 130, receive: false });
  scatter(scene, crownOf(far, Math.ceil(cards * 0.6), 61, { ivy: false }), leaves, ring, { cell: 130, receive: false });

  addRoots(scene, bark, sides > 40);
  hangLanterns(scene, rnd, grown.flat().map(t => [giants[t.kind], t]), [elder, elderAt]);
  return { bark, leaves, giants: sets.giants.flat(), elder: elderAt };
}

/** Roots of the great trees: they leave the foot at its fins, snake over the ground as it lies, fork, and dive under it; under the paths too. */
function addRoots(scene, bark, fine) {
  const rnd = random(515), cells = new Map();
  for (const t of [...barks, ...[...Object.values(OLD), MOTHER].map(o => ({ x: o.x, z: o.z, r: o.r, skin: o.skin }))]) {
    const floor = heightAt(t.x, t.z), n = 60, out = Array.from({ length: n }, (_, i) => t.skin(i / n * TAU, floor + 0.9)), key = `${Math.floor(t.x / 60)},${Math.floor(t.z / 60)}`;
    if (!cells.has(key)) cells.set(key, []);
    const inside = a => Math.min(...[-1.5, -0.75, 0, 0.75, 1.5].map(k => t.skin(a + k * (fine ? 0.07 : 0.15), floor + 0.9))); // the trunk is drawn with flat sides, that cut off the thin end of a buttress: begin where it surely is
    const starts = [];
    for (let i = 0; i < n; i++) {
      const fin = [1, 2, 3].every(k => out[i] >= out[(i + k) % n] && out[i] > out[(i + n - k) % n]);
      if (fin) starts.push([i, 1]); else if (rnd() < 1.1 / t.r * (fine ? 1 : 0.5)) starts.push([i, 0.55]);
    }
    for (const [i, big] of starts) for (let fork = 0; fork < (big === 1 && fine ? 3 : 1); fork++) {
      const steps = fine ? 18 : 11, a0 = (i + (fork ? (rnd() - 0.5) * 3 : 0)) / n * TAU, girth = big * (0.3 + 0.045 * t.r) * (fork ? 0.5 + rnd() * 0.25 : 0.85 + rnd() * 0.3), long = (3.2 + rnd() * 3.4 + t.r * 0.35) * (0.55 + 0.45 * big) * (fork ? 0.8 : 1) + (t.skin(a0, floor + 0.9) - inside(a0)) * 0.7;
      let a = a0 + (fork ? (fork === 1 ? 0.4 : -0.4) : 0) + (rnd() - 0.5) * 0.4, d = inside(a0) - girth * 1.3, x = t.x + Math.cos(a0) * d, z = t.z + Math.sin(a0) * d;
      const bend = rnd() * TAU, points = [], radii = [];
      for (let k = 0; k <= steps; k++) {
        const s = k / steps, thick = girth * mix(1, 0.2, s ** 0.75), under = smooth(2.7, 1.5, pathAt(x, z)) * (0.5 + girth) + smooth(0.7, 0, heightAt(x, z)) * 1.6;
        points.push(vec(x, heightAt(x, z) + thick * (0.45 - 1.6 * s ** 2.3 + 0.35 * Math.sin(bend + s * 11) * s) + girth * 0.9 * (1 - s) ** 4 - under, z));
        radii.push(thick);
        if (k && thick > 0.4 && under < 0.01) addSolid(x, z, thick * 0.7, -Infinity, heightAt(x, z) + 1.2); // round them, or over them with a jump
        a += Math.sin(bend + s * 8) * 0.3;
        x += Math.cos(a) * long / steps; z += Math.sin(a) * long / steps;
      }
      // It goes down under a path or a bank little by little, or it would stand up there like a horn.
      const step = long / steps * 0.55;
      for (let k = steps - 1; k > 0; k--) points[k].y = Math.min(points[k].y, points[k + 1].y + step);
      for (let k = 2; k <= steps; k++) points[k].y = Math.min(points[k].y, points[k - 1].y + step);
      for (let k = 0; k < steps; k++) if (points[k].y + radii[k] > heightAt(points[k].x, points[k].z) + 0.07 && Math.hypot(points[k].x - t.x, points[k].z - t.z) > inside(a0) - 0.3) addHump(points[k], points[k + 1], radii[k], radii[k + 1]);
      cells.get(key).push(limb(points, radii, fine ? (girth > 0.8 ? 18 : girth > 0.45 ? 14 : 10) : girth > 0.6 ? 12 : girth > 0.4 ? 10 : 7, 0.26));
    }
  }
  for (const list of cells.values()) {
    if (!list.length) continue;
    const mesh = new THREE.Mesh(mergeGeometries(list), bark);
    mesh.castShadow = fine;
    mesh.receiveShadow = true;
    mesh.matrixAutoUpdate = false;
    scene.add(mesh);
    watch(mesh, fine ? 110 : 70);
  }
}

/** Shelf fungi: cream and amber half-moons stepping up the trunks near the paths. */
function addShelves(scene, rnd, trees, fine) {
  const g = plate(fine ? 48 : 28, fine);
  const spots = [], m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = vec(0, 1, 0), at = vec();
  for (const [tree, t] of trees) {
    m.compose(vec(t.x, t.y, t.z), q.setFromAxisAngle(up, t.ry), vec(t.s, t.sy || t.s, t.s));
    for (let k = 0; k < 2; k++) {
      let a = rnd() * TAU, y = 1.4 + rnd() * 7, size = 0.35 + rnd() * 0.5;
      const warm = rnd();
      for (let i = 0; i < 4 + rnd() * 5; i++) {
        at.copy(tree.on(a, y, -0.05)).applyMatrix4(m);
        const colour = new THREE.Color().setHSL(0.09 + warm * 0.03, 0.4 + warm * 0.25, 0.24 + rnd() * 0.16);
        const it = { x: at.x, y: at.y, z: at.z, ry: Math.atan2(at.x - t.x, at.z - t.z) + (rnd() - 0.5) * 0.3, s: size, colour };
        if (!t.lost) spots.push(it);
        a += (rnd() - 0.5) * 0.22;
        y += size * (0.5 + rnd() * 0.6);
        size *= 0.8 + rnd() * 0.12;
      }
    }
  }
  const material = plateSkin('shelf');
  scatter(scene, g, material, spots, { far: 60, cast: true, cell: 60 });
}

/** Seed lanterns: amber pods on long stems. They light the paths. */
function hangLanterns(scene, rnd, giants, [great, elder]) {
  const pods = [], stems = [];
  const hang = (x, y, z, size, lost = false) => {
    const top = heightAt(x, z) + 44, ry = rnd() * TAU;
    if (lost || Math.hypot(x - RUIN.x, z - RUIN.z) < RUIN.r + 1.5 || Math.hypot(x - MOON.x, z - MOON.z) < MOON.r + 1.5) return;
    pods.push({ x, y, z, ry, s: size });
    stems.push({ x, y: y + size * 0.4, z, s: 1, sy: top - y });
    lamps.push(new THREE.Vector3(x, y, z));
  };
  /** Where the bark is, from the middle of a tree, in a direction and at a height. */
  const barkAt = (tree, t, a, y) => { const p = tree.on(a + t.ry, y / (t.sy || t.s)); return Math.hypot(p.x, p.z) * t.s; };
  for (const [tree, t] of giants) {
    const wanted = pathWas(t.x, t.z) < 22 ? 4 : 1;
    for (let i = 0; i < wanted; i++) {
      const a = rnd() * TAU, up = 3.4 + rnd() * 6.5, d = Math.max(t.s * (9.8 + rnd() * 6), barkAt(tree, t, a, up - 1) + 1.3), x = t.x + Math.cos(a) * d, z = t.z + Math.sin(a) * d;
      if (Math.max(Math.abs(x), Math.abs(z)) > 185) continue;
      hang(x, heightAt(x, z) + up, z, 0.7 + rnd() * 0.7, t.lost);
    }
  }
  for (let i = 0; i < 38; i++) { // the elder tree has a whole garland, some of it low and close to the bark
    const close = i % 3 === 0, a = i * 2.4, up = close ? 2.8 + rnd() * 2.4 : 3 + rnd() * 11;
    const d = Math.max(close ? 0 : 19 + rnd() * 10, barkAt(great, elder, a, up - 1) + 1.4 + rnd()), x = elder.x + Math.cos(a) * d, z = elder.z + Math.sin(a) * d;
    hang(x, heightAt(x, z) + up, z, 0.7 + rnd() * 0.9);
  }
  const swing = shader => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n${SWAY_GLSL}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        #ifdef IS_STEM
          transformed.xz += sway(instanceMatrix[3].xz, .32) * (1. - position.y);
        #else
          transformed.xz += sway(instanceMatrix[3].xz, .32) / length(instanceMatrix[0].xyz);
        #endif`);
  };
  const podMaterial = patch(new THREE.MeshStandardMaterial({ color: 0x5a3312, emissive: 0xff9a3c, emissiveIntensity: 1.7, roughness: 0.5 }), 'pod', shader => {
    swing(shader);
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying float vH;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvH = position.y;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vH;')
      .replace('#include <emissivemap_fragment>', `
        float rim = 1. - abs(dot(normalize(vNormal), normalize(vViewPosition)));
        totalEmissiveRadiance *= smoothstep(.34, -.35, vH) * (1.25 - rim * .7) + .05;`);
  });
  byHour(k => { podMaterial.emissiveIntensity = 1.7 + 1.3 * k; });
  const stemMaterial = patch(new THREE.MeshStandardMaterial({ color: 0x2b2a1c, roughness: 1 }), 'stem', shader => {
    shader.defines = { ...shader.defines, IS_STEM: 1 };
    swing(shader);
  });
  const stem = new THREE.CylinderGeometry(0.022, 0.022, 1, 4, 1, true).translate(0, 0.5, 0);
  scatter(scene, podGeometry(), podMaterial, pods, { far: 150, receive: false });
  scatter(scene, stem, stemMaterial, stems, { far: 70, receive: false });

  // Soft halos, all in one draw.
  const halo = new THREE.BufferGeometry();
  halo.setAttribute('position', new THREE.Float32BufferAttribute(pods.flatMap(p => [p.x, p.y - 0.12 * p.s, p.z]), 3));
  const points = new THREE.Points(halo, new THREE.PointsMaterial({
    map: glowTexture(), color: new THREE.Color(1.0, 0.5, 0.17).multiplyScalar(0.55), size: 4.6,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
  }));
  byHour(k => { points.material.color.setRGB(1.0, 0.5 - 0.06 * k, 0.17).multiplyScalar(0.55 + 0.25 * k); });
  scene.add(points);
}
