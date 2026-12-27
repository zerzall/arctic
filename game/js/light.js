// Sunlight across the whole valley: one fine shadow picture near the player, redrawn
// every frame, and one of the great trees over all the land, drawn once. Openings in the
// canopy are laid out here too, so that the sun reaches the places that matter.
import * as THREE from 'three';
import { FALLS, HALF, PATHS, PLACES, SIZE, fbm, heightAt, random, riverAt, smooth } from './world.js';
import { MOTHER } from './old.js';
import { PRAYER } from './prayer.js';
import { BRIDGES, DECK, TERRACE, TREES, inHall, rim } from './decks.js';
import { SUN, lampMap, patch } from './shading.js';

const SLANT = { x: SUN.x / SUN.y, z: SUN.z / SUN.y };
/** Where the sunbeam through a point meets the ground at height 0. */
export const groundSpot = (x, y, z) => [x - SLANT.x * y, z - SLANT.z * y];

const N = 256, open = new Uint8Array(N * N);
const uOpen = { value: null };
export function openAt(x, y, z) {
  const [gx, gz] = groundSpot(x, y, z), i = Math.floor((gx / SIZE + 0.5) * N), j = Math.floor((gz / SIZE + 0.5) * N);
  return i < 0 || j < 0 || i >= N || j >= N ? 1 : open[j * N + i] / 255;
}

/** Holes in the leaves, each a spot on the ground that the sun should reach. */
export function layOpenings() {
  const holes = [], rnd = random(515);
  const hole = (x, y, z, r) => holes.push([...groundSpot(x, y, z), r]);
  Object.values(TREES).forEach(t => { for (let k = 0; k < 5; k++) { const a = k * 2.4 + 0.4; hole(t.x + Math.cos(a) * DECK * 0.62, t.y + 1, t.z + Math.sin(a) * DECK * 0.62, t.stump ? 8 : 4.6); } });
  for (const b of BRIDGES) for (const s of [0.3, 0.52, 0.72]) hole(b.p.x + (b.q.x - b.p.x) * s, b.p.y, b.p.z + (b.q.z - b.p.z) * s, 4.2);
  hole(TREES.stair.x + 20, 3, TREES.stair.z + 9, 8); // the foot of the ramp
  for (const [p, r] of [[PLACES.landing, 9], [PLACES.stones, 10], [PLACES.bridge, 9], [PLACES.elder, 6]]) hole(p.x + 3, heightAt(p.x, p.z), p.z - 2, r);
  for (const f of FALLS) for (const [y, r] of [[0, f.width * 1.5], [f.high * 0.5, f.width * 1.2], [f.high, f.width]]) hole(f.x + f.dx * 6, y, f.z + f.dz * 6, r);
  for (const line of PATHS) for (let i = 3; i < line.length; i += 6) if (rnd() < 0.8) hole(line[i][0] + (rnd() - 0.5) * 7, heightAt(...line[i]) + 1, line[i][1] + (rnd() - 0.5) * 7, 2 + rnd() * 3);
  for (let j = 0; j < N; j++) {
    for (let i = 0; i < N; i++) {
      const x = ((i + 0.5) / N - 0.5) * SIZE, z = ((j + 0.5) / N - 0.5) * SIZE;
      let v = smooth(0.5, 0.57, fbm(x * 0.075 + 31, z * 0.075 + 7, 3)); // chance gaps, a few steps wide
      v = Math.max(v, smooth(6.5, 2.5, riverAt(x, z).d) * smooth(0.4, 0.55, fbm(x * 0.05 + 3, z * 0.05 + 17, 2)));
      for (const [hx, hz, r] of holes) {
        const d = Math.hypot(hx - x, hz - z);
        if (d < r * 1.3) v = Math.max(v, smooth(r * 1.3, r * 0.7, d + (fbm(x * 0.3, z * 0.3, 2) - 0.5) * r * 0.9));
      }
      open[j * N + i] = v * 255;
    }
  }
  const map = new THREE.DataTexture(open, N, N, THREE.RedFormat);
  map.magFilter = map.minFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  uOpen.value = map;
}

