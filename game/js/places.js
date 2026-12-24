// The five places worth finding, and the things people left there.
import { ARCH, ISLE, LANDING, LIGHT, NAUTILUS, PALM, POOLS, PUFFER } from './isle.js';
import { CAVE, GROTTO, LOOKOUT, UP } from './deep.js';
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { PLACES, addSolid, clamp, fbm, heightAt, mix, noise, pathAt, random, riverAt, smooth, overRoots } from './world.js';
import { CLOSE_GLSL, NOISE_GLSL, SUN, dusk, patch, time } from './shading.js';
import { lamps } from './forest.js';
import { LIBRARY, LOG, MOTHER, OLD, RISE } from './old.js';
import { MOON, RUIN, sunken } from './secrets.js';
import { DECK, PATIO, STEP, TREES, deckAt } from './decks.js';
import { layPiers, mooredFooting } from './moor.js';

const TAU = Math.PI * 2;

// -- Lantern bridge ----------------------------------------------------------------

const deck = { x: PLACES.bridge.x, z: PLACES.bridge.z, dx: 0, dz: 0, from: 0, to: 0, y0: 0, y1: 0, half: 1.05 };

function layDeck() {
  // Square to the water, reaching firm ground on both sides.
  const r = riverAt(deck.x, deck.z);
  let dx = -r.dz, dz = r.dx;
  if (dx > 0) { dx = -dx; dz = -dz; }
  const reach = way => {
    for (let s = 5; s < 24; s += 0.25) if (heightAt(deck.x + dx * s * way, deck.z + dz * s * way) > 0.95) return s + 1.1;
    return 12;
  };
  Object.assign(deck, { dx, dz, from: -reach(-1), to: reach(1) });
  deck.y0 = heightAt(deck.x + dx * deck.from, deck.z + dz * deck.from) + 0.05;
  deck.y1 = heightAt(deck.x + dx * deck.to, deck.z + dz * deck.to) + 0.05;
  layPiers();
}
const deckHeight = s => {
  const t = (s - deck.from) / (deck.to - deck.from);
  return deck.y0 + (deck.y1 - deck.y0) * t + Math.sin(Math.min(1, Math.max(0, t)) * Math.PI) * 2.5; // high enough for a boat to pass below
};

/**
 * Where feet land. Without a height that is the ground, or the river bridge.
 * With one, it is also the highest town deck within a step of that height. `close`: for a foot, that finds the bark of a root itself.
 */
export function footing(x, z, y, close) {
  if (y !== undefined && sunken(x, z, y)) return { y: Math.max(RUIN.low - 1, deckAt(x, z, y + STEP)), wood: true, deck: true };
  const low = lowFooting(x, z, y, close), deck = y === undefined ? -Infinity : deckAt(x, z, y + STEP);
  return deck > low.y ? { y: deck, wood: true, deck: true } : low;
}
function lowFooting(x, z, y, close) {
  const moored = mooredFooting(x, z, y);
  if (moored !== null) return { y: moored, wood: true };
  const land = heightAt(x, z), ox = x - deck.x, oz = z - deck.z;
  const s = ox * deck.dx + oz * deck.dz, side = Math.abs(-ox * deck.dz + oz * deck.dx);
  if (s > deck.from && s < deck.to && side < deck.half + 0.1 && !(y < deckHeight(s) - 1.6)) return { y: Math.max(land, deckHeight(s) + 0.045), wood: true };
  return { y: overRoots(x, z, land, y, close), wood: false };
}
/** Rails: true when a step from a to b would cross the side of the bridge. */
export function crossesRail(ax, az, bx, bz) {
  const at = (x, z) => ({ s: (x - deck.x) * deck.dx + (z - deck.z) * deck.dz, o: -(x - deck.x) * deck.dz + (z - deck.z) * deck.dx });
  const a = at(ax, az), b = at(bx, bz), edge = deck.half - 0.12;
  if (b.s < deck.from + 0.9 || b.s > deck.to - 0.9) return false;
  return Math.abs(a.o) <= edge + 0.02 ? Math.abs(b.o) > edge : Math.abs(b.o) < deck.half + 0.25 && Math.abs(b.o) < Math.abs(a.o);
}

function tube(points, radius, sides = 6) {
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), points.length * 4, radius, sides).toNonIndexed();
}

