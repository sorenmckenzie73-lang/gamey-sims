// The instruments. Each one's worked out from scratch, a note at a time, the first time it's needed. Nothing's a recording.
const{sin,PI,exp,min,max,floor,random,round}=Math,TAU=PI*2;export const SR=32000;
const env=(t,a,d)=>min(1,t/a)*exp(-t/d);
// each gives you samples: f is the pitch, D how long it's held
const V={
 // bass: a plucked string with the top taken off
 bass(f,D){const n=(D+.35)*SR|0,o=new Float32Array(n);for(let i=0;i<n;i++){const t=i/SR,w=TAU*f*t,h=t>D?exp(-(t-D)*16):1;o[i]=(sin(w)*.75+sin(2*w)*.42*exp(-t*3)+sin(3*w)*.22*exp(-t*6)+sin(4*w)*.1*exp(-t*9))*env(t,.006,1.1)*h;}return o;},
 // electric piano: a bell pushing a sine about
 piano(f,D){const n=(D+.5)*SR|0,o=new Float32Array(n);for(let i=0;i<n;i++){const t=i/SR,w=TAU*f*t,h=t>D?exp(-(t-D)*9):1;o[i]=(sin(w+1.1*exp(-t*4.5)*sin(w))*.7+sin(w*1.003+.5*exp(-t*12)*sin(14*w))*.3)*env(t,.004,.9)*h;}return o;},
 // ukulele: noise going round a loop, getting duller each time
 ukulele(f){const n=.75*SR|0,o=new Float32Array(n),N=max(2,SR/f-.45),L=floor(N)+1,fr=L-N,b=new Float32Array(L+2);let y=0;let s=f|0;const r=()=>{s=(s*16807+11)%2147483647;return s/1073741823-1;};for(let i=0;i<L+2;i++){y=.45*y+.55*r();b[i]=y;}let p=0,pv=0;for(let i=0;i<n;i++){const a=b[p%L],c=b[(p+1)%L],v=a+(c-a)*fr,q=.996*(.55*v+.45*pv);pv=v;b[p%L]=q;o[i]=v*1.5*exp(-i/SR*2.6)*min(1,i/40);p++;}const fd=.04*SR|0;for(let i=0;i<fd;i++)o[n-1-i]*=i/fd;return o;},
 // marimba: a wooden bar. The second note in it is four times as high, which is what makes it sound like wood
 marimba(f){const n=.8*SR|0,o=new Float32Array(n);for(let i=0;i<n;i++){const t=i/SR,w=TAU*f*t;o[i]=(sin(w)*env(t,.002,.24)+sin(3.98*w)*.32*env(t,.001,.06)+sin(9.9*w)*.1*env(t,.001,.02))*.95;}return o;},
 bells(f){const n=.9*SR|0,o=new Float32Array(n);for(let i=0;i<n;i++){const t=i/SR,w=TAU*f*t;o[i]=(sin(w)*env(t,.002,.3)+(f*2.76<SR*.45?sin(2.76*w)*.24*env(t,.001,.12):0)+(f*5.4<SR*.45?sin(5.4*w)*.1*env(t,.001,.05):0))*.8;}return o;},
 // trumpet: a stack of overtones that opens up as he blows. It's a goose, so it's a bit honky
 trumpet(f,D){const n=(D+.12)*SR|0,o=new Float32Array(n);for(let i=0;i<n;i++){const t=i/SR,vb=1+.006*sin(TAU*5.6*t)*min(1,t*4),w=TAU*f*t*vb+.02*sin(TAU*5.6*t),br=min(1,t/.05),h=t>D?exp(-(t-D)*38):1;let v=0;for(let k=1;k<9&&k*f<SR*.45;k++){const F=k*f,fm=1/(1+((F-1150)/700)**2)+.35/(1+((F-420)/380)**2);v+=sin(k*w)*fm*(k<3?1:br**(k*.4))/k**.55;}o[i]=v*.62*min(1,t/.022)*(1-.25*min(1,t/.5))*h;}return o;}};
const D={k(){const n=.32*SR|0,o=new Float32Array(n);let p=0;for(let i=0;i<n;i++){const t=i/SR;p+=TAU*(48+95*exp(-t*34))/SR;o[i]=sin(p)*env(t,.002,.11)*1.25+(t<.006?(1-t/.006)*.25*sin(i*2.4):0);}return o;},
 s(){const n=.24*SR|0,o=new Float32Array(n);let y=0,s=77;for(let i=0;i<n;i++){const t=i/SR;s=(s*16807)%2147483647;const r=s/1073741823-1;y=.55*y+.45*r;o[i]=(r-y)*.62*env(t,.001,.06)+sin(TAU*188*t)*.5*env(t,.001,.045);}return o;},
 h(){const n=.09*SR|0,o=new Float32Array(n);let s=991,a=0,b=0;for(let i=0;i<n;i++){const t=i/SR;s=(s*16807)%2147483647;const r=s/1073741823-1,h=r-a;a=r;const g=h-b;b=h;o[i]=g*.2*env(t,.001,.018);}return o;}};
const VOL={bass:.27,piano:.125,ukulele:.21,marimba:.34,bells:.19,trumpet:.25,k:.52,s:.34,h:.3},RL={bear:'drums',elephant:'bass',cat:'piano',fox:'ukulele',owl:'marimba',mouse:'bells',goose:'trumpet'},C={};
const HL=q=>q<=.2?.2:q<=.4?.4:q<=.7?.7:1.1;
export const raw=(kind,m,d)=>{const k=kind==='drums'?m:kind+m+'/'+(['bass','piano','trumpet'].includes(kind)?HL(d):0);return C[k]??=kind==='drums'?D[m]():V[kind](440*2**((m-69)/12),HL(d)*.92);};
export const LOUD=v=>1.62**v;
// put one note (or one strum) into a mix. used by the tests, and to make videos
export const pieces=(who,n,step)=>{const r=RL[who],g=LOUD(n.v||0);return n.n.map((m,j)=>({b:raw(r,m,n.d*step),v:(r==='drums'?VOL[m]:VOL[r])*g,at:r==='ukulele'?j*.012:0}));};
export function play(A,bus,who,n,step,t,keep){for(const p of pieces(who,n,step)){let b=p.b.ab;if(!b||p.b.ac!==A.ac){b=A.ac.createBuffer(1,p.b.length,SR);b.getChannelData(0).set(p.b);p.b.ab=b;p.b.ac=A.ac;}const s=A.ac.createBufferSource(),g=A.ac.createGain();s.buffer=b;g.gain.value=p.v;s.connect(g).connect(bus);s.start(max(A.ac.currentTime,t+p.at));keep?.push({t:t+p.at,s});}}
