// SLIPPERY BUSINESS. The rules are "Inertia" from Simon Tatham's Portable Puzzle Collection (MIT). The table, levels and words are ours.
import{puzzle}from'../_puzzle/puz.js';import{finish}from'./finish.js';import L from'./levels.json';
puzzle({slug:'slippery-business',...{
 "engine": "Inertia",
 "name": "Slippery Business",
 "hook": "Get every gem. You can’t stop when you like.",
 "material": "ice",
 "ink": [
  "#fff27a",
  "#24507a"
 ],
 "paper": "#dff2fb",
 "pre": [
  "6x6",
  "8x8",
  "9x10",
  "10x12",
  "11x13",
  "12x15"
 ],
 "ch": [
  "Puddle",
  "Pond",
  "Rink",
  "Lake",
  "Glacier",
  "The far north"
 ],
 "how": [
  "Tap beside the ball to push it that way. Corners count too, so there are eight ways to go.",
  "You slide until you hit a wall or land on a ring.",
  "Pick up every gem. If you slide into a mine, you can take it back."
 ],
 "act": "Push",
 "won": "Every gem home",
 "lost": [
  "Straight into a mine",
  "Take that slide back and try another way, or start again."
 ]
},...L,status:t=>{const m=/Gems: (\d+)/.exec(t);return m?`${m[1]} gems left`:''},finish});
