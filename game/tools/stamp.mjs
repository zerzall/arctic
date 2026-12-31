// Run on a copy of the game before it goes to a web host: node tools/stamp.mjs <folder>
// Browsers keep the models for a while but always fetch the code anew. Here each model that the code
// is written for gets an address of its own whenever it changes, so an old body never meets new code.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const site = process.argv[2];
if (!site) throw new Error('say which folder: node tools/stamp.mjs <folder>');
const mark = files => { const h = createHash('sha256'); for (const f of files) h.update(readFileSync(join(site, f))); return h.digest('hex').slice(0, 10); };
const both = name => [`assets/${name}`, `assets/phone/${name}`];
const folk = ['assets/people', 'assets/phone/people'].flatMap(d => readdirSync(join(site, d)).sort().map(f => `${d}/${f}`));

const file = join(site, 'js/main.js');
let code = readFileSync(file, 'utf8');
for (const [name, files] of [['heroine.glb', both('heroine.glb')], ['aurelia.glb', both('aurelia.glb')], ['elio.glb', both('elio.glb')], ['liv.glb', both('liv.glb')], ['people/${name}.glb', folk]]) {
  const from = `\${ASSETS}${name}\``;
  if (code.split(from).length !== 2) throw new Error(`${name}: not found once in js/main.js`);
  code = code.replace(from, () => `\${ASSETS}${name}?${mark(files)}\``);
}
writeFileSync(file, code);
console.log('stamped', code.match(/\.glb\?\w+/g).join(' '));
