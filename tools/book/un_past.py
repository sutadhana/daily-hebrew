# ---------------- More verbs in the past (Dec 2026): the verbs from the "more verbs" lessons, in the past ----------------
import json as _j
PF={unicodedata.normalize('NFC',k):v for k,v in _j.load(open('/home/claude/gen/pf.json')).items()}
_P8=["אֲנִי","אַתָּה","אַתְּ","הוּא","הִיא","אֲנַחְנוּ","אַתֶּם","הֵם"]
_HT={}
def PV(les,inf,tag=None):
    e=PF[unicodedata.normalize('NFC',inf)];PAST(les,inf,e['p'],e['tp'],e['gp'],tag);_HT[inf]=tag
def _pf(inf,i):
    e=PF[unicodedata.normalize('NFC',inf)];f=e['p'][i];t=_HT.get(inf)
    return f+('@'+t if t and i in (3,4) else '')
def CJP(verbs):
    out=[];seq=[4,0,7,1,2,5,3,6,4,0]
    for j,i in enumerate(seq):
        v=verbs[j%len(verbs)];f=_pf(v,i)
        out.append((v+" · "+_P8[i],f if i in (0,1,2,5,6) else _P8[i]+" "+f))
    return out
def TBP(inf): return (inf,"past",[_pf(inf,i) for i in range(8)],"x")

# ===== 63.3 · the past: the לומד family, more verbs (1) =====
_V=["לִשְׁמוֹר","לִבְדּוֹק","לִמְכּוֹר","לִסְפּוֹר","לִרְקוֹד","לִשְׁלוֹחַ","לִבְחוֹר","לִרְשׁוֹם","לִקְפּוֹץ","לִנְשׁוֹם"]
for _v in _V: PV(63.3,_v)
add({"בַּמְּסִיבָּה":("bamesiba","at the party",63.3,"מְסִיבָּה")})
L(63.3,"The past: the לומד family, more verbs","שמרתי, מכרתי, שלחתי","Keep, check, sell, count, dance, send, choose, write down, jump, breathe: all in the past.",
 [],
 ["The new verbs of the [[לוֹמֵד]] family have the same past as [[סָגַרְתִּי]], with <b>a … a</b>: [[שָׁמַרְתִּי]], [[בָּדַקְתִּי]], [[מָכַרְתִּי]].",
  "She and they lose the second <b>a</b>: [[הִיא בָּדְקָה]], [[הֵם מָכְרוּ]].",
  "[[שָׁלַחְתִּי]] = I sent. [[בָּחַרְתִּי]] = I chose."],
 [("דנה","יוֹסִי, שָׁלַחְתָּ לִי הוֹדָעָה אֶתְמוֹל?","Yossi, did you send me a message yesterday?"),("יוסי","כֵּן, שָׁלַחְתִּי לָךְ בָּעֶרֶב.","Yes, I sent it to you in the evening."),("דנה","לֹא רָאִיתִי. מָה כָּתַבְתָּ?","I didn't see it. What did you write?"),("יוסי","שֶׁמָּכַרְתִּי אֶת הָאוֹטוֹ שֶׁלִּי!","That I sold my car!"),("דנה","בֶּאֱמֶת? וּבָחַרְתָּ אוֹטוֹ חָדָשׁ?","Really? And did you choose a new car?"),("יוסי","עוֹד לֹא. בָּדַקְתִּי כַּמָּה, אֲבָל זֶה יָקָר.","Not yet. I checked a few, but it's expensive.")],
 [("מָה יוֹסִי שָׁלַח לְדָנָה?","What did Yossi send Dana?","הוּא שָׁלַח לָהּ הוֹדָעָה.","He sent her a message."),
  ("מָה הוּא מָכַר?","What did he sell?","הוּא מָכַר אֶת הָאוֹטוֹ שֶׁלּוֹ.","He sold his car."),
  ("שָׁמַרְתָּ לִי מָקוֹם? // שָׁמַרְתְּ לִי מָקוֹם?","Did you save me a seat?","כֵּן, שָׁמַרְתִּי.","Yes, I did."),
  ("רָקַדְתָּ בַּמְּסִיבָּה? // רָקַדְתְּ בַּמְּסִיבָּה?","Did you dance at the party?","כֵּן, רָקַדְנוּ כָּל הַלַּיְלָה!","Yes, we danced all night!"),
  ("רְשַׁמְתֶּם אֶת הַמִּלִּים הַחֲדָשׁוֹת?","Did you (all) write down the new words?","כֵּן, רָשַׁמְנוּ הַכֹּל.","Yes, we wrote it all down."),
  ("מִי סָפַר אֶת הַכֶּסֶף?","Who counted the money?","אַבָּא סָפַר.","Dad did."),
  ("הַיְּלָדִים קָפְצוּ לַמַּיִם?","Did the children jump into the water?","כֵּן, כָּל הַיְּלָדִים קָפְצוּ.","Yes, all the children jumped.")],
 [("Did you send me a message?","שָׁלַחְתָּ לִי הוֹדָעָה?"),("What did you choose?","מָה בָּחַרְתָּ?"),("Did you check?","בָּדַקְתָּ?")],
 [("I sold the car.","מָכַרְתִּי אֶת הָאוֹטוֹ."),("She chose a cake.","הִיא בָּחֲרָה עוּגָה."),("We danced all night.","רָקַדְנוּ כָּל הַלַּיְלָה."),("They sent a message.","הֵם שָׁלְחוּ הוֹדָעָה.")],
 tbl=[TBP("לִשְׁמוֹר"),TBP("לִבְחוֹר")],cj=CJP(_V),u=9,id="spp1")

