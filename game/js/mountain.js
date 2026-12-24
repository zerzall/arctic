// The mountain beside the town, and Emberdeep inside it: a market, coffee, a cantina with music, a gallery above it all,
// and ways that lead on through the rock.
import * as THREE from 'three';
import { addSolid, clamp, heightAt, mix, noise, pathAt, random, smooth, solidsNear } from './world.js';
import { CLOSE_GLSL, NOISE_GLSL, byHour, dusk, patch, time } from './shading.js';
import { CANTINA, CAVE, GALLERY, GROTTO, LEDGE, LOOKOUT, POOL, ROCK, STAIR, UP, WAYS, along, caveWall, depthOf, oval, rockAt, rockDepth, spot, turnOf } from './deep.js';
import { BRIDGES } from './decks.js';
import { foliage } from './forest.js';
import { HEIGHT_GLSL, ground } from './terrain.js';
import { addBox } from './hollows.js';
import { Kit, vec } from './kit.js';
import { layRound, layRug } from './rugs.js';
import { addPool } from './light.js';
import { CYAN, GOLD, Nook, VIOLET, nookMaterials, ownMaterial, springWater, SOLID_GLSL, SPECK_GLSL } from './nook.js';
import { crystals, mushroom } from './ancients.js';
import { fungusRoof } from './canopy.js';
import { guests } from './rooms.js';
import { cafe, cafeTable, posts, turn } from './cafes.js';
import { GLAZED, POWDER, ware } from './ware.js';
import { hangIvy } from './ivy.js';
import { addSmoke } from './town.js';
import { hangMap, shopSign, signpost } from './signs.js';

const TAU = Math.PI * 2, { x: X, z: Z, y: F, high: H } = CAVE;
const OAK = [1.15, 0.85, 0.58], DARK = [0.5, 0.37, 0.27], PALE = [1.7, 1.36, 0.96], POST = [0.85, 0.64, 0.46], CREAM = [0.95, 0.86, 0.68], BRASS = [0.95, 0.62, 0.26];
const RUST = [0.62, 0.18, 0.08], TEAL = [0.06, 0.26, 0.3], OCHRE = [0.86, 0.5, 0.14], PLUM = [0.36, 0.12, 0.26], ROSE = [1, 0.4, 0.45], WALL = [1.5, 1.24, 1.02], SAND = [0.42, 0.35, 0.28];
const dim = (c, k) => [c[0] * k, c[1] * k, c[2] * k];
/** Everyone who lives and plays in here, for people.js. */
export const deepFolk = [];

