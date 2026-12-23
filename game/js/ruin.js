// The drowned hall. A broken ring of columns stands in a small lake; no path leads there, only the river. Inside the
// ring a stair winds down, below the water, to a round hall whose windows look out into the lake.
import * as THREE from 'three';
import { addSolid, clamp, mix, noise, random, smooth } from './world.js';
import { CLOSE_GLSL, NOISE_GLSL, byHour, patch, time } from './shading.js';
import { Kit, vec } from './kit.js';
import { CYAN, GOLD, Nook, nookMaterials, ownMaterial, dreamWater, springWater } from './nook.js';
import { FISH_GLSL, fishShape } from './fish.js';
import { addPool } from './light.js';
import { BAY, FRIEZE, HALL_LAMPS, NET, STAIR_LAMPS, WINDOW, drownedStone, nacre } from './drowned.js';
import { moonstone } from './moon.js';
import { RUIN, stairAt } from './secrets.js';

const TAU = Math.PI * 2, { x: X, z: Z, r: R, y: TOP, low: LOW, well: WELL, wall: WALL, a: WAY, from: FROM, way: P, hall: H } = RUIN;
const SAND = [0.66, 0.6, 0.48], DEEP = [0.44, 0.5, 0.5], PEARL = [1.1, 1.02, 0.94];
const polar = (a, r, y) => vec(X + Math.cos(a) * r, y, Z + Math.sin(a) * r), round = (a, r, up) => vec(H.x + Math.cos(a) * r, LOW + up, H.z + Math.sin(a) * r);
/** The hall's wall: upright, then a dome. */
const domeAt = up => H.r * (up < H.spring ? 1 : Math.sqrt(Math.max(0, 1 - ((up - H.spring) / (H.high - H.spring)) ** 2)));
const f = v => v.toFixed(3);
const wakeful = { value: 0 }; // the pearl is awake

