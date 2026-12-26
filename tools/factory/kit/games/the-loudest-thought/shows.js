// 28 shows, four to a chapter. need: seconds of light before it's finished. n noise, u useful, kn things you know, f what everybody's thinking
import{rng}from'./sim.js';
export const CH=['One light','Don’t push','The quiet one','You know that already','Somebody’s talking to you','Everybody’s looking','Opening night'];
export const INTRO=['','You can shove one off the stage. Tap it. It goes, but it often comes back, and it’s usually in a hat.','Some of them are any use. They don’t shout. Put the light on one, and write it down.','Look at the note at the top. That’s what you know. If a thought’s asking about that, you’ve already answered it.','He’s telling you something. Keep the light on whoever’s talking, and it’ll keep changing.','They say everybody’s looking at you. You could put the house lights up and have a look.','That’s everything, and it’s a full house.'];
const S=(name,prop,after,l)=>({name,prop,after,back:.8,...(prop!==4&&!l.walk&&l.seed>1?{walk:1.25,wa:prop?1:.75}:{}),...l});
export const SH=[
S('A cake',0,'It’s a good cake. You didn’t notice them leave, did you?',{seed:1,need:20,n:3,v:1.2,pull:2.6,mx:1}),
S('A bigger cake',0,'They all wandered off. Nobody made them.',{seed:2,need:26,n:4,v:1.4,pull:3.2,mx:2}),
S('Cake for ten',0,'Ten slices, and one for you.',{seed:3,need:30,n:6,v:1.5,pull:3.6,mx:2}),
S('The wedding cake',0,'It’s leaning. It’s meant to lean.',{seed:4,need:34,n:8,v:1.6,pull:4,mx:3}),
S('A tower of cups',1,'It’s a very tall tower. Don’t breathe on it.',{seed:5,need:28,n:5,v:1.8,pull:4,mx:2}),
S('The good china',1,'Nobody tell your aunt.',{seed:6,need:32,n:6,v:1.9,pull:4.2,mx:3}),
S('Saucers as well',1,'That one came back three times. You can see why he’s tired.',{seed:7,need:34,n:8,v:1.9,pull:4.4,mx:3}),
S('With a teapot on top',1,'You left them alone, and they left you alone.',{seed:8,need:38,n:9,v:2,pull:4.6,mx:3}),
S('A picture of the sea',2,'It’s a good sea. And the bath didn’t flood.',{seed:9,need:28,n:4,u:1,v:1.6,pull:4,mx:2}),
S('A picture of the cat',2,'She wouldn’t sit still. You did.',{seed:10,need:32,n:5,u:2,v:1.7,pull:4.2,mx:3}),
S('A picture of a pie',2,'You’ve got two jobs written down, so you don’t have to hold them any more.',{seed:11,need:34,n:6,u:2,v:1.8,pull:4.4,mx:3}),
S('A picture of everybody',2,'The quiet ones were right, both times.',{seed:12,need:38,n:7,u:3,v:1.9,pull:4.6,mx:3}),
S('A long scarf',3,'You knew. You knew the whole time.',{seed:13,need:30,n:3,u:1,kn:1,v:1.7,pull:4.2,mx:3}),
S('A longer scarf',3,'It goes round twice.',{seed:14,need:34,n:3,u:2,kn:1,v:1.8,pull:4.4,mx:3}),
S('A scarf for a giraffe',3,'He’s delighted. He’s been cold since 1998.',{seed:15,need:36,n:3,u:2,kn:2,v:1.8,pull:4.6,mx:3}),
S('Who’s it for?',3,'It’s for you. It’s always been for you.',{seed:16,need:40,n:4,u:2,kn:2,v:1.9,pull:4.8,mx:3}),
S('Tea with Bram',4,'He was only telling you about his shed. He’s glad you listened.',{seed:17,need:30,n:4,two:1,v:1.6,pull:4,mx:2}),
S('Bram’s holiday',4,'It rained. He loved it.',{seed:18,need:34,n:4,u:1,two:1,v:1.7,pull:4.2,mx:2}),
S('Bram’s got news',4,'He’s getting a dog. You heard every word.',{seed:19,need:36,n:5,u:1,kn:1,two:1,v:1.8,pull:4.4,mx:3}),
S('A long story',4,'It had nine cousins in it, and you kept up.',{seed:20,need:42,n:6,u:2,two:1,v:1.9,pull:4.6,mx:3}),
S('A little speech',5,'They were eating crisps.',{seed:21,need:30,n:2,f:3,v:1.9,pull:4.2,mx:3}),
S('A longer speech',5,'One of them was asleep, and he said it was the best one yet.',{seed:22,need:34,n:3,f:3,u:1,v:2,pull:4.4,mx:3}),
S('A speech with jokes',5,'They laughed at the wrong bit. It was still laughing.',{seed:23,need:36,n:3,f:4,u:1,kn:1,v:2,pull:4.6,mx:3}),
S('Questions at the end',5,'Nobody had any. They wanted their tea.',{seed:24,need:40,n:4,f:5,u:2,v:2.1,pull:4.8,mx:3}),
S('Second row, on the left',6,'Somebody in the second row’s humming it.',{seed:25,need:36,n:4,f:2,u:2,walk:1,v:1.9,pull:4.4,mx:3}),
S('The matinee',6,'Twice in one day. You’ll sleep.',{seed:26,need:38,n:4,f:2,u:2,kn:1,walk:1,v:2,pull:4.6,mx:3}),
S('Full house',6,'They’ve sold out of crisps.',{seed:27,need:42,n:5,f:3,u:2,kn:1,walk:1.5,v:2,pull:4.8,mx:3}),
S('Opening night',6,'You did the whole thing with all of them on the stage. They’re taking a bow. Let them.',{seed:28,need:50,n:7,f:3,u:3,kn:1,walk:2,v:2.1,pull:5,mx:4})];
{let o=0;for(const l of SH){l.o=o;o+=l.n;}}
export const rnd=(seed,n=0,end=0)=>{const r=rng(seed*13+n*101+5),c=Math.floor(r()*7),k=end?Math.min(1,n/9):.6;return{name:'Tonight',prop:c,seed:seed%99991+n*7+1,need:end?26:36,back:.8,...(c<6&&c!==4?{walk:1.25,wa:1}:{}),n:3+Math.floor(r()*3+k*2),u:1+Math.floor(r()*2),v:1.6+.5*k,pull:3.8+1.4*k,mx:3,...(c===3?{kn:1}:{}),...(c===4?{two:1}:{}),...(c>=5?{f:2}:{}),...(c===6?{walk:1}:{}),after:'That’s tonight’s done. The bear’s having a biscuit.'};};
