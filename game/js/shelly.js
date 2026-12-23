// Shelly: tall, with long brown hair, in an ivory gown. She walks the harbour deck as if it were a runway,
// stops to look at the valley, and turns to whoever comes near.
import * as THREE from 'three';
import { createGown } from './gown.js';
import { createHeroine, dressUp, soak } from './heroine.js';
import { time } from './shading.js';
import { clamp, smooth } from './world.js';

export const TALL = 1.78 / 1.61; // she is modelled in Tamsin's measure
const BROWN = { curve: 1.9, far: [0.092, 0.057, 0.039], near: [0.094, 0.059, 0.041], shine: [0.12, 0.72], glint: [1.08, 0.94, 0.8], glow: [0.155, 0.1, 0.068], inside: [0.42, 0.4, 0.4], rim: [0.62, 0.5, 0.4], lit: [0.98, 1.2], gloss: 0.42, long: 1.3 };
const near = a => Math.atan2(Math.sin(a), Math.cos(a));

/** Walks, turns and looks by herself. `path`: where she goes, there and back, and `from` which point of it; `ground(x, z)`: how high the floor is. */
export function createShelly(gltf, { path, from = 0, ground }) {
  const sheen = { value: 0.5 };
  const side = [[0, .583], [.174, .516], [.3, .411], [.358, .338], [.416, .24], [.45, .08]], edge = { right: side, left: side, ends: [.062, .062], tint: 'vec3(.055, .036, .027)' };
  const who = { tag: '-shelly', edge, hair: BROWN, eye: 0.0293, iris: 'vec3(1.5, .96, .56), .85', lips: 0.0045, bones: [1.12, 0.008], rim: { value: new THREE.Vector3(1.15, 1, 0.82) }, sheen, veil: { value: 9 }, soak, strands: [] };
  const puppet = createHeroine(gltf, { dress: (root, sway, stride) => dressUp(root, sway, stride, who), style: { width: 0.24, step: 0.98, hips: 1.4, arms: 0.8 }, seed: 11.3 });
  const gown = createGown(gltf.scene), frame = new THREE.Group();
  frame.scale.setScalar(TALL);
  frame.add(puppet.group);
  const at = new THREE.Vector3(path[from][0], 0, path[from][1]), v = new THREE.Vector3(), w = new THREE.Vector3(), g = new THREE.Vector3(), look = [0, 0.3, 0, 0];
  at.y = ground(at.x, at.z);
  const body = { at, r: 0.42 }; // whom others must walk round
  const st = { yaw: Math.atan2(path[from + 1][0] - path[from][0], path[from + 1][1] - path[from][1]), spin: 0, speed: 0, leg: from + 1, step: 1, wait: 1.5, met: 0, clock: 0 };
  const floor = (x, z) => ground(x * TALL, z * TALL) / TALL;

  /** `eyes`: where the player's eyes are; `gap`: how far off the player is. Returns whether she is giving them her attention. */
  function update(dt, eyes = null, gap = 99) {
    const goal = path[st.leg], dx = goal[0] - at.x, dz = goal[1] - at.z, left = Math.hypot(dx, dz), attentive = !!eyes && gap < (st.met > 0 ? 4.2 : 3.1);
    st.met = attentive ? Math.min(1, st.met + dt) : Math.max(0, st.met - dt * 0.7);
    st.wait -= dt;
    if (attentive) st.wait = Math.max(st.wait, 1.4);
    const end = st.leg + st.step < 0 || st.leg + st.step >= path.length;
    if (left < (end ? 0.3 : 0.7) && st.wait <= 0) { // at the end of the way she stands a while before she turns
      if (end) { st.step *= -1; st.wait = 4.5 + 3 * Math.abs(Math.sin(time.value * 0.7)); }
      st.leg += st.step;
    }
    const still = st.wait > 0, aim = attentive ? Math.atan2(eyes.x - at.x, eyes.z - at.z) : still ? st.yaw : Math.atan2(dx, dz), off = near(aim - st.yaw);
    // She turns slowly and evenly, and hardly slows for a bend.
    const fast = clamp(off * 1.5, -1.05, 1.05) * (attentive && Math.abs(off) < 0.35 ? smooth(0.08, 0.35, Math.abs(off)) : 1);
    st.spin += (fast - st.spin) * (1 - Math.exp(-3.2 * dt));
    st.yaw += st.spin * dt;
    const want = still ? 0 : 0.86 * smooth(1.5, 0.5, Math.abs(off)) * clamp(left / 0.9 + 0.35, 0.35, 1);
    st.speed += (want - st.speed) * (1 - Math.exp(-2.6 * dt));
    if (st.speed < 0.02 && still) st.speed = 0;
    v.set(Math.sin(st.yaw), 0, Math.cos(st.yaw)).multiplyScalar(st.speed);
    at.addScaledVector(v, dt);
    at.y += (ground(at.x, at.z) - at.y) * (1 - Math.exp(-18 * dt));
    // A calm face: a small smile, which grows when somebody is there.
    const t = time.value, smile = 0.2 + 0.05 * Math.sin(t * 0.23) + 0.34 * st.met;
    look[1] += (smile - look[1]) * (1 - Math.exp(-2.4 * dt));
    look[3] += (0.1 * st.met - look[3]) * (1 - Math.exp(-2.4 * dt));
    puppet.group.position.copy(at).divideScalar(TALL);
    if (attentive) g.copy(eyes); else if (still) g.set(at.x + Math.sin(st.yaw + 0.5 * Math.sin(t * 0.21)) * 9, at.y + 1.3 + 0.4 * Math.sin(t * 0.13), at.z + Math.cos(st.yaw + 0.5 * Math.sin(t * 0.21)) * 9);
    puppet.update(dt, { speed: st.speed / TALL, velocity: w.copy(v).divideScalar(TALL), yaw: st.yaw, turn: st.spin, grounded: true, rise: 0, ground: floor, look, gaze: attentive || still ? g.divideScalar(TALL) : null });
    gown.update(dt, puppet, st.yaw);
    return attentive;
  }
  let line = 0, talking = false, seen = true;
  const LINES = ['Good to see you, Tamsin. Isn\'t the light lovely up here?', 'I like it best when the wind comes over the deck.', 'Listen. You can hear the falls from here.', 'Walk with me a little, if you have time.'];
  const self = { frame, puppet, gown, body, at, state: st, update, sheen, get speaking() { return talking; },
    /** Her day on the deck. `say(name, line)` shows her words. */
    stroll(dt, player, eyes, camera, say) {
      const gap = Math.hypot(player.x - at.x, player.z - at.z, (player.y - at.y) * 2);
      seen = camera.position.distanceTo(at) < 60;
      frame.visible = seen;
      if (!seen && !talking) return;
      const attentive = update(Math.min(dt, 0.05), eyes, gap), speaks = attentive && gap < 2.7 && !!say;
      if (speaks !== talking && (say || talking)) {
        talking = speaks;
        if (say) { if (talking) say('Shelly', LINES[line++ % LINES.length]); else say(null); }
      }
    } };
  return self;
}
