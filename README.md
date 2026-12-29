# Gamey Sims

Physics games and labs for the browser: https://sorenmckenzie73-lang.github.io/gamey-sims/

## Add a game (the factory)
Work in `tools/factory`. First time: `npm i esbuild three@0.188.0`.
1. Write the idea in `specs.mjs`: one entry with its own rule, world, physics, jokes (`falls`) and title colours (`ink`). A new game needs a new rule, not only a new skin. Then add its entry in `guide.mjs`: special move, how to play, five challenges. The numbers are worked out from the robot's own runs.
2. `node factory.mjs my-game` builds the course and has a robot play it: 10 full runs, plus standing starts from every flag. It eases any spot the robot can't pass. A game that still can't be finished is not saved.
3. `python3 covers.py my-game` draws the cover from the real game (needs playwright).
4. `./ship.sh` rebuilds the engine and every page. `python3 e2e.py my-game` plays it to the end in a browser, `python3 fuzz.py my-game` mashes random buttons.
Films without a screen: `render_short.py`.

## Look after the site
- Prices, links, order of the first cards (`front`), hand-made games: `catalog.json`, then `node tools/build.mjs`. Words on the main pages: `tools/pages/*.html` (line 1 is the title, line 2 the Google description, the rest is the page). Menu and footer: `tools/layout.html`. Never edit the finished `.html` pages in the top folder by hand, except the four older games.
- Free minute, pass wording, price line, allowed web addresses (`HOSTS`): top of `tools/factory/src/pass.js`, then `ship.sh`. **If the site moves to a new address, add it to `HOSTS` first or every game will refuse to start.**
- Look: `tools/factory/src/ink.js` (ink, pencil, paper), `css/site.css`, `engine/engine.css`.
- Ring Out: `tools/game-src/`, bundled to `js/ring-out.js`.
- Near Miss (driving): `tools/factory/drive/`, same layout as Swing Thing. `node test.mjs 14` drives every job.
- Swing Thing: `tools/factory/swing/` (`sim.js` rules, tables, bosses, upgrades; `draw.js` looks; `main.js` controls, menus, saves, video maker; `page.py` page text; `build.sh` bundles). `node test.mjs 16` plays hundreds of runs for balance.
- Blob Gauntlet: `tools/factory/blob/` (`sim.js` rules and courses, `draw.js` looks, `main.js` controls and menus, `page.py` page text). `node blob/test.mjs 60 .8` races it 60 times per round. Bundle: `npx esbuild blob/main.js --bundle --format=esm --minify --loader:.json=json --outfile=<site>/engine/blob.js`, then run the build.

## Do not change
- File names of the games, `product_id` values, and the browser storage name `cbp-arcade-lic-v1`: they hold customers' unlocked games.

Uses Three.js (MIT), models and sounds by Kenney (CC0), fonts Rubik and Londrina Solid (SIL Open Font License).

## Free art for new games (all CC0: free to sell, no credit needed)
- In `engine/models.bin`: 192 Kenney models (food, cars, city, furniture, space, holiday, animals).
- People with real movement, from `https://github.com/KayKit-Game-Assets/` (clone what you need, do not commit the packs): `KayKit-Character-Pack-Adventures-1.0` (knight, barbarian, mage, rogue: 76 moves each), `KayKit-Character-Pack-Skeletons-1.0` (4 skeletons, 95 moves each), `KayKit-Medieval-Hexagon-Pack-1.0` (221 castle and village pieces), `KayKit-Dungeon-Remastered-1.0` (203), `KayKit-Restaurant-Bits-1.0` (144), `KayKit-City-Builder-Bits-1.0`, `KayKit-Furniture-Bits-1.0`. Read each pack's licence file before use.

## Variety rule
Every new game must be a different kind from the last one: other controls, other camera, other goal. The owner does not want more simple games starring round characters. Done: running and jumping, arena fighting, aiming, flying, puzzles, wrecking-ball action, driving. Wanted next: base defence with armies, village or shop building, football, flick board game, card and board games for families, underwater exploring, block building.

## Bone to Pick (battle game)
Source in `tools/factory/bone`. `bake.py` turns the KayKit character, skeleton and medieval packs into one file, `slim.mjs` thins the models for phones (needs `meshoptimizer`), `build.sh` builds the page. Its lit look (`view.js`: sun, shadows, sea, crowds of animated people) is the one to reuse for new games. Balance check: `node camp.mjs` plays the whole campaign with only the gold it earns. All KayKit art used is CC0, by Kay Lousberg, www.kaylousberg.com.

