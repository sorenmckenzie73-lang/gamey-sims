---
name: game-types
description: Says how to build every kind of browser game with this company - which engine view, rules kit, controls and free examples to use, and what players of that kind want. Use when the owner names a type of game (RPG, tower defence, life sim, roguelike, tycoon, card, racing, horror, idle, visual novel) or asks what can be made.
---

# Every kind of game

Views: **Town** `town.js` (painted world from above), **First person** `fp.js`, **Yard** `examples/no-refunds` (real 3D boxes and physics from above), **Flat** `feather.js` alone.
Kits: `feel` controls, `jolt` 3D physics, `phys` flat physics, `nav` finding the way, `fx` effects, `rpg`, `turns`, `sim`, `remix` sliders and a share link, `more/rl` dungeons and seeing, `more/story` branching stories, `more/minds` flocks and behaviours, `more/chess`.
Learn from: `gd:` is a folder in github.com/GDevelopApp/GDevelop-examples (MIT unless a folder says otherwise), `kenney:` is a starter kit at github.com/KenneyNL (MIT code, CC0 art). Read them for how things work. Check each folder's own licence before using its pictures or sounds.

| Type | View | Kits | Learn from | What makes it good |
|---|---|---|---|---|
| Open world, sandbox | Town | feel, nav, fx | gd:starting-3d-grand-theft-auto | Small and busy beats big and empty. Something to do every 10 seconds |
| Role-playing | Town or First person | rpg, nav, story | gd:top-down-rpg, gd:turn-based-fighting | Quick first levels, gear you can see, quests with a joke in them |
| Online-style role-playing | Town | rpg guilds | | Guilds and castles run by computer players, and it says so |
| Turn-based strategy | Flat or Yard | turns | gd:tactical-game-grid-movement | No hidden luck: show the damage first. Undo. Under 10 minutes |
| Economy, tycoon | Flat or Town | sim shop | kenney:City-Builder | Every purchase changes something you can see |
| Football manager, league | Flat | sim league | | Made-up clubs. One hard choice a week |
| Life sim | Town | sim town | gd:starting-3d-life-sim | People remember you. Going away is never punished |
| City builder | Town or Yard | sim | gd:tile-based-city-builder, kenney:City-Builder | Placing things feels good before any numbers |
| Farming | Town | sim, rpg bag | gd:starting-top-down-farming | One more day |
| Platformer | Flat | feel jumper | gd:platformer, kenney:3D-Platformer | The jump |
| Shooter | First person or Flat | feel, nav, fx | kenney:FPS, gd:starting-twin-stick-shooter | Clear sound for a hit. Cartoon, no blood |
| Survivor waves | Flat or Yard | nav, fx | gd:starting-vampire-survivor | Three choices every level |
| Racing | Town or Flat | feel car | kenney:Racing, gd:car-physics | Rivals stay close but never cheat past you |
| Demolition, stacking | Yard | jolt, fx | gd:cannon-ball-with-physics | Chains: one thing sets off the next |
| Marble, pinball, plinko | Flat | phys | gd:plinko, gd:rope-physics | Sound rises with speed |
| Roguelike, dungeon | Flat or First person | more/rl, rpg | gd:dungeon-generator | You always learn why you lost |
| Survival, crafting | Town | rpg bag, nav | gd:starting-top-down-survival-crafting | The first night |
| Horror, hiding | First person | nav, more/minds | gd:starting-first-person-horror | Sound first. Startles, never gore |
| Stealth | Town | nav | gd:raycast-debug-view | Show what they can see |
| Tower defence | Yard or Town | nav, fx | gd:tower-defense-war | Let people speed it up |
| Real-time strategy | Yard | nav, sim | gd:starting-3d-rts-unit-selection | Units obey at once |
| Cards, solitaire | Flat | turns ideas | gd:card-system, gd:klondike-solitaire | Cards feel heavy and quick |
| Match, blocks | Flat | feel impact | kenney:Match-3 | Big moments after small moves |
| Word, quiz | the site's quiz engine | | gd:starting-quiz | True answers, checked |
| Rhythm | Flat | | gd:rhythm | Judge by the sound clock, never the picture clock |
| Idle, clicker | Flat | sim shop | gd:starting-clicker | Numbers earned while away, with a cap |
| Story, visual novel, detective | Flat | more/story | gd:dialogue-tree-with-yarn | Choices come back later |
| Puzzle, sokoban | Flat | | gd:sokoban | Undo for ever. Solved by code first |
| Sports | Yard or Flat | jolt or phys | gd:babyfoot-3d, gd:starting-air-hockey | Easy to play, hard to aim |
| Party, two players | Flat | | gd:platformer-with-gamepads | One keyboard, no reading |
| Pets | Town or Flat | sim | gd:starting-virtual-pet | They never die |
| Flying, space | Flat | feel | gd:starting-3d-flight-sim | Forgive the landing |
| Retro | Flat | feel | gd:asteroids, gd:tetris-demo | The old feeling, our own rules, names and art |

Mix two: pick one row for what your hands do and another for why you carry on.

## Freeware isn't free to sell
Use MIT, Apache, BSD, zlib and CC0. CC-BY needs a credit on the page. No licence means no. GPL, NC and ND: read only. Changing the art doesn't clear a brand name or a known character. Keep a copy of each licence with the game.

## Learned from the big make-your-own-game sites
Start from something that already works, not a blank page. Every game gets its own editor (`kit/remix.js`): sliders made for that game, and a link that holds your version. A changed game never touches the normal scores. Play first, sign up never.

## Not possible here, say so
Playing live with real strangers needs a paid server and somebody to look after it. Photo-real worlds need a graphics card. Everything else in the table can be made.
