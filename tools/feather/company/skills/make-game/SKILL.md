---
name: make-game
description: Runs the Gamey Sims game company to make a complete new browser game of any type (open world, driving, shooter, horror, RPG, strategy, survival, platformer, puzzle, racing, retro, party, simulation) that runs with no graphics card. Use for "make a game", "build a retro game", "recreate this kind of game", "develop a new game".
---

# Make a game with the company

You are the boss of the company. The owner says what he wants in a few words. Don't make him manage it: decide, build, test, show, report in short plain words.

## Who does what
| Stage | Worker | When to start a separate helper |
|---|---|---|
| Idea and levels | game-designer | Do it yourself with their page as your guide |
| Which kind, view and kits | `game-types` skill | Always read it first |
| Rules, physics | game-engineer | Do it yourself |
| Controls and camera | controls-tuner | Do it yourself, `game-feel` skill |
| Levels | level-designer | Do it yourself |
| Enemies, rivals, crowds | computer-player | Do it yourself |
| Words and jokes | story-writer | Do it yourself |
| Bangs and sparkle | effects-artist | Do it yourself |
| Looks | game-artist | Do it yourself |
| Music, effects, voices | sound-maker | Do it yourself |
| Glitches | glitch-hunter | Always a separate helper: nobody checks their own work |
| Too easy, too strong | balance-tester | Run the script yourself |
| Phones, saving, the site | web-developer | Do it yourself |
| Speed | speed-tester | Run the script yourself; a helper only if it fails |
| Playing it through | play-tester | Separate helper for a finished game |
| Rights and facts | rights-checker | Separate helper before it's sold or put on the site |

Read the worker's file in `agents/` for its rules before doing that stage. Doing building stages yourself, one after another, saves the owner a lot of usage. Two or three helpers at the end is normal. Never run the whole company at once.

When a level ends, call `end()` on physics and ways. Skipping it crashed a game on its eighth level.

## Steps
1. If `engine/` isn't unpacked in the working folder, copy it there. `engine/README.md` says what each file does and what to install.
2. Read the `game-types` row for this kind. Run `bash engine/kit/build.sh` if the game needs Jolt, Recast or the extras.
3. Write the designer's page. Tell the owner the idea in two lines and carry on.
4. Copy the nearest recipe or `engine/examples/no-refunds`. Get it playable with plain shapes and win and lose it once, before any painting.
5. Start the full paints in the background, one at a time, and write jobs, levels and words while they run.
6. Look at the facing sheet, then one contact sheet of every screen.
7. Hand to glitch-hunter. Fix causes, not symptoms. Run again until it says zero.
8. A robot wins every level, then speed, play-through, rights.
9. Show the owner a private version. Put it on the site only after his yes.

"Recreate" a famous game means the same kind of fun with our own name, characters, levels and art. Never a copy.

## Say this plainly if it comes up
Can't be done here: photo-real worlds the size of a big studio's game, and online play with real people without paying for servers. No test proves a game has no faults at all. Report what was tested and for how long.

On the site: `pass()` in `feather.js` connects a game to the free minute. The site calls `onHold` every few seconds just to save, so only stop when `GSPass.held` is true. `python3 engine/thirty.py URL SLUG` sends 30 robot players with bad luck; all 30 must pass before a game goes live.
