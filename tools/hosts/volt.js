/* Volt in a game: says recorded lines, one at a time, with the timing real quiz shows use.
   Put <script src="volt.js"></script> in the game, record the lines with makelines.py, then:

   const v = Volt({dir:'snd/voice/', show:'ladder', words:(text)=>box.textContent=text, music:(level)=>gain.value=level})
   await v.say("Good evening! I'm Volt.")
   await v.ask("Which planet spins on its side?", ["Mars.","Venus.","Uranus.","Saturn."], stake)     // stake 0 = first question, 1 = the last one
   await v.verdict(true, stake, ["Yes! Uranus!","That's right!"])                                       // waits the right time first, then speaks
   v.stop()  v.mute(true)

   Where the timing comes from (measured from the shows' own published episodes, December 2026):
   quick   a 2-minute chase round: 21 questions in 118 seconds, 6 to 12 words each, a one-word verdict at once, and if it's wrong he just says the right answer and goes on
   board   a clue board: a new clue every 13 seconds. A pause of about a second before every "correct" annoyed viewers of that show, so the verdict comes straight away
   ladder  a money ladder: about 20 seconds a question at the bottom, over a minute at the top. Answers are read one by one, and the wait before the verdict grows with the money
   survey  a survey round: asking five takes about 30 seconds, revealing five takes about 55. The reveal is the show */
(root=>{
const SHOWS={
  quick :{gap:[.12,.12],option:[.1,.1], wait:[.05,.05],next:[.2,.2],  hush:0},
  board :{gap:[.35,.45],option:[.25,.35],wait:[.12,.45],next:[.7,1],   hush:0},
  ladder:{gap:[.45,1.1],option:[.3,.9], wait:[.35,3.6],next:[.8,2.2], hush:.45},   // from this stake on, the music stops while everybody waits
  survey:{gap:[.4,.6],  option:[.3,.5], wait:[1.2,2.2],next:[.6,1.2],  hush:.7}};
const clean=t=>t.replace(/<[^>]*>/g,' ').replace(/&amp;/g,'and').replace(/\s+/g,' ').trim(), shown=t=>clean(t).replace(/\s*\[[\d.]+\]\s*/g,' ').replace(/\*/g,'');
const id=t=>{let a=0x811c9dc5,b=5381;for(const c of 'volt|'+clean(t)){const n=c.codePointAt(0);a=Math.imul(a^n,16777619)>>>0;b=(Math.imul(b,33)+n)>>>0}return a.toString(36)+(b%1296).toString(36).padStart(2,'0')};
function Volt({dir='snd/voice/',show='board',words=()=>{},music=()=>{},low=.25,make=src=>new Audio(src),sleep=s=>new Promise(r=>setTimeout(r,s*1e3))}={}){
  let T=SHOWS[show]||SHOWS.board, run=0, now=null, off=false, tail=Promise.resolve(), last={};
  const at=(k,s=0)=>{const[a,b]=T[k];s=Math.max(0,Math.min(1,s));return a+(b-a)*s*s}, go=async(n,s)=>{await sleep(s);return n===run};
  const speak=(t,n)=>new Promise(done=>{ if(n!==run)return done(); words(shown(t)); const rest=()=>sleep(Math.max(.8,shown(t).split(' ').length*.34)).then(done);      // no sound? the words stay up long enough to read
    if(off)return rest(); let over=false; const end=()=>{if(!over){over=true;clearTimeout(cap);now=null;music(1);done()}}, cap=setTimeout(end,3e4);
    now=make(dir+id(t)+'.mp3'); now.stop=()=>{now?.pause?.();end()}; music(low); now.onended=end; now.onerror=()=>{if(!over){over=true;clearTimeout(cap);now=null;music(1);rest()}}; Promise.resolve(now.play()).catch(()=>now?.onerror?.()) });
  const queue=f=>{const n=run;return tail=tail.then(()=>n===run?f(n):0).catch(()=>{})};      // two lines never overlap
  const pick=L=>{L=[].concat(L);const k=L.join('|');let i;do i=Math.random()*L.length|0;while(L.length>1&&i===last[k]);last[k]=i;return L[i]};
  return {show:s=>{T=SHOWS[s]||T}, mute:x=>{off=x;if(x)now?.stop()}, stop(){run++;now?.stop();tail=Promise.resolve();music(1)}, get talking(){return!!now},
    say:t=>queue(n=>speak(pick(t),n)),
    ask:(q,options=[],stake=0,each=()=>{})=>queue(async n=>{await speak(q,n); for(let i=0;i<options.length;i++){ if(!await go(n,i?at('option',stake):at('gap',stake)))return; each(i); await speak(options[i],n)} }),
    verdict:(ok,stake,lines)=>queue(async n=>{ if(T.hush&&stake>=T.hush)music(0); if(!await go(n,at('wait',stake)))return; await speak(pick(lines),n); await go(n,at('next',stake)) }), at };
}
Volt.id=id; Volt.SHOWS=SHOWS; if(typeof module!=='undefined')module.exports=Volt; else root.Volt=Volt;
})(typeof window==='undefined'?globalThis:window);
