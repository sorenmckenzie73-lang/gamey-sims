var T=e=>document.querySelector(e),Ye=(e,n,a)=>e<n?n:e>a?a:e,I1=(e,n,a)=>{let f=document.createElement(e);return n&&(f.className=n),a!=null&&(f.innerHTML=a),f},K=e=>String(e??"").replace(/[&<>"]/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[n]),ie=e=>()=>{e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296},Z1='<svg viewBox="0 0 24 24" width="38" height="38"><path stroke-width="2" d="M12 1.800l3.100 6.600 7.100.9-5.200 5 1.300 7.200L12 18l-6.300 3.500L7 14.300l-5.200-5 7.100-.9z"/></svg>';function ba(e){let n=e.slug,a="gs-"+n+"-",f=window.GSPass,r=document.body,t=this,l={get(o,c){try{return JSON.parse(localStorage.getItem(a+o))??c}catch{return c}},set(o,c){try{return localStorage.setItem(a+o,JSON.stringify(c)),!0}catch{return!1}}},i=o=>{let c=7;for(let h=0;h<o.length;h++)c=Math.imul(c,31)+o.charCodeAt(h)|0;return c},s=o=>{try{return o&&typeof o.t=="string"&&i(o.t)===o.c&&Number.isFinite(o.at)&&JSON.parse(o.t)!==void 0}catch{return!1}};t.save={get(o,c){let h=[0,1].map(m=>l.get(o+m,null)).filter(s).sort((m,A)=>A.at-m.at);return h.length?JSON.parse(h[0].t)??c:c},put(o,c){let h=JSON.stringify(c),m=[0,1].map(v=>{let C=l.get(o+v,null);return s(C)?C.at:0}),A=m[0]>m[1]?1:0;return l.set(o+A,{at:Math.max(...m)+1,c:i(h),t:h})}};let S=o=>o&&typeof o=="object"&&!Array.isArray(o)?o:{},b=t.meta={stars:{},done:{},sound:1,music:1,shake:1,...e.meta||{},...S(t.save.get("meta",null))};b.stars=S(b.stars),b.done=S(b.done);let p=null,M=["gd","ls","sound","music","shake","helped"];t.saveMeta=()=>{if(!p)return t.save.put("meta",b);let o=JSON.parse(p.snap);for(let c of M)c in b&&(o[c]=b[c]);return t.save.put("meta",o)};let W=e.material||"wood",$=matchMedia("(pointer: coarse)").matches,G='<button class="x" data-a="cx" aria-label="Close">\xD7</button>',O=e.levels,Q=e.challenges||[];document.title=e.name+(f?" | Gamey Sims":""),r.classList.add("gm"),r.dataset.mat=W;for(let o in e.vars||{})r.style.setProperty("--"+o,e.vars[o]);$&&r.classList.add("touch");let _=(e.menu||[]).map((o,c)=>`<button class="lnk" data-a="own${c}"${o.icon?` style='--i:url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${o.icon}"/></svg>`)}")'`:""}>${K(o.name)}</button>`).join("");r.insertAdjacentHTML("afterbegin",`<main id="stage"><canvas id="c" aria-label="${K(e.name)}, ${K(e.what||"a game")}" tabindex="-1"></canvas>
<section id="menu" hidden><div class="mbox">${f?'<a class="brand" href="./"><img src="img/logo.svg" alt="" width="34" height="34">Gamey Sims</a>':""}<h1${e.small?' class="smt"':""} style="color:${e.ink?.[0]||"#ffd23f"};--ol:${e.ink?.[1]||"#221420"}">${K(e.name)}</h1><p class="big">${K(e.hook||"")}</p><div class="go2"><button class="btn go" id="cont" data-a="cont" hidden>Carry on</button><button class="btn go start" id="gob" data-a="go">Play</button></div><p class="sm" id="own"></p>
<span class="ln">${e.guide?'<button class="lnk" id="tub" data-a="tut">Tutorial</button>':""}${O?'<button class="lnk" id="lvb" data-a="levels">Levels</button>':""}${O&&e.versus!==!1?'<button class="lnk" id="two" data-a="two">Two players</button>':""}${_}${Q.length?'<button class="lnk" id="chb" data-a="chal">Challenges</button>':""}<button class="lnk" data-a="how">How to play</button>${f?'<button class="lnk" id="key" data-a="key">I have a key</button>':""}</span></div></section>
<div id="hud" hidden><div class="hl" id="hl"></div><div class="tl"><button data-a="sound" id="snd" aria-label="Sound on or off"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l6 5V4L8 9z"/><path class="w" d="M17 8.500a5 5 0 0 1 0 7"/></svg></button><button data-a="pause" aria-label="Pause"><svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg></button></div><div id="pads"></div><div id="tray"></div></div>
<div id="say" aria-live="polite" hidden></div><div id="coach" role="status" hidden></div><div id="gdt" role="status" hidden><p></p><button type="button">I\u2019ve got it</button></div><div id="gdh" hidden aria-hidden="true"><i></i><svg viewBox="0 0 64 72"><path d="M22 6c4 0 6 3 6 7v17c1-2 9-3 10 2 2-3 9-2 9 3 3-2 9-1 9 5 0 18-3 29-19 29-11 0-15-5-20-14L7 41c-2-4 3-8 7-5l2 3V13c0-4 2-7 6-7z"/></svg></div>
<section id="levels" class="pop wide" hidden>${G}<h2>${K(e.levelsName||"Levels")}</h2><div id="kl"></div></section><section id="chal" class="pop" hidden>${G}<h2>Challenges</h2><ul id="cul"></ul></section><section id="card" class="pop" hidden><div id="cardb"></div></section>
<section id="pause" class="pop" hidden><h2>Paused</h2><p>Your game is saved.</p><div class="col"><button class="btn go" data-a="resume">Keep playing</button><button class="btn" data-a="restart">Start over</button><button class="btn" data-a="how">How to play</button><button class="btn" data-a="menu">Save and leave</button></div><div id="ctl"><label class="ck"><input type="checkbox" id="oshake"> Screen shake</label><label class="ck"><input type="checkbox" id="omusic"> Music</label></div></section>
<section id="how" class="pop wide" hidden aria-label="How to play"><h2>How to play</h2><div id="howb"></div><div class="hwb"><button class="btn" id="howsh" data-a="teach" hidden>Show me</button><button class="btn go" id="howgo" data-a="howgo">Play</button></div></section>
<section id="end" class="pop" hidden><h2 id="endh"></h2><p class="big" id="endp"></p><ul class="stars" id="stars"></ul><div id="hlp" hidden></div><div class="col"><button class="btn go" id="nxt" data-a="next">Next</button><button class="btn" id="ag" data-a="again">Try again</button><button class="btn" data-a="menu">Menu</button></div></section>
<section id="broke" class="pop" hidden><h2>Something slipped</h2><p>Your game is saved. One tap and you\u2019re back.</p><button class="btn go" data-a="reload">Start it again</button></section></main>`);let D=null,re=null,ce=0,ze=()=>{if(!D)try{D=new(window.AudioContext||window.webkitAudioContext),re=D.createGain(),re.gain.value=b.sound?2.4:0,re.connect(D.destination)}catch{}D?.state==="suspended"&&D.resume().catch(()=>{})},be=0,x=(o,c=.12,h="triangle",m=.12,A,v=0)=>{if(!D||!b.sound)return;B||(be=performance.now());let C=D.currentTime+v,w=D.createOscillator(),z=D.createGain();w.type=h,w.frequency.setValueAtTime(o,C),A&&w.frequency.exponentialRampToValueAtTime(A,C+c),z.gain.setValueAtTime(1e-4,C),z.gain.exponentialRampToValueAtTime(m,C+.008),z.gain.exponentialRampToValueAtTime(1e-4,C+c),w.connect(z).connect(re),w.start(C),w.stop(C+c+.02)},y=(o=.2,c=1200,h=.2,m=.7,A)=>{if(!D||!b.sound)return;be=performance.now();let v=D.sampleRate*o|0,C=D.createBuffer(1,v,D.sampleRate),w=C.getChannelData(0);for(let u=0;u<v;u++)w[u]=(Math.random()*2-1)*(1-u/v)**2;let z=D.createBufferSource(),V=D.createBiquadFilter(),d=D.createGain();z.buffer=C,V.type="bandpass",V.Q.value=m,V.frequency.setValueAtTime(c,D.currentTime),A&&V.frequency.exponentialRampToValueAtTime(A,D.currentTime+o),d.gain.value=h,z.connect(V).connect(d).connect(re),z.start()},De={tap:o=>{x(520*o,.05,"triangle",.1),y(.03,2600,.12)},pick:o=>x(400*o,.08,"triangle",.1,560*o),drop:o=>{x(300*o,.09,"triangle",.12,190*o),y(.05,900,.2)},good:o=>[0,4,7].forEach((c,h)=>x(523*o*2**(c/12),.22,"triangle",.11,0,h*.06)),bad:o=>{x(220*o,.18,"sawtooth",.05,140*o)},coin:o=>{x(988*o,.07,"square",.04),x(1319*o,.25,"square",.04,0,.07)},win:o=>[0,4,7,12,16].forEach((c,h)=>x(523*o*2**(c/12),.4,"triangle",.12,0,h*.09)),lose:o=>[7,3,0].forEach((c,h)=>x(294*o*2**(c/12),.35,"triangle",.1,0,h*.14)),whoosh:o=>y(.25,500*o,.25,.8,2400*o),boom:o=>{y(.7,240*o,.9,.5,60),x(110*o,.5,"sine",.35,38)},hit:o=>{y(.09,1400*o,.4),x(170*o,.12,"sine",.25,70)},jump:o=>x(330*o,.16,"triangle",.12,660*o),ding:o=>x(1175*o,.5,"sine",.12)};t.sfx=(o,c=1)=>{try{De[o]?.(c*(1+(Math.random()-.5)*.05))}catch{}},t.tone=x,t.audio=()=>(ze(),be=performance.now(),D?{ac:D,out:re,on:!!b.sound}:null);let B=!1,Fe=(()=>{if(e.music&&e.music!==!0)return e.music;let o=0;for(let h of n)o=Math.imul(o,31)+h.charCodeAt(0)|0;o=Math.abs(o);let c=2**((o%7-3)/12);return{beat:440+o%5*30,scale:[[0,2,4,7,9,12],[0,3,5,7,10,12],[0,2,4,6,7,11,12],[0,2,3,7,8,12]][o%4],roots:[[220,174.6,196,164.8],[196,220,146.8,174.6],[174.6,130.8,196,146.8]][o%3].map(h=>h*c),wave:["triangle","sine"][o%2]}})();document.addEventListener("click",o=>{if(o.target.closest?.("#stage button:not([data-a])")){let c=performance.now();setTimeout(()=>{be<c-30&&t.sfx("tap")},0)}});let y1=o=>{if(!(!b.music||e.music===!1||k!=="play"||!D||o<ce)){B=!0;try{He(o)}finally{B=!1}}},He=o=>{let c=Fe,h=c.beat||460,m=c.scale||[0,2,4,7,9,12],A=(c.roots||[220,174.6,196,164.8])[Math.floor(o/h/8)%4],v=Math.floor(o/h);ce=(v+1)*h,Math.random()<.6&&x(A*2**(m[Math.random()*m.length|0]/12),.8,c.wave||"triangle",.028),v%4===0&&x(A/2,1.4,"sine",.05)},We={},R=t.input={x:0,y:0,p:{x:0,y:0,down:!1,id:null},held:{},hits:{},hit(o){let c=R.hits[o]||0;return R.hits[o]=0,c>0},touch:$,pad:!1},oe={ArrowLeft:"left",a:"left",ArrowRight:"right",d:"right",ArrowUp:"up",w:"up",ArrowDown:"down",s:"down"," ":"a",Enter:"a",...e.keys||{}},ke={0:"a",1:"b",2:"c",3:"d",4:"lb",5:"rb",12:"up",13:"down",14:"left",15:"right",...e.pad||{}},Me=(o,c)=>{o&&(c&&!R.held[o]&&(R.hits[o]=(R.hits[o]||0)+1),R.held[o]=c)};t.press=Me;let v1=o=>o.length===1?o.toLowerCase():o;addEventListener("keydown",o=>{if(/INPUT|TEXTAREA|SELECT/.test(o.target.tagName)||o.ctrlKey||o.metaKey||o.altKey)return;let c=v1(o.key);if(ze(),o.repeat){k==="play"&&oe[c]&&o.preventDefault();return}if(c==="Escape"||c==="p"){k==="play"?t.pause():k==="pause"&&T("#how").hidden?ge("resume"):N1();return}if(c==="m"){ge("sound");return}k!=="play"||document.activeElement?.closest?.(".pop")&&!T("#card").hidden||oe[c]&&(o.preventDefault(),We[c]=1,Me(oe[c],!0))}),addEventListener("keyup",o=>{let c=v1(o.key);We[c]=0,oe[c]&&!Object.keys(oe).some(h=>oe[h]===oe[c]&&We[h])&&Me(oe[c],!1)});let ue=()=>{for(let o in We)We[o]=0;for(let o in R.held)R.held[o]=!1;R.x=R.y=0,R.p.down&&(R.p.down=!1,e.pointer?.("up",R.p)),R.p.id=null};t.letGo=ue;let F1={},ra=0;function $1(){let o;try{o=[...navigator.getGamepads()].find(m=>m&&m.connected&&m.buttons.length>9)}catch{}let c=0,h=0;if(o){let m=A=>Math.abs(A||0)<.18?0:A;c=m(o.axes[0]),h=m(o.axes[1]),R.rx=m(o.axes[2]),R.ry=m(o.axes[3]);for(let A=0;A<o.buttons.length;A++){let v=!!o.buttons[A]?.pressed;if(v!==!!F1[A]){if(F1[A]=v,R.pad=!0,k==="play"&&T("#card").hidden)A===9?v&&t.pause():Me(ke[A],v);else if(v){ze();let C=[...document.querySelectorAll(".pop:not([hidden]),#menu:not([hidden])")].pop(),w=C?[...C.querySelectorAll("button:not([hidden]):not(:disabled),a")].filter(V=>V.offsetParent):[],z=w.indexOf(document.activeElement);(A===12||A===14)&&w[(z-1+w.length)%w.length]?.focus(),(A===13||A===15)&&w[(z+1)%w.length]?.focus(),A===0&&(z<0?w[0]:w[z])?.click(),(A===1||A===9)&&(k==="pause"?ge("resume"):N1())}}}}R.x=Ye((R.held.right?1:0)-(R.held.left?1:0)+c+(Je.x||0),-1,1),R.y=Ye((R.held.down?1:0)-(R.held.up?1:0)+h+(Je.y||0),-1,1)}let pe=T("#c"),P1=o=>{let c=pe.getBoundingClientRect();R.p.x=(o.clientX-c.left)/c.width*t.w,R.p.y=(o.clientY-c.top)/c.height*t.h};pe.addEventListener("pointerdown",o=>{if(ze(),!(k!=="play"||R.p.down)){o.preventDefault(),P1(o),R.p.down=!0,R.p.id=o.pointerId,R.touch=o.pointerType==="touch",R.p.b=o.button;try{pe.setPointerCapture(o.pointerId)}catch{}e.pointer?.("down",R.p)}}),pe.addEventListener("pointermove",o=>{k!=="play"||R.p.down&&o.pointerId!==R.p.id||(P1(o),e.pointer?.(R.p.down?"move":"hover",R.p))});let $e=o=>{!R.p.down||o.pointerId!==R.p.id||(P1(o),R.p.down=!1,R.p.id=null,e.pointer?.(o.type==="pointerup"?"up":"cancel",R.p))};for(let o of["pointerup","pointercancel","lostpointercapture"])pe.addEventListener(o,$e);pe.addEventListener("wheel",o=>{k==="play"&&(o.preventDefault(),e.wheel?.(Math.sign(o.deltaY),o))},{passive:!1}),pe.addEventListener("contextmenu",o=>o.preventDefault());let Je={x:0,y:0};if(e.touch){let o=T("#pads");if(e.touch.stick){let h=I1("div","stick","<i></i>");o.append(h);let m=null,A=C=>{let w=h.getBoundingClientRect(),z=w.width*.36,V=(C.clientX-w.left-w.width/2)/z,d=(C.clientY-w.top-w.height/2)/z,u=Math.hypot(V,d);u>1&&(V/=u,d/=u),Je.x=Math.abs(V)<.12?0:V,Je.y=Math.abs(d)<.12?0:d,h.firstChild.style.transform=`translate(${V*z}px,${d*z}px)`},v=C=>{C.pointerId===m&&(m=null,Je.x=Je.y=0,h.firstChild.style.transform="")};h.onpointerdown=C=>{ze(),C.preventDefault(),m=C.pointerId;try{h.setPointerCapture(m)}catch{}A(C)},h.onpointermove=C=>{C.pointerId===m&&A(C)},h.onpointerup=h.onpointercancel=h.onlostpointercapture=v}let c=I1("div","tb");o.append(c);for(let[h,m]of e.touch.buttons||[]){let A=I1("button","",K(m));A.type="button",A.onpointerdown=v=>{ze(),v.preventDefault();try{A.setPointerCapture(v.pointerId)}catch{}Me(h,!0),A.classList.add("on")},A.onpointerup=A.onpointercancel=A.onlostpointercapture=()=>{Me(h,!1),A.classList.remove("on")},c.append(A)}addEventListener("pointerdown",h=>{h.pointerType==="touch"&&r.classList.add("touch")},!0)}let b1=l.get("q",0);t.w=1,t.h=1;let Be=e.three?null:pe.getContext("2d");t.canvas=pe,t.ctx=Be,t.size=()=>{let o=T("#stage"),c=o.clientWidth,h=o.clientHeight;if(!c||!h)return;let m=Math.min(devicePixelRatio||1,2)*[1,.8,.62][Ye(b1|0,0,2)];t.w=c,t.h=h,t.dpr=m,Be&&(pe.width=Math.round(c*m),pe.height=Math.round(h*m)),e.resize?.(c,h,m)};let we=window.kitDT||e.dt||1/60,k="menu",j=0,he=0,qe=0,L1=0,s1=0,Ze=0,U1=0,C1=0,je=null;function k1(o){requestAnimationFrame(k1);let c=Math.min(.1,(o-j)/1e3||0);j=o;try{if(G1(c),$1(),k==="play"&&T("#card").hidden&&!n1(c)){let m=c;if(!e.dt&&(window.GSFrame?.()||17)<15.6&&!(t.speed>1)){he=0;let v=Math.min(.034,m*(t.speed??1));v>.002&&M1(v)}else{for(let C of[1,2])Math.abs(m-we*C)<.0021&&(m=we*C);he=Math.min(he+m*(t.speed??1),.12);let v=0;for(;he>=we-1e-6&&v++<8&&k==="play";)he-=we,M1()}y1(performance.now()),performance.now()-C1>5e3&&t.keep()}qe=Math.max(0,qe-c*2.4);let h=b.shake&&!matchMedia("(prefers-reduced-motion:reduce)").matches?qe*qe*14:0;Be&&Be.setTransform(t.dpr,0,0,t.dpr,Math.sin(o*.083)*h*t.dpr,Math.sin(o*.097)*h*t.dpr),(!window.kitSlow||!e.three||o-(t._d||0)>700)&&(t._d=o,e.draw(Be,c,{mode:k,shake:h,u:he/we})),k==="play"&&!document.hidden&&(Ze+=(c*1e3-Ze)*.03,Ze>34&&++U1>150&&b1<2&&(b1++,U1=0,Ze=16,l.set("q",b1),t.size()))}catch(h){console.error(h),o-s1>6e3&&(L1=0,s1=o),++L1>40&&(t.keep(),ue(),k="broke",T("#broke").hidden=!1)}}function M1(o=we){I&&(I.res[I.i].t+=o),je&&e.robot(je),e.step(o);for(let c in R.hits)R.hits[c]>3&&(R.hits[c]=0)}t.shake=(o=.6)=>qe=Math.min(1,Math.max(qe,o));let Qe;t.say=(o,c=1800,h="")=>{let m=T("#say");m.innerHTML=o,m.className=h,m.hidden=!1,clearTimeout(Qe),Qe=setTimeout(()=>m.hidden=!0,c)},t.coach=o=>{let c=T("#coach");c.hidden=!o||k!=="play"||!!U&&!T("#gdt").hidden,o&&c.textContent!==o&&(c.textContent=o)},t.hud=o=>{let c=T("#hl");c.dataset.h!==o&&(c.dataset.h=o,c.innerHTML=o)},t.card=o=>{let c=T("#cardb");c.innerHTML=`<h2>${K(o.title)}</h2>${o.html||""}<div class="col"></div>`;let h=c.querySelector(".col");for(let[m,A,v]of o.buttons||[["Carry on",null,"go"]]){let C=I1("button","btn "+(v||""),K(m));C.type="button",C.onclick=()=>{A?.(C)!==!1&&(t.sfx("tap"),T("#card").hidden=!0,ue(),j=performance.now(),he=0)},h.append(C)}ue(),T("#card").hidden=!1,T("#card").scrollTop=0,h.firstChild?.focus({preventScroll:!0})},t.cardOpen=()=>!T("#card").hidden;let Se=o=>{for(let c of["#menu","#levels","#chal","#card","#pause","#how","#end","#broke"])T(c).hidden=c!==o},w1=o=>o===0||(b.stars[o-1]||0)>0||(b.stars[o]||0)>0||e.allOpen,R1=()=>Object.values(b.stars).reduce((o,c)=>o+(+c||0),0),u1=()=>{let o=t.save.get("spot",null);return o&&typeof o=="object"&&o.s!==void 0&&Number.isInteger(o.l)&&o.l>=-1&&o.l<(O?O.length:1)?o:null};t.keep=()=>{if(C1=performance.now(),!["play","pause"].includes(k)||je==="film"||H||ae||p)return;let o=e.state?.();o!=null&&t.save.put("spot",{l:t.level,s:o})};function S1(){r.classList.add("playing"),Se(null),T("#hud").hidden=!1,T("#coach").hidden=!0,k="play",j=performance.now(),he=0,ue();for(let o in R.hits)R.hits[o]=0;t.size()}let U=null,Re=0,h1=o=>e.guideKey?.(o)??o,V1=o=>!!e.guide&&(Re||(window.kitGuide??!navigator.webdriver)&&!b.gd?.[h1(o)])&&!!e.guide(o,Re);t.guide=(o,c)=>{U={q:o,i:0,t:0,l:c??h1(t.level)}},t.guiding=()=>U;let fe=o=>{let c=typeof o=="function"?o(U):o;if(!c)return null;if(typeof c=="string"){let h=document.querySelector(c);if(!h)return null;let m=h.getBoundingClientRect(),A=r.getBoundingClientRect();return m.width?[m.left-A.left+m.width/2,m.top-A.top+m.height/2]:null}return c},K1=(o,c,h)=>{if(o.hidden)return;let m=r.getBoundingClientRect(),A=T("#tray").firstElementChild?.getBoundingClientRect(),v=o.offsetWidth,C=o.offsetHeight,w=t.h||innerHeight,z=t.w||innerWidth,V=z/2;A&&A.width&&z>w&&A.left-m.left>z*.42&&(V=(A.left-m.left)/2),V=Ye(V,v/2+6,z-v/2-6);let d=w<481?6:76;if(e.guideLow&&A&&A.width&&A.top-m.top<w*.35&&A.left-m.left<z*.42)d=A.bottom-m.top+14;else if(e.guideLow){let E=A&&A.width&&A.left-m.left<z*.42?A.top-m.top:w;d=Math.max(d,E-C-(w<481?8:16))}let u=e.guideAt?.(v,C);Array.isArray(u)?(V=Ye(u[0],v/2+6,z-v/2-6),d=u[1]):u!==void 0&&(d=u);let g=E=>E&&E[0]>V-v/2-34&&E[0]<V+v/2+34&&E[1]>d-34&&E[1]<d+C+12;if(u===void 0&&(g(c)||g(h))){let E=Math.max(c[1],h?h[1]:0),P=Math.min(c[1],h?h[1]:1e9);d=E+78+C<w-6?E+78:Math.max(4,P-C-26)}o.style.left=V+"px",o.style.top=d+"px"},G1=o=>{let c=T("#gdt"),h=T("#gdh");if(!U||k!=="play"||!T("#card").hidden){c.hidden||(c.hidden=!0),h.hidden||(h.hidden=!0);return}let m=U.q[U.i];U.t+=o;let A=!1;try{A=U.t>(m.wait||.25)&&m.done(U)}catch{}if(A){U.i++,U.t=0,t.sfx("ding",1+U.i*.06),U.i>=U.q.length&&X1();return}let v=typeof m.say=="function"?m.say():m.say;c.hidden=!v;let C=c.firstChild;v&&C.textContent!==v&&(C.textContent=v),v&&(T("#coach").hidden=!0);let w=null,z=null;try{w=U.t>(m.after||.5)?fe(m.at):null,z=w&&m.to?fe(m.to):null}catch{}if(h.hidden=!w,U.ab=[w,z],K1(c,w,z),w){let V=U.t%1.9/1.9,d=z?Math.min(1,Math.max(0,(V-.2)/.5)):0,u=d*d*(3-2*d),g=z?0:Math.max(0,Math.sin(V*Math.PI*2))*13;h.style.transform=`translate(${(w[0]+(z?(z[0]-w[0])*u:0)).toFixed(1)}px,${(w[1]+(z?(z[1]-w[1])*u:0)+g).toFixed(1)}px)`,h.classList.toggle("dn",z?V>.15&&V<.75:V>.5&&V<.95),h.style.opacity=z&&V>.86?0:1}},ne=null,H=null,ae=0,ee=()=>{if(ne)return ne;ne=[];let o=new Set;for(let c=0;c<(O?O.length:1);c++){let h=null;try{h=e.guide?.(c,1)}catch{}if(!h?.length)continue;let m=h.map(A=>String(A.say)).join("|");o.has(m)||(o.add(m),ne.push({l:c,name:c?e.lessonName?.(c)||O?.[c]?.chapter||O?.[c]?.name||`Level ${c+1}`:"The basics"}))}for(let c of e.learn||[])ne.some(h=>h.l===c.l)||ne.push(c);ne.sort((c,h)=>c.l-h.l);for(let c of ne)ne.some(h=>h!==c&&h.name===c.name)&&O?.[c.l]?.name&&(c.nm=O[c.l].name);for(let c of ne)c.nm&&(c.name=c.nm);return ne},X1=()=>{let o=U?.l;if(U&&((!H||H.l===0||!H.steps)&&((b.gd??={})[U.l]=1),U=null),H){(b.ls??={})[H.l]=1;let c=H;t.saveMeta(),setTimeout(()=>{if(k!=="play"||H!==c)return;let h=ee(),m=u1(),A=h[h.indexOf(c)+1];t.card({title:A?"That\u2019s that one":"You know the lot",html:`<p class="big">${A?"Carry on with this, or have a go at the next one.":"Have a proper go."}</p>`,buttons:[...A?[["Next: "+A.name,()=>(t.teach(A.l),!1),"go"]]:[],m?["Back to my game",()=>(H=null,T("#card").hidden=!0,t.carry(),!1),A?"":"go"]:["Keep playing this",()=>{H=null,t.keep()},A?"":"go"],...h.length>1?[["All the lessons",()=>(t.menu(),e1(),!1)]]:[]]})},700)}else t.saveMeta()},e1=()=>{let o=ee();if(o.length<2)return t.teach(0);let c=R.touch||$,h=(e.controls||[]).map(m=>[m[0],c?m[2]:m[1]]).filter(m=>m[1]).slice(0,4);t.card({title:"Tutorial",html:`<p>${f&&!f.own?"It\u2019s free, and your minute doesn\u2019t run while you learn.":"Do them in any order, as often as you like."}</p><div class="lsn">${o.map((m,A)=>`<button type="button" class="${b.ls?.[m.l]||m.l===0&&b.gd?.[0]?"ok":""}" data-les="${A}"><i>${A+1}</i><b>${K(m.name)}</b></button>`).join("")}</div>`,buttons:[["Back",()=>{T("#cardb").onclick=null}]]}),T("#cardb").onclick=m=>{let A=m.target.closest("[data-les]");A&&(t.sfx("tap"),T("#cardb").onclick=null,t.teach(o[+A.dataset.les].l))}};window.GSTeach=()=>!!U&&k==="play"&&(H?2:1),t.level=0,t.start=(o=t.level,c={})=>{if(!l.get("saw",0)&&!window.kitSkip&&!V1(o)){Ne("go",()=>t.start(o,c));return}if(t.level=O?Ye(o|0,-1,O.length-1):o|0,ae||t.save.put("spot",null),S1(),e.start(t.level,c),t.keep(),U=null,H=null,ae||(p=null),!ae||Re){if(V1(t.level)){let h=e.guide(t.level,Re);h&&t.guide(h)}if(!U&&!Re&&(window.kitGuide??!navigator.webdriver)){let h=e.learnAt?e.at?.():t.level,m=e.learn?.find(A=>A.l===h);m&&!b.gd?.["x"+h]&&t.guide(m.steps(),"x"+h)}}Re=0},t.teach=(o=0)=>{let c=ee().find(m=>m.l===o)||{l:o};Re=c.steps?0:1,l.set("saw",1),T("#card").hidden=!0;let h=JSON.stringify(b);ae=1,o&&(p={l:o,snap:h});try{c.steps&&e.learnAt&&e.learnAt(o),t.start(e.learnAt?0:o)}finally{ae=0}c.steps&&t.guide(c.steps(),"x"+o),H=c,o&&(p={l:o,snap:h})};let r1=()=>{let o=JSON.parse(p.snap),c=M;for(let h in b)c.includes(h)||(h in o?b[h]=o[h]:delete b[h]);t.saveMeta()};t.lessons=ee,t.carry=()=>{p&&r1(),p=null;let o=u1();if(!o)return t.start(a1());t.level=o.l|0,S1();let c=!1;try{c=e.load(o.s)!==!1}catch(h){console.warn(h)}c||(t.save.put("spot",null),e.start(t.level,{}))};let a1=()=>{if(!O)return 0;for(let o=0;o<O.length;o++)if(!b.stars[o])return o;return 0};t.pause=()=>{k==="play"&&(t.keep(),ue(),k="pause",Se("#pause"),T("#oshake").checked=!!b.shake,T("#omusic").checked=!!b.music,T("#pause .btn.go").focus({preventScroll:!0}))},t.end=o=>{if(k!=="play")return;if(I)return H1(o);U=null,!H&&!p&&t.save.put("spot",null),ue(),k="end";let c=Ye(o.stars|0,0,3);o.win&&O&&(b.stars[t.level]=Math.max(b.stars[t.level]||0,c||1)),p&&r1(),t.saveMeta(),p||t.check(o),t.sfx(o.win?"win":"lose");let h=!p&&O&&o.win&&t.level<O.length-1,m=p;setTimeout(()=>{if(k==="end"){T("#say").hidden=!0,Se("#end"),T("#endh").textContent=o.title||(o.win?"Done":"Not this time"),T("#endp").innerHTML=o.text||"",T("#stars").hidden=o.stars==null,T("#stars").innerHTML=[0,1,2].map(A=>`<li class="${(o.got?o.got[A]:A<c)?"on":""}">${Z1}<span>${K(o.names?.[A]||"")}</span></li>`).join("");{let A=T("#hlp");A.hidden=!o.help,o.help&&(A.innerHTML=`<b>${K(o.help)}</b><span>${[["yes","Yes"],["some","A bit"],["no","No"]].map(v=>`<button data-h="${v[0]}">${v[1]}</button>`).join("")}</span><small>Sends one count to Gamey Sims, with no name and nothing you wrote.</small>`,A.onclick=v=>{let C=v.target.dataset?.h;C&&(window.GSHit?.("unlock",`${n}-helped-${C}`),b.helped={...b.helped||{},[C]:(b.helped?.[C]||0)+1},t.saveMeta(),A.innerHTML=`<b>${C==="no"?"Thank you. That tells me what to fix.":"Thank you."}</b>`)})}T("#nxt").hidden=!h,m&&T("#endp").insertAdjacentHTML("beforeend","<br><b>That was practice, so your own game\u2019s just as you left it.</b>"),T("#ag").textContent=m?"Do that again":o.again||"Try again",T("#ag").className="btn"+(h?"":" go"),T("#end").scrollTop=0,T(h?"#nxt":"#ag").focus({preventScroll:!0})}},o.wait??900)},t.check=o=>{Q.forEach((c,h)=>{if(b.done[h])return;let m=!1;try{m=c.if(o||{},b,t)}catch{}m&&(b.done[h]=1,t.saveMeta(),t.say(`Challenge done<small>${K(c.t)}</small>`,2600),t.sfx("coin"))})},t.menu=()=>{I=null,T("#vsb")?.remove(),H||t.keep(),p&&r1(),p=null,H=null,U=null,ue(),k="menu",r.classList.remove("playing"),T("#hud").hidden=!0,T("#coach").hidden=!0,T("#say").hidden=!0,Se("#menu"),_1(),e.demo?.()};function _1(){let o=u1();T("#cont").hidden=!o,T("#gob").textContent=o?O?"Next level":"New game":"Play",T("#own").textContent=f&&!f.own?e.guide?"Free tutorial, then a free minute":"First minute free":"",T("#key")&&(T("#key").hidden=!!f?.own),T("#lvb")&&(T("#lvb").textContent=`Levels, ${R1()} of ${O.length*3} stars`),T("#chb")&&(T("#chb").textContent=`Challenges, ${Q.filter((c,h)=>b.done[h]).length} of ${Q.length}`),r.classList.toggle("mute",!b.sound),o&&O&&(T("#cont").textContent="Carry on, "+(e.spotName?.(o.l)||`level ${(o.l|0)+1}`))}function Ne(o,c){let h=R.touch||$,m=(e.controls||[]).map(A=>[A[0],R.pad&&A[3]?A[3]:h?A[2]:A[1]]).filter(A=>A[1]);T("#howb").innerHTML=`<ol class="hw">${(e.how||[]).map(A=>`<li>${A}</li>`).join("")}</ol><div class="keys">${m.map(A=>`<div><span>${K(A[0])}</span><b>${A[1].split("|").map(v=>`<kbd>${K(v)}</kbd>`).join(" ")}</b></div>`).join("")}</div>`,Ne.then=c,T("#howgo").textContent=o==="go"?"Play":"Back",T("#howsh").hidden=!e.guide||o==="go",Ne.back=k==="pause"?"#pause":"#menu",Se("#how"),T("#howgo").focus({preventScroll:!0})}function t1(){let o="",c=null;O.forEach((h,m)=>{h.chapter&&h.chapter!==c&&(c=h.chapter,o+=`<h3>${K(c)}</h3>`);let A=b.stars[m]||0;o+=`<button data-l="${m}"${w1(m)?"":" disabled"} aria-label="Level ${m+1}, ${A} stars">${`<b>${m+1}</b>`}<span class="stars">${[0,1,2].map(v=>`<i class="${v<A?"on":""}">${Z1}</i>`).join("")}</span></button>`}),T("#kl").innerHTML=o,Se("#levels"),T("#levels").scrollTop=0}function N1(){if(!T("#how").hidden)return ge("howgo");(!T("#levels").hidden||!T("#chal").hidden)&&Se("#menu")}function ge(o,c){switch(ze(),o!=="sound"&&t.sfx("tap"),o){case"go":t.start(a1());break;case"cont":t.carry();break;case"levels":t1();break;case"two":q1();break;case"chal":T("#cul").innerHTML=Q.map((h,m)=>`<li class="${b.done[m]?"ok":""}"><i></i>${K(h.t)}</li>`).join(""),Se("#chal");break;case"how":Ne("see");break;case"tut":e1();break;case"teach":Ne.then=null,t.teach();break;case"howgo":{l.set("saw",1);let h=Ne.then;Ne.then=null,h?(window.kitSkip=1,h()):Se(Ne.back);break}case"cx":Se("#menu");break;case"key":f?.enter?.();break;case"sound":b.sound=b.sound?0:1,re&&(re.gain.value=b.sound?2.4:0),t.saveMeta(),r.classList.toggle("mute",!b.sound);break;case"pause":t.pause();break;case"resume":if(k!=="pause")break;Se(null),k="play",j=performance.now(),he=0;break;case"restart":case"again":I?Ee(I.i):p?t.teach(p.l):t.start(t.level);break;case"next":t.start(t.level+1);break;case"menu":t.menu();break;case"reload":location.reload();break;default:o?.startsWith("own")&&e.menu[+o.slice(3)].go(t)}}t.act=ge,T("#stage").addEventListener("click",o=>{let c=o.target.closest("[data-a]");if(c){c.closest(".tl")&&c.blur(),ge(c.dataset.a,c);return}let h=o.target.closest("#levels [data-l]");h&&!h.disabled&&(t.sfx("tap"),t.start(+h.dataset.l))});for(let[o,c]of[["#oshake","shake"],["#omusic","music"]])T(o).onchange=h=>{b[c]=h.target.checked?1:0,t.saveMeta()};addEventListener("blur",ue),document.addEventListener("visibilitychange",()=>{document.hidden?(k==="play"&&!je&&t.pause(),D?.suspend?.().catch(()=>{})):D?.resume?.().catch(()=>{})}),addEventListener("pagehide",()=>t.keep());let I=null,c1=o=>K(I.n[o]),p1=o=>`${Math.floor(o/60)}:${String(Math.floor(o%60)).padStart(2,"0")}`,J1=o=>`<span class="v3">${[0,1,2].map(c=>`<i class="${c<o?"on":""}">${Z1}</i>`).join("")}</span>`,x1=()=>{let o=T("#vsb");if(!I)return o?.remove();o||(o=I1("div"),o.id="vsb",o.innerHTML="<b></b><span></span><em></em>",T("#stage").append(o));let c=o.children[0],h=o.children[1],m=o.children[2],A=p1(I.res[I.i].t),v=I.cd>0?String(Math.ceil(I.cd)):I.go>0?"Go!":"";c.textContent!==I.n[I.i]&&(c.textContent=I.n[I.i]),h.textContent!==A&&(h.textContent=A),m.textContent!==v&&(m.textContent=v,v&&t.sfx("ding",v==="Go!"?1.5:1)),o.dataset.i=I.i};function n1(o){return I?(I.cd>0?(I.cd-=o,I.cd<=0&&(I.go=.8)):I.go>0&&(I.go-=o),x1(),I.cd>0):!1}function Ee(o){I.i=o,I.cd=3,I.go=0;let c=I,h=window.kitNoAsk;p&&r1();let m=JSON.stringify(b);T("#card").hidden=!0,ae=1,window.kitNoAsk=1,window.kitSkip=1;try{t.start(c.l)}finally{ae=0,window.kitNoAsk=h}H=null,U=null,p={l:c.l,snap:m},I=c,c.sk&&(je={s:c.sk[o],seed:(c.seed||1)*7+o}),x1()}function H1(o){ue(),k="end";let c=I.res[I.i],h=I;c.s=o.win?Ye(o.stars??1,0,3):0,c.win=!!o.win,o.win||(c.f=1),r1(),p=null,t.sfx(o.win?"win":"lose"),setTimeout(()=>{if(k!=="end"||I!==h)return;T("#say").hidden=!0,Se(null),T("#hud").hidden=!0,T("#vsb")?.remove();let m=w=>`<p class="v2" data-i="${w}"><b>${c1(w)}</b>${J1(h.res[w].s)}<span>${h.res[w].win?h.res[w].t<60?h.res[w].t.toFixed(1)+" s":p1(h.res[w].t):"didn\u2019t finish"}</span></p>`;if(h.i===0)return t.card({title:`${h.n[1]}, it\u2019s your go`,html:`${m(0)}<p class="big">Same one again. Beat that.</p>`,buttons:[["Ready",()=>(Ee(1),!1),"go"],["Stop here",()=>{t.menu()}]]});let[A,v]=h.res,C=A.s!==v.s?A.s>v.s?0:1:!A.win||Math.abs(A.t-v.t)<.05?-1:A.t<v.t?0:1;C>=0&&h.w[C]++,h.done=1,h.last=C,t.card({title:C<0?"It\u2019s a draw":`${h.n[C]} ${h.n[C]==="You"?"win":"wins"}!`,html:`${m(0)}${m(1)}<p class="sm">${C<0?"Neither of you gets that one.":A.s===v.s?"Same stars, so it\u2019s down to the clock.":"More stars wins it."}${h.w[0]+h.w[1]>1?` That\u2019s ${h.w[0]} to ${h.w[1]}.`:""}</p>`,buttons:[["Another one",()=>{let w=[h.n[1],h.n[0]];return t.versus({...h,n:w,w:[h.w[1],h.w[0]],sk:h.sk&&[h.sk[1],h.sk[0]],l:h.pick?W1(h.l):h.l}),!1},"go"],["Menu",()=>{t.menu()}]]})},o.wait??900)}let W1=o=>{let c=O.map((h,m)=>m).filter(h=>w1(h)&&h!==o);return c.length?c[Math.random()*c.length|0]:o??0};t.versus=o=>(I={n:(o.n||["Player one","Player two"]).map(c=>String(c).slice(0,14)||"Player"),l:Ye(o.l|0,0,O.length-1),pick:o.pick,w:o.w||[0,0],sk:o.sk,seed:o.seed,i:0,res:[{t:0,s:0},{t:0,s:0}]},Ee(0),I);function q1(){let o=b.vs||["Player one","Player two"],c=O.map((h,m)=>w1(m)?`<option value="${m}">${m+1}${h.name?". "+K(h.name):""}</option>`:"").join("");t.card({title:"Two players",html:`<p>You both play the same one, on the same screen. More stars wins, and if it\u2019s level, it\u2019s whoever was quicker.</p><div class="vsf"><label>First<input id="va" maxlength="14" value="${K(o[0])}"></label><label>Second<input id="vz" maxlength="14" value="${K(o[1])}"></label><label>Which one<select id="vl"><option value="-1">Surprise us</option>${c}</select></label></div>`,buttons:[["Start",()=>{let h=T("#va").value.trim()||"Player one",m=T("#vz").value.trim()||"Player two",A=+T("#vl").value;return b.vs=[h,m],t.saveMeta(),t.versus({n:[h,m],l:A<0?W1():A,pick:A<0}),!1},"go"],["Back",null]]})}return t.boot=async()=>{if(!f?.blocked){try{await Promise.race([Promise.all([document.fonts.load("900 40px Londrina"),document.fonts.load("400 16px Rubik"),document.fonts.load("600 16px Rubik"),...W==="gloss"?[600,700,800].map(o=>document.fonts.load(o+" 16px Poppins")):[]]),new Promise(o=>setTimeout(o,3e3))])}catch{}t.size(),new ResizeObserver(t.size).observe(T("#stage")),await e.init?.(t),f&&f.game({slug:n,name:e.name,pillTop:e.pillTop||66,live:()=>k==="play"&&!t.cardOpen(),wait:e.wait,nice:()=>e.nice?e.nice():!0,safe:()=>!0,status:()=>({now:e.status?.()||"",saved:1}),onHold:t.keep,onUnlock(){j=performance.now(),_1()}}),T("#gdt button").onclick=()=>{U&&X1()},T("#load")?.remove(),t.menu(),requestAnimationFrame(k1),window.game={K:t,cfg:e,get mode(){return k},set robot(o){je=o},get robot(){return je},tick(o=1){window.kitDT&&(o*=Math.round(1/60/we));for(let c=0;c<o&&k==="play"&&T("#card").hidden;c++)M1();return k},get spot(){return u1()},get vs(){return I}}}},t}setInterval(()=>{let e=document.getElementById("flq");if(!e)return;let n=e.hidden?null:e.getBoundingClientRect(),a=!!n&&n.width>1&&n.top<160,f=document.body;f.classList.toggle("flp",a),a&&(f.style.setProperty("--gpr",Math.round(innerWidth-n.right+8)+"px"),f.style.setProperty("--gpt",Math.round(n.bottom-13)+"px"))},300);var{PI:xa,min:ea,max:B1,round:ua}=Math,ye=e=>[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)),ve=(e,n=1)=>`rgba(${e.map(a=>ua(ea(255,B1(0,a))))},${n})`,Q1=(e,n,a)=>(e=typeof e=="string"?ye(e):e,n=typeof n=="string"?ye(n):n,e.map((f,r)=>f+(n[r]-f)*a)),L=(e,n)=>ve(n>0?Q1(e,"#ffffff",n):Q1(e,"#02041a",-n)),Ue=[[0,"#0a1030"],[.12,"#2a3558"],[.3,"#6f7ea6"],[.5,"#aebbd8"],[.66,"#dfe8fb"],[.8,"#ffffff"],[1,"#ffffff"]],Ke=[[0,"#3a1c05"],[.15,"#7a4710"],[.35,"#c98a22"],[.55,"#f0bf4e"],[.75,"#ffe9a6"],[1,"#fffbe6"]];var wa=(e,n)=>{for(let a=1;a<e.length;a++)if(n<=e[a][0]){let f=e[a-1],r=e[a];return ve(Q1(f[1],r[1],(n-f[0])/(r[0]-f[0]||1)))}return e[e.length-1][1]},Pe=e=>[[0,L(e,-.75)],[.2,L(e,-.35)],[.45,ve(ye(e))],[.72,L(e,.35)],[1,L(e,.92)]].map(([n,a])=>[n,"#"+a.match(/\d+/g).slice(0,3).map(f=>(+f).toString(16).padStart(2,"0")).join("")]);function Sa(e,n,a,f,r,t=.5){e.save(),e.shadowColor=`rgba(3,2,30,${t})`,e.shadowBlur=r,e.shadowOffsetX=a,e.shadowOffsetY=f,n(),e.restore()}function Z(e,n,a,f=Ue,r=0){r=r||B1(5,ea(12,ua(a*.8))),e.save(),e.lineJoin=e.lineCap="round";for(let t=0;t<r;t++){let l=t/(r-1);e.save(),e.translate(-a*.17*l,-a*.17*l),e.lineWidth=B1(.6,a*(1-l*.9)),e.strokeStyle=wa(f,l),n(e),e.stroke(),e.restore()}e.restore()}function F(e,n,a,f,r,t={}){if(t.shadow!==0){let i=e.createRadialGradient(n+f*.35,a+f*.5,f*.3,n+f*.35,a+f*.5,f*1.25);i.addColorStop(0,"rgba(2,2,28,.6)"),i.addColorStop(1,"rgba(2,2,28,0)"),e.fillStyle=i,e.beginPath(),e.arc(n+f*.35,a+f*.5,f*1.25,0,7),e.fill()}let l=e.createRadialGradient(n-f*.35,a-f*.4,f*.05,n-f*.05,a-f*.05,f*1.12);l.addColorStop(0,L(r,.55)),l.addColorStop(.25,L(r,.18)),l.addColorStop(.6,ve(ye(r))),l.addColorStop(.88,L(r,-.45)),l.addColorStop(1,L(r,-.7)),e.fillStyle=l,e.beginPath(),e.arc(n,a,f,0,7),e.fill(),e.save(),e.beginPath(),e.arc(n,a,f,0,7),e.clip(),l=e.createRadialGradient(n+f*.45,a+f*.6,0,n+f*.45,a+f*.6,f*.6),l.addColorStop(0,"rgba(190,215,255,.4)"),l.addColorStop(1,"rgba(190,215,255,0)"),e.fillStyle=l,e.fillRect(n-f,a-f,f*2,f*2),e.restore(),e.save(),e.translate(n-f*.33,a-f*.42),e.rotate(-.7),l=e.createRadialGradient(0,0,0,0,0,f*.38),l.addColorStop(0,"rgba(255,255,255,.98)"),l.addColorStop(.45,"rgba(255,255,255,.75)"),l.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=l,e.scale(1,.62),e.beginPath(),e.arc(0,0,f*.38,0,7),e.fill(),e.restore()}function Ce(e,n,a,f,r,t,l={}){let i=ea(f,r),s=i*(l.r??.2),S=l.deep??i*.09,b=r-S,p=(W,$,G,O,Q)=>{e.beginPath(),e.roundRect(W,$,G,O,Q)};l.shadow&&(e.fillStyle="rgba(2,2,28,.4)",p(n+i*.05,a+i*.1,f,r,s),e.fill()),e.fillStyle=L(t,-.62),p(n,a,f,r,s),e.fill();let M=e.createLinearGradient(n,a,n+f*.25,a+b);M.addColorStop(0,L(t,.3)),M.addColorStop(.45,ve(ye(t))),M.addColorStop(1,L(t,-.28)),e.fillStyle=M,p(n,a,f,b,s),e.fill(),e.save(),p(n,a,f,b,s),e.clip(),M=e.createLinearGradient(n,a,n,a+b*.55),M.addColorStop(0,"rgba(255,255,255,.55)"),M.addColorStop(.5,"rgba(255,255,255,.18)"),M.addColorStop(1,"rgba(255,255,255,.03)"),e.fillStyle=M,e.beginPath(),e.ellipse(n+f*.42,a-b*.05,f*.78,b*.5,0,0,7),e.fill(),e.lineWidth=B1(1,i*.045),e.strokeStyle="rgba(255,255,255,.5)",p(n+e.lineWidth*.4,a+e.lineWidth*.4,f-e.lineWidth*.8,b*1.4,s),e.stroke(),e.restore()}function ha(e,n,a,f,r,t=0){e.save(),e.translate(n,a),t&&e.rotate(t);let l=(i,s,S,b)=>{let p=e.createLinearGradient(-i/2,0,i/2,0);for(let[M,W]of[[0,"#4a2606"],[.12,"#b87a1c"],[.26,"#ffeeb0"],[.4,"#e0a63a"],[.7,"#9a6212"],[.9,"#d79a34"],[1,"#4a2606"]])p.addColorStop(M,W);e.fillStyle=p,e.beginPath(),e.roundRect(-i/2,s,i,S,b),e.fill()};Sa(e,()=>l(f*1.14,-r/2,r*.26,r*.13),f*.05,r*.15,r*.4),l(f*.94,-r*.27,r*.54,r*.05),l(f*1.14,-r/2,r*.26,r*.13),l(f*1.14,r*.24,r*.26,r*.13),e.restore()}function pa(e,n,a,f,r,t,l={}){let i=l.r??t*1.6,s=b=>p=>{p.beginPath(),p.roundRect(n-t/2+b,a-t/2+b,f+t-b*2,r+t-b*2,i)};e.save(),Sa(e,()=>{e.fillStyle="#050a22",s(-t*.4)(e),e.fill()},t*1.1,t*1.6,t*3.2,.65),e.restore();let S=e.createLinearGradient(n,a,n+f*.4,a+r);S.addColorStop(0,l.a||"#0a1230"),S.addColorStop(1,l.b||"#10204a"),e.fillStyle=S,s(0)(e),e.fill(),l.open||Z(e,s(0),t,Ue)}var{PI:Ra,min:aa,max:g1,floor:ta,round:ja,abs:O1,sin:Na,cos:Ia}=Math,ga="#0c1536";var ma=(e,n,a,f)=>{for(let r=0;r<8;r++){let t=r*Ra/4;Z(e,l=>{l.beginPath(),l.moveTo(n,a),l.lineTo(n+Ia(t)*f*.98,a+Na(t)*f*.98)},f*.2,Ue,5)}F(e,n,a,f*.7,"#3a4466",{shadow:0}),F(e,n+f*.08,a+f*.1,f*.24,"#ff2030",{shadow:0})},Oa=(e,n,a,f)=>{let r=e.createRadialGradient(n-f*.2,a-f*.25,f*.1,n,a,f);r.addColorStop(0,"#050a1e"),r.addColorStop(1,"#1c2a5c"),e.fillStyle=r,e.beginPath(),e.arc(n,a,f,0,7),e.fill(),Z(e,t=>{t.beginPath(),t.arc(n,a,f*.86,0,7)},f*.24,Ke,7)},za={0:"#1fa7e8",1:"#1fa7e8",5:"#3d4a78",9:"#8f5cf0"},Da=["#ff3b4e","#ffc21f","#22c56a","#2f7dff","#ff7a1f","#a64dff","#e84fa8","#23cfe0","#e9eefc","#8a5a3a"],z1={Bridges:{scene:"sea",wall:["#2a1a6a","#140c40"],hue:["#46c8ff","#1478e0"],tint:{0:ga,1:"#dfe8fb",2:"#ffffff",3:"#5b6a9a",4:"#ffc93f",5:"#26345f",6:"#ffc93f",7:"#26345f",8:"#ff4a5a",9:"#8f5cf0"},rect(e,n,a,f,r,t,l){if(t===0||t===5||f>l.t*3&&r>l.t*3||aa(f,r)<3)return;let i=f>r,s=aa(f,r),S=s*0;return Z(e,b=>{b.beginPath(),i?(b.moveTo(n+S,a+s/2),b.lineTo(n+f-S,a+s/2)):(b.moveTo(n+s/2,a+S),b.lineTo(n+s/2,a+r-S))},s*1.1,t===8?Pe("#ff3b4e"):t===6||t===4?Pe("#ffb81f"):Ke,7),1},circ(e,n,a,f,r,t,l){if(l.o===void 0||l.o!==n*9973+a)return l.o=n*9973+a,l.f=r,l.R=f,1;l.o=void 0;let i=l.R,s=l.f;return F(e,n,a,i*.86,s===8?"#ff3b4e":s===4?"#ffb81f":s===2?"#9fe8ff":za[r]||"#1fa7e8",{shadow:0}),Z(e,S=>{S.beginPath(),S.arc(n,a,i*.87,0,7)},i*.24,Ue,8),1},text(e,n,a,f,r,t,l){return l.num(e,n,a,f*.86,t,"#fff","#06205acc"),1}},Tracks:{scene:"rail",wall:["#0f4a4a","#06262c"],hue:["#ffd24a","#e88a10"],tint:{0:"#0c2330",1:"#17404c",2:"#28586a",3:"#ffffff",4:"#ff4a5a",5:"#e6eeff",6:"#aebbd8",7:"#d99a2e",8:"#ffc93f",9:"#33505c",10:"#ff4a5a",11:"#ffffff"},line(e,n,a,f,r,t,l,i){if(l!==5&&l!==6&&l!==7)return;let s=g1(t,i.k*2.6);e.lineCap=Math.hypot(f-n,r-a)>s*4?"butt":"square";for(let[S,b,p]of l===7?[["#5a2c06",1,0],["#d99a2e",.72,-.06],["#ffe9a6",.24,-.2]]:[["#2a3558",1.15,0],["#aebbd8",.85,0],["#ffffff",.36,-.16]])e.strokeStyle=S,e.lineWidth=s*b,e.beginPath(),e.moveTo(n+s*p,a+s*p),e.lineTo(f+s*p,r+s*p),e.stroke();return 1},text(e,n,a,f,r,t,l){return l.num(e,n,a,f*.9,t,r===10||r===4?"#ff6b78":/[AB]/.test(t)?"#ffd24a":"#eaf4ff","#04161e"),1}},Untangle:{scene:"candy",wall:["#5a1650","#2a0a30"],hue:["#ff7ac0","#d82f8a"],tint:{0:"#1a0c2c",1:"#1a0c2c",2:"#e9efff",7:"#3a1c50",8:"#2a1440"},line(e,n,a,f,r,t,l,i){return e.save(),e.globalAlpha=.35,e.strokeStyle="#04021a",e.lineWidth=i.k*5,e.lineCap="round",e.beginPath(),e.moveTo(n+i.k*3,a+i.k*5),e.lineTo(f+i.k*3,r+i.k*5),e.stroke(),e.restore(),Z(e,s=>{s.beginPath(),s.moveTo(n,a),s.lineTo(f,r)},i.k*4.6,Pe("#4fd6ff"),5),1},circ(e,n,a,f,r,t,l){return F(e,n,a,g1(f*1.5,l.k*12),r===5?"#ffc21f":r===6?"#a64dff":"#ff2f86"),1}},Flood:{scene:"paint",wall:["#1b3a8a","#0a1744"],hue:["#ffcf4a","#f08a10"],tint:{0:ga,1:"#040818",12:"#aebbd8",13:"#1a2550"},rect(e,n,a,f,r,t,l){if(t>=2&&t<=11&&O1(f-r)<2&&f>l.t*.7){let i=g1(1,f*.02);e.fillStyle="#050a20",e.fillRect(n,a,f,r),Ce(e,n+i,a+i,f-i*2,r-i*2,Da[t-2],{r:.18});let s=t-2,S=n+f/2,b=a+r*.48,p=f*.13;return e.fillStyle="rgba(255,255,255,.55)",e.beginPath(),s===0?e.arc(S,b,p,0,7):s===1?e.rect(S-p,b-p,p*2,p*2):s===2?(e.moveTo(S,b-p*1.2),e.lineTo(S+p*1.2,b+p),e.lineTo(S-p*1.2,b+p)):s===3?(e.moveTo(S,b-p*1.4),e.lineTo(S+p*1.4,b),e.lineTo(S,b+p*1.4),e.lineTo(S-p*1.4,b)):(s===4||e.rect(S-p*.4,b-p*1.3,p*.8,p*2.6),e.rect(S-p*1.3,b-p*.4,p*2.6,p*.8)),e.fill(),1}if(t===1&&aa(f,r)<l.t*.2)return 1},circ(e,n,a,f){return F(e,n,a,f*1.1,"#ffffff",{shadow:0}),1},poly(){return 1}},Mines:{scene:"meadow",wall:["#0f5a3a","#05281e"],hue:["#7df08a","#1fa84f"],tint:{0:"#0b2a22",1:"#0d2f28",2:"#5cb8ff",3:"#5ce68a",4:"#ff6b78",5:"#c08cff",6:"#ffa04a",7:"#4fe0e0",8:"#ffffff",9:"#b9c6d8",11:"#7a1420",16:"#ffffff",17:"#1b4a3e",18:"#7a1420"},poly(e,n,a,f,r,t){if(a===5||a===3&&(f===17||f===16))return 1;if(a===6)return Z(e,l=>{l.beginPath(),l.moveTo(n[0],n[1]-t.t*.1),l.lineTo(n[0],n[3])},t.t*.09,Ue,5),1;if(a===3&&f===13){e.fillStyle="rgba(2,20,10,.4)",e.beginPath(),e.moveTo(n[0]+t.t*.05,n[1]+t.t*.05),e.lineTo(n[4]+t.t*.05,n[5]+t.t*.05),e.lineTo(n[2]+t.t*.05,n[3]+t.t*.05),e.fill();let l=e.createLinearGradient(n[4],n[1],n[0],n[3]);return l.addColorStop(0,"#ff9aa4"),l.addColorStop(.4,"#ff2f45"),l.addColorStop(1,"#a00c20"),e.fillStyle=l,e.beginPath(),e.moveTo(n[0],n[1]),e.lineTo(n[4],n[5]),e.lineTo(n[2],n[3]),e.fill(),1}},rect(e,n,a,f,r,t,l){let i=l.t,s=ta(i/10);if(t!==1&&O1(f-(i-2*s))<1&&O1(r-f)<1){let S=n-s,b=a-s;return e.fillStyle="#0b2a22",e.fillRect(S,b,i,i),Ce(e,S+1,b+1,i-2,i-2,t===0?"#27b45a":"#8df0a0",{r:.2}),1}if(t===10||t===16)return 1},line(e,n,a,f,r,t,l,i){return e.fillStyle="#1c5044",e.fillRect(n,a,g1(1,f-n),g1(1,r-a)),1},circ(e,n,a,f,r){if(r===10)return ma(e,n,a,f*1.15),1},text(e,n,a,f,r,t,l){return l.num(e,n,a,f*.8,t,null,"#04140f"),1}},Inertia:{scene:"ice",wall:["#0c5f86","#052a4a"],hue:["#6fe0ff","#1a94d8"],tint:{0:"#0b2444",1:"#1f4a78",2:"#8fe0ff",5:"#ff4a5a",9:"#ffc93f"},poly(e,n,a,f,r,t){if(a===3)return 1;if(f===7){let l=n[0],i=n[3],s=(n[5]-n[1])/2*1.06,S=[[0,-1],[.62,-.42],[.88,0],[0,1],[-.88,0],[-.62,-.42]],b=G=>[l+S[G][0]*s,i+S[G][1]*s],p=(G,O)=>{e.fillStyle=O,e.beginPath(),G.forEach((Q,_)=>e[_?"lineTo":"moveTo"](...Q)),e.closePath(),e.fill()},M=[l,i+s*.02],W=[l-s*.3,i-s*.05],$=[l+s*.3,i-s*.05];return e.save(),e.shadowColor="#ff2f8699",e.shadowBlur=s*.7,p([b(0),b(1),b(2),b(3),b(4),b(5)],"#e01e70"),e.restore(),p([b(0),b(5),W],"#ffd0e4"),p([b(0),W,$],"#ff9cc6"),p([b(0),$,b(1)],"#ff6aa8"),p([b(5),b(4),W],"#ff86b8"),p([b(1),b(2),$],"#d81a68"),p([b(4),W,b(3)],"#ff4f98"),p([W,$,b(3)],"#f22a7e"),p([$,b(2),b(3)],"#a80c48"),e.fillStyle="#fff",e.beginPath(),e.ellipse(l-s*.3,i-s*.45,s*.14,s*.07,-.8,0,7),e.fill(),1}},rect(e,n,a,f,r,t,l){let i=l.t,s=ta(i/10);if(t===8&&f>i*.6)return Ce(e,n-s+1,a-s+1,i-3,i-3,"#3ba4e0",{r:.18}),1;if(t===6||t===2&&f<i*.4||l.ring&&t===0&&(f<i*.4||r<i*.4))return 1},circ(e,n,a,f,r,t,l){if(r===6)return ma(e,n,a,f*1.1),1;if(r===-1)return l.ring=1,Oa(e,n,a,f*.98),1;if(r===4)return F(e,n,a,f*1.12,"#ff9a1f"),1}},Twiddle:{scene:"works",wall:["#6a2a14","#30100c"],hue:["#ffc93f","#e8740f"],tint:{0:"#2a1216",1:"#ffffff",2:"#ffd9a0",3:"#c9782a",4:"#3a1a14",5:"#ffcf7a",6:"#ffffff",7:"#ffe14d"},poly(e,n,a,f,r,t){if(a===5)return 1;if(a===3&&(t.n=(t.n||0)+1)<5)return(r===6||r===7)&&(t.cur=1),1;if(a===4){let l=(n[0]+n[4])/2,i=(n[1]+n[5])/2,s=Math.hypot(n[6]-n[0],n[7]-n[1])*1.06,S=Math.atan2(n[7]-n[1],n[6]-n[0]);return e.save(),e.translate(l,i),e.rotate(S),Ce(e,-s/2,-s/2,s,s,"#f08a1c",{r:.16}),e.restore(),1}return e.fillStyle="rgba(120,40,0,.45)",e.beginPath(),e.moveTo(n[0],n[1]),e.lineTo(n[2],n[3]),e.lineTo(n[4],n[5]),e.fill(),1},rect(e,n,a,f,r,t,l){let i=l.t,s=ta(i/20);if(O1(f-(i-2*s))<1&&O1(r-f)<1){let S=n-s,b=a-s;return e.fillStyle="#2a1216",e.fillRect(S,b,i,i),Ce(e,S+i*.02,b+i*.02,i*.96,i*.96,l.cur?"#ffc93f":t===0?"#f08a1c":"#ffd98a",{r:.16}),l.cur=0,1}},text(e,n,a,f,r,t,l){return l.n=0,l.num(e,n,a-l.t*.02,f*1.25,t,"#fff","#7a2c00cc"),1}},Tents:{scene:"camp",wall:["#2f4f14","#142a0c"],hue:["#b6f05a","#5aa81a"],tint:{0:"#10230f",1:"#2c4a24",2:"#1c3a1a",6:"#ff4a5a",7:"#fff"},rect(e,n,a,f,r,t,l){if(t===3||t===8)return Z(e,i=>{i.beginPath(),i.moveTo(n+f/2,a+r*.4),i.lineTo(n+f/2,a+r*.95)},g1(f*1.4,4),Ke,6),1},circ(e,n,a,f,r,t,l){if(r!==4&&r!==6)return;let i=l.t;if(f<i*.2)return 1;let s=r===6?"#e8323c":"#2fb84a";return F(e,n-i*.14,a+i*.02,i*.2,s,{shadow:0}),F(e,n+i*.15,a+i*.03,i*.19,s,{shadow:0}),F(e,n,a-i*.12,i*.25,s,{shadow:0}),1},poly(e,n,a,f,r,t){if(a===3&&(f===5||f===6)){let[l,i,s,,,S]=n,b=(l+s)/2,p=s-l,M=i-S,W=f===6?["#ffb0b8","#ff3b4e","#8a0c1c"]:["#ffe9a0","#ff9a1f","#b04a06"];e.fillStyle="rgba(2,10,2,.5)",e.beginPath(),e.ellipse(b+p*.08,i+M*.02,p*.66,M*.14,0,0,7),e.fill();let $=e.createLinearGradient(l,0,s,0);return $.addColorStop(0,W[1]),$.addColorStop(.28,W[0]),$.addColorStop(.45,W[1]),$.addColorStop(1,W[2]),e.fillStyle=$,e.beginPath(),e.moveTo(b,S-M*.05),e.lineTo(s+p*.06,i),e.quadraticCurveTo(b,i+M*.16,l-p*.06,i),e.closePath(),e.fill(),e.fillStyle="#1a0a14",e.beginPath(),e.moveTo(b,S+M*.42),e.lineTo(b+p*.16,i+M*.05),e.lineTo(b-p*.16,i+M*.05),e.fill(),F(e,b,S-M*.05,p*.07,"#ffd24a",{shadow:0}),1}},text(e,n,a,f,r,t,l){return l.num(e,n,a,f*.95,t,r===6?"#ff6b78":"#f2ffe0","#0a1a08"),1}}};function Aa(e,n,a){let f=z1[e];if(!f)return n;let r={num(l,i,s,S,b,p,M){l.font=`700 ${S}px Poppins,Rubik,sans-serif`,l.textAlign=["left","center","right"][r.al&3],l.textBaseline=r.al&256?"middle":"alphabetic",l.lineJoin="round",l.strokeStyle=M,l.lineWidth=S*.14;let W=s+S*(r.al&256?.07:0);l.strokeText(b,i,W),l.fillStyle=p||r.col,l.fillText(b,i,W)}},t=(l,i)=>(...s)=>{let S=a();if(r.k=S.k,r.t=S.t,l==="text"){r.col=S.C(s[5]);let[b,p,,M,W,$,G]=s;if(r.al=W,f.text&&f.text(S.x,b,p,M,$,G,r))return}else if(f[l]&&f[l](S.x,...s,r))return;i(...s)};return{...n,rect:t("rect",n.rect),circ:t("circ",n.circ),poly:t("poly",n.poly),line:t("line",n.line),text:t("text",n.text)}}var{PI:_e,sin:X,cos:xe,min:Xe,max:da,abs:la}=Math,te=(e,n,a,f,r,t)=>{let l=e.createLinearGradient(n,a,f,r);return t.forEach(([i,s])=>l.addColorStop(i,s)),l},ya=(e,n,a,f,r)=>{let t=e.createRadialGradient(n,a,0,n,a,f);return r.forEach(([l,i])=>t.addColorStop(l,i)),t},Ve=(e,n,a,f)=>{e.fillStyle=te(e,0,0,0,a,f),e.fillRect(0,0,n,a)},f1=(e,n,a,f,r)=>{e.fillStyle=ya(e,n,a,f,[[0,r],[1,r.replace(/[\d.]+\)$/,"0)")]]),e.fillRect(n-f,a-f,f*2,f*2)},D1=(e,n,a,f,r)=>{for(let t=0;t<f;t++){let l=.5+r()*1.5,i=r()*n,s=r()*a;e.fillStyle=`rgba(235,240,255,${.25+r()*.65})`,e.beginPath(),e.arc(i,s,l,0,7),e.fill(),l>1.7&&f1(e,i,s,9,"rgba(200,215,255,.45)")}},se=(e,n,a,f,r,t,l,i,s,S=.35)=>{let b=()=>{e.beginPath(),e.moveTo(-20,a+20);for(let p=-20;p<=n+20;p+=12)e.lineTo(p,f+X(p*t+l)*r+X(p*t*2.3+l*1.7)*r*.35);e.lineTo(n+20,a+20),e.closePath()};e.fillStyle=te(e,0,f-r*1.4,0,Xe(a,f+a*.42),[[0,i],[1,s]]),b(),e.fill(),e.save(),b(),e.clip();for(let[p,M]of[[26,.07],[13,.12],[4,S]])e.lineWidth=p,e.strokeStyle=`rgba(255,255,255,${M})`,b(),e.stroke();e.restore()},Fa=(e,n,a,f,r)=>n+X(e*f+r)*a+X(e*f*2.3+r*1.7)*a*.35,na=(e,n,a,f,r="#ffe9b8")=>{f1(e,n,a,f*4.2,"rgba(255,240,205,.32)"),F(e,n,a,f,r,{shadow:0}),e.fillStyle="rgba(120,90,60,.13)";for(let[t,l,i]of[[.2,-.1,.2],[-.3,.35,.14],[.35,.4,.1]])e.beginPath(),e.arc(n+t*f,a+l*f,i*f,0,7),e.fill()},Ge=(e,n,a,f,r="#ffffff",t=1)=>{e.save(),e.globalAlpha=t;for(let[l,i,s]of[[-.95,.12,.36],[-.45,-.12,.52],[.15,-.26,.62],[.75,-.02,.46],[1.15,.16,.3],[.1,.12,.5]]){let S=n+l*f,b=a+i*f,p=s*f;e.fillStyle=e.createRadialGradient(S-p*.35,b-p*.45,p*.1,S,b,p);let M=e.fillStyle;M.addColorStop(0,"#ffffff"),M.addColorStop(.55,r),M.addColorStop(1,L(r,-.22)),e.beginPath(),e.arc(S,b,p,0,7),e.fill()}e.restore()},j1=(e,n,a,f,r)=>{Z(e,t=>{t.beginPath(),t.moveTo(n,a),t.lineTo(n,a-f*.3)},f*.09,Ke,5);for(let t=0;t<4;t++){let l=f*(.36-.07*t),i=a-f*(.16+.2*t),s=f*.34;e.fillStyle=te(e,n-l,0,n+l,0,[[0,L(r,-.15)],[.32,L(r,.42)],[.5,ve(ye(r))],[1,L(r,-.62)]]),e.beginPath(),e.moveTo(n,i-s),e.quadraticCurveTo(n+l*.35,i-s*.35,n+l,i),e.quadraticCurveTo(n,i+s*.24,n-l,i),e.quadraticCurveTo(n-l*.35,i-s*.35,n,i-s),e.fill()}},Ea=(e,n,a,f,r=1)=>{Z(e,i=>{i.beginPath(),i.moveTo(n,a),i.quadraticCurveTo(n+r*f*.05,a-f*.5,n+r*f*.28,a-f*.92)},f*.085,Pe("#a8662c"),6);let t=n+r*f*.28,l=a-f*.92;for(let i=0;i<7;i++){let s=-_e*.98+i*_e*.32,S=f*(.46+.06*(i%2)),b=t+xe(s)*S,p=l+X(s)*S*.62+f*.2;e.fillStyle=te(e,t,l-f*.3,t,l+f*.3,[[0,"#8af08a"],[.4,"#1fa64f"],[1,"#0a4a2c"]]),e.beginPath(),e.moveTo(t,l),e.quadraticCurveTo((t+b)/2,(l+p)/2-f*.27,b,p),e.quadraticCurveTo((t+b)/2,(l+p)/2-f*.1,t,l),e.fill()}F(e,t-f*.03,l+f*.05,f*.055,"#8a4a1c",{shadow:0}),F(e,t+f*.06,l+f*.06,f*.05,"#8a4a1c",{shadow:0})},Y1=(e,n,a,f,r)=>{let t=[[-.9,0],[-.62,-.52],[-.3,-.42],[-.05,-1],[.28,-.62],[.52,-.7],[.9,0]].map(([l,i])=>[n+l*f+(r()-.5)*f*.1,a+i*f*(.9+r()*.25)]);e.fillStyle=te(e,n-f*.5,a-f,n+f*.7,a,[[0,"#ffffff"],[.35,"#bdeaff"],[1,"#2f7fc0"]]),e.beginPath(),t.forEach((l,i)=>e[i?"lineTo":"moveTo"](...l)),e.closePath(),e.fill(),e.fillStyle="rgba(20,90,160,.36)",e.beginPath(),e.moveTo(...t[3]),e.lineTo(...t[4]),e.lineTo(...t[5]),e.lineTo(...t[6]),e.lineTo(n+f*.12,a),e.closePath(),e.fill(),e.strokeStyle="rgba(255,255,255,.85)",e.lineWidth=da(1.5,f*.02),e.beginPath(),t.slice(1,4).forEach((l,i)=>e[i?"lineTo":"moveTo"](...l)),e.stroke()},m1=(e,n,a,f,r,t=Ke,l="#c98a22")=>{e.save(),e.shadowColor="rgba(10,2,10,.6)",e.shadowBlur=f*.2,e.shadowOffsetX=f*.12,e.shadowOffsetY=f*.18,e.fillStyle=ya(e,n-f*.4,a-f*.5,f*2,[[0,L(l,.6)],[.35,ve(ye(l))],[1,L(l,-.7)]]),e.beginPath();for(let i=0;i<r;i++){let s=i/r*_e*2,S=_e/r;for(let[b,p]of[[-.5,1],[-.32,1.17],[.32,1.17],[.5,1]])e.lineTo(n+xe(s+S*b*1.1)*f*p,a+X(s+S*b*1.1)*f*p)}e.closePath(),e.fill(),e.restore(),Z(e,i=>{i.beginPath(),i.arc(n,a,f*.82,0,7)},f*.1,t,6);for(let i=0;i<5;i++){let s=i/5*_e*2;e.fillStyle="rgba(20,6,12,.75)",e.beginPath(),e.arc(n+xe(s)*f*.48,a+X(s)*f*.48,f*.17,0,7),e.fill()}F(e,n,a,f*.2,"#e6eeff",{shadow:0})},oa=(e,n,a,f,r,t)=>{e.save(),e.shadowColor="rgba(4,4,40,.45)",e.shadowBlur=16,e.shadowOffsetY=8,e.fillStyle=te(e,0,0,0,f*2.2,[[0,L(a,-.12)],[.6,ve(ye(a))],[1,L(a,.16)]]),e.beginPath(),e.moveTo(-20,-20),e.lineTo(-20,f);let l=-20,i=[];for(;l<n+20;){let s=t*(.55+r()*.7),S=f+r()*f*1.5;e.lineTo(l,f),e.bezierCurveTo(l+s*.14,f,l+s*.08,S,l+s*.3,S),e.bezierCurveTo(l+s*.52,S,l+s*.46,f,l+s*.62,f),i.push([l+s*.22,f,S]),l+=s}e.lineTo(n+20,-20),e.fill(),e.restore(),e.strokeStyle="rgba(255,255,255,.75)",e.lineWidth=4,e.lineCap="round";for(let[s,S,b]of i)b-S>30&&(e.beginPath(),e.moveTo(s,S+14),e.lineTo(s,b-18),e.stroke())},l1=(e,n)=>(a,f,r,t)=>{let l=ie(e*13+1);for(let i=0;i<e;i++)n(a,f,r,t,l(),l(),l(),i)},$a=l1(46,(e,n,a,f,r,t,l)=>{let i=((r*n+X(f*.5+t*9)*26+f*10*l)%n+n)%n,s=(t*a+f*(16+l*34))%a;e.fillStyle=`rgba(255,255,255,${.35+l*.5})`,e.beginPath(),e.arc(i,s,1+l*2.4,0,7),e.fill()}),La=l1(20,(e,n,a,f,r,t,l)=>{let i=r*n+X(f*.4*l+r*20)*50,s=a*(.4+t*.55)+xe(f*.5*l+t*20)*26,S=.35+.65*la(X(f*(.6+l)+r*30));e.globalAlpha=S,f1(e,i,s,15,"rgba(255,236,120,.6)"),e.fillStyle="#fffbd0",e.beginPath(),e.arc(i,s,1.9,0,7),e.fill(),e.globalAlpha=1}),fa=l1(16,(e,n,a,f,r,t,l,i)=>{let s=a-(t*a+f*(14+l*22))%(a+80)+40,S=r*n+X(f*.7+i)*16,b=5+l*15;e.strokeStyle="rgba(255,255,255,.5)",e.lineWidth=1.5,e.beginPath(),e.arc(S,s,b,0,7),e.stroke(),e.fillStyle="rgba(255,255,255,.07)",e.fill(),e.fillStyle="rgba(255,255,255,.85)",e.beginPath(),e.ellipse(S-b*.4,s-b*.42,b*.24,b*.13,-.7,0,7),e.fill()}),Ua=l1(22,(e,n,a,f,r,t,l)=>{let i=a-(t*a+f*(20+l*40))%a,s=r*n+X(f+r*9)*14;e.fillStyle=`rgba(255,${150+l*90|0},60,${.25+.6*i/a})`,e.beginPath(),e.arc(s,i,1+l*1.8,0,7),e.fill()}),Va=(e,n)=>l1(26,(a,f,r,t,l,i,s)=>{let S=r*(e+i*(1-e)),b=18+s*46;a.globalAlpha=da(0,X(t*(.6+s)+l*20))*.55,a.strokeStyle=n,a.lineWidth=2,a.lineCap="round",a.beginPath(),a.moveTo(l*f-b/2,S),a.lineTo(l*f+b/2,S),a.stroke(),a.globalAlpha=1}),Ta=(...e)=>(...n)=>e.forEach(a=>a(...n)),va={inn:{paint(e,n,a){let f=ie(31),r=Xe(a,n*1.3);Ve(e,n,a,[[0,"#050824"],[.6,"#171a56"],[1,"#2b2466"]]),D1(e,n,a*.62,130,f),na(e,n*.86,a*.15,r*.06,"#ffe6b0"),Ge(e,n*.13,a*.2,r*.08,"#4a4a92",.5),se(e,n,a,a*.66,28,.005,1,"#232a6a","#0b0f36",.18);for(let t=0;t<14;t++)j1(e,(t+.5)*n/14+f()*24,a*(.73+f()*.03),r*(.13+f()*.1),"#1d3f6a");se(e,n,a,a*.79,12,.006,3,"#2a3a6a","#0a1030",.25)},live:l1(12,(e,n,a,f,r,t,l)=>{let i=r*n+X(f*.3*l+r*20)*40,s=a*(.62+t*.3)+xe(f*.4*l+t*20)*18;e.globalAlpha=.25+.45*la(X(f*(.4+l*.6)+r*30)),f1(e,i,s,12,"rgba(255,226,120,.5)"),e.fillStyle="#fff3c0",e.beginPath(),e.arc(i,s,1.6,0,7),e.fill(),e.globalAlpha=1})},deep:{paint(e,n,a){let f=ie(21),r=Xe(a,n*1.35);Ve(e,n,a,[[0,"#3fc4e0"],[.3,"#1a7fc0"],[.7,"#0c3f8a"],[1,"#071c4e"]]),e.save(),e.globalCompositeOperation="lighter";for(let i=0;i<7;i++){let s=n*(.04+i*.15),S=n*(.03+f()*.04);e.fillStyle=te(e,0,0,0,a*.8,[[0,"rgba(190,250,255,.26)"],[1,"rgba(120,220,255,0)"]]),e.beginPath(),e.moveTo(s-S*.5,-10),e.lineTo(s+S*.5,-10),e.lineTo(s+S*2.2-n*.1,a*.8),e.lineTo(s-S*1.6-n*.1,a*.8),e.fill()}e.restore(),se(e,n,a,a*.8,20,.005,2,"#2a7fb0","#0a2c60",.2),se(e,n,a,a*.9,12,.007,5,"#e6c98a","#7a6a6a",.5);let t=(i,s,S,b)=>{let p=(M,W,$,G,O)=>{let Q=M+xe($)*G,_=W+X($)*G;Z(e,D=>{D.beginPath(),D.moveTo(M,W),D.lineTo(Q,_)},da(2,S*.09*O),Pe(b),6),O>.45?(p(Q,_,$-.42,G*.74,O*.74),p(Q,_,$+.38,G*.78,O*.74)):F(e,Q,_,S*.05,b,{shadow:0})};p(i,s,-_e/2,S*.34,1)},l=(i,s,S)=>{for(let b=0;b<4;b++){let p=i+b*S*.12;Z(e,M=>{M.beginPath(),M.moveTo(p,s),M.bezierCurveTo(p+S*.12,s-S*.3,p-S*.14,s-S*.6,p+S*.05,s-S*(.8+b%2*.25))},S*.07,Pe("#22b56a"),6)}};t(n*.07,a*.96,r*.26,"#ff4f7a"),t(n*.93,a*.97,r*.3,"#ff8a2f"),l(n*.17,a*.96,r*.2),l(n*.8,a*.97,r*.17),F(e,n*.25,a*.955,r*.028,"#8f5cf0"),F(e,n*.72,a*.965,r*.036,"#5a7fd0"),F(e,n*.29,a*.97,r*.018,"#ff6fb0")},live:Ta(fa,l1(9,(e,n,a,f,r,t,l,i)=>{let s=i%2?1:-1,S=9+l*13,b=((r*n+s*f*(12+l*20))%(n+80)+n+80)%(n+80)-40,p=a*(.24+t*.52)+X(f*.8+i)*9,M=["#ffc21f","#ff6a3f","#46e0ff"][i%3];e.save(),e.globalAlpha=.75,e.translate(b,p),e.scale(s,1),e.fillStyle=L(M,-.2),e.beginPath(),e.moveTo(-S*.8,0),e.lineTo(-S*1.6,-S*.6+X(f*7+i)*S*.2),e.lineTo(-S*1.6,S*.6+X(f*7+i)*S*.2),e.fill(),e.fillStyle=te(e,0,-S*.6,0,S*.6,[[0,L(M,.6)],[.5,ve(ye(M))],[1,L(M,-.4)]]),e.beginPath(),e.ellipse(0,0,S,S*.58,0,0,7),e.fill(),e.fillStyle="#0a0f2c",e.beginPath(),e.arc(S*.55,-S*.1,S*.12,0,7),e.fill(),e.restore()}))},sea:{paint(e,n,a){let f=ie(4),r=a*.5;Ve(e,n,a,[[0,"#160f4e"],[.3,"#4a2b9a"],[.5,"#ff8f7a"]]),D1(e,n,r*.7,60,f),na(e,n*.82,a*.2,Xe(n,a)*.085),Ge(e,n*.16,a*.24,Xe(n,a)*.1,"#c9b4ff",.8),Ge(e,n*.58,a*.12,Xe(n,a)*.065,"#b49cf0",.6),e.fillStyle=te(e,0,r,0,a,[[0,"#ff9f86"],[.07,"#8a5fd0"],[.3,"#1f5fc0"],[1,"#071a4e"]]),e.fillRect(0,r,n,a);for(let l=0;l<9;l++){e.fillStyle=`rgba(255,235,200,${.3-l*.028})`;let i=n*(.05+l*.011);e.beginPath(),e.ellipse(n*.82,r+8+l*l*a*.0065,i,2.5+l*.7,0,0,7),e.fill()}let t=(l,i,s,S)=>{e.fillStyle="rgba(4,16,60,.45)",e.beginPath(),e.ellipse(l+s*.1,i+s*.1,s*1.25,s*.2,0,0,7),e.fill(),e.fillStyle=te(e,l,i-s*.36,l,i+s*.1,[[0,"#ffeeb8"],[1,"#c98a3a"]]),e.beginPath(),e.ellipse(l,i,s*1.1,s*.2,0,0,7),e.fill(),e.fillStyle=te(e,l-s*.5,i-s*.4,l+s*.5,i,[[0,"#8df07a"],[.5,"#27a64a"],[1,"#0c5a34"]]),e.beginPath(),e.ellipse(l,i-s*.05,s*.8,s*.24,0,_e,0),e.fill(),Ea(e,l-s*.2,i-s*.2,s*1.15,S),Ea(e,l+s*.22,i-s*.18,s*.8,-S)};t(n*.12,a*.7,Xe(n,a)*.15,1),t(n*.9,a*.78,Xe(n,a)*.17,-1),t(n*.62,a*.535,Xe(n,a)*.05,1),se(e,n,a,a*.93,8,.012,1,"#2a7fe0","#0a2a6a",.6),se(e,n,a,a*.985,8,.015,3,"#3a9cf0","#0c3a86",.7)},live:Va(.54,"#cfe6ff")},rail:{paint(e,n,a){let f=ie(8);Ve(e,n,a,[[0,"#12305e"],[.35,"#e0705a"],[.55,"#ffc36a"]]),f1(e,n*.3,a*.42,a*.5,"rgba(255,220,130,.6)"),F(e,n*.3,a*.42,a*.07,"#ffd24a",{shadow:0}),Ge(e,n*.72,a*.16,a*.09,"#ffc0a0",.9),Ge(e,n*.12,a*.14,a*.06,"#ffb090",.8);let r=(s,S,b,p)=>{e.fillStyle=te(e,s-b,S-b,s+b,S,[[0,L(p,.35)],[.5,ve(ye(p))],[1,L(p,-.4)]]),e.beginPath(),e.moveTo(s-b*1.1,S),e.lineTo(s-b*.1,S-b*1.05),e.lineTo(s+b*1.1,S),e.fill(),e.fillStyle=L(p,-.5),e.beginPath(),e.moveTo(s-b*.1,S-b*1.05),e.lineTo(s+b*1.1,S),e.lineTo(s+b*.15,S),e.lineTo(s+b*.08,S-b*.5),e.fill(),e.fillStyle="#fff4ea",e.beginPath(),e.moveTo(s-b*.1,S-b*1.05),e.lineTo(s+b*.18,S-b*.76),e.lineTo(s+b*.02,S-b*.7),e.lineTo(s-b*.1,S-b*.78),e.lineTo(s-b*.2,S-b*.68),e.lineTo(s-b*.36,S-b*.76),e.fill()};r(n*.12,a*.66,a*.34,"#7a4a8a"),r(n*.86,a*.68,a*.4,"#6a3f86"),r(n*.6,a*.66,a*.26,"#8f5a92"),se(e,n,a,a*.66,16,.006,1,"#4fb87a","#12503e");let t=a*.8,l=a*.19,i=a*.066;e.save(),e.fillStyle=te(e,0,t,0,a,[[0,"#d98a62"],[1,"#7a3a2a"]]),e.beginPath(),e.rect(-30,t,n+60,a*.3);for(let s=-10;s<n+l;s+=l)e.moveTo(s+i,a*1.1),e.lineTo(s+i,t+a*.09),e.arc(s,t+a*.09,i,0,_e,!0),e.lineTo(s-i,a*1.1),e.closePath();e.fill("evenodd"),e.strokeStyle="rgba(255,225,190,.7)",e.lineWidth=2.5;for(let s=-10;s<n+l;s+=l)e.beginPath(),e.arc(s,t+a*.09,i,0,_e,!0),e.stroke();Ce(e,-20,t-a*.02,n+40,a*.045,"#e0905c",{r:.1}),e.restore(),se(e,n,a,a*.96,10,.01,2,"#3f9a5a","#0a3a2c");for(let s=0;s<9;s++)j1(e,(s<5?s*.045:.8+(s-5)*.055)*n+f()*14,a*(.95+f()*.05),a*(.13+f()*.08),"#1f8a52")},live(e,n,a,f){let r=a*.052,t=f*46%(n+r*22)-r*20,l=a*.78;for(let i=0;i<4;i++){let s=t+i*r*3.5,S=["#2f7dff","#ffc21f","#22c56a","#ff3b4e"][i];if(s>-r*5&&s<n+r*3){for(let b of[.6,2.4])F(e,s+b*r,l-r*.1,r*.3,"#39425e",{shadow:0});if(Ce(e,s,l-r*1.75,r*3.1,r*1.6,S,{r:.24}),i<3)for(let b of[.35,1.25,2.15])Ce(e,s+b*r,l-r*1.4,r*.62,r*.52,"#ffe9a0",{r:.2,deep:0});else{Ce(e,s+r*.3,l-r*2.5,r*.42,r*.85,"#39425e",{r:.2});for(let b=0;b<5;b++)F(e,s+r*.5-b*r*.55-f*24%(r*.55),l-r*2.9-b*r*.3,r*(.22+b*.09),"#e9eefc",{shadow:0})}}}}},candy:{paint(e,n,a){let f=ie(5);Ve(e,n,a,[[0,"#3a0f5e"],[.5,"#a02f96"],[1,"#ff7ab0"]]),D1(e,n,a*.5,40,f),Ge(e,n*.14,a*.24,a*.12,"#ffc0e4",.9),Ge(e,n*.84,a*.16,a*.1,"#ffb0dc",.85),se(e,n,a,a*.72,26,.005,1,"#d04aa8","#5a1660"),se(e,n,a,a*.86,18,.007,4,"#ff6fb0","#7a1a66");let r=(l,i,s,S)=>{F(e,l,i,s,S),e.save(),e.beginPath(),e.arc(l,i,s,0,7),e.clip(),e.strokeStyle=L(S,-.4),e.lineWidth=s*.035;for(let b=-4;b<5;b++)e.beginPath(),e.ellipse(l+b*s*.14,i,s*1.05,s*.5,.7,0,7),e.stroke();e.strokeStyle="rgba(255,255,255,.3)";for(let b=-3;b<4;b++)e.beginPath(),e.ellipse(l,i+b*s*.16,s*.5,s*1.05,.9,0,7),e.stroke();e.restore(),F(e,l-s*.3,i-s*.4,1,"#ffffff",{shadow:0})},t=(l,i)=>Z(e,s=>{s.beginPath(),s.moveTo(...l[0]),s.bezierCurveTo(...l[1],...l[2],...l[3])},a*.016,Pe(i),6);t([[n*.1,a*.9],[n*.25,a*1.05],[n*.2,a*.7],[n*.33,a*.98]],"#23cfe0"),t([[n*.92,a*.86],[n*.75,a*1.02],[n*.86,a*.72],[n*.68,a*.99]],"#ffc21f"),r(n*.09,a*.82,a*.12,"#23cfe0"),r(n*.92,a*.8,a*.14,"#ffc21f"),r(n*.19,a*.92,a*.075,"#8f5cf0"),r(n*.82,a*.93,a*.065,"#ff3b6e")},live:fa},paint:{paint(e,n,a){let f=ie(6);Ve(e,n,a,[[0,"#2f63d8"],[1,"#0e2472"]]);for(let t=0;t<16;t++){let l=["#ff3b4e","#ffc21f","#22c56a","#ff7a1f","#a64dff"][t%5];e.globalAlpha=.5,Ga(e,f()*n,a*(.35+f()*.5),a*(.02+f()*.05),l,f),e.globalAlpha=1}oa(e,n,"#a64dff",a*.13,ie(3),a*.24),oa(e,n,"#ff3b6e",a*.085,ie(9),a*.2),oa(e,n,"#ffc21f",a*.04,ie(15),a*.17);let r=(t,l,i,s)=>{e.fillStyle="rgba(4,8,50,.5)",e.beginPath(),e.ellipse(t+i*.15,l+i*.05,i*.75,i*.16,0,0,7),e.fill(),e.fillStyle=te(e,t-i*.5,0,t+i*.5,0,[[0,"#4b587f"],[.2,"#ffffff"],[.42,"#aebbd8"],[.75,"#4b587f"],[1,"#9fb0d8"]]),e.beginPath(),e.roundRect(t-i*.5,l-i,i,i,i*.06),e.fill(),e.fillStyle=te(e,t-i*.5,0,t+i*.5,0,[[0,L(s,-.4)],[.22,L(s,.5)],[.5,ve(ye(s))],[1,L(s,-.5)]]),e.fillRect(t-i*.5,l-i*.7,i,i*.48),e.beginPath(),e.ellipse(t,l-i,i*.5,i*.13,0,0,7),e.fillStyle="#dfe8fb",e.fill(),e.beginPath(),e.ellipse(t,l-i,i*.43,i*.095,0,0,7),e.fillStyle=L(s,.1),e.fill();for(let[S,b]of[[-.3,.5],[-.12,.28],[.2,.42]])Z(e,p=>{p.beginPath(),p.moveTo(t+S*i,l-i*.93),p.lineTo(t+S*i,l-i*(.93-b))},i*.11,Pe(s),6)};e.fillStyle=te(e,0,a*.84,0,a,[[0,"#3a6fe6"],[1,"#0a1a58"]]),e.fillRect(0,a*.84,n,a),e.fillStyle="rgba(255,255,255,.4)",e.fillRect(0,a*.84,n,2.5),r(n*.1,a*.95,a*.2,"#22c56a"),r(n*.22,a*.97,a*.13,"#ff7a1f"),r(n*.9,a*.96,a*.22,"#ff3b4e"),r(n*.79,a*.98,a*.13,"#ffc21f")},live:fa},meadow:{paint(e,n,a){let f=ie(7);Ve(e,n,a,[[0,"#1f8fe0"],[.6,"#bdf0ff"]]),f1(e,n*.8,a*.16,a*.5,"rgba(255,250,200,.75)"),F(e,n*.8,a*.16,a*.075,"#ffd83a",{shadow:0}),Ge(e,n*.16,a*.18,a*.11,"#e6f4ff"),Ge(e,n*.56,a*.1,a*.07,"#e6f4ff"),Ge(e,n*.95,a*.34,a*.08,"#e6f4ff"),se(e,n,a,a*.6,30,.0045,1,"#8fe06a","#2f9a4a"),se(e,n,a,a*.74,24,.006,3,"#5fc84f","#157a3c");for(let r=0;r<7;r++){let t=(r<4?r*.06:.78+(r-4)*.08)*n+20,l=Fa(t,a*.74,24,.006,3)+8,i=a*(.08+f()*.04);Z(e,s=>{s.beginPath(),s.moveTo(t,l),s.lineTo(t,l-i*.7)},i*.14,Ke,5),F(e,t-i*.3,l-i*.85,i*.4,"#2fb84a",{shadow:0}),F(e,t+i*.3,l-i*.8,i*.38,"#2fb84a",{shadow:0}),F(e,t,l-i*1.15,i*.46,"#3ccf5a",{shadow:0})}se(e,n,a,a*.9,14,.009,5,"#4fc044","#0c5a30",.5);for(let r=0;r<26;r++){let t=f()*n,l=a*(.92+f()*.08),i=a*.011;for(let s=0;s<5;s++)F(e,t+xe(s*1.257)*i*1.2,l+X(s*1.257)*i*1.2,i*.85,["#ff6fa8","#ffffff","#ffc21f"][r%3],{shadow:0});F(e,t,l,i*.8,"#ffb01f",{shadow:0})}for(let[r,t]of[[n*.07,1],[n*.94,-1]])Z(e,l=>{l.beginPath(),l.moveTo(r,a*1.01),l.lineTo(r,a*.78)},a*.018,Ke,6),e.save(),e.translate(r,a*.79),e.rotate(t*.06),Ce(e,-a*.1,-a*.06,a*.2,a*.11,"#ffb52e",{r:.18,shadow:1}),e.fillStyle="#7a2c00",e.font=`800 ${a*.06}px Poppins,sans-serif`,e.textAlign="center",e.textBaseline="middle",e.fillText("!",0,-a*.005),e.restore()},live:l1(9,(e,n,a,f,r,t,l,i)=>{let s=(r*n+f*(14+l*16))%(n+40)-20,S=a*(.3+t*.5)+X(f*2+i)*14,b=la(X(f*9+i)),p=["#ff7ac0","#ffc21f","#ffffff"][i%3];e.fillStyle=p;for(let M of[-1,1])e.beginPath(),e.ellipse(s+M*5*b,S,6*b+1,8,M*.4,0,7),e.fill();e.fillStyle="#2a1a30",e.fillRect(s-1,S-6,2,12)})},ice:{paint(e,n,a){let f=ie(9);Ve(e,n,a,[[0,"#04103a"],[.55,"#0f4a86"],[1,"#5fc8f0"]]),D1(e,n,a*.55,90,f);for(let[t,l,i]of[[.16,"80,255,190",.34],[.24,"110,170,255",.3],[.1,"200,120,255",.22]]){e.save(),e.globalCompositeOperation="lighter";for(let s=-10;s<n+10;s+=5){let S=a*t+X(s*.006+t*30)*a*.05+X(s*.017)*a*.016,b=a*(.2+.07*X(s*.021+t*9));e.fillStyle=te(e,0,S-b*.35,0,S+b,[[0,`rgba(${l},0)`],[.3,`rgba(${l},${i})`],[1,`rgba(${l},0)`]]),e.fillRect(s,S-b*.35,5,b*1.35)}e.restore()}Y1(e,n*.1,a*.74,a*.34,f),Y1(e,n*.88,a*.75,a*.42,f),Y1(e,n*.66,a*.72,a*.2,f),Y1(e,n*.32,a*.72,a*.17,f),e.fillStyle=te(e,0,a*.72,0,a,[[0,"#bff0ff"],[.12,"#4fb4e6"],[1,"#0a3a72"]]),e.fillRect(0,a*.72,n,a),e.fillStyle="rgba(255,255,255,.7)",e.fillRect(0,a*.72,n,2);for(let t=0;t<7;t++){let l=(t+f())*n/7,i=a*(.77+f()*.2),s=a*(.06+f()*.1);e.fillStyle="rgba(6,40,90,.35)",e.beginPath(),e.ellipse(l+5,i+9,s,s*.24,0,0,7),e.fill(),e.fillStyle="#8fd4f2",e.beginPath(),e.ellipse(l,i+s*.07,s,s*.24,0,0,7),e.fill(),e.fillStyle="#f4fcff",e.beginPath(),e.ellipse(l,i,s,s*.23,0,0,7),e.fill()}let r=(t,l,i)=>{F(e,t,l-i*.5,i*.46,"#232c4e"),F(e,t,l-i*1.08,i*.32,"#232c4e",{shadow:0}),e.fillStyle="#f4f8ff",e.beginPath(),e.ellipse(t,l-i*.44,i*.28,i*.36,0,0,7),e.fill();for(let s of[-1,1])e.fillStyle="#fff",e.beginPath(),e.arc(t+s*i*.11,l-i*1.12,i*.085,0,7),e.fill(),e.fillStyle="#0a0f2c",e.beginPath(),e.arc(t+s*i*.1,l-i*1.11,i*.045,0,7),e.fill(),e.fillStyle="#ff9a1f",e.beginPath(),e.ellipse(t+s*i*.16,l-i*.03,i*.16,i*.07,0,0,7),e.fill();e.fillStyle="#ffb52e",e.beginPath(),e.moveTo(t-i*.09,l-i*1.02),e.lineTo(t+i*.09,l-i*1.02),e.lineTo(t,l-i*.88),e.fill()};r(n*.06,a*.95,a*.085),r(n*.125,a*.98,a*.065),r(n*.95,a*.96,a*.09)},live:$a},works:{paint(e,n,a){Ve(e,n,a,[[0,"#6a2410"],[1,"#1c0808"]]),f1(e,n*.5,a*1.05,a*.9,"rgba(255,130,30,.5)");for(let t=0,l=0;t<a;t+=a*.075,l++)for(let i=-(l%2)*a*.08;i<n;i+=a*.16)e.fillStyle="rgba(255,170,110,.045)",e.beginPath(),e.roundRect(i+2,t+2,a*.16-4,a*.075-4,4),e.fill();m1(e,n*.08,a*.26,a*.17,12),m1(e,n*.185,a*.545,a*.12,9,Ue,"#7f8bb0"),m1(e,n*.05,a*.82,a*.21,14),m1(e,n*.93,a*.2,a*.14,10,Ue,"#7f8bb0"),m1(e,n*.94,a*.62,a*.23,16),m1(e,n*.82,a*.92,a*.13,10,Ue,"#7f8bb0");let f=[[n*.3,-20],[n*.3,a*.12],[n*.72,a*.12],[n*.72,-20]];Z(e,t=>{t.beginPath(),t.moveTo(...f[0]),t.arcTo(...f[1],...f[2],24),t.arcTo(...f[2],...f[3],24),t.lineTo(...f[3])},a*.035,Pe("#c0562a"),8),ha(e,n*.5,a*.12,a*.055,a*.05,_e/2)},live:Ua},camp:{paint(e,n,a){let f=ie(12),r=Xe(a,n*1.3);Ve(e,n,a,[[0,"#050a2c"],[.6,"#1f3f7a"],[1,"#3f7a8a"]]),D1(e,n,a*.6,120,f),na(e,n*.14,a*.17,a*.07,"#f4f0ff"),se(e,n,a,a*.6,34,.005,1,"#24507a","#0c2040",.25);for(let i=0;i<16;i++)j1(e,(i+.5)*n/16+f()*20,a*(.68+f()*.04),r*(.14+f()*.09),"#1a5a5a");se(e,n,a,a*.74,16,.006,2,"#2a7a52","#0a2f2a",.3);for(let i=0;i<8;i++)j1(e,(i<4?i*.06:.79+(i-4)*.07)*n+f()*10,a*(.86+f()*.06),r*(.26+f()*.12),"#1f9a5a");se(e,n,a,a*.91,10,.01,4,"#3aa050","#0a3a24",.45);let t=n*.09,l=a*.96;f1(e,t,l-a*.05,a*.32,"rgba(255,150,40,.6)");for(let i of[-.35,.35])Z(e,s=>{s.beginPath(),s.moveTo(t-xe(i)*a*.055,l-X(i)*a*.055),s.lineTo(t+xe(i)*a*.055,l+X(i)*a*.055)},a*.022,Pe("#8a4a1c"),6)},live:Ta(La,(e,n,a,f)=>{let r=n*.09,t=a*.955;for(let[l,i,s]of[[1,"#ff5a1f",0],[.7,"#ffa01f",1.3],[.42,"#ffe98a",2.2]]){let S=a*.1*l*(1+.12*X(f*9+s)),b=a*.034*l*1.2,p=X(f*6+s)*b*.35;e.fillStyle=i,e.beginPath(),e.moveTo(r-b,t),e.bezierCurveTo(r-b*1.5,t-S*.45,r-b*.2+p,t-S*.6,r+p,t-S),e.bezierCurveTo(r+b*.4+p,t-S*.6,r+b*1.5,t-S*.45,r+b,t),e.closePath(),e.fill()}})}};function Ga(e,n,a,f,r,t){e.fillStyle=L(r,0),e.beginPath(),e.arc(n,a,f,0,7),e.fill();for(let l=0;l<7;l++){let i=t()*7,s=f*(1+t()*.7);e.beginPath(),e.arc(n+xe(i)*s,a+X(i)*s,f*(.12+t()*.2),0,7),e.fill()}e.fillStyle="rgba(255,255,255,.6)",e.beginPath(),e.ellipse(n-f*.35,a-f*.4,f*.25,f*.13,-.7,0,7),e.fill()}var{min:Ae,max:q,abs:d1,floor:A1,round:E1,sin:nt,PI:ia}=Math,Oe=512,T1=514,Pa=521,sa=525,Ca=526,i1=e=>document.querySelector(e);function ka(e){let n=z1[e.engine],a=va[n.scene],f=matchMedia("(prefers-reduced-motion:reduce)").matches,r=0,t,l,i,s=document.createElement("canvas"),S=s.getContext("2d"),b=[],p={x:0,y:0,w:1,h:1},M={},W=1,$="",G="",O="day",Q=0,_=0,D=!1,re=1,ce=0,ze=1,be=0,x=!1,y=null,De=null,B=null,Fe=!1,y1=1,He=null,We="",R="",oe=0,ke=0,Me=0,v1=()=>A1((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5),ue=d=>[1,3,5].map(u=>parseInt(d.slice(u,u+2),16)),F1=(d,u,g)=>d.map((E,P)=>E+(u[P]-E)*g),ra=ue("#241a22"),$1=ue(e.paper||"#f7ead0"),pe=ue("#fffaf0");function P1(d,u,g){let E=[d/.965,u/.91,g/.8],P=q(...E),N=Ae(...E),Y=q(d,u,g)-Ae(d,u,g);if(P-N<.04||Y<.02){let o1=Y<.02?d:E[0];return o1>=.99?Y<.02?pe:$1:F1(ra,$1,o1**.92)}let J=q(d,u,g),le=Ae(d,u,g),Te=J-le,de=J===d?((u-g)/Te+6)%6:J===u?(g-d)/Te+2:(d-u)/Te+4,me=Te/J,Ie=J;me=me*.8,Ie=Ie*.9+.04;let Le=o1=>{let ca=(o1+de)%6;return 255*(Ie-Ie*me*q(0,Ae(ca,4-ca,1)))};return[Le(5),Le(3),Le(1)]}let $e=d=>d<0?null:b[d]||"#000",Je={err(d){R=d,console.error(d)},rect(d,u,g,E,P){S.fillStyle=$e(P),S.fillRect(d,u,g,E)},line(d,u,g,E,P,N){S.strokeStyle=$e(N),S.lineWidth=q(P,Be()),S.lineCap=P>2?"round":"square",S.beginPath(),S.moveTo(d+.5,u+.5),S.lineTo(g+.5,E+.5),S.stroke()},poly(d,u,g,E){S.beginPath();for(let P=0;P<u;P++)S[P?"lineTo":"moveTo"](d[P*2]+.5,d[P*2+1]+.5);S.closePath(),g>=0&&(S.fillStyle=$e(g),S.fill()),E>=0&&(S.strokeStyle=$e(E),S.lineWidth=Be(),S.lineJoin="round",S.stroke())},circ(d,u,g,E,P){S.beginPath(),S.arc(d+.5,u+.5,g,0,7),E>=0&&(S.fillStyle=$e(E),S.fill()),P>=0&&(S.strokeStyle=$e(P),S.lineWidth=Be(),S.stroke())},text(d,u,g,E,P,N,Y){S.font=`600 ${E}px Rubik,sans-serif`,S.fillStyle=$e(N),S.textAlign=["left","center","right"][P&3],S.textBaseline=P&256?"middle":"alphabetic",S.fillText(Y,d,u+(P&256?E*.05:0))},clip(d,u,g,E){S.save(),S.beginPath(),S.rect(d,u,g,E),S.clip()},unclip(){S.restore()},bnew(d,u){let g=document.createElement("canvas");return g.width=q(1,d),g.height=q(1,u),M[W]=g,W++},bfree(d){delete M[d]},bsave(d,u,g){let E=M[d],P=E.getContext("2d");P.clearRect(0,0,E.width,E.height),P.drawImage(s,-u,-g)},bload(d,u,g){S.drawImage(M[d],u,g)},status(d){$=d}},b1=Aa(e.engine,Je,()=>({x:S,k:p.k,t:we(),C:$e})),Be=()=>q(1,p.k*1.2|0),we=()=>l?l._g_tile():32,k=(d,u,g)=>{Me=0,l._g_key(E1(d),E1(u),g)},j=(d,u,g=[],E=[])=>i(d,u,g,E);function he(){if(!t||!G)return;let d=t.w,u=t.h,g=u>d,E=u<480,P=t.dpr,N=i1("#tray").offsetHeight||60,Y=E?window.GSPass&&!GSPass.own?50:14:g?122:78,J=E?14:N+26,le=E?qe():16,Te=q(80,d-(E?le+16+70:32)),de=q(80,u-Y-J),me=E?11:20,Ie=l._g_size(E1((Te-me*2)*P),E1((de-me*2)*P)),Le=A1(Ie/1e4),o1=Ie%1e4;s.width=Le,s.height=o1,S=s.getContext("2d"),p={w:Le/P,h:o1/P,k:P,pad:me},p.x=(E?le:16)+(Te-p.w)/2,p.y=Y+(de-p.h)/2,L1(),S.fillStyle=b[0],S.fillRect(0,0,Le,o1),l._g_draw(),We=""}let qe=()=>e.pad?190:112;function L1(){let d=l._malloc(2400),u=l._g_colours(d),g=new Float32Array(l.HEAPF32.buffer,d,u*3);b=[];for(let E=0;E<u;E++){let P=(z1[e.engine]?.tint?.[E]?ue(z1[e.engine].tint[E]):P1(g[E*3],g[E*3+1],g[E*3+2])).map(E1);b.push(`rgb(${P})`)}l._free(d)}function s1(d){if(j("g_open","number",["string"],[e.engine]),l._g_presets(),d.startsWith("SAVE")){let u=j("g_load","string",["string"],[d]);if(u)throw new Error(u)}else{let u=j("g_id","string",["string"],[d]);if(u)throw new Error(u);l._g_new()}G=d,Ze(),he()}function Ze(){$="",_=0,D=!1,re=1,ce=0,ze=1,be=0,x=!1,y=De=null,B=null,ke=0,Me=0,n1="";let d=/(\d+)(?:x(\d+))?/.exec(G.startsWith("SAVE")?"0":G);oe=0,y1=e.pad==="digits"?e.slug==="filling"?9:e.slug==="solo"&&d[2]?+d[1]*+d[2]:+d[1]:0,Fe=!1,V1()}function U1(d){if(j("g_open","number",["string"],[e.engine]),l._g_presets(),typeof d=="number")j("g_preset","string",["number","number"],[d,1]);else{let u=j("g_id","string",["string"],[d]);if(u)throw new Error(u)}return l._g_new(),j("g_gameid","string")}let C1=()=>t.level>=0?`${e.ch[t.level/4|0]} ${t.level%4+1}`:O==="day"?"Today\u2019s puzzle":e.ch[Q];function je(){_=1,t.shake(.15);let d=t.level<0&&O==="day";if(d){let g=v1(),E=t.meta;E.day!==g&&(E.streak=E.day===g-1?(E.streak||0)+1:1,E.day=g)}t.meta.n=(t.meta.n||0)+1;let u=1+re+(ce<=3?1:0);t.end({win:!0,stars:u,got:[1,re,ce<=3?1:0],names:["Solved","In one sitting","3 undos or fewer"],title:e.won||"Solved",text:`${d?`${t.meta.streak} day${t.meta.streak>1?"s":""} in a row. `:""}${k1(be)} on the clock${ce?`, ${ce} undo${ce>1?"s":""}`:""}.`,sit:re,un:ce,time:be,lv:t.level,wait:1300}),t.level<0&&(delete t.meta.stars[-1],t.saveMeta()),Fe=!0}let k1=d=>`${A1(d/60)}:${String(A1(d%60)).padStart(2,"0")}`;function M1(){t.cardOpen()||_||(_=2,t.sfx("boom"),t.shake(.5),t.card({title:e.lost?.[0]||"Out of moves",html:`<p class="big">${K(e.lost?.[1]||"Take one back, or start this one again.")}</p>`,buttons:[["Take it back",()=>{_=0,Qe()},"go"],["Start over",()=>{_=0,w1()}]]}))}function Qe(){l._g_undo()&&(ce++,k(0,0,117),R1(),t.sfx("drop",.9))}function Se(){l._g_redo()&&(k(0,0,114),R1(),t.sfx("pick"))}function w1(){t.level<0,l._g_restart(),ze=0,R1()}function R1(){_===2&&(_=0),fe()}function u1(){t.card({title:"See the answer?",html:'<p class="big">You\u2019ll see how it goes. This puzzle won\u2019t earn stars, and a new go starts it from the beginning.</p>',buttons:[["Keep trying",null,"go"],["Show me",()=>{U()}]]})}let S1=()=>{e.engine==="Mines"&&!l._g_undo()&&ae(s.width/2,s.height/2,Oe)};function U(){S1(),D=!0;let d=j("g_solve","string");if(d){t.say(K(d)),D=!1;return}_=3,setTimeout(()=>{_===3&&G&&t.end({win:!1,stars:0,names:["Solved","In one sitting","3 undos or fewer"],title:"That\u2019s how it goes",text:"Have another go while it\u2019s fresh.",wait:3200}),Fe=!0},60)}let Re={undo:"M9 5 4 10l5 5M4 10h9a6 6 0 0 1 0 12h-3",redo:"M15 5l5 5-5 5M20 10h-9a6 6 0 0 0 0 12h3",eye:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z"},h1=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;function V1(){let d=i1("#tray"),u="";if(e.pad){let g=e.pad==="digits"?Array.from({length:y1},(E,P)=>String(P+1)):[...e.pad];u+=`<div class="np n${g.length}">${g.map(E=>`<button class="pk" data-k="${E}">${e.names?.[E]||E}</button>`).join("")}<button class="pk er" data-k="x" aria-label="Rub out">\xD7</button></div>`}u+=`<div class="tr">${e.mark?`<button class="tk mk" data-t="mark" aria-pressed="false">${K(e.mark)}</button>`:""}<button class="tk" data-t="undo" aria-label="Undo">${h1(Re.undo)}</button><button class="tk" data-t="redo" aria-label="Redo">${h1(Re.redo)}</button><button class="tk" data-t="eye" aria-label="Show the answer">${h1(Re.eye)}</button></div>`,d.innerHTML=u,d.className="pz"+(e.pad?" wide":""),fe()}function fe(){let d=g=>i1(`#tray [data-t=${g}]`);if(!d("undo"))return;d("undo").disabled=!l._g_undo(),d("redo").disabled=!l._g_redo();let u=d("mark");u&&(u.classList.toggle("on",x),u.setAttribute("aria-pressed",x))}K1();function K1(){document.addEventListener("click",d=>{let u=d.target.closest?.("#tray button");!u||G1()!=="play"||(u.blur(),u.dataset.k?ne(u.dataset.k):u.dataset.t==="undo"?Qe():u.dataset.t==="redo"?Se():u.dataset.t==="eye"?u1():(x=!x,t.sfx("tap"),fe(),e.pad&&De&&ae(De[0],De[1],x?T1:Oe)))}),addEventListener("keydown",d=>{G1()!=="play"||t.cardOpen()||d.ctrlKey||d.metaKey||d.altKey||(e.pad&&(/^[1-9]$/.test(d.key)||d.key.length===1&&e.pad!=="digits"&&e.pad.includes(d.key.toUpperCase()))?ne(d.key.toUpperCase()):(d.key==="Backspace"||d.key==="Delete")&&(d.preventDefault(),e.pad?ne("x"):Qe()))})}let G1=()=>window.game?.mode;function ne(d){let u=d==="x"?8:(e.pad==="digits"?d:d.toLowerCase()).charCodeAt(0),g=H();k(0,0,u),g!==H()&&(t.sfx("drop",1.1),x&&De&&ae(De[0],De[1],T1)),fe()}let H=()=>j("g_save","string");function ae(d,u,g){k(d,u,g),k(d,u,g+6),fe()}let ee={get n(){let d=/PARAMS *:\d+:(\d+)x(\d+)/.exec(H());return{w:+d[1],h:+d[2]}},go(d){let u=ee.n;d.n=u,d.T=(s.width-10)/(u.w+2),d.c=ee.at(d,d.a,d.b),d.way=[d.c],d.laid=[],d.any=0},at:(d,u,g)=>[q(0,Ae(d.n.w-1,A1((u-5)/d.T)-1)),q(0,Ae(d.n.h-1,A1((g-5)/d.T)-1))],mid:(d,u,g)=>[((u[0]+g[0])/2+1.5)*d.T+5,((u[1]+g[1])/2+1.5)*d.T+5],has(d,u){let g=j("g_text","string").split(`
`);return d[1]===u[1]?g[2+2*d[1]]?.[3+2*Ae(d[0],u[0])]==="-":g[3+2*Ae(d[1],u[1])]?.[2+2*d[0]]==="|"},set(d,u,g,E){let[P,N]=ee.mid(d,u,g);for(let Y=0;Y<2&&ee.has(u,g)!==E;Y++)ae(P,N,Oe);return ee.has(u,g)===E},to(d,u,g){let[E,P]=d.c,N=(E+1.5)*d.T+5,Y=(P+1.5)*d.T+5,J=u-N,le=g-Y,Te=d.T*.62;if(q(d1(J),d1(le))<Te)return!1;let de=d1(J)>=d1(le)?[E+Math.sign(J),P]:[E,P+Math.sign(le)];if(de[0]<0||de[1]<0||de[0]>=d.n.w||de[1]>=d.n.h)return!1;let me=d.way,Ie=me[me.length-2];if(Ie&&Ie[0]===de[0]&&Ie[1]===de[1])d.laid.pop()&&ee.set(d,d.c,de,!1),me.pop(),t.sfx("drop",.9);else{let Le=ee.has(d.c,de);Le||ee.set(d,d.c,de,!0),d.laid.push(!Le),me.push(de),t.sfx("tap",1+Ae(8,me.length)*.05)}return d.any=1,d.c=de,!0},tap(d){let u=d.c,g=null;for(let[E,P]of[[1,0],[-1,0],[0,1],[0,-1]]){let N=[u[0]+E,u[1]+P];if(N[0]<0||N[1]<0||N[0]>=d.n.w||N[1]>=d.n.h||!ee.has(u,N))continue;let[Y,J]=ee.mid(d,u,N),le=Math.hypot(Y-d.a,J-d.b);(!g||le<g.d)&&(g={q:N,d:le})}return g?ee.set(d,u,g.q,!1):!1}},X1=d=>[(d.x-p.x)*p.k,(d.y-p.y)*p.k];function e1(d,u){if(_||t.cardOpen())return;let[g,E]=X1(u);if(d!=="hover")if(d==="down"){if(B=null,g<-20*p.k||E<-20*p.k||g>s.width+20*p.k||E>s.height+20*p.k){y=null;return}De=[g,E];let N=u.b===2!==x&&!!e.mark;y={a:g,b:E,x:g,y:E,k:N?T1:Oe,sent:!1,t:0},e.engine==="Tracks"&&!N?(y.rl=1,ee.go(y),t.input.touch||(y.t=-1e9)):t.input.touch&&e.mark&&!N||(k(g,E,y.k),y.sent=!0)}else if(y)if(y.rl&&y.k===Oe&&(d==="move"||y.sent)){if(y.x=g,y.y=E,!y.sent&&q(d1(g-y.a),d1(E-y.b))>9*p.k&&(y.sent=!0),y.sent)for(let P=0;P<40&&ee.to(y,g,E);P++);d!=="move"&&(y=null,fe())}else d==="move"?(y.x=g,y.y=E,!y.sent&&q(d1(g-y.a),d1(E-y.b))>9*p.k&&(k(y.a,y.b,y.k),y.sent=!0),y.sent&&k(g,E,y.k+3)):y.rl&&!y.sent&&ee.tap(y)?(y=null,t.sfx("drop",1),fe()):(y.sent||k(y.a,y.b,y.k),k(d==="cancel"?y.a:g,d==="cancel"?y.b:E,y.k+6),y=null,t.sfx("tap",1.2),fe());else return}function r1(d){be+=d,Me+=d,y&&!y.sent&&(y.t+=d)>.42&&(y.k=T1,y.sent=!0,k(y.a,y.b,T1),navigator.vibrate?.(12),t.sfx("pick")),_1(d),l._g_tick(d);{let g=l._g_timer();N1&&!g&&!y&&e.engine!=="Mines"&&l._g_draw(),N1=g}let u=l._g_state();_===2&&!t.cardOpen()&&(_=0),!_&&!D&&(u===1&&!y?je():(u===-1||/DEAD!/.test($))&&!y&&be>.1&&M1()),(be*4|0)!==((be-d)*4|0)&&(t.hud(`<div class="chip">${C1()}</div>${$&&e.status?.($)?`<div class="chip s">${K(e.status($))}</div>`:`<div class="chip s">${k1(be)}</div>`}`),fe())}let a1={};function _1(d){let u=t.input;for(let[g,E]of[["up",0],["down",1],["left",2],["right",3]]){let P=u.hit(g);if(u.held[g]?(a1[g]=(a1[g]||0)+d,a1[g]>.38&&(P=!0,a1[g]-=.09)):a1[g]=0,e.hand){if(u.held[g]){B=B||{x:s.width/2,y:s.height/2,on:!1};let N=d*s.width*.42;B.x=q(0,Ae(s.width,B.x+(E===3?N:E===2?-N:0))),B.y=q(0,Ae(s.height,B.y+(E===1?N:E===0?-N:0))),B.on&&k(B.x,B.y,Oe+3)}}else P&&k(0,0,Pa+E)}if(u.pad&&e.pad){let g=i1("#tray .np")?.children.length||1;u.hit("rb")&&(oe=(oe+1)%g,Ne()),u.hit("lb")&&(oe=(oe+g-1)%g,Ne()),u.hit("a")&&ne(i1("#tray .np").children[oe].dataset.k),u.hit("b")&&k(0,0,sa)}else e.hand?(B&&(u.held.a&&!B.on&&(B.on=!0,k(B.x,B.y,Oe)),!u.held.a&&B.on&&(B.on=!1,k(B.x,B.y,Oe+6),fe())),u.hit("a"),u.hit("b")):(u.hit("a")&&(k(0,0,sa),t.sfx("tap"),fe()),u.hit("b")&&(k(0,0,Ca),fe()));u.hit("c")&&Qe(),u.hit("d")&&Se()}let Ne=()=>[...i1("#tray .np").children].forEach((d,u)=>d.classList.toggle("on",u===oe)),t1={},N1=0,ge=0,I=0,c1=null,p1=0;function J1(d){let u=t.w,g=t.h,E=t.dpr;ge=I=0,p1?ge=u*p1-p.x-p.w/2:d&&(u>g?ge=q(0,u*(g<480?.72:.69)-p.x-p.w/2):I=q(64,g*.2-p.h/2)-p.y);let P=[u,g,E,p.x,p.w,ge,I,G].join();if(We===P)return;We=P,He=document.createElement("canvas"),He.width=u*E,He.height=g*E;let N=He.getContext("2d");N.setTransform(E,0,0,E,0,0),a.paint(N,u,g);let Y=N.createRadialGradient(u/2,g/2,Math.min(u,g)*.42,u/2,g/2,Math.max(u,g)*.72);Y.addColorStop(0,"rgba(4,4,30,0)"),Y.addColorStop(1,"rgba(4,4,30,.4)"),N.fillStyle=Y,N.fillRect(0,0,u,g);let J=p.pad,le={x:p.x+ge-J,y:p.y+I-J,w:p.w+J*2,h:p.h+J*2};c1=document.createElement("canvas"),c1.width=He.width,c1.height=He.height;let Te=c1.getContext("2d");Te.setTransform(E,0,0,E,0,0),pa(Te,le.x,le.y,le.w,le.h,g<480?9:14,{a:b[0],b:b[0]})}function x1(d,u,g){if(!G){d.fillStyle="#241a22",d.fillRect(0,0,t.w,t.h);return}if(g.mode==="end"&&l._g_tick(Ae(.05,u)),J1(g.mode==="menu"),d.drawImage(He,0,0,t.w,t.h),f||(r+=u),d.save(),a.live(d,t.w,t.h,r),d.restore(),d.drawImage(c1,0,0,t.w,t.h),d.drawImage(s,p.x+ge,p.y+I,p.w,p.h),B&&e.hand){let E=p.x+B.x/p.k,P=p.y+B.y/p.k;d.lineWidth=6,d.strokeStyle="#1d1219",d.beginPath(),d.arc(E,P,B.on?11:16,0,7),d.stroke(),d.lineWidth=3,d.strokeStyle="#ffd23f",d.stroke()}y&&!y.sent&&y.t>.12&&(d.strokeStyle="#ffd23f",d.lineWidth=5,d.beginPath(),d.arc(p.x+y.a/p.k,p.y+y.b/p.k,34,-ia/2,-ia/2+ia*2*y.t/.42),d.stroke())}let n1="",Ee=[],H1=()=>{S1();let d=H();j("g_solve","string"),n1=j("g_text","string")||"?",H()!==d&&k(0,0,117),l._g_tick(1);let u=we(),g=u*3/2|0;Ee=[],n1.replace(/\n+$/,"").split(`
`).forEach((E,P)=>[...E].forEach((N,Y)=>{N!=="*"&&Ee.push([g+Y*u+u/2,g+P*u+u/2])}))},W1=()=>{for(let d=0;d<12&&Ee.length;d++){let[u,g]=Ee.pop();if(l._g_state()===0){let E=H();ae(u,g,Oe),E===H()&&j("g_text","string").includes("*")&&(ae(u,g,T1),ae(u,g,Oe))}}Ee.length||(n1="")};function q1(d){if(_===2){_=0,Qe();return}if(_)return;ke++;let u=ie(d.seed*977+ke);if(ke<60+(1-d.s)*900){if(ke%22===0){let g={x:p.x+u()*p.w,y:p.y+u()*p.h,b:0};e1("down",g),u()<.5&&e1("move",{x:p.x+u()*p.w,y:p.y+u()*p.h,b:0}),e1("up",g),e.pad&&u()<.6&&ne(i1("#tray .np").children[u()*y1|0].dataset.k)}return}if(!(ke%6)){if(e.engine==="Mines"&&ke<2600){n1===""?H1():W1();return}if(e.finish){e.finish({E:l,g:j,key:k,bd:s,B:p,pointer:e1,SEL:sa,CU:Pa,bot:ke,click:ae});return}if(!D){S1(),D=!0;let g=j("g_solve","string");g&&console.error("solve: "+g),l._g_tick(1),D=!1}}}let o=e.lv.flatMap((d,u)=>d.map(()=>({chapter:e.ch[u]}))),c=(d,u)=>()=>[p.x+d*p.w,p.y+u*p.h],h=d=>{if(d.t<(d.ck||0))return!1;d.ck=d.t+.25;let u=H();return d.i0!==d.i?(d.i0=d.i,d.v0=u,!1):u!==d.v0},m=()=>t.input.touch,A={"branch-line":[{say:()=>m()?"Start at A and drag. The track follows your finger.":"Start at A and drag. The track follows the mouse.",after:.8,at:c(.195,.195),to:c(.558,.195),done:h},{say:"The number\u2019s how many squares in that row get track. This one wants 4.",after:.6,at:c(.923,.195),done:d=>d.t>6.5},{say:"Now find your way down to B. Went wrong? Drag back over it, or tap a rail to lift it.",done:d=>d.t>7}],"camp-rules":[{say:"Every tree gets one tent, right beside it. Tap here to pitch one.",after:.8,at:c(.121,.119),done:h},{say:"The number\u2019s how many tents are in that row. 0 means none at all, so you can rule those out.",after:.6,at:c(.919,.244),done:d=>d.t>7},{say:()=>m()?"Two tents never touch, not even at the corners. Hold a square to mark it as just grass.":"Two tents never touch, not even at the corners. Right click a square to mark it as just grass.",done:d=>d.t>7}],"island-hopper":[{say:"Drag from this island to that one, and you\u2019ve built a bridge.",after:.8,at:c(.328,.495),to:c(.8,.495),done:h},{say:"It says 2, so it wants another. Do that again.",after:.8,at:c(.328,.495),to:c(.8,.495),done:h},{say:"Give every island as many bridges as its number. They can\u2019t cross, and it all has to join up.",done:d=>d.t>7}],"knot-again":[{say:"Drag a dot, and its lines come with it.",after:.8,at:c(.5,.073),to:c(.2,.5),done:d=>d.t>.6&&!y&&h(d)},{say:"Keep going till no two lines cross. Start with the dots that have the most lines.",done:d=>d.t>7}],"mind-your-step":[{say:"Tap anywhere to start digging. The first one\u2019s always safe.",after:.8,at:c(.5,.5),done:h},{say:"A number says how many mines are touching that square.",done:d=>d.t>6.5},{say:()=>m()?"Sure there\u2019s one hiding somewhere? Hold that square to put a flag on it.":"Sure there\u2019s one hiding somewhere? Right click it to put a flag on.",done:d=>d.t>7}],"paint-spill":[{say:"Your patch starts in this corner. Tap a colour that\u2019s touching it.",after:1.2,at:c(.586,.119),done:h},{say:"See? Your patch turned that colour, and the ones it touched joined in. Fill the whole floor before you run out of moves.",done:d=>d.t>8}],"slippery-business":[{say:"You\u2019re the ball. Tap just above it to push it that way.",after:.8,at:c(.558,.307),done:h},{say:"You slide till a wall or a ring stops you. Get every gem, and don\u2019t slide into a mine.",done:d=>d.t>8}],turntable:[{say:"Tap where four tiles meet, and they all turn together.",after:.8,at:c(.373,.37),done:h},{say:"Get all the 1s along the top, then the 2s, then the 3s.",done:d=>d.t>7}]},v=d=>()=>`#tray [data-t=${d}]`,C=d=>()=>i1(`#tray [data-t=${d}]`)?.disabled===!1,w={"branch-line":[[8,"Bigger maps",["Start with the rows and columns that are nearly full. If a number\u2019s the same as the squares left, fill them all.","When a row has all its track, nothing else goes in it. Mark the rest as no track."]]],"camp-rules":[[8,"Working it out",["Mark the squares round every tent as just grass, because no other tent can touch it.","A row that\u2019s got all its tents? Everything left in it is grass."]]],"island-hopper":[[4,"Working it out",["Start with islands that haven\u2019t got a choice. A 4 in a corner needs two bridges each way.","Done with one? Tap it and it locks, so you can see what\u2019s left."]]],"knot-again":[[4,"Bigger knots",["Pull the corners out into a big ring first. Then sort out the middle.","A dot with only two lines can go nearly anywhere, so leave those till last."]]],"mind-your-step":[[4,"Clearing faster",["When a number has all its flags down, tap it. Everything else round it gets dug for you.","A 1 on a corner with one square left to dig? That\u2019s your mine. Flag it."]]],"paint-spill":[[4,"Bigger floors",["Look two moves ahead. Which colour gets you to the most new squares?","Go for the far corner first, and tidy up behind you after."]]],"slippery-business":[[4,"Bigger ice",["Corners count too, so you\u2019ve got eight ways to go. Tap beside the ball, on the slant.","A ring stops you dead. Use them to turn where there\u2019s no wall."]]],turntable:[[4,"Numbers in order",["Now it\u2019s 1, 2, 3 along the top, then 4, 5, 6. Do the top row first.","Once a row\u2019s right, turn only the blocks under it."]],[12,"Arrows",["See the arrows? The number has to be in the right place and the right way up.","Turn the same block four times and it\u2019s back where it started, so you can always undo a turn by hand."]],[16,"Big turns",["These blocks are three by three. Tap the middle of one, and nine tiles turn at once.","The middle tile of a block never moves. Use that."]]]},z=[{l:1,name:"Undo, and changing your mind",steps:()=>[{say:e.slug==="knot-again"?"Move any dot. It doesn\u2019t matter if it\u2019s wrong.":"Have a go at anything. It doesn\u2019t matter if it\u2019s wrong.",after:.8,...e.slug==="knot-again"?{at:c(.5,.073),to:c(.36,.4)}:{},done:d=>C("undo")()&&d.t>.6&&!y},{say:"Changed your mind? This takes it back.",at:v("undo"),done:d=>{let u=l._g_undo();return d.u0??=u,d.u1||!u||ce>(d.n0??=ce)}},{say:"And this puts it on again.",at:v("redo"),done:d=>d.t>5||!C("redo")()&&d.t>.8},...e.mark?[{say:()=>`This changes what a tap does, to \u201C${e.mark}\u201D. Press it, and press it again to go back.`,at:v("mark"),done:d=>{let u=x;return d.m0??=u,u!==d.m0&&(d.mm=1),d.t>9||d.mm&&u===d.m0}}]:[],{say:"This one shows you the answer. You won\u2019t get stars for that go, so keep it for when you\u2019re really stuck.",at:v("eye"),done:d=>d.t>6.5}]},...(w[e.slug]||[]).map(([d,u,g])=>({l:d,name:u,steps:()=>g.map((E,P)=>({say:E,done:N=>N.t>4+E.length*.03&&(P>0||l._g_undo()>0||N.t>14)}))}))];t=new ba({slug:e.slug,name:e.name,hook:e.hook,learn:z,guide:(d,u)=>d!==0||!u&&(t.meta.stars?.[0]||0)>0?null:A[e.slug]||null,material:"gloss",vars:{t1:n.hue[0],t2:n.hue[1],go1:n.hue[0],go2:n.hue[1]},what:"a puzzle game",how:[...e.how,...e.mark?[`On a touch screen, hold your finger on a square for \u201C${e.mark}\u201D.`]:[],"Three stars: solve it, in one sitting, with 3 undos or fewer. The clock is only there for you."],controls:[[e.act||"Play","Left click or drag","Tap or drag","A"],...e.mark?[[e.mark,"Right click","Hold, or the button","B"]]:[],["Move around","Arrow keys","","D-pad"],...e.pad?[[e.pad==="digits"?"Numbers":"Choose",e.pad==="digits"?"1|9":[...e.pad].join("|"),"Buttons below","LB|RB"]]:[],["Undo, redo","U|Y","Buttons below","X|Y"],["Pause","Esc","Pause button","Start"]],keys:{" ":"b",u:"c",y:"d"},music:e.music??{beat:680},levels:o,spotName:d=>d<0?"your puzzle":null,step:r1,draw:x1,pointer:e1,robot:q1,resize(){l&&he()},menu:[{name:"Today\u2019s puzzle",icon:"M4 6h16v14H4zM4 10h16M8 3v5M16 3v5",go(){O="day",Fe=!0,t.start(-1)}},{name:"New ones for ever",icon:"M4 4h7v7H4zM13 13h7v7h-7zM13 4h7v7h-7zM4 13h7v7H4z",go(){t.card({title:"How big?",buttons:[...e.ch.map((d,u)=>[d,()=>{O="rnd",Q=u,Fe=!0,setTimeout(()=>t.start(-1),0)},""]),["Not now",null,""]]})}}],challenges:[{t:"Solve 5 puzzles",if:(d,u)=>(u.n||0)>=5},{t:"Solve one without a single undo",if:d=>d.win&&d.un===0&&d.lv>=4},{t:`Finish every \u201C${e.ch[2]}\u201D level`,if:(d,u)=>[8,9,10,11].every(g=>u.stars[g])},{t:"Come back 3 days in a row for today\u2019s puzzle",if:(d,u)=>(u.streak||0)>=3},{t:"Three stars on all of the last chapter",if:(d,u)=>[20,21,22,23].every(g=>u.stars[g]===3)}],async init(d){await new Promise((u,g)=>{if(window.GSPuzzles)return u();let E=document.createElement("script");E.src="engine/puzzles.js",E.onload=u,E.onerror=()=>g(new Error("engine")),document.head.append(E)}),l=await window.GSPuzzles({H:b1,locateFile:u=>"engine/"+u}),i=l.ccall,s1(e.lv[0][0]),window.puz={get dbg(){return{over:_,used:D,mark:x,mineMap:n1.length,mq:Ee.length,hold:!!y,bot:ke}},film(u){let g=e.engine==="Mines",E=g?.3:e.engine==="Flood"?.62:.42;if(!(u<1.1)){if(!t1.on){if(t1.on=u,g){H1();let P=[s.width/2,s.height/2];Ee.sort((N,Y)=>Math.hypot(Y[0]-P[0],Y[1]-P[1])-Math.hypot(N[0]-P[0],N[1]-P[1]))}else j("g_solve","string");t1.n=0}if(u-t1.on>t1.n*E)if(t1.n++,g){let P=j("g_text","string").split(`
`),N=we(),Y=N*3/2|0,J;for(;(J=Ee.pop())&&P[(J[1]-Y)/N|0]?.[(J[0]-Y)/N|0]!=="?";);J&&(ae(J[0],J[1],Oe),t.sfx("tap"))}else k(0,0,Ca)}},shift(u){p1=u},E:l,g:j,P:e,get B(){return p},get loaded(){return G},snap:H}},start(d){let u=!Fe&&G&&d<0;d>=0?s1(e.lv[d/4|0][d%4]):O==="day"?s1(e.day[v1()%e.day.length]):u?(l._g_restart(),Ze(),he()):(U1(e.pre[Q]),s1(H())),Fe=!1},state(){return _===1||_===3||!G?null:{v:H(),k:O,rp:Q,sit:0,un:ce,time:E1(be),id:G.startsWith("SAVE")?"0":G,m:x?1:0}},load(d){if(typeof d.v!="string"||d.v.length<20||typeof d.id!="string"||!d.id||(j("g_open","number",["string"],[e.engine]),l._g_presets(),j("g_load","string",["string"],[d.v])))return!1;G=d.id,O=d.k==="rnd"?"rnd":"day",Q=Ae(5,q(0,d.rp|0)),Ze(),re=0,ce=q(0,d.un|0),be=q(0,+d.time||0),x=!!d.m&&!!e.mark,he(),fe()},status:()=>t.level<0?O==="day"?"You\u2019re in the middle of today\u2019s puzzle.":"You\u2019re in the middle of one.":`You\u2019re on ${C1()}.`,nice:()=>!y&&Me>1,demo(){Fe=!0}});let V=t.pause;return t.pause=()=>{window.game?.mode==="play"&&(re=0),V()},t.boot(),t}var Ma={lv:[[`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :1:6
CPARAMS :1:6
SEED    :15:306276414339641
DESC    :43:0-1,0-3,0-5,1-3,1-4,1-5,2-3,2-4,2-5,3-4,4-5
AUXINFO :110:68af4fec088178e539c956217e0d196a1a11d631176efa2eabc2735962c669e4e2d4b0ca246c9b8bee2bc9db082be74f399a8113db331e
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :1:6
CPARAMS :1:6
SEED    :15:807581743901897
DESC    :39:0-1,0-2,0-3,0-4,1-2,1-4,2-3,3-4,3-5,4-5
AUXINFO :110:91cee321d8be5991be33ba288ce024e2fced2c7dfcd87a5c0fa696cf4fe9e751070be69ec09c3becf29ee2c37c6a422480f43070ced941
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :1:6
CPARAMS :1:6
SEED    :15:517387796727555
DESC    :35:0-1,0-3,0-4,0-5,1-3,1-4,2-3,2-5,3-5
AUXINFO :110:e542b19aa7692aa7becbc88c92eba1192096877570b74ae4287e14b1f7ef2e5cdb2a9a5cdf382cabad5f921acbe8badbc57903acbf4271
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :1:6
CPARAMS :1:6
SEED    :15:965801145965554
DESC    :43:0-1,0-2,0-4,0-5,1-3,1-4,1-5,2-3,2-4,2-5,3-4
AUXINFO :110:4f1ecc3dc5e6c83e085c4869ceee097cb9375440f7c9a7643a481cff523363b6ff42432d71d37e55eb621d0fc693ecc11715d563bfde58
NSTATES :1:1
STATEPOS:1:1
`],[`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :1:9
CPARAMS :1:9
SEED    :15:329212488806721
DESC    :63:0-3,0-4,0-6,0-7,1-2,1-4,1-5,1-8,2-5,2-6,2-8,3-7,4-5,4-7,5-6,6-8
AUXINFO :164:3147bdb514b6f3a01df5a98f91b81cf6b64173d8c9fc6da8f21e495c76a1aa49b8167e044cea9522de203a54ed3415457951cf4649e7a5fa53b92e82a9ce07a18a546ff6440e1a5405175ac200a32407d16a
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :1:9
CPARAMS :1:9
SEED    :15:689915336762427
DESC    :55:0-2,0-5,0-8,1-2,1-4,1-8,2-8,3-4,3-6,3-7,4-6,4-7,5-7,7-8
AUXINFO :164:6dc3b7458c418dc3d37593834b86dd46ecae115038d3c217fe9f68a69a0bbda089699a9c00323a71933255bb68f3f80d10a91580e4a93a9dc004c55cd8a76bd76dc32c8fdcd313d5135449fdd826c20aeb50
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :1:9
CPARAMS :1:9
SEED    :15:138191230677107
DESC    :63:0-2,0-3,0-5,0-8,1-2,1-6,1-7,1-8,2-3,2-7,3-7,4-5,4-6,5-8,6-7,6-8
AUXINFO :164:75b13364b1cbefcd025723f0abb8c1281598c11b0b8781e509ab456ef6f6f9711aacd65ea14e1adae20c1daba0a014cc6990c8cd125c2d552c0ca85dd9a5d0e72ec441fc009da2bcf7878449a8ba5e4a2ddf
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :1:9
CPARAMS :1:9
SEED    :15:417679272931487
DESC    :59:0-2,0-4,0-5,0-6,1-3,1-7,1-8,2-4,2-7,2-8,3-5,3-6,3-8,5-6,5-8
AUXINFO :164:6f3cff6a3a03698c38934d7e4e341bf4a0d1bfb182fc1ec41644a19e9e15f548b7cc50fae66fd59239d0a36ea4d3af6e50046de18ff6cb81385af632c6646c595a4a9476bd4d12115a402965c7eb8cc97378
NSTATES :1:1
STATEPOS:1:1
`],[`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:13
CPARAMS :2:13
SEED    :15:364018518398472
DESC    :102:0-1,0-2,0-6,1-4,1-7,1-8,2-8,2-9,2-11,3-5,3-10,3-12,4-6,4-12,5-10,5-11,6-9,6-12,7-8,7-11,8-11,9-10,9-12
AUXINFO :250:1e1349943af210dcc1b11cce63323df8df89f30dd2d32f09fbd7d38d7a9ec5e8eb32f846492ca12b30de05d138f914d617050faa59b38a5b9a5cc1b686f67a9b4a33f76b4e5b8ba61b207625e17036cbae8ffecbae37122e301bf7d61c1242a972113154f84c9e115fc1cc11f9b59ba88e364f0373ca69471b6545c185
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:13
CPARAMS :2:13
SEED    :15:542274369939137
DESC    :98:0-1,0-4,0-10,1-2,1-11,2-11,3-6,3-7,3-9,3-12,4-6,4-10,4-12,5-7,5-8,5-9,5-11,6-10,7-8,7-9,9-12,11-12
AUXINFO :256:f7ea791390b305d230468fa3ab3508e41659a28b24ce246cb7074c5e5a41cfe97d113ab0bca684ba3e5589b2388358ebae429dc8447cb5eaf81fe6a1210b7159e194715b5336f6740aa7c3c40d2e307323dae3a47b3ac8228502f3f379d560a589b50f4df4026152197f90fa3d98fe497e2ddce7fbde34f5b8d93792837cdc8d
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:13
CPARAMS :2:13
SEED    :15:375834169664418
DESC    :97:0-4,0-7,0-10,0-11,1-2,1-6,1-8,2-4,2-8,2-11,3-5,3-9,3-10,3-12,4-7,4-11,5-7,5-9,5-12,6-8,7-12,10-12
AUXINFO :254:f6206baef2ac8597f94a322b2171628156e6de40fd4c90cbee4466a89af20ce54612c62f5cd296d41d82e1ebd1528d5017f7cfbc2b628f4e4aa74bf743098d063bcd0157f83cb96072e69b203aab795852259b384fa7d9c3f805af91a2109c3d9ee6ac9f3fbbf80be603f244107879cd3f2d996687331c363fbc5e48fede39
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:13
CPARAMS :2:13
SEED    :15:653853029068802
DESC    :100:0-1,0-4,0-5,0-12,1-3,1-7,1-8,2-5,2-6,2-10,2-12,3-4,3-7,3-9,4-6,4-9,5-12,6-9,6-10,7-11,8-11,8-12,9-10
AUXINFO :248:8223574a21826377db1a88ec00b290d31e5551d50e06e7655bcb623321ed676e846e431984c43ba12f091717db53ad2646c8c0b5d445b40ec5a193309c4e15dc0bb021b0d3852f0092e6263f5bb72e4e486f5be60dffa78e704be240b86f6c4c60c40ca9ee0ca3620655dede6e155f7ac14b940bd3109657bc539754
NSTATES :1:1
STATEPOS:1:1
`],[`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:18
CPARAMS :2:18
SEED    :15:256811607742588
DESC    :165:0-7,0-10,0-15,0-16,1-2,1-5,1-8,1-12,2-5,2-8,2-10,3-6,3-9,3-13,3-14,4-7,4-12,4-13,4-17,5-9,5-11,6-14,7-16,7-17,8-10,8-15,9-11,9-14,10-15,11-14,12-15,13-16,13-17,16-17
AUXINFO :362:32180b549a62a2d0d369283ae7fc7324ded878060f3fce062181219455c459b291c6c21de8165748b48bc482311d0bdb066df13bc8e2648264bcee641e52960c9eb64ea31dbafbe8aa294b51b70341454b236d92df02a51ed6ef16feaa56811d6119435b0b32c86a6666a85a5fee0a276aea36806670620b70b428de7e105770ada2d9a475873b8101b8a24678472be863a33f16c350bf96cfd262a811eb87944ba3ef52f6deac7defc9b20a86545609bc3dacf618
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:18
CPARAMS :2:18
SEED    :15:930479285287396
DESC    :161:0-7,0-10,0-14,0-17,1-3,1-7,1-11,1-17,2-5,2-6,2-12,3-4,3-9,3-13,4-9,4-13,4-15,5-11,5-15,6-12,6-16,7-8,7-10,8-10,8-13,9-11,9-15,10-14,11-15,12-16,12-17,14-16,16-17
AUXINFO :358:6f5fc42516f4dcd60a2c2b258eff5f924b1cad174816ee6abebdf211fc76403bee2c2ca24b8034a8ef386ab77e352a0fdb03642843015d193d21d4a462869c866f6f2cbe1678b57c6dc41db6cb9cfeec8569ddbc7ba51e7e5906ebddfa601a23157c24c1cef5cfbf5712e2ba17d0d1cdead4b2c8af01eba013ee84dd07a60094e4efcc3c1c11005efab3a65d7bf8e6fc805d43f7755adc4d1334a031606816d06ed14d103961b476a4b909419f25e553540780
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:18
CPARAMS :2:18
SEED    :15:818450861933359
DESC    :155:0-5,0-12,0-13,1-2,1-10,1-11,1-14,2-4,2-8,2-11,3-9,3-10,3-15,3-16,4-8,5-8,5-11,5-13,6-9,6-15,6-16,6-17,7-10,7-14,7-17,8-11,9-15,9-17,10-14,12-13,12-16,15-16
AUXINFO :364:5b8566012768b6b1a163785a5f7645bb86eeccf3a944d6de8c7c6d86d5257b4496cf0ba78d89b2e7418b61290c6c20ec0b7d80938684d8471112a6e9188b175404578f1b8aad7dde5e477f64ab59c9b32ee921f2c53d3fcff0fd35ad3bbb26e89b83aa4c24c2ad421e6cb48bcb02056f5d1321fa88687d4e8beec5cdf1897966c2840dd32eb9da71dba252a81341734e44480bdc14b6f4287d7903934cdb1881313690757d54b7b07197a0e37879c44e65c5cff1c1d5
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:18
CPARAMS :2:18
SEED    :15:836937781313800
DESC    :166:0-2,0-4,0-8,0-11,1-3,1-5,1-14,1-15,2-7,2-8,2-16,3-6,3-12,3-15,4-10,5-13,5-14,5-17,6-9,6-12,6-15,7-10,7-16,7-17,8-11,8-16,9-11,9-12,10-13,10-17,11-12,13-14,13-17,14-15
AUXINFO :364:6c96e734a3cdd82f2ea2eb8e054a5182038bd1b1e60324531e2ddd03b4e331ee0cc393e09178c317c251c8ae9514f465ec7bef24d3004cb12d4345157dce8c8e9d3585c7f21ca51606f1b9fe1230391d39c06e6b6def3f79302c0db0d391619037deae480d397905383d5f9c5239a948891e88c300af78613d0e55a20eda01dd63157b930ed5b1deada015296d3a87e04be113ef76d9dca9b46ae323eed5e3feb266febee5eb0afd718c83a4dc660a01eca60d9869a3
NSTATES :1:1
STATEPOS:1:1
`],[`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:24
CPARAMS :2:24
SEED    :15:516111886514777
DESC    :232:0-2,0-7,0-16,0-17,1-12,1-13,1-15,1-23,2-5,2-6,2-14,3-4,3-8,3-10,4-5,4-8,4-10,5-6,5-10,6-14,7-12,7-16,7-21,8-13,8-23,9-11,9-14,9-17,11-14,11-17,12-22,12-23,13-15,13-23,15-18,15-22,16-19,16-21,17-19,18-20,18-22,19-20,19-21,20-21,20-22
AUXINFO :506:ba5eba35fe85b3a79eba4ad3bc01fce6e369e44608eb515275c5ac0b78211827f7685de23a10d4a9bc252d3c5f5f01e0941642ef958276534ebcf4896ff2371e4540191cd3e364f955a2ac297e00db8aef981bf0f8e86a848b4762b071082cd2d9eae3efe21cf5210cc1560757460e3139458ba6834b63489c4f89a666e2e9984ce53437a96f8a0ad658441c0512f5454cbb068db6e694fe7bbe46e83d8353988bff3a63a3235046ffaff5f444f6ab60ba32cfded02f1bdae4cc0ee396faa81b31338961ca815e660ae4d05115488e2b6e9385fa24e1213faec1c6fdd767307827a39a5c87d6d02c46bd31b41ac42290e7d2a5e8ea48436dba2045cf07
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:24
CPARAMS :2:24
SEED    :15:473203780478661
DESC    :228:0-1,0-7,0-17,0-23,1-9,1-16,1-17,2-7,2-18,2-20,3-6,3-7,3-13,3-20,4-10,4-22,5-11,5-15,6-13,6-22,6-23,7-20,8-9,8-16,8-17,8-18,9-15,9-16,10-13,10-14,10-22,11-15,11-23,12-14,12-19,12-21,13-22,14-19,14-20,15-23,16-17,18-19,18-21,19-21
AUXINFO :500:59cc251b97008563c6888f00fe427b32a1c9689e0d64549b01ae614961e16edf6d43bc80a3c90666a5d54189c1333d69f6fbf4d899a66ffcbb587e5e8b5b70c2f3ba87305f449fc724f16c1bdae24dbb1e80f049cbc74a733a6bd8fc685e93f69c17ccbb91e69015d6ccd6b545536d7ef6bc9c18724f5e8d32f3dfcbde64c97e02ade0d28c1dbfef3f60616c32da7abeaac3931846ff33cf45d08f97af4578e108be9438684e1ba661bce12729316c8c5871e08165425e149c008372d89ba54378cc263cb55482eb76678a717bb1a8c46bcde19e514e4eb81b09503674b67d0c3cbb23d060b42edd35765f04134e57974be7960ade901aa7ae3c
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:24
CPARAMS :2:24
SEED    :15:931155633403455
DESC    :227:0-8,0-16,0-20,1-10,1-11,1-18,2-11,2-19,2-21,2-23,3-5,3-12,3-16,3-20,4-5,4-6,4-7,4-15,5-12,5-18,6-7,6-8,6-9,7-8,7-20,9-14,9-15,10-11,10-17,10-22,11-17,12-13,12-23,13-16,13-21,13-23,14-15,14-18,15-18,16-20,17-19,17-22,19-21,21-23
AUXINFO :500:e2d28fe9d1a2e3d1a7e1b602c0a7b62f60e1f1eead31dfa344abad303ddb9b5d7015b92bad0c8a3d2b344a7fa47a5d7dd297d44af84a03283d3abe1ea92bc487531a097d69e26dd7eb7e97f81b45998c042efca6055d9f52e6b69de863c254cc92a1012a8f9ef2ec24c67673199e125c6bed6ed7ac251b4047d106a056967e918ee9e069576294c4dd5b8a1b532067b30075e9a037d9c852e55fdf4a0869343c441adf38db75100145418477d10d1fe1089ffb4dd2403d26f52ea007185fcf6c2198bfdca2543d25667134d0d23f874bea038db27607613ca845bf4784273ad0f81ded3c4cb468d321ff902391ceab2334626ceb239f46de5133
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:24
CPARAMS :2:24
SEED    :15:219143884947537
DESC    :226:0-1,0-13,0-18,0-20,1-3,1-6,1-21,2-7,2-11,2-13,2-14,3-6,3-21,3-23,4-10,4-11,4-16,4-19,5-8,5-12,5-22,6-23,7-9,7-14,7-15,8-13,8-21,8-23,9-15,9-20,10-16,10-17,10-19,11-14,11-16,12-19,12-22,13-22,14-16,15-18,15-20,17-19,18-20,21-23
AUXINFO :486:a6b83d645659654deb93aad95cdf4484cd62e874e1a071ac0352b01045c125ffa87cbad28e742946d61f4e8e86cbb6ff9a9a290ae3986194ef363d40d659f320119130a45b07c25bb7df0acb1c6860974218778748844e4192bfeef7ba6f7d57ea3843c40ed6996c5b30dbc1f180e52adcb2cafdd81ecdf198ae674770a886ad0cc0099c38e2e5af3e4d2845710e216c1b76810c9ba362c88bbae68d9a5795376605e97a46860226a37dfbf0ccb8fb356e3a8da4743af60e6341b4f3f082825b13257b3e8bfc3e392bdbbd3e9403072e4c571b5f4fc740bd27f0b2ac7c056433f8066fec808646f26f9b116924346b44c83fc0
NSTATES :1:1
STATEPOS:1:1
`],[`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:30
CPARAMS :2:30
SEED    :15:758823221487031
DESC    :293:0-3,0-16,0-18,1-4,1-7,1-9,2-9,2-11,2-17,2-23,3-18,3-22,4-13,4-23,5-6,5-8,5-15,5-19,6-11,6-13,6-19,7-12,7-26,7-28,8-15,8-19,8-27,9-17,9-23,10-21,10-22,10-24,10-25,11-17,11-20,12-17,12-24,12-28,13-23,14-18,14-22,14-28,14-29,15-27,16-26,18-26,19-20,20-21,20-27,21-24,21-27,22-25,24-29,25-29,28-29
AUXINFO :634:8ee95f7dfa4c78c6777d239cf0aeca754cdc54790f410a77d437aba43505b675976023a830f0b5cfdea49b7bb60af0a271aa1a8e6c8a99d61fc1b938260b9638329097958b7e89fb1f05c29b6a215cc2d4b68008e621b552574331cbe7f73bbeb5fa4c6b4798e01c0cb1940dd1cbaa8ba903d7bbb89f07391d8fd99197e0bd5b0c16376cb7faa563b13998d89ed99b7ef809fbdf5e9aebd5575c968ba04c70af98146982a15b2bd28ab9bfa031e971b98bdbfbeff899b1644625175838d0903a6143f1b70610f0647e3efe4599036aef18edfd4473c11687852651a4ce6806f240dc51a95d61fab509a3a3b9371829a317ef5c91e5a3f29c51569b158788ecd6a04661a206b466f3d91de37a1f63af65e7b0be0b820f79435083f787f207c4dd37dfa796198507a7c014595d29ff85343693df7a97f67cf115aea62667
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:30
CPARAMS :2:30
SEED    :15:428105133524151
DESC    :292:0-11,0-14,0-17,0-22,1-13,1-14,1-18,1-29,2-8,2-9,2-10,2-25,3-5,3-10,3-20,3-28,4-6,4-7,4-24,4-26,5-9,5-10,5-21,6-15,6-23,6-24,7-22,7-24,8-9,8-25,10-16,11-14,11-18,11-19,12-15,12-19,12-21,12-28,13-18,13-21,14-29,15-19,15-23,16-20,16-25,17-27,17-29,18-21,20-26,20-28,22-24,22-26,23-26,23-28,27-29
AUXINFO :620:1e8a908d6772aefb9cb537dc1eb52f3fc77eb93282f433a14f7bcac82ebb790b325c5f420db743cef537779010e0e838490a25a9a5d1d226c55005446e6c4760f8b0bf4282943eb46640e406a5b39a59d57b119a851b89ffd5d9cb28df9ee00b0655a6ba0804079cae6d1e7e3992c6c10f7102b09892a2a08b1d4f5808b1e94a5820179b6c8d0f92268ab7198d8bc26da610f7de48d28f977d825fd056fc13ba97dcd7e0763dcb9cc0d0a9f5d5651f952718c7a14d8a024f3f8640a01999ed00666f218016864da8ba60cd72b2933fe3456d63684de17c75d14b4ee0869dfc35a653f3c7c1d299167db24f41b024492e89af4fe0a6d7b72375049db62e4eba93241ddef2d5dd476a6a9693277acd9b0688d647a7447ede9104fae6b5f78a4fc9bc6b587da8818b7261ca224217b0ef2e6b1887739def
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:30
CPARAMS :2:30
SEED    :15:355103935975924
DESC    :302:0-3,0-4,0-17,0-20,1-6,1-7,1-14,1-15,2-12,2-15,2-19,2-24,3-16,3-22,3-28,4-8,4-12,4-22,5-13,5-17,5-18,5-20,6-14,6-29,7-14,7-15,7-24,8-9,8-13,8-17,9-18,9-25,9-27,10-19,10-21,10-23,10-25,11-22,11-24,11-26,11-28,12-22,12-25,13-18,14-29,15-24,16-26,16-28,16-29,17-20,18-27,19-21,19-25,21-23,23-27,26-28,26-29
AUXINFO :634:69d0b0106deb3dd086335a0d7b103df742b75aaf6f5a352d5f979fea9d8a34b4567dac5d77a963174412c4f715c715a5d5926e6fd64c7c31af05e0366e96f63c2dcee777d4ac5ee72f87397de18ac0751aa280003b012334ceb80e172d1646fbc637ea8359f389daeb8ea2eecc9e49572e57e09fdf315beea13db15c7c7ad242e6c08a5d9ea465f67bb6cccf91bca36807803e9bae9edc47b62a26c2f405d66dcf31a47b3c677db162383619bc96d01123fadeb9ba53d82b19391a6840efa964e9323416c17aafd7bec54cfa19412a9c63c06f60863a7fc8c30e6cd460a8b02633f79440f7b9b14e2789272b5405eac4dc7cac7665d1acc1c1bb5e7e876ce114b9cbc3f3afa6e4d2feece3d728d913b0efb6fb0f022c9bb2d32f9a19ad5b14dd17273d6752bab4651d16d7453f6a23f5bc5504d376848f19dc47903c98
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:30
CPARAMS :2:30
SEED    :15:147034824946193
DESC    :293:0-3,0-4,0-10,0-24,1-2,1-5,1-22,2-15,2-26,3-4,3-8,3-24,4-6,4-18,5-12,6-16,6-18,6-29,7-9,7-13,7-21,7-27,8-11,8-12,8-17,9-13,9-19,9-23,10-16,10-24,11-12,11-15,11-22,12-22,13-19,13-26,14-16,14-20,14-28,15-22,15-26,16-28,17-18,17-23,17-27,19-23,19-26,20-25,20-28,21-25,21-27,21-29,23-27,25-29,28-29
AUXINFO :632:d92b4a0afc5ea9512fca8aba78dd8e52354c4110442e33d05470d40a02623708f32eefe1a433f818f54810e803df8586359ba05cb6207a445320d1d3f7fcbae2405186290994517f967c80e09e28f1fdab8e0aef24de084cf135abde519481b56066b317c5d56e62247238e759d6a8de5534576becd2acb9ab7c78bf3a6747a84e2ae86fec3602d019e9261b0f6311489a2cec1669f0ceea6c3dfa717a45fc09ef75d7db32f5d3fa96877780376378f95f8cd474f2c1a33aa07123f4d5ac402c24725ed1bfa4ccc2ff382589f3a9564a8dab38ed6da11310ad9d7947a128c145f46fce74d582996a693350dd4c91c103930bc7982416a53473a2ed94f5cac4e914be8c59ff63933ac42c5b76428d402ecb6d8f1a3415f470cf78597efd0b98a71a9f4d8c5f2512848144bdb078134c96617a13d80bdc314262a1793b
NSTATES :1:1
STATEPOS:1:1
`]],day:[`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :1:9
CPARAMS :1:9
SEED    :15:832954731141044
DESC    :63:0-2,0-3,0-6,0-7,1-2,1-4,1-5,2-6,3-7,3-8,4-5,4-6,4-8,5-8,6-7,7-8
AUXINFO :164:779d8517d1a98e130313a576c70523949f9935b37956fecdc0809fa8377ef83ec5f32f4616e36a7cc43ca9204a43dd4f6e9d212454fc471ecaf35f46b5d59c6bcaad8d0d26f15e29ac87875cc3e1079fa468
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:13
CPARAMS :2:13
SEED    :15:782846771991245
DESC    :102:0-3,0-10,0-11,1-4,1-6,1-8,1-12,2-4,2-5,2-11,3-6,3-10,3-12,4-5,4-7,5-7,5-9,6-8,6-12,7-8,7-9,10-11,10-12
AUXINFO :252:6fbf035d82f927d3f653fee371559003320e294793fccc090aa0f45febb72aa72e91f86b742cb01c933198dc2ebf038b17c459dd39b30cfb89831df7b880cd1f277c911475b529a668b9925441d7337685f0129377ed65b9b8236e778fffedcfa1f63c381494384e8c9aaa2c08743f66548455ea171da2ca9bd07e651c8d
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:18
CPARAMS :2:18
SEED    :15:712397808841346
DESC    :166:0-5,0-7,0-8,0-9,1-4,1-17,2-4,2-11,2-15,2-17,3-10,3-12,3-14,3-15,4-15,4-17,5-7,5-8,5-16,6-8,6-11,6-13,6-16,7-9,8-16,9-10,9-12,10-12,10-14,11-12,11-13,13-16,13-17,14-15
AUXINFO :368:dbd0f110e9277cab7041ce50519a4ff47e85e666027d47570f020231168dd9dd608f3a7783c6b265f3321b9878c362f94b945646ee45c6ecf07fa048f498d7205d3d7d08804f18b3dbb2b86f13150838cf67df5392a5a638c1b3801580205529d7bc08e080e28693031ca8d29f81494ff06fc7f78b1d55f1ce65b0492e03724191d9272c17d16e6652947b2d71212779d7df17226a824cfe8f095c9fa83a3ff6f5bf12cd7d78de49fadc1c6a08b49a6402429312e7b38c48
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :1:9
CPARAMS :1:9
SEED    :15:701732436737422
DESC    :63:0-2,0-4,0-6,0-7,1-2,1-3,1-4,1-5,2-5,2-7,3-4,3-5,5-8,6-7,6-8,7-8
AUXINFO :164:f1c842c9faeb447d1d485bbada86d909c54254e831b420996cf45ccf046806b748e91b8499d9955d960f96bcb336b19b1d5f891171acb880224f89e0607066be35e78bd993838fccef55d1de746127c90918
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:13
CPARAMS :2:13
SEED    :15:655381789033622
DESC    :105:0-4,0-7,0-11,0-12,1-3,1-5,1-9,1-10,2-5,2-8,2-9,2-12,3-4,3-6,3-11,4-6,4-11,5-9,5-11,6-10,7-8,7-12,8-9,8-12
AUXINFO :252:f06c4795b8e5dd75cba988177219fc8fbfee9b4a22b4f7fd094aea89bcaa1e195577993d8807941e5bb6ce0ad78ab0ed065fdb0b180431825149a83841f95a658000d459a4f82df830ae8f4a955393c7d230c107465dbda44eb16a86c5b9fe3657c0629e4cb8597c0e0ff8cc141228cf82698d42cd047b7cb31602faab1e
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:18
CPARAMS :2:18
SEED    :15:759465393272550
DESC    :159:0-1,0-3,0-10,1-2,1-3,1-8,2-5,2-13,2-14,3-4,3-10,4-8,4-9,4-12,5-13,5-14,5-16,6-11,6-12,6-15,7-11,7-14,7-15,7-17,8-9,8-16,9-12,9-17,11-12,11-17,13-16,14-15,16-17
AUXINFO :364:8f2a022acad8a0b2bf232c48d555ba69b75f4f940556e73fa717053dac975d39d57bf185b1b0f62c436c5ef2945e2dbd5c13714cf584a33591e7c202c95956c8ab0a8b54cd9e3562bfb56dfde5c9616b4c83a5a2d3226533d2acb7f9bfd657afb4c51367788bdfce21aae925fdb3ae0c396fa0a44997f449a472407d4c8b42257271e212ced861d4978f7a44e753636850763ae94d658f66ea2cbd6858bc182e055f20dc0c4eb44d8dd9f2a2d25193df4ec50627cb98
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :1:9
CPARAMS :1:9
SEED    :15:436285950265732
DESC    :63:0-3,0-4,0-7,0-8,1-2,1-3,1-6,1-7,2-3,2-6,3-8,4-5,4-7,4-8,5-6,5-7
AUXINFO :164:ede354d0f9c7cfa248a6a0a20755cdf1755cc56e072f60722e15dee968ebb8d10a651c58b604b28fa2e308a563bec5d8ecb2ed5a9f97e0973fc199e2be23337b21bd4e61411c03ecd868a0f2a595d0810db4
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:13
CPARAMS :2:13
SEED    :15:974446232740226
DESC    :97:0-5,0-11,1-3,1-6,1-8,1-11,2-4,2-7,2-9,2-10,3-8,4-9,4-10,4-12,5-6,5-9,5-11,6-9,6-11,7-8,7-10,10-12
AUXINFO :256:3c3c822b32446b776dd6442c7e2abba18da6eac877b0e7f47abc7dba9d91731d47a9e20f59d09e100f316b309f2342c3cc09920343a4b70dc80427fd6964106f6f860a234777e576bd658bc8cf937d357a06e8015273359ba52160aa654ad11c243027d709377d4e992cd73be379c8461c0d1f3b4620651e4f291c62bd8fd041
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:18
CPARAMS :2:18
SEED    :15:774800937746873
DESC    :166:0-2,0-6,0-9,0-14,1-7,1-10,1-12,1-17,2-5,2-7,2-10,3-8,3-13,3-15,4-8,4-10,4-12,4-17,5-6,5-11,6-9,6-11,7-10,7-14,8-13,8-16,9-14,11-15,11-16,12-17,13-15,13-16,14-17,15-16
AUXINFO :362:af4c8c641079bd3c435ce098a455e9325b830716ae8c7cba6bd24bd04594a9a323a5d538d4c73d91b9c606390e1d284a8366f0082fd1fcc3c6b8fb05368f734cc5d72faf716c26822ec4975c17c69c0344cf9b18dbc8fb84f627aa0f10cb2d775d779fb11d72167dcf9a332173d5221af9486eb4207523177ed66ee151e6b75cc9702106e721f02c25116c6e8fd2b756b9ca15c0757a7559f13d814af5e0ce7747160e5d212689beef8c963ef8d18059fcdd54299b
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :1:9
CPARAMS :1:9
SEED    :15:610286672690158
DESC    :59:0-1,0-2,0-4,0-5,1-5,1-8,2-4,2-7,3-6,3-7,4-6,4-7,5-6,5-8,6-8
AUXINFO :164:57dcabc284a5dbebe4865823a5505991dbb3ab56621e8c81101137dccc5710989c299787fad929f25eef2a2b510a881de0b1ede56273ddf83e5d2325d4c5bc4dba66b6f872d612de0096f81c15eb013852e3
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:13
CPARAMS :2:13
SEED    :15:259227552301655
DESC    :98:0-2,0-3,0-5,0-9,1-8,1-11,1-12,2-7,2-9,3-9,3-10,4-6,4-11,4-12,5-7,5-8,5-10,6-10,6-12,7-8,9-10,11-12
AUXINFO :260:c22bc66f3c58f56f21fcf931a2bf6fc5ed6e18c47bb22f2acdd93ab4c0a35d204bed7acd63ebba5ab2978025ec2d110d3923f1ff874ae8fb6c5935d4bef78ffb5bc148ecc32dc9a0260147672a2a211a3d8be394cc0d2e585cfd4a076ebc122ad396678a30bd6847640c8a0be939722e4456de0b44aa36b1e5e6b00591a8eba50c57
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:18
CPARAMS :2:18
SEED    :15:558317800266686
DESC    :161:0-8,0-9,0-14,0-16,1-2,1-5,1-12,2-13,2-15,3-8,3-10,3-13,3-15,4-8,4-10,4-14,5-10,5-12,5-15,6-7,6-11,6-17,7-9,7-11,7-12,8-10,9-11,9-16,11-17,12-17,13-15,14-16,16-17
AUXINFO :358:811340fd9e9920d4f527ebe277dab2be954dc5899248c7da9f6f9a1577167373e5f5df8494526a698f13119c266f2aad752ceeca90c28447b25a3ed074d624466f7677e213448c708f79eb130c35da33ee4db5544c44fa67376b1b1d2bf99b79dcf244e17745e599b50d69bb26efb7fd738efd693c7a67f860a03dc12e86346dad50c278787ec82a6bdbc398fb8c8882c6722992aef863f981871aa789ccc493e38c7575c746e5df2acb646aa712baed462a32
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :1:9
CPARAMS :1:9
SEED    :15:832402713353562
DESC    :59:0-1,0-8,1-2,1-6,1-8,2-3,2-6,2-7,3-4,3-5,3-7,4-5,4-7,5-8,6-7
AUXINFO :164:e66481c6e84533fae746a4c1e7f048ca5245b3038bc13fb1fe856f714998cab113208e79913ff7fdd4072965d4db2068eec8861672fd4ffe681caa1e8c8f83a25b4c75f5ea95926f0d01f862bbbcaa5903e6
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:13
CPARAMS :2:13
SEED    :15:959206152223422
DESC    :101:0-2,0-6,0-8,0-12,1-5,1-10,2-4,2-7,2-8,3-6,3-7,3-10,3-11,4-5,4-8,5-7,5-8,6-9,6-12,7-10,9-11,9-12,11-12
AUXINFO :256:d56599c2ef06242933b8faec35ddb508a0f1e78aafd05727038e938f401bdeaf91591eba944851981c77fadc8f7d62ef089d5b925aa19026a0eae72333693282ca9ba1fd641a4d9e06ebf4562f3de1641c00bbe2a61b04296937e44978afb2a37c637b38d9b0bbae5c2e1f329c88c0cf19f9429c32a68f8029d9e1a11d4a3766
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:18
CPARAMS :2:18
SEED    :15:585812277091872
DESC    :155:0-1,0-3,0-11,1-3,1-4,2-7,2-8,2-9,2-17,3-4,3-6,4-6,4-15,5-8,5-13,5-14,5-17,6-13,6-15,7-9,7-10,8-9,8-15,10-12,10-17,11-14,11-16,12-16,12-17,13-14,13-15,14-16
AUXINFO :356:323b6b65a9ce10cd788c7f0bb55a98da2e9d0b7736b085f2b5c18e086908d395a0393e3109a1fa15723e64568abc48fb1f05b3c1774d6cc259fa70166a295f961ae3de2060a605af02b3a25aa2fd205b764e1957e549b2c353284a6290c8b879859f294695bf4387854b735df69c311451d41fd9aca913be8ddace30e5306b3a75665ac623e8bd42402f085a0dea5702dd6d193df1c95246070780c338dd687171351501134f8b671224a653c61d509ed3e9
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :1:9
CPARAMS :1:9
SEED    :15:130359370906535
DESC    :59:0-1,0-2,0-8,1-7,1-8,2-6,2-7,2-8,3-4,3-5,3-6,3-7,4-5,4-7,5-6
AUXINFO :164:5bcf883afd43be51b4c1870e05e23973354bb8d309bf80037992a8dded9e1798f5013881c4296bb3e50913845b471b220bce51abc66d46b85f3479b323d753e4b1b16734fc2f326951573271988837d8b7d1
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:13
CPARAMS :2:13
SEED    :15:377137849757802
DESC    :98:0-1,0-10,1-9,1-12,2-3,2-4,2-5,3-6,3-11,4-5,4-8,4-11,5-10,6-8,6-11,7-8,7-9,7-10,7-12,8-11,9-10,9-12
AUXINFO :248:57c9e9ae289e61dbfe2e959e23670d4e49d2954bd9446ab0df5532008556789d6b2c3147e0e5877bf200466a40d1220218b9b46313967cbc06588446d08fa1c08655bee2aeebd4f5b39efe4b444ae3358369f4c8bfbed7fe6d3c7cedad6d4786c166521965a80428d3523d82de1b349233692806f9d8383fb8f0647e
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:18
CPARAMS :2:18
SEED    :15:973433499035922
DESC    :165:0-4,0-5,0-10,0-12,1-7,1-10,1-13,1-15,2-7,2-13,2-14,3-8,3-14,3-16,4-10,4-12,4-13,5-9,5-10,5-17,6-9,6-11,6-16,6-17,7-13,7-15,8-11,8-14,8-15,9-12,9-17,11-16,11-17,14-15
AUXINFO :358:86ba6b0dbdb97b35fd3e8550ba04e26efe10d45d69ded46bff966f5df17ffd8842a1c8379c21ec85c89c3e15e51820aaa5dddfda8e1f3315f367eb0d3d59b61b10da6b91639fc769ea49b8aea24e5136ebaa57c147f8feb165e88368e7aefadf87cf9adcf8d0e12ba30761224e09c408a3102fbba58b946339831701b084761276ead0cc21d2fba53666185fd9e4488de2b2133d8cb2741261f0d6245b00c93b4412ac3b9269d25b2f40dc15b4d7e20e2338e7
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :1:9
CPARAMS :1:9
SEED    :15:333183166837550
DESC    :59:0-1,0-4,0-7,0-8,1-4,1-6,1-7,2-3,2-5,2-6,3-6,5-6,5-7,5-8,7-8
AUXINFO :164:dca225daeee54879874870098f7f6549c8c92b02222bacf84b7a0ac7c87db21c78bab5b11082ffd8fc4ea3c0964ea7a1d96c672ec56589a4fc88962331275550a30d6d0565768b64826d01d8a33716aea3b2
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:13
CPARAMS :2:13
SEED    :15:771446451114764
DESC    :97:0-1,0-6,1-6,1-7,2-5,2-6,2-7,2-10,3-4,3-5,3-7,4-9,4-12,5-8,5-12,6-7,8-10,8-11,8-12,9-11,9-12,10-11
AUXINFO :246:2540ddae2b56d12c37f5bb38473e6c279760381e47faddf744d5ff8a60457c57f836cdd38ced36b6a0fb169d9a16e40f5cff886b42a456f572c9268fb12f98719c2f94b7bc47c5c6e956921a779626afaecb49a557cb12f69afe54f7840a149ff9fed107c686e4f82a5a7a32b17f7ec009562f98a0d57ad4ca4a66
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:18
CPARAMS :2:18
SEED    :15:407950597640752
DESC    :160:0-1,0-6,0-13,1-3,1-6,1-8,2-6,2-8,2-9,2-14,3-8,3-13,3-16,4-7,4-11,4-15,5-10,5-12,5-16,5-17,6-8,7-12,7-15,7-17,9-11,9-14,10-16,10-17,11-12,11-14,12-14,13-16,15-17
AUXINFO :366:09ca7d803dfea2027a102e9e8f48e20c113b9e532211900bd334b247b1313ef8ed29dc9d8e16afffb5f62eea6286f871b7fd5e24d5aa979389c34a4398ce2aca67950e8d37ca8dc0a16b307791253f1eb27a30c8af30df89b177c99acc8c30ce396b64c8e2fceead111d290907f2230f267416e92390ce4aa6fa383e5d72d305f03159794501f552fec64a873c5f2be5f70d52ce80377592fad8894165b27d1474244b18fa7d8525909a04d8a59d1ee8242e5a560d14f3
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :1:9
CPARAMS :1:9
SEED    :15:659046846264875
DESC    :59:0-6,0-7,0-8,1-3,1-5,1-7,2-3,2-4,2-6,3-4,3-5,4-6,5-6,5-7,7-8
AUXINFO :164:7e84f70edf668b0332174029eeb1262dd80faad2e6d0cb287906e2e266da48b6786e93ed9a137119975b013bfddb5c3cce3307a1ac358584f9719f22db1b188862ab884abb683b267fa6cee28acbe838a853
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:13
CPARAMS :2:13
SEED    :15:456523331465152
DESC    :107:0-6,0-7,0-10,0-11,1-3,1-4,1-5,1-12,2-7,2-9,2-10,2-12,3-4,3-12,4-5,4-11,5-6,5-8,6-7,6-9,7-9,8-11,10-11,10-12
AUXINFO :246:5f9c2e871570953d28483a3cba63ca668366946f56a69ef529e364545486cfef391af13215f7dc810b364b5a52f869fbdcddef5f42052bc0b35a1496183e3ffed8017390c69a254ad76f8065ed5eee8f4cd90a47692f74f3152ef87d34216ba0d5c4add35a8056574768dc9118eaca49707550c2857f286a3a92dc
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:18
CPARAMS :2:18
SEED    :15:140516636000875
DESC    :151:0-5,0-7,0-9,0-12,1-3,1-8,1-14,1-15,2-4,2-13,3-10,3-14,3-15,4-11,4-13,5-7,5-17,6-7,6-9,6-16,7-17,8-15,8-16,9-12,9-16,10-11,10-14,11-12,12-13,13-17,15-16
AUXINFO :366:fb7af180aaac77199a574788a0c24cb9c66cb4d1196ccbaca71b3c74f62cc2ed61e531834454c1fd83adbd3374c7d9bf990138af602dcb602a29532a269c3fd1e3a12f6cb4638147fec72328694eb07c453c81220304e2d6cd3a8db0516dfb699adc7203422ef72ebba6520ef737acba04a9649c6b24ad8a7899c52e2a73508980bc1b493ae551d0f4b79558db5e5ea7cc309aa3b918d27e21bf450fd7ba1b3945a0fd4e59a057090c3ee8036bca8c9e0a17ce50ccaf91
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :1:9
CPARAMS :1:9
SEED    :15:398548836271304
DESC    :59:0-1,0-3,0-6,0-8,1-2,1-3,1-7,2-4,2-5,2-7,3-7,4-5,4-8,5-7,6-8
AUXINFO :164:8313787f33578162870f15e43716ed4c3e6a46c788f1682c7717e0cc27f44d509b3cb1865ac38a15fb6a943bda6011e64e27db231359fe331890ab30354c2f32bb908612b531d501072647a1db614946b547
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:13
CPARAMS :2:13
SEED    :15:711619384739156
DESC    :110:0-1,0-7,0-8,0-10,1-2,1-7,1-8,2-4,2-9,2-11,3-5,3-9,3-10,3-11,4-6,4-8,4-12,5-6,5-11,6-11,6-12,7-9,7-10,8-12,9-10
AUXINFO :244:22f8f76902ca8d62e898cf63f2a01517d148d9448da67425410c476e13ff36e82fbcc540d7b80e3d58b239df97cda9627a767d8a175a9733109be8881cd5bec339efa843f58d99d4c42e24467a5e8fa25d05e7237124b16c04db73d91140d1b4b24b42b2d71d96c8f7e6f22bdd4dc9ab1c0d04f49d5d879b4f20
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:18
CPARAMS :2:18
SEED    :15:353084697563027
DESC    :155:0-1,0-8,0-9,0-16,1-9,1-12,1-16,2-4,2-5,2-7,3-6,3-11,3-13,3-15,4-5,4-7,4-8,5-6,5-8,6-14,8-16,9-12,9-15,10-11,10-13,10-17,11-13,11-17,12-15,12-17,13-14,15-17
AUXINFO :358:4f45bc6115f57c292e075e9ce5683d42f11875bafedae85fc84dd6f7cb2816ce80cb0e4e848518c66fb4d62b7fea156633ffa1cdbb49b7aea03c9c936045159fd96f3d27af1fbbf4c3f5090f3606ef1270bb02198bc81c2fbc952da667edfe7fd00c7c6a0f3aa71fed556a9a5f29e20211e6f41948c0def86dd4c1ed91cb0eeb945ea9d5ca944df0b522ab3c76bf29bcef82a5c09f943147d20654d1843d16d68eb025006459f9ab495c23a1eb5d72ce67b683
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :1:9
CPARAMS :1:9
SEED    :15:398447345551160
DESC    :63:0-2,0-5,0-6,0-8,1-3,1-4,1-6,2-6,2-8,3-4,3-5,3-7,4-7,5-7,5-8,7-8
AUXINFO :164:c816fc8e4f1ff1856b41e9b3f68dba76832e8a9b1319cf8aa6191da7827233fe2b7de2e3ecf5e73a426a026b195aa6246c471265638faf9c177e7f8037caba191e5ad7c19c68f8037cc8c77ad0502dd5fd52
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:13
CPARAMS :2:13
SEED    :15:472438162522629
DESC    :98:0-7,0-9,0-10,1-4,1-5,1-6,1-9,2-4,2-7,2-8,2-12,3-11,3-12,4-5,4-11,5-11,6-8,6-10,7-8,8-10,9-10,11-12
AUXINFO :252:05346386005775b9aa01ef219710346b84634c4cd907ac6d6966f40ed99bdd836f6f19c62f38522a186da6e26018cc6161bdbad0f3fce8bcdf48014eee646e48dc7e88044063e3c5ee351696a689e0b33aa93f0b933d9f2053ddc7eb74505ae1fedbe0f6431c8c07391849e290c7b1e70f6aa9e7e6087dda8f875a1ae413
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:18
CPARAMS :2:18
SEED    :15:372822849554861
DESC    :157:0-4,0-8,0-12,0-15,1-2,1-12,1-14,2-5,2-14,3-5,3-17,4-8,4-15,5-11,5-13,6-7,6-8,6-9,6-11,7-9,7-10,8-11,9-10,9-16,10-13,10-16,11-14,12-14,12-15,13-16,13-17,16-17
AUXINFO :356:61e8637b65b971af2cd9c90379ca0b275a19ae401ae494fe652814812e2d11f2a5b52fe654b22d5ec15712004db0e4814897ef70b586b6bf7f9bf77214a5cad3db8e8deb5004532be910b7430a94a81c6be2709d9d34bfef51fe294a3a13511d9b1919bfadb69d8b4095b3e7db3c82472508f3c4770e69f07504f91912c97716cbd59e75a1f0cfe7cc81a84f064ff18e062c85f68ca87e1e3cd7886410f8cca2ba0dca080a71a5d903a0f3108af6be952d3c
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :1:9
CPARAMS :1:9
SEED    :15:305293361049990
DESC    :55:0-3,0-7,1-3,1-5,1-8,2-4,2-6,2-8,3-5,3-7,4-6,4-7,4-8,6-7
AUXINFO :164:7736688e1a971a0f625b7664e2d871215b836e0c0adaa30cf81a9e78f9777a64470768cd2b39001effccac9c2680c689134cab0ccc879207a38ce2ccb49fe689848a94108b21c8c54a0b9bb793028d5e0a4a
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:13
CPARAMS :2:13
SEED    :15:114074681900782
DESC    :101:0-1,0-5,0-7,0-12,1-2,1-6,1-9,2-9,2-11,3-4,3-6,3-10,3-11,4-6,4-8,4-10,5-7,5-9,6-8,7-12,8-10,8-12,10-11
AUXINFO :252:60b6b7b1c4dfcdcd65a743ab9adf04a7dc9cebe4e53179622ce1eabe81ffe2632b12d99f687be79e6d2598c3f2b50760e3ee45d0e88d05ea3f4b095aa0ce897ae5c2af2a90ad0cc29a4287ecba718da06240f80037878861e7b97756308acdce562b60fe10090384fa7d9facb5d11dff3288853e1a003a44f29a4c0a14c4
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:18
CPARAMS :2:18
SEED    :15:192081920712545
DESC    :155:0-5,0-7,0-10,0-17,1-4,1-7,1-10,1-14,2-7,2-14,2-17,3-5,3-6,3-9,3-15,4-10,5-9,6-9,6-13,6-15,7-10,8-9,8-11,8-16,8-17,11-14,11-16,11-17,12-13,12-16,13-15,13-16
AUXINFO :370:46459f5c8cac972b32be2d6e2188c48ed5406baeef69c7fa87ff88c524bd6121e7907cb47b8982bb0862d37cd11e87efccfda2228d3e5f8117ab56cf56ddf10f0a5e8770ee28668a1c4c071d0f3400588d02ca97e9ee8653cfaf64be4259e322bd861c7fab9dbf5e37780de99ee7530dc73771f40330891ec0b68ad1eaaf363c2f3f693c902d83a04511c62bce8d1b535b98d5ac884c8d335d55bfc55b9d6d7094b1a5ace21af708b22959b0bb6410584b1a53a43b0ed14cca
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :1:9
CPARAMS :1:9
SEED    :15:484662215074996
DESC    :63:0-2,0-3,0-6,1-3,1-5,1-7,1-8,2-3,2-4,2-6,3-8,4-5,4-7,5-7,5-8,6-8
AUXINFO :164:8dba70a4d74b2b24190d30c45a1ec77e311487d6b017f791926f0397a8f1c2e1d8a7f096595db5e95694021f414113090ad417a08706b2e4ce6c2e328aa4bb3b255d7eb11553873b4b055b9cd5c6adc9ea64
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:13
CPARAMS :2:13
SEED    :15:667951245987894
DESC    :101:0-2,0-7,0-8,0-10,1-4,1-5,1-11,2-3,2-8,2-10,3-5,3-6,3-8,4-9,4-11,5-6,5-11,6-12,7-8,7-9,7-10,9-11,10-12
AUXINFO :250:40f027c8816966c2b091ea9d7cb3d75ae271e1dce36adaf429667a8aeddd3b482dc638fcc42092d9c3ef67591d78cfac47e8c03a17c7ef0a4cd4e60376c8f5ddda027c9ed2020bbdb855927cdd9fcef8596a2f723409e1b39c5dc3fe869aee32d3e22dbe24d775c6240ecadb5d6d67d2c57202be34c716a5541b892167
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:18
CPARAMS :2:18
SEED    :15:661417909339725
DESC    :155:0-1,0-8,0-9,0-13,1-7,1-9,1-11,2-3,2-6,2-8,2-15,3-8,3-11,3-12,4-5,4-6,4-10,4-13,5-6,5-16,6-16,7-11,7-12,8-13,10-13,11-12,12-17,14-15,14-16,14-17,15-16,15-17
AUXINFO :360:bced4c637a7d4b46d3ff164597b13cd8fc243b758fafe89c926f2f2d40e5c57a86b136f534f67db6a1bc5258d65cf4ce070c2eafe3a4fffcfe461482d0ca4fc975e15b633e40cdb0b26beee5cd30463a8812a4b29fdf54af8e42b4fd9bf69ece123851cdc506ac6cd5a02b0497761b735d6f372e630ffadee90da8f73699d72b69d363383de78f68be386f0692a411370e014c1ca26196193eabf989640cacddfdec8d31901804c52893c21d0cebe48f8d66d06a
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :1:9
CPARAMS :1:9
SEED    :15:193131099774147
DESC    :59:0-2,0-4,1-3,1-5,1-6,1-8,2-4,2-5,3-4,3-5,3-6,4-7,6-7,6-8,7-8
AUXINFO :164:6a66d9a5f533c9b1173cd4aa50c39618d0d2d6ec12e668571f822c2d920d4578118bfaac7120e10bcfcc53578e1747b92db60c3bfe4e8be69f380fb488390dd92c759c7115c202d6a362eff52d453b847b89
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:13
CPARAMS :2:13
SEED    :15:563733415996519
DESC    :96:0-1,0-4,0-10,1-2,1-5,1-12,2-3,2-5,2-11,3-6,3-9,3-11,4-6,4-10,5-7,5-12,6-9,6-10,7-8,7-11,8-9,8-11
AUXINFO :250:158bc2bd661e4be2ab161f1cc39ab81a93dd9b881b96adbd082ac74f1c32c0ca10f57373f565f529456a1161bc5ced20a3c63ab0db9a31f1435449880649a906ce22589bda40440dd47b667effacc2041c8cbf5626d0e907d2dd454f40585ebb3cd53cf715a9c3d4cb1a39637b3e556b09d8e804499e664ba337f5ce17
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :2:18
CPARAMS :2:18
SEED    :15:110396147038670
DESC    :160:0-5,0-9,0-16,0-17,1-2,1-4,1-10,1-15,2-10,2-13,2-14,3-4,3-7,3-8,3-15,4-8,4-15,5-6,5-12,5-17,6-7,6-9,6-12,7-12,9-10,9-13,10-15,11-14,11-16,11-17,13-14,13-16,14-16
AUXINFO :360:16a9c98d3cfb162069da0e92fb6ad9d3476e03d91609c67fdebbeb8edd51900bd54110662319ed2a558f767e9f49365a6c8e997f12af66deb28d011b4b2911d7cd4241448f6f97e25d4df9f149dbc04ac31ff0c47ffd3e0f68458cb72c0e440b25bd200edcecf1455e22c4ffb8ca8fb36da7e06bdcc3c2f17c49d92beab7d7b0ed515d22ea68e6da89e710ce67113aa01394f05e11c872ce012a2fea1156e4b70d16b88b0d1f2fbf39a6f44190e75aed2c2e0d3b
NSTATES :1:1
STATEPOS:1:1
`,`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
VERSION :1:1
GAME    :8:Untangle
PARAMS  :1:9
CPARAMS :1:9
SEED    :15:613042328700452
DESC    :63:0-1,0-3,0-7,1-5,1-6,1-7,2-3,2-4,2-5,2-8,3-4,3-6,4-8,5-6,5-8,6-7
AUXINFO :164:ffc2bcf149f5fc37d415e7be4d4276f6438a57665c836c817db66f6c28effb9c46d386aba345a3951644830a8e954954d1b1a9ebc97593ff10c7e5d1d0ecdb657047d9de439a48f499694ac7ba4f39562ab2
NSTATES :1:1
STATEPOS:1:1
`]};ka({slug:"knot-again",engine:"Untangle",name:"Knot Again",hook:"Move the dots until no lines cross.",material:"chalk",ink:["#ffe27a","#24443c"],paper:"#fff3d6",pre:["6","9","13","18","24","30"],ch:["Shoelace","Headphones","Garden hose","Fishing net","Spaghetti","The box of cables"],how:["Drag a dot and its lines come with it.","Keep going until no two lines cross.","Start with the dots that have the most lines, and give them room."],act:"Move a dot",hand:1,won:"Not a knot left",...Ma});
