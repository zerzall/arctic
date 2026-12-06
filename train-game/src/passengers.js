// Little low-poly passengers riding along: seated, standing, chatting.
import * as THREE from 'three';
import { GeoBuilder, M, mulberry32, clamp, lerp, damp, TAU } from './util.js';
import { FLOOR_Y } from './models.js';

const SHIRTS = [0xe05a47, 0x3f8fd8, 0xf2c230, 0x4fb477, 0xb06ad6, 0xf08a3c, 0x2aa7a0, 0xe86aa3, 0x7a8cff, 0xc9d94a];
const PANTS = [0x2c3e5a, 0x4a3a2c, 0x384a38, 0x5a2c3e, 0x3c3c48, 0x6a5a3c];
const SKINS = [0xf2c9a0, 0xe0a97a, 0xc58a5c, 0x8f5a3a, 0xf6d7b8, 0x6b4328];
const HAIRS = [0x2a1d14, 0x5a3a22, 0xc9962a, 0xd8d8d8, 0x8a2a1a, 0x1a1a22, 0xe6b04a];

const GENERIC = [
  'Lovely train, lovely day!', 'Toot the whistle again! My tea wobbles.', 'You’re doing great, driver!',
  'Have you tried the jukebox?', 'Psst… golden stars are hidden aboard.', 'I’d ride this loop forever.',
  'Choo choo! (Sorry. I can’t help it.)', 'Mind the gap between the carriages!', 'Is it just me, or is the engine singing?',
  'Seat 14B has the best view. Don’t tell anyone.', 'I packed seven sandwiches. Want one?',
];
const BY_ZONE = [
  ['Fresh pine air! Open the window wider.', 'I saw a deer back there. Or a very tall dog.'],
  ['The whole forest is on fire! The good kind.', 'Pumpkin pie waits in Amber Hollow!'],
  ['Brrr! Is that the aurora? It’s dancing!', 'Don’t lick the window. Trust me.'],
  ['Those rocks look like layered cake.', 'A hundred degrees of pure sunshine!'],
  ['Sunset over the sea. Best seat in the house.', 'I can smell salt and mangoes.'],
  ['Gumdrop hills?! I’m having second breakfast.', 'A rainbow gate! Make a wish!'],
  ['The city never sleeps, and neither does the neon.', 'Hold your hat, it’s a very tall viaduct.'],
  ['Did that ghost just wave at me?', 'Boo-tiful night for a ride.'],
];

function head(opts, rng) {
  const b = new GeoBuilder();
  b.sphere(0, 0.16, 0, 0.16, opts.skin, 1, 1, 1.05, 1);
  // eyes and nose
  b.box(-0.075, 0.2, -0.145, -0.045, 0.235, -0.12, 0x1b1b22);
  b.box(0.045, 0.2, -0.145, 0.075, 0.235, -0.12, 0x1b1b22);
  b.box(-0.02, 0.14, -0.165, 0.02, 0.18, -0.14, opts.skin);
  b.box(-0.05, 0.085, -0.15, 0.05, 0.1, -0.135, 0x8a3a3a);
  switch (opts.hat) {
    case 'cap':
      b.cyl(0, 0.3, 0, 0.17, 0.17, 0.08, 10, opts.accent);
      b.box(-0.12, 0.27, -0.28, 0.12, 0.3, -0.12, opts.accent);
      break;
    case 'top':
      b.cyl(0, 0.3, 0, 0.2, 0.2, 0.03, 10, 0x1d1e24);
      b.cyl(0, 0.43, 0, 0.12, 0.12, 0.26, 10, 0x1d1e24);
      b.cyl(0, 0.34, 0, 0.125, 0.125, 0.05, 10, opts.accent);
      break;
    case 'beanie':
      b.add(new THREE.SphereGeometry(0.175, 10, 6, 0, TAU, 0, Math.PI / 2), M(0, 0.2, 0), opts.accent);
      b.sphere(0, 0.39, 0, 0.05, 0xffffff, 0);
      break;
    case 'cone':
      b.cone(0, 0.42, 0, 0.17, 0.3, 8, opts.accent);
      b.sphere(0, 0.58, 0, 0.04, 0xffe27a, 0);
      break;
    case 'chef':
      b.cyl(0, 0.32, 0, 0.15, 0.15, 0.12, 10, 0xffffff);
      b.sphere(0, 0.43, 0, 0.18, 0xffffff, 1, 1, 0.7, 1);
      break;
    case 'bow':
      b.add(new THREE.ConeGeometry(0.06, 0.12, 5), M(-0.09, 0.34, 0, 0, 0, Math.PI / 2), opts.accent);
      b.add(new THREE.ConeGeometry(0.06, 0.12, 5), M(0.09, 0.34, 0, 0, 0, -Math.PI / 2), opts.accent);
      b.sphere(0, 0.34, 0, 0.04, opts.accent, 0);
      b.add(new THREE.SphereGeometry(0.168, 10, 6, 0, TAU, 0, Math.PI * 0.45), M(0, 0.17, 0.005), opts.hair);
      break;
    default:
      b.add(new THREE.SphereGeometry(0.168, 10, 6, 0, TAU, 0, Math.PI * 0.5), M(0, 0.17, 0.01), opts.hair);
      b.box(-0.17, 0.1, 0.0, 0.17, 0.25, 0.14, opts.hair);
  }
  return b.build();
}

