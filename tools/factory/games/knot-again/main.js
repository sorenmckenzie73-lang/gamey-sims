// KNOT AGAIN. The rules are "Untangle" from Simon Tatham's Portable Puzzle Collection (MIT). The table, levels and words are ours.
import{puzzle}from'../_puzzle/puz.js';import L from'./levels.json';
puzzle({slug:'knot-again',...{
 "engine": "Untangle",
 "name": "Knot Again",
 "hook": "Move the dots until no lines cross.",
 "material": "chalk",
 "ink": [
  "#ffe27a",
  "#24443c"
 ],
 "paper": "#fff3d6",
 "pre": [
  "6",
  "9",
  "13",
  "18",
  "24",
  "30"
 ],
 "ch": [
  "Shoelace",
  "Headphones",
  "Garden hose",
  "Fishing net",
  "Spaghetti",
  "The box of cables"
 ],
 "how": [
  "Drag a dot and its lines come with it.",
  "Keep going until no two lines cross.",
  "Start with the dots that have the most lines, and give them room."
 ],
 "act": "Move a dot",
 "hand": 1,
 "won": "Not a knot left"
},...L});
