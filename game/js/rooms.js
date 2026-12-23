// Inside the houses: walls, floors, lamplight and what people keep. Everything in a room is given from
// the middle of its floor, with the door towards +z. Rooms are drawn only when Tamsin is close.
import * as THREE from 'three';
import { mix, smooth } from './world.js';
import { byHour, patch } from './shading.js';
import { Kit, vec } from './kit.js';
import { turned } from './mosque.js';
import { ware, wares } from './ware.js';

const TAU = Math.PI * 2;
const OAK = [1.2, 0.98, 0.76], PALE = [1.6, 1.36, 1.04], DARK = [0.6, 0.48, 0.38], ROPE = [1.6, 1.36, 0.98], POST = [0.94, 0.75, 0.58];
const TEAL = [0.09, 0.3, 0.32], RUST = [0.62, 0.2, 0.09], OCHRE = [0.86, 0.5, 0.14], CREAM = [0.95, 0.86, 0.68], PLUM = [0.34, 0.12, 0.2], MOSS = [0.24, 0.34, 0.14], NIGHT = [0.07, 0.1, 0.22];
const CLAY = [0.5, 0.215, 0.115], IRON = [0.05, 0.05, 0.055];
const shaded = (c, k) => [c[0] * k, c[1] * k, c[2] * k];

// -- pictures ------------------------------------------------------------------------------------

function painted(w, h, draw) {
  const canvas = document.createElement('canvas'), c = canvas.getContext('2d');
  canvas.width = w;
  canvas.height = h;
  draw(c, w, h);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}
/** What one sees through a pane from inside: trunks and leaves, out of focus. */
const outlook = () => painted(128, 128, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#dfe9e2'); g.addColorStop(0.55, '#a9c4b4'); g.addColorStop(1, '#55705a');
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  c.filter = 'blur(5px)';
  c.fillStyle = 'rgba(46,58,50,.75)';
  c.fillRect(20, -10, 17, 150); c.fillRect(84, -10, 26, 150);
  c.fillStyle = 'rgba(70,104,62,.7)';
  for (let k = 0; k < 16; k++) { c.beginPath(); c.arc((k * 47) % 128, 70 + (k * 31) % 60, 11 + (k * 7) % 9, 0, TAU); c.fill(); }
});
/** Four pictures for the walls: the giant Oru, a map of the valley, the stars, and a woven pattern. */
const PICTURES = ['oru', 'map', 'stars', 'weaving'];
const gallery = () => painted(1024, 256, c => {
  const cell = (i, colour, draw) => { c.save(); c.beginPath(); c.rect(i * 256, 0, 256, 256); c.clip(); c.translate(i * 256, 0); c.fillStyle = colour; c.fillRect(0, 0, 256, 256); draw(); c.restore(); };
  cell(0, '#23304a', () => {
    c.fillStyle = '#b86a4c'; c.beginPath(); c.arc(128, 112, 62, 0, TAU); c.fill();
    c.save(); c.clip();
    ['#d69a72', '#a4523e', '#e0b48c', '#c07a58', '#8f4336'].forEach((q, k) => { c.fillStyle = q; c.fillRect(60, 60 + k * 23, 140, 9 + (k % 2) * 6); });
    c.restore();
    c.strokeStyle = '#ecd9b4'; c.lineWidth = 7; c.beginPath(); c.ellipse(128, 112, 112, 22, -0.36, 0.45, Math.PI - 0.45); c.stroke();
    c.lineWidth = 2; c.beginPath(); c.ellipse(128, 112, 122, 27, -0.36, 0.4, Math.PI - 0.4); c.stroke();
    c.fillStyle = '#182c25'; for (let k = 0; k < 15; k++) { c.beginPath(); c.moveTo(k * 19 - 10, 256); c.lineTo(k * 19 + 6, 176 + (k * 37) % 34); c.lineTo(k * 19 + 22, 256); c.fill(); }
  });
  cell(1, '#cdb487', () => {
    c.strokeStyle = '#4d7480'; c.lineWidth = 9; c.beginPath(); c.moveTo(150, 10); c.bezierCurveTo(90, 80, 170, 130, 100, 250); c.stroke();
    c.strokeStyle = '#7a4a2a'; c.lineWidth = 2.5; c.setLineDash([7, 6]); c.beginPath(); c.moveTo(40, 226); c.bezierCurveTo(90, 180, 60, 130, 130, 110); c.bezierCurveTo(180, 96, 190, 60, 160, 30); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#5d6b3a'; for (let k = 0; k < 44; k++) { const x = 16 + (k * 83) % 226, y = 18 + (k * 59) % 222; if (Math.abs(x - 125) < 30) continue; c.beginPath(); c.moveTo(x - 6, y + 6); c.lineTo(x, y - 9); c.lineTo(x + 6, y + 6); c.fill(); }
    c.strokeStyle = '#6a3a1e'; c.lineWidth = 3; for (const [x, y] of [[146, 206], [182, 190], [184, 146], [120, 142], [112, 184]]) { c.beginPath(); c.arc(x, y, 9, 0, TAU); c.stroke(); }
    c.beginPath(); c.moveTo(214, 214); c.lineTo(222, 236); c.lineTo(214, 230); c.lineTo(206, 236); c.closePath(); c.fillStyle = '#6a3a1e'; c.fill();
    c.strokeRect(6, 6, 244, 244);
  });
  cell(2, '#131a33', () => {
    c.strokeStyle = 'rgba(226,200,140,.55)'; c.lineWidth = 1.5; for (const r of [38, 74, 110]) { c.beginPath(); c.arc(128, 128, r, 0, TAU); c.stroke(); }
    for (let k = 0; k < 12; k++) { c.beginPath(); c.moveTo(128, 128); c.lineTo(128 + Math.cos(k / 12 * TAU) * 112, 128 + Math.sin(k / 12 * TAU) * 112); c.stroke(); }
    c.fillStyle = '#f3dfae'; const spot = k => [128 + Math.cos(k * 2.4) * (18 + (k * 29) % 90), 128 + Math.sin(k * 2.4) * (18 + (k * 29) % 90)];
    c.strokeStyle = '#e8cf96'; c.beginPath(); for (let k = 0; k < 7; k++) c.lineTo(...spot(k * 3)); c.stroke();
    for (let k = 0; k < 40; k++) { c.beginPath(); c.arc(...spot(k), 1.4 + (k % 4) * 0.9, 0, TAU); c.fill(); }
  });
  cell(3, '#7c2f22', () => {
    const inks = ['#d9a24a', '#1f5a5c', '#ead9b4', '#4a1c2c'];
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { c.fillStyle = inks[(y + (x % 2)) % 4]; c.beginPath(); c.moveTo(x * 32 + 16, y * 32 + 3); c.lineTo(x * 32 + 29, y * 32 + 16); c.lineTo(x * 32 + 16, y * 32 + 29); c.lineTo(x * 32 + 3, y * 32 + 16); c.fill(); }
    c.fillStyle = inks[1]; c.fillRect(0, 0, 256, 9); c.fillRect(0, 247, 256, 9);
  });
});

// -- light -------------------------------------------------------------------------------------------

