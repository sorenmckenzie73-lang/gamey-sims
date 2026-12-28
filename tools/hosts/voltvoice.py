#!/usr/bin/env python3
"""Volt's voice, done properly. from voltvoice import say;  python3 voltvoice.py "Line to say." out.mp3
1 words are written out the way people say them (money, times, units, years)  2 sounds come from Misaki, the dictionary this voice was trained with, plus the lists below
3 the whole line is spoken in one go, never sentence by sentence  4 a separate speech recogniser listens back: a line that isn't heard right is said again, and if it never comes right it is reported, not shipped"""
import re,sys,os,subprocess,warnings,functools
warnings.filterwarnings('ignore'); import numpy as np
KIT=os.environ.get('VOLT_KIT','/root/aa/kit'); sys.path.insert(0,KIT)
# ---- names and words the dictionary gets wrong or doesn't know. Sounds in Misaki's alphabet: A=ay O=oh I=eye W=ow Y=oy
LEX={'volt':'vˈOlt','gamey':'ɡˈAmi','gamey sims':'ɡˈAmi sˈɪmz','gumroad':'ɡˈʌmɹˌOd','codex':'kˈOdˌɛks',
 # Jamaica and the Caribbean
 'jamaica':'ʤəmˈAkə','jamaican':'ʤəmˈAkən','jamaicans':'ʤəmˈAkənz','ocho rios':'ˈOʧO ɹˈiOs','negril':'nɛɡɹˈɪl','montego':'mɑntˈiɡO','mandeville':'mˈændəvˌɪl','port-au-prince':'pˌɔɹtOpɹˈɪns','ackee':'ˈæki','callaloo':'kˌæləlˈu','patois':'pˈætwˌɑ','patwa':'pˈætwˌɑ','bammy':'bˈæmi','escovitch':'ˌɛskəvˈiʧ','sorrel':'sˈɔɹəl','reggae':'ɹˈɛɡA','dancehall':'dˈænshˌɔl','soursop':'sˈWəɹsˌɑp','guinep':'ɡɪnˈɛp','maroon':'məɹˈun','maroons':'məɹˈunz','nanny':'nˈæni','garvey':'ɡˈɑɹvi','bolt':'bˈOlt','curaçao':'kjˈʊɹəsˌW','antigua':'æntˈiɡə','grenada':'ɡɹənˈAdə','dominica':'dˌɑmənˈikə','st. lucia':'sˌAnt lˈuʃə','saint lucia':'sˌAnt lˈuʃə','st. kitts':'sˌAnt kˈɪts','anguilla':'æŋɡwˈɪlə','guyana':'ɡIˈænə','tobago':'təbˈAɡO','caribbean':'kˌæɹəbˈiən','basseterre':'bˌæstˈɛɹ','bridgetown':'bɹˈɪʤtˌWn','nassau':'nˈæsˌɔ',
 # capitals and countries, the English way of saying them
 'buenos aires':'bwˌAnəs ˈIɹiz','andorra la vella':'ændˌɔɹə lɑ vˈAjə','brasília':'bɹəzˈɪliə','brasilia':'bɹəzˈɪliə','diego garcia':'diˌAɡO ɡɑɹsˈiə','brunei':'bɹunˈI','darussalam':'dˌɑɹusəlˈɑm','bandar seri begawan':'bˌændəɹ sˌɛɹi bəɡˈɑwən','cabo verde':'kˌɑbO vˈɜɹdA','yaoundé':'jˌWndˈA','yaounde':'jˌWndˈA','n’djamena':'ənʤəmˈAnə','bogotá':'bˌOɡətˈɑ','avarua':'ˌɑvəɹˈuə','costa rica':'kˌOstə ɹˈikə','costa rican':'kˌOstə ɹˈikən','san josé':'sˌæn hOzˈA','côte d’ivoire':'kˌOt divwˈɑɹ','santo domingo':'sˌæntO dəmˈɪŋɡO','mbabane':'ˌɛmbəbˈɑn','addis ababa':'ˌædəs ˈæbəbə','hagåtña':'həɡˈɑtnjə','malé':'mˈɑlA','mamoudzou':'mɑmˈudzu','chișinău':'kˌiʃinˈW','nouméa':'numˈAə','ngerulmud':'əŋɡˈɛɹəlmˌʊd','asunción':'ɑsˌunsiˈOn','san juan':'sˌæn wˈɑn','saint helena':'sˌAnt həlˈinə','miquelon':'mˈikəlˌɑn','marigot':'mˈæɹiɡˌO','são tomé':'sˌW təmˈA','sao tome':'sˌW təmˈA','principe':'pɹˈɪnsəpə','jayawardenepura':'ʤˌIəwˌɔɹdənəpˈʊɹə','kotte':'kˈOtA','svalbard':'svˈɑlbˌɑɹd','jan mayen':'jˌɑn mˈIən','longyearbyen':'lˈɔŋjɪɹbjˌuən','nukunonu':'nˌukunˈOnu','lomé':'lOmˈA','nukuʻalofa':'nˌukuəlˈOfə','caicos':'kˈAkəs','cockburn':'kˈObəɹn','türkiye':'tˈʊɹkijˌA','abu dhabi':'ˌɑbu dˈɑbi','futuna':'futˈunə','basse-terre':'bˌɑstˈɛɹ','fort-de-france':'fˌɔɹdəfɹˈɑns','mariehamn':'mˌɑɹiəhˈɑmən','aland':'ˈOlənd','curacao':'kjˈʊɹəsˌW','laos':'lˈWs','lao':'lˈW','réunion':'ɹijˈunjən','barthélemy':'bɑɹtˈAləmi','kingstown':'kˈɪŋztˌWn','san marino':'sˌæn məɹˈinO','bahamas':'bəhˈɑməz','haiti':'hˈAɾi','barbados':'bɑɹbˈAdOs','martinique':'mˌɑɹtᵊnˈik','guadeloupe':'ɡwˌɑdəlˈup','nevis':'nˈivəs','trinidad':'tɹˈɪnədˌæd','kingston':'kˈɪŋstən','jerk':'ʤˈɜɹk','cassava':'kəsˈɑvə','plantain':'plˈæntən','mango':'mˈæŋɡO',
 # places, people and things quizzes love
 'reykjavik':'ɹˈAkjəvˌɪk','ljubljana':'lˌubliˈɑnə','ouagadougou':'wˌɑɡədˈuɡu','antananarivo':'ˌæntənˌænəɹˈivO','phnom penh':'nˌɑm pˈɛn','kyiv':'kˈiv','qatar':'kˈɑtˌɑɹ','yosemite':'jOsˈɛməɾi','worcester':'wˈʊstəɹ','edinburgh':'ˈɛdənbˌʌɹə','thames':'tˈɛmz','nguyen':'wˈɪn','euler':'ˈYləɹ','euclid':'jˈuklɪd','hermione':'həɹmˈIəni','beyoncé':'biˈɑnsˌA','einstein':'ˈInstˌIn','curie':'kjˈʊɹi','copernicus':'kəpˈɜɹnɪkəs','galileo':'ɡˌæləlˈAO','pythagoras':'pəθˈæɡəɹəs','archimedes':'ˌɑɹkəmˈidiz','eratosthenes':'ˌɛɹətˈɑsθənˌiz','hippopotamus':'hˌɪpəpˈɑɾəməs','quinoa':'kˈinwˌɑ','gnocchi':'nˈɑki','croissant':'kɹəsˈɑnt','sudoku':'sudˈOku','nonogram':'nˈɑnəɡɹˌæm','futoshiki':'fˌutəʃˈiki','kakuro':'kˈækəɹˌO','tyrannosaurus':'təɹˌænəsˈɔɹəs','triceratops':'tɹIsˈɛɹətˌɑps','velociraptor':'vəlˈɑsəɹˌæptəɹ','diplodocus':'dəplˈɑdəkəs','uranus':'jˈʊɹənəs','io':'ˈIO','charon':'kˈɛɹən','axolotl':'ˈæksəlˌɑɾᵊl','meme':'mˈim','memes':'mˈimz','gif':'ɡˈɪf','burj khalifa':'bˌɜɹʤ kəlˈifə','aeroplane':'ˈɛɹəplˌAn','aeroplanes':'ˈɛɹəplˌAnz','suriname':'sˌʊɹənˈɑmə','marie':'məɹˈi','faso':'fˈɑsO','emoji':'ɪmˈOʤi','cache':'kˈæʃ','epitome':'ɪpˈɪɾəmi','hyperbole':'hIpˈɜɹbəli','colonel':'kˈɜɹnᵊl','quay':'kˈi','draughts':'dɹˈæfts','honk':'hˈɔŋk','aargh':'ˈɑɹɡ','argh':'ˈɑɹɡ','ooh':'ˈu','oops':'ˈups','whoa':'wˈO','phew':'fjˈu','psst':'pst','mmm':'mː','hmm':'hm','uh-oh':'ˈʌˌO','nope':'nˈOp','yep':'jˈɛp','tada':'tədˈɑ','ta-da':'tədˈɑ','eh':'ˈA','ha':'hˈɑ','gonna':'ɡˈʌnə','wanna':'wˈɑnə','cuz':'kˈʌz'}
