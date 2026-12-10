# ---------------- More verbs in every family (Dec 2026): present tense, inside the path ----------------
# 24.5 רוצה/גר · 26.5 מדבר · 27.5 לומד · 29.3 מדבר · 29.8 לומד · 31.5 מרגיש · 32.7 מדבר (-e) · 33.5 מתקשר · 34.3 לומד
# 34.7 מרגיש · 35.5 מדבר · 37.3 מרגיש (mo-, me-) · 37.7 מתקשר (mis-, mish-, mits-) · 38.4 נכנס · 39.5 מרגיש · 40.2 מתקשר · 40.7 נכנס
def VP(les,inf,itr,ig,f,t,g1,g3): V(les,inf,itr,ig,f,t,g1,g3)

# ===== 24.5 · the רוצה and גר families =====
VP(24.5,"לִצְפּוֹת","litspot","to watch",["צוֹפֶה","צוֹפָה","צוֹפִים","צוֹפוֹת"],["tsofe","tsofa","tsofim","tsofot"],"watch","watches")
VP(24.5,"לֶאֱפוֹת","le'efot","to bake",["אוֹפֶה","אוֹפָה","אוֹפִים","אוֹפוֹת"],["ofe","ofa","ofim","ofot"],"bake","bakes")
VP(24.5,"לַחֲנוֹת","lachanot","to park",["חוֹנֶה","חוֹנָה","חוֹנִים","חוֹנוֹת"],["chone","chona","chonim","chonot"],"park","parks")
VP(24.5,"לִטְעוֹת","lit'ot","to be wrong, to make a mistake",["טוֹעֶה","טוֹעָה","טוֹעִים","טוֹעוֹת"],["to'e","to'a","to'im","to'ot"],"be wrong","is wrong")
VP(24.5,"לִתְלוֹת","litlot","to hang (up)",["תּוֹלֶה","תּוֹלָה","תּוֹלִים","תּוֹלוֹת"],["tole","tola","tolim","tolot"],"hang","hangs")
VP(24.5,"לָזוּז","lazuz","to move",["זָז","זָזָה","זָזִים","זָזוֹת"],["zaz","zaza","zazim","zazot"],"move","moves")
VP(24.5,"לָעוּף","la'uf","to fly (like a bird)",["עָף","עָפָה","עָפִים","עָפוֹת"],["af","afa","afim","afot"],"fly","flies")
add({"טֵלֶוִיזְיָה":("televizya","TV, a television",24.5),"עוּגָה":("uga","a cake",24.5),"תְּמוּנָה":("tmuna","a picture, a photo",24.5),
"צִיפּוֹר":("tsipor","a bird",24.5),"צִיפּוֹרִים":("tsiporim","birds",24.5,"צִיפּוֹר"),"חַנְיָה":("chanaya","a parking space",24.5),"הַתְּמוּנָה":("hatmuna","the picture",24.5,"תְּמוּנָה")})
L(24.5,"More verbs: the רוצה and גר families","צופה, אופה, חונה","Watch, bake, park, be wrong, hang, move, fly. You already know how they work.",
 ["לִצְפּוֹת","לֶאֱפוֹת","לַחֲנוֹת","לִטְעוֹת","לִתְלוֹת","לָזוּז","לָעוּף","טֵלֶוִיזְיָה","עוּגָה","תְּמוּנָה","צִיפּוֹר","חַנְיָה"],
 ["Five new verbs in the [[רוֹצֶה]] family. The to-form ends in <b>-ot</b>, and the present ends in <b>-e</b> or <b>-a</b>: [[צוֹפֶה]], [[צוֹפָה]], [[צוֹפִים]], [[צוֹפוֹת]].",
  "[[צוֹפֶה בְּ…]] = watch: [[אֲנִי צוֹפֶה בְּסֶרֶט.]] You also hear [[רוֹאֶה סֶרֶט]].",
  "[[אֲנִי טוֹעֶה]] = I'm wrong, I'm making a mistake.",
  "Two new verbs in the [[גָּר]] family, short and easy: [[זָז]], [[זָזָה]]. [[עָף]], [[עָפָה]]."],
 [("דנה","יוֹסִי, מָה אַתָּה עוֹשֶׂה?","Yossi, what are you doing?"),("יוסי","אֲנִי צוֹפֶה בְּסֶרֶט. וְאַתְּ?","I'm watching a movie. And you?"),("דנה","אֲנִי אוֹפָה עוּגָה לְאִמָּא שֶׁלִּי.","I'm baking a cake for my mom."),("יוסי","עוּגָה? אֲנִי בָּא!","Cake? I'm coming!"),("דנה","אֵין חַנְיָה לְיַד הַבַּיִת שֶׁלִּי.","There's no parking near my house."),("יוסי","בְּסֵדֶר, אֲנִי בָּא בָּרֶגֶל.","OK, I'll come on foot.")],
 [("מָה יוֹסִי עוֹשֶׂה?","What is Yossi doing?","הוּא צוֹפֶה בְּסֶרֶט.","He's watching a movie."),
  ("מָה דָּנָה אוֹפָה?","What is Dana baking?","הִיא אוֹפָה עוּגָה.","She's baking a cake."),
  ("אַתָּה צוֹפֶה בְּטֵלֶוִיזְיָה בָּעֶרֶב? // אַתְּ צוֹפָה בְּטֵלֶוִיזְיָה בָּעֶרֶב?","Do you watch TV in the evening?","כֵּן, קְצָת.","Yes, a little."),
  ("אֵיפֹה אַתָּה חוֹנֶה? // אֵיפֹה אַתְּ חוֹנָה?","Where do you park?","אֲנִי חוֹנֶה לְיַד הָעֲבוֹדָה. // אֲנִי חוֹנָה לְיַד הָעֲבוֹדָה.","I park near work."),
  ("מִי טוֹעֶה, אַתָּה אוֹ אֲנִי?","Who's wrong, you or me?","אֲנִי טוֹעֶה. // אֲנִי טוֹעָה.","I'm wrong."),
  ("אֵיפֹה אַתָּה תּוֹלֶה אֶת הַתְּמוּנָה? // אֵיפֹה אַתְּ תּוֹלָה אֶת הַתְּמוּנָה?","Where are you hanging the picture?","בַּחֶדֶר שֶׁלִּי.","In my room."),
  ("לְאָן הַצִּיפּוֹרִים עָפוֹת?","Where are the birds flying?","הֵן עָפוֹת לַיָּם.","They're flying to the sea."),
  ("לָמָּה אַתָּה לֹא זָז? // לָמָּה אַתְּ לֹא זָזָה?","Why aren't you moving?","כִּי אֲנִי קוֹרֵא. // כִּי אֲנִי קוֹרֵאת.","Because I'm reading.")],
 [("Where do you park?","אֵיפֹה אַתָּה חוֹנֶה?"),("What are you baking?","מָה אַתָּה אוֹפֶה?"),("Who's wrong?","מִי טוֹעֶה?")],
 [("I'm watching TV.","אֲנִי צוֹפֶה בְּטֵלֶוִיזְיָה. // אֲנִי צוֹפָה בְּטֵלֶוִיזְיָה."),("She's baking bread.","הִיא אוֹפָה לֶחֶם."),("We park near the house.","אֲנַחְנוּ חוֹנִים לְיַד הַבַּיִת."),("I'm wrong.","אֲנִי טוֹעֶה. // אֲנִי טוֹעָה."),("The birds are flying to the sea.","הַצִּיפּוֹרִים עָפוֹת לַיָּם.")],
 tbl=[("לִצְפּוֹת","צ-פ-ה",["צוֹפֶה","צוֹפָה","צוֹפִים","צוֹפוֹת"])],
 cj=[("לִצְפּוֹת · הִיא","הִיא צוֹפָה"),("לִצְפּוֹת · אֲנַחְנוּ","אֲנַחְנוּ צוֹפִים"),("לֶאֱפוֹת · הוּא","הוּא אוֹפֶה"),("לֶאֱפוֹת · הֵן","הֵן אוֹפוֹת"),("לַחֲנוֹת · אַתָּה","אַתָּה חוֹנֶה"),("לַחֲנוֹת · אַתְּ","אַתְּ חוֹנָה"),("לִטְעוֹת · הֵם","הֵם טוֹעִים"),("לִתְלוֹת · אֲנִי (a woman)","אֲנִי תּוֹלָה"),("לָזוּז · הִיא","הִיא זָזָה"),("לָעוּף · הֵם","הֵם עָפִים")],u=3,id="spv1")

# ===== 26.5 · the מדבר family, more verbs =====
VP(26.5,"לְתַקֵּן","letaken","to fix, to repair",["מְתַקֵּן","מְתַקֶּנֶת","מְתַקְּנִים","מְתַקְּנוֹת"],["metaken","metakenet","metaknim","metaknot"],"fix","fixes")
VP(26.5,"לְסַדֵּר","lesader","to tidy, to arrange",["מְסַדֵּר","מְסַדֶּרֶת","מְסַדְּרִים","מְסַדְּרוֹת"],["mesader","mesaderet","mesadrim","mesadrot"],"tidy","tidies")
VP(26.5,"לְבַשֵּׁל","levashel","to cook",["מְבַשֵּׁל","מְבַשֶּׁלֶת","מְבַשְּׁלִים","מְבַשְּׁלוֹת"],["mevashel","mevashelet","mevashlim","mevashlot"],"cook","cooks")
VP(26.5,"לְנַגֵּן","lenagen","to play (music, an instrument)",["מְנַגֵּן","מְנַגֶּנֶת","מְנַגְּנִים","מְנַגְּנוֹת"],["menagen","menagenet","menagnim","menagnot"],"play","plays")
VP(26.5,"לְצַיֵּר","letsayer","to draw, to paint",["מְצַיֵּר","מְצַיֶּרֶת","מְצַיְּרִים","מְצַיְּרוֹת"],["metsayer","metsayeret","metsayrim","metsayrot"],"draw","draws")
VP(26.5,"לְלַמֵּד","lelamed","to teach",["מְלַמֵּד","מְלַמֶּדֶת","מְלַמְּדִים","מְלַמְּדוֹת"],["melamed","melamedet","melamdim","melamdot"],"teach","teaches")
VP(26.5,"לְתַרְגֵּם","letargem","to translate",["מְתַרְגֵּם","מְתַרְגֶּמֶת","מְתַרְגְּמִים","מְתַרְגְּמוֹת"],["metargem","metargemet","metargemim","metargemot"],"translate","translates")
add({"אוֹכֶל":("ochel","food",26.5),"גִּיטָרָה":("gitara","a guitar",26.5),"בַּגִּיטָרָה":("bagitara","the guitar (מְנַגֵּן בְּ… = play)",26.5,"גִּיטָרָה"),
"לַמִּשְׁפָּחָה@for":("lamishpacha","for the family",26.5,"מִשְׁפָּחָה"),"לְאִמָּא@for":("le'ima","for Mom",24.5,"אִמָּא")})
L(26.5,"The מדבר family, more verbs","מתקן, מבשל, מלמד","Fix, tidy, cook, play, draw, teach, translate.",
 ["לְתַקֵּן","לְסַדֵּר","לְבַשֵּׁל","לְנַגֵּן","לְצַיֵּר","לְלַמֵּד","לְתַרְגֵּם","אוֹכֶל","גִּיטָרָה"],
 ["Seven more verbs in the [[מְדַבֵּר]] family. The same tune: <b>me-</b>, then <b>a … e</b>: [[מְתַקֵּן]], [[מְבַשֵּׁל]], [[מְלַמֵּד]].",
  "A woman's form ends in <b>-et</b>: [[מְתַקֶּנֶת]], [[מְבַשֶּׁלֶת]]. The plural: [[מְתַקְּנִים]], [[מְתַקְּנוֹת]].",
  "[[לוֹמֵד]] = learn. [[מְלַמֵּד]] = teach. The same root, a different family.",
  "[[מְנַגֵּן בְּ…]] = play an instrument: [[הוּא מְנַגֵּן בַּגִּיטָרָה.]]"],
 [("מיכל","דָּוִד, מָה אַתָּה עוֹשֶׂה הַיּוֹם?","David, what are you doing today?"),("דוד","אֲנִי מְסַדֵּר אֶת הַדִּירָה, וְאַחַר כָּךְ אֲנִי מְבַשֵּׁל.","I'm tidying the apartment, and then I'm cooking."),("מיכל","מָה אַתָּה מְבַשֵּׁל?","What are you cooking?"),("דוד","אוֹכֶל טוֹב לַמִּשְׁפָּחָה@for.","Good food for the family."),("מיכל","וְאַחַר כָּךְ?","And after that?"),("דוד","אַחַר כָּךְ אֲנִי מְנַגֵּן בַּגִּיטָרָה.","After that I play the guitar.")],
 [("מָה דָּוִד מְסַדֵּר?","What is David tidying?","הוּא מְסַדֵּר אֶת הַדִּירָה.","He's tidying the apartment."),
  ("מָה דָּוִד מְבַשֵּׁל?","What is David cooking?","הוּא מְבַשֵּׁל אוֹכֶל לַמִּשְׁפָּחָה@for.","He's cooking food for the family."),
  ("אַתָּה מְנַגֵּן? // אַתְּ מְנַגֶּנֶת?","Do you play music?","כֵּן, אֲנִי מְנַגֵּן בַּגִּיטָרָה. // כֵּן, אֲנִי מְנַגֶּנֶת בַּגִּיטָרָה.","Yes, I play the guitar."),
  ("מִי מְבַשֵּׁל בַּבַּיִת שֶׁלְּךָ? // מִי מְבַשֵּׁל בַּבַּיִת שֶׁלָּךְ?","Who cooks in your home?","אַבָּא שֶׁלִּי מְבַשֵּׁל.","My dad cooks."),
  ("מָה הַמּוֹרָה מְלַמֶּדֶת?","What does the teacher teach?","הִיא מְלַמֶּדֶת עִבְרִית.","She teaches Hebrew."),
  ("מָה אַתָּה מְתַרְגֵּם? // מָה אַתְּ מְתַרְגֶּמֶת?","What are you translating?","אֲנִי מְתַרְגֵּם סֵפֶר מֵעִבְרִית לְאַנְגְלִית. // אֲנִי מְתַרְגֶּמֶת סֵפֶר מֵעִבְרִית לְאַנְגְלִית.","I'm translating a book from Hebrew to English."),
  ("מִי מְתַקֵּן אֶת הָאוֹטוֹ?","Who is fixing the car?","אַבָּא שֶׁלִּי.","My dad."),
  ("הַיְּלָדִים מְצַיְּרִים?","Are the children drawing?","כֵּן, הֵם מְצַיְּרִים תְּמוּנָה לְאִמָּא@for.","Yes, they're drawing a picture for Mom.")],
 [("What are you cooking?","מָה אַתָּה מְבַשֵּׁל?"),("Do you play the guitar?","אַתָּה מְנַגֵּן בַּגִּיטָרָה?"),("What do you teach?","מָה אַתָּה מְלַמֵּד?")],
 [("I'm tidying my room.","אֲנִי מְסַדֵּר אֶת הַחֶדֶר שֶׁלִּי. // אֲנִי מְסַדֶּרֶת אֶת הַחֶדֶר שֶׁלִּי."),("She teaches English.","הִיא מְלַמֶּדֶת אַנְגְלִית."),("We're fixing the car.","אֲנַחְנוּ מְתַקְּנִים אֶת הָאוֹטוֹ."),("They're drawing a picture.","הֵם מְצַיְּרִים תְּמוּנָה."),("He translates books.","הוּא מְתַרְגֵּם סְפָרִים.")],
 tbl=[("לְתַקֵּן","ת-ק-ן",["מְתַקֵּן","מְתַקֶּנֶת","מְתַקְּנִים","מְתַקְּנוֹת"])],
 cj=[("לְתַקֵּן · הִיא","הִיא מְתַקֶּנֶת"),("לְסַדֵּר · אֲנַחְנוּ","אֲנַחְנוּ מְסַדְּרִים"),("לְבַשֵּׁל · הוּא","הוּא מְבַשֵּׁל"),("לְבַשֵּׁל · אַתְּ","אַתְּ מְבַשֶּׁלֶת"),("לְנַגֵּן · הֵן","הֵן מְנַגְּנוֹת"),("לְצַיֵּר · הֵם","הֵם מְצַיְּרִים"),("לְלַמֵּד · הִיא","הִיא מְלַמֶּדֶת"),("לְלַמֵּד · אַתָּה","אַתָּה מְלַמֵּד"),("לְתַרְגֵּם · אֲנִי (a woman)","אֲנִי מְתַרְגֶּמֶת"),("לְתַקֵּן · אַתֶּם","אַתֶּם מְתַקְּנִים")],u=4,id="spv2")

