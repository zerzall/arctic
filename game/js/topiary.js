// The clipped trees of the mosque's garden: slim cypresses of feathery sprays, and orange trees and roses grown to a ball.
import * as THREE from 'three';
import { random } from './world.js';
import { Kit, vec } from './kit.js';
import { leafy } from './plants.js';

const TAU = Math.PI * 2, UP = vec(0, 1, 0), CYPRESS = 0, SPRIG = 0.5;

/** Two sprays side by side, drawn once: the scales of a cypress, and a sprig of glossy pointed leaves. Each grows from v = 0. */
export function sprays() {
  const N = 512, canvas = document.createElement('canvas'); canvas.width = N * 2; canvas.height = N;
  const c = canvas.getContext('2d', { willReadFrequently: true }), rnd = random(77);
  const hue = (r, g, b, k) => `rgb(${Math.min(255, r * k) | 0},${Math.min(255, g * k) | 0},${Math.min(255, b * k) | 0})`;
  // -- cypress: a stem with side shoots, and shoots on those, every one a string of tiny overlapping scales
  const shoot = (x, y, a, long, deep, lit) => {
    const step = 4.6, steps = Math.ceil(long / step), every = [5, 4][deep]; let side = rnd() < 0.5 ? 1 : -1;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps; a += (rnd() - 0.5) * 0.05 - (deep ? a * 0.022 : 0); // shoots turn up towards the light
      x += Math.sin(a) * step; y += Math.cos(a) * step;
      if (deep < 2 && i > 1 && i % every === 0) { side = -side; shoot(x, y, a + side * (0.62 + rnd() * 0.25), long * (deep ? 0.42 : 0.44) * (1 - t * 0.66) * (0.75 + rnd() * 0.5), deep + 1, lit * (0.8 + rnd() * 0.42)); }
      const k = lit * (0.5 + 0.2 * deep + 0.4 * t * (deep + 1) / 2) * (0.8 + rnd() * 0.4) * (i % 2 ? 1.12 : 0.84), w = (4.8 - deep * 0.75) * (1 - t * 0.4);
      for (const s of [-1, 1]) { c.fillStyle = hue(58, 84, 46, k * (s > 0 ? 1.14 : 0.72)); c.beginPath(); c.ellipse(x + Math.cos(a) * s * w * 0.5, y - Math.sin(a) * s * w * 0.5, w * 0.6, 4.6, -a - s * 0.42, 0, TAU); c.fill(); }
    }
  };
  c.save(); c.beginPath(); c.rect(0, 0, N, N); c.clip();
  for (const [x, a, long, lit] of [[N * 0.5, -0.36, N * 0.66, 0.55], [N * 0.5, 0.38, N * 0.68, 0.58], [N * 0.5, -0.17, N * 0.8, 0.8], [N * 0.5, 0.15, N * 0.82, 0.84], [N * 0.5, 0.01, N * 0.88, 1.06]]) shoot(x, 2, a, long, 0, lit);
  c.restore();
  // -- a sprig: leaves in turn left and right, the oldest and darkest at the foot
  const leaf = (x, y, a, long, wide, k) => {
    c.save(); c.translate(x, y); c.rotate(-a);
    const half = (s, lit) => { const g = c.createLinearGradient(0, 0, 0, long); g.addColorStop(0, hue(34, 62, 24, lit * 0.6)); g.addColorStop(0.5, hue(58, 100, 36, lit)); g.addColorStop(1, hue(84, 122, 44, lit)); c.fillStyle = g; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(s * wide * 0.9, long * 0.14, s * wide * 0.78, long * 0.72, 0, long); c.fill(); };
    half(-1, k * 0.78); half(1, k * 1.08);
    c.strokeStyle = `rgba(24,44,16,.35)`; c.lineWidth = 1.6; for (let i = 1; i < 7; i++) for (const s of [-1, 1]) { c.beginPath(); c.moveTo(0, long * i / 8); c.quadraticCurveTo(s * wide * 0.3, long * (i / 8 + 0.05), s * wide * 0.52 * Math.sin(Math.PI * (0.14 + i / 9)), long * (i / 8 + 0.12)); c.stroke(); }
    c.strokeStyle = hue(150, 170, 92, k); c.lineWidth = 2.6; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, long * 0.94); c.stroke();
    const sheen = c.createRadialGradient(wide * 0.3, long * 0.52, 0, wide * 0.3, long * 0.52, wide * 0.5); sheen.addColorStop(0, 'rgba(214,232,180,.3)'); sheen.addColorStop(1, 'rgba(214,232,180,0)'); c.fillStyle = sheen; c.globalCompositeOperation = 'source-atop'; c.fillRect(0, 0, wide, long); c.globalCompositeOperation = 'source-over';
    c.restore();
  };
  c.save(); c.beginPath(); c.rect(N, 0, N, N); c.clip(); c.translate(N * 1.5, 0);
  c.strokeStyle = '#4a5a2a'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(12, N * 0.35, 0, N * 0.72); c.stroke();
  for (let i = 0; i < 10; i++) { const t = i / 10, s = i % 2 ? 1 : -1; leaf(6 * Math.sin(t * 3), N * (0.04 + 0.62 * t), s * (1.18 - 0.55 * t + (rnd() - 0.5) * 0.24), N * (0.42 - 0.08 * t) * (0.9 + rnd() * 0.16), N * (0.082 + rnd() * 0.05), 0.72 + 0.5 * t + (rnd() - 0.5) * 0.16); }
  leaf(0, N * 0.62, 0.05, N * 0.36, N * 0.115, 1.24);
  c.restore();
  // Where nothing is drawn the colour still counts when the picture is made small: give it the green of its neighbours.
  const image = c.getImageData(0, 0, N * 2, N), d = image.data;
  for (let i = 0; i < d.length; i += 4) if (d[i + 3] < 250) { const k = d[i + 3] / 255, g = (i / 4) % (N * 2) < N ? [44, 66, 32] : [46, 80, 30]; for (let q = 0; q < 3; q++) d[i + q] = d[i + q] * k + g[q] * (1 - k); }
  const map = new THREE.DataTexture(new Uint8Array(d.buffer), N * 2, N); map.colorSpace = THREE.SRGBColorSpace; map.generateMipmaps = true; map.minFilter = THREE.LinearMipmapLinearFilter; map.magFilter = THREE.LinearFilter; map.anisotropy = 8; map.needsUpdate = true;
  return map;
}