# ---- one spelling, two sounds: chosen by the words around it. First rule that fits wins
HOMO=[(r'\blead(?= (?:pipe|pipes|paint|weight|weights|mine|mines|miner|miners|poisoning|pencil|balloon|shot|acid))','lˈɛd'),(r'(?<=made of )lead\b','lˈɛd'),(r'(?<=heavy as )lead\b','lˈɛd'),(r'\b(?:Lead)(?= is (?:a|the) (?:metal|heavy))','lˈɛd'),
 (r'\bbass(?= (?:fish|fishing|pond))','bˈæs'),(r'(?<=sea )bass\b','bˈæs'),(r'\b[Bb]ass\b','bˈAs'),(r'(?<=\b[Ii] )object\b','əbʤˈɛkt'),(r'\b[Oo]bject(?= to\b)','əbʤˈɛkt'),(r'(?<=\bthe )close(?= of\b)','klˈOz'),(r'(?<=[’\']re )used(?= to\b)','jˈus'),(r'(?<=[’\'][sm] )used(?= to\b)','jˈus'),(r'(?<=(?:get|got|are|was) )used(?= to\b)','jˈus'),(r'(?<=were )used(?= to\b)','jˈus'),(r'(?<=no )use\b','jˈus'),(r'(?<=the )use\b','jˈus'),(r'(?<=any )use\b','jˈus'),(r'\bhouse(?= (?:them|him|her|the \w+ in)\b)','hˈWz'),(r'\bexcuse(?= me\b)','ɪkskjˈuz'),(r'(?<=an )excuse\b','ɪkskjˈus'),(r'(?<=good )excuse\b','ɪkskjˈus'),(r'\bperfect(?= (?:your|his|her|the) )','pəɹfˈɛkt'),(r'(?<=\ba )tear(?= in (?:my|his|her|your|the|their|its) (?:eye|eyes))','tˈɪɹ'),(r'\btear(?= (?:rolled|ran|fell|dropped|slid))','tˈɪɹ'),(r'(?<=shed a )tear\b','tˈɪɹ'),(r'\btear(?= (?:down|up|off|apart|out|in|it|the|a|open|through|into|along)\b)','tˈɛɹ'),(r'(?<=in )tears\b','tˈɪɹz'),(r'(?<=burst into )tears\b','tˈɪɹz'),(r'\bwind(?= (?:up|it|the (?:clock|key|handle|rope|wool|toy))\b)','wˈInd'),(r'\bbow(?= (?:and arrow|tie|down to the))','bˈO'),(r'(?<=[Tt]ake a )bow\b','bˈW'),(r'(?<=the ship’s )bow\b','bˈW'),(r'\brow(?= (?:between|with (?:his|her|the neighbour)))','ɹˈW'),
 (r'\bminute(?= (?:amount|detail|details|crack|speck|particle|particles|hole|creature|creatures))','mInjˈut'),(r'\blive(?= (?:show|music|audience|on air|broadcast|game|final|wire|bait|tv|TV))','lˈIv'),(r'(?<=we[’\']re )live\b','lˈIv'),(r'(?<=We[’\']re )live\b','lˈIv'),(r'(?<=going )live\b','lˈIv'),(r'\bdove(?= (?:in|into|down|under|off))','dˈOv'),(r'(?<=was )wound\b(?! by| in)','wˈWnd'),(r'\b[Pp]olish(?= (?:the|your|it|his|her|my)\b)','pˈɑlɪʃ'),(r'\bsow(?= (?:the|your|some|a|seeds))','sˈO'),(r'\bsewer(?= (?:sews|with a needle))','sˈOəɹ'),(r'\bdesert(?= (?:the|your|their|his|her|us|me))','dəzˈɜɹt'),(r'\bAugust\b','ˈɔɡəst'),(r'(?<=feel )content\b','kəntˈɛnt'),(r'(?<=perfectly )content\b','kəntˈɛnt'),
 (r'(?<=[Yy]ou )read(?= (?:it|that|this|the \w+) (?:right|wrong|yesterday|last|already))','ɹˈɛd'),(r'(?<=[Ii]’ve )read\b','ɹˈɛd'),(r'(?<=have )read\b','ɹˈɛd'),(r'(?<=has )read\b','ɹˈɛd'),(r'(?<=already )read\b','ɹˈɛd'),(r'(?<=never )read\b','ɹˈɛd')]
