// Weather: warm rain, passing mist, a shower of glowing seeds, and clear hours between them.
import * as THREE from 'three';
import { FALLS, clamp, mix, random, smooth } from './world.js';
import { ROOF, cloudLight, hour, mistHue, roofs, time, weather } from './shading.js';
import { feet } from './plants.js';

/** How long each kind lasts, in seconds, and what is said when it comes for the first time. */
const KINDS = {
  clear: { least: 55, most: 110 },
  rain: { least: 75, most: 120, word: 'Warm rain, down through the leaves.' },
  mist: { least: 70, most: 110, word: 'A mist is passing through.' },
  seeds: { least: 70, most: 100, word: 'The great trees let their seeds go.' },
};
const ORDER = ['rain', 'seeds', 'mist'];

export function createWeather() {
  const rnd = random((Math.random() * 1e9) | 0), now = { rain: 0, mist: 0, wet: 0, seeds: 0 }, told = new Set();
  let kind = 'clear', left = 45, turn = 0;
  const w = {
    now,
    get kind() { return kind; },
    get left() { return left; },
    /** Change to a kind of weather; it still takes its time to arrive. */
    go(name, long) { kind = name; left = long ?? mix(KINDS[name].least, KINDS[name].most, rnd()); },
    /** On to the next kind, as when somebody asks for it. Returns what it is called. */
    next() { const list = ['clear', ...ORDER]; w.go(list[(list.indexOf(kind) + 1) % list.length]); return { clear: 'It is clearing up.', ...Object.fromEntries(ORDER.map(k => [k, KINDS[k].word])) }[kind]; },
    /** Straight there, for tests and for coming back to a game. */
    set(name) { w.go(name); now.rain = name === 'rain' ? 1 : 0; now.mist = name === 'mist' ? 1 : 0; now.seeds = name === 'seeds' ? 1 : 0; now.wet = name === 'rain' ? 1 : 0; },
    /** `high`: how high the eye is; weather belongs to the valley, and above the clouds there is none. Gives back a word to say, if any. */
    update(dt, high) {
      if ((left -= dt) < 0) w.go(kind === 'clear' ? ORDER[turn++ % 3] : 'clear');
      const to = (k, want, up, down) => { const v = now[k], step = dt / (want > v ? up : down); now[k] = want > v ? Math.min(want, v + step) : Math.max(want, v - step); };
      to('rain', kind === 'rain' ? 1 : 0, 14, 10);
      to('mist', kind === 'mist' ? 1 : now.rain > 0.5 ? 0.22 : 0, 22, 26);
      to('seeds', kind === 'seeds' ? 1 : 0, 9, 14);
      to('wet', now.rain > 0.25 ? 1 : 0, 16, 75);
      const here = 1 - smooth(110, 240, high);
      weather.value.set(now.rain * here, now.mist * here, now.wet * here, now.seeds * here);
      if (kind !== 'clear' && !told.has(kind) && now[kind] > 0.2 && here > 0.5) { told.add(kind); return KINDS[kind].word; }
      return null;
    },
    /** How much of the sun comes through. */
    get sun() { return 1 - 0.74 * weather.value.x - 0.3 * weather.value.y; },
  };
  return w;
}

