// Sky dome: late golden light, thin cloud, a ringed giant and its small moon.
import * as THREE from 'three';
import { HAZE_GLSL, NOISE_GLSL, SUN, byHour, dusk, time } from './shading.js';

const fragment = /* glsl */`
varying vec3 vDir;
uniform float uTime; uniform vec3 uSun; uniform float uEnv, uDusk;
${NOISE_GLSL}
${HAZE_GLSL}
vec2 disc(vec3 dir, vec3 centre, vec3 right, vec3 up){ float d = dot(dir, centre); return d > 0. ? vec2(dot(dir, right), dot(dir, up)) / d : vec2(9.); }
void main(){
  vec3 dir = normalize(vDir);
  float h = max(dir.y, 0.);
  vec3 col = uEnv > .5 ? mix(vec3(.5,.63,.6), vec3(.13,.3,.42), smoothstep(0., .55, h)) : mix(vec3(.42,.6,.68), vec3(.07,.25,.47), smoothstep(0., .5, h)); // the light it casts stays as it was
  col = mix(col, uEnv > .5 ? vec3(.05,.13,.25) : vec3(.025,.11,.29), smoothstep(.45, 1., h));
  float s = max(dot(dir, uSun), 0.);
  col += vec3(1.,.7,.42) * (pow(s, 6.) * .4 + pow(s, 60.) * .8);

  float toSun = max(dot(normalize(dir.xz + 1e-5), normalize(uSun.xz)), 0.), stars = 0.;
  if (uDusk > 0.) { // the sun is just gone: fire along the horizon, then rose, violet and deep blue
    vec3 late = mix(vec3(.3,.17,.16), vec3(.075,.12,.24), smoothstep(.02, .34, h));
    late = mix(late, vec3(.016,.04,.11), smoothstep(.25, .85, h));
    late += vec3(1.,.43,.1) * exp(-h * 6.5) * (pow(toSun, 3.) * .8 + .1) + vec3(.55,.17,.12) * exp(-h * 3.2) * pow(toSun, 2.) * .34;
    vec3 q = dir * 170., cell = floor(q); float pick = hash21(cell.xy + cell.z * 17.3), off = length(fract(q) - .5);
    stars = step(.986, pick) * smoothstep(.42, .05, off) * smoothstep(.12, .5, h) * (.5 + .5 * sin(uTime * (1. + pick * 2.) + pick * 900.) * .6 + .2) * (.4 + 40. * (pick - .986));
    col = mix(col, late, uDusk);
  }

  // The giant "Oru", tilted rings and all.
  vec3 c = normalize(vec3(.05,.62,-.8)), r = normalize(cross(vec3(0,1,0), c)), u = cross(c, r);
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
    g = mix(g, g * vec3(.92,.62,.72), uDusk);
    col = mix(col, g * (.08 + lit * .92) + col * .26, edge * air * .92);
    stars = 0.;
  }
  if (p.y < 0. || len > R) col = mix(col, vec3(.95,.86,.74) * mix(vec3(1.), vec3(.9,.62,.66), uDusk), ring * air * .6);
  col += vec3(.85,.92,1.1) * stars * uDusk * (1. - ring);
  vec3 m = normalize(vec3(.52,.5,-.7)); vec3 mr = normalize(cross(vec3(0,1,0), m)); vec2 q = disc(dir, m, mr, cross(m, mr));
  float ml = length(q);
  if (ml < .022) { float lit = smoothstep(-.5, .9, dot(vec3(q / .022, sqrt(max(0., 1. - ml*ml/.000484))), normalize(vec3(-.7,.3,.5))));
    col = mix(col, vec3(.85,.88,.86) * (.25 + lit) + col * .3, smoothstep(.022, .0205, ml) * .9); }

  vec2 cp = dir.xz / (dir.y + .16);
  float cloud = smoothstep(.5, .86, fbm2(cp * 1.5 + uTime * .004) + .25 * fbm2(cp * 6. - uTime * .006) - .06);
  col = mix(col, mix(vec3(.86,.86,.82) + vec3(1.,.6,.3) * pow(s, 3.) * .5, vec3(.15,.12,.19) + vec3(.95,.38,.14) * pow(toSun, 2.) * exp(-h * 1.6), uDusk), cloud * .5 * smoothstep(.03, .25, h));
  col = mix(hazeColour(dir, uDusk), col, smoothstep(-.02, mix(.32, .2, uDusk), dir.y));
  // For image-based light: a green canopy overhead and a mossy floor below.
  if (uEnv > .5) {
    float gap = smoothstep(.42, .62, vnoise(dir.xz * 5. + 3.));
    col = mix(mix(vec3(.17,.19,.14), vec3(.075,.085,.12), uDusk), col * 1.25, max(gap, 1. - smoothstep(.1, .45, dir.y)));
    col = mix(col, mix(vec3(.09,.11,.07), vec3(.075,.05,.04), uDusk), smoothstep(.05, -.25, dir.y));
    col += mix(vec3(1.,.72,.45) * 5., vec3(1.,.4,.14) * 2.6, uDusk) * pow(s, 40.);
  }
  gl_FragColor = vec4(col, 1.);
}`;

function dome(env) {
  return new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: !env, fog: false, toneMapped: false,
    uniforms: { uTime: time, uDusk: dusk, uSun: { value: SUN }, uEnv: { value: env ? 1 : 0 } },
    vertexShader: 'varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position = p.xyww; }',
    fragmentShader: fragment,
  }));
}

export function addSky(scene, renderer) {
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
  const was = dusk.value, [day, evening] = [0, 1].map(k => { dusk.value = k; return pmrem.fromScene(room, 0.02).texture; });
  dusk.value = was;
  byHour(k => { scene.environment = k ? evening : day; });
  scene.environmentIntensity = 0.95;
  pmrem.dispose();
  return { day, evening };
}
