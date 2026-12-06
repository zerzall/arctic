// The Grand Loop: game loop, state machine and glue between every system.
import * as THREE from 'three';
import { Track, makeFrame } from './track.js';
import { TerrainField, CHUNK } from './terrain.js';
import { Sky } from './sky.js';
import { Post } from './post.js';
import { World } from './world.js';
import { Train } from './train.js';
import { Player } from './player.js';
import { Stars } from './stars.js';
import { Passengers } from './passengers.js';
import { AmbientParticles } from './particles.js';
import { AudioEngine, MOODS } from './audio.js';
import { UI } from './ui.js';
import { Input } from './input.js';
import { ZONES, ZONE_COUNT } from './config.js';
import { clamp, damp, approach, lerp, setGlowBoost } from './util.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.hash.slice(1));

// ------------------------------------------------------------------ quality levels
// pr is the most pixels per CSS pixel a level may use (capped by the screen's own ratio); G.res scales it down when the GPU struggles
const LEVELS = [
  { name: 'low', viewChunks: 3.5, density: 0.45, cover: 52, shadow: 2048, extent: 34, pr: 1.5, particles: 0.4, post: 0 },
  { name: 'med', viewChunks: 4.5, density: 0.75, cover: 76, shadow: 3072, extent: 46, pr: 2, particles: 0.7, post: 1 },
  { name: 'high', viewChunks: 5.5, density: 1.0, cover: 100, shadow: 4096, extent: 56, pr: 2, particles: 1, post: 2 },
];
const RES_MIN = 0.6;

const tickPaint = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
const setLoad = (p, text) => {
  $('load-bar').style.width = Math.round(p * 100) + '%';
  if (text) $('load-text').textContent = text;
};

function fail(msg) {
  setLoad(0, msg);
  $('load-text').style.color = '#ffb4a8';
}

// ------------------------------------------------------------------ globals filled in boot()
let renderer, scene, camera, post;
let track, field, sky, world, train, player, stars, passengers, particles, audio, ui, input;
const quality = { viewChunks: 4.5, density: 0.75, cover: 76 };
const G = {
  state: 'loading', // loading | title | play | pause
  time: 0,
  level: 1,
  autoQuality: true,
  res: 1, // dynamic resolution scale, 1 = the level's full pixel ratio
  sens: 1,
  zoomForced: false,
  binoTimer: 0,
  wasAuto: false,
  firstWalk: true,
  fps: 60,
  mode: 'drive',
  region: 0,
  titleT: 0,
  muted: false,
  warping: false,
  stopsPerfect: 0,
  stops: 0,
  enclosure: 0,
  interior: 0,
  px: 600,
};
const weights = new Float32Array(ZONE_COUNT);
const near = { d: 0, s: 0, y: 0, lat: 0, i: 0 };
const fr = makeFrame();
const _v = new THREE.Vector3();
const _v2 = new THREE.Vector3();
let lastChuffs = 0;
let lastDist = 0;
let hudTimer = 0;
let prevHorn = false;
let lastFocusS = 0;
let hintShownStation = -1;
let boardingToastT = 0;