UNIT={'km/h':'kilometres an hour','mph':'miles an hour','m/s':'metres a second','km':'kilometres','kg':'kilos','cm':'centimetres','mm':'millimetres','ml':'millilitres','°C':'degrees Celsius','°F':'degrees Fahrenheit','°':'degrees','ft':'feet','lb':'pounds','m²':'square metres','m³':'cubic metres'}
ONE={'kilometres':'kilometre','metres a second':'metre a second','kilos':'kilo','centimetres':'centimetre','millimetres':'millimetre','miles an hour':'mile an hour','degrees':'degree','degrees Celsius':'degree Celsius','kilometres an hour':'kilometre an hour'}
from num2words import num2words
def words(n,to='cardinal'): return num2words(n,to=to,lang='en_GB' if to=='cardinal' else 'en').replace('-',' ').replace(',','')
def num(s):
    s=s.replace(',',''); 
    if '.' in s: a,b=s.split('.'); return words(int(a or 0))+' point '+' '.join(words(int(c)) for c in b)
    return words(int(s))
def year(y):
    y=int(y); a,b=divmod(y,100)
    if 2000<=y<2010 or b==0 and a%10==0: return words(y)
    return words(a)+(' hundred' if b==0 else ' oh '+words(b) if b<10 else ' '+words(b))
