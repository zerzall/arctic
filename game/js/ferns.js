// Ferns for the forest floor: arching fronds with a drawn leaf on each, and here and there a young one still rolled up.
import * as THREE from 'three';
import { clamp, mix, random, smooth } from './world.js';

const TAU = Math.PI * 2, W = 512, H = 1024;

/** Two fronds side by side, drawn leaflet by leaflet. */
export function frondPicture() {
  const canvas = document.createElement('canvas'), c = canvas.getContext('2d', { willReadFrequently: true }), rnd = random(515);
  canvas.width = W; canvas.height = H;
  for (let v = 0; v < 2; v++) {
    const mid = W * (0.25 + 0.5 * v), pairs = v ? 25 : 31, bend = s => mid + Math.sin(s * 2.6 + v) * 5, y = s => H - 14 - s * (H - 34);
    for (let i = pairs; i >= 0; i--) for (const side of [-1, 1]) {
      const s = 0.07 + 0.92 * ((i + (side > 0 ? 0.42 : 0)) / (pairs + 0.5)), long = 122 * Math.sin(Math.PI * clamp(0.11 + 0.87 * s ** 0.86)) ** 0.82 * (0.94 + rnd() * 0.08) + 3, gap = (H - 34) * 0.92 / pairs, wide = Math.min(gap * 0.62, 6 + long * 0.19), x0 = bend(s), y0 = y(s), rise = mix(0.16, 0.62, s) + (rnd() - 0.5) * 0.07, lobes = Math.max(3, Math.round(long / 9)), lit = 0.82 + rnd() * 0.3;
      const spine = t => [x0 + side * long * t * Math.cos(rise * (0.7 + 0.5 * t)), y0 - long * t * Math.sin(rise * (0.7 + 0.5 * t)) + 7 * t * t];
      for (const edge of [-1, 1]) for (let l = 0; l < lobes; l++) { // each leaflet has its own small leaflets
        const t = (l + 0.35) / lobes, [x, yy] = spine(t), [x1, y1] = spine(Math.min(1, t + 0.05)), ax = x1 - x, ay = y1 - yy, n = Math.hypot(ax, ay) || 1, ux = ax / n, uy = ay / n, out = wide * (1 - t * 0.86) * (0.9 + rnd() * 0.16), half = long / lobes * 0.56;
        const nx = -uy * edge, ny = ux * edge, px = x + ux * out * 0.42, py = yy + uy * out * 0.42, g = lit * mix(0.72, 1.12, t) * (edge < 0 ? 1.07 : 0.9);
        c.fillStyle = `rgb(${Math.round(94 * g + 26 * t)},${Math.round(126 * g + 12 * t)},${Math.round(55 * g)})`;
        c.beginPath();
        c.moveTo(x - ux * half * 0.7, yy - uy * half * 0.7);
        c.quadraticCurveTo(x - ux * half + nx * out * 0.6, yy - uy * half + ny * out * 0.6, px + nx * out, py + ny * out);
        c.quadraticCurveTo(px + ux * half * 0.9 + nx * out * 0.5, py + uy * half * 0.9 + ny * out * 0.5, x + ux * half, yy + uy * half);
        c.fill();
      }
      c.strokeStyle = `rgb(${Math.round(150 * lit)},${Math.round(172 * lit)},86)`; c.lineWidth = 1.7;
      c.beginPath(); c.moveTo(x0, y0); for (let t = 0.2; t <= 0.96; t += 0.19) c.lineTo(...spine(t)); c.stroke();
    }
    c.strokeStyle = 'rgb(128,118,62)';
    for (let k = 0; k < 40; k++) { const s = k / 40; c.lineWidth = mix(7.5, 1.6, s); c.beginPath(); c.moveTo(bend(s), y(s) + 1); c.lineTo(bend(s + 0.026), y(s + 0.026)); c.stroke(); }
    c.lineWidth = 7; c.beginPath(); c.moveTo(bend(0), y(0)); c.lineTo(bend(0), H); c.stroke();
  }
  const data = c.getImageData(0, 0, W, H), d = data.data; // empty places keep a leaf's colour, so that no dark rim shows far off
  for (let i = 0; i < d.length; i += 4) if (d[i + 3] < 250) { const a = d[i + 3] / 255; d[i] = mix(92, d[i], a); d[i + 1] = mix(130, d[i + 1], a); d[i + 2] = mix(48, d[i + 2], a); }
  const map = new THREE.DataTexture(new Uint8Array(d.buffer), W, H);
  map.colorSpace = THREE.SRGBColorSpace; map.generateMipmaps = true; map.minFilter = THREE.LinearMipmapLinearFilter; map.magFilter = THREE.LinearFilter; map.anisotropy = 4;
  map.needsUpdate = true;
  return map;
}

