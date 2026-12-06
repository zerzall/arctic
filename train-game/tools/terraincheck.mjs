// Times terrain chunk generation and prints height ranges along the line.
import { Track } from '../src/track.js';
import { TerrainField, buildChunkGeometry, CHUNK } from '../src/terrain.js';

const tr = new Track();
const f = new TerrainField(tr);
let t0 = performance.now();
const N = 24;
let n = 0;
for (let k = 0; k < N; k++) {
  const s = (k / N) * tr.L;
  const i = Math.round(s / tr.ds) % tr.n;
  const cx = Math.floor(tr.px[i] / CHUNK), cz = Math.floor(tr.pz[i] / CHUNK);
  const c = buildChunkGeometry(f, cx, cz);
  n++;
  if (k % 3 === 0) console.log('u', (s / tr.L).toFixed(3), 'chunk', cx, cz, 'h', c.minH.toFixed(1), '..', c.maxH.toFixed(1), 'track y', tr.py[i].toFixed(1));
}
console.log('ms per chunk', ((performance.now() - t0) / n).toFixed(1));
// sanity: heights under the line are near track elevation
let worst = 0;
for (let i = 0; i < tr.n; i += 7) {
  const h = f.height(tr.px[i], tr.pz[i]);
  const dh = h - tr.py[i];
  const info = tr.bridgeInfo(i * tr.ds);
  const tun = tr.tunnelInfo(i * tr.ds);
  if (!info && !tun && Math.abs(dh + 0.62) > 0.3) { worst = Math.max(worst, Math.abs(dh + 0.62)); if (worst > 1.5) { console.log('off-track height diff', dh.toFixed(2), 'at u', (i / tr.n).toFixed(3)); worst = 0; } }
}
console.log('done');