// ------------------------------------------------------------------ boot
async function boot() {
  try {
    renderer = new THREE.WebGLRenderer({ canvas: $('c'), antialias: true, powerPreference: 'high-performance', stencil: false });
  } catch (e) {
    fail('This browser could not start WebGL, so the train can’t leave the station.');
    return;
  }
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  post = new Post(renderer);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(72, innerWidth / innerHeight, 0.1, 2600);
  scene.add(camera);

  setLoad(0.04, 'Laying the track…');
  await tickPaint();
  track = new Track();
  setLoad(0.2, 'Raising hills and valleys…');
  await tickPaint();
  field = new TerrainField(track);
  sky = new Sky(scene);
  setLoad(0.32, 'Planting the forests…');
  await tickPaint();
  world = new World(scene, track, field, quality);
  setLoad(0.45, 'Building the train…');
  await tickPaint();
  train = new Train(scene, track);
  player = new Player(train, field);
  stars = new Stars(scene, train, track);
  passengers = new Passengers(train);
  particles = new AmbientParticles(1600);
  scene.add(particles.points);
  audio = new AudioEngine();
  setLoad(0.58, 'Printing tickets…');
  await tickPaint();
  ui = new UI(track);
  input = new Input($('c'));
  $('s-total').textContent = String(stars.total);
  wireUI();
  input.onEscape = () => { if (G.state === 'play') pause(); else if (G.state === 'pause') resume(); };
  input.onLockChange = () => { if (G.state === 'play') pause(); };
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
    if (matchMedia('(pointer: coarse)').matches) ui.setupTouch(input, () => (G.state === 'play' ? pause() : resume()));
  }

  // quality
  const q = params.get('q');
  if (q === 'low' || q === 'high') { G.autoQuality = false; G.level = q === 'low' ? 0 : 2; }
  else G.level = guessLevel();
  applyLevel(G.level, true);

  setLoad(0.66, 'Warming the engine…');
  await tickPaint();
  const startZone = clamp(parseInt(params.get('zone') || '0', 10) || 0, 0, ZONE_COUNT - 1);
  G.region = startZone;
  placeTrainAtStation(startZone);
  syncCamera(0);
  world.prime(camera.position, 2.2);
  setLoad(0.86, 'Polishing the brass…');
  await tickPaint();
  world.prime(camera.position, 3.4);
  tickSim(0.016, true);
  setLoad(1, 'All aboard!');
  await tickPaint();
  renderer.compile(scene, camera);
  if (post.enabled) { renderer.setRenderTarget(post.sceneRT); renderer.compile(scene, camera); renderer.setRenderTarget(null); }
  addEventListener('resize', onResize);
  document.addEventListener('visibilitychange', () => { if (document.hidden && G.state === 'play') pause(); });
  onResize();
  ui.hideLoading();
  G.state = 'title';
  ui.showTitle(true);
  ui.showHUD(false);
  last = performance.now();
  requestAnimationFrame(frame);

  const auto = params.get('autostart');
  if (auto) {
    ui.showTitle(false);
    startGame(auto === 'ride' ? 'ride' : 'drive', startZone, true);
  }
}

function guessLevel() {
  const mobile = matchMedia('(pointer: coarse)').matches;
  const cores = navigator.hardwareConcurrency || 4;
  if (mobile || cores <= 2) return 0;
  return 1;
}

function pixelRatio() {
  return Math.max(0.5, Math.min(window.devicePixelRatio || 1, LEVELS[G.level].pr) * G.res);
}

/** Render scale below 1 is made up for with a sharpening step in the composite. */
function sharpness() {
  return clamp(0.32 + (1 - G.res) * 1.1, 0.32, 0.85);
}

/**
 * Smallest render scale the current level may drop to. Resolution is the last thing given up: down to one rendered pixel
 * per CSS pixel on any screen, and below that only on the lowest level, where nothing else is left to trade.
 */
function resFloor() {
  const dpr = Math.min(window.devicePixelRatio || 1, LEVELS[G.level].pr);
  return clamp((G.level > 0 ? 1 : 0.75) / dpr, RES_MIN, 1);
}

function applyRes(res) {
  G.res = clamp(res, resFloor(), 1);
  renderer.setPixelRatio(pixelRatio());
  post.setSharpness(sharpness());
  onResize();
}

function applyLevel(i, init = false) {
  G.level = clamp(i, 0, 2);
  G.res = clamp(G.res, resFloor(), 1);
  const L = LEVELS[G.level];
  quality.viewChunks = L.viewChunks;
  quality.density = L.density;
  quality.cover = L.cover;
  world.setQuality(quality);
  sky.setShadowQuality(L.shadow, L.extent);
  renderer.setPixelRatio(pixelRatio());
  post.setLevel(L.post);
  post.setSharpness(sharpness());
  world.waterMat.uniforms.uDetail.value = G.level > 0 ? 1 : 0;
  setGlowBoost(post.enabled ? 2.6 : 1, post.enabled);
  if (stars && stars.mat.toneMapped === post.enabled) {
    stars.mat.toneMapped = !post.enabled;
    stars.mat.emissiveIntensity = post.enabled ? 2.2 : 0.65;
    stars.mat.needsUpdate = true;
  }
  if (!init) onResize();
}

