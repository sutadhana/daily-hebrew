# Unit 1 of the speaking-first path: source text, word table, checker and generator.
import re,json,unicodedata,sys,os
N=lambda x:unicodedata.normalize('NFD',x)
# word: (translit, meaning in context, lesson it enters, base word it is built on or None)
RAW={
# names and places (not counted as vocabulary)
"דָּוִד":("david","David",0),"דָּנָה":("dana","Dana",0),"מִיכַל":("michal","Michal",0),"יוֹסִי":("yosi","Yossi",0),"מוֹר":("mor","Mor, your teacher",0),
"וְדָוִד":("vedavid","and David",0),"וְדָנָה":("vedana","and Dana",0),
# 1
"שָׁלוֹם":("shalom","hello",1),"אֲנִי":("ani","I",1),"אַתָּה":("ata","you (to a man)",1),"אַתְּ":("at","you (to a woman)",1),"מִי":("mi","who",1),"כֵּן":("ken","yes",1),"לֹא":("lo","no, not",1),
# 2
"הוּא":("hu","he",2),"הִיא":("hi","she",2),"אוֹ":("o","or",2),"גַּם":("gam","also, too",2),
"מוֹרֶה":("more","a teacher (a man)",2),"מוֹרָה":("mora","a teacher (a woman)",2),"סְטוּדֶנְט":("student","a student (a man)",2),"סְטוּדֶנְטִית":("studentit","a student (a woman)",2),
"וְ":("ve","and",2),"וְאַתָּה":("ve'ata","and you (to a man)",2,"אַתָּה"),"וְאַתְּ":("ve'at","and you (to a woman)",2,"אַתְּ"),"וַאֲנִי":("va'ani","and I",2,"אֲנִי"),"וְהוּא":("vehu","and he",2,"הוּא"),"וְהִיא":("vehi","and she",2,"הִיא"),"וּמִי":("umi","and who",2,"מִי"),
# 3
"מֵאֵיפֹה":("me'eifo","where from",3),"מִ":("mi","from",3),"יִשְׂרָאֵל":("yisra'el","Israel",3),
"מִיִּשְׂרָאֵל":("miyisra'el","from Israel",3,"יִשְׂרָאֵל"),"מֵאָמֶרִיקָה":("me'amerika","from America",3),"מֵאַנְגְלִיָּה":("me'angliya","from England",3),"מִקָּנָדָה":("mikanada","from Canada",3),
"וּמֵאֵיפֹה":("ume'eifo","and where from",3,"מֵאֵיפֹה"),"נָעִים":("na'im","pleasant · נָעִים מְאוֹד = nice to meet you",3),"מְאוֹד":("me'od","very",3),
# 4
"אֵיפֹה":("eifo","where",4),"וְאֵיפֹה":("ve'eifo","and where",4,"אֵיפֹה"),"גָּר":("gar","live, lives (a man)",4),"גָּרָה":("gara","live, lives (a woman)",4),"בְּ":("be","in",4),
"בְּיִשְׂרָאֵל":("beyisra'el","in Israel",4,"יִשְׂרָאֵל"),"בְּתֵל":("betel","in Tel",4),"אָבִיב":("aviv","Aviv",4),"בִּירוּשָׁלַיִם":("birushalayim","in Jerusalem",4),"בְּלוֹנְדוֹן":("belondon","in London",4),
"פֹּה":("po","here",4),"עַכְשָׁיו":("achshav","now",4),"וְעַכְשָׁיו":("ve'achshav","and now",4,"עַכְשָׁיו"),
# 5
"מָה":("ma","what",5),"זֶה":("ze","this, it",5),"וְזֶה":("veze","and this",5,"זֶה"),"קָפֶה":("kafe","coffee",5),"תֵּה":("te","tea",5),"מַיִם":("mayim","water",5),"וּמַיִם":("umayim","and water",5,"מַיִם"),
"פָלָאפֶל":("falafel","falafel",5),"בְּבַקָּשָׁה":("bevakasha","please · also: here you go, you're welcome",5),"תּוֹדָה":("toda","thank you, thanks",5),
# 6
"רוֹצֶה":("rotse","want, wants (a man)",6),"רוֹצָה":("rotsa","want, wants (a woman)",6),"סָלָט":("salat","a salad",6),"לֶחֶם":("lechem","bread",6),"וְלֶחֶם":("velechem","and bread",6,"לֶחֶם"),
"מִיץ":("mits","juice",6),"רַק":("rak","only, just",6),"אֲבָל":("aval","but",6),
# 7
"נִשְׁמָע":("nishma","heard · מָה נִשְׁמָע = what's up?",7),"שְׁלוֹמְךָ":("shlomcha","your well-being · מָה שְׁלוֹמְךָ = how are you? (to a man)",7),"שְׁלוֹמֵךְ":("shlomech","your well-being · מָה שְׁלוֹמֵךְ = how are you? (to a woman)",7),
"טוֹב":("tov","good, well",7),"בְּסֵדֶר":("beseder","fine, OK",7),"מְצוּיָּן":("metsuyan","excellent, great",7),"הַכֹּל":("hakol","everything",7),"הַיּוֹם":("hayom","today",7),
# 10
"אֲנַחְנוּ":("anachnu","we",10),"אַתֶּם":("atem","you (to men, or a group)",10),"אַתֶּן":("aten","you (to women)",10),"הֵם":("hem","they (men, or a group)",10),"הֵן":("hen","they (women)",10),
"גָּרִים":("garim","live (men, or a group)",10,"גָּר"),"גָּרוֹת":("garot","live (women)",10,"גָּר"),"רוֹצִים":("rotsim","want (men, or a group)",10,"רוֹצֶה"),"רוֹצוֹת":("rotsot","want (women)",10,"רוֹצֶה"),
"לוֹמְדִים":("lomdim","learn, study (men, or a group)",10,"לוֹמֵד"),"לוֹמְדוֹת":("lomdot","learn, study (women)",10,"לוֹמֵד"),"מְדַבְּרִים":("medabrim","speak (men, or a group)",10,"מְדַבֵּר"),"מְדַבְּרוֹת":("medabrot","speak (women)",10,"מְדַבֵּר"),
"מוֹרִים":("morim","teachers (men, or a group)",10,"מוֹרֶה"),"מוֹרוֹת":("morot","teachers (women)",10,"מוֹרֶה"),"סְטוּדֶנְטִים":("studentim","students (men, or a group)",10,"סְטוּדֶנְט"),"סְטוּדֶנְטִיּוֹת":("studentiyot","students (women)",10,"סְטוּדֶנְט"),
"בְּיַחַד":("beyachad","together",10),"וּמִיכַל":("umichal","and Michal",0),"וְיוֹסִי":("veyosi","and Yossi",0),"וְהֵם":("vehem","and they",10,"הֵם"),
# 11
"לָגוּר":("lagur","to live",11),"לָקוּם":("lakum","to get up",11),"לָרוּץ":("laruts","to run",11),"לָבוֹא":("lavo","to come",11),"לָטוּס":("latus","to fly",11),"לָשִׁיר":("lashir","to sing",11),
"קָם":("kam","get up, gets up (a man)",11,"לָקוּם"),"קָמָה":("kama","get up, gets up (a woman)",11,"לָקוּם"),"קָמִים":("kamim","get up (men, or a group)",11,"לָקוּם"),"קָמוֹת":("kamot","get up (women)",11,"לָקוּם"),
"רָץ":("rats","run, runs (a man)",11,"לָרוּץ"),"רָצָה":("ratsa","run, runs (a woman)",11,"לָרוּץ"),"רָצִים":("ratsim","run (men, or a group)",11,"לָרוּץ"),"רָצוֹת":("ratsot","run (women)",11,"לָרוּץ"),
"בָּא":("ba","come, comes (a man)",11,"לָבוֹא"),"בָּאָה":("ba'a","come, comes (a woman)",11,"לָבוֹא"),"בָּאִים":("ba'im","come (men, or a group)",11,"לָבוֹא"),"בָּאוֹת":("ba'ot","come (women)",11,"לָבוֹא"),
"טָס":("tas","fly, flies (a man)",11,"לָטוּס"),"טָסָה":("tasa","fly, flies (a woman)",11,"לָטוּס"),"טָסִים":("tasim","fly (men, or a group)",11,"לָטוּס"),"טָסוֹת":("tasot","fly (women)",11,"לָטוּס"),
"שָׁר":("shar","sing, sings (a man)",11,"לָשִׁיר"),"שָׁרָה":("shara","sing, sings (a woman)",11,"לָשִׁיר"),"שָׁרִים":("sharim","sing (men, or a group)",11,"לָשִׁיר"),"שָׁרוֹת":("sharot","sing (women)",11,"לָשִׁיר"),
"מָתַי":("matai","when",11),"בַּבֹּקֶר":("baboker","in the morning",11),"מָחָר":("machar","tomorrow",11),"לְ":("le","to",11),"עִם":("im","with",11),
"לְלוֹנְדוֹן":("lelondon","to London",11,"לְ"),"לְיִשְׂרָאֵל":("leyisra'el","to Israel",11,"לְ"),"וְרָצָה":("veratsa","and run (a woman)",11,"לָרוּץ"),
# 12
"לִרְצוֹת":("lirtsot","to want",12),"לִשְׁתּוֹת":("lishtot","to drink",12),"לִרְאוֹת":("lir'ot","to see",12),"לַעֲשׂוֹת":("la'asot","to do",12),"לִקְנוֹת":("liknot","to buy",12),
"שׁוֹתֶה":("shote","drink, drinks (a man)",12,"לִשְׁתּוֹת"),"שׁוֹתָה":("shota","drink, drinks (a woman)",12,"לִשְׁתּוֹת"),"שׁוֹתִים":("shotim","drink (men, or a group)",12,"לִשְׁתּוֹת"),"שׁוֹתוֹת":("shotot","drink (women)",12,"לִשְׁתּוֹת"),
"רוֹאֶה":("ro'e","see, sees (a man)",12,"לִרְאוֹת"),"רוֹאָה":("ro'a","see, sees (a woman)",12,"לִרְאוֹת"),"רוֹאִים":("ro'im","see (men, or a group)",12,"לִרְאוֹת"),"רוֹאוֹת":("ro'ot","see (women)",12,"לִרְאוֹת"),
"עוֹשֶׂה":("ose","do, does (a man)",12,"לַעֲשׂוֹת"),"עוֹשָׂה":("osa","do, does (a woman)",12,"לַעֲשׂוֹת"),"עוֹשִׂים":("osim","do (men, or a group)",12,"לַעֲשׂוֹת"),"עוֹשׂוֹת":("osot","do (women)",12,"לַעֲשׂוֹת"),
"קוֹנֶה":("kone","buy, buys (a man)",12,"לִקְנוֹת"),"קוֹנָה":("kona","buy, buys (a woman)",12,"לִקְנוֹת"),"קוֹנִים":("konim","buy (men, or a group)",12,"לִקְנוֹת"),"קוֹנוֹת":("konot","buy (women)",12,"לִקְנוֹת"),
"סֶרֶט":("seret","a movie",12),"בָּעֶרֶב":("ba'erev","in the evening",12),"כָּל":("kol","every · כָּל יוֹם = every day",12),"יוֹם":("yom","day",12),
# 9 (no new words; small built forms only)
"וְגַם":("vegam","and also",9,"גַּם"),"וְעִבְרִית":("ve'ivrit","and Hebrew",9,"עִבְרִית"),"וּקְצָת":("uktsat","and a little",9,"קְצָת"),"וּמִיץ":("umits","and juice",9,"מִיץ"),
# 8
"מְדַבֵּר":("medaber","speak, speaks (a man)",8),"מְדַבֶּרֶת":("medaberet","speak, speaks (a woman)",8),"לוֹמֵד":("lomed","learn, study (a man)",8),"לוֹמֶדֶת":("lomedet","learn, study (a woman)",8),
"עִבְרִית":("ivrit","Hebrew",8),"אַנְגְלִית":("anglit","English",8),"וְאַנְגְלִית":("ve'anglit","and English",8,"אַנְגְלִית"),"קְצָת":("ktsat","a little",8),
}
D={N(k):v for k,v in RAW.items()}
used={}  # word -> list of lessons it appears in
errs=[]
DAG='ּ';SHVA='ְ';HIR='ִ';TSE='ֵ';SEG='ֶ';PAT='ַ';KAM='ָ'
PFL={'ו':2,'ה':14,'ב':4,'ל':11,'מ':3,'ש':40,'כ':45}
def clus(w):
    k=1
    while k<len(w) and '֑'<=w[k]<='ׇ': k+=1
    return w[:k],w[k:]
