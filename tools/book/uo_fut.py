# ---------------- More verbs in the future (Dec 2026) ----------------
def FV(les,inf):
    e=PF[unicodedata.normalize('NFC',inf)];FUT(les,inf,e['f'],e['tf'],e['gf'])
def _ff(inf,i):
    f=PF[unicodedata.normalize('NFC',inf)]['f'][i];return f+('@she' if i==4 else '')
def CJF(verbs):
    out=[];seq=[0,4,7,1,2,5,3,6,0,4]
    for j,i in enumerate(seq):
        v=verbs[j%len(verbs)];f=_ff(v,i)
        out.append((v+" · "+_P8[i],f if i in (0,1,2,5,6) else _P8[i]+" "+f))
    return out
def TBF(inf): return (inf,"future",[_ff(inf,i) for i in range(8)],"x")

# ===== 75.3 · the future: the לומד family, more verbs (1) =====
_V=["לִשְׁמוֹר","לִבְדּוֹק","לִמְכּוֹר","לִסְפּוֹר","לִרְקוֹד","לִשְׁלוֹחַ","לִבְחוֹר","לִרְשׁוֹם","לִקְפּוֹץ","לִנְשׁוֹם"]
for _v in _V: FV(75.3,_v)
L(75.3,"The future: the לומד family, more verbs","אשמור, אבדוק, אשלח","Keep, check, sell, count, dance, send, choose, write down, jump, breathe: all in the future.",
 [],
 ["Like [[אֶכְתּוֹב]]: <b>e-</b>, <b>ti-</b>, <b>yi-</b>, <b>ni-</b> in front and <b>o</b> inside: [[אֶשְׁמוֹר]], [[תִּבְדּוֹק]], [[יִמְכּוֹר]].",
  "With ח or ע at the end, the <b>o</b> becomes <b>a</b>: [[אֶשְׁלַח]], [[תִּבְחַר]]. A woman: [[תִּשְׁלְחִי]], [[תִּבְחֲרִי]].",
  "You (to a man) and she are spelled the same: [[תִּשְׁמוֹר]] = you'll keep, [[הִיא תִּשְׁמוֹר@she]] = she'll keep."],
 [("דוד","מִיכַל, תִּשְׁלְחִי לִי אֶת הַתְּמוּנוֹת?","Michal, will you send me the pictures?"),("מיכל","בֶּטַח, אֶשְׁלַח לְךָ הָעֶרֶב.","Sure, I'll send them to you this evening."),("דוד","תּוֹדָה. וּמָה תִּבְחֲרִי לַמְּסִיבָּה?","Thanks. And what will you choose for the party?"),("מיכל","אֶבְדּוֹק מָה יֵשׁ בַּחֲנוּת, וְאָז אֶבְחַר.","I'll check what there is in the shop, and then I'll choose."),("דוד","וְתִרְקְדִי?","And will you dance?"),("מיכל","כָּל הַלַּיְלָה!","All night!")],
 [("מָתַי מִיכַל תִּשְׁלַח@she אֶת הַתְּמוּנוֹת?","When will Michal send the pictures?","הָעֶרֶב.","This evening."),
  ("מָה הִיא תִּבְדּוֹק@she?","What will she check?","מָה יֵשׁ בַּחֲנוּת.","What there is in the shop."),
  ("תִּשְׁמוֹר לִי מָקוֹם? // תִּשְׁמְרִי לִי מָקוֹם?","Will you save me a seat?","כֵּן, אֶשְׁמוֹר לְךָ.","Yes, I'll save you one."),
  ("תִּמְכְּרוּ אֶת הָאוֹטוֹ?","Will you (all) sell the car?","כֵּן, נִמְכּוֹר אוֹתוֹ בַּשָּׁבוּעַ הַבָּא.","Yes, we'll sell it next week."),
  ("מִי יִסְפּוֹר אֶת הַכֶּסֶף?","Who will count the money?","אַבָּא יִסְפּוֹר.","Dad will."),
  ("תִּרְשׁוֹם אֶת הַמִּלִּים הַחֲדָשׁוֹת? // תִּרְשְׁמִי אֶת הַמִּלִּים הַחֲדָשׁוֹת?","Will you write down the new words?","כֵּן, אֶרְשׁוֹם אוֹתָן.","Yes, I'll write them down.")],
 [("Will you send me a message?","תִּשְׁלַח לִי הוֹדָעָה?"),("What will you choose?","מָה תִּבְחַר?"),("Will you check?","תִּבְדּוֹק?")],
 [("I'll send you a message.","אֶשְׁלַח לְךָ הוֹדָעָה."),("She'll choose a cake.","הִיא תִּבְחַר@she עוּגָה."),("We'll dance all night.","נִרְקוֹד כָּל הַלַּיְלָה."),("They'll sell the car.","הֵם יִמְכְּרוּ אֶת הָאוֹטוֹ.")],
 tbl=[TBF("לִשְׁמוֹר"),TBF("לִשְׁלוֹחַ")],cj=CJF(_V),u=11,id="spf1")