def write_out(t):
    """what is on the screen -> what a person would say"""
    t=re.sub(r'<[^>]*>',' ',t).replace('&amp;','&').replace('\u00a0',' ').replace("'", '’'); t=re.sub(r'[\U0001F000-\U0001FAFF\u2600-\u27BF\uFE0F★●▲■]',' ',t); t=re.sub(r'[“”"*_#]','',t); t=re.sub(r'\s*(?:—|–(?!\d)| - )\s*',', ',t); t=re.sub(r'\.{3,}|…','… ',t)
    N=r'\d[\d,]*(?:\.\d+)?'
    def money(m):
        c={'$':('dollar','dollars','cent','cents'),'£':('pound','pounds','p','p'),'€':('euro','euros','cent','cents')}[m[1]]; v=m[2].replace(',',''); big=(m[3] or '').strip(); 
        if big: return num(v)+' '+big+' '+c[1]
        a,_,b=v.partition('.'); b=int((b+'0')[:2]) if b else 0; o=[]; a=int(a)
        if a or not b: o.append(words(a)+' '+(c[0] if a==1 else c[1]))
        if b: o.append(words(b)+(' '+(c[2] if b==1 else c[3]) if not a or m[1]!='£' else ''))
        return (' ' if m[1]=='£' and a else ' and ').join(o)
    t=re.sub(r'([$£€])('+N+r')( (?:million|billion|trillion))?',money,t)
    t=re.sub(r'\b(\d{1,2}):(\d\d)\s*([ap])(?:\.m\.|m\b)',lambda m:clock(m)+' '+m[3].upper()+' M',t,flags=re.I); t=re.sub(r'\b(\d{1,2}):(\d\d)\b',clock,t); t=re.sub(r'\b(\d{1,2})\s*([ap])(?:\.m\.|m\b)',lambda m:words(int(m[1]))+' '+m[2].upper()+' M',t,flags=re.I)
    t=re.sub(r'\b('+N+r')\s?(km/h|mph|m/s|km|kg|cm|mm|ml|°C|°F|°|ft|lb|m²|m³)(?![\w²³])',lambda m:num(m[1])+' '+(ONE.get(UNIT[m[2]],UNIT[m[2]]) if m[1]=='1' else UNIT[m[2]]),t); t=re.sub(r'('+N+r')\s?%',lambda m:num(m[1])+' percent',t)
    t=re.sub(r'\b(\d+)(?:st|nd|rd|th)\b',lambda m:words(int(m[1]),'ordinal'),t); t=re.sub(r'\b(1[0-9]|20)(\d)0s\b',lambda m:(words(int(m[1]))+' '+{'0':'hundreds','1':'tens','2':'twenties','3':'thirties','4':'forties','5':'fifties','6':'sixties','7':'seventies','8':'eighties','9':'nineties'}[m[2]]),t)
    t=re.sub(r'\b(\d+)/(\d+)\b',lambda m:{'1/2':'a half','1/4':'a quarter','3/4':'three quarters','1/3':'a third','2/3':'two thirds'}.get(m[0],num(m[1])+' over '+num(m[2])),t)
    t=re.sub(r'(?<=\d)\s*[×x]\s*(?=\d)',' times ',t); t=re.sub(r'\s*÷\s*',' divided by ',t); t=re.sub(r'(?<=\w)\s*=\s*(?=[\w?])',' equals ',t); t=re.sub(r'(?<=\d)\s*\+\s*(?=\d)',' plus ',t); t=re.sub(r'(?<=\d)\s*−\s*(?=\d)|(?<=\d) - (?=\d)',' minus ',t); t=re.sub(r'(?<![\w])−(?=\d)','minus ',t); t=re.sub(r'(?<=\d)[–-](?=\d)',' to ',t)
    t=re.sub(r'(?<![\d,.])(1[0-9]\d\d|20\d\d)(?!\d|,\d|\.\d)(?! (?:people|metres|kilometres|kilos|points|years|times|coins|pieces|steps|more|games|miles|feet|percent|degrees))',lambda m:year(m[1]),t); t=re.sub(N,lambda m:num(m[0]),t)
    for a,b in((r'\bvs\.?(?=\s)','versus'),(r'\bDr\.(?=\s)','Doctor'),(r'\bMr\.(?=\s)','Mister'),(r'\bMrs\.(?=\s)','Missus'),(r'\bSt\.(?=\s[A-Z])','Saint'),(r'\bNo\.(?=\s?\d)','number'),(r'\be\.g\.','for example'),(r'\bi\.e\.','that is'),(r'\betc\.?','and so on'),(r'\bT\. ?rex\b','tee rex'),(r'\s&\s',' and '),(r'\bOK\b','okay')): t=re.sub(a,b,t)
    # shouted words are words, not initials
    KEEP={'TV','UK','USA','US','UFO','DNA','NASA','IQ','DJ','CD','PC','VIP','DIY','BC','AD','AI','GPS','LED','A','I','M','P'}
    t=re.sub(r'\b[A-Z]{2,}\b',lambda m:m[0] if m[0] in KEEP or not re.search('[AEIOUY]',m[0]) else m[0].capitalize(),t); t=re.sub(r'\s+([,.!?;:…])',r'\1',t); t=re.sub(r'([,;:])\1+',r'\1',t); return re.sub(r'\s+',' ',t).strip()
