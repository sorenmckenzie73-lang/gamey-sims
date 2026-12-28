import{a as de}from"./quiz-chunk-SX2E6JCA.js";import{a as ce}from"./quiz-chunk-EE2HQ2V5.js";import{a as he}from"./quiz-chunk-KE7WZIUR.js";import{a as le}from"./quiz-chunk-R5MHITHA.js";import{b as x,c as V,d as Q,e as ae,f as U,g as te,h as O,j as Z,o as se,p as oe,q as X,r as ne,t as R,u as ie,x as C,y as re}from"./quiz-chunk-5CT4IPNR.js";var{sin:N,cos:ge,PI:W,min:ye,max:ke,abs:Ae,floor:Te}=Math;function pe(e,t){let{B:a,S:r,C:i,N:d,R:$,P:g,L:H,La:F,G:y,still:A,add:B}=e,p=t.s;t.sun(16773328,2.2,[-5,11,10],12,16774372,10123866,1),t.bits(80),t.fy=.1,e.sky("#7a5a38","#7a5a38"),B(A(s=>{for(let o=0;o<54;o++)a(s,1,.2,22,[14195286,13602378,14722146][o%3],-26.5+o,-.1,6.9,.02);for(let o=0;o<44;o++)a(s,1.22,16,.3,o%2?5813156:5220504,-26+o*1.22,9.5,-4,.04);a(s,54,1.9,.4,16181968,0,.95,-3.85,.05),a(s,54,.16,.5,16777215,0,1.95,-3.8,.05),a(s,54,.3,.5,16777215,0,.12,-3.75,.05),a(s,13.4,.8,3.2,11890746,0,.4,-2.2,.06),a(s,13.6,.14,3.4,15117416,0,.84,-2.15,.05);for(let o=0;o<9;o++)r(s,.12,16770442,-6+o*1.5,.42,-.55);for(let o of[-10,10]){e.win(s,o,5,-3.75,2.2,2.6,{frame:16777215,glass:10149110});for(let l of[-1,1])a(s,.6,3.2,.24,15222874,o+l*1.35,5,-3.55,.12);i(s,.07,.07,3.6,t.brass,o,6.65,-3.5).rotation.z=W/2}}));let K=[-1,1].map(s=>{let o=y(s*6,.9,-3.2);return o.add(A(l=>{for(let f=0;f<9;f++)g(l,.3,6,f%2?13117500:14694988,-s*f*.32,3.2,N(f*2)*.08);a(l,3,.24,.6,t.brass,-s*1.3,2.3,.1,.1)})),o});B(A(s=>{for(let o=0;o<15;o++)a(s,.92,1.1,.5,o%2?14694988:13117500,-6.45+o*.92,7.3,-2.9,.1),i(s,.46,.46,.5,o%2?14694988:13117500,-6.45+o*.92,6.75,-2.9,18).rotation.x=W/2;i(s,.1,.1,14,t.brass,0,7.9,-2.8).rotation.z=W/2})),B(A(s=>{let o=[16734826,16762938,4897008,9097306,16777215,11565800];for(let l=0;l<2;l++)for(let f=0;f<22;f++){let M=f/21,I=-11+M*22,q=8.2-l*.2-N(M*2%1*W)*1.1,m=d(s,.32,.72,o[(f+l*3)%6],I,q-.36,-1.2+l*2.2,3);m.rotation.set(W,0,0),m.scale.z=.12,r(s,.06,16777215,I,q,-1.2+l*2.2)}}));let T=y(0,5.4,-3.7);{let s=i(T,1.1,1.1,.3,16777215,0,0,0,40);s.rotation.x=W/2,$(T,1.1,.14,t.brass,0,0,.1);for(let o=0;o<12;o++){let l=o/12*W*2;r(T,o%3?.05:.1,2761024,ge(l)*.86,N(l)*.86,.18)}}let w=y(0,0,.2,T),n=y(0,0,.24,T);a(w,.1,.6,.05,2761024,0,.26,0,.03),a(n,.07,.85,.05,14694988,0,.38,0,.03),r(T,.1,t.brass,0,0,.27);let c=(s,o)=>{let l=y(s,.9,-1.3);l.add(A(M=>{a(M,2.5,1.15,1.1,o,0,.55,0,.16),a(M,2.7,.16,1.3,16774880,0,1.18,0,.07),a(M,1.7,.6,.1,16774880,0,.55,.56,.1),i(M,.34,.4,.16,t.brass,0,1.34,.2)}));let f=r(l,.27,H(16730714,.1,{emissive:4194312}),0,1.5,.2,1,.8,1);return l.lamp=f,l},b=[c(-3.5,4884200),c(0,9067232),c(3.5,15765546)],v=e.badger(p,-3.5,1.7,-2.4,.95),S=e.hen(p,3.5,1.7,-2.4,.95),j=A(s=>{i(s,.42,.5,.2,t.brass),r(s,.34,15216700,0,.1,0,1,.8,1)}),Y=[0,0],h=H(16769098,.1,{emissive:13142544}),k=H(5955674,.1,{emissive:2132512}),z=H(16730714,.1,{emissive:9043984}),u=H(11553368,.15);return(s,o,l,f)=>{let M=l&&!f.menu&&l.pts,I=M?l.say:null;[v,S].forEach((q,m)=>{let P=I?.i===m+1;Y[m]=P?ye(1,Y[m]+o*4):ke(0,Y[m]-o*2),q.position.y=1.7+(P&&I.c==="ok"?Ae(N(s*9))*.4:P&&I.c==="no"?-.12:0)*Y[m]+N(s*2+m)*.02,q.rotation.y=m?-.3:.3,q.rotation.z=P&&I.c==="no"?N(s*20)*.04:0,e.life(q,s,m)}),b.forEach((q,m)=>{let P=[1,0,2][m];q.lamp.material=I?.i===P?I.c==="ok"?k:I.c==="no"?z:h:M?l.ctl===P?h:u:Te(s*2)%3===m?h:u}),n.rotation.z=-s*.4,w.rotation.z=-s*.04-1,K.forEach((q,m)=>q.rotation.z=N(s*.8+m)*.008),M?e.look({at:[0,4,-2],from:[0,.12,1],w:f.slim?9:13,h:7.6,area:f.slim?[0,.5,1,.42]:[0,.02,1,.96],fov:30}):e.look({at:[0,2.6,-1.5],from:[-.04,.1,1],w:9.8,h:5.2,area:f.area,fov:30})}}var fe=`#Things in the sky
1|This is what's left behind a jet, and it's mostly ice.|A vapour trail|Smoke|A rainbow
2|You only see one if the Sun's behind you and it's raining in front.|A rainbow|An eclipse|The northern lights
3|It happens when the Moon gets between us and the Sun.|A solar eclipse|A lunar eclipse|A full moon
4|Charged bits from the Sun hit the air near the North Pole and make this.|The northern lights|Thunder|A shooting star
5|It was last near us in 1986, and it's due back in 2061.|Halley's Comet|The asteroid Ceres|Pluto
#Loud animals
1|It says good morning to the whole village.|A cockerel|An owl|A cat
2|It laughs, but it isn't happy. It's a dog-shaped thing, and it's closer to a cat.|A hyena|A jackal|A fox
3|This whale sings songs that go on for hours, and other males copy them.|A humpback|An orca|A narwhal
4|This monkey can be heard about three miles away.|A howler monkey|A marmoset|A baboon
5|It snaps one claw so fast that the bubble it makes goes off like a gun.|A pistol shrimp|A hermit crab|A lobster
#What's in the shed?
1|You bang nails in with it.|A hammer|A saw|A spanner
2|It has a bubble in it, and the bubble is never wrong.|A spirit level|A plumb line|A tape measure
3|A saw with a thin blade, for cutting metal.|A hacksaw|A bow saw|A fretsaw
4|It's a string with a weight on the end, and it hangs dead straight.|A plumb line|A spirit level|A chalk line
5|You'd use an awl to do this.|Make a small hole|Cut glass|Sharpen a chisel
#Inventions
1|Alexander Graham Bell got a patent for one in 1876. Ring any bells?|The telephone|The doorbell|The radio
2|Before these, a car with no windows open got very wet inside.|Windscreen wipers|Seat belts|Headlights
3|George de Mestral got the idea from the burrs stuck on his dog.|Velcro|The zip|Sticky tape
4|Percy Shaw came up with these for foggy nights. They sit in the middle of the road and look at you.|Cat's eyes|Speed bumps|Traffic cones
5|Hedy Lamarr was a film star, and she helped invent a way of doing this.|Hopping between radio channels|Colour film|X-rays
#Breakfast round the world
1|France dips this in its coffee.|A croissant|A kipper|A pretzel
2|Oats, water or milk, and an argument about salt.|Porridge|Muesli|Pancakes
3|In Jamaica, this yellow fruit goes with saltfish.|Ackee|Mango|Pawpaw
4|In Egypt, breakfast is often ful, which is this.|Stewed beans|Flat bread|Fried fish
5|In Japan, it often comes with natto, which is sticky, stringy and made from this.|Soya beans|Seaweed|Rice
#Kings and queens
1|This playing card is worth more than a queen.|A king|A jack|A ten
2|He had six wives. It didn't go well for most of them.|Henry the Eighth|Richard the Third|King John
3|She was queen of Britain for more than 63 years, in the 1800s.|Victoria|Anne|Mary
4|This French king had himself called the Sun King.|Louis the Fourteenth|Louis the Sixteenth|Napoleon
5|Nanny led this lot against the British in the Blue Mountains.|The Maroons|The Tainos|The Rastafari
#Small countries
1|The Pope lives in it.|Vatican City|Monaco|Malta
2|Rich people keep boats in it, and once a year racing cars go round it.|Monaco|Andorra|Luxembourg
3|This island country sits at the bottom of India, and is shaped like a teardrop.|Sri Lanka|The Maldives|Mauritius
4|It's completely inside South Africa.|Lesotho|Botswana|Malawi
5|It's between Switzerland and Austria, and it has no airport.|Liechtenstein|Andorra|San Marino
#Rivers
1|The longest river in Africa.|The Nile|The Congo|The Niger
2|It goes through London.|The Thames|The Severn|The Mersey
3|It carries more water than any other river in the world.|The Amazon|The Nile|The Mississippi
4|It carved the Grand Canyon.|The Colorado|The Missouri|The Rio Grande
5|It starts in the Himalayas, and Hindus call it holy.|The Ganges|The Mekong|The Yangtze
#Bones
1|There are 206 of them in most grown-ups, and one lot inside you now.|Bones|Teeth|Muscles
2|Your skull's job is to look after this.|Your brain|Your heart|Your stomach
3|Hitting your funny bone doesn't hit a bone. It hits one of these.|A nerve|A vein|A muscle
4|You have 12 pairs of these.|Ribs|Toes|Vertebrae
5|It's the only bone in your body that isn't joined to another one. It's in your throat.|The hyoid|The clavicle|The patella
#Round things
1|You blow it up, and then you lose hold of it.|A balloon|A biscuit|A wheel
2|Bowling uses ten of these, and one ball.|Pins|Sticks|Hoops
3|It has 32 panels if it's the old kind, and 22 people chase it.|A football|A rugby ball|A cricket ball
4|It's the line that goes round the middle of the Earth.|The equator|The meridian|The horizon
5|About 3.14 of these fit round the edge of any circle.|Its own width|Its own area|Its own radius
#Bits of a castle
1|It's full of water, and it's there to annoy visitors.|The moat|The keep|The well
2|It goes up and down on chains.|The drawbridge|The dungeon|The turret
3|It's the strongest tower, in the middle, for when everything else has gone wrong.|The keep|The gatehouse|The bailey
4|Archers shot through this, and it's too thin to shoot back.|An arrow slit|A murder hole|A chimney
5|The name of the heavy gate that drops down.|The portcullis|The barbican|The buttress
#Weather
1|It's frozen, it falls, and no two people agree what shape to make it.|Snow|Fog|Dew
2|It spins, it's shaped like a funnel, and it takes sheds.|A tornado|A monsoon|A blizzard
3|A cloud that's come down to have a look at you.|Fog|Hail|Frost
4|A hurricane has this in the middle, where it's calm.|An eye|A heart|A hole
5|The lines on a weather map that join up places with the same pressure.|Isobars|Contours|Isotherms
#Shakespeare said it first
1|To be or not to be. Who's asking?|Hamlet|Romeo|Macbeth
2|This play has three witches and a cauldron.|Macbeth|The Tempest|King Lear
3|Romeo's family name.|Montague|Capulet|Lancaster
4|In this one, a man's given a donkey's head.|A Midsummer Night's Dream|Twelfth Night|As You Like It
5|Exit, pursued by one of these.|A bear|A wolf|A goose
#Dogs
1|It's long, it's low, and people call it a sausage.|A dachshund|A poodle|A beagle
2|It's named after a place in Mexico, and it fits in a bag.|A chihuahua|A pug|A terrier
3|This sort leads sheep about, and is probably cleverer than you'd like.|A border collie|A bulldog|A greyhound
4|It used to run alongside carriages, and it's spotty.|A Dalmatian|A boxer|A setter
5|It's from Africa, and it hardly ever barks.|A basenji|A husky|A whippet
#Cooking words
1|You do this to an egg in boiling water, with the shell on.|Boil it|Poach it|Fry it
2|You do this to an egg in water with the shell off.|Poach it|Bake it|Steam it
3|To cut something into very small cubes.|Dice|Peel|Baste
4|Pasta that's al dente is like this.|Still a bit firm|Very soft|Covered in cheese
5|To julienne a carrot is to cut it into these.|Thin sticks|Circles|Cubes
#Old Egypt
1|Wrapped up, and not keen on visitors.|A mummy|A sphinx|A pharaoh
2|They wrote on this, and we got the word paper from it.|Papyrus|Parchment|Silk
3|The body of a lion, the head of a person, and no nose.|The Sphinx|The Minotaur|Anubis
4|The boy king whose tomb was found nearly full in 1922.|Tutankhamun|Rameses|Khufu
5|It had the same message in three kinds of writing, and that's how people learned to read hieroglyphs.|The Rosetta Stone|The Book of the Dead|Cleopatra's Needle
#Sea creatures
1|It walks sideways, and it'd like you to go away.|A crab|A prawn|A seal
2|It's not a fish and there's no jelly in it.|A jellyfish|A starfish|A whale
3|It has a tooth like a unicorn's horn.|A narwhal|A walrus|A swordfish
4|This is the biggest fish there is, and it eats tiny things.|The whale shark|The great white|The tuna
5|People thought it had been dead for 66 million years. Then one turned up in a net in 1938.|The coelacanth|The megalodon|The nautilus
#The body, in Latin
1|Your abs are in here.|Your belly|Your back|Your legs
2|Your patella is this.|Your kneecap|Your elbow|Your shoulder blade
3|Your clavicle is this.|Your collarbone|Your jaw|Your ankle
4|Your phalanges are these.|Your fingers and toes|Your ears|Your ribs
5|Your gluteus maximus is what you do this with.|Sit down|Chew|Wave
#Ball games
1|You can't use your hands, unless you're the goalkeeper.|Football|Rugby|Netball
2|Hoops, mallets, and very polite cheating.|Croquet|Polo|Hockey
3|Wickets, overs and tea.|Cricket|Rounders|Baseball
4|Two teams, one net, and three touches each side.|Volleyball|Tennis|Handball
5|It's played on horses.|Polo|Lacrosse|Hurling
#Sums that sound hard
1|Two dozen.|24|20|12
2|Three quarters of 100.|75|70|80
3|The degrees in a full circle.|360|180|100
4|Two to the power of ten.|1,024|1,000|512
5|The numbers from 1 to 100, all added up.|5,050|5,000|10,100
#Capitals
1|The capital of Spain.|Madrid|Barcelona|Seville
2|The capital of Japan.|Tokyo|Osaka|Kyoto
3|The capital of Kenya.|Nairobi|Mombasa|Kampala
4|The capital of Brazil.|Brasilia|Rio de Janeiro|Sao Paulo
5|The capital of Mongolia.|Ulaanbaatar|Astana|Bishkek
#Music makers
1|He was the King of Reggae, and he came from Nine Mile.|Bob Marley|Peter Tosh|Jimmy Cliff
2|It has black and white keys, and somebody's aunt has one.|A piano|A harp|A cello
3|He wrote music for a queen at three, or very nearly. He was on tour at six.|Mozart|Beethoven|Chopin
4|It's Australian, it's a long hollow branch, and you breathe in through your nose while you blow.|A didgeridoo|A bagpipe|An alphorn
5|Vivaldi wrote four of them, and named them after bits of the year.|Violin concertos|Operas|Symphonies
#Monsters
1|She had snakes for hair.|Medusa|Circe|The Hydra
2|It has one eye, in the middle.|A cyclops|A centaur|A griffin
3|Half man, half bull, lost in a maze.|The Minotaur|The Sphinx|Pan
4|Cut off a head, and two more grew.|The Hydra|Cerberus|The Kraken
5|The dog with three heads that guards the way to the dead.|Cerberus|Fenrir|Anubis
#On the farm
1|It gives you wool, and it isn't pleased.|A sheep|A cow|A hen
2|A boy pig that's all grown up.|A boar|A ram|A gander
3|A person who looks after bees.|An apiarist|An aviarist|A vintner
4|A donkey and a horse had one of these.|A mule|A pony|A zebra
5|A cow has one stomach with this many parts.|Four|Two|Seven
#Clothes
1|You need two of them, and one's always missing.|Socks|Hats|Scarves
2|Denim trousers, made with rivets, first sold to miners.|Jeans|Chinos|Dungarees
3|A Scottish pleated thing. Don't ask.|A kilt|A sari|A poncho
4|Silk comes from one of these.|A moth's caterpillar|A spider|A plant
5|The holes that laces go through.|Eyelets|Aglets|Welts
#Volcanoes and wobbles
1|The hot stuff that comes out.|Lava|Coal|Mud
2|It buried Pompeii.|Vesuvius|Etna|Krakatoa
3|A huge wave, often from an earthquake at sea.|A tsunami|A tornado|A tide
4|The ring round the Pacific where most of them happen is called this.|The Ring of Fire|The Bermuda Triangle|The Equator
5|The very light rock that floats in the bath.|Pumice|Marble|Flint
#Time
1|Sixty of them make a minute.|Seconds|Hours|Moments
2|It has an extra day in February.|A leap year|A jubilee|An equinox
3|Ten years.|A decade|A century|A fortnight
4|The clock that needs sunshine.|A sundial|An hourglass|A pendulum
5|The two days a year when day and night are nearly the same length.|Equinoxes|Solstices|Eclipses
#Famous fakes
1|It's meant to live in a very deep Scottish lake.|The Loch Ness Monster|The Kraken|The Yeti
2|Big feet, bigger mystery, North America.|Bigfoot|The Yeti|The Chupacabra
3|In 1957, a TV programme fooled Britain about where this grows.|Spaghetti|Rice|Cheese
4|Piltdown Man was made of a human skull and the jaw of one of these.|An orangutan|A gorilla|A pig
5|In 1770, this machine beat people at chess. There was a man in it.|The Turk|The Enigma|The Clockwork Prince
#Trees
1|Acorns come from it.|An oak|An elm|A pine
2|Conkers come from it.|A horse chestnut|A sycamore|A birch
3|Baseball bats are often made from it. So are lots of axe handles.|Ash|Balsa|Yew
4|Its leaf's on the Canadian flag.|A maple|A beech|A cedar
5|One of these in California is over 115 metres tall.|A coast redwood|A baobab|A eucalyptus
#Once upon a time
1|She left a glass shoe on the stairs.|Cinderella|Rapunzel|Snow White
2|He climbed a beanstalk, and he wasn't invited.|Jack|Hansel|Tom Thumb
3|It'd take her prince a ladder, or her hair.|Rapunzel|The Little Mermaid|Goldilocks
4|He spun straw into gold, and hated anybody knowing his name.|Rumpelstiltskin|The Pied Piper|Bluebeard
5|He wrote The Ugly Duckling and The Snow Queen.|Hans Christian Andersen|Jacob Grimm|Charles Perrault
`;var ue=`@font-face{font-family:"Alfa Slab One";src:url(fonts/alfa-slab-one-latin-400-normal.woff2) format("woff2");font-display:swap}
.q-six-down{--paper:#fffaf0;--go:#e0a72e;--ink:#2b2018;--ok:#5f9e5a;--no:#b23a34}.q-six-down .q-title h1{color:#b23a34;text-shadow:3px 3px 0 #fffaf0,6px 6px 0 #2b2018}.q-six-down .q-title p{background:#fffaf0;border:3px solid var(--ink);padding:10px 14px;transform:rotate(-1deg);display:inline-block}.q-six-down .q-front{background:#2f6b4f;color:#fffaf0}.q-six-down .q-front button{color:var(--ink)}
.sd-p{display:flex;gap:12px;width:min(900px,100%);justify-content:center;margin-bottom:12px}.sd-s{flex:1 1 0;max-width:270px;display:grid;grid-template-columns:auto 1fr;align-items:center;column-gap:8px;background:#fffaf0;border:3px solid var(--ink);border-radius:6px;padding:4px 12px;min-height:66px;align-content:center}.sd-s img{width:58px;height:58px;grid-row:1/3;object-fit:contain}.sd-s b{font-size:15px;line-height:1.1}.sd-s span{font:400 23px/1 "Alfa Slab One",Rubik,sans-serif;font-variant-numeric:tabular-nums}.sd-s:first-child{display:flex;flex-direction:column;align-items:flex-start;justify-content:center}.sd-s.ctl{box-shadow:0 0 0 4px #e0a72e}.sd-s.buzz{background:#ffe08a}.sd-s.ok{background:#bfe0b0}.sd-s.no{background:#efb5a8}
.sd-b{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;width:min(1000px,100%);background:#2f6b4f;border:12px solid #8a5a2f;border-radius:8px;outline:3px solid var(--ink);padding:14px;margin:0 0 auto}.sd-c{display:grid;gap:9px;grid-template-rows:58px;align-content:start}.sd-c h3{margin:0;font:700 16px/1.12 Rubik,sans-serif;color:#fffaf0;text-align:center;display:grid;place-items:center;text-wrap:balance}.sd-c button{font:400 25px/1 "Alfa Slab One",Rubik,sans-serif;min-height:58px;padding:0;border-radius:4px;background:#fff6da;box-shadow:2px 4px 0 #0005;position:relative}.sd-c button::before{content:"";position:absolute;top:5px;left:7px;width:9px;height:9px;border-radius:50%;background:#b23a34;border:1.5px solid var(--ink)}.sd-c button:nth-child(odd){transform:rotate(-1.2deg)}.sd-c button:nth-child(3n){transform:rotate(1.3deg)}.sd-c button:disabled{background:none;border-color:#0003;border-style:dashed;box-shadow:none}.sd-c button:disabled::before{display:none}.sd-c button.sel{background:#e0a72e}.theirs button:not(:disabled){opacity:.8}
.sd-o{position:absolute;inset:0;display:flex;padding:8px 14px 20px;background:#2b201866;z-index:2;overflow:auto}.sd-k{margin:auto;width:min(720px,100%);background:#fffaf0;border:4px solid var(--ink);border-radius:6px;padding:22px 26px;display:grid;gap:16px;justify-items:center;box-shadow:6px 8px 0 #0005;position:relative}.sd-w{margin:0;font:400 20px/1 "Alfa Slab One",Rubik,sans-serif;color:#b23a34}.sd-q span{opacity:.12;transition:opacity .15s}.sd-q span.on{opacity:1}.sd-lamp{width:60px;height:30px;border:3px solid var(--ink);border-radius:30px 30px 5px 5px;background:#7c6a5b}.sd-lamp.on{background:#ff5a3c;box-shadow:0 0 0 6px #ff5a3c44}.sd-a{width:100%;display:grid;gap:14px;justify-items:center;min-height:118px;align-content:center}.sd-a .go{min-width:200px}.three{grid-template-columns:1fr 1fr 1fr}.sd-buzz{width:min(300px,100%);min-height:92px;font:400 32px/1 "Alfa Slab One",Rubik,sans-serif;background:#b23a34;color:#fff;border-radius:50px}.sd-buzz.bad{background:#7c6a5b}.sd-n{margin:0;font-size:21px;font-weight:600;text-align:center}.sd-k output{font:400 44px/1 "Alfa Slab One",Rubik,sans-serif}.sd-k input[type=range]{width:100%;height:44px;accent-color:#b23a34}
@media(min-width:1000px){.q-six-down .q-stage{padding-left:22%}}.q-six-down .sd-o{padding-left:inherit}
.slim .sd-p{gap:6px;margin-bottom:8px}.slim .sd-s{padding:3px 6px;min-height:52px;column-gap:4px}.slim .sd-s img{width:34px;height:34px}.slim .sd-s b{font-size:13px}.slim .sd-s span{font-size:16px}.slim .sd-b{grid-template-columns:1fr;gap:7px;padding:8px;border-width:7px}.slim .sd-c{grid-template-columns:repeat(5,1fr);grid-template-rows:auto;gap:5px}.slim .sd-c h3{grid-column:1/-1;text-align:left;place-items:center start;font-size:15px}.slim .sd-c button{min-height:44px;font-size:18px}.slim .sd-c button::before{display:none}.slim .three{grid-template-columns:1fr}.slim .sd-k{padding:16px 14px}
.low .sd-p{margin-bottom:6px}.low .sd-s{min-height:40px;padding:2px 8px}.low .sd-s img{width:32px;height:32px}.low .sd-b{grid-template-columns:repeat(6,1fr);gap:5px;padding:6px;border-width:6px}.low .sd-c{grid-template-columns:1fr;grid-template-rows:34px;gap:4px}.low .sd-c h3{font-size:12px;text-align:center;place-items:center}.low .sd-c button{min-height:36px;font-size:16px}.low .three{grid-template-columns:1fr 1fr 1fr}.low .sd-k{gap:8px;padding:10px 14px}.low .sd-a{min-height:70px}.low .sd-buzz{min-height:58px}.low .sd-lamp{display:none}
.q-app.q-six-down{--rim:#58b3a4;--rim2:#22655a;--t1:#ffe9b0;--t2:#e03a4c;--t3:#7a1424}.q-app.q-app.q-six-down .q-front{color:#2b2140}
.sd-s.sd-s{border:0;border-radius:20px;background:linear-gradient(#fffdf6,#f3e6cc);box-shadow:inset 0 2px 0 #fff,0 5px 0 #a8926a,0 10px 18px #0005}.sd-s img{border-radius:14px}.sd-s.ctl{box-shadow:inset 0 2px 0 #fff,0 0 0 5px #ffbf2a,0 6px 0 5px #b8620a,0 12px 20px 4px #0005}.sd-s.buzz{background:linear-gradient(#fff2a8,#ffcf4a)}.sd-s.ok{background:linear-gradient(#c8f7b0,#6fd070)}.sd-s.no{background:linear-gradient(#ffc0b4,#f0707a)}
.sd-b.sd-b{border:0;outline:0;border-radius:24px;background:linear-gradient(#2c2154,#1a1238);box-shadow:inset 0 3px 8px #0008,0 0 0 8px #c98343,inset 0 0 0 2px #ffffff14,0 14px 0 6px #7a4618,0 28px 40px #0007}.sd-c h3{color:#ffe9b0}.q-app.q-app .sd-c button{background:linear-gradient(#5f8cff,#3a55d8);box-shadow:inset 0 2px 0 #ffffff80,inset 0 -4px 6px #0003,0 4px 0 #1f2f8a;color:#ffe89a;text-shadow:0 2px 0 #1f2f8a;border-radius:13px}.q-app.q-app .sd-c button:disabled{background:#ffffff0a;box-shadow:inset 0 2px 6px #0006}.q-app.q-app .sd-c button.sel{background:linear-gradient(#ffe27a,#f59a12);color:#4a2204;text-shadow:none}
.sd-w{color:#e03a4c}.sd-lamp.sd-lamp{border:0;width:74px;height:40px;border-radius:40px 40px 8px 8px;background:radial-gradient(circle at 40% 30%,#b88,#6a4a5a);box-shadow:inset 0 3px 4px #fff5,0 6px 0 #b8860b,0 9px 14px #0005}.sd-lamp.sd-lamp.on{background:radial-gradient(circle at 40% 30%,#fff8c8,#ffd23a 50%,#f59a12);box-shadow:inset 0 3px 4px #fffa,0 6px 0 #b8860b,0 0 40px 12px #ffd23a90}
.q-app.q-app .sd-buzz{border-radius:50%;width:176px;height:112px;border-radius:88px/56px;color:#fff;background:radial-gradient(circle at 40% 25%,#ff9a9a,#e8303c 55%,#b0141f);box-shadow:inset 0 5px 8px #fff8,0 9px 0 #7a0a14,0 18px 26px #0007;text-shadow:0 2px 0 #7a0a14;font-size:30px}.low .sd-buzz.sd-buzz{height:70px}.sd-n{font-weight:700}
.q-app.q-app.q-six-down .q-front{background:linear-gradient(#fffdf6,#fbf1dc)}.sd-c button.sd-c button::before,.q-app .sd-c button::before{display:none}
.q-app.q-app .sd-c button:disabled{color:#0000}
`;document.head.append(Object.assign(document.createElement("style"),{textContent:ue}));var E=[];for(let e of fe.trim().split(`
`)){if(e[0]==="#"){E.push({n:e.slice(1),c:[]});continue}let[t,a,r,i,d]=e.split("|");E.at(-1).c.push({v:+t,q:a,r,w:[i,d]})}var G=[{k:"badger",n:"Mr Tuffet"},{k:"hen",n:"Mrs Peck"}],ze=["Tuesday Night","The Scout Hut","Harvest Supper","The Bus Station","Raffle Night","The Fire Station","Cousin\u2019s Wedding","The Yacht Club","Half Past Seven","The Library Final","Town Against Town","The Big Hall","Regional Heats","Live on the Radio","The Long Table","The Grand Final"],Me=ze.map((e,t)=>({name:e,bell:[8,8,10,10,12,12,12,14,14,15,16,16,18,18,20,24][t],know:.34+t*.03,quick:3.1-t*.125,note:`${[8,8,10,10,12,12,12,14,14,15,16,16,18,18,20,24][t]} clues, then the bell`})),we={},be=()=>{for(let e of G)for(let t of[-1,0,1])we[e.k+t]??=ce(e.k,t)},D=e=>(e<0?"\u2212":"")+"\xA3"+ie(te(e)),L=e=>{let t=e.s;e.slots(""),x(".sd-p",e.stage).innerHTML=[{n:"You",me:1},...G].map((a,r)=>`<div class="sd-s${t.ctl===r?" ctl":""}${t.say?.i===r?" "+t.say.c:""}">${r?`<img src="${we[a.k+(t.say?.i===r?t.say.c==="ok"?1:-1:0)]}" alt="" width="64" height="64">`:""}<b>${a.n}</b><span>${D(t.pts[r])}</span></div>`).join("")},ee=e=>{let t=e.s;x(".sd-b",e.stage).innerHTML=t.cats.map((a,r)=>`<div class="sd-c"><h3>${R(E[a].n)}</h3>${E[a].c.map((i,d)=>`<button type="button" data-k="${r*5+d}" ${t.gone.includes(r*5+d)?"disabled":""} aria-label="${ne(E[a].n)} for ${i.v*100}">${t.gone.includes(r*5+d)?"":i.v*100}</button>`).join("")}</div>`).join("")},J=(e,t)=>{let a=x(".sd-o",e.stage);return a.innerHTML=t?`<div class="sd-k">${t}</div>`:"",a.hidden=!t,x(".sd-b",e.stage).inert=!!t,a},me=async(e,t,a,r=0)=>{let i=J(e,`<p class="q-q">${t}</p><output>\xA30</output><input type="range" min="${r}" max="${a}" step="50" value="${Z(a/2/50)*50}" aria-label="How much"><button type="button" class="go">That much</button>`),d=x("input",i),$=()=>x("output",i).textContent=D(+d.value);return d.oninput=()=>{$(),C.tick()},$(),x(".go",i).focus({preventScroll:!0}),await e.choose([x(".go",i)]),+d.value},xe=(e,t)=>{let a=Q("div","q-opts"+(t.length===3?" three":""),t.map((r,i)=>`<button type="button" class="q-o" data-o="${i}"><i>${"ABCD"[i]}</i><span>${R(r)}</span></button>`).join(""));return x(".sd-a",e).replaceChildren(a),V(".q-o",a)};async function _(e,t,a,r,i){await e.quiet();let d=e.s,$=J(e,`<p class="sd-w">${i?"The golden one":"For "+D(r)}</p><p class="q-q sd-q"></p><div class="sd-lamp" aria-hidden="true"></div><div class="sd-a"></div>`),g=x(".sd-q",$),H=R(a.q).split(" ");g.innerHTML=H.map(h=>`<span>${h}</span>`).join(" "),e.read(a.q);let F=V("span",g),y=X([a.r,...a.w]),A=.13,B=0,p=[!1,!!i,!!i],K=null,T=[0,1,2].map(h=>h?Math.random()<se(t.know+(h===1?.05:-.02)-(a.v||4)*.045+.1,.08,.92):0),w=x(".sd-a",$),n=Q("button","sd-buzz","Buzz");i||(n.dataset.o=0,w.append(n),n.focus({preventScroll:!0}));let c=h=>{B+=h/A,F.forEach((k,z)=>k.classList.toggle("on",z<B))};if(e.ticks.add(c),i)return await e.wait(H.length*A+.3),await e.quiet(),e.ticks.delete(c),S();let b=!1;return await e.lets(new Promise(h=>{let k=0,z=u=>{k+=u,k>=H.length*A+.25&&!(e.V.busy&&!e.D.hush&&k<14)&&(e.ticks.delete(z),n.onclick=null,h())};e.ticks.add(z),n.onclick=()=>{b||(b=!0,C.wrong(),n.textContent="Too soon!",n.classList.add("bad"))}})),e.ticks.delete(c),F.forEach(h=>h.classList.add("on")),x(".sd-lamp",$).classList.add("on"),C.pop(),b?setTimeout(()=>{n.isConnected&&n.classList.contains("bad")&&(n.classList.remove("bad"),n.textContent="Buzz")},700):n.textContent="Buzz!",v();async function v(){let h=[0,1,2].map(l=>l&&!p[l]&&T[l]?U(.55,t.quick*(.55+Math.random()*.9)):l&&!p[l]&&Math.random()<.16?t.quick*(1+Math.random()):99),k=b?.7:0;b=!1;let z=5.5;p[0]&&(n.disabled=!0);let u=await e.lets(new Promise(l=>{let f=0,M=0,I=m=>{M||(M=1,e.ticks.delete(q),n.onclick=null,l(m))},q=m=>{f+=m;let P=h[1]<h[2]?1:2;f>=h[P]?I(P):(f>z||p[0]&&ae(h[1],h[2])>50&&f>1)&&I(-1)};e.ticks.add(q),n.onclick=()=>{f>=k&&!p[0]&&I(0)}}));if(u<0)return w.innerHTML="",j();if(u===0)return C.buzz(),S();C.buzz(),d.say={i:u,c:"buzz"},L(e),w.innerHTML=`<p class="sd-n">${G[u-1].n} buzzed.</p>`,await e.wait(1);let s=T[u],o=s?a.r:a.w[O(Math.random()*a.w.length)];return w.innerHTML=`<p class="sd-n">\u201C${R(o)}.\u201D</p>`,await e.wait(1),d.pts[u]+=s?r:-r,d.say={i:u,c:s?"ok":"no"},L(e),C[s?"pop":"wrong"](),s?(d.ctl=u,e.miss(a.q,a.r),Math.random()<.4&&e.say("late","sad"),Y(`${G[u-1].n} got it.`)):(p[u]=!0,p[1]&&p[2]&&p[0]?j():(p[0]||e.say("steal","point"),await e.wait(.6),d.say=null,L(e),w.replaceChildren(n),n.textContent="Buzz!",p[0]||n.focus({preventScroll:!0}),v()))}async function S(){d.say={i:0,c:"buzz"},L(e);let h=xe($,y);w.insertAdjacentHTML("beforeend",'<div class="q-clock"><i></i></div>'),h[0].focus({preventScroll:!0});let k=x(".q-clock",w),z=await e.choose(h,{secs:i?14:7,tick:(s,o)=>{k.firstChild.style.transform=`scaleX(${o})`,k.classList.toggle("hot",o<.3)}}),u=z.i>=0&&y[z.i]===a.r;return h.forEach(s=>s.disabled=!0),await e.wait(i?.9:.15),h[y.indexOf(a.r)].classList.toggle("ok",u||i||p[1]&&p[2]),z.i>=0&&!u&&h[z.i].classList.add("no"),d.pts[0]+=u?r:-r,d.say={i:0,c:u?"ok":"no"},L(e),C[u?"right":"wrong"](),u?(d.ctl=0,d.right=(d.right||0)+1,e.result(!0,{secs:z.secs}),Y("")):(d.bad=1,e.miss(a.q,a.r),e.result(!1,{}),p[0]=!0,i||p[1]&&p[2]?Y(`It\u2019s ${R(a.r)}.`):(await e.wait(1.1),d.say=null,L(e),w.innerHTML='<p class="sd-n">Anybody else?</p>',v()))}async function j(){return e.miss(a.q,a.r),Y(`Nobody. It\u2019s ${R(a.r)}.`)}async function Y(h){h&&(w.innerHTML=`<p class="sd-n">${h}</p>`);let k=Q("button","go","Back to the board");w.append(k),k.focus({preventScroll:!0}),e.calm=!0,await e.choose([k]),e.calm=!1,d.say=null,J(e,"")}}re({slug:"six-down",title:"Six Down",font:"Alfa Slab One",show:"board",unit:"show",lines:he.six,voiced:le,levels:Me,build:pe,sub:"Quiz night at the village hall. Six subjects, two rivals, and somebody\u2019s aunt doing the scores.",goal:"Finish first or second in all 16 shows.",ending:"Sixteen shows, and the chair\u2019s yours. Mrs Peck says she let you win. She didn\u2019t.",how:["Pick a clue off the board. Bigger numbers are harder.","Read it. When the lamp lights up, buzz. If you press too soon, you\u2019re stuck for a moment.","Get it right and the money\u2019s yours. Get it wrong and you lose it, and the others can have a go.","One card on every board is golden. You get it to yourself, and you choose what to bet.","When the bell goes, there\u2019s one last question. Bet what you like."],keys:"<b>Keyboard:</b> arrows and Enter to pick a clue, Enter or 1 to buzz, 1 to 4 to answer, P to pause. <b>Gamepad:</b> stick and A.",song:{bpm:112,root:196,bass:[0,null,0,null,5,null,5,null,7,null,7,null,0,null,4,null],tune:[7,null,9,7,4,null,0,null,9,null,12,9,7,null,5,null,7,null,11,7,14,null,11,null,12,null,null,null,7,null,null,null],type:"triangle",chop:1,maj:1},challenges:[["win","Win a show"],["gold","Win the golden one"],["rich","Finish with \xA34,000"],["clean","Win without a single wrong answer"],["six","Win six shows"]],daily:e=>({name:"Today\u2019s show",bell:12,know:.55,quick:2.4,seed:e}),after(e,t,a){t.won&&(e.won("win"),e.count("wins"),e.s.bad||e.won("clean"),e.D.n.wins>=6&&e.won("six")),e.s.pts[0]>=4e3&&e.won("rich")},async teach(e){for(be(),e.s={pts:[0,0,0],cats:[],gone:[],ctl:0},e.ui('<div class="sd-p"></div><div class="sd-b"></div><div class="sd-o" hidden></div>'),L(e),await e.say("hi","wave"),await e.say("how","point");;){let t=e.s.pts[0];if(await _(e,{know:-1,quick:99},{v:1,q:"It says woof, and it\u2019s pleased to see you.",r:"A dog",w:["A postman","A door"]},100),e.s.pts[0]>t)break;J(e,"")}await e.say("minus"),e.s={}},async play(e,t){be();let a=e.s,r=t.seed?oe([...t.seed].reduce((n,c)=>n*31+c.charCodeAt(0)|0,3)):Math.random;if(!a.cats){let n=E.map((b,v)=>({id:"c"+v,i:v})),c=t.seed?X(n,r).slice(0,6):e.pick(n,6);c.forEach(b=>!t.seed&&e.saw(b.id)),Object.assign(a,{cats:c.map(b=>b.i),gone:[],pts:[0,0,0],ctl:0,gold:O(r()*6)*5+2+O(r()*3),n:0})}for(e.ui('<div class="sd-p"></div><div class="sd-b"></div><div class="sd-o" hidden></div>'),L(e),ee(e),e.resumed||await e.say("hi","wave");a.n<t.bell&&a.gone.length<30;){e.keep(),L(e),ee(e),e.level_(`${t.name}`),e.slots(`<span class="q-slot">${t.bell-a.n} <small>till the bell</small></span>`);let n=V(".sd-b button",e.stage),c=n.filter(S=>!S.disabled),b;if(a.ctl===0){e.pose("point"),(c.find(Y=>+Y.dataset.k%5===0)||c[0]).focus({preventScroll:!0}),e.calm=!0;let j=await e.choose(c);e.calm=!1,b=+c[j.i].dataset.k}else n.forEach(S=>S.tabIndex=-1),x(".sd-b",e.stage).classList.add("theirs"),await e.wait(.9),b=+c[O(Math.random()*c.length)].dataset.k,n.find(S=>+S.dataset.k===b).classList.add("sel"),C.pick(),await e.wait(.8),x(".sd-b",e.stage).classList.remove("theirs");a.gone.push(b),a.n++;let v={...E[a.cats[O(b/5)]].c[b%5]};if(b===a.gold)if(a.ctl===0){C.ring(),await e.say("double","cheer");let S=await me(e,`The golden one! It\u2019s from <b>${R(E[a.cats[O(b/5)]].n)}</b>. How much?`,U(500,a.pts[0])),j=a.pts[0];await _(e,t,v,S,1),a.pts[0]>j&&S>0&&e.won("gold")}else await _(e,t,v,v.v*100);else await _(e,t,v,v.v*100);ee(e),L(e)}a.last||(a.last=1,e.keep(),C.ring()),e.slots(""),await e.say("last","point");let i=U(0,a.pts[0]),d=i?await me(e,`You\u2019ve got ${D(i)}. One last question. How much do you bet?`,i):0,$=de.filter(n=>n.lv===3),g=e.pick($,1)[0];e.saw(g.id),await e.quiet();let H=J(e,`<p class="sd-w">The last question</p><p class="q-q">${R(g.q)}</p><div class="sd-a"></div>`),F=X([g.r,...g.w]),y=xe(H,F);e.read(g.q),y[0].focus({preventScroll:!0});let A=await e.choose(y),B=F[A.i]===g.r;y.forEach(n=>n.disabled=!0),y[A.i].classList.add("sel"),C.drum(16),await e.wait(1.5),y[F.indexOf(g.r)].classList.add("ok"),B||(y[A.i].classList.add("no"),e.miss(g.q,g.r,g.y)),C[B?"right":"wrong"](),a.pts[0]+=B?d:-d;for(let n of[1,2])if(a.pts[n]>0){let c=Z(a.pts[n]*(.2+Math.random()*.5)/50)*50;a.pts[n]+=Math.random()<t.know?c:-c}a.say={i:0,c:B?"ok":"no"},L(e);let p=x(".sd-a",H);p.insertAdjacentHTML("beforeend",`<p class="q-why">${R(g.y)}</p><button type="button" class="go">See who won</button>`),x(".go",p).focus({preventScroll:!0}),e.calm=!0,await e.choose([x(".go",p)]);let K=[0,1,2].sort((n,c)=>a.pts[c]-a.pts[n]||n-c),T=K.indexOf(0),w=T===0&&a.pts[0]>0;e.finish({won:w,stars:w?a.pts[0]>=2500?3:2:T<2?1:0,title:w?"You won!":T===1||T===0?"Second":"Last, by a feather",text:`You ${D(a.pts[0])}, ${G[0].n} ${D(a.pts[1])}, ${G[1].n} ${D(a.pts[2])}.`+(w&&a.pts[0]<2500?" Win with \xA32,500 for three stars.":""),say:w?"won":"lost"})}});
