// Long-tailed gliders that circle between the crowns. The whole flock flies in the vertex shader.
import * as THREE from 'three';
import { patch, time } from './shading.js';
import { PLACES, random } from './world.js';
import { TREES } from './decks.js';

const FLOCKS = [ // around x, z; how high; how wide a circle; how many
  [(TREES.pad.x + TREES.stair.x) / 2 + 10, 116, 29, 24, 15],
  [TREES.loft.x + 14, 40, 37, 40, 12],
  [PLACES.falls.x, PLACES.falls.z + 22, 21, 22, 12],
];

export function addBirds(scene) {
  const rnd = random(606), g = new THREE.InstancedBufferGeometry();
  // Body and streaming tail, then a wing on each side; x is how far out along the wing.
  const at = [0, 0, 0.34, -0.05, 0, 0, 0.05, 0, 0, 0, -0.02, -0.75,
    0.04, 0, 0.16, 0.04, 0, -0.1, 0.42, 0.04, 0.12, 0.38, 0.04, -0.08, 0.86, 0, -0.16,
    -0.04, 0, 0.16, -0.04, 0, -0.1, -0.42, 0.04, 0.12, -0.38, 0.04, -0.08, -0.86, 0, -0.16];
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(at.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  g.setIndex([0, 1, 2, 1, 3, 2, 4, 5, 6, 6, 5, 7, 6, 7, 8, 9, 11, 10, 11, 12, 10, 11, 13, 12]);
  const ring = [], way = [];
  for (const [x, z, y, r, n] of FLOCKS) {
    const turn = rnd() < 0.5 ? 1 : -1, lead = rnd() * 6.28;
    for (let i = 0; i < n; i++) {
      ring.push(x + (rnd() - 0.5) * 6, y + (rnd() - 0.5) * 7, z + (rnd() - 0.5) * 6, r * (0.7 + rnd() * 0.5));
      way.push(lead + rnd() * 1.5, turn * (5.5 + rnd() * 1.6) / r, rnd() * 6.28, 0.8 + rnd() * 0.5);
    }
  }
  g.setAttribute('ring', new THREE.InstancedBufferAttribute(new Float32Array(ring), 4));
  g.setAttribute('way', new THREE.InstancedBufferAttribute(new Float32Array(way), 4));
  g.instanceCount = ring.length / 4;
  const material = patch(new THREE.MeshStandardMaterial({ color: 0xc9b38c, side: THREE.DoubleSide, roughness: 0.8, emissive: 0x2a1c0c }), 'birds', shader => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec4 ring, way; uniform float uTime;')
      .replace('#include <begin_vertex>', `
        float a = way.x + uTime * way.y, heading = sign(way.y);
        float beat = smoothstep(-.2, .5, sin(uTime * .6 + way.z)), out_ = abs(position.x); // they flap a while, then glide
        vec3 transformed = position * way.w;
        transformed.y += (sin(uTime * 8.5 + way.z * 3. - out_ * 1.6) * .75 * beat + .16) * out_ * way.w;
        float bank = -.45 * heading; transformed.xy = mat2(cos(bank), sin(bank), -sin(bank), cos(bank)) * transformed.xy;
        vec3 ahead = vec3(-sin(a), 0., cos(a) * .8) * heading; ahead = normalize(ahead); vec3 aside = vec3(ahead.z, 0., -ahead.x);
        transformed = aside * transformed.x + vec3(0., transformed.y, 0.) + ahead * transformed.z;
        transformed += vec3(ring.x + cos(a) * ring.w, ring.y + sin(a * 2. + way.z) * 2.2, ring.z + sin(a) * ring.w * .8);`);
  });
  const mesh = new THREE.Mesh(g, material);
  mesh.frustumCulled = false;
  scene.add(mesh);
}