# ===== 75.6 · the future: the לומד family, more verbs (2) =====
_V=["לִצְחוֹק","לִטְעוֹם","לַחְתּוֹךְ","לִשְׂכּוֹר","לַחְסוֹךְ","לַעֲזוֹב","לַעֲצוֹר","לַחֲלוֹם","לִדְאוֹג","לִשְׁכַּב","לָרֶדֶת"]
for _v in _V: FV(75.6,_v)
L(75.6,"The future: laugh, rent, leave","אצחק, אשכור, אעזוב","Laugh, taste, cut, rent, save, leave, stop, dream, worry, lie down, go down: all in the future.",
 [],
 ["With ח or ע in the middle, the <b>o</b> becomes <b>a</b>: [[אֶצְחַק]], [[אֶטְעַם]], [[אֶדְאַג]].",
  "Starting with ח or ע, you, he and we have <b>a</b>: [[יַעֲזוֹב]], [[תַּחְסוֹךְ]], [[נַחְלוֹם]]. I has <b>e</b>: [[אֶעֱזוֹב]].",
  "[[לָרֶדֶת]] is short: [[אֵרֵד]], [[תֵּרֵד]], [[יֵרֵד]]."],
 [("דנה","יוֹסִי, מָה תַּעֲשׂוּ בַּחוּפְשָׁה?","Yossi, what will you do on vacation?"),("יוסי","נִשְׂכּוֹר בַּיִת לְיַד הַיָּם.","We'll rent a house by the sea."),("דנה","וְתַעַזְבוּ אֶת הָעִיר?","And you'll leave the city?"),("יוסי","כֵּן! נֵרֵד לַיָּם כָּל בֹּקֶר וְנִשְׁכַּב.","Yes! We'll go down to the sea every morning and lie around."),("דנה","וְלֹא תִּדְאַג?","And you won't worry?"),("יוסי","לֹא. הַשָּׁנָה אֲנִי לֹא אֶדְאַג!","No. This year I won't worry!")],
 [("מָה יוֹסִי יִשְׂכּוֹר?","What will Yossi rent?","בַּיִת לְיַד הַיָּם.","A house by the sea."),
  ("לְאָן הֵם יֵרְדוּ כָּל בֹּקֶר?","Where will they go down to every morning?","לַיָּם.","To the sea."),
  ("יוֹסִי יִדְאַג?","Will Yossi worry?","לֹא, הוּא לֹא יִדְאַג.","No, he won't worry."),
  ("תִּטְעַם אֶת הָעוּגָה? // תִּטְעֲמִי אֶת הָעוּגָה?","Will you taste the cake?","כֵּן, אֶטְעַם קְצָת.","Yes, I'll taste a little."),
  ("תַּחְסְכוּ כֶּסֶף לַטִּיּוּל?","Will you (all) save money for the trip?","כֵּן, נַחְסוֹךְ כָּל חֹדֶשׁ.".replace(" כָּל חֹדֶשׁ",""),"Yes, we'll save."),
  ("אֵיפֹה הָאוֹטוֹבּוּס יַעֲצוֹר?","Where will the bus stop?","בַּתַּחֲנָה לְיַד הַפַּארְק.","At the stop near the park.")],
 [("Will you rent an apartment?","תִּשְׂכּוֹר דִּירָה?"),("When will you leave?","מָתַי תַּעֲזוֹב?"),("Will you taste?","תִּטְעַם?")],
 [("We'll rent a house.","נִשְׂכּוֹר בַּיִת."),("I won't worry.","לֹא אֶדְאַג."),("She'll cut the vegetables.","הִיא תַּחְתּוֹךְ@she אֶת הַיְּרָקוֹת."),("They'll laugh a lot.","הֵם יִצְחֲקוּ הַרְבֵּה.")],
 tbl=[TBF("לַעֲזוֹב"),TBF("לִצְחוֹק")],cj=CJF(_V),u=11,id="spf2")

# ===== 76.5 · the future: the רוצה and גר families, more verbs =====
_V=["לִצְפּוֹת","לֶאֱפוֹת","לַחֲנוֹת","לִטְעוֹת","לִתְלוֹת","לָזוּז","לָעוּף"]
for _v in _V: FV(76.5,_v)
L(76.5,"The future: watch, bake, park, fly","אצפה, אחנה, אזוז","Watch, bake, park, be wrong, hang, move, fly: all in the future.",
 [],
 ["Verbs that end in ה, like [[אֶעֱשֶׂה]]: <b>-e</b> at the end: [[אֶצְפֶּה]], [[תִּטְעֶה]], [[יִתְלֶה]]. A woman: [[תִּצְפִּי]].",
  "[[זָז]] and [[עָף]] are like [[אָשִׂים]]: [[אָזוּז]], [[תָּעוּף]], [[יָזוּזוּ]].",
  "[[אֹפֶה]] = I'll bake. You'll bake: [[תֹּאפֶה]]."],
 [("מיכל","דָּוִד, מָה תַּעֲשֶׂה בְּשַׁבָּת?","David, what will you do on Saturday?"),("דוד","נֹאפֶה עוּגָה, וְאַחַר כָּךְ נִצְפֶּה בְּסֶרֶט.","We'll bake a cake, and then we'll watch a movie."),("מיכל","אֵיפֹה תַּחֲנֶה? אֵין חַנְיָה לְיַד הַקּוֹלְנוֹעַ.","Where will you park? There's no parking near the cinema."),("דוד","אֶחֱנֶה לְיַד הַפַּארְק, וְנֵלֵךְ בָּרֶגֶל.","I'll park near the park, and we'll walk."),("מיכל","וְתִתְלֶה כְּבָר אֶת הַתְּמוּנָה?","And will you finally hang the picture?"),("דוד","כֵּן, בְּיוֹם רִאשׁוֹן!","Yes, on Sunday!")],
 [("מָה הֵם יֹאפוּ?","What will they bake?","עוּגָה.","A cake."),
  ("אֵיפֹה דָּוִד יַחֲנֶה?","Where will David park?","לְיַד הַפַּארְק.","Near the park."),
  ("מָתַי הוּא יִתְלֶה אֶת הַתְּמוּנָה?","When will he hang the picture?","בְּיוֹם רִאשׁוֹן.","On Sunday."),
  ("תִּצְפֶּה בַּסֶּרֶט הָעֶרֶב? // תִּצְפִּי בַּסֶּרֶט הָעֶרֶב?","Will you watch the movie this evening?","כֵּן, אֶצְפֶּה בּוֹ.".replace(" בּוֹ",""),"Yes, I'll watch it."),
  ("הַצִּיפּוֹרִים יָעוּפוּ לַיָּם?","Will the birds fly to the sea?","כֵּן, בַּבֹּקֶר.","Yes, in the morning."),
  ("אִם תִּטְעֶה, מָה יִהְיֶה? // אִם תִּטְעִי, מָה יִהְיֶה?","If you make a mistake, what will happen?","כְּלוּם! אֲנִי לוֹמֵד. // כְּלוּם! אֲנִי לוֹמֶדֶת.","Nothing! I'm learning.")],
 [("Where will you park?","אֵיפֹה תַּחֲנֶה?"),("Will you watch the movie?","תִּצְפֶּה בַּסֶּרֶט?"),("Will you move a little?","תָּזוּז קְצָת?")],
 [("I'll bake a cake.","אֹפֶה עוּגָה."),("We'll watch a movie.","נִצְפֶּה בְּסֶרֶט."),("She'll park near the house.","הִיא תַּחֲנֶה@she לְיַד הַבַּיִת."),("The birds will fly to the sea.","הַצִּיפּוֹרִים יָעוּפוּ לַיָּם.")],
 tbl=[TBF("לִצְפּוֹת"),TBF("לָזוּז")],cj=CJF(_V),u=11,id="spf3")

