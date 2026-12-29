---
name: fix-game
description: Finds and fixes glitches and lag in a browser game, such as things moving backwards, passing through each other, shaking, disappearing, getting stuck, freezing or stuttering. Use for "fix the glitches", "the game is lagging", "cars are moving backwards", "something looks wrong in the game".
---

# Fix a game

1. Believe the owner. If he saw it, it's there. See it yourself before changing anything.
2. Give the game eyes: `window.probe()` returns everything that moves (`id, kind, x, y, a` for facing, `ai`, `you`, `pushed`, `len`), `window.solidAt(x,y)` says what's solid. `engine/town.js` and `engine/fp.js` show how.
3. Run `glitch.py` on the untouched game and keep the numbers.
4. Match the finding to its cause:

| It says or you see | Usual cause | Fix |
|---|---|---|
| Moves backwards, script says fine | The model was painted facing the other way | Make a facing sheet, turn the pictures round |
| Moves backwards, script agrees | Position and angle set apart, or being pushed | Turn first, then move the way it faces |
| Jumps | Swapped or moved while on camera | Only out of sight |
| Snaps round | Angle set in one go | Limit turning speed |
| Shakes | Two rules undoing each other every picture | Make decisions stick; refuse the move, don't push back |
| Through walls | Tested after moving, or path runs through an object | Test first; move the path |
| Overlaps | Two both thought it was free | Book it first |
| Frozen | Everybody's waiting for somebody | A time limit on every wait |
| Slow pictures | Live 3D, blur, big see-through layers, new objects each picture | Paint it beforehand, or see the speed-tester's list |

5. Fix one cause at a time and run again: left alone, in an awkward spot, played wildly, hardest level. Fixing one often uncovers the next.
6. Finish with a glitch-hunter who didn't do the fixing. Report before and after numbers, and what wasn't tested.
