"""Keeps the blog shelf, and checks and packages a post.
python3 -I blogtool.py --games SITE_FOLDER      refresh the list of games, prices and shelves from the website's code
python3 -I blogtool.py --next SHELF             which idea to write now
python3 -I blogtool.py --used SHELF             what earlier posts used, so that the next is different
python3 -I blogtool.py --deal SHELF             a game, reader, kind and opening used least
python3 -I blogtool.py --new IDEAS SHELF        add ideas, one a line: kind|reader|game,game|title|question|angle
python3 -I blogtool.py --human POST.md          how human the prose reads
python3 -I blogtool.py POST_FOLDER SHELF        check post.json and post.md, then write out/ and the shelf line
Formats: references/file-formats.md"""
import html,json,os,random,re,shutil,subprocess,sys
HERE=os.path.dirname(os.path.abspath(__file__));AS=os.path.join(HERE,'..','assets');REF=os.path.join(HERE,'..','references')
def games():return json.load(open(os.path.join(AS,'games.json'),encoding='utf8'))
def shelf(p):return [json.loads(l) for l in open(p,encoding='utf8') if l.strip()] if os.path.exists(p) else []
def save(p,L):open(p,'w',encoding='utf8').write(''.join(json.dumps(x,ensure_ascii=False)+'\n' for x in L))
STOP=set('that this with your from have what when they them then than into over just will would could does which about there their were been being most more some only every game games gamey sims make makes made'.split())
key=lambda t:{w.rstrip('s') for w in re.findall(r'[a-z]{4,}',str(t).lower()) if w not in STOP}
near=lambda a,b:len(a&b)/max(1,min(len(a),len(b)))
idea=lambda o:key(' '.join(str(o.get(k,'')) for k in('title','question','angle')))
slugify=lambda t:re.sub(r'-+','-',re.sub(r"[^a-z0-9]+",'-',re.sub(r"['\u2019]",'',t.lower()))).strip('-')[:60].strip('-')
def kinds():return re.findall(r'^\*\*(.+?)\.\*\*',open(os.path.join(REF,'post-kinds.md'),encoding='utf8').read(),re.M)
def options(head):
    t=open(os.path.join(REF,'post-kinds.md'),encoding='utf8').read().split('## '+head)[1];return [x.strip() for x in t.split('\n')[1].split('/')]
def readers():
    t=open(os.path.join(REF,'gamey-sims.md'),encoding='utf8').read();R={}
    for m in re.finditer(r'^\| ([^|]+) \| [^|]+ \| ([^|]+) \|$',t,re.M):
        if m[1]!='Reader':R[m[1].strip()]=re.findall(r'[a-z]+(?:-[a-z]+)+',m[2])
    return R
STOCK=r"let'?s dive|dive in(?:to)?\b|delve|game.?changer|unlock(?:ing)? (?:the|your)|elevate your|take (?:it|your \w+) to the next level|in today'?s|fast-paced|whether you'?re an?\b|here'?s the thing|the best part\?|look no further|in conclusion|final thoughts|key takeaways?|at the end of the day|a testament to|tapestry|navigat(?:e|ing) the|world of|treasure trove|buckle up|you won'?t believe|harness|seamless|robust|vibrant|embark|ever wondered|say goodbye to|the power of|it'?s worth noting|when it comes to|hidden gem|must-have|perfect for (?:anyone|everyone)|fun and (?:addictive|engaging)"
def plain(md):
    t=re.sub(r'^!\[.*$','',md,flags=re.M);t=re.sub(r'\{\{\w+\}\}','',t);t=re.sub(r'\[([^\]]+)\]\([^)]+\)',r'\1',t);return re.sub(r'[*_`]|^> ','',t,flags=re.M)