/** Rope: three strands laid round each other, hairy and a little darker between them. */
const laid = (tubed, long) => { const u = tubed.attributes.uv; for (let i = 0; i < u.count; i++) u.setX(i, u.getX(i) * long / 0.055); return tubed; };
const twisted = colour => patch(new THREE.MeshStandardMaterial({ color: colour, roughness: 1 }), 'rope', shader => {
  shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vLay;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLay = uv;');
  shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec2 vLay;\n${NOISE_GLSL}`)
    .replace('#include <color_fragment>', `#include <color_fragment>
      { float lay = fract(vLay.x + vLay.y * 2.), calm = smoothstep(1.1, .3, fwidth(vLay.x)), strand = sin(lay * 3.1416), hair = vnoise(vec2(lay * 9., vLay.x * 1.7 - vLay.y * 5.));
        diffuseColor.rgb *= mix(.8, (.3 + .8 * pow(strand, .6)) * (.72 + .5 * hair), calm); }`);
});

function addBridge(scene, tex) {
  const wood = new THREE.MeshStandardMaterial({ map: tex.timber, normalMap: tex.timber_n, normalScale: new THREE.Vector2(1.4, 1.4), color: 0xd8c2a4, roughness: 0.86 });
  const rope = twisted(0xb09468);
  const rnd = random(12), at = (s, o, y) => new THREE.Vector3(deck.x + deck.dx * s - deck.dz * o, y, deck.z + deck.dz * s + deck.dx * o);
  const turn = Math.atan2(deck.dx, deck.dz), parts = [], ropes = [], lampParts = [];
  const box = (w, h, l, uv) => {
    const g = new THREE.BoxGeometry(w, h, l, 3, 1, 1);
    const u = g.attributes.uv;
    for (let i = 0; i < u.count; i++) u.setXY(i, u.getY(i) * uv, u.getX(i) * w / 1.5);
    return g.toNonIndexed();
  };
  const board = 0.27;
  for (let s = deck.from; s < deck.to; s += board) {
    const g = box(2.1 + rnd() * 0.16, 0.075, board - 0.035, 0.12);
    const u = g.attributes.uv, ou = rnd(), ov = rnd();
    for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) + ou, u.getY(i) + ov);
    g.rotateX(-(deckHeight(s + 0.1) - deckHeight(s - 0.1)) / 0.2 * 0.95).rotateY(turn + (rnd() - 0.5) * 0.03);
    const p = at(s + board / 2, (rnd() - 0.5) * 0.06, deckHeight(s + board / 2) + (rnd() - 0.5) * 0.012);
    parts.push(g.translate(p.x, p.y, p.z));
  }
  for (const o of [-0.85, 0.85]) { // bearers under the boards
    const points = [];
    for (let i = 0; i <= 10; i++) points.push(at(deck.from + (deck.to - deck.from) * i / 10, o, deckHeight(deck.from + (deck.to - deck.from) * i / 10) - 0.16));
    parts.push(tube(points, 0.12, 7));
  }
  const posts = 5, tops = { '-1': [], 1: [] };
  for (const side of [-1, 1]) {
    for (let i = 0; i <= posts; i++) {
      const s = deck.from + 0.25 + (deck.to - deck.from - 0.5) * i / posts, end = i === 0 || i === posts, tall = end ? 2.35 : 1.0;
      const g = new THREE.CylinderGeometry(end ? 0.07 : 0.045, end ? 0.12 : 0.06, tall + 0.5, 7, 3).toNonIndexed();
      g.rotateX((rnd() - 0.5) * 0.06).rotateZ(-side * (end ? 0.05 : 0.03));
      const y = deckHeight(s), p = at(s, side * 1.08, y);
      parts.push(g.translate(p.x, y + tall / 2 - 0.25, p.z));
      tops[side].push([s, y + (end ? 1.12 : 0.92)]);
      if (end) hangLamp(at(s, side * 0.86, y + 2.0));
    }
    for (const drop of [0, 0.42]) {
      for (let i = 0; i < posts; i++) {
        const [s0, y0] = tops[side][i], [s1, y1] = tops[side][i + 1], points = [];
        for (let k = 0; k <= 5; k++) {
          const t = k / 5;
          points.push(at(s0 + (s1 - s0) * t, side * 1.08, y0 + (y1 - y0) * t - drop - Math.sin(t * Math.PI) * 0.12));
        }
        ropes.push(laid(tube(points, 0.02, 7), points[0].distanceTo(points[5])));
      }
    }
  }
  function hangLamp(p) {
    lampParts.push(new THREE.SphereGeometry(0.15, 12, 10).scale(1, 1.35, 1).translate(p.x, p.y - 0.18, p.z));
    parts.push(new THREE.CylinderGeometry(0.02, 0.17, 0.1, 8).toNonIndexed().translate(p.x, p.y + 0.05, p.z));
    parts.push(tube([at(0, 0, 0).set(p.x, p.y + 0.06, p.z), p.clone().setY(p.y + 0.24), p.clone().add(new THREE.Vector3(0, 0.3, 0))], 0.012, 4));
    lamps.push(p.clone().setY(p.y - 0.2));
  }
  for (const [list, material] of [[parts, wood], [ropes, rope]]) {
    const mesh = new THREE.Mesh(mergeGeometries(list), material);
    mesh.castShadow = mesh.receiveShadow = true;
    scene.add(mesh);
  }
  const lit = new THREE.Mesh(mergeGeometries(lampParts), new THREE.MeshStandardMaterial({ color: 0x5a3312, emissive: 0xffa348, emissiveIntensity: 2.6 }));
  scene.add(lit);
}

// -- Listening Stones ---------------------------------------------------------------

const hum = { value: 0 }, STONES = 7, lift = { value: 0 };
/** How loud each stone hums, 0 to 1, and all of them together. The sound itself is made in audio.js. */
export const humming = { stones: new Float32Array(STONES), chorus: 0 };
const woken = { value: new Float32Array(STONES) };

/** Seven signs of our own: rings, arcs, dots and a stem, cut as grooves. */
function signTexture() {
  const cells = 8, size = 128, canvas = document.createElement('canvas');
  canvas.width = size * cells;
  canvas.height = size * 4;
  const c = canvas.getContext('2d'), rnd = random(41);
  c.fillStyle = '#000';
  c.fillRect(0, 0, canvas.width, canvas.height);
  c.strokeStyle = c.fillStyle = '#fff';
  c.lineCap = 'round';
  for (let k = 0; k < cells; k++) {
    const x = (k + 0.5) * size;
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(x, 40);
    c.lineTo(x, size * 4 - 40);
    c.stroke();
    for (let j = 0; j < 4; j++) {
      const y = (j + 0.5) * size, kind = Math.floor(rnd() * 4), r = 20 + rnd() * 16;
      c.lineWidth = 5;
      if (kind === 0) for (const q of [r, r * 0.5]) { c.beginPath(); c.arc(x, y, q, 0, TAU); c.stroke(); }
      if (kind === 1) for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(x, y - 18, 14 + i * 13, 0.25 * Math.PI, 0.75 * Math.PI); c.stroke(); }
      if (kind === 2) for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(x + Math.cos(i / 6 * TAU) * r, y + Math.sin(i / 6 * TAU) * r, 5, 0, TAU); c.fill(); }
      if (kind === 3) { c.beginPath(); c.moveTo(x - r, y - r * 0.7); c.quadraticCurveTo(x, y + r, x + r, y - r * 0.7); c.stroke(); c.beginPath(); c.arc(x, y - r * 0.5, 6, 0, TAU); c.fill(); }
    }
  }
  const map = new THREE.CanvasTexture(canvas);
  map.anisotropy = 4;
  return map;
}

/** One cool light for all the strange places: it shines wherever she is. */
export const coolLight = new THREE.PointLight(0x4fe8d8, 0, 14, 1.6);

/**
 * Old hewn granite: flat breaks where it was split, ledges along its beds, crusts of lichen in patches, moss that climbs from the foot, and signs cut deep.
 * `rock` names the place in the stone, in metres, `sign` what signAt(vec3) is asked for, `up` how level the face is, `foot` how high above the ground it is, 0 to 1.
 */
function oldRock(shader, head, rock, sign, up, foot) {
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', `#include <common>\n${NOISE_GLSL}\n${CLOSE_GLSL}\n${head}
      vec2 onRock = vec2(0.); float near_ = 0., fine_ = 0., mossy_ = 0., cut_ = 0.;
      vec3 breaks(vec2 p){ vec2 c = floor(p), f = p - c, best = vec2(0.), id = c; float a = 9.; for (int k = 0; k < 9; k++) { vec2 g = vec2(k % 3 - 1, k / 3 - 1), o = g + .1 + .8 * vec2(hash21(c + g), hash21(c + g + 7.3)) - f; float d = dot(o, o); if (d < a) { a = d; best = o; id = c + g; } } float t = hash21(id + 3.1) * 6.28; return vec3(dot(best, vec2(cos(t), sin(t))), hash21(id + 1.7), sqrt(a)); }
      float bed(vec2 q){ return q.y * 2.3 + q.x * .8 + .8 * vnoise(q * .9 + 4.) + .18 * vnoise(q * 5.); }
      float rockHeight(vec2 q, vec3 s){ float l = fract(bed(q)); vec3 b = breaks(q * vec2(2.6, 1.7) + 11.);
        float h = .03 * b.x + .016 * smoothstep(0., .9, l) * (1. - smoothstep(.93, 1., l)) + .01 * vnoise(q * 6.);
        if (fine_ > 0.) h += fine_ * (.0035 * vnoise(q * 31.) + .0018 * vnoise(q.yx * 77.) - .003 * smoothstep(.72, .85, vnoise(q * 19. + 40.)));
        return h + mossy_ * (.016 + .012 * vnoise(q * 21.) + .006 * vnoise(q * 58. + 3.)) - .02 * signAt(s); }`)
    .replace('#include <map_fragment>', `
      vec3 facing = abs(vOwn) + .16 * vec3(vnoise(${rock}.xy * 5.), .5, vnoise(${rock}.zy * 5. + 9.)); vec2 whole = vec2(${rock}.x * .8 + ${rock}.z * .9, ${rock}.y + ${rock}.x * .35 - ${rock}.z * .4); // whole: one picture that runs on round every corner
      onRock = facing.y > max(facing.x, facing.z) ? ${rock}.xz : facing.x > facing.z ? ${rock}.zy : ${rock}.xy;
      near_ = nearness(26.); fine_ = nearness(9.); float broad = fbm2(onRock * 1.1 + 4.), knob = vnoise(onRock * 9.), sand = vnoise(onRock * 61.) * .6 + vnoise(onRock.yx * 143.) * .4, l = fract(bed(onRock)), level = clamp(${up}, 0., 1.); vec3 b = breaks(onRock * vec2(2.6, 1.7) + 11.);
      vec3 rock = mix(vec3(.088, .086, .08), vec3(.27, .25, .215), smoothstep(.2, .8, broad)) * (.74 + .5 * b.y) * mix(1., .55 + .9 * sand, fine_) * (.8 + .4 * knob);
      rock *= 1. - .5 * smoothstep(.9, .97, l) * smoothstep(1., .97, l) - .22 * smoothstep(.1, 0., l);
      rock *= 1. - .35 * smoothstep(.5, .85, vnoise(vec2(onRock.x * 7., onRock.y * .6))) * (1. - level); // where the rain runs
      float crust = smoothstep(.42, .66, fbm2(whole * 1.7 + 31.)); // lichen keeps to the parts it likes, and grows there in rounds that run into each other
      for (int k = 0; k < 3; k++) {
        vec2 p = onRock * (k == 0 ? 2.7 : k == 1 ? 6.1 : 14.) + float(k) * 17., c = floor(p); float n = hash21(c + 5.), o = hash21(c + 9.4), r = (.16 + .36 * o * o) * step(1. - .85 * crust, n); vec2 d = p - c - .5 - .3 * (vec2(o, hash21(c + 1.3)) - .5); float e = length(d) + .22 * (vnoise(p * 5. + 3.) - .5) + .1 * (vnoise(p * 17.) - .5);
        float on = smoothstep(r, r - .07, e) * step(.01, r); vec3 hue = o > .8 ? vec3(.23, .15, .055) : n > .8 ? vec3(.2, .225, .165) : vec3(.27, .27, .225);
        rock = mix(rock, hue * (.55 + .6 * vnoise(p * 13.) + .25 * smoothstep(r - .15, r - .03, e)), on * (k == 2 ? .4 : .62)); }
      float climb = smoothstep(.34, .0, ${foot}) * .5 + level * .5; float furry = vnoise(onRock * 21.) * .5 + mix(.25, .5 * vnoise(onRock * 58. + 3.), fine_), tuft = 1. - abs(2. * vnoise(whole * 6.5 + 3.) - 1.); mossy_ = smoothstep(.6, .72, fbm2(whole * 2.3 + 9.) * .75 + climb + .2 * (furry - .5) + .1 * smoothstep(.8, 1., l));
      rock *= 1. - .4 * smoothstep(.0, .5, mossy_) * (1. - mossy_); // damp under its edge
      rock = mix(rock, mix(vec3(.026, .042, .012), mix(vec3(.12, .165, .04), vec3(.2, .19, .06), smoothstep(.45, .7, broad)), clamp(furry * .85 + tuft * .3 - .12, 0., 1.)) * (.6 + .5 * tuft), mossy_);
      cut_ = signAt(${sign}); diffuseColor.rgb = rock * (1. - cut_ * .65) * mix(.42, 1., smoothstep(.02, .14, ${foot}));`)
    .replace('#include <normal_fragment_maps>', `{ vec2 qx = onRock + dFdx(onRock), qy = onRock + dFdy(onRock); vec3 sx = ${sign} + dFdx(${sign}), sy = ${sign} + dFdy(${sign}), px = dFdx(-vViewPosition), py = dFdy(-vViewPosition);
        if (near_ > 0.) { vec3 r1 = cross(py, normal), r2 = cross(normal, px); float det = dot(px, r1), h = rockHeight(onRock, ${sign});
          vec2 g = clamp(vec2(rockHeight(qx, sx) - h, rockHeight(qy, sy) - h) * near_, -length(px) * 1.6, length(px) * 1.6); normal = normalize(abs(det) * normal - sign(det) * (g.x * r1 + g.y * r2)); } }`);
}

function addStones(scene, tex) {
  const { x: cx, z: cz } = PLACES.stones, signs = signTexture(), count = STONES;
  const material = patch(new THREE.MeshStandardMaterial({ roughness: 0.92 }), 'stones', shader => {
    Object.assign(shader.uniforms, { uSigns: { value: signs }, uHum: hum, uWoken: woken, uLift: lift });
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\nattribute vec3 sign, own; attribute float stone; varying vec3 vSign, vRock, vOwn; varying float vUp, vWoken; uniform float uLift, uTime, uWoken[${STONES}];`)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvSign = sign; vOwn = own; vUp = normal.y; vRock = vec3(uv.x, position.y, uv.y); vWoken = uWoken[int(stone + .5)]; transformed.y += uLift * (.62 + .16 * sin(uTime * .9 + stone * 1.8));');
    oldRock(shader, `varying vec3 vSign, vRock, vOwn; varying float vUp, vWoken; uniform sampler2D uSigns; uniform float uHum, uTime;
      float signAt(vec3 s){ return texture2D(uSigns, vec2((clamp(s.x * .5 + .5, 0., 1.) + max(s.z, 0.)) / 8., clamp((s.y - .16) / .68, 0., 1.))).r * step(-1., s.x) * step(s.x, 1.) * step(.16, s.y) * step(s.y, .84) * step(0., s.z); }`, 'vRock', 'vSign', 'vUp', 'vSign.y');
    shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>', `
        float pulse = .6 + .4 * sin(uTime * 1.3 - vSign.y * 7. + vSign.z * 1.7);
        totalEmissiveRadiance += vec3(.16,.95,.86) * cut_ * (.22 + uHum * .9 * pulse + vWoken * vWoken * 3.6 * (.75 + .25 * sin(uTime * 5. + vSign.z)));
        totalEmissiveRadiance += vec3(.05,.3,.27) * vWoken * vWoken * .16 * (1. - vSign.y);`);
  });
  const parts = [], spots = [];
  for (let k = 0; k < count; k++) {
    const a = k / count * TAU + 0.35, d = 6.4, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d;
    const tall = 3.1 + noise(k * 3.3, 5) * 1.9, wide = 0.72 + noise(k * 2.1, 9) * 0.3, thick = 0.36;
    const g = new THREE.BoxGeometry(2, 1, 2, 14, 36, 8), p = g.attributes.position, sign = new Float32Array(p.count * 3), uv = g.attributes.uv, own = random(900 + k * 31), v = new THREE.Vector3();
    // Where it was split: planes that take off its corners, none of them through the face with the sign.
    const cuts = Array.from({ length: 11 }, (_, i) => { const b = own() * TAU, front = Math.sin(b) > 0.2, up = i < 3 ? 0.75 + own() * 0.7 : (own() - 0.45) * 0.7, n = new THREE.Vector3(Math.cos(b), up, Math.sin(b)).normalize(); return [n, i < 3 ? tall * (0.9 + own() * 0.05) * n.y + wide * 0.3 : (front ? 1 : 0.8 + own() * 0.14) * (Math.abs(n.x) * wide + Math.abs(n.z) * thick) * 0.95 + n.y * tall * (n.y > 0 ? 0.55 + own() * 0.3 : 0.1)]; });
    for (let i = 0; i < p.count; i++) {
      let px = p.getX(i), py = p.getY(i) + 0.5, pz = p.getZ(i);
      const l = Math.pow(Math.pow(Math.abs(px), 7) + Math.pow(Math.abs(pz), 7), 1 / 7) || 1, big = Math.max(Math.abs(px), Math.abs(pz)), face = pz > 0.99;
      sign.set([face ? px : 9, py, face ? k : -1], i * 3);
      px *= big / l;
      pz *= big / l;
      const taper = (1 - 0.26 * py * py) * (1 + 0.16 * Math.max(0, 0.16 - py) / 0.16);
      v.set(px * wide * taper, py * tall + (px * 0.34 - 0.12) * smooth(0.72, 1, py), pz * thick * taper);
      v.x += (fbm(v.y * 1.4 + k * 9, v.z * 2 + (px > 0 ? 7 : 0), 3) - 0.5) * 0.3 * Math.min(1, Math.abs(px) * 1.2);
      v.z += (fbm(v.y * 1.1 + k * 5, v.x * 1.6 + (pz > 0 ? 3 : 0), 3) - 0.5) * (face ? 0.09 : 0.22);
      for (const [n, d] of cuts) { const over = v.dot(n) - d; if (over > 0) v.addScaledVector(n, -over * 0.94); }
      p.setXYZ(i, v.x, v.y, v.z);
      uv.setXY(i, v.x + k * 3.7, v.z + k * 1.9);
    }
    g.setAttribute('sign', new THREE.BufferAttribute(sign, 3));
    g.setAttribute('stone', new THREE.BufferAttribute(new Float32Array(p.count).fill(k), 1));
    spots.push([x, z]);
    g.computeVertexNormals(); g.setAttribute('own', g.attributes.normal.clone()); // the way it faces before the stone is turned
    g.rotateX((noise(k, 3) - 0.5) * 0.12).rotateZ((noise(k, 8) - 0.5) * 0.14).rotateY(Math.atan2(cx - x, cz - z));
    parts.push(g.translate(x, heightAt(x, z) - 0.25, z));
    for (let q = 0; q < 6; q++) { // what has fallen off it lies about its foot
      const b = own() * TAU, d2 = 0.75 + own() * 0.6, r = 0.1 + own() * 0.17, chip = new THREE.SphereGeometry(r, 9, 7), c = chip.attributes.position, X = x + Math.cos(b) * d2, Z = z + Math.sin(b) * d2, faces = Array.from({ length: 7 }, () => new THREE.Vector3(own() - 0.5, own() - 0.5, own() - 0.5).normalize());
      for (let i = 0; i < c.count; i++) { v.fromBufferAttribute(c, i); for (const n of faces) { const over = v.dot(n) - r * 0.62; if (over > 0) v.addScaledVector(n, -over); } c.setXYZ(i, v.x * 1.25, v.y * 0.8, v.z); chip.attributes.uv.setXY(i, v.x + q, v.z + k); }
      chip.setAttribute('sign', new THREE.BufferAttribute(new Float32Array(c.count * 3).map((_, i) => [9, 0.2, -1][i % 3]), 3)); chip.setAttribute('stone', new THREE.BufferAttribute(new Float32Array(c.count).fill(k), 1));
      chip.computeVertexNormals(); chip.setAttribute('own', chip.attributes.normal.clone()); parts.push(chip.rotateY(own() * TAU).translate(X, heightAt(X, Z) + r * 0.22, Z));
    }
    addSolid(x, z, 0.85);
  }
  const mesh = new THREE.Mesh(mergeGeometries(parts), material);
  mesh.castShadow = mesh.receiveShadow = true;
  scene.add(mesh);

  // A low hearthstone in the middle, with a pool of light.
  const hearth = new THREE.LatheGeometry([[1.62, -0.24], [1.56, -0.05], [1.5, 0.06], [1.43, 0.15], [1.3, 0.2], [1.12, 0.212], [0.6, 0.216], [0.001, 0.216]].map(([r, y]) => new THREE.Vector2(r, y)), 56), hp = hearth.attributes.position, chipped = random(977), corners = Array.from({ length: 15 }, (_, i) => [(i + 0.8 * chipped()) / 15 * TAU, 1.36 + chipped() * 0.16, 0.12 + chipped() * 0.5]);
  for (let i = 0; i < hp.count; i++) { // struck round with a hammer: its edge is flats, not a circle
    let x = hp.getX(i), y = hp.getY(i), z = hp.getZ(i);
    for (const [a, d, slope] of corners) { const c = Math.cos(a), q = Math.sin(a), over = x * c + z * q + y * slope - d; if (over > 0) { x -= c * over; z -= q * over; } }
    hp.setXYZ(i, x, y, z);
  }
  hearth.computeVertexNormals();
  const flat = patch(new THREE.MeshStandardMaterial({ roughness: 0.92 }), 'hearth', shader => {
    shader.uniforms.uHum = hum;
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP, vOwn; varying float vUp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = position; vOwn = normal; vUp = normal.y;');
    oldRock(shader, `varying vec3 vP, vOwn; varying float vUp; uniform float uHum, uTime;
      float signAt(vec3 p){ float r = length(p.xz), a = atan(p.z, p.x); return min(1., smoothstep(.032, .016, abs(r - .95)) + smoothstep(.032, .016, abs(r - .5)) + smoothstep(.06, .035, length(vec2(r - .73, (fract(a / 6.2832 * 7.) - .5) * .65)))) * step(.19, p.y); }`, 'vP', 'vP', 'vUp * .52', '(vP.y + .12) * 1.6');
    shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += vec3(.16,.95,.86) * cut_ * (.25 + uHum * 3. * (.7 + .3 * sin(uTime * 1.3 + length(vP.xz) * 6.)));');
  });
  const slab = new THREE.Mesh(hearth, flat);
  slab.position.set(cx, heightAt(cx, cz) + 0.08, cz);
  slab.castShadow = slab.receiveShadow = true;
  scene.add(slab);
  addSolid(cx, cz, 1.35);
  const light = coolLight, own = new THREE.Vector3(cx, heightAt(cx, cz) + 1.6, cz);
  scene.add(light);
  // Light that stands over the hearth while all seven sing.
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 0.95, 46, 28, 1, true).translate(cx, own.y + 21.6, cz), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uTime: time, uMuch: { value: 0 } },
    vertexShader: 'varying vec3 vN, vAt; varying vec2 vU; void main(){ vN = normal; vAt = position; vU = uv; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec3 vN, vAt; varying vec2 vU; uniform float uTime, uMuch; ${NOISE_GLSL} void main(){ float e = pow(abs(dot(normalize(vN.xz), normalize((vAt - cameraPosition).xz))), 2.), s = .35 + vnoise(vec2(vU.x * 22., vU.y * 9. - uTime * .9)) + smoothstep(.9, 1., vnoise(vec2(vU.x * 60., vU.y * 70. - uTime * 3.))) * 2.; gl_FragColor = vec4(vec3(.16, .85, .8) * e * s * pow(1. - vU.y, 1.6) * uMuch, 1.); }` }));
  beam.visible = false; beam.renderOrder = 4; beam.userData.unmirrored = true;
  scene.add(beam);
  let singing = 0, told = false;
  return (player, { say, note } = {}) => dt => {
    const near = Math.hypot(player.x - cx, player.z - cz), low = player.y < 12, W = woken.value;
    hum.value += ((near < 13 && low ? 1 : 0) - hum.value) * (1 - Math.exp(-1.2 * dt));
    if (near > 60 && !singing && hum.value < 0.001) { humming.chorus = 0; humming.stones.fill(0); return; }
    let awake = 0;
    spots.forEach(([x, z], k) => { // each wakes as she comes up to it, and hums on for a while
      const d = low ? Math.hypot(player.x - x, player.z - z) : 99, was = W[k];
      W[k] = clamp(singing > 0 ? was + dt : d < 2.4 ? was + dt / 0.9 : was - dt / 75);
      if (W[k] > 0.12) awake++;
      if (was < 0.3 && W[k] >= 0.3 && d < 2.4 && !singing) note?.(k);
      humming.stones[k] += ((singing > 0 ? 0.55 : clamp(1.25 - d / 6) * smooth(0, 0.5, W[k]) + 0.1 * W[k] * clamp(1.4 - near / 16)) * clamp(2 - near / 22) - humming.stones[k]) * (1 - Math.exp(-3 * dt));
    });
    if (awake === STONES && !singing && near < 14) { singing = 34; note?.(7); if (!told) say?.('Seven stones, seven notes. They sing together.'); told = true; }
    if (singing) { singing = Math.max(0, singing - dt); if (!singing) W.fill(0.1); }
    lift.value += ((singing > 3 ? 1 : 0) - lift.value) * (1 - Math.exp(-0.9 * dt));
    humming.chorus = lift.value;
    beam.visible = lift.value > 0.01; beam.material.uniforms.uMuch.value = lift.value * 0.34;
    if (near < 40) { light.position.copy(own); light.color.setHex(0x4fe8d8); light.intensity = hum.value * 9 + lift.value * 24; }
  };
}

