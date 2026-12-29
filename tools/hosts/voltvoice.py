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
HOMO=[(r'(?<=\bin )Nice\b|\bNice(?=, (?:in |on )?(?:the south of )?(?:France|the French|the Riviera))','nˈis'),(r'\bPolish\b(?! (?:your|the|it|off|up|my|his|her|their)\b)','pˈOlɪʃ'),(r'\blead(?= (?:pipe|poisoning|weight|paint|roof|shot)\b| is a (?:heavy |soft |dull |chemical )?(?:metal|element))|(?<=made of )lead\b|(?<=gold or )lead\b|(?<=iron or )lead\b|(?<=gold and )lead\b|(?<=iron and )lead\b','lˈɛd'),(r'\blead(?= (?:pipe|pipes|paint|weight|weights|mine|mines|miner|miners|poisoning|pencil|balloon|shot|acid))','lˈɛd'),(r'(?<=made of )lead\b','lˈɛd'),(r'(?<=heavy as )lead\b','lˈɛd'),(r'\b(?:Lead)(?= is (?:a|the) (?:metal|heavy))','lˈɛd'),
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
KING=r"(Henry|Louis|Elizabeth|George|Edward|Charles|James|William|Richard|Philip|Napoleon|Ramesses|Rameses|Catherine|Pius|Leo|Benedict|Gregory|Innocent|Clement|Urban|Francis|Ivan|Peter|Nicholas|Alexander|Frederick|Ptolemy|Cleopatra|Darius|Xerxes|Mary|Margaret|Christian|Gustav|Haakon|Harald|Malcolm|Alfonso|Ferdinand|Umberto|Wilhelm|Thutmose|Amenhotep|Seti|Paul)"
TH="zeroth first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth sixteenth seventeenth eighteenth nineteenth twentieth twenty-first twenty-second twenty-third".split()
def roman(x):
    V=dict(I=1,V=5,X=10,L=50,C=100); n=[V[c] for c in x]; return sum(-a if a<b else a for a,b in zip(n,n[1:]+[0]))
def first(t):
    """kings, wars, film numbers, formulas and minus signs, before anything else touches them"""
    RN=r"(?=[IVXL])(L?X{0,3}(?:IX|IV|V?I{0,3}))"
    t=re.sub(r"\b"+KING+" "+RN+r"\b(?!’|')",lambda m:f"{m[1]} the {TH[roman(m[2])]}" if 0<roman(m[2])<24 and not(m[2]=='I' and re.match(r" (?:think|know|am|can|could|do|did|had|have|would|will|want|see|saw|said|love|like|mean|guess)\b",m.string[m.end():])) else m[0],t)
    t=re.sub(r"\b(World War|Part|Chapter|Act|Scene|Volume|Type|Phase|Round|Final Fantasy|Mark|Apollo) (I|V|X)\b(?!’|'| (?:think|know|am|can|said|have))",lambda m:f"{m[1]} {roman(m[2])}",t)
    t=re.sub(r"\b([A-Z][a-z]+) "+RN+r"\b",lambda m:f"{m[1]} {roman(m[2])}" if len(m[2])>1 else m[0],t)
    t=re.sub(r"(?<![\w-])[-−–](?=\d)","minus ",t); t=re.sub(r"(\d)½",r"\1 and a half",t)
    for a,b in (("H2O","aitch two oh"),("CO2","see oh two"),("H₂O","aitch two oh"),("CO₂","see oh two"),("O2","oh two"),("E = ?mc²","E equals em see squared"),("E=mc2","E equals em see squared"),("π","pie"),("×"," times "),("÷"," divided by ")): t=re.sub(r"(?<![A-Za-z])"+a+r"(?![A-Za-z0-9])" if a[0].isalpha() else a,b,t)
    return t
def write_out(t):
    """what is on the screen -> what a person would say"""
    t=re.sub(r'<[^>]*>',' ',t).replace('&amp;','&').replace('\u00a0',' ').replace("'", '’'); t=re.sub(r'[\U0001F000-\U0001FAFF\u2600-\u27BF\uFE0F★●▲■]',' ',t); t=re.sub(r'[“”"*_#]','',t); t=re.sub(r'\s*(?:—|–(?!\d)| - )\s*',', ',t); t=re.sub(r'\.{3,}|…','… ',t)
    N=r'\d(?:[\d,]*\d)?(?:\.\d+)?'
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
    t=write_out(first(t)); hold=[]
    def put(w,p): hold.append((w,p)); return f'\ue000{len(hold)-1}\ue001'
    for a,p in HOMO: t=re.sub(a,lambda m:put(m[0],p),t)
    for w in sorted(LEX,key=len,reverse=True): t=re.sub(r'(?<![\w’\ue000])'+re.escape(w)+r'(?![\w\ue001]|’(?!s))',lambda m:put(m[0],LEX[w]),t,flags=re.I)
    t=re.sub('\ue000(\\d+)\ue001(’s)?',lambda m:(lambda w,p:f'[{w}{m[2] or ""}](/{p}{("" if not m[2] else "ᵻz" if p[-1] in "szʃʒʧʤ" else "s" if p[-1] in "ptkfθ" else "z")}/)')(*hold[int(m[1])]),t); t=t.replace('’',"'")
    ph,tk=g2p()(t); ph=ph.replace('❓','').strip(); ph+=t.strip()[-1] if t.strip()[-1:] in '.!?…' and ph[-1:] not in '.!?…' else ''; return ph,re.sub(r'\[([^\]]+)\]\(/[^)]*/\)',r'\1',t)
for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'names.tsv'),encoding='utf8'):      # names checked against three pronouncing dictionaries
    if '\t' in l: k,p=l.rstrip('\n').split('\t'); [LEX.__setitem__(x,p) for x in{k,k.replace("'",'’')}]
