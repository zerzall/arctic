// The animals of the valley: a lanterntail that likes company, slow mossbacks, shy reedstags, and pufflets on the water.
// Their bodies come from tools/animals.mjs; here they get fur, eyes and a mind of their own.
import * as THREE from 'three';
import { Kit, vec } from './kit.js';
import { clamp, heightAt, mix, random, slopeAt, smooth, solidsNear } from './world.js';
import { deckAt } from './decks.js';
import { footing } from './places.js';
import { boats, fromBoat, inBoat, pierAt } from './moor.js';
import { byHour, patch, time } from './shading.js';
import { bump } from './glide.js';
import { barkNear } from './forest.js';
import { blade } from './boats.js';
import { wakes } from './water.js';

const TAU = Math.PI * 2, SEAT = vec(0, 0.475, 0.3), near = a => Math.atan2(Math.sin(a), Math.cos(a)), v3 = a => vec(a[0], a[1], a[2]);

/** The file is an ordinary glTF container, but holds four plain tables of points instead of scenes. */
export async function loadAnimals(url = 'assets/animals.glb') {
  const raw = await new THREE.FileLoader().setResponseType('arraybuffer').loadAsync(url), view = new DataView(raw), size = view.getUint32(12, true), kinds = JSON.parse(new TextDecoder().decode(new Uint8Array(raw, 20, size))).extras.kinds, from = 28 + size, out = {};
  for (const k of kinds) {
    const [P, N, C, X, J, W, I] = [Int16Array, Int8Array, Uint8Array, Uint8Array, Uint8Array, Uint8Array, Uint16Array].map((T, i) => new T(raw, from + k.buffers[i][0], k.buffers[i][1]));
    const at = new Float32Array(P.length), colour = new Float32Array(k.count * 3);
    for (let i = 0; i < P.length; i++) at[i] = P[i] / 32767 * k.scale;
    for (let i = 0; i < k.count; i++) for (let c = 0; c < 3; c++) colour[i * 3 + c] = (C[i * 4 + c] / 255) ** 2;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(at, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(N, 4, true));
    g.setAttribute('color', new THREE.BufferAttribute(colour, 3));
    g.setAttribute('extra', new THREE.BufferAttribute(X, 4, true));
    g.setAttribute('skinIndex', new THREE.BufferAttribute(J, 4));
    g.setAttribute('skinWeight', new THREE.BufferAttribute(W, 4, true));
    g.setIndex(new THREE.BufferAttribute(I, 1));
    out[k.name] = { ...k, geometry: g };
  }
  return out;
}

const KINDS = {
  lanterntail: { fine: 1.35, fur: 0.03, strands: 300, lid: 0x1a0c07, iris: [0.34, 0.13, 0.025], r: 0.2, walk: 0.75, run: 4.3, reach: 0.105, lift: 0.075, legs: 0.36, sees: 45 },
  mossback: { fine: 0.55, fur: 0.075, strands: 95, lid: 0x1c120a, iris: [0.2, 0.09, 0.03], r: 0.72, walk: 0.42, run: 0.6, reach: 0.17, lift: 0.09, legs: 0.8, sees: 90 },
  reedstag: { fine: 1.8, fur: 0.016, strands: 330, lid: 0x2a2126, iris: [0.09, 0.05, 0.06], r: 0.36, walk: 0.8, run: 4.6, reach: 0.27, lift: 0.17, legs: 1, sees: 85 },
  pufflet: { fine: 1.6, fur: 0.02, strands: 420, lid: 0x04181c, iris: [0.05, 0.03, 0.02], r: 0.13, walk: 0.3, run: 0.8, sees: 40 },
};

/** Fur: the skin drawn several times, each a little further out, with only the strands that reach that far. */
function furry(kind, glow) {
  const k = KINDS[kind];
  return patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82 }), `fur-${kind}`, shader => {
    shader.uniforms.uThick = glow.thick;
    shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>
        attribute vec4 extra; attribute float shell; uniform float uTime; varying vec4 vExtra; varying vec3 vRest; varying float vShell;`)
      .replace('#include <begin_vertex>', `vRest = position; vExtra = extra; vShell = shell;
        vec3 transformed = position;
        { vec3 out_ = normalize(normal.xyz); float l = ${k.fur.toFixed(4)} * extra.x * shell; vec3 lie = vec3(0., -.55, -.6) + .12 * vec3(sin(uTime * 1.7 + position.z * 9.), 0., cos(uTime * 1.3 + position.x * 8.)); // it lies back and down, and stirs a little
          transformed += out_ * l + (lie - out_ * dot(lie, out_)) * l * shell * .75; }`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>
        varying vec4 vExtra; varying vec3 vRest; varying float vShell; uniform float uThick, uDusk;
        float speck(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        { vec3 q = mat3(.36, .48, -.8, -.8, .6, 0., .48, .64, .6) * vRest * ${k.strands.toFixed(1)}; q += .45 * sin(q.yzx * .63) + .3 * sin(q.zxy * 1.37); vec3 c = floor(q), f = fract(q) - .5; float h = speck(c), clump = speck(floor(vRest * ${(k.strands * 0.16).toFixed(1)}));
          float long_ = .35 + .65 * h - .22 * clump;
          if (vShell > .01 && (long_ < vShell || vExtra.x < .03 || dot(f, f) > .42 * (1.15 - vShell / long_))) discard;
          float lit = mix(1., mix(.5, 1.2, vShell) * (1. + (h - .5) * .45 * smoothstep(.1, .4, vExtra.x)), uThick * smoothstep(.02, .2, vExtra.x));
          diffuseColor.rgb = max(diffuseColor.rgb, vec3(0.)) * lit * (.35 + .65 * vExtra.z); }`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = roughness;')
      .replace('#include <emissivemap_fragment>', `
        { float rim = pow(1. - clamp(dot(normalize(vViewPosition), normal), 0., 1.), 2.5); totalEmissiveRadiance += diffuseColor.rgb * rim * .35 * (1. - .5 * uDusk); }
        totalEmissiveRadiance += diffuseColor.rgb * vExtra.y * (.85 + 1.7 * uDusk);`);
  });
}

const bulb = (r, a, b) => new THREE.SphereGeometry(r, a, b);
/** An eye: dark, wet and round, with a ring of colour, a spark of sky and a lid. */
function eyeball(r, iris, lid) {
  const g = bulb(r, 20, 16).rotateX(Math.PI / 2), P = g.attributes.position, c = [];
  for (let i = 0; i < P.count; i++) { const a = Math.acos(clamp(P.getZ(i) / r, -1, 1)), ring = smooth(0.6, 0.7, a) * (1 - smooth(0.92, 1.1, a)); c.push(...iris.map(v => mix(0.006, v * (0.65 + 0.6 * smooth(r, -r, P.getY(i))), ring))); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  const eye = new THREE.Group(), ball = new THREE.Mesh(g, patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.08 }), 'animal-eye', () => {}));
  const spark = new THREE.Mesh(bulb(r * 0.17, 8, 6), new THREE.MeshBasicMaterial({ color: 0xdfe9ee, fog: false })), small = new THREE.Mesh(bulb(r * 0.08, 6, 5), spark.material);
  spark.position.set(r * 0.32, r * 0.42, r * 0.78); small.position.set(-r * 0.3, -r * 0.32, r * 0.84);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(r * 1.09, 14, 8, 0, TAU, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: lid, roughness: 0.9 }));
  eye.add(ball, spark, small, cap);
  eye.lid = cap;
  return eye;
}