# ===== 63.6 · the past: the לומד family, more verbs (2) =====
_V=["לִצְחוֹק","לִטְעוֹם","לַחְתּוֹךְ","לִשְׂכּוֹר","לַחְסוֹךְ","לַעֲזוֹב","לַעֲצוֹר","לַחֲלוֹם","לִדְאוֹג","לִשְׁכַּב","לָרֶדֶת"]
for _v in _V: PV(63.6,_v)
add({"חֲלוֹם":("chalom","a dream",63.6)})
L(63.6,"The past: laughed, dreamed, went down","צחקתי, חלמתי, ירדתי","Laugh, taste, cut, rent, save, leave, stop, dream, worry, lie down, go down: all in the past.",
 ["חֲלוֹם"],
 ["The same past music: [[צָחַקְתִּי]], [[חָלַמְתִּי]], [[יָרַדְתִּי]].",
  "When the middle letter is ח or ע, she and they have a short <b>a</b> in writing: [[צָחֲקָה]], [[טָעֲמוּ]]. In speech it's quick: tsachka, ta'mu.",
  "You (all) starts with a short sound: [[חֲלַמְתֶּם]], [[עֲזַבְתֶּם]]."],
 [("מיכל","דָּוִד, עַל מָה חָלַמְתָּ בַּלַּיְלָה@at?","David, what did you dream about at night?"),("דוד","חָלַמְתִּי שֶׁעָזַבְנוּ אֶת הָעִיר וְשָׂכַרְנוּ בַּיִת לְיַד הַיָּם.","I dreamed that we left the city and rented a house by the sea."),("מיכל","אֵיזֶה חֲלוֹם יָפֶה!","What a beautiful dream!"),("דוד","וְאַתְּ? יָרַדְתְּ לַחֲנוּת?","And you? Did you pop down to the shop?"),("מיכל","כֵּן, וְטָעַמְתִּי שָׁם עוּגָה חֲדָשָׁה.","Yes, and I tasted a new cake there."),("דוד","וְלֹא שָׁמַרְתְּ לִי?","And you didn't save me any?")],
 [("עַל מָה דָּוִד חָלַם?","What did David dream about?","הוּא חָלַם שֶׁהֵם שָׂכְרוּ בַּיִת לְיַד הַיָּם.","He dreamed that they rented a house by the sea."),
  ("לְאָן מִיכַל יָרְדָה?","Where did Michal go down to?","לַחֲנוּת.","To the shop."),
  ("מָה הִיא טָעֲמָה?","What did she taste?","עוּגָה חֲדָשָׁה.","A new cake."),
  ("צָחַקְתָּ הַיּוֹם? // צָחַקְתְּ הַיּוֹם?","Did you laugh today?","כֵּן, צָחַקְתִּי הַרְבֵּה.","Yes, I laughed a lot."),
  ("חֲסַכְתֶּם כֶּסֶף לַטִּיּוּל?","Did you (all) save money for the trip?","כֵּן, חָסַכְנוּ קְצָת.","Yes, we saved a little."),
  ("אֵיפֹה הָאוֹטוֹבּוּס עָצַר?","Where did the bus stop?","בַּתַּחֲנָה.","At the stop."),
  ("מִי חָתַךְ אֶת הַיְּרָקוֹת?","Who cut the vegetables?","אֲנִי חָתַכְתִּי.","I did."),
  ("לָמָּה אִמָּא דָּאֲגָה?","Why was Mom worried?","כִּי הַיְּלָדִים הִגִּיעוּ מְאוּחָר.","Because the children got home late.")],
 [("What did you dream about?","עַל מָה חָלַמְתָּ?"),("Did you go down to the shop?","יָרַדְתָּ לַחֲנוּת?"),("Did you taste it?","טָעַמְתָּ?")],
 [("I dreamed about the sea.","חָלַמְתִּי עַל הַיָּם."),("We rented an apartment.","שָׂכַרְנוּ דִּירָה."),("She left Tel Aviv.","הִיא עָזְבָה אֶת תֵּל אָבִיב."),("He lay down for a bit.","הוּא שָׁכַב קְצָת.")],
 tbl=[TBP("לִצְחוֹק"),TBP("לָרֶדֶת")],cj=CJP(_V),u=9,id="spp2")

# ===== 65.5 · the past: the רוצה and גר families, more verbs =====
_V=["לִצְפּוֹת","לֶאֱפוֹת","לַחֲנוֹת","לִטְעוֹת","לִתְלוֹת"]
for _v in _V: PV(65.5,_v)
PV(65.5,"לָזוּז",tag="p");PV(65.5,"לָעוּף",tag="p")
_V=_V+["לָזוּז","לָעוּף"]
L(65.5,"The past: watched, baked, parked, flew","צפיתי, אפיתי, חניתי","Watch, bake, park, be wrong, hang, move, fly: all in the past.",
 [],
 ["These verbs end in ה, like [[עָשִׂיתִי]]: an <b>i</b> before the ending: [[צָפִיתִי]], [[אָפִינוּ]], [[חָנִיתָ]].",
  "He ends in <b>-a</b>, she in <b>-ta</b>: [[הוּא צָפָה]], [[הִיא צָפְתָה]].",
  "[[זָז]] and [[עָף]] are like [[שַׂמְתִּי]]: [[זַזְתִּי]], [[עַפְנוּ]]. He and she sound the same as the present: [[הוּא זָז@p]], [[הִיא עָפָה@p]]."],
 [("דנה","מָה עֲשִׂיתֶם בְּשַׁבָּת?","What did you do on Saturday?"),("יוסי","אָפִינוּ עוּגָה וְצָפִינוּ בְּסֶרֶט.","We baked a cake and watched a movie."),("דנה","וְאֵיפֹה חֲנִיתֶם? אֵין חַנְיָה לְיַד הַבַּיִת שֶׁלָּכֶם.","And where did you park? There's no parking near your house."),("יוסי","חָנִינוּ לְיַד הַפַּארְק.","We parked near the park."),("דנה","וְתָלִיתָ אֶת הַתְּמוּנָה הַחֲדָשָׁה?","And did you hang the new picture?"),("יוסי","עוֹד לֹא. הִיא עוֹד עַל הַשּׁוּלְחָן.","Not yet. It's still on the table.")],
 [("מָה יוֹסִי אָפָה?","What did Yossi bake?","הוּא אָפָה עוּגָה.","He baked a cake."),
  ("הֵם צָפוּ בְּסֶרֶט?","Did they watch a movie?","כֵּן, בְּשַׁבָּת.","Yes, on Saturday."),
  ("אֵיפֹה הֵם חָנוּ?","Where did they park?","לְיַד הַפַּארְק.","Near the park."),
  ("טָעִיתָ פַּעַם בְּעִבְרִית? // טָעִית פַּעַם בְּעִבְרִית?","Have you ever made a mistake in Hebrew?","בֶּטַח, הַרְבֵּה פְּעָמִים!","Sure, many times!"),
  ("הַצִּיפּוֹרִים עָפוּ?","Did the birds fly away?","כֵּן, הֵן עָפוּ לַיָּם.","Yes, they flew to the sea."),
  ("לָמָּה לֹא זַזְתָּ? // לָמָּה לֹא זַזְתְּ?","Why didn't you move?","כִּי יָשַׁבְתִּי וְלָמַדְתִּי.","Because I was sitting and studying.")],
 [("Where did you park?","אֵיפֹה חָנִיתָ?"),("Did you watch the movie?","צָפִיתָ בַּסֶּרֶט?"),("Who baked the cake?","מִי אָפָה אֶת הָעוּגָה?")],
 [("I made a mistake.","טָעִיתִי."),("We watched a movie.","צָפִינוּ בְּסֶרֶט."),("She hung the picture.","הִיא תָּלְתָה אֶת הַתְּמוּנָה."),("The bird flew to the sea.","הַצִּיפּוֹר עָפָה@p לַיָּם.")],
 tbl=[TBP("לִצְפּוֹת"),TBP("לָזוּז")],cj=CJP(_V),u=9,id="spp3")

