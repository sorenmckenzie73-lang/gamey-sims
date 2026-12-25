// The streets, the people and the clues. No drawing in here.
// A piece of an evening: "8.10-9.10 v1 tea" = from ten past eight, at house 1, having tea. u upstairs, d downstairs, o on the step, r on the roof, x off the street.
export const ACT={trumpet:'Plays the trumpet',knit:'Knits',cat:'Strokes a cat',tea:'Has a cup of tea',cook:'Cooks',read:'Reads',bins:'Puts the bins out',tv:'Watches telly',plant:'Waters the plants',phone:'Talks on the phone',paint:'Paints a picture',dog:'Takes a dog out',dance:'Dances',bake:'Bakes',star:'Looks at the stars',sweep:'Sweeps the step',guitar:'Plays the guitar',sew:'Sews',hammer:'Hammers something',bag:'Goes out with a bag',drums:'Plays the drums',parrot:'Talks to a parrot',fish:'Feeds the fish',write:'Writes letters',train:'Runs a train set',iron:'Irons',piano:'Plays the piano',baby:'Rocks a baby',juggle:'Juggles',soup:'Has soup',lift:'Lifts weights',cello:'Plays the cello'};
export const tm=s=>{const[a,b=0]=s.split('.');return(+a-6)*60+ +b;},hm=t=>{const h=6+Math.floor((t+.001)/60),m=Math.floor((t+.001)%60);return`${h}.${String(m).padStart(2,'0')}`;};
export const seg=s=>s?s.split('|').map(q=>{const[t,p,a]=q.trim().split(' '),[x,y]=t.split('-').map(tm);return{a:x,b:y,p:p[0],v:p[0]==='v'?+p.slice(1):-1,k:a};}):[];
// s skin, h hair, c hair colour, t top, b trousers, g glasses, m beard, k hat
const P=(n,look,day)=>({n,look,day});
export const ST=[
{name:'Lantern Row',th:'row',n:[4,3],no:[1,2,3,4,5,6,7],who:[
 P('Ida Plum',{s:0xf0c8a8,h:'bun',c:0xd8d8e4,t:0x7a5ad0,b:0x4a3a7a,g:1},'6.10-7.20 d knit|7.30-8.30 d cat|8.40-9.50 u tea'),
 P('Otis Bell',{s:0x6a4028,h:'short',c:0x1c1418,t:0xe84a3a,b:0x2a3a6a},'6.30-7.30 u trumpet|7.40-8.30 d cook|9-10.30 u read'),
 P('Raymond Finch',{s:0xf0c0a0,h:'bald',c:0x9a8a80,t:0x4a8a6a,b:0x5a4a3a,m:0xb8a898},'6.10-6.35 o bins|6.45-9.40 d tv'),
 null,
 P('Priya Rao',{s:0xb87848,h:'long',c:0x1a1420,t:0xffb02a,b:0x9a2a5a},'6.10-7 d plant|7.10-8 d phone|8.20-10.30 u paint'),
 P('Wren Abara',{s:0x7a4a2c,h:'puff',c:0x2a1a18,t:0x2ab8c8,b:0x2a3a5a},'6.20-7.20 x dog|7.40-8.40 d dance|9-10 u tv'),
 P('Tomasz Lind',{s:0xf4d0b4,h:'short',c:0xe0b050,t:0x3a5ac8,b:0x3a3a4a,g:1},'6.15-7.45 d bake|8.40-10.45 r star')],
 ev:[
 {t:'The first night',say:'The storm took every number off every door. So the street’s had an idea: they’ll leave their curtains open this week, and you can work out whose post is whose. You’re the new night postie. Here’s your bag.',p:[
  ['Otis Bell','Trumpet oil','Trumpet oil. This way up.',(h,w)=>w.did(h,'trumpet')],
  ['Ida Plum','Wool','Six balls of blue wool.',(h,w)=>w.did(h,'knit')]]},
 {t:'Both on one night',on:{5:'7.40-8.40 d plant'},p:[
  ['Priya Rao','Seeds','Seeds, and a paintbrush. She’ll use both tonight.',(h,w)=>w.did(h,'plant')&&w.did(h,'paint')],
  ['Tomasz Lind','A long tube','A star map. Please don’t fold it.',(h,w)=>w.did(h,'star')]]},
 {t:'Next door to the noise',on:{0:'7.30-8.30 d tv'},p:[
  ['Raymond Finch','Earplugs','Earplugs. He lives next door to the trumpet.',(h,w)=>w.nx(h,w.A['Otis Bell'])],
  ['Wren Abara','A soft box','A new lead, and biscuits for somebody with four legs.',(h,w)=>w.did(h,'dog')]]},
 {t:'Put the numbers back',num:1,p:[
  [1,'','There’s cat hair on this one.',(h,w)=>w.did(h,'cat')],
  [2,'','Dented. Somebody’s caught it with a trumpet case.',(h,w)=>w.did(h,'trumpet')],
  [3,'','He had the telly on before seven. He never heard it fall off.',(h,w)=>w.did(h,'tv')&&w.at(h,'tv')<60],
  [4,'','Nobody’s missed this one. Nobody’s home.',(h,w)=>!w.any(h)],
  [5,'','Paint on it. Four different greens.',(h,w)=>w.did(h,'paint')],
  [6,'','Chewed, by something that goes for walks.',(h,w)=>w.did(h,'dog')],
  [7,'','A thumbprint, in flour.',(h,w)=>w.did(h,'bake')]]}]},
{name:'Herring Steps',th:'sea',n:[4,3],no:[2,4,6,8,1,3,5],who:[
 P('Bo Larkin',{s:0xf0b898,h:'short',c:0xd8602a,t:0x2a5a9a,b:0x2a2a4a,m:0xd8602a},'6.20-7.10 d cook|7.20-8 o sweep|8.15-9.30 u guitar'),
 P('Nell Castor',{s:0xd8a078,h:'long',c:0x6a3a20,t:0xf06a4a,b:0x3a4a6a},'6-7.50 u sew|8-9.20 d tea|9.30-10.20 u read'),
 P('Gus Castor',{s:0xd8a078,h:'short',c:0x6a3a20,t:0x4aa86a,b:0x5a4a3a,k:0x2a3a6a},'6.15-7.40 d hammer|8.10-9.10 v1 tea|9.30-10.30 d tv'),
 P('Amara Osei',{s:0x5a3420,h:'puff',c:0x141014,t:0xf4f4fc,b:0x2a5a7a,g:1},'6-6.50 d phone|7-9 x bag|9.10-10.40 u read'),
 P('Sunny Tan',{s:0xf0cc9c,h:'short',c:0x141420,t:0xffd02a,b:0xd83a6a},'6.20-7.30 u drums|7.50-8.40 d dance|9-10 d tv'),
 P('Walter Wick',{s:0xe8b090,h:'bald',c:0xffffff,t:0xb83a4a,b:0x3a3a4a,m:0xf4f4f4},'6.10-7.15 d parrot|7.30-8.40 u read|9-9.40 d tea'),
 P('Flo Marsh',{s:0xf4ccb0,h:'bun',c:0xf0a0c0,t:0x3ac8b0,b:0x4a3a7a},'6.30-7.30 u guitar|7.40-8.20 d fish|8.30-9.30 x bag|9.40-10.30 u sew')],
 ev:[
 {t:'Down at the harbour',say:'Lantern Row’s got its numbers back. Word gets round. Next morning there’s a note from the harbour: “Ours have gone in the sea.”',p:[
  ['Bo Larkin','Guitar strings','Guitar strings. He never plays before eight.',(h,w)=>w.did(h,'guitar')&&w.at(h,'guitar')>=120],
  ['Sunny Tan','Drumsticks','Drumsticks, four pairs. The last lot snapped.',(h,w)=>w.did(h,'drums')]]},
 {t:'Brother and sister',on:{3:'9.10-10.40 u sew'},p:[
  ['Nell Castor','Strong thread','Thread, for sails. A few of them sew round here. She’s the first to start.',(h,w)=>w.did(h,'sew')&&w.each(q=>q===h||!w.did(q,'sew')||w.at(q,'sew')>w.at(h,'sew'))],
  ['Gus Castor','A bag of nails','Nails. He’s Nell’s brother. He has his tea at hers every night.',(h,w)=>w.v(h).includes(w.A['Nell Castor'])]]},
 {t:'Two bags',p:[
  ['Amara Osei','Doctor’s post','For the doctor. Two people go out with a bag tonight. She’s the first.',(h,w)=>w.did(h,'bag')&&w.at(h,'bag')<130],
  ['Walter Wick','Bird seed','Bird seed. He swears it’s for the parrot.',(h,w)=>w.did(h,'parrot')],
  ['Flo Marsh','Something fishy','It only says: next door to the parrot.',(h,w)=>w.nb(h).some(q=>w.did(q,'parrot'))]]},
 {t:'Put the numbers back',num:1,p:[
  [2,'','He found it himself, with a broom.',(h,w)=>w.did(h,'sweep')],
  [4,'','There’s a needle stuck through it. She’s got company tonight.',(h,w)=>w.did(h,'sew')&&w.vis(h).length>0],
  [6,'','Bent, then hammered flat again.',(h,w)=>w.did(h,'hammer')],
  [8,'','It came off while she was out. She’d only just gone, at seven.',(h,w)=>w.did(h,'bag')&&w.at(h,'bag')<130],
  [1,'','Next door to a parrot, and a lot louder.',(h,w)=>w.nb(h).some(q=>w.did(q,'parrot'))&&w.did(h,'drums')],
  [3,'','Beak marks.',(h,w)=>w.did(h,'parrot')],
  [5,'','Wet. It’s been in with the fish.',(h,w)=>w.did(h,'fish')]]}]},
{name:'Clover Hill',th:'snow',n:[4,4],no:[1,3,5,7,2,4,6,8],who:[
 P('Marguerite Vale',{s:0xf8d4c0,h:'long',c:0xc83a1a,t:0x3a7a5a,b:0x3a3a5a},'6.10-7.30 u write|7.45-8.40 d tea|9-10.50 u write'),
 P('Hugo Penn',{s:0xe8b48c,h:'short',c:0x4a2a1a,t:0x3a6ad8,b:0x3a3a4a,g:1},'6.15-8 u train|8.15-9.30 d tv'),
 P('Lina Sato',{s:0xf4d0a8,h:'bob',c:0x141420,t:0xe84a8a,b:0x3a3a6a,tw:1},'6.20-7.10 d iron|7.30-8.30 u dance|8.40-9.40 d tea'),
 P('Mina Sato',{s:0xf4d0a8,h:'bob',c:0x141420,t:0xe84a8a,b:0x3a3a6a,tw:1},'6.10-7 d tv|7.30-8.30 u dance|8.50-10 u read'),
 P('Abel Stone',{s:0x8a5a38,h:'bald',c:0x2a1a18,t:0xd88a2a,b:0x3a4a5a,m:0x2a1a18},'6.10-6.40 o sweep|6.50-8.10 d hammer|8.30-9.30 d tv'),
 P('Joy Adeyemi',{s:0x6a3e24,h:'puff',c:0x1a1214,t:0xf4c02a,b:0x7a2a6a},'6.30-7.40 d piano|7.50-8.40 u baby|9-10.10 d piano'),
 P('Pip Rowe',{s:0xf4ccac,h:'short',c:0xe0943a,t:0x5ac84a,b:0x2a3a7a},'6.20-7.20 u juggle|7.40-8.30 v7 soup|9-10 u lift'),
 P('Stanley Rowe',{s:0xf0c4a4,h:'bald',c:0xffffff,t:0x7a4a9a,b:0x4a4a5a,g:1,m:0xf0f0f0},'6.20-7.20 d train|7.40-8.30 d soup|8.50-10.30 r star')],
 ev:[
 {t:'Snow on the hill',say:'Clover Hill, next. The wind up here took the numbers and half the washing. It’s snowing. Somebody’s left you a flask on the wall.',on:{0:'7.45-8.40 d piano'},p:[
  ['Hugo Penn','A tiny signal box','A tiny signal box. His railway’s upstairs.',(h,w)=>w.did(h,'train')&&w.pl(h,'train')==='u'],
  ['Joy Adeyemi','Sheet music','Lullabies, for the piano. She’s got somebody very small to try them on.',(h,w)=>w.did(h,'piano')&&w.did(h,'baby')]]},
 {t:'The same face twice',on:{0:'7.45-8.40 d iron'},p:[
  ['Lina Sato','Starch','She’s one of the twins. She’s the one who irons.',(h,w)=>w.tw(h)&&w.did(h,'iron')],
  ['Mina Sato','Red shoes','She’s the other twin. She’s never ironed anything.',(h,w)=>w.tw(h)&&!w.did(h,'iron')]]},
 {t:'Four at once',on:{6:'6.10-6.40 o sweep|6.45-7.20 u juggle'},p:[
  ['Marguerite Vale','Ink','Black ink, two bottles. Hers is the last light to go out.',(h,w)=>w.each(q=>q===h||w.last(q)<w.last(h))],
  ['Pip Rowe','A warm hat','He’s taking this round to his grandad’s tonight.',(h,w)=>w.v(h).length>0],
  ['Stanley Rowe','Slippers','He has a visitor tonight. When they’ve gone, he goes up on the roof.',(h,w)=>w.vis(h).length>0&&w.did(h,'star')],
  ['Abel Stone','Sandpaper','He clears the snow off his step. Then he gets the hammer out.',(h,w)=>w.did(h,'sweep')&&w.did(h,'hammer')]]},
 {t:'Put the numbers back',num:1,p:[
  [1,'','Inky fingerprints.',(h,w)=>w.did(h,'write')],
  [3,'','Shaken loose by a train. An upstairs one.',(h,w)=>w.did(h,'train')&&w.pl(h,'train')==='u'],
  [5,'','Beautifully pressed.',(h,w)=>w.did(h,'iron')],
  [7,'','A twin’s. Not the one who irons.',(h,w)=>w.tw(h)&&!w.did(h,'iron')],
  [2,'','It was under the snow, on a step somebody’s swept.',(h,w)=>w.did(h,'sweep')],
  [4,'','Somebody very small has been chewing it.',(h,w)=>w.did(h,'baby')],
  [6,'','He took it round to his grandad’s, and brought it back again.',(h,w)=>w.v(h).length>0],
  [8,'','Found on a roof, by somebody looking up.',(h,w)=>w.did(h,'star')]]}]},
{name:'Market Square',th:'town',n:[4,4],no:[10,12,14,16,9,11,13,15],who:[
 P('Zadie Cole',{s:0x8a5430,h:'puff',c:0x3a1a14,t:0xf4f0e8,b:0xc83a4a},'9.15-10.50 d bake'),
 P('Ferdie Moss',{s:0xf4c8a8,h:'short',c:0x8a5a2a,t:0x8a5ae0,b:0x3a3a5a},'6.10-7.40 d tv|8-8.40 d cook|9-10 d tv'),
 P('Con Daly',{s:0xf4d4c0,h:'bald',c:0xc8b8a8,t:0x2a3a5a,b:0x2a2a3a,g:1},'6.30-7.50 u cello|7.50-8.30 d phone|9-9.50 u cello'),
 P('Rosa Iglesias',{s:0xc88a5a,h:'long',c:0x1a1014,t:0x2a8ae0,b:0x2a3a5a},'6.20-7.30 d paint|7.45-8.30 v4 tea|8.50-10.20 u paint'),
 P('Theo Iglesias',{s:0xc88a5a,h:'short',c:0xd8d8d8,t:0xe07a3a,b:0x4a3a3a,m:0xd8d8d8},'6.10-7.20 d bake|7.45-8.30 d tea|8.40-9.40 d tv'),
 P('Irina Orlova',{s:0xf8dcc8,h:'bun',c:0x2a1a1a,t:0xf08ac0,b:0xf4c8e0},'6-7 d dance|7.20-8.10 d tea|8.20-9.20 d dance'),
 P('Kit Barlow',{s:0xe0a880,h:'bob',c:0x4ac8e0,t:0x4a9ae8,b:0x2a4a8a},'6.40-7.30 d iron|7.40-8.40 d tv|9-10.59 x bag'),
 P('Sam Quill',{s:0x9a6038,h:'short',c:0x1a1418,t:0x2a1a3a,b:0x1a1a2a,k:0x181424},'6.15-7.10 d juggle|7.20-8 u cat|8.30-9.30 d juggle')],
 ev:[
 {t:'Into town',say:'Last one: Market Square. Eight doors, no numbers, and everybody’s up late. They’ve all heard about you by now.',on:{1:'8-8.40 d dance'},p:[
  ['Zadie Cole','Ten kilos of flour','Flour, ten kilos. Don’t bother before nine. She’ll be asleep.',(h,w)=>w.first(h)>=180],
  ['Irina Orlova','Satin shoes','Satin shoes. Dances, has a cup of tea, and dances again.',(h,w)=>w.cnt(h,'dance')===2&&w.did(h,'tea')]]},
 {t:'Mid-tune',on:{6:'7.40-8.40 d cello'},p:[
  ['Con Daly','Cello strings','Cello strings. He stopped halfway through a tune, to answer the phone.',(h,w)=>w.did(h,'cello')&&w.did(h,'phone')],
  ['Rosa Iglesias','Three tubes of blue','Three tubes of blue paint. She looks in on her dad most nights.',(h,w)=>w.did(h,'paint')&&w.v(h).length>0],
  ['Theo Iglesias','A rolling pin','A rolling pin. He’s Rosa’s dad.',(h,w)=>w.vis(h).includes(w.A['Rosa Iglesias'])]]},
 {t:'Something in the hat',on:{1:'8-8.40 d juggle'},p:[
  ['Kit Barlow','Comfy shoes','Comfy shoes, for a night shift.',(h,w)=>w.did(h,'bag')&&w.at(h,'bag')>=180],
  ['Ferdie Moss','Ear defenders','There’s a baker on one side of him and a cello on the other.',(h,w)=>w.nx(h,w.A['Zadie Cole'])&&w.nx(h,w.A['Con Daly'])],
  ['Sam Quill','A top hat','A top hat. Practises twice a night, with a cat in between.',(h,w)=>w.did(h,'juggle')&&w.did(h,'cat')]]},
 {t:'Put the numbers back',num:1,p:[
  [10,'','Warm. It’s been on top of an oven, and a late one.',(h,w)=>w.did(h,'bake')&&w.at(h,'bake')>=180],
  [12,'','A baker on one side, a cello on the other.',(h,w)=>w.nb(h).some(q=>w.did(q,'bake')&&w.at(q,'bake')>=180)&&w.nb(h).some(q=>w.did(q,'cello'))],
  [14,'','It fell off on the top note.',(h,w)=>w.did(h,'cello')],
  [16,'','Blue fingerprints.',(h,w)=>w.did(h,'paint')],
  [9,'','His daughter came round and put it back up. It fell off again.',(h,w)=>w.vis(h).length>0],
  [11,'','Kicked off, very gracefully.',(h,w)=>w.did(h,'dance')],
  [13,'','Nobody was in to hear it drop. It was after nine.',(h,w)=>w.did(h,'bag')&&w.at(h,'bag')>=180],
  [15,'','It vanished. It turned up behind somebody’s ear.',(h,w)=>w.did(h,'juggle')]]}]},
];
// the last night: back where you started, and everybody's round at the same house
const R=ST[0];ST.push({name:'Lantern Row, again',th:'row',n:R.n,no:R.no,who:R.who,fin:1,ev:[
 {t:'One parcel left',say:'Every door’s got its number again. There’s one parcel left in the bag. It hasn’t got a name on it.',day:{0:'6.10-7 d knit|7.10-8.30 d cat|8.50-9.20 v3 sew|9.40-10.20 u tea',1:'6.10-7.30 u trumpet|7.45-8.10 v3 trumpet|8.25-9 v2 tea|9.15-10 u read',2:'6.10-6.30 o bins|6.40-7.05 v3 hammer|7.20-8 d tv|8.15-9.10 d tea|9.20-10 d tv',4:'6.10-6.50 d plant|7.10-7.40 v3 paint|8-9 u paint|9.25-9.50 v3 plant',5:'6.05-6.30 v3 sweep|6.45-7.45 x dog|8-9 d dance',6:'6.10-7.50 d bake|8.15-8.40 v3 cook|9-10.30 r star'},p:[
  ['No name','A small, heavy parcel','For whoever’s out in all weathers, and knows every door on the street. They’ve all been in this one tonight.',(h,w)=>{const a=w.H.map((_,q)=>new Set(w.vis(q)).size);return a[h]===Math.max(...a);},3]]}]});
