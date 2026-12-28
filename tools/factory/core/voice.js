// Speaking out loud. Volt's lines are recorded in his own voice (snd/voice/ID.mp3, made by tools/factory/voice/record.py) and snd/voice/index.json lists them with their lengths.
// A line nobody has recorded, one with a number or a name that changes, is said by the device's own English voice. The sound button turns all of it off.
export const clean=t=>String(t??'').replace(/<[^>]*>/g,' ').replace(/&amp;/g,'and').replace(/\s+/g,' ').trim();
export const voiceId=(t,w='volt')=>{let a=0x811c9dc5,b=5381;for(const c of w+'|'+clean(t)){const n=c.codePointAt(0);a=Math.imul(a^n,16777619);b=(Math.imul(b,33)+n)|0;}return(a>>>0).toString(36)+((b>>>0)%1296).toString(36).padStart(2,'0');};
const AT='snd/voice/',HOW={volt:[1.02,1.04],goose:[1.75,1.12],critter:[1.45,1.05],deep:[.7,.95]};
let IX=null,ixp=null,now=null,then=null,dead=0,poll=0;const buf=new Map(),G=()=>window.game,K=()=>G()?.K;
const index=()=>ixp??=fetch(AT+'index.json').then(r=>r.ok?r.json():{}).catch(()=>({})).then(j=>IX=j);
const on=()=>{const k=K();return!!k&&!!k.meta.sound&&!k.meta.mum&&!G().robot&&!document.hidden&&(G().mode==='play'||G().mode==='end');};
const load=id=>{if(!buf.has(id)){const a=K()?.audio?.();if(!a)return Promise.reject();if(buf.size>60)buf.delete(buf.keys().next().value);buf.set(id,fetch(AT+id+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer();}).then(b=>new Promise((y,n)=>a.ac.decodeAudioData(b,y,n))).catch(e=>{buf.delete(id);throw e;}));}return buf.get(id);};
let vs=[];const syn=()=>{try{return window.speechSynthesis;}catch{return null;}},voices=()=>{try{const L=syn().getVoices().filter(v=>/^en/i.test(v.lang));vs=L.filter(v=>v.localService).concat(L.filter(v=>!v.localService));}catch{}};
try{voices();syn()?.addEventListener?.('voiceschanged',voices);}catch{}
const pickV=()=>vs.find(v=>/daniel|arthur|google uk english male|ryan|guy|james/i.test(v.name))||vs.find(v=>/en.GB/i.test(v.lang))||vs[0];
function stop(){const n=now;now=null;then=null;if(!n)return;n.off=1;try{if(n.src){const a=K().audio(),t=a.ac.currentTime;n.g.gain.setTargetAtTime(0,t,.02);n.src.stop(t+.09);}if(n.syn)syn().cancel();}catch{}}
function done(n){if(now!==n)return;now=null;const t=then;then=null;if(t&&performance.now()-t.at<3500)go(t);}
function go(n){now=n;if(!poll)poll=setInterval(()=>{if(!now){clearInterval(poll);poll=0;}else if(!on())stop();},150);
 const say=()=>{const S=syn();if(n.off||!S||!vs.length||typeof SpeechSynthesisUtterance==='undefined')return done(n);try{S.cancel();const u=new SpeechSynthesisUtterance(n.t),h=HOW[n.w]||HOW.volt;u.voice=pickV();u.lang=u.voice?.lang||'en-GB';u.pitch=h[0];u.rate=h[1];u.onend=u.onerror=()=>done(n);n.syn=1;S.speak(u);setTimeout(()=>done(n),1500+n.t.length*110);}catch{done(n);}};
 if(!n.d)return say();
 load(n.id).then(b=>{if(n.off)return;const a=K()?.audio?.();if(!a||!on())return done(n);n.g=a.ac.createGain();n.g.gain.value=.42;const q=n.src=a.ac.createBufferSource();q.buffer=b;q.connect(n.g);n.g.connect(a.out);q.onended=()=>done(n);q.start();}).catch(say);}
export const Voice={
 // says it, and gives back how long it takes, or 0 if that isn't known. One voice at a time: the same speaker cuts himself off, anybody else waits his turn.
 say(t,w='volt'){t=clean(t);if(!t)return 0;window.voiceLog?.push([w,t]);if(!on())return 0;try{if(navigator.audioSession&&navigator.audioSession.type!=='playback')navigator.audioSession.type='playback';}catch{}
  const id=voiceId(t,w),d=IX?.[id]||0,n={t,w,id,d:d/100,at:performance.now()};if(!IX){index().then(()=>{if(performance.now()-n.at<2500&&!n.off&&(now===n||!now)){n.d=(IX[id]||0)/100;go(n);}});return 0;}
  if(now&&now.w!==w){then=n;return n.d;}stop();go(n);return n.d;},
 stop,busy:w=>!!now&&(!w||now.w===w),
 ready(L=[]){index().then(()=>{for(const[t,w]of L)if(IX[voiceId(t,w)]&&on())load(voiceId(t,w)).catch(()=>{});});}};
try{window.gsVoice=1;}catch{}
const wake=()=>{index();removeEventListener('pointerdown',wake,true);removeEventListener('keydown',wake,true);};addEventListener('pointerdown',wake,true);addEventListener('keydown',wake,true);
