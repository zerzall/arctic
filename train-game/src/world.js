// Streams terrain chunks, props and track segments around the camera.
import * as THREE from 'three';
import { SEA_Y } from './config.js';
import { CHUNK, buildChunkGeometry, buildWaterGeometry, terrainMaterial, makeWaterMaterial } from './terrain.js';
import { buildProps, applyLOD } from './scenery.js';
import { propUniforms, coverUniforms } from './props.js';
import { buildCover, applyCoverLOD } from './cover.js';
import { buildTrackSegment, SEG } from './trackmesh.js';
import { Features } from './features.js';

export class World {
  constructor(scene, track, field, quality) {
    this.scene = scene;
    this.track = track;
    this.field = field;
    this.q = quality;
    this.root = new THREE.Group();
    this.root.name = 'world';
    scene.add(this.root);
    this.chunks = new Map();
    this.segments = new Map();
    this.waterMat = makeWaterMaterial();
    this.frame = 0;

    // segment midpoints
    this.segCount = Math.ceil(track.L / SEG);
    this.segMid = [];
    for (let i = 0; i < this.segCount; i++) {
      const k = Math.min(track.n - 1, Math.round(((i + 0.5) * SEG) / track.ds));
      this.segMid.push([track.px[k], track.pz[k]]);
    }
    this.features = new Features(this.root, track, field);
    this.stats = { chunks: 0, segments: 0, built: 0 };
  }

  setQuality(q) {
    this.q = q;
    coverUniforms.uFade.value.set(q.cover * 0.6, q.cover);
    // a lower level has less cover: drop what exists, it is rebuilt at the new density as the camera needs it
    for (const rec of this.chunks.values()) this.dropCover(rec);
  }

  dropCover(rec) {
    if (!rec.cover) return;
    rec.root.remove(rec.cover);
    for (const m of rec.cover.children) m.dispose();
    rec.cover = null;
  }

  /** Distance in the ground plane from a point to a chunk's footprint. */
  chunkDist(rec, pos) {
    const x0 = rec.cx * CHUNK, z0 = rec.cz * CHUNK;
    const dx = Math.max(x0 - pos.x, 0, pos.x - (x0 + CHUNK)), dz = Math.max(z0 - pos.z, 0, pos.z - (z0 + CHUNK));
    return Math.sqrt(dx * dx + dz * dz);
  }

  /** Build the ground cover of the nearest chunk that lacks it, if the camera can see that far. */
  buildNearCover(pos) {
    const range = this.q.cover;
    if (!range) return false;
    let best = null, bd = Infinity;
    for (const rec of this.chunks.values()) {
      if (rec.cover) continue;
      const d = this.chunkDist(rec, pos);
      if (d < range && d < bd) { bd = d; best = rec; }
    }
    if (!best) return false;
    best.cover = buildCover(best.data, this.field, this.q);
    best.root.add(best.cover);
    return true;
  }

  makeChunk(cx, cz) {
    const data = buildChunkGeometry(this.field, cx, cz);
    const root = new THREE.Group();
    root.name = `chunk ${cx},${cz}`;
    const mesh = new THREE.Mesh(data.geometry, terrainMaterial);
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    mesh.matrixAutoUpdate = false;
    root.add(mesh);

    const waters = [];
    const levels = [];
    if (data.minH < SEA_Y - 0.05) levels.push(SEA_Y);
    const cxm = data.x0 + CHUNK / 2, czm = data.z0 + CHUNK / 2;
    for (const b of this.track.bridges) {
      if (b.waterY === undefined) continue;
      const i = Math.round(b.sc / this.track.ds) % this.track.n;
      const dx = this.track.px[i] - cxm, dz = this.track.pz[i] - czm;
      if (dx * dx + dz * dz < 520 * 520 && data.minH < b.waterY - 0.05) levels.push(b.waterY);
    }
    for (const lv of levels) {
      const wg = buildWaterGeometry(data, lv);
      if (wg) {
        const wm = new THREE.Mesh(wg, this.waterMat);
        wm.matrixAutoUpdate = false;
        wm.renderOrder = 5;
        root.add(wm);
        waters.push(wm);
      }
    }

    const props = buildProps(data, this.field, this.q);
    root.add(props);
    this.root.add(root);
    const rec = {
      cx, cz, root, mesh, props, waters, data, cover: null,
      center: new THREE.Vector3(cxm, (data.minH + data.maxH) / 2, czm),
    };
    this.chunks.set(cx + ',' + cz, rec);
    this.stats.built++;
    return rec;
  }

  disposeChunk(rec) {
    this.dropCover(rec);
    this.root.remove(rec.root);
    rec.mesh.geometry.dispose();
    for (const w of rec.waters) w.geometry.dispose();
    for (const m of rec.props.children) m.dispose();
  }

