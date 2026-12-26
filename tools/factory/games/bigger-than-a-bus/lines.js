// What Volt says. Short, because there's a clock going.
const P=(r,a)=>a[Math.floor(r*a.length)%a.length];
export const SAY={
 open:(r,S)=>S.def.lives?'Three wrong and you’re out. Off we go.':P(r,['Good evening! Put things in order, and don’t get greedy.','Hello! Smallest on the left. That’s nearly all there is to it.','Welcome in. The Goose has been measuring things all day.']),
 line:(r,S,q,t)=>P(r,[`${q.name} We’ll start with ${low(t.n)}.`,`${q.ask}. Here’s ${low(t.n)}.`]),
 last:(r,S,q,t)=>`Last line, and it’s double points. ${q.name}`,
 ask:(r,t)=>P(r,[`${t.n}. Where does that go?`,`Here comes ${low(t.n)}.`,`Now, ${low(t.n)}.`]),
 lock:r=>P(r,['Everybody’s in.','Let’s have a look.','Hands off.']),time:()=>'That’s time!',
 good:r=>P(r,['Right!','That’s it.','Yes, just there.']),bad:r=>P(r,['No, over there.','Not quite.','Ooh, no.']),none:r=>P(r,['Nobody got it!','Every one of you’s wrong.']),
 choose:(r,S)=>P(r,['Bank it, or one more?','Is that enough for you?','Stop there, or carry on?']),
 kept:r=>P(r,['They’re still in!','Brave.','On we go.']),bank:(r,L)=>L.length>1?`${and(L)} have had enough.`:`${L[0]}’s had enough.`,
 full:r=>'They filled the line! That’s a hundred more.',sum:r=>P(r,['Here’s how that leaves it.','Let’s see the scores.']),
 win:r=>P(r,['You win! I knew you’d got it in you.','That’s yours. The Goose wants a recount.']),lose:(r,n)=>P(r,[`${n} wins. You nearly had it.`,`It’s ${n.replace('The ','the ')}’s night. Come back tomorrow.`]),end:(r,S)=>`That’s three. You got ${S.ok}.`};
export const HONK={sure:['It’s obvious.','I’ve been on one.','I used to have one of those.','My uncle measured it.','Easy.'],out:['The ruler’s wrong.','It was bigger when I saw it.','That’s cheating.','I was looking at Olive’s.'],stay:['One more!','I’m not stopping now.','I never stop.'],bank:['I’ll take that, thanks.','That’ll buy a lot of bread.']};
export const pick=P,low=t=>/^(A|An|The|Your|Somebody|All|As|You|Hearts|Strings|Legs|Dots|Teeth|Cards|Squares|Keys|Hours|Bones|Days|Minutes|Steps|Seconds|Rivets|Liquid|Matches|Sound|Light|Lead|People|Gold)\b/.test(t)?t[0].toLowerCase()+t.slice(1):t;
const and=L=>L.length<2?L.join(''):L.slice(0,-1).join(', ')+' and '+L[L.length-1];
