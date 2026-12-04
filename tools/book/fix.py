import json,re
d=json.load(open('/home/claude/lt_tok.json'))
F={ # raw nikud -> (nikud, tr, gloss)
"אַתְּ":(None,None,"you (to a woman)"),"אַתָּה":(None,None,"you (to a man)"),
"עוֹשֶׂה":(None,None,"do, are doing (m.)"),"עוֹשָׂה":(None,None,"do, are doing (f.)"),
"עוֹבֵד":(None,None,"work, am working (m.)"),"עוֹבֶדֶת":(None,None,"work, am working (f.)"),
"לְךָ":(None,None,"to you (to a man) · יֵשׁ לְךָ = you have"),"לָךְ":(None,None,"to you (to a woman) · יֵשׁ לָךְ = you have"),"לִי":(None,None,"to me · יֵשׁ לִי = I have"),
"אָח":(None,None,"a brother"),"אוֹהֵב":(None,None,"love, like (m.)"),"אוֹהֶבֶת":(None,None,"love, like (f.)"),"לַעֲשׂוֹת":(None,None,"to do"),
"לְטַיֵּיל":(None,None,"to travel, to go out and about"),"וֶלִקְרוֹא":("וְלִקְרוֹא","velikro","and to read"),
"לוֹמֵד":(None,None,"learn, study (m.)"),"לוֹמֶדֶת":(None,None,"learn, study (f.)"),"רוֹצֶה":(None,None,"want (m.)"),"רוֹצָה":(None,None,"want (f.)"),
"לְדַבֵּר":(None,None,"to speak, to talk"),"הַשָּׁעָה":(None,None,"the time · מָה הַשָּׁעָה = what time is it"),"אֶצְלְךָ":(None,None,"where you are (to a man)"),
"מֶזֶג":(None,None,"mezeg · מֶזֶג הָאֲוִיר = the weather"),"הָאֲוִּיר":("הָאֲוִיר","ha'avir","the air · מֶזֶג הָאֲוִיר = the weather"),
"וֶיוֹרֶד":("וְיוֹרֵד","veyored","and comes down · יוֹרֵד גֶּשֶׁם = it's raining"),"גֶּשֶׁם":(None,None,"rain"),"קַר":(None,None,"cold"),
"שׁוֹתֶה":(None,None,"drink (m.)"),"שׁוֹתָה":(None,None,"drink (f.)"),"כָּל":(None,None,"every"),"אַחִים":(None,None,"brothers and sisters"),
"עָשִׂיתָ":(None,None,"you did (to a man)"),"עָבַדְתִּי":(None,None,"I worked"),"וֻבַעֶרֶב":("וּבָעֶרֶב","uva'erev","and in the evening"),"נַחְתִּי":(None,None,"I rested"),
"הָיָה":(None,None,"was"),"סוֹף":(None,None,"end · סוֹף הַשָּׁבוּעַ = the weekend"),"הַשָּׁבוּעַ":(None,None,"the week, this week"),"הָיִינוּ":(None,None,"we were"),
"בְּסוֹף":(None,None,"at the end of · בְּסוֹף הַשָּׁבוּעַ = on the weekend"),"טִייַּלְתִּי":(None,None,"I went out and about"),"וֶנַחְתִּי":("וְנַחְתִּי","venachti","and I rested"),
"יָשַׁנְתָּ":(None,None,"you slept (to a man)"),"יָשַׁנְתִּי":(None,None,"I slept"),"אָכַלְתָּ":(None,None,"you ate (to a man)"),"אָכַלְתִּי":(None,None,"I ate"),
"שֶׁלְּךָ":(None,None,"your (to a man)"),"שֶׁלַּךְ":(None,None,"your (to a woman)"),"אָרוֹךְ":(None,None,"long"),"הָיִיתָ":(None,None,"you were (to a man)"),
"פַּעַם":(None,None,"ever, once"),"לִפְנֵי":(None,None,"ago, before"),"שְׁנָתַיִים":(None,None,"two years"),
"לָמַדְתָּ":(None,None,"you learned (to a man)"),"לָמַדְתִּי":(None,None,"I learned"),"מִילִּים":("מִילִים","milim","words"),"חֲדָשׁוֹת":(None,None,"new (f. pl.)"),
"בַּשָּׁבוּעַ":(None,None,"in the week"),"שֶׁעָבַר":(None,None,"that passed · בַּשָּׁבוּעַ שֶׁעָבַר = last week"),
"הַתּוֹכְנִיּוֹת":(None,None,"the plans"),"לְסוֹף":(None,None,"for the end of"),"חוֹשֵׁב":(None,None,"think (m.)"),"חוֹשֶׁבֶת":(None,None,"think (f.)"),
"שֶׁנֶצֶא":("שֶׁנֵּצֵא","shenetse","that we'll go out"),"תַּעֲשֶׂה":(None,None,"will you do (to a man)"),"תַּעֲשִׂי":(None,None,"will you do (to a woman)"),
"אֶעֱבוֹד":(None,None,"I'll work"),"אֶפְגּוֹשׁ":(None,None,"I'll meet"),"לְאָן":(None,None,"where to"),"לִנְסוֹעַ":(None,None,"to travel, to go (by vehicle)"),
"לְיַפַּן":("לְיַפָּן","leyapan","to Japan"),"עַל":(None,None,"about"),"שֶׁהֶם":("שֶׁהֵם","shehem","that they"),"עוֹזְרִים":(None,None,"help (pl.)"),"מְאוֹד":(None,None,"a lot, very"),
"מַגִּיעַ":(None,None,"come, arrive (m.)"),"מַגִּיעָה":(None,None,"come, arrive (f.)"),"מְקַוֶּה":(None,None,"hope (m.)"),"לְהַגִּיעַ":(None,None,"to come, to arrive"),
"בַּקַּיִץ":(None,None,"in the summer"),"מַעֲדִיף":(None,None,"prefer (m.)"),"מַעֲדִיפָה":(None,None,"prefer (f.)"),"יָם":(None,None,"the sea"),"הָרִים":(None,None,"mountains"),
"אֶת":(None,None,"(marks the object, not translated)"),"קָשֶׁה":(None,None,"hard"),"לִזְכּוֹר":(None,None,"to remember"),"הַפֶּעַלִים":("הַפְּעָלִים","hape'alim","the verbs"),
"תּוֹכְנִיוֹת":("תּוֹכְנִיּוֹת","tochniyot","plans"),"לְהַיוֹם":("לְהַיּוֹם","lehayom","for today"),"הוֹלֵךְ":(None,None,"go, am going (m.)"),"הוֹלֶכֶת":(None,None,"go, am going (f.)"),
"לִקְנִיוֹת":("לִקְנִיּוֹת","likniyot","shopping"),"זֶה":(None,None,"this, it"),
"חָדָשׁ":(None,None,"new"),"אֵין":(None,None,"there isn't"),"הַרְבֵּה":(None,None,"much, a lot"),"כָּרָגִיל":(None,None,"as usual"),
"קוֹרֶה":(None,None,"is happening · מָה קוֹרֶה = what's going on"),"עָבַר":(None,None,"passed, went"),"עָלֶיךָ":(None,None,"for you (to a man) · אֵיךְ עָבַר עָלֶיךָ = how did … go for you"),
"שָׁבוּעַ":(None,None,"a week"),"עַמוּס":("עָמוּס","amus","busy, packed"),"נִפְגַּשְׁתִּי":(None,None,"I met"),"חָבֵר":(None,None,"a friend"),"שֶׁלֹּא":(None,None,"whom … not"),
"רָאִיתִי":(None,None,"I saw"),"כְּשֶׁיֵּשׁ":(None,None,"when there is · כְּשֶׁיֵּשׁ לְךָ = when you have"),"פָּנוּי":(None,None,"free"),
"קוֹרֵא":(None,None,"read (m.)"),"קוֹרֵאת":(None,None,"read (f.)"),"מְטַיֵּיל":(None,None,"go out and about (m.)"),"מְטַיֶּילֶת":(None,None,"go out and about (f.)"),
"וֶלִפְעַמִים":("וְלִפְעָמִים","velif'amim","and sometimes"),"נָח":(None,None,"rest (m.)"),"נָחָה":(None,None,"rest (f.)"),"חוֹפְשִׁי":(None,None,"free, off"),
"הָיִיתִי":(None,None,"I was"),"נוֹסֵעַ":(None,None,"go, travel (m.)"),"נוֹסַעַת":(None,None,"go, travel (f.)"),"סַפֵּר":(None,None,"tell! (to a man)"),"סַפְּרִי":(None,None,"tell! (to a woman)"),
"גָּר":(None,None,"live (m.)"),"גָּרָה":(None,None,"live (f.)"),"בּוֹ":(None,None,"in it"),"בְּעִיר":(None,"be'ir","in a city"),"בָּעִיר":(None,None,"in the city"),
"וֶשְׁקֶטָה":("וּשְׁקֵטָה","ushketa","and quiet"),"לְיַד":(None,None,"near, next to"),"לִרְאוֹת":(None,None,"to see"),"כְּדַאִי":("כְּדַאי","kedai","it's worth it"),
"הָעַתִּיקָה":(None,None,"the old · הָעִיר הָעַתִּיקָה = the Old City"),"וְאַתְּ":("וְאֶת","ve'et","and (marks the object, not translated)"),"הַשׁוּק":("הַשּׁוּק","hashuk","the market"),
"בִּזְּמַן":("בַּזְּמַן","bazman","in the time"),"הַפַּנוּי":("הַפָּנוּי","hapanuy","the free · בַּזְּמַן הַפָּנוּי = in your free time"),
"מִשְׁפָּחָה":(None,None,"a family"),"גְּדוֹלָה":(None,None,"big"),"וְאָחוֹת":(None,None,"and a sister"),"עִבְרִית":(None,None,"Hebrew"),"הַמִּשְׁפָּחָה":(None,None,"the family"),
"עַכְשָׁיו":(None,None,"now"),"שְׁמוֹנֶה":(None,None,"eight"),"בָּעֶרֶב":(None,None,"in the evening"),"קָפֶה":(None,None,"coffee"),"בַּבּוֹקֶר":(None,None,"in the morning"),"בּוֹקֶר":(None,None,"morning"),
"אֶתְמוֹל":(None,None,"yesterday"),"מְצוּיָּן":(None,None,"excellent"),"אֵצֶל":(None,None,"at (someone's place)"),"חֲבֵרִים":(None,None,"friends"),"קְצָת":(None,None,"a little"),
"טוֹב":(None,None,"good, well"),"סָלָט":(None,None,"a salad"),"וְאוֹרֶז":(None,None,"and rice"),"יוֹם":(None,None,"a day"),"אֲבָל":(None,None,"but"),"בְּיִשְׂרָאֵל":(None,"beyisra'el","in Israel"),
"שָׁם":(None,None,"there"),"מָחָר":(None,None,"tomorrow"),"הַשִּׁיעוּרִים":(None,None,"the lessons"),"לִי2":(None,None,"to me"),"מָתַי":(None,None,"when"),"לְיִשְׂרָאֵל":(None,"leyisra'el","to Israel"),
"אוֹ":(None,None,"or"),"הַיָּם":(None,None,"the sea"),"בְּעִבְרִית":(None,None,"in Hebrew"),"אַחֲרֵי":(None,None,"after"),"הַשִּׁיעוּר":(None,None,"the lesson"),"תֵּה":(None,None,"tea"),
"הַכּוֹל":(None,None,"everything"),"עָסוּק":(None,None,"busy (m.)"),"עֲסוּקָה":(None,None,"busy (f.)"),"מַהֵר":(None,None,"quickly"),"הַדָּבָר":(None,None,"the thing"),"הֲכִי":(None,None,"the most"),
"זְמַן":(None,None,"time"),"סְתָם":(None,None,"just"),"אִם":(None,None,"if"),"לַיָּם":(None,None,"to the sea"),"הַמָּקוֹם":(None,None,"the place"),"שֶׁאַתָּה":(None,None,"that you (to a man)"),
"שֶׁאַתְּ":(None,None,"that you (to a woman)"),"קְטַנָּה":(None,None,"small"),"מַמְלִיץ":(None,None,"recommend (m.)"),"מַמְלִיצָה":(None,None,"recommend (f.)"),"הָעִיר":(None,None,"the city"),
"מָה":(None,None,"what"),"אֲנִי":(None,None,"I"),"הַיּוֹם":(None,None,"today"),"אֵיפֹה":(None,None,"where"),"בֶּ…":(None,None,"in, at"),"יֵשׁ":(None,None,"there is"),"לָמָּה":(None,None,"why"),
"כִּי":(None,None,"because"),"עִם":(None,None,"with"),"אֵיךְ":(None,None,"how"),"כֵּן":(None,None,"yes"),"בַּבַּיִת":(None,None,"at home"),
}
import unicodedata
N=lambda x:unicodedata.normalize('NFD',x)
F={N(k):v for k,v in F.items()}
miss=set()
def tokstr(parts):
    out=[];ws=[x for x in parts]
    for i,x in enumerate(ws):
        if 'p' in x:
            if out: out[-1]+=x['p'].strip()
            continue
        raw=x['h']; m=re.match(r'^(.*?)([.,?!…]*)$',raw); w,p=m.group(1),m.group(2)
        if w=='בֶּ': w,p='בֶּ…',''
        w=N(w)
        if w not in F: miss.add(w); nk,tr,g=w,x['t'],x['g']
        else:
            nk,tr,g=F[w]; nk=nk or w; tr=tr or x['t']
        nxt=next((y for y in ws[i+1:] if 'h' in y),None)
        if w==N("הַיּוֹם") and nxt and nxt['h'].startswith("שֶׁל"): g="the day"
        out.append('{%s|%s|%s}%s'%(nk,tr,g,p))
    return ' '.join(out)
levels=[]
for L in d:
    q=[[ ' // '.join(tokstr(x) for x in r['q']), r['qen'], ' // '.join(tokstr(x) for x in r['a']), r['aen']] for r in L['ask']]
    s=[[r['en'],tokstr(r['q'])] for r in L['you']]
    levels.append({"t":L['t'],"sub":L['sub'],"q":q,"s":s})
print("missing:",miss)
open('/home/claude/gen/ltx.js','w').write("const BKLTX = "+json.dumps(levels,ensure_ascii=False,indent=0)+";\n")
for L in levels:
    for r in L['q']: print(re.sub(r'\{([^|]+)\|([^|]+)\|([^}]+)\}',r'\1',r[0]),'|',re.sub(r'\{([^|]+)\|([^|]+)\|([^}]+)\}',r'\1',r[2]))
