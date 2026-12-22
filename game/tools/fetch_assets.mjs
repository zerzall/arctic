// Fetches CC0 textures and models from Poly Haven and shrinks them for the web.
//   cd game/tools && npm install && npm run assets
import { mkdir, writeFile, readFile, access } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, simplify, textureCompress, weld } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'assets');
const CACHE = process.env.ASSET_CACHE || path.join(os.homedir(), '.cache', 'starbough', 'polyhaven');
const HEADERS = { 'User-Agent': 'game-asset-fetch/1.0' };

// name on Poly Haven -> name in the game
const TEXTURES = {
  bark_willow_02: 'bark', forrest_ground_01: 'moss', forest_leaves_03: 'litter',
  stony_dirt_path: 'path', aerial_rocks_02: 'cliff',
  rough_wood: 'timber', bamboo_wall_02: 'weave', hessian_380: 'cloth',
};
const SMALL = { weave: 768, cloth: 512 };
// target share of the original triangles, texture size, allowed error
const MODELS = {
  fern_02: [1, 512], calathea_orbifolia_01: [0.35, 512], anthurium_botany_01: [0.1, 512, 0.05],
  shrub_sorrel_01: [1, 512], weed_plant_02: [0.4, 512], shrub_04: [0.25, 512],
  rock_moss_set_01: [0.12, 1024], dead_tree_trunk: [0.05, 1024, 0.05],
  wicker_basket_01: [0.12, 512, 0.05], ceramic_vase_01: [0.25, 512], wooden_bucket_02: [0.4, 512, 0.03],
  flower_gazania: [0.22, 512, 0.03], flower_ursinia: [0.14, 512, 0.03], flower_empodium: [0.7, 512, 0.03], periwinkle_plant: [0.12, 512, 0.03],
  wooden_crate_02: [1, 512], wooden_stool_01: [0.3, 512, 0.03], round_wooden_table_01: [0.4, 512, 0.03],
  // household things, fetched by the game once it is running
  tea_set_01: [0.08, 512, 0.03], brass_pot_01: [0.4, 256, 0.03], brass_vase_03: [0.5, 256, 0.03],
  jug_01: [0.3, 256, 0.03], wooden_bowl_02: [0.35, 256, 0.03], wine_barrel_01: [0.22, 512, 0.03], wooden_lantern_01: [0.3, 512, 0.03],
  Ukulele_01: [0.3, 512, 0.03], Rockingchair_01: [0.3, 512, 0.03], painted_wooden_cabinet: [1, 512],
  painted_wooden_chair_02: [1, 512], spinning_wheel_01: [0.12, 512, 0.03], treasure_chest: [0.05, 512, 0.05], chess_set: [0.08, 512, 0.03],
  watering_can_metal_01: [0.25, 256, 0.03], carved_wooden_elephant: [0.6, 256, 0.03], throw_pillows_01: [0.4, 512, 0.03], croissant: [0.6, 256, 0.03],
  potted_plant_04: [0.3, 512, 0.03], wooden_axe_02: [0.7, 256, 0.03], vintage_suitcase: [0.2, 512, 0.03],
};

async function fetchCached(url, file) {
  const target = path.join(CACHE, file);
  try { await access(target); } catch {
    const res = await fetch(url, { headers: HEADERS });
    if (!res.ok) throw new Error(`${res.status} for ${url}`);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, Buffer.from(await res.arrayBuffer()));
  }
  return target;
}
const listing = async name => JSON.parse(await readFile(
  await fetchCached(`https://api.polyhaven.com/files/${name}`, `${name}/files.json`), 'utf8'));

async function texture([source, name]) {
  const files = await listing(source);
  for (const [map, suffix, quality] of [['Diffuse', '', 82], ['nor_gl', '_n', 80]]) {
    const entry = files[map]['1k'].jpg;
    const raw = await fetchCached(entry.url, `${source}/${map}.jpg`);
    await sharp(raw).resize(SMALL[name] || 1024, SMALL[name] || 1024, { fit: 'fill' }).webp({ quality }).toFile(path.join(OUT, 'textures', `${name}${suffix}.webp`));
  }
}

async function model([name, [ratio, size, error = 0.02]]) {
  const { url, include } = (await listing(name)).gltf['1k'].gltf;
  const main = await fetchCached(url, `${name}/${name}.gltf`);
  await Promise.all(Object.entries(include).map(([rel, f]) => fetchCached(f.url, `${name}/${rel}`)));
  const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
  const doc = await io.read(main);
  await MeshoptSimplifier.ready;
  await doc.transform(
    dedup(), weld(),
    ...(ratio < 1 ? [simplify({ simplifier: MeshoptSimplifier, ratio, error })] : []),
    prune(),
    textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [size, size], quality: 82 }));
  await io.write(path.join(OUT, 'models', `${name}.glb`), doc);
  const tris = doc.getRoot().listMeshes().map(m => m.listPrimitives().reduce((n, p) => n + p.getIndices().getCount() / 3, 0));
  console.log(name, 'triangles per piece:', tris.join(', '));
}

await mkdir(path.join(OUT, 'textures'), { recursive: true });
await mkdir(path.join(OUT, 'models'), { recursive: true });
// Names on the command line fetch only those; none fetches everything.
const only = process.argv.slice(2), wanted = ([source, name]) => !only.length || only.includes(source) || only.includes(name);
await Promise.all([...Object.entries(TEXTURES).filter(wanted).map(texture), ...Object.entries(MODELS).filter(([n]) => wanted([n])).map(model)]);
