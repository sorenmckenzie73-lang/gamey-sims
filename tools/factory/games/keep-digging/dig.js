// The way down. Real depths, real things, and the rules of digging. No pictures in here, so it can be tested on its own.
// d is metres below the ground. hard slows a weak drill, heat drains the battery unless you've got cooling
export const SEG=110,W=4.1,STAGES=[
 {n:'The soil',d0:0,d1:15,hard:0,heat:0,gem:1,rock:.55},
 {n:'Under the town',d0:15,d1:250,hard:1,heat:0,gem:2,rock:.8},
 {n:'Caves and mines',d0:250,d1:4200,hard:2,heat:1,gem:3,rock:1},
 {n:'The deep crust',d0:4200,d1:35000,hard:3,heat:2,gem:4,rock:1.1},
 {n:'The upper mantle',d0:35000,d1:410000,hard:4,heat:3,gem:5,rock:1,blob:1},
 {n:'The blue layer',d0:410000,d1:660000,hard:5,heat:3,gem:6,rock:1.15,blob:1},
 {n:'The lower mantle',d0:660000,d1:2890000,hard:5,heat:4,gem:7,rock:1.2,blob:1},
 {n:'The liquid core',d0:2890000,d1:5150000,hard:2,heat:5,gem:8,rock:.8,blob:1,flow:1},
 {n:'The solid core',d0:5150000,d1:6371000,hard:6,heat:6,gem:10,rock:1.3}];
