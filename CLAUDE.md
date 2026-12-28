# For any Claude working on Gamey Sims

## READ FIRST: games are made to order now (27 December 2026)
The owner had every game taken off the site. **Do not put a game on `main` unless the owner has chosen it in the Game maker (or asked for it by name), played the private version and said yes.** Do not bring old games back, and do not carry on with a list of games from an older chat.
1. The owner picks a game in the Game maker page (his private Claude page called "Game maker"). Each order is a document in its `games` list: type, play, place, characters, pieces, look, voices, length, idea.
2. All 92 old games, with how each was made, are on the branch `saved-games-2026-12-27` (`SAVED-GAMES.md`). An order's `play` names the saved game to start from; one that starts with `new-` has none. Always build a new game with its own rules and look. Never republish the old one under a new name.
3. Pieces: `tools/library/packs.json` and `assets.csv.gz` list 80,992 free pieces with maker and licence. `python3 tools/library/get_assets.py "Pack Name" OUT` downloads one.
4. Build, test (the 30-player gate below), give the owner a private playable page, wait for his yes, then add it here.

### It must not look AI-made
- One art style a game, from one maker's packs or drawn in one hand. Never mix three styles because they were free.
- No AI-looking pictures, purple-blue gradients, glow, glass cards, emoji as buttons, or rows of three equal cards. Its own colours, picked from the place it is set in.
- Lettering chosen for this game, with drawn title art. Menus are part of the game's world (a chalkboard, a ticket, a cereal box).
- Uneven on purpose: worn edges, leaning signs, one odd detail in every scene that belongs to nobody else's game.
- Movement has weight: a wind-up, a squash, a pause on a hit. Characters react to what the player just did.
- Words are short and odd and about this game. Run the Humanizer skill.
- Compare a screenshot with the last two games made. If you could swap the characters and not notice, start the look again.
- The About page still says the games are made with AI tools. That is true and stays.

This repository is the live website. Everything on `main` goes public at the address in `catalog.json`. Read `README.md` too: it has the game factory and the list of things that must not change.

## Add a product
All product listings live in `catalog.json`. Copy an existing entry, change it, then run `node tools/build.mjs`.
- **A download sold on Gumroad:** add to `downloads` with `title`, `text`, `price`, `buy` (the Gumroad link).
- **A physics lab:** add to `labs` with `sim`, `title`, `text`, `price`, `buy`. `sim` must be a preview that `js/site.js` already draws, or add a new one there.
- **A hand-made game:** put its `.html` file and cover picture here and add it to `games`. Load `js/pass.js` first in its `<head>` and call `GSPass.game({...})`, as `ballista-bastion.html` does, so it gets the free minute and the pass.
- **A factory game:** follow `README.md`. It needs no entry in `catalog.json`. Add its slug to `front` to move it up the page.

Never invent a price or a link: use what is on the Gumroad product page. The product must exist on Gumroad first.

## Before you push
1. `git pull` first. Another Claude may have pushed since you started. Never force-push.
2. Run `node tools/build.mjs` and open `index.html` and the new page through a local server. Check a phone width as well.
3. Commit only the files you meant to change, with a message that says what was added.

## Never
- Put passwords, keys or customer details in this repository. It is public.
- Change `product_id` values, game file names, or the storage name `cbp-arcade-lic-v1`: customers' unlocked games depend on them.
- Edit the finished pages in the top folder by hand (only the four older games are hand-made files). Change `tools/pages`, `tools/layout.html` or `tools/game.html` and run the build.

## Controls rule
Every game must work on a phone, a tablet and a computer. Before publishing, run `tools/factory/all.py` (factory games and Ring Out on five device types, with real finger input) and `old2.py` (the four older games). Anything touch-only must also switch on at the first finger on a touch-screen laptop.

## Accounts, sharing and visitor numbers
The site's address, server address and Google client ID live only in `catalog.json` under `site`. Server code and setup steps: `server/README.md`. Never put anyone's email address, a password or a secret in this repository: it is public. The licence check has one source, `tools/factory/src/license.js`, bundled into `js/pass.js`; the older games use it through `window.GSLicense`.

## The 30-player gate
No new game goes live until it passes. `tools/factory/swing/thirty.py` is the pattern: 30 robot players with different skill, device and habits, each with something going wrong (phone dies, storage full or damaged, 3D picture lost, screen turned, keys mashed, two tabs, slow internet, no sound). Release only when:
1. All 30 pass on the final build: no page errors, no broken numbers, nothing off screen, a run always ends, and playing again always works.
2. Progress survives a reload, a closed tab and one damaged save.
3. Balance: a new player wins the first level roughly half the time, no level kills everyone, and playing still for a few seconds is not instant death.
4. You have looked at screenshots of every screen on a phone, a phone sideways and a computer.
5. The video maker opens on action, not an empty scene.
Robots find faults; they can't say if a game is fun. Never call a game "4 or 5 stars" from this test: only real players can give stars.

## Crash guard
`js/pass.js` protects every game: a bad frame is skipped, the spot is saved every 5 seconds while playing, and if the 3D picture is lost the player gets one button to carry on. A new game must pass `live` and `onHold` (its save) to `GSPass.game`.

## Sound human, look hand-made
Run the Humanizer skill over any new wording. On this site that means: say one odd, specific thing about the game instead of listing features; no rows of short dramatic fragments ("One ball. One chain."), no "not X but Y", no lists of three by habit, no closing line that repeats the point, no dashes as glue. Jokes are welcome when they are about the game.
For pictures: ink outlines and pencil shading from `ink.js`, uneven corners on buttons, Londrina Solid for headings. No gradient cards, no glow, no emoji, no stock icon rows.
The About page says the games are made with AI tools. Keep it: it is true, and players must not be told otherwise.

## Record button and video makers
Every game page gets a Record button from `js/pass.js` (source in the shared pass file): whole tab, just the game wide, or tall; optional voice and face; saved on the player's device only. Players may post and earn from videos (`make-videos.html`, and Terms). New games need nothing extra as long as they call `GSPass.game` and draw on a canvas. Test with `tools/factory/recd.py`.


## Shelves (categories)
`catalog.json` has `shelves`: nine of them, each with an id, a name, a line and a list of game slugs. A game can sit on more than one. Put a new game's slug on every shelf it suits, best games first (the first four show on the games page). If you forget, the build puts it on the nearest shelf by its `category`. `star` is the row on the front page.
