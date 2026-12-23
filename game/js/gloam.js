// Gloamcap Hollow: mushrooms taller than a house, that light up as one walks among them.
import * as THREE from 'three';
import { PLACES, addSolid, heightAt, pathAt, random } from './world.js';
import { NOISE_GLSL, patch } from './shading.js';
import { addPool } from './light.js';
import { Kit, vec } from './kit.js';
import { scatter } from './scatter.js';

const TAU = Math.PI * 2;
const along = points => { const c = new THREE.CatmullRomCurve3(points.map(([r, y]) => vec(r, y, 0)), false, 'centripetal'); return v => { const p = c.getPointAt(Math.min(1, Math.max(0, v))); return [p.x, p.y]; }; };

/** A surface that closes on itself: at(turn, v), turn and v from 0 to 1. The picture's place on it goes along as uv. */
function closed(kit, at, across, down, part) {
  const grid = [], base = kit.count, g = (i, j) => grid[Math.min(down, Math.max(0, j)) * across + ((i % across) + across) % across], a = vec(), b = vec();
  for (let j = 0; j <= down; j++) for (let i = 0; i < across; i++) grid.push(at(i / across, j / down));
  for (let j = 0; j <= down; j++) for (let i = 0; i <= across; i++) {
    const n = a.subVectors(g(i + 1, j), g(i - 1, j)).cross(b.subVectors(g(i, j - 1), g(i, j + 1))).clone();
    if (n.lengthSq() < 1e-12) n.set(0, 1, 0);
    kit.vertex(g(i, j), n.normalize(), i / across, j / down, part);
  }
  for (let j = 0; j < down; j++) for (let i = 0; i < across; i++) { const p = base + j * (across + 1) + i, q = p + across + 1; kit.index.push(p, q, p + 1, p + 1, q, q + 1); }
}

// Three kinds, each as the lines one would draw of half of it: the cap from its crown to its hem, below it from the hem in, and the stem.
const KINDS = [
  { // broad, with the shreds of its veil on it
    cap: [[0.001, 1.115], [0.1, 1.108], [0.24, 1.07], [0.4, 0.985], [0.53, 0.875], [0.605, 0.785], [0.622, 0.735], [0.602, 0.712]],
    low: [[0.602, 0.712], [0.55, 0.735], [0.42, 0.79], [0.24, 0.84], [0.085, 0.85]],
    stem: [[0.13, -0.07], [0.168, 0.0], [0.158, 0.075], [0.112, 0.17], [0.088, 0.33], [0.08, 0.55], [0.082, 0.75], [0.1, 0.87]], veil: [0.6, 0.082, 0.2, 0.17], hem: [0.03, 0.012, 0.004],
  },
  { // a tall bell, pleated, its hem ragged
    cap: [[0.001, 1.34], [0.045, 1.325], [0.1, 1.25], [0.19, 1.09], [0.285, 0.9], [0.345, 0.77], [0.392, 0.69], [0.43, 0.655]],
    low: [[0.43, 0.655], [0.375, 0.7], [0.31, 0.79], [0.2, 0.95], [0.05, 1.04]],
    stem: [[0.085, -0.06], [0.094, 0.01], [0.07, 0.09], [0.054, 0.3], [0.048, 0.6], [0.05, 0.86], [0.066, 1.05]], hem: [0.035, 0.03, 0.026],
  },
  { // a parasol, its skin broken into scales
    cap: [[0.001, 1.06], [0.05, 1.052], [0.1, 1.022], [0.2, 0.985], [0.34, 0.945], [0.45, 0.888], [0.508, 0.825], [0.512, 0.795], [0.5, 0.783]],
    low: [[0.5, 0.783], [0.44, 0.815], [0.32, 0.86], [0.17, 0.882], [0.07, 0.87]],
    stem: [[0.1, -0.06], [0.122, 0.005], [0.104, 0.07], [0.066, 0.17], [0.056, 0.4], [0.054, 0.65], [0.06, 0.82], [0.08, 0.885]], veil: [0.66, 0.057, 0.125, 0.09], hem: [0.035, 0.018, 0.006],
  },
];

