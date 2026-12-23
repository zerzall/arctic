// The hole that breathes: a shaft of light inside one of the town's trees, which lifts whoever steps into it.
// Up through the wood, past a room somebody has painted, and out above the clouds, to a nest with nobody in it.
import * as THREE from 'three';
import { addSolid, clamp, mix, noise, random, smooth } from './world.js';
import { HAZE_GLSL, NOISE_GLSL, SUN, cloudFire, cloudLight, cloudShade, dusk, hour, patch, time } from './shading.js';
import { RISE } from './old.js';
import { LIFT, TREES, mastRadius } from './decks.js';
import { cutsOf, foliage, glowTexture } from './forest.js';
import { roomLamps } from './rooms.js';
import { addPool } from './light.js';
import { Kit, vec } from './kit.js';
import { CYAN, GOLD, Nook, VIOLET, nookMaterials, passage } from './nook.js';
import { crystals, mushroom, shelf } from './ancients.js';

const TAU = Math.PI * 2, { x: X, z: Z, foot: FOOT, mid: MID, tip: TIP, top: TOP } = RISE;
const DARK = [0.62, 0.48, 0.36], PALE = [1.6, 1.3, 0.96], ROSE = [1, 0.42, 0.55], WARM = [1.05, 0.78, 0.56];
const polar = (a, r, y) => vec(X + Math.cos(a) * r, y, Z + Math.sin(a) * r);
/** The colour of the light on the way up. */
const hue = y => {
  const stops = [[FOOT, GOLD], [80, CYAN], [130, CYAN], [MID, GOLD], [175, VIOLET], [260, [0.3, 0.45, 1]], [330, ROSE], [TIP, GOLD], [TOP, [1, 0.8, 0.5]]];
  let i = 1;
  while (i < stops.length - 1 && y > stops[i][0]) i++;
  const [a, c] = stops[i - 1], [b, d] = stops[i], k = clamp((y - a) / (b - a));
  return c.map((v, j) => mix(v, d[j], k));
};

/** Lines drawn on a wall as thin bands of light. points: [angle, height] or anything `at` understands. */
function draw(kit, at, points, wide, colour) {
  const p = points.map(q => at(...q)), out = vec(), side = vec();
  for (let i = 1; i < p.length; i++) {
    const a = p[i - 1], b = p[i], way = vec().subVectors(b, a), long = way.length();
    if (long < 1e-4) continue;
    out.set(X - a.x, 0, Z - a.z).normalize();
    side.crossVectors(way.divideScalar(long), out).normalize().multiplyScalar(wide / 2);
    const e = way.clone().multiplyScalar(wide * 0.3);
    kit.quad(a.clone().sub(side).sub(e), a.clone().add(side).sub(e), b.clone().add(side).add(e), b.clone().sub(side).add(e), [0, 0, 1, 1], colour);
  }
}
const arcOf = (x, y, r, from, to, n = 10, flat = 1) => Array.from({ length: n + 1 }, (_, i) => { const a = mix(from, to, i / n); return [x + Math.cos(a) * r, y + Math.sin(a) * r * flat]; });
/** A sign of a script nobody can read, one unit high, round its own middle. */
function sign(rnd) {
  const lines = [], node = () => [(Math.floor(rnd() * 3) - 1) * 0.34, (Math.floor(rnd() * 3) - 1) * 0.5];
  if (rnd() < 0.6) { const [x, y] = node(), r = 0.16 + rnd() * 0.2, a = rnd() * TAU; lines.push(arcOf(x * 0.5, y * 0.6, r, a, a + 2.4 + rnd() * 3.9)); }
  if (rnd() < 0.75) lines.push([[0, -0.5], [0, 0.5]].map(([x, y]) => [x + (Math.floor(rnd() * 3) - 1) * 0.3, y]));
  for (let k = 0; k < 2; k++) { const a = node(), b = node(); if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 0.3) lines.push([a, b]); }
  if (rnd() < 0.5) { const [x, y] = node(); lines.push(arcOf(x, y, 0.045, 0, TAU, 5)); }
  return lines;
}

/** The creature whose nest it may be, as an outline: half of it, from the nose to the tail. */
const WING = [[0, 1], [0.12, 0.98], [0.3, 0.72], [0.75, 0.5], [1.35, 0.12], [1.9, -0.5], [1.4, -0.28], [0.9, -0.34], [0.45, -0.52], [0.16, -0.8], [0.05, -1.1], [0.02, -2.4]];

