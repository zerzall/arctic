// Starbough: a small valley on a ringed world. This file loads it, runs it and draws it.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from './unpack.js';
import { FALLS, PLACES, addSolid, buildLand, clamp, heightAt, mix, riverAt, roundRoots, slopeAt, smooth, solidsNear } from './world.js';
import { SUN, her as chest, hour, installHaze, lampPower, night, steps, time, weather } from './shading.js';
import { STOPS, createDay, sharesOf } from './hours.js';
import { bakeShade, farSun, installSun, layOpenings, paintLamps, townShade } from './light.js';
import { addSky } from './sky.js';
import { addForest, barkNear, inBark, lamps } from './forest.js';
import { addTerrain, paintGround } from './terrain.js';
import { addFallen, addGrass, addPlants, addSpores, eye, feet } from './plants.js';
import { addShore } from './shore.js';
import { cullScatter } from './scatter.js';
import { addFalling, addMist } from './air.js';
import { addWeather, bakeRoofs, createWeather, openRoofs, roofOver } from './weather.js';
import { addWater, dots, openAlbum, pictureMirrors, seen, turnMirrors, wading } from './water.js';
import { ISLE, LIGHT, NAUTILUS, offshore } from './isle.js';
import { addIsle } from './pearl.js';
import { createShuttle } from './shuttle.js';
import { createVoyage } from './voyage.js';
import { FINDS, addPlaces, crossesRail, footing, humming, layDeck } from './places.js';
import { addGliding } from './glide.js';
import { addMysteries, inRuin } from './mysteries.js';
import { RUIN, sunken } from './secrets.js';
import { DECK, LACE, LIFT, PATIO, RAIL, STEP, TREES, deckAt, houseAt, inHall, keepOut, layRamp, walled, inWashroom, keepWashroom, onCarpet } from './decks.js';
import { boxed, inWood, keepHollow, keepOffBoxes } from './hollows.js';
import { OLD, RISE, hollowGap, inMother } from './old.js';
import { addAncients } from './ancients.js';
import { addHalos } from './nook.js';
import { addRise, createRide } from './rise.js';
import { addLibrary } from './library.js';
import { addMother } from './mother.js';
import { addFungi } from './gloam.js';
import { addTown, setOut } from './town.js';
import { addWords } from './signs.js';
import { addMountain } from './mountain.js';
import { LEDGE, atRock, inRock } from './deep.js';
import { placeModel, roomLamps, showRooms } from './rooms.js';
import { FACES, addPeople } from './people.js';
import { addBirds } from './birds.js';
import { createLift } from './lift.js';
import { addBoats } from './boats.js';
import { addAnimals, loadAnimals } from './animals.js';
import { addNight } from './wake.js';
import { soak } from './heroine.js';
import { KNOWS, createJournal } from './journal.js';
import { createMoths } from './moths.js';
import { createAurelia, createElio, createLiv, createStroll, createTamsin } from './women.js';
import { aimLight } from './filmlight.js';
import { createControls } from './controls.js';
import { createAudio } from './audio.js';
import { createPost } from './post.js';
import { lighten, letPicturesGo, warmUp } from './phone.js';

const $ = id => document.getElementById(id);
const phone = matchMedia('(pointer: coarse)').matches;
const QUALITY = phone
  ? { mounds: 800, town: 0.7, people: 14, deep: 10, crowd: 46, cards: 5, sides: 28, giants: 125, shade: 2048, steps: 16, slim: 105, grass: 30000, grassReach: 17, meadow: 14000, meadowReach: 52, plants: 0.5, plantShadows: false, shadow: 1024, spread: 30, samples: 2, ratio: 1.5, top: 2.5, lights: 2, spores: 220 }
  : { mounds: 2500, town: 1, people: 20, deep: 14, crowd: 85, cards: 8, sides: 56, giants: 165, shade: 4096, steps: 28, slim: 190, grass: 84000, grassReach: 27, meadow: 60000, meadowReach: 85, plants: 1, plantShadows: true, shadow: 2048, spread: 36, samples: 4, ratio: 1.75, top: 2, lights: 4, spores: 500 };
const ASSETS = phone ? 'assets/phone/' : 'assets/'; // the phone's own copies have smaller pictures: see tools/phone_assets.py
/** If the browser closed the page the last time, because it held too much, this phone gets a plainer valley from then on. */
const LEAN = 1, plain = (() => {
  if (!phone) return false;
  try {
    const m = localStorage, was = m.getItem('starbough-open');
    if (was) m.setItem('starbough-plain', LEAN);
    m.setItem('starbough-open', '1');
    // Put aside or left on purpose: whatever closes it then is no sign of trouble.
    document.addEventListener('visibilitychange', () => { if (document.hidden) m.removeItem('starbough-open'); else m.setItem('starbough-open', '1'); });
    addEventListener('pagehide', () => m.removeItem('starbough-open'));
    return +m.getItem('starbough-plain') === LEAN;
  } catch { return false; }
})();
if (plain) Object.assign(QUALITY, { ratio: 1, top: 1.5, samples: 0, shade: 1024, crowd: 30, grass: 16000, meadow: 7000 });
const TEXTURES = ['bark', 'moss', 'litter', 'path', 'cliff', 'timber', 'weave', 'cloth'];
const MODELS = ['calathea_orbifolia_01', 'anthurium_botany_01', 'shrub_sorrel_01', 'weed_plant_02', 'shrub_04', 'rock_moss_set_01', 'dead_tree_trunk',
  'wicker_basket_01', 'wooden_crate_02', 'wooden_bucket_02', 'ceramic_vase_01', 'wooden_stool_01', 'round_wooden_table_01'];

const HOUSEHOLD = ['flower_gazania', 'flower_ursinia', 'flower_empodium', 'periwinkle_plant', 'tea_set_01', 'brass_pot_01', 'brass_vase_03', 'jug_01', 'wooden_bowl_02', 'wine_barrel_01', 'wooden_lantern_01', 'Ukulele_01', 'Rockingchair_01', 'painted_wooden_cabinet',
  'painted_wooden_chair_02', 'spinning_wheel_01', 'treasure_chest', 'chess_set', 'watering_can_metal_01', 'carved_wooden_elephant', 'throw_pillows_01', 'croissant', 'potted_plant_04', 'wooden_axe_02', 'vintage_suitcase']; // these come once the game is open

// -- loading ------------------------------------------------------------------------

const FRIENDS = ['Aurelia', 'Elio', 'Liv'];
/** Who was played last, by name. */
function chosen(name) {
  try { if (name) localStorage.setItem('starbough-who', name); return localStorage.getItem('starbough-who'); } catch { return null; } // some browsers keep nothing
}

function loadAll(onProgress) {
  const total = (TEXTURES.length * 2 + 4) * 0.35 + MODELS.length * 0.3 + 10;
  let done = 0, part = 0;
  const tick = weight => { done += weight; onProgress((done + part) / total); };
  const gltf = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder); // the models are packed by tools/pack.mjs
  // Plain image loading works in more places than fetching blobs.
  gltf.register(parser => { parser.textureLoader = new THREE.TextureLoader(); return { name: 'plain-images' }; });
  const images = new THREE.TextureLoader(), tex = {}, models = {};
  const texture = async (name, plain) => {
    const t = await images.loadAsync(`${ASSETS}textures/${name}.webp`);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = phone ? 4 : 8;
    if (!plain && !name.endsWith('_n')) t.colorSpace = THREE.SRGBColorSpace;
    tex[name] = t;
    tick(0.35);
  };
  const model = async name => {
    models[name] = await gltf.loadAsync(`${ASSETS}models/${name}.glb`);
    tick(0.3);
  };
  const body = name => gltf.loadAsync(`${ASSETS}people/${name}.glb`).catch(() => null); // the valley can do without one neighbour
  const her = gltf.loadAsync(`${ASSETS}heroine.glb`, e => {
    part = Math.min(9.5, e.loaded / 1.1e6);
    tick(0);
  }).then(g => { part = 0; tick(10); return g; });
  const thing = name => gltf.loadAsync(`${ASSETS}models/${name}.glb`).then(g => {
    if (name === 'tea_set_01') g.scene.traverse(o => { // it comes in two rows; set it out as for guests
      if (!o.isMesh) return;
      const p = o.position, back = p.z < 0, [x, z] = p.x < -0.2 ? [0, 0] : p.x < 0 ? [0.03, -0.21] : p.x < 0.3 ? [-0.23, 0.13] : [0.24, 0.12];
      p.set(x, p.y + (back ? 0 : 0.014), z);
    });
    return g;
  }).catch(() => null);
  const coming = {}; // Aurelia comes along later, unless it is she who is to be played; Elio and Liv only when they are chosen
  const album = phone ? openAlbum('assets/phone/mirrors.webp').catch(() => null) : null, heights = phone ? dots('assets/phone/roofs.webp').catch(() => null) : null;
  const file = { Aurelia: `${ASSETS}aurelia.glb`, Elio: `${ASSETS}elio.glb`, Liv: `${ASSETS}liv.glb` }, friend = name => coming[name] ||= gltf.loadAsync(file[name]).catch(() => coming[name] = null);
  if (FRIENDS.includes(chosen())) friend(chosen());
  return Promise.all([her, ...TEXTURES.flatMap(n => [texture(n), texture(`${n}_n`)]), texture('leaves'), texture('falls', true), texture('spray', true), texture('foam', true), phone ? null : texture('leaves_n'), ...MODELS.map(model)])
    .then(async ([heroine]) => ({ heroine, tex, models, body, thing, friend, album: await album, heights: await heights }));
}
const RUNWAY = Array.from({ length: 13 }, (_, k) => [k * 0.355, 4.15 + 0.25 * Math.sin(k * 1.1) + 0.95 * Math.exp(-(((k * 0.355 - 4.07) / 0.55) ** 2)) + 0.4 * Math.exp(-(((k * 0.355 - 0.93) / 0.4) ** 2))]); // where one of those not played walks on the landing deck, round the ship: directions from its middle, and how far out; well clear of its nose and its tail
const breathe = () => new Promise(r => { const on = () => setTimeout(r, 0); requestAnimationFrame(() => requestAnimationFrame(on)); setTimeout(r, 120); }); // let the loading bar draw: the words must tell what is being done now