// ------------------------------------------------------------------ UI wiring
function wireUI() {
  ui.cb.onChip = (i) => { if (G.state === 'title') warpTo(i, { quiet: true }); };
  ui.cb.onStart = (mode, zone) => {
    audio.start();
    audio.setVolumes(audio.musicVol, audio.sfxVol);
    if (G.region !== zone) warpTo(zone, { quiet: true, then: () => startGame(mode, zone) });
    else startGame(mode, zone);
    input.requestLock();
  };
  ui.cb.onResume = () => { resume(); input.requestLock(); };
  ui.cb.onAuto = () => { setAuto(!train.auto, true); ui.setAutoLabel(train.auto); };
  ui.cb.onChase = () => { resume(); input.requestLock(); player.toggleChase(); };
  ui.cb.onTitle = () => toTitle();
  ui.cb.onWarp = (i) => { resume(); input.requestLock(); warpTo(i); };
  ui.cb.onVolume = (m, s) => audio.setVolumes(m, s);
  ui.cb.onSens = (v) => { G.sens = v; };
  ui.cb.onQuality = (q) => {
    if (q === 'auto') { G.autoQuality = true; applyLevel(guessLevel()); }
    else { G.autoQuality = false; G.res = 1; applyLevel(q === 'low' ? 0 : 2); }
  };
}

// ------------------------------------------------------------------ game state transitions
function placeTrainAtStation(zi) {
  const st = track.stations[zi];
  train.reset(st.stopS, false);
  train.skipStation = -1;
  train.stopScored = zi; // arriving by teleport doesn't count as a stop
  stars.reset();
  lastChuffs = train.chuffs;
  lastDist = train.dist;
  G.region = zi;
}

function startGame(mode, zi, silent = false) {
  G.mode = mode;
  G.time = 0;
  G.stops = 0;
  G.stopsPerfect = 0;
  G.firstWalk = true;
  hintShownStation = -1;
  G.zoomForced = false;
  if (G.region !== zi) placeTrainAtStation(zi);
  const st = track.stations[zi];
  train.reset(st.stopS, false);
  train.stopScored = zi;
  if (mode === 'drive') {
    const seat = train.seats().find((s) => s.driver);
    player.placeAt(seat.u + 0.8, 0, 0);
    player.sit(seat);
    ui.hint('drive', 'Open the throttle with <kbd>W</kbd> or <kbd>R</kbd> · <kbd>H</kbd> whistle · <kbd>E</kbd> leaves the seat');
  } else {
    const c = train.cars[1];
    player.placeAt(c.u0 + c.L / 2 - 1.5, 0, 0);
    train.auto = true;
    train.dwell = 4;
    ui.hint('ride', 'Autopilot is driving · wander the carriages with <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> · <kbd>C</kbd> takes over');
  }
  stars.reset();
  lastChuffs = train.chuffs;
  lastDist = train.dist;
  ui.showTitle(false);
  ui.showHUD(true);
  ui.showPause(false);
  ui.setAutoLabel(train.auto);
  input.enabled = true;
  input.keys.clear();
  input.hits.clear();
  G.state = 'play';
  ui.lastBanner = -1;
  setTimeout(() => ui.toast(ZONES[zi].name, ZONES[zi].sub), 500);
  last = performance.now();
  if (!silent && audio.on) audio.chime(2);
}

function pause() {
  if (G.state !== 'play') return;
  G.state = 'pause';
  input.releaseLock();
  input.keys.clear();
  ui.setAutoLabel(train.auto);
  ui.showPause(true, `${Math.round(G.fps)} fps · ${LEVELS[G.level].name}${G.autoQuality ? ' (auto)' : ''} · ★ ${stars.count}/${stars.total} · ${G.stopsPerfect} perfect stops`);
  audio.suspend();
  $('hud').style.opacity = '0.0';
}

function resume() {
  if (G.state !== 'pause') return;
  G.state = 'play';
  ui.showPause(false);
  input.keys.clear();
  input.hits.clear();
  audio.resume();
  $('hud').style.opacity = '';
  last = performance.now();
}

function toTitle() {
  ui.showPause(false);
  ui.showHUD(false);
  $('hud').style.opacity = '';
  input.releaseLock();
  input.enabled = false;
  if (player.mode === 'outside') player.boardTrain();
  if (player.mode === 'chase') player.toggleChase();
  if (player.seat) player.stand();
  train.horn = false;
  audio.setHorn(false);
  audio.setBell(false);
  train.bell = false;
  G.state = 'title';
  placeTrainAtStation(G.region);
  ui.showTitle(true);
  audio.resume();
}

