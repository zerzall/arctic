// Prints statistics about the loop shape so it can be tuned: node tools/loopcheck.mjs [--svg out.svg]
import { Track } from '../src/track.js';
import { ZONES, ZONE_SPAN } from '../src/config.js';
import fs from 'node:fs';

const t0 = performance.now();
const tr = new Track();
console.log('build ms', (performance.now() - t0).toFixed(0));
console.log('length m', tr.L.toFixed(0), 'samples', tr.n, 'ds', tr.ds.toFixed(3));

let minR = 1e9, minAt = 0;
for (let i = 0; i < tr.n; i++) {
  const k = Math.abs(tr.kappa[i]);
  if (k > 1e-6 && 1 / k < minR) { minR = 1 / k; minAt = i; }
}
console.log('min radius m', minR.toFixed(0), 'at u', (minAt / tr.n).toFixed(3));

// curvature histogram
const bins = [0, 0, 0, 0, 0];
for (let i = 0; i < tr.n; i++) {
  const r = 1 / Math.max(1e-6, Math.abs(tr.kappa[i]));
  bins[r < 150 ? 0 : r < 250 ? 1 : r < 500 ? 2 : r < 1000 ? 3 : 4]++;
}
console.log('radius share <150,<250,<500,<1000,>=1000:', bins.map((b) => (100 * b / tr.n).toFixed(0) + '%').join(' '));

// grade
let maxG = 0, maxGat = 0;
for (let i = 0; i < tr.n; i++) {
  const g = Math.abs(tr.ty[i] / Math.hypot(tr.tx[i], tr.tz[i]));
  if (g > maxG) { maxG = g; maxGat = i; }
}
console.log('max grade %', (maxG * 100).toFixed(2), 'at u', (maxGat / tr.n).toFixed(3));

// separation between far-apart parts
let minSep = 1e9, sepA = 0, sepB = 0;
for (let i = 0; i < tr.n; i += 3) {
  for (let j = i + 1; j < tr.n; j += 3) {
    const da = Math.min(j - i, tr.n - (j - i)) * tr.ds;
    if (da < 900) continue;
    const d = Math.hypot(tr.px[i] - tr.px[j], tr.pz[i] - tr.pz[j]);
    if (d < minSep) { minSep = d; sepA = i; sepB = j; }
  }
}
console.log('min separation of parts >900m apart in arc:', minSep.toFixed(0), 'm  at u', (sepA / tr.n).toFixed(3), (sepB / tr.n).toFixed(3));
console.log('bounds', JSON.stringify(tr.bounds, (k, v) => (typeof v === 'number' ? Math.round(v) : v)));
console.log('stations', tr.stations.map((s) => `${(s.sc / tr.L).toFixed(3)}(${s.name})`).join(' '));

// zone summary
for (let z = 0; z < 8; z++) {
  const a = Math.round(tr.zoneStart[z] / tr.ds), b = Math.round((tr.zoneStart[z] + ZONE_SPAN[z] * tr.L) / tr.ds);
  let kmax = 0, ymin = 1e9, ymax = -1e9;
  for (let i = a; i < b; i++) { kmax = Math.max(kmax, Math.abs(tr.kappa[i % tr.n])); ymin = Math.min(ymin, tr.py[i % tr.n]); ymax = Math.max(ymax, tr.py[i % tr.n]); }
  console.log(z, ZONES[z].name.padEnd(18), 'minR', (1 / kmax).toFixed(0).padStart(5), 'y', ymin.toFixed(0), '..', ymax.toFixed(0));
}

// nearest() sanity: random queries versus brute force
let bad = 0;
const out = {};
for (let q = 0; q < 400; q++) {
  const x = tr.bounds.minX - 300 + Math.random() * (tr.bounds.maxX - tr.bounds.minX + 600);
  const z = tr.bounds.minZ - 300 + Math.random() * (tr.bounds.maxZ - tr.bounds.minZ + 600);
  tr.nearest(x, z, out);
  let bd = 1e18;
  for (let i = 0; i < tr.n; i++) { const d2 = (tr.px[i] - x) ** 2 + (tr.pz[i] - z) ** 2; if (d2 < bd) bd = d2; }
  if (Math.abs(Math.sqrt(bd) - out.d) > 1.2) bad++;
}
console.log('nearest() mismatches vs brute force:', bad, '/ 400');
let tq = performance.now();
for (let q = 0; q < 20000; q++) tr.nearest(tr.bounds.minX + Math.random() * 3000, tr.bounds.minZ + Math.random() * 3000, out);
console.log('nearest() us per call', ((performance.now() - tq) / 20000 * 1000).toFixed(1));

const svgArg = process.argv.indexOf('--svg');
if (svgArg > 0) {
  const pad = 200, w = tr.bounds.maxX - tr.bounds.minX + pad * 2, h = tr.bounds.maxZ - tr.bounds.minZ + pad * 2;
  const cols = ['#5fb86a', '#ec9a3c', '#8fd3ff', '#e0703a', '#ff7a59', '#ff7ac8', '#c06bff', '#7be0b0'];
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="900" height="${900 * h / w}"><rect width="100%" height="100%" fill="#10213a"/>`;
  for (let z = 0; z < 8; z++) {
    const a = Math.round(tr.zoneStart[z] / tr.ds), b = Math.round((tr.zoneStart[z] + ZONE_SPAN[z] * tr.L) / tr.ds);
    let d = '';
    for (let i = a; i <= b; i += 2) d += (i === a ? 'M' : 'L') + (tr.px[i % tr.n] - tr.bounds.minX + pad).toFixed(0) + ' ' + (tr.pz[i % tr.n] - tr.bounds.minZ + pad).toFixed(0);
    s += `<path d="${d}" stroke="${cols[z]}" stroke-width="14" fill="none"/>`;
    const m = Math.round((a + b) / 2) % tr.n;
    s += `<text x="${tr.px[m] - tr.bounds.minX + pad}" y="${tr.pz[m] - tr.bounds.minZ + pad}" fill="#fff" font-size="70" font-family="sans-serif">${z}</text>`;
  }
  for (const st of tr.stations) {
    const i = Math.round(st.sc / tr.ds) % tr.n;
    s += `<circle cx="${tr.px[i] - tr.bounds.minX + pad}" cy="${tr.pz[i] - tr.bounds.minZ + pad}" r="22" fill="#fff"/>`;
  }
  s += '</svg>';
  fs.writeFileSync(process.argv[svgArg + 1], s);
}