const PALE = [0.42, 0.33, 0.24], LEAVES = [[0.07, 0.16, 0.035], [0.1, 0.2, 0.05], [0.05, 0.13, 0.06]], PETALS = [[0.75, 0.2, 0.3], [0.85, 0.6, 0.12], [0.62, 0.55, 0.85], [0.8, 0.75, 0.66]];
/** Branching antlers with a few leaves and lights in them. */
function antlers() {
  const horn = new Kit(2), light = new Kit(3), rnd = random(31);
  for (const s of [-1, 1]) {
    const main = [[0.035, 0.045, 0.0], [0.075, 0.14, -0.045], [0.15, 0.25, -0.07], [0.2, 0.38, -0.03], [0.19, 0.5, 0.05]].map(([x, y, z]) => vec(s * x, y, z)), curve = new THREE.CatmullRomCurve3(main);
    horn.pole(curve.getPoints(14), Array.from({ length: 15 }, (_, i) => mix(0.0155, 0.004, i / 14)), 7, PALE);
    for (const [t, dx, dy, dz, l] of [[0.24, 0.1, 0.5, 0.85, 0.16], [0.5, 0.9, 0.55, -0.2, 0.15], [0.62, -0.25, 0.7, 0.75, 0.17], [0.82, 0.8, 0.6, 0.1, 0.1]]) {
      const a = curve.getPoint(t), d = vec(s * dx, dy, dz).normalize(), b = a.clone().addScaledVector(d, l * 0.55).add(vec(0, -0.01, 0)), c = a.clone().addScaledVector(d, l).add(vec(0, 0.03, 0));
      horn.pole([a, b, c], [0.0095, 0.006, 0.003], 6, PALE);
      light.add(bulb(0.0105, 8, 6), new THREE.Matrix4().makeTranslation(c.x, c.y, c.z), [0.35, 0.95, 0.75]);
      for (let k = 0; k < 2; k++) { const w = rnd() * TAU, tip = b.clone().add(vec(Math.cos(w) * 0.045, 0.02 + rnd() * 0.03, Math.sin(w) * 0.045)); blade(horn, b, tip, 0.014, vec(0, 1, 0.2), { across: 2, along: 4, colour: LEAVES[k] }); }
    }
    const top = main.at(-1); light.add(bulb(0.013, 8, 6), new THREE.Matrix4().makeTranslation(top.x, top.y, top.z), [0.35, 0.95, 0.75]);
  }
  return [horn.geometry(), light.geometry()];
}
/** What grows on a mossback: ferns, flowers, a few glowing caps. */
function garden(spots, fine) {
  const leaf = new Kit(4), light = new Kit(5), rnd = random(47);
  spots.forEach((s, i) => {
    if (i % (fine ? 2 : 4)) return;
    const p = vec(s[0], s[1], s[2]), up = vec(s[3], s[4], s[5]), pick = rnd(), root = p.clone().addScaledVector(up, 0.02), a0 = rnd() * TAU, lean = (a, r, h) => root.clone().addScaledVector(up, h).add(vec(Math.cos(a) * r, 0, Math.sin(a) * r));
    if (pick < 0.42) { const n = 5 + Math.floor(rnd() * 3), l = 0.1 + rnd() * 0.12; for (let k = 0; k < n; k++) blade(leaf, root, lean(a0 + k / n * TAU, l, l * (0.45 + rnd() * 0.5)), l * 0.17, up, { sag: 0.22, across: 2, along: 5, colour: LEAVES[i % 3] }); }
    else if (pick < 0.8) {
      const head = lean(a0, 0.03, 0.09 + rnd() * 0.09), c = PETALS[Math.floor(rnd() * 4)], r = 0.02 + rnd() * 0.013;
      leaf.pole([root, head], 0.003, 4, LEAVES[0]);
      for (let k = 0; k < 5; k++) { const a = k / 5 * TAU; blade(leaf, head, head.clone().add(vec(Math.cos(a) * r * 1.5, r * 0.5, Math.sin(a) * r * 1.5)), r * 0.6, vec(0, 1, 0), { across: 2, along: 3, colour: c }); }
      leaf.add(bulb(r * 0.34, 6, 5), new THREE.Matrix4().makeTranslation(head.x, head.y + 0.005, head.z), [0.75, 0.45, 0.05]);
    } else if (pick < 0.92) {
      const h = 0.05 + rnd() * 0.07, r = 0.024 + rnd() * 0.024, top = root.clone().addScaledVector(up, h);
      leaf.pole([root, top], [0.009, 0.006], 5, [0.7, 0.66, 0.55]);
      light.add(new THREE.SphereGeometry(r, 9, 5, 0, TAU, 0, Math.PI * 0.55), new THREE.Matrix4().makeTranslation(top.x, top.y - r * 0.3, top.z), [0.12, 0.55, 0.6]);
    } else for (let k = 0; k < 5; k++) blade(leaf, root, lean(a0 + k, 0.03, 0.12 + rnd() * 0.12), 0.006, vec(0, 0.3, 1), { across: 2, along: 4, colour: LEAVES[1] });
  });
  return [leaf.geometry(), light.geometry()];
}

const q = new THREE.Quaternion(), q2 = new THREE.Quaternion(), e = new THREE.Euler(), a = vec(), b = vec(), c = vec(), d = vec(), X = vec(1, 0, 0);
const turn = (x, y = 0, z = 0, out = new THREE.Quaternion()) => out.setFromEuler(e.set(x, y, z, 'YXZ'));

