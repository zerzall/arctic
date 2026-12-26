// The flight of the Lacewing: from the landing round the valley, up through the clouds and once about the mosque; and the
// short way back. This file knows the way, moves the boat and whoever stands in her, holds the camera, and brings the sights.
import * as THREE from 'three';
import { DOCKS, LACE, PATIO, aboard, laceBeam } from './decks.js';
import { MOTHER } from './old.js';
import { FALLS, clamp, heightAt, mix, random, smooth } from './world.js';
import { hour, patch, time } from './shading.js';
import { createLacewing } from './lacewing.js';
import { fishShape } from './fish.js';
import { bow } from './weather.js';
import { wakes } from './water.js';
import { boats } from './moor.js';

const v3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), TAU = Math.PI * 2, UP = v3(0, 1, 0), wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const GATE = v3(-0.5, 0, LACE.gate), STAND = v3(0, 0, 2.2); // where she stands in the bow
const on = (d, along, up = 0, aside = 0) => [d.x + Math.sin(d.yaw) * along + d.dx * aside, d.y + up, d.z + Math.cos(d.yaw) * along + d.dz * aside];
const round = (a, r, y, c = PATIO) => [c.x + Math.cos(a) * r, y, c.z + Math.sin(a) * r];
const [LAND, HIGH] = DOCKS, { x: MX, z: MZ } = MOTHER, within = (a, r, y) => [MX + Math.cos(a) * r, y, MZ + Math.sin(a) * r];
const VIEW = { hall: [45, 42, 112], library: [-26, 44, 96], bridge: [-8, 4, 9], falls: [38, 24, -141], mother: [MX, 40, MZ], heart: [MX, 12, MZ], crown: [MX, 46, MZ], stones: [-98, 4, -48], wishes: [-92, 2, 38], lake: [-82, 0, 116], mosque: [PATIO.x, 409, PATIO.z - 4], second: [163, 18, 102], town: [45, 40, 118], landing: [45.8, 35, 145.6] };

/** The way: x, y, z, how fast, and what is to happen there. look: what to turn to; tuck: wings swept back; say: a name. */
const OUT = [
  [on(LAND, 0), 0.5], [on(LAND, 0.15, 1.2), 1.5], [on(LAND, 0.8, 4), 3.2], [on(LAND, 4, 8), 5.5, { look: 'hall', say: ['Highbough', 'The town in the trees'] }], [[53, 44.5, 124.6], 8], [[61, 45, 117.5], 9], [[63, 45, 109], 9], [[58.5, 45, 98.5], 10],
  [[48, 44, 86], 12, { look: null }], [[37, 40, 72], 14, { birds: 1 }], [[24.5, 32, 54.5], 17], [[10, 21.5, 38.5], 17], [[-4, 13.5, 28], 15, { look: 'bridge', say: ['Lantern Bridge', ''] }], [[-11, 9.4, 18], 14], [[-7.5, 7.6, 7], 14, { look: null }],
  [[1.5, 3.2, -8], 15, { water: 1, wide: 1 }], [[12.5, 1.95, -28], 16], [[21, 1.9, -45], 16], [[17, 1.9, -64], 16], [[11.5, 1.95, -82], 16, { wide: 0, look: 'falls', say: ['Silverveil Falls', ''] }], [[20, 2.6, -98], 14], [[30, 5, -112], 11, { water: 0, spray: 1 }],
  [[35.6, 14, -122.5], 9.5, { look: null }], [[37, 27, -129], 10], [[34.5, 41, -132], 11, { spray: 0 }], [[26, 49, -130], 12], [[13, 49, -121], 14, { look: 'mother', say: ['The Skymother', 'The greatest tree of all'] }], [[1, 42, -106], 16], [[-7, 30, -88], 16, { look: null }], [[-8, 21, -70], 14, { birds: 0 }], [[-13.5, 14, -54], 11],
  [[-22.5, 7.5, -44.5], 9, { tuck: 1 }], [[-30.5, 4.8, -48.5], 8, { look: null }], [within(1.19, 33, 4.2), 7.5], [within(1.19, 24, 4.0), 7], [within(1.19, 13.5, 4.2), 6, { sparks: 1, look: 'heart' }], [within(0.62, 7.2, 5.6), 5.2], [within(-0.5, 6.3, 8.2), 5, { look: 'crown' }], [within(-1.55, 6.2, 10), 5], [within(-2.5, 6.2, 9), 5.5], [within(-3.3, 6.8, 6.4), 6, { look: null }],
  [within(2.36, 13.5, 4.3), 7], [within(2.36, 24, 3.9), 8, { tuck: 0 }], [within(2.36, 34, 4.6), 11], [[-81, 9.5, -57], 13, { birds: 1, look: 'stones', say: ['The Listening Stones', ''] }], [[-93, 11.5, -46], 14], [[-104, 11, -29], 15, { look: null }], [[-109, 11, -8], 16], [[-107, 10, 14], 16, { look: 'wishes', say: ['The Field of Wishes', ''] }], [[-100, 10, 34], 15],
  [[-92, 10, 53], 16, { look: null }], [[-89, 11, 73], 16], [[-82, 14, 91], 15, { look: 'lake', say: ['The Drowned Hall', 'It sleeps under the lake'] }], [[-75.5, 21, 105], 11, { birds: 0 }], [[-65, 32, 110], 11, { look: null }],
  [[-58, 54, 100], 20], [[-60, 95, 88], 32], [[-60, 150, 76], 42], [[-57, 210, 64], 46], [[-54, 270, 52], 44], [[-50, 322, 42], 36, { cloud: 1 }], [[-39, 354, 33], 25, { cloud: 0, look: 'mosque' }], [[-22, 376, 26], 18, { wide: 1, say: ['Above the clouds', ''] }],
  [[-3, 390, 25], 15, { lanterns: 1, look: 'mosque' }], [round(Math.PI, 47, 398), 13, { wide: 0, say: ['The mosque', 'On the crown of the tallest tree'] }], [round(Math.PI + 0.75, 46, 403), 12.5, { birds: 1 }], [round(Math.PI * 1.5, 46, 404), 12], [round(TAU - 0.75, 46, 403), 11.5, { goal: 1 }], [round(TAU - 0.1, 44, 400.5), 10],
  [on(HIGH, -20, 5.2), 8, { look: null }], [on(HIGH, -10, 2.6), 5.5], [on(HIGH, -4, 1.0), 3], [on(HIGH, -1, 0.22), 1.3], [on(HIGH, 0), 0.4, { birds: 0 }],
];
const BACK = [
  [on(HIGH, 0), 0.5], [on(HIGH, 0.15, 1.5), 1.8], [on(HIGH, 1, 6), 4, { lanterns: 1 }], [on(HIGH, 3, 13, 6), 7], [on(HIGH, 0, 17, 18), 10], [[116, 403, 58], 13], [[133, 391, 66], 17], [[146, 367, 78], 24, { say: ['Down through the clouds', ''] }], [[148, 338, 92], 32, { cloud: 1 }], [[143, 300, 103], 38], [[132, 240, 107], 42, { cloud: 0 }], [[125, 180, 107], 42], [[116, 130, 106], 36, { look: 'second' }],
  [[109, 97, 105], 27], [[96, 77, 110], 20, { look: 'town', say: ['Highbough', ''] }], [[80, 67, 113], 16, { goal: 1 }], [[64, 61.5, 114], 14, { look: 'landing' }], [[51, 58.5, 118], 12], [[42, 55, 125], 8.5], [on(LAND, -1.6, 17), 5, { look: null }], [on(LAND, -0.5, 10), 3.6], [on(LAND, -0.1, 4), 2.4], [on(LAND, 0, 1), 1.1], [on(LAND, 0), 0.4],
];

