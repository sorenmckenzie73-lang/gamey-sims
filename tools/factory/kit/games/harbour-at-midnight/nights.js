// 28 nights. rate is boats a second, at different times. A hut can see to about one every two and a half seconds.
import{sim,bot,won,R}from'./sim.js';
export const CH=['One lamp','Share them out','See it coming','Things break','What everybody wants','One slow boat','Change the signs'];
export const INTRO=['','','The bars show who’s on the way. A hut takes five seconds to get warm. If you wait till you need it, you’re late.','The lamps on the left share a wire. So do the lamps on the right. Don’t put everybody on one side.','You’ve got a store room, with two shelves. If it’s on the shelf, it takes no time at all.','A barge takes four times as long. Everybody behind it waits. Give barges a hut of their own.','Every hut needs its new sign tonight, and you can’t shut the harbour. Do one, and see if it’s all right.'];
const N=(name,o,after)=>({name,after,...o}),q=(...a)=>a;
export const NT=[
N('Quiet, then not',{len:55,huts:2,rate:q([0,.2],[17,.22],[22,.95],[38,.9],[42,.2])},'That’s all there is to it. It’ll never be this easy again.'),
N('Two lamps',{len:65,huts:3,rate:q([0,.22],[16,.25],[22,.95],[40,.85],[45,.2],[55,.2])},'You shut one when it went quiet. That’s worth more than you’d think.'),
N('The herring',{len:70,huts:3,rate:q([0,.2],[20,.2],[26,1.0],[40,.95],[48,.3],[60,.2])},'It smells wonderful. Give it a minute.'),
N('All home at once',{len:75,huts:4,rate:q([0,.3],[18,.35],[28,1.25],[44,1.1],[50,.3],[65,.3])},'It was fine yesterday. That’s what everybody always says.'),
N('Four jetties',{len:75,huts:4,rate:q([0,.6],[20,1.0],[35,1.35],[50,.6],[65,.3])},'The signalman says it’s all in the wrist.'),
N('Up and down',{len:85,huts:4,rate:q([0,.2],[12,1.1],[22,1.1],[28,.2],[42,.2],[48,1.2],[60,1.2],[66,.2])},'Open, shut, open, shut. You’ve got the hang of it.'),
N('Steady',{len:80,huts:5,rate:q([0,.9],[30,1.2],[60,1.3],[70,.5])},'Nobody waved. That’s how you know it’s gone well.'),
N('The regatta',{len:85,huts:5,rate:q([0,.4],[20,.6],[30,1.75],[50,1.6],[56,.4],[75,.3])},'They’ve all got little flags on. One of them’s upside down.'),
N('Fog',{len:80,huts:4,rate:q([0,.15],[25,.15],[29,1.35],[42,1.35],[46,.15],[70,.2])},'They came out of nowhere. You’d seen them on the bars, though.'),
N('Two waves',{len:90,huts:5,rate:q([0,.2],[14,.2],[18,1.5],[28,1.4],[33,.2],[50,.2],[54,1.7],[66,1.6],[70,.2])},'The second one’s always bigger.'),
N('Slow climb',{len:90,huts:6,rate:q([0,.2],[30,.8],[60,1.9],[74,1.7],[78,.2])},'It never felt like a crowd. It just never stopped.'),
N('Three waves',{len:95,huts:6,rate:q([0,.2],[10,1.4],[18,.2],[34,.2],[38,1.7],[48,.3],[60,.3],[64,2.1],[76,1.8],[80,.2])},'You could set your watch by them.'),
N('Pop',{len:75,huts:4,rate:q([0,.5],[25,.8],[50,.8],[60,.3]),breaks:q([24,0],[44,1])},'It’s only a fuse. You had a spare hut, so nobody noticed.'),
N('The left-hand wire',{len:80,huts:4,rate:q([0,.5],[25,.75],[55,.75],[65,.3]),storms:q([32,0,12])},'All the lamps on the left went out. You’d got one on the right.'),
N('Pop, pop',{len:85,huts:5,rate:q([0,.5],[20,1.0],[55,1.1],[70,.3]),breaks:q([18,1],[34,0],[52,2])},'You’ve gone through a whole box of fuses.'),
N('Thunder',{len:95,huts:6,rate:q([0,.4],[20,.9],[70,1.0],[82,.3]),storms:q([26,0,11],[54,1,11]),breaks:q([42,3])},'It’s gone out to sea to bother somebody else.'),
N('Coal and rope',{len:75,huts:3,goods:1,rate:q([0,.3],[20,.6],[50,.75],[62,.3])},'It’s cold, and they’ve all got knots to tie.'),
N('They’ve changed their minds',{len:85,huts:3,goods:1,rate:q([0,.4],[25,.85],[60,.9],[74,.3])},'It was coal all evening. Then it was bread. There’s no telling them.'),
N('Midnight feast',{len:90,huts:4,goods:1,rate:q([0,.4],[25,1.4],[42,.6],[55,1.5],[70,1.2],[78,.2])},'Bread and milk, for forty boats. You’re out of milk.'),
N('Everybody wants the same',{len:95,huts:4,goods:1,rate:q([0,.6],[30,1.9],[50,1.2],[70,2.0],[82,.3])},'That’s what the shelf’s for.'),
N('One barge',{len:80,huts:4,barge:.12,start:18,rate:q([0,.35],[25,.65],[55,.7],[68,.2])},'He’s very sorry. He’s got a lot of gravel.'),
N('Gravel',{len:85,huts:5,barge:.1,start:30,rate:q([0,.4],[25,.8],[58,.85],[72,.2])},'The little ones went straight past him.'),
N('A lot of gravel',{len:90,huts:6,barge:.12,start:32,rate:q([0,.4],[25,.8],[45,.95],[64,.8],[76,.2])},'Somebody’s building something.'),
N('Barges and thunder',{len:95,huts:6,barge:.13,start:22,rate:q([0,.4],[25,.9],[66,1.0],[80,.2]),storms:q([44,0,10]),breaks:q([64,4])},'Nobody went home. You ought to.'),
N('New signs',{len:85,huts:3,paint:1,start:18,rate:q([0,.25],[30,.4],[60,.4],[72,.2])},'They look lovely. Nobody’s said anything.'),
N('The wrong pot',{len:95,huts:4,paint:1,bad:1,start:20,rate:q([0,.3],[30,.5],[70,.55],[82,.2])},'You only did one hut with it. That’s one hut to do again, and not four.'),
N('Signs in a rush',{len:100,huts:5,paint:1,bad:1,start:20,rate:q([0,.4],[30,.9],[46,.4],[60,1.0],[78,.4],[88,.2])},'You did them in the quiet bits. That’s the whole trick.'),
N('Till the sun comes up',{len:115,huts:6,paint:1,bad:1,goods:1,start:24,rate:q([0,.5],[30,1.3],[48,.5],[66,1.6],[84,.6],[104,.2]),storms:q([56,1,9]),breaks:q([28,0])},'It’s morning. There’s a queue for the kettle.')];
NT.forEach((n,i)=>{n.seed=i*37+11+({21:1000,22:1000}[i]||0);});
export const spec=i=>NT[i];
// made up for tonight, and for till dawn
export function rnd(seed,end){const r=R(seed*13+1),k=Math.floor(r()*5),H=4+Math.floor(r()*3),len=end?600:85,pk=H*.27,o={name:'Tonight',seed:seed%99991+1,len,huts:H,start:end?20:16,after:'That’s everybody in.'};if(end){o.huts=6;o.rate=[[0,.4]];let t=0,g=.7;while(t<590){t+=16+r()*8;o.rate.push([t,.35]);t+=5;o.rate.push([t,Math.min(3.2,g)]);t+=11+r()*5;o.rate.push([t,Math.min(3.2,g)]);t+=5;o.rate.push([t,.35]);g+=.17;}o.maxLost=6;o.breaks=[];for(let t=70;t<600;t+=34+r()*24)o.breaks.push([t,Math.floor(r()*6)]);o.storms=[];for(let t=130;t<600;t+=80+r()*40)o.storms.push([t,r()<.5?0:1,9]);return o;}
 o.rate=[[0,.35],[14,.35],[20,pk],[32,pk*.9],[37,.3],[50,.3],[55,pk*1.15],[66,pk],[72,.25]];if(k===1)o.breaks=[[26,0],[58,1]];if(k===2)o.storms=[[34,r()<.5?0:1,11]];if(k===3){o.goods=1;o.huts=Math.min(4,H);}if(k===4){o.barge=.1;o.start=20;o.rate=o.rate.map(([a,b])=>[a,Math.min(b,.75)]);}return o;}
// money left over that earns the third star: a bit less than somebody sensible ends up with
export function par(sp){let b=-1;for(const x of[0,.25,.5,.8,1.1,1.5]){const s=sim(sp,bot,x);if(won(s)&&s.lost===0)b=Math.max(b,s.coins);}return b<0?-1:Math.max(4,Math.floor(b*.8));}
