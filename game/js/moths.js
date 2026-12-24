// Glow moths: they come to her for the places she finds, flutter about her shoulders, and one of them leads her
// towards a place somebody has told her about.
import * as THREE from 'three';
import { night, time } from './shading.js';

const TINTS = [0xffcf8a, 0x8fe4ff, 0xd9b2ff, 0xb8ffc4], GOLD = 0xffc24a, KINDS = [[1, 1], [10, 2], [20, 4], [38, 6]];

export function createMoths(scene) {
  const wing = new THREE.BufferGeometry(); // two lobes, hinged where the body is
  wing.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.02, 0.045, 0, 0.05, 0.075, 0, 0.018, 0.06, 0, -0.012, 0, 0, -0.012, 0.045, 0, -0.045, 0.02, 0, -0.06], 3));
  wing.setIndex([0, 1, 2, 0, 2, 3, 0, 3, 4, 4, 3, 5, 4, 5, 6]);
  const spot = document.createElement('canvas'), c = spot.getContext('2d'); spot.width = spot.height = 64;
  const g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.16, 'rgba(255,255,255,.5)'); g.addColorStop(0.5, 'rgba(255,255,255,.09)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = g; c.fillRect(0, 0, 64, 64);
  const map = new THREE.CanvasTexture(spot);
  const all = Array.from({ length: 6 }, (_, k) => {
    const group = new THREE.Group(), colour = new THREE.Color(TINTS[k % 4]), skin = new THREE.MeshBasicMaterial({ color: colour, side: THREE.DoubleSide, fog: true });
    const wings = [1, -1].map(s => { const w = new THREE.Mesh(wing, skin); w.scale.x = s; group.add(w); return w; });
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map, color: colour, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false }));
    glow.scale.setScalar(0.5); group.add(glow);
    group.visible = false; group.renderOrder = 5; group.userData.stay = true; group.userData.unmirrored = true;
    scene.add(group);
    return { group, wings, glow, skin, at: new THREE.Vector3(), v: new THREE.Vector3(), fresh: true, k };
  });
  let many = 0, lead = null;
  const want = new THREE.Vector3(), step = new THREE.Vector3();
  return {
    all,
    /** So many places she has found. */
    count(n) {
      many = KINDS.reduce((m, [from, to]) => (n >= from ? to : m), 0);
      for (const m of all) { const hue = n >= 38 ? GOLD : TINTS[m.k % 4]; m.skin.color.setHex(hue).multiplyScalar(1.5); m.glow.material.color.setHex(hue); }
    },
    /** The spot the first of them leads to, or null. */
    lead(spot) { lead = spot; },
    update(dt, at, tall, show) {
      const t = time.value, gap = lead ? Math.hypot(lead.x - at.x, lead.z - at.z) : 0;
      for (const m of all) {
        const on = show && (m.k < many || (m.k === 0 && !!lead));
        m.group.visible = on;
        if (!on) { m.fresh = true; continue; }
        const o = m.k * 2.1, leads = m.k === 0 && lead && gap > 4;
        if (leads) { // a few steps ahead on the way there, coming back now and then as if to ask whether she follows
          const far = 2.1 + 1.1 * Math.sin(t * 0.8), l = gap || 1;
          const dx = (lead.x - at.x) / l, dz = (lead.z - at.z) / l, side = 0.55 + 0.25 * Math.sin(t * 1.1); // to one side, or her own head would hide it
          want.set(at.x + dx * far - dz * side, at.y + tall * (1.5 + 0.12 * Math.sin(t * 1.7)), at.z + dz * far + dx * side);
        } else {
          const a = t * (0.5 + 0.07 * m.k) * (m.k % 2 ? -1 : 1) + o, r = 0.75 + 0.3 * Math.sin(t * 0.6 + o);
          want.set(at.x + Math.cos(a) * r, at.y + tall * (1.25 + 0.4 * Math.sin(t * 0.9 + o * 1.7)), at.z + Math.sin(a) * r);
        }
        if (m.fresh || m.at.distanceToSquared(want) > 400) { m.at.copy(want); m.v.set(0, 0, 0); m.fresh = false; }
        step.subVectors(want, m.at).multiplyScalar(9).addScaledVector(m.v, -4.2);
        m.v.addScaledVector(step, Math.min(dt, 0.05));
        m.at.addScaledVector(m.v, Math.min(dt, 0.05));
        m.group.position.copy(m.at); m.group.position.y += 0.03 * Math.sin(t * 11 + o);
        if (m.v.x * m.v.x + m.v.z * m.v.z > 0.01) m.group.rotation.y = Math.atan2(m.v.x, m.v.z);
        const flap = 0.35 + 0.95 * Math.sin(t * (leads ? 25 : 19) + o);
        m.wings[0].rotation.z = flap; m.wings[1].rotation.z = -flap;
        m.glow.material.opacity = (0.32 + 0.4 * night.value) * (0.85 + 0.15 * Math.sin(t * 5 + o));
        m.glow.scale.setScalar(leads ? 0.62 : 0.42);
      }
    },
  };
}