# ===== 77.2 · the future: the מדבר family, more verbs (1) =====
_V=["לְתַקֵּן","לְסַדֵּר","לְבַשֵּׁל","לְנַגֵּן","לְצַיֵּר","לְלַמֵּד","לְתַרְגֵּם","לְטַפֵּל","לְחַבֵּק"]
for _v in _V: FV(77.2,_v)
L(77.2,"The future: fix, cook, teach","אתקן, אבשל, אלמד","Fix, tidy, cook, play, draw, teach, translate, take care of, hug: all in the future.",
 [],
 ["Like [[אֲבַקֵּשׁ]]: <b>a-</b>, <b>te-</b>, <b>ye-</b>, <b>ne-</b> in front: [[אֲתַקֵּן]], [[תְּבַשֵּׁל]], [[יְלַמֵּד]].",
  "A woman and more than one: [[תְּבַשְּׁלִי]], [[יְלַמְּדוּ]]."],
 [("מיכל","דָּוִד, מָה תַּעֲשֶׂה מָחָר?","David, what will you do tomorrow?"),("דוד","אֲתַקֵּן אֶת הָאוֹטוֹ, וְאָז אֲבַשֵּׁל לַמִּשְׁפָּחָה@for.","I'll fix the car, and then I'll cook for the family."),("מיכל","וּמִי יְטַפֵּל בַּכֶּלֶב?","And who will take care of the dog?"),("דוד","הַיְּלָדִים. הֵם גַּם יְסַדְּרוּ אֶת הַחֶדֶר שֶׁלָּהֶם.","The children. They'll also tidy their room."),("מיכל","וּבָעֶרֶב תְּנַגֵּן לָנוּ?","And in the evening will you play for us?"),("דוד","בְּשִׂמְחָה!","Gladly!")],
 [("מָה דָּוִד יְתַקֵּן?","What will David fix?","אֶת הָאוֹטוֹ.","The car."),
  ("מִי יְטַפֵּל בַּכֶּלֶב?","Who will take care of the dog?","הַיְּלָדִים.","The children."),
  ("תְּלַמֵּד אוֹתִי לְנַגֵּן? // תְּלַמְּדִי אוֹתִי לְנַגֵּן?","Will you teach me to play?","בֶּטַח, אֲלַמֵּד אוֹתְךָ.","Sure, I'll teach you."),
  ("מָה תְּבַשֵּׁל בְּשִׁישִׁי? // מָה תְּבַשְּׁלִי בְּשִׁישִׁי?","What will you cook on Friday?","אֲבַשֵּׁל מַשֶּׁהוּ טָעִים.","I'll cook something tasty."),
  ("מִי יְתַרְגֵּם אֶת הַסֵּפֶר?","Who will translate the book?","מִיכַל תְּתַרְגֵּם@she אוֹתוֹ.","Michal will translate it."),
  ("תְּצַיְּרוּ בַּפַּארְק?","Will you (all) draw in the park?","כֵּן, נְצַיֵּר אֶת הַצִּיפּוֹרִים.","Yes, we'll draw the birds.")],
 [("What will you cook?","מָה תְּבַשֵּׁל?"),("Will you fix it?","תְּתַקֵּן אֶת זֶה?"),("Will you teach me?","תְּלַמֵּד אוֹתִי?")],
 [("I'll fix the car.","אֲתַקֵּן אֶת הָאוֹטוֹ."),("She'll cook for the family.","הִיא תְּבַשֵּׁל@she לַמִּשְׁפָּחָה@for."),("We'll tidy the apartment.","נְסַדֵּר אֶת הַדִּירָה."),("They'll hug Mom.","הֵם יְחַבְּקוּ אֶת אִמָּא.")],
 tbl=[TBF("לְתַקֵּן"),TBF("לְלַמֵּד")],cj=CJF(_V),u=11,id="spf4")

