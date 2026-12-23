// Fish: one body that every shoal shares, stretched and painted differently for each kind.
import * as THREE from 'three';
import { Kit, vec } from './kit.js';

const TAU = Math.PI * 2, WHITE = [1, 1, 1];

/**
 * A fish, nose towards +x, about a metre long. Its uv tells what a spot belongs to: up to 1 it runs round the body;
 * above 2 it is a fin (above 3 one that beats), the fraction across its rays, v from the root to the edge.
 */
export function fishShape(fine = true) {
  const kit = new Kit(10), across = fine ? 22 : 13, along = fine ? 22 : 13;
  const curve = (points, k) => { const c = new THREE.CatmullRomCurve3(points.map(q => vec(q[0], q[k], 0)), false, 'centripetal'); return t => c.getPoint(t); };
  // from the lips to the root of the tail: how thick, how far up, how far down
  const lines = [[0.5, 0.004, 0.008, -0.01], [0.475, 0.028, 0.034, -0.032], [0.4, 0.06, 0.088, -0.076], [0.29, 0.084, 0.142, -0.12], [0.13, 0.097, 0.176, -0.156], [-0.04, 0.09, 0.172, -0.16], [-0.2, 0.066, 0.128, -0.118], [-0.33, 0.036, 0.07, -0.066], [-0.41, 0.018, 0.047, -0.045], [-0.455, 0.008, 0.05, -0.049]];
  const wide = curve(lines, 1), up = curve(lines, 2), low = curve(lines, 3);
  const body = (u, t) => { const a = u * TAU, x = up(t).x, top = up(t).y, bottom = low(t).y, s = Math.sin(a), c = Math.cos(a); return vec(x, (top + bottom) / 2 + s * (top - bottom) / 2, Math.sign(c) * Math.abs(c) ** 0.92 * wide(t).y); };
  /** A surface from (u, v), its normals from its own shape. */
  const skin = (at, nu, nv, part) => {
    const base = kit.count, a = vec(), b = vec(), e = 1e-3;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const u = i / nu, v = j / nv, q = at(u, v), v0 = Math.min(v, 1 - e), u0 = Math.min(u, 1 - e);
      const n = a.subVectors(at(u0 + e, v), at(u0, v)).cross(b.subVectors(at(u, v0 + e), at(u, v0))).clone();
      if (n.lengthSq() < 1e-16) n.set(1, 0, 0);
      kit.vertex(q, n.normalize(), part + u * (part ? 0.999 : 1), v, WHITE);
    }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const p = base + j * (nu + 1) + i, q = p + nu + 1; kit.index.push(p, p + 1, q, p + 1, q + 1, q); }
  };
  skin((u, v) => body(u, v ** 1.15), across, along, 0);
  // Where the back and the belly are at a place along the body, for the fins to stand on.
  const edge = (line, x) => { let a = 0, b = 1; for (let k = 0; k < 18; k++) { const m = (a + b) / 2; if (line(m).x > x) a = m; else b = m; } return line((a + b) / 2).y; };
  const mixed = (a, b, t) => a + (b - a) * t, n = fine ? 12 : 7;
  skin((u, v) => { const k = u * 2 - 1, f = Math.abs(k) ** 1.4; return vec(-0.43 - v * (0.13 + 0.12 * f), k * mixed(0.045, 0.25, v ** 0.8), 0.012 * Math.sin(u * 9) * v); }, n, 3, 2); // the tail, forked
  skin((u, v) => { const x = mixed(0.2, -0.33, u), h = 0.13 * Math.sin(Math.PI * Math.min(1, 0.12 + u * 0.95)) ** 0.6 * (1 - 0.35 * u) + 0.02; return vec(x - v * (0.05 + 0.05 * u), edge(up, x) - 0.012 + v * h, 0.006 * Math.sin(u * 17) * v); }, n, 3, 2); // along the back
  skin((u, v) => { const x = mixed(-0.06, -0.34, u), h = 0.11 * (1 - u) ** 0.5 + 0.03; return vec(x - v * (0.07 + 0.02 * u), edge(low, x) + 0.012 - v * h, 0); }, Math.ceil(n * 0.7), 2, 2);
  for (const s of [-1, 1]) {
    skin((u, v) => { const k = s > 0 ? u : 1 - u, a = mixed(-0.95, 0.5, k); return vec(0.17 - v * 0.17 * Math.cos(a * 0.9) * (1 - 0.25 * Math.abs(k - 0.4)), -0.035 + mixed(-0.018, 0.018, k) + v * 0.17 * Math.sin(a), s * (0.088 + v * 0.085)); }, Math.ceil(n * 0.6), 2, 3); // those at its sides beat
    skin((u, v) => { const k = s > 0 ? u : 1 - u, x = mixed(0.1, 0.03, k); return vec(x - v * 0.1, edge(low, x) + 0.02 - v * (0.1 - 0.05 * k), s * (0.03 + v * 0.03)); }, 3, 2, 2);
  }
  return kit.geometry();
}

