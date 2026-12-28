"""Download one pack with its licence. python3 get_assets.py "Kenney Food Kit" OUT_FOLDER   (needs git and GitHub access)
python3 get_assets.py --list   shows all packs"""
import json,sys,os,subprocess,tempfile,shutil,csv,gzip,datetime,zipfile
H=os.path.dirname(os.path.abspath(__file__));P=json.load(open(os.path.join(H,'packs.json')))
if len(sys.argv)<3 or sys.argv[1]=='--list':
    for p in P:print(f"{p['pack']} | {p['kind']} | {p['count']} | {p['maker']}")
    sys.exit()
q=sys.argv[1].lower();m=[p for p in P if p['pack'].lower()==q] or [p for p in P if q in p['pack'].lower()]
if len(m)!=1:print('Matches:',[p['pack'] for p in m] or 'none');sys.exit(1)
p=m[0];out=sys.argv[2]
if p['repo'].startswith('npm'):
    n=p['repo'][4:] or 'the package named in assets.csv.gz';print('Get it with: npm i '+n+'   Licence:',p['licence']);sys.exit()
with gzip.open(os.path.join(H,'assets.csv.gz'),'rt',encoding='utf8') as f:files=[r['path'] for r in csv.DictReader(f) if r['pack']==p['pack']]
zips=sorted({f.split(':')[0] for f in files if '.zip:' in f});want=zips or sorted({os.path.dirname(f) for f in files})
t=tempfile.mkdtemp();r=os.path.join(t,'r');env=dict(os.environ,GIT_TERMINAL_PROMPT='0')
run=lambda *a:subprocess.run(a,check=True,env=env)
run('git','clone','-q','--depth','1','--filter=blob:none','--sparse','https://github.com/'+p['repo']+'.git',r)
if not zips:subprocess.run(['git','-C',r,'sparse-checkout','set','--stdin'],input='\n'.join(want),text=True,check=True,env=env)
d=os.path.join(out,p['pack'].replace(' ','_'));os.makedirs(d,exist_ok=True)
for w in want:
    s=os.path.join(r,w)
    if zips:zipfile.ZipFile(s).extractall(d)
    else:shutil.copytree(s,os.path.join(d,w) if len(want)>1 else d,dirs_exist_ok=True)
for f in os.listdir(r):
    if f.lower().startswith(('licen','attribution','manifest')) and os.path.isfile(os.path.join(r,f)):shutil.copy(os.path.join(r,f),d)
L=os.path.join(out,'LICENSES.csv');new=not os.path.exists(L)
with open(L,'a',newline='') as f:
    c=csv.writer(f)
    if new:c.writerow(['pack','maker','licence','licence read in','source','maker page','date'])
    c.writerow([p['pack'],p['maker'],p['licence'],p['evidence'],'https://github.com/'+p['repo'],p['page'],datetime.date.today()])
shutil.rmtree(t,ignore_errors=True);print('Saved',p['count'],'pieces to',d)
