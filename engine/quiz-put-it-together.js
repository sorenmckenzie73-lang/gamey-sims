import{a as q,c as G}from"./quiz-chunk-X5JRXQJM.js";import{d as R,g as L,h as F,i as D,s as W,t as O}from"./quiz-chunk-6TWUHY6F.js";import{a as P,e as T,k as v}from"./quiz-chunk-FZVQKVIQ.js";var{sin:H,cos:E,PI:d,abs:te,min:Q,max:ae}=Math,I={exposure:1,env:.45};function z(e,i){let{B:f,S:s,C:n,N:b,R:S,G:w,L:x,still:k,add:C}=e,g=i.s;i.sun(16773336,2.5,[-6,12,10],11,16774376,8018490,.9),i.bits(60),e.sky("#16868a","#4fc0b0","#d8f4e0");let t=e.tex(256,256,(o,a,r)=>{o.fillStyle="#2fa39a",o.fillRect(0,0,a,r),o.fillStyle="#1f8a84";for(let l=0;l<8;l++)for(let h=0;h<8;h++)o.beginPath(),o.arc(16+l*32,16+h*32,4,0,7),o.fill()},[7,4]),m=e.M(new P.PlaneGeometry(40,16),e.skin(t,.7),0,6,-3.6);m.castShadow=!1,C(k(o=>{f(o,30,.7,8,14194254,0,-.35,0,.08);for(let a=0;a<9;a++)f(o,30,.04,.06,12089400,0,.02,-3.2+a*.85,.01);f(o,30,2,.4,11035694,0,-1.7,3.8,.05),f(o,.3,2.4,.24,13136954,-5.4,4.4,-3.3,.08),f(o,1.4,.62,.5,9083056,-5.4,5.7,-3.3,.1),n(o,.16,.13,1.1,16761386,-3.7,4,-3.3),n(o,.06,.06,1.4,11187916,-3.7,5.2,-3.3),S(o,.42,.16,15220810,5.4,5.6,-3.3,d*1.55).rotation.z=2.3,f(o,.32,2,.22,15220810,5.4,4.2,-3.3,.08),S(o,.32,.09,16761386,3.6,5.4,-3.3),S(o,.32,.09,16761386,4.2,5.4,-3.3);for(let a of[-1,1])f(o,.16,1.7,.08,11187916,3.9+a*.12,4.3,-3.3,.03).rotation.z=a*.14;n(o,.62,.56,1.4,3828448,-6.2,.7,-1.4);for(let a=0;a<5;a++){let r=[16765498,16734840,5951594,16777215,16747066][a],l=n(o,.09,.09,1.3,r,-5.85+a*.13,1.8,-1.4+a%2*.2,8);l.rotation.z=(2-a)*.13,b(o,.09,.24,15782048,-5.85+a*.13-(2-a)*.085,2.55,-1.4+a%2*.2,8)}f(o,1.7,1.1,1.3,15220810,5.8,.55,-1.2,.14),f(o,1.76,.12,1.36,16765498,5.8,.62,-1.2,.04),s(o,.1,i.brass,5.8,.64,-.5);for(let a=0;a<9;a++){let r=S(o,.16,.05,15779984,H(a*7)*5,.07,2+E(a*5)*.8,5);r.rotation.x=d/2}}));let u=(o,a)=>{let r=new P.Shape,l=1.35,h=.42;return r.moveTo(-l,-l),r.lineTo(l,-l),a||(r.lineTo(l,-.22),r.absarc(l+h*.8,0,h,d*1.18,d*.82,!1),r.lineTo(l,.22)),r.lineTo(l,l),r.lineTo(.24,l),r.absarc(0,l-h*.7,h,d*.3,d*.7,!0),r.lineTo(-.24,l),r.lineTo(-l,l),a&&(r.lineTo(-l,.24),r.absarc(-l+h*.8,0,h*1.08,d*.82,d*1.18,!0),r.lineTo(-l,-.24)),r.lineTo(-l,-l),e.M(new P.ExtrudeGeometry(r,{depth:.5,bevelEnabled:!0,bevelSize:.09,bevelThickness:.1,bevelSegments:4,curveSegments:18}),o,0,0,-.25,w()).parent},p=u(16758815,0),B=u(16730730,1);s(p,.62,16774336,-.1,-.15,.2,1,1,.5);for(let o=0;o<8;o++){let a=o/8*d*2;s(p,.13,16774336,-.1+E(a)*.86,-.15+H(a)*.86,.36,1.3,1.3,.6)}for(let o=0;o<6;o++){let a=o/6*d*2;s(B,.32,16777215,.12+E(a)*.44,-.12+H(a)*.44,.32,1,1,.5)}s(B,.28,16765498,.12,-.12,.44,1,1,.6);let c=[e.crew("chip",-3.7,.9,.86,.45),e.crew("bleep",3.9,.9,.8,-.45)];return(o,a,r,l)=>{c.forEach((Y,X)=>e.act(Y,o,l,X));let h=o%4/4,y=h<.5?1-Q(1,h*4)**3:h<.86?0:((h-.86)/.14)**2,M=G(l)*.5;p.position.set(-1.35-y*1.3,1.95+M+H(o*2)*.05,.3),B.position.set(1.35+y*1.3,1.95+M+H(o*2)*.05,.3),p.rotation.set(0,y*.35,y*.22),B.rotation.set(0,-y*.35,-y*.22),q(e,l,r,{at:[0,2.3,0],from:[.06,.24,1],w:10,h:5.6,out:1.3})}}var N=`@font-face{font-family:"Lilita One";font-weight:400;src:url(fonts/lilita-one-latin-400-normal.woff2) format("woff2");font-display:swap}
.q-put-it-together{--rim:#c8641a;--rim2:#6a300a;--t1:#ffffff;--t2:#ff9a1f;--t3:#a8480a;--disp-w:400}.q-put-it-together .q-title h1,.q-put-it-together .q-box h2,.q-put-it-together .fm h2,.q-put-it-together .q-lv{font-weight:400}
`;var j=`Sunflower|Sun|Tulip|1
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
`;document.head.append(Object.assign(document.createElement("style"),{textContent:N}));var _=Object.entries(R).filter(([e,i])=>i[1]).map(([e,i])=>({id:e,n:i[0],g:i[1],flip:i[2],f:i[3],col:i[4]})),$={};for(let e of _)($[e.g]??=[]).push(e);var A=e=>e.toLowerCase().replace(/[^a-z0-9]+/g,"-"),J=j.trim().split(`
`).map(e=>{let[i,f,s,n]=e.split("|");return{id:i,w:i,a:A(f),b:A(s),lv:+n}}),K="Sunrise|Sunburn|Football|Footpath|Snowstorm|Snowdrop|Butterscotch|Buttermilk|Starship|Fishbowl|Cupboard|Teacup|Handcuff|Handmade|Horseback|Raincoat|Rainforest|Doorstep|Doormat|Firework|Fireplace|Schoolboy|Hot plate|Hot rod|Tree frog|Basketball|Toothache|Bookshop|Bookmark|Eyebrow|Eyelash|Cowhide|Ladybug|Dragonfruit|Housework|Housefly|Birdhouse|Light switch|Greenfly|Dog food|Doghouse|Honeycomb|Honeybee|Peacock|Catnap|Cattail|Earthworm|Earache|Eggshell|Pan pipe|Keyboard|Manhunt|Cookhouse|Notepad|Bookshelf|Wheelbarrow|Armpit|Tooth paste|Foxhole|Teatime|Ringmaster|Penfriend|Pinecone|Pigpen|Bank holiday|Key hole|Cowbird|Bluebird|Bluefish|Buttercream|Raincloud|Rockfall|Seaweed|Seagull|Waterfall|Water bottle|Bedtime|Bedroom|Sunshine|Moonbeam|Stargazer|Horsebox|Cheesecake|Bus driver|Snowflake|Milkshake|Earmuff|Firefighter|Fishcake|Fingernail|Sandpit|Sandpaper|Ice rink|Swordplay|Bullfrog|Spaceship|Boxing day".split("|"),V=["Two Bits","Glue","The Workbench","Nuts and Bolts","A Good Fit","String","Sawdust","Clamps","The Spare Drawer","Sticky Tape","Measure Twice","Hammer Time","Odd Jobs","Shelf","Second Coat","Loose Screws","The Big Shed","No Instructions","One Bit Left Over","Finished"].map((e,i)=>({name:e,secs:i<6?12:i<13?10:9,lv:i/19,note:i<9?"Easy joins":"Stiff ones"}));O({slug:"put-it-together",title:"Put It Together",font:"Lilita One",words:"Lilita One",wt:400,unit:"job",levels:V,build:z,look3:I,art:{edge:"#c8641a",edge2:"#0f7f7a",face:"#fff8e8",pic:"#d6f5ee",sky:"#2fa39a"},tune:{bpm:112,root:164.8,ch:[0,5,1,4],kit:"funk",bass:"x..x..x...o.x...",lead:[null,0,null,2,4,null,2,null,null,5,null,4,2,null,0,null,null,1,null,3,5,null,3,null,4,null,6,null,4,null,null,null]},facts:0,presecs:0,sub:"Two pictures. One word. Stick them together.",ending:"Twenty jobs done, and only one bit left over. That\u2019s better than most of us.",how:["Say what each picture is, one after the other. Together they make a word.","Star, then fish. Starfish. That\u2019s all there is to it.","Press the word they make."],hook:e=>"2 pictures. 1 word.",rounds:(e,i,f)=>Array.from({length:f},()=>{let s=i.lv+(e.r()-.5)*.5,n=e.fresh(J.filter(t=>t.lv===(s<.42?1:s<.9?2:3)||s>=.9&&t.lv>1)),b=n.w.toLowerCase().slice(0,3),S=n.w.toLowerCase().slice(-4),w=[...J.map(t=>t.w),...K].filter((t,m,u)=>u.indexOf(t)===m&&t!==n.w&&t.replace(/ /g,"").toLowerCase()!==n.w.replace(/ /g,"").toLowerCase()),x=e.shuf(w.filter(t=>t.toLowerCase().startsWith(b))),k=e.shuf(w.filter(t=>t.toLowerCase().endsWith(S))),C=[...x.slice(0,1),...k.slice(0,1),...e.shuf(w)].filter((t,m,u)=>u.indexOf(t)===m),g=W(e,n.w,C,4);return{q:"What word do these make?",a:n.a,b:n.b,o:g.o.map(t=>({t})),right:g.right,load:[n.a,n.b],ask:R[n.a][0]+" + "+R[n.b][0],wide:1.35}}),pic:(e,[i,f,s,n],b,S)=>{let w=b.r,x=b.ph==="show",k=x?T(1,b.t*4):0,C=k*k*(3-2*k),g=s>n*1.15,t=g?T(s*.4,n*.8):T(n*.44,s*.7),m=(g?s*.25:n*.25)*(1-C*.18),u=i+s/2,p=f+n/2,B=v(b.t*2.4)*t*.012;for(let[c,o,a]of[[w.a,-1,"#ffb81f"],[w.b,1,"#ff5a7a"]]){let r=u+(g?o*m:0)-t/2,l=p+(g?0:o*m)-t/2+B*o;e.fillStyle="#00000026",F(e,r,l+t*.05,t,t,t*.16),e.fill(),e.fillStyle=D(a,"#000000",.25),F(e,r,l+t*.025,t,t,t*.16),e.fill(),e.fillStyle=a,F(e,r,l,t,t,t*.16),e.fill(),e.fillStyle="#ffffff",F(e,r+t*.05,l+t*.05,t*.9,t*.9,t*.12),e.fill(),L(e,c,r+t*.12,l+t*.12,t*.76,t*.76)}if(!x){let c=T(s,n)*.085;e.fillStyle="#1d1530",e.beginPath(),e.arc(u,p,c,0,7),e.fill(),e.fillStyle="#ffffff",e.fillRect(u-c*.55,p-c*.13,c*1.1,c*.26),e.fillRect(u-c*.13,p-c*.55,c*.26,c*1.1)}}});