/** Teleport the train to a region's station behind a short fade. */
function warpTo(zi, opts = {}) {
  if (G.warping) return;
  G.warping = true;
  ui.fade(true);
  setTimeout(() => {
    const wasPlay = G.state !== 'title';
    if (player.mode === 'outside') player.boardTrain();
    placeTrainAtStation(zi);
    train.horn = false;
    audio.setHorn(false);
    if (wasPlay) {
      train.auto = G.mode === 'ride' && !player.driving ? train.auto : train.auto;
      if (train.auto) train.dwell = 3;
      ui.setAutoLabel(train.auto);
    }
    syncCamera(0);
    world.prime(camera.position, 3);
    tickSim(0.016, true);
    G.warping = false;
    ui.fade(false);
    if (wasPlay) ui.lastBanner = -1;
    if (opts.then) opts.then();
    else if (wasPlay) ui.toast(ZONES[zi].name, ZONES[zi].sub);
  }, 340);
}

function setAuto(on, announce = false) {
  if (train.auto === on) return;
  train.auto = on;
  if (on) { train.dwell = 0; train.skipStation = -1; } else { train.brakeIn = 0; }
  if (announce) ui.toast(on ? 'Autopilot engaged' : 'Autopilot off', on ? 'Sit back — press C to take over' : 'You have the controls');
  ui.setAutoLabel(on);
  if (audio.on) audio.click();
}

// ------------------------------------------------------------------ camera / sizing
function onResize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false);
  post.resize();
  $('c').style.width = w + 'px';
  $('c').style.height = h + 'px';
  camera.aspect = w / h;
  updateFov(camera.fov);
}

function updateFov(fov) {
  camera.fov = fov;
  camera.updateProjectionMatrix();
  const pxH = renderer.domElement.height;
  G.px = pxH / (2 * Math.tan(THREE.MathUtils.degToRad(fov) / 2));
  train.setViewScale(G.px);
}

function baseFov() {
  const a = camera.aspect;
  return a >= 1.4 ? 72 : lerp(96, 72, clamp((a - 0.55) / 0.85, 0, 1));
}

/** Title screen camera: a slow orbit around the engine. */
function titleCamera(t) {
  const loco = train.cars[0];
  const a = 0.5 + t * 0.1;
  const r = 20 + Math.sin(t * 0.17) * 3;
  _v.copy(loco.pos);
  camera.position.set(_v.x + Math.cos(a) * r, _v.y + 4.8 + Math.sin(t * 0.3) * 0.8, _v.z + Math.sin(a) * r);
  _v2.copy(_v).addScaledVector(loco.ay, 3.0).addScaledVector(loco.az, 5);
  camera.lookAt(_v2);
}

function syncCamera(dt) {
  if (G.state === 'title' || G.state === 'loading') {
    titleCamera(G.titleT);
    if (Math.abs(camera.fov - 55) > 0.01) updateFov(55);
  } else {
    camera.position.copy(player.camPos);
    camera.quaternion.copy(player.camQuat);
    if (Math.abs(camera.fov - player.fov) > 0.01) updateFov(player.fov);
  }
  camera.updateMatrixWorld();
}

// ------------------------------------------------------------------ simulation
let last = 0;
let simAcc = 0;

function controlTrain(dt, I) {
  const driving = player.driving;
  const outside = player.mode === 'outside';
  if (outside) {
    // the train waits at the platform
    train.throttle = 0;
    train.brakeIn = 1;
    train.horn = false;
    return;
  }
  // throttle
  let thr = 0;
  if (I.down('KeyR')) thr += 1;
  if (I.down('KeyF')) thr -= 1;
  if (driving) {
    if (I.down('KeyW') || I.down('ArrowUp')) thr += 1;
    if (I.down('KeyS') || I.down('ArrowDown')) thr -= 1;
    thr += -I.touch.my * 0.9;
  }
  thr = clamp(thr, -1, 1);
  const braking = I.down('KeyX') || (driving && I.down('Space'));
  if ((thr !== 0 || braking) && train.auto) setAuto(false, true);
  if (!train.auto) {
    if (thr > 0) train.throttle = clamp(train.throttle + thr * 0.42 * dt, 0, 1);
    else if (thr < 0) train.throttle = clamp(train.throttle + thr * 0.7 * dt, 0, 1);
    train.brakeIn = approach(train.brakeIn, braking ? 1 : 0, (braking ? 2.6 : 4.5) * dt);
  }
  // horn: hold
  train.horn = I.down('KeyH');
  if (train.horn !== prevHorn) { audio.setHorn(train.horn); prevHorn = train.horn; }
  if (I.hit('KeyB')) { train.bell = !train.bell; audio.setBell(train.bell); }
  if (I.hit('KeyL')) {
    train.lampMode = (train.lampMode + 1) % 3;
    ui.toast('Headlamp: ' + ['auto', 'on', 'off'][train.lampMode]);
    audio.click();
  }
  if (I.hit('KeyC')) setAuto(!train.auto, true);
  if (I.hit('KeyV')) {
    if (Math.abs(train.v) < 0.3) {
      train.dir = -train.dir;
      ui.toast('Reverser: ' + (train.dir > 0 ? 'forward' : 'reverse'));
      audio.click();
    } else ui.toast('Stop the train first', 'The reverser only moves at a standstill');
  }
}