def base_gl(g,the):
    g=g.split(' · ')[0]
    if the: g=re.sub(r'^(a|an) ','',g)
    return g
def derive(w,depth=0):
    if w in D: return D[w]
    if depth>2 or len(w)<3: return None
    K=N('כְּשֶׁ')
    if w.startswith(K) and len(w)>len(K):
        e=derive(w[len(K):],depth+1)
        if e: return ('kshe'+e[0],'when '+base_gl(e[1],False),max(e[2],54),e[3] if len(e)>3 and e[3] else w[len(K):])
    c,rest=clus(w);L0=c[0]
    if L0 not in PFL or not rest: return None
    marks=c[1:]
    if L0=='ו':
        tr='u' if DAG in marks else 'va' if (PAT in marks or KAM in marks) else 've';m='and';the=False
    elif L0=='ה':
        if not (PAT in marks or KAM in marks or SEG in marks): return None
        tr='he' if SEG in marks else 'ha';m='the';the=True
    elif L0 in 'בלכ':
        the=PAT in marks or KAM in marks
        v='a' if the else 'i' if HIR in marks else 'e'
        tr={'ב':'b','ל':'l','כ':'k'}[L0]+v;m={'ב':'in','ל':'to','כ':'like'}[L0]+(' the' if the else '')
    elif L0=='מ':
        tr='me' if TSE in marks else 'mi';m='from';the=False
    elif L0=='ש':
        tr='she';m='that';the=False
    cands=[rest]
    c2,r2=clus(rest)
    cands.append(c2.replace(DAG,'')+r2)
    if DAG not in c2: cands.append(c2[0]+DAG+c2[1:]+r2)
    cands=[N(c) for c in cands]
    cands=[c for c in cands if c in D]+[c for c in cands if c not in D]
    for cand in cands:
        e=derive(cand,depth+1)
        if not e: continue
        bt=e[0]
        sep="'" if bt[:1] in 'aeiou' and tr[-1] in 'aeiou' else ''
        les=max(e[2],PFL[L0])
        return (tr+sep+bt, m+' '+base_gl(e[1],the), les, e[3] if len(e)>3 and e[3] else cand)
    return None
def br(s,les):
    out=[]
    for tok in s.split(' '):
        if not tok: continue
        if re.fullmatch(r'[.,?!…·=→]+',tok): out.append(tok);continue
        if re.fullmatch(r'\(?[A-Za-z0-9:.]+\)?,?',tok): out.append(tok);continue
        m=re.match(r'^(.*?)([.,?!…:;]*)$',tok);w,p=N(m.group(1)),m.group(2)
        tag=''
        if '@' in w: w,tag=w.split('@',1)
        e=D.get(w+'@'+tag) if tag else derive(w)
        if not e: errs.append(f"L{les}: unknown word {w}{'@'+tag if tag else ''} in: {s}");continue
        if e[2]>les or (les>=62 and 56<=e[2]<62 and w not in REINTRO): errs.append(f"L{les}: {w} is used before its lesson ({e[2]}) in: {s}")
        used.setdefault(w,set()).add(les)
        if len(e)>3 and e[3]: used.setdefault(N(e[3]),set()).add(les)
        out.append('{%s|%s|%s}%s'%(unicodedata.normalize('NFC',w),e[0],e[1],p))
    return ' '.join(out)
def sent(s,les): return ' // '.join(br(x.strip(),les) for x in s.split('//'))
def pat(s,les): return re.sub(r'\[\[(.+?)\]\]',lambda m:'<span class=bkin dir=rtl>'+br(m.group(1),les)+'</span>',s)
NIK=re.compile('[\u0591-\u05C7]')
def fem(f):
    """the women's form next to a men's form: a final ם becomes ן (לָכֶם → לָכֶן, כְּתַבְתֶּם → כְּתַבְתֶּן); other forms are the same for both"""
    w,_,tag=f.partition('@');last=w.split(' ')[-1]
    if NIK.sub('',last).endswith('ם'): return w[:w.rfind('ם')]+'ן'+w[w.rfind('ם')+1:]
    return f
def ten(t,les):
    """person tables: אני אתה את הוא היא / אנחנו אתם אתן הם הן"""
    if len(t)<4 or t[3]!='x' or len(t[2])!=8: return t
    f=list(t[2]);w2,w3=fem(f[6]),fem(f[7])
    for m,w,who in ((f[6],w2,2),(f[7],w3,3)):
        if w==m: continue
        for a,b in zip(m.split(' '),w.split(' ')):
            if a==b or N(b) in D: continue
            e=D.get(N(a))
            assert e,('no entry for',a)
            g=e[1].split(' · ')[0]
            g=g.replace('(to men, or a group)','(to women)').replace('(men, or a group)','(women)')
            assert 'women)' in g,('gloss',a,g)
            tr=e[0][:-1]+'n' if e[0].endswith('m') else e[0]
            D[N(b)]=(tr,g,e[2],e[3] if len(e)>3 else None)
    return (t[0],t[1],f[:7]+[w2,f[7],w3],'x')
LESS=[]
def L(n,t,he,sub,words,pats,dlg,ask,you,say,tbl=None,cj=None,u=1,id=None):
    if tbl: tbl=[ten(t,n) for t in tbl]
    LESS.append({"n":n,"id":id or "sp%d"%n,"u":u,"t":t,"he":he,"sub":sub,
     "tb":[{"inf":br(t[0],n),"root":t[1],"f":[br(x,n) for x in t[2]],"k":(t[3] if len(t)>3 else "p")} for t in (tbl or [])],
     "cj":[[sent(a,n),sent(b,n)] for a,b in (cj or [])],
     "w":[[w.split("@")[0],D[N(w)][0],D[N(w)][1]] for w in words],
     "p":[pat(x,n) for x in pats],
     "d":[[sp,sent(h,n),e] for sp,h,e in dlg],
     "q":[[sent(q,n),qe,sent(a,n),ae] for q,qe,a,ae in ask],
     "s":[[e,sent(h,n)] for e,h in you],
     "x":[[e,sent(h,n)] for e,h in say]})

