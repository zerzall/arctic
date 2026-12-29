// Those one can be: Tamsin, Aurelia and Elio. Each is wrapped here so that the game can move any of them in metres, though all were modelled
// in Tamsin's measure; whoever is not being played walks the landing deck and talks to the other.
import * as THREE from 'three';
import { TAMSIN_STANDS, createHeroine, dressUp, paleHair, soak, veil, waded } from './heroine.js';
import { createGown } from './gown.js';
import { carryLight } from './filmlight.js';
import { createSkirt } from './outfit.js';
import { addCap, addScarf, addShoes, dressTown } from './people.js';
import { time } from './shading.js';
import { clamp, smooth } from './world.js';

const BROWN = { curve: 1.9, far: [0.132, 0.077, 0.048], near: [0.136, 0.08, 0.051], shine: [0.12, 0.72], glint: [1.12, 0.92, 0.74], glow: [0.21, 0.128, 0.08], inside: [0.42, 0.4, 0.4], rim: [0.62, 0.5, 0.4], lit: [0.98, 1.2], gloss: 0.42, long: 1.3 };
const near = a => Math.atan2(Math.sin(a), Math.cos(a));

/** How one of them is lit for a close portrait: how high the soft lamp stands over her eyes (metres), its colour and strength; how much light the sky and everything round her add. */
const LAMP = { high: 0.34, hue: 0xffeee8, power: 1, fill: 0.5, air: 0.42 };

/** `tall`: how much taller than Tamsin; `wet`: how high the river has wetted her clothes; `day`: how she spends her time when she is not played; `calm`: how plain her face is at rest, 0 to 1. */
function wrap(puppet, { name, full = name, tall = 1, scarf, shoes = null, gown = null, who, wet, day, lamp = LAMP, calm = 0 }) {
  const frame = new THREE.Group(), v = new THREE.Vector3(), g = new THREE.Vector3(), { group } = puppet;
  frame.scale.setScalar(tall);
  frame.add(group);
  carryLight(frame);
  return {
    name, full, tall, frame, group, puppet, gown, scarf, shoes, wet, day, lamp, calm, bone: puppet.bone, head: puppet.head,
    pale: k => paleHair(k, who),
    legs: { ...puppet.legs, carry(dx, dz, turn, x, z, dy = 0) { for (const o of [puppet.legs, gown]) o?.carry(dx / tall, dz / tall, turn, x / tall, z / tall, dy / tall); } },
    /** Moves her to `at`; the rest as for `update` in heroine.js, all in metres. */
    move(dt, at, { speed, velocity, ground, gaze, act, rise, ...rest }) {
      group.position.copy(at).divideScalar(tall);
      return puppet.update(dt, { ...rest, speed: speed / tall, velocity: v.copy(velocity).divideScalar(tall), rise: rise / tall, ground: ground && ((x, z) => ground(x * tall, z * tall) / tall),
        gaze: gaze ? g.copy(gaze).divideScalar(tall) : null, act: act?.seat && tall !== 1 ? { ...act, seat: act.seat / tall } : act });
    },
    /** Once her pose is settled: her gown or skirt. `floor(x, z)`: what the train lies on, unless it is level where she stands. */
    dress(dt, yaw, floor = null, air = false, rides = 0) { gown?.update(dt, puppet, yaw, floor && ((x, z) => floor(x * tall, z * tall) / tall), air, rides); },
    /** Being played, or not. */
    play(on) {
      frame.traverse(o => o.layers.set(on ? 1 : 0));
      frame.userData.stay = on;
      frame.visible = true;
      wet.value = -1;
      paleHair(0, who);
      scarf.update(9, false);
      shoes?.update(false);
    },
  };
}

export function createTamsin(gltf, scene) {
  const puppet = createHeroine(gltf, { style: TAMSIN_STANDS });
  return wrap(puppet, { name: 'Tamsin', full: 'Tamsin Vale', gown: createSkirt(gltf.scene, waded), scarf: addScarf(puppet, veil), shoes: addShoes(puppet, scene), wet: waded, lamp: { high: 0.93, hue: 0xffe8dc, power: 1.6, fill: 0.42, air: 0.36 }, calm: 1, day: { pace: 1.12, turn: 1.5, smile: 0.32,
    lines: ['Hi, {you}! I only just landed, and I never want to leave.', 'I ran all the way round the deck. Twice!', 'Have you been up to the nest yet? You step into the light, and it lifts you.', 'Race you to the falls?'] } });
}

export function createAurelia(gltf) {
  const side = [[0, .583], [.174, .516], [.3, .411], [.358, .338], [.416, .24], [.45, .08]], edge = { right: side, left: side, ends: [.062, .062], tint: 'vec3(.055, .036, .027)' };
  const who = { tag: '-aurelia', edge, hair: BROWN, eye: 0.0293, iris: 'vec3(1.5, .96, .56), .85', lips: 0.0045, bones: [1.12, 0.008], rim: { value: new THREE.Vector3(1.15, 1, 0.82) }, sheen: { value: 0.5 }, veil: { value: 9 }, soak, strands: [] };
  const puppet = createHeroine(gltf, { dress: (root, sway, stride) => dressUp(root, sway, stride, who), style: { width: 0.24, step: 0.98, hips: 1.4, arms: 0.8, kick: 0.16, stride: 0.74 }, seed: 11.3 });
  const gown = createGown(gltf.scene);
  return wrap(puppet, { name: 'Aurelia', tall: 1.78 / 1.61, gown, who, wet: gown.wet, scarf: addScarf(puppet, who.veil, [0.66, 0.56, 0.43], [0.5, 0.4, 0.28], true), day: { pace: 0.86, turn: 1.05, smile: 0.2,
    lines: ['Good to see you, {you}. Isn\'t the light lovely up here?', 'I like it best when the wind comes over the deck.', 'Listen. You can hear the falls from here.', 'Walk with me a little, if you have time.'] } });
}