/** What stands in the lake, open to the sky. */
function ring(scene, fine) {
  const kit = new Kit(3), rnd = random(909), d = vec(), sides = fine ? 24 : 14, tone = (c, k = 0.3) => { const v = 1 - k / 2 + rnd() * k; return c.map(q => q * v); };
  kit.at.makeTranslation(X, 0, Z); kit.lathe([[R - 0.1, -2.2], [R - 0.06, 0], [R + 0.02, 0.06], [R + 0.02, 0.2], [R - 0.06, 0.24], [R - 0.06, TOP - 0.05]], fine ? 96 : 48, SAND.map(c => c * 0.8)); kit.at.identity();
  { const a = kit.count; for (let k = 0; k <= 96; k++) { const t = k / 96 * TAU; kit.vertex(polar(t, WALL, TOP - 0.05), vec(0, 1, 0), k, 0, [0.16, 0.16, 0.12]); kit.vertex(polar(t, R - 0.04, TOP - 0.05), vec(0, 1, 0), k, 1, [0.16, 0.16, 0.12]); } for (let k = 0; k < 96; k++) kit.index.push(a + k * 2, a + k * 2 + 2, a + k * 2 + 1, a + k * 2 + 1, a + k * 2 + 2, a + k * 2 + 3); }
  const radii = [WALL + 0.02, 4.05, 4.92, 5.78, R + 0.02], stoneOn = (r0, r1, a0, a1, y, thick, c) => { // a flat stone, a part of a ring
    const g = 0.022, m = Math.max(1, Math.round((a1 - a0) * r1 / 0.5)), s0 = g / r0, s1 = g / r1, tilt = () => (rnd() - 0.5) * 0.018, h = [tilt(), tilt(), tilt(), tilt()];
    for (let i = 0; i < m; i++) {
      const u = i / m, v = (i + 1) / m, p = (k, r, q, y_) => polar(mix(a0 + q, a1 - q, k), r, y_), ya = mix(h[0], h[1], u), yb = mix(h[0], h[1], v), yc = mix(h[2], h[3], v), yd = mix(h[2], h[3], u);
      kit.quad(p(u, r0 + g, s0, y + ya), p(v, r0 + g, s0, y + yb), p(v, r1 - g, s1, y + yc), p(u, r1 - g, s1, y + yd), [0, 0, 1, 1], c);
      kit.quad(p(u, r1 - g, s1, y + yd), p(v, r1 - g, s1, y + yc), p(v, r1, s1, y - thick), p(u, r1, s1, y - thick), [0, 0, 1, 1], c, [0.8, 0.8, 0.4, 0.4]);
      kit.quad(p(v, r0 + g, s0, y + yb), p(u, r0 + g, s0, y + ya), p(u, r0, s0, y - thick), p(v, r0, s0, y - thick), [0, 0, 1, 1], c, [0.8, 0.8, 0.4, 0.4]);
    }
    for (const [t, s, k] of [[a0, 1, 0], [a1, -1, 1]]) { const q = [polar(t + s * s0, r0 + g, y + h[k]), polar(t + s * s1, r1 - g, y + h[k ? 2 : 3]), polar(t, r1, y - thick), polar(t, r0, y - thick)]; if (k) q.reverse(); kit.quad(...q, [0, 0, 1, 1], c, [0.6, 0.6, 0.6, 0.6]); }
  };
  for (let j = 0; j < 4; j++) { const n = [14, 18, 22, 26][j], off = rnd(); for (let k = 0; k < n; k++) stoneOn(radii[j], radii[j + 1], (k + off) / n * TAU, (k + 1 + off) / n * TAU, TOP + (rnd() - 0.5) * 0.02, 0.07, tone(SAND, 0.45)); }
  // The landing, and the kerb round the stair.
  { const c = tone(SAND); stoneOn(WELL, WALL + 0.02, FROM - RUIN.landing, FROM, TOP, 0.3, c); }
  const n = 17, a0 = FROM + 0.02, sweep = TAU - RUIN.landing - 0.04;
  for (let k = 0; k < n; k++) { if (k === 11) continue; const low = k === 10 || k === 5 ? 0.3 : 0.56; stoneOn(WALL - 0.02, WALL + 0.24, a0 + k / n * sweep, a0 + (k + 1) / n * sweep, TOP + low, low, tone(SAND, 0.25)); }
  for (const a of [FROM - RUIN.landing - 0.03, FROM + 0.05]) { const p = polar(a, WALL + 0.12, TOP); kit.lathe([[0.001, 0]].concat([[0.24, 0], [0.24, 0.16], [0.17, 0.22], [0.17, 0.85], [0.23, 0.92], [0.23, 1.02], [0.12, 1.1], [0.001, 1.12]]).map(q => q), 14, SAND); const c = kit.count; for (let i = c - 9 * 15; i < c; i++) { kit.position[i * 3] += p.x; kit.position[i * 3 + 1] += p.y; kit.position[i * 3 + 2] += p.z; } addSolid(p.x, p.z, 0.2, -0.2, 1.6); }
  // Nine columns. Four still carry a piece of the ring; time has had the others.
  const spots = Array.from({ length: 9 }, (_, k) => FROM - RUIN.landing / 2 + (k + 0.5) / 9 * TAU), tall = [4.9, 4.9, 4.9, 4.9, 2.4, 0.9, 3.5, 1.5, 3.1], ROW = 5.62;
  const flute = (profile, a, matrix, broken) => {
    const from = kit.count, m = fine ? 40 : 20;
    kit.lathe(profile, m, tone(SAND, 0.16));
    for (let i = from; i < kit.count; i++) {
      const j = (i - from) % (m + 1), row = Math.floor((i - from) / (m + 1)), last = row > profile.length - 3 && broken; d.fromArray(kit.position, i * 3);
      if (row > 3 && (broken || row < profile.length - 4)) { const k = 1 - (fine ? 0.055 : 0.035) * (0.5 + 0.5 * Math.cos(j / m * TAU * (fine ? 13 : 7))); d.x *= k; d.z *= k; }
      if (last) d.y += (noise(Math.cos(j / m * TAU) * 1.3 + a * 9, Math.sin(j / m * TAU) * 1.3 + 4) - 0.6) * 0.62 * Math.min(1, Math.hypot(d.x, d.z) / 0.3 + 0.3);
      d.applyMatrix4(matrix).toArray(kit.position, i * 3);
      d.fromArray(kit.normal, i * 3).transformDirection(matrix).toArray(kit.normal, i * 3);
    }
  };
  spots.forEach((a, k) => {
    const p = polar(a, ROW, TOP), h = tall[k], whole = h > 4.5, foot = [[0.001, 0], [0.52, 0], [0.52, 0.14], [0.47, 0.2], [0.42, 0.27], [0.4, 0.34]], shaft = Array.from({ length: 6 }, (_, i) => [0.38 - 0.05 * (i / 5) ** 1.5 * (h / 4.9), mix(0.36, h - (whole ? 0.52 : 0), i / 5)]);
    flute([...foot, ...shaft, ...(whole ? [[0.36, h - 0.48], [0.4, h - 0.42], [0.5, h - 0.2], [0.55, h - 0.14], [0.55, h], [0.001, h]] : [[0.24, h + 0.03], [0.001, h]])], k, new THREE.Matrix4().makeRotationY(-a).setPosition(p), !whole);
    addSolid(p.x, p.z, 0.44, -1, TOP + h);
  });
  { const y = TOP + 4.9, pieces = 7, a = spots[0] - 0.1, b = spots[3] + 0.1; for (let k = 0; k < pieces; k++) { const u = mix(a, b, k / pieces), v = mix(a, b, (k + 1) / pieces); stoneOn(ROW - 0.42, ROW + 0.42, u, v, y + 0.4, 0.4, tone(SAND, 0.25)); if (k !== 5) stoneOn(ROW - 0.55, ROW + 0.55, u, v, y + 0.62, 0.22, tone(SAND, 0.25)); if (k < 4 && k !== 1) stoneOn(ROW - 0.36, ROW + 0.36, u, v, y + 0.98, 0.36, tone(SAND, 0.25)); }
    for (let k = 0; k < pieces; k++) { const u = mix(a, b, k / pieces), v = mix(a, b, (k + 1) / pieces); kit.quad(polar(v, ROW - 0.42, y), polar(u, ROW - 0.42, y), polar(u, ROW + 0.42, y), polar(v, ROW + 0.42, y), [0, 0, 1, 1], SAND, [0.4, 0.4, 0.4, 0.4]); } }
  // Drums and blocks that rolled off into the lake, or stayed where they fell.
  for (const [a, r, lift, turn, tip, h] of [[spots[4] + 0.25, 8.6, -0.2, 0.5, 1.45, 2.2], [spots[5] + 0.1, 9.9, -0.28, 1.9, 1.62, 1.5], [spots[7] - 0.3, 8.9, -0.12, 2.6, 1.3, 2.6], [spots[8] + 0.3, 10.6, -0.35, 0.3, 1.5, 1.2]]) flute([[0.001, 0], [0.34, 0], [0.36, 0.03], [0.36, h * 0.25], [0.35, h * 0.5], [0.34, h * 0.75], [0.33, h], [0.001, h]], a, new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(tip, turn, 0, 'YXZ')).setPosition(polar(a, r, lift + 0.2)), false);
  { const p = polar(spots[5] - 0.32, 5.1, TOP + 0.3); flute([[0.001, 0], [0.34, 0], [0.35, 0.03], [0.35, 0.3], [0.35, 0.5], [0.34, 0.7], [0.001, 0.7]], 3, new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(TAU / 4, 1.1, 0, 'YXZ')).setPosition(p.x, p.y + 0.04, p.z), false); addSolid(p.x + 0.3, p.z + 0.15, 0.5, -0.2, 1.1); }
  // A gutter that leads a thread of the lake out over the stair.
  const g = FROM + 2.5, G = polar(g, 0.05, TOP + 0.86);
  kit.beam(polar(g, WALL + 0.5, TOP + 0.7), polar(g, 0.12, TOP + 0.6), 0.34, 0.2, SAND); for (const s of [-1, 1]) { const o = vec(-Math.sin(g), 0, Math.cos(g)).multiplyScalar(0.14 * s); kit.beam(polar(g, WALL + 0.5, TOP + 0.84).add(o), polar(g, 0.12, TOP + 0.74).add(o), 0.07, 0.12, SAND); }
  // The columns are built of drums, one on another, and fluted; rain has streaked them, and all of it stands a hand deep in green water.
  const carved = `float thinly = 1.;
        /** Where a spot lies on the nearest column: the way round it, how high, which one; and whether it is on one at all. */
        vec4 onColumn(vec3 p){ vec2 c = p.xz - vec2(${f(X)}, ${f(Z)}); float each = 6.283185 / 9., k = floor((atan(c.y, c.x) - ${f(spots[0] - TAU * Math.floor(spots[0] / TAU))}) / each + .5), a = ${f(spots[0] - TAU * Math.floor(spots[0] / TAU))} + k * each; vec2 q = c - ${f(ROW)} * vec2(cos(a), sin(a));
          k = mod(k + 9., 9.); return vec4(atan(q.y, q.x), p.y - ${f(TOP)}, k, step(length(q), .6) * step(.03, p.y - ${f(TOP)})); }
        float shaft(vec4 on){ return on.w * smoothstep(.36, .42, on.y) * smoothstep(4.44, 4.38, on.y); }
        float drums(vec4 on){ float each = .82 + .17 * fract(on.z * .37); return abs(fract((on.y + on.z * .29) / each) - .5) * -each + .5 * each; } // how far to the next joint
        float carved(vec3 p){ vec4 on = onColumn(p); if (on.w < .5) return 0.; float along = abs(fract(on.x / 6.283185 * 20.) - .5) * 2., worn = smoothstep(.72, .35, solid(p * 1.7 + 4.)), joint = drums(on) - .02 * solid(p * 14.) * solid(p * 3.);
          return shaft(on) * (-.021 * (1. - along * along) * worn * thinly - .016 * smoothstep(.014, .002, joint)); }`;
  const weather = `{ vec4 on = onColumn(vStone); float up = on.w * shaft(on), along = abs(fract(on.x / 6.283185 * 20.) - .5) * 2.; { vec3 w = fwidth(vStone); thinly = smoothstep(.075, .025, length(w)); }
          float streak = solid(vec3(cos(on.x) * 5., vStone.y * .55 + on.z * 5., sin(on.x) * 5.)) * .6 + solid(vec3(cos(on.x) * 13., vStone.y * .9, sin(on.x) * 13. + on.z)) * .4;
          diffuseColor.rgb *= mix(vec3(.62, .6, .54), vec3(.96, .94, .9), smoothstep(.3, .62, solid(vStone * .8 + 21.) * .5 + solid(vStone * 3.1) * .5)); // old stone, never quite clean
          diffuseColor.rgb *= mix(vec3(1.), mix(vec3(.42, .44, .36), vec3(1.06, 1.04, 1.), smoothstep(.34, .6, streak)), on.w * .85);
          diffuseColor.rgb *= 1. - up * (.34 * (1. - along * along) * thinly + .42 * smoothstep(.016, .003, drums(on)) * smoothstep(.25, .6, solid(vStone * 2.3 + 31.)));
          diffuseColor.rgb *= mix(vec3(.4, .46, .34), vec3(1.), smoothstep(.1, .3, vStone.y + .1 * solid(vStone * 5.))); }`; // the tide mark
  const stone = moonstone('ruin', { ground: 0.5, carved, weather }), mesh = new THREE.Mesh(kit.geometry(), stone);
  mesh.castShadow = mesh.receiveShadow = true;
  scene.add(mesh);

  // Lily pads round about, with flowers that glow after dark.
  const pads = new Kit(5), buds = new Kit(6);
  for (let k = 0; k < (fine ? 64 : 34); k++) {
    const group = Math.floor(k / 6), q = random(40 + group), a = q() * TAU + (rnd() - 0.5) * 0.42, r = Math.max(R + 0.6, 7.6 + q() * 4 + (rnd() - 0.5) * 2.4), s = 0.2 + rnd() * 0.26, c = polar(a, r, 0.035 + rnd() * 0.012), turn = rnd() * TAU, from = pads.count, m = 18;
    if (Math.hypot(c.x - H.x, c.z - H.z) < 4) continue; // where boats go by
    const hue = [0.045 + rnd() * 0.03, 0.13 + rnd() * 0.07, 0.045];
    pads.vertex(c, vec(0, 1, 0), 0, 0, hue.map(v => v * 1.5));
    for (let i = 0; i <= m; i++) { const t = turn + 0.16 + i / m * (TAU - 0.32); pads.vertex(c.clone().add(vec(Math.cos(t) * s, 0.012 + 0.012 * Math.sin(t * 5), Math.sin(t) * s)), vec(0, 1, 0), 1, 0, hue); }
    for (let i = 0; i < m; i++) pads.index.push(from, from + i + 2, from + i + 1);
    if (k % 4 === 0) for (const [count, long, up, tone_] of [[9, 0.17, 0.35, [0.95, 0.42, 0.75]], [7, 0.13, 0.95, [1.05, 0.7, 0.9]]]) for (let i = 0; i < count; i++) { const t = i / count * TAU + up, o = vec(Math.cos(t), up, Math.sin(t)).normalize(), side = vec(-Math.sin(t), 0, Math.cos(t)).multiplyScalar(0.035), mid = c.clone().addScaledVector(o, long * 0.55), tip = c.clone().addScaledVector(o, long).add(vec(0, 0.02, 0)), base = c.clone().add(vec(0, 0.02, 0)); buds.quad(base, mid.clone().add(side), tip, mid.clone().sub(side), [0, 0, 1, 1], tone_); }
  }
  const green = patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, side: THREE.DoubleSide }), 'lily', shader => { shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vPad;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPad = vec2(uv.x, position.x * 9. + position.z * 13.);'); shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vPad;').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= .8 + .4 * smoothstep(.6, 1., sin(vPad.y * 3.)) + .5 * smoothstep(.85, 1., vPad.x);'); }), petal = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.6, emissive: 0xff7ac8 });
  byHour((k, night) => { petal.emissiveIntensity = 0.05 + 0.75 * night; });
  for (const [k, m] of [[pads, green], [buds, petal]]) { const o = new THREE.Mesh(k.geometry(), m); o.receiveShadow = true; o.userData.unmirrored = true; scene.add(o); }
  addPool(polar(FROM + 1, 1.5, 1.2), 0.8);
  return G;
}

