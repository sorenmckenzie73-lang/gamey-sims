import{RULES,LEVELS,rule,exam,rnd,key,fits,slots,par,EXAM,P}from'./taste.js';let bad=0;const no=(...a)=>{bad++;if(bad<12)console.log(...a);},rn=Math.random;
if(RULES.length!==LEVELS)no('count',RULES.length);const S=Array.from({length:3000},()=>rnd(rn,4)),S3=S.filter(p=>p.length<4);
const rate=RULES.map((q,i)=>{const s=i<30?S3:S;return s.filter(q.f).length/s.length;});RULES.forEach((q,i)=>{if(!q.f(q.s))no('example is spat out',i,q.t);if(q.s.length>slots(i))no('example too long',i);if(i<35&&(rate[i]<.05||rate[i]>.86))no('too easy to please or not',i,rate[i].toFixed(2),q.t);
 for(let j=0;j<i;j++)if((i>=30)===(j>=30)&&!(i<30?S3:S).some(p=>q.f(p)!==RULES[j].f(p)))no('same as',i,j);});
console.log('liked by',rate.map(v=>v.toFixed(2)).join(' '));
// a careful player: keeps every taste that still fits, feeds the plate that splits them best, stops when one is left (or they all agree)
const need=[];for(let l=0;l<LEVELS+20;l++){let tot=0;for(let g=0;g<6;g++){const q=rule(l),h=[{p:q.s,y:true}];let n=0;if(l<LEVELS)while(fits(h,l).length>1&&n<14){const C=fits(h,l);let b=null;for(let i=0;i<60;i++){const p=rnd(rn,slots(l)),y=C.filter(a=>a.f(p)).length,w=Math.abs(y-C.length/2);if(!b||w<b[0])b=[w,p];}h.push({p:b[1],y:q.f(b[1])});n++;}tot+=n;const E=exam(l,0,h);if(E.length!==EXAM||new Set(E.map(key)).size!==EXAM)no('exam',l,E.length);const y=E.filter(q.f).length;if(l!==35&&(y<2||y>3))no('lopsided exam',l,y);if(E.some(p=>h.some(z=>key(z.p)===key(p))))no('exam repeats a plate',l);if(JSON.stringify(exam(l,0,h))!==JSON.stringify(E))no('exam changes');}need.push(tot/6);}
console.log('plates a careful player needs',need.slice(0,36).map(v=>v.toFixed(1)).join(' '));
for(let l=0;l<36;l++)if(need[l]>par(l))no('par too tight',l,need[l],par(l));
for(let l=36;l<41;l++)console.log(rule(l).t);console.log(bad?'BAD '+bad:'all good');