# ===== 27.5 · the לומד family, more verbs (1) =====
VP(27.5,"לִשְׁמוֹר","lishmor","to keep, to save (for someone)",["שׁוֹמֵר","שׁוֹמֶרֶת","שׁוֹמְרִים","שׁוֹמְרוֹת"],["shomer","shomeret","shomrim","shomrot"],"keep","keeps")
VP(27.5,"לִבְדּוֹק","livdok","to check",["בּוֹדֵק","בּוֹדֶקֶת","בּוֹדְקִים","בּוֹדְקוֹת"],["bodek","bodeket","bodkim","bodkot"],"check","checks")
VP(27.5,"לִמְכּוֹר","limkor","to sell",["מוֹכֵר","מוֹכֶרֶת","מוֹכְרִים","מוֹכְרוֹת"],["mocher","mocheret","mochrim","mochrot"],"sell","sells")
VP(27.5,"לִסְפּוֹר","lispor","to count",["סוֹפֵר","סוֹפֶרֶת","סוֹפְרִים","סוֹפְרוֹת"],["sofer","soferet","sofrim","sofrot"],"count","counts")
VP(27.5,"לִרְקוֹד","lirkod","to dance",["רוֹקֵד","רוֹקֶדֶת","רוֹקְדִים","רוֹקְדוֹת"],["roked","rokedet","rokdim","rokdot"],"dance","dances")
VP(27.5,"לִשְׁלוֹחַ","lishlo'ach","to send",["שׁוֹלֵחַ","שׁוֹלַחַת","שׁוֹלְחִים","שׁוֹלְחוֹת"],["shole'ach","sholachat","sholchim","sholchot"],"send","sends")
VP(27.5,"לִבְחוֹר","livchor","to choose",["בּוֹחֵר","בּוֹחֶרֶת","בּוֹחֲרִים","בּוֹחֲרוֹת"],["bocher","bocheret","bocharim","bocharot"],"choose","chooses")
add({"הוֹדָעָה":("hoda'a","a message",27.5),"הוֹדָעוֹת":("hoda'ot","messages",27.5,"הוֹדָעָה"),"עוּגוֹת":("ugot","cakes",27.5,"עוּגָה"),"מוֹכְרִים@ppl":("mochrim","they sell, people sell",27.5,"לִמְכּוֹר")})
L(27.5,"The לומד family, more verbs","שומר, בודק, שולח","Keep, check, sell, count, dance, send, choose.",
 ["לִשְׁמוֹר","לִבְדּוֹק","לִמְכּוֹר","לִסְפּוֹר","לִרְקוֹד","לִשְׁלוֹחַ","לִבְחוֹר","הוֹדָעָה"],
 ["Seven more verbs in the [[לוֹמֵד]] family. The present is <b>o … e</b>: [[שׁוֹמֵר]], [[בּוֹדֵק]], [[מוֹכֵר]].",
  "A woman's form ends in <b>-et</b>: [[בּוֹדֶקֶת]], [[רוֹקֶדֶת]]. With ח at the end it's <b>-achat</b>: [[שׁוֹלַחַת]].",
  "[[שׁוֹמֵר לְ…]] = keep, save for someone: [[אֲנִי שׁוֹמֵר לְךָ מָקוֹם.]]",
  "[[מוֹכְרִים@ppl]] with no he or she = they sell, people sell: [[מָה מוֹכְרִים@ppl פֹּה?]]"],
 [("יוסי","דָּנָה, מָה אַתְּ עוֹשָׂה פֹּה?","Dana, what are you doing here?"),("דנה","אֲנִי בּוֹחֶרֶת עוּגָה לְאִמָּא@for.","I'm choosing a cake for Mom."),("יוסי","מוֹכְרִים@ppl פֹּה עוּגוֹת?","Do they sell cakes here?"),("דנה","כֵּן, וְגַם לֶחֶם. אֲנִי בּוֹדֶקֶת מָה יֵשׁ.","Yes, and bread too. I'm checking what there is."),("יוסי","וְאַתְּ שׁוֹמֶרֶת לִי עוּגָה?","And are you saving me some cake?"),("דנה","בֶּטַח!","Sure!")],
 [("מָה דָּנָה בּוֹחֶרֶת?","What is Dana choosing?","הִיא בּוֹחֶרֶת עוּגָה לְאִמָּא@for.","She's choosing a cake for her mom."),
  ("מָה מוֹכְרִים@ppl פֹּה?","What do they sell here?","עוּגוֹת וְלֶחֶם.","Cakes and bread."),
  ("אַתָּה שׁוֹלֵחַ הַרְבֵּה הוֹדָעוֹת? // אַתְּ שׁוֹלַחַת הַרְבֵּה הוֹדָעוֹת?","Do you send a lot of messages?","כֵּן, כָּל יוֹם.","Yes, every day."),
  ("אַתָּה אוֹהֵב לִרְקוֹד? // אַתְּ אוֹהֶבֶת לִרְקוֹד?","Do you like to dance?","כֵּן, אֲנִי רוֹקֵד הַרְבֵּה. // כֵּן, אֲנִי רוֹקֶדֶת הַרְבֵּה.","Yes, I dance a lot."),
  ("מָה אַבָּא בּוֹדֵק?","What is Dad checking?","הוּא בּוֹדֵק אֶת הָאוֹטוֹ.","He's checking the car."),
  ("מָה אַתָּה סוֹפֵר? // מָה אַתְּ סוֹפֶרֶת?","What are you counting?","אֲנִי סוֹפֵר אֶת הַסְּפָרִים. // אֲנִי סוֹפֶרֶת אֶת הַסְּפָרִים.","I'm counting the books."),
  ("מָה הוּא מוֹכֵר?","What does he sell?","הוּא מוֹכֵר סְפָרִים.","He sells books."),
  ("אַתָּה שׁוֹמֵר לִי מָקוֹם? // אַתְּ שׁוֹמֶרֶת לִי מָקוֹם?","Are you saving me a seat?","בֶּטַח!","Sure!")],
 [("What are you choosing?","מָה אַתָּה בּוֹחֵר?"),("Do you like to dance?","אַתָּה אוֹהֵב לִרְקוֹד?"),("What does he sell?","מָה הוּא מוֹכֵר?")],
 [("I'm sending a message to Dana.","אֲנִי שׁוֹלֵחַ הוֹדָעָה לְדָנָה. // אֲנִי שׁוֹלַחַת הוֹדָעָה לְדָנָה."),("We're checking the car.","אֲנַחְנוּ בּוֹדְקִים אֶת הָאוֹטוֹ."),("She's counting the books.","הִיא סוֹפֶרֶת אֶת הַסְּפָרִים."),("They sell bread.","הֵם מוֹכְרִים לֶחֶם."),("I'm saving you a seat.","אֲנִי שׁוֹמֵר לְךָ מָקוֹם. // אֲנִי שׁוֹמֶרֶת לָךְ מָקוֹם.")],
 tbl=[("לִשְׁמוֹר","שׁ-מ-ר",["שׁוֹמֵר","שׁוֹמֶרֶת","שׁוֹמְרִים","שׁוֹמְרוֹת"])],
 cj=[("לִשְׁמוֹר · הִיא","הִיא שׁוֹמֶרֶת"),("לִבְדּוֹק · אֲנַחְנוּ","אֲנַחְנוּ בּוֹדְקִים"),("לִמְכּוֹר · הוּא","הוּא מוֹכֵר"),("לִמְכּוֹר · הֵן","הֵן מוֹכְרוֹת"),("לִסְפּוֹר · אַתָּה","אַתָּה סוֹפֵר"),("לִרְקוֹד · אַתְּ","אַתְּ רוֹקֶדֶת"),("לִשְׁלוֹחַ · הִיא","הִיא שׁוֹלַחַת"),("לִשְׁלוֹחַ · הֵם","הֵם שׁוֹלְחִים"),("לִבְחוֹר · אֲנִי (a woman)","אֲנִי בּוֹחֶרֶת"),("לִבְחוֹר · אַתֶּם","אַתֶּם בּוֹחֲרִים")],u=4,id="spv3")

# ===== 29.3 · the מדבר family, more verbs (2) =====
VP(29.3,"לְטַפֵּל","letapel","to take care of",["מְטַפֵּל","מְטַפֶּלֶת","מְטַפְּלִים","מְטַפְּלוֹת"],["metapel","metapelet","metaplim","metaplot"],"take care of","takes care of")
VP(29.3,"לְחַבֵּק","lechabek","to hug",["מְחַבֵּק","מְחַבֶּקֶת","מְחַבְּקִים","מְחַבְּקוֹת"],["mechabek","mechabeket","mechabkim","mechabkot"],"hug","hugs")
VP(29.3,"לְגַדֵּל","legadel","to grow, to raise",["מְגַדֵּל","מְגַדֶּלֶת","מְגַדְּלִים","מְגַדְּלוֹת"],["megadel","megadelet","megadlim","megadlot"],"grow, raise","grows")
VP(29.3,"לְחַשֵּׁב","lechashev","to calculate, to work out",["מְחַשֵּׁב","מְחַשֶּׁבֶת","מְחַשְּׁבִים","מְחַשְּׁבוֹת"],["mechashev","mechashevet","mechashvim","mechashvot"],"calculate","calculates")
VP(29.3,"לְתַכְנֵן","letachnen","to plan",["מְתַכְנֵן","מְתַכְנֶנֶת","מְתַכְנְנִים","מְתַכְנְנוֹת"],["metachnen","metachnenet","metachnenim","metachnenot"],"plan","plans")
VP(29.3,"לְאַרְגֵּן","le'argen","to organize",["מְאַרְגֵּן","מְאַרְגֶּנֶת","מְאַרְגְּנִים","מְאַרְגְּנוֹת"],["me'argen","me'argenet","me'argenim","me'argenot"],"organize","organizes")
VP(29.3,"לְתַרְגֵּל","letargel","to practice",["מְתַרְגֵּל","מְתַרְגֶּלֶת","מְתַרְגְּלִים","מְתַרְגְּלוֹת"],["metargel","metargelet","metarglim","metarglot"],"practice","practices")
add({"כֶּלֶב":("kelev","a dog",29.3),"בַּכֶּלֶב":("bakelev","the dog (מְטַפֵּל בְּ… = take care of)",29.3,"כֶּלֶב"),"כְּלָבִים":("klavim","dogs",29.3,"כֶּלֶב"),"חָתוּל":("chatul","a cat",29.3),
"טִיּוּל":("tiyul","a trip",29.3),"הַטִּיּוּל":("hatiyul","the trip",29.3,"טִיּוּל"),"צְמָחִים":("tsmachim","plants",29.3),"בַּיְּלָדִים@care":("bayeladim","the children (מְטַפֵּל בְּ… = take care of)",29.3,"יְלָדִים")})
L(29.3,"The מדבר family: plan, practice, take care","מתכנן, מתרגל, מטפל","Take care of, hug, grow, work out, plan, organize, practice.",
 ["לְטַפֵּל","לְחַבֵּק","לְגַדֵּל","לְחַשֵּׁב","לְתַכְנֵן","לְאַרְגֵּן","לְתַרְגֵּל","כֶּלֶב","חָתוּל","טִיּוּל","צְמָחִים"],
 ["Seven more verbs in the [[מְדַבֵּר]] family: [[מְטַפֵּל]], [[מְתַכְנֵן]], [[מְתַרְגֵּל]].",
  "[[מְתַכְנֵן]] and [[מְאַרְגֵּן]] have four root letters, but the tune is the same: me-tach-<b>nen</b>, me-ar-<b>gen</b>.",
  "[[מְטַפֵּל בְּ…]] = take care of: [[הִיא מְטַפֶּלֶת בַּכֶּלֶב.]]",
  "[[מְגַדֵּל]] = grow or raise plants, animals, children."],
 [("מיכל","יוֹסִי, אַתָּה יָכוֹל לַעֲזוֹר לִי?","Yossi, can you help me?"),("יוסי","בְּשִׂמְחָה. מָה אַתְּ צְרִיכָה?","Gladly. What do you need?"),("מיכל","אֲנִי מְתַכְנֶנֶת טִיּוּל לַמִּשְׁפָּחָה@for.","I'm planning a trip for the family."),("יוסי","יָפֶה! לְאָן?","Nice! Where to?"),("מיכל","לְאֵילַת. אֲבָל מִי מְטַפֵּל בַּכֶּלֶב?","To Eilat. But who takes care of the dog?"),("יוסי","אֲנִי! אֲנִי אוֹהֵב כְּלָבִים.","Me! I love dogs.")],
 [("מָה מִיכַל מְתַכְנֶנֶת?","What is Michal planning?","הִיא מְתַכְנֶנֶת טִיּוּל לְאֵילַת.","She's planning a trip to Eilat."),
  ("מִי מְטַפֵּל בַּכֶּלֶב?","Who takes care of the dog?","יוֹסִי.","Yossi."),
  ("אַתָּה מְגַדֵּל צְמָחִים בַּבַּיִת? // אַתְּ מְגַדֶּלֶת צְמָחִים בַּבַּיִת?","Do you grow plants at home?","כֵּן, יֵשׁ לִי הַרְבֵּה צְמָחִים.","Yes, I have a lot of plants."),
  ("אַתָּה מְגַדֵּל כֶּלֶב? // אַתְּ מְגַדֶּלֶת כֶּלֶב?","Do you have a dog?","לֹא, אֲנִי מְגַדֵּל חָתוּל. // לֹא, אֲנִי מְגַדֶּלֶת חָתוּל.","No, I have a cat."),
  ("מִי מְאַרְגֵּן אֶת הַטִּיּוּל?","Who's organizing the trip?","אֲנַחְנוּ, בְּיַחַד.","We are, together."),
  ("אַתָּה מְתַרְגֵּל עִבְרִית כָּל יוֹם? // אַתְּ מְתַרְגֶּלֶת עִבְרִית כָּל יוֹם?","Do you practice Hebrew every day?","כֵּן, בַּבֹּקֶר.","Yes, in the morning."),
  ("מָה אַתָּה מְחַשֵּׁב? // מָה אַתְּ מְחַשֶּׁבֶת?","What are you working out?","כַּמָּה הַטִּיּוּל עוֹלֶה.","How much the trip costs."),
  ("מִי מְחַבֵּק אֶת אִמָּא?","Who's hugging Mom?","כָּל הַיְּלָדִים!","All the children!")],
 [("What are you planning?","מָה אַתָּה מְתַכְנֵן?"),("Who takes care of the dog?","מִי מְטַפֵּל בַּכֶּלֶב?"),("Do you practice Hebrew every day?","אַתָּה מְתַרְגֵּל עִבְרִית כָּל יוֹם?")],
 [("I'm planning a trip.","אֲנִי מְתַכְנֵן טִיּוּל. // אֲנִי מְתַכְנֶנֶת טִיּוּל."),("She grows plants.","הִיא מְגַדֶּלֶת צְמָחִים."),("We practice together.","אֲנַחְנוּ מְתַרְגְּלִים בְּיַחַד."),("He takes care of the children.","הוּא מְטַפֵּל בַּיְּלָדִים@care."),("They're organizing everything.","הֵם מְאַרְגְּנִים אֶת הַכֹּל.")],
 tbl=[("לְתַכְנֵן","ת-כ-נ-ן",["מְתַכְנֵן","מְתַכְנֶנֶת","מְתַכְנְנִים","מְתַכְנְנוֹת"])],
 cj=[("לְטַפֵּל · הִיא","הִיא מְטַפֶּלֶת"),("לְחַבֵּק · אֲנַחְנוּ","אֲנַחְנוּ מְחַבְּקִים"),("לְגַדֵּל · הוּא","הוּא מְגַדֵּל"),("לְגַדֵּל · הֵן","הֵן מְגַדְּלוֹת"),("לְחַשֵּׁב · אַתָּה","אַתָּה מְחַשֵּׁב"),("לְתַכְנֵן · אַתְּ","אַתְּ מְתַכְנֶנֶת"),("לְאַרְגֵּן · הֵם","הֵם מְאַרְגְּנִים"),("לְתַרְגֵּל · אֲנִי (a woman)","אֲנִי מְתַרְגֶּלֶת"),("לְתַרְגֵּל · אַתֶּם","אַתֶּם מְתַרְגְּלִים"),("לְטַפֵּל · הוּא","הוּא מְטַפֵּל")],u=4,id="spv4")

