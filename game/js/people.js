// The people of Highbough: who they are, where they spend their days, and what they say.
import { PIER } from './isle.js';
import * as THREE from 'three';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
import { createHeroine, insideMouth } from './heroine.js';
import { BRIDGES, HOUSES, HOUSE, READERS, SHOES, STEP, TERRACE, TREES, WIDER, deckAt, inHall } from './decks.js';
import { Kit } from './kit.js';
import { drape, trueColour } from './cloth.js';
import { NOISE_GLSL, SUN, patch, time, byHour } from './shading.js';
import { slack } from './light.js';
import { PLACES, clamp, heightAt, mix, noise, smooth } from './world.js';
import { LIBRARY, OLD } from './old.js';
import { deepFolk } from './mountain.js';
import { motherFolk } from './mother.js';
import { beatAt, voiceAt } from './song.js';
import { posts } from './cafes.js';

export const FACES = ['osk', 'maren', 'dorrin', 'sefa', 'teo', 'ilva']; // in the order one meets them
const FABRICS = ['shirt', 'trousers', 'tunic', 'cape', 'belt', 'trim', 'boot', 'sole'];

// shirt, trousers, tunic, cape, belt, trim, boot, sole, then hair
const wear = (...c) => c.map(h => new THREE.Color(h));
const CLOTHES = {
  maren: wear('#cdbb96', '#4a4740', '#7a3a4a', '#2f6663', '#4a2f1f', '#d2a552', '#5a3d28', '#1d1612', '#d8d2c6'),
  osk: wear('#cdbd98', '#4c4337', '#5c6e4c', '#5c6e4c', '#5b3a22', '#c08a45', '#4d3523', '#1a1410', '#231b17'),
  ilva: wear('#e2d5b6', '#5d4b3a', '#2f7f7b', '#c98d38', '#6b3f22', '#e0b95e', '#6a4a30', '#1f1712', '#2a2019'),
  dorrin: wear('#c4b594', '#43474a', '#8b5a33', '#4c5a5e', '#3f2a1c', '#c9ad74', '#453124', '#191411', '#c4beb2'),
  sefa: wear('#dccda8', '#464a42', '#c48232', '#c48232', '#5b2f2a', '#f0dcae', '#583a26', '#1c1511', '#241a15'),
  teo: wear('#cbb890', '#4e4236', '#a34a30', '#3c6d6c', '#53351f', '#dcae58', '#54392a', '#1b1512', '#231913'),
  // The same builds in other clothes, for neighbours farther round the ring.
  wren: wear('#b9c2b4', '#51473c', '#4d5f7a', '#a8573a', '#4b3324', '#d6c08a', '#4a3324', '#1a1410', '#5a3a24'),
  bram: wear('#d6c49a', '#3f433f', '#7d4a5c', '#7d4a5c', '#4a3020', '#cfa75a', '#4f3826', '#1a1410', '#6b4a30'),
  pela: wear('#d8ccb0', '#4c4a44', '#9a4a2c', '#9a4a2c', '#4a2f1f', '#e2bf74', '#5a3d28', '#1d1612', '#7a5a3a'),
  corin: wear('#d3c8ac', '#454238', '#4f6350', '#36485a', '#3f2a1c', '#d2b67a', '#453124', '#191411', '#8a7a66'),
  juno: wear('#d9ceb2', '#4b4338', '#3f5c78', '#8d3f45', '#53351f', '#dcc08a', '#54392a', '#1b1512', '#3a261a'),
  marisol: wear('#e6d3b0', '#4a2a2a', '#a3202f', '#c98d38', '#6b3f22', '#f0cf7e', '#5a2a24', '#1f1712', '#2a1712'),
  tarn: wear('#c9bb98', '#3f3a44', '#2c5a5c', '#7a3a24', '#3f2a1c', '#d8b46a', '#453124', '#191411', '#6a5a48'),
  beck: wear('#d0c09a', '#4a4038', '#8a5a1e', '#8a5a1e', '#5b3a22', '#dca85a', '#4d3523', '#1a1410', '#1c1512'),
  hollis: wear('#d9d0bc', '#38343a', '#4a2f3c', '#4a2f3c', '#2f1f18', '#c9a35e', '#3a2a20', '#1b1512', '#4a3424'),
  ansa: wear('#e0d2b2', '#4c4a44', '#35616a', '#b5682c', '#4a2f1f', '#e2bf74', '#5a3d28', '#1d1612', '#5a3524'),
  dov: wear('#cdbd98', '#464a42', '#5a6f3c', '#5a6f3c', '#5b2f2a', '#dcc08a', '#583a26', '#1c1511', '#33241a'),
  rill: wear('#c8c0ac', '#4c4337', '#7a2f3a', '#7a2f3a', '#5b3a22', '#c08a45', '#4d3523', '#1a1410', '#3a2a20'),
  edda: wear('#dcd0b4', '#4a4740', '#5b4a7c', '#c8a04a', '#4a2f1f', '#e8d090', '#5a3d28', '#1d1612', '#8a6a44'),
  joss: wear('#d8cba8', '#3f4650', '#2a6f78', '#2a6f78', '#5b2f2a', '#f0dcae', '#4a3a2c', '#1c1511', '#4a2c1c'),
  mira: wear('#e2d5b6', '#5d4b3a', '#c0762c', '#2f5f6b', '#6b3f22', '#f0d08a', '#6a4a30', '#1f1712', '#6a4428'),
  tolly: wear('#cbb890', '#4e4236', '#3f6a4a', '#8a4a2a', '#53351f', '#dcae58', '#54392a', '#1b1512', '#5a4632'),
  linnea: wear('#dfe0d2', '#4a4740', '#3c6a58', '#c7a24c', '#4a2f1f', '#e6d49a', '#5a3d28', '#1d1612', '#e2dccf'),
  rowan: wear('#cfc0a0', '#3f4238', '#7a4a22', '#58703a', '#53351f', '#e0b866', '#54392a', '#1b1512', '#6e2f16'),
  vesna: wear('#e4dac2', '#40465a', '#33507c', '#b2443a', '#5b2f2a', '#f0dcae', '#583a26', '#1c1511', '#2a1a14'),
  ebbe: wear('#cdc3ac', '#454238', '#6a5a84', '#6a5a84', '#3f2a1c', '#d8c48c', '#453124', '#191411', '#8f8a80'),
  isa: wear('#d9cdb4', '#54483b', '#a8502f', '#3e6f69', '#50321f', '#ead3a0', '#5e4029', '#1c1511', '#3a2a1e'),
};

// People in the mosque, in plain light clothes, their shoes left at the door: only socks on the carpet.
Object.assign(CLOTHES, {
  yusuf: wear('#e9e4d8', '#d9d3c4', '#ece7db', '#ece7db', '#6b4a2f', '#cbb27a', '#dfd9cc', '#dcd6c8', '#231b17'),
  karim: wear('#ddd6c6', '#cfc7b6', '#b9c4bd', '#b9c4bd', '#5a4230', '#d6c391', '#d6d0c2', '#d2ccbe', '#c4beb2'),
  idris: wear('#ece8de', '#d6d2c6', '#8fa6b4', '#d9dcd8', '#53351f', '#e3d3a4', '#e0dbce', '#ddd7c9', '#231913'),
  amina: wear('#e4dccb', '#6a665c', '#5b7f86', '#466a72', '#4a3524', '#d9c896', '#dbd4c4', '#d7d0bf', '#d8d2c6'),
});

const polar = (t, a, r) => ({ x: t.x + Math.cos(a) * (r + WIDER), z: t.z + Math.sin(a) * (r + WIDER) });
const facing = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);
const outward = a => Math.PI / 2 - a; // the way to face, to look out from a deck at angle a

/** A walk along bridges, keeping to the clear ring round each trunk: [tree, angle] at either end. */
function route(...stops) {
  const points = [], ring = 5.15;
  let [name, angle] = stops[0];
  const arc = (t, a, b) => {
    const d = Math.atan2(Math.sin(b - a), Math.cos(b - a)), n = Math.max(2, Math.ceil(Math.abs(d) / 0.16));
    for (let i = 0; i <= n; i++) points.push(polar(t, a + d * i / n, ring));
  };
  for (const [next, to] of stops.slice(1)) {
    if (next !== name) {
      const b = BRIDGES.find(q => (q.a === name && q.b === next) || (q.b === name && q.a === next)), s = b.a === name ? 1 : -1;
      const out = Math.atan2(b.dz * s, b.dx * s);
      arc(TREES[name], angle, out);
      name = next;
      angle = out + Math.PI;
    }
    arc(TREES[name], angle, to);
    angle = to;
  }
  return points;
}

const REST = { stand: {}, sit: { sit: 1, L: [30, 9, 46, 1], R: [26, 11, 50, 1] }, rail: { bow: 17, L: [56, 14, 34, 1], R: [52, 16, 40, 1] }, tend: { bow: 25 }, read: { sit: 1, floor: 1, bow: 13, L: [27, 5, 52, 1], R: [27, 5, 52, 1] }, watch: { sit: 1, L: [26, 7, 44, 1], R: [24, 9, 46, 1] }, harp: { sit: 1, L: [62, 6, 40, 1], R: [58, -14, 52, 1] }, drums: { sit: 1, bow: 6, L: [34, 12, 62, 1], R: [34, 12, 62, 1] }, lute: { sit: 1, L: [70, 26, 66, 1], R: [10, 18, 98, 1] }, sing: { L: [20, 14, 50, 1], R: [24, 14, 60, 1] }, serve: { L: [22, 10, 62, 1], R: [20, 12, 66, 1] } };

// How people stand who have nothing to do with their hands: both together before the belt, one at the belt, or the arms at rest.
const STANCE = [{ L: [15, -6, 66, 1], R: [18, -8, 60, 1] }, { R: [8, -4, 84, 1] }, {}, { L: [10, -5, 80, 1] }];

/** A close round prayer cap, sewn to someone's own head: the hair under it is pressed flat, and what sticks out below stays as it was. */
function cap(model, [cloth, thread]) {
  model.updateMatrixWorld(true);
  let head = null, hair = null;
  const p = new THREE.Vector3(), back = new THREE.Matrix4(), skull = [];
  model.traverse(o => {
    if (o.isBone && o.name === 'head') head = o;
    if (!o.isSkinnedMesh) return;
    if (o.material.name === 'hair' || o.material.name === 'hair-short') hair = o;
    else if (o.material.name === 'face' || o.material.name === 'skin') { const at = o.geometry.attributes.position; for (let i = 0; i < at.count; i++) skull.push(p.fromBufferAttribute(at, i).clone().applyMatrix4(o.matrixWorld)); }
  });
  const top = Math.max(...skull.map(q => q.y)), levels = 14, tall = 0.104, half = Array.from({ length: levels }, () => [0, 0, 0]);
  const wide = skull.filter(q => Math.abs(top - q.y - 0.075) < 0.006), cx = 0, cz = (Math.max(...wide.map(q => q.z)) + Math.min(...wide.map(q => q.z))) / 2;
  for (const q of skull) { // how far the head reaches to the side, forward and back, all the way down
    const l = (top - q.y) / tall * (levels - 1);
    for (let k = Math.max(0, Math.ceil(l - 0.7)); k <= Math.min(levels - 1, l + 0.7); k++) { half[k][0] = Math.max(half[k][0], Math.abs(q.x - cx)); half[k][q.z > cz ? 1 : 2] = Math.max(half[k][q.z > cz ? 1 : 2], Math.abs(q.z - cz)); }
  }
  for (let k = 1; k < levels; k++) for (let n = 0; n < 3; n++) half[k][n] = Math.max(half[k][n], half[k - 1][n]);
  const round = (a, h) => { const f = clamp(-h / tall) * (levels - 1), k = Math.min(levels - 2, Math.floor(f)), g = n => mix(half[k][n], half[k + 1][n], f - k), x = Math.sin(a) / g(0), z = Math.cos(a) / g(Math.cos(a) > 0 ? 1 : 2); return 1 / Math.hypot(x, z); };
  const rim = a => -0.056 - 0.011 * (1 - Math.cos(a)), brow = -0.014, crown = 0.013; // it sits level above the brow and comes down a little further behind
  // From inside the edge, round its fold, up the band and over the crown.
  const profile = (a, v) => {
    const low = rim(a), r = round(a, low), up = clamp((v - 0.12) / 0.5), over = clamp((v - 0.62) / 0.38) * Math.PI / 2;
    if (v < 0.12) { const t = v / 0.12 * Math.PI; return [r + 0.0075 - 0.004 * Math.cos(t), low + 0.004 - 0.0035 * Math.sin(t)]; }
    const wall = r + 0.0115 - 0.0075 * up ** 2; // nearly upright, as felt stands
    return over ? [wall * Math.cos(over) ** 0.7, brow + (crown - brow) * Math.sin(over) ** 0.9] : [wall, mix(low + 0.004, brow, up)];
  };
  const kit = new Kit(), across = 96, down = 34;
  kit.sheet((u, v) => { const a = u * Math.PI * 2, [r, h] = profile(a, 1 - v); return new THREE.Vector3(cx + Math.sin(a) * r, top + h, cz + Math.cos(a) * r); }, across, down, cloth, {
    pattern: (u, v) => { // two sewn lines, small diamonds between them, and eight seams that meet at the top
      const j = down - 1 - Math.floor(v * down), i = Math.floor(u * across), k = Math.abs(i % 8 - 3.5) - 0.5;
      return j === 6 || j === 16 || j > 6 && j < 16 && Math.abs(j - 11) + k < 3.4 && Math.abs(j - 11) + k > 1.4 ? thread : null; } });
  const g = kit.geometry();
  g.computeVertexNormals();
  joined(g);
  const wool = patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: THREE.DoubleSide, defines: { STANDARD: '', OWN_LIGHT: '' } }), 'cover', () => {});
  slack(wool, 0.2);
  const mesh = new THREE.Mesh(g, wool);
  model.add(mesh);
  mesh.updateMatrixWorld();
  head.attach(mesh);
  mesh.castShadow = mesh.receiveShadow = true;
  if (!hair) return;
  const old = hair.geometry, flat = new THREE.BufferGeometry(), put = new Float32Array(old.attributes.position.count * 3), under = new Uint8Array(old.attributes.position.count);
  back.copy(hair.matrixWorld).invert();
  for (let i = 0; i < under.length; i++) {
    p.fromBufferAttribute(old.attributes.position, i).applyMatrix4(hair.matrixWorld);
    const dx = p.x - cx, dz = p.z - cz, a = Math.atan2(dx, dz), h = p.y - top, r = Math.hypot(dx, dz), k = smooth(rim(a) - 0.012, rim(a) + 0.003, h);
    if (k > 0) { const most = mix(9, round(a, Math.min(h, 0)) + 0.0035, k), least = Math.min(r, k < 1 ? mix(r, Math.min(r, most), k) : most); p.x = cx + dx / r * least; p.z = cz + dz / r * least; if (h > -0.012) { p.y = top - 0.012; } }
    under[i] = h > rim(a) + 0.012 ? 1 : 0;
    p.applyMatrix4(back).toArray(put, i * 3);
  }
  for (const n in old.attributes) flat.setAttribute(n, n === 'position' ? new THREE.BufferAttribute(put, 3) : old.attributes[n]);
  const keep = [];
  for (let i = 0; i < old.index.count; i += 3) { const [x, y, z] = [0, 1, 2].map(k => old.index.getX(i + k)); if (!(under[x] && under[y] && under[z])) keep.push(x, y, z); } // nobody sees what lies well inside
  flat.setIndex(keep);
  hair.geometry = flat;
}