const FLAX = '#e2d6bb', EARTH = '#5a4a3a', MOSS = '#5c6b3f', RED = '#8a4a2a';
export function createElio(gltf, tex) {
  const who = { tag: '-elio', hair: BROWN, eye: 0.0283, iris: 'vec3(1.32, 1.12, .62), .8', lips: 0.0015, bones: [0.9, 0.0], rim: { value: new THREE.Vector3(1.15, 1, 0.82) }, sheen: { value: 0.5 }, veil: { value: 9 }, soak, strands: [] };
  const puppet = createHeroine(gltf, { dress: (root, sway, stride) => { dressUp(root, sway, stride, who); dressTown(root, [FLAX, EARTH, MOSS, MOSS, '#5b3a22', '#c99a4e', '#5a3d28', '#1d1612', '#33221a'], tex, { waist: 0.949, top: 1.295 }, sway, stride); },
    style: { width: 0.95, step: 1, hips: 0.55, arms: 0.95, live: 1, stance: 0.082, poise: 0.8, hang: [13, 14] }, seed: 5.1 });
  return wrap(puppet, { name: 'Elio', full: 'Elio Fenn', tall: 1.81 / 1.62, who, wet: { value: -1 }, scarf: addCap(puppet), day: { pace: 1.08, turn: 1.4, smile: 0.3,
    lines: ['Hey, {you}! I was just about to go exploring. Coming?', 'I followed the glowing moss once. It goes farther than you think.', 'The shawarma up by the mosque is worth every single stair.', 'If you hear humming at night, it is only the stones. Probably.'] } });
}

/** She walks the harbour deck, stops to look at the valley, and turns to whoever comes near. `path`: where she goes, there and back, and `from` which point of it; `ground(x, z)`: how high the floor is. */
export function createStroll({ path, from = 0, ground }) {
  const at = new THREE.Vector3(path[from][0], 0, path[from][1]), v = new THREE.Vector3(), g = new THREE.Vector3(), look = [0, 0.3, 0, 0];
  at.y = ground(at.x, at.z);
  const body = { at, r: 0.42 }; // whom others must walk round
  const st = { yaw: Math.atan2(path[from + 1][0] - path[from][0], path[from + 1][1] - path[from][1]), spin: 0, speed: 0, leg: from + 1, step: 1, wait: 1.5, met: 0 };
  let she = null, you = '', line = 0, talking = false;

  /** `eyes`: where the player's eyes are; `gap`: how far off the player is. Returns whether she is giving them her attention. */
  function update(dt, eyes = null, gap = 99) {
    const { pace, turn, smile: calm } = she.day;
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
    const fast = clamp(off * 1.5, -turn, turn) * (attentive && Math.abs(off) < 0.35 ? smooth(0.08, 0.35, Math.abs(off)) : 1);
    st.spin += (fast - st.spin) * (1 - Math.exp(-3.2 * dt));
    st.yaw += st.spin * dt;
    const want = still ? 0 : pace * smooth(1.5, 0.5, Math.abs(off)) * clamp(left / 0.9 + 0.35, 0.35, 1);
    st.speed += (want - st.speed) * (1 - Math.exp(-2.6 * dt));
    if (st.speed < 0.02 && still) st.speed = 0;
    v.set(Math.sin(st.yaw), 0, Math.cos(st.yaw)).multiplyScalar(st.speed);
    at.addScaledVector(v, dt);
    at.y += (ground(at.x, at.z) - at.y) * (1 - Math.exp(-18 * dt));
    // A calm face: a small smile, which grows when somebody is there.
    const t = time.value, smile = calm + 0.05 * Math.sin(t * 0.23) + 0.34 * st.met;
    look[1] += (smile - look[1]) * (1 - Math.exp(-2.4 * dt));
    look[3] += (0.1 * st.met - look[3]) * (1 - Math.exp(-2.4 * dt));
    if (attentive) g.copy(eyes); else if (still) g.set(at.x + Math.sin(st.yaw + 0.5 * Math.sin(t * 0.21)) * 9, at.y + 1.3 + 0.4 * Math.sin(t * 0.13), at.z + Math.cos(st.yaw + 0.5 * Math.sin(t * 0.21)) * 9);
    she.move(dt, at, { speed: st.speed, velocity: v, yaw: st.yaw, turn: st.spin, grounded: true, rise: 0, ground, look, gaze: attentive || still ? g : null });
    she.dress(dt, st.yaw);
    return attentive;
  }
  return { at, state: st, body, get who() { return she; }, get speaking() { return talking; },
    /** From now on it is `one` who walks here, and `played` whom they meet. */
    let(one, played) { she = one; you = played; line = 0; talking = false; },
    /** Her day on the deck. `say(name, line)` shows her words. */
    stroll(dt, player, eyes, camera, say) {
      if (!she) return;
      const gap = Math.hypot(player.x - at.x, player.z - at.z, (player.y - at.y) * 2), seen = camera.position.distanceTo(at) < 60;
      she.frame.visible = seen;
      if (!seen && !talking) return;
      const attentive = update(Math.min(dt, 0.05), eyes, gap), speaks = attentive && gap < 2.7 && !!say;
      if (speaks !== talking && (say || talking)) {
        talking = speaks;
        if (say) { if (talking) say(she.name, she.day.lines[line++ % she.day.lines.length].replace('{you}', you)); else say(null); }
      }
    } };
}
