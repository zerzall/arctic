// Highbough: a town in the trees. Decks round five great trunks, seed-shaped homes,
// rope bridges, a ramp from the forest floor, and lit homes far off among the giants.
import * as THREE from 'three';
import { heightAt, mix, pathAt, random, smooth, addSolid } from './world.js';
import { PIERS } from './moor.js';
import { CLOSE_GLSL, NOISE_GLSL, byHour, closeNormals, dusk, patch, time, SWAY_GLSL, wetted } from './shading.js';
import { BRIDGE, BRIDGES, DECK, DOCKS, LACE, PATIO, RAMP, TREES, FLOORS, HOUSE, HOUSES, UPPER, bridgeHeight, rampHeight, rim, treadHeight, WIDER, mastRadius, trunkRadius } from './decks.js';
import { barkAt, foliage, glowTexture, lamps, rooted } from './forest.js';
import { scatter } from './scatter.js';
import { Kit, vec } from './kit.js';
import { POWDER, ware } from './ware.js';
import { addPool } from './light.js';
import { addGates } from './gates.js';
import { addLift } from './lift.js';
import { laceDock } from './lacewing.js';
import { addPatio } from './patio.js';
import { HOLY, addMosque, mosqueMaterials, turned } from './mosque.js';
import { addPrayerHall } from './prayerhall.js';
import { furnish, lintel, openRoom } from './rooms.js';
import { addTownHall } from './townhall.js';
import { hangIvy } from './ivy.js';
import { TABLE, cafe, cafeTable, posts } from './cafes.js';
import { addGarden } from './gardens.js';
import { addWashing } from './wudu.js';
import { feet, isFlower, leafy, pieces } from './plants.js';
import { dressLedges } from './mountain.js';
import { mapBoard, shopSign, signpost } from './signs.js';
import { addLanding } from './landing.js';
import { paper, staves } from './nook.js';
import { HUES, leafRoof, leafage, wound } from './canopy.js';
import { layFloor, parquet } from './parquet.js';

const TAU = Math.PI * 2;
// Timber tints multiply a grey board, so they may go above one.
const OAK = [1.2, 0.98, 0.76], PALE = [1.6, 1.36, 1.04], DARK = [0.6, 0.48, 0.38], ROPE = [1.6, 1.36, 0.98], POST = [0.94, 0.75, 0.58];
const TEAL = [0.09, 0.3, 0.32], RUST = [0.62, 0.2, 0.09], OCHRE = [0.86, 0.5, 0.14], CREAM = [0.95, 0.86, 0.68], PLUM = [0.34, 0.12, 0.2];
const CLOTHS = [TEAL, RUST, OCHRE, CREAM, PLUM];
const LAMP = [0.985, 0.985]; // the lamp-coloured corner of the glow picture
const KINDS = ['timber', 'weave', 'cloth', 'glow', 'sign', 'leafage', 'parquet', ...HOLY];
const CLAY = [0.5, 0.215, 0.115], PETALS = [[1.5, 0.62, 0.08], [1.35, 0.2, 0.32], [1.5, 1.35, 1.15], [0.72, 0.42, 1.35], [1.5, 1.05, 0.2]];
const NAMES = ['Osk', 'Maren', 'Ilva', 'Dorrin', 'Sefa', 'Teo', 'Wren', 'Bram', 'Isa', 'Tea room', 'Book nook', 'Looms', 'Games', 'Map room', 'Star loft', 'Seed store', 'Treasury'];

const WHERE = { pad: 'The Landing', garden: 'Garden Deck', loft: 'The Loft', stair: 'Stair Deck', hearth: 'The Hearth', hall: 'Town Hall', library: 'Great Library', lift: 'To the Mosque', cave: 'Mountain Cave' };
const SPRING = 1.46; // where the arch of an open doorway begins
const shaded = (c, k) => [c[0] * k, c[1] * k, c[2] * k];
const polar = (t, a, r, y) => vec(t.x + Math.cos(a) * r, y, t.z + Math.sin(a) * r);
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));

// -- materials ---------------------------------------------------------------------------------

/** What shows through a window and an open door, painted once. */
function glowPicture() {
  const canvas = document.createElement('canvas'), c = canvas.getContext('2d'), rnd = random(88);
  canvas.width = 512;
  canvas.height = 256;
  const room = (x, w, top) => {
    const g = c.createRadialGradient(x + w * 0.5, top, 6, x + w * 0.5, 120, w * 0.85);
    g.addColorStop(0, '#fff0c0');
    g.addColorStop(0.22, '#ffc56a');
    g.addColorStop(0.6, '#cf7426');
    g.addColorStop(1, '#5d2a0d');
    c.fillStyle = g;
    c.fillRect(x, 0, w, 256);
    c.filter = 'blur(2.5px)';
    c.fillStyle = 'rgba(58,24,8,.8)';
    for (const y of [104, 168]) {
      c.fillRect(x + w * 0.08, y, w * 0.84, 5);
      for (let i = 0; i < 6; i++) { // jars and bowls on the shelves
        const jx = x + w * (0.12 + i * 0.135 + rnd() * 0.03), jw = 8 + rnd() * 12, jh = 10 + rnd() * 24;
        c.beginPath();
        c.ellipse(jx + jw / 2, y - jh * 0.45, jw / 2, jh * 0.52, 0, 0, TAU);
        c.fill();
        c.fillRect(jx + jw * 0.3, y - jh, jw * 0.4, jh * 0.4);
      }
    }
    for (let i = 0; i < 5; i++) { // herbs hung to dry
      const hx = x + w * (0.14 + i * 0.18);
      c.beginPath();
      c.moveTo(hx, 0);
      c.quadraticCurveTo(hx - 13, 30, hx, 44 + rnd() * 16);
      c.quadraticCurveTo(hx + 13, 30, hx, 0);
      c.fill();
    }
    c.filter = 'none';
  };
  room(0, 256, 70);
  room(256, 236, 96);
  c.fillStyle = '#ffcf86';
  c.fillRect(492, 0, 20, 256);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.flipY = false;
  return map;
}

/** Name boards for the houses, one under another: cut into the wood and painted. */
function namePicture() {
  const canvas = document.createElement('canvas'), c = canvas.getContext('2d'), rnd = random(41);
  canvas.width = 256;
  canvas.height = 96 * NAMES.length;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.font = 'italic 600 58px Georgia, "Times New Roman", serif';
  NAMES.forEach((name, i) => {
    const y = i * 96;
    c.fillStyle = '#4b2f1b';
    c.fillRect(0, y, 256, 96);
    for (let k = 0; k < 40; k++) { c.fillStyle = `rgba(${rnd() < 0.5 ? '20,8,0' : '190,130,80'},.12)`; c.fillRect(0, y + rnd() * 96, 256, 1 + rnd() * 3); }
    c.strokeStyle = '#d6aa5e';
    c.lineWidth = 3;
    c.strokeRect(9, y + 9, 238, 78);
    c.font = `italic 600 ${name.length > 7 ? 46 : 58}px Georgia, "Times New Roman", serif`;
    c.fillStyle = '#1c0f07';
    c.fillText(name, 130, y + 48);
    c.fillStyle = '#f0cd86';
    c.fillText(name, 128, y + 46);
  });
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return map;
}

function materials(tex, fine) {
  const weathered = (map, normal, key, extra) => patch(new THREE.MeshStandardMaterial({ map, normalMap: normal, vertexColors: true, roughness: 0.86, ...extra }), key, shader => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vAt; varying float vUp;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        #ifdef USE_INSTANCING
          vAt = (instanceMatrix * vec4(position, 1.)).xyz; vUp = normalize(mat3(instanceMatrix) * normal).y;
        #else
          vAt = position; vUp = normal.y;
        #endif`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nuniform float uDusk; varying vec3 vAt; varying float vUp;\n${NOISE_GLSL}\n${CLOSE_GLSL}`)
      .replace('#include <normal_fragment_maps>', closeNormals('vNormalMapUv', 3.3, 0.6))
      .replace('#include <color_fragment>', `#include <color_fragment>
        diffuseColor.rgb = max(diffuseColor.rgb, vec3(0.)); // at an outline the colours are read a little past the edge
        float closeBy = nearness(6.); diffuseColor.rgb *= closeUp(map, vMapUv * 3.3 + .31, closeBy * .6);
        float broad = fbm2(vAt.xz * .55 + vAt.y * .4), fine = vnoise(vAt.xz * 5. + vAt.y * 3.);
        diffuseColor.rgb *= .72 + .56 * broad;
        ${key === 'timber' ? `{ // no two boards alike: flames and dark streaks of their own, and here and there a knot with its rings
          vec2 g = vMapUv; float px = length(fwidth(g)), bend = vnoise(vec2(g.x * 1.3, g.y * .5)); diffuseColor.rgb *= (.82 + .36 * vnoise(vec2(g.x * 24. + bend * 3., g.y * .55))) * (.84 + .32 * vnoise(vec2(g.x * 6.5 + bend * 2., g.y * .33 + 9.)));
          vec2 c = g * vec2(3.1, .92), i = floor(c), h = vec2(hash21(i + 3.), hash21(i + 41.)); if (h.x > .66 && px < .03) { vec2 d = (c - i - .3 - .4 * vec2(h.y, fract(h.y * 7.))) / vec2(3.1, .92); float size = .011 + .022 * fract(h.x * 23.), r = length(d * vec2(1., .66)) * (.92 + .16 * vnoise(d * 60. + h * 9.)), soft = max(px, .0015), k = smoothstep(size + soft, size - soft, r), rings = mix(.5 + .5 * cos(r / size * 11.), .5, smoothstep(.1, .5, px / size));
            diffuseColor.rgb *= 1. - .42 * exp(-max(r - size, 0.) / size * .8) * (.35 + .65 * rings); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.62, .46, .36) * (.7 + .6 * rings), k); } }` : ''}
        float moss = smoothstep(.5, .74, broad + (fine - .5) * .22 + max(vUp, 0.) * ${key === 'timber' ? '.03' : '.0'} - .07);
        float grey = dot(diffuseColor.rgb, vec3(.3,.59,.11));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.12,.17,.055) * (.5 + grey * 2.4), moss * ${key === 'timber' ? '.6' : '.3'});${key === 'weave' ? '\n        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(grey) * vec3(.62, .6, .56), uDusk * .5); // straw must not burn orange by lamplight' : ''}`);
    // Boards that lie flat are damp in places: darker, smoother, and they catch the lamps.
    if (key === 'timber') shader.uniforms.uFeet = feet;
    // A rail or a post right before the lens thins away, so that it never hides her; what is underfoot stays.
    if (key === 'timber') shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uFeet;').replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
        float before = length(vViewPosition);
        if (before < 1.9 && vAt.y > uFeet.y + .3 && vAt.y < uFeet.y + 2.6 && fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) > smoothstep(1., 1.9, before)) discard;`).replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        float damp = smoothstep(.47, .6, vnoise(vAt.xz * .42 + 7.) * .75 + fine * .25) * smoothstep(.8, .97, vUp) * (1. - moss);
        diffuseColor.rgb *= 1. - .3 * damp; roughnessFactor = mix(roughnessFactor, .34 + .3 * (1. - broad), damp * .9);`);
    if (key === 'timber') wetted(shader);
  });
  const cloth = patch(new THREE.MeshStandardMaterial({ map: tex.cloth, normalMap: tex.cloth_n, vertexColors: true, roughness: 0.95, side: THREE.DoubleSide }), 'cloth', shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>\nvarying float vHigh;\n${SWAY_GLSL}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vHigh = position.y;
        { float hang = fract(uv.y * .0) + min(uv.y * .5, 1.); transformed.xz += sway(position.xz * 2.3, .1 * hang); }`);
    // Thin cloth glows a little when the sun is behind it.
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vHigh;')
      .replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb = vec3(dot(diffuseColor.rgb, vec3(.4,.4,.2))) * 1.9;')
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = max(diffuseColor.rgb, vec3(0.));')
      // Washing and awnings right before the lens thin away, so that they never hide her; a roof over the lens hides nothing.
      .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
        float before = length(vViewPosition);
        if (before < 3.6 && vHigh < cameraPosition.y + .3 && fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) > smoothstep(2.1, 3.6, before)) discard;`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb * .16;');
  });
  const glow = new THREE.MeshStandardMaterial({ vertexColors: true, color: 0x0c0603, emissive: 0xffffff, emissiveMap: glowPicture(), emissiveIntensity: 1.9, roughness: 0.35 });
  glow.onBeforeCompile = shader => { shader.fragmentShader = shader.fragmentShader.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
      { float before = length(vViewPosition); if (before < 1.9 && fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) > smoothstep(1.1, 1.9, before)) discard; } // a lantern right before the lens thins away`).replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = max(diffuseColor.rgb, vec3(0.));').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance *= max(vColor.rgb, vec3(0.));'); };
  const names = namePicture(), holy = mosqueMaterials(fine);
  const sign = patch(new THREE.MeshStandardMaterial({ map: names, roughness: 0.7, emissive: 0xffffff, emissiveMap: names }), 'sign', () => {});
  byHour(k => { glow.emissiveIntensity = 1.9 + 0.9 * k; holy.screen.emissiveIntensity = 0.7 + 0.55 * k; sign.emissiveIntensity = 0.04 + 0.2 * k; });
  return {
    ...holy, sign,
    timber: weathered(tex.timber, tex.timber_n, 'timber', { normalScale: new THREE.Vector2(0.9, 0.9) }),
    weave: weathered(tex.weave, tex.weave_n, 'weave'),
    cloth, glow, leafage: leafage(), parquet: parquet(tex),
  };
}

// -- the carpenter --------------------------------------------------------------------------------

/** One corner of the town: a kit for each material, all placed together. */
class Yard {
  constructor(seed, fine) {
    this.rnd = random(seed);
    this.fine = fine; // 1 on a computer, less on a phone
    for (const k of KINDS) this[k] = new Kit(seed);
    this.halos = [];
    this.seats = [];
    this.leaves = [];
    this.smokes = []; // where smoke rises: [place, how much]
    this.props = {};
  }
  place(matrix) { for (const k of KINDS) this[k].at.copy(matrix); }
  tone(c, spread = 0.16) { const k = 1 - spread / 2 + this.rnd() * spread; return [c[0] * k, c[1] * k, c[2] * (k * 0.5 + 0.5)]; }

  prop(name, at, size, turn = this.rnd() * TAU) {
    (this.props[name] ||= []).push({ x: at.x, y: at.y, z: at.z, ry: turn, s: size });
  }
  haloAt(at) { this.halos.push(this.timber.world(at)); }
  /** Leaves in the world: a clump at a point. */
  bush(at, size, cards = 7, kind = 0) { this.leaves.push({ at: this.timber.world(at), size, cards, kind }); }