/** Those who sit and read in the mosque. Only one looks up to greet whoever comes in. */
const readers = () => [['Yusuf', 'osk', 'yusuf'], ['Karim', 'dorrin', 'karim', ['Peace be upon you. Come in, there is always room.', 'Listen a while, if you like. The words carry well under the dome.', 'The Lantern Gate is never shut. That was the first thing we agreed on.']], ['Idris', 'teo', 'idris'], ['Amina', 'maren', 'amina']]
  .map(([name, body, look, lines = []], i) => { const [x, z, face] = READERS[i]; return { name, body, look, lines, does: 'read', ...inHall(x, z), yaw: face + TERRACE.way, cover: body === 'maren' ? 'scarf' : 'cap' }; });

/** Points of a sheet that lie in one place, as where its edges meet, are lit as one. */
function joined(g) {
  const at = g.attributes.position, n = g.attributes.normal, seen = new Map(), p = new THREE.Vector3();
  for (let i = 0; i < at.count; i++) { const k = [at.getX(i), at.getY(i), at.getZ(i)].map(q => Math.round(q * 2e4)).join(); (seen.get(k) || seen.set(k, []).get(k)).push(i); }
  for (const l of seen.values()) if (l.length > 1) { p.set(0, 0, 0); for (const i of l) { p.x += n.getX(i); p.y += n.getY(i); p.z += n.getZ(i); } p.normalize(); for (const i of l) n.setXYZ(i, p.x, p.y, p.z); }
}

/** A scarf over head and shoulders, cut to the head it is for and carried by it. */
function cover(model, colour, { across = 72, each = 3, key = 'cover', edit = () => {}, cut = null, band = null, ease = 0 } = {}) {
  model.updateMatrixWorld(true);
  const p = new THREE.Vector3(), points = [];
  let head = null, hair = null, shoulders = null;
  const body = [];
  model.traverse(o => {
    if (o.isBone && o.name === 'head') head = o;
    if (o.isBone && o.name === 'upperChest') shoulders = o;
    if (cut && o.isSkinnedMesh && !/^(hair|face|eye|brow|lash|teeth)/.test(o.material.name)) { const at = o.geometry.attributes.position; for (let i = 0; i < at.count; i++) if (Math.abs(at.getX(i)) < (ease ? 0.112 : 0.192) && at.getY(i) > 1.1) body.push(p.fromBufferAttribute(at, i).clone()); }
    if (!o.isSkinnedMesh || !['hair', 'face', 'skin'].includes(o.material.name)) return;
    if (o.material.name === 'hair') { hair = o; return; } // it goes under the scarf
    const at = o.geometry.attributes.position;
    for (let i = 0; i < at.count; i += 3) points.push(p.fromBufferAttribute(at, i).clone().applyMatrix4(o.matrixWorld));
  });
  const top = Math.max(...points.map(q => q.y)), near = points.filter(q => q.y > top - 0.13 && Math.abs(q.x) < 0.2), span = k => { const l = near.map(q => q[k]); return [(Math.min(...l) + Math.max(...l)) / 2, (Math.max(...l) - Math.min(...l)) / 2]; };
  const [cx, rx] = span('x'), [cz, rz] = span('z'), kit = new Kit();
  {
    if (hair) hair.visible = false;
    // From the crown over the brow, close along the cheeks, together under the chin, then out over the shoulders.
    // Each row: how far below the crown, how wide and how deep beside the head, how far open for the face.
    const rows = cut || [[0.022, 0.001, 0.001, 0], [0.018, 0.45, 0.45, 0], [0.002, 0.82, 0.82, 0], [-0.026, 1.03, 1.04, 0], [-0.046, 1.09, 1.1, 0.5], [-0.09, 1.13, 1.13, 0.9], [-0.14, 1.11, 1.12, 0.97], [-0.19, 1.05, 1.06, 0.84], [-0.225, 1.0, 1.02, 0.4], [-0.234, 1.14, 1.24, 0],
      [-0.237, 1.68, 1.66, 0], [-0.244, 2.2, 1.86, 0], [-0.264, 2.66, 1.95, 0], [-0.302, 2.98, 1.98, 0], [-0.355, 3.14, 1.98, 0], [-0.41, 3.2, 2.04, 0]];
    const down = (rows.length - 1) * each, turn = Math.PI * 2;
    const lay = f => { const k = Math.min(rows.length - 2, Math.floor(f)), q = f - k, [a, b, c, d] = [-1, 0, 1, 2].map(n => rows[clamp(k + n, 0, rows.length - 1)]);
      return b.map((y, n) => y + 0.5 * q * (c[n] - a[n] + q * (2 * a[n] - 5 * y + 4 * c[n] - d[n] + q * (3 * (y - c[n]) + d[n] - a[n])))); };
    // Three rows of the cloth lie just where it opens for the face, so that the opening is round at the top and not a point.
    let brow = 0;
    while (cut && lay(brow)[0] > -0.0428) brow += 0.002;
    const first = Math.round(brow * each), row = v => { const j = Math.round(v * down); return lay(brow && j >= first && j < first + 3 ? brow + [0, 0.3, 1.1][j - first] / each : j / each); };
    // Cut to someone's own shoulders: how far out they reach on every side, never less than what lies above.
    const ways = 48, levels = 26, from = -0.222, long = 0.24, reach = Array.from({ length: levels }, () => new Float32Array(ways));
    for (const q of body) {
      const dx = q.x - cx, dz = q.z - cz, i = Math.atan2(dx, dz) / turn * ways, j = (top + from - q.y) / long * (levels - 1), r = Math.hypot(dx, dz);
      for (let m = Math.max(0, Math.ceil(j - 1.25)); m <= Math.min(levels - 1, j + 1.25); m++) for (let n = Math.ceil(i - 1.32); n <= i + 1.32; n++) { const w = (n % ways + ways) % ways; if (r > reach[m][w]) reach[m][w] = r; }
    }
    for (let j = 1; j < levels; j++) for (let i = 0; i < ways; i++) reach[j][i] = Math.max(reach[j][i], reach[j - 1][i]);
    if (cut && !ease) for (const l of reach) { // cloth spans the hollows: at every height it is as wide as a band drawn tight around her
      const tight = l.slice(), X = i => Math.sin(i / ways * turn) * l[i], Z = i => Math.cos(i / ways * turn) * l[i];
      for (let j = 0; j < ways; j++) if (l[j]) for (let d = 2; d < ways / 2; d++) {
        const k = (j + d) % ways; if (!l[k]) continue;
        const x0 = X(j), z0 = Z(j), ex = X(k) - x0, ez = Z(k) - z0;
        for (let m = 1; m < d; m++) { const i = (j + m) % ways, sx = Math.sin(i / ways * turn), sz = Math.cos(i / ways * turn), r = (x0 * ez - z0 * ex) / (sx * ez - sz * ex); if (r > tight[i] && r < 0.4) tight[i] = r; }
      }
      l.set(tight);
    }
    /** In front it hangs in curves from one shoulder to the other, a little askew, as a scarf does whose end is thrown over the shoulder. */
    const swag = (a, h) => { const s = Math.sin(a), f = smooth(-0.05, 0.6, Math.cos(a)); return f ? f * 0.013 * (0.5 + 0.5 * Math.cos((h - 0.1 * s * s + 0.035 * s + 0.006 * Math.sin(a * 5)) * 128)) ** 1.4 * smooth(-0.236, -0.26, h) * smooth(-0.47, -0.36, h) + f * 0.006 : 0; };
    const lies = (a, h) => {
      const j = clamp((from - h) / long) * (levels - 1), k = Math.min(levels - 2, Math.floor(j)), f = (a / turn % 1 + 1) % 1 * ways;
      let sum = 0, most = 0;
      for (let d = -3; d <= 3; d++) { const i = Math.floor(f) + d, t = f - Math.floor(f), g = n => mix(reach[k][(n + ways) % ways], reach[k + 1][(n + ways) % ways], j - k); const r = mix(g(i), g(i + 1), t); sum += r; most = Math.max(most, r); }
      return ease ? mix(sum / 7, most, 0.6) + ease : sum / 7;
    };
    /** A square folded corner to corner: behind, its point hangs down between the shoulder blades, a little to one side, with slanting edges. */
    const point = a => { const d = Math.abs(a - Math.PI - 0.1), t = Math.max(0, 1 - d / 1.5); return 0.215 * (Math.sqrt(t * t + 0.0025) - 0.05) * smooth(0, 0.25, t); };
    if (band) kit.sheet((u, v) => { // the close cap under it, which keeps every hair in
      const a = (u - 0.5) * 3.7, h = mix(-0.012, -0.063, v), k = mix(0.9, 1.045, smooth(0, 0.6, v));
      return new THREE.Vector3(cx + Math.sin(a) * rx * k, top + h - 0.012 * v * Math.abs(Math.sin(a)) ** 2, cz - 0.002 + Math.cos(a) * rz * k);
    }, 40, 8, band);
    kit.sheet((u, v) => {
      const [h_, wide, deep, given] = row(v), ang = u * turn, h = h_ - (cut && !ease ? smooth(-0.285, -0.42, h_) * (point(ang) + 0.03 * Math.max(0, Math.cos(ang)) ** 3 - 0.012 * Math.sin(ang) ** 2) : cut ? -0.085 * Math.sin(ang) ** 4 * smooth(-0.262, -0.42, h_) : 0), open = cut ? 0.66 * clamp(1 - Math.abs((h + 0.126) / 0.083) ** 2.4) ** 0.5 : given, o = Math.max(open, 0), half_ = Math.min(u, 1 - u) * turn, drawn = half_ + o * (1 - half_ / (turn / 2)) * (cut ? Math.exp(-half_ / (o + 0.55)) : 1), a = u < 0.5 ? drawn : turn - drawn, low = ease ? smooth(-0.212, -0.236, h) : smooth(-0.236, -0.27, h), side = Math.min(u, 1 - u) * 2;
      // Folds: fine ones that run from the chin up behind the ear, broad ones where it lies over the shoulders.
      const up = h * 34 + side * 9, tuck = Math.sin(up) * 0.5 + Math.sin(up * 1.9 + 2) * 0.3 + noise(side * 7, h * 40 + 3) - 0.5;
      const fold = 1 + tuck * 0.05 * smooth(0.0, -0.08, h) * smooth(0, 0.1, side) * (1 - low) + low * (0.055 * Math.sin(a * 6 + h * 26 + 1) + 0.03 * Math.sin(a * 13 - h * 40));
      const hem = cut && !ease ? 1 - 0.03 * smooth(0.12, 0.02, side) * smooth(0.02, 0.2, open) + (side < 0.012 && open > 0.1 ? 0.012 : 0) : side < 0.03 && open > 0.1 ? 1.03 : 1; // the edge round the face is folded over, and lies close to the cheek
      if (cut && low > 0) {
        const r = Math.max(Math.hypot(Math.sin(a) * rx * wide, Math.cos(a) * rz * deep), lies(a, h) + 0.009 + ease * 1.6 * Math.exp(-(((h + 0.25) / 0.03) ** 2))) * (1 + 0.4 * Math.max(0, fold - 1)) + 0.012 * smooth(-0.22, -0.3, h) * Math.cos(Math.atan2(Math.sin(a), Math.cos(a)) * 0.5) ** 6 * (Math.sqrt(Math.sin((h * 30 + Math.sin(a) * 1.9) * 1.6) ** 2 + 0.09) - 0.25) + (ease ? 0.003 * low * (1 + Math.sin(a * 9 + h * 60)) : low * (smooth(-0.25, -0.34, h) * mix(1, 0.15, smooth(0, 0.7, Math.cos(a))) * (0.0075 * (1 + Math.sin(a * 6 + 1.3 * Math.sin(a * 2 + 1) + h * 11)) + 0.0045 * (1 + Math.sin(a * 11 + 1.7 * Math.sin(a * 3) - h * 8))) + swag(a, h) + smooth(-0.36, -0.6, h) * 0.011 * (1 + Math.sin(a * 8 + 1.2 * Math.sin(a * 3 + 2) + h * 5))));
        const x = Math.sin(a) * rx * wide * fold, z = Math.cos(a) * rz * deep * fold;
        return new THREE.Vector3(cx + mix(x, Math.sin(a) * r, low), top + h - low * 0.05 * Math.max(Math.cos(a), 0) ** 2, cz - 0.004 + mix(z, Math.cos(a) * r, low));
      }
      const x = Math.sin(a) * rx * wide * fold * hem, z = Math.cos(a) * rz * deep * fold * hem - low * 0.012;
      return new THREE.Vector3(cx + x, top + h - low * 0.04 * Math.max(Math.cos(a), 0) ** 2, cz - 0.004 + z - (cut && !ease ? 0.015 * Math.max(0, -Math.cos(a)) ** 2 * Math.exp(-(((h + 0.115) / 0.055) ** 2)) : 0)); // room for the hair gathered behind
    }, across, down, colour, { folds: true });
  }
  const g = kit.geometry();
  g.computeVertexNormals();
  joined(g); // no seam down the front where the two edges of the sheet meet
  const cloth = patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: THREE.DoubleSide, defines: { STANDARD: '', OWN_LIGHT: '' } }), key, edit);
  slack(cloth, 0.2);
  // The upper part goes with the head, what lies on the shoulders stays with them.
  const at = g.attributes.position, bones = [], weights = [];
  for (let i = 0; i < at.count; i++) { const w = smooth(-0.275, -0.2, at.getY(i) - top); bones.push(0, 1, 0, 0); weights.push(w, 1 - w, 0, 0); }
  g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(bones, 4));
  g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(weights, 4));
  const mesh = new THREE.SkinnedMesh(g, cloth);
  mesh.frustumCulled = false;
  model.add(mesh);
  mesh.updateMatrixWorld();
  mesh.bind(new THREE.Skeleton([head, shoulders]));
  mesh.castShadow = mesh.receiveShadow = true;
  return { mesh, top };
}

