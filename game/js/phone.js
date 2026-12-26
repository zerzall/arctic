// What lets the valley fit into a phone: its browser closes a page that holds too much at once.
import * as THREE from 'three';

function drop() { this.array = null; }

/** From now on each finished shape in `root` lives on the graphics chip only: its own copy goes the moment it has been sent there. */
export function lighten(root) {
  const seen = new Set();
  root.traverse(o => {
    const g = o.geometry;
    if (!g || seen.has(g)) return;
    seen.add(g);
    const bends = o.isSkinnedMesh || Object.keys(g.morphAttributes).length; // how far a body reaches is worked out again for everyone who shares it
    const place = g.attributes.position;
    if (!place?.array && !place?.data?.array) return;
    if (!g.boundingSphere) g.computeBoundingSphere();
    for (const [name, a] of [...Object.entries(g.attributes), ['', g.index]]) {
      if (bends && /^(position|skin)/.test(name)) continue;
      const held = a?.isInterleavedBufferAttribute ? a.data : a;
      if (held && held.usage === THREE.StaticDrawUsage) held.onUpload(drop);
    }
  });
}

/** Pictures that have reached the graphics chip need not be held a second time. Only once nothing new will be made from them. */
export function letPicturesGo(renderer, scene) {
  const holders = new Map(), add = t => {
    if (!t?.isTexture || t.isRenderTargetTexture || t.isVideoTexture || t.isCubeTexture || !t.source?.data) return;
    if (!holders.has(t.source.data)) holders.set(t.source.data, new Set());
    holders.get(t.source.data).add(t);
  };
  scene.traverse(o => {
    for (const m of [o.material, o.customDepthMaterial].flat()) {
      if (!m) continue;
      for (const v of Object.values(m)) add(v);
      for (const u of Object.values(renderer.properties.get(m).uniforms || m.uniforms || {})) add(u?.value);
    }
  });
  for (const [image, textures] of holders) {
    const { width, height } = image, picture = image instanceof HTMLImageElement || image instanceof HTMLCanvasElement;
    if (!picture || !width) continue;
    if (![...textures].every(t => { const p = renderer.properties.get(t); return p.__webglTexture && p.__version === t.version; })) continue;
    for (const t of textures) t.source.data = { width, height };
    if (image instanceof HTMLCanvasElement) image.width = image.height = 0; else image.removeAttribute('src');
  }
}

/** A stand-in for a finished material, quick to make ready: its picture and colours under plain daylight. All of them share a handful of programs. */
const white = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); white.needsUpdate = true;
function plainly(m, sun, fill) {
  const plain = new THREE.MeshBasicMaterial({ color: m.color, map: m.map || white, vertexColors: m.vertexColors, side: THREE.DoubleSide, alphaTest: m.alphaTest });
  plain.onBeforeCompile = shader => {
    shader.uniforms.uSun = { value: sun.color }; shader.uniforms.uFill = { value: fill.color };
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vFace;').replace('#include <begin_vertex>', `#include <begin_vertex>
      vFace = normal;
      #ifdef USE_INSTANCING
        vFace = mat3(instanceMatrix) * vFace;
      #endif
      vFace = mat3(modelMatrix) * vFace;`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vFace; uniform vec3 uSun, uFill;')
      .replace('#include <alphatest_fragment>', '#include <alphatest_fragment>\nvec3 face_ = normalize(vFace); diffuseColor.rgb *= uFill * (.42 + .16 * face_.y) + uSun * .3 * max(dot(face_, normalize(vec3(.5, .7, .3))), 0.);');
  };
  plain.customProgramCacheKey = () => 'plainly';
  return plain;
}
const canBePlain = o => { const m = o.material; return o.isMesh && !o.isSkinnedMesh && m.isMeshStandardMaterial && !m.transparent && !o.geometry.isInstancedBufferGeometry && !!o.geometry.attributes.normal && (!m.alphaTest || !!m.map); };

/** So many programs at once would take a phone minutes. They are made a few at a time, nearest first; until its own is ready a thing is drawn plainly, or not at all. */
export function warmUp(post, scene, camera, { few = 4, first = () => false, sun, fill } = {}) {
  const jobs = new Map(), at = new THREE.Vector3(), number = new Map(), id = m => number.get(m) ?? number.set(m, number.size).get(m), stand = new Map(), simple = new Map();
  scene.updateMatrixWorld();
  scene.traverse(o => {
    if (!o.material || !(o.isMesh || o.isPoints || o.isLine || o.isSprite)) return;
    const shapes = o.isMesh ? Object.keys(o.geometry.attributes).sort().join() : '', key = `${[o.material].flat().map(id)} ${o.isInstancedMesh} ${!!o.instanceColor} ${o.isSkinnedMesh} ${o.receiveShadow} ${shapes}`;
    if (!jobs.has(key)) jobs.set(key, { list: [], first: false });
    const job = jobs.get(key), ball = o.isInstancedMesh && o.boundingSphere || o.geometry?.boundingSphere;
    job.list.push({ o, material: o.material, mask: o.layers.mask, at: ball ? ball.center.clone().applyMatrix4(o.matrixWorld) : o.getWorldPosition(new THREE.Vector3()), r: ball?.radius || 0 });
    if (first(o)) job.first = true;
  });
  const waiting = [...jobs.values()];
  for (const j of waiting) {
    // As it will be when it is ready: asked for by the finished material, whatever the thing wears meanwhile.
    j.sample = Object.create(j.list[0].o, { material: { value: j.list[0].material } });
    for (const q of j.list) {
      if (j.first || !canBePlain(q.o)) { q.o.layers.mask = 0; continue; }
      const m = q.material;
      if (!stand.has(m)) stand.set(m, plainly(m, sun, fill));
      q.o.material = stand.get(m);
      const kind = `${m.vertexColors} ${m.alphaTest > 0} ${q.o.isInstancedMesh} ${!!q.o.instanceColor}`;
      if (!simple.has(kind)) simple.set(kind, q.o);
    }
  }
  const ask = list => post.prepare({ traverse: f => list.forEach(f), traverseVisible() {} }, camera, scene);
  const make = async some => {
    await ask(some.map(j => j.sample));
    for (const j of some) for (const q of j.list) { if (q.o.layers.mask === 0) q.o.layers.mask = q.mask; if (q.o.material === stand.get(q.material)) q.o.material = q.material; }
  };
  const near = j => { if (j.first) return -1e9; let d = 1e9; for (const q of j.list) d = Math.min(d, at.copy(q.at).distanceTo(camera.position) - q.r); return d; };
  const take = (n, within) => {
    for (const j of waiting) j.d = near(j);
    waiting.sort((a, b) => a.d - b.d);
    return waiting.splice(0, Math.min(n, waiting.filter(j => j.d <= within).length));
  };
  return {
    get left() { return waiting.length; }, all: jobs.size,
    /** Herself and the sky, and the plain look of everything. */
    async begin(tell) {
      const all = waiting.filter(j => j.first).length, kinds = [...simple.values()];
      for (let done = 0, some; (some = take(few, -1e8)).length;) { await make(some); done += some.length; tell(done / all * 0.8); }
      await ask(kinds); tell(1);
    },
    /** Everything else within so many metres, while the game is already open. */
    async rest(within = Infinity) {
      for (let some; (some = take(few, within)).length;) { await make(some); await new Promise(r => setTimeout(r, 40)); }
      if (!waiting.length) { for (const m of stand.values()) m.dispose(); stand.clear(); }
    },
  };
}
