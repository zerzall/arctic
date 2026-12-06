// World definition: the eight regions of the line, their atmosphere, and the loop shape.

export const ZONE_COUNT = 8;

/**
 * Atmosphere is blended continuously between neighbouring regions.
 * Angles are degrees. Colours are 0xRRGGBB.
 */
export const ZONES = [
  {
    id: 'pines', name: 'Whispering Pines', sub: 'Morning in the evergreen forest', icon: 'P',
    accent: '#5fb86a', music: { root: 57, scale: 'major', bpm: 84, wave: 'triangle', pad: 'warm' },
    atmo: {
      skyTop: 0x3f8fe8, horizon: 0xcfe8ff, fog: 0xcde4f6, fogNear: 30, fogFar: 470,
      sunColor: 0xfff0d2, sun: 3.1, el: 36, az: 120,
      hemiSky: 0xa4d2ff, hemiGround: 0x4f7040, hemi: 1.25,
      stars: 0, aurora: 0, cloud: 0xffffff, cloudAmount: 0.8, exposure: 1.0, lamp: 0, bloom: 0.4, sat: 1.06, contrast: 0.1, vig: 0.18,
    },
  },
  {
    id: 'amber', name: 'Amber Hollow', sub: 'Golden hour among the maples', icon: 'A',
    accent: '#ec9a3c', music: { root: 52, scale: 'dorian', bpm: 76, wave: 'triangle', pad: 'warm' },
    atmo: {
      skyTop: 0x4b78c8, horizon: 0xffd7a2, fog: 0xf0cb98, fogNear: 28, fogFar: 450,
      sunColor: 0xffb25e, sun: 3.3, el: 15, az: 245,
      hemiSky: 0xffd4a8, hemiGround: 0x80502c, hemi: 1.15,
      stars: 0, aurora: 0, cloud: 0xffd8b0, cloudAmount: 0.6, exposure: 1.0, lamp: 0.1, bloom: 0.5, sat: 1.08, contrast: 0.12, vig: 0.22,
    },
  },
  {
    id: 'frost', name: 'Frostpeak', sub: 'Blue hour under the northern lights', icon: 'F',
    accent: '#8fd3ff', music: { root: 62, scale: 'lydian', bpm: 66, wave: 'sine', pad: 'glass' },
    atmo: {
      skyTop: 0x060f36, horizon: 0x86a8dc, fog: 0x95b0d8, fogNear: 22, fogFar: 420,
      sunColor: 0xffd0e4, sun: 1.7, el: 8, az: 200,
      hemiSky: 0x9ab4f0, hemiGround: 0xaec2e2, hemi: 1.5,
      stars: 0.85, aurora: 1, cloud: 0xb4c4ee, cloudAmount: 0.35, exposure: 1.05, lamp: 0.45, bloom: 0.55, sat: 1.0, contrast: 0.12, vig: 0.22,
    },
  },
  {
    id: 'canyon', name: 'Red Rock Canyon', sub: 'High noon over the painted desert', icon: 'R',
    accent: '#e0703a', music: { root: 50, scale: 'phrygian', bpm: 92, wave: 'sawtooth', pad: 'dry' },
    atmo: {
      skyTop: 0x2f86e0, horizon: 0xffe6c0, fog: 0xf0d3a6, fogNear: 45, fogFar: 520,
      sunColor: 0xfff3dc, sun: 3.7, el: 62, az: 185,
      hemiSky: 0xd0e6ff, hemiGround: 0xa8643a, hemi: 1.2,
      stars: 0, aurora: 0, cloud: 0xffffff, cloudAmount: 0.25, exposure: 1.0, lamp: 0, bloom: 0.3, sat: 1.08, contrast: 0.14, vig: 0.2,
    },
  },
  {
    id: 'cove', name: 'Sunset Cove', sub: 'Palm shores and a burning horizon', icon: 'C',
    accent: '#ff7a59', music: { root: 55, scale: 'mixolydian', bpm: 88, wave: 'triangle', pad: 'warm' },
    atmo: {
      skyTop: 0x2b3f90, horizon: 0xff9560, fog: 0xffb487, fogNear: 35, fogFar: 500,
      sunColor: 0xff9a50, sun: 2.9, el: 7, az: 285,
      hemiSky: 0xffd2bc, hemiGround: 0x4c7088, hemi: 1.35,
      stars: 0.05, aurora: 0, cloud: 0xff9a8a, cloudAmount: 0.7, exposure: 1.0, lamp: 0.2, bloom: 0.6, sat: 1.1, contrast: 0.12, vig: 0.24,
    },
  },
  {
    id: 'candy', name: 'Candy Meadows', sub: 'Gumdrop hills and rainbow gates', icon: 'S',
    accent: '#ff7ac8', music: { root: 60, scale: 'pentatonic', bpm: 108, wave: 'sine', pad: 'glass' },
    atmo: {
      skyTop: 0x7cc8ff, horizon: 0xffd0ee, fog: 0xffd5f0, fogNear: 30, fogFar: 440,
      sunColor: 0xfff0f8, sun: 2.9, el: 46, az: 150,
      hemiSky: 0xffd8ff, hemiGround: 0xa6ecca, hemi: 1.45,
      stars: 0, aurora: 0, cloud: 0xffe4ff, cloudAmount: 0.9, exposure: 1.05, lamp: 0, bloom: 0.4, sat: 1.12, contrast: 0.08, vig: 0.12,
    },
  },
  {
    id: 'neon', name: 'Neon Metropolis', sub: 'Elevated rails above a sleepless city', icon: 'N',
    accent: '#c06bff', music: { root: 57, scale: 'minorPent', bpm: 100, wave: 'sawtooth', pad: 'dry' },
    atmo: {
      skyTop: 0x04051c, horizon: 0x4c1a6e, fog: 0x2a1048, fogNear: 22, fogFar: 430,
      sunColor: 0x93a8ff, sun: 1.1, el: 32, az: 35,
      hemiSky: 0x6666c0, hemiGround: 0x2e1c5a, hemi: 1.3,
      stars: 0.45, aurora: 0, cloud: 0x5a2a80, cloudAmount: 0.4, exposure: 1.1, lamp: 1, bloom: 0.75, sat: 1.1, contrast: 0.16, vig: 0.28,
    },
  },
  {
    id: 'hollow', name: 'Hollow Hallow', sub: 'Mist, moonlight and friendly ghosts', icon: 'H',
    accent: '#7be0b0', music: { root: 47, scale: 'harmonicMinor', bpm: 62, wave: 'sine', pad: 'glass' },
    atmo: {
      skyTop: 0x02040a, horizon: 0x193640, fog: 0x112630, fogNear: 10, fogFar: 230,
      sunColor: 0xbfe2ff, sun: 1.25, el: 36, az: 300,
      hemiSky: 0x6a9cac, hemiGround: 0x22342a, hemi: 1.4,
      stars: 1, aurora: 0, cloud: 0x1c3038, cloudAmount: 0.5, exposure: 1.15, lamp: 0.9, bloom: 0.85, sat: 1.02, contrast: 0.16, vig: 0.3,
    },
  },
];

