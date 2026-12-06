// The person walking around inside (and, at stations, outside) the train, plus the camera rig.
import * as THREE from 'three';
import { clamp, lerp, damp, dampAngle, approach, smoothstep, TAU } from './util.js';
import { FLOOR_Y } from './models.js';
import { makeFrame } from './track.js';

const EYE = 1.62;
const RADIUS = 0.24;
const WALK = 2.2;
const RUN = 4.3;

const _e = new THREE.Euler();
const _q = new THREE.Quaternion();
const _q2 = new THREE.Quaternion();
const _p = new THREE.Vector3();
const _v = new THREE.Vector3();
const _p2 = new THREE.Vector3();
const _m4 = new THREE.Matrix4();
const _fr = makeFrame();

export class Player {
  constructor(train, field) {
    this.train = train;
    this.field = field;
    this.track = train.track;
    this.mode = 'walk'; // walk | seat | outside | chase
    this.u = 20;
    this.x = 0;
    this.yaw = 0;
    this.pitch = 0;
    this.jump = 0;
    this.vy = 0;
    this.vu = 0;
    this.vx = 0;
    this.seat = null;
    this.bob = 0;
    this.bobAmt = 0;
    this.bump = 0;
    this.bumpV = 0;
    this.fov = 72;
    this.zoomHeld = false;
    this.zoomLevel = 0;
    this.chase = { yaw: 0.6, pitch: 0.28, dist: 26, target: new THREE.Vector3(), init: false };
    this.prompt = null;
    this.camPos = new THREE.Vector3();
    this.camQuat = new THREE.Quaternion();
    this.inside = true;
    this.carIndex = 0;
    this.stepTimer = 0;
    this.walking = false;
    this.footstep = false;
    this.prevMode = 'walk';
    // outside (platform) state
    this.world = new THREE.Vector3();
    this.worldYaw = 0;
    this.worldVy = 0;
    this.worldGround = 0;
    this.leaveSeatPos = null;
    this.events = [];
    this.talkTarget = null;
    this.roll = 0;
    this.lastZoomBtn = false;
  }

  get seated() { return this.mode === 'seat'; }
  get driving() { return this.mode === 'seat' && this.seat && this.seat.driver; }

  placeAt(u, x, yaw = 0) {
    this.u = u; this.x = x; this.yaw = yaw; this.pitch = 0;
    this.mode = 'walk'; this.seat = null; this.vu = 0; this.vx = 0; this.jump = 0; this.vy = 0;
  }

  sit(seat) {
    this.leaveSeatPos = { u: this.u, x: this.x, yaw: this.yaw };
    seat.taken = true;
    this.seat = seat;
    this.mode = 'seat';
    this.u = seat.u; this.x = seat.x;
    this.yaw = 0;
    this.pitch = 0;
    this.events.push({ type: seat.driver ? 'sitDriver' : 'sit' });
  }

  stand() {
    if (!this.seat) return;
    const seat = this.seat;
    seat.taken = false;
    const T = this.train;
    const tries = [];
    const base = this.leaveSeatPos || { u: seat.u, x: 0 };
    if (seat.driver) tries.push([seat.u + 0.9, 0], [seat.u + 0.9, -0.6], [seat.u + 1.2, 0.3]);
    tries.push([seat.u, 0], [seat.u + 0.5, 0], [seat.u - 0.5, 0], [seat.u, Math.sign(seat.x || 1) * -0.5], [base.u, base.x]);
    let ok = false;
    for (const [u, x] of tries) {
      if (!T.blocked(u, x, RADIUS)) { this.u = u; this.x = x; ok = true; break; }
    }
    if (!ok) { this.u = base.u; this.x = base.x; }
    this.mode = 'walk';
    this.seat = null;
    this.yaw = seat.driver ? 0 : this.yaw;
    this.events.push({ type: 'stand' });
  }

  /** Try to move in train space with wall sliding. */
  move(du, dx) {
    const T = this.train;
    const nu = this.u + du, nx = this.x + dx;
    if (!T.blocked(nu, nx, RADIUS)) { this.u = nu; this.x = nx; return; }
    if (!T.blocked(nu, this.x, RADIUS)) { this.u = nu; return; }
    if (!T.blocked(this.u, nx, RADIUS)) { this.x = nx; return; }
    // tiny steps to hug corners
    if (du && !T.blocked(this.u + du * 0.3, this.x, RADIUS)) this.u += du * 0.3;
    if (dx && !T.blocked(this.u, this.x + dx * 0.3, RADIUS)) this.x += dx * 0.3;
  }

