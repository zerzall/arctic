// How a body walks. The strides in gait.js were recorded from real people; here they are
// mixed for any speed, and the legs are bent so that a foot on the ground stays where it is.
import * as THREE from 'three';
import { GAITS } from './gait.js';
import { clamp, mix, smooth } from './world.js';

const RAD = Math.PI / 180, TAU = Math.PI * 2, STEPS = 128;
const Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1);
const NAMES = Object.keys(GAITS[0].waves);
const IS = Object.fromEntries(NAMES.map((n, i) => [n, i]));
const FLIPPED = new Set(['hipx', 'footx', 'soley', 'solez', 'knee', 'army', 'armz', 'shouldery', 'shoulderz', 'pelvisy', 'pelvisz']);
const SIGN = { L: NAMES.map(() => 1), R: NAMES.map(n => FLIPPED.has(n) ? -1 : 1) };

// Every wave is written out once as a table, so that a pose is only a few lookups.
const TABLES = GAITS.map(g => {
  const table = new Float32Array((STEPS + 1) * NAMES.length);
  for (let i = 0; i <= STEPS; i++) {
    NAMES.forEach((name, c) => {
      const w = g.waves[name];
      let v = w[0];
      for (let k = 1; k * 2 < w.length; k++) v += w[2 * k - 1] * Math.cos(TAU * k * i / STEPS) + w[2 * k] * Math.sin(TAU * k * i / STEPS);
      table[i * NAMES.length + c] = v;
    });
  }
  return table;
});

/** The two recorded gaits either side of a speed (metres a second for recorded legs), and the length of a stride in legs. */
function gaitAt(speed, out) {
  const last = GAITS.length - 1;
  let i = 0;
  while (i < last - 1 && speed > GAITS[i + 1].speed) i++;
  const a = GAITS[i], b = GAITS[i + 1], k = clamp((speed - a.speed) / (b.speed - a.speed));
  const own = mix(a.length, b.length, k), edge = speed < a.speed ? a.speed : speed > b.speed ? b.speed : speed;
  // Slower or faster than anyone recorded: shorter or longer steps, and fewer or more of them.
  out.reach = clamp(Math.pow(Math.max(speed, 0.05) / edge, 0.55), 0.3, 1.25);
  Object.assign(out, { i, k, length: own * out.reach, down: mix(a.down, b.down, k), heel: mix(a.heel, b.heel, k), up: mix(a.up, b.up, k) });
  out.walk = i === 0 ? 1 : i === 1 ? 1 - k : 0;
  const brief = mix(1, 0.93, out.walk); // shorter, quicker steps than the person recorded
  out.length *= brief;
  out.reach *= brief;
  for (const part in a.lean) out.lean[part] = mix(a.lean[part], b.lean[part], k);
  return out;
}

function read(gait, phase, sign, out) {
  const x = (phase - Math.floor(phase)) * STEPS, i = Math.floor(x), t = x - i, n = NAMES.length, a = TABLES[gait.i], b = TABLES[gait.i + 1];
  for (let c = 0; c < n; c++) {
    const p = i * n + c, q = p + n;
    out[c] = mix(a[p] + (a[q] - a[p]) * t, b[p] + (b[q] - b[p]) * t, gait.k) * sign[c];
  }
  return out;
}

const m4 = new THREE.Matrix4(), ax = new THREE.Vector3(), ay = new THREE.Vector3(), az = new THREE.Vector3();
/** The turn that lays a bone along `dir` with its front (or, for arms, its hinge) towards `side`. */
export function along(dir, side, out) {
  ay.copy(dir).negate();
  az.copy(side).addScaledVector(dir, -side.dot(dir)).normalize();
  ax.crossVectors(ay, az);
  return out.setFromRotationMatrix(m4.makeBasis(ax, ay, az));
}
const spun = new THREE.Vector3();
/** A turn written as an axis whose length is the angle in degrees. */
export function turnBy(x, y, z, out) {
  spun.set(x, y, z);
  const angle = spun.length();
  return angle < 1e-6 ? out.identity() : out.setFromAxisAngle(spun.divideScalar(angle), angle * RAD);
}

