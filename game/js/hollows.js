// Walking and looking about inside the old trees: what is wood, what is hollow, and boxes such as bookcases.
import { LIBRARY, LOG, MOTHER, OLD, RISE, WIND } from './old.js';
import { MOON } from './secrets.js';

/** The hollows of every old tree: a round room, with openings that lead out through the wood. */
const rooms = [...Object.values(OLD), MOTHER].flatMap(t => {
  const at = o => ({ ...o, dx: Math.cos(o.a), dz: Math.sin(o.a), y: t.level + o.up });
  const out = [{ t, low: -9, high: t.level + t.dome, r: t.room, doors: t.doors.map(at) }];
  if (t === OLD.library) out.push({ t, low: LIBRARY.y - LIBRARY.secret.deep - 1, high: LIBRARY.y + LIBRARY.top, r: LIBRARY.walk, seen: LIBRARY.r, doors: LIBRARY.doors.map(at), hall: true });
  return out;
});
{ // the way up in the loft tree: its first room, the shaft, the painted room, the shaft again
  const t = RISE.tree, { foot, mid, tip, room, den, wide } = RISE;
  rooms.push({ t, low: foot - 1, high: foot + 4.5, r: room, open: true, doors: [{ ...RISE.door, dx: Math.cos(RISE.door.a), dz: Math.sin(RISE.door.a), y: foot }] },
    { t, low: foot + 4.5, high: mid - 0.1, r: 3, wide, open: true, doors: [] }, { t, low: mid - 0.1, high: mid + 4, r: den, open: true, doors: [] }, { t, low: mid + 4, high: tip, r: 2.8, wide, open: true, doors: [] });
}
rooms.push({ t: MOON, low: MOON.level - 1, high: MOON.level + 9, r: MOON.foot - 0.2, wide: MOON.wide, open: true, doors: [Object.assign(MOON.door, { dx: Math.cos(MOON.door.a), dz: Math.sin(MOON.door.a), y: MOON.level })] });
const woods = [...Object.values(OLD), MOTHER, RISE.tree, MOON];
const roomAt = (x, z, y) => rooms.find(q => y > q.low && y < q.high && Math.hypot(x - q.t.x, z - q.t.z) < q.t.r * (q.t === MOTHER ? 2 : 1.6));
/** How far the bark is from the middle of a tree; the forest fills this in when it has grown. */
const bark = (t, x, z, y) => (t.skin ? t.skin(Math.atan2(z - t.z, x - t.x), y) : t.r);

/** Keeps someone of a certain girth out of the wood: a better spot, or null if this one is fine. */
export function keepHollow(x, z, y, girth) {
  const q = roomAt(x, z, y);
  if (!q) return null;
  const { t } = q, ox = x - t.x, oz = z - t.z, d = Math.hypot(ox, oz) || 1e-3, most = q.r - girth;
  if (d < most) return null;
  let best = null, far = 1e9;
  for (const o of q.doors) {
    if (o.shut || y < o.y - 1 || y > o.y + o.tall - 1.5) continue;
    const on = ox * o.dx + oz * o.dz, side = oz * o.dx - ox * o.dz, half = o.half - girth, s = Math.max(-half, Math.min(half, side));
    if (on < 0) continue;
    if (s === side) return null;
    if (Math.abs(s - side) < far) { far = Math.abs(s - side); best = [t.x + o.dx * on - o.dz * s, t.z + o.dz * on + o.dx * s]; }
  }
  const skin = bark(t, x, z, y + 0.6) + girth;
  if (d > skin) return null;
  if (d - most < far) { far = d - most; best = [t.x + ox / d * most, t.z + oz / d * most]; }
  if (skin - d < far) best = [t.x + ox / d * skin, t.z + oz / d * skin];
  return best;
}

