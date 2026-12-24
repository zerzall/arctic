// Instancing in map cells, so whole groups drop out when off screen or far away.
import * as THREE from 'three';

const groups = [];
const CELL = 50, STOREY = 120; // cells are this tall: what stands on the mosque's terrace is not sent along with what stands in the town below it

/**
 * Place many copies of a geometry.
 * items: { x, y, z, ry, s, sy?, tilt?, colour? }; they are seen from `past` to `far` metres away
 */
export function scatter(scene, geometry, material, items, { far = 1e9, past = -1e9, cast = false, receive = true, cell = CELL, big = false, shade } = {}) {
  const cells = new Map();
  for (const item of items) {
    const key = `${Math.floor(item.x / cell)},${Math.floor(item.z / cell)},${Math.floor((item.y + 20) / STOREY)}`;
    if (!cells.has(key)) cells.set(key, []);
    cells.get(key).push(item);
  }
  geometry.computeBoundingSphere();
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), s = new THREE.Vector3();
  const tinted = items.some(i => i.colour);
  for (const list of cells.values()) {
    const mesh = new THREE.InstancedMesh(geometry, material, list.length);
    const box = new THREE.Box3();
    list.forEach((it, i) => {
      e.set(it.tilt || 0, it.ry || 0, it.roll || 0, 'YXZ');
      m.compose(p.set(it.x, it.y, it.z), q.setFromEuler(e), s.set(it.s, it.sy || it.s, it.s));
      mesh.setMatrixAt(i, m);
      if (tinted) mesh.setColorAt(i, it.colour || white);
      box.expandByPoint(p);
    });
    mesh.computeBoundingSphere();
    mesh.castShadow = cast;
    mesh.userData.big = big; // casts its shade over the whole valley, once
    if (shade) mesh.customDepthMaterial = shade;
    mesh.receiveShadow = receive;
    mesh.matrixAutoUpdate = false;
    scene.add(mesh);
    if (far < 1e8) groups.push({ mesh, far, past, centre: box.getCenter(new THREE.Vector3()), radius: box.getSize(new THREE.Vector3()).length() / 2 });
  }
}
/** Leave a mesh out of the picture when it is further than `far` metres. */
export function watch(mesh, far) {
  mesh.geometry.computeBoundingSphere();
  const { center, radius } = mesh.geometry.boundingSphere;
  groups.push({ mesh, far, centre: center.clone(), radius });
}
const white = new THREE.Color(1, 1, 1);

/** Fields of grass, asked before each picture which of their squares to draw. */
export const fields = [];

/** Where the picture is taken from, for shapes that change with distance. */
export const from = { value: new THREE.Vector2(1e5, 1e5) };
const beds = [];
/**
 * Bushes: `fine` ones stand within `near` metres of the eye, the plain ones (placed with scatter) everywhere else; their materials
 * leave out what is on the wrong side of that line. Only the few that are close are sent to the graphics card.
 */
export function scatterNear(scene, fine, material, items, near) {
  let most = 1; // room for the thickest spot there is
  for (const a of items) { let n = 0; for (const b of items) if (Math.abs(a.x - b.x) < near + 1.6 && Math.abs(a.z - b.z) < near + 1.6 && Math.hypot(a.x - b.x, a.z - b.z) < near + 1.6) n++; most = Math.max(most, Math.ceil(n * 1.35)); }
  const mesh = new THREE.InstancedMesh(fine, material, most), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(most * 3), 3).setUsage(THREE.DynamicDrawUsage);
  mesh.frustumCulled = mesh.matrixAutoUpdate = false; mesh.receiveShadow = true; mesh.count = 0; mesh.visible = false;
  scene.add(mesh);
  beds.push({ mesh, near, most, at: new THREE.Vector2(1e6, 1e6), list: items.map(it => { m.compose(new THREE.Vector3(it.x, it.y, it.z), q.setFromEuler(e.set(it.tilt || 0, it.ry || 0, 0, 'YXZ')), new THREE.Vector3(it.s, it.sy || it.s, it.s)); return { x: it.x, y: it.y, z: it.z, matrix: m.toArray(), colour: (it.colour || white).toArray() }; }) });
}
function sortBed(b, eye) {
  if (Math.hypot(b.at.x - eye.x, b.at.y - eye.z) < 1.2) return;
  b.at.set(eye.x, eye.z);
  let n = 0;
  if (eye.y < 60) for (const t of b.list) if (n < b.most && Math.hypot(t.x - eye.x, t.z - eye.z) < b.near + 1.6 && Math.abs(t.y - eye.y) < 60) { b.mesh.instanceMatrix.array.set(t.matrix, n * 16); b.mesh.instanceColor.array.set(t.colour, n * 3); n++; }
  b.mesh.count = n; b.mesh.visible = n > 0; b.mesh.instanceMatrix.needsUpdate = b.mesh.instanceColor.needsUpdate = true;
}

