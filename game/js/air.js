// What hangs and drifts in the air: evening mist over the rivers, and leaves on their long way down from the crowns.
import * as THREE from 'three';
import { SIZE, heightAt, random, riverAt } from './world.js';
import { NOISE_GLSL, byHour, hour, mistHue, patch, time, weather } from './shading.js';
import { feet } from './plants.js';

/** Banks of mist that lie along the water once the sun is low. `seen`: the last picture, which tells how near the things behind are, so that the mist never cuts them. */
export function addMist(scene, count, seen) {
  const rnd = random(907), spots = [], much = { value: 0 };
  byHour(k => { much.value = 0.16 + 0.18 * k - 0.04 * hour.value.y + 0.16 * Math.max(0, -hour.value.z); }); // thickest at dawn
  for (let tries = 0; spots.length < count * 4 && tries < 20000; tries++) {
    const x = (rnd() - 0.5) * (SIZE - 30), z = (rnd() - 0.5) * (SIZE - 30), d = riverAt(x, z).d;
    if (d > 9 || rnd() < d / 12) continue;
    const y = Math.max(0, heightAt(x, z));
    if (y > 3) continue;
    spots.push(x, y + 0.5 + rnd() * 0.9, z, rnd());
  }
  const g = new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(1, 1));
  g.setAttribute('spot', new THREE.InstancedBufferAttribute(new Float32Array(spots), 4));
  g.instanceCount = spots.length / 4;
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { uTime: time, uMist: mistHue, uMuch: much, uWeather: weather, ...seen },
    vertexShader: /* glsl */`attribute vec4 spot; uniform float uTime; varying vec2 vAt; varying float vSeed, vK, vFar; varying vec4 vClip;
      void main(){ vSeed = spot.w; vAt = uv - .5; vec2 size = vec2(15. + spot.w * 13., 2.6 + fract(spot.w * 7.) * 1.8);
        vec3 p = spot.xyz; p.xz += vec2(sin(uTime * .05 + spot.w * 40.), cos(uTime * .043 + spot.w * 60.)) * 3.5; p.y += size.y * .12;
        vec4 mv = viewMatrix * vec4(p, 1.); float off = length(mv.xyz); vK = smoothstep(5., 17., off) * smoothstep(170., 110., off);
        vec3 across = normalize(cross(vec3(0., 1., 0.), cameraPosition - p)); // it lies level, and only turns to face the eye
        p += across * position.x * size.x + vec3(0., position.y * size.y, 0.);
        if (vK < .01) p = vec3(0., -1e4, 0.);
        mv = viewMatrix * vec4(p, 1.); vFar = -mv.z; vClip = gl_Position = projectionMatrix * mv; }`,
    fragmentShader: /* glsl */`varying vec2 vAt; varying float vSeed, vK, vFar; varying vec4 vClip; uniform vec4 uWeather; uniform float uTime, uMuch, uLastOn; uniform vec3 uMist; uniform sampler2D uLast; ${NOISE_GLSL}
      void main(){ vec2 p = vAt * 2.; float soft = max(1. - dot(p, p), 0.); if (soft <= 0.) discard;
        float n = fbm2(vec2(vAt.x * 5. + uTime * .035, vAt.y * 2.2 - uTime * .012) + vSeed * 50.), k = soft * soft * smoothstep(.3, .72, n) * vK;
        if (uLastOn > 0.) k *= smoothstep(0., 2.2, texelFetch(uLast, ivec2((vClip.xy / vClip.w * .5 + .5) * vec2(textureSize(uLast, 0))), 0).a - vFar);
        gl_FragColor = vec4(uMist, min(k * uMuch * (1. + uWeather.y * 1.7 + uWeather.x * .3), 1.)); }`,
  }));
  mesh.frustumCulled = false;
  mesh.renderOrder = 4;
  mesh.userData.unmirrored = true;
  scene.add(mesh);
  return mesh;
}

/** Leaves that let go high up and come down turning, some straight, some rocking from side to side. */
export function addFalling(scene, count) {
  const rnd = random(311), g = new THREE.InstancedBufferGeometry(), seeds = new Float32Array(count * 4);
  g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, 0, -0.3, -0.5, 0, 0.3, 0, 0.09, -0.3, 0, 0.09, 0.3, 0.5, 0, -0.3, 0.5, 0, 0.3], 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute([-0.3, 1, 0, -0.3, 1, 0, 0, 1, 0, 0, 1, 0, 0.3, 1, 0, 0.3, 1, 0], 3));
  g.setIndex([0, 1, 3, 0, 3, 2, 2, 3, 5, 2, 5, 4]);
  for (let i = 0; i < seeds.length; i++) seeds[i] = rnd();
  g.setAttribute('seed', new THREE.InstancedBufferAttribute(seeds, 4));
  g.instanceCount = count;
  const out = { value: 1 };
  const mesh = new THREE.Mesh(g, patch(new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.7 }), 'falling', shader => {
    Object.assign(shader.uniforms, { uAt: feet, uOut: out });
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec4 seed; uniform float uTime, uOut; uniform vec3 uAt; varying vec2 vLeaf; varying vec3 vTone; mat3 spin;')
      .replace('#include <beginnormal_vertex>', `
        float t = uTime * (1.3 + seed.w * 1.4) + seed.x * 40., a = sin(t) * 1.1, b = uTime * (.5 + seed.z) + seed.y * 30., c = cos(t * .7 + 2.) * .8;
        spin = mat3(cos(b), 0., sin(b), 0., 1., 0., -sin(b), 0., cos(b)) * mat3(1., 0., 0., 0., cos(a), -sin(a), 0., sin(a), cos(a)) * mat3(cos(c), -sin(c), 0., sin(c), cos(c), 0., 0., 0., 1.);
        vec3 objectNormal = spin * normal;`)
      .replace('#include <begin_vertex>', `
        vec3 box = vec3(44., 17., 44.), at = seed.xyz * box + vec3(uTime * .35 + cos(t) * .55, -uTime * (.55 + .35 * seed.w), uTime * .2 + sin(t * .8) * .5);
        at = mod(at - uAt, box) - box * vec3(.5, .15, .5) + uAt;
        float k = uOut * smoothstep(22., 15., length(at.xz - uAt.xz)) * smoothstep(2., 4.5, distance(at, cameraPosition));
        vec3 transformed = k < .02 ? vec3(0., -1e4, 0.) : at + spin * position * (.14 + .11 * seed.w) * k;
        vLeaf = vec2(position.z / .3, position.x + .5);
        vTone = seed.z < .4 ? vec3(.5, .2, .04) : seed.z < .7 ? vec3(.52, .34, .07) : vec3(.27, .34, .08);`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vLeaf; varying vec3 vTone; uniform float uDusk;')
      .replace('#include <map_fragment>', 'if (abs(vLeaf.x) > .08 + .9 * sin(3.1416 * pow(vLeaf.y, .75))) discard; diffuseColor.rgb = vTone * (.85 + .5 * smoothstep(.12, 0., abs(vLeaf.x)));')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb * mix(.34, .1, uDusk);'); // the light comes through them
  }));
  mesh.frustumCulled = mesh.matrixAutoUpdate = false;
  mesh.userData.unmirrored = true;
  scene.add(mesh);
  /** Under a roof none fall. */
  return (dt, covered) => { out.value += ((covered ? 0 : 1) - out.value) * (1 - Math.exp(-4 * dt)); mesh.visible = out.value > 0.02; };
}
