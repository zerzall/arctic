// Everything you hear is synthesised here with Web Audio: engine, rails, wind, whistle, bell,
// footsteps, per-region ambience and a generative score. No audio files.
import { ZONES, ZONE_COUNT } from './config.js';
import { clamp, lerp, smoothstep } from './util.js';

const SCALES = {
  major: [0, 2, 4, 5, 7, 9, 11],
  dorian: [0, 2, 3, 5, 7, 9, 10],
  lydian: [0, 2, 4, 6, 7, 9, 11],
  phrygian: [0, 1, 3, 5, 7, 8, 10],
  mixolydian: [0, 2, 4, 5, 7, 9, 10],
  pent: [0, 2, 4, 7, 9],
  minorpent: [0, 3, 5, 7, 10],
};
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

export const MOODS = [
  { name: 'Journey', desc: 'The land’s own music' },
  { name: 'Lofi Rails', desc: 'Slow and cosy' },
  { name: 'Arcade Express', desc: 'Chiptune sparkle' },
  { name: 'Grand Orchestra', desc: 'Big warm strings' },
  { name: 'Quiet', desc: 'Just the train' },
];

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.on = false;
    this.musicVol = 0.55;
    this.sfxVol = 0.9;
    this.mood = 0;
    this.horn = false;
    this.bellOn = false;
    this.nextBell = 0;
    this.nextAmbient = [];
    this.musicStep = 0;
    this.musicTime = 0;
    this.zone = 0;
    this.weights = new Float32Array(ZONE_COUNT);
    this.rng = Math.random;
    this.lastMelody = 4;
    this.muted = false;
  }

  // ------------------------------------------------------------------ setup
  start() {
    if (this.ctx) { this.ctx.resume(); return true; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    const ctx = (this.ctx = new AC());
    this.on = true;
    const out = ctx.createGain();
    out.gain.value = 0.9;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14; comp.ratio.value = 4; comp.attack.value = 0.01; comp.release.value = 0.2;
    out.connect(comp); comp.connect(ctx.destination);
    this.out = out;

    // noise buffers
    const len = ctx.sampleRate * 2;
    this.noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.pinkBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const p = this.pinkBuf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + w * 0.099046; b1 = 0.963 * b1 + w * 0.2965164; b2 = 0.57 * b2 + w * 1.0526913;
      p[i] = (b0 + b1 + b2 + w * 0.1848) * 0.2;
    }

    // buses
    this.worldBus = ctx.createGain();
    this.worldFilter = ctx.createBiquadFilter();
    this.worldFilter.type = 'lowpass'; this.worldFilter.frequency.value = 9000;
    this.worldBus.connect(this.worldFilter); this.worldFilter.connect(out);
    this.sfxBus = ctx.createGain(); this.sfxBus.gain.value = this.sfxVol; this.sfxBus.connect(out);
    this.musicBus = ctx.createGain(); this.musicBus.gain.value = this.musicVol; this.musicBus.connect(out);
    // reverb (tunnels, big halls)
    this.reverb = ctx.createConvolver();
    const rl = Math.floor(ctx.sampleRate * 2.2);
    const ir = ctx.createBuffer(2, rl, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const ch = ir.getChannelData(c);
      for (let i = 0; i < rl; i++) ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / rl, 2.6);
    }
    this.reverb.buffer = ir;
    this.wet = ctx.createGain(); this.wet.gain.value = 0.0;
    this.reverb.connect(this.wet); this.wet.connect(out);
    this.sendWorld = ctx.createGain(); this.sendWorld.gain.value = 0.5; this.worldBus.connect(this.sendWorld); this.sendWorld.connect(this.reverb);
    this.sendMusic = ctx.createGain(); this.sendMusic.gain.value = 0.25; this.musicBus.connect(this.sendMusic); this.sendMusic.connect(this.reverb);
    this.sendSfx = ctx.createGain(); this.sendSfx.gain.value = 0.35; this.sfxBus.connect(this.sendSfx); this.sendSfx.connect(this.reverb);

    // continuous layers
    const loop = (buf, type, freq, q, gain, dest) => {
      const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true;
      const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
      const g = ctx.createGain(); g.gain.value = gain;
      s.connect(f); f.connect(g); g.connect(dest);
      s.start(0, Math.random() * 1.5);
      return { s, f, g };
    };
    this.wind = loop(this.pinkBuf, 'bandpass', 700, 0.7, 0, this.worldBus);
    this.rumble = loop(this.pinkBuf, 'lowpass', 160, 0.7, 0, this.worldBus);
    this.hiss = loop(this.noiseBuf, 'highpass', 5500, 0.5, 0, this.worldBus);
    this.squeal = loop(this.noiseBuf, 'bandpass', 3100, 9, 0, this.worldBus);
    this.brakeSq = loop(this.noiseBuf, 'bandpass', 4200, 12, 0, this.worldBus);
    // low engine drone
    const o1 = ctx.createOscillator(); o1.type = 'sawtooth'; o1.frequency.value = 48;
    const o2 = ctx.createOscillator(); o2.type = 'square'; o2.frequency.value = 24;
    const df = ctx.createBiquadFilter(); df.type = 'lowpass'; df.frequency.value = 140;
    this.drone = ctx.createGain(); this.drone.gain.value = 0;
    o1.connect(df); o2.connect(df); df.connect(this.drone); this.drone.connect(this.worldBus);
    o1.start(); o2.start();
    this.droneO = [o1, o2];
    // zone ambience beds
    this.beds = {};
    this.beds.wave = loop(this.pinkBuf, 'lowpass', 500, 0.5, 0, this.worldBus);
    this.beds.howl = loop(this.pinkBuf, 'bandpass', 520, 3, 0, this.worldBus);
    this.beds.cricket = (() => {
      const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = 4400;
      const am = ctx.createOscillator(); am.type = 'square'; am.frequency.value = 18;
      const amg = ctx.createGain(); amg.gain.value = 0.5;
      const g = ctx.createGain(); g.gain.value = 0;
      const mod = ctx.createGain(); mod.gain.value = 0.5;
      am.connect(amg); amg.connect(mod.gain); o.connect(mod); mod.connect(g); g.connect(this.worldBus);
      o.start(); am.start();
      return { g, o, am };
    })();
    this.beds.city = (() => {
      const a = ctx.createOscillator(); a.type = 'sawtooth'; a.frequency.value = 55;
      const b = ctx.createOscillator(); b.type = 'sawtooth'; b.frequency.value = 55.7;
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 260;
      const g = ctx.createGain(); g.gain.value = 0;
      a.connect(f); b.connect(f); f.connect(g); g.connect(this.worldBus);
      a.start(); b.start();
      return { g };
    })();
    this.nextAmbient = Array(ZONE_COUNT).fill(1);
    this.musicTime = ctx.currentTime + 0.3;
    this.bellTime = 0;
    return true;
  }

  setVolumes(music, sfx) {
    this.musicVol = music; this.sfxVol = sfx;
    if (!this.ctx) return;
    this.musicBus.gain.setTargetAtTime(this.muted ? 0 : music, this.ctx.currentTime, 0.05);
    this.sfxBus.gain.setTargetAtTime(this.muted ? 0 : sfx, this.ctx.currentTime, 0.05);
  }

  // ------------------------------------------------------------------ primitives
  noise(buf, t, dur, type, f0, f1, q, gain, dest, attack = 0.002) {
    const ctx = this.ctx;
    const s = ctx.createBufferSource(); s.buffer = buf || this.noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = type; f.Q.value = q;
    f.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(dest || this.sfxBus);
    s.start(t, Math.random() * 1.2, dur + 0.05);
  }

  tone(t, f0, f1, dur, type, gain, dest, attack = 0.005, dec = null) {
    const ctx = this.ctx;
    const o = ctx.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + (dec ?? dur));
    o.connect(g); g.connect(dest || this.sfxBus);
    o.start(t); o.stop(t + (dec ?? dur) + 0.05);
    return o;
  }

  // ------------------------------------------------------------------ one-shots
  chuff(vol = 1) {
    if (!this.on) return;
    const t = this.ctx.currentTime;
    this.noise(this.noiseBuf, t, 0.16, 'bandpass', 900, 380, 0.8, 0.55 * vol, this.worldBus, 0.004);
    this.tone(t, 78, 40, 0.14, 'sine', 0.5 * vol, this.worldBus, 0.004);
  }

  clack(vol = 1) {
    if (!this.on) return;
    const t = this.ctx.currentTime;
    this.noise(this.noiseBuf, t, 0.05, 'bandpass', 1900, 900, 2, 0.5 * vol, this.worldBus, 0.001);
    this.tone(t, 130, 60, 0.07, 'sine', 0.35 * vol, this.worldBus, 0.002);
    this.noise(this.noiseBuf, t + 0.075, 0.045, 'bandpass', 2100, 1000, 2, 0.35 * vol, this.worldBus, 0.001);
  }

  step(kind = 'wood', vol = 1) {
    if (!this.on) return;
    const t = this.ctx.currentTime;
    const hard = kind === 'stone';
    this.noise(this.noiseBuf, t, hard ? 0.05 : 0.08, 'lowpass', hard ? 2200 : 700 + Math.random() * 200, 300, 0.7, 0.28 * vol, this.sfxBus, 0.002);
    this.tone(t, hard ? 180 : 110, 60, 0.07, 'sine', 0.16 * vol, this.sfxBus);
  }

  jump() { if (this.on) this.noise(this.noiseBuf, this.ctx.currentTime, 0.1, 'bandpass', 600, 1400, 1, 0.16, this.sfxBus); }
  land() { this.step('wood', 1.4); }

  click() {
    if (!this.on) return;
    const t = this.ctx.currentTime;
    this.tone(t, 900, 1300, 0.06, 'triangle', 0.14, this.sfxBus);
  }

  pop() {
    if (!this.on) return;
    const t = this.ctx.currentTime;
    this.tone(t, 300, 800, 0.1, 'sine', 0.25, this.sfxBus);
  }

  star(n = 0) {
    if (!this.on) return;
    const t = this.ctx.currentTime;
    const base = 880 * Math.pow(2, (n % 7) / 12);
    this.tone(t, base, base, 0.35, 'triangle', 0.22, this.sfxBus, 0.004, 0.35);
    this.tone(t + 0.07, base * 1.5, base * 1.5, 0.4, 'sine', 0.18, this.sfxBus, 0.004, 0.4);
    this.tone(t + 0.14, base * 2, base * 2, 0.5, 'sine', 0.14, this.sfxBus, 0.004, 0.5);
  }

  chime(grade) {
    if (!this.on) return;
    const t = this.ctx.currentTime;
    const seq = grade >= 3 ? [0, 4, 7, 12, 16] : grade === 2 ? [0, 4, 7, 12] : grade === 1 ? [0, 4, 7] : [0, -3];
    seq.forEach((n, i) => this.tone(t + i * 0.11, 523 * Math.pow(2, n / 12), 523 * Math.pow(2, n / 12), 0.6, 'triangle', 0.2, this.sfxBus, 0.004, 0.7));
  }

  ding() {
    if (!this.on) return;
    const t = this.ctx.currentTime;
    for (const [f, g] of [[1318, 0.2], [2093, 0.1], [3136, 0.06]]) this.tone(t, f, f, 1.2, 'sine', g, this.sfxBus, 0.002, 1.2);
  }

  bellHit(vol = 1) {
    const t = this.ctx.currentTime;
    for (const [f, g, d] of [[820, 0.22, 1.0], [1290, 0.14, 0.7], [2330, 0.08, 0.45], [3410, 0.04, 0.3]]) this.tone(t, f, f * 0.998, d, 'sine', g * vol, this.worldBus, 0.001, d);
    this.noise(this.noiseBuf, t, 0.03, 'highpass', 4000, 4000, 0.5, 0.1 * vol, this.worldBus, 0.001);
  }

  setHorn(on) {
    if (!this.on || on === this.horn) return;
    this.horn = on;
    const ctx = this.ctx, t = ctx.currentTime;
    if (on) {
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.5, t + 0.06);
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 2400;
      f.connect(g); g.connect(this.worldBus);
      const oscs = [];
      for (const [fr, ty, gg] of [[392, 'sawtooth', 0.5], [494, 'sawtooth', 0.45], [588, 'triangle', 0.4], [196, 'sine', 0.5]]) {
        const o = ctx.createOscillator(); o.type = ty; o.frequency.setValueAtTime(fr * 0.93, t);
        o.frequency.linearRampToValueAtTime(fr, t + 0.12);
        const og = ctx.createGain(); og.gain.value = gg;
        const lfo = ctx.createOscillator(); lfo.frequency.value = 5.2;
        const lg = ctx.createGain(); lg.gain.value = fr * 0.004;
        lfo.connect(lg); lg.connect(o.frequency);
        o.connect(og); og.connect(f); o.start(t); lfo.start(t);
        oscs.push(o, lfo);
      }
      // breath
      const nz = ctx.createBufferSource(); nz.buffer = this.noiseBuf; nz.loop = true;
      const nf = ctx.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 2200; nf.Q.value = 1.2;
      const ng = ctx.createGain(); ng.gain.value = 0.12;
      nz.connect(nf); nf.connect(ng); ng.connect(g); nz.start(t);
      oscs.push(nz);
      this.hornNode = { g, oscs };
    } else if (this.hornNode) {
      const { g, oscs } = this.hornNode;
      g.gain.cancelScheduledValues(t);
      g.gain.setValueAtTime(g.gain.value, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
      for (const o of oscs) o.stop(t + 0.4);
      this.hornNode = null;
    }
  }

  setBell(on) { this.bellOn = on; if (on) this.nextBell = 0; }

  toast() { this.pop(); }

  // ------------------------------------------------------------------ per-frame
  /**
   * s: { speed, throttle, brake, squeal, inside, enclosure, playerU (m from the engine), weights, mapped flags... }
   */
  update(dt, s) {
    if (!this.on) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const sp = Math.abs(s.speed);
    const k = sp / 30;
    const open = s.inside ? 0.5 : 1; // windows are open, but the walls shield a little
    const aeroSet = (node, v) => node.g.gain.setTargetAtTime(v, t, 0.12);
    aeroSet(this.wind, clamp(k * k * 0.5 + k * 0.1, 0, 0.65) * open * (s.deck ? 1.6 : 1));
    this.wind.f.frequency.setTargetAtTime(400 + sp * 22, t, 0.2);
    aeroSet(this.rumble, clamp(k * 0.32 + 0.02 + s.throttle * 0.08, 0, 0.5) * (s.inside ? 1.0 : 0.8));
    aeroSet(this.hiss, clamp(k * k * 0.1, 0, 0.14) * open);
    aeroSet(this.squeal, s.squeal * 0.2 * (s.inside ? 0.6 : 1));
    this.squeal.f.frequency.setTargetAtTime(2800 + Math.sin(t * 3.1) * 300 + sp * 20, t, 0.1);
    aeroSet(this.brakeSq, clamp(s.brake * (sp > 0.5 ? 1 : 0) * clamp(sp / 8, 0, 1), 0, 1) * 0.14);
    this.brakeSq.f.frequency.setTargetAtTime(3600 + (1 - clamp(sp / 20, 0, 1)) * 1800, t, 0.1);
    const engineGain = (0.05 + 0.18 * s.throttle + 0.04 * k) / (1 + s.playerU / 30);
    this.drone.gain.setTargetAtTime(engineGain, t, 0.15);
    this.droneO[0].frequency.setTargetAtTime(44 + sp * 0.9 + s.throttle * 10, t, 0.2);
    this.droneO[1].frequency.setTargetAtTime(22 + sp * 0.45 + s.throttle * 5, t, 0.2);
    this.worldFilter.frequency.setTargetAtTime(s.inside ? 6200 : 14000, t, 0.25);
    this.wet.gain.setTargetAtTime(s.enclosure * 0.65, t, 0.2);

    // ambience beds
    const w = s.weights;
    this.beds.wave.g.gain.setTargetAtTime(w[4] * 0.2 * (0.6 + 0.4 * Math.sin(t * 0.6)) + 0.0, t, 0.5);
    this.beds.wave.f.frequency.setTargetAtTime(380 + 300 * Math.sin(t * 0.55), t, 0.3);
    this.beds.howl.g.gain.setTargetAtTime((w[2] * 0.22 + w[3] * 0.08 + w[7] * 0.06) * (0.6 + 0.4 * Math.sin(t * 0.37)), t, 0.6);
    this.beds.howl.f.frequency.setTargetAtTime(380 + 200 * Math.sin(t * 0.21 + 1) + w[2] * 200, t, 0.4);
    this.beds.cricket.g.gain.setTargetAtTime((w[7] * 0.025 + w[3] * 0.012) * (1 - s.enclosure), t, 0.6);
    this.beds.cricket.am.frequency.setTargetAtTime(w[7] > w[3] ? 17 : 36, t, 1);
    this.beds.city.g.gain.setTargetAtTime(w[6] * 0.12, t, 0.6);

    // zone events
    for (let z = 0; z < ZONE_COUNT; z++) {
      if (w[z] < 0.3 || s.enclosure > 0.5) continue;
      this.nextAmbient[z] -= dt;
      if (this.nextAmbient[z] <= 0) {
        this.nextAmbient[z] = this.ambientEvent(z, t);
      }
    }

    // bell
    if (this.bellOn) {
      this.nextBell -= dt;
      if (this.nextBell <= 0) { this.nextBell = 0.5; this.bellHit(0.8 / (1 + s.playerU / 40)); }
    }

    // music
    this.weights = w;
    this.scheduleMusic(s);
  }

  ambientEvent(z, t) {
    const r = Math.random;
    const out = this.worldBus;
    switch (z) {
      case 0: // morning birds
      case 1: {
        const n = 2 + Math.floor(r() * 4);
        const base = z === 0 ? 2600 + r() * 1800 : 1500 + r() * 900;
        for (let i = 0; i < n; i++) this.tone(t + i * 0.12, base * (0.9 + r() * 0.3), base * (1.1 + r() * 0.5), 0.09, 'sine', z === 0 ? 0.05 : 0.04, out, 0.01);
        return 1.2 + r() * 3.2;
      }
      case 2:
        for (let i = 0; i < 3; i++) this.tone(t + i * 0.22, 1600 * Math.pow(2, [0, 4, 7][i] / 12) * (r() < 0.5 ? 1 : 2), 1600 * Math.pow(2, [0, 4, 7][i] / 12), 1.4, 'sine', 0.025, out, 0.02);
        return 4 + r() * 6;
      case 3:
        this.tone(t, 2200, 1100, 0.7, 'sawtooth', 0.025, out, 0.1);
        return 5 + r() * 8;
      case 4:
        this.tone(t, 1700, 900, 0.5, 'triangle', 0.045, out, 0.05);
        this.tone(t + 0.5, 1500, 800, 0.45, 'triangle', 0.035, out, 0.05);
        return 3 + r() * 6;
      case 5: {
        const sc = SCALES.pent;
        for (let i = 0; i < 3; i++) this.tone(t + i * 0.1, mtof(84 + sc[Math.floor(r() * 5)]), mtof(84 + sc[Math.floor(r() * 5)]), 0.5, 'sine', 0.04, out, 0.004);
        return 1.5 + r() * 3;
      }
      case 6:
        this.tone(t, 420, 420, 0.25, 'square', 0.02, out, 0.02);
        this.tone(t + 0.35, 330, 330, 0.3, 'square', 0.02, out, 0.02);
        return 6 + r() * 9;
      default: // 7: owl and ghost
        if (r() < 0.55) {
          this.tone(t, 360, 330, 0.4, 'sine', 0.06, out, 0.06);
          this.tone(t + 0.55, 290, 260, 0.6, 'sine', 0.06, out, 0.06);
        } else {
          this.tone(t, 300, 900, 1.6, 'sine', 0.035, out, 0.4, 1.7);
          this.tone(t, 303, 912, 1.6, 'sine', 0.03, out, 0.4, 1.7);
        }
        return 4 + r() * 7;
    }
  }

  // ------------------------------------------------------------------ music
  scheduleMusic(s) {
    const ctx = this.ctx;
    if (this.mood === 4) return;
    // dominant zone
    let zi = 0, zb = 0;
    for (let i = 0; i < ZONE_COUNT; i++) if (s.weights[i] > zb) { zb = s.weights[i]; zi = i; }
    if (zi !== this.zone && zb > 0.55) this.zone = zi;
    const Z = ZONES[this.zone].music;
    let { root, scale, bpm, wave, pad } = Z;
    let sc = SCALES[scale];
    let gain = 1;
    if (this.mood === 1) { bpm *= 0.72; sc = SCALES.dorian; wave = 'triangle'; pad = 'warm'; gain = 0.9; }
    else if (this.mood === 2) { bpm = Math.max(bpm * 1.5, 128); sc = SCALES.pent; wave = 'square'; pad = 'dry'; gain = 0.55; }
    else if (this.mood === 3) { bpm *= 0.85; sc = SCALES.major; wave = 'sawtooth'; pad = 'warm'; gain = 0.8; }
    const spb = 60 / bpm;
    const step = spb / 2;
    const ahead = ctx.currentTime + 0.4;
    if (this.musicTime < ctx.currentTime - 0.5) this.musicTime = ctx.currentTime + 0.1;
    let guard = 0;
    while (this.musicTime < ahead && guard++ < 16) {
      const t = this.musicTime;
      const i = this.musicStep % 16; // two bars of eighth notes, 4/4
      const bar = Math.floor(this.musicStep / 8);
      const chordRoots = [0, 5, 3, 4];
      const prog = chordRoots[bar % 4];
      const chordDeg = (d) => sc[(prog + d) % sc.length] + 12 * Math.floor((prog + d) / sc.length);
      if (i % 8 === 0) {
        // pad chord
        const dur = spb * 4 * 0.98;
        for (const d of [0, 2, 4]) {
          const f = mtof(root + 12 + chordDeg(d));
          const o = ctx.createOscillator();
          o.type = this.mood === 3 ? 'sawtooth' : pad === 'glass' ? 'sine' : 'triangle';
          o.frequency.value = f;
          const fl = ctx.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = this.mood === 3 ? 1400 : 900;
          const g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(0.06 * gain, t + dur * 0.35);
          g.gain.linearRampToValueAtTime(0.0001, t + dur);
          o.connect(fl); fl.connect(g); g.connect(this.musicBus);
          o.start(t); o.stop(t + dur + 0.05);
        }
        // bass
        const bf = mtof(root - 12 + chordDeg(0));
        this.tone(t, bf, bf, spb * 1.9, 'sine', 0.17 * gain, this.musicBus, 0.01, spb * 1.9);
      }
      if (i % 4 === 4 - 4 && (this.mood === 2 || ZONES[this.zone].music.bpm >= 90) && i % 8 !== 7) {
        // soft kick on beats
        this.tone(t, 110, 45, 0.16, 'sine', 0.14 * gain, this.musicBus, 0.002);
      }
      if (this.mood === 2 || ZONES[this.zone].music.bpm >= 90) {
        if (i % 2 === 1) this.noise(this.noiseBuf, t, 0.04, 'highpass', 7000, 7000, 0.5, 0.025 * gain, this.musicBus, 0.001);
      }
      // melody: a gentle random walk on the scale
      const play = i % 2 === 0 ? 0.62 : 0.34;
      if (Math.random() < play * (this.mood === 2 ? 1.3 : 1)) {
        let deg = this.lastMelody + (Math.random() < 0.5 ? -1 : 1) * (Math.random() < 0.25 ? 2 : 1);
        if (Math.random() < 0.08) deg = chordDeg(Math.floor(Math.random() * 3) * 2) % 7 + 7;
        deg = clamp(deg, 2, 12);
        this.lastMelody = deg;
        const n = root + 24 + sc[deg % sc.length] + 12 * Math.floor(deg / sc.length) - 12;
        const f = mtof(n);
        const len = step * (Math.random() < 0.3 ? 3.2 : 1.6);
        const ty = this.mood === 2 ? 'square' : wave === 'sawtooth' ? 'triangle' : wave;
        this.tone(t, f, f, len, ty, (this.mood === 2 ? 0.045 : 0.085) * gain, this.musicBus, 0.01, len);
        if (this.mood === 1 && Math.random() < 0.3) this.tone(t + step * 0.5, f * 2, f * 2, len * 0.6, 'sine', 0.03, this.musicBus, 0.01, len * 0.6);
      }
      this.musicTime += step;
      this.musicStep++;
    }
  }

  nextMood() {
    this.mood = (this.mood + 1) % MOODS.length;
    return MOODS[this.mood];
  }

  suspend() { if (this.ctx) this.ctx.suspend(); }
  resume() { if (this.ctx) this.ctx.resume(); }
}
