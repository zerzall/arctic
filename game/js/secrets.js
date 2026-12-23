// The valley's three secrets as plain numbers: a moon that fell into the wood, and a hall that drowned long ago,
// with where one can stand and what is in the way. mysteries.js builds what this file describes. It needs no other file.
const TAU = Math.PI * 2;

/** A great stone ball, half sunk into the ground. c: its middle above its floor; r: how big it is outside, room: inside. */
export const MOON = { name: 'The Fallen Moon', x: -115, z: -103.5, level: 2.1, r: 7, c: 3, room: 6.35 };
MOON.foot = Math.sqrt(MOON.room ** 2 - MOON.c ** 2); // how far its floor reaches
/** The way in looks south, to the stones. */
MOON.door = { a: 1.27, half: 1.1, tall: 2.7, spring: 1.6, up: 0, shut: true };
MOON.skin = (a, y) => { const h = y - MOON.level - MOON.c; return Math.sqrt(Math.max(0.01, MOON.r ** 2 - h * h)); };
MOON.wide = y => { const h = y - MOON.level - MOON.c; return Math.sqrt(Math.max(0.01, MOON.room ** 2 - h * h)); };

/** The ruin in the lake: a round floor just above the water, a stair that winds down round an open well, a short way, and the hall. */
export const RUIN = { open: null, name: 'The Broken Ring', x: -82, z: 116, r: 6.6, y: 0.42, low: -10.4, well: 1.15, wall: 3.15, turns: 1.5, landing: 0.62 };
{
  const a = RUIN.a = -2.03; // which way the hall lies, seen from the stair
  RUIN.from = a - 0.35 - Math.PI * 3; // where the stair begins, and it goes round from there
  RUIN.way = { half: 1.3, tall: 3.1, spring: 1.8, to: RUIN.wall + 3.2 };
  const far = RUIN.way.to + 8.1;
  RUIN.hall = { name: 'The Drowned Hall', x: RUIN.x + Math.cos(a) * far, z: RUIN.z + Math.sin(a) * far, r: 8.4, far, spring: 2.5, high: 7.6, basin: 1.95 };
}
const past = a => ((a - RUIN.from) % TAU + TAU) % TAU;
export const stairAt = q => RUIN.y - (RUIN.y - RUIN.low) * Math.min(1, Math.ceil(q / (TAU * RUIN.turns) * 42) / 42);

/** In the ruin, how far to the side of its way a spot is, and how far along it from the stair. */
const alongWay = (dx, dz) => [dx * Math.sin(RUIN.a) - dz * Math.cos(RUIN.a), dx * Math.cos(RUIN.a) + dz * Math.sin(RUIN.a)];
/** True below the lake: the ground and the water are not there. */
export function sunken(x, z, y) {
  const dx = x - RUIN.x, dz = z - RUIN.z, d2 = dx * dx + dz * dz;
  if (y > 0.36 || d2 > 24 * 24) return false;
  if (d2 < (RUIN.wall + 0.1) ** 2) return true;
  if (y > -2.4) return false;
  const [side, on] = alongWay(dx, dz);
  return (on > 0 && on < RUIN.way.to + 0.6 && Math.abs(side) < RUIN.way.half + 0.1) || Math.hypot(x - RUIN.hall.x, z - RUIN.hall.z) < RUIN.hall.r + 0.1;
}
/** How far inside the hollow places of the ruin a spot is, seen as the eye sees it; less than nothing in the stone. */
export function ruinDepth(x, y, z) {
  const dx = x - RUIN.x, dz = z - RUIN.z, H = RUIN.hall, up = y - RUIN.low, [side, on] = alongWay(dx, dz), w = RUIN.way;
  let best = up > 0 ? RUIN.wall - Math.hypot(dx, dz) : -9;
  if (up > 0 && up < w.tall && on > 0 && on < w.to + 1) best = Math.max(best, w.half * (up < w.spring ? 1 : Math.sqrt(1 - ((up - w.spring) / (w.tall - w.spring)) ** 2)) - Math.abs(side));
  if (up > 0 && up < H.high) best = Math.max(best, Math.min(H.high - up, H.r * (up < H.spring ? 1 : Math.sqrt(1 - ((up - H.spring) / (H.high - H.spring)) ** 2)) - Math.hypot(x - H.x, z - H.z)));
  return best;
}
/** Everything one can stand on, in the way decks.js wants it. */
export const secretFloors = [
  { x: RUIN.x, z: RUIN.z, r: RUIN.r, at(dx, dz, inset) { // the round floor above the water
    const d = Math.hypot(dx, dz), q = past(Math.atan2(dz, dx)), entry = q > TAU - RUIN.landing;
    if (d > RUIN.r - (RUIN.open !== null && Math.cos(Math.atan2(dz, dx) - RUIN.open) > 0.96 ? 0 : inset)) return null; // no edge where a boat lies alongside
    if (entry && (d < RUIN.wall ? (TAU - q) * d < RUIN.landing * d - inset : true)) return d > RUIN.well + inset ? RUIN.y : null;
    return d > RUIN.wall + 0.12 + inset ? RUIN.y : null;
  } },
  { x: RUIN.x, z: RUIN.z, r: RUIN.wall, at(dx, dz, inset, y) { // the stair, and the floor of the well
    const d = Math.hypot(dx, dz), q = past(Math.atan2(dz, dx));
    if (d > RUIN.well + inset * 0.6 && d < RUIN.wall - inset) for (let k = q; k < TAU * RUIN.turns; k += TAU) { const h = stairAt(k); if (h <= y) return h; }
    return d < RUIN.wall - inset ? RUIN.low : null;
  } },
  { x: RUIN.x, z: RUIN.z, r: RUIN.way.to + 1, at(dx, dz, inset) { const [side, on] = alongWay(dx, dz); return on > 1.5 && on < RUIN.way.to + 0.9 && Math.abs(side) < RUIN.way.half - inset ? RUIN.low : null; } },
  { x: RUIN.hall.x, z: RUIN.hall.z, r: RUIN.hall.r, at(dx, dz, inset) { const d = Math.hypot(dx, dz); return d < RUIN.hall.r - 0.25 - inset && d > RUIN.hall.basin + 0.2 + inset ? RUIN.low : null; } },
];
/** The round floor as those in a boat see it. */
export const daisAt = (x, z, wider = 0) => { const d = Math.hypot(x - RUIN.x, z - RUIN.z); return d < RUIN.r - 0.45 + wider && d > RUIN.wall + 0.7 ? RUIN.y : null; };