# ===== 29.8 · the לומד family, more verbs (2) =====
VP(29.8,"לִצְחוֹק","litschok","to laugh",["צוֹחֵק","צוֹחֶקֶת","צוֹחֲקִים","צוֹחֲקוֹת"],["tsochek","tsocheket","tsochakim","tsochakot"],"laugh","laughs")
VP(29.8,"לִטְעוֹם","lit'om","to taste",["טוֹעֵם","טוֹעֶמֶת","טוֹעֲמִים","טוֹעֲמוֹת"],["to'em","to'emet","to'amim","to'amot"],"taste","tastes")
VP(29.8,"לַחְתּוֹךְ","lachtoch","to cut",["חוֹתֵךְ","חוֹתֶכֶת","חוֹתְכִים","חוֹתְכוֹת"],["chotech","chotechet","chotchim","chotchot"],"cut","cuts")
VP(29.8,"לִשְׂכּוֹר","liskor","to rent",["שׂוֹכֵר","שׂוֹכֶרֶת","שׂוֹכְרִים","שׂוֹכְרוֹת"],["socher","socheret","sochrim","sochrot"],"rent","rents")
VP(29.8,"לַחְסוֹךְ","lachsoch","to save (money)",["חוֹסֵךְ","חוֹסֶכֶת","חוֹסְכִים","חוֹסְכוֹת"],["chosech","chosechet","choschim","choschot"],"save","saves")
VP(29.8,"לַעֲזוֹב","la'azov","to leave (a place, a job)",["עוֹזֵב","עוֹזֶבֶת","עוֹזְבִים","עוֹזְבוֹת"],["ozev","ozevet","ozvim","ozvot"],"leave","leaves")
VP(29.8,"לַעֲצוֹר","la'atsor","to stop",["עוֹצֵר","עוֹצֶרֶת","עוֹצְרִים","עוֹצְרוֹת"],["otser","otseret","otsrim","otsrot"],"stop","stops")
add({"בְּדִיחָה":("bdicha","a joke",29.8),"מִטְבָּח":("mitbach","a kitchen",29.8),"בַּמִּטְבָּח":("bamitbach","in the kitchen",29.8,"מִטְבָּח"),"יְרָקוֹת":("yerakot","vegetables",29.8),
"כֶּסֶף":("kesef","money",29.8),"לַסָּלָט@for":("lasalat","for the salad",29.8,"סָלָט")})
L(29.8,"The לומד family: laugh, taste, cut","צוחק, טועם, חותך","Laugh, taste, cut, rent, save, leave, stop.",
 ["לִצְחוֹק","לִטְעוֹם","לַחְתּוֹךְ","לִשְׂכּוֹר","לַחְסוֹךְ","לַעֲזוֹב","לַעֲצוֹר","בְּדִיחָה","מִטְבָּח","יְרָקוֹת","כֶּסֶף"],
 ["Seven more verbs in the [[לוֹמֵד]] family: [[צוֹחֵק]], [[חוֹתֵךְ]], [[עוֹצֵר]].",
  "After ח and ע the plural has an <b>a</b>: [[צוֹחֲקִים]], [[טוֹעֲמִים]].",
  "[[עוֹזֵב]] = leave a place or a job: [[הוּא עוֹזֵב אֶת תֵּל אָבִיב.]]",
  "[[שׂוֹכֵר]] = rent: [[אֲנִי שׂוֹכֵר דִּירָה.]] [[חוֹסֵךְ]] = save money."],
 [("דנה","יוֹסִי, לָמָּה אַתָּה צוֹחֵק?","Yossi, why are you laughing?"),("יוסי","אַבָּא מְסַפֵּר בְּדִיחָה.","Dad is telling a joke."),("דנה","וּמָה אַתָּה עוֹשֶׂה בַּמִּטְבָּח?","And what are you doing in the kitchen?"),("יוסי","אֲנִי חוֹתֵךְ יְרָקוֹת לַסָּלָט@for.","I'm cutting vegetables for the salad."),("דנה","אֶפְשָׁר לִטְעוֹם?","Can I taste?"),("יוסי","בֶּטַח, בְּשִׂמְחָה.","Sure, gladly.")],
 [("לָמָּה יוֹסִי צוֹחֵק?","Why is Yossi laughing?","כִּי אַבָּא שֶׁלּוֹ מְסַפֵּר בְּדִיחָה.","Because his dad is telling a joke."),
  ("מָה יוֹסִי חוֹתֵךְ?","What is Yossi cutting?","הוּא חוֹתֵךְ יְרָקוֹת לַסָּלָט@for.","He's cutting vegetables for the salad."),
  ("אַתָּה שׂוֹכֵר דִּירָה? // אַתְּ שׂוֹכֶרֶת דִּירָה?","Do you rent an apartment?","כֵּן, אֲנִי שׂוֹכֵר דִּירָה קְטַנָּה. // כֵּן, אֲנִי שׂוֹכֶרֶת דִּירָה קְטַנָּה.","Yes, I rent a small apartment."),
  ("אַתָּה חוֹסֵךְ כֶּסֶף? // אַתְּ חוֹסֶכֶת כֶּסֶף?","Do you save money?","כֵּן, קְצָת.","Yes, a little."),
  ("לָמָּה הוּא עוֹזֵב אֶת תֵּל אָבִיב?","Why is he leaving Tel Aviv?","כִּי הוּא מְחַפֵּשׂ מָקוֹם קָטָן.","Because he's looking for a small place."),
  ("אֵיפֹה הָאוֹטוֹבּוּס עוֹצֵר?","Where does the bus stop?","לְיַד הַפַּארְק.","Near the park."),
  ("אֶפְשָׁר לִטְעוֹם?","Can I taste?","בֶּטַח, בְּבַקָּשָׁה.","Sure, go ahead."),
  ("מָה אַתָּה בּוֹחֵר, עוּגָה אוֹ סָלָט? // מָה אַתְּ בּוֹחֶרֶת, עוּגָה אוֹ סָלָט?","What do you choose, cake or salad?","אֲנִי בּוֹחֵר עוּגָה! // אֲנִי בּוֹחֶרֶת עוּגָה!","I choose cake!")],
 [("Why are you laughing?","לָמָּה אַתָּה צוֹחֵק?"),("Can I taste?","אֶפְשָׁר לִטְעוֹם?"),("Where does the bus stop?","אֵיפֹה הָאוֹטוֹבּוּס עוֹצֵר?")],
 [("I'm cutting vegetables.","אֲנִי חוֹתֵךְ יְרָקוֹת. // אֲנִי חוֹתֶכֶת יְרָקוֹת."),("We rent an apartment in Haifa.","אֲנַחְנוּ שׂוֹכְרִים דִּירָה בְּחֵיפָה."),("She saves money.","הִיא חוֹסֶכֶת כֶּסֶף."),("The children are laughing.","הַיְּלָדִים צוֹחֲקִים."),("He's leaving Tel Aviv.","הוּא עוֹזֵב אֶת תֵּל אָבִיב.")],
 tbl=[("לִצְחוֹק","צ-ח-ק",["צוֹחֵק","צוֹחֶקֶת","צוֹחֲקִים","צוֹחֲקוֹת"])],
 cj=[("לִצְחוֹק · הִיא","הִיא צוֹחֶקֶת"),("לִצְחוֹק · הֵם","הֵם צוֹחֲקִים"),("לִטְעוֹם · אַתָּה","אַתָּה טוֹעֵם"),("לַחְתּוֹךְ · אַתְּ","אַתְּ חוֹתֶכֶת"),("לִשְׂכּוֹר · אֲנַחְנוּ","אֲנַחְנוּ שׂוֹכְרִים"),("לַחְסוֹךְ · הוּא","הוּא חוֹסֵךְ"),("לַעֲזוֹב · הִיא","הִיא עוֹזֶבֶת"),("לַעֲצוֹר · הֵן","הֵן עוֹצְרוֹת"),("לִטְעוֹם · אֲנִי (a woman)","אֲנִי טוֹעֶמֶת"),("לַעֲזוֹב · אַתֶּם","אַתֶּם עוֹזְבִים")],u=4,id="spv5")

# ===== 31.5 · the מרגיש family, more verbs (1) =====
VP(31.5,"לְהַקְשִׁיב","lehakshiv","to listen",["מַקְשִׁיב","מַקְשִׁיבָה","מַקְשִׁיבִים","מַקְשִׁיבוֹת"],["makshiv","makshiva","makshivim","makshivot"],"listen","listens")
VP(31.5,"לְהַדְלִיק","lehadlik","to turn on (a light)",["מַדְלִיק","מַדְלִיקָה","מַדְלִיקִים","מַדְלִיקוֹת"],["madlik","madlika","madlikim","madlikot"],"turn on","turns on")
VP(31.5,"לְהַסְכִּים","lehaskim","to agree",["מַסְכִּים","מַסְכִּימָה","מַסְכִּימִים","מַסְכִּימוֹת"],["maskim","maskima","maskimim","maskimot"],"agree","agrees")
VP(31.5,"לְהַצְלִיחַ","lehatsli'ach","to succeed, to manage to",["מַצְלִיחַ","מַצְלִיחָה","מַצְלִיחִים","מַצְלִיחוֹת"],["matsli'ach","matslicha","matslichim","matslichot"],"succeed","succeeds")
VP(31.5,"לְהַחְלִיף","lehachlif","to change, to replace",["מַחְלִיף","מַחְלִיפָה","מַחְלִיפִים","מַחְלִיפוֹת"],["machlif","machlifa","machlifim","machlifot"],"change, replace","changes")
VP(31.5,"לְהַחְזִיק","lehachzik","to hold",["מַחְזִיק","מַחְזִיקָה","מַחְזִיקִים","מַחְזִיקוֹת"],["machzik","machzika","machzikim","machzikot"],"hold","holds")
VP(31.5,"לְהַזְכִּיר","lehazkir","to remind",["מַזְכִּיר","מַזְכִּירָה","מַזְכִּירִים","מַזְכִּירוֹת"],["mazkir","mazkira","mazkirim","mazkirot"],"remind","reminds")
add({"אוֹר":("or","a light",31.5),"מַזְגָן":("mazgan","an air conditioner",31.5)})
L(31.5,"The מרגיש family, more verbs","מקשיב, מסכים, מצליח","Listen, turn on, agree, succeed, replace, hold, remind.",
 ["לְהַקְשִׁיב","לְהַדְלִיק","לְהַסְכִּים","לְהַצְלִיחַ","לְהַחְלִיף","לְהַחְזִיק","לְהַזְכִּיר","אוֹר","מַזְגָן"],
 ["Seven more verbs in the [[מַרְגִּישׁ]] family. The present starts with <b>ma-</b> and has an <b>i</b>: [[מַקְשִׁיב]], [[מַסְכִּים]], [[מַצְלִיחַ]].",
  "A woman's form ends in <b>-a</b>: [[מַקְשִׁיבָה]], [[מַצְלִיחָה]].",
  "[[מַקְשִׁיב לְ…]] = listen to: [[אֲנִי מַקְשִׁיב לְמוּסִיקָה.]]",
  "[[מַצְלִיחַ]] = succeed, manage to: [[הוּא מַצְלִיחַ לִלְמוֹד וְלַעֲבוֹד.]] [[מַזְכִּיר לְ…]] = remind."],
 [("דנה","יוֹסִי, אַתָּה מַקְשִׁיב לִי?","Yossi, are you listening to me?"),("יוסי","כֵּן, אֲנִי מַקְשִׁיב. סְלִיחָה.","Yes, I'm listening. Sorry."),("דנה","אַתָּה יָכוֹל לְהַדְלִיק אֶת הָאוֹר?","Can you turn on the light?"),("יוסי","בֶּטַח. וְגַם אֶת הַמַּזְגָן?","Sure. And the air conditioner too?"),("דנה","לֹא, תּוֹדָה. רַק אֶת הָאוֹר.","No, thanks. Just the light."),("יוסי","אַתְּ מַזְכִּירָה לִי אֶת אִמָּא שֶׁלִּי!","You remind me of my mom!")],
 [("לְמִי יוֹסִי מַקְשִׁיב?","Who is Yossi listening to?","הוּא מַקְשִׁיב לְדָנָה.","He's listening to Dana."),
  ("מָה יוֹסִי מַדְלִיק?","What is Yossi turning on?","אֶת הָאוֹר.","The light."),
  ("אַתָּה מַקְשִׁיב לְמוּסִיקָה בָּעֶרֶב? // אַתְּ מַקְשִׁיבָה לְמוּסִיקָה בָּעֶרֶב?","Do you listen to music in the evening?","כֵּן, הַרְבֵּה.","Yes, a lot."),
  ("אַתָּה מַסְכִּים? // אַתְּ מַסְכִּימָה?","Do you agree?","כֵּן, אֲנִי מַסְכִּים. // כֵּן, אֲנִי מַסְכִּימָה.","Yes, I agree."),
  ("אֵיךְ הוּא מַצְלִיחַ לִלְמוֹד וְלַעֲבוֹד?","How does he manage to study and work?","הוּא מְתַכְנֵן הַכֹּל!","He plans everything!"),
  ("מָה אַתָּה מַחְלִיף? // מָה אַתְּ מַחְלִיפָה?","What are you changing?","אֲנִי מַחְלִיף עֲבוֹדָה. // אֲנִי מַחְלִיפָה עֲבוֹדָה.","I'm changing jobs."),
  ("מִי מַחְזִיק אֶת הַכֶּלֶב?","Who's holding the dog?","הַיְּלָדִים.","The children."),
  ("אַתָּה מַזְכִּיר לִי מָחָר? // אַתְּ מַזְכִּירָה לִי מָחָר?","Will you remind me tomorrow?","בֶּטַח, אֲנִי שׁוֹלֵחַ לְךָ הוֹדָעָה. // בֶּטַח, אֲנִי שׁוֹלַחַת לְךָ הוֹדָעָה.","Sure, I'll send you a message.")],
 [("Are you listening to me?","אַתָּה מַקְשִׁיב לִי?"),("Do you agree?","אַתָּה מַסְכִּים?"),("Can you turn on the light?","אַתָּה יָכוֹל לְהַדְלִיק אֶת הָאוֹר?")],
 [("I'm listening.","אֲנִי מַקְשִׁיב. // אֲנִי מַקְשִׁיבָה."),("She's changing jobs.","הִיא מַחְלִיפָה עֲבוֹדָה."),("We agree.","אֲנַחְנוּ מַסְכִּימִים."),("He's turning on the light.","הוּא מַדְלִיק אֶת הָאוֹר."),("You remind me of my mom.","אַתָּה מַזְכִּיר לִי אֶת אִמָּא שֶׁלִּי. // אַתְּ מַזְכִּירָה לִי אֶת אִמָּא שֶׁלִּי.")],
 tbl=[("לְהַקְשִׁיב","ק-שׁ-ב",["מַקְשִׁיב","מַקְשִׁיבָה","מַקְשִׁיבִים","מַקְשִׁיבוֹת"])],
 cj=[("לְהַקְשִׁיב · הִיא","הִיא מַקְשִׁיבָה"),("לְהַקְשִׁיב · אֲנַחְנוּ","אֲנַחְנוּ מַקְשִׁיבִים"),("לְהַדְלִיק · הוּא","הוּא מַדְלִיק"),("לְהַסְכִּים · הֵן","הֵן מַסְכִּימוֹת"),("לְהַצְלִיחַ · אַתָּה","אַתָּה מַצְלִיחַ"),("לְהַצְלִיחַ · אַתְּ","אַתְּ מַצְלִיחָה"),("לְהַחְלִיף · הֵם","הֵם מַחְלִיפִים"),("לְהַחְזִיק · אֲנִי (a woman)","אֲנִי מַחְזִיקָה"),("לְהַזְכִּיר · הִיא","הִיא מַזְכִּירָה"),("לְהַזְכִּיר · אַתֶּם","אַתֶּם מַזְכִּירִים")],u=5,id="spv6")

