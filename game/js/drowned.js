// The stone of the drowned hall: courses of hewn blocks, a floor of glazed scales that mirrors the windows,
// and a vault of blue mosaic with golden stars, all of it wet and lit by lamps that have a place.
import * as THREE from 'three';
import { NOISE_GLSL } from './shading.js';
import { SPECK_GLSL, ownMaterial } from './nook.js';
import { RUIN, stairAt } from './secrets.js';

const TAU = Math.PI * 2, { x: X, z: Z, low: LOW, wall: WALL, a: WAY, from: FROM, way: P, hall: H } = RUIN;
const f = v => v.toFixed(4), at2 = p => `vec2(${f(p.x)}, ${f(p.z)})`;
export const BAY = TAU / 9, WINDOW = { half: 1.42, sill: 0.55, spring: 2.5, top: 4.9 }, FRIEZE = [5.12, 5.72];
/** Where the lamps along the stair hang, and every other one is blue. */
export const STAIR_LAMPS = Array.from({ length: 6 }, (_, k) => { const q = 2.7 + k / 6 * (TAU * RUIN.turns - 2.2), a = FROM + q; return { a, x: X + Math.cos(a) * (WALL - 0.16), y: stairAt(q) + 2.15, z: Z + Math.sin(a) * (WALL - 0.16) }; });
export const HALL_LAMPS = { r: H.r - 0.42, up: 2.72 };

/** GLSL: where a way or a window has been cut through a wall. */
const PLACE = /* glsl */`
  float windowAt(vec2 h, float up, float soft){ // 1 inside a window; h from the middle of the hall
    float bay = (atan(h.y, h.x) - ${f(WAY + Math.PI)}) / ${f(BAY)}, k = floor(bay + .5), wide = up < ${f(WINDOW.spring)} ? 1. : sqrt(max(0., 1. - pow((up - ${f(WINDOW.spring)}) / ${f(WINDOW.top - WINDOW.spring)}, 2.)));
    if (mod(k + 18., 9.) < .5) return 0.;
    return smoothstep(soft, -soft, abs(bay - k) * ${f(BAY * H.r)} - ${f(WINDOW.half)} * wide) * smoothstep(-soft, soft, up - ${f(WINDOW.sill)}) * step(up, ${f(WINDOW.top)}); }
  bool opened(vec3 p){ vec2 s = p.xz - ${at2(RUIN)}, h = p.xz - ${at2(H)}; float up = p.y - ${f(LOW)}, on = dot(s, vec2(${f(Math.cos(WAY))}, ${f(Math.sin(WAY))})), side = abs(dot(s, vec2(${f(Math.sin(WAY))}, ${f(-Math.cos(WAY))}))) / ${f(P.half)};
    if (on > 0. && on < ${f(P.to + 2)} && up > .01 && side < 1. && up < ${f(P.spring)} + sqrt(1. - side * side) * ${f(P.tall - P.spring)}) return true;
    return on > ${f(P.to + 0.2)} && length(h) > 6. && windowAt(h, up, .0001) > .5; }`;
/** GLSL: the light that water gathers. */
export const NET = /* glsl */`float net(vec2 p){ float t = uTime * .33; vec2 q = p * 1.1 + vec2(vnoise(p * 1.3 + t), vnoise(p * 1.3 - t + 9.)) * 1.4; float a = 1. - abs(vnoise(q + t * .5) * 2. - 1.), b = 1. - abs(vnoise(q * 1.9 - t * .6 + 5.) * 2. - 1.); return pow(a, 7.) + pow(b, 9.) * .7; }`;

