// What makes a harbour of the landing deck: a ring of inlaid wood to come down on, a crane that lifts goods from the
// forest floor, a mast with a wind sock and a light, freight under a tied cloth, a brass tank with its hose, coils of rope.
import * as THREE from 'three';
import { vec } from './kit.js';
import { addSolid, random, smooth } from './world.js';
import { turned } from './mosque.js';
import { GLAZED, ware } from './ware.js';

const TAU = Math.PI * 2, UP = vec(0, 1, 0);
const PALE = [1.6, 1.36, 1.04], OAK = [1.2, 0.98, 0.76], DARK = [0.52, 0.4, 0.3], POST = [0.9, 0.7, 0.52], RED = [1.05, 0.42, 0.24], PAINT = [2.7, 2.35, 1.85], CANVAS = [0.4, 0.33, 0.22], ROPE = [1.6, 1.36, 0.98];
const TEAL = [0.07, 0.24, 0.26], RUST = [0.62, 0.2, 0.09], CREAM = [0.95, 0.86, 0.68], BRASS = [0.72, 0.46, 0.18], IRON = [0.2, 0.17, 0.15];

export function addLanding(y, t, onDeck, fine) {
  const { timber, cloth, gold, stone } = y, rnd = random(9417), big = fine >= 1;
  const tone = (c, by = 0.25) => { const k = 1 - by / 2 + rnd() * by; return c.map(v => v * k); };
  const block = (at, r, high = 1) => addSolid(at.x, at.z, r, t.y - 0.5, t.y + high);
  const tie = (a, b, thick = 0.014, sag = 0) => timber.pole(sag ? Array.from({ length: 7 }, (_, k) => a.clone().lerp(b, k / 6).add(vec(0, -sag * 4 * (k / 6) * (1 - k / 6), 0))) : [a, b], thick, big ? 6 : 4, ROPE);
  const flat = (a, r) => onDeck(t, a, r, t.y + 0.021);
  /** A long body, along the way from a to b, round, with rings of the profile [how far along, how thick]. */
  const along = (kit, a, b, profile, sides, colour) => { const keep = kit.at.clone(); kit.at.multiply(new THREE.Matrix4().compose(a, new THREE.Quaternion().setFromUnitVectors(UP, b.clone().sub(a).normalize()), vec(1, 1, 1))); kit.lathe(profile, sides, colour); kit.at.copy(keep); };
  const coil = (a, r, wide, turns) => { const c = onDeck(t, a, r, t.y), n = Math.round(turns * (big ? 22 : 14)); timber.pole(Array.from({ length: n + 1 }, (_, k) => { const w = k / n * turns, ring = wide * (0.62 + 0.38 * Math.abs((w * 0.5) % 2 - 1)); return c.clone().add(vec(Math.cos(w * TAU) * ring, 0.03 + w * 0.036, Math.sin(w * TAU) * ring)); }), 0.022, big ? 6 : 5, ROPE); block(c, wide * 0.8, 0.3); };

  // The ring: wedges of light and red wood between two dark lines.
  const cells = 96;
  timber.sheet((u, v) => flat(-u * TAU, 5.35 + v * 0.72), cells, 1, PALE, { pattern: u => tone(Math.floor(u * cells) % 6 < 3 ? PAINT : RED, 0.3) });
  for (const r of [5.27, 6.07]) timber.sheet((u, v) => flat(-u * TAU, r + v * 0.08), cells, 1, DARK);

  // -- the crane, out over the edge
  {
    const a = 2.3, out = vec(Math.cos(a), 0, Math.sin(a)), side = vec(-Math.sin(a), 0, Math.cos(a)), foot = onDeck(t, a, 7.9, t.y), at = (o, h, s = 0) => foot.clone().addScaledVector(out, o).addScaledVector(side, s).add(vec(0, h, 0));
    turned(timber, foot, [[0.78, 0], [0.8, 0.05], [0.8, 0.2], [0.74, 0.24], [0.42, 0.25], [0.4, 0.36], [0.34, 0.4], [0.25, 0.41]], big ? 28 : 18, tone(OAK));
    for (let k = 0; k < 8; k++) turned(gold, foot.clone().add(vec(Math.cos(k / 8 * TAU) * 0.6, 0.235, Math.sin(k / 8 * TAU) * 0.6)), [[0.045, 0], [0.042, 0.03], [0.001, 0.045]], 8, BRASS);
    timber.pole([at(0, 0.3), at(0, 2.4), at(0, 5.3)], [0.24, 0.2, 0.15], big ? 14 : 9, POST);
    for (const h of [0.75, 2.05, 4.9]) turned(gold, at(0, h), [[0.24, 0], [0.252, 0.012], [0.252, 0.085], [0.24, 0.1]].map(([r, q]) => [r - h * 0.013, q]), big ? 18 : 12, IRON);
    const tip = at(6.2, 5.05), heel = at(0.16, 1.75);
    for (const s of [-1, 1]) { timber.beam(heel.clone().addScaledVector(side, s * 0.2), tip.clone().addScaledVector(side, s * 0.12), 0.09, 0.2, tone(OAK)); tie(at(0, 5.15, s * 0.1), at(4.1, 3.93, s * 0.16), 0.02); tie(at(0, 5.2, s * 0.06), tip.clone().addScaledVector(side, s * 0.1), 0.02); tie(at(-0.05, 5.15, s * 0.05), at(-2.1, 0.55, s * 0.5), 0.02); }
    for (let k = 1; k < 7; k++) { const m = heel.clone().lerp(tip, k / 7), w = 0.2 - 0.08 * k / 7; timber.pole([m.clone().addScaledVector(side, -w), m.clone().addScaledVector(side, w)], 0.035, 6, DARK); }
    turned(gold, at(0, 5.3), [[0.17, 0], [0.18, 0.05], [0.09, 0.1], [0.075, 0.2], [0.12, 0.28], [0.12, 0.36], [0.02, 0.48], [0.001, 0.6]], big ? 16 : 10, BRASS);
    // what holds it down: a slatted crate, bound with iron and heaped with stones from the river
    {
      const L = 0.95, W = 0.42, H = 0.74, wood = () => tone([0.98, 0.78, 0.58], 0.35), p = (o, h, q) => at(-2.1 + o, h, q);
      for (const o of [-1, 1]) for (const q of [-1, 1]) timber.beam(p(o * W, 0, q * L), p(o * W, H + 0.05, q * L), 0.1, 0.1, wood());
      for (const h of [0.13, 0.36, 0.59]) { for (const o of [-1, 1]) timber.beam(p(o * (W + 0.055), h, -L - 0.08), p(o * (W + 0.055), h, L + 0.08), 0.035, 0.18, wood()); for (const q of [-1, 1]) timber.beam(p(-W - 0.04, h, q * (L + 0.055)), p(W + 0.04, h, q * (L + 0.055)), 0.035, 0.18, wood()); }
      for (const q of [-0.5, 0.5]) for (const o of [-1, 1]) gold.beam(p(o * (W + 0.078), 0.02, q), p(o * (W + 0.078), H - 0.04, q), 0.055, 0.012, IRON);
      timber.beam(p(0, 0.03, -L), p(0, 0.03, L), W * 2, 0.05, DARK);
      for (let k = 0; k < (big ? 26 : 17); k++) { // the lower ones are never seen, so there are none: these lie on top
        const w = (k % 9) / 8 * 2 - 1, row = Math.floor(k / 9) - 1, r = 0.13 + 0.07 * Math.abs(Math.sin(k * 5.3)), g = new THREE.SphereGeometry(1, big ? 14 : 10, big ? 9 : 7), v = g.attributes.position, grey = 0.85 + 0.3 * Math.sin(k * 2.7);
        for (let n = 0; n < v.count; n++) { const x = v.getX(n), z = v.getZ(n), h = v.getY(n), b = 1 + 0.1 * Math.sin(x * 3.1 + k) * Math.sin(z * 2.7 + k * 2) + 0.07 * Math.sin(h * 4.3 + x * 2 + k * 3); v.setXYZ(n, x * b, h * b * 0.68, z * b * 0.86); }
        g.computeVertexNormals();
        stone.add(g, new THREE.Matrix4().compose(p(row * 0.27 + 0.05 * Math.sin(k * 7), H - 0.06 + 0.07 * Math.cos(w * 1.4) * (row ? 0.6 : 1.5), w * (L - 0.16)), new THREE.Quaternion().setFromEuler(new THREE.Euler(k, k * 2.1, k * 0.7)), vec(r, r, r)), [0.3 * grey, 0.285 * grey, 0.26 * grey]);
      }
    }
    block(at(-2.1, 0, -0.45), 0.5, 0.7); block(at(-2.1, 0, 0.45), 0.5, 0.7); block(foot, 0.75, 5);
    // a winch with a crank on each side
    const drum = at(-0.5, 1.2);
    for (const s of [-1, 1]) { for (const o of [-0.28, 0.28]) timber.beam(at(-0.5 + o, 0.24, s * 0.46), drum.clone().addScaledVector(side, s * 0.46).add(vec(0, 0.08, 0)), 0.07, 0.1, tone(OAK));
      const e = drum.clone().addScaledVector(side, s * 0.78), g = e.clone().addScaledVector(out, s * 0.26).add(vec(0, s * 0.26, 0)); gold.pole([drum.clone().addScaledVector(side, s * 0.3), e], 0.026, 8, IRON); gold.pole([e, g], 0.022, 8, IRON); timber.pole([g, g.clone().addScaledVector(side, s * 0.24)], 0.03, 8, RED); }
    along(timber, drum.clone().addScaledVector(side, -0.4), drum.clone().addScaledVector(side, 0.4), [[0.001, 0], [0.26, 0], [0.26, 0.045], [0.13, 0.05], [0.13, 0.75], [0.26, 0.755], [0.26, 0.8], [0.001, 0.8]], big ? 20 : 12, tone(OAK));
    { const n = big ? 190 : 90; timber.pole(Array.from({ length: n }, (_, k) => { const w = k / (n - 1), q = w * 13 * TAU; return drum.clone().addScaledVector(side, -0.33 + w * 0.6).addScaledVector(out, Math.cos(q) * 0.15).add(vec(0, Math.sin(q) * 0.15, 0)); }), 0.021, 5, ROPE); }
    // the wheel at the tip, and the rope over it down to the net
    along(gold, tip.clone().addScaledVector(side, -0.05), tip.clone().addScaledVector(side, 0.05), [[0.001, 0], [0.21, 0], [0.21, 0.018], [0.17, 0.035], [0.17, 0.065], [0.21, 0.082], [0.21, 0.1], [0.001, 0.1]], big ? 24 : 14, BRASS);
    tie(drum.clone().addScaledVector(out, 0.1).add(vec(0, 0.13, 0)), heel.clone().lerp(tip, 0.12).add(vec(0, 0.24, 0)), 0.02); tie(heel.clone().lerp(tip, 0.12).add(vec(0, 0.24, 0)), tip.clone().add(vec(0, 0.18, 0)), 0.02);
    const hang = tip.clone().addScaledVector(out, 0.18), low = hang.clone().add(vec(0, -3.35, 0));
    tie(hang, low, 0.022); turned(gold, low, [[0.02, -0.32], [0.075, -0.26], [0.085, -0.14], [0.05, -0.02], [0.02, 0.02]], 10, IRON);
    const load = low.clone().add(vec(0, -1.75, 0)), rings = 7, ways = big ? 16 : 12, bag = (k, j) => { const h = j / rings, r = 0.03 + 0.92 * Math.sin(Math.PI * Math.min(1, h * 0.62)) ** 0.8 * (h < 0.8 ? 1 : 1 - (h - 0.8) * 3.4), w = (k + (j % 2) / 2) / ways * TAU; return load.clone().add(vec(Math.cos(w) * r, -0.62 + h * 2.02 + (1 - Math.abs(Math.cos(w * 2))) * 0.05, Math.sin(w) * r)); };
    for (let k = 0; k < ways; k++) for (let j = 0; j < rings; j++) { tie(bag(k, j), bag(k, j + 1), 0.014); tie(bag(k, j), bag(k - (j % 2 ? -1 : 1), j + 1), 0.014); }
    y.prop('wooden_crate_02', load.clone().add(vec(0.1, -0.56, 0)), 1.5, 0.4); y.prop('wooden_crate_02', load.clone().add(vec(-0.12, 0.02, 0.06)), 1.15, 1.1); y.prop('wicker_basket_01', load.clone().add(vec(0.36, 0.02, -0.3)), 1.3);
  }

  // -- a mast with a wind sock, a light at the top, and strings of flags down to the coffee shop and the crane
  {
    const foot = onDeck(t, 1.52, 8.9, t.y), at = h => foot.clone().add(vec(0, h, 0)), top = 7.4;
    timber.pole([at(-0.3), at(3), at(top)], [0.13, 0.1, 0.06], big ? 12 : 8, POST);
    for (const h of [0.02, 2.2, 5.6]) turned(gold, at(h), [[0.15, 0], [0.16, 0.02], [0.16, 0.1], [0.14, 0.12]].map(([r, q]) => [r - h * 0.012, q]), 12, IRON);
    for (let k = 0; k < 3; k++) { const p = onDeck(t, 1.52 + (k - 1) * 0.13, k === 1 ? 7.6 : 9.6, t.y); tie(at(5.6), p.clone().add(vec(0, 0.12, 0)), 0.014); turned(gold, p, [[0.06, 0], [0.055, 0.03], [0.02, 0.05], [0.02, 0.12], [0.034, 0.14], [0.001, 0.16]], 8, IRON); }
    for (const w of [0.4, 1.97, 3.54, 5.11]) timber.pole([at(5.55).add(vec(Math.cos(w) * 0.05, 0, Math.sin(w) * 0.05)), at(5.9).add(vec(Math.cos(w) * 0.34, 0, Math.sin(w) * 0.34))], 0.02, 5, DARK);
    turned(timber, at(5.88), [[0.02, 0], [0.4, 0], [0.42, 0.02], [0.4, 0.045], [0.02, 0.045]], big ? 20 : 12, OAK); // a crow's nest, for whoever sees to the lamp
    y.lantern(at(top + 0.42), 0.26, 0.02);
    const wind = vec(0.82, 0, 0.57), across = vec(-0.57, 0, 0.82), mouth = at(6.75).addScaledVector(wind, 0.42);
    gold.pole(Array.from({ length: 18 }, (_, k) => mouth.clone().addScaledVector(across, Math.cos(k / 18 * TAU) * 0.29).add(vec(0, Math.sin(k / 18 * TAU) * 0.29, 0))), 0.012, 5, IRON, { closed: true });
    for (const w of [0.8, 2.4, 3.9, 5.5]) tie(at(6.75), mouth.clone().addScaledVector(across, Math.cos(w) * 0.29).add(vec(0, Math.sin(w) * 0.29, 0)), 0.008);
    cloth.sheet((u, v) => { const r = 0.29 - 0.17 * v, w = u * TAU, s = v * 2.1; return mouth.clone().addScaledVector(wind, s * (1 - 0.06 * v)).addScaledVector(across, Math.cos(w) * r + Math.sin(v * 5) * 0.06 * v).add(vec(0, Math.sin(w) * r - 0.42 * v * v + Math.sin(v * 9 + u * 6) * 0.03 * v, 0)); }, big ? 22 : 16, 20, RUST, { pattern: (u, v) => (Math.floor(v * 5) % 2 ? CREAM : null) });
    y.garland(at(4.6), onDeck(t, 0.84, 9.4, t.y + 2.75), 0.7); y.garland(at(4.6), onDeck(t, 2.3, 7.9, t.y + 4.75), 0.95);
    block(foot, 0.2, 6);
  }

  // -- freight under a cloth, tied down
  {
    const a = 2.86, c = onDeck(t, a, 8.35, t.y), m = new THREE.Matrix4().makeRotationY(-a + 0.12).setPosition(c), W = 0.95, D = 1.35, H = 1.22;
    const over = (u, v, lift = 0) => { // a cloth over a heap of boxes: flat on top, falling in folds, spread a little on the deck
      const w = u * TAU, e = 3.4, dx = Math.sign(Math.cos(w)) * Math.abs(Math.cos(w)) ** (2 / e), dz = Math.sign(Math.sin(w)) * Math.abs(Math.sin(w)) ** (2 / e), fold = Math.sin(w * 11 + 1.3 * Math.sin(w * 3)) * 0.6 + Math.sin(w * 19 + 2) * 0.35;
      const s = Math.min(1, v / 0.5), d = Math.max(0, (v - 0.5) / 0.5), z = dz * s, low = 0.12 * smooth(0.02, 0.2, z) - 0.1 + 0.22 * (smooth(-0.55, -0.36, z) - 1), bump = low + 0.05 * Math.cos(dx * s * 3 + 0.6) - 0.05 * Math.abs(Math.sin(z * 3.6 + 0.4)) * (1 - 0.5 * Math.abs(dx * s)), r = s * (1 - 0.05 * d) + d * (0.02 + 0.16 * d * d) + fold * 0.06 * d;
      return vec(dx * r * (W + lift), Math.max(0.015, (H + bump * (1 - d)) * (1 - d ** 1.15) - 0.05 * s * s) + lift, dz * r * (D + lift)).applyMatrix4(m);
    };
    cloth.sheet((u, v) => over(-u, v), big ? 96 : 64, big ? 28 : 18, CANVAS, { trim: (u, v) => { const f = v > 0.5 ? 0.86 + 0.2 * Math.sin(-u * TAU * 11 + 1.3 * Math.sin(-u * TAU * 3)) * (v - 0.5) * 2 : 1; return CANVAS.map(q => q * f); } });
    const on = (x, z) => { const e = 3.4, s = Math.max(1e-6, (Math.abs(x) ** e + Math.abs(z) ** e) ** (1 / e)); return Math.atan2(Math.sign(z) * Math.abs(z / s) ** (e / 2), Math.sign(x) * Math.abs(x / s) ** (e / 2)) / TAU; }, lie = (x, z) => { const e = 3.4, s = (Math.abs(x) ** e + Math.abs(z) ** e) ** (1 / e); return over(on(x, z), Math.min(0.5, s * 0.5), 0.016); };
    for (const p of [-0.5, 0.05, 0.56]) { const edge = (1 - Math.abs(p) ** 3.4) ** (1 / 3.4), down = s => [0.98, 0.84, 0.7, 0.58].map(v => over(on(s * edge, p), v, 0.018)); timber.pole([...down(-1), ...[-0.9, -0.6, -0.3, 0, 0.3, 0.6, 0.9].map(x => lie(x * edge, p)), ...down(1).reverse()], 0.017, big ? 7 : 5, ROPE); }
    for (const s of [-0.7, 0, 0.7]) block(vec(0, 0, s).applyMatrix4(m), 0.85, 1.3);
    y.prop('wooden_crate_02', vec(1.65, 0, 0.5).applyMatrix4(m), 1.1); block(vec(1.65, 0, 0.5).applyMatrix4(m), 0.4, 0.8);
  }

  // -- a brass tank and the hose that feeds a ship
  {
    const a = -0.98, c = onDeck(t, a, 8.7, t.y), out = vec(Math.cos(a), 0, Math.sin(a)), side = vec(-out.z, 0, out.x), n = big ? 30 : 18;
    turned(timber, c, [[0.74, 0], [0.76, 0.03], [0.76, 0.16], [0.7, 0.2], [0.01, 0.2]], n, tone(OAK));
    turned(gold, c, [[0.5, 0.2], [0.55, 0.24], [0.56, 0.4], [0.56, 1.5], [0.52, 1.72], [0.4, 1.9], [0.2, 2.0], [0.12, 2.02], [0.11, 2.16], [0.16, 2.18], [0.16, 2.24], [0.001, 2.26]], n, BRASS);
    for (const h of [0.42, 0.95, 1.46]) { turned(gold, c.clone().add(vec(0, h, 0)), [[0.56, -0.05], [0.578, -0.045], [0.578, 0.045], [0.56, 0.05]], n, IRON); for (let k = 0; k < (big ? 20 : 12); k++) { const w = k / (big ? 20 : 12) * TAU; gold.add(new THREE.SphereGeometry(0.014, 6, 4), new THREE.Matrix4().setPosition(c.x + Math.cos(w) * 0.578, c.y + h, c.z + Math.sin(w) * 0.578), BRASS); } }
    const face = c.clone().addScaledVector(out, -0.56).add(vec(0, 1.2, 0)), q = face.clone().addScaledVector(out, -0.09); // a gauge, and the tap below it
    along(gold, face, q, [[0.17, 0], [0.18, 0.06], [0.16, 0.09]], 18, BRASS); along(stone, q.clone().addScaledVector(out, 0.012), q, [[0.16, 0], [0.001, 0.004]], 18, CREAM); gold.pole([q.clone().addScaledVector(out, -0.006), q.clone().addScaledVector(out, -0.006).addScaledVector(side, 0.08).add(vec(0, 0.08, 0))], 0.008, 4, IRON);
    const tap = c.clone().addScaledVector(out, -0.55).add(vec(0, 0.62, 0)), nose = tap.clone().addScaledVector(out, -0.22); gold.pole([tap, nose], 0.05, 10, BRASS); gold.pole([nose.clone().add(vec(0, 0.02, 0)), nose.clone().add(vec(0, 0.16, 0))], 0.014, 6, IRON); gold.pole([nose.clone().add(vec(0, 0.16, 0)).addScaledVector(side, -0.1), nose.clone().add(vec(0, 0.16, 0)).addScaledVector(side, 0.1)], 0.016, 6, RUST);
    const path = [nose, nose.clone().addScaledVector(out, -0.16).add(vec(0, -0.1, 0)), nose.clone().addScaledVector(out, -0.3).add(vec(0, -0.42, 0)), ...[[0.55, 0.3], [1.0, 0.75], [1.7, 0.5], [2.3, -0.3], [3.1, -0.7], [4.2, -0.3], [5.2, 0.5], [6.4, 0.6], [7.6, 0.15]].map(([o, s]) => c.clone().addScaledVector(out, -0.55 - o).addScaledVector(side, s).add(vec(0, 0.035, 0)))];
    timber.pole(new THREE.CatmullRomCurve3(path).getPoints(big ? 130 : 90), 0.034, big ? 8 : 6, [0.2, 0.17, 0.16]);
    block(c, 0.75, 2.2);
    ware(stone, c.clone().addScaledVector(side, 1.15), [[0.11, 0], [0.19, 0.14], [0.2, 0.3], [0.12, 0.46], [0.1, 0.52], [0.14, 0.56]], big ? 26 : 18, [0.07, 0.24, 0.28], GLAZED); block(c.clone().addScaledVector(side, 1.15), 0.2, 0.6);
  }
  coil(2.62, 9.0, 0.36, 5); coil(1.78, 8.9, 0.3, 4); coil(-1.24, 9.1, 0.33, 5); coil(0.05, 9.2, 0.3, 4);
}