# ===== 68.3 · the past: the מדבר family, more verbs (1) =====
_V=["לְתַקֵּן","לְסַדֵּר","לְבַשֵּׁל","לְנַגֵּן","לְצַיֵּר","לְלַמֵּד","לְתַרְגֵּם","לְטַפֵּל","לְחַבֵּק"]
for _v in _V: PV(68.3,_v)
L(68.3,"The past: fixed, cooked, taught","תיקנתי, בישלתי, לימדתי","Fix, tidy, cook, play, draw, teach, translate, take care of, hug: all in the past.",
 [],
 ["These verbs are in the [[מְדַבֵּר]] family, so the past is like [[דִּבַּרְתִּי]], with <b>i … a</b>: [[תִּקַּנְתִּי]], [[בִּשַּׁלְתִּי]], [[לִמַּדְתִּי]].",
  "He has <b>i … e</b>: [[תִּקֵּן]], [[בִּשֵּׁל]]. She: [[תִּקְּנָה]]. We: [[תִּקַּנּוּ]], one long <b>n</b>."],
 [("מיכל","מָה עָשִׂיתָ בְּסוֹף הַשָּׁבוּעַ, דָּוִד?","What did you do on the weekend, David?"),("דוד","תִּקַּנְתִּי אֶת הָאוֹטוֹ וְסִדַּרְתִּי אֶת הַדִּירָה.","I fixed the car and tidied the apartment."),("מיכל","וּבִשַּׁלְתָּ מַשֶּׁהוּ?","And did you cook something?"),("דוד","כֵּן, בִּשַּׁלְתִּי לַמִּשְׁפָּחָה@for, וְאַחַר כָּךְ נִגַּנְתִּי בַּגִּיטָרָה.","Yes, I cooked for the family, and then I played the guitar."),("מיכל","וְהַיְּלָדִים?","And the children?"),("דוד","הֵם צִיְּרוּ תְּמוּנוֹת.","They drew pictures.")],
 [("מָה דָּוִד תִּקֵּן?","What did David fix?","הוּא תִּקֵּן אֶת הָאוֹטוֹ.","He fixed the car."),
  ("מָה הַיְּלָדִים עָשׂוּ?","What did the children do?","הֵם צִיְּרוּ תְּמוּנוֹת.","They drew pictures."),
  ("מִי לִמֵּד אוֹתְךָ עִבְרִית? // מִי לִמֵּד אוֹתָךְ עִבְרִית?","Who taught you Hebrew?","מוֹר לִמֵּד אוֹתִי.","Mor taught me."),
  ("תִּרְגַּמְתָּ פַּעַם מַשֶּׁהוּ? // תִּרְגַּמְתְּ פַּעַם מַשֶּׁהוּ?","Have you ever translated something?","כֵּן, תִּרְגַּמְתִּי סֵפֶר קָטָן.","Yes, I translated a small book."),
  ("מִי טִפֵּל בַּכֶּלֶב בְּסוֹף הַשָּׁבוּעַ?","Who took care of the dog on the weekend?","יוֹסִי טִפֵּל בַּכֶּלֶב.","Yossi took care of the dog."),
  ("חִבַּקְתָּ אֶת אִמָּא הַיּוֹם? // חִבַּקְתְּ אֶת אִמָּא הַיּוֹם?","Did you hug Mom today?","כֵּן, בַּבֹּקֶר.","Yes, in the morning.")],
 [("What did you cook?","מָה בִּשַּׁלְתָּ?"),("Who fixed it?","מִי תִּקֵּן אֶת זֶה?"),("Did you tidy your room?","סִדַּרְתָּ אֶת הַחֶדֶר שֶׁלְּךָ?")],
 [("I fixed the car.","תִּקַּנְתִּי אֶת הָאוֹטוֹ."),("She cooked for the family.","הִיא בִּשְּׁלָה לַמִּשְׁפָּחָה@for."),("We tidied the apartment.","סִדַּרְנוּ אֶת הַדִּירָה."),("They drew pictures.","הֵם צִיְּרוּ תְּמוּנוֹת.")],
 tbl=[TBP("לְתַקֵּן"),TBP("לְלַמֵּד")],cj=CJP(_V),u=10,id="spp4")