  // -------------------------------------------------------------------------------- update
  update(dt, I, ctx) {
    const T = this.train;
    const look = ctx.sensitivity ?? 1;
    const lookX = (I.dx * I.sens + I.touch.lookX * dt * 2.2) * look;
    const lookY = (I.dy * I.sens + I.touch.lookY * dt * 2.2) * look;
    I.touch.lookX = 0; I.touch.lookY = 0;
    this.events.length = 0;

    // zoom (binoculars): hold Z, or the wheel
    this.zoomHeld = I.down('KeyZ') || ctx.zoomForced;
    if (I.wheel) this.zoomLevel = clamp(this.zoomLevel - I.wheel * 0.12, 0, 0.8);
    const zoomTarget = (this.zoomHeld ? 0.72 : 0) + this.zoomLevel;
    this.zoomAmt = damp(this.zoomAmt || 0, clamp(zoomTarget, 0, 0.88), 8, dt);
    const fovTarget = (ctx.baseFov ?? 72) * (1 - this.zoomAmt);
    this.fov = damp(this.fov, fovTarget, 12, dt);
    const lookScale = clamp(this.fov / 72, 0.25, 1.1);

    if (this.mode === 'chase') this.updateChase(dt, I, lookX, lookY);
    else if (this.mode === 'outside') this.updateOutside(dt, I, lookX * lookScale, lookY * lookScale, ctx);
    else {
      // look
      this.yaw -= lookX * lookScale;
      this.pitch = clamp(this.pitch - lookY * lookScale, -1.45, 1.45);
      if (this.mode === 'seat') {
        const lim = this.seat && this.seat.driver ? 1.9 : 2.4;
        this.yaw = clamp(this.yaw, -lim, lim);
        this.pitch = clamp(this.pitch, -1.0, 1.2);
      }
      this.yaw = ((this.yaw + Math.PI) % TAU + TAU) % TAU - Math.PI;
      this.updateInside(dt, I, ctx);
    }
    this.findPrompt(I, ctx);
  }

  updateInside(dt, I, ctx) {
    const T = this.train;
    const run = I.down('ShiftLeft') || I.down('ShiftRight');
    let mx = 0, mz = 0;
    if (this.mode === 'walk') {
      const fwd = (I.down('KeyW') || I.down('ArrowUp') ? 1 : 0) - (I.down('KeyS') || I.down('ArrowDown') ? 1 : 0) + -I.touch.my;
      const str = (I.down('KeyD') ? 1 : 0) - (I.down('KeyA') ? 1 : 0) + (I.down('ArrowRight') ? 0.0 : 0) + I.touch.mx;
      const turn = (I.down('ArrowLeft') ? 1 : 0) - (I.down('ArrowRight') ? 1 : 0);
      this.yaw += turn * 1.8 * dt;
      const l = Math.hypot(fwd, str);
      const k = l > 1 ? 1 / l : 1;
      const sp = (run ? RUN : WALK) * (ctx.cabinSpeedMul ?? 1);
      const sy = Math.sin(this.yaw), cy = Math.cos(this.yaw);
      // forward vector in (x, z): (-sin, -cos); right: (cos, -sin)
      mx = (-sy * fwd + cy * str) * k * sp;
      mz = (-cy * fwd - sy * str) * k * sp;
      this.vx = damp(this.vx, mx, 14, dt);
      this.vu = damp(this.vu, mz, 14, dt);
      this.move(this.vu * dt, this.vx * dt);
      // jump
      if (this.jump === 0 && I.hit('Space') && !ctx.spaceIsBrake) { this.vy = 4.9; this.jump = 0.001; this.events.push({ type: 'jump' }); }
      if (this.jump > 0) {
        this.vy -= 17 * dt;
        this.jump += this.vy * dt;
        if (this.jump <= 0) { this.jump = 0; this.vy = 0; this.events.push({ type: 'land' }); }
      }
      const moving = Math.hypot(this.vx, this.vu);
      this.walking = moving > 0.4 && this.jump === 0;
      this.bobAmt = damp(this.bobAmt, this.walking ? Math.min(1, moving / RUN + 0.35) : 0, 8, dt);
      const prevPhase = this.bob;
      this.bob += moving * dt * 2.1;
      this.footstep = this.walking && Math.floor(this.bob / Math.PI) !== Math.floor(prevPhase / Math.PI);
    } else {
      this.vx = this.vu = 0;
      this.walking = false;
      this.footstep = false;
      this.bobAmt = damp(this.bobAmt, 0, 8, dt);
    }
    this.poseInside(dt, ctx);
  }

