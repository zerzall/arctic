// The ground: one height grid cut into tiles, painted by slope, path, shore and shade.
import * as THREE from 'three';
import { CELLS, HALF, SIZE, clamp, fbm, flowGrid, heightAt, heights, noise, pathAt, smooth, solids } from './world.js';
import { RUIN } from './secrets.js';
import { ROCK, rockDepth } from './deep.js';
import { CLOSE_GLSL, NOISE_GLSL, RINGS_GLSL, ROOF, patch, STEPS_GLSL, PEBBLES_GLSL } from './shading.js';

const N = CELLS + 1;
export const ground = { heights: { value: null }, map: { value: null }, flow: { value: null } };

/** r: path, g: shore, b: shade from trunks, a: how well grass grows. */
export function paintGround(keepClear) {
  const size = 512, data = new Uint8Array(size * size * 4);
  const shade = new Float32Array(size * size).fill(1);
  const toPixel = v => (v + HALF) / SIZE * size;
  for (const s of solids) {
    if (s.low > -1e6) continue; // up in the town
    const reach = s.r * 2.2 + 0.9, x0 = toPixel(s.x), z0 = toPixel(s.z), px = reach / SIZE * size;
    for (let j = Math.max(0, Math.floor(z0 - px)); j <= Math.min(size - 1, z0 + px); j++) {
      for (let i = Math.max(0, Math.floor(x0 - px)); i <= Math.min(size - 1, x0 + px); i++) {
        const dist = Math.hypot(i + 0.5 - x0, j + 0.5 - z0) / size * SIZE;
        shade[j * size + i] *= 0.4 + 0.6 * smooth(s.r * 0.7, reach, dist);
      }
    }
  }
  for (let j = 0; j < size; j++) {
    for (let i = 0; i < size; i++) {
      const x = (i + 0.5) / size * SIZE - HALF, z = (j + 0.5) / size * SIZE - HALF, k = (j * size + i) * 4;
      const h = heightAt(x, z), wobble = noise(x * 0.6, z * 0.6) - 0.5;
      const trail = 1 - smooth(0.7, 2.3, pathAt(x, z) + wobble * 1.3);
      const shore = 1 - smooth(0.15, 1.0, h + wobble * 0.4);
      const slope = Math.hypot(heightAt(x + 1, z) - heightAt(x - 1, z), heightAt(x, z + 1) - heightAt(x, z - 1)) / 2;
      const patchy = smooth(0.3, 0.58, fbm(x * 0.05 + 11, z * 0.05, 3));
      const grass = (0.25 + 0.75 * patchy) * (1 - smooth(0.25, 0.75, trail)) * smooth(0.12, 0.5, h)
        * (1 - 0.55 * smooth(0.6, 0.95, slope)) * (1 - smooth(1.05, 1.5, slope)) * smooth(0.45, 0.8, shade[j * size + i]) * keepClear(x, z);
      if (Math.hypot(x - ROCK.x, z - ROCK.z) < ROCK.far) shade[j * size + i] *= 0.28 + 0.72 * smooth(0.2, 3.4 + wobble * 2.4, -rockDepth(x, h, z)); // old leaves and shade gather along the foot of the mountain
      data[k] = trail * 255;
      data[k + 1] = clamp(shore) * 255;
      data[k + 2] = shade[j * size + i] * 255;
      data[k + 3] = clamp(grass) * 255;
    }
  }
  const map = new THREE.DataTexture(data, size, size);
  map.magFilter = map.minFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  ground.map.value = map;

  const tall = new THREE.DataTexture(heights, N, N, THREE.RedFormat, THREE.FloatType);
  tall.needsUpdate = true;
  ground.heights.value = tall;

  const drift = new Uint8Array(N * N * 4);
  for (let k = 0; k < N * N; k++) {
    drift[k * 4] = 127.5 + flowGrid[k * 2] * 127;
    drift[k * 4 + 1] = 127.5 + flowGrid[k * 2 + 1] * 127;
    drift[k * 4 + 3] = 255;
  }
  const stream = new THREE.DataTexture(drift, N, N);
  stream.magFilter = stream.minFilter = THREE.LinearFilter;
  stream.needsUpdate = true;
  ground.flow.value = stream;
}