/** One kind, `fine` from 0 (for those one steps over) to 2. */
function shape({ cap, low, stem, veil, hem }, k, fine) {
  const kit = new Kit(3), [across, down, under, round, up] = [[16, 6, 3, 8, 4], [44, 12, 8, 14, 9], [80, 18, 12, 24, 14]][fine], R = Math.max(...cap.map(p => p[0]));
  const live = (turn, r, y) => { // no cap is round, nor is its hem level
    const a = turn * TAU, q = (r / R) ** 2, w = 1 + q * (hem[0] * Math.sin(a * 2 + k) + hem[1] * Math.sin(a * 5 + 2.1 * k) + hem[2] * Math.sin(a * 13 + 0.7));
    return vec(Math.sin(a) * r * w, y + q * (hem[0] * 0.7 * Math.sin(a * 3 + 0.5 + k) + hem[1] * 0.8 * Math.sin(a * 7 + k)), Math.cos(a) * r * w);
  };
  const bent = y => (0.035 + 0.012 * k) * Math.sin(Math.PI * Math.min(1, Math.max(0, y / 0.92)));
  for (const [line, rows, part] of [[cap, down, [1, k / 2, 0]], [low, under, [0.5, k / 2, 0]]]) { const c = along(line); closed(kit, (u, v) => live(u, ...c(v)), across, rows, part); }
  { const c = along(stem.slice().reverse()); closed(kit, (u, v) => { const [r, y] = c(v), a = u * TAU, w = r * (1 + 0.05 * Math.sin(a * 3 + y * 4) + 0.03 * Math.sin(a * 7 - y * 6)); return vec(Math.sin(a) * w + bent(y), y, Math.cos(a) * w); }, round, up, [0, k / 2, 0]); }
  if (veil && fine) { // the ring its veil left round the stem, frilled
    const [y0, r0, r1, drop] = veil, n = fine > 1 ? 72 : 36;
    for (const s of [1, -1]) closed(kit, (u, v) => { const q = s > 0 ? v : 1 - v, a = u * TAU, r = r0 + (r1 - r0) * q ** 0.8 + 0.016 * q * q * Math.sin(a * 9 + 1) - (s < 0 ? 0.007 * Math.sin(Math.PI * Math.min(1, q * 1.02)) ** 0.5 : 0), y = y0 - drop * q ** 1.7 + 0.014 * q * Math.sin(a * 9 - 0.6) + 0.006 * q * Math.sin(a * 23) - (s < 0 ? 0.004 : 0); return vec(Math.sin(a) * r + bent(y0), y, Math.cos(a) * r); }, n, 4, [0, k / 2, 1]);
  }
  return kit.geometry();
}

