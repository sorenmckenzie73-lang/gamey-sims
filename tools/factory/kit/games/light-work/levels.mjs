// makes the puzzles. Each one is built from a working answer, then checked: every piece is needed, the answer forgives a
// shaky hand, the start is dark, and the easy straight shot is blocked.   node levels.mjs
import fs from'fs';import{trace,shape,rng,free,W,H,KIND}from'./optics.js';const{cos,sin,hypot,PI,abs}=Math;
// chapter: name, pieces in play order, colours
const P=[['mirror'],['mirror'],['mirror','mirror']],CH=[
 {t:'Bounce',L:[{p:['mirror'],c:7,z:1},{p:['mirror'],c:7},{p:['mirror','mirror'],c:7}]},
 {t:'Round the corner',L:[{p:['mirror','mirror'],c:7},{p:['mirror','mirror'],c:7,w:3},{p:['mirror','mirror','mirror'],c:7}]},
 {t:'Colours',L:[{p:['filter','mirror'],c:7,f:[1]},{p:['mirror','filter','mirror'],c:7,f:[4]},{mix:[1,2],m:1}]},
 {t:'Share it out',L:[{p:['split','mirror'],c:7,two:1},{p:['mirror','split'],c:7,two:1},{p:['split','mirror','filter'],c:7,f:[2],two:1}]},
 {t:'Glass bends light',L:[{p:['block'],c:2,glass:1},{p:['mirror','block'],c:2,glass:1},{p:['block','mirror','mirror'],c:2,glass:1}]},
 {t:'Trapped light',L:[{p:['prism'],c:1,tir:1},{p:['mirror','prism'],c:1,tir:1},{p:['prism','prism'],c:1,tir:2}]},
 {t:'Split white open',L:[{p:['prism'],c:5,rain:1},{p:['mirror','prism'],c:7,rain:1},{p:['prism','mirror'],c:7,rain:2}]},
 {t:'All of it',L:[{p:['mirror','split','mirror','block'],c:2,two:1,glass:1},{mix:[1,4],m:2},{p:['mirror','split','prism','mirror'],c:7,rain:1,two:1}]}];
