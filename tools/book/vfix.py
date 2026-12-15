# "and" is always "ve" in everyday Hebrew: וּמִיץ umits -> וְמִיץ vemits (וֶ before a shva), b/k/p stay hard after it
import re,sys
MARK='[֑-ׇ]'
def he_fix(he):
    if not he.startswith('וּ') or len(re.sub(MARK,'',he))<3: return he
    rest=he[2:]
    m=re.match('([א-ת])('+MARK+'*)',rest)
    if not m: return he
    L,mk=m.group(1),m.group(2)
    v='ֶ' if 'ְ' in mk else 'ְ'
    if L in 'בכפ' and 'ּ' not in mk: mk='ּ'+mk
    if v=='ֶ': mk=mk  # keep the shva on the next letter
    return 'ו'+v+L+mk+rest[m.end():]
def tr_fix(he,tr):
    pl=re.sub(MARK,'',he)
    if not pl.startswith('ו') or len(pl)<3 or not tr: return tr
    up=tr[0]=='U'
    if tr[0] not in 'uU': return tr
    r=tr[1:]
    if not r or r[0] in "aeiou": return tr   # not the "u-" of "and" (e.g. a real word)
    L=pl[1]
    if L=='ב' and r.startswith('v'): r='b'+r[1:]
    elif L in 'כ' and r.startswith('ch'): r='k'+r[2:]
    elif L=='פ' and r.startswith('f'): r='p'+r[1:]
    return ('Ve' if up else 've')+r
def fix_text(s):
    n=[0]
    def tok(m):
        he,tr=m.group(1),m.group(2)
        # multi-word tokens: fix word by word
        hw=he.split(' ');tw=tr.split(' ')
        if len(hw)==len(tw):
            nh=[he_fix(h) for h in hw];nt=[tr_fix(h,t) for h,t in zip(hw,tw)]
        else:
            nh=[he_fix(h) for h in hw];nt=tw
        out='{'+' '.join(nh)+'|'+' '.join(nt)+'|'
        if out!=m.group(0): n[0]+=1
        return out
    s=re.sub(r'\{([^{}|]+)\|([^{}|]*)\|',tok,s)
    # JSON pairs "he","tr" (word lists, tables)
    def pair(m):
        he,tr=m.group(1),m.group(2);nh,nt=he_fix(he),tr_fix(he,tr)
        if (nh,nt)!=(he,tr): n[0]+=1
        return '"'+nh+'", "'+nt+'"' if ', "' in m.group(0) else '"'+nh+'","'+nt+'"'
    s=re.sub(r'"([א-ת][א-ת֑-ׇ]*)",\s?"([a-zA-Z\'][a-zA-Z\' ]*)"',pair,s)
    # plain pairs he|tr (lexicon lines, app data)
    def bar(m):
        he,tr=m.group(1),m.group(2);nh,nt=he_fix(he),tr_fix(he,tr)
        if (nh,nt)!=(he,tr): n[0]+=1
        return nh+'|'+nt
    s=re.sub(r'(?<![א-ת֑-ׇ{])([א-ת][א-ת֑-ׇ]*)\|([a-zA-Z\'][a-zA-Z\']*)(?=[|"\n,;\]\s])',bar,s)
    # remaining vowelled וּ words anywhere in Hebrew text (sentences shown with nikud)
    def wordfix(m):
        w=m.group(0);nw=he_fix(w)
        if nw!=w: n[0]+=1
        return nw
    s=re.sub(r'(?<![א-ת֑-ׇ])וּ[א-ת֑-ׇ]+',wordfix,s)
    # and never "va": וַאֲנִי -> וְאֲנִי ve'ani
    from va2ve import fix_text as _va
    s,k=_va(s);n[0]+=k
    return s,n[0]
if __name__=='__main__':
    for f in sys.argv[1:]:
        t=open(f).read();t2,k=fix_text(t)
        if t2!=t: open(f,'w').write(t2)
        print(f,k)