# ===== 68.6 · the past: the מדבר family, more verbs (2) =====
_V=["לְגַדֵּל","לְחַשֵּׁב","לְתַכְנֵן","לְאַרְגֵּן","לְתַרְגֵּל","לְסַיֵּם","לְחַיֵּךְ","לְאַחֵר","לְכַבֵּס"]
for _v in _V: PV(68.6,_v)
L(68.6,"The past: planned, finished, came late","תכננתי, סיימתי, איחרתי","Grow, work out, plan, organize, practice, finish, smile, be late, do the laundry: all in the past.",
 [],
 ["The same past: [[תִּכְנַנְתִּי]], [[סִיַּמְתִּי]], [[תִּרְגַּלְתִּי]].",
  "After א and ח there is no double sound: [[אִחַרְתִּי]], [[אִרְגַּנְתִּי]]. Listen: i-<b>char</b>-ti."],
 [("יוסי","מִיכַל, לָמָּה אִחַרְתְּ?","Michal, why were you late?"),("מיכל","סְלִיחָה, סִיַּמְתִּי לַעֲבוֹד מְאוּחָר.","Sorry, I finished work late."),("יוסי","אֵין בְּעָיָה. תִּכְנַנְתְּ אֶת הַטִּיּוּל?","No problem. Did you plan the trip?"),("מיכל","כֵּן! תִּכְנַנְתִּי הַכֹּל, וְחִשַּׁבְתִּי כַּמָּה הוּא עוֹלֶה.","Yes! I planned everything, and I worked out how much it costs."),("יוסי","יוֹפִי. וּמִי אִרְגֵּן אֶת הָאוֹכֶל?","Great. And who organized the food?"),("מיכל","דָּוִד. הוּא תָּמִיד מְאַרְגֵּן אֶת הָאוֹכֶל.","David. He always organizes the food.")],
 [("לָמָּה מִיכַל אִחֲרָה?","Why was Michal late?","כִּי הִיא סִיְּמָה לַעֲבוֹד מְאוּחָר.","Because she finished work late."),
  ("מָה מִיכַל תִּכְנְנָה?","What did Michal plan?","אֶת הַטִּיּוּל.","The trip."),
  ("מִי אִרְגֵּן אֶת הָאוֹכֶל?","Who organized the food?","דָּוִד.","David."),
  ("תִּרְגַּלְתָּ עִבְרִית אֶתְמוֹל? // תִּרְגַּלְתְּ עִבְרִית אֶתְמוֹל?","Did you practice Hebrew yesterday?","כֵּן, תִּרְגַּלְתִּי בַּבֹּקֶר.","Yes, I practiced in the morning."),
  ("כִּבַּסְתֶּם אֶת הַבְּגָדִים?","Did you (all) do the laundry?","כֵּן, כִּבַּסְנוּ בְּשִׁישִׁי.","Yes, we did it on Friday."),
  ("מָה גִּדַּלְתֶּם בַּבַּיִת?","What did you (all) have at home?","גִּדַּלְנוּ צְמָחִים וְחָתוּל.","We had plants and a cat.")],
 [("Why were you late?","לָמָּה אִחַרְתָּ?"),("Did you finish?","סִיַּמְתָּ?"),("Who organized the trip?","מִי אִרְגֵּן אֶת הַטִּיּוּל?")],
 [("I finished work late.","סִיַּמְתִּי לַעֲבוֹד מְאוּחָר."),("She planned everything.","הִיא תִּכְנְנָה הַכֹּל."),("We practiced together.","תִּרְגַּלְנוּ בְּיַחַד."),("He smiled.","הוּא חִיֵּךְ.")],
 tbl=[TBP("לְתַכְנֵן"),TBP("לְאַחֵר")],cj=CJP(_V),u=10,id="spp5")

# ===== 68.8 · the past: the מדבר family, more verbs (3) =====
_V=["לְצַלְצֵל","לְבַזְבֵּז","לְאַבֵּד","לְבַלּוֹת","לְנַקּוֹת","לְשַׁנּוֹת","לְגַלּוֹת","לְכַבּוֹת","לְכַסּוֹת"]
for _v in _V: PV(68.8,_v)
L(68.8,"The past: lost, cleaned, found out","איבדתי, ניקיתי, גיליתי","Ring, waste, lose, spend time, clean, change, find out, turn off, cover: all in the past.",
 [],
 ["Verbs that end in <b>-ot</b> have an <b>i</b> before the ending, like [[חִכִּיתִי]]: [[בִּלִּיתִי]], [[נִקִּינוּ]].",
  "He ends in <b>-a</b>, she in <b>-ta</b>: [[הוּא נִקָּה]], [[הִיא נִקְּתָה]].",
  "[[אִבַּדְתִּי]] = I lost. [[גִּלִּיתִי]] = I found out."],
 [("דנה","יוֹסִי, אֵיפֹה בִּלִּיתָ אֶתְמוֹל?","Yossi, where did you go out yesterday?"),("יוסי","בַּיָּם, עִם חֲבֵרִים. וְאַתְּ?","At the sea, with friends. And you?"),("דנה","נִקִּיתִי אֶת הַדִּירָה, וְאָז גִּלִּיתִי שֶׁאִבַּדְתִּי אֶת הַמַּפְתֵּחַ!","I cleaned the apartment, and then I found out I'd lost my key!"),("יוסי","עוֹד פַּעַם?","Again?"),("דנה","כֵּן. אֲבָל אָז הַטֶּלֶפוֹן צִלְצֵל, וְזֶה הָיָה דָּוִד: הַמַּפְתֵּחַ אֶצְלוֹ!","Yes. But then the phone rang, and it was David: he has the key!")],
 [("אֵיפֹה יוֹסִי בִּלָּה?","Where did Yossi go out?","בַּיָּם, עִם חֲבֵרִים.","At the sea, with friends."),
  ("מָה דָּנָה גִּלְּתָה?","What did Dana find out?","שֶׁהִיא אִבְּדָה אֶת הַמַּפְתֵּחַ.","That she had lost her key."),
  ("מִי צִלְצֵל?","Who called?","דָּוִד.","David."),
  ("כִּבִּיתָ אֶת הָאוֹר? // כִּבִּית אֶת הָאוֹר?","Did you turn off the light?","כֵּן, כִּבִּיתִי.","Yes, I did."),
  ("שִׁנִּיתֶם מַשֶּׁהוּ בַּדִּירָה?","Did you (all) change something in the apartment?","כֵּן, שִׁנִּינוּ אֶת הַחֶדֶר שֶׁל הַיְּלָדִים.","Yes, we changed the children's room."),
  ("עַל מָה בִּזְבַּזְתָּ כֶּסֶף הַשָּׁבוּעַ? // עַל מָה בִּזְבַּזְתְּ כֶּסֶף הַשָּׁבוּעַ?","What did you waste money on this week?","עַל קָפֶה!","On coffee!")],
 [("Where did you go out?","אֵיפֹה בִּלִּיתָ?"),("Did you lose something?","אִבַּדְתָּ מַשֶּׁהוּ?"),("Who called?","מִי צִלְצֵל?")],
 [("I cleaned the apartment.","נִקִּיתִי אֶת הַדִּירָה."),("She turned off the light.","הִיא כִּבְּתָה אֶת הָאוֹר."),("We covered the food.","כִּסִּינוּ אֶת הָאוֹכֶל."),("They found out everything.","הֵם גִּלּוּ הַכֹּל.")],
 tbl=[TBP("לְנַקּוֹת"),TBP("לְאַבֵּד")],cj=CJP(_V),u=10,id="spp6")