function handleKeys(I) {
  if (I.hit('KeyT')) {
    if (player.mode === 'walk' || player.mode === 'seat' || player.mode === 'chase') {
      player.toggleChase();
      ui.hint('chase', player.mode === 'chase' ? 'Chase camera · drag to orbit · scroll to zoom · <kbd>T</kbd> to return' : '');
    }
  }
  if (I.hit('KeyM')) {
    G.muted = !G.muted;
    audio.muted = G.muted;
    audio.setVolumes(audio.musicVol, audio.sfxVol);
    ui.toast(G.muted ? 'Sound off' : 'Sound on');
  }
  if (I.hit('Escape') && G.state === 'play') { /* handled by Input.onEscape */ }
}

function handlePlayerEvents(talkable) {
  for (const e of player.events) {
    switch (e.type) {
      case 'jump': audio.jump(); break;
      case 'land': audio.land(); break;
      case 'sit': audio.click(); ui.hint('sit', 'Enjoy the view · <kbd>E</kbd> to stand up'); break;
      case 'sitDriver':
        audio.click();
        ui.hint('driver', 'W/S or R/F throttle · X or Space brake · H whistle · B bell · L lamp · C autopilot · V reverse');
        break;
      case 'stand':
        audio.click();
        if (G.firstWalk) {
          G.firstWalk = false;
          ui.hint('explore', 'Walk back through the carriages: coach, diner, lounge, observation deck. Sit down, grab a snack, change the music!');
        }
        break;
      case 'food': {
        audio.pop();
        const foods = ['Hot soup', 'A warm pretzel', 'Cocoa with marshmallows', 'A jam sandwich', 'Mystery stew (extra mystery)'];
        ui.toast('Yum! ' + foods[(G.time | 0) % foods.length], 'The chef beams at you');
        break;
      }
      case 'jukebox': {
        const m = audio.nextMood();
        ui.toast('Jukebox: ' + m.name, m.desc + ' · press E again for another mood');
        audio.click();
        break;
      }
      case 'binoculars':
        G.zoomForced = !G.zoomForced;
        ui.toast(G.zoomForced ? 'Binoculars up' : 'Binoculars down', 'Scroll or hold Z to zoom further');
        audio.click();
        break;
      case 'exit':
        G.wasAuto = train.auto;
        if (train.auto) { train.auto = false; ui.setAutoLabel(false); }
        audio.click();
        ui.hint('platform', 'Stretch your legs · collect the star on the platform · <kbd>E</kbd> by the door to climb back aboard');
        ui.toast(e.station.name + ' Station', 'The train will wait for you');
        break;
      case 'board':
        audio.click();
        if (G.wasAuto) { train.auto = true; train.dwell = 4; ui.setAutoLabel(true); }
        break;
      case 'toofar':
        if (boardingToastT <= 0) { ui.toast('That’s far enough', 'The train is the other way'); boardingToastT = 4; }
        break;
      default: break;
    }
  }
}

function handleTrainEvents() {
  for (const e of train.events) {
    if (e.type === 'stop') {
      G.stops++;
      const grade = e.grade;
      const names = ['Overshot!', 'Close enough', 'Nice stop!', 'Perfect stop!'];
      const m = Math.abs(e.error).toFixed(1);
      ui.toast(names[grade] + ' · ' + e.station.name, `${m} m ${e.error > 0 ? 'past' : 'short of'} the marker`);
      if (audio.on) audio.chime(grade);
      if (grade === 3) G.stopsPerfect++;
      if (!player.inside || player.driving) ui.hint('stopped', 'Walk to a door and press <kbd>E</kbd> to step out onto the platform');
    } else if (e.type === 'depart') {
      if (audio.on) audio.ding();
      ui.toast('Departing ' + e.station.name, 'Next stop on the line…');
    }
  }
  train.events.length = 0;
}

