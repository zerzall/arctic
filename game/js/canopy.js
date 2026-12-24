// Shade that has grown: parasols and shop roofs of giant leaves, on stems of vine wound round each other, with little lamps at the tips.
import * as THREE from 'three';
import { vec } from './kit.js';
import { NOISE_GLSL, patch } from './shading.js';
import { mix } from './world.js';

const TAU = Math.PI * 2, GREEN = [0.042, 0.115, 0.022], VINE = [0.42, 0.29, 0.17], STEM = [0.2, 0.26, 0.07];
/** What the leaves turn to at their edges: one colour for every shop. */
export const HUES = { ember: [0.3, 0.06, 0.018], honey: [0.2, 0.115, 0.018], lagoon: [0.012, 0.13, 0.12], plum: [0.15, 0.028, 0.085] };

/** The skin of the leaves: uv runs across (0..1) and along (0..1); a stem has u = 3. The sun shines through them, and at night their veins glow. */
export const leafage = () => patch(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.55, envMapIntensity: 0.8 }), 'leafage', shader => {
  shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vLeaf; varying vec3 vAt; uniform float uTime;')
    .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLeaf = uv; vAt = position; if (uv.x < 2.) transformed.y += uv.y * uv.y * (.012 * sin(uTime * 1.9 + position.x * 2.1 + position.z * 1.7) + .008 * sin(uTime * 5.3 + position.x * 5.));');
  shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec2 vLeaf; varying vec3 vAt; uniform float uTime, uDusk, uNight; ${NOISE_GLSL} float vein_ = 0.;`)
    .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
      { float before = length(vViewPosition); if (before < 3.2 && vAt.y < cameraPosition.y + .3 && fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) > smoothstep(1.7, 3.2, before)) discard; }`)
    .replace('#include <color_fragment>', `#include <color_fragment>
      if (vLeaf.x < 2.) { float x = abs(vLeaf.x * 2. - 1.), z = vLeaf.y, w = fwidth(x) + fwidth(z);
        float k = (z * 1.05 - x * .26 + x * x * .05) * 11. + .3, side = abs(fract(k) - .5), wide = .07 * (1. - .7 * x);
        float mid = 1. - smoothstep(.028 * (1.1 - z), .05 * (1.1 - z) + w, x), major = (1. - smoothstep(wide, wide + .05 + w * 9., .5 - side)) * (1. - .4 * x) * smoothstep(.22, .05, w);
        float rung = (x * 1.3 + z * .25) * 17. + 1.1 * sin(floor(k) * 7.), thin = (1. - smoothstep(.06, .16 + w * 18., abs(fract(rung) - .5))) * (1. - smoothstep(.01, .05, w)), cells = vnoise(vLeaf * vec2(36., 60.) + vAt.y * 3.) * .6 + vnoise(vAt.xz * 47.) * .4;
        vein_ = max(mid, major); vec3 c = diffuseColor.rgb * (.72 + .5 * vnoise(vAt.xz * 2.1 + 3.) * .65 + cells * .22);
        c *= 1. - .25 * smoothstep(.16, .0, .5 - side) * (1. - major); // the blade swells between the veins
        c = mix(c, c * 1.5 + vec3(.13, .15, .035), max(vein_ * .75, thin * .2)); c = mix(c, vec3(.22, .13, .03), smoothstep(.74, .86, vnoise(vAt.xz * 5.3 + 11.)) * .35);
        diffuseColor.rgb = c; }`)
    .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      if (vLeaf.x < 2.) { float through = mix(.12, 1., smoothstep(.4, -.4, cameraPosition.y - vAt.y)); // seen from below the light comes through
        totalEmissiveRadiance += diffuseColor.rgb * (vec3(1.5, 1.2, .5) * .55 * (1. - uDusk) + .1) * through;
        totalEmissiveRadiance += vec3(.12, .6, .42) * vein_ * vein_ * (1. - .5 * abs(vLeaf.x * 2. - 1.)) * (.4 * uNight + .06 * uDusk) * (.65 + .35 * sin(uTime * 1.3 - vLeaf.y * 6.)); }`);
});

/** One leaf, its foot at the middle of `m`, growing along +z: arched, its edges lower than its spine, its tip hanging. */
function leaf(kit, m, { long, wide, rise = 0.15, droop = 0.5, cup = 0.3, hue, across = 6, down = 9, wave = 0 }) {
  const line = v => vec(0, rise * Math.sin(v * 2.2) - droop * v ** 2.6, long * (v - 0.1 * v ** 4));
  const at = (u, v) => { const x = u * 2 - 1, w = wide / 2 * Math.sin(Math.PI * Math.min(0.9995, Math.max(v, 0.004)) ** 0.66) ** 0.8, p = line(v); return p.set(x * w, p.y - cup * w * x * x + 0.022 * Math.sin(v * 17 + wave + x * 2) * Math.abs(x) ** 3, p.z - 0.16 * long * Math.abs(x) ** 1.6 * (1 - v) ** 2).applyMatrix4(m); };
  kit.sheet((u, v) => at(1 - u, v), across, down, GREEN, { uv: [1, 1], tile: 1, trim: (u, v) => { const e = Math.min(1, Math.max(Math.abs(u * 2 - 1) ** 2.2, v ** 2.4) * 1.05 + 0.08); return GREEN.map((c, i) => mix(c, hue[i], e)); } });
  const from = kit.count;
  kit.pole(Array.from({ length: 7 }, (_, i) => line(i / 6 * 0.94).add(vec(0, -0.012, 0)).applyMatrix4(m)), [0.022, 0.02, 0.017, 0.014, 0.011, 0.008, 0.003], 5, STEM);
  for (let i = from; i < kit.count; i++) kit.uv[i * 2] = 3;
  return v => line(v).applyMatrix4(m);
}
const turn = a => new THREE.Matrix4().makeRotationY(a), shift = p => new THREE.Matrix4().makeTranslation(p.x, p.y, p.z), tilt = a => new THREE.Matrix4().makeRotationX(a);

/** A stem of three vines wound round each other, from `a` up to `b`. */
export function wound(yard, a, b, r = 0.05, turns = 1.6) {
  const up = b.clone().sub(a), n = Math.max(6, Math.round(up.length() * (yard.fine < 1 ? 4 : 6)));
  const side = Math.abs(up.y) > 0.5 * up.length() ? vec(1, 0, 0) : vec(0, 1, 0), e = side.clone().cross(up).normalize(), f = up.clone().cross(e).normalize();
  for (let k = 0; k < 3; k++) yard.timber.pole(Array.from({ length: n + 1 }, (_, i) => { const t = i / n, q = (k / 3 + t * turns) * TAU, s = r * (1.25 - 0.45 * t); return a.clone().addScaledVector(up, t).addScaledVector(e, Math.cos(q) * s * 0.75).addScaledVector(f, Math.sin(q) * s * 0.75); }), Array.from({ length: n + 1 }, (_, i) => r * (0.95 - 0.35 * i / n)), 6, VINE.map(c => c * (0.85 + k * 0.15)));
}
/** The rolled tip of a young fern. */
const curl = (yard, at, size, a = 0, r = 0.02) => yard.timber.pole(Array.from({ length: 15 }, (_, i) => { const t = i / 14, q = -0.3 + t * 6.2, s = size * (1 - t * 0.86); return at.clone().add(vec(Math.cos(a) * (Math.sin(q) * s), size * 1.0 - Math.cos(q) * s, Math.sin(a) * (Math.sin(q) * s))); }), Array.from({ length: 15 }, (_, i) => r * (1 - i / 22)), 6, [0.36, 0.38, 0.14]);

/** A parasol of leaves over a table. */
export function parasol(yard, at, hue, { high = 2.62, r = 1.85, leaves = 8 } = {}) {
  const top = at.clone().add(vec(0, high, 0)), coarse = yard.fine < 1 ? { across: 4, down: 7 } : {};
  wound(yard, at, top, 0.042, 1.7);
  for (let k = 0; k < leaves * 2; k++) {
    const under = k < leaves, a = (k + (under ? 0.5 : 0)) / leaves * TAU + yard.rnd() * 0.08, long = (under ? r * 0.93 : r) * (0.95 + yard.rnd() * 0.1);
    const tip = leaf(yard.leafage, shift(top.clone().add(vec(0, under ? -0.07 : 0.02, 0))).multiply(turn(a)), { long, wide: r * (under ? 0.92 : 0.86), rise: under ? 0.13 : 0.17, droop: 0.42 + yard.rnd() * 0.1, cup: 0.24, hue: under ? hue.map(c => c * 0.8) : hue, wave: k, ...coarse });
    if (!under && k % 3 === 0) yard.lantern(tip(0.93), 0.068, 0.05, false);
  }
  curl(yard, top.clone().add(vec(0, 0.02, 0)), 0.13, yard.rnd() * 6);
}

/** A shop's roof of leaves, laid like shingles from a bough at the back (z0, y0) down to the front (z1, y1). */
export function leafRoof(yard, wide, [z0, y0], [z1, y1], hue) {
  const { timber } = yard, depth = z1 - z0, slope = Math.atan2(y0 - y1, depth), coarse = yard.fine < 1 ? { across: 4, down: 7 } : {}, n = Math.max(3, Math.round(wide / 0.62));
  const on = (x, t, h = 0) => vec(x, mix(y0, y1, t) + h, mix(z0, z1, t));
  for (const [row, foot, long, broad] of [[0, 0.44, depth * 0.78, 1.12], [1, 0.4, depth * 0.72, 1.12], [2, -0.03, depth * 0.66, 1.2]]) {
    const m = row === 1 ? n + 1 : n;
    for (let i = 0; i < m; i++) {
      const x = (i + (row === 1 ? 0 : 0.5)) / n * wide - wide / 2, tip = leaf(yard.leafage, shift(on(x, foot, 0.1 + row * 0.055)).multiply(turn((yard.rnd() - 0.5) * 0.16 + x / wide * 0.22)).multiply(tilt(slope)), { long: long * (0.94 + yard.rnd() * 0.12), wide: broad * wide / n * 1.2, rise: 0.1, droop: row === 2 ? 0.1 : 0.3, cup: 0.22, hue: row === 1 ? hue : hue.map(c => c * 0.82), wave: i * 2 + row, ...coarse });
      if (row === 0 && i % 2 === 0) yard.lantern(tip(0.95), 0.072, 0.06, false);
    }
  }
  timber.pole(Array.from({ length: 7 }, (_, i) => { const t = i / 6; return on((t - 0.5) * (wide + 0.5), -0.02, 0.1 + 0.05 * Math.sin(t * 9)); }), [0.045, 0.06, 0.066, 0.068, 0.066, 0.058, 0.04], 7, VINE); // the bough they grow from
  for (const s of [-1, 1]) { curl(yard, on(s * (wide / 2 + 0.24), -0.02, 0.1), 0.12, s > 0 ? 0 : Math.PI, 0.03); wound(yard, on(s * wide * 0.46, 0, 0.02), on(s * wide * 0.46, 0.98, 0.0), 0.03, 2); }
  wound(yard, on(-wide / 2 - 0.08, 0.86, -0.02), on(wide / 2 + 0.08, 0.86, -0.02), 0.03, 3);
  timber.pole([on(-wide * 0.46, 0.45), on(wide * 0.46, 0.45)], 0.035, 6, VINE);
}

/** One bracket of fungus, as wide as a cart: half a disc growing towards +z, banded like agate above, pale gills that glow below. */
function bracket(yard, at, rx, rz, { drop = 0.3, thick = 0.16, hue, wave = 0, gleam = 0.2, square = 0.72 }) {
  const { stone, glow } = yard, coarse = yard.fine < 1, A = 1.62, across = coarse ? 30 : 48, down = coarse ? 12 : 18, bark = [0.17, 0.085, 0.045], cream = [0.78, 0.62, 0.42];
  const spread = a => 1 + 0.045 * Math.sin(a * 4.3 + wave) + 0.025 * Math.sin(a * 9.7 + wave * 2.3);
  const skin = (a, v, low) => { const r = v * spread(a) - (low && v > 0.97 ? 0.004 : 0), rows = 0.028 * Math.sin(v * 31 + 0.7 * Math.sin(a * 5 + wave)) * v; const c = Math.max(0, Math.cos(a)), w = Math.sin(a); return vec(at.x + Math.sign(w) * Math.abs(w) ** square * rx * r, at.y - drop * v ** 2.3 - 0.05 * Math.sin(a * 6.1 + wave) * v ** 4 + (low ? -thick * (1 - v ** 3.2) * (0.5 + 0.5 * v) : rows), at.z + (a > -1.571 && a < 1.571 ? c ** square : Math.cos(a)) * rz * r); };
  stone.sheet((u, v) => skin((u * 2 - 1) * A, v), across, down, hue, { uv: [rx * 1.4, rz], tile: 1, trim: (u, v) => {
    const a = (u * 2 - 1) * A, b = v + 0.02 * Math.sin(a * 5 + wave), band = 0.5 + 0.5 * Math.sin(b * 31), t = Math.max(0, Math.min(1, (b - 0.1) / 0.75)), rim = Math.max(0, Math.min(1, (b - 0.9) / 0.07));
    return bark.map((c, i) => mix(mix(c, hue[i] * 0.8, t) * mix(0.55, 1.25, band), cream[i], rim)); } });
  glow.sheet((u, v) => skin((1 - u * 2) * A, v, true), across, coarse ? 5 : 7, cream, { uv: [0.4 + 0.75 * rx, 1], tile: 1, trim: (u, v) => cream.map((c, i) => mix(mix(0.5, hue[i], 0.55), c, v ** 2) * gleam * mix(0.5, 1, v)) });
}

/** The roof of a shop underground: shelves of fungus trained over a beam, one great one and smaller ones above it. */
export function fungusRoof(yard, wide, [z0, y0], [z1, y1], hue) {
  const { timber } = yard, deep = z1 - z0, p = timber.world(vec(0, 0, 0)), q = p.x * 1.7 + p.z * 0.9; // its shape comes from where it stands
  bracket(yard, vec(0, y0, z0), wide / 2 + 0.1, deep, { drop: y0 - y1, hue, wave: q, square: 0.56 });
  bracket(yard, vec(-wide * 0.2, y0 + 0.36, z0 + 0.02), wide * 0.31, deep * 0.56, { drop: 0.36, thick: 0.13, hue: hue.map(c => c * 0.9), wave: q + 2 });
  bracket(yard, vec(wide * 0.23, y0 + 0.5, z0 + 0.03), wide * 0.23, deep * 0.44, { drop: 0.34, thick: 0.11, hue: hue.map(c => c * 0.8), wave: q + 4 });
  timber.pole([vec(-wide / 2 - 0.12, y0 - 0.02, z0), vec(wide / 2 + 0.12, y0 - 0.02, z0)], 0.075, 8, [0.6, 0.45, 0.33]);
  for (const s of [-1, 1]) timber.pole([vec(s * wide * 0.44, y0 - 0.9, z0), vec(s * wide * 0.4, y0 - 0.32, z0 + deep * 0.28), vec(s * wide * 0.36, y0 - 0.24, z0 + deep * 0.62)], [0.05, 0.045, 0.03], 6, [0.6, 0.45, 0.33]);
}