// -- her little ship -------------------------------------------------------------------

function hullTexture(fine) {
  const w = 1024, h = 512, k = fine ? 2 : 1, canvas = document.createElement('canvas'); // along the ship from the tail, and round it from the keel
  canvas.width = w * k;
  canvas.height = h * k;
  const c = canvas.getContext('2d'), rnd = random(88), across = [0.14, 0.27, 0.42, 0.58, 0.72, 0.85], round = [0.12, 0.25, 0.38, 0.62, 0.75, 0.88];
  c.scale(k, k);
  c.fillStyle = '#d9d4c6';
  c.fillRect(0, 0, w, h);
  const us = [0, ...across, 1], vs = [0, ...round, 1];
  for (let i = 1; i < us.length; i++) for (let j = 1; j < vs.length; j++) { c.fillStyle = `rgba(${rnd() < 0.5 ? '120,112,96' : '255,250,236'},${rnd() * 0.16})`; c.fillRect(us[i - 1] * w, vs[j - 1] * h, (us[i] - us[i - 1]) * w, (vs[j] - vs[j - 1]) * h); } // no two plates are the same white
  for (let i = 0; i < 1500; i++) {
    c.fillStyle = `rgba(${rnd() < 0.5 ? '90,84,70' : '255,252,240'},${rnd() * 0.05})`;
    c.fillRect(rnd() * w, rnd() * h, 20 + rnd() * 120, 0.5 + rnd() * 3);
  }
  const band = (v, size, colour) => { c.fillStyle = colour; c.fillRect(0, v * h, w, size * h); };
  band(0.47, 0.06, '#2f6d70'); band(0, 0.028, '#2f6d70'); band(0.972, 0.028, '#2f6d70');
  band(0.54, 0.012, '#d98a3d'); band(0.448, 0.012, '#d98a3d');
  const line = (x0, y0, x1, y1) => { for (const [d, colour, wide] of [[1.1, 'rgba(255,252,240,.5)', 1], [0, 'rgba(38,36,32,.85)', 1.5]]) { c.strokeStyle = colour; c.lineWidth = wide; c.beginPath(); c.moveTo(x0 + d, y0 + d); c.lineTo(x1 + d, y1 + d); c.stroke(); } };
  for (const u of across) line(u * w, 0, u * w, h);
  for (const v of round) line(0.14 * w, v * h, 0.85 * w, v * h);
  const rivet = (x, y) => { c.fillStyle = 'rgba(46,42,36,.6)'; c.beginPath(); c.ellipse(x, y, 1.5, 1, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,252,240,.7)'; c.beginPath(); c.ellipse(x - 0.4, y - 0.4, 0.7, 0.45, 0, 0, TAU); c.fill(); };
  for (const v of round) for (let x = 0.15 * w; x < 0.845 * w; x += 11) for (const d of [-5, 5]) rivet(x, v * h + d);
  for (const u of across) for (let y = 6; y < h; y += 9) for (const d of [-7, 7]) rivet(u * w + d, y);
  for (let i = 0; i < 90; i++) { // chips and long scratches from other skies
    const x = rnd() * w, y = rnd() * h; c.strokeStyle = `rgba(70,64,54,${0.1 + rnd() * 0.25})`; c.lineWidth = 0.4 + rnd() * 0.6;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + 8 + rnd() * 46, y + (rnd() - 0.5) * 3); c.stroke();
  }
  for (const [v, sx, sy] of [[0.245, -1, 1], [0.755, 1, -1]]) { // her name, the right way round on either side
    c.save(); c.translate(0.665 * w, (1 - v) * h - (sy > 0 ? 24 : -24)); c.scale(sx, sy * 0.86);
    c.font = 'italic 700 25px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#235457'; c.fillText('Swallow', 0, 0);
    c.fillStyle = '#d98a3d'; c.fillRect(-46, 15, 92, 2.2); c.restore();
  }
  const g = c.createLinearGradient(0, 0, w, 0); // scorched tail, travel-worn nose
  g.addColorStop(0, 'rgba(38,32,28,.85)');
  g.addColorStop(0.13, 'rgba(60,52,44,.1)');
  g.addColorStop(0.9, 'rgba(60,52,44,0)');
  g.addColorStop(1, 'rgba(80,70,58,.6)');
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 8;
  return map;
}

