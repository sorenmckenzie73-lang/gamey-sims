import{a as ua}from"./quiz-chunk-KE7WZIUR.js";import{a as ha}from"./quiz-chunk-4FNIRKY6.js";import{a as N,b as D,c as $,t as H,x as R,y as la}from"./quiz-chunk-W3S4OABX.js";var{sin:m,cos:W,PI:v,min:O,max:Ma,abs:da,floor:fa}=Math,ca=(a,o,e,r=0,n=16777215)=>{let{S:g,B:l,C:u,V:p,shade:y}=a;g(o,.3,e,.24,.2,0,1.5,.72,.82),g(o,.28,e,-.2,.24,0,1.05,.9,.82),l(o,1.14,.12,.52,n,.1,.03,0,.06),r===0?(u(o,.23,.27,.5,e,-.22,.55,0),u(o,.25,.25,.07,n,-.22,.8,0)):r===1?(u(o,.2,.24,.2,y(e,-.25),-.2,.42,0),l(o,.28,.3,.4,y(e,-.3),-.36,-.08,0,.05)):u(o,.22,.25,.18,y(e,.2),-.2,.42,0);for(let f=0;f<3;f++)u(o,.028,.028,.34,n,.1+f*.13,.41-f*.045,0,8).rotation.x=v/2};function pa(a,o){let{B:e,S:r,C:n,N:g,R:l,P:u,L:p,La:y,G:f,still:x,add:d}=a,F=o.s;o.sun(16771264,2.3,[-5,10,10],12,16773340,9067066,1),o.lamp(16760944,26,4.4,5.4,2.6,14),o.bits(60),o.fy=.1,a.sky("#8a3a1c","#8a3a1c");let Ta=a.tex(256,224,(t,i,s)=>{t.fillStyle="#e8862e",t.fillRect(0,0,i,s);let h=(c,w)=>{for(let[B,P]of[[62,"#ffb347"],[46,"#d84a2a"],[31,"#ffe2a8"],[17,"#8a2a4a"],[7,"#ffb347"]])t.fillStyle=P,t.beginPath(),t.arc(c,w,B,0,7),t.fill()};for(let[c,w]of[[64,56],[192,168],[-64,168],[320,56],[192,-56],[64,280]])h(c,w)},[11,6]),xa=e(F,44,22,.3,a.skin(Ta,.75),0,9,-3.4,.02);xa.castShadow=!1,d(x(t=>{for(let s=-4;s<20;s++)for(let h=0;h<13;h++)e(t,1.98,.2,1.98,s+h&1?11027503:15779984,-15+s*2,-.1,-2.6+h*2,.03);e(t,44,.7,.3,16773328,0,.35,-3.15,.08);for(let s of[4.1,6.1]){e(t,7.6,.2,1.1,10115632,-.6,s,-2.75,.06);for(let h of[-3.9,2.7])e(t,.18,.5,.8,8012834,h,s-.32,-2.85,.05)}let i=[15779914,4171936,15229002,16180932,9063050];for(let s=0;s<10;s++){let h=i[s%5],c=5.6+s%2*1.5,w=.35+fa(s/2)*.66;e(t,1.35,.56,1.1,h,c+m(s*7)*.08,w,-2.3,.05),e(t,1.4,.16,1.15,a.shade(h,-.18),c+m(s*7)*.08,w+.24,-2.3,.04),e(t,.6,.24,.05,16775920,c+m(s*7)*.08,w-.06,-1.73,.02)}}));let ka=[3119760,15777840,14694986,16777215,8010378,4157648,15759914,5615712];for(let t=0;t<2;t++)for(let i=0;i<5;i++){let s=x(h=>ca(a,h,ka[(i*3+t*2)%8],(i+t)%3,(i+t)%2?16777215:5909018));d(s,-3.6+i*1.45,4.24+t*2,-2.55,.5,.98)}let va=f(4.4,0,-1.4);d(x(t=>{n(t,.5,.6,.16,o.brass,0,.08,0),n(t,.06,.06,5.2,o.brass,0,2.6,0);let i=n(t,.42,1.05,1.05,16757575,0,5.4,0);i.material=p(16752704,.4,{emissive:10504200});for(let s=0;s<14;s++)r(t,.09,16773312,W(s/14*6.28)*1.02,4.86,m(s/14*6.28)*1.02)}),0,0,0,0,1,va),d(x(t=>{n(t,.62,.44,.9,16180932,0,.45,0),l(t,.62,.07,14174762,0,.62,0).rotation.x=v/2;for(let i=0;i<11;i++){let s=i/11*v*2;r(t,.55,[4168266,5748826][i%2],W(s)*.62,1.6+i%3*.35,m(s)*.5,.42,1.7,.2).rotation.set(m(s)*.5,-s,-W(s)*.6)}}),-6.6,0,-1.7,0,1.15);let A=f(0,0,.6);d(x(t=>{e(t,2.2,.95,2.1,3119760,0,.85,0,.3),e(t,.75,2.7,2.1,3119760,1.05,1.7,0,.34);for(let s of[-1.05,1.05])e(t,2.3,.62,.5,a.shade(3119760,-.1),0,1.45,s,.24);for(let s of[-.8,.9])for(let h of[-.8,.8])n(t,.09,.06,.42,o.brass,s,.2,h);for(let s=0;s<3;s++)r(t,.08,o.brass,.66,1.7+s*.5,0);u(t,.5,.8,4880600,-.1,1.7,.5).rotation.z=v/2-.12,u(t,.5,.8,4880600,-.1,1.7,-.45).rotation.z=v/2-.12,r(t,.72,16171050,.3,2.3,0,1,1.25,1.05)}),0,0,0,0,1,A);let z=46,V=.45,k=new N.InstancedMesh(new N.CylinderGeometry(V,V,1,22,1),o.lac(16777215,{roughness:.5}),z);k.castShadow=k.receiveShadow=!0,k.frustumCulled=!1,A.add(k);let C=f(0,0,0,A);ca(a,C,9054794,0,16777215);let Y=f(0,0,0,A);l(Y,.47,.1,4155584,0,0,0).rotation.y=v/2;let M=new N.Object3D,K=new N.Color;for(let t=0;t<z;t++)k.setColorAt(t,K.set(16777215));let Z=e(F,.16,.05,5.2,p(16777215,.3,{emissive:6307904}),0,.03,1.2,.02),J=d(x(t=>{e(t,.4,.1,.4,14694986,0,.05,0,.04),n(t,.05,.05,1.3,o.brass,0,.7,0),e(t,1.3,.6,.1,16773328,0,1.5,0,.06),e(t,1.14,.44,.12,14694986,0,1.5,.01,.05);for(let i=0;i<4;i++)e(t,.16,.24,.1,16777215,-.36+i*.24,1.5,.06,.02)})),S=a.goose(F,0,0,0,.8),I=0,X=0;return(t,i,s,h)=>{let c=s&&!h.menu&&s.leg!=null,w=c?s.room||9:6,B=c?s.leg:1.4+m(t*.9)*.9;I+=(B-I)*O(1,i*5),c&&s.leg>X&&o.burst(A.position.x-2-I,1.6,1.4,16,[16765498,16777215,14694986],3),X=c?s.leg:0;let P=.62,j=2.1,T=j+I*P,Ia=j+w*P+5.4,q=Ia/2-2.2;A.position.x=q;let Fa=m(t*17)*O(.05,da(B-I)*.05),U=z,Aa=b=>m(b*5+t*3.2)*O(.16,I*.022)*b,E=b=>1.72+Aa(b)-b*.12+Fa*b;for(let b=0;b<U;b++){let _=b/U,L=(b+1)/U,aa=-T*_,ea=-T*L,ta=E(_),oa=E(L),sa=ea-aa,ia=oa-ta,qa=Math.hypot(sa,ia);M.position.set((aa+ea)/2,(ta+oa)/2,.5),M.rotation.set(0,0,Math.atan2(ia,sa)-v/2);let na=T*L>T-1.25-I*.1,ra=na?.86:1.04;M.scale.set(ra,qa*1.04,ra),M.updateMatrix(),k.setMatrixAt(b,M.matrix);let Ca=fa((T-T*L)/.17);k.setColorAt(b,K.set(na?[16773848,15222842,16773848,16169002][Ca%4]:4880600))}k.instanceMatrix.needsUpdate=!0,k.instanceColor.needsUpdate=!0;let Q=-(T-1.25-I*.1);Y.position.set(Q,E(-Q/T),.5),C.position.set(-T-.18,E(1)-.02,.5),C.rotation.set(0,0,v/2+.18+m(t*2)*.06),C.scale.set(1.05,1.05,1.05),C.rotation.y=0;let Sa=q-T;S.position.set(Sa-2.05,.18+da(m(t*6))*.06*(c?.4:1),1.1),S.rotation.y=v/2-.15,S.rotation.x=0,S.neck.rotation.x=.55+m(t*6)*.08,S.lo.rotation.x=.12,a.life(S,t);let G=q-j-w*P-.5;Z.visible=J.visible=!!c,Z.position.x=G,J.position.set(G,0,-1.1),c?a.look({at:[(G+q+1.2)/2-.6,2.15,.4],from:[-.05,.12,1],w:Ma(8,q+1.6-G+4.2),h:5,area:h.low?[.16,.6,.84,.4]:h.slim?[0,.56,1,.3]:[.16,.62,.84,.38],fov:28}):a.look({at:[q-2.1,2.2,.4],from:[-.12,.12,1],w:8.6,h:4.4,area:h.area,fov:28})}}var ba=`T|1|The capital of Pakistan is Islamabad.|The Khyber Pass is on its border with Afghanistan.
F|1|The capital of Madagascar is Khartoum.|It's Antananarivo. Khartoum's the capital of Sudan.
T|1|The capital of Sudan is Khartoum.|The White Nile and the Blue Nile meet at Khartoum.
F|1|The capital of Russia is Yerevan.|It's Moscow. Yerevan's the capital of Armenia.
T|1|The capital of Libya is Tripoli.|More than 90% of it\u2019s desert, or nearly desert.
F|1|The capital of South Korea is Manila.|It's Seoul. Manila's the capital of the Philippines.
T|1|The capital of Australia is Canberra.|It\u2019s the biggest country with no land borders at all.
F|1|The capital of Iceland is Amsterdam.|It's Reykjavik. Amsterdam's the capital of the Netherlands.
T|1|The capital of Germany is Berlin.|The Danube starts here, in the Black Forest.
F|1|The capital of Finland is Stockholm.|It's Helsinki. Stockholm's the capital of Sweden.
T|1|The capital of Ukraine is Kyiv.|It\u2019s the second biggest country in Europe, after Russia.
F|1|The capital of Ethiopia is Accra.|It's Addis Ababa. Accra's the capital of Ghana.
T|1|The capital of Thailand is Bangkok.|It\u2019s the only way by land from the rest of Asia to Malaysia.
F|1|The capital of the Philippines is Islamabad.|It's Manila. Islamabad's the capital of Pakistan.
T|1|The capital of Saudi Arabia is Riyadh.|It\u2019s the biggest country in the world without a river.
F|1|The capital of New Zealand is Honiara.|It's Wellington. Honiara's the capital of the Solomon Islands.
T|1|The capital of the United Kingdom is London.|Nowhere in it\u2019s more than about 125 km from the sea.
F|1|The capital of Japan is Bangkok.|It's Tokyo. Bangkok's the capital of Thailand.
T|1|The capital of Canada is Ottawa.|About 90% of people live within 160 km of the border with the United States.
F|1|The capital of France is Vilnius.|It's Paris. Vilnius's the capital of Lithuania.
T|1|The capital of Sweden is Stockholm.|It\u2019s got almost 100,000 lakes.
F|1|The capital of Kazakhstan is Ankara.|It's Astana. Ankara's the capital of Turkey.
T|1|The capital of Peru is Lima.|The Amazon starts on a mountain here.
F|1|The capital of Mongolia is Phnom Penh.|It's Ulaanbaatar. Phnom Penh's the capital of Cambodia.
T|1|The capital of Argentina is Buenos Aires.|It\u2019s the second biggest in South America, after Brazil.
F|1|The capital of Jamaica is Santo Domingo.|It's Kingston. Santo Domingo's the capital of the Dominican Republic.
T|1|The capital of Chile is Santiago.|From top to bottom it\u2019s the longest country in the world.
F|1|The capital of Ireland is Prague.|It's Dublin. Prague's the capital of Czechia.
T|1|The capital of Turkey is Ankara.|It\u2019s in Asia and Europe. About 3% of it\u2019s on the European side.
F|1|The capital of Kenya is Accra.|It's Nairobi. Accra's the capital of Ghana.
T|1|The capital of Norway is Oslo.|There are about 50,000 islands along its edge.
F|1|The capital of Mexico is Panama City.|It's Mexico City. Panama City's the capital of Panama.
T|1|The capital of the United States is Washington DC.|It\u2019s the third biggest country, after Russia and Canada.
F|1|The capital of Venezuela is Georgetown.|It's Caracas. Georgetown's the capital of Guyana.
T|1|The capital of Italy is Rome.|There are two tiny countries right inside it.
F|1|The capital of Poland is Riga.|It's Warsaw. Riga's the capital of Latvia.
T|1|The capital of Iran is Tehran.|It goes from the Caspian Sea down to the Gulf.
F|1|The capital of Denmark is Minsk.|It's Copenhagen. Minsk's the capital of Belarus.
T|1|The capital of the Democratic Republic of the Congo is Kinshasa.|It\u2019s the second biggest country in Africa, and the equator goes through it.
F|1|The capital of Colombia is Georgetown.|It's Bogot\xE1. Georgetown's the capital of Guyana.
T|1|The capital of China is Beijing.|It\u2019s the biggest country that\u2019s all in Asia.
F|1|The capital of Papua New Guinea is Honiara.|It's Port Moresby. Honiara's the capital of the Solomon Islands.
T|1|The capital of India is New Delhi.|Kanchenjunga, the third highest mountain, is on its border.
F|1|The capital of Nigeria is Dakar.|It's Abuja. Dakar's the capital of Senegal.
T|1|The capital of Vietnam is Hanoi.|At its narrowest it\u2019s only 50 km across.
F|1|The capital of Greece is Vilnius.|It's Athens. Vilnius's the capital of Lithuania.
T|1|The capital of Portugal is Lisbon.|Madeira and the Azores belong to it, out in the Atlantic.
F|2|The capital of the Bahamas is Santo Domingo.|It's Nassau. Santo Domingo's the capital of the Dominican Republic.
T|2|The capital of Honduras is Tegucigalpa.|It\u2019s got a long Caribbean coast and hardly any Pacific one.
F|2|The capital of Afghanistan is Bangkok.|It's Kabul. Bangkok's the capital of Thailand.
T|2|The capital of the Netherlands is Amsterdam.|About a quarter of it\u2019s below the level of the sea.
F|2|The capital of the Dominican Republic is Nassau.|It's Santo Domingo. Nassau's the capital of the Bahamas.
T|2|The capital of Laos is Vientiane.|The Mekong River\u2019s most of its border with Thailand.
F|2|The capital of Belarus is Paris.|It's Minsk. Paris's the capital of France.
T|2|The capital of Namibia is Windhoek.|It\u2019s named after the Namib, which may be the oldest desert in the world.
F|2|The capital of Nicaragua is Ottawa.|It's Managua. Ottawa's the capital of Canada.
T|1|Sudan is bigger than Vietnam.|Sudan's about 5.6 times as big.
T|1|The United States is bigger than Colombia.|The United States's about 8.6 times as big.
F|2|Bangladesh is bigger than Thailand.|Thailand's about 3.5 times as big.
F|1|Kenya is bigger than India.|India's about 5.7 times as big.
T|1|Nigeria is bigger than Papua New Guinea.|Nigeria's about 2 times as big.
T|1|Mexico is bigger than the United Kingdom.|Mexico's about 8.1 times as big.
F|2|The Dominican Republic is bigger than Finland.|Finland's about 6.9 times as big.
F|2|Belgium is bigger than Cambodia.|Cambodia's about 5.9 times as big.
T|3|Mozambique is bigger than the Republic of the Congo.|Mozambique's about 2.3 times as big.
T|3|Ecuador is bigger than Georgia.|Ecuador's about 4.1 times as big.
T|1|Venezuela is bigger than Sweden.|Venezuela's about 2 times as big.
T|1|The Philippines is bigger than Ireland.|The Philippines's about 4.3 times as big.
F|2|The United Arab Emirates is bigger than Thailand.|Thailand's about 6.1 times as big.
T|3|Hungary is bigger than El Salvador.|Hungary's about 4.4 times as big.
T|2|India is bigger than Paraguay.|India's about 8.1 times as big.
F|2|Uruguay is bigger than Iraq.|Iraq's about 2.5 times as big.
F|1|Papua New Guinea is bigger than Iran.|Iran's about 3.6 times as big.
T|1|China is bigger than Mongolia.|China's about 6.1 times as big.
F|2|Austria is bigger than Kenya.|Kenya's about 6.9 times as big.
F|1|Thailand is bigger than Sudan.|Sudan's about 3.6 times as big.
T|1|Saudi Arabia is bigger than Japan.|Saudi Arabia's about 5.7 times as big.
T|2|Colombia is bigger than Nepal.|Colombia's about 7.7 times as big.
T|1|Canada is bigger than Mexico.|Canada's about 5.1 times as big.
T|2|Sweden is bigger than Nepal.|Sweden's about 3.1 times as big.
F|2|New Zealand is bigger than Botswana.|Botswana's about 2.2 times as big.
F|2|South Korea is bigger than Zimbabwe.|Zimbabwe's about 3.9 times as big.
F|1|Vietnam is bigger than Mongolia.|Mongolia's about 4.7 times as big.
T|1|Turkey is bigger than the Philippines.|Turkey's about 2.6 times as big.
T|3|Iraq is bigger than Lithuania.|Iraq's about 6.7 times as big.
F|2|Denmark is bigger than the United Arab Emirates.|The United Arab Emirates's about 1.9 times as big.
T|2|Germany is bigger than the United Arab Emirates.|Germany's about 4.3 times as big.
F|1|Portugal is bigger than Norway.|Norway's about 3.5 times as big.
T|2|Guyana is bigger than Denmark.|Guyana's about 5 times as big.
T|2|Somalia is bigger than Vietnam.|Somalia's about 1.9 times as big.
T|2|Angola is bigger than Ecuador.|Angola's about 4.4 times as big.
T|1|Russia is bigger than Argentina.|Russia's about 6.1 times as big.
F|2|Ireland is bigger than Laos.|Laos's about 3.4 times as big.
T|2|Madagascar is bigger than Czechia.|Madagascar's about 7.4 times as big.
F|2|Greece is bigger than Zimbabwe.|Zimbabwe's about 3 times as big.
T|2|Poland is bigger than the Netherlands.|Poland's about 7.5 times as big.
F|2|Nicaragua is bigger than Turkey.|Turkey's about 6 times as big.
F|2|Romania is bigger than Ethiopia.|Ethiopia's about 4.6 times as big.
F|2|Croatia is bigger than Belarus.|Belarus's about 3.7 times as big.
F|2|Norway is bigger than Namibia.|Namibia's about 2.5 times as big.
F|2|Afghanistan is bigger than Saudi Arabia.|Saudi Arabia's about 3.3 times as big.
T|2|Libya is bigger than Zambia.|Libya's about 2.3 times as big.
`;var ga=`T|A day on Venus is longer than its year.|It takes 243 of our days to spin once, and 225 to go round the Sun.
F|You can see the Great Wall of China from the Moon.|It's long, but it's only about as wide as a road. From the Moon you can't see any buildings at all.
T|Bananas are berries, but strawberries aren't.|It's about which bit of the flower they grow from.
F|Bulls get angry when they see red.|They can hardly see red at all. It's the flapping that does it.
T|Honey found in very old tombs was still fine to eat.|There's hardly any water in it, so nothing can live there.
F|Goldfish only remember things for three seconds.|They've been trained to come for food, and they still remembered months later.
T|An octopus has three hearts.|Two for the gills, one for everything else.
F|You only use ten per cent of your brain.|You use all of it. Even asleep, most of it's busy.
T|Scotland's national animal is a unicorn.|It's been on the royal coat of arms for hundreds of years.
F|Vikings wore helmets with horns on.|Nobody's found one. A costume designer for an opera put them there in the 1870s.
T|Wombats do square poos.|They stack them up to mark their patch. Round ones would roll off.
F|Lightning never strikes the same place twice.|The Empire State Building gets hit about 20 times a year.
T|Oxford University is older than the Aztec Empire.|People were teaching in Oxford by 1096.
F|Bats are blind.|They can all see. Some see very well.
T|The Eiffel Tower gets taller in summer.|Iron gets bigger when it's warm. It's a few centimetres at most.
F|Your hair and nails keep growing after you die.|Your skin dries out and shrinks back, so it just looks that way.
T|A group of owls is called a parliament.|They look wise and say very little. So, not really.
F|Napoleon was very short.|He was about average for a Frenchman then. French inches were longer than British ones, and that's where the muddle started.
T|Sharks were around before trees.|Sharks go back over 400 million years. Trees took a bit longer.
F|Chewing gum stays in your stomach for seven years.|It goes through like everything else. It just doesn't get digested on the way.
T|Cleopatra lived nearer to the Moon landing than to the building of the Great Pyramid.|About 2,000 years one way, and about 2,500 the other.
F|Camels keep water in their humps.|It's fat. They keep the water in their blood, and drink a bath's worth at once.
T|There's a country with no rivers at all.|Saudi Arabia is one. It has valleys that only fill up when it rains.
F|Ostriches bury their heads in the sand.|They dig their nests in it, and put their heads down to turn the eggs.
T|Your skeleton is wet.|Living bone has plenty of water in it, and blood running through. It's only dry in museums.
F|Mount Everest is the closest place on Earth to space, measured from the Earth's middle.|It's Chimborazo in Ecuador. The Earth bulges there, so the mountain gets a head start.
T|Pineapples take about two years to grow.|And you only get one from each plant at a time.
F|The North Star is the brightest star in the night sky.|Sirius is. The North Star's just very good at staying put.
T|Some turtles can breathe through their bottoms.|A few kinds can take in oxygen that way, under the ice in winter.
F|Penguins live at the North Pole.|Nearly all of them live south of the equator. The bears are up north.
T|A cloud can weigh as much as a hundred elephants.|A middling one holds about 500 tonnes of water. It's just very spread out.
F|Sugar makes children go wild.|Tests keep showing it doesn't. It's usually the party.
T|Some frogs freeze nearly solid in winter, and hop off in spring.|The wood frog does. Its heart stops, and then it starts again.
F|Humans came from chimpanzees.|We share a great-great-grandparent from about six or seven million years ago. We're cousins.
T|Lobsters taste with their feet.|They have little bristles on their legs for it.
F|Tomatoes are vegetables, if you ask a botanist.|They're fruit. They're even berries.
T|There are more ways to shuffle a pack of cards than there are atoms on Earth.|By a very long way. Every good shuffle has probably never happened before.
F|Dropping a penny off a tall building could kill somebody.|It tumbles, and the air slows it down. It'd sting.
T|The shortest war on record was over in less than an hour.|Britain and Zanzibar, 1896. About 40 minutes.
F|The Sahara is the biggest desert in the world.|Antarctica is. A desert's just somewhere it hardly ever rains or snows.
T|Butterflies taste with their feet.|They land on a leaf to see if it's good enough for the eggs.
F|Toads give you warts.|People give you warts. Toads are just bumpy.
T|One of the first computer bugs was a real moth.|They found it stuck in a machine in 1947, and taped it in the notebook.
F|If you shave, your hair grows back thicker.|It's blunt at the end, so it feels that way.
T|Sloths can hold their breath longer than dolphins.|They slow their hearts right down. About 40 minutes, against 10 or so.
F|Diamonds are made from coal.|Most of them are older than the first plants, and coal's made of plants.
T|Water can boil and freeze at the same time.|At just the right pressure and a bit above nought. It looks wrong.
F|Einstein failed maths at school.|He was brilliant at it. He'd done calculus by 15.
T|Neptune was found with maths before anybody saw it.|Uranus kept wandering off its path, so somebody worked out what was pulling it.
F|There's no gravity on the Space Station.|There's nearly as much as down here. They float because they're falling all the time, and missing.
T|A jiffy is a real length of time.|Engineers and scientists use it for different tiny bits of a second.
F|Carrots help you see in the dark.|They're good for you, but that was mostly a story put about in the war.
T|Giraffes have the same number of neck bones as you.|Seven. Theirs are just longer.
F|Marie Antoinette said let them eat cake.|It was in a book written when she was a child, about somebody else.
T|Crocodiles can't stick their tongues out.|It's held down along the bottom of the mouth.
F|Black holes suck in everything like a hoover.|Only what gets too close. If the Sun turned into one, we'd carry on going round it, in the dark.
T|Rats laugh when you tickle them.|It's too high for us to hear. They come back for more.
F|A coin toss is exactly 50-50.|Very nearly. It lands the way it started a tiny bit more often.
T|The dot on a letter i has a name.|It's a tittle.
F|The Sun is yellow.|It's white. The air scatters the blue, so it looks yellow from down here.
T|France uses more time zones than any other country.|Twelve, thanks to its islands all over the world.
F|Mice love cheese more than anything.|They'd sooner have seeds, or something sweet.
T|Hippos make their own sunscreen.|It's red and oily, and it keeps germs off too.
F|You lose most of your heat through your head.|You lose about as much as from any other bit that size. Wear a hat anyway.
T|Jamaica has sent a bobsleigh team to the Winter Olympics.|In 1988, to Calgary. They'd hardly seen snow. They crashed, got out, and walked to the finish.
F|Daddy longlegs are the most poisonous spider, but can't bite you.|It's never been shown to be true, and half the things called that aren't spiders.
T|Clouds of starlings can have thousands of birds, and none of them is in charge.|Each one just watches the few nearest to it.
F|Adding salt makes water boil much faster.|It makes it boil a tiny bit hotter, so it's slower if anything.
T|Some bamboo flowers only once in about a hundred years.|And then a lot of it does it all at once.
F|All deserts are hot.|The Gobi gets down to 40 below, and Antarctica's one too.
T|A bolt of lightning is hotter than the outside of the Sun.|About five times hotter, for a tiny moment.
F|Pirates made people walk the plank all the time.|There's hardly any sign of it. They mostly got it from books.
T|Reindeer's eyes change colour for the winter.|Gold in summer, blue in winter, to catch more light.
F|The tongue has a separate patch for each taste.|All of it can taste everything. That map came from a muddle in 1901 or so.
T|There's a jellyfish that can turn itself young again.|When it's hurt or starving, it goes back to being a blob and starts over.
F|George Washington had wooden teeth.|They were ivory, metal and real teeth. It's sadder than the story.
T|A blue whale's heart weighs about as much as a piano.|A small one. About 180 kilos.
F|Water goes down the plughole the other way in Australia.|A sink's far too small for that. It depends on the sink.
T|Ketchup was once sold as medicine.|In the 1830s, as tomato pills. It wasn't.
F|Glass is a very slow liquid, and that's why old windows are thicker at the bottom.|They were just made uneven, and people put the thick end down.
T|Humans glow in the dark.|About a thousand times too dimly for anybody to see.
F|You have to wait half an hour after lunch before you swim.|Nobody's shown it makes any difference. You might just feel full.
T|There's a kind of ant that explodes to protect its friends.|It covers the enemy in yellow goo. It only gets one go.
F|A dog's year is exactly seven of ours.|They grow up very fast, then slow down. It's different for big dogs and small ones.
`;var ma=`@font-face{font-family:Ultra;src:url(fonts/ultra-latin-400-normal.woff2) format("woff2");font-display:swap}
.q-pull-the-other-one{--paper:#fbeccd;--go:#e0a72e;--ink:#3a2418;--ok:#6f9a57;--no:#c94f3d}.q-pull-the-other-one .q-title h1{font-size:clamp(38px,6.6vw,82px);color:#fbeccd;text-shadow:0 0 0 #3a2418,4px 4px 0 #3a2418,-3px -3px 0 #3a2418,3px -3px 0 #3a2418,-3px 3px 0 #3a2418,7px 9px 0 #a8442f;line-height:1.02}.q-pull-the-other-one .q-title p{background:#6b2f3a;color:#fbeccd;padding:10px 15px;border:3px solid var(--ink);display:inline-block}.q-pull-the-other-one .q-front{border-radius:34px}.q-pull-the-other-one .q-box{border-radius:30px}
.po-c{width:min(640px,100%);background:#fbeccd;border:4px solid var(--ink);border-radius:34px;padding:20px 26px 22px;display:grid;gap:15px;box-shadow:0 0 0 7px #a8442f,0 0 0 11px var(--ink);margin:14px 0 auto}.po-h{margin:0;text-align:center;font:400 17px/1 Ultra,serif;color:#a8442f}.po-c .q-q{min-height:2.4em;display:grid;place-items:center}.po-t{display:grid;grid-template-columns:1fr 1fr;gap:14px}.po-t button{justify-content:center;font:400 clamp(20px,3vw,27px)/1 Ultra,serif;min-height:70px;border-radius:40px}.po-t .t{background:#bcd3a4}.po-t .f{background:#eeb29f}.po-t .sel{box-shadow:0 0 0 5px var(--ink)}.po-t .ok{background:var(--ok);color:#fff}.po-t .no{background:var(--no)}
.po-s{min-height:104px;display:grid;gap:10px;align-content:center;justify-items:center}.po-s p{margin:0;font-weight:600}.po-s>div{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:100%}.po-s b,.po-s small{display:block}.po-s small{font-weight:500}.po-s .q-why{width:100%;background:#fff8e6;font-weight:500}.po-s .sel{background:var(--go)}
@media(min-width:1000px){.q-pull-the-other-one .q-stage{padding-left:18%}}.slim .po-c{border-radius:24px;padding:14px 14px 16px;box-shadow:0 0 0 5px #a8442f,0 0 0 8px var(--ink);gap:11px}.low .po-c{padding:9px 16px;gap:7px;margin-top:8px}.low .po-c .q-q{min-height:0}.low .po-t button{min-height:46px}.low .po-s{min-height:70px;gap:5px}.low .po-s button{min-height:42px;padding:3px}
.q-app.q-pull-the-other-one{--rim:#e8483a;--rim2:#8a1f1a;--t1:#ffe9b0;--t2:#e8483a;--t3:#7a1a2a}
.q-app.q-app .po-t .t{background:linear-gradient(#b8f09a,#4ec25a);box-shadow:var(--shine),0 7px 0 #1f7a30,0 12px 20px #0004;color:#0f4a1c}.q-app.q-app .po-t .f{background:linear-gradient(#ffb09a,#f0584a);box-shadow:var(--shine),0 7px 0 #9a2018,0 12px 20px #0004;color:#5a0c08}.q-app.q-app .po-t button{border-radius:40px}.q-app.q-app .po-t .sel{box-shadow:0 0 0 5px #ffd23a,0 0 0 8px #b8620a}.po-h{color:#e8483a}.po-c.po-c{margin-bottom:0}.q-app.q-app .po-s .sel{background:linear-gradient(#ffe27a,#f59a12)}.po-s .q-why{background:#fff}
.q-app.q-app .po-t button:disabled:not(.sel,.ok,.no){background:linear-gradient(#e6e0d6,#cfc7ba);box-shadow:0 5px 0 #a39a8c;color:#8a8194}.q-app.q-app .po-t .sel:disabled:not(.ok,.no){color:#2b2140;opacity:1}
`;document.head.append(Object.assign(document.createElement("style"),{textContent:ma}));var Ea=ga.trim().split(`
`).map(a=>{let[o,e,r]=a.split("|");return{id:e,q:e,t:o==="T",y:r}}),Ga=["A Little Tug","The Left Sock","Nice Shoes","Bring a Friend","Stand Still","Is It, Though?","The Long Sofa","Wool Blend","Somebody\u2019s Uncle","Pub Facts","The Tall Tale","Knee Deep","Cross My Heart","It Was In a Book","Everybody Knows That","The Fine Print","On My Mother\u2019s Life","Honest","The Leg of the Table","The Last Laugh"],La=Ga.map((a,o)=>({name:a,n:o<2?8:10,places:o<3?1:o<10?2:3,close:1.9-o*.035,room:o<6?9:o<13?8:7,note:o<2?"8 to spot":`Leg room: ${o<6?9:o<13?8:7}`})),Da=ba.trim().split(`
`).map(a=>{let[o,e,r,n]=a.split("|");return{id:r,t:o==="T",lv:+e,q:r,y:n}});var Ra=["A bit","Quite","Very"],ya=a=>a.slots(`<span class="q-slot">${a.s.pts} <small>${a.s.pts===1?"point":"points"}</small></span><span class="q-slot">${a.s.k}<small>/${a.level.n||10}</small></span>`);async function wa(a,o,{teach:e}={}){await a.quiet(),a.ui(`<div class="po-c"><p class="po-h">${e?"Practice":"He says"}</p><p class="q-q">${H(o.q)}</p><div class="po-t"><button type="button" class="q-o t" data-o="0">True</button><button type="button" class="q-o f" data-o="1">Rubbish</button></div><div class="po-s"></div></div>`);let r=D(".po-c",a.stage),n=$(".po-t button",r);a.V.drop(),a.read(o.q),a.V.talking||a.pose("talk"),a.focus(".q-o");let g=await a.choose(n),l=g.i===0;n[g.i].classList.add("sel"),n.forEach(d=>d.disabled=!0);let u=D(".po-s",r);u.innerHTML=`<p>How sure are you?</p><div>${Ra.map((d,F)=>`<button type="button" data-o="${F}"><b>${d}</b><small>${F+1} ${F?"points":"point"}</small></button>`).join("")}</div>`;let p=$("button",u);n.forEach(d=>d.removeAttribute("data-o")),p[1].focus({preventScroll:!0}),u.scrollIntoView({block:"nearest"});let y=await a.choose(p);a.V.drop(),p.forEach(d=>d.disabled=!0),p[y.i].classList.add("sel");let f=l===o.t,x=y.i+1;return R.drum(4+y.i*3),await a.wait(.35+y.i*.3),n[o.t?0:1].classList.add("ok"),f||n[g.i].classList.add("no"),R[f?"right":"wrong"](),u.innerHTML=`<p class="q-why"><b>${o.t?"It\u2019s true.":"It\u2019s rubbish."} ${f?"+":"\u2212"}${x}</b>${H(o.y)}</p><button type="button" class="go">Go on, then</button>`,{ok:f,st:x,go:async()=>{let d=D(".go",u);d.scrollIntoView({block:"nearest"}),d.focus({preventScroll:!0}),a.calm=!0,await a.choose([d]),a.calm=!1}}}la({slug:"pull-the-other-one",title:"Pull the Other One",font:"Ultra",show:"survey",unit:"visit",lines:ua.pull,voiced:ha,levels:La,build:pa,sub:"Some of what Volt tells you is true. Some of it he\u2019s made up. It\u2019s your leg.",goal:"Get through all 20 visits without your leg reaching the door.",ending:"Twenty visits, and your trousers still fit. The shop\u2019s asked you to stop coming in.",how:["Volt tells you something. Say if it\u2019s true or rubbish.","Then say how sure you are. A bit is one point, quite is two, very is three.","If you\u2019re right, you win those points. If you\u2019re wrong, your leg gets that much longer.","If your foot reaches the line on the floor, you\u2019re out of the shop."],song:{bpm:104,root:146.8,bass:[0,null,0,3,null,5,null,0,-2,null,-2,0,null,3,null,2],tune:[null,null,12,null,10,null,7,null,null,null,10,12,null,null,3,null,null,5,null,7,null,null,10,null,7,null,5,null,3,null,null,null],type:"sawtooth"},challenges:[["short","Finish with your leg the length it started"],["brave","Three very sures in a row, all right"],["best","Score 22 or more"],["spot","Spot 50 bits of rubbish"],["days","Do Today\u2019s on five days"]],daily:a=>({name:"Today\u2019s visit",n:10,places:2,close:1.6,room:8,seed:a}),after(a,o,e){e&&!a.s.leg&&a.won("short"),a.s.pts>=22&&a.won("best"),a.D.n.spot>=50&&a.won("spot"),a.D.n.days>=5&&a.won("days")},async teach(a){Object.assign(a.s,{pts:0,leg:0,k:0,room:9}),await a.say("hi","wave"),await a.say("how","point");for(let o of[{q:"Fish live in water.",t:!0,y:"So far, so good."},{q:"I\u2019m seven metres tall.",t:!1,y:"Six and a half."}]){let e=await wa(a,o,{teach:1});e.ok||(a.s.leg+=e.st),a.s.pts+=e.ok?e.st:0,await e.go()}await a.say("sure","think"),a.s={}},async play(a,o){let e=a.s;e.pts??=0,e.leg??=0,e.k??=0,e.room=o.room,e.used??=[],a.resumed||await a.say("hi","wave");let r=0;for(;e.k<o.n;){a.keep(),ya(a);let l=e.k%5===3||e.k%5===1&&a.i>2?a.pick(Da.filter(p=>p.lv<=o.places&&!e.used.includes(p.id)),1)[0]:null;if(l&&(e.used.push(l.id),a.saw(l.id)),!l){let p=e.t==null?Math.random()<.5:Math.random()<(e.t?.35:.65),y=Ea.filter(f=>!e.used.includes(f.id)&&f.t===p);l=a.pick(y,1)[0],e.used.push(l.id),a.saw(l.id)}e.t=l.t;let u=await wa(a,l);if(e.k++,u.ok?(e.pts+=u.st,l.t||a.count("spot"),r=u.st===3?r+1:0,r===3&&a.won("brave"),r>1||Math.random()<.4?a.say("right","thumbsup"):a.result(!0)):(r=0,e.leg+=u.st,R.squelch(),a.miss(l.q,l.t?"true":"rubbish",l.y),e.leg>=5?a.say("long","shocked"):a.result(!1)),ya(a),a.keep(),await u.go(),e.leg>=o.room){a.finish({stars:0,title:"Your foot\u2019s out of the door",text:"That\u2019s all the leg room there is. A bit sure is allowed, you know."});return}}let n=o.n*3,g=e.pts-e.leg*.5;a.finish({stars:g>=n*.7?3:g>=n*.45?2:1,title:g>=n*.7?"Can\u2019t be fooled":"Still standing",text:`${e.pts} ${e.pts===1?"point":"points"}, and your leg\u2019s ${e.leg?e.leg+" longer":"the same as it was"}.${g<n*.7?" Be surer, or be shorter, for three stars.":""}`})}});
