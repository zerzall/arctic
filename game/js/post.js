// The camera's finish: bloom, shafts from the sun, filmic colour, teal shade and warm light.
import * as THREE from 'three';
import { SUN } from './shading.js';

const quad = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const pass = (fragmentShader, uniforms) => new THREE.ShaderMaterial({
  vertexShader: quad, fragmentShader, uniforms, depthTest: false, depthWrite: false, toneMapped: false, fog: false,
});

export function createPost(renderer, { samples, shafts }) {
  const LEVELS = 5, target = (w, h, extra) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false, ...extra });
  const frame = target(4, 4, { depthBuffer: true, samples }), down = [], up = [], ray = target(4, 4);
  for (let i = 0; i < LEVELS; i++) {
    down.push(target(4, 4));
    up.push(target(4, 4));
  }
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), scene = new THREE.Scene();
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  plate.frustumCulled = false;
  scene.add(plate);

  const shrink = pass(/* glsl */`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float first;
    vec3 s(vec2 o){ vec3 c = min(texture2D(t, vUv + o * px).rgb, vec3(24.));
      if (first > .5) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(.75, 2.2, l) ; } return c; }
    void main(){ gl_FragColor = vec4(s(vec2(0.)) * .25 + (s(vec2(1.,1.)) + s(vec2(-1.,1.)) + s(vec2(1.,-1.)) + s(vec2(-1.,-1.))) * .125
      + (s(vec2(2.,0.)) + s(vec2(-2.,0.)) + s(vec2(0.,2.)) + s(vec2(0.,-2.))) * .0625, 1.); }`,
  { t: { value: null }, px: { value: new THREE.Vector2() }, first: { value: 0 } });
  const widen = pass(/* glsl */`varying vec2 vUv; uniform sampler2D t, base; uniform vec2 px;
    vec3 s(float x, float y){ return texture2D(t, vUv + vec2(x, y) * px).rgb; }
    void main(){ vec3 c = s(0.,0.) * 4. + (s(1.,0.) + s(-1.,0.) + s(0.,1.) + s(0.,-1.)) * 2. + s(1.,1.) + s(-1.,1.) + s(1.,-1.) + s(-1.,-1.);
      gl_FragColor = vec4(texture2D(base, vUv).rgb + c / 16. * .82, 1.); }`,
  { t: { value: null }, base: { value: null }, px: { value: new THREE.Vector2() } });
  const beam = pass(/* glsl */`varying vec2 vUv; uniform sampler2D t; uniform vec2 sun; uniform float power;
    void main(){ vec2 step = (sun - vUv) / 22. * .85, p = vUv + step * fract(sin(dot(gl_FragCoord.xy, vec2(12.9, 78.2))) * 43758.5); vec3 c = vec3(0.); float w = 1.;
      for (int i = 0; i < 22; i++) { vec2 q = clamp(p, 0., 1.); c += min(texture2D(t, q).rgb, vec3(1.6)) * w * step2(q, p); w *= .93; p += step; }
      gl_FragColor = vec4(c / 22. * power, 1.); }`.replace('void main()', 'float step2(vec2 a, vec2 b){ return a == b ? 1. : 0.; }\n    void main()'),
  { t: { value: null }, sun: { value: new THREE.Vector2() }, power: { value: 0 } });
  const finish = pass(/* glsl */`varying vec2 vUv; uniform sampler2D t, glow, rays; uniform float aspect, fade, seed;
    vec3 film(vec3 x){ // ACES, fitted by Stephen Hill
      const mat3 a = mat3(.59719,.076,.0284, .35458,.90834,.13383, .04823,.01566,.83777);
      const mat3 b = mat3(1.60475,-.10208,-.00327, -.53108,1.10813,-.07276, -.07367,-.00605,1.07602);
      x = a * x; x = (x * (x + .0245786) - .000090537) / (x * (.983729 * x + .432951) + .238081); return clamp(b * x, 0., 1.); }
    void main(){
      vec3 c = texture2D(t, vUv).rgb;
      c += texture2D(glow, vUv).rgb * .16;
      c += texture2D(rays, vUv).rgb * vec3(1., .82, .58);
      vec2 p = (vUv - .5) * vec2(min(aspect, 1.3), 1.);
      c *= mix(1., .5, smoothstep(.35, 1.05, length(p) * 1.25));
      c = film(c * 1.34);
      float l = dot(c, vec3(.2126, .7152, .0722));
      c = mix(c, c * vec3(.86, 1.03, 1.05) + vec3(.0, .008, .011), (1. - smoothstep(.0, .5, l)) * .75);
      c = mix(c, c * vec3(1.05, 1.0, .92), smoothstep(.4, .95, l) * .8);
      c = mix(vec3(l), c, 1.07);
      c = mix(c * 12.92, 1.055 * pow(max(c, vec3(0.)), vec3(1. / 2.4)) - .055, step(.0031308, c));
      c += (fract(sin(dot(gl_FragCoord.xy + seed, vec2(12.9898, 78.233))) * 43758.5453) - .5) * .014;
      gl_FragColor = vec4(c * fade, 1.); }`,
  { t: { value: null }, glow: { value: null }, rays: { value: null }, aspect: { value: 1 }, fade: { value: 0 }, seed: { value: 0 } });

  // Portraits: the world behind her melts into discs of light, as through a fast lens.
  const lens = pass(/* glsl */`varying vec2 vUv; uniform sampler2D t; uniform float aspect, wide;
    void main(){ vec3 sum = vec3(0.); float all = 0., spin = fract(sin(dot(gl_FragCoord.xy, vec2(12.9, 78.2))) * 43758.5) * .5;
      for (int i = 0; i < 56; i++) { float r = sqrt((float(i) + .5) / 56.), a = float(i) * 2.39996 + spin;
        vec3 c = min(texture2D(t, vUv + vec2(cos(a) / aspect, sin(a)) * r * .026 * wide).rgb, vec3(9.));
        float w = .25 + pow(max(c.r, max(c.g, c.b)), 2.) * 1.5; sum += c * w; all += w; }
      gl_FragColor = vec4(sum / all, 1.); }`, { t: { value: null }, aspect: { value: 1 }, wide: { value: 1 } });
  const copy = pass('varying vec2 vUv; uniform sampler2D t; void main(){ gl_FragColor = vec4(texture2D(t, vUv).rgb, 1.); }', { t: { value: null } });
  const soft = [target(4, 4), target(4, 4)];

  function portrait(world, eye, wide) {
    lens.uniforms.wide.value = wide;
    eye.layers.set(0);
    renderer.setRenderTarget(frame);
    renderer.render(world, eye);
    lens.uniforms.aspect.value = finish.uniforms.aspect.value;
    lens.uniforms.t.value = frame.texture;
    run(lens, soft[0]);
    lens.uniforms.t.value = soft[0].texture;
    run(lens, soft[1]);
    copy.uniforms.t.value = soft[1].texture;
    run(copy, frame);
    renderer.autoClear = renderer.shadowMap.autoUpdate = false;
    eye.layers.set(1);
    renderer.setRenderTarget(frame);
    renderer.clearDepth();
    renderer.render(world, eye);
    renderer.autoClear = renderer.shadowMap.autoUpdate = true;
    eye.layers.enableAll();
  }

  const run = (material, to) => {
    plate.material = material;
    renderer.setRenderTarget(to);
    renderer.render(scene, camera);
  };
  const v = new THREE.Vector3(), ahead = new THREE.Vector3();

  return {
    fade: finish.uniforms.fade,
    resize(w, h) {
      frame.setSize(w, h);
      for (let i = 0; i < LEVELS; i++) {
        const a = Math.max(2, w >> (i + 1)), b = Math.max(2, h >> (i + 1));
        down[i].setSize(a, b);
        up[i].setSize(a, b);
      }
      soft.forEach(s => s.setSize(Math.max(2, w >> 1), Math.max(2, h >> 1)));
      ray.setSize(Math.max(2, w >> 2), Math.max(2, h >> 2));
      finish.uniforms.aspect.value = w / h;
    },
    render(world, eye, closeUp) {
      if (closeUp > 0) portrait(world, eye, closeUp); // 0 to 1: how far the lens is open
      else {
        renderer.setRenderTarget(frame);
        renderer.render(world, eye);
      }
      let from = frame;
      for (let i = 0; i < LEVELS; i++) {
        shrink.uniforms.t.value = from.texture;
        shrink.uniforms.px.value.set(1 / from.width, 1 / from.height);
        shrink.uniforms.first.value = i ? 0 : 1;
        run(shrink, down[i]);
        from = down[i];
      }
      for (let i = LEVELS - 2; i >= 0; i--) {
        const small = i === LEVELS - 2 ? down[LEVELS - 1] : up[i + 1];
        widen.uniforms.t.value = small.texture;
        widen.uniforms.base.value = down[i].texture;
        widen.uniforms.px.value.set(1 / small.width, 1 / small.height);
        run(widen, up[i]);
      }
      eye.getWorldDirection(ahead);
      const facing = ahead.dot(SUN);
      beam.uniforms.power.value = shafts ? Math.max(0, facing) ** 1.5 * 0.5 : 0;
      if (shafts && facing > 0.05) {
        v.copy(eye.position).addScaledVector(SUN, 500).project(eye);
        beam.uniforms.sun.value.set(v.x * 0.5 + 0.5, v.y * 0.5 + 0.5);
      }
      beam.uniforms.t.value = down[1].texture;
      run(beam, ray);
      finish.uniforms.t.value = frame.texture;
      finish.uniforms.glow.value = up[0].texture;
      finish.uniforms.rays.value = ray.texture;
      finish.uniforms.seed.value = Math.random() * 100;
      run(finish, null);
    },
  };
}