  /** Synchronously create everything close to a position (used while loading). */
  prime(pos, radiusChunks = 2) {
    const ccx = Math.floor(pos.x / CHUNK), ccz = Math.floor(pos.z / CHUNK);
    for (let dz = -radiusChunks; dz <= radiusChunks; dz++) {
      for (let dx = -radiusChunks; dx <= radiusChunks; dx++) {
        if (dx * dx + dz * dz > radiusChunks * radiusChunks + 1) continue;
        const key = ccx + dx + ',' + (ccz + dz);
        if (!this.chunks.has(key)) this.makeChunk(ccx + dx, ccz + dz);
      }
    }
    this.updateSegments(pos, 99, 1e9);
    this.features.update(pos, 1e9);
    while (this.buildNearCover(pos));
  }

  updateSegments(pos, maxBuild = 1, deadline = 0) {
    const R = this.q.viewChunks * CHUNK + 120;
    const R2 = R * R;
    let built = 0;
    for (let i = 0; i < this.segCount; i++) {
      const [mx, mz] = this.segMid[i];
      const dx = mx - pos.x, dz = mz - pos.z;
      const near = dx * dx + dz * dz < R2;
      const have = this.segments.get(i);
      if (near && !have && built < maxBuild) {
        const g = buildTrackSegment(this.track, i);
        this.root.add(g);
        this.segments.set(i, g);
        built++;
      } else if (!near && have && dx * dx + dz * dz > (R + 150) * (R + 150)) {
        this.root.remove(have);
        have.traverse((o) => o.geometry && o.geometry.dispose());
        this.segments.delete(i);
      }
    }
  }

  /**
   * @param pos camera world position
   * @param budgetMs how long chunk generation may take this frame
   */
  update(pos, budgetMs = 6) {
    this.frame++;
    const R = this.q.viewChunks;
    const ccx = Math.floor(pos.x / CHUNK), ccz = Math.floor(pos.z / CHUNK);
    const t0 = performance.now();

    // find missing chunks, nearest first
    let best = null, bd = Infinity;
    const reach = Math.ceil(R);
    const missing = [];
    for (let dz = -reach; dz <= reach; dz++) {
      for (let dx = -reach; dx <= reach; dx++) {
        const d2 = dx * dx + dz * dz;
        if (d2 > R * R) continue;
        const key = ccx + dx + ',' + (ccz + dz);
        if (!this.chunks.has(key)) missing.push([d2, ccx + dx, ccz + dz]);
      }
    }
    if (missing.length) {
      missing.sort((a, b) => a[0] - b[0]);
      let created = 0;
      for (const [, cx, cz] of missing) {
        this.makeChunk(cx, cz);
        created++;
        if (created >= 2 || performance.now() - t0 > budgetMs) break;
      }
    }

    // drop far chunks
    if (this.frame % 15 === 0) {
      for (const [key, rec] of this.chunks) {
        const dx = rec.cx - ccx, dz = rec.cz - ccz;
        if (dx * dx + dz * dz > (R + 1.6) * (R + 1.6)) {
          this.disposeChunk(rec);
          this.chunks.delete(key);
        }
      }
    }

    if (performance.now() - t0 < budgetMs) this.updateSegments(pos, 1);
    if (performance.now() - t0 < budgetMs * 0.75) this.buildNearCover(pos);
    this.features.update(pos, budgetMs - (performance.now() - t0));

    // level of detail on props
    if (this.frame % 4 === 0) {
      for (const rec of this.chunks.values()) {
        const dx = rec.center.x - pos.x, dz = rec.center.z - pos.z;
        const dist = Math.sqrt(dx * dx + dz * dz);
        applyLOD(rec.props, dist, this.q);
        if (rec.cover) {
          // chunks the camera has left far behind give their cover back
          if (this.chunkDist(rec, pos) > this.q.cover + 50) this.dropCover(rec);
          else applyCoverLOD(rec.cover, pos.x, pos.z, this.q.cover);
        }
        rec.root.visible = dist < (R + 0.8) * CHUNK;
      }
    }
    this.stats.chunks = this.chunks.size;
    this.stats.segments = this.segments.size;
  }

  updateEnvironment(time, atmo, sunDir) {
    propUniforms.uTime.value = time;
    propUniforms.uLamp.value = atmo.lamp;
    const u = this.waterMat.uniforms;
    u.uTime.value = time;
    u.uHorizon.value.copy(atmo.horizon);
    u.uZenith.value.copy(atmo.skyTop);
    u.uSunDir.value.copy(sunDir);
    u.uSunColor.value.copy(atmo.sunColor);
    const lum = Math.min(1, atmo.hemi * 0.55 + atmo.sun * 0.12);
    u.uShallow.value.setRGB(0.05 * lum + 0.01, 0.44 * lum + 0.02, 0.47 * lum + 0.035);
    u.uDeep.value.setRGB(0.006 * lum + 0.004, 0.1 * lum + 0.01, 0.24 * lum + 0.025);
  }
}
