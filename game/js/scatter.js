// Instancing in map cells, so whole groups drop out when off screen or far away.
import * as THREE from 'three';

const groups = [];
const CELL = 50;

/**
 * Place many copies of a geometry.
 * items: { x, y, z, ry, s, sy?, tilt?, colour? }
 */
export function scatter(scene, geometry, material, items, { far = 1e9, cast = false, receive = true, cell = CELL, big = false, shade } = {}) {
  const cells = new Map();
  for (const item of items) {
    const key = `${Math.floor(item.x / cell)},${Math.floor(item.z / cell)}`;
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
    if (far < 1e8) groups.push({ mesh, far, centre: box.getCenter(new THREE.Vector3()), radius: box.getSize(new THREE.Vector3()).length() / 2 });
  }
}
const white = new THREE.Color(1, 1, 1);

export function cullScatter(eye, reach = 1) {
  for (const g of groups) g.mesh.visible = Math.hypot(g.centre.x - eye.x, g.centre.z - eye.z) - g.radius < g.far * reach;
}