def meter(md):
    t=plain(md);body='\n'.join(l for l in t.split('\n') if not l.startswith('#'));W=max(1,len(body.split()));k=1000/W;c=lambda p,f=re.I:len(re.findall(p,body,f))
    par=[p for p in re.split(r'\n\s*\n',body) if p.strip() and not re.match(r'\s*(?:[-]|\d+\.) ',p)];sent=[s for s in re.split(r'(?<=[.!?])["\u201d]?\s+',body) if s.split()];L=[len(s.split()) for s in sent] or [1];m=sum(L)/len(L);sd=(sum((x-m)**2 for x in L)/len(L))**.5
    heads=re.findall(r'^##+ (.+)$',t,re.M);out=[]
    print('HOW HUMAN IT READS (rates per 1,000 words unless it is a share)')
    def row(n,v,lo,hi,hard,tip):
        off=v<lo or v>hi;h=hard and v>hi*hard
        print(f"  {'FIX ' if h else 'look' if off else 'ok  '} {n}: {v:.1f} ({'up to '+str(hi) if not lo else str(lo)+' or more' if hi>900 else str(lo)+' to '+str(hi)})"+(f'. {tip}' if off else ''))
        if h:out.append(f'machine habit, {n}: {v:.1f}. {tip}')
    row('stock blog phrases',c(STOCK)*k,0,0.01,1,'say the plain thing')
    row('"it isn\'t X, it\'s Y"',c(r"\b(?:it|this|that|they|we)(?:'s| is|'re| are| was)?(?: not|n't)\b[^.?!\n]{1,60}[.,;:] (?:it|this|that|they|we)(?:'s| is|'re| are| was)\b|\bnot (?:just|only)\b[^.\n]{1,60}\bbut\b")*k,0,1,2,'say what it is')
    row('threes (a, b and c)',c(r"\b[\w']+(?: [\w']+)?, [\w']+(?: [\w']+)?,? and [\w']+")*k,0,5,2,'two, four, or one good one')
    row('exclamation marks',c('!')*k,0,2,2,'cut most')
    row('similes',c(r"\blike (?:a|an|the)\b|\bas (?:if|though)\b")*k,0,4,2,'plain statements')
    row('sentences starting with So, But, And',c(r'(?:^|[.!?]\s+)(?:So|But|And)\b',re.M)*k,0,9,2,'join them or drop the word')
    row('very, really, actually, simply, truly',c(r'\b(?:very|really|actually|simply|truly)\b')*k,0,4,2,'cut them')
    row('average sentence, words',m,7,20,1.4,'split the long ones')
    row('unevenness of sentence length',sd/m*100,45,999,0,'mix short and long')
    row('longest paragraph, words',max([len(p.split()) for p in par] or [0]),0,90,1.5,'break it for phones')
    row('one-line paragraphs, share',sum(len(p.split())<=8 for p in par)/max(1,len(par))*100,0,25,2,'join some up')
    row('headings with a colon or a question, share',sum(':' in h or h.endswith('?') for h in heads)/max(1,len(heads))*100,0,60,0,'vary the headings')
    row('last lines of sections under 9 words, share',sum(len(re.split(r'(?<=[.!?])\s+',s.strip())[-1].split())<9 for s in re.split(r'^##.*$',body if not heads else t,flags=re.M) if s.strip())/max(1,len(heads)+1)*100,0,60,0,'not every section needs a closing line')
    for x in re.finditer(STOCK,body,re.I):print('   stock:',body[max(0,x.start()-30):x.end()+25].replace('\n',' '))
    return out
E_=lambda s:html.escape(str(s),quote=True).replace("'",'&#39;')
def curl(t):
    t=re.sub(r'(^|[\s(\[*>])"',r'\1“',t).replace('"','”');return re.sub(r"(^|[\s(\[“*>])'",r'\1‘',t).replace("'",'’')