/** One plant, about 0.55 high and 1.2 across. */
export function fern(seed, fronds, fine) {
  const rnd = random(seed), position = [], normal = [], uv = [], tone = [], index = [], at = new THREE.Vector3(), next = new THREE.Vector3(), way = new THREE.Vector3(), side = new THREE.Vector3(), n = new THREE.Vector3(), rows = fine ? 9 : 5;
  const point = (p, m, u, v, c) => { position.push(p.x, p.y, p.z); normal.push(m.x, m.y, m.z); uv.push(u, v); tone.push(c, c, c); return position.length / 3 - 1; };
  for (let f = 0; f < fronds; f++) {
    const inner = f / fronds, a = f * 2.39996 + (rnd() - 0.5) * 0.5, long = mix(0.72, 0.52, inner) * (0.85 + rnd() * 0.35), lift = mix(0.45, 1.15, inner) + (rnd() - 0.5) * 0.24, droop = mix(1.5, 0.95, inner) + rnd() * 0.5, wide = long * (0.2 + rnd() * 0.035), twist = (rnd() - 0.5) * 0.5, which = rnd() < 0.5 ? 0 : 0.5, flip = rnd() < 0.5, lit = 0.86 + rnd() * 0.24, swing = (rnd() - 0.5) * 0.5;
    const curve = (s, out) => { let r = 0, y = 0; const steps = 8; for (let k = 0; k < steps; k++) { const t = s * (k + 0.5) / steps, bend = lift - droop * t * t * 1.25; r += Math.cos(bend) * long * s / steps; y += Math.sin(bend) * long * s / steps; } const b = a + swing * s * s; return out.set(Math.cos(b) * (r + 0.02), y + 0.01, Math.sin(b) * (r + 0.02)); };
    const base = position.length / 3;
    for (let i = 0; i <= rows; i++) {
      const s = i / rows; curve(s, at); curve(Math.min(1.02, s + 0.02), next); way.subVectors(next, at).normalize();
      side.set(-Math.sin(a + swing * s * s), 0, Math.cos(a + swing * s * s)).applyAxisAngle(way, twist * s); n.crossVectors(side, way).normalize(); if (n.y < 0) n.negate();
      const soft = at.clone().setY(at.y * 0.4 + 0.25).normalize(), fold = wide * (0.2 - 0.42 * s);
      for (const q of [-1, 0, 1]) {
        const p = at.clone().addScaledVector(side, q * wide).addScaledVector(n, Math.abs(q) * fold), m = n.clone().multiplyScalar(0.75).add(soft).addScaledVector(side, q * 0.3).normalize();
        point(p, m, which + 0.25 + (flip ? -q : q) * 0.246, 1 - s * 0.985, lit * mix(0.3, 1.05, smooth(0, 0.55, s)) * (q ? 1 : 0.94));
      }
    }
    for (let i = 0; i < rows; i++) for (const q of [0, 1]) { const k = base + i * 3 + q; index.push(k, k + 1, k + 3, k + 1, k + 4, k + 3); }
  }
  if (fine) for (let f = 0; f < 2; f++) { // a crozier, still curled
    const a = rnd() * TAU, tall = 0.2 + rnd() * 0.12, turns = 1.35, rings = 22, sides = 5; let first = position.length / 3;
    for (let i = 0; i <= rings; i++) {
      const s = i / rings, curl = clamp((s - 0.42) / 0.58), w = curl * turns * TAU, r = 0.036 * (1 - curl * 0.72), y = s < 0.42 ? tall * s / 0.42 : tall + Math.sin(w) * r, x = 0.03 + 0.03 * Math.min(1, s / 0.42) + (s < 0.42 ? 0 : 0.036 - Math.cos(w) * r), girth = mix(0.0095, 0.004, s);
      for (let k = 0; k < sides; k++) { const g = k / sides * TAU, ox = Math.cos(g) * girth, oz = Math.sin(g) * girth; at.set(Math.cos(a) * (x + ox) - Math.sin(a) * oz, y, Math.sin(a) * (x + ox) + Math.cos(a) * oz); n.set(Math.cos(a) * Math.cos(g) - Math.sin(a) * Math.sin(g), 0.5, Math.sin(a) * Math.cos(g) + Math.cos(a) * Math.sin(g)).normalize(); point(at, n, 0.25, 0.5, 1.15); }
    }
    for (let i = 0; i < rings; i++) for (let k = 0; k < sides; k++) { const p = first + i * sides + k, q = first + i * sides + (k + 1) % sides; index.push(p, p + sides, q, q, p + sides, q + sides); }
  }
  const g = new THREE.BufferGeometry().setIndex(index);
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(tone, 3));
  return g;
}