  poseInside(dt, ctx) {
    const T = this.train;
    const t = ctx.time;
    const vib = clamp(Math.abs(T.v) / 28, 0, 1);
    // joint bumps are springs on the camera
    if (ctx.joints) this.bumpV -= ctx.joints * (0.55 + Math.random() * 0.35) * vib;
    this.bumpV += (-this.bump * 160 - this.bumpV * 14) * dt;
    this.bump += this.bumpV * dt;
    this.bump = clamp(this.bump, -0.03, 0.03);
    const shake = ctx.shake ?? 0;
    const sx = Math.sin(t * 1.7) * 0.004 * vib + Math.sin(t * 29) * 0.0012 * vib * (1 + shake * 3);
    const sy = (Math.sin(t * 23) * 0.0016 + Math.sin(t * 41.3) * 0.001) * vib * (1 + shake * 3) + this.bump;
    const lat = clamp(T.v * T.v * T.curv, -3, 3);
    this.roll = damp(this.roll, -lat * 0.006 + Math.sin(t * 0.9) * 0.0016 * vib, 4, dt);
    let eyeY, x = this.x, u = this.u;
    if (this.mode === 'seat') {
      eyeY = this.seat.y + 0.76;
    } else {
      eyeY = FLOOR_Y + EYE + this.jump;
      const b = Math.sin(this.bob) * 0.012 * this.bobAmt;
      eyeY += Math.abs(Math.sin(this.bob)) * 0.035 * this.bobAmt;
      x += b;
    }
    const ci = T.toWorld(u, x + sx, eyeY + sy, this.camPos, this.camQuat);
    this.carIndex = ci < 0 ? this.carIndex : ci;
    const yaw = this.yaw + (this.mode === 'seat' && this.seat ? this.seat.yaw : 0);
    _e.set(this.pitch, yaw, this.roll, 'YXZ');
    _q.setFromEuler(_e);
    this.camQuat.multiply(_q);
    this.inside = true;
  }

  // -------------------------------------------------------------------------------- chase camera
  updateChase(dt, I, lookX, lookY) {
    const T = this.train;
    const c = this.chase;
    c.yaw -= lookX * 1.2;
    c.pitch = clamp(c.pitch + lookY * 1.0, -0.2, 1.25);
    if (I.wheel) c.dist = clamp(c.dist * (1 + I.wheel * 0.1), 8, 90);
    const car = T.cars[2];
    _p.copy(car.pos).addScaledVector(car.ay, 2.6);
    if (!c.init) { c.target.copy(_p); c.init = true; }
    c.target.lerp(_p, 1 - Math.exp(-14 * dt));
    const cp = Math.cos(c.pitch), sp = Math.sin(c.pitch);
    _v.set(Math.sin(c.yaw) * cp, sp, Math.cos(c.yaw) * cp).multiplyScalar(c.dist);
    // rotate the offset into the car frame
    _p2.copy(c.target)
      .addScaledVector(car.ax, _v.x)
      .addScaledVector(car.ay, _v.y)
      .addScaledVector(car.az, _v.z);
    // never sit inside a hillside: pull the camera in along the line of sight
    let fr = 1;
    const steps = 9;
    for (let k = 1; k <= steps; k++) {
      const t = k / steps;
      const px = c.target.x + (_p2.x - c.target.x) * t, pz = c.target.z + (_p2.z - c.target.z) * t;
      const py = c.target.y + (_p2.y - c.target.y) * t;
      if (py < this.field.height(px, pz) + 1.0) { fr = Math.max(0.1, (k - 1.4) / steps); break; }
    }
    c.fr = c.fr === undefined ? fr : damp(c.fr, fr, fr < c.fr ? 22 : 2.5, dt);
    this.camPos.copy(c.target).lerp(_p2, c.fr);
    const gh = this.field.height(this.camPos.x, this.camPos.z) + 1.1;
    if (this.camPos.y < gh) this.camPos.y = gh;
    const m = _m4.lookAt(this.camPos, c.target, car.ay);
    this.camQuat.setFromRotationMatrix(m);
    this.inside = false;
    this.walking = false;
    this.footstep = false;
    this.vx = this.vu = 0;
  }

