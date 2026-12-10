import json,re,sys,unicodedata,os,base64,urllib.request,time
from concurrent.futures import ThreadPoolExecutor
src=open('/home/claude/gen/sp.py').read().split("# ---- checker ----")[0]
g={'__name__':'x'};exec(src,g);D=g['D']
NK=re.compile('[֑-ׇ]')
P=lambda w:NK.sub('',unicodedata.normalize('NFC',w))
tr={}
for w,e in D.items():
  p=P(w.split('@')[0]);tr.setdefault(p,set()).add(re.sub("[^a-z]","",e[0].lower()))
amb={p for p,s in tr.items() if len(s)>1}
newv=set()
for line in open('/home/claude/gen/um.py'):
  if line.startswith('VP('):
    for w in re.findall(r'"([א-ת֑-ׇ]+)"',line): newv.add(P(w))
  if '":(' in line:
    for w in re.findall(r'"([א-ת֑-ׇ]+)(?:@[a-z]+)?":',line): newv.add(P(w))
import json as _jj
for _e in _jj.load(open('/home/claude/gen/pf.json')).values():
  for _w in _e['p']+_e['f']: newv.add(P(_w))
def prep(t,keep=()):
  t=re.sub(r'\s*\([A-Za-z ,]+\)','',t.replace('…','').replace(' · ',', '))
  out=[]
  for w in t.split(' '):
    core=re.sub(r'^[^א-ת]+|[^א-ת֑-ׇ]+$','',w)
    pc=P(core)
    if core and (pc in amb or any(pc[i:] in newv for i in range(0,3)) or pc in keep or re.match('ו[ְֶ]',unicodedata.normalize('NFC',core))): out.append(w)
    else: out.append(NK.sub('',w))
  return re.sub(r'\s+',' ',' '.join(out)).strip()
if __name__=='__main__':
  miss=json.load(open('/home/claude/work/miss_new.json'))
  items=[(k,prep(s)) for s,k in miss]
  for k,t in items[:40]: print(t)
  print(len(items))
  json.dump(items,open('/home/claude/work/todo7.json','w'),ensure_ascii=False)
