# Starbough

A small 3D exploration game that runs in the browser, on desktop and phone. You are
Tamsin Vale, just landed in Highbough: a town of decks, round houses and rope bridges high
in the giant trees of a 400 × 400 m valley, under a ringed planet. People live there and talk
to you. The town has second and third floors and seventeen furnished houses to walk into. The Great
Library fills the thickest tree of all: aisles, two galleries, a balcony and a secret. Down in the
valley, winding paths lead through hollow trees, a fallen giant, a wood of glowing mushrooms and a
field of paper lanterns. High in the town, a hole in a trunk draws you in and lifts you through the tree,
past a hidden room, to a nest above the clouds. A long bridge leads to
Emberdeep, a town inside the mountain, with a market, coffee and a cantina where a band plays. Signposts show the way. There are
thirty-eight places to find, among them the Skymother, a tree so great that a way winds twice round inside her, up to a window over the falls and a bough one can walk out along above the river; a fallen moon that opens at night, a drowned hall under the lake and seven stones that sing. Giant sail leaves
wait at the edges of the town and carry whoever jumps out over the wood; wind blooms on the ground lift her back up; and a mossback carries her, on land and water, with flowers waking in its footsteps.
Warm rain, mist and glowing seeds pass through by themselves, or at the touch of the cloud button. It is evening when you arrive. Time flows by itself, one full
round of dawn, day, sunset, evening and night in 24 minutes; the sun and moon button lets it run on to the next part.
After dark the wood wakes: flowers open, moss and water glow where they are touched, and glowing creatures rise from the rivers.

At the edge of the landing deck lies the Lacewing, a boat with four glass wings. Whoever steps aboard is flown once round the
valley: over the town, low along the river, up the falls, through the inside of the Skymother and up through the clouds to the
mosque. One can look anywhere on the way, or go straight there, and she flies back down as well.

From the landing deck she can also fly her ship, the Swallow, to Pearlwater: a ring of white sand and palms round a lagoon, far out at sea,
with a lighthouse grown like a snail's shell, a sea door, tide pools that glow at night, and seven places of its own for the journal.

The journal keeps a picture, a few words and a small keepsake from every place found, and glow moths join her as it fills.
Townspeople give hints about hidden places, and a moth can lead the way to them.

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
| Fly | Step under a sail leaf or into a wind bloom and jump. Forward dives, back floats, jump beats the wing | The same, with the thumb |
| Ride | Jump beside a mossback, and again to climb down | The same |
| Look | Drag (double-click captures the mouse) | Right thumb |
| See her face | F, or the portrait button | Portrait button |

## How it is put together

There is no build step: `index.html` loads the modules in `js/` as they are.

- `world.js`: the shape of the land, as plain functions. Everything else reads heights from it.
- `terrain.js`, `forest.js`, `plants.js`, `water.js`, `places.js`, `sky.js`: what you see.
- `falls.js`: the waterfalls: curtains that fall as fast as real water, their foam and their spray.
- `decks.js`: the town as plain numbers, and what is underfoot at any height. `town.js` builds what it
  describes from planks, poles and cloth, using the shapes in `kit.js`.
- `lacewing.js`: the winged boat and her two docks. `shuttle.js`: the way she flies, whoever stands in her, the camera, and the
  birds, fish, spray, sparks and sky lanterns along the way.
- `rooms.js`: what stands in the seventeen houses; the household models are fetched after the valley has opened.
- `old.js`: the hollow trees, the fallen giant and the library as plain numbers. `hollows.js`: walls and ways inside them.
  `ancients.js` and `library.js` build what is inside, with the shapes and baked lamplight in `nook.js`.
- `mother.js`: the Skymother: her hall, the way up, the window, the bough with its nest, and who is found there. `ivy.js`: ivy on the great trunks. `rugs.js`: how the rugs are woven.
- `people.js`: the townspeople, their clothes, routes, poses and lines. `birds.js`: the flocks.
- `heroine.js`: her body, arms, jump, idle, blink and hair, worked out from how she moves. The townspeople move by the same code.
- `women.js`: Tamsin, Aurelia, Elio and Liv, whom one can play, and how one of the others strolls round the ship on the landing deck. `gown.js`: Aurelia's chiffon gown, cloth that
  hangs from her hips, is pushed by her legs and trails behind her.
- `hours.js`: the clock, where the sun, the ringed giant and the stars stand, and the light of each hour. `wake.js`: what comes out only at night.
- `motion.js`: the legs: real recorded strides, blended by speed, with each foot planted on the ground until it lifts.
  `gait.js` holds the strides (made by `tools/build_gait.py`).
- `moor.js`: the piers and where feet stand in a boat. `boats.js`: the leafboats, how they are grown, float, and carry her. `animals.js`: the lanterntails,
  mossbacks, reedstags and pufflets, their fur and what they do. `tools/animals.mjs` makes their bodies (`assets/animals.glb`): `node tools/animals.mjs`.