let over = null;
/** How high the uppermost roof, deck, rock or ground is here. */
export function roofOver(x, z) {
  if (!over || Math.max(Math.abs(x), Math.abs(z)) >= 200) return 0;
  const n = ROOF.size, o = (Math.floor((0.5 - z / 400) * n) * n + Math.floor((x / 400 + 0.5) * n)) * 4;
  return (over[o] * 256 + over[o + 1]) / 65535 * ROOF.span;
}
/** Look at the valley once from straight above, without its leaves, to know that. */
export function bakeRoofs(renderer, scene) {
  const size = ROOF.size, target = new THREE.WebGLRenderTarget(size, size, { magFilter: THREE.NearestFilter, minFilter: THREE.NearestFilter, generateMipmaps: false }), kept = [];
  const eye = new THREE.OrthographicCamera(-200, 200, 200, -200, 0, ROOF.top + 6);
  eye.position.set(0, ROOF.top, 0);
  eye.up.set(0, 0, -1);
  eye.lookAt(0, 0, 0);
  eye.updateMatrixWorld();
  eye.layers.enableAll();
  const plain = new THREE.ShaderMaterial({ side: THREE.DoubleSide, toneMapped: false, fog: false, blending: THREE.NoBlending,
    vertexShader: 'void main(){\n#include <begin_vertex>\n#include <project_vertex>\n}',
    fragmentShader: `void main(){ float h = clamp((${ROOF.top.toFixed(1)} - gl_FragCoord.z * ${(ROOF.top + 6).toFixed(1)}) / ${ROOF.span.toFixed(1)}, 0., 1.) * 65535.; gl_FragColor = vec4(floor(h / 256.) / 255., mod(floor(h), 256.) / 255., 0., 1.); }` });
  scene.traverse(o => { if (!(o.isMesh || o.isPoints || o.isLine || o.isSprite)) { if (!o.visible) { kept.push([o, false]); o.visible = true; } return; }
    const m = [].concat(o.material)[0];
    kept.push([o, o.visible]);
    o.visible = !!o.isMesh && !o.userData.flies && !o.geometry.isInstancedBufferGeometry && !o.userData.sky && !!m && !m.transparent && !(m.alphaTest > 0); });
  const { background, environment } = scene, shadows = renderer.shadowMap.autoUpdate, clear = renderer.getClearColor(new THREE.Color()), alpha = renderer.getClearAlpha();
  Object.assign(scene, { overrideMaterial: plain, background: null, environment: null });
  renderer.shadowMap.autoUpdate = false;
  renderer.setClearColor(0, 1);
  renderer.setRenderTarget(target);
  renderer.render(scene, eye);
  over = new Uint8Array(size * size * 4);
  renderer.readRenderTargetPixels(target, 0, 0, size, size, over);
  renderer.setRenderTarget(null);
  renderer.setClearColor(clear, alpha);
  renderer.shadowMap.autoUpdate = shadows;
  Object.assign(scene, { overrideMaterial: null, background, environment });
  for (const [o, seen] of kept) o.visible = seen;
  target.dispose();
  plain.dispose();
  layRoofs();
}
/** For tools/mirrors.js: the heights as they were looked up. */
export const roofsNow = () => over;
/** The same, looked up beforehand: on a phone it would mean sending the whole valley to the graphics chip at once. Red and green hold the height. */
export function openRoofs({ data, width }) {
  if (width !== ROOF.size) return false;
  over = new Uint8Array(data.buffer);
  layRoofs();
  return true;
}
function layRoofs() {
  const size = ROOF.size;
  const half = new Uint16Array(size * size);
  for (let i = 0; i < half.length; i++) half[i] = THREE.DataUtils.toHalfFloat((over[i * 4] * 256 + over[i * 4 + 1]) / 65535 * ROOF.span);
  const map = new THREE.DataTexture(half, size, size, THREE.RedFormat, THREE.HalfFloatType);
  map.needsUpdate = true;
  roofs.value = map;
}

const uniforms = () => ({ uTime: time, uAt: feet, uWeather: weather, uRoof: roofs, uHue: mistHue, uLight: cloudLight, uHour: hour });
const seedsFor = (count, seed) => { const rnd = random(seed), a = new Float32Array(count * 4); for (let i = 0; i < a.length; i++) a[i] = rnd(); return new THREE.InstancedBufferAttribute(a, 4); };
const quad = (count, seed) => {
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, -1, 1, 0, 1, 1, 0], 3));
  g.setIndex([0, 1, 2, 2, 1, 3]);
  g.setAttribute('seed', seedsFor(count, seed));
  g.instanceCount = count;
  return g;
};
const HEAD = `attribute vec4 seed; uniform float uTime; uniform vec3 uAt; uniform vec4 uWeather; uniform vec3 uHour; ${ROOF.glsl}`;

/** Falling drops; and the slow heavy ones that still let go of the leaves when the rain itself is over. */
function drops(scene, count) {
  const mesh = new THREE.Mesh(quad(count, 71), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: uniforms(),
    vertexShader: `${HEAD} varying vec2 vQ; varying float vA;
      void main(){ float drip = step(.86, seed.w), much = drip > .5 ? max(uWeather.x, uWeather.z * .8) : uWeather.x;
        vec3 box = vec3(24., 15., 24.); float quick = drip > .5 ? 7. + seed.x * 2. : 12. + seed.w * 5.;
        vec3 p = seed.xyz * box; p.y -= uTime * quick; p.xz += vec2(.07, .04) * (p.y - floor(p.y / box.y) * box.y);
        p = mod(p - uAt, box) - box * vec3(.5, .22, .5) + uAt;
        float off = distance(p, cameraPosition), k = step(fract(seed.w * 37.), much) * smoothstep(12., 8., length(p.xz - uAt.xz)) * smoothstep(1.1, 2.8, off);
        if (p.y < roofAt(p.xz) || k <= 0.) { gl_Position = vec4(2., 2., 2., 1.); return; }
        vec3 fall = normalize(vec3(-.07, -1., -.04)), look = normalize(cameraPosition - p), side = normalize(cross(fall, look));
        float wide = (drip > .5 ? .0075 : .0042) + off * .0007, tall = drip > .5 ? .1 : .34 + seed.x * .22;
        vQ = vec2(position.x, position.y); vA = k * (drip > .5 ? .62 : .3);
        gl_Position = projectionMatrix * viewMatrix * vec4(p + side * position.x * wide - fall * position.y * tall, 1.); }`,
    fragmentShader: `varying vec2 vQ; varying float vA; uniform vec3 uHue, uLight;
      void main(){ float a = (1. - vQ.x * vQ.x) * smoothstep(0., .12, vQ.y) * smoothstep(1., .3, vQ.y); gl_FragColor = vec4(uHue * .8 + uLight * .5 + .06, a * vA); }` }));
  mesh.renderOrder = 4.6;
  return mesh;
}

