// Seven homes, and who's round the table. Everybody here is one made-up person, not everybody who believes what they believe.
// kinds of food: m meat, f fish, d milk and cheese, v veg, b bread and rice, s sweet
export const KIND={m:'meat',f:'fish',d:'milk or cheese',v:'veg',b:'bread or rice',s:'sweet things'};
const D=(id,k,n,look,c)=>({id,k,n,look,c});
export const DISH=Object.fromEntries([
 D('soup','m','Chicken soup','soup',0xffb52a),D('challah','b','Challah bread','loaf',0xd8822a),D('fish','f','Baked fish','fish'),D('salad','v','Salad','salad'),D('roots','v','Roast carrots','carrots'),D('honey','s','Honey cake','cake',0xc87a2a),
 D('dates','s','Dates','dates',0x5a2410),D('lamb','m','Lamb stew','stew',0x8a3a14),D('lentil','v','Lentil soup','soup',0xf0902a),D('flat','b','Flatbread','flat',0xf0cc8a),D('pastry','s','Honey pastries','squares',0xe0982a),
 D('chicken','m','Roast chicken','roast',0xd8822a),D('jollof','b','Jollof rice','rice',0xf0602a),D('pie','s','Mince pies','pie'),D('pud','s','Christmas pudding','pudding'),
 D('dal','v','Dal','soup',0xf0c02a),D('sabzi','v','Vegetable curry','stew',0xd88a1a),D('roti','b','Roti','flat',0xe8b86a),D('kheer','d','Rice pudding','soup',0xfff6e8),D('rice','b','Rice','rice',0xffffff),
 D('laddu','s','Laddu','balls',0xffa81a),D('barfi','d','Milk barfi','squares',0xf8d8e8),D('paneer','d','Paneer curry','stew',0xf0702a),
 D('green','v','Green bean curry','stew',0x5aa83a),D('milkrice','b','Rice cooked in coconut milk','rice',0xfff8ec),D('jaggery','s','Coconut sweets','balls',0x8a4a1a),D('fruit','v','Fruit','fruit'),
 D('beef','m','Roast beef','roast',0x8a3a1a),D('cheese','d','Cheese','cheese',0xffc82a),D('spuds','v','Roast potatoes','spuds',0xe8b04a),D('crumble','s','Apple crumble','pie'),D('bread','b','Bread','loaf',0xe0a050)].map(d=>[d.id,d]));
// skin, hair, what's on their head, top, extras
const P=(id,n,say,no,look,o={})=>({id,n,say,no,look,...o});
export const WHO=Object.fromEntries([
 P('dov','Dov','When I’m out, I stick to things without meat or fish.','mf',{sk:0xf2c09a,h:'short',hc:0x4a2a18,hat:'kippah',top:0x2f6ad8,gl:1}),
 P('miriam','Miriam','I’ll have anything on this table. I cooked it.','',{sk:0xf4c8a4,h:'bob',hc:0x7a3418,top:0xd83a6a}),
 P('zev','Grandpa Zev','Is there any more soup?','',{sk:0xf0bc98,h:'bald',hc:0xf0f0f0,beard:1,top:0x5a5a8a,hat:'kippah'}),
 P('amina','Amina','I only eat meat if it’s halal, so I’ll skip it here.','m',{sk:0xc88a5a,h:'scarf',hc:0x2ab0a0,top:0x1a7a8a}),
 P('yusuf','Yusuf','I’ve been thinking about those dates since lunch.','',{sk:0xb87848,h:'short',hc:0x1a1210,beard:1,top:0x3a8a4a}),
 P('hana','Hana','I’m seven. I don’t fast yet.','',{sk:0xcc9060,h:'pony',hc:0x2a1a14,top:0xffb52a},{kid:1}),
 P('chidi','Chidi','Two helpings. Every time.','',{sk:0x7a4628,h:'short',hc:0x120c0a,top:0xe84a2a},{big:1}),
 P('ada','Ada','I can’t have milk. It makes me poorly.','d',{sk:0x8a5230,h:'afro',hc:0x1a100c,top:0x9a4ad8}),
 P('ngozi','Grandma Ngozi','Sit down, sit down. Who hasn’t got any?','',{sk:0x7a4628,h:'wrap',hc:0xe8a01a,top:0x1a8a5a}),
 P('harpreet','Harpreet','Sit anywhere. Everybody gets the same.','',{sk:0xb87a4a,h:'turban',hc:0xf08a1a,beard:1,bc:0x1a1210,top:0x2a5ac8}),
 P('simran','Simran','I made the roti. Say they’re round.','',{sk:0xc4885a,h:'braid',hc:0x1a1210,top:0xe03a8a}),
 P('priya','Priya','I don’t eat meat or fish. My brother eats both.','mf',{sk:0xb07040,h:'braid',hc:0x1a1010,top:0xf0b01a}),
 P('raj','Raj','I’m saving room for the sweets.','',{sk:0xa86838,h:'short',hc:0x120c0c,top:0xc82a4a,gl:1}),
 P('nimal','Nimal','No fish for me. I never liked it.','f',{sk:0x9a5c34,h:'short',hc:0x1a1210,top:0xffffff}),
 P('kusum','Grandma Kusum','I’ll start, shall I?','',{sk:0x9a5c34,h:'bun',hc:0xd8d8e0,top:0x8ac0f0,gl:1}),
 P('rosie','Rosie','No meat, thanks. I just don’t fancy it.','m',{sk:0xf8d0b4,h:'bob',hc:0xe8682a,top:0x5ac8a0}),
 P('tom','Tom','I’m not religious. I’m here for the crumble.','',{sk:0xf4c4a0,h:'curly',hc:0xc88a3a,top:0x6a4ad0}),
 P('pat','Grandad Pat','Is that goose allowed at the table?','',{sk:0xf2bc9c,h:'bald',hc:0xffffff,gl:1,top:0x4a8a3a}),
 P('goose','The Goose','Honk.','',{goose:1},{goose:1})].map(p=>[p.id,p]));
