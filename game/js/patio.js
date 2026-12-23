// What stands on the patio of the high mosque besides its garden: a kitchen where shawarma turns before the coals and
// coffee is boiled in hot sand, tables under parasols, a corner with rugs and cushions, and at the far end a summer
// house of carved wood that looks out over the clouds.
import * as THREE from 'three';
import { vec } from './kit.js';
import { arch, slab, turned, voussoirs } from './mosque.js';
import { GLAZED, ware } from './ware.js';
import { TABLE, cafeTable, cup, machine, posts } from './cafes.js';
import { GRILL, PATIO, TERRACE, TREES } from './decks.js';
import { addBox } from './hollows.js';
import { addSolid, mix, random, smooth } from './world.js';
import { shopSign, signpost, write } from './signs.js';
import { NOISE_GLSL, patch, time } from './shading.js';

const TAU = Math.PI * 2, C8 = Math.cos(Math.PI / 8);
const HONEY = [1.3, 1.15, 0.95], WALNUT = [0.42, 0.33, 0.28], REDWOOD = [0.8, 0.5, 0.36], PALE = [0.88, 0.79, 0.65], GOLD = [1, 0.72, 0.3], COPPER = [0.78, 0.36, 0.18], WHITE = [1, 1, 1];
const TEAL = [0.05, 0.27, 0.3], CREAM = [0.95, 0.86, 0.68], SAFFRON = [0.9, 0.5, 0.12], MADDER = [0.55, 0.11, 0.09], INDIGO = [0.06, 0.1, 0.3], SOIL = [0.1, 0.066, 0.042];
const COFFEE = [0.05, 0.022, 0.01], BREAD = [0.86, 0.66, 0.4], CHAR = [0.24, 0.12, 0.05], MILK = [0.95, 0.92, 0.84];
const PETALS = [[1.35, 0.3, 0.5], [1.45, 1.38, 1.22], [0.72, 0.42, 1.35], [1.5, 1.05, 0.2], [1.45, 0.55, 0.1]];
const shade = (c, k) => [c[0] * k, c[1] * k, c[2] * k];
const shift = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z), turn = a => new THREE.Matrix4().makeRotationY(a);

/** Two squares, one turned upon the other: the outline of an eight-pointed star of radius r. */
const star = r => Array.from({ length: 16 }, (_, k) => { const a = k / 16 * TAU, q = k % 2 ? r * 0.7654 / Math.cos(Math.PI / 8) * C8 : r; return [Math.sin(a) * q, Math.cos(a) * q]; });

// -- meat and coals ---------------------------------------------------------------------------------------

