# record what is missing: homographs (amb.json) and "and" words (וְ/וֶ) keep their vowels so the voice reads them right
import json,base64,os,urllib.request,time,re,sys
from concurrent.futures import ThreadPoolExecutor
KEY=open(os.path.expanduser('~/.secrets/gtts_key')).read().strip()
URL='https://texttospeech.googleapis.com/v1/text:synthesize?key='+KEY
OUT='/home/claude/daily-hebrew/audio/'
NK=re.compile('[֑-ׇ]')
amb=set(json.load(open('/home/claude/amb.json')))-{'עברית','ל','מ','בחיפה','ובערב'}
items=json.load(open('/home/claude/missing.json'))
def prep(t):
    out=[]
    for w in re.split(r'(\s+)',t):
        core=re.sub(r'^[^א-ת]+|[^א-ת֑-ׇ]+$','',w)
        if core and (NK.sub('',core) in amb or NK.sub('',core) in {'שכתבת','כשאת','שם','שמה','שמו','שמת','אהבה','אהבו','קמה','באה','עלה','רצה','רצו','בכית','אוכל','שאלה','דבר','ספר','בקר','בקרה','בקרו','ספרה','ספרו','נשמע','ירד','נראה','כשהיית','היית','עברו','בנו','שכן','קורא','קוראת','יקרה'} or re.match('ו[ְֶ]',core)): out.append(w)
        else: out.append(NK.sub('',w))
    return re.sub(r'\s+',' ',''.join(out)).strip()
todo=[(it['k'],prep(it['text'])) for it in items if not os.path.exists(OUT+it['k']+'.mp3')]
print(len(todo));[print(t) for k,t in todo[:60]]
def synth(kt):
    k,text=kt
    body={'input':{'text':text},'voice':{'languageCode':'he-IL','name':'he-IL-Wavenet-A'},'audioConfig':{'audioEncoding':'MP3','sampleRateHertz':24000}}
    for a in range(4):
        try:
            r=urllib.request.Request(URL,json.dumps(body).encode(),{'Content-Type':'application/json'})
            d=json.load(urllib.request.urlopen(r,timeout=60)); open(OUT+k+'.mp3','wb').write(base64.b64decode(d['audioContent'])); return True
        except Exception as e: err=e; time.sleep(2+a*3)
    print('FAIL',text,err); return False
if len(sys.argv)>1:
    with ThreadPoolExecutor(6) as ex: res=list(ex.map(synth,todo))
    print(sum(res),'of',len(todo))