  /** Open flowers, scattered over a clump of leaves of radius r. */
  flowers(at, r, n, colour) {
    const kit = this.cloth, rnd = this.rnd;
    for (let k = 0; k < Math.round(n * Math.max(0.6, this.fine)); k++) {
      const a = rnd() * TAU, h = 0.15 + rnd() * 0.85, w = Math.sqrt(1 - h * h), out = vec(Math.cos(a) * w, h, Math.sin(a) * w), c = at.clone().addScaledVector(out, r * (0.85 + rnd() * 0.3));
      const side = vec(-Math.sin(a), 0, Math.cos(a)), up = vec().crossVectors(out, side), size = 0.05 + rnd() * 0.028, turn = rnd() * TAU, i = kit.count, tone = shaded(colour, 0.8 + rnd() * 0.35);
      const put = (b, l, lift, colour) => kit.vertex(c.clone().addScaledVector(side, Math.cos(b) * l).addScaledVector(up, Math.sin(b) * l).addScaledVector(out, lift), out, 0, 0, colour);
      put(0, 0, size * 0.16, [0.95, 0.5, 0.05]);
      for (let q = 0; q < 5; q++) put(turn + q / 5 * TAU, size * 0.24, size * 0.08, [1.1, 0.68, 0.08]); // a yellow heart
      for (let q = 0; q < 5; q++) kit.index.push(i, i + 1 + q, i + 1 + (q + 1) % 5);
      const deep = shaded(tone, 0.5), pale = shaded(tone, 1.08), petal = kit.count;
      for (let q = 0; q < 5; q++) { // five round petals, darker towards the heart, each a little cupped
        const b = turn + q / 5 * TAU;
        put(b, size * 0.12, 0, deep);
        for (const [d, l, lift, colour] of [[-0.42, 0.55, 0.1, tone], [-0.5, 0.86, 0.3, pale], [-0.2, 1.05, 0.26, pale], [0.2, 1.05, 0.26, pale], [0.5, 0.86, 0.3, pale], [0.42, 0.55, 0.1, tone]]) put(b + d, size * l, size * lift, colour);
        for (let e = 1; e < 6; e++) kit.index.push(petal + q * 7, petal + q * 7 + e, petal + q * 7 + e + 1);
      }
    }
  }
  /** A clay pot with something in flower. */
  pot(at, size, colour) {
    ware(this.stone, at, [[0.13, 0], [0.165, 0.15], [0.2, 0.3], [0.232, 0.31], [0.238, 0.345], [0.235, 0.378], [0.215, 0.386], [0.2, 0.375], [0.19, 0.33]].map(([r, y]) => [r * size, y * size]), this.fine < 1 ? 20 : 28, shaded(CLAY, 0.85 + this.rnd() * 0.35), 1 + Math.floor(Math.abs(at.x * 7 + at.z * 13)) % 3, { round: 1 });
    const top = at.clone().add(vec(0, 0.52 * size, 0));
    ware(this.stone, at, [[0.2, 0.335], [0.12, 0.36], [0.005, 0.37]].map(([r, y]) => [r * size, y * size]), 14, [0.09, 0.06, 0.04], POWDER); // dark earth
    this.bush(top, 0.36 * size, 9, 0);
    this.bush(at.clone().add(vec(0, 0.42 * size, 0)), 0.3 * size, 7, 0);
    this.flowers(top, 0.25 * size, 18, colour);
  }

  /** A washing line from a to b with the week's clothes on it. */
  washing(a, b, sag = 0.16) {
    const { cloth, rnd } = this, long = a.distanceTo(b), along = vec(b.x - a.x, 0, b.z - a.z).normalize(), front = vec(-along.z, 0, along.x);
    const cord = t => a.clone().lerp(b, t).add(vec(0, -sag * 4 * t * (1 - t), 0));
    this.timber.pole(Array.from({ length: 13 }, (_, i) => cord(i / 12)), 0.012, 4, ROPE);
    const hues = [CREAM, TEAL, RUST, OCHRE, PLUM, CREAM];
    let x = 0.35, kind = Math.floor(rnd() * 4);
    while (x < long - 0.75) {
      const wide = [0.62, 0.95, 0.42, 0.5][kind % 4], at = x + wide / 2, c = shaded(hues[Math.floor(rnd() * hues.length)], 0.85 + rnd() * 0.3), curl = rnd() * TAU;
      const p = (s, drop) => cord((at + s) / long).add(vec(0, -drop, 0)).addScaledVector(front, 0.035 * Math.sin(s * 11 + curl + drop * 2) * Math.min(1, drop * 3));
      if (kind % 4 === 0) { // a shirt
        cloth.sheet((u, v) => p((u - 0.5) * (0.42 + 0.05 * v), 0.01 + v * 0.66 + (v < 0.01 ? 0.07 * Math.exp(-(((u - 0.5) * 7) ** 2)) : 0)), 8, 6, c, { trim: (u, v) => (v > 0.95 ? shaded(c, 0.6) : null) });
        for (const s of [-1, 1]) cloth.sheet((u, v) => p(s * (0.2 + v * 0.2 - u * 0.02), 0.012 + v * 0.26 + u * 0.2), 2, 4, c, { trim: (u, v) => (v > 0.9 ? shaded(c, 0.6) : null) });
      } else if (kind % 4 === 1) { // a sheet or a towel
        const tall = 0.72 + rnd() * 0.16;
        cloth.sheet((u, v) => p((u - 0.5) * 0.9, 0.005 + v * tall), 12, 6, c, { trim: (u, v) => (v > 0.7 && v < 0.9 ? shaded(OCHRE, 0.9) : null) });
      } else if (kind % 4 === 2) { // trousers
        cloth.sheet((u, v) => p((u - 0.5) * 0.36, v * 0.24), 6, 2, c);
        for (const s of [-1, 1]) cloth.sheet((u, v) => p(s * (0.095 + 0.02 * v) + (u - 0.5) * (0.17 - 0.03 * v), 0.23 + v * 0.6), 3, 5, c);
      } else for (const s of [-0.17, -0.05, 0.09, 0.2]) cloth.sheet((u, v) => p(s + (u - 0.5) * 0.085 + (v > 0.75 ? 0.05 : 0), v * 0.27), 2, 4, shaded(c, s < 0 ? 1 : 0.8), { trim: (u, v) => (v < 0.2 ? CREAM : null) }); // socks
      for (const s of kind % 4 === 3 ? [-0.17, -0.05, 0.09, 0.2] : [-0.36, 0.36]) { const q = p(s * wide, 0); this.timber.beam(q.clone().add(vec(0, 0.035, 0)), q.clone().add(vec(0, -0.045, 0)), 0.018, 0.026, PALE); } // pegs
      x += wide + 0.08 + rnd() * 0.16;
      kind += 1 + Math.floor(rnd() * 2);
    }
  }

  /** A lantern of bent wood and amber skin hanging from `at`. */
  lantern(at, size = 0.2, drop = 0.45, light = true) {
    const { timber, glow } = this, y = at.y - drop - size * 1.5, c = vec(at.x, y, at.z);
    timber.pole([at, vec(at.x, y + size * 1.5, at.z)], 0.012, 4, ROPE);
    const start = glow.count;
    const keep = glow.at.clone();
    glow.at.multiply(new THREE.Matrix4().makeTranslation(c.x, c.y, c.z));
    const coarse = this.fine < 1 || size < 0.12;
    paper(glow, size, coarse ? 10 : 16, coarse ? 6 : 12, [1, 1, 1]);
    glow.at.copy(keep);
    for (let i = start; i < glow.count; i++) glow.uv.set([...LAMP], i * 2);
    staves(timber, size, coarse ? 10 : 16, coarse ? 6 : 12, 5, 0.01, DARK, [c.x, c.y, c.z]);
    timber.pole([vec(c.x, y + size * 1.15, c.z), vec(c.x, y + size * 1.55, c.z)], [size * 0.62, size * 0.12], 8, DARK);
    const at2 = timber.world(c);
    this.halos.push(at2);
    if (light) lamps.push(at2); else if (size > 0.1) addPool(at2, 0.5);
  }

  /** A line between two points that sags, with little cloth leaves pinned along it. */
  garland(a, b, sag, gap = 0.42) {
    const points = [], n = 10, long = a.distanceTo(b);
    for (let i = 0; i <= n; i++) { const t = i / n; points.push(a.clone().lerp(b, t).add(vec(0, -sag * 4 * t * (1 - t), 0))); }
    this.timber.pole(points, 0.014, 4, ROPE);
    const across = vec(b.x - a.x, 0, b.z - a.z).normalize(), count = Math.floor(long / gap);
    for (let i = 1; i < count; i++) {
      const t = i / count, at = a.clone().lerp(b, t).add(vec(0, -sag * 4 * t * (1 - t), 0)), w = 0.13, colour = this.tone(CLOTHS[Math.floor(this.rnd() * CLOTHS.length)]), drop = 0.3 + this.rnd() * 0.1;
      this.cloth.sheet((u, v) => at.clone().addScaledVector(across, (u - 0.5) * 2 * w * (1.02 - v ** 1.6)).add(vec(0, -v * drop, 0)), 2, 2, colour);
    }
  }

  /**
   * A railing through deck-level points: posts, a bent handrail and two ropes.
   * lean moves the top outward, away from `middle`.
   */
  rail(points, middle, high = 1.02) {
    const { timber, rnd } = this, tops = [];
    points.forEach((at, i) => {
      const out = middle ? vec(at.x - middle.x, 0, at.z - middle.z).normalize().multiplyScalar(0.07) : vec(0, 0, 0);
      const top = at.clone().add(out).add(vec((rnd() - 0.5) * 0.04, high + (i % 3 === 1 ? 0.16 : 0.03), (rnd() - 0.5) * 0.04));
      timber.pole([at.clone().add(vec(0, -0.32, 0)), at.clone().lerp(top, 0.5), top], [0.062, 0.052, 0.046], 6, this.tone(POST, 0.3));
      tops.push(at.clone().add(out).add(vec(0, high, 0)));
    });
    const line = (h, r, sag, colour, sides) => {
      const path = [];
      for (let i = 0; i < points.length - 1; i++) {
        const a = points[i].clone().lerp(tops[i], h), b = points[i + 1].clone().lerp(tops[i + 1], h);
        for (let k = 0; k < 3; k++) { const t = k / 3; path.push(a.clone().lerp(b, t).add(vec(0, -sag * 4 * t * (1 - t) + (r > 0.03 ? (rnd() - 0.5) * 0.022 : 0), 0))); }
      }
      path.push(points.at(-1).clone().lerp(tops.at(-1), h));
      timber.pole(path, r, sides, colour);
    };
    if (points.length < 2) return;
    line(1, 0.045, 0, this.tone(OAK), 6);
    line(0.68, 0.016, 0.05, ROPE, 4);
    line(0.36, 0.016, 0.06, ROPE, 4);
  }

  /** Two bent saplings that meet over a way through, with a lantern under them. */
  gate(at, along, half, high = 2.9) {
    const { timber } = this, side = vec(-along.z, 0, along.x);
    for (const s of [-1, 1]) {
      const path = [], bends = 12;
      for (let i = 0; i <= bends; i++) {
        const t = i / bends;
        path.push(at.clone().addScaledVector(side, s * half * (1.12 - 1.42 * Math.pow(t, 2.6))).add(vec(0, -0.4 + (high + 0.4) * Math.sin(t * 1.5) / Math.sin(1.5), 0)));
      }
      timber.pole(path, path.map((_, i) => mix(0.135, 0.035, (i / bends) ** 1.2)), 8, this.tone(OAK));
      for (const h of [0.8, 2.05]) { // rope lashings
        const c = path[h < 1 ? 4 : 8];
        timber.pole([c.clone().add(vec(0, -0.09, 0)), c.clone().add(vec(0, 0.09, 0))], h < 1 ? 0.125 : 0.095, 7, ROPE);
      }
    }
    this.lantern(at.clone().add(vec(0, high - 0.08, 0)), 0.17, 0.22);
    return high;
  }
}

/**
 * A home shaped like a seed pod. Its floor is at y 0, its door faces +z.
 * R: radius. simple: for far-off homes.
 */
