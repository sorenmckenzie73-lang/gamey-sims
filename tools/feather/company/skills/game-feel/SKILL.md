---
name: game-feel
description: Makes a browser game's controls and camera feel good and its hits feel solid. Use for "the controls feel bad", "the jump is floaty", "make it juicier", "the camera is annoying", "driving feels slippery", or when starting any action game.
---

# How a game feels

Import from `kit/feel.js`: `jumper`, `walker`, `car`, `camera`, `impact`, `fair`. Rules run on the 60-a-second clock. Tested the same at 30, 60 and 144.

| Kind | Start here | Learned from |
|---|---|---|
| Side-on jumping | 2.6 units high, 0.36 s up, 0.28 s down, 0.10 s grace after a ledge, 0.12 s memory for an early press, let go early to jump lower | What good platform games share |
| Walking, seen from above or behind | reach full speed at a rate of 10 a second, turn at 10 a second | Kenney 3D Platformer kit (MIT) |
| First person | speed 5, gravity 20, jump 8, look settles at 25 a second, gun kicks back 0.25 and settles at 10 a second | Kenney FPS kit (MIT) |
| Driving | steering grows with speed up to a point, brake about 2 times stronger than gas, body leans into turns, camera pulls back when fast | Kenney Racing kit (MIT) |
| Camera | follows at 4 a second, looks ahead the way you're going, pulls back slowly at speed | same kits |
| Building on squares | cursor snaps to the square but slides there quickly | Kenney City Builder kit (MIT) |

## Every action answers three ways
A sound, something to see, and a small movement. Squash on landing (wide and flat), stretch on jumping (tall and thin), back to normal in about a fifth of a second.

## Hits
`impact()`: add(.3) for a knock, add(.8) for a bang, stop(.06) to hold the picture. Shake grows with the square, so small knocks stay small. It turns itself off for people who ask for less motion.

## Being fair without saying so
Hit boxes a little smaller than the picture for danger, a little bigger for prizes. `fair()` eases off after losses and tightens after wins. Three tries on the same spot: offer to skip or make it easier.

## First minute
Playing within 10 seconds. One control at a time, taught by needing it. A win inside 30 seconds.

## What players say they hate
Losing progress, menus before playing, controls that can't be changed, unskippable talking, being beaten by the camera, adverts pretending to be buttons, waiting.