# ===== 77.4 · the future: the מדבר family, more verbs (2) =====
_V=["לְגַדֵּל","לְחַשֵּׁב","לְתַכְנֵן","לְאַרְגֵּן","לְתַרְגֵּל","לְסַיֵּם","לְחַיֵּךְ","לְאַחֵר","לְכַבֵּס"]
for _v in _V: FV(77.4,_v)
L(77.4,"The future: plan, finish, be late","אתכנן, אסיים, לא אאחר","Grow, work out, plan, organize, practice, finish, smile, be late, do the laundry: all in the future.",
 [],
 ["The same front: [[אֲתַכְנֵן]], [[תְּסַיֵּם]], [[נְתַרְגֵּל]].",
  "With א in the root the I-form has two: [[אֲאַחֵר]], [[אֲאַרְגֵּן]]. You say it once, quickly: a-a-<b>cher</b>."],
 [("יוסי","מִיכַל, מָתַי תְּסַיְּמִי לַעֲבוֹד מָחָר?","Michal, when will you finish work tomorrow?"),("מיכל","אֲסַיֵּם בְּחָמֵשׁ. הַפַּעַם לֹא אֲאַחֵר!","I'll finish at five. This time I won't be late!"),("יוסי","יוֹפִי. מִי יְאַרְגֵּן אֶת הָאוֹכֶל?","Great. Who will organize the food?"),("מיכל","דָּוִד יְאַרְגֵּן, וַאֲנִי אֲתַכְנֵן אֶת הַטִּיּוּל.","David will, and I'll plan the trip."),("יוסי","וְתְחַשְּׁבִי כַּמָּה זֶה עוֹלֶה?".replace("וְתְחַשְּׁבִי","וּתְחַשְּׁבִי"),"And will you work out how much it costs?"),("מיכל","בֶּטַח.","Sure.")],
 [("מָתַי מִיכַל תְּסַיֵּם@she לַעֲבוֹד?","When will Michal finish work?","בְּחָמֵשׁ.","At five."),
  ("מִי יְאַרְגֵּן אֶת הָאוֹכֶל?","Who will organize the food?","דָּוִד.","David."),
  ("מָה מִיכַל תְּתַכְנֵן@she?","What will Michal plan?","אֶת הַטִּיּוּל.","The trip."),
  ("תְּתַרְגֵּל עִבְרִית מָחָר? // תְּתַרְגְּלִי עִבְרִית מָחָר?","Will you practice Hebrew tomorrow?","כֵּן, אֲתַרְגֵּל בַּבֹּקֶר.","Yes, I'll practice in the morning."),
  ("מָתַי תְּכַבְּסוּ אֶת הַבְּגָדִים?","When will you (all) do the laundry?","נְכַבֵּס בְּשִׁישִׁי.","We'll do it on Friday."),
  ("מָה תְּגַדְּלוּ בַּבַּיִת הֶחָדָשׁ?","What will you (all) grow in the new house?","נְגַדֵּל צְמָחִים.","We'll grow plants.")],
 [("When will you finish?","מָתַי תְּסַיֵּם?"),("Who will organize it?","מִי יְאַרְגֵּן אֶת זֶה?"),("Will you be late?","תְּאַחֵר?")],
 [("I won't be late.","לֹא אֲאַחֵר."),("She'll plan everything.","הִיא תְּתַכְנֵן@she הַכֹּל."),("We'll practice together.","נְתַרְגֵּל בְּיַחַד."),("They'll smile.","הֵם יְחַיְּכוּ.")],
 tbl=[TBF("לְתַכְנֵן"),TBF("לְאַחֵר")],cj=CJF(_V),u=11,id="spf5")

# ===== 77.6 · the future: the מדבר family, more verbs (3) =====
_V=["לְצַלְצֵל","לְבַזְבֵּז","לְאַבֵּד","לְבַלּוֹת","לְנַקּוֹת","לְשַׁנּוֹת","לְגַלּוֹת","לְכַבּוֹת","לְכַסּוֹת"]
for _v in _V: FV(77.6,_v)
L(77.6,"The future: ring, clean, spend time","אצלצל, אנקה, נבלה","Ring, waste, lose, spend time, clean, change, find out, turn off, cover: all in the future.",
 [],
 ["Verbs that end in <b>-ot</b> end in <b>-e</b>, like [[אֲחַכֶּה]]: [[אֲנַקֶּה]], [[תְּבַלֶּה]], [[יְשַׁנֶּה]].",
  "A woman: [[תְּנַקִּי]]. More than one: [[יְבַלּוּ]].",
  "[[אֲצַלְצֵל לְךָ]] = I'll call you (ring you)."],
 [("דנה","יוֹסִי, אֵיפֹה תְּבַלֶּה בְּסוֹף הַשָּׁבוּעַ?","Yossi, where will you spend the weekend?"),("יוסי","נְבַלֶּה בַּיָּם. וְאַתְּ?","We'll spend it at the sea. And you?"),("דנה","אֲנַקֶּה אֶת הַדִּירָה, וַאֲשַׁנֶּה קְצָת אֶת הַחֶדֶר.","I'll clean the apartment, and I'll change the room a bit."),("יוסי","אַל תְּאַבְּדִי אֶת הַמַּפְתֵּחַ!","Don't lose the key!"),("דנה","לֹא אֲאַבֵּד. וַאֲצַלְצֵל לְךָ בָּעֶרֶב.","I won't. And I'll call you in the evening.")],
 [("אֵיפֹה יוֹסִי יְבַלֶּה?","Where will Yossi spend the weekend?","בַּיָּם.","At the sea."),
  ("מָה דָּנָה תְּנַקֶּה@she?","What will Dana clean?","אֶת הַדִּירָה.","The apartment."),
  ("מָתַי הִיא תְּצַלְצֵל@she?","When will she call?","בָּעֶרֶב.","In the evening."),
  ("תְּכַבֶּה אֶת הָאוֹר? // תְּכַבִּי אֶת הָאוֹר?","Will you turn off the light?","כֵּן, אֲכַבֶּה.","Yes, I'll turn it off."),
  ("תְּכַסּוּ אֶת הָאוֹכֶל?","Will you (all) cover the food?","כֵּן, נְכַסֶּה אוֹתוֹ.","Yes, we'll cover it."),
  ("מָה הַיְּלָדִים יְגַלּוּ בַּפַּארְק?","What will the children discover in the park?","צִיפּוֹרִים!","Birds!")],
 [("Where will you spend the weekend?","אֵיפֹה תְּבַלֶּה בְּסוֹף הַשָּׁבוּעַ?"),("Will you call me?","תְּצַלְצֵל אֵלַי?".replace(" אֵלַי"," לִי"),),("Will you turn off the light?","תְּכַבֶּה אֶת הָאוֹר?")],
 [("I'll clean the apartment.","אֲנַקֶּה אֶת הַדִּירָה."),("We'll spend time at the sea.","נְבַלֶּה בַּיָּם."),("She won't waste money.","הִיא לֹא תְּבַזְבֵּז@she כֶּסֶף."),("They'll change everything.","הֵם יְשַׁנּוּ אֶת הַכֹּל.")],
 tbl=[TBF("לְנַקּוֹת"),TBF("לְצַלְצֵל")],cj=CJF(_V),u=11,id="spf6")

