// Golden stars: floating over the rails, waiting on platforms, and hidden inside the carriages.
import * as THREE from 'three';
import { mulberry32, clamp } from './util.js';
import { makeFrame } from './track.js';
import { Puffs } from './train.js';
import { ZONE_COUNT, ZONES } from './config.js';
import { FLOOR_Y } from './models.js';

function starGeometry() {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 0.26 : 0.58;
    const a = Math.PI / 2 + (i / 10) * Math.PI * 2;
    pts.push(new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r));
  }
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts), { depth: 0.2, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 1, curveSegments: 1 });
  g.translate(0, 0, -0.1);
  return g;
}

const INTERIOR = [
  { car: 0, x: -0.6, y: 2.3, z: 3.2 },
  { car: 1, x: 0.0, y: 2.4, z: -6.2 },
  { car: 2, x: 1.0, y: 3.0, z: 5.2 },
  { car: 3, x: -1.05, y: 3.15, z: 4.9 },
  { car: 4, x: 0.0, y: 2.8, z: 7.7 },
];

export class Stars {
  constructor(scene, train, track) {
    this.track = track;
    this.train = train;
    this.geo = starGeometry();
    this.mat = new THREE.MeshLambertMaterial({ color: 0xffd23a, emissive: 0xff9a00, emissiveIntensity: 0.65 });
    this.items = [];
    const rng = mulberry32(777);
    const fr = makeFrame();
    const L = track.L;
    // along the rails: five per region
    for (let z = 0; z < ZONE_COUNT; z++) {
      const s0 = L * (z / ZONE_COUNT), s1 = L * ((z + 1) / ZONE_COUNT);
      for (let k = 0; k < 5; k++) {
        let s = s0 + (s1 - s0) * ((k + 0.5) / 5) + (rng() - 0.5) * 80;
        // keep clear of stations where the train is slow anyway
        if (track.stationMask(s) > 0.2) s += 160;
        track.frameAt(s, fr);
        const lat = (rng() - 0.5) * 1.6;
        const h = 2.2 + rng() * 1.2;
        const p = fr.pos.clone().addScaledVector(fr.right, lat).addScaledVector(fr.up, h);
        this.items.push({ kind: 'rail', s, pos: p, got: false, scale: 1, fade: 0, zone: z });
      }
    }
    // on platforms
    track.stations.forEach((st, i) => {
      const s = st.sc + (rng() - 0.5) * 50;
      track.frameAt(s, fr);
      const p = fr.pos.clone().addScaledVector(fr.right, 5.0).addScaledVector(fr.up, 2.4);
      this.items.push({ kind: 'platform', s, pos: p, got: false, scale: 1, fade: 0, zone: i, station: i });
    });
    this.mesh = new THREE.InstancedMesh(this.geo, this.mat, this.items.length);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = false;
    scene.add(this.mesh);
    // inside the train
    this.inside = INTERIOR.map((d) => {
      const m = new THREE.Mesh(this.geo, this.mat);
      m.scale.setScalar(0.5);
      m.position.set(d.x, d.y, d.z);
      train.cars[d.car].group.add(m);
      return { ...d, mesh: m, got: false, fade: 0 };
    });
    this.total = this.items.length + this.inside.length;
    this.count = 0;
    this.burst = new Puffs(80, 0xffd23a);
    scene.add(this.burst.points);
    this.dummy = new THREE.Object3D();
    this.events = [];
  }

  reset() {
    for (const it of this.items) { it.got = false; it.scale = 1; }
    for (const it of this.inside) { it.got = false; it.mesh.visible = true; it.mesh.scale.setScalar(0.5); }
    this.count = 0;
  }

  collect(pos, n) {
    for (let i = 0; i < 12; i++) {
      const a = Math.random() * Math.PI * 2, b = (Math.random() - 0.3) * 3;
      this.burst.emit(pos.x, pos.y, pos.z, Math.cos(a) * 4, b + 2, Math.sin(a) * 4, 0.9, 0.5, 0.2, 0.95);
    }
    this.count++;
    this.events.push({ type: 'star', n: this.count });
  }

  update(dt, time, player) {
    const T = this.track, tr = this.train;
    this.events.length = 0;
    const d = this.dummy;
    let idx = 0;
    for (const it of this.items) {
      if (!it.got) {
        if (it.kind === 'rail') {
          const ds = T.delta(tr.s, it.s);
          if (Math.abs(ds) < 3.6 && (player.mode !== 'outside')) { it.got = true; this.collect(it.pos, it.zone); }
        } else if (player.mode === 'outside' && it.pos.distanceToSquared(player.camPos) < 2.6 * 2.6) {
          it.got = true; this.collect(it.pos, it.zone);
        }
      }
      it.scale = it.got ? Math.max(0, it.scale - dt * 5) : Math.min(1, it.scale + dt * 3);
      d.position.copy(it.pos);
      d.position.y += Math.sin(time * 2 + idx) * 0.14;
      d.rotation.set(0, time * 1.7 + idx * 0.9, Math.sin(time + idx) * 0.1);
      const sc = it.scale * (1 + 0.06 * Math.sin(time * 5 + idx));
      d.scale.setScalar(sc * 1.0);
      d.updateMatrix();
      this.mesh.setMatrixAt(idx++, d.matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
    // interior stars
    if (player.inside && player.mode !== 'chase') {
      for (const it of this.inside) {
        if (it.got) continue;
        const car = tr.cars[it.car];
        const u = car.u0 + car.L / 2 + it.z;
        if (Math.hypot(player.u - u, player.x - it.x) < 0.95 && Math.abs((1.2 + 1.62 + player.jump) - it.y) < 1.5) {
          it.got = true;
          it.mesh.visible = false;
          const wp = new THREE.Vector3(it.x, it.y, it.z).applyMatrix4(car.mat);
          this.collect(wp, 0);
        }
      }
    }
    for (const it of this.inside) {
      if (it.got) continue;
      it.mesh.rotation.y = time * 1.7;
      it.mesh.position.y = it.y + Math.sin(time * 2 + it.z) * 0.06;
    }
    this.burst.update(dt);
    return this.events;
  }
}
