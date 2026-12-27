// What's on the belt. Grouped, so that on the hard nights the wrong ones are the same sort of thing.
const G={
music:'Guitar,Banjo,Violin,Saxophone,Trumpet,Drum,Accordion,Maracas',
sweet:'Birthday cake,Cupcake,Doughnut,Cookie,Lollipop,Pie,Soft ice cream,Chocolate bar',
fruit:'Banana,Pineapple,Strawberry,Grapes,Lemon,Cherries,Watermelon,Coconut,Pear',
dinner:'Pizza,Hamburger,Hot dog,Pretzel,Croissant,Cheese wedge:Cheese,French fries:Chips,Popcorn',
wheels:'Bicycle,Kick scooter:Scooter,Skateboard,Racing car,Locomotive:Steam train,Roller skate,Tractor,Shopping cart:Trolley',
away:'Kite,Sailboat:Sailing boat,Parachute,Canoe,Helicopter,Rocket,Balloon,Flying saucer',
wear:'Top hat,Socks,Scarf,Gloves,Necktie:Tie,Crown,High-heeled shoe:Fancy shoe,Glasses,Billed cap:Cap',
home:'Chair,Bathtub:Bath,Broom,Plunger,Candle,Bucket,Teapot,Bed,Basket',
shed:'Hammer,Screwdriver,Carpentry saw:Saw,Axe,Ladder,Wrench:Spanner,Magnet,Flashlight:Torch',
look:'Alarm clock,Hourglass not done:Hourglass,Stopwatch,Telescope,Microscope,Camera,Compass',
plug:'Television:Telly,Radio,Telephone receiver:Telephone,Robot,Joystick,Laptop,Light bulb',
odd:'Teddy bear,Snail,Penguin,Cactus,Sunflower,Nesting dolls:Russian dolls,Yo-yo,Goose:Another goose',
play:'Soccer ball:Football,Tennis:Tennis racket,Boxing glove,Fishing pole:Fishing rod,Trophy,Bow and arrow,Dart?',
shiny:'Gem stone:Diamond,Ring,Old key:Key,Money bag:Bag of money,Crystal ball,Bell'};
export const P={},GROUP=Object.keys(G);for(const g of GROUP)for(const q of G[g].split(',')){if(q.endsWith('?'))continue;const[pic,n]=q.split(':'),id=pic.toLowerCase().replace(/[^a-z0-9]+/g,'-');P[id]={id,n:n||pic,g};}
export const ALL=Object.keys(P);
export const the=id=>`the ${P[id].n==='Another goose'?'other goose':P[id].n[0].toLowerCase()+P[id].n.slice(1)}`;