# ===== 77.7 · the future: the מרגיש family, more verbs (1) =====
_V=["לְהַקְשִׁיב","לְהַדְלִיק","לְהַסְכִּים","לְהַצְלִיחַ","לְהַחְלִיף","לְהַחְזִיק","לְהַזְכִּיר","לְהַסְפִּיק","לְהַפְסִיד"]
for _v in _V: FV(77.7,_v)
L(77.7,"The future: listen, succeed, make it","אקשיב, אצליח, אספיק","Listen, turn on, agree, succeed, change, hold, remind, make it, lose: all in the future.",
 [],
 ["Like [[אַזְמִין]]: <b>a-</b>, <b>ta-</b>, <b>ya-</b>, <b>na-</b> and an <b>i</b>: [[אַקְשִׁיב]], [[תַּצְלִיחַ]], [[יַסְכִּים]].",
  "[[תַּזְכִּיר לִי]] = remind me (a very polite request).",
  "[[אַסְפִּיק]] = I'll make it, I'll have time."],
 [("דוד","מִיכַל, תַּסְפִּיקִי לָבוֹא מָחָר?","Michal, will you make it tomorrow?"),("מיכל","אֲנִי חוֹשֶׁבֶת שֶׁאַסְפִּיק. תַּזְכִּיר לִי בַּבֹּקֶר?","I think I'll make it. Will you remind me in the morning?"),("דוד","בֶּטַח. וְתַקְשִׁיבִי, זֶה חָשׁוּב: יֵשׁ מִבְחָן.".replace(" זֶה חָשׁוּב:",""),"Sure. And listen, there's a test."),("מיכל","אֲנִי אַצְלִיחַ! לָמַדְתִּי הַרְבֵּה.","I'll succeed! I studied a lot."),("דוד","אֲנִי מַאֲמִין לָךְ.","I believe you.")],
 [("מִי יַזְכִּיר לְמִיכַל?","Who will remind Michal?","דָּוִד.","David."),
  ("מִיכַל תַּצְלִיחַ@she בַּמִּבְחָן?","Will Michal do well on the test?","כֵּן, הִיא לָמְדָה הַרְבֵּה.","Yes, she studied a lot."),
  ("תַּקְשִׁיב לִי רֶגַע? // תַּקְשִׁיבִי לִי רֶגַע?","Will you listen to me for a moment?","כֵּן, אַקְשִׁיב.","Yes, I'll listen."),
  ("מִי יַדְלִיק אֶת הָאוֹר?","Who will turn on the light?","אֲנִי אַדְלִיק.","I will."),
  ("תַּחְלִיפוּ דִּירָה הַשָּׁנָה?","Will you (all) change apartments this year?","כֵּן, נַחְלִיף דִּירָה בַּקַּיִץ.".replace(" בַּקַּיִץ",""),"Yes, we'll move apartments."),
  ("הֵם יַסְכִּימוּ?","Will they agree?","אֲנִי מְקַוֶּה.","I hope so.")],
 [("Will you make it?","תַּסְפִּיק?"),("Will you remind me?","תַּזְכִּיר לִי?"),("Will you listen?","תַּקְשִׁיב?")],
 [("I'll make it.","אַסְפִּיק."),("She'll succeed.","הִיא תַּצְלִיחַ@she."),("We'll change jobs.","נַחְלִיף עֲבוֹדָה."),("They won't lose.","הֵם לֹא יַפְסִידוּ.")],
 tbl=[TBF("לְהַקְשִׁיב"),TBF("לְהַצְלִיחַ")],cj=CJF(_V),u=11,id="spf7")

# ===== 77.8 · the future: the מרגיש family, more verbs (2) =====
_V=["לְהַעֲדִיף","לְהַשְׁאִיר","לְהַחְזִיר","לְהַאֲמִין","לְהַכְנִיס","לְהַצִּיעַ","לְהַפְעִיל","לְהַדְפִּיס","לְהַצְחִיק","לְהַתְאִים","לְהַקְלִיט"]
for _v in _V: FV(77.8,_v)
L(77.8,"The future: give back, suggest, record","אחזיר, אציע, נקליט","Prefer, leave, give back, believe, bring in, suggest, switch on, print, make laugh, suit, record: all in the future.",
 [],
 ["The same front: [[אַשְׁאִיר]], [[תַּחְזִיר]], [[נַקְלִיט]].",
  "With ע and א: [[אַעֲדִיף]], [[תַּאֲמִין]].",
  "[[זֶה יַתְאִים לְךָ?]] = Will that work for you?"],
 [("יוסי","דָּנָה, מָתַי תַּחְזִירִי לִי אֶת הַסֵּפֶר?","Dana, when will you give me back the book?"),("דנה","אַחְזִיר לְךָ מָחָר. זֶה יַתְאִים לְךָ?","I'll give it back tomorrow. Will that work for you?"),("יוסי","כֵּן. וְאַשְׁאִיר לָךְ עוּגָה.","Yes. And I'll leave you some cake."),("דנה","יֵשׁ לִי רַעְיוֹן: נַקְלִיט שִׁיר בַּמְּסִיבָּה!","I have an idea: we'll record a song at the party!"),("יוסי","אַתְּ תָּמִיד מַצִּיעָה דְּבָרִים מַצְחִיקִים!","You always suggest funny things!"),("דנה","וְאַתָּה תַּסְכִּים, אֲנִי יוֹדַעַת.","And you'll agree, I know.")],
 [("מָתַי דָּנָה תַּחְזִיר@she אֶת הַסֵּפֶר?","When will Dana give back the book?","מָחָר.","Tomorrow."),
  ("מָה יוֹסִי יַשְׁאִיר לְדָנָה?","What will Yossi leave for Dana?","עוּגָה.","Cake."),
  ("מָה הֵם יַקְלִיטוּ?","What will they record?","שִׁיר.","A song."),
  ("מָה תַּעֲדִיף, יָם אוֹ פַּארְק? // מָה תַּעֲדִיפִי, יָם אוֹ פַּארְק?","What will you prefer, the sea or the park?","אַעֲדִיף אֶת הַיָּם.","I'll prefer the sea."),
  ("מִי יַפְעִיל אֶת הַמַּזְגָן?","Who will switch on the air conditioner?","אַבָּא, כְּמוֹ תָּמִיד.","Dad, as always."),
  ("תַּדְפִּיסוּ אֶת הַתְּמוּנוֹת?","Will you (all) print the pictures?","כֵּן, נַדְפִּיס אוֹתָן.","Yes, we'll print them.")],
 [("When will you give it back?","מָתַי תַּחְזִיר אֶת זֶה?"),("What will you prefer?","מָה תַּעֲדִיף?"),("Will that work for you?","זֶה יַתְאִים לְךָ?")],
 [("I'll give back the book.","אַחְזִיר אֶת הַסֵּפֶר."),("We'll record a song.","נַקְלִיט שִׁיר."),("She'll suggest a trip.","הִיא תַּצִּיעַ@she טִיּוּל."),("They'll believe you.","הֵם יַאֲמִינוּ לְךָ.")],
 tbl=[TBF("לְהַחְזִיר"),TBF("לְהַעֲדִיף")],cj=CJF(_V),u=11,id="spf8")

