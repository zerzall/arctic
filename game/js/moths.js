// Glow moths: they come to her for the places she finds, flutter about her shoulders, and one of them leads her
// towards a place somebody has told her about.
import * as THREE from 'three';
import { night, time } from './shading.js';

const TINTS = [0xffcf8a, 0x8fe4ff, 0xd9b2ff, 0xb8ffc4], GOLD = 0xffc24a, KINDS = [[1, 1], [10, 2], [20, 4], [38, 6]];

/** The two wings of one side, hinged at the left edge: pale cloth held by veins, darker towards the hem, with an eye on either wing. */
function wings() {
  const c = document.createElement('canvas'), g = c.getContext('2d'), W = 128, H = 166; c.width = W; c.height = H;
  const fore = new Path2D('M2 84 C 14 50, 52 8, 104 4 C 124 4, 127 14, 120 30 C 112 52, 92 74, 62 86 C 40 94, 16 94, 2 84 Z'), hind = new Path2D('M2 84 C 24 80, 62 82, 84 98 C 102 112, 98 132, 82 138 C 74 142, 66 138, 62 146 C 58 160, 46 164, 40 150 C 30 126, 10 108, 2 84 Z');
  for (const [shape, x, y, r, seen] of [[hind, 64, 116, 9, 0.9], [fore, 88, 36, 10, 1]]) {
    const hue = g.createRadialGradient(2, 84, 4, 2, 84, 138); hue.addColorStop(0, '#fff'); hue.addColorStop(0.45, '#e9e4dc'); hue.addColorStop(0.8, '#a89a92'); hue.addColorStop(1, '#6b5a5c');
    g.save(); g.clip(shape); g.fillStyle = hue; g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(70,45,40,.42)'; g.lineWidth = 1.3;
    for (let k = 0; k < 15; k++) { const a = -1.12 + k * 0.155; g.beginPath(); g.moveTo(2, 84); g.quadraticCurveTo(2 + Math.cos(a) * 60, 84 + Math.sin(a) * 60 - 6, 2 + Math.cos(a) * 150, 84 + Math.sin(a) * 150); g.stroke(); }
    g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 3.2; g.stroke(shape); g.strokeStyle = 'rgba(80,50,45,.5)'; g.lineWidth = 9; g.globalAlpha = 0.4; g.stroke(shape); g.globalAlpha = 1;
    for (const [k, ink] of [[1, 'rgba(60,35,40,.75)'], [0.66, '#fff'], [0.34, 'rgba(50,30,40,.9)']]) { g.fillStyle = ink; g.globalAlpha = seen; g.beginPath(); g.arc(x, y, r * k, 0, 7); g.fill(); }
    g.restore();
  }
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4; return map;
}

export function createMoths(scene) {
  const wing = new THREE.PlaneGeometry(0.1, 0.13).rotateX(-Math.PI / 2).translate(0.05, 0, -0.004), body = new THREE.CapsuleGeometry(0.0055, 0.034, 3, 8).rotateX(Math.PI / 2), lace = wings();
  const spot = document.createElement('canvas'), c = spot.getContext('2d'); spot.width = spot.height = 64;
  const g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.16, 'rgba(255,255,255,.5)'); g.addColorStop(0.5, 'rgba(255,255,255,.09)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = g; c.fillRect(0, 0, 64, 64);
  const map = new THREE.CanvasTexture(spot);
  const all = Array.from({ length: 6 }, (_, k) => {
    const group = new THREE.Group(), colour = new THREE.Color(TINTS[k % 4]), skin = new THREE.MeshBasicMaterial({ color: colour, map: lace, side: THREE.DoubleSide, fog: true, transparent: true, depthWrite: false }), fur = new THREE.MeshBasicMaterial({ color: colour.clone().multiplyScalar(0.55) });
    const wings = [1, -1].map(s => { const w = new THREE.Mesh(wing, skin); w.scale.x = s; group.add(w); return w; });
    group.add(new THREE.Mesh(body, fur));
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map, color: colour, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false }));
    glow.scale.setScalar(0.5); group.add(glow);
    group.visible = false; group.renderOrder = 5; group.userData.stay = true; group.userData.unmirrored = true;
    scene.add(group);
    return { group, wings, glow, skin, fur, at: new THREE.Vector3(), v: new THREE.Vector3(), fresh: true, k };
  });
  let many = 0, lead = null;
  const want = new THREE.Vector3(), step = new THREE.Vector3();
  return {
    all,
    /** So many places she has found. */
    count(n) {
      many = KINDS.reduce((m, [from, to]) => (n >= from ? to : m), 0);
      for (const m of all) { const hue = n >= 38 ? GOLD : TINTS[m.k % 4]; m.skin.color.setHex(hue).multiplyScalar(1.5); m.fur.color.setHex(hue).multiplyScalar(0.5); m.glow.material.color.setHex(hue); }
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
