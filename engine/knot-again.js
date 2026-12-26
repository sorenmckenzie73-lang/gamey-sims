var T=e=>document.querySelector(e),ue=(e,t,a)=>e<t?t:e>a?a:e,ye=(e,t,a)=>{let f=document.createElement(e);return t&&(f.className=t),a!=null&&(f.innerHTML=a),f},W=e=>String(e??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Q=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Ye='<svg viewBox="0 0 24 24" width="38" height="38"><path stroke-width="2" d="M12 1.800l3.100 6.600 7.100.9-5.200 5 1.300 7.200L12 18l-6.300 3.500L7 14.300l-5.200-5 7.100-.9z"/></svg>';function xe(e){let t=e.slug,a="gs-"+t+"-",f=window.GSPass,i=document.body,n=this,o={get(c,E){try{return JSON.parse(localStorage.getItem(a+c))??E}catch{return E}},set(c,E){try{return localStorage.setItem(a+c,JSON.stringify(E)),!0}catch{return!1}}},d=c=>{let E=7;for(let p=0;p<c.length;p++)E=Math.imul(E,31)+c.charCodeAt(p)|0;return E},l=c=>{try{return c&&typeof c.t=="string"&&d(c.t)===c.c&&Number.isFinite(c.at)&&JSON.parse(c.t)!==void 0}catch{return!1}};n.save={get(c,E){let p=[0,1].map(h=>o.get(c+h,null)).filter(l).sort((h,m)=>m.at-h.at);return p.length?JSON.parse(p[0].t)??E:E},put(c,E){let p=JSON.stringify(E),h=[0,1].map(R=>{let k=o.get(c+R,null);return l(k)?k.at:0}),m=h[0]>h[1]?1:0;return o.set(c+m,{at:Math.max(...h)+1,c:d(p),t:p})}};let r=c=>c&&typeof c=="object"&&!Array.isArray(c)?c:{},b=n.meta={stars:{},done:{},sound:1,music:1,shake:1,...e.meta||{},...r(n.save.get("meta",null))};b.stars=r(b.stars),b.done=r(b.done),n.saveMeta=()=>n.save.put("meta",b);let S=e.material||"wood",v=matchMedia("(pointer: coarse)").matches,$='<button class="x" data-a="cx" aria-label="Close">\xD7</button>',M=e.levels,O=e.challenges||[];document.title=e.name+(f?" | Gamey Sims":""),i.classList.add("gm"),i.dataset.mat=S;for(let c in e.vars||{})i.style.setProperty("--"+c,e.vars[c]);v&&i.classList.add("touch");let Y=(e.menu||[]).map((c,E)=>`<button class="lnk" data-a="own${E}"${c.icon?` style='--i:url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${c.icon}"/></svg>`)}")'`:""}>${W(c.name)}</button>`).join("");i.insertAdjacentHTML("afterbegin",`<main id="stage"><canvas id="c" aria-label="${W(e.name)}, ${W(e.what||"a game")}" tabindex="-1"></canvas>
<section id="menu" hidden><div class="mbox">${f?'<a class="brand" href="./"><img src="img/logo.svg" alt="" width="34" height="34">Gamey Sims</a>':""}<h1 style="color:${e.ink?.[0]||"#ffd23f"};--ol:${e.ink?.[1]||"#221420"}">${W(e.name)}</h1><p class="big">${W(e.hook||"")}</p><div class="go2"><button class="btn go" id="cont" data-a="cont" hidden>Carry on</button><button class="btn go start" id="gob" data-a="go">Play</button></div><p class="sm" id="own"></p>
<span class="ln">${M?'<button class="lnk" id="lvb" data-a="levels">Levels</button>':""}${Y}${O.length?'<button class="lnk" id="chb" data-a="chal">Challenges</button>':""}<button class="lnk" data-a="how">How to play</button>${f?'<button class="lnk" id="key" data-a="key">I have a key</button>':""}</span></div></section>
<div id="hud" hidden><div class="hl" id="hl"></div><div class="tl"><button data-a="sound" id="snd" aria-label="Sound on or off"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l6 5V4L8 9z"/><path class="w" d="M17 8.500a5 5 0 0 1 0 7"/></svg></button><button data-a="pause" aria-label="Pause"><svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg></button></div><div id="pads"></div><div id="tray"></div></div>
<div id="say" aria-live="polite" hidden></div><div id="coach" role="status" hidden></div>
<section id="levels" class="pop wide" hidden>${$}<h2>${W(e.levelsName||"Levels")}</h2><div id="kl"></div></section><section id="chal" class="pop" hidden>${$}<h2>Challenges</h2><ul id="cul"></ul></section><section id="card" class="pop" hidden><div id="cardb"></div></section>
<section id="pause" class="pop" hidden><h2>Paused</h2><p>Your game is saved.</p><div class="col"><button class="btn go" data-a="resume">Keep playing</button><button class="btn" data-a="restart">Start over</button><button class="btn" data-a="how">How to play</button><button class="btn" data-a="menu">Save and leave</button></div><div id="ctl"><label class="ck"><input type="checkbox" id="oshake"> Screen shake</label><label class="ck"><input type="checkbox" id="omusic"> Music</label></div></section>
<section id="how" class="pop wide" hidden aria-label="How to play"><h2>How to play</h2><div id="howb"></div><button class="btn go" id="howgo" data-a="howgo">Play</button></section>
<section id="end" class="pop" hidden><h2 id="endh"></h2><p class="big" id="endp"></p><ul class="stars" id="stars"></ul><div id="hlp" hidden></div><div class="col"><button class="btn go" id="nxt" data-a="next">Next</button><button class="btn" id="ag" data-a="again">Try again</button><button class="btn" data-a="menu">Menu</button></div></section>
<section id="broke" class="pop" hidden><h2>Something slipped</h2><p>Your game is saved. One tap and you\u2019re back.</p><button class="btn go" data-a="reload">Start it again</button></section></main>`);let I=null,D=null,t1=0,f1=()=>{if(!I)try{I=new(window.AudioContext||window.webkitAudioContext),D=I.createGain(),D.gain.value=b.sound?.8:0,D.connect(I.destination)}catch{}I?.state==="suspended"&&I.resume().catch(()=>{})},G=(c,E=.12,p="triangle",h=.12,m,R=0)=>{if(!I||!b.sound)return;let k=I.currentTime+R,L=I.createOscillator(),_=I.createGain();L.type=p,L.frequency.setValueAtTime(c,k),m&&L.frequency.exponentialRampToValueAtTime(m,k+E),_.gain.setValueAtTime(1e-4,k),_.gain.exponentialRampToValueAtTime(h,k+.008),_.gain.exponentialRampToValueAtTime(1e-4,k+E),L.connect(_).connect(D),L.start(k),L.stop(k+E+.02)},O1=(c=.2,E=1200,p=.2,h=.7,m)=>{if(!I||!b.sound)return;let R=I.sampleRate*c|0,k=I.createBuffer(1,R,I.sampleRate),L=k.getChannelData(0);for(let n1=0;n1<R;n1++)L[n1]=(Math.random()*2-1)*(1-n1/R)**2;let _=I.createBufferSource(),j=I.createBiquadFilter(),g1=I.createGain();_.buffer=k,j.type="bandpass",j.Q.value=h,j.frequency.setValueAtTime(E,I.currentTime),m&&j.frequency.exponentialRampToValueAtTime(m,I.currentTime+c),g1.gain.value=p,_.connect(j).connect(g1).connect(D),_.start()},l1={tap:c=>{G(520*c,.05,"triangle",.1),O1(.03,2600,.12)},pick:c=>G(400*c,.08,"triangle",.1,560*c),drop:c=>{G(300*c,.09,"triangle",.12,190*c),O1(.05,900,.2)},good:c=>[0,4,7].forEach((E,p)=>G(523*c*2**(E/12),.22,"triangle",.11,0,p*.06)),bad:c=>{G(220*c,.18,"sawtooth",.05,140*c)},coin:c=>{G(988*c,.07,"square",.04),G(1319*c,.25,"square",.04,0,.07)},win:c=>[0,4,7,12,16].forEach((E,p)=>G(523*c*2**(E/12),.4,"triangle",.12,0,p*.09)),lose:c=>[7,3,0].forEach((E,p)=>G(294*c*2**(E/12),.35,"triangle",.1,0,p*.14)),whoosh:c=>O1(.25,500*c,.25,.8,2400*c),boom:c=>{O1(.7,240*c,.9,.5,60),G(110*c,.5,"sine",.35,38)},hit:c=>{O1(.09,1400*c,.4),G(170*c,.12,"sine",.25,70)},jump:c=>G(330*c,.16,"triangle",.12,660*c),ding:c=>G(1175*c,.5,"sine",.12)};n.sfx=(c,E=1)=>{try{l1[c]?.(E*(1+(Math.random()-.5)*.05))}catch{}},n.tone=G;let i1=c=>{if(!b.music||!e.music||N!=="play"||!I||c<t1)return;let E=e.music===!0?{}:e.music,p=E.beat||460,h=E.scale||[0,2,4,7,9,12],m=(E.roots||[220,174.6,196,164.8])[Math.floor(c/p/8)%4],R=Math.floor(c/p);t1=(R+1)*p,Math.random()<.6&&G(m*2**(h[Math.random()*h.length|0]/12),.8,E.wave||"triangle",.028),R%4===0&&G(m/2,1.4,"sine",.05)},y={},P=n.input={x:0,y:0,p:{x:0,y:0,down:!1,id:null},held:{},hits:{},hit(c){let E=P.hits[c]||0;return P.hits[c]=0,E>0},touch:v,pad:!1},z={ArrowLeft:"left",a:"left",ArrowRight:"right",d:"right",ArrowUp:"up",w:"up",ArrowDown:"down",s:"down"," ":"a",Enter:"a",...e.keys||{}},u1={0:"a",1:"b",2:"c",3:"d",4:"lb",5:"rb",12:"up",13:"down",14:"left",15:"right",...e.pad||{}},E1=(c,E)=>{c&&(E&&!P.held[c]&&(P.hits[c]=(P.hits[c]||0)+1),P.held[c]=E)};n.press=E1;let A1=c=>c.length===1?c.toLowerCase():c;addEventListener("keydown",c=>{if(/INPUT|TEXTAREA|SELECT/.test(c.target.tagName)||c.ctrlKey||c.metaKey||c.altKey)return;let E=A1(c.key);if(f1(),c.repeat){N==="play"&&z[E]&&c.preventDefault();return}if(E==="Escape"||E==="p"){N==="play"?n.pause():N==="pause"&&T("#how").hidden?p1("resume"):ve();return}if(E==="m"){p1("sound");return}N!=="play"||document.activeElement?.closest?.(".pop")&&!T("#card").hidden||z[E]&&(c.preventDefault(),y[E]=1,E1(z[E],!0))}),addEventListener("keyup",c=>{let E=A1(c.key);y[E]=0,z[E]&&!Object.keys(z).some(p=>z[p]===z[E]&&y[p])&&E1(z[E],!1)});let o1=()=>{for(let c in y)y[c]=0;for(let c in P.held)P.held[c]=!1;P.x=P.y=0,P.p.down&&(P.p.down=!1,e.pointer?.("up",P.p)),P.p.id=null};n.letGo=o1;let me={},z1=0;function M1(){let c;try{c=[...navigator.getGamepads()].find(h=>h&&h.connected&&h.buttons.length>9)}catch{}let E=0,p=0;if(c){let h=m=>Math.abs(m||0)<.18?0:m;E=h(c.axes[0]),p=h(c.axes[1]),P.rx=h(c.axes[2]),P.ry=h(c.axes[3]);for(let m=0;m<c.buttons.length;m++){let R=!!c.buttons[m]?.pressed;if(R!==!!me[m]){if(me[m]=R,P.pad=!0,N==="play"&&T("#card").hidden)m===9?R&&n.pause():E1(u1[m],R);else if(R){f1();let k=[...document.querySelectorAll(".pop:not([hidden]),#menu:not([hidden])")].pop(),L=k?[...k.querySelectorAll("button:not([hidden]):not(:disabled),a")].filter(j=>j.offsetParent):[],_=L.indexOf(document.activeElement);(m===12||m===14)&&L[(_-1+L.length)%L.length]?.focus(),(m===13||m===15)&&L[(_+1)%L.length]?.focus(),m===0&&(_<0?L[0]:L[_])?.click(),(m===1||m===9)&&(N==="pause"?p1("resume"):ve())}}}}P.x=ue((P.held.right?1:0)-(P.held.left?1:0)+E+(w1.x||0),-1,1),P.y=ue((P.held.down?1:0)-(P.held.up?1:0)+p+(w1.y||0),-1,1)}let Z=T("#c"),q1=c=>{let E=Z.getBoundingClientRect();P.p.x=(c.clientX-E.left)/E.width*n.w,P.p.y=(c.clientY-E.top)/E.height*n.h};Z.addEventListener("pointerdown",c=>{if(f1(),!(N!=="play"||P.p.down)){c.preventDefault(),q1(c),P.p.down=!0,P.p.id=c.pointerId,P.touch=c.pointerType==="touch",P.p.b=c.button;try{Z.setPointerCapture(c.pointerId)}catch{}e.pointer?.("down",P.p)}}),Z.addEventListener("pointermove",c=>{N!=="play"||P.p.down&&c.pointerId!==P.p.id||(q1(c),e.pointer?.(P.p.down?"move":"hover",P.p))});let J1=c=>{!P.p.down||c.pointerId!==P.p.id||(q1(c),P.p.down=!1,P.p.id=null,e.pointer?.(c.type==="pointerup"?"up":"cancel",P.p))};for(let c of["pointerup","pointercancel","lostpointercapture"])Z.addEventListener(c,J1);Z.addEventListener("wheel",c=>{N==="play"&&(c.preventDefault(),e.wheel?.(Math.sign(c.deltaY),c))},{passive:!1}),Z.addEventListener("contextmenu",c=>c.preventDefault());let w1={x:0,y:0};if(e.touch){let c=T("#pads");if(e.touch.stick){let p=ye("div","stick","<i></i>");c.append(p);let h=null,m=k=>{let L=p.getBoundingClientRect(),_=L.width*.36,j=(k.clientX-L.left-L.width/2)/_,g1=(k.clientY-L.top-L.height/2)/_,n1=Math.hypot(j,g1);n1>1&&(j/=n1,g1/=n1),w1.x=Math.abs(j)<.12?0:j,w1.y=Math.abs(g1)<.12?0:g1,p.firstChild.style.transform=`translate(${j*_}px,${g1*_}px)`},R=k=>{k.pointerId===h&&(h=null,w1.x=w1.y=0,p.firstChild.style.transform="")};p.onpointerdown=k=>{f1(),k.preventDefault(),h=k.pointerId;try{p.setPointerCapture(h)}catch{}m(k)},p.onpointermove=k=>{k.pointerId===h&&m(k)},p.onpointerup=p.onpointercancel=p.onlostpointercapture=R}let E=ye("div","tb");c.append(E);for(let[p,h]of e.touch.buttons||[]){let m=ye("button","",W(h));m.type="button",m.onpointerdown=R=>{f1(),R.preventDefault();try{m.setPointerCapture(R.pointerId)}catch{}E1(p,!0),m.classList.add("on")},m.onpointerup=m.onpointercancel=m.onlostpointercapture=()=>{E1(p,!1),m.classList.remove("on")},E.append(m)}addEventListener("pointerdown",p=>{p.pointerType==="touch"&&i.classList.add("touch")},!0)}let Z1=o.get("q",0);n.w=1,n.h=1;let D1=e.three?null:Z.getContext("2d");n.canvas=Z,n.ctx=D1,n.size=()=>{let c=T("#stage"),E=c.clientWidth,p=c.clientHeight;if(!E||!p)return;let h=Math.min(devicePixelRatio||1,2)*[1,.8,.62][ue(Z1|0,0,2)];n.w=E,n.h=p,n.dpr=h,D1&&(Z.width=Math.round(E*h),Z.height=Math.round(p*h)),e.resize?.(E,p,h)};let R1=window.kitDT||e.dt||1/60,N="menu",a1=0,S1=0,F1=0,Q1=0,ee=0,X=0,H=0,W1=0,U1=null;function he(c){requestAnimationFrame(he);let E=Math.min(.1,(c-a1)/1e3||0);a1=c;try{if(M1(),N==="play"&&T("#card").hidden){let h=E;if(!e.dt&&(window.GSFrame?.()||17)<15.6&&!(n.speed>1)){S1=0;let R=Math.min(.034,h*(n.speed??1));R>.002&&V1(R)}else{for(let k of[1,2])Math.abs(h-R1*k)<.0021&&(h=R1*k);S1=Math.min(S1+h*(n.speed??1),.12);let R=0;for(;S1>=R1-1e-6&&R++<8&&N==="play";)S1-=R1,V1()}i1(performance.now()),performance.now()-W1>5e3&&n.keep()}F1=Math.max(0,F1-E*2.4);let p=b.shake&&!matchMedia("(prefers-reduced-motion:reduce)").matches?F1*F1*14:0;D1&&D1.setTransform(n.dpr,0,0,n.dpr,Math.sin(c*.083)*p*n.dpr,Math.sin(c*.097)*p*n.dpr),(!window.kitSlow||!e.three||c-(n._d||0)>700)&&(n._d=c,e.draw(D1,E,{mode:N,shake:p,u:S1/R1})),N==="play"&&!document.hidden&&(X+=(E*1e3-X)*.03,X>34&&++H>150&&Z1<2&&(Z1++,H=0,X=16,o.set("q",Z1),n.size()))}catch(p){console.error(p),c-ee>6e3&&(Q1=0,ee=c),++Q1>40&&(n.keep(),o1(),N="broke",T("#broke").hidden=!1)}}function V1(c=R1){U1&&e.robot(U1),e.step(c);for(let E in P.hits)P.hits[E]>3&&(P.hits[E]=0)}n.shake=(c=.6)=>F1=Math.min(1,Math.max(F1,c));let ae;n.say=(c,E=1800,p="")=>{let h=T("#say");h.innerHTML=c,h.className=p,h.hidden=!1,clearTimeout(ae),ae=setTimeout(()=>h.hidden=!0,E)},n.coach=c=>{let E=T("#coach");E.hidden=!c||N!=="play",c&&E.textContent!==c&&(E.textContent=c)},n.hud=c=>{let E=T("#hl");E.dataset.h!==c&&(E.dataset.h=c,E.innerHTML=c)},n.card=c=>{let E=T("#cardb");E.innerHTML=`<h2>${W(c.title)}</h2>${c.html||""}<div class="col"></div>`;let p=E.querySelector(".col");for(let[h,m,R]of c.buttons||[["Carry on",null,"go"]]){let k=ye("button","btn "+(R||""),W(h));k.type="button",k.onclick=()=>{m?.(k)!==!1&&(n.sfx("tap"),T("#card").hidden=!0,o1(),a1=performance.now(),S1=0)},p.append(k)}o1(),T("#card").hidden=!1,T("#card").scrollTop=0,p.firstChild?.focus({preventScroll:!0})},n.cardOpen=()=>!T("#card").hidden;let d1=c=>{for(let E of["#menu","#levels","#chal","#card","#pause","#how","#end","#broke"])T(E).hidden=E!==c},Te=c=>c===0||(b.stars[c-1]||0)>0||(b.stars[c]||0)>0||e.allOpen,Ne=()=>Object.values(b.stars).reduce((c,E)=>c+(+E||0),0),te=()=>{let c=n.save.get("spot",null);return c&&typeof c=="object"&&c.s!==void 0&&Number.isInteger(c.l)&&c.l>=-1&&c.l<(M?M.length:1)?c:null};n.keep=()=>{if(W1=performance.now(),!["play","pause"].includes(N)||U1==="film")return;let c=e.state?.();c!=null&&n.save.put("spot",{l:n.level,s:c})};function Pe(){i.classList.add("playing"),d1(null),T("#hud").hidden=!1,T("#coach").hidden=!0,N="play",a1=performance.now(),S1=0,o1();for(let c in P.hits)P.hits[c]=0;n.size()}n.level=0,n.start=(c=n.level,E={})=>{if(!o.get("saw",0)&&!window.kitSkip){k1("go",()=>n.start(c,E));return}n.level=M?ue(c|0,-1,M.length-1):c|0,n.save.put("spot",null),Pe(),e.start(n.level,E),n.keep()},n.carry=()=>{let c=te();if(!c)return n.start(L1());n.level=c.l|0,Pe();let E=!1;try{E=e.load(c.s)!==!1}catch(p){console.warn(p)}E||(n.save.put("spot",null),e.start(n.level,{}))};let L1=()=>{if(!M)return 0;for(let c=0;c<M.length;c++)if(!b.stars[c])return c;return 0};n.pause=()=>{N==="play"&&(n.keep(),o1(),N="pause",d1("#pause"),T("#oshake").checked=!!b.shake,T("#omusic").checked=!!b.music,T("#pause .btn.go").focus({preventScroll:!0}))},n.end=c=>{if(N!=="play")return;n.save.put("spot",null),o1(),N="end";let E=ue(c.stars|0,0,3);c.win&&M&&(b.stars[n.level]=Math.max(b.stars[n.level]||0,E||1)),n.saveMeta(),n.check(c),n.sfx(c.win?"win":"lose");let p=M&&c.win&&n.level<M.length-1;setTimeout(()=>{if(N==="end"){T("#say").hidden=!0,d1("#end"),T("#endh").textContent=c.title||(c.win?"Done":"Not this time"),T("#endp").innerHTML=c.text||"",T("#stars").hidden=c.stars==null,T("#stars").innerHTML=[0,1,2].map(h=>`<li class="${(c.got?c.got[h]:h<E)?"on":""}">${Ye}<span>${W(c.names?.[h]||"")}</span></li>`).join("");{let h=T("#hlp");h.hidden=!c.help,c.help&&(h.innerHTML=`<b>${W(c.help)}</b><span>${[["yes","Yes"],["some","A bit"],["no","No"]].map(m=>`<button data-h="${m[0]}">${m[1]}</button>`).join("")}</span><small>Sends one count to Gamey Sims, with no name and nothing you wrote.</small>`,h.onclick=m=>{let R=m.target.dataset?.h;R&&(window.GSHit?.("unlock",`${t}-helped-${R}`),b.helped={...b.helped||{},[R]:(b.helped?.[R]||0)+1},n.saveMeta(),h.innerHTML=`<b>${R==="no"?"Thank you. That tells me what to fix.":"Thank you."}</b>`)})}T("#nxt").hidden=!p,T("#ag").textContent=c.again||"Try again",T("#ag").className="btn"+(p?"":" go"),T("#end").scrollTop=0,T(p?"#nxt":"#ag").focus({preventScroll:!0})}},c.wait??900)},n.check=c=>{O.forEach((E,p)=>{if(b.done[p])return;let h=!1;try{h=E.if(c||{},b,n)}catch{}h&&(b.done[p]=1,n.saveMeta(),n.say(`Challenge done<small>${W(E.t)}</small>`,2600),n.sfx("coin"))})},n.menu=()=>{n.keep(),o1(),N="menu",i.classList.remove("playing"),T("#hud").hidden=!0,T("#coach").hidden=!0,T("#say").hidden=!0,d1("#menu"),ie(),e.demo?.()};function ie(){let c=te();T("#cont").hidden=!c,T("#gob").textContent=c?M?"Next level":"New game":"Play",T("#own").textContent=f&&!f.own?"First minute free":"",T("#key")&&(T("#key").hidden=!!f?.own),T("#lvb")&&(T("#lvb").textContent=`Levels, ${Ne()} of ${M.length*3} stars`),T("#chb")&&(T("#chb").textContent=`Challenges, ${O.filter((E,p)=>b.done[p]).length} of ${O.length}`),i.classList.toggle("mute",!b.sound),c&&M&&(T("#cont").textContent="Carry on, "+(e.spotName?.(c.l)||`level ${(c.l|0)+1}`))}function k1(c,E){let p=P.touch||v,h=(e.controls||[]).map(m=>[m[0],P.pad&&m[3]?m[3]:p?m[2]:m[1]]).filter(m=>m[1]);T("#howb").innerHTML=`<ol class="hw">${(e.how||[]).map(m=>`<li>${m}</li>`).join("")}</ol><div class="keys">${h.map(m=>`<div><span>${W(m[0])}</span><b>${m[1].split("|").map(R=>`<kbd>${W(R)}</kbd>`).join(" ")}</b></div>`).join("")}</div>`,k1.then=E,T("#howgo").textContent=c==="go"?"Play":"Back",k1.back=N==="pause"?"#pause":"#menu",d1("#how"),T("#howgo").focus({preventScroll:!0})}function ce(){let c="",E=null;M.forEach((p,h)=>{p.chapter&&p.chapter!==E&&(E=p.chapter,c+=`<h3>${W(E)}</h3>`);let m=b.stars[h]||0;c+=`<button data-l="${h}"${Te(h)?"":" disabled"} aria-label="Level ${h+1}, ${m} stars">${`<b>${h+1}</b>`}<span class="stars">${[0,1,2].map(R=>`<i class="${R<m?"on":""}">${Ye}</i>`).join("")}</span></button>`}),T("#kl").innerHTML=c,d1("#levels"),T("#levels").scrollTop=0}function ve(){if(!T("#how").hidden)return p1("howgo");(!T("#levels").hidden||!T("#chal").hidden)&&d1("#menu")}function p1(c,E){switch(f1(),c!=="sound"&&n.sfx("tap"),c){case"go":n.start(L1());break;case"cont":n.carry();break;case"levels":ce();break;case"chal":T("#cul").innerHTML=O.map((p,h)=>`<li class="${b.done[h]?"ok":""}"><i></i>${W(p.t)}</li>`).join(""),d1("#chal");break;case"how":k1("see");break;case"howgo":{o.set("saw",1);let p=k1.then;k1.then=null,p?(window.kitSkip=1,p()):d1(k1.back);break}case"cx":d1("#menu");break;case"key":f?.enter?.();break;case"sound":b.sound=b.sound?0:1,D&&(D.gain.value=b.sound?.8:0),n.saveMeta(),i.classList.toggle("mute",!b.sound);break;case"pause":n.pause();break;case"resume":if(N!=="pause")break;d1(null),N="play",a1=performance.now(),S1=0;break;case"restart":case"again":n.start(n.level);break;case"next":n.start(n.level+1);break;case"menu":n.menu();break;case"reload":location.reload();break;default:c?.startsWith("own")&&e.menu[+c.slice(3)].go(n)}}n.act=p1,T("#stage").addEventListener("click",c=>{let E=c.target.closest("[data-a]");if(E){E.closest(".tl")&&E.blur(),p1(E.dataset.a,E);return}let p=c.target.closest("[data-l]");p&&!p.disabled&&(n.sfx("tap"),n.start(+p.dataset.l))});for(let[c,E]of[["#oshake","shake"],["#omusic","music"]])T(c).onchange=p=>{b[E]=p.target.checked?1:0,n.saveMeta()};return addEventListener("blur",o1),document.addEventListener("visibilitychange",()=>{document.hidden?(N==="play"&&!U1&&n.pause(),I?.suspend?.().catch(()=>{})):I?.resume?.().catch(()=>{})}),addEventListener("pagehide",()=>n.keep()),n.boot=async()=>{if(!f?.blocked){try{await Promise.race([Promise.all([document.fonts.load("900 40px Londrina"),document.fonts.load("400 16px Rubik"),document.fonts.load("600 16px Rubik"),...S==="gloss"?[600,700,800].map(c=>document.fonts.load(c+" 16px Poppins")):[]]),new Promise(c=>setTimeout(c,3e3))])}catch{}n.size(),new ResizeObserver(n.size).observe(T("#stage")),await e.init?.(n),f&&f.game({slug:t,name:e.name,pillTop:e.pillTop||66,live:()=>N==="play"&&!n.cardOpen(),wait:e.wait,nice:()=>e.nice?e.nice():!0,safe:()=>!0,status:()=>({now:e.status?.()||"",saved:1}),onHold:n.keep,onUnlock(){a1=performance.now(),ie()}}),T("#load")?.remove(),n.menu(),requestAnimationFrame(he),window.game={K:n,cfg:e,get mode(){return N},set robot(c){U1=c},get robot(){return U1},tick(c=1){window.kitDT&&(c*=Math.round(1/60/R1));for(let E=0;E<c&&N==="play"&&T("#card").hidden;E++)V1();return N},get spot(){return te()}}}},n}var{PI:Da,min:we,max:Me,round:Ke}=Math,c1=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),b1=(e,t=1)=>`rgba(${e.map(a=>Ke(we(255,Me(0,a))))},${t})`,ze=(e,t,a)=>(e=typeof e=="string"?c1(e):e,t=typeof t=="string"?c1(t):t,e.map((f,i)=>f+(t[i]-f)*a)),F=(e,t)=>b1(t>0?ze(e,"#ffffff",t):ze(e,"#02041a",-t)),h1=[[0,"#0a1030"],[.12,"#2a3558"],[.3,"#6f7ea6"],[.5,"#aebbd8"],[.66,"#dfe8fb"],[.8,"#ffffff"],[1,"#ffffff"]],N1=[[0,"#3a1c05"],[.15,"#7a4710"],[.35,"#c98a22"],[.55,"#f0bf4e"],[.75,"#ffe9a6"],[1,"#fffbe6"]];var ma=(e,t)=>{for(let a=1;a<e.length;a++)if(t<=e[a][0]){let f=e[a-1],i=e[a];return b1(ze(f[1],i[1],(t-f[0])/(i[0]-f[0]||1)))}return e[e.length-1][1]},r1=e=>[[0,F(e,-.75)],[.2,F(e,-.35)],[.45,b1(c1(e))],[.72,F(e,.35)],[1,F(e,.92)]].map(([t,a])=>[t,"#"+a.match(/\d+/g).slice(0,3).map(f=>(+f).toString(16).padStart(2,"0")).join("")]);function qe(e,t,a,f,i,n=.5){e.save(),e.shadowColor=`rgba(3,2,30,${n})`,e.shadowBlur=i,e.shadowOffsetX=a,e.shadowOffsetY=f,t(),e.restore()}function B(e,t,a,f=h1,i=0){i=i||Me(5,we(12,Ke(a*.8))),e.save(),e.lineJoin=e.lineCap="round";for(let n=0;n<i;n++){let o=n/(i-1);e.save(),e.translate(-a*.17*o,-a*.17*o),e.lineWidth=Me(.6,a*(1-o*.9)),e.strokeStyle=ma(f,o),t(e),e.stroke(),e.restore()}e.restore()}function w(e,t,a,f,i,n={}){if(n.shadow!==0){let d=e.createRadialGradient(t+f*.35,a+f*.5,f*.3,t+f*.35,a+f*.5,f*1.25);d.addColorStop(0,"rgba(2,2,28,.6)"),d.addColorStop(1,"rgba(2,2,28,0)"),e.fillStyle=d,e.beginPath(),e.arc(t+f*.35,a+f*.5,f*1.25,0,7),e.fill()}let o=e.createRadialGradient(t-f*.35,a-f*.4,f*.05,t-f*.05,a-f*.05,f*1.12);o.addColorStop(0,F(i,.55)),o.addColorStop(.25,F(i,.18)),o.addColorStop(.6,b1(c1(i))),o.addColorStop(.88,F(i,-.45)),o.addColorStop(1,F(i,-.7)),e.fillStyle=o,e.beginPath(),e.arc(t,a,f,0,7),e.fill(),e.save(),e.beginPath(),e.arc(t,a,f,0,7),e.clip(),o=e.createRadialGradient(t+f*.45,a+f*.6,0,t+f*.45,a+f*.6,f*.6),o.addColorStop(0,"rgba(190,215,255,.4)"),o.addColorStop(1,"rgba(190,215,255,0)"),e.fillStyle=o,e.fillRect(t-f,a-f,f*2,f*2),e.restore(),e.save(),e.translate(t-f*.33,a-f*.42),e.rotate(-.7),o=e.createRadialGradient(0,0,0,0,0,f*.38),o.addColorStop(0,"rgba(255,255,255,.98)"),o.addColorStop(.45,"rgba(255,255,255,.75)"),o.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=o,e.scale(1,.62),e.beginPath(),e.arc(0,0,f*.38,0,7),e.fill(),e.restore()}function s1(e,t,a,f,i,n,o={}){let d=we(f,i),l=d*(o.r??.2),r=o.deep??d*.09,b=i-r,S=($,M,O,Y,I)=>{e.beginPath(),e.roundRect($,M,O,Y,I)};o.shadow&&(e.fillStyle="rgba(2,2,28,.4)",S(t+d*.05,a+d*.1,f,i,l),e.fill()),e.fillStyle=F(n,-.62),S(t,a,f,i,l),e.fill();let v=e.createLinearGradient(t,a,t+f*.25,a+b);v.addColorStop(0,F(n,.3)),v.addColorStop(.45,b1(c1(n))),v.addColorStop(1,F(n,-.28)),e.fillStyle=v,S(t,a,f,b,l),e.fill(),e.save(),S(t,a,f,b,l),e.clip(),v=e.createLinearGradient(t,a,t,a+b*.55),v.addColorStop(0,"rgba(255,255,255,.55)"),v.addColorStop(.5,"rgba(255,255,255,.18)"),v.addColorStop(1,"rgba(255,255,255,.03)"),e.fillStyle=v,e.beginPath(),e.ellipse(t+f*.42,a-b*.05,f*.78,b*.5,0,0,7),e.fill(),e.lineWidth=Me(1,d*.045),e.strokeStyle="rgba(255,255,255,.5)",S(t+e.lineWidth*.4,a+e.lineWidth*.4,f-e.lineWidth*.8,b*1.4,l),e.stroke(),e.restore()}function Je(e,t,a,f,i,n=0){e.save(),e.translate(t,a),n&&e.rotate(n);let o=(d,l,r,b)=>{let S=e.createLinearGradient(-d/2,0,d/2,0);for(let[v,$]of[[0,"#4a2606"],[.12,"#b87a1c"],[.26,"#ffeeb0"],[.4,"#e0a63a"],[.7,"#9a6212"],[.9,"#d79a34"],[1,"#4a2606"]])S.addColorStop(v,$);e.fillStyle=S,e.beginPath(),e.roundRect(-d/2,l,d,r,b),e.fill()};qe(e,()=>o(f*1.14,-i/2,i*.26,i*.13),f*.05,i*.15,i*.4),o(f*.94,-i*.27,i*.54,i*.05),o(f*1.14,-i/2,i*.26,i*.13),o(f*1.14,i*.24,i*.26,i*.13),e.restore()}function Ze(e,t,a,f,i,n,o={}){let d=o.r??n*1.6,l=b=>S=>{S.beginPath(),S.roundRect(t-n/2+b,a-n/2+b,f+n-b*2,i+n-b*2,d)};e.save(),qe(e,()=>{e.fillStyle="#050a22",l(-n*.4)(e),e.fill()},n*1.1,n*1.6,n*3.2,.65),e.restore();let r=e.createLinearGradient(t,a,t+f*.4,a+i);r.addColorStop(0,o.a||"#0a1230"),r.addColorStop(1,o.b||"#10204a"),e.fillStyle=r,l(0)(e),e.fill(),o.open||B(e,l(0),n,h1)}var{PI:ha,min:De,max:oe,floor:Fe,round:La,abs:Ee,sin:Ta,cos:Pa}=Math,Qe="#0c1536";var ea=(e,t,a,f)=>{for(let i=0;i<8;i++){let n=i*ha/4;B(e,o=>{o.beginPath(),o.moveTo(t,a),o.lineTo(t+Pa(n)*f*.98,a+Ta(n)*f*.98)},f*.2,h1,5)}w(e,t,a,f*.7,"#3a4466",{shadow:0}),w(e,t+f*.08,a+f*.1,f*.24,"#ff2030",{shadow:0})},va=(e,t,a,f)=>{let i=e.createRadialGradient(t-f*.2,a-f*.25,f*.1,t,a,f);i.addColorStop(0,"#050a1e"),i.addColorStop(1,"#1c2a5c"),e.fillStyle=i,e.beginPath(),e.arc(t,a,f,0,7),e.fill(),B(e,n=>{n.beginPath(),n.arc(t,a,f*.86,0,7)},f*.24,N1,7)},Ca={0:"#1fa7e8",1:"#1fa7e8",5:"#3d4a78",9:"#8f5cf0"},ya=["#ff3b4e","#ffc21f","#22c56a","#2f7dff","#ff7a1f","#a64dff","#e84fa8","#23cfe0","#e9eefc","#8a5a3a"],Ae={Bridges:{scene:"sea",wall:["#2a1a6a","#140c40"],hue:["#46c8ff","#1478e0"],tint:{0:Qe,1:"#dfe8fb",2:"#ffffff",3:"#5b6a9a",4:"#ffc93f",5:"#26345f",6:"#ffc93f",7:"#26345f",8:"#ff4a5a",9:"#8f5cf0"},rect(e,t,a,f,i,n,o){if(n===0||n===5||f>o.t*3&&i>o.t*3||De(f,i)<3)return;let d=f>i,l=De(f,i),r=l*0;return B(e,b=>{b.beginPath(),d?(b.moveTo(t+r,a+l/2),b.lineTo(t+f-r,a+l/2)):(b.moveTo(t+l/2,a+r),b.lineTo(t+l/2,a+i-r))},l*1.1,n===8?r1("#ff3b4e"):n===6||n===4?r1("#ffb81f"):N1,7),1},circ(e,t,a,f,i,n,o){if(o.o===void 0||o.o!==t*9973+a)return o.o=t*9973+a,o.f=i,o.R=f,1;o.o=void 0;let d=o.R,l=o.f;return w(e,t,a,d*.86,l===8?"#ff3b4e":l===4?"#ffb81f":l===2?"#9fe8ff":Ca[i]||"#1fa7e8",{shadow:0}),B(e,r=>{r.beginPath(),r.arc(t,a,d*.87,0,7)},d*.24,h1,8),1},text(e,t,a,f,i,n,o){return o.num(e,t,a,f*.86,n,"#fff","#06205acc"),1}},Tracks:{scene:"rail",wall:["#0f4a4a","#06262c"],hue:["#ffd24a","#e88a10"],tint:{0:"#0c2330",1:"#17404c",2:"#28586a",3:"#ffffff",4:"#ff4a5a",5:"#e6eeff",6:"#aebbd8",7:"#d99a2e",8:"#ffc93f",9:"#33505c",10:"#ff4a5a",11:"#ffffff"},line(e,t,a,f,i,n,o,d){if(o!==5&&o!==6&&o!==7)return;let l=oe(n,d.k*2.6);e.lineCap=Math.hypot(f-t,i-a)>l*4?"butt":"square";for(let[r,b,S]of o===7?[["#5a2c06",1,0],["#d99a2e",.72,-.06],["#ffe9a6",.24,-.2]]:[["#2a3558",1.15,0],["#aebbd8",.85,0],["#ffffff",.36,-.16]])e.strokeStyle=r,e.lineWidth=l*b,e.beginPath(),e.moveTo(t+l*S,a+l*S),e.lineTo(f+l*S,i+l*S),e.stroke();return 1},text(e,t,a,f,i,n,o){return o.num(e,t,a,f*.9,n,i===10||i===4?"#ff6b78":/[AB]/.test(n)?"#ffd24a":"#eaf4ff","#04161e"),1}},Untangle:{scene:"candy",wall:["#5a1650","#2a0a30"],hue:["#ff7ac0","#d82f8a"],tint:{0:"#1a0c2c",1:"#1a0c2c",2:"#e9efff",7:"#3a1c50",8:"#2a1440"},line(e,t,a,f,i,n,o,d){return e.save(),e.globalAlpha=.35,e.strokeStyle="#04021a",e.lineWidth=d.k*5,e.lineCap="round",e.beginPath(),e.moveTo(t+d.k*3,a+d.k*5),e.lineTo(f+d.k*3,i+d.k*5),e.stroke(),e.restore(),B(e,l=>{l.beginPath(),l.moveTo(t,a),l.lineTo(f,i)},d.k*4.6,r1("#4fd6ff"),5),1},circ(e,t,a,f,i,n,o){return w(e,t,a,oe(f*1.5,o.k*12),i===5?"#ffc21f":i===6?"#a64dff":"#ff2f86"),1}},Flood:{scene:"paint",wall:["#1b3a8a","#0a1744"],hue:["#ffcf4a","#f08a10"],tint:{0:Qe,1:"#040818",12:"#aebbd8",13:"#1a2550"},rect(e,t,a,f,i,n,o){if(n>=2&&n<=11&&Ee(f-i)<2&&f>o.t*.7){let d=oe(1,f*.02);e.fillStyle="#050a20",e.fillRect(t,a,f,i),s1(e,t+d,a+d,f-d*2,i-d*2,ya[n-2],{r:.18});let l=n-2,r=t+f/2,b=a+i*.48,S=f*.13;return e.fillStyle="rgba(255,255,255,.55)",e.beginPath(),l===0?e.arc(r,b,S,0,7):l===1?e.rect(r-S,b-S,S*2,S*2):l===2?(e.moveTo(r,b-S*1.2),e.lineTo(r+S*1.2,b+S),e.lineTo(r-S*1.2,b+S)):l===3?(e.moveTo(r,b-S*1.4),e.lineTo(r+S*1.4,b),e.lineTo(r,b+S*1.4),e.lineTo(r-S*1.4,b)):(l===4||e.rect(r-S*.4,b-S*1.3,S*.8,S*2.6),e.rect(r-S*1.3,b-S*.4,S*2.6,S*.8)),e.fill(),1}if(n===1&&De(f,i)<o.t*.2)return 1},circ(e,t,a,f){return w(e,t,a,f*1.1,"#ffffff",{shadow:0}),1},poly(){return 1}},Mines:{scene:"meadow",wall:["#0f5a3a","#05281e"],hue:["#7df08a","#1fa84f"],tint:{0:"#0b2a22",1:"#0d2f28",2:"#5cb8ff",3:"#5ce68a",4:"#ff6b78",5:"#c08cff",6:"#ffa04a",7:"#4fe0e0",8:"#ffffff",9:"#b9c6d8",11:"#7a1420",16:"#ffffff",17:"#1b4a3e",18:"#7a1420"},poly(e,t,a,f,i,n){if(a===5||a===3&&(f===17||f===16))return 1;if(a===6)return B(e,o=>{o.beginPath(),o.moveTo(t[0],t[1]-n.t*.1),o.lineTo(t[0],t[3])},n.t*.09,h1,5),1;if(a===3&&f===13){e.fillStyle="rgba(2,20,10,.4)",e.beginPath(),e.moveTo(t[0]+n.t*.05,t[1]+n.t*.05),e.lineTo(t[4]+n.t*.05,t[5]+n.t*.05),e.lineTo(t[2]+n.t*.05,t[3]+n.t*.05),e.fill();let o=e.createLinearGradient(t[4],t[1],t[0],t[3]);return o.addColorStop(0,"#ff9aa4"),o.addColorStop(.4,"#ff2f45"),o.addColorStop(1,"#a00c20"),e.fillStyle=o,e.beginPath(),e.moveTo(t[0],t[1]),e.lineTo(t[4],t[5]),e.lineTo(t[2],t[3]),e.fill(),1}},rect(e,t,a,f,i,n,o){let d=o.t,l=Fe(d/10);if(n!==1&&Ee(f-(d-2*l))<1&&Ee(i-f)<1){let r=t-l,b=a-l;return e.fillStyle="#0b2a22",e.fillRect(r,b,d,d),s1(e,r+1,b+1,d-2,d-2,n===0?"#27b45a":"#8df0a0",{r:.2}),1}if(n===10||n===16)return 1},line(e,t,a,f,i,n,o,d){return e.fillStyle="#1c5044",e.fillRect(t,a,oe(1,f-t),oe(1,i-a)),1},circ(e,t,a,f,i){if(i===10)return ea(e,t,a,f*1.15),1},text(e,t,a,f,i,n,o){return o.num(e,t,a,f*.8,n,null,"#04140f"),1}},Inertia:{scene:"ice",wall:["#0c5f86","#052a4a"],hue:["#6fe0ff","#1a94d8"],tint:{0:"#0b2444",1:"#1f4a78",2:"#8fe0ff",5:"#ff4a5a",9:"#ffc93f"},poly(e,t,a,f,i,n){if(a===3)return 1;if(f===7){let o=t[0],d=t[3],l=(t[5]-t[1])/2*1.06,r=[[0,-1],[.62,-.42],[.88,0],[0,1],[-.88,0],[-.62,-.42]],b=O=>[o+r[O][0]*l,d+r[O][1]*l],S=(O,Y)=>{e.fillStyle=Y,e.beginPath(),O.forEach((I,D)=>e[D?"lineTo":"moveTo"](...I)),e.closePath(),e.fill()},v=[o,d+l*.02],$=[o-l*.3,d-l*.05],M=[o+l*.3,d-l*.05];return e.save(),e.shadowColor="#ff2f8699",e.shadowBlur=l*.7,S([b(0),b(1),b(2),b(3),b(4),b(5)],"#e01e70"),e.restore(),S([b(0),b(5),$],"#ffd0e4"),S([b(0),$,M],"#ff9cc6"),S([b(0),M,b(1)],"#ff6aa8"),S([b(5),b(4),$],"#ff86b8"),S([b(1),b(2),M],"#d81a68"),S([b(4),$,b(3)],"#ff4f98"),S([$,M,b(3)],"#f22a7e"),S([M,b(2),b(3)],"#a80c48"),e.fillStyle="#fff",e.beginPath(),e.ellipse(o-l*.3,d-l*.45,l*.14,l*.07,-.8,0,7),e.fill(),1}},rect(e,t,a,f,i,n,o){let d=o.t,l=Fe(d/10);if(n===8&&f>d*.6)return s1(e,t-l+1,a-l+1,d-3,d-3,"#3ba4e0",{r:.18}),1;if(n===6||n===2&&f<d*.4||o.ring&&n===0&&(f<d*.4||i<d*.4))return 1},circ(e,t,a,f,i,n,o){if(i===6)return ea(e,t,a,f*1.1),1;if(i===-1)return o.ring=1,va(e,t,a,f*.98),1;if(i===4)return w(e,t,a,f*1.12,"#ff9a1f"),1}},Twiddle:{scene:"works",wall:["#6a2a14","#30100c"],hue:["#ffc93f","#e8740f"],tint:{0:"#2a1216",1:"#ffffff",2:"#ffd9a0",3:"#c9782a",4:"#3a1a14",5:"#ffcf7a",6:"#ffffff",7:"#ffe14d"},poly(e,t,a,f,i,n){if(a===5)return 1;if(a===3&&(n.n=(n.n||0)+1)<5)return(i===6||i===7)&&(n.cur=1),1;if(a===4){let o=(t[0]+t[4])/2,d=(t[1]+t[5])/2,l=Math.hypot(t[6]-t[0],t[7]-t[1])*1.06,r=Math.atan2(t[7]-t[1],t[6]-t[0]);return e.save(),e.translate(o,d),e.rotate(r),s1(e,-l/2,-l/2,l,l,"#f08a1c",{r:.16}),e.restore(),1}return e.fillStyle="rgba(120,40,0,.45)",e.beginPath(),e.moveTo(t[0],t[1]),e.lineTo(t[2],t[3]),e.lineTo(t[4],t[5]),e.fill(),1},rect(e,t,a,f,i,n,o){let d=o.t,l=Fe(d/20);if(Ee(f-(d-2*l))<1&&Ee(i-f)<1){let r=t-l,b=a-l;return e.fillStyle="#2a1216",e.fillRect(r,b,d,d),s1(e,r+d*.02,b+d*.02,d*.96,d*.96,o.cur?"#ffc93f":n===0?"#f08a1c":"#ffd98a",{r:.16}),o.cur=0,1}},text(e,t,a,f,i,n,o){return o.n=0,o.num(e,t,a-o.t*.02,f*1.25,n,"#fff","#7a2c00cc"),1}},Tents:{scene:"camp",wall:["#2f4f14","#142a0c"],hue:["#b6f05a","#5aa81a"],tint:{0:"#10230f",1:"#2c4a24",2:"#1c3a1a",6:"#ff4a5a",7:"#fff"},rect(e,t,a,f,i,n,o){if(n===3||n===8)return B(e,d=>{d.beginPath(),d.moveTo(t+f/2,a+i*.4),d.lineTo(t+f/2,a+i*.95)},oe(f*1.4,4),N1,6),1},circ(e,t,a,f,i,n,o){if(i!==4&&i!==6)return;let d=o.t;if(f<d*.2)return 1;let l=i===6?"#e8323c":"#2fb84a";return w(e,t-d*.14,a+d*.02,d*.2,l,{shadow:0}),w(e,t+d*.15,a+d*.03,d*.19,l,{shadow:0}),w(e,t,a-d*.12,d*.25,l,{shadow:0}),1},poly(e,t,a,f,i,n){if(a===3&&(f===5||f===6)){let[o,d,l,,,r]=t,b=(o+l)/2,S=l-o,v=d-r,$=f===6?["#ffb0b8","#ff3b4e","#8a0c1c"]:["#ffe9a0","#ff9a1f","#b04a06"];e.fillStyle="rgba(2,10,2,.5)",e.beginPath(),e.ellipse(b+S*.08,d+v*.02,S*.66,v*.14,0,0,7),e.fill();let M=e.createLinearGradient(o,0,l,0);return M.addColorStop(0,$[1]),M.addColorStop(.28,$[0]),M.addColorStop(.45,$[1]),M.addColorStop(1,$[2]),e.fillStyle=M,e.beginPath(),e.moveTo(b,r-v*.05),e.lineTo(l+S*.06,d),e.quadraticCurveTo(b,d+v*.16,o-S*.06,d),e.closePath(),e.fill(),e.fillStyle="#1a0a14",e.beginPath(),e.moveTo(b,r+v*.42),e.lineTo(b+S*.16,d+v*.05),e.lineTo(b-S*.16,d+v*.05),e.fill(),w(e,b,r-v*.05,S*.07,"#ffd24a",{shadow:0}),1}},text(e,t,a,f,i,n,o){return o.num(e,t,a,f*.95,n,i===6?"#ff6b78":"#f2ffe0","#0a1a08"),1}}};function aa(e,t,a){let f=Ae[e];if(!f)return t;let i={num(o,d,l,r,b,S,v){o.font=`700 ${r}px Poppins,Rubik,sans-serif`,o.textAlign=["left","center","right"][i.al&3],o.textBaseline=i.al&256?"middle":"alphabetic",o.lineJoin="round",o.strokeStyle=v,o.lineWidth=r*.14;let $=l+r*(i.al&256?.07:0);o.strokeText(b,d,$),o.fillStyle=S||i.col,o.fillText(b,d,$)}},n=(o,d)=>(...l)=>{let r=a();if(i.k=r.k,i.t=r.t,o==="text"){i.col=r.C(l[5]);let[b,S,,v,$,M,O]=l;if(i.al=$,f.text&&f.text(r.x,b,S,v,M,O,i))return}else if(f[o]&&f[o](r.x,...l,i))return;d(...l)};return{...t,rect:n("rect",t.rect),circ:n("circ",t.circ),poly:n("poly",t.poly),line:n("line",t.line),text:n("text",t.text)}}var{PI:C1,sin:V,cos:y1,min:v1,max:Ge,abs:$e}=Math,q=(e,t,a,f,i,n)=>{let o=e.createLinearGradient(t,a,f,i);return n.forEach(([d,l])=>o.addColorStop(d,l)),o},fa=(e,t,a,f,i)=>{let n=e.createRadialGradient(t,a,0,t,a,f);return i.forEach(([o,d])=>n.addColorStop(o,d)),n},T1=(e,t,a,f)=>{e.fillStyle=q(e,0,0,0,a,f),e.fillRect(0,0,t,a)},G1=(e,t,a,f,i)=>{e.fillStyle=fa(e,t,a,f,[[0,i],[1,i.replace(/[\d.]+\)$/,"0)")]]),e.fillRect(t-f,a-f,f*2,f*2)},pe=(e,t,a,f,i)=>{for(let n=0;n<f;n++){let o=.5+i()*1.5,d=i()*t,l=i()*a;e.fillStyle=`rgba(235,240,255,${.25+i()*.65})`,e.beginPath(),e.arc(d,l,o,0,7),e.fill(),o>1.7&&G1(e,d,l,9,"rgba(200,215,255,.45)")}},e1=(e,t,a,f,i,n,o,d,l,r=.35)=>{let b=()=>{e.beginPath(),e.moveTo(-20,a+20);for(let S=-20;S<=t+20;S+=12)e.lineTo(S,f+V(S*n+o)*i+V(S*n*2.3+o*1.7)*i*.35);e.lineTo(t+20,a+20),e.closePath()};e.fillStyle=q(e,0,f-i*1.4,0,v1(a,f+a*.42),[[0,d],[1,l]]),b(),e.fill(),e.save(),b(),e.clip();for(let[S,v]of[[26,.07],[13,.12],[4,r]])e.lineWidth=S,e.strokeStyle=`rgba(255,255,255,${v})`,b(),e.stroke();e.restore()},Ma=(e,t,a,f,i)=>t+V(e*f+i)*a+V(e*f*2.3+i*1.7)*a*.35,Ue=(e,t,a,f,i="#ffe9b8")=>{G1(e,t,a,f*4.2,"rgba(255,240,205,.32)"),w(e,t,a,f,i,{shadow:0}),e.fillStyle="rgba(120,90,60,.13)";for(let[n,o,d]of[[.2,-.1,.2],[-.3,.35,.14],[.35,.4,.1]])e.beginPath(),e.arc(t+n*f,a+o*f,d*f,0,7),e.fill()},P1=(e,t,a,f,i="#ffffff",n=1)=>{e.save(),e.globalAlpha=n;for(let[o,d,l]of[[-.95,.12,.36],[-.45,-.12,.52],[.15,-.26,.62],[.75,-.02,.46],[1.15,.16,.3],[.1,.12,.5]]){let r=t+o*f,b=a+d*f,S=l*f;e.fillStyle=e.createRadialGradient(r-S*.35,b-S*.45,S*.1,r,b,S);let v=e.fillStyle;v.addColorStop(0,"#ffffff"),v.addColorStop(.55,i),v.addColorStop(1,F(i,-.22)),e.beginPath(),e.arc(r,b,S,0,7),e.fill()}e.restore()},Re=(e,t,a,f,i)=>{B(e,n=>{n.beginPath(),n.moveTo(t,a),n.lineTo(t,a-f*.3)},f*.09,N1,5);for(let n=0;n<4;n++){let o=f*(.36-.07*n),d=a-f*(.16+.2*n),l=f*.34;e.fillStyle=q(e,t-o,0,t+o,0,[[0,F(i,-.15)],[.32,F(i,.42)],[.5,b1(c1(i))],[1,F(i,-.62)]]),e.beginPath(),e.moveTo(t,d-l),e.quadraticCurveTo(t+o*.35,d-l*.35,t+o,d),e.quadraticCurveTo(t,d+l*.24,t-o,d),e.quadraticCurveTo(t-o*.35,d-l*.35,t,d-l),e.fill()}},ta=(e,t,a,f,i=1)=>{B(e,d=>{d.beginPath(),d.moveTo(t,a),d.quadraticCurveTo(t+i*f*.05,a-f*.5,t+i*f*.28,a-f*.92)},f*.085,r1("#a8662c"),6);let n=t+i*f*.28,o=a-f*.92;for(let d=0;d<7;d++){let l=-C1*.98+d*C1*.32,r=f*(.46+.06*(d%2)),b=n+y1(l)*r,S=o+V(l)*r*.62+f*.2;e.fillStyle=q(e,n,o-f*.3,n,o+f*.3,[[0,"#8af08a"],[.4,"#1fa64f"],[1,"#0a4a2c"]]),e.beginPath(),e.moveTo(n,o),e.quadraticCurveTo((n+b)/2,(o+S)/2-f*.27,b,S),e.quadraticCurveTo((n+b)/2,(o+S)/2-f*.1,n,o),e.fill()}w(e,n-f*.03,o+f*.05,f*.055,"#8a4a1c",{shadow:0}),w(e,n+f*.06,o+f*.06,f*.05,"#8a4a1c",{shadow:0})},ke=(e,t,a,f,i)=>{let n=[[-.9,0],[-.62,-.52],[-.3,-.42],[-.05,-1],[.28,-.62],[.52,-.7],[.9,0]].map(([o,d])=>[t+o*f+(i()-.5)*f*.1,a+d*f*(.9+i()*.25)]);e.fillStyle=q(e,t-f*.5,a-f,t+f*.7,a,[[0,"#ffffff"],[.35,"#bdeaff"],[1,"#2f7fc0"]]),e.beginPath(),n.forEach((o,d)=>e[d?"lineTo":"moveTo"](...o)),e.closePath(),e.fill(),e.fillStyle="rgba(20,90,160,.36)",e.beginPath(),e.moveTo(...n[3]),e.lineTo(...n[4]),e.lineTo(...n[5]),e.lineTo(...n[6]),e.lineTo(t+f*.12,a),e.closePath(),e.fill(),e.strokeStyle="rgba(255,255,255,.85)",e.lineWidth=Ge(1.5,f*.02),e.beginPath(),n.slice(1,4).forEach((o,d)=>e[d?"lineTo":"moveTo"](...o)),e.stroke()},de=(e,t,a,f,i,n=N1,o="#c98a22")=>{e.save(),e.shadowColor="rgba(10,2,10,.6)",e.shadowBlur=f*.2,e.shadowOffsetX=f*.12,e.shadowOffsetY=f*.18,e.fillStyle=fa(e,t-f*.4,a-f*.5,f*2,[[0,F(o,.6)],[.35,b1(c1(o))],[1,F(o,-.7)]]),e.beginPath();for(let d=0;d<i;d++){let l=d/i*C1*2,r=C1/i;for(let[b,S]of[[-.5,1],[-.32,1.17],[.32,1.17],[.5,1]])e.lineTo(t+y1(l+r*b*1.1)*f*S,a+V(l+r*b*1.1)*f*S)}e.closePath(),e.fill(),e.restore(),B(e,d=>{d.beginPath(),d.arc(t,a,f*.82,0,7)},f*.1,n,6);for(let d=0;d<5;d++){let l=d/5*C1*2;e.fillStyle="rgba(20,6,12,.75)",e.beginPath(),e.arc(t+y1(l)*f*.48,a+V(l)*f*.48,f*.17,0,7),e.fill()}w(e,t,a,f*.2,"#e6eeff",{shadow:0})},Ve=(e,t,a,f,i,n)=>{e.save(),e.shadowColor="rgba(4,4,40,.45)",e.shadowBlur=16,e.shadowOffsetY=8,e.fillStyle=q(e,0,0,0,f*2.2,[[0,F(a,-.12)],[.6,b1(c1(a))],[1,F(a,.16)]]),e.beginPath(),e.moveTo(-20,-20),e.lineTo(-20,f);let o=-20,d=[];for(;o<t+20;){let l=n*(.55+i()*.7),r=f+i()*f*1.5;e.lineTo(o,f),e.bezierCurveTo(o+l*.14,f,o+l*.08,r,o+l*.3,r),e.bezierCurveTo(o+l*.52,r,o+l*.46,f,o+l*.62,f),d.push([o+l*.22,f,r]),o+=l}e.lineTo(t+20,-20),e.fill(),e.restore(),e.strokeStyle="rgba(255,255,255,.75)",e.lineWidth=4,e.lineCap="round";for(let[l,r,b]of d)b-r>30&&(e.beginPath(),e.moveTo(l,r+14),e.lineTo(l,b-18),e.stroke())},X1=(e,t)=>(a,f,i,n)=>{let o=Q(e*13+1);for(let d=0;d<e;d++)t(a,f,i,n,o(),o(),o(),d)},Ra=X1(46,(e,t,a,f,i,n,o)=>{let d=((i*t+V(f*.5+n*9)*26+f*10*o)%t+t)%t,l=(n*a+f*(16+o*34))%a;e.fillStyle=`rgba(255,255,255,${.35+o*.5})`,e.beginPath(),e.arc(d,l,1+o*2.4,0,7),e.fill()}),ka=X1(20,(e,t,a,f,i,n,o)=>{let d=i*t+V(f*.4*o+i*20)*50,l=a*(.4+n*.55)+y1(f*.5*o+n*20)*26,r=.35+.65*$e(V(f*(.6+o)+i*30));e.globalAlpha=r,G1(e,d,l,15,"rgba(255,236,120,.6)"),e.fillStyle="#fffbd0",e.beginPath(),e.arc(d,l,1.9,0,7),e.fill(),e.globalAlpha=1}),Le=X1(16,(e,t,a,f,i,n,o,d)=>{let l=a-(n*a+f*(14+o*22))%(a+80)+40,r=i*t+V(f*.7+d)*16,b=5+o*15;e.strokeStyle="rgba(255,255,255,.5)",e.lineWidth=1.5,e.beginPath(),e.arc(r,l,b,0,7),e.stroke(),e.fillStyle="rgba(255,255,255,.07)",e.fill(),e.fillStyle="rgba(255,255,255,.85)",e.beginPath(),e.ellipse(r-b*.4,l-b*.42,b*.24,b*.13,-.7,0,7),e.fill()}),Ia=X1(22,(e,t,a,f,i,n,o)=>{let d=a-(n*a+f*(20+o*40))%a,l=i*t+V(f+i*9)*14;e.fillStyle=`rgba(255,${150+o*90|0},60,${.25+.6*d/a})`,e.beginPath(),e.arc(l,d,1+o*1.8,0,7),e.fill()}),Na=(e,t)=>X1(26,(a,f,i,n,o,d,l)=>{let r=i*(e+d*(1-e)),b=18+l*46;a.globalAlpha=Ge(0,V(n*(.6+l)+o*20))*.55,a.strokeStyle=t,a.lineWidth=2,a.lineCap="round",a.beginPath(),a.moveTo(o*f-b/2,r),a.lineTo(o*f+b/2,r),a.stroke(),a.globalAlpha=1}),na=(...e)=>(...t)=>e.forEach(a=>a(...t)),oa={inn:{paint(e,t,a){let f=Q(31),i=v1(a,t*1.3);T1(e,t,a,[[0,"#050824"],[.6,"#171a56"],[1,"#2b2466"]]),pe(e,t,a*.62,130,f),Ue(e,t*.86,a*.15,i*.06,"#ffe6b0"),P1(e,t*.13,a*.2,i*.08,"#4a4a92",.5),e1(e,t,a,a*.66,28,.005,1,"#232a6a","#0b0f36",.18);for(let n=0;n<14;n++)Re(e,(n+.5)*t/14+f()*24,a*(.73+f()*.03),i*(.13+f()*.1),"#1d3f6a");e1(e,t,a,a*.79,12,.006,3,"#2a3a6a","#0a1030",.25)},live:X1(12,(e,t,a,f,i,n,o)=>{let d=i*t+V(f*.3*o+i*20)*40,l=a*(.62+n*.3)+y1(f*.4*o+n*20)*18;e.globalAlpha=.25+.45*$e(V(f*(.4+o*.6)+i*30)),G1(e,d,l,12,"rgba(255,226,120,.5)"),e.fillStyle="#fff3c0",e.beginPath(),e.arc(d,l,1.6,0,7),e.fill(),e.globalAlpha=1})},deep:{paint(e,t,a){let f=Q(21),i=v1(a,t*1.35);T1(e,t,a,[[0,"#3fc4e0"],[.3,"#1a7fc0"],[.7,"#0c3f8a"],[1,"#071c4e"]]),e.save(),e.globalCompositeOperation="lighter";for(let d=0;d<7;d++){let l=t*(.04+d*.15),r=t*(.03+f()*.04);e.fillStyle=q(e,0,0,0,a*.8,[[0,"rgba(190,250,255,.26)"],[1,"rgba(120,220,255,0)"]]),e.beginPath(),e.moveTo(l-r*.5,-10),e.lineTo(l+r*.5,-10),e.lineTo(l+r*2.2-t*.1,a*.8),e.lineTo(l-r*1.6-t*.1,a*.8),e.fill()}e.restore(),e1(e,t,a,a*.8,20,.005,2,"#2a7fb0","#0a2c60",.2),e1(e,t,a,a*.9,12,.007,5,"#e6c98a","#7a6a6a",.5);let n=(d,l,r,b)=>{let S=(v,$,M,O,Y)=>{let I=v+y1(M)*O,D=$+V(M)*O;B(e,t1=>{t1.beginPath(),t1.moveTo(v,$),t1.lineTo(I,D)},Ge(2,r*.09*Y),r1(b),6),Y>.45?(S(I,D,M-.42,O*.74,Y*.74),S(I,D,M+.38,O*.78,Y*.74)):w(e,I,D,r*.05,b,{shadow:0})};S(d,l,-C1/2,r*.34,1)},o=(d,l,r)=>{for(let b=0;b<4;b++){let S=d+b*r*.12;B(e,v=>{v.beginPath(),v.moveTo(S,l),v.bezierCurveTo(S+r*.12,l-r*.3,S-r*.14,l-r*.6,S+r*.05,l-r*(.8+b%2*.25))},r*.07,r1("#22b56a"),6)}};n(t*.07,a*.96,i*.26,"#ff4f7a"),n(t*.93,a*.97,i*.3,"#ff8a2f"),o(t*.17,a*.96,i*.2),o(t*.8,a*.97,i*.17),w(e,t*.25,a*.955,i*.028,"#8f5cf0"),w(e,t*.72,a*.965,i*.036,"#5a7fd0"),w(e,t*.29,a*.97,i*.018,"#ff6fb0")},live:na(Le,X1(9,(e,t,a,f,i,n,o,d)=>{let l=d%2?1:-1,r=9+o*13,b=((i*t+l*f*(12+o*20))%(t+80)+t+80)%(t+80)-40,S=a*(.24+n*.52)+V(f*.8+d)*9,v=["#ffc21f","#ff6a3f","#46e0ff"][d%3];e.save(),e.globalAlpha=.75,e.translate(b,S),e.scale(l,1),e.fillStyle=F(v,-.2),e.beginPath(),e.moveTo(-r*.8,0),e.lineTo(-r*1.6,-r*.6+V(f*7+d)*r*.2),e.lineTo(-r*1.6,r*.6+V(f*7+d)*r*.2),e.fill(),e.fillStyle=q(e,0,-r*.6,0,r*.6,[[0,F(v,.6)],[.5,b1(c1(v))],[1,F(v,-.4)]]),e.beginPath(),e.ellipse(0,0,r,r*.58,0,0,7),e.fill(),e.fillStyle="#0a0f2c",e.beginPath(),e.arc(r*.55,-r*.1,r*.12,0,7),e.fill(),e.restore()}))},sea:{paint(e,t,a){let f=Q(4),i=a*.5;T1(e,t,a,[[0,"#160f4e"],[.3,"#4a2b9a"],[.5,"#ff8f7a"]]),pe(e,t,i*.7,60,f),Ue(e,t*.82,a*.2,v1(t,a)*.085),P1(e,t*.16,a*.24,v1(t,a)*.1,"#c9b4ff",.8),P1(e,t*.58,a*.12,v1(t,a)*.065,"#b49cf0",.6),e.fillStyle=q(e,0,i,0,a,[[0,"#ff9f86"],[.07,"#8a5fd0"],[.3,"#1f5fc0"],[1,"#071a4e"]]),e.fillRect(0,i,t,a);for(let o=0;o<9;o++){e.fillStyle=`rgba(255,235,200,${.3-o*.028})`;let d=t*(.05+o*.011);e.beginPath(),e.ellipse(t*.82,i+8+o*o*a*.0065,d,2.5+o*.7,0,0,7),e.fill()}let n=(o,d,l,r)=>{e.fillStyle="rgba(4,16,60,.45)",e.beginPath(),e.ellipse(o+l*.1,d+l*.1,l*1.25,l*.2,0,0,7),e.fill(),e.fillStyle=q(e,o,d-l*.36,o,d+l*.1,[[0,"#ffeeb8"],[1,"#c98a3a"]]),e.beginPath(),e.ellipse(o,d,l*1.1,l*.2,0,0,7),e.fill(),e.fillStyle=q(e,o-l*.5,d-l*.4,o+l*.5,d,[[0,"#8df07a"],[.5,"#27a64a"],[1,"#0c5a34"]]),e.beginPath(),e.ellipse(o,d-l*.05,l*.8,l*.24,0,C1,0),e.fill(),ta(e,o-l*.2,d-l*.2,l*1.15,r),ta(e,o+l*.22,d-l*.18,l*.8,-r)};n(t*.12,a*.7,v1(t,a)*.15,1),n(t*.9,a*.78,v1(t,a)*.17,-1),n(t*.62,a*.535,v1(t,a)*.05,1),e1(e,t,a,a*.93,8,.012,1,"#2a7fe0","#0a2a6a",.6),e1(e,t,a,a*.985,8,.015,3,"#3a9cf0","#0c3a86",.7)},live:Na(.54,"#cfe6ff")},rail:{paint(e,t,a){let f=Q(8);T1(e,t,a,[[0,"#12305e"],[.35,"#e0705a"],[.55,"#ffc36a"]]),G1(e,t*.3,a*.42,a*.5,"rgba(255,220,130,.6)"),w(e,t*.3,a*.42,a*.07,"#ffd24a",{shadow:0}),P1(e,t*.72,a*.16,a*.09,"#ffc0a0",.9),P1(e,t*.12,a*.14,a*.06,"#ffb090",.8);let i=(l,r,b,S)=>{e.fillStyle=q(e,l-b,r-b,l+b,r,[[0,F(S,.35)],[.5,b1(c1(S))],[1,F(S,-.4)]]),e.beginPath(),e.moveTo(l-b*1.1,r),e.lineTo(l-b*.1,r-b*1.05),e.lineTo(l+b*1.1,r),e.fill(),e.fillStyle=F(S,-.5),e.beginPath(),e.moveTo(l-b*.1,r-b*1.05),e.lineTo(l+b*1.1,r),e.lineTo(l+b*.15,r),e.lineTo(l+b*.08,r-b*.5),e.fill(),e.fillStyle="#fff4ea",e.beginPath(),e.moveTo(l-b*.1,r-b*1.05),e.lineTo(l+b*.18,r-b*.76),e.lineTo(l+b*.02,r-b*.7),e.lineTo(l-b*.1,r-b*.78),e.lineTo(l-b*.2,r-b*.68),e.lineTo(l-b*.36,r-b*.76),e.fill()};i(t*.12,a*.66,a*.34,"#7a4a8a"),i(t*.86,a*.68,a*.4,"#6a3f86"),i(t*.6,a*.66,a*.26,"#8f5a92"),e1(e,t,a,a*.66,16,.006,1,"#4fb87a","#12503e");let n=a*.8,o=a*.19,d=a*.066;e.save(),e.fillStyle=q(e,0,n,0,a,[[0,"#d98a62"],[1,"#7a3a2a"]]),e.beginPath(),e.rect(-30,n,t+60,a*.3);for(let l=-10;l<t+o;l+=o)e.moveTo(l+d,a*1.1),e.lineTo(l+d,n+a*.09),e.arc(l,n+a*.09,d,0,C1,!0),e.lineTo(l-d,a*1.1),e.closePath();e.fill("evenodd"),e.strokeStyle="rgba(255,225,190,.7)",e.lineWidth=2.5;for(let l=-10;l<t+o;l+=o)e.beginPath(),e.arc(l,n+a*.09,d,0,C1,!0),e.stroke();s1(e,-20,n-a*.02,t+40,a*.045,"#e0905c",{r:.1}),e.restore(),e1(e,t,a,a*.96,10,.01,2,"#3f9a5a","#0a3a2c");for(let l=0;l<9;l++)Re(e,(l<5?l*.045:.8+(l-5)*.055)*t+f()*14,a*(.95+f()*.05),a*(.13+f()*.08),"#1f8a52")},live(e,t,a,f){let i=a*.052,n=f*46%(t+i*22)-i*20,o=a*.78;for(let d=0;d<4;d++){let l=n+d*i*3.5,r=["#2f7dff","#ffc21f","#22c56a","#ff3b4e"][d];if(l>-i*5&&l<t+i*3){for(let b of[.6,2.4])w(e,l+b*i,o-i*.1,i*.3,"#39425e",{shadow:0});if(s1(e,l,o-i*1.75,i*3.1,i*1.6,r,{r:.24}),d<3)for(let b of[.35,1.25,2.15])s1(e,l+b*i,o-i*1.4,i*.62,i*.52,"#ffe9a0",{r:.2,deep:0});else{s1(e,l+i*.3,o-i*2.5,i*.42,i*.85,"#39425e",{r:.2});for(let b=0;b<5;b++)w(e,l+i*.5-b*i*.55-f*24%(i*.55),o-i*2.9-b*i*.3,i*(.22+b*.09),"#e9eefc",{shadow:0})}}}}},candy:{paint(e,t,a){let f=Q(5);T1(e,t,a,[[0,"#3a0f5e"],[.5,"#a02f96"],[1,"#ff7ab0"]]),pe(e,t,a*.5,40,f),P1(e,t*.14,a*.24,a*.12,"#ffc0e4",.9),P1(e,t*.84,a*.16,a*.1,"#ffb0dc",.85),e1(e,t,a,a*.72,26,.005,1,"#d04aa8","#5a1660"),e1(e,t,a,a*.86,18,.007,4,"#ff6fb0","#7a1a66");let i=(o,d,l,r)=>{w(e,o,d,l,r),e.save(),e.beginPath(),e.arc(o,d,l,0,7),e.clip(),e.strokeStyle=F(r,-.4),e.lineWidth=l*.035;for(let b=-4;b<5;b++)e.beginPath(),e.ellipse(o+b*l*.14,d,l*1.05,l*.5,.7,0,7),e.stroke();e.strokeStyle="rgba(255,255,255,.3)";for(let b=-3;b<4;b++)e.beginPath(),e.ellipse(o,d+b*l*.16,l*.5,l*1.05,.9,0,7),e.stroke();e.restore(),w(e,o-l*.3,d-l*.4,1,"#ffffff",{shadow:0})},n=(o,d)=>B(e,l=>{l.beginPath(),l.moveTo(...o[0]),l.bezierCurveTo(...o[1],...o[2],...o[3])},a*.016,r1(d),6);n([[t*.1,a*.9],[t*.25,a*1.05],[t*.2,a*.7],[t*.33,a*.98]],"#23cfe0"),n([[t*.92,a*.86],[t*.75,a*1.02],[t*.86,a*.72],[t*.68,a*.99]],"#ffc21f"),i(t*.09,a*.82,a*.12,"#23cfe0"),i(t*.92,a*.8,a*.14,"#ffc21f"),i(t*.19,a*.92,a*.075,"#8f5cf0"),i(t*.82,a*.93,a*.065,"#ff3b6e")},live:Le},paint:{paint(e,t,a){let f=Q(6);T1(e,t,a,[[0,"#2f63d8"],[1,"#0e2472"]]);for(let n=0;n<16;n++){let o=["#ff3b4e","#ffc21f","#22c56a","#ff7a1f","#a64dff"][n%5];e.globalAlpha=.5,Oa(e,f()*t,a*(.35+f()*.5),a*(.02+f()*.05),o,f),e.globalAlpha=1}Ve(e,t,"#a64dff",a*.13,Q(3),a*.24),Ve(e,t,"#ff3b6e",a*.085,Q(9),a*.2),Ve(e,t,"#ffc21f",a*.04,Q(15),a*.17);let i=(n,o,d,l)=>{e.fillStyle="rgba(4,8,50,.5)",e.beginPath(),e.ellipse(n+d*.15,o+d*.05,d*.75,d*.16,0,0,7),e.fill(),e.fillStyle=q(e,n-d*.5,0,n+d*.5,0,[[0,"#4b587f"],[.2,"#ffffff"],[.42,"#aebbd8"],[.75,"#4b587f"],[1,"#9fb0d8"]]),e.beginPath(),e.roundRect(n-d*.5,o-d,d,d,d*.06),e.fill(),e.fillStyle=q(e,n-d*.5,0,n+d*.5,0,[[0,F(l,-.4)],[.22,F(l,.5)],[.5,b1(c1(l))],[1,F(l,-.5)]]),e.fillRect(n-d*.5,o-d*.7,d,d*.48),e.beginPath(),e.ellipse(n,o-d,d*.5,d*.13,0,0,7),e.fillStyle="#dfe8fb",e.fill(),e.beginPath(),e.ellipse(n,o-d,d*.43,d*.095,0,0,7),e.fillStyle=F(l,.1),e.fill();for(let[r,b]of[[-.3,.5],[-.12,.28],[.2,.42]])B(e,S=>{S.beginPath(),S.moveTo(n+r*d,o-d*.93),S.lineTo(n+r*d,o-d*(.93-b))},d*.11,r1(l),6)};e.fillStyle=q(e,0,a*.84,0,a,[[0,"#3a6fe6"],[1,"#0a1a58"]]),e.fillRect(0,a*.84,t,a),e.fillStyle="rgba(255,255,255,.4)",e.fillRect(0,a*.84,t,2.5),i(t*.1,a*.95,a*.2,"#22c56a"),i(t*.22,a*.97,a*.13,"#ff7a1f"),i(t*.9,a*.96,a*.22,"#ff3b4e"),i(t*.79,a*.98,a*.13,"#ffc21f")},live:Le},meadow:{paint(e,t,a){let f=Q(7);T1(e,t,a,[[0,"#1f8fe0"],[.6,"#bdf0ff"]]),G1(e,t*.8,a*.16,a*.5,"rgba(255,250,200,.75)"),w(e,t*.8,a*.16,a*.075,"#ffd83a",{shadow:0}),P1(e,t*.16,a*.18,a*.11,"#e6f4ff"),P1(e,t*.56,a*.1,a*.07,"#e6f4ff"),P1(e,t*.95,a*.34,a*.08,"#e6f4ff"),e1(e,t,a,a*.6,30,.0045,1,"#8fe06a","#2f9a4a"),e1(e,t,a,a*.74,24,.006,3,"#5fc84f","#157a3c");for(let i=0;i<7;i++){let n=(i<4?i*.06:.78+(i-4)*.08)*t+20,o=Ma(n,a*.74,24,.006,3)+8,d=a*(.08+f()*.04);B(e,l=>{l.beginPath(),l.moveTo(n,o),l.lineTo(n,o-d*.7)},d*.14,N1,5),w(e,n-d*.3,o-d*.85,d*.4,"#2fb84a",{shadow:0}),w(e,n+d*.3,o-d*.8,d*.38,"#2fb84a",{shadow:0}),w(e,n,o-d*1.15,d*.46,"#3ccf5a",{shadow:0})}e1(e,t,a,a*.9,14,.009,5,"#4fc044","#0c5a30",.5);for(let i=0;i<26;i++){let n=f()*t,o=a*(.92+f()*.08),d=a*.011;for(let l=0;l<5;l++)w(e,n+y1(l*1.257)*d*1.2,o+V(l*1.257)*d*1.2,d*.85,["#ff6fa8","#ffffff","#ffc21f"][i%3],{shadow:0});w(e,n,o,d*.8,"#ffb01f",{shadow:0})}for(let[i,n]of[[t*.07,1],[t*.94,-1]])B(e,o=>{o.beginPath(),o.moveTo(i,a*1.01),o.lineTo(i,a*.78)},a*.018,N1,6),e.save(),e.translate(i,a*.79),e.rotate(n*.06),s1(e,-a*.1,-a*.06,a*.2,a*.11,"#ffb52e",{r:.18,shadow:1}),e.fillStyle="#7a2c00",e.font=`800 ${a*.06}px Poppins,sans-serif`,e.textAlign="center",e.textBaseline="middle",e.fillText("!",0,-a*.005),e.restore()},live:X1(9,(e,t,a,f,i,n,o,d)=>{let l=(i*t+f*(14+o*16))%(t+40)-20,r=a*(.3+n*.5)+V(f*2+d)*14,b=$e(V(f*9+d)),S=["#ff7ac0","#ffc21f","#ffffff"][d%3];e.fillStyle=S;for(let v of[-1,1])e.beginPath(),e.ellipse(l+v*5*b,r,6*b+1,8,v*.4,0,7),e.fill();e.fillStyle="#2a1a30",e.fillRect(l-1,r-6,2,12)})},ice:{paint(e,t,a){let f=Q(9);T1(e,t,a,[[0,"#04103a"],[.55,"#0f4a86"],[1,"#5fc8f0"]]),pe(e,t,a*.55,90,f);for(let[n,o,d]of[[.16,"80,255,190",.34],[.24,"110,170,255",.3],[.1,"200,120,255",.22]]){e.save(),e.globalCompositeOperation="lighter";for(let l=-10;l<t+10;l+=5){let r=a*n+V(l*.006+n*30)*a*.05+V(l*.017)*a*.016,b=a*(.2+.07*V(l*.021+n*9));e.fillStyle=q(e,0,r-b*.35,0,r+b,[[0,`rgba(${o},0)`],[.3,`rgba(${o},${d})`],[1,`rgba(${o},0)`]]),e.fillRect(l,r-b*.35,5,b*1.35)}e.restore()}ke(e,t*.1,a*.74,a*.34,f),ke(e,t*.88,a*.75,a*.42,f),ke(e,t*.66,a*.72,a*.2,f),ke(e,t*.32,a*.72,a*.17,f),e.fillStyle=q(e,0,a*.72,0,a,[[0,"#bff0ff"],[.12,"#4fb4e6"],[1,"#0a3a72"]]),e.fillRect(0,a*.72,t,a),e.fillStyle="rgba(255,255,255,.7)",e.fillRect(0,a*.72,t,2);for(let n=0;n<7;n++){let o=(n+f())*t/7,d=a*(.77+f()*.2),l=a*(.06+f()*.1);e.fillStyle="rgba(6,40,90,.35)",e.beginPath(),e.ellipse(o+5,d+9,l,l*.24,0,0,7),e.fill(),e.fillStyle="#8fd4f2",e.beginPath(),e.ellipse(o,d+l*.07,l,l*.24,0,0,7),e.fill(),e.fillStyle="#f4fcff",e.beginPath(),e.ellipse(o,d,l,l*.23,0,0,7),e.fill()}let i=(n,o,d)=>{w(e,n,o-d*.5,d*.46,"#232c4e"),w(e,n,o-d*1.08,d*.32,"#232c4e",{shadow:0}),e.fillStyle="#f4f8ff",e.beginPath(),e.ellipse(n,o-d*.44,d*.28,d*.36,0,0,7),e.fill();for(let l of[-1,1])e.fillStyle="#fff",e.beginPath(),e.arc(n+l*d*.11,o-d*1.12,d*.085,0,7),e.fill(),e.fillStyle="#0a0f2c",e.beginPath(),e.arc(n+l*d*.1,o-d*1.11,d*.045,0,7),e.fill(),e.fillStyle="#ff9a1f",e.beginPath(),e.ellipse(n+l*d*.16,o-d*.03,d*.16,d*.07,0,0,7),e.fill();e.fillStyle="#ffb52e",e.beginPath(),e.moveTo(n-d*.09,o-d*1.02),e.lineTo(n+d*.09,o-d*1.02),e.lineTo(n,o-d*.88),e.fill()};i(t*.06,a*.95,a*.085),i(t*.125,a*.98,a*.065),i(t*.95,a*.96,a*.09)},live:Ra},works:{paint(e,t,a){T1(e,t,a,[[0,"#6a2410"],[1,"#1c0808"]]),G1(e,t*.5,a*1.05,a*.9,"rgba(255,130,30,.5)");for(let n=0,o=0;n<a;n+=a*.075,o++)for(let d=-(o%2)*a*.08;d<t;d+=a*.16)e.fillStyle="rgba(255,170,110,.045)",e.beginPath(),e.roundRect(d+2,n+2,a*.16-4,a*.075-4,4),e.fill();de(e,t*.08,a*.26,a*.17,12),de(e,t*.185,a*.545,a*.12,9,h1,"#7f8bb0"),de(e,t*.05,a*.82,a*.21,14),de(e,t*.93,a*.2,a*.14,10,h1,"#7f8bb0"),de(e,t*.94,a*.62,a*.23,16),de(e,t*.82,a*.92,a*.13,10,h1,"#7f8bb0");let f=[[t*.3,-20],[t*.3,a*.12],[t*.72,a*.12],[t*.72,-20]];B(e,n=>{n.beginPath(),n.moveTo(...f[0]),n.arcTo(...f[1],...f[2],24),n.arcTo(...f[2],...f[3],24),n.lineTo(...f[3])},a*.035,r1("#c0562a"),8),Je(e,t*.5,a*.12,a*.055,a*.05,C1/2)},live:Ia},camp:{paint(e,t,a){let f=Q(12),i=v1(a,t*1.3);T1(e,t,a,[[0,"#050a2c"],[.6,"#1f3f7a"],[1,"#3f7a8a"]]),pe(e,t,a*.6,120,f),Ue(e,t*.14,a*.17,a*.07,"#f4f0ff"),e1(e,t,a,a*.6,34,.005,1,"#24507a","#0c2040",.25);for(let d=0;d<16;d++)Re(e,(d+.5)*t/16+f()*20,a*(.68+f()*.04),i*(.14+f()*.09),"#1a5a5a");e1(e,t,a,a*.74,16,.006,2,"#2a7a52","#0a2f2a",.3);for(let d=0;d<8;d++)Re(e,(d<4?d*.06:.79+(d-4)*.07)*t+f()*10,a*(.86+f()*.06),i*(.26+f()*.12),"#1f9a5a");e1(e,t,a,a*.91,10,.01,4,"#3aa050","#0a3a24",.45);let n=t*.09,o=a*.96;G1(e,n,o-a*.05,a*.32,"rgba(255,150,40,.6)");for(let d of[-.35,.35])B(e,l=>{l.beginPath(),l.moveTo(n-y1(d)*a*.055,o-V(d)*a*.055),l.lineTo(n+y1(d)*a*.055,o+V(d)*a*.055)},a*.022,r1("#8a4a1c"),6)},live:na(ka,(e,t,a,f)=>{let i=t*.09,n=a*.955;for(let[o,d,l]of[[1,"#ff5a1f",0],[.7,"#ffa01f",1.3],[.42,"#ffe98a",2.2]]){let r=a*.1*o*(1+.12*V(f*9+l)),b=a*.034*o*1.2,S=V(f*6+l)*b*.35;e.fillStyle=d,e.beginPath(),e.moveTo(i-b,n),e.bezierCurveTo(i-b*1.5,n-r*.45,i-b*.2+S,n-r*.6,i+S,n-r),e.bezierCurveTo(i+b*.4+S,n-r*.6,i+b*1.5,n-r*.45,i+b,n),e.closePath(),e.fill()}})}};function Oa(e,t,a,f,i,n){e.fillStyle=F(i,0),e.beginPath(),e.arc(t,a,f,0,7),e.fill();for(let o=0;o<7;o++){let d=n()*7,l=f*(1+n()*.7);e.beginPath(),e.arc(t+y1(d)*l,a+V(d)*l,f*(.12+n()*.2),0,7),e.fill()}e.fillStyle="rgba(255,255,255,.6)",e.beginPath(),e.ellipse(t-f*.35,a-f*.4,f*.25,f*.13,-.7,0,7),e.fill()}var{min:_1,max:J,abs:da,floor:Ie,round:le,sin:xa,PI:Xe}=Math,H1=512,ge=514,la=521,_e=525,ia=526,K1=e=>document.querySelector(e);function ca(e){let t=Ae[e.engine],a=oa[t.scene],f=matchMedia("(prefers-reduced-motion:reduce)").matches,i=0,n,o,d,l=document.createElement("canvas"),r=l.getContext("2d"),b=[],S={x:0,y:0,w:1,h:1},v={},$=1,M="",O="",Y="day",I=0,D=0,t1=!1,f1=1,G=0,O1=1,l1=0,i1=!1,y=null,P=null,z=null,u1=!1,E1=1,A1=null,o1="",me="",z1=0,M1=0,Z=0,q1=()=>Ie((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5),J1=s=>[1,3,5].map(u=>parseInt(s.slice(u,u+2),16)),w1=(s,u,A)=>s.map((g,C)=>g+(u[C]-g)*A),Z1=J1("#241a22"),D1=J1(e.paper||"#f7ead0"),R1=J1("#fffaf0");function N(s,u,A){let g=[s/.965,u/.91,A/.8],C=J(...g),U=_1(...g),K=J(s,u,A)-_1(s,u,A);if(C-U<.04||K<.02){let $1=K<.02?s:g[0];return $1>=.99?K<.02?R1:D1:w1(Z1,D1,$1**.92)}let x=J(s,u,A),I1=_1(s,u,A),m1=x-I1,Ce=x===s?((u-A)/m1+6)%6:x===u?(A-s)/m1+2:(s-u)/m1+4,j1=m1/x,Y1=x;j1=j1*.8,Y1=Y1*.9+.04;let x1=$1=>{let je=($1+Ce)%6;return 255*(Y1-Y1*j1*J(0,_1(je,4-je,1)))};return[x1(5),x1(3),x1(1)]}let a1=s=>s<0?null:b[s]||"#000",S1={err(s){me=s,console.error(s)},rect(s,u,A,g,C){r.fillStyle=a1(C),r.fillRect(s,u,A,g)},line(s,u,A,g,C,U){r.strokeStyle=a1(U),r.lineWidth=J(C,Q1()),r.lineCap=C>2?"round":"square",r.beginPath(),r.moveTo(s+.5,u+.5),r.lineTo(A+.5,g+.5),r.stroke()},poly(s,u,A,g){r.beginPath();for(let C=0;C<u;C++)r[C?"lineTo":"moveTo"](s[C*2]+.5,s[C*2+1]+.5);r.closePath(),A>=0&&(r.fillStyle=a1(A),r.fill()),g>=0&&(r.strokeStyle=a1(g),r.lineWidth=Q1(),r.lineJoin="round",r.stroke())},circ(s,u,A,g,C){r.beginPath(),r.arc(s+.5,u+.5,A,0,7),g>=0&&(r.fillStyle=a1(g),r.fill()),C>=0&&(r.strokeStyle=a1(C),r.lineWidth=Q1(),r.stroke())},text(s,u,A,g,C,U,K){r.font=`600 ${g}px Rubik,sans-serif`,r.fillStyle=a1(U),r.textAlign=["left","center","right"][C&3],r.textBaseline=C&256?"middle":"alphabetic",r.fillText(K,s,u+(C&256?g*.05:0))},clip(s,u,A,g){r.save(),r.beginPath(),r.rect(s,u,A,g),r.clip()},unclip(){r.restore()},bnew(s,u){let A=document.createElement("canvas");return A.width=J(1,s),A.height=J(1,u),v[$]=A,$++},bfree(s){delete v[s]},bsave(s,u,A){let g=v[s],C=g.getContext("2d");C.clearRect(0,0,g.width,g.height),C.drawImage(l,-u,-A)},bload(s,u,A){r.drawImage(v[s],u,A)},status(s){M=s}},F1=aa(e.engine,S1,()=>({x:r,k:S.k,t:ee(),C:a1})),Q1=()=>J(1,S.k*1.2|0),ee=()=>o?o._g_tile():32,X=(s,u,A)=>{Z=0,o._g_key(le(s),le(u),A)},H=(s,u,A=[],g=[])=>d(s,u,A,g);function W1(){if(!n||!O)return;let s=n.w,u=n.h,A=u>s,g=u<480,C=n.dpr,U=K1("#tray").offsetHeight||60,K=g?window.GSPass&&!GSPass.own?50:14:A?122:78,x=g?14:U+26,I1=g?U1():16,m1=J(80,s-(g?I1+16+70:32)),Ce=J(80,u-K-x),j1=g?11:20,Y1=o._g_size(le((m1-j1*2)*C),le((Ce-j1*2)*C)),x1=Ie(Y1/1e4),$1=Y1%1e4;l.width=x1,l.height=$1,r=l.getContext("2d"),S={w:x1/C,h:$1/C,k:C,pad:j1},S.x=(g?I1:16)+(m1-S.w)/2,S.y=K+(Ce-S.h)/2,he(),r.fillStyle=b[0],r.fillRect(0,0,x1,$1),o._g_draw(),o1=""}let U1=()=>e.pad?190:112;function he(){let s=o._malloc(2400),u=o._g_colours(s),A=new Float32Array(o.HEAPF32.buffer,s,u*3);b=[];for(let g=0;g<u;g++){let C=(Ae[e.engine]?.tint?.[g]?J1(Ae[e.engine].tint[g]):N(A[g*3],A[g*3+1],A[g*3+2])).map(le);b.push(`rgb(${C})`)}o._free(s)}function V1(s){if(H("g_open","number",["string"],[e.engine]),o._g_presets(),s.startsWith("SAVE")){let u=H("g_load","string",["string"],[s]);if(u)throw new Error(u)}else{let u=H("g_id","string",["string"],[s]);if(u)throw new Error(u);o._g_new()}O=s,ae(),W1()}function ae(){M="",D=0,t1=!1,f1=1,G=0,O1=1,l1=0,i1=!1,y=P=null,z=null,M1=0,Z=0,Se="";let s=/(\d+)(?:x(\d+))?/.exec(O.startsWith("SAVE")?"0":O);z1=0,E1=e.pad==="digits"?e.slug==="filling"?9:e.slug==="solo"&&s[2]?+s[1]*+s[2]:+s[1]:0,u1=!1,h()}function d1(s){if(H("g_open","number",["string"],[e.engine]),o._g_presets(),typeof s=="number")H("g_preset","string",["number","number"],[s,1]);else{let u=H("g_id","string",["string"],[s]);if(u)throw new Error(u)}return o._g_new(),H("g_gameid","string")}let Te=()=>n.level>=0?`${e.ch[n.level/4|0]} ${n.level%4+1}`:Y==="day"?"Today\u2019s puzzle":e.ch[I];function Ne(){D=1,n.shake(.15);let s=n.level<0&&Y==="day";if(s){let A=q1(),g=n.meta;g.day!==A&&(g.streak=g.day===A-1?(g.streak||0)+1:1,g.day=A)}n.meta.n=(n.meta.n||0)+1;let u=1+f1+(G<=3?1:0);n.end({win:!0,stars:u,got:[1,f1,G<=3?1:0],names:["Solved","In one sitting","3 undos or fewer"],title:e.won||"Solved",text:`${s?`${n.meta.streak} day${n.meta.streak>1?"s":""} in a row. `:""}${te(l1)} on the clock${G?`, ${G} undo${G>1?"s":""}`:""}.`,sit:f1,un:G,time:l1,lv:n.level,wait:1300}),n.level<0&&(delete n.meta.stars[-1],n.saveMeta()),u1=!0}let te=s=>`${Ie(s/60)}:${String(Ie(s%60)).padStart(2,"0")}`;function Pe(){n.cardOpen()||D||(D=2,n.sfx("boom"),n.shake(.5),n.card({title:e.lost?.[0]||"Out of moves",html:`<p class="big">${W(e.lost?.[1]||"Take one back, or start this one again.")}</p>`,buttons:[["Take it back",()=>{D=0,L1()},"go"],["Start over",()=>{D=0,k1()}]]}))}function L1(){o._g_undo()&&(G++,X(0,0,117),ce(),n.sfx("drop",.9))}function ie(){o._g_redo()&&(X(0,0,114),ce(),n.sfx("pick"))}function k1(){n.level<0,o._g_restart(),O1=0,ce()}function ce(){D===2&&(D=0),m()}function ve(){n.card({title:"See the answer?",html:'<p class="big">You\u2019ll see how it goes. This puzzle won\u2019t earn stars, and a new go starts it from the beginning.</p>',buttons:[["Keep trying",null,"go"],["Show me",()=>{c()}]]})}let p1=()=>{e.engine==="Mines"&&!o._g_undo()&&j(l.width/2,l.height/2,H1)};function c(){p1(),t1=!0;let s=H("g_solve","string");if(s){n.say(W(s)),t1=!1;return}D=3,setTimeout(()=>{D===3&&O&&n.end({win:!1,stars:0,names:["Solved","In one sitting","3 undos or fewer"],title:"That\u2019s how it goes",text:"Have another go while it\u2019s fresh.",wait:3200}),u1=!0},60)}let E={undo:"M9 5 4 10l5 5M4 10h9a6 6 0 0 1 0 12h-3",redo:"M15 5l5 5-5 5M20 10h-9a6 6 0 0 0 0 12h3",eye:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z"},p=s=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${s}"/></svg>`;function h(){let s=K1("#tray"),u="";if(e.pad){let A=e.pad==="digits"?Array.from({length:E1},(g,C)=>String(C+1)):[...e.pad];u+=`<div class="np n${A.length}">${A.map(g=>`<button class="pk" data-k="${g}">${e.names?.[g]||g}</button>`).join("")}<button class="pk er" data-k="x" aria-label="Rub out">\xD7</button></div>`}u+=`<div class="tr">${e.mark?`<button class="tk mk" data-t="mark" aria-pressed="false">${W(e.mark)}</button>`:""}<button class="tk" data-t="undo" aria-label="Undo">${p(E.undo)}</button><button class="tk" data-t="redo" aria-label="Redo">${p(E.redo)}</button><button class="tk" data-t="eye" aria-label="Show the answer">${p(E.eye)}</button></div>`,s.innerHTML=u,s.className="pz"+(e.pad?" wide":""),m()}function m(){let s=A=>K1(`#tray [data-t=${A}]`);if(!s("undo"))return;s("undo").disabled=!o._g_undo(),s("redo").disabled=!o._g_redo();let u=s("mark");u&&(u.classList.toggle("on",i1),u.setAttribute("aria-pressed",i1))}R();function R(){document.addEventListener("click",s=>{let u=s.target.closest?.("#tray button");!u||k()!=="play"||(u.blur(),u.dataset.k?L(u.dataset.k):u.dataset.t==="undo"?L1():u.dataset.t==="redo"?ie():u.dataset.t==="eye"?ve():(i1=!i1,n.sfx("tap"),m(),e.pad&&P&&j(P[0],P[1],i1?ge:H1)))}),addEventListener("keydown",s=>{k()!=="play"||n.cardOpen()||s.ctrlKey||s.metaKey||s.altKey||(e.pad&&(/^[1-9]$/.test(s.key)||s.key.length===1&&e.pad!=="digits"&&e.pad.includes(s.key.toUpperCase()))?L(s.key.toUpperCase()):(s.key==="Backspace"||s.key==="Delete")&&(s.preventDefault(),e.pad?L("x"):L1()))})}let k=()=>window.game?.mode;function L(s){let u=s==="x"?8:(e.pad==="digits"?s:s.toLowerCase()).charCodeAt(0),A=_();X(0,0,u),A!==_()&&(n.sfx("drop",1.1),i1&&P&&j(P[0],P[1],ge)),m()}let _=()=>H("g_save","string");function j(s,u,A){X(s,u,A),X(s,u,A+6),m()}let g1=s=>[(s.x-S.x)*S.k,(s.y-S.y)*S.k];function n1(s,u){if(D||n.cardOpen())return;let[A,g]=g1(u);if(s!=="hover")if(s==="down"){if(z=null,A<-20*S.k||g<-20*S.k||A>l.width+20*S.k||g>l.height+20*S.k){y=null;return}P=[A,g];let U=u.b===2!==i1&&!!e.mark;y={a:A,b:g,x:A,y:g,k:U?ge:H1,sent:!1,t:0},n.input.touch&&e.mark&&!U||(X(A,g,y.k),y.sent=!0)}else if(y)s==="move"?(y.x=A,y.y=g,!y.sent&&J(da(A-y.a),da(g-y.b))>9*S.k&&(X(y.a,y.b,y.k),y.sent=!0),y.sent&&X(A,g,y.k+3)):(y.sent||X(y.a,y.b,y.k),X(s==="cancel"?y.a:A,s==="cancel"?y.b:g,y.k+6),y=null,n.sfx("tap",1.2),m());else return}function ra(s){l1+=s,Z+=s,y&&!y.sent&&(y.t+=s)>.42&&(y.k=ge,y.sent=!0,X(y.a,y.b,ge),navigator.vibrate?.(12),n.sfx("pick")),sa(s),o._g_tick(s);{let A=o._g_timer();We&&!A&&!y&&e.engine!=="Mines"&&o._g_draw(),We=A}let u=o._g_state();!D&&!t1&&(u===1&&!y?Ne():(u===-1||/DEAD!/.test(M))&&!y&&l1>.1&&Pe()),(l1*4|0)!==((l1-s)*4|0)&&(n.hud(`<div class="chip">${Te()}</div>${M&&e.status?.(M)?`<div class="chip s">${W(e.status(M))}</div>`:`<div class="chip s">${te(l1)}</div>`}`),m())}let be={};function sa(s){let u=n.input;for(let[A,g]of[["up",0],["down",1],["left",2],["right",3]]){let C=u.hit(A);if(u.held[A]?(be[A]=(be[A]||0)+s,be[A]>.38&&(C=!0,be[A]-=.09)):be[A]=0,e.hand){if(u.held[A]){z=z||{x:l.width/2,y:l.height/2,on:!1};let U=s*l.width*.42;z.x=J(0,_1(l.width,z.x+(g===3?U:g===2?-U:0))),z.y=J(0,_1(l.height,z.y+(g===1?U:g===0?-U:0))),z.on&&X(z.x,z.y,H1+3)}}else C&&X(0,0,la+g)}if(u.pad&&e.pad){let A=K1("#tray .np")?.children.length||1;u.hit("rb")&&(z1=(z1+1)%A,He()),u.hit("lb")&&(z1=(z1+A-1)%A,He()),u.hit("a")&&L(K1("#tray .np").children[z1].dataset.k),u.hit("b")&&X(0,0,_e)}else e.hand?(z&&(u.held.a&&!z.on&&(z.on=!0,X(z.x,z.y,H1)),!u.held.a&&z.on&&(z.on=!1,X(z.x,z.y,H1+6),m())),u.hit("a"),u.hit("b")):(u.hit("a")&&(X(0,0,_e),n.sfx("tap"),m()),u.hit("b")&&(X(0,0,ia),m()));u.hit("c")&&L1(),u.hit("d")&&ie()}let He=()=>[...K1("#tray .np").children].forEach((s,u)=>s.classList.toggle("on",u===z1)),ne={},We=0,fe=0,re=0,se=null,Oe=0;function Sa(s){let u=n.w,A=n.h,g=n.dpr;fe=re=0,Oe?fe=u*Oe-S.x-S.w/2:s&&(u>A?fe=J(0,u*(A<480?.72:.69)-S.x-S.w/2):re=J(64,A*.2-S.h/2)-S.y);let C=[u,A,g,S.x,S.w,fe,re,O].join();if(o1===C)return;o1=C,A1=document.createElement("canvas"),A1.width=u*g,A1.height=A*g;let U=A1.getContext("2d");U.setTransform(g,0,0,g,0,0),a.paint(U,u,A);let K=U.createRadialGradient(u/2,A/2,Math.min(u,A)*.42,u/2,A/2,Math.max(u,A)*.72);K.addColorStop(0,"rgba(4,4,30,0)"),K.addColorStop(1,"rgba(4,4,30,.4)"),U.fillStyle=K,U.fillRect(0,0,u,A);let x=S.pad,I1={x:S.x+fe-x,y:S.y+re-x,w:S.w+x*2,h:S.h+x*2};se=document.createElement("canvas"),se.width=A1.width,se.height=A1.height;let m1=se.getContext("2d");m1.setTransform(g,0,0,g,0,0),Ze(m1,I1.x,I1.y,I1.w,I1.h,A<480?9:14,{a:b[0],b:b[0]})}function ua(s,u,A){if(!O){s.fillStyle="#241a22",s.fillRect(0,0,n.w,n.h);return}if(A.mode==="end"&&o._g_tick(_1(.05,u)),Sa(A.mode==="menu"),s.drawImage(A1,0,0,n.w,n.h),f||(i+=u),s.save(),a.live(s,n.w,n.h,i),s.restore(),s.drawImage(se,0,0,n.w,n.h),s.drawImage(l,S.x+fe,S.y+re,S.w,S.h),z&&e.hand){let g=S.x+z.x/S.k,C=S.y+z.y/S.k;s.lineWidth=6,s.strokeStyle="#1d1219",s.beginPath(),s.arc(g,C,z.on?11:16,0,7),s.stroke(),s.lineWidth=3,s.strokeStyle="#ffd23f",s.stroke()}y&&!y.sent&&y.t>.12&&(s.strokeStyle="#ffd23f",s.lineWidth=5,s.beginPath(),s.arc(S.x+y.a/S.k,S.y+y.b/S.k,34,-Xe/2,-Xe/2+Xe*2*y.t/.42),s.stroke())}let Se="",B1=[],Be=()=>{p1(),H("g_solve","string"),Se=H("g_text","string")||"?",X(0,0,117),o._g_tick(1);let s=ee(),u=s*3/2|0;B1=[],Se.replace(/\n+$/,"").split(`
`).forEach((A,g)=>[...A].forEach((C,U)=>{C!=="*"&&B1.push([u+U*s+s/2,u+g*s+s/2])}))},Ea=()=>{for(let s=0;s<12&&B1.length;s++){let[u,A]=B1.pop();o._g_state()===0&&j(u,A,H1)}B1.length||(Se="")};function Aa(s){if(D===2){D=0,L1();return}if(D)return;M1++;let u=Q(s.seed*977+M1);if(M1<60+(1-s.s)*900){if(M1%22===0){let A={x:S.x+u()*S.w,y:S.y+u()*S.h,b:0};n1("down",A),u()<.5&&n1("move",{x:S.x+u()*S.w,y:S.y+u()*S.h,b:0}),n1("up",A),e.pad&&u()<.6&&L(K1("#tray .np").children[u()*E1|0].dataset.k)}return}if(!(M1%6)){if(e.engine==="Mines"){Se===""?Be():Ea();return}if(e.finish){e.finish({E:o,g:H,key:X,bd:l,B:S,pointer:n1,SEL:_e,CU:la,bot:M1,click:j});return}if(!t1){p1(),t1=!0;let A=H("g_solve","string");A&&console.error("solve: "+A),o._g_tick(1),t1=!1}}}let pa=e.lv.flatMap((s,u)=>s.map(()=>({chapter:e.ch[u]})));n=new xe({slug:e.slug,name:e.name,hook:e.hook,material:"gloss",vars:{t1:t.hue[0],t2:t.hue[1],go1:t.hue[0],go2:t.hue[1]},what:"a puzzle game",how:[...e.how,...e.mark?[`On a touch screen, hold your finger on a square for \u201C${e.mark}\u201D.`]:[],"Three stars: solve it, in one sitting, with 3 undos or fewer. The clock is only there for you."],controls:[[e.act||"Play","Left click or drag","Tap or drag","A"],...e.mark?[[e.mark,"Right click","Hold, or the button","B"]]:[],["Move around","Arrow keys","","D-pad"],...e.pad?[[e.pad==="digits"?"Numbers":"Choose",e.pad==="digits"?"1|9":[...e.pad].join("|"),"Buttons below","LB|RB"]]:[],["Undo, redo","U|Y","Buttons below","X|Y"],["Pause","Esc","Pause button","Start"]],keys:{" ":"b",u:"c",y:"d"},music:e.music??{beat:680},levels:pa,spotName:s=>s<0?"your puzzle":null,step:ra,draw:ua,pointer:n1,robot:Aa,resize(){o&&W1()},menu:[{name:"Today\u2019s puzzle",icon:"M4 6h16v14H4zM4 10h16M8 3v5M16 3v5",go(){Y="day",u1=!0,n.start(-1)}},{name:"New ones for ever",icon:"M4 4h7v7H4zM13 13h7v7h-7zM13 4h7v7h-7zM4 13h7v7H4z",go(){n.card({title:"How big?",buttons:[...e.ch.map((s,u)=>[s,()=>{Y="rnd",I=u,u1=!0,setTimeout(()=>n.start(-1),0)},""]),["Not now",null,""]]})}}],challenges:[{t:"Solve 5 puzzles",if:(s,u)=>(u.n||0)>=5},{t:"Solve one without a single undo",if:s=>s.win&&s.un===0&&s.lv>=4},{t:`Finish every \u201C${e.ch[2]}\u201D level`,if:(s,u)=>[8,9,10,11].every(A=>u.stars[A])},{t:"Come back 3 days in a row for today\u2019s puzzle",if:(s,u)=>(u.streak||0)>=3},{t:"Three stars on all of the last chapter",if:(s,u)=>[20,21,22,23].every(A=>u.stars[A]===3)}],async init(s){await new Promise((u,A)=>{if(window.GSPuzzles)return u();let g=document.createElement("script");g.src="engine/puzzles.js",g.onload=u,g.onerror=()=>A(new Error("engine")),document.head.append(g)}),o=await window.GSPuzzles({H:F1,locateFile:u=>"engine/"+u}),d=o.ccall,V1(e.lv[0][0]),window.puz={film(u){let A=e.engine==="Mines",g=A?.3:e.engine==="Flood"?.62:.42;if(!(u<1.1)){if(!ne.on){if(ne.on=u,A){Be();let C=[l.width/2,l.height/2];B1.sort((U,K)=>Math.hypot(K[0]-C[0],K[1]-C[1])-Math.hypot(U[0]-C[0],U[1]-C[1]))}else H("g_solve","string");ne.n=0}if(u-ne.on>ne.n*g)if(ne.n++,A){let C=H("g_text","string").split(`
`),U=ee(),K=U*3/2|0,x;for(;(x=B1.pop())&&C[(x[1]-K)/U|0]?.[(x[0]-K)/U|0]!=="?";);x&&(j(x[0],x[1],H1),n.sfx("tap"))}else X(0,0,ia)}},shift(u){Oe=u},E:o,g:H,P:e,get B(){return S},get loaded(){return O},snap:_}},start(s){let u=!u1&&O&&s<0;s>=0?V1(e.lv[s/4|0][s%4]):Y==="day"?V1(e.day[q1()%e.day.length]):u?(o._g_restart(),ae(),W1()):(d1(e.pre[I]),V1(_())),u1=!1},state(){return D===1||D===3||!O?null:{v:_(),k:Y,rp:I,sit:0,un:G,time:le(l1),id:O.startsWith("SAVE")?"0":O,m:i1?1:0}},load(s){if(typeof s.v!="string"||s.v.length<20||typeof s.id!="string"||!s.id||(H("g_open","number",["string"],[e.engine]),o._g_presets(),H("g_load","string",["string"],[s.v])))return!1;O=s.id,Y=s.k==="rnd"?"rnd":"day",I=_1(5,J(0,s.rp|0)),ae(),f1=0,G=J(0,s.un|0),l1=J(0,+s.time||0),i1=!!s.m&&!!e.mark,W1(),m()},status:()=>n.level<0?Y==="day"?"You\u2019re in the middle of today\u2019s puzzle.":"You\u2019re in the middle of one.":`You\u2019re on ${Te()}.`,nice:()=>!y&&Z>1,demo(){u1=!0}});let ga=n.pause;return n.pause=()=>{window.game?.mode==="play"&&(f1=0),ga()},n.boot(),n}var ba={lv:[[`SAVEFILE:41:Simon Tatham's Portable Puzzle Collection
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
`]};ca({slug:"knot-again",engine:"Untangle",name:"Knot Again",hook:"Move the dots until no lines cross.",material:"chalk",ink:["#ffe27a","#24443c"],paper:"#fff3d6",pre:["6","9","13","18","24","30"],ch:["Shoelace","Headphones","Garden hose","Fishing net","Spaghetti","The box of cables"],how:["Drag a dot and its lines come with it.","Keep going until no two lines cross.","Start with the dots that have the most lines, and give them room."],act:"Move a dot",hand:1,won:"Not a knot left",...ba});
