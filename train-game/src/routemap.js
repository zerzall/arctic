// Draws the whole loop as a little map (lounge wall map and the HUD mini-map share this).
import { ZONES } from './config.js';

export class RouteMap {
  /**
   * @param track  Track
   * @param w,h    canvas size in px
   * @param opts   { pad, bg, line, labels, parchment }
   */
  constructor(track, w, h, opts = {}) {
    this.track = track;
    this.w = w;
    this.h = h;
    this.opts = opts;
    const pad = opts.pad ?? 18;
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (let i = 0; i < track.n; i += 8) {
      minX = Math.min(minX, track.px[i]); maxX = Math.max(maxX, track.px[i]);
      minZ = Math.min(minZ, track.pz[i]); maxZ = Math.max(maxZ, track.pz[i]);
    }
    const k = Math.min((w - 2 * pad) / (maxX - minX), (h - 2 * pad) / (maxZ - minZ));
    this.k = k;
    this.ox = (w - (maxX - minX) * k) / 2 - minX * k;
    this.oz = (h - (maxZ - minZ) * k) / 2 - minZ * k;
    this.base = document.createElement('canvas');
    this.base.width = w;
    this.base.height = h;
    this.paintBase();
  }

  mx(x) { return x * this.k + this.ox; }
  mz(z) { return z * this.k + this.oz; }

  paintBase() {
    const { track, w, h, opts } = this;
    const c = this.base.getContext('2d');
    c.clearRect(0, 0, w, h);
    if (opts.bg) {
      c.fillStyle = opts.bg;
      c.fillRect(0, 0, w, h);
    }
    if (opts.parchment) {
      const g = c.createRadialGradient(w / 2, h / 2, h * 0.2, w / 2, h / 2, w * 0.7);
      g.addColorStop(0, '#f4e7c5');
      g.addColorStop(1, '#d9c293');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      c.strokeStyle = 'rgba(90,60,30,0.35)';
      c.lineWidth = 3;
      c.strokeRect(8, 8, w - 16, h - 16);
    }
    c.lineCap = 'round';
    c.lineJoin = 'round';
    // outline then coloured line
    const step = 6;
    for (const pass of [0, 1]) {
      c.lineWidth = pass === 0 ? (opts.line ?? 7) + 4 : opts.line ?? 7;
      let lastZone = -1;
      c.beginPath();
      for (let i = 0; i <= track.n; i += step) {
        const ii = i % track.n;
        const zone = track.zoneAt(ii * track.ds);
        const x = this.mx(track.px[ii]), y = this.mz(track.pz[ii]);
        if (zone !== lastZone && i > 0) {
          c.lineTo(x, y);
          if (pass === 1) c.stroke();
          c.beginPath();
          c.moveTo(x, y);
        } else if (i === 0) c.moveTo(x, y);
        else c.lineTo(x, y);
        if (pass === 1) c.strokeStyle = ZONES[zone].accent;
        else c.strokeStyle = opts.parchment ? 'rgba(60,40,20,0.8)' : 'rgba(10,14,22,0.85)';
        lastZone = zone;
      }
      c.stroke();
    }
    // tunnels / bridges as small ticks
    c.fillStyle = opts.parchment ? '#3a2a1a' : '#ffffff';
    for (const b of track.bridges) this.tick(c, b.sc, '#8fd3ff');
    for (const t of track.tunnels) this.tick(c, t.sc, '#2b2b33');
    // stations
    c.font = `700 ${opts.labelSize ?? 15}px "Trebuchet MS", Verdana, sans-serif`;
    c.textAlign = 'center';
    for (const st of track.stations) {
      const i = Math.round(track.wrap(st.sc) / track.ds) % track.n;
      const x = this.mx(track.px[i]), y = this.mz(track.pz[i]);
      c.beginPath();
      c.arc(x, y, opts.station ?? 7, 0, Math.PI * 2);
      c.fillStyle = '#fff8e8';
      c.fill();
      c.lineWidth = 3;
      c.strokeStyle = opts.parchment ? '#3a2a1a' : '#0b1018';
      c.stroke();
      if (opts.labels) {
        // push labels away from the centre
        const dx = x - w / 2, dy = y - h / 2;
        const l = Math.hypot(dx, dy) || 1;
        const lx = x + (dx / l) * 28, ly = y + (dy / l) * 20 + 5;
        c.fillStyle = opts.parchment ? '#3a2a1a' : '#fff';
        c.fillText(st.name, lx, ly);
      }
    }
  }

  tick(c, s, color) {
    const T = this.track;
    const i = Math.round(T.wrap(s) / T.ds) % T.n;
    const x = this.mx(T.px[i]), y = this.mz(T.pz[i]);
    c.beginPath();
    c.arc(x, y, 3.2, 0, Math.PI * 2);
    c.fillStyle = color;
    c.fill();
  }

  /** Copy the base map and put the train on it. */
  draw(ctx, sHead, time = 0, trainLen = 90) {
    const T = this.track;
    ctx.drawImage(this.base, 0, 0);
    const pt = (s) => {
      const i = Math.round(T.wrap(s) / T.ds) % T.n;
      return [this.mx(T.px[i]), this.mz(T.pz[i])];
    };
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#ff3b3b';
    ctx.lineWidth = 6;
    ctx.beginPath();
    let first = true;
    for (let d = 0; d <= trainLen; d += 20) {
      const [x, y] = pt(sHead - d);
      if (first) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      first = false;
    }
    ctx.stroke();
    const [hx, hy] = pt(sHead);
    const pulse = 0.5 + 0.5 * Math.sin(time * 5);
    ctx.beginPath();
    ctx.arc(hx, hy, 9 + pulse * 4, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,70,70,${0.25 - pulse * 0.1})`;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(hx, hy, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#ff3b3b';
    ctx.stroke();
  }
}
