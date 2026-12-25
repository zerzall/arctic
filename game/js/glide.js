// Gliding. Giant leaves wait at the edges of the town like sails; whoever takes hold of one and jumps is carried out over
// the wood. Down on the ground wind blooms breathe out, now and then, hard enough to carry a leaf back up.
import * as THREE from 'three';
import { clamp, heightAt, mix, random, smooth, solidsNear } from './world.js';
import { HOUSES, LIFT, PATIO, RAIL, TREES, deckAt, rim } from './decks.js';
import { footing } from './places.js';
import { barkNear, inBark } from './forest.js';
import { atRock, inRock } from './deep.js';
import { wakes } from './water.js';
import { MOON } from './secrets.js';
import { MOTHER, OLD, RISE } from './old.js';
import { Kit, vec } from './kit.js';
import { NOISE_GLSL, byHour, patch, time } from './shading.js';

const TAU = Math.PI * 2, near = a => Math.atan2(Math.sin(a), Math.cos(a)), HOLD = 1.985; // how high over her feet her hands are
/** Where leaves wait: beside which tree, and which way they look. */
const WAITING = [['pad', 3.17], ['garden', 5.76], ['loft', 3.66], ['stair', 6.13], ['hearth', 3.1], ['hall', 2.25], ['mosque', 1.62], ['nest', 2.4], ['mother', 0.5]];
/** Where wind blooms grow. */
export const BLOOMS = [[55.5, -57], [-111, -40.5], [18, 42], [76.5, 10.5], [-111, 24], [-121.5, -85.5]].map(([x, z]) => ({ x, z }));
export const PERCHES = WAITING.map(([tree, a]) => { const t = tree === 'nest' ? { x: RISE.x, z: RISE.z, y: RISE.top, r: RISE.nest - 0.35 } : tree === 'mother' ? { ...MOTHER.bough.tip, r: MOTHER.bough.nest } : tree === 'mosque' ? PATIO : TREES[tree], r = rim(t) - 0.95 - (tree === 'mosque' ? 0.9 : 0); return { tree, a, x: t.x + Math.cos(a) * r, z: t.z + Math.sin(a) * r, y: t.y, yaw: Math.atan2(Math.cos(a), Math.sin(a)) }; });
const COLUMN = 46; // how far up a bloom's breath reaches

/** True where someone hanging from a leaf, feet at y, would strike something. */
export function bump(x, y, z, barks, wide = 1.15) {
  if (Math.max(Math.abs(x), Math.abs(z)) > 174) return true;
  const land = heightAt(x, z);
  if ((land > 9 && y < land + 3) || y < land - 0.5) return true;
  if (inBark(barks, x, y + 1.2, z, wide)) return true;
  if (deckAt(x, z, y + 3) > y + 0.35) return true;
  if (y > 25 && y < 70 && HOUSES.some(h => y > h.y - 2.6 && y < h.y + 5.4 && Math.hypot(x - h.x, z - h.z) < h.out + wide)) return true;
  const { hall, mosque } = TREES;
  if (y > hall.y - 2.6 && y < hall.y + 17 && Math.hypot(x - hall.x, z - hall.z) < 8.4 + wide * 0.5) return true;
  if (y > mosque.y - 14 && y < mosque.y + 48 && (y > mosque.y - 0.5 ? Math.hypot(x - mosque.x, z - mosque.z) < 15 : Math.hypot(x - PATIO.x, z - PATIO.z) < 27.5 - Math.max(0, mosque.y - 3 - y) * 1.2)) return true;
  if (y > LIFT.low - 2 && y < LIFT.top + 4 && Math.hypot(x - LIFT.x, z - LIFT.z) < 2.6 + wide) return true;
  if (y > RISE.tip - 6 && y < RISE.top - 0.6 && Math.hypot(x - RISE.x, z - RISE.z) < RISE.nest + 1) return true;
  if (inRock(x, y + 1, z) || atRock(x, y, z) || Math.hypot(x - MOON.x, y + 1 - MOON.level - MOON.c, z - MOON.z) < MOON.r + 0.9) return true;
  for (const t of [...Object.values(OLD), MOTHER]) { const d = Math.hypot(x - t.x, z - t.z); if (y < t.height && d < t.r * 2.6 && d < t.skin(Math.atan2(z - t.z, x - t.x), y + 1) + wide) return true; }
  return solidsNear(x, z, y + 1).some(s => s.r > 0.22 && (s.r < 4 || s.low > -1e6 || s.high < 1e6) && (s.high < 1e6 || s.low > -1e6 || y < land + 26) && Math.hypot(s.x - x, s.z - z) < s.r + wide * 0.6);
}

// -- the leaf ---------------------------------------------------------------------------------------------

