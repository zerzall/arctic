// Shared light, colour and haze. Every material picks these up through three's
// own fog chunks, so the whole valley sits in the same air.
import * as THREE from 'three';
import { PRAYER } from './prayer.js';

export const SUN = new THREE.Vector3(-0.42, 0.62, -0.66).normalize(); // low and ahead: everything is rim-lit
export const time = { value: 0 };
export const dusk = { value: 0 }; // 0 by day, 1 in the evening and all night
export const night = { value: 0 }; // 1 in the deep of the night, when the wood shines by itself
export const hour = { value: new THREE.Vector3() }; // dusk, night, and the low sun: 1 as it sets, -1 as it rises
/** What clouds and mist look like now: in the light, in the shade, and glowing where the sun stands behind them. */
export const cloudLight = { value: new THREE.Color() }, cloudShade = { value: new THREE.Color() }, cloudFire = { value: new THREE.Color() }, mistHue = { value: new THREE.Color() };
export function clouded({ dusk: d, night: n, low }) {
  const put = (c, day, late, dark, set, rise) => { const l = Math.abs(low) * 0.85; c.value.setRGB(...day.map((v, i) => { const a = v + (late[i] - v) * d, b = a + (dark[i] - a) * n; return b + ((low > 0 ? set : rise)[i] - b) * l; })); };
  put(cloudLight, [1, 0.93, 0.84], [0.62, 0.34, 0.36], [0.2, 0.29, 0.46], [1.1, 0.62, 0.36], [1.05, 0.68, 0.6]);
  put(cloudShade, [0.47, 0.57, 0.66], [0.085, 0.1, 0.2], [0.022, 0.042, 0.095], [0.3, 0.24, 0.36], [0.33, 0.33, 0.47]);
  put(cloudFire, [0.42, 0.27, 0.1], [0.9, 0.36, 0.1], [0.12, 0.18, 0.28], [1.25, 0.5, 0.12], [1.05, 0.46, 0.28]);
  put(mistHue, [0.62, 0.74, 0.74], [0.4, 0.33, 0.42], [0.13, 0.24, 0.34], [0.86, 0.56, 0.4], [0.86, 0.66, 0.64]);
}
/** The weather here and now, each 0 to 1: rain, mist, how wet everything is, and seeds in the air. */
export const weather = { value: new THREE.Vector4() };
/** How high the uppermost roof, deck, rock or ground is at every spot, so that rain stops where it should (see weather.js). */
const dry = new THREE.DataTexture(new Uint16Array(1), 1, 1, THREE.RedFormat, THREE.HalfFloatType);
dry.needsUpdate = true;
export const roofs = { value: dry }, ROOF = { size: 1024, top: 78, span: 80 };
ROOF.glsl = /* glsl */`
uniform highp sampler2D uRoof;
float roofAt(vec2 xz){ vec2 g = vec2(xz.x / 400. + .5, .5 - xz.y / 400.); if (g != clamp(g, 0., .9999)) return 0.; return max(texelFetch(uRoof, ivec2(g * ${ROOF.size.toFixed(1)}), 0).r, 0.); }
`;
/** GLSL: rings that open where drops strike water. Gives the way the surface leans; `much`: how hard it rains. */
export const RINGS_GLSL = /* glsl */`
vec2 dropRings(vec2 at, float much, float t){ vec2 lean = vec2(0.);
  for (int i = 0; i < 3; i++) { float k = float(i); vec2 p = at * (1.15 + k * .55) + k * 17.3, c = floor(p), f = p - c - .5; float h = hash21(c + k * 7.1), life = t * (.8 + h * .6) + h * 31., n = floor(life), age = life - n;
    if (hash21(c + n * .37 + k) > much) continue;
    vec2 q = f - (vec2(hash21(c + n * 1.31), hash21(c + n * 2.17 + 5.)) - .5) * .44; float d = length(q), w = (d - age * .3) * 30.; lean += q / max(d, .02) * sin(w) * exp(-w * w * .12) * (1. - age) * (1. - age); }
  return lean; }
`;
const hourly = [];
/** Something that looks different by day and in the evening: called with 0 by day to 1 in the evening, and how deep the night is, now and whenever the light changes. */
export function byHour(change) { hourly.push(change); change(dusk.value, night.value); }
export function turnHour(k) { dusk.value = k; for (const change of hourly) change(k, night.value); }
/** Where lanterns shine: a map of the valley in three layers, each spot holding how much light falls there and where it comes from. */
export const lampMap = { value: null }, lampPower = { value: 0 };
/** Where lamps burn by day as well: inside the mosque. The middle of its floor. */
export const litHall = { value: new THREE.Vector4(0, 1e6, 0, 1) }, hallTurn = { value: 0 }; // w and hallTurn: cosine and sine of the way it faces
export const wind = { value: new THREE.Vector2(0.8, 0.45) };
export const HAZE = new THREE.Color(0.2, 0.355, 0.47);
export const GLOW = new THREE.Color(1.0, 0.74, 0.46);