const ri=(R,a,b)=>a+(b-a)*R(),snap=a=>Math.round(a/(PI/36))*(PI/36);
const inb=(x,y,m=1)=>x>m&&x<W-m&&y>m&&y<H-m;
function end(lv,pcs){const t=trace({...lv,lamps:[]},pcs);return t;}
function attempt(sp,R){const lv={lasers:[],lamps:[],walls:[],gems:[]},pcs=[];const side=R()<.5;
  const laser=(c)=>({x:.45,y:ri(R,1.2,H-1.2),a:0,c});
  if(sp.mix){// two lasers of one colour each end on the same lamp
    const L={x:ri(R,9,14),y:ri(R,2,7)};for(const[i,c]of sp.mix.entries()){const l={x:.45,y:i?ri(R,6,8):ri(R,1,3),a:0,c};lv.lasers.push(l);let x=l.x,y=l.y,a=0;const n=i<sp.m?1:0;if(!n){L.y=l.y;}}
    for(const[i,c]of sp.mix.entries()){const l=lv.lasers[i];if(abs(l.y-L.y)<.01)continue;const mx=ri(R,3,L.x-1.5),dx=L.x-mx,dy=L.y-l.y,o=Math.atan2(dy,dx);pcs.push({k:'mirror',x:mx,y:l.y,a:o/2});}
    lv.lamps.push({x:L.x,y:L.y,c:sp.mix[0]|sp.mix[1]});}
  else{const l=laser(sp.c);lv.lasers.push(l);let f=0;
    for(const k of sp.p){// put the next piece on the last bit of light, turned to a random angle
      const t=end(lv,pcs),S=t.seg.filter(s=>s[5]>.2),s=k==='block'||k==='prism'?S[S.length-1]:S[Math.floor(R()*S.length)];if(!s)return null;const inside=pcs.some(p=>p.k!=='mirror'&&hypot(p.x-(s[0]+s[2])/2,p.y-(s[1]+s[3])/2)<.9);if(inside)return null;const L=hypot(s[2]-s[0],s[3]-s[1]);if(L<3)return null;const d=ri(R,1.6,L-1.3)/L,x=s[0]+(s[2]-s[0])*d,y=s[1]+(s[3]-s[1])*d;if(!inb(x,y,1.1))return null;const p={k,x,y,a:snap(ri(R,0,PI*2))};if(k==='filter'){p.c=sp.f[f++];p.a=Math.atan2(s[3]-s[1],s[2]-s[0])+PI/2;}if(k==='prism'||k==='block'){p.x+=ri(R,-.25,.25);p.y+=ri(R,-.25,.25);}pcs.push(p);}
    const t=end(lv,pcs);if(sp.tir&&t.facts.filter(q=>q.k==='trapped').length<sp.tir)return null;if(sp.glass&&!t.facts.some(q=>q.k==='in'&&q.a>28))return null;
    // lamps go where the light ends up
    const term=t.seg.filter(s=>!t.seg.some(q=>q!==s&&q[4]===s[4]&&hypot(q[0]-s[2],q[1]-s[3])<1e-4)).filter(s=>s[2]<.01||s[2]>W-.01||s[3]<.01||s[3]>H-.01);
    const spots=[];for(const s of term){const L=hypot(s[2]-s[0],s[3]-s[1]);if(L<1.6)return null;const u=spots.find(q=>hypot(q.s[2]-s[2],q.s[3]-s[3])<.05&&hypot(q.s[0]-s[0],q.s[1]-s[1])<.05);const c={r:1,g:2,b:4}[s[4]];if(u)u.c|=c;else spots.push({s,c,L});}
    const want=(sp.rain?(sp.c===7?3:2):1)+(sp.two?sp.rain?1:1:0);if(spots.length!==want)return null;
    for(const q of spots){let d=q.L-ri(R,.75,Math.min(2,q.L*.5));if(sp.rain)d=q.L-.7;const x=q.s[0]+(q.s[2]-q.s[0])*d/q.L,y=q.s[1]+(q.s[3]-q.s[1])*d/q.L;if(!inb(x,y,.55))return null;lv.lamps.push({x,y,c:q.c});}}
  for(let i=0;i<lv.lamps.length;i++){for(let j=0;j<i;j++)if(hypot(lv.lamps[i].x-lv.lamps[j].x,lv.lamps[i].y-lv.lamps[j].y)<(sp.rain?.66:.85))return null;if(pcs.some(p=>hypot(p.x-lv.lamps[i].x,p.y-lv.lamps[i].y)<1.15))return null;}
  if(pcs.some((p,i)=>pcs.some((q,j)=>j<i&&hypot(p.x-q.x,p.y-q.y)<1.7)))return null;
  if(!trace(lv,pcs).win)return null;
  // every piece must matter
  if(pcs.some((p,i)=>trace(lv,pcs.filter((q,j)=>j!==i)).win))return null;
  // walls: close to nothing in the answer, and in the way of the lazy line
  const A=trace(lv,pcs).seg,near=(w)=>A.some(s=>{for(let i=0;i<=20;i++){const x=s[0]+(s[2]-s[0])*i/20,y=s[1]+(s[3]-s[1])*i/20;for(let j=0;j<=6;j++)if(hypot(x-w[0]-(w[2]-w[0])*j/6,y-w[1]-(w[3]-w[1])*j/6)<.42)return true;}return false;})||pcs.some(p=>{for(let j=0;j<=8;j++)if(hypot(p.x-w[0]-(w[2]-w[0])*j/8,p.y-w[1]-(w[3]-w[1])*j/8)<1.15)return true;return false;})||lv.lamps.concat(lv.lasers).some(p=>{for(let j=0;j<=8;j++)if(hypot(p.x-w[0]-(w[2]-w[0])*j/8,p.y-w[1]-(w[3]-w[1])*j/8)<.75)return true;return false;});
  for(let n=0,k=0;n<(sp.w??(sp.z?0:2))&&k<200;k++){const l=lv.lamps[0],e=lv.lasers[0],u=ri(R,.25,.8),x=e.x+(l.x-e.x)*u+ri(R,-1.5,1.5),y=e.y+(l.y-e.y)*u+ri(R,-1.5,1.5),v=R()<.5,q=ri(R,.7,1.5),w=v?[x,y-q,x,y+q]:[x-q,y,x+q,y];if(!inb(w[0],w[1],.3)||!inb(w[2],w[3],.3)||near(w))continue;lv.walls.push(w.map(z=>+z.toFixed(2)));n++;}
  if(!trace(lv,pcs).win)return null;
  // a shaky hand must still win: small slips in place and turn
  let ok=0;for(let i=0;i<60;i++)ok+=trace(lv,pcs.map(p=>({...p,x:p.x+ri(R,-.05,.05),y:p.y+ri(R,-.05,.05),a:p.a+ri(R,-.013,.013)}))).win;if(ok<(sp.p?.length>2||sp.rain||sp.tir?34:44))return null;
  // a gem on the light of the answer, away from the pieces
  const g=A.filter(s=>hypot(s[2]-s[0],s[3]-s[1])>2.4);if(!g.length)return null;const s=g[g.length-1],u=.5;lv.gems=[[+(s[0]+(s[2]-s[0])*u).toFixed(2),+(s[1]+(s[3]-s[1])*u).toFixed(2)]];if(pcs.some(p=>hypot(p.x-lv.gems[0][0],p.y-lv.gems[0][1])<1.1))return null;
  // where the pieces wait
  for(let tr=0;tr<60;tr++){const st=[];for(const[i,p]of pcs.entries()){let q,k=0;do q={k:p.k,x:ri(R,1.5,W-1.5),y:ri(R,1.2,H-1.2),a:snap(ri(R,0,PI*2)),...(p.c?{c:p.c}:{})};while(k++<200&&(!free(lv,st,-1,q.x,q.y)||hypot(q.x-p.x,q.y-p.y)<2));if(k>=200)break;st.push(q);}if(st.length<pcs.length)continue;const t=trace(lv,st);if(t.lit.some(q=>q)||t.gems[0])continue;const f=v=>+v.toFixed(3),F=a=>a.map(p=>({...p,x:f(p.x),y:f(p.y),a:f(p.a)}));lv.lasers=lv.lasers.map(e=>({...e,y:f(e.y)}));lv.lamps=lv.lamps.map(e=>({...e,x:f(e.x),y:f(e.y)}));const o={...lv,start:F(st),ans:F(pcs)};return trace(o,o.ans).win&&trace(o,o.ans).gems[0]?o:null;}return null;}
// like most puzzles do, prefer boards that use the room
const score=o=>{const X=[...o.lamps,...o.ans].map(p=>p.x),Y=[...o.lamps,...o.ans,...o.lasers].map(p=>p.y);return Math.max(...X)-Math.min(...X)+1.4*(Math.max(...Y)-Math.min(...Y));};
const out=[];let n=0;for(const[c,ch]of CH.entries())for(const sp of ch.L){let best=null,bs=-1,found=0,tries=0;const R=rng(77+n*131);const t0=Date.now();while(tries++<400000&&found<24&&Date.now()-t0<9000){const o=attempt(sp,R);if(!o)continue;found++;const s=score(o);if(s>bs){bs=s;best=o;}}
  console.log(++n,ch.t,JSON.stringify(sp.p||sp.mix),'found',found,'in',tries,best?'':'NONE');if(best)out.push({ch:c,...best});}
fs.writeFileSync(new URL('levels.js',import.meta.url),'// written by levels.mjs. ans = one working answer\nexport const CHAP='+JSON.stringify(CH.map(c=>c.t))+';\nexport const LEVEL='+JSON.stringify(out)+';\n');console.log(out.length,'levels');
