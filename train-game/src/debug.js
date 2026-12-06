// Development viewer: teleports a free camera along the line and renders the world.
import * as THREE from 'three';
import { Track, makeFrame } from './track.js';
import { TerrainField } from './terrain.js';
import { Sky } from './sky.js';
import { World } from './world.js';
import { ZONE_COUNT } from './config.js';
import { getGeo, INFO, propMaterial, propGlowMaterial, BUILD } from './props.js';

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(1);
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
document.body.style.margin = '0';
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.1, 2500);
const t0 = performance.now();
const track = new Track();
const field = new TerrainField(track);
const sky = new Sky(scene);
const quality = { viewChunks: 5, density: 1 };
const world = new World(scene, track, field, quality);
console.log('setup ms', (performance.now() - t0).toFixed(0));

const fr = makeFrame();
const w = new Float32Array(ZONE_COUNT);

let gal = null;
function gallery(names, opts = {}) {
  if (gal) { scene.remove(gal); gal.traverse((o) => { if (o.isInstancedMesh) o.dispose(); }); }
  gal = new THREE.Group();
  world.root.visible = false;
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshLambertMaterial({ color: opts.ground ?? 0x6a7c58 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  gal.add(ground);
  const sp = opts.spacing ?? 9, cols = opts.cols ?? names.length;
  const accents = opts.accents ?? [0xff7ab8, 0x5ad0ff, 0xffd23a, 0x9bff7a, 0xc08bff, 0xff8a4a];
  names.forEach((n, i) => {
    const info = INFO[n];
    const m = new THREE.InstancedMesh(getGeo(n), info.mat || (info.glow ? propGlowMaterial : propMaterial), 1);
    const o = new THREE.Object3D();
    const col = i % cols, row = Math.floor(i / cols);
    o.position.set((col - (cols - 1) / 2) * sp, 0, -row * sp);
    o.rotation.y = opts.yaw ?? 0.5;
    const sc = (opts.scales && opts.scales[n]) || opts.scale || 1;
    o.scale.setScalar(sc);
    if (opts.scales3 && opts.scales3[n]) o.scale.set(...opts.scales3[n]);
    o.updateMatrix();
    m.setMatrixAt(0, o.matrix);
    m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(new THREE.Color(accents[i % accents.length]).toArray()), 3);
    m.castShadow = info.cast; m.receiveShadow = info.receive;
    gal.add(m);
  });
  scene.add(gal);
  return names.map((n) => [n, getGeo(n).attributes.position.count / 3 | 0]);
}

window.__dbg = {
  gallery,
  galleryShot(zone = 0, camPos = [0, 6, 22], look = [0, 3, 0], fov = 50) {
    w.fill(0); w[zone] = 1;
    camera.position.set(...camPos);
    camera.lookAt(...look);
    camera.fov = fov; camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    sky.update(0.016, camera, w, 0, new THREE.Vector3(0, 0, 0), renderer);
    world.updateEnvironment(sky.time, sky.state, sky.state.sunDir);
    renderer.render(scene, camera);
    return { calls: renderer.info.render.calls, tris: renderer.info.render.triangles };
  },

  track, field, world, sky, scene, camera, renderer,
  goto(u, opts = {}) {
    const s = u * track.L;
    track.frameAt(s, fr);
    const h = opts.h ?? 3.2, side = opts.side ?? 0, back = opts.back ?? 0;
    camera.position.copy(fr.pos).addScaledVector(fr.up, h).addScaledVector(fr.right, side).addScaledVector(fr.tan, -back);
    const look = camera.position.clone().addScaledVector(fr.tan, 50).addScaledVector(fr.right, opts.lookSide ?? 0);
    look.y += opts.lookUp ?? -2;
    camera.lookAt(look);
    camera.fov = opts.fov ?? 70;
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    const t1 = performance.now();
    world.prime(camera.position, opts.radius ?? 4);
    world.update(camera.position, 50);
    const t2 = performance.now();
    track.zoneWeights(s, w);
    sky.update(0.016, camera, w, opts.enclosure ?? 0, camera.position, renderer);
    world.updateEnvironment(sky.time, sky.state, sky.state.sunDir);
    const t3 = performance.now();
    renderer.render(scene, camera);
    const t4 = performance.now();
    return { prime: +(t2 - t1).toFixed(0), sky: +(t3 - t2).toFixed(0), render: +(t4 - t3).toFixed(0), chunks: world.chunks.size, stats: world.stats, calls: renderer.info.render.calls, tris: renderer.info.render.triangles };
  },
};
