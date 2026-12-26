// PAINT SPILL. The rules are "Flood" from Simon Tatham's Portable Puzzle Collection (MIT). The table, levels and words are ours.
import{puzzle}from'../_puzzle/puz.js';import{finish}from'./finish.js';import L from'./levels.json';
puzzle({slug:'paint-spill',...{
 "engine": "Flood",
 "name": "Paint Spill",
 "hook": "Flood the floor from one corner.",
 "material": "candy",
 "ink": [
  "#8af0ff",
  "#2a3a6a"
 ],
 "paper": "#fff3d6",
 "pre": [
  "7x7c4m5",
  "9x9c5m5",
  "10x10c6m5",
  "12x12c6m5",
  "12x12c6m2",
  "14x14c6m1"
 ],
 "ch": [
  "Bathroom",
  "Kitchen",
  "Hallway",
  "Classroom",
  "Gym",
  "Whole house"
 ],
 "how": [
  "You start in the top left corner. Tap any colour and your patch turns into it.",
  "Every square of that colour touching your patch joins in.",
  "You have a set number of moves. Look for the colour that opens up the most floor."
 ],
 "act": "Pick a colour",
 "won": "All one colour",
 "lost": [
  "Out of paint",
  "You’ve used every move. Take one back, or start this floor again."
 ]
},...L,status:t=>{const m=/(\d+) \/ (\d+)/.exec(t);return m?`${Math.max(0,m[2]-m[1])} left`:''},finish});
