// The steps, with no drawing, so they can be tested on their own.
// Why these steps:
//  * Garg, Shelat and Schooler 2025, BMC Psychology, 1,035 people: name the task, say what puts you off, say what's good about finishing,
//    pick one easy smaller step, guess the minutes, pick a small reward. People then said they were a bit more likely to do it (small effect, d about 0.2)
//    and felt slightly better. It measured what people intended, not what they did. So this game goes one further: you do the step right then.
//  * If-then plans ("when X, I'll do Y") help people reach goals: 94 studies, medium to large effect, d 0.65 (Gollwitzer and Sheeran 2006). Offered when now is not a good time.
export const TIME=120,MORE=300,STEPS=['task','feel','good','first','treat'];
export const FEEL={boring:{t:'Boring',c:0x5a8fd8,n:'Lord Dull',lid:.55},scary:{t:'Scary',c:0x8a4fe0,n:'Count Gulp',fang:1},big:{t:'Too big',c:0xff8a2a,n:'The Heap',big:1.16},puzzling:{t:'Confusing',c:0x2fc4c0,n:'Sir Muddle',odd:1},annoying:{t:'Annoying',c:0xf0455a,n:'Baron Grr',brow:1},meh:{t:'I just don’t want to',c:0x3ccf6a,n:'King Put-It-Off',lid:.3}};
export const GOOD=['Relieved','Proud','Free','It’s off my list'],TREAT=['A snack','A short walk','A song I like','Message a friend'];
// a first step is small enough if it names one thing to do; the game nudges once when it still sounds like the whole job
export const whole=(first,task)=>{const n=s=>s.toLowerCase().replace(/[^\p{L}\p{N} ]/gu,'').trim();const a=n(first),b=n(task);return a===b||/^(finish|do|complete|all|everything)\b/.test(a)||/\b(all|everything|whole|entire)\b/.test(a);};
