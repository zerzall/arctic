// All sound is made on the spot: slow chords, bells, wind, water, birds and footsteps.
import { random } from './world.js';
import { time } from './shading.js';
import { between } from './song.js';

export function createAudio() {
  let ctx = null, master, river, falls, leaves, fire, nextPop = 0, nextChime = 0, nextChirp = 0, noiseBuffer, bells, quiet = false, next = 0, bar = 0, band, played = 0;
  const rnd = random(17);
  const hz = n => 440 * 2 ** ((n - 69) / 12);
  // A gentle turn around D lydian: chord notes, then the bell notes that suit it.
  const CHORDS = [[38, 57, 62, 66, 69], [40, 56, 59, 64, 71], [35, 54, 59, 62, 69], [43, 55, 62, 66, 71]];
  const BELLS = [[74, 78, 81, 85, 88], [76, 80, 83, 88], [71, 78, 81, 86], [74, 79, 83, 86, 90]];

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
    band.connect(master);
    { const echo = ctx.createGain(); echo.gain.value = 0.55; band.connect(echo).connect(hall); }

    const bed = (frequency, q, level, type = 'bandpass') => {
      const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      s.buffer = noiseBuffer;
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
  function bell(note, at, level) {
    tone(note, at, 3.4, level, 'sine', 0.006);
    tone(note + 12, at, 1.6, level * 0.35, 'sine', 0.004);
    tone(note + 19.02, at, 0.7, level * 0.16, 'sine', 0.003);
  }
  function bird(at) {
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
    /** How far off the sounds of the valley are, and how high up she stands. */
    update({ river: riverGap, falls: fallsGap, fire: fireGap, height, music = 0, under = false, night = 0, dawn = 0 }) {
      if (!ctx || ctx.state !== 'running') return;
      const now = ctx.currentTime;
      band.gain.setTargetAtTime(Math.min(1, music * 1.15), now, 0.25);
      if (music > 0.012) perform(now);
      river.g.gain.setTargetAtTime(0.075 * Math.exp(-riverGap / 11), now, 0.4);
      falls.g.gain.setTargetAtTime(0.42 * Math.exp(-fallsGap / 24), now, 0.4);
      leaves.g.gain.setTargetAtTime(under ? 0.006 : height > 9 ? 0.075 : 0.035, now, 1.2); // windier up in the crowns
      const warm = Math.exp(-fireGap / 5);
      fire.g.gain.setTargetAtTime(0.3 * warm, now, 0.3);
      if (now > nextPop) {
        nextPop = now + 0.05 + rnd() ** 2 * 0.7;
        if (warm > 0.03) pop(now + 0.02, 0.22 * warm * (0.3 + rnd()));
      }
      if (now > nextChirp) { // crickets everywhere at night, frogs along the water
        nextChirp = now + 0.35 + rnd() * 0.8;
        if (night > 0.2 && !under && height < 60) { cricket(now + 0.03, 0.011 * night); if (riverGap < 14 && rnd() < 0.3) frog(now + 0.05 + rnd() * 0.3, 0.05 * night * Math.exp(-riverGap / 9)); }
      }
      if (now > nextChime) { // wind chimes on the houses
        nextChime = now + 2.5 + rnd() * 7;
        if (height > 9 && !under) for (let i = 0, n = 1 + Math.floor(rnd() * 4); i < n; i++) tone([86, 88, 93, 95, 98][Math.floor(rnd() * 5)], now + 0.05 + i * (0.09 + rnd() * 0.16), 1.5, 0.012 + rnd() * 0.012, 'sine', 0.003);
      }
      while (next < now + 1.5) {
        if (music > 0.03 || under) { next = now + 1.6; break; } // one tune at a time
        const chord = CHORDS[bar % 4], scale = BELLS[bar % 4], length = 9.5;
        chord.forEach((n, i) => {
          tone(n, next + i * 0.12, length + 4, i ? 0.05 : 0.11, i ? 'triangle' : 'sine', 3.2);
          if (i) tone(n + 0.06, next + i * 0.12, length + 4, 0.03, 'sine', 3.8);
        });
        for (let i = 0; i < 6; i++) if (rnd() < 0.55) bell(scale[Math.floor(rnd() * scale.length)], next + i * length / 6 + rnd() * 0.12, 0.04 + rnd() * 0.05);
        if (rnd() < 0.8 * (1 - night)) bird(next + 1 + rnd() * 7);
        for (let i = 0; i < 5 * dawn; i++) if (rnd() < 0.8) bird(next + rnd() * 9); // the wood greets the morning
        if (rnd() < 0.5 * night) owl(next + 2 + rnd() * 5);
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
      f.frequency.value = { wood: 420, water: 1300, moss: 900 }[surface] * (0.85 + rnd() * 0.3);
      f.Q.value = surface === 'wood' ? 5 : 0.8;
      const level = (surface === 'wood' ? 0.4 : surface === 'water' ? 0.2 : 0.13) * (run ? 1.35 : 1), length = surface === 'water' ? 0.26 : 0.12;
      g.gain.setValueAtTime(level, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + length);
      s.connect(f).connect(g).connect(master);
      s.start(now, rnd() * 2.5, length + 0.02);
    },
    /** One of a row of soft bells, for being lifted or let down. */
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
    creak() { if (ctx && !quiet) for (const at of [0, 0.35, 0.8]) creak(ctx.currentTime + at); },
    chime() {
      if (!ctx || quiet) return;
      [74, 78, 81, 86].forEach((n, i) => bell(n, ctx.currentTime + 0.05 + i * 0.16, 0.13));
    },
  };
}
