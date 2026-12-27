// What Volt says from the post office, and what the Goose says from the plane.
const P=(r,a)=>a[Math.floor(r*a.length)%a.length];export const pick=P,Cap=t=>t[0].toUpperCase()+t.slice(1);
export const OPEN=['Morning! There’s a sack for you.','The plane’s warm. The Goose is in it. Sorry.','Right. Parcels.','He’s already had a biscuit, so off you go.'];
export const GO=['This is my route.','I know a short cut.','I’ve been there. I think.','Left a bit. No, the other left.','I can see my house.','Is it that one? It looks like that one.','I posted one there once. It came back.','All those bits are green. That’s not fair.','I’m not lost.'];
export const YES=['Bullseye!','That’s the place.','They’ll be pleased.','Right through the letterbox!','Delivered.'],EDGE=['Just over the line. They’ll come and fetch it.','Close enough. Somebody’s running over to get it.'];
export const GY=['I helped.','That was me.','Honk!','I told you it was there.'],GN=['Not there, me.','They can keep it.','I’d have done that.','It bounced.','Whoops.'];
export const SEA=['Splash.','That’s the sea.','It’s floating, at least.'],LATE='Too slow. It’s gone off.',TRIES='That’s all three. I’ll post it myself.';
export const FREE='We don’t post there, or people don’t agree whose it is. That one doesn’t count. Try again.';
const WD=['','a little','quite a bit','a lot'];
export const wind=w=>`The wind’s blowing ${['east','north-east','north','north-west','west','south-west','south','south-east'][(Math.round(w.a/Math.PI*4)+8)%8]}, ${WD[w.st]}`;
const dist=k=>k<120?'It’s really close':k<1000?`It’s about ${Math.round(k/50)*50} km further ${''}`:`It’s about ${(Math.round(k/100)*100).toLocaleString('en-GB')} km further ${''}`;
export const miss=(o,name)=>`${name?`That’s ${name}. `:''}${o.km<120?`It’s really close, to the ${o.way}.`:`${dist(o.km).trim()} ${o.way}.`}`;
export const list=a=>a.length<2?a[0]:a.slice(0,-1).join(', ')+' and '+a[a.length-1];