const SPINE = v => 0.52 - 0.5 * (v - 0.3) ** 2 * (v > 0.3 ? 1.35 : 1);
/** Broad and heart-shaped, its tip ahead, arched like a wing. Its middle is at her hands. */
function sail(fine) {
  const nu = fine ? 36 : 20, nv = fine ? 44 : 24, position = [], uv = [], index = [], g = new THREE.BufferGeometry();
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const u = i / nu * 2 - 1, v = (j / nv) ** 1.25, m = Math.abs(u), wide = 2.75 * Math.sin(Math.PI * Math.max(v, 0.0004) ** 0.62) ** 1.02 * (1 + 0.012 * Math.sin(v * 70) * m ** 6), x = u * wide, lobe = -1.35 * m ** 1.6 * (1 - v) ** 2.2;
    position.push(x, SPINE(v) - 0.125 * x * x * (1 - 0.16 * m) + 0.035 * Math.min(1, m * 9) + 0.02 * Math.sin(v * 24 + u * 2) * m * m, mix(-0.95, 2.35, v) + lobe);
    uv.push(u, v);
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + nu + 1; index.push(a, b, a + 1, a + 1, b, b + 1); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(index); g.computeVertexNormals();
  const kit = new Kit(12), green = [0.3, 0.36, 0.1], rib = Array.from({ length: 12 }, (_, i) => { const v = i / 11; return vec(0, SPINE(v) - 0.012, mix(-0.95, 2.3, v)); });
  kit.pole([vec(0.1, 0.1, -2.25), vec(0.04, 0.22, -1.95), vec(-0.03, 0.34, -1.4), ...rib], [0.018, 0.03, 0.042, 0.046, 0.044, 0.041, 0.037, 0.033, 0.029, 0.025, 0.021, 0.017, 0.013, 0.009, 0.004], fine ? 9 : 6, green);
  for (const s of [-1, 1]) kit.pole([vec(s * 0.03, 0.42, 0.5), vec(s * 0.2, 0.34, 0.36), vec(s * 0.29, 0.16, 0.16), vec(s * 0.27, 0.02, 0.03), vec(s * 0.14, 0, 0), vec(0, -0.004, 0)], [0.018, 0.022, 0.022, 0.021, 0.02, 0.02], 7, green); // a loop to hold on to
  for (const s of [-1, 1]) kit.pole([vec(s * 0.27, 0.02, 0.03), vec(s * 0.34, -0.05, -0.02), vec(s * 0.37, -0.17, -0.02), vec(s * 0.33, -0.23, 0.02), vec(s * 0.31, -0.18, 0.04)], [0.012, 0.01, 0.007, 0.005, 0.003], 5, green);
  return [g, kit.geometry()];
}
function leafSkin() {
  return patch(new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.62 }), 'sail', shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vLeaf; varying vec3 vAt; uniform float uTime;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vLeaf = uv; vAt = position; { float e = uv.x * uv.x * (.4 + .6 * uv.y); transformed.y += e * (.045 * sin(uTime * 9. + uv.y * 8. + uv.x * 2.) + .06 * sin(uTime * 2.3 + uv.x * 3.)); }`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec2 vLeaf; varying vec3 vAt; uniform float uTime, uDusk, uNight; ${NOISE_GLSL} float vein_ = 0.;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        { float m = abs(vLeaf.x), x = abs(vAt.x), z = vAt.z, w = fwidth(x) + fwidth(z), k = (z - x * .72 + x * x * .06) * 2.15 + .35, side = abs(fract(k) - .5), out_ = m; // side veins run out and forward from the middle, thinning
          float mid = 1. - smoothstep(.018, .03 + w, x), wide = .055 * (1. - .75 * m), major = (1. - smoothstep(wide, wide + .03 + w * 2.6, .5 - side)) * (1. - .45 * m), rung = (x * .9 + z * .35) * 13. + 1.1 * sin(floor(k) * 7.) + .5 * vnoise(vAt.xz * 5.), thin = (1. - smoothstep(.05, .14 + w * 14., abs(fract(rung) - .5))) * (1. - smoothstep(.006, .03, w)), cells = vnoise(vAt.xz * 21.) * .6 + vnoise(vAt.xz * 47.) * .4;
          vein_ = max(mid, major); float edge = smoothstep(.9, 1., m) * .8 + smoothstep(.93, 1., vLeaf.y);
          vec3 c = mix(vec3(.035, .115, .022), vec3(.075, .19, .03), vnoise(vAt.xz * 1.1 + 3.) * .65 + cells * .35); c *= 1. - .22 * smoothstep(.12, .0, .5 - side) * (1. - major); c = mix(c, vec3(.24, .34, .09), max(vein_ * .8, thin * .22)); c = mix(c, vec3(.3, .075, .02), clamp(edge, 0., 1.) * .55); c = mix(c, vec3(.2, .15, .03), smoothstep(.72, .86, vnoise(vAt.xz * 2.3 + 11.)) * .4);
          diffuseColor.rgb = c; }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        { vec3 toEye = normalize(vViewPosition); float through = gl_FrontFacing == (dot(normal, vec3(viewMatrix[1].xyz)) > 0.) ? .35 : 1.; // sunlight through it, seen from below
          totalEmissiveRadiance += diffuseColor.rgb * vec3(1.5, 1.25, .35) * (.62 * (1. - uDusk) + .16) * through;
          totalEmissiveRadiance += vec3(.1, .78, .55) * vein_ * vein_ * (1. - .55 * abs(vLeaf.x)) * (.03 + .55 * uNight + .1 * uDusk) * (.6 + .4 * sin(uTime * 1.7 - vLeaf.y * 6. - abs(vLeaf.x) * 4.)); }`);
  });
}

