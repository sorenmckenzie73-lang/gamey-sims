const P=(r,a)=>a[Math.floor(r*a.length)%a.length];export const pick=P;
export const OPEN=['Left to right. That’s all it takes.','Mind where you put your feet. It’s sticky.','Pick a cell. Any cell. Well, a useful one.'];
export const YES=['That’s yours!','Fill her up!','Lovely and sticky.','Got it!'],NO=['Not that one.','No. Never mind.','Ooh, no.'],LATE='Too slow!',CRACK='The wax has cracked. One more and it’s yours.',PINCH=['Pinched it!','Right from under their nose!','They hate that.'],PASS=['Neither of you, then.','Nobody gets that one.'],SHOO='He’s gone. For now.';
export const HON=['Is this toast?','I’m helping.','It’s stuck to my beak.','I was told there’d be crumpets.'],EAT=['Mmf. Sticky.','That was mine anyway.','Got any more?'];
// what they say: picking, getting it right, getting it wrong, winning, losing
export const SAY=[
 [['Mm? My go?','That one. No, that one.','Five more minutes…'],['Oh! Good.','I knew that. I think.'],['Zzz… what?','Was that a question?'],'I won? I was asleep!','Night, then.'],
 [['Out of my way, love.','I’ll have that one.'],['Easy as pie.','Done to a turn.'],['Oh, crumbs.','I’ve burnt it.'],'And that’s dinner!','Well, you can do the washing up.'],
 [['Watch and learn.','This one’s got my name on it.'],['Ker-ching!','Too easy.'],['That doesn’t count.','I had something in my eye.'],'Solid gold, that.','It’s not real gold, by the way.'],
 [['Somewhere over here…','Never you mind.'],['There we are.','Thought so.'],['Now where did I put it?','Lost it.'],'You never saw me coming.','I’ll just drift off, then.'],
 [['Right. This one.','Mind your heads.'],['Solid.','That’s not going anywhere.'],['Who moved that?','That’s not up to standard.'],'Built to last, that.','I’ll want that wax back.'],
 [['As I wrote in 1987…','This reminds me of a very long story.'],['Obviously.','Page four of my book.'],['It’s more complicated than that.','I was misquoted.'],'I have some slides about this.','I’ll be writing to someone about this.'],
 [['We’ll take that one.','Ours, I think.'],['Naturally.','Of course it is.'],['We are not amused.','Who wrote these?'],'Bow, please.','Fine. Keep it. It’s sticky.']];
