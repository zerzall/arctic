// Water that stands in a tiled basin: the little glazed tiles waver under it, light runs over them in nets, and rings
// spread from every thread that falls in.
import * as THREE from 'three';
import { NOISE_GLSL, SUN, cloudLight, dusk, hour, time } from './shading.js';
import { Kit } from './kit.js';

const TAU = Math.PI * 2;

/** A still surface from `inner` to `outer`, eight-sided when `sides` is 8; `drops` threads fall into it `at` metres from the middle. */
export function basinWater(inner, outer, { sides = 48, turn = 0, deep = 0.22, drops = 8, at = outer * 0.6, first = 0 } = {}) {
  const f = v => v.toFixed(4);
  return new THREE.Mesh(new THREE.RingGeometry(inner, outer, sides, 1, turn).rotateX(-TAU / 4), new THREE.ShaderMaterial({
    uniforms: { uTime: time, uHour: hour, uDusk: dusk, uLight: cloudLight },
    vertexShader: 'varying vec3 vAt, vEye, vFrom; varying vec2 vSun; void main(){ vAt = position; vec4 w = modelMatrix * vec4(position, 1.); vEye = cameraPosition - w.xyz; vFrom = transpose(mat3(modelMatrix)) * vEye; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `varying vec3 vAt, vEye, vFrom; uniform float uTime, uDusk; uniform vec3 uHour, uLight; ${NOISE_GLSL}
      float rings(vec2 p){ float sum = 0.; for (int k = 0; k < ${drops}; k++) { float a = ${f(first)} + float(k) * ${f(TAU / Math.max(1, drops))}; float d = length(p - vec2(sin(a), cos(a)) * ${f(at)}); sum += sin(d * 74. - uTime * 9. + float(k) * 1.7) * exp(-d * 7.5); } return sum; }
      float swell(vec2 p){ return rings(p) * .011 + (vnoise(p * 5. + uTime * vec2(.5, .3)) + .5 * vnoise(p * 11. - uTime * vec2(.4, .6))) * .012; }
      void main(){ vec2 p = vAt.xz; float e = .012, h = swell(p); vec3 n = normalize(vec3((h - swell(p + vec2(e, 0.))) / e * .55, 1., (h - swell(p + vec2(0., e))) / e * .55)), eye = normalize(vFrom);
        vec2 q = p - eye.xz / max(eye.y, .35) * ${f(deep * 0.72)} + n.xz * ${f(deep * 1.1)}; float r = length(q), a = atan(q.x, q.y);
        // little tiles laid in rings round an eight-pointed star
        float each = .052, row = floor(r / each), count = max(6., floor(${f(TAU)} * (row + .5))), cell = a / ${f(TAU)} * count, joint = min(min(fract(r / each), 1. - fract(r / each)) * each, min(fract(cell), 1. - fract(cell)) * ${f(TAU)} * r / count);
        float pick = hash21(vec2(row, mod(floor(cell), count))), star = r - ${f(outer * 0.62)} * (.8 + .2 * abs(mod(a / ${f(TAU)} * 16. + .5, 2.) - 1.)), wide = fwidth(q.x) + fwidth(q.y);
        vec3 tileHue = star < 0. ? mix(vec3(.05, .42, .42), vec3(.1, .6, .55), pick) : mix(vec3(.02, .1, .3), vec3(.03, .19, .42), pick); if (abs(star) < .028) tileHue = vec3(.72, .5, .2); if (pick > .93) tileHue = mix(tileHue, vec3(.8, .76, .62), .7);
        vec3 bed = mix(vec3(.42, .4, .34), tileHue, smoothstep(.0015, .004 + wide, joint));
        vec2 w = q * 4.2 + vec2(vnoise(q * 3. + uTime * .5), vnoise(q * 3. - uTime * .4 + 7.)) * 1.1; float net = pow(1. - abs(vnoise(w + uTime * .2) - .5) * 2., 7.) + .6 * pow(1. - abs(vnoise(w * 1.9 - uTime * .3) - .5) * 2., 9.);
        vec3 light = mix(uLight, vec3(1., .78, .5) * .5, uDusk * .55); vec3 c = bed * light * (.42 + .85 * net) * vec3(.72, .98, .96);
        float graze = .025 + .975 * pow(1. - max(dot(n, eye), 0.), 5.); vec3 back = reflect(-eye, n); c = mix(c, uLight * mix(vec3(.36, .52, .62), vec3(.75, .85, .95), smoothstep(0., .8, back.y)), min(graze, .8));
        vec3 away = reflect(-normalize(vEye), vec3(0., 1., 0.)) ; float glint = pow(max(dot(normalize(away + vec3(n.x, 0., n.z) * 1.6), vec3(${SUN.toArray().map(f).join(',')})), 0.), 420.);
        c += vec3(1., .93, .8) * glint * 2.2 * (1. - uDusk) + vec3(1., .72, .4) * uDusk * pow(net, 2.) * .12; c += uLight * max(rings(p), 0.) * .05;
        gl_FragColor = vec4(c, 1.); }` }));
}

/** Threads of water along lines of points; they thin out as they fall, and run. */
export function threads(lines, r = 0.008) {
  const kit = new Kit(3);
  for (const points of lines) { const from = kit.count, sides = 6; kit.pole(points, points.map((_, i) => r * (1 - 0.45 * i / (points.length - 1))), sides, [1, 1, 1]); for (let i = from; i < kit.count; i++) kit.uv.splice(i * 2, 2, 0, Math.floor((i - from) / (sides + 1)) / (points.length - 1)); }
  return new THREE.Mesh(kit.geometry(), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uTime: time, uLight: cloudLight, uDusk: dusk },
    vertexShader: 'uniform float uTime; varying float vDown; varying vec3 vN, vE; void main(){ vDown = uv.y; vec4 w = modelMatrix * vec4(position + normal * .004 * vDown * sin(vDown * 34. - uTime * 24.), 1.); vN = mat3(modelMatrix) * normal; vE = cameraPosition - w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: 'varying float vDown; varying vec3 vN, vE; uniform float uTime, uDusk; uniform vec3 uLight; void main(){ float rim = pow(1. - abs(dot(normalize(vN), normalize(vE))), 1.4), run = .5 + .5 * sin(vDown * 52. - uTime * 27.); vec3 c = mix(vec3(.5, .74, .78), vec3(1.), rim * .7 + run * .3) * mix(uLight, vec3(.8, .66, .5), uDusk * .5); gl_FragColor = vec4(c, .26 + .5 * rim + .14 * run); }' }));
}