// at home, the host's own cooking is fine for them. here says what changes for someone at this table
export const HOME=[
 {id:'fri',n:'The Levys',day:'Friday night',c:0x2f5ac8,door:0x2a6ad0,host:'miriam',g:['miriam','dov','zev','rosie','priya','chidi'],here:{dov:'',chidi:{big:0}},d:['soup','fish','challah','salad','roots','honey'],
  hi:'It’s Friday, and the sun’s going down. That’s when Shabbat starts, the day of rest. Miriam’s lit the candles, and there are two loaves on the table.',bye:'There’s chicken soup tonight, so there’s nothing with milk in it. In a kosher home you don’t have the two together.'},
 {id:'iftar',n:'The Rahmans',day:'A night in Ramadan',c:0x1a9a7a,door:0x1a8a5a,host:'amina',g:['amina','yusuf','hana','tom','priya','ada'],here:{amina:'',ada:''},fast:['amina','yusuf'],d:['dates','lamb','lentil','flat','salad','pastry'],
  hi:'It’s Ramadan. Amina and Yusuf haven’t had anything since before it got light, not even water. They’ll eat when the sun’s gone down, and they’ll start with a date.',bye:'This meal’s called iftar. Children don’t have to fast, and nor does anybody who’s ill. Lots of people ask the neighbours round.'},
 {id:'xmas',n:'The Okafors',day:'Christmas Day',c:0xc82a3a,door:0xc82a3a,host:'ngozi',g:['ngozi','chidi','ada','amina','dov','priya','rosie'],here:{},d:['chicken','jollof','fish','salad','pie','pud','cheese'],
  hi:'They’ve been to church this morning, because it’s Christmas. That’s when Christians remember Jesus being born. Now it’s dinner, and Chidi has two helpings.',bye:'Not everybody has turkey. In lots of Nigerian homes there’s jollof rice at Christmas. Some families have fish, and some have it all the night before.'},
 {id:'langar',n:'The Gurdwara',day:'Any day at all',c:0xf08a1a,door:0xf0901a,host:'harpreet',g:['harpreet','simran','ada','dov','amina','nimal','chidi'],here:{dov:'',amina:'',chidi:{big:0}},once:1,d:['dal','sabzi','roti','rice','kheer','salad'],
  hi:'This is where Sikhs go to pray. The kitchen’s open to everybody, and it’s free. It’s called langar. Here, nobody has the same dish twice till they’ve tried something else.',bye:'Everybody sits on the floor together, so nobody’s higher up than anybody else. It’s all vegetarian, so that nearly anybody can eat it. We’ve put a table in so you can turn it.'},
 {id:'diwali',n:'The Patels',day:'Diwali',c:0xa82ac8,door:0x9a2ac0,host:'priya',g:['priya','raj','ada','rosie','chidi','simran'],here:{chidi:{big:0}},late:1,d:['sabzi','rice','roti','paneer','laddu','barfi'],
  hi:'It’s Diwali, the festival of lights. There are lamps all down the path. The neighbours keep coming round with boxes of sweets, so keep a space for them.',bye:'Hindus keep Diwali, and so do Jains and Sikhs, for reasons of their own. In a big survey in India, 44 in every 100 Hindus said they were vegetarian. So it’s always worth asking.'},
 {id:'vesak',n:'The Pereras',day:'The full moon in May',c:0x3a9ae8,door:0x3a9ad8,host:'nimal',g:['kusum','nimal','rosie','raj','hana','yusuf','tom'],here:{},elder:'kusum',d:['milkrice','green','dal','fruit','jaggery','salad'],
  hi:'It’s Vesak. Buddhists remember the Buddha being born, and the day he understood everything. The street’s full of paper lanterns. In this house nobody starts till Grandma Kusum does.',bye:'In Sri Lanka, people set up stalls at Vesak and give food to anybody who walks past. They don’t charge for it.'},
 {id:'sunday',n:'The Martins',day:'Sunday lunch',c:0x5ab03a,door:0x4a9a3a,host:'tom',g:['tom','pat','rosie','amina','dov','priya','chidi','ada','goose'],here:{},d:['beef','spuds','roots','bread','cheese','crumble','fish'],
  hi:'The Martins aren’t religious. They just have a big lunch on Sundays, and this week they’ve asked everybody. Somebody’s let the Goose in as well.',bye:'You’ve eaten at seven different tables. They had different prayers, or none. All of them asked if you’d had enough.'}];