function tickSim(dt, force = false) {
  const I = input;
  const playing = G.state === 'play' || force;
  const time = G.time;
  if (G.state === 'title') G.titleT += dt;

  if (G.state === 'play') {
    controlTrain(dt, I);
    handleKeys(I);
    if (I.hit('KeyE') && player.prompt) player.prompt.act();
  } else if (G.state === 'title') {
    train.throttle = 0;
    train.brakeIn = 0;
  }
  if (boardingToastT > 0) boardingToastT -= dt;

  if (playing || G.state === 'title') {
    G.time += dt;
    train.update(dt, G.time);
  }

  // joints felt by the camera
  let joints = 0;
  if (G.state === 'play') {
    const ci = player.inside ? Math.max(0, player.carIndex) : 2;
    joints = train.jointsPassed(ci, lastDist, train.dist);
  }

  // player / camera
  if (G.state === 'play') {
    player.update(dt, I, {
      sensitivity: G.sens, zoomForced: G.zoomForced, baseFov: baseFov(), spaceIsBrake: player.driving,
      time: G.time, joints, shake: train.squeal * 0.8 + G.enclosure * 0.3, cabinSpeedMul: 1,
    });
    handlePlayerEvents();
    // binoculars let go when you walk away
    if (G.zoomForced) {
      const car = train.cars[4];
      if (player.carIndex !== 4 || player.mode !== 'walk' || Math.abs(player.u - (car.u0 + car.L / 2 + 7.4)) > 3.4) G.zoomForced = false;
    }
  }
  syncCamera(dt);

  // atmosphere
  let focusS;
  if (G.state === 'title' || G.state === 'loading') focusS = train.s - 10;
  else if (player.mode === 'outside') { track.nearest(player.world.x, player.world.z, near); focusS = near.s; }
  else if (player.mode === 'chase') focusS = train.s - train.length * 0.5;
  else focusS = train.s - player.u;
  lastFocusS = focusS;
  track.zoneWeights(focusS, weights);
  let enc = 0;
  {
    track.nearest(camera.position.x, camera.position.z, near);
    if (near.d < 4.6 && Math.abs(camera.position.y - near.y) < 9) {
      const ti = track.tunnelInfo(near.s);
      if (ti) enc = ti.m;
    }
  }
  G.enclosure = damp(G.enclosure, enc, 7, dt || 0.016);
  const focus = player.mode === 'chase' && G.state === 'play' ? train.cars[2].pos : camera.position;
  sky.update(dt, camera, weights, G.enclosure, focus, renderer);
  post.setAtmosphere(sky.state, G.enclosure);
  // keep the fog inside the streamed area
  const reach = (quality.viewChunks - 0.35) * CHUNK;
  if (scene.fog.far > reach) { scene.fog.far = reach; scene.fog.near = Math.min(scene.fog.near, reach * 0.3); }
  world.updateEnvironment(sky.time, sky.state, sky.state.sunDir);
  world.update(camera.position, G.state === 'play' ? 4.5 : 8);

  // the lamps and the cabin light respond to the world
  train.lightAuto = sky.state.lamp > 0.34 || G.enclosure > 0.35 ? 1 : 0;
  const wantInterior = (G.state === 'play' && player.inside) ? 1 : 0;
  G.interior = damp(G.interior, wantInterior, 6, dt || 0.016);
  train.setInterior(G.interior * (0.62 + 0.38 * G.enclosure));

  const dom = dominantZone();
  // visuals
  const cabNear = !(G.state === 'play') || (player.inside && player.carIndex <= 1) || player.mode === 'chase' || player.mode === 'outside';
  const mapNear = G.state === 'play' && player.inside && player.carIndex === 3;
  train.updateVisuals(dt, G.time, { music: audio && audio.on && audio.mood !== 4, accent: ZONES[dom].accent, cabNear, mapNear });
  let bubble = null;
  if (G.state === 'play') {
    const ev = stars.update(dt, G.time, player);
    for (const e of ev) {
      audio.star(e.n);
      if (e.n === 1 || e.n % 10 === 0 || e.n === stars.total) ui.toast('★ ' + e.n + ' / ' + stars.total, e.n === stars.total ? 'Every star found — you’re a legend!' : 'Golden stars hide all along the line');
      else $('stars').animate([{ transform: 'scale(1.25)' }, { transform: 'scale(1)' }], { duration: 260, easing: 'ease-out' });
    }
    bubble = passengers.update(dt, G.time, player, weights, I.hit('KeyE') && !player.prompt);
    handleTrainEvents();
  } else {
    passengers.update(dt, G.time, { x: 99, u: 99, inside: false, mode: 'walk', yaw: 0, seat: null }, weights, false);
    train.events.length = 0;
  }
  const vis = G.state === 'play' && player.mode === 'chase' ? 1 : 1;
  particles.update(G.time, camera.position, weights, G.px, vis * (1 - 0.9 * G.enclosure));

  // audio
  if (audio.on && G.state === 'play') {
    const loco = train.cars[0];
    const dist = camera.position.distanceTo(loco.pos);
    if (train.chuffs !== lastChuffs) {
      const n = Math.min(3, train.chuffs - lastChuffs);
      lastChuffs = train.chuffs;
      if (n > 0 && Math.abs(train.v) + train.throttle > 0.1) audio.chuff(clamp((0.35 + 0.65 * (0.4 + 0.6 * train.throttle)) / (1 + dist / 45), 0.1, 1));
    }
    if (joints > 0 && Math.abs(train.v) > 1) {
      const n = Math.min(3, joints);
      for (let k = 0; k < n; k++) audio.clack(clamp(Math.abs(train.v) / 24, 0.2, 1) * (player.inside ? 1 : 0.6));
    }
    if (player.footstep) audio.step(player.mode === 'outside' ? 'stone' : 'wood', 1);
    const car = train.cars[4];
    const deck = player.inside && player.carIndex === 4 && player.u - (car.u0 + car.L / 2) > 4.9;
    audio.update(dt, {
      speed: train.v, throttle: train.throttle, brake: train.brake, squeal: train.squeal, inside: player.inside && !deck,
      enclosure: G.enclosure, playerU: dist, weights, deck,
    });
  }
  lastChuffs = train.chuffs;
  lastDist = train.dist;

  // HUD
  if (G.state === 'play') {
    if (dom !== ui.lastBanner && weights[dom] > 0.55) ui.banner(dom);
    const ns = track.nextStation(train.s);
    const e0 = track.delta(train.s, ns.station.stopS);
    const prevSt = nearestStopDelta();
    const atStation = Math.abs(prevSt) < 40 && Math.abs(train.v) < 0.5;
    if (player.driving && ns.dist < 380 && hintShownStation !== ns.station.index && train.v > 4 && !train.auto) {
      hintShownStation = ns.station.index;
      ui.hint('st' + ns.station.index, `${ns.station.name} Station ahead · ease off and brake gently with <kbd>X</kbd> · stop at the marker on the platform`);
    }
    const s = {
      v: train.v, throttle: train.throttle, brake: train.brake, lamp: train.headlight.intensity > 30, auto: train.auto, dir: train.dir, bell: train.bell,
      prompt: player.prompt, next: ns, dwell: train.dwell, atStation, stars: stars.count, starsTotal: stars.total,
      crosshair: player.mode !== 'chase' && (input.locked || input.dragging), zoom: player.zoomAmt || 0,
      sHead: train.s, time: G.time, trainLength: train.length, bubble: null,
    };
    if (bubble) {
      _v.copy(bubble.pos).project(camera);
      if (_v.z < 1 && _v.z > -1 && Math.abs(_v.x) < 1.2 && Math.abs(_v.y) < 1.2) {
        s.bubble = { name: bubble.name, text: bubble.text, x: (_v.x * 0.5 + 0.5) * innerWidth, y: (-_v.y * 0.5 + 0.5) * innerHeight };
      }
    }
    void e0;
    ui.update(dt, s);
  }
}