export const END=STAGES.length*SEG,R0=6371000;
const I=(k,d,n,fact,q,a,b,c)=>({k,d,n,fact,q,a:[a,b,c]});
export const FINDS=[
 I('worm',2,'An earthworm','The big ones that come up at night have burrows going down two metres or so. They pull leaves down with them for dinner.','How far down do the big earthworms go?','About 2 metres','About 20 centimetres','About 20 metres'),
 I('ant',7,'An ant city','Leafcutter ants dig nests as deep as a two-storey house is tall. There can be millions of ants and hundreds of rooms.','How many ants can live in one leafcutter nest?','Millions','A few hundred','About ten thousand'),
 I('croc',12,'A crocodile’s den','Nile crocodiles dig themselves tunnels to get out of the heat. Some are said to go 12 metres down. Mind your fingers.','Which of these digs a den up to 12 metres deep?','A crocodile','A fox','A badger'),
 I('skull',20,'The Paris Catacombs','About 20 metres under Paris there are tunnels lined with bones. Around six million people were moved here when the graveyards got full.','What’s 20 metres under the streets of Paris?','The bones of six million people','A lake','A second Eiffel Tower'),
 I('train',116,'A train station','The platforms at Hongyancun station in Chongqing, China are 116 metres down. Bring a book for the escalator.','How far down is the deepest train platform in Chongqing, China?','116 metres','16 metres','1,160 metres'),
 I('root',122,'The roots of a fig tree','A wild fig in South Africa was reported to have roots 122 metres long, going straight down. The tree itself isn’t very big.','How deep did one fig tree’s roots go?','About 120 metres','About 12 metres','About 3 metres'),
 I('fish',240,'A tunnel under the sea','Trains in Japan go through the Seikan Tunnel, 240 metres below sea level. There are fish swimming about 100 metres above the roof.','In Japan, trains run under the sea. How far below sea level do they go?','240 metres','24 metres','2,400 metres'),
 I('well',392,'A well dug by hand','Men with shovels dug the Woodingdean Well in England. It took them four years, night and day, and they finished in 1862.','How deep is the deepest well ever dug by hand?','392 metres','39 metres','92 metres'),
 I('devil',1300,'The devil worm','It’s half a millimetre long and it lives in hot water inside solid rock, in a South African gold mine. Nobody thought an animal could live down here till 2011.','What’s living more than a kilometre down, inside the rock?','A tiny worm','Nothing at all','A blind mole'),
 I('cave',2212,'The bottom of the deepest cave','Veryovkina Cave in Georgia goes down 2,212 metres. The one next door is so close that people still argue about which is deeper.','How deep do the deepest caves go?','About 2.2 kilometres','About 220 metres','About 22 kilometres'),
 I('gold',4000,'The deepest mine','Mponeng is a gold mine in South Africa, about 4 kilometres down. The rock’s so hot that they send ice down to cool the air.','Why do they send ice down the deepest mine?','The rock’s hot enough to burn you','To keep the gold hard','For the drinks'),
 I('plankton',6000,'Very old plankton','Drillers in Russia found tiny fossils of sea creatures more than 6 kilometres down. They were still whole.','What did drillers find 6 kilometres under Russia?','Fossils of tiny sea creatures','A cave full of ice','Oil'),
 I('sub',10900,'As deep as the sea gets','The bottom of the Mariana Trench is nearly 11 kilometres down. If you were in the sea you’d be stopping here.','You’re level with the bottom of the deepest sea. How deep is that?','Nearly 11 kilometres','About 1 kilometre','About 110 kilometres'),
 I('drill',12262,'The deepest hole we’ve made','It’s in Russia. It took about 20 years, it goes down 12,262 metres, and it’s as wide as a dinner plate. From here on nobody’s ever been.','How deep is the deepest hole anyone’s drilled?','About 12 kilometres','About 120 kilometres','About 1,200 kilometres'),
 I('apple',34000,'The end of the crust','That was only the skin. If the Earth was an apple, you’d just have got through the peel.','If the Earth was an apple, how thick would its crust be?','About as thick as the peel','Half the apple','Down to the pips'),
 I('lava',100000,'Where lava starts','Most of the mantle is solid. In a few places, around here, a little of it melts and starts to climb. Some of it ends up coming out of a volcano.','What’s most of the mantle made of?','Solid rock','Lava','Water'),
 I('diamond',160000,'Diamonds','They’re made down here, 150 kilometres or more. The ones in rings came up in very fast eruptions a long time ago.','How deep do most diamonds form?','More than 150 kilometres','About 15 metres','About 1 kilometre'),
 I('olivine',280000,'Green rock','There’s more green in the Earth than you’d think. More than half of the upper mantle is a green mineral called olivine.','You’re inside the upper mantle. What colour’s most of the rock?','Green','Red','Black'),
 I('ring',520000,'Blue rock with water in it','It’s called ringwoodite. In 2014 a bit of it turned up inside a diamond with water locked in the crystal. There could be as much water in this layer as in the oceans.','What’s hidden inside the rock down here?','Water','Air','Gold'),
 I('quake',640000,'The deepest earthquakes','Earthquakes happen all the way down to about 700 kilometres. Below that there are hardly any.','How deep can an earthquake start?','About 700 kilometres','About 7 kilometres','Only near the top'),
 I('nail',1200000,'Rock that moves','The solid rock down here is creeping round and round, a few centimetres a year. Your fingernails grow at about the same speed.','How fast does the rock in the mantle move?','About as fast as fingernails grow','As fast as a snail','It doesn’t move'),
 I('bridge',1900000,'The most common rock in the world','There’s more bridgmanite than any other mineral on Earth. It only got its name in 2014, when somebody found a speck of it in a meteorite.','What’s the most common mineral in the whole Earth?','One hardly anybody’s heard of','Salt','Coal'),
 I('blob',2700000,'Two enormous blobs','There are two lumps of odd, hot rock down here, one under Africa and one under the Pacific. They’re as big as continents, and nobody’s sure what they are.','What’s sitting at the bottom of the mantle, as big as a continent?','Nobody knows for sure','An ocean','An old moon'),
 I('iron',2950000,'A sea of liquid iron','The outer core is melted iron and nickel, over 2,000 kilometres deep. It’s about as runny as water.','What’s the outer core?','Liquid metal','Solid rock','Hot gas'),
 I('compass',3700000,'What makes a compass work','The liquid iron slops about and makes the Earth’s magnetic field. It’s the reason a compass points north, and it keeps off a lot of what the Sun throws at us.','Why does a compass point north?','Liquid iron moving in the core','The North Star pulls it','There’s a magnet at the North Pole'),
 I('flip',4600000,'North and south, the other way round','Every so often the magnetic field flips over. The last time it stayed flipped was about 780,000 years ago. A compass would have pointed south.','What does the Earth’s magnetic field do now and then?','Flips upside down','Switches off for good','Turns into light'),
 I('ball',5200000,'A solid metal ball','It’s hot enough to melt, but it’s being squeezed so hard that it can’t. It’s smaller than the Moon.','The very middle is hotter than the melting point of iron. So why’s it solid?','It’s squeezed too hard to melt','It’s made of ice','It cooled down'),
 I('sun',5800000,'As hot as the Sun','It’s somewhere over 5,000 degrees in here. The outside of the Sun is about the same.','How hot is it in the middle of the Earth?','About as hot as the Sun’s surface','About as hot as an oven','Freezing'),
 I('centre',6371000,'The middle of the Earth','There’s just as much Earth pulling you up as down, and left as right. You don’t weigh anything at all.','What would you weigh at the exact middle of the Earth?','Nothing','A thousand times more','The same as always')];
