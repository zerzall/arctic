// What the potters of the valley make, and what is heaped up for sale: glazed jars with a run of glaze over raw clay,
// painted ones, ribbed ones, and hills of ground spice. They are drawn along with whatever stone things stand near them.
import * as THREE from 'three';

export const POWDER = 0, GLAZED = 1, PAINTED = 2, RIBBED = 3;
let made = 0;
/** More points between those of a profile, on a smooth line through them. */
const rounder = (line, n) => line.flatMap((b, i) => {
  if (i === line.length - 1) return [b];
  const a = line[i - 1] || b, c = line[i + 1], d = line[i + 2] || c;
  return Array.from({ length: n }, (_, k) => { const t = k / n; return b.map((_, x) => { const v = 0.5 * (2 * b[x] + (c[x] - a[x]) * t + (2 * a[x] - 5 * b[x] + 4 * c[x] - d[x]) * t * t + (3 * b[x] - a[x] - 3 * c[x] + d[x]) * t ** 3); return x ? v : Math.max(0.001, v); }); });
});
/** Something from the wheel, standing at `at`. Its uv says which one it is, how it is finished, and where on it one looks. */
export function ware(kit, at, profile, sides, colour, style = GLAZED, how = {}) {
  const keep = kit.at.clone(), line = rounder(profile, how.round ?? 2), from = kit.count, id = made++ % 200, run = [0];
  kit.at.multiply(new THREE.Matrix4().makeTranslation(at.x, at.y, at.z));
  kit.lathe(line, sides, colour, how);
  kit.at.copy(keep);
  for (let i = 1; i < line.length; i++) run.push(run[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
  for (let i = from; i < kit.count; i++) { const k = (i - from) % (sides + 1), j = (i - from - k) / (sides + 1); kit.uv[i * 2] = 100 + id * 4 + k / sides; kit.uv[i * 2 + 1] = style * 2 + 0.0005 + 0.999 * run[j] / run.at(-1); }
}

const GLSL = /* glsl */`
varying vec2 vWare; varying vec3 vWareAt; float gloss = 0.;
float wareRnd(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float wareSoft(vec3 p){ vec3 i = floor(p), f = p - i; f = f * f * (3. - 2. * f); vec2 o = vec2(1., 0.);
  return mix(mix(mix(wareRnd(i), wareRnd(i + o.xyy), f.x), mix(wareRnd(i + o.yxy), wareRnd(i + o.xxy), f.x), f.y), mix(mix(wareRnd(i + o.yyx), wareRnd(i + o.xyx), f.x), mix(wareRnd(i + o.yxx), wareRnd(i + 1.), f.x), f.y), f.z); }
/** Round it, up it, which one, and how it is finished. */
vec4 wareOf(vec2 w){ float a = w.x - 100., id = floor(a / 4.), style = floor(w.y / 2.); return vec4(clamp(a - id * 4., 0., 1.) * 6.28319, w.y - style * 2., id, style); }
float wareRings(vec4 q){ return wareSoft(vec3(q.y * 29., q.z, .3 * q.x)) * .65 + wareSoft(vec3(q.y * 71., q.z + 5., 1.)) * .35; }
/** How high the glaze starts, all round. */
float wareEdge(vec4 q){ vec2 c = vec2(cos(q.x), sin(q.x)); return .16 + .2 * wareSoft(vec3(c * 1.4, q.z * 3.7)) + .08 * wareSoft(vec3(c * 5.3, q.z * 9.1)); }
float wareRibs(vec4 q){ return abs(sin(q.y * (38. + 9. * fract(q.z * .37)))) * smoothstep(.16, .24, q.y) * smoothstep(.82, .74, q.y); }
/** How far the surface stands out, in metres. */
float wareRise(vec2 w){ vec4 q = wareOf(w); if (q.w < .5) return .012 * wareSoft(vec3(cos(q.x) * 5., sin(q.x) * 5., q.y * 9.));
  float h = .0016 * wareRings(q); return q.w < 1.5 ? h + .0016 * smoothstep(-.014, .014, q.y - wareEdge(q)) : q.w > 2.5 ? h + .0034 * wareRibs(q) : h; }
void ware(inout vec3 c, inout float rough){
  vec4 q = wareOf(vWare); vec3 base = vColor.rgb; float px = length(fwidth(vWareAt)), grain = mix(.5, wareSoft(vWareAt * 410.), smoothstep(.005, .0012, px)), cloud = wareSoft(vWareAt * 31. + q.z), lum = dot(base, vec3(.3, .59, .11));
  if (q.w < .5) { c = base * (.6 + .62 * grain + .3 * (cloud - .5)); rough = 1.; return; }
  float rings = wareRings(q); vec3 clay = vec3(.4, .2, .115) * (.7 + .4 * cloud) * (.82 + .36 * grain);
  if (q.w < 1.5) {
    float up = q.y - wareEdge(q), on = smoothstep(-.006, .006, up), spot = smoothstep(.76, .84, wareSoft(vWareAt * 118. + q.z)) * smoothstep(.004, .0015, px);
    vec3 glaze = base * mix(.55, 1.3, rings) * (.82 + .36 * cloud); glaze = mix(glaze, base.gbr * .55 + base * .4, .4 * smoothstep(.45, .8, wareSoft(vWareAt * vec3(21., 6., 21.) + q.z * 2.)) * step(.5, fract(q.z * .618)));
    glaze *= 1. - .4 * smoothstep(.09, .0, up) - .5 * spot; glaze = mix(glaze, base * vec3(.62, .42, .3), smoothstep(.93, .985, q.y) * .75);
    c = mix(clay, glaze, on); rough = mix(.92, .3, on); gloss = on;
  } else if (q.w < 2.5) {
    float turn = q.x / 6.28319, n = 7. + floor(6. * fract(q.z * .73)), t = fract(turn * n) - .5, kind = fract(q.z * .618), e = .006 + fwidth(q.y), line = 0., w = (q.y - .53) / .13;
    for (int i = 0; i < 4; i++) { float at = i == 0 ? .34 : i == 1 ? .385 : i == 2 ? .675 : .72, wide = i == 0 || i == 3 ? .011 : .004; line = max(line, smoothstep(wide + e, wide, abs(q.y - at + .006 * (cloud - .5)))); }
    float f = fwidth(t) + .03, d = kind < .33 ? abs(abs(t) * 4. - 1. - w) - .3 : kind < .66 ? abs(sin(turn * n * 6.28319) * .75 - w) - .2 : (abs(t) * 2.6 + abs(w)) - .85, mark = smoothstep(f * 2., 0., d); if (kind >= .66) mark *= 1. - smoothstep(f * 2., 0., d + .5) + smoothstep(f * 2., 0., d + .68);
    mark = max(mark * step(abs(w), 1.02), smoothstep(.14 + f, .14, length(vec2(t * .8, (q.y - .79) * 6.)))); vec3 paint = lum > .3 ? mix(vec3(.05, .09, .19), vec3(.32, .08, .04), step(.5, fract(q.z * .41))) : vec3(.84, .73, .55);
    c = mix(base * (.7 + .45 * cloud) * (.86 + .28 * grain) * (.88 + .24 * rings), paint * (.78 + .4 * cloud), max(line, mark) * (.94 - .5 * smoothstep(.72, .9, wareSoft(vWareAt * 90.)))); rough = .62; gloss = .22;
  } else { float r = wareRibs(q); c = base * (.62 + .55 * r * smoothstep(.16, .24, q.y) + .3 * step(.82, q.y) + .25 * step(q.y, .16)) * (.76 + .4 * cloud) * (.86 + .28 * grain); rough = .85; gloss = .06; }
}`;
/** Teaches a material how such things look; everything else that is made of it stays as it is. */
export function wares(material) {
  const before = material.onBeforeCompile, key = material.customProgramCacheKey();
  material.onBeforeCompile = (shader, renderer) => {
    before.call(material, shader, renderer);
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vWare; varying vec3 vWareAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWare = uv; vWareAt = position;');
    shader.fragmentShader = shader.fragmentShader.replace('void main() {', `${GLSL}\nvoid main() {`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nif (vWare.x > 90.) ware(diffuseColor.rgb, roughnessFactor);')
      .replace('#include <emissivemap_fragment>', `if (vWare.x > 90.) { normal = nonPerturbedNormal; vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), r1 = cross(py, normal), r2 = cross(normal, px); float det = dot(px, r1), h = wareRise(vWare), most = length(px) * 1.2;
        vec2 slope = clamp(vec2(wareRise(vWare + dFdx(vWare)), wareRise(vWare + dFdy(vWare))) - h, -most, most) * (1. - smoothstep(5., 16., length(vViewPosition))); normal = normalize(max(abs(det), 1e-9) * normal - sign(det) * (slope.x * r1 + slope.y * r2)); }
      #include <emissivemap_fragment>`)
      .replace('#include <aomap_fragment>', `#include <aomap_fragment>
      if (gloss > 0.) { vec3 back = reflect(-normalize(vViewPosition), normal); float here = dot(reflectedLight.directDiffuse + reflectedLight.indirectDiffuse, vec3(.33)) / max(dot(diffuseColor.rgb, vec3(.33)), .03); // the lamps in its glaze
        reflectedLight.directSpecular += vec3(1., .9, .76) * min(here, 2.5) * gloss * (.75 * pow(max(dot(back, vec3(.36, .7, .616)), 0.), 60.) + .4 * pow(max(dot(back, vec3(-.62, .42, .663)), 0.), 90.) + .07 * smoothstep(-.1, 1., back.y)); }`);
  };
  material.customProgramCacheKey = () => `${key}-ware`;
  return material;
}
