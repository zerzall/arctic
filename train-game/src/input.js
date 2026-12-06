// Keyboard, mouse (pointer lock with a drag-to-look fallback) and touch input in one place.
export class Input {
  constructor(canvas) {
    this.canvas = canvas;
    this.keys = new Set();
    this.hits = new Set(); // keys pressed since the last frame
    this.dx = 0;
    this.dy = 0;
    this.wheel = 0;
    this.locked = false;
    this.dragging = false;
    this.enabled = false;
    this.touch = { mx: 0, my: 0, active: false, lookX: 0, lookY: 0 };
    this.onLockChange = null;
    this.onEscape = null;
    this.lockFailed = false;
    this.sens = 0.0024;

    const prevent = new Set(['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab', 'KeyW', 'KeyA', 'KeyS', 'KeyD']);
    addEventListener('keydown', (e) => {
      if (!this.enabled) return;
      if (e.repeat) { if (prevent.has(e.code)) e.preventDefault(); return; }
      if (prevent.has(e.code)) e.preventDefault();
      this.keys.add(e.code);
      this.hits.add(e.code);
      if (e.code === 'Escape' && this.onEscape) this.onEscape();
    });
    addEventListener('keyup', (e) => { this.keys.delete(e.code); });
    addEventListener('blur', () => { this.keys.clear(); this.dragging = false; });
    canvas.addEventListener('mousedown', (e) => {
      if (!this.enabled) return;
      if (e.button === 0 || e.button === 2) this.dragging = true;
      if (!this.locked && !this.lockFailed) this.requestLock();
    });
    addEventListener('mouseup', () => { this.dragging = false; });
    addEventListener('contextmenu', (e) => { if (this.enabled) e.preventDefault(); });
    addEventListener('mousemove', (e) => {
      if (!this.enabled) return;
      if (this.locked || this.dragging) {
        this.dx += e.movementX || 0;
        this.dy += e.movementY || 0;
      }
    });
    canvas.addEventListener('wheel', (e) => {
      if (!this.enabled) return;
      e.preventDefault();
      this.wheel += Math.sign(e.deltaY);
    }, { passive: false });
    document.addEventListener('pointerlockchange', () => {
      const was = this.locked;
      this.locked = document.pointerLockElement === canvas;
      if (was && !this.locked && this.onLockChange) this.onLockChange(false);
    });
    document.addEventListener('pointerlockerror', () => { this.lockFailed = true; });
  }

  requestLock() {
    try {
      const p = this.canvas.requestPointerLock && this.canvas.requestPointerLock();
      if (p && p.catch) p.catch(() => { this.lockFailed = true; });
    } catch (e) {
      this.lockFailed = true;
    }
  }

  releaseLock() {
    try { if (document.pointerLockElement) document.exitPointerLock(); } catch (e) { /* ignore */ }
  }

  down(code) { return this.keys.has(code); }
  hit(code) { return this.hits.has(code); }

  /** Called once per frame after everything has read the input. */
  endFrame() {
    this.hits.clear();
    this.dx = 0;
    this.dy = 0;
    this.wheel = 0;
  }

  /** Synthesise a key (used by touch buttons). */
  press(code) { this.keys.add(code); this.hits.add(code); }
  release(code) { this.keys.delete(code); }
  tap(code) { this.hits.add(code); }
}