export const NOISE_GLSL = /* glsl */`
float hash21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(hash21(i), hash21(i+vec2(1,0)), f.x), mix(hash21(i+vec2(0,1)), hash21(i+vec2(1,1)), f.x), f.y); }
float fbm2(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a*vnoise(p); p = mat2(1.624, 1.218, -1.218, 1.624) * p + 17.1; a *= .5; } return s; } // each finer layer lies turned, so that no grid shows
`;

/** GLSL: round stones lying side by side (needs NOISE_GLSL): how high, which one, how far from its middle. */
export const PEBBLES_GLSL = /* glsl */`vec3 pebbles(vec2 p){ vec2 c = floor(p), f = p - c, id = c; float a = 9., b = 9.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y), k = c + g, o = g + .15 + .7 * vec2(hash21(k), hash21(k + 7.3)) - f; float d = length(o); if (d < a) { b = a; a = d; id = k; } else b = min(b, d); } return vec3(smoothstep(.02, .5, b - a) * (1.15 - .75 * a), hash21(id + 3.1), a); }`;

/** GLSL: a second, finer look at the same picture, for when the eye is close. Averages one, so nothing changes from afar. */
export const CLOSE_GLSL = /* glsl */`
float nearness(float far){ return 1. - smoothstep(far * .25, far, length(vViewPosition)); }
vec3 closeUp(sampler2D m, vec2 uv, float how){ if (how <= 0.) return vec3(1.);
  return mix(vec3(1.), clamp(texture2D(m, uv).rgb / max(textureLod(m, uv, 9.).rgb, vec3(.02)), .3, 2.2), how); }
`;
/** The normal map read at other coordinates, with finer relief laid over it close to the eye. */
export const closeNormals = (uv, times, strength) => THREE.ShaderChunk.normal_fragment_maps.replaceAll('vNormalMapUv', uv)
  .replace('mapN.xy *= normalScale;', `mapN.xy *= normalScale; if (closeBy > 0.) mapN.xy += (texture2D(normalMap, ${uv} * ${times.toFixed(2)} + .31).xy * 2. - 1.) * closeBy * ${strength.toFixed(2)};`);

const v = c => `vec3(${c.r.toFixed(4)}, ${c.g.toFixed(4)}, ${c.b.toFixed(4)})`;
const d = `vec3(${SUN.x.toFixed(5)}, ${SUN.y.toFixed(5)}, ${SUN.z.toFixed(5)})`;

