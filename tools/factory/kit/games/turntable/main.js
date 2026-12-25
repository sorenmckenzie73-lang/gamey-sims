// TURNTABLE. The rules are "Twiddle" from Simon Tatham's Portable Puzzle Collection (MIT). The table, levels and words are ours.
import{puzzle}from'../_puzzle/puz.js';import L from'./levels.json';
puzzle({slug:'turntable',...{
 "engine": "Twiddle",
 "name": "Turntable",
 "hook": "Turn the blocks until it all lines up.",
 "material": "stone",
 "ink": [
  "#ffb84a",
  "#3a1c10"
 ],
 "paper": "#f0dcb4",
 "pre": [
  "3x3n2r",
  "3x3n2",
  "4x4n2",
  "3x3n2o",
  "4x4n3",
  "5x5n3"
 ],
 "ch": [
  "Rows only",
  "Three by three",
  "Four by four",
  "Right way up",
  "Big turns",
  "The full table"
 ],
 "how": [
  "Tap the middle of a block to turn it. The mouse’s right button turns it the other way.",
  "Put the numbers in order, left to right and top to bottom.",
  "Where tiles have an arrow, the arrow has to point up too. In the first chapter each row just needs its own number all the way along."
 ],
 "mark": "Other way",
 "act": "Turn",
 "won": "Lined up"
},...L});
