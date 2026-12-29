import{d as s,e as h,g as d,i as c}from"./quiz-chunk-765AMFOP.js";import"./quiz-chunk-BN7B4CP4.js";import"./quiz-chunk-EC3FTYZB.js";import"./quiz-chunk-6TWUHY6F.js";import"./quiz-chunk-FZVQKVIQ.js";var u=`1492|Columbus reached the Caribbean
1605|The Gunpowder Plot failed in London
1666|The Great Fire of London
1769|Captain Cook reached New Zealand
1776|The American Declaration of Independence
1783|People first flew in a hot air balloon
1789|The French Revolution began
1815|Napoleon lost at Waterloo
1851|The Great Exhibition opened in London
1859|Darwin published On the Origin of Species
1869|The Suez Canal opened
1876|Bell patented the telephone
1886|The Statue of Liberty was unveiled
1889|The Eiffel Tower opened
1896|The first modern Olympic Games, in Athens
1903|The Wright brothers flew an aeroplane
1911|Amundsen reached the South Pole
1912|The Titanic sank
1914|The First World War began
1922|Tutankhamun's tomb was found
1928|Fleming noticed penicillin
1930|The first football World Cup
1939|The Second World War began
1945|The Second World War ended
1953|Hillary and Tenzing climbed Everest
1954|Bannister ran a mile in under four minutes
1957|Sputnik went into orbit
1961|Gagarin became the first person in space
1962|Jamaica became independent
1963|Martin Luther King said "I have a dream"
1969|People first walked on the Moon
1977|Star Wars came out
1981|The first space shuttle launched
1989|The Berlin Wall came down
1990|The Hubble telescope was launched
1994|Nelson Mandela became president of South Africa
1994|The Channel Tunnel opened
1997|Dolly the sheep was shown to the world
2001|Wikipedia started
2005|The first video went on YouTube
2007|The first iPhone went on sale
2008|Usain Bolt won his first Olympic gold
2010|The Burj Khalifa opened
2012|The Curiosity rover landed on Mars
2015|A spacecraft flew past Pluto
1066|The Normans won the Battle of Hastings
1215|King John sealed the Magna Carta
1348|The Black Death reached England
1564|William Shakespeare was born
1588|The Spanish Armada sailed against England
1620|The Mayflower crossed the Atlantic
1687|Isaac Newton published his laws of motion
1781|William Herschel discovered Uranus
1804|Haiti became independent
1805|The Battle of Trafalgar
1825|The Stockton and Darlington Railway opened
1837|Queen Victoria came to the throne
1840|The Penny Black, the first postage stamp
1846|The planet Neptune was discovered
1861|The American Civil War began
1863|The first underground railway opened, in London
1865|Slavery was abolished in the United States
1883|Krakatoa erupted
1893|New Zealand gave women the vote
1895|Wilhelm R\xF6ntgen discovered X-rays
1901|The first Nobel Prizes were given
1905|Einstein published special relativity
1908|The Ford Model T went on sale
1918|The First World War ended
1927|Lindbergh flew alone across the Atlantic
1930|Pluto was discovered
1937|The Golden Gate Bridge opened
1938|The first Superman comic
1948|The Empire Windrush arrived in Britain
1952|Elizabeth the Second became queen
1955|Rosa Parks refused to give up her bus seat
1960|Piccard and Walsh reached the deepest part of the sea
1965|Alexei Leonov made the first spacewalk
1967|The first human heart transplant
1971|The first email was sent
1973|The first call on a handheld mobile phone
1974|The Rubik's Cube was invented
1980|Pac-Man arrived in arcades
1985|Live Aid
1986|Halley's Comet last passed by
1991|The World Wide Web opened to everyone
1995|The first Toy Story film came out
1997|The first Harry Potter book came out
2000|The first crew moved into the Space Station
2004|Facebook started
2006|Pluto stopped being called a planet
2009|Usain Bolt ran 100 metres in 9.58 seconds
2016|The first gravitational waves were announced
2019|The first picture of a black hole
2021|A helicopter flew on Mars
`;var T=s(u).map(a=>({y:+a[0],t:a[1]})).map(a=>({...a,lv:a.y>1950?.1:a.y>1880?.45:.85}));c({slug:"what-year-was-it",title:"What Year Was It?",logo:"What Year <i>Was It?</i>",sub:"It happened. But when?",goal:"Place every event in all 20 rounds.",ending:"You were there for all of it, weren\u2019t you?",levels:h("Last Week|The Nineties|Flares|Black and White|Radio Days|Steam|Gas Lamps|Top Hats|Quill Pens|Wigs|Muskets|Tall Ships|Parchment|Knights|Longbows|Sundials|Cobwebs|Ancient|Dusty Attic|The Beginning",15,9),how:["You see something that really happened.","Press the year it happened. The other years get closer as you go."],look:{pat:"checks",col:["#6b4a2b","#604225"]},want:2.1,top:.5,hook:()=>"What *year* was it?",homepics:["hourglass-not-done","crown"],tune:{bpm:104,root:138.6,ch:[0,4,5,3],kit:"swing",bass:"x...x.x.x.x.x...",lead:[0,null,4,null,2,null,4,null,5,null,4,null,2,null,null,null,0,null,4,null,2,null,0,null,-1,null,0,null,null,null,null,null]},rounds:(a,o)=>{let e=d(a,T,o.lv),t=Math.max(e.y>1900?4:9,Math.round((e.y>1900?22:60)*(1-o.lv*.8))),i=a.int(0,3),l=[0,1,2,3].map(n=>n===i?e.y:e.y+(n-i)*t+a.int(-Math.floor(t/4),Math.floor(t/4))),r=l[3]>2026?[-3,-2,-1,0].map(n=>n?e.y+n*t+a.int(-1,1):e.y):l;return{id:e.t,h:"What *year* was it?",q:e.t+".",big:e.t,bigk:.28,o:r.map(n=>({t:String(n)})),right:r.indexOf(e.y),miss:[e.t,String(e.y)],a:String(e.y)}}});