const STONE = /* glsl */`
  const vec3 STAIR[6] = vec3[6](${STAIR_LAMPS.map(p => `vec3(${f(p.x)}, ${f(p.y)}, ${f(p.z)})`).join(', ')});
  float grit3(vec2 p){ return (sandy(mat2(.8, .6, -.6, .8) * p) + sandy(mat2(.28, .96, -.96, .28) * p * 1.31 + 31.) + sandy(mat2(-.6, .8, -.8, -.6) * p * 1.83 + 57.)) / 3.; }
  // The same for things that are carved round, where a flat picture would show its seams.
  float speck(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float sandy(vec3 p){ vec3 i = floor(p), f = p - i; f = f * f * (3. - 2. * f); vec2 o = vec2(1., 0.);
    return mix(mix(mix(speck(i), speck(i + o.xyy), f.x), mix(speck(i + o.yxy), speck(i + o.xxy), f.x), f.y), mix(mix(speck(i + o.yyx), speck(i + o.xyx), f.x), mix(speck(i + o.yxx), speck(i + 1.), f.x), f.y), f.z); }
  float grit3(vec3 p){ return (sandy(p.yzx * 1.1 + p.xyz * .5) + sandy(p.zxy * 1.7 - p.yzx * .6 + 31.)) * .5; }
  float hollows(vec3 p){ vec3 i = floor(p), f = p - i; float h = speck(i + 7.); return step(.8, h) * smoothstep(.06 + .22 * fract(h * 57.), .03 + .09 * fract(h * 57.), length(f - .35 - .3 * vec3(fract(h * 13.7), fract(h * 91.3), fract(h * 31.)))); }
  float clouds(vec2 p){ return fbm2(p); }
  float clouds(vec3 p){ return sandy(p) * .5 + sandy(p.yzx * 2.03 + 7.) * .25 + sandy(p.zxy * 4.1 + 3.) * .16 + .045; }
  vec2 drawn(vec2 p, float a, float b){ return p * vec2(a, b); }
  vec3 drawn(vec3 p, float a, float b){ return p * vec3(a, b, a); }
  /** A wall of hewn blocks at q (once round, metres up), \`round_\` metres about: how far each spot stands out, in metres. */
  float courses(vec2 q, float round_, float close_, out float edge, out vec2 id, out float pit){
    float y = q.y / .44, row = floor(y); if (y - row < .34 * speck(vec2(row, 3.))) row -= 1.;
    float low = (row + .34 * speck(vec2(row, 3.))) * .44, high = (row + 1. + .34 * speck(vec2(row + 1., 3.))) * .44, many = floor(round_ / (.7 + .55 * speck(vec2(row, 8.)))), lie = q.x * many + speck(vec2(row, 5.)), wide = round_ / many;
    lie += .16 * sin(floor(lie + .5) * 2.4 + row); id = vec2(mod(floor(lie), many), row); float x = fract(lie) * wide; vec2 m = vec2(q.x * round_, q.y);
    float worn = (sandy(m * 7.) - .5) * .026 + (sandy(m * 23. + 9.) - .5) * .014; edge = min(min(x, wide - x), min(q.y - low, high - q.y)) + worn;
    float own = speck(id + 2.); pit = hollows(m * 9. + own * 40.) * smoothstep(.45, .7, sandy(m * 1.7 + 60.)) * step(.02, edge);
    float h = .019 * (1. - pow(1. - clamp(edge / .05, 0., 1.), 2.)) + (x / wide - .5) * (own - .5) * .02 + ((q.y - low) / .44 - .5) * (speck(id + 4.) - .5) * .02;
    h += .014 * sandy(m * 2.6 + own * 30.) + .006 * grit3(m * 9.) - .012 * pit;
    if (close_ > 0.) h += close_ * (.0016 * grit3(m * 41.) + .0022 * smoothstep(.55, .8, sandy(vec2(dot(m, vec2(.8, .6)) * 38., dot(m, vec2(-.6, .8)) * 4.) + own * 50.))); // the slanting marks of a chisel
    return h; }
  /** The floor's scales at h, seen from the middle: xy a place on the scale, z how near its rim, w which one. */
  vec4 scales(vec2 h){ float dh = length(h), a = atan(h.y, h.x) / 6.28318 * 54., v = dh / .46, row = floor(v); vec4 best = vec4(0., 0., 9., 0.);
    for (int k = 0; k <= 1; k++) { float r = row + float(k), lie = a + .5 * mod(r, 2.), x = fract(lie) - .5; vec2 at = vec2(x * 2., v - r); float d = length(at); if (d < 1. && (k == 0 || best.z > 1.)) best = vec4(at, d, speck(vec2(mod(floor(lie), 54.), r)) * .98 + mod(r, 3.)); }
    return best; }
  float glazed(vec2 h){ vec4 s = scales(h); return .009 * (1. - s.z * s.z) - .007 * smoothstep(.9, .98, s.z) + .0011 * sandy(h * 13.) + (dot(s.xy, vec2(fract(s.w * 7.) - .5, fract(s.w * 13.) - .5))) * .006; }
  /** What a ray finds in the hall: water behind the windows, the pillar, the lamps, the skylight. o from the middle of the floor. */
  vec3 mirrored(vec3 o, vec3 d, float soft){
    float a = dot(d.xz, d.xz) + 1e-5, b = dot(o.xz, d.xz), c = dot(o.xz, o.xz), t = (-b + sqrt(max(b * b - a * (c - ${f(H.r * H.r)}), 0.))) / a, past = -b / a, miss = sqrt(max(c - b * b / a, 0.));
    vec3 p = o + d * t, col = vec3(.02, .035, .033);
    if (p.y < 5.) col = mix(col, mix(vec3(.004, .08, .12), vec3(.05, .5, .55), clamp(p.y / 5.2, 0., 1.)), windowAt(p.xz, p.y, soft));
    else { vec2 up = o.xz + d.xz * (${f(H.high - 0.25)} - o.y) / max(d.y, .01); col = mix(vec3(.012, .03, .06), vec3(.75, 1.1, 1.05), smoothstep(1.7, 1.3, length(up))); }
    float k = floor((atan(p.z, p.x) - ${f(WAY + Math.PI)}) / ${f(BAY)}), l = ${f(WAY + Math.PI)} + (k + .5) * ${f(BAY)}; vec3 v = vec3(cos(l) * ${f(HALL_LAMPS.r)}, ${f(HALL_LAMPS.up)}, sin(l) * ${f(HALL_LAMPS.r)}) - o; float on = max(dot(v, d), 0.), off = length(v - d * on);
    col += (mod(k + 18., 2.) > .5 ? vec3(.4, 1.1, 1.05) : vec3(1.3, .85, .45)) * (2.2 * smoothstep(.15 + soft, .06, off) + .1 / (1. + off * off * 14.));
    if (past > 0. && miss < 1.1) { float y = o.y + d.y * past; if (y > .3) col = mix(col, vec3(.06, .42, .47) + vec3(.2, .4, .4) * pow(miss / 1.1, 5.), .75); }
    return col; }`;