/** Where drops strike: a small ring that opens, and a crown of tiny drops thrown up. */
function splashes(scene, count) {
  const g = quad(count, 72);
  g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, -1, 1, 0, -1, -1, 0, 1, 1, 0, 1, -1, 0, 0, 1, 0, 0, -1, 2, 0, 1, 2, 0], 3));
  g.setAttribute('up', new THREE.Float32BufferAttribute([0, 0, 0, 0, 1, 1, 1, 1], 1));
  g.setIndex([0, 2, 1, 1, 2, 3, 4, 5, 6, 6, 5, 7]);
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: uniforms(),
    vertexShader: `${HEAD} attribute float up; varying vec3 vQ; varying float vLife, vA, vWet; float h(float n){ return fract(sin(n * 91.7) * 4375.5); }
      void main(){ float t = uTime * (2.1 + seed.w) + seed.x * 30., n = floor(t); vLife = t - n; vec2 box = vec2(18.);
        vec2 at = vec2(h(n + seed.x * 71.), h(n * 1.7 + seed.y * 53.)) * box; at = mod(at - uAt.xz, box) - box * .5 + uAt.xz; float y = roofAt(at);
        float k = step(fract(seed.z * 13.), uWeather.x) * smoothstep(9., 5., length(at - uAt.xz)) * step(abs(y - uAt.y), 7.); bool river = y < .03;
        if (k <= 0.) { gl_Position = vec4(2., 2., 2., 1.); return; }
        vec3 p = vec3(at.x, y + .012, at.y); float size = river ? .05 + .2 * vLife : .035 + .06 * vLife + .02 * seed.w; vWet = river ? 1. : 0.; vQ = vec3(position.x, up > .5 ? position.y : position.z, up); vA = k;
        if (up > .5) { vec3 look = normalize(cameraPosition - p), side = normalize(cross(vec3(0., 1., 0.), look)); p += side * position.x * .055 + vec3(0., position.y * .045, 0.); }
        else p += position * size;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
    fragmentShader: `varying vec3 vQ; varying float vLife, vA, vWet; uniform vec3 uHue, uLight;
      void main(){ float a;
        if (vQ.z > .5) { a = 0.; for (int i = 0; i < 4; i++) { float k = float(i) - 1.5; vec2 c = vec2(k * .42 * (.4 + vLife), (1. - abs(k) * .25) * 5.2 * vLife * (1. - vLife)); a += smoothstep(.2, .08, length(vQ.xy - c)); } a *= smoothstep(1., .7, vLife) * mix(.42, .22, vWet); }
        else { float d = length(vQ.xy); a = smoothstep(mix(.35, .78, vWet), mix(.85, .9, vWet), d) * smoothstep(1., mix(.75, .9, vWet), d) * (1. - vLife) * mix(.11, .2, vWet); }
        if (a <= .01) discard; gl_FragColor = vec4(uHue * .8 + uLight * .5 + .06, min(a, 1.) * vA); }` }));
  mesh.renderOrder = 4.5;
  return mesh;
}

/** Seeds on silk, each with a spark in it, that take their time to come down. */
function seedfall(scene, count) {
  const g = quad(count, 73);
  g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0], 3));
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: uniforms(),
    vertexShader: `${HEAD} varying vec2 vQ; varying float vA, vSeed, vNear;
      void main(){ float t = uTime * .5 + seed.w * 60.; vec3 box = vec3(36., 14., 36.), p = seed.xyz * box;
        p += vec3(uTime * .28 + sin(t * .7) * 1.1 + sin(t * 1.9) * .25, -uTime * (.34 + seed.w * .3) + sin(t * 1.3) * .18, uTime * .16 + cos(t * .6) * 1.1);
        p = mod(p - uAt, box) - box * vec3(.5, .2, .5) + uAt;
        float over = p.y - roofAt(p.xz), off = distance(p, cameraPosition), k = smoothstep(fract(seed.w * 29.), fract(seed.w * 29.) + .15, uWeather.w * 1.15) * smoothstep(18., 14., length(p.xz - uAt.xz)) * smoothstep(0., .25, over) * smoothstep(.7, 2.2, off);
        if (k <= 0.) { gl_Position = vec4(2., 2., 2., 1.); return; }
        float lean = sin(t * 1.4) * .45, size = .085 + seed.x * .05 + off * .0016; vec2 q = mat2(cos(lean), sin(lean), -sin(lean), cos(lean)) * position.xy * size;
        vec4 mv = viewMatrix * vec4(p, 1.); mv.xy += q; vQ = position.xy; vSeed = seed.w; vA = k * exp(-off * .02); vNear = smoothstep(9., 3., off);
        gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `varying vec2 vQ; varying float vA, vSeed, vNear; uniform float uTime; uniform vec3 uHour, uLight;
      void main(){ vec2 q = vQ - vec2(0., -.5); float d = length(vQ - vec2(0., -.52)), a = atan(q.x, q.y), r = length(q);
        float spokes = pow(abs(cos(a * 5.5)), 18.) * smoothstep(1.35, 1.2, r) * smoothstep(1.15, .95, abs(a)) * smoothstep(.1, .3, r), rim = smoothstep(.11, .02, abs(r - 1.22)) * smoothstep(1.2, 1., abs(a)), silk = (spokes * .55 + rim * .8) * mix(.35, 1., vNear);
        float beat = .75 + .25 * sin(uTime * 1.7 + vSeed * 70.), core = smoothstep(.17, .06, d), halo = exp(-d * d * 7.) * .5;
        vec3 gold = mix(vec3(1.5, .95, .35), vec3(.55, 1.35, 1.05), step(.62, fract(vSeed * 11.))); float glow = mix(.5, 1.15, uHour.x);
        gl_FragColor = vec4((uLight * .75 + .1) * silk + gold * (core * 1.5 + halo * glow * .8) * beat, silk * .5 + core * .7) * vA; }` }));
  mesh.renderOrder = 4.7;
  return mesh;
}