// The way in, on the hull's own side: its middle along the ship and up, half its width and height, and how round its corners are.
const HATCH = { z: 0.35, y: 0.06, w: 0.37, h: 0.6, round: 0.2 };
const hatchway = inside => shader => {
  shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vHull;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvHull = position;');
  shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vHull;')
    .replace('#include <map_fragment>', `{ vec2 q = abs(vHull.zy - vec2(${HATCH.z.toFixed(3)}, ${HATCH.y.toFixed(3)})) - vec2(${(HATCH.w - HATCH.round).toFixed(3)}, ${(HATCH.h - HATCH.round).toFixed(3)}); float off = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - ${HATCH.round.toFixed(3)};
      if (${inside ? 'vHull.x < 0. || off > -.012' : 'vHull.x > 0. && off < 0.'}) discard; }\n#include <map_fragment>`);
};

/** What one sees through the hatch: a small warm cabin that somebody lives in. Its lamplight is painted on. */
function cabin(liner, wide) {
  const parts = [], lampAt = new THREE.Vector3(0, 0.62, 0.3), p = new THREE.Vector3(), n = new THREE.Vector3(), to = new THREE.Vector3();
  const put = (g, colour, x = 0, y = 0, z = 0, { turn = 0, lit = 0, back = false } = {}) => {
    g = g.index ? g.toNonIndexed() : g;
    g.rotateY(turn).translate(x, y, z);
    const c = [], at = g.attributes.position, nn = g.attributes.normal;
    for (let i = 0; i < at.count; i++) {
      p.fromBufferAttribute(at, i); n.fromBufferAttribute(nn, i); if (back) n.negate();
      to.copy(lampAt).sub(p); const d = to.length(), glow = lit || (0.07 + 0.95 * Math.max(0, 0.2 + 0.8 * n.dot(to.divideScalar(d))) / (0.42 + d * d * 1.25)) * (0.62 + 0.38 * smooth(-0.62, -0.1, p.y));
      c.push(colour[0] * glow, colour[1] * glow * (lit ? 1 : 0.84), colour[2] * glow * (lit ? 1 : 0.6));
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
    for (const k of Object.keys(g.attributes)) if (!['position', 'color'].includes(k)) g.deleteAttribute(k);
    parts.push(g);
  };
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d, Math.ceil(w * 5), Math.ceil(h * 5), Math.ceil(d * 5)), WOOD = [0.62, 0.36, 0.19], CREAM = [0.95, 0.86, 0.7], TEAL = [0.12, 0.42, 0.43], RUST = [0.85, 0.36, 0.15];
  put(liner, CREAM, 0, 0, 0, { back: true });
  for (let k = 0; k < 26; k++) { // floorboards, as wide as the hull is there
    const z = -1.6 + k * 0.14, r = wide(z), half = r * 1.05 * Math.sqrt(Math.max(0.02, 1 - (0.62 / (r * 0.8)) ** 2)), tone = 0.8 + (k * 7 % 5) * 0.09;
    put(new THREE.BoxGeometry(half * 2, 0.04, 0.132, 10, 1, 1), WOOD.map(v => v * tone), 0, -0.6, z);
  }
  for (let k = -4; k <= 3; k++) { const z = 0.35 + k * 0.46 + 0.23, r = wide(z) * 0.93; put(new THREE.TorusGeometry(1, 0.02, 5, 26, Math.PI * 1.3).rotateZ(-Math.PI * 0.15).scale(r * 1.12, r * 0.82, 1), WOOD, 0, 0, z); } // ribs
  put(box(0.5, 0.36, 1.5), WOOD, -0.72, -0.4, 0.35); // a bunk along the far side, with a quilt and pillows
  put(new THREE.CapsuleGeometry(0.17, 1.2, 4, 12).rotateX(Math.PI / 2).scale(1.5, 0.55, 1), TEAL, -0.7, -0.2, 0.35);
  for (let k = 0; k < 6; k++) put(new THREE.CylinderGeometry(0.173, 0.173, 0.06, 20).rotateX(Math.PI / 2).scale(1.5, 0.555, 1), k % 2 ? RUST : CREAM, -0.7, -0.2, -0.08 + k * 0.11);
  const cushion = (x, y, z) => { const g = new THREE.SphereGeometry(1, 20, 14), q = g.attributes.position; for (let i = 0; i < q.count; i++) q.setXYZ(i, ...[q.getX(i), q.getY(i), q.getZ(i)].map((v, k) => Math.sign(v) * Math.abs(v) ** (k ? 0.55 : 1) * [x, y, z][k])); g.computeVertexNormals(); return g; };
  put(cushion(0.07, 0.15, 0.17).rotateZ(0.3), RUST, -0.82, 0.04, 0.86);
  put(cushion(0.06, 0.11, 0.13).rotateZ(0.5), CREAM, -0.7, 0.0, 0.74);
  put(new THREE.TorusGeometry(0.2, 0.035, 8, 24), WOOD, -0.98, 0.24, 0.3, { turn: Math.PI / 2 }); // a round window
  put(new THREE.CircleGeometry(0.19, 24), [0.42, 0.72, 0.86], -0.99, 0.24, 0.3, { turn: Math.PI / 2, lit: 0.8 });
  put(box(0.16, 0.025, 0.42), WOOD, -0.86, 0.36, -0.22); // a shelf of books, a pot plant
  [[0.05, 0.17, RUST], [0.04, 0.2, TEAL], [0.05, 0.15, CREAM], [0.045, 0.18, [0.5, 0.2, 0.3]], [0.04, 0.16, TEAL]].forEach(([d, h, colour], k) => put(box(0.12, h, d), colour, -0.86, 0.375 + h / 2, -0.38 + k * 0.052));
  put(new THREE.CylinderGeometry(0.045, 0.032, 0.07, 10), RUST, -0.84, 0.41, -0.08);
  for (let k = 0; k < 9; k++) put(new THREE.SphereGeometry(0.03, 6, 4).scale(0.5, 1.6, 0.5).translate(0, 0.05, 0).rotateZ(0.7).rotateY(k * 0.7), [0.24, 0.5, 0.14], -0.84, 0.45, -0.08);
  put(box(0.5, 0.5, 0.12), TEAL, -0.1, -0.2, 1.12); // the pilot's chair and her instruments
  put(box(0.44, 0.1, 0.44), TEAL, -0.1, -0.36, 1.34);
  put(box(1.2, 0.36, 0.2), [0.2, 0.2, 0.2], 0, -0.18, 1.9);
  for (let k = 0; k < 14; k++) put(box(0.06, 0.035, 0.01), [[0.3, 1, 0.9], [1, 0.62, 0.2], [1, 0.3, 0.2]][k * 5 % 3], -0.5 + k % 7 * 0.16, -0.1 - Math.floor(k / 7) * 0.09, 1.79, { lit: 1.6 });
  for (let k = 0; k < 4; k++) put(box(0.012, 0.03, 0.05), [[0.3, 1, 0.9], [1, 0.62, 0.2]][k % 2], -0.93, 0.02, -0.5 + k * 0.09, { lit: 1.6 });
  put(new THREE.CylinderGeometry(0.008, 0.008, 0.2, 5), WOOD, 0, 0.78, 0.3);
  put(new THREE.SphereGeometry(0.075, 14, 10).scale(1, 1.2, 1), [1, 0.72, 0.36], 0, 0.62, 0.3, { lit: 2.6 });
  put(new THREE.CircleGeometry(0.42, 26).rotateX(-Math.PI / 2).scale(1, 1, 1.4), RUST, 0.25, -0.576, 0.35); // a round rug
  put(new THREE.RingGeometry(0.24, 0.32, 26).rotateX(-Math.PI / 2).scale(1, 1, 1.4), CREAM, 0.25, -0.573, 0.35);
  return mergeGeometries(parts);
}

