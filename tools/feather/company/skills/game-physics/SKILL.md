---
name: game-physics
description: Adds real physics to browser games: falling, stacking, bouncing, ropes, springs, wheels, marbles, ragdolls, drifting, jumping. Use for "add physics", "make it bounce", "realistic crash", "things fall through the floor", or any game with piles, joints or toppling objects.
---

# Game physics

Pick the smallest thing that works:

| Need | Use | Cost on a plain processor (measured 29 Dec 2026, 2-core test computer) |
|---|---|---|
| Cars from above, people, doors | The rules already in `town.js` | almost nothing |
| Up to about 100 falling or jointed things | planck 1.4 (MIT) | 0.02 ms a step |
| Hundreds, or anything important | Rapier 2D through `engine/phys.js` (Apache-2.0) | 600 things 1.5 ms, 1,500 things 4 ms |
| Real 3D: stacks, crashes, blasts | Jolt through `engine/kit/jolt.js` (MIT) | 100 things under 0.1 ms, 600 things 8 ms, 1,500 things 25 ms. Keep it under about 400 |
| Finding the way round things | Recast through `engine/kit/nav.js` (MIT) | a crowd of 150 in 0.5 ms, 300 in 1.2 ms |
| Not for piles | planck past 600 (6 ms, 63 ms at 1,500), matter-js (20 ms at 1,500) | |

Jolt, Recast and the extras: `bash engine/kit/build.sh`. Call `end()` when a level is over.

Get Rapier: `npm i @dimforge/rapier2d-compat`, then `npx esbuild node_modules/@dimforge/rapier2d-compat/dist/rapier.mjs --bundle --minify --format=esm --outfile=rapier.js`. It's about 3.4 MB, so load it only in games that need it, after the first screen shows.

`phys.js`: `add({x,y,w,h|r|pts,still,bounce,grip,weight,fast})`, `hinge`, `rope`, `spring`, `push`, `speed`, `step()`, and `at(thing,k)` for where to draw it.

Rules
- 1 unit is about a metre. Keep things between 0.1 and 10 units, or piles wobble.
- One `step()` per clock tick, always 1/60. Draw with `at(t,k)`.
- Small fast things get `fast:true`, or they go through thin walls.
- Heaviest over lightest no more than about 10 to 1 in a stack or chain.
- Move platforms with `moved:true`, never by setting positions.
- Never fight the solver: push things, don't place them.
- Jumping feels fair with 0.1 s of grace after leaving a ledge and 0.1 s of memory for an early press. Fall faster than you rise.
- Test: drop 40 boxes for 10 seconds. None through the floor, none still moving. Fire a small ball at a thin wall at top speed. It must stop.
