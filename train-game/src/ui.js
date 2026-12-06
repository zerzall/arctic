// DOM user interface: title ticket, HUD, toasts, pause menu and touch controls.
import { ZONES } from './config.js';
import { RouteMap } from './routemap.js';
import { clamp } from './util.js';

const $ = (id) => document.getElementById(id);

export class UI {
  constructor(track) {
    this.track = track;
    this.hintTimer = 0;
    this.hintMode = '';
    this.lastBanner = -1;
    this.mapTimer = 0;
    this.mm = $('mm');
    this.mmCtx = this.mm.getContext('2d');
    this.route = new RouteMap(track, 380, 300, { pad: 22, line: 9, station: 8 });
    this.bubble = $('bubble');
    this.el = {
      kmh: $('v-kmh'), thr: document.querySelector('#m-thr i'), brk: document.querySelector('#m-brk i'),
      lamp: $('l-lamp'), auto: $('l-auto'), rev: $('l-rev'), bell: $('l-bell'),
      prompt: $('prompt'), ptext: $('p-text'), hint: $('hint'), cross: $('cross'),
      nName: $('n-name'), nTitle: $('n-title'), nBar: $('n-bar'), sCount: $('s-count'), sTotal: $('s-total'),
      banner: $('banner'), bIc: $('b-ic'), bName: $('b-name'), bSub: $('b-sub'), zoomvig: $('zoomvig'),
    };
    this.cb = {};
    this.buildChips($('chips'), (i) => { this.selectedZone = i; this.markChips($('chips'), i); this.cb.onChip && this.cb.onChip(i); });
    this.buildChips($('p-chips'), (i) => this.cb.onWarp && this.cb.onWarp(i));
    this.selectedZone = 0;
    this.markChips($('chips'), 0);
    $('go-drive').onclick = () => this.cb.onStart && this.cb.onStart('drive', this.selectedZone);
    $('go-ride').onclick = () => this.cb.onStart && this.cb.onStart('ride', this.selectedZone);
    $('p-resume').onclick = () => this.cb.onResume && this.cb.onResume();
    $('p-auto').onclick = () => this.cb.onAuto && this.cb.onAuto();
    $('p-chase').onclick = () => this.cb.onChase && this.cb.onChase();
    $('p-title').onclick = () => this.cb.onTitle && this.cb.onTitle();
    for (const root of [$('qual'), $('p-qual')]) {
      root.querySelectorAll('button').forEach((b) => {
        b.onclick = () => {
          document.querySelectorAll('#qual button, #p-qual button').forEach((x) => x.classList.toggle('sel', x.dataset.q === b.dataset.q));
          this.cb.onQuality && this.cb.onQuality(b.dataset.q);
        };
      });
    }
    $('vol-m').oninput = (e) => this.cb.onVolume && this.cb.onVolume(+e.target.value / 100, +$('vol-s').value / 100);
    $('vol-s').oninput = (e) => this.cb.onVolume && this.cb.onVolume(+$('vol-m').value / 100, +e.target.value / 100);
    $('sens').oninput = (e) => this.cb.onSens && this.cb.onSens(+e.target.value / 100);
    $('s-total').textContent = '0';
  }

  buildChips(root, onPick) {
    root.innerHTML = '';
    ZONES.forEach((z, i) => {
      const b = document.createElement('button');
      b.className = 'chip';
      b.style.setProperty('--c', z.accent);
      b.innerHTML = `${z.name}<small>${z.sub.split(' ').slice(0, 4).join(' ')}…</small>`;
      b.onclick = () => onPick(i);
      root.appendChild(b);
    });
  }

  markChips(root, idx) {
    [...root.children].forEach((c, i) => c.classList.toggle('sel', i === idx));
  }

  // ------------------------------------------------------------------ screens
  setLoading(p, text) {
    $('load-bar').style.width = Math.round(p * 100) + '%';
    if (text) $('load-text').textContent = text;
  }

  hideLoading() {
    const l = $('loading');
    l.style.opacity = '0';
    setTimeout(() => l.classList.add('hidden'), 500);
  }

  showLoading(text) {
    const l = $('loading');
    l.classList.remove('hidden');
    l.style.opacity = '1';
    this.setLoading(0.5, text);
  }

  showTitle(v) { $('title').classList.toggle('hidden', !v); }
  showHUD(v) { $('hud').classList.toggle('hidden', !v); }
  showPause(v, info = '') {
    $('pause').classList.toggle('hidden', !v);
    if (v) $('p-fps').textContent = info;
  }
  fade(v) { $('fx').style.opacity = v ? '1' : '0'; }

  setAutoLabel(on) { $('p-auto').textContent = 'Autopilot: ' + (on ? 'on' : 'off'); }

  // ------------------------------------------------------------------ HUD
  banner(zi) {
    if (zi === this.lastBanner) return;
    this.lastBanner = zi;
    const z = ZONES[zi];
    document.documentElement.style.setProperty('--accent', z.accent);
    this.el.bIc.textContent = z.icon;
    this.el.bName.textContent = z.name;
    this.el.bSub.textContent = z.sub;
    this.el.banner.classList.remove('show');
    void this.el.banner.offsetWidth;
    this.el.banner.classList.add('show');
    clearTimeout(this._bt);
    this._bt = setTimeout(() => this.el.banner.classList.remove('show'), 5200);
  }