/** GLSL: the same bilinear height lookup that the game logic uses. */
export const HEIGHT_GLSL = /* glsl */`
uniform highp sampler2D uHeights;
float landHeight(vec2 xz){
  vec2 g = clamp(xz + ${HALF.toFixed(1)}, vec2(0.), vec2(${CELLS - 0.001}));
  ivec2 i = ivec2(g); vec2 f = g - vec2(i);
  return mix(mix(texelFetch(uHeights, i, 0).r, texelFetch(uHeights, i + ivec2(1,0), 0).r, f.x),
             mix(texelFetch(uHeights, i + ivec2(0,1), 0).r, texelFetch(uHeights, i + ivec2(1,1), 0).r, f.x), f.y);
}`;

export function addTerrain(scene, tex) {
  const material = patch(new THREE.MeshStandardMaterial({ roughness: 0.95 }), 'ground', shader => {
    const u = shader.uniforms;
    u.uGround = ground.map;
    for (const name of ['moss', 'litter', 'path', 'cliff']) {
      u[`t_${name}`] = { value: tex[name] };
      u[`n_${name}`] = { value: tex[`${name}_n`] };
    }
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vLand; varying vec3 vUpward;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLand = position; vUpward = normal;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vLand; varying vec3 vUpward;
        uniform float uDusk, uNight, uTime; uniform sampler2D uGround, t_moss, t_litter, t_path, t_cliff, n_moss, n_litter, n_path, n_cliff;
        ${NOISE_GLSL}
        ${PEBBLES_GLSL}
        ${CLOSE_GLSL}
        ${STEPS_GLSL} ${ROOF.glsl} ${RINGS_GLSL} uniform vec4 uWeather; float pool = 0., soaked = 0.; vec3 still = vec3(0.);
        vec3 bump = vec3(0.), alight = vec3(0.); float damp = 0.;`)
      .replace('#include <map_fragment>', `
        vec2 at = vLand.xz;
        if (distance(at, vec2(${RUIN.x.toFixed(1)}, ${RUIN.z.toFixed(1)})) < ${(RUIN.wall + 0.1).toFixed(2)}) discard; // the stair to the drowned hall
        vec4 g = texture2D(uGround, (at + ${HALF.toFixed(1)}) / ${SIZE.toFixed(1)});
        vec3 up = normalize(vUpward);
        float broad = fbm2(at * .06), fine = vnoise(at * 1.4) * .6 + vnoise(at * 4.7 + 9.) * .4;
        vec2 a = at * .31, b = mat2(.8,.6,-.6,.8) * at * .11;
        vec3 moss = mix(texture2D(t_moss, a).rgb, texture2D(t_moss, b).rgb, .45);
        moss *= mix(vec3(.6,.77,.44), vec3(.46,.73,.58), smoothstep(.3,.65,broad));
        vec3 litter = mix(texture2D(t_litter, a * 1.2).rgb, texture2D(t_litter, b * 1.7).rgb, .35) * vec3(1.12,1.08,.86);
        vec3 trail = mix(texture2D(t_path, a).rgb, texture2D(t_path, b * 1.6).rgb, .35) * vec3(1.62,1.54,1.36);
        float close_ = nearness(26.), crumbs = close_ > 0. ? (vnoise(at * 13.) * .55 + vnoise(at * 31. + 5.) * .45 - .5) * close_ : 0.; // tufts and crumbs along every edge, where one is near enough to see them
        float wLitter = smoothstep(.36, .72, fbm2(at * .09 + 31.) + (fine - .5) * .34 + crumbs * .3 + (1. - g.b) * .4) * .85;
        float wTrail = smoothstep(.22, .68, g.r + (fine - .5) * .5 + crumbs * .34), verge = 0.;
        float wShore = g.g < .15 ? 0. : smoothstep(.35, .8, g.g + (fine - .5) * .3 - smoothstep(.5, .68, fbm2(at * .23 + 71.)) * .42 * smoothstep(-.1, .25, vLand.y)); // here and there the moss grows right down to the water
        float wCliff = smoothstep(.22, .4, 1. - up.y + (fine - .5) * .1);
        // Where two grounds meet, the higher bits of one lie on top of the other: no soft smears.
        float highMoss = moss.g * 2.4, highLitter = dot(litter, vec3(.9)), highTrail = dot(trail, vec3(.8));
        wLitter = smoothstep(.3, .7, wLitter + (highLitter - highMoss) * .55 * wLitter * (1. - wLitter) * 4.);
        wTrail = smoothstep(.24, .76, wTrail + (highTrail - .3 - (highMoss - .3) * .45) * .6 * wTrail * (1. - wTrail) * 4.); verge = smoothstep(.02, .3, g.r + (fine - .5) * .3) * (1. - wTrail);
        wLitter = max(wLitter, verge * .72 * smoothstep(.36, .62, fine + crumbs)); // old leaves gather at the edge of the trail
        float closeBy = nearness(9.);
        moss *= closeUp(t_moss, a * 3.7 + .31, closeBy * .75); litter *= closeUp(t_litter, a * 3.3 + .31, closeBy * .6); trail *= closeUp(t_path, a * 3.5 + .31, closeBy * .7);
        vec3 col = mix(moss, litter, wLitter);
        vec3 nor = mix(texture2D(n_moss, a).xyz, texture2D(n_litter, a * 1.2).xyz, wLitter);
        trail = mix(trail, mix(vec3(dot(trail, vec3(.3, .5, .2))) * vec3(1.02, .98, .9), trail, .42), mix(.4, 1., uDusk)); // the red of old leaves fades with the light
        col = mix(col, trail, wTrail) * (1. - .3 * wTrail * (1. - wTrail) * 4.); // damp earth shows between the two
        // The river's edge: dark silt with rounded stones of many greys in it, and dry leaves washed together along the line of the flood.
        if (wShore > 0.) {
        vec3 silt = vec3(dot(trail, vec3(.3, .5, .2))) * vec3(.74, .72, .6);
        float stones = vnoise(at * 6.3 + 5.) * .6 + vnoise(at * 13.7 + 2.) * .4, tone = vnoise(at * 2.1 + 17.), bars = vnoise(at * .8 + 33.) * .6 + vnoise(at * 1.9 + 7.) * .4;
        silt *= mix(.55, 1.5, smoothstep(.42, .66, stones)) * mix(vec3(.78, .84, .86), vec3(1.12, 1.04, .9), tone) * mix(.5, 1.1, smoothstep(.3, .7, bars));
        silt = mix(silt, litter * .8, smoothstep(.52, .7, vnoise(at * 1.3 + 50.)) * smoothstep(.12, .4, vLand.y) * .7);
        float stony = nearness(24.);
        if (stony > 0.) { // near the eye they are pebbles one can count
          vec2 bent = at + vec2(vnoise(at * 2.3), vnoise(at * 2.3 + 31.)) * .35; vec3 big = pebbles(bent * 2.3), small = pebbles(bent.yx * 6.7 + 5.);
          vec3 sand = vec3(.2, .165, .118) * (.62 + .5 * vnoise(at * 47.) + .4 * crumbs), little = mix(mix(vec3(.17, .165, .15), vec3(.36, .33, .27), small.y), vec3(.3, .2, .15), step(.86, small.y)) * (.55 + .6 * small.x);
          vec3 greys = mix(sand, little, smoothstep(.1, .3, small.x) * step(.3, fract(small.y * 13.)));
          float large = step(.6, big.y) * smoothstep(.16, .34, big.x); greys *= 1. - .45 * step(.6, big.y) * (1. - large) * smoothstep(0., .16, big.x);
          greys = mix(greys, mix(vec3(.2, .21, .2), vec3(.42, .38, .31), fract(big.y * 7.)) * (.5 + .62 * big.x) * (.86 + .28 * vnoise(at * 29.)), large);
          silt = mix(silt, greys, stony * smoothstep(.22, .42, bars + (mix(small.y, .72, large) - .5) * .3) * .95); // a big stone is never cut off by the small ones round it
        }
        col = mix(col, silt, wShore * (1. - wTrail * .6));
        }
        nor = mix(nor, texture2D(n_path, a).xyz, max(wTrail, wShore)) * 2. - 1.;
        if (closeBy > 0.) nor.xy += (mix(texture2D(n_moss, a * 3.7 + .31).xy, texture2D(n_path, a * 3.5 + .31).xy, max(max(wTrail, wShore), wLitter)) * 2. - 1.) * closeBy * .7;
        bump = vec3(nor.x, 0., -nor.y) * .9;
        // Where the ground is steep, as on the banks, the turf hangs over in tongues; between them lie bare earth, stones and roots.
        float steep = smoothstep(.085, .19, 1. - up.y + (fine - .5) * .05) * (1. - wCliff) * (1. - wTrail), turfy = smoothstep(.08, .4, g.a);
        vec3 px = dFdx(vLand), py = dFdy(vLand); float dot_ = max(length(px), length(py)), swell = 0.; // how much ground one dot of the picture covers
        if (steep > 0.) {
          vec3 w = pow(abs(up) * vec3(1., .8, 1.), vec3(6.)); w /= w.x + w.y + w.z; vec2 sx = vLand.zy * .33, sz = vLand.xy * .33, face = vec2(vLand.x * .78 - vLand.z * .62, vLand.y); // each spot is painted from the side it faces: three pictures over each other would blur
          vec3 turf = texture2D(t_moss, sx).rgb * w.x + texture2D(t_moss, a).rgb * w.y + texture2D(t_moss, sz).rgb * w.z, soil = texture2D(t_path, sx * .8).rgb * w.x + texture2D(t_path, a).rgb * w.y + texture2D(t_path, sz * .8).rgb * w.z;
          if (closeBy > 0.) { turf *= closeUp(t_moss, sx * 3.7 + .31, closeBy * .8) * w.x + closeUp(t_moss, a * 3.7 + .31, closeBy * .75) * w.y + closeUp(t_moss, sz * 3.7 + .31, closeBy * .8) * w.z; soil *= closeUp(t_path, sx * 2.9 + .31, closeBy * .8) * w.x + w.y + closeUp(t_path, sz * 2.9 + .31, closeBy * .8) * w.z; }
          float clods = vnoise(face * vec2(2.3, 3.1)) * .6 + vnoise(face * vec2(5.9, 7.3) + 4.) * .4, seam = vnoise(vec2(face.x * .35, face.y * 2.6 + vnoise(face * .7) * 1.4));
          float hang = vnoise(vec2(face.x * 1.1, face.y * .42 + 3.)) * .6 + vnoise(vec2(face.x * 3.7, face.y * 1.1 + 9.)) * .4 + (clods - .5) * .3;
          float bare = smoothstep(.47, .56, hang + crumbs * .16) * smoothstep(.12, .24, 1. - up.y), wind_ = vnoise(vec2(face.x * .8, face.y * 1.7)) * 1.3;
          float r1 = abs(vnoise(vec2(face.x * 1.7 + wind_, face.y * .4 + 21.)) - .5), r2 = abs(vnoise(vec2(face.x * 4.1 - wind_ * 1.7, face.y * .8 + 2.)) - .5), root = max(smoothstep(.035, .012, r1), smoothstep(.03, .008, r2) * .7 * smoothstep(.03, .012, dot_)) * smoothstep(.02, .3, bare) * smoothstep(.06, .025, dot_);
          turf *= mix(vec3(.5,.66,.36), vec3(.4,.62,.46), smoothstep(.3,.65,broad)) * mix(.55, 1.25, clods);
          soil *= vec3(1.02, .84, .66) * mix(.42, 1.2, clods) * mix(.7, 1.2, seam);
          soil = mix(soil, vec3(.2, .145, .095) * (.6 + clods), root); soil *= mix(.45, 1., smoothstep(.47, .72, hang)); // shade under the overhanging edge
          col = mix(col, mix(turf, soil, bare), steep); turfy = mix(turfy, 1. - bare, steep);
          swell = (clods * .5 + root * .25 - smoothstep(.42, .61, hang) * smoothstep(.12, .24, 1. - up.y) * .55) * .5 * steep; // without the crumbs of its edge: as relief they would be black and white specks
        }
        { // the slope of that relief is taken outside the branch, where every dot has a neighbour to compare with; what rises and falls within a dot is left out, or it peppers the bank with black
          vec3 q1 = cross(py, up), q2 = cross(up, px); float det = dot(px, q1), rise = dFdx(swell), run_ = dFdy(swell);
          if (steep > 0.) { vec3 slope_ = sign(det) * (rise * q1 + run_ * q2) / max(abs(det), 1e-5); slope_ *= -.34 / (1. + .9 * dot(slope_, slope_)); bump = mix(bump, slope_ * smoothstep(.06, .015, abs(rise) + abs(run_)) * smoothstep(.07, .02, dot_), steep * nearness(45.)); } // an edge too sharp for the dots it falls on would break into squares
        }
        if (wCliff > 0.) {
          vec3 w = pow(abs(up), vec3(4.)); w /= w.x + w.y + w.z;
          vec2 sx = vLand.zy * .14, sz = vLand.xy * .14, sy = at * .14;
          vec3 rock = texture2D(t_cliff, sx).rgb * w.x + texture2D(t_cliff, sy).rgb * w.y + texture2D(t_cliff, sz).rgb * w.z;
          rock = mix(rock, texture2D(t_cliff, sx * .31 + .4).rgb * w.x + texture2D(t_cliff, sz * .31 + .4).rgb * w.z + rock * w.y, .5) * 1.5;
          rock = mix(rock, vec3(dot(rock, vec3(.3, .5, .2))) * mix(vec3(1.1, .99, .86), vec3(.88, .98, 1.06), smoothstep(.3, .7, vnoise(vec2(vLand.x + vLand.z, vLand.y) * .05 + 9.))), .58);
          rock = mix(rock, vec3(.09,.15,.06) * (.6 + rock.g * 3.), smoothstep(.45, .7, fbm2(vec2(vLand.x + vLand.z, vLand.y * .35) * .35)) * .6);
          // Ledges, clefts and dark seams give a wall its build; water has run down it in streaks.
          vec2 face = vec2(vLand.x * .8 + vLand.z * .7, vLand.y);
          vec2 drift = vec2(fbm2(face * .043), fbm2(face.yx * .05 + 31.)) - .47, bed = mat2(.965, .262, -.262, .965) * (face + drift * vec2(16., 13.)), split = mat2(.98, -.19, .19, .98) * (face + drift.yx * vec2(13., 24.)); // the beds dip and wander
          float ledge = vnoise(vec2(bed.x * .06, bed.y * .29)) * .62 + vnoise(vec2(bed.x * .17 + 5., bed.y * .78)) * .38, cleft = abs(vnoise(split * vec2(.2, .043) + 4.) - .5) * 2., wet = smoothstep(.56, .75, vnoise(vec2(face.x * .42, face.y * .025 + 8.)));
          rock *= mix(.5, 1.42, smoothstep(.25, .75, ledge)) * mix(.32, 1., smoothstep(0., .22, cleft)) * mix(1., .55, wet);
          vec3 nx = texture2D(n_cliff, sx).xyz * 2. - 1., nz = texture2D(n_cliff, sz).xyz * 2. - 1.;
          col = mix(col, rock * vec3(.82,.92,.88), wCliff);
          bump = mix(bump, vec3(0., nx.y, nx.x) * w.x + vec3(nz.x, nz.y, 0.) * w.z, wCliff);
        }
        damp = clamp(g.g * 1.3 - .15, 0., 1.) * (1. - wCliff * .6);
        col *= mix(1., mix(.5, .74, wShore), damp);
        if (vLand.y < 0.) col *= mix(vec3(1.), vec3(.35,.62,.58), clamp(-vLand.y * .9, 0., 1.));
        float drunk = smoothstep(.035, 0., vLand.y - .16 * vnoise(at * 1.3 + 40.) - .05 * vnoise(at * 5.1)) * smoothstep(-.6, -.02, vLand.y); // the bank is wet as far up as the water laps
        col *= (1. - .3 * wShore * smoothstep(.3, .02, vLand.y)) * (1. - .38 * drunk); damp = max(damp, drunk);
        col *= .78 + .44 * broad;
        float tufts = vnoise(at * .9) * .62 + vnoise(at * 2.9 + 11.) * .38; // seen from the town, the moss is not a lawn
        col = mix(col, col * vec3(.5, .6, .46), smoothstep(.46, .72, tufts) * .62 * (1. - max(wTrail, wCliff)));
        // Further off than the thick grass reaches, the turf still stands up: the eye runs down through a layer of tufts until it meets one.
        float off_ = length(vLand - cameraPosition), stands = smoothstep(9., 20., off_) * smoothstep(150., 90., off_) * turfy * (1. - max(max(wTrail, wShore), wCliff)) * (1. - .8 * wLitter);
        if (stands > .01) {
          vec3 look_ = normalize(cameraPosition - vLand); vec2 along = look_.xz / max(look_.y, .1) * .34; float met = 0., tone = .5;
          for (int i = 0; i < 6; i++) {
            float h = 1. - float(i) / 6.; vec2 p = at + along * h;
            float tall = .5 + (vnoise(p * .9 + 7.) - .5) * .8 + (vnoise(p * 3.7) - .5) * 1.1 + (vnoise(p * 13. + 3.) - .5) * .9;
            if (tall > h) { met = h; tone = vnoise(p * 6.1 + 40.); break; }
          }
          vec3 blades = mix(vec3(.022, .042, .014), mix(vec3(.12, .2, .045), vec3(.21, .23, .08), tone), smoothstep(.1, .95, met)) * mix(vec3(1.), vec3(.72, .95, .85), smoothstep(.35, .65, broad));
          col = mix(col, blades, stands * .92); bump = mix(bump, vec3(0.), stands * .6);
        }
        // From high up, where no blade is drawn, the meadow keeps its tufts, its lights and its drifts of flowers.
        float aloft = smoothstep(26., 70., length(vLand - cameraPosition)) * (1. - max(max(wTrail, wShore), wCliff));
        if (aloft > 0.) {
          float blade = vnoise(at * 5.1 + 3.) * .55 + vnoise(at * vec2(1.7, 2.6)) * .45, lush = smoothstep(.42, .6, fbm2(at * .11 + 60.));
          col = mix(col, col * mix(vec3(.55, .66, .5), vec3(1.5, 1.42, 1.05), smoothstep(.3, .7, blade)) * mix(vec3(1.05, 1., .8), vec3(.78, .95, .74), lush), aloft * .8);
          float dot_ = smoothstep(.74, .84, vnoise(at * 3.7 + 41.)) * smoothstep(.5, .58, fbm2(at * .055 + 40.)), which = fbm2(at * .03 + 9.);
          col = mix(col, which < .46 ? vec3(.5, .47, .4) : which < .54 ? vec3(.5, .32, .05) : vec3(.27, .2, .5), dot_ * aloft * .55 * g.a);
        }
        col *= .48 + .52 * g.b;
        if (uWeather.z > 0.) { // rain soaks in, and stands in the hollows of the trails for a while
          soaked = uWeather.z * smoothstep(-.9, -.2, vLand.y - roofAt(at)); float away = length(vViewPosition);
          float low_ = vnoise(at * .5 + 13.) * .62 + vnoise(at * 1.35 + 3.) * .34 + vnoise(at * 5.1) * .04 + wTrail * .08 - (1. - uWeather.z) * .25, mud = smoothstep(.42, .6, low_) * soaked * wTrail;
          pool = smoothstep(.57, .72, low_) * smoothstep(.93, .99, up.y) * (1. - wCliff) * mix(.35, 1., wTrail) * soaked;
          col *= 1. - .34 * soaked; col *= 1. - .42 * mud * (1. - pool); damp = max(damp, mud); col = mix(col, col * vec3(.36, .4, .38), pool);
          bump *= 1. - .9 * smoothstep(.3, .8, pool); if (uWeather.x > 0. && away < 16. && pool > .1) { vec2 r = dropRings(at * 1.6, uWeather.x * .8, uTime) * pool * smoothstep(16., 8., away); bump += vec3(r.x, 0., r.y) * .35; }
          still = bump;
          damp = max(damp, soaked * .55); }
        diffuseColor.rgb = col;
        if (uNight > 0. && vLand.y > -.4) { // by night the moss holds a light of its own, in threads and pools, and flares up under her feet
          float away = length(vLand - cameraPosition), green = (1. - wCliff) * (1. - wTrail * .75) * (1. - wShore * .6), t1 = 1. - abs(2. * vnoise(at * .55 + 3.) - 1.), t2 = 1. - abs(2. * vnoise(at * 1.3 + 20.) - 1.);
          float pools = smoothstep(.5, .75, vnoise(at * .075 + 90.) * .7 + vnoise(at * .21 + 9.) * .3), web = pow(t1, 14.) * .8 + pow(t2, 12.) * .5, beat = .7 + .3 * sin(uTime * .5 + at.x * .13 + at.y * .09);
          float dots = smoothstep(.7, .86, vnoise(at * 9.)) * smoothstep(30., 8., away);
          vec3 hue = mix(vec3(.02,.55,.5), vec3(.16,.3,.85), smoothstep(.35, .62, broad));
          alight = hue * ((web * (.25 + pools) + dots * pools * .8) * beat * .34 + pools * moss.g * .10) * green;
          float trod = away < 16. ? trodden(vLand) : 0.;
          alight += mix(vec3(.05,1.,.72), vec3(.35,.8,1.), smoothstep(.0, 1., trod)) * trod * (.08 + 2.6 * pow(max(dot(col, vec3(.4,.5,.3)) * 2.2, fine * .45), 1.4)) * (1. - wCliff) * .75;
          alight *= uNight; }`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(.93, mix(.5, .9, smoothstep(6., 40., length(vViewPosition))), damp); roughnessFactor = mix(roughnessFactor, .1, smoothstep(.05, .7, pool));')
      .replace('#include <aomap_fragment>', `#include <aomap_fragment>
        if (pool > .02) { // what stands round a puddle is seen in it: trunks near the sky's edge, leaves above
          vec3 back = reflect(normalize(vLand - cameraPosition), normalize(vec3(0., 1., 0.) + still * .5)); float way = atan(back.z, back.x), wood = smoothstep(.42, .56, vnoise(vec2(way * 7., 2.)) * .7 + vnoise(vec2(way * 23., 5. + back.y * 2.)) * .3), leaves = smoothstep(.35, .7, vnoise(back.xz * 5. / max(back.y, .15)) * .6 + vnoise(back.xz * 13. / max(back.y, .15)) * .4);
          reflectedLight.indirectSpecular *= mix(vec3(1.), mix(vec3(1.02, 1.04, 1.06), vec3(.2, .23, .2), max(wood * smoothstep(.75, .3, back.y), leaves * smoothstep(.25, .6, back.y))), pool); }`)
      .replace('#include <normal_fragment_maps>', 'normal = normalize(normal + mat3(viewMatrix) * bump);')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += alight;');
  });

  // Low ground beyond the valley, seen only through the gap where the river leaves.
  const square = (path, h) => { path.moveTo(-h, -h); path.lineTo(h, -h); path.lineTo(h, h); path.lineTo(-h, h); path.lineTo(-h, -h); return path; }, frame = square(new THREE.Shape(), 500);
  frame.holes.push(square(new THREE.Path(), HALF - 4)); // none below the valley itself, where there are deep places
  const beyond = new THREE.Mesh(new THREE.ShapeGeometry(frame).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x24351f, roughness: 1 }));
  beyond.position.y = -2.2;
  scene.add(beyond);

  const tiles = 8, step = CELLS / tiles;
  for (let tz = 0; tz < tiles; tz++) {
    for (let tx = 0; tx < tiles; tx++) {
      const side = step + 1, position = new Float32Array(side * side * 3), normal = new Float32Array(side * side * 3);
      const n = new THREE.Vector3();
      for (let j = 0; j < side; j++) {
        for (let i = 0; i < side; i++) {
          const gx = tx * step + i, gz = tz * step + j, k = (j * side + i) * 3, at = gz * N + gx;
          position.set([gx - HALF, heights[at], gz - HALF], k);
          const l = heights[at - (gx > 0 ? 1 : 0)], r = heights[at + (gx < CELLS ? 1 : 0)];
          const t = heights[at - (gz > 0 ? N : 0)], b = heights[at + (gz < CELLS ? N : 0)];
          n.set(l - r, 2, t - b).normalize().toArray(normal, k);
        }
      }
      const index = [];
      for (let j = 0; j < step; j++) {
        for (let i = 0; i < step; i++) {
          const a = j * side + i, c = a + side;
          index.push(a, c, a + 1, a + 1, c, c + 1);
        }
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(position, 3));
      geometry.setAttribute('normal', new THREE.BufferAttribute(normal, 3));
      geometry.setIndex(index);
      const mesh = new THREE.Mesh(geometry, material);
      mesh.receiveShadow = true;
      mesh.renderOrder = 0.6; // most of it is hidden behind what stands on it
      mesh.matrixAutoUpdate = false;
      scene.add(mesh);
    }
  }
}