/** One animal: skin, bones, eyes, and a pose worked out from how it moves. */
function body(name, kind, material, shells, extras, tint) {
  const K = KINDS[name], group = new THREE.Group(), rest = {}, bone = {}, parent = {}, list = [];
  for (const [n, p, at] of kind.bones) { const o = bone[n] = new THREE.Bone(); rest[n] = v3(at); parent[n] = p; o.position.copy(rest[n]); if (p) { o.position.sub(rest[p]); bone[p].add(o); } else group.add(o); list.push(o); }
  group.updateMatrixWorld(true);
  const skeleton = new THREE.Skeleton(list), fur = new THREE.InstancedBufferGeometry();
  for (const key in kind.geometry.attributes) fur.setAttribute(key, kind.geometry.attributes[key]);
  fur.setIndex(kind.geometry.index);
  fur.setAttribute('shell', new THREE.InstancedBufferAttribute(Float32Array.from({ length: shells }, (_, i) => i / shells), 1));
  fur.instanceCount = 1;
  const skin = new THREE.SkinnedMesh(fur, material), shade = new THREE.SkinnedMesh(kind.geometry, new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }));
  for (const m of [skin, shade]) { m.bind(skeleton, new THREE.Matrix4()); m.frustumCulled = false; group.add(m); }
  skin.receiveShadow = true; shade.castShadow = true;
  if (tint) skin.scale.setScalar(1);
  const eyes = kind.extras.eyes.map(({ at, r, bone: on, way }) => { const eye = eyeball(r, K.iris, K.lid); eye.position.copy(v3(at)).sub(rest[on]); eye.quaternion.setFromUnitVectors(vec(0, 0, 1), v3(way).normalize()); bone[on].add(eye); return eye; });
  for (const m of extras.noses) { const mesh = new THREE.Mesh(m.g, m.m); mesh.position.copy(v3(m.at)).sub(rest[m.bone]); bone[m.bone].add(mesh); }
  for (const [g, m, on, shadow] of extras.wear) { const mesh = new THREE.Mesh(g, m); mesh.castShadow = shadow; bone[on].add(mesh); }

  const legs = kind.legs ? ['fL', 'fR', 'hL', 'hR'].map(id => { // as they stand at rest
    const n = k => `${id[0]}${k}${id[1]}`, m = id[1] === 'L' ? 1 : -1, toe = v3(kind.legs[id[0]]); toe.x *= m;
    const p1 = rest[n(1)], p2 = rest[n(2)], p3 = rest[n(3)], axis = p3.clone().sub(p1), bend = p2.clone().sub(p1); bend.addScaledVector(axis, -bend.dot(axis) / axis.lengthSq()).normalize();
    return { n, m, fore: id[0] === 'f', toe, l1: p1.distanceTo(p2), l2: p2.distanceTo(p3), d1: p2.clone().sub(p1).normalize(), d2: p3.clone().sub(p2).normalize(), foot: toe.clone().sub(p3), d3: toe.clone().sub(p3).normalize(), pole: bend, start: { fL: 0.25, fR: 0.75, hL: 0, hR: 0.5 }[id], up: 0 };
  }) : null;
  const world = {}; // each bone's turn and place, seen from the body
  const set = (n, turned) => { bone[n].quaternion.copy(turned); const p = parent[n], w = world[n] ||= { q: new THREE.Quaternion(), p: vec() }; if (p) { w.q.multiplyQuaternions(world[p].q, turned); w.p.copy(rest[n]).sub(rest[p]).applyQuaternion(world[p].q).add(world[p].p); } else { w.q.copy(turned); w.p.copy(bone[n].position); } };
  return { group, bone, rest, skin, shade, fur, eyes, legs, set, world, has: n => !!bone[n], kind, K };
}

function poseLegs(s, B, t, ground) {
  const { legs, world, K, bone } = B, quick = smooth(1.2, 2.6, s.v), duty = mix(0.64, 0.42, quick), A = Math.min(K.reach * mix(0.5, 1, smooth(0, K.walk, s.v)) * mix(1, 1.75, quick) * (s.ridden ? mix(1, 1.9, smooth(0.5, 1.6, s.v)) : 1), K.legs * 0.42);
  s.phase += Math.max(s.v, Math.abs(s.spin) * K.r * 0.8) * duty / (2 * A) * s.dt;
  const going = smooth(0.02, 0.18, s.v + Math.abs(s.spin) * K.r * 0.6), cy = Math.cos(s.yaw), sy = Math.sin(s.yaw);
  for (const l of legs) {
    const start = mix(l.start, l.m > 0 === l.fore ? 0 : 0.5, quick), f = s.phase + start - Math.floor(s.phase + start), swing = f > duty ? (f - duty) / (1 - duty) : 0;
    const z = (f < duty ? mix(A, -A, f / duty) : mix(-A, A, smooth(0, 1, swing))) * going, up = Math.sin(Math.PI * swing) * K.lift * mix(1, 1.5, quick) * going, sit = l.fore ? 0 : s.sit;
    a.copy(l.toe).add(b.set(0, 0, z + sit * K.legs * 0.42)); // where the toe belongs
    a.x += sit * l.m * 0.02;
    const gx = s.x + a.x * cy + a.z * sy, gz = s.z - a.x * sy + a.z * cy, lift = ground(gx, gz) - s.y;
    l.up += (clamp(lift, -0.3 * K.legs, 0.3 * K.legs) - l.up) * (1 - Math.exp(-14 * s.dt));
    a.y += l.up + up;
    const fold = (l.fore ? 1.15 : 0.95) * Math.sin(Math.PI * clamp(swing * 1.15)) * going * mix(0.7, 1, quick) - sit * 1.15;
    c.copy(l.foot).applyAxisAngle(X, fold); // from the last joint to the toe
    d.copy(l.d3).applyAxisAngle(X, fold);
    const from = world[l.n(1)] || (world[l.n(1)] = { q: new THREE.Quaternion(), p: vec() }), p = world[l.fore ? 'chest' : 'hips'];
    from.p.copy(B.rest[l.n(1)]).sub(B.rest[l.fore ? 'chest' : 'hips']).applyQuaternion(p.q).add(p.p);
    const to = a.sub(c).sub(from.p), far = clamp(to.length(), Math.abs(l.l1 - l.l2) + 0.004, (l.l1 + l.l2) * 0.998);
    to.normalize();
    const along = (l.l1 * l.l1 - l.l2 * l.l2 + far * far) / (2 * far), out = Math.sqrt(Math.max(0, l.l1 * l.l1 - along * along));
    b.copy(l.pole).addScaledVector(to, -l.pole.dot(to)).normalize();
    const knee = b.multiplyScalar(out).addScaledVector(to, along), shin = c.copy(to).multiplyScalar(far).sub(knee).normalize();
    knee.normalize();
    q.setFromUnitVectors(l.d1, knee); bone[l.n(1)].quaternion.copy(q2.copy(p.q).invert()).multiply(q);
    q2.setFromUnitVectors(l.d2, shin); bone[l.n(2)].quaternion.copy(q.invert()).multiply(q2);
    q.setFromUnitVectors(l.d3, d); bone[l.n(3)].quaternion.copy(q2.invert()).multiply(q);
  }
}