function home(yard, R, { simple = false, door = true, windows = [1.5, -1.5, 2.55, -2.55], cloth = TEAL, tall = 1, wall: paint = [1.7, 1.5, 1.2], name, chimney = !!name, open = false } = {}) {
  const { timber, weave, glow, rnd, fine } = yard, round = simple ? 14 : Math.round(30 * Math.max(0.75, fine));
  const wall = y => { // the body's outline
    const knots = [[-1.25, 0.2], [-1.05, 0.55], [-0.6, 0.9], [0, 1.03], [0.7, 1.09], [1.4, 1.06], [2.0, 0.97], [2.45, 0.86]];
    for (let i = 1; i < knots.length; i++) if (y / tall <= knots[i][0]) { const [a, b] = [knots[i - 1], knots[i]]; return R * mix(a[1], b[1], smooth(a[0], b[0], y / tall) * 0.5 + 0.5 * (y / tall - a[0]) / (b[0] - a[0])); }
    return R * 0.86;
  };
  const line = (from, to, n) => Array.from({ length: n + 1 }, (_, i) => { const y = mix(from, to, i / n) * tall; return [wall(y), y]; });
  timber.lathe([[0.02, -1.36 * tall], ...line(-1.25, 0, simple ? 3 : 7)], round, DARK, { tile: 1.1, shade: y => 0.75 + 0.35 * smooth(-1.2, 0, y) });
  const shade = y => 1 - 0.5 * smooth(1.5, 2.4, y / tall) - 0.25 * smooth(0.35, 0, y / tall), gap = open ? Math.asin(HOUSE.door / wall(1)) : 0;
  weave.lathe(line(0, 2.45, simple ? 3 : 7), round, paint, { tile: 1.25, shade, from: gap, sweep: TAU - 2 * gap });
  if (open) lintel(weave, wall, { half: HOUSE.door, spring: SPRING, top: 2.45 * tall, colour: paint, shade });

  const on = (a, y, out = 0) => { const r = wall(y) + out; return vec(Math.sin(a) * r, y, Math.cos(a) * r); };
  if (!simple) {
    const ribs = 12;
    for (let k = 0; k < ribs; k++) {
      const a = (k + 0.5) / ribs * TAU, path = [];
      for (let i = 0; i <= 8; i++) path.push(on(a, mix(-1.1, 2.4, i / 8) * tall, 0.015));
      timber.pole(path, 0.055, 5, yard.tone(OAK, 0.3));
    }
    for (const [y, r] of [[0, 0.07], [2.3, 0.05], [0.92, 0.03]]) {
      const past = open && y < 1.5 ? gap + 0.05 : 0; // nothing across an open doorway
      timber.pole(Array.from({ length: 24 }, (_, k) => on(past ? mix(past, TAU - past, k / 23) : k / 24 * TAU, y * tall, 0.02)), r, 6, yard.tone(OAK), { closed: !past });
    }
  }

  // The roof: a bell of overlapping leaf-cut shingles that curls to one side.
  const eave = R * 1.52, low = 2.02 * tall, high = 3.1 * tall * Math.sqrt(R / 2), leanWay = rnd() * TAU, lean = R * 0.32;
  const roof = t => ({ r: eave * ((1 - t) * 0.5 + (1 - t) ** 2.6 * 0.5) + 0.03, y: low + high * (0.16 * t + 0.84 * Math.pow(Math.max(0, t), 1.18)) });
  const tip = t => vec(Math.sin(leanWay), 0, Math.cos(leanWay)).multiplyScalar(lean * t * t * t);
  const over = (t, a, out = 0) => { const q = roof(t); return tip(t).add(vec(Math.sin(a) * (q.r + out), q.y, Math.cos(a) * (q.r + out))); };
  timber.lathe([[eave * 0.97, low - 0.02], [wall(2.3 * tall) * 0.9, low + 0.5 * tall]], round, DARK, { tile: 1.3, inside: false, shade: () => 0.5 });
  { // the skin under the shingles; seen from below at the eaves and closing any gaps
    const base = timber.count, rows = simple ? 7 : 9;
    for (let j = 0; j <= rows; j++) for (let k = 0; k <= round; k++) {
      const a = k / round * TAU, t = j / rows;
      timber.vertex(over(t, a, -0.03), vec(Math.sin(a), 0.6, Math.cos(a)).normalize(), k / round * 9, t * 4, simple ? shaded(POST, 0.75 + 0.3 * (j % 2)) : DARK, 1);
    }
    for (let j = 0; j < rows; j++) for (let k = 0; k < round; k++) { const a = base + j * (round + 1) + k, b = a + round + 1; timber.index.push(a, a + 1, b, a + 1, b + 1, b, a, b, a + 1, a + 1, b, b + 1); } // both sides: many are seen from below
  }
  if (!simple) {
    const rows = Math.round(11 * Math.max(0.8, fine)), each = 0.36 / Math.max(0.8, fine);
    for (let j = 0; j < rows; j++) {
      const t0 = j / rows * 0.94 - 0.035, t1 = Math.min(0.99, t0 + 1.62 / rows), r = roof(Math.max(0, t0)).r;
      const n = Math.max(5, Math.round(r * TAU / each)), half = TAU / n * 0.56;
      for (let k = 0; k < n; k++) {
        const a = (k + (j % 2) / 2 + (rnd() - 0.5) * 0.18) / n * TAU, lift = 0.05 + rnd() * 0.035, d = t0 + (rnd() - 0.5) * 0.018;
        const mossy = rnd() < 0.16, colour = mossy ? yard.tone([0.62, 0.86, 0.42], 0.3) : yard.tone([0.98, 0.72, 0.5], 0.5);
        const up1 = over(t1, a - half * 0.8, 0.006), up2 = over(t1, a + half * 0.8, 0.006);
        const s1 = over(d + 0.032, a - half, lift * 0.8), s2 = over(d + 0.032, a + half, lift * 0.8), foot = over(d, a, lift + 0.012);
        const normal = foot.clone().sub(up1).cross(up2.clone().sub(up1)).normalize();
        if (normal.y < 0) normal.negate();
        const u = rnd() * 3, v = rnd() * 3, i = timber.count, thick = normal.clone().multiplyScalar(-0.035);
        timber.vertex(up1, normal, u, v + 0.6, colour, 0.5);
        timber.vertex(s1, normal, u, v + 0.08, colour, 1);
        timber.vertex(foot, normal, u + 0.17, v, colour, 1.12);
        timber.vertex(s2, normal, u + 0.34, v + 0.08, colour, 1);
        timber.vertex(up2, normal, u + 0.34, v + 0.6, colour, 0.5);
        timber.index.push(i, i + 1, i + 2, i, i + 2, i + 3, i, i + 3, i + 4);
        timber.quad(s1.clone().add(thick), foot.clone().add(thick), foot, s1, [u, v, u + 0.17, v + 0.04], colour, [0.4, 0.4, 0.7, 0.7]);
        timber.quad(foot.clone().add(thick), s2.clone().add(thick), s2, foot, [u, v, u + 0.17, v + 0.04], colour, [0.4, 0.4, 0.7, 0.7]);
      }
    }
    for (let k = 0; k < 14; k++) { // rafter ends
      const a = (k + 0.5) / 14 * TAU, y = low - 0.05, d = vec(Math.sin(a), 0, Math.cos(a));
      timber.beam(d.clone().multiplyScalar(wall(2.2 * tall) - 0.1).setY(y + 0.3), d.clone().multiplyScalar(eave + 0.03).setY(y - 0.02), 0.07, 0.09, yard.tone(OAK, 0.3), 0.7);
    }
    const top = over(0.97, 0).setX(tip(0.97).x).setZ(tip(0.97).z), curl = [];
    for (let i = 0; i <= 6; i++) { const t = i / 6; curl.push(top.clone().add(vec(Math.sin(leanWay) * (0.5 * t + 0.35 * t * t), 0.75 * Math.sin(t * 2.1), Math.cos(leanWay) * (0.5 * t + 0.35 * t * t)))); }
    timber.pole(curl, [0.1, 0.085, 0.07, 0.055, 0.045, 0.035, 0.02], 6, OAK);
    yard.lantern(curl[6], 0.11, 0.12, false);
    if (chimney) { // a clay flue through the shingles, with a little hat
      const p = over(0.36, leanWay + Math.PI), at = h => p.clone().add(vec(0, h, 0));
      yard.stone.pole([at(-0.4), at(0.25), at(1.0)], [0.2, 0.15, 0.135], 10, shaded(CLAY, 0.8));
      for (const h of [0.14, 0.95]) turned(yard.stone, at(h), [[0.13, -0.05], [0.2, -0.04], [0.2, 0.04], [0.13, 0.05]], 10, CLAY);
      for (let k = 0; k < 3; k++) { const a = k / 3 * TAU, d = vec(Math.sin(a) * 0.12, 0, Math.cos(a) * 0.12); timber.pole([at(0.98).add(d), at(1.2).add(d)], 0.014, 4, DARK); }
      turned(yard.stone, at(1.2), [[0.24, 0], [0.13, 0.09], [0.01, 0.13]], 10, shaded(CLAY, 0.7));
      yard.smokes.push([timber.world(at(1.12)), 1]);
    }
  }

  const disc = (centre, out, r, uv) => { // a round pane
    const side = vec(out.z, 0, -out.x), up = vec().crossVectors(out, side).normalize(), i = glow.count, n = simple ? 8 : 16;
    if (up.y < 0) up.negate();
    glow.vertex(centre, out, uv[0] + uv[2] / 2, 0.5, [1, 1, 1]);
    for (let k = 0; k <= n; k++) { const a = k / n * TAU; glow.vertex(centre.clone().addScaledVector(side, Math.cos(a) * r).addScaledVector(up, Math.sin(a) * r), out, uv[0] + uv[2] * (0.5 + 0.5 * Math.cos(a)), 0.5 - 0.46 * Math.sin(a), [1, 1, 1]); }
    for (let k = 1; k <= n; k++) glow.index.push(i, i + k, i + k + 1);
    return { side, up };
  };
  for (const a of windows) {
    const y = 1.32 * tall, r = 0.4 * Math.sqrt(R / 2), out = vec(Math.sin(a), 0.02, Math.cos(a)).normalize(), c = on(a, y, r * r / (2 * R) + 0.012);
    const { side, up } = disc(c, out, r, [0, 0, 0.5]);
    if (simple) continue;
    const circle = (rr, o) => Array.from({ length: 18 }, (_, k) => c.clone().addScaledVector(side, Math.cos(k / 18 * TAU) * rr).addScaledVector(up, Math.sin(k / 18 * TAU) * rr).addScaledVector(out, o));
    timber.pole(circle(r * 1.05, 0.02), 0.055, 6, yard.tone(PALE), { closed: true });
    for (const [dx, dy] of [[1, 0], [0, 1]]) {
      const d = side.clone().multiplyScalar(dx).addScaledVector(up, dy).multiplyScalar(r);
      timber.beam(c.clone().sub(d).addScaledVector(out, 0.03), c.clone().add(d).addScaledVector(out, 0.03), 0.035, 0.035, DARK);
    }
    if (rnd() < 0.75) { // a flower box under the sill
      const b = c.clone().addScaledVector(up, -r - 0.24).addScaledVector(out, 0.16), h = side.clone().multiplyScalar(0.42);
      timber.beam(b.clone().sub(h), b.clone().add(h), 0.24, 0.2, yard.tone(OAK));
      for (const k of [-0.55, 0, 0.55]) yard.bush(b.clone().addScaledVector(h, k).add(vec(0, 0.2, 0)), 0.3, 5, rnd() < 0.5 ? 1 : 0);
      const petals = PETALS[Math.floor(rnd() * PETALS.length)];
      for (const k of [-0.6, 0, 0.6]) yard.flowers(b.clone().addScaledVector(h, k).add(vec(0, 0.16, 0)), 0.17, 6, petals);
    }
  }
  if (door && !simple) addPool(yard.timber.world(vec(0, 1.5, wall(tall) + 1)), 0.9); // light falls out of the open door
  if (name) { // whose house it is, on a board beside the door, under a small lantern
    const a = 0.62, c = on(a, 1.62, 0.12), out = vec(Math.sin(a), 0, Math.cos(a)), side = vec(out.z, 0, -out.x).multiplyScalar(0.4), row = NAMES.indexOf(name), rows = NAMES.length;
    timber.beam(c.clone().sub(side).addScaledVector(side, -0.12).addScaledVector(out, -0.03), c.clone().add(side).addScaledVector(side, 0.12).addScaledVector(out, -0.03), 0.05, 0.38, yard.tone(OAK));
    const p = (s, h) => c.clone().addScaledVector(side, s).add(vec(0, h, 0)).addScaledVector(out, 0.002);
    yard.sign.quad(p(-1, -0.15), p(1, -0.15), p(1, 0.15), p(-1, 0.15), [0, 1 - (row + 1) / rows, 1, 1 - row / rows], [1, 1, 1]);
    timber.pole([c.clone().add(vec(0, 0.5, 0)).addScaledVector(out, -0.12), c.clone().add(vec(0, 0.62, 0)).addScaledVector(out, 0.28)], 0.022, 5, POST);
    yard.lantern(c.clone().add(vec(0, 0.62, 0)).addScaledVector(out, 0.28), 0.085, 0.06, false);
    const first = NAMES.indexOf(name); // pots by the door, each house with flowers of its own
    [[-0.42, 1.15], [-0.66, 0.85], [-0.88, 1.05], [0.5, 0.8], [0.74, 1.1]].forEach(([a, size], i) => {
      const at = on(a, 0, 0.34).setY(0), w = yard.timber.world(at);
      yard.pot(at, size, PETALS[(first + (i % 2)) % PETALS.length]);
      addSolid(w.x, w.z, 0.2, w.y - 0.5, w.y + 0.6);
    });
  }
  if (door) {
    const r = wall(tall) + 0.05, w = open ? HOUSE.door : 0.5, h = open ? SPRING : 1.45, arch = [], shut = open || glow, back = open ? 0.2 : 0, i = shut.count;
    for (let k = 0; k <= 12; k++) { const a = Math.PI - k / 12 * Math.PI; arch.push(vec(Math.cos(a) * w, h + Math.sin(a) * w * 1.05, r)); }
    const outline = [vec(-w, 0.05, r), ...arch, vec(w, 0.05, r)];
    if (open) shut.at.copy(glow.at);
    shut.vertex(vec(0, 1.0, r - back), vec(0, 0, 1), 0.75, 0.5, [1, 1, 1]);
    for (const q of outline) shut.vertex(q.clone().setZ(r - back), vec(0, 0, 1), 0.73 + q.x * (open ? 0.35 : 0.44), 0.98 - q.y / 2.15 * 0.94, [1, 1, 1]);
    for (let k = 1; k < outline.length; k++) shut.index.push(i, i + k + 1, i + k);
    if (!simple) {
      for (const [o, th, c] of [[0.1, 0.085, PALE], [0.2, 0.06, OAK]]) timber.pole(outline.map(q => vec(q.x * (1.12 + o * 0.3), q.y * 1.03, r - 0.06 + o)), th, 6, yard.tone(c));
      timber.plank(vec(-0.75, 0.09, r + 0.62), vec(0.75, 0.09, r + 0.62), vec(0.75, 0.09, r - 0.25), vec(-0.75, 0.09, r - 0.25), 0.1, yard.tone(PALE));
      // A curtain drawn to one side, and a cloth awning on two poles.
      const s = rnd() < 0.5 ? 1 : -1;
      yard.cloth.sheet((u, v) => vec(s * (w * (open ? 1.12 : 0.98) - u * ((open ? 0.17 : 0.5) + 0.12 * Math.sin(v * 3))), 1.9 - v * 1.72, r + 0.05 + Math.sin(u * 19) * 0.035), 12, 5, shaded(cloth, 0.9));
      const reach = 1.35, top = 2.36, wide = 0.95;
      yard.cloth.sheet((u, v) => vec((u - 0.5) * 2 * wide * (1 + v * 0.12), top + 0.12 - v * 0.42 - 0.1 * Math.sin(u * Math.PI) * v - (v > 0.93 ? 0.1 * (1 + Math.cos(u * TAU * 5)) : 0), r - 0.1 + v * reach),
        20, 8, cloth, { pattern: (u, v) => (v > 0.86 ? shaded(CREAM, 0.85) : null) });
      for (const x of [-1, 1]) timber.pole([vec(x * wide, 1.0, r - 0.02), vec(x * wide * 1.06, 1.62, r + reach * 0.62), vec(x * wide * 1.1, top - 0.3, r + reach * 0.97)], 0.028, 5, POST);
    }
  }
}

/**
 * What carries a building of stone: a truss as deep as a house under every corner of the deck, seated in a
 * collar on the trunk; ring beams from one to the next, joists between them, and bronze at every joint.
 */