  toggleChase() {
    if (this.mode === 'chase') {
      this.mode = this.prevMode === 'seat' && this.seat ? 'seat' : 'walk';
    } else if (this.mode === 'walk' || this.mode === 'seat') {
      this.prevMode = this.mode;
      this.mode = 'chase';
      this.chase.init = false;
      this.chase.fr = undefined;
    }
  }

  // -------------------------------------------------------------------------------- outside at stations
  /** Platform beside the train at the current station, or null. */
  stationHere() {
    const T = this.track, tr = this.train;
    if (Math.abs(tr.v) > 0.25) return null;
    for (const st of T.stations) {
      const e = T.delta(tr.s, st.stopS);
      if (e > -70 && e < 8) return st;
    }
    return null;
  }

  groundAt(x, z) {
    const T = this.track;
    const o = this._nr || (this._nr = { d: 0, s: 0, y: 0, lat: 0, i: 0 });
    T.nearest(x, z, o);
    for (const st of T.stations) {
      const ds = T.delta(o.s, st.sc);
      if (Math.abs(ds) < 57 && o.lat > 2.0 && o.lat < 7.1) return o.y + 1.1;
    }
    return this.field.height(x, z);
  }

  exitTrain(doorU) {
    const T = this.train;
    const st = this.stationHere();
    if (!st) return false;
    T.toWorld(doorU, 3.0, 1.1, _p, null);
    this.world.copy(_p);
    this.world.y = this.groundAt(_p.x, _p.z);
    // heading: facing away from the train (to the right)
    const car = T.cars[T.carIndexAt(doorU) < 0 ? 0 : T.carIndexAt(doorU)];
    this.worldYaw = Math.atan2(-car.ax.x, -car.ax.z);
    this.mode = 'outside';
    this.seat && (this.seat.taken = false);
    this.seat = null;
    this.pitch = 0;
    this.worldVy = 0;
    this.events.push({ type: 'exit', station: st });
    return true;
  }

  /** Climb back aboard through the nearest door. */
  boardTrain() {
    const T = this.train;
    let best = null, bd = 1e9;
    for (const c of T.cars) {
      for (const dz of c.def.doors || []) {
        T.toWorld(c.u0 + c.L / 2 + dz, 2.6, 1.2, _p, null);
        const d = _p.distanceTo(this.world);
        if (d < bd) { bd = d; best = { u: c.u0 + c.L / 2 + dz }; }
      }
    }
    if (!best || bd > 4.5) return false;
    this.placeAt(best.u, 0.7, Math.PI / 2);
    this.mode = 'walk';
    this.events.push({ type: 'board' });
    return true;
  }

