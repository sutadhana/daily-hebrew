import json,base64,os,urllib.request,time
from concurrent.futures import ThreadPoolExecutor
KEY=open(os.path.expanduser('~/.secrets/gtts_key')).read().strip()
URL='https://texttospeech.googleapis.com/v1/text:synthesize?key='+KEY
OUT='/home/claude/daily-hebrew/audio/'
todo=[x for x in json.load(open('/home/claude/work/todo7.json')) if not os.path.exists(OUT+x[0]+'.mp3')]
print(len(todo),sum(len(t) for k,t in todo),'chars')
def synth(kt):
    k,text=kt
    body={'input':{'text':text},'voice':{'languageCode':'he-IL','name':'he-IL-Wavenet-A'},'audioConfig':{'audioEncoding':'MP3','sampleRateHertz':24000}}
    for a in range(4):
        try:
            r=urllib.request.Request(URL,json.dumps(body).encode(),{'Content-Type':'application/json'})
            d=json.load(urllib.request.urlopen(r,timeout=60));open(OUT+k+'.mp3','wb').write(base64.b64decode(d['audioContent']));return True
        except Exception as e: err=e;time.sleep(2+a*3)
    print('FAIL',text,err);return False
with ThreadPoolExecutor(6) as ex: res=list(ex.map(synth,todo))
idx='/home/claude/daily-hebrew/audio-index.txt';have=open(idx).read().strip()
add=''.join(k for (k,t),o in zip(todo,res) if o and k not in have)
open(idx,'w').write(have+add);print(sum(res),'of',len(todo))
