// A small carpenter's kit: collects beams, poles, turned shapes and shingles into one geometry.
import * as THREE from 'three';

const TAU = Math.PI * 2;
export const vec = (x, y, z) => new THREE.Vector3(x, y, z);
const p = vec(), n = vec(), ax = vec(), sx = vec(), sy = vec(), e1 = vec(), e2 = vec();
const UP = vec(0, 1, 0), SIDE = vec(1, 0, 0);

export class Kit {
  constructor(seed = 1) {
    this.made = 0; this.room = 48; // corners so far, and how many there is room for
    this.position = new Float32Array(144); this.normal = new Float32Array(144); this.uv = new Float32Array(96); this.colour = new Float32Array(144); this.index = [];
    this.at = new THREE.Matrix4(); // everything added is placed by this
    this.shift = seed * 0.37;
  }
  get count() { return this.made; }
  /** Where a local point ends up. */
  world(v) { return v.clone().applyMatrix4(this.at); }

  vertex(point, normal, u, v, c, shade = 1) {
    p.copy(point).applyMatrix4(this.at);
    n.copy(normal).transformDirection(this.at);
    const i = this.made++, j = i * 3;
    if (i === this.room) this.grow();
    const { position, normal: facing, colour } = this;
    position[j] = p.x; position[j + 1] = p.y; position[j + 2] = p.z;
    facing[j] = n.x; facing[j + 1] = n.y; facing[j + 2] = n.z;
    this.uv[i * 2] = u; this.uv[i * 2 + 1] = v;
    colour[j] = c[0] * shade; colour[j + 1] = c[1] * shade; colour[j + 2] = c[2] * shade;
    return i;
  }

  /** Plain lists of numbers would take twice the room, and there are millions. The arrays are longer than `count`, and new ones after growing. */
  grow() {
    this.room = Math.ceil(this.room * 1.5);
    for (const [k, n] of [['position', 3], ['normal', 3], ['uv', 2], ['colour', 3]]) { const more = new Float32Array(this.room * n); more.set(this[k]); this[k] = more; }
  }

  /** Four corners, anticlockwise seen from the front. */
  quad(a, b, c, d, uv, colour, shades = [1, 1, 1, 1]) {
    const normal = e1.subVectors(c, a).cross(e2.subVectors(d, b)).normalize().clone();
    const i = this.vertex(a, normal, uv[0], uv[1], colour, shades[0]);
    this.vertex(b, normal, uv[2], uv[1], colour, shades[1]);
    this.vertex(c, normal, uv[2], uv[3], colour, shades[2]);
    this.vertex(d, normal, uv[0], uv[3], colour, shades[3]);
    this.index.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }

  /** A flat-topped plank from four top corners and a thickness; the grain runs along its longer side. */
  plank(a, b, c, d, thick, colour) {
    if (a.distanceToSquared(b) > a.distanceToSquared(d)) [a, b, c, d] = [b, c, d, a]; // the grain runs along a board, whichever way it was laid
    const down = v => v.clone().setY(v.y - thick), [a2, b2, c2, d2] = [a, b, c, d].map(down);
    const u = this.shift += 0.271, v = (u * 3.7) % 5, wide = a.distanceTo(b), long = a.distanceTo(d);
    const face = [u, v, u + wide, v + long], edge = [u, v, u + thick, v + long], end = [u, v, u + wide, v + thick];
    this.quad(a, b, c, d, face, colour);
    this.quad(b, b2, c2, c, edge, colour, [0.8, 0.5, 0.5, 0.8]);
    this.quad(a2, a, d, d2, edge, colour, [0.5, 0.8, 0.8, 0.5]);
    this.quad(a2, b2, b, a, end, colour, [0.5, 0.5, 0.8, 0.8]);
    this.quad(d, c, c2, d2, end, colour, [0.8, 0.8, 0.5, 0.5]);
    this.quad(b2, a2, d2, c2, face, colour, [0.42, 0.42, 0.42, 0.42]);
  }