# ===== 32.7 · the מדבר family: verbs that end in -e =====
VP(32.7,"לְבַלּוֹת","lebalot","to spend time, to have a good time",["מְבַלֶּה","מְבַלָּה","מְבַלִּים","מְבַלּוֹת"],["mevale","mevala","mevalim","mevalot"],"spend time","spends time")
VP(32.7,"לְנַקּוֹת","lenakot","to clean",["מְנַקֶּה","מְנַקָּה","מְנַקִּים","מְנַקּוֹת"],["menake","menaka","menakim","menakot"],"clean","cleans")
VP(32.7,"לְשַׁנּוֹת","leshanot","to change (something)",["מְשַׁנֶּה","מְשַׁנָּה","מְשַׁנִּים","מְשַׁנּוֹת"],["meshane","meshana","meshanim","meshanot"],"change","changes")
VP(32.7,"לְגַלּוֹת","legalot","to discover, to find out",["מְגַלֶּה","מְגַלָּה","מְגַלִּים","מְגַלּוֹת"],["megale","megala","megalim","megalot"],"discover","discovers")
VP(32.7,"לְכַבּוֹת","lechabot","to turn off",["מְכַבֶּה","מְכַבָּה","מְכַבִּים","מְכַבּוֹת"],["mechabe","mechaba","mechabim","mechabot"],"turn off","turns off")
VP(32.7,"לְכַסּוֹת","lechasot","to cover",["מְכַסֶּה","מְכַסָּה","מְכַסִּים","מְכַסּוֹת"],["mechase","mechasa","mechasim","mechasot"],"cover","covers")
add({"בַּלַּיְלָה@at":("balaila","at night",32.7,"לַיְלָה")})
L(32.7,"The מדבר family: verbs that end in -e","מבלה, מנקה, משנה","Spend time, clean, change, discover, turn off, cover.",
 ["לְבַלּוֹת","לְנַקּוֹת","לְשַׁנּוֹת","לְגַלּוֹת","לְכַבּוֹת","לְכַסּוֹת"],
 ["Some verbs in the [[מְדַבֵּר]] family end in <b>-ot</b>: [[לְבַלּוֹת]], [[לְנַקּוֹת]].",
  "Their present ends like [[רוֹצֶה]], with <b>-e</b>, <b>-a</b>, <b>-im</b>, <b>-ot</b>: [[מְנַקֶּה]], [[מְנַקָּה]], [[מְנַקִּים]], [[מְנַקּוֹת]].",
  "[[מְבַלֶּה]] = spend time, go out and have fun: [[אֲנַחְנוּ מְבַלִּים בַּיָּם.]]",
  "[[מְשַׁנֶּה]] = change something. [[מַחְלִיף]] = replace it with another one."],
 [("דוד","אֵיפֹה אַתֶּם מְבַלִּים בְּסוֹף שָׁבוּעַ?","Where do you spend the weekend?"),("מיכל","בַּיָּם אוֹ בַּפַּארְק.","At the sea or in the park."),("דוד","וּמָה אַתְּ עוֹשָׂה הַיּוֹם?","And what are you doing today?"),("מיכל","הַיּוֹם אֲנִי מְנַקָּה אֶת הַדִּירָה.","Today I'm cleaning the apartment."),("דוד","כָּל הַיּוֹם?","All day?"),("מיכל","לֹא, רַק בַּבֹּקֶר. אַחַר כָּךְ אֲנִי מְבַלָּה עִם חֲבֵרִים.","No, only in the morning. Then I'm going out with friends.")],
 [("אֵיפֹה מִיכַל מְבַלָּה בְּסוֹף שָׁבוּעַ?","Where does Michal spend the weekend?","בַּיָּם אוֹ בַּפַּארְק.","At the sea or in the park."),
  ("מָה מִיכַל מְנַקָּה הַיּוֹם?","What is Michal cleaning today?","הִיא מְנַקָּה אֶת הַדִּירָה.","She's cleaning the apartment."),
  ("אֵיפֹה אַתָּה אוֹהֵב לְבַלּוֹת? // אֵיפֹה אַתְּ אוֹהֶבֶת לְבַלּוֹת?","Where do you like to go out?","בַּיָּם.","At the sea."),
  ("מִי מְכַבֶּה אֶת הָאוֹר בַּלַּיְלָה@at?","Who turns off the light at night?","אֲנִי.","Me."),
  ("אַתָּה מְשַׁנֶּה מַשֶּׁהוּ בַּדִּירָה? // אַתְּ מְשַׁנָּה מַשֶּׁהוּ בַּדִּירָה?","Are you changing something in the apartment?","כֵּן, אֲנִי מַחְלִיף אֶת הַמַּזְגָן. // כֵּן, אֲנִי מַחְלִיפָה אֶת הַמַּזְגָן.","Yes, I'm replacing the air conditioner."),
  ("מָה הַיְּלָדִים מְגַלִּים בַּפַּארְק?","What do the children discover in the park?","צִיפּוֹרִים!","Birds!"),
  ("לָמָּה אַתָּה מְכַסֶּה אֶת הָאוֹכֶל? // לָמָּה אַתְּ מְכַסָּה אֶת הָאוֹכֶל?","Why are you covering the food?","כִּי הַכֶּלֶב רָעֵב!","Because the dog is hungry!"),
  ("עִם מִי אַתָּה מְבַלֶּה בְּשַׁבָּת? // עִם מִי אַתְּ מְבַלָּה בְּשַׁבָּת?","Who do you spend Saturday with?","עִם הַמִּשְׁפָּחָה.","With the family.")],
 [("Where do you like to go out?","אֵיפֹה אַתָּה אוֹהֵב לְבַלּוֹת?"),("Who turns off the light?","מִי מְכַבֶּה אֶת הָאוֹר?"),("What are you cleaning?","מָה אַתָּה מְנַקֶּה?")],
 [("I'm cleaning the apartment.","אֲנִי מְנַקֶּה אֶת הַדִּירָה. // אֲנִי מְנַקָּה אֶת הַדִּירָה."),("We spend time at the sea.","אֲנַחְנוּ מְבַלִּים בַּיָּם."),("She's turning off the light.","הִיא מְכַבָּה אֶת הָאוֹר."),("They're changing everything.","הֵם מְשַׁנִּים אֶת הַכֹּל."),("He's covering the food.","הוּא מְכַסֶּה אֶת הָאוֹכֶל.")],
 tbl=[("לְנַקּוֹת","נ-ק-ה",["מְנַקֶּה","מְנַקָּה","מְנַקִּים","מְנַקּוֹת"])],
 cj=[("לְבַלּוֹת · הִיא","הִיא מְבַלָּה"),("לְבַלּוֹת · אֲנַחְנוּ","אֲנַחְנוּ מְבַלִּים"),("לְנַקּוֹת · הוּא","הוּא מְנַקֶּה"),("לְנַקּוֹת · הֵן","הֵן מְנַקּוֹת"),("לְשַׁנּוֹת · אַתָּה","אַתָּה מְשַׁנֶּה"),("לְשַׁנּוֹת · אַתְּ","אַתְּ מְשַׁנָּה"),("לְגַלּוֹת · הֵם","הֵם מְגַלִּים"),("לְכַבּוֹת · אֲנִי (a woman)","אֲנִי מְכַבָּה"),("לְכַסּוֹת · הִיא","הִיא מְכַסָּה"),("לְכַבּוֹת · אַתֶּם","אַתֶּם מְכַבִּים")],u=5,id="spv7")

# ===== 33.5 · the מתקשר family, more verbs (1) =====
VP(33.5,"לְהִתְקַדֵּם","lehitkadem","to make progress, to move forward",["מִתְקַדֵּם","מִתְקַדֶּמֶת","מִתְקַדְּמִים","מִתְקַדְּמוֹת"],["mitkadem","mitkademet","mitkadmim","mitkadmot"],"make progress","makes progress")
VP(33.5,"לְהִתְקָרֵב","lehitkarev","to come closer",["מִתְקָרֵב","מִתְקָרֶבֶת","מִתְקָרְבִים","מִתְקָרְבוֹת"],["mitkarev","mitkarevet","mitkarvim","mitkarvot"],"come closer","comes closer")
VP(33.5,"לְהִתְרַחֵק","lehitrachek","to move away",["מִתְרַחֵק","מִתְרַחֶקֶת","מִתְרַחֲקִים","מִתְרַחֲקוֹת"],["mitrachek","mitracheket","mitrachakim","mitrachakot"],"move away","moves away")
VP(33.5,"לְהִתְנַהֵג","lehitnaheg","to behave",["מִתְנַהֵג","מִתְנַהֶגֶת","מִתְנַהֲגִים","מִתְנַהֲגוֹת"],["mitnaheg","mitnaheget","mitnahagim","mitnahagot"],"behave","behaves")
VP(33.5,"לְהִתְרַכֵּז","lehitrakez","to concentrate",["מִתְרַכֵּז","מִתְרַכֶּזֶת","מִתְרַכְּזִים","מִתְרַכְּזוֹת"],["mitrakez","mitrakezet","mitrakzim","mitrakzot"],"concentrate","concentrates")
VP(33.5,"לְהִתְנַצֵּל","lehitnatsel","to apologize",["מִתְנַצֵּל","מִתְנַצֶּלֶת","מִתְנַצְּלִים","מִתְנַצְּלוֹת"],["mitnatsel","mitnatselet","mitnatslim","mitnatslot"],"apologize","apologizes")
VP(33.5,"לְהִתְרַגֵּל","lehitragel","to get used to",["מִתְרַגֵּל","מִתְרַגֶּלֶת","מִתְרַגְּלִים","מִתְרַגְּלוֹת"],["mitragel","mitragelet","mitraglim","mitraglot"],"get used to","gets used to")
L(33.5,"The מתקשר family, more verbs","מתקדם, מתנצל, מתרגל","Make progress, come closer, move away, behave, concentrate, apologize, get used to.",
 ["לְהִתְקַדֵּם","לְהִתְקָרֵב","לְהִתְרַחֵק","לְהִתְנַהֵג","לְהִתְרַכֵּז","לְהִתְנַצֵּל","לְהִתְרַגֵּל"],
 ["Seven more verbs in the [[מִתְקַשֵּׁר]] family. The present starts with <b>mit-</b>: [[מִתְקַדֵּם]], [[מִתְנַצֵּל]], [[מִתְרַגֵּל]].",
  "A woman's form ends in <b>-et</b>: [[מִתְקַדֶּמֶת]], [[מִתְנַצֶּלֶת]].",
  "These verbs are often about yourself: [[מִתְקָרֵב]] = come closer, [[מִתְרַחֵק]] = move away.",
  "[[מִתְרַגֵּל לְ…]] = get used to. [[מְתַרְגֵּל]] = practice. Listen: mi<b>t</b>-ra-gel, me-tar-gel."],
 [("דוד","אֵיךְ הָעִבְרִית שֶׁלָּךְ, דָּנָה?","How's your Hebrew, Dana?"),("דנה","אֲנִי מִתְקַדֶּמֶת! אֲנִי מְתַרְגֶּלֶת כָּל יוֹם.","I'm making progress! I practice every day."),("דוד","יָפֶה מְאוֹד. וְאַתְּ מִתְרַגֶּלֶת לְתֵל אָבִיב?","Very nice. And are you getting used to Tel Aviv?"),("דנה","כֵּן. אֲבָל בַּבַּיִת אֲנִי לֹא מִתְרַכֶּזֶת.","Yes. But at home I can't concentrate."),("דוד","לָמָּה?","Why?"),("דנה","כִּי הַיְּלָדִים צוֹחֲקִים כָּל הַיּוֹם!","Because the children laugh all day!")],
 [("מִי מִתְקַדֶּמֶת בְּעִבְרִית?","Who is making progress in Hebrew?","דָּנָה.","Dana."),
  ("לָמָּה דָּנָה לֹא מִתְרַכֶּזֶת בַּבַּיִת?","Why can't Dana concentrate at home?","כִּי הַיְּלָדִים צוֹחֲקִים כָּל הַיּוֹם.","Because the children laugh all day."),
  ("אַתָּה מִתְקַדֵּם בְּעִבְרִית? // אַתְּ מִתְקַדֶּמֶת בְּעִבְרִית?","Are you making progress in Hebrew?","כֵּן, אֲנִי מִתְקַדֵּם! // כֵּן, אֲנִי מִתְקַדֶּמֶת!","Yes, I'm making progress!"),
  ("אֵיפֹה אַתָּה מִתְרַכֵּז הֲכִי טוֹב? // אֵיפֹה אַתְּ מִתְרַכֶּזֶת הֲכִי טוֹב?","Where do you concentrate best?","בַּפַּארְק, לְבַד.","In the park, alone."),
  ("הַכֶּלֶב מִתְקָרֵב?","Is the dog coming closer?","כֵּן, הוּא רוֹצֶה אוֹכֶל.","Yes, he wants food."),
  ("לָמָּה הוּא מִתְנַצֵּל?","Why is he apologizing?","כִּי הוּא לֹא מַקְשִׁיב.","Because he isn't listening."),
  ("אֵיךְ הַיְּלָדִים מִתְנַהֲגִים?","How are the children behaving?","יָפֶה מְאוֹד!","Very nicely!"),
  ("הֵם מִתְרַחֲקִים מֵהַיָּם?","Are they moving away from the sea?","לֹא, הֵם מִתְקָרְבִים.","No, they're coming closer.")],
 [("Are you making progress?","אַתָּה מִתְקַדֵּם?"),("Why are you apologizing?","לָמָּה אַתָּה מִתְנַצֵּל?"),("Are you getting used to Tel Aviv?","אַתָּה מִתְרַגֵּל לְתֵל אָבִיב?")],
 [("I can't concentrate at home.","אֲנִי לֹא מִתְרַכֵּז בַּבַּיִת. // אֲנִי לֹא מִתְרַכֶּזֶת בַּבַּיִת."),("The children are behaving nicely.","הַיְּלָדִים מִתְנַהֲגִים יָפֶה."),("She apologizes.","הִיא מִתְנַצֶּלֶת."),("We're coming closer.","אֲנַחְנוּ מִתְקָרְבִים."),("He's making progress in Hebrew.","הוּא מִתְקַדֵּם בְּעִבְרִית.")],
 tbl=[("לְהִתְקַדֵּם","ק-ד-ם",["מִתְקַדֵּם","מִתְקַדֶּמֶת","מִתְקַדְּמִים","מִתְקַדְּמוֹת"])],
 cj=[("לְהִתְקַדֵּם · הִיא","הִיא מִתְקַדֶּמֶת"),("לְהִתְקָרֵב · אֲנַחְנוּ","אֲנַחְנוּ מִתְקָרְבִים"),("לְהִתְרַחֵק · הוּא","הוּא מִתְרַחֵק"),("לְהִתְנַהֵג · הֵם","הֵם מִתְנַהֲגִים"),("לְהִתְרַכֵּז · אַתָּה","אַתָּה מִתְרַכֵּז"),("לְהִתְרַכֵּז · אַתְּ","אַתְּ מִתְרַכֶּזֶת"),("לְהִתְנַצֵּל · הֵן","הֵן מִתְנַצְּלוֹת"),("לְהִתְרַגֵּל · אֲנִי (a woman)","אֲנִי מִתְרַגֶּלֶת"),("לְהִתְנַצֵּל · הוּא","הוּא מִתְנַצֵּל"),("לְהִתְרַגֵּל · אַתֶּם","אַתֶּם מִתְרַגְּלִים")],u=5,id="spv8")

# ===== 34.3 · the לומד family, more verbs (3) =====
VP(34.3,"לַחֲלוֹם","lachalom","to dream",["חוֹלֵם","חוֹלֶמֶת","חוֹלְמִים","חוֹלְמוֹת"],["cholem","cholemet","cholmim","cholmot"],"dream","dreams")
VP(34.3,"לִנְשׁוֹם","linshom","to breathe",["נוֹשֵׁם","נוֹשֶׁמֶת","נוֹשְׁמִים","נוֹשְׁמוֹת"],["noshem","noshemet","noshmim","noshmot"],"breathe","breathes")
VP(34.3,"לִרְשׁוֹם","lirshom","to write down",["רוֹשֵׁם","רוֹשֶׁמֶת","רוֹשְׁמִים","רוֹשְׁמוֹת"],["roshem","roshemet","roshmim","roshmot"],"write down","writes down")
VP(34.3,"לִדְאוֹג","lid'og","to worry; to look after",["דּוֹאֵג","דּוֹאֶגֶת","דּוֹאֲגִים","דּוֹאֲגוֹת"],["do'eg","do'eget","do'agim","do'agot"],"worry","worries")
VP(34.3,"לִקְפּוֹץ","likpots","to jump",["קוֹפֵץ","קוֹפֶצֶת","קוֹפְצִים","קוֹפְצוֹת"],["kofets","kofetset","koftsim","koftsot"],"jump","jumps")
VP(34.3,"לִשְׁכַּב","lishkav","to lie down",["שׁוֹכֵב","שׁוֹכֶבֶת","שׁוֹכְבִים","שׁוֹכְבוֹת"],["shochev","shochevet","shochvim","shochvot"],"lie down","lies down")
VP(34.3,"לָרֶדֶת","laredet","to go down",["יוֹרֵד","יוֹרֶדֶת","יוֹרְדִים","יוֹרְדוֹת"],["yored","yoredet","yordim","yordot"],"go down","goes down")
add({"מִלִּים":("milim","words",34.3),"הַמִּלִּים":("hamilim","the words",34.3,"מִלִּים"),"הַחֲדָשׁוֹת":("hachadashot","the new (feminine plural)",34.3,"חָדָשׁ"),
"לַיְּלָדִים@after":("layeladim","the children (דּוֹאֵג לְ… = look after)",34.3,"יְלָדִים")})
L(34.3,"The לומד family: dream, breathe, go down","חולם, נושם, יורד","Dream, breathe, write down, worry, jump, lie down, go down.",
 ["לַחֲלוֹם","לִנְשׁוֹם","לִרְשׁוֹם","לִדְאוֹג","לִקְפּוֹץ","לִשְׁכַּב","לָרֶדֶת","מִלִּים"],
 ["Seven more verbs in the [[לוֹמֵד]] family: [[חוֹלֵם]], [[רוֹשֵׁם]], [[קוֹפֵץ]].",
  "[[לָרֶדֶת]] has an odd to-form, but a regular present: [[יוֹרֵד]], [[יוֹרֶדֶת]].",
  "[[יוֹרֵד לַ…]] = go down to. Israelis say it when they pop out: [[אֲנִי יוֹרֶדֶת לַחֲנוּת.]]",
  "[[דּוֹאֵג]] = worry. [[דּוֹאֵג לְ…]] = look after: [[אִמָּא דּוֹאֶגֶת לַיְּלָדִים@after.]]"],
 [("מיכל","יוֹסִי, לָמָּה אַתָּה שׁוֹכֵב פֹּה?","Yossi, why are you lying here?"),("יוסי","אֲנִי נוֹשֵׁם וְחוֹלֵם.","I'm breathing and dreaming."),("מיכל","עַל מָה אַתָּה חוֹלֵם?","What are you dreaming about?"),("יוסי","עַל טִיּוּל לְאֵילַת.","About a trip to Eilat."),("מיכל","אֲנִי יוֹרֶדֶת לַחֲנוּת. אַתָּה צָרִיךְ מַשֶּׁהוּ?","I'm popping down to the shop. Do you need anything?"),("יוסי","לֹא, תּוֹדָה. אֲנִי בְּסֵדֶר.","No, thanks. I'm fine.")],
 [("מָה יוֹסִי עוֹשֶׂה?","What is Yossi doing?","הוּא שׁוֹכֵב, נוֹשֵׁם וְחוֹלֵם.","He's lying down, breathing and dreaming."),
  ("עַל מָה הוּא חוֹלֵם?","What is he dreaming about?","עַל טִיּוּל לְאֵילַת.","About a trip to Eilat."),
  ("לְאָן מִיכַל יוֹרֶדֶת?","Where is Michal going down to?","לַחֲנוּת.","To the shop."),
  ("עַל מָה אַתָּה חוֹלֵם? // עַל מָה אַתְּ חוֹלֶמֶת?","What do you dream about?","עַל בַּיִת לְיַד הַיָּם.","About a house by the sea."),
  ("אַתָּה רוֹשֵׁם אֶת הַמִּלִּים הַחֲדָשׁוֹת? // אַתְּ רוֹשֶׁמֶת אֶת הַמִּלִּים הַחֲדָשׁוֹת?","Do you write down the new words?","כֵּן, כָּל יוֹם.","Yes, every day."),
  ("אִמָּא שֶׁלְּךָ דּוֹאֶגֶת? // אִמָּא שֶׁלָּךְ דּוֹאֶגֶת?","Is your mom worried?","כֵּן, קְצָת.","Yes, a little."),
  ("הַיְּלָדִים קוֹפְצִים בַּפַּארְק?","Are the children jumping in the park?","כֵּן, כָּל הַיּוֹם!","Yes, all day!"),
  ("אַתָּה יוֹרֵד לַיָּם בַּבֹּקֶר? // אַתְּ יוֹרֶדֶת לַיָּם בַּבֹּקֶר?","Do you go down to the sea in the morning?","כֵּן, כָּל בֹּקֶר.","Yes, every morning.")],
 [("What do you dream about?","עַל מָה אַתָּה חוֹלֵם?"),("Are you worried?","אַתָּה דּוֹאֵג?"),("Where are you going down to?","לְאָן אַתָּה יוֹרֵד?")],
 [("I'm popping down to the shop.","אֲנִי יוֹרֵד לַחֲנוּת. // אֲנִי יוֹרֶדֶת לַחֲנוּת."),("He's lying here and dreaming.","הוּא שׁוֹכֵב פֹּה וְחוֹלֵם."),("She writes down the new words.","הִיא רוֹשֶׁמֶת אֶת הַמִּלִּים הַחֲדָשׁוֹת."),("The children are jumping.","הַיְּלָדִים קוֹפְצִים."),("My mom worries a little.","אִמָּא שֶׁלִּי דּוֹאֶגֶת קְצָת.")],
 tbl=[("לַחֲלוֹם","ח-ל-ם",["חוֹלֵם","חוֹלֶמֶת","חוֹלְמִים","חוֹלְמוֹת"])],
 cj=[("לַחֲלוֹם · הִיא","הִיא חוֹלֶמֶת"),("לִנְשׁוֹם · אֲנַחְנוּ","אֲנַחְנוּ נוֹשְׁמִים"),("לִרְשׁוֹם · הוּא","הוּא רוֹשֵׁם"),("לִדְאוֹג · הֵם","הֵם דּוֹאֲגִים"),("לִקְפּוֹץ · אַתָּה","אַתָּה קוֹפֵץ"),("לִקְפּוֹץ · אַתְּ","אַתְּ קוֹפֶצֶת"),("לִשְׁכַּב · הֵן","הֵן שׁוֹכְבוֹת"),("לָרֶדֶת · אֲנִי (a woman)","אֲנִי יוֹרֶדֶת"),("לָרֶדֶת · אַתֶּם","אַתֶּם יוֹרְדִים"),("לִדְאוֹג · הִיא","הִיא דּוֹאֶגֶת")],u=5,id="spv9")