export function addRise(scene, tex, forest, quality) {
  const t = RISE.tree, fine = quality.town, nook = new Nook(t.seed, fine), bark = new Kit(12), high = new Nook(66, fine), runes = new Kit(1), { rnd } = nook;
  const near = { value: FOOT }, awake = { value: 0 }, close = { value: 0 }; // where she is in the shaft; how strongly it lifts; how near the eggs
  const wall = (a, y, off = 0.05) => polar(a, RISE.wide(y) - off, y);

  // The wood itself: one long wall, wider where there are rooms.
  const levels = [];
  for (let y = FOOT - 0.4; y < TIP + 2; y += y < FOOT + 9 || Math.abs(y - MID - 3.5) < 5.5 ? 0.8 : 2.4) levels.push(y);
  const cut = levels.findIndex(y => y > MID - 0.05);
  levels.splice(cut, 0, MID - 0.12, MID - 0.04);
  const girth = (a, y) => RISE.wide(y) * (1.02 + 0.07 * noise(Math.cos(a) * 3 + 5, Math.sin(a) * 3 + y * 0.32) + 0.05 * noise(Math.cos(a) * 8, Math.sin(a) * 8 + y * 0.15));
  nook.heart.sheet((u, v) => { const a = -u * TAU, y = levels[Math.round(v * (levels.length - 1))]; return polar(a, girth(a, y), y); }, 40, levels.length - 1, WARM, { uv: [7, (TIP - FOOT) / 3.4], tile: 1 });
  passage(nook, t, RISE.door, RISE.room, { bark, sill: true, lip: 0.46 });

  // The floors: dark boards laid in rings round the light.
  const floor = (kit, y, from, to, colour, board = 0.34) => {
    for (let r = from; r < to - 0.05; r += board) {
      const n = Math.max(10, Math.round(r * TAU / 1.5)), off = kit.shift;
      for (let k = 0; k < n; k++) { const a = off + k / n * TAU, b = off + (k + 0.985) / n * TAU, r1 = Math.min(to, r + board - 0.02); kit.plank(polar(b, r, y), polar(b, r1, y), polar(a, r1, y), polar(a, r, y), 0.09, nook.tone(colour, 0.45)); }
    }
  };
  floor(nook.timber, FOOT + 0.1, 1.5, RISE.room + 0.35, DARK);
  floor(nook.timber, MID, RISE.hole, RISE.den + 0.5, DARK);
  for (const [y, r] of [[FOOT + 0.1, 1.5], [MID, RISE.hole]]) nook.brass.pole(Array.from({ length: 40 }, (_, k) => polar(k / 40 * TAU, r, y)), 0.05, 6, [0.7, 0.46, 0.18], { closed: true });

  { // under the light, a well of brightness
    nook.glow.at.makeTranslation(X, 0, Z); nook.stone.at.makeTranslation(X, 0, Z);
    nook.stone.lathe([[1.6, FOOT - 0.1], [0.01, FOOT - 0.1]], 32, [0.03, 0.06, 0.07]);
    for (const [r, w] of [[1.42, 0.05], [1.1, 0.12], [0.72, 0.05], [0.4, 0.18]]) nook.glow.lathe([[r, FOOT - 0.07], [r - w, FOOT - 0.07]], 40, CYAN.map(v => v * 0.55));
    nook.glow.at.identity(); nook.stone.at.identity();
  }
  // Roots that climb round the walls all the way.
  for (let k = 0; k < 6; k++) {
    const from = k / 6 * TAU + 2.5, turn = (k % 2 ? 1 : -0.6) * (1.6 + k * 0.23), pts = [], radii = [];
    for (let y = FOOT + (k % 3) * 1.5 + 4.4; y < TIP + 3; y += 3) {
      if (Math.abs(y - MID - 3) < 3.6) { if (pts.length > 1) nook.rind.pole(pts.splice(0), radii.splice(0), 6, [0.95, 0.72, 0.52], { grain: 0.32 }); pts.length = radii.length = 0; continue; }
      const h = (y - FOOT) / 100;
      pts.push(wall(from + h * turn * 2.2 + 0.35 * Math.sin(y * 0.09 + k), y, 0.02));
      radii.push(0.12 + 0.13 * noise(y * 0.12, k * 7));
    }
    if (pts.length > 1) nook.rind.pole(pts, radii, 6, [0.95, 0.72, 0.52], { grain: 0.32 });
  }

  // Light on the wood: what glows there differs from height to height.
  for (let y = FOOT + 5, k = 0; y < TIP; y += 4.6, k++) if (Math.abs(y - MID - 2) > 4) nook.shine(polar(k * 2.4, RISE.wide(y) - 0.9, y), 0.85, hue(y), false);
  for (let k = 0; k < 26; k++) { const y = FOOT + 4.5 + k * 1.05, a = k * 2.4 + rnd(), p = wall(a, y, 0); shelf(nook, p, vec(X - p.x, 0, Z - p.z), 0.22 + rnd() * 0.22, k % 4 ? GOLD : CYAN); }
  for (let k = 0; k < 34; k++) { const y = 86 + k * 1.65, a = k * 2.4, p = wall(a, y, 0); crystals(nook, p, vec(X - p.x, 1.2 + rnd() * 1.6, Z - p.z), 0.7 + rnd() * 0.7, k % 5 ? CYAN : VIOLET, 5); }
  for (let k = 0; k < 9; k++) { const a = RISE.door.a + 0.75 + k / 8 * (TAU - 1.5), p = polar(a, RISE.room - 0.25, FOOT + 0.05); if (k % 2) crystals(nook, p, vec(X - p.x, 5, Z - p.z), 0.7 + rnd() * 0.5, k % 4 === 1 ? CYAN : VIOLET, 6); else for (let i = 0; i < 4; i++) mushroom(nook, p.clone().add(vec((rnd() - 0.5) * 0.7, 0, (rnd() - 0.5) * 0.7)), 0.25 + rnd() * 0.5, k % 4 ? GOLD : CYAN, (rnd() - 0.5) * 0.3); }
  nook.shine(polar(0, 0, FOOT + 1.6), 1.5, CYAN, false);
  for (const s of [-1, 1]) nook.shine(polar(RISE.door.a + s * 0.12, 7, FOOT + 1.4), 0.5, GOLD, false);

  // Writing that winds up the wall from the first floor to the sky.
  let turn = RISE.door.a + 0.5;
  for (let y = FOOT + 1.7; y < TIP - 2;) {
    const r = RISE.wide(y) - 0.08, size = y < FOOT + 6 ? 0.42 : 0.62, c = hue(y), skip = (y < FOOT + 4 && Math.cos(turn - RISE.door.a) > 0.9) || Math.abs(y - MID - 2.4) < 4;
    if (!skip) for (const line of sign(rnd)) draw(runes, (u, h) => polar(turn - u * size / r, girth(turn, y) - 0.05, y + h * size), line, 0.035 * (size / 0.42), c);
    const on = size * 1.25 / r;
    turn += on;
    y += on / TAU * (y < 100 ? 2.6 : 5.2);
  }
  // Rings that light up as one flies through them, closer and closer together.
  for (let y = 172, gap = 13; y < TIP - 4; y += gap, gap = Math.max(5, gap * 0.955)) for (const [off, w] of [[0, 0.1], [0.28, 0.03]]) draw(runes, a => polar(a, RISE.wide(y) - 0.02, y + off), Array.from({ length: 33 }, (_, i) => [i / 32 * TAU]), w, hue(y).map(v => v * 1.5));
  // A star for everyone who has flown here, or so it looks.
  const specks = [];
  for (let k = 0; k < 900 * Math.max(0.6, fine); k++) { const y = mix(158, TIP - 6, rnd() ** 0.8), p = wall(rnd() * TAU, y, 0.1 + rnd() * 0.25); specks.push([p, hue(y), 0.4 + rnd()]); }

  paintedRoom(nook, runes);
  const inside = nook.build(nookMaterials(tex, cutsOf(t), t), (x, y, z, ny) => { const d = Math.hypot(x - X, z - Z), f = y < FOOT + 5 ? smooth(RISE.room, 9.5, d) : 0; return mix(0.12, 0.9, f * f) + 0.8 * smooth(TIP - 22, TIP, y); });
  scene.add(inside);
  const lip = new THREE.Mesh(bark.geometry(), forest.bark);
  lip.receiveShadow = true;
  lip.matrixAutoUpdate = false;
  scene.add(lip);

  // Signs wake as she comes past.
  const writing = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  writing.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, { uNear: near, uTime: time, uDusk: dusk });
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = position;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt; uniform float uNear, uTime, uDusk;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        float off = vAt.y - uNear - 1., beat = pow(.5 + .5 * sin(vAt.y * 1.1 - uTime * 2.2), 6.);
        diffuseColor.rgb *= (.32 + .5 * beat + 1.9 * exp(-off * off * .05)) * mix(.85, 1.1, uDusk);`);
  };
  const signs = new THREE.Mesh(runes.geometry(), writing);
  signs.matrixAutoUpdate = false;
  const dots = new THREE.BufferGeometry();
  dots.setAttribute('position', new THREE.Float32BufferAttribute(specks.flatMap(s => s[0].toArray()), 3));
  dots.setAttribute('color', new THREE.Float32BufferAttribute(specks.flatMap(s => s[1].map(v => v * s[2])), 3));
  const stars = new THREE.Points(dots, new THREE.PointsMaterial({ map: glowTexture(), vertexColors: true, size: 0.34, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
  // Steam from the cup.
  const breath = new THREE.BufferGeometry();
  breath.setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: 9 }, (_, k) => [nook.steam.x, nook.steam.y, nook.steam.z + k * 1e-3]).flat(), 3));
  breath.setAttribute('seed', new THREE.Float32BufferAttribute(Array.from({ length: 9 }, (_, k) => k / 9), 1));
  const steam = new THREE.Points(breath, new THREE.ShaderMaterial({ uniforms: { uTime: time, uMap: { value: glowTexture() } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
    vertexShader: 'attribute float seed; uniform float uTime; varying float vK; void main(){ float h = fract(seed + uTime * .22); vec4 v = viewMatrix * vec4(position + vec3(.035 * sin(h * 7. + seed * 40.), h * .42, .03 * cos(h * 6. + seed * 30.)), 1.); vK = sin(3.14 * h) * .13; gl_Position = projectionMatrix * v; gl_PointSize = clamp((60. + 110. * h) / -v.z, 1., 120.); }',
    fragmentShader: 'uniform sampler2D uMap; varying float vK; void main(){ vec4 m = texture2D(uMap, gl_PointCoord); gl_FragColor = vec4(m.rgb * m.a * vK * vec3(1., .9, .78), 1.); }' }));
  steam.frustumCulled = false;
  scene.add(signs, stars, steam);

  const nest = buildNest(scene, tex, high, close, forest);
  const light = lightShaft(scene, quality, awake), sea = cloudSea(scene, quality), giant = drifter(scene);

  // Lamps for whoever is in there; the first one goes along with her.
  const own = vec(X, FOOT + 1.8, Z);
  own.moves = true;
  roomLamps.push(own, polar(RISE.door.a, 6.8, FOOT + 2.4), polar(0.6, 3.4, MID + 2.6), polar(3.6, 3.4, MID + 2.6), polar(1.6, 5, TOP + 1.6), polar(4.4, 5, TOP + 1.6));
  addPool(polar(RISE.door.a, 10.4, FOOT + 1.4), 1.6);



  let shown = 0;
  const mine = new Set([inside, signs, stars, nest, giant.group, ...light.parts]);
  return {
    giant: giant.group,
    /** Deep in the wood nothing of the forest can be seen, though boughs of other trees reach in: leave it all out of this picture. Gives back what to undo. */
    alone(scene, eye, her) {
      if (eye.y < FOOT + 9 || eye.y > TIP - 5 || Math.hypot(eye.x - X, eye.z - Z) > RISE.den + 0.5) return null;
      const out = scene.children.filter(o => o.visible && (o.isMesh || o.isGroup) && o !== her && !mine.has(o) && !o.userData.sky);
      for (const o of out) o.visible = false;
      return out;
    },
    show(eye) {
      const d = Math.hypot(eye.x - X, eye.z - Z), here = d < RISE.den + 1 && eye.y > FOOT - 1 && eye.y < TOP;
      inside.visible = here || (d < 60 && eye.y > FOOT - 25 && eye.y < FOOT + 25) || (eye.y > TIP - 20 && d < 40);
      signs.visible = inside.visible && (here || d < 26);
      stars.visible = here && eye.y > MID - 30;
      steam.visible = here && Math.abs(eye.y - MID) < 9;
      const aloft = smooth(TIP - 45, TIP - 12, eye.y);
      nest.visible = eye.y > TIP - 60;
      sea.show(aloft, eye);
      giant.group.visible = aloft > 0;
      light.show(eye, d);
    },
    update(dt, at, ride, call) {
      const d = Math.hypot(at.x - X, at.z - Z), within = d < RISE.den + 1 && at.y > FOOT - 1;
      near.value = within ? at.y : FOOT;
      awake.value += ((ride ? 1 : within ? 0.55 : 0.25) - awake.value) * (1 - Math.exp(-2 * dt));
      const stop = [FOOT, MID, TOP].reduce((a, b) => (Math.abs(b - at.y) < Math.abs(a - at.y) ? b : a));
      own.set(X, stop + 1.8, Z);
      if (ride) own.set(at.x + 0.9, at.y + 2.0, at.z + 0.9);
      light.update(at, ride, stop);
      const up = at.y > TOP - 1 && d < 12;
      close.value += ((up ? 1 : 0) - close.value) * (1 - Math.exp(-0.8 * dt));
      shown += dt;
      giant.update(shown, at.y > TIP ? call : null, dt);
    },
  };
}

/** Half way up, a room round the light. Somebody lives here, or did until a moment ago. */
function paintedRoom(nook, runes) {
  const y0 = MID, r = RISE.den - 0.08, at = (a, h) => polar(a, r - 0.06, y0 + h), OCHRE = [0.9, 0.42, 0.12], SEA = [0.18, 0.75, 0.72], BONE = [0.95, 0.8, 0.55], { rnd } = nook;
  /** A picture on the wall: lines in metres round a middle at angle a, height h. */
  const picture = (a, h, size, lines, colour, wide = 0.05) => { for (const l of lines) { const fine = l.flatMap((p, i) => i ? Array.from({ length: 3 }, (_, k) => [mix(l[i - 1][0], p[0], (k + 1) / 3), mix(l[i - 1][1], p[1], (k + 1) / 3)]) : [p]); draw(runes, (u, v) => at(a - u * size / r, h + v * size), fine, wide, colour); } };
  const beast = [WING, WING.map(([x, y]) => [-x, y])];
  picture(-1.5, 2.35, 0.95, [...beast, arcOf(0, 0.35, 0.16, 0, TAU, 12), [[0.5, 0.42], [0.62, 0.1]], [[-0.5, 0.42], [-0.62, 0.1]], [[0.95, 0.2], [1.05, -0.12]], [[-0.95, 0.2], [-1.05, -0.12]]], SEA, 0.07);
  picture(0.35, 2.2, 1, [arcOf(0, 0, 0.62, 0, TAU, 28), arcOf(0, 0, 1.35, 2.75, 6.68, 26, 0.26), arcOf(0, 0, 1.12, 2.9, 6.5, 24, 0.24), arcOf(1.5, 0.7, 0.12, 0, TAU, 10)], OCHRE, 0.07); // the giant and its rings
  picture(1.75, 1.75, 1, [...[-0.56, 0, 0.56].flatMap((x, k) => { const y = k === 1 ? 0.42 : 0.3; return [arcOf(x, y, 0.25, 0, TAU, 18, 1.6), Array.from({ length: 7 }, (_, i) => [x - 0.23 + i * 0.0767, y - 0.02 + (i % 2) * 0.12])]; }), [[-1.15, 0.05], [1.15, 0.05]], ...Array.from({ length: 11 }, (_, i) => [[-1.1 + i * 0.22, 0.05], [(-1.1 + i * 0.22) * 0.55 + (i % 2 ? 0.12 : -0.12), -0.5]]), [[-0.72, -0.5], [0.72, -0.5]]], BONE, 0.06); // three eggs
  picture(3.0, 2.0, 1, [[[-0.16, -1.1], [-0.1, 0.7]], [[0.16, -1.1], [0.1, 0.7]], ...[0, 1, 2, 3].map(k => arcOf(0, 0.9 + k * 0.12, 0.35 + k * 0.22, 0.2, 2.94, 14, 0.55)), arcOf(0, 0.1, 0.07, 0, TAU, 8), [[0, 0.02], [0, -0.22]], [[0, -0.04], [0.09, 0.08]], [[0, -0.04], [-0.09, 0.08]], [[0, -0.22], [0.06, -0.38]], [[0, -0.22], [-0.05, -0.38]]], OCHRE, 0.055); // someone rising in a tree
  for (let k = 0; k < 9; k++) picture(4.0 + k * 0.045, 1.15 + (k % 2) * 0.03, 0.3, [[[0, -0.5], [0.02, 0.5]]], BONE, 0.03); // days, counted
  for (let k = 0; k < 7; k++) { const a = 4.02 + (k % 4) * 0.1, h = 1.6 + Math.floor(k / 4) * 0.42; picture(a, h, 0.16, [arcOf(0, 0, 0.55, 0, TAU, 9), ...[-0.5, -0.2, 0.1, 0.4].map(x => [[x, 0.5], [x * 1.5, 1.35 - Math.abs(x)]]), [[0.5, 0], [1.0, 0.45]]], k % 2 ? SEA : OCHRE, 0.03); } // hands

  for (const a of [0.6, 2.4, 3.6, 5.5]) nook.lantern(polar(a, 3.9, y0 + 5.4), 0.19, 0.9 + (a % 1), 1.25);
  const c = Math.cos, s = Math.sin, spot = (a, d, h = 0) => polar(a, d, y0 + h);
  // The bed, still rumpled.
  const ba = 5.15, bed = (u, v, h) => { const m = spot(ba, 4.15), long = (v - 0.5) * 2.0, wide = (u - 0.5) * 0.95; return vec(m.x - s(ba) * long + c(ba) * wide, y0 + h, m.z + c(ba) * long + s(ba) * wide); };
  nook.cloth.sheet((u, v) => bed(u, v, 0.05 + 0.16 * Math.sin(Math.PI * clamp(u * 1.02)) ** 0.4), 8, 12, [0.75, 0.62, 0.42]);
  nook.cloth.sheet((u, v) => bed(u * 1.12 - 0.06, 0.3 + v * 0.72, 0.09 + 0.2 * Math.sin(Math.PI * clamp(u)) ** 0.5 + 0.05 * noise(u * 5, v * 6)), 14, 18, [0.62, 0.17, 0.1]);
  nook.cloth.pole([bed(0.2, 0.12, 0.27), bed(0.5, 0.11, 0.3), bed(0.8, 0.12, 0.27)], [0.1, 0.15, 0.1], 10, [0.9, 0.84, 0.7]);
  const lie = spot(ba, 4.15);
  addSolid(lie.x, lie.z, 0.62, y0 - 0.5, y0 + 1.2);
  // A round rug, a low table, and a cup that is still hot.
  nook.cloth.at.makeTranslation(spot(2.4, 3.7).x, y0, spot(2.4, 3.7).z);
  [[0.95, [0.07, 0.24, 0.26]], [0.76, [0.85, 0.55, 0.2]], [0.7, [0.5, 0.13, 0.08]], [0.3, [0.85, 0.6, 0.28]]].forEach(([q, col], k) => nook.cloth.lathe([[q, 0.02 + k * 0.004], [0.01, 0.022 + k * 0.004]], 30, col));
  nook.cloth.at.identity();
  const m = spot(2.4, 3.75), on = (dx, dz, h = 0) => vec(m.x + dx, y0 + h, m.z + dz);
  for (const k of ['timber', 'stone', 'brass', 'glow']) nook[k].at.makeTranslation(m.x, y0, m.z);
  nook.timber.lathe([[0.01, 0.36], [0.44, 0.36], [0.46, 0.39], [0.44, 0.42], [0.01, 0.42]], 20, PALE);
  for (const k of [0, 1, 2]) nook.timber.pole([vec(c(k * 2.1) * 0.24, 0.37, s(k * 2.1) * 0.24), vec(c(k * 2.1) * 0.36, 0, s(k * 2.1) * 0.36)], 0.032, 6, DARK);
  for (const k of ['timber', 'stone', 'brass', 'glow']) nook[k].at.makeTranslation(m.x + 0.14, y0 + 0.42, m.z - 0.08);
  nook.stone.lathe([[0.03, 0], [0.055, 0.03], [0.06, 0.09], [0.053, 0.09], [0.045, 0.06], [0.01, 0.06]], 16, [0.75, 0.68, 0.55]);
  for (const k of ['timber', 'stone', 'brass', 'glow']) nook[k].at.makeTranslation(m.x - 0.16, y0 + 0.42, m.z + 0.1);
  nook.brass.lathe([[0.05, 0], [0.1, 0.04], [0.09, 0.12], [0.03, 0.17], [0.02, 0.2], [0.001, 0.21]], 18, [0.8, 0.45, 0.2]);
  for (const k of ['timber', 'stone', 'brass', 'glow']) nook[k].at.identity();
  nook.steam = on(0.14, -0.08, 0.52);
  addSolid(m.x, m.z, 0.5, y0 - 0.5, y0 + 1);
  // The picture that is not done, with the paints beside it.
  const ea = 3.72, e = spot(ea, 4.0), into = vec(-c(ea), 0, -s(ea)), side = vec(-into.z, 0, into.x), put = (u, h, d = 0) => e.clone().addScaledVector(side, u).addScaledVector(into, d).add(vec(0, h, 0));
  for (const u of [-0.42, 0.42]) nook.timber.pole([put(u * 1.25, 0, 0.14), put(u * 0.35, 1.95, -0.1)], 0.028, 6, DARK);
  nook.timber.pole([put(0, 0, -0.62), put(0, 1.9, -0.12)], 0.028, 6, DARK);
  nook.timber.beam(put(-0.6, 0.78, 0.1), put(0.6, 0.78, 0.1), 0.09, 0.04, PALE);
  nook.stone.quad(put(-0.52, 0.8, 0.09), put(0.52, 0.8, 0.09), put(0.52, 1.62, 0), put(-0.52, 1.62, 0), [0, 0, 1, 1], [0.62, 0.54, 0.4]);
  nook.stone.quad(put(0.52, 0.8, 0.07), put(-0.52, 0.8, 0.07), put(-0.52, 1.62, -0.02), put(0.52, 1.62, -0.02), [0, 0, 1, 1], [0.3, 0.24, 0.17]);
  const paint = (pts, w, col) => { for (let i = 1; i < pts.length; i++) nook.stone.pole([pts[i - 1], pts[i]].map(([u, v]) => put(u, 1.2 + v, 0.052 - v * 0.11)), w, 4, col); };
  paint(WING.map(([x, y]) => [x * 0.2, y * 0.15 + 0.06]), 0.009, [0.03, 0.2, 0.22]);
  paint(WING.slice(0, 5).map(([x, y]) => [-x * 0.2, y * 0.15 + 0.06]), 0.009, [0.03, 0.2, 0.22]); // the other wing breaks off here
  addSolid(e.x, e.z, 0.6, y0 - 0.5, y0 + 2);
  for (let k = 0; k < 5; k++) { const p = spot(ea + 0.22 + (k % 3) * 0.035, 3.6 + k * 0.11); nook.stone.at.makeTranslation(p.x, y0, p.z); nook.stone.lathe([[0.04, 0], [0.05, 0.02], [0.045, 0.1], [0.036, 0.1], [0.036, 0.075], [0.001, 0.075]], 12, [[0.6, 0.18, 0.06], [0.05, 0.35, 0.36], [0.8, 0.62, 0.3], [0.2, 0.12, 0.35], [0.7, 0.4, 0.1]][k]); nook.stone.at.identity(); }
  // Sheets of paper that fell, or were dropped.
  for (let k = 0; k < 9; k++) { const p = spot(ea - 0.5 + rnd() * 1.1, 2.7 + rnd() * 1.5, 0.012 + k * 0.002), a = rnd() * TAU, q = (u, v) => vec(p.x + c(a) * u - s(a) * v, p.y + 0.02 * rnd(), p.z + s(a) * u + c(a) * v); nook.stone.quad(q(-0.1, 0.14), q(0.1, 0.14), q(0.1, -0.14), q(-0.1, -0.14), [0, 0, 1, 1], [0.72, 0.64, 0.48]); }
  // One great feather, leaning by the bed.
  feather(nook, spot(5.75, 4.75, 0.02), vec(-c(5.75) * 0.12, 1, -s(5.75) * 0.12), 2.5, vec(-s(5.75), 0, c(5.75)));
  for (let k = 0; k < 14; k++) { const a = rnd() * TAU, p = polar(a, RISE.den - 0.2, y0); if (Math.abs(Math.sin((a - ba) / 2)) < 0.3 || Math.abs(Math.sin((a - ea) / 2)) < 0.2) continue; mushroom(nook, p, 0.2 + rnd() * 0.35, k % 2 ? CYAN : GOLD, (rnd() - 0.5) * 0.3); }

}

/** A feather as long as a person or longer; `flat` is the way it is wide. */
function feather(nook, at, up, long, flat) {
  up = up.clone().normalize();
  const over = vec().crossVectors(up, flat).normalize(), bow = h => 0.16 * long * h * h, spine = h => at.clone().addScaledVector(up, h * long).addScaledVector(over, bow(h));
  nook.stone.pole([0, 0.25, 0.5, 0.75, 1].map(spine), [0.022, 0.02, 0.015, 0.009, 0.003].map(r => r * long * 0.5), 6, [0.75, 0.66, 0.5]);
  for (const s of [-1, 1]) nook.cloth.sheet((u, v) => { const h = 0.16 + v * 0.84, wide = long * 0.13 * Math.sin(Math.PI * clamp(v * 0.9 + 0.08)) ** 0.7 * (s > 0 ? 1 : 0.7); return spine(Math.min(1, h + u * 0.07)).addScaledVector(flat, s * u * wide).addScaledVector(over, -0.03 * u); }, 3, 14, [0.05, 0.3, 0.34], { trim: (u, v) => { const eye = Math.hypot((v - 0.82) * 5, u - 0.1); return eye < 0.35 ? [0.95, 0.5, 0.12] : eye < 0.6 ? [0.35, 0.08, 0.4] : [mix(0.04, 0.1, u), mix(0.2, 0.42, v), mix(0.26, 0.4, v)]; } });
}

/** Above everything: boughs grown together like a cup, and in it a nest. */
function buildNest(scene, tex, nook, close, forest) {
  const { rind, rnd } = nook, R = RISE.nest, bark = [1.05, 0.84, 0.64];
  // The cup: twelve boughs, with others wound round them. Between them one sees the sky as one comes up.
  const cup = h => mix(2.95, 3.2, smooth(0, 0.6, h)) + (R - 3.0) * smooth(0.55, 1, h) ** 1.6;
  for (let k = 0; k < 12; k++) for (const s of [1, -1]) {
    const pts = Array.from({ length: 13 }, (_, i) => { const h = i / 12; return polar(k / 12 * TAU + s * h * 1.5 + 0.12 * Math.sin(h * 9 + k * 3), cup(h) + (s < 0 ? 0.16 : 0), mix(TIP - 5, TOP - 0.25, h)); });
    rind.pole(pts, pts.map((_, i) => (s > 0 ? 0.3 : 0.17) * (1.1 - i / 20)), s > 0 ? 8 : 6, nook.tone(bark, 0.3), { grain: 0.32 });
  }
  // The floor of the nest: a dish of moss and twigs, open in the middle.
  nook.cloth.sheet((u, v) => { const r = mix(RISE.hole, R, v), a = -u * TAU; return polar(a, r, TOP - 0.05 + 0.035 * noise(Math.cos(a) * r, Math.sin(a) * r)); }, 84, 14, [0.2, 0.2, 0.09], { uv: [44, 8], tile: 1, trim: (u, v) => { const r = mix(RISE.hole, R, v), x = Math.cos(u * TAU) * r, y = Math.sin(u * TAU) * r, k = 0.45 + 1.1 * noise(x * 1.3, y * 1.3), m = smooth(0.35, 0.65, noise(x * 0.6 + 9, y * 0.6)); return [mix(0.17, 0.3, m) * k, mix(0.22, 0.2, m) * k, mix(0.07, 0.1, m) * k]; } });
  nook.cloth.sheet((u, v) => polar(u * TAU, mix(RISE.hole, R, v), TOP - 0.3), 40, 2, [0.12, 0.1, 0.06]);
  for (let k = 0; k < 520; k++) { const a = rnd() * TAU, r = mix(RISE.hole + 0.12, R - 0.5, rnd() ** 0.8), long = 0.5 + rnd() * 1.5, y = TOP - 0.02 + rnd() * 0.05, w = (rnd() - 0.5) * 0.5; rind.pole([0, 0.5, 1].map(h => polar(a + (h - 0.5) * long / r, r + w * h + 0.1 * Math.sin(h * 3), y)), 0.014 + rnd() * 0.024, 4, nook.tone([1.2, 0.95, 0.66], 0.6), { grain: 0.5 }); }
  for (let k = 0; k < 90; k++) { const from = rnd() * TAU, long = 0.7 + rnd() * 1.1, layer = rnd(), y = TOP - 0.1 + layer * 0.62, r = R - 0.32 + Math.sin(layer * Math.PI) * 0.2 + rnd() * 0.3, dip = (rnd() - 0.5) * 0.7, thick = 0.05 + rnd() * 0.09; // the rim
    rind.pole(Array.from({ length: 9 }, (_, i) => { const h = i / 8; return polar(from + h * long, r + 0.14 * Math.sin(h * 7 + k), Math.max(TOP - 0.2, y + dip * (h - 0.5) + 0.08 * Math.sin(h * 5 + k * 2))); }), Array.from({ length: 9 }, (_, i) => thick * (1 - 0.6 * Math.abs(i / 8 - 0.5))), 5, nook.tone(bark, 0.6), { grain: 0.4 }); }
  for (let k = 0; k < 26; k++) { const a = k / 26 * TAU + rnd() * 0.2, l = 0.6 + rnd() * 1.4; rind.pole([polar(a, R - 0.1, TOP + 0.3), polar(a + 0.1, R + l * 0.4, TOP + 0.55 + l * 0.15), polar(a + 0.22, R + l, TOP + 0.55 + rnd() * l * 0.7)], [0.07, 0.045, 0.012], 5, nook.tone(bark, 0.5), { grain: 0.4 }); }
  for (const a of [0.9, 2.45, 3.3, 5.6]) { const p = polar(a, R - 0.35, TOP + 0.4); feather(nook, p, vec(Math.cos(a) * 0.3, 1, Math.sin(a) * 0.3), 2.4 + rnd() * 1.4, vec(-Math.sin(a), 0, Math.cos(a))); }
  for (let k = 0; k < 34; k++) rind.pole(Array.from({ length: 7 }, (_, i) => polar(k * 2.4 + i * 0.22, RISE.hole + 0.02 + 0.1 * Math.sin(i * 2 + k), TOP - 0.16 + (k % 5) * 0.05)), 0.05, 5, nook.tone(bark, 0.6), { grain: 0.4 });
  const flakes = 40;
  for (let k = 0; k < flakes; k++) { const a = 1.6 + (rnd() - 0.5) * 2.6, r = 3 + rnd() * 3.4, p = polar(a, r, TOP + 0.03), q = rnd() * TAU, l = 0.14 + rnd() * 0.2; nook.stone.quad(...[[-1, -0.35], [1, -0.2], [1, 0.2], [-1, 0.35]].map(([u, v]) => vec(p.x + (Math.cos(q) * u - Math.sin(q) * v) * l, p.y + 0.05 * Math.abs(u) * rnd(), p.z + (Math.sin(q) * u + Math.cos(q) * v) * l)), [0, 0, 1, 1], [0.6, 0.62, 0.55]); }
  nook.shine(polar(1.6, 4.8, TOP + 1), 1.1, CYAN, false);
  nook.shine(polar(0, 0, TIP + 4), 1.4, GOLD, false);
  nook.shine(polar(0, 0, TOP - 6), 1.2, GOLD, false);
  const M = nookMaterials(tex), group = nook.build({ rind: M.rind, cloth: M.cloth, stone: M.stone, brass: M.brass, glow: M.glow }, (x, y) => (y > TOP - 0.2 ? 1 : 0.75));

  // Three eggs, warm to the touch. Something moves in them.
  const g = new THREE.SphereGeometry(1, 40, 28), P = g.attributes.position;
  for (let i = 0; i < P.count; i++) { const y = P.getY(i), k = 1 - 0.13 * y; P.setXYZ(i, P.getX(i) * k * 0.78, y, P.getZ(i) * k * 0.78); }
  g.computeVertexNormals();
  const shell = patch(new THREE.MeshStandardMaterial({ roughness: 0.38 }), 'egg', shader => {
    shader.uniforms.uClose = close;
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP; varying float vSeed;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = position; vSeed = modelMatrix[3].x;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vP; varying float vSeed; uniform float uTime, uClose, uDusk;\n${NOISE_GLSL}`)
      .replace('#include <color_fragment>', `
        vec2 q = vec2(atan(vP.x, vP.z) * 1.6, vP.y * 2.4) + vSeed;
        float vein = 1. - smoothstep(.0, .09, abs(vnoise(q * 2.2 + vnoise(q * 3.) * 1.4) - .5)), freckle = smoothstep(.66, .74, vnoise(q * 9.));
        diffuseColor.rgb = mix(vec3(.2, .36, .36), vec3(.55, .6, .5), vnoise(q * 1.3 + 7.)) * (1. - .55 * freckle);`)
      .replace('#include <emissivemap_fragment>', `
        float t = uTime * mix(1.6, 3.4, uClose) + vSeed * 2., beat = pow(.5 + .5 * sin(t), 8.) + .6 * pow(.5 + .5 * sin(t - .9), 8.), facing = abs(dot(normalize(vNormal), normalize(vViewPosition)));
        float stir = smoothstep(.45, .8, vnoise(vP.xy * 1.6 + vec2(sin(uTime * .5 + vSeed), uTime * .22)));
        totalEmissiveRadiance += vec3(.12, .85, .8) * vein * (.35 + .9 * beat) + vec3(1., .5, .2) * facing * facing * (.10 + .34 * beat * mix(.5, 1., uClose)) * (1. - .65 * stir);`);
  });
  for (const [a, r, s, lean] of [[1.15, 5.0, 0.95, 0.22], [1.62, 5.35, 1.15, -0.1], [2.1, 4.95, 0.88, -0.25]]) {
    const egg = new THREE.Mesh(g, shell), p = polar(a, r, TOP + s * 0.86);
    egg.position.copy(p);
    egg.rotation.set(lean, a, lean * 0.8);
    egg.scale.setScalar(s);
    egg.castShadow = egg.receiveShadow = true;
    group.add(egg);
    addSolid(p.x, p.z, s * 0.8, TOP - 0.5, TOP + 2);
  }
  const tufts = Array.from({ length: 95 }, (_, k) => ({ at: polar(rnd() * TAU, k % 3 ? mix(R - 1.5, R - 0.45, rnd()) : mix(RISE.hole + 0.5, R - 1, rnd()), TOP + 0.02), size: 0.14 + rnd() * 0.2, cards: 6 }));
  const moss = new THREE.Mesh(foliage(tufts, null, 77, 0), forest.leaves);
  moss.receiveShadow = true;
  group.add(moss);
  scene.add(group);
  return group;
}