const near = { value: 0 }, big = KINDS.map(() => []), small = KINDS.map(() => []), own = random(405);
const seedOf = (x, z) => { const q = x * 37.1 + z * 71.3; return q - Math.floor(q); };
/** One more, inside a tree or in the mountain: `at` its foot, in the world; its glow comes nearest to `colour`. */
export function fungus(at, s, colour, lean = 0) {
  const hue = colour[0] > 0.8 && colour[2] < 0.7 ? 2 : colour[0] > 0.45 ? 1 : 0, want = hue * 0.335 + 0.06 + own() * 0.2, k = Math.floor(own() * 3);
  let x = at.x; x += ((want - seedOf(x, at.z) + 1.5) % 1 - 0.5) / 37.1; // a hair's breadth aside: the place tells the colour
  (s > 1 ? big : small)[k].push({ x, y: at.y - 0.02 * s, z: at.z, ry: own() * TAU, s, sy: s * (0.88 + own() * 0.26), tilt: lean });
}
/** All that have been planted, as meshes. */
export function addFungi(scene, quality) {
  const fine = quality.plants < 1 ? 1 : 2, m = patch(new THREE.MeshStandardMaterial({ roughness: 0.5, side: THREE.DoubleSide }), 'gloamcap', shader => {
    shader.uniforms.uNear = near;
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 color; varying vec3 vPart; varying vec3 vLocal; varying vec2 vAt; varying vec2 vSelf;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvPart = color; vLocal = position; vAt = uv; vSelf = vec2(fract(instanceMatrix[3].x * 37.1 + instanceMatrix[3].z * 71.3), length(instanceMatrix[1].xyz));');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vPart; varying vec3 vLocal; varying vec2 vAt; varying vec2 vSelf; uniform float uTime, uDusk, uNear; vec2 here_; float tight = 0.;
      ${NOISE_GLSL}
      // Flecks strewn over a disc, none like the next, thinning out towards the hem: how high, and which one.
      vec2 flecks(vec2 at, float many, float thin){ vec2 p = vec2(sin(at.x * 6.28319), cos(at.x * 6.28319)) * at.y * many; p += .3 * vec2(vnoise(p * 2.1 + vSelf.x * 9.), vnoise(p * 2.1 + 31.)) - .15;
        vec2 low = floor(p - .5), best = vec2(0.);
        for (int k = 0; k < 4; k++) { vec2 i = low + vec2(k & 1, k >> 1); float n = hash21(i + floor(vSelf.x * 57.)), o = hash21(i.yx + 7.3 + floor(vSelf.x * 31.));
          float w = .17 + .19 * fract(n * 7.3 + o), h = (1. - smoothstep(w * .5, w, length((p - i - .5 - .2 * (vec2(n, o) * 2. - 1.)) * vec2(1., .75 + .5 * o)))) * step(thin * length(i + .5) / many, fract(o * 5.7 + n));
          if (h > best.x) best = vec2(h, o); }
        return best; }
      float pleat(float turn, float n){ float w = fwidth(turn * n); return mix(abs(fract(turn * n) - .5) * 2., .5, smoothstep(.25, .8, w)); }
      float fibre(vec2 at, float n){ return vnoise(vec2(abs(at.x * 2. - 1.) * n + 3., at.y * 6.)); }
      // Little flakes of skin that stand off the stem, longer than wide, their lower ends free.
      vec2 flakes(vec2 at){ vec2 p = vec2(at.x * 34., vLocal.y * 15.); p.y += .6 * vnoise(vec2(floor(p.x) * 3.7, 2.)); vec2 i = floor(p), f = p - i; float n = hash21(vec2(mod(i.x, 34.), i.y) + 11.), o = hash21(vec2(i.y, mod(i.x, 34.)) + 5.);
        vec2 d = (f - vec2(.5 + .2 * (n - .5), .5)) / vec2(.2 + .22 * o, .24 + .2 * n); float edge = 1. - smoothstep(.72, 1., length(d) + .25 * (vnoise(p * 7.) - .5)); return vec2(edge * step(.42, n) * (.55 - .45 * d.y), o); }
      float relief(vec2 at){ // in parts of its own height
        if (vPart.x > .75) { float h = .0035 * fibre(at, 60.) * smoothstep(.1, .4, at.y);
          if (vPart.y < .25) return h + .017 * flecks(at, 6.5, .95).x + .006 * pleat(at.x, 74.) * smoothstep(.74, 1., at.y);
          if (vPart.y < .75) return h + .02 * pleat(at.x, 26.) * smoothstep(.12, .75, at.y);
          return h + .012 * flecks(at, 10., .5).x + .014 * (1. - smoothstep(.12, .17, at.y + .03 * sin(at.x * 44.))); }
        if (vPart.x > .25) return .02 * max(pleat(at.x, 64.), .8 * pleat(at.x + .5 / 64., 64.) * smoothstep(.5, .3, at.y));
        float fine_ = tight > 0. ? tight * (.0011 * fibre(at * vec2(1., 5.), 210.) + .0016 * flakes(at).x) : 0.;
        return fine_ + (vPart.z > .5 ? .006 * pleat(at.x, 46.) : .008 * fibre(at * vec2(1., 1.6), 26.) + .006 * smoothstep(.25, .75, sin(vLocal.y * 95. + 5. * vnoise(vec2(abs(at.x * 2. - 1.) * 9., 2.)))) * smoothstep(.26, .06, vLocal.y)); }`)
      .replace('#include <color_fragment>', `
        here_ = vAt; if (vPart.x > .25) here_.x += fract(atan(vLocal.x, vLocal.z) / 6.28319 - vAt.x + .5) - .5; // the angle itself: what the corners say of it bends within each triangle
        float seed = vSelf.x; vec3 hue = seed < .34 ? vec3(.2, .95, .85) : seed < .67 ? vec3(.68, .38, 1.) : vec3(1., .56, .2);
        vec3 deep = seed < .34 ? vec3(.012, .058, .068) : seed < .67 ? vec3(.055, .022, .105) : vec3(.19, .036, .014), lite = seed < .34 ? vec3(.075, .195, .18) : seed < .67 ? vec3(.19, .115, .26) : vec3(.4, .165, .065);
        vec2 disc = vec2(sin(here_.x * 6.28319), cos(here_.x * 6.28319)) * here_.y; float fuzz = 0., gill = 0., thin_ = 0.;
        if (vPart.x > .75) { // its skin
          float blot = fbm2(disc * 3.1 + seed * 40.); vec3 skin = mix(deep, lite, smoothstep(.28, 1.02, here_.y + (blot - .47) * .7)) * (.78 + .44 * fibre(here_, 60.));
          thin_ = smoothstep(.7, 1., here_.y);
          if (vPart.y < .25) { vec2 f = flecks(here_, 6.5, .95); float g = smoothstep(.15, .5, f.x); skin *= 1. - .3 * thin_ * (1. - pleat(here_.x, 74.)); skin *= 1. - .45 * smoothstep(.0, .2, f.x) * (1. - g);
            skin = mix(skin, vec3(.5, .43, .31) * (.62 + .55 * f.y) * (.8 + .4 * vnoise(disc * 60.)), g * .94); fuzz = g; }
          else if (vPart.y < .75) { float q = pleat(here_.x, 26.) * smoothstep(.12, .75, here_.y); skin = mix(skin, lite * 1.25, q * .55 * here_.y); skin = mix(skin, vec3(.45, .4, .31), .5 * smoothstep(.9, 1., here_.y + .05 * vnoise(vec2(here_.x * 90., 1.)))); }
          else { vec2 f = flecks(here_, 10., .5); float g = max(smoothstep(.12, .5, f.x), 1. - smoothstep(.12, .17, here_.y + .03 * sin(here_.x * 44.))); skin = mix(mix(lite, vec3(.42, .355, .25), .56) * (.75 + .5 * fibre(here_, 80.)), deep * (1.3 + f.y) + .015, g); fuzz = .55; }
          skin = mix(skin, vec3(.09, .065, .03), .38 * smoothstep(.56, .78, vnoise(disc * 9. + 4.)) * smoothstep(.9, .3, here_.y)); // dust and needles that lie on it
          diffuseColor.rgb = skin;
        } else if (vPart.x > .25) { // its gills, every other one short
          gill = max(pleat(here_.x, 64.), .8 * pleat(here_.x + .5 / 64., 64.) * smoothstep(.5, .3, here_.y)); diffuseColor.rgb = mix(vec3(.4, .34, .27), lite, .35) * mix(.28, 1., gill); fuzz = 1.;
        } else { // its flesh, its foot in the soil
          diffuseColor.rgb = mix(vec3(.44, .38, .29), lite, .1) * (.6 + .6 * fibre(here_ * vec2(1., 1.6), 26.)) * (vPart.z > .5 ? .7 + .5 * pleat(here_.x, 46.) : 1.);
          tight = 1. - smoothstep(3., 11., length(vViewPosition));
          if (tight > 0.) { float thread = fibre(here_ * vec2(1., 5.), 210.) * .6 + fibre(here_ * vec2(1., 9.), 520.) * .4; vec2 f = vPart.z > .5 ? vec2(0.) : flakes(here_);
            diffuseColor.rgb *= 1. + tight * (thread - .5) * .75; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.55, .47, .34) * (.7 + .5 * f.y), tight * smoothstep(.2, .6, f.x) * .6); diffuseColor.rgb *= 1. - tight * .4 * smoothstep(.0, .12, f.x) * smoothstep(.3, .12, f.x);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.2, .13, .065), tight * .55 * smoothstep(.62, .8, vnoise(vec2(abs(here_.x * 2. - 1.) * 21., vLocal.y * 9. + 3.)))); }
          float foot = smoothstep(.2, .0, vLocal.y + .12 * (vnoise(vec2(abs(here_.x * 2. - 1.) * 7., vLocal.y * 9.)) - .5)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.06, .058, .022), foot * .8); fuzz = .7; }`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(.3 + .22 * vnoise(here_ * vec2(40., 9.)), .95, fuzz);')
      .replace('#include <normal_fragment_maps>', `{ float near_ = 1. - smoothstep(9., 30., length(vViewPosition)); if (near_ > 0.) {
          vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), r1 = cross(py, normal), r2 = cross(normal, px); float det = dot(px, r1), h = relief(here_);
          vec2 g = clamp(vec2(relief(here_ + dFdx(here_)) - h, relief(here_ + dFdy(here_)) - h) * vSelf.y * near_, -length(px) * 1.4, length(px) * 1.4);
          normal = normalize(abs(det) * normal - sign(det) * (g.x * r1 + g.y * r2) * faceDirection); } }`)
      .replace('#include <emissivemap_fragment>', `
        float breath = .75 + .25 * sin(uTime * .8 + seed * 40.), rim = pow(1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.5);
        float shine = vPart.x > .75 ? mix(.04, 1., uDusk) * (thin_ * .2 + rim * .24 + fuzz * .1 * step(vPart.y, .25)) : vPart.x > .25 ? mix(.2, 1.15, uDusk) * (.3 + .7 * gill * gill) * mix(.5, 1.1, here_.y) : mix(.2, .8, uDusk) * .55 * smoothstep(.25, .9, vLocal.y) * (.6 + .4 * vPart.z);
        totalEmissiveRadiance += hue * shine * breath * (.65 + .6 * uNear);`);
  });
  KINDS.forEach((kind, k) => { if (big[k].length) scatter(scene, shape(kind, k, fine), m, big[k], { far: 130, cast: quality.plantShadows, cell: 60 }); if (small[k].length) scatter(scene, shape(kind, k, 0), m, small[k], { far: 70, cast: quality.plantShadows, cell: 60 }); });
}

/** The hollow itself; what comes back wakes them when she is near. */
export function gloamcaps(quality) {
  const place = PLACES.gloam, rnd = random(404), glows = [], put = (x, z, s, lean) => {
    const y = heightAt(x, z) - 0.05 * s, k = Math.floor(rnd() * 3);
    (s > 1 ? big : small)[k].push({ x, y, z, ry: rnd() * TAU, s, sy: s * (0.88 + own() * 0.26), tilt: lean });
    if (s > 1) { addSolid(x, z, s * 0.14, -Infinity, y + s); glows.push([x, y + s * 0.72, z, s]); addPool(vec(x, y + s * 0.72, z), Math.min(1.2, s * 0.22)); }
  };
  for (let tries = 0, n = 0; tries < 900 && n < 30; tries++) { // the great ones first
    const a = rnd() * TAU, d = Math.sqrt(rnd()) * (place.r + 3), x = place.x + Math.cos(a) * d, z = place.z + Math.sin(a) * d, s = n < 9 ? 4.2 + rnd() * 3.4 : 1.4 + rnd() * 2.2;
    if (pathAt(x, z) < 0.9 + s * 0.16 || glows.some(g => Math.hypot(g[0] - x, g[2] - z) < (g[3] + s) * 0.3)) continue;
    put(x, z, s, (rnd() - 0.5) * 0.2);
    n++;
  }
  for (let k = 0; k < 150 * quality.plants + 60; k++) { const a = rnd() * TAU, d = Math.sqrt(rnd()) * (place.r + 6), x = place.x + Math.cos(a) * d, z = place.z + Math.sin(a) * d; if (pathAt(x, z) > 0.8) put(x, z, 0.2 + rnd() * 0.6, (rnd() - 0.5) * 0.5); }
  return (dt, at) => { near.value += ((Math.hypot(at.x - place.x, at.z - place.z) < place.r + 3 ? 1 : 0) - near.value) * (1 - Math.exp(-1.1 * dt)); };
}
