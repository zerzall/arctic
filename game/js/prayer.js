// The measures of the mosque's prayer hall, in metres. It has eight sides; everything is counted from the middle of its floor.
export const PRAYER = {
  a: 10, wall: 0.5, high: 9.5, // middle to wall, how thick, how high
  ring: 7, top: 8.95, // the eight great pillars stand in a ring: middle to the wall they carry, and where that wall ends
  drum: 6.55, light: 2.9, // the round wall under the dome: how wide within, how high
  walk: 12.9, // the arcade outside
};
/** The windows of a side wall: where their middles are, how wide, where they begin and where their arches spring. */
export const LOW = { at: [-2.25, 2.25], w: 1.7, foot: 1.3, spring: 3.1 }, TALL = { at: [-2.35, 0, 2.35], w: 1.05, foot: 6.55, spring: 7.3 };
