// ISLAND HOPPER. The rules are "Bridges" from Simon Tatham's Portable Puzzle Collection (MIT). The table, levels and words are ours.
import{puzzle}from'../_puzzle/puz.js';import L from'./levels.json';
puzzle({slug:'island-hopper',...{
 "engine": "Bridges",
 "name": "Island Hopper",
 "hook": "Build the bridges. Reach every island.",
 "material": "wood",
 "ink": [
  "#9fe8ff",
  "#16324a"
 ],
 "paper": "#a9dced",
 "pre": [
  "5x5i30e10m2d0",
  "7x7i30e10m2d0",
  "7x7i30e10m2d1",
  "8x10i30e10m2d0",
  "8x10i30e10m2d1",
  "10x12i30e10m2d2"
 ],
 "ch": [
  "Pond",
  "Lagoon",
  "Reef",
  "Bay",
  "Channel",
  "Open sea"
 ],
 "how": [
  "Drag from one island to the next to build a bridge. Do it again for a second one.",
  "The number tells you how many bridges touch that island. Tap a finished island to lock it.",
  "Bridges run straight and never cross. You must be able to walk from any island to any other."
 ],
 "act": "Build a bridge",
 "won": "All joined up"
},...L});
