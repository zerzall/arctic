// All sound is made on the spot: slow chords, bells, wind, water, rain, birds and footsteps. Every place has its own mood:
// its chords, how many bells ring in it, and what else can be heard there.
import { random } from './world.js';
import { time } from './shading.js';
import { between } from './song.js';

export function createAudio() {
  let ctx = null, master, river, falls, leaves, fire, rain, drops, gust, hollow, far_, wall, stones = [], flight = 0, nextEvent = 0, nextTick = 0, nextRoll = 0, nextWoodpecker = 0, nextPop = 0, nextChime = 0, nextChirp = 0, noiseBuffer, bells, quiet = false, next = 0, bar = 0, band, played = 0, ticks = 0;
  const rnd = random(17);
  const hz = n => 440 * 2 ** ((n - 69) / 12);
  // For each mood four chords, the bell notes that suit them, how strong the chords are, how many bells, and how much of a thumb harp.
  const MOODS = {
    valley: { chords: [[38, 57, 62, 66, 69], [40, 56, 59, 64, 71], [35, 54, 59, 62, 69], [43, 55, 62, 66, 71]], bells: [[74, 78, 81, 85, 88], [76, 80, 83, 88], [71, 78, 81, 86], [74, 79, 83, 86, 90]], pad: 1, ring: 0.55, harp: 0 }, // a gentle turn around D lydian
    night: { chords: [[38, 57, 60, 64, 69], [34, 53, 60, 62, 69], [41, 55, 60, 64, 67], [36, 55, 58, 62, 67]], bells: [[69, 72, 76, 81], [70, 74, 77, 81], [72, 76, 79, 84], [70, 74, 79, 82]], pad: 1, ring: 0.36, harp: 0 },
    town: { chords: [[43, 55, 59, 62, 69], [42, 57, 62, 66, 69], [40, 55, 59, 66, 67], [36, 55, 60, 64, 71]], bells: [[74, 79, 83, 86], [74, 78, 81, 86], [71, 76, 79, 83], [72, 76, 79, 83, 88]], pad: 0.8, ring: 0.2, harp: 0.7 },
    high: { chords: [[45, 64, 69, 71, 76], [43, 62, 69, 71, 74], [38, 62, 64, 69, 78], [40, 59, 66, 71, 76]], bells: [[81, 83, 88, 93], [83, 86, 90, 95], [81, 86, 88, 93], [83, 88, 90, 95]], pad: 0.9, ring: 0.42, harp: 0 },
    gloam: { chords: [[37, 56, 61, 64, 71], [33, 57, 61, 64, 68], [35, 54, 59, 66, 73], [33, 52, 61, 63, 68]], bells: [[73, 76, 80], [73, 76, 81], [71, 78, 83], [73, 75, 80]], pad: 0.8, ring: 0.14, harp: 0 },
    hush: { chords: [[38, 57, 62, 64, 69], [43, 57, 62, 66, 69], [40, 59, 62, 66, 69], [45, 57, 61, 64, 71]], bells: [[74, 81], [74, 78], [76, 83], [73, 76]], pad: 0.42, ring: 0.12, harp: 0 },
    deep: { chords: [[36, 55, 62, 67, 71], [32, 56, 63, 67, 70], [34, 53, 62, 65, 72], [29, 53, 60, 67, 72]], bells: [[79, 83, 86], [80, 82, 87], [77, 82, 86], [79, 84, 89]], pad: 1, ring: 0.3, harp: 0 },
  };
  MOODS.shore = { chords: [[41, 57, 60, 64, 72], [43, 59, 62, 64, 71], [45, 60, 64, 67, 71], [40, 55, 59, 64, 67]], bells: [[84, 88, 91], [83, 86, 91, 95], [84, 88, 95], [79, 83, 88]], pad: 0.7, ring: 0.16, harp: 0.34 };
  MOODS.mother = { chords: [[33, 52, 57, 64, 71], [38, 54, 57, 62, 69], [31, 50, 57, 62, 66], [35, 54, 59, 62, 69]], bells: [[76, 81, 83, 88], [78, 81, 86, 90], [74, 81, 85, 86], [74, 78, 83, 90]], pad: 1.1, ring: 0.3, harp: 0.16 };
  const SCALE = [62, 64, 66, 69, 71, 74, 76]; // of the seven stones, and the pictures in the stars

  function start() {
    if (ctx) { ctx.resume?.(); return; }
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return;
    ctx = new Context();
    ctx.resume?.();
    master = ctx.createGain();
    master.gain.value = 0;
    const limiter = ctx.createDynamicsCompressor();
    master.connect(limiter).connect(ctx.destination);
    master.gain.linearRampToValueAtTime(quiet ? 0 : 0.8, ctx.currentTime + 3);

    noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
    const d = noiseBuffer.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = rnd() * 2 - 1;

    // One soft echoing hall for the music.
    const hall = ctx.createConvolver(), tail = ctx.createBuffer(2, ctx.sampleRate * 3.5, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const t = tail.getChannelData(c);
      for (let i = 0; i < t.length; i++) t[i] = (rnd() * 2 - 1) * (1 - i / t.length) ** 3.2;
    }
    hall.buffer = tail;
    const wet = ctx.createGain();
    wet.gain.value = 0.5;
    bells = ctx.createGain();
    bells.gain.value = 0.5;
    bells.connect(hall).connect(wet).connect(master);
    bells.connect(master);

    band = ctx.createGain(); // the players in the cantina
    band.gain.value = 0;
    wall = ctx.createBiquadFilter(); // through rock and leaves only the low notes carry
    wall.type = 'lowpass';
    wall.frequency.value = 9000;
    band.connect(wall).connect(master);
    { const echo = ctx.createGain(); echo.gain.value = 0.55; wall.connect(echo).connect(hall); }

    // Rain is a great many small drops: some on leaves, some in puddles.
    const drip = ctx.createBuffer(2, ctx.sampleRate * 4, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const out = drip.getChannelData(c);
      for (let k = 0; k < 520; k++) {
        const from = Math.floor(rnd() * out.length), round = rnd() < 0.35, f = round ? 700 + rnd() * 1500 : 0, level = rnd() ** 3 * (round ? 0.5 : 0.9), length = (round ? 0.03 : 0.007) * (0.6 + rnd()) * ctx.sampleRate;
        for (let i = 0; i < length * 4; i++) out[(from + i) % out.length] += level * Math.exp(-i / length) * (f ? Math.sin(i / ctx.sampleRate * 6.283 * f * (1 + i / length * 0.12)) : rnd() * 2 - 1);
      }
    }
    const bed = (frequency, q, level, type = 'bandpass', buffer = noiseBuffer) => {
      const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      s.buffer = buffer;
      s.loop = true;
      s.playbackRate.value = 0.8 + rnd() * 0.3;
      f.type = type;
      f.frequency.value = frequency;
      f.Q.value = q;
      g.gain.value = level;
      s.connect(f).connect(g).connect(master);
      s.start(0, rnd() * 2);
      return { f, g };
    };
    leaves = bed(420, 0.5, 0.035);
    fire = bed(210, 0.4, 0, 'lowpass');
    const lfo = ctx.createOscillator(), depth = ctx.createGain();
    lfo.frequency.value = 0.07;
    depth.gain.value = 0.018;
    lfo.connect(depth).connect(leaves.g.gain);
    lfo.start();
    river = bed(900, 0.6, 0);
    falls = bed(520, 0.3, 0, 'lowpass');
    rain = bed(5200, 0.2, 0, 'lowpass');
    drops = bed(6500, 0.2, 0, 'lowpass', drip);
    gust = bed(500, 0.6, 0);
    hollow = bed(170, 0.8, 0, 'lowpass'); // the breath of caves and deep halls
    far_ = bed(300, 0.5, 0, 'lowpass');
    stones = SCALE.map((n, k) => {
      const g = ctx.createGain(), shake = ctx.createOscillator(), depth = ctx.createGain();
      g.gain.value = 0;
      shake.frequency.value = 0.21 + k * 0.047;
      depth.gain.value = 7;
      shake.connect(depth);
      shake.start();
      for (const [half, level] of [[-12, 1], [0, 0.42], [7.02, 0.12], [12.03, 0.1]]) { const o = ctx.createOscillator(), l = ctx.createGain(); o.frequency.value = hz(n + half); depth.connect(o.detune); l.gain.value = level; o.connect(l).connect(g); o.start(); }
      g.connect(bells);
      return g;
    });
    next = ctx.currentTime + 0.4;
  }

  function tone(note, at, length, level, type = 'sine', attack = 0.01, out = bells) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.value = hz(note);
    o.detune.value = (rnd() - 0.5) * 8;
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(level, at + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, at + length);
    o.connect(g).connect(out);
    o.start(at);
    o.stop(at + length + 0.05);
  }
  /** A long note that comes and goes like breath, and leaves as the next one comes. */
  function held(note, at, length, level, type) {
    const o = ctx.createOscillator(), g = ctx.createGain(), sway = level * (0.8 + rnd() * 0.4);
    o.type = type;
    o.frequency.value = hz(note);
    o.detune.value = (rnd() - 0.5) * 8;
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(level, at + 3.6);
    g.gain.linearRampToValueAtTime(sway, at + length * 0.7);
    g.gain.linearRampToValueAtTime(level * 0.8, at + length);
    g.gain.linearRampToValueAtTime(0, at + length + 4);
    o.connect(g).connect(bells);
    o.start(at);
    o.stop(at + length + 4.05);
  }
  function bell(note, at, level) {
    tone(note, at, 3.4, level, 'sine', 0.006);
    tone(note + 12, at, 1.6, level * 0.35, 'sine', 0.004);
    tone(note + 19.02, at, 0.7, level * 0.16, 'sine', 0.003);
  }
  function bird(at) {
    const kind = rnd();
    if (kind < 0.24) { const out = aside(), f = 2100 + rnd() * 900; for (let i = 0, n = 7 + Math.floor(rnd() * 7); i < n; i++) chirp(at + i * 0.062, f * (1 + 0.06 * (i % 2)), f * (1.1 - i * 0.012), 0.05, 0.02 * Math.sin(Math.PI * (i + 0.7) / (n + 0.4)), 'sine', out); return; } // a trill
    if (kind < 0.44) { const f = 1250 + rnd() * 500, b = some([0.84, 0.75, 1.26]); chirp(at, f, f, 0.32, 0.026, 'sine', bells); chirp(at + 0.4, f * b, f * b * 0.985, 0.55, 0.026, 'sine', bells); return; } // two long notes
    const f0 = 1700 + rnd() * 1500, notes = 2 + Math.floor(rnd() * 4), pan = ctx.createStereoPanner?.() || ctx.createGain();
    if (pan.pan) pan.pan.value = rnd() * 1.6 - 0.8;
    pan.connect(bells);
    for (let i = 0; i < notes; i++) {
      const o = ctx.createOscillator(), g = ctx.createGain(), t = at + i * (0.13 + rnd() * 0.08);
      o.frequency.setValueAtTime(f0 * (1 + rnd() * 0.2), t);
      o.frequency.exponentialRampToValueAtTime(f0 * (0.7 + rnd() * 0.7), t + 0.1);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.035, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
      o.connect(g).connect(pan);
      o.start(t);
      o.stop(t + 0.15);
    }
  }

  const aside = () => { const pan = ctx.createStereoPanner?.() || ctx.createGain(); if (pan.pan) pan.pan.value = rnd() * 1.7 - 0.85; pan.connect(master); return pan; };
  function chirp(at, from, to, length, level, type, out) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(from, at);
    o.frequency.linearRampToValueAtTime(to, at + length);
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(level, at + length * 0.25);
    g.gain.linearRampToValueAtTime(0, at + length);
    o.connect(g).connect(out);
    o.start(at);
    o.stop(at + length + 0.02);
  }
  function cricket(at, level) { const out = aside(), f = 3900 + rnd() * 900; for (let i = 0, n = 3 + Math.floor(rnd() * 3); i < n; i++) chirp(at + i * 0.055, f, f * 1.02, 0.034, level * (0.5 + rnd() * 0.5), 'sine', out); }
  function frog(at, level) { const out = aside(), f = 150 + rnd() * 130; for (let i = 0; i < 2; i++) chirp(at + i * 0.2, f, f * (i ? 1.5 : 1.15), 0.15, level, 'triangle', out); }
  function owl(at) { const f = 300 + rnd() * 60; for (const [t, l] of [[0, 0.22], [0.42, 0.16], [0.62, 0.5]]) chirp(at + t, f * 1.03, f * 0.95, l, 0.03, 'sine', bells); }

  /** A plucked string: bright at first, then soft. */
  function pluck(note, at, length, level) {
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.Q.value = 1.2;
    f.frequency.setValueAtTime(hz(note) * 7, at);
    f.frequency.exponentialRampToValueAtTime(hz(note) * 1.6, at + length * 0.6);
    f.connect(band);
    tone(note, at, length, level, 'sawtooth', 0.004, f);
    tone(note + 0.05, at, length * 1.2, level * 0.7, 'triangle', 0.004, band);
  }
  function skin(at, low, level) {
    const o = ctx.createOscillator(), g = ctx.createGain(), f = low ? 92 : 210;
    o.frequency.setValueAtTime(f * 1.7, at);
    o.frequency.exponentialRampToValueAtTime(f, at + 0.06);
    g.gain.setValueAtTime(level, at);
    g.gain.exponentialRampToValueAtTime(0.0001, at + (low ? 0.34 : 0.17));
    o.connect(g).connect(band);
    o.start(at);
    o.stop(at + 0.4);
    hiss(at, low ? 500 : 1900, 0.05, level * (low ? 0.35 : 0.6));
  }
  function hiss(at, frequency, length, level) {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuffer;
    f.type = 'bandpass';
    f.frequency.value = frequency;
    f.Q.value = 1.1;
    g.gain.setValueAtTime(level, at);
    g.gain.exponentialRampToValueAtTime(0.0001, at + length);
    s.connect(f).connect(g).connect(band);
    s.start(at, rnd() * 2.5, length + 0.02);
  }
  /** A voice without words: a rich tone through the shapes a mouth makes, going from "oh" to "ah" and back. */
  function sing(note, at, length, level) {
    const out = ctx.createGain(), sources = [-6, 5].map(cents => { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(hz(note) * 0.965, at); o.frequency.exponentialRampToValueAtTime(hz(note), at + 0.09); o.detune.value = cents; return o; });
    const shake = ctx.createOscillator(), depth = ctx.createGain(), open = rnd();
    shake.frequency.value = 5.3;
    depth.gain.setValueAtTime(0, at);
    depth.gain.linearRampToValueAtTime(length > 0.7 ? 26 : 9, at + Math.min(0.7, length));
    shake.connect(depth);
    for (const [from, to, q, k] of [[480, 760, 6, 1], [900, 1220, 8, 0.55], [2750, 2900, 9, 0.2], [3600, 3700, 9, 0.08]]) {
      const f = ctx.createBiquadFilter(), g = ctx.createGain();
      f.type = 'bandpass';
      f.Q.value = q;
      f.frequency.setValueAtTime(from + (to - from) * open * 0.4, at);
      f.frequency.linearRampToValueAtTime(from + (to - from) * (0.5 + open * 0.5), at + Math.min(0.3, length * 0.5));
      f.frequency.linearRampToValueAtTime(from + (to - from) * 0.3, at + length);
      g.gain.value = k;
      for (const o of sources) o.connect(f);
      f.connect(g).connect(out);
    }
    out.gain.setValueAtTime(0, at);
    out.gain.linearRampToValueAtTime(level, at + 0.07);
    out.gain.setValueAtTime(level * 0.9, at + Math.max(0.08, length - 0.1));
    out.gain.linearRampToValueAtTime(0, at + length + 0.05);
    out.connect(band);
    for (const o of [...sources, shake]) { if (o !== shake) depth.connect(o.detune); o.start(at); o.stop(at + length + 0.1); }
  }
  /** The next moment of the cantina's song. */
  function perform(now) {
    const from = Math.max(played, time.value), to = time.value + 0.35;
    if (to <= from) { if (played > time.value + 1) played = time.value; return; }
    for (const [after, what, note, length, k] of between(from, to)) {
      const at = Math.max(now + 0.01, now + from - time.value + after + 0.05);
      if (what === 'voice') sing(note, at, length, 0.42 * k);
      else if (what === 'solo') { pluck(note, at, Math.max(0.7, length * 1.4), 0.12 * k); pluck(note - 12, at, Math.max(0.6, length), 0.05 * k); }
      else if (what === 'lute') pluck(note, at, length, 0.034 * k);
      else if (what === 'harp') tone(note, at, length, 0.045 * k, 'triangle', 0.005, band);
      else if (what === 'bass') { tone(note - 12, at, length, 0.2 * k, 'triangle', 0.01, band); tone(note, at, length * 0.6, 0.07 * k, 'sine', 0.006, band); }
      else if (what === 'shake') hiss(at, 6200, 0.05, 0.035 * k);
      else skin(at, what === 'low', (what === 'low' ? 0.4 : 0.15) * k);
    }
    played = to;
  }

  /** A dry snap from the fire. */
  function pop(at, level) {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuffer;
    f.type = 'bandpass';
    f.frequency.value = 1400 + rnd() * 2600;
    f.Q.value = 2.5;
    g.gain.setValueAtTime(level, at);
    g.gain.exponentialRampToValueAtTime(0.0001, at + 0.02 + rnd() * 0.05);
    s.connect(f).connect(g).connect(master);
    s.start(at, rnd() * 2.5, 0.1);
  }
  /** A noise that swells and fades: a page, a wing of cloth, thunder far off. */
  function breath(at, length, level, from, to, type = 'bandpass', out = master, peak = 0.35) {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuffer;
    s.loop = true;
    f.type = type;
    f.Q.value = 0.8;
    f.frequency.setValueAtTime(from, at);
    f.frequency.linearRampToValueAtTime(to, at + length);
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(level, at + length * peak);
    g.gain.linearRampToValueAtTime(0, at + length);
    s.connect(f).connect(g).connect(out);
    s.start(at, rnd() * 2.5);
    s.stop(at + length + 0.05);
  }
  function thunder(at) { const long = 4 + rnd() * 4; breath(at, long, 0.5, 130, 60, 'lowpass', master, 0.16 + rnd() * 0.2); for (let i = 0; i < 3; i++) breath(at + rnd() * long * 0.6, 0.9 + rnd() * 1.4, 0.3 * rnd(), 190, 70, 'lowpass', master, 0.2); }
  /** Someone talking a few rooms away: the tune of speech without its words. */
  function mutter(at, level) {
    const out = aside(), low = rnd() < 0.5, f0 = low ? 105 + rnd() * 30 : 185 + rnd() * 50, n = 3 + Math.floor(rnd() * 6);
    let t = at;
    for (let i = 0; i < n; i++) {
      const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(), length = 0.09 + rnd() * 0.13, pitch = f0 * (1.12 - 0.22 * i / n + rnd() * 0.12);
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(pitch, t);
      o.frequency.linearRampToValueAtTime(pitch * (0.94 + rnd() * 0.1), t + length);
      f.type = 'bandpass';
      f.Q.value = 2.2;
      f.frequency.setValueAtTime(350 + rnd() * 300, t);
      f.frequency.linearRampToValueAtTime(420 + rnd() * 500, t + length);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(level * (0.6 + rnd() * 0.6), t + 0.03);
      g.gain.linearRampToValueAtTime(0, t + length);
      o.connect(f).connect(g).connect(out);
      o.start(t);
      o.stop(t + length + 0.02);
      t += length + 0.02 + (rnd() < 0.2 ? 0.16 : 0.03) * rnd();
    }
  }
  /** A drop falling into still water somewhere in the dark. */
  function drop(at, level) { const f = 700 + rnd() * 900; chirp(at, f, f * 1.9, 0.045, level, 'sine', bells); if (rnd() < 0.4) chirp(at + 0.09 + rnd() * 0.08, f * 1.2, f * 2, 0.03, level * 0.4, 'sine', bells); }
  function bubble(at, level) { const f = 260 + rnd() * 380; for (let i = 0, n = 2 + Math.floor(rnd() * 5); i < n; i++) chirp(at + i * (0.05 + rnd() * 0.05), f * (1 + i * 0.09), f * (1.5 + i * 0.1), 0.05, level * (1 - i / n), 'sine', bells); }
  /** A mushroom struck like a bar of soft wood. */
  function knock(note, at, level) { tone(note, at, 0.9, level, 'sine', 0.003); tone(note + 24.2, at, 0.16, level * 0.3, 'sine', 0.002); tone(note + 12, at, 0.3, level * 0.25, 'triangle', 0.002); }
  function harp(note, at, level) { tone(note, at, 1.8, level, 'triangle', 0.003); tone(note + 12.03, at, 0.7, level * 0.4, 'sine', 0.002); tone(note + 28, at, 0.08, level * 0.35, 'sine', 0.001); }
  const some = list => list[Math.floor(rnd() * list.length)];
  /** What happens in a place now and then. Returns how long until the next time. */
  const HAPPENS = {
    town: (t, night) => { if (rnd() < 0.62 * (1 - night * 0.7)) mutter(t + 0.05, 0.02 * (0.4 + rnd())); else if (rnd() < 0.4) creak(t + 0.05); else if (rnd() < 0.4) for (let i = 0; i < 2; i++) tone(96 + rnd() * 6, t + 0.05 + i * 0.13, 0.35, 0.008, 'sine', 0.002); return 0.8 + rnd() * 3.4; }, // cups, boards, neighbours
    library: t => { if (rnd() < 0.7) { breath(t + 0.05, 0.28 + rnd() * 0.15, 0.03, 2600, 5200, 'bandpass', bells); if (rnd() < 0.5) breath(t + 0.32, 0.1, 0.02, 1400, 900, 'bandpass', bells); } else creak(t); return 3 + rnd() * 8; },
    cave: t => { drop(t + 0.03, 0.03 * (0.3 + rnd())); if (rnd() < 0.12) breath(t, 5, 0.03, 160, 260, 'lowpass'); return 0.7 + rnd() * 3; },
    gloam: t => { const n = 1 + Math.floor(rnd() * 3), notes = [49, 52, 54, 56, 59, 61, 64, 66]; for (let i = 0; i < n; i++) knock(some(notes), t + 0.05 + i * some([0.24, 0.36, 0.48]), 0.09 * (0.5 + rnd() * 0.5)); return 0.9 + rnd() * 2.2; },
    wishes: t => { const n = 2 + Math.floor(rnd() * 3); for (let i = 0; i < n; i++) tone(some([88, 90, 93, 95, 98, 100, 102]), t + 0.05 + i * (0.07 + rnd() * 0.1), 2.2, 0.009 + rnd() * 0.009, 'sine', 0.12); return 1.2 + rnd() * 3; },
    moon: t => { const n = some([79, 83, 86, 90, 91]); for (const d of [0, 0.09, 12.05]) tone(n + d, t + 0.05, 6, d > 1 ? 0.006 : 0.014, 'sine', 1.4); return 2 + rnd() * 4; },
    mother: t => { // her slow heart, wood that gives in the wind far above, and drops of light
      for (const [d, l] of [[0, 1], [0.42, 0.6]]) { tone(38, t + 0.05 + d, 0.9, 0.07 * l, 'sine', 0.05); tone(50, t + 0.05 + d, 0.5, 0.028 * l, 'triangle', 0.03); }
      if (rnd() < 0.3) creak(t + 1.4);
      if (rnd() < 0.7) for (let i = 0, n = 1 + Math.floor(rnd() * 3); i < n; i++) tone(some([81, 83, 86, 88, 90, 93]), t + 1 + rnd() * 2.6, 3, 0.008 + rnd() * 0.006, 'sine', 0.06);
      return 4.4; },
    ruin: t => { if (rnd() < 0.6) bubble(t + 0.03, 0.03 * (0.4 + rnd())); else tone(some([55, 62, 67, 71]) + 12, t + 0.05, 5, 0.018, 'sine', 0.8); return 0.8 + rnd() * 2.8; },
    shore: t => { // a wave comes in, breaks and draws back; a gull now and then
      const l = 0.16 + rnd() * 0.12; breath(t, 3.4, l, 260, 900, 'bandpass', master, 0.55); breath(t + 1.7, 3.2, l * 0.5, 2400, 1100, 'bandpass', master, 0.12); breath(t, 4.6, l * 0.8, 120, 190, 'lowpass', master, 0.5);
      if (rnd() < 0.3) for (let i = 0, n = 2 + Math.floor(rnd() * 4), f = 1250 + rnd() * 350; i < n; i++) chirp(t + 1.5 + i * 0.27, f * (1 - i * 0.04), f * 0.66, 0.19, 0.011, 'triangle', bells);
      return 3 + rnd() * 1.6; },
    shell: t => { const l = 0.13 + rnd() * 0.08; breath(t, 5, l, 210, 420, 'bandpass', bells, 0.5); tone(some([53, 60, 64, 67]), t + 0.6, 5, 0.03, 'sine', 1.3); return 3.4 + rnd() * 1.6; },
    high: t => { breath(t, 3 + rnd() * 3, 0.03 + rnd() * 0.03, 380, 700, 'bandpass', master, 0.5); return 3 + rnd() * 5; },
  };
  /** Rope and board giving under a step. */
  function creak(at) {
    const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(), f0 = 95 + rnd() * 70;
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(f0, at);
    o.frequency.linearRampToValueAtTime(f0 * (1.15 + rnd() * 0.35), at + 0.22);
    f.type = 'bandpass';
    f.frequency.value = 620 + rnd() * 380;
    f.Q.value = 7;
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(0.05, at + 0.06);
    g.gain.exponentialRampToValueAtTime(0.0001, at + 0.26);
    o.connect(f).connect(g).connect(bells);
    o.start(at);
    o.stop(at + 0.3);
  }

  return {
    start,
    get quiet() { return quiet; },
    mute(on) {
      quiet = on;
      if (ctx) master.gain.setTargetAtTime(on ? 0 : 0.8, ctx.currentTime, 0.15);
    },
    pause(on) {
      if (ctx) (on ? ctx.suspend() : ctx.resume()).catch?.(() => {});
    },
    /** How far off the sounds of the valley are, how high up she stands, what place it is and what the sky does. */
    update({ river: riverGap, falls: fallsGap, fire: fireGap, height, music = 0, muffled = 0, under = false, night = 0, dawn = 0, place = 'wood', wet = 0, cover = 0, humming = null, stonesGap = 99 }) {
      if (!ctx || ctx.state !== 'running') return;
      const now = ctx.currentTime, closed = under || place === 'ruin' || place === 'moon', indoors = closed || place === 'library' || place === 'mother' || place === 'shore' || place === 'shell'; // no wood and no birds of the wood in any of them
      band.gain.setTargetAtTime(Math.min(1, music * 1.15), now, 0.25);
      wall.frequency.setTargetAtTime(muffled > 0 ? 9000 * 0.075 ** muffled : 9000, now, 0.4);
      if (music > 0.012) perform(now);
      river.g.gain.setTargetAtTime(closed ? 0 : 0.075 * Math.exp(-riverGap / 11), now, 0.4);
      falls.g.gain.setTargetAtTime(closed ? 0 : 0.42 * Math.exp(-fallsGap / 24), now, 0.4);
      leaves.g.gain.setTargetAtTime(indoors ? 0.004 : height > 9 ? 0.075 : 0.035, now, 1.2); // windier up in the crowns
      hollow.g.gain.setTargetAtTime(place === 'ruin' ? 0.2 : closed ? 0.12 : 0, now, 1.2);
      // Rain: bright in the open, a dull drumming under a roof, gone below ground.
      const wetness = closed ? 0 : wet;
      rain.g.gain.setTargetAtTime(wetness * (cover > 0.5 ? 0.05 : 0.085), now, 0.6);
      rain.f.frequency.setTargetAtTime(cover > 0.5 ? 620 : 5600, now, 0.35);
      drops.g.gain.setTargetAtTime(wetness * (cover > 0.5 ? 0.16 : 0.24), now, 0.6);
      drops.f.frequency.setTargetAtTime(cover > 0.5 ? 900 : 6500, now, 0.35);
      if (now > nextRoll) { if (nextRoll && wetness > 0.55) thunder(now + 0.1); nextRoll = now + 22 + rnd() * 45; }
      // The rush of flying.
      flight *= 0.94;
      gust.g.gain.setTargetAtTime(flight * 0.24, now, 0.12);
      gust.f.frequency.setTargetAtTime(280 + 700 * flight, now, 0.15);
      stones.forEach((g, k) => g.gain.setTargetAtTime(humming && stonesGap < 45 ? (humming.stones[k] * 0.038 + (humming.chorus > 0 ? 0.016 : 0)) * Math.exp(-Math.max(0, stonesGap - 6) / 11) : 0, now, 0.5));
      const warm = Math.exp(-fireGap / 5);
      fire.g.gain.setTargetAtTime(0.3 * warm, now, 0.3);
      if (now > nextPop) {
        nextPop = now + 0.05 + rnd() ** 2 * 0.7;
        if (warm > 0.03) pop(now + 0.02, 0.22 * warm * (0.3 + rnd()));
      }
      if (now > nextChirp) { // crickets everywhere at night, frogs along the water
        nextChirp = now + 0.35 + rnd() * 0.8;
        if (night > 0.2 && !indoors && height < 60 && wet < 0.4) cricket(now + 0.03, 0.011 * night);
        if ((night > 0.2 || wet > 0.4) && !indoors && riverGap < 22 && rnd() < 0.42) { const l = 0.05 * Math.max(night, wet * 0.6) * Math.exp(-riverGap / 11), t = now + 0.05 + rnd() * 0.3; frog(t, l); if (rnd() < 0.5) frog(t + 0.5 + rnd() * 0.2, l * 0.6); }
      }
      if (now > nextWoodpecker) { // somebody is busy on a trunk
        if (nextWoodpecker && night < 0.2 && wet < 0.3 && !indoors && height < 80) { const out = aside(), n = 9 + Math.floor(rnd() * 7), f = 900 + rnd() * 400, l = 0.02 + rnd() * 0.02; for (let i = 0; i < n; i++) chirp(now + 0.1 + i * 0.058, f, f * 0.6, 0.02, l * (1 - i / n * 0.6), 'triangle', out); }
        nextWoodpecker = now + 14 + rnd() * 34;
      }
      if (now > nextChime) { // wind chimes on the houses
        nextChime = now + 2.5 + rnd() * 7;
        if (place === 'town') for (let i = 0, n = 1 + Math.floor(rnd() * 4); i < n; i++) tone([86, 88, 93, 95, 98][Math.floor(rnd() * 5)], now + 0.05 + i * (0.09 + rnd() * 0.16), 1.5, 0.012 + rnd() * 0.012, 'sine', 0.003);
      }
      if (now > nextEvent) nextEvent = now + (HAPPENS[place] ? HAPPENS[place](now, night) : 1);
      if (place === 'library' && now > nextTick) { nextTick = now + 1; ticks++; chirp(now + 0.02, ticks % 2 ? 1900 : 1500, ticks % 2 ? 1700 : 1350, 0.014, 0.022, 'triangle', bells); }
      while (next < now + 1.5) {
        if (music > 0.03 && muffled < 0.7 || under) { next = now + 1.6; break; } // one tune at a time
        const mood = MOODS[{ town: night > 0.6 ? 'night' : 'town', high: 'high', gloam: 'gloam', library: 'hush', mosque: 'hush', moon: 'deep', ruin: 'deep', mother: 'mother', stones: 'hush', shore: 'shore', shell: 'deep' }[place] || (night > 0.5 ? 'night' : 'valley')];
        const chord = mood.chords[bar % 4], scale = mood.bells[bar % 4], length = 9.5;
        chord.forEach((n, i) => {
          held(n, next + i * 0.35, length, (i ? 0.024 : 0.075) * mood.pad, i ? 'triangle' : 'sine');
          if (i) held(n + 0.06, next + i * 0.35, length, 0.016 * mood.pad, 'sine');
        });
        for (let i = 0; i < 6; i++) if (rnd() < mood.ring) bell(some(scale), next + i * length / 6 + rnd() * 0.12, 0.04 + rnd() * 0.05);
        if (mood.harp) for (let i = 0; i < 16; i++) if (rnd() < mood.harp * (i % 4 ? 0.5 : 0.95)) harp(i % 4 ? some(chord.slice(1)) + (rnd() < 0.4 ? 12 : 0) : chord[1 + (i / 4) % 4], next + 0.4 + i * length / 16.8 + rnd() * 0.015, 0.03 + (i % 4 ? 0 : 0.016) + rnd() * 0.012); // someone on a balcony, practising
        if (!indoors) {
          if (rnd() < 0.8 * (1 - night) * (1 - wet * 0.8)) bird(next + 1 + rnd() * 7);
          if (height > 9 && height < 90 && rnd() < 0.5 * (1 - night)) bird(next + rnd() * 9);
          for (let i = 0; i < 9 * dawn; i++) if (rnd() < 0.8) bird(next + rnd() * 9); // the wood greets the morning
          if (rnd() < 0.5 * night) owl(next + 2 + rnd() * 5);
        }
        next += length;
        bar++;
      }
    },
    step(ground, run) {
      if (!ctx || quiet) return;
      const surface = ground === 'bridge' ? 'wood' : ground;
      if (ground === 'bridge' && rnd() < 0.55) creak(ctx.currentTime);
      const now = ctx.currentTime, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      s.buffer = noiseBuffer;
      f.type = surface === 'water' ? 'bandpass' : 'lowpass';
      f.frequency.value = { wood: 420, water: 1300, sand: 1500, moss: 900, wet: 1150, stone: 1700 }[surface] * (0.85 + rnd() * 0.3);
      f.Q.value = surface === 'wood' ? 5 : 0.8;
      const level = { sand: 0.1, wood: 0.4, water: 0.2, stone: 0.16, wet: 0.13, moss: 0.13 }[surface] * (run ? 1.35 : 1), length = surface === 'water' ? 0.26 : surface === 'sand' ? 0.2 : surface === 'stone' ? 0.07 : 0.12;
      if (surface === 'stone') { chirp(now, 210, 120, 0.05, 0.05 * (run ? 1.3 : 1), 'sine', bells); if (rnd() < 0.5) breath(now + 0.03, 0.09, 0.018, 3800, 2600, 'bandpass', bells); } // a heel, and grit
      if (surface === 'wet') chirp(now + 0.05 + rnd() * 0.03, 420, 780 + rnd() * 200, 0.05, 0.022, 'sine', master);
      g.gain.setValueAtTime(level, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + length);
      s.connect(f).connect(g).connect(master);
      s.start(now, rnd() * 2.5, length + 0.02);
    },
    /** A sail leaf: how it opens, the wind in it, and coming down. */
    air: {
      open() { if (!ctx || quiet) return; const t = ctx.currentTime + 0.02; breath(t, 0.5, 0.3, 240, 900, 'bandpass', master, 0.25); breath(t + 0.05, 0.3, 0.16, 90, 60, 'lowpass', master, 0.2); },
      wind(k) { flight = Math.max(flight, k); },
      skim() { if (!ctx || quiet) return; breath(ctx.currentTime, 0.36, 0.09, 1500 + rnd() * 500, 2400, 'bandpass', master, 0.4); },
      land(water) { if (!ctx || quiet) return; const t = ctx.currentTime + 0.01; if (water) { breath(t, 0.7, 0.26, 1500, 700, 'bandpass', master, 0.08); bubble(t + 0.2, 0.05); } else breath(t, 0.24, 0.3, 500, 200, 'lowpass', master, 0.08); breath(t, 0.8, 0.07, 1600, 3200, 'bandpass', master, 0.3); },
    },
    /** A heavy, soft foot. */
    tread(size, water) { if (!ctx || quiet) return; const t = ctx.currentTime + 0.005; if (water) breath(t, 0.4, 0.05, 700, 1200, 'bandpass', master, 0.4); else { chirp(t, 78 / size, 44, 0.13, 0.2, 'sine', master); breath(t, 0.16, 0.05, 700, 400, 'bandpass', master, 0.15); } },
    /** One of the seven stones, or of the pictures in the stars; the eighth is all of them. */
    note(k) {
      if (!ctx || quiet) return;
      const t = ctx.currentTime + 0.03;
      if (k < SCALE.length) { bell(SCALE[k], t, 0.12); tone(SCALE[k] - 12, t, 5, 0.06, 'sine', 0.4); }
      else { SCALE.forEach((n, i) => bell(n, t + i * 0.17, 0.09)); for (const n of [38, 50, 57, 62, 66, 69]) tone(n, t + 1.2, 9, 0.055, 'sine', 1.6); }
    },
    /** Stone moving over stone. */
    grind() {
      if (!ctx || quiet) return;
      const t = ctx.currentTime + 0.02;
      breath(t, 2.8, 0.34, 170, 120, 'lowpass', master, 0.2);
      for (let i = 0; i < 16; i++) breath(t + 0.1 + i * 0.15 + rnd() * 0.08, 0.12 + rnd() * 0.1, 0.05 + rnd() * 0.05, 420 + rnd() * 300, 300, 'bandpass', bells);
      chirp(t + 2.7, 90, 48, 0.3, 0.3, 'sine', master);
    },
    /** A small, pleased trill. */
    call(size = 1) {
      if (!ctx || quiet) return;
      const t = ctx.currentTime;
      for (let k = 0; k < 2; k++) {
        const o = ctx.createOscillator(), g = ctx.createGain(), at = t + k * 0.13, f = (620 + 90 * k) / size;
        o.type = 'triangle';
        o.frequency.setValueAtTime(f, at); o.frequency.exponentialRampToValueAtTime(f * 1.55, at + 0.06); o.frequency.exponentialRampToValueAtTime(f * 1.15, at + 0.13);
        g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(0.09, at + 0.02); g.gain.exponentialRampToValueAtTime(0.001, at + 0.15);
        o.connect(g).connect(bells); o.start(at); o.stop(at + 0.17);
      }
    },
    lift(k, up) {
      if (!ctx || quiet) return;
      const row = [50, 57, 62, 64, 69, 74, 76, 81, 86, 88, 93], n = row[up > 0 ? Math.min(k >> 1, 5) + (k * 3) % 6 : Math.max(0, 5 - (k >> 1)) + (k * 3) % 6];
      tone(n, ctx.currentTime + 0.02, 2.6, 0.055, 'sine', 0.05);
      tone(n + 12.04, ctx.currentTime + 0.05, 1.4, 0.016, 'triangle', 0.08);
    },
    /** Something very large, a long way off. */
    song() {
      if (!ctx || quiet) return;
      const t = ctx.currentTime + 0.1, f = 82 + rnd() * 30;
      for (const [k, level] of [[1, 0.13], [2.01, 0.05], [3.02, 0.018]]) {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.setValueAtTime(f * k, t);
        o.frequency.linearRampToValueAtTime(f * k * 1.5, t + 1.5);
        o.frequency.linearRampToValueAtTime(f * k * 1.33, t + 2.6);
        o.frequency.linearRampToValueAtTime(f * k * 0.75, t + 4.6);
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(level, t + 0.9);
        g.gain.setValueAtTime(level, t + 2.8);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 5);
        o.connect(g).connect(bells);
        o.start(t);
        o.stop(t + 5.1);
      }
    },
    /** The Swallow: her engine for `long` seconds, going away or coming down. */
    engine(long, coming) {
      if (!ctx || quiet) return;
      const t = ctx.currentTime + 0.02;
      for (const [f, level] of [[58, 0.16], [87.4, 0.09], [174, 0.04]]) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = f > 100 ? 'triangle' : 'sine'; o.frequency.setValueAtTime(f * (coming ? 1.7 : 0.7), t); o.frequency.linearRampToValueAtTime(f * (coming ? 1.5 : 1.8), t + long * 0.6); o.frequency.linearRampToValueAtTime(f * (coming ? 0.6 : 2), t + long);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(level, t + (coming ? 0.6 : 1.4)); g.gain.setValueAtTime(level, t + long * 0.75); g.gain.linearRampToValueAtTime(0, t + long); o.connect(g).connect(master); o.start(t); o.stop(t + long + 0.05); }
      breath(t, long, 0.14, coming ? 900 : 300, coming ? 260 : 1100, 'bandpass', master, coming ? 0.15 : 0.7);
      [62, 69, 74, 78, 81].forEach((n, i) => bell(n + (coming ? 5 : 0), t + 0.5 + i * 0.34, 0.05));
    },
    /** The spouting hole. */
    whoosh(k) { if (!ctx || quiet) return; const t = ctx.currentTime + 0.02; breath(t, 0.5, 0.3 * k, 90, 160, 'lowpass', master, 0.6); breath(t + 0.12, 2.4, 0.42 * k, 900, 2600, 'bandpass', master, 0.12); breath(t + 1.7, 1.7, 0.2 * k, 3200, 1500, 'bandpass', master, 0.2); },
    creak() { if (ctx && !quiet) for (const at of [0, 0.35, 0.8]) creak(ctx.currentTime + at); },
    chime() {
      if (!ctx || quiet) return;
      [74, 78, 81, 86].forEach((n, i) => bell(n, ctx.currentTime + 0.05 + i * 0.16, 0.13));
    },
  };
}