# ===== 34.7 · the מרגיש family, more verbs (2) =====
VP(34.7,"לְהַסְפִּיק","lehaspik","to have time for, to make it",["מַסְפִּיק","מַסְפִּיקָה","מַסְפִּיקִים","מַסְפִּיקוֹת"],["maspik","maspika","maspikim","maspikot"],"make it","makes it")
VP(34.7,"לְהַפְסִיד","lehafsid","to lose (a game), to miss out",["מַפְסִיד","מַפְסִידָה","מַפְסִידִים","מַפְסִידוֹת"],["mafsid","mafsida","mafsidim","mafsidot"],"lose","loses")
VP(34.7,"לְהַעֲדִיף","leha'adif","to prefer",["מַעֲדִיף","מַעֲדִיפָה","מַעֲדִיפִים","מַעֲדִיפוֹת"],["ma'adif","ma'adifa","ma'adifim","ma'adifot"],"prefer","prefers")
VP(34.7,"לְהַשְׁאִיר","lehash'ir","to leave (something), to keep for later",["מַשְׁאִיר","מַשְׁאִירָה","מַשְׁאִירִים","מַשְׁאִירוֹת"],["mash'ir","mash'ira","mash'irim","mash'irot"],"leave","leaves")
VP(34.7,"לְהַחְזִיר","lehachzir","to give back, to return (something)",["מַחְזִיר","מַחְזִירָה","מַחְזִירִים","מַחְזִירוֹת"],["machzir","machzira","machzirim","machzirot"],"give back","gives back")
VP(34.7,"לְהַאֲמִין","leha'amin","to believe",["מַאֲמִין","מַאֲמִינָה","מַאֲמִינִים","מַאֲמִינוֹת"],["ma'amin","ma'amina","ma'aminim","ma'aminot"],"believe","believes")
VP(34.7,"לְהַכְנִיס","lehachnis","to bring in, to put in",["מַכְנִיס","מַכְנִיסָה","מַכְנִיסִים","מַכְנִיסוֹת"],["machnis","machnisa","machnisim","machnisot"],"bring in","brings in")
L(34.7,"The מרגיש family: prefer, believe, make it","מעדיף, מאמין, מספיק","Make it in time, lose, prefer, leave, give back, believe, bring in.",
 ["לְהַסְפִּיק","לְהַפְסִיד","לְהַעֲדִיף","לְהַשְׁאִיר","לְהַחְזִיר","לְהַאֲמִין","לְהַכְנִיס"],
 ["Seven more verbs in the [[מַרְגִּישׁ]] family: [[מַסְפִּיק]], [[מַעֲדִיף]], [[מַחְזִיר]].",
  "[[מַסְפִּיק]] = have time for, make it: [[אֲנִי לֹא מַסְפִּיק לֶאֱכוֹל.]]",
  "[[מַעֲדִיף]] = prefer: [[אֲנִי מַעֲדִיף תֵּה.]]",
  "[[מַאֲמִין לְ…]] = believe someone. [[מַשְׁאִיר]] = leave something for someone, or behind."],
 [("יוסי","דָּנָה, אַתְּ בָּאָה לַמְּסִיבָּה בָּעֶרֶב?","Dana, are you coming to the party in the evening?"),("דנה","אֲנִי לֹא מַסְפִּיקָה. יֵשׁ לִי הַרְבֵּה עֲבוֹדָה.","I won't make it. I have a lot of work."),("יוסי","בֶּאֱמֶת? אֲנִי לֹא מַאֲמִין!","Really? I don't believe it!"),("דנה","וְגַם אֲנִי מַעֲדִיפָה לִישׁוֹן מוּקְדָּם.","And I'd also rather go to sleep early."),("יוסי","בְּסֵדֶר. אֲנִי מַשְׁאִיר לָךְ עוּגָה!","OK. I'll save you some cake!"),("דנה","תּוֹדָה!","Thanks!")],
 [("לָמָּה דָּנָה לֹא בָּאָה לַמְּסִיבָּה?","Why isn't Dana coming to the party?","כִּי יֵשׁ לָהּ הַרְבֵּה עֲבוֹדָה.","Because she has a lot of work."),
  ("מָה יוֹסִי מַשְׁאִיר לְדָנָה?","What is Yossi saving for Dana?","עוּגָה.","Cake."),
  ("מָה אַתָּה מַעֲדִיף, קָפֶה אוֹ תֵּה? // מָה אַתְּ מַעֲדִיפָה, קָפֶה אוֹ תֵּה?","What do you prefer, coffee or tea?","אֲנִי מַעֲדִיף תֵּה. // אֲנִי מַעֲדִיפָה תֵּה.","I prefer tea."),
  ("אַתָּה מַסְפִּיק לֶאֱכוֹל אֲרוּחַת בֹּקֶר? // אַתְּ מַסְפִּיקָה לֶאֱכוֹל אֲרוּחַת בֹּקֶר?","Do you have time to eat breakfast?","כֵּן, בְּשֶׁבַע.","Yes, at seven."),
  ("מִי מַכְנִיס אֶת הַכֶּלֶב הַבַּיְתָה?","Who's bringing the dog inside?","יוֹסִי.","Yossi."),
  ("מָתַי אַתָּה מַחְזִיר אֶת הַסֵּפֶר? // מָתַי אַתְּ מַחְזִירָה אֶת הַסֵּפֶר?","When are you giving back the book?","מָחָר.","Tomorrow."),
  ("אַתָּה מַאֲמִין לוֹ? // אַתְּ מַאֲמִינָה לוֹ?","Do you believe him?","כֵּן, אֲנִי מַאֲמִין לוֹ. // כֵּן, אֲנִי מַאֲמִינָה לוֹ.","Yes, I believe him."),
  ("אֵיפֹה אַתָּה מַשְׁאִיר אֶת הָאוֹטוֹ? // אֵיפֹה אַתְּ מַשְׁאִירָה אֶת הָאוֹטוֹ?","Where do you leave the car?","בַּחַנְיָה לְיַד הַבַּיִת.","In the parking space near the house.")],
 [("What do you prefer?","מָה אַתָּה מַעֲדִיף?"),("Do you believe him?","אַתָּה מַאֲמִין לוֹ?"),("When are you giving back the book?","מָתַי אַתָּה מַחְזִיר אֶת הַסֵּפֶר?")],
 [("I won't make it today.","הַיּוֹם אֲנִי לֹא מַסְפִּיק. // הַיּוֹם אֲנִי לֹא מַסְפִּיקָה."),("She prefers tea.","הִיא מַעֲדִיפָה תֵּה."),("We're losing.","אֲנַחְנוּ מַפְסִידִים."),("I don't believe it!","אֲנִי לֹא מַאֲמִין! // אֲנִי לֹא מַאֲמִינָה!"),("They leave the car near the house.","הֵם מַשְׁאִירִים אֶת הָאוֹטוֹ לְיַד הַבַּיִת.")],
 tbl=[("לְהַעֲדִיף","ע-ד-ף",["מַעֲדִיף","מַעֲדִיפָה","מַעֲדִיפִים","מַעֲדִיפוֹת"])],
 cj=[("לְהַסְפִּיק · הִיא","הִיא מַסְפִּיקָה"),("לְהַפְסִיד · אֲנַחְנוּ","אֲנַחְנוּ מַפְסִידִים"),("לְהַעֲדִיף · הוּא","הוּא מַעֲדִיף"),("לְהַעֲדִיף · הֵן","הֵן מַעֲדִיפוֹת"),("לְהַשְׁאִיר · אַתָּה","אַתָּה מַשְׁאִיר"),("לְהַחְזִיר · אַתְּ","אַתְּ מַחְזִירָה"),("לְהַאֲמִין · הֵם","הֵם מַאֲמִינִים"),("לְהַכְנִיס · אֲנִי (a woman)","אֲנִי מַכְנִיסָה"),("לְהַאֲמִין · הִיא","הִיא מַאֲמִינָה"),("לְהַסְפִּיק · אַתֶּם","אַתֶּם מַסְפִּיקִים")],u=5,id="spv10")

# ===== 35.5 · the מדבר family, more verbs (4) =====
VP(35.5,"לְסַיֵּם","lesayem","to finish",["מְסַיֵּם","מְסַיֶּמֶת","מְסַיְּמִים","מְסַיְּמוֹת"],["mesayem","mesayemet","mesaymim","mesaymot"],"finish","finishes")
VP(35.5,"לְחַיֵּךְ","lechayech","to smile",["מְחַיֵּךְ","מְחַיֶּכֶת","מְחַיְּכִים","מְחַיְּכוֹת"],["mechayech","mechayechet","mechaychim","mechaychot"],"smile","smiles")
VP(35.5,"לְאַחֵר","le'acher","to be late",["מְאַחֵר","מְאַחֶרֶת","מְאַחֲרִים","מְאַחֲרוֹת"],["me'acher","me'acheret","me'acharim","me'acharot"],"be late","is late")
VP(35.5,"לְכַבֵּס","lechabes","to do the laundry, to wash (clothes)",["מְכַבֵּס","מְכַבֶּסֶת","מְכַבְּסִים","מְכַבְּסוֹת"],["mechabes","mechabeset","mechabsim","mechabsot"],"wash","washes")
VP(35.5,"לְצַלְצֵל","letsaltsel","to ring",["מְצַלְצֵל","מְצַלְצֶלֶת","מְצַלְצְלִים","מְצַלְצְלוֹת"],["metsaltsel","metsaltselet","metsaltslim","metsaltslot"],"ring","rings")
VP(35.5,"לְבַזְבֵּז","levazbez","to waste",["מְבַזְבֵּז","מְבַזְבֶּזֶת","מְבַזְבְּזִים","מְבַזְבְּזוֹת"],["mevazbez","mevazbezet","mevazbezim","mevazbezot"],"waste","wastes")
VP(35.5,"לְאַבֵּד","le'abed","to lose",["מְאַבֵּד","מְאַבֶּדֶת","מְאַבְּדִים","מְאַבְּדוֹת"],["me'abed","me'abedet","me'abdim","me'abdot"],"lose","loses")
add({"טֶלֶפוֹן":("telefon","a phone",35.5),"הַטֶּלֶפוֹן":("hatelefon","the phone",35.5,"טֶלֶפוֹן"),"מַפְתֵּחַ":("mafte'ach","a key",35.5),"הַמַּפְתֵּחַ":("hamafte'ach","the key",35.5,"מַפְתֵּחַ"),
"בְּגָדִים":("bgadim","clothes",35.5),"הַבְּגָדִים":("habgadim","the clothes",35.5,"בְּגָדִים")})
L(35.5,"The מדבר family: finish, smile, be late","מסיים, מחייך, מאחר","Finish, smile, be late, do the laundry, ring, waste, lose.",
 ["לְסַיֵּם","לְחַיֵּךְ","לְאַחֵר","לְכַבֵּס","לְצַלְצֵל","לְבַזְבֵּז","לְאַבֵּד","טֶלֶפוֹן","מַפְתֵּחַ","בְּגָדִים"],
 ["Seven more verbs in the [[מְדַבֵּר]] family: [[מְסַיֵּם]], [[מְחַיֵּךְ]], [[מְאַחֵר]].",
  "After א and ח there is an <b>a</b> in the plural: [[מְאַחֲרִים]].",
  "[[מְצַלְצֵל]] and [[מְבַזְבֵּז]] repeat two letters: tsal-tsel, vaz-bez. The tune is the same.",
  "[[מְאַחֵר]] = be late. [[מְסַיֵּם]] = finish. [[מְאַבֵּד]] = lose something."],
 [("דוד","מִיכַל, אַתְּ מְאַחֶרֶת!","Michal, you're late!"),("מיכל","סְלִיחָה! אֲנִי מְאַבֶּדֶת אֶת הַמַּפְתֵּחַ כָּל יוֹם!","Sorry! I lose my key every day!"),("דוד","אֵין בְּעָיָה, אֲנַחְנוּ רַק מַתְחִילִים.","No problem, we're only starting."),("מיכל","רַק רֶגַע, הַטֶּלֶפוֹן שֶׁלִּי מְצַלְצֵל!".replace("רַק רֶגַע, ",""),"My phone is ringing!"),("דוד","אַתְּ מְסַיֶּמֶת לְדַבֵּר, וְאָז מַתְחִילִים.","You finish talking, and then we start."),("מיכל","תּוֹדָה! אַתָּה מְחַיֵּךְ, אָז הַכֹּל בְּסֵדֶר.","Thanks! You're smiling, so everything's fine.")],
 [("לָמָּה מִיכַל מְאַחֶרֶת?","Why is Michal late?","כִּי הִיא מְאַבֶּדֶת אֶת הַמַּפְתֵּחַ שֶׁלָּהּ.","Because she loses her key."),
  ("מָה מְצַלְצֵל?","What's ringing?","הַטֶּלֶפוֹן שֶׁל מִיכַל.","Michal's phone."),
  ("אַתָּה מְאַחֵר לַשִּׁיעוּר? // אַתְּ מְאַחֶרֶת לַשִּׁיעוּר?","Are you late for the lesson?","לֹא, אֲנִי מַגִּיעַ מוּקְדָּם. // לֹא, אֲנִי מַגִּיעָה מוּקְדָּם.","No, I get there early."),
  ("מָתַי אַתָּה מְסַיֵּם לַעֲבוֹד? // מָתַי אַתְּ מְסַיֶּמֶת לַעֲבוֹד?","When do you finish work?","בְּחָמֵשׁ.","At five."),
  ("מִי מְכַבֵּס אֶת הַבְּגָדִים?","Who does the laundry?","אֲנִי, בְּשִׁישִׁי.","Me, on Friday."),
  ("עַל מָה אַתָּה מְבַזְבֵּז כֶּסֶף? // עַל מָה אַתְּ מְבַזְבֶּזֶת כֶּסֶף?","What do you waste money on?","עַל קָפֶה!","On coffee!"),
  ("לָמָּה הַיְּלָדִים מְחַיְּכִים?","Why are the children smiling?","כִּי הֵם רוֹאִים אֶת הַכֶּלֶב.","Because they see the dog."),
  ("אַתָּה מְאַבֵּד דְּבָרִים? // אַתְּ מְאַבֶּדֶת דְּבָרִים?","Do you lose things?","כֵּן, אֶת הַמַּפְתֵּחַ!","Yes, my key!")],
 [("Why are you late?","לָמָּה אַתָּה מְאַחֵר?"),("When do you finish work?","מָתַי אַתָּה מְסַיֵּם לַעֲבוֹד?"),("Your phone is ringing!","הַטֶּלֶפוֹן שֶׁלְּךָ מְצַלְצֵל!")],
 [("Sorry, I'm late.","סְלִיחָה, אֲנִי מְאַחֵר. // סְלִיחָה, אֲנִי מְאַחֶרֶת."),("She's smiling.","הִיא מְחַיֶּכֶת."),("We finish at five.","אֲנַחְנוּ מְסַיְּמִים בְּחָמֵשׁ."),("He loses his key every day.","הוּא מְאַבֵּד אֶת הַמַּפְתֵּחַ כָּל יוֹם."),("They're wasting time.","הֵם מְבַזְבְּזִים זְמַן.")],
 tbl=[("לְסַיֵּם","ס-י-ם",["מְסַיֵּם","מְסַיֶּמֶת","מְסַיְּמִים","מְסַיְּמוֹת"])],
 cj=[("לְסַיֵּם · הִיא","הִיא מְסַיֶּמֶת"),("לְסַיֵּם · אֲנַחְנוּ","אֲנַחְנוּ מְסַיְּמִים"),("לְחַיֵּךְ · הוּא","הוּא מְחַיֵּךְ"),("לְאַחֵר · הֵם","הֵם מְאַחֲרִים"),("לְאַחֵר · אַתְּ","אַתְּ מְאַחֶרֶת"),("לְכַבֵּס · אַתָּה","אַתָּה מְכַבֵּס"),("לְצַלְצֵל · הוּא","הוּא מְצַלְצֵל"),("לְבַזְבֵּז · הֵן","הֵן מְבַזְבְּזוֹת"),("לְאַבֵּד · אֲנִי (a woman)","אֲנִי מְאַבֶּדֶת"),("לְחַיֵּךְ · אַתֶּם","אַתֶּם מְחַיְּכִים")],u=5,id="spv11")