L(1,"Who are you?","מי אתה?","Your first words: hello, I, you, yes and no.",
 ["שָׁלוֹם","אֲנִי","אַתָּה","אַתְּ","מִי","כֵּן","לֹא"],
 ["Hebrew has no <i>am</i>, <i>is</i> or <i>are</i>. Just put two words together: [[אֲנִי דָּנָה]] = I am Dana.",
  "Say [[אַתָּה]] to a man, and [[אַתְּ]] to a woman.",
  "A question uses the same words. Only your voice goes up: [[אַתָּה דָּוִד?]]",
  "[[לֹא]] is both <b>no</b> and <b>not</b>: [[לֹא, אֲנִי לֹא דָּוִד.]]"],
 [("דנה","שָׁלוֹם!","Hello!"),("דוד","שָׁלוֹם! מִי אַתְּ?","Hello! Who are you?"),("דנה","אֲנִי דָּנָה. מִי אַתָּה?","I'm Dana. Who are you?"),("דוד","אֲנִי דָּוִד.","I'm David."),("דנה","אַתָּה יוֹסִי?","Are you Yossi?"),("דוד","לֹא, אֲנִי לֹא יוֹסִי. אֲנִי דָּוִד!","No, I'm not Yossi. I'm David!")],
 [("מִי אַתָּה? // מִי אַתְּ?","Who are you?","אֲנִי …","I'm …"),
  ("אַתָּה דָּוִד? // אַתְּ דָּנָה?","Are you David? / Are you Dana?","לֹא, אֲנִי לֹא דָּוִד. // לֹא, אֲנִי לֹא דָּנָה.","No, I'm not David. / No, I'm not Dana."),
  ("מִי אֲנִי?","Who am I?","אַתָּה מוֹר.","You're Mor."),
  ("אֲנִי מוֹר?","Am I Mor?","כֵּן, אַתָּה מוֹר.","Yes, you're Mor."),
  ("אֲנִי יוֹסִי?","Am I Yossi?","לֹא, אַתָּה לֹא יוֹסִי. אַתָּה מוֹר.","No, you're not Yossi. You're Mor."),
  ("אַתָּה מוֹר? // אַתְּ מוֹר?","Are you Mor?","לֹא, אֲנִי לֹא מוֹר. אַתָּה מוֹר!","No, I'm not Mor. You're Mor!")],
 [("Who are you? (to your teacher)","מִי אַתָּה?"),("Are you Mor?","אַתָּה מוֹר?"),("Are you David?","אַתָּה דָּוִד?"),("Who am I?","מִי אֲנִי?")],
 [("Hello, I'm …","שָׁלוֹם, אֲנִי …"),("I'm not David.","אֲנִי לֹא דָּוִד."),("You're Dana. (to a woman)","אַתְּ דָּנָה."),("You're not Yossi. (to a man)","אַתָּה לֹא יוֹסִי."),("Yes, I'm Michal.","כֵּן, אֲנִי מִיכַל.")])

L(2,"He, she, and, or, too","הוא והיא","Talk about other people, and join words together.",
 ["הוּא","הִיא","וְ","אוֹ","גַּם","מוֹרֶה","מוֹרָה","סְטוּדֶנְט","סְטוּדֶנְטִית"],
 ["[[וְ]] means <b>and</b>. It is not a word by itself. It sticks to the front of the next word: [[אַתָּה וַאֲנִי]] = you and I.",
  "[[גַּם]] means <b>also</b> or <b>too</b>. It comes first: [[גַּם אֲנִי סְטוּדֶנְט]] = I'm a student too.",
  "Every Hebrew word is masculine or feminine. A man is a [[מוֹרֶה]] or a [[סְטוּדֶנְט]]. A woman is a [[מוֹרָה]] or a [[סְטוּדֶנְטִית]].",
  "To make the feminine, Hebrew usually adds an ending: <b>-a</b> ([[מוֹרֶה]] → [[מוֹרָה]]) or <b>-it</b> ([[סְטוּדֶנְט]] → [[סְטוּדֶנְטִית]]). You already did it with [[אַתָּה]] → [[אַתְּ]]."],
 [("דנה","מִי הוּא?","Who is he?"),("יוסי","הוּא דָּוִד. הוּא סְטוּדֶנְט.","He's David. He's a student."),("דנה","וּמִי הִיא?","And who is she?"),("יוסי","הִיא מִיכַל. הִיא מוֹרָה.","She's Michal. She's a teacher."),("דנה","גַּם אַתָּה מוֹרֶה?","Are you a teacher too?"),("יוסי","לֹא, אֲנִי סְטוּדֶנְט. וְאַתְּ?","No, I'm a student. And you?"),("דנה","גַּם אֲנִי סְטוּדֶנְטִית.","I'm a student too.")],
 [("אַתָּה סְטוּדֶנְט? // אַתְּ סְטוּדֶנְטִית?","Are you a student?","כֵּן, אֲנִי סְטוּדֶנְט. // כֵּן, אֲנִי סְטוּדֶנְטִית.","Yes, I'm a student."),
  ("אֲנִי מוֹרֶה אוֹ סְטוּדֶנְט?","Am I a teacher or a student?","אַתָּה מוֹרֶה.","You're a teacher."),
  ("אַתָּה מוֹרֶה? // אַתְּ מוֹרָה?","Are you a teacher?","לֹא, אֲנִי לֹא מוֹרֶה. // לֹא, אֲנִי לֹא מוֹרָה.","No, I'm not a teacher."),
  ("מִי מוֹרֶה, אֲנִי אוֹ אַתָּה? // מִי מוֹרֶה, אֲנִי אוֹ אַתְּ?","Who is a teacher, me or you?","אַתָּה מוֹרֶה, וַאֲנִי סְטוּדֶנְט. // אַתָּה מוֹרֶה, וַאֲנִי סְטוּדֶנְטִית.","You're a teacher, and I'm a student."),
  ("מִיכַל מוֹרָה אוֹ סְטוּדֶנְטִית?","Is Michal a teacher or a student?","הִיא מוֹרָה.","She's a teacher."),
  ("דָּנָה סְטוּדֶנְטִית. וְדָוִד?","Dana is a student. And David?","גַּם הוּא סְטוּדֶנְט.","He's a student too."),
  ("מִי הוּא, דָּוִד אוֹ יוֹסִי?","Who is he, David or Yossi?","הוּא …","He's …")],
 [("Are you a teacher?","אַתָּה מוֹרֶה?"),("Who is she?","מִי הִיא?"),("Is he a student?","הוּא סְטוּדֶנְט?"),("And you? (to a man)","וְאַתָּה?"),("Is Michal a teacher too?","גַּם מִיכַל מוֹרָה?")],
 [("He's a teacher and I'm a student.","הוּא מוֹרֶה וַאֲנִי סְטוּדֶנְט. // הוּא מוֹרֶה וַאֲנִי סְטוּדֶנְטִית."),("She's a student too.","גַּם הִיא סְטוּדֶנְטִית."),("I'm not a teacher.","אֲנִי לֹא מוֹרֶה. // אֲנִי לֹא מוֹרָה."),("Dana or Michal?","דָּנָה אוֹ מִיכַל?"),("You and I. (to a man)","אַתָּה וַאֲנִי.")])

L(3,"Where are you from?","מאיפה אתה?","Say where you are from, and meet someone new.",
 ["מֵאֵיפֹה","מִ","יִשְׂרָאֵל","מֵאָמֶרִיקָה","מֵאַנְגְלִיָּה","מִקָּנָדָה","נָעִים","מְאוֹד"],
 ["[[מִ]] at the front of a word means <b>from</b>: [[מִיִּשְׂרָאֵל]], [[מִקָּנָדָה]]. Before some letters it sounds like <i>me</i>: [[מֵאָמֶרִיקָה]], [[מֵאַנְגְלִיָּה]].",
  "When you meet someone for the first time, say [[נָעִים מְאוֹד]]."],
 [("דוד","שָׁלוֹם, אֲנִי דָּוִד.","Hello, I'm David."),("מיכל","נָעִים מְאוֹד, אֲנִי מִיכַל.","Nice to meet you, I'm Michal."),("דוד","נָעִים מְאוֹד. מֵאֵיפֹה אַתְּ, מִיכַל?","Nice to meet you. Where are you from, Michal?"),("מיכל","אֲנִי מִיִּשְׂרָאֵל. וְאַתָּה?","I'm from Israel. And you?"),("דוד","אֲנִי מֵאַנְגְלִיָּה.","I'm from England."),("מיכל","גַּם דָּנָה מֵאַנְגְלִיָּה!","Dana is from England too!")],
 [("מֵאֵיפֹה אַתָּה? // מֵאֵיפֹה אַתְּ?","Where are you from?","אֲנִי מִ…","I'm from…"),
  ("אַתָּה מִיִּשְׂרָאֵל? // אַתְּ מִיִּשְׂרָאֵל?","Are you from Israel?","לֹא, אֲנִי לֹא מִיִּשְׂרָאֵל.","No, I'm not from Israel."),
  ("מֵאֵיפֹה אֲנִי?","Where am I from?","אַתָּה מִיִּשְׂרָאֵל.","You're from Israel."),
  ("אֲנִי מֵאָמֶרִיקָה?","Am I from America?","לֹא, אַתָּה לֹא מֵאָמֶרִיקָה. אַתָּה מִיִּשְׂרָאֵל.","No, you're not from America. You're from Israel."),
  ("דָּוִד מֵאַנְגְלִיָּה אוֹ מִקָּנָדָה?","Is David from England or from Canada?","הוּא מֵאַנְגְלִיָּה.","He's from England."),
  ("מֵאֵיפֹה מִיכַל?","Where is Michal from?","הִיא מִיִּשְׂרָאֵל.","She's from Israel."),
  ("מִי מֵאַנְגְלִיָּה?","Who is from England?","דָּוִד וְדָנָה מֵאַנְגְלִיָּה.","David and Dana are from England."),
  ("מוֹר מוֹרֶה אוֹ סְטוּדֶנְט? וּמֵאֵיפֹה הוּא?","Is Mor a teacher or a student? And where is he from?","הוּא מוֹרֶה, וְהוּא מִיִּשְׂרָאֵל.","He's a teacher, and he's from Israel.")],
 [("Where are you from?","מֵאֵיפֹה אַתָּה?"),("Are you from Israel?","אַתָּה מִיִּשְׂרָאֵל?"),("Where is she from?","מֵאֵיפֹה הִיא?"),("Is he from Canada too?","גַּם הוּא מִקָּנָדָה?")],
 [("Nice to meet you.","נָעִים מְאוֹד."),("I'm from …","אֲנִי מִ…"),("He's from America and she's from Israel.","הוּא מֵאָמֶרִיקָה וְהִיא מִיִּשְׂרָאֵל."),("I'm not from England.","אֲנִי לֹא מֵאַנְגְלִיָּה."),("Mor is a teacher from Israel.","מוֹר מוֹרֶה מִיִּשְׂרָאֵל.")])

