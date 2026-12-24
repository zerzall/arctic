// Cloth: folds that hang from the hips and gather at the waist, worked out on the
// figure as it was modelled, so they stay with the wearer and shift with each stride.
import { NOISE_GLSL } from './shading.js';

/**
 * Give a material folds. `hip` and `hem`: heights between which cloth falls free; `waist`: where it gathers.
 * `crumple`: how much the legs crease.
 * `creased`: how much of the slanting creases round the waist and hips is drawn; heavy cloth has few.
 * `pulled`: a close shirt, drawn into fans of creases from under the arms, at the sides of the waist and below the bust.
 * `deep`: how deep the hanging folds are, in metres. `stride` holds how far apart her thighs are, `sway` how the cloth trails.
 */
export function drape(shader, { hip, hem, waist, chest, deep, stride, sway, sleeves = false, swing = 0.22, crumple = 1, calm = 0, creased = 1, pulled = false }) {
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
      float dent = 0.; // how deep in a crease a spot lies, 0 to 1
      ${pulled ? `// Creases that spread like a fan: r is the way from where they start, up the way none of them goes, many how close they lie.
      float fan(vec2 r, vec2 up, float many, float own, float inner, float outer, float deep, float much){
        float l = length(r), a = atan(up.x * r.y - up.y * r.x, -dot(up, r)), on = smoothstep(inner * .4, inner, l) * smoothstep(outer, outer * .45, l) * smoothstep(3.1, 2.3, abs(a)) * much; on = max(on - .01, 0.); if (on <= 0.) return 0.;
        float t = abs(vnoise(vec2(a * many + own + 1.1 * vnoise(r * 13. + own), l * 9. + own)) * 2. - 1.), some = .35 + .65 * smoothstep(.3, .65, vnoise(vec2(a * many * .5 - own, 3.)));
        dent = max(dent, on * some * smoothstep(.42, .03, t)); return on * some * deep * (sqrt(t * t + .012) - .5); }
      float drawn(vec3 p, float front){
        float x = abs(p.x), left = p.x < 0. ? 1. : 0., who = 5. + 12. * left + (front < 0. ? 31. : 0.), edge = smoothstep(.02, .4, abs(front)), apart = smoothstep(.0, .035, x);
        float h = fan(vec2(x - .144, p.y - 1.19), vec2(.4, -.917), 2.9, who, .055, .15, .0054, edge * apart * (front > 0. ? smoothstep(.055, .1, length(vec2(x - .062, p.y - 1.15))) : 1.)); // smooth over the bust
        h += fan(vec2(x - .15, p.y - 1.045 + .035 * left), vec2(1., 0.), 4.2, who + 3., .06, front > 0. ? .13 : .16, .0034, edge * apart);
        if (front > 0.) h += fan(vec2(x - .062, p.y - 1.15), vec2(0., 1.), 2.6, who + 8., .075, .2, .0034, .7 * edge * apart * smoothstep(1.2, 1.12, p.y));
        return h; }` : ''}
      float cloth(vec3 p){ // how far the cloth stands off, in metres
        vec2 d = normalize(p.xz - vec2(0., .035) + 1e-4);
        float h = tube(p, 1.2) * hang(p) * ${f(deep)};
        float side = p.x * 5.;
        // Soft slanting creases where the body bends.
        float gather = exp(-pow((p.y - ${f(waist)}) / .085, 2.)), slant = p.y * 17. + side * mix(1.1, 1.8, smoothstep(-.4, .4, d.y)) + vnoise(d * 2.2) * 3. + vnoise(vec2(p.x * 9., p.y * 7.)) * 1.6;
        h += crease(vnoise(vec2(slant, d.x * 1.7 + 4.))) * gather * .0034;
        h += crease(vnoise(vec2(slant * .55 + 9., d.y * 2.3))) * exp(-pow((p.y - ${f((waist + chest) / 2)}) / .11, 2.)) * .0022;
        h *= ${f(creased)} * (1. - ${f(calm)} * smoothstep(-.1, .75, d.y)); // flat over the stomach
        ${pulled ? 'dent = 0.; h += drawn(p, d.y);' : ''}
        // Pulled tight from hip to hip as the legs part.
        float pull = exp(-pow((p.y - ${f(hip)}) / .1, 2.));
        h += crease(vnoise(vec2(p.y * 24. + side * sign(uStride) * 3.4, d.x * .8 + 2.))) * pull * ${f(creased)} * min(abs(uStride) * .0075, .005);
        ${sleeves ? `float arm = smoothstep(.2, .27, abs(p.x)) * smoothstep(${f(hip)}, ${f(hip + 0.06)}, p.y);
        h = mix(h, crease(vnoise(vec2(abs(p.x) * 23. - p.y * 13., p.z * 9. + p.y * 4.))) * .0062 + vnoise(vec2(abs(p.x) * 9. - p.y * 5., p.z * 14.)) * .006, arm);
        float leg = smoothstep(${f(hem + 0.02)}, ${f(hem - 0.05)}, p.y);
        h = mix(h, crease(vnoise(vec2(p.y * 24. + p.x * 15., p.z * 9.))) * ${f(0.0045 * crumple)}, leg);` : ''}
        return h; }`)
    .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      float lie = cloth(vCut), sunk = dent;
      { vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), r1 = cross(py, normal), r2 = cross(normal, px);
        float det = dot(px, r1) * faceDirection, hx = cloth(vCut + dFdx(vCut)) - lie, hy = cloth(vCut + dFdy(vCut)) - lie;
        normal = normalize(max(abs(det), 1e-9) * normal - sign(det) * (hx * r1 + hy * r2) * 1.5); }
      diffuseColor.rgb *= mix(1., .74 + .3 * smoothstep(0., ${f(deep * 0.75)}, lie), hang(vCut)); // less light reaches between the folds
      diffuseColor.rgb *= 1. - .3 * sunk * vec3(1., .96, .9);`)
    .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      reflectedLight.indirectDiffuse *= mix(1., .8 + .24 * smoothstep(0., ${f(deep * 0.8)}, lie), hang(vCut));`);
}

/** The wood's light is green; white cloth and fair skin keep more of their own colour under it. `glare`: how much full sun is held back, so that it does not bleach them. */
export function trueColour(shader, keep, warm, glare = '0.') {
  shader.fragmentShader = shader.fragmentShader.replace('#include <aomap_fragment>', `
      { // what falls on the surface, before the surface colours it
        vec3 own = max(diffuseColor.rgb, vec3(.02)), falls = reflectedLight.indirectDiffuse / own;
        reflectedLight.indirectDiffuse = own * mix(dot(falls, vec3(.3, .59, .11)) * vec3(${warm}), falls, ${keep.toFixed(2)});
        float sun_ = (${glare}) * max(dot(reflectedLight.directDiffuse, vec3(.3333)) - .1, 0.); reflectedLight.directDiffuse *= mix(vec3(1.), vec3(1.04, .97, .9), min(sun_, 1.)) / (1. + sun_); reflectedLight.directSpecular /= 1. + sun_; }
      #include <aomap_fragment>`);
}
