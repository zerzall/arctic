// Bundles src/main.js (and three.js) into public/game.js, a single classic script.
import { build, context } from 'esbuild';

const watch = process.argv.includes('--watch');
const dev = process.argv.includes('--dev');

const arg = (name, dflt) => (process.argv.find((a) => a.startsWith('--' + name + '=')) || '').split('=')[1] || dflt;
const options = {
  entryPoints: [arg('entry', 'src/main.js')],
  bundle: true,
  format: 'iife',
  target: 'es2020',
  outfile: arg('out', 'public/game.js'),
  minify: !dev && !watch,
  sourcemap: false,
  legalComments: 'none',
  logLevel: 'info',
};

if (watch) {
  const ctx = await context(options);
  await ctx.watch();
  console.log('watching…');
} else {
  await build(options);
}