  /** A square beam from a to b; w across, h up. */
  beam(a, b, w, h, colour, taper = 1) {
    ax.subVectors(b, a);
    const long = ax.length();
    ax.divideScalar(long);
    sx.crossVectors(Math.abs(ax.y) > 0.95 ? SIDE : UP, ax).normalize();
    sy.crossVectors(ax, sx);
    const X = sx.clone(), Y = sy.clone(), u = this.shift += 0.193, v = (u * 2.9) % 3;
    const corner = (at, k, i, j) => at.clone().addScaledVector(X, i * w / 2 * k).addScaledVector(Y, j * h / 2 * k);
    const loop = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (let s = 0; s < 4; s++) {
      const [i, j] = loop[s], [k, l] = loop[(s + 1) % 4], wide = s % 2 ? h : w;
      this.quad(corner(a, 1, i, j), corner(a, 1, k, l), corner(b, taper, k, l), corner(b, taper, i, j), [u, v, u + wide, v + long], colour);
    }
    this.quad(...[[-1, -1], [-1, 1], [1, 1], [1, -1]].map(([i, j]) => corner(a, 1, i, j)), [u, v, u + w, v + h], colour);
    this.quad(...[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => corner(b, taper, i, j)), [u, v, u + w, v + h], colour);
  }

  /** What was made since `from` shows one clean tile of the picture of glazed scales: a moulding is one long piece, not a row of roof tiles. */
  glazed(from, u = 0.0625, v = 0.9375) {
    for (let i = from; i < this.count; i++) { this.uv[i * 2] = u + 0.012 * Math.sin(i * 1.7); this.uv[i * 2 + 1] = v + 0.016 * Math.sin(i * 0.31); }
  }

  /** A round pole or rope through points. radii: one number or one per point. */
  pole(points, radii, sides, colour, { closed = false, grain = 1 } = {}) {
    const count = points.length, base = this.count, v0 = this.shift += 0.317;
    let along = 0;
    const helper = vec(0.31, 0.11, 0.94), total = closed ? count + 1 : count;
    for (let i = 0; i < total; i++) {
      const at = points[i % count], before = points[closed ? (i - 1 + count) % count : Math.max(0, i - 1)];
      const after = points[closed ? (i + 1) % count : Math.min(count - 1, i + 1)], r = Array.isArray(radii) ? radii[i % count] : radii;
      ax.subVectors(after, before).normalize();
      if (Math.abs(ax.dot(helper)) > 0.95) helper.set(0.9, 0.3, -0.3);
      sx.crossVectors(ax, helper).normalize();
      sy.crossVectors(ax, sx);
      if (i) along += at.distanceTo(points[(i - 1) % count]);
      for (let k = 0; k <= sides; k++) {
        const a = k / sides * TAU;
        e1.copy(sx).multiplyScalar(Math.cos(a)).addScaledVector(sy, Math.sin(a));
        this.vertex(e2.copy(at).addScaledVector(e1, r), e1, v0 + k / sides * Math.max(0.2, r * TAU) * grain, (v0 + along) * grain, colour);
      }
    }
    for (let i = 0; i < total - 1; i++) {
      for (let k = 0; k < sides; k++) {
        const a = base + i * (sides + 1) + k, b = a + sides + 1;
        this.index.push(a, a + 1, b, a + 1, b + 1, b);
      }
    }
  }

