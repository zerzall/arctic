// Long-tailed gliders that circle between the crowns. The whole flock flies in the vertex shader.
import * as THREE from 'three';
import { patch, time } from './shading.js';
import { PLACES, random } from './world.js';
import { TREES } from './decks.js';

const FLOCKS = [ // around x, z; how high; how wide a circle; how many
  [(TREES.pad.x + TREES.stair.x) / 2 + 10, 116, 29, 24, 15],
  [TREES.loft.x + 14, 40, 72, 44, 12],
  [PLACES.falls.x, PLACES.falls.z + 22, 21, 22, 12],
];

export function addBirds(scene) {
  const rnd = random(606), g = new THREE.InstancedBufferGeometry(), at = [], normals = [], parts = [], index = [];
  const point = (x, y, z, n, u, v, kind) => { at.push(x, y, z); const l = Math.hypot(...n) || 1; normals.push(n[0] / l, n[1] / l, n[2] / l); parts.push(u, v, kind); return at.length / 3 - 1; };
  const net = (rows, across, first) => { for (let j = 0; j < rows; j++) for (let i = 0; i < across; i++) { const p = first + j * (across + 1) + i, q = p + across + 1; index.push(p, p + 1, q, p + 1, q + 1, q); } };
  { // the body, from the tip of the beak to where the tail begins
    const line = [[0.375, 0.0, 0.0], [0.315, 0.012, 0.002], [0.29, 0.034, 0.012], [0.245, 0.046, 0.018], [0.19, 0.046, 0.012], [0.1, 0.07, 0], [-0.04, 0.072, -0.004], [-0.17, 0.042, 0], [-0.28, 0.014, 0.004]], first = at.length / 3, sides = 8;
    line.forEach(([z, r, y], j) => { for (let i = 0; i <= sides; i++) { const q = i / sides * Math.PI * 2, slope = j && j < line.length - 1 ? (line[j - 1][1] - line[j + 1][1]) / (line[j + 1][0] - line[j - 1][0]) : j ? -0.3 : 1; point(Math.sin(q) * r * 0.92, y + Math.cos(q) * r, z, [Math.sin(q), Math.cos(q), slope], j / (line.length - 1), Math.cos(q), 0); } });
    net(line.length - 1, sides, first);
  }
  for (const s of [1, -1]) { // a wing: arched from front to back, swept at its tip
    const first = at.length / 3, along = 9, deep = 3;
    for (let j = 0; j <= along; j++) for (let i = 0; i <= deep; i++) {
      const t = j / along, v = i / deep, front = 0.15 + 0.13 * t - 0.5 * t * t, back = -0.12 + 0.07 * t - 0.185 * t * t, arch = Math.sin(v * Math.PI * 0.8 + 0.25) * (1 - t * 0.7);
      point(s * (0.035 + 0.84 * t), 0.012 + 0.03 * arch + 0.05 * Math.sin(t * Math.PI), front + (back - front) * v, [s * 0.1 * (t - 0.4), 1, (0.35 - v) * 0.6], t, v, 1);
    }
    net(along, deep, first);
    // and one of the two long feathers of its tail
    const tail = at.length / 3, n = 7;
    for (let j = 0; j <= n; j++) for (let i = 0; i <= 1; i++) { const t = j / n, w = (0.034 * (1 - t) + 0.007) * (1 + 0.5 * Math.sin(t * 3)); point(s * (0.008 + 0.13 * t * t + (i ? w : 0)), 0.004 - 0.05 * t * t, -0.2 - 0.62 * t, [0, 1, 0.1], t, i, 2); }
    net(n, 1, tail);
  }
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  g.setAttribute('part', new THREE.Float32BufferAttribute(parts, 3));
  g.setIndex(index);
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
  const material = patch(new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.72, envMapIntensity: 0.7 }), 'birds', shader => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec4 ring, way; attribute vec3 part; uniform float uTime; varying vec4 vPart;')
      .replace('#include <beginnormal_vertex>', `
        vPart = vec4(part, way.z);
        float a = way.x + uTime * way.y, heading = sign(way.y), out_ = abs(position.x), wing_ = step(.5, part.z) * step(part.z, 1.5);
        float beat = smoothstep(-.2, .5, sin(uTime * .6 + way.z)); // they flap a while, then glide
        float flap = (sin(uTime * 8.5 + way.z * 3. - out_ * 1.6) * .75 * beat + .16) * wing_, bank = -.45 * heading; mat2 lean = mat2(cos(bank), sin(bank), -sin(bank), cos(bank));
        vec3 ahead = normalize(vec3(-sin(a), 0., cos(a) * .8) * heading), aside = vec3(ahead.z, 0., -ahead.x);
        vec3 objectNormal = normal; objectNormal.x -= flap * sign(position.x) * objectNormal.y; objectNormal.xy = lean * objectNormal.xy; objectNormal = normalize(aside * objectNormal.x + vec3(0., objectNormal.y, 0.) + ahead * objectNormal.z);`)
      .replace('#include <begin_vertex>', `
        vec3 transformed = position * way.w;
        transformed.y += flap * out_ * way.w + part.x * part.x * step(1.5, part.z) * .07 * sin(uTime * 3. + way.z * 5.); // the long feathers of the tail trail after
        transformed.xy = lean * transformed.xy;
        transformed = aside * transformed.x + vec3(0., transformed.y, 0.) + ahead * transformed.z;
        transformed += vec3(ring.x + cos(a) * ring.w, ring.y + sin(a * 2. + way.z) * 2.2, ring.z + sin(a) * ring.w * .8);`);
    // Cream below, blue-green above, dark at the tips of the wings, with a golden bar across them.
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vPart;').replace('#include <color_fragment>', `
        { vec3 cream = vec3(.72, .64, .5), back_ = mix(vec3(.035, .15, .17), vec3(.05, .11, .2), fract(vPart.w * 1.7)), dark = vec3(.018, .026, .034), gold = vec3(.62, .33, .07); float t = vPart.x, v = vPart.y;
          if (vPart.z < .5) diffuseColor.rgb = t < .19 ? mix(gold, dark, smoothstep(.1, .19, t) * .4) : mix(cream, back_, smoothstep(-.15, .3, v)) * mix(1., .25, smoothstep(.36, .3, t) * smoothstep(.2, .5, v)), diffuseColor.rgb = mix(diffuseColor.rgb, cream * 1.15, smoothstep(.09, .03, abs(v - .52 + t * .3)) * smoothstep(.2, .24, t) * smoothstep(.46, .38, t)), diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.004), smoothstep(1.15, .85, length(vec2((t - .285) / .021, (v - .24) / .17)))), diffuseColor.rgb += smoothstep(1.2, .6, length(vec2((t - .28) / .006, (v - .31) / .045)));
          else if (vPart.z < 1.5) { float quill = t * 26. - v * 5. * t, soft = fwidth(quill), gap = smoothstep(.5 - soft, .5, abs(fract(quill) - .5) + .08) * smoothstep(.35, .6, v) * smoothstep(1., .3, soft);
            vec3 over = mix(mix(back_ * 1.5, back_, smoothstep(.3, .36, v)), dark, smoothstep(.62, .8, t + .25 * v)); float edge_ = v - .3 - .07 * abs(sin(t * 31.)), edge2_ = v - .15 - .05 * abs(sin(t * 37. + 1.)); over *= 1. - .3 * smoothstep(.05, .0, abs(edge2_ - .03)) * smoothstep(.8, .6, t); over = mix(over, gold, smoothstep(.02, .0, abs(edge_) - .012) * smoothstep(.75, .55, t) * .85);
            vec3 under = mix(cream, dark, .85 * smoothstep(.72, .86, t + .22 * v)); diffuseColor.rgb = (gl_FrontFacing ? over : under) * (1. - .55 * gap); }
          else diffuseColor.rgb = mix(back_, gold, smoothstep(.35, .8, t)); }`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb * vec3(.14, .12, .1); if (vPart.z > .5) totalEmissiveRadiance += diffuseColor.rgb * vec3(.3, .22, .12) * (gl_FrontFacing ? 0. : 1.) * (1. - uNight); // light comes through the feathers');
    shader.fragmentShader = shader.fragmentShader.replace('varying vec4 vPart;', 'varying vec4 vPart; uniform float uNight;');
  });
  const mesh = new THREE.Mesh(g, material);
  mesh.frustumCulled = false;
  scene.add(mesh);
}
