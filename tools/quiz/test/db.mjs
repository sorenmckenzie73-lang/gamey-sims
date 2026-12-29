import fs from'fs';const D=f=>fs.readFileSync('../data/'+f,'utf8').trim().split('\n'),c=s=>s.replace(/'/g,'’'),q={},t={},o={},n={},w={},p={};
for(const f of['bank1.txt','bank2.txt','bank3.txt'])for(const l of D(f)){const x=l.split('|');if(x.length>6)q[c(x[2])]=c(x[3]);}
for(const l of D('board.txt'))if(l[0]!=='#'&&l){const x=l.split('|');q[c(x[1])]=c(x[2]);}for(const l of D('quick.txt')){const x=l.split('|');q[c(x[0])]=c(x[1]);}
for(const l of D('truth.txt')){const x=l.split('|');t[c(x[1])]=x[0]==='T';}for(const l of D('order.txt'))if(l[0]!=='#')l.split('|').forEach((x,i)=>{(o[c(x.split('~')[0])]??=[]).push([i,l]);});
for(const l of D('near.txt')){const x=l.split('|');n[c(x[0])]=+x[1];}for(const l of D('whatami.txt')){const x=l.split('|');w[c(x[2])]=c(x[1]);}for(const l of D('places.txt')){const x=l.split('|');p[c(x[5])]=[+x[3],+x[2]];}
fs.writeFileSync('db.json',JSON.stringify({q,t,o,n,w,p,socks:JSON.parse(fs.readFileSync('../data/socks.json'))}));console.log(Object.keys(q).length);
