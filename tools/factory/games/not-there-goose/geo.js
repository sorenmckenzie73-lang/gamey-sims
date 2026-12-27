// Where things are. Degrees east and north. No pictures in here.
import{C,Q,SHAPE}from'./world.js';const{sin,cos,asin,atan2,sqrt,PI,abs,min,max,round}=Math,R=PI/180;export{C};export const BY=Object.fromEntries(C.map(c=>[c.i,c]));
const A='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',AI=Object.fromEntries([...A].map((c,i)=>[c,i]));
const dec=s=>{const o=[];let n=0,k=0,x=0,y=0,h=0;for(const c of s){const d=AI[c];n+=(d&31)*2**k;k+=5;if(d&32)continue;const v=n%2?-(n+1)/2:n/2;n=k=0;if(h){y+=v;o.push([x/Q,y/Q]);}else x+=v;h^=1;}return o;};
const sz=l=>l.P.reduce((a,p)=>a+p.ar,0);
// every place: its lumps of land (each one an outside edge and any holes), and a box round each
export const LAND=Object.entries(SHAPE).map(([id,s])=>({id,P:s.split('/').filter(Boolean).map(p=>{const r=p.split('.').map(dec);let a=999,b=-999,c=999,d=-999;for(const[x,y]of r[0]){a=min(a,x);b=max(b,x);c=min(c,y);d=max(d,y);}return{r,b:[a,b,c,d],ar:abs(r[0].reduce((q,p,i)=>{const n=r[0][(i+1)%r[0].length];return q+(p[0]*n[1]-n[0]*p[1])/2;},0))*cos((c+d)/2*R)};})})).filter(l=>l.P.length).sort((a,b)=>sz(a)-sz(b));
export const LB=Object.fromEntries(LAND.map(l=>[l.id,l]));
const ins=(x,y,R)=>{let c=false;for(const r of R)for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],b=r[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c;}return c;};
export const wrap=x=>((x+180)%360+360)%360-180;
const inP=(x,y,p)=>{if(y<p.b[2]||y>p.b[3])return false;for(const o of[0,360,-360])if(x+o>=p.b[0]&&x+o<=p.b[1]&&ins(x+o,y,p.r))return true;return false;};
export const at=(x,y)=>{x=wrap(x);for(const l of LAND)for(const p of l.P)if(inP(x,y,p))return l.id;return null;};
export const km=(a,b)=>{const q=sin((b[1]-a[1])*R/2)**2+cos(a[1]*R)*cos(b[1]*R)*sin((b[0]-a[0])*R/2)**2;return 12742*asin(min(1,sqrt(q)));};
// how far from the edge of somewhere (0 if you're on it)
export const far=(id,x,y)=>{x=wrap(x);let m=1e9;for(const p of LB[id].P){if(inP(x,y,p))return 0;const k=cos(y*R);for(const r of p.r)for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length];if(abs(a[0])===180&&abs(b[0])===180&&id==='aq')continue;const ax=wrap(a[0]-x)*k,ay=a[1]-y,bx=wrap(b[0]-x)*k,by=b[1]-y,dx=bx-ax,dy=by-ay,t=max(0,min(1,-(ax*dx+ay*dy)/(dx*dx+dy*dy||1))),q=(ax+dx*t)**2+(ay+dy*t)**2;if(q<m)m=q;}}return sqrt(m)*111.2;};
// a good spot in the middle of it: as far from the edges as we can find
const MC={};export const mid=id=>MC[id]??=(()=>{const p=LB[id].P.reduce((a,b)=>b.ar>a.ar?b:a),[a,b,c,d]=p.b;let best=[(a+b)/2,(c+d)/2],bd=-1;const one={P:[p]};let w=b-a,h=d-c,cx=(a+b)/2,cy=(c+d)/2;const ed=(x,y)=>{if(!ins(x,y,p.r))return-1;let m=1e9;const k=cos(y*R);for(const r of p.r)for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length],ax=(a[0]-x)*k,ay=a[1]-y,dx=(b[0]-a[0])*k,dy=b[1]-a[1],t=max(0,min(1,-(ax*dx+ay*dy)/(dx*dx+dy*dy||1)));m=min(m,(ax+dx*t)**2+(ay+dy*t)**2);}return m;};for(let z=0;z<4;z++){for(let i=0;i<=12;i++)for(let j=0;j<=12;j++){const x=cx+(i/12-.5)*w,y=cy+(j/12-.5)*h,q=ed(x,y);if(q>bd){bd=q;best=[x,y];}}cx=best[0];cy=best[1];w/=5;h/=5;}return[wrap(best[0]),best[1]];})();
// how wide it is, in degrees, so we know how close to fly
export const wide=id=>{const m=mid(id);let q=0;const g=LB[id].P,mx=max(...g.map(p=>p.ar));for(const p of g)if(p.ar>mx*.25)q=max(q,p.b[3]-p.b[2],(p.b[1]-p.b[0])*cos(m[1]*R));return q;};
const D8=['north','north-east','east','south-east','south','south-west','west','north-west'];
export const way=(a,b)=>{const y=sin((b[0]-a[0])*R)*cos(b[1]*R),x=cos(a[1]*R)*sin(b[1]*R)-sin(a[1]*R)*cos(b[1]*R)*cos((b[0]-a[0])*R);return D8[(round(atan2(y,x)/PI*4)+8)%8];};
export const tiny=id=>far2(id)<140;const far2=id=>wide(id)*111;
