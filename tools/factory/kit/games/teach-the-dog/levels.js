// Biscuit's jobs. job = what you want him to learn, trap = the easy thing that goes along with it by accident.
// `ask` is what you've been told he needs to do. `after` is what came of it. `real` is the same thing, happening to a real one.
const A=(name,job,m,n,o={})=>({name,job,m,n,...o});
export const CH=['Good dog','The easy way','Not many treats','Somebody else had a go','Two things at once','The puddles have dried up','Now teach him wrong'];
export const INTRO=['','','You’ve nearly run out of treats. Think about which one would tell him the most.','Your brother’s been teaching him. Some of it’s wrong. Tap a card to take it back.','This job’s got two halves. He’ll be happy with one of them.','Everything you’ve got came from the garden on a wet day. The street’s dry.','You’re the cat. You can’t tell a lie, because they’re watching. You can choose what to show him.'];
export const LV=[
// 1. good dog
A('The apples',[['k','apple']],2,5,{ask:'Fetch the apples',after:'There’s a pie.',seed:3}),
A('The post',[['k','letter']],2,6,{ask:'Bring in the letters',after:'It’s all for next door, but he’s brought it in beautifully.',seed:5}),
A('Little things',[['z','small']],2,6,{ask:'Pick up anything small',after:'You can walk across the garden without shoes on.',seed:8}),
A('The boots',[['k','boot']],2,6,{ask:'Find the boots',after:'He’s found five. There are three of you.',seed:11}),
// 2. the easy way
A('Red apples',[['k','apple']],2,7,{trap:['c','red'],ask:'Fetch the apples',after:'He’s left the postbox alone. It’s red, but it isn’t an apple.',seed:2}),
A('Ducks in puddles',[['k','duck']],2,7,{trap:['p','puddle'],ask:'Bring the rubber ducks',after:'Bath night can go ahead.',seed:4}),
A('The big parcel',[['z','big']],2,7,{trap:['w','bow'],ask:'Carry in the big things',after:'He’s brought in a boot that’s bigger than he is.',seed:6}),
A('Blue balls',[['k','ball']],3,7,{trap:['c','blue'],ask:'Fetch the balls',after:'He’s brought them all back. He’d like you to throw them again.',seed:9}),
// 3. not many treats
A('Three treats',[['k','letter']],3,8,{trap:['p','path'],ask:'Bring in the letters',after:'There’s one from Gran. She’s sent a treat.',seed:3}),
A('Bones',[['k','bone']],3,8,{trap:['c','yellow'],ask:'Dig up the bones',after:'He found them. He’d buried them, so he had a start.',seed:7}),
A('On the path',[['p','path']],3,8,{trap:['c','red'],ask:'Clear the path',after:'The postman didn’t fall over anything today. He looked quite lost.',seed:12}),
A('The small ones again',[['z','small']],3,8,{trap:['c','green'],ask:'Pick up anything small',after:'He’s got fourteen things in his mouth.',seed:14}),
// 4. somebody else had a go
A('One wrong',[['k','boot']],1,6,{wrong:1,ask:'Find the boots',after:'Your brother says he taught him that.',seed:3}),
A('Which one?',[['k','duck']],2,7,{wrong:1,ask:'Bring the rubber ducks',after:'Every duck’s in the bath. There isn’t any room for you.',seed:6}),
A('Two wrong',[['k','ball']],2,7,{wrong:2,ask:'Fetch the balls',after:'Your brother’s been given a job of his own.',seed:9}),
A('A right mess',[['z','big']],3,8,{wrong:2,trap:['c','blue'],ask:'Carry in the big things',after:'He couldn’t get the bone through the door. He tried it both ways.',seed:12}),
// 5. two things at once
A('Big balls',[['z','big'],['k','ball']],3,8,{ask:'Fetch the big balls',after:'The little ones are for the cat.',seed:3}),
A('Red letters',[['c','red'],['k','letter']],3,8,{ask:'Bring in the red letters',after:'The red ones are the bills. You wish you hadn’t asked.',seed:5}),
A('Wet boots',[['p','puddle'],['k','boot']],4,8,{ask:'Fetch the boots that are getting wet',after:'They’re drying by the fire. So’s he.',seed:8}),
A('Presents',[['w','bow'],['z','small']],3,8,{ask:'Only the small presents',after:'He’s wrapped himself up in the ribbon. He’s the last one.',seed:11}),
// 6. the puddles have dried up
A('Dry ducks',[['k','duck']],3,8,{trap:['p','puddle'],dry:'puddle',ask:'Bring the rubber ducks',after:'He’d never seen a dry one before. He got it.',seed:4}),
A('No more red',[['k','apple']],3,8,{trap:['c','red'],dry:'red',ask:'Fetch the apples',after:'It’s green apple time now. He’s made a face, but he’s fetched them.',seed:7}),
A('After the party',[['k','ball']],3,8,{trap:['w','bow'],dry:'bow',ask:'Fetch the balls',after:'The bows have all come off, and he still knew what a ball was.',seed:10}),
A('Everything’s different',[['z','small']],3,8,{trap:['p','grass'],dry:'grass',ask:'Pick up anything small',after:'He’s ready for anything. He’s asleep.',seed:13}),
// 7. now teach him wrong
A('All true',[['k','bone']],2,7,{goal:[['p','puddle']],ask:'Fetch the bones',cat:'Make him think it’s things in puddles',after:'He’s soaking wet, and he hasn’t got a single bone. Nobody told him a lie.',seed:3}),
A('Small means yes',[['k','letter']],3,7,{goal:[['z','small']],ask:'Bring in the letters',cat:'Make him think it’s small things',after:'He’s brought in a snail. There’s a big letter outside, and it’s raining.',seed:6}),
A('Only the path',[['k','ball']],3,8,{goal:[['p','path']],ask:'Fetch the balls',cat:'Make him think it’s things on the path',after:'He’s fetched the path. Most of it.',seed:9}),
A('A big favour',[['k','apple']],3,8,{goal:[['z','big']],ask:'Fetch the apples',cat:'Make him think it’s big things',after:'He’s fetched the biggest bone in the garden, and he’s given it to you. He knew it was you all along.',seed:12}),
];