function addShip(scene, fine) {
  const ship = new THREE.Group(), profile = [];
  // A seed on its side: blunt tail, long tapering nose.
  const radius = t => 1.28 * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.78)), 0.72) * (1 - 0.18 * t) + 0.02;
  for (let i = 0; i <= 44; i++) {
    const t = 0.035 + 0.965 * i / 44;
    profile.push(new THREE.Vector2(radius(Math.min(t, 0.999)), (t - 0.5) * 7.4));
  }
  const body = new THREE.LatheGeometry(profile, 56);
  const uv = body.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getY(i), uv.getX(i));
  body.rotateX(Math.PI / 2).scale(1.12, 0.82, 1);
  const plates = hullTexture(fine), skin = () => new THREE.MeshStandardMaterial({ map: plates, bumpMap: fine ? plates : null, bumpScale: 1.4, roughness: 0.38, metalness: 0.25, side: THREE.DoubleSide });
  const cream = new THREE.MeshStandardMaterial({ color: 0xcfc9ba, roughness: 0.4, metalness: 0.25 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x2b2e2f, roughness: 0.45, metalness: 0.7 });
  const accent = new THREE.MeshStandardMaterial({ color: 0x2f6d70, roughness: 0.42, metalness: 0.3 });
  const gear = new THREE.Group(), steps = new THREE.Group(); // what folds away in flight
  let into = ship;
  const add = (g, m, x = 0, y = 0, z = 0) => {
    const mesh = new THREE.Mesh(g, m);
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    into.add(mesh);
    return mesh;
  };
  add(body, patch(skin(), 'hull', hatchway(false)));
  { // the hatch itself, a piece of the same hull, swung up on its upper edge
    const top = new THREE.Vector3(1.0, HATCH.y + HATCH.h, HATCH.z), hinge = new THREE.Group(), hatch = add(body, patch(skin(), 'hatch', hatchway(true)), -top.x, -top.y, -top.z);
    hinge.position.copy(top).add(new THREE.Vector3(0.03, 0.03, 0)); hinge.rotation.z = 1.75; hatch.castShadow = false; hinge.add(hatch); ship.add(hinge); ship.userData.hinge = hinge;
    const wide = t => { let best = 0; for (const q of profile) if (Math.abs(q.y - HATCH.z) < 0.09) best = Math.max(best, q.x); return best * 1.12 * Math.sqrt(Math.max(0, 1 - (t / (best * 0.82)) ** 2)); }, rim = [];
    for (let k = 0; k < 40; k++) { const a = k / 40 * TAU, e = 0.55, x = Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** e * HATCH.w, y = Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** e * HATCH.h; rim.push(new THREE.Vector3(wide(y + HATCH.y) + 0.005, y + HATCH.y, x + HATCH.z)); }
    add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rim, true), 80, 0.035, 7, true), accent);
    into = steps; for (const s of [-1, 1]) add(tube([new THREE.Vector3(1.12, 0.42, HATCH.z + s * 0.36), new THREE.Vector3(1.42, 0.86, HATCH.z + s * 0.3)], 0.014, 5), dark); into = ship; // struts that hold it open
    const inner = new THREE.LatheGeometry(profile, 56).rotateX(Math.PI / 2).scale(1.12 * 0.95, 0.82 * 0.95, 0.97), home = new THREE.Mesh(cabin(inner, z => Math.min(...profile.filter(q => Math.abs(q.y - z) < 0.2).map(q => q.x))), patch(new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }), 'cabin', hatchway(false)));
    ship.add(home);
  }
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x0c2226, roughness: 0.04, metalness: 0.1, clearcoat: 1, envMapIntensity: 2 });
  add(new THREE.SphereGeometry(1, 40, 24, 0, TAU, 0, Math.PI * 0.5).scale(0.66, 0.56, 1.35), glass, 0, 0.52, 1.0);
  for (const z of [0.35, 1.45]) { // canopy ribs
    const k = Math.sqrt(Math.max(0, 1 - ((z - 1) / 1.35) ** 2));
    add(new THREE.TorusGeometry(1, 0.045, 6, 30, Math.PI).scale(0.67 * k, 0.575 * k, 1), dark, 0, 0.52, z);
  }
  add(new THREE.TorusGeometry(1, 0.05, 6, 48).rotateX(Math.PI / 2).scale(0.67, 1, 1.36), dark, 0, 0.545, 1.0);

  const fin = new THREE.Shape();
  fin.moveTo(0, 0);
  fin.quadraticCurveTo(0.5, 1.15, 1.9, 1.75);
  fin.quadraticCurveTo(2.35, 1.85, 2.3, 1.5);
  fin.quadraticCurveTo(1.6, 0.75, 1.75, -0.15);
  fin.closePath();
  const blade = new THREE.ExtrudeGeometry(fin, { depth: 0.07, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3, curveSegments: 18 });
  for (const [roll, size] of [[0.95, 1], [-0.95, 1], [0, 0.72]]) {
    const m = add(blade.clone().translate(0, 0, -0.035), roll ? accent : cream);
    m.rotation.set(0, Math.PI / 2, 0);
    m.scale.setScalar(size);
    const holder = new THREE.Group();
    m.position.set(0, 0.55, -0.75);
    holder.add(m);
    holder.rotation.z = roll * 1.25;
    ship.add(holder);
  }
  const glow = new THREE.MeshStandardMaterial({ color: 0x0a1a1c, emissive: 0x59e6e0, emissiveIntensity: 1.6 });
  add(new THREE.TorusGeometry(0.5, 0.13, 12, 36).scale(1.12, 0.82, 1), dark, 0, 0, -3.5);
  add(new THREE.CircleGeometry(0.44, 28).rotateY(Math.PI).scale(1.12, 0.82, 1), glow, 0, 0, -3.46);
  for (const x of [-0.78, 0.78]) add(new THREE.SphereGeometry(0.07, 12, 8).scale(1, 0.7, 1.6), glow, x, 0.12, 2.35);

  // Three sprung legs, and steps down from the side.
  into = gear; ship.add(gear, steps);
  for (const [x, z] of [[0, 2.1], [-1.05, -1.5], [1.05, -1.5]]) {
    const foot = new THREE.Vector3(x * 1.45, -1.62, z * 1.08), hip = new THREE.Vector3(x * 0.6, -0.62, z);
    const leg = new THREE.CatmullRomCurve3([hip, hip.clone().lerp(foot, 0.55).add(new THREE.Vector3(x * 0.12, 0.06, 0)), foot]);
    add(new THREE.TubeGeometry(leg, 10, 0.075, 9), dark);
    add(new THREE.CylinderGeometry(0.13, 0.13, 0.5, 12), accent).position.copy(hip.clone().lerp(foot, 0.32));
    add(new THREE.CylinderGeometry(0.2, 0.3, 0.12, 18), dark).position.copy(foot);
  }
  into = steps;
  for (let i = 0; i < 4; i++) {
    add(new THREE.BoxGeometry(0.34, 0.05, 0.66), dark, 1.45 + i * 0.3, -0.62 - i * 0.29, 0.35);
    add(new THREE.BoxGeometry(0.3, 0.02, 0.6), new THREE.MeshStandardMaterial({ color: 0x8a5a34, roughness: 0.7 }), 1.45 + i * 0.3, -0.585 - i * 0.29, 0.35); // worn wooden treads
  }
  for (const z of [0.0, 0.7]) {
    add(tube([new THREE.Vector3(1.2, -0.42, z), new THREE.Vector3(2.55, -1.66, z)], 0.03, 6), dark);
    add(tube([new THREE.Vector3(1.24, 0.28, z), new THREE.Vector3(1.5, 0.22, z), new THREE.Vector3(2.45, -0.72, z), new THREE.Vector3(2.52, -1.62, z)], 0.02, 6), accent); // hand rails
  }

  Object.assign(ship.userData, { gear, steps });
  const { x: px, z: pz, y: deckY } = TREES.pad;
  ship.position.set(px, deckY + 1.66, pz);
  ship.rotation.y = -2.5;
  ship.updateMatrixWorld(true);
  scene.add(ship);
  ship.userData.solids = [-2.2, -0.8, 0.6, 2.0].map(s => addSolid(px + Math.sin(ship.rotation.y) * s, pz + Math.cos(ship.rotation.y) * s, 1.5, deckY - 1, deckY + 3.4));
  lamps.push(new THREE.Vector3(px + 1.5, ship.position.y - 0.5, pz + 2.5));
  return ship;
}

