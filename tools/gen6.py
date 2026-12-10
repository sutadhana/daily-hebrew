# Record the sentences that share their letters with another reading (lach / lecha, kanita / kanit ...).
# Each reading gets its own clip, keyed with its vowels (auKeyN in index.html). Run: python3 tools/gen6.py go
# The words that differ keep their vowels, so the voice reads them right; the rest is read without vowels as before.
import json,base64,os,urllib.request,time,sys
KEY=open(os.path.expanduser('~/.secrets/gtts_key')).read().strip()
URL='https://texttospeech.googleapis.com/v1/text:synthesize?key='+KEY
D=os.path.dirname(os.path.abspath(__file__))+'/..'
items=json.load(open(D+'/tools/audio-amb.json'))
def synth(it):
    body={'input':{'text':it['say']},'voice':{'languageCode':'he-IL','name':'he-IL-Wavenet-A'},'audioConfig':{'audioEncoding':'MP3','sampleRateHertz':24000}}
    for a in range(4):
        try:
            r=urllib.request.Request(URL,json.dumps(body).encode(),{'Content-Type':'application/json'})
            d=json.load(urllib.request.urlopen(r,timeout=60));open(D+'/audio/'+it['k']+'.mp3','wb').write(base64.b64decode(d['audioContent']));return True
        except Exception as e: err=e;time.sleep(2+a*3)
    print('FAIL',it['he'],err);return False
if len(sys.argv)>1:
    ok=[synth(it) for it in items]
    idx=D+'/audio-index.txt';have=open(idx).read().strip()
    add=''.join(it['k'] for it,o in zip(items,ok) if o and it['k'] not in have)
    open(idx,'w').write(have+add);print(sum(ok),'of',len(items))