function body(opts) {
  const b = new GeoBuilder();
  const s = opts.shirt, p = opts.pants;
  if (opts.sitting) {
    b.box(-0.2, 0.0, -0.1, 0.2, 0.58, 0.12, s);
    b.box(-0.19, -0.1, -0.5, -0.02, 0.07, 0.1, p);
    b.box(0.02, -0.1, -0.5, 0.19, 0.07, 0.1, p);
    b.box(-0.19, -0.5, -0.5, -0.03, -0.1, -0.34, p);
    b.box(0.03, -0.5, -0.5, 0.19, -0.1, -0.34, p);
    b.box(-0.2, -0.54, -0.55, -0.02, -0.46, -0.32, 0x2a2a30);
    b.box(0.02, -0.54, -0.55, 0.2, -0.46, -0.32, 0x2a2a30);
    for (const sx of [-1, 1]) b.box(sx * 0.255 - 0.045, 0.05, -0.32, sx * 0.255 + 0.045, 0.52, -0.1, s);
  } else {
    b.box(-0.2, 0.74, -0.11, 0.2, 1.35, 0.11, s);
    b.box(-0.19, 0.0, -0.09, -0.02, 0.78, 0.09, p);
    b.box(0.02, 0.0, -0.09, 0.19, 0.78, 0.09, p);
    b.box(-0.2, 0.0, -0.17, -0.02, 0.07, 0.1, 0x2a2a30);
    b.box(0.02, 0.0, -0.17, 0.2, 0.07, 0.1, 0x2a2a30);
    for (const sx of [-1, 1]) b.box(sx * 0.255 - 0.045, 0.76, -0.06, sx * 0.255 + 0.045, 1.32, 0.06, s);
    b.box(-0.2, 0.74, -0.115, 0.2, 0.84, 0.115, 0x2a2a30);
  }
  if (opts.scarf) b.box(-0.2, opts.sitting ? 0.5 : 1.27, -0.12, 0.2, opts.sitting ? 0.6 : 1.37, 0.12, opts.accent);
  if (opts.apron) b.box(-0.2, opts.sitting ? 0.0 : 0.76, -0.125, 0.2, opts.sitting ? 0.4 : 1.2, -0.1, 0xffffff);
  return b.build();
}

