import{W,SRC,BASE,at,pos,unpos,hand,hint,tides,weight,longest,pole,boilAt,temp,mix,KN}from'./worlds.js';let bad=0;const no=(...a)=>{bad++;console.log(...a);};
if(W.length!==26||new Set(W.map(w=>w.k)).size!==26)no('count',W.length);
for(const w of W){if(w.o.length!==3||!w.o[w.a]||!w.m[w.r])no('answer',w.k);for(const x of w.src)if(!SRC[x])no('source',w.k,x);for(const m of w.m){if(!'gs'.includes(m[1])||m[3].length>235)no('moment',w.k,m[3].length,m[0]);}
 for(let t=0;t<=w.m.length+.01;t+=.1){const P=at(w,t);for(const k in P)if(k!=='view'&&!Number.isFinite(P[k]))no('nan',w.k,t,k);}
 const h=w.h;let n=0,c=0,was=false;for(let i=0;i<=1000;i++){const v=pos(h,i/1000),ok=h.ok(v);if(ok){n++;if(!was)c++;}was=ok;const P=hand(w,v);for(const k in P)if(k!=='view'&&!Number.isFinite(P[k]))no('nan hand',w.k,v,k);if(typeof h.f(v)!=='string'||/NaN|undefined/.test(h.f(v)))no('label',w.k,v);if(!ok&&!hint(h,v))no('no hint',w.k,v);}
 if(c!==1)no('one right place',w.k,c);if(!w.last&&(n<60||n>260))no('how easy',w.k,n/10+'%');if(!w.last&&h.ok(h.s))no('starts right',w.k);if(abs(pos(h,unpos(h,h.s))-h.s)>1e-6)no('pos',w.k);
 // the hint always sends you the right way
 for(const u of[.02,.5,.98]){const v=pos(h,u);if(h.ok(v)||w.last||h.lo===h.hi)continue;const x=hint(h,v);let good=0;for(let i=0;i<=1000;i++)if(h.ok(pos(h,i/1000))){good=i/1000;break;}console.log(w.k.padEnd(6),h.f(v).padEnd(44),'|',x,good>u?'(slide right)':'(slide left)');}}
function abs(x){return Math.abs(x)}
const near=(a,b,e,n)=>abs(a-b)<=e||no(n,a,b);near(tides(1),1,1e-9,'tide');near(tides(99),1/3,.01,'no moon');near(weight(24),.9966,.001,'weight');near(weight(1.4075),0,1e-6,'float');near(longest(23.44),16.5,.15,'london');near(pole(54),1,.03,'54');near(boilAt(8.85),71,2,'everest');near(boilAt(0),100,.6,'sea level');near(temp(1,1),15,.1,'temp');near(1670*Math.cos(60*Math.PI/180),835,1,'half');near(27.3*.5**1.5,9.7,.1,'month');near(1.989e30/5.972e24*0+365/Math.sqrt(4),182.5,.1,'year');
const q=Object.fromEntries(KN.map(k=>[k[0],k[4]]));if(mix(q).n)no('today',mix(q).bad);if(!mix({...q,sun:0}).n)no('no sun');
const txt=JSON.stringify([W.map(w=>[w.t,w.q,w.o,w.m,w.h.q,w.h.y,w.h.lo,w.h.hi]),SRC]);if(/[—–]/.test(txt))no('dash');if(/ - /.test(txt))no('hyphen');console.log(bad?'BAD '+bad:'all good',Math.round(txt.length/6)+' words or so');
