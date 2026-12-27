// What Volt says, and what the Goose shouts.
const P=(r,a)=>a[Math.floor(r*a.length)%a.length];export const pick=P;
export const OPEN=['Two floors. One’s lying. Off you go.','Mind your feet, everybody.','I’ll ask, you run.','The foam’s been fluffed. Ready?','Evening, all. Try not to fall in.'];
export const HUSH=['Time’s up…','And stay there…','Nobody move…','Here it comes…'],SAFE=['You’re still up!','Good floor, that.','Well stood.','That’s you through.','Right where you should be.'],FELL=['Down you go!','That’s the one that opens.','Mind the foam.','Oh, bad luck.'],ALL=['Nobody fell! You’re all cleverer than you look.','All of you? Really?'],ONLY=['It’s just you up there!','Everybody else is in the foam!'];
export const SWAP=['They’re swapping!','Look out, they’re moving!','All change!'];
export const HONKTF=[['TRUE! I was there!','It’s true. Trust me.','TRUE! Everybody over here!','True. My uncle told me.'],['FALSE! Obviously!','False. I’d have heard.','FALSE! Follow me!','That’s false. I’m certain.']];
export const HONK=t=>[`${t}! Easy!`,`It’s this one. ${t}!`,`${t}! Everybody over here!`,`I’ve met it. ${t}!`];
export const GLUB=['Honk.','The floor was wrong.','I meant to do that.','Somebody pushed me.','It’s nice in here, actually.'],HA=['Told you.','I’m a genius.','You’re welcome.','Obviously.'];
export const MORE='Next lot, up you come!';