/** Water that falls: threads running down a narrow sleeve. */
const falling = (from, to, r) => { const long = from.y - to; return new THREE.Mesh(new THREE.CylinderGeometry(r * 0.55, r, long, 14, 12, true).translate(from.x, to + long / 2, from.z), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uTime: time },
  vertexShader: `varying vec2 vAt; uniform float uTime; void main(){ vAt = vec2(uv.x, (1. - uv.y) * ${f(long)}); vec3 p = position; p.xz += .05 * vec2(sin(vAt.y * 2.1 - uTime * 6.), cos(vAt.y * 1.7 - uTime * 5.)) * min(1., vAt.y * .4); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
  fragmentShader: `varying vec2 vAt; uniform float uTime; ${NOISE_GLSL} void main(){ float fast = sqrt(vAt.y * 3. + .4); float a = vnoise(vec2(vAt.x * 26., fast * 5. - uTime * 6.5)), b = vnoise(vec2(vAt.x * 9., fast * 9. - uTime * 11.)); float k = smoothstep(.45, .95, a * .65 + b * .5) * smoothstep(0., .15, vAt.y) * smoothstep(${f(long)}, ${f(long - 0.5)}, vAt.y + .3 * vnoise(vec2(vAt.x * 14., uTime * 3.))); gl_FragColor = vec4(vec3(.42, .8, .88) * k * .55, 1.); }` })); };

/** GLSL: true in the stair's well and in the way to the hall, where there is no water. */
const DRY = `bool dry(vec3 p){ vec2 s = p.xz - vec2(${f(X)}, ${f(Z)}); float on = dot(s, vec2(${f(Math.cos(WAY))}, ${f(Math.sin(WAY))})), side = abs(dot(s, vec2(${f(Math.sin(WAY))}, ${f(-Math.cos(WAY))}))); return length(s) < ${f(WALL + 0.1)} || on > 0. && on < ${f(P.to + 1)} && side < ${f(P.half + 0.1)} && p.y < ${f(LOW + P.tall + 0.1)}; }`;

/** The lake as seen from the hall: a green deep with light coming down, and forests of weed standing one behind the other. */
function lake() {
  const g = new THREE.SphereGeometry(16, 40, 20, 0, TAU, 0, 2.1).translate(H.x, LOW + 1.5, H.z);
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { uTime: time, uWakeful: wakeful, uDay: { value: 1 } }, vertexShader: 'varying vec3 vAt; void main(){ vAt = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec3 vAt; uniform float uTime, uWakeful, uDay; ${NOISE_GLSL} ${NET} ${DRY}
      void main(){ if (dry(vAt)) discard; vec3 e = cameraPosition - vec3(${f(H.x)}, ${f(LOW)}, ${f(H.z)}), d = normalize(vAt - cameraPosition); float turn = atan(d.z, d.x);
        float up = clamp(d.y * .5 + .5, 0., 1.); vec3 far_ = mix(vec3(.004, .045, .07), vec3(.05, .36, .4), smoothstep(.35, .95, up)); // light from above
        float rays = 0.; for (int k = 0; k < 2; k++) { float t = turn * (7. + 5. * float(k)) + d.y * 1.6; rays += pow(vnoise(vec2(t, uTime * .11 + float(k) * 9.)), 3.); } far_ += vec3(.08, .4, .42) * rays * smoothstep(.36, .8, up) * .8;
        float a = dot(d.xz, d.xz), b = dot(e.xz, d.xz), c = dot(e.xz, e.xz); vec3 col = far_;
        for (int k = 3; k >= 0; k--) { float rad = 10.2 + 2. * float(k), t = (-b + sqrt(max(b * b - a * (c - rad * rad), 0.))) / a; vec3 p = e + d * t; float ang = atan(p.z, p.x), y = p.y + 1.2, haze = exp(-.34 * (float(k) + .6));
          if (y < 0. + .25 * sin(ang * 9. + float(k))) { col = mix(far_ * .6, vec3(.05, .1, .075) * (.6 + .8 * net(p.xz * .7)), haze); continue; } // the bed of the lake
          for (int j = 0; j < 2; j++) { float n = 15. + 7. * float(k) + 11. * float(j), cell = floor(ang / 6.28318 * n + float(j) * .5), h = hash21(vec2(cell, float(k) * 7. + float(j))); if (h < .3) continue;
            float tall = 2.2 + 7. * h * h, sway = (sin(uTime * .5 + h * 20. + y * .7) * .16 + sin(uTime * 1.1 + y * 1.7 + h * 9.) * .05) * y * .35, x = ((fract(ang / 6.28318 * n + float(j) * .5) - .5) / n * 6.28318 * rad) + sway + (h - .5) * .5, side = x / (.16 + .1 * h), beat = fract(y * (1.1 + .5 * h) + h * 5. + (side > 0. ? .5 : 0.)), wide = (.13 + 1.5 * pow(beat, .6) * pow(1. - beat, .9)) * smoothstep(tall, tall - 1.6, y);
            float in_ = abs(side) / max(wide, .001), on = smoothstep(1., .8, in_) * step(y, tall); vec3 green = mix(vec3(.02, .13, .07), vec3(.1, .34, .13), y / 8.) * (.62 + .45 * smoothstep(0., .5, in_) + .25 * step(0., side)) * (1. + net(p.xy * .5)); col = mix(col, mix(far_, green, haze), on); }
          vec2 q = vec2(ang * rad * 1.3, p.y * 1.3 - uTime * (.07 + .03 * float(k))), i = floor(q), r = fract(q) - .5; float h = hash21(i + float(k) * 31.); // small lights adrift
          if (h > .72) { r -= (vec2(hash21(i + 3.), hash21(i + 8.)) - .5) * .6; col += mix(vec3(.2, 1., .8), vec3(.7, .5, 1.), step(.9, h)) * smoothstep(.07, .0, length(r)) * haze * (.5 + .5 * sin(uTime * 1.3 + h * 60.)) * (1.2 + uWakeful * 2.); } }
        gl_FragColor = vec4(col * mix(.6, 1., uDay) * (1. + .25 * uWakeful), 1.); }` });
  byHour((k, night) => { m.uniforms.uDay.value = 1 - night; });
  return new THREE.Mesh(g, m);
}