# ===== 69.3 · the past: the מרגיש family, more verbs (1) =====
_V=["לְהַקְשִׁיב","לְהַדְלִיק","לְהַסְכִּים","לְהַצְלִיחַ","לְהַחְלִיף","לְהַחְזִיק","לְהַזְכִּיר","לְהַסְפִּיק","לְהַפְסִיד"]
for _v in _V: PV(69.3,_v)
L(69.3,"The past: listened, succeeded, made it","הקשבתי, הצלחתי, הספקתי","Listen, turn on, agree, succeed, change, hold, remind, make it, lose: all in the past.",
 [],
 ["In the past, the [[מַרְגִּישׁ]] family starts with <b>hi-</b>, like [[הִזְמַנְתִּי]]: [[הִקְשַׁבְתִּי]], [[הִצְלַחְתִּי]], [[הִסְפַּקְתִּי]].",
  "He, she and they keep the <b>i</b>: [[הוּא הִקְשִׁיב]], [[הִיא הִצְלִיחָה]], [[הֵם הִסְכִּימוּ]].",
  "Before ח it's <b>he-</b>: [[הֶחְלַפְתִּי]], [[הֶחְזַקְתִּי]]."],
 [("דוד","מִיכַל, הִסְפַּקְתְּ לִרְאוֹת אֶת הַסֶּרֶט?","Michal, did you get to see the movie?"),("מיכל","לֹא, לֹא הִסְפַּקְתִּי. הֶחְלַפְתִּי עֲבוֹדָה הַשָּׁבוּעַ!","No, I didn't make it. I changed jobs this week!"),("דוד","בֶּאֱמֶת? וְהִצְלַחְתְּ לִלְמוֹד הַכֹּל?","Really? And did you manage to learn everything?"),("מיכל","כֵּן. הִקְשַׁבְתִּי טוֹב, וְעַכְשָׁיו הַכֹּל מִסְתַּדֵּר.","Yes. I listened well, and now everything is working out."),("דוד","מְצוּיָּן!","Excellent!")],
 [("מִיכַל הִסְפִּיקָה לִרְאוֹת אֶת הַסֶּרֶט?","Did Michal get to see the movie?","לֹא, הִיא לֹא הִסְפִּיקָה.","No, she didn't make it."),
  ("מָה מִיכַל הֶחְלִיפָה?","What did Michal change?","הִיא הֶחְלִיפָה עֲבוֹדָה.","She changed jobs."),
  ("הִקְשַׁבְתָּ לְמוּסִיקָה הַבֹּקֶר? // הִקְשַׁבְתְּ לְמוּסִיקָה הַבֹּקֶר?","Did you listen to music this morning?","כֵּן, בָּאוֹטוֹבּוּס.","Yes, on the bus."),
  ("מִי הִדְלִיק אֶת הָאוֹר?","Who turned on the light?","אֲנִי הִדְלַקְתִּי.","I did."),
  ("הִסְכַּמְתֶּם?","Did you (all) agree?","כֵּן, הִסְכַּמְנוּ.","Yes, we agreed."),
  ("מִי הִזְכִּיר לְךָ? // מִי הִזְכִּיר לָךְ?","Who reminded you?","אִמָּא שֶׁלִּי הִזְכִּירָה לִי.","My mom reminded me.")],
 [("Did you make it?","הִסְפַּקְתָּ?"),("Did you agree?","הִסְכַּמְתָּ?"),("Who turned on the light?","מִי הִדְלִיק אֶת הָאוֹר?")],
 [("I changed jobs.","הֶחְלַפְתִּי עֲבוֹדָה."),("She succeeded!","הִיא הִצְלִיחָה!"),("We lost, but it was fun.","הִפְסַדְנוּ, אֲבָל הָיָה כֵּיף."),("He held the dog.","הוּא הֶחְזִיק אֶת הַכֶּלֶב.")],
 tbl=[TBP("לְהַקְשִׁיב"),TBP("לְהַחְלִיף")],cj=CJP(_V),u=10,id="spp7")

