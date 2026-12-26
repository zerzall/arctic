// Leafboats: grown rather than built, from the pods of the great trees. Four leaf fins stroke the water, a lantern
// hangs in the curl of the prow. A few glide along the river by themselves; three lie at the piers for whoever comes.
import * as THREE from 'three';
import { Kit, vec } from './kit.js';
import { RIVER_LINE, addSolid, clamp, heightAt, mix, random, smooth, solidsNear } from './world.js';
import { HULL, PIERS, stepAt, beamAt, boats, fromBoat, inBoat, pierAt } from './moor.js';
import { byHour, patch, time } from './shading.js';
import { barkNear, glowTexture, inBark, lamps } from './forest.js';
import { addPool } from './light.js';
import { wakes } from './water.js';
import { RUIN, daisAt, sunken } from './secrets.js';

const TAU = Math.PI * 2, HONEY = [1.42, 0.92, 0.56], ROSE = [0.95, 0.52, 0.34], PALE = [1.85, 1.4, 0.92], DARK = [0.5, 0.34, 0.24], ROPE = [1.6, 1.34, 0.95];
const LEAF = [0.06, 0.15, 0.04], LIME = [0.13, 0.22, 0.045], WARM = [1, 0.4, 0.1], COOL = [0.1, 0.62, 0.46], STAND = -1.3;
const H = HULL.half, sheer = t => 0.52 + 0.3 * Math.abs(t) ** 2.4 + (t > 0 ? 0.16 * t ** 5 : 0), keel = t => -0.3 + 0.72 * Math.abs(t) ** 4.2;

// -- how one is made -----------------------------------------------------------------------------------

/** A leaf blade: root and tip, how wide, which way is up, with a curl. Both sides are seen. */
export function blade(kit, root, tip, wide, up, { sag = 0, cup = 0.18, colour = LEAF, across = 8, along = 14, waves = 0 } = {}) {
  const way = vec().subVectors(tip, root), long = way.length(), side = vec().crossVectors(up, way).normalize(), out = vec().crossVectors(way, side).normalize();
  kit.sheet((u, v) => {
    const s = u * 2 - 1, w = wide * Math.pow(Math.sin(Math.PI * Math.pow(clamp(v, 0.004, 0.996), 0.72)), 0.85);
    const lift = sag * long * Math.sin(Math.PI * v) - cup * wide * Math.abs(s) ** 1.6 + waves * Math.sin(v * 21 + s * 2) * Math.abs(s) ** 2;
    return root.clone().lerp(tip, v).addScaledVector(side, s * w).addScaledVector(out, lift);
  }, across, along, colour, { tile: 1, uv: [1, 1] });
}

