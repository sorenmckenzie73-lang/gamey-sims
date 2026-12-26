var T=e=>document.querySelector(e),u1=(e,n,a)=>e<n?n:e>a?a:e,V1=(e,n,a)=>{let o=document.createElement(e);return n&&(o.className=n),a!=null&&(o.innerHTML=a),o},q=e=>String(e??"").replace(/[&<>"]/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[n]),re=e=>()=>{e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296},da='<svg viewBox="0 0 24 24" width="38" height="38"><path stroke-width="2" d="M12 1.800l3.100 6.600 7.100.9-5.200 5 1.300 7.200L12 18l-6.300 3.500L7 14.300l-5.200-5 7.100-.9z"/></svg>';function la(e){let n=e.slug,a="gs-"+n+"-",o=window.GSPass,s=document.body,t=this,f={get(i,S){try{return JSON.parse(localStorage.getItem(a+i))??S}catch{return S}},set(i,S){try{return localStorage.setItem(a+i,JSON.stringify(S)),!0}catch{return!1}}},d=i=>{let S=7;for(let p=0;p<i.length;p++)S=Math.imul(S,31)+i.charCodeAt(p)|0;return S},c=i=>{try{return i&&typeof i.t=="string"&&d(i.t)===i.c&&Number.isFinite(i.at)&&JSON.parse(i.t)!==void 0}catch{return!1}};t.save={get(i,S){let p=[0,1].map(m=>f.get(i+m,null)).filter(c).sort((m,A)=>A.at-m.at);return p.length?JSON.parse(p[0].t)??S:S},put(i,S){let p=JSON.stringify(S),m=[0,1].map(M=>{let k=f.get(i+M,null);return c(k)?k.at:0}),A=m[0]>m[1]?1:0;return f.set(i+A,{at:Math.max(...m)+1,c:d(p),t:p})}};let b=i=>i&&typeof i=="object"&&!Array.isArray(i)?i:{},r=t.meta={stars:{},done:{},sound:1,music:1,shake:1,...e.meta||{},...b(t.save.get("meta",null))};r.stars=b(r.stars),r.done=b(r.done);let h=null,C=["gd","ls","sound","music","shake","helped"];t.saveMeta=()=>{if(!h)return t.save.put("meta",r);let i=JSON.parse(h.snap);for(let S of C)S in r&&(i[S]=r[S]);return t.save.put("meta",i)};let W=e.material||"wood",L=matchMedia("(pointer: coarse)").matches,V='<button class="x" data-a="cx" aria-label="Close">\xD7</button>',N=e.levels,ee=e.challenges||[];document.title=e.name+(o?" | Gamey Sims":""),s.classList.add("gm"),s.dataset.mat=W;for(let i in e.vars||{})s.style.setProperty("--"+i,e.vars[i]);L&&s.classList.add("touch");let x=(e.menu||[]).map((i,S)=>`<button class="lnk" data-a="own${S}"${i.icon?` style='--i:url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${i.icon}"/></svg>`)}")'`:""}>${q(i.name)}</button>`).join("");s.insertAdjacentHTML("afterbegin",`<main id="stage"><canvas id="c" aria-label="${q(e.name)}, ${q(e.what||"a game")}" tabindex="-1"></canvas>
<section id="menu" hidden><div class="mbox">${o?'<a class="brand" href="./"><img src="img/logo.svg" alt="" width="34" height="34">Gamey Sims</a>':""}<h1 style="color:${e.ink?.[0]||"#ffd23f"};--ol:${e.ink?.[1]||"#221420"}">${q(e.name)}</h1><p class="big">${q(e.hook||"")}</p><div class="go2"><button class="btn go" id="cont" data-a="cont" hidden>Carry on</button><button class="btn go start" id="gob" data-a="go">Play</button></div><p class="sm" id="own"></p>
<span class="ln">${e.guide?'<button class="lnk" id="tub" data-a="tut">Tutorial</button>':""}${N?'<button class="lnk" id="lvb" data-a="levels">Levels</button>':""}${x}${ee.length?'<button class="lnk" id="chb" data-a="chal">Challenges</button>':""}<button class="lnk" data-a="how">How to play</button>${o?'<button class="lnk" id="key" data-a="key">I have a key</button>':""}</span></div></section>
<div id="hud" hidden><div class="hl" id="hl"></div><div class="tl"><button data-a="sound" id="snd" aria-label="Sound on or off"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l6 5V4L8 9z"/><path class="w" d="M17 8.500a5 5 0 0 1 0 7"/></svg></button><button data-a="pause" aria-label="Pause"><svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg></button></div><div id="pads"></div><div id="tray"></div></div>
<div id="say" aria-live="polite" hidden></div><div id="coach" role="status" hidden></div><div id="gdt" role="status" hidden><p></p><button type="button">I\u2019ve got it</button></div><div id="gdh" hidden aria-hidden="true"><i></i><svg viewBox="0 0 64 72"><path d="M22 6c4 0 6 3 6 7v17c1-2 9-3 10 2 2-3 9-2 9 3 3-2 9-1 9 5 0 18-3 29-19 29-11 0-15-5-20-14L7 41c-2-4 3-8 7-5l2 3V13c0-4 2-7 6-7z"/></svg></div>
<section id="levels" class="pop wide" hidden>${V}<h2>${q(e.levelsName||"Levels")}</h2><div id="kl"></div></section><section id="chal" class="pop" hidden>${V}<h2>Challenges</h2><ul id="cul"></ul></section><section id="card" class="pop" hidden><div id="cardb"></div></section>
<section id="pause" class="pop" hidden><h2>Paused</h2><p>Your game is saved.</p><div class="col"><button class="btn go" data-a="resume">Keep playing</button><button class="btn" data-a="restart">Start over</button><button class="btn" data-a="how">How to play</button><button class="btn" data-a="menu">Save and leave</button></div><div id="ctl"><label class="ck"><input type="checkbox" id="oshake"> Screen shake</label><label class="ck"><input type="checkbox" id="omusic"> Music</label></div></section>
<section id="how" class="pop wide" hidden aria-label="How to play"><h2>How to play</h2><div id="howb"></div><div class="hwb"><button class="btn" id="howsh" data-a="teach" hidden>Show me</button><button class="btn go" id="howgo" data-a="howgo">Play</button></div></section>
<section id="end" class="pop" hidden><h2 id="endh"></h2><p class="big" id="endp"></p><ul class="stars" id="stars"></ul><div id="hlp" hidden></div><div class="col"><button class="btn go" id="nxt" data-a="next">Next</button><button class="btn" id="ag" data-a="again">Try again</button><button class="btn" data-a="menu">Menu</button></div></section>
<section id="broke" class="pop" hidden><h2>Something slipped</h2><p>Your game is saved. One tap and you\u2019re back.</p><button class="btn go" data-a="reload">Start it again</button></section></main>`);let z=null,Se=null,ue=0,Be=()=>{if(!z)try{z=new(window.AudioContext||window.webkitAudioContext),Se=z.createGain(),Se.gain.value=r.sound?.8:0,Se.connect(z.destination)}catch{}z?.state==="suspended"&&z.resume().catch(()=>{})},B=(i,S=.12,p="triangle",m=.12,A,M=0)=>{if(!z||!r.sound)return;let k=z.currentTime+M,w=z.createOscillator(),I=z.createGain();w.type=p,w.frequency.setValueAtTime(i,k),A&&w.frequency.exponentialRampToValueAtTime(A,k+S),I.gain.setValueAtTime(1e-4,k),I.gain.exponentialRampToValueAtTime(m,k+.008),I.gain.exponentialRampToValueAtTime(1e-4,k+S),w.connect(I).connect(Se),w.start(k),w.stop(k+S+.02)},ae=(i=.2,S=1200,p=.2,m=.7,A)=>{if(!z||!r.sound)return;let M=z.sampleRate*i|0,k=z.createBuffer(1,M,z.sampleRate),w=k.getChannelData(0);for(let fe=0;fe<M;fe++)w[fe]=(Math.random()*2-1)*(1-fe/M)**2;let I=z.createBufferSource(),D=z.createBiquadFilter(),H=z.createGain();I.buffer=k,D.type="bandpass",D.Q.value=m,D.frequency.setValueAtTime(S,z.currentTime),A&&D.frequency.exponentialRampToValueAtTime(A,z.currentTime+i),H.gain.value=p,I.connect(D).connect(H).connect(Se),I.start()},y={tap:i=>{B(520*i,.05,"triangle",.1),ae(.03,2600,.12)},pick:i=>B(400*i,.08,"triangle",.1,560*i),drop:i=>{B(300*i,.09,"triangle",.12,190*i),ae(.05,900,.2)},good:i=>[0,4,7].forEach((S,p)=>B(523*i*2**(S/12),.22,"triangle",.11,0,p*.06)),bad:i=>{B(220*i,.18,"sawtooth",.05,140*i)},coin:i=>{B(988*i,.07,"square",.04),B(1319*i,.25,"square",.04,0,.07)},win:i=>[0,4,7,12,16].forEach((S,p)=>B(523*i*2**(S/12),.4,"triangle",.12,0,p*.09)),lose:i=>[7,3,0].forEach((S,p)=>B(294*i*2**(S/12),.35,"triangle",.1,0,p*.14)),whoosh:i=>ae(.25,500*i,.25,.8,2400*i),boom:i=>{ae(.7,240*i,.9,.5,60),B(110*i,.5,"sine",.35,38)},hit:i=>{ae(.09,1400*i,.4),B(170*i,.12,"sine",.25,70)},jump:i=>B(330*i,.16,"triangle",.12,660*i),ding:i=>B(1175*i,.5,"sine",.12)};t.sfx=(i,S=1)=>{try{y[i]?.(S*(1+(Math.random()-.5)*.05))}catch{}},t.tone=B;let Fe=i=>{if(!r.music||!e.music||O!=="play"||!z||i<ue)return;let S=e.music===!0?{}:e.music,p=S.beat||460,m=S.scale||[0,2,4,7,9,12],A=(S.roots||[220,174.6,196,164.8])[Math.floor(i/p/8)%4],M=Math.floor(i/p);ue=(M+1)*p,Math.random()<.6&&B(A*2**(m[Math.random()*m.length|0]/12),.8,S.wave||"triangle",.028),M%4===0&&B(A/2,1.4,"sine",.05)},$={},P=t.input={x:0,y:0,p:{x:0,y:0,down:!1,id:null},held:{},hits:{},hit(i){let S=P.hits[i]||0;return P.hits[i]=0,S>0},touch:L,pad:!1},Pe={ArrowLeft:"left",a:"left",ArrowRight:"right",d:"right",ArrowUp:"up",w:"up",ArrowDown:"down",s:"down"," ":"a",Enter:"a",...e.keys||{}},je={0:"a",1:"b",2:"c",3:"d",4:"lb",5:"rb",12:"up",13:"down",14:"left",15:"right",...e.pad||{}},Le=(i,S)=>{i&&(S&&!P.held[i]&&(P.hits[i]=(P.hits[i]||0)+1),P.held[i]=S)};t.press=Le;let w1=i=>i.length===1?i.toLowerCase():i;addEventListener("keydown",i=>{if(/INPUT|TEXTAREA|SELECT/.test(i.target.tagName)||i.ctrlKey||i.metaKey||i.altKey)return;let S=w1(i.key);if(Be(),i.repeat){O==="play"&&Pe[S]&&i.preventDefault();return}if(S==="Escape"||S==="p"){O==="play"?t.pause():O==="pause"&&T("#how").hidden?t1("resume"):a1();return}if(S==="m"){t1("sound");return}O!=="play"||document.activeElement?.closest?.(".pop")&&!T("#card").hidden||Pe[S]&&(i.preventDefault(),$[S]=1,Le(Pe[S],!0))}),addEventListener("keyup",i=>{let S=w1(i.key);$[S]=0,Pe[S]&&!Object.keys(Pe).some(p=>Pe[p]===Pe[S]&&$[p])&&Le(Pe[S],!1)});let ne=()=>{for(let i in $)$[i]=0;for(let i in P.held)P.held[i]=!1;P.x=P.y=0,P.p.down&&(P.p.down=!1,e.pointer?.("up",P.p)),P.p.id=null};t.letGo=ne;let Ce={},A1=0;function I1(){let i;try{i=[...navigator.getGamepads()].find(m=>m&&m.connected&&m.buttons.length>9)}catch{}let S=0,p=0;if(i){let m=A=>Math.abs(A||0)<.18?0:A;S=m(i.axes[0]),p=m(i.axes[1]),P.rx=m(i.axes[2]),P.ry=m(i.axes[3]);for(let A=0;A<i.buttons.length;A++){let M=!!i.buttons[A]?.pressed;if(M!==!!Ce[A]){if(Ce[A]=M,P.pad=!0,O==="play"&&T("#card").hidden)A===9?M&&t.pause():Le(je[A],M);else if(M){Be();let k=[...document.querySelectorAll(".pop:not([hidden]),#menu:not([hidden])")].pop(),w=k?[...k.querySelectorAll("button:not([hidden]):not(:disabled),a")].filter(D=>D.offsetParent):[],I=w.indexOf(document.activeElement);(A===12||A===14)&&w[(I-1+w.length)%w.length]?.focus(),(A===13||A===15)&&w[(I+1)%w.length]?.focus(),A===0&&(I<0?w[0]:w[I])?.click(),(A===1||A===9)&&(O==="pause"?t1("resume"):a1())}}}}P.x=u1((P.held.right?1:0)-(P.held.left?1:0)+S+(Ye.x||0),-1,1),P.y=u1((P.held.down?1:0)-(P.held.up?1:0)+p+(Ye.y||0),-1,1)}let le=T("#c"),E1=i=>{let S=le.getBoundingClientRect();P.p.x=(i.clientX-S.left)/S.width*t.w,P.p.y=(i.clientY-S.top)/S.height*t.h};le.addEventListener("pointerdown",i=>{if(Be(),!(O!=="play"||P.p.down)){i.preventDefault(),E1(i),P.p.down=!0,P.p.id=i.pointerId,P.touch=i.pointerType==="touch",P.p.b=i.button;try{le.setPointerCapture(i.pointerId)}catch{}e.pointer?.("down",P.p)}}),le.addEventListener("pointermove",i=>{O!=="play"||P.p.down&&i.pointerId!==P.p.id||(E1(i),e.pointer?.(P.p.down?"move":"hover",P.p))});let _1=i=>{!P.p.down||i.pointerId!==P.p.id||(E1(i),P.p.down=!1,P.p.id=null,e.pointer?.(i.type==="pointerup"?"up":"cancel",P.p))};for(let i of["pointerup","pointercancel","lostpointercapture"])le.addEventListener(i,_1);le.addEventListener("wheel",i=>{O==="play"&&(i.preventDefault(),e.wheel?.(Math.sign(i.deltaY),i))},{passive:!1}),le.addEventListener("contextmenu",i=>i.preventDefault());let Ye={x:0,y:0};if(e.touch){let i=T("#pads");if(e.touch.stick){let p=V1("div","stick","<i></i>");i.append(p);let m=null,A=k=>{let w=p.getBoundingClientRect(),I=w.width*.36,D=(k.clientX-w.left-w.width/2)/I,H=(k.clientY-w.top-w.height/2)/I,fe=Math.hypot(D,H);fe>1&&(D/=fe,H/=fe),Ye.x=Math.abs(D)<.12?0:D,Ye.y=Math.abs(H)<.12?0:H,p.firstChild.style.transform=`translate(${D*I}px,${H*I}px)`},M=k=>{k.pointerId===m&&(m=null,Ye.x=Ye.y=0,p.firstChild.style.transform="")};p.onpointerdown=k=>{Be(),k.preventDefault(),m=k.pointerId;try{p.setPointerCapture(m)}catch{}A(k)},p.onpointermove=k=>{k.pointerId===m&&A(k)},p.onpointerup=p.onpointercancel=p.onlostpointercapture=M}let S=V1("div","tb");i.append(S);for(let[p,m]of e.touch.buttons||[]){let A=V1("button","",q(m));A.type="button",A.onpointerdown=M=>{Be(),M.preventDefault();try{A.setPointerCapture(M.pointerId)}catch{}Le(p,!0),A.classList.add("on")},A.onpointerup=A.onpointercancel=A.onlostpointercapture=()=>{Le(p,!1),A.classList.remove("on")},S.append(A)}addEventListener("pointerdown",p=>{p.pointerType==="touch"&&s.classList.add("touch")},!0)}let s1=f.get("q",0);t.w=1,t.h=1;let i1=e.three?null:le.getContext("2d");t.canvas=le,t.ctx=i1,t.size=()=>{let i=T("#stage"),S=i.clientWidth,p=i.clientHeight;if(!S||!p)return;let m=Math.min(devicePixelRatio||1,2)*[1,.8,.62][u1(s1|0,0,2)];t.w=S,t.h=p,t.dpr=m,i1&&(le.width=Math.round(S*m),le.height=Math.round(p*m)),e.resize?.(S,p,m)};let ie=window.kitDT||e.dt||1/60,O="menu",Ze=0,me=0,Ue=0,K=0,J=0,Ke=0,N1=0,O1=0,Ne=null;function r1(i){requestAnimationFrame(r1);let S=Math.min(.1,(i-Ze)/1e3||0);Ze=i;try{if(C1(S),I1(),O==="play"&&T("#card").hidden){let m=S;if(!e.dt&&(window.GSFrame?.()||17)<15.6&&!(t.speed>1)){me=0;let M=Math.min(.034,m*(t.speed??1));M>.002&&T1(M)}else{for(let k of[1,2])Math.abs(m-ie*k)<.0021&&(m=ie*k);me=Math.min(me+m*(t.speed??1),.12);let M=0;for(;me>=ie-1e-6&&M++<8&&O==="play";)me-=ie,T1()}Fe(performance.now()),performance.now()-O1>5e3&&t.keep()}Ue=Math.max(0,Ue-S*2.4);let p=r.shake&&!matchMedia("(prefers-reduced-motion:reduce)").matches?Ue*Ue*14:0;i1&&i1.setTransform(t.dpr,0,0,t.dpr,Math.sin(i*.083)*p*t.dpr,Math.sin(i*.097)*p*t.dpr),(!window.kitSlow||!e.three||i-(t._d||0)>700)&&(t._d=i,e.draw(i1,S,{mode:O,shake:p,u:me/ie})),O==="play"&&!document.hidden&&(Ke+=(S*1e3-Ke)*.03,Ke>34&&++N1>150&&s1<2&&(s1++,N1=0,Ke=16,f.set("q",s1),t.size()))}catch(p){console.error(p),i-J>6e3&&(K=0,J=i),++K>40&&(t.keep(),ne(),O="broke",T("#broke").hidden=!1)}}function T1(i=ie){Ne&&e.robot(Ne),e.step(i);for(let S in P.hits)P.hits[S]>3&&(P.hits[S]=0)}t.shake=(i=.6)=>Ue=Math.min(1,Math.max(Ue,i));let y1;t.say=(i,S=1800,p="")=>{let m=T("#say");m.innerHTML=i,m.className=p,m.hidden=!1,clearTimeout(y1),y1=setTimeout(()=>m.hidden=!0,S)},t.coach=i=>{let S=T("#coach");S.hidden=!i||O!=="play"||!!G&&!T("#gdt").hidden,i&&S.textContent!==i&&(S.textContent=i)},t.hud=i=>{let S=T("#hl");S.dataset.h!==i&&(S.dataset.h=i,S.innerHTML=i)},t.card=i=>{let S=T("#cardb");S.innerHTML=`<h2>${q(i.title)}</h2>${i.html||""}<div class="col"></div>`;let p=S.querySelector(".col");for(let[m,A,M]of i.buttons||[["Carry on",null,"go"]]){let k=V1("button","btn "+(M||""),q(m));k.type="button",k.onclick=()=>{A?.(k)!==!1&&(t.sfx("tap"),T("#card").hidden=!0,ne(),Ze=performance.now(),me=0)},p.append(k)}ne(),T("#card").hidden=!1,T("#card").scrollTop=0,p.firstChild?.focus({preventScroll:!0})},t.cardOpen=()=>!T("#card").hidden;let Ae=i=>{for(let S of["#menu","#levels","#chal","#card","#pause","#how","#end","#broke"])T(S).hidden=S!==i},z1=i=>i===0||(r.stars[i-1]||0)>0||(r.stars[i]||0)>0||e.allOpen,x1=()=>Object.values(r.stars).reduce((i,S)=>i+(+S||0),0),Ve=()=>{let i=t.save.get("spot",null);return i&&typeof i=="object"&&i.s!==void 0&&Number.isInteger(i.l)&&i.l>=-1&&i.l<(N?N.length:1)?i:null};t.keep=()=>{if(O1=performance.now(),!["play","pause"].includes(O)||Ne==="film"||X||Qe||h)return;let i=e.state?.();i!=null&&t.save.put("spot",{l:t.level,s:i})};function v1(){s.classList.add("playing"),Ae(null),T("#hud").hidden=!1,T("#coach").hidden=!0,O="play",Ze=performance.now(),me=0,ne();for(let i in P.hits)P.hits[i]=0;t.size()}let G=null,Oe=0,D1=i=>e.guideKey?.(i)??i,b1=i=>!!e.guide&&(Oe||(window.kitGuide??!navigator.webdriver)&&!r.gd?.[D1(i)])&&!!e.guide(i,Oe);t.guide=(i,S)=>{G={q:i,i:0,t:0,l:S??D1(t.level)}},t.guiding=()=>G;let F1=i=>{let S=typeof i=="function"?i(G):i;if(!S)return null;if(typeof S=="string"){let p=document.querySelector(S);if(!p)return null;let m=p.getBoundingClientRect(),A=s.getBoundingClientRect();return m.width?[m.left-A.left+m.width/2,m.top-A.top+m.height/2]:null}return S},P1=(i,S,p)=>{if(i.hidden)return;let m=s.getBoundingClientRect(),A=T("#tray").firstElementChild?.getBoundingClientRect(),M=i.offsetWidth,k=i.offsetHeight,w=t.h||innerHeight,I=t.w||innerWidth,D=I/2;A&&A.width&&I>w&&A.left-m.left>I*.42&&(D=(A.left-m.left)/2),D=u1(D,M/2+6,I-M/2-6);let H=w<481?6:76;if(e.guideLow&&A&&A.width&&A.top-m.top<w*.35&&A.left-m.left<I*.42)H=A.bottom-m.top+14;else if(e.guideLow){let pe=A&&A.width&&A.left-m.left<I*.42?A.top-m.top:w;H=Math.max(H,pe-k-(w<481?8:16))}let fe=pe=>pe&&pe[0]>D-M/2-34&&pe[0]<D+M/2+34&&pe[1]>H-34&&pe[1]<H+k+12;if(fe(S)||fe(p)){let pe=Math.max(S[1],p?p[1]:0),W1=Math.min(S[1],p?p[1]:1e9);H=pe+78+k<w-6?pe+78:Math.max(4,W1-k-26)}i.style.left=D+"px",i.style.top=H+"px"},C1=i=>{let S=T("#gdt"),p=T("#gdh");if(!G||O!=="play"||!T("#card").hidden){S.hidden||(S.hidden=!0),p.hidden||(p.hidden=!0);return}let m=G.q[G.i];G.t+=i;let A=!1;try{A=G.t>(m.wait||.25)&&m.done(G)}catch{}if(A){G.i++,G.t=0,t.sfx("ding",1+G.i*.06),G.i>=G.q.length&&e1();return}let M=typeof m.say=="function"?m.say():m.say;S.hidden=!M;let k=S.firstChild;M&&k.textContent!==M&&(k.textContent=M),M&&(T("#coach").hidden=!0);let w=null,I=null;try{w=G.t>(m.after||.5)?F1(m.at):null,I=w&&m.to?F1(m.to):null}catch{}if(p.hidden=!w,G.ab=[w,I],P1(S,w,I),w){let D=G.t%1.9/1.9,H=I?Math.min(1,Math.max(0,(D-.2)/.5)):0,fe=H*H*(3-2*H),pe=I?0:Math.max(0,Math.sin(D*Math.PI*2))*13;p.style.transform=`translate(${(w[0]+(I?(I[0]-w[0])*fe:0)).toFixed(1)}px,${(w[1]+(I?(I[1]-w[1])*fe:0)+pe).toFixed(1)}px)`,p.classList.toggle("dn",I?D>.15&&D<.75:D>.5&&D<.95),p.style.opacity=I&&D>.86?0:1}},Ee=null,X=null,Qe=0,c1=()=>{if(Ee)return Ee;Ee=[];let i=new Set;for(let S=0;S<(N?N.length:1);S++){let p=null;try{p=e.guide?.(S,1)}catch{}if(!p?.length)continue;let m=p.map(A=>String(A.say)).join("|");i.has(m)||(i.add(m),Ee.push({l:S,name:S?e.lessonName?.(S)||N?.[S]?.chapter||N?.[S]?.name||`Level ${S+1}`:"The basics"}))}for(let S of e.learn||[])Ee.some(p=>p.l===S.l)||Ee.push(S);Ee.sort((S,p)=>S.l-p.l);for(let S of Ee)Ee.some(p=>p!==S&&p.name===S.name)&&N?.[S.l]?.name&&(S.nm=N[S.l].name);for(let S of Ee)S.nm&&(S.name=S.nm);return Ee},e1=()=>{let i=G?.l;if(G&&((!X||X.l===0||!X.steps)&&((r.gd??={})[G.l]=1),G=null),X){(r.ls??={})[X.l]=1;let S=X;t.saveMeta(),setTimeout(()=>{if(O!=="play"||X!==S)return;let p=c1(),m=Ve(),A=p[p.indexOf(S)+1];t.card({title:A?"That\u2019s that one":"You know the lot",html:`<p class="big">${A?"Carry on with this, or have a go at the next one.":"Have a proper go."}</p>`,buttons:[...A?[["Next: "+A.name,()=>(t.teach(A.l),!1),"go"]]:[],m?["Back to my game",()=>(X=null,T("#card").hidden=!0,t.carry(),!1),A?"":"go"]:["Keep playing this",()=>{X=null,t.keep()},A?"":"go"],...p.length>1?[["All the lessons",()=>(t.menu(),he(),!1)]]:[]]})},700)}else t.saveMeta()},he=()=>{let i=c1();if(i.length<2)return t.teach(0);let S=P.touch||L,p=(e.controls||[]).map(m=>[m[0],S?m[2]:m[1]]).filter(m=>m[1]).slice(0,4);t.card({title:"Tutorial",html:`<p>${o&&!o.own?"It\u2019s free, and your minute doesn\u2019t run while you learn.":"Do them in any order, as often as you like."}</p><div class="lsn">${i.map((m,A)=>`<button type="button" class="${r.ls?.[m.l]||m.l===0&&r.gd?.[0]?"ok":""}" data-les="${A}"><i>${A+1}</i><b>${q(m.name)}</b></button>`).join("")}</div>`,buttons:[["Back",()=>{T("#cardb").onclick=null}]]}),T("#cardb").onclick=m=>{let A=m.target.closest("[data-les]");A&&(t.sfx("tap"),T("#cardb").onclick=null,t.teach(i[+A.dataset.les].l))}};window.GSTeach=()=>!!G&&O==="play"&&(X?2:1),t.level=0,t.start=(i=t.level,S={})=>{if(!f.get("saw",0)&&!window.kitSkip&&!b1(i)){ge("go",()=>t.start(i,S));return}if(t.level=N?u1(i|0,-1,N.length-1):i|0,Qe||t.save.put("spot",null),v1(),e.start(t.level,S),t.keep(),G=null,X=null,Qe||(h=null),!Qe||Oe){if(b1(t.level)){let p=e.guide(t.level,Oe);p&&t.guide(p)}if(!G&&!Oe&&(window.kitGuide??!navigator.webdriver)){let p=e.learnAt?e.at?.():t.level,m=e.learn?.find(A=>A.l===p);m&&!r.gd?.["x"+p]&&t.guide(m.steps(),"x"+p)}}Oe=0},t.teach=(i=0)=>{let S=c1().find(m=>m.l===i)||{l:i};Oe=S.steps?0:1,f.set("saw",1),T("#card").hidden=!0;let p=JSON.stringify(r);Qe=1,i&&(h={l:i,snap:p});try{S.steps&&e.learnAt&&e.learnAt(i),t.start(e.learnAt?0:i)}finally{Qe=0}S.steps&&t.guide(S.steps(),"x"+i),X=S,i&&(h={l:i,snap:p})};let Te=()=>{let i=JSON.parse(h.snap),S=C;for(let p in r)S.includes(p)||(p in i?r[p]=i[p]:delete r[p]);t.saveMeta()};t.lessons=c1,t.carry=()=>{h&&Te(),h=null;let i=Ve();if(!i)return t.start(oe());t.level=i.l|0,v1();let S=!1;try{S=e.load(i.s)!==!1}catch(p){console.warn(p)}S||(t.save.put("spot",null),e.start(t.level,{}))};let oe=()=>{if(!N)return 0;for(let i=0;i<N.length;i++)if(!r.stars[i])return i;return 0};t.pause=()=>{O==="play"&&(t.keep(),ne(),O="pause",Ae("#pause"),T("#oshake").checked=!!r.shake,T("#omusic").checked=!!r.music,T("#pause .btn.go").focus({preventScroll:!0}))},t.end=i=>{if(O!=="play")return;G=null,!X&&!h&&t.save.put("spot",null),ne(),O="end";let S=u1(i.stars|0,0,3);i.win&&N&&(r.stars[t.level]=Math.max(r.stars[t.level]||0,S||1)),h&&Te(),t.saveMeta(),h||t.check(i),t.sfx(i.win?"win":"lose");let p=!h&&N&&i.win&&t.level<N.length-1,m=h;setTimeout(()=>{if(O==="end"){T("#say").hidden=!0,Ae("#end"),T("#endh").textContent=i.title||(i.win?"Done":"Not this time"),T("#endp").innerHTML=i.text||"",T("#stars").hidden=i.stars==null,T("#stars").innerHTML=[0,1,2].map(A=>`<li class="${(i.got?i.got[A]:A<S)?"on":""}">${da}<span>${q(i.names?.[A]||"")}</span></li>`).join("");{let A=T("#hlp");A.hidden=!i.help,i.help&&(A.innerHTML=`<b>${q(i.help)}</b><span>${[["yes","Yes"],["some","A bit"],["no","No"]].map(M=>`<button data-h="${M[0]}">${M[1]}</button>`).join("")}</span><small>Sends one count to Gamey Sims, with no name and nothing you wrote.</small>`,A.onclick=M=>{let k=M.target.dataset?.h;k&&(window.GSHit?.("unlock",`${n}-helped-${k}`),r.helped={...r.helped||{},[k]:(r.helped?.[k]||0)+1},t.saveMeta(),A.innerHTML=`<b>${k==="no"?"Thank you. That tells me what to fix.":"Thank you."}</b>`)})}T("#nxt").hidden=!p,m&&T("#endp").insertAdjacentHTML("beforeend","<br><b>That was practice, so your own game\u2019s just as you left it.</b>"),T("#ag").textContent=m?"Do that again":i.again||"Try again",T("#ag").className="btn"+(p?"":" go"),T("#end").scrollTop=0,T(p?"#nxt":"#ag").focus({preventScroll:!0})}},i.wait??900)},t.check=i=>{ee.forEach((S,p)=>{if(r.done[p])return;let m=!1;try{m=S.if(i||{},r,t)}catch{}m&&(r.done[p]=1,t.saveMeta(),t.say(`Challenge done<small>${q(S.t)}</small>`,2600),t.sfx("coin"))})},t.menu=()=>{X||t.keep(),h&&Te(),h=null,X=null,G=null,ne(),O="menu",s.classList.remove("playing"),T("#hud").hidden=!0,T("#coach").hidden=!0,T("#say").hidden=!0,Ae("#menu"),L1(),e.demo?.()};function L1(){let i=Ve();T("#cont").hidden=!i,T("#gob").textContent=i?N?"Next level":"New game":"Play",T("#own").textContent=o&&!o.own?e.guide?"Free tutorial, then a free minute":"First minute free":"",T("#key")&&(T("#key").hidden=!!o?.own),T("#lvb")&&(T("#lvb").textContent=`Levels, ${x1()} of ${N.length*3} stars`),T("#chb")&&(T("#chb").textContent=`Challenges, ${ee.filter((S,p)=>r.done[p]).length} of ${ee.length}`),s.classList.toggle("mute",!r.sound),i&&N&&(T("#cont").textContent="Carry on, "+(e.spotName?.(i.l)||`level ${(i.l|0)+1}`))}function ge(i,S){let p=P.touch||L,m=(e.controls||[]).map(A=>[A[0],P.pad&&A[3]?A[3]:p?A[2]:A[1]]).filter(A=>A[1]);T("#howb").innerHTML=`<ol class="hw">${(e.how||[]).map(A=>`<li>${A}</li>`).join("")}</ol><div class="keys">${m.map(A=>`<div><span>${q(A[0])}</span><b>${A[1].split("|").map(M=>`<kbd>${q(M)}</kbd>`).join(" ")}</b></div>`).join("")}</div>`,ge.then=S,T("#howgo").textContent=i==="go"?"Play":"Back",T("#howsh").hidden=!e.guide||i==="go",ge.back=O==="pause"?"#pause":"#menu",Ae("#how"),T("#howgo").focus({preventScroll:!0})}function H1(){let i="",S=null;N.forEach((p,m)=>{p.chapter&&p.chapter!==S&&(S=p.chapter,i+=`<h3>${q(S)}</h3>`);let A=r.stars[m]||0;i+=`<button data-l="${m}"${z1(m)?"":" disabled"} aria-label="Level ${m+1}, ${A} stars">${`<b>${m+1}</b>`}<span class="stars">${[0,1,2].map(M=>`<i class="${M<A?"on":""}">${da}</i>`).join("")}</span></button>`}),T("#kl").innerHTML=i,Ae("#levels"),T("#levels").scrollTop=0}function a1(){if(!T("#how").hidden)return t1("howgo");(!T("#levels").hidden||!T("#chal").hidden)&&Ae("#menu")}function t1(i,S){switch(Be(),i!=="sound"&&t.sfx("tap"),i){case"go":t.start(oe());break;case"cont":t.carry();break;case"levels":H1();break;case"chal":T("#cul").innerHTML=ee.map((p,m)=>`<li class="${r.done[m]?"ok":""}"><i></i>${q(p.t)}</li>`).join(""),Ae("#chal");break;case"how":ge("see");break;case"tut":he();break;case"teach":ge.then=null,t.teach();break;case"howgo":{f.set("saw",1);let p=ge.then;ge.then=null,p?(window.kitSkip=1,p()):Ae(ge.back);break}case"cx":Ae("#menu");break;case"key":o?.enter?.();break;case"sound":r.sound=r.sound?0:1,Se&&(Se.gain.value=r.sound?.8:0),t.saveMeta(),s.classList.toggle("mute",!r.sound);break;case"pause":t.pause();break;case"resume":if(O!=="pause")break;Ae(null),O="play",Ze=performance.now(),me=0;break;case"restart":case"again":h?t.teach(h.l):t.start(t.level);break;case"next":t.start(t.level+1);break;case"menu":t.menu();break;case"reload":location.reload();break;default:i?.startsWith("own")&&e.menu[+i.slice(3)].go(t)}}t.act=t1,T("#stage").addEventListener("click",i=>{let S=i.target.closest("[data-a]");if(S){S.closest(".tl")&&S.blur(),t1(S.dataset.a,S);return}let p=i.target.closest("#levels [data-l]");p&&!p.disabled&&(t.sfx("tap"),t.start(+p.dataset.l))});for(let[i,S]of[["#oshake","shake"],["#omusic","music"]])T(i).onchange=p=>{r[S]=p.target.checked?1:0,t.saveMeta()};return addEventListener("blur",ne),document.addEventListener("visibilitychange",()=>{document.hidden?(O==="play"&&!Ne&&t.pause(),z?.suspend?.().catch(()=>{})):z?.resume?.().catch(()=>{})}),addEventListener("pagehide",()=>t.keep()),t.boot=async()=>{if(!o?.blocked){try{await Promise.race([Promise.all([document.fonts.load("900 40px Londrina"),document.fonts.load("400 16px Rubik"),document.fonts.load("600 16px Rubik"),...W==="gloss"?[600,700,800].map(i=>document.fonts.load(i+" 16px Poppins")):[]]),new Promise(i=>setTimeout(i,3e3))])}catch{}t.size(),new ResizeObserver(t.size).observe(T("#stage")),await e.init?.(t),o&&o.game({slug:n,name:e.name,pillTop:e.pillTop||66,live:()=>O==="play"&&!t.cardOpen(),wait:e.wait,nice:()=>e.nice?e.nice():!0,safe:()=>!0,status:()=>({now:e.status?.()||"",saved:1}),onHold:t.keep,onUnlock(){Ze=performance.now(),L1()}}),T("#gdt button").onclick=()=>{G&&e1()},T("#load")?.remove(),t.menu(),requestAnimationFrame(r1),window.game={K:t,cfg:e,get mode(){return O},set robot(i){Ne=i},get robot(){return Ne},tick(i=1){window.kitDT&&(i*=Math.round(1/60/ie));for(let S=0;S<i&&O==="play"&&T("#card").hidden;S++)T1();return O},get spot(){return Ve()}}}},t}var{PI:xa,min:Y1,max:$1,round:ia}=Math,ke=e=>[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)),Re=(e,n=1)=>`rgba(${e.map(a=>ia(Y1(255,$1(0,a))))},${n})`,j1=(e,n,a)=>(e=typeof e=="string"?ke(e):e,n=typeof n=="string"?ke(n):n,e.map((o,s)=>o+(n[s]-o)*a)),U=(e,n)=>Re(n>0?j1(e,"#ffffff",n):j1(e,"#02041a",-n)),Ge=[[0,"#0a1030"],[.12,"#2a3558"],[.3,"#6f7ea6"],[.5,"#aebbd8"],[.66,"#dfe8fb"],[.8,"#ffffff"],[1,"#ffffff"]],qe=[[0,"#3a1c05"],[.15,"#7a4710"],[.35,"#c98a22"],[.55,"#f0bf4e"],[.75,"#ffe9a6"],[1,"#fffbe6"]];var Ra=(e,n)=>{for(let a=1;a<e.length;a++)if(n<=e[a][0]){let o=e[a-1],s=e[a];return Re(j1(o[1],s[1],(n-o[0])/(s[0]-o[0]||1)))}return e[e.length-1][1]},we=e=>[[0,U(e,-.75)],[.2,U(e,-.35)],[.45,Re(ke(e))],[.72,U(e,.35)],[1,U(e,.92)]].map(([n,a])=>[n,"#"+a.match(/\d+/g).slice(0,3).map(o=>(+o).toString(16).padStart(2,"0")).join("")]);function ca(e,n,a,o,s,t=.5){e.save(),e.shadowColor=`rgba(3,2,30,${t})`,e.shadowBlur=s,e.shadowOffsetX=a,e.shadowOffsetY=o,n(),e.restore()}function Q(e,n,a,o=Ge,s=0){s=s||$1(5,Y1(12,ia(a*.8))),e.save(),e.lineJoin=e.lineCap="round";for(let t=0;t<s;t++){let f=t/(s-1);e.save(),e.translate(-a*.17*f,-a*.17*f),e.lineWidth=$1(.6,a*(1-f*.9)),e.strokeStyle=Ra(o,f),n(e),e.stroke(),e.restore()}e.restore()}function F(e,n,a,o,s,t={}){if(t.shadow!==0){let d=e.createRadialGradient(n+o*.35,a+o*.5,o*.3,n+o*.35,a+o*.5,o*1.25);d.addColorStop(0,"rgba(2,2,28,.6)"),d.addColorStop(1,"rgba(2,2,28,0)"),e.fillStyle=d,e.beginPath(),e.arc(n+o*.35,a+o*.5,o*1.25,0,7),e.fill()}let f=e.createRadialGradient(n-o*.35,a-o*.4,o*.05,n-o*.05,a-o*.05,o*1.12);f.addColorStop(0,U(s,.55)),f.addColorStop(.25,U(s,.18)),f.addColorStop(.6,Re(ke(s))),f.addColorStop(.88,U(s,-.45)),f.addColorStop(1,U(s,-.7)),e.fillStyle=f,e.beginPath(),e.arc(n,a,o,0,7),e.fill(),e.save(),e.beginPath(),e.arc(n,a,o,0,7),e.clip(),f=e.createRadialGradient(n+o*.45,a+o*.6,0,n+o*.45,a+o*.6,o*.6),f.addColorStop(0,"rgba(190,215,255,.4)"),f.addColorStop(1,"rgba(190,215,255,0)"),e.fillStyle=f,e.fillRect(n-o,a-o,o*2,o*2),e.restore(),e.save(),e.translate(n-o*.33,a-o*.42),e.rotate(-.7),f=e.createRadialGradient(0,0,0,0,0,o*.38),f.addColorStop(0,"rgba(255,255,255,.98)"),f.addColorStop(.45,"rgba(255,255,255,.75)"),f.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=f,e.scale(1,.62),e.beginPath(),e.arc(0,0,o*.38,0,7),e.fill(),e.restore()}function Ie(e,n,a,o,s,t,f={}){let d=Y1(o,s),c=d*(f.r??.2),b=f.deep??d*.09,r=s-b,h=(W,L,V,N,ee)=>{e.beginPath(),e.roundRect(W,L,V,N,ee)};f.shadow&&(e.fillStyle="rgba(2,2,28,.4)",h(n+d*.05,a+d*.1,o,s,c),e.fill()),e.fillStyle=U(t,-.62),h(n,a,o,s,c),e.fill();let C=e.createLinearGradient(n,a,n+o*.25,a+r);C.addColorStop(0,U(t,.3)),C.addColorStop(.45,Re(ke(t))),C.addColorStop(1,U(t,-.28)),e.fillStyle=C,h(n,a,o,r,c),e.fill(),e.save(),h(n,a,o,r,c),e.clip(),C=e.createLinearGradient(n,a,n,a+r*.55),C.addColorStop(0,"rgba(255,255,255,.55)"),C.addColorStop(.5,"rgba(255,255,255,.18)"),C.addColorStop(1,"rgba(255,255,255,.03)"),e.fillStyle=C,e.beginPath(),e.ellipse(n+o*.42,a-r*.05,o*.78,r*.5,0,0,7),e.fill(),e.lineWidth=$1(1,d*.045),e.strokeStyle="rgba(255,255,255,.5)",h(n+e.lineWidth*.4,a+e.lineWidth*.4,o-e.lineWidth*.8,r*1.4,c),e.stroke(),e.restore()}function sa(e,n,a,o,s,t=0){e.save(),e.translate(n,a),t&&e.rotate(t);let f=(d,c,b,r)=>{let h=e.createLinearGradient(-d/2,0,d/2,0);for(let[C,W]of[[0,"#4a2606"],[.12,"#b87a1c"],[.26,"#ffeeb0"],[.4,"#e0a63a"],[.7,"#9a6212"],[.9,"#d79a34"],[1,"#4a2606"]])h.addColorStop(C,W);e.fillStyle=h,e.beginPath(),e.roundRect(-d/2,c,d,b,r),e.fill()};ca(e,()=>f(o*1.14,-s/2,s*.26,s*.13),o*.05,s*.15,s*.4),f(o*.94,-s*.27,s*.54,s*.05),f(o*1.14,-s/2,s*.26,s*.13),f(o*1.14,s*.24,s*.26,s*.13),e.restore()}function ra(e,n,a,o,s,t,f={}){let d=f.r??t*1.6,c=r=>h=>{h.beginPath(),h.roundRect(n-t/2+r,a-t/2+r,o+t-r*2,s+t-r*2,d)};e.save(),ca(e,()=>{e.fillStyle="#050a22",c(-t*.4)(e),e.fill()},t*1.1,t*1.6,t*3.2,.65),e.restore();let b=e.createLinearGradient(n,a,n+o*.4,a+s);b.addColorStop(0,f.a||"#0a1230"),b.addColorStop(1,f.b||"#10204a"),e.fillStyle=b,c(0)(e),e.fill(),f.open||Q(e,c(0),t,Ge)}var{PI:wa,min:K1,max:S1,floor:J1,round:ja,abs:M1,sin:Ia,cos:Na}=Math,ba="#0c1536";var ua=(e,n,a,o)=>{for(let s=0;s<8;s++){let t=s*wa/4;Q(e,f=>{f.beginPath(),f.moveTo(n,a),f.lineTo(n+Na(t)*o*.98,a+Ia(t)*o*.98)},o*.2,Ge,5)}F(e,n,a,o*.7,"#3a4466",{shadow:0}),F(e,n+o*.08,a+o*.1,o*.24,"#ff2030",{shadow:0})},Oa=(e,n,a,o)=>{let s=e.createRadialGradient(n-o*.2,a-o*.25,o*.1,n,a,o);s.addColorStop(0,"#050a1e"),s.addColorStop(1,"#1c2a5c"),e.fillStyle=s,e.beginPath(),e.arc(n,a,o,0,7),e.fill(),Q(e,t=>{t.beginPath(),t.arc(n,a,o*.86,0,7)},o*.24,qe,7)},za={0:"#1fa7e8",1:"#1fa7e8",5:"#3d4a78",9:"#8f5cf0"},Da=["#ff3b4e","#ffc21f","#22c56a","#2f7dff","#ff7a1f","#a64dff","#e84fa8","#23cfe0","#e9eefc","#8a5a3a"],k1={Bridges:{scene:"sea",wall:["#2a1a6a","#140c40"],hue:["#46c8ff","#1478e0"],tint:{0:ba,1:"#dfe8fb",2:"#ffffff",3:"#5b6a9a",4:"#ffc93f",5:"#26345f",6:"#ffc93f",7:"#26345f",8:"#ff4a5a",9:"#8f5cf0"},rect(e,n,a,o,s,t,f){if(t===0||t===5||o>f.t*3&&s>f.t*3||K1(o,s)<3)return;let d=o>s,c=K1(o,s),b=c*0;return Q(e,r=>{r.beginPath(),d?(r.moveTo(n+b,a+c/2),r.lineTo(n+o-b,a+c/2)):(r.moveTo(n+c/2,a+b),r.lineTo(n+c/2,a+s-b))},c*1.1,t===8?we("#ff3b4e"):t===6||t===4?we("#ffb81f"):qe,7),1},circ(e,n,a,o,s,t,f){if(f.o===void 0||f.o!==n*9973+a)return f.o=n*9973+a,f.f=s,f.R=o,1;f.o=void 0;let d=f.R,c=f.f;return F(e,n,a,d*.86,c===8?"#ff3b4e":c===4?"#ffb81f":c===2?"#9fe8ff":za[s]||"#1fa7e8",{shadow:0}),Q(e,b=>{b.beginPath(),b.arc(n,a,d*.87,0,7)},d*.24,Ge,8),1},text(e,n,a,o,s,t,f){return f.num(e,n,a,o*.86,t,"#fff","#06205acc"),1}},Tracks:{scene:"rail",wall:["#0f4a4a","#06262c"],hue:["#ffd24a","#e88a10"],tint:{0:"#0c2330",1:"#17404c",2:"#28586a",3:"#ffffff",4:"#ff4a5a",5:"#e6eeff",6:"#aebbd8",7:"#d99a2e",8:"#ffc93f",9:"#33505c",10:"#ff4a5a",11:"#ffffff"},line(e,n,a,o,s,t,f,d){if(f!==5&&f!==6&&f!==7)return;let c=S1(t,d.k*2.6);e.lineCap=Math.hypot(o-n,s-a)>c*4?"butt":"square";for(let[b,r,h]of f===7?[["#5a2c06",1,0],["#d99a2e",.72,-.06],["#ffe9a6",.24,-.2]]:[["#2a3558",1.15,0],["#aebbd8",.85,0],["#ffffff",.36,-.16]])e.strokeStyle=b,e.lineWidth=c*r,e.beginPath(),e.moveTo(n+c*h,a+c*h),e.lineTo(o+c*h,s+c*h),e.stroke();return 1},text(e,n,a,o,s,t,f){return f.num(e,n,a,o*.9,t,s===10||s===4?"#ff6b78":/[AB]/.test(t)?"#ffd24a":"#eaf4ff","#04161e"),1}},Untangle:{scene:"candy",wall:["#5a1650","#2a0a30"],hue:["#ff7ac0","#d82f8a"],tint:{0:"#1a0c2c",1:"#1a0c2c",2:"#e9efff",7:"#3a1c50",8:"#2a1440"},line(e,n,a,o,s,t,f,d){return e.save(),e.globalAlpha=.35,e.strokeStyle="#04021a",e.lineWidth=d.k*5,e.lineCap="round",e.beginPath(),e.moveTo(n+d.k*3,a+d.k*5),e.lineTo(o+d.k*3,s+d.k*5),e.stroke(),e.restore(),Q(e,c=>{c.beginPath(),c.moveTo(n,a),c.lineTo(o,s)},d.k*4.6,we("#4fd6ff"),5),1},circ(e,n,a,o,s,t,f){return F(e,n,a,S1(o*1.5,f.k*12),s===5?"#ffc21f":s===6?"#a64dff":"#ff2f86"),1}},Flood:{scene:"paint",wall:["#1b3a8a","#0a1744"],hue:["#ffcf4a","#f08a10"],tint:{0:ba,1:"#040818",12:"#aebbd8",13:"#1a2550"},rect(e,n,a,o,s,t,f){if(t>=2&&t<=11&&M1(o-s)<2&&o>f.t*.7){let d=S1(1,o*.02);e.fillStyle="#050a20",e.fillRect(n,a,o,s),Ie(e,n+d,a+d,o-d*2,s-d*2,Da[t-2],{r:.18});let c=t-2,b=n+o/2,r=a+s*.48,h=o*.13;return e.fillStyle="rgba(255,255,255,.55)",e.beginPath(),c===0?e.arc(b,r,h,0,7):c===1?e.rect(b-h,r-h,h*2,h*2):c===2?(e.moveTo(b,r-h*1.2),e.lineTo(b+h*1.2,r+h),e.lineTo(b-h*1.2,r+h)):c===3?(e.moveTo(b,r-h*1.4),e.lineTo(b+h*1.4,r),e.lineTo(b,r+h*1.4),e.lineTo(b-h*1.4,r)):(c===4||e.rect(b-h*.4,r-h*1.3,h*.8,h*2.6),e.rect(b-h*1.3,r-h*.4,h*2.6,h*.8)),e.fill(),1}if(t===1&&K1(o,s)<f.t*.2)return 1},circ(e,n,a,o){return F(e,n,a,o*1.1,"#ffffff",{shadow:0}),1},poly(){return 1}},Mines:{scene:"meadow",wall:["#0f5a3a","#05281e"],hue:["#7df08a","#1fa84f"],tint:{0:"#0b2a22",1:"#0d2f28",2:"#5cb8ff",3:"#5ce68a",4:"#ff6b78",5:"#c08cff",6:"#ffa04a",7:"#4fe0e0",8:"#ffffff",9:"#b9c6d8",11:"#7a1420",16:"#ffffff",17:"#1b4a3e",18:"#7a1420"},poly(e,n,a,o,s,t){if(a===5||a===3&&(o===17||o===16))return 1;if(a===6)return Q(e,f=>{f.beginPath(),f.moveTo(n[0],n[1]-t.t*.1),f.lineTo(n[0],n[3])},t.t*.09,Ge,5),1;if(a===3&&o===13){e.fillStyle="rgba(2,20,10,.4)",e.beginPath(),e.moveTo(n[0]+t.t*.05,n[1]+t.t*.05),e.lineTo(n[4]+t.t*.05,n[5]+t.t*.05),e.lineTo(n[2]+t.t*.05,n[3]+t.t*.05),e.fill();let f=e.createLinearGradient(n[4],n[1],n[0],n[3]);return f.addColorStop(0,"#ff9aa4"),f.addColorStop(.4,"#ff2f45"),f.addColorStop(1,"#a00c20"),e.fillStyle=f,e.beginPath(),e.moveTo(n[0],n[1]),e.lineTo(n[4],n[5]),e.lineTo(n[2],n[3]),e.fill(),1}},rect(e,n,a,o,s,t,f){let d=f.t,c=J1(d/10);if(t!==1&&M1(o-(d-2*c))<1&&M1(s-o)<1){let b=n-c,r=a-c;return e.fillStyle="#0b2a22",e.fillRect(b,r,d,d),Ie(e,b+1,r+1,d-2,d-2,t===0?"#27b45a":"#8df0a0",{r:.2}),1}if(t===10||t===16)return 1},line(e,n,a,o,s,t,f,d){return e.fillStyle="#1c5044",e.fillRect(n,a,S1(1,o-n),S1(1,s-a)),1},circ(e,n,a,o,s){if(s===10)return ua(e,n,a,o*1.15),1},text(e,n,a,o,s,t,f){return f.num(e,n,a,o*.8,t,null,"#04140f"),1}},Inertia:{scene:"ice",wall:["#0c5f86","#052a4a"],hue:["#6fe0ff","#1a94d8"],tint:{0:"#0b2444",1:"#1f4a78",2:"#8fe0ff",5:"#ff4a5a",9:"#ffc93f"},poly(e,n,a,o,s,t){if(a===3)return 1;if(o===7){let f=n[0],d=n[3],c=(n[5]-n[1])/2*1.06,b=[[0,-1],[.62,-.42],[.88,0],[0,1],[-.88,0],[-.62,-.42]],r=V=>[f+b[V][0]*c,d+b[V][1]*c],h=(V,N)=>{e.fillStyle=N,e.beginPath(),V.forEach((ee,x)=>e[x?"lineTo":"moveTo"](...ee)),e.closePath(),e.fill()},C=[f,d+c*.02],W=[f-c*.3,d-c*.05],L=[f+c*.3,d-c*.05];return e.save(),e.shadowColor="#ff2f8699",e.shadowBlur=c*.7,h([r(0),r(1),r(2),r(3),r(4),r(5)],"#e01e70"),e.restore(),h([r(0),r(5),W],"#ffd0e4"),h([r(0),W,L],"#ff9cc6"),h([r(0),L,r(1)],"#ff6aa8"),h([r(5),r(4),W],"#ff86b8"),h([r(1),r(2),L],"#d81a68"),h([r(4),W,r(3)],"#ff4f98"),h([W,L,r(3)],"#f22a7e"),h([L,r(2),r(3)],"#a80c48"),e.fillStyle="#fff",e.beginPath(),e.ellipse(f-c*.3,d-c*.45,c*.14,c*.07,-.8,0,7),e.fill(),1}},rect(e,n,a,o,s,t,f){let d=f.t,c=J1(d/10);if(t===8&&o>d*.6)return Ie(e,n-c+1,a-c+1,d-3,d-3,"#3ba4e0",{r:.18}),1;if(t===6||t===2&&o<d*.4||f.ring&&t===0&&(o<d*.4||s<d*.4))return 1},circ(e,n,a,o,s,t,f){if(s===6)return ua(e,n,a,o*1.1),1;if(s===-1)return f.ring=1,Oa(e,n,a,o*.98),1;if(s===4)return F(e,n,a,o*1.12,"#ff9a1f"),1}},Twiddle:{scene:"works",wall:["#6a2a14","#30100c"],hue:["#ffc93f","#e8740f"],tint:{0:"#2a1216",1:"#ffffff",2:"#ffd9a0",3:"#c9782a",4:"#3a1a14",5:"#ffcf7a",6:"#ffffff",7:"#ffe14d"},poly(e,n,a,o,s,t){if(a===5)return 1;if(a===3&&(t.n=(t.n||0)+1)<5)return(s===6||s===7)&&(t.cur=1),1;if(a===4){let f=(n[0]+n[4])/2,d=(n[1]+n[5])/2,c=Math.hypot(n[6]-n[0],n[7]-n[1])*1.06,b=Math.atan2(n[7]-n[1],n[6]-n[0]);return e.save(),e.translate(f,d),e.rotate(b),Ie(e,-c/2,-c/2,c,c,"#f08a1c",{r:.16}),e.restore(),1}return e.fillStyle="rgba(120,40,0,.45)",e.beginPath(),e.moveTo(n[0],n[1]),e.lineTo(n[2],n[3]),e.lineTo(n[4],n[5]),e.fill(),1},rect(e,n,a,o,s,t,f){let d=f.t,c=J1(d/20);if(M1(o-(d-2*c))<1&&M1(s-o)<1){let b=n-c,r=a-c;return e.fillStyle="#2a1216",e.fillRect(b,r,d,d),Ie(e,b+d*.02,r+d*.02,d*.96,d*.96,f.cur?"#ffc93f":t===0?"#f08a1c":"#ffd98a",{r:.16}),f.cur=0,1}},text(e,n,a,o,s,t,f){return f.n=0,f.num(e,n,a-f.t*.02,o*1.25,t,"#fff","#7a2c00cc"),1}},Tents:{scene:"camp",wall:["#2f4f14","#142a0c"],hue:["#b6f05a","#5aa81a"],tint:{0:"#10230f",1:"#2c4a24",2:"#1c3a1a",6:"#ff4a5a",7:"#fff"},rect(e,n,a,o,s,t,f){if(t===3||t===8)return Q(e,d=>{d.beginPath(),d.moveTo(n+o/2,a+s*.4),d.lineTo(n+o/2,a+s*.95)},S1(o*1.4,4),qe,6),1},circ(e,n,a,o,s,t,f){if(s!==4&&s!==6)return;let d=f.t;if(o<d*.2)return 1;let c=s===6?"#e8323c":"#2fb84a";return F(e,n-d*.14,a+d*.02,d*.2,c,{shadow:0}),F(e,n+d*.15,a+d*.03,d*.19,c,{shadow:0}),F(e,n,a-d*.12,d*.25,c,{shadow:0}),1},poly(e,n,a,o,s,t){if(a===3&&(o===5||o===6)){let[f,d,c,,,b]=n,r=(f+c)/2,h=c-f,C=d-b,W=o===6?["#ffb0b8","#ff3b4e","#8a0c1c"]:["#ffe9a0","#ff9a1f","#b04a06"];e.fillStyle="rgba(2,10,2,.5)",e.beginPath(),e.ellipse(r+h*.08,d+C*.02,h*.66,C*.14,0,0,7),e.fill();let L=e.createLinearGradient(f,0,c,0);return L.addColorStop(0,W[1]),L.addColorStop(.28,W[0]),L.addColorStop(.45,W[1]),L.addColorStop(1,W[2]),e.fillStyle=L,e.beginPath(),e.moveTo(r,b-C*.05),e.lineTo(c+h*.06,d),e.quadraticCurveTo(r,d+C*.16,f-h*.06,d),e.closePath(),e.fill(),e.fillStyle="#1a0a14",e.beginPath(),e.moveTo(r,b+C*.42),e.lineTo(r+h*.16,d+C*.05),e.lineTo(r-h*.16,d+C*.05),e.fill(),F(e,r,b-C*.05,h*.07,"#ffd24a",{shadow:0}),1}},text(e,n,a,o,s,t,f){return f.num(e,n,a,o*.95,t,s===6?"#ff6b78":"#f2ffe0","#0a1a08"),1}}};function Sa(e,n,a){let o=k1[e];if(!o)return n;let s={num(f,d,c,b,r,h,C){f.font=`700 ${b}px Poppins,Rubik,sans-serif`,f.textAlign=["left","center","right"][s.al&3],f.textBaseline=s.al&256?"middle":"alphabetic",f.lineJoin="round",f.strokeStyle=C,f.lineWidth=b*.14;let W=c+b*(s.al&256?.07:0);f.strokeText(r,d,W),f.fillStyle=h||s.col,f.fillText(r,d,W)}},t=(f,d)=>(...c)=>{let b=a();if(s.k=b.k,s.t=b.t,f==="text"){s.col=b.C(c[5]);let[r,h,,C,W,L,V]=c;if(s.al=W,o.text&&o.text(b.x,r,h,C,L,V,s))return}else if(o[f]&&o[f](b.x,...c,s))return;d(...c)};return{...n,rect:t("rect",n.rect),circ:t("circ",n.circ),poly:t("poly",n.poly),line:t("line",n.line),text:t("text",n.text)}}var{PI:He,sin:_,cos:We,min:xe,max:aa,abs:ea}=Math,te=(e,n,a,o,s,t)=>{let f=e.createLinearGradient(n,a,o,s);return t.forEach(([d,c])=>f.addColorStop(d,c)),f},pa=(e,n,a,o,s)=>{let t=e.createRadialGradient(n,a,0,n,a,o);return s.forEach(([f,d])=>t.addColorStop(f,d)),t},Xe=(e,n,a,o)=>{e.fillStyle=te(e,0,0,0,a,o),e.fillRect(0,0,n,a)},o1=(e,n,a,o,s)=>{e.fillStyle=pa(e,n,a,o,[[0,s],[1,s.replace(/[\d.]+\)$/,"0)")]]),e.fillRect(n-o,a-o,o*2,o*2)},R1=(e,n,a,o,s)=>{for(let t=0;t<o;t++){let f=.5+s()*1.5,d=s()*n,c=s()*a;e.fillStyle=`rgba(235,240,255,${.25+s()*.65})`,e.beginPath(),e.arc(d,c,f,0,7),e.fill(),f>1.7&&o1(e,d,c,9,"rgba(200,215,255,.45)")}},be=(e,n,a,o,s,t,f,d,c,b=.35)=>{let r=()=>{e.beginPath(),e.moveTo(-20,a+20);for(let h=-20;h<=n+20;h+=12)e.lineTo(h,o+_(h*t+f)*s+_(h*t*2.3+f*1.7)*s*.35);e.lineTo(n+20,a+20),e.closePath()};e.fillStyle=te(e,0,o-s*1.4,0,xe(a,o+a*.42),[[0,d],[1,c]]),r(),e.fill(),e.save(),r(),e.clip();for(let[h,C]of[[26,.07],[13,.12],[4,b]])e.lineWidth=h,e.strokeStyle=`rgba(255,255,255,${C})`,r(),e.stroke();e.restore()},Fa=(e,n,a,o,s)=>n+_(e*o+s)*a+_(e*o*2.3+s*1.7)*a*.35,q1=(e,n,a,o,s="#ffe9b8")=>{o1(e,n,a,o*4.2,"rgba(255,240,205,.32)"),F(e,n,a,o,s,{shadow:0}),e.fillStyle="rgba(120,90,60,.13)";for(let[t,f,d]of[[.2,-.1,.2],[-.3,.35,.14],[.35,.4,.1]])e.beginPath(),e.arc(n+t*o,a+f*o,d*o,0,7),e.fill()},_e=(e,n,a,o,s="#ffffff",t=1)=>{e.save(),e.globalAlpha=t;for(let[f,d,c]of[[-.95,.12,.36],[-.45,-.12,.52],[.15,-.26,.62],[.75,-.02,.46],[1.15,.16,.3],[.1,.12,.5]]){let b=n+f*o,r=a+d*o,h=c*o;e.fillStyle=e.createRadialGradient(b-h*.35,r-h*.45,h*.1,b,r,h);let C=e.fillStyle;C.addColorStop(0,"#ffffff"),C.addColorStop(.55,s),C.addColorStop(1,U(s,-.22)),e.beginPath(),e.arc(b,r,h,0,7),e.fill()}e.restore()},G1=(e,n,a,o,s)=>{Q(e,t=>{t.beginPath(),t.moveTo(n,a),t.lineTo(n,a-o*.3)},o*.09,qe,5);for(let t=0;t<4;t++){let f=o*(.36-.07*t),d=a-o*(.16+.2*t),c=o*.34;e.fillStyle=te(e,n-f,0,n+f,0,[[0,U(s,-.15)],[.32,U(s,.42)],[.5,Re(ke(s))],[1,U(s,-.62)]]),e.beginPath(),e.moveTo(n,d-c),e.quadraticCurveTo(n+f*.35,d-c*.35,n+f,d),e.quadraticCurveTo(n,d+c*.24,n-f,d),e.quadraticCurveTo(n-f*.35,d-c*.35,n,d-c),e.fill()}},ha=(e,n,a,o,s=1)=>{Q(e,d=>{d.beginPath(),d.moveTo(n,a),d.quadraticCurveTo(n+s*o*.05,a-o*.5,n+s*o*.28,a-o*.92)},o*.085,we("#a8662c"),6);let t=n+s*o*.28,f=a-o*.92;for(let d=0;d<7;d++){let c=-He*.98+d*He*.32,b=o*(.46+.06*(d%2)),r=t+We(c)*b,h=f+_(c)*b*.62+o*.2;e.fillStyle=te(e,t,f-o*.3,t,f+o*.3,[[0,"#8af08a"],[.4,"#1fa64f"],[1,"#0a4a2c"]]),e.beginPath(),e.moveTo(t,f),e.quadraticCurveTo((t+r)/2,(f+h)/2-o*.27,r,h),e.quadraticCurveTo((t+r)/2,(f+h)/2-o*.1,t,f),e.fill()}F(e,t-o*.03,f+o*.05,o*.055,"#8a4a1c",{shadow:0}),F(e,t+o*.06,f+o*.06,o*.05,"#8a4a1c",{shadow:0})},X1=(e,n,a,o,s)=>{let t=[[-.9,0],[-.62,-.52],[-.3,-.42],[-.05,-1],[.28,-.62],[.52,-.7],[.9,0]].map(([f,d])=>[n+f*o+(s()-.5)*o*.1,a+d*o*(.9+s()*.25)]);e.fillStyle=te(e,n-o*.5,a-o,n+o*.7,a,[[0,"#ffffff"],[.35,"#bdeaff"],[1,"#2f7fc0"]]),e.beginPath(),t.forEach((f,d)=>e[d?"lineTo":"moveTo"](...f)),e.closePath(),e.fill(),e.fillStyle="rgba(20,90,160,.36)",e.beginPath(),e.moveTo(...t[3]),e.lineTo(...t[4]),e.lineTo(...t[5]),e.lineTo(...t[6]),e.lineTo(n+o*.12,a),e.closePath(),e.fill(),e.strokeStyle="rgba(255,255,255,.85)",e.lineWidth=aa(1.5,o*.02),e.beginPath(),t.slice(1,4).forEach((f,d)=>e[d?"lineTo":"moveTo"](...f)),e.stroke()},h1=(e,n,a,o,s,t=qe,f="#c98a22")=>{e.save(),e.shadowColor="rgba(10,2,10,.6)",e.shadowBlur=o*.2,e.shadowOffsetX=o*.12,e.shadowOffsetY=o*.18,e.fillStyle=pa(e,n-o*.4,a-o*.5,o*2,[[0,U(f,.6)],[.35,Re(ke(f))],[1,U(f,-.7)]]),e.beginPath();for(let d=0;d<s;d++){let c=d/s*He*2,b=He/s;for(let[r,h]of[[-.5,1],[-.32,1.17],[.32,1.17],[.5,1]])e.lineTo(n+We(c+b*r*1.1)*o*h,a+_(c+b*r*1.1)*o*h)}e.closePath(),e.fill(),e.restore(),Q(e,d=>{d.beginPath(),d.arc(n,a,o*.82,0,7)},o*.1,t,6);for(let d=0;d<5;d++){let c=d/5*He*2;e.fillStyle="rgba(20,6,12,.75)",e.beginPath(),e.arc(n+We(c)*o*.48,a+_(c)*o*.48,o*.17,0,7),e.fill()}F(e,n,a,o*.2,"#e6eeff",{shadow:0})},Z1=(e,n,a,o,s,t)=>{e.save(),e.shadowColor="rgba(4,4,40,.45)",e.shadowBlur=16,e.shadowOffsetY=8,e.fillStyle=te(e,0,0,0,o*2.2,[[0,U(a,-.12)],[.6,Re(ke(a))],[1,U(a,.16)]]),e.beginPath(),e.moveTo(-20,-20),e.lineTo(-20,o);let f=-20,d=[];for(;f<n+20;){let c=t*(.55+s()*.7),b=o+s()*o*1.5;e.lineTo(f,o),e.bezierCurveTo(f+c*.14,o,f+c*.08,b,f+c*.3,b),e.bezierCurveTo(f+c*.52,b,f+c*.46,o,f+c*.62,o),d.push([f+c*.22,o,b]),f+=c}e.lineTo(n+20,-20),e.fill(),e.restore(),e.strokeStyle="rgba(255,255,255,.75)",e.lineWidth=4,e.lineCap="round";for(let[c,b,r]of d)r-b>30&&(e.beginPath(),e.moveTo(c,b+14),e.lineTo(c,r-18),e.stroke())},f1=(e,n)=>(a,o,s,t)=>{let f=re(e*13+1);for(let d=0;d<e;d++)n(a,o,s,t,f(),f(),f(),d)},La=f1(46,(e,n,a,o,s,t,f)=>{let d=((s*n+_(o*.5+t*9)*26+o*10*f)%n+n)%n,c=(t*a+o*(16+f*34))%a;e.fillStyle=`rgba(255,255,255,${.35+f*.5})`,e.beginPath(),e.arc(d,c,1+f*2.4,0,7),e.fill()}),Ua=f1(20,(e,n,a,o,s,t,f)=>{let d=s*n+_(o*.4*f+s*20)*50,c=a*(.4+t*.55)+We(o*.5*f+t*20)*26,b=.35+.65*ea(_(o*(.6+f)+s*30));e.globalAlpha=b,o1(e,d,c,15,"rgba(255,236,120,.6)"),e.fillStyle="#fffbd0",e.beginPath(),e.arc(d,c,1.9,0,7),e.fill(),e.globalAlpha=1}),Q1=f1(16,(e,n,a,o,s,t,f,d)=>{let c=a-(t*a+o*(14+f*22))%(a+80)+40,b=s*n+_(o*.7+d)*16,r=5+f*15;e.strokeStyle="rgba(255,255,255,.5)",e.lineWidth=1.5,e.beginPath(),e.arc(b,c,r,0,7),e.stroke(),e.fillStyle="rgba(255,255,255,.07)",e.fill(),e.fillStyle="rgba(255,255,255,.85)",e.beginPath(),e.ellipse(b-r*.4,c-r*.42,r*.24,r*.13,-.7,0,7),e.fill()}),Va=f1(22,(e,n,a,o,s,t,f)=>{let d=a-(t*a+o*(20+f*40))%a,c=s*n+_(o+s*9)*14;e.fillStyle=`rgba(255,${150+f*90|0},60,${.25+.6*d/a})`,e.beginPath(),e.arc(c,d,1+f*1.8,0,7),e.fill()}),$a=(e,n)=>f1(26,(a,o,s,t,f,d,c)=>{let b=s*(e+d*(1-e)),r=18+c*46;a.globalAlpha=aa(0,_(t*(.6+c)+f*20))*.55,a.strokeStyle=n,a.lineWidth=2,a.lineCap="round",a.beginPath(),a.moveTo(f*o-r/2,b),a.lineTo(f*o+r/2,b),a.stroke(),a.globalAlpha=1}),ga=(...e)=>(...n)=>e.forEach(a=>a(...n)),ma={inn:{paint(e,n,a){let o=re(31),s=xe(a,n*1.3);Xe(e,n,a,[[0,"#050824"],[.6,"#171a56"],[1,"#2b2466"]]),R1(e,n,a*.62,130,o),q1(e,n*.86,a*.15,s*.06,"#ffe6b0"),_e(e,n*.13,a*.2,s*.08,"#4a4a92",.5),be(e,n,a,a*.66,28,.005,1,"#232a6a","#0b0f36",.18);for(let t=0;t<14;t++)G1(e,(t+.5)*n/14+o()*24,a*(.73+o()*.03),s*(.13+o()*.1),"#1d3f6a");be(e,n,a,a*.79,12,.006,3,"#2a3a6a","#0a1030",.25)},live:f1(12,(e,n,a,o,s,t,f)=>{let d=s*n+_(o*.3*f+s*20)*40,c=a*(.62+t*.3)+We(o*.4*f+t*20)*18;e.globalAlpha=.25+.45*ea(_(o*(.4+f*.6)+s*30)),o1(e,d,c,12,"rgba(255,226,120,.5)"),e.fillStyle="#fff3c0",e.beginPath(),e.arc(d,c,1.6,0,7),e.fill(),e.globalAlpha=1})},deep:{paint(e,n,a){let o=re(21),s=xe(a,n*1.35);Xe(e,n,a,[[0,"#3fc4e0"],[.3,"#1a7fc0"],[.7,"#0c3f8a"],[1,"#071c4e"]]),e.save(),e.globalCompositeOperation="lighter";for(let d=0;d<7;d++){let c=n*(.04+d*.15),b=n*(.03+o()*.04);e.fillStyle=te(e,0,0,0,a*.8,[[0,"rgba(190,250,255,.26)"],[1,"rgba(120,220,255,0)"]]),e.beginPath(),e.moveTo(c-b*.5,-10),e.lineTo(c+b*.5,-10),e.lineTo(c+b*2.2-n*.1,a*.8),e.lineTo(c-b*1.6-n*.1,a*.8),e.fill()}e.restore(),be(e,n,a,a*.8,20,.005,2,"#2a7fb0","#0a2c60",.2),be(e,n,a,a*.9,12,.007,5,"#e6c98a","#7a6a6a",.5);let t=(d,c,b,r)=>{let h=(C,W,L,V,N)=>{let ee=C+We(L)*V,x=W+_(L)*V;Q(e,z=>{z.beginPath(),z.moveTo(C,W),z.lineTo(ee,x)},aa(2,b*.09*N),we(r),6),N>.45?(h(ee,x,L-.42,V*.74,N*.74),h(ee,x,L+.38,V*.78,N*.74)):F(e,ee,x,b*.05,r,{shadow:0})};h(d,c,-He/2,b*.34,1)},f=(d,c,b)=>{for(let r=0;r<4;r++){let h=d+r*b*.12;Q(e,C=>{C.beginPath(),C.moveTo(h,c),C.bezierCurveTo(h+b*.12,c-b*.3,h-b*.14,c-b*.6,h+b*.05,c-b*(.8+r%2*.25))},b*.07,we("#22b56a"),6)}};t(n*.07,a*.96,s*.26,"#ff4f7a"),t(n*.93,a*.97,s*.3,"#ff8a2f"),f(n*.17,a*.96,s*.2),f(n*.8,a*.97,s*.17),F(e,n*.25,a*.955,s*.028,"#8f5cf0"),F(e,n*.72,a*.965,s*.036,"#5a7fd0"),F(e,n*.29,a*.97,s*.018,"#ff6fb0")},live:ga(Q1,f1(9,(e,n,a,o,s,t,f,d)=>{let c=d%2?1:-1,b=9+f*13,r=((s*n+c*o*(12+f*20))%(n+80)+n+80)%(n+80)-40,h=a*(.24+t*.52)+_(o*.8+d)*9,C=["#ffc21f","#ff6a3f","#46e0ff"][d%3];e.save(),e.globalAlpha=.75,e.translate(r,h),e.scale(c,1),e.fillStyle=U(C,-.2),e.beginPath(),e.moveTo(-b*.8,0),e.lineTo(-b*1.6,-b*.6+_(o*7+d)*b*.2),e.lineTo(-b*1.6,b*.6+_(o*7+d)*b*.2),e.fill(),e.fillStyle=te(e,0,-b*.6,0,b*.6,[[0,U(C,.6)],[.5,Re(ke(C))],[1,U(C,-.4)]]),e.beginPath(),e.ellipse(0,0,b,b*.58,0,0,7),e.fill(),e.fillStyle="#0a0f2c",e.beginPath(),e.arc(b*.55,-b*.1,b*.12,0,7),e.fill(),e.restore()}))},sea:{paint(e,n,a){let o=re(4),s=a*.5;Xe(e,n,a,[[0,"#160f4e"],[.3,"#4a2b9a"],[.5,"#ff8f7a"]]),R1(e,n,s*.7,60,o),q1(e,n*.82,a*.2,xe(n,a)*.085),_e(e,n*.16,a*.24,xe(n,a)*.1,"#c9b4ff",.8),_e(e,n*.58,a*.12,xe(n,a)*.065,"#b49cf0",.6),e.fillStyle=te(e,0,s,0,a,[[0,"#ff9f86"],[.07,"#8a5fd0"],[.3,"#1f5fc0"],[1,"#071a4e"]]),e.fillRect(0,s,n,a);for(let f=0;f<9;f++){e.fillStyle=`rgba(255,235,200,${.3-f*.028})`;let d=n*(.05+f*.011);e.beginPath(),e.ellipse(n*.82,s+8+f*f*a*.0065,d,2.5+f*.7,0,0,7),e.fill()}let t=(f,d,c,b)=>{e.fillStyle="rgba(4,16,60,.45)",e.beginPath(),e.ellipse(f+c*.1,d+c*.1,c*1.25,c*.2,0,0,7),e.fill(),e.fillStyle=te(e,f,d-c*.36,f,d+c*.1,[[0,"#ffeeb8"],[1,"#c98a3a"]]),e.beginPath(),e.ellipse(f,d,c*1.1,c*.2,0,0,7),e.fill(),e.fillStyle=te(e,f-c*.5,d-c*.4,f+c*.5,d,[[0,"#8df07a"],[.5,"#27a64a"],[1,"#0c5a34"]]),e.beginPath(),e.ellipse(f,d-c*.05,c*.8,c*.24,0,He,0),e.fill(),ha(e,f-c*.2,d-c*.2,c*1.15,b),ha(e,f+c*.22,d-c*.18,c*.8,-b)};t(n*.12,a*.7,xe(n,a)*.15,1),t(n*.9,a*.78,xe(n,a)*.17,-1),t(n*.62,a*.535,xe(n,a)*.05,1),be(e,n,a,a*.93,8,.012,1,"#2a7fe0","#0a2a6a",.6),be(e,n,a,a*.985,8,.015,3,"#3a9cf0","#0c3a86",.7)},live:$a(.54,"#cfe6ff")},rail:{paint(e,n,a){let o=re(8);Xe(e,n,a,[[0,"#12305e"],[.35,"#e0705a"],[.55,"#ffc36a"]]),o1(e,n*.3,a*.42,a*.5,"rgba(255,220,130,.6)"),F(e,n*.3,a*.42,a*.07,"#ffd24a",{shadow:0}),_e(e,n*.72,a*.16,a*.09,"#ffc0a0",.9),_e(e,n*.12,a*.14,a*.06,"#ffb090",.8);let s=(c,b,r,h)=>{e.fillStyle=te(e,c-r,b-r,c+r,b,[[0,U(h,.35)],[.5,Re(ke(h))],[1,U(h,-.4)]]),e.beginPath(),e.moveTo(c-r*1.1,b),e.lineTo(c-r*.1,b-r*1.05),e.lineTo(c+r*1.1,b),e.fill(),e.fillStyle=U(h,-.5),e.beginPath(),e.moveTo(c-r*.1,b-r*1.05),e.lineTo(c+r*1.1,b),e.lineTo(c+r*.15,b),e.lineTo(c+r*.08,b-r*.5),e.fill(),e.fillStyle="#fff4ea",e.beginPath(),e.moveTo(c-r*.1,b-r*1.05),e.lineTo(c+r*.18,b-r*.76),e.lineTo(c+r*.02,b-r*.7),e.lineTo(c-r*.1,b-r*.78),e.lineTo(c-r*.2,b-r*.68),e.lineTo(c-r*.36,b-r*.76),e.fill()};s(n*.12,a*.66,a*.34,"#7a4a8a"),s(n*.86,a*.68,a*.4,"#6a3f86"),s(n*.6,a*.66,a*.26,"#8f5a92"),be(e,n,a,a*.66,16,.006,1,"#4fb87a","#12503e");let t=a*.8,f=a*.19,d=a*.066;e.save(),e.fillStyle=te(e,0,t,0,a,[[0,"#d98a62"],[1,"#7a3a2a"]]),e.beginPath(),e.rect(-30,t,n+60,a*.3);for(let c=-10;c<n+f;c+=f)e.moveTo(c+d,a*1.1),e.lineTo(c+d,t+a*.09),e.arc(c,t+a*.09,d,0,He,!0),e.lineTo(c-d,a*1.1),e.closePath();e.fill("evenodd"),e.strokeStyle="rgba(255,225,190,.7)",e.lineWidth=2.5;for(let c=-10;c<n+f;c+=f)e.beginPath(),e.arc(c,t+a*.09,d,0,He,!0),e.stroke();Ie(e,-20,t-a*.02,n+40,a*.045,"#e0905c",{r:.1}),e.restore(),be(e,n,a,a*.96,10,.01,2,"#3f9a5a","#0a3a2c");for(let c=0;c<9;c++)G1(e,(c<5?c*.045:.8+(c-5)*.055)*n+o()*14,a*(.95+o()*.05),a*(.13+o()*.08),"#1f8a52")},live(e,n,a,o){let s=a*.052,t=o*46%(n+s*22)-s*20,f=a*.78;for(let d=0;d<4;d++){let c=t+d*s*3.5,b=["#2f7dff","#ffc21f","#22c56a","#ff3b4e"][d];if(c>-s*5&&c<n+s*3){for(let r of[.6,2.4])F(e,c+r*s,f-s*.1,s*.3,"#39425e",{shadow:0});if(Ie(e,c,f-s*1.75,s*3.1,s*1.6,b,{r:.24}),d<3)for(let r of[.35,1.25,2.15])Ie(e,c+r*s,f-s*1.4,s*.62,s*.52,"#ffe9a0",{r:.2,deep:0});else{Ie(e,c+s*.3,f-s*2.5,s*.42,s*.85,"#39425e",{r:.2});for(let r=0;r<5;r++)F(e,c+s*.5-r*s*.55-o*24%(s*.55),f-s*2.9-r*s*.3,s*(.22+r*.09),"#e9eefc",{shadow:0})}}}}},candy:{paint(e,n,a){let o=re(5);Xe(e,n,a,[[0,"#3a0f5e"],[.5,"#a02f96"],[1,"#ff7ab0"]]),R1(e,n,a*.5,40,o),_e(e,n*.14,a*.24,a*.12,"#ffc0e4",.9),_e(e,n*.84,a*.16,a*.1,"#ffb0dc",.85),be(e,n,a,a*.72,26,.005,1,"#d04aa8","#5a1660"),be(e,n,a,a*.86,18,.007,4,"#ff6fb0","#7a1a66");let s=(f,d,c,b)=>{F(e,f,d,c,b),e.save(),e.beginPath(),e.arc(f,d,c,0,7),e.clip(),e.strokeStyle=U(b,-.4),e.lineWidth=c*.035;for(let r=-4;r<5;r++)e.beginPath(),e.ellipse(f+r*c*.14,d,c*1.05,c*.5,.7,0,7),e.stroke();e.strokeStyle="rgba(255,255,255,.3)";for(let r=-3;r<4;r++)e.beginPath(),e.ellipse(f,d+r*c*.16,c*.5,c*1.05,.9,0,7),e.stroke();e.restore(),F(e,f-c*.3,d-c*.4,1,"#ffffff",{shadow:0})},t=(f,d)=>Q(e,c=>{c.beginPath(),c.moveTo(...f[0]),c.bezierCurveTo(...f[1],...f[2],...f[3])},a*.016,we(d),6);t([[n*.1,a*.9],[n*.25,a*1.05],[n*.2,a*.7],[n*.33,a*.98]],"#23cfe0"),t([[n*.92,a*.86],[n*.75,a*1.02],[n*.86,a*.72],[n*.68,a*.99]],"#ffc21f"),s(n*.09,a*.82,a*.12,"#23cfe0"),s(n*.92,a*.8,a*.14,"#ffc21f"),s(n*.19,a*.92,a*.075,"#8f5cf0"),s(n*.82,a*.93,a*.065,"#ff3b6e")},live:Q1},paint:{paint(e,n,a){let o=re(6);Xe(e,n,a,[[0,"#2f63d8"],[1,"#0e2472"]]);for(let t=0;t<16;t++){let f=["#ff3b4e","#ffc21f","#22c56a","#ff7a1f","#a64dff"][t%5];e.globalAlpha=.5,Ga(e,o()*n,a*(.35+o()*.5),a*(.02+o()*.05),f,o),e.globalAlpha=1}Z1(e,n,"#a64dff",a*.13,re(3),a*.24),Z1(e,n,"#ff3b6e",a*.085,re(9),a*.2),Z1(e,n,"#ffc21f",a*.04,re(15),a*.17);let s=(t,f,d,c)=>{e.fillStyle="rgba(4,8,50,.5)",e.beginPath(),e.ellipse(t+d*.15,f+d*.05,d*.75,d*.16,0,0,7),e.fill(),e.fillStyle=te(e,t-d*.5,0,t+d*.5,0,[[0,"#4b587f"],[.2,"#ffffff"],[.42,"#aebbd8"],[.75,"#4b587f"],[1,"#9fb0d8"]]),e.beginPath(),e.roundRect(t-d*.5,f-d,d,d,d*.06),e.fill(),e.fillStyle=te(e,t-d*.5,0,t+d*.5,0,[[0,U(c,-.4)],[.22,U(c,.5)],[.5,Re(ke(c))],[1,U(c,-.5)]]),e.fillRect(t-d*.5,f-d*.7,d,d*.48),e.beginPath(),e.ellipse(t,f-d,d*.5,d*.13,0,0,7),e.fillStyle="#dfe8fb",e.fill(),e.beginPath(),e.ellipse(t,f-d,d*.43,d*.095,0,0,7),e.fillStyle=U(c,.1),e.fill();for(let[b,r]of[[-.3,.5],[-.12,.28],[.2,.42]])Q(e,h=>{h.beginPath(),h.moveTo(t+b*d,f-d*.93),h.lineTo(t+b*d,f-d*(.93-r))},d*.11,we(c),6)};e.fillStyle=te(e,0,a*.84,0,a,[[0,"#3a6fe6"],[1,"#0a1a58"]]),e.fillRect(0,a*.84,n,a),e.fillStyle="rgba(255,255,255,.4)",e.fillRect(0,a*.84,n,2.5),s(n*.1,a*.95,a*.2,"#22c56a"),s(n*.22,a*.97,a*.13,"#ff7a1f"),s(n*.9,a*.96,a*.22,"#ff3b4e"),s(n*.79,a*.98,a*.13,"#ffc21f")},live:Q1},meadow:{paint(e,n,a){let o=re(7);Xe(e,n,a,[[0,"#1f8fe0"],[.6,"#bdf0ff"]]),o1(e,n*.8,a*.16,a*.5,"rgba(255,250,200,.75)"),F(e,n*.8,a*.16,a*.075,"#ffd83a",{shadow:0}),_e(e,n*.16,a*.18,a*.11,"#e6f4ff"),_e(e,n*.56,a*.1,a*.07,"#e6f4ff"),_e(e,n*.95,a*.34,a*.08,"#e6f4ff"),be(e,n,a,a*.6,30,.0045,1,"#8fe06a","#2f9a4a"),be(e,n,a,a*.74,24,.006,3,"#5fc84f","#157a3c");for(let s=0;s<7;s++){let t=(s<4?s*.06:.78+(s-4)*.08)*n+20,f=Fa(t,a*.74,24,.006,3)+8,d=a*(.08+o()*.04);Q(e,c=>{c.beginPath(),c.moveTo(t,f),c.lineTo(t,f-d*.7)},d*.14,qe,5),F(e,t-d*.3,f-d*.85,d*.4,"#2fb84a",{shadow:0}),F(e,t+d*.3,f-d*.8,d*.38,"#2fb84a",{shadow:0}),F(e,t,f-d*1.15,d*.46,"#3ccf5a",{shadow:0})}be(e,n,a,a*.9,14,.009,5,"#4fc044","#0c5a30",.5);for(let s=0;s<26;s++){let t=o()*n,f=a*(.92+o()*.08),d=a*.011;for(let c=0;c<5;c++)F(e,t+We(c*1.257)*d*1.2,f+_(c*1.257)*d*1.2,d*.85,["#ff6fa8","#ffffff","#ffc21f"][s%3],{shadow:0});F(e,t,f,d*.8,"#ffb01f",{shadow:0})}for(let[s,t]of[[n*.07,1],[n*.94,-1]])Q(e,f=>{f.beginPath(),f.moveTo(s,a*1.01),f.lineTo(s,a*.78)},a*.018,qe,6),e.save(),e.translate(s,a*.79),e.rotate(t*.06),Ie(e,-a*.1,-a*.06,a*.2,a*.11,"#ffb52e",{r:.18,shadow:1}),e.fillStyle="#7a2c00",e.font=`800 ${a*.06}px Poppins,sans-serif`,e.textAlign="center",e.textBaseline="middle",e.fillText("!",0,-a*.005),e.restore()},live:f1(9,(e,n,a,o,s,t,f,d)=>{let c=(s*n+o*(14+f*16))%(n+40)-20,b=a*(.3+t*.5)+_(o*2+d)*14,r=ea(_(o*9+d)),h=["#ff7ac0","#ffc21f","#ffffff"][d%3];e.fillStyle=h;for(let C of[-1,1])e.beginPath(),e.ellipse(c+C*5*r,b,6*r+1,8,C*.4,0,7),e.fill();e.fillStyle="#2a1a30",e.fillRect(c-1,b-6,2,12)})},ice:{paint(e,n,a){let o=re(9);Xe(e,n,a,[[0,"#04103a"],[.55,"#0f4a86"],[1,"#5fc8f0"]]),R1(e,n,a*.55,90,o);for(let[t,f,d]of[[.16,"80,255,190",.34],[.24,"110,170,255",.3],[.1,"200,120,255",.22]]){e.save(),e.globalCompositeOperation="lighter";for(let c=-10;c<n+10;c+=5){let b=a*t+_(c*.006+t*30)*a*.05+_(c*.017)*a*.016,r=a*(.2+.07*_(c*.021+t*9));e.fillStyle=te(e,0,b-r*.35,0,b+r,[[0,`rgba(${f},0)`],[.3,`rgba(${f},${d})`],[1,`rgba(${f},0)`]]),e.fillRect(c,b-r*.35,5,r*1.35)}e.restore()}X1(e,n*.1,a*.74,a*.34,o),X1(e,n*.88,a*.75,a*.42,o),X1(e,n*.66,a*.72,a*.2,o),X1(e,n*.32,a*.72,a*.17,o),e.fillStyle=te(e,0,a*.72,0,a,[[0,"#bff0ff"],[.12,"#4fb4e6"],[1,"#0a3a72"]]),e.fillRect(0,a*.72,n,a),e.fillStyle="rgba(255,255,255,.7)",e.fillRect(0,a*.72,n,2);for(let t=0;t<7;t++){let f=(t+o())*n/7,d=a*(.77+o()*.2),c=a*(.06+o()*.1);e.fillStyle="rgba(6,40,90,.35)",e.beginPath(),e.ellipse(f+5,d+9,c,c*.24,0,0,7),e.fill(),e.fillStyle="#8fd4f2",e.beginPath(),e.ellipse(f,d+c*.07,c,c*.24,0,0,7),e.fill(),e.fillStyle="#f4fcff",e.beginPath(),e.ellipse(f,d,c,c*.23,0,0,7),e.fill()}let s=(t,f,d)=>{F(e,t,f-d*.5,d*.46,"#232c4e"),F(e,t,f-d*1.08,d*.32,"#232c4e",{shadow:0}),e.fillStyle="#f4f8ff",e.beginPath(),e.ellipse(t,f-d*.44,d*.28,d*.36,0,0,7),e.fill();for(let c of[-1,1])e.fillStyle="#fff",e.beginPath(),e.arc(t+c*d*.11,f-d*1.12,d*.085,0,7),e.fill(),e.fillStyle="#0a0f2c",e.beginPath(),e.arc(t+c*d*.1,f-d*1.11,d*.045,0,7),e.fill(),e.fillStyle="#ff9a1f",e.beginPath(),e.ellipse(t+c*d*.16,f-d*.03,d*.16,d*.07,0,0,7),e.fill();e.fillStyle="#ffb52e",e.beginPath(),e.moveTo(t-d*.09,f-d*1.02),e.lineTo(t+d*.09,f-d*1.02),e.lineTo(t,f-d*.88),e.fill()};s(n*.06,a*.95,a*.085),s(n*.125,a*.98,a*.065),s(n*.95,a*.96,a*.09)},live:La},works:{paint(e,n,a){Xe(e,n,a,[[0,"#6a2410"],[1,"#1c0808"]]),o1(e,n*.5,a*1.05,a*.9,"rgba(255,130,30,.5)");for(let t=0,f=0;t<a;t+=a*.075,f++)for(let d=-(f%2)*a*.08;d<n;d+=a*.16)e.fillStyle="rgba(255,170,110,.045)",e.beginPath(),e.roundRect(d+2,t+2,a*.16-4,a*.075-4,4),e.fill();h1(e,n*.08,a*.26,a*.17,12),h1(e,n*.185,a*.545,a*.12,9,Ge,"#7f8bb0"),h1(e,n*.05,a*.82,a*.21,14),h1(e,n*.93,a*.2,a*.14,10,Ge,"#7f8bb0"),h1(e,n*.94,a*.62,a*.23,16),h1(e,n*.82,a*.92,a*.13,10,Ge,"#7f8bb0");let o=[[n*.3,-20],[n*.3,a*.12],[n*.72,a*.12],[n*.72,-20]];Q(e,t=>{t.beginPath(),t.moveTo(...o[0]),t.arcTo(...o[1],...o[2],24),t.arcTo(...o[2],...o[3],24),t.lineTo(...o[3])},a*.035,we("#c0562a"),8),sa(e,n*.5,a*.12,a*.055,a*.05,He/2)},live:Va},camp:{paint(e,n,a){let o=re(12),s=xe(a,n*1.3);Xe(e,n,a,[[0,"#050a2c"],[.6,"#1f3f7a"],[1,"#3f7a8a"]]),R1(e,n,a*.6,120,o),q1(e,n*.14,a*.17,a*.07,"#f4f0ff"),be(e,n,a,a*.6,34,.005,1,"#24507a","#0c2040",.25);for(let d=0;d<16;d++)G1(e,(d+.5)*n/16+o()*20,a*(.68+o()*.04),s*(.14+o()*.09),"#1a5a5a");be(e,n,a,a*.74,16,.006,2,"#2a7a52","#0a2f2a",.3);for(let d=0;d<8;d++)G1(e,(d<4?d*.06:.79+(d-4)*.07)*n+o()*10,a*(.86+o()*.06),s*(.26+o()*.12),"#1f9a5a");be(e,n,a,a*.91,10,.01,4,"#3aa050","#0a3a24",.45);let t=n*.09,f=a*.96;o1(e,t,f-a*.05,a*.32,"rgba(255,150,40,.6)");for(let d of[-.35,.35])Q(e,c=>{c.beginPath(),c.moveTo(t-We(d)*a*.055,f-_(d)*a*.055),c.lineTo(t+We(d)*a*.055,f+_(d)*a*.055)},a*.022,we("#8a4a1c"),6)},live:ga(Ua,(e,n,a,o)=>{let s=n*.09,t=a*.955;for(let[f,d,c]of[[1,"#ff5a1f",0],[.7,"#ffa01f",1.3],[.42,"#ffe98a",2.2]]){let b=a*.1*f*(1+.12*_(o*9+c)),r=a*.034*f*1.2,h=_(o*6+c)*r*.35;e.fillStyle=d,e.beginPath(),e.moveTo(s-r,t),e.bezierCurveTo(s-r*1.5,t-b*.45,s-r*.2+h,t-b*.6,s+h,t-b),e.bezierCurveTo(s+r*.4+h,t-b*.6,s+r*1.5,t-b*.45,s+r,t),e.closePath(),e.fill()}})}};function Ga(e,n,a,o,s,t){e.fillStyle=U(s,0),e.beginPath(),e.arc(n,a,o,0,7),e.fill();for(let f=0;f<7;f++){let d=t()*7,c=o*(1+t()*.7);e.beginPath(),e.arc(n+We(d)*c,a+_(d)*c,o*(.12+t()*.2),0,7),e.fill()}e.fillStyle="rgba(255,255,255,.6)",e.beginPath(),e.ellipse(n-o*.35,a-o*.4,o*.25,o*.13,-.7,0,7),e.fill()}var{min:ve,max:Z,abs:d1,floor:g1,round:p1,sin:nt,PI:ta}=Math,De=512,m1=514,Aa=521,na=525,Ea=526,l1=e=>document.querySelector(e);function Ta(e){let n=k1[e.engine],a=ma[n.scene],o=matchMedia("(prefers-reduced-motion:reduce)").matches,s=0,t,f,d,c=document.createElement("canvas"),b=c.getContext("2d"),r=[],h={x:0,y:0,w:1,h:1},C={},W=1,L="",V="",N="day",ee=0,x=0,z=!1,Se=1,ue=0,Be=1,B=0,ae=!1,y=null,Fe=null,$=null,P=!1,Pe=1,je=null,Le="",w1="",ne=0,Ce=0,A1=0,I1=()=>g1((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5),le=l=>[1,3,5].map(u=>parseInt(l.slice(u,u+2),16)),E1=(l,u,g)=>l.map((E,v)=>E+(u[v]-E)*g),_1=le("#241a22"),Ye=le(e.paper||"#f7ead0"),s1=le("#fffaf0");function i1(l,u,g){let E=[l/.965,u/.91,g/.8],v=Z(...E),R=ve(...E),j=Z(l,u,g)-ve(l,u,g);if(v-R<.04||j<.02){let n1=j<.02?l:E[0];return n1>=.99?j<.02?s1:Ye:E1(_1,Ye,n1**.92)}let Y=Z(l,u,g),ce=ve(l,u,g),Me=Y-ce,se=Y===l?((u-g)/Me+6)%6:Y===u?(g-l)/Me+2:(l-u)/Me+4,ye=Me/Y,ze=Y;ye=ye*.8,ze=ze*.9+.04;let $e=n1=>{let fa=(n1+se)%6;return 255*(ze-ze*ye*Z(0,ve(fa,4-fa,1)))};return[$e(5),$e(3),$e(1)]}let ie=l=>l<0?null:r[l]||"#000",O={err(l){w1=l,console.error(l)},rect(l,u,g,E,v){b.fillStyle=ie(v),b.fillRect(l,u,g,E)},line(l,u,g,E,v,R){b.strokeStyle=ie(R),b.lineWidth=Z(v,me()),b.lineCap=v>2?"round":"square",b.beginPath(),b.moveTo(l+.5,u+.5),b.lineTo(g+.5,E+.5),b.stroke()},poly(l,u,g,E){b.beginPath();for(let v=0;v<u;v++)b[v?"lineTo":"moveTo"](l[v*2]+.5,l[v*2+1]+.5);b.closePath(),g>=0&&(b.fillStyle=ie(g),b.fill()),E>=0&&(b.strokeStyle=ie(E),b.lineWidth=me(),b.lineJoin="round",b.stroke())},circ(l,u,g,E,v){b.beginPath(),b.arc(l+.5,u+.5,g,0,7),E>=0&&(b.fillStyle=ie(E),b.fill()),v>=0&&(b.strokeStyle=ie(v),b.lineWidth=me(),b.stroke())},text(l,u,g,E,v,R,j){b.font=`600 ${E}px Rubik,sans-serif`,b.fillStyle=ie(R),b.textAlign=["left","center","right"][v&3],b.textBaseline=v&256?"middle":"alphabetic",b.fillText(j,l,u+(v&256?E*.05:0))},clip(l,u,g,E){b.save(),b.beginPath(),b.rect(l,u,g,E),b.clip()},unclip(){b.restore()},bnew(l,u){let g=document.createElement("canvas");return g.width=Z(1,l),g.height=Z(1,u),C[W]=g,W++},bfree(l){delete C[l]},bsave(l,u,g){let E=C[l],v=E.getContext("2d");v.clearRect(0,0,E.width,E.height),v.drawImage(c,-u,-g)},bload(l,u,g){b.drawImage(C[l],u,g)},status(l){L=l}},Ze=Sa(e.engine,O,()=>({x:b,k:h.k,t:Ue(),C:ie})),me=()=>Z(1,h.k*1.2|0),Ue=()=>f?f._g_tile():32,K=(l,u,g)=>{A1=0,f._g_key(p1(l),p1(u),g)},J=(l,u,g=[],E=[])=>d(l,u,g,E);function Ke(){if(!t||!V)return;let l=t.w,u=t.h,g=u>l,E=u<480,v=t.dpr,R=l1("#tray").offsetHeight||60,j=E?window.GSPass&&!GSPass.own?50:14:g?122:78,Y=E?14:R+26,ce=E?N1():16,Me=Z(80,l-(E?ce+16+70:32)),se=Z(80,u-j-Y),ye=E?11:20,ze=f._g_size(p1((Me-ye*2)*v),p1((se-ye*2)*v)),$e=g1(ze/1e4),n1=ze%1e4;c.width=$e,c.height=n1,b=c.getContext("2d"),h={w:$e/v,h:n1/v,k:v,pad:ye},h.x=(E?ce:16)+(Me-h.w)/2,h.y=j+(se-h.h)/2,O1(),b.fillStyle=r[0],b.fillRect(0,0,$e,n1),f._g_draw(),Le=""}let N1=()=>e.pad?190:112;function O1(){let l=f._malloc(2400),u=f._g_colours(l),g=new Float32Array(f.HEAPF32.buffer,l,u*3);r=[];for(let E=0;E<u;E++){let v=(k1[e.engine]?.tint?.[E]?le(k1[e.engine].tint[E]):i1(g[E*3],g[E*3+1],g[E*3+2])).map(p1);r.push(`rgb(${v})`)}f._free(l)}function Ne(l){if(J("g_open","number",["string"],[e.engine]),f._g_presets(),l.startsWith("SAVE")){let u=J("g_load","string",["string"],[l]);if(u)throw new Error(u)}else{let u=J("g_id","string",["string"],[l]);if(u)throw new Error(u);f._g_new()}V=l,r1(),Ke()}function r1(){L="",x=0,z=!1,Se=1,ue=0,Be=1,B=0,ae=!1,y=Fe=null,$=null,Ce=0,A1=0,D="";let l=/(\d+)(?:x(\d+))?/.exec(V.startsWith("SAVE")?"0":V);ne=0,Pe=e.pad==="digits"?e.slug==="filling"?9:e.slug==="solo"&&l[2]?+l[1]*+l[2]:+l[1]:0,P=!1,Ee()}function T1(l){if(J("g_open","number",["string"],[e.engine]),f._g_presets(),typeof l=="number")J("g_preset","string",["number","number"],[l,1]);else{let u=J("g_id","string",["string"],[l]);if(u)throw new Error(u)}return f._g_new(),J("g_gameid","string")}let y1=()=>t.level>=0?`${e.ch[t.level/4|0]} ${t.level%4+1}`:N==="day"?"Today\u2019s puzzle":e.ch[ee];function Ae(){x=1,t.shake(.15);let l=t.level<0&&N==="day";if(l){let g=I1(),E=t.meta;E.day!==g&&(E.streak=E.day===g-1?(E.streak||0)+1:1,E.day=g)}t.meta.n=(t.meta.n||0)+1;let u=1+Se+(ue<=3?1:0);t.end({win:!0,stars:u,got:[1,Se,ue<=3?1:0],names:["Solved","In one sitting","3 undos or fewer"],title:e.won||"Solved",text:`${l?`${t.meta.streak} day${t.meta.streak>1?"s":""} in a row. `:""}${z1(B)} on the clock${ue?`, ${ue} undo${ue>1?"s":""}`:""}.`,sit:Se,un:ue,time:B,lv:t.level,wait:1300}),t.level<0&&(delete t.meta.stars[-1],t.saveMeta()),P=!0}let z1=l=>`${g1(l/60)}:${String(g1(l%60)).padStart(2,"0")}`;function x1(){t.cardOpen()||x||(x=2,t.sfx("boom"),t.shake(.5),t.card({title:e.lost?.[0]||"Out of moves",html:`<p class="big">${q(e.lost?.[1]||"Take one back, or start this one again.")}</p>`,buttons:[["Take it back",()=>{x=0,Ve()},"go"],["Start over",()=>{x=0,G()}]]}))}function Ve(){f._g_undo()&&(ue++,K(0,0,117),Oe(),t.sfx("drop",.9))}function v1(){f._g_redo()&&(K(0,0,114),Oe(),t.sfx("pick"))}function G(){t.level<0,f._g_restart(),Be=0,Oe()}function Oe(){x===2&&(x=0),X()}function D1(){t.card({title:"See the answer?",html:'<p class="big">You\u2019ll see how it goes. This puzzle won\u2019t earn stars, and a new go starts it from the beginning.</p>',buttons:[["Keep trying",null,"go"],["Show me",()=>{F1()}]]})}let b1=()=>{e.engine==="Mines"&&!f._g_undo()&&Te(c.width/2,c.height/2,De)};function F1(){b1(),z=!0;let l=J("g_solve","string");if(l){t.say(q(l)),z=!1;return}x=3,setTimeout(()=>{x===3&&V&&t.end({win:!1,stars:0,names:["Solved","In one sitting","3 undos or fewer"],title:"That\u2019s how it goes",text:"Have another go while it\u2019s fresh.",wait:3200}),P=!0},60)}let P1={undo:"M9 5 4 10l5 5M4 10h9a6 6 0 0 1 0 12h-3",redo:"M15 5l5 5-5 5M20 10h-9a6 6 0 0 0 0 12h3",eye:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z"},C1=l=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${l}"/></svg>`;function Ee(){let l=l1("#tray"),u="";if(e.pad){let g=e.pad==="digits"?Array.from({length:Pe},(E,v)=>String(v+1)):[...e.pad];u+=`<div class="np n${g.length}">${g.map(E=>`<button class="pk" data-k="${E}">${e.names?.[E]||E}</button>`).join("")}<button class="pk er" data-k="x" aria-label="Rub out">\xD7</button></div>`}u+=`<div class="tr">${e.mark?`<button class="tk mk" data-t="mark" aria-pressed="false">${q(e.mark)}</button>`:""}<button class="tk" data-t="undo" aria-label="Undo">${C1(P1.undo)}</button><button class="tk" data-t="redo" aria-label="Redo">${C1(P1.redo)}</button><button class="tk" data-t="eye" aria-label="Show the answer">${C1(P1.eye)}</button></div>`,l.innerHTML=u,l.className="pz"+(e.pad?" wide":""),X()}function X(){let l=g=>l1(`#tray [data-t=${g}]`);if(!l("undo"))return;l("undo").disabled=!f._g_undo(),l("redo").disabled=!f._g_redo();let u=l("mark");u&&(u.classList.toggle("on",ae),u.setAttribute("aria-pressed",ae))}Qe();function Qe(){document.addEventListener("click",l=>{let u=l.target.closest?.("#tray button");!u||c1()!=="play"||(u.blur(),u.dataset.k?e1(u.dataset.k):u.dataset.t==="undo"?Ve():u.dataset.t==="redo"?v1():u.dataset.t==="eye"?D1():(ae=!ae,t.sfx("tap"),X(),e.pad&&Fe&&Te(Fe[0],Fe[1],ae?m1:De)))}),addEventListener("keydown",l=>{c1()!=="play"||t.cardOpen()||l.ctrlKey||l.metaKey||l.altKey||(e.pad&&(/^[1-9]$/.test(l.key)||l.key.length===1&&e.pad!=="digits"&&e.pad.includes(l.key.toUpperCase()))?e1(l.key.toUpperCase()):(l.key==="Backspace"||l.key==="Delete")&&(l.preventDefault(),e.pad?e1("x"):Ve()))})}let c1=()=>window.game?.mode;function e1(l){let u=l==="x"?8:(e.pad==="digits"?l:l.toLowerCase()).charCodeAt(0),g=he();K(0,0,u),g!==he()&&(t.sfx("drop",1.1),ae&&Fe&&Te(Fe[0],Fe[1],m1)),X()}let he=()=>J("g_save","string");function Te(l,u,g){K(l,u,g),K(l,u,g+6),X()}let oe={get n(){let l=/PARAMS *:\d+:(\d+)x(\d+)/.exec(he());return{w:+l[1],h:+l[2]}},go(l){let u=oe.n;l.n=u,l.T=(c.width-10)/(u.w+2),l.c=oe.at(l,l.a,l.b),l.way=[l.c],l.laid=[],l.any=0},at:(l,u,g)=>[Z(0,ve(l.n.w-1,g1((u-5)/l.T)-1)),Z(0,ve(l.n.h-1,g1((g-5)/l.T)-1))],mid:(l,u,g)=>[((u[0]+g[0])/2+1.5)*l.T+5,((u[1]+g[1])/2+1.5)*l.T+5],has(l,u){let g=J("g_text","string").split(`
`);return l[1]===u[1]?g[2+2*l[1]]?.[3+2*ve(l[0],u[0])]==="-":g[3+2*ve(l[1],u[1])]?.[2+2*l[0]]==="|"},set(l,u,g,E){let[v,R]=oe.mid(l,u,g);for(let j=0;j<2&&oe.has(u,g)!==E;j++)Te(v,R,De);return oe.has(u,g)===E},to(l,u,g){let[E,v]=l.c,R=(E+1.5)*l.T+5,j=(v+1.5)*l.T+5,Y=u-R,ce=g-j,Me=l.T*.62;if(Z(d1(Y),d1(ce))<Me)return!1;let se=d1(Y)>=d1(ce)?[E+Math.sign(Y),v]:[E,v+Math.sign(ce)];if(se[0]<0||se[1]<0||se[0]>=l.n.w||se[1]>=l.n.h)return!1;let ye=l.way,ze=ye[ye.length-2];if(ze&&ze[0]===se[0]&&ze[1]===se[1])l.laid.pop()&&oe.set(l,l.c,se,!1),ye.pop(),t.sfx("drop",.9);else{let $e=oe.has(l.c,se);$e||oe.set(l,l.c,se,!0),l.laid.push(!$e),ye.push(se),t.sfx("tap",1+ve(8,ye.length)*.05)}return l.any=1,l.c=se,!0},tap(l){let u=l.c,g=null;for(let[E,v]of[[1,0],[-1,0],[0,1],[0,-1]]){let R=[u[0]+E,u[1]+v];if(R[0]<0||R[1]<0||R[0]>=l.n.w||R[1]>=l.n.h||!oe.has(u,R))continue;let[j,Y]=oe.mid(l,u,R),ce=Math.hypot(j-l.a,Y-l.b);(!g||ce<g.d)&&(g={q:R,d:ce})}return g?oe.set(l,u,g.q,!1):!1}},L1=l=>[(l.x-h.x)*h.k,(l.y-h.y)*h.k];function ge(l,u){if(x||t.cardOpen())return;let[g,E]=L1(u);if(l!=="hover")if(l==="down"){if($=null,g<-20*h.k||E<-20*h.k||g>c.width+20*h.k||E>c.height+20*h.k){y=null;return}Fe=[g,E];let R=u.b===2!==ae&&!!e.mark;y={a:g,b:E,x:g,y:E,k:R?m1:De,sent:!1,t:0},e.engine==="Tracks"&&!R?(y.rl=1,oe.go(y),t.input.touch||(y.t=-1e9)):t.input.touch&&e.mark&&!R||(K(g,E,y.k),y.sent=!0)}else if(y)if(y.rl&&y.k===De&&(l==="move"||y.sent)){if(y.x=g,y.y=E,!y.sent&&Z(d1(g-y.a),d1(E-y.b))>9*h.k&&(y.sent=!0),y.sent)for(let v=0;v<40&&oe.to(y,g,E);v++);l!=="move"&&(y=null,X())}else l==="move"?(y.x=g,y.y=E,!y.sent&&Z(d1(g-y.a),d1(E-y.b))>9*h.k&&(K(y.a,y.b,y.k),y.sent=!0),y.sent&&K(g,E,y.k+3)):y.rl&&!y.sent&&oe.tap(y)?(y=null,t.sfx("drop",1),X()):(y.sent||K(y.a,y.b,y.k),K(l==="cancel"?y.a:g,l==="cancel"?y.b:E,y.k+6),y=null,t.sfx("tap",1.2),X());else return}function H1(l){B+=l,A1+=l,y&&!y.sent&&(y.t+=l)>.42&&(y.k=m1,y.sent=!0,K(y.a,y.b,m1),navigator.vibrate?.(12),t.sfx("pick")),t1(l),f._g_tick(l);{let g=f._g_timer();p&&!g&&!y&&e.engine!=="Mines"&&f._g_draw(),p=g}let u=f._g_state();x===2&&!t.cardOpen()&&(x=0),!x&&!z&&(u===1&&!y?Ae():(u===-1||/DEAD!/.test(L))&&!y&&B>.1&&x1()),(B*4|0)!==((B-l)*4|0)&&(t.hud(`<div class="chip">${y1()}</div>${L&&e.status?.(L)?`<div class="chip s">${q(e.status(L))}</div>`:`<div class="chip s">${z1(B)}</div>`}`),X())}let a1={};function t1(l){let u=t.input;for(let[g,E]of[["up",0],["down",1],["left",2],["right",3]]){let v=u.hit(g);if(u.held[g]?(a1[g]=(a1[g]||0)+l,a1[g]>.38&&(v=!0,a1[g]-=.09)):a1[g]=0,e.hand){if(u.held[g]){$=$||{x:c.width/2,y:c.height/2,on:!1};let R=l*c.width*.42;$.x=Z(0,ve(c.width,$.x+(E===3?R:E===2?-R:0))),$.y=Z(0,ve(c.height,$.y+(E===1?R:E===0?-R:0))),$.on&&K($.x,$.y,De+3)}}else v&&K(0,0,Aa+E)}if(u.pad&&e.pad){let g=l1("#tray .np")?.children.length||1;u.hit("rb")&&(ne=(ne+1)%g,i()),u.hit("lb")&&(ne=(ne+g-1)%g,i()),u.hit("a")&&e1(l1("#tray .np").children[ne].dataset.k),u.hit("b")&&K(0,0,na)}else e.hand?($&&(u.held.a&&!$.on&&($.on=!0,K($.x,$.y,De)),!u.held.a&&$.on&&($.on=!1,K($.x,$.y,De+6),X())),u.hit("a"),u.hit("b")):(u.hit("a")&&(K(0,0,na),t.sfx("tap"),X()),u.hit("b")&&(K(0,0,Ea),X()));u.hit("c")&&Ve(),u.hit("d")&&v1()}let i=()=>[...l1("#tray .np").children].forEach((l,u)=>l.classList.toggle("on",u===ne)),S={},p=0,m=0,A=0,M=null,k=0;function w(l){let u=t.w,g=t.h,E=t.dpr;m=A=0,k?m=u*k-h.x-h.w/2:l&&(u>g?m=Z(0,u*(g<480?.72:.69)-h.x-h.w/2):A=Z(64,g*.2-h.h/2)-h.y);let v=[u,g,E,h.x,h.w,m,A,V].join();if(Le===v)return;Le=v,je=document.createElement("canvas"),je.width=u*E,je.height=g*E;let R=je.getContext("2d");R.setTransform(E,0,0,E,0,0),a.paint(R,u,g);let j=R.createRadialGradient(u/2,g/2,Math.min(u,g)*.42,u/2,g/2,Math.max(u,g)*.72);j.addColorStop(0,"rgba(4,4,30,0)"),j.addColorStop(1,"rgba(4,4,30,.4)"),R.fillStyle=j,R.fillRect(0,0,u,g);let Y=h.pad,ce={x:h.x+m-Y,y:h.y+A-Y,w:h.w+Y*2,h:h.h+Y*2};M=document.createElement("canvas"),M.width=je.width,M.height=je.height;let Me=M.getContext("2d");Me.setTransform(E,0,0,E,0,0),ra(Me,ce.x,ce.y,ce.w,ce.h,g<480?9:14,{a:r[0],b:r[0]})}function I(l,u,g){if(!V){l.fillStyle="#241a22",l.fillRect(0,0,t.w,t.h);return}if(g.mode==="end"&&f._g_tick(ve(.05,u)),w(g.mode==="menu"),l.drawImage(je,0,0,t.w,t.h),o||(s+=u),l.save(),a.live(l,t.w,t.h,s),l.restore(),l.drawImage(M,0,0,t.w,t.h),l.drawImage(c,h.x+m,h.y+A,h.w,h.h),$&&e.hand){let E=h.x+$.x/h.k,v=h.y+$.y/h.k;l.lineWidth=6,l.strokeStyle="#1d1219",l.beginPath(),l.arc(E,v,$.on?11:16,0,7),l.stroke(),l.lineWidth=3,l.strokeStyle="#ffd23f",l.stroke()}y&&!y.sent&&y.t>.12&&(l.strokeStyle="#ffd23f",l.lineWidth=5,l.beginPath(),l.arc(h.x+y.a/h.k,h.y+y.b/h.k,34,-ta/2,-ta/2+ta*2*y.t/.42),l.stroke())}let D="",H=[],fe=()=>{b1();let l=he();J("g_solve","string"),D=J("g_text","string")||"?",he()!==l&&K(0,0,117),f._g_tick(1);let u=Ue(),g=u*3/2|0;H=[],D.replace(/\n+$/,"").split(`
`).forEach((E,v)=>[...E].forEach((R,j)=>{R!=="*"&&H.push([g+j*u+u/2,g+v*u+u/2])}))},pe=()=>{for(let l=0;l<12&&H.length;l++){let[u,g]=H.pop();if(f._g_state()===0){let E=he();Te(u,g,De),E===he()&&J("g_text","string").includes("*")&&(Te(u,g,m1),Te(u,g,De))}}H.length||(D="")};function W1(l){if(x===2){x=0,Ve();return}if(x)return;Ce++;let u=re(l.seed*977+Ce);if(Ce<60+(1-l.s)*900){if(Ce%22===0){let g={x:h.x+u()*h.w,y:h.y+u()*h.h,b:0};ge("down",g),u()<.5&&ge("move",{x:h.x+u()*h.w,y:h.y+u()*h.h,b:0}),ge("up",g),e.pad&&u()<.6&&e1(l1("#tray .np").children[u()*Pe|0].dataset.k)}return}if(!(Ce%6)){if(e.engine==="Mines"&&Ce<2600){D===""?fe():pe();return}if(e.finish){e.finish({E:f,g:J,key:K,bd:c,B:h,pointer:ge,SEL:na,CU:Aa,bot:Ce,click:Te});return}if(!z){b1(),z=!0;let g=J("g_solve","string");g&&console.error("solve: "+g),f._g_tick(1),z=!1}}}let va=e.lv.flatMap((l,u)=>l.map(()=>({chapter:e.ch[u]}))),de=(l,u)=>()=>[h.x+l*h.w,h.y+u*h.h],Je=l=>{if(l.t<(l.ck||0))return!1;l.ck=l.t+.25;let u=he();return l.i0!==l.i?(l.i0=l.i,l.v0=u,!1):u!==l.v0},B1=()=>t.input.touch,Pa={"branch-line":[{say:()=>B1()?"Start at A and drag. The track follows your finger.":"Start at A and drag. The track follows the mouse.",after:.8,at:de(.195,.195),to:de(.558,.195),done:Je},{say:"The number\u2019s how many squares in that row get track. This one wants 4.",after:.6,at:de(.923,.195),done:l=>l.t>6.5},{say:"Now find your way down to B. Went wrong? Drag back over it, or tap a rail to lift it.",done:l=>l.t>7}],"camp-rules":[{say:"Every tree gets one tent, right beside it. Tap here to pitch one.",after:.8,at:de(.121,.119),done:Je},{say:"The number\u2019s how many tents are in that row. 0 means none at all, so you can rule those out.",after:.6,at:de(.919,.244),done:l=>l.t>7},{say:()=>B1()?"Two tents never touch, not even at the corners. Hold a square to mark it as just grass.":"Two tents never touch, not even at the corners. Right click a square to mark it as just grass.",done:l=>l.t>7}],"island-hopper":[{say:"Drag from this island to that one, and you\u2019ve built a bridge.",after:.8,at:de(.328,.495),to:de(.8,.495),done:Je},{say:"It says 2, so it wants another. Do that again.",after:.8,at:de(.328,.495),to:de(.8,.495),done:Je},{say:"Give every island as many bridges as its number. They can\u2019t cross, and it all has to join up.",done:l=>l.t>7}],"knot-again":[{say:"Drag a dot, and its lines come with it.",after:.8,at:de(.5,.073),to:de(.2,.5),done:l=>l.t>.6&&!y&&Je(l)},{say:"Keep going till no two lines cross. Start with the dots that have the most lines.",done:l=>l.t>7}],"mind-your-step":[{say:"Tap anywhere to start digging. The first one\u2019s always safe.",after:.8,at:de(.5,.5),done:Je},{say:"A number says how many mines are touching that square.",done:l=>l.t>6.5},{say:()=>B1()?"Sure there\u2019s one hiding somewhere? Hold that square to put a flag on it.":"Sure there\u2019s one hiding somewhere? Right click it to put a flag on.",done:l=>l.t>7}],"paint-spill":[{say:"Your patch starts in this corner. Tap a colour that\u2019s touching it.",after:1.2,at:de(.586,.119),done:Je},{say:"See? Your patch turned that colour, and the ones it touched joined in. Fill the whole floor before you run out of moves.",done:l=>l.t>8}],"slippery-business":[{say:"You\u2019re the ball. Tap just above it to push it that way.",after:.8,at:de(.558,.307),done:Je},{say:"You slide till a wall or a ring stops you. Get every gem, and don\u2019t slide into a mine.",done:l=>l.t>8}],turntable:[{say:"Tap where four tiles meet, and they all turn together.",after:.8,at:de(.373,.37),done:Je},{say:"Get all the 1s along the top, then the 2s, then the 3s.",done:l=>l.t>7}]},U1=l=>()=>`#tray [data-t=${l}]`,oa=l=>()=>l1(`#tray [data-t=${l}]`)?.disabled===!1,Ca={"branch-line":[[8,"Bigger maps",["Start with the rows and columns that are nearly full. If a number\u2019s the same as the squares left, fill them all.","When a row has all its track, nothing else goes in it. Mark the rest as no track."]]],"camp-rules":[[8,"Working it out",["Mark the squares round every tent as just grass, because no other tent can touch it.","A row that\u2019s got all its tents? Everything left in it is grass."]]],"island-hopper":[[4,"Working it out",["Start with islands that haven\u2019t got a choice. A 4 in a corner needs two bridges each way.","Done with one? Tap it and it locks, so you can see what\u2019s left."]]],"knot-again":[[4,"Bigger knots",["Pull the corners out into a big ring first. Then sort out the middle.","A dot with only two lines can go nearly anywhere, so leave those till last."]]],"mind-your-step":[[4,"Clearing faster",["When a number has all its flags down, tap it. Everything else round it gets dug for you.","A 1 on a corner with one square left to dig? That\u2019s your mine. Flag it."]]],"paint-spill":[[4,"Bigger floors",["Look two moves ahead. Which colour gets you to the most new squares?","Go for the far corner first, and tidy up behind you after."]]],"slippery-business":[[4,"Bigger ice",["Corners count too, so you\u2019ve got eight ways to go. Tap beside the ball, on the slant.","A ring stops you dead. Use them to turn where there\u2019s no wall."]]],turntable:[[4,"Numbers in order",["Now it\u2019s 1, 2, 3 along the top, then 4, 5, 6. Do the top row first.","Once a row\u2019s right, turn only the blocks under it."]],[12,"Arrows",["See the arrows? The number has to be in the right place and the right way up.","Turn the same block four times and it\u2019s back where it started, so you can always undo a turn by hand."]],[16,"Big turns",["These blocks are three by three. Tap the middle of one, and nine tiles turn at once.","The middle tile of a block never moves. Use that."]]]},Ma=[{l:1,name:"Undo, and changing your mind",steps:()=>[{say:e.slug==="knot-again"?"Move any dot. It doesn\u2019t matter if it\u2019s wrong.":"Have a go at anything. It doesn\u2019t matter if it\u2019s wrong.",after:.8,...e.slug==="knot-again"?{at:de(.5,.073),to:de(.36,.4)}:{},done:l=>oa("undo")()&&l.t>.6&&!y},{say:"Changed your mind? This takes it back.",at:U1("undo"),done:l=>{let u=f._g_undo();return l.u0??=u,l.u1||!u||ue>(l.n0??=ue)}},{say:"And this puts it on again.",at:U1("redo"),done:l=>l.t>5||!oa("redo")()&&l.t>.8},...e.mark?[{say:()=>`This changes what a tap does, to \u201C${e.mark}\u201D. Press it, and press it again to go back.`,at:U1("mark"),done:l=>{let u=ae;return l.m0??=u,u!==l.m0&&(l.mm=1),l.t>9||l.mm&&u===l.m0}}]:[],{say:"This one shows you the answer. You won\u2019t get stars for that go, so keep it for when you\u2019re really stuck.",at:U1("eye"),done:l=>l.t>6.5}]},...(Ca[e.slug]||[]).map(([l,u,g])=>({l,name:u,steps:()=>g.map((E,v)=>({say:E,done:R=>R.t>4+E.length*.03&&(v>0||f._g_undo()>0||R.t>14)}))}))];t=new la({slug:e.slug,name:e.name,hook:e.hook,learn:Ma,guide:(l,u)=>l!==0||!u&&(t.meta.stars?.[0]||0)>0?null:Pa[e.slug]||null,material:"gloss",vars:{t1:n.hue[0],t2:n.hue[1],go1:n.hue[0],go2:n.hue[1]},what:"a puzzle game",how:[...e.how,...e.mark?[`On a touch screen, hold your finger on a square for \u201C${e.mark}\u201D.`]:[],"Three stars: solve it, in one sitting, with 3 undos or fewer. The clock is only there for you."],controls:[[e.act||"Play","Left click or drag","Tap or drag","A"],...e.mark?[[e.mark,"Right click","Hold, or the button","B"]]:[],["Move around","Arrow keys","","D-pad"],...e.pad?[[e.pad==="digits"?"Numbers":"Choose",e.pad==="digits"?"1|9":[...e.pad].join("|"),"Buttons below","LB|RB"]]:[],["Undo, redo","U|Y","Buttons below","X|Y"],["Pause","Esc","Pause button","Start"]],keys:{" ":"b",u:"c",y:"d"},music:e.music??{beat:680},levels:va,spotName:l=>l<0?"your puzzle":null,step:H1,draw:I,pointer:ge,robot:W1,resize(){f&&Ke()},menu:[{name:"Today\u2019s puzzle",icon:"M4 6h16v14H4zM4 10h16M8 3v5M16 3v5",go(){N="day",P=!0,t.start(-1)}},{name:"New ones for ever",icon:"M4 4h7v7H4zM13 13h7v7h-7zM13 4h7v7h-7zM4 13h7v7H4z",go(){t.card({title:"How big?",buttons:[...e.ch.map((l,u)=>[l,()=>{N="rnd",ee=u,P=!0,setTimeout(()=>t.start(-1),0)},""]),["Not now",null,""]]})}}],challenges:[{t:"Solve 5 puzzles",if:(l,u)=>(u.n||0)>=5},{t:"Solve one without a single undo",if:l=>l.win&&l.un===0&&l.lv>=4},{t:`Finish every \u201C${e.ch[2]}\u201D level`,if:(l,u)=>[8,9,10,11].every(g=>u.stars[g])},{t:"Come back 3 days in a row for today\u2019s puzzle",if:(l,u)=>(u.streak||0)>=3},{t:"Three stars on all of the last chapter",if:(l,u)=>[20,21,22,23].every(g=>u.stars[g]===3)}],async init(l){await new Promise((u,g)=>{if(window.GSPuzzles)return u();let E=document.createElement("script");E.src="engine/puzzles.js",E.onload=u,E.onerror=()=>g(new Error("engine")),document.head.append(E)}),f=await window.GSPuzzles({H:Ze,locateFile:u=>"engine/"+u}),d=f.ccall,Ne(e.lv[0][0]),window.puz={get dbg(){return{over:x,used:z,mark:ae,mineMap:D.length,mq:H.length,hold:!!y,bot:Ce}},film(u){let g=e.engine==="Mines",E=g?.3:e.engine==="Flood"?.62:.42;if(!(u<1.1)){if(!S.on){if(S.on=u,g){fe();let v=[c.width/2,c.height/2];H.sort((R,j)=>Math.hypot(j[0]-v[0],j[1]-v[1])-Math.hypot(R[0]-v[0],R[1]-v[1]))}else J("g_solve","string");S.n=0}if(u-S.on>S.n*E)if(S.n++,g){let v=J("g_text","string").split(`
`),R=Ue(),j=R*3/2|0,Y;for(;(Y=H.pop())&&v[(Y[1]-j)/R|0]?.[(Y[0]-j)/R|0]!=="?";);Y&&(Te(Y[0],Y[1],De),t.sfx("tap"))}else K(0,0,Ea)}},shift(u){k=u},E:f,g:J,P:e,get B(){return h},get loaded(){return V},snap:he}},start(l){let u=!P&&V&&l<0;l>=0?Ne(e.lv[l/4|0][l%4]):N==="day"?Ne(e.day[I1()%e.day.length]):u?(f._g_restart(),r1(),Ke()):(T1(e.pre[ee]),Ne(he())),P=!1},state(){return x===1||x===3||!V?null:{v:he(),k:N,rp:ee,sit:0,un:ue,time:p1(B),id:V.startsWith("SAVE")?"0":V,m:ae?1:0}},load(l){if(typeof l.v!="string"||l.v.length<20||typeof l.id!="string"||!l.id||(J("g_open","number",["string"],[e.engine]),f._g_presets(),J("g_load","string",["string"],[l.v])))return!1;V=l.id,N=l.k==="rnd"?"rnd":"day",ee=ve(5,Z(0,l.rp|0)),r1(),Se=0,ue=Z(0,l.un|0),B=Z(0,+l.time||0),ae=!!l.m&&!!e.mark,Ke(),X()},status:()=>t.level<0?N==="day"?"You\u2019re in the middle of today\u2019s puzzle.":"You\u2019re in the middle of one.":`You\u2019re on ${y1()}.`,nice:()=>!y&&A1>1,demo(){P=!0}});let ka=t.pause;return t.pause=()=>{window.game?.mode==="play"&&(Se=0),ka()},t.boot(),t}var ya={lv:[[`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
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
`]};Ta({slug:"knot-again",engine:"Untangle",name:"Knot Again",hook:"Move the dots until no lines cross.",material:"chalk",ink:["#ffe27a","#24443c"],paper:"#fff3d6",pre:["6","9","13","18","24","30"],ch:["Shoelace","Headphones","Garden hose","Fishing net","Spaghetti","The box of cables"],how:["Drag a dot and its lines come with it.","Keep going until no two lines cross.","Start with the dots that have the most lines, and give them room."],act:"Move a dot",hand:1,won:"Not a knot left",...ya});
