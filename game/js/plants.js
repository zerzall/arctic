// Everything knee-high: grass that follows the player, ferns, rocks and glowcaps.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { HALF, PLACES, SIZE, addSolid, fbm, heightAt, noise, pathAt, random, riverAt, slopeAt, solidsNear } from './world.js';
import { SUN, SWAY_GLSL, patch } from './shading.js';
import { HEIGHT_GLSL, ground } from './terrain.js';
import { scatter } from './scatter.js';

const TAU = Math.PI * 2;
export const eye = { value: new THREE.Vector2() };
export const feet = { value: new THREE.Vector3() };

/** A patch of grass that wraps around the camera, planted entirely on the GPU. */
export function addGrass(scene, quality) {
  const rnd = random(8), position = [], normal = [], tip = [], index = [];
  for (let b = 0; b < 7; b++) {
    const a = b / 7 * TAU + rnd() * 0.6, d = 0.04 + rnd() * 0.22, x = Math.cos(a) * d, z = Math.sin(a) * d;
    const face = rnd() * TAU, wide = 0.011 + rnd() * 0.008, tall = 0.26 + rnd() * 0.32, lean = 0.1 + rnd() * 0.2;
    const sx = Math.cos(face) * wide, sz = Math.sin(face) * wide, lx = Math.cos(a) * lean, lz = Math.sin(a) * lean;
    const base = position.length / 3;
    for (const [s, w] of [[0, 1], [0.5, 0.8], [1, 0]]) {
      const ox = x + lx * s * s, oz = z + lz * s * s, y = tall * s * (1 - 0.12 * s);
      for (const side of w ? [-1, 1] : [0]) {
        position.push(ox + sx * w * side, y, oz + sz * w * side);
        normal.push(lx * 0.8, 1, lz * 0.8);
        tip.push(s);
      }
    }
    index.push(base, base + 1, base + 3, base, base + 3, base + 2, base + 2, base + 3, base + 4);
  }
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
  g.setAttribute('tip', new THREE.Float32BufferAttribute(tip, 1));
  g.setIndex(index);
  const spot = new Float32Array(quality.grass * 4);
  for (let i = 0; i < quality.grass; i++) spot.set([rnd(), rnd(), rnd(), rnd()], i * 4);
  g.setAttribute('spot', new THREE.InstancedBufferAttribute(spot, 4));
  g.instanceCount = quality.grass;

  const width = quality.grassReach * 2;
  const material = patch(new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.9, envMapIntensity: 0.75 }), 'grass', shader => {
    Object.assign(shader.uniforms, { uHeights: ground.heights, uGround: ground.map, uEye: eye, uFeet: feet });
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        attribute float tip; attribute vec4 spot; uniform vec2 uEye; uniform vec3 uFeet; uniform sampler2D uGround;
        varying float vTip; varying vec3 vTone;
        ${HEIGHT_GLSL} ${SWAY_GLSL}`)
      .replace('#include <begin_vertex>', `
        const float W = ${width.toFixed(1)};
        vec2 at = mod(spot.xy * W - uEye, W) - W * .5 + uEye;
        vec4 g = texture2D(uGround, (at + ${HALF.toFixed(1)}) / ${SIZE.toFixed(1)});
        float far = smoothstep(W * .5, W * .3, length(at - uEye));
        float grow = smoothstep(spot.z * .8, spot.z * .8 + .25, g.a) * far * (.55 + spot.w * .75) * step(max(abs(at.x), abs(at.y)), 198.) * smoothstep(9., 4., uFeet.y - landHeight(uEye)); // not from up in the trees
        float turn = spot.z * 6.283; mat2 r = mat2(cos(turn), sin(turn), -sin(turn), cos(turn));
        vec3 transformed = position * vec3(1. + (1. - far) * 1.5, 1., 1. + (1. - far) * 1.5);
        transformed.xz = r * transformed.xz; transformed *= grow;
        transformed.xz += sway(at, tip * tip * .22 * grow);
        vec2 away = at + transformed.xz - uFeet.xz; float close = smoothstep(.75, .1, length(away)) * tip;
        transformed.xz += normalize(away + 1e-4) * close * .28; transformed.y *= 1. - close * .55;
        transformed += vec3(at.x, landHeight(at) - .02, at.y);
        if (grow < .03) transformed = vec3(0., -1e4, 0.);
        transformed.y -= 2. * smoothstep(1.25, .5, distance(cameraPosition, transformed)); // never across the lens
        vTip = tip;
        vTone = mix(vec3(.105,.18,.04), vec3(.10,.19,.09), spot.w) * (.6 + .4 * g.b);`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vTip; varying vec3 vTone;')
      .replace('#include <map_fragment>', 'diffuseColor.rgb = vTone * mix(.35, 1.45, vTip) + vec3(.05,.045,.0) * vTip * vTip;')
      .replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;')
      .replace('#include <emissivemap_fragment>', `
        vec3 sunDir = normalize((viewMatrix * vec4(${SUN.toArray().map(v => v.toFixed(4)).join(',')}, 0.)).xyz);
        totalEmissiveRadiance += diffuseColor.rgb * vec3(1.2,1.1,.5) * pow(max(dot(-normalize(vViewPosition), sunDir), 0.), 4.) * vTip * .55;`);
  });
  const mesh = new THREE.Mesh(g, material);
  mesh.frustumCulled = false;
  mesh.receiveShadow = true;
  scene.add(mesh);
  return mesh;
}

/** Split a model file into its separate pieces, each centred on its own foot. */
function pieces(gltf) {
  const out = [];
  gltf.scene.updateMatrixWorld(true);
  gltf.scene.traverse(node => {
    if (!node.isMesh) return;
    const g = node.geometry.clone().applyMatrix4(node.matrixWorld);
    for (const name of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(name)) g.deleteAttribute(name);
    g.computeBoundingBox();
    const b = g.boundingBox;
    g.translate(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2);
    const size = new THREE.Vector3().subVectors(b.max, b.min);
    out.push({ geometry: g, material: node.material, height: size.y, width: Math.max(size.x, size.z) });
  });
  return out;
}

function leafy(material, key, stiffness) {
  const m = new THREE.MeshStandardMaterial({ map: material.map, normalMap: material.normalMap, roughness: 0.62, side: THREE.DoubleSide });
  return patch(m, key, shader => {
    shader.uniforms.uFeet = feet;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\nuniform vec3 uFeet;\n${SWAY_GLSL}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        #ifdef USE_INSTANCING
          float size = length(instanceMatrix[0].xyz), lift = position.y * size;
          vec2 at = instanceMatrix[3].xz, away = at - uFeet.xz;
          vec2 push = sway(at + position.xz, .1 * lift * ${stiffness.toFixed(2)}) + normalize(away + 1e-4) * smoothstep(.9, .2, length(away)) * lift * .45;
          transformed.xz += (transpose(mat2(instanceMatrix[0].xz, instanceMatrix[2].xz)) * push) / (size * size);
        #endif`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>', `
        vec3 sunDir = normalize((viewMatrix * vec4(${SUN.toArray().map(v => v.toFixed(4)).join(',')}, 0.)).xyz);
        totalEmissiveRadiance += diffuseColor.rgb * vec3(1.2,1.15,.55) * (.05 + .75 * pow(max(dot(-normalize(vViewPosition), sunDir), 0.), 4.));`);
  });
}

export function addPlants(scene, models, quality) {
  const rnd = random(404);
  const hsl = (h, s, l) => new THREE.Color().setHSL(h, s, l);
  const free = (x, z, gap) => solidsNear(x, z).every(s => Math.hypot(s.x - x, s.z - z) > s.r + gap);
  const place = (count, test) => {
    const list = [];
    for (let tries = 0; tries < count * 14 && list.length < count; tries++) {
      const x = (rnd() - 0.5) * 376, z = (rnd() - 0.5) * 376;
      if (test(x, z)) list.push({ x, z });
    }
    return list;
  };
  const landing = PLACES.landing, stones = PLACES.stones;
  const kept = (x, z) => Math.hypot(x - landing.x, z - landing.z) > 9 && Math.hypot(x - stones.x, z - stones.z) > 9;
  const damp = (x, z) => riverAt(x, z).d < 16;
  const soil = (x, z, path, gap) => heightAt(x, z) > 0.32 && pathAt(x, z) > path && slopeAt(x, z) < 0.7 && kept(x, z) && free(x, z, gap);

  const grow = (file, spots, { size, far, tint, stiffness = 1, cast = false }) => {
    const kinds = pieces(models[file]), material = leafy(kinds[0].material, file, stiffness), sets = kinds.map(() => []);
    for (const s of spots) {
      const k = Math.floor(rnd() * kinds.length), scale = size[0] + rnd() * (size[1] - size[0]);
      sets[k].push({ ...s, y: heightAt(s.x, s.z) - 0.03, ry: rnd() * TAU, s: scale, tilt: (rnd() - 0.5) * 0.16, colour: tint() });
    }
    kinds.forEach((kind, i) => sets[i].length && scatter(scene, kind.geometry, material, sets[i], { far, cast }));
  };
  const q = quality.plants;
  const clump = (x, z, f, cut) => fbm(x * f + 60, z * f, 2) > cut;
  grow('fern_02', place(1500 * q, (x, z) => clump(x, z, 0.06, 0.47) && soil(x, z, 1.7, -0.2)),
    { size: [1.0, 2.3], far: 62, tint: () => hsl(0.24 + rnd() * 0.12, 0.45, 0.62 + rnd() * 0.15), cast: quality.plantShadows });
  grow('shrub_sorrel_01', place(1900 * q, (x, z) => clump(x + 90, z, 0.08, 0.45) && soil(x, z, 1.1, -0.3)),
    { size: [1.3, 2.4], far: 34, tint: () => hsl(0.3 + rnd() * 0.12, 0.4, 0.7) });
  grow('calathea_orbifolia_01', place(420 * q, (x, z) => (damp(x, z) || clump(x, z + 40, 0.05, 0.6)) && soil(x, z, 2.2, 0)),
    { size: [1.3, 2.6], far: 60, tint: () => hsl(0.42 + rnd() * 0.08, 0.35, 0.7), cast: quality.plantShadows });
  grow('anthurium_botany_01', place(380 * q, (x, z) => (damp(x, z) || clump(x - 50, z, 0.05, 0.58)) && soil(x, z, 2.2, 0)),
    { size: [1.2, 2.4], far: 60, tint: () => hsl(0.33 + rnd() * 0.1, 0.4, 0.66), cast: quality.plantShadows });
  grow('weed_plant_02', place(700 * q, (x, z) => clump(x, z - 70, 0.07, 0.5) && soil(x, z, 1.4, -0.2)),
    { size: [1.0, 2.0], far: 42, tint: () => hsl(0.22 + rnd() * 0.1, 0.45, 0.68) });
  grow('shrub_04', place(170 * q, (x, z) => soil(x, z, 3, 0.4)),
    { size: [1.1, 2.4], far: 85, tint: () => hsl(0.3 + rnd() * 0.14, 0.35, 0.62), cast: true, stiffness: 0.5 });

  // Mossy rocks: river stones, hillside boulders, and a scatter along the paths.
  const rocks = pieces(models.rock_moss_set_01), sets = rocks.map(() => []);
  const rock = (x, z, s, sink = 0.22) => {
    const k = Math.floor(rnd() * rocks.length), r = rocks[k];
    const scale = s / r.width;
    sets[k].push({ x, y: heightAt(x, z) - r.height * scale * sink, z, ry: rnd() * TAU, s: scale, tilt: (rnd() - 0.5) * 0.3, roll: (rnd() - 0.5) * 0.3 });
    if (s > 0.9) addSolid(x, z, s * 0.4, -Infinity, heightAt(x, z) + s);
  };
  place(150, (x, z) => { const d = riverAt(x, z).d; return d > 2.2 && d < 7 && z > -138 && Math.hypot(x + 8, z - 9) > 9; }).forEach(p => rock(p.x, p.z, 0.5 + rnd() ** 2 * 2.6));
  place(110, (x, z) => pathAt(x, z) > 2.6 && kept(x, z) && free(x, z, 1)).forEach(p => rock(p.x, p.z, 0.6 + rnd() ** 3 * 4.4));
  place(60, (x, z) => slopeAt(x, z) > 0.7).forEach(p => rock(p.x, p.z, 2 + rnd() * 5, 0.4));
  for (let i = 0; i < 26; i++) {
    const a = rnd() * Math.PI + Math.PI, d = 11 + rnd() * 6;
    rock(PLACES.falls.x + Math.cos(a) * d * 1.1, PLACES.falls.z + Math.sin(a) * d + 2, 1.2 + rnd() * 2.6, 0.3);
  }
  const stone = rocks[0].material;
  const rockMaterial = new THREE.MeshStandardMaterial({ map: stone.map, normalMap: stone.normalMap, roughness: 0.85, color: 0xc4d2c8 });
  rocks.forEach((r, i) => scatter(scene, r.geometry, rockMaterial, sets[i], { far: 120, cast: true }));

  const log = pieces(models.dead_tree_trunk)[0], logs = [];
  place(13, (x, z) => pathAt(x, z) > 5 && soil(x, z, 5, 2.5) && slopeAt(x, z) < 0.25).forEach(p => {
    const s = (3 + rnd() * 3.5) / log.width;
    logs.push({ ...p, y: heightAt(p.x, p.z) - log.height * s * 0.18, ry: rnd() * TAU, s });
    addSolid(p.x, p.z, 0.9);
  });
  const logStone = log.material;
  scatter(scene, log.geometry, new THREE.MeshStandardMaterial({ map: logStone.map, normalMap: logStone.normalMap, roughness: 0.95, color: 0xb9c4a6 }), logs, { far: 120, cast: true });

  addGlowcaps(scene, rnd, place, free);
}

/** Small cyan mushrooms, clustered at the feet of trees and along the banks. */
function addGlowcaps(scene, rnd, place, free) {
  const cap = new THREE.LatheGeometry([[0, 0.3], [0.07, 0.285], [0.125, 0.235], [0.14, 0.19], [0.1, 0.185], [0.02, 0.2]].map(p => new THREE.Vector2(...p)), 10);
  const stem = new THREE.CylinderGeometry(0.014, 0.024, 0.2, 6, 1, true).translate(0, 0.1, 0);
  const geometry = mergeGeometries([cap, stem]), spots = [];
  const centres = place(150, (x, z) => heightAt(x, z) > 0.3 && pathAt(x, z) > 1.2 && slopeAt(x, z) < 0.7 && !free(x, z, 1.6) && free(x, z, -0.4));
  for (const c of centres) {
    const n = 3 + Math.floor(rnd() * 7);
    for (let i = 0; i < n; i++) {
      const x = c.x + (rnd() - 0.5) * 1.3, z = c.z + (rnd() - 0.5) * 1.3;
      spots.push({ x, y: heightAt(x, z) - 0.02, z, ry: rnd() * TAU, s: 0.45 + rnd() * 1.1, tilt: (rnd() - 0.5) * 0.4 });
    }
  }
  const material = patch(new THREE.MeshStandardMaterial({ color: 0x3a6f74, emissive: 0x35d6d0, roughness: 0.4 }), 'glowcap', shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying float vH; varying float vBeat; uniform float uTime;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vH = position.y; vBeat = .65 + .35 * sin(uTime * .8 + instanceMatrix[3].x * .7);`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vH; varying float vBeat;')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance *= (smoothstep(.27, .17, vH) * .9 + .16) * vBeat;');
  });
  scatter(scene, geometry, material, spots, { far: 55, receive: false });
}