class Npc {
  constructor(def, mat, car) {
    this.def = def;
    this.car = car;
    const rng = def.rng;
    const opts = {
      shirt: def.shirt ?? SHIRTS[(rng() * SHIRTS.length) | 0], pants: PANTS[(rng() * PANTS.length) | 0],
      skin: SKINS[(rng() * SKINS.length) | 0], hair: HAIRS[(rng() * HAIRS.length) | 0], accent: SHIRTS[(rng() * SHIRTS.length) | 0],
      hat: def.hat ?? ['none', 'none', 'cap', 'top', 'beanie', 'cone', 'bow'][(rng() * 7) | 0],
      sitting: def.seated, scarf: def.scarf ?? rng() < 0.25, apron: def.apron,
    };
    this.group = new THREE.Group();
    this.group.position.set(def.x, def.y, def.z);
    this.group.rotation.y = def.yaw;
    const sc = def.scale ?? 1;
    this.group.scale.setScalar(sc);
    this.bodyMesh = new THREE.Mesh(body(opts), mat);
    this.bodyMesh.castShadow = true;
    this.headPivot = new THREE.Group();
    this.headPivot.position.set(0, def.seated ? 0.62 : 1.38, 0);
    this.headMesh = new THREE.Mesh(head(opts, rng), mat);
    this.headMesh.castShadow = true;
    this.headPivot.add(this.headMesh);
    this.group.add(this.bodyMesh, this.headPivot);
    if (def.shovel) {
      const sh = new GeoBuilder();
      sh.box(-0.02, 0.0, -0.9, 0.02, 0.04, 0.05, 0x7a5638);
      sh.box(-0.12, -0.02, -1.15, 0.12, 0.03, -0.88, 0x8a8f99);
      this.shovel = new THREE.Mesh(sh.build(), mat);
      this.shovel.position.set(0.0, 0.85, -0.18);
      this.group.add(this.shovel);
    }
    this.phase = rng() * 20;
    this.lineIdx = (rng() * 1000) | 0;
    this.lookAmt = 0;
    this.baseHeadY = this.headPivot.position.y;
    this.worldHead = new THREE.Vector3();
    this.name = def.name;
    this.lines = def.lines;
    this.sitting = !!def.seated;
    this.u = def.u; this.xx = def.x0;
    this.bubbleUntil = 0;
  }
}

export class Passengers {
  constructor(train) {
    this.train = train;
    this.npcs = [];
    this.rng = mulberry32(4242);
    const rng = this.rng;
    const seats = train.seats().filter((s) => !s.driver);
    const take = (carIndex, n, filter = () => true) => {
      const pool = seats.filter((s) => s.car === carIndex && !s.taken && filter(s));
      for (let i = pool.length - 1; i > 0; i--) { const j = (rng() * (i + 1)) | 0; [pool[i], pool[j]] = [pool[j], pool[i]]; }
      return pool.slice(0, n);
    };
    const names = ['Maple', 'Pip', 'Mrs. Quill', 'Otto', 'Juniper', 'Baxter', 'Coco', 'Ferdinand', 'Wren', 'Sprout', 'Gus', 'Bea', 'Mabel', 'Fitz', 'Nori', 'Tuck', 'Olive', 'Rufus', 'Dot', 'Ziggy'];
    let ni = 0;
    const addSeated = (s, lines, extra = {}) => {
      s.taken = true;
      const car = train.cars[s.car];
      const kid = rng() < 0.18;
      this.add(s.car, {
        rng: mulberry32(Math.floor(rng() * 1e9)), seated: true, x: s.x, y: s.y, z: s.u - (car.u0 + car.L / 2), yaw: s.yaw,
        name: names[ni++ % names.length], lines: lines || GENERIC, scale: kid ? 0.78 : 1, ...extra,
      });
    };
    for (const s of take(1, 12)) addSeated(s);
    for (const s of take(2, 4)) addSeated(s);
    for (const s of take(3, 3)) addSeated(s);
    for (const s of take(4, 2)) addSeated(s);
    // standing characters
    const stand = (carIndex, x, z, yaw, extra) => {
      const car = train.cars[carIndex];
      this.add(carIndex, { rng: mulberry32(Math.floor(rng() * 1e9)), seated: false, x, y: FLOOR_Y, z, yaw, name: names[ni++ % names.length], ...extra });
    };
    stand(2, 0.34, 5.2, -Math.PI / 2, { name: 'Chef Basil', hat: 'chef', apron: true, shirt: 0xffffff, lines: ['Fresh soup! Hot! Don’t touch! Yes touch! Okay no.', 'Today’s special: mystery stew with extra mystery.', 'Press E at the counter for a snack!'] });
    stand(0, 0.78, -1.15, Math.PI, { name: 'Stoker Bob', hat: 'cap', shirt: 0x6a5a4a, shovel: true, lines: ['More coal! The engine’s hungry.', 'Pressure’s good, boss. Keep her steady.', 'Press H to whistle! Hands on the cord.'] });
    stand(3, 0.1, 2.3, Math.PI * 0.6, { name: 'DJ Jules', hat: 'beanie', shirt: 0xb06ad6, lines: ['The jukebox has five moods. Press E!', 'This one’s a banger, and I’m the only judge.'] });
    stand(4, 0.55, 7.35, 0, { name: 'Lens Larry', hat: 'cap', lines: ['Say cheese… to the whole valley!', 'Hold Z to zoom — try the far mountains.', 'Press E on the deck for the big binoculars!'] });
    stand(1, -0.86, -6.75, -Math.PI / 2, { name: 'Conductor Cleo', hat: 'top', shirt: 0x24324a, scarf: true, lines: ['Tickets, please! …Oh, you’re the driver. Carry on!', 'Next stop is on the map in the lounge.', 'Mind the platform edge, and the platform edge’s edge.'] });
    this.train.npcBlockers = [];
    for (const n of this.npcs) if (!n.sitting) this.train.npcBlockers.push(n);
    this.current = null;
    this.bubble = null;
  }

