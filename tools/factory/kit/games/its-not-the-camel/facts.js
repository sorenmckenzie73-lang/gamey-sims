// What's true about what. Every line says which clues are true of it, and after the question mark, which ones we won't ask about because somebody could argue.
// If it isn't in either list, the clue's definitely not true of it.
import{C}from'../not-there-goose/world.js';import{LB}from'../not-there-goose/geo.js';import{F,pieces}from'../flags-in-the-wash/flags.js';
export const CLUE={
animals:{f:['It’s got feathers','It hasn’t got any feathers'],y:['It can fly','It can’t fly'],e:['It lays eggs','It doesn’t lay eggs'],b:['It’s got a backbone','It hasn’t got a backbone'],4:['It’s got four legs','It hasn’t got four legs'],6:['It’s got six legs','It hasn’t got six legs'],8:['It’s got eight legs','It hasn’t got eight legs'],o:['It’s got no legs at all','It’s got legs'],s:['It lives in the sea','It doesn’t live in the sea'],m:['It feeds its babies milk','It doesn’t feed its babies milk'],t:['It’s stripy','It isn’t stripy'],a:['You can find it wild in Africa','It doesn’t live wild in Africa'],p:['It carries its baby in a pouch','It hasn’t got a pouch for its baby'],w:['It spins webs','It doesn’t spin webs'],G:['Grown up, it’s heavier than most people','Grown up, it’s lighter than most people'],x:['It’s an insect','It isn’t an insect'],i:['It’s a fish','It isn’t a fish'],k:['It only eats plants','It doesn’t only eat plants'],j:['You’d see it on lots of farms','You wouldn’t see it kept on farms'],z:['It’s got a shell','It hasn’t got a shell']},
food:{T:['It grows on a tree','It doesn’t grow on a tree'],U:['It grows under the ground','It doesn’t grow under the ground'],D:['There’s milk or cheese in it','There’s no milk or cheese in it'],M:['There’s meat in it','There’s no meat in it'],B:['It’s been in an oven','It hasn’t been in an oven'],P:['It’s part of a plant, just as it is','It isn’t part of a plant'],F:['You’d put it in a fruit bowl','You wouldn’t put it in a fruit bowl'],R:['It’s red on the outside','It isn’t red on the outside'],Y:['It’s yellow on the outside','It isn’t yellow on the outside'],G:['It’s green on the outside','It isn’t green on the outside'],H:['It’s got one big stone in the middle','It hasn’t got one big stone in the middle']},
things:{I:['You play music on it','You don’t play music on it'],W:['It’s got wheels','It hasn’t got wheels'],Y:['It goes up in the air','It doesn’t go up in the air'],S:['It goes on water','It doesn’t go on water'],E:['It’s got an engine or a motor','It hasn’t got an engine or a motor'],B:['You blow into it','You don’t blow into it'],C:['It’s got strings','It hasn’t got strings'],K:['It’s got keys like a piano','It hasn’t got keys like a piano'],P:['You pedal it','You don’t pedal it'],T:['It’s a tool for making or mending things','It isn’t a tool'],Q:['You can ride on it or in it','You can’t ride on it'],L:['It’s got a sharp blade','It hasn’t got a sharp blade']}};
export const SET={
animals:`Lion|lion|b4maG
Tiger|tiger|b4mtG
Leopard|leopard|b4ma?G
Zebra|zebra|b4mtaGk
Elephant|elephant|b4maGk
Giraffe|giraffe|b4maGk
Rhino|rhinoceros|b4maGk
Hippo|hippopotamus|b4maG?k
Gorilla|gorilla|bmaG?4k
Kangaroo|kangaroo|bmpk?4G
Koala|koala|b4mpk
Panda|panda|b4mG?k
Polar bear|polar-bear|b4mG?s
Bear|bear|b4mG
Fox|fox|b4m?aj
Wolf|wolf|b4m?Ga
Cat|cat|b4m?aj
Dog|dog|b4m?Gaj
Hedgehog|hedgehog|b4m?a
Beaver|beaver|b4mk
Otter|otter|b4m?sa
Raccoon|raccoon|b4m?t
Skunk|skunk|b4mt
Rabbit|rabbit|b4mk?aj
Mouse|mouse|b4m?akj
Hamster|hamster|b4m?k
Bat|bat|bym?4akG
Cow|cow|b4mGkj?a
Pig|pig|b4mGj?ak
Sheep|ewe|b4mkj?aG
Goat|goat|b4mkj?aG
Horse|horse|b4mGk?aj
Donkey|donkey|b4mk?aGj
Camel|camel|b4mGk?aj
Llama|llama|b4mGk?j
Deer|deer|b4mk?Gaj
Bison|bison|b4mGk?j
Sloth|sloth|b4m?k
Seal|seal|bm?sGoa4
Dolphin|dolphin|bmGo?sa
Whale|spouting-whale|bmsGo?a
Shark|shark|bio?eGask
Fish|tropical-fish|bio?estkaj
Octopus|octopus|es?8oGa
Squid|squid|es?8oGa
Crab|crab|e?s8zka
Lobster|lobster|es?8za
Jellyfish|jellyfish|so?eGa
Snail|snail|ez?oska
Snake|snake|bo?etGas
Crocodile|crocodile|b4eaG?sj
Turtle|turtle|b4ez?sGka
Frog|frog|b4e?a
Owl|owl|bfye?a
Eagle|eagle|bfye?a
Parrot|parrot|bfye?ka
Duck|duck|bfye?ajk
Swan|swan|bfye?ka
Flamingo|flamingo|bfyea?mk
Peacock|peacock|bfye?akj
Chicken|rooster|bfej?yak
Turkey|turkey|bfej?yk
Ostrich|ostrich|bfea?Gjk
Penguin|penguin|bfe?sap
Goose|goose|bfye?jka
Bee|honeybee|xyet6?kaj
Ant|ant|xe6?yka
Butterfly|butterfly|xye6?kat
Ladybird|lady-beetle|xye6?a
Mosquito|mosquito|xye6?kat
Spider|spider|8we?at
Scorpion|scorpion|8?at`,
food:`Apple|red-apple|TPF?RGY
Pear|pear|TPF?YG
Banana|banana|YPF?T
Cherries|cherries|TPFRH
Grapes|grapes|PF?GR
Strawberry|strawberry|PFR
Lemon|lemon|TPFY
Tangerine|tangerine|TPF
Peach|peach|TPFH?RY
Mango|mango|TPFH?YGR
Watermelon|watermelon|PG?F
Pineapple|pineapple|PF?YG
Coconut|coconut|TP?FH
Kiwi fruit|kiwi-fruit|PF?TG
Carrot|carrot|UP
Potato|potato|UP?Y
Onion|onion|P?URY
Garlic|garlic|UP
Broccoli|broccoli|PG
Tomato|tomato|PR?FG
Aubergine|eggplant|P?F
Sweetcorn|ear-of-corn|PY?FG
Chilli|hot-pepper|PR?FG
Mushroom|mushroom|?UPR
Bread|bread|B?DPY
Croissant|croissant|B?DPY
Pizza|pizza|BD?MPRY
Hamburger|hamburger|M?DBPY
Hot dog|hot-dog|M?DBPRY
Cheese|cheese-wedge|D?YBR
Ice cream|soft-ice-cream|D?YRBP
Doughnut|doughnut|?DBPRY
Pancakes|pancakes|D?BPY
Taco|taco|?MDBPYRG
Sushi|sushi|?MPRGU
Spaghetti|spaghetti|?DMPRYB
Egg|egg|?MY
Popcorn|popcorn|?DPYR
Peanuts|peanuts|UP?FY`,
things:`Accordion|accordion|IK
Banjo|banjo|IC
Guitar|guitar|IC?E
Violin|violin|IC
Drum|drum|I
Trumpet|trumpet|IB
Saxophone|saxophone|IB?K
Maracas|maracas|I
Aeroplane|airplane|WYEQ?SL
Helicopter|helicopter|YEQ?WLS
Bicycle|bicycle|WPQ
Motorbike|motorcycle|WEQ
Bus|bus|WEQ
Car|automobile|WEQ
Ambulance|ambulance|WEQ
Tractor|tractor|WEQ?T
Tram|tram|WEQ
Racing car|racing-car|WEQ
Skateboard|skateboard|WQ?T
Scooter|kick-scooter|WQ?ET
Roller skate|roller-skate|W?QT
Canoe|canoe|SQ
Sailing boat|sailboat|SQ?E
Speedboat|speedboat|SEQ
Ship|passenger-ship|SEQ
Sledge|sled|Q?T
Rocket|rocket|YE?Q
Kite|kite|Y?C
Hammer|hammer|T
Saw|carpentry-saw|TL
Axe|axe|TL
Screwdriver|screwdriver|T?L
Spanner|wrench|T
Scissors|scissors|L?T
Umbrella|umbrella|?SYT
Key|key|?T
Pencil|pencil|?T
Tent|tent|?TC
Toothbrush|toothbrush|?E
Telescope|telescope|?ET
Camera|camera|?E
Anchor|anchor|?ST
Big wheel|ferris-wheel|YQE?W
Teapot|teapot|
Alarm clock|alarm-clock|?E
Teddy bear|teddy-bear|
Candle|candle|?T
Balloon|balloon|YB?CS`};
export const SN={animals:'Animals',food:'Food',things:'Things',flags:'Countries'};
// each one: id, name, picture, and a function that answers a clue: true, false, or undefined when we won't say
export const ALL={};const add=(k,o)=>{(ALL[k]??=[]).push({...o,k,id:k[0]+':'+o.n});};
const word=(n,c)=>{const w=/^[A-Za-z]+$/.test(n)?n.toUpperCase():'';if(!w)return;if(c[0]==='#')return w.length===+c.slice(1);if(c==='V')return'AEIOU'.includes(w[0]);if(c==='2')return/(.)\1/.test(w);if(c[0]==='^')return w[0]===c[1];};
for(const k in SET)for(const l of SET[k].split('\n')){const[n,pic,a]=l.split('|'),[y,q='']=a.split('?');add(k,{n,pic,is:c=>c[0]==='~'?word(n,c.slice(1)):y.includes(c)?true:q.includes(c)?undefined:false});}
// countries. Everything's worked out from the map, the flags and the Factbook's numbers
const LAND='af ad am at az by bt bo bw bf bi cf td cz sz et hu kz kg la ls li lu mk mw md ml mn np ne py rw sm rs sk ss ch tj tm ug uz va zm zw'.split(' '),FAR=new Set('fr nl gb us no dk es pt cl au nz ec'.split(' ')),RG={eu:'Europe',af:'Africa',as:'Asia',na:'North or Central America',ca:'the Caribbean',sa:'South America',oc:'Oceania'};export{RG};
const up=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
for(const c of C){if(!F[c.i]||!LB[c.i])continue;const nm=c.n.replace(/^the /,''),cs=new Set(pieces(c.i,3,2).map(p=>p.c)),P=LB[c.i].P,lo=Math.min(...P.map(p=>p.b[2])),hi=Math.max(...P.map(p=>p.b[3]));
 add('flags',{n:nm[0].toUpperCase()+nm.slice(1),flag:c.i,c,is:q=>{const k=q[0],v=q.slice(1);if(k==='@')return c.r==='xx'?undefined:c.r===v;if(k==='s')return!LAND.includes(c.i);if(k==='b')return c.odd&&!c.nb.length?undefined:c.nb.length>0;if(k==='n')return FAR.has(c.i)||Math.abs(lo)<.4||Math.abs(hi)<.4?undefined:lo>0;if(k==='u')return FAR.has(c.i)||Math.abs(lo)<.4||Math.abs(hi)<.4?undefined:hi<0;if(k==='B'){const r=c.ar/243610;return r>1.3?true:r<.75?false:undefined;}if(k==='H'){const r=c.ar/1e6;return r>1.15?true:r<.87?false:undefined;}if(k==='t')return v===c.i?undefined:c.nb.includes(v)?true:c.odd?undefined:false;if(k==='c')return c.c?up(c.c)[0]===v:undefined;if(k==='f'){if(cs.has(v))return true;if(v==='r'&&(cs.has('m')||cs.has('o'))||v==='y'&&cs.has('o')||v==='b'&&cs.has('l'))return undefined;return false;}if(k==='~')return word(up(nm),v);}});}
