export const pick=(r,a)=>a[Math.floor(r*a.length)%a.length];
export const PACK=['What are you taking?','You’re carrying it, mind.','Choose well.'],OFF=['Off we go!','Got your passport?','Lock the door.'];
export const WRONG=['That didn’t work.','Not with that.','It was worth a go.','That’s made it worse.','No. Not even close.'],WITHOUT=['You did without. It wasn’t nice.','You just put up with it.','You don’t want to talk about it.'];
export const NEW=['Who knew?','I’d never have thought of that.','That’s a new one.','Write that down.'],GOOD=['Easy.','Sorted.','Next!'];
export const GOO=n=>[`I’ve packed you a ${n}. You’re welcome.`,`You forgot the ${n}. I’ve put it in.`,`You’ll thank me for that ${n}.`],PAL=['I didn’t bring anything.','Can I borrow something?','I thought you’d have it.'];
export const THERE=['We made it!','And only one bag.'],HOME='You went home early. The sofa’s nice, though.',FULL=['It won’t shut.','Take something out first.'];
