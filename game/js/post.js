// The camera's finish: bloom, shafts from the sun, filmic colour, teal shade and warm light.
import * as THREE from 'three';
import { SUN, dusk, hour, weather } from './shading.js';
import { HEIGHT_GLSL, ground } from './terrain.js';

const quad = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const pass = (fragmentShader, uniforms) => new THREE.ShaderMaterial({
  vertexShader: quad, fragmentShader, uniforms, depthTest: false, depthWrite: false, toneMapped: false, fog: false,
});

export function createPost(renderer, { samples, steps, sun, seen, high }) {
  const LEVELS = 5, target = (w, h, extra) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false, ...extra });
  const frame = target(4, 4, { depthBuffer: true, samples }), shade = target(4, 4, { type: THREE.UnsignedByteType }), down = [], up = [], ray = target(4, 4), rays = target(4, 4);
  frame.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
  for (let i = 0; i < LEVELS; i++) {
    down.push(target(4, 4));
    up.push(target(4, 4));
  }
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), scene = new THREE.Scene();
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  plate.frustumCulled = false;
  scene.add(plate);

  const shrink = pass(/* glsl */`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float first;
    vec3 s(vec2 o){ vec3 c = texture2D(t, vUv + o * px).rgb; c = all(lessThan(c, vec3(1e3))) ? min(c, vec3(24.)) : vec3(0.); // one broken dot must not become a flash
      if (first > .5) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(.75, 2.2, l) ; } return c; }
    void main(){ gl_FragColor = vec4(s(vec2(0.)) * .25 + (s(vec2(1.,1.)) + s(vec2(-1.,1.)) + s(vec2(1.,-1.)) + s(vec2(-1.,-1.))) * .125
      + (s(vec2(2.,0.)) + s(vec2(-2.,0.)) + s(vec2(0.,2.)) + s(vec2(0.,-2.))) * .0625, 1.); }`,
  { t: { value: null }, px: { value: new THREE.Vector2() }, first: { value: 0 } });
  const widen = pass(/* glsl */`varying vec2 vUv; uniform sampler2D t, base; uniform vec2 px;
    vec3 s(float x, float y){ return texture2D(t, vUv + vec2(x, y) * px).rgb; }
    void main(){ vec3 c = s(0.,0.) * 4. + (s(1.,0.) + s(-1.,0.) + s(0.,1.) + s(0.,-1.)) * 2. + s(1.,1.) + s(-1.,1.) + s(1.,-1.) + s(-1.,-1.);
      gl_FragColor = vec4(texture2D(base, vUv).rgb + c / 16. * .82, 1.); }`,
  { t: { value: null }, base: { value: null }, px: { value: new THREE.Vector2() } });
  // Sunbeams: walk along each line of sight and ask the valley's shadow picture where the sun gets through.
  const beam = pass(/* glsl */`varying vec2 vUv; uniform highp sampler2D depth; uniform highp sampler2DShadow shade; uniform mat4 toShade; uniform mat3 turn; uniform vec3 eye, sun; uniform vec2 span, clip; uniform float power, seed, uDusk; uniform vec3 uHour; uniform vec4 uWeather; ${HEIGHT_GLSL}
    bool behindHill(vec3 p){ vec3 a = p + sun * 16., b = p + sun * 42.; return (max(abs(a.x), abs(a.z)) < 199. && landHeight(a.xz) > a.y) || (max(abs(b.x), abs(b.z)) < 199. && landHeight(b.xz) > b.y); }
    void main(){ float z = texture2D(depth, vUv).r * 2. - 1., far = 2. * clip.x * clip.y / (clip.y + clip.x - z * (clip.y - clip.x));
      vec3 ray = vec3((vUv * 2. - 1.) * span, -1.); float run = length(ray); vec3 dir = turn * (ray / run);
      float end = min(far * run, 130.), sum = 0., jump = fract(52.9829189 * fract(dot(gl_FragCoord.xy + seed, vec2(.06711056, .00583715))));
      for (int i = 0; i < STEPS; i++) { float s = (float(i) + jump) / float(STEPS), t = end * s * s, wide = end * 2. * s / float(STEPS);
        vec3 p = eye + dir * t; vec3 q = (toShade * vec4(p, 1.)).xyz;
        float lit = any(greaterThan(abs(q - .5), vec3(.499))) ? .5 : texture(shade, q);
        if (lit > 0. && behindHill(p)) lit = 0.;
        sum += lit * wide * (.4 + .6 * exp(-max(p.y - 4., 0.) * .04)) * exp(-t * .008); }
      float c = max(dot(dir, sun), 0.);
      float low = abs(uHour.z);
      gl_FragColor = vec4(mix(mix(mix(vec3(1.04, .88, .6), vec3(1.25, .5, .2), uDusk), vec3(.2, .42, .72), uHour.y), uHour.z > 0. ? vec3(1.5, .68, .24) : vec3(1.4, .8, .58), low) * (1. + low * .8) * sum * (mix(.00018, .0002, uDusk) + mix(.0004, .0006, uDusk) * c * c + mix(.0036, .0038, uDusk) * pow(c, 7.)) * power * (1. - .92 * uWeather.x) * (1. + uWeather.y * 1.2 + uWeather.z * .7), 1.); }`.replaceAll('STEPS', String(steps)),
  { uHeights: ground.heights, depth: { value: null }, shade: { value: null }, toShade: { value: new THREE.Matrix4() }, turn: { value: new THREE.Matrix3() }, eye: { value: new THREE.Vector3() }, sun: { value: SUN },
    span: { value: new THREE.Vector2() }, clip: { value: new THREE.Vector2() }, uDusk: dusk, uHour: hour, uWeather: weather, power: { value: 1 }, seed: { value: 0 } });
  // What the water will mirror in the next picture.
  const keep = pass(/* glsl */`varying vec2 vUv; uniform sampler2D t; uniform highp sampler2D depth; uniform vec2 clip;
    void main(){ ivec2 at = ivec2(gl_FragCoord.xy) * 2, end = textureSize(depth, 0) - 1; // of the four dots it stands for the nearest, so that thin things do not come and go
      float z = min(min(texelFetch(depth, min(at, end), 0).r, texelFetch(depth, min(at + ivec2(1, 0), end), 0).r), min(texelFetch(depth, min(at + ivec2(0, 1), end), 0).r, texelFetch(depth, min(at + 1, end), 0).r)) * 2. - 1.; vec3 c = texture2D(t, vUv).rgb; c = all(lessThan(c, vec3(1e3))) ? clamp(c, vec3(0.), vec3(12.)) : vec3(0.);
      gl_FragColor = vec4(c, 2. * clip.x * clip.y / (clip.y + clip.x - z * (clip.y - clip.x))); }`,
  { t: { value: null }, depth: { value: null }, clip: { value: new THREE.Vector2() } }), last = target(4, 4);
  const melt = pass(/* glsl */`varying vec2 vUv; uniform sampler2D t; uniform vec2 px;
    void main(){ vec3 c = vec3(0.); float w = 0.; for (int i = -2; i <= 2; i++) for (int j = -2; j <= 2; j++) { float k = exp(-float(i * i + j * j) * .3); c += texture2D(t, vUv + vec2(i, j) * px).rgb * k; w += k; } gl_FragColor = vec4(c / w, 1.); }`,
  { t: { value: null }, px: { value: new THREE.Vector2() } });
  // Soft shadow in nooks and where things touch: how much of the sky each spot can see, from the depth picture.
  const nook = pass(/* glsl */`varying vec2 vUv; uniform highp sampler2D depth; uniform vec2 span, clip; uniform vec3 head;
    float far(vec2 uv){ float z = texture2D(depth, uv).r * 2. - 1.; return 2. * clip.x * clip.y / (clip.y + clip.x - z * (clip.y - clip.x)); }
    vec3 at(vec2 uv){ vec2 dots = vec2(textureSize(depth, 0)); uv = (floor(uv * dots + .25) + .5) / dots; // the middle of a dot: on the line between two it would waver, and stripe flat walls
      float d = far(uv); return vec3((uv * 2. - 1.) * span * d, d); }
    void main(){ vec3 p = at(vUv);
      if (p.z > 60.) { gl_FragColor = vec4(1.); return; }
      // The lie of the surface, taken on whichever side is the same surface: thin layers, such as hair, have a step at every edge.
      vec2 px = 1. / vec2(textureSize(depth, 0)); vec3 r1 = at(vUv + vec2(px.x, 0.)) - p, r2 = p - at(vUv - vec2(px.x, 0.)), u1 = at(vUv + vec2(0., px.y)) - p, u2 = p - at(vUv - vec2(0., px.y));
      vec3 n = normalize(cross(abs(r1.z) < abs(r2.z) ? r1 : r2, abs(u1.z) < abs(u2.z) ? u1 : u2));
      if (n.z > 0.) n = -n;
      float reach = .75, turn = (mod(floor(gl_FragCoord.x), 3.) + 3. * mod(floor(gl_FragCoord.y), 3.)) * .6981, sum = 0.; // nine turns in a square, which the blur of nine evens out
      vec2 r = min(reach / (p.z * span), vec2(.16, .16 * span.x / span.y));
      for (int i = 0; i < 11; i++) { float k = (float(i) + .5) / 11., a = turn + float(i) * 2.39996;
        vec2 to = vUv + vec2(cos(a), sin(a)) * r * k; if (to != clamp(to, 0., 1.)) continue; // nothing is known beyond the picture's edge
        vec3 v = at(to) - p; float l = length(v);
        float over = dot(v, n); sum += max(over / max(l, 1e-3) - .12 - .004 * p.z, 0.) * smoothstep(.012, .05, over) * smoothstep(reach * 1.5, reach * .3, l); }
      float sure = smoothstep(.035, .16, abs(n.z)) * (1. - smoothstep(25., 60., p.z)); // between blades of grass there is no surface to shade
      sure *= smoothstep(.17, .3, length((p - head) * vec3(1., .8, 1.))); // nor between strands of her hair
      gl_FragColor = vec4(vec3(mix(1., clamp(1. - sum / 11. * 2.6, .24, 1.), sure)), 1.); }`,
  { depth: { value: null }, span: { value: new THREE.Vector2() }, clip: { value: new THREE.Vector2() }, head: { value: new THREE.Vector3() } });
  // How bright the picture is as a whole, taken slowly, the way an eye gets used to the dark of a hollow or the glare of a meadow.
  const meter = pass(/* glsl */`varying vec2 vUv; uniform sampler2D t, was; uniform float quick;
    void main(){ float sum = 0., all_ = 0.; for (int i = 0; i < 12; i++) for (int j = 0; j < 10; j++) { vec2 p = (vec2(i, j) + .5) / vec2(12., 10.), q = p - vec2(.5, .45); vec3 c = texture2D(t, p).rgb; c = all(lessThan(c, vec3(1e3))) ? clamp(c, vec3(0.), vec3(6.)) : vec3(0.);
        float w = exp(-dot(q, q) * 4.); sum += log2(dot(c, vec3(.2126, .7152, .0722)) + .004) * w; all_ += w; }
      float now = sum / all_, old = texture2D(was, vec2(.5)).r; gl_FragColor = vec4(old > -12. && old < 6. ? mix(old, now, quick) : now, 0., 0., 1.); }`,
  { t: { value: null }, was: { value: null }, quick: { value: 1 } }), eyes = [target(1, 1), target(1, 1)], stood = new THREE.Vector3(1e6, 0, 0);
  let looked = 0;
  const finish = pass(/* glsl */`varying vec2 vUv; uniform sampler2D t, glow, rays, nooks, eyeful; uniform vec2 dot2; uniform float aspect, fade, seed, mood, beams, uDusk, lens, uEven, uDeep, uBody; uniform vec3 uHour;
    vec3 tame(vec2 at){ vec3 c = clamp(texture2D(t, at).rgb, vec3(0.), vec3(40.)); return c / (1. + c); }
    vec3 film(vec3 x){ // ACES, fitted by Stephen Hill
      const mat3 a = mat3(.59719,.076,.0284, .35458,.90834,.13383, .04823,.01566,.83777);
      const mat3 b = mat3(1.60475,-.10208,-.00327, -.53108,1.10813,-.07276, -.07367,-.00605,1.07602);
      x = a * x; x = (x * (x + .0245786) - .000090537) / (x * (.983729 * x + .432951) + .238081); return clamp(b * x, 0., 1.); }
    void main(){
      vec3 c = max(texture2D(t, vUv).rgb, vec3(0.));
      { // crisper: what differs from its neighbours a little more so, never past the brightest or darkest of them
        vec2 px = 1. / vec2(textureSize(t, 0)); vec3 n = tame(vUv + vec2(0., px.y)), s = tame(vUv - vec2(0., px.y)), e = tame(vUv + vec2(px.x, 0.)), w = tame(vUv - vec2(px.x, 0.)), m = c / (1. + c);
        vec3 low = min(m, min(min(n, s), min(e, w))), high = max(m, max(max(n, s), max(e, w)));
        const vec3 seen_ = vec3(.3, .59, .11); float step_ = dot(high - low, seen_), top_ = dot(high, seen_);
        m = clamp(m + (m - (n + s + e + w) * .25) * mix(.55, .3, mood), low, high);
        if (step_ > max(.07, .3 * top_)) { // a hard edge: its stairs are smoothed along the way it runs
          float a_ = dot(tame(vUv + vec2(-px.x, px.y)), seen_), b_ = dot(tame(vUv + px), seen_), c_ = dot(tame(vUv - px), seen_), d_ = dot(tame(vUv + vec2(px.x, -px.y)), seen_);
          vec2 way = vec2(c_ + d_ - a_ - b_, a_ + c_ - b_ - d_); way = clamp(way / (min(abs(way.x), abs(way.y)) + max((a_ + b_ + c_ + d_) * .03, .008)), -6., 6.) * px;
          vec3 near_ = (tame(vUv - way / 6.) + tame(vUv + way / 6.)) * .5, far_ = near_ * .5 + (tame(vUv - way * .5) + tame(vUv + way * .5)) * .25; float f_ = dot(far_, seen_);
          float lo_ = min(dot(low, seen_), min(min(a_, b_), min(c_, d_))), hi_ = max(top_, max(max(a_, b_), max(c_, d_)));
          m = mix(m, f_ < lo_ || f_ > hi_ ? near_ : far_, uEven); }
        c = m / max(1. - m, vec3(.02)); }
      if (dot2.x > 0.) { float open = 0.; for (int i = 0; i < 9; i++) open += texture2D(nooks, vUv + vec2(float(i % 3) - 1., float(i / 3) - 1.) * dot2).r;
        float leafy = smoothstep(mix(1.02, .96, uDusk), mix(1.3, 1.1, uDusk), c.g / max(max(c.r, c.b), 1e-3)); // blades and leaves are shaded where they grow
        c *= mix(vec3(open / 9.), vec3(1.), max(.35 * smoothstep(.6, 1.6, max(c.r, c.g)), .72 * leafy)) + (1. - open / 9.) * c * vec3(.03, .07, .08); }
      float late = uDusk * (1. - mood);
      c += texture2D(glow, vUv).rgb * mix(.16, .2, late);
      c += texture2D(rays, vUv).rgb * beams;
      { float usual = mix(mix(mix(-2.95, -3.72, uDusk), -3.95, uHour.y), -3.2, abs(uHour.z)), off = usual - texture2D(eyeful, vec2(.5)).r; c *= mix(exp2(clamp(off * .34, -.32, .62)), 1., lens); }
      vec2 p = (vUv - .5) * vec2(min(aspect, 1.3), 1.);
      c *= mix(1., .5, smoothstep(.35, 1.05, length(p) * 1.25));
      { float top = max(c.r, max(c.g, c.b)), over = max(top - .5, 0.); // sunlit wood, cloth and leaves keep their colour and grain instead of burning out
        c *= mix((top - over + over / (1. + over * .5)) / max(top, 1e-4), 1., lens); }
      c = film(c * mix(mix(1.86, 1.85, uDusk), mix(mix(1.58, 1.85, uDusk), 1.48, mood), lens));
      c = max(c - uDeep * late, 0.) / (1. - uDeep * late); c = mix(c, c * c * (3. - 2. * c), (.4 + uBody * late) * (1. - mood) * (1. - .75 * (1. - lens) * smoothstep(.45, .9, max(c.r, max(c.g, c.b))))); // a little more body by day; portraits keep their softness
      float l = dot(c, vec3(.2126, .7152, .0722));
      c = mix(c, c * vec3(.93, 1.0, 1.05) + vec3(.002, .006, .011), (1. - smoothstep(.0, .5, l)) * mix(.75, .12, mood));
      c = mix(c, c * vec3(.95, .99, 1.07) + vec3(.002, .005, .012), (1. - smoothstep(.0, .45, l)) * late * .7);
      c = mix(c, c * mix(vec3(1.05, 1.0, .92), vec3(1.01, 1., .99), mood), smoothstep(.4, .95, l) * .8);
      c = mix(vec3(l), c, mix(mix(1.16, 1.07, uDusk), mix(1.07, 1.17, mood), lens));
      c = mix(c * 12.92, 1.055 * pow(max(c, vec3(0.)), vec3(1. / 2.4)) - .055, step(.0031308, c));
      c += (fract(sin(dot(gl_FragCoord.xy + seed, vec2(12.9898, 78.233))) * 43758.5453) - .5) * .014;
      gl_FragColor = vec4(c * fade, 1.); }`,
  { t: { value: null }, glow: { value: null }, rays: { value: null }, nooks: { value: shade.texture }, dot2: { value: new THREE.Vector2() }, aspect: { value: 1 }, fade: { value: 0 }, lens: { value: 0 }, uEven: { value: 0.85 }, uDeep: { value: 0.007 }, uBody: { value: 0.07 }, seed: { value: 0 }, mood: { value: 0 }, beams: { value: 0 }, uDusk: { value: 0 }, uHour: hour, eyeful: { value: null } });

  // Portraits: the world behind her melts into discs of light, as through a fast lens.
  const lens = pass(/* glsl */`varying vec2 vUv; uniform sampler2D t; uniform float aspect, wide;
    void main(){ vec3 sum = vec3(0.); float total = 0., spin = fract(sin(dot(gl_FragCoord.xy, vec2(12.9, 78.2))) * 43758.5) * .5;
      for (int i = 0; i < 56; i++) { float r = sqrt((float(i) + .5) / 56.), a = float(i) * 2.39996 + spin;
        vec3 c = texture2D(t, vUv + vec2(cos(a) / aspect, sin(a)) * r * .026 * wide).rgb; c = all(lessThan(c, vec3(1e3))) ? min(c, vec3(9.)) : vec3(0.); // one broken dot must not become a disc
        float w = .25 + pow(max(c.r, max(c.g, c.b)), 2.) * 1.5; sum += c * w; total += w; }
      gl_FragColor = vec4(sum / total, 1.); }`, { t: { value: null }, aspect: { value: 1 }, wide: { value: 1 } });
  // For a close portrait the valley sinks into teal mist, lit from behind her, with a few warm lamps far off.
  const mist = pass(/* glsl */`varying vec2 vUv; uniform sampler2D t; uniform float aspect, mood; uniform vec2 head;
    float lamp(vec2 at, float r){ float d = length((vUv - at) * vec2(aspect, 1.)); return smoothstep(r, r * .72, d) * (.75 + .25 * smoothstep(r * .4, r * .9, d)); }
    void main(){ vec3 c = texture2D(t, vUv).rgb; vec2 p = (vUv - head) * vec2(aspect, 1.);
      vec2 q = p - vec2(.13, .25); float spot = exp(-dot(q, q) * 13.), cone = exp(-pow((q.x - .22 * min(q.y, 0.)) / (.13 - .55 * min(q.y, 0.)), 2.)) * exp(2.6 * min(q.y, 0.)), halo = exp(-dot(p, p) * 3.4), low = smoothstep(.62, 0., vUv.y);
      vec3 haze = vec3(.03, .055, .06) + vec3(.11, .178, .182) * halo + vec3(1.05, 1.32, 1.3) * spot + vec3(.13, .185, .185) * cone;
      haze *= 1. - .62 * low;
      vec3 lamps = vec3(1.7, .7, .2) * (lamp(head + vec2(-.36 / aspect, .13), .036) + .55 * lamp(head + vec2(-.29 / aspect, -.12), .021) + .5 * lamp(head + vec2(.37 / aspect, -.05), .026) + .3 * lamp(head + vec2(.3 / aspect, -.2), .017));
      gl_FragColor = vec4(mix(c, c * vec3(.16, .2, .2) + haze + lamps, mood), 1.); }`,
  { t: { value: null }, aspect: { value: 1 }, mood: { value: 0 }, head: { value: new THREE.Vector2(0.5, 0.6) } });
  const soft = [target(4, 4), target(4, 4)];

  function portrait(world, eye, wide, mood) {
    lens.uniforms.wide.value = wide;
    eye.layers.set(0);
    renderer.setRenderTarget(frame);
    renderer.render(world, eye);
    lens.uniforms.aspect.value = finish.uniforms.aspect.value;
    lens.uniforms.t.value = frame.texture;
    run(lens, soft[0]);
    lens.uniforms.t.value = soft[0].texture;
    run(lens, soft[1]);
    mist.uniforms.t.value = soft[1].texture;
    mist.uniforms.aspect.value = finish.uniforms.aspect.value;
    mist.uniforms.mood.value = mood.amount;
    v.copy(mood.head).project(eye);
    mist.uniforms.head.value.set(v.x * 0.5 + 0.5, v.y * 0.5 + 0.5);
    run(mist, frame);
    mood.light(mood.amount, wide);
    renderer.autoClear = renderer.shadowMap.autoUpdate = false;
    eye.layers.set(1);
    renderer.setRenderTarget(frame);
    renderer.clearDepth();
    renderer.render(world, eye);
    mood.light(0);
    renderer.autoClear = renderer.shadowMap.autoUpdate = true;
    eye.layers.enableAll();
  }

  const run = (material, to) => {
    plate.material = material;
    renderer.setRenderTarget(to);
    renderer.render(scene, camera);
  };
  const v = new THREE.Vector3();

  // Figures move their limbs, so nobody but the graphics card knows where all of them is, and they were drawn even behind one's back.
  // Here each gets a ball that surely holds it: round all of its bones, and an arm's length wider for hair and hems.
  const figures = [], put = [], where = new THREE.Vector3(), heart = new THREE.Vector3(), size = new THREE.Vector3(), balls = new Map(), FINE = { lashes: 25, brows: 25, teeth: 20, mouth: 20 };
  let counted = 0;
  function outline(world, eye) {
    if (counted-- <= 0) { counted = 90; figures.length = 0; world.traverse(o => { if (o.isSkinnedMesh && (!o.frustumCulled || o.userData.balled)) { o.userData.balled = true; figures.push(o); } }); }
    balls.clear();
    for (const o of figures) {
      const { bones } = o.skeleton, root = bones[0];
      let r = balls.get(root);
      heart.setFromMatrixPosition(root.matrixWorld);
      if (r === undefined) { r = 0; for (const b of bones) r = Math.max(r, heart.distanceToSquared(where.setFromMatrixPosition(b.matrixWorld))); balls.set(root, r = Math.sqrt(r)); }
      if (!o.boundingSphere) o.computeBoundingSphere();
      where.copy(o.boundingSphere.center).applyMatrix4(o.matrixWorld);
      size.setFromMatrixScale(o.matrixWorld);
      o.boundingSphere.radius = (r + 1.2 + where.distanceTo(heart)) / Math.max(1e-6, Math.min(size.x, size.y, size.z)); // its middle stays where it was: things one can see through are sorted by it
      o.frustumCulled = Number.isFinite(o.boundingSphere.radius);
      const far = heart.distanceTo(eye.position), kind = o.material.name;
      if (o.visible && far > (FINE[kind] || 1e9)) { o.visible = false; put.push(o, 'visible'); } // smaller than a dot from here
      if (o.castShadow && far > 14 && kind === 'hair') { o.castShadow = false; put.push(o, 'castShadow'); } // the head beneath it casts the same shade
    }
  }
  const back = () => { for (let i = 0; i < put.length; i += 2) put[i][put[i + 1]] = true; put.length = 0; };

  let nooks = false;
  return {
    fade: finish.uniforms.fade, even: finish.uniforms.uEven, deep: finish.uniforms.uDeep, body: finish.uniforms.uBody, eyes,
    /** Have the graphics card make its programs ready beforehand, for the very picture they will draw into: otherwise the first steps stutter. */
    prepare(what, eye, world = null) {
      const was = renderer.getRenderTarget();
      renderer.setRenderTarget(frame);
      const ready = renderer.compileAsync(what, eye, world).catch(() => {});
      renderer.setRenderTarget(was);
      return ready;
    },
    /** Contact shadows: the plainer setting goes without. */
    nooks(on) {
      if (on === nooks) return;
      nooks = on;
    },
    resize(w, h) {
      frame.setSize(w, h);
      for (let i = 0; i < LEVELS; i++) {
        const a = Math.max(2, w >> (i + 1)), b = Math.max(2, h >> (i + 1));
        down[i].setSize(a, b);
        up[i].setSize(a, b);
      }
      shade.setSize(Math.max(2, w >> 1), Math.max(2, h >> 1));
      last.setSize(Math.max(2, w >> 1), Math.max(2, h >> 1));
      seen.uLastOn.value = 0;
      soft.forEach(s => s.setSize(Math.max(2, w >> 1), Math.max(2, h >> 1)));
      for (const r of [ray, rays]) r.setSize(Math.max(2, w >> 2), Math.max(2, h >> 2));
      finish.uniforms.aspect.value = w / h;
    },
    render(world, eye, closeUp, mood) {
      if (closeUp > 0) portrait(world, eye, closeUp, mood); // 0 to 1: how far the lens is open
      else {
        world.updateMatrixWorld(); // now rather than while drawing, so that the balls below are of this moment
        outline(world, eye);
        world.matrixWorldAutoUpdate = false;
        renderer.setRenderTarget(frame);
        renderer.render(world, eye);
        world.matrixWorldAutoUpdate = true;
        back();
      }
      const dark = nooks && closeUp === 0;
      if (dark) {
        const tall = Math.tan(eye.fov * Math.PI / 360);
        nook.uniforms.depth.value = frame.depthTexture;
        nook.uniforms.span.value.set(tall * eye.aspect, tall);
        nook.uniforms.clip.value.set(eye.near, eye.far);
        nook.uniforms.head.value.copy(mood.head).setY(mood.head.y + 0.04).applyMatrix4(eye.matrixWorldInverse);
        nook.uniforms.head.value.z *= -1;
        run(nook, shade);
      }
      const low = closeUp === 0 && eye.position.y < high;
      if (low) {
        keep.uniforms.t.value = frame.texture;
        keep.uniforms.depth.value = frame.depthTexture;
        keep.uniforms.clip.value.set(eye.near, eye.far);
        run(keep, last);
        seen.uLast.value = last.texture;
        seen.uLastEye.value.multiplyMatrices(eye.projectionMatrix, eye.matrixWorldInverse);
      }
      seen.uLastOn.value = low ? 1 : 0;
      finish.uniforms.dot2.value.set(dark ? 1 / shade.width : 0, 1 / shade.height);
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
      const u = beam.uniforms, tall = Math.tan(eye.fov * Math.PI / 360);
      if (closeUp === 0 && sun.shadow.map) {
        u.depth.value = frame.depthTexture;
        u.shade.value = sun.shadow.map.depthTexture;
        u.toShade.value.copy(sun.shadow.matrix);
        u.turn.value.setFromMatrix4(eye.matrixWorld);
        u.eye.value.copy(eye.position);
        u.span.value.set(tall * eye.aspect, tall);
        u.clip.value.set(eye.near, eye.far);
        u.seed.value = Math.random() * 60;
        run(beam, ray);
        melt.uniforms.t.value = ray.texture;
        melt.uniforms.px.value.set(1 / ray.width, 1 / ray.height);
        run(melt, rays);
      }
      { const at = performance.now(), jump = stood.distanceTo(eye.position) > 14; // elsewhere all at once: no need to get used to it
        stood.copy(eye.position); eyes.reverse();
        meter.uniforms.t.value = frame.texture; meter.uniforms.was.value = eyes[1].texture; meter.uniforms.quick.value = jump ? 1 : 1 - Math.exp(-Math.min(at - looked, 200) / 900);
        looked = at; run(meter, eyes[0]); finish.uniforms.eyeful.value = eyes[0].texture; }
      finish.uniforms.uDusk.value = dusk.value * (1 - closeUp);
      finish.uniforms.lens.value = closeUp;
      finish.uniforms.beams.value = closeUp === 0 ? 1 : 0;
      finish.uniforms.t.value = frame.texture;
      finish.uniforms.glow.value = up[0].texture;
      finish.uniforms.rays.value = rays.texture;
      finish.uniforms.mood.value = closeUp > 0 ? mood.amount : 0;
      finish.uniforms.seed.value = Math.random() * 100;
      run(finish, null);
    },
  };
}