function pod(fine) {
  const wood = new Kit(3), leaf = new Kit(5), glow = new Kit(7), rnd = random(88);
  const N = fine ? 30 : 18, STRAKES = 6, sides = fine ? 7 : 5;
  const skin = (t, u, out = 0) => { // u: 0 at the keel, 1 at the rim
    const b = beamAt(t * H) + 0.02, a = u * Math.PI / 2;
    return [(b + out) * Math.pow(Math.sin(a), 0.72), mix(keel(t), sheer(t), 1 - Math.pow(Math.cos(a), 0.85)) - out * (1 - u) * 0.6];
  };
  const at = (side, t, u, out) => { const [x, y] = skin(t, u, out); return vec(side * x, y, t * H); };
  const ts = Array.from({ length: N + 1 }, (_, i) => Math.sin((i / N - 0.5) * Math.PI) * 0.4 + (i / N * 2 - 1) * 0.6);
  for (const side of [-1, 1]) {
    for (let k = 0; k < STRAKES; k++) { // overlapping husks, each a little proud of the one below
      const u0 = k / STRAKES, u1 = (k + 1) / STRAKES, tone = 0.86 + rnd() * 0.24, c = (k === STRAKES - 1 ? ROSE : HONEY).map(v => v * tone);
      for (let i = 0; i < N; i++) {
        const t0 = ts[i], t1 = ts[i + 1], q = [at(side, t0, u0, 0.045), at(side, t1, u0, 0.045), at(side, t1, u1, 0.018), at(side, t0, u1, 0.018)], z = [t0 * H, t1 * H], g = u0 * 0.9 + k * 0.13;
        const wet = v => 0.45 + 0.55 * smooth(-0.05, 0.2, v.y);
        if (side < 0) wood.quad(q[0], q[1], q[2], q[3], [g, 0, g + 0.16, 1], c, [0.55, 0.55, 1, 1].map((v, n) => v * wet(q[n])));
        else wood.quad(q[1], q[0], q[3], q[2], [g, 0, g + 0.16, 1], c, [0.55, 0.55, 1, 1].map((v, n) => v * wet(q[n])));
        const n = wood.count * 2 - 8; // the grain runs from stern to bow
        for (const [j, across, along] of side < 0 ? [[0, 0, 0], [1, 0, 1], [2, 1, 1], [3, 1, 0]] : [[0, 0, 1], [1, 0, 0], [2, 1, 0], [3, 1, 1]]) { wood.uv[n + j * 2] = g + across * 0.16; wood.uv[n + j * 2 + 1] = z[along]; }
      }
    }
    // Inside: smooth, darker towards the floor.
    for (let i = 0; i < N; i++) for (let k = 0; k < 3; k++) {
      const us = [0.5, 0.68, 0.84, 1], grain = [k * 0.2 + 0.2, ts[i] * H, k * 0.2, ts[i + 1] * H], a = at(side, ts[i], us[k], -0.03), b = at(side, ts[i + 1], us[k], -0.03), c = at(side, ts[i + 1], us[k + 1], -0.02), d = at(side, ts[i], us[k + 1], -0.02), s0 = 0.42 + k * 0.2, s1 = s0 + 0.2;
      if (side > 0) wood.quad(d, a, b, c, grain, HONEY, [s1, s0, s0, s1]); else wood.quad(c, b, a, d, [grain[0], grain[3], grain[2], grain[1]], HONEY, [s1, s0, s0, s1]);
    }
    wood.pole(ts.map(t => at(side, t, 1, 0.012).add(vec(0, 0.012, 0))), ts.map(t => 0.026 + 0.024 * (1 - t * t)), sides, PALE); // the rim
    for (const t of [-0.72, -0.5, -0.27, 0, 0.25, 0.48, 0.7]) wood.pole([0.55, 0.7, 0.85, 0.99].map(u => at(side, t, u, -0.045)), [0.034, 0.03, 0.026, 0.02], 5, PALE);
    // Two seams of living light run the length of the hull, with buds along the upper one.
    glow.pole(ts.slice(2, -1).map(t => at(side, t, 0.84, 0.05)), ts.slice(2, -1).map(t => 0.013 * (1 - 0.6 * t * t)), 4, COOL.map(v => v * 0.85));
    glow.pole(ts.slice(4, -3).map(t => at(side, t, 0.62, 0.052)), ts.slice(4, -3).map(t => 0.009 * (1 - 0.6 * t * t)), 4, COOL.map(v => v * 0.5));
    for (let k = 0; k < 9; k++) { const p = at(side, -0.72 + k * 0.18, 0.92, 0.035); glow.add(new THREE.SphereGeometry(0.026, 6, 5), new THREE.Matrix4().makeTranslation(p.x, p.y, p.z), COOL); }
    // Small leaves sprout along the rim.
    for (let k = 0; k < (fine ? 16 : 9); k++) {
      const t = -0.8 + rnd() * 1.6, p = at(side, t, 1, 0.02), a = (rnd() - 0.5) * 2.2, l = 0.14 + rnd() * 0.14, tip = p.clone().add(vec(side * Math.cos(a) * l * 0.8, -0.05 - rnd() * 0.12, Math.sin(a) * l));
      blade(leaf, p, tip, l * 0.36, vec(0, 1, 0), { across: 2, along: 3, colour: rnd() < 0.3 ? LIME : LEAF });
    }
  }
  // The floor, of narrow boards, and what is under the water at the ends.
  for (let z = -2.55; z < 2.6; z += 0.17) { const w = z2 => Math.max(0.05, beamAt(z2) * 0.93), y = HULL.floor + 0.004 * (rnd() - 0.5), c = HONEY.map(v => v * (0.62 + rnd() * 0.16)); wood.plank(vec(-w(z + 0.16), y, z + 0.16), vec(w(z + 0.16), y, z + 0.16), vec(w(z), y, z), vec(-w(z), y, z), 0.03, c); }
  // The prow unrolls like a young fern and carries the lantern; the stern ends in a small one.
  const curl = (z, y, s, turns, size) => { const points = [], n = fine ? 34 : 22; for (let i = 0; i <= n; i++) { const f = i / n; if (f < 0.42) { const g = f / 0.42; points.push(vec(0, mix(y, y + size * 1.55, g), z + s * size * (0.34 * Math.sin(g * Math.PI * 0.5)))); } else { const g = (f - 0.42) / 0.58, a = g * turns * TAU, r = size * 0.36 * (1 - 0.8 * g); points.push(vec(0, y + size * 1.55 + Math.sin(a) * r, z + s * (size * 0.34 - size * 0.36 + Math.cos(a) * r))); } } return points; };
  const prow = curl(H * 0.985, sheer(1) - 0.16, 1, 1.35, 0.72), tail = curl(-H * 0.985, sheer(-1) - 0.12, -1, 1.2, 0.27);
  wood.pole(prow, prow.map((_, i) => mix(0.075, 0.018, i / prow.length)), sides + 1, PALE);
  wood.pole(tail, tail.map((_, i) => mix(0.055, 0.014, i / tail.length)), sides, PALE);
  for (const s of [1, -1]) wood.pole([vec(0, keel(0.6) + 0.02, s * H * 0.6), vec(0, keel(0.85), s * H * 0.85), vec(0, sheer(1) - 0.3, s * H * 0.985), vec(0, sheer(1) - 0.05, s * H * 0.985)], [0.03, 0.05, 0.062, 0.07], sides, PALE);
  for (let k = 0; k < 7; k++) { const p = prow[Math.round((0.1 + k * 0.05) * prow.length)], l = 0.34 - k * 0.022; for (const s of [-1, 1]) blade(leaf, p, p.clone().add(vec(s * l * 0.8, 0.06, -l * 0.55)), 0.075, vec(0, 0.7, 1), { across: 2, along: 5, colour: k % 2 ? LIME : LEAF }); } // leaflets up the stem
  const hook = prow.reduce((a, b) => (b.y > a.y && b.z < H ? b : a)), lamp = vec(0, hook.y - 0.62, hook.z - 0.02);
  wood.pole([hook, lamp.clone().add(vec(0, 0.2, 0))], 0.008, 4, ROPE);
  lantern(wood, glow, lamp, 0.15, fine);
  // A bench before the middle and one towards the bow, with cushions and a folded rug.
  for (const [z, deep, c] of [[0.05, 0.36, [0.6, 0.16, 0.1]], [1.42, 0.32, [0.08, 0.3, 0.34]]]) {
    const w = beamAt(z) * 0.97, y = 0.45;
    wood.plank(vec(-w, y, z + deep / 2), vec(w, y, z + deep / 2), vec(w, y, z - deep / 2), vec(-w, y, z - deep / 2), 0.05, PALE.map(v => v * 0.8));
    for (const s of [-1, 1]) {
      const cushion = new THREE.SphereGeometry(1, 14, 8), P = cushion.attributes.position;
      for (let i = 0; i < P.count; i++) { const [x, q, r] = [P.getX(i), P.getY(i), P.getZ(i)], sq = v => Math.sign(v) * Math.abs(v) ** 0.55; P.setXYZ(i, sq(x) * w * 0.4, q * 0.065, sq(r) * deep * 0.46); }
      cushion.computeVertexNormals();
      leaf.add(cushion, new THREE.Matrix4().makeTranslation(s * w * 0.47, y + 0.055, z), c.map(v => v * 0.45), [1, -1]);
    }
  }
  // Over the bow bench a great leaf is stretched on two hoops.
  for (const z of [0.72, 1.92]) { const b = beamAt(z) + 0.01, y = sheer(z / H); wood.pole(Array.from({ length: 13 }, (_, i) => { const a = Math.PI * i / 12; return vec(Math.cos(a) * b, y + Math.sin(a) ** 0.8 * (z < 1 ? 1.36 : 1.2), z); }), 0.022, 5, PALE); }
  leaf.sheet((u, v) => { const s = u * 2 - 1, z = mix(0.2, 2.75, v), w = 1.02 * Math.pow(Math.sin(Math.PI * Math.pow(mix(0.1, 0.995, v), 0.8)), 0.6), a = s * 1.32; return vec(Math.sin(a) * w, 0.82 + (1.08 - 0.12 * v) * Math.pow(Math.cos(a * 0.93), 0.7) + 0.05 * Math.sin(v * 12) * s * s - 0.2 * smooth(0.8, 1, v) + 0.06 * smooth(0.15, 0, v), z); }, fine ? 18 : 10, fine ? 22 : 12, LEAF,
    { tile: 1, uv: [1, 1] });
  for (const s of [-1, 1]) for (const z of [0.72, 1.92]) glow.add(new THREE.SphereGeometry(0.035, 8, 6), new THREE.Matrix4().makeTranslation(s * (beamAt(z) + 0.02), sheer(z / H) + 0.03, z), WARM);
  return { wood: wood.geometry(), leaf: leaf.geometry(), glow: glow.geometry(), lamp };
}