function framing(yard, t, y, { R, girth, sides, trunk = t }) {
  const { timber, gold } = yard, OAKEN = [2.7, 1.65, 1.0], HEART = [2.1, 1.2, 0.7], BRONZE = [0.5, 0.29, 0.14], half = Math.PI / sides, foot = -15;
  const seat = girth(y + foot) - 0.5, at = (a, r, h) => vec(trunk.x + Math.cos(a) * r, y + h, trunk.z + Math.sin(a) * r), TOP = -0.95;
  const corners = Array.from({ length: sides }, (_, k) => { // seen from the trunk, which need not stand in the middle: which way, how far, and where the posts of its truss stand
    const x = t.x + Math.cos(k / sides * TAU) * R - trunk.x, z = t.z + Math.sin(k / sides * TAU) * R - trunk.z, tip = Math.hypot(x, z) - 0.55;
    return { a: Math.atan2(z, x), tip, nodes: [0, 1, 2, 3].map(i => mix(8.4, tip - 2.9, i / 3)), low: r => mix(foot, -2.5, (r - seat) / (tip - seat)) }; // low: the line of the raking timbers
  });
  /** Timber set beside its line: s metres to the side. */
  const set = (a, r0, h0, r1, h1, w, d, colour, s = 0) => { const o = vec(-Math.sin(a) * s, 0, Math.cos(a) * s); timber.beam(at(a, r0, h0).add(o), at(a, r1, h1).add(o), w, d, yard.tone(colour, 0.2)); };
  for (let k = 0; k < sides; k++) {
    const { a, tip, nodes, low } = corners[k], on = corners[(k + 1) % sides], next = on.a;
    for (const s of [-0.34, 0.34]) { // top and raking timbers go in pairs, with the web between them
      set(a, girth(y) - 0.6, TOP, tip + 0.3, TOP, 0.3, 0.85, OAKEN, s);
      set(a, seat, foot, tip, low(tip), 0.34, 0.95, OAKEN, s);
    }
    set(a, tip - 0.1, TOP - 0.2, tip - 0.1, low(tip) - 0.45, 0.4, 0.5, HEART);
    nodes.forEach((r, i) => {
      set(a, r, TOP, r, low(r), 0.36, 0.5, HEART);
      const r1 = nodes[i + 1] ?? tip - 0.3;
      set(a, r, low(r), r1, TOP - 0.1, 0.34, 0.46, HEART); // each leans out from the foot of one post to the head of the next
      for (const h of [TOP, low(r)]) gold.beam(at(a, r - 0.48, h - (h === TOP ? 0 : 0.2)), at(a, r + 0.48, h + (h === TOP ? 0 : 0.2)), 1.04, h === TOP ? 0.5 : 0.6, BRONZE);
      for (const h of [TOP, low(r)]) for (const d of [-0.28, 0.28]) { const o = vec(-Math.sin(a), 0, Math.cos(a)); gold.beam(at(a, r + d, h).addScaledVector(o, -0.6), at(a, r + d, h).addScaledVector(o, 0.6), 0.13, 0.13, [0.9, 0.6, 0.3]); }
    });
    gold.beam(at(a, tip - 0.7, low(tip) - 0.2), at(a, tip + 0.15, low(tip) + 0.1), 1.08, 1.05, BRONZE);
    gold.beam(at(a, seat + 0.5, foot + 0.25), at(a, seat + 1.7, foot + 0.9), 1.1, 1.05, BRONZE);
    set(a, seat - 0.2, foot - 2.6, seat + 1.6, foot - 0.1, 0.9, 0.8, HEART); // the corbel under each foot
    set(a, girth(y - 6) - 0.4, foot + 5.2, nodes[0], TOP - 0.4, 0.42, 0.55, OAKEN); // and a brace high on the trunk
    // from this truss to the next
    for (const i of [0, 1, 2, 3]) timber.beam(at(a, nodes[i], TOP - 0.1), at(next, on.nodes[i], TOP - 0.1), 0.4, 0.8, yard.tone(OAKEN, 0.2));
    timber.beam(at(a, tip + 0.2, -0.82), at(next, on.tip + 0.2, -0.82), 0.42, 1.05, yard.tone(OAKEN, 0.2));
    for (const i of [1, 3]) {
      const r = nodes[i], q = on.nodes[i];
      timber.beam(at(a, r, low(r)), at(next, q, on.low(q)), 0.38, 0.5, yard.tone(OAKEN, 0.2));
      timber.beam(at(a, r, low(r) + 0.2), at(next, q, TOP - 0.4), 0.24, 0.32, yard.tone(HEART, 0.2)); // crossed, so nothing can sway
      timber.beam(at(next, q, on.low(q) + 0.2), at(a, r, TOP - 0.4), 0.24, 0.32, yard.tone(HEART, 0.2));
    }
    const flat = R * Math.cos(half);
    for (let j = 1; j < 8; j++) { // joists, as long as there is room for them
      const s = (j / 8 - 0.5) * 2 * flat * Math.tan(half), from = Math.max(8.4, Math.abs(s) / Math.tan(half) + 0.4), m = (k + 0.5) / sides * TAU, c = Math.cos(m), q = Math.sin(m), on = r => vec(t.x + c * r - q * s, y - 0.33, t.z + q * r + c * s);
      if (flat - from > 1) timber.beam(on(from), on(flat - 0.1), 0.2, 0.42, yard.tone(HEART, 0.25));
    }
  }
  for (const [h, tall, thick] of [[foot - 0.6, 0.95, 0.34], [foot + 5.1, 0.6, 0.26]]) { // collars round the trunk
    const r = girth(y + h) * 1.05 + thick / 2;
    for (let k = 0; k < 24; k++) timber.beam(at((k - 0.03) / 24 * TAU, r, h), at((k + 1.03) / 24 * TAU, r, h), thick, tall, yard.tone(OAKEN, 0.2));
    for (const d of [-0.3, 0.3]) gold.pole(Array.from({ length: 48 }, (_, k) => at(k / 48 * TAU, r + thick / 2, h + d * tall)), 0.06, 5, BRONZE, { closed: true });
  }
  for (let k = 0; k < sides; k += 2) { const p = vec(t.x + Math.cos(k / sides * TAU + half) * R * 0.64, y - 1.4, t.z + Math.sin(k / sides * TAU + half) * R * 0.64); yard.lantern(p, 0.42, 1.1, false); addPool(p.clone().add(vec(0, -2.4, 0)), 3.4); yard.haloAt(p.clone().add(vec(0, -1.7, 0))); }
}

/** Boards round a trunk (or over a stump), with the frame that carries them. */
function deck(yard, t, y, { R = DECK, inner = 2.7, struts = 12, drop = 4.6, stout = 1, cut, girth = trunkRadius, framed = false, paved = false, slab = 0, trunk: at_ = t } = {}) {
  const { timber, rnd, fine } = yard, sides = 12, half = Math.PI / sides, board = 0.27 / Math.max(0.75, fine), full = R * Math.cos(half);
  const gone = k => cut !== undefined && (k - cut + sides) % sides < 2, split = k => cut !== undefined && k === (cut + 1) % sides; // where a stair comes up
  for (let k = 0; k < sides; k++) {
    const a = (k + 0.5) / sides * TAU, out = vec(Math.cos(a), 0, Math.sin(a)), side = vec(-out.z, 0, out.x), apothem = gone(k) ? UPPER.cut : full, far = apothem / Math.cos(half);
    const on = (r, s, h) => vec(t.x, y + h, t.z).addScaledVector(out, r).addScaledVector(side, s);
    for (let r = inner; r < apothem - 0.02; r += board) {
      const r1 = Math.min(apothem, r + board - 0.018), h = (rnd() - 0.5) * 0.014, w0 = r * Math.tan(half), w1 = r1 * Math.tan(half);
      const tone = yard.tone(OAK, 0.5);
      if (!paved) timber.plank(on(r1, -w1, h), on(r, -w0, h), on(r, w0, h), on(r1, w1, h), 0.07, tone);
    }
    timber.beam(on(apothem - 0.06, -far * Math.sin(half), -0.16), on(apothem - 0.06, far * Math.sin(half), -0.16), 0.13, 0.3, yard.tone(DARK));
    const b = k / sides * TAU, arm = vec(Math.cos(b), 0, Math.sin(b)), at = (r, h) => vec(t.x, y + h, t.z).addScaledVector(arm, r);
    const tip = split(k) ? far : R;
    { const tone = yard.tone(PALE); if (!paved) timber.beam(at(inner, 0.018), at(tip - 0.02, 0.018), 0.2, 0.05, tone); } // a cover strip over each mitre
    timber.beam(at(inner - 0.4, -0.22), at(tip + (split(k) ? 0 : 0.25), -0.22), 0.17, 0.26, yard.tone(DARK)); // and a joist below it
    if (k % (sides / struts) === 0 && !split(k) && !framed) {
      const root = rooted(t, b, y - drop, girth(y - drop) - 0.25);
      timber.pole([at(root, -drop), at(mix(root, R, 0.45), -drop * 0.62), at(R - 1.1, -0.34)], [0.24 * stout, 0.19 * stout, 0.14 * stout], 7, yard.tone(POST, 0.3));
      timber.pole([at(R - 2.6, -0.3), at(mix(root, R, 0.42), -drop * 0.63)], 0.08 * stout, 5, yard.tone(POST));
      timber.pole([at(mix(root, R, 0.2), -0.3), at(mix(root, R, 0.4), -drop * 0.65)], 0.08 * stout, 5, yard.tone(POST));
    }
  }
  if (paved && !framed) layFloor(yard, t.x, y, t.z, R, { inner, slab });
  if (framed) {
    framing(yard, t, y, { R, girth, sides, trunk: at_ });
    // A second, dark layer of boards: no bright cloud shows between those one walks on.
    const at = (r, a) => vec(t.x + Math.cos(a) * r, y - 0.082, t.z + Math.sin(a) * r);
    for (let k = 0; k < sides; k++) { const a = k / sides * TAU, b = (k + 1) / sides * TAU; timber.plank(at(R - 0.1, b), at(inner, b), at(inner, a), at(R - 0.1, a), 0.01, [0.1, 0.08, 0.07]); }
  }
  // Rings of heavy timber carry the boards between the spokes, and lanterns hang below them for the people in the valley.
  const trunk = girth(y - 0.5);
  if (!framed) for (const [k, wide, deep] of [[0.36, 0.2, 0.3], [0.7, 0.18, 0.26]]) {
    const r = mix(trunk, R, k), at = a => vec(t.x + Math.cos(a) * r, y - 0.36 * stout, t.z + Math.sin(a) * r);
    for (let i = 0; i < sides; i++) if (k < 0.5 || !gone(i)) timber.beam(at(i / sides * TAU), at((i + 1) / sides * TAU), wide * stout, deep * stout, yard.tone(DARK));
  }
  if (!framed && (struts === sides || cut !== undefined)) for (let i = 0; i < sides; i += 2) {
    if (gone(i)) continue;
    const a = (i + 0.5) / sides * TAU, r = mix(trunk, R, 0.7) * Math.cos(half);
    yard.lantern(vec(t.x + Math.cos(a) * r, y - 0.4 * stout, t.z + Math.sin(a) * r), 0.26 * Math.sqrt(stout), 0.9 * stout, false);
    addPool(vec(t.x + Math.cos(a) * r, y - 2.2 * stout, t.z + Math.sin(a) * r), 2.2 * stout);
  }
  if (!framed) for (const h of [-drop - 0.1, -drop + 0.16, -0.5]) { // rope collars
    const r = girth(y + h) + 0.13;
    timber.pole(Array.from({ length: 28 }, (_, k) => vec(t.x + Math.cos(k / 28 * TAU) * r, y + h, t.z + Math.sin(k / 28 * TAU) * r)), 0.09, 5, ROPE, { closed: true });
  }
}

/** Railings round a deck, leaving out the angles in `gaps`: [middle, half width]. */
function deckRail(yard, t, y, gaps, R = DECK) {
  const sides = 12, half = Math.PI / sides, all = [], steps = R > 25 ? 6 : 4;
  for (let k = 0; k < sides * steps; k++) {
    const a = k / (sides * steps) * TAU, inSide = ((a / TAU * sides) % 1 - 0.5) * 2 * half;
    all.push({ a, at: polar(t, a, (R * Math.cos(half)) / Math.cos(inSide) - 0.12, y) });
  }
  const open = q => gaps.some(([m, w]) => Math.abs(wrap(q.a - m)) < w);
  const first = all.findIndex((q, i) => open(q) && !open(all[(i + 1) % all.length]));
  let run = [];
  const flush = () => { if (run.length > 1) yard.rail(run.map(q => q.at), t); run = []; };
  if (first < 0) { yard.rail([...all, all[0]].map(q => q.at), t); return; }
  for (let i = 1; i <= all.length; i++) { const q = all[(first + i) % all.length]; if (open(q)) flush(); else run.push(q); }
  flush();
}

function bridge(yard, b) {
  const { timber, rnd, fine } = yard, side = vec(-b.dz, 0, b.dx), way = vec(b.dx, 0, b.dz), from = b.from + 0.08, to = b.to - 0.08, gap = 0.29 / Math.max(0.75, fine);
  const at = (s, o, h) => vec(b.p.x, bridgeHeight(b, s) + h, b.p.z).addScaledVector(way, s).addScaledVector(side, o);
  for (let s = from; s < to; s += gap) {
    const w = BRIDGE + 0.05 + rnd() * 0.1, s1 = s + gap - 0.05, skew = (rnd() - 0.5) * 0.05, h = (rnd() - 0.5) * 0.02;
    timber.plank(at(s, -w, h), at(s1, -w, h), at(s1 + skew, w, h), at(s + skew, w, h), 0.055, yard.tone(OAK, 0.6));
  }
  const span = (o, h, r, colour, sides) => {
    const path = [], n = Math.round(b.length / 1.6);
    for (let i = 0; i <= n; i++) path.push(at(mix(from + 0.08, to - 0.08, i / n), o(i / n), h(i / n)));
    timber.pole(path, r, sides, colour);
  };
  const lift = t => 1.02 + 1.15 * (2 * t - 1) ** 6; // hand ropes climb to the gates at each end
  for (const s of [-1, 1]) {
    span(() => s * 0.82, () => -0.13, 0.065, shaded(ROPE, 0.6), 6);
    span(() => s * (BRIDGE + 0.12), lift, 0.03, ROPE, 6);
    span(() => s * (BRIDGE + 0.09), t => lift(t) * 0.5, 0.018, ROPE, 4);
    const count = Math.round((to - from) / 1.25);
    for (let i = 0; i <= count; i++) {
      const t = i / count, q = mix(from, to, t);
      timber.pole([at(q, s * (BRIDGE + 0.12), lift(t)), at(q + 0.05, s * (BRIDGE + 0.02), 0.02), at(q, s * 0.84, -0.14)], 0.014, 4, ROPE);
    }
  }
  yard.gate(at(from + 0.1, 0, 0), way, BRIDGE + 0.3);
  // Over each gate a board says where the bridge goes, and on its other side where one has come to.
  const board = (s, k) => shopSign(yard, at(s, 0, 3.12), side.clone().multiplyScalar(k), WHERE[k > 0 ? b.b : b.a], { back: WHERE[k > 0 ? b.a : b.b], high: 0.21, hang: false });
  board(from + 0.1, 1);
  if (b.b !== 'lift') { yard.gate(at(to - 0.1, 0, 0), way, BRIDGE + 0.3); board(to - 0.1, -1); } // the mosque has a gate of its own
  // Lanterns on little poles along the middle, first on one side and then the other.
  const lit = Math.max(2, Math.round((to - from) / 9));
  for (let i = 1; i < lit; i++) {
    const q = mix(from, to, i / lit), s = i % 2 ? 1 : -1, foot = at(q, s * (BRIDGE + 0.12), 0);
    timber.pole([foot, foot.clone().add(vec(0, 1.5, 0)), foot.clone().addScaledVector(side, -s * 0.12).add(vec(0, 2.0, 0)), foot.clone().addScaledVector(side, -s * 0.34).add(vec(0, 2.08, 0))], 0.034, 5, POST);
    yard.lantern(foot.clone().addScaledVector(side, -s * 0.34).add(vec(0, 2.08, 0)), 0.13, 0.1);
  }
}

