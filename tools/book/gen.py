import re,json,sys
sys.path.insert(0,'/home/claude/gen')
from words import W
def br(s):
    out=[]
    for tok in s.split(' '):
        m=re.match(r'^(.*?)([.,?!…]*)$',tok); w,p=m.group(1),m.group(2)
        if w not in W: raise SystemExit("missing word: "+w+" in "+s)
        tr,g=W[w]; he=w.rstrip('2')
        out.append('{%s|%s|%s}%s'%(he,tr,g,p))
    return ' '.join(out)
def plain(s): return re.sub(r'2','',s)
BR={
4:[("אֲנִי בָּא.","I'm coming. (a man says)"),("אַבָּא בָּא.","Dad is coming."),("אַבָּא בָּא?","Is dad coming?"),("אֲנִי אַבָּא.","I'm a dad.")],
6:[("אֲנִי בָּאָה.","I'm coming. (a woman says)"),("הָאַבָּא בָּא.","The dad is coming."),("הַדּוֹדָה בָּאָה.","The aunt is coming."),("הוּא דּוֹד.","He is an uncle."),("הַדּוֹד וְהָאַבָּא","The uncle and the dad"),("הָאַבָּא וְהַדּוֹדָה","The dad and the aunt"),("אַבָּא אוֹ הַדּוֹד?","Dad or the uncle?"),("הַדּוֹד בָּא?","Is the uncle coming?")],
9:[("זֶה טוֹב.","This is good."),("זֶה הָאָח.","This is the brother."),("הוּא אָח טוֹב.","He is a good brother."),("הַדּוֹדָה טוֹבָה.","The aunt is kind."),("חַג טוֹב!","Happy holiday!"),("הָאָח בָּא? בֶּטַח!","Is the brother coming? Sure!"),("אָז הוּא בָּא.","So he's coming.")],
12:[("הִיא בָּאָה.","She is coming."),("זֶה לְךָ.","This is for you. (to a man)"),("זֶה לָךְ.","This is for you. (to a woman)"),("אֵיזֶה חִיּוּךְ!","What a smile!"),("הוּא בָּא, כִּי זֶה חַג.","He's coming, because it's a holiday."),("זֶה טוֹב לִי.","That works for me."),("הָיָה טוֹב.","It was good."),("אֲבָל הִיא לֹא בָּאָה.","But she isn't coming.")],
16:[("מָה זֶה?","What is this?"),("אִמָּא בָּאָה.","Mom is coming."),("הַיּוֹם חַם.","It's hot today."),("הוּא מֵבִין? כֵּן!","Does he understand? Yes!"),("הִיא לֹא מְבִינָה.","She doesn't understand."),("יוֹם טוֹב!","Have a good day!"),("אִמָּא טָסָה.","Mom is flying."),("הוּא טַיָּס.","He is a pilot."),("אֲנִי עִם אִמָּא.","I'm with mom."),("זֶה טָעִים!","This is tasty!"),("כּוֹס מַיִם","A glass of water"),("הַחַסָּה טְעִימָה.","The lettuce is tasty.")],
19:[("אִמָּא פֹּה.","Mom is here."),("אֵיזֶה עֵץ יָפֶה!","What a beautiful tree!"),("הוּא יוֹצֵא.","He is going out."),("זֶה מְצוּיָּן!","That's excellent!"),("הוּא לֹא מְפַחֵד.","He isn't afraid."),("הַצֶּמַח יָפֶה.","The plant is beautiful."),("זֶה קַל.","It's easy."),("הִיא קָמָה.","She is getting up.")],
22:[("שָׁלוֹם, אִמָּא!","Hi, mom!"),("יֵשׁ שְׁאֵלָה?","Is there a question?"),("אֲנִי רוֹצֶה מַיִם.","I want water. (a man says)"),("הוּא קוֹרֵא.","He is reading."),("בַּקַּיִץ חַם.","In the summer it's hot."),("תּוֹדָה, אַבָּא!","Thank you, dad!"),("אַתָּה בַּבַּיִת?","Are you at home? (to a man)"),("אַתְּ רוֹצָה מַיִם?","Do you want water? (to a woman)"),("הַבַּיִת יָפֶה.","The house is beautiful."),("שָׁלוֹם, מָה שְׁלוֹמְךָ?","Hello, how are you? (to a man)")],
}
Q=[("מִי אַתָּה?","Who are you? (to a man)","אֲנִי דָּוִד.","I'm David."),
("מִי אַתְּ?","Who are you? (to a woman)","אֲנִי דָּנָה.","I'm Dana."),
("מִי הוּא?","Who is he?","הוּא דָּוִד.","He's David."),
("מִי הִיא?","Who is she?","הִיא מִיכַל.","She's Michal."),
("אַתָּה דָּוִד?","Are you David?","כֵּן, אֲנִי דָּוִד.","Yes, I'm David."),
("אַתְּ דָּנָה?","Are you Dana?","לֹא, אֲנִי מִיכַל.","No, I'm Michal."),
("אַתְּ מוֹרָה?","Are you a teacher? (to a woman)","לֹא, אֲנִי תַּלְמִידָה.","No, I'm a student."),
("אַתָּה מוֹרֶה?","Are you a teacher? (to a man)","כֵּן, אֲנִי מוֹרֶה.","Yes, I'm a teacher."),
("מָה זֶה?","What is this?","זֶה סֵפֶר.","It's a book."),
("אַתָּה גָּר פֹּה?","Do you live here? (to a man)","כֵּן, אֲנִי גָּר פֹּה.","Yes, I live here."),
("אַתְּ גָּרָה פֹּה?","Do you live here? (to a woman)","לֹא, אֲנִי לֹא גָּרָה פֹּה.","No, I don't live here."),
("אֵיפֹה אַתָּה גָּר?","Where do you live? (to a man)","אֲנִי גָּר בְּלוֹנְדוֹן.","I live in London."),
("אֵיפֹה אַתְּ גָּרָה?","Where do you live? (to a woman)","אֲנִי גָּרָה בְּחֵיפָה.","I live in Haifa."),
("אֵיפֹה הוּא גָּר?","Where does he live?","הוּא גָּר בְּיִשְׂרָאֵל.","He lives in Israel."),
("מֵאֵיפֹה אַתָּה?","Where are you from? (to a man)","אֲנִי מֵאַנְגְלִיָּה.","I'm from England."),
("מֵאֵיפֹה אַתְּ?","Where are you from? (to a woman)","אֲנִי מֵאָמֶרִיקָה.","I'm from America."),
("מָה אַתָּה לוֹמֵד?","What are you learning? (to a man)","אֲנִי לוֹמֵד עִבְרִית.","I'm learning Hebrew."),
("מָה אַתְּ לוֹמֶדֶת?","What are you learning? (to a woman)","אֲנִי לוֹמֶדֶת עִבְרִית.","I'm learning Hebrew."),
("אַתָּה מְדַבֵּר עִבְרִית?","Do you speak Hebrew? (to a man)","קְצָת.","A little."),
("אַתְּ מְדַבֶּרֶת אַנְגְלִית?","Do you speak English? (to a woman)","כֵּן, אֲנִי מְדַבֶּרֶת אַנְגְלִית.","Yes, I speak English."),
("אֵיךְ קוֹרְאִים לְךָ2?","What's your name? (to a man)","קוֹרְאִים לִי2 דָּוִד.","My name is David."),
("אֵיךְ קוֹרְאִים לָךְ2?","What's your name? (to a woman)","קוֹרְאִים לִי2 דָּנָה.","My name is Dana."),
("מָה שְׁלוֹמְךָ?","How are you? (to a man)","טוֹב, תּוֹדָה.","Good, thanks."),
("מָה שְׁלוֹמֵךְ?","How are you? (to a woman)","בְּסֵדֶר, תּוֹדָה. וְאַתָּה?","Fine, thanks. And you?"),
("וְאַתְּ?","And you? (to a woman)","גַּם אֲנִי בְּסֵדֶר.","I'm fine too."),
("מָה נִשְׁמָע?","What's up?","הַכֹּל טוֹב.","All good."),
("הַכֹּל בְּסֵדֶר?","Is everything OK?","כֵּן, הַכֹּל בְּסֵדֶר.","Yes, everything is OK.")]
S=[("Who are you?","מִי אַתָּה?"),("Are you a teacher?","אַתָּה מוֹרֶה?"),("Where do you live?","אֵיפֹה אַתָּה גָּר?"),("Where are you from?","מֵאֵיפֹה אַתָּה?"),
("What's your name?","אֵיךְ קוֹרְאִים לְךָ2?"),("Do you speak English?","אַתָּה מְדַבֵּר אַנְגְלִית?"),("How are you?","מָה שְׁלוֹמְךָ?"),("And you?","וְאַתָּה?"),("What's up?","מָה נִשְׁמָע?"),("Is everything OK?","הַכֹּל בְּסֵדֶר?")]
W["בְּחֵיפָה"]=("bechefa","in Haifa")
W["נִשְׁמָע"]=("nishma","heard · מָה נִשְׁמָע = what's up?")
W["שְׁלוֹמְךָ"]=("shlomcha","your well-being · מָה שְׁלוֹמְךָ = how are you? (to a man)")
W["שְׁלוֹמֵךְ"]=("shlomech","your well-being · מָה שְׁלוֹמֵךְ = how are you? (to a woman)")
W["קוֹרְאִים"]=("kor'im","(they) call · אֵיךְ קוֹרְאִים לְךָ = what's your name?")
js="const BKABR = "+json.dumps({k:[[br(h),e] for h,e in v] for k,v in BR.items()},ensure_ascii=False,indent=0)+";\n"
lt={"t":"Level 1 · First words","sub":"Who, what, where: one new word at a time.","q":[[br(a),b,br(c),d] for a,b,c,d in Q],"s":[[e,br(h)] for e,h in S]}
js+="const BKLT1 = "+json.dumps(lt,ensure_ascii=False,indent=0)+";\n"
open('/home/claude/gen/out.js','w').write(js)
print(len(js))
