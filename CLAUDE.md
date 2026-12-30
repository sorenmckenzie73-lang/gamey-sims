# For any Claude working on Gamey Sims

## READ FIRST: games are made to order now (27 December 2026)
The owner had every game taken off the site. **Do not put a game on `main` unless the owner has chosen it in the Game maker (or asked for it by name), played the private version and said yes.** Do not bring old games back, and do not carry on with a list of games from an older chat.
1. The owner picks a game in the Game maker page (his private Claude page called "Game maker"). Each order is a document in its `games` list: type, play, place, characters, pieces, look, voices, length, idea.
2. All 92 old games, with how each was made, are on the branch `saved-games-2026-12-27` (`SAVED-GAMES.md`). An order's `play` names the saved game to start from; one that starts with `new-` has none. Always build a new game with its own rules and look. Never republish the old one under a new name.
3. Pieces: `tools/library/packs.json` and `assets.csv.gz` list 89,610 free pieces with maker, licence, proof and the exact version checked. `python3 tools/library/get_assets.py "Pack Name" OUT` downloads one.
4. Build, test (the 30-player gate below), give the owner a private playable page, wait for his yes, then add it here.

### Every order also says
- **`host`**: it is always **Volt**, and he is the only voice in any game or video. Other characters talk in words on screen or make noises (a honk, a growl).
  - Record with `tools/hosts/` and nothing else: `bash setup.sh` once, then `python3 tools/hosts/makelines.py SITE LINES.json`. For videos put `import voltvoice; voltvoice.for_videos()` at the top. The old recorder (`tools/factory/voice/record.py`, and the kit's own `sound.say`) says "cloce the door" and "dollar three point five": don't use it.
  - Every line is listened back to by a speech recogniser. Read each line it prints as LISTEN, and check its sounds with `voltvoice.sounds(text)`. A name it doesn't know goes in `LEX`; one spelling with two sounds (read, close, tear, bass) goes in `HOMO`. Add the case to `testvoice.py`, which must say `wrong: 0`.
  - He acts. Moods: `host`, `win`, `oops`, `tease`, `tense`, `calm`. Give the mood with the line in LINES.json (`["volt|One seat to the left.","oops"]`); without one it is guessed from the words, so check important lines yourself.
  - He paces like real quiz shows (four of them measured from their own published episodes, December 2026). The order's `pace` says which: `Fast round`=quick, `Question board`=board, `Big money`=ladder, `Survey`=survey, `Whatever fits the game`=you choose. In a game use `tools/hosts/volt.js` (`Volt({show:'ladder'})`, then `say`, `ask`, `verdict`): it holds the right silence, stops the music before a big answer, and never lets two lines overlap. Don't write your own timing.
    - quick: about 200 words a minute, questions of 6 to 12 words, one-word verdict at once; when it's wrong he just gives the answer and goes on. Mood `quick`.
    - board: about 165 words a minute, verdict straight away. Viewers complain about a pause before every "correct".
    - ladder: slower as the prize grows, answers read one by one, up to 3.6 seconds of silence before the last verdict. Moods `offer` and `tense`.
    - survey: the reveal takes twice as long as the question. "You said... [0.9] the remote."
  - Marks in a line: `[1.2]` is a silence of 1.2 seconds, `*word*` leans on a word. `volt.js` and captions hide them.
  - `names.tsv` holds names checked against three pronouncing dictionaries. Before recording a quiz, print `sounds(name)` for every name in it and look up any you aren't sure of.
  - Clean sound: 48 kHz, almost no effects. Never put a pitch effect, heavy compression or reverb on him: that is what made him sound processed before.
  - Don't swap his voice for XTTS-v2: its licence forbids commercial use. Pocket TTS was tried (December 2026) and said "Brong!" for "Wrong!".
  - Write for the ear: under 20 words a sentence, no brackets, no abbreviations he'd have to guess, real punctuation. Short shouts ("Yes!") are fine alone.
  - **Every game starts with his ready-made pack**: load `snd/volt/pack.js` and `volt.js`, call `v.react('start')`, `v.result(ok,{secs,close,stake})`, `v.react('last'|'won'|'lost'|'back')`. Then record the game's own lines on top (its story, its rules, its questions). The pack alone isn't enough for a finished game. `js/hello.js` is the button that lets him talk on a page.
  - He greets, reacts to how the player is doing (fast, slow, streak, near miss, wrong again) and has at least five lines for each moment, so nothing repeats in a sitting. Words on screen too, and a switch to turn him off. Two lines never overlap, and music drops while he talks.
- **`mix`, `join`, `themes`**: two kinds that need each other, never two games glued side by side. Say in one line how the first changes the second.
- **`full`**: the list the owner was shown. Every line of it must be true of the finished game.
- **`q`, `subjects`**: for quizzes. Each fact is checked against a source, with the source kept in the game's folder. Mix easy, medium and hard, and answers that aren't all names of people. A good question lets people find out they do know it.
- **`video`**: made from the real game after the owner says yes to it, with the host talking (skill `any-game-shorts`). Music for videos is written by our own code, never a downloaded track, so nobody can claim it.
- **`like`**: a game or show the owner named. Use its kind of rules only. Never its name, logo, look, music, characters, levels, catchphrases or questions.

### What quiz shows do well (use it)
A ladder with safe steps; an offer that tempts you to risk more; help you can use once; the lights and music climbing with the stakes; one task at a time and few choices; a round that everybody at home can shout at; a last question that nearly nobody gets. Schools' style: opening round, three 60-second speed rounds, buzzer round with five seconds to answer.

### Puzzles
`tools/brain/brainkit.js` makes 21 kinds of puzzle from a seed, each proved to have one right answer (`node tools/brain/test.mjs`). Never call a score an IQ, and never say a game makes anybody cleverer.

### Rights
Use only what is in `tools/library`. Keep `LICENSES.csv` with each game, and the MIT, ISC, Apache and OFL notices in its credits. Before using a piece, look at it: if it looks like a known character, brand or logo, leave it out. Nobody can promise that a stranger never uploaded something that wasn't theirs, so prefer Kenney, KayKit and Quaternius, who made their own packs.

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

## The quiz games (tools/quiz)

**Volt reads in every quiz.** Ten games came first: top-floor, six-down, goose-on-the-loose, pull-the-other-one, on-the-line, near-enough, wish-you-were-here, name-the-lot, odd-socks, what-am-i. Volt hosts them all.

Ten more are pictures and music: hurry-up, zoomed-in, whose-shadow, odd-duck, flag-day, put-it-together, gone-missing, this-or-that, name-that-tune, how-many. They run on `src/show.js` on top of core.js:

- `paint()` draws the whole round on one canvas (question, clock, picture, answers) for any shape of screen, with real see-through buttons on top. The same drawing makes the videos, so what you see is what you film.
- `src/film.js` is the **Make a video** button: tall 1080x1920 or wide 1920x1080. Words keep clear of the parts YouTube Shorts and TikTok cover. `src/band.js` is the music and noises. Volt reads these too, through `src/voice.js`.
- `src/crew.js` has the twenty characters (`K.crew('chip',x,z,size,turn,y)`, then `K.act(g,t,m,i)` each frame: they jump when you're right and droop when you're wrong). The crew never talk. Portraits: `gen_crew.py` to `img/crew`. Who they are is on the Characters page.
- Words may never be small, faint or cut off. `python3 test/film_check.py` measures every word in every video; `test/play.py` measures them in play on six screens.
- `python3 film.py SLUG tall|wide N OUT.mp4` makes a finished video on a machine with no screen.
- Pictures: `gen_pics.py` (Fluent emoji, MIT) to `img/big` and `img/svg`. Flags: flag-icons (MIT) in `img/flags`. Tunes in `data/tunes.txt` are all old enough to be free.
- **Every game has a how to play video**: `howto.json` has the words, `tut_voice.py` records Volt for the talking ones, `tut.py SLUG` films the real game with a robot and a hand. They live in `vid/how` and show in How to play and on `how-to-play.html`. A new game needs one.

- **The 25 quick games** (fact-or-fib to guess-the-word) are flat 2D on `src/flat.js`. 23 of them are one file each on `src/deck.js`, which has the kinds of round (`pick`, `many`, `spell`, `guess`, `pairs`): a game says its look, what's on the table and how a round is made. Facts are in `data/*.txt`. Volt reads every question and answer in the channel's first voice (`deck_voice.py`, with `lines.py` to collect what he says).
  - After any change: `python3 lines.py SLUG` deals thousands of rounds and lists anything broken, `python3 test/deck.py SLUG 2` plays them on four screens, right and wrong. `deck_cover.py` draws the cover, `howfilm.py` the how to play video.

- `cd tools/quiz && npm i && node build.mjs` writes `engine/quiz-*.js`, the ten pages, `css/quiz.css` and the voices, then runs `tools/build.mjs`. Never edit those by hand.
- `src/core.js`: clock, saves, sound, Volt, controls, menus. `src/games/*.js`: the rules. `src/places/*.js`: the 3D place for each game. `src/toy.js`: the toy box (houses, trees, badger, hen, goose, camera). `src/three/`: the lit look, with a fallback for machines with no graphics chip. `src/gloss.css`: moulded buttons and boards.
- The look the owner asked for is lacquered 3D toys, soft shadows, thick coloured edges. No flat drawings.
- **Sound, the rules** (`src/voice.js`, `src/band.js`): a line Volt has started is never cut off, not by an answer, not by a pause (the whole sound system sleeps and carries on mid-word). Lines never overlap. The clock waits while he's talking. A file that fails to load is asked for six times. Everything plays through one sound system with one limiter, so phones unlock it with one tap. Never use `new Audio()` in a quiz.
- His lines are `snd/say/ID.mp3`, one voice for all of them. `python3 collect.py` deals thousands of rounds and writes down everything he can say, `python3 rec.py 0` records what's missing and listens back to it. Every recording needs a soft start and at least a quarter of a second of quiet at the end.
- `python3 test/audio.py all 40` listens to every game and fails if a line's cut, short or missing. Also `net` (bad connection), `pause`, `slow`.
- Music: `compose.py` writes each game's tune and plays it on real recorded instruments (FluidR3 GM, MIT), a calm layer and a lively one, to `snd/music`. `fx.py` does the noises, to `snd/fx`. If they can't load, the ones made by code play instead.
- Levels: `src/chapters.js` turns 20 rounds into about 100: Against the Clock, Three Lives, Beat Volt, The Long Haul. The ten first games bring their own chapters in `more`.
- Nothing's asked twice until everything's been asked: `lately`, `asked` in core.js, `m.late` and `pickBy`. It remembers across games.
- `data/`: the questions. Change the words of a voiced line and it has to be recorded again (it needs the voice setup in tools/hosts). A line with no recording shows as text.
- `test/play.py SLUG 6` has robots play it on six screens, with six amounts of brain. `node test/db.mjs` first if the questions changed.
- `gen_socks.py` makes the sock puzzles and proves each has one answer.

## The leaderboard
- `js/board.js` (points, names, the strip on a game's end screen), `js/leaderboard.js` (the page), `server/worker.js` (counts everything). The words in `TITLES` and `BGS` in `js/board.js` go with the numbers in the same places in `server/worker.js`: only ever add to the end of both.
- Points are 10 a star, 20 a star on Today's, 50 a goal, best go on each round each week. Never let a pass buy points, never add prizes, chance or made-up players, and never let people type a name: many players are children.
- A new game on the quiz engine is on the board by itself once it's in `catalog.json`. The server reads `games.json` every hour.
- Characters: `img/pals/pals.json` has the order they're won in. Add new ones to the end of `stars`, or `club` for the members' ones (one a week, 52 so far, so add more before December 2027).
- The vote: change `VOTE` in `server/worker.js` (a new round name and the choices), then deploy.
- Tests: `server/tests/board.mjs` (rules), `board_srv.mjs` with `board_ui.py` (the pages). Paths at the top of each need setting for your machine.

- It's on: the server was deployed on 29 December 2026. To hide it again, set `site.board` in `catalog.json` to `false` and build.

## Volt Voice (voice/)
Our own voice-over generator, running in the browser: `voice/index.html`, engine `volt-voice.js`, voices in `voices.bin`, model in `voice/model/` (Kokoro-82M, Apache-2.0, our 8-bit copy with full sums; the usual 8-bit copy goes silent on about a third of lines, so don't swap it in). The Volt Voice skill downloads the model from here, so don't move or rename those files.

**He must never stick in the middle of a word.** Until 29 December 2026 both recorders (`voice/volt-voice.js` and `tools/hosts/voltvoice.py`) put pauses in the quietest spots they could find, and some were inside words. The model now reports how long it holds each sound, and pauses go only at the full stop or comma itself. Never go back to looking for quiet spots, never stretch or cut a finished line, and record again anything those two made before that date. The command-line version is in `tools/volt-voice` (`cp -r tools/volt-voice ~/volt-voice && cp -r voice/{volt-voice.js,words.js,words.json,vocab.json,voices.json,voices.bin,air.onnx,g2p} ~/volt-voice/engine/`, then `node setup.mjs --ears`).

## If you take a game off the site, or change the price
Run `python3 -I tools/check_posts.py`. Blog posts, Medium stories and pins point at games. `tools/BLOG-UPKEEP.md` says how to fix them.

## Games made with Feather (Sunny Side, Bone Idle)
- Finished files are in `play/SLUG/`; the pages `sunny-side.html` and `bone-idle.html` are made by hand from them. The source, the painter and the tools are on the branch `feather-engine`, folder `tools/feather`. Change them there, bundle, then copy here.
- They run with no graphics card, and so do all the 3D quizzes (measured 29 December 2026, 51 to 60 pictures a second on a 2-core computer). `site.nogpu` in `catalog.json` turns off the old "3D is switched off" warning. Turn it back on only if a game that really needs a graphics card is added.
- `GSPass` calls `onHold` every few seconds just to save, and again when the free minute ends. A game must only stop when `GSPass.held` is true. `pass()` in `feather.js` does this.
- `python3 tools/factory/thirty_pages.py URL SLUG` is their 30-player gate.

## The game builder (live since 29 December 2026, on the owner's word)
Pages: feed, game-builder, simulation-builder, players, play, improve, plans, desk (in `tools/pages/`). `make/` holds the finished code and pictures; its source is not in this public repository, so never edit `make/app.js` or `make/game.js` by hand. `css/shell.css` is made from `css/site.css`. Members' games are kept by `server/worker.js` (names starting mk and pg). The owner checks every shared game on `desk.html`. The $30 Game Builder plan says "Opening soon" until the owner approves it on Gumroad: then its product id goes in `PRODUCTS` and `BUILDER`, and `builder_url` in the page settings.

## Our house style: every game we make from now on (the owner's rule, 30 December 2026)
Every new game we make ourselves is in the style of the games in `catalog.json` "ours" (The Forgetful Ghost, Picky Eater, Sunday League and the rest), whatever kind of game it is:
- Real 3D places with soft light, rounded shapes and shiny toy-like materials (`tools/factory/core/three/gloss3d.js`), bright colours, round animals and creatures with faces.
- There are two sides to it, and both are ours. **Animal stories** (What They Meant, Picky Eater): small 3D places with a joke and a job to do. **Blob races** (Blob Gauntlet, `tools/factory/blob`): crowds of our own jelly blobs, sky-high bouncy courses, bumpers, spinners and hammers, last ones home get popped. A new game can be either, or mix them. Blobs keep our own shapes, faces and names, never anybody else's.
- A small funny story, plain words, one clear goal. Volt shows how to play out loud and reacts at the end (`tools/factory/core/host.js`). His lines are recorded with `tools/volt-voice` into `snd/host/`; a line that isn't recorded is shown, never read by a robot voice.
- Built on `tools/factory/core/kit.js`, tested with `core/test30.py`, played on phone, tablet and computer.
- Add its slug to "ours" in `catalog.json`. That puts it on `our-games.html`, which is only for these. Quizzes and other games stay on `games.html`. Subscribers' games stay on `players.html`. Never mix the three.
- Older games with their own engine (Near Miss, Moon Hop, Blob Gauntlet's cousins) get Volt, confetti and leaderboard points from `engine/ours.js` (source `tools/factory/core/ours.js`), loaded in the page head.

## Jumping games must be fair (owner's rule, 30 Dec 2026)
- A jump lands on the platform the player pushes towards. Edges hold the player for half a second. Landing stops the slide. Letting go stops you. This lives in `tools/factory/src/phys.js` (`aim`, `edge`, `pick`).
- Before any change to it goes live: `casual.mjs` (a clumsy new player, by numbers) must stay under 0.3 falls in 10 jumps, and `jump_test.py` (real page, only W and Space) must show no falls.
- Every engine draws between beats with `tools/factory/core/smooth.js`, so nothing trembles.
- Menus show at most five small buttons plus More. Every window has a × that works.