function ramp(yard) {
  const { timber, rnd, fine } = yard, t = RAMP.tree, gap = 0.3 / Math.max(0.75, fine), mid = (RAMP.in + RAMP.out) / 2;
  const count = Math.round(RAMP.sweep * mid / gap), end = RAMP.sweep + RAMP.landing;
  const at = (a, r, h = 0) => polar(t, RAMP.from + a, r, rampHeight(a / RAMP.sweep) + h);
  const boards = Math.round(end * mid / gap);
  for (let i = 0; i < boards; i++) {
    const a = i / boards * end, b = a + end / boards * 0.86, o = rnd() * 0.12, h = (rnd() - 0.5) * 0.016;
    timber.plank(at(b, RAMP.in - 0.12, h), at(b, RAMP.out + o, h), at(a, RAMP.out + o, h), at(a, RAMP.in - 0.12, h), 0.07, yard.tone(OAK, 0.55));
  }
  const arc = (r, h, a0, a1, step) => Array.from({ length: Math.ceil((a1 - a0) / step) + 1 }, (_, i, l) => at(mix(a0, a1, i / (Math.ceil((a1 - a0) / step))), r, h));
  for (const r of [RAMP.in + 0.15, RAMP.out - 0.15]) timber.pole(arc(r, -0.2, 0.12, end, 0.09), 0.11, 6, yard.tone(DARK));
  const step = 1.3 / mid;
  yard.rail(arc(RAMP.out - 0.02, 0, 0.02, end - 0.02, step), t);
  yard.rail(arc(RAMP.in + 0.02, 0, 0.35, RAMP.sweep - 0.12, step));
  yard.rail([at(end - 0.02, RAMP.out - 0.02), at(end - 0.02, mid), at(end - 0.02, RAMP.in + 0.1)]);
  for (let a = 1.0; a < end; a += 0.37) { // props back to the trunk, or down to the ground while it is near
    const y = rampHeight(a / RAMP.sweep), ground = heightAt(at(a, RAMP.out).x, at(a, RAMP.out).z);
    if (y - ground < 5.5) {
      for (const r of [RAMP.in + 0.15, RAMP.out - 0.15]) { const top = at(a, r, -0.2); timber.pole([top.clone().setY(heightAt(top.x, top.z) - 0.3), top], [0.15, 0.11], 6, yard.tone(POST, 0.3)); }
    } else {
      const root = rooted(t, RAMP.from + a, y - 5, trunkRadius(y - 5) - 0.2);
      timber.pole([at(a, root, -5), at(a, mix(root, mid, 0.5), -2.9), at(a, RAMP.out - 0.3, -0.26)], [0.22, 0.17, 0.12], 7, yard.tone(POST, 0.3));
      timber.beam(at(a, RAMP.in - 0.2, -0.24), at(a, RAMP.out + 0.1, -0.24), 0.14, 0.16, yard.tone(DARK));
    }
  }
  yard.gate(at(0.12, mid), vec(-Math.sin(RAMP.from), 0, Math.cos(RAMP.from)), (RAMP.out - RAMP.in) / 2 + 0.15, 3.1);
  for (let a = 1.1; a < RAMP.sweep - 0.6; a += 1.03) {
    const foot = at(a, RAMP.out - 0.02), inward = vec(t.x - foot.x, 0, t.z - foot.z).normalize();
    timber.pole([foot, foot.clone().add(vec(0, 1.7, 0)), foot.clone().addScaledVector(inward, 0.4).add(vec(0, 2.25, 0))], 0.04, 5, POST);
    yard.lantern(foot.clone().addScaledVector(inward, 0.4).add(vec(0, 2.25, 0)), 0.15, 0.12);
  }
}

/** A round roof on six bent posts over a fire bowl, with seats: where the town sits together. */
function hearthHall(yard, c) {
  const { timber, rnd } = yard, R = 1.95;
  const m = new THREE.Matrix4().makeTranslation(c.x, c.y, c.z);
  yard.place(m);
  timber.lathe([[0.32, 0], [0.5, 0.12], [0.62, 0.34], [0.6, 0.38], [0.44, 0.3], [0.05, 0.28]], 20, [0.55, 0.52, 0.5], { tile: 0.7 });
  for (let k = 0; k < 6; k++) { const a = k / 6 * TAU + 0.3; timber.pole([vec(Math.cos(a) * 0.4, 0.3, Math.sin(a) * 0.4), vec(Math.cos(a + 0.4) * 0.05, 0.66, Math.sin(a + 0.4) * 0.05)], [0.055, 0.035], 6, [0.2, 0.12, 0.09]); }
  yard.place(new THREE.Matrix4());
  return { fire: vec(c.x, c.y + 0.42, c.z), R, rnd };
}

/** One of the upper floors, and the stair that climbs to it from the one below. */
function upperFloor(yard, f, gaps) {
  const { timber } = yard, t = f.tree, y0 = f.y - UPPER.rise, half = TAU / 24, at = (a, r, h) => polar(t, f.from + a, r, h);
  deck(yard, t, f.y, { R: UPPER.r, struts: 6, drop: 3.4, cut: f.cut });
  deckRail(yard, t, f.y, [...gaps, [f.from + UPPER.sweep / 2, UPPER.sweep / 2]], UPPER.r);
  const edge = a => (UPPER.cut - 0.08) / Math.cos(a % (2 * half) - half), end = UPPER.r * Math.cos(half) - 0.12;
  yard.rail(Array.from({ length: 11 }, (_, k) => { const a = Math.min(k / 10, 0.9999) * UPPER.sweep; return at(a, edge(a), f.y); }));
  yard.rail([0, 0.5, 1].map(k => at(-0.012, mix(edge(0), end / Math.cos(half), k), f.y)));
  yard.rail([at(UPPER.sweep + 0.01, UPPER.cut, f.y), at(UPPER.sweep + 0.01, UPPER.in, f.y)]);
  yard.rail([at(UPPER.sweep + 0.01, UPPER.out, f.y), at(UPPER.sweep + 0.01, end, f.y)]);
  // Treads, each with a paler nosing, on two bent stringers.
  const n = UPPER.steps, each = UPPER.sweep / n;
  for (let k = 0; k < n; k++) {
    const a = k * each, b = a + each + 0.004, h = treadHeight(f, a + each / 2) - 0.002, i = UPPER.in - 0.06, o = UPPER.out + 0.06 + yard.rnd() * 0.06;
    timber.plank(at(b, i, h), at(b, o, h), at(a, o, h), at(a, i, h), 0.06, yard.tone(OAK, 0.45));
    timber.beam(at(a, i, h - 0.025), at(a, o, h - 0.025), 0.045, 0.07, yard.tone(PALE, 0.3));
  }
  const slope = (a, r, h = 0) => at(a, r, y0 + UPPER.rise * a / UPPER.sweep + h), run = (r, h, from = 0, to = UPPER.sweep, m = 16) => Array.from({ length: m + 1 }, (_, k) => slope(mix(from, to, k / m), r, h));
  for (const r of [UPPER.in + 0.08, UPPER.out - 0.08]) timber.pole(run(r, -0.14), 0.1, 7, yard.tone(DARK));
  yard.rail(run(UPPER.in + 0.03, 0.16, 0.03, UPPER.sweep - 0.01, 12));
  yard.rail(run(UPPER.out - 0.03, 0.16, 0.03, UPPER.sweep - 0.01, 12), t);
  for (const q of [0.2, 0.4, 0.6, 0.8]) { // posts down to the floor below, braced across
    const a = q * UPPER.sweep, top = UPPER.rise * q - 0.2, feet = [UPPER.in + 0.1, UPPER.out - 0.1];
    timber.beam(slope(a, feet[0] - 0.15, -0.24), slope(a, feet[1] + 0.15, -0.24), 0.14, 0.14, yard.tone(DARK));
    for (const r of feet) { const p = at(a, r, y0); timber.pole([p, at(a, r, y0 + top)], [0.11, 0.085], 7, yard.tone(POST, 0.3)); addSolid(p.x, p.z, 0.12, y0 - 0.5, y0 + top - 1); }
    if (top > 3) for (const s of [0, 1]) timber.pole([at(a, feet[s], y0 + top * 0.45), at(a, feet[1 - s], y0 + top * 0.92)], 0.05, 5, yard.tone(POST));
    const foot = slope(a, UPPER.out - 0.03, 0.1);
    timber.pole([foot, foot.clone().add(vec(0, 1.7, 0)), slope(a, UPPER.out - 0.4, 2.35)], 0.036, 5, POST);
    yard.lantern(slope(a, UPPER.out - 0.4, 2.35), 0.14, 0.1, q === 0.4);
  }
  const mid = (UPPER.in + UPPER.out) / 2, ahead = vec(-Math.sin(f.from), 0, Math.cos(f.from));
  yard.gate(at(-0.02, mid, y0), ahead, (UPPER.out - UPPER.in) / 2 + 0.2, 2.9);
}

// -- laying it all out ----------------------------------------------------------------------------------

const towards = (t, q) => Math.atan2(q.z - t.z, q.x - t.x);