/** A way as evenly spaced spots with a speed for each, and what happens where. */
function lay(points, from, to) {
  const curve = new THREE.CatmullRomCurve3(points.map(([p]) => v3(...p)), false, 'centripetal'), fine = curve.getPoints(points.length * 40), GAP = 0.5;
  const at = [], pace = [], marks = [], per = 40;
  let left = 0, run = 0;
  const knots = [0];
  for (let i = 1; i < fine.length; i++) { run += fine[i].distanceTo(fine[i - 1]); knots.push(run); }
  const total = run, segments = points.length - 1, share = i => i / (fine.length - 1) * segments;
  for (let s = 0, i = 1; s <= total; s += GAP) { while (i < fine.length - 1 && knots[i] < s) i++; const k = (s - knots[i - 1]) / (knots[i] - knots[i - 1] || 1), u = share(i - 1 + k), n = Math.min(segments - 1, Math.floor(u)); at.push(fine[i - 1].clone().lerp(fine[i], k)); pace.push(mix(points[n][1], points[n + 1][1], u - n)); }
  points.forEach(([, , what], n) => { if (what) marks.push([knots[Math.min(knots.length - 1, Math.round(n / segments * (fine.length - 1)))], what]); });
  const way = { from, to, long: total, marks, at(s, out) { const q = clamp(s, 0, total - 1e-3) / GAP, i = Math.min(at.length - 2, Math.floor(q)); return out.copy(at[i]).lerp(at[i + 1], Math.min(1, q - i)); }, pace(s) { const q = clamp(s / GAP, 0, pace.length - 1.001), i = Math.floor(q); return mix(pace[i], pace[i + 1], q - i); }, spots: at };
  way.goal = marks.find(([, w]) => w.goal)[0];
  let t = 0; for (let s = 0; s < total; s += GAP) t += GAP / way.pace(s); way.lasts = t;
  return way;
}

