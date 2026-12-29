// Volt's voice in every quiz. Lines play through the same sound system as the music, so one tap on Play unlocks both on a phone, and pausing holds him mid-word and lets him carry on.
// The rules: a line is never cut off, two lines never overlap, clocks wait until he's finished, and a file that fails to load is asked for again.
import{S,audio}from'./core.js';import{HAVE}from'./recorded.js';
const REC=new Set(HAVE),MEM=new Map(),nap=ms=>new Promise(y=>setTimeout(y,ms));
export const has=t=>!!t&&REC.has(window.Volt?.id(t)),url=t=>`snd/say/${window.Volt.id(t)}.mp3`;
const decode=a=>new Promise((y,n)=>{const c=audio()||new OfflineAudioContext(1,1,48000),p=c.decodeAudioData(a,y,n);p?.catch?.(n);});
export function load(u){let e=MEM.get(u);if(e){MEM.delete(u);MEM.set(u,e);return e;}
 e=(async()=>{for(let i=0;i<6;i++){try{const k=new AbortController(),t=setTimeout(()=>k.abort(),15000),r=await fetch(u,{signal:k.signal});if(r.status===404){clearTimeout(t);break;}if(!r.ok)throw 0;const a=await r.arrayBuffer();clearTimeout(t);return await decode(a);}catch{await nap(200*2**i);}}MEM.delete(u);return null;})();
 MEM.set(u,e);if(MEM.size>160)MEM.delete(MEM.keys().next().value);return e;}
export const ahead=(...L)=>L.flat().filter(has).forEach(t=>load(url(t)));
// one sound. It looks enough like an <audio> for volt.js to use it
export class Clip{constructor(src){this.src=src;this.gain=1;}
 async play(){const b=await load(this.src);if(this.dead)return;if(!b)return this.onerror?.();const c=audio();if(!c)return this.onerror?.();for(let i=0;c.state!=='running'&&!this.dead;){if(!S.asleep){c.resume?.();if(++i>60)return this.onerror?.();}await nap(100);}if(this.dead)return;
  const n=this.n=c.createBufferSource(),g=this.g=c.createGain();n.buffer=b;g.gain.value=this.gain;n.connect(g);g.connect(S.out||c.destination);this.b=b;this.at=c.currentTime+.02;n.onended=()=>{if(!this.dead){this.dead=1;(window.qHeard??=[]).push([this.src,c.currentTime-this.at,b.duration]);this.onended?.();}};n.start(this.at);this.onstart?.();}
 pause(){if(this.dead)return;this.dead=1;const c=S.ctx;if(this.n&&c){(window.qCut??=[]).push([this.src,c.currentTime-this.at,this.b.duration]);this.g.gain.setTargetAtTime(0,c.currentTime,.03);try{this.n.stop(c.currentTime+.15);}catch{}}}}
// ---------- the queue the canvas games use
let Q=[],busy=false,cur=null,run=0;
export const talking=()=>busy||Q.length>0;
export function stopTalk(){run++;for(const q of Q)q.y(false);Q=[];busy=false;const c=cur;cur=null;c?.pause();c?.go?.();}
const pieces=t=>has(t)?[t]:(String(t).match(/[^.!?]+[.!?]+/g)||[]).map(x=>x.trim());
export const sayable=t=>{const p=pieces(t);return p.length>0&&p.every(has);};
async function pump(){const me=run;busy=true;while(Q.length&&me===run){const q=Q.shift();for(const t of q.parts){if(me!==run)return;await new Promise(y=>{const c=cur=new Clip(url(t));c.gain=q.gain;c.go=y;c.onended=c.onerror=y;c.onstart=()=>q.start?.({b:c.b,text:t,at:c.at});c.play();});if(me!==run)return;cur=null;}q.y(true);await nap(110);}if(me===run)busy=false;}
// fresh: forget anything he hadn't started yet (the last answer, when the next question's already up). What he's in the middle of, he finishes
export function talk(t,{fresh,gain=1.1,start}={}){if(!sayable(t)){(window.qMiss??=new Set()).add(t);return Promise.resolve(false);}const parts=pieces(t);if(fresh){for(const q of Q)q.y(false);Q=[];}parts.forEach(p=>load(url(p)));return new Promise(y=>{Q.push({parts,gain,start,y});if(!busy)pump();});}
