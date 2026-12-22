// The carved doors of the mosque: two leaves of dark walnut under a pointed arch, laced with
// eight-pointed stars, banded and studded with gold. They swing inwards as Tamsin walks up.
import * as THREE from 'three';
import { byHour, patch } from './shading.js';
import { mix } from './world.js';
import { Kit, vec } from './kit.js';

const TAU = Math.PI * 2, GOLD = [1, 0.72, 0.3], W = 512, H = 1536, THICK = 0.1;
const smooth = v => v * v * (3 - 2 * v);

/** One leaf, hinge on the left, drawn three times over: its colours, how high the carving stands, and where glass lets the lamps through. */
function carve() {
  const [skin, rise, shine] = [0, 1, 2].map(() => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c.getContext('2d'); });
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const all = (draw, colour, high, glow) => { [[skin, colour], [rise, `rgb(${high},${high},${high})`], [shine, glow || '#000']].forEach(([c, ink]) => { c.fillStyle = c.strokeStyle = ink; draw(c); }); };
  const slab = (x, y, w, h) => c => c.fillRect(x, y, w, h);
  const ring = (x, y, n, a, b, turn = 0) => c => { c.beginPath(); for (let k = 0; k < n * 2; k++) { const r = k % 2 ? b : a, q = turn + k / n / 2 * TAU; c.lineTo(x + Math.cos(q) * r, y + Math.sin(q) * r); } c.closePath(); };
  const filled = p => c => { p(c); c.fill(); }, drawn = (p, w) => c => { p(c); c.lineWidth = w; c.lineJoin = 'miter'; c.stroke(); };
  const strap = (p, w = 9) => { all(drawn(p, w + 7), '#2c1509', 70); all(drawn(p, w), '#b0743a', 205); all(drawn(p, w * 0.3), '#dba360', 235); };

  all(slab(0, 0, W, H), '#71421f', 110);
  // A field of eight-pointed stars, their straps running on from one to the next.
  const G = 116, x0 = (W - 4 * G) / 2 + G / 2;
  const field = (from, to) => {
    all(slab(24, from, W - 48, to - from), '#5c3317', 80);
    for (const c of [skin, rise, shine]) { c.save(); c.beginPath(); c.rect(24, from, W - 48, to - from); c.clip(); }
    const rows = Math.max(1, Math.round((to - from) / G)), g = (to - from) / rows;
    for (let j = 0; j < rows; j++) for (let i = 0; i < 4; i++) {
      const x = x0 + i * G, y = from + (j + 0.5) * g, r = G / 2;
      strap(ring(x, y, 8, r, r * 0.765), 7);
      all(filled(ring(x, y, 8, r * 0.62, r * 0.475)), (i + j) % 2 ? '#0f5f66' : '#d9c39a', 175);
      strap(ring(x, y, 8, r * 0.62, r * 0.475), 4);
      all(filled(ring(x, y, 8, r * 0.24, r * 0.17, TAU / 16)), '#c08a34', 235);
    }
    for (const c of [skin, rise, shine]) c.restore();
  };
  // A great rosette with sixteen rays.
  const rose = (y, r) => {
    const x = W / 2;
    all(slab(24, y - r - 26, W - 48, 2 * r + 52), '#5c3317', 80);
    for (const [cx, cy] of [[60, y - r + 10], [W - 60, y - r + 10], [60, y + r - 10], [W - 60, y + r - 10]]) { all(filled(ring(cx, cy, 8, 30, 23)), '#0f5f66', 175); strap(ring(cx, cy, 8, 30, 23), 4); }
    strap(ring(x, y, 16, r, r * 0.86), 9);
    for (let k = 0; k < 16; k++) { const a = k / 16 * TAU, px = x + Math.cos(a) * r * 0.66, py = y + Math.sin(a) * r * 0.66; all(filled(ring(px, py, 4, r * 0.15, r * 0.055, a)), k % 2 ? '#d9c39a' : '#0f5f66', 180); }
    strap(ring(x, y, 16, r * 0.84, r * 0.5), 5);
    all(filled(ring(x, y, 8, r * 0.42, r * 0.32)), '#d8862a', 60, '#ffb254'); // amber glass
    strap(ring(x, y, 8, r * 0.42, r * 0.32), 7);
    strap(ring(x, y, 8, r * 0.2, r * 0.15, TAU / 16), 4);
  };
  field(30, 262);
  field(300, 532);
  rose(748, 178);
  field(966, 1198);
  // At the foot a plain panel in a frame, as feet will find it.
  all(slab(24, 1236, W - 48, 270), '#5c3317', 80);
  all(slab(52, 1264, W - 104, 214), '#7d4a24', 150);
  strap(c => { c.beginPath(); c.rect(74, 1286, W - 148, 170); }, 5);
  all(filled(ring(W / 2, 1371, 8, 62, 47)), '#0f5f66', 175); strap(ring(W / 2, 1371, 8, 62, 47), 7);
  for (const y of [30, 262, 300, 532, 948 - 402, 948, 966, 1198, 1236, 1506]) all(slab(24, y - 5, W - 48, 10), '#9c6230', 190);
  for (const x of [24, W - 24]) all(slab(x - 5, 26, 10, H - 52), '#9c6230', 190);
  // The grain of the wood, over everything.
  for (let k = 0; k < 900; k++) {
    const x = rnd() * W, y = rnd() * H, long = 60 + rnd() * 260;
    skin.strokeStyle = rnd() < 0.6 ? 'rgba(12,5,2,.12)' : 'rgba(255,190,120,.05)';
    skin.lineWidth = 1 + rnd() * 1.6;
    skin.beginPath(); skin.moveTo(x, y); skin.quadraticCurveTo(x + (rnd() - 0.5) * 8, y + long / 2, x + (rnd() - 0.5) * 5, y + long); skin.stroke();
  }
  return [skin, rise, shine].map((c, i) => { const map = new THREE.CanvasTexture(c.canvas); map.anisotropy = 8; if (i !== 1) map.colorSpace = THREE.SRGBColorSpace; return map; });
}

