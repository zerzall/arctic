// The day's round: which hour it is, and what each hour does to the light. Everything else asks here.
import * as THREE from 'three';
import { SUN, clouded, dusk, hour, night, turnHour } from './shading.js';

export const ROUND = 24 * 60; // seconds from one dawn to the next
const TAU = Math.PI * 2, clamp = v => Math.min(1, Math.max(0, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => k * k * (3 - 2 * k);
// When (a share of the round), how far the day has gone (dusk), how deep the night is, and the low sun: 1 as it sets, -1 as it rises.
const KEYS = [[0, 0, 0, 0], [0.3, 0, 0, 0], [0.385, 0.42, 0, 1], [0.47, 1, 0, 0], [0.54, 1, 0, 0], [0.63, 1, 1, 0], [0.86, 1, 1, 0], [0.925, 0.55, 0.12, -1], [1, 0, 0, 0]];
export const STOPS = [['Dawn', 0.925], ['Day', 0.06], ['Sunset', 0.385], ['Evening', 0.475], ['Night', 0.66]];

export function hourAt(t) {
  t -= Math.floor(t);
  const i = Math.max(1, KEYS.findIndex(k => k[0] >= t)), a = KEYS[i - 1], b = KEYS[i], k = ease(clamp((t - a[0]) / (b[0] - a[0])));
  return { dusk: mix(a[1], b[1], k), night: mix(a[2], b[2], k), low: mix(a[3], b[3], k) };
}

const flat = Math.hypot(SUN.x, SUN.z);
/** Where the sun, the ringed giant and the stars stand. The light itself always falls from the same side: the woods' shade is drawn for it. */
export const heavens = { uSunAt: { value: SUN.clone() }, uOru: { value: new THREE.Vector3(0.05, 0.62, -0.8).normalize() }, uTurn: { value: 0 }, uShoot: { value: new THREE.Vector4(0, 1, 0, 9) }, uShootWay: { value: new THREE.Vector3(1, 0, 0) } };

export function createDay(at = 0.475) {
  let told = -1, going = null, wait = 20;
  const day = {
    at,
    get dark() { return dusk.value > 0.5; },
    /** The part of the day it is, and the one after. */
    get part() { const t = day.at; return t < 0.02 || t >= 0.88 ? (t >= 0.96 || t < 0.02 ? 1 : 0) : t < 0.33 ? 1 : t < 0.43 ? 2 : t < 0.58 ? 3 : 4; },
    /** Let the sky race on to the next part of the day; tells its name. */
    skip() {
      if (going) return null;
      const next = (day.part + 1) % STOPS.length, [name, to] = STOPS[next];
      going = { from: day.at, by: (to - day.at + 1) % 1 || 1, k: 0 };
      return name;
    },
    get racing() { return !!going; },
    /** True whenever the light has changed enough to be passed on. */
    update(dt) {
      if (going) {
        going.k = Math.min(1, going.k + dt / 5);
        day.at = (going.from + going.by * ease(going.k)) % 1;
        if (going.k === 1) going = null;
      } else day.at = (day.at + dt / ROUND) % 1;
      place(day.at);
      const s = heavens.uShoot.value;
      s.w += dt;
      if ((wait -= dt) < 0) { // now and then a falling star
        wait = 6 + Math.random() * 16;
        const a = Math.PI * 1.5 + (Math.random() - 0.5) * 3, y = 0.45 + Math.random() * 0.4, r = Math.sqrt(1 - y * y), b = Math.random() * TAU;
        s.set(Math.cos(a) * r, y, Math.sin(a) * r, 0);
        const w = heavens.uShootWay.value.set(Math.cos(b), -0.5 - Math.random() * 0.4, Math.sin(b));
        w.addScaledVector(new THREE.Vector3(s.x, s.y, s.z), -w.dot(s)).normalize();
      }
      return day.tell();
    },
    tell(force = false) {
      const h = hourAt(day.at), sum = h.dusk + h.night * 2 + h.low * 4;
      if (!force && Math.abs(sum - told) < 0.004) return false;
      told = sum;
      night.value = h.night;
      hour.value.set(h.dusk, h.night, h.low);
      clouded(h);
      turnHour(h.dusk);
      return true;
    },
    set(t) { going = null; day.at = t - Math.floor(t); place(day.at); day.tell(true); },
  };
  function place(t) {
    // Up behind the trees at dawn, down behind them after sunset.
    const s = t > 0.88 ? (t - 0.925) / 0.5 : t < 0.7 ? (t + 0.075) / 0.485 : 0, high = mix(-0.12, 1, Math.sin(clamp(s) * Math.PI)) * 0.62 / 0.88;
    const y = t > 0.88 && t < 0.925 ? mix(-0.2, -0.12, (t - 0.88) / 0.045) : high, r = Math.sqrt(1 - Math.min(0.9, y * y));
    heavens.uSunAt.value.set(SUN.x / flat * r, y, SUN.z / flat * r).normalize();
    heavens.uOru.value.set(0.05 + 0.1 * Math.sin((t - 0.475) * TAU), 0.58 + 0.24 * Math.cos((t - 0.74) * TAU), -0.8).normalize();
    heavens.uTurn.value = t * TAU;
  }
  place(at);
  return day;
}

/** Three.js keeps one light picture for the whole world, a cube with ever softer copies of itself; this one is always a blend of those taken at each hour. */
export function blendAir(renderer, pictures) {
  const size = pictures[0].width, soft = pictures[0].texture.mipmaps.length;
  const target = new THREE.WebGLCubeRenderTarget(size, { minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: false, type: THREE.HalfFloatType, colorSpace: THREE.LinearSRGBColorSpace, depthBuffer: false });
  for (let i = 0; i < soft; i++) target.texture.mipmaps.push({ width: size >> i, height: size >> i });
  target.texture.name = 'PMREM';
  target.texture.isPMREMTexture = true;
  const share = pictures.map(() => 0), lod = { value: 0 }, side = { value: 0 }, scene = new THREE.Scene(), eye = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    depthTest: false, depthWrite: false, toneMapped: false, uniforms: { w: { value: share }, lod, side, ...Object.fromEntries(pictures.map((p, i) => [`t${i}`, { value: p.texture }])) },
    vertexShader: `uniform int side; varying vec3 vWay; void main(){ float s = position.x, t = position.y;
      vWay = side == 0 ? vec3(1., -t, -s) : side == 1 ? vec3(-1., -t, s) : side == 2 ? vec3(s, 1., t) : side == 3 ? vec3(s, -1., -t) : side == 4 ? vec3(s, -t, 1.) : vec3(-s, -t, -1.);
      gl_Position = vec4(position.xy, 0., 1.); }`,
    fragmentShader: `varying vec3 vWay; uniform float lod; uniform samplerCube ${pictures.map((_, i) => `t${i}`).join(', ')}; uniform float w[${pictures.length}]; void main(){ vec4 c = vec4(0.); ${pictures.map((_, i) => `if (w[${i}] > 0.) c += textureLod(t${i}, vWay, lod) * w[${i}];`).join(' ')} gl_FragColor = c; }`,
  }));
  plate.frustumCulled = false;
  scene.add(plate);
  let drawn = null;
  return {
    texture: target.texture,
    draw(shares) {
      if (drawn && shares.every((v, i) => Math.abs(v - drawn[i]) < 0.008)) return;
      drawn = shares;
      shares.forEach((v, i) => { share[i] = v; });
      const was = renderer.getRenderTarget(), face = renderer.getActiveCubeFace(), level = renderer.getActiveMipmapLevel();
      for (lod.value = 0; lod.value < soft; lod.value++) {
        target.viewport.set(0, 0, size >> lod.value, size >> lod.value);
        for (side.value = 0; side.value < 6; side.value++) { renderer.setRenderTarget(target, side.value, lod.value); renderer.render(scene, eye); }
      }
      target.viewport.set(0, 0, size, size);
      renderer.setRenderTarget(was, face, level);
    },
  };
}
/** How much of day, evening, night and low sun there is, together one. */
export function sharesOf({ x: d, y: n, z: low }) {
  const l = Math.abs(low) * 0.75;
  return [(1 - d) * (1 - l), d * (1 - n) * (1 - l), d * n * (1 - l), low > 0 ? l : 0, low < 0 ? l : 0];
}