# ===== 77.9 · the future: the מרגיש family, o- and a- =====
_V=["לְהוֹסִיף","לְהוֹרִיד","לְהוֹצִיא","לְהָכִין","לְהָרִים","לְהָבִיא","לְהַרְאוֹת"]
for _v in _V: FV(77.9,_v)
L(77.9,"The future: add, make, bring","אוסיף, אכין, אביא","Add, take down, take out, make, pick up, bring, show: all in the future.",
 [],
 ["Verbs with <b>mo-</b> in the present have <b>o</b> in the future: [[אוֹסִיף]], [[תּוֹרִיד]], [[יוֹצִיא]].",
  "Verbs with <b>me-</b> are like [[אָבִין]]: [[אָכִין]], [[תָּבִיא]], [[יָרִים]].",
  "[[אַרְאֶה לְךָ]] = I'll show you. A woman: [[תַּרְאִי לִי]]."],
 [("מיכל","יוֹסִי, מָה תָּבִיא לַמְּסִיבָּה?","Yossi, what will you bring to the party?"),("יוסי","אָבִיא עוּגָה, וְאָכִין סָלָט.","I'll bring a cake, and I'll make a salad."),("מיכל","וְתוֹצִיא כּוֹסוֹת?","And will you take out glasses?"),("יוסי","כֵּן. וְדָנָה תַּרְאֶה@she לָנוּ תְּמוּנוֹת מֵהַטִּיּוּל.","Yes. And Dana will show us pictures from the trip."),("מיכל","וּמִי יוֹרִיד אֶת הַכֶּלֶב?","And who will take the dog out?"),("יוסי","אַבָּא יוֹרִיד אוֹתוֹ.","Dad will take him out.")],
 [("מָה יוֹסִי יָבִיא?","What will Yossi bring?","עוּגָה.","A cake."),
  ("מָה הוּא יָכִין?","What will he make?","סָלָט.","A salad."),
  ("מִי יוֹרִיד אֶת הַכֶּלֶב?","Who will take the dog out?","אַבָּא.","Dad."),
  ("תּוֹסִיף סוּכָּר לַקָּפֶה? // תּוֹסִיפִי סוּכָּר לַקָּפֶה?","Will you add sugar to the coffee?","לֹא, תּוֹדָה.","No, thanks."),
  ("מָה תָּכִינוּ לַאֲרוּחַת עֶרֶב?","What will you (all) make for dinner?","נָכִין סָלָט וְלֶחֶם.","We'll make salad and bread."),
  ("תַּרְאֶה לִי אֶת הַתְּמוּנוֹת? // תַּרְאִי לִי אֶת הַתְּמוּנוֹת?","Will you show me the pictures?","בֶּטַח, אַרְאֶה לְךָ.","Sure, I'll show you.")],
 [("What will you bring?","מָה תָּבִיא?"),("Will you make dinner?","תָּכִין אֲרוּחַת עֶרֶב?"),("Will you show me?","תַּרְאֶה לִי?")],
 [("I'll bring a cake.","אָבִיא עוּגָה."),("She'll make a salad.","הִיא תָּכִין@she סָלָט."),("We'll take out glasses.","נוֹצִיא כּוֹסוֹת."),("They'll pick up the little dog.","הֵם יָרִימוּ אֶת הַכֶּלֶב הַקָּטָן.")],
 tbl=[TBF("לְהוֹסִיף"),TBF("לְהָבִיא")],cj=CJF(_V),u=11,id="spf9")

