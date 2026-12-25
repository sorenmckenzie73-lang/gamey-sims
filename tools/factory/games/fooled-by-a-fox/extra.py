# every tent played with real clicks: caught falling for it, praised for thinking, told what you actually did, and your own numbers kept
def extra(g,J,fail,note):
    J("window.kitNoAsk=1;Object.assign(game.K.meta,{dn:0,best:{},tr:{},log:{},cal:{}});game.K.menu();game.K.start(0)");g.wait_for_timeout(200);g.click('[data-c=go]');g.wait_for_timeout(80)
    # tent 1 honestly: feed toys, split the options, name the rule
    for r in range(3):
        k=0
        while k<J("fox.q.N"):
            i=J("""(()=>{const z=fox.q,ts=fox.s.a.ts||[],f=(r,x)=>(r.c===undefined||r.c===x.c)&&(r.s===undefined||r.s===x.s)&&(r.z===undefined||r.z===x.z)&&(r.not===undefined||r.not!==x.c);let O=z.O.filter(r=>ts.every(i=>f(r,z.T[i])===f(z.O[z.ans],z.T[i])));window._O=O.map(r=>z.O.indexOf(r));if(O.length<2)return -1;let b=99,B=-1;z.T.forEach((x,i)=>{if(ts.includes(i))return;const a=O.filter(r=>f(r,x)).length,m=Math.max(a,O.length-a);if(m<b){b=m;B=i}});return B})()""")
            if i<0:break
            g.click(f'[data-x="{i}"]');g.wait_for_timeout(40);k+=1
        J("""(()=>{const z=fox.q,ts=fox.s.a.ts||[],f=(r,x)=>(r.c===undefined||r.c===x.c)&&(r.s===undefined||r.s===x.s)&&(r.z===undefined||r.z===x.z)&&(r.not===undefined||r.not!==x.c);window._O=z.O.map((r,i)=>i).filter(i=>ts.every(t=>f(z.O[i],z.T[t])===f(z.O[z.ans],z.T[t])))})()""")
        i=J("_O[0]");J("_O.length")==1 or fail.append('clever testing leaves it open');g.click(f'.op [data-i="{i}"]');g.wait_for_timeout(60);J("fox.s.m.ok") or fail.append('right rule marked wrong');'Got him' in g.inner_text('#tray') or fail.append('no praise');g.click('[data-c=next]');g.wait_for_timeout(60)
    g.wait_for_timeout(1000);J("game.mode")=='end' and J("game.K.meta.best[0]")==3 or fail.append('perfect game not 3 stars');note.append('beat the Yes Machine by clicking, only by testing properly')
    # the other four, fooled then not
    J("fox.seed(36)")
    J("fox.to(6)");a=J("fox.q.a");n=J("fox.q.n");g.locator('[data-c=say]').is_disabled() or fail.append('can guess before touching the slider')
    import math
    def slide(v):g.locator('#gs').fill(str(round(math.log(v/4)/math.log(200)*1000)));g.wait_for_timeout(30);g.click('[data-c=say]');g.wait_for_timeout(50)
    slide((a+n)/2 if abs((a+n)/2-n)>n*.25 else a);J("fox.s.m.fool") or fail.append('not caught by the wheel');'dragged you' in g.inner_text('#tray') or fail.append('not told about the pull');g.click('[data-c=next]');g.wait_for_timeout(50);slide(J("fox.q.n"));J("fox.s.m.ok") or fail.append('right count marked wrong')
    J("fox.to(12)");b=J("fox.L.findIndex(q=>q.ans!==0)");J(f"fox.to(12,{b})");g.click('.op [data-i="0"]');g.wait_for_timeout(50);J("fox.s.m.fool") and 'gone whichever' in g.inner_text('#tray') or fail.append('sunk cost not caught')
    J("fox.to(18)");w=J("fox.L.findIndex(q=>q.trap!==q.ans)");J(f"fox.to(18,{w})");g.click(f'.op [data-i="{J("fox.q.trap")}"]');g.wait_for_timeout(50);J("fox.s.m.fool") and 'luck' in g.inner_text('#tray') or fail.append('small numbers not caught')
    J("fox.to(24);fox.s.t=0;fox.s.sh=0;fox.tray()");g.locator('.sd').count()==0 or fail.append('can answer before looking');J("for(let i=0;i<200;i++)game.tick(1)");g.wait_for_timeout(50);x=J("fox.q.ans");g.click(f'.sd [data-i="{1-x}"]');g.wait_for_timeout(40);g.click('[data-s="100"]');g.wait_for_timeout(50);J("fox.s.m.fool") or fail.append('being too sure not caught');g.click('[data-c=next]');J("for(let i=0;i<200;i++)game.tick(1)");g.wait_for_timeout(50);x=J("fox.q.ans");g.click(f'.sd [data-i="{1-x}"]');g.wait_for_timeout(40);g.click('[data-s="50"]');g.wait_for_timeout(50);J("fox.s.m.ok") or fail.append('honest coin toss punished');note.append('all four other tricks catch you and say how')
    # once the covers are down the picture must not change with what's under them
    vis=J("(()=>{const V=fox.V(),r=V.r,gl=r.getContext(),shot=()=>{const T0=V.t;game.cfg.draw(0,0,{mode:'play',shake:0});V.t=T0;const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight,b=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,b);return b};fox.to(24);fox.s.sh=1;for(let i=0;i<4;i++)game.cfg.draw(0,.05,{mode:'play',shake:0});const heaps=[];V.s.traverse(o=>{if(o.isInstancedMesh&&o.parent&&o.parent.pick!==undefined)heaps.push(o)});const a=shot();heaps.forEach(o=>o.visible=false);const c=shot();heaps.forEach(o=>o.visible=true);let n=0;for(let i=0;i<a.length;i+=4)if(Math.abs(a[i]-c[i])+Math.abs(a[i+1]-c[i+1])>60)n++;return [heaps.length,n]})()")
    vis[0]==2 and vis[1]<40 or fail.append(f'you can see under the covers {vis}');note.append('nothing shows under the covers')
    J("JSON.stringify([game.K.meta.cal[100][0]>0,Object.keys(game.K.meta.log).length])")=='[true,5]' or fail.append('numbers not kept');J("game.K.menu()");g.wait_for_timeout(60);g.click('text=fooling who');g.wait_for_timeout(80);'Got you' in g.inner_text('#card') or fail.append('no numbers shown');J("document.querySelector('#card').hidden=true")
    # losing sends you back in with new rounds
    J("fox.seed(0);game.K.meta.tr={};game.K.start(0)");q0=J("JSON.stringify(fox.L)");J("fox.s.ph='ask';let k=0;while(game.mode==='play'&&k++<9){fox.ans(false);fox.next()}");g.wait_for_timeout(1000);J("game.K.meta.dn")==0 or J("game.K.meta.best[0]")>0 or fail.append('losing moves you on');J("game.K.start(0)");J("JSON.stringify(fox.L)")!=q0 or fail.append('same rounds again')
    J("fox.seed(36);game.K.start(0)");J("fox.s.l")==36 or fail.append('nothing after the ending')