- `isle.js`: Pearlwater as plain numbers: its sand, rocks, pier and lighthouse ramp. `pearl.js` builds it. `voyage.js`: the flight there and back.
- `journal.js`: the journal, its riddles, keepsakes and who knows what. `moths.js`: the moths that follow her and lead the way.
- `glide.js`: the sail leaves and wind blooms, flight, and how she finds her way round trees and down.
- `weather.js`: rain, mist and seeds, the clouds that bring them, and a map of every roof so that it stays dry beneath.
- `secrets.js`: the fallen moon and the drowned hall as plain numbers. `moon.js` and `ruin.js` build them, `mysteries.js` opens and closes them.
- `lift.js`: the lift from the loft up above the clouds, and the glass bridge between two walls of water to the mosque's gate.
- `gates.js`: the mosque's carved doors, which open as she walks up.
- `mosque.js`: the mosque on its own tree: gate, court, terrace, arcade, hall with its ring of columns and minarets, its carved wood (drawn in code), and the writing on it (real verses: read the note at the top before changing it).
- `parquet.js`: the town's floors: chevron boards, a border of inlaid leaves, and the great stump with amber in its cracks.
- `canopy.js`: parasols and shop roofs of giant leaves.
- `gardens.js`: the garden round the mosque, and its butterflies.
- `courtyard.js`: the court round the mosque in the style of old Persia and Baghdad: paving, pierced parapet, domed kiosks, wind towers, columned porch, honeycomb cone, spiral lamp towers, pool, palms.
- `tilework.js`: its painted brick, star tiles, vine tiles and the floor.
- `patio.js`: what is served and sat upon there: the kitchen, tables, the summer house.
- `wudu.js`: beside the mosque, the wudu fountain, the Breezeway that dries her feet as she walks, and the comfort room with its bidet seat.
- `townhall.js`, `cafes.js`: the town hall and the coffee shops. `signs.js`: signposts, shop names and painted maps.
- `deep.js`: the mountain, its cave and the ways through it as plain numbers. `mountain.js` builds them. `song.js`: the tune the band plays,
  which the sound, the players' hands and the singer's lips all follow.
- `light.js`: the great trees' shade over the whole valley, drawn once, and the gaps in the canopy that let the sun in; and the map of where lanterns shine.
- `cloth.js`: folds for Tamsin's running clothes and the townspeople's clothes.
- `shading.js`: the shared sunlight and haze. `post.js`: contact shadows, bloom, sun shafts, colour, portrait lens. `filmlight.js`: the soft light that travels with the woman one plays, so that she stands out at every hour.
- `controls.js`: input. `audio.js`: sound made entirely in code; every place has its own chords and its own small noises.
- `phone.js`: keeps the valley small enough for a phone's browser: shapes and pictures are held once, on the graphics chip, and
  shader programs are made a few at a time, nearest first. A phone whose browser closed the page gets a plainer valley the next time.
- `unpack.js`: unpacks the character models (see `tools/pack.mjs`).
- `main.js`: loading, movement, camera and the frame loop. The valley opens first; the neighbours are fetched meanwhile and join as they arrive.

These tools rebuild the files in `assets/`, and `js/gait.js`:

    python3 tools/build_heroine.py          # needs numpy and Pillow
    python3 tools/shrink_heroine.py         # once, right after it: a smaller file with the same look
    python3 tools/build_aurelia.py           # Aurelia: her face, figure and hair; gown.py cuts her gown; shrink her in the same way
    python3 tools/build_elio.py              # Elio: his face, figure, hair and clothes; shrink him in the same way
    python3 tools/build_liv.py               # Liv: her face, bob, dress, pearls, heels and the long skirt for the mosque; shrink her in the same way
    node tools/pack.mjs in.glb out.glb      # last of all, for heroine, aurelia, elio, liv and the people: half the size, nothing lost
    python3 tools/phone_assets.py           # after ANY change in assets/: the phone's own copies with smaller pictures (assets/phone/); tools/mirrors.js takes the pictures its rivers mirror
    python3 tools/build_people.py           # also needs scipy and bpy, Blender as a Python module, which drapes the clothes; groom.py cuts and combs the hair
    python3 tools/build_leaves.py           # also needs scipy
    cd tools && python3 build_falls.py      # falling water, spray and foam; needs scipy
    python3 tools/build_sprays.py           # after build_leaves.py; needs bpy and scipy
    python3 tools/build_gait.py             # also needs scipy and h5py; writes js/gait.js, downloads 480 MB of recordings
    cd tools && npm install && node fetch_assets.mjs && node shrink_people.mjs

For a web host, copy `index.html`, `js/` and `assets/` into a folder and run `node tools/stamp.mjs <folder>` on that copy: browsers keep the models
for a while, and the stamp gives each changed model a new address, so an old body never meets new code.

## Credits

- Tamsin's base body, eyes and lashes: [MakeHuman](http://www.makehumancommunity.org/) data, CC0, read from the
  npm package `ara3d-data`. Her hair, canopy dress (`tools/canopy.py`, `js/outfit.js`), boots (`tools/boots.py`) and fine
  skin (`tools/fine.py`) are made here. `build_heroine.py --outfit sport` or `--outfit dress` brings back her earlier clothes.
- Aurelia's body, eyes and lashes: the same data, CC0. Her face, waves and gown are made here from the owner's written description.
- Elio's body, skin, eyes, brows and lashes: the same data, CC0. His face, hair and clothes are made here.
- Liv's body, eyes and lashes: the same data, CC0. Her face, hair and clothes are made here after the owner's own model, reference sheet and description.
- The walks and runs: averaged from recordings in the [CMU Graphics Lab Motion Capture Database](http://mocap.cs.cmu.edu/),
  created with funding from NSF EIA-0196217 and free to use, in the form fitted by Google DeepMind for `dm_control`.
- Her face: `tools/face/shape.json` (proportions) and `tools/face/skin.webp` (painted skin) were measured and
  painted from the owner's AI-made reference pictures. The pictures themselves are not in this repository.
- The townspeople's bodies, faces, hair and eyes: the same MakeHuman data, CC0. Their clothes are made here.
- Ground, bark, wood, woven and rock textures, leaves, plants, rocks, logs, crates, baskets, jars, stools, furniture and household things: [Poly Haven](https://polyhaven.com/), CC0.
- [three.js](https://threejs.org/), MIT. `js/unpack.js` is the reference decoder of [meshoptimizer](https://github.com/zeux/meshoptimizer), MIT.
- Forum and Alegreya Sans, SIL Open Font License, from Google Fonts.