# ===== 37.3 · the מרגיש family: mo- and me- =====
VP(37.3,"לְהוֹסִיף","lehosif","to add",["מוֹסִיף","מוֹסִיפָה","מוֹסִיפִים","מוֹסִיפוֹת"],["mosif","mosifa","mosifim","mosifot"],"add","adds")
VP(37.3,"לְהוֹרִיד","lehorid","to take down; to take (the dog) out",["מוֹרִיד","מוֹרִידָה","מוֹרִידִים","מוֹרִידוֹת"],["morid","morida","moridim","moridot"],"take down","takes down")
VP(37.3,"לְהוֹצִיא","lehotsi","to take out",["מוֹצִיא","מוֹצִיאָה","מוֹצִיאִים","מוֹצִיאוֹת"],["motsi","motsi'a","motsi'im","motsi'ot"],"take out","takes out")
VP(37.3,"לְהָכִין","lehachin","to make, to prepare",["מֵכִין","מְכִינָה","מְכִינִים","מְכִינוֹת"],["mechin","mechina","mechinim","mechinot"],"make, prepare","makes")
VP(37.3,"לְהָרִים","leharim","to lift, to pick up",["מֵרִים","מְרִימָה","מְרִימִים","מְרִימוֹת"],["merim","merima","merimim","merimot"],"pick up","picks up")
VP(37.3,"לְהָבִיא","lehavi","to bring",["מֵבִיא","מְבִיאָה","מְבִיאִים","מְבִיאוֹת"],["mevi","mevi'a","mevi'im","mevi'ot"],"bring","brings")
VP(37.3,"לְהַרְאוֹת","lehar'ot","to show",["מַרְאֶה","מַרְאָה","מַרְאִים","מַרְאוֹת"],["mar'e","mar'a","mar'im","mar'ot"],"show","shows")
add({"כּוֹסוֹת":("kosot","cups, glasses",37.3,"כּוֹס"),"בַּטִּיּוּל":("batiyul","in the trip, on the trip",37.3,"טִיּוּל")})
L(37.3,"The מרגיש family: mo- and me-","מוסיף, מכין, מביא","Add, take down, take out, make, pick up, bring, show.",
 ["לְהוֹסִיף","לְהוֹרִיד","לְהוֹצִיא","לְהָכִין","לְהָרִים","לְהָבִיא","לְהַרְאוֹת"],
 ["Some verbs in the [[מַרְגִּישׁ]] family sound a little different. Some start with <b>mo-</b>: [[מוֹסִיף]], [[מוֹרִיד]], [[מוֹצִיא]].",
  "Some start with <b>me-</b>: [[מֵכִין]], [[מֵבִיא]], [[מֵרִים]]. A woman: [[מְכִינָה]], [[מְבִיאָה]].",
  "[[מַרְאֶה]] ends like [[רוֹצֶה]]: [[מַרְאֶה]], [[מַרְאָה]], [[מַרְאִים]], [[מַרְאוֹת]].",
  "[[מוֹרִיד אֶת הַכֶּלֶב]] = take the dog out for a walk. [[מֵכִין]] = make, prepare food."],
 [("דנה","יוֹסִי, אַתָּה מֵבִיא אֶת הָעוּגָה?","Yossi, are you bringing the cake?"),("יוסי","כֵּן, וַאֲנִי גַּם מֵכִין סָלָט.","Yes, and I'm also making a salad."),("דנה","מְצוּיָּן. אֲנִי מוֹצִיאָה כּוֹסוֹת וְאוֹכֶל.","Great. I'm taking out glasses and food."),("יוסי","מָה אַתְּ מַרְאָה לִי?","What are you showing me?"),("דנה","תְּמוּנָה מֵהַטִּיּוּל בְּאֵילַת!","A picture from the trip in Eilat!"),("יוסי","אֵיזוֹ תְּמוּנָה יָפָה!","What a beautiful picture!")],
 [("מָה יוֹסִי מֵבִיא?","What is Yossi bringing?","הוּא מֵבִיא אֶת הָעוּגָה.","He's bringing the cake."),
  ("מָה יוֹסִי מֵכִין?","What is Yossi making?","הוּא מֵכִין סָלָט.","He's making a salad."),
  ("מָה דָּנָה מַרְאָה לְיוֹסִי?","What is Dana showing Yossi?","תְּמוּנָה מֵהַטִּיּוּל.","A picture from the trip."),
  ("מָה אַתָּה מֵבִיא לִמְסִיבָּה? // מָה אַתְּ מְבִיאָה לִמְסִיבָּה?","What do you bring to a party?","עוּגָה אוֹ סָלָט.","A cake or a salad."),
  ("אַתָּה מוֹסִיף סוּכָּר לַקָּפֶה? // אַתְּ מוֹסִיפָה סוּכָּר לַקָּפֶה?","Do you add sugar to your coffee?","לֹא, אֲנִי שׁוֹתֶה בְּלִי סוּכָּר. // לֹא, אֲנִי שׁוֹתָה בְּלִי סוּכָּר.","No, I drink it without sugar."),
  ("מִי מוֹרִיד אֶת הַכֶּלֶב בַּבֹּקֶר?","Who takes the dog out in the morning?","אַבָּא.","Dad."),
  ("מָה אַתָּה מֵכִין לַאֲרוּחַת עֶרֶב? // מָה אַתְּ מְכִינָה לַאֲרוּחַת עֶרֶב?","What are you making for dinner?","סָלָט וְלֶחֶם.","Salad and bread."),
  ("מִי מֵרִים אֶת הַכֶּלֶב הַקָּטָן?","Who's picking up the little dog?","הַיְּלָדִים.","The children.")],
 [("What are you bringing?","מָה אַתָּה מֵבִיא?"),("What are you making for dinner?","מָה אַתָּה מֵכִין לַאֲרוּחַת עֶרֶב?"),("Can you show me?","אַתָּה יָכוֹל לְהַרְאוֹת לִי?")],
 [("I'm bringing a cake.","אֲנִי מֵבִיא עוּגָה. // אֲנִי מְבִיאָה עוּגָה."),("She adds sugar.","הִיא מוֹסִיפָה סוּכָּר."),("We're making dinner.","אֲנַחְנוּ מְכִינִים אֲרוּחַת עֶרֶב."),("He's showing me a picture.","הוּא מַרְאֶה לִי תְּמוּנָה."),("Dad takes the dog out.","אַבָּא מוֹרִיד אֶת הַכֶּלֶב.")],
 tbl=[("לְהָכִין","כ-ו-ן",["מֵכִין","מְכִינָה","מְכִינִים","מְכִינוֹת"])],
 cj=[("לְהוֹסִיף · הִיא","הִיא מוֹסִיפָה"),("לְהוֹרִיד · הוּא","הוּא מוֹרִיד"),("לְהוֹצִיא · אֲנַחְנוּ","אֲנַחְנוּ מוֹצִיאִים"),("לְהָכִין · הִיא","הִיא מְכִינָה"),("לְהָכִין · אַתָּה","אַתָּה מֵכִין"),("לְהָרִים · הֵם","הֵם מְרִימִים"),("לְהָבִיא · אַתְּ","אַתְּ מְבִיאָה"),("לְהָבִיא · הוּא","הוּא מֵבִיא"),("לְהַרְאוֹת · אֲנִי (a woman)","אֲנִי מַרְאָה"),("לְהַרְאוֹת · הֵן","הֵן מַרְאוֹת")],u=6,id="spv12")

# ===== 37.7 · the מתקשר family: mis-, mish-, mits- =====
VP(37.7,"לְהִסְתַּדֵּר","lehistader","to manage, to work out",["מִסְתַּדֵּר","מִסְתַּדֶּרֶת","מִסְתַּדְּרִים","מִסְתַּדְּרוֹת"],["mistader","mistaderet","mistadrim","mistadrot"],"manage","manages")
VP(37.7,"לְהִשְׁתַּדֵּל","lehishtadel","to try hard",["מִשְׁתַּדֵּל","מִשְׁתַּדֶּלֶת","מִשְׁתַּדְּלִים","מִשְׁתַּדְּלוֹת"],["mishtadel","mishtadelet","mishtadlim","mishtadlot"],"try hard","tries hard")
VP(37.7,"לְהִשְׁתַּפֵּר","lehishtaper","to improve, to get better",["מִשְׁתַּפֵּר","מִשְׁתַּפֶּרֶת","מִשְׁתַּפְּרִים","מִשְׁתַּפְּרוֹת"],["mishtaper","mishtaperet","mishtaprim","mishtaprot"],"improve","improves")
VP(37.7,"לְהִצְטַעֵר","lehitsta'er","to be sorry",["מִצְטַעֵר","מִצְטַעֶרֶת","מִצְטַעֲרִים","מִצְטַעֲרוֹת"],["mitsta'er","mitsta'eret","mitsta'arim","mitsta'arot"],"be sorry","is sorry")
VP(37.7,"לְהִשְׁתַּתֵּף","lehishtatef","to take part",["מִשְׁתַּתֵּף","מִשְׁתַּתֶּפֶת","מִשְׁתַּתְּפִים","מִשְׁתַּתְּפוֹת"],["mishtatef","mishtatefet","mishtatfim","mishtatfot"],"take part","takes part")
VP(37.7,"לְהִצְטָרֵף","lehitstaref","to join",["מִצְטָרֵף","מִצְטָרֶפֶת","מִצְטָרְפִים","מִצְטָרְפוֹת"],["mitstaref","mitstarefet","mitstarfim","mitstarfot"],"join","joins")
VP(37.7,"לְהִסְתַּפֵּר","lehistaper","to get a haircut",["מִסְתַּפֵּר","מִסְתַּפֶּרֶת","מִסְתַּפְּרִים","מִסְתַּפְּרוֹת"],["mistaper","mistaperet","mistaprim","mistaprot"],"get a haircut","gets a haircut")
VP(37.7,"לְהִסְתּוֹבֵב","lehistovev","to walk around; to turn around",["מִסְתּוֹבֵב","מִסְתּוֹבֶבֶת","מִסְתּוֹבְבִים","מִסְתּוֹבְבוֹת"],["mistovev","mistovevet","mistovevim","mistovevot"],"walk around","walks around")
L(37.7,"The מתקשר family: mis-, mish-, mits-","מסתדר, משתדל, מצטער","Manage, try hard, improve, be sorry, take part, join, get a haircut, walk around.",
 ["לְהִסְתַּדֵּר","לְהִשְׁתַּדֵּל","לְהִשְׁתַּפֵּר","לְהִצְטַעֵר","לְהִשְׁתַּתֵּף","לְהִצְטָרֵף","לְהִסְתַּפֵּר","לְהִסְתּוֹבֵב"],
 ["When the root starts with <b>s</b>, <b>sh</b> or <b>ts</b>, the <b>t</b> jumps one place: not <s>mitsader</s> but [[מִסְתַּדֵּר]], [[מִשְׁתַּדֵּל]], [[מִצְטַעֵר]].",
  "Everything else is like [[מִתְקַשֵּׁר]]: [[מִשְׁתַּדֶּלֶת]], [[מִשְׁתַּדְּלִים]].",
  "[[אֲנִי מִצְטַעֵר]] = I'm sorry, a little more than [[סְלִיחָה]]. [[מִשְׁתַּדֵּל]] = try hard.",
  "[[הַכֹּל מִסְתַּדֵּר]] = everything works out. [[מִצְטָרֵף]] = join."],
 [("יוסי","מִיכַל, אַתְּ מִצְטָרֶפֶת? אֲנַחְנוּ הוֹלְכִים לַקּוֹלְנוֹעַ.","Michal, are you joining? We're going to the cinema."),("מיכל","אֲנִי מִצְטַעֶרֶת, אֲנִי מִסְתַּפֶּרֶת בָּעֶרֶב.","I'm sorry, I'm getting a haircut in the evening."),("יוסי","וּמָה עִם הָעִבְרִית? אַתְּ מִשְׁתַּפֶּרֶת!","And how's the Hebrew? You're getting better!"),("מיכל","תּוֹדָה, אֲנִי מִשְׁתַּדֶּלֶת.","Thanks, I'm trying hard."),("יוסי","וְאַתְּ מִסְתַּדֶּרֶת בָּעֲבוֹדָה הַחֲדָשָׁה?","And are you managing at the new job?"),("מיכל","כֵּן, הַכֹּל מִסְתַּדֵּר.","Yes, everything is working out.")],
 [("לְאָן יוֹסִי הוֹלֵךְ?","Where is Yossi going?","הוּא הוֹלֵךְ לַקּוֹלְנוֹעַ.","He's going to the cinema."),
  ("לָמָּה מִיכַל לֹא מִצְטָרֶפֶת?","Why isn't Michal joining?","כִּי הִיא מִסְתַּפֶּרֶת בָּעֶרֶב.","Because she's getting a haircut in the evening."),
  ("אַתָּה מִשְׁתַּפֵּר בְּעִבְרִית? // אַתְּ מִשְׁתַּפֶּרֶת בְּעִבְרִית?","Are you getting better at Hebrew?","כֵּן, אֲנִי מִשְׁתַּדֵּל! // כֵּן, אֲנִי מִשְׁתַּדֶּלֶת!","Yes, I'm trying hard!"),
  ("אַתָּה מִסְתַּדֵּר בְּיִשְׂרָאֵל? // אַתְּ מִסְתַּדֶּרֶת בְּיִשְׂרָאֵל?","Are you managing in Israel?","כֵּן, הַכֹּל בְּסֵדֶר.","Yes, everything's fine."),
  ("מִי מִשְׁתַּתֵּף בַּטִּיּוּל?","Who's taking part in the trip?","כָּל הַמִּשְׁפָּחָה.","The whole family."),
  ("אֵיפֹה אַתָּה מִסְתַּפֵּר? // אֵיפֹה אַתְּ מִסְתַּפֶּרֶת?","Where do you get your hair cut?","לְיַד הַבַּיִת.","Near home."),
  ("לָמָּה הוּא מִסְתּוֹבֵב בָּעִיר?","Why is he walking around the city?","כִּי הוּא אוֹהֵב לְטַיֵּל.","Because he likes to go out and about."),
  ("אַתָּה מִצְטָרֵף? // אַתְּ מִצְטָרֶפֶת?","Are you joining?","כֵּן, בְּשִׂמְחָה!","Yes, gladly!")],
 [("Are you joining?","אַתָּה מִצְטָרֵף?"),("Are you managing?","אַתָּה מִסְתַּדֵּר?"),("Where do you get your hair cut?","אֵיפֹה אַתָּה מִסְתַּפֵּר?")],
 [("I'm sorry.","אֲנִי מִצְטַעֵר. // אֲנִי מִצְטַעֶרֶת."),("I'm trying hard.","אֲנִי מִשְׁתַּדֵּל. // אֲנִי מִשְׁתַּדֶּלֶת."),("Everything is working out.","הַכֹּל מִסְתַּדֵּר."),("She's getting better.","הִיא מִשְׁתַּפֶּרֶת."),("We're walking around the city.","אֲנַחְנוּ מִסְתּוֹבְבִים בָּעִיר.")],
 tbl=[("לְהִשְׁתַּדֵּל","שׁ-ד-ל",["מִשְׁתַּדֵּל","מִשְׁתַּדֶּלֶת","מִשְׁתַּדְּלִים","מִשְׁתַּדְּלוֹת"])],
 cj=[("לְהִסְתַּדֵּר · הִיא","הִיא מִסְתַּדֶּרֶת"),("לְהִשְׁתַּדֵּל · אֲנַחְנוּ","אֲנַחְנוּ מִשְׁתַּדְּלִים"),("לְהִשְׁתַּפֵּר · הוּא","הוּא מִשְׁתַּפֵּר"),("לְהִצְטַעֵר · אֲנִי (a woman)","אֲנִי מִצְטַעֶרֶת"),("לְהִשְׁתַּתֵּף · הֵם","הֵם מִשְׁתַּתְּפִים"),("לְהִצְטָרֵף · אַתָּה","אַתָּה מִצְטָרֵף"),("לְהִצְטָרֵף · אַתְּ","אַתְּ מִצְטָרֶפֶת"),("לְהִסְתַּפֵּר · הוּא","הוּא מִסְתַּפֵּר"),("לְהִסְתּוֹבֵב · הֵן","הֵן מִסְתּוֹבְבוֹת"),("לְהִצְטַעֵר · אַתֶּם","אַתֶּם מִצְטַעֲרִים")],u=6,id="spv13")

