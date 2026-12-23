// fewer triangles per person: at battle size nobody can tell, and phones draw twice as fast
import fs from 'fs';import zlib from 'zlib';import {MeshoptSimplifier as M} from 'meshoptimizer';await M.ready;
const j=JSON.parse(fs.readFileSync('plot/plot.json')),b=fs.readFileSync('plot/plot.bin'),buf=b.buffer.slice(b.byteOffset,b.byteOffset+b.length);
const slim=(q,k)=>{const p=new Uint16Array(buf,q.p,q.n*4),P=new Float32Array(q.n*3);for(let i=0;i<q.n;i++)for(let c=0;c<3;c++)P[i*3+c]=p[i*4+c]/65535*q.s[c]+q.mn[c];const I=q.n<65536?new Uint16Array(buf,q.i,q.ni):new Uint32Array(buf,q.i,q.ni);const w=new Map(),R=new Uint32Array(q.n);for(let i=0;i<q.n;i++){const h=p[i*4]+'_'+p[i*4+1]+'_'+p[i*4+2];if(!w.has(h))w.set(h,i);R[i]=w.get(h);}
 const[o]=M.simplify(new Uint32Array(I),P,3,Math.floor(I.length*k/3)*3,.06,['Permissive']);if(o.length<I.length){I.set(o);q.full=q.ni;q.ni=o.length;}return[q.full||q.ni,q.ni];};
for(const k in j.kinds)console.log(k,slim(j.kinds[k],.36).map(x=>x/3));for(const n in j.st)if(j.st[n].ni>1500||n.startsWith('food_ing'))console.log(n,slim(j.st[n],n.startsWith('food_ing')?.42:.6).map(x=>x/3));
fs.writeFileSync('plot/slim.json',JSON.stringify(j));fs.writeFileSync('plot/slim.bin.gz',zlib.gzipSync(Buffer.from(buf),{level:9}));