export const HAZE_GLSL = /* glsl */`
vec3 hazeColour(vec3 dir, vec3 hour){
  float dusk = hour.x, night = hour.y, low1 = max(hour.z, 0.), low2 = max(-hour.z, 0.);
  float s = max(dot(dir, ${d}), 0.), flat2 = max(dot(normalize(dir.xz + 1e-5), vec2(${(SUN.x / Math.hypot(SUN.x, SUN.z)).toFixed(4)}, ${(SUN.z / Math.hypot(SUN.x, SUN.z)).toFixed(4)})), 0.);
  vec3 day = ${v(HAZE)} * (.5 + .46 * smoothstep(-.35, .6, dir.y)) + ${v(GLOW)} * (pow(flat2, 3.) * .1 * smoothstep(-.7, .1, dir.y) + pow(s, 4.) * .14 + pow(s, 24.) * .4);
  float above = smoothstep(296., 340., cameraPosition.y); // over the clouds the air is thin and full of light
  if (above > 0.) day = mix(day, mix(vec3(.4,.55,.68), vec3(.24,.42,.6), smoothstep(.0, .4, dir.y)) + vec3(1.,.72,.45) * (pow(flat2, 5.) * .13 + pow(s, 8.) * .2), above);
  float sea = smoothstep(900., 1000., cameraPosition.x); // far out over the sea the air is bright
  if (sea > 0.) day = mix(day, mix(vec3(.30,.50,.60), vec3(.47,.71,.86), smoothstep(-.30, .02, dir.y)) + vec3(1.,.8,.52) * (pow(flat2, 4.) * .10 + pow(s, 8.) * .2), sea);
  if (dusk <= 0. && low2 <= 0.) return day;
  float low = smoothstep(-.6, .04, dir.y) * smoothstep(.75, .05, dir.y);
  vec3 evening = vec3(.055,.105,.17) * (.7 + .5 * smoothstep(-.35, .6, dir.y)) + vec3(.08,.055,.058) * low * (.3 + .7 * flat2) + vec3(1.,.45,.13) * low * (pow(flat2, 3.) * .2 + pow(flat2, 14.) * .45);
  vec3 col = mix(day, evening, dusk);
  if (night > 0.) col = mix(col, vec3(.02,.056,.1) * (.75 + .7 * smoothstep(-.35, .6, dir.y)) + vec3(.034,.078,.1) * low * (.55 + .7 * pow(flat2, 3.)), night);
  if (low1 > 0.) col = mix(col, vec3(.15,.19,.27) * (.6 + .5 * smoothstep(-.35, .6, dir.y)) + vec3(1.,.44,.13) * low * (.035 + .2 * pow(flat2, 3.) + .5 * pow(flat2, 14.)), low1 * .85);
  if (low2 > 0.) col = mix(col, vec3(.19,.27,.37) * (.62 + .5 * smoothstep(-.35, .6, dir.y)) + vec3(.95,.48,.36) * low * (.05 + .2 * pow(flat2, 3.) + .42 * pow(flat2, 12.)), low2 * .85);
  return col;
}
/** Rain takes the colour out of the distance. */
vec3 rained(vec3 c, float rain){ return mix(c, dot(c, vec3(.3, .55, .15)) * vec3(.86, 1., 1.06) * .82, rain * .62); }
float hazeAmount(vec3 from, vec3 to, float mist, float rain){
  float dist = length(to - from) * (from.x > 900. ? .5 : 1.); // clear air over the sea
  float low = exp(-max((from.y + to.y) * .5 - 1., 0.) * .05);
  return 1. - exp(-pow(dist * .0041, 1.4) * (.62 + .7 * low + rain * .9 + mist * (.35 + 5.2 * exp(-max((from.y + to.y) * .5 - .5, 0.) * .11))));
}`;

export function installHaze() {
  const C = THREE.ShaderChunk;
  C.fog_pars_vertex = '#ifdef USE_FOG\n varying vec3 vHazeAt;\n#endif';
  C.fog_vertex = '#ifdef USE_FOG\n vHazeAt = cameraPosition + transpose(mat3(viewMatrix)) * mvPosition.xyz;\n#endif';
  C.fog_pars_fragment = `#ifdef USE_FOG\n uniform vec3 fogColor; varying vec3 vHazeAt;\n#ifdef FOG_EXP2\n uniform float fogDensity;\n#else\n uniform float fogNear; uniform float fogFar;\n#endif\n${HAZE_GLSL}\n#endif`;
  C.fog_fragment = `#ifdef USE_FOG
    gl_FragColor.rgb = mix(gl_FragColor.rgb, rained(hazeColour(normalize(vHazeAt - cameraPosition), fogColor), fogFar), hazeAmount(cameraPosition, vHazeAt, fogNear, fogFar));
  #endif`;
}