/** The light that lifts: a soft column, sparks that climb in it, and others that are drawn in from outside. */
function lightShaft(scene, quality, awake) {
  const uniforms = { uTime: time, uAwake: awake, uAt: { value: FOOT }, uLow: { value: FOOT }, uHigh: { value: TOP }, uTint: { value: new THREE.Color() }, uFlow: { value: 0 }, uHour: dusk, uTall: { value: 400 } };
  const column = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 40, 1, true), new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false, toneMapped: false,
    vertexShader: `uniform float uAt; varying vec3 vN, vV; varying float vY;
      void main(){ float y = uAt + position.y * 80., r = 1.45 + .18 * sin(y * .35); vec3 p = vec3(position.x * r + ${X.toFixed(1)}, y, position.z * r + ${Z.toFixed(1)});
        vY = y; vN = vec3(position.x, 0., position.z); vV = cameraPosition - p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
    fragmentShader: `uniform float uTime, uAwake, uAt, uLow, uHigh, uFlow, uHour; uniform vec3 uTint; varying vec3 vN, vV; varying float vY;\n${NOISE_GLSL}
      void main(){ if (vY < uLow || vY > uHigh + 26.) discard;
        float soft = pow(abs(dot(normalize(vN), normalize(vec3(vV.x, 0., vV.z)))), 1.6), s = normalize(vN).x, c = normalize(vN).z;
        float streak = vnoise(vec2(s * 5. + c * 3., vY * .16 - uFlow)) * vnoise(vec2(s * 11. - c * 7. + 5., vY * .07 - uFlow * .6)), far = smoothstep(40., 16., abs(vY - uAt));
        float beyond = smoothstep(uHigh + 26., uHigh - 1., vY), close = smoothstep(.7, 3.6, length(vV));
        gl_FragColor = vec4(uTint * soft * (.05 + 1.1 * streak * streak * 2.) * (.35 + .8 * uAwake) * far * beyond * close * mix(.7, .5, uHour), 1.); }`,
  }));
  column.frustumCulled = false;
  const sparks = (n, shader) => {
    const g = new THREE.BufferGeometry(), seed = new Float32Array(n * 3).map(() => Math.random());
    g.setAttribute('position', new THREE.BufferAttribute(seed, 3));
    const p = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: { ...uniforms, uMap: { value: glowTexture() } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false,
      vertexShader: `uniform float uTime, uAt, uLow, uHigh, uFlow, uAwake, uTall; varying float vK; void main(){ vec3 p; float k = 1.; ${shader} vec4 v = viewMatrix * vec4(p, 1.); vK = k; gl_Position = projectionMatrix * v; gl_PointSize = clamp((.05 + .17 * pow(fract(position.z * 7.3), 3.)) * projectionMatrix[1][1] * uTall / -v.z, 1., 40.); }`,
      fragmentShader: 'uniform sampler2D uMap; uniform vec3 uTint; varying float vK; void main(){ vec4 m = texture2D(uMap, gl_PointCoord); gl_FragColor = vec4(m.rgb * m.a * (uTint * 1.5 + .12) * vK, 1.); }' }));
    p.frustumCulled = false;
    return p;
  };
  const climbing = sparks(quality.sides > 40 ? 300 : 170, `float h = 26., y = uAt - 11. + mod(position.y * h + uFlow * (2.5 + 2. * position.z) + position.x * 5. - uAt, h), a = position.x * 6.283 + y * .35 + uTime * .3, r = .25 + 1.5 * sqrt(position.z);
    p = vec3(${X.toFixed(1)} + cos(a) * r, y, ${Z.toFixed(1)} + sin(a) * r); k = step(uLow, y) * step(y, uHigh + 9.) * smoothstep(0., 3., y - uAt + 11.) * smoothstep(15., 11., y - uAt) * (.5 + .7 * uAwake);`);
  const { a } = RISE.door, C = Math.cos(a).toFixed(5), S = Math.sin(a).toFixed(5);
  const drawn = sparks(quality.sides > 40 ? 110 : 60, `float s = fract(position.x + uTime * (.045 + .03 * position.y)), on = mix(14.2, .6, s * s * .5 + s * .5), side = sin(position.z * 40. + s * 7.) * mix(2.4, .55, smoothstep(0., .4, s)), y = ${(FOOT + 0.25).toFixed(2)} + 2.4 * position.y * mix(1., .8, s) + .3 * sin(s * 20. + position.z * 9.);
    p = vec3(${X.toFixed(1)} + ${C} * on - ${S} * side, y, ${Z.toFixed(1)} + ${S} * on + ${C} * side); k = .75 * smoothstep(0., .12, s) * smoothstep(1., .92, s);`);
  scene.add(column, climbing, drawn);
  const tint = new THREE.Color(...CYAN);
  return {
    parts: [column, climbing, drawn],
    show(eye, d) {
      uniforms.uTall.value = innerHeight * Math.min(devicePixelRatio || 1, 1.75) * 0.5;
      const lit = d < 8 && eye.y > FOOT - 1;
      column.visible = climbing.visible = lit || eye.y > TIP - 20 || (d < 45 && Math.abs(eye.y - FOOT) < 14);
      drawn.visible = d < 45 && Math.abs(eye.y - FOOT - 3) < 14;
    },
    update(at, ride, stop) {
      uniforms.uAt.value = ride || Math.hypot(at.x - X, at.z - Z) < 9 ? at.y + 1 : stop + 1;
      const c = hue(uniforms.uAt.value);
      uniforms.uTint.value.lerp(tint.setRGB(...c).lerp(new THREE.Color(1, 1, 1), 0.12), 0.06);
      uniforms.uFlow.value = time.value * 1.1;
    },
  };
}

/** The heads of clouds seen from above, once and for all: how high, how steep each way, and how much sun is kept off by what stands before it. It tiles. */
function billows(N, wide, tall) {
  const rnd = random(4242), high = new Float32Array(N * N), data = new Uint8Array(N * N * 4);
  for (const [n, weight, round] of [[4, 0.52, 1.25], [9, 0.26, 1.2], [19, 0.15, 1.15], [41, 0.07, 1.1]]) { // heads on heads, like a cauliflower
    const px = Float32Array.from({ length: n * n }, () => 0.12 + rnd() * 0.76), py = Float32Array.from({ length: n * n }, () => 0.12 + rnd() * 0.76), big = Float32Array.from({ length: n * n }, () => 0.72 + rnd() * 0.42);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const u = x / N * n, v = y / N * n, cx = Math.floor(u), cy = Math.floor(v); let best = 0;
      for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) {
        const c = ((cy + b + n) % n) * n + (cx + a + n) % n, dx = cx + a + px[c] - u, dy = cy + b + py[c] - v, d = 1 - (dx * dx + dy * dy) * round; if (d > 0) best = Math.max(best, d ** 0.72 * big[c]);
      }
      if (n < 10) { const k = clamp((best - 0.34) / 0.5 + 0.5); best = mix(0.34, best, k) + 0.25 * k * (1 - k); } // the ground between the great heads is cloud too
      high[y * N + x] += best * weight;
    }
  }
  const at = (x, y) => high[((y % N + N) % N) * N + (x % N + N) % N] * 0.88, flat = Math.hypot(SUN.x, SUN.z), climb = SUN.y / flat * 0.72, cell = wide / N;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const h = at(x, y), i = (y * N + x) * 4; let shade = 0;
    for (let k = 1; k <= 14; k++) { const q = k * 1.5; shade = Math.max(shade, (at(Math.round(x + SUN.x / flat * q), Math.round(y + SUN.z / flat * q)) - h) * tall - q * cell * climb); }
    data[i] = Math.min(1, h) * 255; data[i + 1] = clamp(((at(x + 1, y) - at(x - 1, y)) * tall / (2 * cell)) / 8 + 0.5) * 255; data[i + 2] = clamp(((at(x, y + 1) - at(x, y - 1)) * tall / (2 * cell)) / 8 + 0.5) * 255; data[i + 3] = (1 - clamp(shade / 4)) * 255;
  }
  const map = new THREE.DataTexture(data, N, N); map.wrapS = map.wrapT = THREE.RepeatWrapping; map.generateMipmaps = true; map.minFilter = THREE.LinearMipmapLinearFilter; map.magFilter = THREE.LinearFilter; map.anisotropy = 4; map.needsUpdate = true;
  return map;
}

/** Clouds that fill the valley up to the crowns, seen only from above: a sea of billows with the sun on them, higher the further off, and two thin veils drifting over it. */
function cloudSea(scene, quality) {
  const WIDE = 230, TALL = 52, fine = quality.sides > 40, high = { value: 0 }, layers = [], uniforms = { uTime: time, uHour: hour, uLight: cloudLight, uShade: cloudShade, uFire: cloudFire, uHigh: high, uLift: { value: 0 }, uPuffs: { value: billows(fine ? 512 : 256, WIDE, TALL) } };
  const f = v => v.toFixed(3), SWELL = `
    float swell(vec2 at){ vec2 q = at * .0056 + vec2(uTime * .0035, uTime * .002); q += .35 * vnoise(q * 1.3 + 5.); float off = distance(at, vec2(${f(X)}, ${f(Z)}));
      return 320. + (vnoise(q) * .7 + vnoise(q * 2.3 + 7.) * .3) * mix(10., 22., smoothstep(90., 480., off)); }
    vec2 onPuff(vec2 at){ return at / ${f(WIDE)} + vec2(uTime * .00125, uTime * .0007) + .05 * vec2(vnoise(at * .011 + uTime * .006), vnoise(at * .011 + 40. - uTime * .005)); }`;
  const rings = fine ? 130 : 92, round = fine ? 190 : 128, position = [], index = [];
  for (let i = 0; i <= rings; i++) for (let k = 0; k <= round; k++) { const r = 900 * (i / rings) ** 1.9, a = k / round * TAU; position.push(Math.cos(a) * r, 0, Math.sin(a) * r); }
  for (let i = 0; i < rings; i++) for (let k = 0; k < round; k++) { const a = i * (round + 1) + k, b = a + round + 1; index.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setIndex(index);
  const sea = new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, fog: false, toneMapped: false,
    vertexShader: `uniform float uTime, uLift; uniform sampler2D uPuffs; varying vec3 vAt; varying vec2 vSlope;\n${NOISE_GLSL}\n${SWELL}
      void main(){ vAt = (modelMatrix * vec4(position, 1.)).xyz; float h = swell(vAt.xz); vSlope = vec2(swell(vAt.xz + vec2(6., 0.)) - h, swell(vAt.xz + vec2(0., 6.)) - h) / 6.;
        vAt.y = h + ${f(TALL)} * textureLod(uPuffs, onPuff(vAt.xz), ${fine ? '3.' : '2.'} + clamp(length(position.xz) / 170., 0., 2.4)).r + uLift; gl_Position = projectionMatrix * viewMatrix * vec4(vAt, 1.); }`,
    fragmentShader: `uniform float uTime, uHigh, uLift; uniform sampler2D uPuffs; uniform vec3 uHour, uLight, uShade, uFire; varying vec3 vAt; varying vec2 vSlope;\n${NOISE_GLSL}\n${HAZE_GLSL}\n${SWELL}
      const mat2 TURNED = mat2(.8, .6, -.6, .8);
      void main(){ vec3 way = vAt - cameraPosition; float dist = length(way); vec3 dir = way / dist;
        vec4 big = texture2D(uPuffs, onPuff(vAt.xz)), small = texture2D(uPuffs, TURNED * vAt.xz / 71. + vec2(uTime * .002, -uTime * .0016)); float near_ = smoothstep(420., 60., dist);
        vec2 slope = vSlope + (big.gb - .5) * 8. + (small.gb - .5) * TURNED * 5.2 * near_;
        float h = big.r * .86 + small.r * .14; vec3 n = normalize(vec3(-slope.x, 1., -slope.y)), sun = normalize(vec3(${SUN.toArray().map(f).join(',')}));
        float toSun = max(dot(normalize(dir.xz), normalize(sun.xz)), 0.), fold = smoothstep(.14, .56, h), open_ = mix(1., big.a, .8) * mix(1., small.a, .3 * near_);
        float lit = smoothstep(mix(.05, -.2, uHour.x), 1.05, dot(n, sun)) * mix(1., open_, .9) * (.3 + .7 * fold), edge = pow(1. - max(dot(n, -dir), 0.), 3.);
        vec3 own = mix(uShade * mix(vec3(.5, .56, .66), vec3(1.), fold) * mix(.72, 1., uHour.x), uLight * mix(.86, 1.04, uHour.x), lit);
        own *= mix(mix(vec3(.6,.72,.86), vec3(1.), uHour.x), vec3(1.), smoothstep(.12, .5, h)); // the hollows lie deep and blue
        own += uFire * (edge * toSun * .7 * (.3 + .7 * open_) + pow(toSun, 5.5) * .28 * mix(1., lit, uHour.x)); // the sun behind them lights their rims
        own += vec3(.05,.42,.46) * uHour.y * (1. - fold) * smoothstep(.55, .8, vnoise(vAt.xz * .012 + uTime * .02)) * .5; // at night the wood's own light comes up through them
        vec3 far_ = hazeColour(vec3(dir.x, min(dir.y, 0.), dir.z), uHour) * 1.02; float gone = smoothstep(80., 520., dist);
        vec3 col = mix(own, far_, max(gone, smoothstep(.16, -.02, dot(n, -dir)) * .3 * smoothstep(60., 220., dist)));
        col = mix(col, mix(far_, uLight, .62), smoothstep(.34, -.05, dot(n, -dir)) * .6 * (1. - gone)); // their edges are thin, and the light comes through
        float a = uHigh * smoothstep(1., 26., dist);
        if (uLift > 0.) { float wisp = texture2D(uPuffs, TURNED * TURNED * vAt.xz / 118. - vec2(uTime * .0011, uTime * .0021)).r * .6 + small.r * .5; a *= smoothstep(.2, .62, wisp - uLift * .015) * mix(.3, 1., smoothstep(.52, .2, big.r)) * smoothstep(.02, .4, dot(n, -dir)) * smoothstep(8., 60., dist) * smoothstep(420., 260., dist) * .75; }
        gl_FragColor = vec4(col, a); }` }));
  sea.position.set(X, 0, Z);
  sea.renderOrder = 2;
  sea.frustumCulled = false;
  layers.push(sea);
  for (const lift of fine ? [2.2, 4.6, 7.5] : [2.8, 6]) { // thin wisps lie over it, so that whatever stands in it sinks away softly
    const m = sea.material.clone(); m.uniforms = { ...uniforms, uLift: { value: lift } };
    const wisps = new THREE.Mesh(g, m); wisps.position.copy(sea.position); wisps.renderOrder = 2 + lift * 0.005; wisps.frustumCulled = false; layers.push(wisps);
  }
  for (let k = 0; k < 2; k++) {
    const mesh = new THREE.Mesh(new THREE.CircleGeometry(420, 40).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
      uniforms: { ...uniforms, uLayer: { value: k } }, transparent: true, depthWrite: false, fog: false, toneMapped: false, side: THREE.DoubleSide,
      vertexShader: 'varying vec3 vAt; void main(){ vAt = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vAt, 1.); }',
      fragmentShader: `uniform float uTime, uHigh, uLayer; uniform vec3 uLight, uShade; varying vec3 vAt;\n${NOISE_GLSL}\n${HAZE_GLSL}
        void main(){ vec3 way = vAt - cameraPosition; float dist = length(way); vec2 p = vAt.xz * .014 + vec2(uTime * .008, uTime * .005) + uLayer * 5.; float puff = fbm2(p + .5 * vnoise(p * 1.7));
          vec3 col = mix(uShade, uLight, .6);
          gl_FragColor = vec4(col, smoothstep(.38, .75, puff) * uHigh * mix(.6, .4, uLayer) * smoothstep(1., 26., dist) * smoothstep(400., 200., distance(vAt.xz, vec2(${f(X)}, ${f(Z)}))) * smoothstep(26., 80., min(distance(vAt.xz, vec2(${f(TREES.mosque.x)}, ${f(TREES.mosque.z)})), min(distance(vAt.xz, vec2(${f(LIFT.x)}, ${f(LIFT.z)})), distance(vAt.xz, vec2(${f(X)}, ${f(Z)})))))); }`, // never across the trunks and the lift, which would show where it cuts them
    }));
    mesh.position.set(X, 362 + k * 9, Z);
    mesh.renderOrder = 2.1 + k * 0.1;
    layers.push(mesh);
  }
  { // Heads of cloud banked up round everything that rises out of the sea, so that nothing stands in it with a hard line.
    const rnd = random(616), at = [], corner = [], index = [];
    for (const [x, z, r, n, big] of [[TREES.mosque.x, TREES.mosque.z, mastRadius(345), 16, 7.4], [LIFT.x, LIFT.z, 2.6, 8, 4.2], [X, Z, 6, 12, 8]]) for (let k = 0; k < n; k++) {
      const a = (k + rnd() * 0.6) / n * TAU, out = r + big * (0.1 + rnd() * 0.3), size = big * (0.75 + rnd() * 0.5), i = at.length / 4, seed = rnd() * 50;
      for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { at.push(x + Math.cos(a) * out, ((k % 3) * 0.16 - 0.1) * size, z + Math.sin(a) * out, size); corner.push(u, v, seed); }
      index.push(i, i + 1, i + 2, i, i + 2, i + 3);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(corner, 3)); g.setAttribute('at', new THREE.Float32BufferAttribute(at, 4)); g.setIndex(index);
    const puffs = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, fog: false, toneMapped: false,
      vertexShader: `uniform float uTime; uniform sampler2D uPuffs; attribute vec4 at; varying vec3 vPuff; varying vec4 vAt;\n${NOISE_GLSL}\n${SWELL}
        void main(){ vec3 c = vec3(at.x, swell(at.xz) + ${f(TALL)} * textureLod(uPuffs, onPuff(at.xz), 3.).r + at.y + at.w * .12, at.z), to = cameraPosition - c; float far = length(to), turn = position.z + uTime * .01; c += to / far * min(at.w * .55, far * .5);
          vec3 side = normalize(vec3(to.z, 0., -to.x)), up = normalize(cross(to, side)); if (up.y < 0.) up = -up; vPuff = vec3(position.xy, position.z); vAt = vec4(c + (side * position.x * 1.45 + up * position.y * .8) * at.w, far); gl_Position = projectionMatrix * viewMatrix * vec4(vAt.xyz, 1.); }`,
      fragmentShader: `uniform float uTime, uHigh; uniform sampler2D uPuffs; uniform vec3 uHour, uLight, uShade, uFire; varying vec3 vPuff; varying vec4 vAt;\n${NOISE_GLSL}\n${HAZE_GLSL}
        void main(){ vec2 p = vPuff.xy * vec2(1.45, .8) * .115 + vPuff.z * 1.7 + vec2(uTime * .0022, 0.); vec4 b = texture2D(uPuffs, p), s = texture2D(uPuffs, p * 2.7 + .3); float r = length(vPuff.xy), body = b.r * .7 + s.r * .3;
          float a = smoothstep(.12, .62, (1. - r) * 1.15 + (body - .42) * .9) * smoothstep(1., .8, r); if (a < .004) discard;
          vec3 dir = normalize(vAt.xyz - cameraPosition), sun = normalize(vec3(${SUN.toArray().map(f).join(',')})); vec2 lean = (b.gb - .5) * 3.5 + (s.gb - .5) * 2.; float lit = clamp(.34 + .3 * vPuff.y - dot(lean, sun.xz) * .62 + (body - .42) * 1.5, 0., 1.) * mix(1., b.a, .45), toSun = max(dot(normalize(dir.xz), normalize(sun.xz)), 0.);
          vec3 col = mix(uShade * mix(.72, 1., uHour.x), uLight * mix(.86, 1.04, uHour.x), lit) + uFire * pow(toSun, 5.5) * .3; vec3 far_ = hazeColour(vec3(dir.x, min(dir.y, 0.), dir.z), uHour) * 1.02;
          gl_FragColor = vec4(mix(col, far_, smoothstep(80., 520., vAt.w)), a * uHigh * smoothstep(3., 16., vAt.w)); }` }));
    puffs.renderOrder = 2.05; puffs.frustumCulled = false; layers.push(puffs);
  }
  for (const m of layers) { m.updateMatrixWorld(); m.matrixAutoUpdate = false; scene.add(m); }
  return { show(k, eye) { high.value = k; sea.material.depthWrite = k > 0.98; for (const m of layers) m.visible = k > 0.01 && Math.hypot(eye.x - X, eye.z - Z) < 400; } };
}

/** It goes round and round up there, in no hurry, and sometimes it sings. */
function drifter(scene) {
  const span = 26, flap = { value: 0 }, kit = new Kit(3), half = u => { // how the body runs from front to back at a share of the wing's length
    const x = u * 1.9; let front = -0.5, back = -0.5;
    for (let i = 1; i < 6; i++) if (x >= WING[i - 1][0] && x <= WING[i][0]) front = mix(WING[i - 1][1], WING[i][1], (x - WING[i - 1][0]) / (WING[i][0] - WING[i - 1][0]));
    const rear = [[0, -1.1], [0.05, -1.05], [0.16, -0.8], [0.45, -0.52], [0.9, -0.34], [1.4, -0.28], [1.9, -0.5]];
    for (let i = 1; i < rear.length; i++) if (x >= rear[i - 1][0] && x <= rear[i][0]) back = mix(rear[i - 1][1], rear[i][1], (x - rear[i - 1][0]) / (rear[i][0] - rear[i - 1][0]));
    return [front, back];
  };
  for (const top of [1, -1]) kit.sheet((u, v) => {
    const w = (u * 2 - 1), a = Math.abs(w), [front, back] = half(a), z = mix(front, back, v), thick = 0.2 * (1 - a) ** 1.7 * Math.sin(Math.PI * clamp(v * 0.97 + 0.02)) ** 0.7 + 0.012;
    return vec(w * 1.9 * top, thick * top * (top > 0 ? 1 : 0.7), z).multiplyScalar(span / 1.9);
  }, 40, 16, [1, 1, 1], { uv: [1, 1], tile: 1 });
  const tail = Array.from({ length: 12 }, (_, i) => vec(0, 0, (-1.0 - i * 0.2) * span / 1.9));
  kit.pole(tail, tail.map((_, i) => 0.9 * (1 - i / 11.5) ** 1.5 + 0.03), 6, [1, 1, 1]);
  const m = patch(new THREE.MeshStandardMaterial({ roughness: 0.6, side: THREE.DoubleSide }), 'drifter', shader => {
    shader.uniforms.uFlap = flap;
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nuniform float uFlap; varying vec3 vP; varying float vUnder;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vP = position / ${span.toFixed(1)}; vUnder = step(normal.y, 0.);
        float a = abs(vP.x); transformed.y += ${span.toFixed(1)} * (a * a * .42 * sin(uFlap - a * 1.5) + .05 * a) + smoothstep(-.4, -1.6, vP.z) * 2.2 * sin(uFlap * .9 + vP.z * 3.);`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vP; varying float vUnder; uniform float uTime, uDusk;\n${NOISE_GLSL}`)
      .replace('#include <color_fragment>', `diffuseColor.rgb = mix(vec3(.035, .10, .14), vec3(.12, .26, .3), smoothstep(.35, .7, vnoise(vP.xz * vec2(9., 14.)))) * mix(1., 1.7, vUnder);`)
      .replace('#include <emissivemap_fragment>', `
        vec2 q = vec2(abs(vP.x), vP.z), g = q * 17., cell = floor(g); float pick = hash21(cell), dotted = step(.62, pick) * smoothstep(.34, .12, length(fract(g) - .5 - .25 * (vec2(pick, fract(pick * 7.)) - .5)));
        float edge = smoothstep(.05, .0, abs(vP.z - .42 + abs(vP.x) * .62));
        totalEmissiveRadiance += (vec3(.15, .95, .9) * dotted * (.6 + .6 * sin(uTime * 1.3 - abs(vP.x) * 9.)) + vec3(1., .5, .2) * edge * .25) * mix(.5, 1.1, uDusk);`);
  });
  const body = new THREE.Mesh(kit.geometry(), m), group = new THREE.Group();
  body.frustumCulled = false;
  group.add(body);
  scene.add(group);
  let wait = 5, beat = 0;
  const where = s => { const a = s * 0.075 + 2.4, r = 62 + 24 * Math.sin(s * 0.031 + 1); return vec(X + Math.cos(a) * r, TOP + 38 + 11 * Math.sin(s * 0.083), Z + Math.sin(a) * r); };
  return {
    group,
    update(s, call, dt) {
      const p = where(s), q = where(s + 0.6), climb = (q.y - p.y) / 0.6;
      group.position.copy(p);
      group.rotation.set(Math.atan2(-(q.y - p.y), Math.hypot(q.x - p.x, q.z - p.z)), Math.atan2(q.x - p.x, q.z - p.z), 0.26, 'YXZ');
      beat += dt * (0.75 + clamp(climb * 0.35, -0.35, 0.7));
      flap.value = beat;
      if (call && (wait -= dt) < 0) { wait = 15 + Math.random() * 10; call(); }
    },
  };
}

/** Carries her: up from the first floor, down from the nest, and with a pause at the painted room, where a step aside gets her off. */
export function createRide(player, look) {
  let dir = 1, v = 0, spent = false, land = null, age = 0, tone = 0, note = 0, free = false; // free: she has let go of the stick since she was lifted, so a push now means getting off
  const stops = [FOOT, MID, TOP], spot = vec();
  const settle = (y, a) => { land = { from: player.at.clone(), to: polar(a, 3.0, y), k: 0, yaw: Math.atan2(Math.cos(a), Math.sin(a)) }; };
  const ride = {
    on: false,
    get dir() { return dir; },
    get speed() { return Math.abs(v); },
    /** True while she is carried; walking is left alone then. */
    step(dt, input, chime) {
      const p = player.at, dx = p.x - X, dz = p.z - Z, d = Math.hypot(dx, dz);
      if (!ride.on) {
        if (d > RISE.hole + 0.35) spent = false;
        const stop = stops.find(y => p.y > y - 0.6 && p.y < y + 1.4);
        if (spent || d > RISE.step || stop === undefined) return false;
        if (stop !== MID) dir = stop === FOOT ? 1 : -1;
        ride.on = RISE.riding = true;
        land = null; free = false; v = 0; age = 0; tone = 0; note = 0;
      }
      player.grounded = false;
      player.rise = 0;
      player.v.multiplyScalar(Math.exp(-4 * dt));
      if (land) { // set down beside the light
        land.k = Math.min(1, land.k + dt / 0.95);
        const k = smooth(0, 1, land.k);
        p.lerpVectors(land.from, land.to, k);
        p.y = mix(land.from.y, land.to.y, smooth(0, 0.8, land.k)) + 0.28 * Math.sin(Math.PI * land.k);
        const ease = 1 - Math.exp(-3.2 * dt), to = (now, end) => now + Math.atan2(Math.sin(end - now), Math.cos(end - now)) * ease;
        player.yaw = to(player.yaw, land.yaw);
        if (!input.lookX) look.yaw = to(look.yaw, land.yaw);
        if (!input.lookY && land.to.y === TOP) look.pitch += (-0.1 - look.pitch) * ease;
        if (land.k === 1) { ride.on = RISE.riding = false; spent = true; land = null; player.grounded = true; player.coyote = 0; }
        return true;
      }
      age += dt;
      const end = dir > 0 ? TOP : FOOT, left = Math.abs(end - p.y), past = Math.abs(p.y - MID - 0.4);
      const want = Math.min(21, 1.1 + Math.sqrt(9 * left), left > 60 ? 1.5 + past * 0.62 : 99) * smooth(0, 1.6, age + 0.12);
      v += (dir * want - v) * (1 - Math.exp(-(Math.abs(v) > want ? 7 : 1.5) * dt));
      p.y += v * dt;
      const off = 0.5 * smooth(0, 2, age); // a little ahead of whoever watches
      spot.set(X + Math.sin(look.yaw) * off, p.y, Z + Math.cos(look.yaw) * off);
      p.lerp(spot, 1 - Math.exp(-2.2 * dt));
      player.yaw += (0.35 + Math.abs(v) * 0.03) * dt;
      if ((tone -= dt) < 0) { tone = mix(0.55, 0.2, clamp(Math.abs(v) / 21)); chime?.(note++, dir); }
      const push = Math.hypot(input.x, input.y);
      if (push < 0.2 && past > 2) free = true;
      if (free && past < 1.9 && push > 0.35) { // off at the painted room
        const w = look.yaw, a = Math.atan2(Math.cos(w) * input.y + Math.sin(w) * input.x, Math.sin(w) * input.y - Math.cos(w) * input.x);
        settle(MID, a);
      } else if (left < 0.25 || (dir > 0 ? p.y > end : p.y < end)) settle(end, dir > 0 ? RISE.north : RISE.door.a);
      return true;
    },
  };
  return ride;
}

