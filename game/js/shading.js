// Shared light, colour and haze. Every material picks these up through three's
// own fog chunks, so the whole valley sits in the same air.
import * as THREE from 'three';

export const SUN = new THREE.Vector3(-0.42, 0.62, -0.66).normalize(); // low and ahead: everything is rim-lit
export const time = { value: 0 };
export const wind = { value: new THREE.Vector2(0.8, 0.45) };
export const HAZE = new THREE.Color(0.36, 0.5, 0.49);
export const GLOW = new THREE.Color(1.0, 0.74, 0.46);

export const NOISE_GLSL = /* glsl */`
float hash21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(hash21(i), hash21(i+vec2(1,0)), f.x), mix(hash21(i+vec2(0,1)), hash21(i+vec2(1,1)), f.x), f.y); }
float fbm2(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a*vnoise(p); p = p*2.03+17.1; a *= .5; } return s; }
`;

const v = c => `vec3(${c.r.toFixed(4)}, ${c.g.toFixed(4)}, ${c.b.toFixed(4)})`;
const d = `vec3(${SUN.x.toFixed(5)}, ${SUN.y.toFixed(5)}, ${SUN.z.toFixed(5)})`;

export const HAZE_GLSL = /* glsl */`
vec3 hazeColour(vec3 dir){
  float s = max(dot(dir, ${d}), 0.);
  return ${v(HAZE)} * (.62 + .3 * smoothstep(-.1, .6, dir.y)) + ${v(GLOW)} * (pow(s, 5.) * .34 + pow(s, 24.) * .5);
}
float hazeAmount(vec3 from, vec3 to){
  float dist = length(to - from);
  float low = exp(-max(min(from.y, to.y) - 1., 0.) * .045);
  return 1. - exp(-pow(dist * .0058, 1.4) * (.55 + .75 * low));
}`;

export function installHaze() {
  const C = THREE.ShaderChunk;
  C.fog_pars_vertex = '#ifdef USE_FOG\n varying vec3 vHazeAt;\n#endif';
  C.fog_vertex = '#ifdef USE_FOG\n vHazeAt = cameraPosition + transpose(mat3(viewMatrix)) * mvPosition.xyz;\n#endif';
  C.fog_pars_fragment = `#ifdef USE_FOG\n uniform vec3 fogColor; varying vec3 vHazeAt;\n#ifdef FOG_EXP2\n uniform float fogDensity;\n#else\n uniform float fogNear; uniform float fogFar;\n#endif\n${HAZE_GLSL}\n#endif`;
  C.fog_fragment = `#ifdef USE_FOG
    gl_FragColor.rgb = mix(gl_FragColor.rgb, hazeColour(normalize(vHazeAt - cameraPosition)), hazeAmount(cameraPosition, vHazeAt));
  #endif`;
}

/** Patch a built-in material; `edit` receives the shader. */
export function patch(material, key, edit) {
  material.onBeforeCompile = shader => {
    shader.uniforms.uTime = time;
    shader.uniforms.uWind = wind;
    edit(shader);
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