export function addTown(scene, tex, models, forest, quality) {
  const mats = materials(tex, quality.town), fine = quality.town, yards = [], fires = [];
  const yard = seed => { const y = new Yard(seed, fine); yards.push(y); return y; };
  const gapsFor = t => BRIDGES.flatMap(b => (b.p === t ? [[Math.atan2(b.dz, b.dx), 0.15]] : b.q === t ? [[Math.atan2(-b.dz, -b.dx), 0.15]] : []));

  /** A spot on a deck; the distance is counted from where the thinner trunks had it. */
  const onDeck = (t, a, r, y) => polar(t, a, r + WIDER, y);
  /** Put a home on a deck at angle a, its door to the trunk; reach is how far out its middle sits. */
  const settle = (y, t, a, options = {}, reach = 8.15, floor = t.y, R = 2.05) => {
    const c = onDeck(t, a, reach, floor + 0.02);
    y.place(new THREE.Matrix4().makeRotationY(-a - Math.PI / 2).setPosition(c));
    home(y, R, options);
    y.place(new THREE.Matrix4());
    addSolid(c.x, c.z, R + 0.12, floor - 1.4, floor + 5);
    for (const s of [-0.16, 0.16]) y.timber.pole([polar(t, a + s * 0.6, rooted(t, a + s * 0.6, floor - 4.4, trunkRadius(floor - 4) - 0.2), floor - 4.4), onDeck(t, a + s, reach - 1.2, floor - 1.9), onDeck(t, a + s * 1.25, reach + 0.6, floor - 0.95)], [0.24, 0.18, 0.13], 7, y.tone(POST));
  };
  /** A house one can walk into, with everything in it: see HOUSES in decks.js. */
  const house = (h, i) => {
    const t = TREES[h.tree], y = onTree[h.tree], R = HOUSE.r, tall = HOUSE.tall, turn = -h.a - Math.PI / 2, shut = new Kit(1);
    const [cloth, wall] = LOOKS[i % LOOKS.length], m = new THREE.Matrix4().makeRotationY(turn).setPosition(h.x, h.y + 0.02, h.z);
    y.place(m);
    home(y, R, { name: h.name, cloth, wall, tall, open: shut });
    y.place(new THREE.Matrix4());
    for (const s of [-0.13, 0.13]) y.timber.pole([polar(t, h.a + s * 0.6, rooted(t, h.a + s * 0.6, h.y - 4.4, trunkRadius(h.y - 4) - 0.2), h.y - 4.4), polar(t, h.a + s, h.reach - 1.6, h.y - 2.1), polar(t, h.a + s * 1.3, h.reach + 0.7, h.y - 1.05)], [0.25, 0.2, 0.14], 7, y.tone(POST));
    const room = new Yard(700 + i, fine), world = p => p.clone().applyMatrix4(m);
    for (const k of ['pane', 'brass', 'art']) room[k] = new Kit(i);
    room.place = q => { for (const k of [...KINDS, 'pane', 'brass', 'art']) room[k].at.copy(q); };
    room.prop = (name, at, size, a = 0) => { const p = world(at); (room.props[name] ||= []).push({ x: p.x, y: p.y, z: p.z, ry: a + turn, s: size }); };
    room.place(m);
    const knots = [[0, 1.03], [0.7, 1.09], [1.4, 1.06], [2.0, 0.97], [2.45, 0.86]], outline = q => { for (let k = 1; k < knots.length; k++) if (q / tall <= knots[k][0]) return R * mix(knots[k - 1][1], knots[k][1], smooth(knots[k - 1][0], knots[k][0], q / tall) * 0.5 + 0.5 * (q / tall - knots[k - 1][0]) / (knots[k][0] - knots[k - 1][0])); return R * 0.86; };
    furnish(room, { R, wall: outline, tall, half: HOUSE.door, spring: SPRING, windows: [1.5, -1.5], paint: shaded(wall, 0.8), cloth, level: h.level }, h.theme,
      (x, z, r, high) => { const p = world(vec(x, 0, z)); addSolid(p.x, p.z, r, h.y - 0.5, h.y + Math.max(high, 0.95)); });
    const leaves = [0, 1].flatMap(kind => { const list = room.leaves.filter(l => l.kind === kind); if (!list.length) return []; const mesh = new THREE.Mesh(foliage(list, null, 90 + kind, kind), forest.leaves); mesh.matrixAutoUpdate = false; return [mesh]; });
    const front = new THREE.Mesh(shut.geometry(), mats.glow);
    front.matrixAutoUpdate = false;
    openRoom(scene, tex, room, h, mats, leaves, front, fine < 1 ? 13 : 22);
  };
  /** A washing line on two posts beside the railing, round angle a. */
  const line = (y, t, a, half, r) => {
    const ends = [-1, 1].map(s => onDeck(t, a + s * half, r, t.y));
    for (const p of ends) {
      y.timber.pole([p, p.clone().add(vec(0, 2.2, 0))], [0.06, 0.045], 6, y.tone(POST));
      addSolid(p.x, p.z, 0.12, t.y - 0.5, t.y + 2);
    }
    y.washing(...ends.map(p => p.clone().add(vec(0, 2.12, 0))));
  };
  /** A coffee shop on a deck, its counter towards the middle. */
  const coffee = (y, at, a, options) => { const angle = -a - Math.PI / 2; y.place(new THREE.Matrix4().makeRotationY(angle).setPosition(at)); cafe(y, { ...options, angle }); y.place(new THREE.Matrix4()); };
  const onTree = {}, doors = (t, level = 0) => HOUSES.filter(h => TREES[h.tree] === t && h.level === level).map(h => [h.a, 0.215]);
  const LOOKS = [[RUST, [1.95, 1.4, 0.9]], [OCHRE, [1.75, 1.6, 1.3]], [PLUM, [1.7, 1.35, 1.15]], [RUST, [1.95, 1.65, 1.15]], [TEAL, [1.45, 1.65, 1.3]], [PLUM, [1.6, 1.5, 1.45]], [RUST, [1.9, 1.35, 1.0]], [PLUM, [1.7, 1.55, 1.25]], [TEAL, [1.55, 1.55, 1.2]]];
  const planter = (y, t, a, r) => {
    const c = onDeck(t, a, r, t.y), h = vec(-Math.sin(a), 0, Math.cos(a)).multiplyScalar(0.7);
    y.timber.beam(c.clone().sub(h).add(vec(0, 0.24, 0)), c.clone().add(h).add(vec(0, 0.24, 0)), 0.5, 0.46, y.tone(OAK));
    for (const k of [-0.7, -0.25, 0.25, 0.7]) y.bush(c.clone().addScaledVector(h, k).add(vec(0, 0.55, 0)), 0.42 + y.rnd() * 0.2, 6, y.rnd() < 0.5 ? 1 : 0);
    const petals = PETALS[Math.floor(y.rnd() * PETALS.length)];
    for (const k of [-0.7, -0.25, 0.25, 0.7]) y.flowers(c.clone().addScaledVector(h, k).add(vec(0, 0.55, 0)), 0.3, 9, petals);
    for (const k of [-0.6, 0.6]) addSolid(c.x + h.x * k, c.z + h.z * k, 0.36, t.y - 0.5, t.y + 1.4);
  };
  const bench = (y, t, a, r, half = 0.8) => {
    const c = onDeck(t, a, r, t.y + 0.44), h = vec(-Math.sin(a), 0, Math.cos(a)).multiplyScalar(half), o = vec(Math.cos(a), 0, Math.sin(a)).multiplyScalar(0.21);
    y.timber.plank(c.clone().sub(h).add(o), c.clone().sub(h).sub(o), c.clone().add(h).sub(o), c.clone().add(h).add(o), 0.07, y.tone(PALE));
    for (const k of [-0.75, 0.75]) y.timber.beam(c.clone().addScaledVector(h, k).add(vec(0, -0.07, 0)), c.clone().addScaledVector(h, k).add(vec(0, -0.46, 0)), 0.34, 0.09, y.tone(POST));
    addSolid(c.x, c.z, 0.42, t.y - 0.5, t.y + 0.4);
  };
  const stack = (y, t, a, r, names) => names.forEach(([name, da, dr, size, up = 0]) => {
    const at = onDeck(t, a + da, r + dr, t.y + up);
    y.prop(name, at, size);
    if (!up) addSolid(at.x, at.z, 0.34, t.y - 0.5, t.y + 0.9);
  });

  // -- the landing deck, on the great stump
  {
    const t = TREES.pad, y = onTree.pad = yard(3), dock = DOCKS[0], off = LACE.gate / dock.R, gaps = [...gapsFor(t), [dock.a + off, (LACE.pier + 0.2) / dock.R]];
    deck(y, t, t.y, { inner: 0.02, struts: 12, drop: 5, paved: true, slab: 5.2 });
    deckRail(y, t, t.y, gaps);
    for (let k = 0; k < 8; k++) { // landing lights round the edge
      const a = k / 8 * TAU + 0.55;
      if (gaps.some(([m]) => Math.abs(wrap(a - m)) < 0.3)) continue;
      const foot = onDeck(t, a, 9.75, t.y);
      y.timber.pole([foot, foot.clone().add(vec(0, 1.9, 0)), onDeck(t, a, 9.45, t.y + 2.3)], 0.05, 6, POST);
      y.lantern(onDeck(t, a, 9.45, t.y + 2.3), 0.18, 0.12);
    }
    stack(y, t, 2.0, 8.6, [['wooden_crate_02', 0, 0, 1.1], ['wooden_crate_02', 0.13, 0.25, 0.9], ['wicker_basket_01', -0.12, 0.3, 1.2], ['wooden_bucket_02', -0.2, -0.1, 1.1]]);
    stack(y, t, 1.2, 8.7, [['wooden_crate_02', 0, 0, 1.2], ['wicker_basket_01', 0.11, 0.1, 1.3]]);
    planter(y, t, 1.6, 9.2);
    coffee(y, polar(t, 0.52, 13.2, t.y), 0.52, { name: 'The Landing Cup', leaf: HUES.ember, menu: ['Black root', 'Pilot’s double', 'Honey & cream', 'Ember spice'] });
    addLanding(y, t, onDeck, fine);
    for (const [a, r, seats, shade] of [[0.2, 12.6, [0.4, 2.9], HUES.honey], [0.9, 12.6, [1.4, 3.6, 5.4], HUES.ember]]) y.seats.push(...cafeTable(y, polar(t, a, r, t.y), seats, { shade }));
    laceDock(y, dock, { OAK, POST, sign: (at, way) => shopSign(y, at, way.clone().negate(), 'To the Mosque', { back: 'The Landing', high: 0.23, hang: false }) });
  }
  // -- where the ramp comes up
  {
    const t = TREES.stair, y = onTree.stair = yard(5), gaps = gapsFor(t), top = RAMP.from + RAMP.sweep + RAMP.landing / 2;
    deck(y, t, t.y, { paved: true });
    ramp(y);
    deckRail(y, t, t.y, [...gaps, [top, RAMP.landing / 2 + 0.02], ...doors(t)]);
    // A stall under a roof of leaves
    const a = 0.85, c = onDeck(t, a, 8.6, t.y), side = vec(-Math.sin(a), 0, Math.cos(a)), out = vec(Math.cos(a), 0, Math.sin(a));
    const spot = (s, o, h) => c.clone().addScaledVector(side, s).addScaledVector(out, o).add(vec(0, h, 0));
    y.timber.plank(spot(-1.1, 0.35, 0.9), spot(-1.1, -0.35, 0.9), spot(1.1, -0.35, 0.9), spot(1.1, 0.35, 0.9), 0.07, y.tone(PALE));
    for (const [s, o] of [[-1, -0.5], [1, -0.5], [-1, 0.5], [1, 0.5]]) wound(y, spot(s, o, 0), spot(s, o, o > 0 ? 2.62 : 2.3), 0.04, 1.4);
    y.place(new THREE.Matrix4().makeRotationY(Math.atan2(-out.x, -out.z)).setPosition(c));
    leafRoof(y, 2.5, [-0.95, 2.72], [1.05, 2.22], HUES.honey);
    y.place(new THREE.Matrix4());
    [-0.8, -0.35, 0.2, 0.7].forEach((s, i) => y.prop(['wicker_basket_01', 'ceramic_vase_01', 'wicker_basket_01', 'ceramic_vase_01'][i], spot(s, 0, 0.9), [0.7, 0.8, 0.8, 0.65][i]));
    for (const s of [-0.7, 0, 0.7]) addSolid(spot(s, 0, 0).x, spot(s, 0, 0).z, 0.42, t.y - 0.5, t.y + 1.6);
    y.lantern(spot(0, -0.5, 2.2), 0.14, 0.1);
    bench(y, t, 1.32, 8.9);
    line(y, t, 5.15, 0.15, 9.35);
    planter(y, t, 4.5, 8.9);
    stack(y, t, 3.08, 6.9, [['wicker_basket_01', 0, 1.8, 1.2], ['wooden_bucket_02', 0.02, 1.2, 1]]);
  }
  // -- the hearth, where people sit together
  {
    const t = TREES.hearth, y = onTree.hearth = yard(7), gaps = gapsFor(t), a = 3.5;
    deck(y, t, t.y, { paved: true });
    deckRail(y, t, t.y, [...gaps, ...doors(t)]);
    const c = onDeck(t, a, 7.3, t.y), { fire } = hearthHall(y, c);
    fires.push(fire);
    addSolid(c.x, c.z, 0.62, t.y - 0.5, t.y + 1);
    for (const b of [0.5, 1.9, 3.1, 4.4, 5.6]) {
      const s = vec(c.x + Math.cos(b) * 1.75, t.y, c.z + Math.sin(b) * 1.75);
      y.prop('wooden_stool_01', s, 1);
      addSolid(s.x, s.z, 0.26, t.y - 0.5, t.y + 0.45);
    }
    bench(y, t, 0.3, 8.8);
    line(y, t, 5.6, 0.16, 9.35);
    planter(y, t, 2.95, 9);
    stack(y, t, 5.0, 8.9, [['ceramic_vase_01', 0, 0, 1.4], ['ceramic_vase_01', 0.07, 0.1, 1.0], ['wicker_basket_01', -0.08, 0, 1.2]]);
  }
  // -- the garden
  {
    const t = TREES.garden, y = onTree.garden = yard(9), gaps = gapsFor(t);
    deck(y, t, t.y, { paved: true });
    deckRail(y, t, t.y, [...gaps, ...doors(t)]);
    for (const [a, r] of [[2.1, 8.9], [2.35, 8.9], [3.16, 9], [3.42, 9], [4.1, 9], [5.4, 8.9]]) planter(y, t, a, r);
    bench(y, t, 5.75, 8.8);
    line(y, t, 1.72, 0.14, 9.35);
    stack(y, t, 2.62, 8.7, [['wooden_bucket_02', 0, 0, 1.1], ['wicker_basket_01', 0.06, -0.3, 1.2], ['wicker_basket_01', -0.06, 0.2, 1]]);
  }
  // -- the loft, highest of the five
  {
    const t = TREES.loft, y = onTree.loft = yard(11), gaps = gapsFor(t);
    deck(y, t, t.y, { paved: true });
    deckRail(y, t, t.y, [...gaps, ...doors(t)]);
    const c = onDeck(t, 3.62, 8.1, t.y);
    y.prop('round_wooden_table_01', c, 0.8);
    addSolid(c.x, c.z, 0.62, t.y - 0.5, t.y + 1);
    y.prop('ceramic_vase_01', c.clone().add(vec(0.1, TABLE, 0)), 0.55);
    for (const b of [0.4, 2.5, 4.6]) { const s = vec(c.x + Math.cos(b) * 1.15, t.y, c.z + Math.sin(b) * 1.15); y.prop('wooden_stool_01', s, 1); addSolid(s.x, s.z, 0.26, t.y - 0.5, t.y + 0.45); }
    planter(y, t, 4.0, 9);
    line(y, t, 1.16, 0.13, 9.35);
  }

  // -- the middle of it all: the town hall, a coffee shop behind it, and seats in the shade of its roofs
  let townHall;
  {
    const t = TREES.hall, y = onTree.hall = yard(15), R = rim(t), gaps = gapsFor(t), spot = (a, r) => polar(t, a, r, t.y);
    deck(y, t, t.y, { R, inner: 0.02, struts: 12, drop: 5.2, stout: 1.25, paved: true });
    deckRail(y, t, t.y, gaps, R);
    townHall = addTownHall(scene, y, tex, quality);
    coffee(y, spot(-1.49, 11.7), -1.49, { name: 'The Mossy Cup', leaf: HUES.lagoon });
    for (const [a, r, seats, shade] of [[-1.12, 11.3, [0.6, 2.6, 4.4], HUES.lagoon], [-0.82, 11.6, [1.2, 4.0], null], [-1.9, 11.4, [0.2, 2.2, 4.6], HUES.plum], [-2.18, 11.6, [1.4, 3.9], null]]) y.seats.push(...cafeTable(y, spot(a, r), seats, { shade }));
    for (const [a, r] of [[2.0, 12.7], [2.45, 12.7], [1.05, 12.7]]) planter(y, t, a, r - WIDER);
    for (const [a, r] of [[2.22, 12.6], [0.05, 12.6]]) bench(y, t, a, r - WIDER);
    for (const a of [2.0, 2.45, 1.05, 0.3, -0.2]) { const p = spot(a, 13.1); y.timber.pole([p, p.clone().add(vec(0, 2.1, 0)), spot(a, 12.7).add(vec(0, 2.5, 0))], [0.06, 0.05, 0.035], 6, POST); y.lantern(spot(a, 12.7).add(vec(0, 2.5, 0)), 0.2, 0.12); }
  }

  // -- the mosque, on its own tree beyond the loft
  let holyDoors, washing, patio;
  const lift = addLift(scene, yard(40), addPool, quality);
  lift.dress(mats);
  {
    const t = TREES.mosque, y = onTree.mosque = yard(13);
    deck(y, PATIO, t.y, { R: PATIO.r, inner: 6, struts: 12, stout: 2.1, girth: mastRadius, framed: true, paved: true, trunk: t }); // its floor and its parapet are laid in patio.js
    const { tub, court, doorways, tools } = addMosque(y, t, addPool);
    addPrayerHall(y, tools);
    holyDoors = doorways;
    addGarden(scene, y, court, tub, quality);
    washing = addWashing(scene, y, court, tools, mats, addPool, quality);
    patio = addPatio(scene, y, court, tools, addPool, quality);
  }

  // -- upstairs
  FLOORS.forEach(f => upperFloor(onTree[f.name], f, doors(f.tree, f.level)));
  HOUSES.forEach(house);
  dressFloors({ onTree, onDeck, bench, planter, stack, line });

  BRIDGES.forEach((b, i) => { if (!b.glass) bridge(yard(20 + i), b); }); // the glass one is in lift.js

  // Garlands from trunk to railing, and green things trailing from every edge.
  const rnd = random(303), ivy = [];
  Object.values(TREES).filter(t => !t.old).forEach((t, i) => {
    const y = Object.entries(onTree).find(([name]) => TREES[name] === t)[1];
    if (!t.stump) for (let k = 0; k < 4; k++) { const a = k * 1.57 + 0.5 + i, up = FLOORS.find(f => f.tree === t); if ((a + 0.62 - up.from + 2 * TAU) % TAU < UPPER.sweep + 0.74) continue; y.garland(onDeck(t, a, 4.1, t.y + 4.4), onDeck(t, a + 0.5, 9.6, t.y + 2.9), 0.55); y.timber.pole([onDeck(t, a + 0.5, 9.75, t.y - 0.1), onDeck(t, a + 0.5, 9.6, t.y + 3)], [0.06, 0.04], 6, POST); }
    for (let k = 0; k < Math.round(34 * fine * (t.apart ? 2.2 : 1)); k++) {
      const a = rnd() * TAU, long = (0.8 + rnd() * 2.6) * (t.apart ? 0.8 + rnd() * 1.6 : 1), edge = t === TREES.mosque ? PATIO : { x: t.x, z: t.z, r: rim(t) }, at = polar(edge, a, edge.r * Math.cos(TAU / 24) / Math.cos(((a / TAU * 12) % 1 - 0.5) * TAU / 12) + 0.04 - rnd() * 0.12, t.y - 0.25); // close along the twelve sides
      ivy.push([at, long]); for (let d = 0; d < long; d += 0.5) { rnd(); rnd(); }
    }
    if (!t.stump) for (let k = 0; k < 6; k++) { // lanterns on brackets all round the trunk
      const a = k / 6 * TAU + 0.25 + i, r = barkAt(t, a, t.y + 3, trunkRadius(t.y + 3)), hook = polar(t, a, r + 0.95, t.y + 3.15);
      y.timber.pole([polar(t, a, r - 0.3, t.y + 2.7), polar(t, a, r + 0.55, t.y + 3.2), hook], [0.07, 0.05, 0.03], 6, POST);
      y.lantern(hook, 0.19, 0.16);
    }
    if (!t.stump) for (let k = 0; k < Math.round(16 * fine); k++) { // climbers on the trunk
      const a = rnd() * TAU, h = rnd() * 9 - 1;
      y.leaves.push({ at: polar(t, a, barkAt(t, a, t.y + h, trunkRadius(t.y + h)) + 0.18, t.y + h), size: 0.3 + rnd() * 0.35, cards: 7, kind: rnd() < 0.5 ? 1 : 0 });
    }
  });

  hangIvy(scene, ivy, fine >= 1);

  waymarks(yard(60));
  laceDock(yard(62), DOCKS[1], { gate: false, OAK, POST });
  dressLedges(yard(61));
  Object.entries(onTree).forEach(([name, y]) => y.seats.forEach((s, i) => { posts[name + i] = s; }));

  finishYards(scene, yards, mats, models, forest);
  farHomes(scene, mats, forest, fine);
  addFire(scene, fires, yards.concat(farYards).flatMap(y => y.halos));
  addSmoke(scene, [...yards, ...farYards].flatMap(y => y.smokes).concat(fires.map(f => [f.clone().add(vec(0, 1.1, 0)), 0.55])), fine);
  for (const f of fires) addPool(f.clone().add(vec(0, 0.9, 0)), 1.6);
  for (const h of farYards.flatMap(y => y.halos)) addPool(h, 1.4);
  return { fires, lift, washing, patio, hall: townHall, gates: addGates(scene, mats.gold, holyDoors) };
}