  updateOutside(dt, I, lookX, lookY, ctx) {
    const run = I.down('ShiftLeft') || I.down('ShiftRight');
    this.yaw -= lookX; // world yaw offset
    this.worldYaw -= lookX;
    this.pitch = clamp(this.pitch - lookY, -1.4, 1.4);
    const fwd = (I.down('KeyW') || I.down('ArrowUp') ? 1 : 0) - (I.down('KeyS') || I.down('ArrowDown') ? 1 : 0) - I.touch.my;
    const str = (I.down('KeyD') ? 1 : 0) - (I.down('KeyA') ? 1 : 0) + I.touch.mx;
    const l = Math.hypot(fwd, str);
    const k = l > 1 ? 1 / l : 1;
    const sp = run ? RUN : WALK + 0.4;
    const sy = Math.sin(this.worldYaw), cy = Math.cos(this.worldYaw);
    const mx = (-sy * fwd + cy * str) * k * sp;
    const mz = (-cy * fwd - sy * str) * k * sp;
    this.vx = damp(this.vx, mx, 12, dt);
    this.vu = damp(this.vu, mz, 12, dt);
    let nx = this.world.x + this.vx * dt, nz = this.world.z + this.vu * dt;
    // keep off the train and out of the weeds
    const o = this._nr || (this._nr = { d: 0, s: 0, y: 0, lat: 0, i: 0 });
    this.track.nearest(nx, nz, o);
    if (Math.abs(o.lat) < 1.9 && this.groundAt(nx, nz) < o.y + 1.0) { nx = this.world.x; nz = this.world.z; }
    const st = this.stationHere() || this.nearestStation();
    if (st) {
      const i = Math.round(this.track.wrap(st.sc) / this.track.ds) % this.track.n;
      const dx = nx - this.track.px[i], dz = nz - this.track.pz[i];
      const dd = Math.hypot(dx, dz);
      if (dd > 95) { nx = this.world.x; nz = this.world.z; this.events.push({ type: 'toofar' }); }
    }
    this.world.x = nx; this.world.z = nz;
    const ground = this.groundAt(nx, nz);
    if (I.hit('Space') && this.world.y <= ground + 0.02) this.worldVy = 5.0;
    this.worldVy -= 17 * dt;
    this.world.y += this.worldVy * dt;
    if (this.world.y < ground) { this.world.y = ground; this.worldVy = 0; }
    this.walking = Math.hypot(this.vx, this.vu) > 0.4 && this.world.y <= ground + 0.05;
    this.bobAmt = damp(this.bobAmt, this.walking ? 1 : 0, 8, dt);
    const prev = this.bob;
    this.bob += Math.hypot(this.vx, this.vu) * dt * 2.1;
    this.footstep = this.walking && Math.floor(this.bob / Math.PI) !== Math.floor(prev / Math.PI);
    this.camPos.set(this.world.x, this.world.y + EYE + Math.abs(Math.sin(this.bob)) * 0.035 * this.bobAmt, this.world.z);
    _e.set(this.pitch, this.worldYaw, 0, 'YXZ');
    this.camQuat.setFromEuler(_e);
    this.inside = false;
  }

  nearestStation() {
    const T = this.track;
    let best = null, bd = 1e9;
    for (const st of T.stations) {
      const i = Math.round(T.wrap(st.sc) / T.ds) % T.n;
      const d = Math.hypot(T.px[i] - this.world.x, T.pz[i] - this.world.z);
      if (d < bd) { bd = d; best = st; }
    }
    return best;
  }

  // -------------------------------------------------------------------------------- interaction prompt
  findPrompt(I, ctx) {
    this.prompt = null;
    const T = this.train;
    if (this.mode === 'chase') return;
    if (this.mode === 'outside') {
      const near = this.nearestDoorDistance();
      if (near < 4.5) this.prompt = { text: 'Climb back aboard', key: 'E', act: () => this.boardTrain() };
      return;
    }
    if (this.mode === 'seat') {
      this.prompt = { text: this.seat.driver ? 'Leave the driver’s seat' : 'Stand up', key: 'E', act: () => this.stand() };
      return;
    }
    // walking
    let best = null, bd = 1e9;
    const consider = (item, d, maxD) => {
      if (d < maxD && d < bd) { bd = d; best = item; }
    };
    for (const s of T.seats()) {
      if (s.taken || s.car !== this.carIndex) continue;
      const d = Math.hypot(s.u - this.u, s.x - this.x);
      consider({ text: s.driver ? 'Take the driver’s seat' : 'Sit down', key: 'E', act: () => this.sit(s) }, d, s.driver ? 1.25 : 1.3);
    }
    for (const it of T.interactables()) {
      const d = Math.hypot(it.u - this.u, it.x - this.x);
      consider({ text: it.label, key: 'E', act: () => this.events.push({ type: it.type, item: it }) }, d, it.r);
    }
    // door to the platform
    const st = this.stationHere();
    if (st && this.x > 0.45) {
      const car = T.cars[this.carIndex];
      for (const dz of car.def.doors || []) {
        const du = car.u0 + car.L / 2 + dz;
        const d = Math.abs(du - this.u);
        consider({ text: 'Step out onto the platform', key: 'E', act: () => this.exitTrain(du) }, d * 0.5, 0.75);
      }
    }
    // loco fittings
    this.prompt = best;
  }

  nearestDoorDistance() {
    const T = this.train;
    let bd = 1e9;
    for (const c of T.cars) for (const dz of c.def.doors || []) {
      T.toWorld(c.u0 + c.L / 2 + dz, 2.6, 1.2, _p, null);
      bd = Math.min(bd, _p.distanceTo(this.world));
    }
    return bd;
  }
}
