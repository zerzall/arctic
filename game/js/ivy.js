// Ivy on the great trunks, seen from near: stems that climb the bark from the ground and put out lobed leaves.
import * as THREE from 'three';
import { heightAt, mix, random } from './world.js';
import { leafy } from './plants.js';
import { scatter, watch } from './scatter.js';

const TAU = Math.PI * 2, clamp = v => Math.min(1, Math.max(0, v));

/** One leaf, its stalk at v = 0 and its tip at v = 1. */
function picture() {
  const N = 256, canvas = document.createElement('canvas'), c = canvas.getContext('2d', { willReadFrequently: true }), rnd = random(77);
  canvas.width = canvas.height = N;
  const X = x => N * (0.5 + x * 0.47), Y = y => N * (0.03 + y * 0.94), foot = [0, 0.14];
  // Five lobes: where each points, and the bays between them.
  const lobes = [[-0.62, 0.04], [-0.98, 0.42], [0, 1], [0.98, 0.42], [0.62, 0.04]], bays = [[-0.62, 0.24], [-0.34, 0.56], [0.34, 0.56], [0.62, 0.24]];
  c.beginPath(); c.moveTo(X(0), Y(0.1));
  let [px, py] = [0, 0.1];
  lobes.forEach(([x, y], i) => {
    const dx = x - foot[0], dy = y - foot[1], q = i === 2 ? 0.2 : 0.14, side = x < 0 ? 1 : -1;
    if (i === 2) c.bezierCurveTo(X(-0.36), Y(0.7), X(-0.14), Y(0.86), X(0), Y(1));
    else c.quadraticCurveTo(X((px + x) / 2 - dy * q * side * (i < 2 ? 1 : -1)), Y((py + y) / 2 + dx * q * side * (i < 2 ? 1 : -1)), X(x), Y(y));
    [px, py] = [x, y];
    if (i < 4) {
      const [bx, by] = bays[i];
      if (i === 2) c.bezierCurveTo(X(0.14), Y(0.86), X(0.36), Y(0.7), X(bx), Y(by)); else c.quadraticCurveTo(X((px + bx) / 2 + dy * 0.1), Y((py + by) / 2 + 0.05), X(bx), Y(by));
      [px, py] = [bx, by];
    }
  });
  c.quadraticCurveTo(X(0.3), Y(0.0), X(0), Y(0.1)); c.closePath();
  const deep = c.createRadialGradient(X(0), Y(0.2), 4, X(0), Y(0.4), N * 0.6);
  deep.addColorStop(0, 'rgb(74,116,44)'); deep.addColorStop(0.55, 'rgb(52,96,36)'); deep.addColorStop(1, 'rgb(38,74,30)');
  c.fillStyle = deep; c.fill();
  c.save(); c.clip();
  for (let k = 0; k < 260; k++) { c.fillStyle = rnd() < 0.5 ? 'rgba(20,48,20,.1)' : 'rgba(128,160,70,.09)'; c.beginPath(); c.ellipse(rnd() * N, rnd() * N, 3 + rnd() * 9, 2 + rnd() * 6, rnd() * 3, 0, TAU); c.fill(); }
  c.lineCap = 'round';
  for (const [x, y] of lobes) { // a pale vein to every lobe, with finer ones leaving it
    c.strokeStyle = 'rgba(146,172,98,.8)'; c.lineWidth = x === 0 ? 4 : 2.8;
    c.beginPath(); c.moveTo(X(foot[0]), Y(foot[1])); c.quadraticCurveTo(X(x * 0.5), Y(mix(foot[1], y, 0.5) + 0.03), X(x * 0.96), Y(mix(foot[1], y, 0.96))); c.stroke();
    const dx = x - foot[0], dy = y - foot[1];
    c.strokeStyle = 'rgba(158,182,104,.6)'; c.lineWidth = 1.5;
    for (let t = 0.3; t < 0.92; t += 0.15) for (const s of [-1, 1]) { const gx = foot[0] + dx * t, gy = foot[1] + dy * t, l = 0.24 * (1 - t * 0.7); c.beginPath(); c.moveTo(X(gx), Y(gy)); c.lineTo(X(gx + dx * l * 0.75 - dy * l * s * 0.8), Y(gy + dy * l * 0.75 + dx * l * s * 0.8)); c.stroke(); }
  }
  c.restore();
  const data = c.getImageData(0, 0, N, N), d = data.data;
  for (let i = 0; i < d.length; i += 4) if (d[i + 3] < 250) { const a = d[i + 3] / 255; d[i] = mix(46, d[i], a); d[i + 1] = mix(86, d[i + 1], a); d[i + 2] = mix(33, d[i + 2], a); }
  const map = new THREE.DataTexture(new Uint8Array(d.buffer), N, N);
  map.colorSpace = THREE.SRGBColorSpace; map.generateMipmaps = true; map.minFilter = THREE.LinearMipmapLinearFilter; map.magFilter = THREE.LinearFilter; map.anisotropy = 4; map.needsUpdate = true;
  return map;
}

