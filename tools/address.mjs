// Move the site to a new address. node tools/address.mjs gameysims.com
// Changes the address in catalog.json, on every page and in every post, writes the CNAME file GitHub Pages reads, and adds the new address to the server's list (the old one stays on it).
import fs from'fs';import path from'path';import{execSync}from'child_process';
const host=(process.argv[2]||'').toLowerCase().replace(/^https?:\/\//,'').replace(/\/.*$/,'');if(!/^([a-z0-9-]+\.)+[a-z]{2,}$/.test(host)){console.log('Give it an address, like gameysims.com');process.exit(1);}
const R=path.resolve(import.meta.dirname,'..'),C=JSON.parse(fs.readFileSync(R+'/catalog.json','utf8')),old=C.site.url,now=`https://${host}/`;if(old===now){console.log('Already there.');process.exit();}
let n=0;const go=d=>{for(const e of fs.readdirSync(d,{withFileTypes:true})){if(['.git','node_modules'].includes(e.name))continue;const p=path.join(d,e.name);if(e.isDirectory())go(p);else if(/\.(html|json|js|mjs|py|xml|txt|md|css|svg|webmanifest)$/.test(e.name)&&p!==R+'/tools/address.mjs'){const a=fs.readFileSync(p,'utf8'),b=a.replaceAll(old,now).replaceAll(old.slice(0,-1),now.slice(0,-1));if(a!==b){fs.writeFileSync(p,b);n++;}}}};go(R);
const w=R+'/server/wrangler.toml';let t=fs.readFileSync(w,'utf8');const o=now.slice(0,-1);if(!t.includes(o))t=t.replace(/SITES = "([^"]*)"/,(m,a)=>`SITES = "${a}, ${o}"`);fs.writeFileSync(w,t);
const D=JSON.parse(fs.readFileSync(R+'/catalog.json','utf8'));D.site.old_urls=[...new Set([...(D.site.old_urls||[]),old])].filter(u=>u!==now);fs.writeFileSync(R+'/catalog.json',JSON.stringify(D,null,1));
fs.writeFileSync(R+'/CNAME',host+'\n');execSync('node tools/build.mjs',{cwd:R,stdio:'inherit'});console.log(`${n} files now say ${now}`);
