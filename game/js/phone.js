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

/** Many of these programs at once would be too much, so they are made a few at a time, nearest first; until its own is ready a thing is not drawn. */
export function warmUp(post, scene, camera, { few = 6, first = () => false } = {}) {
  const jobs = new Map(), at = new THREE.Vector3(), number = new Map(), id = m => number.get(m) ?? number.set(m, number.size).get(m);
  scene.updateMatrixWorld();
  scene.traverse(o => {
    if (!o.material || !(o.isMesh || o.isPoints || o.isLine || o.isSprite)) return;
    const shapes = o.isMesh ? Object.keys(o.geometry.attributes).sort().join() : '', key = `${[o.material].flat().map(id)} ${o.isInstancedMesh} ${!!o.instanceColor} ${o.isSkinnedMesh} ${o.receiveShadow} ${shapes}`;
    if (!jobs.has(key)) jobs.set(key, { list: [], sample: o, first: false });
    const job = jobs.get(key), ball = o.isInstancedMesh && o.boundingSphere || o.geometry?.boundingSphere;
    job.list.push({ o, mask: o.layers.mask, at: ball ? ball.center.clone().applyMatrix4(o.matrixWorld) : o.getWorldPosition(new THREE.Vector3()), r: ball?.radius || 0 });
    if (first(o)) job.first = true;
  });
  const waiting = [...jobs.values()];
  for (const j of waiting) for (const q of j.list) q.o.layers.mask = 0;
  const make = async some => {
    const list = some.map(j => j.sample);
    await post.prepare({ traverse: f => list.forEach(f), traverseVisible() {} }, camera, scene);
    for (const j of some) for (const q of j.list) q.o.layers.mask = q.mask;
  };
  const near = j => { let d = 1e9; for (const q of j.list) d = Math.min(d, at.copy(q.at).distanceTo(camera.position) - q.r); return j.first ? -1e9 : d; };
  const take = (n, only) => {
    for (const j of waiting) j.d = near(j);
    waiting.sort((a, b) => a.d - b.d);
    return waiting.splice(0, only ? Math.min(n, waiting.filter(j => j.first).length) : n);
  };
  return {
    get left() { return waiting.length; }, all: jobs.size,
    /** What the first picture shows. */
    async begin(tell) { const all = waiting.filter(j => j.first).length; for (let done = 0, some; (some = take(few, true)).length;) { await make(some); done += some.length; tell(done / all); } },
    /** And everything else, while the game is already open. */
    async rest() { while (waiting.length) { await make(take(few)); await new Promise(r => setTimeout(r, 30)); } },
  };
}
