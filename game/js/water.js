// The river, its pool, and Silverveil Falls.
import * as THREE from 'three';
import { HALF, SIZE, heightAt, noise } from './world.js';
import { NOISE_GLSL, patch, time } from './shading.js';
import { HEIGHT_GLSL, ground } from './terrain.js';

const FALL = { x: 38, width: 13 };

export function addWater(scene) {
  const geometry = new THREE.PlaneGeometry(SIZE, SIZE, 40, 40).rotateX(-Math.PI / 2);
  const material = patch(new THREE.MeshStandardMaterial({
    color: 0xffffff, roughness: 0.09, metalness: 0, transparent: true, depthWrite: false, envMapIntensity: 1.25,
  }), 'river', shader => {
    Object.assign(shader.uniforms, { uHeights: ground.heights, uFlow: ground.flow });
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vAt;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = position.xz;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec2 vAt; uniform float uTime; uniform sampler2D uFlow;
        ${NOISE_GLSL} ${HEIGHT_GLSL}
        vec3 ripple; float foam;
        float swell(vec2 p){ return vnoise(p * 1.1) * .6 + vnoise(p * 2.7 + 4.) * .28 + vnoise(p * 6.1 + 9.) * .12; }
        vec3 slope(vec2 p){ float e = .09, a = swell(p); return vec3(a - swell(p + vec2(e, 0.)), a - swell(p + vec2(0., e)), a); }`)
      .replace('#include <map_fragment>', `
        float land = landHeight(vAt), depth = -land;
        if (depth < -.05) discard;
        vec2 drift = (texture2D(uFlow, (vAt + ${HALF.toFixed(1)}) / ${SIZE.toFixed(1)}).xy - .5) * 2.;
        vec2 pool = vAt - vec2(${FALL.x.toFixed(1)}, -140.5);
        float churn = smoothstep(17., 2., length(pool * vec2(.8, 1.)));
        float p0 = fract(uTime * .22), p1 = fract(uTime * .22 + .5), w = abs(p0 * 2. - 1.);
        vec3 s = mix(slope(vAt * 1.25 - drift * (p0 - .5) * 6.5), slope(vAt * 1.25 + 31. - drift * (p1 - .5) * 6.5), w);
        s.xy += slope(vAt * 2.6 + vec2(0., -uTime * 1.6)).xy * churn * 1.4;
        ripple = vec3(s.x, 0., s.y) * (1.5 + churn * 2.5) * smoothstep(-.02, .3, depth);
        float edge = 1. - smoothstep(.0, .22 + .16 * s.z, depth + .02);
        float lace = smoothstep(.56, .86, s.z + edge * .26);
        foam = clamp(lace * edge * .75 + churn * smoothstep(.45, .8, s.z + churn * .42), 0., 1.);
        diffuseColor.rgb = mix(vec3(.05,.15,.125), vec3(.012,.055,.06), smoothstep(.1, 1.5, depth));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.6,.7,.68), foam);
        diffuseColor.a = max(smoothstep(-.05, .06, depth) * mix(.32, .9, smoothstep(0., 1.3, depth)), foam * .85);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(roughness, .9, foam);')
      .replace('#include <normal_fragment_maps>', 'normal = normalize(normal + mat3(viewMatrix) * ripple);')
      .replace('#include <opaque_fragment>', `
        float glance = pow(1. - max(dot(normalize(vViewPosition), normal), 0.), 4.);
        diffuseColor.a = max(diffuseColor.a, glance * .95 * smoothstep(-.03, .1, depth));
        #include <opaque_fragment>`);
  });
  const river = new THREE.Mesh(geometry, material);
  river.receiveShadow = true;
  river.renderOrder = 1;
  scene.add(river);
  addFalls(scene);
}