/** The leaves of about 0.6 m of ivy, whose stem runs along +Y on bark that faces +Z. */
function sprig(seed, leaves, fine) {
  const rnd = random(seed), position = [], normal = [], uv = [], tone = [], index = [];
  const point = (p, n, u, v, c) => { position.push(p.x, p.y, p.z); normal.push(n.x, n.y, n.z); uv.push(u, v); tone.push(...c); return position.length / 3 - 1; };
  const vec = (x, y, z) => new THREE.Vector3(x, y, z), wave = y => Math.sin(y * 7 + seed) * 0.015;
  for (let k = 0; k < leaves; k++) {
    const t = (k + rnd() * 0.8) / leaves, y = -0.32 + 0.66 * t, side = k % 2 ? 1 : -1, big = 0.115 + rnd() * 0.12, away = 0.03 + rnd() * 0.17;
    const from = vec(wave(y), y, 0.02), foot = vec(from.x + side * away, y + (rnd() - 0.3) * 0.12, 0.05 + rnd() * 0.07);
    // It hangs from its stalk and turns its face to the light: outwards and a little up.
    const turn = side * (0.5 + rnd() * 0.9), out = 0.12 + rnd() * 0.5, along = vec(Math.sin(turn), -Math.cos(turn) * 0.8, out * 0.7).normalize(), face = vec((rnd() - 0.5) * 0.7, 0.35 + rnd() * 0.35, 1).normalize();
    const across = vec().crossVectors(along, face).normalize(); face.crossVectors(across, along).normalize();
    const fold = 0.1 + rnd() * 0.12, curl = 0.05 + rnd() * 0.14, l = 0.66 + rnd() * 0.5, own = [l * (0.92 + rnd() * 0.2), l, l * (0.8 + rnd() * 0.3)];
    const at = (u, v) => foot.clone().addScaledVector(across, (u - 0.5) * big * 1.06).addScaledVector(along, v * big).addScaledVector(face, big * (Math.abs(u - 0.5) * 2 * fold - curl * v * v));
    const lean = u => face.clone().addScaledVector(across, (0.5 - u) * 0.7).normalize();
    const rows = fine ? [0, 0.5, 1] : [0, 1];
    let before = null;
    for (const v of rows) {
      const row = [0, 0.5, 1].map(u => point(at(u, v), lean(u), u, v, own));
      if (before) for (const q of [0, 1]) index.push(before[q], before[q + 1], row[q], before[q + 1], row[q + 1], row[q]);
      before = row;
    }
    if (fine) { const a = point(from, face, 0.49, 0.42, [0.95, 0.62, 0.7]), b = point(from.clone().add(vec(0, 0.007, 0)), face, 0.51, 0.42, [0.95, 0.62, 0.7]), c = point(at(0.5, 0.12), face, 0.5, 0.42, [1.3, 1, 1]); index.push(a, c, b); }
  }
  const g = new THREE.BufferGeometry().setIndex(index);
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(tone, 3));
  return g;
}

const overDoor = (p, t, doors) => doors.some(o => { const a = Math.atan2(p.z - t.z, p.x - t.x) - o.a; return Math.abs(p.y - t.y - o.up - o.tall / 2) < o.tall / 2 + 0.5 && Math.cos(a) > 0 && Math.abs(Math.sin(a)) * Math.hypot(p.x - t.x, p.z - t.z) < o.half + 0.7; });

/** One stem, all the way up in one piece: thick and woody at the ground, green and thin where it still grows. */
function climb(vines, t, at, beside, high, doors, fine) {
  const key = `${Math.floor(t.x / 40)},${Math.floor(t.z / 40)}`, v = vines.get(key) || { position: [], normal: [], tone: [], index: [] };
  vines.set(key, v);
  const over = new THREE.Vector3(), side = new THREE.Vector3(), out = new THREE.Vector3(), step = fine ? 0.2 : 0.28, n = Math.ceil(high / step);
  let last = null, before = at(-0.12), p = at(0);
  for (let i = 0; i <= n; i++) {
    const s = i / n, next = at((i + 1) * step);
    over.subVectors(next, before); side.subVectors(beside(i * step), p); out.crossVectors(over, side).normalize();
    if (out.x * (p.x - t.x) + out.z * (p.z - t.z) < 0) out.negate();
    side.crossVectors(out, over).normalize();
    if (overDoor(p, t, doors) || out.y < -0.35 || over.length() > step * 4) last = null;
    else {
      const w = 0.019 * (1 - s) ** 0.8 + 0.004, row = v.position.length / 3, k = 0.75 + 0.5 * Math.abs(Math.sin(i * 2.7 + high * 9)), bark = [mix(0.62, 0.7, s) * k, mix(0.17, 0.5, s) * k, mix(0.6, 0.6, s) * k];
      for (const c of [-1, 0, 1]) {
        v.position.push(p.x + side.x * w * c + out.x * (c ? -0.004 : w * 0.8), p.y + side.y * w * c + out.y * (c ? -0.004 : w * 0.8), p.z + side.z * w * c + out.z * (c ? -0.004 : w * 0.8));
        v.normal.push(out.x + side.x * c, out.y + side.y * c, out.z + side.z * c); v.tone.push(...bark.map(q => q * (c ? 0.95 : 1.8)));
      }
      if (last !== null) for (const q of [0, 1]) v.index.push(last + q, last + q + 1, row + q, last + q + 1, row + q + 1, row + q);
      last = row;
    }
    before = p; p = next;
  }
}