/** The whole body, from what it is doing: s holds speed, turn, sit, graze and where it looks. */
function pose(s, B, t, ground) {
  const { set, rest, bone, K, has } = B, gait = s.phase * TAU, quick = smooth(1.2, 2.6, s.v), m = smooth(0.05, 0.4, s.v), breath = Math.sin(t * 1.7 + s.beat), eased = n => 1 - Math.exp(-n * s.dt);
  if (!B.legs) return birdPose(s, B, t);
  const ahead = K.legs * 0.6, sx = Math.sin(s.yaw) * ahead, cz = Math.cos(s.yaw) * ahead, tilt = clamp(Math.atan2(ground(s.x - sx, s.z - cz) - ground(s.x + sx, s.z + cz), ahead * 2), -0.4, 0.4);
  s.tilt += (tilt - s.tilt) * eased(6);
  const pitch = s.tilt * 0.85 - s.sit * 0.62 + quick * 0.09 * Math.sin(gait), size = K.legs;
  bone.hips.position.copy(rest.hips).add(a.set(Math.sin(gait) * 0.012 * m * size, (Math.cos(gait * 2) * 0.012 * m + breath * 0.0025) * size + quick * 0.03 * size * Math.sin(gait + 1) - s.sit * size * 0.47 - s.graze * size * 0.02, -s.sit * size * 0.02));
  set('hips', turn(pitch, 0.05 * Math.sin(gait) * m, 0.03 * Math.sin(gait) * m, q));
  set('spine', turn(0.05 * s.sit - quick * 0.1 * Math.sin(gait + 0.5), clamp(s.bend, -0.5, 0.5) * 0.4 - 0.04 * Math.sin(gait) * m, 0, q));
  set('chest', turn(0.16 * s.sit + breath * 0.008 + 0.03 * s.graze, clamp(s.bend, -0.5, 0.5) * 0.4 - 0.05 * Math.sin(gait) * m, 0, q));
  const down = s.graze, lx = s.lookX, ly = s.lookY, nod = Math.sin(gait * 2 + 0.6) * 0.035 * m, chew = down * Math.sin(t * 7 + s.beat) * 0.03;
  const level = -pitch * 0.8 - 0.2 * s.sit;
  if (has('neck2')) {
    set('neck', turn(level * 0.5 + down * 1.22 + nod - ly * 0.2 + quick * 0.25, lx * 0.35, 0, q));
    set('neck2', turn(level * 0.3 + down * 0.62 - ly * 0.3 + quick * 0.1, lx * 0.35, 0, q));
    set('head', turn(level * 0.2 + down * 0.1 + chew - nod - ly * 0.5 - quick * 0.3, lx * 0.4, s.cock, q));
  } else {
    const deep = K === KINDS.mossback ? 0.62 : 1.0;
    set('neck', turn(level * 0.5 + down * deep + nod - ly * 0.4 + quick * 0.18, lx * 0.45, 0, q));
    set('head', turn(level * 0.5 + down * 0.35 + chew - nod - ly * 0.6 - quick * 0.18, lx * 0.55, s.cock, q));
  }
  for (const [n, w] of [['earL', 1], ['earR', -1]]) { const flick = s.flick[w > 0 ? 0 : 1], soft = K === KINDS.mossback ? 0.5 : 1; set(n, turn(0.1 * s.joy - 0.35 * quick * soft + flick * 0.25, w * (0.12 * s.joy + 0.45 * flick) * soft, w * (-0.08 * s.joy - 0.12 * quick) * soft + (K === KINDS.mossback ? w * 0.09 * Math.sin(gait) * m : 0), q)); }
  for (let k = 1; k < 5; k++) if (has(`tail${k}`)) { const wag = mix(0.13, 0.42, s.joy) * Math.sin(t * mix(1.3, 7.5, s.joy) - k * 0.75 + s.beat) * (K === KINDS.lanterntail ? 1 : 0.5); set(`tail${k}`, turn(K === KINDS.lanterntail ? (k === 1 ? 0.28 + s.sit * 0.95 - quick * 0.3 : 0.06 * Math.sin(t * 1.1 - k) - s.sit * 0.2 - 0.04) : 0.05 * Math.sin(t * 1.4 - k), wag - s.bend * 0.25 + s.sit * 0.22, 0, q)); }
  poseLegs(s, B, t, ground);
}
function birdPose(s, B, t) {
  const { set, rest, bone } = B, hop = s.float ? 0 : Math.abs(Math.sin(s.phase * Math.PI)) * smooth(0.02, 0.2, s.v), paddle = s.float ? smooth(0, 0.2, s.v) : 0;
  s.phase += s.v * 7 * s.dt;
  bone.body.position.copy(rest.body).add(a.set(0, hop * 0.05 + (s.float ? Math.sin(t * 1.6 + s.beat) * 0.007 : 0), 0));
  set('body', turn((s.float ? 0.05 * Math.sin(t * 1.3 + s.beat) : 0) + s.graze * 0.75 - hop * 0.1, 0, (s.float ? 0.05 : 0.09 * s.ruffle) * Math.sin(t * (s.float ? 1.1 : 21) + s.beat), q));
  set('head', turn(-s.graze * 0.1 - s.lookY * 0.7 + Math.sin(s.phase * TAU) * 0.06, s.lookX, s.cock, q));
  const flap = Math.max(s.ruffle, hop * 0.5); for (const w of [1, -1]) set(w > 0 ? 'wingL' : 'wingR', turn(0, 0, w * (0.1 * flap + flap * 0.9 * Math.abs(Math.sin(t * 16))), q));
  set('tail1', turn(0.1 * Math.sin(t * 2.1 + s.beat), 0.35 * s.ruffle * Math.sin(t * 24), 0, q));
  for (const w of [1, -1]) set(w > 0 ? 'footL' : 'footR', turn(w * Math.sin(s.phase * TAU) * 0.6 * (paddle || smooth(0.02, 0.2, s.v)), 0, 0, q));
}

// -- who lives where --------------------------------------------------------------------------------------

const HOMES = [ // kind, x, z, height, how far they roam, how big
  ['lanterntail', 'pad', null, 0, 9, 1], ['lanterntail', 33, 88, 3, 12, 0.94], ['lanterntail', 82, -44, 3, 11, 1.03], ['lanterntail', -88, 34, 3, 11, 0.98],
  ['mossback', 18, 32, 3, 13, 1], ['mossback', 24, 26, 3, 11, 0.62], ['mossback', -78, -26, 3, 14, 1.08],
  ['reedstag', -58, 2, 3, 16, 1], ['reedstag', -64, -4, 3, 15, 0.86], ['reedstag', 66, -74, 3, 14, 1.04],
  ['pufflet', 1, 6, 0, 8, 1, 'float'], ['pufflet', -3, 10, 0, 8, 0.9, 'float'], ['pufflet', 3, 0, 0, 8, 1.05, 'float'], ['pufflet', 60, 90, 0, 7, 1, 'float'], ['pufflet', 57, 95, 0, 7, 0.88, 'float'],
  ['pufflet', 36, -100, 0, 9, 1, 'float'], ['pufflet', 31, -96, 0, 9, 0.92, 'float'],
  ['pufflet', 0.3, 1.42, 0, 0, 1, 'boat', 3], ['pufflet', -0.36, 1.42, 0, 0, 0.9, 'boat', 3], ['pufflet', 0.05, 0.05, 0, 0, 1.02, 'boat', 5],
];
const HELLO = { lanterntail: 'A lanterntail! It would like to come along.', mossback: 'A mossback, carrying its garden to better grass.', reedstag: 'A reedstag. Stand still, and it may come closer.', pufflet: 'Pufflets, out on the water.' };

