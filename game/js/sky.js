// Sky dome: every hour's light, thin cloud, stars and northern lights, a ringed giant and its small moon.
import * as THREE from 'three';
import { HAZE_GLSL, NOISE_GLSL, SUN, byHour, cloudFire, cloudLight, cloudShade, hour, time, weather } from './shading.js';
import { blendAir, heavens, sharesOf } from './hours.js';

const fragment = /* glsl */`
varying vec3 vDir;
uniform float uTime; uniform vec3 uSun, uHour, uSunAt, uOru, uShootWay, uCloud, uCloudFire; uniform vec4 uShoot, uWeather; uniform float uEnv, uTurn;
${NOISE_GLSL}
${HAZE_GLSL}
vec2 disc(vec3 dir, vec3 centre, vec3 right, vec3 up){ float d = dot(dir, centre); return d > 0. ? vec2(dot(dir, right), dot(dir, up)) / d : vec2(9.); }
vec3 around(vec3 v, vec3 k, float a){ return v * cos(a) + cross(k, v) * sin(a) + k * dot(k, v) * (1. - cos(a)); }
/** Curtains of light that hang and sway high in the north. */
vec3 curtains(vec3 dir){
  vec3 sum = vec3(0.); vec2 p = dir.xz / (dir.y + .22);
  for (int i = 0; i < 3; i++) { float k = float(i); vec2 q = p * (1. - k * .055); q.x += .35 * sin(q.y * 1.7 + uTime * .05 + k) ;
    float line = abs(vnoise(q * vec2(1.1, .75) + vec2(uTime * .012, 4.)) - .5), fold = exp(-line * line * 420.) * (.45 + .55 * vnoise(vec2(q.x * 9. + uTime * .1, q.y * 9.)));
    sum += mix(vec3(.08,.85,.55), vec3(.42,.2,.95), k * .5) * fold * (1. - k * .22); }
  return sum * smoothstep(.12, .4, dir.y) * smoothstep(1., .55, dir.y) * smoothstep(.3, .62, vnoise(p * .55 + uTime * .006 + 9.)); }
void main(){
  float uDusk = uHour.x, night = uHour.y, low1 = max(uHour.z, 0.), low2 = max(-uHour.z, 0.);
  vec3 dir = normalize(vDir);
  float h = max(dir.y, 0.);
  vec3 col = uEnv > .5 ? mix(vec3(.5,.63,.6), vec3(.13,.3,.42), smoothstep(0., .55, h)) : mix(vec3(.42,.6,.68), vec3(.07,.25,.47), smoothstep(0., .5, h)); // the light it casts stays as it was
  col = mix(col, uEnv > .5 ? vec3(.05,.13,.25) : vec3(.025,.11,.29), smoothstep(.45, 1., h));
  float s = max(dot(dir, uEnv > .5 ? uSun : uSunAt), 0.);
  col += vec3(1.,.7,.42) * (pow(s, 6.) * .4 + pow(s, 60.) * .8);

  float toSun = max(dot(normalize(dir.xz + 1e-5), normalize(uSun.xz)), 0.), stars = 0.;
  if (uDusk > 0.) { // the sun is just gone: fire along the horizon, then rose, violet and deep blue
    vec3 late = mix(vec3(.3,.17,.16), vec3(.075,.12,.24), smoothstep(.02, .34, h));
    late = mix(late, vec3(.016,.04,.11), smoothstep(.25, .85, h));
    late += vec3(1.,.43,.1) * exp(-h * 6.5) * (pow(toSun, 3.) * .8 + .1) + vec3(.55,.17,.12) * exp(-h * 3.2) * pow(toSun, 2.) * .34;
    vec3 turned = around(dir, normalize(vec3(.1, .8, -.6)), uTurn), q = turned * 170., cell = floor(q); float pick = hash21(cell.xy + cell.z * 17.3), off = length(fract(q) - .5);
    pick += .012 * night * step(.974, pick) * step(pick, .986); // more of them once it is really dark
    stars = step(.986, pick) * smoothstep(.42, .05, off) * smoothstep(.12, .5, h) * (.5 + .5 * sin(uTime * (1. + pick * 2.) + pick * 900.) * .6 + .2) * (.4 + 40. * (pick - .986));
    if (night > 0.) {
      vec3 deep = mix(vec3(.024,.06,.098), vec3(.005,.016,.045), smoothstep(.02, .7, h));
      float across = dot(turned, normalize(vec3(.62,.25,.74))), way = exp(-across * across * 16.), dust = fbm2(turned.xz * 5. + turned.y * 4.);
      deep += (vec3(.075,.085,.15) * way * smoothstep(.25, .75, dust) + vec3(.12,.06,.1) * exp(-across * across * 60.) * smoothstep(.45, .8, dust)) * smoothstep(.05, .4, h);
      stars *= 1. + night * (.9 + way);
      if (uEnv < .5 || h > .1) deep += curtains(dir) * .34;
      if (uShoot.w < 1.4) { vec3 head = normalize(uShoot.xyz + uShootWay * uShoot.w * .55); vec3 to = dir - head; float along = -dot(to, uShootWay), side = length(to + uShootWay * along);
        deep += vec3(.8,.95,1.2) * exp(-side * side * 9e5) * step(0., along) * exp(-along * 14.) * smoothstep(1.4, .7, uShoot.w) * 2.2; }
      late = mix(late, deep, night);
    }
    col = mix(col, late, uDusk);
  }
  if (low1 + low2 > 0.) { // the sun on the horizon: gold and fire as it goes, rose and milk as it comes
    vec3 set = mix(mix(vec3(.72,.44,.3), vec3(.42,.3,.4), smoothstep(.02, .3, h)), vec3(.1,.17,.38), smoothstep(.2, .8, h)) + vec3(1.,.4,.08) * exp(-h * 4.6) * (pow(toSun, 3.) * .95 + .08);
    vec3 rise = mix(mix(vec3(.8,.55,.5), vec3(.46,.42,.52), smoothstep(.02, .3, h)), vec3(.13,.27,.46), smoothstep(.2, .8, h)) + vec3(1.,.5,.32) * exp(-h * 5.) * (pow(toSun, 3.) * .7 + .06);
    col = mix(col, set, low1 * .9); col = mix(col, rise, low2 * .9); stars *= 1. - max(low1, low2) * .8;
  }
  if (uEnv < .5) col += mix(vec3(1.,.62,.34), vec3(1.,.36,.1), max(low1, low2)) * (smoothstep(.9994, .9997, s) * 14. + pow(s, 900.) * 2.) * (1. - night) * smoothstep(-.03, .02, dir.y); // the sun itself

  // The giant "Oru", tilted rings and all.
  vec3 c = uOru, r = normalize(cross(vec3(0,1,0), c)), u = cross(c, r);
  float tilt = .42; r = r*cos(tilt)+u*sin(tilt); u = normalize(cross(c, r));
  vec2 p = disc(dir, c, r, u);
  float R = .185, len = length(p);
  float air = smoothstep(.02, .3, h);
  float ringR = length(vec2(p.x, p.y / .2));
  float ring = smoothstep(R*1.35, R*1.4, ringR) * (1. - smoothstep(R*2.15, R*2.25, ringR));
  ring *= .45 + .55 * vnoise(vec2(ringR * 130., 3.)) * (1. - .85 * smoothstep(.006, .0, abs(ringR - R*1.82)));
  vec3 L = vec3(dot(uSun, r), dot(uSun, u), dot(uSun, -c));
  if (len < R) {
    vec3 n = vec3(p / R, sqrt(1. - dot(p,p)/(R*R)));
    float band = fbm2(vec2(n.x * 1.6 + 4., n.y * 9. + fbm2(n.xy * 4.) * 1.2));
    band = smoothstep(.28, .72, band + .1 * sin(n.y * 26.));
    vec3 g = mix(vec3(.5,.27,.2), vec3(.92,.76,.58), band);
    float lit = smoothstep(-.25, .75, dot(n, normalize(vec3(L.xy, abs(L.z) * .4 + .35))));
    float edge = smoothstep(R, R - .003, len);
    g = mix(g, g * vec3(.92,.62,.72), uDusk * (1. - night)); g = mix(g, g * vec3(1.05,1.08,1.16), night);
    col += vec3(.3,.5,.75) * pow(1. - sqrt(1. - min(dot(p,p)/(R*R), 1.)), 5.) * .12 * night;
    col = mix(col, g * (.08 + lit * .92) + col * .26, edge * air * .92);
    stars = 0.;
  }
  if (p.y < 0. || len > R) col = mix(col, vec3(.95,.86,.74) * mix(vec3(1.), vec3(.9,.62,.66), uDusk * (1. - night)), ring * air * .6);
  if (night > 0.) col += vec3(.16,.24,.36) * exp(-max(len - R, 0.) * 5.) * .22 * night * step(R, len); // its shine in the air
  col += vec3(.85,.92,1.1) * stars * uDusk * (1. - ring);
  vec3 m = normalize(vec3(.52,.5,-.7)); vec3 mr = normalize(cross(vec3(0,1,0), m)); vec2 q = disc(dir, m, mr, cross(m, mr));
  float ml = length(q);
  if (ml < .022) { float lit = smoothstep(-.5, .9, dot(vec3(q / .022, sqrt(max(0., 1. - ml*ml/.000484))), normalize(vec3(-.7,.3,.5))));
    col = mix(col, vec3(.85,.88,.86) * (.25 + lit) + col * .3, smoothstep(.022, .0205, ml) * .9); }

  vec2 cp = dir.xz / (dir.y + .16);
  float cloud = smoothstep(.5, .86, fbm2(cp * 1.5 + uTime * .004) + .25 * fbm2(cp * 6. - uTime * .006) - .06);
  col = mix(col, mix(vec3(.86,.86,.82) + vec3(1.,.6,.3) * pow(s, 3.) * .5, vec3(.15,.12,.19) + vec3(.95,.38,.14) * pow(toSun, 2.) * exp(-h * 1.6), uDusk) * (1. - max(night, max(low1, low2))) + (uCloud * mix(1., .28, night) + uCloudFire * pow(toSun, 2.) * exp(-h * 1.4) * .8 * (1. - night)) * max(night, max(low1, low2)), cloud * mix(.5, .34, night) * smoothstep(.03, .25, h));
  if (uEnv < .5 && uWeather.x + uWeather.y > 0.) { // rain clouds, low and soft, moving on
    float heavy = fbm2(cp * .8 + uTime * vec2(.012, .008)) * .6 + fbm2(cp * 2.3 - uTime * .01) * .4; vec3 grey = rained(hazeColour(normalize(vec3(dir.x, .25, dir.z)), uHour), 1.);
    col = mix(col, grey * mix(.62, 1.5, smoothstep(.3, .7, heavy)), min(uWeather.x * .96 + uWeather.y * .45, 1.)); }
  if (uEnv < .5 && uWeather.z > 0. && uWeather.x < 1.) { // and a bow across from the sun when they have gone
    vec3 anti = normalize(vec3(-uSunAt.x, -.22 * length(uSunAt.xz), -uSunAt.z)); float r = (acos(clamp(dot(dir, anti), -1., 1.)) - .66) / .085;
    vec3 bow = vec3(smoothstep(.45, .9, r) + .3 * smoothstep(.2, 0., r), smoothstep(.2, .5, r) * smoothstep(.95, .62, r), smoothstep(.02, .22, r) * smoothstep(.6, .3, r)) * smoothstep(-.1, .25, r) * smoothstep(1.1, .8, r);
    col += bow * .3 * min(uWeather.z * 1.4, 1.) * (1. - uWeather.x) * (1. - uDusk * (1. - max(low1, low2))); }
  col = mix(rained(hazeColour(dir, uHour), uEnv > .5 ? 0. : uWeather.x), col, smoothstep(-.02, mix(.32, .2, uDusk), dir.y));
  if (uEnv < .5 && low1 + low2 > 0. && uWeather.x < 1.) { // rays that fan out from the low sun through the haze
    vec3 rx = normalize(cross(vec3(0,1,0), uSunAt)), ry = cross(uSunAt, rx); float a = atan(dot(dir, ry), dot(dir, rx)), fan = vnoise(vec2(a * 7. + uTime * .02, 1.)) * .6 + vnoise(vec2(a * 17. - uTime * .03, 5.)) * .4;
    col += mix(vec3(1.,.5,.16), vec3(1.,.62,.48), step(low1, low2)) * smoothstep(.42, .75, fan) * (pow(s, 3.) * .3 + pow(s, 14.) * .35) * smoothstep(1., .985, s) * (1. - uWeather.x) * max(low1, low2) * smoothstep(-.12, .1, dir.y); }
  // For image-based light: a green canopy overhead and a mossy floor below.
  if (uEnv > .5) {
    float gap = smoothstep(.42, .62, vnoise(dir.xz * 5. + 3.));
    col = mix(mix(vec3(.17,.19,.14), vec3(.075,.085,.12), uDusk) * mix(vec3(1.), vec3(1.,1.45,1.8), night), col * mix(1.25, 3., night), max(gap, 1. - smoothstep(.1, .45, dir.y)));
    col = mix(col, mix(vec3(.09,.11,.07), vec3(.075,.05,.04), uDusk) * mix(vec3(1.), vec3(.6,1.5,2.1), night), smoothstep(.05, -.25, dir.y));
    col += mix(vec3(1.,.72,.45) * 5., vec3(1.,.4,.14) * 2.6, uDusk) * pow(s, 40.) * mix(vec3(1.), vec3(.3,1.,3.2) * .7, night);
  }
  gl_FragColor = vec4(col, 1.);
}`;

function dome(env) {
  return new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: !env, fog: false, toneMapped: false,
    uniforms: { uTime: time, uHour: hour, uWeather: weather, uSun: { value: SUN }, uEnv: { value: env ? 1 : 0 }, uCloud: cloudLight, uCloudFire: cloudFire, ...heavens },
    vertexShader: 'varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position = p.xyww; }',
    fragmentShader: fragment,
  }));
}

const POWER = 0.95;
export function addSky(scene, renderer, clock) {
  const sky = dome(false);
  sky.frustumCulled = false;
  sky.userData.sky = true;
  sky.renderOrder = 0.9; // after everything solid, so that only what still shows of it is painted
  scene.add(sky);
  const room = new THREE.Scene();
  const light = dome(true);
  light.frustumCulled = false;
  room.add(light);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const was = clock.at, pictures = [0.15, 0.5, 0.75, 0.385, 0.925].map(t => { clock.set(t); return pmrem.fromScene(room, 0.02); }), live = blendAir(renderer, pictures);
  clock.set(was);
  byHour(() => live.draw(sharesOf(hour.value)));
  scene.environment = live.texture;
  scene.environmentIntensity = POWER;
  pmrem.dispose();
  return { day: pictures[0].texture, now: live.texture, power: POWER };
}
