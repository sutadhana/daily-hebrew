# Re-record the clips where "and" was read "va" (now always "ve"): same voice and settings as all other clips.
# Each clip keeps its key (the key ignores vowels); the vav is written with segol in "say" so the voice reads "ve".
# Run: python3 tools/rec_va.py go [list.json]   (default tools/audio-va.json; tools/audio-u.json = 3 clips still read "u"), then raise AUDIO in sw.js (daily-hebrew-audio-N) so phones drop the old clips.
import json,base64,os,urllib.request,time,sys
KEY=open(os.path.expanduser('~/.secrets/gtts_key')).read().strip()
URL='https://texttospeech.googleapis.com/v1/text:synthesize?key='+KEY
D=os.path.dirname(os.path.abspath(__file__))+'/..'
items=json.load(open(sys.argv[2] if len(sys.argv)>2 else D+'/tools/audio-va.json'))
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