export const BY={};for(const k in ALL)for(const x of ALL[k])BY[x.id]=x;
const NM=Object.fromEntries(C.map(c=>[c.i,c.n]));
// words for a clue, if it's true, and if it isn't
export function say(k,q){if(q[0]==='~'){const v=q.slice(1);if(v[0]==='#')return[`Its name’s got ${['','','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'][+v.slice(1)]} letters in it`,`Its name hasn’t got ${['','','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'][+v.slice(1)]} letters in it`];if(v==='V')return['It starts with a vowel','It doesn’t start with a vowel'];if(v==='2')return['It’s got a double letter in its name','There’s no double letter in its name'];return[`It starts with ${v[1]}`,`It doesn’t start with ${v[1]}`];}
 if(k!=='flags')return CLUE[k][q];const c=q[0],v=q.slice(1);return c==='@'?[`It’s in ${RG[v]}`,`It isn’t in ${RG[v]}`]:c==='s'?['It’s got a coast on the sea','It hasn’t got a coast on the sea']:c==='b'?['It shares a border with another country','It doesn’t share a border with anybody']:c==='n'?['All of it’s north of the equator','It isn’t all north of the equator']:c==='u'?['All of it’s south of the equator','It isn’t all south of the equator']:c==='B'?['It’s bigger than the United Kingdom','It’s smaller than the United Kingdom']:c==='H'?['It’s bigger than a million square kilometres','It’s smaller than a million square kilometres']:c==='t'?[`It’s right next to ${NM[v]}`,`It isn’t next to ${NM[v]}`]:c==='c'?[`Its capital starts with ${v}`,`Its capital doesn’t start with ${v}`]:[`There’s ${{r:'red',b:'blue',g:'green',y:'yellow',w:'white',k:'black'}[v]} in its flag`,`There’s no ${{r:'red',b:'blue',g:'green',y:'yellow',w:'white',k:'black'}[v]} in its flag`];}
