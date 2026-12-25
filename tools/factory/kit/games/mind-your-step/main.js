// MIND YOUR STEP. The rules are "Mines" from Simon Tatham's Portable Puzzle Collection (MIT). The table, levels and words are ours.
import{puzzle}from'../_puzzle/puz.js';import L from'./levels.json';
puzzle({slug:'mind-your-step',...{
 "engine": "Mines",
 "name": "Mind Your Step",
 "hook": "Clear the field. No guessing needed.",
 "material": "farm",
 "ink": [
  "#ffb84a",
  "#3a2410"
 ],
 "paper": "#cfc7a0",
 "pre": [
  "7x7n6",
  "9x9n10",
  "9x12n16",
  "10x14n24",
  "12x14n32",
  "12x16n40"
 ],
 "ch": [
  "Allotment",
  "Back garden",
  "Orchard",
  "Meadow",
  "Hillside",
  "No man’s land"
 ],
 "how": [
  "Tap a square to dig. The number says how many mines touch it.",
  "Flag the ones you’re sure about. Tap a number with all its flags down to clear the rest around it.",
  "Careful thinking always gets you through. If you do step on one, take it back."
 ],
 "mark": "Flag",
 "act": "Dig",
 "won": "All clear",
 "lost": [
  "Boom",
  "You found one the hard way. Take that step back, or start the field again."
 ]
},...L,status:t=>{const m=/Marked: (\d+) \/ (\d+)/.exec(t);return m?`${m[2]-m[1]} to find`:''}});
