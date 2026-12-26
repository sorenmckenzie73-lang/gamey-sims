var T=e=>document.querySelector(e),s1=(e,n,a)=>e<n?n:e>a?a:e,N1=(e,n,a)=>{let f=document.createElement(e);return n&&(f.className=n),a!=null&&(f.innerHTML=a),f},Y=e=>String(e??"").replace(/[&<>"]/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[n]),ne=e=>()=>{e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296},Z1='<svg viewBox="0 0 24 24" width="38" height="38"><path stroke-width="2" d="M12 1.800l3.100 6.600 7.100.9-5.200 5 1.300 7.200L12 18l-6.300 3.500L7 14.300l-5.200-5 7.100-.9z"/></svg>';function Q1(e){let n=e.slug,a="gs-"+n+"-",f=window.GSPass,i=document.body,t=this,o={get(c,h){try{return JSON.parse(localStorage.getItem(a+c))??h}catch{return h}},set(c,h){try{return localStorage.setItem(a+c,JSON.stringify(h)),!0}catch{return!1}}},d=c=>{let h=7;for(let g=0;g<c.length;g++)h=Math.imul(h,31)+c.charCodeAt(g)|0;return h},l=c=>{try{return c&&typeof c.t=="string"&&d(c.t)===c.c&&Number.isFinite(c.at)&&JSON.parse(c.t)!==void 0}catch{return!1}};t.save={get(c,h){let g=[0,1].map(E=>o.get(c+E,null)).filter(l).sort((E,A)=>A.at-E.at);return g.length?JSON.parse(g[0].t)??h:h},put(c,h){let g=JSON.stringify(h),E=[0,1].map(C=>{let M=o.get(c+C,null);return l(M)?M.at:0}),A=E[0]>E[1]?1:0;return o.set(c+A,{at:Math.max(...E)+1,c:d(g),t:g})}};let s=c=>c&&typeof c=="object"&&!Array.isArray(c)?c:{},r=t.meta={stars:{},done:{},sound:1,music:1,shake:1,...e.meta||{},...s(t.save.get("meta",null))};r.stars=s(r.stars),r.done=s(r.done),t.saveMeta=()=>t.save.put("meta",r);let S=e.material||"wood",v=matchMedia("(pointer: coarse)").matches,_='<button class="x" data-a="cx" aria-label="Close">\xD7</button>',I=e.levels,D=e.challenges||[];document.title=e.name+(f?" | Gamey Sims":""),i.classList.add("gm"),i.dataset.mat=S;for(let c in e.vars||{})i.style.setProperty("--"+c,e.vars[c]);v&&i.classList.add("touch");let J=(e.menu||[]).map((c,h)=>`<button class="lnk" data-a="own${h}"${c.icon?` style='--i:url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${c.icon}"/></svg>`)}")'`:""}>${Y(c.name)}</button>`).join("");i.insertAdjacentHTML("afterbegin",`<main id="stage"><canvas id="c" aria-label="${Y(e.name)}, ${Y(e.what||"a game")}" tabindex="-1"></canvas>
<section id="menu" hidden><div class="mbox">${f?'<a class="brand" href="./"><img src="img/logo.svg" alt="" width="34" height="34">Gamey Sims</a>':""}<h1 style="color:${e.ink?.[0]||"#ffd23f"};--ol:${e.ink?.[1]||"#221420"}">${Y(e.name)}</h1><p class="big">${Y(e.hook||"")}</p><div class="go2"><button class="btn go" id="cont" data-a="cont" hidden>Carry on</button><button class="btn go start" id="gob" data-a="go">Play</button></div><p class="sm" id="own"></p>
<span class="ln">${I?'<button class="lnk" id="lvb" data-a="levels">Levels</button>':""}${J}${D.length?'<button class="lnk" id="chb" data-a="chal">Challenges</button>':""}<button class="lnk" data-a="how">How to play</button>${f?'<button class="lnk" id="key" data-a="key">I have a key</button>':""}</span></div></section>
<div id="hud" hidden><div class="hl" id="hl"></div><div class="tl"><button data-a="sound" id="snd" aria-label="Sound on or off"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l6 5V4L8 9z"/><path class="w" d="M17 8.500a5 5 0 0 1 0 7"/></svg></button><button data-a="pause" aria-label="Pause"><svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg></button></div><div id="pads"></div><div id="tray"></div></div>
<div id="say" aria-live="polite" hidden></div><div id="coach" role="status" hidden></div><div id="gdt" role="status" hidden><p></p><button type="button">I\u2019ve got it</button></div><div id="gdh" hidden aria-hidden="true"><i></i><svg viewBox="0 0 64 72"><path d="M22 6c4 0 6 3 6 7v17c1-2 9-3 10 2 2-3 9-2 9 3 3-2 9-1 9 5 0 18-3 29-19 29-11 0-15-5-20-14L7 41c-2-4 3-8 7-5l2 3V13c0-4 2-7 6-7z"/></svg></div>
<section id="levels" class="pop wide" hidden>${_}<h2>${Y(e.levelsName||"Levels")}</h2><div id="kl"></div></section><section id="chal" class="pop" hidden>${_}<h2>Challenges</h2><ul id="cul"></ul></section><section id="card" class="pop" hidden><div id="cardb"></div></section>
<section id="pause" class="pop" hidden><h2>Paused</h2><p>Your game is saved.</p><div class="col"><button class="btn go" data-a="resume">Keep playing</button><button class="btn" data-a="restart">Start over</button><button class="btn" data-a="how">How to play</button><button class="btn" data-a="menu">Save and leave</button></div><div id="ctl"><label class="ck"><input type="checkbox" id="oshake"> Screen shake</label><label class="ck"><input type="checkbox" id="omusic"> Music</label></div></section>
<section id="how" class="pop wide" hidden aria-label="How to play"><h2>How to play</h2><div id="howb"></div><div class="hwb"><button class="btn" id="howsh" data-a="teach" hidden>Show me</button><button class="btn go" id="howgo" data-a="howgo">Play</button></div></section>
<section id="end" class="pop" hidden><h2 id="endh"></h2><p class="big" id="endp"></p><ul class="stars" id="stars"></ul><div id="hlp" hidden></div><div class="col"><button class="btn go" id="nxt" data-a="next">Next</button><button class="btn" id="ag" data-a="again">Try again</button><button class="btn" data-a="menu">Menu</button></div></section>
<section id="broke" class="pop" hidden><h2>Something slipped</h2><p>Your game is saved. One tap and you\u2019re back.</p><button class="btn go" data-a="reload">Start it again</button></section></main>`);let O=null,U=null,le=0,ie=()=>{if(!O)try{O=new(window.AudioContext||window.webkitAudioContext),U=O.createGain(),U.gain.value=r.sound?.8:0,U.connect(O.destination)}catch{}O?.state==="suspended"&&O.resume().catch(()=>{})},H=(c,h=.12,g="triangle",E=.12,A,C=0)=>{if(!O||!r.sound)return;let M=O.currentTime+C,k=O.createOscillator(),N=O.createGain();k.type=g,k.frequency.setValueAtTime(c,M),A&&k.frequency.exponentialRampToValueAtTime(A,M+h),N.gain.setValueAtTime(1e-4,M),N.gain.exponentialRampToValueAtTime(E,M+.008),N.gain.exponentialRampToValueAtTime(1e-4,M+h),k.connect(N).connect(U),k.start(M),k.stop(M+h+.02)},Le=(c=.2,h=1200,g=.2,E=.7,A)=>{if(!O||!r.sound)return;let C=O.sampleRate*c|0,M=O.createBuffer(1,C,O.sampleRate),k=M.getChannelData(0);for(let j=0;j<C;j++)k[j]=(Math.random()*2-1)*(1-j/C)**2;let N=O.createBufferSource(),z=O.createBiquadFilter(),B=O.createGain();N.buffer=M,z.type="bandpass",z.Q.value=E,z.frequency.setValueAtTime(h,O.currentTime),A&&z.frequency.exponentialRampToValueAtTime(A,O.currentTime+c),B.gain.value=g,N.connect(z).connect(B).connect(U),N.start()},se={tap:c=>{H(520*c,.05,"triangle",.1),Le(.03,2600,.12)},pick:c=>H(400*c,.08,"triangle",.1,560*c),drop:c=>{H(300*c,.09,"triangle",.12,190*c),Le(.05,900,.2)},good:c=>[0,4,7].forEach((h,g)=>H(523*c*2**(h/12),.22,"triangle",.11,0,g*.06)),bad:c=>{H(220*c,.18,"sawtooth",.05,140*c)},coin:c=>{H(988*c,.07,"square",.04),H(1319*c,.25,"square",.04,0,.07)},win:c=>[0,4,7,12,16].forEach((h,g)=>H(523*c*2**(h/12),.4,"triangle",.12,0,g*.09)),lose:c=>[7,3,0].forEach((h,g)=>H(294*c*2**(h/12),.35,"triangle",.1,0,g*.14)),whoosh:c=>Le(.25,500*c,.25,.8,2400*c),boom:c=>{Le(.7,240*c,.9,.5,60),H(110*c,.5,"sine",.35,38)},hit:c=>{Le(.09,1400*c,.4),H(170*c,.12,"sine",.25,70)},jump:c=>H(330*c,.16,"triangle",.12,660*c),ding:c=>H(1175*c,.5,"sine",.12)};t.sfx=(c,h=1)=>{try{se[c]?.(h*(1+(Math.random()-.5)*.05))}catch{}},t.tone=H;let Se=c=>{if(!r.music||!e.music||w!=="play"||!O||c<le)return;let h=e.music===!0?{}:e.music,g=h.beat||460,E=h.scale||[0,2,4,7,9,12],A=(h.roots||[220,174.6,196,164.8])[Math.floor(c/g/8)%4],C=Math.floor(c/g);le=(C+1)*g,Math.random()<.6&&H(A*2**(E[Math.random()*E.length|0]/12),.8,h.wave||"triangle",.028),C%4===0&&H(A/2,1.4,"sine",.05)},R={},P=t.input={x:0,y:0,p:{x:0,y:0,down:!1,id:null},held:{},hits:{},hit(c){let h=P.hits[c]||0;return P.hits[c]=0,h>0},touch:v,pad:!1},F={ArrowLeft:"left",a:"left",ArrowRight:"right",d:"right",ArrowUp:"up",w:"up",ArrowDown:"down",s:"down"," ":"a",Enter:"a",...e.keys||{}},Ae={0:"a",1:"b",2:"c",3:"d",4:"lb",5:"rb",12:"up",13:"down",14:"left",15:"right",...e.pad||{}},me=(c,h)=>{c&&(h&&!P.held[c]&&(P.hits[c]=(P.hits[c]||0)+1),P.held[c]=h)};t.press=me;let Te=c=>c.length===1?c.toLowerCase():c;addEventListener("keydown",c=>{if(/INPUT|TEXTAREA|SELECT/.test(c.target.tagName)||c.ctrlKey||c.metaKey||c.altKey)return;let h=Te(c.key);if(ie(),c.repeat){w==="play"&&F[h]&&c.preventDefault();return}if(h==="Escape"||h==="p"){w==="play"?t.pause():w==="pause"&&T("#how").hidden?we("resume"):k1();return}if(h==="m"){we("sound");return}w!=="play"||document.activeElement?.closest?.(".pop")&&!T("#card").hidden||F[h]&&(c.preventDefault(),R[h]=1,me(F[h],!0))}),addEventListener("keyup",c=>{let h=Te(c.key);R[h]=0,F[h]&&!Object.keys(F).some(g=>F[g]===F[h]&&R[g])&&me(F[h],!1)});let ce=()=>{for(let c in R)R[c]=0;for(let c in P.held)P.held[c]=!1;P.x=P.y=0,P.p.down&&(P.p.down=!1,e.pointer?.("up",P.p)),P.p.id=null};t.letGo=ce;let P1={},Ue=0;function Ne(){let c;try{c=[...navigator.getGamepads()].find(E=>E&&E.connected&&E.buttons.length>9)}catch{}let h=0,g=0;if(c){let E=A=>Math.abs(A||0)<.18?0:A;h=E(c.axes[0]),g=E(c.axes[1]),P.rx=E(c.axes[2]),P.ry=E(c.axes[3]);for(let A=0;A<c.buttons.length;A++){let C=!!c.buttons[A]?.pressed;if(C!==!!P1[A]){if(P1[A]=C,P.pad=!0,w==="play"&&T("#card").hidden)A===9?C&&t.pause():me(Ae[A],C);else if(C){ie();let M=[...document.querySelectorAll(".pop:not([hidden]),#menu:not([hidden])")].pop(),k=M?[...M.querySelectorAll("button:not([hidden]):not(:disabled),a")].filter(z=>z.offsetParent):[],N=k.indexOf(document.activeElement);(A===12||A===14)&&k[(N-1+k.length)%k.length]?.focus(),(A===13||A===15)&&k[(N+1)%k.length]?.focus(),A===0&&(N<0?k[0]:k[N])?.click(),(A===1||A===9)&&(w==="pause"?we("resume"):k1())}}}}P.x=s1((P.held.right?1:0)-(P.held.left?1:0)+h+(Ve.x||0),-1,1),P.y=s1((P.held.down?1:0)-(P.held.up?1:0)+g+(Ve.y||0),-1,1)}let te=T("#c"),t1=c=>{let h=te.getBoundingClientRect();P.p.x=(c.clientX-h.left)/h.width*t.w,P.p.y=(c.clientY-h.top)/h.height*t.h};te.addEventListener("pointerdown",c=>{if(ie(),!(w!=="play"||P.p.down)){c.preventDefault(),t1(c),P.p.down=!0,P.p.id=c.pointerId,P.touch=c.pointerType==="touch",P.p.b=c.button;try{te.setPointerCapture(c.pointerId)}catch{}e.pointer?.("down",P.p)}}),te.addEventListener("pointermove",c=>{w!=="play"||P.p.down&&c.pointerId!==P.p.id||(t1(c),e.pointer?.(P.p.down?"move":"hover",P.p))});let n1=c=>{!P.p.down||c.pointerId!==P.p.id||(t1(c),P.p.down=!1,P.p.id=null,e.pointer?.(c.type==="pointerup"?"up":"cancel",P.p))};for(let c of["pointerup","pointercancel","lostpointercapture"])te.addEventListener(c,n1);te.addEventListener("wheel",c=>{w==="play"&&(c.preventDefault(),e.wheel?.(Math.sign(c.deltaY),c))},{passive:!1}),te.addEventListener("contextmenu",c=>c.preventDefault());let Ve={x:0,y:0};if(e.touch){let c=T("#pads");if(e.touch.stick){let g=N1("div","stick","<i></i>");c.append(g);let E=null,A=M=>{let k=g.getBoundingClientRect(),N=k.width*.36,z=(M.clientX-k.left-k.width/2)/N,B=(M.clientY-k.top-k.height/2)/N,j=Math.hypot(z,B);j>1&&(z/=j,B/=j),Ve.x=Math.abs(z)<.12?0:z,Ve.y=Math.abs(B)<.12?0:B,g.firstChild.style.transform=`translate(${z*N}px,${B*N}px)`},C=M=>{M.pointerId===E&&(E=null,Ve.x=Ve.y=0,g.firstChild.style.transform="")};g.onpointerdown=M=>{ie(),M.preventDefault(),E=M.pointerId;try{g.setPointerCapture(E)}catch{}A(M)},g.onpointermove=M=>{M.pointerId===E&&A(M)},g.onpointerup=g.onpointercancel=g.onlostpointercapture=C}let h=N1("div","tb");c.append(h);for(let[g,E]of e.touch.buttons||[]){let A=N1("button","",Y(E));A.type="button",A.onpointerdown=C=>{ie(),C.preventDefault();try{A.setPointerCapture(C.pointerId)}catch{}me(g,!0),A.classList.add("on")},A.onpointerup=A.onpointercancel=A.onlostpointercapture=()=>{me(g,!1),A.classList.remove("on")},h.append(A)}addEventListener("pointerdown",g=>{g.pointerType==="touch"&&i.classList.add("touch")},!0)}let f1=o.get("q",0);t.w=1,t.h=1;let $e=e.three?null:te.getContext("2d");t.canvas=te,t.ctx=$e,t.size=()=>{let c=T("#stage"),h=c.clientWidth,g=c.clientHeight;if(!h||!g)return;let E=Math.min(devicePixelRatio||1,2)*[1,.8,.62][s1(f1|0,0,2)];t.w=h,t.h=g,t.dpr=E,$e&&(te.width=Math.round(h*E),te.height=Math.round(g*E)),e.resize?.(h,g,E)};let Oe=window.kitDT||e.dt||1/60,w="menu",oe=0,Ee=0,Ge=0,o1=0,d1=0,W=0,x=0,Ke=0,Xe=null;function v1(c){requestAnimationFrame(v1);let h=Math.min(.1,(c-oe)/1e3||0);oe=c;try{if(L1(h),Ne(),w==="play"&&T("#card").hidden){let E=h;if(!e.dt&&(window.GSFrame?.()||17)<15.6&&!(t.speed>1)){Ee=0;let C=Math.min(.034,E*(t.speed??1));C>.002&&_e(C)}else{for(let M of[1,2])Math.abs(E-Oe*M)<.0021&&(E=Oe*M);Ee=Math.min(Ee+E*(t.speed??1),.12);let C=0;for(;Ee>=Oe-1e-6&&C++<8&&w==="play";)Ee-=Oe,_e()}Se(performance.now()),performance.now()-Ke>5e3&&t.keep()}Ge=Math.max(0,Ge-h*2.4);let g=r.shake&&!matchMedia("(prefers-reduced-motion:reduce)").matches?Ge*Ge*14:0;$e&&$e.setTransform(t.dpr,0,0,t.dpr,Math.sin(c*.083)*g*t.dpr,Math.sin(c*.097)*g*t.dpr),(!window.kitSlow||!e.three||c-(t._d||0)>700)&&(t._d=c,e.draw($e,h,{mode:w,shake:g,u:Ee/Oe})),w==="play"&&!document.hidden&&(W+=(h*1e3-W)*.03,W>34&&++x>150&&f1<2&&(f1++,x=0,W=16,o.set("q",f1),t.size()))}catch(g){console.error(g),c-d1>6e3&&(o1=0,d1=c),++o1>40&&(t.keep(),ce(),w="broke",T("#broke").hidden=!1)}}function _e(c=Oe){Xe&&e.robot(Xe),e.step(c);for(let h in P.hits)P.hits[h]>3&&(P.hits[h]=0)}t.shake=(c=.6)=>Ge=Math.min(1,Math.max(Ge,c));let l1;t.say=(c,h=1800,g="")=>{let E=T("#say");E.innerHTML=c,E.className=g,E.hidden=!1,clearTimeout(l1),l1=setTimeout(()=>E.hidden=!0,h)},t.coach=c=>{let h=T("#coach");h.hidden=!c||w!=="play"||!!$&&!T("#gdt").hidden,c&&h.textContent!==c&&(h.textContent=c)},t.hud=c=>{let h=T("#hl");h.dataset.h!==c&&(h.dataset.h=c,h.innerHTML=c)},t.card=c=>{let h=T("#cardb");h.innerHTML=`<h2>${Y(c.title)}</h2>${c.html||""}<div class="col"></div>`;let g=h.querySelector(".col");for(let[E,A,C]of c.buttons||[["Carry on",null,"go"]]){let M=N1("button","btn "+(C||""),Y(E));M.type="button",M.onclick=()=>{A?.(M)!==!1&&(t.sfx("tap"),T("#card").hidden=!0,ce(),oe=performance.now(),Ee=0)},g.append(M)}ce(),T("#card").hidden=!1,T("#card").scrollTop=0,g.firstChild?.focus({preventScroll:!0})},t.cardOpen=()=>!T("#card").hidden;let be=c=>{for(let h of["#menu","#levels","#chal","#card","#pause","#how","#end","#broke"])T(h).hidden=h!==c},y1=c=>c===0||(r.stars[c-1]||0)>0||(r.stars[c]||0)>0||e.allOpen,F1=()=>Object.values(r.stars).reduce((c,h)=>c+(+h||0),0),i1=()=>{let c=t.save.get("spot",null);return c&&typeof c=="object"&&c.s!==void 0&&Number.isInteger(c.l)&&c.l>=-1&&c.l<(I?I.length:1)?c:null};t.keep=()=>{if(Ke=performance.now(),!["play","pause"].includes(w)||Xe==="film")return;let c=e.state?.();c!=null&&t.save.put("spot",{l:t.level,s:c})};function C1(){i.classList.add("playing"),be(null),T("#hud").hidden=!1,T("#coach").hidden=!0,w="play",oe=performance.now(),Ee=0,ce();for(let c in P.hits)P.hits[c]=0;t.size()}let $=null,He=0,M1=c=>e.guideKey?.(c)??c,c1=c=>!!e.guide&&(He||(window.kitGuide??!navigator.webdriver)&&!r.gd?.[M1(c)])&&!!e.guide(c,He);t.guide=c=>{$={q:c,i:0,t:0,l:M1(t.level)}},t.guiding=()=>$;let R1=c=>{let h=typeof c=="function"?c($):c;if(!h)return null;if(typeof h=="string"){let g=document.querySelector(h);if(!g)return null;let E=g.getBoundingClientRect(),A=i.getBoundingClientRect();return E.width?[E.left-A.left+E.width/2,E.top-A.top+E.height/2]:null}return h},p1=(c,h,g)=>{if(c.hidden)return;let E=i.getBoundingClientRect(),A=T("#tray").firstElementChild?.getBoundingClientRect(),C=c.offsetWidth,M=c.offsetHeight,k=t.h||innerHeight,N=t.w||innerWidth,z=N/2;A&&A.width&&N>k&&A.left-E.left>N*.42&&(z=(A.left-E.left)/2),z=s1(z,C/2+6,N-C/2-6);let B=k<481?6:76;if(e.guideLow&&A&&A.width&&A.top-E.top<k*.35&&A.left-E.left<N*.42)B=A.bottom-E.top+14;else if(e.guideLow){let Z=A&&A.width&&A.left-E.left<N*.42?A.top-E.top:k;B=Math.max(B,Z-M-(k<481?8:16))}let j=Z=>Z&&Z[0]>z-C/2-34&&Z[0]<z+C/2+34&&Z[1]>B-34&&Z[1]<B+M+12;if(j(h)||j(g)){let Z=Math.max(h[1],g?g[1]:0),Je=Math.min(h[1],g?g[1]:1e9);B=Z+78+M<k-6?Z+78:Math.max(4,Je-M-26)}c.style.left=z+"px",c.style.top=B+"px"},L1=c=>{let h=T("#gdt"),g=T("#gdh");if(!$||w!=="play"||!T("#card").hidden){h.hidden||(h.hidden=!0),g.hidden||(g.hidden=!0);return}let E=$.q[$.i];$.t+=c;let A=!1;try{A=$.t>(E.wait||.25)&&E.done($)}catch{}if(A){$.i++,$.t=0,t.sfx("ding",1+$.i*.06),$.i>=$.q.length&&((r.gd??={})[$.l]=1,t.saveMeta(),$=null);return}let C=typeof E.say=="function"?E.say():E.say;h.hidden=!C;let M=h.firstChild;C&&M.textContent!==C&&(M.textContent=C),C&&(T("#coach").hidden=!0);let k=null,N=null;try{k=$.t>(E.after||.5)?R1(E.at):null,N=k&&E.to?R1(E.to):null}catch{}if(g.hidden=!k,$.ab=[k,N],p1(h,k,N),k){let z=$.t%1.9/1.9,B=N?Math.min(1,Math.max(0,(z-.2)/.5)):0,j=B*B*(3-2*B),Z=N?0:Math.max(0,Math.sin(z*Math.PI*2))*13;g.style.transform=`translate(${(k[0]+(N?(N[0]-k[0])*j:0)).toFixed(1)}px,${(k[1]+(N?(N[1]-k[1])*j:0)+Z).toFixed(1)}px)`,g.classList.toggle("dn",N?z>.15&&z<.75:z>.5&&z<.95),g.style.opacity=N&&z>.86?0:1}};t.level=0,t.start=(c=t.level,h={})=>{if(!o.get("saw",0)&&!window.kitSkip&&!c1(c)){Pe("go",()=>t.start(c,h));return}if(t.level=I?s1(c|0,-1,I.length-1):c|0,t.save.put("spot",null),C1(),e.start(t.level,h),t.keep(),$=null,c1(t.level)){let g=e.guide(t.level,He);g&&t.guide(g)}He=0},t.teach=()=>{He=1,o.set("saw",1),t.start(0)},t.carry=()=>{let c=i1();if(!c)return t.start(b1());t.level=c.l|0,C1();let h=!1;try{h=e.load(c.s)!==!1}catch(g){console.warn(g)}h||(t.save.put("spot",null),e.start(t.level,{}))};let b1=()=>{if(!I)return 0;for(let c=0;c<I.length;c++)if(!r.stars[c])return c;return 0};t.pause=()=>{w==="play"&&(t.keep(),ce(),w="pause",be("#pause"),T("#oshake").checked=!!r.shake,T("#omusic").checked=!!r.music,T("#pause .btn.go").focus({preventScroll:!0}))},t.end=c=>{if(w!=="play")return;t.save.put("spot",null),ce(),w="end";let h=s1(c.stars|0,0,3);c.win&&I&&(r.stars[t.level]=Math.max(r.stars[t.level]||0,h||1)),t.saveMeta(),t.check(c),t.sfx(c.win?"win":"lose");let g=I&&c.win&&t.level<I.length-1;setTimeout(()=>{if(w==="end"){T("#say").hidden=!0,be("#end"),T("#endh").textContent=c.title||(c.win?"Done":"Not this time"),T("#endp").innerHTML=c.text||"",T("#stars").hidden=c.stars==null,T("#stars").innerHTML=[0,1,2].map(E=>`<li class="${(c.got?c.got[E]:E<h)?"on":""}">${Z1}<span>${Y(c.names?.[E]||"")}</span></li>`).join("");{let E=T("#hlp");E.hidden=!c.help,c.help&&(E.innerHTML=`<b>${Y(c.help)}</b><span>${[["yes","Yes"],["some","A bit"],["no","No"]].map(A=>`<button data-h="${A[0]}">${A[1]}</button>`).join("")}</span><small>Sends one count to Gamey Sims, with no name and nothing you wrote.</small>`,E.onclick=A=>{let C=A.target.dataset?.h;C&&(window.GSHit?.("unlock",`${n}-helped-${C}`),r.helped={...r.helped||{},[C]:(r.helped?.[C]||0)+1},t.saveMeta(),E.innerHTML=`<b>${C==="no"?"Thank you. That tells me what to fix.":"Thank you."}</b>`)})}T("#nxt").hidden=!g,T("#ag").textContent=c.again||"Try again",T("#ag").className="btn"+(g?"":" go"),T("#end").scrollTop=0,T(g?"#nxt":"#ag").focus({preventScroll:!0})}},c.wait??900)},t.check=c=>{D.forEach((h,g)=>{if(r.done[g])return;let E=!1;try{E=h.if(c||{},r,t)}catch{}E&&(r.done[g]=1,t.saveMeta(),t.say(`Challenge done<small>${Y(h.t)}</small>`,2600),t.sfx("coin"))})},t.menu=()=>{t.keep(),ce(),w="menu",i.classList.remove("playing"),T("#hud").hidden=!0,T("#coach").hidden=!0,T("#say").hidden=!0,be("#menu"),r1(),e.demo?.()};function r1(){let c=i1();T("#cont").hidden=!c,T("#gob").textContent=c?I?"Next level":"New game":"Play",T("#own").textContent=f&&!f.own?"First minute free":"",T("#key")&&(T("#key").hidden=!!f?.own),T("#lvb")&&(T("#lvb").textContent=`Levels, ${F1()} of ${I.length*3} stars`),T("#chb")&&(T("#chb").textContent=`Challenges, ${D.filter((h,g)=>r.done[g]).length} of ${D.length}`),i.classList.toggle("mute",!r.sound),c&&I&&(T("#cont").textContent="Carry on, "+(e.spotName?.(c.l)||`level ${(c.l|0)+1}`))}function Pe(c,h){let g=P.touch||v,E=(e.controls||[]).map(A=>[A[0],P.pad&&A[3]?A[3]:g?A[2]:A[1]]).filter(A=>A[1]);T("#howb").innerHTML=`<ol class="hw">${(e.how||[]).map(A=>`<li>${A}</li>`).join("")}</ol><div class="keys">${E.map(A=>`<div><span>${Y(A[0])}</span><b>${A[1].split("|").map(C=>`<kbd>${Y(C)}</kbd>`).join(" ")}</b></div>`).join("")}</div>`,Pe.then=h,T("#howgo").textContent=c==="go"?"Play":"Back",T("#howsh").hidden=!e.guide||c==="go",Pe.back=w==="pause"?"#pause":"#menu",be("#how"),T("#howgo").focus({preventScroll:!0})}function re(){let c="",h=null;I.forEach((g,E)=>{g.chapter&&g.chapter!==h&&(h=g.chapter,c+=`<h3>${Y(h)}</h3>`);let A=r.stars[E]||0;c+=`<button data-l="${E}"${y1(E)?"":" disabled"} aria-label="Level ${E+1}, ${A} stars">${`<b>${E+1}</b>`}<span class="stars">${[0,1,2].map(C=>`<i class="${C<A?"on":""}">${Z1}</i>`).join("")}</span></button>`}),T("#kl").innerHTML=c,be("#levels"),T("#levels").scrollTop=0}function k1(){if(!T("#how").hidden)return we("howgo");(!T("#levels").hidden||!T("#chal").hidden)&&be("#menu")}function we(c,h){switch(ie(),c!=="sound"&&t.sfx("tap"),c){case"go":t.start(b1());break;case"cont":t.carry();break;case"levels":re();break;case"chal":T("#cul").innerHTML=D.map((g,E)=>`<li class="${r.done[E]?"ok":""}"><i></i>${Y(g.t)}</li>`).join(""),be("#chal");break;case"how":Pe("see");break;case"teach":Pe.then=null,t.teach();break;case"howgo":{o.set("saw",1);let g=Pe.then;Pe.then=null,g?(window.kitSkip=1,g()):be(Pe.back);break}case"cx":be("#menu");break;case"key":f?.enter?.();break;case"sound":r.sound=r.sound?0:1,U&&(U.gain.value=r.sound?.8:0),t.saveMeta(),i.classList.toggle("mute",!r.sound);break;case"pause":t.pause();break;case"resume":if(w!=="pause")break;be(null),w="play",oe=performance.now(),Ee=0;break;case"restart":case"again":t.start(t.level);break;case"next":t.start(t.level+1);break;case"menu":t.menu();break;case"reload":location.reload();break;default:c?.startsWith("own")&&e.menu[+c.slice(3)].go(t)}}t.act=we,T("#stage").addEventListener("click",c=>{let h=c.target.closest("[data-a]");if(h){h.closest(".tl")&&h.blur(),we(h.dataset.a,h);return}let g=c.target.closest("[data-l]");g&&!g.disabled&&(t.sfx("tap"),t.start(+g.dataset.l))});for(let[c,h]of[["#oshake","shake"],["#omusic","music"]])T(c).onchange=g=>{r[h]=g.target.checked?1:0,t.saveMeta()};return addEventListener("blur",ce),document.addEventListener("visibilitychange",()=>{document.hidden?(w==="play"&&!Xe&&t.pause(),O?.suspend?.().catch(()=>{})):O?.resume?.().catch(()=>{})}),addEventListener("pagehide",()=>t.keep()),t.boot=async()=>{if(!f?.blocked){try{await Promise.race([Promise.all([document.fonts.load("900 40px Londrina"),document.fonts.load("400 16px Rubik"),document.fonts.load("600 16px Rubik"),...S==="gloss"?[600,700,800].map(c=>document.fonts.load(c+" 16px Poppins")):[]]),new Promise(c=>setTimeout(c,3e3))])}catch{}t.size(),new ResizeObserver(t.size).observe(T("#stage")),await e.init?.(t),f&&f.game({slug:n,name:e.name,pillTop:e.pillTop||66,live:()=>w==="play"&&!t.cardOpen(),wait:e.wait,nice:()=>e.nice?e.nice():!0,safe:()=>!0,status:()=>({now:e.status?.()||"",saved:1}),onHold:t.keep,onUnlock(){oe=performance.now(),r1()}}),T("#gdt button").onclick=()=>{$&&((r.gd??={})[$.l]=1,t.saveMeta(),$=null)},T("#load")?.remove(),t.menu(),requestAnimationFrame(v1),window.game={K:t,cfg:e,get mode(){return w},set robot(c){Xe=c},get robot(){return Xe},tick(c=1){window.kitDT&&(c*=Math.round(1/60/Oe));for(let h=0;h<c&&w==="play"&&T("#card").hidden;h++)_e();return w},get spot(){return i1()}}}},t}var{PI:Va,min:$1,max:O1,round:ea}=Math,ue=e=>[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)),he=(e,n=1)=>`rgba(${e.map(a=>ea($1(255,O1(0,a))))},${n})`,V1=(e,n,a)=>(e=typeof e=="string"?ue(e):e,n=typeof n=="string"?ue(n):n,e.map((f,i)=>f+(n[i]-f)*a)),V=(e,n)=>he(n>0?V1(e,"#ffffff",n):V1(e,"#02041a",-n)),ye=[[0,"#0a1030"],[.12,"#2a3558"],[.3,"#6f7ea6"],[.5,"#aebbd8"],[.66,"#dfe8fb"],[.8,"#ffffff"],[1,"#ffffff"]],Fe=[[0,"#3a1c05"],[.15,"#7a4710"],[.35,"#c98a22"],[.55,"#f0bf4e"],[.75,"#ffe9a6"],[1,"#fffbe6"]];var va=(e,n)=>{for(let a=1;a<e.length;a++)if(n<=e[a][0]){let f=e[a-1],i=e[a];return he(V1(f[1],i[1],(n-f[0])/(i[0]-f[0]||1)))}return e[e.length-1][1]},pe=e=>[[0,V(e,-.75)],[.2,V(e,-.35)],[.45,he(ue(e))],[.72,V(e,.35)],[1,V(e,.92)]].map(([n,a])=>[n,"#"+a.match(/\d+/g).slice(0,3).map(f=>(+f).toString(16).padStart(2,"0")).join("")]);function aa(e,n,a,f,i,t=.5){e.save(),e.shadowColor=`rgba(3,2,30,${t})`,e.shadowBlur=i,e.shadowOffsetX=a,e.shadowOffsetY=f,n(),e.restore()}function K(e,n,a,f=ye,i=0){i=i||O1(5,$1(12,ea(a*.8))),e.save(),e.lineJoin=e.lineCap="round";for(let t=0;t<i;t++){let o=t/(i-1);e.save(),e.translate(-a*.17*o,-a*.17*o),e.lineWidth=O1(.6,a*(1-o*.9)),e.strokeStyle=va(f,o),n(e),e.stroke(),e.restore()}e.restore()}function L(e,n,a,f,i,t={}){if(t.shadow!==0){let d=e.createRadialGradient(n+f*.35,a+f*.5,f*.3,n+f*.35,a+f*.5,f*1.25);d.addColorStop(0,"rgba(2,2,28,.6)"),d.addColorStop(1,"rgba(2,2,28,0)"),e.fillStyle=d,e.beginPath(),e.arc(n+f*.35,a+f*.5,f*1.25,0,7),e.fill()}let o=e.createRadialGradient(n-f*.35,a-f*.4,f*.05,n-f*.05,a-f*.05,f*1.12);o.addColorStop(0,V(i,.55)),o.addColorStop(.25,V(i,.18)),o.addColorStop(.6,he(ue(i))),o.addColorStop(.88,V(i,-.45)),o.addColorStop(1,V(i,-.7)),e.fillStyle=o,e.beginPath(),e.arc(n,a,f,0,7),e.fill(),e.save(),e.beginPath(),e.arc(n,a,f,0,7),e.clip(),o=e.createRadialGradient(n+f*.45,a+f*.6,0,n+f*.45,a+f*.6,f*.6),o.addColorStop(0,"rgba(190,215,255,.4)"),o.addColorStop(1,"rgba(190,215,255,0)"),e.fillStyle=o,e.fillRect(n-f,a-f,f*2,f*2),e.restore(),e.save(),e.translate(n-f*.33,a-f*.42),e.rotate(-.7),o=e.createRadialGradient(0,0,0,0,0,f*.38),o.addColorStop(0,"rgba(255,255,255,.98)"),o.addColorStop(.45,"rgba(255,255,255,.75)"),o.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=o,e.scale(1,.62),e.beginPath(),e.arc(0,0,f*.38,0,7),e.fill(),e.restore()}function ge(e,n,a,f,i,t,o={}){let d=$1(f,i),l=d*(o.r??.2),s=o.deep??d*.09,r=i-s,S=(_,I,D,J,O)=>{e.beginPath(),e.roundRect(_,I,D,J,O)};o.shadow&&(e.fillStyle="rgba(2,2,28,.4)",S(n+d*.05,a+d*.1,f,i,l),e.fill()),e.fillStyle=V(t,-.62),S(n,a,f,i,l),e.fill();let v=e.createLinearGradient(n,a,n+f*.25,a+r);v.addColorStop(0,V(t,.3)),v.addColorStop(.45,he(ue(t))),v.addColorStop(1,V(t,-.28)),e.fillStyle=v,S(n,a,f,r,l),e.fill(),e.save(),S(n,a,f,r,l),e.clip(),v=e.createLinearGradient(n,a,n,a+r*.55),v.addColorStop(0,"rgba(255,255,255,.55)"),v.addColorStop(.5,"rgba(255,255,255,.18)"),v.addColorStop(1,"rgba(255,255,255,.03)"),e.fillStyle=v,e.beginPath(),e.ellipse(n+f*.42,a-r*.05,f*.78,r*.5,0,0,7),e.fill(),e.lineWidth=O1(1,d*.045),e.strokeStyle="rgba(255,255,255,.5)",S(n+e.lineWidth*.4,a+e.lineWidth*.4,f-e.lineWidth*.8,r*1.4,l),e.stroke(),e.restore()}function ta(e,n,a,f,i,t=0){e.save(),e.translate(n,a),t&&e.rotate(t);let o=(d,l,s,r)=>{let S=e.createLinearGradient(-d/2,0,d/2,0);for(let[v,_]of[[0,"#4a2606"],[.12,"#b87a1c"],[.26,"#ffeeb0"],[.4,"#e0a63a"],[.7,"#9a6212"],[.9,"#d79a34"],[1,"#4a2606"]])S.addColorStop(v,_);e.fillStyle=S,e.beginPath(),e.roundRect(-d/2,l,d,s,r),e.fill()};aa(e,()=>o(f*1.14,-i/2,i*.26,i*.13),f*.05,i*.15,i*.4),o(f*.94,-i*.27,i*.54,i*.05),o(f*1.14,-i/2,i*.26,i*.13),o(f*1.14,i*.24,i*.26,i*.13),e.restore()}function na(e,n,a,f,i,t,o={}){let d=o.r??t*1.6,l=r=>S=>{S.beginPath(),S.roundRect(n-t/2+r,a-t/2+r,f+t-r*2,i+t-r*2,d)};e.save(),aa(e,()=>{e.fillStyle="#050a22",l(-t*.4)(e),e.fill()},t*1.1,t*1.6,t*3.2,.65),e.restore();let s=e.createLinearGradient(n,a,n+f*.4,a+i);s.addColorStop(0,o.a||"#0a1230"),s.addColorStop(1,o.b||"#10204a"),e.fillStyle=s,l(0)(e),e.fill(),o.open||K(e,l(0),t,ye)}var{PI:ya,min:G1,max:S1,floor:X1,round:_a,abs:E1,sin:Ca,cos:Ma}=Math,fa="#0c1536";var oa=(e,n,a,f)=>{for(let i=0;i<8;i++){let t=i*ya/4;K(e,o=>{o.beginPath(),o.moveTo(n,a),o.lineTo(n+Ma(t)*f*.98,a+Ca(t)*f*.98)},f*.2,ye,5)}L(e,n,a,f*.7,"#3a4466",{shadow:0}),L(e,n+f*.08,a+f*.1,f*.24,"#ff2030",{shadow:0})},Ra=(e,n,a,f)=>{let i=e.createRadialGradient(n-f*.2,a-f*.25,f*.1,n,a,f);i.addColorStop(0,"#050a1e"),i.addColorStop(1,"#1c2a5c"),e.fillStyle=i,e.beginPath(),e.arc(n,a,f,0,7),e.fill(),K(e,t=>{t.beginPath(),t.arc(n,a,f*.86,0,7)},f*.24,Fe,7)},ka={0:"#1fa7e8",1:"#1fa7e8",5:"#3d4a78",9:"#8f5cf0"},Ia=["#ff3b4e","#ffc21f","#22c56a","#2f7dff","#ff7a1f","#a64dff","#e84fa8","#23cfe0","#e9eefc","#8a5a3a"],A1={Bridges:{scene:"sea",wall:["#2a1a6a","#140c40"],hue:["#46c8ff","#1478e0"],tint:{0:fa,1:"#dfe8fb",2:"#ffffff",3:"#5b6a9a",4:"#ffc93f",5:"#26345f",6:"#ffc93f",7:"#26345f",8:"#ff4a5a",9:"#8f5cf0"},rect(e,n,a,f,i,t,o){if(t===0||t===5||f>o.t*3&&i>o.t*3||G1(f,i)<3)return;let d=f>i,l=G1(f,i),s=l*0;return K(e,r=>{r.beginPath(),d?(r.moveTo(n+s,a+l/2),r.lineTo(n+f-s,a+l/2)):(r.moveTo(n+l/2,a+s),r.lineTo(n+l/2,a+i-s))},l*1.1,t===8?pe("#ff3b4e"):t===6||t===4?pe("#ffb81f"):Fe,7),1},circ(e,n,a,f,i,t,o){if(o.o===void 0||o.o!==n*9973+a)return o.o=n*9973+a,o.f=i,o.R=f,1;o.o=void 0;let d=o.R,l=o.f;return L(e,n,a,d*.86,l===8?"#ff3b4e":l===4?"#ffb81f":l===2?"#9fe8ff":ka[i]||"#1fa7e8",{shadow:0}),K(e,s=>{s.beginPath(),s.arc(n,a,d*.87,0,7)},d*.24,ye,8),1},text(e,n,a,f,i,t,o){return o.num(e,n,a,f*.86,t,"#fff","#06205acc"),1}},Tracks:{scene:"rail",wall:["#0f4a4a","#06262c"],hue:["#ffd24a","#e88a10"],tint:{0:"#0c2330",1:"#17404c",2:"#28586a",3:"#ffffff",4:"#ff4a5a",5:"#e6eeff",6:"#aebbd8",7:"#d99a2e",8:"#ffc93f",9:"#33505c",10:"#ff4a5a",11:"#ffffff"},line(e,n,a,f,i,t,o,d){if(o!==5&&o!==6&&o!==7)return;let l=S1(t,d.k*2.6);e.lineCap=Math.hypot(f-n,i-a)>l*4?"butt":"square";for(let[s,r,S]of o===7?[["#5a2c06",1,0],["#d99a2e",.72,-.06],["#ffe9a6",.24,-.2]]:[["#2a3558",1.15,0],["#aebbd8",.85,0],["#ffffff",.36,-.16]])e.strokeStyle=s,e.lineWidth=l*r,e.beginPath(),e.moveTo(n+l*S,a+l*S),e.lineTo(f+l*S,i+l*S),e.stroke();return 1},text(e,n,a,f,i,t,o){return o.num(e,n,a,f*.9,t,i===10||i===4?"#ff6b78":/[AB]/.test(t)?"#ffd24a":"#eaf4ff","#04161e"),1}},Untangle:{scene:"candy",wall:["#5a1650","#2a0a30"],hue:["#ff7ac0","#d82f8a"],tint:{0:"#1a0c2c",1:"#1a0c2c",2:"#e9efff",7:"#3a1c50",8:"#2a1440"},line(e,n,a,f,i,t,o,d){return e.save(),e.globalAlpha=.35,e.strokeStyle="#04021a",e.lineWidth=d.k*5,e.lineCap="round",e.beginPath(),e.moveTo(n+d.k*3,a+d.k*5),e.lineTo(f+d.k*3,i+d.k*5),e.stroke(),e.restore(),K(e,l=>{l.beginPath(),l.moveTo(n,a),l.lineTo(f,i)},d.k*4.6,pe("#4fd6ff"),5),1},circ(e,n,a,f,i,t,o){return L(e,n,a,S1(f*1.5,o.k*12),i===5?"#ffc21f":i===6?"#a64dff":"#ff2f86"),1}},Flood:{scene:"paint",wall:["#1b3a8a","#0a1744"],hue:["#ffcf4a","#f08a10"],tint:{0:fa,1:"#040818",12:"#aebbd8",13:"#1a2550"},rect(e,n,a,f,i,t,o){if(t>=2&&t<=11&&E1(f-i)<2&&f>o.t*.7){let d=S1(1,f*.02);e.fillStyle="#050a20",e.fillRect(n,a,f,i),ge(e,n+d,a+d,f-d*2,i-d*2,Ia[t-2],{r:.18});let l=t-2,s=n+f/2,r=a+i*.48,S=f*.13;return e.fillStyle="rgba(255,255,255,.55)",e.beginPath(),l===0?e.arc(s,r,S,0,7):l===1?e.rect(s-S,r-S,S*2,S*2):l===2?(e.moveTo(s,r-S*1.2),e.lineTo(s+S*1.2,r+S),e.lineTo(s-S*1.2,r+S)):l===3?(e.moveTo(s,r-S*1.4),e.lineTo(s+S*1.4,r),e.lineTo(s,r+S*1.4),e.lineTo(s-S*1.4,r)):(l===4||e.rect(s-S*.4,r-S*1.3,S*.8,S*2.6),e.rect(s-S*1.3,r-S*.4,S*2.6,S*.8)),e.fill(),1}if(t===1&&G1(f,i)<o.t*.2)return 1},circ(e,n,a,f){return L(e,n,a,f*1.1,"#ffffff",{shadow:0}),1},poly(){return 1}},Mines:{scene:"meadow",wall:["#0f5a3a","#05281e"],hue:["#7df08a","#1fa84f"],tint:{0:"#0b2a22",1:"#0d2f28",2:"#5cb8ff",3:"#5ce68a",4:"#ff6b78",5:"#c08cff",6:"#ffa04a",7:"#4fe0e0",8:"#ffffff",9:"#b9c6d8",11:"#7a1420",16:"#ffffff",17:"#1b4a3e",18:"#7a1420"},poly(e,n,a,f,i,t){if(a===5||a===3&&(f===17||f===16))return 1;if(a===6)return K(e,o=>{o.beginPath(),o.moveTo(n[0],n[1]-t.t*.1),o.lineTo(n[0],n[3])},t.t*.09,ye,5),1;if(a===3&&f===13){e.fillStyle="rgba(2,20,10,.4)",e.beginPath(),e.moveTo(n[0]+t.t*.05,n[1]+t.t*.05),e.lineTo(n[4]+t.t*.05,n[5]+t.t*.05),e.lineTo(n[2]+t.t*.05,n[3]+t.t*.05),e.fill();let o=e.createLinearGradient(n[4],n[1],n[0],n[3]);return o.addColorStop(0,"#ff9aa4"),o.addColorStop(.4,"#ff2f45"),o.addColorStop(1,"#a00c20"),e.fillStyle=o,e.beginPath(),e.moveTo(n[0],n[1]),e.lineTo(n[4],n[5]),e.lineTo(n[2],n[3]),e.fill(),1}},rect(e,n,a,f,i,t,o){let d=o.t,l=X1(d/10);if(t!==1&&E1(f-(d-2*l))<1&&E1(i-f)<1){let s=n-l,r=a-l;return e.fillStyle="#0b2a22",e.fillRect(s,r,d,d),ge(e,s+1,r+1,d-2,d-2,t===0?"#27b45a":"#8df0a0",{r:.2}),1}if(t===10||t===16)return 1},line(e,n,a,f,i,t,o,d){return e.fillStyle="#1c5044",e.fillRect(n,a,S1(1,f-n),S1(1,i-a)),1},circ(e,n,a,f,i){if(i===10)return oa(e,n,a,f*1.15),1},text(e,n,a,f,i,t,o){return o.num(e,n,a,f*.8,t,null,"#04140f"),1}},Inertia:{scene:"ice",wall:["#0c5f86","#052a4a"],hue:["#6fe0ff","#1a94d8"],tint:{0:"#0b2444",1:"#1f4a78",2:"#8fe0ff",5:"#ff4a5a",9:"#ffc93f"},poly(e,n,a,f,i,t){if(a===3)return 1;if(f===7){let o=n[0],d=n[3],l=(n[5]-n[1])/2*1.06,s=[[0,-1],[.62,-.42],[.88,0],[0,1],[-.88,0],[-.62,-.42]],r=D=>[o+s[D][0]*l,d+s[D][1]*l],S=(D,J)=>{e.fillStyle=J,e.beginPath(),D.forEach((O,U)=>e[U?"lineTo":"moveTo"](...O)),e.closePath(),e.fill()},v=[o,d+l*.02],_=[o-l*.3,d-l*.05],I=[o+l*.3,d-l*.05];return e.save(),e.shadowColor="#ff2f8699",e.shadowBlur=l*.7,S([r(0),r(1),r(2),r(3),r(4),r(5)],"#e01e70"),e.restore(),S([r(0),r(5),_],"#ffd0e4"),S([r(0),_,I],"#ff9cc6"),S([r(0),I,r(1)],"#ff6aa8"),S([r(5),r(4),_],"#ff86b8"),S([r(1),r(2),I],"#d81a68"),S([r(4),_,r(3)],"#ff4f98"),S([_,I,r(3)],"#f22a7e"),S([I,r(2),r(3)],"#a80c48"),e.fillStyle="#fff",e.beginPath(),e.ellipse(o-l*.3,d-l*.45,l*.14,l*.07,-.8,0,7),e.fill(),1}},rect(e,n,a,f,i,t,o){let d=o.t,l=X1(d/10);if(t===8&&f>d*.6)return ge(e,n-l+1,a-l+1,d-3,d-3,"#3ba4e0",{r:.18}),1;if(t===6||t===2&&f<d*.4||o.ring&&t===0&&(f<d*.4||i<d*.4))return 1},circ(e,n,a,f,i,t,o){if(i===6)return oa(e,n,a,f*1.1),1;if(i===-1)return o.ring=1,Ra(e,n,a,f*.98),1;if(i===4)return L(e,n,a,f*1.12,"#ff9a1f"),1}},Twiddle:{scene:"works",wall:["#6a2a14","#30100c"],hue:["#ffc93f","#e8740f"],tint:{0:"#2a1216",1:"#ffffff",2:"#ffd9a0",3:"#c9782a",4:"#3a1a14",5:"#ffcf7a",6:"#ffffff",7:"#ffe14d"},poly(e,n,a,f,i,t){if(a===5)return 1;if(a===3&&(t.n=(t.n||0)+1)<5)return(i===6||i===7)&&(t.cur=1),1;if(a===4){let o=(n[0]+n[4])/2,d=(n[1]+n[5])/2,l=Math.hypot(n[6]-n[0],n[7]-n[1])*1.06,s=Math.atan2(n[7]-n[1],n[6]-n[0]);return e.save(),e.translate(o,d),e.rotate(s),ge(e,-l/2,-l/2,l,l,"#f08a1c",{r:.16}),e.restore(),1}return e.fillStyle="rgba(120,40,0,.45)",e.beginPath(),e.moveTo(n[0],n[1]),e.lineTo(n[2],n[3]),e.lineTo(n[4],n[5]),e.fill(),1},rect(e,n,a,f,i,t,o){let d=o.t,l=X1(d/20);if(E1(f-(d-2*l))<1&&E1(i-f)<1){let s=n-l,r=a-l;return e.fillStyle="#2a1216",e.fillRect(s,r,d,d),ge(e,s+d*.02,r+d*.02,d*.96,d*.96,o.cur?"#ffc93f":t===0?"#f08a1c":"#ffd98a",{r:.16}),o.cur=0,1}},text(e,n,a,f,i,t,o){return o.n=0,o.num(e,n,a-o.t*.02,f*1.25,t,"#fff","#7a2c00cc"),1}},Tents:{scene:"camp",wall:["#2f4f14","#142a0c"],hue:["#b6f05a","#5aa81a"],tint:{0:"#10230f",1:"#2c4a24",2:"#1c3a1a",6:"#ff4a5a",7:"#fff"},rect(e,n,a,f,i,t,o){if(t===3||t===8)return K(e,d=>{d.beginPath(),d.moveTo(n+f/2,a+i*.4),d.lineTo(n+f/2,a+i*.95)},S1(f*1.4,4),Fe,6),1},circ(e,n,a,f,i,t,o){if(i!==4&&i!==6)return;let d=o.t;if(f<d*.2)return 1;let l=i===6?"#e8323c":"#2fb84a";return L(e,n-d*.14,a+d*.02,d*.2,l,{shadow:0}),L(e,n+d*.15,a+d*.03,d*.19,l,{shadow:0}),L(e,n,a-d*.12,d*.25,l,{shadow:0}),1},poly(e,n,a,f,i,t){if(a===3&&(f===5||f===6)){let[o,d,l,,,s]=n,r=(o+l)/2,S=l-o,v=d-s,_=f===6?["#ffb0b8","#ff3b4e","#8a0c1c"]:["#ffe9a0","#ff9a1f","#b04a06"];e.fillStyle="rgba(2,10,2,.5)",e.beginPath(),e.ellipse(r+S*.08,d+v*.02,S*.66,v*.14,0,0,7),e.fill();let I=e.createLinearGradient(o,0,l,0);return I.addColorStop(0,_[1]),I.addColorStop(.28,_[0]),I.addColorStop(.45,_[1]),I.addColorStop(1,_[2]),e.fillStyle=I,e.beginPath(),e.moveTo(r,s-v*.05),e.lineTo(l+S*.06,d),e.quadraticCurveTo(r,d+v*.16,o-S*.06,d),e.closePath(),e.fill(),e.fillStyle="#1a0a14",e.beginPath(),e.moveTo(r,s+v*.42),e.lineTo(r+S*.16,d+v*.05),e.lineTo(r-S*.16,d+v*.05),e.fill(),L(e,r,s-v*.05,S*.07,"#ffd24a",{shadow:0}),1}},text(e,n,a,f,i,t,o){return o.num(e,n,a,f*.95,t,i===6?"#ff6b78":"#f2ffe0","#0a1a08"),1}}};function da(e,n,a){let f=A1[e];if(!f)return n;let i={num(o,d,l,s,r,S,v){o.font=`700 ${s}px Poppins,Rubik,sans-serif`,o.textAlign=["left","center","right"][i.al&3],o.textBaseline=i.al&256?"middle":"alphabetic",o.lineJoin="round",o.strokeStyle=v,o.lineWidth=s*.14;let _=l+s*(i.al&256?.07:0);o.strokeText(r,d,_),o.fillStyle=S||i.col,o.fillText(r,d,_)}},t=(o,d)=>(...l)=>{let s=a();if(i.k=s.k,i.t=s.t,o==="text"){i.col=s.C(l[5]);let[r,S,,v,_,I,D]=l;if(i.al=_,f.text&&f.text(s.x,r,S,v,I,D,i))return}else if(f[o]&&f[o](s.x,...l,i))return;d(...l)};return{...n,rect:t("rect",n.rect),circ:t("circ",n.circ),poly:t("poly",n.poly),line:t("line",n.line),text:t("text",n.text)}}var{PI:ke,sin:X,cos:Ie,min:Re,max:x1,abs:B1}=Math,ee=(e,n,a,f,i,t)=>{let o=e.createLinearGradient(n,a,f,i);return t.forEach(([d,l])=>o.addColorStop(d,l)),o},ca=(e,n,a,f,i)=>{let t=e.createRadialGradient(n,a,0,n,a,f);return i.forEach(([o,d])=>t.addColorStop(o,d)),t},Ce=(e,n,a,f)=>{e.fillStyle=ee(e,0,0,0,a,f),e.fillRect(0,0,n,a)},Be=(e,n,a,f,i)=>{e.fillStyle=ca(e,n,a,f,[[0,i],[1,i.replace(/[\d.]+\)$/,"0)")]]),e.fillRect(n-f,a-f,f*2,f*2)},m1=(e,n,a,f,i)=>{for(let t=0;t<f;t++){let o=.5+i()*1.5,d=i()*n,l=i()*a;e.fillStyle=`rgba(235,240,255,${.25+i()*.65})`,e.beginPath(),e.arc(d,l,o,0,7),e.fill(),o>1.7&&Be(e,d,l,9,"rgba(200,215,255,.45)")}},fe=(e,n,a,f,i,t,o,d,l,s=.35)=>{let r=()=>{e.beginPath(),e.moveTo(-20,a+20);for(let S=-20;S<=n+20;S+=12)e.lineTo(S,f+X(S*t+o)*i+X(S*t*2.3+o*1.7)*i*.35);e.lineTo(n+20,a+20),e.closePath()};e.fillStyle=ee(e,0,f-i*1.4,0,Re(a,f+a*.42),[[0,d],[1,l]]),r(),e.fill(),e.save(),r(),e.clip();for(let[S,v]of[[26,.07],[13,.12],[4,s]])e.lineWidth=S,e.strokeStyle=`rgba(255,255,255,${v})`,r(),e.stroke();e.restore()},Na=(e,n,a,f,i)=>n+X(e*f+i)*a+X(e*f*2.3+i*1.7)*a*.35,_1=(e,n,a,f,i="#ffe9b8")=>{Be(e,n,a,f*4.2,"rgba(255,240,205,.32)"),L(e,n,a,f,i,{shadow:0}),e.fillStyle="rgba(120,90,60,.13)";for(let[t,o,d]of[[.2,-.1,.2],[-.3,.35,.14],[.35,.4,.1]])e.beginPath(),e.arc(n+t*f,a+o*f,d*f,0,7),e.fill()},Me=(e,n,a,f,i="#ffffff",t=1)=>{e.save(),e.globalAlpha=t;for(let[o,d,l]of[[-.95,.12,.36],[-.45,-.12,.52],[.15,-.26,.62],[.75,-.02,.46],[1.15,.16,.3],[.1,.12,.5]]){let s=n+o*f,r=a+d*f,S=l*f;e.fillStyle=e.createRadialGradient(s-S*.35,r-S*.45,S*.1,s,r,S);let v=e.fillStyle;v.addColorStop(0,"#ffffff"),v.addColorStop(.55,i),v.addColorStop(1,V(i,-.22)),e.beginPath(),e.arc(s,r,S,0,7),e.fill()}e.restore()},w1=(e,n,a,f,i)=>{K(e,t=>{t.beginPath(),t.moveTo(n,a),t.lineTo(n,a-f*.3)},f*.09,Fe,5);for(let t=0;t<4;t++){let o=f*(.36-.07*t),d=a-f*(.16+.2*t),l=f*.34;e.fillStyle=ee(e,n-o,0,n+o,0,[[0,V(i,-.15)],[.32,V(i,.42)],[.5,he(ue(i))],[1,V(i,-.62)]]),e.beginPath(),e.moveTo(n,d-l),e.quadraticCurveTo(n+o*.35,d-l*.35,n+o,d),e.quadraticCurveTo(n,d+l*.24,n-o,d),e.quadraticCurveTo(n-o*.35,d-l*.35,n,d-l),e.fill()}},la=(e,n,a,f,i=1)=>{K(e,d=>{d.beginPath(),d.moveTo(n,a),d.quadraticCurveTo(n+i*f*.05,a-f*.5,n+i*f*.28,a-f*.92)},f*.085,pe("#a8662c"),6);let t=n+i*f*.28,o=a-f*.92;for(let d=0;d<7;d++){let l=-ke*.98+d*ke*.32,s=f*(.46+.06*(d%2)),r=t+Ie(l)*s,S=o+X(l)*s*.62+f*.2;e.fillStyle=ee(e,t,o-f*.3,t,o+f*.3,[[0,"#8af08a"],[.4,"#1fa64f"],[1,"#0a4a2c"]]),e.beginPath(),e.moveTo(t,o),e.quadraticCurveTo((t+r)/2,(o+S)/2-f*.27,r,S),e.quadraticCurveTo((t+r)/2,(o+S)/2-f*.1,t,o),e.fill()}L(e,t-f*.03,o+f*.05,f*.055,"#8a4a1c",{shadow:0}),L(e,t+f*.06,o+f*.06,f*.05,"#8a4a1c",{shadow:0})},z1=(e,n,a,f,i)=>{let t=[[-.9,0],[-.62,-.52],[-.3,-.42],[-.05,-1],[.28,-.62],[.52,-.7],[.9,0]].map(([o,d])=>[n+o*f+(i()-.5)*f*.1,a+d*f*(.9+i()*.25)]);e.fillStyle=ee(e,n-f*.5,a-f,n+f*.7,a,[[0,"#ffffff"],[.35,"#bdeaff"],[1,"#2f7fc0"]]),e.beginPath(),t.forEach((o,d)=>e[d?"lineTo":"moveTo"](...o)),e.closePath(),e.fill(),e.fillStyle="rgba(20,90,160,.36)",e.beginPath(),e.moveTo(...t[3]),e.lineTo(...t[4]),e.lineTo(...t[5]),e.lineTo(...t[6]),e.lineTo(n+f*.12,a),e.closePath(),e.fill(),e.strokeStyle="rgba(255,255,255,.85)",e.lineWidth=x1(1.5,f*.02),e.beginPath(),t.slice(1,4).forEach((o,d)=>e[d?"lineTo":"moveTo"](...o)),e.stroke()},u1=(e,n,a,f,i,t=Fe,o="#c98a22")=>{e.save(),e.shadowColor="rgba(10,2,10,.6)",e.shadowBlur=f*.2,e.shadowOffsetX=f*.12,e.shadowOffsetY=f*.18,e.fillStyle=ca(e,n-f*.4,a-f*.5,f*2,[[0,V(o,.6)],[.35,he(ue(o))],[1,V(o,-.7)]]),e.beginPath();for(let d=0;d<i;d++){let l=d/i*ke*2,s=ke/i;for(let[r,S]of[[-.5,1],[-.32,1.17],[.32,1.17],[.5,1]])e.lineTo(n+Ie(l+s*r*1.1)*f*S,a+X(l+s*r*1.1)*f*S)}e.closePath(),e.fill(),e.restore(),K(e,d=>{d.beginPath(),d.arc(n,a,f*.82,0,7)},f*.1,t,6);for(let d=0;d<5;d++){let l=d/5*ke*2;e.fillStyle="rgba(20,6,12,.75)",e.beginPath(),e.arc(n+Ie(l)*f*.48,a+X(l)*f*.48,f*.17,0,7),e.fill()}L(e,n,a,f*.2,"#e6eeff",{shadow:0})},H1=(e,n,a,f,i,t)=>{e.save(),e.shadowColor="rgba(4,4,40,.45)",e.shadowBlur=16,e.shadowOffsetY=8,e.fillStyle=ee(e,0,0,0,f*2.2,[[0,V(a,-.12)],[.6,he(ue(a))],[1,V(a,.16)]]),e.beginPath(),e.moveTo(-20,-20),e.lineTo(-20,f);let o=-20,d=[];for(;o<n+20;){let l=t*(.55+i()*.7),s=f+i()*f*1.5;e.lineTo(o,f),e.bezierCurveTo(o+l*.14,f,o+l*.08,s,o+l*.3,s),e.bezierCurveTo(o+l*.52,s,o+l*.46,f,o+l*.62,f),d.push([o+l*.22,f,s]),o+=l}e.lineTo(n+20,-20),e.fill(),e.restore(),e.strokeStyle="rgba(255,255,255,.75)",e.lineWidth=4,e.lineCap="round";for(let[l,s,r]of d)r-s>30&&(e.beginPath(),e.moveTo(l,s+14),e.lineTo(l,r-18),e.stroke())},xe=(e,n)=>(a,f,i,t)=>{let o=ne(e*13+1);for(let d=0;d<e;d++)n(a,f,i,t,o(),o(),o(),d)},Oa=xe(46,(e,n,a,f,i,t,o)=>{let d=((i*n+X(f*.5+t*9)*26+f*10*o)%n+n)%n,l=(t*a+f*(16+o*34))%a;e.fillStyle=`rgba(255,255,255,${.35+o*.5})`,e.beginPath(),e.arc(d,l,1+o*2.4,0,7),e.fill()}),wa=xe(20,(e,n,a,f,i,t,o)=>{let d=i*n+X(f*.4*o+i*20)*50,l=a*(.4+t*.55)+Ie(f*.5*o+t*20)*26,s=.35+.65*B1(X(f*(.6+o)+i*30));e.globalAlpha=s,Be(e,d,l,15,"rgba(255,236,120,.6)"),e.fillStyle="#fffbd0",e.beginPath(),e.arc(d,l,1.9,0,7),e.fill(),e.globalAlpha=1}),W1=xe(16,(e,n,a,f,i,t,o,d)=>{let l=a-(t*a+f*(14+o*22))%(a+80)+40,s=i*n+X(f*.7+d)*16,r=5+o*15;e.strokeStyle="rgba(255,255,255,.5)",e.lineWidth=1.5,e.beginPath(),e.arc(s,l,r,0,7),e.stroke(),e.fillStyle="rgba(255,255,255,.07)",e.fill(),e.fillStyle="rgba(255,255,255,.85)",e.beginPath(),e.ellipse(s-r*.4,l-r*.42,r*.24,r*.13,-.7,0,7),e.fill()}),za=xe(22,(e,n,a,f,i,t,o)=>{let d=a-(t*a+f*(20+o*40))%a,l=i*n+X(f+i*9)*14;e.fillStyle=`rgba(255,${150+o*90|0},60,${.25+.6*d/a})`,e.beginPath(),e.arc(l,d,1+o*1.8,0,7),e.fill()}),Da=(e,n)=>xe(26,(a,f,i,t,o,d,l)=>{let s=i*(e+d*(1-e)),r=18+l*46;a.globalAlpha=x1(0,X(t*(.6+l)+o*20))*.55,a.strokeStyle=n,a.lineWidth=2,a.lineCap="round",a.beginPath(),a.moveTo(o*f-r/2,s),a.lineTo(o*f+r/2,s),a.stroke(),a.globalAlpha=1}),ia=(...e)=>(...n)=>e.forEach(a=>a(...n)),ba={inn:{paint(e,n,a){let f=ne(31),i=Re(a,n*1.3);Ce(e,n,a,[[0,"#050824"],[.6,"#171a56"],[1,"#2b2466"]]),m1(e,n,a*.62,130,f),_1(e,n*.86,a*.15,i*.06,"#ffe6b0"),Me(e,n*.13,a*.2,i*.08,"#4a4a92",.5),fe(e,n,a,a*.66,28,.005,1,"#232a6a","#0b0f36",.18);for(let t=0;t<14;t++)w1(e,(t+.5)*n/14+f()*24,a*(.73+f()*.03),i*(.13+f()*.1),"#1d3f6a");fe(e,n,a,a*.79,12,.006,3,"#2a3a6a","#0a1030",.25)},live:xe(12,(e,n,a,f,i,t,o)=>{let d=i*n+X(f*.3*o+i*20)*40,l=a*(.62+t*.3)+Ie(f*.4*o+t*20)*18;e.globalAlpha=.25+.45*B1(X(f*(.4+o*.6)+i*30)),Be(e,d,l,12,"rgba(255,226,120,.5)"),e.fillStyle="#fff3c0",e.beginPath(),e.arc(d,l,1.6,0,7),e.fill(),e.globalAlpha=1})},deep:{paint(e,n,a){let f=ne(21),i=Re(a,n*1.35);Ce(e,n,a,[[0,"#3fc4e0"],[.3,"#1a7fc0"],[.7,"#0c3f8a"],[1,"#071c4e"]]),e.save(),e.globalCompositeOperation="lighter";for(let d=0;d<7;d++){let l=n*(.04+d*.15),s=n*(.03+f()*.04);e.fillStyle=ee(e,0,0,0,a*.8,[[0,"rgba(190,250,255,.26)"],[1,"rgba(120,220,255,0)"]]),e.beginPath(),e.moveTo(l-s*.5,-10),e.lineTo(l+s*.5,-10),e.lineTo(l+s*2.2-n*.1,a*.8),e.lineTo(l-s*1.6-n*.1,a*.8),e.fill()}e.restore(),fe(e,n,a,a*.8,20,.005,2,"#2a7fb0","#0a2c60",.2),fe(e,n,a,a*.9,12,.007,5,"#e6c98a","#7a6a6a",.5);let t=(d,l,s,r)=>{let S=(v,_,I,D,J)=>{let O=v+Ie(I)*D,U=_+X(I)*D;K(e,le=>{le.beginPath(),le.moveTo(v,_),le.lineTo(O,U)},x1(2,s*.09*J),pe(r),6),J>.45?(S(O,U,I-.42,D*.74,J*.74),S(O,U,I+.38,D*.78,J*.74)):L(e,O,U,s*.05,r,{shadow:0})};S(d,l,-ke/2,s*.34,1)},o=(d,l,s)=>{for(let r=0;r<4;r++){let S=d+r*s*.12;K(e,v=>{v.beginPath(),v.moveTo(S,l),v.bezierCurveTo(S+s*.12,l-s*.3,S-s*.14,l-s*.6,S+s*.05,l-s*(.8+r%2*.25))},s*.07,pe("#22b56a"),6)}};t(n*.07,a*.96,i*.26,"#ff4f7a"),t(n*.93,a*.97,i*.3,"#ff8a2f"),o(n*.17,a*.96,i*.2),o(n*.8,a*.97,i*.17),L(e,n*.25,a*.955,i*.028,"#8f5cf0"),L(e,n*.72,a*.965,i*.036,"#5a7fd0"),L(e,n*.29,a*.97,i*.018,"#ff6fb0")},live:ia(W1,xe(9,(e,n,a,f,i,t,o,d)=>{let l=d%2?1:-1,s=9+o*13,r=((i*n+l*f*(12+o*20))%(n+80)+n+80)%(n+80)-40,S=a*(.24+t*.52)+X(f*.8+d)*9,v=["#ffc21f","#ff6a3f","#46e0ff"][d%3];e.save(),e.globalAlpha=.75,e.translate(r,S),e.scale(l,1),e.fillStyle=V(v,-.2),e.beginPath(),e.moveTo(-s*.8,0),e.lineTo(-s*1.6,-s*.6+X(f*7+d)*s*.2),e.lineTo(-s*1.6,s*.6+X(f*7+d)*s*.2),e.fill(),e.fillStyle=ee(e,0,-s*.6,0,s*.6,[[0,V(v,.6)],[.5,he(ue(v))],[1,V(v,-.4)]]),e.beginPath(),e.ellipse(0,0,s,s*.58,0,0,7),e.fill(),e.fillStyle="#0a0f2c",e.beginPath(),e.arc(s*.55,-s*.1,s*.12,0,7),e.fill(),e.restore()}))},sea:{paint(e,n,a){let f=ne(4),i=a*.5;Ce(e,n,a,[[0,"#160f4e"],[.3,"#4a2b9a"],[.5,"#ff8f7a"]]),m1(e,n,i*.7,60,f),_1(e,n*.82,a*.2,Re(n,a)*.085),Me(e,n*.16,a*.24,Re(n,a)*.1,"#c9b4ff",.8),Me(e,n*.58,a*.12,Re(n,a)*.065,"#b49cf0",.6),e.fillStyle=ee(e,0,i,0,a,[[0,"#ff9f86"],[.07,"#8a5fd0"],[.3,"#1f5fc0"],[1,"#071a4e"]]),e.fillRect(0,i,n,a);for(let o=0;o<9;o++){e.fillStyle=`rgba(255,235,200,${.3-o*.028})`;let d=n*(.05+o*.011);e.beginPath(),e.ellipse(n*.82,i+8+o*o*a*.0065,d,2.5+o*.7,0,0,7),e.fill()}let t=(o,d,l,s)=>{e.fillStyle="rgba(4,16,60,.45)",e.beginPath(),e.ellipse(o+l*.1,d+l*.1,l*1.25,l*.2,0,0,7),e.fill(),e.fillStyle=ee(e,o,d-l*.36,o,d+l*.1,[[0,"#ffeeb8"],[1,"#c98a3a"]]),e.beginPath(),e.ellipse(o,d,l*1.1,l*.2,0,0,7),e.fill(),e.fillStyle=ee(e,o-l*.5,d-l*.4,o+l*.5,d,[[0,"#8df07a"],[.5,"#27a64a"],[1,"#0c5a34"]]),e.beginPath(),e.ellipse(o,d-l*.05,l*.8,l*.24,0,ke,0),e.fill(),la(e,o-l*.2,d-l*.2,l*1.15,s),la(e,o+l*.22,d-l*.18,l*.8,-s)};t(n*.12,a*.7,Re(n,a)*.15,1),t(n*.9,a*.78,Re(n,a)*.17,-1),t(n*.62,a*.535,Re(n,a)*.05,1),fe(e,n,a,a*.93,8,.012,1,"#2a7fe0","#0a2a6a",.6),fe(e,n,a,a*.985,8,.015,3,"#3a9cf0","#0c3a86",.7)},live:Da(.54,"#cfe6ff")},rail:{paint(e,n,a){let f=ne(8);Ce(e,n,a,[[0,"#12305e"],[.35,"#e0705a"],[.55,"#ffc36a"]]),Be(e,n*.3,a*.42,a*.5,"rgba(255,220,130,.6)"),L(e,n*.3,a*.42,a*.07,"#ffd24a",{shadow:0}),Me(e,n*.72,a*.16,a*.09,"#ffc0a0",.9),Me(e,n*.12,a*.14,a*.06,"#ffb090",.8);let i=(l,s,r,S)=>{e.fillStyle=ee(e,l-r,s-r,l+r,s,[[0,V(S,.35)],[.5,he(ue(S))],[1,V(S,-.4)]]),e.beginPath(),e.moveTo(l-r*1.1,s),e.lineTo(l-r*.1,s-r*1.05),e.lineTo(l+r*1.1,s),e.fill(),e.fillStyle=V(S,-.5),e.beginPath(),e.moveTo(l-r*.1,s-r*1.05),e.lineTo(l+r*1.1,s),e.lineTo(l+r*.15,s),e.lineTo(l+r*.08,s-r*.5),e.fill(),e.fillStyle="#fff4ea",e.beginPath(),e.moveTo(l-r*.1,s-r*1.05),e.lineTo(l+r*.18,s-r*.76),e.lineTo(l+r*.02,s-r*.7),e.lineTo(l-r*.1,s-r*.78),e.lineTo(l-r*.2,s-r*.68),e.lineTo(l-r*.36,s-r*.76),e.fill()};i(n*.12,a*.66,a*.34,"#7a4a8a"),i(n*.86,a*.68,a*.4,"#6a3f86"),i(n*.6,a*.66,a*.26,"#8f5a92"),fe(e,n,a,a*.66,16,.006,1,"#4fb87a","#12503e");let t=a*.8,o=a*.19,d=a*.066;e.save(),e.fillStyle=ee(e,0,t,0,a,[[0,"#d98a62"],[1,"#7a3a2a"]]),e.beginPath(),e.rect(-30,t,n+60,a*.3);for(let l=-10;l<n+o;l+=o)e.moveTo(l+d,a*1.1),e.lineTo(l+d,t+a*.09),e.arc(l,t+a*.09,d,0,ke,!0),e.lineTo(l-d,a*1.1),e.closePath();e.fill("evenodd"),e.strokeStyle="rgba(255,225,190,.7)",e.lineWidth=2.5;for(let l=-10;l<n+o;l+=o)e.beginPath(),e.arc(l,t+a*.09,d,0,ke,!0),e.stroke();ge(e,-20,t-a*.02,n+40,a*.045,"#e0905c",{r:.1}),e.restore(),fe(e,n,a,a*.96,10,.01,2,"#3f9a5a","#0a3a2c");for(let l=0;l<9;l++)w1(e,(l<5?l*.045:.8+(l-5)*.055)*n+f()*14,a*(.95+f()*.05),a*(.13+f()*.08),"#1f8a52")},live(e,n,a,f){let i=a*.052,t=f*46%(n+i*22)-i*20,o=a*.78;for(let d=0;d<4;d++){let l=t+d*i*3.5,s=["#2f7dff","#ffc21f","#22c56a","#ff3b4e"][d];if(l>-i*5&&l<n+i*3){for(let r of[.6,2.4])L(e,l+r*i,o-i*.1,i*.3,"#39425e",{shadow:0});if(ge(e,l,o-i*1.75,i*3.1,i*1.6,s,{r:.24}),d<3)for(let r of[.35,1.25,2.15])ge(e,l+r*i,o-i*1.4,i*.62,i*.52,"#ffe9a0",{r:.2,deep:0});else{ge(e,l+i*.3,o-i*2.5,i*.42,i*.85,"#39425e",{r:.2});for(let r=0;r<5;r++)L(e,l+i*.5-r*i*.55-f*24%(i*.55),o-i*2.9-r*i*.3,i*(.22+r*.09),"#e9eefc",{shadow:0})}}}}},candy:{paint(e,n,a){let f=ne(5);Ce(e,n,a,[[0,"#3a0f5e"],[.5,"#a02f96"],[1,"#ff7ab0"]]),m1(e,n,a*.5,40,f),Me(e,n*.14,a*.24,a*.12,"#ffc0e4",.9),Me(e,n*.84,a*.16,a*.1,"#ffb0dc",.85),fe(e,n,a,a*.72,26,.005,1,"#d04aa8","#5a1660"),fe(e,n,a,a*.86,18,.007,4,"#ff6fb0","#7a1a66");let i=(o,d,l,s)=>{L(e,o,d,l,s),e.save(),e.beginPath(),e.arc(o,d,l,0,7),e.clip(),e.strokeStyle=V(s,-.4),e.lineWidth=l*.035;for(let r=-4;r<5;r++)e.beginPath(),e.ellipse(o+r*l*.14,d,l*1.05,l*.5,.7,0,7),e.stroke();e.strokeStyle="rgba(255,255,255,.3)";for(let r=-3;r<4;r++)e.beginPath(),e.ellipse(o,d+r*l*.16,l*.5,l*1.05,.9,0,7),e.stroke();e.restore(),L(e,o-l*.3,d-l*.4,1,"#ffffff",{shadow:0})},t=(o,d)=>K(e,l=>{l.beginPath(),l.moveTo(...o[0]),l.bezierCurveTo(...o[1],...o[2],...o[3])},a*.016,pe(d),6);t([[n*.1,a*.9],[n*.25,a*1.05],[n*.2,a*.7],[n*.33,a*.98]],"#23cfe0"),t([[n*.92,a*.86],[n*.75,a*1.02],[n*.86,a*.72],[n*.68,a*.99]],"#ffc21f"),i(n*.09,a*.82,a*.12,"#23cfe0"),i(n*.92,a*.8,a*.14,"#ffc21f"),i(n*.19,a*.92,a*.075,"#8f5cf0"),i(n*.82,a*.93,a*.065,"#ff3b6e")},live:W1},paint:{paint(e,n,a){let f=ne(6);Ce(e,n,a,[[0,"#2f63d8"],[1,"#0e2472"]]);for(let t=0;t<16;t++){let o=["#ff3b4e","#ffc21f","#22c56a","#ff7a1f","#a64dff"][t%5];e.globalAlpha=.5,Fa(e,f()*n,a*(.35+f()*.5),a*(.02+f()*.05),o,f),e.globalAlpha=1}H1(e,n,"#a64dff",a*.13,ne(3),a*.24),H1(e,n,"#ff3b6e",a*.085,ne(9),a*.2),H1(e,n,"#ffc21f",a*.04,ne(15),a*.17);let i=(t,o,d,l)=>{e.fillStyle="rgba(4,8,50,.5)",e.beginPath(),e.ellipse(t+d*.15,o+d*.05,d*.75,d*.16,0,0,7),e.fill(),e.fillStyle=ee(e,t-d*.5,0,t+d*.5,0,[[0,"#4b587f"],[.2,"#ffffff"],[.42,"#aebbd8"],[.75,"#4b587f"],[1,"#9fb0d8"]]),e.beginPath(),e.roundRect(t-d*.5,o-d,d,d,d*.06),e.fill(),e.fillStyle=ee(e,t-d*.5,0,t+d*.5,0,[[0,V(l,-.4)],[.22,V(l,.5)],[.5,he(ue(l))],[1,V(l,-.5)]]),e.fillRect(t-d*.5,o-d*.7,d,d*.48),e.beginPath(),e.ellipse(t,o-d,d*.5,d*.13,0,0,7),e.fillStyle="#dfe8fb",e.fill(),e.beginPath(),e.ellipse(t,o-d,d*.43,d*.095,0,0,7),e.fillStyle=V(l,.1),e.fill();for(let[s,r]of[[-.3,.5],[-.12,.28],[.2,.42]])K(e,S=>{S.beginPath(),S.moveTo(t+s*d,o-d*.93),S.lineTo(t+s*d,o-d*(.93-r))},d*.11,pe(l),6)};e.fillStyle=ee(e,0,a*.84,0,a,[[0,"#3a6fe6"],[1,"#0a1a58"]]),e.fillRect(0,a*.84,n,a),e.fillStyle="rgba(255,255,255,.4)",e.fillRect(0,a*.84,n,2.5),i(n*.1,a*.95,a*.2,"#22c56a"),i(n*.22,a*.97,a*.13,"#ff7a1f"),i(n*.9,a*.96,a*.22,"#ff3b4e"),i(n*.79,a*.98,a*.13,"#ffc21f")},live:W1},meadow:{paint(e,n,a){let f=ne(7);Ce(e,n,a,[[0,"#1f8fe0"],[.6,"#bdf0ff"]]),Be(e,n*.8,a*.16,a*.5,"rgba(255,250,200,.75)"),L(e,n*.8,a*.16,a*.075,"#ffd83a",{shadow:0}),Me(e,n*.16,a*.18,a*.11,"#e6f4ff"),Me(e,n*.56,a*.1,a*.07,"#e6f4ff"),Me(e,n*.95,a*.34,a*.08,"#e6f4ff"),fe(e,n,a,a*.6,30,.0045,1,"#8fe06a","#2f9a4a"),fe(e,n,a,a*.74,24,.006,3,"#5fc84f","#157a3c");for(let i=0;i<7;i++){let t=(i<4?i*.06:.78+(i-4)*.08)*n+20,o=Na(t,a*.74,24,.006,3)+8,d=a*(.08+f()*.04);K(e,l=>{l.beginPath(),l.moveTo(t,o),l.lineTo(t,o-d*.7)},d*.14,Fe,5),L(e,t-d*.3,o-d*.85,d*.4,"#2fb84a",{shadow:0}),L(e,t+d*.3,o-d*.8,d*.38,"#2fb84a",{shadow:0}),L(e,t,o-d*1.15,d*.46,"#3ccf5a",{shadow:0})}fe(e,n,a,a*.9,14,.009,5,"#4fc044","#0c5a30",.5);for(let i=0;i<26;i++){let t=f()*n,o=a*(.92+f()*.08),d=a*.011;for(let l=0;l<5;l++)L(e,t+Ie(l*1.257)*d*1.2,o+X(l*1.257)*d*1.2,d*.85,["#ff6fa8","#ffffff","#ffc21f"][i%3],{shadow:0});L(e,t,o,d*.8,"#ffb01f",{shadow:0})}for(let[i,t]of[[n*.07,1],[n*.94,-1]])K(e,o=>{o.beginPath(),o.moveTo(i,a*1.01),o.lineTo(i,a*.78)},a*.018,Fe,6),e.save(),e.translate(i,a*.79),e.rotate(t*.06),ge(e,-a*.1,-a*.06,a*.2,a*.11,"#ffb52e",{r:.18,shadow:1}),e.fillStyle="#7a2c00",e.font=`800 ${a*.06}px Poppins,sans-serif`,e.textAlign="center",e.textBaseline="middle",e.fillText("!",0,-a*.005),e.restore()},live:xe(9,(e,n,a,f,i,t,o,d)=>{let l=(i*n+f*(14+o*16))%(n+40)-20,s=a*(.3+t*.5)+X(f*2+d)*14,r=B1(X(f*9+d)),S=["#ff7ac0","#ffc21f","#ffffff"][d%3];e.fillStyle=S;for(let v of[-1,1])e.beginPath(),e.ellipse(l+v*5*r,s,6*r+1,8,v*.4,0,7),e.fill();e.fillStyle="#2a1a30",e.fillRect(l-1,s-6,2,12)})},ice:{paint(e,n,a){let f=ne(9);Ce(e,n,a,[[0,"#04103a"],[.55,"#0f4a86"],[1,"#5fc8f0"]]),m1(e,n,a*.55,90,f);for(let[t,o,d]of[[.16,"80,255,190",.34],[.24,"110,170,255",.3],[.1,"200,120,255",.22]]){e.save(),e.globalCompositeOperation="lighter";for(let l=-10;l<n+10;l+=5){let s=a*t+X(l*.006+t*30)*a*.05+X(l*.017)*a*.016,r=a*(.2+.07*X(l*.021+t*9));e.fillStyle=ee(e,0,s-r*.35,0,s+r,[[0,`rgba(${o},0)`],[.3,`rgba(${o},${d})`],[1,`rgba(${o},0)`]]),e.fillRect(l,s-r*.35,5,r*1.35)}e.restore()}z1(e,n*.1,a*.74,a*.34,f),z1(e,n*.88,a*.75,a*.42,f),z1(e,n*.66,a*.72,a*.2,f),z1(e,n*.32,a*.72,a*.17,f),e.fillStyle=ee(e,0,a*.72,0,a,[[0,"#bff0ff"],[.12,"#4fb4e6"],[1,"#0a3a72"]]),e.fillRect(0,a*.72,n,a),e.fillStyle="rgba(255,255,255,.7)",e.fillRect(0,a*.72,n,2);for(let t=0;t<7;t++){let o=(t+f())*n/7,d=a*(.77+f()*.2),l=a*(.06+f()*.1);e.fillStyle="rgba(6,40,90,.35)",e.beginPath(),e.ellipse(o+5,d+9,l,l*.24,0,0,7),e.fill(),e.fillStyle="#8fd4f2",e.beginPath(),e.ellipse(o,d+l*.07,l,l*.24,0,0,7),e.fill(),e.fillStyle="#f4fcff",e.beginPath(),e.ellipse(o,d,l,l*.23,0,0,7),e.fill()}let i=(t,o,d)=>{L(e,t,o-d*.5,d*.46,"#232c4e"),L(e,t,o-d*1.08,d*.32,"#232c4e",{shadow:0}),e.fillStyle="#f4f8ff",e.beginPath(),e.ellipse(t,o-d*.44,d*.28,d*.36,0,0,7),e.fill();for(let l of[-1,1])e.fillStyle="#fff",e.beginPath(),e.arc(t+l*d*.11,o-d*1.12,d*.085,0,7),e.fill(),e.fillStyle="#0a0f2c",e.beginPath(),e.arc(t+l*d*.1,o-d*1.11,d*.045,0,7),e.fill(),e.fillStyle="#ff9a1f",e.beginPath(),e.ellipse(t+l*d*.16,o-d*.03,d*.16,d*.07,0,0,7),e.fill();e.fillStyle="#ffb52e",e.beginPath(),e.moveTo(t-d*.09,o-d*1.02),e.lineTo(t+d*.09,o-d*1.02),e.lineTo(t,o-d*.88),e.fill()};i(n*.06,a*.95,a*.085),i(n*.125,a*.98,a*.065),i(n*.95,a*.96,a*.09)},live:Oa},works:{paint(e,n,a){Ce(e,n,a,[[0,"#6a2410"],[1,"#1c0808"]]),Be(e,n*.5,a*1.05,a*.9,"rgba(255,130,30,.5)");for(let t=0,o=0;t<a;t+=a*.075,o++)for(let d=-(o%2)*a*.08;d<n;d+=a*.16)e.fillStyle="rgba(255,170,110,.045)",e.beginPath(),e.roundRect(d+2,t+2,a*.16-4,a*.075-4,4),e.fill();u1(e,n*.08,a*.26,a*.17,12),u1(e,n*.185,a*.545,a*.12,9,ye,"#7f8bb0"),u1(e,n*.05,a*.82,a*.21,14),u1(e,n*.93,a*.2,a*.14,10,ye,"#7f8bb0"),u1(e,n*.94,a*.62,a*.23,16),u1(e,n*.82,a*.92,a*.13,10,ye,"#7f8bb0");let f=[[n*.3,-20],[n*.3,a*.12],[n*.72,a*.12],[n*.72,-20]];K(e,t=>{t.beginPath(),t.moveTo(...f[0]),t.arcTo(...f[1],...f[2],24),t.arcTo(...f[2],...f[3],24),t.lineTo(...f[3])},a*.035,pe("#c0562a"),8),ta(e,n*.5,a*.12,a*.055,a*.05,ke/2)},live:za},camp:{paint(e,n,a){let f=ne(12),i=Re(a,n*1.3);Ce(e,n,a,[[0,"#050a2c"],[.6,"#1f3f7a"],[1,"#3f7a8a"]]),m1(e,n,a*.6,120,f),_1(e,n*.14,a*.17,a*.07,"#f4f0ff"),fe(e,n,a,a*.6,34,.005,1,"#24507a","#0c2040",.25);for(let d=0;d<16;d++)w1(e,(d+.5)*n/16+f()*20,a*(.68+f()*.04),i*(.14+f()*.09),"#1a5a5a");fe(e,n,a,a*.74,16,.006,2,"#2a7a52","#0a2f2a",.3);for(let d=0;d<8;d++)w1(e,(d<4?d*.06:.79+(d-4)*.07)*n+f()*10,a*(.86+f()*.06),i*(.26+f()*.12),"#1f9a5a");fe(e,n,a,a*.91,10,.01,4,"#3aa050","#0a3a24",.45);let t=n*.09,o=a*.96;Be(e,t,o-a*.05,a*.32,"rgba(255,150,40,.6)");for(let d of[-.35,.35])K(e,l=>{l.beginPath(),l.moveTo(t-Ie(d)*a*.055,o-X(d)*a*.055),l.lineTo(t+Ie(d)*a*.055,o+X(d)*a*.055)},a*.022,pe("#8a4a1c"),6)},live:ia(wa,(e,n,a,f)=>{let i=n*.09,t=a*.955;for(let[o,d,l]of[[1,"#ff5a1f",0],[.7,"#ffa01f",1.3],[.42,"#ffe98a",2.2]]){let s=a*.1*o*(1+.12*X(f*9+l)),r=a*.034*o*1.2,S=X(f*6+l)*r*.35;e.fillStyle=d,e.beginPath(),e.moveTo(i-r,t),e.bezierCurveTo(i-r*1.5,t-s*.45,i-r*.2+S,t-s*.6,i+S,t-s),e.bezierCurveTo(i+r*.4+S,t-s*.6,i+r*1.5,t-s*.45,i+r,t),e.closePath(),e.fill()}})}};function Fa(e,n,a,f,i,t){e.fillStyle=V(i,0),e.beginPath(),e.arc(n,a,f,0,7),e.fill();for(let o=0;o<7;o++){let d=t()*7,l=f*(1+t()*.7);e.beginPath(),e.arc(n+Ie(d)*l,a+X(d)*l,f*(.12+t()*.2),0,7),e.fill()}e.fillStyle="rgba(255,255,255,.6)",e.beginPath(),e.ellipse(n-f*.35,a-f*.4,f*.25,f*.13,-.7,0,7),e.fill()}var{min:je,max:ae,abs:ra,floor:D1,round:h1,sin:Za,PI:j1}=Math,Ye=512,T1=514,sa=521,Y1=525,Sa=526,a1=e=>document.querySelector(e);function ua(e){let n=A1[e.engine],a=ba[n.scene],f=matchMedia("(prefers-reduced-motion:reduce)").matches,i=0,t,o,d,l=document.createElement("canvas"),s=l.getContext("2d"),r=[],S={x:0,y:0,w:1,h:1},v={},_=1,I="",D="",J="day",O=0,U=0,le=!1,ie=1,H=0,Le=1,se=0,Se=!1,R=null,P=null,F=null,Ae=!1,me=1,Te=null,ce="",P1="",Ue=0,Ne=0,te=0,t1=()=>D1((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5),n1=b=>[1,3,5].map(u=>parseInt(b.slice(u,u+2),16)),Ve=(b,u,p)=>b.map((m,y)=>m+(u[y]-m)*p),f1=n1("#241a22"),$e=n1(e.paper||"#f7ead0"),Oe=n1("#fffaf0");function w(b,u,p){let m=[b/.965,u/.91,p/.8],y=ae(...m),G=je(...m),Q=ae(b,u,p)-je(b,u,p);if(y-G<.04||Q<.02){let We=Q<.02?b:m[0];return We>=.99?Q<.02?Oe:$e:Ve(f1,$e,We**.92)}let q=ae(b,u,p),De=je(b,u,p),ve=q-De,I1=q===b?((u-p)/ve+6)%6:q===u?(p-b)/ve+2:(b-u)/ve+4,Ze=ve/q,Qe=q;Ze=Ze*.8,Qe=Qe*.9+.04;let e1=We=>{let q1=(We+I1)%6;return 255*(Qe-Qe*Ze*ae(0,je(q1,4-q1,1)))};return[e1(5),e1(3),e1(1)]}let oe=b=>b<0?null:r[b]||"#000",Ee={err(b){P1=b,console.error(b)},rect(b,u,p,m,y){s.fillStyle=oe(y),s.fillRect(b,u,p,m)},line(b,u,p,m,y,G){s.strokeStyle=oe(G),s.lineWidth=ae(y,o1()),s.lineCap=y>2?"round":"square",s.beginPath(),s.moveTo(b+.5,u+.5),s.lineTo(p+.5,m+.5),s.stroke()},poly(b,u,p,m){s.beginPath();for(let y=0;y<u;y++)s[y?"lineTo":"moveTo"](b[y*2]+.5,b[y*2+1]+.5);s.closePath(),p>=0&&(s.fillStyle=oe(p),s.fill()),m>=0&&(s.strokeStyle=oe(m),s.lineWidth=o1(),s.lineJoin="round",s.stroke())},circ(b,u,p,m,y){s.beginPath(),s.arc(b+.5,u+.5,p,0,7),m>=0&&(s.fillStyle=oe(m),s.fill()),y>=0&&(s.strokeStyle=oe(y),s.lineWidth=o1(),s.stroke())},text(b,u,p,m,y,G,Q){s.font=`600 ${m}px Rubik,sans-serif`,s.fillStyle=oe(G),s.textAlign=["left","center","right"][y&3],s.textBaseline=y&256?"middle":"alphabetic",s.fillText(Q,b,u+(y&256?m*.05:0))},clip(b,u,p,m){s.save(),s.beginPath(),s.rect(b,u,p,m),s.clip()},unclip(){s.restore()},bnew(b,u){let p=document.createElement("canvas");return p.width=ae(1,b),p.height=ae(1,u),v[_]=p,_++},bfree(b){delete v[b]},bsave(b,u,p){let m=v[b],y=m.getContext("2d");y.clearRect(0,0,m.width,m.height),y.drawImage(l,-u,-p)},bload(b,u,p){s.drawImage(v[b],u,p)},status(b){I=b}},Ge=da(e.engine,Ee,()=>({x:s,k:S.k,t:d1(),C:oe})),o1=()=>ae(1,S.k*1.2|0),d1=()=>o?o._g_tile():32,W=(b,u,p)=>{te=0,o._g_key(h1(b),h1(u),p)},x=(b,u,p=[],m=[])=>d(b,u,p,m);function Ke(){if(!t||!D)return;let b=t.w,u=t.h,p=u>b,m=u<480,y=t.dpr,G=a1("#tray").offsetHeight||60,Q=m?window.GSPass&&!GSPass.own?50:14:p?122:78,q=m?14:G+26,De=m?Xe():16,ve=ae(80,b-(m?De+16+70:32)),I1=ae(80,u-Q-q),Ze=m?11:20,Qe=o._g_size(h1((ve-Ze*2)*y),h1((I1-Ze*2)*y)),e1=D1(Qe/1e4),We=Qe%1e4;l.width=e1,l.height=We,s=l.getContext("2d"),S={w:e1/y,h:We/y,k:y,pad:Ze},S.x=(m?De:16)+(ve-S.w)/2,S.y=Q+(I1-S.h)/2,v1(),s.fillStyle=r[0],s.fillRect(0,0,e1,We),o._g_draw(),ce=""}let Xe=()=>e.pad?190:112;function v1(){let b=o._malloc(2400),u=o._g_colours(b),p=new Float32Array(o.HEAPF32.buffer,b,u*3);r=[];for(let m=0;m<u;m++){let y=(A1[e.engine]?.tint?.[m]?n1(A1[e.engine].tint[m]):w(p[m*3],p[m*3+1],p[m*3+2])).map(h1);r.push(`rgb(${y})`)}o._free(b)}function _e(b){if(x("g_open","number",["string"],[e.engine]),o._g_presets(),b.startsWith("SAVE")){let u=x("g_load","string",["string"],[b]);if(u)throw new Error(u)}else{let u=x("g_id","string",["string"],[b]);if(u)throw new Error(u);o._g_new()}D=b,l1(),Ke()}function l1(){I="",U=0,le=!1,ie=1,H=0,Le=1,se=0,Se=!1,R=P=null,F=null,Ne=0,te=0,g1="";let b=/(\d+)(?:x(\d+))?/.exec(D.startsWith("SAVE")?"0":D);Ue=0,me=e.pad==="digits"?e.slug==="filling"?9:e.slug==="solo"&&b[2]?+b[1]*+b[2]:+b[1]:0,Ae=!1,Pe()}function be(b){if(x("g_open","number",["string"],[e.engine]),o._g_presets(),typeof b=="number")x("g_preset","string",["number","number"],[b,1]);else{let u=x("g_id","string",["string"],[b]);if(u)throw new Error(u)}return o._g_new(),x("g_gameid","string")}let y1=()=>t.level>=0?`${e.ch[t.level/4|0]} ${t.level%4+1}`:J==="day"?"Today\u2019s puzzle":e.ch[O];function F1(){U=1,t.shake(.15);let b=t.level<0&&J==="day";if(b){let p=t1(),m=t.meta;m.day!==p&&(m.streak=m.day===p-1?(m.streak||0)+1:1,m.day=p)}t.meta.n=(t.meta.n||0)+1;let u=1+ie+(H<=3?1:0);t.end({win:!0,stars:u,got:[1,ie,H<=3?1:0],names:["Solved","In one sitting","3 undos or fewer"],title:e.won||"Solved",text:`${b?`${t.meta.streak} day${t.meta.streak>1?"s":""} in a row. `:""}${i1(se)} on the clock${H?`, ${H} undo${H>1?"s":""}`:""}.`,sit:ie,un:H,time:se,lv:t.level,wait:1300}),t.level<0&&(delete t.meta.stars[-1],t.saveMeta()),Ae=!0}let i1=b=>`${D1(b/60)}:${String(D1(b%60)).padStart(2,"0")}`;function C1(){t.cardOpen()||U||(U=2,t.sfx("boom"),t.shake(.5),t.card({title:e.lost?.[0]||"Out of moves",html:`<p class="big">${Y(e.lost?.[1]||"Take one back, or start this one again.")}</p>`,buttons:[["Take it back",()=>{U=0,$()},"go"],["Start over",()=>{U=0,M1()}]]}))}function $(){o._g_undo()&&(H++,W(0,0,117),c1(),t.sfx("drop",.9))}function He(){o._g_redo()&&(W(0,0,114),c1(),t.sfx("pick"))}function M1(){t.level<0,o._g_restart(),Le=0,c1()}function c1(){U===2&&(U=0),re()}function R1(){t.card({title:"See the answer?",html:'<p class="big">You\u2019ll see how it goes. This puzzle won\u2019t earn stars, and a new go starts it from the beginning.</p>',buttons:[["Keep trying",null,"go"],["Show me",()=>{L1()}]]})}let p1=()=>{e.engine==="Mines"&&!o._g_undo()&&g(l.width/2,l.height/2,Ye)};function L1(){p1(),le=!0;let b=x("g_solve","string");if(b){t.say(Y(b)),le=!1;return}U=3,setTimeout(()=>{U===3&&D&&t.end({win:!1,stars:0,names:["Solved","In one sitting","3 undos or fewer"],title:"That\u2019s how it goes",text:"Have another go while it\u2019s fresh.",wait:3200}),Ae=!0},60)}let b1={undo:"M9 5 4 10l5 5M4 10h9a6 6 0 0 1 0 12h-3",redo:"M15 5l5 5-5 5M20 10h-9a6 6 0 0 0 0 12h3",eye:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z"},r1=b=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${b}"/></svg>`;function Pe(){let b=a1("#tray"),u="";if(e.pad){let p=e.pad==="digits"?Array.from({length:me},(m,y)=>String(y+1)):[...e.pad];u+=`<div class="np n${p.length}">${p.map(m=>`<button class="pk" data-k="${m}">${e.names?.[m]||m}</button>`).join("")}<button class="pk er" data-k="x" aria-label="Rub out">\xD7</button></div>`}u+=`<div class="tr">${e.mark?`<button class="tk mk" data-t="mark" aria-pressed="false">${Y(e.mark)}</button>`:""}<button class="tk" data-t="undo" aria-label="Undo">${r1(b1.undo)}</button><button class="tk" data-t="redo" aria-label="Redo">${r1(b1.redo)}</button><button class="tk" data-t="eye" aria-label="Show the answer">${r1(b1.eye)}</button></div>`,b.innerHTML=u,b.className="pz"+(e.pad?" wide":""),re()}function re(){let b=p=>a1(`#tray [data-t=${p}]`);if(!b("undo"))return;b("undo").disabled=!o._g_undo(),b("redo").disabled=!o._g_redo();let u=b("mark");u&&(u.classList.toggle("on",Se),u.setAttribute("aria-pressed",Se))}k1();function k1(){document.addEventListener("click",b=>{let u=b.target.closest?.("#tray button");!u||we()!=="play"||(u.blur(),u.dataset.k?c(u.dataset.k):u.dataset.t==="undo"?$():u.dataset.t==="redo"?He():u.dataset.t==="eye"?R1():(Se=!Se,t.sfx("tap"),re(),e.pad&&P&&g(P[0],P[1],Se?T1:Ye)))}),addEventListener("keydown",b=>{we()!=="play"||t.cardOpen()||b.ctrlKey||b.metaKey||b.altKey||(e.pad&&(/^[1-9]$/.test(b.key)||b.key.length===1&&e.pad!=="digits"&&e.pad.includes(b.key.toUpperCase()))?c(b.key.toUpperCase()):(b.key==="Backspace"||b.key==="Delete")&&(b.preventDefault(),e.pad?c("x"):$()))})}let we=()=>window.game?.mode;function c(b){let u=b==="x"?8:(e.pad==="digits"?b:b.toLowerCase()).charCodeAt(0),p=h();W(0,0,u),p!==h()&&(t.sfx("drop",1.1),Se&&P&&g(P[0],P[1],T1)),re()}let h=()=>x("g_save","string");function g(b,u,p){W(b,u,p),W(b,u,p+6),re()}let E=b=>[(b.x-S.x)*S.k,(b.y-S.y)*S.k];function A(b,u){if(U||t.cardOpen())return;let[p,m]=E(u);if(b!=="hover")if(b==="down"){if(F=null,p<-20*S.k||m<-20*S.k||p>l.width+20*S.k||m>l.height+20*S.k){R=null;return}P=[p,m];let G=u.b===2!==Se&&!!e.mark;R={a:p,b:m,x:p,y:m,k:G?T1:Ye,sent:!1,t:0},t.input.touch&&e.mark&&!G||(W(p,m,R.k),R.sent=!0)}else if(R)b==="move"?(R.x=p,R.y=m,!R.sent&&ae(ra(p-R.a),ra(m-R.b))>9*S.k&&(W(R.a,R.b,R.k),R.sent=!0),R.sent&&W(p,m,R.k+3)):(R.sent||W(R.a,R.b,R.k),W(b==="cancel"?R.a:p,b==="cancel"?R.b:m,R.k+6),R=null,t.sfx("tap",1.2),re());else return}function C(b){se+=b,te+=b,R&&!R.sent&&(R.t+=b)>.42&&(R.k=T1,R.sent=!0,W(R.a,R.b,T1),navigator.vibrate?.(12),t.sfx("pick")),k(b),o._g_tick(b);{let p=o._g_timer();B&&!p&&!R&&e.engine!=="Mines"&&o._g_draw(),B=p}let u=o._g_state();!U&&!le&&(u===1&&!R?F1():(u===-1||/DEAD!/.test(I))&&!R&&se>.1&&C1()),(se*4|0)!==((se-b)*4|0)&&(t.hud(`<div class="chip">${y1()}</div>${I&&e.status?.(I)?`<div class="chip s">${Y(e.status(I))}</div>`:`<div class="chip s">${i1(se)}</div>`}`),re())}let M={};function k(b){let u=t.input;for(let[p,m]of[["up",0],["down",1],["left",2],["right",3]]){let y=u.hit(p);if(u.held[p]?(M[p]=(M[p]||0)+b,M[p]>.38&&(y=!0,M[p]-=.09)):M[p]=0,e.hand){if(u.held[p]){F=F||{x:l.width/2,y:l.height/2,on:!1};let G=b*l.width*.42;F.x=ae(0,je(l.width,F.x+(m===3?G:m===2?-G:0))),F.y=ae(0,je(l.height,F.y+(m===1?G:m===0?-G:0))),F.on&&W(F.x,F.y,Ye+3)}}else y&&W(0,0,sa+m)}if(u.pad&&e.pad){let p=a1("#tray .np")?.children.length||1;u.hit("rb")&&(Ue=(Ue+1)%p,N()),u.hit("lb")&&(Ue=(Ue+p-1)%p,N()),u.hit("a")&&c(a1("#tray .np").children[Ue].dataset.k),u.hit("b")&&W(0,0,Y1)}else e.hand?(F&&(u.held.a&&!F.on&&(F.on=!0,W(F.x,F.y,Ye)),!u.held.a&&F.on&&(F.on=!1,W(F.x,F.y,Ye+6),re())),u.hit("a"),u.hit("b")):(u.hit("a")&&(W(0,0,Y1),t.sfx("tap"),re()),u.hit("b")&&(W(0,0,Sa),re()));u.hit("c")&&$(),u.hit("d")&&He()}let N=()=>[...a1("#tray .np").children].forEach((b,u)=>b.classList.toggle("on",u===Ue)),z={},B=0,j=0,Z=0,Je=null,U1=0;function pa(b){let u=t.w,p=t.h,m=t.dpr;j=Z=0,U1?j=u*U1-S.x-S.w/2:b&&(u>p?j=ae(0,u*(p<480?.72:.69)-S.x-S.w/2):Z=ae(64,p*.2-S.h/2)-S.y);let y=[u,p,m,S.x,S.w,j,Z,D].join();if(ce===y)return;ce=y,Te=document.createElement("canvas"),Te.width=u*m,Te.height=p*m;let G=Te.getContext("2d");G.setTransform(m,0,0,m,0,0),a.paint(G,u,p);let Q=G.createRadialGradient(u/2,p/2,Math.min(u,p)*.42,u/2,p/2,Math.max(u,p)*.72);Q.addColorStop(0,"rgba(4,4,30,0)"),Q.addColorStop(1,"rgba(4,4,30,.4)"),G.fillStyle=Q,G.fillRect(0,0,u,p);let q=S.pad,De={x:S.x+j-q,y:S.y+Z-q,w:S.w+q*2,h:S.h+q*2};Je=document.createElement("canvas"),Je.width=Te.width,Je.height=Te.height;let ve=Je.getContext("2d");ve.setTransform(m,0,0,m,0,0),na(ve,De.x,De.y,De.w,De.h,p<480?9:14,{a:r[0],b:r[0]})}function ga(b,u,p){if(!D){b.fillStyle="#241a22",b.fillRect(0,0,t.w,t.h);return}if(p.mode==="end"&&o._g_tick(je(.05,u)),pa(p.mode==="menu"),b.drawImage(Te,0,0,t.w,t.h),f||(i+=u),b.save(),a.live(b,t.w,t.h,i),b.restore(),b.drawImage(Je,0,0,t.w,t.h),b.drawImage(l,S.x+j,S.y+Z,S.w,S.h),F&&e.hand){let m=S.x+F.x/S.k,y=S.y+F.y/S.k;b.lineWidth=6,b.strokeStyle="#1d1219",b.beginPath(),b.arc(m,y,F.on?11:16,0,7),b.stroke(),b.lineWidth=3,b.strokeStyle="#ffd23f",b.stroke()}R&&!R.sent&&R.t>.12&&(b.strokeStyle="#ffd23f",b.lineWidth=5,b.beginPath(),b.arc(S.x+R.a/S.k,S.y+R.b/S.k,34,-j1/2,-j1/2+j1*2*R.t/.42),b.stroke())}let g1="",qe=[],K1=()=>{p1(),x("g_solve","string"),g1=x("g_text","string")||"?",W(0,0,117),o._g_tick(1);let b=d1(),u=b*3/2|0;qe=[],g1.replace(/\n+$/,"").split(`
`).forEach((p,m)=>[...p].forEach((y,G)=>{y!=="*"&&qe.push([u+G*b+b/2,u+m*b+b/2])}))},Ea=()=>{for(let b=0;b<12&&qe.length;b++){let[u,p]=qe.pop();o._g_state()===0&&g(u,p,Ye)}qe.length||(g1="")};function Aa(b){if(U===2){U=0,$();return}if(U)return;Ne++;let u=ne(b.seed*977+Ne);if(Ne<60+(1-b.s)*900){if(Ne%22===0){let p={x:S.x+u()*S.w,y:S.y+u()*S.h,b:0};A("down",p),u()<.5&&A("move",{x:S.x+u()*S.w,y:S.y+u()*S.h,b:0}),A("up",p),e.pad&&u()<.6&&c(a1("#tray .np").children[u()*me|0].dataset.k)}return}if(!(Ne%6)){if(e.engine==="Mines"){g1===""?K1():Ea();return}if(e.finish){e.finish({E:o,g:x,key:W,bd:l,B:S,pointer:A,SEL:Y1,CU:sa,bot:Ne,click:g});return}if(!le){p1(),le=!0;let p=x("g_solve","string");p&&console.error("solve: "+p),o._g_tick(1),le=!1}}}let ma=e.lv.flatMap((b,u)=>b.map(()=>({chapter:e.ch[u]}))),de=(b,u)=>()=>[S.x+b*S.w,S.y+u*S.h],ze=b=>{if(b.t<(b.ck||0))return!1;b.ck=b.t+.25;let u=h();return b.i0!==b.i?(b.i0=b.i,b.v0=u,!1):u!==b.v0},J1=()=>t.input.touch,Ta={"branch-line":[{say:"Lay the track from A to B. Drag along here.",after:.8,at:de(.195,.195),to:de(.558,.195),done:ze},{say:"The number\u2019s how many squares in that row get track. This one wants 4.",after:.6,at:de(.923,.195),done:b=>b.t>6.5},{say:"Now find your way down to B. It\u2019s all one line.",done:b=>b.t>5}],"camp-rules":[{say:"Every tree gets one tent, right beside it. Tap here to pitch one.",after:.8,at:de(.121,.119),done:ze},{say:"The number\u2019s how many tents are in that row. 0 means none at all, so you can rule those out.",after:.6,at:de(.919,.244),done:b=>b.t>7},{say:()=>J1()?"Two tents never touch, not even at the corners. Hold a square to mark it as just grass.":"Two tents never touch, not even at the corners. Right click a square to mark it as just grass.",done:b=>b.t>7}],"island-hopper":[{say:"Drag from this island to that one, and you\u2019ve built a bridge.",after:.8,at:de(.328,.495),to:de(.8,.495),done:ze},{say:"It says 2, so it wants another. Do that again.",after:.8,at:de(.328,.495),to:de(.8,.495),done:ze},{say:"Give every island as many bridges as its number. They can\u2019t cross, and it all has to join up.",done:b=>b.t>7}],"knot-again":[{say:"Drag a dot, and its lines come with it.",after:.8,at:de(.5,.073),to:de(.2,.5),done:b=>b.t>.6&&!R&&ze(b)},{say:"Keep going till no two lines cross. Start with the dots that have the most lines.",done:b=>b.t>7}],"mind-your-step":[{say:"Tap anywhere to start digging. The first one\u2019s always safe.",after:.8,at:de(.5,.5),done:ze},{say:"A number says how many mines are touching that square.",done:b=>b.t>6.5},{say:()=>J1()?"Sure there\u2019s one hiding somewhere? Hold that square to put a flag on it.":"Sure there\u2019s one hiding somewhere? Right click it to put a flag on.",done:b=>b.t>7}],"paint-spill":[{say:"Your patch starts in this corner. Tap a colour that\u2019s touching it.",after:1.2,at:de(.586,.119),done:ze},{say:"See? Your patch turned that colour, and the ones it touched joined in. Fill the whole floor before you run out of moves.",done:b=>b.t>8}],"slippery-business":[{say:"You\u2019re the ball. Tap just above it to push it that way.",after:.8,at:de(.558,.307),done:ze},{say:"You slide till a wall or a ring stops you. Get every gem, and don\u2019t slide into a mine.",done:b=>b.t>8}],turntable:[{say:"Tap where four tiles meet, and they all turn together.",after:.8,at:de(.373,.37),done:ze},{say:"Get all the 1s along the top, then the 2s, then the 3s.",done:b=>b.t>7}]};t=new Q1({slug:e.slug,name:e.name,hook:e.hook,guide:(b,u)=>b!==0||!u&&(t.meta.stars?.[0]||0)>0?null:Ta[e.slug]||null,material:"gloss",vars:{t1:n.hue[0],t2:n.hue[1],go1:n.hue[0],go2:n.hue[1]},what:"a puzzle game",how:[...e.how,...e.mark?[`On a touch screen, hold your finger on a square for \u201C${e.mark}\u201D.`]:[],"Three stars: solve it, in one sitting, with 3 undos or fewer. The clock is only there for you."],controls:[[e.act||"Play","Left click or drag","Tap or drag","A"],...e.mark?[[e.mark,"Right click","Hold, or the button","B"]]:[],["Move around","Arrow keys","","D-pad"],...e.pad?[[e.pad==="digits"?"Numbers":"Choose",e.pad==="digits"?"1|9":[...e.pad].join("|"),"Buttons below","LB|RB"]]:[],["Undo, redo","U|Y","Buttons below","X|Y"],["Pause","Esc","Pause button","Start"]],keys:{" ":"b",u:"c",y:"d"},music:e.music??{beat:680},levels:ma,spotName:b=>b<0?"your puzzle":null,step:C,draw:ga,pointer:A,robot:Aa,resize(){o&&Ke()},menu:[{name:"Today\u2019s puzzle",icon:"M4 6h16v14H4zM4 10h16M8 3v5M16 3v5",go(){J="day",Ae=!0,t.start(-1)}},{name:"New ones for ever",icon:"M4 4h7v7H4zM13 13h7v7h-7zM13 4h7v7h-7zM4 13h7v7H4z",go(){t.card({title:"How big?",buttons:[...e.ch.map((b,u)=>[b,()=>{J="rnd",O=u,Ae=!0,setTimeout(()=>t.start(-1),0)},""]),["Not now",null,""]]})}}],challenges:[{t:"Solve 5 puzzles",if:(b,u)=>(u.n||0)>=5},{t:"Solve one without a single undo",if:b=>b.win&&b.un===0&&b.lv>=4},{t:`Finish every \u201C${e.ch[2]}\u201D level`,if:(b,u)=>[8,9,10,11].every(p=>u.stars[p])},{t:"Come back 3 days in a row for today\u2019s puzzle",if:(b,u)=>(u.streak||0)>=3},{t:"Three stars on all of the last chapter",if:(b,u)=>[20,21,22,23].every(p=>u.stars[p]===3)}],async init(b){await new Promise((u,p)=>{if(window.GSPuzzles)return u();let m=document.createElement("script");m.src="engine/puzzles.js",m.onload=u,m.onerror=()=>p(new Error("engine")),document.head.append(m)}),o=await window.GSPuzzles({H:Ge,locateFile:u=>"engine/"+u}),d=o.ccall,_e(e.lv[0][0]),window.puz={film(u){let p=e.engine==="Mines",m=p?.3:e.engine==="Flood"?.62:.42;if(!(u<1.1)){if(!z.on){if(z.on=u,p){K1();let y=[l.width/2,l.height/2];qe.sort((G,Q)=>Math.hypot(Q[0]-y[0],Q[1]-y[1])-Math.hypot(G[0]-y[0],G[1]-y[1]))}else x("g_solve","string");z.n=0}if(u-z.on>z.n*m)if(z.n++,p){let y=x("g_text","string").split(`
`),G=d1(),Q=G*3/2|0,q;for(;(q=qe.pop())&&y[(q[1]-Q)/G|0]?.[(q[0]-Q)/G|0]!=="?";);q&&(g(q[0],q[1],Ye),t.sfx("tap"))}else W(0,0,Sa)}},shift(u){U1=u},E:o,g:x,P:e,get B(){return S},get loaded(){return D},snap:h}},start(b){let u=!Ae&&D&&b<0;b>=0?_e(e.lv[b/4|0][b%4]):J==="day"?_e(e.day[t1()%e.day.length]):u?(o._g_restart(),l1(),Ke()):(be(e.pre[O]),_e(h())),Ae=!1},state(){return U===1||U===3||!D?null:{v:h(),k:J,rp:O,sit:0,un:H,time:h1(se),id:D.startsWith("SAVE")?"0":D,m:Se?1:0}},load(b){if(typeof b.v!="string"||b.v.length<20||typeof b.id!="string"||!b.id||(x("g_open","number",["string"],[e.engine]),o._g_presets(),x("g_load","string",["string"],[b.v])))return!1;D=b.id,J=b.k==="rnd"?"rnd":"day",O=je(5,ae(0,b.rp|0)),l1(),ie=0,H=ae(0,b.un|0),se=ae(0,+b.time||0),Se=!!b.m&&!!e.mark,Ke(),re()},status:()=>t.level<0?J==="day"?"You\u2019re in the middle of today\u2019s puzzle.":"You\u2019re in the middle of one.":`You\u2019re on ${y1()}.`,nice:()=>!R&&te>1,demo(){Ae=!0}});let Pa=t.pause;return t.pause=()=>{window.game?.mode==="play"&&(ie=0),Pa()},t.boot(),t}var ha={lv:[[`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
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
`]};ua({slug:"knot-again",engine:"Untangle",name:"Knot Again",hook:"Move the dots until no lines cross.",material:"chalk",ink:["#ffe27a","#24443c"],paper:"#fff3d6",pre:["6","9","13","18","24","30"],ch:["Shoelace","Headphones","Garden hose","Fishing net","Spaghetti","The box of cables"],how:["Drag a dot and its lines come with it.","Keep going until no two lines cross.","Start with the dots that have the most lines, and give them room."],act:"Move a dot",hand:1,won:"Not a knot left",...ha});
