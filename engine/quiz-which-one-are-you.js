import{d as h,e as y,i as c}from"./quiz-chunk-765AMFOP.js";import"./quiz-chunk-BN7B4CP4.js";import"./quiz-chunk-EC3FTYZB.js";import"./quiz-chunk-6TWUHY6F.js";import"./quiz-chunk-FZVQKVIQ.js";var p=`It's raining on your day out. What do you do?|Go out and get soaked|Check the forecast|Share my umbrella|Jump in every puddle
Pick a snack.|Something spicy|One I've read the label on|Whatever everyone wants|Pudding, before dinner
Somebody's lost their cat. You\u2026|Climb the nearest tree|Make a map and search|Sit with them till it's back|Meow really loudly
Pick a way to travel.|Motorbike|A train, on time|A bus full of friends|A shopping trolley
There's one slice of cake left.|I'm having it|Cut it exactly in half|You have it|What cake? I see no cake
Your phone rings. It's a number you don't know.|Answer straight away|Look it up first|Hope they're all right|Put on a silly voice
Pick a superpower.|Super strength|Read any language|Heal people|Go invisible
You find a locked door.|Shoulder it open|Look for the key|Knock politely|Slide a note under it
What are you like in the morning?|Up first|On time|Making everybody tea|Still in bed
Pick a pet.|A tiger|A clever crow|An old dog|A very rude parrot
Your team's losing.|Charge!|Change the plan|Cheer everyone up|Hide the ball
Pick a hat.|A crown|A thinking cap|A woolly bobble hat|A traffic cone
You've got a free afternoon.|Climb something|Finish a puzzle|See a friend|Build a den
There's a spider in the bath.|Pick it up|Work out what kind it is|Help it out of the window|Give it a tiny hat
Pick a job for the day.|Firefighter|Inventor|Nurse|Clown
How do you cross a river?|Jump|Build a bridge|Hold hands and wade|Swing on a vine
What's in your bag?|A rope|A notebook|Spare plasters|Whoopee cushion
Pick a colour.|Red|Blue|Green|Bright orange
Somebody pushes in front of you.|Say so, out loud|Point at the sign|Let it go|Push in front of them
You've won a prize!|Hold it up high|Read the small print|Share it|Do a silly dance
Pick a weekend.|Mountain|Museum|Family dinner|Water fight
It's a power cut.|Go exploring in the dark|Find the fuse box|Light candles for everyone|Make spooky noises
What do you bring to a party?|The music|A list of games|Food for ten|Me. I'm the party
You're lost.|Keep going, it'll work out|Check the map|Ask somebody nice|We're not lost, we're exploring
Pick a place to live.|A castle|A lighthouse|A cottage|A tree house
Someone's had a bad day.|Take them on an adventure|Fix the problem|Give them a hug|Pull a funny face
Pick a dinosaur.|The biggest one|The cleverest one|The gentle one with the long neck|The one that steals eggs
The goose is chasing you.|Chase it back|Work out what it wants|Give it some bread|Honk
How do you play board games?|To win|By the rules|So nobody's left out|I move things when you're not looking
Pick a sound.|Thunder|A ticking clock|Somebody humming|A raspberry
You're handed a baby.|Lift it up like a trophy|Hold it just right|Never give it back|Pull faces
What's your bedroom like?|Trophies|Everything's got a place|Lots of cushions|Don't open that cupboard
Pick a film.|Car chases|Who did it?|A happy ending|Everyone falls in the pool
You find ten pounds in the street.|Ask everybody loudly|Hand it in|Buy lunch for someone hungry|Buy ten pounds of sweets
The robot's broken.|Kick it|Take the back off|Tell it that it'll be fine|Pretend to be the robot
Pick a drink.|Something fizzy|Water, eight glasses|Hot chocolate for two|All of them, mixed
Your best friend's moving away.|Help drive the van|Plan the first visit|Cry, then write letters|Hide in a box
How do you answer a hard question?|Straight away|After a think|Together|With a joke
Pick a day.|Race day|Monday|Mother's Day|April Fool's Day
What would people say about you?|Brave|Clever|Kind|Trouble
`;var g=`digger|atlas|dale|daphne
oakley|romeo|wendell|maude
zola|lucia|otto|pippa
walter|delroy|omar|opal
tomas|baxter|elsie|mona
cricket|dolly|doris|lars
tariq|hilda|alba|fergus
imani|sprout|sofia|rufus
frankie|chico|brodie|jada
amos|jessop|dougal|jolene
smudge|buttons|arlo|mateo
anya|ludo|ravi|ollie
zuri|sonny|twiggy|blanche
bobbin|bruno|darcy|ines
gwen|rosie|cleo|hattie
oona|devon|clementine|fleur
hobson|jethro|ida|simone
lucky|conrad|quentin|cosmo
moby|priya|nellie|tuppence
peaches|marcia|sigrid|hana
`;var v=h(p).map(e=>({q:e[0],a:e.slice(1)})),m=h(g),b=e=>e[0].toUpperCase()+e.slice(1),u=[["Bold","You go first and work it out on the way. If there\u2019s a hill, you\u2019re already up it."],["Clever","You\u2019ve read the instructions. You\u2019ve probably corrected them, too."],["Kind","You notice when somebody\u2019s gone quiet. There\u2019s always a spare biscuit with you."],["Cheeky","It\u2019s never boring when you\u2019re there. Nobody\u2019s sure where you hid the remote."]],l=[0,0,0,0],d=0,k=e=>`img/pals/${e}.webp`;c({slug:"which-one-are-you",title:"Which One Are You?",logo:"Which One <i>Are You?</i>",sub:"Eight silly questions, then you find out which of the crew you are.",goal:"Meet yourself in all 20 rounds.",ending:"You\u2019ve met the whole crew. You\u2019re a bit of everyone.",unit:"round",levels:y("The First Lot|Kitchen Table|Bus Stop|Day Trip|Rainy Day|Saturday|Camping|Sleepover|Lost Keys|Big Night|Talent Show|School Play|Snow Day|Beach Hut|Road Trip|Haunted House|Birthday|Lucky Dip|Long Weekend|Everybody",30,20,()=>"4 new characters to be"),how:["There aren\u2019t any wrong answers. Press the one that\u2019s most like you.","After 8 you find out which character you are. There are four in every round.","It\u2019s only for fun. It doesn\u2019t really know you."],passes:"Answer all 8 to get your three stars.",challenges:[["full","Answer all 8 in a round"],["every","Come out as all four sorts"],["ten","Ten answers in a row"]],look:{pat:"dots",col:["#7a2fd0","#6d27bd"]},want:4,maxcols:2,top:0,hold:.9,pals:["hoot","bleep","croak","inky"],hook:()=>"Which one are *you?*",homepics:["mirror","crown"],tune:{bpm:114,root:174.6,ch:[0,3,4,0],kit:"funk",bass:"x..x..x...x..x..",lead:[4,null,2,null,0,null,2,null,4,null,5,null,4,null,null,null,2,null,0,null,2,null,4,null,2,null,0,null,null,null,null,null]},rounds:(e,a,t,n)=>{t||(l=[0,0,0,0],d=Math.round(a.lv*19));let o=e.fresh(v.map(i=>({id:i.q,...i}))),r=e.shuf(o.a.map((i,s)=>({t:i,k:s,f:"Rubik"})));return{id:o.q,any:1,h:"Which one\u2019s *you?*",q:o.q,big:o.q,bigk:.32,top:.34,o:r,right:e.int(0,3),last:t===n-1,load:m[d].map(k)}},react:(e,a,t,n)=>{if(!t)return["Too slow! We\u2019ll skip that one.","shrug"];let o=e.o[a.sel].k;return l[o]++,[["Course you would.","Good thinking.","That\u2019s kind.","Cheeky!"][o],["excited","idea","proud","laugh"][o]]},done:(e,a,t)=>{e===a&&t.won("full");let n=l.indexOf(Math.max(...l)),o=m[d][n];(t.D.n.who??={})[n]=1,Object.keys(t.D.n.who).length===4&&t.won("every");let r=e===a?3:e>=6?2:e>=4?1:0;return{stars:r,title:r?`You\u2019re ${b(o)}!`:"We hardly know you",text:r?`<img src="${k(o)}" alt="${b(o)}" style="display:block;margin:0 auto 10px;width:min(240px,60%);border-radius:18px"><b>${u[n][0]}.</b> ${u[n][1]}<br><small>${u.map((i,s)=>`${i[0]} ${l[s]}`).join(" \xB7 ")}</small>`:"Answer at least 4 and we\u2019ll tell you who you are."}},head:(e,a)=>a.ph==="show"?"That\u2019s *you*":"Which one\u2019s *you?*"});