/**
 * GLSL (needs NOISE_GLSL): the coat of a fish at `b`, its own place on it. `kind`: 0 two colours along the body, up to 6 so many bands, above that patches as on a carp.
 * `shine` says how wet it glistens, `cut` is 0 where a fin has ended.
 */
export const FISH_GLSL = /* glsl */`
  vec3 fishCoat(vec3 b, vec2 part, vec3 one, vec3 two, float kind, float own, out float shine, out float cut){
    float band = kind > 6. ? smoothstep(.45, .5, vnoise(vec2(b.x * 4.6 + own * 90., b.y * 5. + own * 31. + b.z * 4.)) + .06 * vnoise(b.xy * 40.))
      : kind > .5 ? smoothstep(.0, .3, sin(b.x * kind * 5. + 1.2 + .7 * sin(b.y * 6. + 1.))) : smoothstep(.0, .06, b.y + b.x * .3 + .02 * sin(b.x * 22.));
    vec3 c = mix(one, two, band); shine = 0.; cut = 1.;
    if (kind > .5 && kind < 6.) c *= 1. - 2.4 * band * (1. - band); // a dark seam round every band
    if (part.x < 1.5) {
      c *= mix(.5, 1.1, smoothstep(.19, -.03, b.y)); c = mix(c, vec3(.93, .92, .86), .55 * smoothstep(-.05, -.15, b.y)); // dark above and pale below, as fish are
      vec2 q = vec2(b.x + b.y * .8, b.x - b.y * .8) * (kind > 6. ? 105. : 74.); float px = max(fwidth(q.x), fwidth(q.y)), net = sqrt(abs(sin(q.x) * sin(q.y))), body = smoothstep(.27, .2, b.x);
      float scales = body * (1. - smoothstep(.7, 2., px)); c *= mix(1., .78 + .32 * net, scales); c *= 1. - .3 * scales * smoothstep(.009, .002, abs(b.y - .035 - .05 * b.x));
      float r = length((b.xy - vec2(.35, 0.)) * vec2(1., .8)); c *= 1. - .55 * smoothstep(.013, .0, abs(r - .155)) * step(b.x, .31); // the cover of its gills
      c *= 1. - .7 * smoothstep(.007, .002, abs(b.y + .004 + (.5 - b.x) * .35)) * step(.445, b.x);
      vec2 e = (b.xy - vec2(.382, .034)) * (kind > 6. ? 1.45 : 1.); // a big fish has small eyes
      float d = length(e * vec2(1., .95)), w = max(fwidth(d), .0015);
      vec3 eye = mix(vec3(.004, .006, .01), mix(vec3(.85, .62, .2), one, .35), smoothstep(.021 - w, .021 + w, d)); eye = mix(eye, vec3(1.3), smoothstep(.008 + w, .008 - w, length(e - vec2(.008, .011))));
      c = mix(eye, c * mix(.55, 1., smoothstep(.034, .046, d)), smoothstep(.034 - w, .034 + w, d));
      shine = .75 + .6 * net * scales;
    } else {
      float t = fract(part.x), many = part.x > 3. ? 13. : 21., a = t * many, px = fwidth(a), ray = mix(.5, pow(abs(fract(a) - .5) * 2., 1.6), 1. - smoothstep(.25, .7, px));
      c = mix(c, one, .35) * mix(1.05, .55, ray) * mix(.8, 1.25, part.y); c *= 1. - .55 * smoothstep(.72, .9, part.y);
      cut = step(part.y, .93 + .07 * cos((t * many + .5) * 6.28318)); shine = .25;
    }
    return c;
  }`;
