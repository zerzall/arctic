// Sets the inscriptions of letters.js in relief: every word is a thin plate of gold with sloping sides, so that light runs along
// its edges, and its face is shaded as if it swelled a little. They can lie on a wall, round a pillar or inside a dome.
import * as THREE from 'three';
import { LETTERS } from './letters.js';
import { vec } from './kit.js';

const known = {};
/** The words of an inscription as shapes: [outline, hole, …], each a list of [x, y] in ems, and the room it takes. */
function read(key) {
  if (known[key]) return known[key];
  const words = LETTERS[key].map(word => {
    let x0 = 1e9, x1 = -1e9;
    const shapes = word.split(';').map(shape => shape.split(',').map(line => {
      const n = line.match(/-?\d+/g), out = [];
      let x = 0, y = 0;
      for (let i = 0; i < n.length; i += 2) { x += +n[i]; y += +n[i + 1]; out.push([x / 1000, y / 1000]); x0 = Math.min(x0, x / 1000); x1 = Math.max(x1, x / 1000); }
      return out;
    }));
    return { shapes, x0, x1 };
  });
  const ys = words.flatMap(w => w.shapes.flatMap(s => s[0].map(p => p[1])));
  return known[key] = { words, low: ys.reduce((a, b) => Math.min(a, b)), top: ys.reduce((a, b) => Math.max(a, b)) };
}
const span = (words, from, to) => { let a = 1e9, b = -1e9; for (let i = from; i < to; i++) { a = Math.min(a, words[i].x0); b = Math.max(b, words[i].x1); } return [a, b]; };

/** Leaves out points that lie within `far` of the line between their neighbours: small writing needs fewer. */
function plain(line, far) {
  if (!far || line.length < 8) return line;
  const keep = new Uint8Array(line.length), half = line.length >> 1, off = (p, a, b) => { const x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y); return l < 1e-9 ? Math.hypot(p[0] - a[0], p[1] - a[1]) : Math.abs((p[0] - a[0]) * y - (p[1] - a[1]) * x) / l; };
  const part = (i, j) => { keep[i % line.length] = keep[j % line.length] = 1; let most = far, at = -1; for (let k = i + 1; k < j; k++) { const d = off(line[k], line[i], line[j % line.length]); if (d > most) { most = d; at = k; } } if (at > 0) { part(i, at); part(at, j); } };
  part(0, half); part(half, line.length);
  const out = line.filter((_, i) => keep[i]);
  return out.length > 2 ? out : line;
}

/** How the words of an inscription are best shared out over lines of the given widths: the index each line starts at, and one past the last. */
export function share(key, widths) {
  const { words } = read(key), n = words.length, m = widths.length, best = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(Infinity)), from = best.map(r => r.slice().fill(0));
  best[0][0] = 0;
  for (let l = 1; l <= m; l++) for (let j = l; j <= n; j++) for (let i = l - 1; i < j; i++) {
    const [a, b] = span(words, i, j), full = (b - a) / widths[l - 1], cost = Math.max(best[l - 1][i], full);
    if (cost < best[l][j]) { best[l][j] = cost; from[l][j] = i; }
  }
  const cuts = [n];
  for (let l = m; l > 0; l--) cuts.unshift(from[l][cuts[0]]);
  return { cuts, em: 1 / best[m][n] }; // em: the letters' size at which the fullest line just fits
}

/** Room an inscription takes at an em of 1: [wide, lowest, highest]. */
export const room = key => { const { words, low, top } = read(key), [a, b] = span(words, 0, words.length); return [b - a, low, top]; };

/**
 * Lays an inscription on the kit. `at(x, y, z)` gives the place of a point of the writing: x to the right of its middle, y up from
 * its baseline, z out of the wall; without it the writing lies flat. `wide` spreads the words to fill that width.
 */
export function inscribe(kit, key, { em, at = vec, part, wide, middle = true, deep = 0.016, colour = [1, 0.8, 0.42], rough = 0 }) {
  const { words, low, top } = read(key), [from, to] = part || [0, words.length], [left, right] = span(words, from, to), y0 = middle ? -(low + top) / 2 * em : 0;
  const more = wide && to - from > 1 ? Math.min((wide / em - (right - left)) / (to - from - 1), 0.75) : 0, half = (left + right) / 2 - more * (to - from - 1) / 2;
  const O = vec(), N = vec(), slope = Math.min(deep * 0.62, em * 0.011);
  const put = (x, y, z, nx, ny, nz, shade) => { const p = at(x, y, z), q = at(x + nx * 1e-3, y + ny * 1e-3, z + nz * 1e-3); return kit.vertex(O.copy(p), N.subVectors(q, p).normalize(), x, y, colour, shade); };
  for (let w = from; w < to; w++) {
    const go = -(w - from) * more - half; // the first word stands on the right
    for (const shape of words[w].shapes) {
      const lines = shape.map(l => plain(l, rough).map(([x, y]) => [(x + go) * em, y * em + y0])), caps = [];
      for (const line of lines) {
        const n = line.length, edge = line.map((p, i) => { const q = line[(i + 1) % n], x = q[0] - p[0], y = q[1] - p[1], l = Math.hypot(x, y) || 1; return [y / l, -x / l]; });
        const first = line.map((p, i) => { // each corner is rounded in shade, or parted where it is sharp
          const a = edge[(i - 1 + n) % n], b = edge[i], dot = a[0] * b[0] + a[1] * b[1], x = a[0] + b[0], y = a[1] + b[1], l = Math.hypot(x, y) || 1, m = [x / l, y / l], reach = slope / Math.max(0.45, Math.sqrt(Math.max(0, (1 + dot) / 2)));
          const ix = p[0] - m[0] * reach, iy = p[1] - m[1] * reach, pair = q => { const k = put(p[0], p[1], 0, q[0] * 0.8, q[1] * 0.8, 0.6, 0.5); put(ix, iy, deep, q[0] * 0.8, q[1] * 0.8, 0.6, 1); return k; };
          caps.push([ix, iy, m]);
          return dot > 0.72 ? [pair(m)] : [pair(a), pair(b)];
        });
        for (let i = 0; i < n; i++) { const a = first[i].at(-1), b = first[(i + 1) % n][0]; kit.index.push(a, b, b + 1, a, b + 1, a + 1); }
      }
      const base = kit.count;
      for (const [x, y, m] of caps) put(x, y, deep, m[0] * 0.34, m[1] * 0.34, 0.94, 1.08);
      const V = lines.map(l => l.map(p => new THREE.Vector2(...p)));
      for (const f of THREE.ShapeUtils.triangulateShape(V[0], V.slice(1))) kit.index.push(base + f[0], base + f[1], base + f[2]);
    }
  }
  return (right - left + more * (to - from - 1)) * em;
}