/** Two ribbons of light air behind the wing's ends. */
function ribbons() {
  const N = 15, g = new THREE.BufferGeometry(), position = new Float32Array(N * 4 * 3), much = new Float32Array(N * 4), index = [], line = [[], []];
  for (let s = 0; s < 2; s++) for (let i = 0; i < N - 1; i++) { const a = (s * N + i) * 2; index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  for (let s = 0; s < 2; s++) for (let i = 0; i < N; i++) much[(s * N + i) * 2] = much[(s * N + i) * 2 + 1] = 1 - i / (N - 1);
  g.setAttribute('position', new THREE.BufferAttribute(position, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('much', new THREE.BufferAttribute(much, 1)); g.setIndex(index);
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uPower: { value: 0 } }, vertexShader: 'attribute float much; varying float vMuch; void main(){ vMuch = much; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }', fragmentShader: 'varying float vMuch; uniform float uPower; void main(){ gl_FragColor = vec4(vec3(.62, .8, .78) * vMuch * vMuch * uPower, 1.); }' });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.visible = false; mesh.renderOrder = 5; mesh.userData.unmirrored = true;
  return { mesh, clear() { line[0].length = line[1].length = 0; }, power: m.uniforms.uPower,
    push(tips) {
      tips.forEach((p, s) => { const l = line[s]; if (!l.length || l[0].distanceTo(p) > 0.28) l.unshift(p.clone()); else l[0].copy(p); if (l.length > N) l.pop();
        for (let i = 0; i < N; i++) { const q = l[Math.min(i, l.length - 1)], k = (s * N + i) * 6, w = 0.008 * (1 - i / N); position[k] = q.x; position[k + 1] = q.y - w; position[k + 2] = q.z; position[k + 3] = q.x; position[k + 4] = q.y + w; position[k + 5] = q.z; } });
      g.attributes.position.needsUpdate = true;
    } };
}

// -- where they wait, and the blooms ----------------------------------------------------------------------