L(4,"Where do you live?","איפה אתה גר?","Your first verb: live. And the little word for “in”.",
 ["אֵיפֹה","גָּר","גָּרָה","בְּ","פֹּה","עַכְשָׁיו"],
 ["Verbs are masculine or feminine too. A man says [[אֲנִי גָּר]]. A woman says [[אֲנִי גָּרָה]], with the same <b>-a</b> ending as [[מוֹרָה]].", "In the present, the verb changes only for a man or a woman, not for the person. For a man, it's always [[גָּר]]: [[אֲנִי גָּר]], [[אַתָּה גָּר]], [[הוּא גָּר]]. For a woman, always [[גָּרָה]]: [[אֲנִי גָּרָה]], [[אַתְּ גָּרָה]], [[הִיא גָּרָה]].",
  "[[בְּ]] at the front of a word means <b>in</b>: [[בְּיִשְׂרָאֵל]], [[בְּלוֹנְדוֹן]], [[בְּתֵל אָבִיב]].",
  "[[לֹא]] comes before the verb: [[אֲנִי לֹא גָּר פֹּה.]]"],
 [("מיכל","דָּוִד, אֵיפֹה אַתָּה גָּר?","David, where do you live?"),("דוד","עַכְשָׁיו אֲנִי גָּר בְּתֵל אָבִיב. וְאַתְּ?","Now I live in Tel Aviv. And you?"),("מיכל","אֲנִי גָּרָה בִּירוּשָׁלַיִם.","I live in Jerusalem."),("דוד","גַּם דָּנָה גָּרָה בִּירוּשָׁלַיִם?","Does Dana live in Jerusalem too?"),("מיכל","לֹא, הִיא לֹא גָּרָה פֹּה. הִיא גָּרָה בְּלוֹנְדוֹן.","No, she doesn't live here. She lives in London.")],
 [("אֵיפֹה אַתָּה גָּר? // אֵיפֹה אַתְּ גָּרָה?","Where do you live?","אֲנִי גָּר בְּ… // אֲנִי גָּרָה בְּ…","I live in…"),
  ("אַתָּה גָּר בְּיִשְׂרָאֵל? // אַתְּ גָּרָה בְּיִשְׂרָאֵל?","Do you live in Israel?","לֹא, אֲנִי לֹא גָּר בְּיִשְׂרָאֵל. // לֹא, אֲנִי לֹא גָּרָה בְּיִשְׂרָאֵל.","No, I don't live in Israel."),
  ("אֵיפֹה אֲנִי גָּר עַכְשָׁיו?","Where do I live now?","עַכְשָׁיו אַתָּה גָּר בְּ…","Now you live in…"),
  ("דָּוִד גָּר בְּתֵל אָבִיב אוֹ בִּירוּשָׁלַיִם?","Does David live in Tel Aviv or in Jerusalem?","הוּא גָּר בְּתֵל אָבִיב.","He lives in Tel Aviv."),
  ("אֵיפֹה מִיכַל גָּרָה?","Where does Michal live?","הִיא גָּרָה בִּירוּשָׁלַיִם.","She lives in Jerusalem."),
  ("מִי גָּר בְּלוֹנְדוֹן?","Who lives in London?","דָּנָה גָּרָה בְּלוֹנְדוֹן.","Dana lives in London."),
  ("מֵאֵיפֹה אַתָּה, וְאֵיפֹה אַתָּה גָּר עַכְשָׁיו? // מֵאֵיפֹה אַתְּ, וְאֵיפֹה אַתְּ גָּרָה עַכְשָׁיו?","Where are you from, and where do you live now?","אֲנִי מִ…, וְעַכְשָׁיו אֲנִי גָּר בְּ… // אֲנִי מִ…, וְעַכְשָׁיו אֲנִי גָּרָה בְּ…","I'm from…, and now I live in…")],
 [("Where do you live?","אֵיפֹה אַתָּה גָּר?"),("Do you live in Tel Aviv?","אַתָּה גָּר בְּתֵל אָבִיב?"),("Where does she live?","אֵיפֹה הִיא גָּרָה?"),("Who lives here?","מִי גָּר פֹּה?")],
 [("I live in …","אֲנִי גָּר בְּ… // אֲנִי גָּרָה בְּ…"),("Now he lives in Jerusalem.","עַכְשָׁיו הוּא גָּר בִּירוּשָׁלַיִם."),("She doesn't live in Israel.","הִיא לֹא גָּרָה בְּיִשְׂרָאֵל."),("Dana is from England, and she lives in London.","דָּנָה מֵאַנְגְלִיָּה, וְהִיא גָּרָה בְּלוֹנְדוֹן."),("I'm here.","אֲנִי פֹּה.")])

L(5,"What is this?","מה זה?","Point at things, ask what they are, and say please and thank you.",
 ["מָה","זֶה","קָפֶה","תֵּה","מַיִם","פָלָאפֶל","בְּבַקָּשָׁה","תּוֹדָה"],
 ["Point and ask: [[מָה זֶה?]] Answer: [[זֶה קָפֶה.]] Hebrew has no word for <i>a</i>.",
  "[[בְּבַקָּשָׁה]] is <b>please</b>. It is also what you say when you give something: <b>here you go</b>."],
 [("יוסי","שָׁלוֹם! מָה זֶה?","Hello! What's this?"),("דנה","זֶה תֵּה.","It's tea."),("יוסי","וְזֶה?","And this?"),("דנה","זֶה קָפֶה.","It's coffee."),("יוסי","קָפֶה, בְּבַקָּשָׁה.","Coffee, please."),("דנה","בְּבַקָּשָׁה.","Here you go."),("יוסי","תּוֹדָה!","Thanks!")],
 [("מָה זֶה, קָפֶה אוֹ תֵּה?","What's this, coffee or tea?","זֶה קָפֶה.","It's coffee."),
  ("זֶה מַיִם?","Is this water?","כֵּן, זֶה מַיִם.","Yes, it's water."),
  ("זֶה פָלָאפֶל?","Is this falafel?","לֹא, זֶה לֹא פָלָאפֶל.","No, it's not falafel."),
  ("קָפֶה אוֹ תֵּה?","Coffee or tea?","תֵּה, בְּבַקָּשָׁה.","Tea, please."),
  ("מַיִם?","Water?","לֹא, תּוֹדָה.","No, thanks."),
  ("מִי זֶה?","Who is this?","זֶה דָּוִד. הוּא סְטוּדֶנְט מֵאַנְגְלִיָּה.","This is David. He's a student from England."),
  ("אֵיפֹה דָּוִד גָּר עַכְשָׁיו?","Where does David live now?","עַכְשָׁיו הוּא גָּר בְּתֵל אָבִיב.","Now he lives in Tel Aviv.")],
 [("What's this?","מָה זֶה?"),("Is this coffee?","זֶה קָפֶה?"),("Coffee or tea?","קָפֶה אוֹ תֵּה?"),("Who is this?","מִי זֶה?")],
 [("Water, please.","מַיִם, בְּבַקָּשָׁה."),("Thank you.","תּוֹדָה."),("This is not tea.","זֶה לֹא תֵּה."),("Falafel and water, please.","פָלָאפֶל וּמַיִם, בְּבַקָּשָׁה."),("Yes, it's coffee. Thanks!","כֵּן, זֶה קָפֶה. תּוֹדָה!")])