/** GLSL: true inside one of the ways, given as short straight pieces. */
function opening(list, low = -0.04) {
  const n = list.length;
  return {
    uniforms: { uWayA: { value: list.map(([a, b]) => new THREE.Vector4(a[0], a[1], b[0], b[1])) }, uWayB: { value: list.map(([, , w]) => new THREE.Vector4(w.half, w.spring, w.tall, w.y)) } },
    glsl: `uniform vec4 uWayA[${n}], uWayB[${n}];
      bool cutAway(vec3 at){ for (int i = 0; i < ${n}; i++) { vec4 a = uWayA[i], w = uWayB[i]; vec2 d = a.zw - a.xy; float l = length(d); d /= l; vec2 p = at.xz - a.xy; float on = dot(p, d), side = abs(p.x * d.y - p.y * d.x) / w.x, up = at.y - w.w;
        if (on > 0. && on < l && side < 1. && up > ${low.toFixed(3)} && up < w.y + sqrt(1. - side * side) * (w.z - w.y)) return true; } return false; }`,
  };
}
const piece = (w, i, before = 0, after = 0) => {
  const [a, b] = [w.points[i], w.points[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l;
  return [[a[0] - dx * before, a[1] - dz * before], [b[0] + dx * after, b[1] + dz * after], w];
};

/** The mountain's stone: beds and clefts, moss where it lies flat, frost on the heights. */
function crag(tex, cut) {
  return patch(new THREE.MeshStandardMaterial({ roughness: 0.94, vertexColors: true, side: cut ? THREE.FrontSide : THREE.DoubleSide }), cut ? 'crag' : 'crag-whole', shader => {
    const u = shader.uniforms;
    u.t_cliff = { value: tex.cliff }; u.n_cliff = { value: tex.cliff_n }; u.t_moss = { value: tex.moss }; u.t_litter = { value: tex.litter }; u.uHeights = ground.heights;
    if (cut) Object.assign(u, cut.uniforms);
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLand, vUpward;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLand = position; vUpward = normal;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vLand, vUpward; uniform float uDusk; uniform sampler2D t_cliff, n_cliff, t_moss, t_litter;
        ${NOISE_GLSL} ${CLOSE_GLSL} ${HEIGHT_GLSL}
        float solid(vec3 p){ float f = floor(p.y), k = p.y - f; k = k * k * (3. - 2. * k); return mix(vnoise(p.xz + f * vec2(37.7, 17.3)), vnoise(p.xz + (f + 1.) * vec2(37.7, 17.3)), k); } // noise in space: on a flat picture's grid it would smear wherever the wall runs along the eye of it
        ${cut ? cut.glsl : ''}
        vec3 bump = vec3(0.), lift = vec3(0.);`)
      .replace('#include <map_fragment>', `
        ${cut ? 'if (cutAway(vLand)) discard;' : ''}
        vec3 px = dFdx(vLand), py = dFdy(vLand), up = normalize(vUpward), flat_ = cross(px, py); flat_ = dot(flat_, flat_) > 0. ? normalize(flat_) : up; flat_ *= sign(dot(flat_, up));
        vec3 w = pow(abs(normalize(up + flat_ * 1.4)), vec3(5.)) * smoothstep(vec3(.12), vec3(.5), abs(flat_)) + 1e-4 * step(.5, abs(flat_)); w /= w.x + w.y + w.z; // laid on by the way the stone really faces, or it is drawn out long
        vec2 sx = vLand.zy * .15, sz = vLand.xy * .15, sy = vLand.xz * .15;
        vec3 rock = texture2D(t_cliff, sx).rgb * w.x + texture2D(t_cliff, sy).rgb * w.y + texture2D(t_cliff, sz).rgb * w.z;
        vec3 far_ = texture2D(t_cliff, sx * .23 + .4).rgb * w.x + texture2D(t_cliff, sz * .23 + .4).rgb * w.z + rock * w.y;
        rock = mix(rock, far_, .5) * 1.75;
        float closeBy = nearness(13.); vec2 most_ = w.y > max(w.x, w.z) ? sy : w.x > w.z ? sx : sz;
        rock *= closeUp(t_cliff, most_ * 4.7 + .31, closeBy * .85);
        vec2 face = vec2(vLand.x * .74 - vLand.z * .67, vLand.y);
        float beds = vnoise(vec2(face.x * .05, face.y * .42 + vnoise(face * .07) * 2.6)), cleft = abs(vnoise(face * vec2(.21, .045) + 4.) - .5) * 2., wet = smoothstep(.58, .76, vnoise(vec2(face.x * .4, face.y * .022 + 7.)));
        rock = mix(rock, vec3(dot(rock, vec3(.3, .5, .2))) * mix(vec3(1.14, .99, .84), vec3(.88, .97, 1.08), smoothstep(.3, .7, vnoise(face * .035 + 9.))), .55);
        rock *= mix(.55, 1.4, smoothstep(.25, .75, beds)) * mix(.34, 1., smoothstep(0., .2, cleft)) * mix(1., .6, wet) * vColor.r;
        float lies = up.y + (vnoise(vLand.xz * .9) - .5) * .35 + (solid(vLand * 4.3) - .5) * .2 + (rock.g - .25) * .5, high_ = smoothstep(74., 112., vLand.y + (vnoise(vLand.xz * .13) - .5) * 22.);
        // Moss lies like a rug over everything flat, thick at its edge, and hangs down in tongues where the stone falls away.
        float crumbs = nearness(34.) * ((solid(vLand * 9.) - .5) * .75 + (solid(vLand * 23. + 5.) - .5) * .7);
        float tongue = solid(vLand * vec3(1.1, .3, 1.1)) * .6 + solid(vLand * vec3(3.7, .8, 3.7) + 9.) * .4;
        float settled = lies + (tongue - .5) * .42 * (1. - smoothstep(.7, .95, up.y)) + crumbs * .26;
        float grown = max(smoothstep(.43, .54, settled) * (1. - high_), max(smoothstep(.6, .72, solid(vLand * .16 + 20.) + crumbs * .16) * .7 * smoothstep(60., 12., vLand.y), wet * .3 * (1. - high_)));
        rock *= mix(1., .58, smoothstep(.27, .45, settled) * (1. - smoothstep(.43, .54, settled)) * (1. - high_)); // it shades the stone under its edge
        // Down at the foot the valley climbs onto it: old leaves and earth lie against the stone, moss runs up out of the ground.
        float stands = vLand.y < 30. ? vLand.y - landHeight(vLand.xz) : 99., ragged = solid(vLand * vec3(1.3, .5, 1.3) + 3.) * 1.1 + solid(vLand * 5.1) * .22 + solid(vLand * 13.) * .16 + crumbs * .7;
        float rises = smoothstep(1.5, .4, stands / max(ragged, .12)), heaped = smoothstep(.62, .3, stands / max(ragged, .12));
        grown = max(grown, rises * .95);
        float swell = 0.;
        if (grown > 0.) {
          vec3 moss = texture2D(t_moss, sx * 2.2).rgb * w.x + texture2D(t_moss, sy * 2.1).rgb * w.y + texture2D(t_moss, sz * 2.2).rgb * w.z;
          moss *= closeUp(t_moss, most_ * 8. + .31, closeBy * .8);
          float tuft = solid(vLand * 2.3) * .55 + solid(vLand * 5.7 + 4.) * .45, broad = vnoise(vLand.xz * .11 + 3.) * .65 + solid(vLand * .37 + 6.) * .35;
          moss *= mix(vec3(.36, .58, .38), vec3(.5, .66, .4), smoothstep(.4, .72, broad)) * mix(.45, 1.22, smoothstep(.2, .78, tuft));
          moss = mix(moss, moss * vec3(1.22, 1.02, .72), smoothstep(.62, .8, solid(vLand * .9 + 40.)) * .5); // here and there it has dried
          if (heaped > 0.) moss = mix(moss, (texture2D(t_litter, sx * 2.4).rgb * w.x + texture2D(t_litter, sy * 2.4).rgb * w.y + texture2D(t_litter, sz * 2.4).rgb * w.z) * vec3(.92, .88, .7), heaped * smoothstep(.42, .56, solid(vLand * vec3(.7, 1.6, .7) + 21.) + crumbs * .4));
          rock = mix(rock, moss, clamp(grown, 0., 1.));
          swell = (tuft * .11 + moss.g * .1 * closeBy + smoothstep(.4, .56, settled) * .09) * nearness(48.);
        }
        rock *= mix(.5, 1., smoothstep(-.05, .8, stands)); // little light gets into the corner
        { vec3 q1 = cross(py, up), q2 = cross(up, px); float det = dot(px, q1), rise = dFdx(swell), run_ = dFdy(swell); // measured outside the branch, or its edge is peppered with black
          if (grown > 0.) lift = clamp(-sign(det) * (rise * q1 + run_ * q2) / max(abs(det), 1e-5), -1.1, 1.1) * clamp(grown, 0., 1.) * smoothstep(.05, .015, abs(rise) + abs(run_)); }
        rock = mix(rock, vec3(.78, .84, .92), high_ * smoothstep(.12, .42, lies));
        diffuseColor.rgb = rock;
        vec3 nx = texture2D(n_cliff, sx).xyz * 2. - 1., nz = texture2D(n_cliff, sz).xyz * 2. - 1.;
        if (closeBy > 0.) { nx += (texture2D(n_cliff, sx * 4.7 + .31).xyz * 2. - 1.) * closeBy * .8; nz += (texture2D(n_cliff, sz * 4.7 + .31).xyz * 2. - 1.) * closeBy * .8; }
        bump = (vec3(0., nx.y, nx.x) * w.x + vec3(nz.x, nz.y, 0.) * w.z) * (1. - .75 * clamp(grown, 0., 1.)) * 1.2 + lift;`)
      .replace('#include <color_fragment>', '')
      .replace('#include <normal_fragment_maps>', 'normal = normalize(normal + mat3(viewMatrix) * bump);');
  });
}

/** Stone shaped by "how far out at this angle and height", as one closed skin. */
function skin(kit, x, z, out, low, top, around, rows) {
  const base = kit.count, at = (i, j) => { const a = (i % around) / around * TAU, y = mix(low, top, clamp(j / rows)), r = out(a, y); return vec(x + Math.cos(a) * r, y, z + Math.sin(a) * r); };
  const grid = Array.from({ length: rows + 1 }, (_, j) => Array.from({ length: around }, (_, i) => at(i, j))), n = vec(), e = vec();
  for (let j = 0; j <= rows; j++) for (let i = 0; i < around; i++) {
    const L = grid[j][(i + around - 1) % around], R = grid[j][(i + 1) % around], D = grid[Math.max(0, j - 1)][i], U = grid[Math.min(rows, j + 1)][i], p = grid[j][i];
    n.subVectors(U, D).cross(e.subVectors(R, L));
    if (n.lengthSq() < 1e-9) n.set(0, 1, 0);
    // What lies back between its neighbours is dark, what stands out is light.
    const d = q => Math.hypot(q.x - x, q.z - z), proud = d(p) - (d(grid[j][(i + around - 3) % around]) + d(grid[j][(i + 3) % around]) + d(grid[Math.max(0, j - 3)][i]) + d(grid[Math.min(rows, j + 3)][i])) / 4;
    const s = clamp(0.92 + proud * 0.34, 0.42, 1.35);
    kit.vertex(p, n.normalize(), 0, 0, [s, s, s]);
  }
  for (let j = 0; j < rows; j++) for (let i = 0; i < around; i++) { const a = base + j * around + i, b = base + j * around + (i + 1) % around; kit.index.push(a, a + around, b, b, a + around, b + around); }
}

/** A way's middle line, its corners rounded off: [x, z, side x, side z, metres so far], only where `keep` says so. */
function lineOf(way, keep = () => true, gap = 0.5) {
  const P = way.points, L = [0];
  for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const total = L.at(-1), raw = s => { s = clamp(s, 0, total); let i = 1; while (i < P.length - 1 && s > L[i]) i++; const t = (s - L[i - 1]) / (L[i] - L[i - 1]); return [mix(P[i - 1][0], P[i][0], t), mix(P[i - 1][1], P[i][1], t)]; };
  const at = s => { const w = Math.min(1, s, total - s), l = [-1, -0.5, 0, 0.5, 1].map(k => raw(s + k * w)); return [0, 1].map(k => l.reduce((a, q) => a + q[k], 0) / 5); };
  const out = [];
  for (let s = 0; s <= total + 1e-6; s += total / Math.ceil(total / gap)) {
    const [x, z] = at(s), a = at(Math.max(0, s - 0.3)), b = at(Math.min(total, s + 0.3)), l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (keep(x, z)) out.push([x, z, -(b[1] - a[1]) / l, (b[0] - a[0]) / l, s]);
  }
  return out;
}
const archOf = (w, n = 16) => { // from the left foot over the crown to the right one: [across, up]
  const out = [[-1, -0.3], [-1, w.spring * 0.35], [-1, w.spring * 0.7]].map(([s, h]) => [s * w.half, h]);
  for (let i = 0; i <= n; i++) { const a = Math.PI * (1 - i / n); out.push([Math.cos(a) * w.half, w.spring + Math.sin(a) * (w.tall - w.spring)]); }
  return [...out, [w.half, w.spring * 0.7], [w.half, w.spring * 0.35], [w.half, -0.3]];
};
/** The rough walls and crown of a way. */
function tunnel(kit, w, line, colour, meet) {
  const arch = archOf(w), n = arch.length - 1, rows = line.length - 1, long = line.at(-1)[4] - line[0][4], girth = w.spring * 2 + w.half * 3;
  kit.sheet((u, v) => {
    const [s, h] = arch[Math.round(u * n)], [x, z, sx, sz, on] = line[Math.round(v * rows)], l = Math.hypot(s, h - w.spring * 0.6) || 1;
    const r = 0.04 + (0.5 * noise(on * 0.75 + w.half * 9, u * 7 + 3) + 0.28 * noise(on * 1.9, u * 15 + 8)) * Math.min(1, Math.max(0, h + 0.2) * 2) * smooth(0, 0.8, Math.min(on - line[0][4], line.at(-1)[4] - on) + 0.15);
    const p = vec(x + sx * (s + s / l * r), w.y + h + (h > w.spring * 0.5 ? r * 0.6 : 0), z + sz * (s + s / l * r));
    if (meet) { const left = meet.end ? rows - Math.round(v * rows) : Math.round(v * rows), k = 1 - left / 4; if (k > 0) p.add(meet(p).multiplyScalar(k)); }
    return p;
  }, n, rows, colour, { uv: [girth / 3, long / 3], tile: 1 });
}
/** How much further a way's skin has to go, at a point of its mouth, to come out through the cavern's wall; it may meet it at a slant. */
function meeting(line, end) {
  const [a, b] = end ? [line.at(-2), line.at(-1)] : [line[1], line[0]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l;
  const meet = p => { let t = 0; while (t < 4.5 && Math.hypot(p.x + dx * t - X, p.z + dz * t - Z) > caveWall(Math.atan2(p.z + dz * t - Z, p.x + dx * t - X), p.y) - 0.06) t += 0.05; return vec(dx * t, 0, dz * t); };
  meet.end = end;
  return meet;
}
/** Boulders grown together round an opening: at a spot of a way, thicker towards its foot. */
function lip(kit, w, [x, z, sx, sz], thick, colour, seed, meet) {
  const arch = archOf(w, 14), pts = arch.map(([s, h], i) => { const l = Math.hypot(s, h - w.spring * 0.5) || 1, o = thick * 0.62; return vec(x + sx * (s + s / l * o), w.y + h + (h - w.spring * 0.5) / l * o, z + sz * (s + s / l * o)); });
  if (meet) for (const p of pts) p.add(meet(p).multiplyScalar(0.92));
  kit.pole(pts, arch.map(([, h], i) => thick * (0.72 + 0.62 * noise(i * 0.9 + seed, 3) + 0.35 * smooth(1.2, -0.2, h))), 9, colour, { grain: 0.35 });
}

/** The rails, lamps and signs on the two ledges outside. They belong to the town, so its own kit makes them. */
let gateFlags; // the two at the cave's gate
let paving; // the stones of the ledge and the lookout
/** One flagstone: worn round at its corners, bevelled, a little hollow where feet have gone. */
function flagstone(kit, corners, h, tone, rnd) {
  const out = [], n = corners.length, mid = corners.reduce((s, p) => s.add(p), vec(0, 0, 0)).divideScalar(n);
  corners.forEach((p, i) => { const a = corners[(i + n - 1) % n], b = corners[(i + 1) % n], r = 0.07 + rnd() * 0.11, from = p.clone().lerp(a, Math.min(0.4, r / p.distanceTo(a))), to = p.clone().lerp(b, Math.min(0.4, r / p.distanceTo(b)));
    for (const k of [0, 0.5, 1]) out.push(from.clone().multiplyScalar((1 - k) ** 2).addScaledVector(p, 2 * k * (1 - k)).addScaledVector(to, k * k)); out.push(to.clone().lerp(b, 0.42).lerp(mid, 0.015 + rnd() * 0.045)); });
  const base = kit.count, m = out.length, up = vec(0, 1, 0);
  kit.vertex(mid.setY(h - 0.006), up, 0, 0, tone);
  for (const [away, drop, tilt] of [[0.05, 0, 0], [0.02, 0.006, 0.6], [0, 0.05, 2.4]]) out.forEach(p => { const o = vec(p.x - mid.x, 0, p.z - mid.z), l = o.length(); o.divideScalar(l); kit.vertex(vec(p.x - o.x * away, h - drop, p.z - o.z * away), o.clone().multiplyScalar(tilt).add(up).normalize(), 1, 0, tone, tilt > 1 ? 0.45 : 1); });
  for (let i = 0; i < m; i++) { const j = (i + 1) % m; kit.index.push(base, base + 1 + i, base + 1 + j); for (const r of [0, 1]) { const a = base + 1 + r * m; kit.index.push(a + i, a + m + i, a + j, a + j, a + m + i, a + m + j); } }
}
/** Stone laid by hand and walked on for a long time: sandy and grey, in thin beds, with chips, lichen, and damp along its edges. */
const flagMaterial = () => patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 }), 'flagstone', shader => {
  shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vSlab; varying float vRim;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvSlab = position; vRim = uv.x;');
  shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vSlab; varying float vRim; vec2 lean = vec2(0.);\n${NOISE_GLSL}\n${CLOSE_GLSL}`)
    .replace('#include <color_pars_fragment>', `#include <color_pars_fragment>
    float slabLayer(vec2 at, float bed){ return vnoise(vec2(bed * 9. + at.x * .6, vColor.g * 70.)); }
    // Two grains that do not run the same way, and none finer than the eye can hold: otherwise they weave a cloth over the stone.
    float slabGrit(vec2 p){ float px = length(vec2(length(dFdx(p)), length(dFdy(p)))); return .5 + (vnoise(mat2(.8, .6, -.6, .8) * p * 37.) - .5) * .7 * smoothstep(.02, .006, px) + (vnoise(mat2(.36, .933, -.933, .36) * p * 91.) - .5) * .6 * smoothstep(.008, .002, px); }
    float slabChip(vec2 at){ return smoothstep(.6, .72, vnoise(at * 8.3 + 5.) * .7 + vnoise(at * 21.) * .3); }
    float slabHeight(vec2 at){ return slabLayer(at, fbm2(at * 1.7 + vColor.r * 40.)) * .6 - slabChip(at) * .5 + vnoise(mat2(.66, .751, -.751, .66) * at * 23.) * .22 + vnoise(at * 5.) * .5; }`)
    .replace('#include <color_fragment>', `#include <color_fragment>
      vec2 at = vSlab.xz; float close = nearness(16.), bed = fbm2(at * 1.7 + vColor.r * 40.), grit = slabGrit(at), layer = slabLayer(at, bed), chip = slabChip(at), vein = 1. - smoothstep(0., .045, abs(vnoise(at * 2.6 + 17. + vColor.b * 30.) - .5));
      diffuseColor.rgb *= mix(.68, 1.28, layer) * mix(.8, 1.14, bed) * (1. + (grit - .5) * .5 * close) * (1. - .28 * chip) * (1. - .25 * vein * close);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.2, .23, .13), smoothstep(.6, .78, vnoise(at * 3.1 + 41.) * .7 + grit * .3) * .5); // lichen
      float damp = smoothstep(.62, 1., vRim + (vnoise(at * 6.) - .5) * .5); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.07, .085, .04), damp * .62);
      if (close > 0. && vRim < .999) { // the relief, felt out at three points
        float e = max(.012, length(vViewPosition) * .003); vec2 x = at + vec2(e, 0.), z = at + vec2(0., e);
        float h = slabHeight(at); lean = (vec2(slabHeight(x), slabHeight(z)) - h) / e * .02 * close; }`)
    .replace('#include <normal_fragment_maps>', 'normal = normalize(normal - mat3(viewMatrix) * vec3(lean.x, 0., lean.y));');
});
export function dressLedges(yard) {
  gateFlags = new Kit(3); paving = new Kit(4);
  const gate = WAYS.door.points[0], way = vec(WAYS.door.points[1][0] - gate[0], 0, WAYS.door.points[1][1] - gate[1]).normalize();
  const b = BRIDGES.find(q => q.b === 'cave'), back = Math.atan2(-b.dz, -b.dx), { timber, rnd } = yard, own = random(77);
  for (const [l, gap] of [[LEDGE, back], [LOOKOUT, null]]) {
    let run = [];
    const flush = () => { if (run.length > 2) yard.rail(run, vec(l.x, l.y, l.z)); run = []; };
    const start = gap ?? Math.atan2(ROCK.z - l.z, ROCK.x - l.x), n = l.r > 5 ? 30 : 18;
    for (let k = 1; k < n; k++) { const a = start + k / n * TAU, p = vec(l.x + Math.cos(a) * (l.r - 0.22), l.y, l.z + Math.sin(a) * (l.r - 0.22)); if ((gap === null || Math.abs(Math.atan2(Math.sin(a - gap), Math.cos(a - gap))) > 0.24) && rockDepth(p.x, p.y + 0.8, p.z) < 0.35) run.push(p); else flush(); }
    flush();
    // Flagstones, no two alike, over the bare rock.
    for (let r = 0.4, ring = 0; r < l.r - 0.35; r += 0.92, ring++) { const count = Math.max(4, Math.round(TAU * r / 1.05)); for (let k = 0; k < count; k++) {
      const a0 = (k + ring * 0.5) / count * TAU, a1 = a0 + TAU / count - 0.055 / Math.max(r, 0.6), r1 = Math.min(l.r - 0.3, r + 0.87), h = l.y + 0.004 + rnd() * 0.022, p = (a, q) => vec(l.x + Math.cos(a) * q, h, l.z + Math.sin(a) * q), c = yard.tone(SAND, 0.4);
      const mid = p((a0 + a1) / 2, (r + r1) / 2); if (rockDepth(mid.x, mid.y + 0.5, mid.z) > 0.6 || gap !== null && rockDepth(mid.x, F + 1.5, mid.z) > 0.2 && Math.abs((mid.x - gate[0]) * way.z - (mid.z - gate[1]) * way.x) < 1.7) continue;
      flagstone(paving, [p(a1, r), p(a1, r1), p(a0, r1), p(a0, r)].map(q => q.add(vec((own() - 0.5) * 0.1, 0, (own() - 0.5) * 0.1))), h + 0.004, dim(c, 0.62 + own() * 0.5), own);
    } }
  }
  const [a, c] = WAYS.door.points, dx = (c[0] - a[0]) / Math.hypot(c[0] - a[0], c[1] - a[1]), dz = (c[1] - a[1]) / Math.hypot(c[0] - a[0], c[1] - a[1]), at = (on, s, h) => vec(a[0] + dx * on - dz * s, F + h, a[1] + dz * on + dx * s), right = vec(-dz, 0, dx);
  // The gate: two carved posts and a beam before the rock, with the town's name on it.
  for (const s of [-1, 1]) {
    timber.pole([at(0.9, s * 2.25, 0), at(0.95, s * 2.2, 4.25)], [0.24, 0.17], 10, POST);
    for (const h of [0.5, 2.9, 3.7]) timber.pole([at(0.9, s * 2.25, h), at(0.9, s * 2.25, h + 0.12)], 0.27, 10, DARK);
    timber.pole([at(0.95, s * 2.2, 3.2), at(0.95, s * 1.7, 3.85), at(0.95, s * 1.1, 4.1)], 0.075, 7, OAK);
    yard.lantern(at(0.35, s * 2.25, 3.75), 0.26, 0.3);
    timber.pole([at(0.95, s * 2.2, 3.75), at(0.35, s * 2.25, 3.78)], 0.04, 6, DARK);
    const p = at(0.9, s * 2.25, 0); addSolid(p.x, p.z, 0.3, F - 1, F + 4);
    pennant(gateFlags, 0, (u, v) => at(0.6 - 0.05 * Math.sin(v * 3 + u * 4), s * 2.25 + (u - 0.5) * 0.78, 3.12 - v * 2.2));
    timber.pole([at(0.6, s * 2.25 - 0.45, 3.13), at(0.6, s * 2.25 + 0.45, 3.13)], 0.025, 7, OAK);
    yard.pot(at(-1.4, s * 2.7, 0), 1.35, s > 0 ? [1.5, 0.85, 0.2] : [1.35, 0.25, 0.4]);
    const q = at(-1.4, s * 2.7, 0); addSolid(q.x, q.z, 0.34, F - 1, F + 1.5);
  }
  timber.beam(at(0.95, -3.0, 4.32), at(0.95, 3.0, 4.32), 0.32, 0.26, OAK);
  timber.beam(at(0.95, -2.6, 4.62), at(0.95, 2.6, 4.62), 0.24, 0.16, DARK);
  shopSign(yard, at(0.72, 0, 4.05), right, CAVE.name, { high: 0.42, hang: false, both: false });
  signpost(yard, vec(LEDGE.x - 1.2, F, LEDGE.z - 4.1), [['Emberdeep', Math.atan2(dz, dx)], ['Garden Deck', back], ['Town Hall', back + 0.12]]);
  const L = LOOKOUT;
  for (const s of [-1, 1]) yard.lantern(vec(L.x + s * 1.6, UP + 2.6, L.z + 2.6), 0.18, 0.25);
  yard.timber.beam(vec(L.x - 1.1, UP + 0.44, L.z + 1.75), vec(L.x + 1.1, UP + 0.44, L.z + 1.75), 0.4, 0.09, PALE);
  for (const s of [-0.8, 0.8]) yard.timber.beam(vec(L.x + s - 1.6, UP, L.z + 1.75), vec(L.x + s - 1.6, UP + 0.4, L.z + 1.75), 0.3, 0.1, DARK);
}

/** What hangs behind the singer: evening over the great trees, painted on cloth. */
export function scenery() {
  const c = document.createElement('canvas'), W = c.width = 1024, H = c.height = 512, g = c.getContext('2d'), rnd = random(88);
  const sky = g.createLinearGradient(0, 0, 0, H);
  for (const [t, k] of [[0, '#2a1645'], [0.45, '#6d2350'], [0.72, '#c24a34'], [0.9, '#f0a13c']]) sky.addColorStop(t, k);
  g.fillStyle = sky; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 130; i++) { const x = rnd() * W, y = rnd() * H * 0.6, r = 1.5 + rnd() ** 3 * 5; g.fillStyle = `rgba(255,236,190,${0.5 + rnd() * 0.5})`; g.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, q = k % 2 ? r * 0.35 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.fill(); }
  const ring = front => { g.save(); g.translate(512, 195); g.rotate(-0.3); for (const [r, w, k] of [[205, 20, '#f6dca0'], [178, 9, '#d99a55'], [232, 5, '#ffeec2']]) { g.strokeStyle = k; g.lineWidth = w; g.beginPath(); g.ellipse(0, 0, r, r * 0.24, 0, front ? 0 : Math.PI, front ? Math.PI : TAU); g.stroke(); } g.restore(); };
  ring(false);
  g.save(); g.beginPath(); g.arc(512, 195, 122, 0, TAU); g.clip();
  for (let y = 60; y < 330; y += 6) { const k = noise(y * 0.045, 3); g.fillStyle = k > 0.62 ? '#ffd27a' : k > 0.5 ? '#f3a548' : k > 0.36 ? '#e07f35' : '#c55a2c'; g.beginPath(); for (let x = 380; x <= 640; x += 10) g.lineTo(x, y + Math.sin(x * 0.04 + y) * 4); g.lineTo(640, y + 14); g.lineTo(380, y + 14); g.fill(); }
  const side = g.createRadialGradient(470, 150, 40, 512, 195, 130); side.addColorStop(0, 'rgba(255,240,200,.35)'); side.addColorStop(1, 'rgba(70,10,40,.55)'); g.fillStyle = side; g.fillRect(380, 60, 270, 270);
  g.restore(); ring(true);
  for (const [n, low, high, k, edge] of [[19, 400, 150, '#86353f', '#c0573f'], [13, 440, 230, '#4a2242', '#8c3b48'], [8, 500, 330, '#1f1530', '#5a2a44']]) { // three rows of great trees, each darker than the last, their light side to the planet
    const mist = g.createLinearGradient(0, low - 90, 0, low + 50); mist.addColorStop(0, 'rgba(240,140,70,0)'); mist.addColorStop(1, 'rgba(240,140,70,.28)'); g.fillStyle = mist; g.fillRect(0, low - 90, W, 140);
    const heads = [];
    for (let i = 0; i <= n; i++) {
      const x = (i + (rnd() - 0.5) * 0.7) / n * W, off = Math.abs(x - 512) / 512;
      if (n < 9 && off < 0.42 || n < 14 && off < 0.16) continue;
      const h = high * ((n < 9 ? 0.05 : n < 14 ? 0.12 : 0.34) + rnd() * 0.16 + off ** 0.8 * 1.35), w = high * 0.085 * (0.8 + rnd() * 0.5), top = low - h, sway = (rnd() - 0.5) * w * 1.4, lit = x < 512 ? 1 : -1;
      const trunk = (grow, dx) => { g.beginPath(); g.moveTo(x - w * 1.5 * grow + dx, low + 60); g.quadraticCurveTo(x - w * 0.62 * grow + dx, low - h * 0.12, x - w * 0.42 * grow + sway + dx, top); g.lineTo(x + w * 0.42 * grow + sway + dx, top); g.quadraticCurveTo(x + w * 0.62 * grow + dx, low - h * 0.12, x + w * 1.5 * grow + dx, low + 60); g.fill(); };
      g.fillStyle = edge; trunk(1, lit * w * 0.12); g.fillStyle = k; trunk(1, 0);
      for (let q = 0; q < 7; q++) { // boughs, and leaves in ragged clouds upon them
        const s_ = q % 2 ? 1 : -1, y = top + h * (0.02 + q * 0.075), long = h * (0.1 + 0.035 * q) * (0.8 + rnd() * 0.5), ex = x + sway + s_ * long, ey = y - long * 0.35;
        g.strokeStyle = k; g.lineWidth = Math.max(1.5, w * 0.2); g.beginPath(); g.moveTo(x + sway * 0.8, y + long * 0.2); g.quadraticCurveTo(x + sway + s_ * long * 0.6, y + long * 0.12, ex, ey); g.stroke();
        heads.push([ex, ey, long * 0.62, lit], [x + sway + s_ * long * 0.45, y - long * 0.12, long * 0.5, lit]);
      }
      heads.push([x + sway, top - h * 0.03, h * 0.11, lit]);
      if (n < 19 && off > 0.36) for (let q = 0; q < 2; q++) { // homes with a light on
        const y = low - h * (0.3 + q * 0.2), s_ = rnd() < 0.5 ? -1 : 1, hx = x + s_ * w * 0.95, r = high * 0.034;
        g.fillStyle = k; g.fillRect(x - w * 1.7, y + r, w * 3.4, r * 0.3); g.beginPath(); g.ellipse(hx, y, r, r * 1.1, 0, 0, TAU); g.fill(); g.beginPath(); g.moveTo(hx - r * 1.5, y - r * 0.5); g.quadraticCurveTo(hx, y - r * 1.4, hx, y - r * 2.4); g.quadraticCurveTo(hx, y - r * 1.4, hx + r * 1.5, y - r * 0.5); g.fill();
        g.fillStyle = '#ffd479'; g.beginPath(); g.ellipse(hx, y + r * 0.1, r * 0.32, r * 0.42, 0, 0, TAU); g.fill();
      }
    }
    for (const [x, y, r, lit] of heads) for (const [colour, dx, dy, count] of [[edge, lit * r * 0.12, -r * 0.13, 16], [k, 0, 0, 26]]) { g.fillStyle = colour; for (let q = 0; q < count; q++) { const a = rnd() * TAU, d = Math.sqrt(rnd()), z = r * (0.14 + rnd() * 0.16); g.beginPath(); g.ellipse(x + dx + Math.cos(a) * d * r, y + dy + Math.sin(a) * d * r * 0.52, z * 1.35, z * 0.75, (rnd() - 0.5) * 0.9, 0, TAU); g.fill(); } }
    g.fillStyle = k; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 16) g.lineTo(x, low + 26 + 14 * noise(x * 0.012, n) - 9 * noise(x * 0.09, n + 4)); g.lineTo(W, H); g.fill();
  }
  g.strokeStyle = '#d99a3a'; g.lineWidth = 12; g.strokeRect(9, 9, W - 18, H - 18); g.lineWidth = 3; g.strokeRect(24, 24, W - 48, H - 48);
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4; map.flipY = false;
  return map;
}

