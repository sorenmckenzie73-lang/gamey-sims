// The things. Every number's been looked up, and the last bit says where.
// id | what it's called on its card | picture | the number | how it's said | a line about it | where it comes from
// Two things only ever stand next to each other when they're a long way apart (gap), so nobody can argue about it.
const SELF='You can count these yourself';
const P=t=>t.trim().split('\n').map(l=>{const[id,n,pic,v,say,y,s]=l.split('|').map(q=>q.trim());return{id,n,pic,v:+v,say,y,s:s||SELF};});
export const SETS={
tall:{name:'How tall?',ask:'Shortest to tallest',lo:'Shorter',hi:'Taller',less:'shorter than',more:'taller than',gap:1.25,start:['bus','giraffe'],L:P(`
penguin|An emperor penguin|Penguin|1.15|1.15 metres|That’s about as tall as a six year old.|learninga-z.com, Emperor penguin
ostrich|An ostrich|ostrich|2.1|2.1 metres|It’s the biggest bird there is, and most of that’s neck.|earth.com, 10 of the largest animals on Earth
elephant|A big bull elephant|Elephant|3.9|Nearly 4 metres|That’s only up to its shoulder.|discoverwildlife.com, 33-metre, 180-tonne monster
bus|A double-decker bus|bus|4.39|4.4 metres|That’s a London one.|wikipedia.org, New Routemaster
giraffe|A giraffe|Giraffe|5.5|Up to 5.5 metres|It could see right over the top of the bus.|altezzatravel.com, Biggest animals
niagara|Niagara Falls|Sweat droplets|52|52 metres|It’s not a very tall waterfall. It’s just a very wide one.|wikipedia.org, Orders of magnitude (length)
liberty|The Statue of Liberty|Statue of liberty|93|93 metres|That’s with the block she stands on. She’s about half of it.|wikipedia.org, Orders of magnitude (length)
pyramid|The Great Pyramid|pyramid|139|139 metres|It was taller when it was new. The top’s come off.|wikipedia.org, Orders of magnitude (length)
eiffel|The Eiffel Tower|eiffel|330|330 metres|A bit more, on a hot day.|toureiffel.paris
burj|The Burj Khalifa|Office building|828|828 metres|It’s in Dubai. It’s two and a half Eiffel Towers.|toureiffel.paris, The Eiffel Tower in the world
everest|Mount Everest|Snow-capped mountain|8849|8,849 metres|That’s from the sea up.|cia.gov, The World Factbook
jet|A jumbo jet, flying|Airplane|10700|About 10,700 metres|So yes, they go over the top of Everest.|funtrivia.com, How Hot or Cold is it (35,000 feet)
space|The edge of space|Rocket|100000|100 kilometres|You could drive it in an hour, if there was a road.|wikipedia.org, Orders of magnitude (length)
station|The Space Station|Satellite|400000|About 400 kilometres|It goes round the world every hour and a half.|asc-csa.gc.ca, Canadian Space Agency
moon|The Moon|Full moon|384400000|384,400 kilometres|You could fit every other planet in the gap.|spaceplace.nasa.gov, How far away is the Moon`)},
heavy:{name:'How heavy?',ask:'Lightest to heaviest',lo:'Lighter',hi:'Heavier',less:'lighter than',more:'heavier than',gap:1.6,start:['car','lion'],L:P(`
paper|A sheet of paper|Page facing up|.005|5 grams|200 of them make a kilo.|perceptense.pages.dev, Weight and Mass
mouse|A mouse|Mouse|.02|About 20 grams|The same as four sheets of paper.|brainmuseum.org, House mouse
milk|A litre of water|Droplet|1|1 kilo|Exactly. That’s how they used to decide what a kilo was.|${SELF.replace('count these','check this')}
person|A person|Person standing|70|About 70 kilos|A grown-up, more or less.|perceptense.pages.dev, Weight and Mass
ostrich|An ostrich|ostrich|130|About 130 kilos|So it can’t fly. It can kick, though.|animalfunfacts.net, The heaviest animals
croc|A saltwater crocodile|Crocodile|450|About 450 kilos|It’s the biggest reptile there is.|earth.com, 10 of the largest animals on Earth
car|A family car|Automobile|1400|About 1,400 kilos|That’s about 20 people.|perceptense.pages.dev, Weight and Mass
elephant|An African elephant|Elephant|6000|About 6 tonnes|Four cars, and it eats all day.|discoverwildlife.com, 33-metre, 180-tonne monster
bus|A double-decker bus|bus|12650|12.6 tonnes|With nobody on it.|wikipedia.org, New Routemaster
whale|A blue whale|Spouting whale|160000|About 160 tonnes|It’s the heaviest animal there’s ever been, as far as anybody knows.|guinnessworldrecords.com, Largest animal
eiffel|The Eiffel Tower|eiffel|10100000|10,100 tonnes|60 tonnes of that’s paint.|toureiffel.paris, Key figures
bridge|The Golden Gate Bridge|Bridge at night|811500000|Over 800,000 tonnes|That’s with the great big blocks that hold the ends down.|goldengate.org, Length, Width, Height, Weight
lion|A lion|Lion|190|About 190 kilos|A lioness is about 130.|San Diego Zoo, lion fact sheet`)},
fast:{name:'How fast?',ask:'Slowest to fastest',lo:'Slower',hi:'Faster',less:'slower than',more:'faster than',gap:1.35,start:['cheetah','person'],L:P(`
snail|A garden snail|Snail|.048|0.05 km an hour|It’d take it nearly a day to do a kilometre.|schoolphysics.co.uk, Animal Olympics
sloth|A sloth|Sloth|.24|0.24 km an hour|It isn’t lazy. It lives on leaves, and there’s not much in a leaf.|scmp.com, Legs, wings, fins
walk|Somebody walking|Person walking|5|About 5 km an hour|About a kilometre and a half in 20 minutes.|${SELF.replace('count these','time this')}
mouse|A mouse|Mouse|12.8|13 km an hour|That’s a lot, when your legs are two centimetres long.|schoolphysics.co.uk, Animal Olympics
penguin|A penguin, swimming|Penguin|36|36 km an hour|On land it’s another story.|schoolphysics.co.uk, Animal Olympics
horse|A horse|Horse|71|71 km an hour|Flat out, and not for long.|schoolphysics.co.uk, Animal Olympics
cheetah|A cheetah|Leopard|112|112 km an hour|For about half a minute. Then it has to lie down.|livescience.com, The world’s fastest animals
falcon|A falcon, diving|falcon|320|Over 320 km an hour|It folds its wings up and drops.|wikipedia.org, Fastest animals
jet|A jumbo jet|Airplane|900|About 900 km an hour|You can have a cup of tea at that speed.|wikipedia.org, Orders of magnitude (speed)
sound|Sound|Loudspeaker|1235|1,235 km an hour|That’s why the thunder’s late.|universetoday.com, How Fast is Mach One
concorde|Concorde|Airplane departure|2180|2,180 km an hour|It was the fastest you could go with a ticket. It stopped in 2003.|earthdate.org, Supersonic jets
station|The Space Station|Satellite|28000|28,000 km an hour|They see 16 sunrises every day.|iflscience.com, The astonishing speed of the ISS
earth|The Earth, round the Sun|Globe showing europe-africa|107000|107,000 km an hour|You’re doing it now. Hold on.|chandra.cfa.harvard.edu, Speed
light|Light|High voltage|1079000000|Over a billion km an hour|It could go round the world seven times in a second.|rmg.co.uk, How far away is the Moon
person|A very fast runner|Person running|44|44 km an hour|That’s about as fast as anybody’s ever gone.|futura-sciences.com, The fastest animals on Earth`)},
life:{name:'How long does it live?',ask:'Shortest life to longest',lo:'Not as long',hi:'Longer',less:'doesn’t live as long as',more:'lives longer than',gap:1.5,start:['dog','horse'],L:P(`
mayfly|A grown-up mayfly|Mosquito|.00274|About a day|It hasn’t even got a mouth that works.|ifaw.org, Animals with the shortest lifespans
housefly|A housefly|Fly|.077|About four weeks|It feels longer, if it’s in your kitchen.|animalogic.ca, 24 creatures
mouse|A pet mouse|Mouse|2|About 2 years|In the wild it’s only a few months.|everplans.com, Life expectancy of pets
guinea|A guinea pig|Hamster|5|About 5 years|It isn’t a pig, and it isn’t from Guinea.|tpwd.texas.gov, Animal Life Spans
dog|A dog|Dog|12.8|About 12 years|Little ones usually live longer than big ones.|thedailybeast.com, Which pets live the longest
horse|A horse|Horse|27|25 to 30 years|You can tell how old one is by its teeth.|everplans.com, Life expectancy of pets
person|A person|Old woman|73|About 73 years|That’s for the whole world, all added up and shared out.|news.un.org, World Health Organization
tortoise|A giant tortoise|Turtle|150|100 to 200 years|There’s one called Jonathan who was born in about 1832.|history.com, The longest-living creatures on Earth
shark|A Greenland shark|Shark|272|At least 272 years|It isn’t grown up until it’s about 150.|uab.edu, Methuselah bestiary
clam|The oldest clam|Oyster|507|507 years|They counted the rings on its shell, like a tree.|guinnessworldrecords.com, World’s oldest animals
pine|The oldest pine tree|Evergreen tree|4850|Over 4,800 years|It was already growing when they built the pyramids.|wikipedia.org, Maximum life span`)},
when:{name:'Which came first?',ask:'Oldest to newest',lo:'Earlier',hi:'Later',less:'came before',more:'came after',gap:12,add:1,year:1,start:['phone','stamp'],L:P(`
dino|The last T. rex|T-rex|-66000000|66 million years ago|You’re nearer in time to a T. rex than a stegosaurus was.|smithsonianmag.com, On Dinosaur Time
pyramid|The Great Pyramid|pyramid|-2560|About 2560 BC|It took them about 20 years.|gizmodo.com, last mammoths
mammoth|The last mammoth|Mammoth|-2000|About 2000 BC|So there were still mammoths when they built the pyramids.|gizmodo.com, last mammoths
compass|The magnetic compass|Compass|1044|1044, or before|That’s the oldest book it’s written down in.|britannica.com, History of technology timeline
press|The printing press|Books|1450|About 1450|Before that, somebody had to copy every book out.|biographyonline.net, Famous inventions
telescope|The telescope|Telescope|1608|1608|Galileo heard about it, and made a better one.|documentcloud.org, Inventions
sandwich|The sandwich|Sandwich|1762|About 1762|Named after the Earl of Sandwich. He didn’t want to stop for dinner.|enchantedlearning.com, Inventors
balloon|The hot-air balloon|Balloon|1783|1783|The first passengers were a sheep, a duck and a cockerel.|ipoi.gov.ie, Inventions A to Z
train|The steam train|Locomotive|1804|1804|It went at about walking speed.|scribd.com, tech timeline
matches|Matches|Fire|1826|1826|The lighter came first, by three years.|rd.com, Which was invented first
stamp|The postage stamp|Envelope|1840|1840|The first was black, and it cost a penny.|biographyonline.net, Famous inventions
phone|The telephone|Telephone receiver|1876|1876|There was nobody to ring.|documentcloud.org, Inventions
plane|The aeroplane|Small airplane|1903|1903|It stayed up for 12 seconds.|telefonica.com, 9 technological inventions
telly|The television|Television|1926|1926|The first face on it was a ventriloquist’s dummy.|bankexamstoday.com, Important inventions
heli|A proper helicopter|Helicopter|1939|1939|People had been drawing them for hundreds of years.|ipoi.gov.ie, Inventions A to Z
moonwalk|People on the Moon|Astronaut|1969|1969|Twelve people have walked on it.|news.clemson.edu, National Moon Day
web|The World Wide Web|Globe with meridians|1989|1989|The man who thought of it gave it away for nothing.|documentcloud.org, Inventions`)},
long:{name:'How long?',ask:'Shortest to longest',lo:'Shorter',hi:'Longer',less:'shorter than',more:'longer than',gap:1.28,start:['bus','whale'],L:P(`
cat|A cat|Cat|.46|46 centimetres|That’s without its tail.|learninga-z.com, Cat
croc|A saltwater crocodile|Crocodile|4.5|4.5 metres|That’s an ordinary one. There are longer.|earth.com, 10 of the largest animals on Earth
gut|Your small intestine|Knot|6|About 6 metres|It’s folded up very neatly.|mentalfloss.com, Human Body Facts
bus|A double-decker bus|bus|11.23|11 metres|That’s a new London one. The old ones were shorter.|wikipedia.org, New Routemaster
bowling|A bowling lane|Bowling|18.29|18.3 metres|That’s from the line to the first pin.|measuringstuff.com, 9 Things That Are 30 Meters Long
tennis|A tennis court|Tennis|23.77|23.8 metres|It’s 78 feet. That’s why it’s such a funny number.|thefutureofthings.com, Things that are 20 metres long
whale|A blue whale|Spouting whale|30|Up to 30 metres|That’s as long as three double-decker buses.|guinnessworldrecords.com, The anatomy of the blue whale
worm|The longest worm|Worm|55|55 metres|It’s called a bootlace worm, and it’s longer than a blue whale.|guinnessworldrecords.com, Largest animal
pitch|A football pitch|Soccer ball|105|105 metres|That’s the size they use for the World Cup.|wikipedia.org, Orders of magnitude (length)
titanic|The Titanic|Passenger ship|269|269 metres|Longer than two football pitches.|emmacruises.com, How big was the Titanic
bridge|The Golden Gate Bridge|Bridge at night|2737|2.7 kilometres|It isn’t gold. They call the colour orange.|goldengate.org, Length, Width, Height, Weight
marathon|A marathon|Running shoe|42195|42.2 kilometres|The last 195 metres are the worst.|wikipedia.org, Orders of magnitude (length)
nile|The River Nile|Canoe|6650000|6,650 kilometres|It goes through ten countries, or eleven, depending who’s counting.|cia.gov, The World Factbook
round|All the way round the world|Globe showing americas|40030000|About 40,000 kilometres|That’s round the middle.|science.nasa.gov, Earth and Moon`)},
hot:{name:'How hot?',ask:'Coldest to hottest',lo:'Colder',hi:'Hotter',less:'colder than',more:'hotter than',gap:14,add:1,pct:.18,start:['kettle','you'],L:P(`
zero|As cold as it gets|Cold face|-273|Minus 273|Nothing can be colder. Everything’s nearly stopped.|csiro.au, Know your temperatures
nitrogen|Liquid nitrogen|Test tube|-196|Minus 196|It’s what most of the air is, only runny.|csiro.au, Know your temperatures
pole|The coldest day ever|Snowflake|-89|Minus 89|It was in Antarctica, in 1983.|science.nasa.gov, Earth’s lowest recorded temperature
mars|An ordinary day on Mars|Ringed planet|-63|About minus 63|Take a coat.|ucl.ac.uk, Temperatures of the planets
ice|An ice cube, melting|Ice|0|0|That’s where the numbers start from.|${SELF.replace('count these','check this')}
you|You|Child|37|About 37|A bit more if you’ve been running about.|You can check this one yourself, with a thermometer
desert|The hottest day ever|Desert|56.7|56.7|Death Valley, in 1913.|ucl.ac.uk, Temperatures of the planets
kettle|A boiling kettle|Teapot|100|100|Only at the seaside. Up a mountain, it boils sooner.|${SELF.replace('count these','check this')}
lead|Lead, melting|Hammer|327|327|You could do it on a very hot cooker. Don’t.|meltvalue.com, Melting points of metals
venus|Venus|Yellow circle|465|About 465|It’s like that all day, and all night.|ucl.ac.uk, Temperatures of the planets
gold|Gold, melting|Coin|1064|1,064|You can pour it like custard.|meltvalue.com, Melting points of metals
bulb|The wire in an old light bulb|Light bulb|3414|3,414|That’s when it melts. It’s tungsten, and no metal takes more melting.|meltvalue.com, Melting points of metals
sun|The outside of the Sun|Sun|5500|5,500|The middle’s a lot hotter.|science.nasa.gov, Temperatures across our solar system
lightning|Lightning|Cloud with lightning|28000|About 28,000|Hotter than the outside of the Sun, for a moment.|weather.gov, What is lightning`)},
many:{name:'How many?',ask:'Fewest to most',lo:'Fewer',hi:'More',less:'fewer than',more:'more than',gap:1.12,start:['cards','chess'],L:P(`
hearts|Hearts in an octopus|Octopus|3|3|One for the body, and two for the gills.|smithsonianmag.com, Ten Wild Facts About Octopuses
violin|Strings on a violin|Violin|4|4|And one bow.|${SELF}
guitar|Strings on a guitar|Guitar|6|6|There are some with twelve, for people with a lot of time.|${SELF}
spider|Legs on a spider|Spider|8|8|That’s how you know it isn’t an insect.|${SELF}
lobster|Legs on a lobster|Lobster|10|10|If you count the claws.|${SELF}
dice|Dots on a dice|Game die|21|21|One and two and three and four and five and six.|${SELF}
teeth|Teeth in a grown-up|Tooth|32|32|If they all come through.|healthline.com, How many teeth do adults have
cards|Cards in a pack|Joker|52|52|Without the jokers.|${SELF}
chess|Squares on a chessboard|Chess pawn|64|64|Eight rows of eight.|${SELF}
piano|Keys on a piano|Musical keyboard|88|88|52 white, 36 black.|${SELF}
hours|Hours in a week|Eight oclock|168|168|You’re asleep for about 56 of them.|${SELF}
bones|Bones in a grown-up|Bone|206|206|More than half are in your hands and feet.|discovermagazine.com, How Many Bones Are in the Human Body
days|Days in a year|Calendar|365|365|Nearly always.|${SELF}
minutes|Minutes in a day|Stopwatch|1440|1,440|24 lots of 60.|${SELF}
stairs|Steps up the Eiffel Tower|eiffel|1665|1,665|There’s a lift.|snexplores.org, Fun facts about the Eiffel Tower
seconds|Seconds in an hour|Hourglass not done|3600|3,600|60 lots of 60.|${SELF}
rivets|Rivets in the Eiffel Tower|Nut and bolt|2500000|2.5 million|Somebody had to hammer them all in.|snexplores.org, Fun facts about the Eiffel Tower`)},
};
for(const k in SETS)for(const t of SETS[k].L)t.k=k;
export const KEYS=Object.keys(SETS),get=(k,id)=>SETS[k].L.find(t=>t.id===id);
// far enough apart to be fair? x makes it stricter, for the easy shows
export const clear=(k,a,b,x=1)=>{const q=SETS[k],d=Math.abs(a.v-b.v);if(q.year){if(a.v<1000||b.v<1000)return d>=400;return d>=q.gap*x;}if(q.add)return d>=q.gap*x&&d>=(q.pct||0)*Math.max(Math.abs(a.v),Math.abs(b.v))*Math.min(x,1.6);const[r,s]=a.v>b.v?[a.v,b.v]:[b.v,a.v];return r/s>=1+(q.gap-1)*x;};
