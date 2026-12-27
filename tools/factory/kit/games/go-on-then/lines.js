// What Volt says, and what the Goose shouts.
const P=(r,a)=>a[Math.floor(r*a.length)%a.length],W=['nothing','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen'];
export const word=n=>W[n]||String(n),pick=P,cap=t=>t[0].toUpperCase()+t.slice(1);
const by=n=>n==='You'?'You':n;
export const SAY={open:(r,S)=>S.def.lives?'Three slips and you’re out. Off we go.':P(r,['Good evening! Say a number. Then mean it.','Hello! It’s easy to say seven. It’s harder to do it.','Welcome in. Eyes on the belt, please.']),
 call:{belt:'Remember what goes past.',order:'Remember them in order. The first one matters most.',stand:'Watch what colour each one’s standing on.',doors:'Doors, please! Remember what’s behind them.'},last:'Last round, and it’s double points.',
 go:r=>P(r,['Here they come!','Start the belt!','Eyes down. No, up.']),shut:r=>P(r,['And that’s the lot.','Stop the belt!','That’s your lot.']),
 ask:(r,n)=>n==='You'?P(r,['How many can you do?','You start. How many?']):`${n} starts. How many?`,
 dare:(r,c,b,n)=>c===null?`${cap(word(n))}. Off you go.`:P(r,[`${c==='You'?'You say':c+' says'}, go on then.`,`“Go on then,” ${c==='You'?'you say':'says '+c}.`]),
 good:(r,n)=>n==='You'?P(r,['You did it!','Every one of them!','You said it, and you did it.']):P(r,[`${n} did it!`,`That’s all of them.`]),bad:(r,n)=>n==='You'?P(r,['Oh, so close.','Not that one.']):P(r,[`${n} went one too far.`,'Oh dear.']),late:()=>'That’s time!',sum:r=>P(r,['Here’s how that leaves it.','Let’s see the scores.']),
 win:r=>P(r,['You win! Not a word of a lie.','That’s yours. The Goose has gone quiet.']),lose:(r,n)=>P(r,[`${n} wins. You nearly had it.`,`It’s ${n.replace('The ','the ')}’s night. Come back tomorrow.`]),end:S=>`That’s three. You did ${S.ok}.`};
export const HONK={bid:n=>[`${cap(word(n))}! Easily.`,`${cap(word(n))}. With my eyes shut.`,`I say ${word(n)}!`,`${cap(word(n))}. I wasn’t even looking.`],out:['The belt was too quick.','Somebody was standing in my way.','I had it a second ago.','That’s not a real thing.'],good:['I told you!','I’m as surprised as you are.'],call:['Go on then!','Go on then, clever clogs.']};