L(6,"I want","אני רוצה","Say what you want and what you don't.",
 ["רוֹצֶה","רוֹצָה","סָלָט","לֶחֶם","מִיץ","רַק","אֲבָל"],
 ["Like [[גָּר]] and [[גָּרָה]]: a man says [[אֲנִי רוֹצֶה]], a woman says [[אֲנִי רוֹצָה]].",
  "[[רַק]] = only, just. [[אֲבָל]] = but."],
 [("יוסי","מָה אַתְּ רוֹצָה, דָּנָה?","What do you want, Dana?"),("דנה","אֲנִי רוֹצָה סָלָט וְלֶחֶם. וְאַתָּה?","I want a salad and bread. And you?"),("יוסי","אֲנִי רוֹצֶה רַק פָלָאפֶל.","I want just falafel."),("דנה","אַתָּה רוֹצֶה גַּם מִיץ?","Do you want juice too?"),("יוסי","לֹא, תּוֹדָה. אֲנִי רוֹצֶה מַיִם.","No, thanks. I want water."),("דנה","וַאֲנִי רוֹצָה קָפֶה!","And I want coffee!")],
 [("מָה אַתָּה רוֹצֶה, קָפֶה אוֹ תֵּה? // מָה אַתְּ רוֹצָה, קָפֶה אוֹ תֵּה?","What do you want, coffee or tea?","אֲנִי רוֹצֶה קָפֶה. // אֲנִי רוֹצָה קָפֶה.","I want coffee."),
  ("אַתָּה רוֹצֶה מַיִם? // אַתְּ רוֹצָה מַיִם?","Do you want water?","כֵּן, תּוֹדָה.","Yes, thanks."),
  ("אַתָּה רוֹצֶה סָלָט עַכְשָׁיו? // אַתְּ רוֹצָה סָלָט עַכְשָׁיו?","Do you want a salad now?","לֹא, עַכְשָׁיו אֲנִי לֹא רוֹצֶה סָלָט. // לֹא, עַכְשָׁיו אֲנִי לֹא רוֹצָה סָלָט.","No, I don't want a salad now."),
  ("מָה דָּנָה רוֹצָה?","What does Dana want?","הִיא רוֹצָה סָלָט וְלֶחֶם.","She wants a salad and bread."),
  ("יוֹסִי רוֹצֶה מִיץ?","Does Yossi want juice?","לֹא, הוּא לֹא רוֹצֶה מִיץ. הוּא רוֹצֶה מַיִם.","No, he doesn't want juice. He wants water."),
  ("מִי רוֹצֶה קָפֶה?","Who wants coffee?","דָּנָה רוֹצָה קָפֶה.","Dana wants coffee."),
  ("אַתָּה רוֹצֶה לֶחֶם, אוֹ רַק סָלָט? // אַתְּ רוֹצָה לֶחֶם, אוֹ רַק סָלָט?","Do you want bread, or just a salad?","רַק סָלָט, תּוֹדָה.","Just a salad, thanks.")],
 [("What do you want?","מָה אַתָּה רוֹצֶה?"),("Do you want coffee?","אַתָּה רוֹצֶה קָפֶה?"),("What does she want?","מָה הִיא רוֹצָה?"),("Who wants falafel?","מִי רוֹצֶה פָלָאפֶל?")],
 [("I want water, please.","אֲנִי רוֹצֶה מַיִם, בְּבַקָּשָׁה. // אֲנִי רוֹצָה מַיִם, בְּבַקָּשָׁה."),("I don't want coffee.","אֲנִי לֹא רוֹצֶה קָפֶה. // אֲנִי לֹא רוֹצָה קָפֶה."),("He wants juice, but she wants tea.","הוּא רוֹצֶה מִיץ, אֲבָל הִיא רוֹצָה תֵּה."),("Just bread, thanks.","רַק לֶחֶם, תּוֹדָה."),("I live in London, but I'm from Canada.","אֲנִי גָּר בְּלוֹנְדוֹן, אֲבָל אֲנִי מִקָּנָדָה. // אֲנִי גָּרָה בְּלוֹנְדוֹן, אֲבָל אֲנִי מִקָּנָדָה.")])

L(7,"How are you?","מה נשמע?","Open every conversation the way Israelis do.",
 ["נִשְׁמָע","שְׁלוֹמְךָ","שְׁלוֹמֵךְ","טוֹב","בְּסֵדֶר","מְצוּיָּן","הַכֹּל","הַיּוֹם"],
 ["[[מָה נִשְׁמָע?]] is the everyday <b>what's up?</b> You can say it to anyone.",
  "[[מָה שְׁלוֹמְךָ?]] (to a man) and [[מָה שְׁלוֹמֵךְ?]] (to a woman) mean <b>how are you?</b>",
  "Three answers, from fine to great: [[בְּסֵדֶר]], [[טוֹב]], [[מְצוּיָּן]]."],
 [("מיכל","שָׁלוֹם דָּוִד, מָה נִשְׁמָע?","Hello David, what's up?"),("דוד","הַכֹּל טוֹב, תּוֹדָה. מָה שְׁלוֹמֵךְ?","All good, thanks. How are you?"),("מיכל","מְצוּיָּן! הַיּוֹם אֲנִי בְּתֵל אָבִיב.","Great! Today I'm in Tel Aviv."),("דוד","טוֹב מְאוֹד! גַּם אֲנִי פֹּה הַיּוֹם.","Very good! I'm here today too."),("מיכל","אַתָּה רוֹצֶה קָפֶה?","Do you want coffee?"),("דוד","כֵּן, תּוֹדָה!","Yes, thanks!")],
 [("מָה נִשְׁמָע?","What's up?","הַכֹּל טוֹב, תּוֹדָה.","All good, thanks."),
  ("מָה שְׁלוֹמְךָ הַיּוֹם? // מָה שְׁלוֹמֵךְ הַיּוֹם?","How are you today?","בְּסֵדֶר, תּוֹדָה.","Fine, thanks."),
  ("הַכֹּל בְּסֵדֶר?","Is everything OK?","כֵּן, הַכֹּל בְּסֵדֶר.","Yes, everything is OK."),
  ("הַכֹּל טוֹב?","All good?","כֵּן, מְצוּיָּן!","Yes, great!"),
  ("אֵיפֹה אַתָּה הַיּוֹם? // אֵיפֹה אַתְּ הַיּוֹם?","Where are you today?","הַיּוֹם אֲנִי בְּ…","Today I'm in…"),
  ("זֶה קָפֶה טוֹב?","Is this good coffee?","כֵּן, זֶה קָפֶה טוֹב מְאוֹד.","Yes, it's very good coffee."),
  ("מָה אַתָּה רוֹצֶה הַיּוֹם, קָפֶה אוֹ תֵּה? // מָה אַתְּ רוֹצָה הַיּוֹם, קָפֶה אוֹ תֵּה?","What do you want today, coffee or tea?","הַיּוֹם אֲנִי רוֹצֶה רַק מַיִם. // הַיּוֹם אֲנִי רוֹצָה רַק מַיִם.","Today I want just water.")],
 [("What's up?","מָה נִשְׁמָע?"),("How are you? (to a man)","מָה שְׁלוֹמְךָ?"),("Is everything OK?","הַכֹּל בְּסֵדֶר?"),("And you? (to a man)","וְאַתָּה?")],
 [("All good, thanks. And you? (to a man)","הַכֹּל טוֹב, תּוֹדָה. וְאַתָּה?"),("Fine, thanks.","בְּסֵדֶר, תּוֹדָה."),("Very good!","טוֹב מְאוֹד!"),("Today I'm not here.","הַיּוֹם אֲנִי לֹא פֹּה."),("Excellent!","מְצוּיָּן!")])

L(8,"I speak, I learn","אני לומד עברית","Two more verbs, and you can already tell your whole story.",
 ["מְדַבֵּר","מְדַבֶּרֶת","לוֹמֵד","לוֹמֶדֶת","עִבְרִית","אַנְגְלִית","קְצָת"],
 ["Two more verbs. A man says [[אֲנִי לוֹמֵד]] and [[אֲנִי מְדַבֵּר]]. A woman says [[אֲנִי לוֹמֶדֶת]] and [[אֲנִי מְדַבֶּרֶת]].",
  "A third feminine ending: <b>-et</b>. So far you have three: <b>-a</b> [[גָּרָה]], <b>-it</b> [[סְטוּדֶנְטִית]], and now <b>-et</b> [[לוֹמֶדֶת]].",
  "Now you can say a lot about yourself: [[אֲנִי מִקָּנָדָה, אֲנִי גָּר בְּלוֹנְדוֹן, וַאֲנִי לוֹמֵד עִבְרִית.]]"],
 [("יוסי","דָּנָה, אַתְּ מְדַבֶּרֶת עִבְרִית?","Dana, do you speak Hebrew?"),("דנה","קְצָת. אֲנִי לוֹמֶדֶת עִבְרִית עַכְשָׁיו.","A little. I'm learning Hebrew now."),("יוסי","אֵיפֹה אַתְּ לוֹמֶדֶת?","Where do you study?"),("דנה","אֲנִי לוֹמֶדֶת פֹּה, בְּתֵל אָבִיב. וְאַתָּה, מָה אַתָּה לוֹמֵד?","I study here, in Tel Aviv. And you, what are you studying?"),("יוסי","אֲנִי לוֹמֵד אַנְגְלִית.","I'm learning English."),("דנה","מְצוּיָּן! אֲנִי מְדַבֶּרֶת אַנְגְלִית טוֹב מְאוֹד.","Great! I speak English very well.")],
 [("אַתָּה מְדַבֵּר עִבְרִית? // אַתְּ מְדַבֶּרֶת עִבְרִית?","Do you speak Hebrew?","קְצָת.","A little."),
  ("מָה אַתָּה לוֹמֵד עַכְשָׁיו? // מָה אַתְּ לוֹמֶדֶת עַכְשָׁיו?","What are you learning now?","עַכְשָׁיו אֲנִי לוֹמֵד עִבְרִית. // עַכְשָׁיו אֲנִי לוֹמֶדֶת עִבְרִית.","Now I'm learning Hebrew."),
  ("אַתָּה מְדַבֵּר אַנְגְלִית? // אַתְּ מְדַבֶּרֶת אַנְגְלִית?","Do you speak English?","כֵּן, אֲנִי מְדַבֵּר אַנְגְלִית. // כֵּן, אֲנִי מְדַבֶּרֶת אַנְגְלִית.","Yes, I speak English."),
  ("אֲנִי מְדַבֵּר עִבְרִית אוֹ אַנְגְלִית עַכְשָׁיו?","Am I speaking Hebrew or English now?","עַכְשָׁיו אַתָּה מְדַבֵּר עִבְרִית.","Now you're speaking Hebrew."),
  ("מָה דָּנָה לוֹמֶדֶת?","What is Dana learning?","הִיא לוֹמֶדֶת עִבְרִית.","She's learning Hebrew."),
  ("יוֹסִי לוֹמֵד עִבְרִית?","Is Yossi learning Hebrew?","לֹא, הוּא לוֹמֵד אַנְגְלִית.","No, he's learning English."),
  ("אֵיפֹה אַתָּה לוֹמֵד עִבְרִית? // אֵיפֹה אַתְּ לוֹמֶדֶת עִבְרִית?","Where do you learn Hebrew?","אֲנִי לוֹמֵד עִבְרִית פֹּה. // אֲנִי לוֹמֶדֶת עִבְרִית פֹּה.","I learn Hebrew here."),
  ("מִי מְדַבֵּר עִבְרִית טוֹב מְאוֹד?","Who speaks Hebrew very well?","אַתָּה מְדַבֵּר עִבְרִית טוֹב מְאוֹד.","You speak Hebrew very well.")],
 [("Do you speak English?","אַתָּה מְדַבֵּר אַנְגְלִית?"),("What are you learning?","מָה אַתָּה לוֹמֵד?"),("Does she speak Hebrew?","הִיא מְדַבֶּרֶת עִבְרִית?"),("Who is learning Hebrew?","מִי לוֹמֵד עִבְרִית?")],
 [("I speak a little Hebrew.","אֲנִי מְדַבֵּר קְצָת עִבְרִית. // אֲנִי מְדַבֶּרֶת קְצָת עִבְרִית."),("I'm learning Hebrew now.","אֲנִי לוֹמֵד עִבְרִית עַכְשָׁיו. // אֲנִי לוֹמֶדֶת עִבְרִית עַכְשָׁיו."),("He doesn't speak English.","הוּא לֹא מְדַבֵּר אַנְגְלִית."),("She speaks Hebrew and English.","הִיא מְדַבֶּרֶת עִבְרִית וְאַנְגְלִית."),("I'm from …, I live in …, and I'm learning Hebrew.","אֲנִי מִ…, אֲנִי גָּר בְּ…, וַאֲנִי לוֹמֵד עִבְרִית. // אֲנִי מִ…, אֲנִי גָּרָה בְּ…, וַאֲנִי לוֹמֶדֶת עִבְרִית.")])