/** Signposts on every deck and wherever paths part, and the map on its boards. */
function waymarks(y) {
  const T = TREES, to = (t, q) => Math.atan2(q.z - t.z, q.x - t.x), RAMPTOP = RAMP.from + RAMP.sweep + RAMP.landing / 2;
  const { pad, garden, loft, stair, hearth, library, hall } = T, lift = BRIDGES.find(b => b.b === 'lift').q;
  const on = (t, a, r, ways) => signpost(y, polar(t, a, r, t.y), ways);
  on(pad, -1.772, 14.1, [['Town Hall', to(pad, hall)], ['Mosque', DOCKS[0].a - 0.35], ['Great Library', to(pad, hearth)], ['Mountain Cave', to(pad, garden)]]);
  on(hall, 1.24, 9.6, [['The Landing', to(hall, pad)], ['Mountain Cave', to(hall, garden)], ['Great Library', to(hall, hearth)], ['Coffee', 2.9]]);
  on(hall, -1.98 - 0.13, 9.3, [['Mosque & Loft', to(hall, loft)], ['Forest Ramp', to(hall, stair)], ['Great Library', to(hall, hearth)]]);
  on(garden, to(garden, hall) + 0.24, 14.3, [['Mountain Cave', to(garden, BRIDGES.find(b => b.b === 'cave').q)], ['Town Hall', to(garden, hall)], ['The Landing', to(garden, pad)], ['Mosque', to(garden, loft)]]);
  on(loft, -2.12, 14.3, [['Mosque', to(loft, lift)], ['Breathing Hollow', -2.7], ['Town Hall', to(loft, hall)], ['Forest Ramp', to(loft, stair)]]);
  on(stair, to(stair, hall) + 0.24, 14.3, [['Town Hall', to(stair, hall)], ['Great Library', to(stair, hearth)], ['Mosque', to(stair, loft)], ['Forest Ramp', RAMPTOP]]);
  on(hearth, to(hearth, library) + 0.24, 14.3, [['Great Library', to(hearth, library)], ['Town Hall', to(hearth, hall)], ['Forest Ramp', to(hearth, stair)], ['The Landing', to(hearth, pad)]]);
  { const d = DOCKS[1], r = d.R - 0.95, s = LACE.gate - LACE.pier - 0.75; signpost(y, vec(d.X + d.dx * r - d.dz * s, d.y, d.Z + d.dz * r + d.dx * s), [['The Landing', d.a]]); }
  mapBoard(y, polar(hall, 2.22, 9.9, hall.y), 2.22 + Math.PI * 0, 1.5);
  mapBoard(y, polar(pad, -1.22, 13.4, pad.y), -1.22 + Math.PI, 1.5);
  // Down in the valley.
  const down = (x, z, ways) => signpost(y, vec(x, heightAt(x, z), z), ways.map(([text, X, Z]) => [text, Math.atan2(Z - z, X - x)]));
  down(33.9, 91.2, [['Highbough', 32.7, 96], ['Leafboats', 55, 98], ['Silverveil Falls', 31, 77], ['The Rootwell', 36.2, 99], ['Listening Stones', 31, 77]]);
  down(25.6, 46.4, [['Highbough', 31, 77], ['Silverveil Falls', 43, 36], ['Elder Tree', 43, 36], ['Listening Stones', 10, 18], ['The Rootwell', 21, 57]]);
  for (const p of PIERS) if (p.long) down(p.x - p.dz * 1.7 + p.dx * 0.2, p.z + p.dx * 1.7 + p.dz * 0.2, [['Leafboats', p.tip.x, p.tip.z]]);
  down(56.6, 10.6, [['Elder Tree', 70, 15], ['Silverveil Falls', 58, -44], ['Highbough', 43, 36]]);
  down(60.2, -29.6, [['Winding Tree', 79, -34], ['Silverveil Falls', 60, -88], ['Highbough', 54, 8]]);
  down(62.3, -97.6, [['Silverveil Falls', 52, -113], ['Gloamcap Hollow', 73, -98], ['Highbough', 58, -44]]);
  down(-35.5, -2.4, [['The Skymother', -44, -12.6], ['Listening Stones', -62, -24], ['Field of Wishes', -68, 6], ['Highbough', -8, 9]]);
  down(-94.4, -40.4, [['The Skymother', -79, -58.6], ['Field of Wishes', -125, -26], ['Lantern Bridge', -62, -24]]);
  down(-30.5, 52.6, [['The Rootwell', -35, 69.5], ['Highbough', -6, 60]]);
}

const farYards = [], later = {};
/** Set out a household model that has only just arrived, wherever it stands in the open. Gives back what was added. */
export function setOut(scene, name, gltf) {
  const holder = new THREE.Group();
  if (!later[name]) return null;
  if (isFlower(name)) { // these come as several plants in one file: each takes its turn
    const kinds = pieces(gltf), list = later[name], material = leafy(kinds[0].material, name, 1);
    material.alphaTest = 0.5;
    kinds.forEach((k, i) => scatter(holder, k.geometry, material, list.filter((_, n) => n % kinds.length === i), { far: 42, cast: false }));
    return [holder, scene];
  }
  gltf.scene.updateMatrixWorld(true);
  gltf.scene.traverse(node => { if (node.isMesh) scatter(holder, node.geometry.clone().applyMatrix4(node.matrixWorld), patch(node.material.clone(), 'prop', () => {}), later[name], { far: 45, cast: true }); });
  return [holder, scene];
}

/** What stands about on the upper floors, and a little more on the main decks. */
function dressFloors({ onTree, onDeck, bench, planter, stack, line }) {
  const seatsAt = (y, t, c, wide, angles) => angles.forEach(b => { const s = vec(c.x + Math.cos(b) * wide, t.y, c.z + Math.sin(b) * wide); y.prop('wooden_stool_01', s, 1); addSolid(s.x, s.z, 0.2, t.y - 0.5, t.y + 0.95); });
  /** A round table with something on it, and seats; under a cloth sunshade if `shade` is a colour. */
  const table = (y, t, a, r, top, shade, angles = [0.4, 2.5, 4.6]) => {
    const c = onDeck(t, a, r, t.y);
    y.prop('round_wooden_table_01', c, 0.8);
    addSolid(c.x, c.z, 0.55, t.y - 0.5, t.y + 1);
    for (const [name, dx, dz, size] of top) y.prop(name, c.clone().add(vec(dx * 0.85, TABLE, dz * 0.85)), size);
    seatsAt(y, t, c, 1.12, angles);
    if (!shade) return;
    y.timber.pole([c, c.clone().add(vec(0, 2.75, 0))], [0.05, 0.035], 7, y.tone(POST));
    y.cloth.sheet((u, v) => c.clone().add(vec(Math.cos(u * TAU) * v * 1.65, 2.8 - v * v * 0.5 - v * 0.12 - (v > 0.95 ? 0.1 * (1 + Math.cos(u * TAU * 12)) : 0), Math.sin(u * TAU) * v * 1.65)), 96, 7, shade, { pattern: u => (Math.floor(u * 12) % 2 ? CREAM : null) });
    y.lantern(c.clone().add(vec(0.3, 2.62, 0)), 0.11, 0.1, false);
  };
  /** A hammock between two posts, with a cushion left in it. */
  const hammock = (y, t, a, r, colour) => {
    const [p, q] = [-1, 1].map(s => onDeck(t, a + s * 0.115, r, t.y)), out = vec(Math.cos(a), 0, Math.sin(a));
    for (const e of [p, q]) { y.timber.pole([e, e.clone().add(vec(0, 1.75, 0))], [0.075, 0.06], 7, y.tone(POST)); addSolid(e.x, e.z, 0.12, t.y - 0.5, t.y + 1.8); }
    const top = (e, o) => e.clone().add(vec(0, 1.5, 0)).lerp(o.clone().add(vec(0, 1.5, 0)), 0.16);
    const A = top(p, q), B = top(q, p), at = (u, v) => A.clone().lerp(B, u).add(vec(0, -0.75 * 4 * u * (1 - u) - 0.28 * Math.sin(v * Math.PI) * Math.sin(u * Math.PI) - 0.14, 0)).addScaledVector(out, (v - 0.5) * (0.35 + 0.65 * Math.sin(u * Math.PI)));
    y.cloth.sheet(at, 22, 10, colour, { pattern: (u, v) => (Math.floor(v * 10) % 3 === 0 ? shaded(CREAM, 0.9) : null) });
    for (const [e, u] of [[p, 0], [q, 1]]) for (let k = 0; k <= 5; k++) y.timber.pole([e.clone().add(vec(0, 1.5, 0)), at(u, k / 5)], 0.009, 3, ROPE);
    y.cloth.add(new THREE.SphereGeometry(1, 14, 9), new THREE.Matrix4().makeScale(0.2, 0.09, 0.2).setPosition(at(0.24, 0.5).add(vec(0, 0.1, 0))), CREAM, 0.4);
    const m = p.clone().lerp(q, 0.5);
    for (const s of [-0.35, 0.35]) { const w = m.clone().lerp(q, s); addSolid(w.x, w.z, 0.34, t.y - 0.5, t.y + 1); }
  };
  /** A handcart, loaded. */
  const cart = (y, t, a, r, turn, colours) => {
    const c = onDeck(t, a, r, t.y), m = new THREE.Matrix4().makeRotationY(turn).setPosition(c), kits = [y.timber, y.cloth, y.stone];
    for (const k of kits) k.at.copy(m);
    for (let k = -3; k < 3; k++) y.timber.plank(vec(-0.72, 0.62, k * 0.15), vec(-0.72, 0.62, (k + 1) * 0.15 - 0.01), vec(0.72, 0.62, (k + 1) * 0.15 - 0.01), vec(0.72, 0.62, k * 0.15), 0.04, y.tone(OAK, 0.4));
    for (const s of [-1, 1]) {
      for (const h of [0.72, 0.88]) y.timber.beam(vec(-0.74, h, s * 0.46), vec(0.74, h, s * 0.46), 0.03, 0.12, y.tone(PALE));
      y.timber.beam(vec(s * 0.74, 0.8, -0.46), vec(s * 0.74, 0.8, 0.46), 0.03, 0.27, y.tone(PALE));
      y.timber.pole([vec(-0.7, 0.55, s * 0.36), vec(0.7, 0.55, s * 0.36), vec(1.45, 0.72, s * 0.34)], 0.032, 6, y.tone(POST));
      y.timber.pole(Array.from({ length: 20 }, (_, k) => vec(-0.12 + Math.cos(k / 20 * TAU) * 0.42, 0.42, 0).add(vec(0, Math.sin(k / 20 * TAU) * 0.42, s * 0.58))), 0.035, 6, DARK, { closed: true });
      for (let k = 0; k < 8; k++) y.timber.pole([vec(-0.12, 0.42, s * 0.58), vec(-0.12 + Math.cos(k / 8 * TAU) * 0.41, 0.42 + Math.sin(k / 8 * TAU) * 0.41, s * 0.58)], 0.018, 5, PALE);
      y.timber.pole([vec(-0.12, 0.42, s * 0.4), vec(-0.12, 0.42, s * 0.66)], 0.055, 8, POST);
      y.timber.pole([vec(0.66, 0.58, s * 0.36), vec(0.66, 0, s * 0.36)], 0.03, 5, POST);
    }
    colours.forEach((colour, k) => { for (let q = 0; q < 26; q++) { const x = -0.62 + k * 1.28 / colours.length + y.rnd() * 1.12 / colours.length, z = (y.rnd() - 0.5) * 0.78, s = 0.055 + y.rnd() * 0.02; y.cloth.add(new THREE.SphereGeometry(s, 9, 7), new THREE.Matrix4().setPosition(x, 0.68 + s + y.rnd() * 0.16 * (1 - Math.abs(z) * 2), z), shaded(colour, 0.7 + y.rnd() * 0.5), 0.3); } });
    for (const k of kits) k.at.identity();
    for (const s of [-0.45, 0.1, 0.6]) addSolid(c.x + Math.cos(turn) * s, c.z - Math.sin(turn) * s, 0.42, t.y - 0.5, t.y + 1.1);
  };
  /** Sacks tied at the neck. */
  const sacks = (y, t, a, r, n) => { for (let k = 0; k < n; k++) { const c = onDeck(t, a + k * 0.038, r + (k % 2) * 0.3, t.y), s = 0.85 + y.rnd() * 0.3; turned(y.cloth, c, [[0.2, 0], [0.27, 0.12], [0.26, 0.34], [0.16, 0.5], [0.06, 0.56], [0.055, 0.6], [0.12, 0.7]].map(([q, h]) => [q * s, h * s]), 14, shaded([0.42, 0.32, 0.2], 0.8 + y.rnd() * 0.4), { tile: 0.4 }); turned(y.timber, c.clone().add(vec(0, 0.57 * s, 0)), [[0.075 * s, 0], [0.075 * s, 0.03]], 8, ROPE); addSolid(c.x, c.z, 0.26, t.y - 0.5, t.y + 0.95); } };
  /** Split logs piled between two stakes. */
  const logs = (y, t, a, r) => {
    const c = onDeck(t, a, r, t.y), s = vec(-Math.sin(a), 0, Math.cos(a)), o = vec(Math.cos(a), 0, Math.sin(a));
    for (let row = 0; row < 5; row++) for (let k = 0; k < 8 - (row % 2); k++) { const p = c.clone().addScaledVector(s, (k - 3.5 + (row % 2) / 2) * 0.17).add(vec(0, 0.09 + row * 0.15, 0)), l = 0.24 + y.rnd() * 0.03; y.timber.pole([p.clone().addScaledVector(o, -l), p.clone().addScaledVector(o, l)], 0.075 + y.rnd() * 0.012, 8, y.tone(OAK, 0.6)); for (const e of [-1, 1]) { const q = p.clone().addScaledVector(o, e * l), i = y.timber.count, d = o.clone().multiplyScalar(e); y.timber.vertex(q, d, 0, 0, PALE); for (let v = 0; v <= 8; v++) y.timber.vertex(q.clone().addScaledVector(s, Math.cos(v / 8 * TAU) * 0.08).add(vec(0, Math.sin(v / 8 * TAU) * 0.08, 0)), d, Math.cos(v) * 0.08, Math.sin(v) * 0.08, PALE); for (let v = 1; v <= 8; v++) y.timber.index.push(i, i + v, i + v + 1, i, i + v + 1, i + v); } }
    for (const e of [-0.78, 0.78]) { const p = c.clone().addScaledVector(s, e); y.timber.pole([p, p.clone().add(vec(0, 1, 0))], 0.045, 6, POST); addSolid(p.x, p.z, 0.3, t.y - 0.5, t.y + 1); }
    addSolid(c.x, c.z, 0.5, t.y - 0.5, t.y + 1);
  };
  const lamp = (y, t, a, r) => { const p = onDeck(t, a, r, t.y); y.timber.pole([p, p.clone().add(vec(0, 1.95, 0)), onDeck(t, a, r - 0.32, t.y + 2.35)], [0.055, 0.045, 0.035], 6, POST); y.lantern(onDeck(t, a, r - 0.32, t.y + 2.35), 0.2, 0.12); };
  const barrel = (n, size = 0.95) => ['wine_barrel_01', 0, 0, size].map((v, i) => (i === 1 ? n : v));

  const levels = Object.fromEntries(FLOORS.map(f => [f.name + f.level, { y: onTree[f.name], t: { ...f.tree, y: f.y }, b: f.start }]));
  for (const { y, t, b } of Object.values(levels)) for (let k = 0; k < 6; k++) { // lanterns round the trunk
    const a = b + k / 6 * TAU + 0.3, r = barkAt(t, a, t.y + 3, trunkRadius(t.y + 3)), hook = polar(t, a, r + 0.9, t.y + 3.1);
    y.timber.pole([polar(t, a, r - 0.3, t.y + 2.7), polar(t, a, r + 0.5, t.y + 3.15), hook], [0.07, 0.05, 0.03], 6, POST);
    y.lantern(hook, 0.18, 0.16, k % 2 === 0);
  }
  for (const [key, { y, t, b }] of Object.entries(levels)) { // first floors: free from 1.2 to 2.4 and from 4.9 to 6.1; second floors: 0.1 to 2.4 and 3.8 to 5.4
    const low = key.endsWith('1');
    for (const a of low ? [1.24, 1.8, 2.38, 5.0, 5.55, 6.12] : [0.12, 0.9, 1.62, 2.36, 3.86, 4.55, 5.35]) lamp(y, t, b + a, 8.75);
    if (low) y.garland(onDeck(t, b + 1.24, 8.45, t.y + 2.3), onDeck(t, b + 2.38, 8.45, t.y + 2.3), -1.1); // rises round the bend rather than cutting the corner low
  }
  const { stair1, stair2, hearth1, hearth2, garden1, garden2, loft1, loft2 } = levels, put = ({ y, t, b }, f, a, ...rest) => f(y, t, b + a, ...rest);
  put(stair1, table, 1.55, 7.2, [['tea_set_01', 0, 0, 0.75]], RUST); put(stair1, table, 2.1, 7.2, [['tea_set_01', 0.05, 0, 0.75], ['croissant', -0.32, 0.1, 1]], OCHRE); put(stair1, planter, 1.85, 8.4); put(stair1, bench, 5.35, 8.3); put(stair1, planter, 5.6, 8.4); put(stair1, stack, 5.9, 8.2, [barrel(0), barrel(0.06), ['jug_01', 0.03, -0.45, 1.3]]);
  put(stair2, hammock, 0.65, 7.7, TEAL); put(stair2, bench, 1.2, 8.3); put(stair2, planter, 1.5, 8.4); put(stair2, stack, 2.05, 8.1, [['wooden_crate_02', 0, 0, 1.1], ['wooden_crate_02', 0.1, 0.1, 0.9], ['vintage_suitcase', -0.1, 0, 1]]); put(stair2, table, 4.6, 7.2, [['jug_01', 0, 0.1, 1.1], ['wooden_bowl_02', -0.2, -0.15, 1.7]], TEAL);
  put(hearth1, bench, 1.5, 8.3); put(hearth1, planter, 1.72, 8.4); put(hearth1, bench, 1.95, 8.3); put(hearth1, logs, 5.4, 8.2); put(hearth1, stack, 5.75, 8.2, [['wine_barrel_01', 0, 0, 0.95], ['wooden_bucket_02', 0.06, -0.1, 1.1]]);
  put(hearth2, hammock, 0.7, 7.7, PLUM); put(hearth2, table, 1.5, 7.2, [['brass_vase_03', 0, 0, 1.62]], PLUM); put(hearth2, planter, 2.0, 8.4); put(hearth2, bench, 4.3, 8.3); put(hearth2, planter, 4.6, 8.4); put(hearth2, bench, 4.9, 8.3);
  put(garden1, line, 1.8, 0.26, 7.9); put(garden1, stack, 1.42, 8.2, [['wicker_basket_01', 0, 0, 1.3], ['wicker_basket_01', 0.05, -0.2, 1]]); put(garden1, cart, 5.45, 7.9, 1.1, [OCHRE, [0.55, 0.09, 0.05], [0.25, 0.36, 0.1]]); put(garden1, sacks, 5.8, 8.1, 3);
  for (const a of [0.4, 0.62, 0.84, 1.06, 1.7, 1.92]) put(garden2, planter, a, 8.4);
  put(garden2, bench, 1.38, 8.3); put(garden2, stack, 2.12, 8.1, [['potted_plant_04', 0, 0, 2.88], ['watering_can_metal_01', 0.05, -0.2, 1]]); put(garden2, table, 4.6, 7.2, [['potted_plant_04', 0, 0, 1.68]], OCHRE); put(garden2, sacks, 5.0, 8.1, 3);
  put(loft1, table, 1.5, 7.2, [['chess_set', 0, 0, 0.85]], TEAL, [0.4, 3.5]); put(loft1, table, 2.05, 7.2, [['jug_01', 0, 0, 1.1]], PLUM); put(loft1, stack, 5.4, 8.2, [barrel(0), barrel(0.06), barrel(-0.06)]); put(loft1, bench, 5.75, 8.3);
  put(loft2, hammock, 0.7, 7.7, RUST); put(loft2, hammock, 1.25, 7.7, OCHRE); put(loft2, stack, 1.85, 8.1, [['treasure_chest', 0, 0, 0.8], ['wooden_lantern_01', 0.06, -0.1, 1.1]]); put(loft2, bench, 4.4, 8.3); put(loft2, planter, 4.75, 8.4);
  // The main decks.
  const { stair, hearth, garden, loft, pad } = TREES;
  sacks(onTree.stair, stair, 0.32, 8.6, 3); stack(onTree.stair, stair, 2.12, 8.9, [barrel(0), barrel(0.055)]);
  logs(onTree.hearth, hearth, 3.98, 9); stack(onTree.hearth, hearth, 0.88, 8.9, [barrel(0), ['jug_01', 0.05, -0.3, 1.3]]);
  cart(onTree.garden, garden, 5.05, 8.7, 0.5, [[0.55, 0.09, 0.05], OCHRE, [0.3, 0.12, 0.3], [0.25, 0.36, 0.1]]); stack(onTree.garden, garden, 5.55, 8.6, [['watering_can_metal_01', 0, 0, 1.1]]);
  stack(onTree.loft, loft, 1.88, 9, [barrel(0), ['wooden_lantern_01', 0.05, -0.1, 1.1]]); sacks(onTree.loft, loft, 3.88, 8.9, 3);
}