/** At the kitchen on the mosque's patio: who cooks, who waits, and who has sat down. */
const isleFolk = [
  { name: 'Wenna', body: 'ilva', look: 'marisol', x: PIER.deck.x + 2.6, y: PIER.y, z: PIER.deck.z + 3.1, yaw: 0.25, does: 'stand', waves: true, lines: [
    'A visitor! The turtles told me. They tell me everything, only slowly.',
    'I keep the light. It keeps me too, when the wind gets up.',
    'You came in the Swallow? Then the kettle is on. It is always on.',
    'Mind the eastern rocks. Old Puffer has no manners at all.'] },
];
const patioFolk = () => [
  { name: 'Nadim', body: 'osk', look: 'karim', cover: 'cap', ...posts['Cloudside Kitchen'], does: 'serve', lines: [
    'Shawarma? It has been turning since morning. Say when.',
    'The garlic sauce is free. Everybody asks, so now I say it first.',
    'Coffee cooks in hot sand here. Slowly. That is the whole secret.'] },
  { name: 'Samira', body: 'maren', look: 'mira', cover: 'scarf', ...posts.patio0, does: 'sit', lines: [
    'I came up for the view. I stay for the bread.',
    'Go right to the end of the terrace. There is a house there with nothing behind it but sky.'] },
  { name: 'Farid', body: 'dorrin', look: 'juno', ...posts.patio2, does: 'sit', lines: [
    'Two wraps and a mint tea. That is not lunch, that is a plan.',
    'Sit wherever you like. Nobody here is in a hurry.'] },
  { name: 'Leena', body: 'sefa', look: 'amina', cover: 'scarf', ...posts.patio4, does: 'sit', lines: [
    'Dip it in the red one. No, the other red one.'] },
  { name: 'Ziad', body: 'teo', look: 'rill', ...posts['Kitchen queue'], does: 'stand', lines: [
    'I only came to look at the clouds. Then the wind turned.'] },
];

/** A scarf cut to someone's own head and shoulders; with `ease` it is the townspeople's, tucked into the coat at the shoulders and left loose in front and behind. `veil_` is how far down it has come so far. */
function scarf(group, colour, band, veil_, { across = 128, each = 7, ease = 0 } = {}) {
  const { mesh, top } = cover(group, colour, { across, each, ease, key: 'hijab', band,
    cut: [[0.03, 0.001, 0.001, 0], [0.025, 0.4, 0.4, 0], [0.011, 0.72, 0.72, 0], [-0.013, 0.97, 0.97, 0], [-0.05, 1.115, 1.1, 0], [-0.092, 1.17, 1.13, 0], [-0.135, 1.14, 1.11, 0], [-0.175, 1.06, 1.06, 0], [-0.2, 0.98, 1.05, 0], [-0.215, 0.95, 1.03, 0],
      [-0.228, 1.0, 1.0, 0], [-0.245, 1.35, 1.12, 0], [-0.27, 1.7, 1.25, 0], [-0.31, 2.0, 1.35, 0], [-0.36, 2.15, 1.42, 0], [-0.42, 2.2, 1.46, 0]], edit: shader => {
    shader.uniforms.uVeil = veil_; shader.uniforms.uTop = { value: top }; shader.uniforms.uDeep = { value: ease ? 0.7 : 1 };
    trueColour(shader, 0.4, '1., 1., .99');
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vCut; uniform float uVeil, uTime, uTop;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vCut = position;
        transformed += normalize(position - vec3(0., position.y - .02, .03)) * .02 * exp(-max(position.y - uVeil, 0.) / .035); // its edge stands off while it settles
        transformed += normal * sin(uTime * 1.6 + position.x * 19. + position.y * 23.) * .0016 * smoothstep(1.36, 1.24, position.y);
        { float hangs = smoothstep(uTop - .4, uTop - .66, position.y); transformed += vec3(.008 * sin(uTime * 1.3 + position.y * 9.), 0., -.007 - .007 * sin(uTime * 1.9 + position.x * 11.)) * hangs; }`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vCut; uniform float uVeil, uTop, uDeep; ${NOISE_GLSL}
        float crease(float at, float sharp){ float w = .5 + .5 * cos(at * 6.28318); return 1. - pow(w, sharp * 1.5); }
        /** How the cloth lies: gathers that sweep from the crown past the temple to under the chin, and soft hangs over the shoulders. */
        float laid(vec3 q){
          float y = q.y - uTop, side = atan(q.x, q.z), round_ = sqrt(side * side + .03), other = .5 + .5 * sin(side), behind = smoothstep(.1, -.75, cos(side)), low = smoothstep(-.2, -.26, y);
          float bend = vnoise(vec2(sin(side), cos(side)) * 2.1 + vec2(14., y * 9. + 5.)), sweep = y * 21. + round_ * 1.5 * smoothstep(.0, -.2, y) + (bend - .5) * mix(1.5, .6, behind) + other * .5;
          float gather = smoothstep(.35, .95, round_) * smoothstep(-.02, -.1, y) * (1. - .72 * behind);
          float head = (crease(sweep, 1.7) * .6 + crease(sweep * 1.9 + bend * 2., 1.5) * .25) * mix(.16, 1., gather);
          float neck = smoothstep(-.17, -.215, y) * (crease(y * 62. + cos(side) * 1.1 + bend, 1.6) * .75);
          // Over the shoulders it hangs in a few broad folds that open out from the neck, with a finer one here and there.
          float open_ = smoothstep(-.235, -.34, y), wander = .35 * sin(side * 2. + 1.) + .25 * sin(side * 3. - y * 7.) + bend * .5;
          float hang = (.5 + .5 * cos((side * .9549 + wander + y * 1.8) * 6.28318)) * .62 + pow(.5 + .5 * cos((side * 1.7507 - wander * 1.4 - y * 2.6) * 6.28318), 2.) * .3;
          float s1 = sin(side), front_ = smoothstep(-.05, .6, cos(side)), curve = y - .1 * s1 * s1 + .035 * s1;
          float swag = pow(.5 + .5 * cos((curve + .006 * sin(side * 5.)) * 128.), 1.2) * .75 + pow(.5 + .5 * cos((curve * 1.63 - .03 * s1 + bend * .02) * 128. + 1.), 2.) * .35 * smoothstep(-.24, -.3, y);
          return mix(max(head, neck), mix(mix(.5, hang, open_ * .85), swag, front_ * smoothstep(-.52, -.36, y)), low);
        }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float below = vCut.y - uVeil - .012 * sin(atan(vCut.x, vCut.z) * 5. + vCut.y * 30.);
        if (below < 0.) discard;
        diffuseColor.rgb *= gl_FrontFacing ? 1. : .55;
        { float near_ = smoothstep(1.6, .5, length(vViewPosition)), fine = max(fwidth(vCut.y), fwidth(vCut.x)) * 2100.; diffuseColor.rgb *= 1. + .1 * near_ * (1. - smoothstep(1., 2.6, fine)) * sin(vCut.y * 2100.) * sin(atan(vCut.x, vCut.z) * 190.); } // the weave
        float lie = laid(vCut); diffuseColor.rgb *= mix(vec3(1.), mix(vec3(.62, .55, .57), vec3(1.05), smoothstep(.0, .55, lie)), uDeep); // deeper in the folds`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition), ax = cross(dy, normal), ay = cross(normal, dx);
          float det = dot(dx, ax), deep = .0042; vec3 qx = dFdx(vCut), qy = dFdy(vCut); float s_ = max(1., .0014 / max(length(qx), 1e-6)); vec2 d = vec2(laid(vCut + qx * s_) - lie, laid(vCut + qy * s_) - lie) / s_ * deep; // asked beside the point, so that it is smooth from one dot to the next
          vec3 tilt = sign(det) * (d.x * ax + d.y * ay) / max(abs(det), 1e-12); tilt *= min(1., 1.1 / max(length(tilt), 1e-4));
          normal = normalize(normal - tilt * faceDirection); }`)
      .replace('#include <emissivemap_fragment>', `
        { float edge = 1. - max(dot(normalize(vNormal) * faceDirection, normalize(vViewPosition)), 0.); totalEmissiveRadiance += diffuseColor.rgb * edge * edge * .3; } // the bloom of soft cloth`);
  } });
  return { mesh, top };
}

/** Long sleeves for bare arms, of the scarf's cloth: they run down from her shoulders to her wrists as `on` goes from 0 to 1. */
function sleeves(her, colour, on) {
  const made = [], a = new THREE.Vector3(), b = new THREE.Vector3(), p = new THREE.Vector3();
  her.group.traverse(o => { if (o.isSkinnedMesh && o.material.name === 'arm') made.push(o); });
  return made.map(arm => {
    const g = new THREE.BufferGeometry(), from = arm.geometry, at = from.attributes.position, n = at.count, down = new Float32Array(n), index = [], plain = new Float32Array(n * 3);
    const spot = name => new THREE.Vector3().setFromMatrixPosition(arm.skeleton.boneInverses[arm.skeleton.bones.findIndex(q => q.name === name)].clone().invert()).applyMatrix4(arm.bindMatrixInverse);
    const lines = [...'LR'].map(s => ['upperArm', 'foreArm', 'hand'].map(name => spot(name + s)));
    for (let i = 0; i < n; i++) { // how far down the arm: 0 at the shoulder, 1 at the elbow, 2 at the wrist
      p.fromBufferAttribute(at, i).toArray(plain, i * 3);
      let best = Infinity;
      for (const line of lines) for (let k = 0; k < 2; k++) {
        a.subVectors(line[k + 1], line[k]); b.subVectors(p, line[k]);
        const t = b.dot(a) / a.lengthSq(), off = b.addScaledVector(a, -clamp(t, k ? 0 : -1, k ? 3 : 1)).length();
        if (off < best) { best = off; down[i] = k + t; }
      }
    }
    for (let i = 0, all = from.index; i < all.count; i += 3) { const t = [0, 1, 2].map(k => all.getX(i + k)); if (Math.min(...t.map(k => down[k])) < 1.99) index.push(...t); }
    g.setAttribute('position', new THREE.BufferAttribute(plain, 3));
    for (const name of ['normal', 'skinIndex', 'skinWeight']) g.setAttribute(name, from.attributes[name]);
    g.setAttribute('aDown', new THREE.BufferAttribute(down, 1));
    g.setIndex(index);
    const cloth = patch(new THREE.MeshStandardMaterial({ color: new THREE.Color(...colour), roughness: 0.95, side: THREE.DoubleSide, defines: { STANDARD: '', OWN_LIGHT: '' } }), 'sleeve', shader => {
      shader.uniforms.uOn = on;
      trueColour(shader, 0.4, '1., 1., .99');
      shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nattribute float aDown; varying float vDown; varying vec3 vCut;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvDown = aDown; vCut = position; transformed += normal * (.006 + .007 * smoothstep(.9, 1.9, aDown) + .0024 * sin(aDown * 24. + 2.6 * sin(position.x * 60. + position.z * 45.)));'); // loose, and gathered crosswise a little
      shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vDown; varying vec3 vCut; uniform float uOn;')
        .replace('#include <color_fragment>', `#include <color_fragment>
          if (vDown > min(uOn * 2.4 - .3, 1.99)) discard;
          diffuseColor.rgb *= (gl_FrontFacing ? 1. : .5) * (.95 + .05 * sin(vDown * 24. + 2.6 * sin(vCut.x * 60. + vCut.z * 45.))) * mix(1., .86, smoothstep(1.93, 1.945, vDown)); // folds, and a hem at the wrist`);
    });
    slack(cloth, 0.2);
    const mesh = new THREE.SkinnedMesh(g, cloth);
    mesh.frustumCulled = false;
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.visible = false;
    arm.parent.add(mesh);
    mesh.position.copy(arm.position); mesh.quaternion.copy(arm.quaternion); mesh.scale.copy(arm.scale);
    mesh.bind(arm.skeleton, arm.bindMatrix);
    return mesh;
  });
}

