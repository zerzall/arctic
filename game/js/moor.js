// Where the leafboats lie: the little piers, and the floor of every boat, as far as feet are concerned.
import { heightAt, riverAt, smooth } from './world.js';

/** A pier begins on the bank nearest to x, z and reaches out over the water. */
export const PIERS = [
  { name: 'Lantern Pier', x: 9, z: 21 },
  { name: 'Glade Pier', x: 53, z: 104 },
  { name: 'Silverveil Pier', x: 46, z: -106 },
].map(p => ({ ...p, y: 0.56, half: 0.95, end: 1.7, dx: 0, dz: 0, long: 0 }));
export const DOCK = { gap: 1.02 }; // from the pier's end to the middle of the boat beside it
export const HULL = { half: 3.1, beam: 0.92, floor: 0.17 };

export function layPiers() {
  for (const p of PIERS) {
    // Towards the middle of the water, from firm ground to where it is deep.
    let best = null;
    for (let k = 0; k < 48; k++) {
      const a = k / 48 * Math.PI * 2, dx = Math.cos(a), dz = Math.sin(a);
      let dry = null, deep = null;
      for (let s = -9; s < 16; s += 0.25) {
        const h = heightAt(p.x + dx * s, p.z + dz * s);
        if (h > 0.62) { if (deep === null) dry = s; } else if (dry !== null && deep === null && h < -0.72) deep = s;
      }
      if (dry !== null && deep !== null && (!best || deep - dry + Math.abs(dry) * 0.4 < best.cost)) best = { cost: deep - dry + Math.abs(dry) * 0.4, dx, dz, dry, deep };
    }
    if (!best) continue;
    p.dx = best.dx; p.dz = best.dz;
    p.x += best.dx * (best.dry - 0.7); p.z += best.dz * (best.dry - 0.7); // now the landward end
    p.long = best.deep - best.dry + 1.3;
    p.tip = { x: p.x + p.dx * p.long, z: p.z + p.dz * p.long };
    const r = riverAt(p.tip.x, p.tip.z), side = -p.dz * r.dx + p.dx * r.dz > 0 ? 1 : -1; // the boat lies across the end, looking down the river
    p.yaw = Math.atan2(-p.dz * side, p.dx * side);
    p.dock = { x: p.tip.x + p.dx * DOCK.gap, z: p.tip.z + p.dz * DOCK.gap };
  }
}
/** Along the pier from the land, and across it. */
const on = (p, x, z) => [(x - p.x) * p.dx + (z - p.z) * p.dz, -(x - p.x) * p.dz + (z - p.z) * p.dx];
export function pierAt(x, z, wider = 0) {
  for (const p of PIERS) {
    if (!p.long) continue;
    const [s, o] = on(p, x, z);
    if (s > -wider && s < p.long + 0.2 + wider && Math.abs(o) < (s > p.long - p.end ? p.end : p.half) + wider) return p.y - 0.42 * (1 - smooth(0, 0.9, s)) * (p.y > heightAt(p.x, p.z) ? 0 : 1);
  }
  return null;
}

export const boats = []; // { x, z, yaw, y, … }: filled by boats.js
export const inBoat = (b, x, z) => { const c = Math.cos(b.yaw), s = Math.sin(b.yaw), dx = x - b.x, dz = z - b.z; return [dx * c - dz * s, dx * s + dz * c]; }; // to its left, and ahead
export const fromBoat = (b, o, l) => { const c = Math.cos(b.yaw), s = Math.sin(b.yaw); return [b.x + o * c + l * s, b.z - o * s + l * c]; };
/** How high she stands at a spot along the boat: on the floor, or stepping over a bench. */
export const stepAt = l => HULL.floor + 0.28 * Math.max(smooth(0.42, 0.2, Math.abs(l - 0.05)), smooth(0.4, 0.18, Math.abs(l - 1.42)));
export const beamAt = l => HULL.beam * Math.pow(Math.max(0, 1 - Math.pow(Math.min(1, Math.abs(l) / HULL.half), 2.6)), 0.72);

/** The boards or boat's floor here, if they are near this height; else null. */
export function mooredFooting(x, z, y = 0.5) {
  if (y > 3 || y < -1.6) return null;
  const pier = pierAt(x, z);
  if (pier !== null && y > pier - 0.62) return pier;
  for (const b of boats) {
    if (Math.abs(b.x - x) > 3.2 || Math.abs(b.z - z) > 3.2) continue;
    const [o, l] = inBoat(b, x, z);
    if (Math.abs(l) < 2.4 && Math.abs(o) < beamAt(l) - 0.06) return b.y + (b.aisle ? stepAt(l) : HULL.floor);
  }
  return null;
}