export const EV=[];ST.forEach((q,i)=>q.ev.forEach((e,j)=>EV.push({...e,st:i,j,n:q.n[0]+q.n[1]})));
// who's doing what, where, on one evening
export function plan(e){const q=ST[e.st];return q.who.map((p,h)=>{if(!p)return[];if(e.day)return seg(e.day[h]);const o=seg(e.on?.[h]),b=seg(p.day).filter(x=>!o.some(y=>y.a<x.b&&x.a<y.b));return[...b,...o].sort((x,y)=>x.a-y.a);});}
export function world(e){const q=ST[e.st],H=plan(e),n=q.n[0],w={H,A:{},did:(h,k)=>H[h].some(s=>s.k===k&&s.v<0),at:(h,k)=>H[h].find(s=>s.k===k&&s.v<0)?.a??999,pl:(h,k)=>H[h].find(s=>s.k===k)?.p,cnt:(h,k)=>H[h].filter(s=>s.k===k).length,v:h=>H[h].filter(s=>s.v>=0).map(s=>s.v),vis:h=>H.flatMap((l,j)=>l.filter(s=>s.v===h).map(()=>j)),any:h=>H[h].length>0||H.some(l=>l.some(s=>s.v===h)),first:h=>H[h][0]?.a??-1,last:h=>H[h][H[h].length-1]?.b??0,nx:(a,b)=>Math.abs(a-b)===1&&(a<n)===(b<n),nb:h=>[h-1,h+1].filter(x=>x>=0&&x<H.length&&(x<n)===(h<n)),each:f=>H.every((_,i)=>f(i)),tw:h=>!!q.who[h]?.look.tw};for(let j=0;j<e.j;j++)for(const p of q.ev[j].p)if(typeof p[0]==='string')w.A[p[0]]=home(e.st,p);return w;}
export const home=(st,p)=>p[4]??(typeof p[0]==='number'?ST[st].no.indexOf(p[0]):ST[st].who.findIndex(x=>x?.n===p[0]));
// houses a parcel could still go to: the ones with nobody's name on yet
export const known=e=>{const o={};if(e.num||ST[e.st].fin)return o;for(let j=0;j<e.j;j++)for(const p of ST[e.st].ev[j].p)o[home(e.st,p)]=p[0];return o;};
// ---- a street nobody's ever seen, from a number ----
// Made up, then checked: only kept if there's exactly one way to leave the post, and at least two of the parcels need more than one look.
const NM=['Robin','Ash','Frankie','Jules','Sasha','Charlie','Remy','Noor','Billie','Casey','Morgan','Toni','Ari','Kai','Max','Lou','Drew','Rowan','Skye','Val','Nico','Bobbie','Indy','Perry','Quinn','Harper','Jess','Teddy'],SN=['Pike','Lark','Moon','Vane','Birch','Okafor','Silva','Hart','Quigley','Bose','Marsh','Tull','Fenn','Adler','Rook','Novak','Lim','Hobbs','Diaz','Wells'];
const GOT={trumpet:['Trumpet oil','who plays the trumpet','play the trumpet'],knit:['Wool','who knits','knit'],cat:['Cat treats','with a cat','see to the cat'],cook:['A frying pan','who cooks','cook'],read:['A fat book','who reads','read'],tv:['A new remote','who watches telly','watch telly'],plant:['Seeds','who waters plants','water the plants'],phone:['A phone charger','who’s on the phone','talk on the phone'],paint:['Paintbrushes','who paints','paint'],dance:['Tap shoes','who dances','dance'],bake:['Cake tins','who bakes','bake'],guitar:['Guitar strings','who plays the guitar','play the guitar'],sew:['Cotton reels','who sews','sew'],hammer:['Nails','who hammers things','hammer something'],drums:['Drumsticks','who plays the drums','play the drums'],parrot:['Bird seed','with a parrot','talk to the parrot'],fish:['Fish food','with a fish tank','feed the fish'],write:['Ink','who writes letters','write letters'],train:['A tiny station','with a train set','run the trains'],iron:['Starch','who irons','iron'],piano:['Sheet music','who plays the piano','play the piano'],juggle:['Three clubs','who juggles','juggle'],lift:['A bigger dumbbell','who lifts weights','lift weights'],cello:['Rosin','who plays the cello','play the cello']};
export const rnd=n=>{let a=(n*2654435761)>>>0||1;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};};
const SK=[0xf4d0b4,0xf0b898,0xd8a078,0xb87848,0x8a5430,0x6a3e24,0x5a3420],HC=[0x1a1218,0x3a2018,0x7a4a20,0xd8602a,0xe0b050,0xd8d8e0,0xf0a0c0,0x4ac8e0],CL=[0xe84a3a,0xffb02a,0x2ab8c8,0x7a5ad0,0x3aa85a,0xf08ac0,0x3a6ad8,0xf4f0e8,0xd88a2a,0x2a5a7a],HS=['short','long','bob','bun','puff','bald'];
export function make(seed,hard=0){const R0=rnd(seed),base=(R0()*1e9)|0;for(let k=0;k<4000;k++){const e=attempt(rnd(base+k*7919),hard);if(e){e.seed=seed;e.hard=hard;return e;}}return null;}
function attempt(R,hard){const pick=a=>a[(R()*a.length)|0],shuf=a=>{for(let i=a.length-1;i>0;i--){const j=(R()*(i+1))|0;[a[i],a[j]]=[a[j],a[i]];}return a;},st=(R()*4)|0,q=ST[st],N=q.n[0]+q.n[1],n0=q.n[0],acts=shuf(Object.keys(GOT)).slice(0,9+((R()*2)|0));
 const H=[];for(let h=0;h<N;h++){const k=R()<.12&&h?2:3,A=shuf(acts.slice()).slice(0,k);let t=6+((R()*9)|0)*5;const l=[];for(const a of A){const d=35+((R()*7)|0)*5,b=Math.min(294,t+d);if(b-t<25)break;l.push({a:t,b,p:R()<.5?'u':'d',v:-1,k:a});t=b+10+((R()*8)|0)*5;if(t>262)break;}H.push(l);}
 // somebody goes round to see somebody
 if(R()<.75){const h=(R()*N)|0,l=H[h],v=(R()*N)|0;if(v!==h&&l.length>1){const s=l[1];if(!H[v].some(x=>x.a<s.b&&s.a<x.b&&x.p==='d'&&0)&&s.a-l[0].b>=10&&(!l[2]||l[2].a-s.b>=10)){s.v=v;s.p='v';s.k='tea';}}}
 const at=(h,k)=>H[h].find(s=>s.k===k&&s.v<0)?.a??999,did=(h,k)=>at(h,k)<999,nb=h=>[h-1,h+1].filter(x=>x>=0&&x<N&&(x<n0)===(h<n0)),own=h=>H[h].filter(s=>s.v<0),all=[...Array(N).keys()],uni=v=>all.filter(h=>H[h].some(s=>s.v===v));
 const clues=h=>{const o=[],m=own(h),c=t=>t[0].toUpperCase()+t.slice(1);for(const s of m){const g=GOT[s.k];o.push([g[0],`${g[0]}.`,x=>did(x,s.k),1]);if(s.a<120)o.push([g[0],`${g[0]}. They’ll want it before eight.`,x=>at(x,s.k)<120,2]);else o.push([g[0],`${g[0]}. They never start before eight.`,x=>did(x,s.k)&&at(x,s.k)>=120,2]);for(const z of m)if(z.a>s.a){const G2=GOT[z.k];o.push([g[0],`${g[0]}. First they ${g[2]}, and later on they ${G2[2]}.`,x=>did(x,s.k)&&did(x,z.k)&&at(x,s.k)<at(x,z.k),3]);}for(const b of nb(h))for(const z of own(b))if(z.k!==s.k)o.push([g[0],`${g[0]}. They’re next door to somebody ${GOT[z.k][1]}.`,x=>did(x,s.k)&&nb(x).some(y=>did(y,z.k)),4]);}
  for(const b of nb(h))for(const z of own(b))o.push(['A soft parcel',`No clue what’s in it. It says: next door to somebody ${GOT[z.k][1]}.`,x=>nb(x).some(y=>did(y,z.k)),4]);
  const lst=x=>H[x][H[x].length-1]?.b??0,fst=x=>H[x][0]?.a??999;if(all.every(x=>x===h||lst(x)<lst(h)))o.push(['A night light','A night light. Theirs is the last window to go dark.',x=>all.every(y=>y===x||lst(y)<lst(x)),3]);if(all.every(x=>x===h||fst(x)>fst(h)))o.push(['An alarm clock','An alarm clock. Theirs is the first light to come on.',x=>all.every(y=>y===x||fst(y)>fst(x)),3]);
  if(H[h].some(s=>s.v>=0))o.push(['A tin of biscuits','Biscuits, to take round to a neighbour’s tonight.',x=>H[x].some(s=>s.v>=0),3]);if(uni(h).length)o.push(['Two nice cups','Two nice cups. They’ve got company tonight.',x=>uni(x).length>0,3]);return o;};
 const np=Math.min(3+((hard/2)|0),5),T=shuf(all.slice()).slice(0,np),names=shuf(NM.slice()),sur=shuf(SN.slice()),p=[],used=new Set();let multi=0;
 for(const h of T){const L=shuf(clues(h)).filter(c=>!used.has(c[0])).map(c=>({c,n:all.filter(x=>c[2](x)).length})).filter(c=>c.n>=1&&c.n<=3);if(!L.length)return null;const g=L.find(c=>c.c[3]>1&&c.n<=(hard>1?3:2))||L[0];if(g.n>1)multi++;used.add(g.c[0]);p.push([`${names[p.length]} ${sur[p.length]}`,g.c[0],g.c[1],g.c[2],h]);}
 // exactly one way
 let n=0;const go=(j,u)=>{if(n>1)return;if(j===np){n++;return;}for(const h of all)if(!u.includes(h)&&p[j][3](h)){u.push(h);go(j+1,u);u.pop();}};go(0,[]);if(n!==1||multi<(hard>1?2:1))return null;
 // room for everybody
 for(let h=0;h<N;h++)for(const s of H[h])if(s.v>=0&&H[s.v].filter(x=>x.v>=0&&x.a<s.b&&s.a<x.b).length)return null;
 return{st,p,H,j:0,n:N,t:'A new street',who:all.map(h=>({n:'',look:{s:pick(SK),h:pick(HS),c:pick(HC),t:pick(CL),b:pick([0x2a3a6a,0x4a3a7a,0x3a4a5a,0x5a4a3a,0x7a2a5a]),g:R()<.3,m:R()<.16?pick(HC):0,k:R()<.13?pick([0x2a3a6a,0xc83a4a,0x3a7a5a]):0}}))};}