// -- lights that keep the player company ----------------------------------------------------------

function roamingLights(scene, count) {
  const lights = [];
  for (let i = 0; i < count; i++) {
    const l = new THREE.PointLight(0xffa862, 0, 15, 1.35); // the lamp map does the rest in the evening
    scene.add(l);
    lights.push({ l, lamp: null });
  }
  let wait = 0;
  return (dt, at) => {
    wait -= dt;
    if (wait <= 0) {
      wait = 0.4;
      const best = lamps.map(p => ({ p, d: p.distanceToSquared(at) })).sort((a, b) => a.d - b.d).slice(0, count).map(o => o.p);
      const spare = best.filter(p => !lights.some(o => o.lamp === p));
      for (const o of lights) if (!best.includes(o.lamp)) o.next = spare.pop() || null;
    }
    for (const o of lights) {
      if (o.lamp?.moves) o.l.position.copy(o.lamp);
      const leaving = o.next !== undefined && o.next !== o.lamp;
      const d = o.lamp ? o.lamp.distanceTo(at) : 99;
      const want = leaving || !o.lamp ? 0 : mix(2.2, 8, dusk.value) * Math.max(0, 1 - (d / 26) ** 2); // daylight drowns them
      o.l.intensity += (want - o.l.intensity) * (1 - Math.exp(-5 * dt));
      if (leaving && o.l.intensity < 0.4) {
        o.lamp = o.next;
        o.next = undefined;
        if (o.lamp) o.l.position.copy(o.lamp);
      }
    }
  };
}

