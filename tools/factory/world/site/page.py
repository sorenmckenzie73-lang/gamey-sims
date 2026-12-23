import json,subprocess,os,sys
W='/home/claude/fac/world/';S='/home/claude/site/';sys.path.insert(0,W+'site');from extra import X
F=lambda f:open(W+f).read()
js='\n'.join(F(f) for f in('src/art_base.js','src/art2.js','site/sim.js','site/game.js')).replace("'use strict';\n",'')
open('/tmp/world.js','w').write('{\n'+js+'\n}\n');subprocess.run(['npx','esbuild','/tmp/world.js','--minify','--target=es2022','--outfile='+S+'engine/world.js','--log-level=error'],check=True,cwd='/home/claude/fac')
open(S+'css/world.css','w').write(F('site/game.css')+F('site/skin.css'))
for a,b in(('pixelify-sans/package/files/pixelify-sans-latin-600-normal','pixelify-sans-600'),('pixelify-sans/package/files/pixelify-sans-latin-700-normal','pixelify-sans-700'),('PressStart','press-start')):open(S+f'fonts/{b}.woff2','wb').write(open(W+f'fonts/{a}.woff2','rb').read())
open(S+'fonts/OFL-Pixelify.txt','w').write(F('fonts/pixelify-sans/LICENSE'))
U='https://sorenmckenzie73-lang.github.io/gamey-sims/'
FILL={'dino':('#7d5438','#ffd23f'),'ocean':('#264f63','#ffd98a'),'town':('#355a70','#ffd86a')}
for k,x in X.items():
    p=json.loads(subprocess.run(['node','-e',f"process.stdout.write(JSON.stringify(eval(require('fs').readFileSync('{W}src/packs/{k}.js','utf8'))))"],capture_output=True,text=True,check=True).stdout);p.update({a:x[a] for a in('slug','count','unlock','goals')});p['by']='Gamey Sims'
    ids={a['id'] for a in p['assets']};assert set(x['unlock'])<=ids,set(x['unlock'])-ids
    n=p['name'];I=lambda q:f"--i{q}:url(../img/ui/px{k}-{q}.webp)";d=x['desc']+' Play in your browser. The first minute is free.'
    h=f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>{n} | Gamey Sims</title><meta name="description" content="{d}"><link rel="canonical" href="{U}{x['slug']}.html"><meta name="theme-color" content="{p['theme']['bg']}"><link rel="icon" href="img/logo.svg" type="image/svg+xml"><meta property="og:title" content="{n}: {x['hook']}"><meta property="og:description" content="{x['desc']}"><meta property="og:image" content="{U}covers/{x['slug']}.jpg"><meta name="twitter:card" content="summary_large_image"><!--gs--><script src="js/pass.js"></script><link rel="stylesheet" href="css/world.css"><style>:root{{--fill:{FILL[k][0]};--t1:{FILL[k][1]};{';'.join(f"--i{q}:url(../img/ui/px{k}-{q}.webp)" for q in('panel','btn','go','gold','small','plate','paper'))}}}</style></head><body class="px" data-mat="px{k}">
<div id="app"><div id="stage"><canvas id="cv" aria-label="The world. Pick something below, then tap here to add it."></canvas>
<div id="feed" aria-live="polite"></div><canvas id="map" height="24" aria-hidden="true"></canvas><div id="coach" role="status"></div>
<div id="hud"><button class="chip" id="menu" aria-label="Menu">Menu</button><div class="chip px" id="year"><span></span><i><b></b></i></div><div class="chip" id="meters"></div><div class="chip" id="ctl"></div></div><div id="tip"></div>
<div class="ov on" id="title"><div class="sign"><h1></h1><p class="big"></p><button class="btn go big" id="cont" hidden></button><button class="btn big" id="play">Play</button><p id="fst">First minute free</p><button class="btn" id="free">Free build</button><button class="btn" id="showalbum"></button><button class="btn" id="showgoals"></button><button class="btn" id="showhelp">How to play</button><button class="btn" id="showcode">Challenge a friend</button><button class="btn" id="haskey">I have a key</button><a id="brand" href="./"><img src="img/logo.svg" alt="" width="32" height="32">Gamey Sims</a></div></div></div>
<div id="tray"><div id="bar"><div id="tabs"></div><div id="en"><span>Energy</span><i><b></b></i><strong></strong></div></div><div id="cards"></div><div id="say"></div></div>
<div class="ov sheet" id="end"><div class="box" role="dialog" aria-modal="true" aria-label="How your world ended"></div></div><div class="ov sheet" id="sheet"><div class="box" role="dialog" aria-modal="true"></div></div></div>
<noscript>This game needs JavaScript. Turn it on in your browser and load the page again.</noscript>
<script type="application/json" id="pack">{json.dumps(p,ensure_ascii=False).replace('<',chr(92)+'u003c')}</script><script src="engine/world.js"></script></body></html>
'''
    open(S+x['slug']+'.html','w').write(h)
