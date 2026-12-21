// Lanternwoods: colossal pale trees with buttress roots and glowing seed pods.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { HALF, PLACES, addSolid, heightAt, noise, pathAt, random, riverAt, slopeAt, smooth } from './world.js';
import { NOISE_GLSL, SUN, SWAY_GLSL, patch, time } from './shading.js';
import { scatter } from './scatter.js';

const TAU = Math.PI * 2;

/** A tube with bark coordinates measured in metres. */
function limb(points, radii, sides) {
  const position = [], uv = [], index = [], n = points.length;
  const axis = new THREE.Vector3(), u = new THREE.Vector3(), w = new THREE.Vector3(), p = new THREE.Vector3();
  const helper = new THREE.Vector3(0.13, 0.2, 0.97).normalize();
  const around = Math.max(1, Math.round(radii[0] * TAU / 3));
  let along = 0;
  for (let i = 0; i < n; i++) {
    axis.subVectors(points[Math.min(n - 1, i + 1)], points[Math.max(0, i - 1)]).normalize();
    u.crossVectors(axis, helper).normalize();
    w.crossVectors(axis, u);
    if (i) along += points[i].distanceTo(points[i - 1]);
    for (let k = 0; k <= sides; k++) {
      const a = k / sides * TAU;
      p.copy(points[i]).addScaledVector(u, Math.cos(a) * radii[i]).addScaledVector(w, Math.sin(a) * radii[i]);
      position.push(p.x, p.y, p.z);
      uv.push(k / sides * around, along / 3);
    }
  }
  for (let i = 0; i < n - 1; i++) {
    for (let k = 0; k < sides; k++) {
      const a = i * (sides + 1) + k, b = a + sides + 1;
      index.push(a, a + 1, b, a + 1, b + 1, b);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

/** One tree: trunk of base radius r with flared roots, boughs, and where its foliage sits. */
function growTree(seed, { r, height, sides, rings, boughs, crown, flare }) {
  const rnd = random(seed), parts = [], clumps = [], pods = [];
  const lobes = 5 + Math.floor(rnd() * 3), turn = rnd() * TAU, lean = (rnd() - 0.5) * 0.05, bend = rnd() * TAU;
  const spine = t => new THREE.Vector3(
    Math.sin(t * 3 + bend) * r * 0.5 * t + lean * height * t, t * height, Math.cos(t * 2.4 + bend) * r * 0.5 * t);
  const girth = t => r * (0.34 + 0.66 * Math.pow(1 - t, 1.15));

  const position = [], uv = [], index = [], around = Math.max(1, Math.round(r * TAU / 3));
  for (let i = 0; i <= rings; i++) {
    const t = Math.pow(i / rings, 1.9), y = t * height, c = spine(t);
    const foot = Math.exp(-y / (r * 0.95)), rib = Math.exp(-y / (r * 5));
    for (let k = 0; k <= sides; k++) {
      const a = k / sides * TAU, twist = a + turn + y * 0.02;
      const lobe = Math.pow(Math.abs(Math.cos(twist * lobes / 2)), 2.4) * (0.75 + 0.5 * noise(Math.cos(a) * 2 + seed, Math.sin(a) * 2));
      const grain = noise(Math.cos(a) * 3 + seed, Math.sin(a) * 3 + y * 0.15) - 0.5;
      const rad = girth(t) * (1 + foot * lobe * flare + rib * lobe * 0.28 + grain * 0.22);
      position.push(c.x + Math.cos(a) * rad, y - (i ? 0 : 1.6), c.z + Math.sin(a) * rad);
      uv.push(k / sides * around, y / 3);
    }
  }
  for (let i = 0; i < rings; i++) {
    for (let k = 0; k < sides; k++) {
      const a = i * (sides + 1) + k, b = a + sides + 1;
      index.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
  const trunk = new THREE.BufferGeometry();
  trunk.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  trunk.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  trunk.setIndex(index);
  trunk.computeVertexNormals();
  parts.push(trunk);

  for (let b = 0; b < boughs; b++) {
    const t0 = crown + (0.97 - crown) * (b + rnd() * 0.6) / boughs;
    const a = b * 2.4 + rnd() * 0.8, start = spine(t0), reach = height * (0.2 + rnd() * 0.12) * (1.25 - t0 * 0.6);
    const points = [], radii = [], n = 5;
    for (let i = 0; i <= n; i++) {
      const s = i / n;
      points.push(new THREE.Vector3(start.x + Math.cos(a + s * 0.35) * reach * s, start.y + reach * (0.5 * s - 0.12 * s * s),
        start.z + Math.sin(a + s * 0.35) * reach * s));
      radii.push(girth(t0) * 0.5 * (1 - s * 0.8));
    }
    parts.push(limb(points, radii, Math.max(5, sides >> 2)));
    for (const s of [0.55, 0.82, 1]) {
      const at = points[Math.round(s * n)].clone();
      clumps.push({ at, size: reach * (0.3 + rnd() * 0.14) });
      if (rnd() < 0.75) pods.push(at);
    }
  }
  clumps.push({ at: spine(1), size: height * 0.11 });
  return { trunk: mergeGeometries(parts), clumps, pods };
}

/** Leaf sprays on cards, shaded as if the clump were a soft ball. */
function foliage(clumps, cards, seed) {
  const rnd = random(seed), position = [], normal = [], uv = [], index = [], bend = [];
  const o = new THREE.Vector3(), u = new THREE.Vector3(), w = new THREE.Vector3(), n = new THREE.Vector3(), p = new THREE.Vector3();
  for (const { at, size } of clumps) {
    for (let c = 0; c < cards; c++) {
      const a = rnd() * TAU, z = rnd() * 2 - 1, r = Math.pow(rnd(), 0.4), q = Math.sqrt(1 - z * z);
      o.set(Math.cos(a) * q * r, z * r * 0.6, Math.sin(a) * q * r);
      const half = size * (0.34 + rnd() * 0.2);
      n.set(rnd() - 0.5, rnd() * 0.9, rnd() - 0.5).add(o).normalize();
      u.set(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).cross(n).normalize();
      w.crossVectors(n, u);
      const base = position.length / 3;
      for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        p.copy(o).multiplyScalar(size).addScaledVector(u, sx * half).addScaledVector(w, sy * half);
        const out = p.clone().divideScalar(size).setY(p.y / size + 0.35).normalize();
        normal.push(out.x, out.y, out.z);
        p.add(at);
        position.push(p.x, p.y, p.z);
        uv.push((sx + 1) / 2, (sy + 1) / 2);
        bend.push(0.25 + r * 0.6);
      }
      index.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('bend', new THREE.Float32BufferAttribute(bend, 1));
  g.setIndex(index);
  return g;
}

/** Draw a spray of leaves once; every card in the canopy uses it. */
function leafTexture() {
  const size = 512, canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const c = canvas.getContext('2d'), rnd = random(5);
  c.fillStyle = 'rgba(70,110,80,0)';
  c.clearRect(0, 0, size, size);
  const leaf = (x, y, a, l, tone) => {
    c.save();
    c.translate(x, y);
    c.rotate(a);
    const g = c.createLinearGradient(0, 0, l, 0);
    g.addColorStop(0, `hsl(${tone},34%,30%)`);
    g.addColorStop(1, `hsl(${tone - 12},42%,54%)`);
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(0, 0);
    c.quadraticCurveTo(l * 0.45, -l * 0.34, l, 0);
    c.quadraticCurveTo(l * 0.45, l * 0.34, 0, 0);
    c.fill();
    c.strokeStyle = `hsla(${tone - 20},40%,70%,.5)`;
    c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(l * 0.9, 0);
    c.stroke();
    c.restore();
  };
  for (let t = 0; t < 11; t++) {
    const a = t / 11 * TAU + rnd() * 0.4, reach = size * (0.3 + rnd() * 0.14);
    c.strokeStyle = 'hsl(60,16%,30%)';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(size / 2, size / 2);
    c.lineTo(size / 2 + Math.cos(a) * reach, size / 2 + Math.sin(a) * reach);
    c.stroke();
    for (let i = 2; i < 9; i++) {
      const s = i / 8, x = size / 2 + Math.cos(a) * reach * s, y = size / 2 + Math.sin(a) * reach * s;
      const l = size * (0.085 + rnd() * 0.035) * (1.15 - s * 0.35), tone = 118 + rnd() * 34;
      leaf(x, y, a + 0.8 + rnd() * 0.3, l, tone);
      leaf(x, y, a - 0.8 - rnd() * 0.3, l, tone);
    }
  }
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

export function barkMaterial(tex) {
  return patch(new THREE.MeshStandardMaterial({ map: tex.bark, normalMap: tex.bark_n, normalScale: new THREE.Vector2(1.5, 1.5), roughness: 0.9 }),
    'bark', shader => {
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vAt; varying float vLow;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          vLow = position.y;
          #ifdef USE_INSTANCING
            vAt = (instanceMatrix * vec4(position, 1.)).xyz; vLow *= length(instanceMatrix[1].xyz);
          #else
            vAt = (modelMatrix * vec4(position, 1.)).xyz;
          #endif`);
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', `#include <common>\nvarying vec3 vAt; varying float vLow;\n${NOISE_GLSL}`)
        .replace('#include <map_fragment>', `#include <map_fragment>
          float lum = dot(diffuseColor.rgb, vec3(.3,.59,.11));
          diffuseColor.rgb = mix(vec3(lum), diffuseColor.rgb, .45) * vec3(1.02,1.,.93);
          float blot = fbm2(vec2(vAt.x + vAt.z, vAt.y * .5) * .8);
          float up = normalize(vNormal * mat3(viewMatrix)).y;
          float moss = smoothstep(.42, .72, blot + smoothstep(9., 0., vLow) * .3 + max(up, 0.) * .6 - .06);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.11,.19,.075) * (.55 + lum * 1.6), moss * .85);
          diffuseColor.rgb *= .5 + .5 * smoothstep(-.4, 2.2, vLow);`);
    });
}

function leafMaterial() {
  const material = new THREE.MeshStandardMaterial({ map: leafTexture(), alphaTest: 0.42, side: THREE.DoubleSide, roughness: 0.7 });
  const bend = shader => {
    shader.uniforms.uTime = time;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\nattribute float bend; varying vec3 vBall;\n${SWAY_GLSL}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vBall = normal;
        #ifdef USE_INSTANCING
          transformed.xz += sway(instanceMatrix[3].xz + position.xz, bend * .55);
        #endif`);
  };
  patch(material, 'leaves', shader => {
    bend(shader);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vBall;')
      // Cards face both ways; keep the clump's own soft normal.
      .replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>
        normal = normalize((viewMatrix * vec4(normalize(vBall), 0.)).xyz);`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        vec3 toEye = normalize(vViewPosition);
        vec3 sunDir = normalize((viewMatrix * vec4(${SUN.toArray().map(v => v.toFixed(4)).join(',')}, 0.)).xyz);
        float through = pow(max(dot(-toEye, sunDir), 0.), 3.);
        totalEmissiveRadiance += diffuseColor.rgb * vec3(1.35,1.2,.55) * (.1 + through * 1.5);`);
  });
  return material;
}

function podGeometry() {
  const profile = [[0, -0.62], [0.12, -0.56], [0.25, -0.36], [0.29, -0.12], [0.22, 0.12], [0.09, 0.28], [0.03, 0.4], [0.0, 0.42]];
  const pod = new THREE.LatheGeometry(profile.map(p => new THREE.Vector2(...p)), 9);
  return mergeVertices(pod);
}

export function glowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const c = canvas.getContext('2d'), g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.25, 'rgba(255,255,255,.42)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = g;
  c.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}

export const lamps = []; // glowing spots that the roaming lights visit

export function addForest(scene, tex, quality) {
  const rnd = random(2024), bark = barkMaterial(tex), leaves = leafMaterial();
  const cards = quality.cards;
  const giants = [11, 23, 37].map(s => growTree(s, { r: 2.1, height: 52, sides: quality.sides, rings: 20, boughs: 8, crown: 0.42, flare: 1.25 }));
  const slim = [5, 9].map(s => growTree(s, { r: 0.36, height: 15, sides: 12, rings: 9, boughs: 6, crown: 0.4, flare: 0.8 }));
  const elder = growTree(77, { r: 5.4, height: 74, sides: 72, rings: 26, boughs: 11, crown: 0.36, flare: 1.35 });
  const far = growTree(13, { r: 2.4, height: 50, sides: 9, rings: 6, boughs: 5, crown: 0.45, flare: 0.7 });

  // Keep two windows in the canopy, so the ringed giant shows from the glade and the falls,
  // and sunlight reaches the glade.
  const windows = [ // from x, z; towards x, z; starting how far off; how wide
    [PLACES.landing.x, PLACES.landing.z, 0.03, -1, 14, 17], [38, -100, 0.03, -1, 8, 17], [PLACES.landing.x, PLACES.landing.z, -0.537, -0.844, 10, 9]];
  const blocksSky = (x, z) => windows.some(([wx, wz, tx, tz, from, wide]) => {
    const dx = x - wx, dz = z - wz, along = dx * tx + dz * tz, side = Math.abs(dx * tz - dz * tx);
    return along > from && along < 130 && side < wide + along * 0.08;
  });
  const placed = [];
  const clearOf = (x, z, gap) => placed.every(t => Math.hypot(t.x - x, t.z - z) > gap + t.gap);
  const inClearing = (x, z, extra) => Object.values(PLACES).some(p => Math.hypot(p.x - x, p.z - z) < p.r + extra);
  const sets = { giants: giants.map(() => []), slim: slim.map(() => []) };

  const e = PLACES.elder;
  const elderAt = { x: e.x, y: heightAt(e.x, e.z) - 0.4, z: e.z, ry: 1.1, s: 1 };
  placed.push({ x: e.x, z: e.z, gap: 9 });
  addSolid(e.x, e.z, 7.6);

  const tint = () => new THREE.Color().setHSL(0.27 + rnd() * 0.13, 0.35, 0.62 + rnd() * 0.16);
  // Giants that frame the opening view, then the rest of the wood.
  const chosen = [[8, 90, 1.05], [80, 94, 1.2], [14, 104, 0.9], [72, 124, 1.0], [20, 132, 0.95], [74, 62, 0.9], [-22, 22, 0.9], [8, -4, 0.8]];
  const plant = (x, z, s) => {
    const kind = Math.floor(rnd() * giants.length);
    placed.push({ x, z, gap: 2.4 * s + 2 });
    sets.giants[kind].push({ x, y: heightAt(x, z) - 0.3, z, ry: rnd() * TAU, s, sy: s * (0.9 + rnd() * 0.25), colour: tint() });
    addSolid(x, z, 3.0 * s);
  };
  chosen.forEach(([x, z, s]) => plant(x, z, s));
  for (let tries = 0; tries < 2600 && placed.length < quality.giants; tries++) {
    const x = (rnd() - 0.5) * 372, z = (rnd() - 0.5) * 372, s = 0.55 + rnd() * 0.75;
    if (riverAt(x, z).d < 7 + s * 4 || pathAt(x, z) < 3.4 + s * 3 || inClearing(x, z, 2 + s * 2)) continue;
    if (slopeAt(x, z) > 0.8 || !clearOf(x, z, 7 + s * 5) || blocksSky(x, z)) continue;
    plant(x, z, s);
  }
  const trunks = placed.length;
  for (let tries = 0; tries < 5000 && placed.length < trunks + quality.slim; tries++) {
    const x = (rnd() - 0.5) * 366, z = (rnd() - 0.5) * 366, s = 0.6 + rnd() * 0.8;
    if (riverAt(x, z).d < 5.5 || pathAt(x, z) < 2.4 || inClearing(x, z, 0) || slopeAt(x, z) > 0.8 || !clearOf(x, z, 1.5)) continue;
    placed.push({ x, z, gap: 1.2 });
    sets.slim[Math.floor(rnd() * slim.length)].push({ x, y: heightAt(x, z) - 0.1, z, ry: rnd() * TAU, s, tilt: (rnd() - 0.5) * 0.12, colour: tint() });
    addSolid(x, z, 0.5 * s);
  }

  giants.forEach((tree, i) => {
    scatter(scene, tree.trunk, bark, sets.giants[i].map(({ colour, ...t }) => t), { cast: true, cell: 100 });
    scatter(scene, foliage(tree.clumps, cards, 31 + i), leaves, sets.giants[i], { cast: true, cell: 100 });
  });
  slim.forEach((tree, i) => {
    scatter(scene, tree.trunk, bark, sets.slim[i].map(({ colour, ...t }) => t), { cast: true, far: 130 });
    scatter(scene, foliage(tree.clumps, Math.ceil(cards * 0.6), 51 + i), leaves, sets.slim[i], { cast: true, far: 170 });
  });
  scatter(scene, elder.trunk, bark, [elderAt], { cast: true });
  scatter(scene, foliage(elder.clumps, cards * 2, 99), leaves, [{ ...elderAt, colour: new THREE.Color(1.1, 1.0, 0.72) }], { cast: true });

  // Beyond the valley walls: a ring of giants fading into the haze.
  const ring = [];
  for (let i = 0; i < 120; i++) {
    const a = i / 120 * TAU + rnd() * 0.04, d = 1 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a)));
    const reach = (190 + rnd() * 44) * d;
    const x = Math.cos(a) * reach, z = Math.sin(a) * reach;
    if (blocksSky(x, z)) continue;
    const inside = Math.max(Math.abs(x), Math.abs(z)) < HALF;
    ring.push({ x, y: inside ? heightAt(x, z) - 1 : x < -170 && z > 100 && z < 220 ? -1.6 : 9 + rnd() * 5, z, ry: rnd() * TAU, s: 0.8 + rnd() * 0.7, colour: tint() });
  }
  scatter(scene, far.trunk, bark, ring.map(({ colour, ...t }) => t), { cell: 130, receive: false });
  scatter(scene, foliage(far.clumps, Math.ceil(cards * 0.5), 61), leaves, ring, { cell: 130, receive: false });

  hangLanterns(scene, rnd, sets.giants.flat(), elderAt, inClearing);
  return { bark, leaves };
}

/** Seed lanterns: amber pods on long stems. They light the paths. */
function hangLanterns(scene, rnd, giants, elder) {
  const pods = [], stems = [];
  const hang = (x, y, z, size) => {
    const top = heightAt(x, z) + 26;
    pods.push({ x, y, z, ry: rnd() * TAU, s: size });
    stems.push({ x, y: y + size * 0.4, z, s: 1, sy: top - y });
    lamps.push(new THREE.Vector3(x, y, z));
  };
  for (const t of giants) {
    const wanted = pathAt(t.x, t.z) < 22 ? 4 : 1;
    for (let i = 0; i < wanted; i++) {
      const a = rnd() * TAU, d = t.s * (4.2 + rnd() * 4.5), x = t.x + Math.cos(a) * d, z = t.z + Math.sin(a) * d;
      if (Math.max(Math.abs(x), Math.abs(z)) > 185) continue;
      hang(x, heightAt(x, z) + 3.4 + rnd() * 6.5, z, 0.7 + rnd() * 0.7);
    }
  }
  for (let i = 0; i < 26; i++) {
    const a = i * 2.4, d = 9.5 + rnd() * 11, x = elder.x + Math.cos(a) * d, z = elder.z + Math.sin(a) * d;
    hang(x, heightAt(x, z) + 3 + rnd() * 11, z, 0.7 + rnd() * 0.9);
  }
  const swing = shader => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n${SWAY_GLSL}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        #ifdef IS_STEM
          transformed.xz += sway(instanceMatrix[3].xz, .32) * (1. - position.y);
        #else
          transformed.xz += sway(instanceMatrix[3].xz, .32) / length(instanceMatrix[0].xyz);
        #endif`);
  };
  const podMaterial = patch(new THREE.MeshStandardMaterial({ color: 0x5a3312, emissive: 0xff9a3c, emissiveIntensity: 1.7, roughness: 0.5 }), 'pod', shader => {
    swing(shader);
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying float vH;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvH = position.y;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vH;')
      .replace('#include <emissivemap_fragment>', `
        float rim = 1. - abs(dot(normalize(vNormal), normalize(vViewPosition)));
        totalEmissiveRadiance *= smoothstep(.34, -.35, vH) * (1.25 - rim * .7) + .05;`);
  });
  const stemMaterial = patch(new THREE.MeshStandardMaterial({ color: 0x2b2a1c, roughness: 1 }), 'stem', shader => {
    shader.defines = { ...shader.defines, IS_STEM: 1 };
    swing(shader);
  });
  const stem = new THREE.CylinderGeometry(0.022, 0.022, 1, 4, 1, true).translate(0, 0.5, 0);
  scatter(scene, podGeometry(), podMaterial, pods, { far: 150, receive: false });
  scatter(scene, stem, stemMaterial, stems, { far: 70, receive: false });

  // Soft halos, all in one draw.
  const halo = new THREE.BufferGeometry();
  halo.setAttribute('position', new THREE.Float32BufferAttribute(pods.flatMap(p => [p.x, p.y - 0.12 * p.s, p.z]), 3));
  const points = new THREE.Points(halo, new THREE.PointsMaterial({
    map: glowTexture(), color: new THREE.Color(1.0, 0.5, 0.17).multiplyScalar(0.55), size: 4.6,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
  }));
  scene.add(points);
}