export const FINDS = Object.values(PLACES).map(p => ({ name: p.name, spot: p, near: at => at.y < 14 && Math.hypot(at.x - p.x, at.z - p.z) < p.r }));
FINDS.unshift({ name: 'The Mosque of Highbough', spot: PATIO, near: at => at.y > TREES.mosque.y - 5 && Math.hypot(at.x - PATIO.x, at.z - PATIO.z) < PATIO.r - 1 });
FINDS.unshift({ name: 'Highbough', spot: TREES.garden, near: at => at.y > 13 && Math.hypot(at.x - TREES.pad.x, at.z - TREES.pad.z) > DECK + 0.6 && deckAt(at.x, at.z, at.y + 2) > 12 });

const in3 = (t, r, low, high) => at => at.y > low && at.y < high && Math.hypot(at.x - t.x, at.z - t.z) < r;
for (const t of [OLD.way, OLD.cross, OLD.library]) FINDS.push({ name: t.name, spot: t, near: in3(t, t.room + 1, -5, t.level + 3) });
FINDS.push({ name: 'The Town Hall', spot: TREES.hall, near: in3(TREES.hall, 5.4, TREES.hall.y - 0.5, TREES.hall.y + 3) }, { name: CAVE.name, spot: CAVE, near: in3(CAVE, 19, CAVE.y - 1, CAVE.y + 9) }, { name: 'The Singing Stone', spot: { x: CAVE.x + 13, z: CAVE.z }, near: at => Math.abs(at.z - CAVE.z) < 12 && in3({ x: CAVE.x + 13, z: CAVE.z }, 6.5, CAVE.y + 0.2, CAVE.y + 3)(at) },
  { name: 'The Falls Lookout', spot: LOOKOUT, near: in3(LOOKOUT, 3, UP - 1, UP + 3) }, { name: 'The Violet Grotto', spot: GROTTO, near: in3(GROTTO, 3.4, UP - 1, UP + 3) });