# ===== 78.3 · the future: the מתקשר family, more verbs (1) =====
_V=["לְהִתְקַדֵּם","לְהִתְקָרֵב","לְהִתְרַחֵק","לְהִתְנַהֵג","לְהִתְרַכֵּז","לְהִתְנַצֵּל","לְהִתְרַגֵּל","לְהִסְתַּדֵּר","לְהִשְׁתַּדֵּל","לְהִשְׁתַּפֵּר","לְהִצְטַעֵר"]
for _v in _V: FV(78.3,_v)
L(78.3,"The future: get used to, try hard, improve","אתרגל, אשתדל, אשתפר","Make progress, come closer, move away, behave, concentrate, apologize, get used to, manage, try hard, improve, be sorry: all in the future.",
 [],
 ["Like [[אֶתְלַבֵּשׁ]]: <b>et-</b>, <b>tit-</b>, <b>yit-</b>, <b>nit-</b>: [[אֶתְקַדֵּם]], [[תִּתְרַגֵּל]], [[יִתְנַצֵּל]].",
  "With s, sh and ts the t jumps here too: [[אֶסְתַּדֵּר]], [[תִּשְׁתַּדֵּל]], [[יִצְטַעֵר]]."],
 [("דוד","דָּנָה, אַתְּ חוֹשֶׁבֶת שֶׁתִּסְתַּדְּרִי בָּעֲבוֹדָה הַחֲדָשָׁה?","Dana, do you think you'll manage at the new job?"),("דנה","אֲנִי מְקַוָּה. אֶשְׁתַּדֵּל מְאוֹד.","I hope so. I'll try very hard."),("דוד","אַתְּ תִּתְרַגְּלִי מַהֵר. וְהָעִבְרִית שֶׁלָּךְ תִּשְׁתַּפֵּר@she.","You'll get used to it quickly. And your Hebrew will improve."),("דנה","תּוֹדָה! וְאַתָּה תִּתְקַדֵּם בַּקּוּרְס?","Thanks! And will you make progress in the course?"),("דוד","אֶתְרַכֵּז יוֹתֵר, וְאֶתְקַדֵּם.","I'll concentrate more, and I'll make progress.")],
 [("מָה דָּנָה תַּעֲשֶׂה@she?","What will Dana do?","הִיא תִּשְׁתַּדֵּל@she מְאוֹד.","She'll try very hard."),
  ("מָה יִשְׁתַּפֵּר?","What will improve?","הָעִבְרִית שֶׁל דָּנָה.","Dana's Hebrew."),
  ("תִּתְרַגֵּל לַדִּירָה הַחֲדָשָׁה? // תִּתְרַגְּלִי לַדִּירָה הַחֲדָשָׁה?","Will you get used to the new apartment?","כֵּן, אֶתְרַגֵּל מַהֵר.","Yes, I'll get used to it quickly."),
  ("אֵיךְ הַיְּלָדִים יִתְנַהֲגוּ בַּטִּיּוּל?","How will the children behave on the trip?","יָפֶה מְאוֹד, אֲנִי מְקַוֶּה.","Very nicely, I hope."),
  ("הוּא יִתְנַצֵּל?","Will he apologize?","כֵּן, הוּא יִתְנַצֵּל מָחָר.","Yes, he'll apologize tomorrow."),
  ("תִּתְקָרְבוּ לַיָּם?","Will you (all) go closer to the sea?","כֵּן, נִתְקָרֵב קְצָת.","Yes, we'll go a little closer.")],
 [("Will you manage?","תִּסְתַּדֵּר?"),("Will you get used to it?","תִּתְרַגֵּל?"),("Will you try?","תִּשְׁתַּדֵּל?")],
 [("I'll try hard.","אֶשְׁתַּדֵּל."),("You'll make progress.","תִּתְקַדֵּם. // תִּתְקַדְּמִי."),("We'll concentrate.","נִתְרַכֵּז."),("They'll get used to it.","הֵם יִתְרַגְּלוּ.")],
 tbl=[TBF("לְהִתְרַגֵּל"),TBF("לְהִשְׁתַּדֵּל")],cj=CJF(_V),u=11,id="spf10")

# ===== 78.6 · the future: the מתקשר family, more verbs (2) =====
_V=["לְהִשְׁתַּתֵּף","לְהִצְטָרֵף","לְהִסְתַּפֵּר","לְהִסְתּוֹבֵב","לְהִתְכּוֹנֵן","לְהִתְעוֹרֵר","לְהִתְגַּלֵּחַ","לְהִתְאַמֵּץ","לְהִתְבַּלְבֵּל","לְהִתְגַּעְגֵּעַ","לְהִתְיַישֵּׁב","לְהִתְעַיֵּף"]
for _v in _V: FV(78.6,_v)
L(78.6,"The future: wake up, join, miss","אתעורר, אצטרף, אתגעגע","Take part, join, get a haircut, walk around, get ready, wake up, shave, make an effort, get confused, miss, sit down, get tired: all in the future.",
 [],
 ["Twelve more, with <b>et-</b>, <b>tit-</b>, <b>yit-</b>: [[אֶתְעוֹרֵר]], [[תִּצְטָרֵף]], [[יִסְתַּפֵּר]].",
  "[[אֲנִי אֶתְגַּעְגֵּעַ]] = I'll miss (you, them). A woman to a woman: [[תִּתְגַּעְגְּעִי]]."],
 [("מיכל","יוֹסִי, תִּצְטָרֵף אֵלֵינוּ לַטִּיּוּל?".replace(" אֵלֵינוּ",""),"Yossi, will you join the trip?"),("יוסי","כֵּן! מָתַי נִתְעוֹרֵר?","Yes! When will we wake up?"),("מיכל","מוּקְדָּם. נִתְכּוֹנֵן בָּעֶרֶב, וְנֵצֵא בְּשֵׁשׁ.","Early. We'll get ready in the evening, and we'll leave at six."),("יוסי","אֲנִי אֶתְעַיֵּף מַהֵר, אֲבָל אֶתְאַמֵּץ.","I'll get tired quickly, but I'll make an effort."),("מיכל","וְנִסְתּוֹבֵב קְצָת בָּעִיר, וְנִתְיַישֵּׁב מוּל הַיָּם.","And we'll walk around the city a bit, and sit down facing the sea."),("יוסי","נִשְׁמָע מְצוּיָּן!","Sounds great!")],
 [("יוֹסִי יִצְטָרֵף לַטִּיּוּל?","Will Yossi join the trip?","כֵּן.","Yes."),
  ("מָתַי הֵם יִתְכּוֹנְנוּ?","When will they get ready?","בָּעֶרֶב.","In the evening."),
  ("אֵיפֹה הֵם יִתְיַישְּׁבוּ?","Where will they sit down?","מוּל הַיָּם.","Facing the sea."),
  ("מָתַי תִּתְעוֹרֵר מָחָר? // מָתַי תִּתְעוֹרְרִי מָחָר?","When will you wake up tomorrow?","אֶתְעוֹרֵר בְּשֶׁבַע.","I'll wake up at seven."),
  ("תִּתְגַּעְגֵּעַ לַמִּשְׁפָּחָה@miss? // תִּתְגַּעְגְּעִי לַמִּשְׁפָּחָה@miss?","Will you miss your family?","כֵּן, אֶתְגַּעְגֵּעַ מְאוֹד.","Yes, I'll miss them a lot."),
  ("תִּשְׁתַּתְּפוּ בַּשִּׁיעוּר מָחָר?","Will you (all) take part in the lesson tomorrow?","כֵּן, נִשְׁתַּתֵּף.","Yes, we'll take part.")],
 [("Will you join?","תִּצְטָרֵף?"),("When will you wake up?","מָתַי תִּתְעוֹרֵר?"),("Where will we sit down?","אֵיפֹה נִתְיַישֵּׁב?")],
 [("I'll wake up early.","אֶתְעוֹרֵר מוּקְדָּם."),("She'll get a haircut.","הִיא תִּסְתַּפֵּר@she."),("We'll get ready in the evening.","נִתְכּוֹנֵן בָּעֶרֶב."),("They won't get confused.","הֵם לֹא יִתְבַּלְבְּלוּ.")],
 tbl=[TBF("לְהִתְעוֹרֵר"),TBF("לְהִצְטָרֵף")],cj=CJF(_V),u=11,id="spf11")

