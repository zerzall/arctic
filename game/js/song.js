// What the band in the cantina plays: a tune of its own, written down once, so that the sound and the players' hands and
// the singer's lips all follow the same clock.
const EIGHTH = 0.29, BAR = 8;
// Each note: which one (0 rests), and how many eighths long.
const VERSE = [[74, 3], [77, 1], [76, 2], [74, 2], [71, 3], [74, 1], [74, 4], [69, 2], [72, 2], [74, 2], [77, 2], [76, 6], [0, 2], [77, 3], [76, 1], [72, 2], [69, 2], [72, 3], [74, 1], [76, 4], [74, 2], [71, 2], [67, 2], [71, 2], [69, 6], [0, 2]];
const TURN = [...VERSE.slice(0, -5), [74, 2], [76, 2], [77, 2], [76, 2], [74, 6], [0, 2]];
const CHORUS = [[81, 4], [79, 2], [77, 2], [79, 3], [77, 1], [76, 4], [77, 3], [76, 1], [74, 2], [72, 2], [74, 6], [0, 2], [81, 4], [79, 2], [77, 2], [76, 2], [77, 2], [79, 4], [77, 2], [76, 2], [72, 2], [69, 2], [74, 7], [0, 1]];
const Dm = [50, 57, 62, 65], G = [43, 55, 59, 62], C = [48, 55, 60, 64], Fa = [53, 57, 60, 65], Am = [45, 57, 60, 64];
const UNDER = [Dm, G, Dm, C, Fa, C, G, Am], RISE = [Dm, C, Fa, G, Dm, C, Am, Dm];
const PARTS = [[VERSE, UNDER, 1], [TURN, UNDER, 1], [CHORUS, RISE, 1], [VERSE, UNDER, 0], [CHORUS, RISE, 1], [TURN, UNDER, 0]]; // the last: whether it is sung, or left to the harp
const LONG = PARTS.length * 8 * BAR;
const notes = [], sung = [];
PARTS.forEach(([line, , voice], p) => { let at = p * 8 * BAR; for (const [n, l] of line) { if (n) notes.push([at, n, l, voice]); if (n && voice) sung.push([at, l]); at += l; } });

/** Everything that begins between two moments: [seconds from the first, what, note, length in seconds, strength]. */
export function between(from, to) {
  const out = [], a = Math.ceil(from / EIGHTH - 1e-6), b = to / EIGHTH;
  for (let k = a; k < b; k++) {
    const step = ((k % LONG) + LONG) % LONG, part = PARTS[Math.floor(step / (8 * BAR))], bar = Math.floor(step / BAR) % 8, beat = step % BAR, chord = part[1][bar], at = k * EIGHTH - from, loud = part[0] === CHORUS ? 1 : 0.8;
    for (const [s, n, l, voice] of notes) if (s === step) out.push([at, voice ? 'voice' : 'solo', n, l * EIGHTH, loud]);
    const drum = 'x.o.xxo.'[beat]; // low skin, high skin
    if (drum !== '.') out.push([at, drum === 'x' ? 'low' : 'high', 0, 0.2, loud * (beat ? 0.8 : 1)]);
    out.push([at, 'shake', 0, 0.05, beat % 2 ? 0.5 : 0.25]);
    if (beat === 0) out.push([at, 'bass', chord[0], 1.1, loud]); else if (beat === 5) out.push([at, 'bass', chord[0] + 7, 0.6, loud * 0.7]);
    if (beat === 2 || beat === 6 || beat === 3) chord.slice(1).forEach((n, i) => out.push([at + i * 0.014, 'lute', n + 12, 0.5, beat === 3 ? 0.45 : 0.8]));
    out.push([at, 'harp', chord[1 + [0, 1, 2, 1, 0, 2, 1, 2][beat]] + 12 + (beat === 4 ? 12 : 0), 1.2, 0.5]);
  }
  return out;
}
/** How open the singer's voice is at a moment, 0 to 1. */
export function voiceAt(t) {
  const step = ((t / EIGHTH) % LONG + LONG) % LONG;
  for (const [at, l] of sung) if (step >= at && step < at + l) { const k = (step - at) / l; return Math.min(1, k * l * 3) * (k > 0.9 ? (1 - k) * 10 : 1); }
  return 0;
}
/** Where in the bar the band is, in eighths. */
export const beatAt = t => (t / EIGHTH) % BAR;