FINDS.push({ name: OLD.well.name, spot: OLD.well, near: in3(OLD.well, 17, OLD.well.level + 14, 40) }, // from its balcony
  { name: 'The Great Library', spot: OLD.library, near: in3(OLD.library, 14, LIBRARY.y - 0.5, 60) }, { name: 'The Quiet Room', spot: OLD.library, near: in3(OLD.library, 6.5, LIBRARY.y - 6, LIBRARY.y - 3) },
  { name: MOTHER.name, spot: MOTHER, near: in3(MOTHER, MOTHER.room, -5, MOTHER.level + 6) }, { name: 'The Falls Window', spot: MOTHER, near: at => Math.abs(at.y - MOTHER.level - MOTHER.look.up) < 2 && Math.hypot(at.x - MOTHER.x, at.z - MOTHER.z) > 27 && in3(MOTHER, 36, 0, 60)(at) }, { name: 'The Long Bough', spot: MOTHER.bough.tip, near: in3(MOTHER.bough.tip, 5, MOTHER.bough.tip.y - 1, MOTHER.bough.tip.y + 4) },
  { name: LOG.name, spot: LOG, near: in3(LOG, 5, -5, 4) },
  { name: MOON.name, spot: MOON, near: at => at.y < 9 && Math.hypot(at.x - MOON.x, at.z - MOON.z) < 13 && Math.hypot(at.x - MOON.x, at.z - MOON.z) > 6.4 }, { name: 'The Room of Stars', spot: MOON, near: in3(MOON, MOON.foot, 0, 5) },
  { name: RUIN.name, spot: RUIN, near: in3(RUIN, RUIN.r, 0.3, 2) }, { name: RUIN.hall.name, spot: RUIN.hall, near: in3(RUIN.hall, RUIN.hall.r, RUIN.low - 1, RUIN.low + 3) },
  { name: RISE.tree.name, spot: RISE, near: in3(RISE, RISE.room, RISE.foot - 1, RISE.foot + 2) }, { name: 'The Painted Room', spot: RISE, near: at => !RISE.riding && in3(RISE, 6, RISE.mid - 0.5, RISE.mid + 2)(at) }, { name: 'The Nest Above the Clouds', spot: RISE, near: in3(RISE, 9, RISE.top - 0.5, RISE.top + 5) });

export function addPlaces(scene, tex, quality) {
  addBridge(scene, tex);
  const stones = addStones(scene, tex);
  const ship = addShip(scene, quality.plants >= 1);
  const lights = roamingLights(scene, quality.lights);
  const found = new Set();
  /** `known`: the names of those she found another day. */
  const visit = (dt, player, onFind, hooks, known) => {
    if (known) for (const p of FINDS) if (known.includes(p.name)) found.add(p);
    stones(player, hooks)(dt);
    lights(dt, player);
    for (const place of FINDS) {
      if (found.has(place) || !place.near(player)) continue;
      found.add(place);
      onFind(place.name);
    }
  };
  visit.ship = ship;
  return visit;
}
export { layDeck };

// Out at sea: see isle.js.
FINDS.push({ name: ISLE.name, spot: LANDING, near: in3(LANDING, 16, 0, 5) }, { name: LIGHT.name, spot: LIGHT, near: in3(LIGHT, LIGHT.top, LIGHT.y + LIGHT.climb * LIGHT.turns - 1, 40) }, { name: NAUTILUS.name, spot: NAUTILUS, near: in3(NAUTILUS, 1.9, -1, 4) },
  { name: ARCH.name, spot: ARCH, near: in3(ARCH, 4.2, -2, 5) }, { name: PUFFER.name, spot: PUFFER, near: in3(PUFFER, 5, -2, 5) }, { name: POOLS.name, spot: POOLS, near: in3(POOLS, POOLS.r - 1, -2, 4) }, { name: PALM.name, spot: PALM, near: in3(PALM, 4.5, 0, 4) });