export function createShuttle({ scene, tex, quality, player, look, lamps, legs }) {
  const boat = createLacewing(scene, tex, quality), { ship } = boat, ways = [lay(OUT, 0, 1), lay(BACK, 1, 0)], sights = addSights(scene, quality);
  const cloud = document.getElementById('cloud'), lamp = Object.assign(v3(), { moves: true }); lamps.push(lamp); // a light that goes with her
  let way = null, s = 0, v = 0, t = 0, begun = 0, wait = 0, spent = false, told = 0, hop = 0, tuck = 0, spread = 0, target = null, skip = 0, white = 0, cloudy = 0, note = 0, tone = 0, coming = null, beat = 1, leave = 0, wet = false;
  const at = v3(), ahead = v3(), before = v3(), vel = v3(), was = v3(), q = new THREE.Quaternion(), e = new THREE.Euler(0, 0, 0, 'YXZ'), tmp = v3(), tmp2 = v3(), m = new THREE.Matrix4();
  const pose = { yaw: 0, pitch: 0, bank: 0 }, view = { yaw: 0, pitch: 0.1, rest: 9, aim: 0, aimUp: 0.1, turn: 0, tilt: 0, blend: 1, far: 2.75 }, start = { p: v3(), aim: v3(), fov: 60 }, last = { p: v3(), q: new THREE.Quaternion(), fov: 60, k: 0 };
  const act = { L: [31, 13, 44, 1], R: [31, 13, 44, 1], hang: 0, sit: 0, bow: 3 };
  const lie = k => { const d = DOCKS[k]; LACE.at = k; Object.assign(LACE, { x: d.x, y: d.y, z: d.z, yaw: d.yaw }); ship.position.set(d.x, d.y, d.z); Object.assign(pose, { yaw: d.yaw, pitch: 0, bank: 0 }); ship.rotation.set(0, d.yaw, 0); };
  lie(0);
  /** Set what a spot on the way brings with it. */
  const begin = (what, hooks) => {
    if ('look' in what) target = what.look && VIEW[what.look];
    if ('tuck' in what) api.tucked = what.tuck;
    if ('birds' in what) sights.birds(what.birds);
    if ('water' in what) api.low = what.water;
    if ('wide' in what) view.wide = what.wide;
    if ('spray' in what) { api.wetly = what.spray; if (what.spray) hooks.whoosh?.(0.7); }
    if (what.sparks) { sights.sparks(); hooks.chime?.(); }
    if ('cloud' in what) { cloudy = what.cloud; if (what.cloud) hooks.whoosh?.(0.5); }
    if (what.lanterns) sights.lanterns(1);
    if (what.say) hooks.say?.(what.say[0], false, what.say[1] || undefined);
  };
  const standing = () => { const d = DOCKS[LACE.at]; if (!d || Math.abs(player.at.y - d.y) > 0.4 || !player.grounded) return false; const [o, l] = aboard(d, player.at.x, player.at.z); return Math.abs(l) < 2.6 && Math.abs(o) < laceBeam(l) + 0.02 || o < 0 && o > -1.6 && Math.abs(l - LACE.gate) < LACE.pier; };
  function off(k) { // away
    way = ways[k]; s = 0; v = way.pace(0); t = 0; told = 0; skip = 0; cloudy = 0; target = null; coming = null; LACE.at = -1; wait = 0;
    const d = DOCKS[k], [o, l] = aboard(d, player.at.x, player.at.z); api.place.set(o, 0, l); api.tucked = 0; api.low = 0; api.wetly = 0;
    Object.assign(view, { heading: d.yaw, yaw: wrap(look.yaw - d.yaw), pitch: look.pitch, turn: 0, tilt: 0, aim: 0, rest: 9, blend: 0, hold: 0, wide: 0, out: 0, face: wrap(player.yaw - d.yaw) });
    was.copy(ship.position); vel.set(0, 0, 0); player.v.set(0, 0, 0); player.spin = 0; player.face = undefined;
  }
  const api = {
    get on() { return !!way; }, ship, boat, ways, act, place: v3(), stride: 0, tucked: 0, low: 0, wetly: 0, view, get s() { return s; }, set s(x) { s = x; if (!way) return; told = 0; cloudy = api.low = api.wetly = 0; while (told < way.marks.length && way.marks[told][0] <= x) begin(way.marks[told++][1], {}); }, get speed() { return v; }, get target() { return target; }, sights,
    /** What the button may say: straight on while she flies, or off again when she has stayed aboard. */
    offer() { return way ? (s < way.goal - 12 && !skip && t > 2.5 ? (way.to ? 'Straight to the mosque' : 'Straight to the landing') : null) : spent && standing() ? (LACE.at ? 'Fly back to the landing' : 'Fly to the mosque') : null; },
    board() { if (way) { if (!skip) skip = 0.001; } else if (LACE.at >= 0) off(LACE.at); },
    ahead() { const d = DOCKS[way.to], r = d.R - 1.2; return { x: d.X + d.dx * r - d.dz * LACE.gate, y: d.y, z: d.Z + d.dz * r + d.dx * LACE.gate }; },
    settle() { way = null; coming = null; sights.birds(0); cloud.style.visibility = 'hidden'; lie(Math.abs(player.at.y - HIGH.y) < 60 ? 1 : 0); spent = standing(); },
    /** One moment. True while she is carried. */
    step(dt, input, hooks) {
      if (way && hooks.wait?.()) { player.v.set(0, 0, 0); return true; } // she reads; the boat hangs still so that nothing is missed
      if (!way) {
        const here = standing(), k = LACE.at, d = DOCKS[k];
        if (coming) glideIn(dt);
        else for (let j = 0; j < 2; j++) if (j !== k && Math.hypot(player.at.x - DOCKS[j].x, player.at.z - DOCKS[j].z) < 34 && Math.abs(player.at.y - DOCKS[j].y) < 12) coming = { to: j, t: 0 }; // she comes to where she is wanted
        if (!here) { spent = false; wait = 0; } else if (!spent && !hooks.wait?.() && Math.hypot(player.v.x, player.v.z) < 5 && (wait += dt) > 0.75) { off(k); hooks.open?.(); hooks.say?.('The Lacewing', false, k ? 'Down to the landing. Look around as you fly.' : 'Once round the valley, and up to the mosque. Look around as you fly.'); }
        rest(dt);
        if (!way) return false;
      }
      t += dt;
      if (input.jump && t > 1.5 && s < way.goal - 12 && !skip) skip = 0.001;
      if (skip) { // straight on, through a white cloud
        skip += dt;
        if (skip > 0.6 && s < way.goal) { api.s = way.goal; target = VIEW[way.to ? 'mosque' : 'landing']; api.tucked = api.low = api.wetly = 0; cloudy = 0; sights.birds(way.to); if (way.to) sights.lanterns(1); snap(); }
        if (skip > 1.7) skip = 0;
      }
      const want = way.pace(s); v += (want - v) * (1 - Math.exp(-3.5 * dt));
      s = Math.min(way.long, s + v * dt);
      while (told < way.marks.length && way.marks[told][0] <= s) begin(way.marks[told++][1], hooks);
      move(dt);
      const rising = ahead.y;
      tuck += (api.tucked - tuck) * (1 - Math.exp(-2.6 * dt)); spread += (1 - spread) * (1 - Math.exp(-2.4 * dt));
      const calm = smooth(way.long - 7, way.long, s), work = clamp(0.5 + rising * 0.75 + (t < 4 ? 0.5 : 0), 0.1, 1.15) * (1 - 0.35 * calm);
      beat += ((1.5 + 1.7 * work) - beat) * (1 - Math.exp(-2 * dt));
      boat.pose(dt, { spread: spread * (1 - 0.3 * calm), tuck, stroke: work * (1 - 0.7 * tuck), pace: beat });
      hooks.wind?.(clamp(v / 26, 0.1, 1));
      if ((tone -= dt) < 0) { tone = 0.62; if (t < 9 || Math.abs(rising) > 0.45 || (way.to && s > way.goal)) hooks.note?.(note++ % 12, rising >= -0.05 ? 1 : -1); }
      { const low = api.low && at.y < 4.5; if (low) { wakes.value[12].set(at.x, at.z, Math.sin(pose.yaw), Math.cos(pose.yaw)); wakes.value[13].set(v * 0.42, 0, 1.9, 0); wet = true; if (t % 0.3 < dt) hooks.skim?.(); } else if (wet) { wakes.value[12].set(1e4, 1e4, 0, 1); wet = false; } }
      sights.along(dt, { way, s, v, at, ahead, low: api.low && at.y < 5, spray: api.wetly });
      if (s >= way.long - 0.02) { // there
        const k = way.to; way = null; spent = true; v = 0; lie(k); note = 0; sights.birds(0); hooks.land?.();
        player.at.copy(STAND).applyAxisAngle(UP, pose.yaw).add(ship.position); player.yaw = pose.yaw + view.face; player.v.set(0, 0, 0); leave = 1;
        const d = DOCKS[k]; player.face = Math.atan2(-d.dx, -d.dz); look.yaw = view.heading + view.yaw; look.pitch = 0.06; look.reach = 2.4;
        cloud.style.visibility = 'hidden';
        return true;
      }
      white = Math.max(skip ? smooth(0, 0.5, skip) * smooth(1.7, 0.9, skip) : 0, cloudy ? 0.97 * (way.to ? smooth(292, 322, at.y) * smooth(362, 338, at.y) : smooth(362, 340, at.y) * smooth(292, 318, at.y)) : 0, way.to && at.y > 320 && at.y < 372 ? 0.97 * smooth(368, 344, at.y) : 0);
      cloud.style.opacity = white.toFixed(3); cloud.style.visibility = white > 0.002 ? 'visible' : 'hidden';
      // she goes to the bow and takes hold of the bar
      tmp.subVectors(api.place.x < -0.75 ? GATE : STAND, api.place); const left = api.place.x < -0.75 ? 2 : tmp.length(), go = Math.min(left, dt * Math.min(1.35, 0.12 + left * 2.4)); if (left > 1e-4) api.place.addScaledVector(tmp, go / tmp.length()); api.stride = go / Math.max(dt, 1e-3); if (api.stride < 0.2) api.stride = 0;
      const held = smooth(0.35, 0.06, left) * smooth(way.long - 0.4, way.long - 5, s);
      act.L[3] = act.R[3] = held; act.bow = 3 * held;
      let to = 0; if (target) to = clamp(wrap(Math.atan2(target[0] - at.x, target[2] - at.z) - pose.yaw), -0.5, 0.5) * 0.4;
      if (left > 0.4) to = view.face + wrap(Math.atan2(tmp.x, tmp.z) - view.face);
      const px = player.at.x, py = player.at.y, pz = player.at.z, pw = player.yaw;
      view.face += (to - view.face) * (1 - Math.exp(-2.2 * dt));
      player.at.copy(api.place).applyQuaternion(ship.quaternion).add(ship.position); player.yaw = pose.yaw + view.face; player.grounded = true; player.rise = 0; player.turn = 0;
      tmp.set(Math.sin(player.yaw), 0, Math.cos(player.yaw)).multiplyScalar(go); legs().carry(player.at.x - px - tmp.x, player.at.z - pz - tmp.z, wrap(player.yaw - pw), px, pz, player.at.y - py); // the boards go with her feet
      player.v.copy(vel).setY(0).clampLength(0, 3.2);
      return true;
    },
    /** She leans with the boat. */
    hold(group) { group.quaternion.copy(ship.quaternion).multiply(q.setFromAxisAngle(UP, view.face)); },
    /** The camera stands behind her on the boards and may look anywhere; left alone it turns to what there is to see. */
    film(camera, tall, input, dt) {
      view.turn += -input.lookX; view.tilt = clamp(view.tilt + input.lookY, -0.9, 0.9); view.rest = input.lookX || input.lookY ? 0 : view.rest + dt;
      const own = smooth(3.2, 1.6, view.rest); if (view.rest > 1.6) { const k = Math.exp(-1.6 * dt * (1 - own)); view.turn = wrap(view.turn) * k; view.tilt *= k; }
      view.heading += wrap(pose.yaw - view.heading) * (1 - Math.exp(-(tuck > 0.3 ? 4.5 : 2.8) * dt)); // it swings after the boat, softly
      let aim = 0, up = 0.07;
      if (target) { tmp.set(target[0] - at.x, target[1] - at.y - 2, target[2] - at.z); const far = Math.hypot(tmp.x, tmp.z); aim = clamp(wrap(Math.atan2(tmp.x, tmp.z) - view.heading), -1.75, 1.75) * smooth(4, 14, far + (api.tucked ? 12 : 0)) * (tall ? 0.86 : 0.72); up = clamp(-Math.atan2(tmp.y, far) * 0.6 + 0.07, -0.42 + 0.2 * smooth(0.1, 0.5, tuck), 0.28); }
      view.out += ((tuck > 0.2 ? 0 : view.wide) - view.out) * (1 - Math.exp(-1.1 * dt)); const out = smooth(0, 1, view.out);
      const ease = 1 - Math.exp(-1.35 * dt); view.aim += (aim - view.aim) * ease; view.aimUp += (up - view.aimUp) * ease;
      const goal = view.aim + view.turn; view.yaw += wrap(goal - view.yaw) * (1 - Math.exp(-7 * dt)); view.pitch += (clamp(view.aimUp + view.tilt, -0.6, 1.1) - view.pitch) * (1 - Math.exp(-7 * dt));
      const yaw = view.heading + view.yaw, along = Math.cos(yaw - pose.yaw), pitch = view.pitch - pose.pitch * -0.72 * along, cp = Math.cos(pitch), far = mix(tall ? 3.1 : 2.7, tall ? 14 : 11, out);
      tmp.copy(player.at).addScaledVector(tmp2.copy(UP).applyQuaternion(ship.quaternion), 1.5 * player.tall); // her head, more or less
      const eye = tmp2.set(-Math.sin(yaw) * cp, Math.sin(pitch), -Math.cos(yaw) * cp).multiplyScalar(far).add(tmp); eye.y += mix(tall ? 0.55 : 0.42, 1.8, out) + 1.7 * Math.sin(out * Math.PI); // over the stern, not through it
      const side = (tall ? 0.24 : 0.62) * (1 - out); eye.x += -Math.cos(yaw) * side; eye.z += Math.sin(yaw) * side;
      if (out < 0.5) { const near = smooth(0.1, 0.5, tuck); m.copy(ship.matrixWorld).invert(); eye.applyMatrix4(m); eye.x = mix(eye.x, clamp(eye.x, -1.15, 1.15), near); eye.y = Math.max(mix(eye.y, Math.min(eye.y, 2.35), near), mix(1.4, 0, out * 2)); eye.applyMatrix4(ship.matrixWorld); } // never under the rail, and in the narrows between the two
      const jolt = 0.012 * smooth(14, 34, v); eye.y += jolt * Math.sin(t * 31); eye.x += jolt * Math.sin(t * 27 + 1);
      camera.position.copy(eye);
      camera.up.set(0, 1, 0).applyAxisAngle(before.set(Math.sin(yaw), 0, Math.cos(yaw)), pose.bank * 0.5 * along);
      tmp.addScaledVector(before.set(Math.sin(yaw) * cp, -Math.sin(pitch), Math.cos(yaw) * cp), 6); tmp.y += tall ? 0.75 : 0.45; tmp.x += -Math.cos(yaw) * side; tmp.z += Math.sin(yaw) * side;
      camera.fov = (tall ? 70 : 56) + clamp(v - 12, 0, 26) * 0.36; camera.updateProjectionMatrix(); camera.lookAt(tmp); camera.up.set(0, 1, 0);
      if (view.blend < 1) { // first it stays behind and watches her wings open, then it comes aboard
        if (view.hold === 0) { start.p.copy(last.p); start.aim.set(0, 0, -5).applyQuaternion(last.q).add(last.p); start.fov = last.fov; }
        view.hold += dt; if (input.lookX || input.lookY) view.hold = Math.max(view.hold, 2.6);
        { const d = DOCKS[way.from], w = smooth(0, 1.6, view.hold); const f = Math.sin(d.yaw), g = Math.cos(d.yaw), side = way.from ? 4.3 : tall ? 8.4 : 7.2, back = way.from ? 6.5 : tall ? 6 : 5; before.set(d.x - d.dx * side - f * back, d.y + 2.5, d.z - d.dz * side - g * back); start.p.lerp(before, (1 - Math.exp(-2.6 * dt)) * w); before.copy(ship.position).y += 1.4; start.aim.lerp(before, 1 - Math.exp(-3 * dt)); start.fov += ((tall ? 74 : 54) - start.fov) * (1 - Math.exp(-2 * dt)); }
        if (view.hold > 2.6) view.blend = Math.min(1, view.blend + dt / 2); const k = smooth(0, 1, view.blend); camera.position.lerpVectors(start.p, eye, k); tmp.lerpVectors(start.aim, tmp, k); if (k < 0.999) camera.lookAt(tmp); camera.fov = mix(start.fov, camera.fov, k); camera.updateProjectionMatrix();
      }
      last.p.copy(camera.position); last.q.copy(camera.quaternion); last.fov = camera.fov;
    },
    /** After a flight the walking camera takes over softly. */
    after(camera, dt) {
      if (leave > 0) { leave = Math.max(0, leave - dt / 1.1); const k = smooth(0, 1, leave); camera.position.lerp(last.p, k); camera.quaternion.slerp(last.q, k); camera.fov = mix(camera.fov, last.fov, k); camera.updateProjectionMatrix(); }
      else { last.p.copy(camera.position); last.q.copy(camera.quaternion); last.fov = camera.fov; }
    },
    update(dt, eye) { lamp.set(0, 2.05, 3.05).applyQuaternion(ship.quaternion).add(ship.position); sights.update(dt, eye, !!way); },
  };
  /** Where the boat is and how she lies in the air. */
  function move(dt) {
    way.at(s, at); way.at(s + 1.2 + v * 0.12, ahead); way.at(s - 0.6, before);
    let over = 0; if (at.y < 7) for (const o of [-6, 0, 6, 12, 18]) { way.at(s + o, tmp); for (const b of boats) over = Math.max(over, smooth(9, 5.5, Math.hypot(b.x - tmp.x, b.z - tmp.z))); }
    { const old = hop; hop += (over * Math.max(0, 6 - at.y) - hop) * (1 - Math.exp(-2.2 * dt)); at.y += hop; ahead.y += clamp((hop - old) / Math.max(dt, 1e-3), -5, 5) * 0.14; } // over whoever is rowing there
    ahead.sub(before); const length = ahead.length() || 1; ahead.divideScalar(length);
    const flat = Math.hypot(ahead.x, ahead.z), a = DOCKS[way.from], b = DOCKS[way.to], first = smooth(3, 14, s), end = smooth(way.long - 5, way.long - 20, s);
    let yaw = flat > 0.04 ? Math.atan2(ahead.x, ahead.z) : pose.yaw; if (first < 1) yaw = a.yaw + wrap(yaw - a.yaw) * first; if (end < 1) yaw = b.yaw + wrap(yaw - b.yaw) * end;
    const k = 1 - Math.exp(-(tuck > 0.5 ? 7 : 4.5) * dt), old = pose.yaw; pose.yaw += wrap(yaw - pose.yaw) * k;
    const turning = wrap(pose.yaw - old) / Math.max(dt, 1e-3), bank = clamp(-turning * v * 0.062, -0.62, 0.62) * first * end;
    pose.bank += (bank - pose.bank) * (1 - Math.exp(-2.6 * dt)); const pitch = clamp(-Math.asin(clamp(ahead.y, -1, 1)) * 0.62, -0.62, 0.5) * first * end; pose.pitch += (pitch - pose.pitch) * (1 - Math.exp(-3 * dt));
    const air = first * end; ship.position.copy(at); ship.position.y += air * 0.07 * Math.sin(t * 1.9);
    ship.quaternion.setFromEuler(e.set(pose.pitch + air * 0.012 * Math.sin(t * 1.4), pose.yaw, pose.bank + air * 0.016 * Math.sin(t * 1.1 + 1), 'YXZ')); ship.updateMatrixWorld(true);
    vel.copy(ship.position).sub(was).divideScalar(Math.max(dt, 1e-3)); was.copy(ship.position); Object.assign(LACE, { x: at.x, y: at.y, z: at.z, yaw: pose.yaw });
  }
  /** Set her down at once somewhere further on. */
  function snap() { way.at(s, at); way.at(s + 2, ahead); ahead.sub(at).normalize(); pose.yaw = Math.atan2(ahead.x, ahead.z); view.heading = pose.yaw; pose.bank = pose.pitch = 0; was.copy(at); v = way.pace(s); view.turn = view.tilt = 0; view.blend = 1; tuck = 0; }
  function rest(dt) { // she lies at the dock, breathing
    if (coming || way) return;
    spread += (0 - spread) * (1 - Math.exp(-1.1 * dt)); tuck *= Math.exp(-2 * dt); beat = 0.4;
    ship.position.y = DOCKS[LACE.at].y + 0; ship.rotation.z = 0.006 * Math.sin(time.value * 0.9);
    boat.pose(dt, { spread, tuck, stroke: 0.05 + 0.4 * spread, pace: 0.35 + 1.4 * spread });
  }
  function glideIn(dt) { // from above, with her wings wide
    const c = coming, d = DOCKS[c.to]; LACE.at = -1; c.t += dt / 6.5; const k = Math.min(1, c.t), rest_ = 1 - (1 - k) ** 2.2, a = 1 - rest_;
    pose.yaw = d.yaw + 1.6 * a; ship.position.set(d.x + d.dx * 26 * a - Math.sin(pose.yaw) * 14 * a, d.y + 30 * a ** 1.2, d.z + d.dz * 26 * a - Math.cos(pose.yaw) * 14 * a); ship.quaternion.setFromEuler(e.set(0.12 * Math.sin(k * Math.PI), pose.yaw, -0.18 * Math.sin(k * Math.PI), 'YXZ'));
    spread = Math.min(1, spread + dt * 3); boat.pose(dt, { spread, tuck: 0, stroke: 0.35 + 0.5 * k * (1 - k) * 4, pace: 2.2 });
    if (k >= 1) { lie(c.to); coming = null; }
  }
  return api;
}

