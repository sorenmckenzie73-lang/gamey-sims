// A hundred rounds a game. The first ones are the game as it is. After that it comes in chapters, each with its own rule.
const {max,min,round,ceil}=Math;
const RULE={quick:['Against the Clock','Same game, a lot less time.'],lives:['Three Lives','Three wrong and you’re out.'],duel:['Beat Volt','He’s playing too. Finish with more than he has.'],long:['The Long Haul','Nearly twice as many, and they get harder as you go.']};
const LEN={quick:1,lives:1.5,duel:1.25,long:1.875};
export function extend(G){if(G.base)return;const B=G.base=G.levels,n=B.length,PER=G.per||8;B.forEach((l,i)=>{l.at=0;l.ch=G.chapter||'Start here';l.chn=G.chapterline||'';});
 const flat=G.silent!==undefined||G.vo,CH=G.more?G.more(B):flat?(G.modes||['quick','lives','duel','long']).map(k=>({k,t:RULE[k][0],d:RULE[k][1],L:Array.from({length:20},(_,i)=>{const b=B[min(n-1,round(k==='long'?(6+i*.7):k==='quick'?i*.95:i)*(n-1)/19)];return{...b,mode:k,N:round(PER*LEN[k]),secs:k==='quick'?max(3,round(b.secs*(.72-i*.008))):b.secs,vp:k==='duel'?.36+i*.017:0,note:k==='quick'?`${max(3,round(b.secs*(.72-i*.008)))} seconds each`:k==='lives'?`${round(PER*LEN[k])} to survive`:k==='duel'?`First to have more after ${round(PER*LEN[k])}`:`${round(PER*LEN[k])} in one go`};})})):[];
 G.levels=[...B];for(const c of CH){const at=G.levels.length;c.L.forEach((l,i)=>G.levels.push({...l,name:l.name&&c.keep?l.name:`${c.t} ${i+1}`,ch:c.t,chn:c.d,at}));}
 const N=G.levels.length;if(N!==n){const W={16:'sixteen',20:'twenty',24:'twenty-four',32:'thirty-two'}[n];for(const k of['goal'])if(G[k])G[k]=G[k].replace(new RegExp(`\\b(${n}${W?'|'+W:''})\\b`,'i'),N);}}
// ---- while it's being played
export const count=(L,PER)=>L.N||PER;
export const begin=(L,s)=>{if(L.mode==='duel')s.vt??=0;};
export const after=(L,s,ok)=>{if(L.mode==='duel'&&Math.random()<L.vp+(s.n/(s.R.length)-.5)*.08)s.vt++;};
export const out=(L,s)=>L.mode==='lives'&&s.log.filter(x=>!x).length>=3;
export function strip(L,s){const N=s.R.length,bad=s.log.filter(x=>!x).length,pip=N>10?`<b class="sh-n">${min(s.n+1,N)}<small>/${N}</small></b>`:s.R.map((_,i)=>`<i class="${i<s.log.length?s.log[i]?'y':'n':i===s.n?'at':''}"></i>`).join('');
 return`<span class="q-slot sh-p" aria-label="${s.ok} right so far">${pip}</span>`+(L.mode==='lives'?`<span class="q-slot sh-h" aria-label="${3-bad} lives left">${[0,1,2].map(i=>`<i class="${i<3-bad?'on':''}"></i>`).join('')}</span>`:L.mode==='duel'?`<span class="q-slot sh-d">You <b>${s.ok}</b> Volt <b>${s.vt||0}</b></span>`:'');}
export function verdict(G,L,s){const N=s.R.length,k=s.ok,need=G.need||[.6,.8,.93];if(L.mode==='lives'){const l=max(0,3-s.log.filter(x=>!x).length);return{stars:l,title:l===3?'Not a scratch!':l?'You made it':'Out of lives',text:l?`${N} questions, and ${l===3?'all three lives':l===1?'one life':'two lives'} left.`:`You got ${s.log.length} in. There were ${N}.`};}
 if(L.mode==='duel'){const d=k-s.vt,F=max(2,min(4,round(N*.4)));return{stars:d>=F?3:d>=F/2&&d>0?(d>=2||F<4?2:1):d>0?1:0,title:d>0?'You beat him!':d?'Volt wins':'A draw',text:`You ${k}, Volt ${s.vt}.${d>0?d<F?` ${[0,0,'Two','Three','Four'][F]} clear of him is three stars.`:'':' You need more than he’s got.'}`};}
 const r=k/N,st=r>=need[2]?3:r>=need[1]?2:r>=need[0]?1:0;return{stars:st,title:st===3?'What a run!':st?'You got there':'So close',text:`${k} out of ${N}.${st<3?` You need ${ceil(N*need[st])} for ${['a star','two stars','three stars'][st]}.`:''}`};}
