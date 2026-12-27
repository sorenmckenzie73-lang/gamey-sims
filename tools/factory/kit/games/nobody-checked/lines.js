export const pick=(r,a)=>a[Math.floor(r*a.length)%a.length];
// one of each, so you can always say who
export const WHO=[{n:'the rabbit',sp:'rabbit',c:0xf4eef8},{n:'the fox',sp:'fox',c:0xff7a2a,f:'glasses',id:10},{n:'the mouse',sp:'mouse',c:0xb8b4cc,f:'bow'},{n:'the bear',sp:'bear',c:0xb8743f,f:'hat',id:9},{n:'the frog',sp:'frog',c:0x54c060},{n:'the pig',sp:'pig',c:0xffa0bc,f:'flower'},{n:'the cat',sp:'cat',c:0x8a90b0,f:'scarf'},{n:'the duck',sp:'duck',c:0xffd84a},{n:'the owl',sp:'owl',c:0xa87a50,f:'bow',id:1},{n:'the lion',sp:'lion',c:0xf0b050},{n:'the elephant',sp:'elephant',c:0x9ab0d8,f:'hat',id:3}];
export const cap=s=>s[0].toUpperCase()+s.slice(1);
export const HELLO=['Something’s happened. Everybody says something different.','They’ve all got a story. Who was there?','Don’t print it yet. Who told them?','Start with somebody. Follow it back.'];
export const FROM=[w=>`${cap(w)} told me.`,w=>`I got it off ${w}.`,w=>`Ask ${w}. That’s who told me.`,w=>`I heard it from ${w}.`];
export const SAW=[p=>`I saw it. I was at ${p}.`,p=>`Saw it myself. I’d gone to ${p}.`],SURE=[p=>`I’m sure. I was at ${p}, and there it was.`],OWN=[w=>`All right. I wasn’t there. ${cap(w)} told me.`,w=>`No. Sorry. I got it off ${w}.`],MADE=['The Goose told me.','I got it off the Goose.'];
export const GOO=['Honk. I made it up.','I never said that. Honk.','It’s true if you say it loud.'];
export const RIGHT=['That’s what happened.','Got it. Straight from somebody who was there.','And it’s true, as well.'],WRONG=['We’ll have to say sorry on page two.','That isn’t what happened.','Everybody’s cross. It was wrong.'];
export const ONE='That’s one. Get somebody else who saw it.',NONE='No more questions. Pick somebody and print it.',AGAIN='Stop the press! Have another go.',HEARD='They only heard about it.';
export const PAPER='The Market Square',OVER=[['All wrong','That’s a lot of sorrys.'],['One out of three','Somebody’s written in.'],['It’s in the paper','Two right. One sorry.'],['Every word’s true','Nobody’s going to believe it.']];