# ===== 38.4 · the נכנס family, more verbs (1) =====
VP(38.4,"לְהֵירָשֵׁם","lehirashem","to sign up, to register",["נִרְשָׁם","נִרְשֶׁמֶת","נִרְשָׁמִים","נִרְשָׁמוֹת"],["nirsham","nirshemet","nirshamim","nirshamot"],"sign up","signs up")
VP(38.4,"לְהִיפָּרֵד","lehipared","to say goodbye, to part",["נִפְרָד","נִפְרֶדֶת","נִפְרָדִים","נִפְרָדוֹת"],["nifrad","nifredet","nifradim","nifradot"],"say goodbye","says goodbye")
VP(38.4,"לְהִיבָּחֵן","lehibachen","to take a test",["נִבְחָן","נִבְחֶנֶת","נִבְחָנִים","נִבְחָנוֹת"],["nivchan","nivchenet","nivchanim","nivchanot"],"take a test","takes a test")
VP(38.4,"לְהִיזָּהֵר","lehizaher","to be careful",["נִזְהָר","נִזְהֶרֶת","נִזְהָרִים","נִזְהָרוֹת"],["nizhar","nizheret","nizharim","nizharot"],"be careful","is careful")
VP(38.4,"לְהֵירָגַע","leheraga","to calm down, to relax",["נִרְגָּע","נִרְגַּעַת","נִרְגָּעִים","נִרְגָּעוֹת"],["nirga","nirga'at","nirga'im","nirga'ot"],"calm down","calms down")
VP(38.4,"לְהִיגָּמֵר","lehigamer","to end, to be over",["נִגְמָר","נִגְמֶרֶת","נִגְמָרִים","נִגְמָרוֹת"],["nigmar","nigmeret","nigmarim","nigmarot"],"end","ends")
add({"קוּרְס":("kurs","a course",38.4),"מִבְחָן":("mivchan","a test, an exam",38.4),"הַמִּבְחָן":("hamivchan","the test",38.4,"מִבְחָן"),"לַמִּבְחָן@for":("lamivchan","for the test",38.4,"מִבְחָן"),
"עוֹזֵר":("ozer","help, helps (a man)",38.4,"לַעֲזוֹר"),"בַּשָּׁבוּעַ":("bashavu'a","in the week · בַּשָּׁבוּעַ הַבָּא = next week",38.4,"שָׁבוּעַ"),"בַּתַּחֲנָה":("batachana","at the station, at the stop",38.4,"תַּחֲנָה")})
L(38.4,"The נכנס family, more verbs","נרשם, נבחן, נגמר","Sign up, say goodbye, take a test, be careful, calm down, end.",
 ["לְהֵירָשֵׁם","לְהִיפָּרֵד","לְהִיבָּחֵן","לְהִיזָּהֵר","לְהֵירָגַע","לְהִיגָּמֵר","קוּרְס","מִבְחָן"],
 ["Six more verbs in the [[נִכְנָס]] family. The present starts with <b>ni-</b>: [[נִרְשָׁם]], [[נִבְחָן]], [[נִגְמָר]].",
  "A woman's form ends in <b>-et</b>: [[נִרְשֶׁמֶת]], [[נִבְחֶנֶת]]. With ע at the end it's <b>-a'at</b>: [[נִרְגַּעַת]].",
  "The to-form starts with <b>lehi-</b> or <b>lehe-</b>: [[לְהִיבָּחֵן]], [[לְהֵירָגַע]].",
  "[[נִגְמָר]] = end, be over: [[הַסֶּרֶט נִגְמָר בְּעֶשֶׂר.]] [[נִרְשָׁם לְ…]] = sign up for."],
 [("דנה","יוֹסִי, אַתָּה נִרְשָׁם לַקּוּרְס?","Yossi, are you signing up for the course?"),("יוסי","כֵּן. וְאַתְּ?","Yes. And you?"),("דנה","אוּלַי. אֲבָל בְּסוֹף הַקּוּרְס נִבְחָנִים.","Maybe. But at the end of the course there's a test."),("יוסי","אַתְּ דּוֹאֶגֶת? אֲנַחְנוּ לוֹמְדִים בְּיַחַד!","Are you worried? We'll study together!"),("דנה","טוֹב, אֲנִי נִרְגַּעַת.","OK, I'm calming down."),("יוסי","וְאַחֲרֵי הַמִּבְחָן, טִיּוּל!","And after the test, a trip!")],
 [("יוֹסִי נִרְשָׁם לַקּוּרְס?","Is Yossi signing up for the course?","כֵּן, הוּא נִרְשָׁם.","Yes, he is."),
  ("מָתַי נִבְחָנִים?","When is the test?","בְּסוֹף הַקּוּרְס.","At the end of the course."),
  ("אַתָּה נִבְחָן הַשָּׁבוּעַ? // אַתְּ נִבְחֶנֶת הַשָּׁבוּעַ?","Are you taking a test this week?","לֹא, בַּשָּׁבוּעַ הַבָּא.","No, next week."),
  ("מָתַי הַשִּׁיעוּר נִגְמָר?","When does the lesson end?","בְּשֶׁבַע וָחֵצִי.","At half past seven."),
  ("אֵיפֹה הֵם נִפְרָדִים?","Where do they say goodbye?","בַּתַּחֲנָה.","At the station."),
  ("הַיְּלָדִים נִזְהָרִים בַּיָּם?","Are the children careful in the sea?","כֵּן, הֵם תָּמִיד נִזְהָרִים.","Yes, they're always careful."),
  ("מָה עוֹזֵר לְךָ לְהֵירָגַע? // מָה עוֹזֵר לָךְ לְהֵירָגַע?","What helps you calm down?","מוּסִיקָה וְיָם.","Music and the sea."),
  ("אַתָּה נִרְשָׁם לַטִּיּוּל? // אַתְּ נִרְשֶׁמֶת לַטִּיּוּל?","Are you signing up for the trip?","כֵּן, בֶּטַח!","Yes, sure!")],
 [("Are you signing up for the course?","אַתָּה נִרְשָׁם לַקּוּרְס?"),("When does the lesson end?","מָתַי הַשִּׁיעוּר נִגְמָר?"),("What helps you calm down?","מָה עוֹזֵר לְךָ לְהֵירָגַע?")],
 [("I'm signing up for the course.","אֲנִי נִרְשָׁם לַקּוּרְס. // אֲנִי נִרְשֶׁמֶת לַקּוּרְס."),("The movie ends at ten.","הַסֶּרֶט נִגְמָר בְּעֶשֶׂר."),("She's taking a test today.","הִיא נִבְחֶנֶת הַיּוֹם."),("We say goodbye at the station.","אֲנַחְנוּ נִפְרָדִים בַּתַּחֲנָה."),("They're careful.","הֵם נִזְהָרִים.")],
 tbl=[("לְהֵירָשֵׁם","ר-שׁ-ם",["נִרְשָׁם","נִרְשֶׁמֶת","נִרְשָׁמִים","נִרְשָׁמוֹת"])],
 cj=[("לְהֵירָשֵׁם · הִיא","הִיא נִרְשֶׁמֶת"),("לְהֵירָשֵׁם · אֲנַחְנוּ","אֲנַחְנוּ נִרְשָׁמִים"),("לְהִיפָּרֵד · הֵם","הֵם נִפְרָדִים"),("לְהִיבָּחֵן · אַתָּה","אַתָּה נִבְחָן"),("לְהִיבָּחֵן · אַתְּ","אַתְּ נִבְחֶנֶת"),("לְהִיזָּהֵר · הוּא","הוּא נִזְהָר"),("לְהֵירָגַע · אֲנִי (a woman)","אֲנִי נִרְגַּעַת"),("לְהֵירָגַע · הֵן","הֵן נִרְגָּעוֹת"),("לְהִיגָּמֵר · הַסֶּרֶט","הַסֶּרֶט נִגְמָר"),("לְהִיזָּהֵר · אַתֶּם","אַתֶּם נִזְהָרִים")],u=6,id="spv14")

# ===== 39.5 · the מרגיש family, more verbs (4) =====
VP(39.5,"לְהַצִּיעַ","lehatsi'a","to suggest, to offer",["מַצִּיעַ","מַצִּיעָה","מַצִּיעִים","מַצִּיעוֹת"],["matsi'a","matsi'a","matsi'im","matsi'ot"],"suggest","suggests")
VP(39.5,"לְהַפְעִיל","lehaf'il","to switch on, to operate",["מַפְעִיל","מַפְעִילָה","מַפְעִילִים","מַפְעִילוֹת"],["maf'il","maf'ila","maf'ilim","maf'ilot"],"switch on","switches on")
VP(39.5,"לְהַדְפִּיס","lehadpis","to print",["מַדְפִּיס","מַדְפִּיסָה","מַדְפִּיסִים","מַדְפִּיסוֹת"],["madpis","madpisa","madpisim","madpisot"],"print","prints")
VP(39.5,"לְהַצְחִיק","lehatschik","to make (someone) laugh",["מַצְחִיק","מַצְחִיקָה","מַצְחִיקִים","מַצְחִיקוֹת"],["matschik","matschika","matschikim","matschikot"],"make laugh","makes laugh; funny")
VP(39.5,"לְהַתְאִים","lehat'im","to suit, to fit",["מַתְאִים","מַתְאִימָה","מַתְאִימִים","מַתְאִימוֹת"],["mat'im","mat'ima","mat'imim","mat'imot"],"suit","suits")
VP(39.5,"לְהַקְלִיט","lehaklit","to record",["מַקְלִיט","מַקְלִיטָה","מַקְלִיטִים","מַקְלִיטוֹת"],["maklit","maklita","maklitim","maklitot"],"record","records")
add({"שִׁיר":("shir","a song",39.5),"קוֹל":("kol","a voice",39.5),"הַקּוֹל":("hakol","the voice",39.5,"קוֹל"),"הַתְּמוּנוֹת":("hatmunot","the pictures",39.5,"תְּמוּנָה")})
L(39.5,"The מרגיש family: suggest, suit, record","מציע, מתאים, מקליט","Suggest, switch on, print, make laugh, suit, record.",
 ["לְהַצִּיעַ","לְהַפְעִיל","לְהַדְפִּיס","לְהַצְחִיק","לְהַתְאִים","לְהַקְלִיט","שִׁיר","קוֹל"],
 ["Six more verbs in the [[מַרְגִּישׁ]] family: [[מַצִּיעַ]], [[מַתְאִים]], [[מַצְחִיק]].",
  "[[מַתְאִים לִי]] = it suits me, it works for me: [[בְּשֶׁבַע מַתְאִים לִי.]]",
  "[[מַצְחִיק]] = makes you laugh. [[אַתָּה מַצְחִיק!]] = You're funny!",
  "[[מַצִּיעַ]] = suggest, offer. [[מַקְלִיט]] = record."],
 [("דוד","מִיכַל, אֲנִי מַצִּיעַ מַשֶּׁהוּ.","Michal, I have a suggestion."),("מיכל","מָה אַתָּה מַצִּיעַ?","What do you suggest?"),("דוד","אֲנַחְנוּ מַקְלִיטִים שִׁיר בְּעִבְרִית!","We record a song in Hebrew!"),("מיכל","אֲנִי? לָשִׁיר?","Me? Sing?"),("דוד","כֵּן! הַקּוֹל שֶׁלָּךְ מַתְאִים.","Yes! Your voice is just right."),("מיכל","אַתָּה מַצְחִיק! טוֹב, אֲנִי מִצְטָרֶפֶת.","You're funny! OK, I'm in.")],
 [("מָה דָּוִד מַצִּיעַ?","What does David suggest?","לְהַקְלִיט שִׁיר בְּעִבְרִית.","To record a song in Hebrew."),
  ("מִיכַל מִצְטָרֶפֶת?","Is Michal joining?","כֵּן, הִיא מִצְטָרֶפֶת.","Yes, she's joining."),
  ("מָה אַתָּה מַצִּיעַ לַעֲשׂוֹת בָּעֶרֶב? // מָה אַתְּ מַצִּיעָה לַעֲשׂוֹת בָּעֶרֶב?","What do you suggest doing in the evening?","לָלֶכֶת לַקּוֹלְנוֹעַ.","Going to the cinema."),
  ("מִי מַצְחִיק אוֹתְךָ? // מִי מַצְחִיק אוֹתָךְ?","Who makes you laugh?","הַחֲבֵרִים שֶׁלִּי.","My friends."),
  ("בְּשֶׁבַע מַתְאִים לְךָ? // בְּשֶׁבַע מַתְאִים לָךְ?","Does seven work for you?","כֵּן, מַתְאִים לִי.","Yes, it works for me."),
  ("אַתָּה מַדְפִּיס אֶת הַמִּלִּים הַחֲדָשׁוֹת? // אַתְּ מַדְפִּיסָה אֶת הַמִּלִּים הַחֲדָשׁוֹת?","Do you print the new words?","לֹא, אֲנִי רוֹשֵׁם. // לֹא, אֲנִי רוֹשֶׁמֶת.","No, I write them down."),
  ("מִי מַפְעִיל אֶת הַמַּזְגָן?","Who switches on the air conditioner?","אַבָּא, תָּמִיד.","Dad, always."),
  ("אַתֶּם מַקְלִיטִים אֶת הַשִּׁיעוּר?","Do you (all) record the lesson?","כֵּן, וַאֲנַחְנוּ שׁוֹמְעִים אוֹתוֹ בַּבַּיִת.","Yes, and we listen to it at home.")],
 [("What do you suggest?","מָה אַתָּה מַצִּיעַ?"),("Does seven work for you?","בְּשֶׁבַע מַתְאִים לְךָ?"),("Are you recording?","אַתָּה מַקְלִיט?")],
 [("Seven works for me.","בְּשֶׁבַע מַתְאִים לִי."),("You're funny!","אַתָּה מַצְחִיק! // אַתְּ מַצְחִיקָה!"),("We're recording a song.","אֲנַחְנוּ מַקְלִיטִים שִׁיר."),("She suggests a trip.","הִיא מַצִּיעָה טִיּוּל."),("He's printing the pictures.","הוּא מַדְפִּיס אֶת הַתְּמוּנוֹת.")],
 tbl=[("לְהַתְאִים","ת-א-ם",["מַתְאִים","מַתְאִימָה","מַתְאִימִים","מַתְאִימוֹת"])],
 cj=[("לְהַצִּיעַ · הוּא","הוּא מַצִּיעַ"),("לְהַצִּיעַ · אֲנַחְנוּ","אֲנַחְנוּ מַצִּיעִים"),("לְהַפְעִיל · הִיא","הִיא מַפְעִילָה"),("לְהַדְפִּיס · הֵם","הֵם מַדְפִּיסִים"),("לְהַצְחִיק · אַתָּה","אַתָּה מַצְחִיק"),("לְהַצְחִיק · אַתְּ","אַתְּ מַצְחִיקָה"),("לְהַתְאִים · הֵן","הֵן מַתְאִימוֹת"),("לְהַקְלִיט · אֲנִי (a woman)","אֲנִי מַקְלִיטָה"),("לְהַקְלִיט · אַתֶּם","אַתֶּם מַקְלִיטִים"),("לְהַתְאִים · הוּא","הוּא מַתְאִים")],u=6,id="spv15")

