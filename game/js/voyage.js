// The Swallow flies: up from the landing deck, through the clouds, and down to Pearlwater, and home again.
import * as THREE from 'three';
import { ISLE, LANDING, isleHeight, offshore } from './isle.js';
import { TREES } from './decks.js';
import { addSolid, clamp, mix, smooth } from './world.js';

const v3 = (x, y, z) => new THREE.Vector3(x, y, z), TAU = Math.PI * 2, HOVER = 1.66;
const STEPS = v3(2.75, -1.6, 0.35); // the foot of her steps, as the ship itself measures
const RISING = 5.4, CROSSING = 15.5, SINKING = 6.2;

export function createVoyage(ship, player, look) {
  const home = { solids: ship.userData.solids, at: v3(TREES.pad.x, TREES.pad.y + HOVER, TREES.pad.z), yaw: ship.rotation.y }, away = { at: v3(LANDING.x, isleHeight(LANDING.x, LANDING.z) + HOVER, LANDING.z), yaw: LANDING.yaw };
  const cloud = document.getElementById('cloud'), glows = [];
  ship.traverse(o => { if (o.material?.emissive && o.material.emissiveIntensity > 1) glows.push(o.material); });
  for (const p of [away]) p.solids = [-2.2, -0.8, 0.6, 2.0].map(s => addSolid(p.at.x + Math.sin(p.yaw) * s, p.at.z + Math.cos(p.yaw) * s, 1.5, p.at.y - 2.6, p.at.y + 1.8));
  const here = p => { for (const q of [home, away]) q.solids.forEach(s => { [s.low, s.high] = q === p ? [q.at.y - 2.6, q.at.y + 1.8] : [1e6, 1e6]; }); };
  here(home);
  const foot = p => STEPS.clone().applyAxisAngle(v3(0, 1, 0), p.yaw).add(p.at);
  const path = new THREE.CatmullRomCurve3([v3(-95, 88, 400), v3(-60, 64, 290), v3(-16, 42, 190), v3(4, 21, 124), v3(LANDING.x - ISLE.x, 9.5, LANDING.z + 17), v3(LANDING.x - ISLE.x, away.at.y + 1.6, LANDING.z + 1.5), v3(LANDING.x - ISLE.x, away.at.y, LANDING.z)].map(p => p.add(v3(ISLE.x, 0, ISLE.z))));
  let on = false, t = 0, to = null, side = 0, drift = 0, white = 0, begun = -1;
  const eye = v3(0, 0, 0), aim = v3(0, 0, 0), way = v3(0, 0, 0), q = v3(0, 0, 0), wasEye = v3(0, 0, 0);
  const { gear, steps, hinge } = ship.userData, wide = hinge.rotation.z;
  /** Hatch, steps and legs: 0 as she stands, 1 as she flies. */
  const fold = k => { hinge.rotation.z = wide * (1 - smooth(0, 0.6, k)); gear.position.y = 1.15 * k * k; gear.scale.set(1 - 0.5 * k, 1 - 0.4 * k, 1); gear.visible = k < 0.98; steps.scale.set(1 - 0.75 * smooth(0, 0.7, k), 1 - 0.85 * smooth(0, 0.7, k), 1); steps.visible = k < 0.68; };
  const api = {
    get on() { return on; }, ready: false, ship,
    /** Where she could step aboard from here, or null: the name of the place she would fly to. */
    offer(at) { if (on || !api.ready) return null; const p = offshore(at.x) ? away : home, f = foot(p); return Math.hypot(at.x - f.x, at.z - f.z) < 2.3 && Math.abs(at.y - f.y) < 1.6 ? (p === home ? 'Pearlwater' : 'Highbough') : null; },
    board() { on = true; t = 0; to = offshore(player.at.x) ? home : away; side = drift = 0; begun = -1; player.v.set(0, 0, 0); },
    /** One moment of the flight. True while it lasts. */
    step(dt, input, frame, hooks) {
      if (!on) return false;
      t += dt;
      const from = to === away ? home : away, leg = t < RISING ? 0 : 1, last = to === away ? CROSSING : SINKING;
      if (input.jump && t > 1 && t < RISING + last - 2) t = Math.max(t, leg ? RISING + last - 2 : RISING); // straight on
      if (begun !== leg) { begun = leg; hooks.engine?.(leg ? last : RISING, leg); if (leg) { hooks.cross?.(to === away); ship.userData.stay = to === away; } else here(null); }
      const k = leg ? clamp((t - RISING) / last) : clamp(t / RISING);
      if (!leg) { // straight up, then away
        const up = k * k * (2.1 - 1.1 * k), open = from === away;
        ship.position.copy(from.at).add(q.set(Math.sin(from.yaw) * 26 * up ** 3, 58 * up ** 1.35, Math.cos(from.yaw) * 26 * up ** 3)); ship.position.y += 0.05 * Math.sin(t * 9) * (1 - k);
        ship.rotation.set(-0.42 * smooth(0.3, 1, k), from.yaw + 0.25 * smooth(0.2, 1, k), 0.12 * Math.sin(k * 5), 'YXZ');
        const f = foot(from), a = Math.atan2(f.x - from.at.x, f.z - from.at.z) + 0.35 + 0.25 * k, far = open ? 9.5 : 7.4;
        eye.set(from.at.x + Math.sin(a) * far, from.at.y + (open ? 0.6 : 0.3) + 5 * smooth(0.45, 1, k) * (open ? 3.2 : 0.4), from.at.z + Math.cos(a) * far); aim.copy(ship.position);
      } else if (to === away) {
        const e = k < 0.75 ? k * 1.0 / 0.75 * 0.8 : 0.8 + 0.2 * (1 - (1 - (k - 0.75) / 0.25) ** 2.2), free = smooth(0.02, 0.15, k) * smooth(0.72, 0.5, k);
        drift += (input.x * 11 * free - drift) * (1 - Math.exp(-1.6 * dt)); side = (side + drift * dt) * Math.exp(-dt * 6 * smooth(0.55, 0.8, k)); side = clamp(side, -34, 34);
        path.getPointAt(e, ship.position); path.getTangentAt(Math.min(0.995, e), way);
        const course = Math.atan2(way.x, way.z), set = smooth(0.8, 0.98, k), yaw = course + Math.atan2(Math.sin(to.yaw - course), Math.cos(to.yaw - course)) * set;
        ship.position.x += side * -Math.cos(course); ship.position.z += side * Math.sin(course); ship.position.y += 0.35 * Math.sin(t * 1.3) * (1 - set);
        ship.rotation.set(mix(-Math.asin(way.y) * 0.75, 0, smooth(0.74, 0.92, k)) - 0.16 * smooth(0.66, 0.78, k) * smooth(0.96, 0.84, k), yaw - drift * 0.012, drift * 0.045 + 0.05 * Math.sin(t * 0.9) * (1 - set), 'YXZ');
        const swing = 0.32 * Math.sin(k * 3 + 0.4) + 0.95 * set, back = mix(10.5, 8.5, set); q.set(Math.sin(course + swing), 0, Math.cos(course + swing));
        eye.copy(ship.position).addScaledVector(q, -back); eye.y += mix(3.1, 1.6, set); eye.y = Math.max(eye.y, isleHeight(eye.x, eye.z) + 0.8, 0.9);
        aim.copy(ship.position).addScaledVector(way, 12 * (1 - set)); aim.y += 0.4;
      } else { // home, down between the crowns
        const e = 1 - (1 - k) ** 2.3; ship.position.copy(to.at); ship.position.y += 46 * (1 - e); ship.position.x += 5 * (1 - e) * Math.sin(to.yaw); ship.position.z += 5 * (1 - e) * Math.cos(to.yaw);
        ship.rotation.set(-0.1 * Math.sin(k * Math.PI), to.yaw + 0.9 * (1 - smooth(0, 0.85, k)), 0.06 * Math.sin(t * 1.4) * (1 - k), 'YXZ');
        const f = foot(to), a = Math.atan2(f.x - to.at.x, f.z - to.at.z) + 0.6 - 0.3 * k; eye.set(to.at.x + Math.sin(a) * 7.4, to.at.y + 0.3, to.at.z + Math.cos(a) * 7.4); aim.copy(ship.position);
      }
      fold(leg ? (1 - smooth(to === away ? 0.83 : 0.45, to === away ? 0.93 : 0.75, k)) : smooth(0.12, 0.42, k));
      for (const m of glows) m.emissiveIntensity = 1.6 + 3.4 * (leg ? smooth(1, 0.9, k) : smooth(0, 0.2, k));
      white = leg ? smooth(leg && to === away ? 0.1 : 0.16, 0, k) : smooth(0.8, 0.98, k); cloud.style.opacity = white.toFixed(3); cloud.style.visibility = white > 0.002 ? 'visible' : 'hidden';
      player.at.copy(ship.position); player.at.y -= 1; player.grounded = true; player.rise = 0; frame.visible = false;
      if (k >= 1 && leg) { // she steps down
        on = false; frame.visible = true; ship.position.copy(to.at); ship.rotation.set(0, to.yaw, 0, 'YXZ'); here(to); fold(0);
        const f = foot(to); player.at.set(f.x, to.at.y - HOVER, f.z); player.yaw = Math.atan2(f.x - to.at.x, f.z - to.at.z); player.v.set(0, 0, 0); cloud.style.visibility = 'hidden';
        look.yaw = to === away ? Math.PI - 0.1 : player.yaw; look.pitch = 0.05; look.reach = 1.5;
        for (const m of glows) m.emissiveIntensity = 1.6;
        hooks.landed?.(to === away);
      }
      return true;
    },
    /** Where she will step out. */
    ahead() { const f = foot(to); return { x: f.x, y: to.at.y - HOVER, z: f.z }; },
    /** While she flies the camera is out in the open. */
    film(camera, tall) { camera.position.copy(eye); camera.fov = tall ? 66 : 50; camera.updateProjectionMatrix(); camera.lookAt(aim); },
    /** Put the ship where she is, when a game is taken up again. */
    settle() { const p = offshore(player.at.x) ? away : home; ship.position.copy(p.at); ship.rotation.set(0, p.yaw, 0, 'YXZ'); ship.userData.stay = p === away; here(p); fold(0); },
  };
  return api;
}