# ===== 69.6 · the past: the מרגיש family, more verbs (2) =====
_V=["לְהַעֲדִיף","לְהַשְׁאִיר","לְהַחְזִיר","לְהַאֲמִין","לְהַכְנִיס","לְהַצִּיעַ","לְהַפְעִיל","לְהַדְפִּיס","לְהַצְחִיק","לְהַתְאִים","לְהַקְלִיט"]
for _v in _V: PV(69.6,_v)
L(69.6,"The past: preferred, believed, recorded","העדפתי, האמנתי, הקלטנו","Prefer, leave, give back, believe, bring in, suggest, switch on, print, make laugh, suit, record: all in the past.",
 [],
 ["More of the same: [[הִשְׁאַרְתִּי]], [[הִדְפַּסְתִּי]], [[הִקְלַטְנוּ]].",
  "Before ע, א and ח it's <b>he-</b>: [[הֶעֱדַפְתִּי]], [[הֶאֱמַנְתִּי]], [[הֶחְזַרְתִּי]].",
  "[[הֵצִיעַ]] = he suggested. [[הִצַּעְתִּי]] = I suggested."],
 [("יוסי","דָּנָה, הֶחְזַרְתְּ אֶת הַסֵּפֶר?","Dana, did you give back the book?"),("דנה","כֵּן, הֶחְזַרְתִּי אוֹתוֹ אֶתְמוֹל. וְהִשְׁאַרְתִּי לְךָ עוּגָה בַּמִּטְבָּח.","Yes, I gave it back yesterday. And I left you some cake in the kitchen."),("יוסי","תּוֹדָה! מָה עֲשִׂיתֶם בַּמְּסִיבָּה?","Thanks! What did you do at the party?"),("דנה","דָּוִד הֵצִיעַ לְהַקְלִיט שִׁיר, וְהִקְלַטְנוּ!","David suggested recording a song, and we did!"),("יוסי","לֹא הֶאֱמַנְתִּי שֶׁאַתְּ שָׁרָה!","I didn't believe you sing!"),("דנה","דָּוִד הִצְחִיק אוֹתִי, אָז הִסְכַּמְתִּי.","David made me laugh, so I agreed.")],
 [("מָה דָּנָה הִשְׁאִירָה לְיוֹסִי?","What did Dana leave for Yossi?","עוּגָה בַּמִּטְבָּח.","Cake in the kitchen."),
  ("מָה דָּוִד הֵצִיעַ?","What did David suggest?","לְהַקְלִיט שִׁיר.","Recording a song."),
  ("מָה הֶעֱדַפְתָּ, קָפֶה אוֹ תֵּה? // מָה הֶעֱדַפְתְּ, קָפֶה אוֹ תֵּה?","What did you prefer, coffee or tea?","הֶעֱדַפְתִּי תֵּה.","I preferred tea."),
  ("מִי הִפְעִיל אֶת הַמַּזְגָן?","Who switched on the air conditioner?","אַבָּא הִפְעִיל אוֹתוֹ.","Dad switched it on."),
  ("הִדְפַּסְתֶּם אֶת הַתְּמוּנוֹת?","Did you (all) print the pictures?","כֵּן, הִדְפַּסְנוּ הַכֹּל.","Yes, we printed them all."),
  ("הַשָּׁעָה הִתְאִימָה לְךָ? // הַשָּׁעָה הִתְאִימָה לָךְ?","Did the time work for you?","כֵּן, הִיא הִתְאִימָה לִי.","Yes, it worked for me.")],
 [("Did you give back the book?","הֶחְזַרְתָּ אֶת הַסֵּפֶר?"),("What did you prefer?","מָה הֶעֱדַפְתָּ?"),("Who suggested it?","מִי הֵצִיעַ אֶת זֶה?")],
 [("I left you some cake.","הִשְׁאַרְתִּי לְךָ עוּגָה."),("We recorded a song.","הִקְלַטְנוּ שִׁיר."),("I didn't believe it!","לֹא הֶאֱמַנְתִּי!"),("He brought the dog inside.","הוּא הִכְנִיס אֶת הַכֶּלֶב הַבַּיְתָה.")],
 tbl=[TBP("לְהַעֲדִיף"),TBP("לְהַקְלִיט")],cj=CJP(_V),u=10,id="spp8")

# ===== 69.8 · the past: the מרגיש family, ho- and he- =====
_V=["לְהוֹסִיף","לְהוֹרִיד","לְהוֹצִיא","לְהָכִין","לְהָרִים","לְהָבִיא","לְהַרְאוֹת"]
for _v in _V: PV(69.8,_v)
L(69.8,"The past: added, made, brought","הוספתי, הכנתי, הבאתי","Add, take down, take out, make, pick up, bring, show: all in the past.",
 [],
 ["Verbs with <b>mo-</b> in the present have <b>ho-</b> in the past: [[מוֹסִיף]] → [[הוֹסַפְתִּי]], [[מוֹרִיד]] → [[הוֹרַדְתִּי]].",
  "Verbs with <b>me-</b> have <b>he-</b>, like [[הֵבַנְתִּי]]: [[הֵכַנְתִּי]], [[הֵבֵאתִי]], [[הֵרַמְתִּי]].",
  "[[הֶרְאֵיתִי]] = I showed. He: [[הֶרְאָה]], she: [[הֶרְאֲתָה]]."],
 [("מיכל","יוֹסִי, מָה הֵבֵאתָ לַמְּסִיבָּה?","Yossi, what did you bring to the party?"),("יוסי","הֵבֵאתִי עוּגָה, וְהֵכַנְתִּי סָלָט.","I brought a cake, and I made a salad."),("מיכל","יָפֶה. הוֹצֵאתָ גַּם כּוֹסוֹת?","Nice. Did you also take out glasses?"),("יוסי","כֵּן. וְדָנָה הֶרְאֲתָה לָנוּ תְּמוּנוֹת מֵהַטִּיּוּל.","Yes. And Dana showed us pictures from the trip."),("מיכל","וּמִי הוֹרִיד אֶת הַכֶּלֶב?","And who took the dog out?"),("יוסי","אַבָּא הוֹרִיד אוֹתוֹ בַּבֹּקֶר.","Dad took him out in the morning.")],
 [("מָה יוֹסִי הֵבִיא?","What did Yossi bring?","הוּא הֵבִיא עוּגָה.","He brought a cake."),
  ("מָה הוּא הֵכִין?","What did he make?","סָלָט.","A salad."),
  ("מָה דָּנָה הֶרְאֲתָה?","What did Dana show?","תְּמוּנוֹת מֵהַטִּיּוּל.","Pictures from the trip."),
  ("הוֹסַפְתָּ סוּכָּר לַקָּפֶה? // הוֹסַפְתְּ סוּכָּר לַקָּפֶה?","Did you add sugar to the coffee?","לֹא, לֹא הוֹסַפְתִּי.","No, I didn't."),
  ("מָה הֲכַנְתֶּם לַאֲרוּחַת עֶרֶב?","What did you (all) make for dinner?","הֵכַנּוּ סָלָט וְלֶחֶם.","We made salad and bread."),
  ("מִי הֵרִים אֶת הַכֶּלֶב הַקָּטָן?","Who picked up the little dog?","הַיְּלָדִים הֵרִימוּ אוֹתוֹ.","The children picked him up.")],
 [("What did you bring?","מָה הֵבֵאתָ?"),("Did you make dinner?","הֵכַנְתָּ אֲרוּחַת עֶרֶב?"),("What did he show you?","מָה הוּא הֶרְאָה לְךָ?")],
 [("I brought a cake.","הֵבֵאתִי עוּגָה."),("She made a salad.","הִיא הֵכִינָה סָלָט."),("We took out glasses.","הוֹצֵאנוּ כּוֹסוֹת."),("Dad took the dog out.","אַבָּא הוֹרִיד אֶת הַכֶּלֶב.")],
 tbl=[TBP("לְהוֹסִיף"),TBP("לְהָבִיא")],cj=CJP(_V),u=10,id="spp9")