# ===== 40.2 · the מתקשר family, more verbs (3) =====
VP(40.2,"לְהִתְכּוֹנֵן","lehitkonen","to get ready, to prepare",["מִתְכּוֹנֵן","מִתְכּוֹנֶנֶת","מִתְכּוֹנְנִים","מִתְכּוֹנְנוֹת"],["mitkonen","mitkonenet","mitkonenim","mitkonenot"],"get ready","gets ready")
VP(40.2,"לְהִתְעוֹרֵר","lehit'orer","to wake up",["מִתְעוֹרֵר","מִתְעוֹרֶרֶת","מִתְעוֹרְרִים","מִתְעוֹרְרוֹת"],["mit'orer","mit'oreret","mit'orerim","mit'orerot"],"wake up","wakes up")
VP(40.2,"לְהִתְגַּלֵּחַ","lehitgale'ach","to shave",["מִתְגַּלֵּחַ","מִתְגַּלַּחַת","מִתְגַּלְּחִים","מִתְגַּלְּחוֹת"],["mitgale'ach","mitgalachat","mitgalchim","mitgalchot"],"shave","shaves")
VP(40.2,"לְהִתְאַמֵּץ","lehit'amets","to make an effort",["מִתְאַמֵּץ","מִתְאַמֶּצֶת","מִתְאַמְּצִים","מִתְאַמְּצוֹת"],["mit'amets","mit'ametset","mit'amtsim","mit'amtsot"],"make an effort","makes an effort")
VP(40.2,"לְהִתְבַּלְבֵּל","lehitbalbel","to get confused, to mix up",["מִתְבַּלְבֵּל","מִתְבַּלְבֶּלֶת","מִתְבַּלְבְּלִים","מִתְבַּלְבְּלוֹת"],["mitbalbel","mitbalbelet","mitbalblim","mitbalblot"],"get confused","gets confused")
VP(40.2,"לְהִתְגַּעְגֵּעַ","lehitga'age'a","to miss (someone)",["מִתְגַּעְגֵּעַ","מִתְגַּעְגַּעַת","מִתְגַּעְגְּעִים","מִתְגַּעְגְּעוֹת"],["mitga'age'a","mitga'aga'at","mitga'agim","mitga'agot"],"miss","misses")
VP(40.2,"לְהִתְיַישֵּׁב","lehityashev","to sit down",["מִתְיַישֵּׁב","מִתְיַישֶּׁבֶת","מִתְיַישְּׁבִים","מִתְיַישְּׁבוֹת"],["mityashev","mityashevet","mityashvim","mityashvot"],"sit down","sits down")
VP(40.2,"לְהִתְעַיֵּף","lehit'ayef","to get tired",["מִתְעַיֵּף","מִתְעַיֶּפֶת","מִתְעַיְּפִים","מִתְעַיְּפוֹת"],["mit'ayef","mit'ayefet","mit'ayfim","mit'ayfot"],"get tired","gets tired")
add({"בֵּין":("bein","between",40.2),"פְּעָלִים":("pe'alim","verbs",40.2),"הַפְּעָלִים":("hape'alim","the verbs",40.2,"פְּעָלִים"),"הַמִּשְׁפָּחוֹת":("hamishpachot","the families",40.2,"מִשְׁפָּחָה"),
"לַמִּשְׁפָּחָה@miss":("lamishpacha","the family (מִתְגַּעְגֵּעַ לְ… = miss)",40.2,"מִשְׁפָּחָה")})
L(40.2,"The מתקשר family: wake up, get ready, miss","מתעורר, מתכונן, מתגעגע","Get ready, wake up, shave, make an effort, get confused, miss, sit down, get tired.",
 ["לְהִתְכּוֹנֵן","לְהִתְעוֹרֵר","לְהִתְגַּלֵּחַ","לְהִתְאַמֵּץ","לְהִתְבַּלְבֵּל","לְהִתְגַּעְגֵּעַ","לְהִתְיַישֵּׁב","לְהִתְעַיֵּף","בֵּין","פְּעָלִים"],
 ["Eight more verbs in the [[מִתְקַשֵּׁר]] family: [[מִתְכּוֹנֵן]], [[מִתְעוֹרֵר]], [[מִתְעַיֵּף]].",
  "[[מִתְכּוֹנֵן]] and [[מִתְעוֹרֵר]] have a long <b>o</b>, but the endings are the same: [[מִתְעוֹרֶרֶת]], [[מִתְעוֹרְרִים]].",
  "[[מִתְגַּעְגֵּעַ לְ…]] = miss someone: [[אֲנִי מִתְגַּעְגֵּעַ לַמִּשְׁפָּחָה@miss.]]",
  "[[מִתְבַּלְבֵּל]] = get confused, mix things up. [[מִתְאַמֵּץ]] = make an effort."],
 [("דנה","יוֹסִי, אַתָּה מִתְכּוֹנֵן לַמִּבְחָן@for?","Yossi, are you getting ready for the test?"),("יוסי","כֵּן, אֲנִי מִתְעוֹרֵר כָּל יוֹם בְּשֵׁשׁ וְלוֹמֵד.","Yes, I wake up every day at six and study."),("דנה","וְאַתָּה לֹא מִתְעַיֵּף?","And you don't get tired?"),("יוסי","קְצָת. אֲבָל אֲנִי מִתְאַמֵּץ.","A little. But I'm making an effort."),("דנה","וּמָה קָשֶׁה לְךָ?","And what's hard for you?"),("יוסי","אֲנִי מִתְבַּלְבֵּל בֵּין הַמִּשְׁפָּחוֹת שֶׁל הַפְּעָלִים!","I mix up the verb families!")],
 [("יוֹסִי מִתְכּוֹנֵן לַמִּבְחָן@for?","Is Yossi getting ready for the test?","כֵּן, כָּל יוֹם.","Yes, every day."),
  ("מָתַי יוֹסִי מִתְעוֹרֵר?","When does Yossi wake up?","בְּשֵׁשׁ.","At six."),
  ("מָה קָשֶׁה לְיוֹסִי?","What's hard for Yossi?","הוּא מִתְבַּלְבֵּל בֵּין הַמִּשְׁפָּחוֹת שֶׁל הַפְּעָלִים.","He mixes up the verb families."),
  ("מָתַי אַתָּה מִתְעוֹרֵר בַּבֹּקֶר? // מָתַי אַתְּ מִתְעוֹרֶרֶת בַּבֹּקֶר?","When do you wake up in the morning?","בְּשֶׁבַע.","At seven."),
  ("אַתָּה מִתְגַּעְגֵּעַ לַמִּשְׁפָּחָה@miss? // אַתְּ מִתְגַּעְגַּעַת לַמִּשְׁפָּחָה@miss?","Do you miss your family?","כֵּן, מְאוֹד.","Yes, very much."),
  ("הוּא מִתְגַּלֵּחַ כָּל בֹּקֶר?","Does he shave every morning?","לֹא, רַק בְּשִׁישִׁי.","No, only on Friday."),
  ("אֵיפֹה הֵם מִתְיַישְּׁבִים?","Where are they sitting down?","מוּל הַיָּם.","Facing the sea."),
  ("אַתָּה מִתְעַיֵּף מַהֵר? // אַתְּ מִתְעַיֶּפֶת מַהֵר?","Do you get tired quickly?","לֹא, אֲנִי מִתְאַמֵּן הַרְבֵּה. // לֹא, אֲנִי מִתְאַמֶּנֶת הַרְבֵּה.","No, I work out a lot.")],
 [("When do you wake up?","מָתַי אַתָּה מִתְעוֹרֵר?"),("Do you miss your family?","אַתָּה מִתְגַּעְגֵּעַ לַמִּשְׁפָּחָה@miss?"),("Are you getting ready for the test?","אַתָּה מִתְכּוֹנֵן לַמִּבְחָן@for?")],
 [("I'm getting ready for the test.","אֲנִי מִתְכּוֹנֵן לַמִּבְחָן@for. // אֲנִי מִתְכּוֹנֶנֶת לַמִּבְחָן@for."),("She wakes up at six.","הִיא מִתְעוֹרֶרֶת בְּשֵׁשׁ."),("We're sitting down facing the sea.","אֲנַחְנוּ מִתְיַישְּׁבִים מוּל הַיָּם."),("He's making an effort.","הוּא מִתְאַמֵּץ."),("Sometimes I get confused.","לִפְעָמִים אֲנִי מִתְבַּלְבֵּל. // לִפְעָמִים אֲנִי מִתְבַּלְבֶּלֶת.")],
 tbl=[("לְהִתְעוֹרֵר","ע-ו-ר",["מִתְעוֹרֵר","מִתְעוֹרֶרֶת","מִתְעוֹרְרִים","מִתְעוֹרְרוֹת"])],
 cj=[("לְהִתְכּוֹנֵן · הִיא","הִיא מִתְכּוֹנֶנֶת"),("לְהִתְעוֹרֵר · אֲנַחְנוּ","אֲנַחְנוּ מִתְעוֹרְרִים"),("לְהִתְגַּלֵּחַ · הוּא","הוּא מִתְגַּלֵּחַ"),("לְהִתְאַמֵּץ · אַתְּ","אַתְּ מִתְאַמֶּצֶת"),("לְהִתְבַּלְבֵּל · הֵם","הֵם מִתְבַּלְבְּלִים"),("לְהִתְגַּעְגֵּעַ · אֲנִי (a woman)","אֲנִי מִתְגַּעְגַּעַת"),("לְהִתְיַישֵּׁב · אַתָּה","אַתָּה מִתְיַישֵּׁב"),("לְהִתְעַיֵּף · הֵן","הֵן מִתְעַיְּפוֹת"),("לְהִתְיַישֵּׁב · אַתֶּם","אַתֶּם מִתְיַישְּׁבִים"),("לְהִתְעַיֵּף · הוּא","הוּא מִתְעַיֵּף")],u=6,id="spv16")

# ===== 40.7 · the נכנס family, more verbs (2) =====
VP(40.7,"לְהֵיעָלֵם","lehe'alem","to disappear, to go missing",["נֶעֱלָם","נֶעֱלֶמֶת","נֶעֱלָמִים","נֶעֱלָמוֹת"],["ne'elam","ne'elemet","ne'elamim","ne'elamot"],"disappear","disappears")
VP(40.7,"לְהִיסָּגֵר","lehisager","to close (by itself)",["נִסְגָּר","נִסְגֶּרֶת","נִסְגָּרִים","נִסְגָּרוֹת"],["nisgar","nisgeret","nisgarim","nisgarot"],"close","closes")
VP(40.7,"לְהִימָּשֵׁךְ","lehimashech","to last, to go on",["נִמְשָׁךְ","נִמְשֶׁכֶת","נִמְשָׁכִים","נִמְשָׁכוֹת"],["nimshach","nimshechet","nimshachim","nimshachot"],"last","lasts")
VP(40.7,"לְהִיבָּדֵק","lehibadek","to be checked, to get checked",["נִבְדָּק","נִבְדֶּקֶת","נִבְדָּקִים","נִבְדָּקוֹת"],["nivdak","nivdeket","nivdakim","nivdakot"],"get checked","gets checked")
VP(40.7,"לְהִיפָּתַח","lehipatach","to open (by itself)",["נִפְתָּח","נִפְתַּחַת","נִפְתָּחִים","נִפְתָּחוֹת"],["niftach","niftachat","niftachim","niftachot"],"open","opens")
L(40.7,"The נכנס family: open, close, last","נפתח, נסגר, נמשך","Disappear, close, last, get checked, open.",
 ["לְהֵיעָלֵם","לְהִיסָּגֵר","לְהִימָּשֵׁךְ","לְהִיבָּדֵק","לְהִיפָּתַח"],
 ["Five more verbs in the [[נִכְנָס]] family. Many of them are about things, not people: [[הַחֲנוּת נִפְתַּחַת]], [[הַשִּׁיעוּר נִמְשָׁךְ]].",
  "The same root, two families: <b>pote'ach</b> = you open something. [[נִפְתָּח]] = something opens.",
  "With ע the start is <b>ne-</b>: [[נֶעֱלָם]] = disappear, go missing.",
  "[[כַּמָּה זְמַן הַסֶּרֶט נִמְשָׁךְ?]] = How long does the movie last?"],
 [("מיכל","דָּוִד, מָתַי הַחֲנוּת נִפְתַּחַת?","David, when does the shop open?"),("דוד","בְּשָׁעָה תֵּשַׁע, וְהִיא נִסְגֶּרֶת בְּשֶׁבַע.","At nine, and it closes at seven."),("מיכל","וְהַשִּׁיעוּר? כַּמָּה זְמַן הוּא נִמְשָׁךְ?","And the lesson? How long does it last?"),("דוד","שָׁעָה וָחֵצִי.","An hour and a half."),("מיכל","אוֹי, הַמַּפְתֵּחַ שֶׁלִּי נֶעֱלָם!".replace("אוֹי, ",""),"My key is gone!"),("דוד","עוֹד פַּעַם?","Again?")],
 [("מָתַי הַחֲנוּת נִפְתַּחַת?","When does the shop open?","בְּשָׁעָה תֵּשַׁע.","At nine."),
  ("מָתַי הִיא נִסְגֶּרֶת?","When does it close?","בְּשֶׁבַע.","At seven."),
  ("כַּמָּה זְמַן הַשִּׁיעוּר נִמְשָׁךְ?","How long does the lesson last?","שָׁעָה וָחֵצִי.","An hour and a half."),
  ("מָה נֶעֱלָם?","What's gone missing?","הַמַּפְתֵּחַ שֶׁל מִיכַל.","Michal's key."),
  ("כַּמָּה זְמַן הַסֶּרֶט נִמְשָׁךְ?","How long does the movie last?","שְׁתֵּי שָׁעוֹת.","Two hours."),
  ("מָתַי הַסּוּפֶּר לְיַד הַבַּיִת שֶׁלְּךָ נִסְגָּר? // מָתַי הַסּוּפֶּר לְיַד הַבַּיִת שֶׁלָּךְ נִסְגָּר?","When does the supermarket near your home close?","בְּעֶשֶׂר בַּלַּיְלָה@at.","At ten at night."),
  ("הָאוֹטוֹ נִבְדָּק הַיּוֹם?","Is the car getting checked today?","כֵּן, בַּבֹּקֶר.","Yes, in the morning."),
  ("לָמָּה הַכֶּלֶב נֶעֱלָם?","Why does the dog keep disappearing?","כִּי הוּא מְחַפֵּשׂ אוֹכֶל.","Because he's looking for food.")],
 [("When does the shop open?","מָתַי הַחֲנוּת נִפְתַּחַת?"),("How long does the lesson last?","כַּמָּה זְמַן הַשִּׁיעוּר נִמְשָׁךְ?"),("When does it close?","מָתַי זֶה נִסְגָּר?")],
 [("The shop opens at nine.","הַחֲנוּת נִפְתַּחַת בְּשָׁעָה תֵּשַׁע."),("The lesson lasts an hour.","הַשִּׁיעוּר נִמְשָׁךְ שָׁעָה."),("My key is gone!","הַמַּפְתֵּחַ שֶׁלִּי נֶעֱלָם!"),("The museum closes at five.","הַמּוּזֵיאוֹן נִסְגָּר בְּחָמֵשׁ."),("The car is getting checked.","הָאוֹטוֹ נִבְדָּק.")],
 tbl=[("לְהִיסָּגֵר","ס-ג-ר",["נִסְגָּר","נִסְגֶּרֶת","נִסְגָּרִים","נִסְגָּרוֹת"])],
 cj=[("לְהֵיעָלֵם · הוּא","הוּא נֶעֱלָם"),("לְהֵיעָלֵם · הִיא","הִיא נֶעֱלֶמֶת"),("לְהִיסָּגֵר · הַחֲנוּת","הַחֲנוּת נִסְגֶּרֶת"),("לְהִיסָּגֵר · הַמּוּזֵיאוֹן","הַמּוּזֵיאוֹן נִסְגָּר"),("לְהִימָּשֵׁךְ · הַשִּׁיעוּר","הַשִּׁיעוּר נִמְשָׁךְ"),("לְהִיבָּדֵק · אֲנִי (a woman)","אֲנִי נִבְדֶּקֶת"),("לְהִיבָּדֵק · הֵם","הֵם נִבְדָּקִים"),("לְהִיפָּתַח · הַחֲנוּת","הַחֲנוּת נִפְתַּחַת"),("לְהִיפָּתַח · הַמּוּזֵיאוֹן","הַמּוּזֵיאוֹן נִפְתָּח"),("לְהֵיעָלֵם · הֵן","הֵן נֶעֱלָמוֹת")],u=6,id="spv17")