# ---- speaking
HZ=48000        # studio rate, full range of sound
FX="highpass=f=60,equalizer=f=170:t=q:w=.8:g=1,equalizer=f=450:t=q:w=1:g=-.8,acompressor=threshold=0.12:ratio=1.5:attack=20:release=200:knee=8"      # as little as possible: heavier effects made him sound processed
PITCH=.965
# ---- acting. A voice file has two halves: how somebody sounds and how they perform. Volt keeps his own sound and borrows the performing from livelier voices of the same free set (Kokoro, Apache-2.0)
MOOD={'host':('am_liam+am_fenrir',1.2,4.15),'win':('am_liam+am_fenrir',1.6,4.5),'oops':('am_liam',1.1,4.0),'tease':('am_puck',1.1,3.9),'tense':('am_echo',1.15,3.7),'calm':('bm_fable',.5,3.5),'plain':('am_liam',0.,3.9),
      'ask':('am_liam+am_fenrir',.9,4.0),'quick':('am_liam+am_fenrir',1.,5.0),'offer':('am_echo+am_liam',1.1,3.6)}      # who, how much, syllables a second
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
    if l.strip().endswith('?') and re.search(r'\b(what|which|who|whose|where|when|how many|how much|how long|how far|name)\b',l): return 'ask'
    return 'host'
def raw(ph,speed,style=None,mood='host'):
    import sound; k,tok,v=sound.engine(); v=actor(mood); a,sr=k.create(ph,voice=v if style is None else np.repeat(v[style:style+1],len(v),0),speed=speed,lang='en-us',is_phonemes=True); return np.asarray(a).reshape(-1).astype(np.float32),sr
HELD='/encoder/Round_output_0'
@functools.lru_cache(1)
def _timed():
    """the same model, asked for one more thing: how long it held every sound. A few bytes on the end of the file do it"""
    import sound,onnxruntime as o; k,_,_=sound.engine(); f=getattr(k.sess,'_model_path',None) or os.environ.get('KOKORO_MODEL'); n=HELD.encode(); v=bytes([10,len(n)])+n+bytes([18,4,10,2,8,1]); q=o.SessionOptions(); q.log_severity_level=3
    return o.InferenceSession(open(f,'rb').read()+bytes([58,len(v)+2,98,len(v)])+v,q),k