/** True where the camera would be in the wood of an old tree. */
export function inWood(x, y, z) {
  for (const t of woods) {
    const ox = x - t.x, oz = z - t.z, d = Math.hypot(ox, oz);
    if (y > t.tip) { if (y < RISE.top - 0.4 && d < 4 && d > RISE.wide(y) - 0.35) return true; continue; }
    if (d > t.r * (t === MOTHER ? 2 : 1.5) || d > bark(t, x, z, y) + 0.12) continue;
    const q = rooms.find(r => r.t === t && y > r.low && y < r.high);
    if (!q) return true;
    for (const o of q.doors) {
      if (o.shut) continue;
      const on = ox * o.dx + oz * o.dz, side = Math.abs(oz * o.dx - ox * o.dz), up = y - o.y, wide = o.half - 0.16;
      if (on > 0 && side < wide && up > -0.5 && up < o.spring + Math.sqrt(Math.max(0, 1 - (side / wide) ** 2)) * (o.tall - o.spring) - 0.2) return false;
    }
    if (q.hall && y < LIBRARY.y - 0.1) return hidden(ox, oz, d);
    if (q.open) return d > (q.wide ? q.wide(y) : q.r) - 0.3;
    return d > (q.seen || q.r) - 0.3 || (d > q.r * 0.5 && y > q.high - 1.5);
  }
  const c = Math.cos(LOG.a), s = Math.sin(LOG.a), on = (x - LOG.x) * c + (z - LOG.z) * s, side = Math.hypot((z - LOG.z) * c - (x - LOG.x) * s, y - LOG.level - LOG.in + LOG.sunk);
  return Math.abs(on) < LOG.half && side > LOG.in - 0.2 && side < LOG.out + 0.15;
}
/** Below the library only its hidden stair and room are hollow. */
function hidden(ox, oz, d) {
  const { secret: Q, stair: S, door } = LIBRARY, t = door - Math.atan2(oz, ox), past = a => ((t - a) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
  if (d < Q.room - 0.2 || (d > S.in + 0.1 && d < S.out + 0.4 && past(Q.from) < Q.sweep + Q.end)) return false;
  const c = Q.from + Q.sweep + Q.end / 2;
  return !(Math.cos(t - c) > 0 && Math.abs(d * Math.sin(t - c)) < 0.8 && d < S.in + 0.5);
}

const boxes = [];
/** Something square one cannot walk through: its middle, half its size along and across, the way it lies, and from what height to what. */
export function addBox(x, z, along, across, a, low, high) { const b = { x, z, along, across, c: Math.cos(a), s: Math.sin(a), low, high, r: Math.hypot(along, across) + 1 }; boxes.push(b); return b; }
const inBox = (b, x, z, y, more) => {
  if (y < b.low || y > b.high || Math.abs(x - b.x) > b.r || Math.abs(z - b.z) > b.r) return null;
  const on = (x - b.x) * b.c + (z - b.z) * b.s, side = (z - b.z) * b.c - (x - b.x) * b.s;
  return Math.abs(on) < b.along + more && Math.abs(side) < b.across + more ? [on, side] : null;
};
export function keepOffBoxes(x, z, y, girth) {
  for (const b of boxes) {
    const p = inBox(b, x, z, y, girth);
    if (!p) continue;
    let [on, side] = p;
    if (b.along + girth - Math.abs(on) < b.across + girth - Math.abs(side)) on = Math.sign(on || 1) * (b.along + girth);
    else side = Math.sign(side || 1) * (b.across + girth);
    return [b.x + on * b.c - side * b.s, b.z + on * b.s + side * b.c];
  }
  return null;
}
export const boxed = (x, y, z) => boxes.some(b => inBox(b, x, z, y, 0.08));
{ // the sides of the fallen tree
  const c = Math.cos(LOG.a), s = Math.sin(LOG.a), mid = 2.75;
  for (const k of [-1, 1]) addBox(LOG.x - s * mid * k, LOG.z + c * mid * k, LOG.half, 0.85, LOG.a, -5, LOG.level + 3.6);
}
export { LIBRARY, LOG, MOTHER, OLD, RISE, WIND };