/** A scarf for the one who is played, for the mosque: it comes down over her hair as she draws near and lifts off when she has gone. `veil`: how far down it has come, which her hair has to know; `arms`: with sleeves. */
export function addScarf(her, veil, colour = [0.5, 0.235, 0.25], band = [0.36, 0.16, 0.18], arms = false) {
  const { mesh, top } = scarf(her.group, colour, band, veil, { across: 200, each: 11 }); // fine enough for folds that run aslant
  const hair = [], on = { value: 0 }, long = arms ? sleeves(her, colour, on) : [];
  her.group.traverse(o => { if (o.isMesh && o.material.name.startsWith('hair')) hair.push(o); });
  mesh.visible = false;
  let worn = 0;
  return {
    get worn() { return worn; },
    update(dt, wear) {
      worn = clamp(worn + (wear ? dt : -dt) / 1.3);
      veil.value = worn ? mix(top + 0.045, top - 0.82, smooth(0, 1, worn)) : 9;
      on.value = worn;
      for (const o of [mesh, ...long]) o.visible = worn > 0;
      for (const h of hair) h.visible = worn < 1;
    },
  };
}

/** Her boots: she slips them off at the door of the prayer hall, and they wait on the rack there until she comes out. */
export function addShoes(her, scene) {
  const worn = [], socks = [], pair = new THREE.Group(), spot = inHall(...SHOES.hers);
  her.group.traverse(o => { if (o.isMesh) { if (o.material.name === 'shoe') worn.push(o); else if (o.material.name === 'sock') socks.push(o); } });
  for (const o of worn) { // set side by side, and empty: the shafts stand by themselves and sink a little
    const g = o.geometry.clone(), at = g.attributes.position = new THREE.BufferAttribute(Float32Array.from({ length: o.geometry.attributes.position.count * 3 }, (_, i) => o.geometry.attributes.position.getComponent(Math.floor(i / 3), i % 3)), 3);
    for (let i = 0; i < at.count; i++) { const x = at.getX(i), y = at.getY(i), z = at.getZ(i), side = Math.sign(x), sink = clamp((y - 0.1) / 0.19) ** 2; at.setXYZ(i, x + side * (sink * 0.012 - 0.084), y - Math.max(0, y - 0.1) * 0.1 - sink * (z > 0.02 ? 0.004 : 0.012), z - sink * 0.016); }
    g.boundingSphere = null;
    const m = new THREE.Mesh(g, o.material);
    m.receiveShadow = true;
    pair.add(m);
  }
  pair.position.set(spot.x, spot.y + SHOES.high, spot.z);
  pair.rotation.y = TERRACE.way + 0.06;
  pair.visible = false;
  scene.add(pair);
  let off = false;
  return { update(inside) {
    if (inside === off || !socks.length) return;
    off = pair.visible = inside;
    for (const o of worn) o.visible = !inside;
    for (const o of socks) o.visible = inside;
  } };
}

/** Clothes, hair and brows for one who is played and dresses as the townspeople do. `colours` as in CLOTHES. */
export function dressTown(root, colours, tex, { waist, top }, sway, stride) {
  outfit(root, wear(...colours), 1, tex, { ...cutFor(waist - 0.05, 2, top), only: /^(fabric|hair|brows)$/ }, sway, stride);
}

/** A round cap for the mosque, for a man who is played: it comes down on his hair as he draws near. */
export function addCap(him, colours = CAPS[1]) {
  const hair = [], there = new Set();
  him.group.traverse(o => { there.add(o); if (o.isMesh && o.material.name.startsWith('hair')) hair.push(o); });
  const free = hair.map(o => o.geometry);
  cap(him.group, colours);
  const pressed = hair.map(o => o.geometry);
  let mesh = null, worn = 0;
  him.group.traverse(o => { if (o.isMesh && !there.has(o)) mesh = o; });
  const home = mesh.position.y;
  const show = on => { mesh.visible = worn > 0; hair.forEach((o, i) => { o.geometry = (on ? pressed : free)[i]; }); };
  show(false);
  return {
    get worn() { return worn; },
    update(dt, wear) {
      const was = worn;
      worn = clamp(worn + (wear ? dt : -dt) / 1.1);
      if (worn === was) return;
      mesh.position.y = home + 0.16 * (1 - smooth(0, 1, worn));
      show(worn > 0.72);
    },
  };
}

/** Everyone, in the order that matters: phones leave the last ones out. */
function cast() {
  const { pad, garden, loft, stair, hearth, hall } = TREES;
  const fire = polar(hearth, 3.5, 7.3), stool = b => ({ x: fire.x + Math.cos(b) * 1.75, z: fire.z + Math.sin(b) * 1.75 });
  const table = polar(loft, 3.62, 8.1), seat = b => ({ x: table.x + Math.cos(b) * 1.15, z: table.z + Math.sin(b) * 1.15 });
  const at = (tree, spot, face, does) => ({ ...spot, y: tree.y, yaw: typeof face === 'number' ? face : facing(spot, face), does });
  const greet = { x: pad.x - 3.2, z: pad.z - 8.6 };
  /** A spot in a house: s to the side and o towards the door from its middle, facing another such spot. */
  const inside = (name, s, o, toS, toO, does, up = 0) => {
    const h = HOUSES.find(q => q.name === name), spot = (s, o) => ({ x: h.x + h.dx * o + h.dz * s, z: h.z + h.dz * o - h.dx * s }), here = spot(s, o);
    return { ...here, y: h.y + HOUSE.sill + up, yaw: facing(here, spot(toS, toO)), does };
  };
  /** A spot in the library, in its own measure: z towards the main door. */
  const among = (x, z, toX, toZ, does) => {
    const { x: X, z: Z } = OLD.library, turn = Math.PI / 2 - LIBRARY.door, c = Math.cos(turn), s = Math.sin(turn), spot = (x, z) => ({ x: X + x * c + z * s, z: Z - x * s + z * c }), here = spot(x, z);
    return { ...here, y: LIBRARY.y, yaw: facing(here, spot(toX, toZ)), does };
  };
  const wish = { x: PLACES.wishes.x + 2.9, z: PLACES.wishes.z + 1.6 };
  return [
    { name: 'Osk', body: 'osk', ...at(pad, greet, { x: pad.x - 4.6, z: pad.z - 6 }, 'stand'), waves: true, lines: [
      'You put her down on the old stump. Nobody has managed that in nine years.',
      'That is the Lacewing. Step aboard and she takes you round the whole valley, then up to the mosque.',
      'Both bridges lead home. Highbough goes all the way round.',
      'I tie down anything that lands here. Mostly it is leaves.'] },
    { name: 'Maren', body: 'maren', ...at(hearth, stool(3.1), fire, 'sit'), lines: [
      'Sit, if you like. The fire has never minded strangers.',
      'The long bridge from this deck goes into the biggest tree there is. We keep our books in it.',
      'My grandmother hung the first bridge. She was afraid of heights, too.',
      'Go down and see the Elder Tree. It is older than all of us put together.'] },
    { name: 'Ilva', body: 'ilva', ...at(garden, polar(garden, 3.75, 7.95), outward(3.75), 'tend'), lines: [
      'The tree decides where the floor goes. We only ask politely.',
      'Leave the pale ones alone. They bite, and then they sulk.',
      'Water climbs up here by itself, if you plant the right roots.'] },
    { name: 'Dorrin', body: 'dorrin', ...at(stair, polar(stair, 0.85, 9.45), outward(0.85) + Math.PI, 'serve'), lines: [
      'Baskets, jars, honest rope. The rope is the part you want.',
      'Forty years I have sold rope, and forty years it has held.',
      'The ramp goes down to the glade. Coming back up is the hard part.'] },
    { name: 'Sefa', body: 'sefa', does: 'walk', path: route(['hearth', 5.2], ['stair', 4.6], ['stair', 6.1]), lines: [
      'Keep walking and it stops swaying. That is the whole secret.',
      'I carry messages. Today the message is good morning.',
      'The old trees down there are hollow. One of them has a stair inside, and it goes a long way up.',
      'There is a ring of stones west of the river. It hums when it rains.'] },
    { name: 'Teo', body: 'teo', ...at(loft, seat(0.4), table, 'sit'), lines: [
      'From up here you can count the storms on Oru. I am at eleven.',
      'If you hear bells at night, that is only the pods opening.',
      'You came from beyond the rings? What is it like, having a horizon?',
      'Hold a feather to the hole in the trunk, two floors up. It falls the wrong way.'] },
    { name: 'Fenna', body: 'maren', look: 'ansa', ...posts['The Mossy Cup'], does: 'serve', lines: [
      'First cup is free if you have never fallen off anything.',
      'The green one? Cloud milk. Do not ask where the clouds are kept.',
      'Up the steps is the town hall. The map on the table shows every place there is, nearly.'] },
    { name: 'Odo', body: 'osk', look: 'rill', ...posts.hall0, does: 'sit', lines: [
      'I sit here because every bridge in town goes past this table.',
      'Have you been into the mountain yet? Take the bridge from the garden deck. Follow the music.'] },
    { name: 'Alder', body: 'dorrin', look: 'corin', x: hall.x + 0.9, y: hall.y + 0.36, z: hall.z - 2.7, yaw: -0.3, does: 'stand', lines: [
      'Welcome to the town hall. If you have a complaint, there is a bench for it.',
      'We drew the map together. Everybody added the place they liked best.',
      'The bell rings when somebody comes home. We rang it for you.'] },
    { name: 'Wren', body: 'sefa', look: 'wren', does: 'walk', path: route(['garden', 5.0], ['loft', 1.9]), lines: [
      'Mind the third board. It complains.',
      'You are the one from the ship. The whole town heard you coming.'] },
    { name: 'Pela', body: 'maren', look: 'pela', ...inside('Tea room', 0.75, -1.75, 0, 1.5, 'stand'), lines: [
      'Up two flights, and still you came. Sit. It is the red kettle today.',
      'Everyone in Highbough has argued in this room, and nobody has stayed angry.',
      'There is another floor above. The hammocks are free after sundown.'] },
    { name: 'Juno', body: 'teo', look: 'juno', ...inside('Games', 0.746, -0.49, 0, -0.9, 'sit'), lines: [
      'You may take the white ones. They always look brave at the start.',
      'I have been about to win since Tuesday.'] },
    { name: 'Halden', body: 'dorrin', look: 'corin', ...among(1.5, 2.1, 1.89, 2.65, 'stand'), lines: [
      'Welcome to the Great Library. Three floors, and I have read nearly one of them.',
      'Behind one of these shelves there is a draught. I have looked for it for eleven years.',
      'Take any book you like. The tree remembers who has it.',
      'The far door leads to the balcony. The river sounds like pages from there.'] },
    { name: 'Nell', body: 'ilva', look: 'isa', ...among(6.6, 1.02, 6.6, 0, 'sit'), lines: [
      'Shh. They are just about to find the island.',
      'It says there is a tree by the falls that you can climb from the inside.',
      'This map shows a room under the library. There is no stair on it, though.'] },
    { name: 'Pim', body: 'teo', look: 'tolly', ...posts['The Landing Cup'], does: 'serve', lines: [
      'You look like someone who has just landed. Black root, then.',
      'Read the posts. Every one of them points true, apart from the one my cousin made.'] },
    { name: 'Sorrel', body: 'ilva', look: 'mira', ...posts.hall3, does: 'sit', lines: [
      'I like it when the bell moves and does not ring.'] },
    { name: 'Bram', body: 'osk', look: 'bram', ...at(loft, polar(loft, 1.75, 9.35), outward(1.75), 'rail'), lines: [
      'Best view in Highbough. Do not tell the others.',
      'My daughter wants to fly now. That is your fault, I think.'] },
    { name: 'Lio', body: 'teo', look: 'juno', ...wish, y: heightAt(wish.x, wish.z), yaw: facing(wish, PLACES.wishes), does: 'stand', lines: [
      'Every light here is something somebody hoped for. You may add one.',
      'Follow the path north and it takes you right through the giant that fell.'] },
    { name: 'Isa', body: 'ilva', look: 'isa', ...at(hearth, stool(0.5), fire, 'sit'), lines: [
      'We eat when the light goes orange. It is nearly always orange.',
      'Tell us one true thing about where you come from.'] },
  ];
}

// The photographs behind the skins were not all lit alike.
const TONE = { maren: 1.12, osk: 0.76, ilva: 1.2, dorrin: 0.8, sefa: 0.72, teo: 1.2 };

