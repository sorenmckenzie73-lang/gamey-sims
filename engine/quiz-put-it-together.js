import{a as E,c as v}from"./quiz-chunk-X5JRXQJM.js";import{c as P,f as D,g as T,h as W,r as O,s as q}from"./quiz-chunk-MEXG2ZTW.js";import{a as H,e as C,k as L}from"./quiz-chunk-PCW6I6AC.js";var{sin:F,cos:R,PI:c,abs:V,min:J,max:ee}=Math,G={exposure:1,env:.45};function I(o,i){let{B:h,S:f,C:n,N:p,R:m,G:b,L:B,still:S,add:x}=o,w=i.s;i.sun(16773336,2.5,[-6,12,10],11,16774376,8018490,.9),i.bits(60),o.sky("#16868a","#4fc0b0","#d8f4e0");let t=o.tex(256,256,(e,a,r)=>{e.fillStyle="#2fa39a",e.fillRect(0,0,a,r),e.fillStyle="#1f8a84";for(let l=0;l<8;l++)for(let s=0;s<8;s++)e.beginPath(),e.arc(16+l*32,16+s*32,4,0,7),e.fill()},[7,4]),g=o.M(new H.PlaneGeometry(40,16),o.skin(t,.7),0,6,-3.6);g.castShadow=!1,x(S(e=>{h(e,30,.7,8,14194254,0,-.35,0,.08);for(let a=0;a<9;a++)h(e,30,.04,.06,12089400,0,.02,-3.2+a*.85,.01);h(e,30,2,.4,11035694,0,-1.7,3.8,.05),h(e,.3,2.4,.24,13136954,-5.4,4.4,-3.3,.08),h(e,1.4,.62,.5,9083056,-5.4,5.7,-3.3,.1),n(e,.16,.13,1.1,16761386,-3.7,4,-3.3),n(e,.06,.06,1.4,11187916,-3.7,5.2,-3.3),m(e,.42,.16,15220810,5.4,5.6,-3.3,c*1.55).rotation.z=2.3,h(e,.32,2,.22,15220810,5.4,4.2,-3.3,.08),m(e,.32,.09,16761386,3.6,5.4,-3.3),m(e,.32,.09,16761386,4.2,5.4,-3.3);for(let a of[-1,1])h(e,.16,1.7,.08,11187916,3.9+a*.12,4.3,-3.3,.03).rotation.z=a*.14;n(e,.62,.56,1.4,3828448,-5.6,.7,-1.4);for(let a=0;a<5;a++){let r=[16765498,16734840,5951594,16777215,16747066][a],l=n(e,.09,.09,1.3,r,-5.85+a*.13,1.8,-1.4+a%2*.2,8);l.rotation.z=(2-a)*.13,p(e,.09,.24,15782048,-5.85+a*.13-(2-a)*.085,2.55,-1.4+a%2*.2,8)}h(e,1.7,1.1,1.3,15220810,5.8,.55,-1.2,.14),h(e,1.76,.12,1.36,16765498,5.8,.62,-1.2,.04),f(e,.1,i.brass,5.8,.64,-.5);for(let a=0;a<9;a++){let r=m(e,.16,.05,15779984,F(a*7)*5,.07,2+R(a*5)*.8,5);r.rotation.x=c/2}}));let u=(e,a)=>{let r=new H.Shape,l=1.35,s=.42;return r.moveTo(-l,-l),r.lineTo(l,-l),a||(r.lineTo(l,-.22),r.absarc(l+s*.8,0,s,c*1.18,c*.82,!1),r.lineTo(l,.22)),r.lineTo(l,l),r.lineTo(.24,l),r.absarc(0,l-s*.7,s,c*.3,c*.7,!0),r.lineTo(-.24,l),r.lineTo(-l,l),a&&(r.lineTo(-l,.24),r.absarc(-l+s*.8,0,s*1.08,c*.82,c*1.18,!0),r.lineTo(-l,-.24)),r.lineTo(-l,-l),o.M(new H.ExtrudeGeometry(r,{depth:.5,bevelEnabled:!0,bevelSize:.09,bevelThickness:.1,bevelSegments:4,curveSegments:18}),e,0,0,-.25,b()).parent},d=u(16758815,0),y=u(16730730,1);f(d,.62,16774336,-.1,-.15,.2,1,1,.5);for(let e=0;e<8;e++){let a=e/8*c*2;f(d,.13,16774336,-.1+R(a)*.86,-.15+F(a)*.86,.36,1.3,1.3,.6)}for(let e=0;e<6;e++){let a=e/6*c*2;f(y,.32,16777215,.12+R(a)*.44,-.12+F(a)*.44,.32,1,1,.5)}return f(y,.28,16765498,.12,-.12,.44,1,1,.6),(e,a,r,l)=>{let s=e%4/4,k=s<.5?1-J(1,s*4)**3:s<.86?0:((s-.86)/.14)**2,M=v(l)*.5;d.position.set(-1.35-k*1.3,1.95+M+F(e*2)*.05,.3),y.position.set(1.35+k*1.3,1.95+M+F(e*2)*.05,.3),d.rotation.set(0,k*.35,k*.22),y.rotation.set(0,-k*.35,-k*.22),E(o,l,r,{at:[0,2.3,0],from:[.06,.24,1],w:9,h:5.6,out:1.35})}}var z=`@font-face{font-family:"Lilita One";font-weight:400;src:url(fonts/lilita-one-latin-400-normal.woff2) format("woff2");font-display:swap}
.q-put-it-together{--rim:#c8641a;--rim2:#6a300a;--t1:#ffffff;--t2:#ff9a1f;--t3:#a8480a;--disp-w:400}.q-put-it-together .q-title h1,.q-put-it-together .q-box h2,.q-put-it-together .fm h2,.q-put-it-together .q-lv{font-weight:400}
`;var N=`Sunflower|Sun|Tulip|1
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
`;document.head.append(Object.assign(document.createElement("style"),{textContent:z}));var X=Object.entries(P).filter(([o,i])=>i[1]).map(([o,i])=>({id:o,n:i[0],g:i[1],flip:i[2],f:i[3],col:i[4]})),Q={};for(let o of X)(Q[o.g]??=[]).push(o);var j=o=>o.toLowerCase().replace(/[^a-z0-9]+/g,"-"),A=N.trim().split(`
`).map(o=>{let[i,h,f,n]=o.split("|");return{id:i,w:i,a:j(h),b:j(f),lv:+n}}),U="Sunrise|Sunburn|Football|Footpath|Snowstorm|Snowdrop|Butterscotch|Buttermilk|Starship|Fishbowl|Cupboard|Teacup|Handcuff|Handmade|Horseback|Raincoat|Rainforest|Doorstep|Doormat|Firework|Fireplace|Schoolboy|Hot plate|Hot rod|Tree frog|Basketball|Toothache|Bookshop|Bookmark|Eyebrow|Eyelash|Cowhide|Ladybug|Dragonfruit|Housework|Housefly|Birdhouse|Light switch|Greenfly|Dog food|Doghouse|Honeycomb|Honeybee|Peacock|Catnap|Cattail|Earthworm|Earache|Eggshell|Pan pipe|Keyboard|Manhunt|Cookhouse|Notepad|Bookshelf|Wheelbarrow|Armpit|Tooth paste|Foxhole|Teatime|Ringmaster|Penfriend|Pinecone|Pigpen|Bank holiday|Key hole|Cowbird|Bluebird|Bluefish|Buttercream|Raincloud|Rockfall|Seaweed|Seagull|Waterfall|Water bottle|Bedtime|Bedroom|Sunshine|Moonbeam|Stargazer|Horsebox|Cheesecake|Bus driver|Snowflake|Milkshake|Earmuff|Firefighter|Fishcake|Fingernail|Sandpit|Sandpaper|Ice rink|Swordplay|Bullfrog|Spaceship|Boxing day".split("|"),Z=["Two Bits","Glue","The Workbench","Nuts and Bolts","A Good Fit","String","Sawdust","Clamps","The Spare Drawer","Sticky Tape","Measure Twice","Hammer Time","Odd Jobs","Shelf","Second Coat","Loose Screws","The Big Shed","No Instructions","One Bit Left Over","Finished"].map((o,i)=>({name:o,secs:i<6?12:i<13?10:9,lv:i/19,note:i<9?"Easy joins":"Stiff ones"}));q({slug:"put-it-together",title:"Put It Together",font:"Lilita One",words:"Lilita One",wt:400,unit:"job",levels:Z,build:I,look3:G,art:{edge:"#c8641a",edge2:"#0f7f7a",face:"#fff8e8",pic:"#d6f5ee",sky:"#2fa39a"},tune:{bpm:112,root:164.8,ch:[0,5,1,4],kit:"funk",bass:"x..x..x...o.x...",lead:[null,0,null,2,4,null,2,null,null,5,null,4,2,null,0,null,null,1,null,3,5,null,3,null,4,null,6,null,4,null,null,null]},facts:0,presecs:0,sub:"Two pictures. One word. Stick them together.",ending:"Twenty jobs done, and only one bit left over. That\u2019s better than most of us.",how:["Say what each picture is, one after the other. Together they make a word.","Star, then fish. Starfish. That\u2019s all there is to it.","Press the word they make."],hook:o=>"2 pictures. 1 word.",rounds:(o,i,h)=>Array.from({length:h},()=>{let f=i.lv+(o.r()-.5)*.5,n=o.fresh(A.filter(t=>t.lv===(f<.42?1:f<.9?2:3)||f>=.9&&t.lv>1)),p=n.w.toLowerCase().slice(0,3),m=n.w.toLowerCase().slice(-4),b=[...A.map(t=>t.w),...U].filter((t,g,u)=>u.indexOf(t)===g&&t!==n.w&&t.replace(/ /g,"").toLowerCase()!==n.w.replace(/ /g,"").toLowerCase()),B=o.shuf(b.filter(t=>t.toLowerCase().startsWith(p))),S=o.shuf(b.filter(t=>t.toLowerCase().endsWith(m))),x=[...B.slice(0,1),...S.slice(0,1),...o.shuf(b)].filter((t,g,u)=>u.indexOf(t)===g),w=O(o,n.w,x,4);return{q:"What word do these make?",a:n.a,b:n.b,o:w.o.map(t=>({t})),right:w.right,load:[n.a,n.b],ask:P[n.a][0]+" + "+P[n.b][0],wide:1.35}}),pic:(o,[i,h,f,n],p,m)=>{let b=p.r,B=p.ph==="show",S=B?C(1,p.t*4):0,x=S*S*(3-2*S),w=f>n*1.15,t=w?C(f*.4,n*.8):C(n*.44,f*.7),g=(w?f*.25:n*.25)*(1-x*.18),u=i+f/2,d=h+n/2,y=L(p.t*2.4)*t*.012;for(let[e,a,r]of[[b.a,-1,"#ffb81f"],[b.b,1,"#ff5a7a"]]){let l=u+(w?a*g:0)-t/2,s=d+(w?0:a*g)-t/2+y*a;o.fillStyle="#00000026",T(o,l,s+t*.05,t,t,t*.16),o.fill(),o.fillStyle=W(r,"#000000",.25),T(o,l,s+t*.025,t,t,t*.16),o.fill(),o.fillStyle=r,T(o,l,s,t,t,t*.16),o.fill(),o.fillStyle="#ffffff",T(o,l+t*.05,s+t*.05,t*.9,t*.9,t*.12),o.fill(),D(o,e,l+t*.12,s+t*.12,t*.76,t*.76)}if(!B){let e=C(f,n)*.085;o.fillStyle="#1d1530",o.beginPath(),o.arc(u,d,e,0,7),o.fill(),o.fillStyle="#ffffff",o.fillRect(u-e*.55,d-e*.13,e*1.1,e*.26),o.fillRect(u-e*.13,d-e*.55,e*.26,e*1.1)}}});