/** Drifting spores that catch the light around the player. */
export function addSpores(scene, count) {
  const g = new THREE.BufferGeometry(), p = new Float32Array(count * 3), s = new Float32Array(count), rnd = random(3);
  for (let i = 0; i < count; i++) {
    p.set([rnd(), rnd(), rnd()], i * 3);
    s[i] = rnd();
  }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  g.setAttribute('seed', new THREE.BufferAttribute(s, 1));
  const material = patch(new THREE.PointsMaterial({ size: 1, sizeAttenuation: false, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }), 'spores', shader => {
    shader.uniforms.uAt = { value: feet.value };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float seed; uniform float uTime; uniform vec3 uAt; varying float vGlow;')
      .replace('#include <begin_vertex>', `
        vec3 box = vec3(34., 9., 34.);
        vec3 drift = position * box + vec3(uTime * .28 + sin(uTime * .5 + seed * 40.) * .5, sin(uTime * .35 + seed * 90.) * .6, uTime * .16 + cos(uTime * .4 + seed * 70.) * .5);
        vec3 transformed = mod(drift - uAt, box) - box * vec3(.5, .12, .5) + uAt;
        vGlow = (.35 + .65 * sin(uTime * (.6 + seed) + seed * 30.) * .5 + .3) * smoothstep(17., 9., length(transformed.xz - uAt.xz));`)
      .replace('gl_PointSize = size;', 'gl_PointSize = min((22. + seed * 34.) / max(-mvPosition.z, .8), 16.) * step(1.2, -mvPosition.z);');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vGlow;')
      .replace('#include <map_particle_fragment>', `
        float d = length(gl_PointCoord - .5); diffuseColor.rgb = vec3(1., .82, .5); diffuseColor.a = smoothstep(.5, .1, d) * vGlow * .55;`);
  });
  const points = new THREE.Points(g, material);
  points.frustumCulled = false;
  scene.add(points);
}