function finishYards(scene, yards, mats, models, forest) {
  const props = {};
  for (const y of yards) {
    for (const mesh of y.waters || []) scene.add(mesh);
    for (const k of KINDS) {
      if (!y[k].count) continue;
      const mesh = new THREE.Mesh(y[k].geometry(), mats[k]);
      mesh.receiveShadow = k !== 'glow' && k !== 'screen';
      mesh.castShadow = mesh.receiveShadow && !['gold', 'tile', 'script', 'carpet', 'inlay', 'lapis', 'vault', 'stars', 'vines', 'paving', 'parquet'].includes(k); // these lie on walls that cast already
      mesh.matrixAutoUpdate = false;
      scene.add(mesh);
    }
    for (const kind of [0, 1]) {
      const list = y.leaves.filter(l => l.kind === kind);
      if (!list.length) continue;
      const mesh = new THREE.Mesh(foliage(list, null, 70 + kind, kind), forest.leaves);
      mesh.castShadow = mesh.receiveShadow = true;
      mesh.matrixAutoUpdate = false;
      scene.add(mesh);
    }
    for (const [name, list] of Object.entries(y.props)) (props[name] ||= []).push(...list);
  }
  for (const [name, list] of Object.entries(props)) {
    if (!models[name]) { later[name] = list; continue; }
    models[name].scene.updateMatrixWorld(true);
    models[name].scene.traverse(node => {
      if (!node.isMesh) return;
      const g = node.geometry.clone().applyMatrix4(node.matrixWorld);
      const material = patch(node.material.clone(), 'prop', () => {});
      if (name === 'ceramic_vase_01') { material.map = null; material.color.set(0x8a6048); material.roughness = 0.86; }
      if (name === 'wicker_basket_01') material.color.setRGB(2.6, 2.0, 1.25);
      scatter(scene, g, material, list, { far: 60, cast: true });
    });
  }
}

/** Homes no path leads to: on giants all through the wood, so the lights go on into the haze. */
function farHomes(scene, mats, forest, fine) {
  const rnd = random(515), items = [];
  const y = new Yard(31, Math.min(fine, 0.75)), trunk = 3.8;
  y.halos.length = 0;
  const lampCount = lamps.length;
  // One treehouse, built once: a small deck, two homes, a few lanterns.
  const R = 7;
  y.timber.lathe([[trunk * 0.6, -0.12], [R, -0.14], [R, 0], [trunk * 0.6, 0.0]], 18, OAK, { tile: 1.4 });
  for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; y.timber.pole([vec(Math.cos(a) * 3.3, -3, Math.sin(a) * 3.3), vec(Math.cos(a) * (R - 0.4), -0.1, Math.sin(a) * (R - 0.4))], 0.13, 4, POST); }
  const loop = (h, r) => y.timber.pole(Array.from({ length: 18 }, (_, k) => vec(Math.cos(k / 18 * TAU) * (R - 0.08), h, Math.sin(k / 18 * TAU) * (R - 0.08))), r, 4, OAK, { closed: true });
  loop(1, 0.05);
  loop(0.55, 0.025);
  for (let k = 0; k < 18; k++) { const a = k / 18 * TAU; y.timber.pole([vec(Math.cos(a) * (R - 0.08), 0, Math.sin(a) * (R - 0.08)), vec(Math.cos(a) * (R - 0.08), 1.04, Math.sin(a) * (R - 0.08))], 0.045, 4, POST); }
  for (const [a, r, f] of [[0.4, 1.55, 0], [2.7, 1.3, 1.4]]) {
    y.place(new THREE.Matrix4().makeRotationY(-a - Math.PI / 2).setPosition(Math.cos(a) * 5.9, f, Math.sin(a) * 5.9));
    home(y, r, { simple: true, windows: [1.3, -1.3, 2.4, -2.4, 3.14] });
  }
  y.place(new THREE.Matrix4());
  for (const a of [1.6, 4.0, 5.4]) y.lantern(vec(Math.cos(a) * (R - 0.2), 2.1, Math.sin(a) * (R - 0.2)), 0.26, 0.1, false);
  lamps.length = lampCount;

  const near = [...forest.giants].sort((a, b) => pathAt(a.x, a.z) - pathAt(b.x, b.z));
  for (const g of near) {
    if (items.length > 44) break;
    if (g.s < 0.7 || rnd() < 0.18) continue;
    const h = (19 + rnd() * 13) * Math.min(1.15, g.s), turn = rnd() * TAU, s = g.s * 1.36;
    items.push({ x: g.x, y: g.y + h, z: g.z, ry: turn, s });
    if (rnd() < 0.5) items.push({ x: g.x, y: g.y + h + 8.4 * g.s, z: g.z, ry: turn + 2.2, s: s * 0.86 });
  }
  // The Elder Tree wears a crown of them.
  const e = forest.elder;
  for (let k = 0; k < 5; k++) { const a = k * 1.32 + 0.6, r = 13; items.push({ x: e.x + Math.cos(a) * r, y: e.y + 19 + k * 4.4, z: e.z + Math.sin(a) * r, ry: a, s: 1.05 }); }
  for (const k of ['timber', 'weave', 'glow']) scatter(scene, y[k].geometry(), mats[k], items, { cell: 90, cast: k !== 'glow' && fine > 0.8 });
  const m = new THREE.Matrix4(), q = new THREE.Quaternion();
  const top = vec(Math.cos(0.4) * 5.9, 5.1, Math.sin(0.4) * 5.9);
  farYards.push({ smokes: items.filter((_, k) => k % 3 === 0).map(i => [top.clone().applyMatrix4(m.compose(vec(i.x, i.y, i.z), q.setFromAxisAngle(vec(0, 1, 0), i.ry), vec(i.s, i.s, i.s))), 1.5]), halos: items.flatMap(i => y.halos.map(h => h.clone().applyMatrix4(m.compose(vec(i.x, i.y, i.z), q.setFromAxisAngle(vec(0, 1, 0), i.ry), vec(i.s, i.s, i.s))))) });
}

/** The fire's flames, and a soft halo round every lantern. */
function addFire(scene, fires, halos) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(halos.flatMap(h => [h.x, h.y, h.z]), 3));
  const soft = new THREE.PointsMaterial({ map: glowTexture(), color: 0xffffff, size: 2.1, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  byHour(k => { soft.color.setRGB(1, 0.52 - 0.04 * k, 0.2).multiplyScalar(0.42 + 0.2 * k); soft.size = 2.1 + 0.5 * k; });
  scene.add(new THREE.Points(g, soft));

  const flame = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uTime: time },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; vec3 at = modelMatrix[3].xyz, right = normalize(vec3(viewMatrix[0][0], 0., viewMatrix[2][0]));
      gl_Position = projectionMatrix * viewMatrix * vec4(at + right * position.x + vec3(0., position.y, 0.), 1.); }`,
    fragmentShader: `varying vec2 vUv; uniform float uTime; ${NOISE_GLSL}
      void main(){ vec2 p = vec2((vUv.x - .5) * 2., vUv.y); float n = fbm2(vec2(p.x * 2.2, p.y * 2.6 - uTime * 1.9)); float body = 1. - smoothstep(.0, .62 * (1.05 - p.y), abs(p.x + (n - .5) * .55 * p.y));
        float f = body * smoothstep(1., .25, p.y + (n - .4) * .9) * smoothstep(0., .1, p.y);
        gl_FragColor = vec4(mix(vec3(1.6,.34,.05), vec3(2.6,1.5,.45), f * f) * f, f); }`,
  });
  for (const at of fires) {
    const f = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 1.0).translate(0, 0.42, 0), flame);
    f.position.copy(at);
    f.updateMatrixWorld();
    scene.add(f);
    for (let i = 0; i < 2; i++) lamps.push(at.clone().add(vec(i * 0.1, 0.55, 0)));
  }
}

/** Thin smoke from the chimneys: soft puffs that rise, spread and lean with the wind, all moved on the graphics chip. */
export function addSmoke(scene, from, fine) {
  const each = fine > 0.8 ? 14 : 9, g = new THREE.InstancedBufferGeometry(), spot = [], seed = [], rnd = random(77);
  for (const [p, much] of from) { const s = rnd(); for (let k = 0; k < each; k++) { spot.push(p.x, p.y, p.z, much); seed.push((k + rnd() * 0.5) / each, rnd(), s); } }
  g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  g.setAttribute('spot', new THREE.InstancedBufferAttribute(new Float32Array(spot), 4));
  g.setAttribute('seed', new THREE.InstancedBufferAttribute(new Float32Array(seed), 3));
  g.instanceCount = from.length * each;
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { uTime: time, uDusk: dusk },
    vertexShader: `attribute vec4 spot; attribute vec3 seed; uniform float uTime; varying vec2 vAt; varying float vLife, vSeed, vClear;
      void main(){ float life = fract(uTime * .075 + seed.x + seed.z), size = (.12 + life * .8) * (.8 + seed.y * .4) * spot.w; vLife = life; vSeed = seed.y; vAt = position.xy;
        vec3 at = spot.xyz + vec3(0., life * 4.6 * spot.w, 0.);
        at.xz += (vec2(1.5, .7) * life * life + vec2(sin(life * 6. + uTime * .5 + seed.z * 40.), cos(life * 5. + uTime * .4 + seed.z * 60.)) * .28 * life) * spot.w;
        vec4 eye = viewMatrix * vec4(at, 1.); eye.xy += position.xy * size;
        vClear = smoothstep(1.2, 4., -eye.z) * smoothstep(190., 70., -eye.z); // never a wall of grey before the lens
        gl_Position = projectionMatrix * eye; }`,
    fragmentShader: `uniform float uTime, uDusk; varying vec2 vAt; varying float vLife, vSeed, vClear; ${NOISE_GLSL}
      void main(){ float r = length(vAt), n = fbm2(vAt * 1.5 + vSeed * 37. + vec2(0., -uTime * .12));
        float a = smoothstep(1., .1, r + (n - .5) * .9) * smoothstep(0., .08, vLife) * pow(1. - vLife, 1.4) * .52 * vClear;
        vec3 c = mix(vec3(.5,.55,.55), mix(vec3(.42,.26,.17), vec3(.2,.2,.28), smoothstep(0., .4, vLife)), uDusk);
        gl_FragColor = vec4(c * (.8 + .4 * n), a); }`,
  }));
  mesh.frustumCulled = false;
  mesh.renderOrder = 2;
  scene.add(mesh);
}