export class Topiary {
  constructor(fine) { this.fine = fine; this.kit = new Kit(3); }

  /** One spray: it grows from `foot` along `way`, its face to `out`, arched like a hollow hand. */
  spray(foot, way, out, wide, long, kind, colour, dark, curl = 0) {
    const side = vec().crossVectors(way, out).normalize(), base = this.kit.count, p = vec(), n = vec();
    for (let j = 0; j <= 1; j++) for (let i = 0; i <= 2; i++) {
      const s = i - 1;
      p.copy(foot).addScaledVector(side, s * wide / 2).addScaledVector(way, j * long).addScaledVector(out, -s * s * wide * 0.22 + j * curl);
      n.copy(out).addScaledVector(side, s * 0.55).addScaledVector(UP, 0.25).normalize();
      this.kit.vertex(p, n, kind + 0.004 + i / 2 * 0.492, 0.004 + j * 0.992, colour, j ? 1.12 : dark);
    }
    for (let i = 0; i < 2; i++) { const a = base + i; this.kit.index.push(a, a + 1, a + 4, a, a + 4, a + 3); }
  }

  /** A slim cypress; `wide(t)` is its radius at t of its height. */
  cypress(at, x, y, z, high, wide) {
    this.kit.at.copy(at);
    const rnd = random(Math.round(x * 71 + z * 193 + high * 1000) >>> 0), n = Math.round(high * (this.fine < 1 ? 74 : 130)), out = vec(), way = vec(), foot = vec();
    for (let k = 0; k < n; k++) {
      const t = ((k + rnd()) / n) ** 0.9 * 0.97, a = k * 2.39996 + rnd() * 0.5, r = wide(t), slope = (wide(Math.min(1, t + 0.06)) - r) / (0.06 * high);
      const long = (0.24 + 0.2 * r / 0.4) * (0.8 + rnd() * 0.45), lump = 0.5 + 0.5 * Math.sin(a * 3 + t * 17) * Math.sin(a * 2 - t * 11);
      out.set(Math.cos(a), 0, Math.sin(a)); way.copy(out).multiplyScalar(slope + 0.12 + rnd() * 0.16).add(UP).addScaledVector(vec(-out.z, 0, out.x), (rnd() - 0.5) * 0.36).normalize();
      foot.copy(out).multiplyScalar(r * (0.74 + 0.12 * lump + rnd() * 0.08)).add(vec(x, y + 0.1 + high * t * 0.93, z));
      const k_ = (0.6 + rnd() * 0.36) * (0.66 + 0.5 * lump) * (0.82 + 0.3 * t); this.spray(foot, way, out, long * (0.62 + rnd() * 0.12), long, CYPRESS, [k_ * 0.94, k_, k_ * 0.72], 0.4, 0.015);
    }
    for (let k = 0; k < 5; k++) { const a = k / 5 * TAU; out.set(Math.cos(a), 0, Math.sin(a)); way.copy(out).multiplyScalar(0.05).add(UP).normalize(); this.spray(vec(x, y + high * 0.93, z).addScaledVector(out, 0.012), way, out, 0.15, 0.3, CYPRESS, [1, 1.06, 0.94], 0.7); } // the tip
  }

  /** A crown of radius r round c, of leafy sprigs. */
  crown(at, c, r, leaf, tint) {
    this.kit.at.copy(at);
    const rnd = random(Math.round(c.x * 53 + c.z * 137 + r * 900) >>> 0), n = Math.round((this.fine < 1 ? 26 : 40) * r * r / (leaf * leaf)), out = vec(), way = vec(), foot = vec(), aside = vec();
    for (let k = 0; k < n; k++) {
      const h = 1 - (k + rnd()) / n * 1.94, q = Math.sqrt(1 - h * h), a = k * 2.39996 + rnd() * 0.6, long = leaf * (0.82 + rnd() * 0.4);
      out.set(Math.cos(a) * q, h, Math.sin(a) * q); aside.set(rnd() - 0.5, rnd() - 0.28, rnd() - 0.5); aside.addScaledVector(out, -aside.dot(out)).normalize();
      way.copy(aside).addScaledVector(out, 0.35 + rnd() * 0.7).normalize();
      foot.copy(c).addScaledVector(out, r * (0.7 + rnd() * 0.2)); aside.copy(out).addScaledVector(way, -out.dot(way)).normalize();
      const k_ = (0.74 + rnd() * 0.42) * (0.74 + 0.3 * h); this.spray(foot, way, aside, long * 0.95, long, SPRIG, [tint[0] * k_, tint[1] * k_, tint[2] * k_], 0.55, -long * 0.12 * rnd());
    }
  }

  build(scene) {
    const m = leafy({ map: sprays(), alphaTest: 0.42, vertexColors: true }, 'topiary', 0); m.roughness = 0.84;
    const mesh = new THREE.Mesh(this.kit.geometry(), m);
    mesh.castShadow = mesh.receiveShadow = true; mesh.matrixAutoUpdate = false; mesh.name = 'topiary';
    scene.add(mesh); return mesh;
  }
}