// How each one's clothes were cut: belt, hem and shoulder heights, for the folds.
const cutFor = (belt, hem, top) => ({ waist: belt + 0.05, hip: belt - 0.05, hem: hem + 0.01, chest: top - 0.12, deep: 0.007 }); // the large folds are in the cloth itself
const CUT = { maren: cutFor(0.847, 0.161, 1.24), osk: cutFor(0.983, 0.61, 1.401), ilva: cutFor(0.991, 0.442, 1.436), dorrin: cutFor(0.934, 0.421, 1.35), sefa: cutFor(0.81, 0.274, 1.199), teo: cutFor(1.044, 0.726, 1.486) };

const sunward = `vec3(${SUN.toArray().map(v => v.toFixed(4)).join(',')})`;

/** The hems were drawn a little ragged; bring each back to a level line, with the embroidery measured from it. */
function levelHems(root) {
  for (const part of ['tunic', 'cape']) {
    const cloth = root.getObjectByName(part), edge = root.getObjectByName(`${part}-trim-0`);
    if (!cloth?.geometry?.attributes.color || cloth.geometry.userData.level) continue;
    const at = cloth.geometry.attributes.position, ink = cloth.geometry.attributes.color, rim = [];
    const round = (a, i) => Math.atan2(a.getX(i), a.getZ(i) - 0.035);
    for (let i = 0; i < at.count; i++) if (ink.getW(i) < 0.01) rim.push([round(at, i), at.getY(i)]);
    if (rim.length < 8) continue;
    rim.sort((a, b) => a[0] - b[0]);
    const mean = rim.reduce((s, r) => s + r[1], 0) / rim.length, n = rim.length;
    const old = a => {
      let k = rim.findIndex(r => r[0] >= a);
      if (k < 0) k = 0;
      const [a0, y0] = rim[(k + n - 1) % n], [a1, y1] = rim[k], span = (a1 - a0 + Math.PI * 2) % (Math.PI * 2) || 1;
      return y0 + (y1 - y0) * Math.min(1, ((a - a0 + Math.PI * 2) % (Math.PI * 2)) / span);
    };
    const line = a => mean + 0.006 * Math.sin(2 * a + 1);
    const heights = new Float32Array(at.count * 4).fill(1);
    for (let i = 0; i < at.count; i++) {
      const a = round(at, i);
      if (ink.getW(i) < 0.01) at.setY(i, line(a));
      for (let k = 0; k < 3; k++) heights[i * 4 + k] = ink.getComponent(i, k);
      heights[i * 4 + 3] = Math.min(6, (at.getY(i) - line(a)) / 0.2);
    }
    cloth.geometry.setAttribute('color', new THREE.BufferAttribute(heights, 4));
    if (edge) {
      const p = edge.geometry.attributes.position;
      for (let i = 0; i < p.count; i++) { const a = round(p, i); p.setY(i, p.getY(i) + line(a) - old(a)); }
    }
    cloth.geometry.userData.level = true;
  }
}

/** Whether a picture of hair has hair at a spot, read once from a small copy of it. */
const seenThere = new Map();
function opaque(map) {
  const image = map?.image;
  if (!image) return () => true;
  if (!seenThere.has(image)) {
    const n = 192, c = document.createElement('canvas'); c.width = c.height = n;
    const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(image, 0, 0, n, n);
    seenThere.set(image, g.getImageData(0, 0, n, n).data);
  }
  const data = seenThere.get(image), n = 192, wrap = v => Math.min(n - 1, Math.floor((v - Math.floor(v)) * n));
  return (u, v) => data[(wrap(map.flipY ? 1 - v : v) * n + wrap(u)) * 4 + 3] > 110;
}

/** How close each point of the scalp and brow is to the hair, so the skin can darken into the roots rather than end at a hard edge. */
function findRoots(root) {
  const hair = [], skins = [];
  root.traverse(o => { if (o.isSkinnedMesh) (o.material.name === 'hair' ? hair : ['face', 'skin'].includes(o.material.name) ? skins : []).push(o); });
  if (!hair.length || skins.some(o => o.geometry.attributes.rooted)) return;
  const cell = 0.03, grid = new Map(), key = (x, y, z) => (x + 512) * 1048576 + (y + 512) * 1024 + z + 512;
  for (const h of hair) {
    const p = h.geometry.attributes.position, uv = h.geometry.attributes.uv, tint = h.geometry.attributes.color, there = opaque(h.material.map);
    for (let i = 0; i < p.count; i++) {
      if (tint?.itemSize === 4 && tint.getW(i) < 0.5) continue; // nor do the single fine hairs that lie on the brow and the crown
      if (uv && !there(uv.getX(i), uv.getY(i))) continue; // locks begin and end in thin air: only what one sees counts
      const at = [p.getX(i), p.getY(i), p.getZ(i)], k = key(...at.map(v => Math.floor(v / cell)));
      if (!grid.has(k)) grid.set(k, []);
      grid.get(k).push(at);
    }
  }
  let top = -Infinity;
  for (const s of skins) { const p = s.geometry.attributes.position; for (let i = 0; i < p.count; i++) top = Math.max(top, p.getY(i)); }
  for (const s of skins) {
    const p = s.geometry.attributes.position, out = new Float32Array(p.count);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      if (y < top - 0.13) continue; // not the cheeks and neck, where hair only hangs by
      let best = cell * cell;
      const cx = Math.floor(x / cell), cy = Math.floor(y / cell), cz = Math.floor(z / cell);
      for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let c = -1; c < 2; c++) for (const q of grid.get(key(cx + a, cy + b, cz + c)) || []) best = Math.min(best, (q[0] - x) ** 2 + (q[1] - y) ** 2 + (q[2] - z) ** 2);
      out[i] = (1 - smooth(0.004, 0.021, Math.sqrt(best))) * smooth(top - 0.13, top - 0.095, y);
    }
    s.geometry.setAttribute('rooted', new THREE.BufferAttribute(out, 1));
    s.geometry.userData.crown = top;
  }
}

/** Hair of single strands (tools/groom.py): woven of pale thread, it takes its colour here, and the light runs along it. */
const woven = new Map();
/** Tight curls: each tuft is made of small rings of hair that lie over one another, open between them and at the edge of the head. */
const COILS = /* glsl */`
  varying float vCap;
  vec2 hash2(vec2 p){ return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
  float rings(vec2 p){ // how much of a hair lies at a spot: the nearest of the rings round about
    vec2 i = floor(p), f = p - i; float best = 0.;
    for (int a = -1; a < 2; a++) for (int b = -1; b < 2; b++) { vec2 c = vec2(float(a), float(b)), h = hash2(i + c); vec2 q = c + .2 + .6 * h - f; q.y *= .75 + .5 * h.x; float l = length(q), wide = .34 + .24 * h.y;
      best = max(best, smoothstep(.26, .06, abs(l - wide)) * (.66 + .34 * h.x) * (.8 + .2 * q.y / wide)); }
    return best; }
  float coiled(vec2 at, float full, float seed, out float much){
    vec2 q = vec2(at.x * 4., at.y) * 2.7 + floor(seed * 23.) * 5.; vec2 w = fwidth(q); float near_ = smoothstep(1.1, .4, max(w.x, w.y)), ring = near_ > 0. ? rings(q) : 0.;
    much = vCap > .5 ? 1. : smoothstep(.2, .7, full + (ring - .55) * .7 * near_);
    return mix(.55, .2 + .75 * ring, near_) * mix(1., .55, vCap); }`;
function combed(m) {
  // Several of them carry the same picture of strands: one copy is enough.
  if (m.map.name && !woven.has(m.map.name)) woven.set(m.map.name, m.map);
  m.map = woven.get(m.map.name) || m.map;
  m.map.wrapS = m.map.wrapT = THREE.ClampToEdgeWrapping;
  m.map.anisotropy = 4;
  m.roughness = 0.62;
  const curly = m.map.name === 'curls';
  patch(m, curly ? 'curled' : 'combed', shader => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\nattribute vec3 _along; varying vec3 vAlong;${curly ? ' varying float vCap;' : ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>${curly ? '\nvCap = step(.2, fract(uv.x * 4.)) * step(fract(uv.x * 4.), .8); // the close cap under the tufts, by its place in the picture' : ''}`)
      .replace('#include <defaultnormal_vertex>', '#include <defaultnormal_vertex>\nvAlong = normalMatrix * (skinMatrix * vec4(_along, 0.)).xyz;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vAlong; float thread_ = .7, grey_ = 0.;${curly ? COILS : ''}`)
      .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(vNormal); nonPerturbedNormal = normal;') // whichever side of a lock is seen, it is lit as the outside of the head
      .replace('#include <map_fragment>', `#include <map_fragment>
        { vec4 hairs = texture2D(map, vMapUv, -1.3 * smoothstep(3.5, 1., length(vViewPosition))); diffuseColor.a = hairs.a; // sharper from close by, so that one sees single hairs
          thread_ = ${curly ? 'coiled(vMapUv, hairs.a, vColor.r, diffuseColor.a)' : 'clamp((hairs.g - .3) / .44, 0., 1.)'}; // how light a thread is, and how far it lies apart from the next
          vec3 own = diffuse; float pale = grey_ = smoothstep(.2, .6, dot(own, vec3(.33))); diffuseColor.rgb = own * mix(mix(.38, .5, pale), mix(1.24, .8, pale), thread_) * mix(vec3(1.), vec3(1.05, .99, .93), thread_ * (1. - pale)); }`)
      .replace('#include <alphatest_fragment>', curly ? 'if (diffuseColor.a < .08) discard; // the rest is a matter of how much of a dot it fills' : '#include <alphatest_fragment>')
      .replace('#include <aomap_fragment>', `#include <aomap_fragment>
        { float much = dot(reflectedLight.directDiffuse, vec3(.333)); reflectedLight.directDiffuse *= (1. - .3 * smoothstep(.1, .6, dot(diffuse, vec3(.33)))) / (1. + 1.2 * much); // full sun does not bleach it
          reflectedLight.indirectDiffuse *= mix(vec3(1.), vec3(1.14, 1., .84), grey_); // nor does the blue of the shade turn grey hair blue
          reflectedLight.directSpecular *= .22 * thread_ * (1. - .8 * grey_); reflectedLight.indirectSpecular *= thread_ * (1. - .6 * grey_); }`)
      .replace('#include <emissivemap_fragment>', `
        vec3 toEye = normalize(vViewPosition), n = normalize(vNormal), up = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz), sunDir = normalize((viewMatrix * vec4(${sunward}, 0.)).xyz);
        vec3 run = normalize(vAlong + vec3(0., 1e-4, 0.)), half_ = normalize(toEye + up * .9);
        float a = dot(normalize(run + n * (thread_ * .3 - .2)), half_), b = dot(normalize(run + n * (thread_ * .3 + .1)), half_), lit = smoothstep(-.2, .6, dot(n, up)) * smoothstep(-.1, .3, dot(n, toEye)), rim = pow(1. - abs(dot(n, toEye)), 2.5);
        totalEmissiveRadiance += ((diffuseColor.rgb * .35 + vec3(.035, .038, .04)) * pow(max(1. - a * a, 0.), 26.) + diffuseColor.rgb * vec3(.5, .42, .34) * pow(max(1. - b * b, 0.), 9.)) * lit * thread_ * vColor.g * (1. - .7 * grey_);
        totalEmissiveRadiance += diffuseColor.rgb * .07;
        totalEmissiveRadiance += (diffuseColor.rgb * 1.1 + .02) * vec3(1.2, .92, .64) * rim * (.1 + .8 * max(dot(-toEye, sunDir), 0.)) * thread_ * (1. - .7 * grey_);`);
  });
}

/** Joins the many small pieces of a person into a few, and gives them their colours. */
/** Where shoes are left at the door: the flat sole turned into the soft underside of a sock. */
function sock(mesh) {
  const g = mesh.geometry, from = g.attributes.position, count = from.count, pos = new Float32Array(count * 3), uv = new Float32Array(count * 2), sole = mesh.material.name === 'sole';
  g.computeBoundingBox();
  const mid = g.boundingBox.getCenter(new THREE.Vector3());
  for (let i = 0; i < count; i++) {
    const x = from.getX(i) - mid.x, y = from.getY(i), z = from.getZ(i) - mid.z, rim = Math.hypot(x / 0.05, z / 0.12) > 0.3;
    const k = !sole ? 1 - 0.1 * smooth(0.045, 0.01, y) : !rim ? 1 : y < 0.002 ? 0.72 : y < 0.012 ? 0.86 : 0.8, lift = !sole ? 0 : !rim ? (y < 0.012 ? 0.001 : 0) : y < 0.002 ? 0.003 : y < 0.012 ? 0.008 : 0;
    pos.set([mid.x + x * k, y + lift, mid.z + z * (1 - (1 - k) * 0.45)], i * 3);
    uv.set([(x + y) * 7, (z + y) * 7], i * 2);
  }
  mesh.geometry = g.clone().setAttribute('position', new THREE.BufferAttribute(pos, 3)).setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  mesh.geometry.computeVertexNormals();
  if (!sole) return;
  const n = mesh.geometry.attributes.normal; // the tiny ring in the middle has no shape of its own to go by
  for (let i = 0; i < count; i++) if (Math.hypot((from.getX(i) - mid.x) / 0.05, (from.getZ(i) - mid.z) / 0.12) <= 0.3) n.setXYZ(i, 0, from.getY(i) < 0.012 ? -1 : 1, 0);
}