const LAMP_GLSL = /* glsl */`
uniform highp sampler2D uLampMap; uniform float uLampPower; uniform vec4 uLitHall; uniform float uHallTurn;
float indoors(vec3 at){ // eight walls, the drum above them, and the niche at the back
  float high = at.y - uLitHall.y;
  if (high < -.1 || high > ${(PRAYER.high + PRAYER.light + 1.6).toFixed(2)}) return 0.;
  vec2 d = at.xz - uLitHall.xz, q = vec2(d.x * uLitHall.w - d.y * uHallTurn, d.x * uHallTurn + d.y * uLitHall.w), a = abs(q);
  if (high > ${(PRAYER.high - 0.2).toFixed(2)}) return step(length(d), ${(PRAYER.drum + 0.25).toFixed(2)});
  return max(step(max(max(a.x, a.y), (a.x + a.y) * .7071), ${(PRAYER.a - 0.25).toFixed(2)}), step(length(vec2(q.x, q.y + ${(PRAYER.a - PRAYER.wall).toFixed(2)})), 1.24) * step(high, 5.1)); }
// Sunlight that falls into the hall has come through coloured glass: follow it back to the wall and see which pane it passed.
vec3 stained(vec3 at, vec3 sun){
  mat2 turn = mat2(uLitHall.w, uHallTurn, -uHallTurn, uLitHall.w);
  vec2 q = turn * (at.xz - uLitHall.xz), s = turn * sun.xz; float far = 1e3, along = 0., front = 0.;
  for (int k = 0; k < 8; k++) { float a = float(k) * .785398; vec2 n = vec2(sin(a), cos(a)); float f = dot(s, n); if (f < .02) continue; float t = (${PRAYER.a.toFixed(2)} - dot(q, n)) / f; if (t < far) { far = t; along = dot(q + s * t, vec2(n.y, -n.x)); front = k == 0 ? 1. : 0.; } }
  vec2 on = vec2(along, at.y - uLitHall.y + sun.y * far);
  if (front > .5 && abs(on.x) < 1.35 && on.y < 4.6) return vec3(1.); // the door stands open
  vec2 cell = on / .425, i = floor(cell), f = fract(cell) - .5, c = abs(fract(cell + .5) - .5); float odd = mod(i.x + i.y, 2.);
  vec3 hue = mix(vec3(.22, .5, 1.25), vec3(.2, 1.05, .85), smoothstep(-.2, .2, sin(atan(f.y, f.x) * 4.)));
  hue = mix(hue, mix(vec3(1.7, .95, .3), vec3(1.7, .6, .2), odd), smoothstep(.36, .26, length(f)));
  hue = mix(hue, mix(vec3(1.7, .28, .2), vec3(.3, 1.2, .7), mod(floor(cell.x + .5) + floor(cell.y + .5), 2.)), smoothstep(.25, .15, length(c)));
  return hue * 1.25; }
vec3 lampWay = vec3(0., 1., 0.), lampHue = vec3(0.);
// What is smooth or damp gives the lamps back as a soft glint. The map knows only where the lamplight comes from on the whole, so the glint is broad.
vec3 lampGlint(vec3 facing, vec3 toEye, float rough){
  float sharp = 2. / max(rough * rough * rough * rough, .004), at = max(dot(facing, normalize(normalize(lampWay) + toEye)), 0.);
  float edge = pow(1. - max(dot(facing, toEye), 0.), 5.);
  return lampHue * pow(at, min(sharp, 160.)) * min(sharp, 160.) * .06 * (.04 + .5 * edge) * smoothstep(.75, .45, rough); }
vec3 lampLight(vec3 at, vec3 facing){
  float inside = indoors(at), power = max(uLampPower, 38. * inside);
  if (power <= 0.) return vec3(0.);
  float layer = at.y < 21. ? 0. : at.y < 48. ? 1. : 2., over = smoothstep(46., 50., at.y);
  vec2 spot = vec2(at.x / 400. + .5, clamp(at.z / 400. + .5, .002, .998));
  vec4 l = texture2D(uLampMap, vec2(spot.x, (spot.y + layer) / 3.));
  if (over > 0. && over < 1.) l = mix(texture2D(uLampMap, vec2(spot.x, (spot.y + 1.) / 3.)), texture2D(uLampMap, vec2(spot.x, (spot.y + 2.) / 3.)), over); // no seam between the layers
  if (l.x < .002) return vec3(0.);
  vec3 way = vec3(l.z, l.y, l.w) / l.x - vec3(0., at.y, 0.);
  float much = l.x / (1. + l.x * way.y * way.y);
  much *= mix(1.14 / (1. + much * 7.), 1. / (1. + much * 4.), inside); // many lamps together must not dazzle
  #ifdef OWN_LIGHT
  vec3 lamp = vec3(.47, .34, .23) * min(much, .26); // kinder to faces
  #else
  vec3 lamp = mix(vec3(1., .52, .19), vec3(1., .74, .47), inside) * much; // white marble and blue stone need a whiter light
  #endif
  lampWay = way; lampHue = lamp * power;
  return lamp * power * max(dot(facing, way / (length(way) + .25)) * .8 + .2, 0.);
}
`;