/** Four long banners side by side: the peaks with their fire, a crystal, a lute, a cup. */
function pennants() {
  const c = document.createElement('canvas'), W = c.width = 1024, H = c.height = 768, g = c.getContext('2d'), rnd = random(31), cream = '#f1dfb4', gilt = '#e0a540';
  [['#8d2c12', '#64190a'], ['#0f4c55', '#07323a'], ['#b8741b', '#8a500d'], ['#5a1f4c', '#3b1033']].forEach(([base, deep], k) => {
    g.save(); g.translate(k * 256, 0); g.beginPath(); g.rect(0, 0, 256, H); g.clip();
    const fall = g.createLinearGradient(0, 0, 0, H); fall.addColorStop(0, base); fall.addColorStop(1, deep); g.fillStyle = fall; g.fillRect(0, 0, 256, H);
    for (const [x, w, colour] of [[0, 20, gilt], [24, 5, cream], [236, 20, gilt], [227, 5, cream]]) { g.fillStyle = colour; g.fillRect(x, 0, w, H); }
    const band = y => { g.fillStyle = cream; g.fillRect(30, y, 196, 5); g.fillRect(30, y + 47, 196, 5); g.fillStyle = gilt; for (let i = 0; i < 7; i++) { const x = 44 + i * 28; g.beginPath(); g.moveTo(x - 11, y + 26); g.lineTo(x, y + 12); g.lineTo(x + 11, y + 26); g.lineTo(x, y + 40); g.fill(); } g.fillStyle = deep; for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(44 + i * 28, y + 26, 3.5, 0, TAU); g.fill(); } };
    band(46); band(560);
    g.translate(128, 330); g.lineJoin = g.lineCap = 'round';
    g.strokeStyle = gilt; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 86, 0, TAU); g.stroke(); g.lineWidth = 2; g.beginPath(); g.arc(0, 0, 76, 0, TAU); g.stroke();
    for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, r = i % 2 ? 103 : 112; g.fillStyle = i % 2 ? cream : gilt; g.beginPath(); g.moveTo(Math.cos(a - 0.07) * 93, Math.sin(a - 0.07) * 93); g.lineTo(Math.cos(a) * r, Math.sin(a) * r); g.lineTo(Math.cos(a + 0.07) * 93, Math.sin(a + 0.07) * 93); g.fill(); }
    const shape = (colour, ...p) => { g.fillStyle = colour; g.beginPath(); p.forEach(q => q.length > 2 ? g.quadraticCurveTo(...q) : g.lineTo(...q)); g.closePath(); g.fill(); };
    if (k === 0) { // three peaks and the fire under them
      shape(gilt, [-62, 36], [-32, -14], [-4, 36]); shape(gilt, [62, 36], [32, -14], [4, 36]); shape(cream, [-40, 36], [0, -54], [40, 36]); shape(base, [-14, 36], [-20, 14, 0, -12], [20, 14, 14, 36]); shape(gilt, [-8, 36], [-11, 22, 0, 6], [11, 22, 8, 36]);
      g.strokeStyle = cream; g.lineWidth = 5; g.beginPath(); g.moveTo(-60, 45); g.lineTo(60, 45); g.stroke();
    } else if (k === 1) { // a crystal
      for (const [x, y, s, a] of [[-26, 16, 0.62, -0.5], [27, 18, 0.58, 0.55], [0, 0, 1, 0]]) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); shape(cream, [0, -62], [20, -34], [16, 46], [0, 56], [-16, 46], [-20, -34]); shape('#8fd6d4', [0, -62], [20, -34], [16, 46], [0, 56]); shape(gilt, [0, -62], [5, -28], [0, 56], [-5, -28]); g.restore(); }
    } else if (k === 2) { // a lute
      g.save(); g.rotate(0.62); shape(cream, [0, -20], [40, 0, 30, 38], [16, 62, 0, 60], [-16, 62, -30, 38], [-40, 0, 0, -20]); g.fillStyle = cream; g.fillRect(-6, -62, 12, 50); shape(cream, [-11, -76], [11, -76], [7, -56], [-7, -56]); g.fillStyle = deep; g.beginPath(); g.arc(0, 20, 9, 0, TAU); g.fill(); g.strokeStyle = deep; g.lineWidth = 1.6; for (const x of [-3, 0, 3]) { g.beginPath(); g.moveTo(x, -66); g.lineTo(x, 46); g.stroke(); } g.fillRect(-12, 44, 24, 4); g.restore();
    } else { // a cup, still hot
      shape(cream, [-34, -8], [34, -8], [32, 34, 12, 44], [-12, 44], [-32, 34, -34, -8]); g.strokeStyle = cream; g.lineWidth = 8; g.beginPath(); g.arc(36, 10, 14, -1.4, 1.7); g.stroke(); g.fillStyle = gilt; g.beginPath(); g.ellipse(0, 52, 44, 6, 0, 0, TAU); g.fill();
      g.strokeStyle = gilt; g.lineWidth = 6; for (const x of [-16, 0, 16]) { g.beginPath(); g.moveTo(x, -20); g.quadraticCurveTo(x - 9, -32, x, -42); g.quadraticCurveTo(x + 9, -52, x, -62); g.stroke(); }
    }
    g.restore();
  });
  g.globalAlpha = 0.09; for (let y = 0; y < H; y += 3) { g.fillStyle = rnd() < 0.5 ? '#000' : '#fff'; g.fillRect(0, y, W, 1.5); } for (let x = 0; x < W; x += 3) { g.fillStyle = rnd() < 0.5 ? '#000' : '#fff'; g.fillRect(x, 0, 1.5, H); } // the weave
  g.globalAlpha = 0.16; for (let i = 0; i < 40; i++) { const x = rnd() * W, y = rnd() * H, r = 30 + rnd() * 90, s = g.createRadialGradient(x, y, 0, x, y, r); s.addColorStop(0, '#1a0c06'); s.addColorStop(1, 'rgba(26,12,6,0)'); g.fillStyle = s; g.fillRect(x - r, y - r, r * 2, r * 2); }
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8; map.flipY = false;
  return map;
}
/** Hangs the `k`th of them: spot(across, down) says where; a slow ripple, and a point at the foot. */
function pennant(kit, k, spot) {
  const n = 10, rows = 20, first = kit.count, e = 0.02;
  for (let j = 0; j <= rows; j++) for (let i = 0; i <= n; i++) {
    const u = i / n, v = j / rows, tail = v > 0.85 ? (v - 0.85) / 0.15 : 0, down = q => v * (1 - 0.13 * tail * Math.abs(q - 0.5) * 2), p = spot(u, down(u)), a = spot(u + e, v).sub(spot(u - e, v)), b = spot(u, v + e).sub(spot(u, v - e));
    kit.vertex(p, b.cross(a).normalize(), (k + 0.004 + u * 0.992) / 4, down(u), [1, 1, 1]);
  }
  for (let j = 0; j < rows; j++) for (let i = 0; i < n; i++) { const a = first + j * (n + 1) + i, b = a + n + 1; kit.index.push(a, b, a + 1, a + 1, b, b + 1); }
}