function outfit(root, colours, tone, tex, cut, sway, stride) {
  const byKind = new Map(), linear = new THREE.Color();
  if (cut.scarf) { const band = []; root.traverse(o => { if (o.name.startsWith('neckband')) band.push(o); }); band.forEach(o => o.removeFromParent()); } // nothing stands up under a scarf
  levelHems(root);
  findRoots(root);
  root.traverse(o => {
    if (!o.isSkinnedMesh) return;
    if (cut.socks && /^(boot|sole)/.test(o.name) && !/top/.test(o.name)) sock(o);
    const kind = FABRICS.includes(o.material.name) ? 'fabric' : o.material.name === 'hair-short' ? 'hair' : o.material.name;
    if (cut.only && !cut.only.test(kind)) return;
    if (!byKind.has(kind)) byKind.set(kind, []);
    byKind.get(kind).push(o);
  });
  for (const [kind, meshes] of byKind) {
    const first = meshes[0];
    first.material = first.material.clone();
    if (kind === 'fabric') {
      let points = 0, corners = 0;
      for (const m of meshes) { points += m.geometry.attributes.position.count; corners += m.geometry.index.count; }
      const shape = { position: 3, normal: 3, uv: 2, skinIndex: 4, skinWeight: 4, color: 4 }, data = {}, index = new Uint32Array(corners);
      for (const [n, size] of Object.entries(shape)) data[n] = n === 'skinIndex' ? new Uint16Array(points * size) : new Float32Array(points * size);
      let p = 0, c = 0, shaft = 0; // how high the boots reach: above them the leggings are a little wider
      for (const m of meshes) if (m.name.startsWith('boot')) for (let i = 0, y = m.geometry.attributes.position; i < y.count; i++) shaft = Math.max(shaft, y.getY(i));
      for (const m of meshes) {
        const proud = m.name.startsWith('cape') || m.name.startsWith('mantle') ? 0.004 : 0, shy = m.name === 'tunic' ? 0.008 : 0, under = m.material.name === 'trousers'; // the cape lies over the tunic, never in it, and the legs stay inside the skirt
        const mark = /^buckle/.test(m.name) ? 12 : ['boot', 'sole', 'belt'].includes(m.material.name) ? 10 : under ? 8 : 0; // written where the hems keep their height: what is brass, leather or leggings
        const g = m.geometry, count = g.attributes.position.count, tint = linear.copy(colours[FABRICS.indexOf(m.material.name)]).toArray();
        for (const [n, size] of Object.entries(shape)) {
          const a = g.attributes[n];
          for (let i = 0; i < count; i++) for (let k = 0; k < size; k++) {
            const v = a ? a.getComponent(i, k) : 1;
            data[n][(p + i) * size + k] = n === 'color' && k < 3 ? v * tint[k] : n === 'color' && mark ? mark : n === 'position' && (proud || under || (shy && g.attributes.position.getY(i) > cut.chest - 0.2)) ? v + (under ? 0.009 * smooth(shaft, shaft + 0.05, g.attributes.position.getY(i)) - 0.039 * smooth(cut.hem - 0.05, cut.hem + 0.1, g.attributes.position.getY(i)) : proud - shy) * g.attributes.normal.getComponent(i, k) : v;
          }
        }
        // Leggings high under a long skirt are never seen, except where a stride would push them through it: leave them out.
        const covered = m.material.name === 'trousers' && cut.hem < 0.35 ? cut.hem + 0.08 : Infinity, y = g.attributes.position, at = g.index;
        for (let i = 0; i < at.count; i += 3) {
          if (Math.min(y.getY(at.getX(i)), y.getY(at.getX(i + 1)), y.getY(at.getX(i + 2))) > covered) continue;
          for (let k = 0; k < 3; k++) index[c++] = at.getX(i + k) + p;
        }
        p += count;
        if (m !== first) m.removeFromParent();
      }
      const g = new THREE.BufferGeometry().setIndex(new THREE.BufferAttribute(index.slice(0, c), 1));
      for (const [n, size] of Object.entries(shape)) g.setAttribute(n, new THREE.BufferAttribute(data[n], size));
      first.geometry = g;
      first.material = new THREE.MeshStandardMaterial({ name: 'fabric', map: tex.cloth, normalMap: tex.cloth_n, normalScale: new THREE.Vector2(0.55, 0.55), roughness: 0.94, vertexColors: true, side: THREE.DoubleSide });
      const trim = { value: colours[5] };
      patch(first.material, `fabric${cut.hem}`, shader => {
        shader.uniforms.uTrim = trim;
        drape(shader, { ...cut, sway, stride, sleeves: true, swing: 0.3 });
        trueColour(shader, 0.6, '1.05, .99, .92', '.5');
        shader.fragmentShader = shader.fragmentShader.replace('return h; }', `
          if (kind_ < 6.5) { // wool: drawn together by the belt it stands in small pleats above and below it; over chest and shoulders it hangs in slack folds from the points it rests on
            float trunk = 1. - smoothstep(.17, .24, abs(p.x)), over = p.y - ${cut.waist.toFixed(4)};
            float n1 = vnoise(d * 6.5 + vec2(p.y * 1.3, 11.)) * 2. - 1., n2 = vnoise(d * 12. + vec2(5., p.y * 2.2)) * 2. - 1., pleat = (1. - sqrt(n1 * n1 + .02)) * .6 + (1. - sqrt(n2 * n2 + .02)) * .4;
            h += pleat * trunk * (exp(-pow((over - .05) / .085, 2.)) + .9 * exp(-pow((over + .17) / .09, 2.))) * .0085;
            float s = abs(p.x), high = smoothstep(${(cut.chest - 0.2).toFixed(4)}, ${(cut.chest - 0.06).toFixed(4)}, p.y), bent = vnoise(vec2(p.x * 7. + 3., p.y * 6.) + d * .6);
            h += high * (1. - sqrt(pow(vnoise(vec2((p.y + s * s * 2.2) * 15. + bent * 1.6, p.x * 7. + d.y * 2.6 + 30.)) * 2. - 1., 2.) + .03)) * .0085;
          } else if (kind_ < 9.) h = h * 1.45 + crease(vnoise(vec2(p.y * 38. + 3. * vnoise(vec2(p.x * 20., p.z * 20.)), p.x * 11. + p.z * 6.))) * .0022;
          else h = kind_ > 11. ? 0. : (vnoise(p.xy * 260. + p.z * 90.) + .6 * vnoise(p.zy * 420.)) * .00022 + crease(vnoise(vec2(p.y * 46. + p.z * 16., p.x * 9.))) * .0022 * smoothstep(.02, .06, p.y) * smoothstep(.2, .1, p.y); // leather: a fine grain, and creases where the foot bends
          return h; }`)
          .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nif (vColor.a > 9.) normal = normalize(mix(normal, nonPerturbedNormal, .9)); // no weave in leather')
          .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = vColor.a > 11. ? .36 : vColor.a > 9. ? .56 : roughnessFactor;')
          .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nif (vColor.a > 11.) metalnessFactor = .75;')
          .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nif (vColor.a < 9.) { float in_ = mix(.8, 1.06, smoothstep(.0005, .0075, lie)); reflectedLight.indirectDiffuse *= in_; reflectedLight.directDiffuse *= mix(1., in_, .6); } // less light in the folds');
        shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uTrim; uniform float uDusk;')
          .replace('float dent = 0.;', 'float kind_ = 0.; float dent = 0.;')
          .replace('void main() {', 'void main() {\nkind_ = vColor.a;')
          .replace('#include <map_fragment>', `
            #include <map_fragment>
            diffuseColor.rgb = vec3(dot(diffuseColor.rgb, vec3(.33)) * 1.5 + .2); // the weave, without its own brown
            if (vColor.a > 9.) diffuseColor.rgb = vec3(.8 + .3 * vnoise(vCut.xy * 34. + vCut.z * 21.)); // leather, worn unevenly`)
          .replace('#include <color_fragment>', `
            #include <color_fragment>
            { // a stitched band above each hem: a stem that winds along it, a leaf in every bend, berries between, and a line on either side
              float cm = vColor.a * 20., x = vMapUv.x * 44., soft = clamp(fwidth(x) + fwidth(cm), .02, 2.);
              if (cm < 11.) {
                float bend = sin(x * .785), way = sign(bend), stem = 5.3 + .95 * bend, cell = mod(x, 4.) - 2.;
                vec2 r = vec2(cell, cm - 5.3 + way * .55); r = mat2(.83, -.56 * way, .56 * way, .83) * r;
                float leaf = abs(r.y) - .62 * (1. - r.x * r.x / 2.1), rib = abs(r.y) - .07;
                float berry = min(length(vec2(cell + 1.55, cm - 5.3 - way * 1.35)), length(vec2(cell - 1.3, cm - 5.3 - way * 1.75))) - .24;
                float line_ = min(abs(cm - 2.15) - .16, abs(cm - 8.45) - .16), dash = max(min(abs(cm - 2.75), abs(cm - 7.85)) - .1, abs(fract(x * .9) - .5) - .3);
                float sewn = min(min(max(leaf, .05 - abs(rib + .07)), abs(cm - stem) - .1), min(berry, min(line_, dash)));
                float on = smoothstep(soft * .6, -soft * .6, sewn), near_ = smoothstep(1., .15, soft);
                float thread = mix(1., .8 + .34 * sin(dot(r, vec2(5., 26.)) + 3. * vMapUv.y), near_ * .8);
                diffuseColor.rgb *= 1. - .34 * smoothstep(1.55, 1.95, cm) * smoothstep(9., 8.6, cm); // a darker strip sewn on underneath
                diffuseColor.rgb *= 1. - .3 * smoothstep(.22, .0, sewn) * near_;
                diffuseColor.rgb = mix(diffuseColor.rgb, uTrim * .82 * thread, on * .86);
              } }`)
          .replace('#include <emissivemap_fragment>', `
            diffuseColor.rgb = mix(vec3(dot(diffuseColor.rgb, vec3(.3, .59, .11))), diffuseColor.rgb, .74); diffuseColor.rgb += .02 * (1. - smoothstep(0., .07, dot(diffuseColor.rgb, vec3(.33)))); // plant dyes, washed often: none is black
            vec3 toEye = normalize(vViewPosition), sunDir = normalize((viewMatrix * vec4(${sunward}, 0.)).xyz);
            float fringe = pow(1. - abs(dot(normalize(vNormal), toEye)), 3.);
            totalEmissiveRadiance += diffuseColor.rgb * vec3(1., .8, .56) * (.05 + fringe * .7 * max(dot(-toEye, sunDir), 0.));
            { // wool has a nap that catches the sky at its outline, and in the evening the lanterns round about reach into its folds: dark cloth stays cloth, never a black shape
              vec3 up = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz), key = normalize(toEye + up * .7 + vec3(-.6, 0., 0.)); float close_ = smoothstep(30., 8., length(vViewPosition));
              float shine = pow(max(dot(normalize(normal), key) * .7 + .3, 0.), 1.5), lum = dot(diffuseColor.rgb, vec3(.33));
              totalEmissiveRadiance += (diffuseColor.rgb * .5 + .012) * vec3(.9, .95, 1.) * fringe * .5 * (1. - .5 * uDusk);
              totalEmissiveRadiance += (diffuseColor.rgb + .02) * vec3(1., .76, .55) * shine * uDusk * mix(1., .3, smoothstep(.02, .3, lum)) * close_; }`);
      });
    }
    const mesh = first, m = mesh.material;
    if (m.map) m.map.anisotropy = 4;
    mesh.castShadow = kind === 'fabric' || kind === 'hair' || kind === 'skin';
    mesh.receiveShadow = true;
    mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.9, 0), 1.35);
    if (kind === 'hair') {
      m.color.copy(colours[8]);
      m.alphaToCoverage = true;
      m.envMapIntensity = 0.45;
      slack(m, 0.08);
      m.roughness = 0.78;
      if (mesh.geometry.attributes._along) combed(m);
      else patch(m, 'townhair', shader => {
        shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>', `
            vec3 toEye = normalize(vViewPosition), sunDir = normalize((viewMatrix * vec4(${sunward}, 0.)).xyz);
            float rim = pow(1. - abs(dot(normalize(vNormal), toEye)), 2.);
            // A band of sky across the strands, broken up by them.
            vec3 up = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz), nn = normalize(normal), lie = normalize(up - nn * dot(up, nn) + 1e-4);
            float tilt = dot(lie, normalize(toEye + up)), band = pow(max(1. - tilt * tilt, 0.), 9.), strand = texture2D(map, vMapUv).r;
            totalEmissiveRadiance += (diffuseColor.rgb * .5 + vec3(.05, .055, .055)) * band * strand * strand * smoothstep(-.2, .6, dot(nn, up));
            totalEmissiveRadiance += diffuseColor.rgb * .07; // light also passes through from behind
            totalEmissiveRadiance += (diffuseColor.rgb * 1.3 + .035) * vec3(1.2, .9, .6) * rim * (.15 + .85 * max(dot(-toEye, sunDir), 0.));`);
      });
    } else if (kind === 'brows') {
      m.color.copy(colours[8]).multiplyScalar(0.7).lerp(new THREE.Color(0.075, 0.056, 0.045), Math.min(0.85, colours[8].g * 1.6)); // even on a white-haired head the brows keep some brown
      if (tone > 1) m.color.lerp(new THREE.Color(0.012, 0.008, 0.006), 0.8); // on deep skin they are always darker than it
      patch(m, 'townbrows', shader => { // single hairs at the edges, dense in the middle, instead of a drawn outline
        shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\n${NOISE_GLSL}`).replace('#include <map_fragment>', `#include <map_fragment>
          { vec2 at = vMapUv, w = fwidth(at) * vec2(230., 70.); float hair_ = vnoise(at * vec2(230., 70.) + 3. * vnoise(at * 14.)) * .65 + vnoise(at * vec2(410., 90.) + 7.) * .35, near_ = smoothstep(1.4, .4, max(w.x, w.y));
            diffuseColor.a = smoothstep(.16, .78, diffuseColor.a * 1.12 + (hair_ - .5) * mix(.1, 1.1, near_) * (1. - diffuseColor.a)) * .94; }`)
          .replace('#include <opaque_fragment>', '{ float bright = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b)); if (bright > .1) outgoingLight = mix(vec3(dot(outgoingLight, vec3(.33))), outgoingLight, .75) * (.1 + (bright - .1) / (1. + (bright - .1) * 5.)) / bright; } // lamplight and sun do not gild them\n#include <opaque_fragment>');
      });
    }
    else if (kind === 'skin' || kind === 'face') {
      m.envMapIntensity = 1.8;
      slack(m, 0.03);
      m.roughness = 0.46;
      m.color.setScalar(tone);
      const levels = { value: new THREE.Vector2(...['eyes', 'teeth'].map(n => { const g = byKind.get(n)?.[0]?.geometry; g?.computeBoundingBox(); return g ? (g.boundingBox.min.y + g.boundingBox.max.y) / 2 : 0; })) }; // how high the eyes and the mouth lie
      const roots = { value: colours[8] }, crown = { value: mesh.geometry.userData.crown || 1.7 };
      patch(m, `town${kind}`, shader => {
        shader.uniforms.uRoots = roots; shader.uniforms.uCrown = crown;
        shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nattribute float rooted; varying float vRooted; varying vec3 vHead;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvRooted = rooted; vHead = position;');
        shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec2 uLevels; uniform vec3 uRoots; uniform float uCrown; varying float vRooted; varying vec3 vHead;')
          .replace('#include <aomap_fragment>', '#include <aomap_fragment>\n{ float graze = 1. - max(dot(normalize(vNormal), normalize(vViewPosition)), 0.); reflectedLight.indirectSpecular *= (1. - .9 * vRooted) * mix(1., .35, smoothstep(.45, .9, graze)); reflectedLight.indirectDiffuse *= 1. - .3 * vRooted; reflectedLight.directSpecular *= 1. - .9 * vRooted; } // no sky shines on it beside and under the hair')
          .replace('#include <opaque_fragment>', `{ // fair skin keeps its colour in full sun
              float bright = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b));
              if (bright > .3) outgoingLight *= (.3 + (bright - .3) / (1. + (bright - .3) * 2.6 * (1. - uDusk))) / bright; }
            #include <opaque_fragment>`);
        trueColour(shader, 0.45, '1.03, 1., .95', '2.');
        shader.uniforms.uLevels = levels;
        // Blood under the skin: cheeks, the tip of the nose and the ears are warmer; brow and nose shine a little, lips more. Where sunlight ends on a cheek it goes out in red.
        shader.fragmentShader = shader.fragmentShader.replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
            ${kind === 'face' ? `{ float x = abs(vHead.x), span = uLevels.x - uLevels.y, d = (uLevels.x - vHead.y) / span; /* 0 at the eyes, 1 at the mouth */ vec2 at_ = vec2(x, vHead.y - uLevels.y); vec3 plain = texture2D(map, vMapUv, 5.5).rgb;
              float cheek = exp(-dot(at_ - vec2(.041, span * .5), at_ - vec2(.041, span * .5)) / .0005), tip = exp(-dot(at_ - vec2(0., span * .44), at_ - vec2(0., span * .44)) / .00016), ear = smoothstep(.066, .074, x) * smoothstep(-.4, -.1, d) * smoothstep(1.2, .9, d), fair = smoothstep(.05, .4, dot(plain, vec3(.33)));
              diffuseColor.rgb *= mix(vec3(1.), mix(vec3(1.12, .93, .9), vec3(1.07, .83, .8), fair), clamp(cheek * .8 + tip * .7 + ear * .7, 0., 1.) * (1. - vRooted));
              float lip = smoothstep(.03, .1, (sampledDiffuseColor.r - sampledDiffuseColor.g) / max(sampledDiffuseColor.r, .01) - (plain.r - plain.g) / max(plain.r, .01)) * smoothstep(.031, .024, x) * smoothstep(.72, .84, d) * smoothstep(1.3, 1.18, d);
              float oil = exp(-x * x / .0009) * smoothstep(.75, .5, d) + .5 * cheek;
              roughnessFactor = mix(roughnessFactor + .07 - .13 * min(oil, 1.), .3, lip * .8); diffuseColor.rgb *= mix(vec3(1.), mix(vec3(.86, .7, .72), vec3(.98, .74, .72), fair), lip); }` : ''}`)
          .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
            #if NUM_DIR_LIGHTS > 0
            reflectedLight.directDiffuse *= mix(mix(vec3(1.3, .86, .74), vec3(1.05, .97, .94), uDusk), vec3(1.), smoothstep(0., .42, dot(normal, directionalLights[0].direction)));
            #endif
            reflectedLight.indirectDiffuse *= 1. - .26 * smoothstep(.0, -.75, dot(normalize(vNormal), normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz))); // under chin and nose it is darker`);
        // Deep skin keeps its warmth and shape in the shade of the trees.
        shader.fragmentShader = shader.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n{ float deep = 1. - smoothstep(.02, .3, dot(diffuseColor.rgb, vec3(.33))); diffuseColor.rgb = mix(diffuseColor.rgb, pow(diffuseColor.rgb, vec3(.8, .8, .8)), deep); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(.4, .45, .15))) * vec3(1.12, .96, .84), deep * (.12 + .26 * uDusk)); }');
        shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>', `
            float rim = pow(1. - max(dot(normalize(vNormal), normalize(vViewPosition)), 0.), 2.);
            totalEmissiveRadiance += diffuseColor.rgb * (vec3(.1, .072, .056) + vec3(.26, .14, .09) * rim);
            if (uDusk > 0.) { // in the evening a little lantern light from beside whoever is looking, so that a face keeps its shape
              vec3 eye = normalize(vViewPosition), up = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz), key = normalize(eye + up * .45 + vec3(-.55, 0., 0.));
              float shine = max(dot(normalize(normal), key) * .85 + .15, 0.), lum = dot(diffuseColor.rgb, vec3(.33));
              totalEmissiveRadiance += diffuseColor.rgb * vec3(1., .77, .58) * shine * uDusk * mix(.62, .22, smoothstep(.04, .34, lum)) * smoothstep(16., 5., length(vViewPosition));
            }`);
        shader.fragmentShader = shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
            if (vRooted > .01) { // fine hairs come out of the skin before the locks begin, each of its own length
              vec2 on = vec2(vHead.x, vHead.y - uCrown + .115); float turn_ = atan(on.x, on.y); turn_ += (vnoise(vec2(turn_ * 14., vRooted * 2.5)) - .5) * .07;
              float wide_ = fwidth(turn_) * 230., thin_ = mix(smoothstep(.42, .68, vnoise(vec2(turn_ * 230., 7.))), .42, smoothstep(.35, 1.1, wide_)), long_ = .12 + .62 * vnoise(vec2(turn_ * 150., 31.)), grown_ = smoothstep(long_, long_ + .3, vRooted);
              diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * .07 + uRoots * mix(.62, .26, smoothstep(.15, .5, uRoots.g)), max(smoothstep(.5, .95, vRooted) * .86, grown_ * thin_ * .9) * (1. - .45 * smoothstep(.05, .45, uRoots.g))); }`);
        // Pores and fine lines, seen only from close by; they also break up the shine.
        shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\n${NOISE_GLSL}
            float pore(vec2 p){ return vnoise(p) * .6 + vnoise(p * 2.3 + 7.) * .4; }`)
          .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
            { vec2 at = vMapUv * ${kind === 'face' ? '720.' : '2100.'}, du = dFdx(at), dv = dFdy(at); float fine = max(length(du), length(dv)), seen_ = smoothstep(1.2, .3, fine), det = du.x * dv.y - du.y * dv.x;
              vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition);
              ${kind === 'face' ? `float lined = smoothstep(5., 1.6, fine);
              if (lined > 0. && abs(det) > 1e-9) { // the lines and folds in the picture of the face are felt as well as seen
                float e = max(1.1, fine) / 896., lod = log2(max(fine * 1.24, 1.)); vec3 grey = vec3(.4, .5, .1); float own = dot(textureLod(map, vMapUv, lod).rgb, grey), up_ = dot(textureLod(map, vMapUv + vec2(e, 0.), lod).rgb, grey), on_ = dot(textureLod(map, vMapUv + vec2(0., e), lod).rgb, grey);
                vec3 T = normalize((dx * dv.y - dy * du.y) / det), B = normalize((dy * du.x - dx * dv.x) / det); vec2 tilt = clamp(vec2(own - up_, own - on_) / max(own, .03) * 1.1, -.35, .35);
                normal = normalize(normal + (T * tilt.x + B * tilt.y) * lined * (1. - vRooted) * smoothstep(.1, .45, dot(normal, normalize(vViewPosition)))); }` : ''}
              if (seen_ > 0. && abs(det) > 1e-9) { float e = .35, h = pore(at), hx = pore(at + vec2(e, 0.)), hy = pore(at + vec2(0., e)); vec3 T = normalize((dx * dv.y - dy * du.y) / det), B = normalize((dy * du.x - dx * dv.x) / det);
                normal = normalize(normal + (T * (h - hx) + B * (h - hy)) * .42 * seen_ * smoothstep(.12, .5, dot(normal, normalize(vViewPosition)))); } }`);
        shader.fragmentShader = 'uniform float uDusk;\n' + shader.fragmentShader;
      });
    }
    if (kind === 'eyes') { // never lost in the shade of the brow
      m.envMapIntensity = 0.7;
      Object.assign(m, { emissive: new THREE.Color(1, 0.95, 0.9), emissiveMap: m.map, emissiveIntensity: 0.05 });
      patch(m, 'towneyes', shader => {
        // Brown eyes keep their colour, and each has a small bright window in it.
        shader.fragmentShader = shader.fragmentShader
          .replace('#include <map_fragment>', '#include <map_fragment>\nfloat iris = max(1. - smoothstep(.16, .34, dot(diffuseColor.rgb, vec3(.33))), smoothstep(.45, .7, 1. - diffuseColor.b / max(diffuseColor.r, .004))); float red = smoothstep(.25, .8, (diffuseColor.r - diffuseColor.g) / max(diffuseColor.r, .004)); vec3 brown = mix(diffuseColor.rgb * mix(vec3(1.), vec3(.15, .115, .13), smoothstep(.02, .12, diffuseColor.g)), pow(vec3(diffuseColor.r), vec3(.95)) * vec3(.56, .27, .125), red); diffuseColor.rgb = mix(diffuseColor.rgb * vec3(.74, .71, .685), brown * 1.12, iris);\n{ float lid = dot(normalize(vNormal), normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz)); diffuseColor.rgb *= 1. - .5 * smoothstep(.1, .46, lid) - .2 * smoothstep(-.2, -.5, lid); }')
          .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
            vec3 toEye = normalize(vViewPosition), back = reflect(-toEye, normalize(vNormal));
            totalEmissiveRadiance += diffuseColor.rgb * iris * .24 + vec3(1., .95, .88) * smoothstep(.98, .992, dot(back, normalize(vec3(-.26, .3, .9)))) * .75;`);
      });
      byHour(k => { m.emissiveIntensity = 0.05 + 0.1 * k; });
      mesh.receiveShadow = false;
    }
    if (/^(teeth|tongue|mouth)$/.test(kind)) insideMouth(mesh);
    if (kind === 'teeth') { m.envMapIntensity = 0.25; m.roughness = 0.8; m.color.multiply(new THREE.Color(0.78, 0.69, 0.6)); m.emissive.set(0xffe6d0); m.emissiveMap = m.map; byHour(k => { m.emissiveIntensity = 0.1 + 0.16 * k; }); } // in the shade of the lips, not bright with sky
    if (kind === 'lashes' || kind === 'brows') { m.depthWrite = false; mesh.receiveShadow = false; }
  }
}

// How each of them walks: how wide the steps are, and how much the hips and arms move.
const MANNER = { maren: { width: 0.7, hips: 0.9 }, osk: { width: 0.95, hips: 0.55 }, ilva: { width: 0.6 }, dorrin: { width: 1, hips: 0.6, arms: 0.85 }, sefa: { width: 0.7, hips: 0.95 }, teo: { width: 0.9, hips: 0.6, arms: 0.9 } };

const SCARVES = [[0.1, 0.22, 0.27], [0.34, 0.12, 0.2], [0.13, 0.2, 0.13], [0.42, 0.36, 0.42]], DOWN = { value: -9 };
let scarves = 0, caps = 0;
// The cloth of a cap, and the thread it is sewn with.
const CAPS = [[[0.62, 0.59, 0.53], [0.32, 0.2, 0.08]], [[0.1, 0.15, 0.13], [0.5, 0.42, 0.26]], [[0.5, 0.52, 0.52], [0.07, 0.17, 0.26]], [[0.2, 0.075, 0.05], [0.58, 0.45, 0.26]]];

/** Nobody is there at first; `join` brings in everyone who shares a body, once that has been fetched. */
export function addPeople(scene, tex, quality) {
  const people = [], v = new THREE.Vector3(), still = new THREE.Vector3();
  const all = [...cast().slice(0, quality.people), ...deepFolk.slice(0, quality.deep), ...motherFolk.slice(0, quality.town < 1 ? 2 : 4), ...readers(), ...patioFolk().slice(0, quality.town < 1 ? 2 : 5), ...isleFolk].map((who, i) => ({ ...who, i }));
  const join = async (name, body, prepare) => {
   const come = [];
   const here = all.filter(who => who.body === name), models = here.map(() => SkeletonUtils.clone(body.scene)); // all copied before any is dressed
   here.forEach((who, k) => {
    const model = models[k], i = who.i;
    if (who.does === 'read') { const belt = []; model.traverse(o => { if (/^(belt|buckle)/.test(o.name)) belt.push(o); }); belt.forEach(o => o.removeFromParent()); } // whoever kneels wears the robe loose
    const height = { maren: 1.58, osk: 1.76, ilva: 1.81, dorrin: 1.69, sefa: 1.6, teo: 1.86 }[who.body];
    const puppet = createHeroine({ scene: model }, { dress: (root, sway, stride) => outfit(root, CLOTHES[who.look || who.body], TONE[who.body], tex, { ...CUT[who.body], scarf: who.cover === 'scarf', socks: who.does === 'read' }, sway, stride), style: { ...MANNER[who.body], step: who.path ? 0.76 : 1 }, seed: i * 7.3 + 2 });
    if (who.cover === 'scarf') { const hue = SCARVES[scarves++ % SCARVES.length]; scarf(model, hue, hue.map(q => q * 0.6), DOWN, { across: 72, each: 5, ease: 0.013 }); }
    else if (who.cover) cap(model, CAPS[caps++ % CAPS.length]);
    const p = { ...who, puppet, height, i, at: new THREE.Vector3(who.x, who.y, who.z), v: new THREE.Vector3(), yaw: who.yaw || 0, home: who.yaw || 0, r: 0.3,
      line: 0, near: false, hello: 0, talk: 0, beat: i, leg: 1, step: 1, wait: 1 + i, speed: 0, act: { L: [0, 0, 0, 0], R: [0, 0, 0, 0], sit: 0, bow: 0 }, owed: 0, look: [0, 0, 0, 0], words: 0 };
    if (p.path) { p.at.set(p.path[0].x, 0, p.path[0].z); p.at.y = deckAt(p.at.x, p.at.z, 43); /* a main deck, not a floor above */ p.yaw = facing(p.path[0], p.path[1]); }
    come.push(p);
   });
   for (const p of come) await prepare(p.puppet.group);
   for (const p of come) { p.puppet.group.position.copy(p.at); p.puppet.group.userData.stay = true; scene.add(p.puppet.group); people.push(p); }
   people.sort((a, b) => a.i - b.i);
  };

  /** Lips that follow the words for as long as the line takes to say, a smile for company, brows that join in. */
  function express(p, dt, talking, attentive) {
    p.words = talking ? Math.max(0, p.words - dt) : 0;
    const t = time.value + p.i * 3.7, reads = p.does === 'read' && !talking, says = p.words > 0 || reads, pause = smooth(-0.75, -0.45, Math.sin(t * 1.9) + 0.25 * Math.sin(t * 5.3));
    const beat = says ? pause * Math.max(0, Math.sin(t * 15 + 2 * Math.sin(t * 3.1))) * (0.65 + 0.35 * Math.sin(t * 2.3)) : 0;
    if (p.does === 'sing') { const v = voiceAt(time.value); for (const [n, w] of [[0, v * (0.34 + 0.12 * Math.sin(t * 2.1))], [1, 0.3], [2, v * 0.3 * Math.max(0, Math.sin(t * 1.7))], [3, 0.25 + 0.3 * v]]) p.look[n] += (w - p.look[n]) * (1 - Math.exp(-14 * dt)); return; }
    const want = [beat * (reads ? 0.14 : 0.32), attentive ? (says ? 0.12 : 0.4) : 0.08, says ? pause * 0.45 * Math.max(0, Math.sin(t * 6.1 + 1)) : 0,
      says ? 0.5 * smooth(0.2, 1, Math.sin(t * 1.3) * Math.sin(t * 0.7 + 1)) : attentive ? 0.18 : 0];
    for (let n = 0; n < 4; n++) p.look[n] += (want[n] - p.look[n]) * (1 - Math.exp(-(n === 0 || n === 2 ? 26 : 4) * dt));
  }

  function pose(p, dt, talking, gap) {
    const t = time.value + p.i * 5.1, rest = REST[p.does] || REST.stand, k = 1 - Math.exp(-5 * dt), a = p.act;
    a.sit = rest.sit || 0;
    a.floor = rest.floor;
    a.bow += ((talking && (!rest.sit || rest.floor) ? 0 : (rest.bow || 0) + (rest.floor ? 2.5 * Math.sin(t * 1.1) : 0)) - a.bow) * k;
    for (const side of 'LR') {
      let want = rest[side] || p.does === 'stand' && STANCE[(p.i * 7 + 1) % 4][side] || [0, 0, 0, 0];
      if (p.does === 'stand' && want[3]) want = [want[0] + Math.sin(t * 0.41), want[1], want[2] + 2 * Math.sin(t * 0.33), 1];
      if (p.does === 'tend' && !talking) { // hands among the leaves
        const s = side === 'L' ? 0 : 2.1;
        want = [54 + Math.sin(t * 1.3 + s) * 10, 9 + Math.sin(t * 0.9 + s) * 5, 32 + Math.sin(t * 1.7 + s) * 14, 1];
      } else if (p.does === 'sing') { // the hands go where the tune goes
        const v = voiceAt(time.value), s = side === 'L' ? 0 : 1.7, w = 0.5 + 0.5 * Math.sin(t * 0.55 + s), high = 0.5 + 0.5 * Math.sin(t * 0.31 + s * 2);
        want = [30 + 34 * w * v + 12 * high, 14 + 26 * w * (0.4 + 0.6 * v), 62 - 22 * w * v, 1];
      } else if (p.does === 'drums') { // low skin on one, high skin on three
        const b = beatAt(time.value), hit = (side === 'R' ? [0, 4, 5, 8] : [2, 6, 10]).reduce((m, h) => Math.max(m, Math.exp(-((b - h) ** 2) * 9)), 0);
        want = [50 - hit * 17, side === 'L' ? 8 : 12, 74 - hit * 30, 1];
      } else if (p.does === 'harp') { const s = side === 'L' ? 0 : 2; want = [want[0] + 8 * Math.sin(t * 1.7 + s) + 3 * Math.sin(t * 10.8 + s), want[1], want[2] + 6 * Math.sin(t * 1.3 + s * 2), 1]; }
      else if (p.does === 'lute') { const b = beatAt(time.value); want = side === 'R' ? [want[0], want[1], want[2] + 7 * Math.sin(b * Math.PI), 1] : [want[0] + 3 * Math.sin(t * 0.8), want[1] + 4 * Math.sin(t * 0.57), want[2], 1]; }
      else if (p.does === 'watch' && Math.sin(t * 0.13 + p.i) > 0.55) { const b = beatAt(time.value), clap = Math.max(0, Math.cos((b - 2) * Math.PI / 2)) ** 3; want = [46, side === 'L' ? -6 - 9 * clap + 8 : -6 - 9 * clap + 8, 78, 1]; } // now and then, along with the drums
      else if (p.does === 'serve') want = [want[0] + Math.sin(t * 0.5) * 3, want[1], want[2], 1]; // hands on the counter
      if (talking && p.does !== 'walk') { // hands that help the words along
        const beat = smooth(-0.3, 0.8, Math.sin(t * (side === 'L' ? 1.9 : 2.5) + (side === 'L' ? 0 : 1.4))) * p.talk;
        const near = smooth(1.35, 0.7, gap); // to someone right before them they speak with their hands close to their own chest
        want = [mix(want[0], mix(26, -4, near), beat), mix(want[1], mix(16, 7, near), beat), mix(want[2], mix(74, 98, near) + Math.sin(t * 4) * mix(7, 4, near), beat), Math.max(want[3], beat)];
      }
      if (p.hello > 0 && side === 'R') want = [78, 30, 82 + Math.sin(t * 9) * 13, 1];
      for (let n = 0; n < 4; n++) {
        if (n < 3 && a[side][3] < 0.02) a[side][n] = want[n]; // a hanging arm starts from where it is
        a[side][n] += (want[n] - a[side][n]) * k;
      }
    }
  }

  function stroll(p, dt, player, gap) {
    const goal = p.path[p.leg], dx = goal.x - p.at.x, dz = goal.z - p.at.z, d = Math.hypot(dx, dz);
    const ahead = gap < 2.3 && (player.x - p.at.x) * Math.sin(p.yaw) + (player.z - p.at.z) * Math.cos(p.yaw) > -0.5;
    p.wait -= dt;
    let want = p.wait > 0 || ahead ? 0 : p.height * 0.62; // short steps, in a long skirt
    if (ahead) p.wait = Math.max(p.wait, 0.7);
    if (d < 0.35) {
      p.leg += p.step;
      if (p.leg < 0 || p.leg >= p.path.length) { p.step *= -1; p.leg += p.step * 2; p.wait = 5 + (p.i * 37 + time.value) % 6; }
    }
    p.speed += (want - p.speed) * (1 - Math.exp(-4 * dt));
    const aim = ahead ? facing(p.at, player) : Math.atan2(dx, dz), off = Math.atan2(Math.sin(aim - p.yaw), Math.cos(aim - p.yaw));
    const turn = off * (1 - Math.exp(-(want || ahead ? 4.5 : 0) * dt));
    p.yaw += turn;
    if (Math.abs(off) > 1.2) p.speed *= 0.9; // turn first, then go
    p.at.x += Math.sin(p.yaw) * p.speed * dt;
    p.at.z += Math.cos(p.yaw) * p.speed * dt;
    const floor = deckAt(p.at.x, p.at.z, p.at.y + STEP);
    if (floor > -100) p.at.y += (floor - p.at.y) * (1 - Math.exp(-18 * dt));
    p.v.set(Math.sin(p.yaw) * p.speed, 0, Math.cos(p.yaw) * p.speed);
    return turn / Math.max(dt, 1e-3);
  }

  const floorAt = p => p.floor ||= (x, z) => { const y = deckAt(x, z, p.at.y + STEP); return y > -100 ? y : p.at.y; };

  let speaking = null;
  /** Moves everyone near enough to be seen. `head` is where to look for Tamsin's eyes; `say(name, line)` shows words, or clears them. */
  function update(dt, player, head, camera, say) {
    let closest = null, best = 2.7;
    for (const p of people) {
      const gap = Math.hypot(player.x - p.at.x, player.z - p.at.z, (player.y - p.at.y) * 2), seen = camera.position.distanceTo(p.at) < quality.crowd;
      const eye = camera.position; // whoever stands right before the camera would fill the whole picture
      p.close = Math.hypot(eye.x - p.at.x, eye.z - p.at.z) < (p.close ? 0.95 : 0.75) && eye.y > p.at.y - 0.3 && eye.y < p.at.y + 2.2;
      p.puppet.group.visible = seen && !p.close;
      if (gap < best && p.lines.length) { best = gap; closest = p; }
      p.owed += dt;
      // People far away move in coarser steps, which nobody can see.
      const every = gap > 40 ? 3 : gap > 22 ? 2 : 1;
      if (++p.beat % every || (!seen && !p.path)) { if (p.owed > 0.2) p.owed = 0.2; continue; }
      const step = Math.min(p.owed, 0.1), talking = p === speaking;
      p.owed = 0;
      p.talk += ((talking ? 1 : 0) - p.talk) * (1 - Math.exp(-4 * step));
      p.hello = Math.max(0, p.hello - step);
      let turn = 0;
      if (p.path) turn = stroll(p, step, player, gap);
      else if (!REST[p.does].sit) {
        const aim = talking ? facing(p.at, player) : p.home, off = Math.atan2(Math.sin(aim - p.yaw), Math.cos(aim - p.yaw));
        p.yaw += off * (1 - Math.exp(-2.6 * step));
      }
      if (!seen) continue;
      pose(p, step, talking, gap);
      p.puppet.group.position.copy(p.at);
      const attentive = gap < 6 && (p.waves || gap < 4.2 || talking) && (p.does !== 'read' || talking), page = p.does === 'read' && !talking;
      express(p, step, talking, attentive);
      p.puppet.update(step, { look: p.look, speed: p.speed, velocity: p.path ? p.v : still, yaw: p.yaw, turn, grounded: true, rise: 0, ground: p.path ? floorAt(p) : null, act: p.act,
        gaze: page ? v.set(p.at.x + Math.sin(p.yaw) * 0.8, p.at.y + 1.05, p.at.z + Math.cos(p.yaw) * 0.8) : attentive ? v.copy(head).setY(head.y + 1.5 - p.height * (REST[p.does]?.floor ? 0.5 : REST[p.does]?.sit ? 0.7 : 0.93)) : null });
      if (p.waves && gap < 7 && !p.waved) { p.waved = true; p.hello = 2.4; }
    }
    if (closest !== speaking) {
      speaking = closest;
      if (closest) {
        const line = closest.lines[closest.line % closest.lines.length];
        closest.words = 0.6 + line.length / 15;
        say(closest.name, line);
        closest.line++;
      } else say(null);
    }
  }
  /** Whoever is talking to her says this now. */
  function tell(line, say) { if (!speaking) return; speaking.words = 0.6 + line.length / 15; say(speaking.name, line); }
  return { update, join, people, tell, speaking: () => speaking };
}
