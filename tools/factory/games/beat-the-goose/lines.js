// What Volt says, and what the Goose says. Kept short, because there's a clock going.
const P=(r,a)=>a[Math.floor(r*a.length)%a.length],N=['no','one','two','three','four','five','six','seven','eight','nine'];
export const SAY={
 open:(r,S)=>S.def.lives?'Three wrong and you’re out. Off we go.':P(r,['Good evening! It’s you against the Goose.','Hello! He’s been practising. He won’t say what.','Welcome in. The Goose has brought his own chair.','Good evening. Hands on your buttons.']),
 mine:(r,S)=>S.r===0?P(r,['You can go first. Which one?','Pick one. He’ll have to do it too.']):P(r,['You’re behind, so you choose.','Your pick. Which do you fancy?','You choose this time.']),
 his:(r,S,n)=>P(r,[`${n}’s behind, so it’s ${n.replace('The ','the ')}’s choice.`,`${n} gets to pick.`]),
 kind:(r,S,k)=>P(r,[`It’s ${k}.`,`Right. ${k}.`,`${k}, then.`]),
 twice:()=>'That one counts twice. If you’re wrong, it’s a hundred off.',
 look:r=>P(r,['Have a good look. It’s going.','Look now. You won’t get another.']),
 lock:r=>P(r,['Everybody’s in.','Let’s have a look.','Hands off your buttons.']),
 time:()=>'That’s time!',
 both:r=>P(r,['You both got it.','Right, the pair of you.']),
 you:r=>P(r,['Yes! And he didn’t.','That’s yours.','Got it. Look at his face.']),
 him:r=>P(r,['The Goose had that one.','He got it. He’ll be unbearable.','That’s his, I’m afraid.']),
 none:r=>P(r,['Nobody? Nobody at all?','Not one of you.','Well, that’s embarrassing.']),
 good:r=>P(r,['Yes! That’s it.','That’s right.']),bad:r=>P(r,['No, sorry.','It wasn’t that.']),
 near:(r,S,n)=>n==='You'?'You were closest.':`${n} was closest.`,
 stake:()=>'It’s the golden egg. How much of it will you put on one question?',
 win:r=>P(r,['You’ve beaten the Goose!','That’s it! It’s yours!']),lose:(r,S,n)=>`It’s ${n.replace('The ','the ')}’s night. Come back and do it again.`,
 end:(r,S)=>`That’s three. You got ${S.got} right.`};
export const HONK={know:['It’s OPT. Everybody knows that.','OPT. I’m certain.','I’ve met this one. It’s OPT.','OPT. Next.','My aunt told me it’s OPT.','It’s OPT. You’re welcome.'],won:['Honk.','Obviously.','I’m not even trying.'],lost:['That’s not a real question.','I was looking at something else.','My button’s sticky.','In goose, that’s correct.','I said that. You misheard.']};
export const pick=P;
