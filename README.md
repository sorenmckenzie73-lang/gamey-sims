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
- Swing Thing: `tools/factory/swing/` (`sim.js` rules, tables, bosses, upgrades; `draw.js` looks; `main.js` controls, menus, saves, video maker; `page.py` page text; `build.sh` bundles). `node test.mjs 16` plays hundreds of runs for balance.
- Blob Gauntlet: `tools/factory/blob/` (`sim.js` rules and courses, `draw.js` looks, `main.js` controls and menus, `page.py` page text). `node blob/test.mjs 60 .8` races it 60 times per round. Bundle: `npx esbuild blob/main.js --bundle --format=esm --minify --loader:.json=json --outfile=<site>/engine/blob.js`, then run the build.

## Do not change
- File names of the games, `product_id` values, and the browser storage name `cbp-arcade-lic-v1`: they hold customers' unlocked games.

Uses Three.js (MIT), models and sounds by Kenney (CC0), fonts Rubik and Londrina Solid (SIL Open Font License).
