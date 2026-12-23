// Shrinks the characters for the web: photographs become WebP, and everything but
// positions is stored in fewer bits. Run after build_people.py.
//   node shrink_people.mjs [file.glb ...]
import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { NodeIO, PropertyType } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, quantize, simplifyPrimitive, sparse, textureCompress, weld } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';

await MeshoptSimplifier.ready;

const folder = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'assets', 'people');
const files = process.argv.length > 2 ? process.argv.slice(2) : (await readdir(folder)).filter(f => f.endsWith('.glb')).map(f => path.join(folder, f));
await Promise.all(files.map(async file => {
  const io = new NodeIO().registerExtensions(ALL_EXTENSIONS), before = (await stat(file)).size;
  const doc = await io.read(file);
  await doc.transform(
    // The fabrics start out alike and are coloured in the game, so materials are left alone.
    dedup({ propertyTypes: [PropertyType.ACCESSOR, PropertyType.TEXTURE] }), weld(),
    d => { // locks of single strands are already as few triangles as they can be
      for (const mesh of d.getRoot().listMeshes()) for (const part of mesh.listPrimitives()) {
        if (!part.getAttribute('_ALONG')) simplifyPrimitive(part, { simplifier: MeshoptSimplifier, ratio: 0.42, error: 0.0012, lockBorder: true });
      }
    },
    quantize({ pattern: /^(NORMAL|TEXCOORD_0|WEIGHTS_0|JOINTS_0|COLOR_0|_ALONG)$/, quantizeGeneric: 8 }),
    prune({ keepLeaves: true, keepAttributes: true }), sparse(),
    textureCompress({ encoder: sharp, targetFormat: 'webp', quality: 84 }));
  await io.write(file, doc);
  let faces = 0;
  for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) faces += p.getIndices().getCount() / 3;
  console.log(path.basename(file), (before / 1e6).toFixed(2), '->', ((await stat(file)).size / 1e6).toFixed(2), 'MB,', faces, 'triangles');
}));