L(9,"All together now","מי, מה, איפה","No new words. Use everything you know in one real conversation.",
 [],
 ["You now know enough to meet someone, say who you are, where you are from and where you live, what you learn, and what you want. This lesson only mixes it all."],
 [("מיכל","שָׁלוֹם! מָה נִשְׁמָע?","Hello! What's up?"),("דנה","הַכֹּל בְּסֵדֶר, תּוֹדָה. מִי אַתְּ?","Everything's fine, thanks. Who are you?"),("מיכל","אֲנִי מִיכַל. אֲנִי מוֹרָה פֹּה. וְאַתְּ?","I'm Michal. I'm a teacher here. And you?"),("דנה","נָעִים מְאוֹד! אֲנִי דָּנָה. אֲנִי סְטוּדֶנְטִית.","Nice to meet you! I'm Dana. I'm a student."),("מיכל","מֵאֵיפֹה אַתְּ, דָּנָה? מֵאָמֶרִיקָה?","Where are you from, Dana? From America?"),("דנה","לֹא, אֲנִי מֵאַנְגְלִיָּה, אֲבָל עַכְשָׁיו אֲנִי גָּרָה בִּירוּשָׁלַיִם.","No, I'm from England, but now I live in Jerusalem."),("מיכל","אַתְּ מְדַבֶּרֶת עִבְרִית טוֹב מְאוֹד!","You speak Hebrew very well!"),("דנה","תּוֹדָה! אֲנִי מְדַבֶּרֶת רַק קְצָת.","Thanks! I speak only a little."),("מיכל","אַתְּ רוֹצָה קָפֶה אוֹ מִיץ?","Do you want coffee or juice?"),("דנה","מִיץ, בְּבַקָּשָׁה. וְגַם סָלָט וְלֶחֶם!","Juice, please. And also a salad and bread!")],
 [("מָה שְׁלוֹמְךָ? // מָה שְׁלוֹמֵךְ?","How are you?","טוֹב, תּוֹדָה. וְאַתָּה?","Good, thanks. And you?"),
  ("מִי אַתָּה וּמֵאֵיפֹה אַתָּה? // מִי אַתְּ וּמֵאֵיפֹה אַתְּ?","Who are you and where are you from?","אֲנִי …, וַאֲנִי מִ…","I'm …, and I'm from…"),
  ("אַתָּה סְטוּדֶנְט אוֹ מוֹרֶה? // אַתְּ סְטוּדֶנְטִית אוֹ מוֹרָה?","Are you a student or a teacher?","אֲנִי סְטוּדֶנְט. // אֲנִי סְטוּדֶנְטִית.","I'm a student."),
  ("מִי מוֹרָה, מִיכַל אוֹ דָּנָה?","Who is a teacher, Michal or Dana?","מִיכַל מוֹרָה, וְדָנָה סְטוּדֶנְטִית.","Michal is a teacher, and Dana is a student."),
  ("דָּנָה מֵאָמֶרִיקָה?","Is Dana from America?","לֹא, הִיא מֵאַנְגְלִיָּה, אֲבָל עַכְשָׁיו הִיא גָּרָה בִּירוּשָׁלַיִם.","No, she's from England, but now she lives in Jerusalem."),
  ("מָה דָּנָה רוֹצָה?","What does Dana want?","הִיא רוֹצָה מִיץ, סָלָט וְלֶחֶם.","She wants juice, a salad and bread."),
  ("אַתָּה לוֹמֵד עִבְרִית הַיּוֹם? // אַתְּ לוֹמֶדֶת עִבְרִית הַיּוֹם?","Are you learning Hebrew today?","כֵּן, הַיּוֹם אֲנִי לוֹמֵד עִבְרִית. // כֵּן, הַיּוֹם אֲנִי לוֹמֶדֶת עִבְרִית.","Yes, today I'm learning Hebrew."),
  ("אַתָּה מְדַבֵּר אַנְגְלִית וְעִבְרִית? // אַתְּ מְדַבֶּרֶת אַנְגְלִית וְעִבְרִית?","Do you speak English and Hebrew?","אֲנִי מְדַבֵּר אַנְגְלִית, אֲבָל רַק קְצָת עִבְרִית. // אֲנִי מְדַבֶּרֶת אַנְגְלִית, אֲבָל רַק קְצָת עִבְרִית.","I speak English, but only a little Hebrew."),
  ("הַכֹּל בְּסֵדֶר הַיּוֹם?","Is everything OK today?","כֵּן, הַכֹּל מְצוּיָּן!","Yes, everything is great!")],
 [("What's up?","מָה נִשְׁמָע?"),("Where do you live now?","אֵיפֹה אַתָּה גָּר עַכְשָׁיו?"),("Do you speak English?","אַתָּה מְדַבֵּר אַנְגְלִית?"),("What do you want, tea or coffee?","מָה אַתָּה רוֹצֶה, תֵּה אוֹ קָפֶה?"),("Are you from Israel?","אַתָּה מִיִּשְׂרָאֵל?")],
 [("Hello, nice to meet you.","שָׁלוֹם, נָעִים מְאוֹד."),("I'm a student, and I'm learning Hebrew.","אֲנִי סְטוּדֶנְט, וַאֲנִי לוֹמֵד עִבְרִית. // אֲנִי סְטוּדֶנְטִית, וַאֲנִי לוֹמֶדֶת עִבְרִית."),("I'm from …, but now I live in …","אֲנִי מִ…, אֲבָל עַכְשָׁיו אֲנִי גָּר בְּ… // אֲנִי מִ…, אֲבָל עַכְשָׁיו אֲנִי גָּרָה בְּ…"),("I speak English and a little Hebrew.","אֲנִי מְדַבֵּר אַנְגְלִית וּקְצָת עִבְרִית. // אֲנִי מְדַבֶּרֶת אַנְגְלִית וּקְצָת עִבְרִית."),("Everything is fine today.","הַיּוֹם הַכֹּל בְּסֵדֶר."),("I want a salad, bread and juice, please.","אֲנִי רוֹצֶה סָלָט, לֶחֶם וּמִיץ, בְּבַקָּשָׁה. // אֲנִי רוֹצָה סָלָט, לֶחֶם וּמִיץ, בְּבַקָּשָׁה.")])

