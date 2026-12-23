// The floors of the treetop town: boards laid in chevrons between dark strips, a border of inlaid leaves along the railing, and on the
// landing the great stump itself, sawn flat and polished: its rings, its rays, and its cracks filled with amber that glows at night.
import * as THREE from 'three';
import { vec } from './kit.js';
import { NOISE_GLSL, patch, wetted } from './shading.js';

const TAU = Math.PI * 2, f = v => v.toFixed(5), SIDES = 12;

/** A floor of twelve sides round (x, z). `slab` is the radius of the polished stump in its middle; 0 for none. */
export function layFloor(yard, x, y, z, R, { inner = 0, slab = 0 } = {}) {
  const kit = yard.parquet, UP = vec(0, 1, 0), DARK = [0.52, 0.4, 0.3], kind = [slab / 40, R / 40, 1], n = 3;
  for (let k = 0; k < SIDES; k++) {
    const [a, b] = [k, k + 1].map(i => i / SIDES * TAU), at = (r, q, h = 0) => vec(x + Math.cos(q) * r, y + h, z + Math.sin(q) * r);
    for (let i = 0; i < n; i++) {
      const r0 = Math.max(0.001, inner + (R - inner) * i / n), r1 = inner + (R - inner) * (i + 1) / n, c = kit.count;
      for (const [r, q] of [[r0, a], [r0, b], [r1, b], [r1, a]]) kit.vertex(at(r, q, 0.006), UP, Math.cos(q) * r, Math.sin(q) * r, kind);
      kit.index.push(c, c + 1, c + 2, c, c + 2, c + 3);
    }
    yard.timber.plank(at(R - 0.02, b, -0.012), at(Math.max(0.02, inner), b, -0.012), at(Math.max(0.02, inner), a, -0.012), at(R - 0.02, a, -0.012), 0.06, DARK); // what one sees from below
  }
}

