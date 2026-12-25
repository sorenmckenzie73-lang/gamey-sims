#!/usr/bin/env python3
"""Turn games/<name>/main.js into something you can play.
  python3 core/make.py light-work                 out/light-work.html   one file, works offline, good for selling or sharing
  python3 core/make.py light-work --site ~/gamey-sims   puts it on the Gamey Sims website (free minute, pass, record button)
games/<name>/game.json: {"title","slug","tag","hook","category","tags","material","short"}"""
import sys,os,re,json,base64,subprocess,shutil,datetime
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
def b64(p,m):return f'data:{m};base64,'+base64.b64encode(open(p,'rb').read()).decode()
def bundle(name,out):subprocess.run([R+'node_modules/.bin/esbuild',f'{R}games/{name}/main.js','--bundle','--format=esm','--minify','--target=es2022','--loader:.json=json','--loader:.glsl=text','--outfile='+out,'--log-level=error'],check=True)
def css():return ''.join(open(R+'core/'+f).read() for f in('base.css','skin.css','kit.css'))
MATS=('panel','plate','btn','go','gold','small','amber','paper');VAR={'gold':'gold2'}
def one(name):
    g=json.load(open(f'{R}games/{name}/game.json'));os.makedirs(R+'out',exist_ok=True);bundle(name,'/tmp/_g.js');m=g['material']
    s=css();s=re.sub(r'url\(\.\./fonts/([\w-]+\.woff2)\)',lambda q:'url('+b64(R+'core/fonts/'+q[1],'font/woff2')+')' if os.path.exists(R+'core/fonts/'+q[1]) else 'url()',s)
    v=''.join(f"--{VAR.get(k,k)}:url({b64(f'{R}core/ui/{m}-{k}.webp','image/webp')});" for k in MATS)
    js=open('/tmp/_g.js').read().replace('</script','<\\/script')
    h=f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>{g['title']}</title><meta name="description" content="{g['tag']}"><meta name="theme-color" content="#2a1a14"><style>{s}.gm[data-mat]{{{v}}}</style></head><body class="gm" data-mat="{m}"><noscript>This game needs JavaScript.</noscript><script type="module">{js}</script></body></html>'''
    
    if g.get('pack'):shutil.copytree(f"{R}core/packs/{g['pack']}",f"{R}out/pack/{g['pack']}",dirs_exist_ok=True);print('needs the pack folder beside it and a web address (3D models do not load from a double-clicked file)')
    p=f"{R}out/{g['slug']}.html";open(p,'w').write(h);print(p,len(h)//1024,'KB');return p
def site(name,S):
    g=json.load(open(f'{R}games/{name}/game.json'));S=os.path.expanduser(S).rstrip('/')+'/';sl=g['slug'];bundle(name,f'{S}engine/{sl}.js');shutil.copy(R+'core/kit.css',S+'css/kit.css')
    if os.path.exists(f'{R}games/{name}/cover.jpg'):shutil.copy(f'{R}games/{name}/cover.jpg',f'{S}covers/{sl}.jpg')
    elif not os.path.exists(f'{S}covers/{sl}.jpg'):print('NO COVER: save an 800x450 picture of real play as games/%s/cover.jpg'%name)
    
    if g.get('pack'):shutil.copytree(f"{R}core/packs/{g['pack']}",f"{S}engine/{g['pack']}",dirs_exist_ok=True)
    c=json.load(open(S+'catalog.json'));c.setdefault('skins',{})[sl]=g['material'];U=c['site']['url']
    if not any(q['slug']==sl for q in c['games']):c['games'].insert(0,{'slug':sl,'title':g['title'],'tagline':g['tag'],'category':g['category'],'tags':g['tags'],'file':sl+'.html','thumb':f'covers/{sl}.jpg','free':'First minute free','date':datetime.date.today().isoformat(),'short':g['short']})
    json.dump(c,open(S+'catalog.json','w'),ensure_ascii=False,indent=1)
    T=open(S+'tools/game.html').read();h=T[:T.index('<body')]
    for k,v in(('title',g['title']),('tag',g['tag']),('hook',g['hook']),('url',U),('slug',sl)):h=h.replace('{{'+k+'}}',v)
    open(S+sl+'.html','w').write(h.replace('</head>','<link rel="stylesheet" href="css/kit.css"></head>')+f'''<body class="gm"><noscript><p>{g['title']} needs JavaScript.</p></noscript>
<script type="module">if(!GSPass.blocked)try{{await import('./engine/{sl}.js');}}catch(e){{console.error(e);document.body.insertAdjacentHTML('beforeend','<p style="position:fixed;inset:auto 0 40%;text-align:center;color:#fff">The game didn’t load. Check your connection and refresh.</p>');}}</script></body></html>
''')
    F=f'{S}tools/factory/kit/';os.makedirs(F+'games',exist_ok=True)
    for f in('kit.js','kit.css','make.py','test30.py','shots.py'):shutil.copy(R+'core/'+f,F+f)
    [shutil.copytree(f'{R}games/{q}',F+'games/'+q,dirs_exist_ok=True) for q in(name,'_puzzle') if os.path.isdir(f'{R}games/{q}')];subprocess.run(['node','tools/build.mjs'],check=True,cwd=S);print('On the site as',sl+'.html. Look at it, run the tests with --site, then publish.')
if __name__=='__main__':
    if '--site' in sys.argv:site(sys.argv[1],sys.argv[sys.argv.index('--site')+1])
    else:one(sys.argv[1])