export const stageAt=y=>Math.max(0,Math.min(8,Math.floor(y/SEG)));
// near the top the ground goes by slowly, further down it goes by in kilometres
export function dOf(y){const i=stageAt(y),s=STAGES[i],u=Math.max(0,Math.min(1,y/SEG-i));return i===0?s.d1*Math.pow(u,1.25):s.d0*Math.pow(s.d1/s.d0,u);}
export function yOf(d){const i=Math.max(0,STAGES.findIndex(s=>d<=s.d1)),s=STAGES[i];return SEG*(i+(i===0?Math.pow(d/s.d1,.8):Math.log(d/s.d0)/Math.log(s.d1/s.d0)));}
export const say=d=>d<1000?`${d<10?d.toFixed(1):Math.round(d)} m`:d<100000?`${(d/1000).toFixed(1)} km`:`${Math.round(d/1000).toLocaleString('en')} km`;
export const FY=FINDS.map(f=>Math.min(END-1.5,yOf(f.d)));{// things too close together are nudged apart so you can get to all of them
 for(let i=1;i<FY.length;i++)if(FY[i]-FY[i-1]<9)FY[i]=FY[i-1]+9;for(let i=FY.length-2;i>=0;i--)if(FY[i+1]-FY[i]<8)FY[i]=FY[i+1]-8;}
export const UP=[{k:'bat',n:'Battery',e:'Dig for longer'},{k:'dr',n:'Drill',e:'Get through hard rock'},{k:'cool',n:'Cooling',e:'Heat drains less power'},{k:'arm',n:'Armour',e:'Take more knocks'},{k:'mag',n:'Magnet',e:'Gems come to you'}],MAX=6;
export const price=l=>Math.round([40,125,290,600,1100,1800][l]??1e9);
// a lift down to each layer, once you've been there and paid for it
export const LIFT=[0,90,210,400,640,940,1300,1700,2200];
const hash=(a,b)=>{let h=Math.imul(a^0x9e3779b9,0x85ebca6b)^Math.imul(b+0x7f4a7c15,0xc2b2ae35);h^=h>>>13;h=Math.imul(h,0x5bd1e995);return((h^h>>>15)>>>0)/4294967296;};
export const ROW=3.1,rows=Math.ceil(END/ROW);
// what's in one row of ground. The same dive always has the same ground
export function row(seed,i){const y=i*ROW;if(i<2||y>END-7)return[];const s=stageAt(y),S=STAGES[s],h=k=>hash(seed*977+i,k),o=[];if(FY.some(f=>Math.abs(f-y)<2.6))return[];
 const g=(h(1)-.5)*2*(W-1.5);// the way through
 if(h(2)<.62*S.rock){const n=1+Math.floor(h(3)*2.4*S.rock);for(let j=0;j<n;j++){const x=(h(10+j)-.5)*2*W,r=.55+h(20+j)*.42;if(Math.abs(x-g)>1.35+r&&!o.some(q=>Math.abs(q.x-x)<q.r+r+.1))o.push({t:S.blob&&h(30+j)<.4?'blob':'rock',x,y:y+(h(40+j)-.5)*.8,r,p:h(50+j)*6.28});}}
 if(h(4)<.5){const n=2+Math.floor(h(5)*3);for(let j=0;j<n;j++)o.push({t:'gem',x:Math.max(-W+.4,Math.min(W-.4,g+Math.sin(j*.9+h(6)*6)*.9)),y:y-.9+j*.62,r:.3});}
 if(i%9===5)o.push({t:'cell',x:Math.max(-W+.6,Math.min(W-.6,(h(7)-.5)*2*W*.85)),y:y+.9,r:.42});
 return o.map((q,j)=>({...q,id:i*16+j}));}