def clock(m):
    h,q=int(m[1]),int(m[2]); return words(h)+('' if q==0 and m.re.groups>2 else ' o’clock' if q==0 else ' oh '+words(q) if q<10 else ' '+words(q))
@functools.lru_cache(1)
def g2p():
    from kokoro_onnx.tokenizer import Tokenizer; Tokenizer()      # finds the espeak library that came with pip
    from misaki import en,espeak
    return en.G2P(trf=False,british=False,fallback=espeak.EspeakFallback(british=False))
def sounds(t):
    t=write_out(t); hold=[]
    def put(w,p): hold.append((w,p)); return f'\ue000{len(hold)-1}\ue001'
    for a,p in HOMO: t=re.sub(a,lambda m:put(m[0],p),t)
    for w in sorted(LEX,key=len,reverse=True): t=re.sub(r'(?<![\w’\ue000])'+re.escape(w)+r'(?![\w\ue001]|’(?!s))',lambda m:put(m[0],LEX[w]),t,flags=re.I)
    t=re.sub('\ue000(\\d+)\ue001(’s)?',lambda m:(lambda w,p:f'[{w}{m[2] or ""}](/{p}{("" if not m[2] else "ᵻz" if p[-1] in "szʃʒʧʤ" else "s" if p[-1] in "ptkfθ" else "z")}/)')(*hold[int(m[1])]),t); t=t.replace('’',"'")
    ph,tk=g2p()(t); ph=ph.replace('❓','').strip(); ph+=t.strip()[-1] if t.strip()[-1:] in '.!?…' and ph[-1:] not in '.!?…' else ''; return ph,re.sub(r'\[([^\]]+)\]\(/[^)]*/\)',r'\1',t)