  /**
   * Turned on a lathe: profile is [radius, height] from bottom to top, outside facing out.
   * tile: metres of picture; bend(y) shifts the axis sideways; inside flips it.
   */
  lathe(profile, sides, colour, { tile = 1, bend, inside = false, shade = () => 1, from = 0, sweep = TAU } = {}) {
    const base = this.count, rows = profile.length, girth = Math.max(...profile.map(q => q[0])) * sweep;
    const turns = Math.max(1, Math.round(girth / tile));
    let v = 0;
    for (let j = 0; j < rows; j++) {
      const [r, y] = profile[j], a = profile[Math.max(0, j - 1)], b = profile[Math.min(rows - 1, j + 1)];
      const dr = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dr, dy) || 1, off = bend ? bend(y) : 0;
      if (j) v += Math.hypot(r - a[0], y - a[1]) / tile;
      for (let k = 0; k <= sides; k++) {
        const t = from + k / sides * sweep, s = Math.sin(t), c = Math.cos(t), f = inside ? -1 : 1;
        this.vertex(e1.set(s * r + off, y, c * r), e2.set(s * dy / l * f, -dr / l * f, c * dy / l * f), k / sides * turns, v, colour, shade(y, t));
      }
    }
    for (let j = 0; j < rows - 1; j++) {
      for (let k = 0; k < sides; k++) {
        const a = base + j * (sides + 1) + k, b = a + sides + 1;
        if (inside) this.index.push(a, b, a + 1, a + 1, b, b + 1);
        else this.index.push(a, a + 1, b, a + 1, b + 1, b);
      }
    }
  }

  /** Any ready-made shape; tile is how many metres one picture covers, or [across, up]. */
  add(geometry, matrix, colour, tile = 1) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry, P = g.attributes.position, N = g.attributes.normal, T = g.attributes.uv, [tu, tv] = Array.isArray(tile) ? tile : [tile, tile];
    const at = vec(), out = vec(), base = this.count;
    for (let i = 0; i < P.count; i++) {
      at.fromBufferAttribute(P, i).applyMatrix4(matrix);
      out.fromBufferAttribute(N, i).transformDirection(matrix);
      this.vertex(at, out, T.getX(i) / tu, T.getY(i) / tv, colour);
      this.index.push(base + i);
    }
  }

  /** A stuffed block, `w` wide, `t` thick and `l` long, with edges as round as `round`; its two broad faces swell by `puff`.
   * `bend(at)` may move each point; `turn` lays the picture the other way. */
  cushion(w, t, l, matrix, colour, { round = 0.05, puff = 0, tile = 0.5, cuts = 6, shade = () => 1, bend, turn } = {}) {
    const H = [w / 2, t / 2, l / 2], base = this.count, at = vec(), out = vec();
    this.shift += 0.219;
    for (let f = 0; f < 6; f++) {
      const n = f >> 1, u = (n + 1) % 3, v = (n + 2) % 3, side = f % 2 ? 1 : -1, first = this.count;
      for (let j = 0; j <= cuts; j++) for (let i = 0; i <= cuts; i++) {
        const c = [0, 0, 0], q = [0, 0, 0], d = [0, 0, 0];
        c[n] = side; c[u] = Math.sin((i / cuts - 0.5) * Math.PI); c[v] = Math.sin((j / cuts - 0.5) * Math.PI);
        for (let k = 0; k < 3; k++) { const inner = Math.max(0, H[k] - round); q[k] = Math.min(inner, Math.max(-inner, c[k] * H[k])); d[k] = c[k] * H[k] - q[k]; }
        const long = Math.hypot(...d) || 1, x = c[0], z = c[2], up = Math.sign(d[1]) * Math.abs(d[1]) / long;
        at.set(q[0] + d[0] / long * round, q[1] + d[1] / long * round + up * puff * (1 - x * x) * (1 - z * z), q[2] + d[2] / long * round);
        out.set(d[0] / long + Math.abs(up) * 2 * puff * x * (1 - z * z) / H[0], d[1] / long, d[2] / long + Math.abs(up) * 2 * puff * z * (1 - x * x) / H[2]).normalize();
        const k = shade(at.x / H[0], at.y / H[1], at.z / H[2]);
        const a = c[u] * H[u] / tile + this.shift, b = c[v] * H[v] / tile;
        if (bend) bend(at);
        this.vertex(at.applyMatrix4(matrix), out.transformDirection(matrix), turn ? b : a, turn ? a : b, colour, k);
      }
      for (let j = 0; j < cuts; j++) for (let i = 0; i < cuts; i++) {
        const a = first + j * (cuts + 1) + i, b = a + cuts + 1;
        if (side > 0) this.index.push(a, a + 1, b, a + 1, b + 1, b); else this.index.push(a, b, a + 1, a + 1, b, b + 1);
      }
    }
    return base;
  }

  /** A hanging cloth: `at(u, v)` gives points for u, v in 0..1. uv: how often the picture repeats, instead of tile. */
  sheet(at, across, down, colour, { tile = 0.6, trim, pattern, uv, folds = false } = {}) {
    const base = this.count, grid = [];
    for (let j = 0; j <= down; j++) for (let i = 0; i <= across; i++) grid.push(at(i / across, j / down));
    const wide = uv ? uv[0] * tile : grid[0].distanceTo(grid[across]), tall = uv ? uv[1] * tile : grid[0].distanceTo(grid[down * (across + 1)]);
    const g = (i, j) => grid[Math.min(down, Math.max(0, j)) * (across + 1) + Math.min(across, Math.max(0, i))];
    if (pattern) { // woven or dyed in another colour cell by cell, with a clean edge between two colours
      const known = new Map(), corner = (i, j, c) => {
        const key = `${i},${j},${c}`; if (known.has(key)) return known.get(key);
        const normal = e1.subVectors(g(i + 1, j), g(i - 1, j)).cross(e2.subVectors(g(i, j - 1), g(i, j + 1))).clone(); if (normal.lengthSq() < 1e-12) normal.set(0, 1, 0);
        const at_ = this.vertex(g(i, j), normal.normalize(), i / across * wide / tile, j / down * tall / tile, c); known.set(key, at_); return at_; };
      for (let j = 0; j < down; j++) for (let i = 0; i < across; i++) { const c = pattern((i + 0.5) / across, (j + 0.5) / down) || colour, a = corner(i, j, c), b = corner(i, j + 1, c), d = corner(i + 1, j, c); this.index.push(a, b, d, d, b, corner(i + 1, j + 1, c)); }
      return;
    }
    for (let j = 0; j <= down; j++) {
      for (let i = 0; i <= across; i++) {
        const normal = e1.subVectors(g(i + 1, j), g(i - 1, j)).cross(e2.subVectors(g(i, j - 1), g(i, j + 1))).clone();
        if (normal.lengthSq() < 1e-12) normal.set(0, 1, 0); // where the cloth comes to a point
        normal.normalize();
        this.vertex(g(i, j), normal, i / across * wide / tile, j / down * tall / tile, trim && trim(i / across, j / down) || colour);
      }
    }
    for (let j = 0; j < down; j++) {
      for (let i = 0; i < across; i++) {
        const a = base + j * (across + 1) + i, b = a + across + 1;
        if (folds && g(i, j).distanceToSquared(g(i + 1, j + 1)) < g(i + 1, j).distanceToSquared(g(i, j + 1))) this.index.push(a, b, b + 1, a, b + 1, a + 1); // each square is parted the way a fold runs, or slanting folds get teeth
        else this.index.push(a, b, a + 1, a + 1, b, b + 1);
      }
    }
  }

  /** The finished shape. The lists it was made from are given back at once: kept, they would take as much room again. */
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.position.slice(0, this.made * 3), 3));
    g.setAttribute('normal', new THREE.BufferAttribute(this.normal.slice(0, this.made * 3), 3));
    g.setAttribute('uv', new THREE.BufferAttribute(this.uv.slice(0, this.made * 2), 2));
    g.setAttribute('color', new THREE.BufferAttribute(this.colour.slice(0, this.made * 3), 3));
    g.setIndex(this.index);
    this.position = this.normal = this.uv = this.colour = this.index = null;
    return g;
  }
}