export const parquet = tex => patch(new THREE.MeshStandardMaterial({ map: tex.timber, vertexColors: true, roughness: 0.6, envMapIntensity: 0.9 }), 'parquet', shader => {
  shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vOn; varying vec3 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOn = uv; vAt = position;');
  shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>
      uniform float uDusk, uNight, uTime; varying vec2 vOn; varying vec3 vAt; float high_ = 1., shiny = 0., amber = 0., wood_ = 1.; ${NOISE_GLSL}
      const vec3 OAK = vec3(.235, .158, .088), MAPLE = vec3(.47, .35, .205), WALNUT = vec3(.088, .054, .033), CHERRY = vec3(.22, .092, .046);
      vec3 raised(vec3 N, vec3 p, vec2 dh, float deep){ vec3 px = dFdx(p), py = dFdy(p), r1 = cross(py, N), r2 = cross(N, px); float det = dot(px, r1); return normalize(abs(det) * N - deep * sign(det) * (dh.x * r1 + dh.y * r2)); }
      /** A runner of leaves: q.x counts leaves along it, q.y goes from -1 to 1 across. x: leaf, y: every other one, z: stem and berries. */
      vec3 runner(vec2 q, float px){
        vec3 sum = vec3(0.); float wave = .3 * sin(q.x * 3.14159); sum.z = 1. - smoothstep(.045, .045 + px, abs(q.y - wave));
        for (int k = -1; k <= 1; k++) { float i = floor(q.x) + float(k), way = mod(i, 2.) < .5 ? 1. : -1.; vec2 o = q - vec2(i + .58, -way * .3); float c = cos(way * .62), s = sin(way * .62); o = vec2(o.x * c - o.y * s, o.x * s + o.y * c);
          float l = o.x / .62, w = .27 * (1. - l * l) * (1. - .3 * l), in_ = smoothstep(-px, px, w - abs(o.y)) * step(abs(l), 1.) * smoothstep(px * .4, px * 1.4, abs(o.y) + .012 - px * .2); if (way > 0.) sum.x = max(sum.x, in_); else sum.y = max(sum.y, in_);
          sum.z = max(sum.z, 1. - smoothstep(.075, .075 + px, length(q - vec2(i + 1., -way * .02 + (mod(i, 2.) < .5 ? .62 : -.62))))); }
        return sum; }`)
    .replace('#include <map_pars_fragment>', `#include <map_pars_fragment>
      /** Grain along y, its light and dark about 1. */
      float grain(vec2 at, vec2 gx, vec2 gy){ return clamp(dot(textureGrad(map, at, gx, gy).rgb, vec3(.33)) / max(dot(textureLod(map, at, 9.).rgb, vec3(.33)), .02), .35, 1.8); }`)
    .replace('#include <map_fragment>', '')
    .replace('#include <color_fragment>', `{
      float R = vColor.y * 40., slab = vColor.x * 40., far = length(vOn), a = atan(vOn.y, vOn.x), mid = (floor(a / ${f(TAU / SIDES)}) + .5) * ${f(TAU / SIDES)}; vec2 out_ = vec2(cos(mid), sin(mid)), side_ = vec2(-out_.y, out_.x);
      float r = dot(vOn, out_), s = dot(vOn, side_), e = R * ${f(Math.cos(TAU / 24))} - r, mitre = (r * ${f(Math.tan(TAU / 24))} - abs(s)) * ${f(Math.cos(TAU / 24))};
      vec2 dx = dFdx(vAt.xz), dy = dFdy(vAt.xz); float px = max(length(dx), length(dy)) * .7, lie = sign(s), k45 = .70711;
      vec2 across = (out_ + lie * side_) * k45, along = (out_ - lie * side_) * k45; float wide = .17, joint, id; vec3 c;
      if (far < slab) { // the stump: rings that remember good years and dry ones
        vec2 round_ = vOn / max(far, .001); float knobbly = vnoise(round_ * 1.7 + 4.) * .5 + vnoise(round_ * 4.3 + 9.) * .2 + .12 * vnoise(round_ * 11.), t = far / slab, rr = far * (1. - .16 * (knobbly - .4) * t) + .05 * vnoise(vOn * 2.3);
        float years = rr * 17. + 5. * vnoise(vec2(rr * 1.9, 3.)) + 2.2 * vnoise(vec2(rr * 6., 8.)), w = fwidth(years), year = fract(years), ring = smoothstep(.0, .75, year) * (1. - smoothstep(.86, 1., year)), soft = clamp(1.4 - w * 1.6, 0., 1.);
        float decade = vnoise(vec2(rr * 5.2, 21.)), rays = vnoise(vec2(a * 95. / 6.2832 * 6.2832, rr * 1.3)) * smoothstep(.6, 2., far) * smoothstep(.02, .006, px);
        c = mix(vec3(.15, .058, .028), vec3(.34, .205, .1), smoothstep(.1, .9, t + .22 * (decade - .5))); c = mix(c, vec3(.45, .335, .2), smoothstep(.82, .93, t + .05 * (knobbly - .4)));
        c *= mix(.86, .5 + .7 * ring, soft) * (.82 + .3 * decade) * (.93 + .16 * rays); high_ = mix(1., .82 + .18 * ring, soft); shiny = .55;
        c = mix(c, vec3(.05, .03, .02), smoothstep(slab - .2, slab - .13, far + .1 * (vnoise(round_ * 23.) - .5))); // the bark
        float open_ = 0.; for (int i = 0; i < 6; i++) { float n = float(i), at_ = n * 1.0472 + .5 * sin(n * 5.1) + .06 * (vnoise(vec2(far * 1.3, n * 7.)) - .5) + .008 * (vnoise(vec2(far * 5., n * 3.)) - .5), from = .5 + 1.9 * fract(n * .37), gap_ = max(0., far - from) * (.012 + .012 * fract(n * .71)); float d = abs(mod(a - at_ + 3.14159, 6.28319) - 3.14159) * far; open_ = max(open_, (1. - smoothstep(gap_ - px * .5, gap_ + px, d)) * step(from, far) * min(1., gap_ / px * 1.4 + .1)); }
        amber = open_ * smoothstep(slab - .1, slab - .24, far); c = mix(c, vec3(.42, .16, .018) * (.7 + .6 * vnoise(vOn * 9.)), amber); shiny = mix(shiny, 1., amber); wood_ = 0.;
        c = mix(c, vec3(.02), (1. - smoothstep(.0, .03 + px, slab - far)));
      } else {
        bool band = e > .2 && e < 1.02, ring = slab > 0. && far < slab + .98, strip = mitre < .1 && !ring; vec2 g; vec3 species;
        if (ring) { float n = floor(6.28319 * (slab + .5) / .62 / 2. + .5) * 2.; vec2 q = vec2(a / 6.28319 * n, (far - slab - .5) / .36); vec3 m = runner(q, px / .36 * .9); float edge = .47 - abs(far - slab - .5); species = mix(WALNUT, MAPLE, m.x); species = mix(species, CHERRY * 1.25, m.y); species = mix(species, MAPLE * vec3(1.05, .86, .6), m.z * (1. - max(m.x, m.y)));
          species = mix(MAPLE, species, smoothstep(.045 - px, .045 + px, edge)); joint = min(edge + .02, abs(edge - .045)); g = vec2(far, a * slab); id = 7.; }
        else if (e < 1.09 && e > .13) { float half_ = r * ${f(Math.tan(TAU / 24))}, n = max(2., floor(2. * half_ / .62 / 2. + .5) * 2.); vec2 q = vec2((s / half_ * .5 + .5) * n, (e - .61) / .36); vec3 m = runner(q, px / .36 * .9); float edge = .47 - abs(e - .61); species = mix(WALNUT, MAPLE, m.x); species = mix(species, CHERRY * 1.25, m.y); species = mix(species, MAPLE * vec3(1.05, .86, .6), m.z * (1. - max(m.x, m.y)));
          species = mix(MAPLE, species, smoothstep(.045 - px, .045 + px, edge)); joint = min(edge + .02, abs(edge - .045)); g = vec2(e, s); id = 3.; }
        else if (e <= .13) { species = WALNUT * 1.5; joint = min(e + .1, .13 - e); g = vec2(e, s); id = 5.; }
        else if (strip) { species = mix(WALNUT, MAPLE, smoothstep(.062 - px, .062 + px, mitre)); joint = min(abs(mitre - .062), .1 - mitre); g = vec2(mitre, r); id = 9.; }
        else { float t = dot(vOn, across), n = floor(t / wide); joint = min(min(t - n * wide, (n + 1.) * wide - t), abs(s)); id = n + 37. * floor(mid * 4.) + (lie > 0. ? 400. : 0.); float pick = hash21(vec2(id, 5.)); g = vec2(t, dot(vOn, along));
          species = mod(n, 6.) < 1. ? mix(WALNUT * 1.7, CHERRY, pick) : OAK * (.74 + .5 * pick) * mix(vec3(1.), vec3(1.12, .95, .8), hash21(vec2(id, 9.))); }
        vec2 off = vec2(hash21(vec2(id, 1.)), hash21(vec2(id, 2.)) * 9.), u = vec2(g.x / .95, g.y / 1.7) + off;
        vec2 ux, uy; if (id > 9.5 || id < 0.) { ux = vec2(dot(dx, across) / .95, dot(dx, along) / 1.7); uy = vec2(dot(dy, across) / .95, dot(dy, along) / 1.7); } else { ux = vec2(length(dx)) * .7; uy = vec2(length(dy)) * .7; }
        float lum = grain(u, ux, uy); c = species * mix(1., lum, .85); high_ = .82 + .18 * min(lum, 1.) * smoothstep(.012, .004, px) - .6 * (1. - smoothstep(.0, .009, joint)) * smoothstep(.007, .002, px); shiny = .3;
        c *= 1. - .75 * (1. - smoothstep(.0025, .0035 + px, joint)) * min(1., .007 / px + .25);
      }
      float worn = fbm2(vAt.xz * .4 + 7.), trod = smoothstep(.42, .62, worn);
      c *= (.72 + .5 * worn) * mix(vec3(1.26, 1.1, 1.02), vec3(1.05), uDusk);
      float moss = wood_ * smoothstep(.56, .74, fbm2(vAt.xz * .9 + 31.) + .16 * (1. - smoothstep(0., .05, joint)) + .14 * smoothstep(1.4, .0, e) - .04); c = mix(c, vec3(.075, .12, .032) * (.6 + 1.2 * dot(c, vec3(.5))), moss * .5); shiny *= 1. - moss;
      diffuseColor.rgb = c; shiny *= .75 + .5 * (1. - trod); }`)
    .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(mix(.82, .2, shiny) + .12 * (vnoise(vAt.xz * 9.) - .5), .12, 1.);')
    .replace('#include <normal_fragment_maps>', `{ float off = length(vViewPosition); if (off < 12.) normal = raised(normal, -vViewPosition, vec2(dFdx(high_), dFdy(high_)), .006 * smoothstep(12., 5., off)); }`)
    .replace('#include <aomap_fragment>', '#include <aomap_fragment>\nreflectedLight.directSpecular *= mix(.22, 1., uDusk); // a floor walked on for years does not glare in the sun')
    .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(1.4, .48, .06) * amber * (.05 + .5 * uNight + .22 * uDusk) * (.7 + .3 * sin(uTime * .8 + vAt.x * 1.3 + vAt.z * .9));');
  wetted(shader);
});