/** A sheet of water that follows the terrace, bends over its lip and drops to the pool. */
function sheet(columns, spread, push, seed) {
  const position = [], uv = [], index = [], rows = 34, brink = [];
  for (let c = 0; c <= columns; c++) {
    const x = FALL.x + (c / columns - 0.5) * FALL.width * spread;
    let lip = -141;
    for (let z = -165; z < -138; z += 0.25) if (heightAt(x, z) > 12.5) lip = z;
    brink.push({ lip, top: heightAt(x, lip - 1.2) + 0.32 });
  }
  for (let k = 0; k < 6; k++) { // an even brink, whatever the rock does
    for (let c = 1; c < columns; c++) {
      brink[c].lip = (brink[c - 1].lip + 2 * brink[c].lip + brink[c + 1].lip) / 4;
      brink[c].top = (brink[c - 1].top + 2 * brink[c].top + brink[c + 1].top) / 4;
    }
  }
  for (let c = 0; c <= columns; c++) {
    const u = c / columns, x = FALL.x + (u - 0.5) * FALL.width * spread;
    const { lip, top } = brink[c], wander = (noise(u * 6 + seed, 2) - 0.5) * 1.2;
    let along = 0, last = null;
    for (let r = 0; r <= rows; r++) {
      const back = r < 8, s = back ? r / 8 : (r - 8) / (rows - 8);
      const z = back ? lip - 9 + 9.4 * s : lip + 0.4 + (2.1 + push + wander) * Math.sqrt(s);
      const y = back ? Math.max(top - 0.25 * s * s, heightAt(x, z) + 0.12) : (top - 0.25) * (1 - s) - 0.35 * s;
      const p = [x, y, z];
      if (last) along += Math.hypot(p[1] - last[1], p[2] - last[2]);
      last = p;
      position.push(...p);
      uv.push(u, along);
    }
  }
  for (let c = 0; c < columns; c++) {
    for (let r = 0; r < rows; r++) {
      const a = c * (rows + 1) + r, b = a + rows + 1;
      index.push(a, a + 1, b, b, a + 1, b + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

function addFalls(scene) {
  const veil = (seed, strength) => patch(new THREE.MeshStandardMaterial({
    color: 0xffffff, roughness: 0.55, transparent: true, depthWrite: false, side: THREE.DoubleSide,
  }), `veil${seed}`, shader => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vFall;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvFall = uv;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec2 vFall; uniform float uTime;\n${NOISE_GLSL}`)
      .replace('#include <map_fragment>', `
        float drop = max(vFall.y - 9., 0.), run = vFall.y - uTime * 5.2;
        float x = vFall.x * 20. + ${seed.toFixed(1)};
        float threads = vnoise(vec2(x * 2.3, run * .16)) * .5 + vnoise(vec2(x * 6.1, run * .34)) * .32 + vnoise(vec2(x * 1.1, run * .8)) * .18;
        float edge = smoothstep(0., .1, vFall.x) * smoothstep(1., .9, vFall.x);
        float torn = smoothstep(.2 + drop * .004, .7, threads + .12 * edge);
        diffuseColor.rgb = mix(vec3(.2,.36,.36), vec3(.86,.93,.92), torn);
        diffuseColor.a = edge * mix(.5, 1., torn) * smoothstep(.12 + drop * .009, .44, threads + .16) * ${strength.toFixed(2)} * smoothstep(0., 3., vFall.y);`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb * vec3(.2,.21,.19) * torn;');
  });
  for (const [seed, spread, push, strength] of [[1.0, 1, 0, 0.95], [7.0, 0.72, 0.9, 0.7]]) {
    const mesh = new THREE.Mesh(sheet(22, spread, push, seed), veil(seed, strength));
    mesh.renderOrder = 2 + push;
    scene.add(mesh);
  }

  // Mist: soft puffs that rise from the pool.
  const count = 46, position = new Float32Array(count * 3), seed = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    position.set([FALL.x + (noise(i * 3.7, 1) - 0.5) * 16, 0, -139 + noise(i * 1.9, 7) * 9], i * 3);
    seed[i] = noise(i * 5.3, 11);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(position, 3));
  g.setAttribute('seed', new THREE.BufferAttribute(seed, 1));
  const mist = new THREE.Points(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { uTime: time, uTall: { value: 900 } },
    vertexShader: /* glsl */`attribute float seed; uniform float uTime, uTall; varying float vA; varying float vS;
      void main(){ float life = fract(uTime * (.05 + seed * .05) + seed * 7.3); vec3 p = position;
        p.y += life * (2.5 + seed * 6.); p.z += life * 5.; p.x += sin(seed * 40. + uTime * .2) * 1.5 * life;
        vA = smoothstep(0., .2, life) * (1. - life); vS = seed;
        vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv;
        gl_PointSize = min((3. + life * 6.) * uTall / max(-mv.z, 1.), 420.); vA *= smoothstep(1.5, 8., -mv.z); }`,
    fragmentShader: /* glsl */`varying float vA; varying float vS; uniform float uTime; ${NOISE_GLSL}
      void main(){ vec2 p = gl_PointCoord - .5; float d = smoothstep(.5, .05, length(p));
        float n = fbm2(p * 4. + vS * 30. + uTime * .1); gl_FragColor = vec4(vec3(.62,.76,.74), d * n * vA * .34); }`,
  }));
  mist.frustumCulled = false;
  mist.renderOrder = 5;
  scene.add(mist);
}