/** A paper lantern of our own shape: a bud with a cap and four ribs. */
export function lantern(wood, glow, c, size, fine) {
  const profile = [[0.18, -1.25], [0.62, -1], [0.96, -0.45], [1, 0.1], [0.78, 0.7], [0.4, 1.08]].map(([r, y]) => [r * size, y * size]), put = (kit, draw) => { const keep = kit.at.clone(); kit.at.multiply(new THREE.Matrix4().makeTranslation(c.x, c.y, c.z)); draw(); kit.at.copy(keep); };
  put(glow, () => glow.lathe(profile, fine ? 14 : 8, WARM, { shade: y => 1.15 - 0.5 * Math.abs(y / size) }));
  put(wood, () => {
    wood.lathe([[0.44 * size, 1.0 * size], [0.4 * size, 1.16 * size], [0.1 * size, 1.42 * size], [0.02 * size, 1.5 * size]], 8, DARK);
    for (let k = 0; k < 4; k++) { const a = k / 4 * TAU + 0.4; wood.pole(profile.map(([r, y]) => vec(Math.cos(a) * r * 1.03, y, Math.sin(a) * r * 1.03)), 0.008, 4, DARK); }
  });
}

/** One of the four fins: a long leaf that starts at the hull and trails its tip in the water. */
function fin(fine) {
  const kit = new Kit(9), stem = [vec(0, 0, 0), vec(0.22, 0.09, 0), vec(0.44, 0.06, -0.02)];
  blade(kit, vec(0.12, 0.05, 0), vec(1.3, -0.2, -0.16), 0.24, vec(0, 1, 0), { sag: 0.16, cup: 0.25, across: fine ? 8 : 4, along: fine ? 14 : 7, waves: 0.015, colour: LIME });
  kit.pole(stem, [0.045, 0.03, 0.02], 6, [0.09, 0.09, 0.03]);
  return kit.geometry();
}