/** Half of a pointed arch, from its foot at the hinge (x = 0) to the middle. */
function halfArch(w, spring, n = 12) {
  const R = w * 0.82, c = R - w / 2, top = Math.acos(c / R), edge = w / 2 - 0.012, out = [[0, 0.03]];
  for (let k = 0; k <= n; k++) { const a = top * k / n; out.push([Math.min(edge, w / 2 + c - Math.cos(a) * R), spring + Math.sin(a) * R - 0.02]); }
  out.push([edge, 0.03]);
  return out;
}

/** Hangs doors in each doorway: { frame, w, spring }, where frame stands on the sill, facing out. */
export function addGates(scene, gold, doorways) {
  const [map, bumpMap, emissiveMap] = carve();
  const wood = patch(new THREE.MeshStandardMaterial({ map, bumpMap, bumpScale: 4, emissiveMap, emissive: 0xffffff, roughness: 0.52, envMapIntensity: 0.9 }), 'gates', shader => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uDusk;').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= mix(vec3(2.6, 1.75, 1.35), vec3(1.15), uDusk); // not green, nor black, by day');
  });
  byHour(k => { wood.emissiveIntensity = 0.35 + 1.1 * k; });
  const gates = doorways.map(({ frame, w, spring }) => {
    const half = w / 2, line = halfArch(w, spring), tall = line.at(-2)[1], root = new THREE.Group();
    root.matrixAutoUpdate = false;
    root.matrix.copy(frame);
    const leaves = [-1, 1].map(s => {
      const points = line.map(([x, y]) => [-s * x, y]), leaf = new THREE.Group(), kit = new Kit(3);
      const g = new THREE.ExtrudeGeometry(new THREE.Shape(points.map(p => new THREE.Vector2(...p))), { depth: THICK, bevelEnabled: false }), p = g.attributes.position, uv = g.attributes.uv;
      for (let i = 0; i < p.count; i++) uv.setXY(i, 0.03 + Math.abs(p.getX(i)) / half * 0.94, 0.008 + p.getY(i) / tall * 0.984);
      for (const z of [-0.004, THICK + 0.004]) {
        const out = Math.sign(z), at = (x, y, lift = 0) => vec(-s * x, y, z + out * lift);
        kit.pole(points.map(([x, y]) => vec(x + s * -0.03 * (Math.abs(x) < 0.02 ? 1 : 0), y, z)), 0.022, 5, GOLD);
        for (const h of [0.185, 0.36, 0.645]) { // straps from the hinge, with a pointed end and studs
          const y = tall * h, long = half * 0.93;
          kit.beam(at(0.02, y), at(long, y), 0.075, 0.026, GOLD);
          const n = Math.round(long / 0.17);
          for (let i = 0; i < n; i++) kit.add(new THREE.SphereGeometry(0.034, 8, 6), new THREE.Matrix4().makeTranslation(...at(0.09 + i / (n - 1) * (long - 0.16), y, 0.018).toArray()), GOLD);
        }
        const x = half - 0.2, y = 1.32; // a ring to pull it by, on a star
        for (const turn of [0, Math.PI / 4]) kit.add(new THREE.BoxGeometry(0.17, 0.17, 0.03), new THREE.Matrix4().makeRotationZ(turn).setPosition(at(x, y, 0.008)), GOLD);
        kit.add(new THREE.TorusGeometry(0.085, 0.014, 8, 22), new THREE.Matrix4().makeTranslation(...at(x, y - 0.075, 0.045).toArray()), GOLD);
        kit.add(new THREE.SphereGeometry(0.03, 10, 8), new THREE.Matrix4().makeTranslation(...at(x, y, 0.035).toArray()), GOLD);
      }
      if (s > 0) kit.beam(vec(-half + 0.01, 0.05, THICK + 0.012), vec(-half + 0.01, tall - 0.1, THICK + 0.012), 0.07, 0.03, GOLD); // the bar that covers the gap
      const body = new THREE.Mesh(g, wood), metal = new THREE.Mesh(kit.geometry(), gold);
      body.castShadow = true;
      for (const m of [body, metal]) { m.receiveShadow = true; leaf.add(m); }
      leaf.position.x = s * half;
      root.add(leaf);
      return leaf;
    });
    scene.add(root);
    root.updateMatrixWorld(true);
    return { leaves, at: vec().setFromMatrixPosition(frame), wide: 0, ajar: 0, near: w * 0.6 + 5 };
  });
  return {
    update(dt, at, creak) {
      for (const g of gates) {
        const d = Math.hypot(at.x - g.at.x, at.z - g.at.z), level = Math.abs(at.y - g.at.y) < 4;
        if (level && d < g.near) { if (!g.wide && creak) creak(); g.wide = 1; } else if (!level || d > g.near + 3) g.wide = 0;
        if (Math.abs(g.wide - g.ajar) < 0.0005) continue;
        g.ajar = mix(g.ajar, g.wide, 1 - Math.exp(-(g.wide ? 2.3 : 1.3) * dt));
        g.leaves.forEach((leaf, i) => { leaf.rotation.y = (i ? -1 : 1) * 1.54 * smooth(g.ajar); });
      }
    },
  };
}
