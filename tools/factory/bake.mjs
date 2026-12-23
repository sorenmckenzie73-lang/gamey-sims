// Turns the chosen CC0 models into one small file: position + colour per vertex, no textures needed.
import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS} from '@gltf-transform/extensions';import {PNG} from 'pngjs';import fs from 'fs';
const P='/home/claude/vault_src/tge-assets/packs/',io=new NodeIO().registerExtensions(ALL_EXTENSIONS);
const L={ 'platformer-kit':['block-grass-large','block-grass-low-large','block-grass-low','block-grass-hexagon','block-grass-large-slope','block-grass-narrow','block-moving','block-moving-blue','platform','platform-ramp','crate','crate-strong','barrel','spring','button-square','flag','arrow','sign','tree','tree-pine','flowers','mushrooms','saw','coin-gold','star','fence-low-straight','poles','heart'],
 'food-kit':['burger','burger-cheese-double','burger-double','donut-sprinkles','donut-chocolate','donut','cake','cake-birthday','pizza','waffle','pancakes','cheese','cheese-cut','cookie','cookie-chocolate','chocolate','bread','watermelon','sushi-salmon','sushi-egg','maki-salmon','cutting-board','pie','sandwich','frying-pan','rollingpin','lollypop','popsicle','hot-dog','sub','soda-can','carton','cooking-spatula','ice-cream','fries','plate','strawberry','cupcake'],
 'furniture-kit':['tableround','tablecoffee','stoolbar','loungesofaottoman','loungesofa','beddouble','bookcaseclosed','books','cardboardboxclosed','washer','toaster','kitchenmicrowave','televisionvintage','ceilingfan','pillowblue','pillow','desk','speakersmall','radio','sidetable','bathtub','laptop','kitchenfridge','lamproundfloor','rugsquare','trashcan','pottedplant','toilet','bear'],
 'car-kit':['taxi','truck-flat','van','box','cone','cone-flat','debris-tire','debris-plate-a','firetruck','sedan','delivery','race','garbage-truck','suv','debris-nut','police','ambulance'],
 'space-kit':['craft-speedera','craft-cargoa','craft-racer','platform-large','platform-small','platform-long','meteor','meteor-half','meteor-detailed','rocket-fuela','hangar-rounda','satellitedish-large','satellitedish','rover','barrels','rock-crystals','astronauta','alien','desk-chairstool','crater','machine-barrel','monorail-trainflat','rocket-topa','rocket-finsa','rocket-sidesa','rock-largea']};
const EXTRA={'platformer-kit':['block-snow-large','block-snow-low-large','block-snow-low','block-snow-hexagon','block-snow-narrow','block-snow-long','tree-snow','tree-pine-snow','bomb','conveyor-belt','pipe'],
 'minigolf-kit':['open','windmill','castle','hole-open','bump','obstacle-diamond'],
 'holiday-kit':['present-a-cube','present-b-cube','present-a-rectangle','present-b-round','candy-cane-red','snowman-hat','gingerbread-man','tree-decorated-snow','sled'],
 'pirate-kit':['platform-planks','structure-platform','chest','palm-straight','ship-small','boat-row-large','tower-watch','cannon-mobile','rocks-sand-a'],
 'city-kit-commercial':['building-a','building-b','building-c','building-d','building-e','building-f','building-g','building-h','building-skyscraper-a','building-skyscraper-b']};for(const k in EXTRA)L[k]=[...(L[k]||[]),...EXTRA[k]];
