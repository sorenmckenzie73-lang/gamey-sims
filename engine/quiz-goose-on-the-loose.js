import{a as _}from"./quiz-chunk-MJA74MUU.js";import{b as he,c as Q,e as X,f as fe,h as ce,j as U,l as L,n as pe,p as Z,r as x,s as de,w as ue,x as me}from"./quiz-chunk-SR2PBWWV.js";var{sin:f,cos:Je,PI:H,min:V,max:K,abs:M,floor:Ee}=Math,G=1.75;function be(e,t){let{B:a,S:m,C:h,N:W,L:g,G:b,still:l,add:c}=e,w=t.s;t.sun(16773328,2.7,[-7,13,10],15,15398655,10127978,.95),t.bits(60);let P={sky:["#4bb4ec","#b8e8fa","#fdf3dc"]};e.sky(...P.sky);let y=a(w,240,.3,40,g(3125976,.12),0,-.35,-28,.02);y.castShadow=!1;let E=a(w,240,.05,.5,g(16777215,.5),0,-.16,-8.1,.02);E.castShadow=!1;let z=e.tex(256,128,(o,s,i)=>{o.fillStyle="#f3dcae",o.fillRect(0,0,s,i),o.fillStyle="#e6cb96",o.fillRect(0,0,6,i),o.fillRect(128,64,6,64),o.fillRect(0,62,s,5)},[60,1]),We=a(w,240,.4,3.4,e.skin(z,.55),0,-.2,.4,.02);a(w,240,.34,.35,16777215,0,-.16,2.15,.06);let Ae=e.tex(256,64,(o,s,i)=>{o.fillStyle="#6d7488",o.fillRect(0,0,s,i),o.fillStyle="#ffe9a8",o.fillRect(40,28,130,9);for(let p=0;p<60;p++)o.fillStyle=p%2?"#646b7e":"#777e92",o.fillRect(p*47%s,p*29%i,3,3)},[50,1]);a(w,240,.3,8,e.skin(Ae,.7),0,-.35,6.2,.02);let ae=a(w,240,.4,6,8376162,0,-.24,-4.2,.02);ae.castShadow=!1;let I=[{c:16747114,roof:12076092,door:3116984},{c:5620416,roof:14704700,door:16761402},{c:16764746,roof:4161472,door:14698586},{c:16095936,roof:8017592,door:3844200},{c:9425002,roof:13130298,door:9063096},{c:7645424,roof:15769658,door:15227466},{c:16756848,roof:3840656,door:4877008}].map((o,s)=>c(l(i=>{e.house(i,0,0,{...o,k:s,w:3+s%3*.35,h:2.4+s%2*.7,tall:s%3*.2}),s%2?e.bush(i,-2.05,.9,.7):(e.flower(i,2,0,.9,16734858),e.flower(i,2.25,0,1.1,16765498))}),0,0,-2.7)),ke=[0,1,2,3].map(o=>c(l(s=>e.palm(s,0,0,1.05+o*.06)),0,0,-1.5)),ve=[0,1,2].map(()=>c(l(o=>{h(o,.07,.1,3,2898522,0,1.5,0),m(o,.24,16773808,0,3.1,0),h(o,.2,.12,.16,2898522,0,2.86,0),h(o,.2,.24,.2,2898522,0,.1,0)}),0,0,-.75)),Te=c(l(o=>{a(o,46,.4,8,8376162,0,-.2,13.6,.02),a(o,46,.36,1.1,16773848,0,-.17,9.6,.05);for(let s=0;s<14;s++)e.bush(o,-19.5+s*3+f(s*3)*.4,11+f(s*5)*.5,.95+f(s*2)*.15,[5747802,7127130,4169824][s%3]);for(let s=0;s<26;s++)e.flower(o,-20+s*1.6,0,10.45+f(s*7)*.2,[16734858,16765498,16777215,16747066][s%4],1.4)})),N=c(l(o=>{a(o,3,.75,1.5,15220810,0,.62,0,.28),a(o,1.7,.7,1.3,16777215,-.1,1.2,0,.25);for(let s of[-1,1]){a(o,.72,.42,.06,9425130,-.5,1.22,s*.64,.05),a(o,.62,.42,.06,9425130,.3,1.22,s*.64,.05);for(let i of[-.95,.95]){let p=h(o,.36,.36,.26,2761784,i,.36,s*.68);p.rotation.x=H/2;let d=h(o,.18,.18,.28,14673650,i,.36,s*.68);d.rotation.x=H/2}}for(let s of[-.45,.45])m(o,.13,16773296,1.5,.7,s)})),$=l(o=>{for(let s=0;s<9;s++)m(o,3.4,s%2?6930538:5746784,s*8-32,-1.6,s%3*2,1.5,.8,1)},.6);c($,0,0,-34),$.castShadow=!1;let oe=c(l(o=>{a(o,2.4,.5,.9,15220810,0,.1,0,.2),h(o,.05,.05,2.6,16777215,0,1.5,0);let s=W(o,1,2,16777215,.45,1.6,0,3);s.scale.z=.1}),0,-.1,-14),Se=[0,1,2,3].map(o=>e.cloud(o*11,8.2+o%2*1.8,-19,1.25-o*.12)),C=c(l(o=>{e.house(o,0,0,{c:15222874,roof:8014388,door:16762938,w:3.6,h:3,tall:.3,k:1})}),0,0,-2.4),$e=a(b(0,0,0,C),1.4,.06,.8,13138490,-.86,.06,1.9),qe=e.tex(256,96,(o,s,i)=>{o.fillStyle="#fff6dc",o.fillRect(0,0,s,i),o.fillStyle="#b8303c",o.font='68px "Lilita One",Rubik',o.textAlign="center",o.textBaseline="middle",o.fillText("HOME",s/2,i/2+4)}),De=a(C,1.7,.62,.12,e.skin(qe,.4),0,2.6,1.34,.05),S=e.kid(w,0,0,1,.92),F=e.goose(w,0,0,1.05,.86),O=c(l(o=>{e.fence(o,-1.2,1.2,0,16249052,1.5);for(let s of[-1.35,1.35])a(o,.28,2,.28,10115632,s,1,0),m(o,.22,16762938,s,2.1,0)}),0,0,.9,H/2);O.visible=!1;let A=0,k=-4,r=null,v=0,q=0,te=0,se=-1,He=o=>{o!==te&&(te=o,e.sky(...o?["#0c1440","#27387e","#5a5aa0"]:P.sky),t.hemi.intensity=o?.5:.95,t.d.intensity=o?1.1:2.7,t.d.color.set(o?10137855:16773328),t.r.toneMappingExposure=o?1.15:1)};return(o,s,i,p)=>{He(!!(p.level?.night&&!p.menu));let d=i&&!p.menu&&i.p!=null,ie=1;if(d){let n=1-Math.exp(-s*6);M(i.p-A)>14&&(A=i.p),M(i.q-k)>14&&(k=i.q),A+=(i.p-A)*n,k+=(i.q-k)*(1-Math.exp(-s*9)),ie=i.stop===1?0:1}else A=o*1.2,k=A-2.05-f(o*.9)*.35;let D=d&&i.fall?1:0;q+=(D-q)*V(1,s*9),v+=s*11*ie*(1-q);let j=A*G,ne=k*G;S.position.set(j,M(f(v))*.14*(1-q)+q*.35,1.05),S.rotation.set(0,H/2-.55,0),S.rotation.x=q*1.25,S.legs.forEach((n,u)=>n.rotation.x=f(v+u*H)*.95*(1-q)),S.arms.forEach((n,u)=>n.rotation.x=u?-1.35+f(v)*.12:f(v)*.9),S.head.rotation.y=-.35-(A-k<3?.75:0)*(.5+.5*f(o*2.2)),F.position.set(ne,M(f(v*.8))*.12+.2,1.1),F.rotation.set(0,H/2-.3,f(v*.8)*.13);let Me=K(0,f(o*2.6))**6;F.lo.rotation.x=.1+Me*.5,F.neck.rotation.x=.16+f(v*.8)*.06,e.life(F,o,2),e.life(S,0,1);let Ge=V(8,K(0,A-k)),Y=(j+ne)/2+.4,Be=K(5.4,Ge*G+3.6);r=r==null||!d||M(r-Y)>20?Y:r+(Y-r)*V(1,s*4);let Re=d?p.low?[.17,.06,.8,.46]:p.slim?[0,.09,1,.32]:[.14,.07,.72,.47]:p.area;e.look({at:[r,1.55,0],from:[.06,.24,1],w:d?Be:5.6,h:d?3.5:3.6,area:Re,fov:28}),t.d.position.set(r-7,13,10),t.d.target.position.set(r,0,0),t.d.target.updateMatrixWorld();for(let n of[y,E,ae,$])n.position.x=r;Te.position.x=Math.round(r/6)*6;{let n=o*7.5%90;N.visible=n<60,N.position.set(r+30-n,.02,5.4),N.rotation.y=H}We.position.x=Ee(r/4)*4;let le=I.length*4.35,B=i?.far;for(let n=0;n<I.length;n++){let u=n*4.35,T=u+Math.round((r-u)/le)*le;I[n].position.x=T,I[n].visible=!(d&&B&&M(T-(B+1.6)*G)<4.1)}ke.forEach((n,u)=>{let T=u*7.6+2.1,re=30.4;n.position.x=T+Math.round((r-T)/re)*re,n.visible=!(d&&B&&M(n.position.x-(B+1.6)*G)<3),n.rotation.z=f(o*.8+u)*.02}),ve.forEach((n,u)=>{let T=u*10.2+4.3;n.position.x=T+Math.round((r-T)/30.6)*30.6}),Se.forEach((n,u)=>{n.position.x=r-22+((u*11+o*.5+400-r*.12)%46+46)%46}),oe.position.x=r-20+(o*.6+12)%44,oe.rotation.z=f(o)*.05,C.visible=!!(d&&B),C.visible&&(C.position.x=(B+1.6)*G);let J=d&&i.gates?.find(n=>n===i.p&&!(i.open||[]).includes(n));O.visible=J!=null&&J!==!1,O.visible&&(O.position.x=(J+.75)*G),d&&D&&se!==1&&t.burst(j,.5,1.4,14,[16777215,15777912,7127626],3),se=D}}var we=`What colour is a banana when it's ripe?|Yellow|Blue|Purple
How many legs does a dog have?|Four|Two|Six
What do cows drink?|Water|Milk|Tea
What's frozen water called?|Ice|Glass|Steam
Which is bigger, a mouse or a horse?|A horse|A mouse|Same size
How many wheels does a car have on the road?|Four|Three|Six
What's 10 plus 5?|15|14|20
What colour do you get from red and yellow?|Orange|Green|Purple
How many hours are in a day?|24|12|60
Where does the Sun come up?|In the east|In the west|In the north
What's a baby dog called?|A puppy|A kitten|A cub
How many months are in a year?|12|10|14
What do bees make?|Honey|Milk|Bread
Which animal says moo?|A cow|A pig|A hen
What comes after Tuesday?|Wednesday|Thursday|Monday
How many sides does a square have?|Four|Five|Three
What's the capital of England?|London|Leeds|Liverpool
Which planet is called the red planet?|Mars|Venus|Saturn
How many legs does a spider have?|Eight|Six|Ten
What do pandas mostly eat?|Bamboo|Fish|Honey
What's the first letter of the Greek alphabet?|Alpha|Beta|Omega
What do you call frozen rain that falls in lumps?|Hail|Sleet|Dew
What's a female lion called?|A lioness|A tigress|A vixen
How many pence are in a pound?|100|10|50
What's the capital of Italy?|Rome|Milan|Naples
Which big cat has stripes?|A tiger|A lion|A leopard
What's a baby cat called?|A kitten|A calf|A chick
What do you put a letter in?|An envelope|A saucepan|A sock
What's 9 times 3?|27|24|21
What colour are emeralds?|Green|Red|Blue
What colour are rubies?|Red|Green|Clear
How many strings does a normal guitar have?|Six|Four|Eight
What's the capital of Germany?|Berlin|Munich|Bonn
What do tadpoles turn into?|Frogs|Fish|Snails
Which bird is the symbol of peace?|A dove|A crow|A robin
What's the opposite of north?|South|East|West
What does a thermometer measure?|Heat|Weight|Speed
Which sport has a scrum?|Rugby|Tennis|Golf
What's a baby cow called?|A calf|A foal|A lamb
What's a baby horse called?|A foal|A calf|A pup
How many players are in a tennis singles match?|Two|Four|One
Which animal keeps its baby in a pouch?|A kangaroo|A bear|A goat
How many zeros are in a thousand?|Three|Two|Four
What's the capital of Egypt?|Cairo|Giza|Luxor
What do you call a house made of snow?|An igloo|A tepee|A yurt
What language do most people speak in Brazil?|Portuguese|Spanish|French
What language do they speak in Mexico, mostly?|Spanish|Portuguese|Italian
Which is the coldest continent?|Antarctica|Europe|Asia
Which fruit do you make wine from?|Grapes|Plums|Lemons
What's a doctor for animals called?|A vet|A dentist|A baker
What do you call a baby swan?|A cygnet|A gosling|A leveret
What do you call a baby goose?|A gosling|A duckling|A cygnet
What's a female sheep called?|A ewe|A ram|A sow
What's a female pig called?|A sow|A mare|A ewe
What's a male deer called?|A stag|A ram|A boar
What's a female fox called?|A vixen|A doe|A hen
What's half of 90?|45|40|50
What's 12 times 12?|144|124|142
What's 100 take away 37?|63|67|73
How many sides does a pentagon have?|Five|Six|Eight
How many sides does a hexagon have?|Six|Seven|Five
How many years are in a century?|100|10|1,000
How many years are in a decade?|10|20|100
What's the capital of Spain?|Madrid|Lisbon|Seville
What's the capital of Portugal?|Lisbon|Porto|Madrid
What's the capital of Greece?|Athens|Sparta|Corfu
What's the capital of Ireland?|Dublin|Cork|Belfast
What's the capital of Scotland?|Edinburgh|Glasgow|Dundee
What's the capital of Wales?|Cardiff|Swansea|Bangor
What's the capital of Japan?|Tokyo|Kyoto|Osaka
What's the capital of Russia?|Moscow|Minsk|Kazan
What's the capital of Norway?|Oslo|Bergen|Stockholm
What's the capital of Sweden?|Stockholm|Oslo|Malmo
What's the capital of Cuba?|Havana|Santiago|Kingston
What's the capital of Barbados?|Bridgetown|Castries|Nassau
What's the capital of The Bahamas?|Nassau|Bridgetown|Freeport
Which country has the Great Wall?|China|Japan|India
Which country has the Taj Mahal?|India|Iran|Turkey
Which country has the Eiffel Tower?|France|Belgium|Spain
Which country is Mount Fuji in?|Japan|China|Nepal
Which city has Big Ben?|London|York|Bath
Which country gave us sushi?|Japan|Thailand|Korea
Which country gave us tacos?|Mexico|Spain|Chile
What's a dried plum called?|A prune|A raisin|A fig
What are crisps made from?|Potatoes|Wheat|Rice
What's the main thing in an omelette?|Eggs|Cheese|Flour
Which vegetable makes you cry?|An onion|A leek|A carrot
What do you call a person who makes bread?|A baker|A butcher|A brewer
What do you call a person who cuts meat?|A butcher|A baker|A tailor
What's the largest animal alive?|The blue whale|The elephant|The giant squid
Which bird can't fly but swims very well?|A penguin|A pelican|A puffin
What is a group of fish called?|A shoal|A pack|A flock
What is a group of wolves called?|A pack|A herd|A pride
What is a group of geese on the ground called?|A gaggle|A murder|A litter
How many bones does a shark have?|None|206|About 50
Which side of a boat is port?|Left|Right|The back
Which side of a boat is starboard?|Right|Left|The front
What's the front of a ship called?|The bow|The stern|The helm
What's the back of a ship called?|The stern|The bow|The deck
Which gas do we breathe out?|Carbon dioxide|Helium|Hydrogen
What's the nearest star to Earth?|The Sun|The Pole Star|Sirius
What goes round the Earth once a month?|The Moon|The Sun|Mars
How many colours are usually said to be in a rainbow?|Seven|Five|Nine
Which colour is at the top of a rainbow?|Red|Violet|Green
What's the tenth month?|October|September|November
Which month has the fewest days?|February|April|June
What's a shape with no corners?|A circle|A square|A kite
What do carpenters work with?|Wood|Bricks|Wool
What does a cobbler mend?|Shoes|Roads|Clocks
How many cards are in a pack without jokers?|52|50|54
How many spots are there on a die?|21|18|24
What's the highest number on a normal die?|Six|Eight|Ten
Which chess piece do you have to protect?|The king|The queen|The rook
What's a score of 40 all called in tennis?|Deuce|Love|Match
How many holes are on a full golf course?|18|9|21
What do you call the ends of the Earth?|The poles|The caps|The tips
What is the past tense of go?|Went|Goed|Gone to
What's the plural of goose?|Geese|Gooses|Goosen
Which word means very old?|Ancient|Recent|Modern
What does a.m. mean?|Before noon|After noon|After midnight only
Which ocean is between Africa and Australia?|The Indian|The Atlantic|The Arctic
Which ocean is between America and Europe?|The Atlantic|The Pacific|The Indian
What is the study of stars called?|Astronomy|Astrology|Geology
What's the biggest continent?|Asia|Africa|Europe
What do silkworms eat?|Leaves|Silk|Fish
Who was turned into a real boy?|Pinocchio|Peter Pan|Tom Thumb
How many dwarfs did Snow White live with?|Seven|Six|Nine
Who slept for a hundred years?|Sleeping Beauty|Cinderella|Goldilocks
Whose porridge did Goldilocks eat?|Three bears'|Three pigs'|Her gran's
What did Humpty Dumpty fall off?|A wall|A horse|A roof
What did Jack and Jill go up the hill for?|Water|Coal|Sheep
Which reptile carries its house?|A tortoise|A gecko|A snake
Which insect glows at night?|A firefly|A wasp|A moth
How many wings does a bee have?|Four|Two|Six
How many humps does a dromedary camel have?|One|Two|None
`;var xe=`@font-face{font-family:"Lilita One";src:url(fonts/lilita-one-latin-400-normal.woff2) format("woff2");font-display:swap}
.q-goose-on-the-loose{--paper:#fff6df;--go:#f4b52e;--ink:#26222e;--no:#d9553f}.q-goose-on-the-loose .q-title h1{color:#fff;-webkit-text-stroke:9px #26222e;paint-order:stroke fill;transform:rotate(-3deg);line-height:.88}.q-goose-on-the-loose .q-title h1 small{font-size:.45em;display:block;color:#f4b52e}.q-goose-on-the-loose .q-title p{background:#fff6df;border:3px solid;border-radius:20px 20px 20px 3px;padding:10px 15px;display:inline-block}.q-goose-on-the-loose .q-home{align-items:start}
.q-goose-on-the-loose .q-stage{justify-content:flex-end;padding-bottom:26px}.gl-c{width:min(760px,100%);background:#fff6df;border:4px solid;border-radius:18px 14px 20px 13px;padding:16px 18px 20px;display:grid;gap:14px;box-shadow:6px 8px 0 #0004}.gl-o{grid-template-columns:repeat(3,1fr)}.gl-o.n4{grid-template-columns:1fr 1fr}.gl-r{margin:0 0 60px;font:400 clamp(44px,9vw,86px)/1 "Lilita One",Rubik,sans-serif;color:#fff;-webkit-text-stroke:9px #26222e;paint-order:stroke fill}
.gl-b{position:relative;width:min(280px,24vw);height:20px;align-self:center;border-bottom:5px solid #26222e;margin-right:8px}.gl-b i{position:absolute;bottom:-9px;width:16px;height:16px;margin-left:-8px;border:3px solid #26222e;border-radius:50%;background:#f4b52e;transition:left .3s}.gl-b .z{background:#fff}
@media(min-width:1000px){.q-goose-on-the-loose .q-stage{padding-left:20%;padding-right:20%}}
.slim .gl-b{width:24vw}.slim.q-goose-on-the-loose .q-stage{padding-bottom:104px}.slim .gl-o,.slim .gl-o.n4{grid-template-columns:1fr;gap:9px}.slim .gl-c{gap:10px;padding:12px 12px 16px}.low .gl-o{grid-template-columns:repeat(3,1fr)}.low .gl-o.n4{grid-template-columns:1fr 1fr}.low.q-goose-on-the-loose .q-stage{padding-bottom:8px}.low .gl-c{gap:8px;padding:9px 12px 12px}
.q-app.q-goose-on-the-loose{--rim:#f0a52a;--rim2:#a85f0c;--t1:#fff;--t2:#ff8f2a;--t3:#b8481a;--t4:#ffe14a}.q-goose-on-the-loose .q-title h1 small{text-shadow:0 1px 0 #b8481a,0 2px 0 #b8481a,0 3px 0 #b8481a,0 4px 0 #b8481a}.gl-r.gl-r{-webkit-text-stroke:0;text-shadow:0 2px 0 #ff8f2a,0 4px 0 #ff8f2a,0 6px 0 #b8481a,0 8px 0 #b8481a,0 16px 24px #0008}
.gl-b.gl-b{border:0;height:14px;border-radius:8px;background:linear-gradient(#1d1638,#40336a);box-shadow:inset 0 2px 4px #0008,0 1px 0 #fff6}.gl-b i{bottom:-6px;width:26px;height:26px;margin-left:-13px;border:0;box-shadow:inset 0 2px 0 #fff9,0 3px 6px #0007;background:linear-gradient(#ffe27a,#f59a12)}.gl-b .z{background:linear-gradient(#fff,#cfd8ea)}
`;document.head.append(Object.assign(document.createElement("style"),{textContent:xe}));var Le=we.trim().split(`
`).map(e=>{let[t,a,m,h]=e.split("|");return{id:"k"+t,q:t,r:a,w:[m,h],lv:1}}),Pe=_.filter(e=>e.lv===2&&e.q.length<62&&e.r.length<20).map(e=>({...e,w:e.w.slice(0,2)})),Ie=_.filter(e=>e.lv===3&&e.q.length<70).map(e=>({...e,w:e.w.slice(0,3)})),Oe=["Down the Lane","Past the Bakery","Market Day","The Sea Wall","School Gate","Fish Street","Gran\u2019s Yard","The Long Hill","Bus Stop","Mango Walk","The Pier","Church Road","Round the Houses","The Cricket Ground","Puddle Lane","Harbour Steps","Two Bridges","The Back Way","Carnival","Rain Coming","The Railway","Night Market","Storm Drain","All the Way Home"],ze=Oe.map((e,t)=>({name:e,far:12+ce(t*.8),v:.135+t*.0062,gap:4-(t>14?1:0),gates:t<3?[]:t<12?[.45]:[.3,.65],wet:t>=14&&t%3===2,night:t===21||t===23,mid:L((t-4)/16,0,.8),note:t<3?"":t<12?"One gate":"Two gates"})),Ne=0,ge=-4,ye=0,R=e=>{let t=e.s,a=t.far;e.slots(`<span class="gl-b" aria-hidden="true"><i class="y" style="left:${L(t.p/a,0,1)*100}%"></i><i class="z" style="left:${L((t.q+4)/(a+4),0,1)*100*(t.p/a+0)}%"></i></span><span class="q-slot">${fe(0,t.far-t.p)} <small>to go</small></span>`);let m=he(".gl-b .z");m&&(m.style.left=L(t.q/a,-.02,1)*100+"%")};async function ee(e,t,a=3,{teach:m}={}){await e.quiet();let h=pe([t.r,...t.w.slice(0,a-1)]);e.ui(`<div class="gl-c"><p class="q-q">${Z(t.q)}</p><div class="q-opts gl-o n${a}">${h.map((l,c)=>`<button type="button" class="q-o" data-o="${c}"><i>${c+1}</i><span>${Z(l)}</span></button>`).join("")}</div></div>`),e.V.drop(),e.read(t.q);let W=Q(".q-o",e.stage);e.focus(".q-o");let g=await e.choose(W),b=h[g.i]===t.r;return W.forEach(l=>l.disabled=!0),W[h.indexOf(t.r)].classList.add("ok"),b||(W[g.i].classList.add("no"),e.miss(t.q,t.r)),x[b?"pop":"wrong"](),await e.quiet(),{ok:b,secs:g.secs}}de({slug:"goose-on-the-loose",title:"Goose on the Loose",font:"Lilita One",show:"quick",unit:"street",lines:ue.goose,voiced:me,levels:ze,build:be,logo:"Goose <small>on the</small> Loose",sub:"You picked up a sandwich. It was his. He\u2019s seen you.",goal:"Get home down all 24 streets with the sandwich.",ending:"You\u2019ve been chased down 24 streets for a cheese sandwich. You ate it at the last gate. It was dry.",how:["Answer to run. Every right answer\u2019s a step towards home.","If you\u2019re wrong, you trip, and he keeps coming.","Three right in a row gets you a jump: two steps at once.","At a gate, you can try a hard question for a three step shortcut, or climb over and lose a moment.","If he catches you, he gets the sandwich back. Three stars if you\u2019ve got plenty of road between you."],keys:"<b>Keyboard:</b> 1, 2 and 3 to answer, P to pause. <b>Gamepad:</b> stick and A.",song:{bpm:148,root:174.6,bass:[0,null,7,null,0,null,7,null,5,null,12,null,7,null,2,null],tune:[0,4,7,4,9,7,4,null,0,4,7,4,5,2,null,null,5,9,12,9,7,4,0,null,2,5,7,5,4,null,0,null],type:"square",chop:1,maj:1},challenges:[["home","Get home once"],["far","Get home with six steps between you"],["ten","Ten right in a row"],["gate","Win a shortcut"],["clean","Get home without tripping"]],daily:e=>({name:"Today\u2019s street",far:20,v:.2,gap:4,gates:[.5],mid:.4,seed:e}),after(e,t,a){a&&(e.won("home"),t.gap>=6&&e.won("far"),e.s.trips||e.won("clean"))},async teach(e){Object.assign(e.s,{p:0,q:-3,far:30}),R(e),await e.say("hi","shocked"),e.say("how","point");for(let t of[{q:"What\u2019s in the sandwich?",r:"Cheese",w:["A shoe","Tuesday"]},{q:"Who\u2019s behind you?",r:"A goose",w:["A bus","Nobody. Look."]}])for(;;){if((await ee(e,t)).ok){e.s.p++,R(e),await e.wait(.5);break}e.s.fall=1,await e.wait(.8),e.s.fall=0}await e.say("look"),e.s={},ye=0,ge=-4},async play(e,t){let a=e.s;a.p==null&&Object.assign(a,{p:0,q:-t.gap,far:t.far,gates:t.gates.map(l=>U(l*t.far)),open:[],st:0,trips:0}),e.resumed||(ye=0,ge=-t.gap,Ne=0),R(e);let m=null,h=0,W=0;e.resumed||(e.ui('<p class="gl-r">Ready?</p>'),e.say("hi","shocked"),await e.wait(e.i<2?2.2:1.2)),e.ui('<p class="gl-r">Run!</p>'),x.honk(),await e.wait(.45);let g=l=>{a.stop||(a.q+=t.v*(e.D.hush?1:e.V.busy?e.ask?.4:.15:2)*l*(a.p-a.q>7?1.7:a.p-a.q>5?1.25:1),(W+=l)>.25&&(W=0,R(e)),a.p-a.q<1.7&&!h?(h=1,x.honk(),e.say("near","shocked")):a.p-a.q>2.6&&(h=0),a.q>=a.p-.15&&(a.stop=1,e.ticks.delete(g),m?.(),e.abort?.()))};for(e.ticks.add(g),a.stop=0;a.p<a.far&&!a.stop;){e.keep();let l=a.gates.find(y=>y===a.p&&!a.open.includes(y));if(l!=null){a.stop=2,e.ui('<div class="gl-c"><p class="q-q">A gate!</p><div class="q-opts"><button type="button" class="q-o" data-o="0"><i>1</i><span>Hard question. Three steps if you\u2019re right.</span></button><button type="button" class="q-o" data-o="1"><i>2</i><span>Climb over it. Lose a moment.</span></button></div></div>'),e.say("gate","point"),e.focus(".q-o");let y=await e.choose(Q(".q-o",e.stage));if(a.open.push(l),a.stop=0,y.i===1){x.whoosh(),e.ui('<p class="gl-r">Over you go</p>'),await e.wait(1.3);continue}let E=e.pick(Ie,1)[0];e.saw(E.id);let z=await ee(e,E,4);if(a.stop)break;z.ok?(a.p=X(a.far,a.p+3),x.right(),e.won("gate"),a.st++):(a.trips++,a.st=0,a.fall=1,x.squelch(),await e.wait(1.5),a.fall=0),R(e);continue}let c=Math.random()<t.mid?Pe:Le,w=e.pick(c,1)[0];e.saw(w.id);let P=await ee(e,w);if(a.stop)break;if(P.ok){a.st++;let y=a.st%3===0?2:1;a.p=X(a.far,a.p+y),y===2&&x.whoosh(),a.st===10&&e.won("ten"),a.st%5===0&&e.react("streak"),R(e),await e.wait(.28)}else a.st=0,a.trips++,a.fall=1,x.squelch(),Math.random()<.5&&e.react("wrong"),await e.wait(1.35),a.fall=0}e.ticks.delete(g);let b=U((a.p-a.q)*10)/10;e.ui(""),a.p>=a.far?(a.stop=2,a.p=a.far+1.4,x.right(),await e.wait(1.1),e.finish({gap:b,stars:b>=5?3:b>=3?2:1,title:"Home!",text:`He was ${b.toFixed(1)} steps behind you.${b<5?" Five steps or more is three stars.":""}`,say:"safe"})):(x.honk(),a.fall=1,await e.wait(1.2),e.finish({gap:b,stars:0,title:"He got you",text:`You were ${a.far-a.p} ${a.far-a.p===1?"step":"steps"} from the door. He ate it in front of you.`,say:"got"}))}});