// -- what there is to see on the way ------------------------------------------------------------------------

function addSights(scene, quality) {
  const fine = quality.town === 1, rnd = random(733), birds = escort(scene, fine ? 13 : 9), fish = leapers(scene), drops = spray(scene, fine ? 420 : 220), sparks = swirl(scene, fine ? 420 : 240), lights = skyLanterns(scene, fine ? 230 : 110);
  let next = 0, feast = 0, feasting = 0, stay = 0;
  const p = v3(), q = v3(), side = v3();
  return {
    birds(k) { birds.wanted = k; }, sparks() { sparks.burst(); }, lanterns(k) { feasting = k; stay = 100; }, all: { birds, fish, drops, sparks, lights },
    along(dt, { way, s, v, at, ahead, low, spray: near }) {
      birds.follow(dt, way, s, v);
      side.set(ahead.z, 0, -ahead.x).normalize();
      if (low) {
        if ((next -= dt) < 0) { // a fish leaps before the bow
          next = 0.3 + rnd() * 0.35; const o = (rnd() < 0.5 ? -1 : 1) * (2.4 + rnd() * 2.6), far = 13 + rnd() * 9; way.at(s + far, p); way.at(s + far + 2, q); q.sub(p).setY(0).normalize(); p.x += q.z * o; p.z -= q.x * o; p.y = 0.02;
          if (heightAt(p.x, p.z) < -0.25 && heightAt(p.x + q.x * 3, p.z + q.z * 3) < -0.25) { const a = rnd() - 0.5; fish.leap(p, q.x * 4.4 + side.x * a, 4.6 + rnd() * 1.5, q.z * 4.4 + side.z * a, 0.75 + rnd() * 0.5); drops.splash(p, 12, 1); }
        }
        if (at.y < 2.7) for (const o of [-1, 1]) for (let k = 0; k < (fine ? 2 : 1); k++) { p.copy(at).addScaledVector(side, o * 1.1).addScaledVector(ahead, 2.6 + rnd() * 0.8); p.y = 0.05; drops.add(p, q.copy(side).multiplyScalar(o * (1.6 + rnd() * 1.8)).addScaledVector(ahead, v * 0.45).setY(1.6 + rnd() * 1.8), 0.8, 0.75); }
      }
      if (near) for (let k = 0; k < (fine ? 5 : 3); k++) { p.copy(at).addScaledVector(ahead, 3 + rnd() * 6).addScaledVector(side, (rnd() - 0.5) * 12); p.y += 1 + rnd() * 5; drops.add(p, q.set((rnd() - 0.5) * 2, 0.5 - rnd() * 3, 2 + rnd() * 3), 1.3, 1.1); }
      bow.value += ((near || Math.hypot(at.x - FALLS[0].x, at.z - FALLS[0].z) < 62 ? 1 : 0) - bow.value) * (1 - Math.exp(-1.2 * dt));
    },
    update(dt, eye, flying) {
      if (!flying) { bow.value *= Math.exp(-0.8 * dt); birds.wanted = 0; stay -= dt; if (stay < 0) feasting = 0; }
      feast += (feasting - feast) * (1 - Math.exp(-(feasting ? 0.9 : 0.25) * dt));
      birds.update(dt); fish.update(dt, drops); drops.update(); sparks.update(); lights.update(eye.y > 320 ? feast : 0);
    },
  };
}

