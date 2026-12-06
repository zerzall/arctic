# The Grand Loop

A 3D train game that runs in the browser. Everything (geometry, sky, sound, music) is generated in code with
[three.js](https://threejs.org) and WebAudio; there are no external assets.

* **Drive** the steam locomotive from the cab seat: throttle, brake, whistle, bell, headlamp, reverse, autopilot.
* **Walk** the whole five-car train: cab and engine room, coach, diner, lounge (jukebox and live route map) and the
  observation car with its open rear deck. Passengers chat; stars hide everywhere.
* **Ride** an ~11 km closed loop through eight regions: Whispering Pines, Amber Hollow, Frostpeak, Red Rock Canyon,
  Sunset Cove, Candy Meadows, Neon Metropolis and Hollow Hallow, with bridges, tunnels and eight stations.

## Run

```sh
npm install
npm run build          # writes public/game.js
# then open public/index.html in a browser (a static file server works too)
```

`npm run watch` rebuilds on change. `node build.mjs --entry=src/debug.js --out=public/debug.js --dev` builds the
free-camera debug viewer used for scenery work (`public/debug.html`).

## Controls

| | |
|---|---|
| Walk / run | `W A S D` / `Shift`, mouse to look, `Space` jump |
| Use things, sit, take the controls | `E` |
| Throttle | `W` `S` or `R` `F` while seated |
| Brake | `X` or `Space` while seated |
| Whistle / bell / lights / reverse | `H` / `B` / `L` / `V` |
| Autopilot / chase camera | `C` / `T` |
| Zoom, menu | hold `Z`, `Esc` |

Touch controls appear automatically on phones and tablets. Add `#q=low` or `#q=high` to the URL to force a graphics level.

## Layout

* `src/track.js`, `trackmesh.js`: the loop, bridges, tunnels, stations
* `src/terrain.js`, `world.js`, `scenery.js`: chunked terrain and per-region scenery
* `src/props*.js`, `rules*.js`: the instanced prop library and the per-region placement rules
* `src/train.js`, `models.js`, `passengers.js`, `player.js`: the train, its cars, people and the first-person controller
* `src/sky.js`, `particles.js`, `audio.js`, `ui.js`, `features.js`: atmosphere, effects, sound and HUD
* `tools/`: offline sanity checks for the track and terrain