L(10,"We, you all, they","אנחנו, אתם, הם","Talk about more than one person. Every verb you know gets its four forms.",
 ["אֲנַחְנוּ","אַתֶּם","אַתֶּן","הֵם","הֵן","בְּיַחַד"],
 ["[[אֲנַחְנוּ]] = we. [[אַתֶּם]] = you, to men or a mixed group. [[אַתֶּן]] = you, to women. [[הֵם]] = they, men or a mixed group. [[הֵן]] = they, women.",
  "Every verb has four forms. For more than one person, add <b>-im</b> (men, or a mixed group) or <b>-ot</b> (women): [[גָּר]] [[גָּרָה]] [[גָּרִים]] [[גָּרוֹת]].",
  "The same endings work for people: [[מוֹרֶה]] [[מוֹרָה]] [[מוֹרִים]] [[מוֹרוֹת]]."],
 [("יוסי","מִי הֵם?","Who are they?"),("מיכל","הֵם דָּוִד וְדָנָה. הֵם מֵאַנְגְלִיָּה.","They're David and Dana. They're from England."),("יוסי","הֵם גָּרִים בְּתֵל אָבִיב?","Do they live in Tel Aviv?"),("מיכל","כֵּן, וְהֵם לוֹמְדִים עִבְרִית בְּיַחַד.","Yes, and they study Hebrew together."),("יוסי","גַּם אֲנַחְנוּ לוֹמְדִים עִבְרִית!","We're learning Hebrew too!"),("מיכל","כֵּן, וְעַכְשָׁיו אֲנַחְנוּ מְדַבְּרִים עִבְרִית!","Yes, and now we're speaking Hebrew!")],
 [("מִי לוֹמֵד עִבְרִית בְּיַחַד?","Who studies Hebrew together?","דָּוִד וְדָנָה לוֹמְדִים עִבְרִית בְּיַחַד.","David and Dana study Hebrew together."),
  ("אֵיפֹה דָּוִד וְדָנָה גָּרִים?","Where do David and Dana live?","הֵם גָּרִים בְּתֵל אָבִיב.","They live in Tel Aviv."),
  ("מֵאֵיפֹה הֵם?","Where are they from?","הֵם מֵאַנְגְלִיָּה.","They're from England."),
  ("אֲנַחְנוּ מְדַבְּרִים עִבְרִית עַכְשָׁיו?","Are we speaking Hebrew now?","כֵּן, אֲנַחְנוּ מְדַבְּרִים עִבְרִית.","Yes, we're speaking Hebrew."),
  ("דָּנָה וּמִיכַל סְטוּדֶנְטִיּוֹת?","Are Dana and Michal students?","לֹא. דָּנָה סְטוּדֶנְטִית, וּמִיכַל מוֹרָה.","No. Dana is a student, and Michal is a teacher."),
  ("אַתֶּם רוֹצִים קָפֶה אוֹ תֵּה?","Do you (all) want coffee or tea?","אֲנַחְנוּ רוֹצִים תֵּה, בְּבַקָּשָׁה.","We want tea, please."),
  ("אַתֶּן רוֹצוֹת מַיִם?","Do you (women) want water?","כֵּן, תּוֹדָה.","Yes, thanks."),
  ("מָה הֵן לוֹמְדוֹת?","What are they (women) learning?","הֵן לוֹמְדוֹת עִבְרִית.","They're learning Hebrew.")],
 [("Who are they?","מִי הֵם?"),("Where do you (all) live?","אֵיפֹה אַתֶּם גָּרִים?"),("Do you (women) speak English?","אַתֶּן מְדַבְּרוֹת אַנְגְלִית?"),("What do they want?","מָה הֵם רוֹצִים?")],
 [("We live here together.","אֲנַחְנוּ גָּרִים פֹּה בְּיַחַד."),("They (women) are teachers.","הֵן מוֹרוֹת."),("We want coffee.","אֲנַחְנוּ רוֹצִים קָפֶה."),("They speak a little Hebrew.","הֵם מְדַבְּרִים קְצָת עִבְרִית."),("Are you students? (to a group)","אַתֶּם סְטוּדֶנְטִים?")],
 tbl=[("גָּר","ג-ו-ר",["גָּר","גָּרָה","גָּרִים","גָּרוֹת"]),("רוֹצֶה","ר-צ-ה",["רוֹצֶה","רוֹצָה","רוֹצִים","רוֹצוֹת"]),("לוֹמֵד","ל-מ-ד",["לוֹמֵד","לוֹמֶדֶת","לוֹמְדִים","לוֹמְדוֹת"]),("מְדַבֵּר","ד-ב-ר",["מְדַבֵּר","מְדַבֶּרֶת","מְדַבְּרִים","מְדַבְּרוֹת"])],
 cj=[("גָּר · הֵן","הֵן גָּרוֹת"),("רוֹצֶה · אַתֶּם","אַתֶּם רוֹצִים"),("לוֹמֵד · הִיא","הִיא לוֹמֶדֶת"),("מְדַבֵּר · אֲנַחְנוּ","אֲנַחְנוּ מְדַבְּרִים"),("גָּר · אַתֶּם","אַתֶּם גָּרִים"),("רוֹצֶה · הֵן","הֵן רוֹצוֹת"),("לוֹמֵד · הֵם","הֵם לוֹמְדִים"),("מְדַבֵּר · אַתֶּן","אַתֶּן מְדַבְּרוֹת")],u=2)

L(11,"The גר family","קם, רץ, בא, טס, שר","Learn one pattern, and conjugate five new verbs by yourself.",
 ["לָגוּר","לָקוּם","לָרוּץ","לָבוֹא","לָטוּס","לָשִׁיר","מָתַי","בַּבֹּקֶר","מָחָר","לְ","עִם"],
 ["[[גָּר]] belongs to a family of verbs. In the to-form there is a ו or a י in the middle: [[לָגוּר]], [[לָקוּם]], [[לָשִׁיר]]. In the present, that middle letter drops out.",
  "So once you know [[גָּר]] [[גָּרָה]] [[גָּרִים]] [[גָּרוֹת]], you can say every verb in the family. Try the new ones yourself before you look.",
  "After [[רוֹצֶה]], use the to-form: [[אֲנִי רוֹצֶה לָרוּץ.]] = I want to run.",
  "[[לְ]] at the front of a word means <b>to</b>: [[לְיִשְׂרָאֵל]], [[לְלוֹנְדוֹן]]. Israelis use the present for plans: [[מָחָר אֲנִי טָס.]] = I'm flying tomorrow."],
 [("יוסי","מִיכַל, מָתַי אַתְּ קָמָה?","Michal, when do you get up?"),("מיכל","אֲנִי קָמָה בַּבֹּקֶר וְרָצָה.","I get up in the morning and run."),("יוסי","גַּם אֲנִי רָץ בַּבֹּקֶר!","I run in the morning too!"),("מיכל","אַתָּה רוֹצֶה לָרוּץ בְּיַחַד מָחָר?","Do you want to run together tomorrow?"),("יוסי","כֵּן, אֲבָל מָחָר אֲנִי טָס לְלוֹנְדוֹן.","Yes, but tomorrow I'm flying to London."),("מיכל","בְּסֵדֶר. אֲנִי רָצָה מָחָר עִם דָּנָה.","OK. I'll run with Dana tomorrow.")],
 [("מָתַי אַתָּה קָם? // מָתַי אַתְּ קָמָה?","When do you get up?","אֲנִי קָם בַּבֹּקֶר. // אֲנִי קָמָה בַּבֹּקֶר.","I get up in the morning."),
  ("אַתָּה רָץ בַּבֹּקֶר? // אַתְּ רָצָה בַּבֹּקֶר?","Do you run in the morning?","לֹא, אֲנִי לֹא רָץ. // לֹא, אֲנִי לֹא רָצָה.","No, I don't run."),
  ("מִי רָץ בַּבֹּקֶר?","Who runs in the morning?","מִיכַל וְיוֹסִי רָצִים בַּבֹּקֶר.","Michal and Yossi run in the morning."),
  ("יוֹסִי טָס לְלוֹנְדוֹן הַיּוֹם?","Is Yossi flying to London today?","לֹא, הוּא טָס מָחָר.","No, he's flying tomorrow."),
  ("מִיכַל רָצָה מָחָר עִם יוֹסִי?","Is Michal running with Yossi tomorrow?","לֹא, הִיא רָצָה עִם דָּנָה.","No, she's running with Dana."),
  ("אַתָּה רוֹצֶה לָשִׁיר? // אַתְּ רוֹצָה לָשִׁיר?","Do you want to sing?","לֹא, תּוֹדָה!","No, thanks!"),
  ("מָתַי אַתֶּם בָּאִים?","When are you (all) coming?","אֲנַחְנוּ בָּאִים מָחָר.","We're coming tomorrow."),
  ("אַתָּה רוֹצֶה לָטוּס לְיִשְׂרָאֵל? // אַתְּ רוֹצָה לָטוּס לְיִשְׂרָאֵל?","Do you want to fly to Israel?","כֵּן, מְאוֹד!","Yes, very much!")],
 [("When do you get up?","מָתַי אַתָּה קָם?"),("Do you want to run tomorrow?","אַתָּה רוֹצֶה לָרוּץ מָחָר?"),("When are they coming?","מָתַי הֵם בָּאִים?"),("Who is flying to Israel?","מִי טָס לְיִשְׂרָאֵל?")],
 [("I get up in the morning.","אֲנִי קָם בַּבֹּקֶר. // אֲנִי קָמָה בַּבֹּקֶר."),("We're flying to London tomorrow.","אֲנַחְנוּ טָסִים לְלוֹנְדוֹן מָחָר."),("She sings very well.","הִיא שָׁרָה טוֹב מְאוֹד."),("I want to come too.","גַּם אֲנִי רוֹצֶה לָבוֹא. // גַּם אֲנִי רוֹצָה לָבוֹא."),("They (women) run together.","הֵן רָצוֹת בְּיַחַד.")],
 tbl=[("לָגוּר","ג-ו-ר",["גָּר","גָּרָה","גָּרִים","גָּרוֹת"])],
 cj=[("לָקוּם · הִיא","הִיא קָמָה"),("לָקוּם · אֲנַחְנוּ","אֲנַחְנוּ קָמִים"),("לָרוּץ · הוּא","הוּא רָץ"),("לָרוּץ · הֵן","הֵן רָצוֹת"),("לָבוֹא · אַתֶּם","אַתֶּם בָּאִים"),("לָבוֹא · הִיא","הִיא בָּאָה"),("לָטוּס · הֵם","הֵם טָסִים"),("לָטוּס · אַתְּ","אַתְּ טָסָה"),("לָשִׁיר · אַתֶּן","אַתֶּן שָׁרוֹת"),("לָשִׁיר · אֲנִי (a man)","אֲנִי שָׁר"),("לָקוּם · אַתָּה","אַתָּה קָם"),("לָרוּץ · אֲנַחְנוּ","אֲנַחְנוּ רָצִים")],u=2)