/** How wide a shadow each thing throws straight down, for its size. */
const ROUND = { wooden_stool_01: 0.42, round_wooden_table_01: 1.05, wine_barrel_01: 0.75, wooden_crate_02: 0.72, potted_plant_04: 0.55, wooden_bucket_02: 0.36, wicker_basket_01: 0.45, throw_pillows_01: 0.7, spinning_wheel_01: 0.6, anthurium_botany_01: 0.6, calathea_orbifolia_01: 0.6, wooden_lantern_01: 0.35 };
/** Soft dark rounds under whatever stands on the floor: a hundred lamps cast no sharp shadows. */
function underfoot(list) {
  const kit = new Kit(12);
  for (const [x, y, z, r] of list) kit.quad(vec(x - r, y + 0.042, z + r), vec(x + r, y + 0.042, z + r), vec(x + r, y + 0.042, z - r), vec(x - r, y + 0.042, z - r), [0, 0, 1, 1], [1, 1, 1]);
  const mesh = new THREE.Mesh(kit.geometry(), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2,
    vertexShader: 'varying vec2 vAt; void main(){ vAt = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: 'varying vec2 vAt; void main(){ float k = max(0., 1. - length(vAt)); gl_FragColor = vec4(.035, .015, .01, .62 * k * k * (3. - 2. * k)); }' }));
  mesh.matrixAutoUpdate = false; mesh.renderOrder = 1;
  return mesh;
}

export function addMountain(scene, tex, forest, quality) {
  const fine = quality.town, big = fine >= 1, rnd = random(404);

  // -- outside: the rock, two lesser peaks, the ledges, and what has taken root on it
  const outer = new Kit(3), whole = new Kit(4), around = big ? 232 : 130;
  const beds = big ? 128 : 74;
  skin(outer, ROCK.x, ROCK.z, rockAt, -8, ROCK.top + 0.4, around, beds);
  for (const [x, z, high, r, s] of [[167, 177, 101, 23, 3], [111, 183, 79, 19, 9], [161, 135, 73, 14, 17]]) {
    skin(outer, x, z, (a, y) => { const k = clamp((y + 8) / (high + 8)), c = Math.cos(a), q = Math.sin(a), bed = y / 6.1 + noise(c * 1.7 + s, q * 1.7) * 2, f = bed - Math.floor(bed);
      return Math.max(0, r * (1 - k ** 1.35) * (0.72 + 0.62 * noise(c * 2.2 + s, q * 2.2 + y * 0.02)) + (f - 0.5) * 1.8 * (1 - k) + (noise(c * 12 + y * 0.3, q * 12 + s) - 0.5) * 1.6 * (1 - k)); }, -8, high, big ? 72 : 44, big ? 64 : 38);
  }
  for (const [l, deepness] of [[LEDGE, 13], [LOOKOUT, 8]]) { // each ledge stands out from the rock on a corbel of stone
    const inward = Math.atan2(ROCK.z - l.z, ROCK.x - l.x);
    whole.sheet((u, v) => { const a = u * TAU, k = 1 - v, r = l.r * (0.28 + 0.72 * k ** 0.62) * (1 + 0.13 * (noise(Math.cos(a) * 2.6 + 4, Math.sin(a) * 2.6 + v * 4) - 0.35) * smooth(0, 0.12, v) + 0.05 * (noise(a * 7, v * 9) - 0.5) * smooth(0, 0.08, v));
      return vec(l.x + Math.cos(inward) * v * 5.5 + Math.cos(a) * r, l.y - 0.02 - v ** 1.3 * deepness, l.z + Math.sin(inward) * v * 5.5 + Math.sin(a) * r); }, 48, 14, [0.95, 0.95, 0.95]);
    const c = whole.count; whole.vertex(vec(l.x, l.y - 0.02, l.z), vec(0, 1, 0), 0, 0, [0.8, 0.8, 0.8]);
    for (let k = 0; k <= 48; k++) whole.vertex(vec(l.x + Math.cos(k / 48 * TAU) * l.r * 1.005, l.y - 0.02, l.z + Math.sin(k / 48 * TAU) * l.r * 1.005), vec(0, 1, 0), 0, 0, [0.8, 0.8, 0.8]);
    for (let k = 1; k <= 48; k++) whole.index.push(c, c + k + 1, c + k);
  }
  { // blocks that broke away long ago lie at its foot: two or three lean together, and the rock goes on behind them
    const rnd = random(8124), across = big ? 26 : 18, down = big ? 15 : 11;
    for (let a = 0; a < TAU;) {
      const many = rnd() < 0.4 ? 1 : 2 + Math.floor(rnd() * 2);
      for (let q = 0; q < many; q++) {
        const b = a + q * (1.6 + rnd()) / ROCK.foot, size = (q ? 1.4 : 2.5) + rnd() * (q ? 1.5 : 2.5), lie = rnd(), seed = rnd(), c = Math.cos(b), s = Math.sin(b);
        let r = ROCK.foot; for (let i = 0; i < 6; i++) r = rockAt(b, heightAt(ROCK.x + c * r, ROCK.z + s * r) + 0.4);
        const d = r + size * (0.04 + 0.18 * lie), x = ROCK.x + c * d, z = ROCK.z + s * d, h = Math.max(Math.abs(x), Math.abs(z)) > 194 ? -9 : heightAt(x, z);
        if (h < -0.6 || h > 20 || pathAt(x, z) < 1.5 + size * 0.5 || Object.values(WAYS).some(w => along(w, x, z)[0] < w.half + 1.4 + size * 0.5) || solidsNear(x, z).some(o => Math.hypot(o.x - x, o.z - z) < o.r + size * 0.5 && o.r < 20)) continue;
        let low = h; for (let i = 0; i < 8; i++) low = Math.min(low, heightAt(x + Math.cos(i * TAU / 8) * size * 0.5, z + Math.sin(i * TAU / 8) * size * 0.5));
        const sunk = mix(h, low, 0.8); // on a slope it has dug itself in
        // Split off along flat planes, its edges worn round.
        const own = random(Math.floor(seed * 1e6)), planes = Array.from({ length: 11 }, (_, i) => { const t = own() * TAU, y = i < 2 ? 0.75 + own() * 0.25 : (own() - 0.45) * 1.5, l = Math.hypot(1, y); return [Math.cos(t) / l, y / l, Math.sin(t) / l, 0.36 + own() * 0.16]; }), wide = [1 + own() * 0.35, 0.8 + own() * 0.5, 0.85 + own() * 0.3], turnBy = own() * TAU, ct = Math.cos(turnBy), st = Math.sin(turnBy);
        const at = (i, j) => { const u = i / across * TAU, v = j / down * Math.PI, dx = Math.sin(v) * Math.cos(u), dy = Math.cos(v), dz = Math.sin(v) * Math.sin(u); let sum = 0; for (const [nx, ny, nz, far] of planes) { const k = (dx * nx + dy * ny + dz * nz) / far; if (k > 0) sum += k ** 14; }
          const R = Math.min(0.62, sum ** (-1 / 14)) * (1 + 0.09 * (noise(dx * 3 + seed * 40, dz * 3 + dy * 4) - 0.5) + 0.05 * (noise(dx * 9 + dy * 5, dz * 9 + seed * 70) - 0.5)) * size, X = dx * R * wide[0], Z = dz * R * wide[2]; return vec(x + X * ct - Z * st, sunk + size * (0.18 + 0.1 * lie) + dy * R * wide[1], z + X * st + Z * ct); };
        const grid = Array.from({ length: down + 1 }, (_, j) => Array.from({ length: across }, (_, i) => at(i, j))), first = whole.count, middle = vec(x, sunk + size * 0.2, z), n = vec(), e = vec();
        for (let j = 0; j <= down; j++) for (let i = 0; i < across; i++) { const p = grid[j][i]; n.subVectors(grid[Math.max(0, j - 1)][i], grid[Math.min(down, j + 1)][i]).cross(e.subVectors(grid[j][(i + across - 1) % across], grid[j][(i + 1) % across])); if (j === 0 || j === down) n.set(0, j ? -1 : 1, 0); if (n.dot(e.subVectors(p, middle)) < 0) n.negate(); whole.vertex(p, n.normalize(), 0, 0, [1.02, 1.02, 1.02]); }
        for (let j = 0; j < down; j++) for (let i = 0; i < across; i++) { const k = first + j * across + i, l = first + j * across + (i + 1) % across; whole.index.push(k, l, k + across, l, l + across, k + across); }
        addSolid(x, z, size * 0.42, -Infinity, sunk + size * 0.72);
      }
      a += (3.2 + rnd() * 7) / ROCK.foot;
    }
  }
  const inStone = (x, z) => rockDepth(x, F + 1.5, z), door = lineOf(WAYS.door, (x, z) => inStone(x, z) > 0.25 && caveWall(Math.atan2(z - Z, x - X), F + 1.5) - Math.hypot(x - X, z - Z) < 0.35);
  const passage = lineOf(WAYS.passage, (x, z) => rockDepth(x, UP + 1.5, z) > 0.2 && caveWall(Math.atan2(z - Z, x - X), UP + 1.3) - Math.hypot(x - X, z - Z) < 0.2, 0.45);
  const crawl = lineOf(WAYS.crawl, (x, z) => along(WAYS.passage, x, z)[0] > 0.98 && Math.hypot(x - GROTTO.x, z - GROTTO.z) > GROTTO.r - 0.25, 0.4);
  lip(whole, WAYS.door, door[0], 0.72, [0.85, 0.85, 0.85], 2);
  lip(whole, WAYS.passage, passage.at(-1), 0.46, [0.85, 0.85, 0.85], 7);
  const mouths = opening([piece(WAYS.door, 0, 0.5), piece(WAYS.passage, 5, 1.2, 1)]);
  const mass = new THREE.Mesh(outer.geometry(), crag(tex, mouths)), ledges = new THREE.Mesh(whole.geometry(), crag(tex));
  mass.userData.big = true; // its shade is drawn once, with that of the great trees
  for (const o of [mass, ledges]) { o.receiveShadow = true; o.matrixAutoUpdate = false; scene.add(o); }
  { // ivy hangs in curtains where a bed of stone juts out over the one below
    const rnd = random(4077), strands = [], tall = j => mix(-8, ROCK.top + 0.4, j / beds), r = (i, j) => rockAt((i % around) / around * TAU, tall(j)), wide = TAU * ROCK.foot / around, juts = (i, j) => r(i, j) - r(i, j + 1) > 0.3 && r(i, j) - r(i, j - 1) > 0.02;
    for (let i = 0; i < around; i++) for (let j = 1; tall(j) < 40; j++) {
      const pick = rnd(); if (!juts(i, j) || !juts(i + 1, j) || pick > 0.85) continue;
      const y = tall(j), n = Math.round(wide * (1.1 + rnd() * 1.8));
      for (let k = 0; k < n; k++) {
        const t = (k + rnd()) / n, R = mix(r(i, j), r(i + 1, j), t) + 0.05, a = (i + t) / around * TAU, x = ROCK.x + Math.cos(a) * R, z = ROCK.z + Math.sin(a) * R, clear = y - Math.max(0, heightAt(x, z)) - 0.25, long = Math.min(clear, 0.8 + 3.4 * rnd() ** 1.5);
        if (Math.max(Math.abs(x), Math.abs(z)) > 196 || clear < 0.8 || clear > 22 || Object.values(WAYS).some(w => along(w, x, z)[0] < w.half + 0.8)) continue;
        strands.push([vec(x, y, z), long]);
      }
    }
    hangIvy(scene, strands, big);
  }
  for (const kind of [0, 1]) { // bushes on the ledges, thinning out towards the frost
    const list = [];
    for (let tries = 0; tries < 1800 && list.length < (big ? 90 : 44); tries++) {
      const a = rnd() * TAU, y = 5 + rnd() ** 1.3 * 84, r = rockAt(a, y), back = rockAt(a, y + 1.6);
      if (r - back < 1.15 || Math.hypot(ROCK.x + Math.cos(a) * r - LEDGE.x, y - F - 3, ROCK.z + Math.sin(a) * r - LEDGE.z) < 7 || Math.abs(ROCK.x + Math.cos(a) * r) > 199) continue;
      const s = 0.8 + rnd() * 1.5, q = (r + back) / 2;
      list.push({ at: vec(ROCK.x + Math.cos(a) * q, y + 0.9, ROCK.z + Math.sin(a) * q), size: s, cards: big ? 9 : 6 }, { at: vec(ROCK.x + Math.cos(a + 0.03) * (q + 0.5), y + 0.3, ROCK.z + Math.sin(a + 0.03) * (q + 0.5)), size: s * 0.7, cards: big ? 7 : 5 });
    }
    const mesh = new THREE.Mesh(foliage(list, null, 90 + kind, kind), forest.leaves);
    mesh.receiveShadow = true; mesh.matrixAutoUpdate = false;
    scene.add(mesh);
  }

  // -- inside: everything shares the light of the same lamps
  const hall = new Nook(909, fine), ways = new Nook(910, fine), rock = new Kit(6), tubes = new Kit(7), backdrop = new Kit(8), flags = new Kit(9), props = {}, feet = []; // feet: where posts and counters meet the floor, and how wide
  hall.smokes = [];
  ways.lamps = hall.lamps;
  for (const n of [hall, ways]) { n.prop = (name, at, size = 1, spin = rnd() * TAU) => (props[name] ||= []).push({ x: at.x, y: at.y, z: at.z, ry: spin, s: size }); n.rock = rock; }
  const { timber, cloth, stone, brass, glow } = hall, lampAt = (p, power = 1, reach = true) => { if (reach) addPool(p, power); return p; };
  const hang = (at, size = 0.2, drop = 0.4, power = 1.3, colour = GOLD, pool = 0.6) => { const p = hall.lantern(at, size, drop, power, colour); if (pool) addPool(p, pool); };
  { // the cavern's wall and dome, ringed with beds of coloured stone
    const n = big ? 168 : 120, rows = big ? 44 : 32, top = CAVE.sky / 14;
    rock.sheet((u, v) => { const t = -u * TAU, q = v < 0.3 ? v / 0.3 * 0.34 : 0.34 + 0.66 * Math.sin((v - 0.3) / 0.7 * (TAU / 4 - top)), y = F - 0.35 + q * (H + 0.35), r = caveWall(t, y); return vec(X + Math.cos(t) * Math.max(r, CAVE.sky), y + (q > 0.4 ? 1.5 * (noise(Math.cos(t) * 5 + 3, Math.sin(t) * 5 + r * 0.5) - 0.5) : 0), Z + Math.sin(t) * Math.max(r, CAVE.sky)); }, n, rows, WALL, { uv: [22, 9], tile: 1,
      trim: (u, v) => { const t = -u * TAU, y = v * 30, k = noise(Math.cos(t) * 2 + 1, y * 0.5 + Math.sin(t) * 2), b = 0.72 + 0.6 * noise(Math.cos(t) * 5, Math.sin(t) * 5 + y); return [WALL[0] * b * (k > 0.6 ? 1.12 : 1), WALL[1] * b * (k > 0.6 ? 0.86 : 1), WALL[2] * b * (k < 0.36 ? 1.25 : k > 0.6 ? 0.72 : 1)]; } });
    rock.sheet((u, v) => { const t = -u * TAU, r = CAVE.sky * (1 + 0.16 * noise(Math.cos(t) * 3, Math.sin(t) * 3 + v * 3)) + 3.4 * (1 - Math.min(1, v * 4.5)) ** 2; return vec(X + Math.cos(t) * r, F + H - 1.1 + v * 9.5, Z + Math.sin(t) * r); }, 32, 14, [1.7, 1.6, 1.5], { uv: [4, 3], tile: 1 });
    rock.sheet((u, v) => { const t = -u * TAU, r = mix(0.05, 1, v) * (oval(t) + 1.6); return vec(X + Math.cos(t) * r, F - 0.01, Z + Math.sin(t) * r); }, big ? 90 : 60, 12, [1.25, 1.08, 0.92], { uv: [9, 4], tile: 1 });
  }
  { // stone that has dripped for a hundred thousand years
    for (let k = 0; k < (big ? 74 : 42); k++) {
      const t = rnd() * TAU, q = 0.27 + Math.sqrt(rnd()) * 0.63, r = oval(t) * q, x = X + Math.cos(t) * r, z = Z + Math.sin(t) * r, top = F + H * (0.34 + 0.66 * Math.sqrt(Math.max(0, 1 - q * q))) + 0.7, long = (0.8 + rnd() ** 2 * 4.2) * (q > 0.5 ? 1 : 0.7);
      for (let i = 0; i < 2 + rnd() * 2; i++) { const a = rnd() * TAU, o = i ? 0.3 + rnd() * 0.5 : 0, l = long * (i ? 0.3 + rnd() * 0.4 : 1), w = 0.12 + l * 0.085; rock.pole(Array.from({ length: 6 }, (_, j) => vec(x + Math.cos(a) * o, top - l * j / 5, z + Math.sin(a) * o)), [1.7, 1, 0.72, 0.5, 0.26, 0.02].map((s, j) => w * s * (0.85 + 0.3 * noise(j * 1.7 + k, i))), 8, hall.tone([1.5, 1.3, 1.1], 0.4), { grain: 0.4 }); }
    }
    for (const t of [0.52, 0.8, 1.24, 2.05, 2.42, 3.02, 5.72, 5.9]) { const g = 0.7 + rnd() * 0.5, p = spot(t, g); for (let i = 0; i < 3; i++) { const l = (0.7 + rnd() * 1.7) * (i ? 0.6 : 1), a = rnd() * TAU, o = i * 0.35; rock.pole([0, 0.3, 0.62, 0.86, 1].map(h => vec(p.x + Math.cos(a) * o, F - 0.1 + l * h, p.z + Math.sin(a) * o)), [0.34, 0.24, 0.17, 0.1, 0.015].map(w => w * (0.7 + l * 0.35)), 9, hall.tone([1.5, 1.3, 1.1], 0.3), { grain: 0.4 }); } addSolid(p.x, p.z, 0.55, F - 1, F + 1.8); }
  }

  // The pool under the open sky, and the great crystal in it.
  const P = vec(POOL.x, F, POOL.z), ringAt = (a, r, h = 0) => vec(P.x + Math.cos(a) * r, F + h, P.z + Math.sin(a) * r);
  for (let k = 0; k < 26; k++) { // the kerb, stone by stone
    const a0 = k / 26 * TAU + 0.0025, a1 = a0 + TAU / 26 - 0.005, h = 0.4 + rnd() * 0.05, c = hall.tone([2.0, 1.9, 1.85], 0.4), [i, o] = [POOL.r - 0.1, POOL.rim], e = 0.028, u = e / o, g = h - e;
    const top = [[a1 - u, i + e], [a1 - u, o - e], [a0 + u, o - e], [a0 + u, i + e]].map(([a, r]) => ringAt(a, r, h)), low = [[a1, i], [a1, o], [a0, o], [a0, i]].map(([a, r]) => ringAt(a, r, g)), foot = [[a1, i, -0.5], [a1, o, 0], [a0, o, 0], [a0, i, -0.5]].map(p => ringAt(...p));
    rock.quad(...top, [0, 0, 1, 1], c);
    for (let q = 0; q < 4; q++) { // its worn edges and its sides
      const w = (q + 1) % 4, long = q % 2, light = q === 1 ? 0.85 : q === 3 ? 0.7 : 0.4;
      rock.quad(low[q], low[w], top[w], top[q], long ? [0, 0.93, 1, 1] : [0, 0.93, 0.5, 1], dim(c, 1.12));
      rock.quad(foot[q], foot[w], low[w], low[q], long ? [0, 0, 1, 1] : [0, 0, 0.5, 1], dim(c, light), [0.6, 0.6, 1, 1]);
    }
    { const b0 = a0 - 0.01, b1 = a1 + 0.01, d = g - 0.03, dark = [0.5, 0.45, 0.4]; // mortar between them
      rock.quad(ringAt(b1, i + 0.03, d), ringAt(b1, o - 0.03, d), ringAt(b0, o - 0.03, d), ringAt(b0, i + 0.03, d), [0, 0, 1, 1], dark);
      rock.quad(ringAt(b1, o - 0.03, 0), ringAt(b0, o - 0.03, 0), ringAt(b0, o - 0.03, d), ringAt(b1, o - 0.03, d), [0, 0, 1, 1], dark); }
  }
  addSolid(P.x, P.z, POOL.rim, F - 1, F + 0.9);
  const worn = random(80);
  for (let ring = 0; ring < 3; ring++) for (let k = 0, n = 30 + ring * 6; k < n; k++) { const r = POOL.rim + 0.06 + ring * 0.82, a0 = (k + ring * 0.5) / n * TAU, a1 = a0 + TAU / n - 0.05 / r, h = 0.012 + rnd() * 0.02; flagstone(rock, [ringAt(a1, r, h), ringAt(a1, r + 0.77, h), ringAt(a0, r + 0.77, h), ringAt(a0, r, h)].map(p => p.add(vec((worn() - 0.5) * 0.06, 0, (worn() - 0.5) * 0.06))), F + h + 0.004, hall.tone([2.0, 1.95, 1.86], 0.5), worn); }
  crystals(hall, ringAt(0, 0, -0.1), vec(0.06, 1, 0.04), 3.1, CYAN, big ? 13 : 9);
  for (const [a, r, s, c] of [[0.8, 1.9, 0.8, VIOLET], [2.6, 2.2, 0.65, CYAN], [4.2, 1.8, 0.9, [0.5, 0.75, 1]], [5.4, 2.5, 0.5, VIOLET]]) crystals(hall, ringAt(a, r, -0.1), vec(Math.cos(a) * 0.35, 1, Math.sin(a) * 0.35), s, c, 6);
  for (const a of [0.3, 1.5, 2.9, 4.4, 5.8]) hall.shine(ringAt(a, 2.6, 0.55), 0.22, [0.45, 0.95, 1], false);
  addPool(ringAt(0, 0, 2), 1.6);
  for (let k = 0; k < 9; k++) { const a = k * 0.72 + rnd() * 0.3; for (let i = 0; i < 3; i++) mushroom(hall, ringAt(a + i * 0.07, POOL.r - 0.35 - rnd() * 0.3, 0.02), 0.12 + rnd() * 0.2, k % 3 ? CYAN : VIOLET, (rnd() - 0.5) * 0.3); }

  // Fires on brackets high up, and the glow of them on the dome.
  for (let k = 0; k < 7; k++) { const t = 0.35 + k * TAU / 7; hall.shine(vec(X + Math.cos(t) * oval(t) * 0.6, F + 9.5, Z + Math.sin(t) * oval(t) * 0.6), 2.6, k % 3 === 1 ? [0.75, 0.55, 1] : [1, 0.6, 0.34], false); }

  // Crystals in the walls, which light what no lamp reaches.
  for (const [t, y, s, c] of [[0.62, 6.4, 1.5, VIOLET], [1.2, 5.2, 1.25, CYAN], [1.75, 7.2, 1.7, CYAN], [2.35, 5.6, 1.3, VIOLET], [2.95, 7, 1.4, CYAN], [3.55, 8.6, 1.3, VIOLET], [4.2, 9.2, 1.6, CYAN], [4.9, 9, 1.5, VIOLET], [5.5, 8.4, 1.4, CYAN], [0, 8.2, 1.7, VIOLET]]) {
    const r = caveWall(t, F + y) + 0.1, at = vec(X + Math.cos(t) * r, F + y, Z + Math.sin(t) * r); crystals(hall, at, vec(-Math.cos(t), 0.25 - (y > 7 ? 0.7 : 0), -Math.sin(t)).normalize(), s, c, big ? 9 : 6);
  }

  // -- the gallery along the north wall, its stair, and the posts that carry both
  const wallTo = (t, g, y) => { const p = spot(t, g); return vec(p.x, y, p.z); }, inward = t => vec(-Math.cos(t), 0, -Math.sin(t));
  const boards = Math.round((GALLERY.to - GALLERY.from) * 17 / 0.3);
  for (let k = 0; k < boards; k++) { const a = mix(GALLERY.from, GALLERY.to, k / boards), b = mix(GALLERY.from, GALLERY.to, (k + 0.94) / boards); timber.plank(wallTo(a, -1.1, UP), wallTo(b, -1.1, UP), wallTo(b, GALLERY.wide, UP), wallTo(a, GALLERY.wide, UP), 0.07, hall.tone(OAK, 0.35)); }
  const edge = (g, h, r, colour, from = GALLERY.from, to = GALLERY.to, up = () => UP) => timber.pole(Array.from({ length: 31 }, (_, i) => { const t = mix(from, to, i / 30); return wallTo(t, g, up(t) + h); }), r, 7, colour);
  edge(GALLERY.wide - 0.1, -0.2, 0.14, DARK); edge(0.7, -0.2, 0.12, DARK);
  edge(GALLERY.wide - 0.08, 1.02, 0.05, PALE); edge(GALLERY.wide - 0.08, 0.55, 0.022, OAK); edge(GALLERY.wide - 0.08, 0.3, 0.022, OAK);
  const gap = GALLERY.to - GALLERY.from, bays = 11;
  for (let k = 0; k <= bays; k++) {
    const t = GALLERY.from + gap * k / bays, foot = wallTo(t, GALLERY.wide - 0.1, F), n = inward(t), side = vec(-n.z, 0, n.x);
    timber.pole([foot, foot.clone().setY(UP + 1.12)], [0.17, 0.12], 9, hall.tone(POST));
    timber.pole([foot.clone().setY(F), foot.clone().setY(F + 0.3)], 0.23, 9, DARK);
    feet.push([foot.x, F, foot.z, 0.55]);
    timber.beam(wallTo(t, -0.6, UP - 0.2), wallTo(t, GALLERY.wide + 0.25, UP - 0.2), 0.2, 0.22, DARK);
    timber.pole([wallTo(t, 0.2, F + 2.7), wallTo(t, 1.3, UP - 0.35)], 0.09, 7, OAK);
    for (const s of [-1, 1]) timber.pole([0, 0.35, 0.7, 1].map(q => foot.clone().setY(UP - 1.15 + 0.95 * Math.sin(q * TAU / 4)).addScaledVector(side, s * (1 - Math.cos(q * TAU / 4)) * 0.9)), 0.065, 6, OAK);
    addSolid(foot.x, foot.z, 0.2, F - 1, UP - 0.4);
    if (k < bays) for (let i = 1; i < 6; i++) { const q = t + gap / bays * i / 6; timber.pole([wallTo(q, GALLERY.wide - 0.08, UP), wallTo(q, GALLERY.wide - 0.08, UP + 1.0)], 0.024, 5, OAK); }
    if (k % 2) hang(foot.clone().setY(UP - 0.3).addScaledVector(n, 0.3), 0.2, 0.35, 1.5);
    else if (k > 0 && k < bays) { // a long banner from the rail
      const o = foot.clone().addScaledVector(n, 0.42);
      pennant(flags, [1, 3, 2, 0][k / 2 % 4 | 0], (u, v) => o.clone().setY(UP + 1.02 - v * 2.35).addScaledVector(side, (0.5 - u) * 0.8).addScaledVector(n, 0.05 * Math.sin(v * 5 + u * 3) * v));
      timber.pole([-1, 1].map(q => o.clone().setY(UP + 1.03).addScaledVector(side, q * 0.47)), 0.026, 7, OAK);
      for (const q of [-0.3, 0.3]) timber.pole([o.clone().setY(UP + 1.03).addScaledVector(side, q), foot.clone().setY(UP + 1.03).addScaledVector(side, q)], 0.016, 5, DARK);
    }
  }
  for (let i = 0; i < STAIR.steps; i++) {
    const a = mix(STAIR.from, STAIR.to, i / STAIR.steps), b = mix(STAIR.from, STAIR.to, (i + 1.12) / STAIR.steps), h = F + (UP - F) * (i + 1) / STAIR.steps;
    timber.plank(wallTo(a, -0.7, h), wallTo(b, -0.7, h), wallTo(b, STAIR.out, h), wallTo(a, STAIR.out, h), 0.075, hall.tone(OAK, 0.3));
    timber.quad(wallTo(a, STAIR.out - 0.04, h - 0.2), wallTo(a, -0.7, h - 0.2), wallTo(a, -0.7, h - 0.07), wallTo(a, STAIR.out - 0.04, h - 0.07), [0, 0, 2, 0.14], DARK, [0.5, 0.5, 0.7, 0.7]);
    if (i % 2 === 0) timber.pole([wallTo(a + 0.01, STAIR.out - 0.08, h), wallTo(a + 0.01, STAIR.out - 0.08, h + 1.0)], 0.032, 6, POST);
  }
  const rising = t => F + (UP - F) * clamp((t - STAIR.from) / (STAIR.to - STAIR.from));
  edge(STAIR.out - 0.08, 1.1, 0.05, PALE, STAIR.from, STAIR.to, rising); edge(STAIR.out - 0.02, -0.12, 0.13, DARK, STAIR.from, STAIR.to, rising); edge(0.1, -0.12, 0.13, DARK, STAIR.from, STAIR.to, rising);
  { const p = wallTo(STAIR.from, STAIR.out - 0.08, F); timber.pole([p, p.clone().setY(F + 1.45)], [0.14, 0.1], 9, POST); hall.shine(p.clone().setY(F + 1.62), 1.2); turn(glow, p.clone().setY(F + 1.45), [[0.05, 0], [0.11, 0.08], [0.1, 0.24], [0.03, 0.32]], 10, GOLD); addSolid(p.x, p.z, 0.15, F - 1, F + 1.6); addPool(p.clone().setY(F + 1.7), 0.7); }
  for (const t of [4.0, 4.75, 5.3]) { const p = wallTo(t, 0.62, UP), a = Math.atan2(-Math.cos(t), -Math.sin(t)); hall.place(new THREE.Matrix4().makeRotationY(a).setPosition(p)); for (let k = 0; k < 3; k++) timber.beam(vec(-0.9, 0.44, -0.14 + k * 0.14), vec(0.9, 0.44, -0.14 + k * 0.14), 0.125, 0.05, PALE); for (const s of [-0.7, 0.7]) timber.beam(vec(s, 0, 0), vec(s, 0.41, 0), 0.08, 0.36, DARK); hall.place(new THREE.Matrix4()); addSolid(p.x, p.z, 0.3, UP - 0.5, UP + 0.9); }

  // -- the market under the gallery
  const inPlace = (t, g, y, build) => { const p = spot(t, g), a = Math.atan2(-Math.cos(t), -Math.sin(t)), m = new THREE.Matrix4().makeRotationY(a).setPosition(p.x, y, p.z); hall.place(m); build(a, m); hall.place(new THREE.Matrix4()); };
  const stalls = [[4.09, 'Clay & Fire', 'pots', OCHRE], [4.35, 'Ember Spice', 'spice', RUST], [4.63, 'Living Light', 'gems', TEAL], [4.91, 'Loom & Thread', 'cloth', PLUM], [5.17, 'Lamp Makers', 'lamps', OCHRE]];
  for (const [t, name, kind, stripe] of stalls) inPlace(t, 1.75, F, a => {
    const w = 1.25, world = p => timber.world(p), solid = (x, z, r, h = 1.3) => { const p = world(vec(x, 0, z)); addSolid(p.x, p.z, r, F - 1, F + h); };
    for (let k = 0; k < 9; k++) timber.beam(vec(-w + (k + 0.5) / 9 * 2 * w, 0.03, 0.5), vec(-w + (k + 0.5) / 9 * 2 * w, 0.84, 0.5), 0.04, 2 * w / 9 - 0.012, hall.tone(OAK, 0.3));
    timber.plank(vec(-w - 0.08, 0.92, 0.62), vec(w + 0.08, 0.92, 0.62), vec(w + 0.08, 0.92, -0.12), vec(-w - 0.08, 0.92, -0.12), 0.07, PALE);
    cloth.sheet((u, v) => vec((u - 0.5) * 2 * (w + 0.02), 0.935 - Math.max(0, v - 0.55) * 1.05 - (v > 0.97 ? 0.05 * Math.abs(Math.sin(u * TAU * 5)) : 0), 0.1 + Math.min(v, 0.55) / 0.55 * 0.535 + Math.max(0, v - 0.55) * 0.05 * Math.sin(u * 40)), 45, 18, stripe, { pattern: (u, v) => { const i = Math.floor(u * 45) % 9; return v > 0.94 ? CREAM : v > 0.83 && v < 0.88 ? dim(stripe, 0.5) : i === 4 ? CREAM : i === 2 || i === 6 ? dim(stripe, 0.55) : null; } });
    { const p = world(vec(0, 0, 0.25)); addBox(p.x, p.z, w + 0.08, 0.36, -a, F - 1, F + 1.3); }
    for (const x of [-1, -0.33, 0.33, 1]) { const p = world(vec(x, 0, 0.3)); feet.push([p.x, F, p.z, 0.95]); }
    for (const s of [-1, 1]) { timber.pole([vec(s * (w + 0.12), 0, 0.72), vec(s * (w + 0.12), 2.32, 0.72)], 0.05, 7, POST); timber.pole([vec(s * (w + 0.12), 0, -1.35), vec(s * (w + 0.12), 2.75, -1.35)], 0.05, 7, POST); solid(s * (w + 0.12), 0.72, 0.09); }
    fungusRoof(hall, 2 * w + 0.5, [-1.42, 2.72], [1.06, 2.3], stripe);
    shopSign(hall, vec(0, 2.0, 0.86), vec(1, 0, 0), name, { high: 0.165, hang: 0.12 });
    hang(vec(-w + 0.3, 2.35, 0.35), 0.13, 0.1, 1.1, GOLD, 0.35); hang(vec(w - 0.3, 2.35, 0.35), 0.13, 0.1, 1.1, GOLD, 0.35);
    for (const h of [0.6, 1.1, 1.6]) timber.plank(vec(-w, h, -1.28), vec(w, h, -1.28), vec(w, h, -1.62), vec(-w, h, -1.62), 0.04, OAK);
    for (const x of [-w, 0, w]) timber.beam(vec(x, 0, -1.6), vec(x, 1.95, -1.6), 0.06, 0.06, DARK);
    if (kind === 'pots') {
      for (const [n, x, z, s] of [['ceramic_vase_01', -0.9, 0.12, 0.9], ['jug_01', -0.45, 0.22, 1], ['brass_vase_03', 0.05, 0.08, 1], ['brass_pot_01', 0.55, 0.2, 1], ['wooden_bowl_02', 0.98, 0.25, 1]]) hall.prop(n, world(vec(x, 0.94, z)), s);
      for (const h of [0.6, 1.1, 1.6]) for (let x = -1.05; x < 1.1; x += 0.3) { const s = 0.75 + rnd() * 0.45; ware(stone, vec(x + rnd() * 0.05, h, -1.45), [[[0.06, 0], [0.1, 0.07], [0.105, 0.13], [0.05, 0.21], [0.045, 0.25], [0.065, 0.27]], [[0.05, 0], [0.085, 0.05], [0.115, 0.14], [0.1, 0.2], [0.06, 0.225], [0.072, 0.245]], [[0.055, 0], [0.07, 0.03], [0.075, 0.17], [0.05, 0.24], [0.028, 0.29], [0.042, 0.33]]][Math.floor(x * 10 + h * 8 + 20) % 3].map(([r, y]) => [r * s, y * s]), big ? 24 : 18, [[0.5, 0.2, 0.09], [0.07, 0.24, 0.28], [0.62, 0.5, 0.34], [0.26, 0.1, 0.06]][Math.floor(rnd() * 4)], 1 + Math.floor(x * 5 + h * 11 + 20) % 3); }
      for (const [x, s] of [[w + 0.55, 1.5], [w + 0.5, 0.95]]) ware(stone, vec(x, 0, s === 1.5 ? 0.1 : 0.7), [[0.13, 0], [0.24, 0.16], [0.26, 0.32], [0.13, 0.52], [0.12, 0.6], [0.17, 0.64], [0.12, 0.62]].map(([r, y]) => [r * s, y * s]), big ? 36 : 26, s === 1.5 ? [0.08, 0.25, 0.28] : [0.5, 0.2, 0.1], s === 1.5 ? 1 : 2);
    } else if (kind === 'spice') {
      const hues = [[0.62, 0.2, 0.025], [0.46, 0.05, 0.02], [0.68, 0.36, 0.03], [0.24, 0.11, 0.045], [0.26, 0.25, 0.06], [0.42, 0.04, 0.05]];
      hues.forEach((c, k) => { const x = -1.02 + k * 0.41, z = 0.08 + (k % 2) * 0.2; turn(timber, vec(x, 0.94, z), [[0.1, 0], [0.165, 0.09], [0.15, 0.09]], 14, OAK); ware(stone, vec(x, 1.02, z), [[0.152, 0], [0.12, 0.045], [0.066, 0.108], [0.022, 0.146], [0.003, 0.152]], 20, dim(c, 0.8), POWDER); });
      for (const h of [0.6, 1.1, 1.6]) for (let x = -1.1; x < 1.12; x += 0.17) { ware(stone, vec(x, h, -1.45), [[0.05, 0], [0.06, 0.02], [0.06, 0.13], [0.045, 0.158], [0.038, 0.17]], 14, dim(hues[Math.floor(rnd() * 6)], 0.6), GLAZED); turn(timber, vec(x, h + 0.168, -1.45), [[0.04, 0], [0.043, 0.012], [0.038, 0.026], [0.002, 0.03]], 10, PALE); }
      for (const [x, z, c] of [[w + 0.45, 0.35, hues[2]], [w + 0.5, -0.3, hues[1]]]) { turn(cloth, vec(x, 0, z), [[0.2, 0], [0.27, 0.12], [0.25, 0.4], [0.27, 0.5], [0.22, 0.46]], 14, [0.62, 0.48, 0.3], { tile: 0.4 }); ware(stone, vec(x, 0.42, z), [[0.23, 0], [0.17, 0.05], [0.08, 0.105], [0.003, 0.125]], 20, dim(c, 0.8), POWDER); }
      for (let k = 0; k < 7; k++) { const x = -1.0 + k * 0.33; timber.pole([vec(x, 2.3, 0.05), vec(x, 1.95, 0.05)], 0.01, 4, DARK); turn(stone, vec(x, 1.68, 0.05), [[0.002, 0], [0.045, 0.06], [0.05, 0.2], [0.012, 0.28]], 8, k % 2 ? [0.6, 0.08, 0.04] : [0.75, 0.7, 0.5]); }
    } else if (kind === 'gems') {
      [CYAN, VIOLET, ROSE, GOLD, CYAN, [0.4, 1, 0.5]].forEach((c, k) => { const x = -1.0 + k * 0.4; turn(timber, vec(x, 0.93, 0.14 + (k % 2) * 0.14), [[0.12, 0], [0.12, 0.03], [0.05, 0.05]], 12, DARK); crystals(hall, vec(x, 0.98, 0.14 + (k % 2) * 0.14), vec((rnd() - 0.5) * 0.4, 1, 0), 0.24 + rnd() * 0.14, c, 5); });
      for (const h of [0.6, 1.1, 1.6]) for (let x = -1.0; x < 1.1; x += 0.42) crystals(hall, vec(x, h + 0.02, -1.45), vec((rnd() - 0.5) * 0.4, 1, 0.1), 0.18 + rnd() * 0.13, [CYAN, VIOLET, ROSE, [0.4, 1, 0.5]][Math.floor(rnd() * 4)], 4);
    } else if (kind === 'cloth') {
      for (let k = 0; k < 8; k++) { const c = [RUST, TEAL, OCHRE, PLUM, CREAM, [0.1, 0.22, 0.12]][k % 6], y = 0.99 + (k > 4 ? 0.11 : 0), z = 0.0 + (k % 5) * 0.115 + (k > 4 ? 0.055 : 0); cloth.pole([vec(-0.75, y, z), vec(0.35, y, z)], 0.057, 10, c); }
      for (let k = 0; k < 5; k++) { const c = [PLUM, OCHRE, TEAL, RUST, CREAM][k], x = -1.0 + k * 0.5; cloth.sheet((u, v) => vec(x + (u - 0.5) * 0.44, 2.45 - v * (1.3 + 0.2 * (k % 2)), -1.22 + 0.03 * Math.sin(u * 19 + v * 3)), 10, 28, c, { pattern: (u, v) => (v > 0.86 && v < 0.92 ? CREAM : Math.floor(v * 14) % 4 === 0 && v > 0.4 ? dim(c, 1.6) : Math.floor(v * 28) % 8 === 2 && v > 0.4 ? CREAM : null) }); }
      hall.prop('spinning_wheel_01', world(vec(w + 0.75, 0, -0.1)), 1, a - 0.6); solid(w + 0.75, -0.1, 0.45);
      hall.prop('wicker_basket_01', world(vec(0.85, 0.94, 0.2)), 0.8);
    } else {
      [ROSE, GOLD, CYAN, GOLD, VIOLET, GOLD, ROSE].forEach((c, k) => hang(vec(-1.05 + k * 0.35, 2.5, -0.35 - (k % 2) * 0.35), 0.1 + (k % 3) * 0.025, 0.1 + (k % 3) * 0.2, 0.5, c, 0));
      for (let k = 0; k < 6; k++) { const x = -1.0 + k * 0.4, s = 0.8 + (k % 3) * 0.2; turn(brass, vec(x, 0.94, 0.15 + (k % 2) * 0.12), [[0.06, 0], [0.065, 0.02], [0.02, 0.05], [0.05, 0.08], [0.055, 0.1]].map(([r, y]) => [r * s, y * s]), 12, BRASS); turn(glow, vec(x, 0.94 + 0.1 * s, 0.15 + (k % 2) * 0.12), [[0.05, 0], [0.065, 0.08], [0.02, 0.17], [0.002, 0.18]].map(([r, y]) => [r * s, y * s]), 10, [GOLD, ROSE, CYAN][k % 3]); }
      hall.prop('wooden_lantern_01', world(vec(w + 0.5, 0, 0.45)), 1.1);
      for (const h of [0.6, 1.1, 1.6]) for (let x = -1.0; x < 1.1; x += 0.36) turn(brass, vec(x, h, -1.45), [[0.05, 0], [0.09, 0.04], [0.095, 0.1], [0.04, 0.16], [0.05, 0.21], [0.03, 0.22]], 12, rnd() < 0.5 ? BRASS : [0.8, 0.38, 0.2]);
    }
    const p = world(vec(0.1, 0, -0.55)); posts[name] = { x: p.x, y: F, z: p.z, yaw: a };
  });

  // -- coffee on the south side
  const seats = [];
  const sit = (x, z, y, list, how) => cafeTable(hall, vec(x, y, z), list, how);
  inPlace(1.62, 2.0, F, a => cafe(hall, { name: 'The Deep Cup', stripe: TEAL, angle: a, menu: ['Cave dark', 'Crystal ice', 'Honey & cream', 'Miner’s milk'] }));
  for (const [t, g, l] of [[1.98, 4.0, [0.5, 2.7, 4.6]], [1.28, 4.4, [0.9, 3.9]], [2.28, 2.9, [1.6, 4.4]]]) { const p = spot(t, g); seats.push(...sit(p.x, p.z, F, l)); }

  // -- the cantina: a wooden floor two steps up, tables, a long bar, and the stage against the back wall
  const { from, half, rise, stage } = CANTINA, K = F + rise, S = F + stage.rise, reachAt = z => { let x = 21; while (x > 2 && oval(Math.atan2(z, x)) + 1.2 < Math.hypot(x, z)) x -= 0.1; return x; };
  for (let z = -half; z < half - 0.01; z += 0.3) { const e = Math.min(reachAt(z), reachAt(z + 0.3)); for (let x = from; x < e; x += 3.1) timber.plank(vec(X + x, K, Z + z + 0.294), vec(X + Math.min(e, x + 3.08), K, Z + z + 0.294), vec(X + Math.min(e, x + 3.08), K, Z + z), vec(X + x, K, Z + z), 0.05, hall.tone(OAK, 0.38)); }
  for (const [x, h] of [[from, K], [from - 0.34, F + rise / 2]]) { timber.beam(vec(X + x + 0.02, h - 0.09, Z - half), vec(X + x + 0.02, h - 0.09, Z + half), 0.05, 0.19, DARK); if (h < K) timber.plank(vec(X + from, h, Z + half), vec(X + from, h, Z - half), vec(X + x, h, Z - half), vec(X + x, h, Z + half), 0.05, OAK); }
  for (const s of [-1, 1]) timber.beam(vec(X + from, K - 0.17, Z + s * half), vec(X + reachAt(s * half), K - 0.17, Z + s * half), 0.06, 0.34, DARK);
  { // four carved posts and a beam with the name, where one steps up
    for (const z of [-7.4, -2.6, 2.6, 7.4]) { timber.pole([vec(X + from + 0.2, F, Z + z), vec(X + from + 0.2, F + 4.1, Z + z)], [0.2, 0.15], 10, POST); for (const h of [0.7, 3.5]) turn(brass, vec(X + from + 0.2, F + h, Z + z), [[0.2, -0.05], [0.25, 0], [0.2, 0.05]], 20, BRASS); addSolid(X + from + 0.2, Z + z, 0.24, F - 1, F + 4); hang(vec(X + from - 0.15, F + 3.9, Z + z), 0.2, 0.35, 1.6); }
    timber.beam(vec(X + from + 0.2, F + 4.2, Z - 7.9), vec(X + from + 0.2, F + 4.2, Z + 7.9), 0.24, 0.24, OAK);
    shopSign(hall, vec(X + from + 0.1, F + 3.95, Z), vec(0, 0, 1), 'The Singing Stone', { high: 0.36, back: 'Emberdeep Market' });
    for (const [a, b] of [[-7.4, -2.6], [2.6, 7.4]]) cloth.sheet((u, v) => vec(X + from + 0.2 + 0.03 * Math.sin(u * 30), F + 4.08 - v * (0.35 + 0.42 * (2 * u - 1) ** 2), Z + mix(a, b, u)), 40, 7, RUST, { pattern: (u, v) => (v > 0.86 ? OCHRE : null) });
  }
  { // the stage: a half round of boards, a painted cloth behind it, lights along its edge
    const x0 = X + stage.from, w = stage.half;
    for (let z = -w; z < w - 0.01; z += 0.25) { const e = Math.min(reachAt(z), reachAt(z + 0.25)); timber.plank(vec(x0, S, Z + z + 0.245), vec(X + e, S, Z + z + 0.245), vec(X + e, S, Z + z), vec(x0, S, Z + z), 0.05, hall.tone([1.35, 0.8, 0.5], 0.25)); }
    timber.beam(vec(x0 + 0.02, (S + K) / 2 - 0.03, Z - w), vec(x0 + 0.02, (S + K) / 2 - 0.03, Z + w), 0.05, S - K, DARK);
    for (const s of [-1, 1]) timber.beam(vec(x0, (S + K) / 2 - 0.03, Z + s * w), vec(X + reachAt(w), (S + K) / 2 - 0.03, Z + s * w), 0.05, S - K, DARK);
    for (let k = 0; k < 9; k++) { const z = Z - w + 0.4 + k * (w * 2 - 0.8) / 8; turn(brass, vec(x0 + 0.16, S, z), [[0.075, 0], [0.085, 0.05], [0.03, 0.05]], 10, BRASS); turn(glow, vec(x0 + 0.16, S + 0.04, z), [[0.06, 0], [0.05, 0.05], [0.004, 0.09]], 9, GOLD); if (k % 2 === 0) hall.shine(vec(x0 + 0.35, S + 0.35, z), 0.8, GOLD, false); }
    const wide = 3.7, bx = X + reachAt(3.4) - 0.9;
    for (const s of [-1, 1]) { timber.pole([vec(bx, S, Z + s * (wide + 0.25)), vec(bx, S + 3.9, Z + s * (wide + 0.25))], [0.13, 0.1], 9, POST); addSolid(bx, Z + s * (wide + 0.25), 0.18, F - 1, F + 5); cloth.sheet((u, v) => vec(bx - 0.12 + 0.07 * Math.sin(u * 26), S + 3.75 - v * 3.7, Z + s * (wide + 0.1 - u * mix(1.1, v < 0.6 ? 0.5 : 0.75, smooth(0, 0.6, v)))), 24, 16, RUST, { pattern: (u, v) => (v > 0.95 || u > 0.94 ? OCHRE : null) }); }
    timber.pole([vec(bx, S + 3.8, Z - wide - 0.5), vec(bx, S + 3.8, Z + wide + 0.5)], 0.07, 7, OAK);
    backdrop.sheet((u, v) => vec(bx + 0.12 + 0.03 * Math.sin(u * 20), S + 3.75 - v * 3.7, Z + (u - 0.5) * 2 * wide), 60, 4, [1, 1, 1], { uv: [1, 1], tile: 1 });
    for (const z of [-2.2, 0, 2.2]) hang(vec(x0 + 1.0, S + 4.6, Z + z), 0.22, 0.5, 2.2, [1, 0.7, 0.42], 1.0);
    hall.shine(vec(x0 + 1.4, S + 2.5, Z), 1.6, [1, 0.62, 0.4], false);
  }
  { // the bar, along the south-eastern wall
    inPlace(0.76, 2.35, K, a => {
      const w = 2.5, world = p => timber.world(p);
      for (let k = 0; k < 17; k++) timber.beam(vec(-w + (k + 0.5) / 17 * 2 * w, 0.03, 0.3), vec(-w + (k + 0.5) / 17 * 2 * w, 1.02, 0.3), 0.05, 2 * w / 17 - 0.012, hall.tone(k % 4 ? DARK : OAK, 0.3));
      timber.plank(vec(-w - 0.12, 1.11, 0.5), vec(w + 0.12, 1.11, 0.5), vec(w + 0.12, 1.11, -0.15), vec(-w - 0.12, 1.11, -0.15), 0.09, [1.5, 0.95, 0.6]);
      brass.pole([vec(-w, 0.2, 0.5), vec(w, 0.2, 0.5)], 0.024, 7, BRASS);
      const c = world(vec(0, 0, 0.15)); addBox(c.x, c.z, w + 0.12, 0.34, -a, F - 1, F + 1.8);
      for (const h of [0.5, 1.0, 1.5, 2.0]) timber.plank(vec(-w, h, -1.35), vec(w, h, -1.35), vec(w, h, -1.68), vec(-w, h, -1.68), 0.045, OAK);
      for (const x of [-w, -w / 3, w / 3, w]) timber.beam(vec(x, 0, -1.6), vec(x, 2.35, -1.6), 0.07, 0.12, DARK);
      for (const h of [1.0, 1.5, 2.0]) for (let x = -w + 0.12; x < w - 0.05; x += 0.13) { if (rnd() < 0.12) continue; const s = 0.85 + rnd() * 0.35, c = [[0.1, 0.32, 0.16], [0.5, 0.2, 0.05], [0.08, 0.2, 0.36], [0.5, 0.42, 0.3], [0.42, 0.05, 0.08]][Math.floor(rnd() * 5)]; turn(brass, vec(x, h, -1.5), [[0.036, 0], [0.042, 0.02], [0.042, 0.15], [0.014, 0.21], [0.014, 0.28], [0.02, 0.29], [0.002, 0.3]].map(([r, y]) => [r * s, y * s]), 9, dim(c, 1.5)); }
      for (let k = 0; k < 4; k++) { const p = world(vec(-w + 0.55 + k * 1.25, 0, -1.5)); hall.prop('wine_barrel_01', p, 0.62, rnd() * TAU); }
      for (let k = 0; k < 5; k++) { const x = -1.9 + k * 0.95, p = world(vec(x, 0, 0.98)); hall.prop('wooden_stool_01', p, 1.15); addSolid(p.x, p.z, 0.2, F - 1, F + 1.4); turn(brass, vec(x + 0.1, 1.11, 0.28), [[0.03, 0], [0.036, 0.02], [0.04, 0.11], [0.033, 0.11]], 10, k % 2 ? BRASS : [0.8, 0.4, 0.22]); }
      shopSign(hall, vec(0, 2.6, 0.2), vec(1, 0, 0), 'Cantina', { high: 0.3 });
      for (const x of [-1.9, 1.9]) hang(vec(x, 2.95, 0.35), 0.15, 0.25, 1.3, GOLD, 0.5);
      const q = world(vec(0.4, 0, -0.62)); posts.bar = { x: q.x, y: K, z: q.z, yaw: a };
      const g = world(vec(-1.9 + 0.95, 0, 0.98)); posts.barGuest = { x: g.x, y: K, z: g.z, yaw: a + Math.PI };
    });
  }
  const crowd = [];
  for (const [x, z, l] of [[10.6, -5.6, [3.6, 5.4, 0.9]], [11, -1.7, [4.1, 5.5]], [10.7, 2.0, [3.9, 5.6]], [9.3, -9.2, [3.2, 5.2, 1.3]], [12.4, -8.6, [4.4, 0.4]]]) crowd.push(...sit(X + x, Z + z, K, l, { sweet: x > 11 }));
  for (const s of crowd) s.yaw = Math.atan2(X + stage.from + 1.6 - s.x, Z - s.z);

  // The band's things: a harp, drums, and a round-backed lute.
  const bandAt = { singer: [stage.from + 1.05, 0], harp: [stage.from + 2.7, -2.7], drums: [stage.from + 3.0, 0.55], lute: [stage.from + 1.9, 2.5] }, yawOf = { singer: -Math.PI / 2, harp: -Math.PI / 2 + 0.5, drums: -Math.PI / 2, lute: -Math.PI / 2 - 0.35 };
  const withPlayer = (who, build) => { const [x, z] = bandAt[who]; hall.place(new THREE.Matrix4().makeRotationY(yawOf[who]).setPosition(X + x, S, Z + z)); build(); hall.place(new THREE.Matrix4()); posts[who] = { x: X + x, y: S, z: Z + z, yaw: yawOf[who] }; addSolid(X + x, Z + z, 0.42, F - 1, F + 2); };
  for (const who of ['harp', 'drums', 'lute']) withPlayer(who, () => {
    hall.prop('wooden_stool_01', timber.world(vec(0, 0, -0.02)), 1);
    if (who === 'drums') for (const [x, z, r, h, c] of [[-0.25, 0.52, 0.2, 0.68, RUST], [0.24, 0.56, 0.17, 0.72, TEAL], [0.62, 0.3, 0.24, 0.56, OCHRE]]) {
      turn(timber, vec(x, 0, z), [[r * 0.72, 0], [r * 0.6, h * 0.3], [r * 0.95, h * 0.8], [r, h]], 18, c.map(v => v * 1.6)); turn(stone, vec(x, h, z), [[r, 0], [r * 0.98, 0.015], [0.002, 0.012]], 18, CREAM); for (const y of [0.04, h * 0.96]) turn(brass, vec(x, y, z), [[y > 0.1 ? r * 0.99 : r * 0.72, -0.02], [y > 0.1 ? r * 1.05 : r * 0.78, 0], [y > 0.1 ? r * 0.99 : r * 0.72, 0.02]], 18, BRASS);
    } else if (who === 'harp') {
      const p = (y, z) => vec(0.24, y, z);
      timber.pole([p(0.06, 0.12), p(0.5, 0.22), p(1.15, 0.12)], [0.1, 0.12, 0.05], 9, [1.5, 0.75, 0.4]); // the sounding board, at the shoulder
      timber.pole([p(0.06, 0.16), p(0.7, 0.66), p(1.5, 0.98)], [0.055, 0.045, 0.05], 9, [1.5, 0.75, 0.4]);
      timber.pole([p(1.13, 0.12), p(1.36, 0.26), p(1.32, 0.5), p(1.42, 0.74), p(1.56, 0.96), p(1.52, 1.08)], [0.05, 0.055, 0.05, 0.05, 0.055, 0.03], 9, [1.5, 0.75, 0.4]);
      for (let k = 0; k < 15; k++) { const q = (k + 0.5) / 15; brass.pole([p(mix(0.28, 1.08, 1 - q) , mix(0.2, 0.14, 1 - q) + 0.05 * q), p(mix(1.3, 1.5, q), mix(0.24, 0.92, q))], 0.0035, 4, k % 7 ? CREAM : RUST); }
    } else {
      const keep = timber.at.clone(), m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0, 0, 0.3)).setPosition(-0.08, 0.84, 0.21); for (const k of [timber, brass]) k.at.multiply(m);
      timber.add(new THREE.SphereGeometry(1, 20, 14), new THREE.Matrix4().makeScale(0.25, 0.185, 0.1), [1.6, 0.85, 0.45], 0.4);
      timber.add(new THREE.CylinderGeometry(0.05, 0.05, 0.004, 18), new THREE.Matrix4().makeRotationX(TAU / 4).setPosition(0.03, 0, 0.1), [0.12, 0.08, 0.05], 0.4);
      timber.beam(vec(0.2, 0, 0.055), vec(0.68, 0, 0.06), 0.03, 0.05, DARK); timber.beam(vec(0.67, 0, 0.06), vec(0.82, 0, 0.0), 0.02, 0.075, OAK);
      for (let k = 0; k < 4; k++) brass.pole([vec(-0.16, -0.02 + k * 0.013, 0.098), vec(0.7, -0.015 + k * 0.01, 0.082)], 0.0018, 4, CREAM);
      for (const k of [timber, brass]) k.at.copy(keep);
    }
  });
  withPlayer('singer', () => { hall.rug.at.copy(cloth.at); layRound(hall.rug, 'sun', (x, z) => vec(x * 1.05, 0.012, -z * 1.05), 28, 4); });

  // Lines of lanterns across the whole room, from the gallery to the far wall.
  for (const [t0, t1, n] of [[4.0, 2.35, 5], [4.45, 1.9, 6], [4.9, 1.25, 6], [5.35, 0.62, 5]]) {
    const a = wallTo(t0, GALLERY.wide - 0.1, UP + 1.1), r = caveWall(t1, F + 6.4) + 0.2, b = vec(X + Math.cos(t1) * r, F + 6.6, Z + Math.sin(t1) * r), at = k => a.clone().lerp(b, k).add(vec(0, 1.6 * Math.sin(k * Math.PI) * (k < 0.5 ? 0.3 : 0.2) - 4 * 0.9 * k * (1 - k) * 0.5 + 1.2 * k * (1 - k), 0));
    timber.pole([a, a.clone().setY(a.y + 0.6)], 0.05, 6, POST);
    timber.pole(Array.from({ length: 21 }, (_, i) => at(i / 20)), 0.013, 4, [1.4, 1.1, 0.8]);
    for (let k = 1; k <= n; k++) hang(at((k - 0.5) / n), 0.17 + (k % 3) * 0.035, 0.12 + (k % 2) * 0.25, 1.35, k % 4 === 2 ? [1, 0.45, 0.35] : GOLD, 0.55);
    for (let k = 1; k < n * 5; k++) { const p = at(k / (n * 5)), q = at(k / (n * 5) + 0.012), d = q.sub(p).setLength(0.12), c = [RUST, TEAL, OCHRE, CREAM, PLUM][Math.floor(rnd() * 5)]; if (k % 5) cloth.sheet((u, v) => p.clone().addScaledVector(d, (u - 0.5) * 2 * (1.02 - v ** 1.6)).add(vec(0, -v * 0.3, 0)), 2, 2, c); }
  }
  { // where one comes in: a signpost and a map on the wall
    const p = spot(2.62, 5.1), to = (x, z) => Math.atan2(z - p.z, x - p.x);
    signpost(hall, vec(p.x, F, p.z), [['Market', to(X - 3, Z - 14)], ['Cantina', to(X + 11, Z)], ['Coffee', to(X, Z + 14)], ['Gallery', to(X - 17, Z - 4)], ['Highbough', to(121, 163.6)]], { lamp: false });
    const m = spot(2.5, 0.75); hangMap(vec(m.x, F + 1.75, m.z), vec(-Math.sin(2.5), 0, Math.cos(2.5)), vec(0, 1, 0), 1.5);
    const o = vec(-Math.cos(2.5), 0, -Math.sin(2.5)), r = vec(Math.sin(2.5), 0, -Math.cos(2.5)), at = (s, h, d = -0.04) => vec(m.x, F + 1.75 + h, m.z).addScaledVector(r, s).addScaledVector(o, d);
    for (const s of [-0.8, 0.8]) timber.beam(at(s, -1.75), at(s, 0.95), 0.1, 0.1, POST); for (const h of [-0.8, 0.8]) timber.beam(at(-0.9, h), at(0.9, h), 0.1, 0.1, OAK);
    timber.quad(at(-0.8, -0.8, -0.05), at(0.8, -0.8, -0.05), at(0.8, 0.8, -0.05), at(-0.8, 0.8, -0.05), [0, 0, 1.6, 1.6], DARK);
    hall.shine(at(0, 1.2, 0.5), 0.9, GOLD, false);
  }
  { // sit where the light falls: rugs and cushions by the water
    for (const [a, c] of [[2.2, PLUM], [3.6, TEAL]]) { const o = ringAt(a, 6.6, 0.036); hall.rug.at.copy(cloth.at); layRound(hall.rug, c === TEAL ? 'night' : 'sun', (x, z) => vec(o.x + x * 1.45, o.y, o.z - z * 1.45), 32, 5); hall.prop('throw_pillows_01', o.clone().add(vec(0.2, 0, 0.1)), 0.9); addSolid(o.x + 0.2, o.z + 0.1, 0.4, F - 1, F + 0.8); }
    for (const [t, g, n, s] of [[5.62, 1.1, 'wooden_crate_02', 1], [3.11, 0.95, 'wine_barrel_01', 0.9], [3.16, 1.0, 'wooden_crate_02', 0.9]]) { const p = spot(t, g); hall.prop(n, vec(p.x, F, p.z), s); addSolid(p.x, p.z, 0.45, F - 1, F + 1.2); }
  }

  { // the street: broad old stones from the way in, round the water, past the shops to the stage, and by the coffee
    const laid = [], clear = (x, z) => Math.hypot(x - P.x, z - P.z) > POOL.rim + 2.75 && Math.hypot(x - X, z - Z) < oval(Math.atan2(z - Z, x - X)) + 0.4 && !(x > X + from - 0.75 && Math.abs(z - Z) < half + 0.6) && laid.every(q => Math.hypot(q[0] - x, q[1] - z) > 0.66);
    const street = (points, wide) => {
      const line = new THREE.CatmullRomCurve3(points.map(([x, z]) => vec(x, 0, z))), long = line.getLength(), n = Math.round(long / 0.92), m = Math.round(wide * 2 / 0.88);
      for (let i = 0; i < n; i++) {
        const a = line.getPointAt(i / n), b = line.getPointAt((i + 1) / n), side = d => { const t = line.getTangentAt(d / n); return vec(-t.z, 0, t.x); }, sa = side(i), sb = side(i + 1), slip = (i % 2) * 0.4 + rnd() * 0.12;
        for (let k = 0; k < m; k++) {
          const at = (w, l) => a.clone().addScaledVector(sa, w).lerp(b.clone().addScaledVector(sb, w), l), w0 = -wide + (k + slip) * wide * 2 / m, w1 = w0 + wide * 2 / m - 0.045 - rnd() * 0.03, mid = at((w0 + w1) / 2, 0.5);
          if (!clear(mid.x, mid.z) || (k === 0 || k === m - 1) && rnd() < 0.22) continue;
          laid.push([mid.x, mid.z]);
          const h = 0.008 + rnd() * 0.02, q = (w, l) => at(w + (rnd() - 0.5) * 0.05, l + (rnd() - 0.5) * 0.05).setY(F + h), c = hall.tone([2.5, 2.25, 2.0], 0.55);
          flagstone(rock, [q(w0, 0.95), q(w1, 0.95), q(w1, 0.02), q(w0, 0.02)], F + h + 0.006, c, worn);
        }
      }
    };
    const in_ = door.at(-1);
    street([[in_[0], in_[1]], [126.4, 159.6], [130.2, 152.2], [135.2, 148.6], [141, 147.9], [145.4, 150.4], [147.4, 155.5]], 1.5);
    street([[in_[0] + 1, in_[1]], [127.4, 163.2], [131.8, 167], [137.4, 168.3], [143, 166.4], [147.3, 161]], 1.35);
  }
  { // what stands about in a market: casks and crates between the stalls, runners before the counters, green things in pots
    const put = (name, t, g, size = 1, r = 0, high = 1.2) => { const p = spot(t, g); hall.prop(name, vec(p.x, F, p.z), size); if (r) addSolid(p.x, p.z, r, F - 1, F + high); return p; };
    for (const [name, t, g, s, r] of [['wine_barrel_01', 4.235, 0.75, 0.95, 0.42], ['wooden_crate_02', 4.5, 0.6, 0.95, 0.42], ['wicker_basket_01', 4.475, 1.35, 1.1, 0], ['wooden_crate_02', 5.045, 0.55, 1, 0.42], ['potted_plant_04', 5.3, 1.1, 1.5, 0.35], ['potted_plant_04', 3.96, 1.0, 1.4, 0.35],
      ['potted_plant_04', 2.3, 0.9, 1.5, 0.35], ['potted_plant_04', 1.44, 1.2, 1.3, 0.3], ['wine_barrel_01', 1.78, 0.9, 0.9, 0.42], ['wooden_crate_02', 1.85, 1.0, 0.8, 0.4], ['wooden_bucket_02', 1.8, 1.8, 1, 0], ['calathea_orbifolia_01', 2.2, 0.6, 1.2, 0], ['anthurium_botany_01', 2.06, 0.55, 1.1, 0], ['anthurium_botany_01', 3.0, 0.8, 1.2, 0], ['anthurium_botany_01', 5.42, 0.6, 1.2, 0], ['calathea_orbifolia_01', 3.9, 0.6, 1.1, 0]]) put(name, t, g, s, r);
    [4.09, 4.35, 4.63, 4.91, 5.17].forEach((t, k) => inPlace(t, 1.75, F, () => { hall.rug.at.copy(cloth.at); layRug(hall.rug, `mat${k % 4}`, (u, v) => vec((u - 0.5) * 2.0, 0.034, 0.96 + v * 0.85), 10, 4); }));
    for (let k = 0; k < 22; k++) { const t = [2.15, 2.95, 5.4, 5.95, 1.0][k % 5] + (rnd() - 0.5) * 0.16, p = spot(t, 0.35 + rnd() * 0.6); mushroom(hall, vec(p.x, F - 0.02, p.z), 0.12 + rnd() * 0.34, k % 5 === 2 ? VIOLET : CYAN, (rnd() - 0.5) * 0.3); }
  }

  // -- the ways through the rock
  const inDoor = meeting(door, true), inPassage = meeting(passage, false);
  tunnel(tubes, WAYS.door, door, WALL, inDoor); tunnel(tubes, WAYS.passage, passage, WALL, inPassage); tunnel(tubes, WAYS.crawl, crawl, [1.1, 1, 1.2]);
  lip(tubes, WAYS.door, door.at(-1), 0.6, WALL, 4, inDoor); lip(tubes, WAYS.passage, passage[0], 0.42, WALL, 5, inPassage); lip(tubes, WAYS.crawl, crawl[0], 0.46, WALL, 6); lip(tubes, WAYS.crawl, crawl.at(-1), 0.5, WALL, 8);
  for (const [w, line] of [[WAYS.door, lineOf(WAYS.door).filter(([x, z]) => rockDepth(x, F + 1.5, z) > 0.12)], [WAYS.passage, lineOf(WAYS.passage)], [WAYS.crawl, lineOf(WAYS.crawl)]]) {
    tubes.sheet((u, v) => { const [x, z, sx, sz] = line[Math.round(v * (line.length - 1))], s = (0.5 - u) * 2 * (w.half + 1); return vec(x + sx * s, w.y - 0.006 - 0.0015 * v, z + sz * s); }, 4, line.length - 1, w === WAYS.crawl ? [1.2, 1.02, 0.85] : [0.72, 0.58, 0.46], { uv: [1.2, line.at(-1)[4] / 3], tile: 1 });
    for (let i = 1; i < line.length - 1; i += 2) for (const k of [-1, 0, 1]) { const [x, z, sx, sz] = line[i], s = k * w.half * 0.62, o = w.half * 0.28, a = line[i + 1], q = (s, l) => vec(mix(x, a[0], l) + sx * s, w.y + 0.012 + noise(i, k + 3) * 0.02, mix(z, a[1], l) + sz * s); if (w === WAYS.passage && i < 6) continue; const h = w.y + 0.016 + noise(i, k + 3) * 0.02; flagstone(tubes, [q(s - o, 0), q(s - o, 1.7), q(s + o, 1.7), q(s + o, 0)].map(p => p.add(vec((worn() - 0.5) * 0.07, 0, (worn() - 0.5) * 0.07))), h, ways.tone([2.2, 1.98, 1.76], 0.5), worn); }
  }
  for (let i = 3, k = 0; i < door.length - 2; i += 5, k++) { const [x, z, sx, sz] = door[i], s = (k % 2 ? 1 : -1) * 1.32, p = vec(x + sx * s, F + 2.9, z + sz * s); addPool(ways.lantern(p, 0.17, 0.3, 1.5), 0.8); }
  for (let i = 5, k = 0; i < passage.length - 3; i += 9, k++) { const [x, z, sx, sz] = passage[i], s = (k % 2 ? 1 : -1) * 0.7; addPool(ways.lantern(vec(x + sx * s, UP + 2.4, z + sz * s), 0.12, 0.2, 0.9, k % 2 ? CYAN : GOLD), 0.5); }
  { // the grotto nobody puts on a sign
    const G = GROTTO, at = (a, r, h = 0) => vec(G.x + Math.cos(a) * r, G.y + h, G.z + Math.sin(a) * r);
    tubes.sheet((u, v) => { const a = -u * TAU, q = v * TAU / 4 * 0.995, r = (G.r + 0.1 + 0.7 * noise(Math.cos(a) * 3 + 2, Math.sin(a) * 3 + v * 4)) * Math.cos(q) + 0.02; return at(a, r, -0.25 + Math.sin(q) * (G.high + 0.7 * noise(Math.cos(a) * 2, Math.sin(a) * 2 + 9))); }, 44, 14, [1.0, 0.95, 1.25], { uv: [8, 3], tile: 1 });
    tubes.sheet((u, v) => at(-u * TAU, v * (G.r + 0.5), -0.004), 30, 5, [0.8, 0.78, 0.95], { uv: [3, 1.4], tile: 1 });
    for (const [a, r, h, s, c, u] of [[0.2, 3.4, 0, 1.7, VIOLET, 0.4], [1.0, 3.5, 0, 1.1, CYAN, 0.5], [1.9, 3.5, 0.1, 1.4, VIOLET, 0.5], [-0.7, 3.4, 0, 1.2, ROSE, 0.5], [2.6, 3.3, 2.4, 0.9, CYAN, 0.9], [-1.5, 3.2, 2.6, 1.0, VIOLET, 0.9], [0.6, 2.2, 4.1, 0.9, CYAN, 0]]) { crystals(ways, at(a, r, h), vec(-Math.cos(a) * u, h > 3 ? -1 : 1, -Math.sin(a) * u).normalize(), s, c, 8); if (h < 1) { const p = at(a, r); addSolid(p.x, p.z, 0.5, UP - 1, UP + 2); } }
    for (let k = 0; k < 16; k++) mushroom(ways, at(rnd() * TAU, 2.6 + rnd() * 0.9, -0.02), 0.14 + rnd() * 0.3, [CYAN, VIOLET, ROSE][k % 3], (rnd() - 0.5) * 0.4);
    ways.prop('treasure_chest', at(0.62, 2.5), 0.9, -2.2); { const p = at(0.62, 2.5); addSolid(p.x, p.z, 0.5, UP - 1, UP + 1); }
    addPool(at(0, 0, 1.5), 0.7);
    for (let k = 0; k < 11; k++) { // a curtain of trailing green half hides the way in
      const [x, z, sx, sz] = crawl[0], s = (k / 10 - 0.5) * 1.6, l = 0.45 + Math.abs(s) * 0.8 + noise(k, 2) * 0.5, at = v => vec(x + sx * (s + 0.05 * Math.sin(v * 7 + k * 2)), UP + 2.42 - v * l - 0.25 * s * s, z + sz * (s + 0.05 * Math.sin(v * 7 + k * 2)));
      ways.timber.pole(Array.from({ length: 5 }, (_, i) => at(i / 4)), 0.008, 4, [0.3, 0.42, 0.16]);
      for (let v = 0.06; v < 1.02; v += 0.07 / l) for (const side of [-1, 1]) { const p = at(v), w = 0.034 + 0.026 * noise(k * 3 + v * 9, side), dir = vec(sx * side, -0.75, sz * side).normalize(), wide = vec(-sz, 0.2, sx).multiplyScalar(w * 0.55), tone = 0.7 + 0.6 * noise(v * 13, k + side), tip = p.clone().addScaledVector(dir, w * 2.1), mid = p.clone().addScaledVector(dir, w);
        ways.cloth.quad(p, mid.clone().sub(wide), tip, mid.clone().add(wide), [0, 0, 0.02, 0.02], [0.17 * tone, 0.3 * tone, 0.09 * tone]); }
    }
  }

  // -- one skin for the walls, cut where the ways come through; daylight reaches only the mouths and what lies under the open roof
  const own = (key, cuts) => { // the stone from within: the same cliff, seen from three sides at two sizes, worn smooth and warm
    const m = ownMaterial(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.82 }), key, cuts), lit = m.onBeforeCompile;
    m.onBeforeCompile = shader => {
      lit(shader);
      shader.uniforms.t_cliff = { value: tex.cliff }; shader.uniforms.n_cliff = { value: tex.cliff_n };
      shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOut;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOut = normal;');
      shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vOut; uniform sampler2D t_cliff, n_cliff; ${NOISE_GLSL}\nvec3 bump = vec3(0.);${key === 'cave' ? `${SPECK_GLSL} ${SOLID_GLSL} float crack = 0., ember = 0., within = 1.; vec2 slope = vec2(0.);
        /** The cavern's living rock: beds of hard and soft stone, split by joints. How far a spot stands out, in metres. */
        float bedrock(vec3 p, out float split, out float seam){
          float y = p.y * .74 + 2.3 * sandy(p * .1) + .5 * sandy(p * .47 + 3.); y += .4 * sin(y * 2.1); // thick beds and thin ones
          float k = floor(y), f = y - k, hard = speck(vec2(k, 3.)), above = speck(vec2(k + 1., 3.)), soft = mix(.05, .75, speck(vec2(k, 9.))), n = sandy(p * vec3(.5, .16, .5) + k * 5.7), broken = sandy(p * 1.7 + 11.), open = smoothstep(.45, .8, sandy(p * vec3(.33, .1, .33) + k * 3.1)); // a crack gapes here and closes there
          within = smoothstep(0., .1, min(f, 1. - f)); seam = n + .07 * broken - .53; float side = smoothstep(-.008, .008, seam) - .5; split = (1. - smoothstep(.0, .003 + .02 * open, abs(seam))) * within * (.2 + .8 * open);
          float h = .04 + .62 * mix(hard, above, smoothstep(1. - soft, 1., f)) - .15 * open * smoothstep(.015 + .09 * open, .0, f) + (.4 * speck(vec2(k, 17.)) - .1) * side * within - .07 * split; // ledges where a hard bed lies on a soft one, a step at every joint
          float rough = abs(sandy(p * 2.6 + 5.) * 2. - 1.); return h + .3 * broken + .1 * rough + .07 * abs(sandy(p * 5.9) * 2. - 1.) + .03 * sandy(p * 13.); }` : ''}`)
        .replace('#include <map_fragment>', `
          vec3 w = pow(abs(normalize(vOut)), vec3(4.)); w /= w.x + w.y + w.z;
          vec2 sx = vSpot.zy * .19, sz = vSpot.xy * .19, sy = vSpot.xz * .19;
          vec3 rock = texture2D(t_cliff, sx).rgb * w.x + texture2D(t_cliff, sy).rgb * w.y + texture2D(t_cliff, sz).rgb * w.z, wide = texture2D(t_cliff, sx * .21 + .3).rgb * w.x + texture2D(t_cliff, sy * .21 + .3).rgb * w.y + texture2D(t_cliff, sz * .21 + .3).rgb * w.z;
          float g = dot(mix(rock, wide, .5), vec3(.3, .5, .2)), along_ = vSpot.x * .7 + vSpot.z * .75, bed = vnoise(vec2(along_ * .09, vSpot.y * .75 + vnoise(vSpot.xz * .16) * 3.)), flow = vnoise(vec2(along_ * 1.3, vSpot.y * .1));
          vec3 c = mix(vec3(1.12, .92, .72), vec3(1.2, .78, .56), smoothstep(.45, .75, bed)); c = mix(c, vec3(.86, .9, .98), smoothstep(.4, .15, bed));
          rock = c * (g * .85 + .11) * 1.75 * mix(.72, 1.12, smoothstep(.2, .7, bed)) * mix(.82, 1.1, flow);
          diffuseColor.rgb *= rock;
          vec3 nx = texture2D(n_cliff, sx).xyz * 2. - 1., nz = texture2D(n_cliff, sz).xyz * 2. - 1., ny = texture2D(n_cliff, sy).xyz * 2. - 1.;
          bump = vec3(0., nx.y, nx.x) * w.x + vec3(nz.x, nz.y, 0.) * w.z + vec3(ny.x, 0., ny.y) * w.y;${key === 'cave' ? `
          if (vSpot.y > ${(F + 0.12).toFixed(2)}) { vec3 px = dFdx(vSpot), py = dFdy(vSpot); float line, h = bedrock(vSpot, crack, line), inner_ = within, o, l1, l2; slope = (vec2(bedrock(vSpot + px, o, l1), bedrock(vSpot + py, o, l2)) - h) * (1. - smoothstep(18., 46., length(vViewPosition)));
            float most = length(px) * 1.3; slope = clamp(slope, -most, most); diffuseColor.rgb *= mix(.62, 1.42, smoothstep(.1, .85, h)) * (1. - .45 * crack);
            float off = abs(line) / max(length(vec2(l1 - line, l2 - line)) / max(length(px) + length(py), 1e-5) * 2., .12), fine_ = max(.016, length(px)); // metres from the middle of the joint, so that a vein is thin wherever it runs
            ember = inner_ * ((1. - smoothstep(fine_ * .4, fine_ * 1.4, off)) * min(1., .016 / fine_) + .1 * exp(-off * 14.)) * smoothstep(.56, .72, sandy(vSpot * .16 + 20.)) * (.55 + .45 * sin(uTime * .7 + vSpot.y * .9 + 6. * sandy(vSpot * .5))) * (.4 + .9 * sandy(vSpot * 3.1)) * smoothstep(${(POOL.rim + 2).toFixed(1)}, ${(POOL.rim + 3.5).toFixed(1)}, length(vSpot.xz - vec2(${POOL.x.toFixed(2)}, ${POOL.z.toFixed(2)}))); }` : ''}`)
        .replace('#include <normal_fragment_maps>', key === 'cave' ? `vec3 plain = normal; { vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), r1 = cross(py, normal), r2 = cross(normal, px); float det = dot(px, r1); normal = normalize(max(abs(det), 1e-9) * normal - sign(det) * (slope.x * r1 + slope.y * r2)); } normal = normalize(normal + mat3(viewMatrix) * bump * .55);` : 'normal = normalize(normal + mat3(viewMatrix) * bump * .8);')
        .replace('#include <aomap_fragment>', key === 'cave' ? `#include <aomap_fragment>
          { vec3 to = normalize((viewMatrix * vec4(${X.toFixed(2)}, ${(F + 4.5).toFixed(2)}, ${Z.toFixed(2)}, 1.)).xyz + vViewPosition), up_ = mat3(viewMatrix) * vec3(0., 1., 0.); vec3 from_ = normalize(to + up_ * .35); // the lamps hang in the middle, over the square
            float lit_ = (.12 + .88 * max(dot(normal, from_), 0.)) / (.12 + .88 * max(dot(plain, from_), 0.)); reflectedLight.directDiffuse *= clamp(lit_, .22, 1.9); reflectedLight.indirectDiffuse *= clamp(.6 + .4 * lit_, .5, 1.2);
            reflectedLight.directDiffuse += vec3(1.6, .42, .06) * ember * 1.3 + vec3(1.4, .8, .3) * pow(ember, 3.) * 1.2; }` : '#include <aomap_fragment>')
        .replace('vLit.rgb * (1.', 'vLit.rgb * clamp(.72 + .9 * dot(bump, vec3(.35, .8, .2)), .3, 1.5) * (1.');
    };
    return m;
  };
  const shade = (x, y, z, ny) => {
    let s = 0.3 + 0.55 * smooth(5, 1, Math.hypot(x - P.x, z - P.z)) * (ny > 0.4 ? 1 : 0.5) + (y > F + H - 0.5 ? 0.6 : 0);
    const [d, on] = along(WAYS.door, x, z), [e, off] = along(WAYS.passage, x, z);
    if (d < 3 && y < F + 5) s = Math.max(s, 1.1 * smooth(0.5, 0.04, on)); if (e < 2 && y > UP - 1 && z < 135) s = Math.max(s, 1.1 * smooth(0.72, 0.98, off));
    return Math.min(1, s);
  };
  const materials = nookMaterials(tex), inner = new THREE.Group(), near = new THREE.Group();
  const walls = new THREE.Mesh(hall.bake(rock, shade), own('cave', opening([piece(WAYS.door, 4, 2), piece(WAYS.passage, 0, 0, 1)]))), pipes = new THREE.Mesh(hall.bake(tubes, shade), own('tube', opening([piece(WAYS.crawl, 0), piece(WAYS.crawl, 1)], 0.036)));
  delete hall.rock; delete ways.rock;
  if (hall.smokes.length) addSmoke(inner, hall.smokes, fine);
  inner.add(underfoot([...Object.entries(props).flatMap(([name, list]) => list.filter(it => it.y < S + 0.1 && ROUND[name]).map(it => [it.x, it.y, it.z, ROUND[name] * it.s])), ...feet]));
  const heraldry = pennants();
  if (paving) { const o = new THREE.Mesh(paving.geometry(), flagMaterial()); o.receiveShadow = true; o.matrixAutoUpdate = false; scene.add(o); }
  if (gateFlags) { const o = new THREE.Mesh(gateFlags.geometry(), new THREE.MeshStandardMaterial({ map: heraldry, side: THREE.DoubleSide, roughness: 1 })); o.castShadow = o.receiveShadow = true; o.matrixAutoUpdate = false; scene.add(o); }
  { const o = new THREE.Mesh(hall.bake(flags, shade), ownMaterial(new THREE.MeshStandardMaterial({ map: heraldry, side: THREE.DoubleSide, roughness: 1 }), 'pennants')); o.matrixAutoUpdate = false; inner.add(o); }
  { const m = ownMaterial(new THREE.MeshStandardMaterial({ map: scenery(), side: THREE.DoubleSide, roughness: 1 }), 'scenery'), o = new THREE.Mesh(hall.bake(backdrop, shade), m); o.matrixAutoUpdate = false; inner.add(o); }
  hall.build(materials, shade, inner); ways.build(materials, shade, near);
  for (const [o, g] of [[walls, inner], [pipes, near]]) { o.matrixAutoUpdate = false; g.add(o); }

  { // the water, the light that falls into it, and the bright sky at the end of the shaft
    const pool = springWater(POOL.r);
    pool.position.set(P.x, F + 0.24, P.z);
    const R0 = CAVE.sky * 0.92, top = F + H + 7, long = top - F, beam = new THREE.Mesh(new THREE.CylinderGeometry(R0, 3.3, long, 40, 1, true), new THREE.ShaderMaterial({ uniforms: { uTime: time, uDusk: dusk }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: 'varying vec3 vAt, vN, vE; varying float vH; void main(){ vAt = position; vH = uv.y; vec4 e = modelViewMatrix * vec4(position, 1.); vE = -e.xyz; vN = normalMatrix * normal; gl_Position = projectionMatrix * e; }',
      fragmentShader: `varying vec3 vAt, vN, vE; varying float vH; uniform float uTime, uDusk; ${NOISE_GLSL}
        void main(){ float face = abs(dot(normalize(vN.xz + 1e-4), normalize(vE.xz + 1e-4))), a = atan(vAt.z, vAt.x), rays = .55 + .9 * vnoise(vec2(a * 5. + uTime * .05, 3.)) * vnoise(vec2(a * 11. - uTime * .07, 9.));
          float k = pow(face, 2.2) * rays * mix(.5, 1., vH) * smoothstep(0., .08, vH) * smoothstep(1., .86, vH) * smoothstep(3., 11., length(vE)); // from within, the light is no veil
          gl_FragColor = vec4(mix(vec3(1., .86, .6), vec3(.55, .62, 1.), uDusk) * k * mix(.3, .2, uDusk), 1.); }` }));
    beam.position.set(mix(P.x, X, 0.5), F + long / 2, mix(P.z, Z, 0.5));
    beam.rotation.z = Math.atan2(P.x - X, long); beam.rotation.x = -Math.atan2(P.z - Z, long);
    const sky = new THREE.Mesh(new THREE.CircleGeometry(CAVE.sky * 1.3, 24).rotateX(TAU / 4), new THREE.MeshBasicMaterial({ fog: false }));
    sky.position.set(X, F + H + 7.6, Z);
    byHour((k, n) => sky.material.color.setRGB(1.7 - 1.28 * k - 0.24 * n, 1.6 - 1.2 * k - 0.12 * n, 1.25 - 0.5 * k - 0.15 * n));
    beam.renderOrder = 3;
    inner.add(pool, beam, sky);
  }
  scene.add(inner, near);
  guests.push({ group: inner, wants: props, dress(geometry, material, list, name) {
    const mesh = new THREE.InstancedMesh(geometry, ownMaterial(material, 'prop'), list.length), lit = new Float32Array(list.length * 4);
    if (/table/.test(name)) { material.map = tex.timber; material.color.setRGB(1.5, 0.95, 0.6); material.metalness = 0; material.metalnessMap = null; } else material.color.multiplyScalar(1.5);
    list.forEach((it, i) => lit.set([...hall.lightAt(it.x, it.y + 0.4, it.z), shade(it.x, it.y, it.z, 1)], i * 4));
    geometry.setAttribute('lit', new THREE.InstancedBufferAttribute(lit, 4));
    return mesh;
  } });

  // -- who is here
  const p = (name, more) => ({ ...posts[name], ...more }), seat = (s, more) => ({ ...s, does: 'watch', ...more });
  deepFolk.push(
    { name: 'Marisol', body: 'ilva', look: 'marisol', ...p('singer'), does: 'sing', lines: [] },
    { name: 'Tarn', body: 'dorrin', look: 'tarn', ...p('lute'), does: 'lute', lines: [] },
    { name: 'Beck', body: 'osk', look: 'beck', ...p('drums'), does: 'drums', lines: [] },
    { name: 'Hollis', body: 'teo', look: 'hollis', ...p('bar'), does: 'serve', lines: ['Sit anywhere. The good seats are the ones that face the music.', 'The stone sings back, if the singer is any good. Listen for it.', 'There is a way out to the open air, up on the gallery. Best view of the falls there is.'] },
    { name: 'Ansa', body: 'maren', look: 'ansa', ...p('The Deep Cup'), does: 'serve', lines: ['Cave dark, no milk. You look as if you walked here.', 'We roast it in the hot cracks at the back. Smell that?'] },
    seat(crowd[0], { name: 'Dov', body: 'sefa', look: 'dov', lines: ['Shh. This is the good part.'] }),
    seat(crowd[4], { name: 'Rill', body: 'osk', look: 'rill', lines: ['I come for the drums. Do not tell the singer.'] }),
    { name: 'Edda', body: 'maren', look: 'edda', ...p('harp'), does: 'harp', lines: [] },
    { name: 'Joss', body: 'sefa', look: 'joss', ...p('Living Light'), does: 'serve', lines: ['They grow a finger’s width in a hundred years. Mind your sleeve.', 'This one hums if you hold it. No, you have to want it to.', 'Somebody hung vines over a gap in the passage upstairs. I have never asked why.'] },
    seat(crowd[6], { name: 'Mira', body: 'ilva', look: 'mira', lines: ['She made that song up on the bridge. All of it, in one crossing.'] }),
    { name: 'Corvin', body: 'dorrin', look: 'corin', ...p('Ember Spice'), does: 'serve', lines: ['Red is hot, gold is hotter, the brown one is a mistake.'] },
    seat(crowd[2], { name: 'Tolly', body: 'teo', look: 'tolly', lines: ['I only came in for a lamp. That was four hours ago.'] }),
    seat(crowd[8] || crowd[3], { name: 'Bryn', body: 'maren', look: 'pela', lines: [] }),
    seat(seats[0], { name: 'Oona', body: 'ilva', look: 'isa', does: 'sit', lines: ['Under a mountain, inside a cup of coffee. I could live here.'] }));

  const mine = new Set([inner, near]);
  return {
    /** What of all this can be seen from here. */
    show(eye) {
      const deep = depthOf(eye.x, eye.y, eye.z);
      inner.visible = deep === 2;
      near.visible = deep > 0 || Math.min(Math.hypot(eye.x - LEDGE.x, eye.y - LEDGE.y, eye.z - LEDGE.z), Math.hypot(eye.x - LOOKOUT.x, eye.y - LOOKOUT.y, eye.z - LOOKOUT.z)) < 75;
      return deep;
    },
    /** Deep inside, nothing of the valley shows: leave it out of the picture. Gives back what to undo. */
    alone(scene, eye) {
      if (depthOf(eye.x, eye.y, eye.z) < 2) return null;
      const out = scene.children.filter(o => o.visible && (o.isMesh || o.isGroup || o.isPoints || o.isLine) && !mine.has(o) && !o.userData.stay);
      for (const o of out) o.visible = false;
      return out;
    },
    /** How loud the music is here, 0 to 1. */
    music(at) {
      if (at.y < F - 2 || at.y > F + H || Math.hypot(at.x - ROCK.x, at.z - ROCK.z) > 42) return 0;
      const d = Math.hypot(at.x - X - stage.from, at.z - Z), [e, on] = along(WAYS.door, at.x, at.z), [g, off] = along(WAYS.passage, at.x, at.z);
      const muffled = e < 2 ? mix(0.25, 1, smooth(0, 0.9, on)) : g < 1.3 && at.y > UP - 1 ? mix(1, 0.2, smooth(0.1, 0.8, off)) : at.x < 104 ? 0.18 : 1;
      return muffled / (1 + (d / 11) ** 2);
    },
    inside: at => depthOf(at.x, at.y + 1, at.z) > 0,
  };
}
