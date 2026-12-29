import{a as E,b as q,c as R,d as L,e as G,f as W,g as P,h as I,k as K}from"./quiz-chunk-BN7B4CP4.js";import"./quiz-chunk-EC3FTYZB.js";import{c as T,k as D,l as C}from"./quiz-chunk-6TWUHY6F.js";import{e as k,f as F,h as A,k as H}from"./quiz-chunk-FZVQKVIQ.js";var z=`Sunflower|Sun|Tulip|1
Football|Foot|Soccer ball|1
Snowman|Snowflake|Man|1
Butterfly|Butter|Fly|1
Starfish|Star|Fish|1
Cupcake|Teacup without handle|Birthday cake|1
Handbag|Raised hand|Shopping bags|1
Horseshoe|Horse|Mans shoe|1
Raincoat|Cloud with rain|Coat|1
Sunglasses|Sun|Glasses|1
Snowball|Snowflake|Soccer ball|1
Doorbell|Door|Bell|1
Fireman|Fire|Man|1
School bus|School|Bus|1
Hot dog|Hot face|Dog|1
Treehouse|Deciduous tree|House|1
Basketball|Basket|Volleyball|1
Rainbow|Cloud with rain|Ribbon|2
Teapot|Teacup without handle|Pot of food|1
Jellyfish|Custard|Fish|2
Toothbrush|Tooth|Paintbrush|1
Bookworm|Books|Worm|1
Eyeball|Eye|Soccer ball|1
Cowboy|Cow|Boy|1
Ladybird|Woman|Bird|1
Firefly|Fire|Fly|1
Dragonfly|Dragon face|Fly|1
Houseboat|House|Sailboat|2
Lighthouse|Light bulb|House|1
Greenhouse|Green circle|House|2
Doghouse|Dog|House|1
Honeymoon|Honey pot|Crescent moon|2
Peanut|Pea pod|Nut and bolt|2
Catfish|Cat|Fish|1
Earring|Ear|Ring|1
Eggplant|Egg|Potted plant|2
Pancake|Cooking|Birthday cake|2
Keyhole|Key|Hole|1
Manhole|Man|Hole|2
Cookbook|Cook|Closed book|2
Notebook|Musical note|Closed book|2
Bookcase|Books|Briefcase|2
Armchair|Flexed biceps|Chair|2
Wheelchair|Wheel|Chair|1
Toothpick|Tooth|Pick|2
Tooth fairy|Tooth|Person fairy|2
Crab apple|Crab|Red apple|2
Foxglove|Fox|Gloves|2
Eggcup|Egg|Teacup without handle|1
Teaspoon|Teacup without handle|Spoon|1
Bow tie|Ribbon|Necktie|1
Penknife|Pen|Kitchen knife|2
Pineapple|Evergreen tree|Red apple|2
Piggy bank|Pig|Bank|1
Banknote|Bank|Musical note|2
Key ring|Key|Ring|1
Cowbell|Cow|Bell|1
Bluebell|Blue circle|Bell|2
Buttercup|Butter|Teacup without handle|2
Raindrop|Cloud with rain|Droplet|1
Rock star|Rock|Star|1
Seahorse|Water wave|Horse|1
Seashell|Water wave|Spiral shell|1
Watermelon|Droplet|Melon|2
Bed bug|Bed|Beetle|1
Sun hat|Sun|Womans hat|1
Moonlight|Crescent moon|Light bulb|2
Starlight|Star|Light bulb|2
Horsefly|Horse|Fly|2
Cheeseburger|Cheese wedge|Hamburger|1
Bus stop|Bus|Stop sign|1
Snowshoe|Snowflake|Mans shoe|2
Milkman|Glass of milk|Man|2
Earphone|Ear|Mobile phone|1
Firewood|Fire|Wood|1
Fish and chips|Fish|French fries|1
Fingerprint|Index pointing up|Footprints|2
Sandcastle|Desert|Castle|2
Ice cube|Ice|Game die|3
Swordfish|Dagger|Fish|2
Bulldog|Ox|Dog|2
Spaceman|Milky way|Man|2
Boxing ring|Boxing glove|Ring|2
Crown jewels|Crown|Gem stone|3
Birdhouse|Bird|House|1
Birdbath|Bird|Bathtub|1
Housefly|House|Fly|1
Apple pie|Red apple|Pie|1
Banana bread|Banana|Bread|1
Garlic bread|Garlic|Bread|1
Cheesecake|Cheese wedge|Birthday cake|1
Carrot cake|Carrot|Birthday cake|1
Peanut butter|Peanuts|Butter|1
Fishcake|Fish|Birthday cake|1
Teabag|Teacup without handle|Shopping bags|1
Fireball|Fire|Soccer ball|1
Handball|Raised hand|Volleyball|1
Bellboy|Bell|Boy|2
Seabed|Water wave|Bed|2
Flowerbed|Tulip|Bed|2
Campfire|Tent|Fire|2
Rocking chair|Rock|Chair|2
Tiger shark|Tiger|Shark|1
Sea lion|Water wave|Lion|2
Snow leopard|Snowflake|Leopard|2
Spider monkey|Spider|Monkey|1
Sun bear|Sun|Bear|1
Tree frog|Evergreen tree|Frog|1
Fire ant|Fire|Ant|1
Bullfrog|Ox|Frog|3
Moonwalk|Crescent moon|Footprints|3
Catwalk|Cat|Footprints|2
Moon rock|Crescent moon|Rock|1
Eggshell|Egg|Spiral shell|2
House plant|House|Potted plant|1
Bell pepper|Bell|Hot pepper|2
Pigpen|Pig|Pen|2
Corn dog|Ear of corn|Dog|2
Hot chocolate|Hot face|Chocolate bar|1
Elephant seal|Elephant|Seal|2
`;var O=`.q-guess-the-word{--rim:#2546d8;--rim2:#16288c;--t1:#fff;--t2:#181230;--t3:#181230;--disp-w:400;--sky:#2546d8}
`;var Y=e=>e.toLowerCase().replace(/[^a-z0-9]+/g,"-"),V=z.trim().split(`
`).map(e=>{let[o,t,l,u]=e.split("|");return{id:o,w:o,a:Y(t),b:Y(l),lv:+u}}),N=e=>/[a-z]/i.test(e),_=["First Letters","Two Halves","Snap","Stick Together","Easy Does It","Double Up","Tongue Tied","Word Soup","Alphabet Street","Spell It Out","Join the Dots","Mind the Gap","Big Letters","Crossed Wires","Brain Freeze","Half and Half","Head Scratcher","Small Print","Last Word","The Whole Dictionary"].map((e,o)=>({name:e,lv:o/19,secs:o<7?25:o<14?22:20,hide:o<5?.5:o<12?.68:1,note:o<5?"Half the letters":o<12?"A few letters":"No letters at all"})),M=["hoot","bleep","croak","inky"];K({slug:"guess-the-word",title:"Guess the Word",logo:"Guess the <i>Word</i>",unit:"round",levels:_,hold:1.7,hearts:1,homepics:["star","fish"],toys:["plus","cube",...M.flatMap(e=>[e+"-idle",e+"-cheer"])],tune:{bpm:116,root:146.8,ch:[0,4,5,3],kit:"house",bass:"x..x..x.x..x..x.",lead:[4,null,4,2,null,0,null,2,4,null,5,4,null,null,null,null,3,null,3,1,null,-1,null,1,2,null,4,2,null,null,null,null]},sub:"Two pictures make one word. Tap the letters to spell it.",ending:"That\u2019s every word there is. Well, nearly.",goal:"Spell your way through all 20 rounds.",most:50,how:["Look at the two pictures and put them together. A star and a fish make <b>starfish</b>.","Tap the letters at the bottom, in order, to fill the gaps.","A wrong letter costs you a heart. Lose all three and that word\u2019s gone.","Get 5 of the 8 words to get through, 7 for two stars, and all 8 for three."],keys:"<b>Keyboard:</b> just type the word. Escape to pause. <b>Gamepad:</b> stick and A.",challenges:[["full","Get all 8 words"],["clean","Finish a word without a slip, ten times"],["quick","Spell a word in under five seconds"]],hook:()=>"Can you guess the *word?*",rounds:(e,o,t)=>Array.from({length:t},()=>{let l=o.lv+(e.r()-.5)*.3,u=l<.4?1:l<.75?2:0,d=e.fresh(V.filter(a=>u?a.lv===u:a.lv>=2)),n=d.w.toUpperCase(),m=[...n].map((a,g)=>g).filter(a=>N(n[a])),r=new Set(o.film?m.filter((a,g)=>g&&(g%3||e.r()<.4)):e.shuf(m).slice(0,F(3,Math.round(m.length*o.hide)))),f=[...r].sort((a,g)=>a-g).map(a=>n[a]),s=e.shuf([..."EASTRINOLCDMPH"].filter(a=>!f.includes(a))).slice(0,F(2,k(4,12-f.length)));return{k:"spell",q:"What word do these make?",W:n,hid:[...r].sort((a,g)=>a-g),need:f,tray:e.shuf([...f,...s]),a:d.a,b:d.b,o:[{t:d.w}],right:0,load:[d.a,d.b],min:6}}),keys_:e=>e.tray.map(o=>o),turn:({g:e,r:o,v:t,secs:l,btn:u,heat:d,face:n})=>e.lets(new Promise(m=>{let r=l,f=99,s=0,a=performance.now(),g=e.ticks,p=i=>{s||(s=1,g.delete(b),u.forEach(h=>h.onclick=null),e.key=null,t.ok=i,t.sel=0,i?(t.slip||(e.count("clean"),e.D.n.clean>=10&&e.won("clean")),l-r<5&&e.won("quick")):e.miss(o.W[0]+o.W.slice(1).toLowerCase(),"Two pictures",""),m(i))},b=i=>{r=F(0,r-i),t.left=r;let h=Math.ceil(r);h<f&&r>0&&(f=h,d(h),h<=3?T.last(h):h<=5&&T.tick(h)),r||p(!1)},c=i=>{let h=u[i];s||h.disabled||(o.tray[i]===o.need[t.got]?(t.got++,t.gt=t.t,h.disabled=!0,(t.used??=new Set).add(i),T.pop(k(3,t.got)),t.got===o.need.length?p(!0):(document.activeElement===h||document.activeElement===document.body)&&u.find(w=>!w.disabled)?.focus({preventScroll:!0})):(t.slip++,t.bad=i,t.bt=t.t,T.stop(),t.slip>=3&&p(!1)))};u.forEach((i,h)=>i.onclick=()=>c(h)),t.used=new Set,g.add(b),e.key=i=>{if(i.key.length!==1||!N(i.key)||i.ctrlKey||i.metaKey)return!1;let h=i.key.toUpperCase(),w=o.tray.findIndex((y,S)=>y===h&&!u[S].disabled);return w>=0?c(w):(t.slip++,t.bt=t.t,t.bad=-1,T.stop(),t.slip>=3&&p(!1)),!0}})),react:(e,o,t)=>[e.o[0].t+".",t?"cheer":"sad"],done:(e,o,t)=>{e===o&&t.won("full");let l=e===o?3:e>=o-1?2:e>=o-3?1:0;return{stars:l,title:l===3?"Every word!":l?"Nicely spelled":"So close",text:`You got ${e} out of ${o}.${l?"":` You need ${o-3} to get through.`}`}},back:(e,o,t,l)=>I(e,o,t,"#2546d8","#1d38b8",l),head:(e,o)=>o.ph==="show"&&!o.film?o.ok?"You *got* it!":"Not *this* time":"Guess the *word*",place:(e,o)=>{let[t,l,u,d]=e.main,n=e.u*.03,m=e.film,r=o.tray.length,f=0;if(!m){let c=e.tall?k(r,r>10?6:X(r)):r,i=Math.ceil(r/c),h=k((u+n*.5)/c-n*.5,e.tall?d*.15:d*.2,e.u*.17);f=i*h+(i-1)*n*.5+n;let w=t+(u-(c*(h+n*.5)-n*.5))/2,y=l+d-i*h-(i-1)*n*.5;e.o=Array.from({length:r},(S,B)=>{let x=A(B/c),$=k(c,r-x*c),J=(c-$)*(h+n*.5)/2;return[w+J+B%c*(h+n*.5),y+x*(h+n*.5),h,h]})}let s=o.W.length,a=k(u*(e.tall?.98:.74)/s-n*.28,m?e.tall?d*.15:d*.2:d*.17,e.u*.15),g=l+d-f-a-(m?n*.5:n*.6);e.sl=[...o.W].map((c,i)=>[t+u/2-(s*(a+n*.28)-n*.28)/2+i*(a+n*.28),g,a,a*1.12]);let p=g-l-n*1.4,b=k((u-n)/2,p*1.35);e.p=[[t+u/2-b-n*.5,l,b,p],[t+u/2+n*.5,l,b,p]],e.pl=[t+u/2,l+p/2,k(e.u*.21,p*.6)]},draw:(e,o,t,l)=>{let{r:u}=t,d=t.ph==="show",n=o.u*.01;o.p.forEach(([r,f,s,a],g)=>{let p=t.ph==="ask"?C(t.t-.05-g*.14,.32):1;if(p<.01)return;e.save(),e.translate(r+s/2,f+a/2),e.scale(p,p),e.translate(-r-s/2,-f-a/2),P(e,r,f,s,a,{r:.16,e:n});let b=k(s,a)*.8;L(e,g?u.b:u.a,r+s/2-k(s*.82,b*1.3)/2,f+a/2-b/2,k(s*.82,b*1.3),b,{rot:H(l*1.7+g*2)*.035,sc:d?1+.04*H(t.t*8+g):1}),e.restore()}),G(e,"plus",o.pl[0],o.pl[1],o.pl[2]*C(t.t-(t.ph==="ask"?.3:-1),.35),l,{fps:9});let m=new Map;if(u.hid.forEach((r,f)=>m.set(r,f)),o.sl.forEach(([r,f,s,a],g)=>{let p=u.W[g];if(p===" ")return;let b=m.get(g),c=b!==void 0,i=!c||(d?t.film?t.t>.08+b*.07:!0:b<t.got),h=d&&c&&!t.film&&b>=t.got,w=c&&i?C(d&&t.film?t.t-.08-b*.07:b===t.got-1&&!d?t.t-(t.gt||0):9,.25):1,y=c&&!i&&b===t.got&&!t.film,S=y&&t.bt!==void 0&&t.t-t.bt<.35?H((t.t-t.bt)*60)*s*.08:0;e.save(),e.translate(r+s/2+S,f+a/2),e.scale(w,w),e.translate(-r-s/2,-f-a/2);let B=i?c?h?"#ffd0d6":d?"#7dff8a":q:"#ffffff":y?"#7fc0ff":"#2f8bff";P(e,r,f,s,a,{face:B,r:.2,e:F(2,s*.07),up:.7}),D(e,i?p:"?",r,f,s,a*.98,{hi:s*.86,font:R,wt:400,col:i?E:"#ffffff",on:B,kind:"letter"}),e.restore()}),!o.film){(o.o||[]).forEach(([p,b,c,i],h)=>{let w=t.used?.has(h),y=t.bad===h&&t.t-t.bt<.4,S=w?0:t.ph==="ask"?C(t.t-.2-h*.03,.25):.95;if(S<.02||d&&w)return;e.save(),e.globalAlpha=d?.45:1,e.translate(p+c/2+(y?H((t.t-t.bt)*60)*c*.07:0),b+i/2),e.scale(S,S),e.translate(-p-c/2,-b-i/2);let B=y?"#ff3d55":"#ff8a1f";P(e,p,b,c,i,{face:B,r:.24,e:F(2,c*.06)}),D(e,u.tray[h],p,b,c,i*.97,{hi:c*.72,font:R,wt:400,col:"#ffffff",ring:.2,ringc:E,on:B,kind:"answer"}),e.restore()});let r=o.u*(o.tall?.05:.055),[f,s,a,g]=o.title;for(let p=0;p<3;p++)Q(e,(o.tall?o.W*.965:f+a)-r*(3-p)*1.2+r*.5,s+g*.5,r,p<3-t.slip)}},front:(e,o,t,l)=>{let u=t.n%2*2,d=t.film||t.ok;if(o.tall)o.film&&W(e,M[t.n%4],o.W*.885,o.H*.79,o.u*.31,l,t.ph,t.t,d,1);else{let[n,m,r,f]=o.main,s=k(o.u*.27,r*.16),a=o.sl[0][1]+o.sl[0][3]*.45;W(e,M[u],n+s*.34,a,s,l,t.ph,t.t,d),W(e,M[u+1],n+r-s*.34,a,s,l+.8,t.ph,t.t,d,1)}},teaser:(e,o,t,l)=>{let{W:u,H:d,tall:n}=o,m=l.R[0],r=o.u*(n?.36:.4);[m.a,m.b].forEach((f,s)=>{let a=C(t-.15-s*.12,.35);a<=.02||L(e,f,(n?u*(s?.77:.23):u*(s?.85:.49))-r*a/2,d*(n?.42:.56)-r*a/2,r*a,r*a,{rot:H(t*3+s*2)*.06})}),G(e,"plus",n?u*.5:u*.67,d*(n?.42:.56),o.u*.22*C(t-.35,.35),t,{fps:10})}});function X(e){return Math.ceil(e/2)}function Q(e,o,t,l,u){e.save(),e.translate(o,t),e.beginPath(),e.moveTo(0,l*.42),e.bezierCurveTo(-l*.75,-l*.1,-l*.38,-l*.62,0,-l*.22),e.bezierCurveTo(l*.38,-l*.62,l*.75,-l*.1,0,l*.42),e.lineWidth=l*.22,e.strokeStyle=E,e.lineJoin="round",e.stroke(),e.fillStyle=u?"#ff3d6e":"#5a5478",e.fill(),e.restore()}document.head.append(Object.assign(document.createElement("style"),{textContent:O}));document.querySelector(".q-app").classList.add("flat");
