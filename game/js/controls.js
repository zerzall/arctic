// Keyboard, mouse and touch, boiled down to: where to go, where to look, and jump.
export function createControls(surface, stick, jumpButton) {
  const keys = new Set(), input = { x: 0, y: 0, run: false, jump: false, lookX: 0, lookY: 0, zoom: 0, touch: false };
  const touches = new Map(), knob = stick.firstElementChild;
  let mouse = null;

  const typing = e => e.target instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
  addEventListener('keydown', e => {
    if (typing(e) || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.code === 'Space' && !e.repeat && !(e.target instanceof HTMLButtonElement)) input.jump = true;
    if (/^(Space|Arrow)/.test(e.code) && !(e.target instanceof HTMLButtonElement)) e.preventDefault();
    keys.add(e.code);
  });
  addEventListener('keyup', e => keys.delete(e.code));
  addEventListener('blur', () => keys.clear());

  surface.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse') {
      mouse = { x: e.clientX, y: e.clientY };
      surface.setPointerCapture(e.pointerId);
      return;
    }
    input.touch = true;
    document.body.classList.add('touch');
    const steer = e.clientX < innerWidth * 0.45 && ![...touches.values()].some(t => t.steer);
    touches.set(e.pointerId, { steer, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY });
    surface.setPointerCapture(e.pointerId);
    if (steer) {
      stick.style.left = `${e.clientX}px`;
      stick.style.top = `${e.clientY}px`;
      stick.classList.add('on');
    }
  });
  surface.addEventListener('pointermove', e => {
    if (document.pointerLockElement === surface) {
      input.lookX += e.movementX * 0.0024;
      input.lookY += e.movementY * 0.0024;
      return;
    }
    if (e.pointerType === 'mouse') {
      if (!mouse) return;
      input.lookX += (e.clientX - mouse.x) * 0.0045;
      input.lookY += (e.clientY - mouse.y) * 0.0045;
      mouse = { x: e.clientX, y: e.clientY };
      return;
    }
    const t = touches.get(e.pointerId);
    if (!t) return;
    if (!t.steer) {
      input.lookX += (e.clientX - t.x) * 0.0062;
      input.lookY += (e.clientY - t.y) * 0.0062;
    }
    t.x = e.clientX;
    t.y = e.clientY;
  });
  const lift = e => {
    if (e.pointerType === 'mouse') mouse = null;
    const t = touches.get(e.pointerId);
    if (t?.steer) stick.classList.remove('on');
    touches.delete(e.pointerId);
  };
  surface.addEventListener('pointerup', lift);
  surface.addEventListener('pointercancel', lift);
  surface.addEventListener('contextmenu', e => e.preventDefault());
  surface.addEventListener('wheel', e => {
    input.zoom += Math.sign(e.deltaY) * 0.4;
    e.preventDefault();
  }, { passive: false });
  surface.addEventListener('dblclick', () => {
    // Optional mouse capture for those who want it; some pages refuse, and that's fine.
    try { Promise.resolve(surface.requestPointerLock?.()).catch(() => {}); } catch { /* not allowed here */ }
  });
  jumpButton.addEventListener('pointerdown', e => {
    input.jump = true;
    e.preventDefault();
  });

  /** Read the current intent; look, zoom and jump are used up by reading. */
  return function read() {
    const on = (...codes) => codes.some(c => keys.has(c)) ? 1 : 0;
    let x = on('KeyD', 'ArrowRight') - on('KeyA', 'ArrowLeft'), y = on('KeyW', 'ArrowUp') - on('KeyS', 'ArrowDown');
    let run = on('ShiftLeft', 'ShiftRight') === 1;
    const l = Math.hypot(x, y);
    if (l > 1) { x /= l; y /= l; }
    for (const t of touches.values()) {
      if (!t.steer) continue;
      const dx = t.x - t.x0, dy = t.y - t.y0, d = Math.hypot(dx, dy), k = Math.min(1, d / 52);
      const g = d > 6 ? k / d : 0;
      x = dx * g;
      y = -dy * g;
      run = k > 0.92;
      knob.style.transform = `translate(${dx * g * 44}px, ${dy * g * 44}px)`;
    }
    const out = { x, y, run, jump: input.jump, lookX: input.lookX, lookY: input.lookY, zoom: input.zoom, touch: input.touch };
    input.jump = false;
    input.lookX = input.lookY = input.zoom = 0;
    return out;
  };
}