  toast(msg, sub = '') {
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = msg + (sub ? `<small>${sub}</small>` : '');
    $('toasts').appendChild(t);
    setTimeout(() => t.remove(), 3500);
    while ($('toasts').children.length > 3) $('toasts').firstChild.remove();
  }

  hint(mode, html) {
    if (mode !== this.hintMode) {
      this.hintMode = mode;
      this.el.hint.innerHTML = html;
      this.hintTimer = 14;
    }
  }

  update(dt, s) {
    const e = this.el;
    e.kmh.textContent = Math.round(Math.abs(s.v) * 3.6);
    e.thr.style.width = Math.round(s.throttle * 100) + '%';
    e.brk.style.width = Math.round(s.brake * 100) + '%';
    e.lamp.classList.toggle('on', s.lamp);
    e.auto.classList.toggle('on', s.auto);
    e.rev.classList.toggle('on', s.dir < 0);
    e.bell.classList.toggle('on', s.bell);
    // prompt
    if (s.prompt) {
      e.ptext.textContent = s.prompt.text;
      e.prompt.classList.add('show');
    } else e.prompt.classList.remove('show');
    // next station
    if (s.next) {
      const st = s.next.station;
      if (s.dwell > 0 || s.atStation) {
        e.nTitle.textContent = 'Now at';
        e.nName.textContent = st.name + ' Station';
        e.nBar.style.width = '100%';
      } else {
        e.nTitle.textContent = 'Next stop · ' + (s.next.dist > 1000 ? (s.next.dist / 1000).toFixed(1) + ' km' : Math.round(s.next.dist / 10) * 10 + ' m');
        e.nName.textContent = st.name;
        e.nBar.style.width = Math.round(clamp(1 - s.next.dist / 1400, 0, 1) * 100) + '%';
      }
    }
    e.sCount.textContent = s.stars;
    e.sTotal.textContent = s.starsTotal;
    e.cross.style.opacity = s.crosshair ? '1' : '0';
    e.zoomvig.style.opacity = s.zoom > 0.3 ? String(clamp((s.zoom - 0.3) * 1.5, 0, 1)) : '0';
    this.hintTimer -= dt;
    e.hint.style.opacity = this.hintTimer > 0 ? '0.95' : '0';
    // minimap
    this.mapTimer -= dt;
    if (this.mapTimer <= 0) {
      this.mapTimer = 0.25;
      this.route.draw(this.mmCtx, s.sHead, s.time, s.trainLength);
    }
    // speech bubble
    if (s.bubble) {
      const b = this.bubble;
      b.firstChild.textContent = s.bubble.name;
      b.lastChild.textContent = s.bubble.text;
      b.style.left = clamp(s.bubble.x, 150, innerWidth - 150) + 'px';
      b.style.top = clamp(s.bubble.y, 120, innerHeight - 130) + 'px';
      b.classList.add('show');
    } else this.bubble.classList.remove('show');
  }

  // ------------------------------------------------------------------ touch
  setupTouch(input, onMenu) {
    const stick = $('stick'), knob = stick.querySelector('i'), look = $('look');
    let sid = null, lid = null, lx = 0, ly = 0;
    const R = 50;
    stick.addEventListener('pointerdown', (e) => { sid = e.pointerId; stick.setPointerCapture(sid); move(e); });
    const move = (e) => {
      const r = stick.getBoundingClientRect();
      let dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      const l = Math.hypot(dx, dy);
      if (l > R) { dx = (dx / l) * R; dy = (dy / l) * R; }
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
      input.touch.mx = dx / R; input.touch.my = dy / R;
    };
    stick.addEventListener('pointermove', (e) => { if (e.pointerId === sid) move(e); });
    const end = (e) => { if (e.pointerId === sid) { sid = null; knob.style.transform = ''; input.touch.mx = 0; input.touch.my = 0; } };
    stick.addEventListener('pointerup', end); stick.addEventListener('pointercancel', end);
    look.addEventListener('pointerdown', (e) => { lid = e.pointerId; look.setPointerCapture(lid); lx = e.clientX; ly = e.clientY; });
    look.addEventListener('pointermove', (e) => {
      if (e.pointerId !== lid) return;
      input.touch.lookX += (e.clientX - lx) * 0.012; input.touch.lookY += (e.clientY - ly) * 0.012;
      lx = e.clientX; ly = e.clientY;
    });
    const lend = (e) => { if (e.pointerId === lid) lid = null; };
    look.addEventListener('pointerup', lend); look.addEventListener('pointercancel', lend);
    const hold = (id, code) => {
      const el = $(id);
      el.addEventListener('pointerdown', (e) => { el.setPointerCapture(e.pointerId); input.press(code); });
      const up = () => input.release(code);
      el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    };
    hold('t-e', 'KeyE'); hold('t-jump', 'Space'); hold('t-horn', 'KeyH'); hold('t-brake', 'KeyX'); hold('t-up', 'KeyR'); hold('t-dn', 'KeyF');
    $('t-menu').addEventListener('pointerdown', () => onMenu && onMenu());
    input.touch.active = true;
    $('touch').classList.remove('hidden');
  }
}
