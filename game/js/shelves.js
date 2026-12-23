// Shelf fungi: half-moons that grow out of old bark, ring by ring.
import * as THREE from 'three';
import { NOISE_GLSL, patch } from './shading.js';

/** One of them, `na` steps round its rim. */
export function plate(na, fine) {
  // A half-moon grown from its middle outwards: ripples on top, a rolled lip at a wavy rim, and a hollow underneath.
  const outline = [[0, 0.3], [0.25, 0.27], [0.45, 0.205], [0.62, 0.15], [0.8, 0.085], [0.93, 0.045], [0.99, 0.015], [1, -0.02], [0.97, -0.045], [0.86, -0.045], [0.5, -0.12], [0, -0.26]].filter((_, k) => fine || ![1, 3, 5, 8].includes(k)), nr = outline.length, place = [], index = [];
  for (let i = 0; i <= na; i++) {
    const a = (i / na - 0.5) * 3.7, wave = Math.sin(a * 5.3 + 0.7) * 0.42 + Math.sin(a * 11.1) * 0.3;
    for (const [r, h] of outline) {
      const rim = 0.93 + 0.075 * wave * r, ripple = h > 0.02 ? Math.sin(r * 21) * 0.012 : 0;
      place.push(Math.sin(a) * r * rim * 1.08, h + ripple + (wave * 0.075 - 0.07) * r * r, Math.cos(a) * r * rim);
    }
  }
  for (let i = 0; i < na; i++) for (let k = 0; k < nr - 1; k++) { const a = i * nr + k, b = a + nr; index.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(place, 3)); g.setIndex(index); g.computeVertexNormals();
  return g;
}

/** Its skin; `lit` ones glow from below. Each is told apart by where it stands. */
export function plateSkin(key, lit = false) {
  return patch(new THREE.MeshStandardMaterial({ roughness: 0.82 }), key, shader => {
    // No two of a stair are alike: each leans to a side, and its rim swells where it had more to feed on.
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec4 vP;').replace('#include <begin_vertex>', `#include <begin_vertex>
        float own = fract(instanceMatrix[3].x * 3.7 + instanceMatrix[3].y * 5.3 + instanceMatrix[3].z * 7.1) * 6.28, t = atan(position.x, position.z), far = length(position.xz);
        transformed.xz *= 1. + far * (.15 * sin(t * 1.3 + own) + .06 * sin(t * 3.1 + own * 3.)); transformed.y += far * far * .07 * sin(t * 2.3 + own * 5.); vP = vec4(position, own);`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec4 vP; uniform float uTime, uDusk; ${NOISE_GLSL}
        float round_(vec2 p){ float t = atan(p.x, p.y); return length(p) + .035 * vnoise(vec2(t * 2.4 + vP.w * 7., 3.)) + .016 * vnoise(vec2(t * 8., vP.w * 9.)); }
        // Its years, one ring outside the other, each of its own width, furrowed between; fine down that runs outwards on it.
        float zones(vec2 p){ float g = round_(p) * 11.5, n = vnoise(vec2(g * 1.3 + vP.w * 5., 9.)); return g + n * 1.1; }
        float swell(vec2 p){ float z = fract(zones(p)); return .013 * smoothstep(0., .3, z) * smoothstep(1., .55, z) + .004 * vnoise(vec2(atan(p.x, p.y) * 34., length(p) * 11.)); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float r = length(vP.xz), t = atan(vP.x, vP.z), grown = round_(vP.xz), below = normalize(vNormal * mat3(viewMatrix)).y;
        float z = zones(vP.xz), id = floor(z), f = z - id, a1 = fract(sin(id * 12.99 + vP.w * 3.) * 437.6), a0 = fract(sin((id - 1.) * 12.99 + vP.w * 3.) * 437.6), band = mix(a0, a1, smoothstep(0., .22, f));
        vec3 dark = diffuseColor.rgb * vec3(.4, .27, .18), warm = diffuseColor.rgb * vec3(1.1, .84, .6), grey = vec3(dot(diffuseColor.rgb, vec3(.4))) * vec3(1.15, 1.05, .9);
        vec3 top = band < .5 ? mix(dark, warm, band * 2.) : mix(warm, grey, band * 2. - 1.);
        top *= (.72 + .5 * vnoise(vec2(t * 42., r * 9.))) * (.8 + .4 * vnoise(vP.xz * 21.)) * mix(.62, 1., smoothstep(0., .16, f) * smoothstep(1., .9, f));
        top = mix(top, vec3(.055, .085, .025), .7 * smoothstep(.62, .84, vnoise(vP.xz * 6. + vP.w) * .5 + vnoise(vP.xz * 27.) * .3 + .45 * (1. - r))); // green has settled on its oldest part
        top = mix(top, vec3(.6, .52, .38), smoothstep(.87, .955, grown - .02)); // pale where it still grows
        vec2 hole = vP.xz * 46.; float px = max(fwidth(hole.x), fwidth(hole.y)); vec2 cell = fract(hole) - .5;
        vec3 under = vec3(.46, .38, .27) * (.8 + .3 * vnoise(vP.xz * 8.)) * mix(1. - .6 * smoothstep(.36, .22, length(cell)), .82, max(smoothstep(.2, .6, px), smoothstep(.9, .93, r)));
        diffuseColor.rgb = mix(under, top, smoothstep(-.35, .15, below));`)
      .replace('#include <normal_fragment_maps>', `{ vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), r1 = cross(py, normal), r2 = cross(normal, px); vec2 p = vP.xz, qx = p + dFdx(p), qy = p + dFdy(p); float on = (1. - smoothstep(7., 16., length(vViewPosition))) * smoothstep(-.1, .2, normalize(vNormal * mat3(viewMatrix)).y);
        if (on > 0.) { float det = dot(px, r1), h = swell(p); vec2 g = clamp(vec2(swell(qx) - h, swell(qy) - h) * on * .7, -length(px) * 1.4, length(px) * 1.4); normal = normalize(abs(det) * normal - sign(det) * (g.x * r1 + g.y * r2)); } }`);
    // Some of them glow from below, and a little through the thin of the rim: by night they show where to walk.
    if (lit) shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>', `
        vec3 hue = mix(vec3(1., .47, .13), vec3(1., .66, .27), fract(vP.w * 1.7)); float low = 1. - smoothstep(-.35, .15, below);
        totalEmissiveRadiance += hue * (low * (under.r * 1.5) * (.35 + .9 * r) + (1. - low) * smoothstep(.8, .97, grown) * .42) * (.86 + .14 * sin(uTime * .7 + vP.w * 6.4)) * mix(.16, 1.15, uDusk);`);
  });
}