# ===== 70.3 · the past: the מתקשר family, more verbs (1) =====
_V=["לְהִתְקַדֵּם","לְהִתְקָרֵב","לְהִתְרַחֵק","לְהִתְנַהֵג","לְהִתְרַכֵּז","לְהִתְנַצֵּל","לְהִתְרַגֵּל","לְהִסְתַּדֵּר","לְהִשְׁתַּדֵּל","לְהִשְׁתַּפֵּר","לְהִצְטַעֵר"]
for _v in _V: PV(70.3,_v)
L(70.3,"The past: got used to, tried hard, improved","התרגלתי, השתדלתי, השתפרתי","Make progress, come closer, move away, behave, concentrate, apologize, get used to, manage, try hard, improve, be sorry: all in the past.",
 [],
 ["In the past, <b>mit-</b> becomes <b>hit-</b>, like [[הִתְלַבַּשְׁתִּי]]: [[הִתְקַדַּמְתִּי]], [[הִתְנַצַּלְתִּי]].",
  "With s, sh and ts the t still jumps: [[הִסְתַּדַּרְתִּי]], [[הִשְׁתַּדַּלְנוּ]], [[הִצְטַעַרְתִּי]]."],
 [("דוד","דָּנָה, אֵיךְ הָיָה לָךְ בְּתֵל אָבִיב?","Dana, how was it for you in Tel Aviv?"),("דנה","קוֹדֶם לֹא הִסְתַּדַּרְתִּי. אֲבָל הִשְׁתַּדַּלְתִּי הַרְבֵּה.","At first I didn't manage. But I tried hard."),("דוד","וְהִתְרַגַּלְתְּ?","And did you get used to it?"),("דנה","כֵּן, הִתְרַגַּלְתִּי. וְגַם הָעִבְרִית שֶׁלִּי הִשְׁתַּפְּרָה!","Yes, I got used to it. And my Hebrew improved too!"),("דוד","רָאִיתִי. הִתְקַדַּמְתְּ מְאוֹד.","I saw. You've made a lot of progress.")],
 [("דָּנָה הִסְתַּדְּרָה מִיָּד?","Did Dana manage right away?","לֹא, אֲבָל הִיא הִשְׁתַּדְּלָה הַרְבֵּה.","No, but she tried hard."),
  ("מָה הִשְׁתַּפֵּר?","What improved?","הָעִבְרִית שֶׁלָּהּ.","Her Hebrew."),
  ("הִתְרַגַּלְתָּ לְיִשְׂרָאֵל? // הִתְרַגַּלְתְּ לְיִשְׂרָאֵל?","Did you get used to Israel?","כֵּן, הִתְרַגַּלְתִּי מַהֵר.","Yes, I got used to it quickly."),
  ("לָמָּה הוּא הִתְנַצֵּל?","Why did he apologize?","כִּי הוּא לֹא הִקְשִׁיב.","Because he didn't listen."),
  ("אֵיךְ הַיְּלָדִים הִתְנַהֲגוּ?","How did the children behave?","יָפֶה מְאוֹד.","Very nicely."),
  ("הַכֶּלֶב הִתְקָרֵב אוֹ הִתְרַחֵק?","Did the dog come closer or move away?","הוּא הִתְקָרֵב.","He came closer.")],
 [("Did you get used to it?","הִתְרַגַּלְתָּ?"),("Did you make progress?","הִתְקַדַּמְתָּ?"),("Why did he apologize?","לָמָּה הוּא הִתְנַצֵּל?")],
 [("I tried hard.","הִשְׁתַּדַּלְתִּי."),("She got used to Israel.","הִיא הִתְרַגְּלָה לְיִשְׂרָאֵל."),("We were sorry.","הִצְטַעַרְנוּ."),("He didn't concentrate.","הוּא לֹא הִתְרַכֵּז.")],
 tbl=[TBP("לְהִתְקַדֵּם"),TBP("לְהִשְׁתַּדֵּל")],cj=CJP(_V),u=10,id="spp10")