const HEEL = new THREE.Vector3(0, -0.078, -0.045), BALL = new THREE.Vector3(0, -0.077, 0.11), SOLE = 0.078;
const v = new THREE.Vector3(), w = new THREE.Vector3(), d = new THREE.Vector3(), knee = new THREE.Vector3(), front = new THREE.Vector3(), q = new THREE.Quaternion(), q2 = new THREE.Quaternion();

/**
 * Legs that walk. `bone` is the skeleton, standing straight; `width` narrows or widens the steps, `step` shortens them,
 * `kick` is how high the heels come up behind her as she runs, `stride` how long her running steps are: shorter ones come quicker.
 * `live`: 0 to 1, how much of a living person's ease she has: arms that follow a change of pace a little later, feet that look ahead on stairs.
 * `step()` works out where the feet and hips belong; `bend()` then sets the leg bones.
 */
export function createLegs(bone, { width = 0.6, stance = 0.085, step: stepLength = 1, kick = 1, stride = 1, live = 0 } = {}) {
  const thigh = bone.shinL.position.length(), shin = bone.footL.position.length(), size = thigh + shin;
  const tempo = Math.sqrt(size / GAITS[0].leg); // long legs swing more slowly
  const middle = bone.thighL.position.clone().add(bone.thighR.position).multiplyScalar(0.5);
  const stand = bone.shinL.position.clone().add(bone.footL.position).length() + SOLE; // hips above the ground, legs as straight as she was modelled
  const gait = { lean: {} }, armGait = live ? { lean: {} } : gait, sides = {}, touch = new Float32Array(NAMES.length);
  for (const s of 'LR') {
    const t = bone[`shin${s}`].position.clone().normalize(), n = bone[`foot${s}`].position.clone().normalize();
    sides[s] = {
      s: s === 'L' ? 1 : -1, sign: SIGN[s], pose: new Float32Array(NAMES.length), arm: live ? new Float32Array(NAMES.length) : null, shift: new THREE.Vector3(), low: 1, offset: s === 'L' ? 0 : 0.5,
      thigh: bone[`thigh${s}`], shin: bone[`shin${s}`], foot: bone[`foot${s}`], toe: bone[`toe${s}`],
      thighRest: along(t, Z, new THREE.Quaternion()).invert(), shinRest: along(n, Z, new THREE.Quaternion()).invert(),
      at: new THREE.Vector3(), yaw: 0, slip: new THREE.Vector3(), turn: 0, heel: new THREE.Vector3(), ball: new THREE.Vector3(), wasDown: false,
      spot: new THREE.Vector3(), spotYaw: 0, stepping: -1, from: new THREE.Vector3(), fromYaw: 0,
      open: s === 'L' ? 0.13 : 0.27, // how far each foot turns out as she stands
      ground: 0, tilt: 0, part: 0, roll: new THREE.Vector3(), y: SOLE, sole: new THREE.Quaternion(), load: 1, forward: 0,
    };
  }
  const state = { phase: 0, pace: 0, going: false, grounded: true, moving: 0, quick: 0, easy: 0, steep: 0, level: undefined, even: 0, land: 0, spin: 0, drop: 0, sink: 0, last: new THREE.Vector3(1e6, 0, 0), centre: new Float32Array(NAMES.length) };
  const hips = new THREE.Vector3();

  const ideal = (f, at, yaw, out) => out.set(f.s * (f.s > 0 ? stance - 0.008 : stance + 0.006), 0, f.s > 0 ? -0.03 : 0.052).add(f.shift).applyAxisAngle(Y, yaw).add(at).setY(0);
  const settle = (f, at, yaw) => { ideal(f, at, yaw, f.spot); f.spotYaw = yaw; f.stepping = -1; f.at.copy(f.spot); f.yaw = yaw; f.slip.set(0, 0, 0); f.turn = 0; f.wasDown = false; };
  const near = a => Math.atan2(Math.sin(a), Math.cos(a));

  const bearing = (part, g) => smooth(g.down - 0.03, g.down + 0.03, part) * (1 - smooth(g.up - 0.05, g.up + 0.02, part));
  /** The moment of the stride that best matches where her feet already are. */
  function bestStart(at, yaw) {
    let best = 0.68, least = Infinity;
    for (let i = 0; i < 32; i++) {
      let cost = 0;
      for (const f of [sides.L, sides.R]) {
        const phase = i / 32 + f.offset, part = phase - Math.floor(phase), p = read(gait, phase, f.sign, f.pose), load = bearing(part, gait);
        v.set(p[IS.footx] * size * width, 0, p[IS.footz] * size * 0.75).applyAxisAngle(Y, yaw).add(at);
        cost += Math.hypot(v.x - f.at.x, v.z - f.at.z) * mix(0.25, 1, load) + (load < 0.1 ? Math.abs(part - 0.68) * 0.7 : 0); // early in its swing, a foot has time for a whole step
      }
      if (cost < least) { least = cost; best = i / 32; }
    }
    return best;
  }

  /** Returns true as a foot comes down. */
  function step(dt, { at, yaw, speed, grounded, ground }) {
    const st = state, ease = k => 1 - Math.exp(-k * dt);
    const jumped = Math.hypot(st.last.x - at.x, st.last.z - at.z) > 1.2;
    let lifted = 0;
    if (live) { // how steep the way is that she climbs; and her arms take up a new pace a little later than her legs
      const far = Math.hypot(st.last.x - at.x, st.last.z - at.z);
      if (!jumped && grounded && st.grounded) st.steep += ((far > 1e-3 ? clamp((at.y - st.last.y) / far, -1.2, 1.2) : 0) - st.steep) * ease(far > 1e-3 ? 3.5 : 5);
      lifted = !jumped && grounded && st.grounded ? at.y - st.last.y : 0;
      // Stairs lift the ground under her in jerks; her body goes up them evenly.
      st.level = jumped || !grounded || st.level === undefined ? at.y : st.level + st.steep * far + (at.y - st.level - st.steep * far) * ease(4);
      st.even = clamp(st.level - at.y, -0.2, 0.2) * smooth(0.12, 0.4, Math.abs(st.steep));
      st.easy += (speed - st.easy) * ease(speed > st.easy ? 5 : 3.6);
    }
    st.last.copy(at);
    st.pace += (speed - st.pace) * ease(st.moving < 0.3 ? 30 : 9);
    // Off the ground she keeps her pace, and comes down on her leading foot.
    const going = grounded ? speed > (st.going ? 0.16 : 0.28) || (st.going && st.spin > 1.2) : st.going && speed > 0.5;
    if (grounded && !st.grounded && going) { st.phase = live ? st.land : 0; for (const f of [sides.L, sides.R]) { f.slip.set(0, 0, 0); f.turn = 0; f.wasDown = false; } }
    if (live && !grounded) { // in the air the free leg swings on to where it will come down
      if (st.grounded) st.land = Math.ceil(st.phase * 2 + 0.1) / 2;
      st.phase += (st.land - st.phase) * ease(7);
    }
    st.grounded = grounded;
    gaitAt(st.pace / tempo, gait);
    const steps = stepLength * mix(1, stride, smooth(1.6, 2.6, st.pace)) * (1 - 0.3 * smooth(0.2, 0.6, Math.abs(st.steep))); // shorter steps on a stair
    gait.length *= steps;
    gait.reach *= steps;
    if (going && !st.going && st.moving < 0.4) st.phase = bestStart(at, yaw);
    // Turning on the spot takes steps too.
    const turning = jumped || st.yaw === undefined ? 0 : Math.abs(near(yaw - st.yaw)) / Math.max(dt, 1e-3);
    st.spin += (turning - st.spin) * ease(10);
    if (going && grounded) st.phase += Math.max(speed, Math.min(st.spin * 0.22, 0.9)) * dt / (gait.length * size);
    // From standing to walking and back without a jolt.
    const rate = going ? 15 : 12, h = Math.min(dt, 0.05);
    st.quick += (rate * rate * ((going ? smooth(0.05, 0.7, speed) : 0) - st.moving) - 2 * rate * st.quick) * h;
    st.moving = clamp(st.moving + st.quick * h);
    if (st.moving < 2e-3 && !going) st.moving = st.quick = 0;
    const m = st.moving, small = mix(0.45, 1, clamp(gait.reach)), stretch = gait.reach;
    read(gait, st.phase, SIGN.L, st.centre);
    if (live) gaitAt(st.easy / tempo, armGait);
    const hipz = mix(GAITS[gait.i].waves.hipz[0], GAITS[gait.i + 1].waves.hipz[0], gait.k);
    let landed = false;

    for (const side of 'LR') {
      const f = sides[side], p = f.pose, phase = st.phase + f.offset, part = phase - Math.floor(phase);
      read(gait, phase, f.sign, p);
      const down = going && grounded && part > gait.down && part < gait.up;
      if (live) read(armGait, phase + (side === 'L' ? 0.012 : -0.008), f.sign, f.arm); // one arm a little early, the other late
      f.load = bearing(part, gait);
      f.part = part;
      // Where the recording puts this foot, in the world.
      const kicks = mix(1, kick, smooth(1.6, 2.6, st.pace));
      turnBy(p[IS.solex] * small * mix(1, kicks, 1 - f.load), p[IS.soley], p[IS.solez], f.sole);
      v.set(p[IS.footx] * size * width, 0, (p[IS.footz] - hipz) * size * stretch).applyAxisAngle(Y, yaw).add(at).setY(0);
      q.setFromAxisAngle(Y, yaw + f.turn);
      if (live) q.multiply(q2.setFromAxisAngle(d.set(1, 0, 0), f.tilt)); // a sole that lies on a slope is held there, not one on the level
      q.multiply(f.sole);
      const heel = w.copy(HEEL).applyQuaternion(q).add(v), ball = d.copy(BALL).applyQuaternion(q).add(v);
      if (jumped) settle(f, at, yaw);
      if (going) {
        if (!st.going) { f.slip.copy(f.at).sub(v).setY(0); f.turn = near(f.yaw - yaw); f.stepping = -1; f.wasDown = false; }
        if (down) {
          if (f.wasDown) { // take away any sliding: first at the heel, then at the ball of the foot
            const k = smooth(gait.down + 0.05, mix(gait.down, gait.heel, 0.6), part);
            f.slip.x -= mix(heel.x - f.heel.x, ball.x - f.ball.x, k);
            f.slip.z -= mix(heel.z - f.heel.z, ball.z - f.ball.z, k);
            const held = 1 - clamp((Math.abs(f.turn) - 0.45) / 0.5); // a planted foot lets the body turn over it, up to a point
            f.turn = clamp(f.turn - near(yaw - st.yaw) * (f.turn * near(yaw - st.yaw) < 0 ? held : 1), -0.95, 0.95);
          } else landed = true;
          const far = f.slip.length(), most = size * 0.42; // left too far behind, a foot is drawn after her
          if (far > most) f.slip.multiplyScalar(mix(1, most / far, ease(14)));
        } else {
          const k = Math.exp(-dt * 7 * Math.max(1, speed / (gait.length * size)));
          f.slip.multiplyScalar(k);
          f.turn *= k;
        }
        f.wasDown = down;
        f.shift.set(0, 0, 0);
        f.heel.copy(heel);
        f.ball.copy(ball);
        f.at.copy(v).add(f.slip);
        f.yaw = yaw + f.turn;
      } else {
        if (st.going) { // coming to rest: a foot in the air goes straight to its place
          f.spot.copy(f.at);
          f.spotYaw = f.yaw;
          f.stepping = -1;
          if (f.load < 0.5) { f.stepping = 0.25; f.from.copy(f.at); f.fromYaw = f.yaw; }
        }
        ideal(f, at, yaw, v);
        const off = Math.hypot(v.x - f.at.x, v.z - f.at.z), twist = Math.abs(near(yaw - f.yaw));
        const other = sides[side === 'L' ? 'R' : 'L'];
        if (!grounded) settle(f, at, yaw);
        else if (f.stepping < 0) {
          f.at.copy(f.spot);
          f.yaw = f.spotYaw;
          if (other.stepping < 0 && (off > 0.075 || twist > 0.42)) { f.stepping = 0; f.low = 1; f.from.copy(f.at); f.fromYaw = f.yaw; }
        } else {
          f.stepping += dt / 0.4;
          const k = smooth(0, 1, f.stepping);
          f.at.lerpVectors(f.from, v, k);
          f.yaw = f.fromYaw + near(yaw - f.fromYaw) * k;
          if (f.stepping >= 1) { f.stepping = -1; f.spot.copy(f.at); f.spotYaw = f.yaw; landed = true; }
        }
      }

      // The ground under this foot, and how it slopes from heel to toe.
      let tilt = 0, under = 0, behind = NaN, before = 0, comes = -9;
      if (ground && grounded) {
        const sx = Math.sin(f.yaw), sz = Math.cos(f.yaw);
        const back = ground(f.at.x - sx * 0.05, f.at.z - sz * 0.05) - at.y, fore = ground(f.at.x + sx * 0.11, f.at.z + sz * 0.11) - at.y;
        const most = live && Math.abs(st.steep) > 0.12 ? 0.8 : 0.45;
        if (Math.abs(back) < most && Math.abs(fore) < most) { under = Math.max(back, fore, (back + fore) / 2); behind = back; before = fore; tilt = clamp(Math.atan2(back - fore, 0.16), -0.5, 0.5); }
        if (live && Math.abs(back - fore) > 0.06) { // the edge of a stair, not a slope: the sole stays level
          const mid = ground(f.at.x + sx * 0.03, f.at.z + sz * 0.03) - at.y;
          if (Math.abs(mid - (back + fore) / 2) > 0.3 * Math.abs(back - fore)) tilt = 0;
        }
        if (live && going && !down && Math.abs(st.steep) > 0.12) { // a foot in the air already knows how high it will come down
          const left = (gait.down + 1 - part) % 1 * gait.length * size + (read(gait, gait.down, f.sign, touch)[IS.footz] - hipz) * size * stretch, next = ground(at.x + Math.sin(yaw) * left, at.z + Math.cos(yaw) * left) - at.y;
          if (Math.abs(next) < 0.7) comes = mix(under, next, smooth(0, 0.6, (part - gait.up) / (1 - gait.up + gait.down)));
        }
      }
      const press = mix(1 - (f.stepping >= 0 ? 1 : 0), f.load, m);
      f.tilt += (tilt * (live && going ? Math.max(press, smooth(0.7, 1, (part - gait.up) / (1 - gait.up + gait.down))) : press) - f.tilt) * ease(16);

      // Height: the lowest part of the sole touches while the foot carries weight, and never sinks in.
      const lift = f.stepping >= 0 ? Math.sin(Math.PI * clamp(f.stepping)) : 0;
      q2.setFromAxisAngle(Y, f.s * f.open).multiply(turnBy(lift * 16 * f.low, 0, 0, q));
      f.sole.slerp(q2, 1 - m);
      q.setFromAxisAngle(v.set(1, 0, 0), f.tilt).multiply(f.sole);
      f.sole.setFromAxisAngle(Y, near(f.yaw - yaw)).multiply(q);
      const atHeel = v.copy(HEEL).applyQuaternion(f.sole).y, atBall = w.copy(BALL).applyQuaternion(f.sole).y, low = -Math.min(atHeel, atBall);
      if (live) {
        if (behind === behind) under = Math.max(behind - atHeel, before - atBall) - low; // heel and ball each on their own bit of ground
        under = Math.max(under, comes);
        f.ground -= lifted; // what it stands on stays where it is, however the body rises
      }
      f.ground += (under - f.ground) * ease(jumped ? 1e3 : !live ? 24 : going && !down ? 28 : 36);
      const air = clamp((part - gait.up) / (1 - gait.up + gait.down)), high = Math.max(low + 0.018 * Math.sin(Math.PI * air), SOLE + p[IS.footy] * size * small * kicks);
      f.y = f.ground + mix(low + lift * 0.055 * f.low, mix(high, low, f.load), going ? smooth(0, 0.25, m) : m); // up first, then forward
      // The toes stay flat as the heel comes up behind them.
      v.set(0, 0, 1).applyQuaternion(f.sole);
      f.toe.rotation.set(-clamp(Math.asin(clamp(-v.y, -1, 1)), 0, 0.85) * mix(1, smooth(0, 0.3, f.load), m), 0, 0, 'YXZ');
    }
    st.going = going;
    st.yaw = yaw;

    // On a slope the hips follow whichever foot carries them.
    const l = mix(1, sides.L.load, m) + 0.15, r = mix(1, sides.R.load, m) + 0.15;
    st.sink += ((sides.L.ground * l + sides.R.ground * r) / (l + r) - st.sink) * ease(mix(9, 3, smooth(0.2, 0.5, Math.abs(st.steep))));
    return landed;
  }

  /**
   * Where the middle of the hips belongs while walking, seen from the body. The recorded skeleton's legs were
   * longer than the person's, so it walked with bent knees; she walks tall.
   */
  function sway(out) {
    const c = state.centre, usual = name => mix(GAITS[gait.i].waves[name][0], GAITS[gait.i + 1].waves[name][0], gait.k), y = usual('hipy');
    return out.set(c[IS.hipx] * mix(0.5, 1, width), mix(y + 0.012, 0.976, gait.walk) + (c[IS.hipy] - y) * mix(1, 0.6, gait.walk), c[IS.hipz] - usual('hipz')).multiplyScalar(size).setY(out.y + SOLE);
  }

  /** Lowers the hips until both feet reach the ground, then bends each leg to its foot. `place` is the middle of the hips; the hips' own turn is already set. */
  function bend(dt, at, yaw, place) {
    const st = state, turn = bone.hips.quaternion;
    const local = f => v.copy(f.at).sub(at).applyAxisAngle(Y, -yaw).setY(f.y).add(f.roll);
    hips.copy(middle).applyQuaternion(turn).negate().add(place);
    hips.y += st.sink + st.even - live * 0.075 * smooth(0.15, 0.5, -st.steep); // going down, her knees stay a little bent
    let need = 0;
    for (const f of [sides.L, sides.R]) {
      // Left behind, a foot rolls up over its toes, which lets the leg reach further back.
      const late = smooth(0.24, 0.36, f.part) * (1 - smooth(0.62, 0.78, f.part)) * st.moving;
      f.roll.set(0, 0, 0);
      if (late > 0) {
        w.copy(f.thigh.position).applyQuaternion(turn).add(hips);
        const short = local(f).distanceTo(w) - size * 0.989, extra = clamp(short * 500, 0, 32) * late;
        if (extra > 0) {
          f.roll.copy(BALL).applyQuaternion(f.sole);
          f.sole.multiply(q.setFromAxisAngle(v.set(1, 0, 0), extra * RAD));
          f.roll.sub(v.copy(BALL).applyQuaternion(f.sole));
          f.toe.rotation.x = Math.max(-0.95, f.toe.rotation.x - extra * RAD * f.load);
        }
      }
      const firm = smooth(0.1, 0.8, mix(f.stepping < 0 ? 1 : 0, f.load, st.moving));
      w.copy(f.thigh.position).applyQuaternion(turn).add(hips);
      const to = local(f), flat = Math.hypot(to.x - w.x, to.z - w.z), full = size * mix(0.9978, 0.994, st.moving);
      need = Math.max(need, firm * (w.y - to.y - Math.sqrt(Math.max(0.01, full * full - flat * flat))));
    }
    // On a stair she stays a little low instead of bobbing; on the level a foot left behind lets go before it pulls her down.
    st.drop += (Math.min(need, live ? mix(0.12, 0.3, smooth(0.1, 0.4, Math.abs(st.steep))) : 0.3) - st.drop) * (1 - Math.exp(-(need > st.drop ? 40 : mix(9, 2.5, smooth(0.2, 0.6, Math.abs(st.steep)))) * dt));
    hips.y -= st.drop;
    bone.hips.position.copy(hips);

    for (const f of [sides.L, sides.R]) {
      const p = f.pose, m = st.moving;
      w.copy(f.thigh.position).applyQuaternion(turn).add(hips);
      d.copy(local(f)).sub(w);
      const far = d.length(), reach = clamp(far, Math.abs(thigh - shin) + 0.05, size * 0.9995);
      d.divideScalar(far);
      const a = (thigh * thigh - shin * shin + reach * reach) / (2 * reach), out = Math.sqrt(Math.max(0, thigh * thigh - a * a));
      const open = mix(f.s * f.open * 0.8, p[IS.knee] * RAD, m) + near(f.yaw - yaw) * 0.5;
      front.set(Math.sin(open), 0, Math.cos(open));
      front.addScaledVector(d, -front.dot(d)).normalize();
      knee.copy(d).multiplyScalar(a).addScaledVector(front, out);
      w.copy(knee).normalize(); // along the thigh
      f.forward = Math.atan2(w.z, -w.y);
      along(w, front, q).multiply(f.thighRest);
      f.thigh.quaternion.copy(q2.copy(turn).invert().multiply(q));
      w.copy(d).multiplyScalar(reach).sub(knee).normalize(); // along the shin
      along(w, front, q2).multiply(f.shinRest);
      f.shin.quaternion.copy(q).invert().multiply(q2);
      f.foot.quaternion.copy(q2).invert().multiply(f.sole);
    }
  }

  /** Standing, she sets one foot a little differently: `x` metres out, `z` forward. */
  function shuffle(side, x, z) {
    const f = sides[side], st = state;
    if (st.going || st.moving > 0.02 || !st.grounded || sides.L.stepping >= 0 || sides.R.stepping >= 0) return;
    f.shift.set(f.s * x, 0, z);
    f.stepping = 0; f.low = 0.45;
    f.from.copy(f.at); f.fromYaw = f.yaw;
  }

  /** What she stands on has moved and turned: her feet go with it. */
  function carry(dx, dz, turn, x, z, dy = 0) {
    const c = Math.cos(turn), s = Math.sin(turn), go = p => { const px = p.x - x, pz = p.z - z; p.x = x + dx + px * c + pz * s; p.z = z + dz - px * s + pz * c; };
    for (const f of [sides.L, sides.R]) { for (const p of [f.at, f.spot, f.from, f.heel, f.ball]) go(p); f.yaw += turn; f.spotYaw += turn; f.fromYaw += turn; }
    go(state.last); state.last.y += dy; if (state.level !== undefined) state.level += dy;
    if (state.yaw !== undefined) state.yaw += turn;
  }

  return { step, shuffle, armGait, carry, bend, sway, sides, gait, state, stand, middle, size, is: IS, get stride() { return sides.L.forward - sides.R.forward; } };
}