/** Shade that is absent where the canopy is open. Leaves are cut out as they look; boughs vanish only high up. */
function shadeOf(options, key, test) {
  return patch(new THREE.MeshDepthMaterial(options), key, shader => {
    shader.uniforms.uOpen = uOpen;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vSpot;')
      .replace('#include <project_vertex>', `#include <project_vertex>
        vec4 inWorld = vec4(transformed, 1.);
        #ifdef USE_INSTANCING
          inWorld = instanceMatrix * inWorld;
        #endif
        inWorld = modelMatrix * inWorld;
        vSpot = vec3((inWorld.xz - vec2(${SLANT.x.toFixed(5)}, ${SLANT.z.toFixed(5)}) * inWorld.y) / ${SIZE.toFixed(1)} + .5, inWorld.y);`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vSpot; uniform sampler2D uOpen;')
      .replace('#include <alphatest_fragment>', `#include <alphatest_fragment>\nif (${test}) discard;`);
  });
}
export const leafShade = map => shadeOf({ map, alphaTest: 0.4, side: THREE.DoubleSide }, 'leaf-shade', 'texture2D(uOpen, vSpot.xy).r > .5');
export const barkShade = () => shadeOf({}, 'bark-shade', 'vSpot.z > 46. && texture2D(uOpen, vSpot.xy).r > .5');

/** Thin things that lie on each other, such as locks of hair, must not speckle one another with shade: only what is `metres` nearer to the sun counts. */
export const slack = (material, metres) => { material.defines = { ...material.defines, SHADE_SLACK: (metres / 149).toFixed(6) }; };

/** Teach the lighting code to take both shadow pictures for the one sun. */
const DISC = Array.from({ length: 12 }, (_, i) => { const r = Math.sqrt((i + 0.5) / 12), a = i * 2.399963; return `vec2(${(Math.cos(a) * r).toFixed(4)}, ${(Math.sin(a) * r).toFixed(4)})`; }).join(', ');
/** Shade as it falls in the open: crisp right under a thing, soft where leaves far above let the sun through. */
const SOFT = /* glsl */`
  const vec2 sunDisc[12] = vec2[12](${DISC});
  float sunTaps(sampler2DShadow map, vec3 at, vec2 wide){ float sum = 0.; for (int i = 0; i < 9; i++) sum += texture(map, vec3(at.xy + sunDisc[i] * wide, at.z)); return sum / 9.; }
  float softShade(sampler2DShadow map, vec2 size, float bias, vec4 at){
    vec3 p = at.xyz / at.w; p.z += bias; vec2 texel = 1. / size;
    float all = sunTaps(map, p, texel * 1.7);
    vec3 above = p; above.z -= ${(3.2 / 149).toFixed(5)}; // what is more than three metres nearer to the sun
    float turn = (interleavedGradientNoise(gl_FragCoord.xy) - .5) * .5, c = cos(turn), s = sin(turn), wide = 0.; mat2 spin = mat2(c, s, -s, c);
    for (int i = 0; i < 12; i++) wide += texture(map, vec3(above.xy + spin * sunDisc[i] * texel * 4.6, above.z)); wide /= 12.;
    return min(wide, 1. - max(sunTaps(map, above, texel * 1.7) - all, 0.));
  }`;
export function installSun(fine) {
  const C = THREE.ShaderChunk, at = C.lights_fragment_begin.indexOf('#if ( NUM_DIR_LIGHTS > 0 )');
  let head = C.lights_fragment_begin.slice(0, at), body = C.lights_fragment_begin.slice(at);
  if (fine) C.shadowmap_pars_fragment = C.shadowmap_pars_fragment.replace('float getShadow( sampler2DShadow', SOFT.replace(/\n/g, '\n\t\t') + '\n\t\tfloat getShadow( sampler2DShadow');
  else C.shadowmap_pars_fragment = C.shadowmap_pars_fragment.replaceAll('interleavedGradientNoise( gl_FragCoord.xy ) * PI2', '0.6'); // on a small screen the turning taps weave a net over every soft edge of shade
  const call = k => `getShadow( directionalShadowMap[ ${k} ], directionalLightShadows[ ${k} ].shadowMapSize, directionalLightShadows[ ${k} ].shadowIntensity, directionalLightShadows[ ${k} ].shadowBias, directionalLightShadows[ ${k} ].shadowRadius, vDirectionalShadowCoord[ ${k} ] )`;
  body = body.replace('#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )', `#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 1 && UNROLLED_LOOP_INDEX == 0
      if ( receiveShadow ) {
        vec2 rim = abs( vDirectionalShadowCoord[ 0 ].xy - .5 ) * 2.;
        float past = smoothstep( .82, .98, max( rim.x, rim.y ) );
        #if ${fine ? 1 : 0} && defined( SHADOWMAP_TYPE_PCF )
          float lit = 1.; { vec3 far = vDirectionalShadowCoord[ 1 ].xyz / vDirectionalShadowCoord[ 1 ].w; far.z += directionalLightShadows[ 1 ].shadowBias;
            if ( all( greaterThan( far.xy, vec2( 0. ) ) ) && all( lessThan( far, vec3( 1. ) ) ) ) lit = mix( 1., sunTaps( directionalShadowMap[ 1 ], far, 1.6 / directionalLightShadows[ 1 ].shadowMapSize ), directionalLightShadows[ 1 ].shadowIntensity ); }
        #else
        float lit = ${call(1)};
        #endif
        #if ${fine ? 1 : 0} && ! defined( DOUBLE_SIDED ) && defined( SHADOWMAP_TYPE_PCF )
          if ( past < 1. ) lit = min( lit, mix( 1., softShade( directionalShadowMap[ 0 ], directionalLightShadows[ 0 ].shadowMapSize, directionalLightShadows[ 0 ].shadowBias - SHADE_SLACK, vDirectionalShadowCoord[ 0 ] ), directionalLightShadows[ 0 ].shadowIntensity * ( 1. - past ) ) );
        #else
        if ( past < 1. ) lit = min( lit, mix( ${call(0).replace('directionalLightShadows[ 0 ].shadowBias', 'directionalLightShadows[ 0 ].shadowBias - SHADE_SLACK')}, 1., past ) );
        #endif
        directLight.color *= lit;
      }
    #elif defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS < 2 && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )`)
    .replace('RE_Direct( directLight', `#if defined( SUN_HELD ) && UNROLLED_LOOP_INDEX == 0
      directLight.color *= 1. - SUN_HELD; // what a material itself knows to lie in the shade
    #endif
    #if NUM_DIR_LIGHT_SHADOWS < 2 || UNROLLED_LOOP_INDEX == 0
      RE_Direct( directLight`)
    .replace('material, reflectedLight );', 'material, reflectedLight );\n\t\t#endif');
  C.lights_fragment_begin = '#ifndef SHADE_SLACK\n#define SHADE_SLACK 0.\n#endif\n' + head + body;
  // Light bounces about between moss, water and trunks near the ground, so shade is softer there. People are lit apart.
  C.lights_fragment_end += /* glsl */`
    #ifndef OWN_LIGHT
      reflectedLight.indirectDiffuse *= 1. + vec3(.95, .85, .6) * smoothstep(24., 5., cameraPosition.y - dot(viewMatrix[1].xyz, vViewPosition));
    #endif`;
}

const pools = [];
/** Something that sheds lamplight on what is round it. */
export const addPool = (at, power = 1) => pools.push([at, power]);
/** Draw every lamp's light into one map (see shading.js), so that hundreds can shine at the price of one. */
export function paintLamps(more) {
  const n = 512, cell = SIZE / n, data = new Float32Array(n * n * 3 * 4), reach = 9;
  for (const [p, power] of [...pools, ...more.map(q => [q, 1])]) {
    for (let layer = 0; layer < 3; layer++) {
      if (p.y < [-99, 21, 48][layer] - 7 || p.y > [28, 53, 999][layer]) continue;
      const cx = (p.x + HALF) / cell - 0.5, cz = (p.z + HALF) / cell - 0.5, w = Math.ceil(reach / cell);
      for (let j = Math.max(0, Math.floor(cz) - w); j <= Math.min(n - 1, cz + w); j++) for (let i = Math.max(0, Math.floor(cx) - w); i <= Math.min(n - 1, cx + w); i++) {
        const dx = (cx - i) * cell, dz = (cz - j) * cell, d2 = dx * dx + dz * dz, edge = Math.max(0, 1 - d2 / (reach * reach)), k = power * edge * edge / (d2 + 1.7), o = ((layer * n + j) * n + i) * 4;
        data[o] += k; data[o + 1] += k * p.y; data[o + 2] += k * dx; data[o + 3] += k * dz;
      }
    }
  }
  const half = Uint16Array.from(data, THREE.DataUtils.toHalfFloat), map = new THREE.DataTexture(half, n, n * 3, THREE.RGBAFormat, THREE.HalfFloatType);
  map.magFilter = map.minFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  lampMap.value = map;
}

/** The second picture's light: it adds no light of its own, only the great trees' shade. */
export function farSun(size) {
  const l = new THREE.DirectionalLight(0x000000, 1), c = l.shadow.camera;
  l.castShadow = true;
  l.position.copy(SUN).multiplyScalar(520);
  l.shadow.mapSize.set(size, Math.round(size * 0.72));
  l.shadow.autoUpdate = false;
  l.shadow.bias = -0.0011;
  l.shadow.normalBias = 0.25;
  l.shadow.radius = 1.6;
  const wide = HALF * (Math.abs(SUN.x) + Math.abs(SUN.z)) / Math.hypot(SUN.x, SUN.z) + 4;
  Object.assign(c, { left: -wide, right: wide, bottom: -wide * SUN.y - 4, top: wide * SUN.y + 52, near: 60, far: 900 });
  c.updateProjectionMatrix();
  c.layers.enableAll();
  return l;
}

/** Draw the great trees' shade once: only what is marked big casts here, and nothing else does afterwards. */
export function bakeShade(renderer, scene, light, lights, stand) {
  const eye = new THREE.PerspectiveCamera(), blank = new THREE.WebGLRenderTarget(4, 4), kept = [];
  eye.layers.set(9);
  for (const l of lights) l.layers.enable(9);
  scene.add(...stand);
  scene.traverse(o => { if (o.isMesh) { kept.push([o, o.castShadow, o.visible]); o.castShadow = !!o.userData.big; o.visible = true; } });
  const still = lights.filter(l => l !== light && l.shadow).map(l => { const was = l.shadow.autoUpdate; l.shadow.autoUpdate = false; return [l, was]; });
  light.shadow.needsUpdate = true;
  renderer.setRenderTarget(blank);
  renderer.render(scene, eye);
  renderer.setRenderTarget(null);
  blank.dispose();
  for (const [l, was] of still) l.shadow.autoUpdate = was;
  for (const [o, cast, seen] of kept) { o.castShadow = cast && !o.userData.big; o.visible = seen; }
  scene.remove(...stand);
  for (const l of lights) l.layers.disable(9);
}

/** Plain shapes that stand in for the town while its far shade is drawn. */
export function townShade() {
  const m = new THREE.MeshBasicMaterial(), out = [];
  const add = (g, x, y, z) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.userData.big = true; o.updateMatrixWorld(); out.push(o); };
  for (const t of Object.values(TREES)) add(new THREE.CylinderGeometry(rim(t) - 0.2, rim(t) - 0.2, 0.2, 24), t.x, t.y - 0.3, t.z);
  for (const b of BRIDGES) {
    const g = new THREE.BoxGeometry(2, 0.1, b.to - b.from);
    g.rotateY(Math.atan2(b.dx, b.dz));
    const s = (b.from + b.to) / 2;
    add(g, b.p.x + b.dx * s, (b.p.y + b.q.y) / 2 - b.sag * 0.6, b.p.z + b.dz * s);
  }
  const h = inHall(0, 0), P = TERRACE.apothem;
  for (const [r, low, top] of [[P, -TERRACE.rise, 0], [PRAYER.walk, 4.4, 5.1], [PRAYER.a + 0.3, 0, PRAYER.high + 0.6], [PRAYER.drum + 0.6, PRAYER.high, PRAYER.high + PRAYER.light]]) add(new THREE.CylinderGeometry(r, r, top - low, 24), h.x, h.y + (low + top) / 2, h.z);
  add(new THREE.SphereGeometry(PRAYER.drum + 0.8, 24, 12), h.x, h.y + PRAYER.high + PRAYER.light + 2.6, h.z);
  add(new THREE.CylinderGeometry(16, 16, 70, 24), MOTHER.x, MOTHER.level + 35, MOTHER.z); // no sun finds its way into her hall
  out.at(-1).material = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
  return out;
}