export const side=i=>i===FINDS.length-1?0:(i%2?1:-1)*(1.5+(i*7%5)*.22);
export const bat=u=>16+7*u.bat;
export function dive(seed,from,up){return{seed,from,up:{...up},y:from*SEG,x:0,vx:0,pw:1,hp:3+up.arm,inv:1.2,slow:0,t:0,got:{},coins:0,gems:0,found:[],over:''};}
export const speedOf=(st,up)=>{const k=Math.max(0,STAGES[st].hard-up.dr);return 5.4*(1+.045*up.dr)*Math.max(.3,1-.2*k);};
export const drainOf=(st,up)=>1+.5*Math.max(0,STAGES[st].heat-up.cool);
// one little step. go is where you want to be left to right, fast is held down. have is what's already been found
export function step(D,dt,go,fast,have,ev){if(D.over)return;D.t+=dt;const st=stageAt(D.y),S=STAGES[st];D.inv=Math.max(0,D.inv-dt);D.slow=Math.max(0,D.slow-dt);
 const v=speedOf(st,D.up)*(fast?1.55:1)*(D.slow>0?.35:1);D.y+=v*dt;const tx=Math.max(-W+.5,Math.min(W-.5,go)),flow=S.flow?Math.sin(D.y*.11)*2.1:0,wv=Math.max(-8.5,Math.min(8.5,(tx-D.x)*9));D.vx+=(wv+flow-D.vx)*Math.min(1,dt*14);D.x=Math.max(-W+.45,Math.min(W-.45,D.x+D.vx*dt));
 D.pw-=dt*drainOf(st,D.up)*(fast?1.7:1)/bat(D.up);
 const i0=Math.max(0,Math.floor((D.y-2)/ROW)),pull=.35+D.up.mag*.42;for(let i=i0;i<i0+4;i++)for(const o of row(D.seed,i)){if(D.got[o.id])continue;const ox=o.t==='blob'?o.x+Math.sin(D.t*1.3+o.p)*.55:o.x,q=Math.hypot(ox-D.x,o.y-D.y);
  if(o.t==='gem'){if(q<.75+pull){D.got[o.id]=1;D.gems++;D.coins+=S.gem;ev?.push(['gem',ox,o.y,o.id]);}}else if(o.t==='cell'){if(q<.95+pull*.5){D.got[o.id]=1;D.pw=Math.min(1,D.pw+3.5/bat(D.up));ev?.push(['cell',ox,o.y,o.id]);}}
  else if(q<o.r+.46&&D.inv<=0){D.hp--;D.inv=1.3;D.slow=.45;D.got[o.id]=1;ev?.push(['hit',ox,o.y,o.id]);if(D.hp<=0){D.over='broken';return;}}}
 for(let i=0;i<FINDS.length;i++)if(!D.found.includes(i)&&!have.includes(i)&&Math.abs(FY[i]-D.y)<1.7&&Math.abs(side(i)-D.x)<1.75){D.found.push(i);D.coins+=15+12*st;ev?.push(['find',side(i),FY[i],i]);}
 if(D.y>=END-1.6){D.y=END-1.6;D.over='centre';return;}if(D.pw<=0){D.pw=0;D.over='flat';}}
