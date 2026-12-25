// robot only: start clean, ask the engine for its route, then take it one real move at a time
let was=1e9;export function finish(q){if(q.bot<was||q.bot%1800<6){q.E._g_restart();q.g('g_solve','string');}was=q.bot;q.key(0,0,q.SEL+1);}