/** `cut`: true for the walls and the floor, which are laid of pieces and have openings; false for what is carved from one stone. */
export function drownedStone(cut, wakeful) {
  const m = ownMaterial(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.6 }), 'drowned'), before = m.onBeforeCompile;
  const way = `vec2(${f(Math.cos(WAY))}, ${f(Math.sin(WAY))})`, aside = `vec2(${f(Math.sin(WAY))}, ${f(-Math.cos(WAY))})`;
  m.onBeforeCompile = shader => {
    before(shader);
    shader.uniforms.uWakeful = wakeful;
    shader.fragmentShader = shader.fragmentShader.replace('void main() {', `uniform float uWakeful; ${NOISE_GLSL} ${SPECK_GLSL} ${PLACE} ${NET} ${STONE}
      float net_ = 0., wetness = 0., gild = 0.; vec3 sparkle = vec3(0.);
      float carvedAt(${cut ? 'vec2' : 'vec3'} p, float close_){ return .016 * sandy(p * 2.3) + .007 * grit3(p * 9.) + close_ * .0018 * grit3(p * 41.) - .01 * hollows(p * 9.) * smoothstep(.45, .7, sandy(p * 1.7 + 60.)); }
      void main() {`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        ${cut ? 'if (opened(vSpot)) discard;' : ''}
        vec3 vx = dFdx(vSpot), vy = dFdy(vSpot), face = normalize(cross(vx, vy)); vec2 s = vSpot.xz - ${at2(RUIN)}, h = vSpot.xz - ${at2(H)}; float up = vSpot.y - ${f(LOW)}, flat_ = abs(face.y), dh = length(h), px_ = length(fwidth(vSpot));
        bool hall = dh < ${f(H.r + 0.5)} && up < 8., tiled = ${cut ? 'flat_ > .8 && hall && up < .06' : 'false'}, vault = ${cut ? `hall && up > ${f(FRIEZE[0])}` : 'false'}; float close_ = 1. - smoothstep(.003, .009, px_), seen_ = 1. - smoothstep(9., 24., length(vViewPosition));
        ${cut ? `bool walk = !hall && abs(dot(face.xz, ${aside})) > .97 && length(s) > ${f(WALL + 0.05)}; float round_ = hall ? ${f(TAU * H.r)} : walk ? 20. : ${f(TAU * WALL)}; vec2 q = vec2(hall ? atan(h.y, h.x) / 6.28318 : walk ? dot(s, ${way}) / 20. : atan(s.y, s.x) / 6.28318, vSpot.y), dx = dFdx(q), dy = dFdy(q); dx.x -= floor(dx.x + .5); dy.x -= floor(dy.x + .5);
        bool level = flat_ > .85 && up < 1.; vec2 flatly = level || vault ? vSpot.xz : q * vec2(round_, 1.), fx = vx.xz, fy = vy.xz;` : 'vec3 flatly = vSpot, fx = vx, fy = vy;'} vec2 slope = vec2(0.);
        float broad = clouds(flatly * .7 + 5.), damp = smoothstep(2.2, 0., up), edge = 1., pit = 0.; vec2 id = vec2(0.); vec3 c = diffuseColor.rgb;
        if (tiled) { // scales of glazed clay, some ribbed like shells
          vec4 tile = scales(h); float kind = floor(tile.w), own = fract(tile.w), aa = px_ * 2.6, ray = .5 + .5 * cos(atan(tile.x, tile.y + 1.) * 26.), ring = smoothstep(.07 + aa, .02, abs(tile.z - .74));
          c = kind < .5 ? mix(vec3(.02, .15, .17), vec3(.05, .34, .34), own) : kind < 1.5 ? mix(vec3(.5, .46, .37), vec3(.62, .58, .5), own) : mix(vec3(.018, .06, .2), vec3(.04, .15, .36), own);
          c *= kind < .5 ? 1. - .35 * ring : mix(1., .62 + .5 * ray, 1. - smoothstep(.05, .2, aa)); if (kind > 1.5) c = mix(c, vec3(.55, .36, .12), ring * .9);
          c *= .78 + .4 * sandy(h * 5.) * (1. - tile.z * .4); c *= 1. - .3 * smoothstep(.03, .0, abs(sandy(h * 9. + own * 60.) - .5)) * close_ * step(.45, own); // fine cracks in the glaze
          float joint = smoothstep(.9 - aa, .96, tile.z); gild = joint * .5; c = mix(c, vec3(.4, .27, .1), joint); wetness = .9 - .55 * joint;
          float silt = smoothstep(.52, .74, broad + .1 * grit3(h * 7.) + .16 * smoothstep(6.9, 8.4, dh)); c = mix(c, vec3(.12, .115, .075) * (.6 + .8 * grit3(h * 15.)), silt * .8); wetness *= 1. - .75 * silt;
          float g0 = glazed(h); slope = vec2(glazed(h + vx.xz) - g0, glazed(h + vy.xz) - g0) * (1. - silt) * (1. - smoothstep(.02, .06, px_));
        } else if (vault) { // tesserae: a running wave in gold, and over it the night sky
          float turn = atan(h.y, h.x) / 6.28318, size = .034; vec2 q = up < ${f(FRIEZE[1])} ? vec2(turn * ${f(TAU * 6.9)}, up) : h; vec2 cell = floor(q / size), in_ = abs(fract(q / size) - .5) * 2.; float own = speck(cell), fade = smoothstep(.011, .026, px_); vec2 mid = mix((cell + .5) * size, q, fade);
          vec3 lapis = mix(vec3(.012, .04, .15), vec3(.03, .12, .33), fract(own * 7.3)), gold = mix(vec3(.62, .4, .1), vec3(.95, .68, .24), fract(own * 3.7)); float bright = 0.;
          if (up < ${f(FRIEZE[1])}) { float y = (mid.y - ${f(FRIEZE[0])}) / ${f(FRIEZE[1] - FRIEZE[0])}, x = fract(mid.x / (${f(TAU * 6.9)} / 48.)) - .5; vec2 e = vec2(x * 1.5, y - .52); float r = length(e), w = atan(e.y, e.x) / 6.28318; bright = r < .34 ? step(fract(w + r * 3.6), .5) : step(y, .3 - .1 * cos(x * 6.28318)); bright = max(bright, step(y, .1)); bright = max(bright, step(.9, y)); lapis = mix(lapis, vec3(.03, .22, .24), step(y, .9) * .6); }
          else { float n = dot(mid, mid), rad = sqrt(n), row = floor(rad / .62 + .5), many = max(1., floor(row * 3.9)), a = atan(mid.y, mid.x) / 6.28318 * many + .5 * mod(row, 2.), da = (fract(a) - .5) * 6.28318 / many * rad, dr = rad - row * .62, r = length(vec2(da, dr)), big = .15 + .08 * speck(vec2(floor(a), row)); bright = row > 1.5 && row < 12. ? step(r, big * (.66 + .34 * cos(atan(dr, da) * 8.))) : 0.; bright = max(bright, step(.9965, own)); }
          c = mix(lapis, gold, bright) * (.65 + .7 * own); c = mix(c, vec3(.1, .1, .09), smoothstep(.8, .95, max(in_.x, in_.y)) * (1. - fade)); gild = bright; wetness = .55; c *= .75 + .5 * broad;
          sparkle = (vec3(own, fract(own * 17.), fract(own * 31.)) - .5) * (1. - fade); // every piece is set a little askew
          float lost = smoothstep(.6, .72, broad + .18 * (sandy(h * 3.) - .5)); c = mix(c, vec3(.2, .22, .2) * (.5 + grit3(flatly * 21.)), lost); gild *= 1. - lost; sparkle *= 1. - lost; wetness *= 1. - .7 * lost; // and some have fallen
        } else {
          float g0; vec2 gx, gy;
          ${cut ? `if (!level) { float e; vec2 i; float o; g0 = courses(q, round_, close_, edge, id, pit); gx.x = courses(q + dx, round_, close_, e, i, o); gx.y = courses(q + dy, round_, close_, e, i, o); slope = gx - g0;
            c *= (.72 + .5 * speck(id)) * mix(vec3(.86, 1.02, 1.04), vec3(1.16, .99, .82), speck(id + 9.)); float seam = smoothstep(.009 + px_ * .6, .0, edge) * (1. - smoothstep(.03, .09, px_)); c = mix(c, vec3(.05, .055, .04), seam * .85); c *= 1. - .3 * smoothstep(.05, .0, edge); } else` : ''}
          { g0 = carvedAt(flatly, close_); slope = vec2(carvedAt(flatly + fx, close_) - g0, carvedAt(flatly + fy, close_) - g0); pit = hollows(flatly * 9.) * smoothstep(.45, .7, sandy(flatly * 1.7 + 60.)); }
          float grain = grit3(flatly * 11.) * .55 + mix(.5, grit3(flatly * 47.), close_) * .45, cloud = sandy(flatly * 1.3 + id.x * 5. + id.y * 3.);
          c *= (.5 + .95 * grain) * (.78 + .44 * cloud) * (1. - .45 * pit);
          c = mix(c, vec3(.56, .57, .5) * (.6 + .8 * grain), .7 * smoothstep(.64, .74, sandy(drawn(flatly, 4.6, .55) + 40.) * .8 + .3 * grain) * smoothstep(.45, .6, broad)); // where lime has run down
          float weed = smoothstep(${cut ? '.56, .74' : '.62, .8'}, broad + damp * .12 + .16 * (grain - .5) + .12 * (sandy(drawn(flatly, 6., .8)) - .5)); c = mix(c, mix(vec3(.018, .06, .035), vec3(.06, .16, .06), grain) , weed * .9);
          wetness = (.3 + .45 * smoothstep(.4, .62, sandy(drawn(flatly, 2.6, .35) + 11.)) + .3 * damp + .2 * weed) * (.55 + .6 * grain);
        }
        slope *= seen_; diffuseColor.rgb = c;
        net_ = net(flat_ > .5 ? vSpot.xz : ${cut ? 'vec2(flatly.x * 1.1, vSpot.y * .8 + 3.)' : 'vec2((vSpot.x + vSpot.z) * .8, vSpot.y * .8 + 3. + (vSpot.x - vSpot.z) * .3)'}) * (hall ? .6 : .3) * (.3 + .7 * smoothstep(9., 0., up));`)
      .replace('#include <normal_fragment_maps>', `vec3 smooth_ = normal; { vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), r1 = cross(py, normal), r2 = cross(normal, px); float det = dot(px, r1), most = length(px) * 1.1;
        slope = clamp(slope, -most, most); normal = normalize(max(abs(det), 1e-9) * normal - sign(det) * (slope.x * r1 + slope.y * r2)); normal = normalize(normal + (viewMatrix * vec4(sparkle, 0.)).xyz * .22); }`)
      .replace('#include <aomap_fragment>', `#include <aomap_fragment>
        { vec3 n = normalize((vec4(normal, 0.) * viewMatrix).xyz), n0 = normalize((vec4(smooth_, 0.) * viewMatrix).xyz), eye = normalize(cameraPosition - vSpot), to, hue;
          if (hall) { float k = floor((atan(h.y, h.x) - ${f(WAY + Math.PI)}) / ${f(BAY)}), l = ${f(WAY + Math.PI)} + (k + .5) * ${f(BAY)}; to = vec3(cos(l) * ${f(HALL_LAMPS.r)}, ${f(HALL_LAMPS.up)}, sin(l) * ${f(HALL_LAMPS.r)}) - vec3(h.x, up, h.y); hue = mod(k + 18., 2.) > .5 ? vec3(.5, 1., .95) : vec3(1.2, .85, .5); }
          else { float near_ = 1e9; for (int i = 0; i < 6; i++) { vec3 v = STAIR[i] - vSpot; float d2 = dot(v, v); if (d2 < near_) { near_ = d2; to = v; hue = (i & 1) == 1 ? vec3(.5, 1., .95) : vec3(1.2, .85, .5); } } }
          float away = length(to), power = 1. / (1. + away * away * .35); to /= away; vec3 mid = hall ? normalize(vec3(-h.x, 2.6 - up, -h.y)) : vec3(0., 1., 0.);
          float lit_ = (.16 + .84 * max(dot(n, to), 0.)) / (.16 + .84 * max(dot(n0, to), 0.)), soft_ = (.35 + .65 * max(dot(n, mid), 0.)) / (.35 + .65 * max(dot(n0, mid), 0.)); // the relief takes the light from where it comes
          reflectedLight.directDiffuse *= clamp(mix(soft_, lit_, clamp(power * 1.6, .25, .85)), .3, 2.1); reflectedLight.directSpecular *= .3;
          reflectedLight.directDiffuse += vec3(.2, .8, .85) * net_ * diffuseColor.rgb * (.95 + 1.2 * uWakeful) * soft_;
          vec3 half_ = normalize(to + eye); float glint = pow(max(dot(n, half_), 0.), mix(24., 90., wetness)); reflectedLight.directSpecular += hue * glint * power * (wetness * .55 + gild * 1.2) * mix(vec3(1.), diffuseColor.rgb * 1.6, gild);
          if (hall) { float graze = pow(1. - max(dot(n, eye), 0.), tiled ? 2.6 : 4.), much = wetness * (.06 + .94 * graze) + gild * .4; vec3 back = reflect(-eye, n); if (dot(back, n0) < 0.) back = reflect(back, n0);
            reflectedLight.directSpecular += mirrored(vec3(h.x, up, h.y) + n0 * .02, back, tiled ? .12 : .5) * much * mix(vec3(1.), diffuseColor.rgb * 2., gild) * (tiled ? 1.15 : ${cut ? '.75' : '.5'}); } }`);
  };
  m.customProgramCacheKey = () => `own-drowned-${cut}`;
  return m;
}

/** Mother of pearl: its colours change with where it is seen from; its back is ribbed and rough. `pearl` lights it from where it lies. */
export function nacre(wakeful, pearl, over = false) { // `over`: it is the upper half, which lies the other way round
  const m = ownMaterial(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.34 }), 'nacre'), before = m.onBeforeCompile;
  m.onBeforeCompile = shader => {
    before(shader);
    shader.uniforms.uWakeful = wakeful; shader.uniforms.uPearl = { value: pearl };
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vFan;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvFan = uv;');
    shader.fragmentShader = shader.fragmentShader.replace('void main() {', `uniform float uWakeful; uniform vec3 uPearl; varying vec2 vFan; ${NOISE_GLSL} ${SPECK_GLSL}\nvoid main() {`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float inner = gl_FrontFacing ? ${over ? '0. : 1.' : '1. : 0.'}; vec3 sight = normalize(vViewPosition);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { float rings = vFan.y * 11. + .3 * vnoise(vFan * vec2(9., 5.)), look = abs(dot(normal, sight)); vec3 film = .5 + .5 * cos(6.28318 * (look * 1.35 + .35 * vnoise(vFan * vec2(5., 4.)) + vFan.y * .4) + vec3(0., 2.1, 4.2));
          vec3 lining = mix(vec3(.62, .6, .59), film * .85, .36) * (.9 + .1 * smoothstep(.0, .3, abs(fract(rings) - .5))), back = mix(vec3(.4, .27, .2), vec3(.72, .6, .47), smoothstep(.2, .8, vnoise(vec2(rings, 3.)))) * (.55 + .6 * sandy(vFan * vec2(160., 60.)));
          diffuseColor.rgb = mix(back, lining, inner); }`)
      .replace('#include <aomap_fragment>', `#include <aomap_fragment>
        { vec3 to = (viewMatrix * vec4(uPearl, 1.)).xyz + vViewPosition; float far_ = dot(to, to); vec3 v = to / sqrt(far_); float shine = pow(max(dot(normal, normalize(v + sight)), 0.), 40.);
          reflectedLight.directDiffuse += diffuseColor.rgb * vec3(.85, .95, 1.) * (.1 + .3 * uWakeful) * inner * (.25 + .75 * max(dot(normal, v), 0.)) / (.35 + far_ * 1.6);
          reflectedLight.directSpecular += vec3(1., .95, .95) * shine * inner * (.25 + .6 * uWakeful) + inner * vec3(.03, .1, .11) * pow(1. - abs(dot(normal, sight)), 3.) * 3.; }`);
  };
  m.customProgramCacheKey = () => `own-nacre-${over}`;
  return m;
}
