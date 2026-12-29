# Feather: games that run anywhere, no graphics card

The 3D is painted beforehand by Blender on our machine. The browser only copies pictures, so a whole lit city costs about 3 ms a picture.

| View | Engine file | Recipe | Good for |
|---|---|---|---|
| Painted world from above | `town.js` | `recipe.js` + `city.json` | open world, driving, delivery, sandbox, life sim, strategy, RPG, stealth, survival |
| First person | `fp.js` | `recipe-fp.js` | shooters, horror, dungeon crawlers, mazes, escape rooms |
| Flat 2D | `feather.js` alone | your own `draw()` | platformers, puzzles, racing, party, retro, card and board games |

`feather.js` is shared by all of them: a steady 60-step clock, picture quality that drops by itself before a game can stutter, keys + touch + gamepad, sound, painted-world streaming, hiding things behind buildings.

## A new town, start to finish
1. Copy `city.json` (roads, places, zones: about 15 lines) and `recipe.js` (name, jobs, words, cars, shop).
2. `python3 scripts/get_assets.py "KayKit City Builder Bits" raw`, same for `Low Poly City Kit`, `Kenney Car Kit`, `KayKit Dungeon Remastered`, `KayKit Character Pack Skeletons`. All CC0.
3. Look first, cheap: `blender -b -P bake.py -- city.json /tmp/t 16 24 day` (1 minute), then `python3 dev.py /tmp/t/day.exr look.jpg`.
4. Paint: `blender -b -P bake.py -- city.json town 72 24 day`, then `night` (about 15 minutes each on 2 cores), and `sprites.py -- town 72 24 cars` / `people` (4 minutes each). Run one at a time, in the background, while writing the recipe.
5. `python3 pack.py town web`, `python3 bundle.py web dist`.
6. Test: `soak.py` (traffic never jams, 60 a second for a minute), `t.py` (drive, do a job, open the shop), `slow.py` (processor slowed 4 and 6 times, graphics off).

First person: draw floors as text in `recipe-fp.js`, `fpbake.py -- fp tex` and `spr`, `fppack.py`, then `fpbot.py` must win every floor.

Needs: `apt install blender python3-numpy`, `pip install OpenEXR scipy pillow`, and the OIDN 2.3.3 Linux release unpacked in `tools/`.

## Limits, said plainly
Not possible here: photo-real worlds the size of a big studio game, or online play with real people without paying for servers. Other players are computer players, and the game says so.

## What players want (looked up 29 December 2026)
Straight into play with no title page the first time. Only what's near you is downloaded. A small busy place beats a big empty one. People react to you. Driving well pays by itself. Every action has a sound and something to see. Nothing to sign up for.

## Glitches
`python3 face.py web/w/cars sheet.png` then look: every front at the bottom. `python3 glitch.py URL 100` watches everything that moves. `bash gl.sh 100` does it quiet, in the way, driven wildly, and in the castle (serve the city on 8162 and the castle on 8163). `phys.js` is real physics for piles and ropes. Pages need `window.probe()` and `window.solidAt()`.

## The kit (`kit/`)
`feel.js` controls, camera, shake. `fx.js` effects. `jolt.src.js` 3D physics. `nav.src.js` finding the way. `rpg.js` levels, gear, quests, fights, guilds. `turns.js` turn-based battles with a computer player. `sim.js` a town of people, a shop, a league. `remix.js` sliders and a share link. `node kit/test.mjs` plays the rules thousands of times. `bash kit/build.sh` makes the big ones.
`examples/no-refunds` uses nearly all of it. It needs `w/cars`, `w/people`, `f`, `m` and `fx` next to it, as the town does. `nrbot.py` plays all its levels.
`fx/effects.py OUT` paints the effects. For Effekseer files, put `effekseer.min.js`, `effekseer.wasm` and `res/` from the EffekseerForWebGL release beside it. Without them it still paints ours.
