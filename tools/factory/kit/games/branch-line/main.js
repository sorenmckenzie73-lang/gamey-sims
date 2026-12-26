// BRANCH LINE. The rules are "Tracks" from Simon Tatham's Portable Puzzle Collection (MIT). The table, levels and words are ours.
import{puzzle}from'../_puzzle/puz.js';import L from'./levels.json';
puzzle({slug:'branch-line',...{
 "engine": "Tracks",
 "name": "Branch Line",
 "hook": "Lay one railway from A to B.",
 "material": "road",
 "ink": [
  "#ffd23f",
  "#2a2018"
 ],
 "paper": "#d8c79a",
 "pre": [
  "6x6de",
  "8x8de",
  "8x8dt",
  "8x10de",
  "8x10dt",
  "10x12dt"
 ],
 "ch": [
  "Siding",
  "Village halt",
  "Market town",
  "Junction",
  "Mountain pass",
  "Main line"
 ],
 "how": [
  "Start at A and drag. The track follows your finger all the way to B.",
  "Drag back over it to take it up, or tap a rail to lift it.",
  "The numbers count the squares with track in that row or column.",
  "It’s one line all the way: no crossings, no branches, no loose bits."
 ],
 "mark": "No track",
 "act": "Lay track",
 "won": "The line is open"
},...L});
