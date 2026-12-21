# Starbough

A small 3D exploration game that runs in the browser, on desktop and phone. You are
Tamsin Vale, just landed in a 400 × 400 m valley of giant lantern trees under a ringed
planet. Five places are waiting to be found.

It is an original world with its own name, characters, places, look and music. It is
separate from the PDF editor in the rest of this repository and shares no code with it.

## Play it locally

    cd game && python3 -m http.server 8000

Then open <http://localhost:8000>. It needs an internet connection the first time, to
load three.js and two fonts.

| | Keyboard and mouse | Touch |
|---|---|---|
| Walk | W A S D or arrows | Left thumb |
| Run | Shift | Push the left thumb all the way |
| Jump | Space | Jump button |
| Look | Drag (double-click captures the mouse) | Right thumb |
| See her face | F, or the portrait button | Portrait button |

## How it is put together

There is no build step: `index.html` loads the modules in `js/` as they are.

- `world.js`: the shape of the land, as plain functions. Everything else reads heights from it.
- `terrain.js`, `forest.js`, `plants.js`, `water.js`, `places.js`, `sky.js`: what you see.
- `heroine.js`: her walk, run, jump, idle, blink and hair, worked out from how she moves.
- `shading.js`: the shared sunlight and haze. `post.js`: bloom, sun shafts, colour, portrait lens.
- `controls.js`, `audio.js`: input, and sound made entirely in code.
- `main.js`: loading, movement, camera and the frame loop.

Two tools rebuild the files in `assets/`:

    python3 tools/build_heroine.py          # needs numpy and Pillow
    cd tools && npm install && node fetch_assets.mjs

## Credits

- Tamsin's base body, eyes, lashes and shoes: [MakeHuman](http://www.makehumancommunity.org/) data, CC0, read from the
  npm package `ara3d-data`. Her hair, dress, pearls, boots and movement are made here.
- Her face: `tools/face/shape.json` (proportions) and `tools/face/skin.webp` (painted skin) were measured and
  painted from the owner's AI-made reference pictures. The pictures themselves are not in this repository.
- Ground, bark and rock textures, plants, rocks and logs: [Poly Haven](https://polyhaven.com/), CC0.
- [three.js](https://threejs.org/), MIT.
- Forum and Alegreya Sans, SIL Open Font License, from Google Fonts.