/** Indoors the sky is far away and a lamp hangs in the middle: `lamp` is where. */
function roomLit(material, key, lamp) {
  const at = { value: lamp };
  return patch(material, `room-${key}`, shader => {
    shader.uniforms.uRoomLamp = at;
    if (key === 'cloth') shader.fragmentShader = shader.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb = vec3(dot(diffuseColor.rgb, vec3(.4,.4,.2))) * 1.5;');
    if (key === 'weave') shader.fragmentShader = shader.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(.3, .59, .11))) * vec3(1.06, .97, .84), .62);'); // plastered over the weave, so paler
    shader.fragmentShader = `uniform vec3 uRoomLamp; uniform float uTime, uDusk;\n${shader.fragmentShader.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      { vec3 here = cameraPosition - vViewPosition * mat3(viewMatrix), up = normal * mat3(viewMatrix), way = uRoomLamp - here; float far = length(way);
        float shine = (1.06 + .05 * sin(uTime * 7.3) * sin(uTime * 3.1)) / (1. + far * far * .3) * (max(dot(up, way / far), 0.) * .8 + .2);
        reflectedLight.indirectDiffuse *= mix(vec3(.4, .4, .36), vec3(.34, .3, .3), uDusk);
        reflectedLight.indirectSpecular *= .3;
        reflectedLight.directDiffuse += vec3(1., .74, .47) * shine * mix(1.9, 2.3, uDusk) * material.diffuseColor; }`)}`;
  });
}
const plainCloth = tex => {
  const m = new THREE.MeshStandardMaterial({ map: tex.cloth, normalMap: tex.cloth_n, vertexColors: true, roughness: 0.95, side: THREE.DoubleSide });
  return m;
};
let shared;
/** One set of materials for a room, lit by its own lamp. */
function roomMaterials(tex, lamp) {
  shared ||= { art: gallery(), pane: new THREE.MeshBasicMaterial({ map: outlook() }) };
  byHour((k, n) => shared.pane.color.setRGB(0.95 - 0.79 * k - 0.08 * n, 0.98 - 0.85 * k - 0.01 * n, 0.85 - 0.55 * k - 0.05 * n));
  const S = o => new THREE.MeshStandardMaterial({ vertexColors: true, ...o }), cloth = plainCloth(tex);
  const out = {
    timber: roomLit(S({ map: tex.timber, normalMap: tex.timber_n, roughness: 0.78 }), 'timber', lamp),
    weave: roomLit(S({ map: tex.weave, normalMap: tex.weave_n, roughness: 0.9 }), 'weave', lamp),
    cloth: roomLit(cloth, 'cloth', lamp),
    stone: wares(roomLit(S({ roughness: 0.6 }), 'stone', lamp)),
    brass: roomLit(S({ roughness: 0.32, metalness: 0.85 }), 'brass', lamp),
    art: roomLit(S({ map: shared.art, roughness: 0.8 }), 'art', lamp),
    pane: shared.pane,
  };
  return out;
}

// -- the shell --------------------------------------------------------------------------------------

/** The wall over the doorway: strips from the arch up to the eaves. wall(y) gives the radius, off moves it in. */
export function lintel(kit, wall, { half, spring, top, off = 0, inside = false, colour, tile = 1.25, shade = () => 1 }) {
  const n = 12, rows = 3, base = kit.count, gap = Math.asin(half / wall(1));
  for (let i = 0; i <= n; i++) {
    const a = mix(-gap, gap, i / n), x = Math.min(1, Math.abs(Math.sin(a) * wall(1)) / half), low = spring + Math.sqrt(1 - x * x) * half * 1.05;
    for (let j = 0; j <= rows; j++) {
      const y = mix(low, top, j / rows), r = wall(y) - off, f = inside ? -1 : 1;
      kit.vertex(vec(Math.sin(a) * r, y, Math.cos(a) * r), vec(Math.sin(a) * f, 0, Math.cos(a) * f), a * r / tile, y / tile, colour, shade(y));
    }
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < rows; j++) {
    const a = base + i * (rows + 1) + j, b = a + rows + 1;
    if (inside) kit.index.push(a, a + 1, b, b, a + 1, b + 1);
    else kit.index.push(a, b, a + 1, b, b + 1, a + 1);
  }
}

function shell(y, o) {
  const { timber, weave, pane } = y, { wall, tall, half, spring, windows, paint } = o, inner = 0.12, top = 2.45 * tall, gap = Math.asin(half / wall(1)), ri = wall(0) - inner;
  const line = Array.from({ length: 7 }, (_, i) => { const h = top * i / 6; return [wall(h) - inner, h]; });
  weave.lathe(line, 30, paint, { tile: 1.4, inside: true, from: gap, sweep: TAU - 2 * gap, shade: h => 0.72 + 0.4 * smooth(0, 0.5, h) - 0.25 * smooth(2, top, h) });
  lintel(weave, wall, { half, spring, top, off: inner, inside: true, colour: paint, tile: 1.4 });
  // The thickness of the wall, round the doorway.
  const arch = [vec(-half, 0, 0), vec(-half, spring, 0), ...Array.from({ length: 11 }, (_, k) => { const a = Math.PI - (k + 1) / 12 * Math.PI; return vec(Math.cos(a) * half, spring + Math.sin(a) * half * 1.05, 0); }), vec(half, spring, 0), vec(half, 0, 0)];
  const deep = (p, off) => p.clone().setZ(Math.sqrt(Math.max(0.1, (wall(p.y) + off) ** 2 - p.x * p.x)));
  for (let i = 0; i < arch.length - 1; i++) timber.quad(deep(arch[i], 0.03), deep(arch[i + 1], 0.03), deep(arch[i + 1], -inner - 0.03), deep(arch[i], -inner - 0.03), [0, i * 0.3, 0.2, i * 0.3 + 0.3], PALE, [0.9, 0.9, 0.6, 0.6]);
  for (let i = 0; i < 1; i++) timber.pole(arch.map(p => deep(p.clone().setX(p.x * 1.07), -inner - 0.03)), 0.055, 6, OAK);
  // Floorboards, cut to the round of the wall.
  for (let z = -ri; z < ri - 0.02; z += 0.21) {
    const w = q => Math.sqrt(Math.max(0, ri * ri - q * q)) + 0.03, z1 = Math.min(ri, z + 0.202), a = Math.min(w(z), w(z1)) + 0.05, h = 0.045 + (y.rnd() - 0.5) * 0.006;
    const cut = (y.rnd() - 0.5) * a;
    for (const [l, r] of [[-a, cut - 0.004], [cut + 0.004, a]]) timber.plank(vec(l, h, z), vec(l, h, z1), vec(r, h, z1), vec(r, h, z), 0.03, y.tone([1.3, 1.06, 0.82], 0.4));
  }
  // The ceiling: boards under the roof on bent rafters that meet at a ring.
  const cone = h => mix(wall(top) - inner, 0.24, Math.min(1, h / 1.25)) + Math.sin(Math.min(1, h / 1.25) * Math.PI) * 0.16;
  timber.lathe(Array.from({ length: 6 }, (_, i) => [cone(i / 5 * 1.25), top + i / 5 * 1.25]).concat([[0.01, top + 1.27]]), 28, [1.0, 0.82, 0.62], { tile: 0.9, inside: true, shade: h => 0.95 - 0.4 * smooth(top, top + 1.25, h) });
  for (let k = 0; k < 12; k++) {
    const a = (k + 0.5) / 12 * TAU, p = (r, h) => vec(Math.sin(a) * r, h, Math.cos(a) * r);
    timber.pole([...Array.from({ length: 7 }, (_, i) => { const h = mix(0.05, top, i / 6); return p(wall(h) - inner - 0.01, h); }), ...Array.from({ length: 5 }, (_, i) => p(cone((i + 1) / 5 * 1.2) - 0.03, top + (i + 1) / 5 * 1.2))], 0.05, 6, y.tone(OAK, 0.25));
  }
  const ring = (h, r, c) => timber.pole(Array.from({ length: 26 }, (_, k) => { const a = mix(gap * 1.12, TAU - gap * 1.12, k / 25); return vec(Math.sin(a) * (wall(h) - inner - 0.015), h, Math.cos(a) * (wall(h) - inner - 0.015)); }), r, 6, c);
  ring(0.09, 0.05, DARK);
  ring(0.94, 0.03, OAK);
  timber.pole(Array.from({ length: 26 }, (_, k) => vec(Math.sin(k / 26 * TAU) * (wall(top) - inner - 0.03), top, Math.cos(k / 26 * TAU) * (wall(top) - inner - 0.03))), 0.06, 6, OAK, { closed: true });
  timber.pole(Array.from({ length: 12 }, (_, k) => vec(Math.sin(k / 12 * TAU) * 0.27, top + 1.2, Math.cos(k / 12 * TAU) * 0.27)), 0.06, 6, DARK, { closed: true });
  // Windows, with a curtain on each side and a deep sill.
  for (const a of windows) {
    const h = 1.32 * tall, r = 0.4 * Math.sqrt(o.R / 2), out = vec(-Math.sin(a), 0, -Math.cos(a)), side = vec(out.z, 0, -out.x), c = vec(Math.sin(a) * (wall(h) - inner - 0.05), h, Math.cos(a) * (wall(h) - inner - 0.05)), i = pane.count, n = 18;
    pane.vertex(c, out, 0.5, 0.5, [1, 1, 1]);
    for (let k = 0; k <= n; k++) { const b = k / n * TAU; pane.vertex(c.clone().addScaledVector(side, Math.cos(b) * r).add(vec(0, Math.sin(b) * r, 0)), out, 0.5 + 0.5 * Math.cos(b), 0.5 + 0.5 * Math.sin(b), [1, 1, 1]); }
    for (let k = 1; k <= n; k++) pane.index.push(i, i + k, i + k + 1);
    timber.pole(Array.from({ length: 20 }, (_, k) => c.clone().addScaledVector(side, Math.cos(k / 20 * TAU) * r * 1.06).add(vec(0, Math.sin(k / 20 * TAU) * r * 1.06, 0)).addScaledVector(out, 0.01)), 0.055, 7, y.tone(PALE), { closed: true });
    for (const d of [side.clone().multiplyScalar(r), vec(0, r, 0)]) timber.beam(c.clone().sub(d).addScaledVector(out, 0.015), c.clone().add(d).addScaledVector(out, 0.015), 0.034, 0.034, DARK);
    const rod = h + r + 0.16, far = r + 0.34;
    const bow = x => 0.15 + x * x * 0.2; // follows the round of the wall
    timber.pole([-1, -0.5, 0, 0.5, 1].map(s => c.clone().setY(rod).addScaledVector(side, s * far).addScaledVector(out, bow(s * far))), 0.02, 6, DARK);
    for (const s of [-1, 1]) y.cloth.sheet((u, v) => c.clone().setY(rod - v * (r * 2 + 0.42)).addScaledVector(side, s * (far - 0.02 - u * (0.3 - 0.1 * Math.sin(Math.min(1, v * 1.35) * Math.PI)))).addScaledVector(out, bow(far - 0.02 - u * 0.3) + 0.03 * Math.sin(u * 17)), 9, 14, o.cloth, { pattern: (u, v) => (v > 0.93 ? shaded(CREAM, 0.8) : null) });
  }
  return { ri, top };
}

// -- what stands in it -----------------------------------------------------------------------------------

/**
 * Fill a room. y: the yard to build with. solid(x, z, r, high) marks what one bumps into.
 * prop(name, at, size, turn) asks for a model that is fetched later.
 */
export function furnish(y, o, theme, solid) {
  const { timber, weave, cloth, stone, brass, art, rnd } = y, { ri, top } = shell(y, o), floor = 0.05;
  const on = (a, r, h = floor) => vec(Math.sin(a) * r, h, Math.cos(a) * r), stand = (a, r, girth, high = 1) => { const p = on(a, r); solid(p.x, p.z, girth, high); };
  const prop = (name, a, r, h, size = 1, turn = a + Math.PI) => y.prop(name, on(a, r, h), size, turn);
  const box = (at, w, h, d, turn, colour, kit = timber) => kit.add(new THREE.BoxGeometry(w, h, d), new THREE.Matrix4().makeRotationY(turn).setPosition(at.x, at.y + h / 2, at.z), colour, 0.8);
  const local = (a, r, turn = a) => { const c = on(a, r), u = vec(Math.cos(turn), 0, -Math.sin(turn)), w = vec(Math.sin(turn), 0, Math.cos(turn)); return (s, h, t) => c.clone().addScaledVector(u, s).addScaledVector(w, t).setY(h); }; // s along the wall, t towards it

  const rug = (a, r, wide, colours, oval = 1) => { // plaited rings, with diamonds and dots sewn on every other one, and a fringe
    const c = on(a, r, floor + 0.012), n = colours.length, keep = cloth.at.clone(), at = (q, w, h = 0.02) => vec(Math.sin(q) * w, h, Math.cos(q) * w), each = wide / n, up = vec(0, 1, 0);
    cloth.at.multiply(new THREE.Matrix4().makeTranslation(c.x, c.y, c.z).multiply(new THREE.Matrix4().makeRotationY(a)).multiply(new THREE.Matrix4().makeScale(oval, 1, 1)));
    colours.forEach((q, k) => {
      const r0 = wide - k * each, plait = (h, t) => 0.78 + 0.3 * Math.abs(Math.sin(t * 40 + k * 1.3 + h * 200)), dull = y.tone(shaded(q, 0.62), 0.2), edge = shaded(colours[(k + 1) % n], 0.4);
      cloth.lathe([[r0, 0.002], [r0 - each * 0.16, 0.013]], 44, edge, { tile: 0.5, shade: plait });
      cloth.lathe([[r0 - each * 0.16, 0.013], [r0 - each * 0.5, 0.017], [Math.max(0.001, r0 - each), 0.013]], 44, dull, { tile: 0.5, shade: plait });
      const m = r0 - each * 0.58, count = Math.max(5, Math.round(m * TAU / (each * 1.15))), motif = shaded(colours[(k + 2) % n] === q ? CREAM : colours[(k + 2) % n], 0.6);
      if (m > 0.12) for (let i = 0; i < count; i++) {
        const t = i / count * TAU, w = (k % 2 ? 0.16 : 0.34) * TAU / count, l = each * (k % 2 ? 0.14 : 0.3), first = cloth.count;
        for (const [dt, dr] of [[-w, 0], [0, l], [w, 0], [0, -l]]) cloth.vertex(at(t + dt, m + dr), up, dt * 4, dr * 4, motif);
        cloth.index.push(first, first + 2, first + 1, first, first + 3, first + 2);
      }
    });
    for (let i = 0; i < 90; i++) { const t = i / 90 * TAU, first = cloth.count; for (const [dt, w] of [[-0.012, wide - 0.01], [0.012, wide - 0.01], [0.004, wide + 0.07]]) cloth.vertex(at(t + dt, w, 0.006), up, 0, 0, shaded(CREAM, 0.6)); cloth.index.push(first, first + 1, first + 2, first, first + 2, first + 1); }
    cloth.at.copy(keep);
  };
  const bed = (a, colour, second) => { // against the wall, head to the left
    const p = local(a, ri - 0.62), L = 0.98, W = 0.47;
    for (const s of [-1, 1]) {
      timber.beam(p(s * L, 0.04, -W), p(s * L, s < 0 ? 0.98 : 0.66, -W), 0.09, 0.09, OAK); timber.beam(p(s * L, 0.04, W), p(s * L, s < 0 ? 0.98 : 0.66, W), 0.09, 0.09, OAK);
      for (const h of s < 0 ? [0.55, 0.72, 0.89] : [0.5]) timber.beam(p(s * L, h, -W), p(s * L, h, W), 0.045, 0.12, y.tone(PALE));
      timber.beam(p(-L, 0.3, s * W), p(L, 0.3, s * W), 0.05, 0.2, y.tone(OAK));
    }
    const puff = (u, v) => 0.52 + 0.05 * Math.sin(u * Math.PI) * Math.sin(v * Math.PI) + 0.012 * Math.sin(u * 23) * Math.sin(v * 15);
    cloth.sheet((u, v) => p(mix(-L + 0.05, L - 0.05, u), puff(u, v) - 0.02, mix(-W + 0.02, W - 0.02, v)), 12, 6, CREAM);
    cloth.sheet((u, v) => { const q = (v - 0.5) * 2, over = Math.max(0, Math.abs(q) - 0.8) / 0.2; return p(mix(-L + 0.52, L - 0.04, u), puff(u, 0.5) + 0.02 - over * 0.3 - 0.01 * Math.sin(u * 30) * over, Math.sign(q) * Math.min(1, Math.abs(q) / 0.8) * (W + 0.03) ); }, 24, 12, colour,
      { pattern: (u, v) => (u < 0.1 ? shaded(CREAM, 0.95) : (Math.floor(u * 8) + Math.floor(v * 7)) % 2 ? second : null) });
    cloth.add(new THREE.SphereGeometry(1, 16, 10), new THREE.Matrix4().makeRotationY(a).premultiply(new THREE.Matrix4().makeTranslation(...p(-L + 0.29, 0.62, 0).toArray())).multiply(new THREE.Matrix4().makeScale(0.2, 0.085, 0.34)), CREAM, 0.4);
    for (const s of [-0.7, 0, 0.7]) { const q = p(s, 0, 0); solid(q.x, q.z, 0.36, 0.7); }
  };
  const BOOKS = [TEAL, RUST, PLUM, OCHRE, MOSS, NIGHT, [0.4, 0.26, 0.16], CREAM];
  const shelf = (a, half, heights, load, deep = 0.3) => { // boards that follow the wall
    const rim = h => o.wall(h) - 0.17, n = Math.max(3, Math.round(half * 9)), low = heights[0] < 0.5;
    for (const h of heights) for (let i = 0; i < n; i++) { const a0 = a + mix(-half, half, i / n), a1 = a + mix(-half, half, (i + 1) / n), r = rim(h); timber.plank(on(a1, r - deep, h), on(a0, r - deep, h), on(a0, r, h), on(a1, r, h), 0.035, i ? OAK : y.tone(OAK)); }
    for (const s of [-1, 1]) { const b = a + s * half, r = h => rim(h) - deep / 2; if (low) timber.beam(on(b, r(0), 0.05), on(b, r(heights.at(-1)), heights.at(-1) + 0.3), deep, 0.05, POST); else for (const h of heights) timber.beam(on(b * 1, rim(h) - 0.02, h - 0.26), on(b, rim(h) - deep + 0.05, h - 0.03), 0.035, 0.05, POST); }
    if (low) for (let k = -1; k <= 1; k++) { const q = on(a + k * half * 0.7, rim(1) - deep / 2); solid(q.x, q.z, 0.22, 2); }
    heights.forEach((h, row) => {
      for (let b = a - half + 0.04; b < a + half - 0.04;) {
        const r = rim(h) - deep * 0.5, kind = load[(row + Math.floor(rnd() * 3)) % load.length];
        if (kind === 'books') {
          const count = 3 + Math.floor(rnd() * 6);
          for (let k = 0; k < count && b < a + half - 0.04; k++) {
            const thick = 0.028 + rnd() * 0.034, high = 0.17 + rnd() * 0.1, tilt = k === count - 1 && rnd() < 0.4 ? 0.22 : 0, c = shaded(BOOKS[Math.floor(rnd() * BOOKS.length)], 0.7 + rnd() * 0.6), at = on(b + thick / 2 / r, r, h + high / 2);
            const m = new THREE.Matrix4().makeRotationY(b).multiply(new THREE.Matrix4().makeRotationZ(tilt)).setPosition(at.x, at.y, at.z);
            cloth.add(new THREE.BoxGeometry(thick, high, 0.17), m, c, 0.3);
            stone.add(new THREE.BoxGeometry(thick * 0.72, high * 0.94, 0.005), m.clone().multiply(new THREE.Matrix4().makeTranslation(0, high * 0.032, 0.084)), [0.7, 0.6, 0.42]);
            for (const q of [-0.3, 0.32]) brass.add(new THREE.BoxGeometry(thick * 1.03, 0.008, 0.1), m.clone().multiply(new THREE.Matrix4().makeTranslation(0, high * q, -0.0365)), [0.75, 0.5, 0.2]);
            b += (thick + 0.004) / r;
          }
          b += 0.02;
        } else if (kind === 'jars') {
          const s = 0.07 + rnd() * 0.05, hue = [CLAY, [0.16, 0.24, 0.24], [0.62, 0.5, 0.34], [0.3, 0.13, 0.08]][Math.floor(rnd() * 4)];
          ware(stone, on(b + s / r, r, h), [[s * 0.6, 0], [s, s * 0.7], [s * 0.96, s * 1.3], [s * 0.55, s * 1.8], [s * 0.62, s * 2]], 16, shaded(hue, 0.8 + rnd() * 0.5), 1 + Math.floor(b * 7 + h * 5) % 3);
          turned(timber, on(b + s / r, r, h + s * 2), [[s * 0.6, 0], [s * 0.6, 0.025], [0.004, 0.035]], 10, PALE);
          b += (s * 2 + 0.05) / r;
        } else if (kind === 'cloths') {
          for (let k = 0; k < 3 + rnd() * 3; k++) box(on(b + 0.15 / r, r, h + k * 0.055), 0.27, 0.05, 0.22, b + (rnd() - 0.5) * 0.1, shaded(BOOKS[Math.floor(rnd() * 8)], 0.8 + rnd() * 0.5), cloth);
          b += 0.36 / r;
        } else if (kind === 'rolls') {
          for (let k = 0; k < 5; k++) { const p = on(b + (0.05 + (k % 3) * 0.085 + (k > 2 ? 0.04 : 0)) / r, r, h + 0.042 + (k > 2 ? 0.072 : 0)), w = vec(Math.sin(b), 0, Math.cos(b)); cloth.pole([p.clone().addScaledVector(w, -0.13), p.clone().addScaledVector(w, 0.12)], 0.038, 9, [0.85, 0.72, 0.5]); }
          b += 0.34 / r;
        } else if (kind === 'yarn') {
          for (let k = 0; k < 3; k++) { const s = 0.075; cloth.add(new THREE.SphereGeometry(s, 12, 9), new THREE.Matrix4().makeRotationZ(rnd() * 3).setPosition(...on(b + (s + k * s * 2) / r, r, h + s).toArray()), shaded(BOOKS[Math.floor(rnd() * 8)], 1.1), 0.12); }
          b += 0.5 / r;
        } else b += 0.2 / r;
      }
    });
  };
  const picture = (a, h, w, name, tall = w) => { // framed, on the wall
    const r = o.wall(h) - 0.18, p = local(a, r), i = PICTURES.indexOf(name) / 4, t = 0;
    art.quad(p(w / 2, h - tall / 2, t), p(-w / 2, h - tall / 2, t), p(-w / 2, h + tall / 2, t), p(w / 2, h + tall / 2, t), [i + 0.002, 0.004, i + 0.248, 0.996], [1, 1, 1]);
    for (const s of [-1, 1]) { timber.beam(p(-w / 2 - 0.03, h + s * tall / 2, t), p(w / 2 + 0.03, h + s * tall / 2, t), 0.05, 0.05, DARK); timber.beam(p(s * w / 2, h - tall / 2, t), p(s * w / 2, h + tall / 2, t), 0.05, 0.05, DARK); }
  };
  const hanging = (a, h, w, tall, name) => { // a cloth on a rod
    const p = local(a, o.wall(h) - 0.2), i = PICTURES.indexOf(name) / 4;
    art.quad(p(w / 2, h - tall, 0.02), p(-w / 2, h - tall, 0.02), p(-w / 2, h, 0), p(w / 2, h, 0), [i + 0.002, 0.004, i + 0.248, 0.996], [1, 1, 1]);
    timber.pole([p(-w / 2 - 0.08, h, -0.01), p(w / 2 + 0.08, h, -0.01)], 0.022, 6, DARK);
    for (let k = 0; k < 14; k++) cloth.pole([p(mix(-w / 2, w / 2, (k + 0.5) / 14), h - tall, 0.02), p(mix(-w / 2, w / 2, (k + 0.5) / 14) + 0.008, h - tall - 0.1, 0.03)], 0.009, 4, OCHRE);
  };
  const stove = a => { // a round clay stove, its flue going up through the roof
    const c = on(a, ri - 0.55), keep = stone.at.clone();
    turned(stone, c, [[0.4, 0], [0.42, 0.14], [0.36, 0.16], [0.38, 0.6], [0.36, 0.86], [0.42, 0.9], [0.42, 0.95], [0.01, 0.96]], 22, shaded(CLAY, 1.25));
    stone.at.copy(keep);
    const p = local(a, ri - 0.55, a), i = y.glow.count, mouth = [[-0.13, 0.24], [0.13, 0.24], [0.13, 0.42], [0.08, 0.52], [0, 0.55], [-0.08, 0.52], [-0.13, 0.42]];
    for (const [s, h] of mouth) y.glow.vertex(p(-s, h, -0.4), vec(-Math.sin(a), 0, -Math.cos(a)), 0.985, 0.985, [1.4, 0.6, 0.22]);
    for (let k = 1; k < mouth.length - 1; k++) y.glow.index.push(i, i + k, i + k + 1);
    stone.pole([...mouth, mouth[0]].map(([s, h]) => p(-s * 1.12, 0.39 + (h - 0.39) * 1.1, -0.4)), 0.032, 6, shaded(CLAY, 0.7));
    stone.pole([p(0, 0.9, 0.05), p(0, 2.1, 0.08), p(0, top + 0.5, -0.2)], 0.09, 10, IRON);
    stand(a, ri - 0.55, 0.42, 1);
    return on(a, ri - 0.55, 1.01);
  };
  const cushion = (a, r, colour, s = 0.27) => cloth.add(new THREE.SphereGeometry(1, 16, 10), new THREE.Matrix4().makeScale(s, 0.09, s).setPosition(...on(a, r, floor + 0.09).toArray()), y.tone(colour, 0.3), 0.3);
  const herbs = (a0, a1, n) => { const w = k => on(mix(a0, a1, k / n), ri - 0.42, top - 0.12); timber.pole([w(0), w(n / 2), w(n)], 0.018, 5, ROPE); for (let k = 1; k < n; k++) { const p = w(k); timber.pole([p, p.clone().add(vec(0, -0.16, 0))], 0.006, 4, ROPE); y.bush(p.clone().add(vec(0, -0.27, 0)), 0.14, 5, k % 2); } };
  const coil = (at, r, n, colour = ROPE) => { for (let k = 0; k < n; k++) timber.pole(Array.from({ length: 16 }, (_, i) => vec(at.x + Math.cos(i / 16 * TAU) * r * (1 - (k % 2) * 0.09), at.y + 0.03 + k * 0.05, at.z + Math.sin(i / 16 * TAU) * r * (1 - (k % 2) * 0.09))), 0.028, 6, y.tone(colour, 0.2), { closed: true }); };
  const table = (a, r, wide, high = 0.72) => { // a slab on splayed legs
    const c = on(a, r, 0);
    turned(timber, c.clone().setY(high - 0.06), [[wide * 0.94, 0], [wide, 0.02], [wide, 0.055], [0.01, 0.06]], 26, OAK, { tile: 0.7 });
    for (let k = 0; k < 4; k++) { const b = k / 4 * TAU + 0.5; timber.pole([vec(c.x + Math.cos(b) * wide * 0.8, 0.04, c.z + Math.sin(b) * wide * 0.8), vec(c.x + Math.cos(b) * wide * 0.5, high - 0.05, c.z + Math.sin(b) * wide * 0.5)], 0.035, 6, POST); }
    solid(c.x, c.z, wide * 0.92, high + 0.2);
    return (s, t, h = high) => vec(c.x + s, h, c.z + t);
  };
  const candle = p => { turned(brass, p, [[0.055, 0], [0.05, 0.012], [0.015, 0.02], [0.015, 0.05], [0.03, 0.055], [0.03, 0.065]], 12, [0.7, 0.45, 0.18]); turned(stone, p.clone().add(vec(0, 0.065, 0)), [[0.017, 0], [0.017, 0.1], [0.002, 0.104]], 8, [0.9, 0.84, 0.68]); const i = y.glow.count, f = p.clone().add(vec(0, 0.17, 0)); y.glow.lathe([[0.001, f.y], [0.012, f.y + 0.018], [0.008, f.y + 0.04], [0.001, f.y + 0.062]].map(q => q), 7, [1.5, 1.2, 0.8]); for (let k = i; k < y.glow.count; k++) { y.glow.uv.splice(k * 2, 2, 0.985, 0.985); } shiftBy(y.glow, i, f.x, f.z); };
  const shiftBy = (kit, from, x, z) => { const d = vec(x, 0, z).transformDirection(kit.at).multiplyScalar(Math.hypot(x, z)); for (let k = from; k < kit.count; k++) { kit.position[k * 3] += d.x; kit.position[k * 3 + 2] += d.z; } };
  const P = Math.PI;

  const scenes = {
    rope() {
      bed(-2.15, RUST, OCHRE); rug(0, 0, 1.25, [RUST, CREAM, RUST, OCHRE, RUST]);
      shelf(2.35, 0.48, [0.42, 0.85, 1.28, 1.72], ['jars', 'cloths', 'rolls']);
      coil(on(1.15, ri - 0.4), 0.3, 7); coil(on(0.85, ri - 0.38, floor), 0.24, 4, [1.2, 0.8, 0.45]); stand(1.05, ri - 0.4, 0.4, 0.5);
      for (const [a, h] of [[0.98, 1.7], [1.16, 1.55]]) for (let k = 0; k < 4; k++) timber.pole(Array.from({ length: 14 }, (_, i) => { const b = i / 14 * TAU, p = local(a, o.wall(h) - 0.26); return p(Math.cos(b) * (0.15 + k * 0.006), h - 0.2 + Math.sin(b) * 0.24, -k * 0.03); }), 0.018, 5, y.tone(ROPE, 0.3), { closed: true });
      prop('wine_barrel_01', P - 0.05, ri - 0.5, floor, 0.85); stand(P - 0.05, ri - 0.5, 0.36, 1); prop('wicker_basket_01', -1.0, ri - 0.45, floor, 1.2); stand(-1.0, ri - 0.45, 0.3, 0.5);
      prop('wooden_lantern_01', P - 0.05, ri - 0.5, floor + 0.8, 0.8); picture(P, 1.72, 0.55, 'map');
    },
    letters() {
      bed(2.2, OCHRE, CREAM); rug(0, 0, 1.2, [OCHRE, PLUM, OCHRE, CREAM, OCHRE]);
      const p = table(-2.1, ri - 0.85, 0.56); prop('painted_wooden_chair_02', -1.75, 1.05, floor, 1, 1.0 - 2.1 + P * 0.0); stand(-1.75, 1.05, 0.26, 0.6);
      for (let k = 0; k < 9; k++) { const s = (rnd() - 0.5) * 0.6, t = (rnd() - 0.5) * 0.6; box(p(s, t, 0.726 + k * 0.002), 0.15, 0.004, 0.1, rnd() * 3, [0.88, 0.8, 0.62], cloth); if (k % 2) turned(stone, p(s, t, 0.731 + k * 0.002), [[0.012, 0], [0.001, 0.005]], 8, [0.55, 0.05, 0.04]); }
      candle(p(0.2, -0.25, 0.727));
      for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) { const a = P + (k - 2.5) * 0.115, h = 0.75 + r * 0.27, q = local(a, o.wall(h) - 0.3); for (const s of [-1, 1]) timber.beam(q(s * 0.14, h, 0), q(s * 0.14, h + 0.27, 0), 0.02, 0.24, POST); timber.beam(q(-0.15, h, 0), q(0.15, h, 0), 0.24, 0.02, OAK); if (rnd() < 0.7) for (let e = 0; e < 1 + rnd() * 3; e++) box(q((rnd() - 0.5) * 0.06, h + 0.012 + e * 0.014, 0.02), 0.19, 0.012, 0.16, a, y.tone([0.86, 0.76, 0.56], 0.4), cloth); }
      for (const k of [-0.25, 0, 0.25]) stand(P + k, ri - 0.25, 0.22, 2);
      prop('vintage_suitcase', 1.15, ri - 0.45, floor, 0.9); stand(1.15, ri - 0.45, 0.35, 0.5); picture(-1.2, 1.7, 0.5, 'map');
    },
    wool() {
      bed(-2.2, PLUM, CREAM); rug(0, 0.1, 1.35, [PLUM, OCHRE, PLUM, CREAM, TEAL, CREAM]);
      const s = stove(2.35); y.prop('brass_pot_01', s, 0.9, 1);
      prop('Rockingchair_01', 1.35, 1.35, floor, 1, 1.35 + P + 0.5); stand(1.35, 1.35, 0.42, 0.9);
      prop('spinning_wheel_01', P, ri - 0.62, floor, 1, 0.3); stand(P, ri - 0.62, 0.42, 1);
      shelf(P - 0.05, 0.42, [1.62], ['yarn', 'yarn', 'cloths']); hanging(-1.15, 1.95, 0.7, 1.0, 'weaving'); prop('wicker_basket_01', 0.85, ri - 0.4, floor, 1.2); stand(0.85, ri - 0.4, 0.28, 0.5);
      for (let k = 0; k < 6; k++) { const a = k * 1.05; cloth.add(new THREE.SphereGeometry(0.075, 12, 9), new THREE.Matrix4().setPosition(...on(0.85, ri - 0.4, 0.27 + (k > 3 ? 0.09 : 0)).add(vec(Math.cos(a) * 0.1, 0, Math.sin(a) * 0.1)).toArray()), BOOKS[k], 0.12); }
    },
    kitchen() {
      const s = stove(P); y.prop('brass_pot_01', s, 1.25, 1); rug(0, 0, 1.3, [RUST, CREAM, TEAL, CREAM, RUST]);
      shelf(2.25, 0.4, [0.5, 0.95, 1.4, 1.85], ['jars', 'jars', 'none']); shelf(-2.25, 0.36, [1.45, 1.85], ['jars', 'jars', 'cloths']);
      const p = table(-1.55, 1.55, 0.66); y.prop('tea_set_01', p(0, 0.05), 0.8, 0.4); y.prop('croissant', p(0.3, -0.28), 1, 1); y.prop('wooden_bowl_02', p(-0.3, -0.3), 1.7, 0);
      for (const b of [0.6, 2.4, 4.4]) { const q = p(Math.cos(b) * 0.95, Math.sin(b) * 0.95, floor); if (Math.hypot(q.x, q.z) < ri - 0.35) { y.prop('wooden_stool_01', q, 0.95, b); solid(q.x, q.z, 0.22, 0.5); } }
      box(on(-2.3, ri - 0.36, floor), 1.0, 0.82, 0.42, -2.3, OAK); box(on(-2.3, ri - 0.38, floor + 0.82), 1.08, 0.05, 0.48, -2.3, PALE); stand(-2.5, ri - 0.36, 0.3, 1); stand(-2.1, ri - 0.36, 0.3, 1); prop('jug_01', -2.42, ri - 0.4, 0.92, 1); prop('wooden_bowl_02', -2.2, ri - 0.4, 1.56, 1.1);
      herbs(1.35, 1.95, 5); herbs(-2.9, -2.5, 4); prop('wine_barrel_01', 1.25, ri - 0.48, floor, 0.8); stand(1.25, ri - 0.48, 0.34, 1);
    },
    garden() {
      if (!o.level) bed(2.2, TEAL, MOSS); else shelf(2.2, 0.5, [0.42, 0.85, 1.28, 1.72], ['jars', 'jars', 'cloths']);
      rug(0, 0, 1.15, [MOSS, CREAM, MOSS, TEAL, MOSS]);
      box(on(-2.05, ri - 0.4, floor), 1.5, 0.8, 0.5, -2.05, POST); box(on(-2.05, ri - 0.42, floor + 0.8), 1.6, 0.05, 0.56, -2.05, PALE); for (const k of [-0.24, 0, 0.24]) stand(-2.05 + k, ri - 0.4, 0.32, 1);
      for (const [k, s] of [[-0.24, 0.62], [-0.1, 0.8], [0.05, 0.55], [0.2, 0.75]]) y.pot(on(-2.05 + k, ri - 0.4, 0.9), s, [[1.5, 0.62, 0.08], [1.35, 0.2, 0.32], [1.5, 1.35, 1.15], [0.72, 0.42, 1.35]][Math.floor(rnd() * 4)]);
      prop('watering_can_metal_01', 1.1, ri - 0.45, floor, 1); stand(1.1, ri - 0.45, 0.24, 0.5); prop('potted_plant_04', P, ri - 0.5, floor, 2.64); stand(P, ri - 0.5, 0.3, 1);
      shelf(P, 0.36, [1.72], ['jars', 'rolls']); herbs(-1.6, -1.1, 4); herbs(1.4, 1.9, 4); picture(1.25, 1.65, 0.5, 'weaving'); y.pot(on(-1.05, ri - 0.35, floor), 1.3, [1.5, 1.05, 0.2]); stand(-1.05, ri - 0.35, 0.28, 0.8);
    },
    music() {
      bed(-2.2, PLUM, TEAL); rug(0.2, 0.2, 1.3, [TEAL, OCHRE, PLUM, OCHRE, TEAL]); for (const [a, r, c] of [[1.9, 1.55, OCHRE], [2.35, 1.35, RUST], [1.45, 1.4, PLUM]]) cushion(a, r, c);
      const p = local(2.2, ri - 0.3, 2.2); y.prop('Ukulele_01', p(0.1, 0.45, 0), 1.1, 2.2 + P); for (const q of [[1.55, 0.27, 0.5], [1.3, 0.2, 0.36]]) { const [a, r, h] = q, c = on(a, ri - 0.42); turned(timber, c, [[r * 0.8, 0], [r, h * 0.5], [r * 0.93, h]], 18, OAK); turned(cloth, c.clone().setY(c.y + h), [[r * 0.95, -0.03], [r * 0.95, 0.012], [0.01, 0.02]], 18, CREAM); timber.pole(Array.from({ length: 18 }, (_, i) => vec(c.x + Math.cos(i / 18 * TAU) * r * 0.97, c.y + h - 0.03, c.z + Math.sin(i / 18 * TAU) * r * 0.97)), 0.015, 5, RUST, { closed: true }); solid(c.x, c.z, r, 0.6); }
      for (let k = 0; k < 7; k++) { const q = on(P - 0.42 + k * 0.05, ri - 0.45, top - 0.2); brass.pole([q, q.clone().add(vec(0, -0.75 + k * 0.07, 0))], 0.016, 8, [0.8, 0.56, 0.24]); timber.pole([q, q.clone().add(vec(0, 0.35, 0))], 0.004, 3, ROPE); }
      box(on(P, ri - 0.4, floor), 0.9, 0.45, 0.42, P, OAK); stand(P, ri - 0.4, 0.42, 0.6); prop('throw_pillows_01', P, ri - 0.42, floor + 0.45, 0.8); shelf(2.85, 0.3, [1.5, 1.85], ['rolls', 'books']); hanging(-1.15, 1.95, 0.65, 0.95, 'weaving');
    },
    stars() {
      if (!o.level) bed(-2.2, NIGHT, CREAM); else shelf(-2.2, 0.5, [0.42, 0.85, 1.28, 1.72], ['books', 'rolls', 'books']);
      rug(0, 0, 1.35, [NIGHT, OCHRE, NIGHT, CREAM, NIGHT, OCHRE]);
      const c = on(1.75, 1.5), q = 1.42; for (let k = 0; k < 3; k++) { const b = k / 3 * TAU; timber.pole([vec(c.x + Math.cos(b) * 0.42, floor, c.z + Math.sin(b) * 0.42), vec(c.x + Math.cos(b) * 0.05, 1.2, c.z + Math.sin(b) * 0.05)], [0.028, 0.022], 7, OAK); }
      const way = vec(Math.sin(1.5) * 0.78, 0.5, Math.cos(1.5) * 0.78), mid = c.clone().setY(1.3), t = s => mid.clone().addScaledVector(way, s); brass.pole([t(-0.55), t(-0.5), t(-0.1)], [0.035, 0.04, 0.04], 14, [0.8, 0.52, 0.2]); brass.pole([t(-0.1), t(0.3)], 0.055, 16, [0.45, 0.24, 0.12]); brass.pole([t(0.3), t(0.72), t(0.74), t(0.8)], [0.07, 0.07, 0.085, 0.085], 16, [0.8, 0.52, 0.2]); turned(brass, c.clone().setY(1.18), [[0.06, 0], [0.07, 0.05], [0.03, 0.12]], 12, [0.7, 0.45, 0.18]); solid(c.x, c.z, 0.4, 1.6);
      const p = table(P + 0.1, ri - 0.8, 0.55); art.quad(p(-0.34, 0.3, 0.725), p(0.34, 0.3, 0.725), p(0.34, -0.38, 0.725), p(-0.34, -0.38, 0.725), [0.502, 0.004, 0.748, 0.996], [1, 1, 1]); candle(p(0.42, 0.1, 0.72));
      picture(P, 1.8, 0.62, 'oru'); shelf(2.55, 0.26, [1.45, 1.85], ['books', 'rolls']); prop('wooden_stool_01', P - 0.05, 0.95, floor, 0.95); stand(P - 0.05, 0.95, 0.2, 0.5); hanging(-1.15, 2.0, 0.7, 0.95, 'stars');
    },
    carving() {
      bed(2.2, RUST, TEAL); rug(0, 0, 1.1, [OCHRE, RUST, OCHRE, CREAM]);
      const a = -2.1, p = local(a, ri - 0.5); timber.plank(p(-0.85, 0.82, -0.3), p(-0.85, 0.82, 0.3), p(0.85, 0.82, 0.3), p(0.85, 0.82, -0.3), 0.1, PALE); for (const s of [-0.72, 0.72]) for (const t of [-0.22, 0.22]) timber.beam(p(s, 0.05, t), p(s, 0.74, t), 0.1, 0.1, POST); for (const s of [-0.6, 0, 0.6]) { const q = p(s, 0, 0); solid(q.x, q.z, 0.34, 1); }
      y.prop('carved_wooden_elephant', p(-0.4, 0.83, 0), 2.6, a + 1); y.prop('carved_wooden_elephant', p(-0.12, 0.83, 0.1), 1.56, a - 0.5); y.prop('wooden_axe_02', p(0.4, 0.86, 0), 1, a); y.prop('wooden_bowl_02', p(0.7, 0.83, 0.05), 1.7, 0);
      for (let k = 0; k < 60; k++) { const q = p((rnd() - 0.5) * 1.8, floor + 0.01, -0.2 - rnd() * 0.55), b = rnd() * TAU, s = 0.02 + rnd() * 0.03; timber.quad(q, q.clone().add(vec(Math.cos(b) * s * 2, 0.006, Math.sin(b) * s * 2)), q.clone().add(vec(Math.cos(b + 0.6) * s * 2, 0.025, Math.sin(b + 0.6) * s * 2)), q.clone().add(vec(Math.cos(b + 1.4) * s, 0.012, Math.sin(b + 1.4) * s)), [0, 0, 0.05, 0.05], shaded(PALE, 1.15)); }
      for (let k = 0; k < 6; k++) { const q = on(P - 0.35 + k * 0.13, ri - 0.22 - (k % 2) * 0.06), l = 1.5 + rnd() * 0.5; timber.pole([q, on(P - 0.35 + k * 0.13, ri - 0.06, l)], 0.035 + rnd() * 0.02, 7, y.tone(OAK, 0.6)); } stand(P, ri - 0.2, 0.3, 1.5); stand(P - 0.35, ri - 0.2, 0.2, 1.5); stand(P + 0.3, ri - 0.2, 0.2, 1.5);
      shelf(-2.1, 0.42, [1.6], ['jars', 'none']); prop('wooden_crate_02', 1.15, ri - 0.45, floor, 0.9); stand(1.15, ri - 0.45, 0.32, 0.6); picture(1.2, 1.75, 0.5, 'oru');
    },
    harbour() {
      bed(-2.2, TEAL, CREAM); rug(0, 0, 1.25, [TEAL, CREAM, TEAL, RUST, TEAL]); hanging(P, 2.0, 1.0, 1.0, 'map');
      prop('treasure_chest', P, ri - 0.55, floor, 0.8); stand(P, ri - 0.55, 0.45, 0.8); prop('wooden_crate_02', 2.35, ri - 0.5, floor, 1.05); stand(2.35, ri - 0.5, 0.4, 0.8); prop('wooden_lantern_01', 2.35, ri - 0.5, 0.62, 0.9);
      coil(on(1.2, ri - 0.4), 0.27, 6); stand(1.2, ri - 0.4, 0.32, 0.4); shelf(2.15, 0.36, [1.5, 1.85], ['rolls', 'jars', 'books']); prop('vintage_suitcase', -1.0, ri - 0.45, floor, 0.9); stand(-1.0, ri - 0.45, 0.32, 0.5);
      const w = local(2.75, o.wall(1.65) - 0.24), R = 0.33; timber.pole(Array.from({ length: 24 }, (_, k) => w(Math.cos(k / 24 * TAU) * R, 1.65 + Math.sin(k / 24 * TAU) * R, 0)), 0.03, 7, OAK, { closed: true }); for (let k = 0; k < 8; k++) timber.pole([w(0, 1.65, 0), w(Math.cos(k / 8 * TAU) * (R + 0.12), 1.65 + Math.sin(k / 8 * TAU) * (R + 0.12), 0)], [0.02, 0.022], 6, PALE); // a ship's wheel
    },
    tea() {
      rug(0, -0.3, 1.6, [RUST, OCHRE, CREAM, TEAL, CREAM, RUST]); const s = stove(2.6); y.prop('brass_pot_01', s, 1, 2);
      const p = table(P + 0.2, 0.85, 0.52, 0.34); y.prop('tea_set_01', p(0, 0), 0.95, 0.6); y.prop('croissant', p(0.32, 0.2), 1, 1); y.prop('croissant', p(0.25, 0.32), 0.9, 2.4);
      const c = on(P + 0.2, 0.85); [[0.4, RUST], [1.7, OCHRE], [2.9, TEAL], [4.2, PLUM], [5.4, MOSS]].forEach(([b, q]) => cloth.add(new THREE.SphereGeometry(1, 16, 10), new THREE.Matrix4().makeScale(0.29, 0.09, 0.29).setPosition(c.x + Math.cos(b) * 0.95, floor + 0.09, c.z + Math.sin(b) * 0.95), y.tone(q, 0.3), 0.3));
      shelf(-2.35, 0.5, [0.45, 0.9, 1.35, 1.8], ['jars', 'jars', 'jars']); shelf(2.0, 0.3, [1.5, 1.85], ['jars', 'jars']); hanging(P + 0.15, 2.05, 0.95, 0.9, 'weaving'); herbs(1.1, 1.9, 6); prop('potted_plant_04', -1.2, ri - 0.45, floor, 2.4); stand(-1.2, ri - 0.45, 0.28, 0.8); prop('brass_vase_03', 1.2, ri - 0.4, floor, 2.52); stand(1.2, ri - 0.4, 0.2, 0.6);
    },
    books() {
      rug(0, 0, 1.45, [PLUM, OCHRE, PLUM, CREAM, NIGHT, CREAM]); shelf(-2.2, 0.62, [0.12, 0.48, 0.84, 1.2, 1.56, 1.92], ['books']); shelf(2.2, 0.62, [0.12, 0.48, 0.84, 1.2, 1.56, 1.92], ['books', 'books', 'rolls']);
      const p = table(P, 1.55, 0.55); candle(p(-0.3, -0.1, 0.72)); for (let k = 0; k < 4; k++) box(p(0.28, -0.08, 0.72 + k * 0.045), 0.2, 0.04, 0.27, k * 0.3, BOOKS[k], cloth);
      for (const s of [-1, 1]) cloth.sheet((u, v) => p(s * u * 0.17, 0.12 + (v - 0.5) * 0.24, 0.735 + 0.03 * Math.sin(u * P)), 6, 2, [0.92, 0.84, 0.66]);
      prop('Rockingchair_01', 1.15, 1.5, floor, 1, 1.15 + P + 0.6); stand(1.15, 1.5, 0.42, 0.9); prop('wooden_stool_01', P, 0.75, floor, 0.95); stand(P, 0.75, 0.2, 0.5); picture(P, 1.75, 0.62, 'oru'); cushion(-1.1, ri - 0.7, OCHRE, 0.34); cushion(-1.25, ri - 0.5, TEAL, 0.3);
    },
    loom() {
      rug(0.3, 0.4, 1.1, [TEAL, CREAM, RUST, CREAM, OCHRE]); const a = P + 0.25, p = local(a, 1.45), W = 0.62;
      for (const s of [-1, 1]) { for (const t of [-0.5, 0.5]) timber.beam(p(s * W, 0.05, t), p(s * W, t > 0 ? 1.75 : 1.0, t), 0.08, 0.08, OAK); timber.beam(p(s * W, 0.94, -0.55), p(s * W, 0.94, 0.55), 0.06, 0.09, OAK); timber.beam(p(s * W, 0.25, -0.5), p(s * W, 0.25, 0.5), 0.05, 0.07, POST); }
      for (const [h, t, r] of [[0.96, -0.48, 0.05], [0.98, 0.48, 0.06], [1.68, 0.5, 0.045], [0.42, -0.42, 0.075]]) timber.pole([p(-W - 0.08, h, t), p(W + 0.08, h, t)], r, 10, PALE);
      for (let k = 0; k < 46; k++) { const s = mix(-W + 0.09, W - 0.09, k / 45); cloth.pole([p(s, 1.0, 0), p(s, 1.04, 0.46)], 0.004, 3, k % 6 < 3 ? CREAM : OCHRE); }
      art.quad(p(-W + 0.08, 1.012, -0.46), p(W - 0.08, 1.012, -0.46), p(W - 0.08, 1.002, 0), p(-W + 0.08, 1.002, 0), [0.752, 0.5, 0.998, 0.996], [1, 1, 1]); art.quad(p(-W + 0.08, 1.002, 0), p(W - 0.08, 1.002, 0), p(W - 0.08, 1.012, -0.46), p(-W + 0.08, 1.012, -0.46), [0.752, 0.5, 0.998, 0.996], [1, 1, 1]);
      timber.beam(p(-W, 1.32, 0.05), p(W, 1.32, 0.05), 0.05, 0.05, DARK); timber.beam(p(-W, 1.08, 0.05), p(W, 1.08, 0.05), 0.04, 0.07, PALE); for (const s of [-0.45, 0, 0.45]) { const q = p(s, 0, 0); solid(q.x, q.z, 0.42, 1.2); } prop('wooden_stool_01', a, 0.62, floor, 0.95); stand(a, 0.62, 0.2, 0.5);
      shelf(2.15, 0.42, [0.42, 0.85, 1.28, 1.72], ['yarn', 'cloths', 'yarn']); shelf(-2.1, 0.34, [1.5, 1.85], ['yarn', 'cloths']); prop('spinning_wheel_01', -1.75, ri - 0.65, floor, 1, 0.4); stand(-1.75, ri - 0.65, 0.42, 1); hanging(1.15, 2.0, 0.6, 1.1, 'weaving'); prop('wicker_basket_01', -1.05, ri - 0.4, floor, 1.1); stand(-1.05, ri - 0.4, 0.28, 0.5);
    },
    games() {
      rug(0, 0, 1.6, [NIGHT, RUST, OCHRE, RUST, NIGHT, CREAM]); const p = table(P, 0.9, 0.5, 0.62); y.prop('chess_set', p(0, 0, 0.62), 1, 0.4); for (const b of [0.5, 2.6]) { const q = p(Math.cos(b) * 0.85, Math.sin(b) * 0.85, floor); y.prop('wooden_stool_01', q, 0.95, b); solid(q.x, q.z, 0.2, 0.5); }
      shelf(-2.2, 0.45, [0.42, 0.85, 1.28, 1.72], ['books', 'jars', 'cloths']); prop('painted_wooden_cabinet', 2.3, ri - 0.42, floor, 0.8); stand(2.3, ri - 0.42, 0.45, 1.5); prop('Ukulele_01', -1.3, ri - 0.3, 0.5, 1.1); prop('throw_pillows_01', 1.35, ri - 0.6, floor, 1); stand(1.35, ri - 0.6, 0.35, 0.4); picture(P, 1.78, 0.6, 'stars'); prop('potted_plant_04', -2.75 + TAU, ri - 0.4, floor, 2.16); stand(-2.75, ri - 0.4, 0.26, 0.8);
    },
    maps() {
      rug(0, 0, 1.4, [OCHRE, NIGHT, OCHRE, CREAM, OCHRE]); const p = table(P, 1.35, 0.78); art.quad(p(-0.5, 0.42, 0.726), p(0.5, 0.42, 0.726), p(0.5, -0.5, 0.726), p(-0.5, -0.5, 0.726), [0.252, 0.004, 0.498, 0.996], [1, 1, 1]); candle(p(0.56, 0.1, 0.72)); y.prop('brass_vase_03', p(-0.6, -0.15), 1.08, 0);
      shelf(-2.1, 0.45, [0.42, 0.85, 1.28, 1.72], ['rolls', 'rolls', 'books']); prop('painted_wooden_cabinet', 2.1, ri - 0.42, floor, 0.8); stand(2.1, ri - 0.42, 0.45, 1.5); hanging(P, 2.05, 1.05, 1.05, 'map'); picture(1.2, 1.7, 0.5, 'stars'); prop('wooden_stool_01', P + 0.1, 0.3, floor, 0.95); stand(P + 0.1, 0.3, 0.2, 0.5); prop('vintage_suitcase', -1.05, ri - 0.45, floor, 0.9); stand(-1.05, ri - 0.45, 0.32, 0.5);
      const g = on(2.75, ri - 0.5), k = 0.2; timber.pole([g, g.clone().setY(0.62)], 0.035, 8, DARK); turned(timber, g, [[0.2, 0], [0.18, 0.04], [0.03, 0.08]], 14, DARK); cloth.add(new THREE.SphereGeometry(k, 22, 14), new THREE.Matrix4().setPosition(g.x, 0.86, g.z), [0.16, 0.34, 0.33], 0.4); brass.pole(Array.from({ length: 24 }, (_, i) => vec(g.x + Math.cos(i / 24 * TAU) * 0.235, 0.86 + Math.sin(i / 24 * TAU) * 0.235, g.z)), 0.01, 5, [0.8, 0.52, 0.2], { closed: true }); solid(g.x, g.z, 0.24, 1);
    },
    treasure() {
      rug(0, 0, 1.5, [RUST, OCHRE, RUST, NIGHT, OCHRE, NIGHT]); prop('treasure_chest', P, ri - 0.65, floor, 1); stand(P, ri - 0.65, 0.5, 0.9); prop('treasure_chest', 2.1, ri - 0.5, floor, 0.65); stand(2.1, ri - 0.5, 0.35, 0.6);
      shelf(-2.05, 0.45, [0.42, 0.85, 1.28, 1.72], ['jars', 'books', 'jars']); for (const [a, r, s] of [[2.5, ri - 0.35, 1.3], [2.75, ri - 0.4, 1], [-2.75, ri - 0.4, 1.4]]) { prop('brass_vase_03', a, r, floor, s); stand(a, r, 0.18, 0.5); } prop('brass_pot_01', -2.55, ri - 0.75, floor, 1); prop('carved_wooden_elephant', 1.55, ri - 0.45, floor, 4.16); stand(1.55, ri - 0.45, 0.25, 0.4);
      const c = on(P, ri - 1.25); for (let k = 0; k < 90; k++) { const a = rnd() * TAU, r = Math.sqrt(rnd()) * 0.42, q = vec(c.x + Math.cos(a) * r, floor + 0.004 + rnd() * 0.03 * (1 - r), c.z + Math.sin(a) * r); turned(brass, q, [[0.022, 0], [0.022, 0.005], [0.001, 0.006]], 9, [0.95, 0.62, 0.2]); }
      picture(1.25, 1.75, 0.5, 'oru'); hanging(P, 2.05, 0.9, 0.95, 'stars'); prop('wooden_lantern_01', -1.15, ri - 0.4, floor, 1); stand(-1.15, ri - 0.4, 0.2, 0.5);
    },
  };
  scenes[theme]();
  // Every house: a panelled foot to the wall, swags under the roof, bunting, pegs by the door and a mat inside it.
  const gap = Math.asin(o.half / o.wall(1)) + 0.05, trims = [o.cloth, shaded(CREAM, 0.8), OCHRE, TEAL, RUST];
  timber.lathe([[o.wall(0) - 0.135, 0.04], [o.wall(0.45) - 0.135, 0.45], [o.wall(0.92) - 0.135, 0.92]], 40, [1.15, 0.94, 0.72], { tile: 0.8, inside: true, from: gap, sweep: TAU - 2 * gap, shade: h => 0.7 + 0.3 * h });
  for (let k = 0; k < 44; k++) { const a = mix(gap, TAU - gap, (k + 0.5) / 44); timber.beam(on(a, o.wall(0) - 0.14, 0.05), on(a, o.wall(0.9) - 0.14, 0.92), 0.018, 0.012, DARK); }
  for (let k = 0; k < 6; k++) { // cloth gathered from the ring of the roof to the wall
    const a = (k + 0.5) / 6 * TAU, colour = shaded(k % 2 ? CREAM : o.cloth, k % 2 ? 0.62 : 0.8);
    cloth.sheet((u, v) => { const b = a + (u - 0.5) * (0.34 + 0.5 * v), r = mix(0.3, o.wall(top) - 0.2, v); return on(b, r, top + 1.12 * (1 - v) - 0.42 * Math.sin(v * P) * (0.75 + 0.25 * Math.cos((u - 0.5) * TAU)) + 0.025 * Math.sin(u * 25) + 0.03); }, 14, 10, colour, { pattern: u => (u < 0.08 || u > 0.92 ? shaded(OCHRE, 0.7) : null) });
  }
  for (let k = 0; k < 26; k++) { // bunting
    const a0 = mix(gap + 0.1, TAU - gap - 0.1, k / 26), a1 = mix(gap + 0.1, TAU - gap - 0.1, (k + 0.86) / 26), h = 2.38 * o.tall - 0.07 * Math.sin((k + 0.5) / 26 * 6 * P) ** 2, r = o.wall(h) - 0.2, c = shaded(trims[k % 5], 1.9);
    const i = cloth.count, inward = on(a0, -1, 0); for (const p of [on(a0, r, h), on(a1, r, h), on((a0 + a1) / 2, r - 0.015, h - 0.17)]) cloth.vertex(p, inward, p.x * 2, p.y * 2, c); cloth.index.push(i, i + 1, i + 2, i, i + 2, i + 1);
  }
  for (const s of [-1, 1]) { // a coat, a bag and a hat
    const p = local(s * 0.56, o.wall(1.5) - 0.17); timber.beam(p(-0.32, 1.62, 0), p(0.32, 1.62, 0), 0.03, 0.09, PALE);
    for (const q of [-0.2, 0.02, 0.22]) timber.pole([p(q, 1.62, 0), p(q, 1.66, -0.09)], 0.013, 5, DARK);
    const c = shaded(trims[(s > 0 ? 3 : 0) + (theme.length % 2)], 0.75), front = (u, v) => -0.1 + 0.05 * Math.sin(u * 14) * v - 0.05 * Math.sin(u * P);
    if (s > 0) cloth.sheet((u, v) => p(-0.2 + (u - 0.5) * (0.1 + 0.42 * Math.min(1, v * 2.5)), 1.64 - v * 0.82, front(u, v)), 15, 14, c, { pattern: (u, v) => (v > 0.93 || Math.abs(u - 0.5) < 0.03 ? shaded(CREAM, 0.7) : null) });
    else { cloth.pole([p(-0.2, 1.64, -0.08), p(-0.28, 1.36, -0.07), p(-0.12, 1.36, -0.07), p(-0.19, 1.64, -0.08)], 0.01, 5, ROPE); cloth.add(new THREE.SphereGeometry(1, 14, 10), new THREE.Matrix4().makeRotationY(s * 0.56).setPosition(p(-0.2, 1.25, -0.08)).multiply(new THREE.Matrix4().makeScale(0.15, 0.16, 0.06)), c, 0.3); }
    const hat = p(0.22, 1.62, -0.07), m = cloth.at.clone(); cloth.at.multiply(new THREE.Matrix4().makeTranslation(hat.x, hat.y, hat.z).multiply(new THREE.Matrix4().makeRotationY(s * 0.56 + P)).multiply(new THREE.Matrix4().makeRotationX(1.25))); cloth.lathe([[0.2, 0], [0.11, 0.01], [0.1, 0.1], [0.06, 0.13], [0.001, 0.135]], 20, [0.72, 0.56, 0.32], { tile: 0.2 }); cloth.lathe([[0.113, 0.012], [0.11, 0.045]], 20, c, { tile: 0.2 }); cloth.at.copy(m);
  }
  const mat = local(0, ri - 0.55); cloth.sheet((u, v) => mat((u - 0.5) * 0.95, floor + 0.018, (v - 0.5) * 0.55), 20, 8, [0.42, 0.32, 0.18], { pattern: (u, v) => (u < 0.08 || u > 0.92 || Math.floor(v * 8) % 4 === 1 ? shaded(o.cloth, 0.7) : null) });
  y.lantern(vec(0, top + 1.2, 0), 0.23, 0.85, false);
}

// -- showing and hiding --------------------------------------------------------------------------------------

/** Other places with things of their own: { group, wants, dress(geometry, material, list) }. */
export const guests = [];
const rooms = []; // { group, shut, x, y, z, lamp, wants }
/** Where indoor lamps hang, for the lights that keep the player company. */
export const roomLamps = [];

/** Turn a furnished yard into meshes of its own. shut: what the doorway shows from afar. */
export function openRoom(scene, tex, y, house, mats, leaves, shut, far) {
  const lamp = vec(house.x, house.y + 2.45, house.z), own = { ...roomMaterials(tex, lamp), glow: mats.glow }, group = new THREE.Group();
  for (const k of Object.keys(own)) {
    if (!y[k]?.count) continue;
    const mesh = new THREE.Mesh(y[k].geometry(), own[k]);
    mesh.receiveShadow = k !== 'glow' && k !== 'pane';
    mesh.matrixAutoUpdate = false;
    group.add(mesh);
  }
  for (const mesh of leaves) group.add(mesh);
  scene.add(group, shut);
  roomLamps.push(lamp);
  rooms.push({ group, shut, lamp, far, wants: y.props, x: house.x, y: house.y, z: house.z });
}

/** Draw only the rooms near by; from farther off a lit picture fills the doorway. */
export function showRooms(eye) {
  for (const r of rooms) {
    const near = Math.abs(eye.y - r.y - 1.5) < 6 && Math.hypot(eye.x - r.x, eye.z - r.z) < r.far;
    r.group.visible = near;
    r.shut.visible = !near;
  }
}
/** Household models come after the game has begun: put each wherever it was asked for. */
export function placeModel(name, gltf) {
  gltf.scene.updateMatrixWorld(true);
  const pieces = [];
  gltf.scene.traverse(node => { if (node.isMesh) pieces.push([node.geometry.clone().applyMatrix4(node.matrixWorld), node.material]); });
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = vec(0, 1, 0), out = [];
  for (const r of [...rooms, ...guests]) {
    const list = r.wants[name];
    if (!list) continue;
    const holder = new THREE.Group();
    for (const [geometry, material] of pieces) {
      const mesh = r.dress ? r.dress(geometry.clone(), material.clone(), list, name) : new THREE.InstancedMesh(geometry, roomLit(material.clone(), 'prop', r.lamp), list.length);
      list.forEach((it, i) => mesh.setMatrixAt(i, m.compose(vec(it.x, it.y, it.z), q.setFromAxisAngle(up, it.ry), vec(it.s, it.s, it.s))));
      mesh.receiveShadow = true;
      mesh.matrixAutoUpdate = false;
      holder.add(mesh);
    }
    out.push([holder, r.group]);
  }
  return out;
}
