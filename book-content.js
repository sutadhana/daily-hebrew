// The Daily Hebrew Book: hand-written chapters (explanations and exercises).
// Text format: {עברית|translit|meaning} = a tappable Hebrew word with its own note, {עברית} = tappable, looked up in the app's dictionary.
// Exercise rows:  mc: English | Hebrew with ____ | answer | wrong; wrong | why
//                 pick: Hebrew | answer | wrong; wrong | why          (plain: the Hebrew is shown without transliteration)
//                 build: English | answer // other accepted answer | trap; trap
//                 flip: first sentence | second sentence | English
const BKC = {

/* ------------------------------------------------------------------ */
alef: { t: "The alphabet", he: "א ב ג", sub: "22 letters, learned through real words.",
 learn: [
  ["p", "Hebrew is written from right to left. It has 22 letters, and they are all consonants. There are no capital letters."],
  ["p", "The vowels are small dots and lines around the letters. In this app you can switch them on and off with the <b>Vowels</b> switch."],
  ["p", "Each letter below comes with a few words. The words use only letters you have already met, so from the second letter on, you are reading real Hebrew. The new letter is in gold. After every few letters there is a short reading break."],
  ["ab", `א||alef|silent|אֲנִי|ani|I
ב||bet|b or v|בָּא|ba|comes (m.)|אַבָּא|aba|dad
ג||gimel|g, as in "good"|גַּב|gav|back (of the body)|גַּג|gag|roof
ד||dalet|d|בֶּגֶד|beged|a piece of clothing|אֶגֶד|eged|Egged (the bus company)
ה||hey|a, like the A in ABC|בָּאָה|ba'a|comes (f.)|הַבָּא|haba|the next|אַהֲבָה|ahava|love|הַגַּג|hagag|the roof
ו||vav|v, o or u|דּוֹד|dod|uncle|דּוֹדָה|doda|aunt|הוּא|hu|he|אוֹ|o|or|אוֹהֵב|ohev|loves (m.)|וְהָאַבָּא|veha'aba|and the dad
ז||zayin|z|זֶה|ze|this (m.)|אָז|az|then, so|זָז|zaz|moves (m.)|זָזָה|zaza|moves (f.)
ח||chet|ch, as in "Bach"|אָח|ach|brother|חַג|chag|holiday|חָגַג|chagag|he celebrated|חָגְגָה|chagega|she celebrated
ט||tet|t|טוֹב|tov|good (m.)|טוֹבָה|tova|good (f.)|בֶּטַח|betach|sure!|בָּטוּחַ|batu'ach|sure, safe
י||yod|y, or the vowel i|הִיא|hi|she|חַי|chai|alive|הָיָה|haya|he was|הֵי|hey|hey!|אֵיזֶה|eize|which (m.)
כ|ך|kaf|k or ch|כִּי|ki|because|כָּךְ|kach|so, this way|חִיּוּךְ|chiyuch|a smile|כּוֹחַ|ko'ach|strength
ל||lamed|l|אֲבָל|aval|but|לֹא|lo|no, not|לִי|li|to me|לְךָ|lecha|to you (to a man)|לָךְ|lach|to you (to a woman)|לָבוֹא|lavo|to come|לֶאֱהוֹב|le'ehov|to love
מ|ם|mem|m|אִמָּא|ima|mom|מָה|ma|what|מַיִם|mayim|water|יָם|yam|sea|יוֹם|yom|day|חַם|cham|hot
נ|ן|nun|n|כֵּן|ken|yes|נָכוֹן|nachon|right, true|מֵבִין|mevin|understands (m.)|מְבִינָה|mevina|understands (f.)
ס||samech|s|כּוֹס|kos|a cup, a glass|טָס|tas|flies (m.)|מָטוֹס|matos|an airplane|טַיָּס|tayas|a pilot|חַסָּה|chasa|lettuce
ע||ayin|silent|עִם|im|with|עָנִי|ani|poor|טַעַם|ta'am|taste|טָעִים|ta'im|tasty|טוֹעֵם|to'em|tastes (m.)
פ|ף|pe|p or f|פֹּה|po|here|יָפֶה|yafe|beautiful (m.)|סוֹף|sof|end|פַּחַד|pachad|fear|מְפַחֵד|mefached|is afraid (m.)
צ|ץ|tsadi|ts, as in "cats"|עֵץ|ets|a tree|צֶמַח|tsemach|a plant|יוֹצֵא|yotse|goes out (m.)|מְצוּיָּן|metsuyan|excellent
ק||kuf|k|קַל|kal|easy|קַיִץ|kayits|summer|קָם|kam|gets up (m.)|קָמָה|kama|gets up (f.)|לָקוּם|lakum|to get up
ר||resh|r|רוֹצֶה|rotse|wants (m.)|רוֹצָה|rotsa|wants (f.)|אוֹמֵר|omer|says (m.)|קוֹרֵא|kore|reads (m.)
ש||shin|sh, or s with the dot on the left|שָׁלוֹם|shalom|hello, peace|יֵשׁ|yesh|there is|שְׁאֵלָה|she'ela|a question|לִשְׁאוֹל|lish'ol|to ask
ת||tav|t|תּוֹדָה|toda|thank you|בַּיִת|bayit|a house, home|אַתָּה|ata|you (to a man)|אַתְּ|at|you (to a woman)`],
  ["rule", "Good to know", "Five letters change shape at the end of a word", [
   ["tbl", "", `כ ← ך|final kaf|{כָּךְ|kach|so, this way}
מ ← ם|final mem|{יוֹם|yom|day}
נ ← ן|final nun|{כֵּן|ken|yes}
פ ← ף|final pe|{סוֹף|sof|end}
צ ← ץ|final tsadi|{עֵץ|ets|a tree}`, "letters"]
  ]],
  ["more", "letters that look alike", [
   ["p", "These letters are easy to mix up at first. Look at the small difference."],
   ["pills", `ב · כ · נ|ב has a small tail at the bottom right. כ is round. נ is narrow.
ה · ח · ת|ה is open at the top left. ח is closed. ת has a small foot on the left.
ד · ר|ד has a sharp corner. ר is round.
ו · ז · ן|ו is a plain line. ז has a small head. ן goes down below the line.
ך · ן|Both go down below the line. ך has a roof.
ס · ם|ס is round. ם is square.`]
  ]],
  ["more", "letters that share a sound", [
   ["p", "Three letters have two sounds each: ב is b or v, כ is k or ch, and פ is p or f. At the beginning of a word they are usually b, k and p."],
   ["p", "And some sounds have two letters. You learn the spelling word by word, like <i>see</i> and <i>sea</i> in English."],
   ["pills", `ט · ת|both sound like t
כ · ק|both can sound like k
ח · כ|both can sound like ch
ס · ש|both can sound like s
א · ע|both are silent
ב · ו|both can sound like v`]
  ]]
 ],
 secs: [
  { t: "Which sound?", lead: "Look at the letter and choose its sound.", type: "pick", plain: 1, rows: `ש|sh or s|ch; ts|The dot on the right makes it sh, the dot on the left makes it s.
ל|l|r; n|ל is the tallest letter. It rises above the line.
ח|ch|h; t|ח sounds like the ch in "Bach".
מ|m|s; t|
ר|r|d; k|ר is round at the corner. ד has a sharp corner.
צ|ts|z; s|
ד|d|r; ch|
נ|n|g; v|
ק|k|p; h|ק goes down below the line.
ג|g|n; z|
ז|z|v; n|
פ|p or f|b or v; k or ch|` },
  { t: "Which letter is it?", lead: "These letters look alike. Choose the name.", type: "pick", plain: 1, rows: `ה|hey|chet; tav|ה is open at the top left.
ח|chet|hey; tav|ח is closed all around the top.
ת|tav|hey; chet|ת has a small foot on the left.
ד|dalet|resh; kaf|ד has a sharp corner.
ר|resh|dalet; vav|ר is round at the corner.
ב|bet|kaf; nun|ב has a small tail at the bottom right.
כ|kaf|bet; nun|כ is round, with no tail.
ו|vav|zayin; final nun|ו is a plain line.
ז|zayin|vav; final nun|ז has a small head.
ס|samech|final mem; tet|ס is round.
ם|final mem|samech; tet|ם is square.` },
  { t: "Final letters", lead: "Which letter is this, when it stands at the end of a word?", type: "pick", plain: 1, rows: `ם|מ|ס; ט|
ן|נ|ו; ז|
ך|כ|ד; ר|
ף|פ|ק; כ|
ץ|צ|ע; ש|` },
  { t: "Read the word", lead: "Read the Hebrew word and choose how it sounds.", type: "pick", plain: 1, rows: `אבא|aba|ava; ebo|dad
דוד|dod|dad; dud|uncle
אהבה|ahava|ohava; ahiva|love
חג|chag|hag; chug|holiday
טוב|tov|tuv; tav|good
מים|mayim|mim; yamim|water
כן|ken|kan; chen|yes
מטוס|matos|metos; matus|an airplane
טעים|ta'im|tamim; te'em|tasty
יפה|yafe|yofi; yefa|beautiful
קיץ|kayits|kits; kayats|summer
שלום|shalom|shalem; salim|hello, peace
תודה|toda|tuda; tova|thank you` }
 ] },

/* ------------------------------------------------------------------ */
pron: { t: "I, you, he, she", he: "אני · אתה · את", sub: "The pronouns, and why Hebrew has no “am / is / are”.",
 learn: [
  ["tbl", "The pronouns", `אני|ani|I
אתה|ata|you (to a man)
את|at|you (to a woman)
הוא|hu|he
היא|hi|she
אנחנו|anachnu|we
אתם|atem|you (to a group)
אתן|aten|you (to a group of women)
הם|hem|they
הן|hen|they (women only)`],
  ["p", "Hebrew has no word for <i>am</i>, <i>is</i> or <i>are</i>, and no <i>a</i>. Just put the two words together."],
  ["ex", `אני דנה|I am Dana
הוא מורה|He is a teacher
אנחנו חברים|We are friends
הם בבית|They are at home`],
  ["rule", "Good to know", "“You” depends on who you talk to", [
   ["p", "Say {אתה|ata|you, to a man} to a man, and {את|at|you, to a woman} to a woman."],
   ["p", "A mixed group is masculine: {אתם|atem|you, to a group} and {הם|hem|they}."]
  ]]
 ],
 secs: [
  { t: "Who is it?", lead: "Read the English and choose the right pronoun.", type: "mc", rows: `She is a teacher.|____ מורה.|היא|הוא; את; הן|she → היא
We are at home.|____ בבית.|אנחנו|אתם; הם; אני|we → אנחנו
Are you from Israel? (to a man)|____ מישראל?|אתה|את; הוא; אתם|you, to a man → אתה
They are friends.|____ חברים.|הם|הן; אתם; הוא|they → הם
I am tired. (a woman speaking)|____ עייפה.|אני|את; היא; אנחנו|I → אני. It is the same word for a man and for a woman.
Are you a student? (to a woman)|____ סטודנטית?|את|אתה; היא; אתן|you, to a woman → את
He is a doctor.|____ רופא.|הוא|היא; אתה; הם|he → הוא
You are in Tel Aviv. (to a group)|____ בתל אביב.|אתם|אנחנו; הם; אתה|you, to a group → אתם
They are sisters.|____ אחיות.|הן|הם; אתן; היא|they, women only → הן` },
  { t: "What does it mean?", lead: "Read the Hebrew and choose the English.", type: "pick", rows: `אנחנו מחיפה|We are from Haifa|They are from Haifa; You are from Haifa; I am from Haifa|
הוא לא בבית|He is not at home|She is not at home; I am not at home; They are not at home|
את מוכנה?|Are you ready? (to a woman)|Is she ready?; Are you ready? (to a man); Are they ready?|מוכנה is the feminine form, so it is את.
הם בעבודה|They are at work|We are at work; He is at work; You are at work|
אני רעב|I am hungry|He is hungry; You are hungry; We are hungry|
אתם עייפים?|Are you tired? (to a group)|Are they tired?; Are we tired?; Are you tired? (to a man)|` },
  { t: "Build the sentence", lead: "Tap the words in the right order. Some words are traps.", type: "build", rows: `I am from Israel.|אני מישראל|אתה; הוא
She is at work.|היא בעבודה|הוא; בבית
We are friends.|אנחנו חברים|הם; חבר
Are you ready? (to a man)|אתה מוכן?|את; מוכנה
They are at home.|הם בבית|הן; אנחנו` }
 ] },

/* ------------------------------------------------------------------ */
gender: { t: "Masculine, feminine and plural", he: "ילד · ילדה · ילדים", sub: "Every noun has a gender, even a table.",
 learn: [
  ["p", "Every Hebrew noun is masculine or feminine. Things too."],
  ["p", "The ending usually tells you. A noun that ends in ־ה or ־ת is feminine. Other nouns are masculine."],
  ["ex", `ילד|a boy · masculine
ילדה|a girl · feminine
ספר|a book · masculine
מכונית|a car · feminine`],
  ["p", "For <i>many</i>, a masculine noun adds ־ים, and a feminine noun adds ־ות."],
  ["tbl", "One and many", `ילד ← ילדים|yeled ← yeladim|boy, child → children
ספר ← ספרים|sefer ← sfarim|book → books
חבר ← חברים|chaver ← chaverim|friend → friends
ילדה ← ילדות|yalda ← yeladot|girl → girls
חברה ← חברות|chavera ← chaverot|friend (f.) → friends (f.)
מכונית ← מכוניות|mechonit ← mechoniyot|car → cars`, "pairs"],
  ["rule", "Good to know", "The adjective copies the noun", [
   ["p", "An adjective comes after the noun and takes the same ending."],
   ["ex", `ילד טוב|a good boy
ילדה טובה|a good girl
ילדים טובים|good boys
ילדות טובות|good girls`]
  ]],
  ["more", "a few common exceptions", [
   ["p", "Some very common words don't follow the ending. You learn them one by one."],
   ["p", "<b>Feminine, without a feminine ending:</b> {עיר|ir|city (f.)}, {ארץ|erets|country (f.)}, {כוס|kos|glass, cup (f.)}, {יד|yad|hand (f.)}."],
   ["p", "<b>Masculine, although they look feminine:</b> {לילה|laila|night (m.)}, {בית|bayit|house (m.)}."],
   ["p", "<b>Masculine, with a plural in ־ות:</b> {שולחנות|shulchanot|tables (m.)}, {רחובות|rechovot|streets (m.)}, {מקומות|mekomot|places (m.)}."],
   ["p", "<b>Feminine, with a plural in ־ים:</b> {שנים|shanim|years (f.)}, {מילים|milim|words (f.)}, {נשים|nashim|women}."],
   ["p", "The adjective follows the real gender:"],
   ["ex", `שולחנות גדולים|big tables
שנים טובות|good years
עיר גדולה|a big city
לילה טוב|good night`]
  ]]
 ],
 secs: [
  { t: "Masculine or feminine?", lead: "Look at the ending.", type: "pick", rows: `ספר|masculine|feminine|No feminine ending → masculine.
מכונית|feminine|masculine|Ends in ־ת → feminine.
משפחה|feminine|masculine|Ends in ־ה → feminine.
שולחן|masculine|feminine|No feminine ending → masculine.
דלת|feminine|masculine|Ends in ־ת → feminine.
חבר|masculine|feminine|No feminine ending → masculine.
ילדה|feminine|masculine|Ends in ־ה → feminine.
חלון|masculine|feminine|No feminine ending → masculine.
דירה|feminine|masculine|Ends in ־ה → feminine.
יום|masculine|feminine|No feminine ending → masculine.` },
  { t: "One → many", lead: "Choose the plural.", type: "mc", nohw: 1, rows: `children|ילד ← ____|ילדים|ילדות; ילדה|Masculine → ־ים
friends (women)|חברה ← ____|חברות|חברים; חברה|Feminine → ־ות
books|ספר ← ____|ספרים|ספרות; ספרה|Masculine → ־ים
cars|מכונית ← ____|מכוניות|מכוניתים; מכונים|Feminine → ־ות
friends|חבר ← ____|חברים|חברות; חברה|Masculine → ־ים
girls|ילדה ← ____|ילדות|ילדים; ילדה|Feminine → ־ות
apartments|דירה ← ____|דירות|דירים; דירה|Feminine → ־ות
lessons|שיעור ← ____|שיעורים|שיעורות; שיעורה|Masculine → ־ים` },
  { t: "Make it agree", lead: "The adjective takes the same ending as the noun.", type: "mc", rows: `a good book|ספר ____|טוב|טובה; טובים|ספר is masculine.
a big apartment|דירה ____|גדולה|גדול; גדולים|דירה is feminine.
new friends|חברים ____|חדשים|חדשות; חדש|חברים is masculine plural.
small girls|ילדות ____|קטנות|קטנים; קטנה|ילדות is feminine plural.
a new car|מכונית ____|חדשה|חדש; חדשים|מכונית is feminine.
big children|ילדים ____|גדולים|גדולות; גדול|ילדים is masculine plural.` },
  { t: "For later: the exceptions", lead: "Come back to this one when the rule feels easy. Masculine or feminine?", type: "pick", rows: `עיר|feminine|masculine|An exception: עיר is feminine. We say עיר גדולה.
בית|masculine|feminine|An exception: בית is masculine. We say בית גדול.
לילה|masculine|feminine|An exception: לילה is masculine. That is why we say לילה טוב.
ארץ|feminine|masculine|An exception: ארץ is feminine.
כוס|feminine|masculine|An exception: כוס is feminine. We say כוס גדולה.` },
  { t: "For later: exceptions that agree", lead: "The adjective follows the real gender of the noun.", type: "mc", rows: `big tables|שולחנות ____|גדולים|גדולות; גדול|שולחן is masculine, even though its plural ends in ־ות.
a big city|עיר ____|גדולה|גדול; גדולים|עיר is feminine.
good years|שנים ____|טובות|טובים; טובה|שנה is feminine, even though its plural ends in ־ים.
good night|לילה ____|טוב|טובה; טובים|לילה is masculine.
new words|מילים ____|חדשות|חדשים; חדשה|מילה is feminine.
nice streets|רחובות ____|יפים|יפות; יפה|רחוב is masculine.` }
 ] },
/* ------------------------------------------------------------------ */
ze: { t: "This and these", he: "זה · זאת · אלה", sub: "“This is a book” and “this book”.",
 learn: [
  ["tbl", "Three words", `זה|ze|this (masculine)
זאת|zot|this (feminine)
אלה|ele|these`],
  ["p", "To say <i>this is…</i>, start with the word. Remember: there is no <i>is</i>."],
  ["ex", `*זה ספר|This is a book
*זאת מכונית|This is a car
*אלה החברים שלי|These are my friends
מה *זה?|What is this?`],
  ["rule", "The tricky part", "“This book” is “the book the this”", [
   ["p", "For <i>this book</i>, the word comes <b>after</b> the noun, and both get {ה|ha|the}."],
   ["ex", `הספר *הזה|this book
העיר *הזאת|this city
הילדים *האלה|these children`],
   ["p", "So the order changes the meaning:"],
   ["ex", `זה ספר טוב|This is a good book
הספר הזה טוב|This book is good`]
  ]]
 ],
 secs: [
  { t: "This is…", lead: "Is the thing masculine, feminine or plural?", type: "mc", rows: `This is a book.|____ ספר.|זה|זאת; אלה|ספר is masculine → זה
This is a car.|____ מכונית.|זאת|זה; אלה|מכונית is feminine → זאת
These are my friends.|____ החברים שלי.|אלה|זה; זאת|Plural → אלה
This is Dana.|____ דנה.|זאת|זה; אלה|A woman → זאת
What is this?|מה ____?|זה|זאת; אלה|When you don't know what it is, use זה.
This is a good idea.|____ רעיון טוב.|זה|זאת; אלה|רעיון is masculine → זה
These are the keys.|____ המפתחות.|אלה|זה; זאת|Plural → אלה
This is my sister.|____ אחות שלי.|זאת|זה; אלה|אחות is feminine → זאת` },
  { t: "This book, this city", lead: "After the noun, with ה.", type: "mc", rows: `this book|הספר ____|הזה|הזאת; האלה; זה|ספר is masculine → הזה
this city|העיר ____|הזאת|הזה; האלה; זאת|עיר is feminine → הזאת
these children|הילדים ____|האלה|הזה; הזאת; אלה|Plural → האלה
this week|השבוע ____|הזה|הזאת; האלה|שבוע is masculine → הזה
this year|השנה ____|הזאת|הזה; האלה|שנה is feminine → הזאת
these words|המילים ____|האלה|הזה; הזאת|Plural → האלה
this place|המקום ____|הזה|הזאת; האלה|מקום is masculine → הזה
this apartment|הדירה ____|הזאת|הזה; האלה|דירה is feminine → הזאת` },
  { t: "Build the sentence", lead: "Tap the words in the right order. Some words are traps.", type: "build", rows: `This book is good.|הספר הזה טוב|הזאת; טובה
This is a big city.|זאת עיר גדולה|זה; גדול
These children are tired.|הילדים האלה עייפים|הזה; עייף
This apartment is small.|הדירה הזאת קטנה|הזה; קטן
What is this?|מה זה?|מי; אלה` }
 ] },

/* ------------------------------------------------------------------ */
ha: { t: "The, and, in, to, from", he: "ה · ו · ב · ל · מ", sub: "Short words that are glued to the next word.",
 learn: [
  ["p", "Hebrew has no word for <i>a</i>. {ספר|sefer|a book} is <i>a book</i>."],
  ["p", "For <i>the</i>, add {ה|ha|the} to the front of the word: {[הַ]סֵּפֶר|hasefer|the book}."],
  ["p", "A few more one-letter words are glued to the next word in the same way:"],
  ["tbl", "One-letter words", `ו|ve|and: {אַבָּא [וְ]אִמָּא|aba ve'ima|dad and mom}
ב|be|in, at: {[בְּ]תֵל אָבִיב|betel aviv|in Tel Aviv}
ל|le|to, for: {[לְ]חֵיפָה|lechaifa|to Haifa}
מ|mi|from: {[מִ]יִּשְׂרָאֵל|miyisra'el|from Israel}`],
  ["rule", "The tricky part", "ב and ל swallow the ה", [
   ["p", "<i>In the</i> and <i>to the</i> become one short sound: <b>ba</b> and <b>la</b>."],
   ["pills", `ב + הַבַּיִת = [בַּ]בַּיִת|babayit · in the house, at home
ל + הַיָּם = [לַ]יָּם|layam · to the sea`],
   ["p", "{מ|mi|from} keeps the ה: {[מֵהַ]בַּיִת|mehabayit|from the house}."]
  ]],
  ["rule", "Good to know", "The adjective gets ה too", [
   ["ex", `הבית *הגדול|the big house
הבית גדול|The house is big`],
   ["p", "Without ה on the adjective, you get a full sentence."]
  ]]
 ],
 secs: [
  { t: "Choose the right word", lead: "In, to, from, and or the?", type: "mc", rows: `I'm at home.|אני ____.|בבית|הבית; לבית; מהבית|at home = in the house → בבית
I'm going to the sea.|אני הולך ____.|לים|בים; הים; מהים|to the → ל
She is from the north.|היא ____.|מהצפון|בצפון; לצפון; הצפון|from the → מה
Coffee and tea.|קפה ____.|ותה|התה; לתה|and → ו, glued to the next word
The big house.|הבית ____.|הגדול|גדול; גדולה|The adjective gets ה too.
The house is big.|הבית ____.|גדול|הגדול; גדולה|No ה on the adjective → a full sentence: the house is big.
Dad and mom are at work.|אבא ואמא ____.|בעבודה|העבודה; לעבודה; מהעבודה|at work → בעבודה
We're travelling to Jerusalem.|אנחנו נוסעים ____.|לירושלים|בירושלים; מירושלים|to → ל
The new car.|המכונית ____.|החדשה|חדשה; החדש|מכונית is feminine, and the adjective gets ה too.
I came back from work.|חזרתי ____.|מהעבודה|בעבודה; לעבודה|from the → מה` },
  { t: "What does it mean?", lead: "Watch the ה.", type: "pick", rows: `הילדים הקטנים|the small children|The children are small; small children|ה on both words → the small children
הילדים קטנים|The children are small|the small children; small children|ה only on the noun → a full sentence
ילדים קטנים|small children|the small children; The children are small|No ה at all → small children
הדירה החדשה|the new apartment|The apartment is new; a new apartment|
הדירה חדשה|The apartment is new|the new apartment; a new apartment|` },
  { t: "Build the sentence", lead: "Tap the words in the right order. Some words are traps.", type: "build", rows: `The big house is new.|הבית הגדול חדש|החדש; גדול
I'm at work.|אני בעבודה|לעבודה; העבודה
The children are at home.|הילדים בבית|ילדים; לבית
Mom and dad are in Haifa.|אמא ואבא בחיפה|לחיפה; מחיפה` }
 ] },

/* ------------------------------------------------------------------ */
yesh: { t: "There is, there isn't", he: "יש · אין", sub: "Two short words you will use all day.",
 learn: [
  ["p", "{יש|yesh|there is, there are} means <i>there is</i> or <i>there are</i>. {אין|ein|there isn't, there aren't} is its opposite. Neither of them ever changes."],
  ["ex", `*יש זמן|There is time
*אין בעיה|No problem
*יש פארק ליד הבית|There is a park next to the house
*אין אוטובוס בשבת|There is no bus on Saturday`],
  ["p", "A question sounds the same, only with a rising voice: {יש קפה?|yesh kafe?|Is there coffee?} A short answer can be just {יש!|yesh!|There is!} or {אין.|ein.|There isn't.}"],
  ["rule", "The tricky part", "Never say “לא יש”", [
   ["p", "The opposite of {יש} is always {אין}. And this is also how Hebrew says <i>have</i>: {יש לי|yesh li|I have (there is to me)} is <i>I have</i>, and {אין לי|ein li|I don't have} is <i>I don't have</i>."],
   ["p", "There is a full chapter on <i>have</i> under Prepositions: “יש ל־ · to have”."]
  ]]
 ],
 secs: [
  { t: "יש or אין?", lead: "Choose the right word.", type: "mc", rows: `There is time.|____ זמן.|יש|אין; לא|
No problem.|____ בעיה.|אין|לא; יש|there isn't → אין
Is there a bus to Haifa?|____ אוטובוס לחיפה?|יש|אין; לא|A question uses the same word, with a rising voice.
There are no tickets.|____ כרטיסים.|אין|לא יש; לא|Never לא יש. The opposite of יש is אין.
There is a park next to the house.|____ פארק ליד הבית.|יש|אין; זה|
There is no room.|____ מקום.|אין|לא; יש|
There are a lot of people here.|____ פה הרבה אנשים.|יש|אין; הם|
There are no classes today.|____ לימודים היום.|אין|לא; יש|
I have a question.|____ לי שאלה.|יש|אין; אני|I have = יש לי
She doesn't have time.|____ לה זמן.|אין|לא יש; לא|she doesn't have = אין לה` },
  { t: "Build the sentence", lead: "Tap the words in the right order. Some words are traps.", type: "build", rows: `There is a problem.|יש בעיה|אין; לא
There is no time today.|אין זמן היום // היום אין זמן|יש; לא
Is there coffee?|יש קפה?|אין; זה
I don't have a car.|אין לי מכונית|יש; לא
There are a lot of people here.|יש פה הרבה אנשים // יש הרבה אנשים פה|אין; הם` },
  { t: "Flip it to the negative", lead: "Say each sentence in the negative, out loud. Then tap to check yourself.", type: "flip", labs: ["Positive", "Negative"], rows: `יש לי זמן.|אין לי זמן.|I have time → I don't have time.
יש פה חניה.|אין פה חניה.|There is parking here → There is no parking here.
יש אוטובוס בשבת.|אין אוטובוס בשבת.|There is a bus on Saturday → There is no bus on Saturday.
יש לנו שאלות.|אין לנו שאלות.|We have questions → We have no questions.` }
 ] },

/* ------------------------------------------------------------------ */
neg: { t: "Saying no", he: "לא · אין · אל", sub: "Not, don't, and later: never, nothing, nobody.",
 learn: [
  ["tbl", "Three ways to say no", `לא|lo|no, not. It comes before the verb or the adjective.
אין|ein|there isn't, don't have
אל|al|don't! It comes before a future verb.`],
  ["ex", `אני *לא יודע|I don't know
היא *לא בבית|She is not at home
*אין לי זמן|I don't have time
*אל תדאג!|Don't worry! (to a man)`],
  ["more", "never, nobody, nothing", [
   ["p", "In English you say <i>I never drink coffee</i>. In Hebrew you add {לא|lo|not} as well: <i>I never don't drink</i>."],
   ["tbl", "", `אף פעם לא|af pa'am lo|never
אף אחד לא|af echad lo|nobody
שום דבר לא|shum davar lo|nothing
לא … כלום|lo … klum|nothing (everyday speech)`],
   ["ex", `אני אף פעם לא מאחר|I am never late
אף אחד לא יודע|Nobody knows
אני לא רוצה שום דבר|I don't want anything
לא קרה כלום|Nothing happened`]
  ]]
 ],
 secs: [
  { t: "Which “no”?", lead: "Choose the right word.", type: "mc", rows: `I don't know.|אני ____ יודע.|לא|אין; אל|Before a verb → לא
Don't worry! (to a man)|____ תדאג!|אל|לא; אין|Don't! → אל + a future verb
We don't have time.|____ לנו זמן.|אין|לא; אל|don't have → אין
She is not at home.|היא ____ בבית.|לא|אין; אל|
Don't forget! (to a woman)|____ תשכחי!|אל|לא; אין|Don't! → אל + a future verb
It's not far.|זה ____ רחוק.|לא|אין; אל|Before an adjective → לא
Don't be late! (to a group)|____ תאחרו!|אל|לא; אין|Don't! → אל + a future verb
There is no problem.|____ בעיה.|אין|לא; אל|there isn't → אין` },
  { t: "Flip it to the negative", lead: "Say each sentence in the negative, out loud. Then tap to check yourself.", type: "flip", labs: ["Positive", "Negative"], rows: `אני מבין.|אני לא מבין.|I understand → I don't understand.
יש לי זמן.|אין לי זמן.|I have time → I don't have time.
תבוא מחר!|אל תבוא מחר!|Come tomorrow! → Don't come tomorrow!` },
  { t: "Build the sentence", lead: "Tap the words in the right order. Some words are traps.", type: "build", rows: `I don't understand.|אני לא מבין|אין; אל
Don't worry. (to a man)|אל תדאג|לא; אין
She is not at home.|היא לא בבית|אין; אל` },
  { t: "For later: never, nobody, nothing", lead: "Remember: Hebrew adds לא as well.", type: "mc", rows: `I never drink coffee in the evening.|אני ____ לא שותה קפה בערב.|אף פעם|שום דבר; אף אחד|never = אף פעם לא
Nobody knows.|____ לא יודע.|אף אחד|אף פעם; שום דבר|nobody = אף אחד לא
I don't want anything.|אני לא רוצה ____.|שום דבר|אף פעם; אף אחד|nothing = שום דבר, together with לא
Nothing happened.|לא קרה ____.|כלום|אף אחד; אף פעם|לא … כלום = nothing
There is nobody here.|____ פה אף אחד.|אין|לא; אל|there isn't → אין
She is never late.|היא ____ לא מאחרת.|אף פעם|אף אחד; שום דבר|never = אף פעם לא` },
  { t: "For later: build the sentence", lead: "Tap the words in the right order. Some words are traps.", type: "build", rows: `Nobody is at home.|אף אחד לא בבית|פעם; אין
I never travel by bus.|אני אף פעם לא נוסע באוטובוס|אחד; אין` }
 ] },
/* ------------------------------------------------------------------ */
et: { t: "The little word את", he: "אֶת", sub: "A word English doesn't have.",
 learn: [
  ["p", "{את|et|marks a definite object; it has no English translation} is a small word that English doesn't have. It comes before the thing you do something to, when that thing is <b>definite</b>: <i>the</i> book, a name, <i>my</i> bag, <i>this</i> city."],
  ["ex", `אני קורא ספר|I am reading a book
אני קורא *את הספר|I am reading the book
אני מכיר *את דנה|I know Dana
אני אוהב *את העיר הזאת|I love this city`],
  ["rule", "Good to know", "When there is no את", [
   ["p", "No את before <i>a book</i>, <i>coffee</i> or <i>Hebrew</i>: things without ה."],
   ["p", "And some verbs come with their own small word instead:"],
   ["ex", `אני מחכה *לאוטובוס|I am waiting for the bus
אני מדבר *עם דנה|I am talking with Dana`],
   ["p", "It is spelled like {את|at|you (to a woman)}, but it sounds <b>et</b>."]
  ]]
 ],
 secs: [
  { t: "With את or without?", lead: "Is the object definite? Choose what goes in the gap.", type: "mc", otr: { "את": "et", "את האוטובוס": "et ha'otobus" }, rows: `I am reading a book.|אני קורא ____ ספר.|—|את|A book is not definite, so there is no את.
I am reading the book.|אני קורא ____ הספר.|את|—|The book is definite → את
Do you know Dana? (to a man)|אתה מכיר ____ דנה?|את|—|A name is definite → את
She wants coffee.|היא רוצה ____ קפה.|—|את|Coffee, not the coffee, so there is no את.
She wants this coffee.|היא רוצה ____ הקפה הזה.|את|—|This coffee is definite → את
We love Tel Aviv.|אנחנו אוהבים ____ תל אביב.|את|—|A name is definite → את
I bought a new phone.|קניתי ____ טלפון חדש.|—|את|A phone is not definite, so there is no את.
I bought the new phone.|קניתי ____ הטלפון החדש.|את|—|The phone is definite → את
He is looking for his keys.|הוא מחפש ____ המפתחות שלו.|את|—|His keys are definite → את
Did you see my bag? (to a man)|ראית ____ התיק שלי?|את|—|My bag is definite → את
They are learning Hebrew.|הם לומדים ____ עברית.|—|את|A language without ה is not definite, so there is no את.
I am waiting for the bus.|אני מחכה ____.|לאוטובוס|את האוטובוס; האוטובוס|לחכות comes with ל, not with את.` },
  { t: "Build the sentence", lead: "Tap the words in the right order. Some words are traps.", type: "build", rows: `I love this city.|אני אוהב את העיר הזאת|הזה; על
She is reading a book.|היא קוראת ספר|הוא; על
We saw the movie yesterday.|ראינו את הסרט אתמול // אתמול ראינו את הסרט|ראיתי; מחר
I am looking for the keys.|אני מחפש את המפתחות|על; הוא
Do you know Dana? (to a woman)|את מכירה את דנה?|מכיר; אתה` }
 ] },

/* ------------------------------------------------------------------ */
inf: { t: "Want, can, need + verb", he: "רוצה · יכול · צריך", sub: "The fastest way to say a lot with few verbs.",
 learn: [
  ["p", "With four helper verbs and the infinitive, the form that starts with {ל|le / li / la|to}, you can already say a great deal."],
  ["tbl", "The four helpers", `רוצה · רוצה · רוצים · רוצות|rotse · rotsa · rotsim · rotsot|want
יכול · יכולה · יכולים · יכולות|yachol · yechola · yecholim · yecholot|can
צריך · צריכה · צריכים · צריכות|tsarich · tsricha · tsrichim · tsrichot|need to
אוהב · אוהבת · אוהבים · אוהבות|ohev · ohevet · ohavim · ohavot|love, like`, "pairs"],
  ["ex", `אני רוצה לישון|I want to sleep
את יכולה לעזור לי?|Can you help me? (to a woman)
אנחנו צריכים ללכת|We need to go
הוא אוהב לבשל|He loves to cook`],
  ["p", "Some helpers never change at all, and need no person:"],
  ["tbl", "", `אפשר|efshar|it is possible, may I
אסור|asur|it is forbidden
מותר|mutar|it is allowed
כדאי|kedai|it is worth it, you should
חייב · חייבת|chayav · chayevet|must`],
  ["ex", `אפשר לשבת פה?|May I sit here?
אסור לחנות פה|It is forbidden to park here
כדאי לנסות|It's worth trying`],
  ["rule", "The tricky part", "Only the helper changes", [
   ["p", "The helper follows the person: masculine, feminine or plural. The infinitive never changes."],
   ["ex", `הוא יכול לבוא|He can come
היא יכולה לבוא|She can come
הם יכולים לבוא|They can come`],
   ["p", "For the negative, put {לא|lo|not} before the helper: {אני לא יכול לבוא|ani lo yachol lavo|I can't come}."]
  ]]
 ],
 secs: [
  { t: "Choose the helper", lead: "Who is speaking? Masculine, feminine or plural?", type: "mc", rows: `She can help.|היא ____ לעזור.|יכולה|יכול; יכולים|היא → יכולה
We need to go.|אנחנו ____ ללכת.|צריכים|צריך; צריכה|אנחנו → צריכים
Can you come tomorrow? (to a man)|אתה ____ לבוא מחר?|יכול|יכולה; יכולים|אתה → יכול
They want to rest. (women)|הן ____ לנוח.|רוצות|רוצים; רוצה|הן → רוצות
I need to work today. (a woman speaking)|אני ____ לעבוד היום.|צריכה|צריך; צריכות|A woman speaking → צריכה
He loves to cook.|הוא ____ לבשל.|אוהב|אוהבת; אוהבים|הוא → אוהב
You can sit here. (to a group)|אתם ____ לשבת פה.|יכולים|יכול; יכולות|אתם → יכולים
She loves to read.|היא ____ לקרוא.|אוהבת|אוהב; אוהבות|היא → אוהבת` },
  { t: "Choose the verb", lead: "After a helper, the verb is in the infinitive.", type: "mc", rows: `I want to drink water.|אני רוצה ____ מים.|לשתות|שותה; שתיתי|After רוצה → the infinitive
May I pay by card?|אפשר ____ בכרטיס?|לשלם|משלם; שילמתי|After אפשר → the infinitive
We need to buy bread.|אנחנו צריכים ____ לחם.|לקנות|קונים; קנינו|After צריכים → the infinitive
She can't come today.|היא לא יכולה ____ היום.|לבוא|באה; בא|After יכולה → the infinitive
I love to travel.|אני אוהב ____.|לטייל|מטייל; טיילתי|After אוהב → the infinitive
It is forbidden to park here.|אסור ____ פה.|לחנות|חונה; חניתי|After אסור → the infinitive
It's worth trying.|כדאי ____.|לנסות|מנסה; ניסיתי|After כדאי → the infinitive
I have to go.|אני חייב ____.|ללכת|הולך; הלכתי|After חייב → the infinitive` },
  { t: "Build the sentence", lead: "Tap the words in the right order. Some words are traps.", type: "build", rows: `I want to learn Hebrew.|אני רוצה ללמוד עברית|לומד; למדתי
Can you help me? (to a woman)|את יכולה לעזור לי?|יכול; עוזרת
We need to go home.|אנחנו צריכים ללכת הביתה|צריך; הולכים
May I sit here?|אפשר לשבת פה?|יושב; אני
I can't come tomorrow. (a man speaking)|אני לא יכול לבוא מחר|בא; יכולה` }
 ] },

/* ------------------------------------------------------------------ */
conn: { t: "And, but, because, that", he: "ו · אבל · כי · ש", sub: "Small words that turn short sentences into real speech.",
 learn: [
  ["tbl", "Connecting words", `ו|ve|and
אבל|aval|but
או|o|or
כי|ki|because
אז|az|so, then
גם|gam|also, too
רק|rak|only
אם|im|if
ש|she|that`],
  ["ex", `אני עייף *אבל שמח|I am tired but happy
אני נשאר בבית *כי אני עייף|I'm staying at home because I'm tired
קפה *או תה?|Coffee or tea?`],
  ["rule", "The tricky part", "You can't drop “that”", [
   ["p", "In English you can say <i>I think it's good</i>. In Hebrew you must say <i>that</i>: {ש|she|that}, glued to the next word."],
   ["ex", `אני חושב *שזה טוב|I think (that) it's good
היא אמרה *שהיא באה|She said (that) she is coming`]
  ]],
  ["more", "when, before, after, because of, in order to", [
   ["tbl", "", `כש|kshe|when (not a question)
לפני|lifnei|before
אחרי|acharei|after
בגלל|biglal|because of
כדי|kedei|in order to`],
   ["p", "{מתי|matai|when? (a question)} asks a question. {כש|kshe|when (not a question)} connects two parts of a sentence."],
   ["ex", `כשיש לי זמן, אני קורא|When I have time, I read`],
   ["p", "{כי|ki|because} comes before a full sentence. {בגלל|biglal|because of} comes before a noun: {בגלל הגשם|biglal hageshem|because of the rain}."]
  ]]
 ],
 secs: [
  { t: "Choose the connecting word", lead: "Read the English carefully.", type: "mc", rows: `I want to come, but I have no time.|אני רוצה לבוא, ____ אין לי זמן.|אבל|כי; או|but → אבל
I'm staying at home because I'm tired.|אני נשאר בבית ____ אני עייף.|כי|אבל; אז|because → כי
Coffee or tea?|קפה ____ תה?|או|אבל; גם|or → או
I think it's a good idea.|אני חושב ____ רעיון טוב.|שזה|זה; כי זה|Hebrew can't drop “that”: ש + זה = שזה
If you want, we can walk. (to a man)|____ אתה רוצה, אפשר ללכת ברגל.|אם|כי; אבל|if → אם
I want some too.|____ אני רוצה.|גם|רק; או|also → גם
I only have ten minutes.|יש לי ____ עשר דקות.|רק|גם; אבל|only → רק
It rained, so we stayed at home.|ירד גשם, ____ נשארנו בבית.|אז|כי; או|so → אז` },
  { t: "Build the sentence", lead: "Tap the words in the right order. Some words are traps.", type: "build", rows: `I am tired but happy.|אני עייף אבל שמח|כי; או
I think that she is right.|אני חושב שהיא צודקת|היא; כי
He is not coming because he is sick.|הוא לא בא כי הוא חולה|אבל; אז` },
  { t: "For later: more connecting words", lead: "Because of, in order to, when, after.", type: "mc", rows: `We didn't go out because of the rain.|לא יצאנו ____ הגשם.|בגלל|כי; אבל|Before a noun → בגלל
I am learning Hebrew in order to talk with the family.|אני לומד עברית ____ לדבר עם המשפחה.|כדי|כי; אז|in order to → כדי
When is the lesson?|____ השיעור?|מתי|כש; אם|A question → מתי
Call me after work. (to a man)|תתקשר אליי ____ העבודה.|אחרי|לפני; בגלל|after → אחרי
If there is time, we will come.|____ יהיה זמן, נבוא.|אם|כי; אז|if → אם` }
 ] },
/* ------------------------------------------------------------------ */
smi: { t: "Word pairs", he: "בית ספר", sub: "School is “house of book”.",
 learn: [
  ["p", "Hebrew loves to put two nouns side by side. The second noun describes the first, like <i>of</i> in English."],
  ["tbl", "Everyday pairs", `בית ספר|beit sefer|school (house of book)
בית קפה|beit kafe|café (house of coffee)
יום הולדת|yom huledet|birthday (day of birth)
סוף שבוע|sof shavua|weekend (end of week)
בית חולים|beit cholim|hospital (house of the sick)
כרטיס אשראי|kartis ashrai|credit card`],
  ["rule", "The tricky part", "“The” goes on the second word", [
   ["ex", `בית *הספר|the school
יום *ההולדת|the birthday
סוף *השבוע|the weekend`],
   ["p", "In the street you will also hear “הבית ספר”. People say it, but בית הספר is the correct form."]
  ]],
  ["more", "the first word can change", [
   ["p", "Before another noun, a feminine ־ה becomes ־ת, and a plural ־ים becomes ־י."],
   ["pills", `תחנה ← תחנת אוטובוס|station → bus station
ארוחה ← ארוחת בוקר|meal → breakfast
בתים ← בתי ספר|houses → schools
חדרים ← חדרי שינה|rooms → bedrooms`],
   ["p", "An adjective comes after the whole pair, and follows the first word."],
   ["ex", `בית ספר גדול|a big school
תחנת אוטובוס חדשה|a new bus station`]
  ]]
 ],
 secs: [
  { t: "What does it mean?", lead: "Think: “… of …”.", type: "pick", rows: `בית חולים|hospital|school; pharmacy; hotel|house of the sick
בית קפה|café|kitchen; school; restaurant|house of coffee
חדר אוכל|dining room|bedroom; restaurant; kitchen|room of food
שדה תעופה|airport|bus station; train station; parking lot|field of flying
סוף שבוע|weekend|holiday; birthday; next week|end of week
עורך דין|lawyer|doctor; teacher; driver|
תעודת זהות|ID card|credit card; ticket; passport|certificate of identity
כרטיס אשראי|credit card|ID card; ticket; cash|card of credit` },
  { t: "Where does “the” go?", lead: "Choose the correct form.", type: "mc", rows: `the school|____|בית הספר|הבית הספר; הבית ספר|ה goes on the second word only.
the birthday|____|יום ההולדת|היום הולדת; היום ההולדת|ה goes on the second word only.
the weekend|____|סוף השבוע|הסוף שבוע; הסוף השבוע|ה goes on the second word only.
the bedroom|____|חדר השינה|החדר שינה; החדר השינה|ה goes on the second word only.` },
  { t: "Build the sentence", lead: "Tap the words in the right order. Some words are traps.", type: "build", rows: `I have a birthday today.|יש לי יום הולדת היום // היום יש לי יום הולדת|אין; שלי
Where is the school?|איפה בית הספר?|הבית; ספר
We are eating breakfast.|אנחנו אוכלים ארוחת בוקר|ארוחה; הבוקר` },
  { t: "For later: make the pair", lead: "The first word may change.", type: "mc", rows: `a bus station|____ אוטובוס|תחנת|תחנה; תחנות|תחנה → תחנת before another noun
breakfast|____ בוקר|ארוחת|ארוחה; ארוחות|ארוחה → ארוחת before another noun
schools|____ ספר|בתי|בתים; בית|בתים → בתי before another noun
bedrooms|____ שינה|חדרי|חדרים; חדר|חדרים → חדרי before another noun
the bus station|____|תחנת האוטובוס|התחנת אוטובוס; התחנה אוטובוס|ה goes on the second word only.
a big school|בית ספר ____|גדול|גדולה; גדולים|The adjective follows בית, which is masculine.
a new bus station|תחנת אוטובוס ____|חדשה|חדש; חדשים|The adjective follows תחנה, which is feminine.
dinner|ארוחת ____|ערב|הערב; ערבים|meal of evening = dinner` }
 ] },
/* ------------------------------------------------------------------ */
haya: { t: "Was, will be, had, will have", he: "היה · יהיה", sub: "The verb “to be” in the past and the future, and the Hebrew way to say “I had”.",
 learn: [
  ["p", "This is the verb {להיות|lihyot|to be} in the past and in the future. In the present, Hebrew simply leaves it out."],
  ["tbl2", "Past · I was", `אני|הייתי|hayiti|I was
אתה|היית|hayita|you were (to a man)
את|היית|hayit|you were (to a woman)
הוא|היה|haya|he was
היא|הייתה|hayta|she was
אנחנו|היינו|hayinu|we were
אתם|הייתם|hayitem|you were (to a group)
אתן|הייתן|hayiten|you were (to women)
הם / הן|היו|hayu|they were`, "Future · I will be", `אני|אהיה|ehye|I will be
אתה|תהיה|tihye|you will be (to a man)
את|תהיי|tihyi|you will be (to a woman)
הוא|יהיה|yihye|he will be
היא|תהיה|tihye|she will be
אנחנו|נהיה|nihye|we will be
אתם / אתן|תהיו|tihyu|you will be (to a group)
הם / הן|יהיו|yihyu|they will be`],
  ["rule", "The tricky part", "Hebrew has no verb “to have”", [
   ["p", "Instead of <i>I had a dog</i>, Hebrew says <i>there was to me a dog</i>. The word {ל|le|to} takes an ending that shows who the owner is."],
   ["pills", `היה לי כלב|there was · to me · a dog → I had a dog`],
   ["p", "<b>The golden rule:</b> the verb agrees with the <u>thing you have</u>, not with the person. The owner shows up only in {לי|li|to me → I have}, {לנו|lanu|to us → we have}, {להם|lahem|to them → they have}…"],
   ["pills", `היה לי כלב|a masculine thing · I had a dog
הייתה לי מכונית|a feminine thing · I had a car
היו לי חברים|plural things · I had friends
יהיה לנו זמן|we will have time
תהיה לנו דירה|we will have an apartment
יהיו לנו אורחים|we will have guests`],
   ["p", "Careful: {הייתי|hayiti|I was} means <i>I was</i>, never <i>I had</i>."]
  ]],
  ["tbl", "ל + ending = to me, to you, to him…", `לי|li|to me → I have
לך|lecha|to you (a man) → you have
לך|lach|to you (a woman) → you have
לו|lo|to him → he has
לה|la|to her → she has
לנו|lanu|to us → we have
לכם|lachem|to you (a group) → you have
להם|lahem|to them → they have`]
 ],
 secs: [
  { t: "Was or will be?", lead: "Read the English, then choose the right form of “to be”.", type: "mc", rows: `Yesterday I was at home.|אתמול אני ____ בבית.|הייתי|היה; אהיה|אני + past → הייתי
Tomorrow he will be in Jerusalem.|מחר הוא ____ בירושלים.|יהיה|תהיה; היה|הוא + future → יהיה
She was tired after work.|היא ____ עייפה אחרי העבודה.|הייתה|היה; היית|היא + past → הייתה
You will be a good teacher. (to a woman)|את ____ מורה טובה.|תהיי|תהיה; היית|את + future → תהיי. The ending ־י is for “you” to a woman.
We will be in Tel Aviv next week.|אנחנו ____ בתל אביב בשבוע הבא.|נהיה|היינו; יהיו|אנחנו + future → נהיה. The נ is for “we”.
They were happy at the party.|הם ____ שמחים במסיבה.|היו|היה; יהיו|הם + past → היו
Were you sick yesterday? (to a man)|אתה ____ חולה אתמול?|היית|הייתי; תהיה|אתה + past → היית
Will you be at home tomorrow? (to a group)|אתם ____ בבית מחר?|תהיו|יהיו; הייתם|אתם + future → תהיו
Yesterday it was very hot.|אתמול ____ חם מאוד.|היה|הייתה; היו|The weather uses the plain “it” form: היה
Tomorrow there will be rain.|מחר ____ גשם.|יהיה|תהיה; היה|גשם is masculine → יהיה
I will be there at eight.|אני ____ שם בשעה שמונה.|אהיה|הייתי; יהיה|אני + future → אהיה. The א is for “I”.
My friend was in Thailand last year. (a woman)|החברה שלי ____ בתאילנד בשנה שעברה.|הייתה|היית; תהיה|החברה = she → הייתה` },
  { t: "Had or will have?", lead: "Look at the thing you have: is it masculine, feminine or plural? Then look at who owns it.", type: "mc", rows: `I had a dog.|____ כלב.|היה לי|הייתי; הייתה לי; היה לו|כלב is masculine → היה, and “I” → לי. (הייתי כלב would mean “I was a dog”!)
I had a car.|____ מכונית.|הייתה לי|היה לי; הייתי; היו לי|מכונית is feminine → הייתה לי
We had good friends.|____ חברים טובים.|היו לנו|היינו; היה לנו; היו להם|חברים is plural → היו, and “we” → לנו
Tomorrow we will have a test.|מחר ____ מבחן.|יהיה לנו|נהיה; תהיה לנו; יהיו לנו|מבחן is masculine → יהיה לנו. (נהיה = “we will be”)
He had a question.|____ שאלה.|הייתה לו|היה לו; הייתה לה; הוא היה|The owner is a man, but שאלה is feminine → הייתה לו
She had a good idea.|____ רעיון טוב.|היה לה|הייתה לה; היה לו; היא הייתה|The owner is a woman, but רעיון is masculine → היה לה
On Saturday we will have guests.|בשבת ____ אורחים.|יהיו לנו|יהיה לנו; נהיה; יהיו להם|אורחים is plural → יהיו לנו
Will you have time tomorrow? (to a woman)|מחר ____ זמן?|יהיה לך|תהיי; תהיה לך; יהיו לך|זמן is masculine → יהיה, and “you” → לך
You will have a nice apartment. (to a man)|____ דירה יפה.|תהיה לך|יהיה לך; תהיה; יהיו לך|דירה is feminine → תהיה, and “you” → לך
They had three children.|____ שלושה ילדים.|היו להם|הם היו; היה להם; יהיו להם|ילדים is plural → היו, and “they” → להם
I didn't have energy.|לא ____ כוח.|היה לי|הייתי; הייתה לי; יהיה לי|לא goes before the verb. כוח is masculine → לא היה לי
Next year she will have a new job.|בשנה הבאה ____ עבודה חדשה.|תהיה לה|יהיה לה; תהיה לו; היא תהיה|עבודה is feminine → תהיה, and “she” → לה
We were lucky.|____ מזל.|היה לנו|היינו; הייתה לנו; היו לנו|Hebrew says “we had luck”. מזל is masculine → היה לנו. A very common expression!
You will have tickets. (to a group)|____ כרטיסים.|יהיו לכם|יהיה לכם; תהיו; יהיו להם|כרטיסים is plural → יהיו, and “you” to a group → לכם
Did you have a good day? (to a woman)|____ יום טוב?|היה לך|היית; הייתה לך; היו לך|יום is masculine → היה, and “you” → לך` },
  { t: "Build the sentence", lead: "Translate into Hebrew by tapping the words in order. Some words are traps!", type: "build", rows: `I had a cat.|היה לי חתול|הייתי; הייתה
We will be in Jerusalem.|אנחנו נהיה בירושלים|היינו; לנו
She had a problem.|הייתה לה בעיה|היא; היה
They will have a big house.|יהיה להם בית גדול|יהיו; הם
You were very happy. (to a woman)|את היית שמחה מאוד // את היית מאוד שמחה|שמח; הייתי
He will have a new car.|תהיה לו מכונית חדשה|יהיה; לה
Tomorrow there will be a party.|מחר תהיה מסיבה // תהיה מסיבה מחר|יהיה; היה
I will be a teacher. (a woman speaking)|אני אהיה מורה|תהיה; הייתי
Did you have time? (to a man)|היה לך זמן?|היית; לי
They were not at home.|הם לא היו בבית|היה; להם` },
  { t: "Flip it to the future", lead: "Say each sentence in the future, out loud or in your head. Then tap to check yourself.", type: "flip", labs: ["Past", "Future"], rows: `היה לי זמן.|יהיה לי זמן.|I had time → I will have time.
היא הייתה בבית.|היא תהיה בבית.|She was at home → She will be at home.
היו לנו אורחים.|יהיו לנו אורחים.|We had guests → We will have guests.
אני הייתי עייפה.|אני אהיה עייפה.|I was tired → I will be tired. (a woman speaking)
הייתה לו עבודה טובה.|תהיה לו עבודה טובה.|He had a good job → He will have a good job.
אתם הייתם בתל אביב.|אתם תהיו בתל אביב.|You were in Tel Aviv → You will be in Tel Aviv. (to a group)
לא היה להם כלב.|לא יהיה להם כלב.|They didn't have a dog → They won't have a dog.
הייתה לך שאלה.|תהיה לך שאלה.|You had a question → You will have a question.` }
 ] },

/* ------------------------------------------------------------------ */
cmp: { t: "More, most, very, too", he: "יותר · הכי · מאוד", sub: "Comparing things, and saying how much.",
 learn: [
  ["tbl", "The words", `יותר|yoter|more
הכי|hachi|the most
פחות|pachot|less
מ|mi / me|than
כמו|kmo|like, as
מאוד|me'od|very
קצת|ktsat|a little, a bit
מדי|midai|too (much)
כל כך|kol kach|so
ממש|mamash|really`],
  ["rule", "Good to know", "No “-er” and no “-est”", [
   ["p", "English changes the adjective: <i>big, bigger, biggest</i>. Hebrew keeps the adjective and adds a word before it."],
   ["ex", `גדול|big
*יותר גדול|bigger
*הכי גדול|the biggest`]
  ]],
  ["ex", `הבית הזה *יותר גדול|This house is bigger
היא *הכי גבוהה בכיתה|She is the tallest in the class
זה יקר *מדי|It's too expensive
הקפה פה טוב *מאוד|The coffee here is very good`],
  ["p", "{מאוד|me'od|very} and {מדי|midai|too} usually come <b>after</b> the adjective. <i>Than me</i> is one word: {ממני|mimeni|than me, from me}."]
 ],
 secs: [
  { t: "Choose the right word", lead: "More, most, very, too…", type: "mc", rows: `This house is bigger.|הבית הזה ____ גדול.|יותר|הכי; מדי|bigger = more big → יותר
She is the tallest in the class.|היא ____ גבוהה בכיתה.|הכי|יותר; מדי|the tallest = the most tall → הכי
Haifa is smaller than Tel Aviv.|חיפה יותר קטנה ____.|מתל אביב|כמו תל אביב; של תל אביב|than → מ, glued to the next word
It's too expensive.|זה יקר ____.|מדי|מאוד; יותר|too → מדי
The coffee here is very good.|הקפה פה טוב ____.|מאוד|מדי; הכי|very → מאוד
He is like his dad.|הוא ____ אבא שלו.|כמו|יותר; הכי|like → כמו
I'm a bit tired.|אני ____ עייף.|קצת|הכי; מדי|a bit → קצת
Today it's less hot.|היום ____ חם.|פחות|יותר; הכי|less → פחות
This is the best café in town.|זה בית הקפה ____ טוב בעיר.|הכי|יותר; מאוד|the best = the most good → הכי
It's so nice here!|____ יפה פה!|כל כך|פחות; הכי|so → כל כך
My brother is older than me.|אח שלי יותר גדול ____.|ממני|אותי; שלי|than me → ממני
This is really tasty.|זה ____ טעים.|ממש|מדי; פחות|really → ממש` },
  { t: "Build the sentence", lead: "Tap the words in the right order. Some words are traps.", type: "build", rows: `This book is more interesting.|הספר הזה יותר מעניין|הכי; הזאת
She is the best teacher.|היא המורה הכי טובה|יותר; טוב
It's too far.|זה רחוק מדי // זה יותר מדי רחוק|מאוד; הכי
Tel Aviv is bigger than Haifa.|תל אביב יותר גדולה מחיפה|כמו; גדול` }
 ] },

/* ------------------------------------------------------------------ */
time: { t: "Days and time", he: "מה השעה?", sub: "The week, the clock, yesterday and tomorrow.",
 learn: [
  ["tbl", "The week starts on Sunday", `יום ראשון|yom rishon|Sunday (first day)
יום שני|yom sheni|Monday (second day)
יום שלישי|yom shlishi|Tuesday (third day)
יום רביעי|yom revi'i|Wednesday (fourth day)
יום חמישי|yom chamishi|Thursday (fifth day)
יום שישי|yom shishi|Friday (sixth day)
שבת|shabat|Saturday`],
  ["tbl", "The clock", `מה השעה?|ma hasha'a?|What time is it?
השעה שלוש|hasha'a shalosh|It's three o'clock
שלוש וחצי|shalosh vachetsi|half past three
שלוש ורבע|shalosh vareva|quarter past three
רבע לארבע|reva le'arba|quarter to four
בשמונה בבוקר|bishmone baboker|at eight in the morning`],
  ["tbl", "When?", `היום|hayom|today
מחר|machar|tomorrow
אתמול|etmol|yesterday
עכשיו|achshav|now
אחר כך|achar kach|later, afterwards
כבר|kvar|already
עוד לא|od lo|not yet
בבוקר · בערב · בלילה|baboker · ba'erev · balaila|in the morning · in the evening · at night
השבוע|hashavua|this week
בשבוע הבא|bashavua haba|next week
בשבוע שעבר|bashavua she'avar|last week`],
  ["rule", "The tricky part", "Ago and in", [
   ["p", "{לפני|lifnei|before, ago} means <i>before</i>, and also <i>ago</i>: {לפני שעה|lifnei sha'a|an hour ago}."],
   ["p", "{בעוד|be'od|in (a period of time from now)} means <i>in</i>, looking forward: {בעוד שעה|be'od sha'a|in an hour}."],
   ["p", "The clock uses the feminine numbers, because {שעה|sha'a|hour (f.)} is feminine: {אחת|achat|one (f.)}, {שתיים|shtayim|two (f.)}, {שלוש|shalosh|three (f.)}."]
  ]]
 ],
 secs: [
  { t: "Which day?", lead: "Remember: Sunday is the first day.", type: "pick", rows: `יום ראשון|Sunday|Monday; Saturday; Friday|ראשון = first
יום שלישי|Tuesday|Wednesday; Thursday; Monday|שלישי = third
יום חמישי|Thursday|Friday; Tuesday; Wednesday|חמישי = fifth
יום שישי|Friday|Saturday; Thursday; Sunday|שישי = sixth
שבת|Saturday|Sunday; Friday; Monday|
יום שני|Monday|Sunday; Tuesday; Wednesday|שני = second
יום רביעי|Wednesday|Tuesday; Thursday; Friday|רביעי = fourth` },
  { t: "Choose the right word", lead: "Time words.", type: "mc", rows: `It's half past three.|השעה שלוש ____.|וחצי|ורבע; ועשרה|half = חצי
At eight in the morning.|בשמונה ____.|בבוקר|בערב; בלילה|
See you tomorrow!|נתראה ____!|מחר|אתמול; עכשיו|
I arrived an hour ago.|הגעתי ____ שעה.|לפני|בעוד; אחרי|ago → לפני
The bus leaves in ten minutes.|האוטובוס יוצא ____ עשר דקות.|בעוד|לפני; אחרי|in (from now) → בעוד
Next week I'm in Jerusalem.|____ אני בירושלים.|בשבוע הבא|בשבוע שעבר; אתמול|
Yesterday I worked until late.|____ עבדתי עד מאוחר.|אתמול|מחר; בשבוע הבא|
I haven't eaten yet.|____ לא אכלתי.|עוד|כבר; אחר כך|not yet = עוד לא
We have already finished.|____ סיימנו.|כבר|עוד; מחר|already → כבר
What time is it?|מה ____?|השעה|שעה; הזמן|
It's one o'clock.|השעה ____.|אחת|אחד; ראשון|שעה is feminine, so the clock uses the feminine numbers.
We'll talk later.|נדבר ____.|אחר כך|אתמול; כבר|later → אחר כך` },
  { t: "Build the sentence", lead: "Tap the words in the right order. Some words are traps.", type: "build", rows: `What time is it?|מה השעה?|הזמן; מתי
See you on Sunday.|נתראה ביום ראשון|שני; אתמול
I got up at seven in the morning.|קמתי בשבע בבוקר|בערב; קם
The lesson is in an hour.|השיעור בעוד שעה|לפני; אתמול` }
 ] },

/* ------------------------------------------------------------------ */
kol: { t: "All, every, many, a few", he: "כל · הרבה · קצת", sub: "Words for how much and how many.",
 learn: [
  ["tbl", "The words", `כל|kol|every, all
הכול|hakol|everything
כולם|kulam|everyone
הרבה|harbe|many, much, a lot
קצת|ktsat|a little, a few
כמה|kama|how many? · also: a few
מספיק|maspik|enough
עוד|od|more, another
בלי|bli|without`],
  ["ex", `הכול בסדר|Everything is fine
כולם פה|Everyone is here
יש הרבה אנשים|There are a lot of people
עוד קפה, בבקשה|Another coffee, please`],
  ["rule", "The tricky part", "One small ה changes the meaning", [
   ["pills", `כל יום|kol yom · every day
כל *היום|kol hayom · all day, the whole day`],
   ["p", "{כל|kol|every} + a noun without ה means <i>every</i>. {כל|kol|all} + a noun with ה means <i>all the</i> or <i>the whole</i>: {כל הילדים|kol hayeladim|all the children}, {כל השבוע|kol hashavua|the whole week}."]
  ]]
 ],
 secs: [
  { t: "Choose the right word", lead: "How much? How many?", type: "mc", rows: `I work every day.|אני עובד ____.|כל יום|כל היום; הכול|Without ה → every day
I worked all day.|עבדתי ____.|כל היום|כל יום; כולם|With ה → all day
Everything is fine.|____ בסדר.|הכול|כולם; כל|everything → הכול
Everyone is here.|____ פה.|כולם|הכול; הרבה|everyone → כולם
There are a lot of people.|יש ____ אנשים.|הרבה|מאוד; כולם|a lot of → הרבה, before the noun
I have a little time.|יש לי ____ זמן.|קצת|כולם; הכול|a little → קצת
Another coffee, please.|____ קפה, בבקשה.|עוד|הכול; כל|another, more → עוד
I was there for a few days.|הייתי שם ____ ימים.|כמה|הכול; כולם|a few → כמה
All the children are in the park.|____ הילדים בפארק.|כל|כולם; הכול|all the → כל + ה
We have enough time.|יש לנו ____ זמן.|מספיק|הכול; כולם|enough → מספיק
Coffee without sugar.|קפה ____ סוכר.|בלי|עם; עוד|without → בלי
How many children do you have?|____ ילדים יש לך?|כמה|הרבה; איך|how many → כמה` },
  { t: "Build the sentence", lead: "Tap the words in the right order. Some words are traps.", type: "build", rows: `Everyone is at home.|כולם בבית|הכול; כל
I learn Hebrew every day.|אני לומד עברית כל יום|היום; הכול
There are a lot of cars.|יש הרבה מכוניות|מאוד; כולם
Everything is ready.|הכול מוכן|כולם; מוכנה` }
 ] }
};

/* ---- short notes for the chapters that are built from the app's own word lists ---- */
const BKN = {
 prep: {
  shel: ["Mine, yours, his", "{של|shel|of} means <i>of</i>. The owner comes <b>after</b> the thing, and the thing gets {ה|ha|the}: {הספר שלי|hasefer sheli|my book (the book of me)}.", "English says <i>my book</i>. Hebrew says <i>the book of me</i>. Don't forget the ה on the noun: {הבית שלנו|habayit shelanu|our house}. Only family words are often said without it: {אח שלי|ach sheli|my brother}, {אמא שלי|ima sheli|my mom}."],
  yesh: ["To have", "Hebrew has no verb <i>to have</i>. {יש לי|yesh li|I have (there is to me)} is <i>there is to me</i>.", "With a name, {ל|le|to} is glued to the name: {לדנה יש כלב|ledana yesh kelev|Dana has a dog}. In the past and the future, יש becomes היה and יהיה. See the chapter “Was, will be, had, will have”."],
  ein: ["To not have", "{אין לי|ein li|I don't have} is <i>there isn't to me</i>: I don't have.", "Never say “לא יש לי”. The opposite of יש is always {אין|ein|there isn't}."],
  l: ["To me, for me", "{ל|le|to, for} means <i>to</i> or <i>for</i>. It comes after verbs of giving, telling and helping: {נתתי לו|natati lo|I gave him}, {אמרתי לה|amarti la|I told her}.", "With {לי|li|to me} Hebrew also says how you feel: {קר לי|kar li|I am cold (it is cold to me)}, {קשה לי|kashe li|it is hard for me}, {נראה לי|nir'e li|it seems to me, I think so}, {בא לי|ba li|I feel like it}."],
  im: ["With me", "{עם|im|with} means <i>with</i>.", "With an ending, the word changes completely: not “עמי”, but {איתי|iti|with me}, {איתך|itcha / itach|with you}, {איתו|ito|with him}…"],
  et: ["Me, you, him, her", "{את|et|marks a definite object} marks the definite object. With an ending it becomes {אותי|oti|me}, {אותך|otcha / otach|you}, {אותו|oto|him, it}…", "This is how Hebrew says <i>me, him, her, them</i> after most verbs: {ראיתי אותו|ra'iti oto|I saw him}, {אני אוהב אותך|ani ohev otach|I love you (to a woman)}. But some verbs want ל instead: {עזרתי לו|azarti lo|I helped him}."],
  b: ["In me, at it", "{ב|be|in, at} means <i>in</i>, <i>at</i>, and also <i>by</i> bus or train.", "Some verbs always come with ב: {להשתמש ב|lehishtamesh be|to use}, {לטפל ב|letapel be|to take care of}, {לבחור ב|livchor be|to choose}. So <i>I use it</i> is {אני משתמש בו|ani mishtamesh bo|I use it}."],
  m: ["From me, than me", "{מ|mi / me|from, than} means <i>from</i>, and also <i>than</i> when you compare.", "The endings are unusual: {ממני|mimeni|from me, than me}, {ממך|mimcha / mimech|from you}, {ממנו|mimenu|from him}. <i>Taller than me</i> is {יותר גבוה ממני|yoter gavoha mimeni|taller than me}."],
  al: ["On me, about me", "{על|al|on, about} means <i>on</i> and <i>about</i>.", "The endings look like plural endings: {עליי|alay|on me, about me}, {עליך|alecha / alayich|on you}, {עליו|alav|on him}. Common verbs: {לחשוב על|lachshov al|to think about}, {לדבר על|ledaber al|to talk about}. And when you pay for a friend: {הקפה עליי|hakafe alay|the coffee is on me}."],
  etsel: ["At my place", "{אצל|etsel|at (someone's place)} means <i>at someone's place</i>, or <i>with someone</i>.", "English has no single word for it. {אצלי|etsli|at my place} is just that, {אצל הרופא|etsel harofe|at the doctor's} is <i>at the doctor's</i>, and {המפתח אצלי|hamafte'ach etsli|I have the key with me} means <i>I have the key with me</i>."],
  bish: ["For me", "{בשביל|bishvil|for} means <i>for</i>: for someone's good.", "It is close to ל, but it only means <i>for</i>, never <i>to</i>: {זה בשבילך|ze bishvilcha|this is for you}."],
  el: ["To me, toward me", "{אל|el|to, toward} means <i>to</i> a person.", "The endings look like plural endings: {אליי|elay|to me}, {אליך|elecha / elayich|to you}, {אליו|elav|to him}. You use it for coming and calling: {בוא אליי|bo elay|come to me}, {התקשרתי אליו|hitkasharti elav|I called him}. For places, use ל: {אני נוסע לחיפה|ani nose'a lechaifa|I am travelling to Haifa}."],
  yad: ["Next to me", "{ליד|leyad|next to} means <i>next to</i>.", "It takes the regular endings: {לידי|leyadi|next to me}, {לידך|leyadcha / leyadech|next to you}, {לידו|leyado|next to him}."]
 },
 adj: ["Adjectives come after the noun, and they follow it: masculine or feminine, one or many. So every adjective has four forms.",
  "When the noun has {ה|ha|the}, the adjective gets it too: {הבית הגדול|habayit hagadol|the big house}. Without ה on the adjective, it is a full sentence: {הבית גדול|habayit gadol|The house is big}."],
 num: ["Hebrew numbers have a masculine and a feminine form. For counting, phone numbers and the clock, use the feminine: {אחת|achat|one}, {שתיים|shtayim|two}, {שלוש|shalosh|three}.",
  "With a noun, the number follows the noun's gender. And from 3 to 10 it is upside down: the form that ends in ־ה is the <b>masculine</b> one. {שלושה ילדים|shlosha yeladim|three boys} but {שלוש ילדות|shalosh yeladot|three girls}.",
  "<i>One</i> comes after the noun: {יום אחד|yom echad|one day}. <i>Two</i> gets shorter before a noun: {שני ילדים|shnei yeladim|two boys}, {שתי ילדות|shtei yeladot|two girls}. In the street, many Israelis use the feminine for everything. You will be understood, but it is good to know both."],
 numx: `three boys|____ ילדים|שלושה|שלוש|ילד is masculine → the form with ־ה
three girls|____ ילדות|שלוש|שלושה|ילדה is feminine → the short form
one day|יום ____|אחד|אחת|יום is masculine. “One” comes after the noun.
two children|____ ילדים|שני|שתי; שניים|Before a masculine noun, two = שני
two sisters|____ אחיות|שתי|שני; שתיים|Before a feminine noun, two = שתי
five minutes|____ דקות|חמש|חמישה|דקה is feminine → the short form
ten shekels|____ שקלים|עשרה|עשר|שקל is masculine → the form with ־ה
one hour|שעה ____|אחת|אחד|שעה is feminine. “One” comes after the noun.
four days|____ ימים|ארבעה|ארבע|יום is masculine → the form with ־ה
six years|____ שנים|שש|שישה|שנה is feminine, even though its plural ends in ־ים.`,
 q: ["The question word comes first. Hebrew has no <i>do</i> or <i>does</i>: you just ask.",
  "A yes-or-no question is the same as a normal sentence, with a rising voice: {אתה בא?|ata ba?|Are you coming?}",
  "Hebrew has three words for <i>where</i>: {איפה|eifo|where (in what place)} for a place, {לאן|le'an|where to} for a direction, and {מאיפה|me'eifo|where from} for an origin."],
 qtbl: `מה|ma|what
מי|mi|who
איפה|eifo|where
לאן|le'an|where to
מאיפה|me'eifo|where from
מתי|matai|when
למה|lama|why
איך|eich|how
כמה|kama|how much, how many
איזה · איזו|eize · eizo|which (m. · f.)
של מי|shel mi|whose
עם מי|im mi|with whom`,
 qx: `What is this?|____ זה?|מה|מי; איפה|what → מה
Who is this?|____ זה?|מי|מה; מתי|who → מי
Where are you going? (to a man)|____ אתה הולך?|לאן|איפה; מאיפה|A direction → לאן
Where are you from? (to a woman)|____ את?|מאיפה|לאן; איפה|An origin → מאיפה
Which bus goes to the center?|____ אוטובוס נוסע למרכז?|איזה|איזו; מה|אוטובוס is masculine → איזה
Whose bag is this?|____ התיק הזה?|של מי|מי; עם מי|whose → של מי
Who are you going with? (to a man)|____ אתה הולך?|עם מי|של מי; מי|with whom → עם מי
Which apartment do you want? (to a group)|____ דירה אתם רוצים?|איזו|איזה; מה|דירה is feminine → איזו`,
 tp: { pl: "These words say <b>where</b> something is. Most of them stand alone before the noun. Two of them need {ל|le|to} after them: {מתחת ל|mitachat le|under} and {מחוץ ל|michuts le|outside}.",
       tm: "These words say <b>when</b> something happens. Notice that {לפני|lifnei|before, ago, in front of} is used for time and for place." },
 imp: ["A command has three forms: to a man, to a woman, and to a group.",
  "In everyday speech, Israelis often use the future instead of the command, especially with longer verbs: {תסגור את הדלת|tisgor et hadelet|close the door (to a man)}. But the short, common commands in this chapter are used all the time. For <i>don't!</i>, always use {אל|al|don't} with the future: {אל תלך|al telech|don't go}."]
};

/* ---- how each verb group builds its forms ---- */
const BKV = {
 intro: [
  ["p", "Almost every Hebrew verb is built from a <b>root</b> of three letters. The root carries the meaning. A <b>pattern</b> of vowels, prefixes and endings around it tells you the tense and the person."],
  ["pills", `כ · ת · ב|the root: writing
לכתוב|lichtov · to write
כותב|kotev · writes
כתבתי|katavti · I wrote
אכתוב|echtov · I will write`],
  ["p", "The verbs are grouped by pattern. Hebrew calls each group a <i>binyan</i>, a building. Once you know how one verb in a group behaves, you know them all."],
  ["tbl", "Five things a verb can be", `שם הפועל|shem hapo'al|the infinitive: <i>to write</i>. It always starts with ל.
הווה|hove|the present: <i>write, am writing</i>. Four forms: masculine, feminine, and their plurals.
עבר|avar|the past: <i>wrote</i>. The <b>ending</b> shows who did it.
עתיד|atid|the future: <i>will write</i>. A <b>letter at the front</b> shows who will do it.
ציווי|tsivui|the command: <i>write!</i>`],
  ["rule", "The tricky part", "How to spot the tense and the person", [
   ["p", "<b>The past has endings.</b> They are the same for every verb in the language:"],
   ["pills", `־תי|-ti · I
־ת|-ta · you (a man)
־ת|-t · you (a woman)
no ending|he
־ה|-a · she
־נו|-nu · we
־תם|-tem · you (a group)
־ו|-u · they`],
   ["p", "<b>The future has a letter at the front.</b> Also the same for every verb:"],
   ["pills", `א־|I
ת־|you · she
י־|he
נ־|we
ת־ … ־י|you (a woman)
ת־ … ־ו|you (a group)
י־ … ־ו|they`],
   ["p", "<b>The present has no person.</b> It only shows masculine or feminine, one or many. That is why you say the pronoun: {אני כותב|ani kotev|I write, I am writing}."]
  ]]
 ],
 use: {
  present: "The present covers both <i>I live</i> and <i>I am living</i>. It has four forms, and the same form serves אני, אתה and הוא. So you need to say the pronoun.",
  past: "In the past, the ending already tells you who did it. So in everyday speech the pronoun is often dropped for <i>I</i>, <i>you</i> and <i>we</i>: {גרתי בחיפה|garti bechaifa|I lived in Haifa}.",
  future: "In the future, a letter at the front tells you who will do it. The future is also how Hebrew says <i>don't!</i>: {אל|al|don't} + future. And in the street it often replaces the command.",
  imperative: "The command has three forms: to a man, to a woman, and to a group. For <i>don't!</i>, use {אל|al|don't} + future instead.",
  infinitive: "The infinitive always starts with {ל|le / li / la|to}. Use it after {רוצה|rotse|want}, {יכול|yachol|can}, {צריך|tsarich|need to}, {אוהב|ohev|love}, {אפשר|efshar|it is possible}."
 },
 // per group: [who belongs here, present, past, future, imperative]
 grp: {
  "Pa'al 1": ["Short verbs with only two strong letters, like {לגור|lagur|to live}, {לקום|lakum|to get up} and {לבוא|lavo|to come}.",
   "Take the infinitive, drop the ל, and change the vowel to <b>a</b>: la<b>gur</b> → <b>gar</b>. Then add the usual endings: gar, gar<b>a</b>, gar<b>im</b>, gar<b>ot</b>.",
   "The same short base, <b>gar</b>, plus the past endings: gar<b>ti</b>, gar<b>ta</b>, gar<b>nu</b>. Careful: <i>he lived</i> and <i>he lives</i> are both גר, and <i>she lived</i> and <i>she lives</i> are both גרה. The rest of the sentence tells you which.",
   "Take the infinitive and swap the ל for the future letter: <b>la</b>gur → <b>a</b>gur, <b>ta</b>gur, <b>ya</b>gur, <b>na</b>gur.",
   "The infinitive without the ל: gur! guri! guru!"],
  "Pa'al 2": ["Verbs whose infinitive ends in ־וֹת, like {לרצות|lirtsot|to want}, {לקנות|liknot|to buy} and {לשתות|lishtot|to drink}. The last root letter is ה, and it comes and goes.",
   "Vowels o–e, and the word ends in ה: rots<b>e</b>, rots<b>a</b>, rots<b>im</b>, rots<b>ot</b>. The masculine and the feminine are spelled the same, רוצה. Only the last vowel is different.",
   "An <b>i</b> appears before the endings: rats<b>i</b>ti, rats<b>i</b>ta, rats<b>i</b>nu. <i>He</i> is rats<b>a</b>, and <i>she</i> is rats<b>ta</b>.",
   "The forms end in <b>e</b>: ertse, tirtse, yirtse, nirtse. With ־י and ־ו the e drops: tirts<b>i</b>, tirts<b>u</b>.",
   "Like the future without the first letter. In everyday speech most people simply use the future."],
  "Pa'al 3": ["The big, regular group: three strong root letters, like {לכתוב|lichtov|to write}, {ללמוד|lilmod|to learn} and {לעבוד|la'avod|to work}.",
   "Vowels <b>o–e</b>: k<b>o</b>t<b>e</b>v, kotevet, kotvim, kotvot. The ו after the first letter is the mark of this group.",
   "Vowels <b>a–a</b>, plus the endings: k<b>a</b>t<b>a</b>vti, katavta, katav, katva, katavnu, katvu. When the last root letter is ד or ת, a small <b>e</b> is heard before the ending: lamad<b>e</b>ti.",
   "The future letter, then usually an <b>o</b> before the last letter, as in the infinitive: li<b>chtov</b> → e<b>chtov</b>, ti<b>chtov</b>, yi<b>chtov</b>. Some verbs have an <b>a</b> there instead: elm<b>a</b>d, eshm<b>a</b>.",
   "The infinitive without the ל: ktov! kitvi! kitvu! In everyday speech most people use the future: tichtov."],
  "Pi'el": ["Verbs like {לדבר|ledaber|to speak}, {לשלם|leshalem|to pay} and {לטייל|letayel|to travel}. The infinitive starts with <b>le</b> and has the vowels <b>a–e</b>.",
   "It starts with <b>מ</b>: <b>me</b>daber, medaberet, medabrim, medabrot. A מ at the front of the present is the mark of this group and the next three.",
   "The first vowel becomes <b>i</b>: d<b>i</b>barti, dibarta, d<b>i</b>ber, dibra, dibarnu, dibru.",
   "Swap the ל of the infinitive for the future letter: <b>le</b>daber → <b>a</b>daber, <b>te</b>daber, <b>ye</b>daber, <b>ne</b>daber.",
   "The infinitive without the ל: daber! dabri! dabru!"],
  "Hif'il": ["Verbs like {להרגיש|lehargish|to feel}, {להתחיל|lehatchil|to start} and {להזמין|lehazmin|to invite, to order}. The infinitive starts with <b>leha</b> and has an <b>i</b> before the last letter.",
   "The ה of the infinitive becomes <b>מ</b>: le<b>ha</b>rgish → <b>ma</b>rgish, margisha, margishim, margishot.",
   "It starts with <b>hi</b>: <b>hi</b>rgasti, hirgasta, hirgish, hirgisha, hirgashnu, hirgishu.",
   "Swap the <b>leha</b> of the infinitive for the future letter + a: <b>a</b>rgish, <b>ta</b>rgish, <b>ya</b>rgish, <b>na</b>rgish.",
   "The infinitive without the ל, with a small vowel change: hargesh! In everyday speech most people use the future: targish."],
  "Hitpa'el": ["Verbs like {להתקשר|lehitkasher|to call}, {להתלבש|lehitlabesh|to get dressed} and {להשתמש|lehishtamesh|to use}. The infinitive starts with <b>lehit</b>. They are often things you do to yourself, or with each other.",
   "The <b>lehit</b> of the infinitive becomes <b>mit</b>: <b>mit</b>kasher, mitkasheret, mitkashrim, mitkashrot.",
   "It starts with <b>hit</b>: <b>hit</b>kasharti, hitkasharta, hitkasher, hitkashra, hitkasharnu, hitkashru.",
   "Swap the <b>lehi</b> of the infinitive for the future letter: <b>e</b>tkasher, <b>ti</b>tkasher, <b>yi</b>tkasher, <b>ni</b>tkasher.",
   "The infinitive without the ל: hitkasher! In everyday speech most people use the future: titkasher."],
  "Nif'al": ["Verbs like {להיכנס|lehikanes|to enter}, {להיפגש|lehipagesh|to meet} and {להישאר|lehisha'er|to stay}. The infinitive starts with <b>lehi</b>.",
   "It starts with <b>ni</b>: <b>ni</b>chnas, nichneset, nichnasim, nichnasot.",
   "It also starts with <b>ni</b>, plus the endings: <b>ni</b>chnasti, nichnasta, nichnas, nichnesa, nichnasnu, nichnesu. <i>He entered</i> and <i>he enters</i> look the same.",
   "Swap the <b>lehi</b> of the infinitive for the future letter: <b>e</b>kanes, <b>ti</b>kanes, <b>yi</b>kanes, <b>ni</b>kanes.",
   "The infinitive without the ל: hikanes! In everyday speech most people use the future: tikanes."]
 }
};

/* ---- words the book uses that the app's dictionary may not have yet: word|transliteration|meaning ---- */
const BKLEX = `סטודנטית|studentit|student (f.)
מחיפה|mechaifa|from Haifa
בחיפה|bechaifa|in Haifa
חיפה|chaifa|Haifa
דנה|dana|Dana (a woman's name)
ארץ|erets|country, land (f.)
רחובות|rechovot|streets
אלה|ele|these
מהים|mehayam|from the sea
מהצפון|mehatsafon|from the north
לצפון|latsafon|to the north
הצפון|hatsafon|the north
ותה|vete|and tea
התה|hate|the tea
הגדול|hagadol|the big (m.)
ואמא|ve'ima|and mom
ואבא|ve'aba|and dad
לירושלים|lirushalayim|to Jerusalem
מירושלים|mirushalayim|from Jerusalem
הקטנים|haktanim|the small (pl.)
פארק|park|park
לימודים|limudim|studies, classes
שום|shum|any, no · שום דבר = nothing
כלום|klum|nothing
מישהו|mishehu|somebody
הקפה|hakafe|the coffee
תל|tel|Tel · תל אביב = Tel Aviv
מתל|mitel|from Tel (Aviv), than Tel (Aviv)
יכולה|yechola|can (f.)
יכולים|yecholim|can (m. pl.)
יכולות|yecholot|can (f. pl.)
צריכים|tsrichim|need to (m. pl.)
צריכות|tsrichot|need to (f. pl.)
אסור|asur|forbidden, not allowed
כדאי|kedai|worth it, a good idea
חייב|chayav|must, have to (m.)
שזה|sheze|that it, that this
גשם|geshem|rain (m.)
כש|kshe|when
שהיא|shehi|that she
צודקת|tsodeket|right, correct (f.)
כשיש|ksheyesh|when there is
תחנות|tachanot|stations
ארוחות|aruchot|meals
בתי|batei|houses of
חדרי|chadrei|rooms of
ההולדת|hahuledet|the birth
ערבים|aravim|evenings
תעופה|te'ufa|flight, flying
עורך|orech|editor · עורך דין = lawyer
דין|din|law
תעודת|te'udat|certificate of
זהות|zehut|identity
בשעה|besha'a|at (the hour)
בתאילנד|betailand|in Thailand
כוח|koach|strength, energy (m.)
הכי|hachi|the most
פחות|pachot|less
כך|kach|so, this way
ממני|mimeni|from me, than me
וחצי|vachetsi|and a half
ורבע|vareva|and a quarter
ועשרה|va'asara|and ten
נתראה|nitra'e|see you (we will see each other)
שקלים|shkalim|shekels
למרכז|lamerkaz|to the center
איזו|eizo|which (f.)
לשלוש|lishlosh|for three
באסה|basa|a bummer, too bad
וואלה|wala|really? · wow
בקטנה|bektana|no big deal
מגניב|magniv|cool
תכלס|tachles|the bottom line
שבאת|shebat|that you came (to a woman)
מעולה|me'ule|excellent
שיהיה|sheyihye|whatever, fine
ואני|va'ani|and I
ושתי|ushtei|and two (f.)
בטורונטו|betoronto|in Toronto
והאחיות|vehaachayot|and the sisters
בוונקובר|bevankuver|in Vancouver
ונועם|venoam|and Noam
והיא|vehi|and she, and it (f.)
מוותרת|mevateret|gives up (f.)
ויוסי|veyosi|and Yossi
ולחם|velechem|and bread
ודיברו|vedibru|and they talked
נהדר|nehedar|wonderful
החמישה|hachamisha|the fifth
לשוק|lashuk|to the market
אישה|isha|a woman
דוכנים|duchanim|stalls
וירקות|virakot|and vegetables
התפוזים|hatapuzim|the oranges
לקילו|lakilo|a kilo, per kilo
בדוכן|baduchan|at the stall
הביקור|habikur|the visit
ודנה|vedana|and Dana
ומשם|umisham|and from there
ושקט|veshaket|and quiet
והאוויר|veha'avir|and the air
נחל|nachal|a stream
ושמחים|usmechim|and happy (pl.)
לחוצה|lechutsa|stressed (f.)
המנהלת|hamenahelet|the manager (f.)
לקפה|lekafe|for coffee
וסיפרה|vesipra|and she told
ואף|ve'af|and no-
לרינה|lerina|to Rina
צעיף|tsa'if|a scarf
מוצאים|mots'im|find (pl.)
ויפה|veyafe|and nice
מתלבט|mitlabet|can't decide (m.)
בטוחה|betucha|sure (f.)
שדנה|shedana|that Dana
הקבוע|hakavu'a|the usual
והייתי|vehayiti|and I was
ישראלית|yisre'elit|an Israeli (f.)
לדנה|ledana|to Dana
ליוסי|leyosi|to Yossi
לתל|letel|to Tel (Aviv)
מדנה|midana|from Dana
לתשע|letesha|to nine
ישראל|yisra'el|Israel
ינואר|yanuar|January
פברואר|februar|February
מרץ|merts|March
אפריל|april|April
מאי|mai|May
יוני|yuni|June
יולי|yuli|July
אוגוסט|ogust|August
ספטמבר|september|September
אוקטובר|oktober|October
נובמבר|november|November
דצמבר|detsember|December
חורף|choref|winter
קיץ|kayits|summer
סתיו|stav|autumn
במאי|bemai|in May
באוגוסט|be'ogust|in August
בינואר|beyanuar|in January
ביולי|beyuli|in July
ביוני|beyuni|in June
בדצמבר|bedetsember|in December
בעשרים|be'esrim|on the twentieth
ושלך|veshelcha / veshelach|and yours
והתיק|vehatik|and the bag
שאני|she'ani|that I
רינה|rina|Rina (a woman's name)
מרינה|merina|from Rina
ויש|veyesh|and there is
והוא|vehu|and he
והשכנים|vehashchenim|and the neighbors
שכנים|shchenim|neighbors
והדרך|vehaderech|and the way
וטעים|veta'im|and tasty
והחנות|vehachanut|and the store
והחולצה|vehachultsa|and the shirt
הלבנה|halevana|the white (f.)
האדומה|ha'aduma|the red (f.)
ועשר|va'eser|and ten
הבת|habat|the daughter
והבן|vehaben|and the son
וזה|veze|and this
שישים|shishim|sixty
ושמונה|ushmone|and eight
וחמש|vechamesh|and five
ולמה|velama|and why
ועכשיו|ve'achshav|and now
ואיך|ve'eich|and how
ולקרוא|velikro|and to read
ויורד|veyored|and it comes down · יורד גשם = it is raining
ובערב|uva'erev|and in the evening
ונחתי|venachti|and I rested
ואורז|ve'orez|and rice
שנתיים|shnatayim|two years
לסוף|lesof|for the end of
שנצא|shenetse|that we will go out
ליפן|leyapan|to Japan
שהם|shehem|that they
ים|yam|sea
הפעלים|hape'alim|the verbs
תוכניות|tochniyot|plans
להיום|lehayom|for today
לקניות|likniyot|shopping, to the shops
כרגיל|karagil|as usual
עמוס|amus|busy, packed
שלא|shelo|that … not
ולפעמים|velif'amim|and sometimes
סתם|stam|just, simply
חופשי|chofshi|free
שאתה|she'ata|that you (to a man)
שאת|she'at|that you (to a woman)
ושקטה|veshketa|and quiet (f.)
ממליץ|mamlits|recommend (m.)
ממליצה|mamlitsa|recommend (f.)
השוק|hashuk|the market
הפנוי|hapanuy|the free
ואתה|ve'ata|and you (to a man)
מקנדה|mikanada|from Canada
וחברות|vechaverot|and friends (f.)
ומי|umi|and who
והספר|vehasefer|and the book
ואת|ve'at|and you (to a woman)
ואיפה|ve'eifo|and where
מצוין|metsuyan|excellent
מותר|mutar|allowed
הסוף|hasof|the end
ומה|uma|and what
ומחר|umachar|and tomorrow
והדירה|vehadira|and the apartment
חצי|chetsi|half
בתשע|betesha|at nine
רבע|reva|a quarter
לארבע|le'arba|to four
ואחות|ve'achot|and a sister
רופאה|rof'a|doctor (f.)
וזאת|vezot|and this (f.)
ולך|velecha / velach|and you
שיש|sheyesh|that there is
כואב|ko'ev|hurts
המסיבה|hamesiba|the party
והייתה|vehayta|and there was (f.)
הראשון|harishon|the first (m.)
ראשונה|rishona|first (f.)
הקומה|hakoma|the floor
השני|hasheni|the second (m.)
שנייה|shniya|second (f.)
השלישי|hashlishi|the third (m.)
האחרונה|ha'achrona|the last (f.)
אחרון|acharon|last (m.)
אחרונה|achrona|last (f.)
קומה|koma|floor, storey
ומתי|umatai|and when
מזומן|mezuman|cash
מפה|mipo|from here
ואז|ve'az|and then
תלמיד|talmid|student, pupil
כתובת|ktovet|address
ספרייה|sifriya|library
השבוע|hashavua|the week, this week
דירות|dirot|apartments
שיעורים|shi'urim|lessons
מתעניינת|mit'anyenet|is interested (f.)
מפחד|mefached|is afraid (m.)
סומכת|somechet|trusts, relies on (f.)
מפתח|mafte'ach|key (m.)
המשפט|hamishpat|the sentence
למטה|lemata|down, downstairs
עצמך|atsmecha / atsmech|yourself
המייל|hameil|the email
נועם|no'am|Noam (a man's name)
לנועם|leno'am|to Noam
פתיחה|pticha|opening
רחוב|rechov|street
הרצל|hertsl|Herzl (a street name)
מהתחנה|mehatachana|from the station
משמאל|mismol|on the left
הכחולה|hakchula|the blue (f.)
בבניין|babinyan|in the building
הצינורות|hatsinorot|the pipes
אי|i|lack of, un-
הנוחות|hanochut|the comfort
ועד|va'ad|committee
חוגגת|chogeget|celebrates (f.)
במרץ|bemerts|in March
הירקון|hayarkon|the Yarkon, a river and park in Tel Aviv
האגם|ha'agam|the lake
שמיכה|smicha|blanket
ואנחנו|va'anachnu|and we
נא|na|please (on signs and notices)
לאשר|le'asher|to confirm
הגעה|haga'a|coming, arrival
רפואה|refu'a|healing, medicine
שלמה|shlema|full, complete (f.)
מיכל|michal|Michal (a woman's name)
לקשישים|lakshishim|for the elderly
בשכונה|bashchuna|in the neighborhood
ניסיון|nisayon|experience
לב|lev|heart
שירה|shira|Shira (a woman's name)
היי|hei|hi (an everyday greeting)
נשמע|nishma|how are you? (lit. is heard)
השאר|hashe'ar|the rest
במרכז|bamerkaz|at the center
הקהילתי|hakehilati|of the community
`;

/* ---- sentences where one word needs a different reading than the app's first choice: sentence → transliteration ---- */
const BKTR = {
 "הוא אוהב את הדירה והיא לא יקרה": "hu ohev et hadira vehi lo yekara",
 "היא נפגשת עם יוסי בבית הקפה הקבוע שלהם": "hi nifgeshet im yosi beveit hakafe hakavu'a shelahem",
 "את זוכרת את היום הראשון שלך פה שואל יוסי": "at zocheret et hayom harishon shelach po sho'el yosi",
 "ועכשיו את מדברת עברית כמו ישראלית": "ve'achshav at medaberet ivrit kmo yisre'elit",
 "לפני הארוחה הם קנו פרחים ולחם": "lifnei ha'arucha hem kanu prachim velechem",
 "סליחה איך מגיעים לשוק היא שאלה אישה ברחוב": "slicha eich magi'im lashuk hi sha'ala isha barechov",
 "נו את באה": "nu at ba'a",
 "אחרי השיעור היא עובדת בבית קפה": "acharei hashi'ur hi ovedet beveit kafe",
 "בערב היא עייפה אבל היא כותבת מילים חדשות במחברת": "ba'erev hi ayefa aval hi kotevet milim chadashot bamachberet",
 "את תהיי מורה טובה": "at tihyi mora tova",
 "אני אהיה מורה": "ani ehye mora",
 "תהיה לך דירה יפה": "tihye lecha dira yafa",
 "חדר השינה": "chadar hashena",
 "חדרי שינה": "chadrei shena",
 "חדר אוכל": "chadar ochel",
 "זה יותר מדי רחוק": "ze yoter midai rachok",
 "נדבר אחר כך": "nedaber achar kach",
 "ילדות טובות": "yeladot tovot",
 "ילדות קטנות": "yeladot ktanot",
 "אמא שלי מורה": "ima sheli mora",
 "נראה לי שכן": "nir'e li sheken",
 "זה יקר מדי בשבילי": "ze yakar midai bishvili",
 "קר לך": "kar lach",
 "בא לך תה חם": "ba lach te cham",
 "זאת הפעם הראשונה שלך בישראל": "zot hapa'am harishona shelach beyisrael",
 "ומתי השיעור הראשון שלך": "umatai hashi'ur harishon shelach",
 "בטח רוצה קבלה": "betach rotsa kabala",
 "יש הרבה מקום רוצה עוד קפה": "yesh harbe makom rotsa od kafe",
 "אני רוצה ללכת לים אתה יכול לבוא": "ani rotsa lalechet layam ata yachol lavo",
 "אני יוסי את מישראל": "ani yosi at miyisrael",
 "ומה את עושה בסוף השבוע": "uma at osa besof hashavua",
 "ומה את עושה ביום שישי בערב": "uma at osa beyom shishi ba'erev",
 "אין בעיה יש לך זמן עכשיו": "ein be'aya yesh lach zman achshav",
 "זאת הדירה שלך": "zot hadira shelach",
 "יש לך חברים טובים פה": "yesh lach chaverim tovim po",
 "איפה היית אתמול": "eifo hayita etmol",
 "כן ואת את קוראת ספר": "ken ve'at at kor'et sefer",
 "מה שלומך": "ma shlomcha",
 "מה את מעדיפה ים או הרים": "ma at ma'adifa yam o harim",
 "מה אתה מעדיף ים או הרים": "ma ata ma'adif yam o harim",
 "אני רוצה תה ואתה": "ani rotsa te ve'ata",
 "אז יום ההולדת שלך בקרוב": "az yom hahuledet shelach bekarov",
 "התקשרת לאמא": "hitkashart le'ima",
 "התקשרת אליו": "hitkashart elav",
 "טיילת בישראל": "tiyalt beyisrael",
 "ראית את דני": "ra'it et dani",
 "קיבלת הודעה מרינה": "kibalt hoda'a merina",
 "מה היא רוצה ממך": "ma hi rotsa mimech",
 "מה אמרת לה": "ma amart la",
 "יש לך זמן היום": "yesh lach zman hayom",
 "כן אני בא איתך": "ken ani ba itach",
 "הדירה החדשה שלך גדולה": "hadira hachadasha shelach gdola",
 "בת כמה הבת שלך": "bat kama habat shelach",
 "בן כמה אבא שלך": "ben kama aba shelach",
 "אבל את שמחה": "aval at smecha",
 "איזה צבע את אוהבת": "eize tseva at ohevet",
 "בני כמה הם": "bnei kama hem",
 "בני שלוש חמש ועשר": "bnei shalosh chamesh va'eser",
 "היא בת שתים עשרה": "hi bat shteim esre",
 "הוא בן חמש עשרה": "hu ben chamesh esre",
 "היא יפה אבל אני רוצה את האדומה": "hi yafa aval ani rotsa et ha'aduma",
 "ואיפה את בערב": "ve'eifo at ba'erev",
 "ומה את עושה אחרי העבודה": "uma at osa acharei ha'avoda"
};

/* ---- more hand-written chapters ---- */
Object.assign(BKC, {
fam: { t: "My family", he: "אמא · אבא · אח", sub: "Family words, and how to say my, your, his.",
 learn: [
  ["tbl", "The family", `אמא|ima|mom
אבא|aba|dad
אח|ach|brother
אחות|achot|sister
בן|ben|son
בת|bat|daughter
סבא|saba|grandpa
סבתא|savta|grandma
הורים|horim|parents
ילדים|yeladim|children
משפחה|mishpacha|family`],
  ["p", "For <i>my</i>, say the family word and then {שלי|sheli|my, mine}."],
  ["ex", `אמא *שלי|my mom
אחות *שלו|his sister
ההורים *שלנו|our parents
יש לי אח ואחות|I have a brother and a sister`],
  ["more", "short forms you will hear", [
   ["p", "Some family words can also take the ending directly: {אחי|achi|my brother}, {אחותי|achoti|my sister}, {בעלי|ba'ali|my husband}, {אשתי|ishti|my wife}."],
   ["p", "They mean the same as the long form. The long form is always fine."]
  ]]
 ],
 secs: [
  { t: "Who is it?", lead: "Read the Hebrew and choose the English.", type: "pick", rows: `סבתא|grandma|grandpa; sister; mom|
אח|brother|sister; son; dad|
בת|daughter|son; sister; mom|
הורים|parents|children; brothers; family|
אחות|sister|brother; daughter; grandma|
סבא|grandpa|grandma; dad; son|
בן|son|daughter; brother; dad|
משפחה|family|parents; children; friends|` },
  { t: "My, his, our", lead: "Choose the right word.", type: "mc", rows: `My mom is a teacher.|אמא ____ מורה.|שלי|שלו; שלנו|my → שלי
His sister lives in Haifa.|אחות ____ גרה בחיפה.|שלו|שלה; שלי|his → שלו
Our parents are at home.|ההורים ____ בבית.|שלנו|שלהם; שלי|our → שלנו
I have two brothers.|יש לי שני ____.|אחים|אחיות; אח|brothers → אחים
She has a daughter.|יש לה ____.|בת|בן; אח|daughter → בת
Her grandpa is from Jerusalem.|סבא ____ מירושלים.|שלה|שלו; שלי|her → שלה
Their children are small.|הילדים ____ קטנים.|שלהם|שלנו; שלכם|their → שלהם
Is this your brother? (to a woman)|זה אח ____?|שלך|שלי; שלו|your → שלך` },
  { t: "Build the sentence", lead: "Tap the words in the right order. Some words are traps.", type: "build", rows: `I have a brother and a sister.|יש לי אח ואחות|אין; אחים
My dad is a doctor.|אבא שלי רופא|שלו; רופאה
This is my family.|זאת המשפחה שלי|זה; שלו` }
 ],
 talk: `דנה|זאת המשפחה שלך?|Is this your family?
יוסי|כן. זה אבא שלי, וזאת אמא שלי.|Yes. This is my dad, and this is my mom.
דנה|יש לך אחים?|Do you have brothers and sisters?
יוסי|יש לי אח ואחות.|I have a brother and a sister.
דנה|איפה הם גרים?|Where do they live?
יוסי|אח שלי גר בחיפה, ואחות שלי גרה בתל אביב.|My brother lives in Haifa, and my sister lives in Tel Aviv.` },

feel: { t: "I'm cold, I feel like…", he: "קר לי · בא לי", sub: "Hebrew says “it is cold to me”.",
 learn: [
  ["p", "For many feelings, Hebrew doesn't say <i>I am</i>. It says <i>it is … to me</i>, with {לי|li|to me}."],
  ["tbl", "Feelings with לי", `קר לי|kar li|I'm cold
חם לי|cham li|I'm hot
קשה לי|kashe li|it's hard for me
טוב לי|tov li|I feel good
כואב לי|ko'ev li|it hurts
בא לי|ba li|I feel like (something)
נראה לי|nir'e li|it seems to me, I think
לא אכפת לי|lo ichpat li|I don't mind`],
  ["rule", "Good to know", "Change לי to change the person", [
   ["ex", `קר *לו|He is cold
חם *לנו|We are hot
קשה *לה|It's hard for her
בא *לך קפה?|Do you feel like coffee?`]
  ]],
  ["p", "Other feelings are plain adjectives, as usual: {אני עייף|ani ayef|I am tired}."]
 ],
 secs: [
  { t: "Choose the right word", lead: "Who feels it?", type: "mc", rows: `I'm cold.|קר ____.|לי|אני; שלי|it is cold to me → לי
He is hot.|חם ____.|לו|הוא; לה|to him → לו
It's hard for us.|קשה ____.|לנו|אנחנו; להם|to us → לנו
Do you feel like tea? (to a man)|בא ____ תה?|לך|אתה; לי|to you → לך
I think so.|____ לי שכן.|נראה|בא; קר|it seems to me → נראה לי
I don't mind.|לא ____ לי.|אכפת|בא; קר|I don't mind → לא אכפת לי
She is cold.|קר ____.|לה|היא; לו|to her → לה
I feel like sleeping.|____ לי לישון.|בא|קר; חם|I feel like → בא לי` },
  { t: "Build the sentence", lead: "Tap the words in the right order. Some words are traps.", type: "build", rows: `I'm very cold.|קר לי מאוד // מאוד קר לי|אני; חם
Do you feel like coffee? (to a woman)|בא לך קפה?|את; לי
It's hard for me to get up in the morning.|קשה לי לקום בבוקר|אני; קם` }
 ],
 talk: `יוסי|קר לך?|Are you cold?
דנה|כן, קצת קר לי.|Yes, I'm a bit cold.
יוסי|בא לך תה חם?|Do you feel like hot tea?
דנה|כן, תודה. ולך?|Yes, thanks. And you?
יוסי|לי בא קפה.|I feel like coffee.
דנה|נראה לי שיש פה בית קפה טוב.|I think there is a good café here.` },

was: { t: "There was, there will be", he: "היה · יהיה", sub: "יש and אין in the past and the future.",
 learn: [
  ["p", "{יש|yesh|there is} and {אין|ein|there isn't} only live in the present. In the past and the future, the verb <i>to be</i> takes over."],
  ["pills", `יש ← היה ← יהיה|there is → there was → there will be
אין ← לא היה ← לא יהיה|there isn't → there wasn't → there won't be`],
  ["ex", `*היה גשם|There was rain
*יהיה זמן|There will be time
*לא היה מקום|There was no room`],
  ["rule", "The tricky part", "The verb copies the thing", [
   ["p", "Masculine, feminine or plural: the verb follows the thing that was there."],
   ["ex", `*היה שיעור|There was a lesson
*הייתה מסיבה|There was a party
*היו הרבה אנשים|There were a lot of people`]
  ]]
 ],
 secs: [
  { t: "Choose the right form", lead: "Past or future? Masculine, feminine or plural?", type: "mc", rows: `There was a lesson yesterday.|אתמול ____ שיעור.|היה|הייתה; יהיה|שיעור is masculine, past → היה
There will be a party tomorrow.|מחר ____ מסיבה.|תהיה|יהיה; הייתה|מסיבה is feminine, future → תהיה
There were a lot of people.|____ הרבה אנשים.|היו|היה; יהיו|Plural, past → היו
There was no time.|לא ____ זמן.|היה|הייתה; יש|זמן is masculine, past → לא היה
There will be rain tomorrow.|מחר ____ גשם.|יהיה|תהיה; היה|גשם is masculine, future → יהיה
There was a problem.|____ בעיה.|הייתה|היה; תהיה|בעיה is feminine, past → הייתה
There won't be room.|לא ____ מקום.|יהיה|היה; תהיה|מקום is masculine, future → לא יהיה
There will be guests on Saturday.|בשבת ____ אורחים.|יהיו|היו; יהיה|Plural, future → יהיו` },
  { t: "Flip it", lead: "Say the second sentence out loud. Then tap to check yourself.", type: "flip", labs: ["Now", "Then"], rows: `יש זמן.|היה זמן.|There is time → There was time.
אין בעיה.|לא הייתה בעיה.|There is no problem → There was no problem.
יש הרבה אנשים.|היו הרבה אנשים.|There are a lot of people → There were a lot of people.
יש שיעור היום.|יהיה שיעור מחר.|There is a lesson today → There will be a lesson tomorrow.` }
 ],
 talk: `דנה|איך הייתה המסיבה?|How was the party?
יוסי|הייתה מסיבה טובה. היו הרבה אנשים.|It was a good party. There were a lot of people.
דנה|היה אוכל טוב?|Was there good food?
יוסי|כן, והייתה מוזיקה טובה.|Yes, and there was good music.
דנה|מתי תהיה עוד מסיבה?|When will there be another party?
יוסי|בשבוע הבא, ואת באה!|Next week, and you are coming!` },

ord: { t: "First, second, last", he: "ראשון · שני · שלישי", sub: "The first day, the second floor, the last lesson.",
 learn: [
  ["tbl", "Masculine · feminine", `ראשון · ראשונה|rishon · rishona|first
שני · שנייה|sheni · shniya|second
שלישי · שלישית|shlishi · shlishit|third
רביעי · רביעית|revi'i · revi'it|fourth
חמישי · חמישית|chamishi · chamishit|fifth
אחרון · אחרונה|acharon · achrona|last`, "pairs"],
  ["p", "They are adjectives: they come after the noun and copy it."],
  ["ex", `היום *הראשון|the first day
הפעם *הראשונה|the first time
הקומה *השנייה|the second floor
השיעור *האחרון|the last lesson`]
 ],
 secs: [
  { t: "Choose the right form", lead: "Is the noun masculine or feminine?", type: "mc", rows: `the first day|היום ____|הראשון|הראשונה; ראשון|יום is masculine.
the first time|הפעם ____|הראשונה|הראשון; ראשונה|פעם is feminine.
the second floor|הקומה ____|השנייה|השני; שנייה|קומה is feminine.
the third lesson|השיעור ____|השלישי|השלישית; שלישי|שיעור is masculine.
the last week|השבוע ____|האחרון|האחרונה; אחרון|שבוע is masculine.
the last year|השנה ____|האחרונה|האחרון; אחרונה|שנה is feminine.
the second day|היום ____|השני|השנייה; שני|יום is masculine.
This is my first time in Israel.|זאת הפעם ____ שלי בישראל.|הראשונה|הראשון; ראשון|פעם is feminine.` },
  { t: "Build the sentence", lead: "Tap the words in the right order. Some words are traps.", type: "build", rows: `This is the first lesson.|זה השיעור הראשון|הראשונה; זאת
I live on the third floor.|אני גר בקומה השלישית|השלישי; קומה` }
 ],
 talk: `יוסי|זאת הפעם הראשונה שלך בישראל?|Is this your first time in Israel?
דנה|לא, זאת הפעם השנייה.|No, it's the second time.
יוסי|איפה את גרה?|Where do you live?
דנה|בתל אביב, בקומה השלישית.|In Tel Aviv, on the third floor.
יוסי|ומתי השיעור הראשון שלך?|And when is your first lesson?
דנה|ביום ראשון בבוקר.|On Sunday morning.` },

shop: { t: "Prices and shopping", he: "כמה זה עולה?", sub: "Asking, paying, and the words you really need.",
 learn: [
  ["tbl", "In the shop", `כמה זה עולה?|kama ze ole?|How much does it cost?
זה עולה עשרים שקל|ze ole esrim shekel|It costs twenty shekels
יקר|yakar|expensive
זול|zol|cheap
אפשר לשלם בכרטיס?|efshar leshalem bekartis?|Can I pay by card?
מזומן|mezuman|cash
קבלה|kabala|a receipt
יש לכם…?|yesh lachem…?|Do you have…?`],
  ["rule", "Good to know", "שקל stays singular", [
   ["p", "After a number, Israelis usually say {שקל|shekel|shekel}, not {שקלים|shkalim|shekels}: {עשרים שקל|esrim shekel|twenty shekels}."]
  ]]
 ],
 secs: [
  { t: "Choose the right word", lead: "In the shop.", type: "mc", rows: `How much does it cost?|כמה זה ____?|עולה|יקר; שקל|costs → עולה
It's too expensive.|זה ____ מדי.|יקר|זול; עולה|expensive → יקר
Can I pay by card?|אפשר ____ בכרטיס?|לשלם|משלם; שילמתי|After אפשר → the infinitive
Do you have a bigger size?|יש לכם מידה יותר ____?|גדולה|גדול; גדולים|מידה is feminine.
It costs fifty shekels.|זה עולה ____ שקל.|חמישים|חמש; חמישה|fifty → חמישים
This is cheap.|זה ____.|זול|יקר; עולה|cheap → זול
Can I get a receipt?|אפשר לקבל ____?|קבלה|מזומן; כרטיס|a receipt → קבלה
Thirty shekels, please.|שלושים ____, בבקשה.|שקל|שקלים; כסף|After a number, usually שקל.` },
  { t: "Build the sentence", lead: "Tap the words in the right order. Some words are traps.", type: "build", rows: `How much does it cost?|כמה זה עולה?|יקר; איפה
Can I pay in cash?|אפשר לשלם במזומן?|משלם; כרטיס
It's too expensive for me.|זה יקר מדי בשבילי|זול; שלי` }
 ],
 talk: `דנה|סליחה, כמה זה עולה?|Excuse me, how much does this cost?
מוכר|שלושים שקל.|Thirty shekels.
דנה|יש לכם מידה יותר גדולה?|Do you have a bigger size?
מוכר|כן, בבקשה.|Yes, here you are.
דנה|אפשר לשלם בכרטיס?|Can I pay by card?
מוכר|בטח. רוצה קבלה?|Sure. Would you like a receipt?
דנה|כן, תודה רבה.|Yes, thank you very much.` },

dir: { t: "Directions", he: "ימינה · שמאלה · ישר", sub: "Where is it, and how do I get there?",
 learn: [
  ["tbl", "Finding the way", `איפה…?|eifo…?|Where is…?
איך מגיעים ל…?|eich magi'im le…?|How do you get to…?
ימינה|yamina|to the right
שמאלה|smola|to the left
ישר|yashar|straight
קרוב|karov|near
רחוק|rachok|far
ליד|leyad|next to
מול|mul|opposite
ברגל|baregel|on foot`],
  ["ex", `איפה התחנה?|Where is the station?
לך *ישר ואז *ימינה|Go straight and then right (to a man)
זה *קרוב, חמש דקות ברגל|It's near, five minutes on foot
זה *ליד הבנק|It's next to the bank`]
 ],
 secs: [
  { t: "Choose the right word", lead: "On the street.", type: "mc", rows: `Go straight. (to a man)|לך ____.|ישר|ימינה; רחוק|straight → ישר
It's far from here.|זה ____ מפה.|רחוק|קרוב; ישר|far → רחוק
How do you get to the sea?|איך ____ לים?|מגיעים|הולך; איפה|How do you get to = איך מגיעים ל
It's next to the bank.|זה ____ הבנק.|ליד|ישר; פה|next to → ליד
Where is the bus station?|____ תחנת האוטובוס?|איפה|לאן; מתי|where → איפה
Go straight and then left. (to a man)|לך ישר ואז ____.|שמאלה|ימינה; רחוק|to the left → שמאלה
It's very near.|זה ____ מאוד.|קרוב|רחוק; ימינה|near → קרוב
Five minutes on foot.|חמש דקות ____.|ברגל|ישר; רחוק|on foot → ברגל` },
  { t: "Build the sentence", lead: "Tap the words in the right order. Some words are traps.", type: "build", rows: `Where is the station?|איפה התחנה?|לאן; מתי
It's five minutes on foot.|זה חמש דקות ברגל|רחוק; שעה
Go straight and then left. (to a man)|לך ישר ואז שמאלה|ימינה; לכי` }
 ],
 talk: `דנה|סליחה, איפה תחנת האוטובוס?|Excuse me, where is the bus station?
יוסי|זה לא רחוק. לכי ישר, ואז ימינה.|It's not far. Go straight, and then right.
דנה|זה ליד הבנק?|Is it next to the bank?
יוסי|כן, מול הבנק.|Yes, opposite the bank.
דנה|כמה זמן זה ברגל?|How long is it on foot?
יוסי|חמש דקות.|Five minutes.
דנה|תודה רבה!|Thank you very much!` },

root: { t: "Word families", he: "כ · ת · ב", sub: "One root, many words.",
 learn: [
  ["p", "Most Hebrew words grow from a root of three letters. When you know the root, you can often guess a new word."],
  ["tbl", "The root כ־ת־ב · writing", `לכתוב|lichtov|to write
מכתב|michtav|a letter
כתובת|ktovet|an address`],
  ["tbl", "The root ל־מ־ד · learning", `ללמוד|lilmod|to learn
תלמיד|talmid|a student, a pupil
לימודים|limudim|studies`],
  ["tbl", "The root ע־ב־ד · working", `לעבוד|la'avod|to work
עבודה|avoda|work, a job
עובד|oved|works · a worker`],
  ["tbl", "The root ס־פ־ר · telling", `ספר|sefer|a book
סיפור|sipur|a story
ספרייה|sifriya|a library`],
  ["rule", "Good to know", "Look for the three letters", [
   ["p", "The letters around the root change, but the three root letters stay in the same order."]
  ]]
 ],
 secs: [
  { t: "Which root?", lead: "Find the three letters.", type: "pick", plain: 1, rows: `מכתב|כ־ת־ב|ל־מ־ד; ס־פ־ר|a letter
תלמיד|ל־מ־ד|כ־ת־ב; ע־ב־ד|a student
עבודה|ע־ב־ד|ס־פ־ר; ל־מ־ד|work, a job
סיפור|ס־פ־ר|כ־ת־ב; ע־ב־ד|a story
כתובת|כ־ת־ב|ס־פ־ר; ל־מ־ד|an address
לימודים|ל־מ־ד|ע־ב־ד; כ־ת־ב|studies
ספרייה|ס־פ־ר|ל־מ־ד; ע־ב־ד|a library
עובד|ע־ב־ד|כ־ת־ב; ס־פ־ר|a worker` },
  { t: "Guess the meaning", lead: "Use the root to help you.", type: "pick", rows: `מכתב|a letter|a book; a lesson|From כ־ת־ב, writing.
תלמיד|a student|a teacher; a worker|From ל־מ־ד, learning.
סיפור|a story|a letter; a job|From ס־פ־ר, telling.
כתובת|an address|a library; a story|From כ־ת־ב, writing.
ספרייה|a library|a school; an address|From ס־פ־ר: a place of books.
לימודים|studies|work; stories|From ל־מ־ד, learning.` }
 ],
 talk: `יוסי|מה את עושה?|What are you doing?
דנה|אני כותבת מכתב לסבתא שלי.|I am writing a letter to my grandma.
יוסי|יפה! יש לך את הכתובת שלה?|Nice! Do you have her address?
דנה|כן. ומה אתה עושה?|Yes. And what are you doing?
יוסי|אני קורא סיפור בעברית. זה בשביל הלימודים.|I am reading a story in Hebrew. It's for my studies.` }
});

/* ---- a short conversation for each chapter: speaker|Hebrew|English ---- */
const BKTALK = {
alef: `דנה|שלום!|Hello!
יוסי|שלום! מה נשמע?|Hello! How are you?
דנה|טוב, תודה. ואתה?|Good, thanks. And you?
יוסי|הכול טוב.|All good.`,
pron: `דנה|שלום, אני דנה. מי אתה?|Hello, I'm Dana. Who are you?
יוסי|אני יוסי. את מישראל?|I'm Yossi. Are you from Israel?
דנה|לא, אני מקנדה. ואתה?|No, I'm from Canada. And you?
יוסי|אני מחיפה.|I'm from Haifa.
דנה|נעים מאוד!|Nice to meet you!`,
gender: `יוסי|זאת הדירה שלך?|Is this your apartment?
דנה|כן. דירה קטנה, אבל טובה.|Yes. A small apartment, but a good one.
יוסי|יש לך חברים טובים פה?|Do you have good friends here?
דנה|כן, יש לי חברים טובים וחברות טובות.|Yes, I have good friends, men and women.`,
ze: `יוסי|מה זה?|What is this?
דנה|זה ספר חדש.|This is a new book.
יוסי|ומי זאת?|And who is this?
דנה|זאת אחות שלי.|This is my sister.
יוסי|והספר הזה טוב?|And is this book good?
דנה|כן, הספר הזה טוב מאוד.|Yes, this book is very good.`,
ha: `דנה|איפה אתה?|Where are you?
יוסי|אני בבית. ואת?|I'm at home. And you?
דנה|אני בעבודה, בתל אביב.|I'm at work, in Tel Aviv.
יוסי|ואיפה הילדים?|And where are the children?
דנה|הילדים בבית הספר.|The children are at school.
יוסי|אני הולך לים. את באה?|I'm going to the sea. Are you coming?`,
yesh: `יוסי|יש קפה?|Is there coffee?
דנה|יש קפה, אבל אין סוכר.|There is coffee, but there is no sugar.
יוסי|אין בעיה. יש לך זמן עכשיו?|No problem. Do you have time now?
דנה|כן, יש לי קצת זמן.|Yes, I have a little time.`,
neg: `דנה|אתה בא מחר?|Are you coming tomorrow?
יוסי|לא, אני לא יכול. אין לי זמן.|No, I can't. I don't have time.
דנה|אל תדאג, זה בסדר.|Don't worry, it's fine.
יוסי|אני לא עובד ביום שישי.|I don't work on Friday.
דנה|טוב. אל תשכח!|Good. Don't forget!`,
et: `דנה|אתה מכיר את תל אביב?|Do you know Tel Aviv?
יוסי|כן, אני אוהב את העיר הזאת.|Yes, I love this city.
דנה|ראית את הים?|Did you see the sea?
יוסי|כן. ואת? את קוראת ספר?|Yes. And you? Are you reading a book?
דנה|כן, אני קוראת את הספר החדש שלי.|Yes, I'm reading my new book.`,
inf: `יוסי|מה את רוצה לעשות היום?|What do you want to do today?
דנה|אני רוצה ללכת לים. אתה יכול לבוא?|I want to go to the sea. Can you come?
יוסי|אני צריך לעבוד עד שלוש.|I need to work until three.
דנה|אפשר ללכת אחרי שלוש.|We can go after three.
יוסי|מצוין. אני אוהב לשבת ליד הים.|Excellent. I love to sit by the sea.`,
conn: `דנה|אתה בא לשיעור?|Are you coming to the lesson?
יוסי|אני רוצה לבוא, אבל אני עייף.|I want to come, but I'm tired.
דנה|אז אולי מחר?|So maybe tomorrow?
יוסי|כן, כי מחר יש לי זמן.|Yes, because tomorrow I have time.
דנה|אני חושבת שזה רעיון טוב.|I think that's a good idea.`,
smi: `יוסי|איפה בית הספר?|Where is the school?
דנה|ליד בית הקפה.|Next to the café.
יוסי|ומה את עושה בסוף השבוע?|And what are you doing on the weekend?
דנה|יש לי יום הולדת!|I have a birthday!
יוסי|מזל טוב!|Congratulations!`,
haya: `דנה|איפה היית אתמול?|Where were you yesterday?
יוסי|הייתי בירושלים. היה לי יום טוב.|I was in Jerusalem. I had a good day.
דנה|היה חם?|Was it hot?
יוסי|כן, היה חם מאוד. ומחר?|Yes, it was very hot. And tomorrow?
דנה|מחר אני אהיה בבית. יהיו לנו אורחים.|Tomorrow I will be at home. We will have guests.`,
cmp: `יוסי|איזו דירה יותר טובה?|Which apartment is better?
דנה|הדירה הזאת יותר גדולה, אבל היא יקרה מדי.|This apartment is bigger, but it is too expensive.
יוסי|והדירה השנייה?|And the second apartment?
דנה|היא קטנה, אבל היא הכי קרובה לים.|It is small, but it is the closest to the sea.
יוסי|זה חשוב מאוד!|That is very important!`,
kol: `דנה|כולם פה?|Is everyone here?
יוסי|כן, כל החברים פה.|Yes, all the friends are here.
דנה|יש מספיק מקום?|Is there enough room?
יוסי|יש הרבה מקום. רוצה עוד קפה?|There is a lot of room. Want more coffee?
דנה|רק קצת, תודה.|Just a little, thanks.`,
time: `יוסי|מה השעה?|What time is it?
דנה|השעה שמונה וחצי.|It's half past eight.
יוסי|מתי השיעור?|When is the lesson?
דנה|בעוד חצי שעה, בתשע.|In half an hour, at nine.
יוסי|ומה את עושה ביום שישי בערב?|And what are you doing on Friday evening?
דנה|אני אצל ההורים שלי.|I'm at my parents' place.`
};
/* ---- the path: lessons in a good order for a new learner; "cp" = a checkpoint ---- */
const BKSP = [
{
"id": "sp1",
"u": 1,
"t": "Who are you?",
"he": "מי אתה?",
"sub": "Your first words: hello, I, you, yes and no.",
"tb": [],
"cj": [],
"w": [
[
"שָׁלוֹם",
"shalom",
"hello"
],
[
"אֲנִי",
"ani",
"I"
],
[
"אַתָּה",
"ata",
"you (to a man)"
],
[
"אַתְּ",
"at",
"you (to a woman)"
],
[
"מִי",
"mi",
"who"
],
[
"כֵּן",
"ken",
"yes"
],
[
"לֹא",
"lo",
"no, not"
]
],
"p": [
"Hebrew has no <i>am</i>, <i>is</i> or <i>are</i>. Just put two words together: <span class=bkin dir=rtl>{אֲנִי|ani|I} {דָּנָה|dana|Dana}</span> = I am Dana.",
"Say <span class=bkin dir=rtl>{אַתָּה|ata|you (to a man)}</span> to a man, and <span class=bkin dir=rtl>{אַתְּ|at|you (to a woman)}</span> to a woman.",
"A question uses the same words. Only your voice goes up: <span class=bkin dir=rtl>{אַתָּה|ata|you (to a man)} {דָּוִד|david|David}?</span>",
"<span class=bkin dir=rtl>{לֹא|lo|no, not}</span> is both <b>no</b> and <b>not</b>: <span class=bkin dir=rtl>{לֹא|lo|no, not}, {אֲנִי|ani|I} {לֹא|lo|no, not} {דָּוִד|david|David}.</span>"
],
"d": [
[
"דנה",
"{שָׁלוֹם|shalom|hello}!",
"Hello!"
],
[
"דוד",
"{שָׁלוֹם|shalom|hello}! {מִי|mi|who} {אַתְּ|at|you (to a woman)}?",
"Hello! Who are you?"
],
[
"דנה",
"{אֲנִי|ani|I} {דָּנָה|dana|Dana}. {מִי|mi|who} {אַתָּה|ata|you (to a man)}?",
"I'm Dana. Who are you?"
],
[
"דוד",
"{אֲנִי|ani|I} {דָּוִד|david|David}.",
"I'm David."
],
[
"דנה",
"{אַתָּה|ata|you (to a man)} {יוֹסִי|yosi|Yossi}?",
"Are you Yossi?"
],
[
"דוד",
"{לֹא|lo|no, not}, {אֲנִי|ani|I} {לֹא|lo|no, not} {יוֹסִי|yosi|Yossi}. {אֲנִי|ani|I} {דָּוִד|david|David}!",
"No, I'm not Yossi. I'm David!"
]
],
"q": [
[
"{מִי|mi|who} {אַתָּה|ata|you (to a man)}? // {מִי|mi|who} {אַתְּ|at|you (to a woman)}?",
"Who are you?",
"{אֲנִי|ani|I} …",
"I'm …"
],
[
"{אַתָּה|ata|you (to a man)} {דָּוִד|david|David}? // {אַתְּ|at|you (to a woman)} {דָּנָה|dana|Dana}?",
"Are you David? / Are you Dana?",
"{לֹא|lo|no, not}, {אֲנִי|ani|I} {לֹא|lo|no, not} {דָּוִד|david|David}. // {לֹא|lo|no, not}, {אֲנִי|ani|I} {לֹא|lo|no, not} {דָּנָה|dana|Dana}.",
"No, I'm not David. / No, I'm not Dana."
],
[
"{מִי|mi|who} {אֲנִי|ani|I}?",
"Who am I?",
"{אַתָּה|ata|you (to a man)} {מוֹר|mor|Mor, your teacher}.",
"You're Mor."
],
[
"{אֲנִי|ani|I} {מוֹר|mor|Mor, your teacher}?",
"Am I Mor?",
"{כֵּן|ken|yes}, {אַתָּה|ata|you (to a man)} {מוֹר|mor|Mor, your teacher}.",
"Yes, you're Mor."
],
[
"{אֲנִי|ani|I} {יוֹסִי|yosi|Yossi}?",
"Am I Yossi?",
"{לֹא|lo|no, not}, {אַתָּה|ata|you (to a man)} {לֹא|lo|no, not} {יוֹסִי|yosi|Yossi}. {אַתָּה|ata|you (to a man)} {מוֹר|mor|Mor, your teacher}.",
"No, you're not Yossi. You're Mor."
],
[
"{אַתָּה|ata|you (to a man)} {מוֹר|mor|Mor, your teacher}? // {אַתְּ|at|you (to a woman)} {מוֹר|mor|Mor, your teacher}?",
"Are you Mor?",
"{לֹא|lo|no, not}, {אֲנִי|ani|I} {לֹא|lo|no, not} {מוֹר|mor|Mor, your teacher}. {אַתָּה|ata|you (to a man)} {מוֹר|mor|Mor, your teacher}!",
"No, I'm not Mor. You're Mor!"
]
],
"s": [
[
"Who are you? (to your teacher)",
"{מִי|mi|who} {אַתָּה|ata|you (to a man)}?"
],
[
"Are you Mor?",
"{אַתָּה|ata|you (to a man)} {מוֹר|mor|Mor, your teacher}?"
],
[
"Are you David?",
"{אַתָּה|ata|you (to a man)} {דָּוִד|david|David}?"
],
[
"Who am I?",
"{מִי|mi|who} {אֲנִי|ani|I}?"
]
],
"x": [
[
"Hello, I'm …",
"{שָׁלוֹם|shalom|hello}, {אֲנִי|ani|I} …"
],
[
"I'm not David.",
"{אֲנִי|ani|I} {לֹא|lo|no, not} {דָּוִד|david|David}."
],
[
"You're Dana. (to a woman)",
"{אַתְּ|at|you (to a woman)} {דָּנָה|dana|Dana}."
],
[
"You're not Yossi. (to a man)",
"{אַתָּה|ata|you (to a man)} {לֹא|lo|no, not} {יוֹסִי|yosi|Yossi}."
],
[
"Yes, I'm Michal.",
"{כֵּן|ken|yes}, {אֲנִי|ani|I} {מִיכַל|michal|Michal}."
]
]
},
{
"id": "sp2",
"u": 1,
"t": "He, she, and, or, too",
"he": "הוא והיא",
"sub": "Talk about other people, and join words together.",
"tb": [],
"cj": [],
"w": [
[
"הוּא",
"hu",
"he"
],
[
"הִיא",
"hi",
"she"
],
[
"וְ",
"ve",
"and"
],
[
"אוֹ",
"o",
"or"
],
[
"גַּם",
"gam",
"also, too"
],
[
"מוֹרֶה",
"more",
"a teacher (a man)"
],
[
"מוֹרָה",
"mora",
"a teacher (a woman)"
],
[
"סְטוּדֶנְט",
"student",
"a student (a man)"
],
[
"סְטוּדֶנְטִית",
"studentit",
"a student (a woman)"
]
],
"p": [
"<span class=bkin dir=rtl>{וְ|ve|and}</span> means <b>and</b>. It is not a word by itself. It sticks to the front of the next word: <span class=bkin dir=rtl>{אַתָּה|ata|you (to a man)} {וַאֲנִי|va'ani|and I}</span> = you and I.",
"<span class=bkin dir=rtl>{גַּם|gam|also, too}</span> means <b>also</b> or <b>too</b>. It comes first: <span class=bkin dir=rtl>{גַּם|gam|also, too} {אֲנִי|ani|I} {סְטוּדֶנְט|student|a student (a man)}</span> = I'm a student too.",
"Every Hebrew word is masculine or feminine. A man is a <span class=bkin dir=rtl>{מוֹרֶה|more|a teacher (a man)}</span> or a <span class=bkin dir=rtl>{סְטוּדֶנְט|student|a student (a man)}</span>. A woman is a <span class=bkin dir=rtl>{מוֹרָה|mora|a teacher (a woman)}</span> or a <span class=bkin dir=rtl>{סְטוּדֶנְטִית|studentit|a student (a woman)}</span>.",
"To make the feminine, Hebrew usually adds an ending: <b>-a</b> (<span class=bkin dir=rtl>{מוֹרֶה|more|a teacher (a man)}</span> → <span class=bkin dir=rtl>{מוֹרָה|mora|a teacher (a woman)}</span>) or <b>-it</b> (<span class=bkin dir=rtl>{סְטוּדֶנְט|student|a student (a man)}</span> → <span class=bkin dir=rtl>{סְטוּדֶנְטִית|studentit|a student (a woman)}</span>). You already did it with <span class=bkin dir=rtl>{אַתָּה|ata|you (to a man)}</span> → <span class=bkin dir=rtl>{אַתְּ|at|you (to a woman)}</span>."
],
"d": [
[
"דנה",
"{מִי|mi|who} {הוּא|hu|he}?",
"Who is he?"
],
[
"יוסי",
"{הוּא|hu|he} {דָּוִד|david|David}. {הוּא|hu|he} {סְטוּדֶנְט|student|a student (a man)}.",
"He's David. He's a student."
],
[
"דנה",
"{וּמִי|umi|and who} {הִיא|hi|she}?",
"And who is she?"
],
[
"יוסי",
"{הִיא|hi|she} {מִיכַל|michal|Michal}. {הִיא|hi|she} {מוֹרָה|mora|a teacher (a woman)}.",
"She's Michal. She's a teacher."
],
[
"דנה",
"{גַּם|gam|also, too} {אַתָּה|ata|you (to a man)} {מוֹרֶה|more|a teacher (a man)}?",
"Are you a teacher too?"
],
[
"יוסי",
"{לֹא|lo|no, not}, {אֲנִי|ani|I} {סְטוּדֶנְט|student|a student (a man)}. {וְאַתְּ|ve'at|and you (to a woman)}?",
"No, I'm a student. And you?"
],
[
"דנה",
"{גַּם|gam|also, too} {אֲנִי|ani|I} {סְטוּדֶנְטִית|studentit|a student (a woman)}.",
"I'm a student too."
]
],
"q": [
[
"{אַתָּה|ata|you (to a man)} {סְטוּדֶנְט|student|a student (a man)}? // {אַתְּ|at|you (to a woman)} {סְטוּדֶנְטִית|studentit|a student (a woman)}?",
"Are you a student?",
"{כֵּן|ken|yes}, {אֲנִי|ani|I} {סְטוּדֶנְט|student|a student (a man)}. // {כֵּן|ken|yes}, {אֲנִי|ani|I} {סְטוּדֶנְטִית|studentit|a student (a woman)}.",
"Yes, I'm a student."
],
[
"{אֲנִי|ani|I} {מוֹרֶה|more|a teacher (a man)} {אוֹ|o|or} {סְטוּדֶנְט|student|a student (a man)}?",
"Am I a teacher or a student?",
"{אַתָּה|ata|you (to a man)} {מוֹרֶה|more|a teacher (a man)}.",
"You're a teacher."
],
[
"{אַתָּה|ata|you (to a man)} {מוֹרֶה|more|a teacher (a man)}? // {אַתְּ|at|you (to a woman)} {מוֹרָה|mora|a teacher (a woman)}?",
"Are you a teacher?",
"{לֹא|lo|no, not}, {אֲנִי|ani|I} {לֹא|lo|no, not} {מוֹרֶה|more|a teacher (a man)}. // {לֹא|lo|no, not}, {אֲנִי|ani|I} {לֹא|lo|no, not} {מוֹרָה|mora|a teacher (a woman)}.",
"No, I'm not a teacher."
],
[
"{מִי|mi|who} {מוֹרֶה|more|a teacher (a man)}, {אֲנִי|ani|I} {אוֹ|o|or} {אַתָּה|ata|you (to a man)}? // {מִי|mi|who} {מוֹרֶה|more|a teacher (a man)}, {אֲנִי|ani|I} {אוֹ|o|or} {אַתְּ|at|you (to a woman)}?",
"Who is a teacher, me or you?",
"{אַתָּה|ata|you (to a man)} {מוֹרֶה|more|a teacher (a man)}, {וַאֲנִי|va'ani|and I} {סְטוּדֶנְט|student|a student (a man)}. // {אַתָּה|ata|you (to a man)} {מוֹרֶה|more|a teacher (a man)}, {וַאֲנִי|va'ani|and I} {סְטוּדֶנְטִית|studentit|a student (a woman)}.",
"You're a teacher, and I'm a student."
],
[
"{מִיכַל|michal|Michal} {מוֹרָה|mora|a teacher (a woman)} {אוֹ|o|or} {סְטוּדֶנְטִית|studentit|a student (a woman)}?",
"Is Michal a teacher or a student?",
"{הִיא|hi|she} {מוֹרָה|mora|a teacher (a woman)}.",
"She's a teacher."
],
[
"{דָּנָה|dana|Dana} {סְטוּדֶנְטִית|studentit|a student (a woman)}. {וְדָוִד|vedavid|and David}?",
"Dana is a student. And David?",
"{גַּם|gam|also, too} {הוּא|hu|he} {סְטוּדֶנְט|student|a student (a man)}.",
"He's a student too."
],
[
"{מִי|mi|who} {הוּא|hu|he}, {דָּוִד|david|David} {אוֹ|o|or} {יוֹסִי|yosi|Yossi}?",
"Who is he, David or Yossi?",
"{הוּא|hu|he} …",
"He's …"
]
],
"s": [
[
"Are you a teacher?",
"{אַתָּה|ata|you (to a man)} {מוֹרֶה|more|a teacher (a man)}?"
],
[
"Who is she?",
"{מִי|mi|who} {הִיא|hi|she}?"
],
[
"Is he a student?",
"{הוּא|hu|he} {סְטוּדֶנְט|student|a student (a man)}?"
],
[
"And you? (to a man)",
"{וְאַתָּה|ve'ata|and you (to a man)}?"
],
[
"Is Michal a teacher too?",
"{גַּם|gam|also, too} {מִיכַל|michal|Michal} {מוֹרָה|mora|a teacher (a woman)}?"
]
],
"x": [
[
"He's a teacher and I'm a student.",
"{הוּא|hu|he} {מוֹרֶה|more|a teacher (a man)} {וַאֲנִי|va'ani|and I} {סְטוּדֶנְט|student|a student (a man)}. // {הוּא|hu|he} {מוֹרֶה|more|a teacher (a man)} {וַאֲנִי|va'ani|and I} {סְטוּדֶנְטִית|studentit|a student (a woman)}."
],
[
"She's a student too.",
"{גַּם|gam|also, too} {הִיא|hi|she} {סְטוּדֶנְטִית|studentit|a student (a woman)}."
],
[
"I'm not a teacher.",
"{אֲנִי|ani|I} {לֹא|lo|no, not} {מוֹרֶה|more|a teacher (a man)}. // {אֲנִי|ani|I} {לֹא|lo|no, not} {מוֹרָה|mora|a teacher (a woman)}."
],
[
"Dana or Michal?",
"{דָּנָה|dana|Dana} {אוֹ|o|or} {מִיכַל|michal|Michal}?"
],
[
"You and I. (to a man)",
"{אַתָּה|ata|you (to a man)} {וַאֲנִי|va'ani|and I}."
]
]
},
{
"id": "sp3",
"u": 1,
"t": "Where are you from?",
"he": "מאיפה אתה?",
"sub": "Say where you are from, and meet someone new.",
"tb": [],
"cj": [],
"w": [
[
"מֵאֵיפֹה",
"me'eifo",
"where from"
],
[
"מִ",
"mi",
"from"
],
[
"יִשְׂרָאֵל",
"yisra'el",
"Israel"
],
[
"מֵאָמֶרִיקָה",
"me'amerika",
"from America"
],
[
"מֵאַנְגְלִיָּה",
"me'angliya",
"from England"
],
[
"מִקָּנָדָה",
"mikanada",
"from Canada"
],
[
"נָעִים",
"na'im",
"pleasant · נָעִים מְאוֹד = nice to meet you"
],
[
"מְאוֹד",
"me'od",
"very"
]
],
"p": [
"<span class=bkin dir=rtl>{מִ|mi|from}</span> at the front of a word means <b>from</b>: <span class=bkin dir=rtl>{מִיִּשְׂרָאֵל|miyisra'el|from Israel}</span>, <span class=bkin dir=rtl>{מִקָּנָדָה|mikanada|from Canada}</span>. Before some letters it sounds like <i>me</i>: <span class=bkin dir=rtl>{מֵאָמֶרִיקָה|me'amerika|from America}</span>, <span class=bkin dir=rtl>{מֵאַנְגְלִיָּה|me'angliya|from England}</span>.",
"When you meet someone for the first time, say <span class=bkin dir=rtl>{נָעִים|na'im|pleasant · נָעִים מְאוֹד = nice to meet you} {מְאוֹד|me'od|very}</span>."
],
"d": [
[
"דוד",
"{שָׁלוֹם|shalom|hello}, {אֲנִי|ani|I} {דָּוִד|david|David}.",
"Hello, I'm David."
],
[
"מיכל",
"{נָעִים|na'im|pleasant · נָעִים מְאוֹד = nice to meet you} {מְאוֹד|me'od|very}, {אֲנִי|ani|I} {מִיכַל|michal|Michal}.",
"Nice to meet you, I'm Michal."
],
[
"דוד",
"{נָעִים|na'im|pleasant · נָעִים מְאוֹד = nice to meet you} {מְאוֹד|me'od|very}. {מֵאֵיפֹה|me'eifo|where from} {אַתְּ|at|you (to a woman)}, {מִיכַל|michal|Michal}?",
"Nice to meet you. Where are you from, Michal?"
],
[
"מיכל",
"{אֲנִי|ani|I} {מִיִּשְׂרָאֵל|miyisra'el|from Israel}. {וְאַתָּה|ve'ata|and you (to a man)}?",
"I'm from Israel. And you?"
],
[
"דוד",
"{אֲנִי|ani|I} {מֵאַנְגְלִיָּה|me'angliya|from England}.",
"I'm from England."
],
[
"מיכל",
"{גַּם|gam|also, too} {דָּנָה|dana|Dana} {מֵאַנְגְלִיָּה|me'angliya|from England}!",
"Dana is from England too!"
]
],
"q": [
[
"{מֵאֵיפֹה|me'eifo|where from} {אַתָּה|ata|you (to a man)}? // {מֵאֵיפֹה|me'eifo|where from} {אַתְּ|at|you (to a woman)}?",
"Where are you from?",
"{אֲנִי|ani|I} {מִ|mi|from}…",
"I'm from…"
],
[
"{אַתָּה|ata|you (to a man)} {מִיִּשְׂרָאֵל|miyisra'el|from Israel}? // {אַתְּ|at|you (to a woman)} {מִיִּשְׂרָאֵל|miyisra'el|from Israel}?",
"Are you from Israel?",
"{לֹא|lo|no, not}, {אֲנִי|ani|I} {לֹא|lo|no, not} {מִיִּשְׂרָאֵל|miyisra'el|from Israel}.",
"No, I'm not from Israel."
],
[
"{מֵאֵיפֹה|me'eifo|where from} {אֲנִי|ani|I}?",
"Where am I from?",
"{אַתָּה|ata|you (to a man)} {מִיִּשְׂרָאֵל|miyisra'el|from Israel}.",
"You're from Israel."
],
[
"{אֲנִי|ani|I} {מֵאָמֶרִיקָה|me'amerika|from America}?",
"Am I from America?",
"{לֹא|lo|no, not}, {אַתָּה|ata|you (to a man)} {לֹא|lo|no, not} {מֵאָמֶרִיקָה|me'amerika|from America}. {אַתָּה|ata|you (to a man)} {מִיִּשְׂרָאֵל|miyisra'el|from Israel}.",
"No, you're not from America. You're from Israel."
],
[
"{דָּוִד|david|David} {מֵאַנְגְלִיָּה|me'angliya|from England} {אוֹ|o|or} {מִקָּנָדָה|mikanada|from Canada}?",
"Is David from England or from Canada?",
"{הוּא|hu|he} {מֵאַנְגְלִיָּה|me'angliya|from England}.",
"He's from England."
],
[
"{מֵאֵיפֹה|me'eifo|where from} {מִיכַל|michal|Michal}?",
"Where is Michal from?",
"{הִיא|hi|she} {מִיִּשְׂרָאֵל|miyisra'el|from Israel}.",
"She's from Israel."
],
[
"{מִי|mi|who} {מֵאַנְגְלִיָּה|me'angliya|from England}?",
"Who is from England?",
"{דָּוִד|david|David} {וְדָנָה|vedana|and Dana} {מֵאַנְגְלִיָּה|me'angliya|from England}.",
"David and Dana are from England."
],
[
"{מוֹר|mor|Mor, your teacher} {מוֹרֶה|more|a teacher (a man)} {אוֹ|o|or} {סְטוּדֶנְט|student|a student (a man)}? {וּמֵאֵיפֹה|ume'eifo|and where from} {הוּא|hu|he}?",
"Is Mor a teacher or a student? And where is he from?",
"{הוּא|hu|he} {מוֹרֶה|more|a teacher (a man)}, {וְהוּא|vehu|and he} {מִיִּשְׂרָאֵל|miyisra'el|from Israel}.",
"He's a teacher, and he's from Israel."
]
],
"s": [
[
"Where are you from?",
"{מֵאֵיפֹה|me'eifo|where from} {אַתָּה|ata|you (to a man)}?"
],
[
"Are you from Israel?",
"{אַתָּה|ata|you (to a man)} {מִיִּשְׂרָאֵל|miyisra'el|from Israel}?"
],
[
"Where is she from?",
"{מֵאֵיפֹה|me'eifo|where from} {הִיא|hi|she}?"
],
[
"Is he from Canada too?",
"{גַּם|gam|also, too} {הוּא|hu|he} {מִקָּנָדָה|mikanada|from Canada}?"
]
],
"x": [
[
"Nice to meet you.",
"{נָעִים|na'im|pleasant · נָעִים מְאוֹד = nice to meet you} {מְאוֹד|me'od|very}."
],
[
"I'm from …",
"{אֲנִי|ani|I} {מִ|mi|from}…"
],
[
"He's from America and she's from Israel.",
"{הוּא|hu|he} {מֵאָמֶרִיקָה|me'amerika|from America} {וְהִיא|vehi|and she} {מִיִּשְׂרָאֵל|miyisra'el|from Israel}."
],
[
"I'm not from England.",
"{אֲנִי|ani|I} {לֹא|lo|no, not} {מֵאַנְגְלִיָּה|me'angliya|from England}."
],
[
"Mor is a teacher from Israel.",
"{מוֹר|mor|Mor, your teacher} {מוֹרֶה|more|a teacher (a man)} {מִיִּשְׂרָאֵל|miyisra'el|from Israel}."
]
]
},
{
"id": "sp4",
"u": 1,
"t": "Where do you live?",
"he": "איפה אתה גר?",
"sub": "Your first verb: live. And the little word for “in”.",
"tb": [],
"cj": [],
"w": [
[
"אֵיפֹה",
"eifo",
"where"
],
[
"גָּר",
"gar",
"live, lives (a man)"
],
[
"גָּרָה",
"gara",
"live, lives (a woman)"
],
[
"בְּ",
"be",
"in"
],
[
"פֹּה",
"po",
"here"
],
[
"עַכְשָׁיו",
"achshav",
"now"
]
],
"p": [
"Verbs are masculine or feminine too. A man says <span class=bkin dir=rtl>{אֲנִי|ani|I} {גָּר|gar|live, lives (a man)}</span>. A woman says <span class=bkin dir=rtl>{אֲנִי|ani|I} {גָּרָה|gara|live, lives (a woman)}</span>, with the same <b>-a</b> ending as <span class=bkin dir=rtl>{מוֹרָה|mora|a teacher (a woman)}</span>. The word does not change for <i>I</i>, <i>you</i> or <i>he</i>: <span class=bkin dir=rtl>{אַתָּה|ata|you (to a man)} {גָּר|gar|live, lives (a man)}</span>, <span class=bkin dir=rtl>{הוּא|hu|he} {גָּר|gar|live, lives (a man)}</span>, <span class=bkin dir=rtl>{הִיא|hi|she} {גָּרָה|gara|live, lives (a woman)}</span>.",
"<span class=bkin dir=rtl>{בְּ|be|in}</span> at the front of a word means <b>in</b>: <span class=bkin dir=rtl>{בְּיִשְׂרָאֵל|beyisra'el|in Israel}</span>, <span class=bkin dir=rtl>{בְּלוֹנְדוֹן|belondon|in London}</span>, <span class=bkin dir=rtl>{בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv}</span>.",
"<span class=bkin dir=rtl>{לֹא|lo|no, not}</span> comes before the verb: <span class=bkin dir=rtl>{אֲנִי|ani|I} {לֹא|lo|no, not} {גָּר|gar|live, lives (a man)} {פֹּה|po|here}.</span>"
],
"d": [
[
"מיכל",
"{דָּוִד|david|David}, {אֵיפֹה|eifo|where} {אַתָּה|ata|you (to a man)} {גָּר|gar|live, lives (a man)}?",
"David, where do you live?"
],
[
"דוד",
"{עַכְשָׁיו|achshav|now} {אֲנִי|ani|I} {גָּר|gar|live, lives (a man)} {בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv}. {וְאַתְּ|ve'at|and you (to a woman)}?",
"Now I live in Tel Aviv. And you?"
],
[
"מיכל",
"{אֲנִי|ani|I} {גָּרָה|gara|live, lives (a woman)} {בִּירוּשָׁלַיִם|birushalayim|in Jerusalem}.",
"I live in Jerusalem."
],
[
"דוד",
"{גַּם|gam|also, too} {דָּנָה|dana|Dana} {גָּרָה|gara|live, lives (a woman)} {בִּירוּשָׁלַיִם|birushalayim|in Jerusalem}?",
"Does Dana live in Jerusalem too?"
],
[
"מיכל",
"{לֹא|lo|no, not}, {הִיא|hi|she} {לֹא|lo|no, not} {גָּרָה|gara|live, lives (a woman)} {פֹּה|po|here}. {הִיא|hi|she} {גָּרָה|gara|live, lives (a woman)} {בְּלוֹנְדוֹן|belondon|in London}.",
"No, she doesn't live here. She lives in London."
]
],
"q": [
[
"{אֵיפֹה|eifo|where} {אַתָּה|ata|you (to a man)} {גָּר|gar|live, lives (a man)}? // {אֵיפֹה|eifo|where} {אַתְּ|at|you (to a woman)} {גָּרָה|gara|live, lives (a woman)}?",
"Where do you live?",
"{אֲנִי|ani|I} {גָּר|gar|live, lives (a man)} {בְּ|be|in}… // {אֲנִי|ani|I} {גָּרָה|gara|live, lives (a woman)} {בְּ|be|in}…",
"I live in…"
],
[
"{אַתָּה|ata|you (to a man)} {גָּר|gar|live, lives (a man)} {בְּיִשְׂרָאֵל|beyisra'el|in Israel}? // {אַתְּ|at|you (to a woman)} {גָּרָה|gara|live, lives (a woman)} {בְּיִשְׂרָאֵל|beyisra'el|in Israel}?",
"Do you live in Israel?",
"{לֹא|lo|no, not}, {אֲנִי|ani|I} {לֹא|lo|no, not} {גָּר|gar|live, lives (a man)} {בְּיִשְׂרָאֵל|beyisra'el|in Israel}. // {לֹא|lo|no, not}, {אֲנִי|ani|I} {לֹא|lo|no, not} {גָּרָה|gara|live, lives (a woman)} {בְּיִשְׂרָאֵל|beyisra'el|in Israel}.",
"No, I don't live in Israel."
],
[
"{אֵיפֹה|eifo|where} {אֲנִי|ani|I} {גָּר|gar|live, lives (a man)} {עַכְשָׁיו|achshav|now}?",
"Where do I live now?",
"{עַכְשָׁיו|achshav|now} {אַתָּה|ata|you (to a man)} {גָּר|gar|live, lives (a man)} {בְּ|be|in}…",
"Now you live in…"
],
[
"{דָּוִד|david|David} {גָּר|gar|live, lives (a man)} {בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv} {אוֹ|o|or} {בִּירוּשָׁלַיִם|birushalayim|in Jerusalem}?",
"Does David live in Tel Aviv or in Jerusalem?",
"{הוּא|hu|he} {גָּר|gar|live, lives (a man)} {בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv}.",
"He lives in Tel Aviv."
],
[
"{אֵיפֹה|eifo|where} {מִיכַל|michal|Michal} {גָּרָה|gara|live, lives (a woman)}?",
"Where does Michal live?",
"{הִיא|hi|she} {גָּרָה|gara|live, lives (a woman)} {בִּירוּשָׁלַיִם|birushalayim|in Jerusalem}.",
"She lives in Jerusalem."
],
[
"{מִי|mi|who} {גָּר|gar|live, lives (a man)} {בְּלוֹנְדוֹן|belondon|in London}?",
"Who lives in London?",
"{דָּנָה|dana|Dana} {גָּרָה|gara|live, lives (a woman)} {בְּלוֹנְדוֹן|belondon|in London}.",
"Dana lives in London."
],
[
"{מֵאֵיפֹה|me'eifo|where from} {אַתָּה|ata|you (to a man)}, {וְאֵיפֹה|ve'eifo|and where} {אַתָּה|ata|you (to a man)} {גָּר|gar|live, lives (a man)} {עַכְשָׁיו|achshav|now}? // {מֵאֵיפֹה|me'eifo|where from} {אַתְּ|at|you (to a woman)}, {וְאֵיפֹה|ve'eifo|and where} {אַתְּ|at|you (to a woman)} {גָּרָה|gara|live, lives (a woman)} {עַכְשָׁיו|achshav|now}?",
"Where are you from, and where do you live now?",
"{אֲנִי|ani|I} {מִ|mi|from}…, {וְעַכְשָׁיו|ve'achshav|and now} {אֲנִי|ani|I} {גָּר|gar|live, lives (a man)} {בְּ|be|in}… // {אֲנִי|ani|I} {מִ|mi|from}…, {וְעַכְשָׁיו|ve'achshav|and now} {אֲנִי|ani|I} {גָּרָה|gara|live, lives (a woman)} {בְּ|be|in}…",
"I'm from…, and now I live in…"
]
],
"s": [
[
"Where do you live?",
"{אֵיפֹה|eifo|where} {אַתָּה|ata|you (to a man)} {גָּר|gar|live, lives (a man)}?"
],
[
"Do you live in Tel Aviv?",
"{אַתָּה|ata|you (to a man)} {גָּר|gar|live, lives (a man)} {בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv}?"
],
[
"Where does she live?",
"{אֵיפֹה|eifo|where} {הִיא|hi|she} {גָּרָה|gara|live, lives (a woman)}?"
],
[
"Who lives here?",
"{מִי|mi|who} {גָּר|gar|live, lives (a man)} {פֹּה|po|here}?"
]
],
"x": [
[
"I live in …",
"{אֲנִי|ani|I} {גָּר|gar|live, lives (a man)} {בְּ|be|in}… // {אֲנִי|ani|I} {גָּרָה|gara|live, lives (a woman)} {בְּ|be|in}…"
],
[
"Now he lives in Jerusalem.",
"{עַכְשָׁיו|achshav|now} {הוּא|hu|he} {גָּר|gar|live, lives (a man)} {בִּירוּשָׁלַיִם|birushalayim|in Jerusalem}."
],
[
"She doesn't live in Israel.",
"{הִיא|hi|she} {לֹא|lo|no, not} {גָּרָה|gara|live, lives (a woman)} {בְּיִשְׂרָאֵל|beyisra'el|in Israel}."
],
[
"Dana is from England, and she lives in London.",
"{דָּנָה|dana|Dana} {מֵאַנְגְלִיָּה|me'angliya|from England}, {וְהִיא|vehi|and she} {גָּרָה|gara|live, lives (a woman)} {בְּלוֹנְדוֹן|belondon|in London}."
],
[
"I'm here.",
"{אֲנִי|ani|I} {פֹּה|po|here}."
]
]
},
{
"id": "sp5",
"u": 1,
"t": "What is this?",
"he": "מה זה?",
"sub": "Point at things, ask what they are, and say please and thank you.",
"tb": [],
"cj": [],
"w": [
[
"מָה",
"ma",
"what"
],
[
"זֶה",
"ze",
"this, it"
],
[
"קָפֶה",
"kafe",
"coffee"
],
[
"תֵּה",
"te",
"tea"
],
[
"מַיִם",
"mayim",
"water"
],
[
"פָלָאפֶל",
"falafel",
"falafel"
],
[
"בְּבַקָּשָׁה",
"bevakasha",
"please · also: here you go, you're welcome"
],
[
"תּוֹדָה",
"toda",
"thank you, thanks"
]
],
"p": [
"Point and ask: <span class=bkin dir=rtl>{מָה|ma|what} {זֶה|ze|this, it}?</span> Answer: <span class=bkin dir=rtl>{זֶה|ze|this, it} {קָפֶה|kafe|coffee}.</span> Hebrew has no word for <i>a</i>.",
"<span class=bkin dir=rtl>{בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}</span> is <b>please</b>. It is also what you say when you give something: <b>here you go</b>."
],
"d": [
[
"יוסי",
"{שָׁלוֹם|shalom|hello}! {מָה|ma|what} {זֶה|ze|this, it}?",
"Hello! What's this?"
],
[
"דנה",
"{זֶה|ze|this, it} {תֵּה|te|tea}.",
"It's tea."
],
[
"יוסי",
"{וְזֶה|veze|and this}?",
"And this?"
],
[
"דנה",
"{זֶה|ze|this, it} {קָפֶה|kafe|coffee}.",
"It's coffee."
],
[
"יוסי",
"{קָפֶה|kafe|coffee}, {בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}.",
"Coffee, please."
],
[
"דנה",
"{בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}.",
"Here you go."
],
[
"יוסי",
"{תּוֹדָה|toda|thank you, thanks}!",
"Thanks!"
]
],
"q": [
[
"{מָה|ma|what} {זֶה|ze|this, it}, {קָפֶה|kafe|coffee} {אוֹ|o|or} {תֵּה|te|tea}?",
"What's this, coffee or tea?",
"{זֶה|ze|this, it} {קָפֶה|kafe|coffee}.",
"It's coffee."
],
[
"{זֶה|ze|this, it} {מַיִם|mayim|water}?",
"Is this water?",
"{כֵּן|ken|yes}, {זֶה|ze|this, it} {מַיִם|mayim|water}.",
"Yes, it's water."
],
[
"{זֶה|ze|this, it} {פָלָאפֶל|falafel|falafel}?",
"Is this falafel?",
"{לֹא|lo|no, not}, {זֶה|ze|this, it} {לֹא|lo|no, not} {פָלָאפֶל|falafel|falafel}.",
"No, it's not falafel."
],
[
"{קָפֶה|kafe|coffee} {אוֹ|o|or} {תֵּה|te|tea}?",
"Coffee or tea?",
"{תֵּה|te|tea}, {בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}.",
"Tea, please."
],
[
"{מַיִם|mayim|water}?",
"Water?",
"{לֹא|lo|no, not}, {תּוֹדָה|toda|thank you, thanks}.",
"No, thanks."
],
[
"{מִי|mi|who} {זֶה|ze|this, it}?",
"Who is this?",
"{זֶה|ze|this, it} {דָּוִד|david|David}. {הוּא|hu|he} {סְטוּדֶנְט|student|a student (a man)} {מֵאַנְגְלִיָּה|me'angliya|from England}.",
"This is David. He's a student from England."
],
[
"{אֵיפֹה|eifo|where} {דָּוִד|david|David} {גָּר|gar|live, lives (a man)} {עַכְשָׁיו|achshav|now}?",
"Where does David live now?",
"{עַכְשָׁיו|achshav|now} {הוּא|hu|he} {גָּר|gar|live, lives (a man)} {בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv}.",
"Now he lives in Tel Aviv."
]
],
"s": [
[
"What's this?",
"{מָה|ma|what} {זֶה|ze|this, it}?"
],
[
"Is this coffee?",
"{זֶה|ze|this, it} {קָפֶה|kafe|coffee}?"
],
[
"Coffee or tea?",
"{קָפֶה|kafe|coffee} {אוֹ|o|or} {תֵּה|te|tea}?"
],
[
"Who is this?",
"{מִי|mi|who} {זֶה|ze|this, it}?"
]
],
"x": [
[
"Water, please.",
"{מַיִם|mayim|water}, {בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}."
],
[
"Thank you.",
"{תּוֹדָה|toda|thank you, thanks}."
],
[
"This is not tea.",
"{זֶה|ze|this, it} {לֹא|lo|no, not} {תֵּה|te|tea}."
],
[
"Falafel and water, please.",
"{פָלָאפֶל|falafel|falafel} {וּמַיִם|umayim|and water}, {בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}."
],
[
"Yes, it's coffee. Thanks!",
"{כֵּן|ken|yes}, {זֶה|ze|this, it} {קָפֶה|kafe|coffee}. {תּוֹדָה|toda|thank you, thanks}!"
]
]
},
{
"id": "sp6",
"u": 1,
"t": "I want",
"he": "אני רוצה",
"sub": "Say what you want and what you don't.",
"tb": [],
"cj": [],
"w": [
[
"רוֹצֶה",
"rotse",
"want, wants (a man)"
],
[
"רוֹצָה",
"rotsa",
"want, wants (a woman)"
],
[
"סָלָט",
"salat",
"a salad"
],
[
"לֶחֶם",
"lechem",
"bread"
],
[
"מִיץ",
"mits",
"juice"
],
[
"רַק",
"rak",
"only, just"
],
[
"אֲבָל",
"aval",
"but"
]
],
"p": [
"Like <span class=bkin dir=rtl>{גָּר|gar|live, lives (a man)}</span> and <span class=bkin dir=rtl>{גָּרָה|gara|live, lives (a woman)}</span>: a man says <span class=bkin dir=rtl>{אֲנִי|ani|I} {רוֹצֶה|rotse|want, wants (a man)}</span>, a woman says <span class=bkin dir=rtl>{אֲנִי|ani|I} {רוֹצָה|rotsa|want, wants (a woman)}</span>.",
"<span class=bkin dir=rtl>{רַק|rak|only, just}</span> = only, just. <span class=bkin dir=rtl>{אֲבָל|aval|but}</span> = but."
],
"d": [
[
"יוסי",
"{מָה|ma|what} {אַתְּ|at|you (to a woman)} {רוֹצָה|rotsa|want, wants (a woman)}, {דָּנָה|dana|Dana}?",
"What do you want, Dana?"
],
[
"דנה",
"{אֲנִי|ani|I} {רוֹצָה|rotsa|want, wants (a woman)} {סָלָט|salat|a salad} {וְלֶחֶם|velechem|and bread}. {וְאַתָּה|ve'ata|and you (to a man)}?",
"I want a salad and bread. And you?"
],
[
"יוסי",
"{אֲנִי|ani|I} {רוֹצֶה|rotse|want, wants (a man)} {רַק|rak|only, just} {פָלָאפֶל|falafel|falafel}.",
"I want just falafel."
],
[
"דנה",
"{אַתָּה|ata|you (to a man)} {רוֹצֶה|rotse|want, wants (a man)} {גַּם|gam|also, too} {מִיץ|mits|juice}?",
"Do you want juice too?"
],
[
"יוסי",
"{לֹא|lo|no, not}, {תּוֹדָה|toda|thank you, thanks}. {אֲנִי|ani|I} {רוֹצֶה|rotse|want, wants (a man)} {מַיִם|mayim|water}.",
"No, thanks. I want water."
],
[
"דנה",
"{וַאֲנִי|va'ani|and I} {רוֹצָה|rotsa|want, wants (a woman)} {קָפֶה|kafe|coffee}!",
"And I want coffee!"
]
],
"q": [
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {רוֹצֶה|rotse|want, wants (a man)}, {קָפֶה|kafe|coffee} {אוֹ|o|or} {תֵּה|te|tea}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {רוֹצָה|rotsa|want, wants (a woman)}, {קָפֶה|kafe|coffee} {אוֹ|o|or} {תֵּה|te|tea}?",
"What do you want, coffee or tea?",
"{אֲנִי|ani|I} {רוֹצֶה|rotse|want, wants (a man)} {קָפֶה|kafe|coffee}. // {אֲנִי|ani|I} {רוֹצָה|rotsa|want, wants (a woman)} {קָפֶה|kafe|coffee}.",
"I want coffee."
],
[
"{אַתָּה|ata|you (to a man)} {רוֹצֶה|rotse|want, wants (a man)} {מַיִם|mayim|water}? // {אַתְּ|at|you (to a woman)} {רוֹצָה|rotsa|want, wants (a woman)} {מַיִם|mayim|water}?",
"Do you want water?",
"{כֵּן|ken|yes}, {תּוֹדָה|toda|thank you, thanks}.",
"Yes, thanks."
],
[
"{אַתָּה|ata|you (to a man)} {רוֹצֶה|rotse|want, wants (a man)} {סָלָט|salat|a salad} {עַכְשָׁיו|achshav|now}? // {אַתְּ|at|you (to a woman)} {רוֹצָה|rotsa|want, wants (a woman)} {סָלָט|salat|a salad} {עַכְשָׁיו|achshav|now}?",
"Do you want a salad now?",
"{לֹא|lo|no, not}, {עַכְשָׁיו|achshav|now} {אֲנִי|ani|I} {לֹא|lo|no, not} {רוֹצֶה|rotse|want, wants (a man)} {סָלָט|salat|a salad}. // {לֹא|lo|no, not}, {עַכְשָׁיו|achshav|now} {אֲנִי|ani|I} {לֹא|lo|no, not} {רוֹצָה|rotsa|want, wants (a woman)} {סָלָט|salat|a salad}.",
"No, I don't want a salad now."
],
[
"{מָה|ma|what} {דָּנָה|dana|Dana} {רוֹצָה|rotsa|want, wants (a woman)}?",
"What does Dana want?",
"{הִיא|hi|she} {רוֹצָה|rotsa|want, wants (a woman)} {סָלָט|salat|a salad} {וְלֶחֶם|velechem|and bread}.",
"She wants a salad and bread."
],
[
"{יוֹסִי|yosi|Yossi} {רוֹצֶה|rotse|want, wants (a man)} {מִיץ|mits|juice}?",
"Does Yossi want juice?",
"{לֹא|lo|no, not}, {הוּא|hu|he} {לֹא|lo|no, not} {רוֹצֶה|rotse|want, wants (a man)} {מִיץ|mits|juice}. {הוּא|hu|he} {רוֹצֶה|rotse|want, wants (a man)} {מַיִם|mayim|water}.",
"No, he doesn't want juice. He wants water."
],
[
"{מִי|mi|who} {רוֹצֶה|rotse|want, wants (a man)} {קָפֶה|kafe|coffee}?",
"Who wants coffee?",
"{דָּנָה|dana|Dana} {רוֹצָה|rotsa|want, wants (a woman)} {קָפֶה|kafe|coffee}.",
"Dana wants coffee."
],
[
"{אַתָּה|ata|you (to a man)} {רוֹצֶה|rotse|want, wants (a man)} {לֶחֶם|lechem|bread}, {אוֹ|o|or} {רַק|rak|only, just} {סָלָט|salat|a salad}? // {אַתְּ|at|you (to a woman)} {רוֹצָה|rotsa|want, wants (a woman)} {לֶחֶם|lechem|bread}, {אוֹ|o|or} {רַק|rak|only, just} {סָלָט|salat|a salad}?",
"Do you want bread, or just a salad?",
"{רַק|rak|only, just} {סָלָט|salat|a salad}, {תּוֹדָה|toda|thank you, thanks}.",
"Just a salad, thanks."
]
],
"s": [
[
"What do you want?",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {רוֹצֶה|rotse|want, wants (a man)}?"
],
[
"Do you want coffee?",
"{אַתָּה|ata|you (to a man)} {רוֹצֶה|rotse|want, wants (a man)} {קָפֶה|kafe|coffee}?"
],
[
"What does she want?",
"{מָה|ma|what} {הִיא|hi|she} {רוֹצָה|rotsa|want, wants (a woman)}?"
],
[
"Who wants falafel?",
"{מִי|mi|who} {רוֹצֶה|rotse|want, wants (a man)} {פָלָאפֶל|falafel|falafel}?"
]
],
"x": [
[
"I want water, please.",
"{אֲנִי|ani|I} {רוֹצֶה|rotse|want, wants (a man)} {מַיִם|mayim|water}, {בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}. // {אֲנִי|ani|I} {רוֹצָה|rotsa|want, wants (a woman)} {מַיִם|mayim|water}, {בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}."
],
[
"I don't want coffee.",
"{אֲנִי|ani|I} {לֹא|lo|no, not} {רוֹצֶה|rotse|want, wants (a man)} {קָפֶה|kafe|coffee}. // {אֲנִי|ani|I} {לֹא|lo|no, not} {רוֹצָה|rotsa|want, wants (a woman)} {קָפֶה|kafe|coffee}."
],
[
"He wants juice, but she wants tea.",
"{הוּא|hu|he} {רוֹצֶה|rotse|want, wants (a man)} {מִיץ|mits|juice}, {אֲבָל|aval|but} {הִיא|hi|she} {רוֹצָה|rotsa|want, wants (a woman)} {תֵּה|te|tea}."
],
[
"Just bread, thanks.",
"{רַק|rak|only, just} {לֶחֶם|lechem|bread}, {תּוֹדָה|toda|thank you, thanks}."
],
[
"I live in London, but I'm from Canada.",
"{אֲנִי|ani|I} {גָּר|gar|live, lives (a man)} {בְּלוֹנְדוֹן|belondon|in London}, {אֲבָל|aval|but} {אֲנִי|ani|I} {מִקָּנָדָה|mikanada|from Canada}. // {אֲנִי|ani|I} {גָּרָה|gara|live, lives (a woman)} {בְּלוֹנְדוֹן|belondon|in London}, {אֲבָל|aval|but} {אֲנִי|ani|I} {מִקָּנָדָה|mikanada|from Canada}."
]
]
},
{
"id": "sp7",
"u": 1,
"t": "How are you?",
"he": "מה נשמע?",
"sub": "Open every conversation the way Israelis do.",
"tb": [],
"cj": [],
"w": [
[
"נִשְׁמָע",
"nishma",
"heard · מָה נִשְׁמָע = what's up?"
],
[
"שְׁלוֹמְךָ",
"shlomcha",
"your well-being · מָה שְׁלוֹמְךָ = how are you? (to a man)"
],
[
"שְׁלוֹמֵךְ",
"shlomech",
"your well-being · מָה שְׁלוֹמֵךְ = how are you? (to a woman)"
],
[
"טוֹב",
"tov",
"good, well"
],
[
"בְּסֵדֶר",
"beseder",
"fine, OK"
],
[
"מְצוּיָּן",
"metsuyan",
"excellent, great"
],
[
"הַכֹּל",
"hakol",
"everything"
],
[
"הַיּוֹם",
"hayom",
"today"
]
],
"p": [
"<span class=bkin dir=rtl>{מָה|ma|what} {נִשְׁמָע|nishma|heard · מָה נִשְׁמָע = what's up?}?</span> is the everyday <b>what's up?</b> You can say it to anyone.",
"<span class=bkin dir=rtl>{מָה|ma|what} {שְׁלוֹמְךָ|shlomcha|your well-being · מָה שְׁלוֹמְךָ = how are you? (to a man)}?</span> (to a man) and <span class=bkin dir=rtl>{מָה|ma|what} {שְׁלוֹמֵךְ|shlomech|your well-being · מָה שְׁלוֹמֵךְ = how are you? (to a woman)}?</span> (to a woman) mean <b>how are you?</b>",
"Three answers, from fine to great: <span class=bkin dir=rtl>{בְּסֵדֶר|beseder|fine, OK}</span>, <span class=bkin dir=rtl>{טוֹב|tov|good, well}</span>, <span class=bkin dir=rtl>{מְצוּיָּן|metsuyan|excellent, great}</span>."
],
"d": [
[
"מיכל",
"{שָׁלוֹם|shalom|hello} {דָּוִד|david|David}, {מָה|ma|what} {נִשְׁמָע|nishma|heard · מָה נִשְׁמָע = what's up?}?",
"Hello David, what's up?"
],
[
"דוד",
"{הַכֹּל|hakol|everything} {טוֹב|tov|good, well}, {תּוֹדָה|toda|thank you, thanks}. {מָה|ma|what} {שְׁלוֹמֵךְ|shlomech|your well-being · מָה שְׁלוֹמֵךְ = how are you? (to a woman)}?",
"All good, thanks. How are you?"
],
[
"מיכל",
"{מְצוּיָּן|metsuyan|excellent, great}! {הַיּוֹם|hayom|today} {אֲנִי|ani|I} {בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv}.",
"Great! Today I'm in Tel Aviv."
],
[
"דוד",
"{טוֹב|tov|good, well} {מְאוֹד|me'od|very}! {גַּם|gam|also, too} {אֲנִי|ani|I} {פֹּה|po|here} {הַיּוֹם|hayom|today}.",
"Very good! I'm here today too."
],
[
"מיכל",
"{אַתָּה|ata|you (to a man)} {רוֹצֶה|rotse|want, wants (a man)} {קָפֶה|kafe|coffee}?",
"Do you want coffee?"
],
[
"דוד",
"{כֵּן|ken|yes}, {תּוֹדָה|toda|thank you, thanks}!",
"Yes, thanks!"
]
],
"q": [
[
"{מָה|ma|what} {נִשְׁמָע|nishma|heard · מָה נִשְׁמָע = what's up?}?",
"What's up?",
"{הַכֹּל|hakol|everything} {טוֹב|tov|good, well}, {תּוֹדָה|toda|thank you, thanks}.",
"All good, thanks."
],
[
"{מָה|ma|what} {שְׁלוֹמְךָ|shlomcha|your well-being · מָה שְׁלוֹמְךָ = how are you? (to a man)} {הַיּוֹם|hayom|today}? // {מָה|ma|what} {שְׁלוֹמֵךְ|shlomech|your well-being · מָה שְׁלוֹמֵךְ = how are you? (to a woman)} {הַיּוֹם|hayom|today}?",
"How are you today?",
"{בְּסֵדֶר|beseder|fine, OK}, {תּוֹדָה|toda|thank you, thanks}.",
"Fine, thanks."
],
[
"{הַכֹּל|hakol|everything} {בְּסֵדֶר|beseder|fine, OK}?",
"Is everything OK?",
"{כֵּן|ken|yes}, {הַכֹּל|hakol|everything} {בְּסֵדֶר|beseder|fine, OK}.",
"Yes, everything is OK."
],
[
"{הַכֹּל|hakol|everything} {טוֹב|tov|good, well}?",
"All good?",
"{כֵּן|ken|yes}, {מְצוּיָּן|metsuyan|excellent, great}!",
"Yes, great!"
],
[
"{אֵיפֹה|eifo|where} {אַתָּה|ata|you (to a man)} {הַיּוֹם|hayom|today}? // {אֵיפֹה|eifo|where} {אַתְּ|at|you (to a woman)} {הַיּוֹם|hayom|today}?",
"Where are you today?",
"{הַיּוֹם|hayom|today} {אֲנִי|ani|I} {בְּ|be|in}…",
"Today I'm in…"
],
[
"{זֶה|ze|this, it} {קָפֶה|kafe|coffee} {טוֹב|tov|good, well}?",
"Is this good coffee?",
"{כֵּן|ken|yes}, {זֶה|ze|this, it} {קָפֶה|kafe|coffee} {טוֹב|tov|good, well} {מְאוֹד|me'od|very}.",
"Yes, it's very good coffee."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {רוֹצֶה|rotse|want, wants (a man)} {הַיּוֹם|hayom|today}, {קָפֶה|kafe|coffee} {אוֹ|o|or} {תֵּה|te|tea}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {רוֹצָה|rotsa|want, wants (a woman)} {הַיּוֹם|hayom|today}, {קָפֶה|kafe|coffee} {אוֹ|o|or} {תֵּה|te|tea}?",
"What do you want today, coffee or tea?",
"{הַיּוֹם|hayom|today} {אֲנִי|ani|I} {רוֹצֶה|rotse|want, wants (a man)} {רַק|rak|only, just} {מַיִם|mayim|water}. // {הַיּוֹם|hayom|today} {אֲנִי|ani|I} {רוֹצָה|rotsa|want, wants (a woman)} {רַק|rak|only, just} {מַיִם|mayim|water}.",
"Today I want just water."
]
],
"s": [
[
"What's up?",
"{מָה|ma|what} {נִשְׁמָע|nishma|heard · מָה נִשְׁמָע = what's up?}?"
],
[
"How are you? (to a man)",
"{מָה|ma|what} {שְׁלוֹמְךָ|shlomcha|your well-being · מָה שְׁלוֹמְךָ = how are you? (to a man)}?"
],
[
"Is everything OK?",
"{הַכֹּל|hakol|everything} {בְּסֵדֶר|beseder|fine, OK}?"
],
[
"And you? (to a man)",
"{וְאַתָּה|ve'ata|and you (to a man)}?"
]
],
"x": [
[
"All good, thanks. And you? (to a man)",
"{הַכֹּל|hakol|everything} {טוֹב|tov|good, well}, {תּוֹדָה|toda|thank you, thanks}. {וְאַתָּה|ve'ata|and you (to a man)}?"
],
[
"Fine, thanks.",
"{בְּסֵדֶר|beseder|fine, OK}, {תּוֹדָה|toda|thank you, thanks}."
],
[
"Very good!",
"{טוֹב|tov|good, well} {מְאוֹד|me'od|very}!"
],
[
"Today I'm not here.",
"{הַיּוֹם|hayom|today} {אֲנִי|ani|I} {לֹא|lo|no, not} {פֹּה|po|here}."
],
[
"Excellent!",
"{מְצוּיָּן|metsuyan|excellent, great}!"
]
]
},
{
"id": "sp8",
"u": 1,
"t": "I speak, I learn",
"he": "אני לומד עברית",
"sub": "Two more verbs, and you can already tell your whole story.",
"tb": [],
"cj": [],
"w": [
[
"מְדַבֵּר",
"medaber",
"speak, speaks (a man)"
],
[
"מְדַבֶּרֶת",
"medaberet",
"speak, speaks (a woman)"
],
[
"לוֹמֵד",
"lomed",
"learn, study (a man)"
],
[
"לוֹמֶדֶת",
"lomedet",
"learn, study (a woman)"
],
[
"עִבְרִית",
"ivrit",
"Hebrew"
],
[
"אַנְגְלִית",
"anglit",
"English"
],
[
"קְצָת",
"ktsat",
"a little"
]
],
"p": [
"Two more verbs. A man says <span class=bkin dir=rtl>{אֲנִי|ani|I} {לוֹמֵד|lomed|learn, study (a man)}</span> and <span class=bkin dir=rtl>{אֲנִי|ani|I} {מְדַבֵּר|medaber|speak, speaks (a man)}</span>. A woman says <span class=bkin dir=rtl>{אֲנִי|ani|I} {לוֹמֶדֶת|lomedet|learn, study (a woman)}</span> and <span class=bkin dir=rtl>{אֲנִי|ani|I} {מְדַבֶּרֶת|medaberet|speak, speaks (a woman)}</span>.",
"A third feminine ending: <b>-et</b>. So far you have three: <b>-a</b> <span class=bkin dir=rtl>{גָּרָה|gara|live, lives (a woman)}</span>, <b>-it</b> <span class=bkin dir=rtl>{סְטוּדֶנְטִית|studentit|a student (a woman)}</span>, and now <b>-et</b> <span class=bkin dir=rtl>{לוֹמֶדֶת|lomedet|learn, study (a woman)}</span>.",
"Now you can say a lot about yourself: <span class=bkin dir=rtl>{אֲנִי|ani|I} {מִקָּנָדָה|mikanada|from Canada}, {אֲנִי|ani|I} {גָּר|gar|live, lives (a man)} {בְּלוֹנְדוֹן|belondon|in London}, {וַאֲנִי|va'ani|and I} {לוֹמֵד|lomed|learn, study (a man)} {עִבְרִית|ivrit|Hebrew}.</span>"
],
"d": [
[
"יוסי",
"{דָּנָה|dana|Dana}, {אַתְּ|at|you (to a woman)} {מְדַבֶּרֶת|medaberet|speak, speaks (a woman)} {עִבְרִית|ivrit|Hebrew}?",
"Dana, do you speak Hebrew?"
],
[
"דנה",
"{קְצָת|ktsat|a little}. {אֲנִי|ani|I} {לוֹמֶדֶת|lomedet|learn, study (a woman)} {עִבְרִית|ivrit|Hebrew} {עַכְשָׁיו|achshav|now}.",
"A little. I'm learning Hebrew now."
],
[
"יוסי",
"{אֵיפֹה|eifo|where} {אַתְּ|at|you (to a woman)} {לוֹמֶדֶת|lomedet|learn, study (a woman)}?",
"Where do you study?"
],
[
"דנה",
"{אֲנִי|ani|I} {לוֹמֶדֶת|lomedet|learn, study (a woman)} {פֹּה|po|here}, {בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv}. {וְאַתָּה|ve'ata|and you (to a man)}, {מָה|ma|what} {אַתָּה|ata|you (to a man)} {לוֹמֵד|lomed|learn, study (a man)}?",
"I study here, in Tel Aviv. And you, what are you studying?"
],
[
"יוסי",
"{אֲנִי|ani|I} {לוֹמֵד|lomed|learn, study (a man)} {אַנְגְלִית|anglit|English}.",
"I'm learning English."
],
[
"דנה",
"{מְצוּיָּן|metsuyan|excellent, great}! {אֲנִי|ani|I} {מְדַבֶּרֶת|medaberet|speak, speaks (a woman)} {אַנְגְלִית|anglit|English} {טוֹב|tov|good, well} {מְאוֹד|me'od|very}.",
"Great! I speak English very well."
]
],
"q": [
[
"{אַתָּה|ata|you (to a man)} {מְדַבֵּר|medaber|speak, speaks (a man)} {עִבְרִית|ivrit|Hebrew}? // {אַתְּ|at|you (to a woman)} {מְדַבֶּרֶת|medaberet|speak, speaks (a woman)} {עִבְרִית|ivrit|Hebrew}?",
"Do you speak Hebrew?",
"{קְצָת|ktsat|a little}.",
"A little."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {לוֹמֵד|lomed|learn, study (a man)} {עַכְשָׁיו|achshav|now}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {לוֹמֶדֶת|lomedet|learn, study (a woman)} {עַכְשָׁיו|achshav|now}?",
"What are you learning now?",
"{עַכְשָׁיו|achshav|now} {אֲנִי|ani|I} {לוֹמֵד|lomed|learn, study (a man)} {עִבְרִית|ivrit|Hebrew}. // {עַכְשָׁיו|achshav|now} {אֲנִי|ani|I} {לוֹמֶדֶת|lomedet|learn, study (a woman)} {עִבְרִית|ivrit|Hebrew}.",
"Now I'm learning Hebrew."
],
[
"{אַתָּה|ata|you (to a man)} {מְדַבֵּר|medaber|speak, speaks (a man)} {אַנְגְלִית|anglit|English}? // {אַתְּ|at|you (to a woman)} {מְדַבֶּרֶת|medaberet|speak, speaks (a woman)} {אַנְגְלִית|anglit|English}?",
"Do you speak English?",
"{כֵּן|ken|yes}, {אֲנִי|ani|I} {מְדַבֵּר|medaber|speak, speaks (a man)} {אַנְגְלִית|anglit|English}. // {כֵּן|ken|yes}, {אֲנִי|ani|I} {מְדַבֶּרֶת|medaberet|speak, speaks (a woman)} {אַנְגְלִית|anglit|English}.",
"Yes, I speak English."
],
[
"{אֲנִי|ani|I} {מְדַבֵּר|medaber|speak, speaks (a man)} {עִבְרִית|ivrit|Hebrew} {אוֹ|o|or} {אַנְגְלִית|anglit|English} {עַכְשָׁיו|achshav|now}?",
"Am I speaking Hebrew or English now?",
"{עַכְשָׁיו|achshav|now} {אַתָּה|ata|you (to a man)} {מְדַבֵּר|medaber|speak, speaks (a man)} {עִבְרִית|ivrit|Hebrew}.",
"Now you're speaking Hebrew."
],
[
"{מָה|ma|what} {דָּנָה|dana|Dana} {לוֹמֶדֶת|lomedet|learn, study (a woman)}?",
"What is Dana learning?",
"{הִיא|hi|she} {לוֹמֶדֶת|lomedet|learn, study (a woman)} {עִבְרִית|ivrit|Hebrew}.",
"She's learning Hebrew."
],
[
"{יוֹסִי|yosi|Yossi} {לוֹמֵד|lomed|learn, study (a man)} {עִבְרִית|ivrit|Hebrew}?",
"Is Yossi learning Hebrew?",
"{לֹא|lo|no, not}, {הוּא|hu|he} {לוֹמֵד|lomed|learn, study (a man)} {אַנְגְלִית|anglit|English}.",
"No, he's learning English."
],
[
"{אֵיפֹה|eifo|where} {אַתָּה|ata|you (to a man)} {לוֹמֵד|lomed|learn, study (a man)} {עִבְרִית|ivrit|Hebrew}? // {אֵיפֹה|eifo|where} {אַתְּ|at|you (to a woman)} {לוֹמֶדֶת|lomedet|learn, study (a woman)} {עִבְרִית|ivrit|Hebrew}?",
"Where do you learn Hebrew?",
"{אֲנִי|ani|I} {לוֹמֵד|lomed|learn, study (a man)} {עִבְרִית|ivrit|Hebrew} {פֹּה|po|here}. // {אֲנִי|ani|I} {לוֹמֶדֶת|lomedet|learn, study (a woman)} {עִבְרִית|ivrit|Hebrew} {פֹּה|po|here}.",
"I learn Hebrew here."
],
[
"{מִי|mi|who} {מְדַבֵּר|medaber|speak, speaks (a man)} {עִבְרִית|ivrit|Hebrew} {טוֹב|tov|good, well} {מְאוֹד|me'od|very}?",
"Who speaks Hebrew very well?",
"{אַתָּה|ata|you (to a man)} {מְדַבֵּר|medaber|speak, speaks (a man)} {עִבְרִית|ivrit|Hebrew} {טוֹב|tov|good, well} {מְאוֹד|me'od|very}.",
"You speak Hebrew very well."
]
],
"s": [
[
"Do you speak English?",
"{אַתָּה|ata|you (to a man)} {מְדַבֵּר|medaber|speak, speaks (a man)} {אַנְגְלִית|anglit|English}?"
],
[
"What are you learning?",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {לוֹמֵד|lomed|learn, study (a man)}?"
],
[
"Does she speak Hebrew?",
"{הִיא|hi|she} {מְדַבֶּרֶת|medaberet|speak, speaks (a woman)} {עִבְרִית|ivrit|Hebrew}?"
],
[
"Who is learning Hebrew?",
"{מִי|mi|who} {לוֹמֵד|lomed|learn, study (a man)} {עִבְרִית|ivrit|Hebrew}?"
]
],
"x": [
[
"I speak a little Hebrew.",
"{אֲנִי|ani|I} {מְדַבֵּר|medaber|speak, speaks (a man)} {קְצָת|ktsat|a little} {עִבְרִית|ivrit|Hebrew}. // {אֲנִי|ani|I} {מְדַבֶּרֶת|medaberet|speak, speaks (a woman)} {קְצָת|ktsat|a little} {עִבְרִית|ivrit|Hebrew}."
],
[
"I'm learning Hebrew now.",
"{אֲנִי|ani|I} {לוֹמֵד|lomed|learn, study (a man)} {עִבְרִית|ivrit|Hebrew} {עַכְשָׁיו|achshav|now}. // {אֲנִי|ani|I} {לוֹמֶדֶת|lomedet|learn, study (a woman)} {עִבְרִית|ivrit|Hebrew} {עַכְשָׁיו|achshav|now}."
],
[
"He doesn't speak English.",
"{הוּא|hu|he} {לֹא|lo|no, not} {מְדַבֵּר|medaber|speak, speaks (a man)} {אַנְגְלִית|anglit|English}."
],
[
"She speaks Hebrew and English.",
"{הִיא|hi|she} {מְדַבֶּרֶת|medaberet|speak, speaks (a woman)} {עִבְרִית|ivrit|Hebrew} {וְאַנְגְלִית|ve'anglit|and English}."
],
[
"I'm from …, I live in …, and I'm learning Hebrew.",
"{אֲנִי|ani|I} {מִ|mi|from}…, {אֲנִי|ani|I} {גָּר|gar|live, lives (a man)} {בְּ|be|in}…, {וַאֲנִי|va'ani|and I} {לוֹמֵד|lomed|learn, study (a man)} {עִבְרִית|ivrit|Hebrew}. // {אֲנִי|ani|I} {מִ|mi|from}…, {אֲנִי|ani|I} {גָּרָה|gara|live, lives (a woman)} {בְּ|be|in}…, {וַאֲנִי|va'ani|and I} {לוֹמֶדֶת|lomedet|learn, study (a woman)} {עִבְרִית|ivrit|Hebrew}."
]
]
},
{
"id": "sp9",
"u": 1,
"t": "All together now",
"he": "מי, מה, איפה",
"sub": "No new words. Use everything you know in one real conversation.",
"tb": [],
"cj": [],
"w": [],
"p": [
"You now know enough to meet someone, say who you are, where you are from and where you live, what you learn, and what you want. This lesson only mixes it all."
],
"d": [
[
"מיכל",
"{שָׁלוֹם|shalom|hello}! {מָה|ma|what} {נִשְׁמָע|nishma|heard · מָה נִשְׁמָע = what's up?}?",
"Hello! What's up?"
],
[
"דנה",
"{הַכֹּל|hakol|everything} {בְּסֵדֶר|beseder|fine, OK}, {תּוֹדָה|toda|thank you, thanks}. {מִי|mi|who} {אַתְּ|at|you (to a woman)}?",
"Everything's fine, thanks. Who are you?"
],
[
"מיכל",
"{אֲנִי|ani|I} {מִיכַל|michal|Michal}. {אֲנִי|ani|I} {מוֹרָה|mora|a teacher (a woman)} {פֹּה|po|here}. {וְאַתְּ|ve'at|and you (to a woman)}?",
"I'm Michal. I'm a teacher here. And you?"
],
[
"דנה",
"{נָעִים|na'im|pleasant · נָעִים מְאוֹד = nice to meet you} {מְאוֹד|me'od|very}! {אֲנִי|ani|I} {דָּנָה|dana|Dana}. {אֲנִי|ani|I} {סְטוּדֶנְטִית|studentit|a student (a woman)}.",
"Nice to meet you! I'm Dana. I'm a student."
],
[
"מיכל",
"{מֵאֵיפֹה|me'eifo|where from} {אַתְּ|at|you (to a woman)}, {דָּנָה|dana|Dana}? {מֵאָמֶרִיקָה|me'amerika|from America}?",
"Where are you from, Dana? From America?"
],
[
"דנה",
"{לֹא|lo|no, not}, {אֲנִי|ani|I} {מֵאַנְגְלִיָּה|me'angliya|from England}, {אֲבָל|aval|but} {עַכְשָׁיו|achshav|now} {אֲנִי|ani|I} {גָּרָה|gara|live, lives (a woman)} {בִּירוּשָׁלַיִם|birushalayim|in Jerusalem}.",
"No, I'm from England, but now I live in Jerusalem."
],
[
"מיכל",
"{אַתְּ|at|you (to a woman)} {מְדַבֶּרֶת|medaberet|speak, speaks (a woman)} {עִבְרִית|ivrit|Hebrew} {טוֹב|tov|good, well} {מְאוֹד|me'od|very}!",
"You speak Hebrew very well!"
],
[
"דנה",
"{תּוֹדָה|toda|thank you, thanks}! {אֲנִי|ani|I} {מְדַבֶּרֶת|medaberet|speak, speaks (a woman)} {רַק|rak|only, just} {קְצָת|ktsat|a little}.",
"Thanks! I speak only a little."
],
[
"מיכל",
"{אַתְּ|at|you (to a woman)} {רוֹצָה|rotsa|want, wants (a woman)} {קָפֶה|kafe|coffee} {אוֹ|o|or} {מִיץ|mits|juice}?",
"Do you want coffee or juice?"
],
[
"דנה",
"{מִיץ|mits|juice}, {בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}. {וְגַם|vegam|and also} {סָלָט|salat|a salad} {וְלֶחֶם|velechem|and bread}!",
"Juice, please. And also a salad and bread!"
]
],
"q": [
[
"{מָה|ma|what} {שְׁלוֹמְךָ|shlomcha|your well-being · מָה שְׁלוֹמְךָ = how are you? (to a man)}? // {מָה|ma|what} {שְׁלוֹמֵךְ|shlomech|your well-being · מָה שְׁלוֹמֵךְ = how are you? (to a woman)}?",
"How are you?",
"{טוֹב|tov|good, well}, {תּוֹדָה|toda|thank you, thanks}. {וְאַתָּה|ve'ata|and you (to a man)}?",
"Good, thanks. And you?"
],
[
"{מִי|mi|who} {אַתָּה|ata|you (to a man)} {וּמֵאֵיפֹה|ume'eifo|and where from} {אַתָּה|ata|you (to a man)}? // {מִי|mi|who} {אַתְּ|at|you (to a woman)} {וּמֵאֵיפֹה|ume'eifo|and where from} {אַתְּ|at|you (to a woman)}?",
"Who are you and where are you from?",
"{אֲנִי|ani|I} …, {וַאֲנִי|va'ani|and I} {מִ|mi|from}…",
"I'm …, and I'm from…"
],
[
"{אַתָּה|ata|you (to a man)} {סְטוּדֶנְט|student|a student (a man)} {אוֹ|o|or} {מוֹרֶה|more|a teacher (a man)}? // {אַתְּ|at|you (to a woman)} {סְטוּדֶנְטִית|studentit|a student (a woman)} {אוֹ|o|or} {מוֹרָה|mora|a teacher (a woman)}?",
"Are you a student or a teacher?",
"{אֲנִי|ani|I} {סְטוּדֶנְט|student|a student (a man)}. // {אֲנִי|ani|I} {סְטוּדֶנְטִית|studentit|a student (a woman)}.",
"I'm a student."
],
[
"{מִי|mi|who} {מוֹרָה|mora|a teacher (a woman)}, {מִיכַל|michal|Michal} {אוֹ|o|or} {דָּנָה|dana|Dana}?",
"Who is a teacher, Michal or Dana?",
"{מִיכַל|michal|Michal} {מוֹרָה|mora|a teacher (a woman)}, {וְדָנָה|vedana|and Dana} {סְטוּדֶנְטִית|studentit|a student (a woman)}.",
"Michal is a teacher, and Dana is a student."
],
[
"{דָּנָה|dana|Dana} {מֵאָמֶרִיקָה|me'amerika|from America}?",
"Is Dana from America?",
"{לֹא|lo|no, not}, {הִיא|hi|she} {מֵאַנְגְלִיָּה|me'angliya|from England}, {אֲבָל|aval|but} {עַכְשָׁיו|achshav|now} {הִיא|hi|she} {גָּרָה|gara|live, lives (a woman)} {בִּירוּשָׁלַיִם|birushalayim|in Jerusalem}.",
"No, she's from England, but now she lives in Jerusalem."
],
[
"{מָה|ma|what} {דָּנָה|dana|Dana} {רוֹצָה|rotsa|want, wants (a woman)}?",
"What does Dana want?",
"{הִיא|hi|she} {רוֹצָה|rotsa|want, wants (a woman)} {מִיץ|mits|juice}, {סָלָט|salat|a salad} {וְלֶחֶם|velechem|and bread}.",
"She wants juice, a salad and bread."
],
[
"{אַתָּה|ata|you (to a man)} {לוֹמֵד|lomed|learn, study (a man)} {עִבְרִית|ivrit|Hebrew} {הַיּוֹם|hayom|today}? // {אַתְּ|at|you (to a woman)} {לוֹמֶדֶת|lomedet|learn, study (a woman)} {עִבְרִית|ivrit|Hebrew} {הַיּוֹם|hayom|today}?",
"Are you learning Hebrew today?",
"{כֵּן|ken|yes}, {הַיּוֹם|hayom|today} {אֲנִי|ani|I} {לוֹמֵד|lomed|learn, study (a man)} {עִבְרִית|ivrit|Hebrew}. // {כֵּן|ken|yes}, {הַיּוֹם|hayom|today} {אֲנִי|ani|I} {לוֹמֶדֶת|lomedet|learn, study (a woman)} {עִבְרִית|ivrit|Hebrew}.",
"Yes, today I'm learning Hebrew."
],
[
"{אַתָּה|ata|you (to a man)} {מְדַבֵּר|medaber|speak, speaks (a man)} {אַנְגְלִית|anglit|English} {וְעִבְרִית|ve'ivrit|and Hebrew}? // {אַתְּ|at|you (to a woman)} {מְדַבֶּרֶת|medaberet|speak, speaks (a woman)} {אַנְגְלִית|anglit|English} {וְעִבְרִית|ve'ivrit|and Hebrew}?",
"Do you speak English and Hebrew?",
"{אֲנִי|ani|I} {מְדַבֵּר|medaber|speak, speaks (a man)} {אַנְגְלִית|anglit|English}, {אֲבָל|aval|but} {רַק|rak|only, just} {קְצָת|ktsat|a little} {עִבְרִית|ivrit|Hebrew}. // {אֲנִי|ani|I} {מְדַבֶּרֶת|medaberet|speak, speaks (a woman)} {אַנְגְלִית|anglit|English}, {אֲבָל|aval|but} {רַק|rak|only, just} {קְצָת|ktsat|a little} {עִבְרִית|ivrit|Hebrew}.",
"I speak English, but only a little Hebrew."
],
[
"{הַכֹּל|hakol|everything} {בְּסֵדֶר|beseder|fine, OK} {הַיּוֹם|hayom|today}?",
"Is everything OK today?",
"{כֵּן|ken|yes}, {הַכֹּל|hakol|everything} {מְצוּיָּן|metsuyan|excellent, great}!",
"Yes, everything is great!"
]
],
"s": [
[
"What's up?",
"{מָה|ma|what} {נִשְׁמָע|nishma|heard · מָה נִשְׁמָע = what's up?}?"
],
[
"Where do you live now?",
"{אֵיפֹה|eifo|where} {אַתָּה|ata|you (to a man)} {גָּר|gar|live, lives (a man)} {עַכְשָׁיו|achshav|now}?"
],
[
"Do you speak English?",
"{אַתָּה|ata|you (to a man)} {מְדַבֵּר|medaber|speak, speaks (a man)} {אַנְגְלִית|anglit|English}?"
],
[
"What do you want, tea or coffee?",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {רוֹצֶה|rotse|want, wants (a man)}, {תֵּה|te|tea} {אוֹ|o|or} {קָפֶה|kafe|coffee}?"
],
[
"Are you from Israel?",
"{אַתָּה|ata|you (to a man)} {מִיִּשְׂרָאֵל|miyisra'el|from Israel}?"
]
],
"x": [
[
"Hello, nice to meet you.",
"{שָׁלוֹם|shalom|hello}, {נָעִים|na'im|pleasant · נָעִים מְאוֹד = nice to meet you} {מְאוֹד|me'od|very}."
],
[
"I'm a student, and I'm learning Hebrew.",
"{אֲנִי|ani|I} {סְטוּדֶנְט|student|a student (a man)}, {וַאֲנִי|va'ani|and I} {לוֹמֵד|lomed|learn, study (a man)} {עִבְרִית|ivrit|Hebrew}. // {אֲנִי|ani|I} {סְטוּדֶנְטִית|studentit|a student (a woman)}, {וַאֲנִי|va'ani|and I} {לוֹמֶדֶת|lomedet|learn, study (a woman)} {עִבְרִית|ivrit|Hebrew}."
],
[
"I'm from …, but now I live in …",
"{אֲנִי|ani|I} {מִ|mi|from}…, {אֲבָל|aval|but} {עַכְשָׁיו|achshav|now} {אֲנִי|ani|I} {גָּר|gar|live, lives (a man)} {בְּ|be|in}… // {אֲנִי|ani|I} {מִ|mi|from}…, {אֲבָל|aval|but} {עַכְשָׁיו|achshav|now} {אֲנִי|ani|I} {גָּרָה|gara|live, lives (a woman)} {בְּ|be|in}…"
],
[
"I speak English and a little Hebrew.",
"{אֲנִי|ani|I} {מְדַבֵּר|medaber|speak, speaks (a man)} {אַנְגְלִית|anglit|English} {וּקְצָת|uktsat|and a little} {עִבְרִית|ivrit|Hebrew}. // {אֲנִי|ani|I} {מְדַבֶּרֶת|medaberet|speak, speaks (a woman)} {אַנְגְלִית|anglit|English} {וּקְצָת|uktsat|and a little} {עִבְרִית|ivrit|Hebrew}."
],
[
"Everything is fine today.",
"{הַיּוֹם|hayom|today} {הַכֹּל|hakol|everything} {בְּסֵדֶר|beseder|fine, OK}."
],
[
"I want a salad, bread and juice, please.",
"{אֲנִי|ani|I} {רוֹצֶה|rotse|want, wants (a man)} {סָלָט|salat|a salad}, {לֶחֶם|lechem|bread} {וּמִיץ|umits|and juice}, {בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}. // {אֲנִי|ani|I} {רוֹצָה|rotsa|want, wants (a woman)} {סָלָט|salat|a salad}, {לֶחֶם|lechem|bread} {וּמִיץ|umits|and juice}, {בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}."
]
]
},
{
"id": "sp10",
"u": 2,
"t": "We, you all, they",
"he": "אנחנו, אתם, הם",
"sub": "Talk about more than one person. Every verb you know gets its four forms.",
"tb": [
{
"inf": "{גָּר|gar|live, lives (a man)}",
"root": "ג-ו-ר",
"f": [
"{גָּר|gar|live, lives (a man)}",
"{גָּרָה|gara|live, lives (a woman)}",
"{גָּרִים|garim|live (men, or a group)}",
"{גָּרוֹת|garot|live (women)}"
]
},
{
"inf": "{רוֹצֶה|rotse|want, wants (a man)}",
"root": "ר-צ-ה",
"f": [
"{רוֹצֶה|rotse|want, wants (a man)}",
"{רוֹצָה|rotsa|want, wants (a woman)}",
"{רוֹצִים|rotsim|want (men, or a group)}",
"{רוֹצוֹת|rotsot|want (women)}"
]
},
{
"inf": "{לוֹמֵד|lomed|learn, study (a man)}",
"root": "ל-מ-ד",
"f": [
"{לוֹמֵד|lomed|learn, study (a man)}",
"{לוֹמֶדֶת|lomedet|learn, study (a woman)}",
"{לוֹמְדִים|lomdim|learn, study (men, or a group)}",
"{לוֹמְדוֹת|lomdot|learn, study (women)}"
]
},
{
"inf": "{מְדַבֵּר|medaber|speak, speaks (a man)}",
"root": "ד-ב-ר",
"f": [
"{מְדַבֵּר|medaber|speak, speaks (a man)}",
"{מְדַבֶּרֶת|medaberet|speak, speaks (a woman)}",
"{מְדַבְּרִים|medabrim|speak (men, or a group)}",
"{מְדַבְּרוֹת|medabrot|speak (women)}"
]
}
],
"cj": [
[
"{גָּר|gar|live, lives (a man)} · {הֵן|hen|they (women)}",
"{הֵן|hen|they (women)} {גָּרוֹת|garot|live (women)}"
],
[
"{רוֹצֶה|rotse|want, wants (a man)} · {אַתֶּם|atem|you (to men, or a group)}",
"{אַתֶּם|atem|you (to men, or a group)} {רוֹצִים|rotsim|want (men, or a group)}"
],
[
"{לוֹמֵד|lomed|learn, study (a man)} · {הִיא|hi|she}",
"{הִיא|hi|she} {לוֹמֶדֶת|lomedet|learn, study (a woman)}"
],
[
"{מְדַבֵּר|medaber|speak, speaks (a man)} · {אֲנַחְנוּ|anachnu|we}",
"{אֲנַחְנוּ|anachnu|we} {מְדַבְּרִים|medabrim|speak (men, or a group)}"
],
[
"{גָּר|gar|live, lives (a man)} · {אַתֶּם|atem|you (to men, or a group)}",
"{אַתֶּם|atem|you (to men, or a group)} {גָּרִים|garim|live (men, or a group)}"
],
[
"{רוֹצֶה|rotse|want, wants (a man)} · {הֵן|hen|they (women)}",
"{הֵן|hen|they (women)} {רוֹצוֹת|rotsot|want (women)}"
],
[
"{לוֹמֵד|lomed|learn, study (a man)} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {לוֹמְדִים|lomdim|learn, study (men, or a group)}"
],
[
"{מְדַבֵּר|medaber|speak, speaks (a man)} · {אַתֶּן|aten|you (to women)}",
"{אַתֶּן|aten|you (to women)} {מְדַבְּרוֹת|medabrot|speak (women)}"
]
],
"w": [
[
"אֲנַחְנוּ",
"anachnu",
"we"
],
[
"אַתֶּם",
"atem",
"you (to men, or a group)"
],
[
"אַתֶּן",
"aten",
"you (to women)"
],
[
"הֵם",
"hem",
"they (men, or a group)"
],
[
"הֵן",
"hen",
"they (women)"
],
[
"בְּיַחַד",
"beyachad",
"together"
]
],
"p": [
"<span class=bkin dir=rtl>{אֲנַחְנוּ|anachnu|we}</span> = we. <span class=bkin dir=rtl>{אַתֶּם|atem|you (to men, or a group)}</span> = you, to men or a mixed group. <span class=bkin dir=rtl>{אַתֶּן|aten|you (to women)}</span> = you, to women. <span class=bkin dir=rtl>{הֵם|hem|they (men, or a group)}</span> = they, men or a mixed group. <span class=bkin dir=rtl>{הֵן|hen|they (women)}</span> = they, women.",
"Every verb has four forms. For more than one person, add <b>-im</b> (men, or a mixed group) or <b>-ot</b> (women): <span class=bkin dir=rtl>{גָּר|gar|live, lives (a man)}</span> <span class=bkin dir=rtl>{גָּרָה|gara|live, lives (a woman)}</span> <span class=bkin dir=rtl>{גָּרִים|garim|live (men, or a group)}</span> <span class=bkin dir=rtl>{גָּרוֹת|garot|live (women)}</span>.",
"The same endings work for people: <span class=bkin dir=rtl>{מוֹרֶה|more|a teacher (a man)}</span> <span class=bkin dir=rtl>{מוֹרָה|mora|a teacher (a woman)}</span> <span class=bkin dir=rtl>{מוֹרִים|morim|teachers (men, or a group)}</span> <span class=bkin dir=rtl>{מוֹרוֹת|morot|teachers (women)}</span>."
],
"d": [
[
"יוסי",
"{מִי|mi|who} {הֵם|hem|they (men, or a group)}?",
"Who are they?"
],
[
"מיכל",
"{הֵם|hem|they (men, or a group)} {דָּוִד|david|David} {וְדָנָה|vedana|and Dana}. {הֵם|hem|they (men, or a group)} {מֵאַנְגְלִיָּה|me'angliya|from England}.",
"They're David and Dana. They're from England."
],
[
"יוסי",
"{הֵם|hem|they (men, or a group)} {גָּרִים|garim|live (men, or a group)} {בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv}?",
"Do they live in Tel Aviv?"
],
[
"מיכל",
"{כֵּן|ken|yes}, {וְהֵם|vehem|and they} {לוֹמְדִים|lomdim|learn, study (men, or a group)} {עִבְרִית|ivrit|Hebrew} {בְּיַחַד|beyachad|together}.",
"Yes, and they study Hebrew together."
],
[
"יוסי",
"{גַּם|gam|also, too} {אֲנַחְנוּ|anachnu|we} {לוֹמְדִים|lomdim|learn, study (men, or a group)} {עִבְרִית|ivrit|Hebrew}!",
"We're learning Hebrew too!"
],
[
"מיכל",
"{כֵּן|ken|yes}, {וְעַכְשָׁיו|ve'achshav|and now} {אֲנַחְנוּ|anachnu|we} {מְדַבְּרִים|medabrim|speak (men, or a group)} {עִבְרִית|ivrit|Hebrew}!",
"Yes, and now we're speaking Hebrew!"
]
],
"q": [
[
"{מִי|mi|who} {לוֹמֵד|lomed|learn, study (a man)} {עִבְרִית|ivrit|Hebrew} {בְּיַחַד|beyachad|together}?",
"Who studies Hebrew together?",
"{דָּוִד|david|David} {וְדָנָה|vedana|and Dana} {לוֹמְדִים|lomdim|learn, study (men, or a group)} {עִבְרִית|ivrit|Hebrew} {בְּיַחַד|beyachad|together}.",
"David and Dana study Hebrew together."
],
[
"{אֵיפֹה|eifo|where} {דָּוִד|david|David} {וְדָנָה|vedana|and Dana} {גָּרִים|garim|live (men, or a group)}?",
"Where do David and Dana live?",
"{הֵם|hem|they (men, or a group)} {גָּרִים|garim|live (men, or a group)} {בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv}.",
"They live in Tel Aviv."
],
[
"{מֵאֵיפֹה|me'eifo|where from} {הֵם|hem|they (men, or a group)}?",
"Where are they from?",
"{הֵם|hem|they (men, or a group)} {מֵאַנְגְלִיָּה|me'angliya|from England}.",
"They're from England."
],
[
"{אֲנַחְנוּ|anachnu|we} {מְדַבְּרִים|medabrim|speak (men, or a group)} {עִבְרִית|ivrit|Hebrew} {עַכְשָׁיו|achshav|now}?",
"Are we speaking Hebrew now?",
"{כֵּן|ken|yes}, {אֲנַחְנוּ|anachnu|we} {מְדַבְּרִים|medabrim|speak (men, or a group)} {עִבְרִית|ivrit|Hebrew}.",
"Yes, we're speaking Hebrew."
],
[
"{דָּנָה|dana|Dana} {וּמִיכַל|umichal|and Michal} {סְטוּדֶנְטִיּוֹת|studentiyot|students (women)}?",
"Are Dana and Michal students?",
"{לֹא|lo|no, not}. {דָּנָה|dana|Dana} {סְטוּדֶנְטִית|studentit|a student (a woman)}, {וּמִיכַל|umichal|and Michal} {מוֹרָה|mora|a teacher (a woman)}.",
"No. Dana is a student, and Michal is a teacher."
],
[
"{אַתֶּם|atem|you (to men, or a group)} {רוֹצִים|rotsim|want (men, or a group)} {קָפֶה|kafe|coffee} {אוֹ|o|or} {תֵּה|te|tea}?",
"Do you (all) want coffee or tea?",
"{אֲנַחְנוּ|anachnu|we} {רוֹצִים|rotsim|want (men, or a group)} {תֵּה|te|tea}, {בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}.",
"We want tea, please."
],
[
"{אַתֶּן|aten|you (to women)} {רוֹצוֹת|rotsot|want (women)} {מַיִם|mayim|water}?",
"Do you (women) want water?",
"{כֵּן|ken|yes}, {תּוֹדָה|toda|thank you, thanks}.",
"Yes, thanks."
],
[
"{מָה|ma|what} {הֵן|hen|they (women)} {לוֹמְדוֹת|lomdot|learn, study (women)}?",
"What are they (women) learning?",
"{הֵן|hen|they (women)} {לוֹמְדוֹת|lomdot|learn, study (women)} {עִבְרִית|ivrit|Hebrew}.",
"They're learning Hebrew."
]
],
"s": [
[
"Who are they?",
"{מִי|mi|who} {הֵם|hem|they (men, or a group)}?"
],
[
"Where do you (all) live?",
"{אֵיפֹה|eifo|where} {אַתֶּם|atem|you (to men, or a group)} {גָּרִים|garim|live (men, or a group)}?"
],
[
"Do you (women) speak English?",
"{אַתֶּן|aten|you (to women)} {מְדַבְּרוֹת|medabrot|speak (women)} {אַנְגְלִית|anglit|English}?"
],
[
"What do they want?",
"{מָה|ma|what} {הֵם|hem|they (men, or a group)} {רוֹצִים|rotsim|want (men, or a group)}?"
]
],
"x": [
[
"We live here together.",
"{אֲנַחְנוּ|anachnu|we} {גָּרִים|garim|live (men, or a group)} {פֹּה|po|here} {בְּיַחַד|beyachad|together}."
],
[
"They (women) are teachers.",
"{הֵן|hen|they (women)} {מוֹרוֹת|morot|teachers (women)}."
],
[
"We want coffee.",
"{אֲנַחְנוּ|anachnu|we} {רוֹצִים|rotsim|want (men, or a group)} {קָפֶה|kafe|coffee}."
],
[
"They speak a little Hebrew.",
"{הֵם|hem|they (men, or a group)} {מְדַבְּרִים|medabrim|speak (men, or a group)} {קְצָת|ktsat|a little} {עִבְרִית|ivrit|Hebrew}."
],
[
"Are you students? (to a group)",
"{אַתֶּם|atem|you (to men, or a group)} {סְטוּדֶנְטִים|studentim|students (men, or a group)}?"
]
]
},
{
"id": "sp11",
"u": 2,
"t": "The גר family",
"he": "קם, רץ, בא, טס, שר",
"sub": "Learn one pattern, and conjugate five new verbs by yourself.",
"tb": [
{
"inf": "{לָגוּר|lagur|to live}",
"root": "ג-ו-ר",
"f": [
"{גָּר|gar|live, lives (a man)}",
"{גָּרָה|gara|live, lives (a woman)}",
"{גָּרִים|garim|live (men, or a group)}",
"{גָּרוֹת|garot|live (women)}"
]
}
],
"cj": [
[
"{לָקוּם|lakum|to get up} · {הִיא|hi|she}",
"{הִיא|hi|she} {קָמָה|kama|get up, gets up (a woman)}"
],
[
"{לָקוּם|lakum|to get up} · {אֲנַחְנוּ|anachnu|we}",
"{אֲנַחְנוּ|anachnu|we} {קָמִים|kamim|get up (men, or a group)}"
],
[
"{לָרוּץ|laruts|to run} · {הוּא|hu|he}",
"{הוּא|hu|he} {רָץ|rats|run, runs (a man)}"
],
[
"{לָרוּץ|laruts|to run} · {הֵן|hen|they (women)}",
"{הֵן|hen|they (women)} {רָצוֹת|ratsot|run (women)}"
],
[
"{לָבוֹא|lavo|to come} · {אַתֶּם|atem|you (to men, or a group)}",
"{אַתֶּם|atem|you (to men, or a group)} {בָּאִים|ba'im|come (men, or a group)}"
],
[
"{לָבוֹא|lavo|to come} · {הִיא|hi|she}",
"{הִיא|hi|she} {בָּאָה|ba'a|come, comes (a woman)}"
],
[
"{לָטוּס|latus|to fly} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {טָסִים|tasim|fly (men, or a group)}"
],
[
"{לָטוּס|latus|to fly} · {אַתְּ|at|you (to a woman)}",
"{אַתְּ|at|you (to a woman)} {טָסָה|tasa|fly, flies (a woman)}"
],
[
"{לָשִׁיר|lashir|to sing} · {אַתֶּן|aten|you (to women)}",
"{אַתֶּן|aten|you (to women)} {שָׁרוֹת|sharot|sing (women)}"
],
[
"{לָשִׁיר|lashir|to sing} · {אֲנִי|ani|I} (a man)",
"{אֲנִי|ani|I} {שָׁר|shar|sing, sings (a man)}"
],
[
"{לָקוּם|lakum|to get up} · {אַתָּה|ata|you (to a man)}",
"{אַתָּה|ata|you (to a man)} {קָם|kam|get up, gets up (a man)}"
],
[
"{לָרוּץ|laruts|to run} · {אֲנַחְנוּ|anachnu|we}",
"{אֲנַחְנוּ|anachnu|we} {רָצִים|ratsim|run (men, or a group)}"
]
],
"w": [
[
"לָגוּר",
"lagur",
"to live"
],
[
"לָקוּם",
"lakum",
"to get up"
],
[
"לָרוּץ",
"laruts",
"to run"
],
[
"לָבוֹא",
"lavo",
"to come"
],
[
"לָטוּס",
"latus",
"to fly"
],
[
"לָשִׁיר",
"lashir",
"to sing"
],
[
"מָתַי",
"matai",
"when"
],
[
"בַּבֹּקֶר",
"baboker",
"in the morning"
],
[
"מָחָר",
"machar",
"tomorrow"
],
[
"לְ",
"le",
"to"
],
[
"עִם",
"im",
"with"
]
],
"p": [
"<span class=bkin dir=rtl>{גָּר|gar|live, lives (a man)}</span> belongs to a family of verbs. In the to-form there is a ו or a י in the middle: <span class=bkin dir=rtl>{לָגוּר|lagur|to live}</span>, <span class=bkin dir=rtl>{לָקוּם|lakum|to get up}</span>, <span class=bkin dir=rtl>{לָשִׁיר|lashir|to sing}</span>. In the present, that middle letter drops out.",
"So once you know <span class=bkin dir=rtl>{גָּר|gar|live, lives (a man)}</span> <span class=bkin dir=rtl>{גָּרָה|gara|live, lives (a woman)}</span> <span class=bkin dir=rtl>{גָּרִים|garim|live (men, or a group)}</span> <span class=bkin dir=rtl>{גָּרוֹת|garot|live (women)}</span>, you can say every verb in the family. Try the new ones yourself before you look.",
"After <span class=bkin dir=rtl>{רוֹצֶה|rotse|want, wants (a man)}</span>, use the to-form: <span class=bkin dir=rtl>{אֲנִי|ani|I} {רוֹצֶה|rotse|want, wants (a man)} {לָרוּץ|laruts|to run}.</span> = I want to run.",
"<span class=bkin dir=rtl>{לְ|le|to}</span> at the front of a word means <b>to</b>: <span class=bkin dir=rtl>{לְיִשְׂרָאֵל|leyisra'el|to Israel}</span>, <span class=bkin dir=rtl>{לְלוֹנְדוֹן|lelondon|to London}</span>. Israelis use the present for plans: <span class=bkin dir=rtl>{מָחָר|machar|tomorrow} {אֲנִי|ani|I} {טָס|tas|fly, flies (a man)}.</span> = I'm flying tomorrow."
],
"d": [
[
"יוסי",
"{מִיכַל|michal|Michal}, {מָתַי|matai|when} {אַתְּ|at|you (to a woman)} {קָמָה|kama|get up, gets up (a woman)}?",
"Michal, when do you get up?"
],
[
"מיכל",
"{אֲנִי|ani|I} {קָמָה|kama|get up, gets up (a woman)} {בַּבֹּקֶר|baboker|in the morning} {וְרָצָה|veratsa|and run (a woman)}.",
"I get up in the morning and run."
],
[
"יוסי",
"{גַּם|gam|also, too} {אֲנִי|ani|I} {רָץ|rats|run, runs (a man)} {בַּבֹּקֶר|baboker|in the morning}!",
"I run in the morning too!"
],
[
"מיכל",
"{אַתָּה|ata|you (to a man)} {רוֹצֶה|rotse|want, wants (a man)} {לָרוּץ|laruts|to run} {בְּיַחַד|beyachad|together} {מָחָר|machar|tomorrow}?",
"Do you want to run together tomorrow?"
],
[
"יוסי",
"{כֵּן|ken|yes}, {אֲבָל|aval|but} {מָחָר|machar|tomorrow} {אֲנִי|ani|I} {טָס|tas|fly, flies (a man)} {לְלוֹנְדוֹן|lelondon|to London}.",
"Yes, but tomorrow I'm flying to London."
],
[
"מיכל",
"{בְּסֵדֶר|beseder|fine, OK}. {אֲנִי|ani|I} {רָצָה|ratsa|run, runs (a woman)} {מָחָר|machar|tomorrow} {עִם|im|with} {דָּנָה|dana|Dana}.",
"OK. I'll run with Dana tomorrow."
]
],
"q": [
[
"{מָתַי|matai|when} {אַתָּה|ata|you (to a man)} {קָם|kam|get up, gets up (a man)}? // {מָתַי|matai|when} {אַתְּ|at|you (to a woman)} {קָמָה|kama|get up, gets up (a woman)}?",
"When do you get up?",
"{אֲנִי|ani|I} {קָם|kam|get up, gets up (a man)} {בַּבֹּקֶר|baboker|in the morning}. // {אֲנִי|ani|I} {קָמָה|kama|get up, gets up (a woman)} {בַּבֹּקֶר|baboker|in the morning}.",
"I get up in the morning."
],
[
"{אַתָּה|ata|you (to a man)} {רָץ|rats|run, runs (a man)} {בַּבֹּקֶר|baboker|in the morning}? // {אַתְּ|at|you (to a woman)} {רָצָה|ratsa|run, runs (a woman)} {בַּבֹּקֶר|baboker|in the morning}?",
"Do you run in the morning?",
"{לֹא|lo|no, not}, {אֲנִי|ani|I} {לֹא|lo|no, not} {רָץ|rats|run, runs (a man)}. // {לֹא|lo|no, not}, {אֲנִי|ani|I} {לֹא|lo|no, not} {רָצָה|ratsa|run, runs (a woman)}.",
"No, I don't run."
],
[
"{מִי|mi|who} {רָץ|rats|run, runs (a man)} {בַּבֹּקֶר|baboker|in the morning}?",
"Who runs in the morning?",
"{מִיכַל|michal|Michal} {וְיוֹסִי|veyosi|and Yossi} {רָצִים|ratsim|run (men, or a group)} {בַּבֹּקֶר|baboker|in the morning}.",
"Michal and Yossi run in the morning."
],
[
"{יוֹסִי|yosi|Yossi} {טָס|tas|fly, flies (a man)} {לְלוֹנְדוֹן|lelondon|to London} {הַיּוֹם|hayom|today}?",
"Is Yossi flying to London today?",
"{לֹא|lo|no, not}, {הוּא|hu|he} {טָס|tas|fly, flies (a man)} {מָחָר|machar|tomorrow}.",
"No, he's flying tomorrow."
],
[
"{מִיכַל|michal|Michal} {רָצָה|ratsa|run, runs (a woman)} {מָחָר|machar|tomorrow} {עִם|im|with} {יוֹסִי|yosi|Yossi}?",
"Is Michal running with Yossi tomorrow?",
"{לֹא|lo|no, not}, {הִיא|hi|she} {רָצָה|ratsa|run, runs (a woman)} {עִם|im|with} {דָּנָה|dana|Dana}.",
"No, she's running with Dana."
],
[
"{אַתָּה|ata|you (to a man)} {רוֹצֶה|rotse|want, wants (a man)} {לָשִׁיר|lashir|to sing}? // {אַתְּ|at|you (to a woman)} {רוֹצָה|rotsa|want, wants (a woman)} {לָשִׁיר|lashir|to sing}?",
"Do you want to sing?",
"{לֹא|lo|no, not}, {תּוֹדָה|toda|thank you, thanks}!",
"No, thanks!"
],
[
"{מָתַי|matai|when} {אַתֶּם|atem|you (to men, or a group)} {בָּאִים|ba'im|come (men, or a group)}?",
"When are you (all) coming?",
"{אֲנַחְנוּ|anachnu|we} {בָּאִים|ba'im|come (men, or a group)} {מָחָר|machar|tomorrow}.",
"We're coming tomorrow."
],
[
"{אַתָּה|ata|you (to a man)} {רוֹצֶה|rotse|want, wants (a man)} {לָטוּס|latus|to fly} {לְיִשְׂרָאֵל|leyisra'el|to Israel}? // {אַתְּ|at|you (to a woman)} {רוֹצָה|rotsa|want, wants (a woman)} {לָטוּס|latus|to fly} {לְיִשְׂרָאֵל|leyisra'el|to Israel}?",
"Do you want to fly to Israel?",
"{כֵּן|ken|yes}, {מְאוֹד|me'od|very}!",
"Yes, very much!"
]
],
"s": [
[
"When do you get up?",
"{מָתַי|matai|when} {אַתָּה|ata|you (to a man)} {קָם|kam|get up, gets up (a man)}?"
],
[
"Do you want to run tomorrow?",
"{אַתָּה|ata|you (to a man)} {רוֹצֶה|rotse|want, wants (a man)} {לָרוּץ|laruts|to run} {מָחָר|machar|tomorrow}?"
],
[
"When are they coming?",
"{מָתַי|matai|when} {הֵם|hem|they (men, or a group)} {בָּאִים|ba'im|come (men, or a group)}?"
],
[
"Who is flying to Israel?",
"{מִי|mi|who} {טָס|tas|fly, flies (a man)} {לְיִשְׂרָאֵל|leyisra'el|to Israel}?"
]
],
"x": [
[
"I get up in the morning.",
"{אֲנִי|ani|I} {קָם|kam|get up, gets up (a man)} {בַּבֹּקֶר|baboker|in the morning}. // {אֲנִי|ani|I} {קָמָה|kama|get up, gets up (a woman)} {בַּבֹּקֶר|baboker|in the morning}."
],
[
"We're flying to London tomorrow.",
"{אֲנַחְנוּ|anachnu|we} {טָסִים|tasim|fly (men, or a group)} {לְלוֹנְדוֹן|lelondon|to London} {מָחָר|machar|tomorrow}."
],
[
"She sings very well.",
"{הִיא|hi|she} {שָׁרָה|shara|sing, sings (a woman)} {טוֹב|tov|good, well} {מְאוֹד|me'od|very}."
],
[
"I want to come too.",
"{גַּם|gam|also, too} {אֲנִי|ani|I} {רוֹצֶה|rotse|want, wants (a man)} {לָבוֹא|lavo|to come}. // {גַּם|gam|also, too} {אֲנִי|ani|I} {רוֹצָה|rotsa|want, wants (a woman)} {לָבוֹא|lavo|to come}."
],
[
"They (women) run together.",
"{הֵן|hen|they (women)} {רָצוֹת|ratsot|run (women)} {בְּיַחַד|beyachad|together}."
]
]
},
{
"id": "sp12",
"u": 2,
"t": "The רוצה family",
"he": "שותה, רואה, עושה, קונה",
"sub": "The biggest verb family. And the question you'll ask every day: what are you doing?",
"tb": [
{
"inf": "{לִרְצוֹת|lirtsot|to want}",
"root": "ר-צ-ה",
"f": [
"{רוֹצֶה|rotse|want, wants (a man)}",
"{רוֹצָה|rotsa|want, wants (a woman)}",
"{רוֹצִים|rotsim|want (men, or a group)}",
"{רוֹצוֹת|rotsot|want (women)}"
]
}
],
"cj": [
[
"{לִשְׁתּוֹת|lishtot|to drink} · {הִיא|hi|she}",
"{הִיא|hi|she} {שׁוֹתָה|shota|drink, drinks (a woman)}"
],
[
"{לִשְׁתּוֹת|lishtot|to drink} · {אֲנַחְנוּ|anachnu|we}",
"{אֲנַחְנוּ|anachnu|we} {שׁוֹתִים|shotim|drink (men, or a group)}"
],
[
"{לִרְאוֹת|lir'ot|to see} · {הוּא|hu|he}",
"{הוּא|hu|he} {רוֹאֶה|ro'e|see, sees (a man)}"
],
[
"{לִרְאוֹת|lir'ot|to see} · {הֵן|hen|they (women)}",
"{הֵן|hen|they (women)} {רוֹאוֹת|ro'ot|see (women)}"
],
[
"{לַעֲשׂוֹת|la'asot|to do} · {אַתָּה|ata|you (to a man)}",
"{אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, does (a man)}"
],
[
"{לַעֲשׂוֹת|la'asot|to do} · {אַתֶּם|atem|you (to men, or a group)}",
"{אַתֶּם|atem|you (to men, or a group)} {עוֹשִׂים|osim|do (men, or a group)}"
],
[
"{לִקְנוֹת|liknot|to buy} · {אַתְּ|at|you (to a woman)}",
"{אַתְּ|at|you (to a woman)} {קוֹנָה|kona|buy, buys (a woman)}"
],
[
"{לִקְנוֹת|liknot|to buy} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {קוֹנִים|konim|buy (men, or a group)}"
],
[
"{לִשְׁתּוֹת|lishtot|to drink} · {אַתֶּן|aten|you (to women)}",
"{אַתֶּן|aten|you (to women)} {שׁוֹתוֹת|shotot|drink (women)}"
],
[
"{לַעֲשׂוֹת|la'asot|to do} · {הִיא|hi|she}",
"{הִיא|hi|she} {עוֹשָׂה|osa|do, does (a woman)}"
],
[
"{לִרְאוֹת|lir'ot|to see} · {אֲנִי|ani|I} (a woman)",
"{אֲנִי|ani|I} {רוֹאָה|ro'a|see, sees (a woman)}"
],
[
"{לִקְנוֹת|liknot|to buy} · {אֲנִי|ani|I} (a man)",
"{אֲנִי|ani|I} {קוֹנֶה|kone|buy, buys (a man)}"
]
],
"w": [
[
"לִרְצוֹת",
"lirtsot",
"to want"
],
[
"לִשְׁתּוֹת",
"lishtot",
"to drink"
],
[
"לִרְאוֹת",
"lir'ot",
"to see"
],
[
"לַעֲשׂוֹת",
"la'asot",
"to do"
],
[
"לִקְנוֹת",
"liknot",
"to buy"
],
[
"סֶרֶט",
"seret",
"a movie"
],
[
"בָּעֶרֶב",
"ba'erev",
"in the evening"
],
[
"כָּל",
"kol",
"every · כָּל יוֹם = every day"
],
[
"יוֹם",
"yom",
"day"
]
],
"p": [
"<span class=bkin dir=rtl>{רוֹצֶה|rotse|want, wants (a man)}</span> belongs to a big family. The to-form ends in <b>-ot</b>: <span class=bkin dir=rtl>{לִרְצוֹת|lirtsot|to want}</span>, <span class=bkin dir=rtl>{לִשְׁתּוֹת|lishtot|to drink}</span>, <span class=bkin dir=rtl>{לַעֲשׂוֹת|la'asot|to do}</span>.",
"In the present, a man's form ends in <b>-e</b> and a woman's in <b>-a</b>: <span class=bkin dir=rtl>{רוֹצֶה|rotse|want, wants (a man)}</span> <span class=bkin dir=rtl>{רוֹצָה|rotsa|want, wants (a woman)}</span>. Both are written with the same letters. Only the sound changes.",
"<span class=bkin dir=rtl>{מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, does (a man)}?</span> = What are you doing? One of the most useful questions in Hebrew.",
"<span class=bkin dir=rtl>{כָּל|kol|every · כָּל יוֹם = every day} {יוֹם|yom|day}</span> = every day."
],
"d": [
[
"דנה",
"{יוֹסִי|yosi|Yossi}, {מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, does (a man)} {בָּעֶרֶב|ba'erev|in the evening}?",
"Yossi, what are you doing in the evening?"
],
[
"יוסי",
"{אֲנִי|ani|I} {רוֹאֶה|ro'e|see, sees (a man)} {סֶרֶט|seret|a movie}. {אַתְּ|at|you (to a woman)} {רוֹצָה|rotsa|want, wants (a woman)} {לִרְאוֹת|lir'ot|to see} {סֶרֶט|seret|a movie} {בְּיַחַד|beyachad|together}?",
"I'm watching a movie. Do you want to watch a movie together?"
],
[
"דנה",
"{כֵּן|ken|yes}! {מָה|ma|what} {אֲנַחְנוּ|anachnu|we} {שׁוֹתִים|shotim|drink (men, or a group)}?",
"Yes! What are we drinking?"
],
[
"יוסי",
"{אֲנִי|ani|I} {קוֹנֶה|kone|buy, buys (a man)} {מִיץ|mits|juice} {וּמַיִם|umayim|and water}.",
"I'm buying juice and water."
],
[
"דנה",
"{וַאֲנִי|va'ani|and I} {קוֹנָה|kona|buy, buys (a woman)} {פָלָאפֶל|falafel|falafel}!",
"And I'm buying falafel!"
],
[
"יוסי",
"{מְצוּיָּן|metsuyan|excellent, great}!",
"Great!"
]
],
"q": [
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, does (a man)} {עַכְשָׁיו|achshav|now}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {עוֹשָׂה|osa|do, does (a woman)} {עַכְשָׁיו|achshav|now}?",
"What are you doing now?",
"{אֲנִי|ani|I} {לוֹמֵד|lomed|learn, study (a man)} {עִבְרִית|ivrit|Hebrew}. // {אֲנִי|ani|I} {לוֹמֶדֶת|lomedet|learn, study (a woman)} {עִבְרִית|ivrit|Hebrew}.",
"I'm learning Hebrew."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {שׁוֹתֶה|shote|drink, drinks (a man)} {בַּבֹּקֶר|baboker|in the morning}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {שׁוֹתָה|shota|drink, drinks (a woman)} {בַּבֹּקֶר|baboker|in the morning}?",
"What do you drink in the morning?",
"{בַּבֹּקֶר|baboker|in the morning} {אֲנִי|ani|I} {שׁוֹתֶה|shote|drink, drinks (a man)} {קָפֶה|kafe|coffee}. // {בַּבֹּקֶר|baboker|in the morning} {אֲנִי|ani|I} {שׁוֹתָה|shota|drink, drinks (a woman)} {קָפֶה|kafe|coffee}.",
"In the morning I drink coffee."
],
[
"{אַתָּה|ata|you (to a man)} {שׁוֹתֶה|shote|drink, drinks (a man)} {קָפֶה|kafe|coffee} {כָּל|kol|every · כָּל יוֹם = every day} {יוֹם|yom|day}? // {אַתְּ|at|you (to a woman)} {שׁוֹתָה|shota|drink, drinks (a woman)} {קָפֶה|kafe|coffee} {כָּל|kol|every · כָּל יוֹם = every day} {יוֹם|yom|day}?",
"Do you drink coffee every day?",
"{כֵּן|ken|yes}, {כָּל|kol|every · כָּל יוֹם = every day} {יוֹם|yom|day}.",
"Yes, every day."
],
[
"{מָה|ma|what} {יוֹסִי|yosi|Yossi} {עוֹשֶׂה|ose|do, does (a man)} {בָּעֶרֶב|ba'erev|in the evening}?",
"What is Yossi doing in the evening?",
"{הוּא|hu|he} {רוֹאֶה|ro'e|see, sees (a man)} {סֶרֶט|seret|a movie}.",
"He's watching a movie."
],
[
"{מָה|ma|what} {דָּנָה|dana|Dana} {וְיוֹסִי|veyosi|and Yossi} {רוֹצִים|rotsim|want (men, or a group)} {לַעֲשׂוֹת|la'asot|to do}?",
"What do Dana and Yossi want to do?",
"{הֵם|hem|they (men, or a group)} {רוֹצִים|rotsim|want (men, or a group)} {לִרְאוֹת|lir'ot|to see} {סֶרֶט|seret|a movie} {בְּיַחַד|beyachad|together}.",
"They want to watch a movie together."
],
[
"{עִם|im|with} {מִי|mi|who} {דָּנָה|dana|Dana} {רוֹאָה|ro'a|see, sees (a woman)} {סֶרֶט|seret|a movie}?",
"Who is Dana watching a movie with?",
"{הִיא|hi|she} {רוֹאָה|ro'a|see, sees (a woman)} {סֶרֶט|seret|a movie} {עִם|im|with} {יוֹסִי|yosi|Yossi}.",
"She's watching a movie with Yossi."
],
[
"{מָתַי|matai|when} {הֵם|hem|they (men, or a group)} {רוֹאִים|ro'im|see (men, or a group)} {סֶרֶט|seret|a movie}?",
"When are they watching the movie?",
"{בָּעֶרֶב|ba'erev|in the evening}.",
"In the evening."
],
[
"{מִי|mi|who} {קוֹנֶה|kone|buy, buys (a man)} {מִיץ|mits|juice}?",
"Who is buying juice?",
"{יוֹסִי|yosi|Yossi} {קוֹנֶה|kone|buy, buys (a man)} {מִיץ|mits|juice} {וּמַיִם|umayim|and water}.",
"Yossi is buying juice and water."
],
[
"{אַתֶּם|atem|you (to men, or a group)} {רוֹאִים|ro'im|see (men, or a group)} {סֶרֶט|seret|a movie} {הַיּוֹם|hayom|today}?",
"Are you (all) watching a movie today?",
"{לֹא|lo|no, not}, {אֲנַחְנוּ|anachnu|we} {רוֹאִים|ro'im|see (men, or a group)} {סֶרֶט|seret|a movie} {מָחָר|machar|tomorrow}.",
"No, we're watching a movie tomorrow."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {רוֹצֶה|rotse|want, wants (a man)} {לַעֲשׂוֹת|la'asot|to do} {מָחָר|machar|tomorrow}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {רוֹצָה|rotsa|want, wants (a woman)} {לַעֲשׂוֹת|la'asot|to do} {מָחָר|machar|tomorrow}?",
"What do you want to do tomorrow?",
"{מָחָר|machar|tomorrow} {אֲנִי|ani|I} {רוֹצֶה|rotse|want, wants (a man)} {לָרוּץ|laruts|to run}. // {מָחָר|machar|tomorrow} {אֲנִי|ani|I} {רוֹצָה|rotsa|want, wants (a woman)} {לָרוּץ|laruts|to run}.",
"Tomorrow I want to run."
]
],
"s": [
[
"What are you doing now?",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, does (a man)} {עַכְשָׁיו|achshav|now}?"
],
[
"What do you drink in the morning?",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {שׁוֹתֶה|shote|drink, drinks (a man)} {בַּבֹּקֶר|baboker|in the morning}?"
],
[
"Do you want to see a movie?",
"{אַתָּה|ata|you (to a man)} {רוֹצֶה|rotse|want, wants (a man)} {לִרְאוֹת|lir'ot|to see} {סֶרֶט|seret|a movie}?"
],
[
"What are they buying?",
"{מָה|ma|what} {הֵם|hem|they (men, or a group)} {קוֹנִים|konim|buy (men, or a group)}?"
]
],
"x": [
[
"I drink coffee every day.",
"{אֲנִי|ani|I} {שׁוֹתֶה|shote|drink, drinks (a man)} {קָפֶה|kafe|coffee} {כָּל|kol|every · כָּל יוֹם = every day} {יוֹם|yom|day}. // {אֲנִי|ani|I} {שׁוֹתָה|shota|drink, drinks (a woman)} {קָפֶה|kafe|coffee} {כָּל|kol|every · כָּל יוֹם = every day} {יוֹם|yom|day}."
],
[
"We're watching a movie in the evening.",
"{אֲנַחְנוּ|anachnu|we} {רוֹאִים|ro'im|see (men, or a group)} {סֶרֶט|seret|a movie} {בָּעֶרֶב|ba'erev|in the evening}."
],
[
"She's buying bread.",
"{הִיא|hi|she} {קוֹנָה|kona|buy, buys (a woman)} {לֶחֶם|lechem|bread}."
],
[
"What do you want to do? (to women)",
"{מָה|ma|what} {אַתֶּן|aten|you (to women)} {רוֹצוֹת|rotsot|want (women)} {לַעֲשׂוֹת|la'asot|to do}?"
],
[
"They drink only water.",
"{הֵם|hem|they (men, or a group)} {שׁוֹתִים|shotim|drink (men, or a group)} {רַק|rak|only, just} {מַיִם|mayim|water}."
],
[
"Do you want to come? (to a woman)",
"{אַתְּ|at|you (to a woman)} {רוֹצָה|rotsa|want, wants (a woman)} {לָבוֹא|lavo|to come}?"
]
]
}
];
const BKPATHDEF = ["alef","sp1","sp2","sp3","sp4","sp5","sp6","sp7","sp8","sp9","cp","sp10","sp11","sp12","pron","ph-gr","gender","ze","ha","cp","st1",
 "yesh","pr-shel","pr-yesh","pr-ein","fam","qw","nm-n1","cp","st2",
 "vintro","vg0","inf","neg","et","pr-et","pr-l","ph-t1","cp","st3",
 "aj-adj1","vg2","conn","tp-pl","time","nm-n2","feel","oops","cp","st4",
 "vg1","pr-im","haya","was","kol","ph-ev","cp","st5",
 "cmp","smi","ord","date","shop","dir","nm-n3","slang","cp","st6",
 "vg3","pr-b","pr-m","aj-adj2","aj-adj3","tp-tm","imp","cp","st7",
 "vg4","pr-al","pr-el","root","aj-adj4","nm-n4","ph-go","cp","st8",
 "vg5","pr-etsel","pr-bish","pr-yad","aj-adj5","ph-fe","ph-cn","cp","st9",
 "vg6","ph-t2","ph-t3","ph-t4","ph-cl","ph-qu","ph-tm","ph-fa","ph-fd","cp","st10"];

/* ---- months and dates ---- */
BKC.date = { t: "Months and dates", he: "מה התאריך?", sub: "The months, the seasons, and how to say a date.",
 learn: [
  ["p", "Good news: the months sound almost like English."],
  ["tbl", "The months", `ינואר|yanuar|January
פברואר|februar|February
מרץ|merts|March
אפריל|april|April
מאי|mai|May
יוני|yuni|June
יולי|yuli|July
אוגוסט|ogust|August
ספטמבר|september|September
אוקטובר|oktober|October
נובמבר|november|November
דצמבר|detsember|December`],
  ["tbl", "The seasons", `קיץ|kayits|summer
חורף|choref|winter
אביב|aviv|spring
סתיו|stav|autumn`],
  ["p", "For a date, say the number, then {ב|be|in, of}, then the month."],
  ["ex", `עשרים *במאי|the twentieth of May
חמישה *ביוני|the fifth of June
הראשון *בינואר|the first of January`],
  ["tbl", "Useful questions", `מה התאריך היום?|ma hata'arich hayom?|What is the date today?
מתי יום ההולדת שלך?|matai yom hahuledet shelcha?|When is your birthday?
בקיץ|bakayits|in the summer
בחורף|bachoref|in the winter`]
 ],
 secs: [
  { t: "Which month? Which season?", lead: "Read the Hebrew and choose the English.", type: "pick", rows: `מרץ|March|May; April|
יולי|July|June; January|
אוגוסט|August|April; October|
דצמבר|December|September; November|
ינואר|January|June; July|
יוני|June|July; January|
חורף|winter|summer; spring|
קיץ|summer|winter; autumn|` },
  { t: "Choose the right word", lead: "Dates and seasons.", type: "mc", rows: `What is the date today?|מה ____ היום?|התאריך|השעה; השבוע|the date → התאריך
My birthday is in May.|יום ההולדת שלי ב____.|מאי|יום; חורף|
In the summer it is hot.|____ חם.|בקיץ|בחורף; בלילה|in the summer → בקיץ
In the winter it is cold.|____ קר.|בחורף|בקיץ; בבוקר|in the winter → בחורף
I am travelling in August.|אני נוסע ב____.|אוגוסט|אביב; ראשון|
the twentieth of May|____ במאי|עשרים|עשר; שתיים|twenty → עשרים
When is your birthday? (to a man)|____ יום ההולדת שלך?|מתי|איפה; כמה|when → מתי
the first of January|הראשון ב____|ינואר|יוני; יולי|` },
  { t: "Build the sentence", lead: "Tap the words in the right order. Some words are traps.", type: "build", rows: `What is the date today?|מה התאריך היום?|השעה; מתי
My birthday is in July.|יום ההולדת שלי ביולי|שלך; ביוני` }
 ],
 talk: `דנה|מתי יום ההולדת שלך?|When is your birthday?
יוסי|בעשרים במאי. ושלך?|On the twentieth of May. And yours?
דנה|שלי בחורף, בדצמבר.|Mine is in winter, in December.
יוסי|ומה התאריך היום?|And what is the date today?
דנה|היום הראשון בדצמבר!|Today is the first of December!
יוסי|אז יום ההולדת שלך בקרוב!|So your birthday is soon!` };

/* ---- conversations for the chapters that are built from the app's lists ---- */
Object.assign(BKTALK, {
"pr-shel": `דנה|של מי הספר הזה?|Whose book is this?
יוסי|הוא שלי.|It's mine.
דנה|והתיק?|And the bag?
יוסי|התיק לא שלי. אולי הוא שלה.|The bag isn't mine. Maybe it's hers.`,
"pr-yesh": `יוסי|יש לך זמן היום?|Do you have time today?
דנה|יש לי זמן אחרי העבודה.|I have time after work.
יוסי|מצוין. יש לי רעיון חדש.|Excellent. I have a new idea.
דנה|יופי, יש לי שאלות!|Great, I have questions!`,
"pr-ein": `דנה|יש לך מכונית?|Do you have a car?
יוסי|לא, אין לי מכונית.|No, I don't have a car.
דנה|אין בעיה. יש אוטובוס.|No problem. There is a bus.
יוסי|אבל אין לנו הרבה זמן!|But we don't have much time!`,
"pr-l": `יוסי|מה אמרת לה?|What did you tell her?
דנה|אמרתי לה שאני באה מחר.|I told her that I'm coming tomorrow.
יוסי|את יכולה לעזור לי?|Can you help me?
דנה|בטח. תן לי דקה.|Sure. Give me a minute.`,
"pr-im": `דנה|אתה בא איתי לים?|Are you coming with me to the sea?
יוסי|כן, אני בא איתך.|Yes, I'm coming with you.
דנה|גם דני בא איתנו?|Is Dani coming with us too?
יוסי|לא, דיברתי איתו. הוא עובד.|No, I spoke with him. He is working.`,
"pr-et": `יוסי|ראית את דני?|Did you see Dani?
דנה|כן, ראיתי אותו בבוקר.|Yes, I saw him in the morning.
יוסי|ואת רינה?|And Rina?
דנה|לא ראיתי אותה היום.|I haven't seen her today.`,
"pr-b": `דנה|אתה משתמש במחשב הזה?|Are you using this computer?
יוסי|כן, אני משתמש בו כל יום.|Yes, I use it every day.
דנה|ומה יש בתיק?|And what is in the bag?
יוסי|יש בו ספרים.|There are books in it.`,
"pr-m": `יוסי|קיבלת הודעה מרינה?|Did you get a message from Rina?
דנה|כן, קיבלתי ממנה הודעה בבוקר.|Yes, I got a message from her in the morning.
יוסי|מה היא רוצה ממך?|What does she want from you?
דנה|היא רוצה ממני את הספר.|She wants the book from me.`,
"pr-al": `דנה|על מה אתה חושב?|What are you thinking about?
יוסי|אני חושב על העבודה.|I'm thinking about work.
דנה|אל תחשוב עליה עכשיו.|Don't think about it now.
יוסי|טוב. הקפה עליי!|OK. The coffee is on me!`,
"pr-etsel": `יוסי|איפה המפתחות?|Where are the keys?
דנה|הם אצלי.|I have them.
יוסי|ואיפה את בערב?|And where are you in the evening?
דנה|אני אצל ההורים שלי. בוא אלינו!|I'm at my parents' place. Come to us!`,
"pr-bish": `דנה|זה בשבילך.|This is for you.
יוסי|בשבילי? תודה רבה!|For me? Thank you very much!
דנה|ויש לי משהו גם בשביל הילדים.|And I also have something for the children.
יוסי|הם ישמחו מאוד.|They will be very happy.`,
"pr-el": `יוסי|התקשרת אליו?|Did you call him?
דנה|כן, התקשרתי אליו אתמול.|Yes, I called him yesterday.
יוסי|והוא בא אלינו?|And is he coming to us?
דנה|כן, הוא בא אלינו בשבת.|Yes, he is coming to us on Saturday.`,
"pr-yad": `דנה|אפשר לשבת לידך?|May I sit next to you?
יוסי|בטח, שבי.|Sure, sit down.
דנה|מי יושב לידנו?|Who is sitting next to us?
יוסי|זה דני. הוא גר ליד הבית שלי.|That's Dani. He lives next to my house.`,
"aj-adj1": `יוסי|הדירה החדשה שלך גדולה?|Is your new apartment big?
דנה|לא, היא קטנה, אבל טובה.|No, it's small, but good.
יוסי|והשכנים?|And the neighbors?
דנה|יש לי שכנים טובים.|I have good neighbors.`,
"aj-adj2": `דנה|התחנה רחוקה?|Is the station far?
יוסי|לא, היא קרובה.|No, it's near.
דנה|והדרך ארוכה?|And is the way long?
יוסי|לא, הדרך קצרה.|No, the way is short.`,
"aj-adj3": `יוסי|את עייפה?|Are you tired?
דנה|קצת. הייתי עסוקה כל היום.|A bit. I was busy all day.
יוסי|אבל את שמחה?|But are you happy?
דנה|כן, אני שמחה מאוד.|Yes, I'm very happy.`,
"aj-adj4": `דנה|התה חם?|Is the tea hot?
יוסי|כן, הוא חם וטעים.|Yes, it's hot and tasty.
דנה|והחנות פתוחה?|And is the store open?
יוסי|לא, היא סגורה עכשיו.|No, it's closed now.`,
"aj-adj5": `יוסי|איזה צבע את אוהבת?|Which color do you like?
דנה|אני אוהבת כחול.|I like blue.
יוסי|והחולצה הלבנה?|And the white shirt?
דנה|היא יפה, אבל אני רוצה את האדומה.|It's nice, but I want the red one.`,
"tp-pl": `דנה|איפה המפתחות שלי?|Where are my keys?
יוסי|הם על השולחן.|They are on the table.
דנה|לא, הם לא שם.|No, they are not there.
יוסי|אז אולי הם בתוך התיק.|So maybe they are inside the bag.`,
"tp-tm": `יוסי|מתי את עובדת?|When do you work?
דנה|אני עובדת מתשע עד חמש.|I work from nine to five.
יוסי|ומה את עושה אחרי העבודה?|And what do you do after work?
דנה|אני הולכת הביתה.|I go home.`,
"nm-n1": `דנה|כמה ילדים יש לך?|How many children do you have?
יוסי|יש לי שלושה ילדים.|I have three children.
דנה|בני כמה הם?|How old are they?
יוסי|בני שלוש, חמש ועשר.|They are three, five and ten.`,
"nm-n2": `יוסי|בת כמה הבת שלך?|How old is your daughter?
דנה|היא בת שתים עשרה.|She is twelve.
יוסי|והבן?|And the son?
דנה|הוא בן חמש עשרה.|He is fifteen.`,
"nm-n3": `דנה|כמה זה עולה?|How much does it cost?
יוסי|חמישים שקל.|Fifty shekels.
דנה|וזה?|And this?
יוסי|מאה שקל.|A hundred shekels.`,
"nm-n4": `יוסי|בן כמה אבא שלך?|How old is your dad?
דנה|הוא בן שישים ושמונה.|He is sixty-eight.
יוסי|ואמא?|And mom?
דנה|היא בת שישים וחמש.|She is sixty-five.`,
qw: `דנה|מי זה?|Who is this?
יוסי|זה חבר שלי.|This is my friend.
דנה|מאיפה הוא?|Where is he from?
יוסי|הוא מירושלים.|He is from Jerusalem.
דנה|ולמה הוא פה?|And why is he here?
יוסי|הוא לומד פה.|He studies here.`,
imp: `יוסי|בואי, שבי!|Come, sit down!
דנה|תודה. תן לי בבקשה מים.|Thanks. Please give me water.
יוסי|בבקשה. קחי.|Here you are. Take it.
דנה|תודה רבה!|Thank you very much!`,
vg0: `דנה|איפה אתה גר?|Where do you live?
יוסי|אני גר בחיפה. ואת?|I live in Haifa. And you?
דנה|גרתי בירושלים, ועכשיו אני גרה בתל אביב.|I lived in Jerusalem, and now I live in Tel Aviv.
יוסי|מתי את באה לחיפה?|When are you coming to Haifa?
דנה|אני באה בשבת.|I'm coming on Saturday.`,
vg1: `יוסי|מה את רוצה לשתות?|What do you want to drink?
דנה|אני רוצה תה. ואתה?|I want tea. And you?
יוסי|אני שותה קפה.|I'm drinking coffee.
דנה|קנית לחם?|Did you buy bread?
יוסי|כן, קניתי בבוקר.|Yes, I bought some in the morning.`,
vg2: `דנה|מה אתה לומד?|What are you learning?
יוסי|אני לומד עברית.|I'm learning Hebrew.
דנה|אתה כותב בעברית?|Do you write in Hebrew?
יוסי|כן, אתמול כתבתי מכתב.|Yes, yesterday I wrote a letter.
דנה|יפה! ואיפה אתה עובד?|Nice! And where do you work?
יוסי|אני עובד בתל אביב.|I work in Tel Aviv.`,
vg3: `יוסי|את מדברת עברית?|Do you speak Hebrew?
דנה|כן, אני מדברת קצת.|Yes, I speak a little.
יוסי|טיילת בישראל?|Have you travelled in Israel?
דנה|כן, טיילתי בצפון.|Yes, I travelled in the north.`,
vg4: `דנה|מתי אתה מתחיל לעבוד?|When do you start working?
יוסי|אני מתחיל בשמונה.|I start at eight.
דנה|ואיך אתה מרגיש היום?|And how do you feel today?
יוסי|אני מרגיש טוב, תודה.|I feel good, thanks.`,
vg5: `יוסי|התקשרת לאמא?|Did you call mom?
דנה|כן, התקשרתי אליה בבוקר.|Yes, I called her in the morning.
יוסי|את משתמשת בטלפון החדש?|Are you using the new phone?
דנה|כן, אני משתמשת בו כל יום.|Yes, I use it every day.`,
vg6: `דנה|מתי נפגשים?|When are we meeting?
יוסי|נפגשים בשש, ליד בית הקפה.|We're meeting at six, next to the café.
דנה|אתה נשאר עד מאוחר?|Are you staying until late?
יוסי|לא, אני נשאר רק שעה.|No, I'm staying only an hour.`
});

/* ---- Let's talk: conversation starters in five levels ----
   ask: question (to a man // to a woman) | a possible answer (a man // a woman) | English of the question | English of the answer
   you: English | the Hebrew question the student asks the teacher */
const BKABN = {"1": "Silent. It only carries a vowel: {אֲנִי|ani|I}", "2": "At the start of a word: always <b>b</b>, {בָּא|ba|comes}. At the end of a word: always <b>v</b>, {גַּב|gav|back}. In the middle: with a dot inside (<span class=bkl>בּ</span>) it is b, without a dot (<span class=bkl>ב</span>) it is v.", "3": "Always <b>g</b>, as in “good”. With a small mark (<span class=bkl>ג׳</span>) it is <b>j</b>, in words from other languages.", "4": "Looks like <span class=bkl>ר</span>, but <span class=bkl>ד</span> has a sharp corner.", "5": "At the end of a word, <span class=bkl>ה</span> often marks the feminine: {בָּא|ba|comes (m.)} → {בָּאָה|ba'a|comes (f.)}<br>At the beginning of a word, <span class=bkl>הַ</span> means <b>the</b>: {גַּג|gag|a roof} → {הַגַּג|hagag|the roof}", "6": "Dot on top (<span class=bkl>וֹ</span>): <b>o</b>. Dot in the middle (<span class=bkl>וּ</span>): <b>u</b>.<br>At the beginning of a word it is <b>v</b>.<br>And <span class=bkl>וְ</span> at the front of a word means <b>and</b>: {וְהָאַבָּא|veha'aba|and the dad}", "7": "Looks like <span class=bkl>ו</span>, but <span class=bkl>ז</span> has a small head.", "8": "<b>ch</b>, as in “Bach”. The same sound as <span class=bkl>כ</span> without a dot. It is not the English h.", "9": "The same sound as <span class=bkl>ת</span>: <b>t</b>.", "10": "It is <b>y</b>, as in {הָיָה|haya|was}, and it also gives the vowel <b>i</b>, as in {הִיא|hi|she}", "11": "With a dot (<span class=bkl>כּ</span>) it is <b>k</b>, without a dot <b>ch</b>. At the start of a word: always k. At the end of a word it is written <span class=bkl>ך</span>, and it is ch: {כָּךְ|kach|so}", "12": "The tallest letter. It rises above the line.", "13": "At the end of a word it is written <span class=bkl>ם</span>: {יוֹם|yom|day}", "14": "At the end of a word it is written <span class=bkl>ן</span>: {כֵּן|ken|yes}", "15": "The same sound as <span class=bkl>שׂ</span> (shin with the dot on the left): <b>s</b>.", "16": "Silent, like <span class=bkl>א</span>. It only carries a vowel: {עִם|im|with}", "17": "Like <span class=bkl>ב</span>: at the start of a word <b>p</b>, at the end <b>f</b> (written <span class=bkl>ף</span>). In the middle: with a dot p, without a dot f.", "18": "At the end of a word it is written <span class=bkl>ץ</span>: {עֵץ|ets|a tree}", "19": "The same sound as <span class=bkl>כּ</span> (kaf with a dot): <b>k</b>.", "20": "Looks like <span class=bkl>ד</span>, but round at the corner. Israelis say it in the throat, like the French r.", "21": "Dot on the right (<span class=bkl>שׁ</span>): <b>sh</b>. Dot on the left (<span class=bkl>שׂ</span>): <b>s</b>, the same sound as <span class=bkl>ס</span>.", "22": "The same sound as <span class=bkl>ט</span>: <b>t</b>."};
const BKABR = {
"4": [
[
"{אֲנִי|ani|I} {בָּא|ba|comes, is coming (m.)}.",
"I'm coming. (a man says)"
],
[
"{אַבָּא|aba|dad} {בָּא|ba|comes, is coming (m.)}.",
"Dad is coming."
],
[
"{אַבָּא|aba|dad} {בָּא|ba|comes, is coming (m.)}?",
"Is dad coming?"
],
[
"{אֲנִי|ani|I} {אַבָּא|aba|dad}.",
"I'm a dad."
]
],
"6": [
[
"{אֲנִי|ani|I} {בָּאָה|ba'a|comes, is coming (f.)}.",
"I'm coming. (a woman says)"
],
[
"{הָאַבָּא|ha'aba|the dad} {בָּא|ba|comes, is coming (m.)}.",
"The dad is coming."
],
[
"{הַדּוֹדָה|hadoda|the aunt} {בָּאָה|ba'a|comes, is coming (f.)}.",
"The aunt is coming."
],
[
"{הוּא|hu|he} {דּוֹד|dod|an uncle}.",
"He is an uncle."
],
[
"{הַדּוֹד|hadod|the uncle} {וְהָאַבָּא|veha'aba|and the dad}",
"The uncle and the dad"
],
[
"{הָאַבָּא|ha'aba|the dad} {וְהַדּוֹדָה|vehadoda|and the aunt}",
"The dad and the aunt"
],
[
"{אַבָּא|aba|dad} {אוֹ|o|or} {הַדּוֹד|hadod|the uncle}?",
"Dad or the uncle?"
],
[
"{הַדּוֹד|hadod|the uncle} {בָּא|ba|comes, is coming (m.)}?",
"Is the uncle coming?"
]
],
"9": [
[
"{זֶה|ze|this, it} {טוֹב|tov|good (m.)}.",
"This is good."
],
[
"{זֶה|ze|this, it} {הָאָח|ha'ach|the brother}.",
"This is the brother."
],
[
"{הוּא|hu|he} {אָח|ach|a brother} {טוֹב|tov|good (m.)}.",
"He is a good brother."
],
[
"{הַדּוֹדָה|hadoda|the aunt} {טוֹבָה|tova|good, kind (f.)}.",
"The aunt is kind."
],
[
"{חַג|chag|a holiday} {טוֹב|tov|good (m.)}!",
"Happy holiday!"
],
[
"{הָאָח|ha'ach|the brother} {בָּא|ba|comes, is coming (m.)}? {בֶּטַח|betach|sure!}!",
"Is the brother coming? Sure!"
],
[
"{אָז|az|so, then} {הוּא|hu|he} {בָּא|ba|comes, is coming (m.)}.",
"So he's coming."
]
],
"12": [
[
"{הִיא|hi|she} {בָּאָה|ba'a|comes, is coming (f.)}.",
"She is coming."
],
[
"{זֶה|ze|this, it} {לְךָ|lecha|for you (m.)}.",
"This is for you. (to a man)"
],
[
"{זֶה|ze|this, it} {לָךְ|lach|for you (f.)}.",
"This is for you. (to a woman)"
],
[
"{אֵיזֶה|eize|what a…} {חִיּוּךְ|chiyuch|smile}!",
"What a smile!"
],
[
"{הוּא|hu|he} {בָּא|ba|comes, is coming (m.)}, {כִּי|ki|because} {זֶה|ze|this, it} {חַג|chag|a holiday}.",
"He's coming, because it's a holiday."
],
[
"{זֶה|ze|this, it} {טוֹב|tov|good (m.)} {לִי|li|for me}.",
"That works for me."
],
[
"{הָיָה|haya|it was} {טוֹב|tov|good (m.)}.",
"It was good."
],
[
"{אֲבָל|aval|but} {הִיא|hi|she} {לֹא|lo|not, no} {בָּאָה|ba'a|comes, is coming (f.)}.",
"But she isn't coming."
]
],
"16": [
[
"{מָה|ma|what} {זֶה|ze|this, it}?",
"What is this?"
],
[
"{אִמָּא|ima|mom} {בָּאָה|ba'a|comes, is coming (f.)}.",
"Mom is coming."
],
[
"{הַיּוֹם|hayom|today} {חַם|cham|hot, warm}.",
"It's hot today."
],
[
"{הוּא|hu|he} {מֵבִין|mevin|understands (m.)}? {כֵּן|ken|yes}!",
"Does he understand? Yes!"
],
[
"{הִיא|hi|she} {לֹא|lo|not, no} {מְבִינָה|mevina|understands (f.)}.",
"She doesn't understand."
],
[
"{יוֹם|yom|a day} {טוֹב|tov|good (m.)}!",
"Have a good day!"
],
[
"{אִמָּא|ima|mom} {טָסָה|tasa|flies, is flying (f.)}.",
"Mom is flying."
],
[
"{הוּא|hu|he} {טַיָּס|tayas|a pilot}.",
"He is a pilot."
],
[
"{אֲנִי|ani|I} {עִם|im|with} {אִמָּא|ima|mom}.",
"I'm with mom."
],
[
"{זֶה|ze|this, it} {טָעִים|ta'im|tasty}!",
"This is tasty!"
],
[
"{כּוֹס|kos|a glass (of)} {מַיִם|mayim|water}",
"A glass of water"
],
[
"{הַחַסָּה|hachasa|the lettuce} {טְעִימָה|te'ima|tasty (f.)}.",
"The lettuce is tasty."
]
],
"19": [
[
"{אִמָּא|ima|mom} {פֹּה|po|here}.",
"Mom is here."
],
[
"{אֵיזֶה|eize|what a…} {עֵץ|ets|tree} {יָפֶה|yafe|beautiful (m.)}!",
"What a beautiful tree!"
],
[
"{הוּא|hu|he} {יוֹצֵא|yotse|goes out (m.)}.",
"He is going out."
],
[
"{זֶה|ze|this, it} {מְצוּיָּן|metsuyan|excellent}!",
"That's excellent!"
],
[
"{הוּא|hu|he} {לֹא|lo|not, no} {מְפַחֵד|mefached|is afraid (m.)}.",
"He isn't afraid."
],
[
"{הַצֶּמַח|hatsemach|the plant} {יָפֶה|yafe|beautiful (m.)}.",
"The plant is beautiful."
],
[
"{זֶה|ze|this, it} {קַל|kal|easy}.",
"It's easy."
],
[
"{הִיא|hi|she} {קָמָה|kama|gets up (f.)}.",
"She is getting up."
]
],
"22": [
[
"{שָׁלוֹם|shalom|hi, hello}, {אִמָּא|ima|mom}!",
"Hi, mom!"
],
[
"{יֵשׁ|yesh|is there} {שְׁאֵלָה|she'ela|a question}?",
"Is there a question?"
],
[
"{אֲנִי|ani|I} {רוֹצֶה|rotse|want (m.)} {מַיִם|mayim|water}.",
"I want water. (a man says)"
],
[
"{הוּא|hu|he} {קוֹרֵא|kore|reads, is reading (m.)}.",
"He is reading."
],
[
"{בַּקַּיִץ|bakayits|in the summer} {חַם|cham|hot, warm}.",
"In the summer it's hot."
],
[
"{תּוֹדָה|toda|thank you}, {אַבָּא|aba|dad}!",
"Thank you, dad!"
],
[
"{אַתָּה|ata|you (to a man)} {בַּבַּיִת|babayit|at home}?",
"Are you at home? (to a man)"
],
[
"{אַתְּ|at|you (to a woman)} {רוֹצָה|rotsa|wants (f.)} {מַיִם|mayim|water}?",
"Do you want water? (to a woman)"
],
[
"{הַבַּיִת|habayit|the house} {יָפֶה|yafe|beautiful (m.)}.",
"The house is beautiful."
],
[
"{שָׁלוֹם|shalom|hi, hello}, {מָה|ma|what} {שְׁלוֹמְךָ|shlomcha|your well-being · מָה שְׁלוֹמְךָ = how are you? (to a man)}?",
"Hello, how are you? (to a man)"
]
]
};
const BKLT1 = {
"t": "Level 1 · First words",
"sub": "Who, what, where: one new word at a time.",
"q": [
[
"{מִי|mi|who} {אַתָּה|ata|you (to a man)}?",
"Who are you? (to a man)",
"{אֲנִי|ani|I} {דָּוִד|david|David}.",
"I'm David."
],
[
"{מִי|mi|who} {אַתְּ|at|you (to a woman)}?",
"Who are you? (to a woman)",
"{אֲנִי|ani|I} {דָּנָה|dana|Dana}.",
"I'm Dana."
],
[
"{מִי|mi|who} {הוּא|hu|he}?",
"Who is he?",
"{הוּא|hu|he} {דָּוִד|david|David}.",
"He's David."
],
[
"{מִי|mi|who} {הִיא|hi|she}?",
"Who is she?",
"{הִיא|hi|she} {מִיכַל|michal|Michal}.",
"She's Michal."
],
[
"{אַתָּה|ata|you (to a man)} {דָּוִד|david|David}?",
"Are you David?",
"{כֵּן|ken|yes}, {אֲנִי|ani|I} {דָּוִד|david|David}.",
"Yes, I'm David."
],
[
"{אַתְּ|at|you (to a woman)} {דָּנָה|dana|Dana}?",
"Are you Dana?",
"{לֹא|lo|not, no}, {אֲנִי|ani|I} {מִיכַל|michal|Michal}.",
"No, I'm Michal."
],
[
"{אַתְּ|at|you (to a woman)} {מוֹרָה|mora|a teacher (f.)}?",
"Are you a teacher? (to a woman)",
"{לֹא|lo|not, no}, {אֲנִי|ani|I} {תַּלְמִידָה|talmida|a student (f.)}.",
"No, I'm a student."
],
[
"{אַתָּה|ata|you (to a man)} {מוֹרֶה|more|a teacher (m.)}?",
"Are you a teacher? (to a man)",
"{כֵּן|ken|yes}, {אֲנִי|ani|I} {מוֹרֶה|more|a teacher (m.)}.",
"Yes, I'm a teacher."
],
[
"{מָה|ma|what} {זֶה|ze|this, it}?",
"What is this?",
"{זֶה|ze|this, it} {סֵפֶר|sefer|a book}.",
"It's a book."
],
[
"{אַתָּה|ata|you (to a man)} {גָּר|gar|live, lives (m.)} {פֹּה|po|here}?",
"Do you live here? (to a man)",
"{כֵּן|ken|yes}, {אֲנִי|ani|I} {גָּר|gar|live, lives (m.)} {פֹּה|po|here}.",
"Yes, I live here."
],
[
"{אַתְּ|at|you (to a woman)} {גָּרָה|gara|live, lives (f.)} {פֹּה|po|here}?",
"Do you live here? (to a woman)",
"{לֹא|lo|not, no}, {אֲנִי|ani|I} {לֹא|lo|not, no} {גָּרָה|gara|live, lives (f.)} {פֹּה|po|here}.",
"No, I don't live here."
],
[
"{אֵיפֹה|eifo|where} {אַתָּה|ata|you (to a man)} {גָּר|gar|live, lives (m.)}?",
"Where do you live? (to a man)",
"{אֲנִי|ani|I} {גָּר|gar|live, lives (m.)} {בְּלוֹנְדוֹן|belondon|in London}.",
"I live in London."
],
[
"{אֵיפֹה|eifo|where} {אַתְּ|at|you (to a woman)} {גָּרָה|gara|live, lives (f.)}?",
"Where do you live? (to a woman)",
"{אֲנִי|ani|I} {גָּרָה|gara|live, lives (f.)} {בְּחֵיפָה|bechefa|in Haifa}.",
"I live in Haifa."
],
[
"{אֵיפֹה|eifo|where} {הוּא|hu|he} {גָּר|gar|live, lives (m.)}?",
"Where does he live?",
"{הוּא|hu|he} {גָּר|gar|live, lives (m.)} {בְּיִשְׂרָאֵל|beyisra'el|in Israel}.",
"He lives in Israel."
],
[
"{מֵאֵיפֹה|me'eifo|where from} {אַתָּה|ata|you (to a man)}?",
"Where are you from? (to a man)",
"{אֲנִי|ani|I} {מֵאַנְגְלִיָּה|me'angliya|from England}.",
"I'm from England."
],
[
"{מֵאֵיפֹה|me'eifo|where from} {אַתְּ|at|you (to a woman)}?",
"Where are you from? (to a woman)",
"{אֲנִי|ani|I} {מֵאָמֶרִיקָה|me'amerika|from America}.",
"I'm from America."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {לוֹמֵד|lomed|learn, study (m.)}?",
"What are you learning? (to a man)",
"{אֲנִי|ani|I} {לוֹמֵד|lomed|learn, study (m.)} {עִבְרִית|ivrit|Hebrew}.",
"I'm learning Hebrew."
],
[
"{מָה|ma|what} {אַתְּ|at|you (to a woman)} {לוֹמֶדֶת|lomedet|learn, study (f.)}?",
"What are you learning? (to a woman)",
"{אֲנִי|ani|I} {לוֹמֶדֶת|lomedet|learn, study (f.)} {עִבְרִית|ivrit|Hebrew}.",
"I'm learning Hebrew."
],
[
"{אַתָּה|ata|you (to a man)} {מְדַבֵּר|medaber|speak (m.)} {עִבְרִית|ivrit|Hebrew}?",
"Do you speak Hebrew? (to a man)",
"{קְצָת|ktsat|a little}.",
"A little."
],
[
"{אַתְּ|at|you (to a woman)} {מְדַבֶּרֶת|medaberet|speak (f.)} {אַנְגְלִית|anglit|English}?",
"Do you speak English? (to a woman)",
"{כֵּן|ken|yes}, {אֲנִי|ani|I} {מְדַבֶּרֶת|medaberet|speak (f.)} {אַנְגְלִית|anglit|English}.",
"Yes, I speak English."
],
[
"{אֵיךְ|eich|how} {קוֹרְאִים|kor'im|(they) call · אֵיךְ קוֹרְאִים לְךָ = what's your name?} {לְךָ|lecha|you (m.)}?",
"What's your name? (to a man)",
"{קוֹרְאִים|kor'im|(they) call · אֵיךְ קוֹרְאִים לְךָ = what's your name?} {לִי|li|me} {דָּוִד|david|David}.",
"My name is David."
],
[
"{אֵיךְ|eich|how} {קוֹרְאִים|kor'im|(they) call · אֵיךְ קוֹרְאִים לְךָ = what's your name?} {לָךְ|lach|you (f.)}?",
"What's your name? (to a woman)",
"{קוֹרְאִים|kor'im|(they) call · אֵיךְ קוֹרְאִים לְךָ = what's your name?} {לִי|li|me} {דָּנָה|dana|Dana}.",
"My name is Dana."
],
[
"{מָה|ma|what} {שְׁלוֹמְךָ|shlomcha|your well-being · מָה שְׁלוֹמְךָ = how are you? (to a man)}?",
"How are you? (to a man)",
"{טוֹב|tov|good (m.)}, {תּוֹדָה|toda|thank you}.",
"Good, thanks."
],
[
"{מָה|ma|what} {שְׁלוֹמֵךְ|shlomech|your well-being · מָה שְׁלוֹמֵךְ = how are you? (to a woman)}?",
"How are you? (to a woman)",
"{בְּסֵדֶר|beseder|fine, OK}, {תּוֹדָה|toda|thank you}. {וְאַתָּה|ve'ata|and you (m.)}?",
"Fine, thanks. And you?"
],
[
"{וְאַתְּ|ve'at|and you (f.)}?",
"And you? (to a woman)",
"{גַּם|gam|also, too} {אֲנִי|ani|I} {בְּסֵדֶר|beseder|fine, OK}.",
"I'm fine too."
],
[
"{מָה|ma|what} {נִשְׁמָע|nishma|heard · מָה נִשְׁמָע = what's up?}?",
"What's up?",
"{הַכֹּל|hakol|everything} {טוֹב|tov|good (m.)}.",
"All good."
],
[
"{הַכֹּל|hakol|everything} {בְּסֵדֶר|beseder|fine, OK}?",
"Is everything OK?",
"{כֵּן|ken|yes}, {הַכֹּל|hakol|everything} {בְּסֵדֶר|beseder|fine, OK}.",
"Yes, everything is OK."
]
],
"s": [
[
"Who are you?",
"{מִי|mi|who} {אַתָּה|ata|you (to a man)}?"
],
[
"Are you a teacher?",
"{אַתָּה|ata|you (to a man)} {מוֹרֶה|more|a teacher (m.)}?"
],
[
"Where do you live?",
"{אֵיפֹה|eifo|where} {אַתָּה|ata|you (to a man)} {גָּר|gar|live, lives (m.)}?"
],
[
"Where are you from?",
"{מֵאֵיפֹה|me'eifo|where from} {אַתָּה|ata|you (to a man)}?"
],
[
"What's your name?",
"{אֵיךְ|eich|how} {קוֹרְאִים|kor'im|(they) call · אֵיךְ קוֹרְאִים לְךָ = what's your name?} {לְךָ|lecha|you (m.)}?"
],
[
"Do you speak English?",
"{אַתָּה|ata|you (to a man)} {מְדַבֵּר|medaber|speak (m.)} {אַנְגְלִית|anglit|English}?"
],
[
"How are you?",
"{מָה|ma|what} {שְׁלוֹמְךָ|shlomcha|your well-being · מָה שְׁלוֹמְךָ = how are you? (to a man)}?"
],
[
"And you?",
"{וְאַתָּה|ve'ata|and you (m.)}?"
],
[
"What's up?",
"{מָה|ma|what} {נִשְׁמָע|nishma|heard · מָה נִשְׁמָע = what's up?}?"
],
[
"Is everything OK?",
"{הַכֹּל|hakol|everything} {בְּסֵדֶר|beseder|fine, OK}?"
]
]
};
const BKLTX = [
{
"t": "Level 2 · Everyday life",
"sub": "Work, family, what you like, the weather.",
"q": [
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, are doing (m.)} {הַיּוֹם|hayom|today}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {עוֹשָׂה|osa|do, are doing (f.)} {הַיּוֹם|hayom|today}?",
"What are you doing today?",
"{הַיּוֹם|hayom|today} {אֲנִי|ani|I} {עוֹבֵד|oved|work, am working (m.)}. // {הַיּוֹם|hayom|today} {אֲנִי|ani|I} {עוֹבֶדֶת|ovedet|work, am working (f.)}.",
"Today I'm working."
],
[
"{אֵיפֹה|eifo|where} {אַתָּה|ata|you (to a man)} {עוֹבֵד|oved|work, am working (m.)}? // {אֵיפֹה|eifo|where} {אַתְּ|at|you (to a woman)} {עוֹבֶדֶת|ovedet|work, am working (f.)}?",
"Where do you work?",
"{אֲנִי|ani|I} {עוֹבֵד|oved|work, am working (m.)} {בֶּ|be|in, at}… // {אֲנִי|ani|I} {עוֹבֶדֶת|ovedet|work, am working (f.)} {בֶּ|be|in, at}…",
"I work at…"
],
[
"{יֵשׁ|yesh|there is} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {מִשְׁפָּחָה|mishpacha|a family} {גְּדוֹלָה|gdola|big}?",
"Do you have a big family?",
"{יֵשׁ|yesh|there is} {לִי|li|to me · יֵשׁ לִי = I have} {אָח|ach|a brother} {וְאָחוֹת|ve'achot|and a sister}.",
"I have a brother and a sister."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {אוֹהֵב|ohev|love, like (m.)} {לַעֲשׂוֹת|la'asot|to do}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {אוֹהֶבֶת|ohevet|love, like (f.)} {לַעֲשׂוֹת|la'asot|to do}?",
"What do you like to do?",
"{אֲנִי|ani|I} {אוֹהֵב|ohev|love, like (m.)} {לְטַיֵּיל|letayel|to travel, to go out and about} {וְלִקְרוֹא|velikro|and to read}. // {אֲנִי|ani|I} {אוֹהֶבֶת|ohevet|love, like (f.)} {לְטַיֵּיל|letayel|to travel, to go out and about} {וְלִקְרוֹא|velikro|and to read}.",
"I like to travel and to read."
],
[
"{לָמָּה|lama|why} {אַתָּה|ata|you (to a man)} {לוֹמֵד|lomed|learn, study (m.)} {עִבְרִית|ivrit|Hebrew}? // {לָמָּה|lama|why} {אַתְּ|at|you (to a woman)} {לוֹמֶדֶת|lomedet|learn, study (f.)} {עִבְרִית|ivrit|Hebrew}?",
"Why are you learning Hebrew?",
"{כִּי|ki|because} {אֲנִי|ani|I} {רוֹצֶה|rotse|want (m.)} {לְדַבֵּר|ledaber|to speak, to talk} {עִם|im|with} {הַמִּשְׁפָּחָה|hamishpacha|the family}.",
"Because I want to talk with the family."
],
[
"{מָה|ma|what} {הַשָּׁעָה|hasha'a|the time · מָה הַשָּׁעָה = what time is it} {אֶצְלְךָ|etslecha|where you are (to a man)} {עַכְשָׁיו|achshav|now}?",
"What time is it where you are?",
"{עַכְשָׁיו|achshav|now} {שְׁמוֹנֶה|shmone|eight} {בָּעֶרֶב|ba'erev|in the evening}.",
"It's eight in the evening now."
],
[
"{אֵיךְ|eich|how} {מֶזֶג|mezeg|mezeg · מֶזֶג הָאֲוִיר = the weather} {הָאֲוִיר|ha'avir|the air · מֶזֶג הָאֲוִיר = the weather} {אֶצְלְךָ|etslecha|where you are (to a man)}?",
"How is the weather where you are?",
"{קַר|kar|cold} {הַיּוֹם|hayom|today}, {וְיוֹרֵד|veyored|and comes down · יוֹרֵד גֶּשֶׁם = it's raining} {גֶּשֶׁם|geshem|rain}.",
"It's cold today, and it's raining."
],
[
"{אַתָּה|ata|you (to a man)} {שׁוֹתֶה|shote|drink (m.)} {קָפֶה|kafe|coffee} {בַּבּוֹקֶר|baboker|in the morning}? // {אַתְּ|at|you (to a woman)} {שׁוֹתָה|shota|drink (f.)} {קָפֶה|kafe|coffee} {בַּבּוֹקֶר|baboker|in the morning}?",
"Do you drink coffee in the morning?",
"{כֵּן|ken|yes}, {כָּל|kol|every} {בּוֹקֶר|boker|morning}.",
"Yes, every morning."
]
],
"s": [
[
"What are you doing today?",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, are doing (m.)} {הַיּוֹם|hayom|today}?"
],
[
"Where do you work?",
"{אֵיפֹה|eifo|where} {אַתָּה|ata|you (to a man)} {עוֹבֵד|oved|work, am working (m.)}?"
],
[
"Do you have brothers and sisters?",
"{יֵשׁ|yesh|there is} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {אַחִים|achim|brothers and sisters}?"
],
[
"What do you like to do?",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {אוֹהֵב|ohev|love, like (m.)} {לַעֲשׂוֹת|la'asot|to do}?"
],
[
"What time is it where you are?",
"{מָה|ma|what} {הַשָּׁעָה|hasha'a|the time · מָה הַשָּׁעָה = what time is it} {אֶצְלְךָ|etslecha|where you are (to a man)}?"
],
[
"How is the weather?",
"{אֵיךְ|eich|how} {מֶזֶג|mezeg|mezeg · מֶזֶג הָאֲוִיר = the weather} {הָאֲוִיר|ha'avir|the air · מֶזֶג הָאֲוִיר = the weather}?"
]
]
},
{
"t": "Level 3 · Yesterday and the weekend",
"sub": "Talking about what happened.",
"q": [
[
"{מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {אֶתְמוֹל|etmol|yesterday}?",
"What did you do yesterday?",
"{עָבַדְתִּי|avadeti|I worked}, {וּבָעֶרֶב|uva'erev|and in the evening} {נַחְתִּי|nachti|I rested} {בַּבַּיִת|babayit|at home}.",
"I worked, and in the evening I rested at home."
],
[
"{אֵיךְ|eich|how} {הָיָה|haya|was} {סוֹף|sof|end · סוֹף הַשָּׁבוּעַ = the weekend} {הַשָּׁבוּעַ|hashavua|the week, this week}?",
"How was the weekend?",
"{הָיָה|haya|was} {מְצוּיָּן|metsuyan|excellent}. {הָיִינוּ|hayinu|we were} {אֵצֶל|etsel|at (someone's place)} {חֲבֵרִים|chaverim|friends}.",
"It was excellent. We were at friends' place."
],
[
"{מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {בְּסוֹף|besof|at the end of · בְּסוֹף הַשָּׁבוּעַ = on the weekend} {הַשָּׁבוּעַ|hashavua|the week, this week}?",
"What did you do on the weekend?",
"{טִייַּלְתִּי|tiyalti|I went out and about} {קְצָת|ktsat|a little} {וְנַחְתִּי|venachti|and I rested}.",
"I walked around a bit and rested."
],
[
"{יָשַׁנְתָּ|yashanta|you slept (to a man)} {טוֹב|tov|good, well}?",
"Did you sleep well?",
"{כֵּן|ken|yes}, {יָשַׁנְתִּי|yashanti|I slept} {מְצוּיָּן|metsuyan|excellent}.",
"Yes, I slept very well."
],
[
"{מָה|ma|what} {אָכַלְתָּ|achalta|you ate (to a man)} {הַיּוֹם|hayom|today}?",
"What did you eat today?",
"{אָכַלְתִּי|achalti|I ate} {סָלָט|salat|a salad} {וְאוֹרֶז|ve'orez|and rice}.",
"I ate a salad and rice."
],
[
"{אֵיךְ|eich|how} {הָיָה|haya|was} {הַיּוֹם|hayom|the day} {שֶׁלְּךָ|shelcha|your (to a man)}?",
"How was your day?",
"{הָיָה|haya|was} {יוֹם|yom|a day} {אָרוֹךְ|aroch|long}, {אֲבָל|aval|but} {טוֹב|tov|good, well}.",
"It was a long day, but a good one."
],
[
"{הָיִיתָ|hayita|you were (to a man)} {פַּעַם|pa'am|ever, once} {בְּיִשְׂרָאֵל|beyisra'el|in Israel}?",
"Have you ever been to Israel?",
"{כֵּן|ken|yes}, {הָיִיתִי|hayiti|I was} {שָׁם|sham|there} {לִפְנֵי|lifnei|ago, before} {שְׁנָתַיִים|shnatayim|two years}.",
"Yes, I was there two years ago."
],
[
"{מָה|ma|what} {לָמַדְתָּ|lamadeta|you learned (to a man)} {הַשָּׁבוּעַ|hashavua|the week, this week}?",
"What did you learn this week?",
"{לָמַדְתִּי|lamadeti|I learned} {הַרְבֵּה|harbe|much, a lot} {מִילִים|milim|words} {חֲדָשׁוֹת|chadashot|new (f. pl.)}.",
"I learned a lot of new words."
]
],
"s": [
[
"What did you do yesterday?",
"{מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {אֶתְמוֹל|etmol|yesterday}?"
],
[
"How was the weekend?",
"{אֵיךְ|eich|how} {הָיָה|haya|was} {סוֹף|sof|end · סוֹף הַשָּׁבוּעַ = the weekend} {הַשָּׁבוּעַ|hashavua|the week, this week}?"
],
[
"Did you sleep well?",
"{יָשַׁנְתָּ|yashanta|you slept (to a man)} {טוֹב|tov|good, well}?"
],
[
"How was your day?",
"{אֵיךְ|eich|how} {הָיָה|haya|was} {הַיּוֹם|hayom|the day} {שֶׁלְּךָ|shelcha|your (to a man)}?"
],
[
"Where were you last week?",
"{אֵיפֹה|eifo|where} {הָיִיתָ|hayita|you were (to a man)} {בַּשָּׁבוּעַ|bashavua|in the week} {שֶׁעָבַר|she'avar|that passed · בַּשָּׁבוּעַ שֶׁעָבַר = last week}?"
],
[
"What did you eat today?",
"{מָה|ma|what} {אָכַלְתָּ|achalta|you ate (to a man)} {הַיּוֹם|hayom|today}?"
]
]
},
{
"t": "Level 4 · Plans and opinions",
"sub": "Tomorrow, the weekend, what you think.",
"q": [
[
"{מָה|ma|what} {הַתּוֹכְנִיּוֹת|hatochniyot|the plans} {שֶׁלְּךָ|shelcha|your (to a man)} {לְסוֹף|lesof|for the end of} {הַשָּׁבוּעַ|hashavua|the week, this week}?",
"What are your plans for the weekend?",
"{אֲנִי|ani|I} {חוֹשֵׁב|choshev|think (m.)} {שֶׁנֵּצֵא|shenetse|that we'll go out} {לְטַיֵּיל|letayel|to travel, to go out and about}. // {אֲנִי|ani|I} {חוֹשֶׁבֶת|choshevet|think (f.)} {שֶׁנֵּצֵא|shenetse|that we'll go out} {לְטַיֵּיל|letayel|to travel, to go out and about}.",
"I think we'll go out for a trip."
],
[
"{מָה|ma|what} {תַּעֲשֶׂה|ta'ase|will you do (to a man)} {מָחָר|machar|tomorrow}? // {מָה|ma|what} {תַּעֲשִׂי|ta'asi|will you do (to a woman)} {מָחָר|machar|tomorrow}?",
"What will you do tomorrow?",
"{מָחָר|machar|tomorrow} {אֲנִי|ani|I} {אֶעֱבוֹד|e'evod|I'll work}, {וּבָעֶרֶב|uva'erev|and in the evening} {אֶפְגּוֹשׁ|efgosh|I'll meet} {חֲבֵרִים|chaverim|friends}.",
"Tomorrow I'll work, and in the evening I'll meet friends."
],
[
"{לְאָן|le'an|where to} {אַתָּה|ata|you (to a man)} {רוֹצֶה|rotse|want (m.)} {לִנְסוֹעַ|linsoa|to travel, to go (by vehicle)}? // {לְאָן|le'an|where to} {אַתְּ|at|you (to a woman)} {רוֹצָה|rotsa|want (f.)} {לִנְסוֹעַ|linsoa|to travel, to go (by vehicle)}?",
"Where do you want to travel?",
"{אֲנִי|ani|I} {רוֹצֶה|rotse|want (m.)} {לִנְסוֹעַ|linsoa|to travel, to go (by vehicle)} {לְיַפָּן|leyapan|to Japan}.",
"I want to travel to Japan."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {חוֹשֵׁב|choshev|think (m.)} {עַל|al|about} {הַשִּׁיעוּרִים|hashi'urim|the lessons}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {חוֹשֶׁבֶת|choshevet|think (f.)} {עַל|al|about} {הַשִּׁיעוּרִים|hashi'urim|the lessons}?",
"What do you think about the lessons?",
"{אֲנִי|ani|I} {חוֹשֵׁב|choshev|think (m.)} {שֶׁהֵם|shehem|that they} {עוֹזְרִים|ozrim|help (pl.)} {לִי|li|to me · יֵשׁ לִי = I have} {מְאוֹד|me'od|a lot, very}. // {אֲנִי|ani|I} {חוֹשֶׁבֶת|choshevet|think (f.)} {שֶׁהֵם|shehem|that they} {עוֹזְרִים|ozrim|help (pl.)} {לִי|li|to me · יֵשׁ לִי = I have} {מְאוֹד|me'od|a lot, very}.",
"I think they help me a lot."
],
[
"{מָתַי|matai|when} {אַתָּה|ata|you (to a man)} {מַגִּיעַ|magia|come, arrive (m.)} {לְיִשְׂרָאֵל|leyisra'el|to Israel}? // {מָתַי|matai|when} {אַתְּ|at|you (to a woman)} {מַגִּיעָה|magi'a|come, arrive (f.)} {לְיִשְׂרָאֵל|leyisra'el|to Israel}?",
"When are you coming to Israel?",
"{אֲנִי|ani|I} {מְקַוֶּה|mekave|hope (m.)} {לְהַגִּיעַ|lehagia|to come, to arrive} {בַּקַּיִץ|bakayits|in the summer}.",
"I hope to come in the summer."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {מַעֲדִיף|ma'adif|prefer (m.)}, {יָם|yam|the sea} {אוֹ|o|or} {הָרִים|harim|mountains}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {מַעֲדִיפָה|ma'adifa|prefer (f.)}, {יָם|yam|the sea} {אוֹ|o|or} {הָרִים|harim|mountains}?",
"What do you prefer, sea or mountains?",
"{אֲנִי|ani|I} {מַעֲדִיף|ma'adif|prefer (m.)} {אֶת|et|(marks the object, not translated)} {הַיָּם|hayam|the sea}. // {אֲנִי|ani|I} {מַעֲדִיפָה|ma'adifa|prefer (f.)} {אֶת|et|(marks the object, not translated)} {הַיָּם|hayam|the sea}.",
"I prefer the sea."
],
[
"{מָה|ma|what} {קָשֶׁה|kashe|hard} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {בְּעִבְרִית|be'ivrit|in Hebrew}?",
"What is hard for you in Hebrew?",
"{קָשֶׁה|kashe|hard} {לִי|li|to me · יֵשׁ לִי = I have} {לִזְכּוֹר|lizkor|to remember} {אֶת|et|(marks the object, not translated)} {הַפְּעָלִים|hape'alim|the verbs}.",
"It's hard for me to remember the verbs."
],
[
"{יֵשׁ|yesh|there is} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {תּוֹכְנִיּוֹת|tochniyot|plans} {לְהַיּוֹם|lehayom|for today}?",
"Do you have plans for today?",
"{כֵּן|ken|yes}, {אַחֲרֵי|acharei|after} {הַשִּׁיעוּר|hashi'ur|the lesson} {אֲנִי|ani|I} {הוֹלֵךְ|holech|go, am going (m.)} {לִקְנִיּוֹת|likniyot|shopping}. // {כֵּן|ken|yes}, {אַחֲרֵי|acharei|after} {הַשִּׁיעוּר|hashi'ur|the lesson} {אֲנִי|ani|I} {הוֹלֶכֶת|holechet|go, am going (f.)} {לִקְנִיּוֹת|likniyot|shopping}.",
"Yes, after the lesson I'm going shopping."
]
],
"s": [
[
"What are your plans for the weekend?",
"{מָה|ma|what} {הַתּוֹכְנִיּוֹת|hatochniyot|the plans} {שֶׁלְּךָ|shelcha|your (to a man)} {לְסוֹף|lesof|for the end of} {הַשָּׁבוּעַ|hashavua|the week, this week}?"
],
[
"What will you do tomorrow?",
"{מָה|ma|what} {תַּעֲשֶׂה|ta'ase|will you do (to a man)} {מָחָר|machar|tomorrow}?"
],
[
"Where do you want to travel?",
"{לְאָן|le'an|where to} {אַתָּה|ata|you (to a man)} {רוֹצֶה|rotse|want (m.)} {לִנְסוֹעַ|linsoa|to travel, to go (by vehicle)}?"
],
[
"What do you think about it?",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {חוֹשֵׁב|choshev|think (m.)} {עַל|al|about} {זֶה|ze|this, it}?"
],
[
"What do you prefer, coffee or tea?",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {מַעֲדִיף|ma'adif|prefer (m.)}, {קָפֶה|kafe|coffee} {אוֹ|o|or} {תֵּה|te|tea}?"
],
[
"When are you coming to Israel?",
"{מָתַי|matai|when} {אַתָּה|ata|you (to a man)} {מַגִּיעַ|magia|come, arrive (m.)} {לְיִשְׂרָאֵל|leyisra'el|to Israel}?"
]
]
},
{
"t": "Level 5 · Free talk",
"sub": "The way friends really ask.",
"q": [
[
"{מָה|ma|what} {חָדָשׁ|chadash|new}?",
"What's new?",
"{אֵין|ein|there isn't} {הַרְבֵּה|harbe|much, a lot} {חָדָשׁ|chadash|new}. {הַכּוֹל|hakol|everything} {כָּרָגִיל|karagil|as usual}.",
"Not much. Everything as usual."
],
[
"{מָה|ma|what} {קוֹרֶה|kore|is happening · מָה קוֹרֶה = what's going on}?",
"What's going on?",
"{הַכּוֹל|hakol|everything} {טוֹב|tov|good, well}, {עָסוּק|asuk|busy (m.)} {קְצָת|ktsat|a little}. // {הַכּוֹל|hakol|everything} {טוֹב|tov|good, well}, {עֲסוּקָה|asuka|busy (f.)} {קְצָת|ktsat|a little}.",
"All good, a bit busy."
],
[
"{אֵיךְ|eich|how} {עָבַר|avar|passed, went} {עָלֶיךָ|alecha|for you (to a man) · אֵיךְ עָבַר עָלֶיךָ = how did … go for you} {הַשָּׁבוּעַ|hashavua|the week, this week}?",
"How was your week?",
"{עָבַר|avar|passed, went} {מַהֵר|maher|quickly}! {הָיָה|haya|was} {שָׁבוּעַ|shavua|a week} {עָמוּס|amus|busy, packed}.",
"It went fast! It was a busy week."
],
[
"{מָה|ma|what} {הָיָה|haya|was} {הַדָּבָר|hadavar|the thing} {הֲכִי|hachi|the most} {טוֹב|tov|good, well} {הַשָּׁבוּעַ|hashavua|the week, this week}?",
"What was the best thing this week?",
"{נִפְגַּשְׁתִּי|nifgashti|I met} {עִם|im|with} {חָבֵר|chaver|a friend} {שֶׁלֹּא|shelo|whom … not} {רָאִיתִי|ra'iti|I saw} {הַרְבֵּה|harbe|much, a lot} {זְמַן|zman|time}.",
"I met a friend I hadn't seen for a long time."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, are doing (m.)} {כְּשֶׁיֵּשׁ|ksheyesh|when there is · כְּשֶׁיֵּשׁ לְךָ = when you have} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {זְמַן|zman|time} {פָּנוּי|panuy|free}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {עוֹשָׂה|osa|do, are doing (f.)} {כְּשֶׁיֵּשׁ|ksheyesh|when there is · כְּשֶׁיֵּשׁ לְךָ = when you have} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have} {זְמַן|zman|time} {פָּנוּי|panuy|free}?",
"What do you do when you have free time?",
"{אֲנִי|ani|I} {קוֹרֵא|kore|read (m.)}, {מְטַיֵּיל|metayel|go out and about (m.)}, {וְלִפְעָמִים|velif'amim|and sometimes} {סְתָם|stam|just} {נָח|nach|rest (m.)}. // {אֲנִי|ani|I} {קוֹרֵאת|kor'et|read (f.)}, {מְטַיֶּילֶת|metayelet|go out and about (f.)}, {וְלִפְעָמִים|velif'amim|and sometimes} {סְתָם|stam|just} {נָחָה|nacha|rest (f.)}.",
"I read, walk around, and sometimes just rest."
],
[
"{אִם|im|if} {הָיָה|haya|was} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {יוֹם|yom|a day} {חוֹפְשִׁי|chofshi|free, off} {מָחָר|machar|tomorrow}, {מָה|ma|what} {הָיִיתָ|hayita|you were (to a man)} {עוֹשֶׂה|ose|do, are doing (m.)}?",
"If you had a free day tomorrow, what would you do?",
"{הָיִיתִי|hayiti|I was} {נוֹסֵעַ|nosea|go, travel (m.)} {לַיָּם|layam|to the sea}. // {הָיִיתִי|hayiti|I was} {נוֹסַעַת|nosa'at|go, travel (f.)} {לַיָּם|layam|to the sea}.",
"I would go to the sea."
],
[
"{סַפֵּר|saper|tell! (to a man)} {לִי|li|to me · יֵשׁ לִי = I have} {עַל|al|about} {הַמָּקוֹם|hamakom|the place} {שֶׁאַתָּה|she'ata|that you (to a man)} {גָּר|gar|live (m.)} {בּוֹ|bo|in it}. // {סַפְּרִי|sapri|tell! (to a woman)} {לִי|li|to me · יֵשׁ לִי = I have} {עַל|al|about} {הַמָּקוֹם|hamakom|the place} {שֶׁאַתְּ|she'at|that you (to a woman)} {גָּרָה|gara|live (f.)} {בּוֹ|bo|in it}.",
"Tell me about the place where you live.",
"{אֲנִי|ani|I} {גָּר|gar|live (m.)} {בְּעִיר|be'ir|in a city} {קְטַנָּה|ktana|small} {וּשְׁקֵטָה|ushketa|and quiet}, {לְיַד|leyad|near, next to} {הַיָּם|hayam|the sea}. // {אֲנִי|ani|I} {גָּרָה|gara|live (f.)} {בְּעִיר|be'ir|in a city} {קְטַנָּה|ktana|small} {וּשְׁקֵטָה|ushketa|and quiet}, {לְיַד|leyad|near, next to} {הַיָּם|hayam|the sea}.",
"I live in a small, quiet town, next to the sea."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {מַמְלִיץ|mamlits|recommend (m.)} {לִרְאוֹת|lir'ot|to see} {בָּעִיר|ba'ir|in the city} {שֶׁלְּךָ|shelcha|your (to a man)}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {מַמְלִיצָה|mamlitsa|recommend (f.)} {לִרְאוֹת|lir'ot|to see} {בָּעִיר|ba'ir|in the city} {שֶׁלַּךְ|shelach|your (to a woman)}?",
"What do you recommend seeing in your city?",
"{כְּדַאי|kedai|it's worth it} {לִרְאוֹת|lir'ot|to see} {אֶת|et|(marks the object, not translated)} {הָעִיר|ha'ir|the city} {הָעַתִּיקָה|ha'atika|the old · הָעִיר הָעַתִּיקָה = the Old City} {וְאֶת|ve'et|and (marks the object, not translated)} {הַשּׁוּק|hashuk|the market}.",
"It's worth seeing the old city and the market."
]
],
"s": [
[
"What's new?",
"{מָה|ma|what} {חָדָשׁ|chadash|new}?"
],
[
"How was your week?",
"{אֵיךְ|eich|how} {עָבַר|avar|passed, went} {עָלֶיךָ|alecha|for you (to a man) · אֵיךְ עָבַר עָלֶיךָ = how did … go for you} {הַשָּׁבוּעַ|hashavua|the week, this week}?"
],
[
"What do you do in your free time?",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, are doing (m.)} {בַּזְּמַן|bazman|in the time} {הַפָּנוּי|hapanuy|the free · בַּזְּמַן הַפָּנוּי = in your free time}?"
],
[
"What do you recommend?",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {מַמְלִיץ|mamlits|recommend (m.)}?"
],
[
"Tell me about your day.",
"{סַפֵּר|saper|tell! (to a man)} {לִי|li|to me · יֵשׁ לִי = I have} {עַל|al|about} {הַיּוֹם|hayom|the day} {שֶׁלְּךָ|shelcha|your (to a man)}."
],
[
"What would you do if you had a free day?",
"{מָה|ma|what} {הָיִיתָ|hayita|you were (to a man)} {עוֹשֶׂה|ose|do, are doing (m.)} {אִם|im|if} {הָיָה|haya|was} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {יוֹם|yom|a day} {חוֹפְשִׁי|chofshi|free, off}?"
]
]
}
];
const BKLT = [
 { t: "Level 1 · First words", sub: "Hello, how are you, who are you.",
  ask: `מה נשמע?|הכול טוב, תודה.|How are you?|All good, thanks.
מה שלומך?|בסדר גמור, תודה.|How are you? (a little more polite)|Just fine, thanks.
איך קוראים לך?|קוראים לי…|What's your name?|My name is…
מאיפה אתה? // מאיפה את?|אני מ…|Where are you from?|I'm from…
איפה אתה גר? // איפה את גרה?|אני גר ב… // אני גרה ב…|Where do you live?|I live in…
אתה מדבר עברית? // את מדברת עברית?|קצת. אני לומד עברית. // קצת. אני לומדת עברית.|Do you speak Hebrew?|A little. I'm learning Hebrew.
הכול בסדר?|כן, הכול בסדר.|Is everything OK?|Yes, everything is OK.
אתה עייף היום? // את עייפה היום?|קצת, אבל זה בסדר.|Are you tired today?|A bit, but it's fine.`,
  you: `How are you?|מה נשמע?
What's your name?|איך קוראים לך?
Where are you from?|מאיפה אתה?
Where do you live?|איפה אתה גר?
And you?|ואתה?
Is everything OK?|הכול בסדר?` },
 { t: "Level 2 · Everyday life", sub: "Work, family, what you like, the weather.",
  ask: `מה אתה עושה היום? // מה את עושה היום?|היום אני עובד. // היום אני עובדת.|What are you doing today?|Today I'm working.
איפה אתה עובד? // איפה את עובדת?|אני עובד ב… // אני עובדת ב…|Where do you work?|I work at…
יש לך משפחה גדולה?|יש לי אח ואחות.|Do you have a big family?|I have a brother and a sister.
מה אתה אוהב לעשות? // מה את אוהבת לעשות?|אני אוהב לטייל ולקרוא. // אני אוהבת לטייל ולקרוא.|What do you like to do?|I like to travel and to read.
למה אתה לומד עברית? // למה את לומדת עברית?|כי אני רוצה לדבר עם המשפחה.|Why are you learning Hebrew?|Because I want to talk with the family.
מה השעה אצלך עכשיו?|עכשיו שמונה בערב.|What time is it where you are?|It's eight in the evening now.
איך מזג האוויר אצלך?|קר היום, ויורד גשם.|How is the weather where you are?|It's cold today, and it's raining.
אתה שותה קפה בבוקר? // את שותה קפה בבוקר?|כן, כל בוקר.|Do you drink coffee in the morning?|Yes, every morning.`,
  you: `What are you doing today?|מה אתה עושה היום?
Where do you work?|איפה אתה עובד?
Do you have brothers and sisters?|יש לך אחים?
What do you like to do?|מה אתה אוהב לעשות?
What time is it where you are?|מה השעה אצלך?
How is the weather?|איך מזג האוויר?` },
 { t: "Level 3 · Yesterday and the weekend", sub: "Talking about what happened.",
  ask: `מה עשית אתמול?|עבדתי, ובערב נחתי בבית.|What did you do yesterday?|I worked, and in the evening I rested at home.
איך היה סוף השבוע?|היה מצוין. היינו אצל חברים.|How was the weekend?|It was excellent. We were at friends' place.
מה עשית בסוף השבוע?|טיילתי קצת ונחתי.|What did you do on the weekend?|I walked around a bit and rested.
ישנת טוב?|כן, ישנתי מצוין.|Did you sleep well?|Yes, I slept very well.
מה אכלת היום?|אכלתי סלט ואורז.|What did you eat today?|I ate a salad and rice.
איך היה היום שלך?|היה יום ארוך, אבל טוב.|How was your day?|It was a long day, but a good one.
היית פעם בישראל?|כן, הייתי שם לפני שנתיים.|Have you ever been to Israel?|Yes, I was there two years ago.
מה למדת השבוע?|למדתי הרבה מילים חדשות.|What did you learn this week?|I learned a lot of new words.`,
  you: `What did you do yesterday?|מה עשית אתמול?
How was the weekend?|איך היה סוף השבוע?
Did you sleep well?|ישנת טוב?
How was your day?|איך היה היום שלך?
Where were you last week?|איפה היית בשבוע שעבר?
What did you eat today?|מה אכלת היום?` },
 { t: "Level 4 · Plans and opinions", sub: "Tomorrow, the weekend, what you think.",
  ask: `מה התוכניות שלך לסוף השבוע?|אני חושב שנצא לטייל. // אני חושבת שנצא לטייל.|What are your plans for the weekend?|I think we'll go out for a trip.
מה תעשה מחר? // מה תעשי מחר?|מחר אני אעבוד, ובערב אפגוש חברים.|What will you do tomorrow?|Tomorrow I'll work, and in the evening I'll meet friends.
לאן אתה רוצה לנסוע? // לאן את רוצה לנסוע?|אני רוצה לנסוע ליפן.|Where do you want to travel?|I want to travel to Japan.
מה אתה חושב על השיעורים? // מה את חושבת על השיעורים?|אני חושב שהם עוזרים לי מאוד. // אני חושבת שהם עוזרים לי מאוד.|What do you think about the lessons?|I think they help me a lot.
מתי אתה מגיע לישראל? // מתי את מגיעה לישראל?|אני מקווה להגיע בקיץ.|When are you coming to Israel?|I hope to come in the summer.
מה אתה מעדיף, ים או הרים? // מה את מעדיפה, ים או הרים?|אני מעדיף את הים. // אני מעדיפה את הים.|What do you prefer, sea or mountains?|I prefer the sea.
מה קשה לך בעברית?|קשה לי לזכור את הפעלים.|What is hard for you in Hebrew?|It's hard for me to remember the verbs.
יש לך תוכניות להיום?|כן, אחרי השיעור אני הולך לקניות. // כן, אחרי השיעור אני הולכת לקניות.|Do you have plans for today?|Yes, after the lesson I'm going shopping.`,
  you: `What are your plans for the weekend?|מה התוכניות שלך לסוף השבוע?
What will you do tomorrow?|מה תעשה מחר?
Where do you want to travel?|לאן אתה רוצה לנסוע?
What do you think about it?|מה אתה חושב על זה?
What do you prefer, coffee or tea?|מה אתה מעדיף, קפה או תה?
When are you coming to Israel?|מתי אתה מגיע לישראל?` },
 { t: "Level 5 · Free talk", sub: "The way friends really ask.",
  ask: `מה חדש?|אין הרבה חדש. הכול כרגיל.|What's new?|Not much. Everything as usual.
מה קורה?|הכול טוב, עסוק קצת. // הכול טוב, עסוקה קצת.|What's going on?|All good, a bit busy.
איך עבר עליך השבוע?|עבר מהר! היה שבוע עמוס.|How was your week?|It went fast! It was a busy week.
מה היה הדבר הכי טוב השבוע?|נפגשתי עם חבר שלא ראיתי הרבה זמן.|What was the best thing this week?|I met a friend I hadn't seen for a long time.
מה אתה עושה כשיש לך זמן פנוי? // מה את עושה כשיש לך זמן פנוי?|אני קורא, מטייל, ולפעמים סתם נח. // אני קוראת, מטיילת, ולפעמים סתם נחה.|What do you do when you have free time?|I read, walk around, and sometimes just rest.
אם היה לך יום חופשי מחר, מה היית עושה?|הייתי נוסע לים. // הייתי נוסעת לים.|If you had a free day tomorrow, what would you do?|I would go to the sea.
ספר לי על המקום שאתה גר בו. // ספרי לי על המקום שאת גרה בו.|אני גר בעיר קטנה ושקטה, ליד הים. // אני גרה בעיר קטנה ושקטה, ליד הים.|Tell me about the place where you live.|I live in a small, quiet town, next to the sea.
מה אתה ממליץ לראות בעיר שלך? // מה את ממליצה לראות בעיר שלך?|כדאי לראות את העיר העתיקה ואת השוק.|What do you recommend seeing in your city?|It's worth seeing the old city and the market.`,
  you: `What's new?|מה חדש?
How was your week?|איך עבר עליך השבוע?
What do you do in your free time?|מה אתה עושה בזמן הפנוי?
What do you recommend?|מה אתה ממליץ?
Tell me about your day.|ספר לי על היום שלך.
What would you do if you had a free day?|מה היית עושה אם היה לך יום חופשי?` }
];

/* ---- Part 1 of each preposition chapter: the word by itself, with a noun or a name ---- */
const BKP1 = {
shel: { ex: `הספר *של דנה|Dana's book
הבית *של ההורים שלי|my parents' house
זה התיק *של יוסי|This is Yossi's bag`, rows: `Dana's car.|המכונית ____ דנה.|של|עם; על|of → של
This is Yossi's phone.|זה הטלפון ____ יוסי.|של|על; עם|
The teacher's book.|הספר ____ המורה.|של|את; על|
Whose bag is this?|____ מי התיק הזה?|של|עם; על|whose = של מי
My friend's apartment.|הדירה ____ חבר שלי.|של|עם; אצל|
The children's room.|החדר ____ הילדים.|של|על; את|` },
yesh: { ex: `*לדנה יש כלב|Dana has a dog
*ליוסי יש מכונית|Yossi has a car
*לילדים יש שיעור|The children have a lesson`, rows: `Dana has a brother.|____ יש אח.|לדנה|דנה; של דנה|With a name, ל is glued to the name.
Yossi has time.|____ יש זמן.|ליוסי|יוסי; עם יוסי|
The children have a lesson today.|____ יש שיעור היום.|לילדים|הילדים; של הילדים|
My mom has a new car.|____ שלי יש מכונית חדשה.|לאמא|אמא; את אמא|
Does Dana have a dog?|____ יש כלב?|לדנה|דנה; עם דנה|
The teacher has a question.|____ יש שאלה.|למורה|המורה; של המורה|` },
ein: { ex: `*לדנה אין זמן|Dana has no time
*ליוסי אין מכונית|Yossi doesn't have a car`, rows: `Dana doesn't have a car.|____ אין מכונית.|לדנה|דנה; של דנה|With a name, ל is glued to the name.
Yossi has no time today.|____ אין זמן היום.|ליוסי|יוסי; עם יוסי|
The children have no classes today.|____ אין לימודים היום.|לילדים|הילדים; את הילדים|
My dad doesn't have a phone.|____ שלי אין טלפון.|לאבא|אבא; של אבא|
Dana has no brothers.|לדנה ____ אחים.|אין|לא; יש|doesn't have → אין
Yossi has no problem.|ליוסי ____ בעיה.|אין|לא; אל|` },
l: { ex: `אני הולך *לעבודה|I'm going to work
נתתי את הספר *לדנה|I gave the book to Dana
זה *לילדים|This is for the children`, rows: `I'm going to the sea.|אני הולך ____.|לים|בים; מהים|to → ל
I gave the book to Dana.|נתתי את הספר ____.|לדנה|את דנה; עם דנה|
We're travelling to Haifa.|אנחנו נוסעים ____.|לחיפה|בחיפה; מחיפה|
I'm helping mom.|אני עוזר ____.|לאמא|את אמא; עם אמא|לעזור comes with ל.
She said hello to Yossi.|היא אמרה שלום ____.|ליוסי|את יוסי; של יוסי|
I'm waiting for the bus.|אני מחכה ____.|לאוטובוס|את האוטובוס; באוטובוס|לחכות comes with ל.` },
im: { ex: `אני מדבר *עם דנה|I'm talking with Dana
קפה *עם סוכר|coffee with sugar
אני גר *עם חברים|I live with friends`, rows: `I'm talking with Yossi.|אני מדבר ____ יוסי.|עם|של; את|with → עם
Tea with lemon.|תה ____ לימון.|עם|על; של|
She lives with her parents.|היא גרה ____ ההורים שלה.|עם|של; את|
I'm going with friends.|אני הולך ____ חברים.|עם|על; של|
Coffee with sugar.|קפה ____ סוכר.|עם|בלי; של|
Who are you going with? (to a man)|____ מי אתה הולך?|עם|של; את|with whom = עם מי` },
b: { ex: `אני גר *בחיפה|I live in Haifa
אני *בבית|I'm at home
אני נוסע *באוטובוס|I travel by bus`, rows: `I live in Jerusalem.|אני גר ____.|בירושלים|לירושלים; מירושלים|in → ב
She is at work.|היא ____.|בעבודה|לעבודה; מהעבודה|at → ב
We travel by bus.|אנחנו נוסעים ____.|באוטובוס|לאוטובוס; את האוטובוס|by bus → באוטובוס
The keys are in the bag.|המפתחות ____.|בתיק|לתיק; של התיק|
See you on Saturday.|נתראה ____.|בשבת|לשבת; שבת|on Saturday → בשבת
I work in Tel Aviv.|אני עובד ____.|בתל אביב|לתל אביב; מתל אביב|` },
m: { ex: `אני *מישראל|I'm from Israel
חזרתי *מהעבודה|I came back from work
מתנה *מדנה|a gift from Dana`, rows: `I'm from Haifa.|אני ____.|מחיפה|בחיפה; לחיפה|from → מ
He came back from work.|הוא חזר ____.|מהעבודה|בעבודה; לעבודה|
A message from Dana.|הודעה ____.|מדנה|לדנה; עם דנה|
Where are you from? (to a woman)|____ את?|מאיפה|איפה; לאן|
From nine to five.|____ עד חמש.|מתשע|בתשע; לתשע|
She is from Jerusalem.|היא ____.|מירושלים|בירושלים; לירושלים|` },
al: { ex: `הספר *על השולחן|The book is on the table
אני חושב *על העבודה|I'm thinking about work
ספר *על ישראל|a book about Israel`, rows: `The keys are on the table.|המפתחות ____ השולחן.|על|עם; של|on → על
We're talking about the lesson.|אנחנו מדברים ____ השיעור.|על|את; עם|about → על
A book about Israel.|ספר ____ ישראל.|על|עם; אצל|
I'm thinking about the weekend.|אני חושב ____ סוף השבוע.|על|את; של|
The cat is on the chair.|החתול ____ הכיסא.|על|עם; אצל|
What are you talking about? (to a group)|____ מה אתם מדברים?|על|של; את|about what = על מה` },
etsel: { ex: `אני *אצל דנה|I'm at Dana's place
הייתי *אצל הרופא|I was at the doctor's
המפתחות *אצל יוסי|Yossi has the keys`, rows: `I'm at my parents' place.|אני ____ ההורים שלי.|אצל|על; את|at someone's place → אצל
She was at the doctor's.|היא הייתה ____ הרופא.|אצל|על; את|
Dinner at grandma's.|ארוחת ערב ____ סבתא.|אצל|על; את|
Yossi has the keys.|המפתחות ____ יוסי.|אצל|על; את|
We were at friends' place.|היינו ____ חברים.|אצל|על; את|
I'm at Dana's place.|אני ____ דנה.|אצל|על; את|` },
bish: { ex: `זה *בשביל דנה|This is for Dana
מתנה *בשביל הילדים|a gift for the children
קפה *בשביל אבא|coffee for dad`, rows: `This is for Yossi.|זה ____ יוסי.|בשביל|עם; על|for → בשביל
A gift for mom.|מתנה ____ אמא.|בשביל|על; אצל|
I bought it for the children.|קניתי את זה ____ הילדים.|בשביל|על; את|
Is this for Dana?|זה ____ דנה?|בשביל|אצל; על|
Tea for grandma.|תה ____ סבתא.|בשביל|על; אצל|
It's good for the family.|זה טוב ____ המשפחה.|בשביל|את; אצל|` },
el: { note: "Before a name or a place, everyday Hebrew usually says ל instead. You will hear אל mostly with endings, in Part 2.", ex: `התקשרתי *לדנה|I called Dana
בוא *אל השולחן|Come to the table (to a man)`, rows: `I called Dana.|התקשרתי ____.|לדנה|את דנה; עם דנה|Before a name, everyday Hebrew uses ל.
Come to the table. (to a man)|בוא ____ השולחן.|אל|על; של|toward → אל
I called mom.|התקשרתי ____.|לאמא|את אמא; של אמא|
We're going to grandma.|אנחנו הולכים ____.|לסבתא|את סבתא; של סבתא|` },
yad: { ex: `אני גר *ליד הים|I live next to the sea
התחנה *ליד הבנק|The station is next to the bank
שב *ליד דנה|Sit next to Dana (to a man)`, rows: `I live next to the park.|אני גר ____ הפארק.|ליד|על; של|next to → ליד
The café is next to the school.|בית הקפה ____ בית הספר.|ליד|את; עם|
Sit next to Yossi. (to a woman)|שבי ____ יוסי.|ליד|את; של|
The chair is next to the window.|הכיסא ____ החלון.|ליד|את; של|
We're next to the station.|אנחנו ____ התחנה.|ליד|את; של|
A house next to the sea.|בית ____ הים.|ליד|את; עם|` }
};

/* ---- Common mistakes ---- */
BKC.oops = { t: "Common mistakes", he: "✗ ← ✓", sub: "The mistakes English speakers make most, and the right way to say it.",
 learn: [
  ["p", "Every learner makes these. They come from thinking in English. Read each pair, and notice the small change."],
  ["mx", `אני יש כלב|יש לי כלב|I have a dog. Hebrew says “there is to me”: יש לי.
לא יש לי זמן|אין לי זמן|I don't have time. The opposite of יש is always אין.
אני עשרים|אני בן עשרים|I'm twenty. Age is “son of” or “daughter of”: בן עשרים, בת עשרים.
אני קר|קר לי|I'm cold. Hebrew says “it is cold to me”. אני קר sounds like “I am a cold person”.
אני רוצה את קפה|אני רוצה קפה|I want coffee. את comes only before definite things: the coffee, a name, my…
אני אוהב הספר הזה|אני אוהב את הספר הזה|I love this book. Before a definite object, you need את.
עזרתי אותו|עזרתי לו|I helped him. לעזור comes with ל, not with את.
אני מחכה את האוטובוס|אני מחכה לאוטובוס|I'm waiting for the bus. לחכות comes with ל.
אני חושב זה טוב|אני חושב שזה טוב|I think it's good. Hebrew can't drop “that”: ש.
אני נוסע עם אוטובוס|אני נוסע באוטובוס|I travel by bus. By bus, by train, by car: ב.
אתמול אני הולך לים|אתמול הלכתי לים|Yesterday I went to the sea. After אתמול, use the past.
הבית גדולה|הבית גדול|The house is big. בית is masculine, so the adjective is too.
תודה הרבה|תודה רבה|Thank you very much. The fixed phrase is תודה רבה.
אני גר פה לשנתיים|אני גר פה כבר שנתיים|I've lived here for two years. Hebrew says “already two years”.`]
 ],
 secs: [
  { t: "Which is right?", lead: "Read the English and choose the correct Hebrew.", type: "mc", rows: `I have a dog.|____|יש לי כלב|אני יש כלב|Hebrew says “there is to me”.
I don't have time.|____|אין לי זמן|לא יש לי זמן|The opposite of יש is אין.
I'm twenty.|____|אני בן עשרים|אני עשרים|Age: בן עשרים, בת עשרים.
I'm cold.|____|קר לי|אני קר|“It is cold to me.”
I want coffee.|____|אני רוצה קפה|אני רוצה את קפה|No את before “coffee”.
I love this book.|____|אני אוהב את הספר הזה|אני אוהב הספר הזה|A definite object needs את.
I helped him.|____|עזרתי לו|עזרתי אותו|לעזור comes with ל.
I think it's good.|____|אני חושב שזה טוב|אני חושב זה טוב|Hebrew can't drop “that”.
I travel by bus.|____|אני נוסע באוטובוס|אני נוסע עם אוטובוס|By bus = באוטובוס.
Yesterday I went to the sea.|____|אתמול הלכתי לים|אתמול אני הולך לים|After אתמול, use the past.
The house is big.|____|הבית גדול|הבית גדולה|בית is masculine.
Thank you very much.|____|תודה רבה|תודה הרבה|The fixed phrase is תודה רבה.` },
  { t: "Fix it", lead: "Each sentence has a mistake. Say it correctly, out loud. Then tap to check.", type: "flip", labs: ["Wrong", "Right"], rows: `אני יש אח.|יש לי אח.|I have a brother.
היא שלושים.|היא בת שלושים.|She is thirty.
אני חם.|חם לי.|I'm hot.
אני מחכה את דנה.|אני מחכה לדנה.|I'm waiting for Dana.
אני גר בחיפה לשלוש שנים.|אני גר בחיפה כבר שלוש שנים.|I've lived in Haifa for three years.` }
 ],
 talk: `דנה|יש לך זמן מחר?|Do you have time tomorrow?
יוסי|אין לי זמן בבוקר, אבל בערב כן.|I don't have time in the morning, but in the evening yes.
דנה|אתה גר פה הרבה זמן?|Have you lived here long?
יוסי|כבר חמש שנים. ואת?|Five years already. And you?
דנה|רק שנה. אני חושבת שזה מקום טוב.|Only a year. I think it's a good place.` };

/* ---- Street Hebrew ---- */
BKC.slang = { t: "Street Hebrew", he: "יאללה · סבבה · בכיף", sub: "The words Israelis use all day, and books leave out.",
 learn: [
  ["p", "These words are everywhere: in the street, in the shop, on the phone. You will hear them from everyone."],
  ["tbl", "Everyday words", `יאללה|yalla|come on, let's go
סבבה|sababa|cool, OK, fine
בכיף|bekef|with pleasure, gladly
אחלה|achla|great, excellent
תכלס|tachles|in practice, the bottom line
נו|nu|so? come on!
וואלה|wala|really? · wow
בקטנה|bektana|no big deal
מגניב|magniv|cool
באסה|basa|a bummer, too bad
סתם|stam|just kidding · just because
כאילו|ke'ilu|like (a filler word)
שיהיה|sheyihye|whatever, fine
אין מצב|ein matsav|no way!
חבל על הזמן|chaval al hazman|amazing!`],
  ["ex", `*יאללה, הולכים!|Come on, let's go!
נפגשים בשש? *סבבה.|Meet at six? OK.
תודה! *בכיף.|Thanks! With pleasure.
היה *חבל על הזמן!|It was amazing!
*אין מצב, באמת?|No way, really?`],
  ["rule", "Good to know", "One word, two meanings", [
   ["p", "{חבל על הזמן|chaval al hazman|amazing!} literally means “a waste of time”. In speech it usually means the opposite: amazing! The tone tells you which."],
   ["p", "{סתם|stam|just kidding} after a joke means “just kidding”. Before a word it means “just”: {סתם שאלה|stam she'ela|just a question}."]
  ]]
 ],
 secs: [
  { t: "What does it mean?", lead: "Read the word and choose the meaning.", type: "pick", rows: `יאללה|come on, let's go|thank you; no way|
סבבה|OK, fine|too bad; really?|
בכיף|with pleasure|a bummer; just kidding|
אחלה|great|slowly; whatever|
באסה|a bummer, too bad|cool; let's go|
וואלה|really? wow|OK, fine; no big deal|
בקטנה|no big deal|amazing; no way|
אין מצב|no way!|with pleasure; let's go|
מגניב|cool|a bummer; whatever|
תכלס|the bottom line|like; just kidding|` },
  { t: "What would you say?", lead: "Choose the word that fits.", type: "mc", rows: `Your friend says: “Thanks for the help!” You answer: with pleasure.|____!|בכיף|באסה; יאללה|
The bus left without you. Too bad.|____.|באסה|סבבה; בכיף|
You're late. Come on, let's go!|____, הולכים!|יאללה|באסה; וואלה|
Meet at eight? OK.|נפגשים בשמונה? ____.|סבבה|באסה; נו|
The trip was amazing!|הטיול היה ____!|חבל על הזמן|באסה; בקטנה|
You won the lottery? No way!|____!|אין מצב|בכיף; סבבה|` }
 ],
 talk: `יוסי|נו, את באה?|So, are you coming?
דנה|רגע, אני מוכנה. יאללה!|One moment, I'm ready. Let's go!
יוסי|אחלה. תודה שבאת איתי.|Great. Thanks for coming with me.
דנה|בכיף! איך היה הסרט אתמול?|With pleasure! How was the movie yesterday?
יוסי|חבל על הזמן! וואלה, סרט מעולה.|Amazing! Really, an excellent movie.
דנה|באסה שלא הייתי שם.|Too bad I wasn't there.
יוסי|בקטנה, נלך שוב.|No big deal, we'll go again.` };

/* ---- Stories: one after each checkpoint. lines: Hebrew|English · q: question|answer|wrong; wrong ---- */
const BKSTORY = [
 { t: "Dana in Tel Aviv", lines: `שלום! אני דנה.|Hello! I'm Dana.
אני מקנדה, ועכשיו אני בתל אביב.|I'm from Canada, and now I'm in Tel Aviv.
זה יוסי. הוא חבר טוב.|This is Yossi. He is a good friend.
יוסי מחיפה.|Yossi is from Haifa.
הוא מורה, ואני סטודנטית.|He is a teacher, and I am a student.
הדירה בתל אביב קטנה, אבל היא טובה.|The apartment in Tel Aviv is small, but it is good.
אנחנו בבית עכשיו.|We are at home now.`, q: `Where is Dana from?|From Canada|From Haifa; From Tel Aviv
Who is Yossi?|A good friend|Her brother; Her teacher
What does Yossi do?|He is a teacher|He is a student; He is a doctor
What is the apartment like?|Small, but good|Big and nice; Small and old` },
 { t: "Dana's family", lines: `לדנה יש משפחה גדולה.|Dana has a big family.
יש לה אח ושתי אחיות.|She has a brother and two sisters.
האח שלה בטורונטו, והאחיות שלה בוונקובר.|Her brother is in Toronto, and her sisters are in Vancouver.
בישראל אין לה משפחה, אבל יש לה חברים טובים.|In Israel she has no family, but she has good friends.
כמה חברים? שלושה: יוסי, רינה ונועם.|How many friends? Three: Yossi, Rina and Noam.
של מי הכלב הזה? הכלב של רינה.|Whose dog is this? It's Rina's dog.`, q: `How many sisters does Dana have?|Two|One; Three
Where is her brother?|In Toronto|In Vancouver; In Tel Aviv
Does she have family in Israel?|No, but she has good friends|Yes, a brother; Yes, her parents
Whose dog is it?|Rina's|Yossi's; Dana's` },
 { t: "A new apartment", lines: `יוסי גר בחיפה.|Yossi lives in Haifa.
הוא רוצה לגור בתל אביב.|He wants to live in Tel Aviv.
הוא צריך דירה, אבל אין לו הרבה כסף.|He needs an apartment, but he doesn't have much money.
דנה אומרת לו: "יש דירה קטנה ליד הבית שלי."|Dana tells him: "There is a small apartment near my house."
יוסי בא לראות את הדירה.|Yossi comes to see the apartment.
הוא אוהב את הדירה, והיא לא יקרה.|He loves the apartment, and it isn't expensive.
"אני רוצה אותה!" הוא אומר.|"I want it!" he says.`, q: `Where does Yossi live now?|In Haifa|In Tel Aviv; In Jerusalem
What does he need?|An apartment|A car; A job
Is the apartment expensive?|No|Yes, very; Dana doesn't know
Where is the apartment?|Near Dana's house|Near the sea; In Haifa` },
 { t: "A day at the ulpan", lines: `כל בוקר דנה לומדת עברית באולפן.|Every morning Dana studies Hebrew at the ulpan.
השיעור בשמונה, והוא נגמר בעשר.|The lesson is at eight, and it ends at ten.
אחרי השיעור היא עובדת בבית קפה.|After the lesson she works in a café.
היא אוהבת את העבודה, כי האנשים נחמדים.|She loves the job, because the people are nice.
בערב היא עייפה, אבל היא כותבת מילים חדשות במחברת.|In the evening she is tired, but she writes new words in a notebook.
קשה לה, אבל היא לא מוותרת.|It's hard for her, but she doesn't give up.`, q: `Where does Dana study Hebrew?|At the ulpan|At home; At the café
When does the lesson end?|At ten|At eight; At noon
Why does she love her job?|The people are nice|It's near her home; The pay is good
What does she do in the evening?|She writes new words|She goes to the sea; She sleeps` },
 { t: "Friday dinner", lines: `ביום שישי דנה ויוסי היו אצל סבתא של יוסי.|On Friday Dana and Yossi were at Yossi's grandma's.
לפני הארוחה הם קנו פרחים ולחם.|Before the meal they bought flowers and bread.
היו שם הרבה אנשים: כל המשפחה!|There were a lot of people there: the whole family!
סבתא הכינה מרק ירקות, סלטים ואורז.|Grandma made vegetable soup, salads and rice.
כולם שתו מיץ ודיברו הרבה.|Everyone drank juice and talked a lot.
דנה לא הבינה הכול, אבל היה לה ערב נהדר.|Dana didn't understand everything, but she had a wonderful evening.
"תודה רבה, היה טעים מאוד!" היא אמרה.|"Thank you very much, it was very tasty!" she said.`, q: `Where were they on Friday?|At Yossi's grandma's|At a restaurant; At Dana's
What did they buy?|Flowers and bread|Juice and cake; A gift
Who was there?|The whole family|Only grandma; Rina and Noam
Did Dana understand everything?|No, but she had a wonderful evening|Yes, everything; No, and she was sad` },
 { t: "At the market", lines: `ביום שלישי, החמישה בדצמבר, דנה הלכה לשוק.|On Tuesday, the fifth of December, Dana went to the market.
"סליחה, איך מגיעים לשוק?" היא שאלה אישה ברחוב.|"Excuse me, how do I get to the market?" she asked a woman in the street.
"ישר, ואז שמאלה. זה קרוב."|"Straight, and then left. It's near."
בשוק היו הרבה דוכנים של פירות וירקות.|At the market there were a lot of fruit and vegetable stalls.
"כמה עולים התפוזים?" "עשרה שקל לקילו."|"How much are the oranges?" "Ten shekels a kilo."
בדוכן השני התפוזים היו יותר זולים, אז היא קנתה שם.|At the second stall the oranges were cheaper, so she bought there.
זה היה הביקור הראשון שלה בשוק, אבל לא האחרון!|It was her first visit to the market, but not the last!`, q: `When did Dana go to the market?|Tuesday, the fifth of December|Friday, the fifth of December; Tuesday, the first of December
How do you get to the market?|Straight, then left|Left, then right; Straight, then right
How much were the oranges at the first stall?|Ten shekels a kilo|Five shekels a kilo; Twenty shekels a kilo
Where did she buy the oranges?|At the second stall|At the first stall; At the supermarket` },
 { t: "A trip to the north", lines: `בסוף השבוע יוסי ודנה טיילו בצפון.|On the weekend Yossi and Dana travelled in the north.
הם נסעו ברכבת לחיפה, ומשם באוטובוס.|They went by train to Haifa, and from there by bus.
בדרך הם דיברו עברית כל הזמן.|On the way they spoke Hebrew the whole time.
בצפון היה ירוק ושקט, והאוויר היה נקי.|In the north it was green and quiet, and the air was clean.
הם הלכו ברגל ליד נחל קטן.|They walked next to a small stream.
"תסתכלי, איזה יופי!" אמר יוסי.|"Look, how beautiful!" said Yossi.
בערב הם חזרו הביתה עייפים ושמחים.|In the evening they came back home tired and happy.`, q: `How did they get to Haifa?|By train|By bus; By car
Which language did they speak?|Hebrew|English; French
What was the north like?|Green and quiet|Hot and noisy; Cold and rainy
How did they feel in the evening?|Tired and happy|Sad; Hungry` },
 { t: "The first day at work", lines: `היום דנה התחילה עבודה חדשה במשרד.|Today Dana started a new job in an office.
בבוקר היא הרגישה קצת לחוצה.|In the morning she felt a bit stressed.
המנהלת הזמינה אותה לקפה וסיפרה לה על העבודה.|The manager invited her for coffee and told her about the work.
כולם היו נחמדים, ואף אחד לא דיבר איתה באנגלית.|Everyone was nice, and nobody spoke English with her.
בצהריים היא התקשרה ליוסי.|At noon she called Yossi.
"איך היה?" הוא שאל.|"How was it?" he asked.
"מצוין! אני מרגישה שזה המקום בשבילי."|"Excellent! I feel this is the place for me."`, q: `Where is Dana's new job?|In an office|In a café; At a school
How did she feel in the morning?|A bit stressed|Very happy; Tired
Who invited her for coffee?|The manager|Yossi; A new friend
Did people speak English with her?|No, nobody did|Yes, everyone; Only the manager` },
 { t: "A gift for Rina", lines: `בשבוע הבא יש לרינה יום הולדת.|Next week Rina has a birthday.
דנה ויוסי מחפשים מתנה בשבילה.|Dana and Yossi are looking for a gift for her.
"היא אוהבת צבעים", אומרת דנה. "אולי צעיף אדום?"|"She loves colors," says Dana. "Maybe a red scarf?"
בחנות ליד התחנה הם מוצאים צעיף כחול ויפה.|In the shop next to the station they find a nice blue scarf.
יוסי מתלבט, אבל בסוף הם קונים אותו.|Yossi can't decide, but in the end they buy it.
המסיבה תהיה אצל רינה, ביום שישי בערב.|The party will be at Rina's place, on Friday evening.
"אני בטוחה שהיא תשמח", אומרת דנה.|"I'm sure she will be happy," says Dana.`, q: `Whose birthday is it?|Rina's|Dana's; Yossi's
Which scarf do they buy?|A blue one|A red one; A green one
Where is the shop?|Next to the station|Next to the sea; At the market
Where will the party be?|At Rina's place|At Dana's; At a café` },
 { t: "A year in Israel", lines: `עברה שנה מאז שדנה הגיעה לישראל.|A year has passed since Dana arrived in Israel.
היא נפגשת עם יוסי בבית הקפה הקבוע שלהם.|She meets Yossi at their usual café.
"את זוכרת את היום הראשון שלך פה?" שואל יוסי.|"Do you remember your first day here?" asks Yossi.
"בטח! לא הבנתי כלום, והייתי צריכה עזרה בכל דבר."|"Sure! I didn't understand anything, and I needed help with everything."
"ועכשיו את מדברת עברית כמו ישראלית!"|"And now you speak Hebrew like an Israeli!"
דנה צוחקת: "לא בדיוק, אבל לאט לאט."|Dana laughs: "Not exactly, but little by little."
היא נשארת בישראל עוד שנה, ויש לה הרבה תוכניות.|She is staying in Israel another year, and she has a lot of plans.`, q: `How long has Dana been in Israel?|A year|A month; Two years
Where do they meet?|At their usual café|At the market; At the office
What was her first day like?|She didn't understand anything|It was easy; It was boring
Is Dana staying in Israel?|Yes, another year|No, she is going back; She doesn't know yet` }
];

/* ---- Real life: one real-looking message, sign or notice per stage, with no vowels (shown in the stage's story) ---- */
const BKREAL = [
 { kind: "chat", t: "A message from Yossi", title: "יוסי", me: "דנה", intro: "A chat on Dana's phone. Real messages have no vowels. Read it, and tap a word if you need help.",
   lines: `יוסי|09:12|היי דנה! מה נשמע?|Hi Dana! How are you?
דנה|09:13|הכול טוב, תודה. ואתה?|All good, thanks. And you?
יוסי|09:13|טוב מאוד. את בתל אביב?|Very good. Are you in Tel Aviv?
דנה|09:14|כן! אני בבית. ואתה בחיפה?|Yes! I'm at home. And you, are you in Haifa?
יוסי|09:15|כן, אני בחיפה. להתראות!|Yes, I'm in Haifa. Bye!`,
   q: `Where is Dana?|At home in Tel Aviv|In Haifa; At work
How is Yossi?|Very good|Not so good; Tired` },
 { kind: "chat", t: "Who has a key?", title: "רינה", me: "נועם", intro: "A chat on Noam's phone. Read it, and tap a word if you need help.",
   lines: `רינה|17:40|נועם, אתה בבית?|Noam, are you at home?
נועם|17:41|כן. מה יש?|Yes. What's up?
רינה|17:41|אין לי מפתח 😩 יש לך?|I don't have a key. Do you have one?
נועם|17:42|כן, יש לי. איפה את?|Yes, I have one. Where are you?
רינה|17:42|אני בדרך. עוד חמש דקות!|I'm on my way. Five more minutes!
נועם|17:43|אין בעיה 👍|No problem.`,
   q: `What doesn't Rina have?|A key|A phone; Money
Where is Noam?|At home|On the way; At work
When will Rina be there?|In five minutes|In an hour; Tomorrow` },
 { kind: "chat", t: "Plans for the beach", title: "יוסי", me: "דנה", intro: "A chat on Dana's phone. Read it, and tap a word if you need help.",
   lines: `יוסי|20:05|את רוצה ללכת לים מחר?|Do you want to go to the beach tomorrow?
דנה|20:07|רוצה, אבל אני לא יכולה. אני עובדת מחר.|I'd like to, but I can't. I'm working tomorrow.
יוסי|20:07|ומה עם שבת?|And what about Saturday?
דנה|20:08|בשבת אני יכולה!|On Saturday I can!
יוסי|20:08|מעולה! אז בשבת בבוקר?|Excellent! So Saturday morning?
דנה|20:09|סגור 👍|Deal! (lit. “closed”)`,
   q: `Why can't Dana go tomorrow?|She is working|She is tired; She doesn't like the beach
When are they going to the beach?|On Saturday morning|Tomorrow; On Saturday evening` },
 { kind: "sign", t: "A sign on a shop door", intro: "Signs like this are everywhere. Read it, and tap a word if you need help.",
   lines: `שעות פתיחה|Opening hours
ראשון עד חמישי: 8:00-19:00|Sunday to Thursday: 8:00–19:00
שישי: 8:00-14:00|Friday: 8:00–14:00
שבת: סגור|Saturday: closed
ברוכים הבאים!|Welcome!`,
   q: `Is the shop open on Saturday?|No, it is closed|Yes, until 14:00; Yes, all day
When does it close on Friday?|At 14:00|At 19:00; At 8:00
When does it open on Monday?|At 8:00|At 14:00; It is closed on Monday|Monday (שני) is between Sunday and Thursday.` },
 { kind: "chat", t: "The morning after", title: "החבר'ה", people: "דנה, יוסי, רינה, נועם", me: "דנה", intro: "A group chat of four friends. Read it, and tap a word if you need help.",
   lines: `נועם|08:30|היה כיף אתמול! תודה לכולם 🙏|Yesterday was fun! Thanks, everyone.
רינה|08:34|כן, היה מעולה.|Yes, it was excellent.
דנה|08:40|היה לי ערב ממש יפה איתכם.|I had a really nice evening with you.
יוסי|08:41|גם לי! הכול היה טעים.|Me too! Everything was tasty.
נועם|08:45|אז שוב בשבוע הבא?|So again next week?
רינה|08:46|בטח!|Sure!`,
   q: `How was the evening?|Fun|Boring; Too long
What does Noam suggest?|Meeting again next week|Meeting tomorrow; A trip to the north` },
 { kind: "chat", t: "How do I get there?", title: "יוסי", me: "דנה", intro: "Dana is going to Yossi's new apartment. Read the chat, and tap a word if you need help.",
   lines: `דנה|16:20|מה הכתובת?|What's the address?
יוסי|16:21|רחוב הרצל 12, קומה שלישית.|12 Herzl Street, third floor.
יוסי|16:21|מהתחנה הולכים ישר, ואז ימינה.|From the station, go straight and then right.
יוסי|16:22|זה הבניין השני משמאל. הדלת הכחולה 🙂|It's the second building on the left. The blue door.
דנה|16:23|מעולה, תודה! אני יוצאת עכשיו.|Great, thanks! I'm leaving now.`,
   q: `Which floor is the apartment on?|The third|The second; The twelfth
From the station, which way do you go?|Straight, then right|Straight, then left; Right, then straight
Which door is it?|The blue one|The red one; The big one` },
 { kind: "notice", t: "A notice in the building", intro: "A notice on the wall by the elevator. Read it, and tap a word if you need help.",
   lines: `שכנים יקרים,|Dear neighbors,
מחר בין 9:00 ל-12:00 לא יהיו מים בבניין.|Tomorrow, between 9:00 and 12:00, there will be no water in the building.
אנחנו מתקנים את הצינורות.|We are fixing the pipes.
סליחה על אי הנוחות,|Sorry for the inconvenience,
ועד הבית|The building committee`,
   q: `What will be missing tomorrow?|Water|Electricity; The elevator
For how long?|Three hours|All day; One hour
Who wrote the notice?|The building committee|A neighbor; The city` },
 { kind: "invite", t: "An invitation", intro: "An invitation that came in a message. Read it, and tap a word if you need help.",
   lines: `רינה חוגגת שלושים!|Rina is turning thirty!
יום חמישי, 14 במרץ, בשמונה בערב|Thursday, 14 March, at eight in the evening
בפארק הירקון, ליד האגם|In Yarkon Park, by the lake
תביאו שמיכה,|Bring a blanket,
ואנחנו נביא את כל השאר.|and we'll bring everything else.
נא לאשר הגעה לנועם|Please let Noam know if you're coming.`,
   q: `What is the party for?|Rina's thirtieth birthday|A wedding; A new apartment
What should you bring?|A blanket|A gift; Chairs
Who do you tell that you're coming?|Noam|Rina; Dana` },
 { kind: "chat", t: "No lesson today", title: "אולפן · כיתה ב'", people: "מיכל, דנה ועוד 12", me: "דנה", intro: "The ulpan class group chat. Read it, and tap a word if you need help.",
   lines: `מיכל|07:15|בוקר טוב לכולם!|Good morning, everyone!
מיכל|07:15|אני חולה היום, אז אין שיעור 😔|I'm sick today, so there's no lesson.
מיכל|07:16|השיעור הבא ביום שני, כרגיל.|The next lesson is on Monday, as usual.
מיכל|07:16|שיעורי בית: לקרוא את הסיפור בעמוד 40.|Homework: read the story on page 40.
דנה|07:20|רפואה שלמה, מיכל! 🙏|Get well soon, Michal!`,
   q: `Why is there no lesson today?|The teacher is sick|It's a holiday; The class is full
When is the next lesson?|On Monday|Tomorrow; On Friday
What is the homework?|Read the story on page 40|Write ten sentences; Learn ten new verbs` },
 { kind: "ad", t: "On the notice board", intro: "A note on the notice board of the community center. Read it, and tap a word if you need help.",
   lines: `מחפשים מתנדבים!|Volunteers wanted!
כל יום שישי בבוקר אנחנו מבשלים ארוחות לקשישים בשכונה.|Every Friday morning we cook meals for elderly people in the neighborhood.
לא צריך ניסיון, רק לב טוב.|No experience needed, just a good heart.
רוצים להצטרף? דברו עם שירה במרכז הקהילתי.|Want to join? Talk to Shira at the community center.`,
   q: `What do the volunteers do?|They cook meals for elderly people|They teach Hebrew; They clean the park
When do they meet?|Every Friday morning|Every evening; On Saturday
What do you need?|Just a good heart|Experience; A car` }
];
// transliteration of the real-life pieces, word by word
Object.assign(BKTR, {
 "היי דנה מה נשמע": "hei dana ma nishma",
 "טוב מאוד את בתל אביב": "tov me'od at betel aviv",
 "נועם אתה בבית": "no'am ata babayit",
 "רוצה אבל אני לא יכולה אני עובדת מחר": "rotsa aval ani lo yechola ani ovedet machar",
 "שעות פתיחה": "sha'ot pticha",
 "היה כיף אתמול תודה לכולם 🙏": "haya kef etmol toda lekulam 🙏",
 "אז שוב בשבוע הבא": "az shuv bashavua haba",
 "רחוב הרצל 12 קומה שלישית": "rechov hertsl 12 koma shlishit",
 "מהתחנה הולכים ישר ואז ימינה": "mehatachana holchim yashar ve'az yamina",
 "זה הבניין השני משמאל הדלת הכחולה 🙂": "ze habinyan hasheni mismol hadelet hakchula 🙂",
 "מחר בין 9:00 ל-12:00 לא יהיו מים בבניין": "machar bein 9:00 le-12:00 lo yihyu mayim babinyan",
 "אנחנו מתקנים את הצינורות": "anachnu metaknim et hatsinorot",
 "סליחה על אי הנוחות": "slicha al i hanochut",
 "ועד הבית": "va'ad habayit",
 "רינה חוגגת שלושים": "rina chogeget shloshim",
 "יום חמישי 14 במרץ בשמונה בערב": "yom chamishi 14 bemerts bishmone ba'erev",
 "בפארק הירקון ליד האגם": "bepark hayarkon leyad ha'agam",
 "תביאו שמיכה": "tavi'u smicha",
 "ואנחנו נביא את כל השאר": "va'anachnu navi et kol hashe'ar",
 "נא לאשר הגעה לנועם": "na le'asher haga'a leno'am",
 "אני חולה היום אז אין שיעור 😔": "ani chola hayom az ein shi'ur 😔",
 "השיעור הבא ביום שני כרגיל": "hashi'ur haba beyom sheni karagil",
 "שיעורי בית: לקרוא את הסיפור בעמוד 40": "shi'urei bayit likro et hasipur be'amud 40",
 "רפואה שלמה מיכל 🙏": "refu'a shlema michal 🙏",
 "כל יום שישי בבוקר אנחנו מבשלים ארוחות לקשישים בשכונה": "kol yom shishi baboker anachnu mevashlim aruchot lakshishim bashchuna",
 "לא צריך ניסיון רק לב טוב": "lo tsarich nisayon rak lev tov",
 "רוצים להצטרף דברו עם שירה במרכז הקהילתי": "rotsim lehitstaref dabru im shira bamerkaz hakehilati"
});
// hand-checked vowels for the words added with the real-life pieces (used when a word is tapped)
const BKNIK = {"נועם": "נוֹעַם", "לנועם": "לְנוֹעַם", "פתיחה": "פְּתִיחָה", "רחוב": "רְחוֹב", "הרצל": "הֶרְצְל", "מהתחנה": "מֵהַתַּחֲנָה", "משמאל": "מִשְּׂמֹאל", "הכחולה": "הַכְּחוּלָּה", "בבניין": "בַּבִּנְיָין", "הצינורות": "הַצִּינּוֹרוֹת", "אי": "אִי", "הנוחות": "הַנּוֹחוּת", "ועד": "וַעַד", "חוגגת": "חוֹגֶגֶת", "במרץ": "בְּמֶרְץ", "הירקון": "הַיַּרְקוֹן", "האגם": "הָאֲגַם", "שמיכה": "שְׂמִיכָה", "ואנחנו": "וַאֲנַחְנוּ", "נא": "נָא", "לאשר": "לְאַשֵּׁר", "הגעה": "הַגָּעָה", "רפואה": "רְפוּאָה", "שלמה": "שְׁלֵמָה", "מיכל": "מִיכַל", "לקשישים": "לַקְּשִׁישִׁים", "בשכונה": "בַּשְּׁכוּנָה", "ניסיון": "נִיסָּיוֹן", "לב": "לֵב", "שירה": "שִׁירָה", "במרכז": "בַּמֶּרְכָּז", "הקהילתי": "הַקְּהִילָּתִי", "היי": "הֵיי", "השאר": "הַשְּׁאָר", "נשמע": "נִשְׁמָע"};