def inline(t):
    P=[];hold=lambda s:(P.append(s),f'\x00{len(P)-1}\x00')[1]
    t=re.sub(r'\[([^\]]+)\]\((https?://[^)\s]+)\)',lambda m:hold(f'<a href="{E_(m[2])}">')+m[1]+hold('</a>'),t);t=html.escape(curl(t),quote=False)
    t=re.sub(r'\*\*(.+?)\*\*',r'<strong>\1</strong>',t);t=re.sub(r'\*(.+?)\*',r'<em>\1</em>',t);return re.sub('\x00(\\d+)\x00',lambda m:P[int(m[1])],t)
def render(md,pic,honest,sources):
    o=[]
    for b in re.split(r'\n\s*\n',md.strip()):
        b=b.strip();m=re.fullmatch(r'!\[([^\]]*)\]\(([^)]+)\)(?:\n(.+))?',b)
        if m:o.append(f'<figure><img src="{E_(pic(m[2]))}" alt="{E_(curl(m[1]))}" loading="lazy">'+(f'<figcaption>{inline(m[3])}</figcaption>' if m[3] else '')+'</figure>')
        elif b=='{{honest}}':o.append(f'<p class="honest">{inline(honest)}</p>')
        elif b=='{{sources}}':o.append('<h2>Where this comes from</h2><ul>'+''.join(f'<li><a href="{E_(s["url"])}">{E_(curl(s["title"]))}</a></li>' for s in sources)+'</ul>')
        elif b.startswith('### '):o.append(f'<h3>{inline(b[4:])}</h3>')
        elif b.startswith('## '):o.append(f'<h2>{inline(b[3:])}</h2>')
        elif re.match(r'- ',b):o.append('<ul>'+''.join(f'<li>{inline(x)}</li>' for x in re.split(r'^- ',b,flags=re.M)[1:])+'</ul>')
        elif re.match(r'\d+\. ',b):o.append('<ol>'+''.join(f'<li>{inline(x.strip())}</li>' for x in re.split(r'^\d+\. ',b,flags=re.M)[1:])+'</ol>')
        elif b.startswith('> '):o.append(f'<blockquote><p>{inline(re.sub(r"^> ?","",b,flags=re.M))}</p></blockquote>')
        else:o.append(f'<p>{inline(b)}</p>')
    return '\n'.join(o)