# ---- speaking
FX="highpass=f=70,equalizer=f=140:t=q:w=1:g=1.5,equalizer=f=380:t=q:w=1:g=-2,equalizer=f=3000:t=q:w=1.2:g=2,deesser=i=0.35,acompressor=threshold=0.1:ratio=2.5:attack=10:release=140:makeup=1.6"
PITCH=.955
# ---- acting. A voice file has two halves: how somebody sounds and how they perform. Volt keeps his own sound and borrows the performing from livelier voices of the same free set (Kokoro, Apache-2.0)
MOOD={'host':('am_liam+am_fenrir',1.2,4.15),'win':('am_liam+am_fenrir',1.6,4.5),'oops':('am_liam',1.1,4.0),'tease':('am_puck',1.1,3.9),'tense':('am_echo',1.3,3.7),'calm':('bm_fable',1.,3.5),'plain':('am_liam',0.,3.9)}      # who, how much, syllables a second
ACTS=os.path.join(os.path.dirname(os.path.abspath(__file__)),'acts')
@functools.lru_cache(None)
def actor(mood):
    import sound; v=sound.engine()[2]; who,much,_=MOOD[mood]; d=np.mean([np.fromfile(f'{ACTS}/{w}.bin',dtype=np.float32).reshape(-1,1,256)[:len(v)] for w in who.split('+')],0); x=v.copy(); x[...,128:]=v[...,128:]+much*(d[...,128:]-v[...,128:]); return x
def feel(t):
    """the mood a line asks for, when nobody says which"""
    l=t.lower()
    if re.search(r'^(wrong|nope|not quite|not that one|so close|nearly|oops|unlucky|afraid not|uh-oh|no[.,!]|ooh)\b|^no[.,!]|\bso close\b',l): return 'oops'
    if re.search(r'\b(final|last (question|one|chance)|seconds left|no pressure|are you ready|lights|for the lot|one more)\b',l): return 'tense'
    if re.search(r'\b(breathe|slowly|rest|quiet|goodnight|close your eyes|gently|let it go)\b',l): return 'calm'
    if re.search(r'^(yes|correct|right!|brilliant|got it|you did it|perfect|well done|that.s it)\b|\b(you.ve won|winner|new record)\b',l): return 'win'
    if re.search(r'\b(are you sure|really\?|just brave|i saw that|sandwich|goose|quickly|all day)\b',l): return 'tease'
    return 'host'
def raw(ph,speed,style=None,mood='host'):
    import sound; k,tok,v=sound.engine(); v=actor(mood); a,sr=k.create(ph,voice=v if style is None else np.repeat(v[style:style+1],len(v),0),speed=speed,lang='en-us',is_phonemes=True); return np.asarray(a).reshape(-1).astype(np.float32),sr