def timed(ph,speed,style=None,mood='host'):
    """the sound, and for every letter of the sounds: [letter, first sample, last sample]"""
    s,k=_timed(); v=actor(mood); keep=[c in k.tokenizer.vocab for c in ph]; ids=k.tokenizer.tokenize(ph)[:508]; st=v[min(len(ids),len(v)-1) if style is None else style].reshape(1,-1).astype(np.float32); names=[i.name for i in s.get_inputs()]; ty={i.name:i.type for i in s.get_inputs()}
    feed={names[0]:np.array([[0,*ids,0]],np.int64),'style':st,'speed':np.array([speed],np.int32 if 'int32' in ty['speed'] else np.float32)}; a,d=s.run([s.get_outputs()[0].name,HELD],feed); a=np.nan_to_num(np.asarray(a).reshape(-1).astype(np.float32)); d=np.maximum(1,np.round(np.asarray(d).reshape(-1))); u=len(a)/d.sum(); at=d[0]*u; j=1; G=[]
    for c,ok in zip(ph,keep):
        if ok and j>=len(d)-1: break
        n=d[j]*u if ok else 0; j+=ok; G.append((c,at,at+n)); at+=n
    return a,24000,G
def breathe(a,sr,G):
    """a proper stop between sentences and a small one at commas. The model says when it reached each full stop and comma, so the extra quiet goes exactly there.
    It used to go to the quietest spots, which were sometimes in the middle of a word: that was the voice sticking. Never go back to that"""
    w=int(.012*sr); e=np.sqrt(np.convolve(a*a,np.ones(w)/w,'same')); lim=max(.004,e.max()*.022); add=[]; i=0
    while i<len(G)-1:
        c=G[i][0]
        if c not in '.!?…,;:—': i+=1; continue
        j=i
        while j+1<len(G) and not re.match(r'[^\W\d_]|[ˈˌ]',G[j+1][0]): j+=1
        if j>=len(G)-1: break
        x,y=max(0,int(G[i][1])),min(len(a)-1,int(G[j][2])); i=j+1
        if y-x<24: continue
        m=x+int(np.argmin(e[x:y+1])); f=t=m
        while f>0 and e[f-1]<lim: f-=1
        while t<len(a)-1 and e[t+1]<lim: t+=1
        n=int((.36 if c in '.!?…' else .13)*sr)-(t-f)
        if n>0: add.append((m,n))
    o=[]; p=0
    for m,n in add+[(len(a),0)]:
        k=a[p:m].copy(); f=min(120,len(k))
        if f and p: k[:f]*=np.linspace(0,1,f)
        if f and n: k[-f:]*=np.linspace(1,0,f)
        o+=[k,np.zeros(n,np.float32)]; p=m
    return np.concatenate(o)
@functools.lru_cache(1)
def _air():
    import onnxruntime as o; q=o.SessionOptions(); q.log_severity_level=3; return o.InferenceSession(os.path.join(os.path.dirname(os.path.abspath(__file__)),'finish','air.onnx'),q)
def air(a,g=.5):
    """the voice engine stops at 12 kHz, which sounds like a phone next to a studio. This puts the breath and sparkle above 11 kHz back and leaves everything under it alone"""
    from scipy.signal import resample_poly,firwin,fftconvolve
    if len(a)<9600: return a
    y=_air().run(None,{'x':resample_poly(a,1,3).astype(np.float32)[None,None]})[0].reshape(-1)[:len(a)]; y=np.pad(y,(0,len(a)-len(y))); h=firwin(401,11000,fs=HZ,pass_zero=False); l=firwin(401,11000,fs=HZ); return (fftconvolve(a,l,'same')+g*fftconvolve(y,h,'same')).astype(np.float32)