/** Boards, posts and lanterns of the piers. */
function buildPiers(wood, glow, points) {
  const rnd = random(515);
  for (const p of PIERS) {
    if (!p.long) continue;
    const at = (s, o, y) => vec(p.x + p.dx * s - p.dz * o, y, p.z + p.dz * s + p.dx * o), board = 0.24;
    for (let s = 0; s < p.long; s += board) {
      const w = (s > p.long - p.end ? p.end : p.half) + (rnd() - 0.5) * 0.09, e = Math.min(p.long, s + board - 0.025), y = pierAt(...((q => [q.x, q.z])(at(s + 0.1, 0, 0)))) + (rnd() - 0.5) * 0.012, c = HONEY.map(v => v * (0.66 + rnd() * 0.3));
      wood.plank(at(e, -w, y), at(s, -w, y), at(s, w, y), at(e, w, y), 0.06, c);
      const n = wood.count * 2 - 48; // the grain runs across the pier, along each board
      for (let k = 0; k < 24; k++) { const u = wood.uv[n + k * 2]; wood.uv[n + k * 2] = wood.uv[n + k * 2 + 1]; wood.uv[n + k * 2 + 1] = u; }
    }
    for (const o of [-0.7, 0.7]) wood.beam(at(0, o, p.y - 0.16), at(p.long - 0.1, o, p.y - 0.16), 0.13, 0.17, ROSE.map(v => v * 0.8));
    const posts = [[0.5, p.half], [p.long - p.end - 0.1, p.half], [p.long - 0.12, p.end]];
    for (const [k, [s, w]] of posts.entries()) for (const o of [-w, w]) {
      const foot = at(s, o, 0), low = heightAt(foot.x, foot.z) - 0.4, tall = k === 2 ? (o > 0 ? 2.25 : 1.05) : k ? 0.98 : 1.02, top = at(s, o, p.y + tall);
      wood.pole([at(s, o, low), at(s, o, 0.1), at(s, o + 0.02, p.y + tall * 0.6), top], [0.1, 0.09, 0.075, 0.06], 8, PALE.map(v => v * 0.72));
      wood.add(new THREE.SphereGeometry(0.085, 10, 7), new THREE.Matrix4().makeTranslation(top.x, top.y, top.z), ROSE);
      wood.pole(Array.from({ length: 13 }, (_, i) => at(s + Math.cos(i * 1.05) * 0.082, o + Math.sin(i * 1.05) * 0.082, p.y + tall * 0.72 + i * 0.01)), 0.013, 4, ROPE);
      addSolid(top.x, top.z, 0.09, -1, p.y + tall);
      if (tall > 2) {
        const arm = [top, at(s + 0.1, o, p.y + tall + 0.2), at(s + 0.4, o, p.y + tall + 0.26), at(s + 0.62, o, p.y + tall + 0.1)], c = at(s + 0.62, o, p.y + tall - 0.36);
        wood.pole(arm, [0.05, 0.04, 0.03, 0.018], 6, PALE);
        wood.pole([arm[3], c.clone().add(vec(0, 0.24, 0))], 0.008, 4, ROPE);
        lantern(wood, glow, c, 0.17, true);
        points.push(c); lamps.push(c); addPool(c, 1.2);
      }
    }
    for (const o of [-1, 1]) { const rope = (a, b, sag) => wood.pole(Array.from({ length: 9 }, (_, i) => a.clone().lerp(b, i / 8).add(vec(0, -sag * Math.sin(i / 8 * Math.PI), 0))), 0.017, 5, ROPE); rope(at(posts[0][0], o * p.half, p.y + 0.86), at(posts[1][0], o * p.half, p.y + 0.84), 0.14); }
  }
}

// -- on the water ---------------------------------------------------------------------------------------

const LOOP = []; // the way of those that go by themselves: down one side of the river and back up the other
function layLoop() {
  const line = RIVER_LINE.filter(([x, z]) => z > -84 && x > -112), n = line.length, one = [], two = [];
  for (let i = 0; i < n; i++) {
    const a = line[Math.max(0, i - 1)], b = line[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]), ox = -(b[1] - a[1]) / l, oz = (b[0] - a[0]) / l, w = 2.1 * smooth(0, 5, Math.min(i, n - 1 - i));
    one.push([line[i][0] + ox * w, line[i][1] + oz * w]); two.push([line[i][0] - ox * w, line[i][1] - oz * w]);
  }
  LOOP.push(...one, ...two.reverse());
  let far = 0;
  LOOP.forEach((p, i) => { const q = LOOP[(i + 1) % LOOP.length]; p.push(far); far += Math.hypot(q[0] - p[0], q[1] - p[1]); });
  LOOP.long = far;
}
function onLoop(s) {
  s = ((s % LOOP.long) + LOOP.long) % LOOP.long;
  let i = LOOP.findIndex(p => p[2] > s);
  i = (i < 0 ? LOOP.length : i) - 1;
  const p = LOOP[i], q = LOOP[(i + 1) % LOOP.length], k = (s - p[2]) / (Math.hypot(q[0] - p[0], q[1] - p[1]) || 1);
  return [mix(p[0], q[0], k), mix(p[1], q[1], k)];
}