function dominantZone() {
  let zi = 0, zb = 0;
  for (let i = 0; i < ZONE_COUNT; i++) if (weights[i] > zb) { zb = weights[i]; zi = i; }
  return zi;
}

function nearestStopDelta() {
  let best = 1e9;
  for (const st of track.stations) {
    const d = track.delta(train.s, st.stopS);
    if (Math.abs(d) < Math.abs(best)) best = d;
  }
  return best;
}

// ------------------------------------------------------------------ frame loop
const frameTimes = [];
let perfClock = 0;
let lowTime = 0;
let highTime = 0;
let cooldown = 8;

function frame(now) {
  requestAnimationFrame(frame);
  let dt = (now - last) / 1000;
  last = now;
  if (!(dt > 0)) dt = 0.016;
  const rawDt = dt;
  dt = Math.min(dt, 0.05);
  G.fps = lerp(G.fps, 1 / Math.max(rawDt, 1e-3), 0.06);

  if (G.state === 'play' || G.state === 'title') tickSim(dt);
  else if (G.state === 'pause') syncCamera(0);
  input.endFrame();

  if (G.state === 'play' && G.autoQuality) adaptQuality(rawDt);
  renderFrame();
}

function renderFrame() {
  // test hook: a fixed camera for screenshots (window.__camOverride = {px,py,pz,lx,ly,lz,fov})
  const o = window.__camOverride;
  if (o) {
    camera.position.set(o.px, o.py, o.pz);
    camera.lookAt(o.lx, o.ly, o.lz);
    if (o.fov && o.fov !== camera.fov) { camera.fov = o.fov; camera.updateProjectionMatrix(); }
    camera.updateMatrixWorld();
  }
  if (post.enabled) post.render(scene, camera, sky.time);
  else { renderer.info.reset(); renderer.render(scene, camera); }
  return renderer.info.render;
}