def tidy(a,sr,pitch=PITCH,fx=FX):
    """studio finish. Volt's lower pitch comes from slowing the tape (one() speaks faster to make up for it), never from a pitch effect: that was what made him sound processed"""
    from scipy.signal import resample_poly; from math import gcd; import pyloudnorm as pl,warnings
    nz=np.where(np.abs(a)>.006)[0]; a=a[max(0,nz[0]-int(.03*sr)):nz[-1]+int(.14*sr)]; q=round(1000/pitch); u=q*(HZ//sr); g=gcd(u,1000); a=resample_poly(a,u//g,1000//g).astype(np.float32); a=a/np.abs(a).max()*.7
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(HZ),'-ac','1','-i','-','-af',fx,'-f','f32le','-ar',str(HZ),'-ac','1','-'],input=a.tobytes(),capture_output=True,check=True).stdout,np.float32).copy(); a=air(np.nan_to_num(a))
    with warnings.catch_warnings():
        warnings.simplefilter('ignore'); L=pl.Meter(HZ,block_size=.2).integrated_loudness(np.pad(a.astype(np.float64),(0,max(0,HZ//4-len(a)))))
    a=a*10**((-17-max(-60,L))/20); a=np.where(np.abs(a)>.8,np.sign(a)*(.8+.14*np.tanh((np.abs(a)-.8)/.14)),a); a[:480]*=np.linspace(0,1,480); a[-3600:]*=np.linspace(1,0,3600)**2; return a.astype(np.float32)
@functools.lru_cache(1)
def ear():
    import narrator,sherpa_onnx as so; d=narrator.get(narrator.ASR); return so.OfflineRecognizer.from_nemo_ctc(model=d+'/model.int8.onnx',tokens=d+'/tokens.txt',num_threads=2)
def hear(a,sr=HZ):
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
    a,sr=raw(ph,sp,st,mood); w=int(.02*sr); e=np.sqrt(np.convolve(a*a,np.ones(w)/w,'same')); return float(np.clip(sp*MOOD[mood][2]/(n/((e>e.max()*.03).sum()/sr)),sp*.74,sp*(1.35 if mood=='quick' else 1.12)))
def say(text,pace=1.,check=True,pitch=PITCH,fx=FX,mood=None):
    """one line. [1.2] in it is a silence of 1.2 seconds, *word* leans on a word. "You said... [1] Blackbeard. [1.8] And that's right!" """
    parts=re.split(r'\s*\[(\d*\.?\d+)\]\s*',text.strip()); mood0=mood; out=[]; S=[]; H=[]
    for i,p in enumerate(parts):
        if i%2: out.append(np.zeros(int(float(p)*HZ),np.float32)); continue
        if not p: continue
        lean=[k for k,w in enumerate(p.split()) if w.startswith('*')]; p=p.replace('*',''); a,s,h=one(p,pace,check,pitch,fx,mood0 or feel(p))
        if lean:
            W=words_at(p,a); g=np.ones(len(a),np.float32)
            for k in lean: x,y=int(W[k][1]*HZ),int(W[k][2]*HZ); g[max(0,x-1200):y+1200]=1.4
            g=np.convolve(g,np.hanning(2880)/np.hanning(2880).sum(),'same').astype(np.float32); a=a*g; a=np.where(np.abs(a)>.8,np.sign(a)*(.8+.17*np.tanh((np.abs(a)-.8)/.17)),a).astype(np.float32)
        out.append(a); S.append((s,len(p))); H.append(h)
    return np.concatenate(out),sum(a*b for a,b in S)/max(1,sum(b for _,b in S)),' '.join(H)
def one(text,pace=1.,check=True,pitch=PITCH,fx=FX,mood=None):
    """-> samples at HZ (48000), score 0..1, what the listener heard"""
    mood=mood or feel(text); ph,spoken=sounds(text); n=len(ph); best=None; st=None
    base=(.93 if n<30 else .96); tries=[(base,None),(base*.94,None),(base*1.04,None)] if n>=30 else [(base,60),(base,None),(base*.93,60),(base*.97,100),(base*1.05,40)]
    parts=[ph] if n<=330 else split(ph); base2=even(parts[0],base,None,mood)*pace; tries=[(a/base*base2/pitch,b) for a,b in tries]
    for sp,st in tries:
        au=[]
        for q in parts:
            a,sr,G=timed(q,sp,st,mood); a=a if mood=='quick' else breathe(a,sr,G); nz=np.where(np.abs(a)>.006)[0]; au+=[a[max(0,nz[0]-400):nz[-1]+1200],np.zeros(int(.22*sr),np.float32)]
        a=tidy(np.concatenate(au[:-1]) if len(parts)>1 else a,sr,pitch,fx)
        if not check: return a,1.,''
        s,h=score(ph,a)
        if best is None or s>best[1]+.004: best=(a,s,h)
        if s>=.97: break
    if best[1]<.95 and mood!='plain':      # hard names: steadier acting and a little slower
        for p in(1.,.9):
            b=one(text,pace*p*(1.2 if mood=='quick' else 1.),True,pitch,fx,'plain')
            if b[1]>best[1]+.01: best=b
    return best
def split(ph):
    o=['']
    for q in re.split(r'(?<=[.!?…]) ',ph): 
        if len(o[-1])+len(q)>300 and o[-1]: o.append(q)
        else: o[-1]=(o[-1]+' '+q).strip()
    return o
def mp3(a,out,rate='96k'): subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(HZ),'-ac','1','-i','-','-c:a','libmp3lame','-b:a',rate,'-map_metadata','-1',out],input=a.tobytes(),check=True)
def words_at(text,a,sr=HZ):
    """[(word on screen, start, end)] for captions and Volt's mouth: the talking time is shared out by how long each word takes to say, and pauses are skipped"""
    text=re.sub(r"\s*\[\d*\.?\d+\]\s*"," ",text).replace("*",""); W=text.split(); n=[max(1.,len(re.sub('[ˈˌ]','',sounds(w)[0]))) if re.search(r'\w',w) else .2 for w in W]; w=int(.02*sr); e=np.sqrt(np.convolve(a*a,np.ones(w)/w,'same')); q=e<e.max()*.03; d=np.flatnonzero(np.diff(np.r_[0,q.astype(int),0]))
    for x,y in zip(d[::2],d[1::2]):
        if y-x<.12*sr: q[x:y]=False
    on=np.flatnonzero(~q)/sr; c=np.r_[0,np.cumsum(n)]/sum(n)*(len(on)-1); return [(W[i],float(on[int(c[i])]),float(on[int(c[i+1])])) for i in range(len(W))]
def for_videos():
    """call once at the top of a video script: every sound.say(...) in the animate-anything kit then speaks with this voice"""
    import sound,hashlib,json,soundfile as sf
    def new(text,work,pace=1.,voice='classic'):
        os.makedirs(f'{work}/vo',exist_ok=True); f=f'{work}/vo/n'+hashlib.md5(f'{text}|{pace}|volt6'.encode()).hexdigest()[:12]
        if not os.path.exists(f+'.json'):
            a,s,h=say(text,pace); w=words_at(text,a)
            try:
                import narrator as N; q,ok=N.align(re.sub(r'\s*\[[\d.]+\]\s*',' ',text).replace('*',''),a,HZ); w=[(x,float(b),float(e)) for x,(_,b,e) in zip([v[0] for v in w],q)] if q and ok>.8 and len(q)==len(w) else w      # the listener's own word times when it has them
            except Exception: pass
            if s<.9: print('LISTEN TO THIS ONE:',text,'| heard:',h,flush=True)
            from scipy.signal import resample_poly; from math import gcd; g=gcd(sound.SR,HZ); b=resample_poly(a,sound.SR//g,HZ//g).astype(np.float32); sf.write(f+'.wav',b,sound.SR); json.dump(w,open(f+'.json','w'))
        return sound.readwav(f+'.wav'),[tuple(q) for q in json.load(open(f+'.json'))]
    sound.say=new
if __name__=='__main__': a,s,h=say(sys.argv[1]); mp3(a,sys.argv[2]); print(round(s,3),'|',h)