  add(carIndex, def) {
    const car = this.train.cars[carIndex];
    def.u = car.u0 + car.L / 2 + def.z;
    def.x0 = def.x;
    const n = new Npc(def, this.train.mat, carIndex);
    car.group.add(n.group);
    this.npcs.push(n);
  }

  /** Returns { npc, text } if the player should see a speech bubble. */
  update(dt, time, player, zoneWeights, talkPressed) {
    const T = this.train;
    let best = null, bd = 1e9;
    let zone = 0, zb = 0;
    for (let i = 0; i < zoneWeights.length; i++) if (zoneWeights[i] > zb) { zb = zoneWeights[i]; zone = i; }
    for (const n of this.npcs) {
      n.phase += dt;
      const t = n.phase;
      // idle animation
      n.bodyMesh.position.y = Math.sin(t * 1.9) * 0.004;
      if (n.shovel) {
        n.bodyMesh.rotation.x = Math.sin(t * 2.4) * 0.14;
        n.shovel.position.z = -0.18 - Math.max(0, Math.sin(t * 2.4)) * 0.25;
        n.shovel.rotation.x = Math.sin(t * 2.4) * 0.5;
      }
      let ly = Math.sin(t * 0.45) * 0.55 + Math.sin(t * 1.3) * 0.12;
      let lx = Math.sin(t * 0.8) * 0.06;
      // look toward a nearby player
      const dx = player.x - n.def.x0, dz = player.u - n.def.u;
      const d = Math.hypot(dx, dz);
      const near = player.inside && d < 3.6;
      n.lookAmt = damp(n.lookAmt, near ? 1 : 0, 4, dt);
      if (n.lookAmt > 0.01) {
        // direction to the player in the NPC's frame
        const wx = dx, wz = dz; // x right, z back
        const yawWorld = Math.atan2(-wx, -wz); // facing (-sin, -cos)
        let rel = yawWorld - n.def.yaw;
        rel = Math.atan2(Math.sin(rel), Math.cos(rel));
        ly = lerp(ly, clamp(rel, -1.1, 1.1), n.lookAmt);
      }
      n.headPivot.rotation.y = ly;
      n.headPivot.rotation.x = lx;
      // pick the one the player is facing
      if (player.inside && player.mode !== 'chase' && d < 2.6) {
        const pyaw = player.yaw + (player.seat ? player.seat.yaw : 0);
        const fx = -Math.sin(pyaw), fz = -Math.cos(pyaw);
        const tx = -dx / Math.max(d, 1e-3), tz = -dz / Math.max(d, 1e-3);
        if (fx * tx + fz * tz > 0.35 && d < bd) { bd = d; best = n; }
      }
    }
    if (best !== this.current) {
      this.current = best;
      if (best) best.lineIdx++;
    }
    if (this.current && talkPressed) this.current.lineIdx++;
    if (!this.current) return null;
    const n = this.current;
    const pool = (n.lines && n.lines !== GENERIC) ? n.lines : null;
    const zl = BY_ZONE[zone];
    let text;
    if (pool) text = pool[n.lineIdx % pool.length];
    else {
      const all = n.lineIdx % 2 === 0 ? zl : GENERIC;
      text = all[(n.lineIdx >> 1) % all.length];
    }
    n.headMesh.getWorldPosition(n.worldHead);
    n.worldHead.addScaledVector(T.cars[n.car].ay, 0.42 * (n.def.scale ?? 1));
    return { npc: n, text, name: n.name, pos: n.worldHead };
  }
}