function adaptQuality(rawDt) {
  if (rawDt > 0.5) return; // a hitch from loading or a tab switch, not a trend
  perfClock += rawDt;
  cooldown -= rawDt;
  frameTimes.push(rawDt);
  if (frameTimes.length > 90) frameTimes.shift();
  if (perfClock < 1) return;
  perfClock = 0;
  const avg = frameTimes.reduce((a, b) => a + b, 0) / frameTimes.length;
  if (avg > 1 / 31) { lowTime += 1; highTime = 0; }
  else if (avg < 1 / 52) { highTime += 1; lowTime = Math.max(0, lowTime - 1); }
  else { lowTime = Math.max(0, lowTime - 1); highTime = Math.max(0, highTime - 0.5); }
  if (cooldown > 0) return;
  // on screens denser than 1 pixel per CSS pixel, spend the surplus first (the sharpening step keeps the picture crisp);
  // after that give up features rather than pixels, so the world never turns blocky
  if (lowTime >= 2) {
    if (G.res > resFloor() + 0.01) applyRes(G.res - 0.12);
    else if (G.level > 0) { applyLevel(G.level - 1); applyRes(0.9); }
    lowTime = 0; cooldown = 4; frameTimes.length = 0;
  } else if (highTime >= 7) {
    if (G.res < 0.999) applyRes(G.res + 0.08);
    else if (G.level < 2) { applyLevel(G.level + 1); applyRes(0.86); cooldown = 6; }
    highTime = 0; cooldown = Math.max(cooldown, 3); frameTimes.length = 0;
  }
}

// ------------------------------------------------------------------ test and debug hooks
window.__game = {
  get state() { return G.state; },
  G, params,
  get three() { return { renderer, scene, camera }; },
  get sys() { return { track, field, sky, world, train, player, stars, passengers, particles, audio, ui, input, post }; },
  start: (mode = 'drive', zone = 0) => startGame(mode, zone, true),
  warp: (i) => warpTo(i),
  /** Force a quality level (0 low, 1 medium, 2 high) - for tests. */
  setLevel: (i) => applyLevel(i),
  /** Advance the simulation without rendering (for tests). */
  advance(seconds, step = 1 / 30) {
    let t = 0;
    while (t < seconds) { tickSim(step); input.endFrame(); t += step; }
  },
  key(code, down = true) { if (down) input.press(code); else input.release(code); },
  tap(code) { input.tap(code); },
  render() { return renderFrame(); },
  /** Feed the auto-quality controller synthetic frames of `dt` seconds for `seconds` seconds, for tests. */
  adapt(dt, seconds) { for (let t = 0; t < seconds; t += dt) adaptQuality(dt); return this.perf(); },
  /** Auto-quality bookkeeping, for tests. */
  perf() { return { perfClock, lowTime, highTime, cooldown, frames: frameTimes.length, res: G.res, level: G.level, floor: resFloor() }; },
  info() {
    return {
      state: G.state, mode: player.mode, s: train.s, v: train.v, throttle: train.throttle, brake: train.brake, auto: train.auto,
      u: player.u, x: player.x, car: player.carIndex, prompt: player.prompt && player.prompt.text, stars: stars.count,
      zone: dominantZone(), enclosure: G.enclosure, fps: G.fps, level: G.level, chunks: world.chunks.size, calls: renderer.info.render.calls, tris: renderer.info.render.triangles,
    };
  },
};

boot().catch((e) => {
  console.error(e);
  fail('Something derailed: ' + (e && e.message ? e.message : e));
});
