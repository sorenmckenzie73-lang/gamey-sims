"""python3 tools/hosts/testvoice.py   the tricky words and lines Volt must always get right"""
import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__))); from voltvoice import sounds,write_out
T='''Is it 4, 9 or 16?|fˈɔɹ, nˈIn
Henry VIII had six wives.|ði ˈAθ hæd
World War II ended.|wˈɔɹ tˈu
World War I began.|wˈɔɹ wˈʌn
Rocky IV, then.|fˈɔɹ,
It's -40°C outside.|mˈInəs fˈɔɹɾi
H2O is water.|ˈAʧ tˈu ˈO
Is Nice in France?|nˈIs
We went to the beach in Nice.|nˈis
Polish food is great.|pˈOlɪʃ
Chopin was Polish.|ʃˈOpæn
Who was Descartes?|dAkˈɑɹt
Deimos orbits Mars.|dˈImɑs
Goethe wrote Faust.|ɡˈɜɹtə
Pepys kept a diary.|pˈips
Anansi is a spider.|ənˈɑnsi
There's a tear in his eye.|tˈɪɹ
Don't tear it.|tˈɛɹ
The bass player is loud.|bˈAs
A sea bass bit me.|bˈæs
Object to that object.|əbʤˈɛkt tə ðæt ˈɑbʤəkt
It's made of lead.|lˈɛd
You're in the lead!|lˈid
Close the door.|klˈOz
So close!|klˈOs
Wind it up.|wˈInd
The wind is cold.|wˈɪnd
Take a bow.|bˈW
Use a bow and arrow.|bˈO
We live here.|lˈɪv
This is a live show.|lˈIv
I read it yesterday.|ɹˈɛd
I like to read.|ɹˈid
You have read the rules.|ɹˈɛd
Wait a minute.|mˈɪnət
Present the prize.|pɹizˈɛnt
Open the present.|pɹˈɛzᵊnt
The Sahara Desert is dry.|dˈɛzəɹt
Don't desert the team.|dəzˈɜɹt
What's the use?|jˈus
Use your brain.|jˈuz
That's a good excuse.|kjˈus
Excuse me.|kjˈuz
Record your score.|ɹəkˈɔɹd
A world record!|ɹˈɛkəɹd
Row the boat.|ɹˈO
Polish the lamp.|pˈɑlɪʃ
Polish food is good.|pˈOlɪʃ
The number is two.|nˈʌmbəɹ
Does the doe see the does?|dˈʌz
They were too close to the clothes.|klˈOs
He wound it up.|wˈWnd
It increased by a big increase.|ˈɪnkɹˌis
The content is fun.|kˈɑnt
They conduct the band.|kəndˈʌkt
She wants to separate the separate piles.|sˈɛpəɹət
Can you estimate it?|ˈɛstəmˌAt
What's your estimate?|ˈɛstəmət
The house is big.|hˈWs
He's used to it.|jˈus
It's 9:05 PM.|pˈi ˈɛm.
At 7 a.m. we go.|ˈA ˈɛm
In 1999 and 2024.|twˈɛnti fˈɔɹ
He scored 1999 points.|θˈWzᵊnd
The 1980s were loud.|ˈAɾiz
It weighs 1 kg.|kˈilO
£2.50 please.|fˈɪfti
GO! NOW! RUN!|ɡˌO! nˈW! ɹˈʌn!
NASA and the UK.|nˈæsə
1,000,000 people|mˈɪljᵊn
3.14 is pi.|pˈYnt wˈʌn fˈɔɹ
-5°C outside.|dəɡɹˈiz
No. I can see it.|nˈO.
No. 5 is alive.|nˈʌmbəɹ
In 1969, two of them.|sˈɪksti nˈIn
It’s 5 vs. 6.|vˈɜɹsəs'''
bad=0
for l in T.split('\n'):
    t,w=l.split('|')[:2]; p=sounds(t)[0]
    if w not in p and w.replace('ˈ','ˌ') not in p: bad+=1; print('??',t,'| want',w,'| got',p,'|',write_out(t))
print('wrong:',bad,'of',len(T.split('\n')))
