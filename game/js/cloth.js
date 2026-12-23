// Cloth: folds that hang from the hips and gather at the waist, worked out on the
// figure as it was modelled, so they stay with the wearer and shift with each stride.
import { NOISE_GLSL } from './shading.js';

/**
 * Give a material folds. `hip` and `hem`: heights between which cloth falls free; `waist`: where it gathers.
 * `crumple`: how much the legs crease.
 * `deep`: how deep the hanging folds are, in metres. `stride` holds how far apart her thighs are, `sway` how the cloth trails.
 */
export function drape(shader, { hip, hem, waist, chest, deep, stride, sway, sleeves = false, swing = 0.22, crumple = 1, calm = 0 }) {
  Object.assign(shader.uniforms, { uStride: stride, uTrail: sway });
  const f = v => v.toFixed(4);
  const folds = /* glsl */`
    ${NOISE_GLSL}
    float hang(vec3 p){ return smoothstep(${f(hip)}, ${f(hem)}, p.y) * smoothstep(${f(hem - 0.13)}, ${f(hem - 0.04)}, p.y); }
    float tube(vec3 p, float uneven){ // long folds, round on top and tight between
      vec2 d = normalize(p.xz - vec2(0., .035) + 1e-4);
      float n = vnoise(d * 3.1 + vec2(p.y * uneven, 7.)), m = vnoise(d * 6.3 + vec2(3., p.y * uneven * 1.6));
      return (1. - pow(abs(n * 2. - 1.), 1.5)) * .62 + (1. - pow(abs(m * 2. - 1.), 1.4)) * .38; }`;
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', `#include <common>
      varying vec3 vCut; uniform float uStride; uniform vec3 uTrail; ${shader.vertexShader.includes('uniform float uTime') ? '' : 'uniform float uTime;'} ${folds}`)
    .replace('#include <begin_vertex>', `#include <begin_vertex>
      vCut = position;
      { float loose = hang(position); vec2 out2 = normalize(position.xz - vec2(0., .035) + 1e-4);
        transformed.xz += out2 * loose * ((tube(position, 1.2) - .35) * ${f(deep)} + sin(uTime * 1.7 + position.x * 9.) * .0015);
        transformed.xz += uTrail.xz * loose * loose * ${f(swing)}; }`);
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', `#include <common>
      varying vec3 vCut; uniform float uStride; ${folds}
      float crease(float n){ n = n * 2. - 1.; return 1.14 - 1.12 * sqrt(n * n + .045); } // a soft round fold, not a cut edge
      float cloth(vec3 p){ // how far the cloth stands off, in metres
        vec2 d = normalize(p.xz - vec2(0., .035) + 1e-4);
        float h = tube(p, 1.2) * hang(p) * ${f(deep)};
        float side = p.x * 5.;
        // Soft slanting creases where the body bends.
        float gather = exp(-pow((p.y - ${f(waist)}) / .085, 2.)), slant = p.y * 17. + side * (d.y < 0. ? 1.1 : 1.8) + vnoise(d * 2.2) * 3. + vnoise(vec2(p.x * 9., p.y * 7.)) * 1.6;
        h += crease(vnoise(vec2(slant, d.x * 1.7 + 4.))) * gather * .0034;
        h += crease(vnoise(vec2(slant * .55 + 9., d.y * 2.3))) * exp(-pow((p.y - ${f((waist + chest) / 2)}) / .11, 2.)) * .0022;
        h *= 1. - ${f(calm)} * smoothstep(-.1, .75, d.y); // flat over the stomach
        // Pulled tight from hip to hip as the legs part.
        float pull = exp(-pow((p.y - ${f(hip)}) / .1, 2.));
        h += crease(vnoise(vec2(p.y * 24. + side * sign(uStride) * 3.4, d.x * .8 + 2.))) * pull * min(abs(uStride) * .0075, .005);
        ${sleeves ? `float arm = smoothstep(.2, .27, abs(p.x)) * smoothstep(${f(hip)}, ${f(hip + 0.06)}, p.y);
        h = mix(h, crease(vnoise(vec2(abs(p.x) * 23. - p.y * 13., p.z * 9. + p.y * 4.))) * .0062 + vnoise(vec2(abs(p.x) * 9. - p.y * 5., p.z * 14.)) * .006, arm);
        float leg = smoothstep(${f(hem + 0.02)}, ${f(hem - 0.05)}, p.y);
        h = mix(h, crease(vnoise(vec2(p.y * 24. + p.x * 15., p.z * 9.))) * ${f(0.0045 * crumple)}, leg);` : ''}
        return h; }`)
    .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      float lie = cloth(vCut);
      { vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), r1 = cross(py, normal), r2 = cross(normal, px);
        float det = dot(px, r1) * faceDirection, hx = cloth(vCut + dFdx(vCut)) - lie, hy = cloth(vCut + dFdy(vCut)) - lie;
        normal = normalize(max(abs(det), 1e-9) * normal - sign(det) * (hx * r1 + hy * r2) * 1.5); }
      diffuseColor.rgb *= mix(1., .74 + .3 * smoothstep(0., ${f(deep * 0.75)}, lie), hang(vCut)); // less light reaches between the folds`)
    .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      reflectedLight.indirectDiffuse *= mix(1., .8 + .24 * smoothstep(0., ${f(deep * 0.8)}, lie), hang(vCut));`);
}

/** The wood's light is green; white cloth and fair skin keep more of their own colour under it. */
export function trueColour(shader, keep, warm) {
  shader.fragmentShader = shader.fragmentShader.replace('#include <aomap_fragment>', `
      { // what falls on the surface, before the surface colours it
        vec3 own = max(diffuseColor.rgb, vec3(.02)), falls = reflectedLight.indirectDiffuse / own;
        reflectedLight.indirectDiffuse = own * mix(dot(falls, vec3(.3, .59, .11)) * vec3(${warm}), falls, ${keep.toFixed(2)}); }
      #include <aomap_fragment>`);
}