# ===== 70.6 · the past: the מתקשר family, more verbs (2) =====
_V=["לְהִשְׁתַּתֵּף","לְהִצְטָרֵף","לְהִסְתַּפֵּר","לְהִסְתּוֹבֵב","לְהִתְכּוֹנֵן","לְהִתְעוֹרֵר","לְהִתְגַּלֵּחַ","לְהִתְאַמֵּץ","לְהִתְבַּלְבֵּל","לְהִתְגַּעְגֵּעַ","לְהִתְיַישֵּׁב","לְהִתְעַיֵּף"]
for _v in _V: PV(70.6,_v)
L(70.6,"The past: woke up, joined, missed","התעוררתי, הצטרפתי, התגעגעתי","Take part, join, get a haircut, walk around, get ready, wake up, shave, make an effort, get confused, miss, sit down, get tired: all in the past.",
 [],
 ["Twelve more, all with <b>hit-</b> (or <b>his-</b>, <b>hish-</b>, <b>hits-</b>): [[הִתְעוֹרַרְתִּי]], [[הִצְטָרַפְתִּי]], [[הִסְתַּפַּרְתִּי]].",
  "He is the present without the <b>m</b>, with <b>h</b> instead: [[מִתְעוֹרֵר]] → [[הִתְעוֹרֵר]], [[מִתְגַּלֵּחַ]] → [[הִתְגַּלֵּחַ]]."],
 [("מיכל","יוֹסִי, מָתַי הִתְעוֹרַרְתָּ הַבֹּקֶר?","Yossi, when did you wake up this morning?"),("יוסי","בְּשֵׁשׁ. הִתְכּוֹנַנְתִּי לַמִּבְחָן@for.","At six. I got ready for the test."),("מיכל","וְהִתְעַיַּפְתָּ?","And did you get tired?"),("יוסי","קְצָת. אֲבָל הִתְאַמַּצְתִּי, וְאַחַר כָּךְ הִצְטָרַפְתִּי לַחֲבֵרִים בַּפַּארְק.","A little. But I made an effort, and then I joined friends in the park."),("מיכל","וְהִסְתּוֹבַבְתֶּם שָׁם?","And did you walk around there?"),("יוסי","לֹא, הִתְיַישַּׁבְנוּ וְדִבַּרְנוּ.","No, we sat down and talked.")],
 [("מָתַי יוֹסִי הִתְעוֹרֵר?","When did Yossi wake up?","בְּשֵׁשׁ.","At six."),
  ("יוֹסִי הִתְכּוֹנֵן לַמִּבְחָן@for?","Did Yossi get ready for the test?","כֵּן, כָּל הַבֹּקֶר.","Yes, all morning."),
  ("לְמִי הוּא הִצְטָרֵף?","Who did he join?","לַחֲבֵרִים בַּפַּארְק.","Friends in the park."),
  ("הִתְגַּעְגַּעְתָּ לַמִּשְׁפָּחָה@miss בַּטִּיּוּל? // הִתְגַּעְגַּעְתְּ לַמִּשְׁפָּחָה@miss בַּטִּיּוּל?","Did you miss your family on the trip?","כֵּן, מְאוֹד.","Yes, very much."),
  ("הִשְׁתַּתַּפְתֶּם בַּטִּיּוּל?","Did you (all) take part in the trip?","כֵּן, כָּל הַמִּשְׁפָּחָה הִשְׁתַּתְּפָה.","Yes, the whole family took part."),
  ("אֵיפֹה הִסְתַּפַּרְתָּ? // אֵיפֹה הִסְתַּפַּרְתְּ?","Where did you get your hair cut?","לְיַד הַבַּיִת.","Near home.")],
 [("When did you wake up?","מָתַי הִתְעוֹרַרְתָּ?"),("Did you get confused?","הִתְבַּלְבַּלְתָּ?"),("Where did you sit down?","אֵיפֹה הִתְיַישַּׁבְתָּ?")],
 [("I woke up early.","הִתְעוֹרַרְתִּי מוּקְדָּם."),("She got confused.","הִיא הִתְבַּלְבְּלָה."),("We sat down facing the sea.","הִתְיַישַּׁבְנוּ מוּל הַיָּם."),("He shaved this morning.","הוּא הִתְגַּלֵּחַ הַבֹּקֶר.")],
 tbl=[TBP("לְהִתְעוֹרֵר"),TBP("לְהִצְטָרֵף")],cj=CJP(_V),u=10,id="spp11")

# ===== 71.5 · the past: the נכנס family, more verbs =====
_V=["לְהֵירָשֵׁם","לְהִיפָּרֵד","לְהִיבָּחֵן","לְהִיזָּהֵר","לְהֵירָגַע","לְהִיגָּמֵר","לְהֵיעָלֵם","לְהִיסָּגֵר","לְהִימָּשֵׁךְ","לְהִיבָּדֵק","לְהִיפָּתַח"]
for _v in _V: PV(71.5,_v)
L(71.5,"The past: signed up, calmed down, ended","נרשמתי, נרגעתי, נגמר","Sign up, say goodbye, take a test, be careful, calm down, end, disappear, close, last, get checked, open: all in the past.",
 [],
 ["Like [[נִכְנַסְתִּי]], <b>ni-</b> stays in the past: [[נִרְשַׁמְתִּי]], [[נִבְחַנְתִּי]], [[נִפְרַדְנוּ]].",
  "He sounds almost like the present: [[הַשִּׁיעוּר נִגְמַר]] = the lesson ended. [[הַשִּׁיעוּר נִגְמָר]] = the lesson ends.",
  "With ע: [[נֶעֱלַם]] = disappeared, went missing."],
 [("דנה","יוֹסִי, נִבְחַנְתָּ אֶתְמוֹל?","Yossi, did you take the test yesterday?"),("יוסי","כֵּן. הַמִּבְחָן נִמְשַׁךְ שְׁתֵּי שָׁעוֹת.","Yes. The test lasted two hours."),("דנה","וְאֵיךְ הָיָה?","And how was it?"),("יוסי","קוֹדֶם דָּאַגְתִּי, אֲבָל אָז נִרְגַּעְתִּי.","At first I was worried, but then I calmed down."),("דנה","יוֹפִי! וְנִרְשַׁמְתָּ לַקּוּרְס הַבָּא?","Great! And did you sign up for the next course?"),("יוסי","כֵּן, נִרְשַׁמְתִּי הַבֹּקֶר.","Yes, I signed up this morning.")],
 [("כַּמָּה זְמַן הַמִּבְחָן נִמְשַׁךְ?","How long did the test last?","שְׁתֵּי שָׁעוֹת.","Two hours."),
  ("יוֹסִי נִרְגַּע?","Did Yossi calm down?","כֵּן, הוּא נִרְגַּע.","Yes, he calmed down."),
  ("מָתַי הַשִּׁיעוּר נִגְמַר אֶתְמוֹל?","When did the lesson end yesterday?","בְּשֶׁבַע וָחֵצִי.","At half past seven."),
  ("אֵיפֹה נִפְרַדְתֶּם?","Where did you (all) say goodbye?","נִפְרַדְנוּ בַּתַּחֲנָה.","We said goodbye at the stop."),
  ("מָתַי הַחֲנוּת נִפְתְּחָה הַבֹּקֶר?","When did the shop open this morning?","בְּשָׁעָה תֵּשַׁע.","At nine."),
  ("מָה נֶעֱלַם?","What went missing?","הַמַּפְתֵּחַ שֶׁל מִיכַל, עוֹד פַּעַם!","Michal's key, again!")],
 [("Did you take the test?","נִבְחַנְתָּ?"),("Did you sign up?","נִרְשַׁמְתָּ?"),("When did it end?","מָתַי זֶה נִגְמַר?")],
 [("I calmed down.","נִרְגַּעְתִּי."),("The shop closed early.","הַחֲנוּת נִסְגְּרָה מוּקְדָּם."),("We said goodbye at the stop.","נִפְרַדְנוּ בַּתַּחֲנָה."),("The car got checked.","הָאוֹטוֹ נִבְדַּק.")],
 tbl=[TBP("לְהֵירָשֵׁם"),TBP("לְהֵירָגַע")],cj=CJP(_V),u=10,id="spp12")