L['cube-pets']=['animal-chick','animal-penguin','animal-parrot','animal-elephant','animal-bunny','animal-fox','animal-monkey','animal-crab'];L['food-kit'].push('egg');
const out={},buf=[];let off=0;const put=a=>{const b=Buffer.from(a.buffer,a.byteOffset,a.byteLength),o=off;buf.push(b);off+=b.length;const pad=(4-off%4)%4;if(pad){buf.push(Buffer.alloc(pad));off+=pad;}return o;};
for(const[k,ns]of Object.entries(L))for(const n of ns){const f=P+k+'/'+n+'.glb';if(out[n]){console.log('dup',k,n);continue;}if(!fs.existsSync(f)){console.log('missing',k,n);continue;}
  const d=await io.read(f),V=[],C=[],I=[],pngs=new Map();
  for(const node of d.getRoot().listNodes()){const m=node.getMesh();if(!m)continue;const M=node.getWorldMatrix();
    for(const p of m.listPrimitives()){const pos=p.getAttribute('POSITION'),mat=p.getMaterial(),uvA=p.getAttribute('TEXCOORD_0'),tex=mat?.getBaseColorTexture(),fac=mat?.getBaseColorFactor()||[1,1,1,1];let img=null;
      if(tex&&uvA){if(!pngs.has(tex))pngs.set(tex,PNG.sync.read(Buffer.from(tex.getImage())));img=pngs.get(tex);}
      const tr=mat?.getBaseColorTextureInfo()?.getExtension('KHR_texture_transform');const to=tr?tr.getOffset():[0,0],ts=tr?tr.getScale():[1,1];
      const base=V.length/3,q=[],u=[];for(let i=0;i<pos.getCount();i++){pos.getElement(i,q);V.push(M[0]*q[0]+M[4]*q[1]+M[8]*q[2]+M[12],M[1]*q[0]+M[5]*q[1]+M[9]*q[2]+M[13],M[2]*q[0]+M[6]*q[1]+M[10]*q[2]+M[14]);
        let c=[1,1,1];const s=v=>v<=.0031308?v*12.92:1.055*v**(1/2.4)-.055;if(img){uvA.getElement(i,u);const x=Math.min(img.width-1,Math.max(0,((((u[0]*ts[0]+to[0])%1)+1)%1)*img.width|0)),y=Math.min(img.height-1,Math.max(0,((((u[1]*ts[1]+to[1])%1)+1)%1)*img.height|0)),o=(y*img.width+x)*4;c=[img.data[o]/255*s(fac[0]),img.data[o+1]/255*s(fac[1]),img.data[o+2]/255*s(fac[2])];}else c=[fac[0],fac[1],fac[2]].map(v=>v**.8);
        C.push(...c.map(v=>Math.round(Math.min(1,v)*255)));}
      const ix=p.getIndices();if(ix)for(let i=0;i<ix.getCount();i++)I.push(base+ix.getScalar(i));else for(let i=0;i<pos.getCount();i++)I.push(base+i);}}
  // centre on x/z, stand on y=0
  let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];for(let i=0;i<V.length;i++){mn[i%3]=Math.min(mn[i%3],V[i]);mx[i%3]=Math.max(mx[i%3],V[i]);}
  const cx=(mn[0]+mx[0])/2,cz=(mn[2]+mx[2])/2,S=1/Math.max(mx[0]-mn[0],mx[2]-mn[2]);for(let i=0;i<V.length;i+=3){V[i]=(V[i]-cx)*S;V[i+1]=(V[i+1]-mn[1])*S;V[i+2]=(V[i+2]-cz)*S;}
  const nv=V.length/3;out[n]={k,nv,ni:I.length,p:put(Float32Array.from(V)),c:put(Uint8Array.from(C)),i:put(Uint16Array.from(I)),h:+((mx[1]-mn[1])*S).toFixed(3),w:+((mx[0]-mn[0])*S).toFixed(3),d:+((mx[2]-mn[2])*S).toFixed(3)};}
// a donut with a scoop in the hole, so nothing falls through
const get=n=>{const m=out[n],all=Buffer.concat(buf);const f=(o,l,T)=>new T(all.buffer.slice(all.byteOffset+o,all.byteOffset+o+l));return{V:[...f(m.p,m.nv*12,Float32Array)],C:[...f(m.c,m.nv*3,Uint8Array)],I:[...f(m.i,m.ni*2,Uint16Array)],m};};
for(const[n,f,s,y]of[['donut-sprinkles','cookie-chocolate',.44,.09],['donut-chocolate','cookie',.46,.17]]){const a=get(n),b=get(f),k=a.V.length/3;for(let i=0;i<b.V.length;i+=3)a.V.push(b.V[i]*s,b.V[i+1]*s+y,b.V[i+2]*s);a.C.push(...b.C);a.I.push(...b.I.map(i=>i+k));out[n]={...a.m,nv:a.V.length/3,ni:a.I.length,p:put(Float32Array.from(a.V)),c:put(Uint8Array.from(a.C)),i:put(Uint16Array.from(a.I))};}
fs.writeFileSync('/home/claude/fac/models.bin',Buffer.concat(buf));fs.writeFileSync('/home/claude/fac/src/models-index.json',JSON.stringify(out));
console.log(Object.keys(out).length,'models',(off/1e6).toFixed(2)+'MB');console.log(Object.entries(out).map(([n,m])=>`${n}:h${m.h}/w${m.w}/d${m.d}`).join(' '));