BENEFIT=r"\b(?:cures?|heals?|treats? (?:your )?(?:anxiety|adhd|depression|insomnia|stress)|clinically|scientifically proven|proven to|guaranteed|raises? (?:your )?iq|boosts? (?:your )?(?:iq|memory|brain|focus|mood|brainpower)|(?:improves?|sharpens?|trains?|strengthens?) your (?:memory|brain|focus|mind|concentration|sleep|mood)|(?:reduces?|relieves?|eases?|beats?|fights?|ends?) (?:your )?(?:anxiety|stress|depression|insomnia|adhd|procrastination|addiction)|makes? you smarter|become fluent|brain training)\b"
FAKE=r"\b(?:players (?:love|say|agree)|thousands of (?:players|people) (?:play|love)|everyone(?:'s| is) (?:playing|talking)|award.winning|(?:5|five).star|best game ever|as seen (?:in|on)|limited time|hurry|don'?t miss out|only today|join (?:the )?(?:thousands|millions))\b"
def main():
    a=sys.argv[1:]
    if not a or a[0] in('-h','--help'):print(__doc__);return
    if a[0]=='--games':
        S=a[1];c=json.load(open(os.path.join(S,'catalog.json'),encoding='utf8'));g=json.load(open(os.path.join(S,'games.json'),encoding='utf8'));T={x['slug']:x for x in c['games']}
        for x in g:
            t=T.get(x['slug'],{});f=os.path.join(S,'g',x['slug']+'.json')
            if not t and os.path.exists(f):t={'tagline':json.load(open(f,encoding='utf8')).get('hook')}
            x['about']=t.get('tagline') or x['line'];x['date']=t.get('date','')
        old={x['slug'] for x in games()['games']} if os.path.exists(os.path.join(AS,'games.json')) else set()
        d={'url':c['site']['url'],'price':c['site']['pass_price'],'pass':c['site']['pass_name'],'pass_url':c['site']['pass_url'],'games':[{k:x[k] for k in('slug','title','line','about','cat','on','date')} for x in g],'products':[{k:x[k] for k in('title','text','price','buy')} for x in c['labs']+[c['pack']]+c.get('downloads',[])]}
        try:json.dump(d,open(os.path.join(AS,'games.json'),'w',encoding='utf8'),ensure_ascii=False,indent=0)
        except OSError as e:print('The list could not be saved here:',e,'- copy the plugin folder somewhere writable first')
        print(len(g),'games,',d['pass'],d['price']);print('New since last time:',', '.join(x['slug'] for x in g if x['slug'] not in old) or 'none');return
    if a[0]=='--human':meter(open(a[1],encoding='utf8').read());return
    G=games();by={g['slug']:g for g in G['games']}
    if a[0] in('--next','--used','--deal'):
        L=shelf(a[1]);W=[x for x in L if x['state']!='idea']
        if a[0]=='--next':
            I=[x for x in L if x['state']=='idea'];print(f"{sum(x['state']=='live' for x in L)} live, {sum(x['state']=='written' for x in L)} written and waiting, {len(I)} ideas left");n=lambda v,k:sum(v in x.get(k,[]) if k=='games' else x.get(k)==v for x in W)
            if I:
                x=min(I,key=lambda x:(n(x['kind'],'kind')*2+n(x['reader'],'reader')+sum(n(g,'games') for g in x['games'])*3+(3 if W and W[-1]['kind']==x['kind'] else 0),I.index(x)));print('WRITE:',json.dumps(x,ensure_ascii=False))
            else:print('NOTHING LEFT: use the skill post-ideas')
        elif a[0]=='--used':
            for x in L:print(f"* [{x['state']}] {x['title']} | {x['kind']} | {x['reader']} | {', '.join(x['games'])} | asks: {x['question']}"+(f" | opens: {x.get('opens')} | ends: {x.get('ends')} | phrases used up: {', '.join(x.get('phrases') or [])}" if x['state']!='idea' else ''))
            c={}
            for x in L:
                for g in x['games']:c[g]=c.get(g,0)+1
            print('Games with no post or idea yet:',', '.join(s for s in by if s not in c))
        else:
            def least(O,k):
                n={o:sum(o in x.get(k,[]) if k=='games' else x.get(k)==o for x in L) for o in O};m=min(n.values());return random.choice([o for o in O if n[o]==m])
            R=readers();r=least(list(R),'reader');g=least([s for s in R[r] if s in by] or list(by),'games');print('A spark, not a plan.');print('- reader:',r);print('- game:',by[g]['title'],'|',by[g]['about']);print('- kind:',least(kinds(),'kind'));print('- opens with:',least(options('Openings'),'opens'));print('- ends on:',least(options('Endings'),'ends'))
        return
    if a[0]=='--new':
        L=shelf(a[2]);K=kinds();R=readers();er=ad=0
        for i,l in enumerate(x for x in open(a[1],encoding='utf8').read().split('\n') if x.strip()):
            p=[x.strip() for x in l.split('|')]
            if len(p)!=6:print('BAD LINE',i+1,'needs six parts');er=1;continue
            k,r,g,t,q,an=p;g=[x.strip() for x in g.split(',') if x.strip()];d=dict(slug=slugify(t),state='idea',title=t,question=q,angle=an,kind=k,reader=r,games=g);B=[]
            if k not in K:B.append(f'no kind called "{k}"')
            if r not in R:B.append(f'no reader called "{r}"')
            B+=[f'no game called "{x}"' for x in g if x not in by]
            for o in L:
                n=near(idea(d),idea(o))
                if o['slug']==d['slug'] or n>.55:B.append(f'too close to "{o["title"]}" ({n:.0%})')
            if B:print(f'NOT ADDED: "{t}":','; '.join(B));er=1
            else:L.append(d);ad+=1
        save(a[2],L);print(ad,'ideas added,',len(L),'on the shelf');sys.exit(er)
    F,SH=a[0],a[1];J=json.load(open(os.path.join(F,'post.json'),encoding='utf8'));md=open(os.path.join(F,'post.md'),encoding='utf8').read();L=shelf(SH);bad,look=[],[];t=plain(md);W=len(t.split());low=t.lower()
    for k in('slug','title','desc','date','kind','reader','question','answer','opens','ends','cover','alt','medium','pins'):
        if not J.get(k):bad.append(f'post.json has no {k}')
    J.setdefault('games',[]);J.setdefault('products',[]);PR={x['title']:x for x in G.get('products',[])}
    if not J['games']+J['products']:bad.append('post.json names no game or product')
    for x in J['products']:
        if x not in PR:bad.append(f'no product called {x}')
    if bad:print('MUST FIX:');[print(' -',b) for b in bad];sys.exit(1)
    if J['slug']!=slugify(J['slug']):bad.append('the slug may hold only small letters, digits and dashes')
    if len(J['title'])>62:look.append(f"the title is {len(J['title'])} characters and may be cut off in search")
    if not 70<=len(J['desc'])<=160:bad.append(f"the description is {len(J['desc'])} characters, keep it to 70 to 160")
    everything=' '.join([t,J['title'],J['desc'],J['medium']['title'],J['medium'].get('subtitle','')]+[p['title']+' '+p['desc'] for p in J['pins']])
    if re.search('[\u2014\u2013]',everything):bad.append('has a long dash')
    if re.search(r'\[insert|TODO|as an ai|lorem ipsum|XXX',everything,re.I):bad.append('has unfinished text')
    if W<450:bad.append(f'only {W} words')
    elif W>1900:look.append(f'{W} words: is all of it needed?')
    if re.search(r'^# ',md,re.M):bad.append('post.md has its own title line; the title lives in post.json')
    if len(re.findall(r'^## ',md,re.M))<2:look.append('fewer than two headings')
    if not re.search(r'\{\{honest\}\}',md):bad.append('the line {{honest}} is missing')
    if re.search(r'\{\{(?!honest\}\}|sources\}\})',md):bad.append('has an unknown {{ }} line')
    for m in re.finditer(BENEFIT,everything,re.I):
        s=everything[max(0,m.start()-70):m.end()+40].replace('\n',' ')
        if re.search(r"\b(?:won't|can't|cannot|doesn't|don't|not|never|no|nobody)\b",everything[max(0,m.start()-60):m.start()],re.I):look.append(f'check this claim: …{s}…')
        else:bad.append(f'promises a benefit: …{s}…')
    for m in re.finditer(FAKE,everything,re.I):bad.append(f'sounds invented or pushy: "{m[0]}"')
    links=re.findall(r'\[([^\]]+)\]\(([^)\s]+)\)',re.sub(r'!\[[^\]]*\]\([^)]+\)','',md));base=G['url']
    for w,u in links:
        if not u.startswith('https://'):bad.append(f'link is not a full https address: {u}')
        if re.fullmatch(r'here|this|link|click here|read more',w.strip(),re.I):look.append(f'link words say nothing: "{w}"')
        if u.startswith(base):
            p=u[len(base):].split('?')[0];s=p[:-5] if p.endswith('.html') else p
            if s and s not in by and s not in('games','game-pass','labs','help','about','make-videos','characters','blog') and not s.startswith('blog'):bad.append(f'no such page on the site: {p}')
            if 'from=blog' not in u:bad.append(f'link to the site without ?from=blog: {u}')
    for g in J['games']:
        if g not in by:bad.append(f'no game called {g}')
        elif not any(u.startswith(base+g+'.html') for _,u in links):bad.append(f'the post never links to {by[g]["title"]}')
        elif by[g]['title'].lower().replace('\u2019',"'") not in low.replace('\u2019',"'"):bad.append(f'the post never names {by[g]["title"]}')
    for x in J['products']:
        if not any(u.startswith((PR[x]['buy'],base+'labs.html')) for _,u in links):bad.append(f'the post never links to {x}')
    own={x['price'] for x in PR.values()}|{G['price']}
    for m in re.finditer(r'\$\d+(?:\.\d\d)?',everything):
        if m[0] in own:bad.append(f'{m[0]} is one of our prices. The owner wants no prices in posts, stories or pins')
    src=J.get('sources') or []
    if re.search(r'stud(?:y|ies)|research|scientist|according to|trial|professor|university|nasa',low) and not src:bad.append('talks about research but has no sources')
    if src and '{{sources}}' not in md:bad.append('the line {{sources}} is missing')
    for s in src:
        if not any(u.split('#')[0]==s['url'].split('#')[0] for _,u in links):look.append(f'source never linked in the text: {s["title"]}')
    for b in re.split(r'\n\s*\n',md):
        if re.search(r'\b\d[\d,.]*(?:%| per cent| percent| people| million| billion| km| metres| years| students| studies)|\b1[5-9]\d\d\b',plain(b)) and not re.search(r'\]\(https',b) and not b.startswith(('#','!','{{')):look.append('a figure with no link beside it: "'+plain(b).strip()[:90].replace('\n',' ')+'…"')
    pics=[(J['cover'],J['alt'])]+[(u,x) for x,u in re.findall(r'!\[([^\]]*)\]\(([^)]+)\)',md)]+[(p.get('image',''),p.get('alt','')) for p in J['pins']]
    for f,x in pics:
        if not f or not os.path.isfile(os.path.join(F,f)):bad.append(f'picture not found: {f}')
        elif os.path.getsize(os.path.join(F,f))>1500000:look.append(f'{f} is large for a phone')
        if len(x)<15:bad.append(f'{f} needs alt text that says what is in it')
    if len(J['medium'].get('topics') or [])>5:bad.append('Medium takes five topics at most')
    for i,p in enumerate(J['pins'],1):
        if len(p['title'])>100:bad.append(f'pin {i} title is over 100 characters')
        if len(p['desc'])>500:bad.append(f'pin {i} description is over 500 characters')
        if len(p['title'])>40:look.append(f'pin {i}: only about the first 40 characters may show: "{p["title"][:40]}"')
    if len({p['title'].lower() for p in J['pins']})<len(J['pins']):bad.append('two pins have the same title')
    ws=re.findall(r"[a-z']+",low);g6={}
    for i in range(len(ws)-4):k=' '.join(ws[i:i+5]);g6[k]=g6.get(k,0)+1
    for k,v in g6.items():
        if v>=3:look.append(f'the same five words {v} times: "{k}"')
    me=dict(slug=J['slug'],title=J['title'],question=J['question'],angle=J['answer'])
    for o in L:
        if o['slug']==J['slug'] or o.get('slug')==J.get('idea'):continue
        n=near(idea(me),idea(o))
        if o['title'].lower()==J['title'].lower() or n>.6:bad.append(f'too close to "{o["title"]}" ({n:.0%})')
        elif n>.45:look.append(f'compare with "{o["title"]}" ({n:.0%})')
        for z in o.get('phrases') or []:
            if low.count(z)>=2:look.append(f'the phrase "{z}" is a habit of "{o["title"]}"')
    bad+=meter(md);print(f'\n{J["title"]}: {W} words, {len(links)} links, {len(src)} sources')
    print('MUST FIX:' if bad else 'No faults that stop it.');[print(' -',x) for x in dict.fromkeys(bad)];print('LOOK AT:' if look else 'Nothing else to look at.');[print(' -',x) for x in dict.fromkeys(look)]
    if bad:sys.exit(1)
    O=os.path.join(F,'out');shutil.rmtree(O,ignore_errors=True);os.makedirs(os.path.join(O,'img'));slug=J['slug'];pic=lambda f:f'img/blog/{slug}-{os.path.basename(f)}';own=[f for f,_ in pics[:len(pics)-len(J['pins'])]]
    for f in own:shutil.copy(os.path.join(F,f),os.path.join(O,'img',f'{slug}-{os.path.basename(f)}'))
    honest=f"We make Gamey Sims, so these are our own games, and AI tools helped write this post. The first minute of every game is free and there's nothing to install. After that you need {G['pass']}. [See all the games]({base}games.html?from=blog)."
    if J['products']:honest='We make these'+(' and the games' if J['games'] else '')+', so take our word for them with a pinch of salt, and AI tools helped write this post. '+' '.join(f"{x} is {'free' if PR[x]['price']=='Free' else 'a paid download'}." for x in J['products'])+f' [See them all]({base}labs.html?from=blog).'
    ld=json.dumps({"@context":"https://schema.org","@type":"BlogPosting","headline":J['title'],"description":J['desc'],"datePublished":J['date'],"dateModified":J.get('updated') or J['date'],"image":base+pic(J['cover']),"author":{"@type":"Organization","name":"Gamey Sims","url":base},"mainEntityOfPage":f"{base}blog-{slug}.html"},ensure_ascii=False).replace('<','\\u003c').replace('{{','{ {').replace('}}','} }')
    body=render(md,pic,honest,src).replace(base,'').replace('?from=blog','')
    cards=''.join(f'<a class="card" href="{g}.html"><img src="covers/{g}.jpg" alt="" width="640" height="360" loading="lazy"><b>{E_(curl(by[g]["title"]))}</b><span>{E_(curl(by[g]["line"]))}</span></a>' for g in J['games'])
    prods=''.join(f'<div class="dl"><div><h3>{E_(curl(x))}</h3><p>{E_(curl(PR[x]["text"]))}</p></div><a class="btn" href="labs.html">See it move</a></div>' for x in J['products'])
    from datetime import date;d=date.fromisoformat(J['date']);nice=f'{d.day} {d:%B %Y}'
    page=[E_(curl(J['title']))+' | Gamey Sims',E_(curl(J['desc'])),'<style>.post figure{margin:30px 0}.post figure img{width:100%;border-radius:18px}.post figcaption{font-size:15px;color:#4a3d74;margin-top:8px}.post p,.post ul,.post ol{margin:0 0 18px}.post li{font-size:18px;margin-bottom:7px}.post h3{margin:26px 0 8px}.post a{text-underline-offset:3px;color:#4a2bd0}.post blockquote{margin:26px 0;padding:18px 22px;background:var(--mist);border-radius:18px}.post blockquote p{margin:0}.post .honest{background:var(--mist);border-radius:18px;padding:16px 20px;font-size:16px}.post-top img{border-radius:20px;margin-top:30px;width:100%}.post-top time{color:var(--soft);display:block;margin-top:14px;font-size:16px}</style>',
      f'<section class="sec head post-top"><div class="in read"><h1>{E_(curl(J["title"]))}</h1><time datetime="{J["date"]}">{nice}</time><img src="{pic(J["cover"])}" alt="{E_(curl(J["alt"]))}"></div></section>',
      f'<section class="light sec"><article class="in read post">\n{body}\n</article></section>',f'<section class="sec"><div class="in"><h2>{"Try it yourself" if prods else "Play it" if len(J["games"])==1 else "Play them"}</h2>{prods}{f'<div class="cards" style="margin-top:26px">{cards}</div>' if cards else ''}<p style="margin-top:26px"><a href="blog.html">More from the blog</a></p></div></section><script type="application/ld+json">{ld}</script>']
    open(os.path.join(O,f'blog-{slug}.html'),'w',encoding='utf8').write('\n'.join(page)+'\n')
    json.dump(dict(slug=slug,title=J['title'],desc=J['desc'],date=J['date'],cover=pic(J['cover']),alt=J['alt']),open(os.path.join(O,'post.json'),'w',encoding='utf8'),ensure_ascii=False)
    go=base+(J['games'][0]+'.html' if J['games'] else 'labs.html')+'?from=medium';play=f'<p><strong><a href="{go}">'+(f'Play {E_(curl(by[J["games"][0]]["title"]))} in your browser' if J['games'] else 'See the labs move in your browser')+'</a></strong></p>'
    M=J['medium'];mm=md.replace('from=blog','from=medium');mb=render(mm,lambda f:base+pic(f),honest.replace('from=blog','from=medium'),src)
    open(os.path.join(O,'medium.html'),'w',encoding='utf8').write(f'<!doctype html><html lang="en"><meta charset="utf-8"><title>{E_(M["title"])}</title><style>body{{max-width:680px;margin:40px auto;padding:0 16px;font:19px/1.6 Georgia,serif}}img{{max-width:100%}}</style><h1>{E_(curl(M["title"]))}</h1><h3>{E_(curl(M.get("subtitle","")))}</h3>\n<p><em>This story was written with AI, and its facts were checked against the sources linked in it.</em></p>\n<figure><img src="{base+pic(J["cover"])}" alt="{E_(curl(J["alt"]))}"></figure>\n{mb}\n{play}\n<p><em>First published on <a href="{base}blog-{slug}.html?from=medium">the Gamey Sims blog</a>.</em></p></html>')
    open(os.path.join(O,'medium-settings.txt'),'w',encoding='utf8').write(f"Title: {M['title']}\nSubtitle: {M.get('subtitle','')}\nTopics: {', '.join(M.get('topics') or [])}\nCanonical link: {base}blog-{slug}.html\nPaywall: OFF (Medium does not allow AI-written stories behind it)\nKeep the first line that says AI wrote it.\n")
    open(os.path.join(O,'pins.md'),'w',encoding='utf8').write('\n'.join(f"## Pin {i}\nPicture: {p['image']}\nTitle: {p['title']}\nDescription: {p['desc']}\nAlt text: {p['alt']}\nBoard: {p.get('board','')}\nLink: {base}blog-{slug}.html?from=pinterest\n" for i,p in enumerate(J['pins'],1)))
    flat=md.replace('{{honest}}',honest).replace('{{sources}}','## Where this comes from\n\n'+'\n'.join(f"- [{s['title']}]({s['url']})" for s in src));open(os.path.join(O,'post.md'),'w',encoding='utf8').write(f'# {J["title"]}\n\n![{J["alt"]}]({J["cover"]})\n\n{flat}')
    if shutil.which('pandoc'):subprocess.run(['pandoc','post.md' if 0 else os.path.join(O,'post.md'),'--resource-path',F,'-o',os.path.join(O,slug+'.docx')])
    q={}
    for i in range(len(ws)-3):k=' '.join(ws[i:i+4]);q[k]=q.get(k,0)+1
    row=dict(slug=slug,state='written',title=J['title'],question=J['question'],angle=J['answer'],kind=J['kind'],reader=J['reader'],games=J['games'],opens=J['opens'],ends=J['ends'],date=J['date'],score=J.get('score'),phrases=[k for k,v in q.items() if v>=2 and len(key(k))>=2][:12])
    old=next((o for o in L if o['slug'] in(slug,J.get('idea'))),None)
    if old and old['state']=='live':row['state']='live'
    if old:L[L.index(old)]=row
    else:L.append(row)
    save(SH,L);print('Ready in',O+':',', '.join(sorted(os.listdir(O))),'and the shelf is up to date')
main()