/** Where she has just trodden: x, height, z, and how bright it still is. At night the moss answers. */
export const STEPS = 10, steps = { value: Array.from({ length: STEPS }, () => new THREE.Vector4(1e4, 0, 1e4, 0)) };
export const STEPS_GLSL = /* glsl */`
uniform vec4 uSteps[${STEPS}];
/** Rings of light that open round each step, and the light that stays behind in it. */
float trodden(vec3 at){ float sum = 0.;
  for (int i = 0; i < ${STEPS}; i++) { vec4 s = uSteps[i]; if (s.w <= 0.) continue; vec3 q = at - s.xyz; q.y *= .35; float d = length(q), age = 1. - s.w; if (d > 3.) continue;
    float ring = age * 2.1; sum += s.w * s.w * (exp(-d * d * 14.) * .7 + exp(-pow((d - ring) * 6.5, 2.)) * .42); }
  return sum / (1. + sum * .55); }
`;

/** GLSL for what lies in the open: put where a material's colour and roughness are known. Rain makes it darker and smooth. Under a roof it stays dry. */
export const WET_GLSL = { head: /* glsl */`uniform vec4 uWeather;\n${ROOF.glsl}`, body: /* glsl */`
  if (uWeather.z > 0.) { vec3 inAir = cameraPosition - vViewPosition * mat3(viewMatrix); float upward = dot(normal, viewMatrix[1].xyz), open = uWeather.z * smoothstep(-.9, -.2, inAir.y - roofAt(inAir.xz)) * smoothstep(-.1, .5, upward) * step(inAir.y, 90.);
    diffuseColor.rgb *= 1. - .38 * open; roughnessFactor = mix(roughnessFactor, mix(.5, .2, smoothstep(.75, .97, upward)), open * .85); }` };