L(12,"The רוצה family","שותה, רואה, עושה, קונה","The biggest verb family. And the question you'll ask every day: what are you doing?",
 ["לִרְצוֹת","לִשְׁתּוֹת","לִרְאוֹת","לַעֲשׂוֹת","לִקְנוֹת","סֶרֶט","בָּעֶרֶב","כָּל","יוֹם"],
 ["[[רוֹצֶה]] belongs to a big family. The to-form ends in <b>-ot</b>: [[לִרְצוֹת]], [[לִשְׁתּוֹת]], [[לַעֲשׂוֹת]].",
  "In the present, a man's form ends in <b>-e</b> and a woman's in <b>-a</b>: [[רוֹצֶה]] [[רוֹצָה]]. Both are written with the same letters. Only the sound changes.",
  "[[מָה אַתָּה עוֹשֶׂה?]] = What are you doing? One of the most useful questions in Hebrew.",
  "[[כָּל יוֹם]] = every day."],
 [("דנה","יוֹסִי, מָה אַתָּה עוֹשֶׂה בָּעֶרֶב?","Yossi, what are you doing in the evening?"),("יוסי","אֲנִי רוֹאֶה סֶרֶט. אַתְּ רוֹצָה לִרְאוֹת סֶרֶט בְּיַחַד?","I'm watching a movie. Do you want to watch a movie together?"),("דנה","כֵּן! מָה אֲנַחְנוּ שׁוֹתִים?","Yes! What are we drinking?"),("יוסי","אֲנִי קוֹנֶה מִיץ וּמַיִם.","I'm buying juice and water."),("דנה","וַאֲנִי קוֹנָה פָלָאפֶל!","And I'm buying falafel!"),("יוסי","מְצוּיָּן!","Great!")],
 [("מָה אַתָּה עוֹשֶׂה עַכְשָׁיו? // מָה אַתְּ עוֹשָׂה עַכְשָׁיו?","What are you doing now?","אֲנִי לוֹמֵד עִבְרִית. // אֲנִי לוֹמֶדֶת עִבְרִית.","I'm learning Hebrew."),
  ("מָה אַתָּה שׁוֹתֶה בַּבֹּקֶר? // מָה אַתְּ שׁוֹתָה בַּבֹּקֶר?","What do you drink in the morning?","בַּבֹּקֶר אֲנִי שׁוֹתֶה קָפֶה. // בַּבֹּקֶר אֲנִי שׁוֹתָה קָפֶה.","In the morning I drink coffee."),
  ("אַתָּה שׁוֹתֶה קָפֶה כָּל יוֹם? // אַתְּ שׁוֹתָה קָפֶה כָּל יוֹם?","Do you drink coffee every day?","כֵּן, כָּל יוֹם.","Yes, every day."),
  ("מָה יוֹסִי עוֹשֶׂה בָּעֶרֶב?","What is Yossi doing in the evening?","הוּא רוֹאֶה סֶרֶט.","He's watching a movie."),
  ("מָה דָּנָה וְיוֹסִי רוֹצִים לַעֲשׂוֹת?","What do Dana and Yossi want to do?","הֵם רוֹצִים לִרְאוֹת סֶרֶט בְּיַחַד.","They want to watch a movie together."),
  ("עִם מִי דָּנָה רוֹאָה סֶרֶט?","Who is Dana watching a movie with?","הִיא רוֹאָה סֶרֶט עִם יוֹסִי.","She's watching a movie with Yossi."),
  ("מָתַי הֵם רוֹאִים סֶרֶט?","When are they watching the movie?","בָּעֶרֶב.","In the evening."),
  ("מִי קוֹנֶה מִיץ?","Who is buying juice?","יוֹסִי קוֹנֶה מִיץ וּמַיִם.","Yossi is buying juice and water."),
  ("אַתֶּם רוֹאִים סֶרֶט הַיּוֹם?","Are you (all) watching a movie today?","לֹא, אֲנַחְנוּ רוֹאִים סֶרֶט מָחָר.","No, we're watching a movie tomorrow."),
  ("מָה אַתָּה רוֹצֶה לַעֲשׂוֹת מָחָר? // מָה אַתְּ רוֹצָה לַעֲשׂוֹת מָחָר?","What do you want to do tomorrow?","מָחָר אֲנִי רוֹצֶה לָרוּץ. // מָחָר אֲנִי רוֹצָה לָרוּץ.","Tomorrow I want to run.")],
 [("What are you doing now?","מָה אַתָּה עוֹשֶׂה עַכְשָׁיו?"),("What do you drink in the morning?","מָה אַתָּה שׁוֹתֶה בַּבֹּקֶר?"),("Do you want to see a movie?","אַתָּה רוֹצֶה לִרְאוֹת סֶרֶט?"),("What are they buying?","מָה הֵם קוֹנִים?")],
 [("I drink coffee every day.","אֲנִי שׁוֹתֶה קָפֶה כָּל יוֹם. // אֲנִי שׁוֹתָה קָפֶה כָּל יוֹם."),("We're watching a movie in the evening.","אֲנַחְנוּ רוֹאִים סֶרֶט בָּעֶרֶב."),("She's buying bread.","הִיא קוֹנָה לֶחֶם."),("What do you want to do? (to women)","מָה אַתֶּן רוֹצוֹת לַעֲשׂוֹת?"),("They drink only water.","הֵם שׁוֹתִים רַק מַיִם."),("Do you want to come? (to a woman)","אַתְּ רוֹצָה לָבוֹא?")],
 tbl=[("לִרְצוֹת","ר-צ-ה",["רוֹצֶה","רוֹצָה","רוֹצִים","רוֹצוֹת"])],
 cj=[("לִשְׁתּוֹת · הִיא","הִיא שׁוֹתָה"),("לִשְׁתּוֹת · אֲנַחְנוּ","אֲנַחְנוּ שׁוֹתִים"),("לִרְאוֹת · הוּא","הוּא רוֹאֶה"),("לִרְאוֹת · הֵן","הֵן רוֹאוֹת"),("לַעֲשׂוֹת · אַתָּה","אַתָּה עוֹשֶׂה"),("לַעֲשׂוֹת · אַתֶּם","אַתֶּם עוֹשִׂים"),("לִקְנוֹת · אַתְּ","אַתְּ קוֹנָה"),("לִקְנוֹת · הֵם","הֵם קוֹנִים"),("לִשְׁתּוֹת · אַתֶּן","אַתֶּן שׁוֹתוֹת"),("לַעֲשׂוֹת · הִיא","הִיא עוֹשָׂה"),("לִרְאוֹת · אֲנִי (a woman)","אֲנִי רוֹאָה"),("לִקְנוֹת · אֲנִי (a man)","אֲנִי קוֹנֶה")],u=2)

def add(d):
    for k,v in d.items():
        kk=N(k.split('@')[0])+('@'+k.split('@')[1] if '@' in k else '')
        D[kk]=v
SUBP=["(a man)","(a woman)","(men, or a group)","(women)"]
def V(les,inf,itr,ig,fs,trs,g1,g3,base=None):
    """present: fs/trs = 4 forms; g1 = 'write', g3 = 'writes'"""
    d={inf:(itr,ig,les)}
    gl=[f"{g1}, {g3} (a man)",f"{g1}, {g3} (a woman)",f"{g1} (men, or a group)",f"{g1} (women)"]
    for f,t,g in zip(fs,trs,gl):
        k=f if N(f) not in D or D[N(f)][1]==g else f  # same key overwrites
        d[k]=(t,g,les,inf)
    add(d)
PRN8=["I","you (a man)","you (a woman)","he","she","we","you (a group)","they"]
REINTRO=set()
def PAST(les,inf,fs,trs,g,tag=None):
    """8 past forms: אני אתה את הוא היא אנחנו אתם הם"""
    d={}
    gl=[f"I {g}",f"you {g} (to a man)",f"you {g} (to a woman)",f"he {g}",f"she {g}",f"we {g}",f"you {g} (to men, or a group)",f"they {g}"]
    for i,(f,t) in enumerate(zip(fs,trs)):
        key=f+('@'+tag if tag and i in (3,4) else '')
        if N(f) in D and not tag:
            if les>=62 and 56<=D[N(f)][2]<62: REINTRO.add(N(f))   # an extra topic had it; the advanced path teaches it again
            continue
        d[key]=(t,gl[i],les,inf)
    add(d)
def FUT(les,inf,fs,trs,g):
    """8 future forms; the you(m) and she forms are spelled the same: she gets @she"""
    d={}
    gl=[f"I will {g}",f"you will {g} (to a man)",f"you will {g} (to a woman)",f"he will {g}",f"she will {g}",f"we will {g}",f"you will {g} (to a group)",f"they will {g}"]
    for i,(f,t) in enumerate(zip(fs,trs)):
        key=f+('@she' if i==4 else '')
        if key in D or (i!=4 and N(f) in D):
            if les>=62 and 56<=D[key if key in D else N(f)][2]<62: REINTRO.add(N(f))
            continue
        d[key]=(t,gl[i],les,inf)
    add(d)
import glob
for f in sorted(glob.glob("/home/claude/gen/u*.py")): exec(open(f).read())
# ---- checker ----
if errs: print("\n".join(errs)); sys.exit(1)
print("lesson | new words | words that never come back later")
for n in sorted(set(x["n"] for x in LESS)):
    new=[w for w,e in D.items() if e[2]==n and not (len(e)>3 and e[3]) and w!=N('וְ')]
    lonely=[w for w in new if not any(x>n for x in used.get(w,[]))]
    cnt=min([len([x for x in used.get(w,[]) if x>n]) for w in new] or [0])
    print(n,"|",len(new),"|",len(lonely),' '.join(lonely))
LESS.sort(key=lambda x:x["n"])
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from vfix import fix_text   # "and" is always "ve": וּ -> וְ / וֶ, u- -> ve-
open('/home/claude/gen/sp.js','w').write(fix_text("const BKSP = "+json.dumps(LESS,ensure_ascii=False,indent=0)+";\n")[0])
if __name__=="__main__" and len(sys.argv)>1:
    for w in sys.argv[1:]: print(w, derive(N(w)))