# ===== 78.8 · the future: the נכנס family, more verbs =====
_V=["לְהֵירָשֵׁם","לְהִיפָּרֵד","לְהִיבָּחֵן","לְהִיזָּהֵר","לְהֵירָגַע","לְהִיגָּמֵר","לְהֵיעָלֵם","לְהִיסָּגֵר","לְהִימָּשֵׁךְ","לְהִיבָּדֵק","לְהִיפָּתַח"]
for _v in _V: FV(78.8,_v)
L(78.8,"The future: sign up, calm down, end","אירשם, אירגע, ייגמר","Sign up, say goodbye, take a test, be careful, calm down, end, disappear, close, last, get checked, open: all in the future.",
 [],
 ["Like [[אֶכָּנֵס]]: a double sound after the front: [[אֶבָּחֵן]], [[תִּזָּהֵר]], [[יִגָּמֵר]].",
  "Before ר and ע you hear <b>i</b> and the sound is not doubled: [[תִּירָשֵׁם]], [[יִירָגַע]], [[יִיעָלֵם]].",
  "[[מָתַי זֶה יִגָּמֵר?]] = When will it end?"],
 [("דנה","יוֹסִי, תִּירָשֵׁם לַקּוּרְס הֶחָדָשׁ?","Yossi, will you sign up for the new course?"),("יוסי","כֵּן. אֶבָּחֵן בְּסוֹף הַחֹדֶשׁ.".replace(" בְּסוֹף הַחֹדֶשׁ"," בַּשָּׁבוּעַ הַבָּא"),"Yes. I'll take the test next week."),("דנה","כַּמָּה זְמַן הַמִּבְחָן יִמָּשֵׁךְ?","How long will the test last?"),("יוסי","שְׁתֵּי שָׁעוֹת. אֲבָל אֲנִי לֹא דּוֹאֵג, אֲנִי אֵירָגַע.".replace("אֲנִי אֵירָגַע","אֵירָגַע"),"Two hours. But I'm not worried, I'll calm down."),("דנה","וּמָתַי הַקּוּרְס יִגָּמֵר?","And when will the course end?"),("יוסי","בַּקַּיִץ.".replace("בַּקַּיִץ.","בְּעוֹד שָׁבוּעַ."),"In a week.")],
 [("לְאָן יוֹסִי יִירָשֵׁם?".replace("לְאָן","יוֹסִי יִירָשֵׁם לַקּוּרְס?").replace("יוֹסִי יִירָשֵׁם לַקּוּרְס? יוֹסִי יִירָשֵׁם?","יוֹסִי יִירָשֵׁם לַקּוּרְס?"),"Will Yossi sign up for the course?","כֵּן.","Yes."),
  ("מָתַי הוּא יִבָּחֵן?","When will he take the test?","בַּשָּׁבוּעַ הַבָּא.","Next week."),
  ("כַּמָּה זְמַן הַמִּבְחָן יִמָּשֵׁךְ?","How long will the test last?","שְׁתֵּי שָׁעוֹת.","Two hours."),
  ("תִּזָּהֵר בַּיָּם? // תִּזָּהֲרִי בַּיָּם?","Will you be careful in the sea?","כֵּן, אֶזָּהֵר.","Yes, I'll be careful."),
  ("מָתַי הַחֲנוּת תִּיפָּתַח@she?".replace("תִּיפָּתַח@she","תִּפָּתַח@she"),"When will the shop open?","בְּשָׁעָה תֵּשַׁע.","At nine."),
  ("אֵיפֹה תִּפָּרְדוּ?","Where will you (all) say goodbye?","נִפָּרֵד בַּתַּחֲנָה.","We'll say goodbye at the stop.")],
 [("Will you sign up?","תִּירָשֵׁם?"),("When will it end?","מָתַי זֶה יִגָּמֵר?"),("Will you be careful?","תִּזָּהֵר?")],
 [("I'll calm down.","אֵירָגַע."),("The shop will close at seven.","הַחֲנוּת תִּסָּגֵר@she בְּשֶׁבַע."),("We'll say goodbye at the stop.","נִפָּרֵד בַּתַּחֲנָה."),("The car will get checked tomorrow.","הָאוֹטוֹ יִבָּדֵק מָחָר.")],
 tbl=[TBF("לְהֵירָשֵׁם"),TBF("לְהִיבָּחֵן")],cj=CJF(_V),u=11,id="spf12")