function posts(scene, fine) {
  const kit = new Kit(77), lights = new Kit(78), WOOD = [0.42, 0.27, 0.15], PALE = [0.62, 0.45, 0.26];
  for (const p of PERCHES) { // a carved post at the rail, with an arm that holds the leaf over the edge
    kit.at.makeRotationY(p.yaw).setPosition(p.x, p.y, p.z); lights.at.copy(kit.at);
    const x = 1.3, z = 0.42;
    kit.pole([vec(x, -0.35, z), vec(x, 0.9, z), vec(x - 0.02, 1.9, z), vec(x - 0.1, 2.5, z - 0.02), vec(x - 0.38, 2.92, z - 0.06), vec(x - 0.85, 3.06, z - 0.12), vec(0.1, 2.9, z - 0.18), vec(-0.02, 2.66, z - 0.18), vec(0.08, 2.56, z - 0.16)], [0.085, 0.075, 0.068, 0.062, 0.055, 0.046, 0.034, 0.024, 0.014], fine ? 10 : 7, WOOD);
    for (const [y, r] of [[0.02, 0.15], [1.1, 0.1], [1.78, 0.092], [2.3, 0.09]]) kit.lathe([[r * 0.8, y - 0.04], [r, y - 0.02], [r, y + 0.02], [r * 0.8, y + 0.04]].map(([a, b]) => [a, b]), 12, PALE, { bend: () => 0 });
    // The rings were turned round the middle: move them to the post.
    const per = 4 * 13, first = kit.count - 4 * per; for (let i = first; i < kit.count; i++) { const o = vec(x, 0, z).applyAxisAngle(vec(0, 1, 0), p.yaw); kit.position[i * 3] += o.x; kit.position[i * 3 + 2] += o.z; }
    // A small board with a leaf cut into it, and a bud of light under the arm.
    kit.beam(vec(x - 0.02, 1.52, z + 0.09), vec(x - 0.02, 1.52, z + 0.05), 0.46, 0.34, PALE);
    lights.quad(vec(x - 0.18, 1.42, z + 0.093), vec(x - 0.03, 1.4, z + 0.093), vec(x + 0.14, 1.62, z + 0.093), vec(x - 0.06, 1.6, z + 0.093), [0, 0, 1, 1], [0.5, 1.1, 0.6]);
    lights.quad(vec(x + 0.14, 1.62, z - 0.0), vec(x - 0.03, 1.4, z - 0.0), vec(x - 0.18, 1.42, z - 0.0), vec(x - 0.06, 1.6, z - 0.0), [0, 0, 1, 1], [0.5, 1.1, 0.6]);
    lights.pole([vec(x - 0.62, 3.04, z - 0.1), vec(x - 0.64, 2.86, z - 0.1)], 0.006, 5, [0.2, 0.3, 0.1]);
    const bud = new THREE.SphereGeometry(0.062, 12, 9).scale(1, 1.35, 1); lights.add(bud, new THREE.Matrix4().makeTranslation(x - 0.64, 2.79, z - 0.1), [1.5, 1.05, 0.5]);
  }
  if (!kit.count) return;
  const wood = patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7 }), 'sailpost', shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = position;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vP; ${NOISE_GLSL}`).replace('#include <color_fragment>', '#include <color_fragment>\n{ float g = vnoise(vec2((vP.x + vP.z) * 46., vP.y * 3.)) * .6 + vnoise(vec2((vP.x - vP.z) * 110., vP.y * 7.)) * .4; diffuseColor.rgb *= .55 + .85 * g; }');
  });
  const a = new THREE.Mesh(kit.geometry(), wood), b = new THREE.Mesh(lights.geometry(), new THREE.MeshBasicMaterial({ vertexColors: true }));
  a.castShadow = a.receiveShadow = true; scene.add(a, b);
}

function blooms(scene, fine) {
  if (!BLOOMS.length) return () => {};
  const petals = new Kit(80), rnd = random(4141), rays = [], dust = { at: [], seed: [] };
  for (const b of BLOOMS) {
    b.y = heightAt(b.x, b.z); b.beat = rnd() * TAU;
    const on = (a, r, y) => { const x = b.x + Math.cos(a) * r, z = b.z + Math.sin(a) * r; return vec(x, Math.max(heightAt(x, z), b.y - 0.3) + y, z); };
    for (const [count, long, lift, wide, inner, outer] of [[8, 2.15, 0.1, 0.62, [0.62, 0.2, 0.42], [0.95, 0.52, 0.62]], [6, 1.35, 0.42, 0.42, [0.9, 0.42, 0.5], [1.2, 0.86, 0.7]]]) for (let k = 0; k < count; k++) {
      const a = (k + (count === 6 ? 0.5 : 0)) / count * TAU + rnd() * 0.12, l = long * (0.92 + rnd() * 0.16);
      petals.sheet((u, v) => { const s = u * 2 - 1, w = wide * Math.sin(Math.PI * Math.min(1, v * 0.93 + 0.05) ** 0.8) ** 0.8, r = 0.34 + v * (l - 0.34), y = 0.05 + lift * Math.sin(v * 2.5) + 0.12 * s * s * Math.sin(v * 3) + 0.03 * Math.sin(v * 16 + s * 3) * v; const c = on(a, r, y); return c.add(vec(-Math.sin(a) * s * w, 0, Math.cos(a) * s * w)); }, fine ? 8 : 4, fine ? 14 : 7, inner, { trim: (u, v) => inner.map((c, i) => mix(c, outer[i], smooth(0.1, 0.9, v)) * (1 - 0.3 * Math.exp(-(((u - 0.5) * 16) ** 2)))) });
    }
    petals.at.makeTranslation(b.x, b.y, b.z);
    petals.lathe([[0.62, -0.1], [0.6, 0.12], [0.5, 0.26], [0.42, 0.3], [0.36, 0.24], [0.3, 0.05], [0.001, -0.02]], fine ? 28 : 16, [0.5, 0.34, 0.12]);
    for (let k = 0; k < 14; k++) { const a = k / 14 * TAU; petals.pole([vec(Math.cos(a) * 0.45, 0.28, Math.sin(a) * 0.45), vec(Math.cos(a) * 0.5, 0.52, Math.sin(a) * 0.5), vec(Math.cos(a + 0.2) * 0.6, 0.68 + 0.08 * (k % 2), Math.sin(a + 0.2) * 0.6)], [0.012, 0.009, 0.02], 5, [1.6, 1.15, 0.45]); }
    petals.at.identity();
    const g = new THREE.CylinderGeometry(3.3, 0.55, COLUMN, fine ? 40 : 22, 1, true).translate(b.x, b.y + COLUMN / 2 + 0.2, b.z); g.deleteAttribute('normal'); g.setAttribute('mid', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 3).map((_, i) => [b.x, b.y, b.z][i % 3]), 3)); rays.push(g);
    for (let k = 0; k < (fine ? 110 : 48); k++) { dust.at.push(b.x, b.y, b.z); dust.seed.push(rnd(), rnd(), rnd()); }
  }
  const skin = patch(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.5 }), 'bloom', shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime; varying vec3 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = position; transformed.y += .05 * sin(uTime * 1.5 + position.x * .7) * smoothstep(.1, .5, normal.y);');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vP; uniform float uTime, uDusk, uNight; ${NOISE_GLSL}`).replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= diffuseColor.rgb; diffuseColor.rgb *= .75 + .5 * vnoise(vP.xz * 9.);')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * (.14 + .5 * uDusk + .7 * uNight);');
  });
  const mesh = new THREE.Mesh(petals.geometry(), skin); mesh.receiveShadow = true; scene.add(mesh);
  const column = new THREE.Mesh(joined(rays), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uTime: time, uDark: { value: 0 } },
    vertexShader: 'attribute vec3 mid; varying vec3 vOut, vAt; varying vec2 vU; void main(){ vAt = position; vOut = vec3(position.x - mid.x, 0., position.z - mid.z); vU = uv; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec3 vOut, vAt; varying vec2 vU; uniform float uTime, uDark; ${NOISE_GLSL} void main(){ vec3 to = vAt - cameraPosition; float e = pow(abs(dot(normalize(vOut.xz), normalize(to.xz))), 1.6), h = vU.y, s = smoothstep(.42, .85, vnoise(vec2(vU.x * 14. + h * 5., h * 16. - uTime * 1.5)) * .65 + vnoise(vec2(vU.x * 33. - h * 9., h * 40. - uTime * 3.4)) * .45);
      gl_FragColor = vec4(mix(vec3(.5, .52, .4), vec3(.6, .32, .55), uDark) * e * s * smoothstep(0., .02, h) * pow(1. - h, 1.4) * .34 * smoothstep(110., 60., length(to)) * smoothstep(1., 4., length(to)), 1.); }` }));
  const points = new THREE.BufferGeometry(); points.setAttribute('position', new THREE.Float32BufferAttribute(dust.at, 3)); points.setAttribute('seed', new THREE.Float32BufferAttribute(dust.seed, 3));
  const seeds = new THREE.Points(points, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uTime: time, uDark: column.material.uniforms.uDark },
    vertexShader: `attribute vec3 seed; uniform float uTime; varying float vMuch; void main(){ float k = fract(seed.x + uTime * (.06 + .05 * seed.y)), y = k * k * ${COLUMN.toFixed(1)} * .5 + k * ${(COLUMN * 0.5).toFixed(1)}, r = (.3 + 2.8 * k) * sqrt(seed.z), a = seed.y * 6.283 + uTime * (.9 - .5 * k) + k * 5.; vec4 p = viewMatrix * vec4(position + vec3(cos(a) * r, y + .3, sin(a) * r), 1.);
      vMuch = smoothstep(0., .04, k) * smoothstep(1., .7, k) * (.6 + .4 * sin(uTime * 3. + seed.x * 60.)); gl_Position = projectionMatrix * p; gl_PointSize = clamp((1.6 + 2.4 * seed.y) * 26. / -p.z, 1.2, 9.) * step(-p.z, 90.); }`,
    fragmentShader: 'varying float vMuch; uniform float uDark; void main(){ float d = length(gl_PointCoord - .5); gl_FragColor = vec4(mix(vec3(1., .86, .5), vec3(1., .6, .85), uDark) * smoothstep(.5, .05, d) * vMuch * .8, 1.); }' }));
  seeds.frustumCulled = false;
  column.renderOrder = seeds.renderOrder = 4; column.userData.unmirrored = seeds.userData.unmirrored = true;
  byHour(k => { column.material.uniforms.uDark.value = k; });
  scene.add(column, seeds);
  return eye => { const close = eye.y < 90 && BLOOMS.some(b => Math.hypot(b.x - eye.x, b.z - eye.z) < 110); mesh.visible = column.visible = seeds.visible = close; };
}
function joined(list) {
  const out = new THREE.BufferGeometry(), index = []; let base = 0;
  for (const name of Object.keys(list[0].attributes)) { const size = list[0].attributes[name].itemSize; out.setAttribute(name, new THREE.Float32BufferAttribute(list.flatMap(g => [...g.attributes[name].array]), size)); }
  for (const g of list) { for (const i of g.index.array) index.push(i + base); base += g.attributes.position.count; }
  out.setIndex(index); return out;
}

// -- flying -----------------------------------------------------------------------------------------------

export function addGliding(scene, quality) {
  const fine = quality.town === 1, [wing, stems] = sail(fine), skin = leafSkin(), stem = patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 }), 'sailstem', () => {});
  const leaf = () => { const g = new THREE.Group(), a = new THREE.Mesh(wing, skin), b = new THREE.Mesh(stems, stem); a.castShadow = true; g.add(a, b); g.rotation.order = 'YXZ'; scene.add(g); return g; };
  posts(scene, fine);
  const look_ = blooms(scene, fine), mine = leaf(), gone = leaf(), air = ribbons(), tip = [vec(), vec()], ahead = vec();
  mine.visible = gone.visible = false;
  scene.add(air.mesh);
  for (const [i, p] of PERCHES.entries()) { p.leaf = leaf(); p.leaf.position.set(p.x, p.y + HOLD + 0.36, p.z); p.beat = i * 1.7; p.grown = 1; }
  let left = 9, told = 0, taught = false, clock = 0;
  const s = { v: 0, vy: 0, turn: 0, bank: 0, pitch: 0, t: 0, hand: 1, breath: 0, stuck: 0, free: 0, idle: 9, up: null, far: 0, flap: 0 };
  const act = { L: [168, 9, 14, 0], R: [168, 9, 14, 0], hang: 0, sit: 0, bow: 0 };

  function land(p, floor, sound) {
    ride.on = false; if (s.wake) { wakes.value[12].set(1e4, 1e4, 0, 1); s.wake = false; } s.skim = 0; p.at.y = floor; p.grounded = true; p.rise = 0; p.v.set(Math.sin(p.yaw) * s.v * 0.55, 0, Math.cos(p.yaw) * s.v * 0.55); p.spin = p.turn = 0;
    sound?.land?.(floor < -0.1);
    letGo(p);
  }
  function letGo(p) { mine.visible = false; gone.visible = true; gone.position.copy(mine.position); gone.rotation.copy(mine.rotation); gone.scale.setScalar(1); left = 0; s.far && (s.back = s.far); }
  function take(p, look, yaw, mode) {
    ride.on = true; Object.assign(s, { v: 3, vy: 3.6, turn: 0, bank: 0, pitch: 0, t: 0, breath: 2, stuck: 0, free: 0.75, idle: 9, up: mode, far: look.far, back: 0, flap: 1 });
    p.grounded = false; p.yaw = yaw; mine.visible = true; mine.scale.setScalar(1); air.clear();
  }

  const ride = {
    on: false, act, state: s, perches: PERCHES, blooms: BLOOMS,
    /** Lets her fly for a moment. True while she does. */
    step(dt, input, p, look, { say, sound } = {}) {
      if (s.back) { look.far += (s.back - look.far) * (1 - Math.exp(-2 * dt)); if (Math.abs(s.back - look.far) < 0.05) s.back = 0; }
      if (!ride.on) {
        const perch = PERCHES.find(q => q.grown > 0.8 && Math.hypot(p.at.x - q.x, p.at.z - q.z) < 1.5 && Math.abs(p.at.y - q.y) < 1), bloom = !perch && p.at.y < 25 && BLOOMS.find(b => Math.hypot(p.at.x - b.x, p.at.z - b.z) < 1.7 && Math.abs(p.at.y - b.y) < 1.2);
        if ((perch || bloom) && told !== (perch || bloom)) { told = perch || bloom; say?.(perch ? 'A sail leaf, full of wind. Jump, and it carries you.' : 'A wind bloom. Jump, and its breath lifts you.'); }
        if (!perch && !bloom) told = 0;
        if (!input.jump || !p.grounded || !(perch || bloom)) return false;
        input.jump = false;
        if (perch) { perch.grown = 0; perch.wait = 5; take(p, look, perch.yaw, null); look.yaw += near(perch.yaw - look.yaw) * 0.35; } else take(p, look, look.yaw, bloom);
        sound?.open?.();
      }
      s.t += dt; s.breath -= dt; s.free -= dt; s.flap *= Math.exp(-2.4 * dt);
      const at = p.at, barks = barkNear(at.x, at.z, 15), x_ = clamp(input.x, -1, 1), y_ = clamp(input.y, -1, 1);
      if (input.lookX || input.lookY) s.idle = 0; else s.idle += dt;
      if (s.up) { // carried up inside a bloom's breath, turning slowly
        const b = s.up, k = 1 - Math.exp(-1.8 * dt), a = s.t * 0.9, top = b.y + COLUMN - 3;
        s.vy += (mix(9.5, 3, smooth(top - 9, top, at.y)) - s.vy) * (1 - Math.exp(-1.5 * dt));
        at.x += (b.x + Math.cos(a) * 0.5 - at.x) * k; at.z += (b.z + Math.sin(a) * 0.5 - at.z) * k; at.y += s.vy * dt;
        p.yaw += (0.35 + near(look.yaw - p.yaw) * 1.2) * dt; s.v = 2; s.bank += (0.12 - s.bank) * k; s.pitch += (-0.12 - s.pitch) * k;
        if (at.y > top || (input.jump && s.t > 0.8)) { s.up = null; s.free = 0; s.v = 4.5; s.t = 0.8; }
      } else {
        const wide = (o, d) => bump(at.x + Math.sin(p.yaw + o) * d, at.y + s.vy * d / Math.max(4, s.v) * 0.8, at.z + Math.cos(p.yaw + o) * d, barks);
        // It feels what is in the way before she does, and leans to the open side.
        let dodge = 0;
        if (s.free <= 0) for (const far of [2.2, 4.5, 7.5, 11]) if (wide(0, far)) {
          for (const o of [0.35, -0.35, 0.7, -0.7, 1.1, -1.1, 1.6, -1.6]) if (!wide(o * s.hand, far) && !wide(o * s.hand, far * 0.55)) { s.hand *= Math.sign(o) || 1; dodge = s.hand * mix(2.6, 0.75, far / 11); break; }
          break;
        }
        const wet = heightAt(at.x, at.z) < -0.6 && footing(at.x, at.z, at.y).y < -0.6, floor = wet ? 0.2 : Math.max(footing(at.x, at.z, at.y).y, -1.2), gap = at.y - floor, close = s.t > 1.2 ? smooth(3.4, 0.3, gap) : 0, high = smooth(80, 150, at.y);
        if (wet && gap < 1.6 && !dodge && !x_) { // over deep water she skims along on her heels, towards the nearest bank
          let best = null; for (let d = 3; d < 34 && !best; d += 3) for (const o of [0, 0.4, -0.4, 0.8, -0.8, 1.3, -1.3, 1.9, -1.9, 2.6, -2.6]) if (heightAt(at.x + Math.sin(p.yaw + o) * d, at.z + Math.cos(p.yaw + o) * d) > -0.4) { best = o; break; }
          if (best) dodge = clamp(best * 1.6, -1.1, 1.1);
        }
        const lift = BLOOMS.some(b => at.y > b.y + 1 && at.y < b.y + COLUMN - 4 && Math.hypot(at.x - b.x, at.z - b.z) < 3.4) ? 8.5 : 0;
        s.v += (mix(9 + (y_ > 0 ? 5 : 3.2) * y_, wet ? 6.4 : 4.6, close) - s.v) * (1 - Math.exp(-(s.v < 6 ? 2.2 : 1.1) * dt));
        const sink = mix(-1.75 - (y_ > 0 ? 4.6 : 0.85) * y_ - high * (y_ < 0 ? 3 : 8), -1.1, close) + lift + 0.3 * Math.sin(s.t * 0.9);
        s.vy += (sink - s.vy) * (1 - Math.exp(-(s.t < 1 ? 1.4 : 1.8) * dt));
        s.turn += ((dodge || -x_ * 1.25) + (dodge ? -x_ * 0.3 : 0) - s.turn) * (1 - Math.exp(-(dodge ? 6 : 3.2) * dt));
        p.yaw += s.turn * dt;
        s.bank += (clamp(-s.turn * 0.42, -0.62, 0.62) - s.bank) * (1 - Math.exp(-4 * dt));
        s.pitch += (clamp(-s.vy * 0.055 - close * 0.35, -0.4, 0.5) - s.pitch) * (1 - Math.exp(-3 * dt));
        if (input.jump && s.t > 0.6) {
          if (gap < 4 && !wet) { ride.on = false; p.rise = Math.max(s.vy, -2); p.v.set(Math.sin(p.yaw) * s.v, 0, Math.cos(p.yaw) * s.v).multiplyScalar(0.6); letGo(p); return false; }
          if (s.breath < 0) { s.vy = Math.max(s.vy, 0) + 3.4; s.breath = 2.4; s.flap = 1; sound?.open?.(); } // one beat of the wing
        }
        const go = (o, k) => { const d = s.v * k * dt, x = at.x + Math.sin(p.yaw + o) * d, z = at.z + Math.cos(p.yaw + o) * d; if (s.free <= 0 && bump(x, at.y + Math.max(0, s.vy * dt), z, barks, 0.7)) return false; at.x = x; at.z = z; return true; };
        if (!go(0, 1)) {
          s.stuck += dt;
          const o = [0.6, -0.6, 1.2, -1.2, 1.9, -1.9, 2.6, -2.6, Math.PI].find(o => go(o * s.hand, 0.6));
          if (o !== undefined) { p.yaw += Math.sign(o) * s.hand * 2.6 * dt; s.v *= Math.exp(-1.5 * dt); } else { s.v *= Math.exp(-4 * dt); p.yaw += 2 * s.hand * dt; }
          if (s.stuck > 2.2) { s.stuck = 0; s.free = 0.8; p.yaw += Math.PI * 0.8; }
        } else s.stuck = Math.max(0, s.stuck - dt * 0.7);
        // Over a rail she is lifted a hand's breadth, and then she is down.
        const under = deckAt(at.x, at.z, at.y + 0.15);
        if (s.t > 1.2 && at.y - under < 1.15 && deckAt(at.x, at.z, at.y + 0.15, RAIL + 0.15) < under - 0.5) s.vy = Math.max(s.vy, 1.6);
        at.y += s.vy * dt;
        const ground = wet ? 0.2 + 0.05 * Math.sin(s.t * 7) : Math.max(footing(at.x, at.z, at.y).y, -1.2);
        if (wet && at.y <= ground + 0.25) { // spray, and a long wake
          at.y = Math.max(at.y, ground); s.vy = Math.max(s.vy, 0); s.skim = 1;
        } else s.skim = Math.max(0, (s.skim || 0) - dt * 2);
        if (!wet && s.t > 0.9 && at.y <= ground + 0.03 && s.vy <= 0.05) { land(p, Math.max(ground, footing(at.x, at.z, at.y).y), sound); return false; }
        if (at.y < ground) at.y = ground;
      }
      if (s.skim > 0) { wakes.value[12].set(at.x, at.z, Math.sin(p.yaw), Math.cos(p.yaw)); wakes.value[13].set(s.v * 0.4 * s.skim, 0, 1.9, 0); if (s.t % 0.28 < dt) sound?.skim?.(); } else if (s.wake) wakes.value[12].set(1e4, 1e4, 0, 1);
      s.wake = s.skim > 0;
      p.v.set(Math.sin(p.yaw) * s.v, 0, Math.cos(p.yaw) * s.v); p.turn = s.turn; p.rise = s.vy; p.grounded = false;
      if (!taught && s.t > 2.2) { taught = true; say?.(input.touch ? 'Steer with your thumb. Forward dives, back floats.' : 'Steer with the keys. Forward dives, back floats.'); }
      // The eye follows from further off.
      if (s.idle > 1.1) { look.yaw += near(p.yaw - look.yaw) * (1 - Math.exp(-1.7 * dt)); look.pitch += (clamp(0.16 + s.pitch * 0.5, 0.02, 0.42) - look.pitch) * (1 - Math.exp(-1.2 * dt)); }
      look.far += (Math.max(6.4, s.far) - look.far) * (1 - Math.exp(-1.4 * dt));
      sound?.wind?.(clamp(s.v / 12 + Math.abs(s.vy) / 14));
      return true;
    },
    /** After she has moved: her pose and the leaf over her. */
    hold(group, p) { group.rotation.set(s.pitch * 0.75, p.yaw, s.bank, 'YXZ'); },
    update(dt, p, eye) {
      clock += dt; look_(eye);
      const k = ride.on ? Math.min(1, act.hang + dt * 4.5) : Math.max(0, act.hang - dt * 6); act.hang = k; act.L[3] = act.R[3] = k * k * (3 - 2 * k);
      if (ride.on) {
        mine.rotation.set(s.pitch, p.yaw, s.bank); mine.position.set(0, HOLD * p.tall, 0.02).applyEuler(ahead_.set(s.pitch * 0.75, p.yaw, s.bank)).add(p.at);
        const open = smooth(0, 0.4, s.t), beat = 1 + 0.16 * s.flap * Math.sin(s.t * 13); mine.scale.set(mix(0.55, 1, open) * (2 - beat), beat, 1);
        mine.updateMatrixWorld();
        tip[0].set(2.7, -0.28, -0.55).applyMatrix4(mine.matrixWorld); tip[1].set(-2.7, -0.28, -0.55).applyMatrix4(mine.matrixWorld); air.push(tip);
      }
      air.mesh.visible = ride.on || air.power.value > 0.01; air.power.value += ((ride.on ? 0.1 + 0.3 * smooth(6, 13, s.v) + 0.25 * Math.abs(s.bank) : 0) - air.power.value) * (1 - Math.exp(-3 * dt));
      if (gone.visible) { left += dt; gone.position.y += (0.6 + left * 2.4) * dt; gone.position.x += Math.sin(gone.rotation.y) * 3 * dt; gone.position.z += Math.cos(gone.rotation.y) * 3 * dt; gone.rotation.y += 0.9 * dt; gone.rotation.z = 0.35 * Math.sin(left * 2.2); gone.rotation.x += (-0.5 - gone.rotation.x) * dt; gone.scale.setScalar(Math.max(0.01, 1 - smooth(1.6, 4.4, left))); if (left > 4.4) gone.visible = false; }
      for (const q of PERCHES) { // they sway, and a new one unfolds where one was taken
        if (q.grown < 1) { if ((q.wait -= dt) < 0) q.grown = Math.min(1, q.grown + dt / 4); }
        const l = q.leaf, shown = q.grown > 0.01 && Math.hypot(eye.x - q.x, eye.z - q.z, eye.y - q.y) < 120; l.visible = shown;
        if (shown) { l.scale.setScalar(smooth(0, 1, q.grown) * (1 + 0.03 * Math.sin(q.grown * 9))); l.rotation.set(-0.06 + 0.05 * Math.sin(clock * 0.9 + q.beat), q.yaw + 0.06 * Math.sin(clock * 0.53 + q.beat), 0.07 * Math.sin(clock * 0.71 + q.beat * 2)); }
      }
    },
  };
  const ahead_ = new THREE.Euler(0, 0, 0, 'YXZ');
  return ride;
}