/** Normalised length of each region (they sum to 1). */
export const ZONE_SPAN = [0.125, 0.125, 0.125, 0.125, 0.125, 0.125, 0.125, 0.125];

/** Width of the blend between regions, in metres, per boundary (boundary i sits before zone i). */
export const ZONE_BLEND = [260, 220, 260, 260, 340, 260, 240, 300];

/**
 * Parameters of the loop. The line is a star-shaped curve r(theta), so it never crosses itself.
 * terms: [harmonic, amplitude (m), phase]
 */
export const LOOP = {
  R0: 1620,
  terms: [
    [2, 215, 0.4],
    [3, 150, 2.1],
    [4, 82, 4.0],
    [5, 52, 1.0],
    [7, 30, 5.2],
  ],
  wiggle: { k: 15, amp: 62, phase: 1.7 },
  // How winding each region is (0 straight .. 1 serpentine).
  windiness: [0.3, 0.8, 1.0, 0.35, 0.12, 0.5, 0.15, 0.6],
};

/** Track elevation keyframes: [loop fraction, metres]. Interpolated smoothly and periodic. */
export const ELEVATION = [
  [0.0, 26], [0.06, 28], [0.125, 34], [0.19, 44], [0.25, 54], [0.30, 64], [0.345, 72], [0.39, 70],
  [0.44, 58], [0.50, 36], [0.545, 19], [0.58, 12], [0.625, 12.5], [0.69, 16], [0.75, 22], [0.82, 26],
  [0.875, 25], [0.94, 27], [1.0, 26],
];

/** Absolute height of the sea. Everything below this is water. */
export const SEA_Y = 6;

/** Mix of hand placed things along the line (loop fractions). */
export const FEATURES = {
  stations: [
    { u: 0.038, zone: 0 }, { u: 0.184, zone: 1 }, { u: 0.276, zone: 2 }, { u: 0.404, zone: 3 },
    { u: 0.526, zone: 4 }, { u: 0.668, zone: 5 }, { u: 0.793, zone: 6 }, { u: 0.924, zone: 7 },
  ],
  bridges: [
    { id: 'river', u0: 0.092, u1: 0.1125, style: 'wood', depth: 14, water: true, zone: 0 },
    { id: 'gorge', u0: 0.442, u1: 0.478, style: 'steel', depth: 62, water: true, zone: 3 },
    { id: 'sea', u0: 0.556, u1: 0.604, style: 'stone', depth: 0, water: false, zone: 4 },
    { id: 'city', u0: 0.755, u1: 0.872, style: 'city', depth: 15, water: false, zone: 6 },
  ],
  tunnels: [
    { id: 'amber', u0: 0.147, u1: 0.1585, style: 'rock', zone: 1 },
    { id: 'ice', u0: 0.312, u1: 0.3455, style: 'ice', zone: 2 },
    { id: 'gum', u0: 0.706, u1: 0.7195, style: 'candy', zone: 5 },
  ],
};