const glint = 'float hash(float n){ return fract(sin(n) * 43758.5453); }';

/** Long-tailed birds of light that keep the boat company. */
function escort(scene, n) {
  const at = [], part = [], index = [], point = (x, y, z, kind, t) => { at.push(x, y, z); part.push(kind, t); return at.length / 3 - 1; };
  { const row = [[0.3, 0.004], [0.24, 0.035], [0.1, 0.06], [-0.08, 0.055], [-0.26, 0.015]], first = 0; row.forEach(([z, r]) => { for (let k = 0; k < 5; k++) { const a = k / 5 * TAU; point(Math.cos(a) * r, Math.sin(a) * r, z, 0, 0.5 + 0.5 * Math.sin(a)); } }); for (let j = 0; j < 4; j++) for (let k = 0; k < 5; k++) { const a = first + j * 5 + k, b = first + j * 5 + (k + 1) % 5; index.push(a, b, a + 5, b, b + 5, a + 5); } }
  for (const s of [1, -1]) {
    const f = at.length / 3, m = 7; for (let j = 0; j <= m; j++) { const t = j / m, front = 0.13 + 0.12 * t - 0.42 * t * t, wide = 0.25 * (1 - t) ** 0.6 + 0.02; point(s * (0.03 + 0.72 * t), 0.01, front, 1, t); point(s * (0.03 + 0.72 * t), 0.01, front - wide, 1, t); } for (let j = 0; j < m; j++) { const a = f + j * 2; index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    const g = at.length / 3; for (let j = 0; j <= 9; j++) { const t = j / 9, w = 0.028 * (1 - t) + 0.006 + 0.035 * smooth(0.8, 0.95, t) * smooth(1.05, 0.95, t); point(s * (0.015 + 0.14 * t * t) - w, 0, -0.2 - 1.15 * t, 2, t); point(s * (0.015 + 0.14 * t * t) + w, 0, -0.2 - 1.15 * t, 2, t); } for (let j = 0; j < 9; j++) { const a = g + j * 2; index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); g.setAttribute('part', new THREE.Float32BufferAttribute(part, 2)); g.setIndex(index);
  const mesh = new THREE.InstancedMesh(g, new THREE.ShaderMaterial({ uniforms: { uTime: time, uHour: hour }, side: THREE.DoubleSide,
    vertexShader: `attribute vec2 part; uniform float uTime; varying vec2 vPart; varying float vWho; void main(){ vPart = part; vWho = float(gl_InstanceID); vec3 p = position; float w = float(gl_InstanceID) * 1.7, flap = sin(uTime * (9.5 + mod(w, 1.3)) + w - part.y * 1.3) * (.55 + .45 * sin(uTime * .8 + w)) + .15;
      if (part.x > .5 && part.x < 1.5) p.y += flap * part.y * .52; if (part.x > 1.5) { p.y += .09 * part.y * sin(uTime * 4. + w - part.y * 4.); p.x += .07 * part.y * sin(uTime * 2.7 + w * 2. - part.y * 3.); }
      gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.); }`,
    fragmentShader: `uniform vec3 uHour; uniform float uTime; varying vec2 vPart; varying float vWho; void main(){ vec3 cold = mix(vec3(.08, .62, .66), vec3(.25, .45, 1.), fract(vWho * .37)), gold = vec3(1., .62, .2); float t = vPart.y; vec3 c = vPart.x < .5 ? mix(cold * .35, vec3(.8, .75, .62), .25 + .4 * t) : vPart.x < 1.5 ? mix(cold, gold, smoothstep(.6, .05, t)) * mix(.55, 1.15, t) * (.7 + .3 * smoothstep(.1, .25, abs(fract(t * 7.) - .5))) : mix(gold, cold, t) * (1. + 2.2 * smoothstep(.8, .95, t));
      gl_FragColor = vec4(c * mix(.8, .72, uHour.x), 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` }), n);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); mesh.frustumCulled = false; mesh.visible = false; mesh.userData.unmirrored = mesh.userData.stay = true; scene.add(mesh);
  const rnd = random(91), flock = Array.from({ length: n }, (_, i) => ({ p: v3(), v: v3(), lead: mix(3, 17, (i * 0.618) % 1), o: (i % 2 ? 1 : -1) * mix(2.6, 6.5, rnd()), up: mix(0.4, 3.6, rnd()), w: rnd() * TAU, size: 1.35 + rnd() * 0.6, k: 0 }));
  const q = v3(), f = v3(), m = new THREE.Matrix4(), e = v3(), r = v3(), s3 = v3(); let much = 0, moved = false;
  const me = { wanted: 0, mesh,
    follow(dt, way, s, v) {
      if (!me.wanted && much < 0.01) return;
      moved = true;
      for (const b of flock) {
        const time_ = time.value; way.at(s + b.lead + 1.5 * Math.sin(time_ * 0.5 + b.w), q); way.at(s + b.lead + 2.5, f); f.sub(q).normalize(); r.set(f.z, 0, -f.x).normalize();
        const loose = 1 + 5 * (1 - much), o = (b.o + 1.3 * Math.sin(time_ * 0.7 + b.w * 2)) * loose; q.addScaledVector(r, o); q.y += (b.up + 0.8 * Math.sin(time_ * 0.9 + b.w)) * (1 + 6 * (1 - much)) + 0.6; q.y = Math.max(q.y, 0.9);
        if (b.p.distanceTo(q) > 60) { b.p.copy(q); b.v.copy(f).multiplyScalar(v); }
        e.subVectors(q, b.p).multiplyScalar(2.6).addScaledVector(f, v); b.v.lerp(e, 1 - Math.exp(-3.2 * dt)); b.p.addScaledVector(b.v, dt);
      }
    },
    update(dt) {
      much += (me.wanted - much) * (1 - Math.exp(-(me.wanted ? 0.8 : 1.6) * dt)); mesh.visible = much > 0.02; if (!mesh.visible) return;
      if (!moved) for (const b of flock) b.p.addScaledVector(b.v, dt); moved = false;
      flock.forEach((b, i) => { q.copy(b.p).add(b.v); m.lookAt(q, b.p, UP); m.setPosition(b.p); m.scale(s3.setScalar(b.size * smooth(0.02, 0.4, much))); mesh.setMatrixAt(i, m); }); mesh.instanceMatrix.needsUpdate = true;
    } };
  return me;
}

/** Fish that leap before the bow. */
function leapers(scene) {
  const N = 9, skin = new THREE.MeshStandardMaterial({ emissive: 0x1c8f8a, emissiveIntensity: 0.2, roughness: 0.24, metalness: 0.1, side: THREE.DoubleSide }), mesh = new THREE.InstancedMesh(fishShape(false), skin, N), fish = Array.from({ length: N }, () => ({ t: 9, p: v3(), v: v3(), size: 1 }));
  patch(skin, 'leaper', s => { // dark blue back, golden stripe, pale belly, and scales between
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vFish;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvFish = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vFish;').replace('#include <color_fragment>', `#include <color_fragment>
      { vec2 k_ = vFish.xy * vec2(34., 40.); k_.x += .5 * mod(floor(k_.y), 2.); float scale_ = smoothstep(.62, .3, length(fract(k_) - .5)) * smoothstep(.36, .3, vFish.x) * smoothstep(-.34, -.28, vFish.x), y_ = vFish.y + .02 * sin(vFish.x * 14.);
        vec3 c_ = mix(vec3(.78, .8, .72), vec3(.05, .42, .5), smoothstep(-.06, .05, y_)); c_ = mix(c_, vec3(.02, .1, .2), smoothstep(.06, .15, y_)); c_ = mix(c_, vec3(1., .52, .1), smoothstep(.022, .008, abs(y_ - .035))); c_ = mix(c_, vec3(.95, .42, .12), smoothstep(-.4, -.5, vFish.x));
        c_ *= .72 + .4 * scale_; c_ = mix(c_, vec3(.01), smoothstep(.024, .018, length(vFish.xy - vec2(.375, .028)))); diffuseColor.rgb = c_; }`).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance *= smoothstep(.022, .008, abs(vFish.y + .02 * sin(vFish.x * 14.) - .035)) * 2. + .25;'); });
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); mesh.frustumCulled = false; mesh.visible = false; mesh.userData.unmirrored = mesh.userData.stay = true; scene.add(mesh);
  const m = new THREE.Matrix4(), p = v3(), d = v3(), x = v3(), y = v3(), z = v3(), G = 9.2;
  return { mesh, leap(at, vx, vy, vz, size) { const f = fish.find(f => f.t > 5); if (f) { f.p.copy(at); f.v.set(vx, vy, vz); f.t = 0; f.size = size; } },
    update(dt, drops) {
      let any = false; mesh.material.emissiveIntensity = 0.2 + 1.1 * hour.value.x;
      fish.forEach((f, i) => { if (f.t < 5) { f.t += dt; p.copy(f.p).addScaledVector(f.v, f.t); p.y -= G / 2 * f.t * f.t; if (p.y < -0.5) { f.t = 9; } else { any = true; if (p.y < 0.1 && f.t > 0.5 && !f.wet) { f.wet = true; drops.splash(p.setY(0.05), 10, 0.8); } } }
        if (f.t < 5) { d.copy(f.v); d.y -= G * f.t; x.copy(d).normalize(); z.crossVectors(x, UP).normalize(); y.crossVectors(z, x); m.makeBasis(x, y, z).scale(z.setScalar(f.size)).setPosition(p); } else { f.wet = false; m.makeScale(0, 0, 0); } mesh.setMatrixAt(i, m); });
      mesh.visible = any; mesh.instanceMatrix.needsUpdate = true;
    } };
}

/** Drops of water in the air. */
function spray(scene, n) {
  const g = new THREE.BufferGeometry(), a = new THREE.BufferAttribute(new Float32Array(n * 3), 3), v = new THREE.BufferAttribute(new Float32Array(n * 3), 3), l = new THREE.BufferAttribute(new Float32Array(n * 3).fill(-99), 3); let i = 0, fresh = false, until = 0;
  for (const b of [a, v, l]) b.setUsage(THREE.DynamicDrawUsage); g.setAttribute('position', a); g.setAttribute('way', v); g.setAttribute('life', l);
  const mesh = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: { uTime: time, uHour: hour, uHigh: { value: 1 } }, transparent: true, depthWrite: false,
    vertexShader: `attribute vec3 way, life; uniform float uTime, uHigh; varying float vA; void main(){ float t = uTime - life.x, k = t / life.y; vA = k < 0. || k > 1. ? 0. : smoothstep(1., .5, k) * smoothstep(0., .06, k); vec3 p = position + way * t; p.y -= 4.6 * t * t; vec4 e = modelViewMatrix * vec4(p, 1.); gl_Position = vA > 0. ? projectionMatrix * e : vec4(9., 9., 9., 1.); gl_PointSize = min(uHigh * .055 * life.z * (1. + 2.2 * k) / max(.3, -e.z), uHigh * .05); }`,
    fragmentShader: `uniform vec3 uHour; varying float vA; void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = smoothstep(1., .1, d) * vA * .5; if (a < .01) discard; gl_FragColor = vec4(mix(vec3(.82, .92, .95), vec3(.42, .5, .62), uHour.x), a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` }));
  mesh.frustumCulled = false; mesh.renderOrder = 4.5; mesh.visible = false; mesh.userData.unmirrored = mesh.userData.stay = true; scene.add(mesh);
  mesh.onBeforeRender = (r, s, c) => { mesh.material.uniforms.uHigh.value = r.getDrawingBufferSize(size).y * c.projectionMatrix.elements[5] * 0.5; }; const size = new THREE.Vector2(), w = v3();
  const me = { mesh, add(p, way, life, big) { a.setXYZ(i, p.x, p.y, p.z); v.setXYZ(i, way.x, way.y, way.z); l.setXYZ(i, time.value, life, big); i = (i + 1) % n; fresh = true; until = time.value + 2; },
    splash(p, many, big) { for (let k = 0; k < many; k++) { const b = Math.random() * TAU, r = Math.random(); me.add(p, w.set(Math.cos(b) * (0.4 + r), 1.6 + Math.random() * 2.2, Math.sin(b) * (0.4 + r)), 0.85, big); } },
    update() { mesh.visible = time.value < until; if (fresh) { a.needsUpdate = v.needsUpdate = l.needsUpdate = true; fresh = false; } } };
  return me;
}

/** In the Skymother her sap throws a ring of sparks as the boat comes in; they wind upwards round the heart. */
function swirl(scene, n) {
  const g = new THREE.BufferGeometry(), seed = new Float32Array(n * 3), rnd = random(64), begun = { value: -99 }; for (let i = 0; i < n * 3; i++) seed[i] = rnd();
  g.setAttribute('position', new THREE.BufferAttribute(seed, 3));
  const mesh = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: { uTime: time, uFrom: begun, uHigh: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `uniform float uTime, uFrom, uHigh; varying vec3 vC; ${glint} void main(){ vec3 s = position; float t = uTime - uFrom - s.x * 3.2, k = t / (9. + 5. * s.y), open_ = 1. - exp(-max(t, 0.) * .7), r = mix(1.4, 2.6 + 6. * s.z, open_), a = s.y * 6.283 * 3. + t * (1.5 - .1 * r) + s.x * 9.;
      vec3 p = vec3(cos(a) * r, .4 + (3. + 30. * s.y * s.y) * k * (1.4 - .4 * k) + 1.2 * s.z + .3 * sin(t * 2. + s.x * 30.), sin(a) * r); float lit = step(0., t) * smoothstep(0., .06, k) * smoothstep(1., .6, k) * (.55 + .45 * sin(t * (4. + 5. * s.x) + s.z * 40.));
      vC = mix(vec3(1., .58, .18), vec3(.2, 1., .75), step(.55, hash(s.x * 91. + s.z))) * lit; vec4 e = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * e; gl_PointSize = lit > 0. ? min(uHigh * (.16 + .2 * s.z) / max(.5, -e.z), uHigh * .12) : 0.; }`,
    fragmentShader: 'varying vec3 vC; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vC * (pow(max(1. - d, 0.), 2.4) * .8 + 1.6 * smoothstep(.2, .04, d)), 1.); }' }));
  mesh.position.set(MX, MOTHER.level, MZ); mesh.frustumCulled = false; mesh.renderOrder = 4.6; mesh.visible = false; mesh.userData.unmirrored = mesh.userData.stay = true; scene.add(mesh);
  const size = new THREE.Vector2(); mesh.onBeforeRender = (r, s, c) => { mesh.material.uniforms.uHigh.value = r.getDrawingBufferSize(size).y * c.projectionMatrix.elements[5] * 0.5; };
  return { mesh, burst() { begun.value = time.value; }, update() { mesh.visible = time.value - begun.value < 17; } };
}

/** Lanterns that rise out of the clouds round the mosque. */
function skyLanterns(scene, n) {
  const at = [], tall = [], index = [], rows = [[0.27, 0], [0.4, 0.22], [0.47, 0.5], [0.42, 0.82], [0.2, 1.02], [0.0, 1.05]], sides = 9;
  rows.forEach(([r, y]) => { for (let k = 0; k <= sides; k++) { const a = k / sides * TAU; at.push(Math.cos(a) * r, y - 0.5, Math.sin(a) * r); tall.push(y, k / sides); } });
  for (let j = 0; j < rows.length - 1; j++) for (let k = 0; k < sides; k++) { const a = j * (sides + 1) + k, b = a + sides + 1; index.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.InstancedBufferGeometry(), rnd = random(2027), seat = [], seed = []; g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); g.setAttribute('part', new THREE.Float32BufferAttribute(tall, 2)); g.setIndex(index);
  const path = [...OUT.slice(-22), ...BACK.slice(0, 9)].map(([p]) => p);
  while (seat.length < n * 3) { const a = rnd() * TAU, r = 34 + 130 * rnd() ** 1.35, x = PATIO.x + Math.cos(a) * r, z = PATIO.z + Math.sin(a) * r; if (path.some(p => Math.hypot(p[0] - x, p[2] - z) < 5)) { if (rnd() < 0.85) continue; } seat.push(x, rnd(), z); seed.push(rnd(), rnd(), rnd()); }
  g.setAttribute('seat', new THREE.InstancedBufferAttribute(new Float32Array(seat), 3)); g.setAttribute('seed', new THREE.InstancedBufferAttribute(new Float32Array(seed), 3)); g.instanceCount = n;
  const much = { value: 0 }, mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { uTime: time, uHour: hour, uMuch: much }, side: THREE.DoubleSide,
    vertexShader: `attribute vec3 seat, seed; attribute vec2 part; uniform float uTime, uMuch; varying vec2 vPart; varying vec3 vSeed; varying float vFar, vK; void main(){ vPart = part; vSeed = seed; float k = fract(seat.y + uTime * (.008 + .006 * seed.x)); vK = k; float size = (.75 + 1.05 * seed.y) * smoothstep(0., .08, k) * smoothstep(1., .86, k) * smoothstep(seed.z * .7, seed.z * .7 + .3, uMuch);
      vec3 p = position * size; float lean = .12 * sin(uTime * .9 + seed.x * 20.); p.x += p.y * lean; vec3 c = vec3(seat.x + 3.5 * sin(uTime * .11 + seed.x * 30.), 338. + 118. * k, seat.z + 3.5 * cos(uTime * .09 + seed.y * 30.)); vec4 e = viewMatrix * vec4(c + p, 1.); vFar = -e.z; gl_Position = size > .001 ? projectionMatrix * e : vec4(9., 9., 9., 1.); }`,
    fragmentShader: `uniform vec3 uHour; uniform float uTime; varying vec2 vPart; varying vec3 vSeed; varying float vFar, vK; void main(){ vec3 warm = mix(vec3(1., .36, .08), vec3(1., .6, .2), vSeed.x); if (vSeed.y > .8) warm = vec3(1., .3, .36); if (vSeed.y < .1) warm = vec3(.3, .85, .8);
      float flame = exp(-vPart.x * 1.9) * (1.6 + .25 * sin(uTime * 7. + vSeed.z * 50.)) + .35, rib = smoothstep(.06, .02, abs(fract(vPart.y * 9.) - .5) - .0) * .0 + smoothstep(.42, .5, abs(fract(vPart.y * 9.) - .5)) * .35; vec3 c = warm * flame * mix(.75, 1.9, uHour.x) + vec3(.8, .62, .42) * (1. - uHour.x) * .35; c *= 1. - rib; if (vPart.x < .02) c *= .4;
      gl_FragColor = vec4(c, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` }));
  mesh.frustumCulled = false; mesh.visible = false; mesh.userData.unmirrored = mesh.userData.stay = true; scene.add(mesh);
  return { mesh, update(k) { much.value = k; mesh.visible = k > 0.01; } };
}