def breathe(a,sr,ph):
    """a proper stop between sentences and a small one at commas: the quiet spots are found and made longer"""
    k=len(re.findall(r'[.!?…](?= )',ph)); c=len(re.findall(r'[,;:](?= )',ph))
    if not k+c: return a
    w=int(.012*sr); e=np.sqrt(np.convolve(a*a,np.ones(w)/w,'same')); q=e<max(.004,e.max()*.022); d=np.flatnonzero(np.diff(np.r_[0,q.astype(int),0])); R=[(x,y) for x,y in zip(d[::2],d[1::2]) if y-x>.05*sr and x>.15*sr and y<len(a)-.15*sr]; R=sorted(R,key=lambda r:r[0]-r[1])
    add={r:max(0,int(.42*sr)-(r[1]-r[0])) for r in R[:k]}; add.update({r:max(0,int(.2*sr)-(r[1]-r[0])) for r in R[k:k+c]}); o=[]; p=0
    for r in sorted(add): m=(r[0]+r[1])//2; o+=[a[p:m],np.zeros(add[r],np.float32)]; p=m
    return np.concatenate(o+[a[p:]])
def tidy(a,sr,pitch=PITCH,fx=FX):
    nz=np.where(np.abs(a)>.006)[0]; a=a[max(0,nz[0]-int(.03*sr)):nz[-1]+int(.12*sr)]; a=a/np.abs(a).max()*.8
    r=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-af',f'rubberband=pitch={pitch}:formant=preserved:pitchq=quality,'+fx,'-f','f32le','-ar','24000','-ac','1','-'],input=a.tobytes(),capture_output=True,check=True).stdout
    a=np.nan_to_num(np.frombuffer(r,np.float32).copy(),nan=0,posinf=0,neginf=0); w=1200; e=np.sqrt(np.convolve(a*a,np.ones(w)/w,'same')); loud=np.sqrt(np.mean(a[e>e.max()*.15]**2)+1e-9); a*=.13/loud; p=np.abs(a).max(); a=np.where(np.abs(a)>.75,np.sign(a)*(.75+.2*np.tanh((np.abs(a)-.75)/.2)),a); a[:240]*=np.linspace(0,1,240); a[-1200:]*=np.linspace(1,0,1200); return a.astype(np.float32)
@functools.lru_cache(1)
def ear():
    import narrator,sherpa_onnx as so; d=narrator.get(narrator.ASR); return so.OfflineRecognizer.from_nemo_ctc(model=d+'/model.int8.onnx',tokens=d+'/tokens.txt',num_threads=2)