export const wetted = shader => { shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\n${WET_GLSL.head}`).replace('#include <lights_physical_fragment>', `${WET_GLSL.body}\n#include <lights_physical_fragment>`); };

/** Where she stands, at the height of her chest. */
export const her = { value: new THREE.Vector3(0, -1e4, 0) };
/** GLSL: `hidesHer(p)` is true for a share of the dots of what grows between the eye and her (p: vViewPosition), so that she can be seen through it. */
export const HER_GLSL = /* glsl */`uniform vec3 uHer;
bool hidesHer(vec3 p){
  vec3 h = (viewMatrix * vec4(uHer, 1.)).xyz; float far = length(h), off = length(p), left = smoothstep(.6, 1.9, off);
  if (far < 7. && off < far) {
    vec3 way = h / far; float along = max(dot(-p, way), .05); vec3 beside = (-p - way * along) * (far / along); beside.y *= .52;
    left = min(left, max(mix(.14, 1., smoothstep(.3, .7, length(beside))), smoothstep(.4, .12, far - along)));
  }
  return left < 1. && fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) > left; }`;

/** The same for what is built: a railing or a pier thins away in front of her, never the floor before her feet. For a shader with <clipping_planes_fragment>. */
export const thins = shader => { shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\n${HER_GLSL}`).replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
  if (cameraPosition.y - (vViewPosition * mat3(viewMatrix)).y > uHer.y - .85 && hidesHer(vViewPosition)) discard;`); };

/** Patch a built-in material; `edit` receives the shader. */
export function patch(material, key, edit) {
  material.onBeforeCompile = shader => {
    shader.uniforms.uTime = time;
    shader.uniforms.uWind = wind;
    shader.uniforms.uDusk = dusk;
    shader.uniforms.uNight = night;
    shader.uniforms.uSteps = steps;
    shader.uniforms.uWeather = weather;
    shader.uniforms.uRoof = roofs;
    shader.uniforms.uHer = her;
    edit(shader);
    if (!shader.fragmentShader.includes('#include <lights_fragment_end>')) return;
    shader.fragmentShader = shader.fragmentShader.replace('#include <tonemapping_fragment>', 'gl_FragColor.rgb = max(gl_FragColor.rgb, vec3(0.)); // edges of triangles can fall below black\n#include <tonemapping_fragment>');
    shader.uniforms.uLampMap = lampMap;
    shader.uniforms.uLampPower = lampPower;
    shader.uniforms.uLitHall = litHall;
    shader.uniforms.uHallTurn = hallTurn;
    shader.fragmentShader = LAMP_GLSL + shader.fragmentShader.replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nfloat roofed = indoors(cameraPosition - vViewPosition * mat3(viewMatrix));\n#if NUM_DIR_LIGHTS > 0\nif (roofed > .5 && dot(reflectedLight.directDiffuse, vec3(1.)) > .001) { vec3 pane = stained(cameraPosition - vViewPosition * mat3(viewMatrix), directionalLights[0].direction * mat3(viewMatrix)); reflectedLight.directDiffuse *= pane; reflectedLight.directSpecular *= pane; }\n#endif\nreflectedLight.indirectDiffuse *= mix(vec3(1.), vec3(1.3, 1.1, .9), roofed);\nreflectedLight.indirectSpecular *= mix(vec3(1.), vec3(1.1, .8, .55), roofed);\nreflectedLight.directDiffuse += lampLight(cameraPosition - vViewPosition * mat3(viewMatrix), normal * mat3(viewMatrix)) * material.diffuseColor * (1. - .4 * metalnessFactor * (1. - roofed)) * .3183;\n#ifndef OWN_LIGHT\nif (lampHue.r > .001 && roughnessFactor < .75) reflectedLight.directSpecular += lampGlint(normal * mat3(viewMatrix), normalize(vViewPosition) * mat3(viewMatrix), roughnessFactor) * mix(vec3(1.), material.diffuseColor * 7., metalnessFactor);\n#endif');
  };
  material.customProgramCacheKey = () => key;
  return material;
}

export const SWAY_GLSL = /* glsl */`
uniform float uTime; uniform vec2 uWind;
vec2 sway(vec2 at, float bend){
  float g = sin(uTime * .9 + at.x * .11 + at.y * .07) * .5 + .5;
  float f = sin(uTime * 3.1 + at.x * 1.7 + at.y * 1.3);
  return uWind * (g * .75 + f * .22) * bend;
}`;