let stuff = null;
/** What boats are made of: oiled wood, leaves the light comes through, and lamps. */
export function boatStuff(tex) {
  if (stuff) return stuff;
  const S = extra => new THREE.MeshStandardMaterial({ vertexColors: true, ...extra });
  const wood = patch(S({ map: tex.timber, normalMap: tex.timber_n, roughness: 0.55 }), 'boat-wood', () => {});
  const leafy = patch(S({ side: THREE.DoubleSide, roughness: 0.5 }), 'boat-leaf', shader => { // sunlight comes through
    shader.fragmentShader = shader.fragmentShader.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
        float before = length(vViewPosition); // right before the lens a leaf thins away, so that it never hides her
        if (before < 2.6 && fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) > smoothstep(1.5, 2.6, before)) discard;`).replace('#include <color_fragment>', `#include <color_fragment>
        float leaf = step(0., vUv.y), across = abs(vUv.x * 2. - 1.), rib = fract(vUv.y * 9. - across * 1.7), wide = fwidth(vUv.x) * 2.;
        float vein = max(smoothstep(.035 + wide, .01, across), smoothstep(.13, .03, abs(rib - .5)) * (.55 - .4 * across));
        float cell = sin(vUv.x * 90.) * sin(vUv.y * 120.);
        diffuseColor.rgb *= mix(1., (.8 + .3 * across + .25 * (rib - .5) + .08 * cell) * (1. + vein * 1.5), leaf);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.35, 1.05, .7), leaf * smoothstep(.8, 1., across) * .8);`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb * vec3(.3, .36, .14) * leaf;');
  });
  leafy.defines = { ...leafy.defines, USE_UV: '' };
  const light = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false });
  byHour(k => light.color.setScalar(1.5 + 1.1 * k));
  return stuff = { wood, leafy, light };
}

export function addBoats(scene, tex, quality) {
  const fine = quality.town === 1, rnd = random(1212);
  layLoop();
  for (const p of PIERS) if (p.long) boats.push({ x: p.dock.x, z: p.dock.z, yaw: p.yaw, home: p, v: 0, spin: 0, y: 0, beat: rnd() * 6 });
  for (let k = 0; k < 3; k++) { const s = LOOP.long * (k / 3 + 0.05), [x, z] = onLoop(s), [x2, z2] = onLoop(s + 1); boats.push({ x, z, yaw: Math.atan2(x2 - x, z2 - z), s, pace: 0.62 + 0.1 * k, v: 0.6, spin: 0, y: 0, beat: rnd() * 6 }); }

  const { wood, leafy, light } = boatStuff(tex);
  const { lamp, ...parts } = pod(fine), n = boats.length, sets = [];
  for (const [key, material] of [['wood', wood], ['leaf', leafy], ['glow', light]]) {
    const mesh = new THREE.InstancedMesh(parts[key], material, n);
    mesh.castShadow = key !== 'glow'; mesh.receiveShadow = key !== 'glow';
    sets.push(mesh);
  }
  const fins = new THREE.InstancedMesh(fin(fine), leafy, n * 4);
  fins.castShadow = true;
  for (const mesh of [...sets, fins]) { mesh.frustumCulled = false; mesh.userData.unmirrored = true; mesh.userData.stay = true; scene.add(mesh); }

  const points = [], timber = new Kit(4), shine = new Kit(6);
  buildPiers(timber, shine, points);
  for (const [kit, material] of [[timber, wood], [shine, light]]) { const mesh = new THREE.Mesh(kit.geometry(), material); mesh.castShadow = mesh.receiveShadow = material === wood; scene.add(mesh); }
  const g = new THREE.BufferGeometry(), at = new Float32Array((n + points.length) * 3);
  points.forEach((p, i) => p.toArray(at, (n + i) * 3));
  g.setAttribute('position', new THREE.BufferAttribute(at, 3).setUsage(THREE.DynamicDrawUsage));
  const halo = new THREE.PointsMaterial({ map: glowTexture(), color: 0xffa050, size: 2.4, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  byHour(k => halo.color.setRGB(1, 0.55, 0.22).multiplyScalar(0.4 + 0.25 * k));
  const halos = new THREE.Points(g, halo);
  halos.frustumCulled = false; halos.userData.stay = halos.userData.unmirrored = true;
  scene.add(halos);

  // -- how they move
  const m = new THREE.Matrix4(), m2 = new THREE.Matrix4(), e = new THREE.Euler(), q = new THREE.Quaternion(), one = vec(1, 1, 1), place = vec(), p = vec();
  /** Push a boat off banks, posts, piers and other boats. */
  function keepAfloat(b) {
    const barks = b === mine ? barkNear(b.x, b.z, 5) : [];
    let hit = 0;
    for (const [o, l, r] of [[0, H * 0.94, 0.3], [0, 1.7, 0.75], [0, 0, 0.95], [0, -1.7, 0.75], [0, -H * 0.94, 0.3]]) {
      const [x, z] = fromBoat(b, o, l);
      let px = 0, pz = 0;
      for (let k = 0; k < 8; k++) { // shallows
        const a = k / 8 * TAU, over = heightAt(x + Math.cos(a) * r, z + Math.sin(a) * r) + 0.27;
        if (over > 0) { const d = Math.min(over * 0.7, 0.3); px -= Math.cos(a) * d * 0.5; pz -= Math.sin(a) * d * 0.5; }
      }
      for (const s of solidsNear(x, z, 0.3)) { const dx = x - s.x, dz = z - s.z, d = Math.hypot(dx, dz) || 1e-3, over = s.r + r - d; if (over > 0) { px += dx / d * over; pz += dz / d * over; } }
      for (const s of barks) { const dx = x - s.x, dz = z - s.z, d = Math.hypot(dx, dz) || 1e-3, over = d < s.r * 2.6 + 1 ? Math.min(0.5, s.skin(Math.atan2(dz, dx), 0.5) + r - d) : 0; if (over > 0) { px += dx / d * over; pz += dz / d * over; } }
      { const dx = x - RUIN.x, dz = z - RUIN.z, d = Math.hypot(dx, dz), over = RUIN.r - 0.22 + r - d; if (over > 0) { px += dx / d * over; pz += dz / d * over; } }
      if (b !== mine || !b.docked) for (const c of PIERS) if (c.long) {
        const s = (x - c.x) * c.dx + (z - c.z) * c.dz, w = -(x - c.x) * c.dz + (z - c.z) * c.dx, ds = c.long + r - s, dw = c.end + r - Math.abs(w);
        if (ds > 0 && dw > 0) { if (ds < dw) { px += c.dx * ds; pz += c.dz * ds; } else { const k = Math.sign(w) * dw; px -= c.dz * k; pz += c.dx * k; } }
      }
      for (const c of boats) if (c !== b) for (const l2 of [-1.9, 0, 1.9]) { const [cx, cz] = fromBoat(c, 0, l2), dx = x - cx, dz = z - cz, d = Math.hypot(dx, dz) || 1e-3, over = r + 0.95 - d; if (over > 0) { px += dx / d * over * 0.6; pz += dz / d * over * 0.6; } }
      const much = Math.hypot(px, pz);
      if (much > 1e-4) {
        hit = Math.max(hit, much);
        b.x += px * 0.7; b.z += pz * 0.7;
        const turn = (Math.cos(b.yaw) * px - Math.sin(b.yaw) * pz) * Math.sign(l) * Math.min(1, Math.abs(l)); // a push at the bow turns her head away
        b.yaw += clamp(turn * 0.22, -0.05, 0.05);
      }
    }
    if (b.z < -128) { b.z = -128; hit = 1; } // not under the falls
    const edge = 166; if (Math.max(Math.abs(b.x), Math.abs(b.z)) > edge) { b.x = clamp(b.x, -edge, edge); b.z = clamp(b.z, -edge, edge); hit = 1; }
    return hit;
  }
  const near = a => Math.atan2(Math.sin(a), Math.cos(a));
  let mine = null, wait = 0, spent = false, seat = null, land = null, hush = 0, clock = 0;
  const ride = {
    get on() { return !!mine; }, get boat() { return mine; }, stride: 0,
    /** True while the boat carries her; walking is left alone then. */
    step(dt, input, player, look, legs, { say, chime, posing }) {
      const P = player.at;
      if (!mine) {
        const b = P.y < 1.6 && P.y > -0.3 ? boats.find(c => { const [o, l] = inBoat(c, P.x, P.z); return Math.abs(l) < 2.4 && Math.abs(o) < beamAt(l) - 0.06; }) : null;
        if (!b) { spent = false; wait = 0; return false; }
        if (spent || !player.grounded || (wait += dt) < 0.2) return false;
        mine = b; b.docked = !!b.home && Math.hypot(b.x - b.home.dock.x, b.z - b.home.dock.z) < 1; wait = 0; land = null; hush = 0;
        seat = inBoat(b, P.x, P.z);
        chime?.(2, 1);
        say?.(input.touch || matchMedia('(pointer: coarse)').matches ? 'Steer with the stick. Jump near a bank to step ashore.' : 'Steer as you walk. Space near a bank to step ashore.');
      }
      const b = mine;
      ride.stride = 0;
      if (Math.hypot(P.x - b.x, P.z - b.z) > 9 || P.y > 6) { b.aisle = land = mine = null; spent = false; return false; } // taken elsewhere
      player.v.set(0, 0, 0); player.rise = 0;
      if (land) { // a small leap to the bank
        land.k = Math.min(1, land.k + dt / 0.62);
        P.lerpVectors(land.from, land.to, smooth(0, 1, land.k)); P.y = mix(land.from.y, land.to.y, smooth(0, 1, land.k)) + 0.42 * Math.sin(Math.PI * land.k);
        player.grounded = land.k === 1; player.yaw += near(land.yaw - player.yaw) * (1 - Math.exp(-7 * dt));
        b.want = 0; b.turn = 0;
        if (land.k === 1) { mine = null; land = null; spent = true; player.coyote = 0; }
        return true;
      }
      const wx = Math.sin(look.yaw) * input.y - Math.cos(look.yaw) * input.x, wz = Math.cos(look.yaw) * input.y + Math.sin(look.yaw) * input.x, push = Math.min(1, Math.hypot(wx, wz));
      const off = push > 0.05 ? near(Math.atan2(wx, wz) - b.yaw) : 0;
      b.turn = push > 0.05 ? clamp(off * 1.1, -0.6, 0.6) * Math.min(1, push * 1.4) : 0;
      b.want = push > 0.05 ? push * (input.run ? 3.3 : 2.6) * Math.max(0.12, Math.cos(off)) : 0;
      if (b.docked && Math.hypot(b.x - b.home.dock.x, b.z - b.home.dock.z) > 3) b.docked = false;
      hush -= dt;
      if (input.jump) {
        const best = ashore(b, push > 0.05 ? Math.atan2(wx, wz) : null);
        const fore = best ? null : ashore(b, null, 2.35);
        if (fore) { b.aisle = fore; player.yaw = b.yaw; return true; }
        if (best) { land = { from: P.clone(), to: best, k: 0, yaw: Math.atan2(best.x - P.x, best.z - P.z) }; player.grounded = false; chime?.(0, -1); return true; }
        if (hush < 0) { hush = 2.5; say?.('Too far from the bank to step off.'); }
      }
      if (b.aisle) { // the bank is ahead: up the boat, over the benches, and off at the bow
        b.want = b.turn = 0; move(b, dt);
        seat[0] *= Math.exp(-4 * dt); seat[1] = Math.min(2.35, seat[1] + 1.9 * dt); ride.stride = 1.9;
        const [x, z] = fromBoat(b, seat[0], seat[1]);
        P.set(x, b.y + stepAt(seat[1]), z); player.grounded = true; player.yaw += near(b.yaw - player.yaw) * (1 - Math.exp(-8 * dt)); player.v.set(Math.sin(b.yaw) * 1.9, 0, Math.cos(b.yaw) * 1.9);
        if (seat[1] >= 2.35) { const to = ashore(b, null, 2.35) || b.aisle; b.aisle = null; land = { from: P.clone(), to, k: 0, yaw: Math.atan2(to.x - P.x, to.z - P.z) }; player.grounded = false; chime?.(0, -1); }
        return true;
      }
      // She finds her footing at the stern, and is carried along.
      const k = 1 - Math.exp(-2.2 * dt);
      seat[0] -= seat[0] * k; seat[1] += (STAND - seat[1]) * k;
      move(b, dt);
      const [x, z] = fromBoat(b, seat[0], seat[1]);
      legs?.carry(b.x - b.was.x, b.z - b.was.z, near(b.yaw - b.was.yaw), b.was.x, b.was.z);
      P.set(x, b.y + HULL.floor, z);
      player.grounded = true;
      if (!posing) player.yaw += near(b.yaw - b.was.yaw) + near(b.yaw + clamp(off, -0.5, 0.5) * 0.6 - player.yaw) * (1 - Math.exp(-2.4 * dt));
      if (!input.lookX && !posing && Math.abs(off) < 2) look.yaw += near(b.yaw - look.yaw) * (1 - Math.exp(-0.55 * dt)) * Math.min(1, Math.abs(b.v) * 0.6);
      return true;
    },
    /** Somewhere dry close by, or else the pier. */
    ashore: () => (mine && ashore(mine, null)) || (([p]) => p && vec(p.x + p.dx * 2, p.y, p.z + p.dz * 2))(PIERS.filter(p => p.long)),
    update(dt, player) {
      clock += dt;
      attend(dt, player.at);
      for (const [i, b] of boats.entries()) {
        if (b === held) hold(b, dt);
        else if (b !== mine || land) {
          if (b.s !== undefined && b.pace && b !== mine) { // on its round; it waits if someone is in the way
            const blocked = boats.some(c => { if (c === b) return false; const [o, l] = inBoat(b, c.x, c.z); return l > 0 && l < 8 && Math.abs(o) < 2; });
            const [x, z] = onLoop(b.s + 2.5), away = Math.hypot(x - b.x, z - b.z);
            if (away > 7) { b.lost = (b.lost || 0) + dt; }
            b.want = blocked ? 0 : b.pace;
            b.turn = clamp(near(Math.atan2(x - b.x, z - b.z) - b.yaw) * 0.9, -0.5, 0.5);
            if (away < 4.5) b.s += Math.max(0, b.v) * dt * 1.02;
            if (away > 7 && Math.hypot(player.at.x - b.x, player.at.z - b.z) > 70) { const [hx, hz] = onLoop(b.s); b.x = hx; b.z = hz; }
          } else if (b !== mine) {
            b.want = 0; b.turn = 0;
            if (b.home && Math.hypot(b.x - b.home.dock.x, b.z - b.home.dock.z) > 1.2 && Math.hypot(player.at.x - b.x, player.at.z - b.z) > 60 && Math.hypot(player.at.x - b.home.dock.x, player.at.z - b.home.dock.z) > 45) { b.x = b.home.dock.x; b.z = b.home.dock.z; b.yaw = b.home.yaw; b.v = 0; } // finds its own way back when nobody is looking
          }
          move(b, dt);
        }
        const lean = clamp(-b.spin * b.v * 0.05, -0.06, 0.06);
        b.y = 0.012 * Math.sin(clock * 0.9 + b.beat) + 0.008 * Math.sin(clock * 1.7 + b.beat * 2);
        e.set(0.007 * Math.sin(clock * 0.8 + b.beat) - 0.008 * b.v, b.yaw, lean + 0.011 * Math.sin(clock * 0.67 + b.beat * 3), 'YXZ');
        m.compose(place.set(b.x, b.y, b.z), q.setFromEuler(e), one);
        for (const mesh of sets) mesh.setMatrixAt(i, m);
        p.copy(lamp).applyMatrix4(m).toArray(at, i * 3);
        b.stroke = (b.stroke || b.beat) + dt * (0.75 + Math.abs(b.v) * 0.85 + Math.abs(b.spin) * 1.2);
        for (let k = 0; k < 4; k++) { // the fins reach forward through the air and draw back through the water, front pair first
          const side = k % 2 ? -1 : 1, fore = k < 2, l = fore ? 1.15 : -0.75, a = b.stroke - (fore ? 0 : 0.9), much = clamp(0.16 + Math.abs(b.v) * 0.2 + Math.abs(b.spin) * 0.35);
          e.set(0.25 * Math.sin(a) * much, side > 0 ? 0.62 * Math.cos(a) * much + 0.1 : Math.PI - 0.62 * Math.cos(a) * much - 0.1, 0.1 + 0.3 * Math.sin(a) * much - (1 - much) * 0.02, 'YXZ');
          m2.compose(p.set(side * (beamAt(l) + 0.02), 0.3, l), q.setFromEuler(e), one).premultiply(m);
          fins.setMatrixAt(i * 4 + k, m2);
        }
        wakes.value[i * 2].set(b.x, b.z, Math.sin(b.yaw), Math.cos(b.yaw)); wakes.value[i * 2 + 1].set(b.v, b.beat, 0, 0);
      }
      const far = player.at.x > 900 && boats.every(b => b.x < 900); // she is on the island and every boat is in the valley
      for (const mesh of [...sets, fins, halos]) mesh.visible = !far;
      for (const mesh of [...sets, fins]) mesh.instanceMatrix.needsUpdate = true;
      g.attributes.position.needsUpdate = true;
    },
  };
  for (const b of boats) b.was = { x: b.x, z: b.z, yaw: b.yaw };
  /** While she is at the drowned hall one boat always waits for her: the one she came with, or else one that comes by. */
  let held = null, alone = 0;
  function attend(dt, at) {
    const there = !mine && Math.hypot(at.x - RUIN.x, at.z - RUIN.z) < 24 && (sunken(at.x, at.z, at.y) || (at.y < 2 && Math.hypot(at.x - RUIN.x, at.z - RUIN.z) < RUIN.r));
    if (!there) { held = null; RUIN.open = null; return; }
    if (!held) {
      const far = b => Math.hypot(b.x - RUIN.x, b.z - RUIN.z), near = [...boats].sort((a, b) => far(a) - far(b))[0];
      if (far(near) < 17) held = near;
      else if ((alone += dt) > 1.5) { held = boats.filter(b => b.pace).sort((a, b) => far(b) - far(a))[0]; held.x = RUIN.x + 15; held.z = RUIN.z - 5; held.v = 0; } // never left there for good
      if (held) alone = 0;
    }
    if (held) { const d = Math.hypot(held.x - RUIN.x, held.z - RUIN.z); RUIN.open = d < RUIN.r + 1 ? Math.atan2(held.z - RUIN.z, held.x - RUIN.x) : null; }
  }
  /** It lies alongside the ruin, close enough to step across. */
  function hold(b, dt) {
    b.was = { x: b.x, z: b.z, yaw: b.yaw };
    const a = Math.atan2(b.z - RUIN.z, b.x - RUIN.x), r = RUIN.r + 0.68, k = 1 - Math.exp(-0.9 * dt), beside = Math.atan2(-Math.sin(a), Math.cos(a)), [x, z] = [RUIN.x + Math.cos(a) * r, RUIN.z + Math.sin(a) * r];
    const to = Math.abs(near(beside - b.yaw)) < Math.PI / 2 ? beside : beside + Math.PI, d = Math.hypot(x - b.x, z - b.z), go = Math.min(1, 1.6 * dt / Math.max(d * k, 1e-6)) * k;
    b.x += (x - b.x) * go; b.z += (z - b.z) * go; b.yaw += near(to - b.yaw) * k; b.v = b.spin = b.want = b.turn = 0;
  }
  function move(b, dt) {
    b.was = { x: b.x, z: b.z, yaw: b.yaw };
    b.v += ((b.want || 0) - b.v) * (1 - Math.exp(-((b.want || 0) > b.v ? 0.9 : 0.6) * dt));
    b.spin += ((b.turn || 0) - b.spin) * (1 - Math.exp(-2 * dt));
    b.yaw += b.spin * dt;
    b.x += Math.sin(b.yaw) * b.v * dt; b.z += Math.cos(b.yaw) * b.v * dt;
    if (b.home && b !== mine && Math.hypot(b.x - b.home.dock.x, b.z - b.home.dock.z) < 1.2) { // tied up, it comes back to its place
      const k = 1 - Math.exp(-0.8 * dt); b.x += (b.home.dock.x - b.x) * k; b.z += (b.home.dock.z - b.z) * k; b.yaw += near(b.home.yaw - b.yaw) * k; return;
    }
    const hit = keepAfloat(b);
    if (hit) b.v *= Math.exp(-Math.min(6, hit * 30) * dt);
  }
  /** The nearest spot to step out onto, rather the way she is heading. */
  function ashore(b, way, stand = STAND) {
    const barks = barkNear(b.x, b.z, 6);
    let best = null, least = 1e9;
    for (let k = 0; k < 36; k++) for (let r = 1.2; r < 4.6; r += 0.3) {
      const a = k / 36 * TAU, [cx, cz] = fromBoat(b, 0, stand), x = cx + Math.sin(a) * r, z = cz + Math.cos(a) * r, [o, l] = inBoat(b, x, z);
      if (Math.abs(l) < H + 0.3 && Math.abs(o) < beamAt(l) + 0.35) continue;
      const pier = pierAt(x, z, -0.25) ?? daisAt(x, z), land = heightAt(x, z), y = pier ?? land;
      if (pier === null && (land < -0.12 || land > 2 || pierAt(x, z, 0.3) !== null)) continue;
      if (pier === null && ([0, 1, 2, 3, 4, 5].some(w => heightAt(x + Math.cos(w * 1.05) * 0.5, z + Math.sin(w * 1.05) * 0.5) < -0.5) || inBark(barks, x, y + 0.5, z, 0.45))) continue;
      if (solidsNear(x, z, y + 0.6).some(s => Math.hypot(s.x - x, s.z - z) < s.r + 0.4)) continue;
      const cost = r + (pier !== null ? -0.8 : land < 0.1 ? 0.8 : 0) + (way === null ? 0 : (1 - Math.cos(a - way)) * 1.2);
      if (cost < least) { least = cost; best = vec(x, y, z); }
    }
    return best;
  }
  return ride;
}