def hear(a,sr=24000):
    s=ear().create_stream(); s.accept_waveform(sr,np.concatenate([np.zeros(sr//4,np.float32),a,np.zeros(sr//3,np.float32)])); ear().decode_stream(s); return s.result.text
import difflib
bare=lambda p:re.sub(r'[ˈˌːˑʔ\s]|[^\w]','',p).replace('ɾ','t').replace('ᵊ','ə').replace('ᵻ','ə').replace('ɪ','ə').replace('ɐ','ə').replace('i','ə').replace('ɑ','ɔ').replace('ʌ','ə')
def score(want,a):
    """how close what was heard is to what was meant, by sound, so their/there counts as right"""
    h=hear(a); g=bare(sounds(h)[0]) if h.strip() else ''; w=bare(want); return difflib.SequenceMatcher(None,w,g,autojunk=False).ratio(),h
VOW=re.compile('[AIOWYæɑɔəɛɜɪiʊuʌᵊᵻ]')
RATE=4.15      # syllables a second while he's talking: clear, still lively
def even(ph,sp,st,mood='host'):
    """the voice speeds up on some lines and drags on others, so its own speed is measured and put right"""
    n=len(VOW.findall(ph))
    if n<6: return sp
    a,sr=raw(ph,sp,st,mood); w=int(.02*sr); e=np.sqrt(np.convolve(a*a,np.ones(w)/w,'same')); return float(np.clip(sp*MOOD[mood][2]/(n/((e>e.max()*.03).sum()/sr)),sp*.74,sp*1.12))
def say(text,pace=1.,check=True,pitch=PITCH,fx=FX,mood=None):
    """-> samples at 24000, score 0..1, what the listener heard"""
    mood=mood or feel(text); ph,spoken=sounds(text); n=len(ph); best=None; st=None
    base=(.93 if n<30 else .96); tries=[(base,None),(base*.94,None),(base*1.04,None)] if n>=30 else [(base,60),(base,None),(base*.93,60),(base*.97,100),(base*1.05,40)]
    parts=[ph] if n<=330 else split(ph); base2=even(parts[0],base,None,mood)*pace; tries=[(a/base*base2,b) for a,b in tries]
    for sp,st in tries:
        au=[]
        for q in parts:
            a,sr=raw(q,sp,st,mood); a=breathe(a,sr,q); nz=np.where(np.abs(a)>.006)[0]; au+=[a[max(0,nz[0]-400):nz[-1]+1200],np.zeros(int(.22*sr),np.float32)]
        a=tidy(np.concatenate(au[:-1]) if len(parts)>1 else a,sr,pitch,fx)
        if not check: return a,1.,''
        s,h=score(ph,a)
        if best is None or s>best[1]+.004: best=(a,s,h)
        if s>=.97: break
    if best[1]<.95 and mood!='plain':      # hard names: steadier acting and a little slower
        for p in(1.,.9):
            b=say(text,pace*p,True,pitch,fx,'plain')
            if b[1]>best[1]+.01: best=b
    return best
def split(ph):
    o=['']
    for q in re.split(r'(?<=[.!?…]) ',ph): 
        if len(o[-1])+len(q)>300 and o[-1]: o.append(q)
        else: o[-1]=(o[-1]+' '+q).strip()
    return o
def mp3(a,out): subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','24000','-ac','1','-i','-','-c:a','libmp3lame','-b:a','64k','-map_metadata','-1',out],input=a.tobytes(),check=True)
def words_at(text,a,sr=24000):
    """[(word on screen, start, end)] for captions and Volt's mouth: the talking time is shared out by how long each word takes to say, and pauses are skipped"""
    W=text.split(); n=[max(1.,len(re.sub('[ˈˌ]','',sounds(w)[0]))) if re.search(r'\w',w) else .2 for w in W]; w=int(.02*sr); e=np.sqrt(np.convolve(a*a,np.ones(w)/w,'same')); q=e<e.max()*.03; d=np.flatnonzero(np.diff(np.r_[0,q.astype(int),0]))
    for x,y in zip(d[::2],d[1::2]):
        if y-x<.12*sr: q[x:y]=False
    on=np.flatnonzero(~q)/sr; c=np.r_[0,np.cumsum(n)]/sum(n)*(len(on)-1); return [(W[i],float(on[int(c[i])]),float(on[int(c[i+1])])) for i in range(len(W))]
def for_videos():
    """call once at the top of a video script: every sound.say(...) in the animate-anything kit then speaks with this voice"""
    import sound,hashlib,json,soundfile as sf
    def new(text,work,pace=1.,voice='classic'):
        os.makedirs(f'{work}/vo',exist_ok=True); f=f'{work}/vo/n'+hashlib.md5(f'{text}|{pace}|volt3'.encode()).hexdigest()[:12]
        if not os.path.exists(f+'.json'):
            a,s,h=say(text,pace); w=words_at(text,a)
            try:
                import narrator as N; q,ok=N.align(text,a,24000); w=[(x,float(b),float(e)) for x,(_,b,e) in zip(text.split(),q)] if q and ok>.8 and len(q)==len(w) else w      # the listener's own word times when it has them
            except Exception: pass
            if s<.9: print('LISTEN TO THIS ONE:',text,'| heard:',h,flush=True)
            from scipy.signal import resample_poly; from math import gcd; g=gcd(sound.SR,24000); b=resample_poly(a,sound.SR//g,24000//g).astype(np.float32); sf.write(f+'.wav',b,sound.SR); json.dump(w,open(f+'.json','w'))
        return sound.readwav(f+'.wav'),[tuple(q) for q in json.load(open(f+'.json'))]
    sound.say=new
if __name__=='__main__': a,s,h=say(sys.argv[1]); mp3(a,sys.argv[2]); print(round(s,3),'|',h)