/** A bow over the pool below the great fall, whenever the sun meets spray; and brightest just after rain. */
/** Raised while the Lacewing passes the falls: her spray bends the light too. */
export const bow = { value: 0 };
function rainbow(scene) {
  const f = FALLS[0], much = { value: 0 }, mesh = new THREE.Mesh(new THREE.RingGeometry(15.5, 21.5, 90, 1, -0.06, Math.PI + 0.12), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uMuch: much },
    vertexShader: 'varying vec2 vP; varying float vFar; void main(){ vP = position.xy; vec4 e = modelViewMatrix * vec4(position, 1.); vFar = length(e.xyz); gl_Position = projectionMatrix * e; }',
    fragmentShader: `varying vec2 vP; varying float vFar; uniform float uMuch; void main(){ float r = (length(vP) - 16.) / 4.6; vec3 c = vec3(smoothstep(.45, .9, r) + .35 * smoothstep(.2, 0., r), smoothstep(.2, .5, r) * smoothstep(.95, .62, r), smoothstep(.02, .22, r) * smoothstep(.6, .3, r));
      float soft = smoothstep(-.1, .25, r) * smoothstep(1.1, .8, r), up = clamp(vP.y / 15., 0., 1.);
      gl_FragColor = vec4(c * soft * uMuch * mix(.35, 1., up) * smoothstep(12., 30., vFar), 1.); }` })); // nobody ever comes near a rainbow
  mesh.position.set(f.x + f.dx * 17, 0.4, f.z + f.dz * 17);
  mesh.rotation.y = Math.atan2(f.dx, f.dz);
  mesh.scale.set(1, 0.92, 1);
  mesh.renderOrder = 4.4;
  mesh.updateMatrixWorld();
  mesh.matrixAutoUpdate = false;
  return { mesh, show(after) { const h = hour.value, day = 1 - h.x * (1 - Math.abs(h.z)); much.value = Math.max(day * 0.17 * after * (1 - 0.8 * weather.value.x), bow.value * mix(0.075, 0.2, day)); mesh.visible = much.value > 0.004; } };
}

/** Everything that falls. Returns what keeps it going. */
export function addWeather(scene, quality) {
  const fine = quality.town === 1, rain = drops(scene, fine ? 2600 : 1100), splash = splashes(scene, fine ? 560 : 220), seeds = seedfall(scene, fine ? 900 : 380), bow = rainbow(scene);
  for (const m of [rain, splash, seeds]) { m.frustumCulled = m.matrixAutoUpdate = false; }
  for (const m of [rain, splash, seeds, bow.mesh]) { m.userData.unmirrored = true; m.userData.weather = true; scene.add(m); }
  /** `under`: inside the mountain or a hollow, where no weather reaches. */
  return (now, under) => {
    const w = weather.value;
    rain.visible = !under && Math.max(w.x, w.z) > 0.01;
    splash.visible = !under && w.x > 0.01;
    seeds.visible = !under && w.w > 0.01;
    bow.show(clamp(w.z * 1.4) * (1 - w.x));
  };
}
