# Real-life pieces (one per unit) and "I can…" goals. Every word must already be learned by the end of the unit.
import io,contextlib,json,sys,unicodedata,glob,os
sys.path.insert(0,'/home/claude/gen')
src=open('/home/claude/gen/sp.py').read().split("# ---- checker ----")[0]
g={'__name__':'real'}
with contextlib.redirect_stdout(io.StringIO()): exec(src,g)
errs=g['errs'];errs.clear();sent=g['sent']
UMAX={1:9,2:19,3:25,4:30,5:36,6:41,7:48,8:55,9:67}
REAL={
1:dict(kind="chat",t="A WhatsApp chat",lead="Dana and Yossi are texting. Read it out loud, one part each. Then swap.",head="",
 lines=[("דנה","שָׁלוֹם יוֹסִי! מָה נִשְׁמָע?","Hi Yossi! What's up?"),
        ("יוסי","הַכֹּל טוֹב, תּוֹדָה. וְאַתְּ?","All good, thanks. And you?"),
        ("דנה","מְצוּיָּן! אֲנִי בְּתֵל אָבִיב עַכְשָׁיו.","Great! I'm in Tel Aviv now."),
        ("יוסי","גַּם אֲנִי! אַתְּ רוֹצָה קָפֶה?","Me too! Do you want coffee?"),
        ("דנה","כֵּן, וְגַם פָלָאפֶל!","Yes, and falafel too!"),
        ("יוסי","אֵיפֹה אַתְּ?","Where are you?"),
        ("דנה","פֹּה!","Here!")]),
2:dict(kind="sign",t="An apartment ad",lead="You see this ad on a wall in Tel Aviv. Read it out loud. What do you know about the apartment?",head="דִּירָה בְּתֵל אָבִיב",headen="An apartment in Tel Aviv",
 lines=[("","דִּירָה חֲדָשָׁה!","A new apartment!"),
        ("","שְׁנֵי חֲדָרִים גְּדוֹלִים.","Two big rooms."),
        ("","לְיַד הַיָּם.","Next to the sea."),
        ("","יֵשׁ פַּארְק וּמִסְעָדוֹת.","There's a park and restaurants."),
        ("","רוֹצִים לִרְאוֹת? מָחָר בָּעֶרֶב!","Want to see it? Tomorrow evening!")]),
3:dict(kind="sign",t="A note on the board",lead="This note hangs on a board at work. Read it out loud. When is the lesson?",head="שִׁיעוּר עִבְרִית",headen="A Hebrew lesson",
 lines=[("","בְּיוֹם שֵׁנִי וּבְיוֹם חֲמִישִׁי","On Monday and on Thursday"),
        ("","בְּשָׁעָה שֵׁשׁ וָחֵצִי בָּעֶרֶב,","at half past six in the evening,"),
        ("","אַחֲרֵי הָעֲבוֹדָה.","after work."),
        ("","אוֹהֲבִים לְדַבֵּר עִבְרִית?","Do you like speaking Hebrew?"),
        ("","יֵשׁ קָפֶה וְתֵה!","There's coffee and tea!")]),
4:dict(kind="menu",t="A café menu",lead="Read the menu out loud, with the prices. Then order something and ask how much it costs.",head="קָפֶה דָּנָה",headen="Café Dana",
 lines=[("","קָפֶה · 12 שְׁקָלִים","Coffee · 12 shekels"),
        ("","תֵּה · 10 שְׁקָלִים","Tea · 10 shekels"),
        ("","מִיץ · 15 שְׁקָלִים","Juice · 15 shekels"),
        ("","פָלָאפֶל · 25 שְׁקָלִים","Falafel · 25 shekels"),
        ("","סָלָט · 40 שְׁקָלִים","Salad · 40 shekels"),
        ("","הַכֹּל טוֹב וְזוֹל!","Everything is good and cheap!")]),
5:dict(kind="chat",t="A WhatsApp invitation",lead="Michal invites David to her party. Read it out loud, one part each. How does he get there?",head="",
 lines=[("מיכל","יֵשׁ לִי יוֹם הוּלֶדֶת בְּשַׁבָּת! יֵשׁ מְסִיבָּה בָּעֶרֶב.","It's my birthday on Saturday! There's a party in the evening."),
        ("דוד","מְצוּיָּן! אֵיךְ מַגִּיעִים?","Great! How do you get there?"),
        ("מיכל","מֵהַתַּחֲנָה יָשָׁר, וְאָז יָמִינָה.","From the station straight on, and then right."),
        ("מיכל","הַבַּיִת מוּל הַפַּארְק.","The house is opposite the park."),
        ("דוד","זֶה רָחוֹק?","Is it far?"),
        ("מיכל","לֹא, זֶה קָרוֹב. עֶשֶׂר דַּקּוֹת.","No, it's close. Ten minutes."),
        ("דוד","אֲנִי מִתְרַגֵּשׁ!","I'm excited!")]),
6:dict(kind="chat",t="Stuck in traffic",lead="Yossi is on his way to Michal's. Read it out loud, one part each. How does he get there in the end?",head="",
 lines=[("יוסי","הַלּוֹ, אֲנִי בַּדֶּרֶךְ, אֲבָל יֵשׁ פְּקָק.","Hi, I'm on the way, but there's a traffic jam."),
        ("דנה","אוּלַי כְּדַאי לָקַחַת רַכֶּבֶת?","Maybe it's worth taking a train?"),
        ("יוסי","אֵין רַכֶּבֶת מִפֹּה. אֲנִי לוֹקֵחַ מוֹנִית.","There's no train from here. I'm taking a taxi."),
        ("דנה","יוֹפִי! אֲנַחְנוּ אֵצֶל מִיכַל.","Great! We're at Michal's place."),
        ("יוסי","אֲנִי יוֹדֵעַ. אֲנִי מְקַוֶּה שֶׁיֵּשׁ עוֹד פָלָאפֶל!","I know. I hope there's still falafel!"),
        ("דנה","יֵשׁ הַרְבֵּה!","There's a lot!")]),
7:dict(kind="chat",t="A message from a trip",lead="Dana writes to her mom from a trip. Read it out loud. What happened in the morning?",head="",
 lines=[("דנה","אִמָּא, אֲנַחְנוּ בַּמִּדְבָּר!","Mom, we're in the desert!"),
        ("דנה","אֶתְמוֹל טִיַּלְנוּ כָּל הַיּוֹם.","Yesterday we traveled all day."),
        ("דנה","בַּבֹּקֶר הָלַכְנוּ בָּרֶגֶל, וְאָז פִּתְאוֹם יָרַד גֶּשֶׁם!","In the morning we walked, and then suddenly it rained!"),
        ("דנה","נִכְנַסְנוּ לְמִסְעָדָה קְטַנָּה וְאָכַלְנוּ פָלָאפֶל.","We went into a small restaurant and ate falafel."),
        ("דנה","בָּעֶרֶב נִרְדַּמְתִּי מוּקְדָּם. הָיָה טִיּוּל מְצוּיָּן!","In the evening I fell asleep early. It was a great trip!"),
        ("אמא","יוֹפִי! תּוֹדָה שֶׁכָּתַבְתְּ!","Great! Thanks for writing!")]),
8:dict(kind="note",t="A note on the fridge",lead="Yossi leaves a note for Dana. Read it out loud. What will they do if it rains?",head="",
 lines=[("","דָּנָה, מָחָר אֲנִי אָקוּם מוּקְדָּם וְאֵלֵךְ לָעֲבוֹדָה.","Dana, tomorrow I'll get up early and go to work."),
        ("","אֲנִי אֶגְמוֹר בְּחָמֵשׁ.","I'll finish at five."),
        ("","בָּעֶרֶב נִפְגּוֹשׁ אֶת מִיכַל וְדָוִד בַּמִּסְעָדָה.","In the evening we'll meet Michal and David at the restaurant."),
        ("","אִם יֵרֵד גֶּשֶׁם, נִשָּׁאֵר בַּבַּיִת.","If it rains, we'll stay home."),
        ("","תִּתְקַשְּׁרִי כְּשֶׁאַתְּ בַּבַּיִת!","Call when you're home!"),
        ("","יוֹסִי","Yossi")]),
9:dict(kind="chat",t="What a day!",lead="Yossi tells Dana about his day. Read it out loud, one part each. Where was the key in the end?",head="",
 lines=[("יוסי","אֵיזֶה יוֹם! קוֹדֶם שָׁכַחְתִּי אֶת הַמַּפְתֵּחַ בַּבַּיִת.","What a day! First I forgot the key at home."),
        ("דנה","אוֹי! וּמָה עָשִׂיתָ?","Oh no! And what did you do?"),
        ("יוסי","הִתְקַשַּׁרְתִּי לְמִיכַל, אֲבָל הִיא לֹא עָנְתָה.","I called Michal, but she didn't answer."),
        ("יוסי","בַּסּוֹף יָשַׁבְתִּי בַּפַּארְק שָׁעָה.","In the end I sat in the park for an hour."),
        ("דנה","וְאָז?","And then?"),
        ("יוסי","וְאָז מִיכַל בָּאָה@p וּפָתְחָה לִי אֶת הַדֶּלֶת.","And then Michal came and opened the door for me."),
        ("דנה","יוֹפִי! וְאֵיפֹה הָיָה הַמַּפְתֵּחַ?","Great! And where was the key?"),
        ("יוסי","עַל הַשּׁוּלְחָן, בְּדִיּוּק אֵיפֹה שֶׁשַּׂמְתִּי אוֹתוֹ!","On the table, exactly where I put it!")]),
}
GOALS={
1:["introduce myself: my name, where I'm from and where I live","greet someone and ask how they are","order a coffee, tea or falafel","say which languages I speak and learn"],
2:["talk about my family","say what I have and what I don't have","describe my apartment and my city","say what I did yesterday","count from 1 to 10"],
3:["say where I'm going","tell the time","say which day something happens","say what I like and love to do"],
4:["say how I feel","ask what something costs and understand the price","say my age","say what I can, need, must and want to do"],
5:["describe my day, from the morning to the evening","order in a café","compare things: more, less, the most","ask the way and give directions"],
6:["say who is with me and at whose place I am","give and take, and say what someone said","say what I think","give a reason: because, in order to"],
7:["say where I was and what I had","tell what I did, with every person: I, you, he, we, they","tell about last weekend","say what happened before, after and while"],
9:["tell what happened, in the right order","say what I forgot, asked, opened or closed","say what someone said, thought or gave me","say what I have already done, and what I haven't done yet"],
8:["talk about my plans","say what I will do, with every person","invite, ask someone to wait, or tell them not to worry","say what will happen if, or when, something happens"],
}
# clearer meanings in these pieces
g['add']({"מֵהַתַּחֲנָה":("mehatachana","from the station",35),"הָעֲבוֹדָה":("ha'avoda","work · אַחֲרֵי הָעֲבוֹדָה = after work",25)})
out={}
for u,P in REAL.items():
    les=UMAX[u]
    d=dict(kind=P['kind'],t=P['t'],lead=P['lead'],head=sent(P['head'],les) if P['head'] else "",headen=P.get('headen',""),
           lines=[[w,sent(h,les),e] for w,h,e in P['lines']])
    out[u]=d
if errs: print("\n".join(errs));sys.exit(1)
from vfix import fix_text
js=fix_text("const BKUREAL = "+json.dumps(out,ensure_ascii=False)+";\nconst BKGOALS = "+json.dumps(GOALS,ensure_ascii=False)+";\n")[0]
open('/home/claude/gen/real.js','w').write(js);print("ok",len(js))
