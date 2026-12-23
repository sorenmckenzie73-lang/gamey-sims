// LIGHT WORK, the rules. Pure functions, no drawing: the same pieces always give the same light. Lengths are in board units.
// Mirror: angle in = angle out. Glass: Snell's law, n1 sin a = n2 sin b, with total internal reflection when b does not exist.
export const W=16,H=9,COL={r:1,g:2,b:4},N={r:1.48,g:1.55,b:1.63};   // the glass spreads colours more than window glass, so it shows on a small screen
const {sin,cos,sqrt,hypot,abs,atan2,PI,min,max}=Math,EPS=1e-5;
export const KIND={mirror:{l:1.7},split:{l:1.7},filter:{l:1.3},block:{w:2.4,h:1.1},prism:{s:1.9},half:{r:1.1}};
// outline of a piece as line segments in board units; closed shapes run anticlockwise
export function shape(p){const c=cos(p.a),s=sin(p.a),T=q=>[p.x+q[0]*c-q[1]*s,p.y+q[0]*s+q[1]*c],k=KIND[p.k];let L;
  if(k.l)return[[[-k.l/2,0],[k.l/2,0]].map(T)];
  if(p.k==='block')L=[[-k.w/2,-k.h/2],[k.w/2,-k.h/2],[k.w/2,k.h/2],[-k.w/2,k.h/2]];
  else if(p.k==='prism'){const h=k.s*.866;L=[[-k.s/2,-h/3],[k.s/2,-h/3],[0,h*2/3]];}
  return L.map((q,i)=>[T(q),T(L[(i+1)%L.length])]);}
const cross=(ox,oy,dx,dy,a,b)=>{const ex=b[0]-a[0],ey=b[1]-a[1],d=dx*ey-dy*ex;if(abs(d)<1e-9)return null;const t=((a[0]-ox)*ey-(a[1]-oy)*ex)/d,u=((a[0]-ox)*dy-(a[1]-oy)*dx)/d;return t>EPS&&u>=0&&u<=1?t:null;};
// follow every ray. Returns the drawn segments, what each lamp received, and the angles at every surface for the "numbers" view
export function trace(lv,pcs){const seg=[],got=lv.lamps.map(()=>0),facts=[],hitGem=(lv.gems||[]).map(()=>0),Q=[];
  for(const e of lv.lasers)for(const c of 'rgb')if(COL[c]&e.c)Q.push({x:e.x,y:e.y,dx:cos(e.a),dy:sin(e.a),c,p:1,n:0});
  const S=[];pcs.forEach((p,i)=>shape(p).forEach(s=>S.push({s,p,i})));for(const w of lv.walls||[])S.push({s:[[w[0],w[1]],[w[2],w[3]]],p:null});for(const s of[[[0,0],[W,0]],[[W,0],[W,H]],[[W,H],[0,H]],[[0,H],[0,0]]])S.push({s,p:null});
  let guard=0;while(Q.length&&guard++<400){const r=Q.pop();let t=1e9,h=null;for(const q of S){const d=cross(r.x,r.y,r.dx,r.dy,q.s[0],q.s[1]);if(d!==null&&d<t){t=d;h=q;}}
    let lamp=-1;lv.lamps.forEach((l,i)=>{const ax=l.x-r.x,ay=l.y-r.y,b=ax*r.dx+ay*r.dy,q=ax*ax+ay*ay-b*b;if(b>0&&q<.3*.3){const d=b-sqrt(.09-q);if(d>EPS&&d<t){t=d;lamp=i;h=null;}}});
    if(t>1e8)continue;const X=r.x+r.dx*t,Y=r.y+r.dy*t;seg.push([r.x,r.y,X,Y,r.c,r.p]);(lv.gems||[]).forEach((g,i)=>{const ax=g[0]-r.x,ay=g[1]-r.y,b=max(0,min(t,ax*r.dx+ay*r.dy));if(hypot(ax-b*r.dx,ay-b*r.dy)<.28)hitGem[i]=1;});
    if(lamp>=0){got[lamp]|=COL[r.c];continue;}if(!h.p||r.n>26||r.p<.1)continue;
    const ex=h.s[1][0]-h.s[0][0],ey=h.s[1][1]-h.s[0][1],l=hypot(ex,ey);let nx=ey/l,ny=-ex/l,ci=-(nx*r.dx+ny*r.dy),out=ci>0;if(!out){nx=-nx;ny=-ny;ci=-ci;}
    const go=(dx,dy,p=r.p)=>Q.push({x:X,y:Y,dx,dy,c:r.c,p,n:r.n+1}),mir=p=>go(r.dx+2*ci*nx,r.dy+2*ci*ny,p),deg=Math.acos(min(1,ci))*180/PI,k=h.p.k;
    if(k==='mirror'){mir();facts.push({x:X,y:Y,nx,ny,k:'mirror',a:deg,b:deg,c:r.c});}
    else if(k==='split'){mir(r.p/2);go(r.dx,r.dy,r.p/2);facts.push({x:X,y:Y,nx,ny,k:'split',a:deg,b:deg,c:r.c});}
    else if(k==='filter'){if(COL[r.c]&h.p.c)go(r.dx,r.dy);}
    else{const n=out?1/N[r.c]:N[r.c],k2=1-n*n*(1-ci*ci);if(k2<0){mir();facts.push({x:X,y:Y,nx,ny,k:'trapped',a:deg,c:r.c});}else{const ct=sqrt(k2);go(n*r.dx+(n*ci-ct)*nx,n*r.dy+(n*ci-ct)*ny);facts.push({x:X,y:Y,nx,ny,k:out?'in':'out',a:deg,b:Math.acos(min(1,ct))*180/PI,c:r.c});}}}
  return{seg,got,facts,gems:hitGem,lit:lv.lamps.map((l,i)=>got[i]===l.c),win:lv.lamps.every((l,i)=>got[i]===l.c)};}
export const rng=s=>()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const wd=(w,x,y)=>{const a=w[2]-w[0],b=w[3]-w[1],t=max(0,min(1,((x-w[0])*a+(y-w[1])*b)/(a*a+b*b)));return hypot(x-w[0]-a*t,y-w[1]-b*t);};
export const free=(lv,pcs,i,x,y)=>!(lv.walls||[]).some(w=>wd(w,x,y)<.8)&&x>.7&&x<W-.7&&y>.7&&y<H-.7&&!lv.lamps.some(l=>hypot(l.x-x,l.y-y)<.95)&&!lv.lasers.some(l=>hypot(l.x-x,l.y-y)<1.1)&&!pcs.some((p,j)=>j!==i&&hypot(p.x-x,p.y-y)<1.15);