## Painted menus
Every game's menus, pause boxes, buttons and score plates are painted pictures, never plain web boxes. `catalog.json` "skins" says which material a game wears: wood, farm, road, candy, chalk, stone, ice, night, box. The pictures come from `tools/factory/ui/paint.js` (run `paint.py`) and are laid on by `css/skin.css` (`css/skin-old.css` for the four oldest games). `build.mjs` adds them to each page. A new game needs one line in "skins". Look at the result with `ui/see.py dpl <slug>`.

## Light Work, and every new game from now on
`tools/factory/kit` is the shared core (menus, saves, input, sound, recording, 30-player test) with the source of Light Work, a science puzzle game on real optics. New games start there: see the head of `kit.js` and `make.py`. The owner has the full studio, with starters and guides, as the `game-studio` skill.

## World builders: Dino Valley, Deep Reef, Tiny Town
Source in `tools/factory/world`. One engine (`site/sim.js` rules, `site/game.js` screen) and one data file per world in `src/packs`. `site/extra.py` holds the website words, unlocks and challenges. A new world is a new pack, a new entry in extra.py, a frame in skin.py and a catalog entry. A world is saved as the list of choices and played back, so positions must stay whole numbers. `site/reach.cjs` proves every unlock can be reached; `thirty.py` is the 30-player test. Their pixel frames come from `skin.py`, not from "skins".

## Pocket Money (flick board game)
Source in `tools/factory/coin`; it uses the lit look and models of the farm game. `sim.js` holds the flick physics, 8 boards, 8 strikers and 24 rivals. `tricks.mjs` finds trick shots by trying them, so each one in `tricks.js` has a proven answer. `thirty.py` is the 30-player test.

## Plot Twist (farm game)
Source in `tools/factory/plot`; it uses the lit look from `tools/factory/bone/view.js`. `sim.js` holds the 37 pieces of land, crops, buildings, 24 goals and prices. `node test.mjs` has robots play whole farms, `thirty.py` is the 30-player test. Models are KayKit, CC0, by Kay Lousberg.

## Brain games and the glossy look
The puzzle rules are Simon Tatham's Portable Puzzle Collection (MIT, `engine/puzzles-LICENCE.txt`), built into `engine/puzzles.wasm` by `tools/factory/puzzles/engine.sh`. `group.mjs` holds each game's name, words and level sizes and makes its 24 levels and daily puzzles. The page around it is `tools/factory/kit/games/_puzzle` (`puz.js` play, `skins.js` how each piece looks). The house look is `kit/gloss.js` (chrome, brass, glass, shiny balls), `kit/scenes.js` (the painted places behind the board) and `material:'gloss'`. Every new game uses it.
Words: never say a game raises IQ or treats anxiety, depression or ADHD. Say what the player does: remember, plan, slow down, get started.
Share pictures: `covers.py`. Test: `t30.sh`.

## Games that help (do this for every one)
1. Read real studies first. Write the numbers used and where they came from at the top of the rules file (see `kit/games/low-tide/pace.js`).
2. The helpful thing must be the thing you do to play.
3. `extra.py` must measure from the player's own presses that someone who follows the game really does it: right pace, long enough, nothing sudden.
4. Robots can't show that people feel better. Ask the player before and after (optional, kept on their device) and show it plainly, also when it didn't help.
5. A "Why it can help" button with the size of the effect, its weak spots, a safety line, and "it isn't treatment".
7. End screens of helping games pass `help:'Did this help you ...?'` to `K.end`. Answers are counted under kind `unlock` as `<slug>-helped-yes|some|no` (the server only accepts five kinds, and this one is not listed anywhere else) and shown on the stats page. Under 60% yes or a bit after 30 answers: change the game or take it down.
6. Nothing typed or answered leaves the device. The Game Pass box waits for a calm moment (`nice`).

## Full games only
Every game must be a whole game that leaves the player satisfied: a goal that takes many sittings (30 or more levels, nights or fights), new things to learn as it goes on, something to collect or earn, a real ending, and something to do after the ending. A helping game keeps its play behind the real thing it helps with, so playing never replaces doing.

## Blog
Daily check, calendar and how to fix a post whose game has gone: `tools/BLOG-UPKEEP.md`.
Finished posts waiting for their day are in `tools/blog-queue/DATE-name/out`. `.github/workflows/blog.yml` runs `tools/publish_due.py` every morning (Jamaica time), which adds the due ones with `tools/add_to_site.py` and rebuilds. To cancel a post, delete its folder; to move it, rename the date (and the date in its two files). To take a live post down: `python3 -I tools/add_to_site.py . --remove SLUG`, then build. Posts are made with the owner's blog-writer plugin.