/** Fish: some go round the hall outside, some climb in the pillar of water. All of them carry a little light. */
function shoal(fine) {
  const shape = fishShape(fine), g = new THREE.InstancedBufferGeometry(), rnd = random(177), out = fine ? 84 : 44, up = fine ? 46 : 26, orbit = [], swim = [], one = [], two = [];
  const HUES = [[[0.1, 0.9, 0.95], [0.02, 0.2, 0.5]], [[1, 0.5, 0.12], [0.6, 0.1, 0.05]], [[0.55, 0.4, 1], [0.12, 0.08, 0.5]], [[1, 0.85, 0.3], [0.25, 0.5, 0.1]], [[0.95, 0.4, 0.7], [0.4, 0.06, 0.3]]];
  g.index = shape.index; for (const k of ['position', 'uv']) g.setAttribute(k, shape.attributes[k]); g.setAttribute('normal2', shape.attributes.normal);
  for (let i = 0; i < out + up; i++) {
    const school = random(500 + Math.floor(i / 7)), wild = i % 7, c = HUES[Math.floor(school() * 5)], inner = i >= out;
    orbit.push(inner ? 0.28 + rnd() * 0.55 : 9.7 + school() * 2.6 + (rnd() - 0.5) * 0.7, inner ? rnd() * 6.7 : 0.9 + school() * 3.4 + (rnd() - 0.5) * 0.8, inner ? rnd() * TAU : school() * TAU + wild * 0.055 + (rnd() - 0.5) * 0.04, inner ? 0.14 + rnd() * 0.1 : (0.2 + school() * 0.3) * (wild ? 1 : 1.05));
    swim.push((school() < 0.5 ? -1 : 1) * (inner ? 0.9 + rnd() * 0.5 : 0.05 + 0.05 * school()), inner ? 0.22 + rnd() * 0.3 : 0, rnd());
    one.push(...c[0]); two.push(...c[1]);
  }
  for (const [name, list, size] of [['orbit', orbit, 4], ['swim', swim, 3], ['one', one, 3], ['two', two, 3]]) g.setAttribute(name, new THREE.InstancedBufferAttribute(new Float32Array(list), size));
  g.instanceCount = out + up;
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { uTime: time, uWakeful: wakeful },
    vertexShader: `attribute vec4 orbit; attribute vec3 swim, normal2, one, two; uniform float uTime, uWakeful; varying vec3 vBody, vOne, vTwo, vN, vAt; varying vec2 vPart; varying float vFar, vOwn;
      void main(){ bool inner = orbit.x < 2.; float s = orbit.w, t = orbit.z + uTime * swim.x, way = sign(swim.x), y = inner ? mod(orbit.y + uTime * swim.y * (1. + 0. * uWakeful), 6.7) + .45 : orbit.y + sin(uTime * .3 + swim.z * 20.) * .3, r = orbit.x + sin(uTime * .41 + swim.z * 9.) * (inner ? .05 : .25);
        vec3 on = vec3(-sin(t) * way, inner ? .35 : 0., cos(t) * way); on = normalize(on); vec3 side = vec3(cos(t), 0., sin(t)), top = normalize(cross(side, on)) * way * -1.; if (top.y < 0.) top = -top;
        vec3 q = position; if (uv.x > 3.) q.y += sin(uTime * 8. + swim.z * 50.) * .05 * uv.y; q.z += sin(uTime * (9. - s * 6.) + swim.z * 60. + position.x * 5.) * .12 * smoothstep(.25, -.6, position.x); q *= s;
        vec3 p = vec3(${f(H.x)}, ${f(LOW)}, ${f(H.z)}) + vec3(cos(t) * r, y, sin(t) * r) + on * q.x + top * q.y + side * q.z;
        vec3 n = on * normal2.x + top * normal2.y + side * normal2.z; vAt = p; vBody = position; vPart = uv; vOne = one; vTwo = two; vN = n; vOwn = swim.z; vFar = inner ? 0. : smoothstep(9., 14., r);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
    fragmentShader: `varying vec3 vBody, vOne, vTwo, vN, vAt; varying vec2 vPart; varying float vFar, vOwn; uniform float uWakeful; ${NOISE_GLSL} ${FISH_GLSL} ${DRY}
      void main(){ if (dry(vAt)) discard; float gloss, cut; vec3 c = fishCoat(vBody, vPart, vOne, vTwo, vOwn < .35 ? 4. : 0., vOwn, gloss, cut); if (cut < .5) discard; c *= (.62 + .6 * smoothstep(-.6, 1., normalize(vN).y)) * (1. + .35 * uWakeful); gl_FragColor = vec4(mix(c * 1.15, vec3(.015, .16, .19), vFar * .75), 1.); }` }));
  mesh.frustumCulled = false;
  return mesh;
}

/** Lanterns that swim: bells of light that open and close, with trailing threads. */
function jellies(fine) {
  const kit = new Kit(2), n = fine ? 14 : 8, g = new THREE.InstancedBufferGeometry(), rnd = random(66), place = [], hue = [];
  kit.lathe([[0.36, -0.1], [0.37, 0], [0.33, 0.12], [0.24, 0.22], [0.12, 0.28], [0.001, 0.3]], 16, [1, 1, 1]);
  for (let k = 0; k < 7; k++) { const a = k / 7 * TAU, r = k % 2 ? 0.3 : 0.14, c = Math.cos(a), s = Math.sin(a); kit.sheet((u, v) => vec(c * r + (u - 0.5) * 0.03 * s, -0.05 - v * (k % 2 ? 0.9 : 1.3), s * r - (u - 0.5) * 0.03 * c), 1, 8, [0.6, 0.6, 0.6]); }
  const shape = kit.geometry(); g.index = shape.index; for (const k of ['position', 'color']) g.setAttribute(k, shape.attributes[k]);
  for (let i = 0; i < n; i++) { const a = WAY + Math.PI + BAY * (1 + (i * 3.37) % 8) + (rnd() - 0.5) * 0.3; place.push(Math.cos(a) * (10 + rnd() * 2.5), 1 + rnd() * 3.6, Math.sin(a) * (10 + rnd() * 2.5), 0.6 + rnd() * 0.8); hue.push(...[[0.35, 0.85, 1], [1, 0.5, 0.85], [0.6, 0.5, 1]][i % 3]); }
  g.setAttribute('place', new THREE.InstancedBufferAttribute(new Float32Array(place), 4)); g.setAttribute('hue', new THREE.InstancedBufferAttribute(new Float32Array(hue), 3)); g.instanceCount = n;
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uTime: time, uWakeful: wakeful },
    vertexShader: `attribute vec4 place; attribute vec3 hue, color; uniform float uTime, uWakeful; varying vec3 vHue; void main(){ float t = uTime * (.8 + .3 * place.w) + place.x * 3., beat = sin(t), low = smoothstep(0., -1.2, position.y); vec3 p = position; p.xz *= 1. + .16 * beat * smoothstep(.3, -.1, position.y); p.x += sin(uTime * 1.1 + p.y * 4. + place.z) * .12 * low; p.z += cos(uTime * .9 + p.y * 3.) * .1 * low; p *= place.w;
      p += vec3(${f(H.x)}, ${f(LOW)}, ${f(H.z)}) + place.xyz + vec3(sin(uTime * .1 + place.w * 9.) * .7, sin(uTime * .17 + place.x) * .7 - .06 * cos(t), cos(uTime * .12 + place.w * 7.) * .5); vHue = hue * color * (.32 + .3 * smoothstep(.25, -.12, position.y) * step(-.2, position.y)) * (1. + .3 * beat + .8 * uWakeful); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
    fragmentShader: 'varying vec3 vHue; void main(){ gl_FragColor = vec4(vHue, 1.); }' }));
  mesh.frustumCulled = false;
  return mesh;
}

