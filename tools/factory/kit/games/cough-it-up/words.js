// What's on the sign. Each one's the clue, and what it says when the letters are all back. Countries and capitals come from the Goose's post round, where they were checked against the CIA World Factbook.
import{C}from'../not-there-goose/world.js';
const G={
animals:`KANGAROO|It keeps its baby in a pouch
ELEPHANT|It picks things up with its nose
GIRAFFE|It eats leaves from the tops of trees
OCTOPUS|It’s got eight arms and three hearts
HEDGEHOG|It rolls up in a ball of spikes
CROCODILE|It’s got a long snout and lots of teeth, and it lives in rivers
PENGUIN|A bird that swims but can’t fly
CATERPILLAR|It turns into a butterfly
RHINOCEROS|It’s big and grey with a horn on its nose
CHAMELEON|A lizard that can change its colour
TORTOISE|It’s slow, and it carries its shell about
SQUIRREL|It buries nuts, and has a bushy tail
DOLPHIN|It lives in the sea, breathes air and clicks
FLAMINGO|A pink bird that stands on one leg
SPIDER|It’s got eight legs and it spins a web
BEAVER|It builds dams across rivers
PEACOCK|A bird with a huge tail covered in eyes
JELLYFISH|It hasn’t got a brain, and it can sting
WOODPECKER|It bangs its beak on trees
POLAR BEAR|It’s white, and it hunts seals on the ice
GOLDFISH|It might live in a bowl
BUTTERFLY|It used to be a caterpillar
LADYBIRD|A small red beetle with black spots
SCORPION|It’s got pincers, and a sting in its tail
OSTRICH|The biggest bird there is
CHEETAH|No animal runs faster than this
HAMSTER|It keeps food in its cheeks
GORILLA|The biggest of the apes
MOSQUITO|It bites you, and it whines
SEAHORSE|A fish where the dad has the babies
GRASSHOPPER|It’s green, it jumps, and it sings with its legs
DRAGONFLY|It flies over ponds, and it can hover
WALRUS|It’s got whiskers and two long tusks
RACCOON|It looks as if it’s wearing a mask
CAMEL|It’s got a hump, or two
KOALA|It sleeps most of the day in a gum tree`,
food:`BANANA|It’s yellow, and you peel it
PINEAPPLE|A spiky fruit with a green top
SPAGHETTI|Long, thin pasta
CHOCOLATE|It’s made from cocoa beans
STRAWBERRY|A red fruit with its seeds on the outside
HAMBURGER|A flat round of meat in a bun
PANCAKE|You toss it in a frying pan
SANDWICH|Something between two slices of bread
CUCUMBER|It’s long, green and mostly water
CAULIFLOWER|A vegetable that looks like a white cloud
MUSHROOM|It isn’t a plant. It’s a fungus
TOMATO|It’s a fruit, but it goes in the salad
BROCCOLI|It looks like a tiny green tree
WATERMELON|It’s big and green outside, and red inside
AVOCADO|It’s green, with a big stone in the middle
POPCORN|Corn that’s gone bang
CHEESECAKE|A pudding with a biscuit bottom
MARSHMALLOW|You toast it on a stick by the fire
ICE CREAM|It’s cold, and it comes in a cone
SAUSAGE|It’s often in a hot dog
YOGHURT|It’s milk, thickened by friendly bacteria
LASAGNE|Flat sheets of pasta in layers
COCONUT|It’s got a hard hairy shell, and water inside
GINGERBREAD|Biscuity stuff you can make a little man out of
OMELETTE|Beaten eggs, fried and folded
PEPPERONI|Spicy sausage on a pizza
RASPBERRY|A soft red fruit, or a rude noise
BLUEBERRY|A small round fruit that’s good in muffins
PORRIDGE|Oats, cooked in milk or water
DOUGHNUT|It’s fried, and often has a hole in it
CARROT|An orange root
ONION|It can make you cry when you cut it
GARLIC|It keeps vampires away, they say
HONEY|Bees make it`,
things:`UMBRELLA|You put it up when it rains
TOOTHBRUSH|It goes in your mouth twice a day
SCISSORS|Two blades that cut paper
TELESCOPE|You look at stars through it
MICROSCOPE|It makes tiny things look big
WHEELBARROW|One wheel, two handles, full of soil
BICYCLE|Two wheels, two pedals
PARACHUTE|You want this to open when you jump
CALCULATOR|It does sums for you
CALENDAR|It’s got every day of the year on it
COMPASS|It points north
HAIRDRYER|It blows hot air at your head
HELICOPTER|It can go straight up, and stay there
LIGHTHOUSE|It warns ships about rocks
SUBMARINE|A ship that goes underwater
TRAMPOLINE|You bounce on it
SKATEBOARD|A short plank with four wheels
MIRROR|You’re in it when you look at it
CANDLE|It’s made of wax, with a string up the middle
SUITCASE|You pack it to go away
THERMOMETER|It tells you how hot it is
STAPLER|It joins sheets of paper with a bit of metal
CORKSCREW|It gets a bottle open
TOASTER|Bread goes in, and jumps out
DICTIONARY|It tells you what words mean
ESCALATOR|Stairs that move by themselves
CROSSWORD|Black and white squares, with clues
HAMMOCK|A bed that hangs between two trees
WASHING MACHINE|Your clothes go round and round in it
TRAFFIC LIGHT|Red, amber, green
ALARM CLOCK|It’s the first thing you hear in the morning
JIGSAW PUZZLE|A picture in lots of bits
ROCKING CHAIR|You sit in it and go backwards and forwards
ROLLER SKATE|A shoe with wheels
TREASURE MAP|X marks the spot`,
space:`ASTRONAUT|Somebody who goes to space
SATURN|The planet famous for its rings
JUPITER|The biggest planet
MERCURY|The planet nearest the Sun
NEPTUNE|The planet furthest from the Sun
ECLIPSE|When the Moon gets in the way of the Sun
ASTEROID|A lump of rock that goes round the Sun
SATELLITE|It goes round and round a planet
GRAVITY|It’s why things fall down
SPACESHIP|It takes you to other planets, in stories
MILKY WAY|The galaxy we live in
SHOOTING STAR|It’s a bit of space dust burning up
BLACK HOLE|Even light can’t get out of it
FULL MOON|When you can see all of the round face
ORBIT|The path something takes round a planet
UNIVERSE|Everything there is`,
jobs:`FIREFIGHTER|They come when there’s smoke
DENTIST|They look after your teeth
PLUMBER|They fix the pipes
CARPENTER|They make things from wood
LIBRARIAN|They look after the books
DETECTIVE|They look for clues
ELECTRICIAN|They mend the wiring
PHOTOGRAPHER|They take the pictures
HAIRDRESSER|They’ve got scissors and a lot to talk about
TEACHER|They’re at school every day, on purpose
MAGICIAN|They pull a rabbit out of a hat
GARDENER|They’re out with a spade
POSTMAN|He brings the letters
BUTCHER|They sell meat
FARMER|They’re up early for the cows
JUDGE|They sit in court, and sometimes wear a wig
ARCHITECT|They draw buildings before anybody builds them
LIFEGUARD|They sit up high by the pool`,
play:`BASKETBALL|You bounce it, then throw it through a hoop
BADMINTON|You hit a shuttlecock over a net
CRICKET|It’s got a bat, a ball and three stumps
TENNIS|Love means nothing in this game
GYMNASTICS|Somersaults, beams and rings
SNOOKER|Potting balls with a stick, on a green table
SKIING|Going down a snowy hill on two planks
DOMINOES|Tiles with spots. You match the ends
CHESS|It’s got kings, queens and pawns
HOPSCOTCH|You hop on numbers chalked on the ground
HIDE AND SEEK|One counts, and everybody else disappears
TREASURE HUNT|You follow clues to a prize
TUG OF WAR|Two teams, one rope
SURFING|Standing on a board on a wave
ARCHERY|Bows, arrows and a target
VOLLEYBALL|You knock a ball over a high net with your hands
LEAPFROG|You jump over somebody who’s bending down`,
music:`GUITAR|It usually has six strings
TRUMPET|A brass thing with three buttons
SAXOPHONE|It’s made of brass, but it’s a woodwind
XYLOPHONE|Wooden bars you hit with beaters
VIOLIN|It goes under your chin
BAGPIPES|You blow into a bag, and it drones
ORCHESTRA|A lot of players and one conductor
HARMONICA|A small thing you blow into and suck
ACCORDION|You squeeze it, and it’s got piano keys
CONDUCTOR|They wave a stick at the band
RECORDER|Lots of children learn this one first
TAMBOURINE|You shake it, or bang it, and it jingles
MICROPHONE|You sing into it
LULLABY|A song to send a baby to sleep`,
body:`ELBOW|The bend in the middle of your arm
SKELETON|All your bones together
STOMACH|Where your dinner goes first
EYEBROW|The hair above your eye
SHOULDER|It’s at the top of your arm
FINGERNAIL|It grows, and you cut it or bite it
FOREHEAD|It’s above your eyebrows
KIDNEYS|Most people have two. They clean your blood
MUSCLE|You’ve got more than 600 of these, for moving
TONGUE|You taste with it
ANKLE|It joins your foot to your leg
BELLY BUTTON|It’s where you were joined to your mum
FUNNY BONE|It isn’t funny when you bang it
HEARTBEAT|You can feel it in your wrist`,
nature:`VOLCANO|A mountain that can blow up
WATERFALL|A river going over a cliff
RAINBOW|You need sun and rain for this
EARTHQUAKE|When the ground shakes
AVALANCHE|A lot of snow coming down a mountain
THUNDERSTORM|Flashes, then bangs
HURRICANE|A huge storm that spins in from the sea
SNOWFLAKE|It’s got six sides, and it melts
ICEBERG|Most of it’s underwater
GLACIER|A river of ice
DESERT|Hardly any rain falls here
JUNGLE|It’s hot, wet and full of trees
CORAL REEF|It looks like rock, but tiny animals built it
SUNFLOWER|A tall yellow flower full of seeds
CACTUS|A spiky plant that doesn’t need much water
ISLAND|Land with water all round it
QUICKSAND|Don’t step in it. You’ll sink
SUNSET|It happens every evening, in the west`,
sayings:`BETTER LATE THAN NEVER|At least you turned up
EASY COME EASY GO|You got it quickly, and lost it quickly
NO SMOKE WITHOUT FIRE|If people are saying it, there may be something in it
PRACTICE MAKES PERFECT|Do it again. And again
THE EARLY BIRD CATCHES THE WORM|Get up first and get the best one
DON’T CRY OVER SPILT MILK|It’s done now, so don’t fret
A PIECE OF CAKE|It’s really easy
ONCE IN A BLUE MOON|Hardly ever
UNDER THE WEATHER|Not feeling very well
BITE THE BULLET|Get on with something horrible
BREAK THE ICE|Get people talking
COLD FEET|What you get when you’re too nervous to do it
COUCH POTATO|Somebody who never gets off the sofa
SPILL THE BEANS|Tell the secret
HIT THE NAIL ON THE HEAD|Say exactly the right thing
ON CLOUD NINE|Very, very happy
WILD GOOSE CHASE|A search that was never going to work
LET SLEEPING DOGS LIE|Leave it alone
MANY HANDS MAKE LIGHT WORK|It’s quicker if everybody helps
LOOK BEFORE YOU LEAP|Think first
TIME FLIES|It goes quickly when you’re having fun
A BIRD IN THE HAND|It’s worth two in the bush
CURIOSITY KILLED THE CAT|Being nosy can get you into trouble
WHEN PIGS FLY|Never
AS COOL AS A CUCUMBER|Very calm
RAINING CATS AND DOGS|It’s chucking it down
THE LAST STRAW|One thing too many
ACTIONS SPEAK LOUDER THAN WORDS|Don’t tell me. Show me`};
export const CAT={animals:'Animals',food:'Something to eat',things:'Things',space:'Up in space',jobs:'Jobs',play:'Games and sports',music:'Music',body:'Your body',nature:'Out of doors',sayings:'Sayings',countries:'Countries',capitals:'Capitals'};
const up=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase(),W=[];for(const k in G)for(const l of G[k].split('\n')){const[a,q]=l.split('|');W.push({a,q,k});}
const RG={eu:'It’s in Europe',af:'It’s in Africa',as:'It’s in Asia',na:'It’s in North or Central America',ca:'It’s in the Caribbean',sa:'It’s in South America',oc:'It’s in Oceania'};
for(const c of C){const a=up(c.n.replace(/^the /,''));if(c.t<4&&RG[c.r]&&a.length<=22&&/[AEIOU].*[AEIOU]/.test(a))W.push({a,q:`${RG[c.r]}.${c.c&&!up(c.c).includes(a)&&!a.includes(up(c.c))?` The capital’s ${c.c}.`:''}`,k:'countries',p:c.p});if(c.t<3&&c.c&&c.c!==c.n&&!up(c.c).includes(a)&&/[AEIOU].*[AEIOU]/.test(up(c.c)))W.push({a:up(c.c),q:`The capital of ${c.n}`,k:'capitals',p:c.p});}
export const ALL=W.filter(w=>w.a.split(' ').every(x=>x.length<=12)).map((w,i)=>({...w,i,id:w.k[0]+w.k[1]+w.k[2]+':'+w.a,v:[...w.a].filter(c=>'AEIOU'.includes(c)).length,n:w.a.replace(/[^A-Z]/g,'').length}));export const BY=Object.fromEntries(ALL.map(w=>[w.id,w]));