// -- the game -----------------------------------------------------------------------------

async function start() {
  const canvas = $('view');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.info.autoReset = false;
  if (phone && !window.starboughTest) renderer.debug.checkShaderErrors = false; // asking takes long, for every single program
  canvas.addEventListener('webglcontextlost', e => {
    e.preventDefault();
    say('The picture stopped. Reload the page to carry on.', true);
  });

  const { heroine, tex, models, body, thing, friend, album, heights } = await loadAll(p => { $('bar').style.width = `${clamp(p) * 86}%`; });
  const herd = loadAnimals(); // they too come when they are ready
  herd.catch(() => {});
  const faces = (plain ? FACES.slice(0, 3) : FACES).map(name => [name, phone ? null : body(name)]); // the neighbours are fetched while the valley is made, and join when they come
  const stage = async (label, width) => { $('status').textContent = phone ? `${label} · ${Math.round(performance.now() / 1000)} s` : label; $('bar').style.width = `${width}%`; await breathe(); };

  installHaze();
  installSun(!phone);
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xffffff, 0, 0); // switches on the shared haze; its two numbers carry mist and rain
  await stage('Raising the valley', 88);
  buildLand();
  layDeck();
  layRamp();
  layOpenings();
  const day = createDay(), air = addSky(scene, renderer, day);
  await stage('Growing the trees', 91);
  const forest = addForest(scene, tex, QUALITY);
  await stage('Building the town', 93);
  const town = addTown(scene, tex, models, forest, QUALITY);
  await stage('Opening the old trees', 94);
  const ancients = addAncients(scene, tex, forest, QUALITY), library = addLibrary(scene, tex, forest, QUALITY), rise = addRise(scene, tex, forest, QUALITY);
  const mother = addMother(scene, tex, forest, QUALITY);
  const mountain = addMountain(scene, tex, forest, QUALITY);
  for (const name of MODELS) for (const [things, where] of placeModel(name, models[name])) where.add(things);
  await stage('Planting', 94);
  addHalos(scene);
  addWords(scene, QUALITY);
  const visit = addPlaces(scene, tex, QUALITY), mysteries = addMysteries(scene, tex, QUALITY);
  const boating = addBoats(scene, tex, QUALITY), gliding = addGliding(scene, QUALITY);
  addPlants(scene, models, QUALITY);
  addShore(scene, QUALITY);
  addFungi(scene, QUALITY);
  const awake = addNight(scene, QUALITY);
  paintGround((x, z) => {
    const s = PLACES.stones;
    return clamp((Math.hypot(x - s.x, z - s.z) - 2) / 3);
  });
  await stage('Filling the river', 96);
  addTerrain(scene, tex);
  const grass = addGrass(scene, { count: QUALITY.grass, reach: QUALITY.grassReach });
  const meadow = addGrass(scene, { count: QUALITY.meadow, reach: QUALITY.meadowReach, blades: 4, from: QUALITY.grassReach * 0.72, broad: 3.4 });
  const fallen = addFallen(scene, phone ? { count: 6000, reach: 11 } : { count: 26000, reach: 18 });
  addWater(scene, phone ? 13 : 26, { tex, rocks: models.rock_moss_set_01, fine: !phone });
  addSpores(scene, QUALITY.spores);
  addMist(scene, phone ? 45 : 90, seen);
  const falling = addFalling(scene, phone ? 60 : 170), sky = createWeather(), falls = addWeather(scene, QUALITY);
  addBirds(scene);

  const sun = new THREE.DirectionalLight(new THREE.Color(1, 0.82, 0.58), 5.6);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(QUALITY.shadow);
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.05;
  sun.shadow.radius = 2.2;
  Object.assign(sun.shadow.camera, { left: -QUALITY.spread, right: QUALITY.spread, top: QUALITY.spread, bottom: -QUALITY.spread, near: 1, far: 150 });
  const deep = farSun(QUALITY.shade); // the great trees' shade, drawn once below
  const fill = new THREE.HemisphereLight(0xa9cdd0, 0x5a5a34, 0.95);
  const coolBack = new THREE.Color(0.78, 1, 0.98), coolFill = new THREE.Color(0.9, 0.86, 0.82);
  const key = new THREE.SpotLight(0xffeee8, 0, 6, 0.7, 1, 1.2); // a soft light for portraits
  scene.add(sun, sun.target, deep, deep.target, fill, key, key.target); // the sun first: its light is the one the shader keeps

  // How she is lit for a close portrait: a cool light behind, a soft warm one in front.
  const HOURS = [ // by day, when the sun has just gone, at night by the light of the ringed giant, as the sun sets, and as it rises
    { sun: sun.color.clone(), sunPower: sun.intensity, fill: fill.color.clone(), ground: fill.groundColor.clone(), fillPower: fill.intensity, lamps: 0 },
    { sun: new THREE.Color(1, 0.52, 0.23), sunPower: 3, fill: new THREE.Color(0x86a6d0), ground: new THREE.Color(0x4a3f38), fillPower: 0.95, lamps: 38 },
    { sun: new THREE.Color(0.42, 0.64, 1), sunPower: 3, fill: new THREE.Color(0x7aa6dd), ground: new THREE.Color(0x2c6062), fillPower: 0.9, lamps: 36 },
    { sun: new THREE.Color(1, 0.56, 0.22), sunPower: 6, fill: new THREE.Color(0xb7a6c8), ground: new THREE.Color(0x6a4a2c), fillPower: 1, lamps: 14 },
    { sun: new THREE.Color(1, 0.66, 0.46), sunPower: 5.2, fill: new THREE.Color(0xa9b6d6), ground: new THREE.Color(0x574a44), fillPower: 1, lamps: 16 }];
  const now = { sun: new THREE.Color(), fill: new THREE.Color(), ground: new THREE.Color(), sunPower: 0, fillPower: 0, lamps: 0 }; // the blend of them that holds at this moment
  const STUDIO = { sun: new THREE.Color(1, 0.8, 0.57), sunPower: 4.6, fill: fill.color.clone(), ground: new THREE.Color(0x4a4a30), fillPower: 0.75, lamps: 0 }; // the title picture, the same at any hour
  let her = null; // the one who is played: see women.js
  const mood = {
    amount: 0,
    head: new THREE.Vector3(),
    /** k: how close the portrait is. own: how far she is still posing, as on the title page, where the hour must not colour her. */
    light(k, own = 0) {
      const lit = own > 0.5 ? STUDIO : now;
      sun.color.copy(lit.sun).lerp(coolBack, k);
      sun.intensity = mix(lit.sunPower, 5.2, k);
      her?.pale(k);
      // No tree stands between her and the light in a portrait, so she looks the same wherever it is taken: half way in, only she herself casts shade.
      sun.shadow.intensity = Math.abs(1 - 2 * k); deep.shadow.intensity = Math.max(0, 1 - 2 * k);
      const alone = k > 0.5;
      if (alone || mood.alone) {
        const wide = alone ? Math.min(4, QUALITY.spread) : QUALITY.spread;
        Object.assign(sun.shadow.camera, { left: -wide, right: wide, top: wide, bottom: -wide });
        sun.shadow.camera.updateProjectionMatrix();
        sun.shadow.normalBias = alone ? 0.006 : 0.05;
        sun.shadow.needsUpdate = true;
        if (alone) renderer.shadowMap.needsUpdate = true;
        mood.alone = alone;
      }
      fill.color.copy(lit.fill).lerp(coolFill, k);
      fill.intensity = mix(lit.fillPower, her?.lamp.fill ?? 0.5, k);
      fill.groundColor.copy(lit.ground).lerp(STUDIO.ground, k);
      lampPower.value = lit.lamps * (1 - k);
      scene.environment = Math.max(k, own) > 0.5 ? air.day : air.now; // portraits look the same at any hour
      scene.environmentIntensity = mix(own > 0.5 ? air.power : mood.air, air.power * (her?.lamp.air ?? 0.42), k);
      for (const l of mood.lamps) { // lanterns near by must not colour her face
        if (k > 0 && l.userData.kept === undefined) { l.userData.kept = l.intensity; l.intensity *= 1 - k; }
        else if (k === 0 && l.userData.kept !== undefined) { l.intensity = l.userData.kept; l.userData.kept = undefined; }
      }
    },
    lamps: [],
    air: air.power,
  };

  await stage('Letting the light in', 97);
  if (phone) lighten(scene);
  deep.updateMatrixWorld();
  sun.shadow.camera.updateProjectionMatrix();
  bakeShade(renderer, scene, deep, [sun, deep, fill, key], townShade());
  if (!heights || !openRoofs(heights)) bakeRoofs(renderer, scene);
  paintLamps(lamps);
  lamps.push(...roomLamps); // these light only who stands under them
  let overcast = 0; // how much of the clouds has been passed on
  const cloudy = new THREE.Color();
  /** Pass on how the light has changed: colours, lamps, and through the fog's colour the haze. */
  let atSea = false; // white sand throws the light back up
  function relight() {
    const { x, y, z } = hour.value, shares = sharesOf(hour.value);
    scene.fog.color.setRGB(x, y, z);
    for (const c of ['sun', 'fill', 'ground']) { now[c].setRGB(0, 0, 0); HOURS.forEach((h, i) => { now[c].r += h[c].r * shares[i]; now[c].g += h[c].g * shares[i]; now[c].b += h[c].b * shares[i]; }); }
    for (const c of ['sunPower', 'fillPower', 'lamps']) now[c] = HOURS.reduce((sum, h, i) => sum + h[c] * shares[i], 0);
    const { x: rain, y: mist } = weather.value, sum = now.sun.r * 0.3 + now.sun.g * 0.5 + now.sun.b * 0.2;
    now.sunPower *= sky.sun; // clouds before the sun, and lamps lit early under them
    now.sun.lerp(cloudy.setRGB(sum, sum * 1.04, sum * 1.06), rain * 0.7);
    now.fillPower *= 1 + 0.16 * mist - 0.06 * rain;
    now.lamps = Math.max(now.lamps, 15 * rain);
    if (atSea) { const k = 1 - y; now.fillPower *= 1 + 0.55 * k; now.ground.lerp(cloudy.setRGB(0.74 * now.sun.r, 0.6 * now.sun.g, 0.44 * now.sun.b), 0.8 * k); }
    mood.air = air.power * (1 - 0.2 * rain);
    overcast = rain + mist * 3;
    mood.light(0);
  }
  /** Go straight to a time of the day's round; 0 stands for noon and 1 for evening. */
  function setHour(t) { day.set(t === 0 ? 0.15 : t === 1 ? 0.475 : t); relight(); }
  pictureMirrors(renderer, scene, phone ? 128 : 256, cullScatter, setHour, album);
  setHour(1);

  scene.traverse(o => { if (o.isMesh && !o.renderOrder && o.material.alphaTest > 0 && !o.material.transparent) o.renderOrder = 0.5; }); // leaves after the solid things that hide many of them
  const crowd = addPeople(scene, tex, QUALITY), women = { Tamsin: createTamsin(heroine, scene) };
  her = women.Tamsin;
  scene.add(her.frame);
  her.play(true);
  if (phone) await stage('Waking the town', 97.5);
  for (const l of [sun, deep, fill, key]) l.layers.enable(1);
  scene.traverse(o => { if (o.isPointLight) { o.layers.enable(1); mood.lamps.push(o); } });

  const camera = new THREE.PerspectiveCamera(50, 1, 0.08, 900), post = createPost(renderer, { samples: QUALITY.samples, steps: QUALITY.steps, sun: deep, seen, high: phone ? 20 : 70 });
  camera.layers.enableAll();
  const audio = createAudio(), read = createControls(canvas, $('stick'), $('jump'));

  // -- state
  const awayFromSun = Math.atan2(-SUN.x, -SUN.z);
  const player = { at: new THREE.Vector3(TREES.pad.x - 4.6, TREES.pad.y, TREES.pad.z - 6), v: new THREE.Vector3(), yaw: awayFromSun, spin: 0, turn: 0, rise: 0, grounded: true, coyote: 0, tall: 1 };
  const look = { yaw: awayFromSun + Math.PI + 0.2, pitch: 0.1, far: 3.1, reach: 3.1 };
  const words = document.querySelector('#title h1') || document.body;
  const TAU = Math.PI * 2;
  let titled = true, framed = 1;
  let playing = false, closeUp = false, aside = 0.12, blend = 0, orbit = 0, fine = !phone;
  post.nooks(fine);

  const ride = createRide(player, look), lift = createLift(player, look);

  // -- the picture's size: lower on slower machines, and finer than it began where there is time to spare
  const size = { walk: 1, close: 1 }; // a portrait shows little and may be drawn sharper than the valley; each finds its own size
  const base = () => (closeUp ? Math.max(QUALITY.ratio, 2.4) : QUALITY.ratio);
  function resize() {
    const ratio = Math.min(devicePixelRatio || 1, base() * size[closeUp ? 'close' : 'walk']);
    const w = Math.max(2, Math.round(innerWidth * ratio)), h = Math.max(2, Math.round(innerHeight * ratio));
    renderer.setSize(w, h, false);
    post.resize(w, h);
    camera.aspect = innerWidth / innerHeight;
  }
  addEventListener('resize', resize);
  resize();
  const pace = { sum: 0, n: 0, skip: 0, beat: 16.7, calm: 0, patience: 3, tried: null, cut: null, most: { walk: 9, close: 9 } };
  function watchPace(ms) {
    if (ms > 200 || pace.skip-- > 0) return;
    pace.skip = 0;
    pace.sum += ms;
    if (++pace.n < (pace.tried ? 12 : 40)) return;
    const mean = pace.sum / pace.n, which = closeUp ? 'close' : 'walk', now = size[which], { tried, cut } = pace;
    pace.sum = pace.n = 0;
    pace.tried = pace.cut = null;
    let next = now;
    if (mean < 25) pace.beat = 16.7;
    if (tried?.which === which && mean > pace.beat * 1.12) { // finer was too much: go back, and ask again only much later
      next = pace.most[which] = tried.from;
      pace.patience = Math.min(240, pace.patience * 4);
    } else if (mean > Math.max(26, pace.beat * 1.5)) {
      const same = cut?.which === which && Math.abs(mean / cut.mean - 1) < 0.04 && mean > 31 && mean < 36;
      if (same && cut.times > 1) { // smaller pictures come no faster: the screen itself is slow, as when a phone saves its battery
        pace.beat = 33.4;
        next = cut.from;
      } else {
        next = now * 0.85;
        pace.cut = { which, mean, from: same ? cut.from : now, times: same ? cut.times + 1 : 1 };
        if (pace.most[which] > now) { pace.most[which] = now * 0.98; pace.patience = Math.max(12, pace.patience); }
      }
    } else if (mean < pace.beat * 1.06) {
      const top = Math.min(pace.calm < pace.patience ? pace.most[which] : 9, Math.max(1, (closeUp ? 3 : QUALITY.top) / base()), (devicePixelRatio || 1) / base());
      if (++pace.calm > 2) next = Math.max(now, Math.min(now * 1.12, top));
    } else pace.calm = 0;
    next = clamp(next, 0.5, 2);
    if (Math.abs(next - now) < 0.02) return;
    if (next > now) pace.tried = { which, from: now };
    pace.calm = 0;
    pace.skip = 5;
    size[which] = next;
    resize();
  }
  function setDetail(on) {
    fine = on;
    post.nooks(on);
    grass.userData.thin(on ? 1 : phone ? 0.75 : 0.4);
    meadow.userData.thin(on ? 1 : 0.6);
    QUALITY.ratio = on ? (phone ? 2 : 1.75) : (phone ? 1.25 : 1);
    QUALITY.top = on ? 2.5 : QUALITY.ratio;
    Object.assign(size, { walk: 1, close: 1 });
    Object.assign(pace, { skip: 60, calm: 0, patience: 3, tried: null, cut: null, most: { walk: 9, close: 9 } });
    resize();
  }

  // -- walking about
  let animals = null;
  const stroll = createStroll({ path: RUNWAY.map(([a, r]) => [TREES.pad.x + Math.cos(a) * r, TREES.pad.z + Math.sin(a) * r]), from: 7, ground: (x, z) => { const d = deckAt(x, z, TREES.pad.y + STEP); return d > -100 ? d : TREES.pad.y; } });
  const wish = new THREE.Vector3(), step = new THREE.Vector3();
  /** How far inside the edge of a deck this spot is, up to the width the railing takes. */
  const room = (x, z, y, floor) => {
    for (let inset = RAIL; inset > 0; inset -= 0.04) if (deckAt(x, z, y + STEP, inset) > floor) return inset;
    return 0;
  };
  function blocked(x, z) {
    const y = player.at.y, here = footing(player.at.x, player.at.z, y), f = footing(x, z, y);
    if (here.deck && y - here.y < 2) { // up in the town, railings on every side
      if (deckAt(x, z, y + 1.75) > y + STEP) return true; // no room to stand, as under the foot of a stair
      if (deckAt(x, z, y + STEP, RAIL) > here.y - 0.8) return false;
      if (f.deck && room(x, z, y, here.y - 0.8) > room(player.at.x, player.at.z, y, here.y - 0.8)) return false; // stepping in from the side
      return f.deck || Math.abs(f.y - here.y) > STEP; // except where the ramp meets the ground
    }
    if (atRock(x, y, z)) return true;
    if (deckAt(x, z, y + 1.8) > y + STEP) return true; // a deck at head or waist height
    if (f.wood) return false;
    if (f.y < -0.72) return f.y <= here.y; // out of the deep she can always wade
    if (offshore(x)) return Math.hypot(x - ISLE.x, z - ISLE.z) > 125 || (f.y > y + 0.02 && slopeAt(x, z) > 1.15);
    if (Math.max(Math.abs(x), Math.abs(z)) > 176) return true;
    if (f.y > 9 && f.y > player.at.y) return true; // the valley's walls are for looking at
    return f.y > player.at.y + 0.02 && slopeAt(x, z) > 1.05;
  }
  const sits = () => her.puppet.idles?.state.sit || 0;
  let quiet = 0, seat = false, seated = 0, stirring = false; // how long nobody has touched anything; whether she may sit down here
  /** Level, dry and with room for her knees. */
  function restful({ x, y, z }) {
    if (heightAt(x, z) < 0.05 && y < 0.3) return false;
    for (let i = 0; i < 12; i++) { const a = i * TAU / 6, r = i < 6 ? 0.35 : 0.7, u = x + Math.sin(a) * r, w = z + Math.cos(a) * r; if (Math.abs(footing(u, w, y + 0.3).y - y) > 0.03 || solidsNear(u, w, y).some(s => Math.hypot(u - s.x, w - s.z) < s.r + 0.05) || walled(u, y + 0.3, w, null)) return false; }
    return true;
  }
  function walk(dt, input) {
    const p = player, forward = look.yaw;
    if (voyage.step(dt, input, her.frame, flying) ) return 0;
    if (shuttle.step(dt, input, soaring)) return shuttle.stride;
    if (gliding.step(dt, input, player, look, { say: playing ? say : null, sound: audio.air })) return 0;
    if (animals?.carry(dt, input, player, look, { say: playing ? say : null, call: audio.call, tread: audio.tread })) return 0;
    if (ride.step(dt, input, audio.lift) || lift.step(dt, input, audio.lift, mood.amount > 0) || boating.step(dt, input, player, look, her.legs, { say: playing ? say : null, chime: audio.lift, posing: mood.amount > 0 })) return boating.stride;
    wish.set(Math.sin(forward) * input.y - Math.cos(forward) * input.x, 0, Math.cos(forward) * input.y + Math.sin(forward) * input.x);
    const push = Math.min(1, wish.length()), depth = Math.max(0, -heightAt(p.at.x, p.at.z)), wade = footing(p.at.x, p.at.z, p.at.y).wood ? 1 : 1 - clamp(depth / 0.9) * 0.6;
    // On a phone the stick goes from a stroll through a jog to a run; keys walk, or run with Shift.
    const thumb = input.touch && push > 0.68 ? mix(1.5, 4.7, smooth(0.68, 0.96, push)) : mix(0.8, 1.5, clamp(push / 0.68));
    const pace = (input.run ? 4.7 : input.touch ? thumb : 1.45) * wade;
    if (push > 0.05 && !(sits() > 0.45)) wish.normalize().multiplyScalar(pace); // from the ground she gets up first
    else wish.set(0, 0, 0);
    const grip = 1 - Math.exp(-(p.grounded ? (push > 0.05 ? 5 : 8) : 1.6) * dt);
    p.v.x += (wish.x - p.v.x) * grip;
    p.v.z += (wish.z - p.v.z) * grip;

    const speed = Math.hypot(p.v.x, p.v.z);
    let turned = 0;
    if (push > 0.05 && !(sits() > 0.45)) {
      let d = Math.atan2(wish.x, wish.z) - p.yaw;
      d = Math.atan2(Math.sin(d), Math.cos(d));
      // She gathers speed into a turn, and nobody spins faster than their feet can follow.
      p.spin += (clamp(d * 9, -7, 7) - p.spin) * (1 - Math.exp(-16 * dt));
      turned = Math.abs(p.spin * dt) > Math.abs(d) && p.spin * d > 0 ? d : p.spin * dt;
      p.yaw += turned;
    }
    else p.spin *= Math.exp(-14 * dt);
    if (push <= 0.05 && p.face !== undefined) { // turn to the path as the game begins
      const d = Math.atan2(Math.sin(p.face - p.yaw), Math.cos(p.face - p.yaw));
      p.yaw += d * (1 - Math.exp(-2.4 * dt));
      if (Math.abs(d) < 0.02) p.face = undefined;
    }
    if (push > 0.05) p.face = undefined;
    p.turn += (turned / Math.max(dt, 1e-3) - p.turn) * (1 - Math.exp(-8 * dt));

    const x0 = p.at.x, z0 = p.at.z, below = sunken(x0, z0, p.at.y);
    // Small steps, so nothing is passed through at speed.
    const parts = Math.max(1, Math.ceil(speed * dt / 0.12));
    for (let i = 0; i < parts; i++) {
      step.set(p.v.x, 0, p.v.z).multiplyScalar(dt / parts);
      const indoors = houseAt(p.at.x, p.at.z, p.at.y, -0.2);
      for (const [dx, dz] of [[step.x, 0], [0, step.z]]) {
        const x = p.at.x + dx, z = p.at.z + dz;
        if (blocked(x, z) || (p.at.y < 9 && footing(p.at.x, p.at.z).wood && crossesRail(p.at.x, p.at.z, x, z))) {
          if (dx) p.v.x *= 0.5; else p.v.z *= 0.5;
        } else {
          p.at.x = x;
          p.at.z = z;
        }
      }
      for (const s of solidsNear(p.at.x, p.at.z, p.at.y + 0.9)) {
        if (s.low < -1e6 && below) continue; // the roots of trees do not reach down there
        const ox = p.at.x - s.x, oz = p.at.z - s.z, d = Math.hypot(ox, oz) || 1e-3, r = s.r + 0.26;
        if (d < r) {
          p.at.x = s.x + ox / d * r;
          p.at.z = s.z + oz / d * r;
        }
      }
      const round_ = below || p.at.y > 9 ? null : roundRoots(p.at.x, p.at.z, p.at.y, 0.2);
      if (round_) [p.at.x, p.at.z] = round_;
      const free = keepOut(p.at.x, p.at.z, p.at.y, 0.24, indoors);
      if (free) [p.at.x, p.at.z] = free;
      const clear = keepHollow(p.at.x, p.at.z, p.at.y, 0.26);
      if (clear) [p.at.x, p.at.z] = clear;
      const beside = keepOffBoxes(p.at.x, p.at.z, p.at.y + 0.6, 0.24);
      if (beside) [p.at.x, p.at.z] = beside;
      const washed = keepWashroom(p.at.x, p.at.z, p.at.y, 0.24, { x: x0, z: z0 });
      if (washed) [p.at.x, p.at.z] = washed;
      for (const s of [...crowd.people, ...animals?.bodies || [], ...stroll.who ? [stroll.body] : []]) {
        const ox = p.at.x - s.at.x, oz = p.at.z - s.at.z, d = Math.hypot(ox, oz) || 1e-3, r = s.r + 0.24;
        if (d >= r || Math.abs(p.at.y - s.at.y) > 1.5) continue;
        const x = s.at.x + ox / d * r, z = s.at.z + oz / d * r;
        if (!blocked(x, z)) { p.at.x = x; p.at.z = z; }
      }
    }

    const ground = footing(p.at.x, p.at.z, p.at.y).y;
    p.coyote = p.grounded ? 0.1 : p.coyote - dt;
    if (input.jump && p.coyote > 0 && sits() < 0.45) {
      p.rise = 4.7;
      p.grounded = false;
      p.coyote = 0;
    }
    if (p.grounded) {
      if (p.at.y - ground > 0.45) p.grounded = false;
      else p.at.y += (ground - p.at.y) * (1 - Math.exp(-22 * dt));
      p.rise = 0;
    } else {
      p.rise -= 12.5 * dt;
      p.at.y += p.rise * dt;
      if (p.at.y <= ground && p.rise <= 0) {
        p.at.y = ground;
        p.grounded = true;
        p.rise = 0;
        audio.step(surfaceAt(p.at), true);
      }
    }
    return Math.min(Math.hypot(p.v.x, p.v.z), Math.hypot(p.at.x - x0, p.at.z - z0) / Math.max(dt, 1e-3)); // held up by a rail, she slows with it
  }
  const under = (x, z) => footing(x, z, player.at.y, true).y; // the ground beneath each foot
  const surfaceAt = at => footing(at.x, at.z, at.y).wood ? (Math.abs(at.y - PATIO.y) < 0.5 && Math.hypot(at.x - PATIO.x, at.z - PATIO.z) < PATIO.r && !onCarpet(at.x, at.z, at.y) ? 'stone' : at.y > 9 && Object.values(TREES).every(q => Math.hypot(at.x - q.x, at.z - q.z) > (q.r || DECK)) ? 'bridge' : ['cave', 'moon', 'ruin'].includes(place) ? 'stone' : 'wood') : heightAt(at.x, at.z) < 0.02 ? 'water' : offshore(at.x) ? 'sand' : weather.value.z > 0.45 && !cover ? 'wet' : 'moss';
  // -- what place this is, for the ear
  let place = 'wood', cover = 0, placed = 0;
  function listen(at) {
    if (++placed % 12 !== 1) return;
    const gap = o => Math.hypot(at.x - o.x, at.z - o.z), old = OLD.library;
    cover = roofOver(at.x, at.z) > at.y + 2.2 ? 1 : 0;
    place = offshore(at.x) ? (gap(NAUTILUS) < 2.4 && at.y < 4 ? 'shell' : 'shore') : mountain.inside(at) ? 'cave' : mysteries.inMoon(at) ? 'moon' : sunken(at.x, at.z, at.y) && at.y < -0.5 ? 'ruin' : inMother(at) ? 'mother' : gap(old) < 17 && at.y > 25 && at.y < 70 ? 'library' : at.y > 340 && gap(PATIO) < PATIO.r + 1 ? 'mosque' : at.y > 170 ? 'high'
      : at.y > 24 && at.y < 90 && gap(TREES.hall) < 85 ? 'town' : at.y < 20 && gap(PLACES.gloam) < 17 ? 'gloam' : at.y < 20 && gap(PLACES.wishes) < 16 ? 'wishes' : at.y < 20 && gap(PLACES.stones) < 16 ? 'stones' : 'wood';
  }

  const underDeck = (x, y, z) => deckAt(x, z, y + 0.5) > y - 0.2;
  // -- the camera: behind her as she walks, in front of her for a portrait
  const head = new THREE.Vector3(), target = new THREE.Vector3(), from = new THREE.Vector3(), aim = new THREE.Vector3(), smoothY = { v: player.at.y };
  const pose = { chase: new THREE.Vector3(), chaseAim: new THREE.Vector3(), face: new THREE.Vector3(), faceAim: new THREE.Vector3() };
  let leaning = 0, leanTo = 0, looks = 0, peek = 0, peekTo = 1, peekRoom = 0, rising = 0; // to the open side, away from trunks and walls
  let indoorsy = 0; // a wider look in small rooms
  let swing = 0, swings = 0, before = null, views = 0; // left alone for a while, the camera goes round to her face, slowly, and is back behind her as soon as anything is touched
  function film(dt, input) {
    if (voyage.on) { voyage.film(camera, camera.aspect < 0.8); blend = 1; smoothY.v = player.at.y; key.intensity = 0; return 1; }
    if (shuttle.on) { shuttle.film(camera, camera.aspect < 0.8, input, dt); her.head(head); mood.head.copy(head); blend = 1; smoothY.v = player.at.y; key.intensity = 0; return 1; }
    look.yaw -= input.lookX;
    const alone = quiet > 15 && playing && !closeUp && blend > 0.99 && !ride.on && !lift.on && !boating.on && !gliding.on && !animals?.ride.on && player.grounded && !crowd.speaking() && !stroll.speaking;
    if (input.lookX || input.lookY) { look.yaw += swing; swing = swings = 0; } // whoever turns the camera goes on from where it is
    else if (alone) {
      const to = before === null ? 0 : player.yaw + Math.PI + before + 0.12 * Math.sin((quiet - 15) * 0.13) - look.yaw, off = Math.atan2(Math.sin(to - swing), Math.cos(to - swing));
      swings += (clamp(off * 0.5, -0.32, 0.32) - swings) * (1 - Math.exp(-0.9 * dt));
      swing += swings * dt;
    } else { swings = 0; swing = Math.atan2(Math.sin(swing), Math.cos(swing)) * Math.exp(-4.5 * dt); if (Math.abs(swing) < 1e-3) swing = 0; }
    const eyeYaw = look.yaw + swing, round = smooth(0.4, 2, Math.abs(swing));
    seated += (sits() - seated) * (1 - Math.exp(-2.2 * dt));
    look.pitch = clamp(look.pitch + input.lookY, -0.5, 1.15);
    look.far = clamp(look.far + input.zoom, 1.7, 7.5);
    const tall = camera.aspect < 0.8;
    smoothY.v += (player.at.y - smoothY.v) * (1 - Math.exp(-(ride.on || lift.on || boating.on || gliding.on || animals?.ride.on ? 40 : player.grounded ? 12 : 7) * dt));
    if (ride.on && !input.lookX && !input.lookY) { look.yaw += 0.16 * dt; look.pitch += (0.16 - look.pitch) * (1 - Math.exp(-0.9 * dt)); } // turning slowly in the light

    target.set(player.at.x, smoothY.v + (1.42 - 0.68 * seated - 0.2 * round * (1 - seated)) * player.tall, player.at.z);
    const steep = mix(look.pitch, 0.07 + 0.1 * seated, round), cp = Math.cos(steep), dir = from.set(-Math.sin(eyeYaw) * cp, Math.sin(steep), -Math.cos(eyeYaw) * cp);
    let reach = look.far * (tall ? 1.12 : 1);
    const home = houseAt(player.at.x, player.at.z, player.at.y, -0.2), caged = player.at.y < LIFT.top - 2.5 && player.at.y > LIFT.low - 0.5 && Math.hypot(player.at.x - LIFT.x, player.at.z - LIFT.z) < 1.7;
    if (caged) reach = Math.min(reach, 1.95 / Math.max(cp, 0.5)); // on the lift the eye stays between the roots
    indoorsy += ((home || caged || inWashroom(player.at.x, player.at.z, player.at.y) ? 1 : 0) - indoorsy) * (1 - Math.exp(-3 * dt));
    const below = sunken(player.at.x, player.at.z, player.at.y), barks = player.at.y < 60 && !below ? barkNear(player.at.x, player.at.z, reach) : [];
    const blocked = (x, y, z, clear) => y < footing(x, z, Math.max(y, target.y) - 0.3).y + 0.22 || underDeck(x, y, z) || walled(x, y, z, home) || inWood(x, y, z) || inRock(x, y, z) || inRuin(x, y, z) || (below && y < 0.2 && !sunken(x, z, y)) || inBark(barks, x, y, z, clear) || boxed(x, y, z) || solidsNear(x, z, y).some(s => s.r > 0.35 && !(below && s.low < -1e6) && Math.hypot(x - s.x, z - s.z) < s.r * 0.9 + 0.15);
    if (!alone) before = null;
    else if (!(++views % 20) || quiet < 15.1) { // from where, before her, nothing stands in the way: a little to the side of her face, or further round
      const { x, y, z } = player.at, folk = [...crowd.people, ...animals?.bodies || [], ...stroll.who ? [stroll.body] : []].filter(p => Math.abs(p.at.y - y) < 2 && Math.hypot(p.at.x - x, p.at.z - z) < 5), most = Math.min(look.far * (tall ? 1.12 : 1), 3.6) + 0.3;
      const free = way => { const u = Math.sin(way), w = Math.cos(way); for (let d = 0.6; d < most; d += 0.25) for (const side of d < 1 ? [0] : [-0.28, 0, 0.28]) { const a = x + u * d + w * side, b = z + w * d - u * side; if (blocked(a, y + 1.15, b) || solidsNear(a, b, y + 1).some(s => Math.hypot(a - s.x, b - s.z) < s.r + 0.12) || folk.some(p => Math.hypot(p.at.x - a, p.at.z - b) < p.r + 0.25)) return d; } return most; };
      let best = null, much = Math.min(2.1, most - 0.3);
      for (const off of [0.5, -0.5, 0.95, -0.95, 1.4, -1.4]) { const k = free(player.yaw + off) - 0.25 * Math.abs(off) + (off === before ? 0.4 : 0); if (k > much) { much = k; best = off; } }
      before = best;
    }
    for (let d = 0.6; d < reach; d += 0.18) if (blocked(target.x + dir.x * d, target.y + dir.y * d, target.z + dir.z * d, Math.min(0.28, d * 0.22 - 0.1))) { reach = Math.max(0.55, d - 0.2); break; }
    look.reach += (reach - look.reach) * (1 - Math.exp(-(reach < look.reach ? 18 : 3) * dt));
    pose.chase.copy(target).addScaledVector(dir, look.reach);
    aside += ((crowd.speaking() || stroll.speaking ? (tall ? 0.42 : 0.62) : (tall ? 0.12 : 0.34)) - aside) * (1 - Math.exp(-2.5 * dt)); // step aside for whoever is talking
    // Give trunks and walls beside her some room: lean to whichever side is open.
    const rx = -Math.cos(eyeYaw), rz = Math.sin(eyeYaw), room = side => { let free = 1.8; for (const at of [0.35, 1]) for (let d = 0.2; d < free; d += 0.2) if (blocked(target.x + dir.x * look.reach * at + rx * side * d, target.y + dir.y * look.reach * at, target.z + dir.z * look.reach * at + rz * side * d)) free = d - 0.2; return free; };
    if (!(++looks % 4)) { // a few times a second is plenty
      const right = room(1), left = room(-1), way = left < 1.8 && right < 1.8 ? (right - left) / 2 : right < 1.8 ? right - 1.8 : 1.8 - left;
      if (left > right + 0.3) peekTo = -1; else if (right > left + 0.3) peekTo = 1;
      peekRoom = Math.max(0, (peekTo > 0 ? right : left) - 0.2);
      leanTo = home || caged ? 0 : clamp(way * (tall ? 0.28 : 0.75), -Math.max(0, left - 0.15) - aside, Math.max(0, right - 0.15 - aside));
    }
    leaning += (leanTo - leaning) * (1 - Math.exp(-2.6 * dt));
    const most = look.reach * (tall ? 0.13 : 0.3), tight = smooth(1.55, 0.75, look.reach);
    // With a wall at her back the eye comes close: then it rises and looks over her head, never into her hair.
    peek += (peekTo * Math.min(0.4, peekRoom) * tight - peek) * (1 - Math.exp(-7 * dt));
    const shoulder = clamp(aside + leaning, -most, most) * (1 - tight) + peek; // she never leaves the picture
    let above = 0, back = 0.12;
    if (tight > 0.02) {
      while (above < 0.56 && !blocked(target.x, target.y + above + 0.25, target.z, 0.05)) above += 0.08;
      if (above < 0.4) back = look.reach; // no room over her head: stay behind her
      while (back < look.reach && !blocked(target.x + dir.x * back, target.y + above, target.z + dir.z * back, 0.06)) back += 0.06;
      pose.chase.copy(target).addScaledVector(dir, mix(look.reach, Math.min(look.reach, back), tight));
    }
    rising += (above * tight - rising) * (1 - Math.exp(-7 * dt));
    pose.chaseAim.copy(target);
    for (const v of [pose.chase, pose.chaseAim]) v.add(aim.set(-Math.cos(eyeYaw) * shoulder, rising, Math.sin(eyeYaw) * shoulder));
    pose.chaseAim.y -= rising * 0.2;

    // Portrait: slow drift in front of her, with the low sun behind.
    orbit += dt;
    const sway = Math.sin(orbit * 0.24) * 0.2 + (closeUp ? look.offset || 0 : 0), a = player.yaw + sway, wide = (titled = !playing || titled && !closeUp && blend < 0.97) && !closeUp;
    const near = (wide ? (tall ? 2.7 : 2.6) : (tall ? 2.1 : 1.95)) * player.tall;
    // On a phone held upright her face and shoulders stand above the words.
    if (wide && tall && !playing) framed = Math.max(0.37 / clamp(words.getBoundingClientRect().top / innerHeight, 0.25, 0.7), 0.5 / camera.aspect) * player.tall;
    her.head(head);
    mood.head.copy(head);
    pose.face.set(player.at.x + Math.sin(a) * near, player.at.y + (wide ? (tall ? 1.44 : 1.36) : 1.55) * player.tall, player.at.z + Math.cos(a) * near);
    pose.faceAim.set(player.at.x, player.at.y + (wide && tall ? 1.675 * player.tall - framed / 2 : (wide ? 1.12 : tall ? 1.505 : 1.485) * player.tall), player.at.z);
    if (wide && !tall) pose.faceAim.add(aim.set(-Math.cos(a) * 0.62 * player.tall, 0, Math.sin(a) * 0.62 * player.tall));

    const want = playing && !closeUp ? 1 : 0;
    blend += (want - blend) * (1 - Math.exp(-3.2 * dt));
    if (Math.abs(want - blend) < 0.002) blend = want;
    const k = blend * blend * (3 - 2 * blend);
    { // from before her to behind her it swings round her, never through her
      const x1 = pose.face.x - player.at.x, z1 = pose.face.z - player.at.z, x2 = pose.chase.x - player.at.x, z2 = pose.chase.z - player.at.z, from = Math.atan2(x1, z1);
      let turn = ((Math.atan2(x2, z2) - from) % TAU + TAU) % TAU; if (turn > Math.PI + 0.6) turn -= TAU;
      const far = mix(Math.hypot(x1, z1), Math.hypot(x2, z2), k), way = from + turn * k;
      if (k > 0.999) camera.position.copy(pose.chase); else camera.position.set(player.at.x + Math.sin(way) * far, mix(pose.face.y, pose.chase.y, k), player.at.z + Math.cos(way) * far);
    }
    aim.lerpVectors(pose.faceAim, pose.chaseAim, k);
    camera.position.y = Math.max(camera.position.y, footing(camera.position.x, camera.position.z, camera.position.y - 0.3).y + 0.2, sunken(camera.position.x, camera.position.z, camera.position.y) ? -99 : 0.32); // over the water, never in it
    camera.fov = mix(wide ? (tall ? 2 * Math.atan(framed / 2 / near) * 180 / Math.PI : 30) : (tall ? 15 : 13), (tall ? 64 : 52) + 10 * indoorsy, k);  // a long lens up close, as portraits are taken
    camera.updateProjectionMatrix();
    camera.lookAt(aim);
    shuttle.after(camera, dt);
    if (wide) key.position.copy(camera.position).add(target.set(Math.cos(a) * 0.9, 0.75, -Math.sin(a) * 0.9));
    else key.position.copy(head).add(target.set(Math.sin(a) * 1.15 - Math.cos(a) * 0.55, her.lamp.high, Math.cos(a) * 1.15 + Math.sin(a) * 0.55));
    key.target.position.copy(head);
    key.color.set(wide ? 0xffeee8 : her.lamp.hue);
    key.intensity = (1 - k) * (wide ? 15 : mix(6, 2.3 * her.lamp.power, mood.amount));
    return k;
  }

  const texel = QUALITY.spread * 2 / QUALITY.shadow, sx = new THREE.Vector3(), sy = new THREE.Vector3();
  sx.crossVectors(new THREE.Vector3(0, 1, 0), SUN).normalize();
  sy.crossVectors(SUN, sx);
  function followSun() {
    // Move in whole shadow pixels, so shadow edges don't crawl.
    camera.getWorldDirection(target);
    target.y = 0;
    target.multiplyScalar(blend * QUALITY.spread * 0.55).add(player.at);
    const a = Math.round(target.dot(sx) / texel) * texel, b = Math.round(target.dot(sy) / texel) * texel, c = target.dot(SUN);
    sun.target.position.set(0, 0, 0).addScaledVector(sx, a).addScaledVector(sy, b).addScaledVector(SUN, c);
    sun.position.copy(sun.target.position).addScaledVector(SUN, 90);
  }

  // -- on-screen words and buttons
  let quietAt = 0;
  function say(text, stay, more) {
    $('toast').textContent = text;
    if (more) $('toast').append(Object.assign(document.createElement('small'), { textContent: more }));
    $('toast').classList.add('on');
    quietAt = stay ? Infinity : performance.now() + (more ? 6500 : 3800);
  }
  function speak(name, line) {
    $('talk').classList.toggle('on', !!name);
    if (!name) return;
    talker = name;
    $('talk').querySelector('b').textContent = name;
    $('talk').querySelector('span').textContent = line;
    $('ask').classList.toggle('can', !!KNOWS[name] && journal.known().length < FINDS.length);
    $('ask').textContent = 'Know any hidden places?';
  }
  let talker = '';
  const moths = createMoths(scene);
  let leading = null; // where the moth is to go
  const journal = createJournal(FINDS.map(f => f.name), { onOpen: () => {}, onLead: name => { leading = name && FINDS.find(f => f.name === name)?.spot; }, moths: moths.count });
  function onFind(name) {
    const got = journal.find(name);
    if (!got) return;
    say(name, false, `${got.done ? 'You have found every place there is.' : `You keep something from here: ${got.thing.charAt(0).toLowerCase()}${got.thing.slice(1)}.`}${got.gift ? ` ${got.gift}` : ''}`);
    audio.chime();
  }
  /** Ask whoever is talking for a place she has not seen. The moth knows the way from then on. */
  function ask() {
    if (!$('talk').classList.contains('on') || !$('ask').classList.contains('can')) return;
    const told = journal.hint(talker, KNOWS[talker]);
    if (!told) return;
    if (crowd.speaking()) crowd.tell(told.riddle, speak); else speak(talker, told.riddle);
    $('ask').textContent = 'And another?';
    say(told.name, false, 'It is in your journal, and the moth knows the way.');
  }
  $('ask').addEventListener('click', ask);
  addEventListener('keydown', e => {
    if (!playing || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.code === 'KeyJ' || (e.code === 'Escape' && journal.open)) journal.show(!journal.open);
    else if (e.code === 'KeyE' && !journal.open) { if ($('ask').classList.contains('can') && $('talk').classList.contains('on')) ask(); else board(); }
  });
  // -- the Swallow, and the island she flies to
  const voyage = createVoyage(visit.ship, player, look);
  // -- the Lacewing, from the landing round the valley to the mosque
  const shuttle = createShuttle({ scene, tex, quality: QUALITY, player, look, lamps, legs: () => her.legs }), aloft = () => voyage.on || shuttle.on;
  const soaring = { wait: () => closeUp || journal.open || !playing, say: (...words) => { if (playing) say(...words); }, chime: () => audio.chime(), whoosh: k => audio.whoosh(k), open: () => { audio.air.open(); speak(null); }, wind: k => audio.air.wind(k), skim: () => audio.air.skim(), land: () => audio.air.land(false), note: (k, way) => audio.lift(k, way) };
  let isle = null, raising = null, offered = null;
  const flying = {
    engine: (long, leg) => audio.engine(long, leg),
    cross(out) { if (out && !journal.known().includes(ISLE.name)) { setHour(0.12); showHour(); } }, // the first time she flies through the night and comes out into the morning
    landed: () => audio.air.land(false),
  };
  /** Make a newcomer ready out of sight, so that nothing stutters; on a phone a little at a time. */
  const ready = async group => {
    if (!phone) return post.prepare(group, camera, scene);
    lighten(group);
    const things = []; group.traverse(o => { if (o.material) things.push(o); });
    for (let i = 0; i < things.length; i += 6) { const some = things.slice(i, i + 6); await post.prepare({ traverse: f => some.forEach(f), traverseVisible() {} }, camera, scene); }
  };
  /** The island is made while the valley is already being walked in, a piece at a time. */
  const raise = () => raising ||= (async () => {
    const made = await addIsle(tex, QUALITY, () => new Promise(r => setTimeout(r, 30)));
    made.group.visible = true;
    await ready(made.group);
    made.group.visible = false;
    scene.add(made.group);
    for (const [u, v] of made.trunks) addSolid(ISLE.x + u, ISLE.z + v, 0.2, -1, 8);
    isle = made; voyage.ready = true;
  })();
  function offer() {
    const to = playing && !closeUp && !journal.open ? shuttle.offer() || voyage.offer(player.at) : null;
    document.body.classList.toggle('aloft', shuttle.on);
    if (to === offered) return;
    offered = to;
    $('act').classList.toggle('on', !!to);
    if (to) $('act').textContent = / /.test(to) ? to : `Fly to ${to}`;
  }
  function board() { if (!offered) return; if (shuttle.offer()) { speak(null); shuttle.board(); return offer(); } say(`To ${offered}`, false, offshore(player.at.x) ? 'Jump goes straight on.' : 'Steer left and right to bank. Jump goes straight on.'); speak(null); voyage.board(); offer(); }
  $('act').addEventListener('click', () => { board(); canvas.focus(); });
  /** Out there the valley is not drawn, and here the island is not. */
  function apart() {
    const out = offshore(camera.position.x);
    if (isle) isle.group.visible = out;
    if (!out) return null;
    const rest = scene.children.filter(o => o.visible && (o.isMesh || o.isGroup || o.isPoints || o.isLine) && !o.userData.stay && !o.userData.sky && !o.userData.weather);
    for (const o of rest) o.visible = false;
    return rest;
  }
  const press = (id, on) => $(id).setAttribute('aria-pressed', String(on));
  function setCloseUp(on) {
    if (on && aloft()) return;
    const turned = closeUp !== on;
    closeUp = on;
    if (turned) resize();
    if (on) speak(null);
    look.offset = 0;
    press('face', on);
    if (on) player.yaw = player.face = awayFromSun + 0.25;
  }
  $('face').addEventListener('click', () => setCloseUp(!closeUp));
  $('sound').addEventListener('click', () => {
    audio.start();
    audio.mute(!audio.quiet);
    press('sound', !audio.quiet);
  });
  const showHour = () => { press('hour', day.dark); $('hour').title = `Let time run on to ${STOPS[(day.part + 1) % STOPS.length][0].toLowerCase()}`; };
  $('hour').addEventListener('click', () => { const name = day.skip(); if (name) say(name); }); // the sky races on to the next part of the day
  showHour();
  let told = false; // the first night is announced
  /** Time goes by, and her steps light the moss at night. */
  function pass(dt) {
    const word = sky.update(playing ? dt : 0, camera.position.y), { x: rain, y: mist } = weather.value;
    if (word) say(word);
    scene.fog.near = mist;
    scene.fog.far = rain;
    if (offshore(player.at.x) !== atSea) { atSea = !atSea; relight(); }
    if (day.update(playing ? dt : 0)) { relight(); showHour(); }
    else if (Math.abs(rain + mist * 3 - overcast) > 0.006) relight();
    if (!told && playing && !atSea && night.value > 0.45 && !day.racing) { told = true; if (!mountain.inside(player.at)) say('The wood is waking up. Night flowers open.'); }
    for (const s of steps.value) s.w = Math.max(0, s.w - dt / 2.8);
    awake.update(player.at);
    falls(mountain.inside(player.at) || mysteries.inside(player.at) || inMother(player.at) || hollowGap(player.at.x, player.at.z) < -0.3 && player.at.y < 60);
  }
  let trod = 0;
  $('weather').addEventListener('click', () => say(sky.next()));
  $('detail').addEventListener('click', () => {
    setDetail(!fine);
    press('detail', fine);
    say(fine ? 'Finer picture' : 'Smoother picture');
  });
  press('detail', fine);
  let resumed = false;
  $('begin').addEventListener('click', () => {
    playing = true;
    look.yaw = Math.PI + 0.12; // north, under the ringed giant
    look.pitch = -0.19;
    player.face = look.yaw;
    document.body.classList.add('playing');
    audio.start();
    canvas.focus();
    if (!resumed) setTimeout(() => { if (playing && !closeUp && !aloft() && !journal.open && Math.hypot(player.at.x - LACE.x, player.at.z - LACE.z) < 30) say('The Lacewing', false, 'Step aboard, straight ahead: she flies once round the valley and up to the mosque.'); }, 5200);
  });
  addEventListener('keydown', e => { if (playing && e.code === 'KeyF' && !e.repeat) setCloseUp(!closeUp); });
  document.addEventListener('visibilitychange', () => audio.pause(document.hidden));

  // -- every frame
  const pilot = {}; // tests steer through this
  const still = { x: 0, y: 0, run: false, jump: false, lookX: 0, lookY: 0, zoom: 0 };
  let last = performance.now();
  function advance(dt) {
    const input = playing && !journal.open ? { ...read(), ...pilot } : (read(), { ...still });
    mood.amount += ((closeUp ? 1 : 0) - mood.amount) * (1 - Math.exp(-3.4 * dt));
    if (Math.abs(mood.amount - (closeUp ? 1 : 0)) < 0.004) mood.amount = closeUp ? 1 : 0;
    if (closeUp) {
      if (Math.hypot(input.x, input.y) > 0.3 || input.jump) setCloseUp(false);
      look.offset = clamp((look.offset || 0) - input.lookX * 0.8, -0.9, 0.9);
      input.lookX = input.lookY = 0;
    }
    time.value += dt;
    { const stirs = Math.hypot(input.x, input.y) > 0.05 || input.jump, was = quiet; quiet = stirs || input.lookX || input.lookY || input.zoom || !playing ? 0 : quiet + dt; stirring = stirs;
      if (quiet > 30 && Math.floor(quiet) !== Math.floor(was) && sits() < 0.1) seat = !her.scarf.worn && !!player.grounded && weather.value.x < 0.1 && soak.value < 0.3 && restful(player.at); }
    const speed = walk(dt, input);
    const near = mood.amount * (1 - blend), warm = smooth(-0.3, 0.8, Math.sin(time.value * 0.31 + 1)), met = 1 - blend; // a smile that comes and goes, plainer in a portrait
    const beneath = shuttle.on ? () => player.at.y : under; // the boards of the boat go with her
    const act = shuttle.on ? shuttle.act : gliding.act.hang > 0 ? gliding.act : animals?.ride.act.astride > 0 ? animals.ride.act : null;
    const stepped = her.move(dt, player.at, {
      look: [0, mix(0.26 + 0.08 * met + (0.16 + 0.12 * met) * warm, 0.02 + 0.2 * warm * warm, her.calm), 0, (0.2 + 0.14 * smooth(0.2, 0.9, Math.sin(time.value * 0.23 + 2))) * (1 - 0.85 * her.calm)],
      speed, velocity: player.v, yaw: player.yaw, turn: player.turn, grounded: player.grounded, rise: player.rise, ground: beneath,
      gaze: blend < 0.5 || Math.abs(swing) > 1.9 && Math.sin(time.value * 0.47) > 0.25 ? camera.position : null, portrait: near, free: !her.scarf.worn, act, seat, stir: stirring, // left alone, she looks one in the eye now and then
    });
    if (gliding.on) gliding.hold(her.group, player);
    if (shuttle.on) shuttle.hold(her.group);
    her.dress(dt, player.yaw, beneath, !player.grounded || !!act && !shuttle.on, act?.astride || 0);
    gliding.update(dt, player, camera.position);
    if (stepped) { audio.step(surfaceAt(player.at), speed > 3); if (night.value > 0.02) steps.value[trod = (trod + 1) % steps.value.length].set(player.at.x, player.at.y, player.at.z, 1); }
    pass(dt);
    film(dt, input);
    aimLight(camera, 1 - blend, indoorsy);
    feet.value.copy(player.at); chest.value.copy(player.at).y += 1.15 * player.tall;
    eye.value.set(player.at.x, player.at.z);
    followSun();
    turnMirrors(dt, player.at);
    { // in the river her clothes get wet as high as she wades, and dry from there down again
      const bed = heightAt(player.at.x, player.at.z), deep = bed < 0 && Math.abs(player.at.y - bed) < 0.2 ? -bed : 0, w = wading.value;
      w.set(player.at.x, player.at.z, w.z + (speed * 0.55 - w.z) * (1 - Math.exp(-3 * dt)), deep);
      const { wet } = her, high = deep / her.tall; // in the measure she was modelled in
      wet.value = high > 0.02 ? Math.max(wet.value, high) : wet.value > 0 ? wet.value - dt * 0.012 : -1;
    }
    soak.value = clamp(soak.value + (weather.value.x > 0.25 && !cover && player.at.y > -1 ? dt / 24 * weather.value.x : -dt / (cover ? 16 : 34)));
    { const m = PATIO, d = Math.hypot(player.at.x - m.x, player.at.z - m.z); her.scarf.update(dt, player.at.y > m.y - 7 && d < (her.scarf.worn ? 46 : 42)); her.shoes?.update(onCarpet(player.at.x, player.at.z, player.at.y)); }
    boating.update(dt, player);
    animals?.update(dt, player, camera, playing && !closeUp && !aloft() ? { say, call: audio.call } : {});
    town.lift.update(dt, camera.position);
    town.washing.update(dt, player, stepped, playing && !aloft() ? say : null);
    town.patio.update(player.at);
    town.gates.update(dt, player.at, playing ? audio.creak : null);
    library.update(dt, player.at, playing ? audio.creak : null);
    ancients.update(dt, player.at);
    rise.update(dt, player.at, ride.on, playing ? audio.song : null);
    mysteries.update(dt, player.at, playing && !closeUp && !aloft() ? camera : null, playing && !aloft() ? { say, grind: audio.grind, note: audio.note } : {});
    { const { x, y, z } = player.at; falling(dt, y > 300 || !!houseAt(x, z, y, 0) || (y > 20 && inHall(x, z)) || mountain.inside(player.at) || mysteries.inside(player.at) || (y < 60 && hollowGap(x, z) < 0) || inMother(player.at) || Math.hypot(x - RISE.x, z - RISE.z) < 7); }
    grass.visible = meadow.visible = fallen.visible = player.at.y - heightAt(player.at.x, player.at.z) < 9;
    her.head(head);
    crowd.update(dt, player.at, head, camera, playing && !closeUp && !aloft() ? speak : () => {});
    stroll.stroll(dt, player.at, head, camera, playing && !closeUp && !aloft() && !crowd.speaking() ? speak : null);
    if (playing && !aloft()) { visit(dt, player.at, onFind, { say, note: audio.note }, known); known = null; }
    shuttle.update(dt, camera.position);
    offer(); isle?.update(dt, player.at, { whoosh: audio.whoosh });
    moths.lead(leading && offshore(leading.x) !== offshore(player.at.x) ? voyage.ship.position : leading);
    moths.update(dt, player.at, player.tall, playing && !closeUp && blend > 0.6 && !aloft());
    shotIn += dt;
    listen(player.at);
    const drift = 0.2 / (1 + (Math.hypot(player.at.x - LEDGE.x, player.at.y - LEDGE.y, player.at.z - LEDGE.z) / 15) ** 2), inside = mountain.inside(player.at), tune = mountain.music(player.at); // the band is heard outside the cave, too
    audio.update({
      river: Math.min(Math.hypot(Math.max(0, riverAt(player.at.x, player.at.z).d) + 1.5, Math.max(0, player.at.y - 3) * 1.5), 1.5 + town.washing.gap(player.at) * 2.2),
      falls: Math.min(...FALLS.map((f, i) => Math.hypot(player.at.x - f.x, player.at.z - f.z) * (i ? 1.5 : 1))),
      fire: Math.min(...town.fires.map(f => f.distanceTo(player.at))),
      height: player.at.y,
      music: inside ? tune : Math.max(tune, drift > 0.02 ? drift : 0), muffled: inside ? 1 - smooth(0.05, 0.4, tune) : 1, under: inside, night: night.value, dawn: Math.max(0, -hour.value.z),
      place, cover, wet: weather.value.x, humming, stonesGap: Math.hypot(player.at.x - PLACES.stones.x, player.at.z - PLACES.stones.z),
    });
  }
  let drawn = 0, known = journal.known(), shotIn = 0;
  /** Only what can be seen from where the camera is. */
  function reveal() {
    showRooms(camera.position);
    ancients.show(camera.position);
    mother.show(camera.position);
    rise.show(camera.position);
    library.show(camera.position);
    town.hall.show(camera.position);
    mountain.show(camera.position);
    mysteries.show(camera.position);
    cullScatter(camera.position, fine ? 1 : 0.75, camera);
  }
  function draw() {
    renderer.info.reset();
    reveal();
    // On a phone the shadows near by are drawn again every other picture: nobody can tell, and it saves a quarter of the work.
    sun.shadow.autoUpdate = !phone;
    if (phone && drawn++ % 2 === 0) sun.shadow.needsUpdate = true;
    const hidden = apart() || rise.alone(scene, camera.position, her.frame) || mountain.alone(scene, camera.position) || mysteries.alone(scene, camera.position);
    post.render(scene, camera, 1 - smooth(0.02, 0.4, blend), mood);
    if (hidden) for (const o of hidden) o.visible = true;
    journal.after(canvas, shotIn, playing && !closeUp && !aloft() && blend > 0.99); shotIn = 0;
  }
  function frame(now) {
    const ms = now - last;
    last = now;
    advance(clamp(ms / 1000, 0.001, 0.05));
    if (now > quietAt) { $('toast').classList.remove('on'); quietAt = Infinity; }
    post.fade.value = Math.min(1, post.fade.value + ms / 1400);
    if (!journal.open) draw(); // nothing is seen of it behind the pages
    watchPace(ms);
  }

  // -- whom one plays: the other walks the landing deck
  const choices = [...document.querySelectorAll('#who button')];
  const arriving = {};
  let wanted = 'Tamsin';
  function become(name) {
    const next = women[name], other = her;
    if (!next || next === her) return;
    her = next;
    other.play(false);
    next.play(true);
    if (stroll.who && stroll.who !== next) stroll.who.frame.visible = false; // only one of them is out there
    stroll.let(other, next.name);
    player.tall = next.tall;
    $('name').textContent = next.full;
    canvas.setAttribute('aria-label', `The Lanternwood, seen from behind ${next.full}`);
    for (const k of ['aria-label', 'title']) $('face').setAttribute(k, `See ${next.name} up close`);
  }
  /** Whoever else can be played is fetched once and made ready out of sight, so that nothing stutters. */
  const fetchFriend = name => arriving[name] ||= (async () => {
    const model = await friend(name);
    if (!model) { arriving[name] = null; return; }
    const she = { Aurelia: createAurelia, Elio: createElio, Liv: createLiv }[name](model, tex);
    she.play(false);
    await ready(she.frame);
    scene.add(she.frame);
    women[she.name] = she;
    if (!stroll.who) stroll.let(she, her.name); else she.frame.visible = false;
  })();
  async function choose(name) {
    wanted = name;
    for (const b of choices) b.setAttribute('aria-pressed', b.value === name);
    if (!women[name]) {
      $('begin').disabled = true;
      $('begin').textContent = 'One moment';
      await fetchFriend(name);
      if (!women[name] && wanted === name) { say(`${name} could not come. Check your connection and try again.`); return choose('Tamsin'); }
    }
    if (wanted !== name) return;
    $('begin').disabled = false;
    $('begin').textContent = 'Begin';
    become(name);
  }
  for (const b of choices) b.addEventListener('click', () => { chosen(b.value); choose(b.value); });

  await stage('Nearly there', 98);
  if (FRIENDS.includes(chosen())) await choose(chosen());
  advance(0.016);
  let warming = null;
  if (phone) {
    const own = new Set(); // she comes first, and the sky; the rest is drawn plainly to begin with
    her.frame.traverse(o => own.add(o));
    lighten(scene);
    warming = warmUp(post, scene, camera, { sun, fill, first: o => own.has(o) || !!o.userData.sky || o.material?.customProgramCacheKey?.() === 'parquet' });
    await warming.begin(k => { $('bar').style.width = `${98 + k * 2}%`; $('status').textContent = `Nearly there · ${Math.round(k * 100)}% · ${Math.round(performance.now() / 1000)} s`; });
  } else await post.prepare(scene, camera);
  $('bar').style.width = '100%';
  document.body.classList.add('ready');

  // If the page updates while someone is playing, put them back where they were.
  const hot = window.claude?.hot;
  hot?.snapshot?.(() => ({ ...(({ x, y, z }) => ({ x, y, z }))(voyage.on ? voyage.ahead() : shuttle.on ? shuttle.ahead() : boating.on && boating.ashore() || player.at), yaw: look.yaw, playing, at: day.at, who: her.name }));
  const resume = async d => {
    if (d && (d.at >= 0 || d.evening === 0)) { setHour(d.at || 0); showHour(); }
    if (d?.who) choose(d.who);
    if (!d?.playing) return;
    if (offshore(d.x)) await raise();
    player.at.set(d.x, footing(d.x, d.z, d.y).y, d.z);
    voyage.settle();
    shuttle.settle();
    resumed = true;
    $('begin').click();
    look.yaw = d.yaw;
  };
  if (hot?.ready) hot.ready(resume); else if (hot?.data) resume(hot.data);

  const met = (async () => {
    await warming?.rest(40); // the neighbourhood
    if (!stroll.who) await fetchFriend('Aurelia'); // whoever is played, somebody walks the deck
    const kinds = await herd.catch(() => null);
    if (kinds) { // made ready out of sight, so that nothing stutters
      const yard = new THREE.Group(), coming = addAnimals(yard, kinds, QUALITY, { pad: { x: TREES.pad.x - 8.5, y: TREES.pad.y, z: TREES.pad.z - 9 } });
      await ready(yard);
      scene.add(yard);
      animals = coming;
    }
    for (const [name, coming] of faces) { const g = await (coming || body(name)); if (g) await crowd.join(name, g, ready); }
    await raise();
    for (const name of plain ? [] : HOUSEHOLD) { // then what they own, a thing at a time
      const g = await thing(name);
      if (!g) continue;
      for (const [things, where] of [...placeModel(name, g), setOut(scene, name, g)].filter(Boolean)) { await ready(things); where.add(things); }
    }
    if (phone) {
      await warming.rest();
      const tidy = () => letPicturesGo(renderer, scene);
      tidy(); setInterval(tidy, 20000);
    }
  })();
  if (window.starboughTest) await met;
  if (window.starboughTest) window.starboughTest({ THREE, voyage, shuttle, get isle() { return isle; }, sky, mysteries, roofOver, rise, boating, gliding, get animals() { return animals; }, stroll, women, choose, get aurelia() { return stroll; }, get her() { return her; }, pilot, crowd, journal, moths, FINDS, solidsNear, renderer, scene, camera, player, look, advance, draw, post, setCloseUp, setHour, day, night, steps, awake, footing, info: renderer.info, begin: () => $('begin').click(), settle: k => { blend = k; if (!k) mood.amount = closeUp ? 1 : 0; } });
  else renderer.setAnimationLoop(frame);
}

start().catch(error => {
  console.error(error);
  document.body.classList.add('failed');
  $('status').textContent = /webgl/i.test(error.message)
    ? "This browser couldn't start 3D graphics. Try Safari or Chrome, up to date, with graphics acceleration on."
    : "Something didn't load. Check your connection and reload the page.";
});
