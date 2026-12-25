// CAMP RULES. The rules are "Tents" from Simon Tatham's Portable Puzzle Collection (MIT). The table, levels and words are ours.
import{puzzle}from'../_puzzle/puz.js';import L from'./levels.json';
puzzle({slug:'camp-rules',...{
 "engine": "Tents",
 "name": "Camp Rules",
 "hook": "Every tree gets a tent. Tents hate neighbours.",
 "material": "farm",
 "ink": [
  "#c8f28a",
  "#2a4a1e"
 ],
 "paper": "#a7cf6e",
 "pre": [
  "6x6de",
  "8x8de",
  "8x8dt",
  "10x10de",
  "10x10dt",
  "12x12dt"
 ],
 "ch": [
  "One night",
  "Weekend",
  "Scout camp",
  "Bank holiday",
  "Festival",
  "High summer"
 ],
 "how": [
  "Tap a square to pitch a tent. Every tree gets its own, right beside it.",
  "Two tents never touch, not even at the corners.",
  "The numbers count the tents in that row or column."
 ],
 "mark": "Just grass",
 "act": "Pitch a tent",
 "won": "Everyone’s settled"
},...L});