/** Half of a great shell: ribs that fan out from the hinge. */
function valve(kit, size, up, colour) {
  kit.sheet((u, v) => { const a = (u - 0.5) * 2.75, r = size * v ** 0.8 * (1 - 0.13 * Math.abs(u - 0.5) * 2) * (1 + 0.035 * Math.cos(a * 14)), cup = Math.sin(Math.min(1, v * 0.98) * Math.PI * 0.62) * 0.34 * Math.cos(a * 0.62), rib = 0.05 * Math.cos(a * 14) * v; return vec(Math.sin(a) * r, up * (cup + rib) * size * (0.62 + 0.38 * (1 - v)) , Math.cos(a) * r); }, 48, 12, colour, { trim: (u, v) => colour.map((c, i) => c * mix(1.15, [0.8, 0.62, 0.72][i], v * (0.6 + 0.4 * Math.sin(v * 24)))) });
}

export function addRuin(scene, tex, quality) {
  const fine = quality.town === 1, spout = ring(scene, fine), shaft = new THREE.Group(), hall = new THREE.Group(), rnd = random(31);
  const down = new Nook(41, fine ? 1 : 0.6), below = new Nook(43, fine ? 1 : 0.6), materials = nookMaterials(tex);
  // -- the stair and its well
  const turns = TAU * RUIN.turns, steps = 42, shadeDown = (x, y, z) => 0.05 + 0.27 * smooth(-7, 0.4, y);
  /** A scallop of bronze on the wall, open towards the room, with a round light lying in it. \`a\` which way it hangs, \`r\` how far out. */
  const scallop = (nook, at, r, a, up, k, blue) => {
    const metal = [0.5, 0.62, 0.46], put = (side, out, y) => { const p = at(a, r - out, up + y); return vec(p.x - Math.sin(a) * side, p.y, p.z + Math.cos(a) * side); };
    nook.brass.sheet((u, v) => { const t = (u - 0.5) * 2.5, rib = Math.cos(t * 13), g = 0.27 * v ** 0.75 * (1 + 0.045 * rib); return put(Math.sin(t) * g, 0.02 + 0.15 * v * v + 0.012 * rib * v, -0.13 + Math.cos(t) * g); }, fine ? 64 : 40, 8, metal);
    for (const s of [-1, 1]) nook.brass.pole(Array.from({ length: 15 }, (_, i) => { const t = i / 14 * 7.2, c = 0.075 - 0.0075 * t; return put(s * (0.085 + Math.cos(t) * c), 0.03, -0.2 + Math.sin(t) * c); }), 0.013, 6, metal); // two curls under it
    nook.brass.pole([put(0, 0, -0.38), put(0, 0.035, -0.26), put(0, 0.05, -0.13)], [0.012, 0.024, 0.034], 8, metal);
    nook.glow.add(new THREE.SphereGeometry(0.098, fine ? 24 : 16, fine ? 16 : 12), new THREE.Matrix4().setPosition(put(0, 0.17, -0.02)), blue ? [0.4, 1.1, 1.05] : [1.3, 0.86, 0.5]);
  };
  for (const [k, p] of STAIR_LAMPS.entries()) { down.shine(vec(p.x, p.y, p.z), 0.75, k % 2 ? CYAN : GOLD, false); scallop(down, polar, WALL - 0.03, p.a, p.y, k, k % 2); }
  down.shine(vec(X, LOW + 1, Z), 0.8, CYAN, false);
  const wall = new Nook(44, 1); wall.lamps = down.lamps;
  wall.stone.lathe([[WALL, LOW - 0.02], ...Array.from({ length: 14 }, (_, i) => [WALL, mix(LOW, TOP, (i + 0.5) / 14)]), [WALL, TOP + 0.02]].map(([r, y]) => [r, y]), fine ? 64 : 40, DEEP, { inside: true });
  for (let i = 0; i < wall.stone.position.length; i += 3) { wall.stone.position[i] += X; wall.stone.position[i + 2] += Z; }
  const under = q => TOP - (TOP - LOW) * q / turns - 0.5; // the stair's smooth underside
  down.stone.sheet((u, v) => polar(FROM + u * turns, mix(WALL + 0.02, WELL + 0.02, v), under(u * turns)), fine ? 90 : 54, 4, DEEP.map(c => c * 0.8));
  for (let i = 0; i < steps; i++) {
    const q0 = i / steps * turns, q1 = (i + 1) / steps * turns, y = stairAt((q0 + q1) / 2), before = i ? stairAt(q0 - 0.01) : TOP, tint = 0.85 + rnd() * 0.35, c = DEEP.map(v => v * tint), at = (q, r, y_) => polar(FROM + q, r, y_);
    const inner = WELL + 0.02, outer = WALL + 0.02, half = (q0 + q1) / 2;
    for (const [a, b] of [[q0, half], [half, q1]]) { down.stone.quad(at(a, inner, y), at(b, inner, y), at(b, outer, y), at(a, outer, y), [0, 0, 1, 1], c); down.stone.quad(at(b, inner, y), at(a, inner, y), at(a, inner, under(a)), at(b, inner, under(b)), [0, 0, 1, 1], c, [0.8, 0.8, 0.5, 0.5]); }
    down.stone.quad(at(q0, inner, before), at(q0, inner, y), at(q0, outer, y), at(q0, outer, before), [0, 0, 1, 1], c, [0.75, 0.5, 0.5, 0.75]); // the front of the step above
  }
  { const y = q => TOP + 0.02 - (TOP - LOW) * clamp(q / turns), n = fine ? 80 : 44, edge = (r, h) => (u, v) => polar(FROM + u * turns, r, y(u * turns) + mix(-0.05, h, v)); // a low wall along the well
    for (const r of [WELL - 0.03, WELL + 0.11]) down.stone.sheet(edge(r, 0.62), n, 2, DEEP);
    down.stone.pole(Array.from({ length: n + 1 }, (_, i) => polar(FROM + i / n * turns, WELL + 0.04, y(i / n * turns) + 0.66)), 0.105, 7, DEEP.map(c => c * 1.2)); }
  // -- the way between
  { const line = [[-P.half, 0], [-P.half, P.spring * 0.5], ...Array.from({ length: 13 }, (_, i) => { const a = Math.PI * (1 - i / 12); return [Math.cos(a) * P.half, P.spring + Math.sin(a) * (P.tall - P.spring)]; }), [P.half, P.spring * 0.5], [P.half, 0]], n = line.length - 1, c = Math.cos(WAY), s = Math.sin(WAY), put = (on, side, up) => vec(X + c * on + s * side, LOW + up, Z + s * on - c * side);
    const ends = side => [Math.sqrt(WALL * WALL - side * side) - 0.05, H.far - Math.sqrt(H.r * H.r - side * side) + 0.05];
    below.stone.sheet((u, v) => { const g = u * n, i = Math.min(n - 1, Math.floor(g)), k = g - i, side = mix(line[i][0], line[i + 1][0], k), up = mix(line[i][1], line[i + 1][1], k), [a, b] = ends(side); return put(mix(a, b, v), side, up); }, n * 2, 8, DEEP);
    for (const [end, out] of [[0, -0.04], [1, 0.04]]) below.stone.pole(line.map(([side, up]) => { const e = ends(side)[end]; return put(e + out, side * 1.07, up * 1.02); }), 0.13, 8, SAND);
    below.stone.quad(put(WALL - 0.4, -P.half, 0.004), put(WALL - 0.4, P.half, 0.004), put(P.to + 0.5, P.half, 0.004), put(P.to + 0.5, -P.half, 0.004), [0, 0, 1, 1], DEEP);
    below.shine(put(P.to - 1.4, 0, 2.7), 0.45, CYAN, false); }
  { const base = down.stone.count; for (let j = 0; j <= 6; j++) for (let k = 0; k <= 40; k++) down.stone.vertex(polar(k / 40 * TAU, j / 6 * (WALL + 0.02), LOW), vec(0, 1, 0), k, j, DEEP); for (let j = 0; j < 6; j++) for (let k = 0; k < 40; k++) { const a = base + j * 41 + k; down.stone.index.push(a, a + 1, a + 41, a + 41, a + 1, a + 42); } }
  down.stone.at.makeTranslation(X, LOW, Z); down.stone.lathe([[0.95, 0], [0.95, 0.24], [0.9, 0.3], [0.78, 0.3], [0.74, 0.26], [0.74, 0.1]], 28, SAND); down.stone.at.identity(); addSolid(X, Z, 0.85, LOW - 1, LOW + 1.2);

  // -- the hall
  const lights = Array.from({ length: 9 }, (_, k) => WAY + Math.PI + (k + 0.5) * BAY);
  for (const [k, a] of lights.entries()) { below.shine(round(a, HALL_LAMPS.r, HALL_LAMPS.up), 0.62, k % 2 ? CYAN : GOLD, false); scallop(below, (t, r, up) => round(t, r, up), H.r - 0.28, a, HALL_LAMPS.up, k, k % 2); }
  for (const [up, k] of [[1.4, 0.5], [4.6, 0.75]]) below.shine(round(0, 0, up), k, CYAN, false);
  const shell = new Nook(45, 1), stops = fine ? 26 : 18, rim = 1.55; shell.lamps = below.lamps;
  { const highest = H.spring + (H.high - H.spring) * Math.sqrt(1 - (rim / H.r) ** 2), line = Array.from({ length: stops + 1 }, (_, i) => { const up = i / stops * highest; return [domeAt(up), up]; });
    shell.stone.at.makeTranslation(H.x, LOW, H.z); shell.stone.lathe(line, fine ? 108 : 72, DEEP.map(c => c * 0.95), { inside: true }); shell.stone.at.identity();
    for (const a of lights) { // ribs that meet in a ring at the top
      const side = (r, up, s) => { const p = round(a, r, up); return vec(p.x - Math.sin(a) * s, p.y, p.z + Math.cos(a) * s); }, p = line.filter((_, i) => i % 2 === 0 || i === stops), ring = (up, profile) => { const c = round(a, domeAt(up) - 0.08, up); below.stone.at.makeTranslation(c.x, c.y, c.z); below.stone.lathe(profile, fine ? 24 : 16, SAND); below.stone.at.identity(); };
      below.stone.pole(p.map(([r, up]) => side(r - 0.05, up, 0)), p.map((_, i) => 0.17 - 0.06 * i / p.length), fine ? 12 : 8, SAND); // three shafts grown together
      for (const s of [-1, 1]) below.stone.pole(p.map(([r, up], i) => side(r - 0.01, up, s * (0.19 - 0.07 * i / p.length))), p.map((_, i) => 0.085 - 0.03 * i / p.length), 8, SAND);
      ring(0, [[0.44, 0], [0.44, 0.16], [0.4, 0.2], [0.39, 0.24], [0.42, 0.28], [0.42, 0.33], [0.35, 0.39], [0.31, 0.42], [0.33, 0.46], [0.3, 0.5], [0.2, 0.52]]);
      ring(2.06, [[0.2, 0], [0.3, 0.02], [0.33, 0.06], [0.3, 0.1], [0.2, 0.12]]);
      ring(FRIEZE[0] - 0.46, [[0.16, 0], [0.27, 0.02], [0.29, 0.05], [0.26, 0.08], [0.27, 0.16], [0.33, 0.27], [0.42, 0.34], [0.43, 0.42], [0.2, 0.43]]);
    }
    for (const [up, thick] of [[FRIEZE[0], 0.065], [FRIEZE[0] - 0.1, 0.035], [FRIEZE[1], 0.055]]) below.stone.pole(Array.from({ length: 109 }, (_, i) => round(i / 108 * TAU, domeAt(up) - 0.01, up)), thick, 8, SAND);
    below.stone.pole(Array.from({ length: 49 }, (_, i) => round(i / 48 * TAU, rim, highest)), 0.16, 10, SAND);
    below.top = highest; }
  for (let k = 1; k < 9; k++) { // tracery in the windows
    const a = WAY + Math.PI + k * BAY, W = WINDOW, on = (s, up, in_ = 0.02) => round(a + s / H.r, domeAt(up) - in_, up), arch = Array.from({ length: 29 }, (_, i) => { const t = Math.PI * (1 - i / 28); return [Math.cos(t) * W.half, W.spring + Math.sin(t) * (W.top - W.spring)]; });
    for (const [out, in_, thick] of [[0.075, 0.02, 0.085], [-0.03, 0.06, 0.045]]) below.stone.pole([[-W.half, W.sill], [-W.half, 1.5], ...arch, [W.half, 1.5], [W.half, W.sill]].map(([s, up]) => on(s * (1 + out / W.half), up + (up > W.spring ? out * (up - W.spring) / (W.top - W.spring) : 0), in_)), thick, 10, SAND);
    { const c = on(0, W.top + 0.05, 0.1), m = new THREE.Matrix4().makeRotationY(-a).setPosition(c); below.stone.at.copy(m); below.stone.beam(vec(0.06, -0.16, 0), vec(-0.02, 0.2, 0), 0.24, 0.2, SAND, 1.35); below.stone.at.identity(); } // the stone that holds the arch
    { const S = [[0.02, -0.14], [0.2, -0.13], [0.25, -0.1], [0.27, -0.05], [0.25, 0.0], [0.23, 0.02], [0.02, 0.03]]; below.stone.sheet((u, v) => { const t = v * (S.length - 1), i = Math.min(S.length - 2, Math.floor(t)), k = t - i, s = mix(-W.half - 0.26, W.half + 0.26, u); return on(s, W.sill + mix(S[i][1], S[i + 1][1], k), mix(S[i][0], S[i + 1][0], k)); }, 12, (S.length - 1) * 2, SAND); for (const s of [-1, 1]) below.stone.beam(on(s * (W.half + 0.16), W.sill - 0.42, 0.06), on(s * (W.half + 0.16), W.sill - 0.13, 0.12), 0.16, 0.16, SAND, 1.25); }
    const bronze = [0.5, 0.62, 0.46]; for (const s of [-0.48, 0.48]) below.brass.pole([on(s, W.sill), on(s, 1.6), on(s, 2.9), on(s * 0.9, W.top - 0.35)], 0.028, 8, bronze); below.brass.pole([on(-W.half, 2.5), on(0, 2.5), on(W.half, 2.5)], 0.024, 8, bronze); below.brass.pole(Array.from({ length: 41 }, (_, i) => on(Math.cos(i / 40 * TAU) * 0.46, 3.55 + Math.sin(i / 40 * TAU) * 0.52)), 0.026, 8, bronze);
    for (const [s, up] of [[-0.48, 2.5], [0.48, 2.5]]) below.brass.add(new THREE.SphereGeometry(0.055, 12, 8), new THREE.Matrix4().setPosition(on(s, up)), bronze); // where the bars cross
  }
  { const n = fine ? 90 : 54, rings = 10, base = shell.stone.count; for (let j = 0; j <= rings; j++) for (let k = 0; k <= n; k++) shell.stone.vertex(round(k / n * TAU, mix(0, H.r + 0.05, j / rings), 0), vec(0, 1, 0), k, j, DEEP); for (let j = 0; j < rings; j++) for (let k = 0; k < n; k++) { const a = base + j * (n + 1) + k; shell.stone.index.push(a, a + 1, a + n + 1, a + n + 1, a + 1, a + n + 2); } }
  // The pillar of water in the middle, in its basin.
  { const B = H.basin, line = [[B + 0.12, 0], [B + 0.12, 0.07], [B + 0.07, 0.1], [B - 0.02, 0.13], [B - 0.08, 0.2], [B - 0.03, 0.3], [B + 0.03, 0.4], [B + 0.02, 0.44], [B + 0.09, 0.47], [B + 0.12, 0.53], [B + 0.08, 0.6], [B - 0.04, 0.62], [B - 0.2, 0.6], [B - 0.27, 0.55], [B - 0.31, 0.4], [B - 0.32, 0.2]], c = new THREE.CatmullRomCurve3(line.map(([r, y]) => vec(r, y, 0)), false, 'centripetal'); // its bowl is carved in swelling petals
    below.stone.sheet((u, v) => { const p = c.getPoint(v), a = -u * TAU, swell = smooth(0.17, 0.23, p.y) * smooth(0.44, 0.38, p.y) * (p.x > B - 0.15 ? 1 : 0), across = (u * 40) % 1 * 2 - 1; return round(a, p.x + swell * (0.07 * (1 - across * across) - 0.02), p.y); }, fine ? 320 : 240, fine ? 26 : 20, SAND, { trim: (u, v) => { const p = c.getPoint(v), across = Math.abs((u * 40) % 1 * 2 - 1), deep = smooth(0.15, 0.23, p.y) * smooth(0.46, 0.38, p.y) * (p.x > B - 0.15 ? 1 : 0); return SAND.map(k => k * (1 - 0.72 * deep * across ** 5) * (p.x > B - 0.15 && p.y < 0.45 ? 0.8 : 1.05)); } }); }
  addSolid(H.x, H.z, H.basin + 0.05, LOW - 1, LOW + 8);
  const pillar = new THREE.Mesh(new THREE.CylinderGeometry(1.08, 1.08, 7.1, fine ? 48 : 28, 1, true).translate(H.x, LOW + 3.95, H.z), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uTime: time, uWakeful: wakeful },
    vertexShader: 'varying vec3 vAt, vN; void main(){ vAt = position; vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec3 vAt, vN; uniform float uTime, uWakeful; ${NOISE_GLSL} void main(){ vec3 d = normalize(vAt - cameraPosition), n = normalize(vN); float a = atan(n.z, n.x), y = vAt.y; float w = vnoise(vec2(a * 3., y * .8 - uTime * .9)) + .5 * vnoise(vec2(a * 7. + 3., y * 2.1 - uTime * 1.6)); n = normalize(n + (w - .75) * .5 * vec3(-n.z, .4, n.x));
      float edge = pow(1. - abs(dot(n, d)), 2.5), glint = pow(smoothstep(.75, 1.25, w), 3.); vec3 c = mix(vec3(.03, .3, .36), vec3(.45, .95, 1.), edge) + glint * vec3(.3, .6, .6); gl_FragColor = vec4(c * (1. + .5 * uWakeful), clamp(.1 + edge * .5 + glint * .22, 0., 1.)); }` }));
  pillar.renderOrder = 3;
  const pond = springWater(H.basin - 0.3, [0.8, 1, 1]), bottom = springWater(0.74, [0.8, 1, 1]);
  pond.position.set(H.x, LOW + 0.46, H.z); bottom.position.set(X, LOW + 0.22, Z);
  // The skylight, and light that comes down from it.
  const sky = dreamWater(rim, [1.5, 1.35, 1.2]); sky.rotation.x = Math.PI; sky.position.set(H.x, LOW + below.top + 0.05, H.z);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(rim * 0.95, 4.4, below.top, 40, 1, true).translate(H.x, LOW + below.top / 2, H.z), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending, uniforms: { uTime: time }, vertexShader: 'varying vec3 vN, vAt; varying vec2 vU; void main(){ vN = normal; vAt = position; vU = uv; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec3 vN, vAt; varying vec2 vU; uniform float uTime; ${NOISE_GLSL} void main(){ float e = pow(abs(dot(normalize(vN.xz), normalize((vAt - cameraPosition).xz))), 1.5), s = pow(vnoise(vec2(vU.x * 34., uTime * .16)), 2.) + .5 * pow(vnoise(vec2(vU.x * 71. + 5., uTime * .21)), 2.); gl_FragColor = vec4(vec3(.2, .62, .6) * e * s * vU.y * vU.y * .42, 1.); }` }));
  beam.renderOrder = 4;

  // The shell on its stone, at the far side, with a pearl in it that wakes.
  const shellAt = round(WAY, H.r - 1.85, 0), lid = new THREE.Group(), base = new Nook(47, 1), cover = new Nook(48, 1), frame = new THREE.Matrix4().makeRotationY(-WAY - Math.PI / 2 ).setPosition(shellAt); base.lamps = cover.lamps = below.lamps;
  base.stone.at.copy(frame); base.stone.lathe([[0.85, 0], [0.85, 0.14], [0.7, 0.2], [0.66, 0.6], [0.78, 0.68], [0.78, 0.76], [0.001, 0.78]], 9, SAND);
  const cup = new Nook(49, 1), lining = nacre(wakeful, vec(0, 1.02, 0.1).applyMatrix4(frame)); cup.lamps = below.lamps; cup.stone.at.copy(frame).multiply(new THREE.Matrix4().makeTranslation(0, 1.0, -0.62)); valve(cup.stone, 1.2, -0.62, PEARL);
  valve(cover.stone, 1.2, 0.72, PEARL.map(c => c * 0.8));
  cover.lamps = below.lamps.map(([p, k, c]) => [p.clone().applyMatrix4(new THREE.Matrix4().makeRotationY(-WAY - Math.PI / 2).setPosition(vec(0, 1.0, -0.62).applyMatrix4(frame)).invert()), k, c]); // as its lid sees them
  lid.add(cover.build({ stone: nacre(wakeful, vec(0, 1.02, 0.1).applyMatrix4(frame), true) }, () => 0.2)); lid.position.copy(vec(0, 1.0, -0.62).applyMatrix4(frame)); lid.rotation.order = 'YXZ'; lid.rotation.y = -WAY - Math.PI / 2;
  const shine = new THREE.MeshBasicMaterial({ color: 0xffffff }), pearl = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 18), patch(shine, 'pearl', shader => {
    shader.uniforms.uWakeful = wakeful; shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vN, vSee;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvN = normal; vSee = cameraPosition - (modelMatrix * vec4(position, 1.)).xyz;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vN, vSee; uniform float uTime, uWakeful; ${NOISE_GLSL}`).replace('#include <color_fragment>', `vec3 n = normalize(vN), eye = normalize(vSee), back = reflect(-eye, n); float look = dot(n, eye), swirl = vnoise(n.xy * 2.3 + uTime * .13) + .5 * vnoise(n.zy * 5. - uTime * .17 + 4.);
      vec3 film = .5 + .5 * cos(6.28318 * (look * .9 + swirl * .5) + vec3(0., 2.1, 4.2)), body = mix(vec3(.9, .86, .84), film, .3) * (.3 + .42 * smoothstep(-.7, .9, n.y));
      body += vec3(.1, .5, .55) * pow(1. - max(look, 0.), 2.5) * .8 + 1.1 * smoothstep(.93, .985, dot(back, normalize(vec3(.35, .85, .3)))) + vec3(1., .8, .5) * .5 * smoothstep(.95, .99, dot(back, normalize(vec3(-.7, .4, -.5))));
      diffuseColor.rgb = body + uWakeful * (vec3(.55, .75, .8) * (.35 + .65 * max(look, 0.)) + film * .25 * swirl);`); }));
  pearl.position.copy(vec(0, 1.02, 0.1).applyMatrix4(frame));
  addSolid(shellAt.x, shellAt.z, 0.95, LOW - 1, LOW + 3);
  // Two benches, and what the lake has brought in.
  for (const a of [WAY + 1.15, WAY - 1.15]) { const p = round(a, H.r - 1.5, 0), side = vec(-Math.sin(a), 0, Math.cos(a)); below.stone.beam(p.clone().addScaledVector(side, -0.95).add(vec(0, 0.44, 0)), p.clone().addScaledVector(side, 0.95).add(vec(0, 0.44, 0)), 0.5, 0.12, SAND); for (const s of [-0.65, 0.65]) below.stone.beam(p.clone().addScaledVector(side, s), p.clone().addScaledVector(side, s).add(vec(0, 0.4, 0)), 0.2, 0.42, SAND.map(c => c * 0.8)); for (const s of [-0.6, 0, 0.6]) { const q = p.clone().addScaledVector(side, s); addSolid(q.x, q.z, 0.34, LOW - 1, LOW + 1); } }
  const wet = drownedStone(false, wakeful), blocks = drownedStone(true, wakeful), all = { ...materials, stone: wet }, dim = () => 0.07;
  shaft.add(down.build(all, shadeDown), wall.build({ stone: blocks }, shadeDown), falling(spout, LOW + 0.2, 0.2), bottom);
  hall.add(below.build(all, dim), shell.build({ stone: blocks }, dim), base.build({ stone: wet }, () => 0.15), cup.build({ stone: lining }, () => 0.2), lid, pearl, lake(), shoal(fine), jellies(fine), pillar, pond, sky, beam);
  // A faint light stands over the stair after dark, for whoever comes by on the river.
  const sign = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 2.2, 9, 32, 1, true).translate(X, 4, Z), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uTime: time, uMuch: { value: 0 } }, vertexShader: beam.material.vertexShader,
    fragmentShader: `varying vec3 vN, vAt; varying vec2 vU; uniform float uTime, uMuch; ${NOISE_GLSL} void main(){ float e = pow(abs(dot(normalize(vN.xz), normalize((vAt - cameraPosition).xz))), 2.), s = .5 + vnoise(vec2(vU.x * 20., uTime * .12 - vU.y)); gl_FragColor = vec4(vec3(.12, .6, .62) * e * s * pow(1. - vU.y, 2.) * uMuch, 1.); }` }));
  sign.renderOrder = 4; sign.userData.unmirrored = true;
  byHour((k, night) => { sign.material.uniforms.uMuch.value = 0.03 + 0.2 * night + 0.05 * k; });
  scene.add(shaft, hall, sign);
  shaft.visible = hall.visible = false; // the river's mirrors need no picture of them
  const roof = new THREE.Mesh(new THREE.CircleGeometry(H.r + 6, 24).rotateX(-TAU / 4).translate(H.x, -2.2, H.z), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: THREE.DoubleSide })); // no sun gets through the bed of the lake
  roof.castShadow = true; hall.add(roof);

  const mine = new Set([shaft, hall]);
  let open = 0, told = false;
  const depth = p => { const s = p.x - X, t = p.z - Z, on = s * Math.cos(WAY) + t * Math.sin(WAY); return p.y > 0.36 ? 0 : Math.hypot(p.x - H.x, p.z - H.z) < H.r + 0.3 || on > WALL - 0.05 ? (p.y < LOW + H.high + 0.3 ? 2 : 0) : Math.hypot(s, t) < WALL + 0.2 ? 1 : 0; };
  return {
    depth,
    show(eye) { const d = depth(eye); shaft.visible = d > 0 || (eye.y > -1 && Math.hypot(eye.x - X, eye.z - Z) < 60); hall.visible = d === 2 || (d === 1 && eye.y < LOW + 5.5); return d; },
    alone(scene_, eye) { if (depth(eye) < 2) return null; const out = scene_.children.filter(o => o.visible && (o.isMesh || o.isGroup || o.isPoints || o.isLine) && !mine.has(o) && !o.userData.stay); for (const o of out) o.visible = false; return out; },
    update(dt, at, { say, note } = {}) {
      const near = at.y < LOW + 2 ? Math.hypot(at.x - shellAt.x, at.z - shellAt.z) : 99, want = near < 3 ? 1 : 0;
      if (!hall.visible && open === 0) { wakeful.value = 0; return; }
      if (want && open < 0.02) note?.(3);
      open += clamp(want - open, -dt / 3, dt / 1.8);
      lid.rotation.x = -(0.16 + 0.95 * smooth(0, 1, open)) ;
      wakeful.value += (open - wakeful.value) * (1 - Math.exp(-1.6 * dt));
      if (open > 0.95 && !told) { told = true; note?.(7); say?.('The pearl wakes, and the whole lake with it.'); }
    },
    glowAt: vec(0, 0, 0), centre: vec(H.x, LOW + 2.6, H.z),
  };
}