/** Slices pressed upon each other on a spit, wider above; the hot side is brown and crisp. */
function stack(rnd, high, wide, fine) {
  const around = fine < 1 ? 40 : 84, rows = fine < 1 ? 44 : 110, P = [], index = [], outline = [[0, 0.3], [0.04, 0.5], [0.22, 0.66], [0.5, 0.86], [0.76, 1], [0.92, 0.97], [0.985, 0.72], [1, 0.05]];
  const slices = Array.from({ length: 24 }, () => ({ ox: (rnd() - 0.5) * 0.02, oz: (rnd() - 0.5) * 0.02, r: 0.95 + rnd() * 0.09, lobes: Array.from({ length: 4 }, (_, i) => [rnd() * TAU, (rnd() * 0.05) / (1 + i * 0.4)]) }));
  const width = t => { for (let i = 1; i < outline.length; i++) if (t <= outline[i][0]) { const [a, b] = [outline[i - 1], outline[i]]; return mix(a[1], b[1], (t - a[0]) / (b[0] - a[0])); } return 0.05; };
  for (let j = 0; j <= rows; j++) for (let k = 0; k <= around; k++) {
    const t = j / rows, a = k / around * TAU, s = Math.min(slices.length - 1, Math.floor(t * slices.length)), f = t * slices.length - s, q = slices[s];
    let r = q.r + 0.028 * Math.sin(Math.PI * Math.min(1, f)) ** 0.5 - 0.02;
    q.lobes.forEach(([at, much], i) => { r += much * Math.sin(a * (i + 2) + at); });
    r *= width(t) * wide;
    P.push(Math.sin(a) * r + q.ox * width(t), t * high, Math.cos(a) * r + q.oz * width(t));
  }
  for (let j = 0; j < rows; j++) for (let k = 0; k < around; k++) { const a = j * (around + 1) + k, b = a + around + 1; index.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

const meat = () => patch(new THREE.MeshStandardMaterial({ roughness: 0.42, envMapIntensity: 0.9 }), 'shawarma', shader => {
  shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vCut; varying float vHot;')
    .replace('#include <begin_vertex>', '#include <begin_vertex>\nvCut = position;')
    .replace('#include <defaultnormal_vertex>', '#include <defaultnormal_vertex>\nvHot = max(dot(normalize(mat3(modelMatrix) * objectNormal), uCoals), 0.);')
    .replace('#include <clipping_planes_pars_vertex>', '#include <clipping_planes_pars_vertex>\nuniform vec3 uCoals;');
  shader.uniforms.uCoals = coals;
  shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vCut; varying float vHot; uniform float uTime; float crisp_, fat_; ${NOISE_GLSL}`)
    .replace('#include <color_fragment>', `#include <color_fragment>
      { float round_ = atan(vCut.x, vCut.z), y = vCut.y * 78. + vnoise(vec2(round_ * 2.5 + 9., vCut.y * 12.)) * 2.2, id = floor(y), f = fract(y);
        float grain = fbm2(vec2(round_ * 26., y * 1.4)), one = hash21(vec2(id, 3.)), seam = smoothstep(.0, .16, f) * smoothstep(1., .84, f);
        crisp_ = smoothstep(.42, .75, fbm2(vec2(round_ * 7. + one * 9., y * .55)) + (grain - .5) * .5);
        fat_ = smoothstep(.62, .8, vnoise(vec2(round_ * 9. + one * 31., y * .9 + 5.)));
        vec3 c = mix(vec3(.36, .125, .04), vec3(.56, .25, .09), one * .6 + grain * .5);
        c = mix(c, vec3(.72, .45, .2), fat_ * .55);
        c = mix(c, vec3(.085, .03, .012), crisp_ * .78);
        diffuseColor.rgb = c * mix(.42, 1.08, seam); }`)
    .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(.3, .62, crisp_) - .1 * fat_;')
    .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      totalEmissiveRadiance += diffuseColor.rgb * vec3(2.4, .85, .22) * pow(vHot, 1.4) * (.9 + .12 * sin(uTime * 7.) * sin(uTime * 3.1 + 1.));`);
});
const coals = { value: vec(0, 0, 1) }; // which way the coals lie from the meat

/** A wall of coals behind a grate: dark lumps with fire between them. */
const embers = () => patch(new THREE.MeshBasicMaterial({ toneMapped: true }), 'coals', shader => {
  shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vOn;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOn = uv;');
  shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec2 vOn; uniform float uTime; ${NOISE_GLSL}`)
    .replace('#include <color_fragment>', `
      vec2 q = vOn * vec2(9., 22.), c = floor(q), f = fract(q); float d1 = 9., d2 = 9., own = 0.;
      for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) { vec2 g = vec2(float(i), float(j)); float h = hash21(c + g); vec2 o = g + .5 + .4 * sin(vec2(h * 40., h * 91.)) - f; float d = dot(o, o); if (d < d1) { d2 = d1; d1 = d; own = h; } else if (d < d2) d2 = d; }
      float gap = 1. - smoothstep(.0, .2, sqrt(d2) - sqrt(d1)), breath = .75 + .35 * vnoise(vOn * vec2(2., 3.) + vec2(uTime * .5, -uTime * .9)) + .12 * sin(uTime * 5. + own * 20.);
      float heat = (gap * .95 + .5 * smoothstep(.55, 1.1, own + .35 * vnoise(q * 2. + uTime * .2))) * breath * smoothstep(0., .06, vOn.x) * smoothstep(1., .94, vOn.x);
      diffuseColor.rgb = mix(vec3(.02, .012, .01), vec3(3.2, .62, .06), clamp(heat, 0., 1.)) + vec3(2.2, 1.5, .5) * max(heat - .95, 0.) * 2.;`);
});

// -- the patio ----------------------------------------------------------------------------------------------

/** `court` stands where the way in meets the deck, z towards the gate; pool(at, power) sheds lamplight. */
export function addPatio(scene, yard, court, pool, quality) {
  const { stone, tile, glaze, carved, cedar, gold, timber, cloth, glow, carpet } = yard, fine = quality.town, rnd = random(6161), floor = PATIO.y, all = new THREE.Group();
  let base = court;
  const place = (m = new THREE.Matrix4()) => yard.place(base.clone().multiply(m)), world = (x, y, z, m = new THREE.Matrix4()) => vec(x, y, z).applyMatrix4(m).applyMatrix4(base);
  const solid = (x, z, r, high, m) => { const p = world(x, 0, z, m); addSolid(p.x, p.z, r, floor - 0.6, floor + high); };
  const trim = (points, r, z, kit = gold, colour = GOLD, closed = false) => kit.pole(points.map(([a, b]) => vec(a, b, z)), r, 6, colour, { closed });
  const lit = from => { for (let i = from; i < glow.count; i++) glow.uv.splice(i * 2, 2, 0.985, 0.985); };
  const cushion = (at, w, d, h, colour, m) => { // stuffed, with a seam and a tassel at each corner
    const p = (u, v, up) => { const x = u * 2 - 1, z = v * 2 - 1, swell = Math.sqrt(Math.max(0, (1 - x ** 4) * (1 - z ** 4))), k = 1 - 0.07 * (1 - swell); return vec(x * w / 2 * k, up * h / 2 * swell, z * d / 2 * k).applyMatrix4(m).add(at); };
    const lines = [0, 0.045, 0.1, 0.104, 0.15, 0.154, 0.33, 0.5, 0.67, 0.846, 0.85, 0.896, 0.9, 0.955, 1], n = lines.length - 1, on = t => lines[Math.round(t * n)]; // a braid sewn on, with a sharp edge
    cloth.sheet((u, v) => p(on(u), on(v), 1), n, n, colour, { trim: (u, v) => { const e = Math.max(Math.abs(on(u) - 0.5), Math.abs(on(v) - 0.5)); return e > 0.348 && e < 0.397 ? CREAM : null; } });
    cloth.sheet((u, v) => p(1 - u, v, -1), 8, 6, shade(colour, 0.8));
  };
  place();

  // -- stars of joined wood let into the boards
  const inlay = (x, z, r, a = 0) => {
    const flat = y => shift(x, y, z).multiply(turn(a)).multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2)), ring = (r0, r1) => { const s = new THREE.Shape().absarc(0, 0, r1, 0, TAU); s.holes.push(new THREE.Path().absarc(0, 0, r0, 0, TAU, true)); return new THREE.ShapeGeometry(s, 40); }, plain = points => new THREE.ShapeGeometry(new THREE.Shape(points.map(p => new THREE.Vector2(...p))));
    cedar.add(ring(r * 0.93, r), flat(0.03), WALNUT);
    cedar.add(new THREE.CircleGeometry(r * 0.93, 40), flat(0.028), shade(HONEY, 0.72));
    cedar.add(ring(r * 0.86, r * 0.885), flat(0.032), WALNUT);
    cedar.add(plain(star(r * 0.84)), flat(0.034), WALNUT);
    tile.add(plain(star(r * 0.78)), flat(0.037), [0.5, 0.48, 0.46], 0.8); // flat in the sun: half as pale as on a wall
    cedar.add(plain(star(r * 0.36)), flat(0.04), WALNUT);
    cedar.add(plain(star(r * 0.31)), flat(0.043), HONEY);
  };
  inlay(-15.4, 4.6, 2.3, GRILL.face);
  inlay(0, -21.2, 1.75);

  // -- the kitchen
  base = court.clone().multiply(shift(GRILL.x, 0, GRILL.z)).multiply(turn(GRILL.face));
  place();
  const W = 2.55, top = 1.06, front = 0.42, back = -1.9;
  const box = (x, z, along, across, high) => { const c = world(x, 0, z); addBox(c.x, c.z, along, across, -TERRACE.way - GRILL.face, floor - 0.5, floor + high); };
  { // the counter: arches of carved wood under a thick board
    const n = 6, bay = 2 * W / n;
    cedar.beam(vec(-W, 0.09, 0.14), vec(W, 0.09, 0.14), 0.42, 0.18, WALNUT);
    cedar.beam(vec(-W, 0.94, 0.14), vec(W, 0.94, 0.14), 0.42, 0.14, HONEY);
    for (let k = 0; k <= n; k++) cedar.beam(vec(-W + k * bay, 0.12, 0.32), vec(-W + k * bay, 0.96, 0.32), 0.09, 0.1, HONEY);
    for (let k = 0; k < n; k++) {
      const x = -W + (k + 0.5) * bay, m = shift(x, 0, 0.26), w = bay - 0.16;
      place(m);
      carved.add(slab(arch(w, 0.18, 0.42, 7), [], 0.02), new THREE.Matrix4(), WHITE, 0.62);
      cedar.add(slab([[-bay / 2, 0.16], [bay / 2, 0.16], [bay / 2, 0.92], [-bay / 2, 0.92]], [arch(w, 0.18, 0.42, 7)], 0.05), new THREE.Matrix4(), REDWOOD);
      trim(arch(w - 0.01, 0.18, 0.42, 7), 0.011, 0.055);
    }
    place();
    for (const s of [-1, 1]) for (let k = 0; k < 4; k++) cedar.beam(vec(s * (W - 0.02), 0.04, 0.2 - k * 0.2), vec(s * (W - 0.02), 0.96, 0.2 - k * 0.2), 0.19, 0.05, shade(HONEY, 0.86 + rnd() * 0.2));
    cedar.plank(vec(-W - 0.12, top, front), vec(W + 0.12, top, front), vec(W + 0.12, top, -0.42), vec(-W - 0.12, top, -0.42), 0.075, [0.62, 0.47, 0.36]);
    gold.pole([vec(-W - 0.12, top - 0.035, front + 0.012), vec(W + 0.12, top - 0.035, front + 0.012)], 0.013, 6, GOLD);
    gold.pole([vec(-W, 0.2, front + 0.1), vec(W, 0.2, front + 0.1)], 0.022, 7, GOLD);
    for (let k = 0; k <= 3; k++) gold.pole([vec(mix(-W + 0.1, W - 0.1, k / 3), 0.2, front + 0.1), vec(mix(-W + 0.1, W - 0.1, k / 3), 0.2, 0.3)], 0.014, 5, GOLD);
    box(0, 0, W + 0.14, front, 1.5);
  }

  // The coals and the two spits before them, at the left end where everybody passes.
  const spits = [{ x: -1.98, high: 0.82, wide: 0.225 }, { x: -1.2, high: 0.66, wide: 0.185 }], hearth = -0.14;
  stone.beam(vec(-2.42, top + 0.03, -0.02), vec(-0.82, top + 0.03, -0.02), 0.72, 0.05, [0.2, 0.19, 0.18]);
  for (const [z, x0, x1] of [[0.34, -2.42, -0.82], [-0.38, -2.42, -0.82]]) gold.beam(vec(x0, top + 0.06, z), vec(x1, top + 0.06, z), 0.03, 0.07, GOLD);
  for (const x of [-2.42, -0.82]) gold.beam(vec(x, top + 0.06, -0.38), vec(x, top + 0.06, 0.34), 0.03, 0.07, GOLD);
  stone.beam(vec(-1.6, top + 0.06, -0.62), vec(-1.6, top + 1.08, -0.62), 0.2, 1.6, [0.13, 0.12, 0.115]); // the fire box
  gold.beam(vec(-2.42, top + 1.1, -0.58), vec(-0.78, top + 1.1, -0.58), 0.34, 0.07, COPPER);
  for (const x of [-2.4, -1.6, -0.8]) gold.beam(vec(x, top + 0.06, -0.5), vec(x, top + 1.08, -0.5), 0.05, 0.07, COPPER);
  for (let k = 0; k <= 7; k++) gold.pole([vec(-2.4, top + 0.12 + k * 0.13, -0.475), vec(-0.8, top + 0.12 + k * 0.13, -0.475)], 0.007, 5, [0.3, 0.2, 0.14]);
  cedar.beam(vec(-2.42, top - 0.5, -0.62), vec(-0.78, top - 0.5, -0.62), 0.24, 1.1, WALNUT);
  { // a hood of beaten copper over it, and its flue
    const low = top + 1.36, a = [-2.62, -0.58], z = [-0.82, 0.3], up = 0.52, m = [-1.86, -1.34], n = [-0.66, -0.36], p = (x, y, q) => vec(x, y, q);
    const faces = [[p(a[0], low, z[1]), p(a[1], low, z[1]), p(m[1], low + up, n[1]), p(m[0], low + up, n[1])], [p(a[1], low, z[1]), p(a[1], low, z[0]), p(m[1], low + up, n[0]), p(m[1], low + up, n[1])], [p(a[0], low, z[0]), p(a[0], low, z[1]), p(m[0], low + up, n[1]), p(m[0], low + up, n[0])], [p(a[1], low, z[0]), p(a[0], low, z[0]), p(m[0], low + up, n[0]), p(m[1], low + up, n[0])]];
    for (const [q, r, s, t] of faces) { gold.quad(q, r, s, t, [0, 0, 1, 1], COPPER); gold.quad(r, q, t, s, [0, 0, 1, 1], shade(COPPER, 0.4)); }
    for (const [q, r] of [[0, 1], [1, 2], [2, 3], [3, 0]]) { const c = [p(a[0], low, z[1]), p(a[1], low, z[1]), p(a[1], low, z[0]), p(a[0], low, z[0])]; gold.pole([c[q], c[r]], 0.022, 6, GOLD); }
    turned(gold, vec(-1.6, low + up - 0.02, -0.51), [[0.2, 0], [0.14, 0.12], [0.13, 1.2]], 14, COPPER);
    turned(gold, vec(-1.6, low + up + 1.26, -0.51), [[0.24, 0], [0.12, 0.12], [0.01, 0.17]], 14, COPPER);
    for (const [x, q] of [[a[0], z[1]], [a[1], z[1]]]) gold.pole([vec(x, low, q), vec(x, 2.62, q)], 0.01, 5, GOLD);
    yard.smokes.push([world(-1.6, low + up + 1.4, -0.51), 0.7]);
  }
  const fire = new THREE.Mesh(new THREE.PlaneGeometry(1.52, 0.98), embers()), flesh = meat(), turning = spits.map(({ x, high, wide }, i) => {
    const m = new THREE.Mesh(stack(rnd, high, wide, fine), flesh);
    m.position.copy(world(x, top + 0.13, hearth)); m.castShadow = true;
    all.add(m);
    gold.pole([vec(x, top + 0.04, hearth), vec(x, top + 0.13 + high + 0.17, hearth)], 0.011, 7, GOLD);
    turned(gold, vec(x, top + 0.055, hearth), [[wide * 1.25, 0], [wide * 1.28, 0.02], [wide * 0.8, 0.03], [0.03, 0.075]], 24, shade(GOLD, 0.8));
    const q = top + 0.13 + high;
    turned(stone, vec(x, q - 0.012, hearth), [[0.02, 0], [0.056, 0.02], [0.062, 0.045], [0.045, 0.075], [0.01, 0.086]], 14, i ? [0.8, 0.66, 0.1] : [0.62, 0.07, 0.035]); // a lemon on one, a tomato on the other
    turned(stone, vec(x, q + 0.07, hearth), [[0.02, 0], [0.036, 0.016], [0.034, 0.04], [0.008, 0.055]], 12, i ? [0.62, 0.07, 0.035] : [0.86, 0.78, 0.66]);
    turned(gold, vec(x, q + 0.17, hearth), [[0.012, 0], [0.024, 0.018], [0.002, 0.045]], 9, GOLD);
    for (let k = 0; k < 70; k++) { // shavings that have fallen round it
      const a = rnd() * TAU, r = wide * (1.1 + rnd() * 0.75), p = vec(x + Math.cos(a) * r, top + 0.062 + rnd() * 0.012, hearth + Math.sin(a) * r * 0.85), b = rnd() * TAU, u = vec(Math.cos(b), 0.25 * (rnd() - 0.5), Math.sin(b)).multiplyScalar(0.012 + rnd() * 0.016), v = vec(-Math.sin(b), 0.3, Math.cos(b)).multiplyScalar(0.007);
      if (p.z > 0.3 || p.z < -0.42) continue;
      stone.quad(p.clone().sub(u).add(v), p.clone().add(u).add(v), p.clone().add(u).sub(v), p.clone().sub(u).sub(v), [0, 0, 0.1, 0.1], shade([0.3, 0.115, 0.04], 0.45 + rnd() * 0.9));
    }
    return m;
  });
  fire.position.copy(world(-1.6, top + 0.58, -0.505)); fire.rotation.y = TERRACE.way + GRILL.face;
  all.add(fire);
  coals.value.set(0, 0, -1).applyAxisAngle(vec(0, 1, 0), TERRACE.way + GRILL.face);
  pool(world(-1.6, top + 0.6, 0.5), 0.9); yard.haloAt(vec(-1.6, top + 0.55, -0.3));
  { // the long knife and the pan it scrapes into
    const p = vec(-0.66, top + 0.012, 0.18);
    gold.beam(p, p.clone().add(vec(0.05, 0, -0.4)), 0.028, 0.004, [0.62, 0.62, 0.66]);
    cedar.beam(p.clone().add(vec(-0.014, 0.004, 0.11)), p.clone().add(vec(0, 0.004, 0)), 0.026, 0.022, WALNUT);
  }

  // What goes into the bread, in bowls, and the bread itself.
  const heap = (x, z, r, bits, sizes, high = 0.055) => {
    turned(glaze, vec(x, top, z), [[r * 0.5, 0], [r * 0.56, 0.012], [r * 0.98, 0.062], [r * 1.04, 0.075], [r * 0.95, 0.072], [r * 0.86, 0.045]], 18, [0.05, 0.3, 0.34]);
    turned(stone, vec(x, top, z), [[r * 0.93, 0.052], [r * 0.6, 0.052 + high * 0.6], [0.002, 0.052 + high]], 14, shade(bits[0], 0.6));
    for (let k = 0; k < (fine < 1 ? 26 : 60); k++) {
      const a = rnd() * TAU, q = Math.sqrt(rnd()) * r * 0.9, h = 0.054 + high * (1 - q / r) + 0.004, b = rnd() * TAU, s = sizes * (0.7 + rnd() * 0.6), c = vec(x + Math.cos(a) * q, top + h, z + Math.sin(a) * q);
      stone.beam(c.clone().add(vec(Math.cos(b) * s, (rnd() - 0.5) * s, Math.sin(b) * s)), c.clone().sub(vec(Math.cos(b) * s, (rnd() - 0.5) * s, Math.sin(b) * s)), s * 0.7, s * 0.55, shade(bits[Math.floor(rnd() * bits.length)], 0.75 + rnd() * 0.5));
    }
  };
  heap(-0.42, -0.2, 0.115, [[0.66, 0.08, 0.035], [0.74, 0.16, 0.06], [0.8, 0.3, 0.14]], 0.013); // tomatoes
  heap(-0.15, -0.2, 0.115, [[0.2, 0.36, 0.06], [0.42, 0.5, 0.16], [0.62, 0.66, 0.36]], 0.012); // cucumber
  heap(0.12, -0.2, 0.115, [[0.42, 0.07, 0.2], [0.7, 0.5, 0.62], [0.55, 0.16, 0.34]], 0.014); // red onion
  heap(-0.28, 0.06, 0.1, [[0.07, 0.22, 0.03], [0.1, 0.3, 0.05], [0.05, 0.16, 0.02]], 0.009, 0.07); // parsley
  heap(-0.02, 0.06, 0.1, [[0.76, 0.32, 0.46], [0.85, 0.45, 0.58]], 0.017); // pickled turnip
  for (const [x, z, c] of [[0.36, -0.2, MILK], [0.36, 0.02, [0.62, 0.16, 0.05]]]) { // garlic sauce, and the hot one
    turned(stone, vec(x, top, z), [[0.05, 0], [0.085, 0.03], [0.09, 0.075], [0.08, 0.075], [0.075, 0.055]], 18, PALE);
    turned(stone, vec(x, top, z), [[0.078, 0.06], [0.04, 0.066], [0.002, 0.07]], 18, c);
    gold.pole([vec(x + 0.02, top + 0.065, z), vec(x + 0.09, top + 0.15, z - 0.05), vec(x + 0.12, top + 0.19, z - 0.07)], 0.006, 5, GOLD);
  }
  for (let k = 0; k < 12; k++) turned(stone, vec(0.68 + (rnd() - 0.5) * 0.02, top + 0.012 + k * 0.0125, -0.18 + (rnd() - 0.5) * 0.02), [[0.005, -0.002], [0.128, -0.001], [0.137, 0.004], [0.128, 0.011], [0.06, 0.013 + 0.004 * rnd()], [0.004, 0.011]], 22, shade(BREAD, 0.82 + rnd() * 0.25), { shade: (y, a) => 1 - 0.28 * Math.max(0, Math.sin(a * 5 + k * 2) * Math.sin(a * 3 + k)) }); // flat breads
  const wrap = (at, a, lean = 0) => { // rolled up in paper, with what is inside showing at the top
    const m = shift(at.x, at.y, at.z).multiply(turn(a)).multiply(new THREE.Matrix4().makeRotationX(lean)), long = 0.2;
    place(m);
    stone.lathe([[0.004, 0], [0.027, 0.006], [0.034, 0.06], [0.038, long * 0.68], [0.0385, long * 0.7]], 14, MILK, { shade: (y, t) => 0.86 + 0.16 * Math.sin(t * 2 + y * 60) });
    stone.lathe([[0.034, long * 0.6], [0.036, long * 0.86], [0.033, long * 0.96], [0.027, long * 0.93]], 14, BREAD, { shade: (y, t) => 0.8 + 0.22 * Math.sin(t * 3 + y * 40) });
    for (let k = 0; k < 13; k++) { const b = rnd() * TAU, r = Math.sqrt(rnd()) * 0.025, s = 0.008 + rnd() * 0.006, c = vec(Math.cos(b) * r, long * 0.93 + rnd() * 0.02, Math.sin(b) * r); stone.beam(c.clone().add(vec(s, s * 0.5, 0)), c.clone().sub(vec(s, 0, s * 0.6)), s, s * 0.8, [[0.4, 0.16, 0.06], [0.12, 0.32, 0.05], [0.66, 0.1, 0.05], MILK, [0.46, 0.2, 0.08]][k % 5]); }
    place();
  };
  { // finished ones, waiting in a rack of holes
    const x0 = -0.44, z = 0.3;
    for (const h of [0.03, 0.12]) cedar.beam(vec(x0 - 0.06, top + h, z), vec(x0 + 0.94, top + h, z), 0.1, 0.016, h > 0.1 ? HONEY : WALNUT);
    for (const s of [0, 1]) cedar.beam(vec(x0 - 0.05 + s * 0.98, top, z), vec(x0 - 0.05 + s * 0.98, top + 0.13, z), 0.1, 0.02, WALNUT);
    for (let k = 0; k < 8; k++) if (k !== 5) wrap(vec(x0 + 0.03 + k * 0.12, top + 0.03, z), k * 1.7, 0.05 * Math.sin(k * 3));
  }
  { // sweets in syrup, cut in diamonds, green with pistachio
    const c = vec(1.12, top, -0.16);
    turned(gold, c, [[0.17, 0], [0.19, 0.02], [0.2, 0.035], [0.185, 0.03], [0.17, 0.012]], 26, COPPER);
    for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) {
      const x = (i + j) * 0.03, z = (i - j) * 0.05; if (Math.hypot(x, z) > 0.15) continue;
      const q = (h, k) => [[-0.027, 0], [0, 0.045], [0.027, 0], [0, -0.045]].map(([a, b]) => c.clone().add(vec(x + a * k, h, z + b * k))), hi = q(0.05, 0.92), lo = q(0.014, 0.96);
      stone.quad(...hi, [0, 0, 0.1, 0.1], shade([0.72, 0.4, 0.1], 0.8 + rnd() * 0.4));
      for (let e = 0; e < 4; e++) stone.quad(lo[e], lo[(e + 1) % 4], hi[(e + 1) % 4], hi[e], [0, 0, 0.1, 0.1], [0.6, 0.36, 0.13], [0.6, 0.6, 1, 1]);
      turned(stone, c.clone().add(vec(x, 0.049, z)), [[0.016, 0], [0.01, 0.006], [0.001, 0.008]], 6, [0.2, 0.36, 0.05]);
    }
  }

  // Coffee, boiled in a tray of hot sand; and the brass machine for those in a hurry.
  {
    const x = 1.78, z = 0.06, a = 0.36, b = 0.23, sand = [0.8, 0.56, 0.3];
    for (const [x0, z0, x1, z1] of [[-a, b, a, b], [-a, -b, a, -b], [-a, -b, -a, b], [a, -b, a, b]]) gold.beam(vec(x + x0, top + 0.07, z + z0), vec(x + x1, top + 0.07, z + z1), 0.024, 0.14, COPPER);
    stone.sheet((u, v) => { const px = mix(-a, a, u), pz = mix(-b, b, v); return vec(x + px, top + 0.112 + 0.012 * Math.sin(px * 23 + 2 * Math.sin(pz * 19)) * Math.cos(pz * 27), z + pz); }, 20, 14, sand, { trim: (u, v) => shade(sand, 0.8 + 0.4 * rnd()) });
    for (const [px, pz, s, q] of [[-0.24, 0.08, 1, 0.5], [-0.02, -0.08, 1.12, -0.4], [0.2, 0.09, 0.9, 0.9], [0.24, -0.12, 0.82, -1]]) {
      const c = vec(x + px, top + 0.095, z + pz), r = [[0.048, 0], [0.056, 0.012], [0.054, 0.045], [0.04, 0.075], [0.048, 0.096], [0.044, 0.095]].map(([w, h]) => [w * s, h * s]);
      turned(gold, c, r, 18, COPPER); turned(stone, c.clone().add(vec(0, 0.086 * s, 0)), [[0.043 * s, 0], [0.03 * s, 0.006], [0.002, 0.008]], 14, [0.3, 0.16, 0.075]);
      gold.pole([c.clone().add(vec(Math.sin(q) * 0.045 * s, 0.085 * s, Math.cos(q) * 0.045 * s)), c.clone().add(vec(Math.sin(q) * 0.26 * s, 0.15 * s, Math.cos(q) * 0.26 * s))], [0.007, 0.005], 6, GOLD);
      yard.smokes.push([world(c.x, c.y + 0.12, c.z), 0.07]);
    }
    machine(yard, vec(1.52, top, -0.86));
    cedar.beam(vec(1.0, top - 0.04, -0.86), vec(2.5, top - 0.04, -0.86), 0.5, 0.06, HONEY); // the shelf it stands on
    for (const q of [1.05, 2.45]) cedar.beam(vec(q, 0, -0.86), vec(q, top - 0.05, -0.86), 0.44, 0.07, WALNUT);
    for (let k = 0; k < 6; k++) cup(yard, vec(1.26 + (k % 3) * 0.1, top, 0.2 + Math.floor(k / 3) * 0.11), 0.8, [PALE, TEAL, PALE, SAFFRON, PALE, MADDER][k], k % 2 === 0);
    turned(gold, vec(2.36, top, 0.14), [[0.075, 0], [0.095, 0.03], [0.1, 0.09], [0.05, 0.17], [0.034, 0.23], [0.05, 0.255], [0.03, 0.29], [0.008, 0.35], [0.014, 0.365], [0.001, 0.38]], 20, GOLD); // the tall pot with a beak
    gold.pole([vec(2.28, top + 0.1, 0.17), vec(2.2, top + 0.17, 0.2), vec(2.15, top + 0.25, 0.22)], [0.024, 0.014, 0.006], 7, GOLD);
    gold.pole([vec(2.42, top + 0.22, 0.12), vec(2.52, top + 0.21, 0.09), vec(2.52, top + 0.1, 0.09), vec(2.45, top + 0.06, 0.12)], 0.009, 6, GOLD);
  }

  // Behind: shelves with jars of spice, pans and strings of garlic and peppers.
  for (const x of [-W, -0.5, 1.02, W]) cedar.beam(vec(x, 0, back + 0.06), vec(x, 2.5, back + 0.06), 0.3, 0.08, WALNUT);
  for (let k = 0; k < 9; k++) cedar.beam(vec(-W, 0.14 + k * 0.275, back - 0.08 - (k % 2) * 0.012), vec(W, 0.14 + k * 0.275, back - 0.08 - (k % 2) * 0.012), 0.03, 0.29, shade(REDWOOD, 0.62 + rnd() * 0.2));
  for (const h of [0.5, 1.02, 1.5, 1.96]) cedar.plank(vec(-W, h, back + 0.22), vec(W, h, back + 0.22), vec(W, h, back - 0.08), vec(-W, h, back - 0.08), 0.035, shade(HONEY, 0.9));
  const spices = [[0.62, 0.24, 0.03], [0.46, 0.06, 0.02], [0.2, 0.09, 0.03], [0.5, 0.42, 0.12], [0.24, 0.26, 0.07], [0.74, 0.46, 0.04]];
  for (const [h, kind] of [[0.5, 'pot'], [1.02, 'jar'], [1.5, 'jar'], [1.96, 'pan']]) for (let x = -W + 0.16; x < W - 0.1; x += kind === 'jar' ? 0.165 : 0.27) {
    if ([-0.5, 1.02].some(q => Math.abs(x - q) < 0.08)) continue;
    const at = vec(x + (rnd() - 0.5) * 0.03, h, back + 0.1 + (rnd() - 0.5) * 0.05), s = 0.85 + rnd() * 0.35;
    if (kind === 'jar') { ware(stone, at, [[0.045, 0], [0.056, 0.02], [0.056, 0.13], [0.04, 0.155]].map(q => q.map(v => v * s)), 15, spices[Math.floor(rnd() * 6)], GLAZED); turned(cedar, at.clone().add(vec(0, 0.155 * s, 0)), [[0.046 * s, 0], [0.046 * s, 0.024], [0.002, 0.026]], 10, HONEY); }
    else if (kind === 'pot') ware(stone, at, [[0.06, 0], [0.1, 0.06], [0.1, 0.17], [0.065, 0.24], [0.08, 0.27], [0.06, 0.26]].map(q => q.map(v => v * s)), 20, [[0.42, 0.17, 0.08], PALE, [0.1, 0.24, 0.27]][Math.floor(rnd() * 3)], 1 + Math.floor(Math.abs(x) * 9) % 3);
    else turned(gold, at, [[0.06, 0], [0.09, 0.05], [0.055, 0.12], [0.035, 0.18], [0.05, 0.2], [0.004, 0.24]].map(q => q.map(v => v * s)), 14, rnd() < 0.5 ? COPPER : GOLD);
  }
  for (const [x, c, r, n] of [[-0.9, [0.86, 0.8, 0.68], 0.03, 9], [0.3, [0.5, 0.03, 0.015], 0.017, 16], [1.35, [0.86, 0.8, 0.68], 0.03, 8]]) for (let k = 0; k < n; k++) { const a = k * 2.4; stone.add(new THREE.SphereGeometry(r, 8, 6), shift(x + Math.cos(a) * r * 0.9, 2.34 - k * r * 1.15, back + 0.34 + Math.sin(a) * r * 0.9).multiply(new THREE.Matrix4().makeScale(1, c[0] > 0.8 ? 0.95 : 2.1, 1)), shade(c, 0.8 + rnd() * 0.4)); }
  box(0, back + 0.05, W + 0.1, 0.24, 2.3);
  for (const s of [-1, 1]) box(s * (W + 0.02), -0.75, 0.12, 1.1, 1.5);

  // Four turned posts, a frame of cedar, and over it striped cloth with a scalloped edge.
  const high = 2.62, out = 1.42, P = [[-W - 0.16, 0.6], [W + 0.16, 0.6], [-W - 0.16, back], [W + 0.16, back]];
  for (const [x, z] of P) {
    turned(cedar, vec(x, 0, z), [[0.13, 0], [0.13, 0.14], [0.085, 0.22], [0.07, 0.34], [0.066, 1.95], [0.09, 2.02], [0.075, 2.08], [0.12, 2.22], [0.13, 2.26], [0.13, 2.3]], 12, HONEY);
    cedar.beam(vec(x, 2.28, z), vec(x, high, z), 0.13, 0.13, HONEY);
    turned(gold, vec(x, 0, z), [[0.07, 2.0], [0.095, 2.03], [0.07, 2.06]], 12, GOLD);
    solid(x, z, 0.14, 2.4);
  }
  for (const [i, j] of [[0, 1], [2, 3], [0, 2], [1, 3]]) cedar.beam(vec(P[i][0], high, P[i][1]), vec(P[j][0], high, P[j][1]), 0.12, 0.16, HONEY);
  { // a low pointed screen between the front posts
    const wide = 2 * (W + 0.16) - 0.12, n = 5, bay = wide / n;
    place(shift(0, 0, 0.57));
    cedar.add(slab([[-wide / 2, 2.2], ...Array.from({ length: n }, (_, k) => arch(bay - 0.1, 2.2, 2.2, 6).map(([x, y]) => [x + (k - (n - 1) / 2) * bay, Math.min(y, 2.5)]).slice(1, -1)).flat(), [wide / 2, 2.2], [wide / 2, 2.56], [-wide / 2, 2.56]], [], 0.06), new THREE.Matrix4(), REDWOOD);
    for (let k = 0; k < n; k++) trim(arch(bay - 0.1, 2.2, 2.2, 6).slice(1, -1).map(([x, y]) => [x + (k - (n - 1) / 2) * bay, Math.min(y, 2.5)]), 0.012, 0.066);
    place();
  }
  const ridge = 3.42, x1 = W + 0.52, zm = -0.62, stripes = u => (Math.floor(u * 17) % 2 ? CREAM : null);
  const slope = (z1, low) => (u, v) => { const hang = v > 0.86 ? (v - 0.86) / 0.14 : 0, q = Math.min(1, v / 0.86), x = (u - 0.5) * 2 * x1; return vec(x, mix(ridge, low, q) - 0.13 * Math.sin(q * Math.PI) - hang * (0.17 + 0.05 * Math.cos(u * 17 * TAU)) - 0.03 * Math.sin(u * Math.PI * 4) ** 2 * q, mix(zm, z1, q) + (z1 > zm ? 1 : -1) * hang * 0.02); };
  { const f = slope(out, 2.72), b = slope(back - 0.45, 2.7); cloth.sheet(f, 68, 14, TEAL, { pattern: (u, v) => (v > 0.8 && v < 0.88 ? SAFFRON : stripes(u)) }); cloth.sheet((u, v) => b(1 - u, v), 68, 14, TEAL, { pattern: (u, v) => (v > 0.8 && v < 0.88 ? SAFFRON : stripes(1 - u)) }); }
  cedar.pole([vec(-x1, ridge - 0.02, zm), vec(x1, ridge - 0.02, zm)], 0.05, 8, HONEY);
  for (const s of [-1, 1]) {
    cloth.sheet((u, v) => { const z = mix(out - 0.15, back - 0.3, s > 0 ? u : 1 - u), k = z > zm ? (z - zm) / (out - zm) : (zm - z) / (zm - back + 0.45); return vec(s * (x1 - 0.05), mix(mix(ridge, 2.72, k) - 0.05, 2.66, v), z); }, 24, 3, shade(CREAM, 0.9));
    cedar.pole([vec(s * (W + 0.16), high, 0.6), vec(s * x1 * 0.98, 2.74, out - 0.03)], 0.03, 6, HONEY);
    cedar.beam(vec(s * (W + 0.16), high, zm), vec(s * (W + 0.16), ridge, zm), 0.09, 0.09, HONEY);
    turned(gold, vec(s * x1, ridge - 0.02, zm), [[0.05, 0], [0.085, 0.06], [0.05, 0.12], [0.02, 0.15], [0.045, 0.19], [0.002, 0.29]], 12, GOLD);
  }
  shopSign(yard, vec(0, 2.36, out - 0.2), vec(1, 0, 0), 'Cloudside Kitchen', { high: 0.2, hang: 0.16 });
  { // what there is today, on a board beside the counter
    const x = W + 0.78, z = 0.72, m = shift(x, 0, z).multiply(turn(-0.32));
    place(m);
    const p = (s, h, o = 0) => vec(s, h, -h * 0.16 + o), up = vec(0, 1, -0.16).normalize();
    timber.quad(p(-0.36, 0.12), p(0.36, 0.12), p(0.36, 1.28), p(-0.36, 1.28), [0, 0, 0.5, 0.9], [0.1, 0.1, 0.105]);
    { const back = (s, h) => p(s, h, -0.018); timber.quad(back(0.36, 0.12), back(-0.36, 0.12), back(-0.36, 1.28), back(0.36, 1.28), [0, 0, 0.5, 0.9], [0.62, 0.42, 0.28]); for (const h of [0.42, 0.98]) cedar.beam(p(-0.35, h, -0.03), p(0.35, h, -0.03), 0.03, 0.055, WALNUT); }
    for (const s of [-1, 1]) { cedar.beam(p(s * 0.38, 0), p(s * 0.38, 1.33), 0.05, 0.05, HONEY); cedar.beam(vec(s * 0.36, 0, -0.62), p(s * 0.36, 1.28), 0.035, 0.035, WALNUT); }
    for (const h of [0.1, 1.31]) cedar.beam(p(-0.38, h), p(0.38, h), 0.05, 0.06, HONEY);
    write('Fresh today', p(0, 1.18, 0.012), vec(1, 0, 0), 0.115, { up, fancy: true, within: timber });
    ['Shawarma', 'Falafel', 'Garlic sauce', 'Sand coffee', 'Mint tea', 'Baklava'].forEach((text, i) => write(text, p(0, 1.0 - i * 0.15, 0.012), vec(1, 0, 0), 0.092, { up, most: 0.6, fancy: true, within: timber }));
    place();
    const c = world(x, 0, z - 0.2); addSolid(c.x, c.z, 0.34, floor - 0.5, floor + 1.2);
  }
  for (const [x, z, s] of [[-1.9, 1.22, 0.13], [-1.32, 1.22, 0.1], [1.32, 1.22, 0.1], [1.9, 1.22, 0.13], [0.2, -0.9, 0.13], [1.9, -1.1, 0.12]]) yard.lantern(vec(x, z > 0 ? 2.72 : 2.95, z), s, z > 0 ? 0.22 : 0.4, false);
  pool(world(0.5, 2.0, 1.3), 0.6); pool(world(1.5, 1.8, -0.7), 0.5);
  { const c = world(0.1, 0, -0.86); posts['Cloudside Kitchen'] = { x: c.x, y: floor, z: c.z, yaw: TERRACE.way + GRILL.face }; }
  { const c = world(0.95, 0, 1.45), to = world(0.1, 0, -0.86); posts['Kitchen queue'] = { x: c.x, y: floor, z: c.z, yaw: Math.atan2(to.x - c.x, to.z - c.z) }; }

  /** A plate as it leaves the kitchen: the roll cut in two, its filling showing, with pickles and a dip beside it. */
  const served = (at, a) => {
    const own = random(Math.round(at.x * 97 + at.z * 31) >>> 0), m = shift(at.x, at.y, at.z).multiply(turn(a)), n = yard.fine < 1 ? 18 : 30, MEAT = [0.33, 0.14, 0.055], LEAF = [0.09, 0.17, 0.035], PINK = [0.42, 0.11, 0.19], CRUST = [0.5, 0.33, 0.16];
    place(m);
    stone.lathe([[0.055, 0], [0.062, 0.003], [0.098, 0.012], [0.107, 0.0175], [0.103, 0.0185], [0.088, 0.0125], [0.004, 0.0085]], n, [0.4, 0.38, 0.33], { shade: (y, t) => (y > 0.0165 ? 0.55 + 0.3 * (Math.sin(t * 14) > 0) : 1) });
    for (const [x, z, spin, tip] of [[-0.012, -0.024, 0.18, 1.3], [0.012, 0.034, 0.02, 1.16]]) {
      place(m.clone().multiply(shift(x - 0.045, 0.038, z)).multiply(turn(spin)).multiply(new THREE.Matrix4().makeRotationZ(-tip)));
      stone.lathe([[0.003, -0.012], [0.02, -0.008], [0.0285, 0.004], [0.0305, 0.03], [0.0312, 0.05], [0.0325, 0.052]], 14, [0.5, 0.47, 0.4], { shade: (y, t) => 0.78 + 0.24 * Math.sin(t * 2 + y * 90) }); // paper round the foot of it
      stone.lathe([[0.03, 0.044], [0.0305, 0.07], [0.0312, 0.092], [0.0295, 0.0955], [0.027, 0.092]], 14, CRUST, { shade: (y, t) => 0.72 + 0.42 * Math.max(0, Math.sin(t * 5 + y * 60) * Math.sin(t * 3 - y * 110)) });
      stone.lathe([[0.0275, 0.0915], [0.014, 0.0935], [0.002, 0.094]], 12, MEAT, { shade: (y, t) => 0.8 + 0.3 * Math.sin(t * 7) });
      for (let k = 0; k < 15; k++) { const b = own() * TAU, r = Math.sqrt(own()) * 0.023, s_ = 0.0045 + own() * 0.0045, c = vec(Math.cos(b) * r, 0.094 + own() * 0.004, Math.sin(b) * r); stone.beam(c.clone().add(vec(s_ * 1.1, 0.001, s_ * 0.4)), c.clone().sub(vec(s_ * 1.1, 0.001, s_ * 0.6)), s_, s_ * 0.8, [MEAT, LEAF, [0.36, 0.05, 0.028], [0.42, 0.39, 0.3], shade(MEAT, 1.5)][k % 5]); }
    }
    place(m);
    for (let k = 0; k < 7; k++) { const x = 0.052 + own() * 0.02, z = -0.045 + own() * 0.04, b = own() * TAU, c = vec(x, 0.017 + k * 0.0022, z), d = vec(Math.cos(b) * 0.015, 0.003 * (own() - 0.5), Math.sin(b) * 0.015); stone.beam(c.clone().sub(d), c.clone().add(d), 0.0065, 0.0065, k % 3 === 2 ? LEAF : PINK); }
    turned(stone, vec(0.066, 0.012, 0.03), [[0.012, 0], [0.021, 0.006], [0.0245, 0.017], [0.0225, 0.018], [0.0205, 0.0135]], 14, [0.12, 0.2, 0.2]); turned(stone, vec(0.066, 0.012, 0.03), [[0.0212, 0.0142], [0.01, 0.0152], [0.001, 0.0156]], 12, [0.56, 0.54, 0.46]);
    place();
  };
  // Three tables under parasols, looking out on the garden and the stall.
  base = court;
  place();
  const seats = [];
  for (const [x, z, at, cover_] of [[-14.4, 9.4, [0.9, 3.4, 5.0], SAFFRON], [-19.6, 10.6, [1.0, 2.9, 5.2], TEAL], [-12.8, 0.6, [0.2, 2.4, 4.4], MADDER]]) {
    seats.push(...cafeTable(yard, vec(x, 0, z), at, { shade: cover_, sweet: false }));
    for (const a of at.slice(0, 2)) { // a plate each
      const p = vec(x + Math.sin(a + 0.68) * 0.37, TABLE, z + Math.cos(a + 0.68) * 0.37);
      served(p, a);
    }
  }
  seats.forEach((s, i) => { posts['patio' + i] = s; });
  // Cords with little lamps from the stall to two poles and on to the garden.
  {
    const poles = [[-16.6, 12.6], [-11.4, 5.6], [-14.2, -2.2]], tops = poles.map(([x, z]) => {
      turned(cedar, vec(x, 0, z), [[0.15, 0], [0.15, 0.12], [0.075, 0.2], [0.06, 3.1], [0.09, 3.16], [0.05, 3.24]], 10, HONEY);
      turned(gold, vec(x, 3.24, z), [[0.05, 0], [0.08, 0.05], [0.02, 0.12], [0.004, 0.24]], 10, GOLD); solid(x, z, 0.16, 3); return vec(x, 3.12, z);
    }), stall = [-1, 1].map(s => vec(s * x1, ridge - 0.05, 0.2).applyMatrix4(shift(GRILL.x, 0, GRILL.z).multiply(turn(GRILL.face))));
    for (const [a, b, sag] of [[stall[0], tops[0], 0.45], [tops[0], tops[1], 0.6], [stall[1], tops[2], 0.4], [tops[2], tops[1], 0.55], [stall[1], tops[1], 0.6]]) {
      const cord = v => a.clone().lerp(b, v).add(vec(0, -sag * 4 * v * (1 - v), 0)), n = Math.round(a.distanceTo(b) / 1.05);
      timber.pole(Array.from({ length: 15 }, (_, i) => cord(i / 14)), 0.009, 4, [0.4, 0.33, 0.26]);
      for (let i = 1; i < n; i++) { // a bulb of blown glass in a brass cap
        const p = cord(i / n).add(vec(0, -0.075, 0)), from = glow.count;
        turned(glow, p, [[0.004, -0.05], [0.032, -0.03], [0.04, 0], [0.026, 0.032], [0.014, 0.045]], 9, [1.1, 0.95, 0.75]); lit(from);
        turned(gold, p, [[0.017, 0.04], [0.017, 0.066], [0.004, 0.076]], 7, GOLD);
        if (i % 3 === 1) yard.haloAt(p);
      }
      pool(world(...cord(0.5).add(vec(0, -0.3, 0)).toArray()), 0.9);
    }
  }

  // A corner to sit long in: rugs, cushions round a low brass table, and a sail of cloth over it.
  {
    const m0 = shift(-20.6, 0, -4.4).multiply(turn(1.35)), a = 1.55, b = 1.25;
    base = court.clone().multiply(m0);
    place();
    carpet.add(new THREE.PlaneGeometry(2 * a + 0.9, 2 * b + 1.1), shift(0, 0.045, 0.15).multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2)), WHITE, [1, 1]);
    cedar.beam(vec(-a - 0.2, 0.13, -b - 0.16), vec(a + 0.2, 0.13, -b - 0.16), 0.72, 0.2, WALNUT);
    for (const s of [-1, 1]) cedar.beam(vec(s * (a + 0.22), 0.13, -b + 0.2), vec(s * (a + 0.22), 0.13, b), 0.66, 0.2, WALNUT);
    const none = new THREE.Matrix4(), hues = [MADDER, TEAL, SAFFRON, INDIGO];
    for (let k = 0; k < 4; k++) cushion(vec(-a + 0.2 + k * 0.92, 0.31, -b - 0.14), 0.88, 0.66, 0.2, hues[k % 4], none);
    for (const s of [-1, 1]) for (let k = 0; k < 2; k++) cushion(vec(s * (a + 0.2), 0.31, -0.42 + k * 0.92), 0.62, 0.86, 0.2, hues[(k + (s > 0 ? 1 : 3)) % 4], none);
    for (let k = 0; k < 5; k++) cushion(vec(-a + 0.1 + k * 0.78, 0.6, -b - 0.4), 0.52, 0.44, 0.17, hues[(k + 2) % 4], new THREE.Matrix4().makeRotationX(1.25).multiply(turn((rnd() - 0.5) * 0.3)));
    for (const s of [-1, 1]) for (let k = 0; k < 2; k++) cushion(vec(s * (a + 0.46), 0.6, -0.4 + k * 0.9), 0.44, 0.5, 0.17, hues[(k + 2) % 4], new THREE.Matrix4().makeRotationZ(s * 1.25));
    turned(gold, vec(0, 0, 0.1), [[0.34, 0], [0.3, 0.03], [0.07, 0.09], [0.06, 0.28], [0.2, 0.34], [0.5, 0.36], [0.52, 0.375], [0.5, 0.385], [0.004, 0.375]], 30, GOLD);
    yard.prop('tea_set_01', world(0, 0.38, 0.1), 1, 0.7);
    for (let k = 0; k < 3; k++) cup(yard, vec(Math.sin(k * 2.1) * 0.36, 0.382, 0.1 + Math.cos(k * 2.1) * 0.36), 0.85, [PALE, TEAL, SAFFRON][k]);
    const roof = [[-a - 0.7, -b - 0.7, 2.5], [a + 0.7, -b - 0.7, 2.85], [a + 0.7, b + 0.5, 2.45], [-a - 0.7, b + 0.5, 2.9]];
    for (const [x, z, h] of roof) { cedar.pole([vec(x, 0, z), vec(x, h + 0.06, z)], [0.06, 0.045], 8, HONEY); turned(gold, vec(x, h + 0.06, z), [[0.05, 0], [0.06, 0.04], [0.004, 0.13]], 9, GOLD); solid(x, z, 0.13, 2.4); }
    cloth.sheet((u, v) => { const [p, q, r, s] = roof, x = mix(mix(p[0], q[0], u), mix(s[0], r[0], u), v), z = mix(mix(p[1], q[1], u), mix(s[1], r[1], u), v), h = mix(mix(p[2], q[2], u), mix(s[2], r[2], u), v), e = 0.16; return vec(x * (1 - e * 4 * v * (1 - v) * Math.abs(u * 2 - 1) ** 3), h - 0.34 * 16 * u * (1 - u) * v * (1 - v) * 0.6, z * (1 - e * 4 * u * (1 - u) * Math.abs(v * 2 - 1) ** 3)); }, 27, 22, SAFFRON, { pattern: (u, v) => (Math.min(u, v, 1 - u, 1 - v) < 0.05 ? CREAM : Math.floor(u * 9) % 2 ? shade(SAFFRON, 0.86) : null) });
    yard.lantern(vec(0, 2.35, 0), 0.17, 0.3);
    { const c = world(0, 0, -b - 0.12); addBox(c.x, c.z, a + 0.5, 0.42, -TERRACE.way - 1.35, floor - 0.5, floor + 0.5); }
    for (const s of [-1, 1]) { const c = world(s * (a + 0.24), 0, 0.05); addBox(c.x, c.z, 0.4, b - 0.1, -TERRACE.way - 1.35, floor - 0.5, floor + 0.5); }
    solid(0, 0.1, 0.5, 0.5);
  }

  // -- the summer house at the far end: eight arches, a lattice towards the drop, benches round the inside
  {
    const A = 2.75, R = A / C8, side = 2 * A * Math.tan(Math.PI / 8), w = side - 0.34, spring = 1.75, hi = 3.35;
    base = court.clone().multiply(shift(0, 0, -26.6));
    for (let k = 0; k < 8; k++) {
      const m = turn(k / 8 * TAU), a = (k + 0.5) / 8 * TAU, p = vec(Math.sin(a) * R, 0, Math.cos(a) * R), open = k === 0;
      place();
      turned(cedar, p, [[0.2, 0], [0.2, 0.12], [0.13, 0.2], [0.1, 0.3], [0.092, spring - 0.3], [0.125, spring - 0.24], [0.105, spring - 0.18], [0.19, spring - 0.03], [0.21, spring], [0.21, spring + 0.05]], 12, HONEY);
      turned(gold, p.clone().setY(spring - 0.26), [[0.1, -0.04], [0.135, 0], [0.115, 0.04]], 12, GOLD);
      solid(p.x, p.z, 0.2, 3.2);
      const face = m.clone().multiply(shift(0, 0, A - 0.09));
      for (const s of [0, 1]) {
        place(s ? face.clone().multiply(shift(0, 0, 0.16)).multiply(turn(Math.PI)) : face);
        if (!s) carved.add(slab([[-side / 2, spring + 0.04], ...arch(w, spring + 0.04, spring + 0.04).slice(1, -1), [side / 2, spring + 0.04], [side / 2, hi], [-side / 2, hi]], [], 0.16), new THREE.Matrix4(), WHITE, 0.9);
        voussoirs(cedar, 0, w, spring + 0.04, 0.16, [HONEY, WALNUT], 0.166, 8);
        trim(arch(w - 0.01, spring + 0.04, spring + 0.04).slice(1, -1), 0.014, 0.17);
      }
      place(m);
      cedar.beam(vec(-side / 2 - 0.08, hi + 0.05, A), vec(side / 2 + 0.08, hi + 0.05, A), 0.36, 0.12, HONEY);
      for (let i = 0; i < 6; i++) cedar.beam(vec((i - 2.5) * side / 5.6, hi + 0.14, A - 0.25), vec((i - 2.5) * side / 5.6 * 1.14, hi + 0.02, A + 0.58), 0.055, 0.085, WALNUT, 0.8);
      if (!open) { // a bench, cushions on it, and a pierced back
        const n = 5, wide = side - 0.3, each = wide / n;
        cedar.beam(vec(-side / 2 + 0.1, 0.4, A - 0.34), vec(side / 2 - 0.1, 0.4, A - 0.34), 0.46, 0.07, HONEY);
        cedar.beam(vec(-side / 2 + 0.16, 0.19, A - 0.16), vec(side / 2 - 0.16, 0.19, A - 0.16), 0.06, 0.36, REDWOOD);
        cedar.add(slab([[-wide / 2, 0.42], [wide / 2, 0.42], [wide / 2, 0.98], [-wide / 2, 0.98]], Array.from({ length: n }, (_, i) => arch(each - 0.08, 0.5, 0.68, 5).map(([x, y]) => [x + (i - (n - 1) / 2) * each, y])), 0.05), shift(0, 0, A - 0.06), HONEY);
        cedar.beam(vec(-side / 2 + 0.1, 1.01, A - 0.035), vec(side / 2 - 0.1, 1.01, A - 0.035), 0.13, 0.06, WALNUT);
        if (k !== 4) for (const x of [-0.5, 0.42]) cushion(vec(x + (rnd() - 0.5) * 0.1, 0.52, A - 0.32), 0.62, 0.4, 0.15, [MADDER, TEAL, INDIGO, SAFFRON][(k + (x > 0 ? 1 : 0)) % 4], new THREE.Matrix4());
        for (let i = -3; i <= 3; i++) solid(i * 0.3, A - 0.24, 0.3, 1.1, m);
      }
    }
    place();
    // Its roof: a swept bell of cedar shingles with ribs, open to a little lantern on top.
    const lap = (v, a) => { const r = mix(A * 1.34, 0.42, v ** 0.82) * (1 + 0.012 * ((v * 13) % 1)); return vec(Math.sin(a) * r, hi + 0.06 + 1.55 * (0.34 * v + 0.66 * v ** 1.9) + 0.02 * ((v * 13) % 1), Math.cos(a) * r); };
    cedar.sheet((u, v) => lap(1 - v, u * TAU), 64, 52, REDWOOD, { uv: [22, 7], trim: (u, v) => { const row = Math.floor((1 - v) * 13), k = Math.floor(u * 36 + (row % 2) / 2); return shade(REDWOOD, 0.62 + 0.55 * ((Math.sin(row * 12.9 + k * 78.2) * 43758.5) % 1 + 1) % 1 + 0.12); } });
    cedar.lathe([[A * 1.33, hi + 0.04], [A * 0.98, hi + 0.12], [0.5, hi + 1.2], [0.02, hi + 1.3]], 32, shade(HONEY, 0.7), { inside: true });
    for (let k = 0; k < 8; k++) { const a = (k + 0.5) / 8 * TAU; cedar.pole(Array.from({ length: 12 }, (_, i) => lap(i / 11, a).add(vec(0, 0.045, 0))), 0.045, 6, HONEY); turned(gold, lap(0, a).add(vec(0, 0.03, 0)), [[0.05, 0], [0.06, 0.05], [0.004, 0.17]], 8, GOLD); }
    for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; cedar.pole([vec(Math.sin(a) * 0.34, hi + 1.55, Math.cos(a) * 0.34), vec(Math.sin(a) * 0.32, hi + 2.05, Math.cos(a) * 0.32)], 0.026, 6, HONEY); }
    turned(cedar, vec(0, hi, 0), [[0.6, 2.02], [0.42, 2.2], [0.2, 2.46], [0.03, 2.86]], 16, REDWOOD); turned(gold, vec(0, hi + 2.82, 0), [[0.05, 0], [0.1, 0.08], [0.04, 0.17], [0.02, 0.2], [0.06, 0.27], [0.003, 0.5]], 12, GOLD);
    { const from = glow.count; turned(glow, vec(0, hi + 1.8, 0), [[0.02, -0.17], [0.12, -0.1], [0.15, 0], [0.1, 0.1], [0.02, 0.17]], 14, WHITE); lit(from); yard.haloAt(vec(0, hi + 1.8, 0)); }
    yard.lantern(vec(0, hi + 0.9, 0), 0.24, 0.9);
    pool(world(0, 2.2, 0), 1.3);
    turned(cedar, vec(0, 0, -0.2), [[0.3, 0], [0.3, 0.05], [0.07, 0.12], [0.06, 0.5], [0.2, 0.6], [0.48, 0.62], [0.5, 0.645], [0.48, 0.67], [0.004, 0.67]], 24, WALNUT);
    yard.prop('tea_set_01', world(0, 0.672, -0.2), 1, 2.1); solid(0, -0.2, 0.46, 0.8);
  }

  // -- beds along the railing, and benches that look out over the clouds between them
  base = court;
  const rail = (a, r = PATIO.r * Math.cos(TAU / 24)) => { // a place against the railing: the angle as seen from the patio's middle, from the gate round
    const m = shift(0, 0, -PATIO.off).multiply(turn(a - TERRACE.way)); return m.multiply(shift(0, 0, r)); };
  const each = TAU / 12, first = Math.PI / 2 - each / 2; // the middles of its twelve sides, in the world
  for (let k = 0; k < 12; k++) {
    const a = first - k * each, seen = Math.atan2(Math.sin(a - TERRACE.way), Math.cos(a - TERRACE.way));
    if (Math.abs(seen) < 0.3) continue; // the bridge
    const m = rail(a), stall = Math.abs(seen + 1.05) < 0.3;
    for (const x of stall ? [] : [-4.7, 4.7]) {
      const z = -0.62, long = 2.0, deep = 0.62, h = 0.46;
      place(m);
      for (const [x0, z0, x1_, z1] of [[-long / 2, deep / 2, long / 2, deep / 2], [-long / 2, -deep / 2, long / 2, -deep / 2], [-long / 2, -deep / 2, -long / 2, deep / 2], [long / 2, -deep / 2, long / 2, deep / 2]]) {
        for (const q of [0.12, 0.32]) cedar.beam(vec(x + x0, q, z + z0), vec(x + x1_, q, z + z1), 0.05, 0.19, shade(REDWOOD, 0.8 + rnd() * 0.35));
        cedar.beam(vec(x + x0, h, z + z0), vec(x + x1_, h, z + z1), 0.13, 0.05, HONEY);
      }
      stone.quad(vec(x - long / 2, h - 0.05, z + deep / 2), vec(x + long / 2, h - 0.05, z + deep / 2), vec(x + long / 2, h - 0.05, z - deep / 2), vec(x - long / 2, h - 0.05, z - deep / 2), [0, 0, 2, 0.6], SOIL);
      const hue = PETALS[(k + (x > 0 ? 2 : 0)) % 5];
      for (let q = -4; q <= 4; q++) { const px = x + q * 0.22; yard.bush(vec(px, h + 0.14, z + (rnd() - 0.5) * 0.12), 0.34 + rnd() * 0.12, 6, 0); if (q % 2 === 0) yard.flowers(vec(px, h + 0.16, z - 0.04), 0.3, 10, hue); }
      for (const q of [-0.6, 0, 0.6]) solid(x + q, z, 0.4, 1.1, m);
      for (const q of [-0.62, 0.05, 0.6]) { const p = world(x + q, h - 0.05, z - 0.02, m); yard.prop(['flower_gazania', 'flower_ursinia', 'flower_empodium', 'periwinkle_plant'][(k + Math.round(q + 1)) % 4], p, 1.9 + rnd() * 0.4); }
    }
    if (k % 2 === 0 && !stall && Math.abs(Math.abs(seen) - Math.PI) > 0.3) { // a bench facing out
      place(m.clone().multiply(shift(0, 0, -1.5)));
      for (const z of [-0.17, 0, 0.17]) cedar.beam(vec(-0.95, 0.45, z), vec(0.95, 0.45, z), 0.15, 0.045, shade(HONEY, 0.85 + rnd() * 0.2));
      for (const h of [0.66, 0.84]) cedar.beam(vec(-0.95, h, -0.28 - (h - 0.6) * 0.2), vec(0.95, h, -0.28 - (h - 0.6) * 0.2), 0.03, 0.13, shade(HONEY, 0.85 + rnd() * 0.2));
      for (const s of [-0.8, 0.8]) { cedar.beam(vec(s, 0, 0.2), vec(s, 0.45, 0.2), 0.08, 0.08, WALNUT); cedar.pole([vec(s, 0, -0.24), vec(s, 0.45, -0.24), vec(s, 0.95, -0.35)], 0.04, 6, WALNUT); cedar.beam(vec(s, 0.41, -0.24), vec(s, 0.41, 0.2), 0.06, 0.06, WALNUT); }
      for (const x of [-0.6, 0, 0.6]) solid(x, -0.05, 0.36, 1, m.clone().multiply(shift(0, 0, -1.5)));
    }
  }

  // -- and where it all is
  place();
  { // the world's angle of a place in the court
    const spot = (x, z) => vec(x, 0, z).applyMatrix4(court), way = (from, x, z) => { const p = spot(...from), q = spot(x, z); return Math.atan2(q.z - p.z, q.x - p.x); }, from = [-9.4, 10.8];
    yard.place(new THREE.Matrix4());
    signpost(yard, spot(...from), [['Shawarma & Coffee', way(from, GRILL.x, GRILL.z)], ['Cloud House', way(from, -15, -20)], ['Wudu Fountain', way(from, 14, 8)]]);
  }
  yard.place(new THREE.Matrix4());
  scene.add(all);

  const middle = world(0, 0, 0, shift(GRILL.x, 0, GRILL.z));
  return {
    /** How far off the sizzling is. */
    gap: at => (Math.abs(at.y - floor) < 6 ? at.distanceTo(middle) : 1e3),
    update(at) {
      all.visible = at.y > floor - 25 && Math.hypot(at.x - PATIO.x, at.z - PATIO.z) < 75;
      if (all.visible) turning.forEach((m, i) => { m.rotation.y = time.value * (i ? -0.42 : 0.34); });
    },
  };
}