/** trees: [tree, where it stands]. The bark's foot is laid on the ground by its shader (see barkMaterial); the ivy follows it. */
export function addIvy(scene, trees, fine) {
  const rnd = random(8088), m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), beds = [[], [], []], vines = new Map();
  for (const [tree, t, doors = []] of trees) {
    if (t.lost) continue;
    m.compose(new THREE.Vector3(t.x, t.y, t.z), q.setFromAxisAngle(up, t.ry), new THREE.Vector3(t.s, t.sy || t.s, t.s));
    const tall = t.sy || t.s, here = heightAt(t.x, t.z);
    const skin = (a, y, lift) => {
      const p = tree.on(a, y, lift).applyMatrix4(m), hug = 1 - THREE.MathUtils.smoothstep(y * tall, 0, 7);
      if (hug > 0 && Math.abs(t.y - here) < 3) {
        const drop = Math.max(here - heightAt(p.x, p.z) - 0.8, 0), draw = 1 - 0.62 * hug * drop / (drop + 3);
        p.x = mix(t.x, p.x, draw); p.z = mix(t.z, p.z, draw);
        p.y += Math.min(2.5, Math.max(-9, heightAt(p.x, p.z) - here)) * hug;
      }
      return p;
    };
    const thick = tree.on(0, 9).length() ? Math.hypot(tree.on(0, 9).x, tree.on(0, 9).z) : 5, stems = Math.round(thick * t.s * (fine ? 2.1 : 1));
    const hue = rnd();
    let a = rnd() * TAU;
    for (let k = 0; k < stems; k++) {
      // They come in stands, with bare bark between.
      a += rnd() < 0.24 ? 0.7 + rnd() * 1.3 : (0.35 + rnd() * 0.5) / (thick * t.s);
      const high = 1.2 + rnd() ** 1.6 * 9.5, bow = rnd() * TAU, sway = (0.5 + rnd() * 0.9) / (thick * t.s), step = fine ? 0.4 : 0.62;
      climb(vines, t, y => skin(a + Math.sin(bow + y * 0.75) * sway, y / tall, 0.012), y => skin(a + Math.sin(bow + y * 0.75) * sway + 0.02, y / tall, 0.012), high, doors, fine);
      for (let y = 0.1; y < high; y += step * (0.85 + rnd() * 0.3)) {
        const b = a + Math.sin(bow + y * 0.75) * sway, h = y / tall, p = skin(b, h, 0.015), e = 0.12;
        const over = skin(b, h + e / tall, 0.015).sub(p), next = skin(b + 0.03, h, 0.015).sub(p), out = new THREE.Vector3().crossVectors(over, next).normalize();
        if (out.x * (p.x - t.x) + out.z * (p.z - t.z) < 0) out.negate();
        if (overDoor(p, t, doors)) continue; // nor over a doorway
        if (out.y < -0.35 || over.length() > 0.6) continue; // not under a root, nor over a sharp fold
        const ry = Math.atan2(out.x, out.z), tilt = -Math.asin(clamp(out.y * 0.5 + 0.5) * 2 - 1), young = clamp((y / high - 0.6) * 2.5);
        const l = 0.62 + rnd() * 0.4 + young * 0.35, colour = new THREE.Color(l * (0.86 + 0.3 * young + hue * 0.12), l, l * (0.8 - 0.1 * young));
        if (rnd() < 0.035) colour.setRGB(1.9, 0.62, 0.5).multiplyScalar(0.7 + rnd() * 0.4); // one that has turned
        beds[Math.floor(rnd() * 3)].push({ x: p.x, y: p.y, z: p.z, ry, tilt, roll: (rnd() - 0.5) * 0.5 + Math.cos(bow + y * 0.75) * -0.3, s: (1.18 - 0.5 * young) * (0.85 + rnd() * 0.35), colour });
      }
    }
  }
  const material = leafy({ map: picture(), alphaTest: 0.45, vertexColors: true }, 'ivy', 0.4);
  for (const v of vines.values()) {
    const g = new THREE.BufferGeometry().setIndex(v.index), n = v.position.length / 3;
    g.setAttribute('position', new THREE.Float32BufferAttribute(v.position, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(v.normal, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(v.tone, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(n * 2).fill(0.44), 2));
    const mesh = new THREE.Mesh(g, material);
    mesh.receiveShadow = true; mesh.matrixAutoUpdate = false;
    scene.add(mesh); watch(mesh, fine ? 40 : 22);
  }
  beds.forEach((bed, i) => scatter(scene, sprig(41 + i, fine ? 10 : 8, fine), material, bed, { far: fine ? 46 : 26, cell: 30 }));
}