const UP = vec(0, 1, 0);
/** Little flowers that spring up behind a ridden mossback, and fold away again. */
function footprints(scene, fine) {
  const N = fine ? 70 : 36, LAST = 26, kit = new Kit(61), rnd = random(88);
  for (let k = 0; k < 7; k++) { const a = k / 7 * TAU + rnd() * 0.5, l = 0.1 + rnd() * 0.1; blade(kit, vec(Math.cos(a) * 0.02, 0, Math.sin(a) * 0.02), vec(Math.cos(a) * l, l * (0.7 + rnd() * 0.5), Math.sin(a) * l), 0.016, vec(0, 1, 0), { sag: 0.2, across: 2, along: 4, colour: LEAVES[k % 3] }); }
  for (let k = 0; k < 4; k++) {
    const a = k / 4 * TAU + 0.6 + rnd(), r = 0.05 + rnd() * 0.09, h = 0.13 + rnd() * 0.12, head = vec(Math.cos(a) * r, h, Math.sin(a) * r), c = [[1, 1, 1], [0.9, 0.95, 1], [1, 0.9, 0.95], [1, 1, 0.9]][k], w = 0.032 + rnd() * 0.016;
    kit.pole([vec(head.x * 0.3, 0, head.z * 0.3), head], 0.0035, 4, LEAVES[1]);
    for (let j = 0; j < 5; j++) { const b = j / 5 * TAU + a; blade(kit, head, head.clone().add(vec(Math.cos(b) * w * 1.5, w * 0.35, Math.sin(b) * w * 1.5)), w * 0.62, vec(0, 1, 0), { across: 2, along: 3, colour: c.map(v => v * 0.99 + 2) }); } // over 2: takes its own colour
    kit.add(bulb(w * 0.34, 6, 5), new THREE.Matrix4().makeTranslation(head.x, head.y + 0.006, head.z), [0.85, 0.55, 0.06]);
  }
  const material = patch(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.6 }), 'footprint', shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 bloom; uniform float uTime; varying float vLit;')
      .replace('#include <color_vertex>', '#include <color_vertex>\n{ vec3 hue = .5 + .5 * cos(6.283 * (bloom.y + vec3(0., .36, .62))); vLit = step(1.5, vColor.r); if (vLit > .5) vColor.rgb = mix(vec3(1.), hue, .72) * (vColor.rgb - 2.); }')
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n{ float age = uTime - bloom.x, up = smoothstep(0., .9, age), open = up * (1. + .25 * sin(min(age, 1.6) * 6.) * exp(-age * 2.)) * smoothstep(${LAST}., ${LAST - 5}., age); transformed *= open * bloom.z; transformed.x += transformed.y * .12 * sin(uTime * 1.6 + bloom.y * 20.); }`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vLit; uniform float uDusk, uNight;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * vLit * (.12 + .55 * uDusk + 1.2 * uNight);');
  });
  const mesh = new THREE.InstancedMesh(kit.geometry(), material, N), bloom = new THREE.InstancedBufferAttribute(new Float32Array(N * 4).fill(-1e3), 4).setUsage(THREE.DynamicDrawUsage), m = new THREE.Matrix4(), e = new THREE.Euler();
  mesh.geometry.setAttribute('bloom', bloom); mesh.frustumCulled = false; mesh.visible = false; mesh.receiveShadow = true;
  scene.add(mesh);
  let at = 0, gone = 0, side = 1, last = -1e3;
  return {
    walk(s, dt) {
      if ((gone += s.v * dt) < 0.42) return;
      gone = 0; side = -side; last = time.value;
      for (let j = 0; j < 2; j++) {
        const o = side * (0.3 + rnd() * 0.28) * s.size, b = (-0.7 + rnd() * 0.5) * s.size, x = s.x + Math.cos(s.yaw) * o + Math.sin(s.yaw) * b, z = s.z - Math.sin(s.yaw) * o + Math.cos(s.yaw) * b, f = footing(x, z, s.y + 0.3);
        if (f.wood || f.y < 0.12) continue;
        m.makeRotationFromEuler(e.set(0, rnd() * TAU, 0)).setPosition(x, f.y - 0.01, z); mesh.setMatrixAt(at, m); bloom.setXYZW(at, time.value + j * 0.15, rnd(), 0.75 + rnd() * 0.75, 0); at = (at + 1) % N;
      }
      mesh.instanceMatrix.needsUpdate = bloom.needsUpdate = true;
    },
    update() { mesh.visible = time.value - last < LAST + 1; },
  };
}

export function addAnimals(scene, kinds, quality, spots) {
  const fine = quality.town === 1, shells = fine ? 14 : 5, glow = { thick: { value: 1 } }, rnd = random(9090), all = [], bodies = [], met = new Set();
  const dark = patch(new THREE.MeshStandardMaterial({ color: 0x0b0808, roughness: 0.28 }), 'animal-nose', () => {}), beak = patch(new THREE.MeshStandardMaterial({ color: 0xd9822b, roughness: 0.45 }), 'animal-beak', () => {});
  const leafy = patch(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.6 }), 'animal-garden', () => {}), light = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false });
  byHour(k => light.color.setScalar(1 + 1.6 * k));
  const mats = {}, made = {};
  for (const name in KINDS) {
    const kind = kinds[name], rest = Object.fromEntries(kind.bones.map(([n, , at]) => [n, at]));
    mats[name] = furry(name, glow);
    const noses = kind.extras.nose.map(({ at, r, bone }) => name === 'pufflet' ? { at, bone, g: new THREE.ConeGeometry(r, r * 2.4, 10).rotateX(Math.PI / 2).scale(1.15, 0.72, 1).translate(0, 0, r * 0.7), m: beak } : { at, bone, g: bulb(r, 14, 10).scale(name === 'mossback' ? 0.8 : 1.25, name === 'mossback' ? 1.1 : 0.85, 0.9), m: dark });
    const wear = [];
    if (name === 'reedstag') { const [horn, buds] = antlers(), up = new THREE.Matrix4().makeTranslation(0, 1.745 - rest.head[1], 0.66 - rest.head[2]); wear.push([horn.applyMatrix4(up), leafy, 'head', true], [buds.applyMatrix4(up), light, 'head', false]); }
    if (name === 'mossback') { const [leaf, caps] = garden(kind.extras.garden, fine), back = new THREE.Matrix4().makeTranslation(...rest.spine.map(v => -v)); wear.push([leaf.applyMatrix4(back), leafy, 'spine', fine], [caps.applyMatrix4(back), light, 'spine', false]); }
    if (name === 'lanterntail') { // the line of its mouth
      const line = new Kit(1), at = rest.head; for (const s of [-1, 1]) line.pole([vec(0, 0.572, 0.494), vec(s * 0.006, 0.562, 0.49), vec(s * 0.018, 0.558, 0.474), vec(s * 0.031, 0.563, 0.448), vec(s * 0.04, 0.573, 0.42)].map(p => p.sub(v3(at))), [0.002, 0.0026, 0.0026, 0.0022, 0.001], 5, [0.012, 0.008, 0.008]); wear.push([line.geometry(), leafy, 'head', false]);
    }
    made[name] = { noses, wear };
  }

  /** Room for an animal of this width here? */
  const free = (s, x, z) => {
    if (s.how === 'float') return heightAt(x, z) < -0.45 && !boats.some(o => { const [l, f] = inBoat(o, x, z); return Math.abs(l) < 1.6 && Math.abs(f) < 3.7; }) && pierAt(x, z, 0.4) === null && z > -118;
    const f = footing(x, z, s.y), r = s.K.r * s.size;
    if (Math.abs(f.y - s.y) > 0.75) return false;
    if (f.deck) { if (deckAt(x, z, s.y + 0.6, 0.35) < s.y - 0.6) return false; } else if (f.y < 0.3 && !f.wood || slopeAt(x, z) > 0.75) return false;
    return !solidsNear(x, z, s.y + 0.4).some(o => Math.hypot(o.x - x, o.z - z) < o.r + r + 0.12);
  };
  for (const [name, hx, hz, hy, roam, size, how, boat] of HOMES) {
    const home = spots[hx] || { x: hx, z: hz, y: hy }, s = { name, K: KINDS[name], size, how, boat, roam, home: { ...home }, x: home.x, z: home.z, y: how === 'float' ? 0 : home.y, yaw: rnd() * TAU, v: 0, want: 0, spin: 0, bend: 0, phase: rnd(), sit: 0, graze: 0, lookX: 0, lookY: 0, cock: 0, joy: 0, ruffle: 0, tilt: 0, flick: [0, 0], beat: rnd() * TAU, wait: rnd() * 5, blink: rnd() * 4, mode: 'rest', goal: null, dt: 0.016, fond: 0, still: 0, float: how === 'float' };
    if (how !== 'boat') { if (how !== 'float') s.y = footing(s.x, s.z, s.y + 0.5).y; let best = null; for (let k = 0; k < 90 && !best; k++) { const r = k * 0.16, w = k * 2.4, x = home.x + Math.cos(w) * r, z = home.z + Math.sin(w) * r, y = how === 'float' ? 0 : footing(x, z, home.y + 1).y; s.y = y; if (free(s, x, z)) best = { x, z, y }; } if (!best) { console.warn('no room for', name); continue; } Object.assign(s, best); Object.assign(s.home, best); }
    const B = s.body = body(name, kinds[name], mats[name], shells, made[name]);
    B.group.scale.setScalar(size);
    scene.add(B.group);
    all.push(s);
    if (s.K.r > 0.3) { const spread = name === 'mossback' ? [0.55, -0.35] : [0]; for (const l of spread) bodies.push({ s, l: l * size, at: vec(), r: (name === 'mossback' ? 0.52 : 0.3) * size }); }
  }

  const crumbs = [], trail = footprints(scene, fine);
  let clock = 0;

  // Riding: whoever climbs on a mossback's shoulders is carried, and says where to.
  const act = { L: [38, 16, 52, 0], R: [34, 14, 58, 0], sit: 0, bow: 0, astride: 0, seat: 0.62 }, from = vec(), seat = vec(), lean = new THREE.Vector3(), ride = { on: null, act, t: 0, far: 0, back: 0, left: 0, told: false, taught: 0, off: 0 };
  const seatOf = (s, out) => { // on its shoulders, as they were a moment ago
    const B = s.body, w = B.world.spine; if (!w) return out.set(s.x, s.y + 1.4 * s.size, s.z);
    out.copy(SEAT).applyQuaternion(w.q).add(w.p).multiplyScalar(s.size).applyAxisAngle(UP, s.yaw); out.x += s.x; out.y += s.y; out.z += s.z; return out;
  };
  const passable = (s, x, z) => { // it wades and swims, but does not climb
    if (Math.max(Math.abs(x), Math.abs(z)) > 168) return false;
    const f = footing(x, z, s.y), land = heightAt(x, z), deep = land < -0.4;
    if (f.deck || (f.wood && land < 0.5) || Math.abs(Math.max(f.y, -0.72 * s.size) - s.y) > 0.8) return false;
    if (deep && (z < -119 || boats.some(o => { const [l, f] = inBoat(o, x, z); return Math.abs(l) < 1.9 && Math.abs(f) < 4; }) || pierAt(x, z, 0.6) !== null)) return false;
    if (!deep && slopeAt(x, z) > 1.1) return false;
    if (bodies.some(o => o.s !== s && Math.hypot(o.at.x - x, o.at.z - z) < o.r + 0.6 && Math.abs(o.at.y - s.y) < 2)) return false;
    if (deckAt(x, z, s.y + 3.1) > s.y + 0.5) return false; // she would strike her head
    return !solidsNear(x, z, s.y + 0.6).some(o => Math.hypot(o.x - x, o.z - z) < o.r + 0.5 * s.size) && !bump(x, s.y + 0.4, z, barkNear(x, z, 4), 0.4);
  };
  function carry(dt, input, p, look, { say, call, tread } = {}) {
    if (ride.back) { look.far += (ride.back - look.far) * (1 - Math.exp(-2 * dt)); if (Math.abs(ride.back - look.far) < 0.05) ride.back = 0; }
    ride.left -= dt;
    const s = ride.on;
    if (!s) {
      act.astride = Math.max(0, act.astride - dt * 4);
      const close = ride.left < 0 && p.grounded && p.at.y < 25 && all.find(o => o.name === 'mossback' && o.size > 0.8 && Math.abs(o.y - p.at.y) < 1 && Math.hypot(o.x + Math.sin(o.yaw) * 0.25 - p.at.x, o.z + Math.cos(o.yaw) * 0.25 - p.at.z) < 1.75);
      if (close && !ride.told) { ride.told = true; say?.('It lowers its shoulder. Jump up, and it carries you.'); }
      if (!close || !input.jump) return false;
      input.jump = false;
      Object.assign(ride, { on: close, t: 0, far: look.far, back: 0 }); from.copy(p.at); close.ridden = true; close.mode = 'rest'; close.graze = 0; call?.(2.1); p.grounded = true; p.rise = 0;
      return true;
    }
    ride.t += dt;
    const push = Math.min(1, Math.hypot(input.x, input.y)), k = n => 1 - Math.exp(-n * dt), settled = smooth(0, 0.55, ride.t), swims = heightAt(s.x, s.z) < -0.72 * s.size;
    s.dt = Math.min(dt, 0.05);
    let turn = 0, want = 0;
    if (push > 0.08 && settled === 1) {
      const way = Math.atan2(Math.sin(look.yaw) * input.y - Math.cos(look.yaw) * input.x, Math.cos(look.yaw) * input.y + Math.sin(look.yaw) * input.x), off = near(way - s.yaw), fast = input.run || (input.touch && push > 0.8);
      turn = clamp(off * 2, -1, 1) * mix(1.15, 0.8, smooth(1, 3, s.v)); want = (fast ? 3.3 : 1.55) * (swims ? 0.5 : 1) * mix(0.25, 1, smooth(1.9, 0.5, Math.abs(off)));
    }
    if (s.v > 0.2) { // it minds its own way round trees
      const room = 0.9 + s.v * 0.55, ok = o => passable(s, s.x + Math.sin(s.yaw + o) * room, s.z + Math.cos(s.yaw + o) * room);
      if (!ok(0)) { const o = [0.4, -0.4, 0.8, -0.8, 1.3, -1.3].find(o => ok(o * (s.hand || 1))); if (o) { s.hand = Math.sign(o) * (s.hand || 1); turn = s.hand * 1.2; want = Math.min(want, 1.3); } else want = Math.min(want, 0.6); }
    }
    s.v += (want - s.v) * k(want > s.v ? 1.5 : 2.2); if (s.v < 0.01) s.v = 0;
    s.spin += (turn - s.spin) * k(4.5); s.bend += (clamp(s.spin * 0.6, -0.6, 0.6) - s.bend) * k(5); s.yaw += s.spin * dt;
    const x = s.x + Math.sin(s.yaw) * s.v * dt, z = s.z + Math.cos(s.yaw) * s.v * dt;
    if (passable(s, x, z) || !passable(s, s.x, s.z)) { s.x = x; s.z = z; } else if (passable(s, x, s.z)) s.x = x; else if (passable(s, s.x, z)) s.z = z; else s.v *= Math.exp(-6 * dt);
    const floor = Math.max(footing(s.x, s.z, s.y + 0.3).y, -0.72 * s.size + 0.03 * Math.sin(clock * 1.7)); s.y += (floor - s.y) * k(9);
    if (heightAt(s.x, s.z) < -0.3) { wakes.value[12].set(s.x, s.z, Math.sin(s.yaw), Math.cos(s.yaw)); wakes.value[13].set(s.v * 0.8, 0, 1.1, 0); ride.wet = true; } else if (ride.wet) { wakes.value[12].set(1e4, 1e4, 0, 1); ride.wet = false; }
    s.home.x = s.x; s.home.z = s.z; s.home.y = s.y; // wherever she leaves it, there it will graze
    seatOf(s, seat); seat.y -= act.seat;
    p.at.lerpVectors(from, seat, settled); p.at.y += Math.sin(Math.PI * settled) * 0.55 * (settled < 1 ? 1 : 0);
    p.yaw += near(s.yaw - p.yaw) * (settled < 1 ? k(7) : 1); p.v.set(0, 0, 0); p.turn = s.spin; p.spin = 0; p.grounded = true; p.rise = 0;
    act.astride = smooth(0.12, 0.5, ride.t); const hold = smooth(0.2, 0.7, ride.t), sway = Math.sin(s.phase * TAU) * smooth(0.1, 1.2, s.v); act.L[3] = act.R[3] = hold; act.L[0] = 31 + 5 * sway; act.R[0] = 29 + 5 * sway; act.L[2] = 24 - 7 * sway; act.R[2] = 27 - 7 * sway;
    if (input.lookX || input.lookY) ride.idle = 0; else ride.idle = (ride.idle ?? 9) + dt;
    if (ride.idle > 1.4 && s.v > 0.4) look.yaw += near(s.yaw - look.yaw) * k(0.7) * clamp(input.y + 0.3, 0, 1);
    look.far += (Math.max(5.2, ride.far) - look.far) * k(1.4);
    if (!ride.taught && ride.t > 1.6) { ride.taught = 1; say?.('Flowers wake where it walks. Jump to climb down.'); }
    if (s.v > 0.25 && !swims) trail.walk(s, dt);
    const beat = Math.floor(s.phase * 4); if (beat !== ride.beat) { ride.beat = beat; if (s.v > 0.2) tread?.(s.size, heightAt(s.x, s.z) < 0.05); }
    if (input.jump && ride.t > 0.9) { // down on whichever side is open
      input.jump = false;
      const side = [1.35, -1.35].map(l => ({ l, x: s.x + Math.cos(s.yaw) * l, z: s.z - Math.sin(s.yaw) * l })).find(o => heightAt(o.x, o.z) > -0.8 && !solidsNear(o.x, o.z, s.y + 0.8).some(q => Math.hypot(q.x - o.x, q.z - o.z) < q.r + 0.3));
      if (side) { ride.on = null; s.ridden = false; s.wait = 6; ride.left = 0.8; ride.back = ride.far; act.L[3] = act.R[3] = 0; p.v.set(Math.cos(s.yaw) * Math.sign(side.l) * 2.4, 0, -Math.sin(s.yaw) * Math.sign(side.l) * 2.4); p.rise = 1.6; p.grounded = false; p.at.x += (side.x - s.x) * 0.45; p.at.z += (side.z - s.z) * 0.45; call?.(1.7); return false; }
    }
    return true;
  }
  const goTo = (s, x, z, dt, speed) => { // walk there, round whatever is in the way
    const want = Math.atan2(x - s.x, z - s.z), room = 0.35 + s.K.r * s.size + s.v * 0.4;
    let way = null;
    for (const o of [0, 0.45, -0.45, 0.9, -0.9, 1.4, -1.4, 2, -2]) { const w = want + o * (s.hand || 1); if (free(s, s.x + Math.sin(w) * room, s.z + Math.cos(w) * room)) { way = w; if (o) s.hand = Math.sign(o) * (s.hand || 1); break; } }
    if (way === null) { s.want = 0; s.stuck = (s.stuck || 0) + dt; return; }
    const off = near(way - s.yaw);
    s.turn = clamp(off * 2.6, -1, 1) * (s.name === 'mossback' ? 0.6 : 2.4);
    s.want = speed * (Math.abs(off) > 1.2 ? 0.15 : Math.cos(off * 0.8));
  };
  const face = (s, yaw) => { const off = near(yaw - s.yaw); s.turn = Math.abs(off) > 0.25 ? clamp(off * 2, -1, 1) * (s.name === 'mossback' ? 0.35 : 1.7) : 0; };
  const newGoal = s => { for (let k = 0; k < 12; k++) { const w = Math.random() * TAU, r = s.roam * Math.sqrt(Math.random()), x = s.home.x + Math.cos(w) * r, z = s.home.z + Math.sin(w) * r; if (free(s, x, z)) return { x, z }; } return null; };

  function think(s, dt, player, calm, say, call) {
    const P = player.at, d = Math.hypot(P.x - s.x, P.z - s.z), level = Math.abs(P.y - s.y) < 2.5, to = Math.atan2(P.x - s.x, P.z - s.z);
    s.turn = 0; s.want = 0; s.wait -= dt;
    let sit = 0, graze = 0, joy = 0, look = d < (s.name === 'mossback' ? 7 : 14) && level;
    if (say && level && d < (s.name === 'lanterntail' ? 5 : s.name === 'pufflet' ? 9 : 10) && !met.has(s.name)) { met.add(s.name); say(HELLO[s.name]); }
    const wander = () => {
      if (s.mode === 'go') { if (!s.goal || Math.hypot(s.goal.x - s.x, s.goal.z - s.z) < 0.5 || s.wait < -12 || s.stuck > 1.5) { s.mode = 'rest'; s.wait = 3 + Math.random() * 8; s.stuck = 0; s.idle = Math.random(); } else goTo(s, s.goal.x, s.goal.z, dt, s.K.walk); }
      else { if (s.wait < 0) { s.goal = newGoal(s); s.mode = s.goal ? 'go' : 'rest'; s.wait = s.goal ? 14 : 3; } if (s.name === 'lanterntail') sit = s.idle > 0.4 ? 1 : 0; else graze = s.idle > 0.22 && s.wait > 0.8 ? 1 : 0; }
    };
    if (s.name === 'lanterntail') {
      if (s.fond <= 0 && level && d < 11 && s.rest !== false) { s.fond = 100; call?.(s.size); }
      if (s.fond > 0) {
        s.fond -= dt;
        joy = smooth(9, 2, d);
        if (!level || d > 26) s.lost = (s.lost || 0) + dt; else s.lost = 0;
        if (s.lost > 9) { s.fond = 0; s.lost = 0; }
        const pace = clamp((d - 1.5) * 1.15, 0, s.K.run);
        if (d > (s.near ? 2.7 : 1.65)) { // along the way she came, so that it finds the bridges
          s.near = false;
          let target = P, best = 1e9; if (d > 5) for (let i = 0; i < crumbs.length; i++) { const p = crumbs[i], far = Math.hypot(p.x - s.x, p.z - s.z) + Math.abs(p.y - s.y) * 2; if (far < best) { best = far; target = crumbs[Math.min(crumbs.length - 1, i + 2)]; } }
          goTo(s, target.x, target.z, dt, Math.max(0.5, pace));
        } else { s.near = true; face(s, to); s.sat = calm > 0.7 ? (s.sat || 0) + dt : 0; sit = s.sat > 0.4 ? 1 : 0; if (s.sat > 1 && s.sat - dt <= 1) call?.(s.size * 1.1); if (d < 0.75) { sit = 0; goTo(s, s.x * 2 - P.x, s.z * 2 - P.z, dt, 0.7); } }
        if (s.fond <= 0) { s.rest = false; s.wait = 0; s.mode = 'rest'; }
      } else { wander(); if (d > 24) s.rest = true; }
    } else if (s.name === 'reedstag') {
      if (level && d < 4.2 && calm < 0.6) { const away = to + Math.PI; goTo(s, s.x + Math.sin(away) * 5, s.z + Math.cos(away) * 5, dt, d < 2.6 && player.speed > 2 ? s.K.run * 0.7 : 1.5); s.wait = 4; }
      else if (level && d < 13 && calm > 4) { joy = 0.5; if (d > 2.1) goTo(s, P.x, P.z, dt, 0.6); else { face(s, to); } } // patience is rewarded
      else if (level && d < 9) { face(s, to); s.wait = Math.max(s.wait, 1.5); }
      else wander();
      if (graze) look = false;
    } else if (s.name === 'mossback') { wander(); if (graze && !(d < 3.4)) look = false; else if (d < 3.4 && level) { graze = 0; if (s.mode === 'rest') joy = 0.4; } }
    else if (s.how === 'boat') { if (s.wait < 0) { s.wait = 3 + Math.random() * 7; s.ruffle = Math.random() < 0.4 ? 1 : s.ruffle; } }
    else {
      if (d < 3 && Math.abs(P.y - s.y) < 2) { const away = to + Math.PI; goTo(s, s.x + Math.sin(away) * 3, s.z + Math.cos(away) * 3, dt, s.K.run); }
      else { wander(); if (graze) { graze = s.wait % 4 < 1.1 && s.idle > 0.6 ? 1 : 0; } if (s.idle > 0.85 && s.wait < 2 && s.wait > 1.6) s.ruffle = 1; }
    }
    // Where it looks: at her, or here and there.
    if (!look) { if ((s.gazeIn = (s.gazeIn || 0) - dt) < 0) { s.gazeIn = 1.5 + Math.random() * 4; s.gx = (Math.random() - 0.5) * 1.3; s.gy = (Math.random() - 0.4) * 0.4; } }
    if (s.ridden) { sit = graze = 0; look = false; joy = 0.35; }
    const eyeY = s.y + (s.body.rest.head.y - s.sit * s.K.legs * 0.1 || 0.27) * s.size, lx = look ? clamp(near(to - s.yaw), -1.25, 1.25) * (Math.abs(near(to - s.yaw)) > 2.2 ? 0 : 1) : graze ? 0 : s.gx || 0, ly = look ? clamp(Math.atan2(P.y + 1.45 - eyeY, d), -0.5, s.name === 'lanterntail' ? 0.42 : 0.8) : graze ? 0 : s.gy || 0, k = n => 1 - Math.exp(-n * dt);
    s.lookX += (lx - s.lookX) * k(4); s.lookY += (ly - s.lookY) * k(4);
    if ((s.tip = (s.tip || 2) - dt) < 0) { s.tip = 2 + Math.random() * 5; s.cockTo = look && Math.random() < 0.6 ? (Math.random() < 0.5 ? -1 : 1) * 0.3 : 0; s.flick[Math.random() < 0.5 ? 0 : 1] = 1; }
    s.cock += ((s.cockTo || 0) - s.cock) * k(5); s.flick[0] *= Math.exp(-7 * dt); s.flick[1] *= Math.exp(-7 * dt); s.ruffle *= Math.exp(-1.3 * dt); if (s.ruffle < 0.05) s.ruffle = 0;
    s.sit += (sit * (s.v < 0.12 ? 1 : 0) - s.sit) * k(3.6); s.graze += (graze - s.graze) * k(s.name === 'pufflet' ? 5 : 1.7); s.joy += (joy - s.joy) * k(2);
    if (s.ridden) return;
    s.v += (s.want * (1 - smooth(0.05, 0.4, s.sit)) - s.v) * k(s.name === 'mossback' ? 1.6 : 4); if (s.v < 0.004) s.v = 0;
    s.spin += (s.turn - s.spin) * k(6); s.bend += (clamp(s.spin * 0.5, -0.6, 0.6) - s.bend) * k(5);
    s.yaw += s.spin * dt;
    const x = s.x + Math.sin(s.yaw) * s.v * dt, z = s.z + Math.cos(s.yaw) * s.v * dt;
    if (s.v && (free(s, x, z) || !free(s, s.x, s.z))) { s.x = x; s.z = z; s.stuck = 0; } else if (s.v) { s.v *= 0.8; s.stuck = (s.stuck || 0) + dt; }
    if (!s.float) { const y = footing(s.x, s.z, s.y + 0.3).y; s.y += (y - s.y) * k(12); }
    if (s.name === 'lanterntail' && s.fond <= 0 && Math.hypot(s.x - s.home.x, s.z - s.home.z) + Math.abs(s.y - s.home.y) > s.roam * 2 && d > 40) Object.assign(s, { x: s.home.x, y: s.home.y, z: s.home.z }); // home again, unseen
  }

  return {
    bodies, all, ride, carry,
    update(dt, player, camera, { say, call } = {}) {
      clock += dt; trail.update(camera);
      const P = player.at, last = crumbs.at(-1), speed = Math.hypot(player.v.x, player.v.z);
      player.speed = speed;
      this.calm = speed < 0.15 ? (this.calm || 0) + dt : 0;
      if (!last || Math.hypot(P.x - last.x, P.z - last.z, P.y - last.y) > 0.8) { crumbs.push(P.clone()); if (crumbs.length > 60) crumbs.shift(); }
      for (const s of all) {
        const { group, fur, skin, shade, eyes } = s.body;
        if (!s.ridden) s.dt = Math.min(dt, 0.05);
        const far = Math.hypot(camera.position.x - s.x, camera.position.z - s.z, (camera.position.y - s.y)), shown = far < s.K.sees * (fine ? 1 : 0.7);
        group.visible = shown;
        if (!shown && s.fond <= 0 && s.how !== 'boat') continue;
        if (s.how === 'boat') { const o = boats[s.boat]; if (!o) continue; [s.x, s.z] = fromBoat(o, s.home.x, s.home.z); s.y = o.y + 0.52; s.lean ??= rnd() * 2 - 1; const yaw = s.yaw - (s.was ?? o.yaw) + o.yaw; think(s, s.dt, player, this.calm, null, null); [s.x, s.z] = fromBoat(o, s.home.x, s.home.z); s.y = o.y + 0.52; s.yaw = yaw + near(o.yaw + s.lean * 1.3 - yaw) * 0.02; s.was = o.yaw; s.v = 0; }
        else think(s, s.dt, player, this.calm, say, call);
        if (!shown) continue;
        group.position.set(s.x, s.float ? -0.105 * s.size : s.y, s.z);
        group.rotation.y = s.yaw;
        pose(s, s.body, clock, (x, z) => { const f = footing(x, z, s.y + 0.3).y; return Math.abs(f - s.y) < 0.6 ? f : s.y; });
        const thick = smooth(fine ? 15 : 8, fine ? 7 : 4, far * s.K.fine);
        fur.instanceCount = Math.max(1, Math.round(shells * thick));
        skin.onBeforeRender = () => { glow.thick.value = thick; };
        shade.visible = far < 40;
        if ((s.blink -= dt) < 0) s.blink = 2 + Math.random() * 5;
        const shut = Math.max(smooth(0.16, 0.08, Math.abs(s.blink - 0.1)), s.joy * 0.28 + s.sit * 0.08); for (const eye of eyes) { eye.visible = far < 30; eye.lid.rotation.x = mix(-0.62, 1.5, shut); }
      }
      for (const o of bodies) o.at.set(o.s.x + Math.sin(o.s.yaw) * o.l, o.s.y, o.s.z + Math.cos(o.s.yaw) * o.l);
    },
  };
}
