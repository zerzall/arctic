// The very old, very thick trees that one can walk through, as plain numbers: where they stand, which way their
// openings look (angles as atan2(z, x)) and how high their hollows are. No other file is needed to read this one.
const PI = Math.PI;
/** An opening: half as wide, how tall at its crown, and the height of its floor above the foot of the tree. */
const door = (a, half, tall, up = 0) => ({ a, half, tall, spring: tall - half * 1.25, up });

export const OLD = {
  // On the path to the stones: straight through.
  way: { name: 'The Hollow Way', x: -56, z: -20, r: 8.6, height: 290, level: 1.45, room: 3.6, dome: 7.4, seed: 61, doors: [door(-2.548, 1.8, 4.7), door(-2.548 + PI, 1.8, 4.7)] },
  // On the path to the falls: three ways out of one hollow.
  cross: { name: 'The Threeways Tree', x: 57.2, z: -32, r: 9.6, height: 310, level: 2.1, room: 4.9, dome: 9, seed: 62, doors: [door(-1.511, 1.8, 4.8), door(-1.511 + PI, 1.8, 4.8), door(0.15, 1.6, 4.3)] },
  // In the east: a way winds up inside it, to a balcony over the valley.
  well: { name: 'The Winding Tree', x: 120, z: -72, r: 10.2, height: 330, level: 3, room: 6.2, dome: 21, seed: 63, doors: [door(1.87, 1.7, 4.4), door(4.07, 1.7, 4.4), door(3.68, 1.25, 3.3, 15)] },
  // West of the town, thickest of all: a hollow at its foot, and the Great Library high up inside.
  library: { name: 'The Rootwell', x: -26, z: 96, r: 21.6, height: 420, level: 3.4, room: 8.4, dome: 12, seed: 64, doors: [door(0.49, 2.1, 5.6), door(-1.9, 2.1, 5.6)] },
};

/** The way up inside the winding tree. */
export const WIND = { in: 3.3, out: 5.75, from: 4.07 + 0.42, turn: 8, up: 15, landing: 0.5 };

/** The Great Library, from the middle of its floor. Angles count from the main door, positive to the right as one looks out of it. */
export const LIBRARY = {
  y: 36.6, r: 15, walk: 14.45, door: 0.704, // which way the main door looks
  floors: [0, 4.6, 9.2], ring: 10.4, dome: 13.3, top: 18,
  stair: { in: 12.55, out: 14.4, sweep: 0.62, steps: 23 },
  stairs: [[1.26, 0], [-1.88, 0], [-2.78, 1]], // where each begins, and from which floor
  secret: { from: 2.06, sweep: 0.64, deep: 5, room: 7.2, end: 0.14 }, // behind a bookcase, down to a room nobody speaks of
  rows: [4.6, 7.2, 9.8], aisle: 2.5, // bookcases stand across the hall at these distances from the middle
  back: 29, // how far the balcony behind it reaches
};
{ // its openings: the main door, the one to the balcony, and windows beside the galleries
  const { door: a, floors } = LIBRARY, y = LIBRARY.y - OLD.library.level;
  LIBRARY.doors = [door(a, 1.7, 4.3, y), door(a - PI, 1.7, 4.3, y)];
  LIBRARY.windows = [[0.62, 1], [-0.62, 1], [1.55, 1], [-1.15, 1], [0, 2], [1.05, 2], [-1.05, 2], [2.1, 2], [PI, 2]].map(([t, k]) => ({ ...door(a - t, 0.8, 2.5, y + floors[k] + 0.75), pane: true }));
}

/** A tree that fell long ago, hollow from end to end. a: the way it lies. */
export const LOG = { name: 'The Fallen Giant', x: -126, z: -3, a: 1.5, half: 13.5, out: 3.5, in: 2.75, sunk: 1.05, level: 1.2 };

/** How far a spot is outside the floor of the nearest hollow; less than nothing inside. */
export const hollowGap = (x, z) => Math.min(...Object.values(OLD).map(t => Math.hypot(x - t.x, z - t.z) - t.room));

/** The way up inside the loft tree of the town: from its topmost floor through the heart of the wood, past a hidden room, and out above the clouds. */
export const RISE = {
  x: 79.4, z: 92.8, foot: 56.4, mid: 150, tip: 381, top: 410, // heights of the floor it begins on, of the room, of the trunk's end and of the nest
  hole: 2.2, step: 1.75, // how wide the light is, and how near its middle one has to come to be lifted
  room: 4.3, den: 5.3, nest: 7.6, riding: false,
  door: door(0.98, 1.25, 3.7), north: -1.51, // which way one looks out at the top
};
/** How wide the hollow is at a height. */
RISE.wide = y => {
  const { foot, mid, tip, top, room, den } = RISE, ease = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
  const shaft = 3.15 - 0.75 * ease(foot, tip, y) + 0.5 * ease(tip + 4, top, y);
  if (y < foot + 9) return room + (shaft - room) * ease(foot + 3.6, foot + 8.5, y);
  if (y >= mid - 0.05 && y < mid + 9) return den + (shaft - den) * ease(mid + 3.2, mid + 8, y);
  return shaft;
};
RISE.tree = { name: 'The Breathing Hollow', x: RISE.x, z: RISE.z, r: 10, level: RISE.foot, room: RISE.room, dome: 9, seed: 65, doors: [RISE.door], tip: RISE.tip };