const woods = [], world = new THREE.Matrix4(), seen = new THREE.Frustum();
/**
 * Trees, each looked at on its own: left out when off screen, and drawn from a simpler shape when further than `near` metres.
 * Until the first cull all of them stand there in full, for the shade that is drawn once.
 */
export function scatterTrees(scene, full, lite, material, items, { near, shade, reach = 1e9 }) {
  if (!items.length) return;
  const meshes = [full, lite].map(g => {
    const mesh = new THREE.InstancedMesh(g, material, items.length);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    if (items.some(i => i.colour)) mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(items.length * 3), 3).setUsage(THREE.DynamicDrawUsage);
    mesh.frustumCulled = mesh.matrixAutoUpdate = false;
    mesh.receiveShadow = true;
    if (shade) mesh.customDepthMaterial = shade;
    scene.add(mesh);
    return mesh;
  });
  meshes[0].userData.big = true;
  full.computeBoundingBox();
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  const wood = { meshes, near, reach, was: '', list: items.map(it => {
    m.compose(new THREE.Vector3(it.x, it.y, it.z), q.setFromEuler(e.set(it.tilt || 0, it.ry || 0, 0, 'YXZ')), new THREE.Vector3(it.s, it.sy || it.s, it.s));
    return { x: it.x, z: it.z, matrix: m.toArray(), colour: (it.colour || white).toArray(), box: full.boundingBox.clone().applyMatrix4(m) };
  }) };
  woods.push(wood);
  sortWood(wood, null, null, 1);
}
function sortWood(wood, eye, view, reach) {
  let sign = '';
  const n = [0, 0], put = [];
  wood.list.forEach((t, i) => {
    const far = eye ? Math.hypot(t.x - eye.x, t.z - eye.z) : 0;
    if (far > wood.reach * reach || (view && !view.intersectsBox(t.box))) return;
    const k = far > wood.near ? 1 : 0;
    put.push(k, i);
    sign += k + ',' + i + ';';
  });
  if (sign === wood.was) return; // nothing to send again
  wood.was = sign;
  for (let j = 0; j < put.length; j += 2) {
    const k = put[j], t = wood.list[put[j + 1]], mesh = wood.meshes[k];
    mesh.instanceMatrix.array.set(t.matrix, n[k] * 16);
    if (mesh.instanceColor) mesh.instanceColor.array.set(t.colour, n[k] * 3);
    n[k]++;
  }
  wood.meshes.forEach((mesh, k) => {
    mesh.count = n[k];
    mesh.visible = n[k] > 0;
    mesh.instanceMatrix.clearUpdateRanges(); mesh.instanceMatrix.addUpdateRange(0, n[k] * 16); mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) { mesh.instanceColor.clearUpdateRanges(); mesh.instanceColor.addUpdateRange(0, n[k] * 3); mesh.instanceColor.needsUpdate = true; }
  });
}

/** Leave out what is too far from `eye`; given the camera too, also the trees it does not see. */
export function cullScatter(eye, reach = 1, camera) {
  if (camera) { camera.updateMatrixWorld(); seen.setFromProjectionMatrix(world.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)); }
  for (const f of fields) if (camera) f.userData.cull(seen, camera);
  if (camera) { from.value.set(eye.x, eye.z); for (const b of beds) sortBed(b, eye); }
  for (const w of woods) sortWood(w, eye, camera ? seen : null, reach);
  // far below counts as far off, once it is well beyond the height of the town
  for (const g of groups) { const rise = Math.max(0, Math.abs(g.centre.y - (eye.y ?? g.centre.y)) - 60), off = Math.hypot(g.centre.x - eye.x, rise, g.centre.z - eye.z) - g.radius; g.mesh.visible = off < g.far * reach && !(off < g.past * reach); }
}
