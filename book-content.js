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
אתם|הייתם|heyitem|you were (to a group)
אתן|הייתן|heyiten|you were (to women)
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
שמח|sameach|happy (m.)
שמחה|smecha|happy (f.); also: joy (simcha)
חולה|chole|sick (m. or f.)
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
ושתי|veshtei|and two (f.)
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
ומשם|vemisham|and from there
ושקט|veshaket|and quiet
והאוויר|veha'avir|and the air
נחל|nachal|a stream
ושמחים|vesmechim|and happy (pl.)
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
ושמונה|veshmone|and eight
וחמש|vechamesh|and five
ולמה|velama|and why
ועכשיו|ve'achshav|and now
ואיך|ve'eich|and how
ולקרוא|velikro|and to read
ויורד|veyored|and it comes down · יורד גשם = it is raining
ובערב|veba'erev|and in the evening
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
ומי|vemi|and who
והספר|vehasefer|and the book
ואת|ve'at|and you (to a woman)
ואיפה|ve'eifo|and where
מצוין|metsuyan|excellent
מותר|mutar|allowed
הסוף|hasof|the end
ומה|vema|and what
ומחר|vemachar|and tomorrow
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
ומתי|vematai|and when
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
"n": 1,
"id": "sp1",
"u": 1,
"t": "Who are you?",
"he": "מי אתה?",
"sub": "Your first words: hello, I, you, yes and no.",
"tb": [],
"cj": [],
"w": [
[
"שָׁלוֹם","shalom",
"hello"
],
[
"אֲנִי","ani",
"I"
],
[
"אַתָּה","ata",
"you (to a man)"
],
[
"אַתְּ","at",
"you (to a woman)"
],
[
"מִי","mi",
"who"
],
[
"כֵּן","ken",
"yes"
],
[
"לֹא","lo",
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
"n": 2,
"id": "sp2",
"u": 1,
"t": "He, she, and, or, too",
"he": "הוא והיא",
"sub": "Talk about other people, and join words together.",
"tb": [],
"cj": [],
"w": [
[
"הוּא","hu",
"he"
],
[
"הִיא","hi",
"she"
],
[
"וְ","ve",
"and"
],
[
"אוֹ","o",
"or"
],
[
"גַּם","gam",
"also, too"
],
[
"מוֹרֶה","more",
"a teacher (a man)"
],
[
"מוֹרָה","mora",
"a teacher (a woman)"
],
[
"סְטוּדֶנְט","student",
"a student (a man)"
],
[
"סְטוּדֶנְטִית","studentit",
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
"{וְמִי|vemi|and who} {הִיא|hi|she}?",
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
"n": 3,
"id": "sp3",
"u": 1,
"t": "Where are you from?",
"he": "מאיפה אתה?",
"sub": "Say where you are from, and meet someone new.",
"tb": [],
"cj": [],
"w": [
[
"מֵאֵיפֹה","me'eifo",
"where from"
],
[
"מִ","mi",
"from"
],
[
"יִשְׂרָאֵל","yisra'el",
"Israel"
],
[
"מֵאָמֶרִיקָה","me'amerika",
"from America"
],
[
"מֵאַנְגְלִיָּה","me'angliya",
"from England"
],
[
"מִקָּנָדָה","mikanada",
"from Canada"
],
[
"נָעִים","na'im",
"pleasant · נָעִים מְאוֹד = nice to meet you"
],
[
"מְאוֹד","me'od",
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
"{מוֹר|mor|Mor, your teacher} {מוֹרֶה|more|a teacher (a man)} {אוֹ|o|or} {סְטוּדֶנְט|student|a student (a man)}? {וְמֵאֵיפֹה|veme'eifo|and where from} {הוּא|hu|he}?",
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
"n": 4,
"id": "sp4",
"u": 1,
"t": "Where do you live?",
"he": "איפה אתה גר?",
"sub": "Your first verb: live. And the little word for “in”.",
"tb": [],
"cj": [],
"w": [
[
"אֵיפֹה","eifo",
"where"
],
[
"גָּר","gar",
"live, lives (a man)"
],
[
"גָּרָה","gara",
"live, lives (a woman)"
],
[
"בְּ","be",
"in"
],
[
"פֹּה","po",
"here"
],
[
"עַכְשָׁיו","achshav",
"now"
]
],
"p": [
"Verbs are masculine or feminine too. A man says <span class=bkin dir=rtl>{אֲנִי|ani|I} {גָּר|gar|live, lives (a man)}</span>. A woman says <span class=bkin dir=rtl>{אֲנִי|ani|I} {גָּרָה|gara|live, lives (a woman)}</span>, with the same <b>-a</b> ending as <span class=bkin dir=rtl>{מוֹרָה|mora|a teacher (a woman)}</span>.",
"In the present, the verb changes only for a man or a woman, not for the person. For a man, it's always <span class=bkin dir=rtl>{גָּר|gar|live, lives (a man)}</span>: <span class=bkin dir=rtl>{אֲנִי|ani|I} {גָּר|gar|live, lives (a man)}</span>, <span class=bkin dir=rtl>{אַתָּה|ata|you (to a man)} {גָּר|gar|live, lives (a man)}</span>, <span class=bkin dir=rtl>{הוּא|hu|he} {גָּר|gar|live, lives (a man)}</span>. For a woman, always <span class=bkin dir=rtl>{גָּרָה|gara|live, lives (a woman)}</span>: <span class=bkin dir=rtl>{אֲנִי|ani|I} {גָּרָה|gara|live, lives (a woman)}</span>, <span class=bkin dir=rtl>{אַתְּ|at|you (to a woman)} {גָּרָה|gara|live, lives (a woman)}</span>, <span class=bkin dir=rtl>{הִיא|hi|she} {גָּרָה|gara|live, lives (a woman)}</span>.",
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
"n": 5,
"id": "sp5",
"u": 1,
"t": "What is this?",
"he": "מה זה?",
"sub": "Point at things, ask what they are, and say please and thank you.",
"tb": [],
"cj": [],
"w": [
[
"מָה","ma",
"what"
],
[
"זֶה","ze",
"this, it"
],
[
"קָפֶה","kafe",
"coffee"
],
[
"תֵּה","te",
"tea"
],
[
"מַיִם","mayim",
"water"
],
[
"פָלָאפֶל","falafel",
"falafel"
],
[
"בְּבַקָּשָׁה","bevakasha",
"please · also: here you go, you're welcome"
],
[
"תּוֹדָה","toda",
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
"{פָלָאפֶל|falafel|falafel} {וְמַיִם|vemayim|and water}, {בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}."
],
[
"Yes, it's coffee. Thanks!",
"{כֵּן|ken|yes}, {זֶה|ze|this, it} {קָפֶה|kafe|coffee}. {תּוֹדָה|toda|thank you, thanks}!"
]
]
},
{
"n": 6,
"id": "sp6",
"u": 1,
"t": "I want",
"he": "אני רוצה",
"sub": "Say what you want and what you don't.",
"tb": [],
"cj": [],
"w": [
[
"רוֹצֶה","rotse",
"want, wants (a man)"
],
[
"רוֹצָה","rotsa",
"want, wants (a woman)"
],
[
"סָלָט","salat",
"a salad"
],
[
"לֶחֶם","lechem",
"bread"
],
[
"מִיץ","mits",
"juice"
],
[
"רַק","rak",
"only, just"
],
[
"אֲבָל","aval",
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
"n": 7,
"id": "sp7",
"u": 1,
"t": "How are you?",
"he": "מה נשמע?",
"sub": "Open every conversation the way Israelis do.",
"tb": [],
"cj": [],
"w": [
[
"נִשְׁמָע","nishma",
"heard · מָה נִשְׁמָע = what's up?"
],
[
"שְׁלוֹמְךָ","shlomcha",
"your well-being · מָה שְׁלוֹמְךָ = how are you? (to a man)"
],
[
"שְׁלוֹמֵךְ","shlomech",
"your well-being · מָה שְׁלוֹמֵךְ = how are you? (to a woman)"
],
[
"טוֹב","tov",
"good, well"
],
[
"בְּסֵדֶר","beseder",
"fine, OK"
],
[
"מְצוּיָּן","metsuyan",
"excellent, great"
],
[
"הַכֹּל","hakol",
"everything"
],
[
"הַיּוֹם","hayom",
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
"n": 8,
"id": "sp8",
"u": 1,
"t": "I speak, I learn",
"he": "אני לומד עברית",
"sub": "Two more verbs, and you can already tell your whole story.",
"tb": [],
"cj": [],
"w": [
[
"מְדַבֵּר","medaber",
"speak, speaks (a man)"
],
[
"מְדַבֶּרֶת","medaberet",
"speak, speaks (a woman)"
],
[
"לוֹמֵד","lomed",
"learn, study (a man)"
],
[
"לוֹמֶדֶת","lomedet",
"learn, study (a woman)"
],
[
"עִבְרִית","ivrit",
"Hebrew"
],
[
"אַנְגְלִית","anglit",
"English"
],
[
"קְצָת","ktsat",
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
"n": 9,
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
"{מִי|mi|who} {אַתָּה|ata|you (to a man)} {וְמֵאֵיפֹה|veme'eifo|and where from} {אַתָּה|ata|you (to a man)}? // {מִי|mi|who} {אַתְּ|at|you (to a woman)} {וְמֵאֵיפֹה|veme'eifo|and where from} {אַתְּ|at|you (to a woman)}?",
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
"{אֲנִי|ani|I} {מְדַבֵּר|medaber|speak, speaks (a man)} {אַנְגְלִית|anglit|English} {וֶקְצָת|vektsat|and a little} {עִבְרִית|ivrit|Hebrew}. // {אֲנִי|ani|I} {מְדַבֶּרֶת|medaberet|speak, speaks (a woman)} {אַנְגְלִית|anglit|English} {וֶקְצָת|vektsat|and a little} {עִבְרִית|ivrit|Hebrew}."
],
[
"Everything is fine today.",
"{הַיּוֹם|hayom|today} {הַכֹּל|hakol|everything} {בְּסֵדֶר|beseder|fine, OK}."
],
[
"I want a salad, bread and juice, please.",
"{אֲנִי|ani|I} {רוֹצֶה|rotse|want, wants (a man)} {סָלָט|salat|a salad}, {לֶחֶם|lechem|bread} {וְמִיץ|vemits|and juice}, {בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}. // {אֲנִי|ani|I} {רוֹצָה|rotsa|want, wants (a woman)} {סָלָט|salat|a salad}, {לֶחֶם|lechem|bread} {וְמִיץ|vemits|and juice}, {בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}."
]
]
},
{
"n": 10,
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
],
"k": "p"
},
{
"inf": "{רוֹצֶה|rotse|want, wants (a man)}",
"root": "ר-צ-ה",
"f": [
"{רוֹצֶה|rotse|want, wants (a man)}",
"{רוֹצָה|rotsa|want, wants (a woman)}",
"{רוֹצִים|rotsim|want (men, or a group)}",
"{רוֹצוֹת|rotsot|want (women)}"
],
"k": "p"
},
{
"inf": "{לוֹמֵד|lomed|learn, study (a man)}",
"root": "ל-מ-ד",
"f": [
"{לוֹמֵד|lomed|learn, study (a man)}",
"{לוֹמֶדֶת|lomedet|learn, study (a woman)}",
"{לוֹמְדִים|lomdim|learn, study (men, or a group)}",
"{לוֹמְדוֹת|lomdot|learn, study (women)}"
],
"k": "p"
},
{
"inf": "{מְדַבֵּר|medaber|speak, speaks (a man)}",
"root": "ד-ב-ר",
"f": [
"{מְדַבֵּר|medaber|speak, speaks (a man)}",
"{מְדַבֶּרֶת|medaberet|speak, speaks (a woman)}",
"{מְדַבְּרִים|medabrim|speak (men, or a group)}",
"{מְדַבְּרוֹת|medabrot|speak (women)}"
],
"k": "p"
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
"אֲנַחְנוּ","anachnu",
"we"
],
[
"אַתֶּם","atem",
"you (to men, or a group)"
],
[
"אַתֶּן","aten",
"you (to women)"
],
[
"הֵם","hem",
"they (men, or a group)"
],
[
"הֵן","hen",
"they (women)"
],
[
"בְּיַחַד","beyachad",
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
"{דָּנָה|dana|Dana} {וְמִיכַל|vemichal|and Michal} {סְטוּדֶנְטִיּוֹת|studentiyot|students (women)}?",
"Are Dana and Michal students?",
"{לֹא|lo|no, not}. {דָּנָה|dana|Dana} {סְטוּדֶנְטִית|studentit|a student (a woman)}, {וְמִיכַל|vemichal|and Michal} {מוֹרָה|mora|a teacher (a woman)}.",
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
"n": 11,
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
],
"k": "p"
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
"לָגוּר","lagur",
"to live"
],
[
"לָקוּם","lakum",
"to get up"
],
[
"לָרוּץ","laruts",
"to run"
],
[
"לָבוֹא","lavo",
"to come"
],
[
"לָטוּס","latus",
"to fly"
],
[
"לָשִׁיר","lashir",
"to sing"
],
[
"מָתַי","matai",
"when"
],
[
"בַּבֹּקֶר","baboker",
"in the morning"
],
[
"מָחָר","machar",
"tomorrow"
],
[
"לְ","le",
"to"
],
[
"עִם","im",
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
"n": 12,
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
],
"k": "p"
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
"לִרְצוֹת","lirtsot",
"to want"
],
[
"לִשְׁתּוֹת","lishtot",
"to drink"
],
[
"לִרְאוֹת","lir'ot",
"to see"
],
[
"לַעֲשׂוֹת","la'asot",
"to do"
],
[
"לִקְנוֹת","liknot",
"to buy"
],
[
"סֶרֶט","seret",
"a movie"
],
[
"בָּעֶרֶב","ba'erev",
"in the evening"
],
[
"כָּל","kol",
"every · כָּל יוֹם = every day"
],
[
"יוֹם","yom",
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
"{אֲנִי|ani|I} {קוֹנֶה|kone|buy, buys (a man)} {מִיץ|mits|juice} {וְמַיִם|vemayim|and water}.",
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
"{יוֹסִי|yosi|Yossi} {קוֹנֶה|kone|buy, buys (a man)} {מִיץ|mits|juice} {וְמַיִם|vemayim|and water}.",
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
},
{
"n": 13,
"id": "sp13",
"u": 2,
"t": "What did you do yesterday?",
"he": "מה עשית אתמול?",
"sub": "Talk about yesterday from the start, with ready-made phrases.",
"tb": [],
"cj": [],
"w": [
[
"אֶתְמוֹל","etmol",
"yesterday"
],
[
"הָיִיתִי","hayiti",
"I was"
],
[
"עָשִׂיתִי","asiti",
"I did"
],
[
"רָאִיתִי","ra'iti",
"I saw"
],
[
"קָנִיתִי","kaniti",
"I bought"
],
[
"שָׁתִיתִי","shatiti",
"I drank"
],
[
"לָמַדְתִּי","lamadeti",
"I studied"
],
[
"הָיָה","haya",
"was, it was"
]
],
"p": [
"These are ready-made phrases for talking about yesterday. Use them now. In Unit 7 you'll see how they're built.",
"The past form for <b>I</b> ends in <b>-ti</b>: <span class=bkin dir=rtl>{הָיִיתִי|hayiti|I was}</span>, <span class=bkin dir=rtl>{עָשִׂיתִי|asiti|I did}</span>, <span class=bkin dir=rtl>{רָאִיתִי|ra'iti|I saw}</span>. For <b>you</b>: <span class=bkin dir=rtl>{עָשִׂיתָ|asita|you did (to a man)}</span> to a man, <span class=bkin dir=rtl>{עָשִׂית|asit|you did (to a woman)}</span> to a woman.",
"<span class=bkin dir=rtl>{הָיָה|haya|was, it was}</span> = it was: <span class=bkin dir=rtl>{הָיָה|haya|was, it was} {טוֹב|tov|good, well}!</span> To say “not”, put <span class=bkin dir=rtl>{לֹא|lo|no, not}</span> first: <span class=bkin dir=rtl>{לֹא|lo|no, not} {רָאִיתִי|ra'iti|I saw}.</span>"
],
"d": [
[
"מיכל",
"{דָּוִד|david|David}, {מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {אֶתְמוֹל|etmol|yesterday}?",
"David, what did you do yesterday?"
],
[
"דוד",
"{הָיִיתִי|hayiti|I was} {בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv}. {רָאִיתִי|ra'iti|I saw} {סֶרֶט|seret|a movie} {עִם|im|with} {דָּנָה|dana|Dana}.",
"I was in Tel Aviv. I saw a movie with Dana."
],
[
"מיכל",
"{וְהָיָה|vehaya|and was, it was} {טוֹב|tov|good, well}?",
"And was it good?"
],
[
"דוד",
"{הָיָה|haya|was, it was} {מְצוּיָּן|metsuyan|excellent, great}! {וְאַתְּ|ve'at|and you (to a woman)}? {מָה|ma|what} {עָשִׂית|asit|you did (to a woman)}?",
"It was great! And you? What did you do?"
],
[
"מיכל",
"{הָיִיתִי|hayiti|I was} {בַּבַּיִת|babayit|at home}. {שָׁתִיתִי|shatiti|I drank} {תֵּה|te|tea} {וְלָמַדְתִּי|velamadeti|and I studied} {עִבְרִית|ivrit|Hebrew}.",
"I was at home. I drank tea and studied Hebrew."
]
],
"q": [
[
"{מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {אֶתְמוֹל|etmol|yesterday}? // {מָה|ma|what} {עָשִׂית|asit|you did (to a woman)} {אֶתְמוֹל|etmol|yesterday}?",
"What did you do yesterday?",
"{אֶתְמוֹל|etmol|yesterday} {הָיִיתִי|hayiti|I was} {בַּבַּיִת|babayit|at home}.",
"Yesterday I was at home."
],
[
"{אֵיפֹה|eifo|where} {הָיִיתָ|hayita|you were (to a man)} {אֶתְמוֹל|etmol|yesterday}? // {אֵיפֹה|eifo|where} {הָיִית|hayit|you were (to a woman)} {אֶתְמוֹל|etmol|yesterday}?",
"Where were you yesterday?",
"{הָיִיתִי|hayiti|I was} {בְּ|be|in}…",
"I was in…"
],
[
"{מָה|ma|what} {דָּוִד|david|David} {עָשָׂה|asa|he did} {אֶתְמוֹל|etmol|yesterday}?",
"What did David do yesterday?",
"{הוּא|hu|he} {רָאָה|ra'a|he saw} {סֶרֶט|seret|a movie} {עִם|im|with} {דָּנָה|dana|Dana}.",
"He saw a movie with Dana."
],
[
"{אֵיפֹה|eifo|where} {מִיכַל|michal|Michal} {הָיְתָה|hayta|she was}?",
"Where was Michal?",
"{הִיא|hi|she} {הָיְתָה|hayta|she was} {בַּבַּיִת|babayit|at home}.",
"She was at home."
],
[
"{מָה|ma|what} {קָנִיתָ|kanita|you bought (to a man)} {אֶתְמוֹל|etmol|yesterday}? // {מָה|ma|what} {קָנִית|kanit|you bought (to a woman)} {אֶתְמוֹל|etmol|yesterday}?",
"What did you buy yesterday?",
"{קָנִיתִי|kaniti|I bought} {לֶחֶם|lechem|bread} {וְמִיץ|vemits|and juice}.",
"I bought bread and juice."
],
[
"{רָאִיתָ|ra'ita|you saw (to a man)} {סֶרֶט|seret|a movie} {אֶתְמוֹל|etmol|yesterday}? // {רָאִית|ra'it|you saw (to a woman)} {סֶרֶט|seret|a movie} {אֶתְמוֹל|etmol|yesterday}?",
"Did you see a movie yesterday?",
"{לֹא|lo|no, not}, {לֹא|lo|no, not} {רָאִיתִי|ra'iti|I saw} {סֶרֶט|seret|a movie}.",
"No, I didn't see a movie."
],
[
"{מָה|ma|what} {שָׁתִיתָ|shatita|you drank (to a man)} {בַּבֹּקֶר|baboker|in the morning}? // {מָה|ma|what} {שָׁתִית|shatit|you drank (to a woman)} {בַּבֹּקֶר|baboker|in the morning}?",
"What did you drink in the morning?",
"{שָׁתִיתִי|shatiti|I drank} {קָפֶה|kafe|coffee}.",
"I drank coffee."
],
[
"{הָיָה|haya|was, it was} {טוֹב|tov|good, well}?",
"Was it good?",
"{כֵּן|ken|yes}, {הָיָה|haya|was, it was} {מְצוּיָּן|metsuyan|excellent, great}!",
"Yes, it was great!"
]
],
"s": [
[
"What did you do yesterday?",
"{מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {אֶתְמוֹל|etmol|yesterday}?"
],
[
"Where were you?",
"{אֵיפֹה|eifo|where} {הָיִיתָ|hayita|you were (to a man)}?"
],
[
"Was it good?",
"{הָיָה|haya|was, it was} {טוֹב|tov|good, well}?"
]
],
"x": [
[
"Yesterday I was at home.",
"{אֶתְמוֹל|etmol|yesterday} {הָיִיתִי|hayiti|I was} {בַּבַּיִת|babayit|at home}."
],
[
"I saw a movie.",
"{רָאִיתִי|ra'iti|I saw} {סֶרֶט|seret|a movie}."
],
[
"I bought bread and water.",
"{קָנִיתִי|kaniti|I bought} {לֶחֶם|lechem|bread} {וְמַיִם|vemayim|and water}."
],
[
"It was very good.",
"{הָיָה|haya|was, it was} {טוֹב|tov|good, well} {מְאוֹד|me'od|very}."
],
[
"Today I didn't drink coffee.",
"{הַיּוֹם|hayom|today} {לֹא|lo|no, not} {שָׁתִיתִי|shatiti|I drank} {קָפֶה|kafe|coffee}."
]
]
},
{
"n": 14,
"id": "sp14",
"u": 2,
"t": "This, the, big and small",
"he": "זה, זאת, ה־",
"sub": "Point at things, say “the”, and describe them.",
"tb": [],
"cj": [],
"w": [
[
"זֹאת","zot",
"this (for a feminine word)"
],
[
"אֵלֶּה","ele",
"these"
],
[
"הַ","ha",
"the"
],
[
"גָּדוֹל","gadol",
"big (masculine)"
],
[
"קָטָן","katan",
"small (masculine)"
],
[
"חָדָשׁ","chadash",
"new (masculine)"
],
[
"יָפֶה","yafe",
"beautiful, nice (masculine)"
],
[
"בַּיִת","bayit",
"a house"
],
[
"דִּירָה","dira",
"an apartment"
],
[
"עִיר","ir",
"a city"
],
[
"חֶדֶר","cheder",
"a room"
]
],
"p": [
"<span class=bkin dir=rtl>{זֶה|ze|this, it}</span> for a masculine thing, <span class=bkin dir=rtl>{זֹאת|zot|this (for a feminine word)}</span> for a feminine thing, <span class=bkin dir=rtl>{אֵלֶּה|ele|these}</span> for more than one: <span class=bkin dir=rtl>{זֶה|ze|this, it} {בַּיִת|bayit|a house}.</span> <span class=bkin dir=rtl>{זֹאת|zot|this (for a feminine word)} {דִּירָה|dira|an apartment}.</span>",
"<span class=bkin dir=rtl>{הַ|ha|the}</span> at the front of a word means <b>the</b>: <span class=bkin dir=rtl>{בַּיִת|bayit|a house}</span> → <span class=bkin dir=rtl>{הַבַּיִת|habayit|the house}</span>.",
"A describing word comes <b>after</b> the noun, and takes its endings, like a verb: <span class=bkin dir=rtl>{בַּיִת|bayit|a house} {גָּדוֹל|gadol|big (masculine)}</span>, <span class=bkin dir=rtl>{דִּירָה|dira|an apartment} {גְּדוֹלָה|gdola|big (feminine)}</span>, <span class=bkin dir=rtl>{מוֹרִים|morim|teachers (men, or a group)} {טוֹבִים|tovim|good (plural)}</span>. <span class=bkin dir=rtl>{עִיר|ir|a city}</span> is feminine, though it has no ending: <span class=bkin dir=rtl>{עִיר|ir|a city} {גְּדוֹלָה|gdola|big (feminine)}</span>.",
"With <b>the</b>, both words get <span class=bkin dir=rtl>{הַ|ha|the}</span>: <span class=bkin dir=rtl>{הַבַּיִת|habayit|the house} {הַגָּדוֹל|hagadol|the big (masculine)}</span> = the big house. Without the second <span class=bkin dir=rtl>{הַ|ha|the}</span>, it's a sentence: <span class=bkin dir=rtl>{הַבַּיִת|habayit|the house} {גָּדוֹל|gadol|big (masculine)}.</span> = The house is big.",
"<b>In a</b> or <b>in the</b>? When <span class=bkin dir=rtl>{בְּ|be|in}</span> meets <span class=bkin dir=rtl>{הַ|ha|the}</span>, the ה disappears and its <b>a</b> sound stays: <span class=bkin dir=rtl>{בְּבַיִת|bebayit|in a house}</span> = in a house. <span class=bkin dir=rtl>{בַּבַּיִת|babayit|at home}</span> = in the house.",
"The same with <span class=bkin dir=rtl>{לְ|le|to}</span>: <span class=bkin dir=rtl>{לְדִירָה|ledira|to an apartment}</span> = to an apartment. <span class=bkin dir=rtl>{לַדִּירָה|ladira|to the apartment}</span> = to the apartment. So <b>be-</b>, <b>le-</b> = a, and <b>ba-</b>, <b>la-</b> = the.",
"<span class=bkin dir=rtl>{מִ|mi|from}</span> keeps the ה: <span class=bkin dir=rtl>{מֵהַבַּיִת|mehabayit|from the house}</span> = from the house."
],
"d": [
[
"דנה",
"{מִיכַל|michal|Michal}, {זֹאת|zot|this (for a feminine word)} {הַדִּירָה|hadira|the apartment} {הַחֲדָשָׁה|hachadasha|the new (feminine)}?",
"Michal, is this the new apartment?"
],
[
"מיכל",
"{כֵּן|ken|yes}! {הִיא|hi|she} {קְטַנָּה|ktana|small (feminine)}, {אֲבָל|aval|but} {יָפָה|yafa|beautiful, nice (feminine)} {מְאוֹד|me'od|very}.",
"Yes! It's small, but very nice."
],
[
"דנה",
"{וְזֶה|veze|and this}?",
"And this?"
],
[
"מיכל",
"{זֶה|ze|this, it} {הַחֶדֶר|hacheder|the room}. {הוּא|hu|he} {קָטָן|katan|small (masculine)}.",
"This is the room. It's small."
],
[
"דנה",
"{וְהָעִיר|veha'ir|and the city} {יָפָה|yafa|beautiful, nice (feminine)}?",
"And is the city nice?"
],
[
"מיכל",
"{כֵּן|ken|yes}, {זֹאת|zot|this (for a feminine word)} {עִיר|ir|a city} {קְטַנָּה|ktana|small (feminine)} {וְיָפָה|veyafa|and beautiful, nice (feminine)}.",
"Yes, it's a small, nice city."
]
],
"q": [
[
"{זֶה|ze|this, it} {בַּיִת|bayit|a house} {אוֹ|o|or} {דִּירָה|dira|an apartment}?",
"Is this a house or an apartment?",
"{זֹאת|zot|this (for a feminine word)} {דִּירָה|dira|an apartment}.",
"It's an apartment."
],
[
"{הַדִּירָה|hadira|the apartment} {גְּדוֹלָה|gdola|big (feminine)}?",
"Is the apartment big?",
"{לֹא|lo|no, not}, {הַדִּירָה|hadira|the apartment} {קְטַנָּה|ktana|small (feminine)}, {אֲבָל|aval|but} {הִיא|hi|she} {יָפָה|yafa|beautiful, nice (feminine)}.",
"No, the apartment is small, but it's nice."
],
[
"{אַתָּה|ata|you (to a man)} {גָּר|gar|live, lives (a man)} {בְּבַיִת|bebayit|in a house} {אוֹ|o|or} {בְּדִירָה|bedira|in an apartment}? // {אַתְּ|at|you (to a woman)} {גָּרָה|gara|live, lives (a woman)} {בְּבַיִת|bebayit|in a house} {אוֹ|o|or} {בְּדִירָה|bedira|in an apartment}?",
"Do you live in a house or an apartment?",
"{אֲנִי|ani|I} {גָּר|gar|live, lives (a man)} {בְּדִירָה|bedira|in an apartment}. // {אֲנִי|ani|I} {גָּרָה|gara|live, lives (a woman)} {בְּדִירָה|bedira|in an apartment}.",
"I live in an apartment."
],
[
"{תֵּל|tel|Tel} {אָבִיב|aviv|Aviv} {עִיר|ir|a city} {גְּדוֹלָה|gdola|big (feminine)}?",
"Is Tel Aviv a big city?",
"{כֵּן|ken|yes}, {תֵּל|tel|Tel} {אָבִיב|aviv|Aviv} {עִיר|ir|a city} {גְּדוֹלָה|gdola|big (feminine)}.",
"Yes, Tel Aviv is a big city."
],
[
"{הַחֶדֶר|hacheder|the room} {גָּדוֹל|gadol|big (masculine)} {אוֹ|o|or} {קָטָן|katan|small (masculine)}?",
"Is the room big or small?",
"{הַחֶדֶר|hacheder|the room} {קָטָן|katan|small (masculine)}.",
"The room is small."
],
[
"{הַבַּיִת|habayit|the house} {חָדָשׁ|chadash|new (masculine)}?",
"Is the house new?",
"{לֹא|lo|no, not}, {הַבַּיִת|habayit|the house} {לֹא|lo|no, not} {חָדָשׁ|chadash|new (masculine)}, {אֲבָל|aval|but} {הוּא|hu|he} {יָפֶה|yafe|beautiful, nice (masculine)}.",
"No, the house isn't new, but it's nice."
],
[
"{מִי|mi|who} {אֵלֶּה|ele|these}?",
"Who are these?",
"{אֵלֶּה|ele|these} {דָּוִד|david|David} {וְדָנָה|vedana|and Dana}.",
"These are David and Dana."
],
[
"{מִיכַל|michal|Michal} {מוֹרָה|mora|a teacher (a woman)} {טוֹבָה|tova|good (feminine)}?",
"Is Michal a good teacher?",
"{כֵּן|ken|yes}, {הִיא|hi|she} {מוֹרָה|mora|a teacher (a woman)} {טוֹבָה|tova|good (feminine)} {מְאוֹד|me'od|very}.",
"Yes, she's a very good teacher."
]
],
"s": [
[
"Is the apartment big?",
"{הַדִּירָה|hadira|the apartment} {גְּדוֹלָה|gdola|big (feminine)}?"
],
[
"Is this a new house?",
"{זֶה|ze|this, it} {בַּיִת|bayit|a house} {חָדָשׁ|chadash|new (masculine)}?"
],
[
"Who are these?",
"{מִי|mi|who} {אֵלֶּה|ele|these}?"
]
],
"x": [
[
"This is a small city.",
"{זֹאת|zot|this (for a feminine word)} {עִיר|ir|a city} {קְטַנָּה|ktana|small (feminine)}."
],
[
"The big house is beautiful.",
"{הַבַּיִת|habayit|the house} {הַגָּדוֹל|hagadol|the big (masculine)} {יָפֶה|yafe|beautiful, nice (masculine)}."
],
[
"I live in a new apartment.",
"{אֲנִי|ani|I} {גָּר|gar|live, lives (a man)} {בְּדִירָה|bedira|in an apartment} {חֲדָשָׁה|chadasha|new (feminine)}. // {אֲנִי|ani|I} {גָּרָה|gara|live, lives (a woman)} {בְּדִירָה|bedira|in an apartment} {חֲדָשָׁה|chadasha|new (feminine)}."
],
[
"These are good teachers.",
"{אֵלֶּה|ele|these} {מוֹרִים|morim|teachers (men, or a group)} {טוֹבִים|tovim|good (plural)}."
],
[
"The room is big.",
"{הַחֶדֶר|hacheder|the room} {גָּדוֹל|gadol|big (masculine)}."
]
]
},
{
"n": 15,
"id": "sp15",
"u": 2,
"t": "There is, there isn't",
"he": "יש ואין",
"sub": "Say what there is around you.",
"tb": [],
"cj": [],
"w": [
[
"יֵשׁ","yesh",
"there is, there are"
],
[
"אֵין","ein",
"there isn't, there aren't"
],
[
"חֲנוּת","chanut",
"a shop"
],
[
"פַּארְק","park",
"a park"
],
[
"מִסְעָדָה","mis'ada",
"a restaurant"
],
[
"יָם","yam",
"sea"
],
[
"לְיַד","leyad",
"near, next to"
],
[
"הַרְבֵּה","harbe",
"a lot of, many"
],
[
"שָׁם","sham",
"there"
]
],
"p": [
"<span class=bkin dir=rtl>{יֵשׁ|yesh|there is, there are}</span> = there is, there are. <span class=bkin dir=rtl>{אֵין|ein|there isn't, there aren't}</span> = there isn't, there aren't. They never change: <span class=bkin dir=rtl>{יֵשׁ|yesh|there is, there are} {פַּארְק|park|a park}.</span> <span class=bkin dir=rtl>{אֵין|ein|there isn't, there aren't} {יָם|yam|sea}.</span>",
"<span class=bkin dir=rtl>{לְיַד|leyad|near, next to}</span> = near, next to: <span class=bkin dir=rtl>{לְיַד|leyad|near, next to} {הַבַּיִת|habayit|the house}</span>.",
"<span class=bkin dir=rtl>{הַרְבֵּה|harbe|a lot of, many}</span> = a lot of, many. It comes before the noun: <span class=bkin dir=rtl>{הַרְבֵּה|harbe|a lot of, many} {חֲנֻיּוֹת|chanuyot|shops}</span>."
],
"d": [
[
"דנה",
"{יוֹסִי|yosi|Yossi}, {מָה|ma|what} {יֵשׁ|yesh|there is, there are} {לְיַד|leyad|near, next to} {הַדִּירָה|hadira|the apartment}?",
"Yossi, what is there near the apartment?"
],
[
"יוסי",
"{יֵשׁ|yesh|there is, there are} {פַּארְק|park|a park} {גָּדוֹל|gadol|big (masculine)} {וְהַרְבֵּה|veharbe|and a lot of, many} {חֲנֻיּוֹת|chanuyot|shops}.",
"There's a big park and a lot of shops."
],
[
"דנה",
"{יֵשׁ|yesh|there is, there are} {גַּם|gam|also, too} {מִסְעָדָה|mis'ada|a restaurant}?",
"Is there a restaurant too?"
],
[
"יוסי",
"{כֵּן|ken|yes}, {יֵשׁ|yesh|there is, there are} {מִסְעָדָה|mis'ada|a restaurant} {טוֹבָה|tova|good (feminine)} {מְאוֹד|me'od|very}. {אֲבָל|aval|but} {אֵין|ein|there isn't, there aren't} {יָם|yam|sea}.",
"Yes, there's a very good restaurant. But there's no sea."
],
[
"דנה",
"{כֵּן|ken|yes}, {בִּירוּשָׁלַיִם|birushalayim|in Jerusalem} {אֵין|ein|there isn't, there aren't} {יָם|yam|sea}!",
"Right, there's no sea in Jerusalem!"
]
],
"q": [
[
"{יֵשׁ|yesh|there is, there are} {פַּארְק|park|a park} {לְיַד|leyad|near, next to} {הַבַּיִת|habayit|the house}?",
"Is there a park near the house?",
"{כֵּן|ken|yes}, {יֵשׁ|yesh|there is, there are} {פַּארְק|park|a park} {גָּדוֹל|gadol|big (masculine)}.",
"Yes, there's a big park."
],
[
"{מָה|ma|what} {יֵשׁ|yesh|there is, there are} {לְיַד|leyad|near, next to} {הַדִּירָה|hadira|the apartment}?",
"What is there near the apartment?",
"{יֵשׁ|yesh|there is, there are} {פַּארְק|park|a park} {וְהַרְבֵּה|veharbe|and a lot of, many} {חֲנֻיּוֹת|chanuyot|shops}.",
"There's a park and a lot of shops."
],
[
"{יֵשׁ|yesh|there is, there are} {יָם|yam|sea} {בִּירוּשָׁלַיִם|birushalayim|in Jerusalem}?",
"Is there a sea in Jerusalem?",
"{לֹא|lo|no, not}, {בִּירוּשָׁלַיִם|birushalayim|in Jerusalem} {אֵין|ein|there isn't, there aren't} {יָם|yam|sea}.",
"No, there's no sea in Jerusalem."
],
[
"{יֵשׁ|yesh|there is, there are} {יָם|yam|sea} {בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv}?",
"Is there a sea in Tel Aviv?",
"{כֵּן|ken|yes}, {בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv} {יֵשׁ|yesh|there is, there are} {יָם|yam|sea}.",
"Yes, there's a sea in Tel Aviv."
],
[
"{יֵשׁ|yesh|there is, there are} {פֹּה|po|here} {מִסְעָדָה|mis'ada|a restaurant} {טוֹבָה|tova|good (feminine)}?",
"Is there a good restaurant here?",
"{כֵּן|ken|yes}, {יֵשׁ|yesh|there is, there are} {מִסְעָדָה|mis'ada|a restaurant} {טוֹבָה|tova|good (feminine)} {שָׁם|sham|there}.",
"Yes, there's a good restaurant there."
],
[
"{מָה|ma|what} {יֵשׁ|yesh|there is, there are} {בָּעִיר|ba'ir|in the city}?",
"What is there in the city?",
"{יֵשׁ|yesh|there is, there are} {הַרְבֵּה|harbe|a lot of, many} {חֲנֻיּוֹת|chanuyot|shops} {וְמִסְעָדוֹת|vemis'adot|and restaurants}.",
"There are a lot of shops and restaurants."
],
[
"{יֵשׁ|yesh|there is, there are} {קָפֶה|kafe|coffee}?",
"Is there coffee?",
"{לֹא|lo|no, not}, {אֵין|ein|there isn't, there aren't} {קָפֶה|kafe|coffee}. {יֵשׁ|yesh|there is, there are} {תֵּה|te|tea}.",
"No, there's no coffee. There's tea."
],
[
"{אֵיפֹה|eifo|where} {יֵשׁ|yesh|there is, there are} {חֲנוּת|chanut|a shop}?",
"Where is there a shop?",
"{יֵשׁ|yesh|there is, there are} {חֲנוּת|chanut|a shop} {לְיַד|leyad|near, next to} {הַפַּארְק|hapark|the park}.",
"There's a shop next to the park."
]
],
"s": [
[
"Is there a park here?",
"{יֵשׁ|yesh|there is, there are} {פֹּה|po|here} {פַּארְק|park|a park}?"
],
[
"What is there near the house?",
"{מָה|ma|what} {יֵשׁ|yesh|there is, there are} {לְיַד|leyad|near, next to} {הַבַּיִת|habayit|the house}?"
],
[
"Is there coffee?",
"{יֵשׁ|yesh|there is, there are} {קָפֶה|kafe|coffee}?"
]
],
"x": [
[
"There's no sea in Jerusalem.",
"{בִּירוּשָׁלַיִם|birushalayim|in Jerusalem} {אֵין|ein|there isn't, there aren't} {יָם|yam|sea}."
],
[
"There are a lot of shops here.",
"{יֵשׁ|yesh|there is, there are} {פֹּה|po|here} {הַרְבֵּה|harbe|a lot of, many} {חֲנֻיּוֹת|chanuyot|shops}."
],
[
"The restaurant is next to the park.",
"{הַמִּסְעָדָה|hamis'ada|the restaurant} {לְיַד|leyad|near, next to} {הַפַּארְק|hapark|the park}."
],
[
"There's a big park there.",
"{יֵשׁ|yesh|there is, there are} {שָׁם|sham|there} {פַּארְק|park|a park} {גָּדוֹל|gadol|big (masculine)}."
]
]
},
{
"n": 16,
"id": "sp16",
"u": 2,
"t": "I have",
"he": "יש לי",
"sub": "Hebrew has no verb “to have”. Here is how Israelis say it.",
"tb": [
{
"inf": "{לְ|le|to}",
"root": "to, for",
"f": [
"{לִי|li|to me · יֵשׁ לִי = I have}",
"{לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have}",
"{לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have}",
"{לוֹ|lo|to him · יֵשׁ לוֹ = he has}",
"{לָהּ|la|to her · יֵשׁ לָהּ = she has}",
"{לָנוּ|lanu|to us · יֵשׁ לָנוּ = we have}",
"{לָכֶם|lachem|to you (to men, or a group) · יֵשׁ לָכֶם = you have}",
"{לָכֶן|lachen|to you (to women)}",
"{לָהֶם|lahem|to them (men, or a group) · יֵשׁ לָהֶם = they have}",
"{לָהֶן|lahen|to them (women)}"
],
"k": "x"
}
],
"cj": [
[
"{לְ|le|to} · {אֲנִי|ani|I}",
"{לִי|li|to me · יֵשׁ לִי = I have}"
],
[
"{לְ|le|to} · {הִיא|hi|she}",
"{לָהּ|la|to her · יֵשׁ לָהּ = she has}"
],
[
"{לְ|le|to} · {אֲנַחְנוּ|anachnu|we}",
"{לָנוּ|lanu|to us · יֵשׁ לָנוּ = we have}"
],
[
"{לְ|le|to} · {הוּא|hu|he}",
"{לוֹ|lo|to him · יֵשׁ לוֹ = he has}"
],
[
"{לְ|le|to} · {אַתְּ|at|you (to a woman)}",
"{לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have}"
],
[
"{לְ|le|to} · {הֵם|hem|they (men, or a group)}",
"{לָהֶם|lahem|to them (men, or a group) · יֵשׁ לָהֶם = they have}"
]
],
"w": [
[
"לִי","li",
"to me · יֵשׁ לִי = I have"
],
[
"לְךָ","lecha",
"to you (to a man) · יֵשׁ לְךָ = you have"
],
[
"לָךְ","lach",
"to you (to a woman) · יֵשׁ לָךְ = you have"
],
[
"לוֹ","lo",
"to him · יֵשׁ לוֹ = he has"
],
[
"לָהּ","la",
"to her · יֵשׁ לָהּ = she has"
],
[
"זְמַן","zman",
"time"
],
[
"אָח","ach",
"a brother"
],
[
"אָחוֹת","achot",
"a sister"
],
[
"לָמָּה","lama",
"why"
],
[
"כִּי","ki",
"because"
]
],
"p": [
"Hebrew has no verb <i>to have</i>. You say “there is to me”: <span class=bkin dir=rtl>{יֵשׁ|yesh|there is, there are} {לִי|li|to me · יֵשׁ לִי = I have}</span> = I have. <span class=bkin dir=rtl>{אֵין|ein|there isn't, there aren't} {לִי|li|to me · יֵשׁ לִי = I have}</span> = I don't have.",
"<span class=bkin dir=rtl>{לְ|le|to}</span> (to) takes an ending for each person: <span class=bkin dir=rtl>{לִי|li|to me · יֵשׁ לִי = I have}</span> <span class=bkin dir=rtl>{לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have}</span> <span class=bkin dir=rtl>{לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have}</span> <span class=bkin dir=rtl>{לוֹ|lo|to him · יֵשׁ לוֹ = he has}</span> <span class=bkin dir=rtl>{לָהּ|la|to her · יֵשׁ לָהּ = she has}</span> <span class=bkin dir=rtl>{לָנוּ|lanu|to us · יֵשׁ לָנוּ = we have}</span> <span class=bkin dir=rtl>{לָכֶם|lachem|to you (to men, or a group) · יֵשׁ לָכֶם = you have}</span> <span class=bkin dir=rtl>{לָכֶן|lachen|to you (to women)}</span> <span class=bkin dir=rtl>{לָהֶם|lahem|to them (men, or a group) · יֵשׁ לָהֶם = they have}</span> <span class=bkin dir=rtl>{לָהֶן|lahen|to them (women)}</span>.",
"With a name, <span class=bkin dir=rtl>{לְ|le|to}</span> sticks to the name: <span class=bkin dir=rtl>{יֵשׁ|yesh|there is, there are} {לְדָנָה|ledana|to Dana} {אָח|ach|a brother}.</span> = Dana has a brother.",
"<span class=bkin dir=rtl>{לָמָּה|lama|why}?</span> = why? <span class=bkin dir=rtl>{כִּי|ki|because}</span> = because."
],
"d": [
[
"מיכל",
"{דָּוִד|david|David}, {יֵשׁ|yesh|there is, there are} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {זְמַן|zman|time} {עַכְשָׁיו|achshav|now}?",
"David, do you have time now?"
],
[
"דוד",
"{כֵּן|ken|yes}, {יֵשׁ|yesh|there is, there are} {לִי|li|to me · יֵשׁ לִי = I have} {זְמַן|zman|time}. {מָה|ma|what} {נִשְׁמָע|nishma|heard · מָה נִשְׁמָע = what's up?}?",
"Yes, I have time. What's up?"
],
[
"מיכל",
"{יֵשׁ|yesh|there is, there are} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {אָח|ach|a brother}?",
"Do you have a brother?"
],
[
"דוד",
"{כֵּן|ken|yes}, {יֵשׁ|yesh|there is, there are} {לִי|li|to me · יֵשׁ לִי = I have} {אָח|ach|a brother} {וְאָחוֹת|ve'achot|and a sister}. {לָמָּה|lama|why}?",
"Yes, I have a brother and a sister. Why?"
],
[
"מיכל",
"{כִּי|ki|because} {גַּם|gam|also, too} {לִי|li|to me · יֵשׁ לִי = I have} {יֵשׁ|yesh|there is, there are} {אָח|ach|a brother}, {וְהוּא|vehu|and he} {רוֹצֶה|rotse|want, wants (a man)} {לִלְמוֹד|lilmod|to learn, to study} {אַנְגְלִית|anglit|English}!",
"Because I have a brother too, and he wants to learn English!"
]
],
"q": [
[
"{יֵשׁ|yesh|there is, there are} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {אָח|ach|a brother}? // {יֵשׁ|yesh|there is, there are} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have} {אָח|ach|a brother}?",
"Do you have a brother?",
"{כֵּן|ken|yes}, {יֵשׁ|yesh|there is, there are} {לִי|li|to me · יֵשׁ לִי = I have} {אָח|ach|a brother}. // {לֹא|lo|no, not}, {אֵין|ein|there isn't, there aren't} {לִי|li|to me · יֵשׁ לִי = I have} {אָח|ach|a brother}.",
"Yes, I have a brother. / No, I don't have a brother."
],
[
"{יֵשׁ|yesh|there is, there are} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {זְמַן|zman|time} {עַכְשָׁיו|achshav|now}? // {יֵשׁ|yesh|there is, there are} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have} {זְמַן|zman|time} {עַכְשָׁיו|achshav|now}?",
"Do you have time now?",
"{כֵּן|ken|yes}, {יֵשׁ|yesh|there is, there are} {לִי|li|to me · יֵשׁ לִי = I have} {זְמַן|zman|time}.",
"Yes, I have time."
],
[
"{יֵשׁ|yesh|there is, there are} {לְדָוִד|ledavid|to David} {אָחוֹת|achot|a sister}?",
"Does David have a sister?",
"{כֵּן|ken|yes}, {יֵשׁ|yesh|there is, there are} {לוֹ|lo|to him · יֵשׁ לוֹ = he has} {אָח|ach|a brother} {וְאָחוֹת|ve'achot|and a sister}.",
"Yes, he has a brother and a sister."
],
[
"{יֵשׁ|yesh|there is, there are} {לְמִיכַל|lemichal|to Michal} {אָח|ach|a brother}?",
"Does Michal have a brother?",
"{כֵּן|ken|yes}, {יֵשׁ|yesh|there is, there are} {לָהּ|la|to her · יֵשׁ לָהּ = she has} {אָח|ach|a brother}.",
"Yes, she has a brother."
],
[
"{לָמָּה|lama|why} {אַתָּה|ata|you (to a man)} {לוֹמֵד|lomed|learn, study (a man)} {עִבְרִית|ivrit|Hebrew}? // {לָמָּה|lama|why} {אַתְּ|at|you (to a woman)} {לוֹמֶדֶת|lomedet|learn, study (a woman)} {עִבְרִית|ivrit|Hebrew}?",
"Why are you learning Hebrew?",
"{כִּי|ki|because} {אֲנִי|ani|I} {רוֹצֶה|rotse|want, wants (a man)} {לָגוּר|lagur|to live} {בְּיִשְׂרָאֵל|beyisra'el|in Israel}. // {כִּי|ki|because} {אֲנִי|ani|I} {רוֹצָה|rotsa|want, wants (a woman)} {לָגוּר|lagur|to live} {בְּיִשְׂרָאֵל|beyisra'el|in Israel}.",
"Because I want to live in Israel."
],
[
"{יֵשׁ|yesh|there is, there are} {לָכֶם|lachem|to you (to men, or a group) · יֵשׁ לָכֶם = you have} {זְמַן|zman|time} {מָחָר|machar|tomorrow}?",
"Do you (all) have time tomorrow?",
"{לֹא|lo|no, not}, {מָחָר|machar|tomorrow} {אֵין|ein|there isn't, there aren't} {לָנוּ|lanu|to us · יֵשׁ לָנוּ = we have} {זְמַן|zman|time}.",
"No, tomorrow we don't have time."
],
[
"{לָמָּה|lama|why} {אֵין|ein|there isn't, there aren't} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {זְמַן|zman|time}? // {לָמָּה|lama|why} {אֵין|ein|there isn't, there aren't} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have} {זְמַן|zman|time}?",
"Why don't you have time?",
"{כִּי|ki|because} {אֲנִי|ani|I} {לוֹמֵד|lomed|learn, study (a man)} {עִבְרִית|ivrit|Hebrew}! // {כִּי|ki|because} {אֲנִי|ani|I} {לוֹמֶדֶת|lomedet|learn, study (a woman)} {עִבְרִית|ivrit|Hebrew}!",
"Because I'm learning Hebrew!"
],
[
"{יֵשׁ|yesh|there is, there are} {לָהֶם|lahem|to them (men, or a group) · יֵשׁ לָהֶם = they have} {קָפֶה|kafe|coffee}?",
"Do they have coffee?",
"{כֵּן|ken|yes}, {יֵשׁ|yesh|there is, there are} {לָהֶם|lahem|to them (men, or a group) · יֵשׁ לָהֶם = they have} {קָפֶה|kafe|coffee} {טוֹב|tov|good, well}.",
"Yes, they have good coffee."
]
],
"s": [
[
"Do you have time?",
"{יֵשׁ|yesh|there is, there are} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {זְמַן|zman|time}?"
],
[
"Do you have a sister?",
"{יֵשׁ|yesh|there is, there are} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {אָחוֹת|achot|a sister}?"
],
[
"Why?",
"{לָמָּה|lama|why}?"
]
],
"x": [
[
"I don't have time now.",
"{אֵין|ein|there isn't, there aren't} {לִי|li|to me · יֵשׁ לִי = I have} {זְמַן|zman|time} {עַכְשָׁיו|achshav|now}."
],
[
"She has a brother and a sister.",
"{יֵשׁ|yesh|there is, there are} {לָהּ|la|to her · יֵשׁ לָהּ = she has} {אָח|ach|a brother} {וְאָחוֹת|ve'achot|and a sister}."
],
[
"We have a lot of time.",
"{יֵשׁ|yesh|there is, there are} {לָנוּ|lanu|to us · יֵשׁ לָנוּ = we have} {הַרְבֵּה|harbe|a lot of, many} {זְמַן|zman|time}."
],
[
"Because I want to speak Hebrew.",
"{כִּי|ki|because} {אֲנִי|ani|I} {רוֹצֶה|rotse|want, wants (a man)} {לְדַבֵּר|ledaber|to speak, to talk} {עִבְרִית|ivrit|Hebrew}. // {כִּי|ki|because} {אֲנִי|ani|I} {רוֹצָה|rotsa|want, wants (a woman)} {לְדַבֵּר|ledaber|to speak, to talk} {עִבְרִית|ivrit|Hebrew}."
]
]
},
{
"n": 17,
"id": "sp17",
"u": 2,
"t": "My family",
"he": "המשפחה שלי",
"sub": "Say whose things are whose: my, your, his, her.",
"tb": [
{
"inf": "{שֶׁל|shel|of, belonging to}",
"root": "of, belonging to",
"f": [
"{שֶׁלִּי|sheli|my, mine}",
"{שֶׁלְּךָ|shelcha|your, yours (to a man)}",
"{שֶׁלָּךְ|shelach|your, yours (to a woman)}",
"{שֶׁלּוֹ|shelo|his}",
"{שֶׁלָּהּ|shela|her, hers}",
"{שֶׁלָּנוּ|shelanu|our, ours}",
"{שֶׁלָּכֶם|shelachem|your, yours (to men, or a group)}",
"{שֶׁלָּכֶן|shelachen|your, yours (to women)}",
"{שֶׁלָּהֶם|shelahem|their, theirs (men, or a group)}",
"{שֶׁלָּהֶן|shelahen|their, theirs (women)}"
],
"k": "x"
}
],
"cj": [
[
"{שֶׁל|shel|of, belonging to} · {אֲנִי|ani|I}",
"{שֶׁלִּי|sheli|my, mine}"
],
[
"{שֶׁל|shel|of, belonging to} · {הוּא|hu|he}",
"{שֶׁלּוֹ|shelo|his}"
],
[
"{שֶׁל|shel|of, belonging to} · {הִיא|hi|she}",
"{שֶׁלָּהּ|shela|her, hers}"
],
[
"{שֶׁל|shel|of, belonging to} · {אֲנַחְנוּ|anachnu|we}",
"{שֶׁלָּנוּ|shelanu|our, ours}"
],
[
"{שֶׁל|shel|of, belonging to} · {אַתָּה|ata|you (to a man)}",
"{שֶׁלְּךָ|shelcha|your, yours (to a man)}"
],
[
"{שֶׁל|shel|of, belonging to} · {הֵם|hem|they (men, or a group)}",
"{שֶׁלָּהֶם|shelahem|their, theirs (men, or a group)}"
]
],
"w": [
[
"שֶׁל","shel",
"of, belonging to"
],
[
"שֶׁלִּי","sheli",
"my, mine"
],
[
"מִשְׁפָּחָה","mishpacha",
"a family"
],
[
"אִמָּא","ima",
"mom, mother"
],
[
"אַבָּא","aba",
"dad, father"
],
[
"הוֹרִים","horim",
"parents"
],
[
"יְלָדִים","yeladim",
"children"
],
[
"בֵּן","ben",
"a son"
],
[
"בַּת","bat",
"a daughter"
]
],
"p": [
"<span class=bkin dir=rtl>{שֶׁל|shel|of, belonging to}</span> = of, belonging to. The thing comes first: <span class=bkin dir=rtl>{הַבַּיִת|habayit|the house} {שֶׁל|shel|of, belonging to} {דָּנָה|dana|Dana}</span> = Dana's house. The thing gets <span class=bkin dir=rtl>{הַ|ha|the}</span>.",
"Like <span class=bkin dir=rtl>{לְ|le|to}</span>, <span class=bkin dir=rtl>{שֶׁל|shel|of, belonging to}</span> takes endings: <span class=bkin dir=rtl>{שֶׁלִּי|sheli|my, mine}</span> <span class=bkin dir=rtl>{שֶׁלְּךָ|shelcha|your, yours (to a man)}</span> <span class=bkin dir=rtl>{שֶׁלָּךְ|shelach|your, yours (to a woman)}</span> <span class=bkin dir=rtl>{שֶׁלּוֹ|shelo|his}</span> <span class=bkin dir=rtl>{שֶׁלָּהּ|shela|her, hers}</span> <span class=bkin dir=rtl>{שֶׁלָּנוּ|shelanu|our, ours}</span> <span class=bkin dir=rtl>{שֶׁלָּכֶם|shelachem|your, yours (to men, or a group)}</span> <span class=bkin dir=rtl>{שֶׁלָּכֶן|shelachen|your, yours (to women)}</span> <span class=bkin dir=rtl>{שֶׁלָּהֶם|shelahem|their, theirs (men, or a group)}</span> <span class=bkin dir=rtl>{שֶׁלָּהֶן|shelahen|their, theirs (women)}</span>: <span class=bkin dir=rtl>{הַמִּשְׁפָּחָה|hamishpacha|the family} {שֶׁלִּי|sheli|my, mine}</span> = my family.",
"With <span class=bkin dir=rtl>{אִמָּא|ima|mom, mother}</span> and <span class=bkin dir=rtl>{אַבָּא|aba|dad, father}</span>, Israelis drop the <span class=bkin dir=rtl>{הַ|ha|the}</span>: <span class=bkin dir=rtl>{אִמָּא|ima|mom, mother} {שֶׁלִּי|sheli|my, mine}</span> = my mom."
],
"d": [
[
"דנה",
"{יוֹסִי|yosi|Yossi}, {זֹאת|zot|this (for a feminine word)} {הַמִּשְׁפָּחָה|hamishpacha|the family} {שֶׁלְּךָ|shelcha|your, yours (to a man)}?",
"Yossi, is this your family?"
],
[
"יוסי",
"{כֵּן|ken|yes}. {זֹאת|zot|this (for a feminine word)} {אִמָּא|ima|mom, mother} {שֶׁלִּי|sheli|my, mine}, {וְזֶה|veze|and this} {אַבָּא|aba|dad, father} {שֶׁלִּי|sheli|my, mine}.",
"Yes. This is my mom, and this is my dad."
],
[
"דנה",
"{וְמִי|vemi|and who} {זֶה|ze|this, it}?",
"And who is this?"
],
[
"יוסי",
"{זֶה|ze|this, it} {הָאָח|ha'ach|the brother} {שֶׁלִּי|sheli|my, mine}, {דָּוִד|david|David}. {וְזֹאת|vezot|and this (for a feminine word)} {הַבַּת|habat|the daughter} {שֶׁלּוֹ|shelo|his}.",
"This is my brother, David. And this is his daughter."
],
[
"דנה",
"{הִיא|hi|she} {יָפָה|yafa|beautiful, nice (feminine)} {מְאוֹד|me'od|very}!",
"She's very pretty!"
],
[
"יוסי",
"{תּוֹדָה|toda|thank you, thanks}! {הַהוֹרִים|hahorim|the parents} {שֶׁלִּי|sheli|my, mine} {גָּרִים|garim|live (men, or a group)} {בְּחֵיפָה|becheifa|in Haifa}.",
"Thanks! My parents live in Haifa."
]
],
"q": [
[
"{אֵיפֹה|eifo|where} {הַהוֹרִים|hahorim|the parents} {שֶׁלְּךָ|shelcha|your, yours (to a man)} {גָּרִים|garim|live (men, or a group)}? // {אֵיפֹה|eifo|where} {הַהוֹרִים|hahorim|the parents} {שֶׁלָּךְ|shelach|your, yours (to a woman)} {גָּרִים|garim|live (men, or a group)}?",
"Where do your parents live?",
"{הַהוֹרִים|hahorim|the parents} {שֶׁלִּי|sheli|my, mine} {גָּרִים|garim|live (men, or a group)} {בְּ|be|in}…",
"My parents live in…"
],
[
"{מִי|mi|who} {זֶה|ze|this, it}?",
"Who is this?",
"{זֶה|ze|this, it} {הָאָח|ha'ach|the brother} {שֶׁל|shel|of, belonging to} {יוֹסִי|yosi|Yossi}.",
"This is Yossi's brother."
],
[
"{אֵיפֹה|eifo|where} {הַהוֹרִים|hahorim|the parents} {שֶׁל|shel|of, belonging to} {יוֹסִי|yosi|Yossi} {גָּרִים|garim|live (men, or a group)}?",
"Where do Yossi's parents live?",
"{הֵם|hem|they (men, or a group)} {גָּרִים|garim|live (men, or a group)} {בְּחֵיפָה|becheifa|in Haifa}.",
"They live in Haifa."
],
[
"{יֵשׁ|yesh|there is, there are} {לְדָוִד|ledavid|to David} {יְלָדִים|yeladim|children}?",
"Does David have children?",
"{כֵּן|ken|yes}, {יֵשׁ|yesh|there is, there are} {לוֹ|lo|to him · יֵשׁ לוֹ = he has} {בַּת|bat|a daughter}.",
"Yes, he has a daughter."
],
[
"{אִמָּא|ima|mom, mother} {שֶׁלְּךָ|shelcha|your, yours (to a man)} {מְדַבֶּרֶת|medaberet|speak, speaks (a woman)} {עִבְרִית|ivrit|Hebrew}? // {אִמָּא|ima|mom, mother} {שֶׁלָּךְ|shelach|your, yours (to a woman)} {מְדַבֶּרֶת|medaberet|speak, speaks (a woman)} {עִבְרִית|ivrit|Hebrew}?",
"Does your mom speak Hebrew?",
"{לֹא|lo|no, not}, {הִיא|hi|she} {מְדַבֶּרֶת|medaberet|speak, speaks (a woman)} {אַנְגְלִית|anglit|English}.",
"No, she speaks English."
],
[
"{הַמִּשְׁפָּחָה|hamishpacha|the family} {שֶׁלְּךָ|shelcha|your, yours (to a man)} {גְּדוֹלָה|gdola|big (feminine)}? // {הַמִּשְׁפָּחָה|hamishpacha|the family} {שֶׁלָּךְ|shelach|your, yours (to a woman)} {גְּדוֹלָה|gdola|big (feminine)}?",
"Is your family big?",
"{לֹא|lo|no, not}, {הַמִּשְׁפָּחָה|hamishpacha|the family} {שֶׁלִּי|sheli|my, mine} {קְטַנָּה|ktana|small (feminine)}.",
"No, my family is small."
],
[
"{זֶה|ze|this, it} {הַבַּיִת|habayit|the house} {שֶׁלָּכֶם|shelachem|your, yours (to men, or a group)}?",
"Is this your (all) house?",
"{כֵּן|ken|yes}, {זֶה|ze|this, it} {הַבַּיִת|habayit|the house} {שֶׁלָּנוּ|shelanu|our, ours}.",
"Yes, this is our house."
],
[
"{מָה|ma|what} {הַיְּלָדִים|hayeladim|the children} {שֶׁלָּהֶם|shelahem|their, theirs (men, or a group)} {עוֹשִׂים|osim|do (men, or a group)}?",
"What are their children doing?",
"{הֵם|hem|they (men, or a group)} {לוֹמְדִים|lomdim|learn, study (men, or a group)}.",
"They're studying."
]
],
"s": [
[
"Is this your family?",
"{זֹאת|zot|this (for a feminine word)} {הַמִּשְׁפָּחָה|hamishpacha|the family} {שֶׁלְּךָ|shelcha|your, yours (to a man)}?"
],
[
"Where do your parents live?",
"{אֵיפֹה|eifo|where} {הַהוֹרִים|hahorim|the parents} {שֶׁלְּךָ|shelcha|your, yours (to a man)} {גָּרִים|garim|live (men, or a group)}?"
],
[
"Do you have children?",
"{יֵשׁ|yesh|there is, there are} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {יְלָדִים|yeladim|children}?"
]
],
"x": [
[
"My mom lives in London.",
"{אִמָּא|ima|mom, mother} {שֶׁלִּי|sheli|my, mine} {גָּרָה|gara|live, lives (a woman)} {בְּלוֹנְדוֹן|belondon|in London}."
],
[
"This is Dana's house.",
"{זֶה|ze|this, it} {הַבַּיִת|habayit|the house} {שֶׁל|shel|of, belonging to} {דָּנָה|dana|Dana}."
],
[
"His daughter speaks Hebrew.",
"{הַבַּת|habat|the daughter} {שֶׁלּוֹ|shelo|his} {מְדַבֶּרֶת|medaberet|speak, speaks (a woman)} {עִבְרִית|ivrit|Hebrew}."
],
[
"Our family is big.",
"{הַמִּשְׁפָּחָה|hamishpacha|the family} {שֶׁלָּנוּ|shelanu|our, ours} {גְּדוֹלָה|gdola|big (feminine)}."
]
]
},
{
"n": 18,
"id": "sp18",
"u": 2,
"t": "How many? Numbers 1 to 10",
"he": "כמה?",
"sub": "Count, and say how many brothers and sisters you have.",
"tb": [],
"cj": [],
"w": [
[
"אַחַת","achat",
"one (feminine; also for counting)"
],
[
"שְׁתַּיִים","shtayim",
"two (for counting)"
],
[
"שָׁלוֹשׁ","shalosh",
"three"
],
[
"אַרְבַּע","arba",
"four"
],
[
"חָמֵשׁ","chamesh",
"five"
],
[
"שֵׁשׁ","shesh",
"six"
],
[
"שֶׁבַע","sheva",
"seven"
],
[
"שְׁמוֹנֶה","shmone",
"eight"
],
[
"תֵּשַׁע","tesha",
"nine"
],
[
"עֶשֶׂר","eser",
"ten"
],
[
"כַּמָּה","kama",
"how many, how much"
]
],
"p": [
"Israelis count with these numbers: <span class=bkin dir=rtl>{אַחַת|achat|one (feminine; also for counting)}</span>, <span class=bkin dir=rtl>{שְׁתַּיִים|shtayim|two (for counting)}</span>, <span class=bkin dir=rtl>{שָׁלוֹשׁ|shalosh|three}</span>… They are also the numbers for prices, phone numbers and the time.",
"<span class=bkin dir=rtl>{כַּמָּה|kama|how many, how much}?</span> = how many? how much?",
"<b>One</b> comes after the noun and matches it: <span class=bkin dir=rtl>{אָח|ach|a brother} {אֶחָד|echad|one (masculine)}</span>, <span class=bkin dir=rtl>{אָחוֹת|achot|a sister} {אַחַת|achat|one (feminine; also for counting)}</span>. <b>Two</b> comes before it: <span class=bkin dir=rtl>{שְׁנֵי|shnei|two (before a masculine word)} {אַחִים|achim|brothers, or brothers and sisters}</span>, <span class=bkin dir=rtl>{שְׁתֵּי|shtei|two (before a feminine word)} {אֲחָיוֹת|achayot|sisters}</span>.",
"From three on, these numbers go with feminine words: <span class=bkin dir=rtl>{שָׁלוֹשׁ|shalosh|three} {אֲחָיוֹת|achayot|sisters}</span>, <span class=bkin dir=rtl>{חָמֵשׁ|chamesh|five} {דִּירוֹת|dirot|apartments}</span>. Masculine words have their own set. It comes in lesson 29."
],
"d": [
[
"מיכל",
"{יוֹסִי|yosi|Yossi}, {כַּמָּה|kama|how many, how much} {אַחִים|achim|brothers, or brothers and sisters} {יֵשׁ|yesh|there is, there are} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have}?",
"Yossi, how many brothers and sisters do you have?"
],
[
"יוסי",
"{יֵשׁ|yesh|there is, there are} {לִי|li|to me · יֵשׁ לִי = I have} {אָח|ach|a brother} {אֶחָד|echad|one (masculine)} {וְשָׁלוֹשׁ|veshalosh|and three} {אֲחָיוֹת|achayot|sisters}.",
"I have one brother and three sisters."
],
[
"מיכל",
"{מִשְׁפָּחָה|mishpacha|a family} {גְּדוֹלָה|gdola|big (feminine)}! {כַּמָּה|kama|how many, how much} {יְלָדִים|yeladim|children} {יֵשׁ|yesh|there is, there are} {לָאָח|la'ach|to the brother} {שֶׁלְּךָ|shelcha|your, yours (to a man)}?",
"A big family! How many children does your brother have?"
],
[
"יוסי",
"{יֵשׁ|yesh|there is, there are} {לוֹ|lo|to him · יֵשׁ לוֹ = he has} {שְׁתֵּי|shtei|two (before a feminine word)} {בָּנוֹת|banot|daughters}.",
"He has two daughters."
],
[
"מיכל",
"{וְלִי|veli|and to me} {יֵשׁ|yesh|there is, there are} {רַק|rak|only, just} {אָח|ach|a brother} {אֶחָד|echad|one (masculine)}.",
"And I have just one brother."
]
],
"q": [
[
"{כַּמָּה|kama|how many, how much} {אַחִים|achim|brothers, or brothers and sisters} {יֵשׁ|yesh|there is, there are} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have}? // {כַּמָּה|kama|how many, how much} {אַחִים|achim|brothers, or brothers and sisters} {יֵשׁ|yesh|there is, there are} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have}?",
"How many brothers and sisters do you have?",
"{יֵשׁ|yesh|there is, there are} {לִי|li|to me · יֵשׁ לִי = I have} {אָח|ach|a brother} {אֶחָד|echad|one (masculine)} {וְאָחוֹת|ve'achot|and a sister} {אַחַת|achat|one (feminine; also for counting)}.",
"I have one brother and one sister."
],
[
"{כַּמָּה|kama|how many, how much} {אֲחָיוֹת|achayot|sisters} {יֵשׁ|yesh|there is, there are} {לְיוֹסִי|leyosi|to Yossi}?",
"How many sisters does Yossi have?",
"{יֵשׁ|yesh|there is, there are} {לוֹ|lo|to him · יֵשׁ לוֹ = he has} {שָׁלוֹשׁ|shalosh|three} {אֲחָיוֹת|achayot|sisters}.",
"He has three sisters."
],
[
"{כַּמָּה|kama|how many, how much} {בָּנוֹת|banot|daughters} {יֵשׁ|yesh|there is, there are} {לָאָח|la'ach|to the brother} {שֶׁל|shel|of, belonging to} {יוֹסִי|yosi|Yossi}?",
"How many daughters does Yossi's brother have?",
"{יֵשׁ|yesh|there is, there are} {לוֹ|lo|to him · יֵשׁ לוֹ = he has} {שְׁתֵּי|shtei|two (before a feminine word)} {בָּנוֹת|banot|daughters}.",
"He has two daughters."
],
[
"{כַּמָּה|kama|how many, how much} {זֶה|ze|this, it}, {שְׁתַּיִים|shtayim|two (for counting)} {וְשָׁלוֹשׁ|veshalosh|and three}?",
"How much is two and three?",
"{חָמֵשׁ|chamesh|five}.",
"Five."
],
[
"{כַּמָּה|kama|how many, how much} {זֶה|ze|this, it}, {אַרְבַּע|arba|four} {וְשֵׁשׁ|veshesh|and six}?",
"How much is four and six?",
"{עֶשֶׂר|eser|ten}.",
"Ten."
],
[
"{כַּמָּה|kama|how many, how much} {זֶה|ze|this, it}, {שֶׁבַע|sheva|seven} {וְאַחַת|ve'achat|and one (feminine; also for counting)}?",
"How much is seven and one?",
"{שְׁמוֹנֶה|shmone|eight}.",
"Eight."
],
[
"{כַּמָּה|kama|how many, how much} {מִסְעָדוֹת|mis'adot|restaurants} {יֵשׁ|yesh|there is, there are} {פֹּה|po|here}?",
"How many restaurants are there here?",
"{יֵשׁ|yesh|there is, there are} {פֹּה|po|here} {שְׁתֵּי|shtei|two (before a feminine word)} {מִסְעָדוֹת|mis'adot|restaurants}.",
"There are two restaurants here."
],
[
"{יֵשׁ|yesh|there is, there are} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have} {אָחוֹת|achot|a sister} {אַחַת|achat|one (feminine; also for counting)}?",
"Do you have one sister? (to a woman)",
"{לֹא|lo|no, not}, {יֵשׁ|yesh|there is, there are} {לִי|li|to me · יֵשׁ לִי = I have} {שְׁתֵּי|shtei|two (before a feminine word)} {אֲחָיוֹת|achayot|sisters}.",
"No, I have two sisters."
]
],
"s": [
[
"How many brothers do you have?",
"{כַּמָּה|kama|how many, how much} {אַחִים|achim|brothers, or brothers and sisters} {יֵשׁ|yesh|there is, there are} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have}?"
],
[
"How many sisters does she have?",
"{כַּמָּה|kama|how many, how much} {אֲחָיוֹת|achayot|sisters} {יֵשׁ|yesh|there is, there are} {לָהּ|la|to her · יֵשׁ לָהּ = she has}?"
],
[
"How much is three and four?",
"{כַּמָּה|kama|how many, how much} {זֶה|ze|this, it}, {שָׁלוֹשׁ|shalosh|three} {וְאַרְבַּע|ve'arba|and four}?"
]
],
"x": [
[
"I have two brothers.",
"{יֵשׁ|yesh|there is, there are} {לִי|li|to me · יֵשׁ לִי = I have} {שְׁנֵי|shnei|two (before a masculine word)} {אַחִים|achim|brothers, or brothers and sisters}."
],
[
"She has one sister.",
"{יֵשׁ|yesh|there is, there are} {לָהּ|la|to her · יֵשׁ לָהּ = she has} {אָחוֹת|achot|a sister} {אַחַת|achat|one (feminine; also for counting)}."
],
[
"There are five shops here.",
"{יֵשׁ|yesh|there is, there are} {פֹּה|po|here} {חָמֵשׁ|chamesh|five} {חֲנֻיּוֹת|chanuyot|shops}."
],
[
"We have three daughters.",
"{יֵשׁ|yesh|there is, there are} {לָנוּ|lanu|to us · יֵשׁ לָנוּ = we have} {שָׁלוֹשׁ|shalosh|three} {בָּנוֹת|banot|daughters}."
],
[
"Nine and one is ten.",
"{תֵּשַׁע|tesha|nine} {וְאַחַת|ve'achat|and one (feminine; also for counting)} {זֶה|ze|this, it} {עֶשֶׂר|eser|ten}."
]
]
},
{
"n": 19,
"id": "sp19",
"u": 2,
"t": "Unit 2 all together",
"he": "הכול ביחד",
"sub": "No new words. A real conversation with everything from Unit 2.",
"tb": [],
"cj": [],
"w": [],
"p": [
"You can now talk about more people, use four verb families, say yesterday's news, describe places, say what you have and whose it is, and count. This lesson mixes it all."
],
"d": [
[
"דנה",
"{שָׁלוֹם|shalom|hello} {יוֹסִי|yosi|Yossi}! {מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {אֶתְמוֹל|etmol|yesterday}?",
"Hi Yossi! What did you do yesterday?"
],
[
"יוסי",
"{הָיִיתִי|hayiti|I was} {בְּחֵיפָה|becheifa|in Haifa}, {עִם|im|with} {הַהוֹרִים|hahorim|the parents} {שֶׁלִּי|sheli|my, mine}.",
"I was in Haifa, with my parents."
],
[
"דנה",
"{יֵשׁ|yesh|there is, there are} {לָהֶם|lahem|to them (men, or a group) · יֵשׁ לָהֶם = they have} {בַּיִת|bayit|a house} {גָּדוֹל|gadol|big (masculine)}?",
"Do they have a big house?"
],
[
"יוסי",
"{לֹא|lo|no, not}, {יֵשׁ|yesh|there is, there are} {לָהֶם|lahem|to them (men, or a group) · יֵשׁ לָהֶם = they have} {דִּירָה|dira|an apartment} {קְטַנָּה|ktana|small (feminine)} {לְיַד|leyad|near, next to} {הַיָּם|hayam|the sea}.",
"No, they have a small apartment near the sea."
],
[
"דנה",
"{יָפֶה|yafe|beautiful, nice (masculine)}! {וְמָה|vema|and what} {עָשִׂיתָ|asita|you did (to a man)} {שָׁם|sham|there}?",
"Nice! And what did you do there?"
],
[
"יוסי",
"{שָׁתִיתִי|shatiti|I drank} {הַרְבֵּה|harbe|a lot of, many} {קָפֶה|kafe|coffee} {עִם|im|with} {אַבָּא|aba|dad, father} {שֶׁלִּי|sheli|my, mine}.",
"I drank a lot of coffee with my dad."
],
[
"דנה",
"{וְמָחָר|vemachar|and tomorrow}? {אַתָּה|ata|you (to a man)} {רוֹצֶה|rotse|want, wants (a man)} {לִרְאוֹת|lir'ot|to see} {סֶרֶט|seret|a movie}?",
"And tomorrow? Do you want to see a movie?"
],
[
"יוסי",
"{מָחָר|machar|tomorrow} {אֵין|ein|there isn't, there aren't} {לִי|li|to me · יֵשׁ לִי = I have} {זְמַן|zman|time}. {אֲנִי|ani|I} {טָס|tas|fly, flies (a man)} {לְלוֹנְדוֹן|lelondon|to London}!",
"Tomorrow I don't have time. I'm flying to London!"
]
],
"q": [
[
"{אֵיפֹה|eifo|where} {יוֹסִי|yosi|Yossi} {הָיָה|haya|was, it was} {אֶתְמוֹל|etmol|yesterday}?",
"Where was Yossi yesterday?",
"{הוּא|hu|he} {הָיָה|haya|was, it was} {בְּחֵיפָה|becheifa|in Haifa}, {עִם|im|with} {הַהוֹרִים|hahorim|the parents} {שֶׁלּוֹ|shelo|his}.",
"He was in Haifa, with his parents."
],
[
"{יֵשׁ|yesh|there is, there are} {לַהוֹרִים|lahorim|to the parents} {שֶׁל|shel|of, belonging to} {יוֹסִי|yosi|Yossi} {בַּיִת|bayit|a house} {גָּדוֹל|gadol|big (masculine)}?",
"Do Yossi's parents have a big house?",
"{לֹא|lo|no, not}, {יֵשׁ|yesh|there is, there are} {לָהֶם|lahem|to them (men, or a group) · יֵשׁ לָהֶם = they have} {דִּירָה|dira|an apartment} {קְטַנָּה|ktana|small (feminine)} {לְיַד|leyad|near, next to} {הַיָּם|hayam|the sea}.",
"No, they have a small apartment near the sea."
],
[
"{לָמָּה|lama|why} {אֵין|ein|there isn't, there aren't} {לְיוֹסִי|leyosi|to Yossi} {זְמַן|zman|time} {מָחָר|machar|tomorrow}?",
"Why doesn't Yossi have time tomorrow?",
"{כִּי|ki|because} {הוּא|hu|he} {טָס|tas|fly, flies (a man)} {לְלוֹנְדוֹן|lelondon|to London}.",
"Because he's flying to London."
],
[
"{מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {אֶתְמוֹל|etmol|yesterday} {בָּעֶרֶב|ba'erev|in the evening}? // {מָה|ma|what} {עָשִׂית|asit|you did (to a woman)} {אֶתְמוֹל|etmol|yesterday} {בָּעֶרֶב|ba'erev|in the evening}?",
"What did you do yesterday evening?",
"{אֶתְמוֹל|etmol|yesterday} {בָּעֶרֶב|ba'erev|in the evening} {רָאִיתִי|ra'iti|I saw} {סֶרֶט|seret|a movie}.",
"Yesterday evening I watched a movie."
],
[
"{כַּמָּה|kama|how many, how much} {חֲדָרִים|chadarim|rooms} {יֵשׁ|yesh|there is, there are} {בַּדִּירָה|badira|in the apartment} {שֶׁלְּךָ|shelcha|your, yours (to a man)}? // {כַּמָּה|kama|how many, how much} {חֲדָרִים|chadarim|rooms} {יֵשׁ|yesh|there is, there are} {בַּדִּירָה|badira|in the apartment} {שֶׁלָּךְ|shelach|your, yours (to a woman)}?",
"How many rooms are there in your apartment?",
"{יֵשׁ|yesh|there is, there are} {שְׁנֵי|shnei|two (before a masculine word)} {חֲדָרִים|chadarim|rooms}.",
"There are two rooms."
],
[
"{מָה|ma|what} {יֵשׁ|yesh|there is, there are} {לְיַד|leyad|near, next to} {הַבַּיִת|habayit|the house} {שֶׁלְּךָ|shelcha|your, yours (to a man)}? // {מָה|ma|what} {יֵשׁ|yesh|there is, there are} {לְיַד|leyad|near, next to} {הַבַּיִת|habayit|the house} {שֶׁלָּךְ|shelach|your, yours (to a woman)}?",
"What is there near your house?",
"{יֵשׁ|yesh|there is, there are} {פַּארְק|park|a park} {וַחֲנוּת|vachanut|and a shop} {קְטַנָּה|ktana|small (feminine)}.",
"There's a park and a small shop."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {שׁוֹתֶה|shote|drink, drinks (a man)} {בַּבֹּקֶר|baboker|in the morning}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {שׁוֹתָה|shota|drink, drinks (a woman)} {בַּבֹּקֶר|baboker|in the morning}?",
"What do you drink in the morning?",
"{בַּבֹּקֶר|baboker|in the morning} {אֲנִי|ani|I} {שׁוֹתֶה|shote|drink, drinks (a man)} {תֵּה|te|tea}. // {בַּבֹּקֶר|baboker|in the morning} {אֲנִי|ani|I} {שׁוֹתָה|shota|drink, drinks (a woman)} {תֵּה|te|tea}.",
"In the morning I drink tea."
],
[
"{אַתֶּם|atem|you (to men, or a group)} {רוֹצִים|rotsim|want (men, or a group)} {לָבוֹא|lavo|to come} {מָחָר|machar|tomorrow}?",
"Do you (all) want to come tomorrow?",
"{כֵּן|ken|yes}, {אֲנַחְנוּ|anachnu|we} {רוֹצִים|rotsim|want (men, or a group)} {לָבוֹא|lavo|to come}!",
"Yes, we want to come!"
]
],
"s": [
[
"What did you do yesterday?",
"{מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {אֶתְמוֹל|etmol|yesterday}?"
],
[
"Is your apartment big?",
"{הַדִּירָה|hadira|the apartment} {שֶׁלְּךָ|shelcha|your, yours (to a man)} {גְּדוֹלָה|gdola|big (feminine)}?"
],
[
"How many children do they have?",
"{כַּמָּה|kama|how many, how much} {יְלָדִים|yeladim|children} {יֵשׁ|yesh|there is, there are} {לָהֶם|lahem|to them (men, or a group) · יֵשׁ לָהֶם = they have}?"
],
[
"When do you get up?",
"{מָתַי|matai|when} {אַתָּה|ata|you (to a man)} {קָם|kam|get up, gets up (a man)}?"
]
],
"x": [
[
"My parents live near the sea.",
"{הַהוֹרִים|hahorim|the parents} {שֶׁלִּי|sheli|my, mine} {גָּרִים|garim|live (men, or a group)} {לְיַד|leyad|near, next to} {הַיָּם|hayam|the sea}."
],
[
"Yesterday I bought bread.",
"{אֶתְמוֹל|etmol|yesterday} {קָנִיתִי|kaniti|I bought} {לֶחֶם|lechem|bread}."
],
[
"We have a small, beautiful apartment.",
"{יֵשׁ|yesh|there is, there are} {לָנוּ|lanu|to us · יֵשׁ לָנוּ = we have} {דִּירָה|dira|an apartment} {קְטַנָּה|ktana|small (feminine)} {וְיָפָה|veyafa|and beautiful, nice (feminine)}."
],
[
"There's no time today!",
"{הַיּוֹם|hayom|today} {אֵין|ein|there isn't, there aren't} {זְמַן|zman|time}!"
],
[
"I want to come too.",
"{גַּם|gam|also, too} {אֲנִי|ani|I} {רוֹצֶה|rotse|want, wants (a man)} {לָבוֹא|lavo|to come}. // {גַּם|gam|also, too} {אֲנִי|ani|I} {רוֹצָה|rotsa|want, wants (a woman)} {לָבוֹא|lavo|to come}."
]
]
},
{
"n": 20,
"id": "sp20",
"u": 3,
"t": "The לומד family",
"he": "כותב, עובד, אוכל, הולך",
"sub": "The biggest verb family. And how to say: I work, I eat, I go.",
"tb": [
{
"inf": "{לִכְתּוֹב|lichtov|to write}",
"root": "כ-ת-ב",
"f": [
"{כּוֹתֵב|kotev|write, writes (a man)}",
"{כּוֹתֶבֶת|kotevet|write, writes (a woman)}",
"{כּוֹתְבִים|kotvim|write (men, or a group)}",
"{כּוֹתְבוֹת|kotvot|write (women)}"
],
"k": "p"
}
],
"cj": [
[
"{לִכְתּוֹב|lichtov|to write} · {הִיא|hi|she}",
"{הִיא|hi|she} {כּוֹתֶבֶת|kotevet|write, writes (a woman)}"
],
[
"{לַעֲבוֹד|la'avod|to work} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {עוֹבְדִים|ovdim|work (men, or a group)}"
],
[
"{לַחְשׁוֹב|lachshov|to think} · {אַתְּ|at|you (to a woman)}",
"{אַתְּ|at|you (to a woman)} {חוֹשֶׁבֶת|choshevet|think, thinks (a woman)}"
],
[
"{לֶאֱכוֹל|le'echol|to eat} · {אֲנַחְנוּ|anachnu|we}",
"{אֲנַחְנוּ|anachnu|we} {אוֹכְלִים|ochlim|eat (men, or a group)}"
],
[
"{לָלֶכֶת|lalechet|to go, to walk} · {הוּא|hu|he}",
"{הוּא|hu|he} {הוֹלֵךְ|holech|go, goes (a man)}"
],
[
"{לָלֶכֶת|lalechet|to go, to walk} · {הֵן|hen|they (women)}",
"{הֵן|hen|they (women)} {הוֹלְכוֹת|holchot|go (women)}"
],
[
"{לָשֶׁבֶת|lashevet|to sit} · {אַתֶּם|atem|you (to men, or a group)}",
"{אַתֶּם|atem|you (to men, or a group)} {יוֹשְׁבִים|yoshvim|sit (men, or a group)}"
],
[
"{לָשֶׁבֶת|lashevet|to sit} · {הִיא|hi|she}",
"{הִיא|hi|she} {יוֹשֶׁבֶת|yoshevet|sit, sits (a woman)}"
],
[
"{לֶאֱכוֹל|le'echol|to eat} · {אֲנִי|ani|I} (a woman)",
"{אֲנִי|ani|I} {אוֹכֶלֶת|ochelet|eat, eats (a woman)}"
],
[
"{לַעֲבוֹד|la'avod|to work} · {אַתָּה|ata|you (to a man)}",
"{אַתָּה|ata|you (to a man)} {עוֹבֵד|oved|work, works (a man)}"
]
],
"w": [
[
"לִכְתּוֹב","lichtov",
"to write"
],
[
"לַעֲבוֹד","la'avod",
"to work"
],
[
"לַחְשׁוֹב","lachshov",
"to think"
],
[
"לֶאֱכוֹל","le'echol",
"to eat"
],
[
"לָלֶכֶת","lalechet",
"to go, to walk"
],
[
"לָשֶׁבֶת","lashevet",
"to sit"
],
[
"סֵפֶר","sefer",
"a book"
],
[
"מַשֶּׁהוּ","mashehu",
"something"
]
],
"p": [
"<span class=bkin dir=rtl>{לוֹמֵד|lomed|learn, study (a man)}</span> belongs to the biggest family. In the present you hear <b>o … e</b>: <span class=bkin dir=rtl>{כּוֹתֵב|kotev|write, writes (a man)}</span>, <span class=bkin dir=rtl>{עוֹבֵד|oved|work, works (a man)}</span>, <span class=bkin dir=rtl>{אוֹכֵל|ochel|eat, eats (a man)}</span>.",
"The four forms: <span class=bkin dir=rtl>{כּוֹתֵב|kotev|write, writes (a man)}</span> (a man), <span class=bkin dir=rtl>{כּוֹתֶבֶת|kotevet|write, writes (a woman)}</span> (a woman, <b>-et</b>), <span class=bkin dir=rtl>{כּוֹתְבִים|kotvim|write (men, or a group)}</span>, <span class=bkin dir=rtl>{כּוֹתְבוֹת|kotvot|write (women)}</span>.",
"Two of them have an odd to-form, but a regular present: <span class=bkin dir=rtl>{לָלֶכֶת|lalechet|to go, to walk}</span> → <span class=bkin dir=rtl>{הוֹלֵךְ|holech|go, goes (a man)}</span>, <span class=bkin dir=rtl>{לָשֶׁבֶת|lashevet|to sit}</span> → <span class=bkin dir=rtl>{יוֹשֵׁב|yoshev|sit, sits (a man)}</span>."
],
"d": [
[
"מיכל",
"{דָּוִד|david|David}, {מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, does (a man)}?",
"David, what are you doing?"
],
[
"דוד",
"{אֲנִי|ani|I} {יוֹשֵׁב|yoshev|sit, sits (a man)} {וְכוֹתֵב|vekotev|and write (a man)}.",
"I'm sitting and writing."
],
[
"מיכל",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {כּוֹתֵב|kotev|write, writes (a man)}?",
"What are you writing?"
],
[
"דוד",
"{אֲנִי|ani|I} {כּוֹתֵב|kotev|write, writes (a man)} {סֵפֶר|sefer|a book} {בְּעִבְרִית|be'ivrit|in Hebrew}!",
"I'm writing a book in Hebrew!"
],
[
"מיכל",
"{מְצוּיָּן|metsuyan|excellent, great}! {אַתָּה|ata|you (to a man)} {רוֹצֶה|rotse|want, wants (a man)} {לֶאֱכוֹל|le'echol|to eat} {מַשֶּׁהוּ|mashehu|something}?",
"Great! Do you want to eat something?"
],
[
"דוד",
"{לֹא|lo|no, not}, {תּוֹדָה|toda|thank you, thanks}. {עַכְשָׁיו|achshav|now} {אֲנִי|ani|I} {לֹא|lo|no, not} {אוֹכֵל|ochel|eat, eats (a man)}. {אֲנִי|ani|I} {חוֹשֵׁב|choshev|think, thinks (a man)}!",
"No, thanks. I'm not eating now. I'm thinking!"
]
],
"q": [
[
"{אַתָּה|ata|you (to a man)} {עוֹבֵד|oved|work, works (a man)}? // {אַתְּ|at|you (to a woman)} {עוֹבֶדֶת|ovedet|work, works (a woman)}?",
"Do you work?",
"{כֵּן|ken|yes}, {אֲנִי|ani|I} {עוֹבֵד|oved|work, works (a man)}. // {כֵּן|ken|yes}, {אֲנִי|ani|I} {עוֹבֶדֶת|ovedet|work, works (a woman)}.",
"Yes, I work."
],
[
"{אֵיפֹה|eifo|where} {אַתָּה|ata|you (to a man)} {עוֹבֵד|oved|work, works (a man)}? // {אֵיפֹה|eifo|where} {אַתְּ|at|you (to a woman)} {עוֹבֶדֶת|ovedet|work, works (a woman)}?",
"Where do you work?",
"{אֲנִי|ani|I} {עוֹבֵד|oved|work, works (a man)} {בְּ|be|in}… // {אֲנִי|ani|I} {עוֹבֶדֶת|ovedet|work, works (a woman)} {בְּ|be|in}…",
"I work in…"
],
[
"{מָה|ma|what} {דָּוִד|david|David} {כּוֹתֵב|kotev|write, writes (a man)}?",
"What is David writing?",
"{הוּא|hu|he} {כּוֹתֵב|kotev|write, writes (a man)} {סֵפֶר|sefer|a book} {בְּעִבְרִית|be'ivrit|in Hebrew}.",
"He's writing a book in Hebrew."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {אוֹכֵל|ochel|eat, eats (a man)} {בַּבֹּקֶר|baboker|in the morning}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {אוֹכֶלֶת|ochelet|eat, eats (a woman)} {בַּבֹּקֶר|baboker|in the morning}?",
"What do you eat in the morning?",
"{אֲנִי|ani|I} {אוֹכֵל|ochel|eat, eats (a man)} {לֶחֶם|lechem|bread}. // {אֲנִי|ani|I} {אוֹכֶלֶת|ochelet|eat, eats (a woman)} {לֶחֶם|lechem|bread}.",
"I eat bread."
],
[
"{אֵיפֹה|eifo|where} {אַתֶּם|atem|you (to men, or a group)} {יוֹשְׁבִים|yoshvim|sit (men, or a group)}?",
"Where are you (all) sitting?",
"{אֲנַחְנוּ|anachnu|we} {יוֹשְׁבִים|yoshvim|sit (men, or a group)} {בַּפַּארְק|bapark|in the park}.",
"We're sitting in the park."
],
[
"{מִי|mi|who} {כּוֹתֵב|kotev|write, writes (a man)} {סֵפֶר|sefer|a book}?",
"Who is writing a book?",
"{דָּוִד|david|David} {כּוֹתֵב|kotev|write, writes (a man)} {סֵפֶר|sefer|a book}.",
"David is writing a book."
],
[
"{אַתָּה|ata|you (to a man)} {הוֹלֵךְ|holech|go, goes (a man)} {עַכְשָׁיו|achshav|now}? // {אַתְּ|at|you (to a woman)} {הוֹלֶכֶת|holechet|go, goes (a woman)} {עַכְשָׁיו|achshav|now}?",
"Are you going now?",
"{כֵּן|ken|yes}, {אֲנִי|ani|I} {הוֹלֵךְ|holech|go, goes (a man)}. // {כֵּן|ken|yes}, {אֲנִי|ani|I} {הוֹלֶכֶת|holechet|go, goes (a woman)}.",
"Yes, I'm going."
],
[
"{הַיְּלָדִים|hayeladim|the children} {אוֹכְלִים|ochlim|eat (men, or a group)}?",
"Are the children eating?",
"{לֹא|lo|no, not}, {הֵם|hem|they (men, or a group)} {יוֹשְׁבִים|yoshvim|sit (men, or a group)} {וְלוֹמְדִים|velomdim|and learn, study (men, or a group)}.",
"No, they're sitting and studying."
]
],
"s": [
[
"Where do you work?",
"{אֵיפֹה|eifo|where} {אַתָּה|ata|you (to a man)} {עוֹבֵד|oved|work, works (a man)}?"
],
[
"What are you eating?",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {אוֹכֵל|ochel|eat, eats (a man)}?"
],
[
"What are you writing?",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {כּוֹתֵב|kotev|write, writes (a man)}?"
]
],
"x": [
[
"I work in Tel Aviv.",
"{אֲנִי|ani|I} {עוֹבֵד|oved|work, works (a man)} {בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv}. // {אֲנִי|ani|I} {עוֹבֶדֶת|ovedet|work, works (a woman)} {בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv}."
],
[
"We're sitting in the park.",
"{אֲנַחְנוּ|anachnu|we} {יוֹשְׁבִים|yoshvim|sit (men, or a group)} {בַּפַּארְק|bapark|in the park}."
],
[
"She's writing a book.",
"{הִיא|hi|she} {כּוֹתֶבֶת|kotevet|write, writes (a woman)} {סֵפֶר|sefer|a book}."
],
[
"They're not eating now.",
"{הֵם|hem|they (men, or a group)} {לֹא|lo|no, not} {אוֹכְלִים|ochlim|eat (men, or a group)} {עַכְשָׁיו|achshav|now}."
],
[
"Do you want to eat something?",
"{אַתָּה|ata|you (to a man)} {רוֹצֶה|rotse|want, wants (a man)} {לֶאֱכוֹל|le'echol|to eat} {מַשֶּׁהוּ|mashehu|something}? // {אַתְּ|at|you (to a woman)} {רוֹצָה|rotsa|want, wants (a woman)} {לֶאֱכוֹל|le'echol|to eat} {מַשֶּׁהוּ|mashehu|something}?"
]
]
},
{
"n": 21,
"id": "sp21",
"u": 3,
"t": "Where are you going?",
"he": "לאן אתה הולך?",
"sub": "Going places: home, to work, by bus or on foot.",
"tb": [],
"cj": [
[
"{לִנְסוֹעַ|linso'a|to go, to travel (by bus, car, train)} · {הִיא|hi|she}",
"{הִיא|hi|she} {נוֹסַעַת|nosa'at|go, travel, goes (a woman)}"
],
[
"{לִנְסוֹעַ|linso'a|to go, to travel (by bus, car, train)} · {אֲנַחְנוּ|anachnu|we}",
"{אֲנַחְנוּ|anachnu|we} {נוֹסְעִים|nos'im|go, travel (men, or a group)}"
],
[
"{לָלֶכֶת|lalechet|to go, to walk} · {אַתְּ|at|you (to a woman)}",
"{אַתְּ|at|you (to a woman)} {הוֹלֶכֶת|holechet|go, goes (a woman)}"
],
[
"{לִנְסוֹעַ|linso'a|to go, to travel (by bus, car, train)} · {הוּא|hu|he}",
"{הוּא|hu|he} {נוֹסֵעַ|nose'a|go, travel, goes (a man)}"
]
],
"w": [
[
"לְאָן","le'an",
"where to"
],
[
"הַבַּיְתָה","habayta",
"home (to home)"
],
[
"עֲבוֹדָה","avoda",
"work, a job"
],
[
"לִנְסוֹעַ","linso'a",
"to go, to travel (by bus, car, train)"
],
[
"בָּרֶגֶל","baregel",
"on foot"
],
[
"אוֹטוֹבּוּס","otobus",
"a bus"
],
[
"אוֹטוֹ","oto",
"a car"
],
[
"חָבֵר","chaver",
"a friend (a man)"
],
[
"חֲבֵרָה","chavera",
"a friend (a woman)"
]
],
"p": [
"<span class=bkin dir=rtl>{לְאָן|le'an|where to}?</span> = where to? <span class=bkin dir=rtl>{אֵיפֹה|eifo|where}?</span> = where (at)?",
"<span class=bkin dir=rtl>{לְ|le|to}</span> + <span class=bkin dir=rtl>{הַ|ha|the}</span> become <span class=bkin dir=rtl>{לַ|la|to the}</span>: <span class=bkin dir=rtl>{לַפַּארְק|lapark|to the park}</span> = to the park. The same with <span class=bkin dir=rtl>{בְּ|be|in}</span>: <span class=bkin dir=rtl>{בַּפַּארְק|bapark|in the park}</span> = in the park.",
"<span class=bkin dir=rtl>{הַבַּיְתָה|habayta|home (to home)}</span> = home, when you go there. <span class=bkin dir=rtl>{בַּבַּיִת|babayit|at home}</span> = at home.",
"<span class=bkin dir=rtl>{הוֹלֵךְ|holech|go, goes (a man)}</span> = go on foot. <span class=bkin dir=rtl>{נוֹסֵעַ|nose'a|go, travel, goes (a man)}</span> = go by bus, car or train: <span class=bkin dir=rtl>{אֲנִי|ani|I} {נוֹסֵעַ|nose'a|go, travel, goes (a man)} {בְּאוֹטוֹבּוּס|be'otobus|in a bus}.</span>"
],
"d": [
[
"דנה",
"{יוֹסִי|yosi|Yossi}! {לְאָן|le'an|where to} {אַתָּה|ata|you (to a man)} {הוֹלֵךְ|holech|go, goes (a man)}?",
"Yossi! Where are you going?"
],
[
"יוסי",
"{אֲנִי|ani|I} {הוֹלֵךְ|holech|go, goes (a man)} {לָעֲבוֹדָה|la'avoda|to work}. {וְאַתְּ|ve'at|and you (to a woman)}?",
"I'm going to work. And you?"
],
[
"דנה",
"{אֲנִי|ani|I} {הוֹלֶכֶת|holechet|go, goes (a woman)} {לַפַּארְק|lapark|to the park} {עִם|im|with} {חֲבֵרָה|chavera|a friend (a woman)}.",
"I'm going to the park with a friend."
],
[
"יוסי",
"{אַתְּ|at|you (to a woman)} {הוֹלֶכֶת|holechet|go, goes (a woman)} {בָּרֶגֶל|baregel|on foot}?",
"Are you going on foot?"
],
[
"דנה",
"{כֵּן|ken|yes}, {הַפַּארְק|hapark|the park} {לְיַד|leyad|near, next to} {הַבַּיִת|habayit|the house}. {וְאַתָּה|ve'ata|and you (to a man)}?",
"Yes, the park is near the house. And you?"
],
[
"יוסי",
"{אֲנִי|ani|I} {נוֹסֵעַ|nose'a|go, travel, goes (a man)} {בְּאוֹטוֹבּוּס|be'otobus|in a bus}.",
"I'm going by bus."
]
],
"q": [
[
"{לְאָן|le'an|where to} {אַתָּה|ata|you (to a man)} {הוֹלֵךְ|holech|go, goes (a man)}? // {לְאָן|le'an|where to} {אַתְּ|at|you (to a woman)} {הוֹלֶכֶת|holechet|go, goes (a woman)}?",
"Where are you going?",
"{אֲנִי|ani|I} {הוֹלֵךְ|holech|go, goes (a man)} {הַבַּיְתָה|habayta|home (to home)}. // {אֲנִי|ani|I} {הוֹלֶכֶת|holechet|go, goes (a woman)} {הַבַּיְתָה|habayta|home (to home)}.",
"I'm going home."
],
[
"{לְאָן|le'an|where to} {יוֹסִי|yosi|Yossi} {הוֹלֵךְ|holech|go, goes (a man)}?",
"Where is Yossi going?",
"{הוּא|hu|he} {הוֹלֵךְ|holech|go, goes (a man)} {לָעֲבוֹדָה|la'avoda|to work}.",
"He's going to work."
],
[
"{עִם|im|with} {מִי|mi|who} {דָּנָה|dana|Dana} {הוֹלֶכֶת|holechet|go, goes (a woman)} {לַפַּארְק|lapark|to the park}?",
"Who is Dana going to the park with?",
"{הִיא|hi|she} {הוֹלֶכֶת|holechet|go, goes (a woman)} {עִם|im|with} {חֲבֵרָה|chavera|a friend (a woman)}.",
"She's going with a friend."
],
[
"{אַתָּה|ata|you (to a man)} {הוֹלֵךְ|holech|go, goes (a man)} {לָעֲבוֹדָה|la'avoda|to work} {בָּרֶגֶל|baregel|on foot}? // {אַתְּ|at|you (to a woman)} {הוֹלֶכֶת|holechet|go, goes (a woman)} {לָעֲבוֹדָה|la'avoda|to work} {בָּרֶגֶל|baregel|on foot}?",
"Do you walk to work?",
"{לֹא|lo|no, not}, {אֲנִי|ani|I} {נוֹסֵעַ|nose'a|go, travel, goes (a man)} {בְּאוֹטוֹבּוּס|be'otobus|in a bus}. // {לֹא|lo|no, not}, {אֲנִי|ani|I} {נוֹסַעַת|nosa'at|go, travel, goes (a woman)} {בְּאוֹטוֹבּוּס|be'otobus|in a bus}.",
"No, I go by bus."
],
[
"{יֵשׁ|yesh|there is, there are} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {אוֹטוֹ|oto|a car}? // {יֵשׁ|yesh|there is, there are} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have} {אוֹטוֹ|oto|a car}?",
"Do you have a car?",
"{לֹא|lo|no, not}, {אֵין|ein|there isn't, there aren't} {לִי|li|to me · יֵשׁ לִי = I have} {אוֹטוֹ|oto|a car}.",
"No, I don't have a car."
],
[
"{אַתֶּם|atem|you (to men, or a group)} {נוֹסְעִים|nos'im|go, travel (men, or a group)} {לְחֵיפָה|lecheifa|to Haifa} {מָחָר|machar|tomorrow}?",
"Are you (all) going to Haifa tomorrow?",
"{כֵּן|ken|yes}, {אֲנַחְנוּ|anachnu|we} {נוֹסְעִים|nos'im|go, travel (men, or a group)} {בְּאוֹטוֹ|be'oto|in a car}.",
"Yes, we're going by car."
],
[
"{אֵיפֹה|eifo|where} {אַתָּה|ata|you (to a man)} {עַכְשָׁיו|achshav|now}, {בַּבַּיִת|babayit|at home} {אוֹ|o|or} {בָּעֲבוֹדָה|ba'avoda|at work}? // {אֵיפֹה|eifo|where} {אַתְּ|at|you (to a woman)} {עַכְשָׁיו|achshav|now}, {בַּבַּיִת|babayit|at home} {אוֹ|o|or} {בָּעֲבוֹדָה|ba'avoda|at work}?",
"Where are you now, at home or at work?",
"{אֲנִי|ani|I} {בַּבַּיִת|babayit|at home}.",
"I'm at home."
],
[
"{מָתַי|matai|when} {אַתָּה|ata|you (to a man)} {הוֹלֵךְ|holech|go, goes (a man)} {הַבַּיְתָה|habayta|home (to home)}? // {מָתַי|matai|when} {אַתְּ|at|you (to a woman)} {הוֹלֶכֶת|holechet|go, goes (a woman)} {הַבַּיְתָה|habayta|home (to home)}?",
"When are you going home?",
"{בָּעֶרֶב|ba'erev|in the evening}.",
"In the evening."
]
],
"s": [
[
"Where are you going?",
"{לְאָן|le'an|where to} {אַתָּה|ata|you (to a man)} {הוֹלֵךְ|holech|go, goes (a man)}?"
],
[
"Do you go to work by bus?",
"{אַתָּה|ata|you (to a man)} {נוֹסֵעַ|nose'a|go, travel, goes (a man)} {לָעֲבוֹדָה|la'avoda|to work} {בְּאוֹטוֹבּוּס|be'otobus|in a bus}?"
],
[
"Do you have a car?",
"{יֵשׁ|yesh|there is, there are} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {אוֹטוֹ|oto|a car}?"
]
],
"x": [
[
"I'm going home.",
"{אֲנִי|ani|I} {הוֹלֵךְ|holech|go, goes (a man)} {הַבַּיְתָה|habayta|home (to home)}. // {אֲנִי|ani|I} {הוֹלֶכֶת|holechet|go, goes (a woman)} {הַבַּיְתָה|habayta|home (to home)}."
],
[
"We're walking to the park.",
"{אֲנַחְנוּ|anachnu|we} {הוֹלְכִים|holchim|go (men, or a group)} {לַפַּארְק|lapark|to the park} {בָּרֶגֶל|baregel|on foot}."
],
[
"She's going to Haifa by bus.",
"{הִיא|hi|she} {נוֹסַעַת|nosa'at|go, travel, goes (a woman)} {לְחֵיפָה|lecheifa|to Haifa} {בְּאוֹטוֹבּוּס|be'otobus|in a bus}."
],
[
"My friend lives in Jerusalem.",
"{הֶחָבֵר|hechaver|the friend (a man)} {שֶׁלִּי|sheli|my, mine} {גָּר|gar|live, lives (a man)} {בִּירוּשָׁלַיִם|birushalayim|in Jerusalem}. // {הַחֲבֵרָה|hachavera|the friend (a woman)} {שֶׁלִּי|sheli|my, mine} {גָּרָה|gara|live, lives (a woman)} {בִּירוּשָׁלַיִם|birushalayim|in Jerusalem}."
]
]
},
{
"n": 22,
"id": "sp22",
"u": 3,
"t": "What time is it?",
"he": "מה השעה?",
"sub": "Tell the time, and say when you do things.",
"tb": [],
"cj": [],
"w": [
[
"שָׁעָה","sha'a",
"an hour; o'clock"
],
[
"וָחֵצִי","vachetsi",
"and a half · שֶׁבַע וָחֵצִי = half past seven"
],
[
"וָרֶבַע","vareva",
"and a quarter · שָׁלוֹשׁ וָרֶבַע = quarter past three"
],
[
"אֵיזוֹ","eizo",
"which (feminine)"
],
[
"מְאוּחָר","me'uchar",
"late"
],
[
"מוּקְדָּם","mukdam",
"early"
],
[
"שִׁיעוּר","shi'ur",
"a lesson"
],
[
"לַיְלָה","laila",
"night"
]
],
"p": [
"<span class=bkin dir=rtl>{מָה|ma|what} {הַשָּׁעָה|hasha'a|the time · מָה הַשָּׁעָה = what time is it}?</span> = What time is it? Answer with the counting numbers: <span class=bkin dir=rtl>{שָׁלוֹשׁ|shalosh|three}</span>, <span class=bkin dir=rtl>{שֶׁבַע|sheva|seven} {וָחֵצִי|vachetsi|and a half · שֶׁבַע וָחֵצִי = half past seven}</span>.",
"Half past: <span class=bkin dir=rtl>{וָחֵצִי|vachetsi|and a half · שֶׁבַע וָחֵצִי = half past seven}</span>. Quarter past: <span class=bkin dir=rtl>{וָרֶבַע|vareva|and a quarter · שָׁלוֹשׁ וָרֶבַע = quarter past three}</span>. Eleven and twelve: <span class=bkin dir=rtl>{אַחַת|achat|one (feminine; also for counting)} {עֶשְׂרֵה|esre|-teen · אַחַת עֶשְׂרֵה = eleven}</span>, <span class=bkin dir=rtl>{שְׁתֵּים|shteim|two · שְׁתֵּים עֶשְׂרֵה = twelve} {עֶשְׂרֵה|esre|-teen · אַחַת עֶשְׂרֵה = eleven}</span>.",
"At what time? <span class=bkin dir=rtl>{בְּאֵיזוֹ|be'eizo|at which · בְּאֵיזוֹ שָׁעָה = at what time} {שָׁעָה|sha'a|an hour; o'clock}?</span> Answer with <span class=bkin dir=rtl>{בְּ|be|in}</span>: <span class=bkin dir=rtl>{בְּשֶׁבַע|besheva|at seven}</span> = at seven."
],
"d": [
[
"דוד",
"{מִיכַל|michal|Michal}, {מָה|ma|what} {הַשָּׁעָה|hasha'a|the time · מָה הַשָּׁעָה = what time is it}?",
"Michal, what time is it?"
],
[
"מיכל",
"{שֶׁבַע|sheva|seven} {וָחֵצִי|vachetsi|and a half · שֶׁבַע וָחֵצִי = half past seven}.",
"Half past seven."
],
[
"דוד",
"{שֶׁבַע|sheva|seven} {וָחֵצִי|vachetsi|and a half · שֶׁבַע וָחֵצִי = half past seven}? {מְאוּחָר|me'uchar|late}! {אֲנִי|ani|I} {הוֹלֵךְ|holech|go, goes (a man)} {הַבַּיְתָה|habayta|home (to home)}.",
"Half past seven? It's late! I'm going home."
],
[
"מיכל",
"{בְּאֵיזוֹ|be'eizo|at which · בְּאֵיזוֹ שָׁעָה = at what time} {שָׁעָה|sha'a|an hour; o'clock} {אַתָּה|ata|you (to a man)} {קָם|kam|get up, gets up (a man)} {מָחָר|machar|tomorrow}?",
"What time are you getting up tomorrow?"
],
[
"דוד",
"{בְּשֵׁשׁ|beshesh|at six}. {אֲנִי|ani|I} {עוֹבֵד|oved|work, works (a man)} {בְּשֶׁבַע|besheva|at seven}.",
"At six. I work at seven."
],
[
"מיכל",
"{מוּקְדָּם|mukdam|early} {מְאוֹד|me'od|very}! {לַיְלָה|laila|night} {טוֹב|tov|good, well}!",
"Very early! Good night!"
]
],
"q": [
[
"{מָה|ma|what} {הַשָּׁעָה|hasha'a|the time · מָה הַשָּׁעָה = what time is it}?",
"What time is it?",
"{שָׁלוֹשׁ|shalosh|three} {וָרֶבַע|vareva|and a quarter · שָׁלוֹשׁ וָרֶבַע = quarter past three}.",
"Quarter past three. (for example)"
],
[
"{בְּאֵיזוֹ|be'eizo|at which · בְּאֵיזוֹ שָׁעָה = at what time} {שָׁעָה|sha'a|an hour; o'clock} {אַתָּה|ata|you (to a man)} {קָם|kam|get up, gets up (a man)}? // {בְּאֵיזוֹ|be'eizo|at which · בְּאֵיזוֹ שָׁעָה = at what time} {שָׁעָה|sha'a|an hour; o'clock} {אַתְּ|at|you (to a woman)} {קָמָה|kama|get up, gets up (a woman)}?",
"What time do you get up?",
"{אֲנִי|ani|I} {קָם|kam|get up, gets up (a man)} {בְּשֶׁבַע|besheva|at seven}. // {אֲנִי|ani|I} {קָמָה|kama|get up, gets up (a woman)} {בְּשֶׁבַע|besheva|at seven}.",
"I get up at seven."
],
[
"{בְּאֵיזוֹ|be'eizo|at which · בְּאֵיזוֹ שָׁעָה = at what time} {שָׁעָה|sha'a|an hour; o'clock} {דָּוִד|david|David} {עוֹבֵד|oved|work, works (a man)} {מָחָר|machar|tomorrow}?",
"What time is David working tomorrow?",
"{בְּשֶׁבַע|besheva|at seven}.",
"At seven."
],
[
"{לָמָּה|lama|why} {דָּוִד|david|David} {הוֹלֵךְ|holech|go, goes (a man)} {הַבַּיְתָה|habayta|home (to home)}?",
"Why is David going home?",
"{כִּי|ki|because} {מְאוּחָר|me'uchar|late}, {וְהוּא|vehu|and he} {קָם|kam|get up, gets up (a man)} {בְּשֵׁשׁ|beshesh|at six}.",
"Because it's late, and he gets up at six."
],
[
"{בְּאֵיזוֹ|be'eizo|at which · בְּאֵיזוֹ שָׁעָה = at what time} {שָׁעָה|sha'a|an hour; o'clock} {אַתָּה|ata|you (to a man)} {אוֹכֵל|ochel|eat, eats (a man)} {בָּעֶרֶב|ba'erev|in the evening}? // {בְּאֵיזוֹ|be'eizo|at which · בְּאֵיזוֹ שָׁעָה = at what time} {שָׁעָה|sha'a|an hour; o'clock} {אַתְּ|at|you (to a woman)} {אוֹכֶלֶת|ochelet|eat, eats (a woman)} {בָּעֶרֶב|ba'erev|in the evening}?",
"What time do you eat in the evening?",
"{בְּשֶׁבַע|besheva|at seven} {וָחֵצִי|vachetsi|and a half · שֶׁבַע וָחֵצִי = half past seven}.",
"At half past seven."
],
[
"{שֵׁשׁ|shesh|six} {בַּבֹּקֶר|baboker|in the morning} {זֶה|ze|this, it} {מוּקְדָּם|mukdam|early}?",
"Is six in the morning early?",
"{כֵּן|ken|yes}, {זֶה|ze|this, it} {מוּקְדָּם|mukdam|early} {מְאוֹד|me'od|very}!",
"Yes, that's very early!"
],
[
"{בְּאֵיזוֹ|be'eizo|at which · בְּאֵיזוֹ שָׁעָה = at what time} {שָׁעָה|sha'a|an hour; o'clock} {הַשִּׁיעוּר|hashi'ur|the lesson}?",
"What time is the lesson?",
"{בְּאַחַת|be'achat|at one} {עֶשְׂרֵה|esre|-teen · אַחַת עֶשְׂרֵה = eleven}.",
"At eleven."
],
[
"{כַּמָּה|kama|how many, how much} {שָׁעוֹת|sha'ot|hours} {אַתָּה|ata|you (to a man)} {עוֹבֵד|oved|work, works (a man)}? // {כַּמָּה|kama|how many, how much} {שָׁעוֹת|sha'ot|hours} {אַתְּ|at|you (to a woman)} {עוֹבֶדֶת|ovedet|work, works (a woman)}?",
"How many hours do you work?",
"{אֲנִי|ani|I} {עוֹבֵד|oved|work, works (a man)} {שְׁמוֹנֶה|shmone|eight} {שָׁעוֹת|sha'ot|hours}. // {אֲנִי|ani|I} {עוֹבֶדֶת|ovedet|work, works (a woman)} {שְׁמוֹנֶה|shmone|eight} {שָׁעוֹת|sha'ot|hours}.",
"I work eight hours."
]
],
"s": [
[
"What time is it?",
"{מָה|ma|what} {הַשָּׁעָה|hasha'a|the time · מָה הַשָּׁעָה = what time is it}?"
],
[
"What time do you get up?",
"{בְּאֵיזוֹ|be'eizo|at which · בְּאֵיזוֹ שָׁעָה = at what time} {שָׁעָה|sha'a|an hour; o'clock} {אַתָּה|ata|you (to a man)} {קָם|kam|get up, gets up (a man)}?"
],
[
"Is it late?",
"{מְאוּחָר|me'uchar|late}?"
]
],
"x": [
[
"It's half past seven.",
"{שֶׁבַע|sheva|seven} {וָחֵצִי|vachetsi|and a half · שֶׁבַע וָחֵצִי = half past seven}."
],
[
"I get up at six.",
"{אֲנִי|ani|I} {קָם|kam|get up, gets up (a man)} {בְּשֵׁשׁ|beshesh|at six}. // {אֲנִי|ani|I} {קָמָה|kama|get up, gets up (a woman)} {בְּשֵׁשׁ|beshesh|at six}."
],
[
"The lesson is at eleven.",
"{הַשִּׁיעוּר|hashi'ur|the lesson} {בְּאַחַת|be'achat|at one} {עֶשְׂרֵה|esre|-teen · אַחַת עֶשְׂרֵה = eleven}."
],
[
"Good night!",
"{לַיְלָה|laila|night} {טוֹב|tov|good, well}!"
],
[
"It's very late.",
"{מְאוּחָר|me'uchar|late} {מְאוֹד|me'od|very}."
]
]
},
{
"n": 23,
"id": "sp23",
"u": 3,
"t": "Days of the week",
"he": "ימי השבוע",
"sub": "Say what you do on which day, and talk about the weekend.",
"tb": [],
"cj": [],
"w": [
[
"רִאשׁוֹן","rishon",
"first · יוֹם רִאשׁוֹן = Sunday"
],
[
"שֵׁנִי","sheni",
"second · יוֹם שֵׁנִי = Monday"
],
[
"שְׁלִישִׁי","shlishi",
"third · יוֹם שְׁלִישִׁי = Tuesday"
],
[
"רְבִיעִי","revi'i",
"fourth · יוֹם רְבִיעִי = Wednesday"
],
[
"חֲמִישִׁי","chamishi",
"fifth · יוֹם חֲמִישִׁי = Thursday"
],
[
"שִׁישִׁי","shishi",
"Friday"
],
[
"שַׁבָּת","shabat",
"Saturday, Shabbat"
],
[
"שָׁבוּעַ","shavu'a",
"a week"
],
[
"סוֹף","sof",
"an end · סוֹף שָׁבוּעַ = weekend"
],
[
"עַד","ad",
"until"
],
[
"לִפְנֵי","lifnei",
"before; ago"
],
[
"אַחֲרֵי","acharei",
"after"
]
],
"p": [
"The days are numbered: <span class=bkin dir=rtl>{יוֹם|yom|day} {רִאשׁוֹן|rishon|first · יוֹם רִאשׁוֹן = Sunday}</span> (Sunday, the first day), <span class=bkin dir=rtl>{יוֹם|yom|day} {שֵׁנִי|sheni|second · יוֹם שֵׁנִי = Monday}</span>, <span class=bkin dir=rtl>{יוֹם|yom|day} {שְׁלִישִׁי|shlishi|third · יוֹם שְׁלִישִׁי = Tuesday}</span>… up to <span class=bkin dir=rtl>{שִׁישִׁי|shishi|Friday}</span> and <span class=bkin dir=rtl>{שַׁבָּת|shabat|Saturday, Shabbat}</span>. In Israel the week starts on Sunday.",
"On Sunday: <span class=bkin dir=rtl>{בְּיוֹם|beyom|on (… day)} {רִאשׁוֹן|rishon|first · יוֹם רִאשׁוֹן = Sunday}</span>. On Friday: <span class=bkin dir=rtl>{בְּשִׁישִׁי|beshishi|on Friday}</span>. <span class=bkin dir=rtl>{סוֹף|sof|an end · סוֹף שָׁבוּעַ = weekend} {שָׁבוּעַ|shavu'a|a week}</span> = the weekend (Friday and Saturday).",
"<span class=bkin dir=rtl>{מִ|mi|from}…</span> <span class=bkin dir=rtl>{עַד|ad|until}</span> = from… until: <span class=bkin dir=rtl>{מִיּוֹם|miyom|from (… day)} {רִאשׁוֹן|rishon|first · יוֹם רִאשׁוֹן = Sunday} {עַד|ad|until} {יוֹם|yom|day} {חֲמִישִׁי|chamishi|fifth · יוֹם חֲמִישִׁי = Thursday}</span>. <span class=bkin dir=rtl>{לִפְנֵי|lifnei|before; ago}</span> = before, <span class=bkin dir=rtl>{אַחֲרֵי|acharei|after}</span> = after."
],
"d": [
[
"מיכל",
"{יוֹסִי|yosi|Yossi}, {מָתַי|matai|when} {אַתָּה|ata|you (to a man)} {עוֹבֵד|oved|work, works (a man)}?",
"Yossi, when do you work?"
],
[
"יוסי",
"{אֲנִי|ani|I} {עוֹבֵד|oved|work, works (a man)} {מִיּוֹם|miyom|from (… day)} {רִאשׁוֹן|rishon|first · יוֹם רִאשׁוֹן = Sunday} {עַד|ad|until} {יוֹם|yom|day} {חֲמִישִׁי|chamishi|fifth · יוֹם חֲמִישִׁי = Thursday}.",
"I work from Sunday to Thursday."
],
[
"מיכל",
"{וֶבְּסוֹף|vebesof|and at the end (of)} {שָׁבוּעַ|shavu'a|a week}?",
"And on the weekend?"
],
[
"יוסי",
"{בְּשִׁישִׁי|beshishi|on Friday} {אֲנִי|ani|I} {הוֹלֵךְ|holech|go, goes (a man)} {לַיָּם|layam|to the sea}, {וֶבְּשַׁבָּת|vebeshabat|and on Saturday} {אֲנִי|ani|I} {נָח|nach|rest, rests (a man)}.",
"On Friday I go to the beach, and on Saturday I rest."
],
[
"מיכל",
"{גַּם|gam|also, too} {אֲנִי|ani|I} {רוֹצָה|rotsa|want, wants (a woman)} {לָלֶכֶת|lalechet|to go, to walk} {לַיָּם|layam|to the sea} {בְּשִׁישִׁי|beshishi|on Friday}!",
"I want to go to the beach on Friday too!"
],
[
"יוסי",
"{בְּסֵדֶר|beseder|fine, OK}, {הוֹלְכִים|holchim|go (men, or a group)} {בְּיַחַד|beyachad|together}!",
"OK, we'll go together!"
]
],
"q": [
[
"{אֵיזֶה|eize|which (masculine); what a…} {יוֹם|yom|day} {הַיּוֹם|hayom|today}?",
"What day is it today?",
"{הַיּוֹם|hayom|today} {יוֹם|yom|day} {שֵׁנִי|sheni|second · יוֹם שֵׁנִי = Monday}.",
"Today is Monday. (for example)"
],
[
"{מָתַי|matai|when} {יוֹסִי|yosi|Yossi} {עוֹבֵד|oved|work, works (a man)}?",
"When does Yossi work?",
"{מִיּוֹם|miyom|from (… day)} {רִאשׁוֹן|rishon|first · יוֹם רִאשׁוֹן = Sunday} {עַד|ad|until} {יוֹם|yom|day} {חֲמִישִׁי|chamishi|fifth · יוֹם חֲמִישִׁי = Thursday}.",
"From Sunday to Thursday."
],
[
"{מָה|ma|what} {יוֹסִי|yosi|Yossi} {עוֹשֶׂה|ose|do, does (a man)} {בְּשִׁישִׁי|beshishi|on Friday}?",
"What does Yossi do on Friday?",
"{הוּא|hu|he} {הוֹלֵךְ|holech|go, goes (a man)} {לַיָּם|layam|to the sea}.",
"He goes to the beach."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, does (a man)} {בְּסוֹף|besof|at the end · בְּסוֹף שָׁבוּעַ = on the weekend} {שָׁבוּעַ|shavu'a|a week}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {עוֹשָׂה|osa|do, does (a woman)} {בְּסוֹף|besof|at the end · בְּסוֹף שָׁבוּעַ = on the weekend} {שָׁבוּעַ|shavu'a|a week}?",
"What do you do on the weekend?",
"{אֲנִי|ani|I} {נָח|nach|rest, rests (a man)}. // {אֲנִי|ani|I} {נָחָה|nacha|rest, rests (a woman)}.",
"I rest."
],
[
"{אַתָּה|ata|you (to a man)} {עוֹבֵד|oved|work, works (a man)} {בְּשַׁבָּת|beshabat|on Saturday}? // {אַתְּ|at|you (to a woman)} {עוֹבֶדֶת|ovedet|work, works (a woman)} {בְּשַׁבָּת|beshabat|on Saturday}?",
"Do you work on Saturday?",
"{לֹא|lo|no, not}, {בְּשַׁבָּת|beshabat|on Saturday} {אֲנִי|ani|I} {לֹא|lo|no, not} {עוֹבֵד|oved|work, works (a man)}. // {לֹא|lo|no, not}, {בְּשַׁבָּת|beshabat|on Saturday} {אֲנִי|ani|I} {לֹא|lo|no, not} {עוֹבֶדֶת|ovedet|work, works (a woman)}.",
"No, on Saturday I don't work."
],
[
"{מָה|ma|what} {בָּא|ba|come, comes (a man)} {אַחֲרֵי|acharei|after} {יוֹם|yom|day} {שְׁלִישִׁי|shlishi|third · יוֹם שְׁלִישִׁי = Tuesday}?",
"What comes after Tuesday?",
"{יוֹם|yom|day} {רְבִיעִי|revi'i|fourth · יוֹם רְבִיעִי = Wednesday}.",
"Wednesday."
],
[
"{מָה|ma|what} {בָּא|ba|come, comes (a man)} {לִפְנֵי|lifnei|before; ago} {שַׁבָּת|shabat|Saturday, Shabbat}?",
"What comes before Saturday?",
"{שִׁישִׁי|shishi|Friday}.",
"Friday."
],
[
"{בְּאֵיזֶה|be'eize|in which (masculine); what a…} {יוֹם|yom|day} {יֵשׁ|yesh|there is, there are} {לָנוּ|lanu|to us · יֵשׁ לָנוּ = we have} {שִׁיעוּר|shi'ur|a lesson}?",
"On which day do we have a lesson?",
"{בְּיוֹם|beyom|on (… day)} {רְבִיעִי|revi'i|fourth · יוֹם רְבִיעִי = Wednesday}.",
"On Wednesday. (for example)"
]
],
"s": [
[
"What day is it today?",
"{אֵיזֶה|eize|which (masculine); what a…} {יוֹם|yom|day} {הַיּוֹם|hayom|today}?"
],
[
"What do you do on the weekend?",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, does (a man)} {בְּסוֹף|besof|at the end · בְּסוֹף שָׁבוּעַ = on the weekend} {שָׁבוּעַ|shavu'a|a week}?"
],
[
"Do you work on Friday?",
"{אַתָּה|ata|you (to a man)} {עוֹבֵד|oved|work, works (a man)} {בְּשִׁישִׁי|beshishi|on Friday}?"
]
],
"x": [
[
"Today is Tuesday.",
"{הַיּוֹם|hayom|today} {יוֹם|yom|day} {שְׁלִישִׁי|shlishi|third · יוֹם שְׁלִישִׁי = Tuesday}."
],
[
"I work from Sunday to Thursday.",
"{אֲנִי|ani|I} {עוֹבֵד|oved|work, works (a man)} {מִיּוֹם|miyom|from (… day)} {רִאשׁוֹן|rishon|first · יוֹם רִאשׁוֹן = Sunday} {עַד|ad|until} {יוֹם|yom|day} {חֲמִישִׁי|chamishi|fifth · יוֹם חֲמִישִׁי = Thursday}. // {אֲנִי|ani|I} {עוֹבֶדֶת|ovedet|work, works (a woman)} {מִיּוֹם|miyom|from (… day)} {רִאשׁוֹן|rishon|first · יוֹם רִאשׁוֹן = Sunday} {עַד|ad|until} {יוֹם|yom|day} {חֲמִישִׁי|chamishi|fifth · יוֹם חֲמִישִׁי = Thursday}."
],
[
"On Saturday I rest.",
"{בְּשַׁבָּת|beshabat|on Saturday} {אֲנִי|ani|I} {נָח|nach|rest, rests (a man)}. // {בְּשַׁבָּת|beshabat|on Saturday} {אֲנִי|ani|I} {נָחָה|nacha|rest, rests (a woman)}."
],
[
"The lesson is on Wednesday.",
"{הַשִּׁיעוּר|hashi'ur|the lesson} {בְּיוֹם|beyom|on (… day)} {רְבִיעִי|revi'i|fourth · יוֹם רְבִיעִי = Wednesday}."
],
[
"After the lesson I go home.",
"{אַחֲרֵי|acharei|after} {הַשִּׁיעוּר|hashi'ur|the lesson} {אֲנִי|ani|I} {הוֹלֵךְ|holech|go, goes (a man)} {הַבַּיְתָה|habayta|home (to home)}. // {אַחֲרֵי|acharei|after} {הַשִּׁיעוּר|hashi'ur|the lesson} {אֲנִי|ani|I} {הוֹלֶכֶת|holechet|go, goes (a woman)} {הַבַּיְתָה|habayta|home (to home)}."
]
]
},
{
"n": 24,
"id": "sp24",
"u": 3,
"t": "I like, I love",
"he": "אני אוהב",
"sub": "Talk about what you like, and meet the little word אֶת.",
"tb": [],
"cj": [
[
"{לֶאֱהוֹב|le'ehov|to love, to like} · {הִיא|hi|she}",
"{הִיא|hi|she} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)}"
],
[
"{לֶאֱהוֹב|le'ehov|to love, to like} · {אֲנַחְנוּ|anachnu|we}",
"{אֲנַחְנוּ|anachnu|we} {אוֹהֲבִים|ohavim|love, like (men, or a group)}"
],
[
"{לִקְרוֹא|likro|to read} · {הוּא|hu|he}",
"{הוּא|hu|he} {קוֹרֵא|kore|read, reads (a man)}"
],
[
"{לִקְרוֹא|likro|to read} · {אַתְּ|at|you (to a woman)}",
"{אַתְּ|at|you (to a woman)} {קוֹרֵאת|koret|read, reads (a woman)}"
],
[
"{לִקְרוֹא|likro|to read} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {קוֹרְאִים|kor'im|read (men, or a group)}"
]
],
"w": [
[
"לֶאֱהוֹב","le'ehov",
"to love, to like"
],
[
"לִקְרוֹא","likro",
"to read"
],
[
"אֶת","et",
"(marks a definite object; not translated)"
],
[
"מוּסִיקָה","musika",
"music"
],
[
"עוֹד","od",
"still; more · עוֹד לֹא = not yet"
]
],
"p": [
"<span class=bkin dir=rtl>{אוֹהֵב|ohev|love, like, loves (a man)}</span> = love, like: <span class=bkin dir=rtl>{אֲנִי|ani|I} {אוֹהֵב|ohev|love, like, loves (a man)} {קָפֶה|kafe|coffee}.</span> With a to-form: <span class=bkin dir=rtl>{אֲנִי|ani|I} {אוֹהֵב|ohev|love, like, loves (a man)} {לִקְרוֹא|likro|to read}.</span> = I like to read.",
"When the thing has <span class=bkin dir=rtl>{הַ|ha|the}</span>, or is a name, put <span class=bkin dir=rtl>{אֶת|et|(marks a definite object; not translated)}</span> before it. It isn't translated: <span class=bkin dir=rtl>{אֲנִי|ani|I} {אוֹהֵב|ohev|love, like, loves (a man)} {אֶת|et|(marks a definite object; not translated)} {הַסֵּפֶר|hasefer|the book}.</span> <span class=bkin dir=rtl>{הִיא|hi|she} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)} {אֶת|et|(marks a definite object; not translated)} {תֵּל|tel|Tel} {אָבִיב|aviv|Aviv}.</span>",
"Without <b>the</b>, no <span class=bkin dir=rtl>{אֶת|et|(marks a definite object; not translated)}</span>: <span class=bkin dir=rtl>{אֲנִי|ani|I} {אוֹהֵב|ohev|love, like, loves (a man)} {סְפָרִים|sfarim|books}.</span>",
"<span class=bkin dir=rtl>{עוֹד|od|still; more · עוֹד לֹא = not yet} {לֹא|lo|no, not}</span> = not yet."
],
"d": [
[
"דנה",
"{יוֹסִי|yosi|Yossi}, {מָה|ma|what} {אַתָּה|ata|you (to a man)} {אוֹהֵב|ohev|love, like, loves (a man)} {לַעֲשׂוֹת|la'asot|to do} {בְּסוֹף|besof|at the end · בְּסוֹף שָׁבוּעַ = on the weekend} {שָׁבוּעַ|shavu'a|a week}?",
"Yossi, what do you like to do on the weekend?"
],
[
"יוסי",
"{אֲנִי|ani|I} {אוֹהֵב|ohev|love, like, loves (a man)} {לִקְרוֹא|likro|to read} {וְלָרוּץ|velaruts|and to run}.",
"I like to read and to run."
],
[
"דנה",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {קוֹרֵא|kore|read, reads (a man)} {עַכְשָׁיו|achshav|now}?",
"What are you reading now?"
],
[
"יוסי",
"{אֲנִי|ani|I} {קוֹרֵא|kore|read, reads (a man)} {אֶת|et|(marks a definite object; not translated)} {הַסֵּפֶר|hasefer|the book} {שֶׁל|shel|of, belonging to} {דָּוִד|david|David}!",
"I'm reading David's book!"
],
[
"דנה",
"{אַתָּה|ata|you (to a man)} {אוֹהֵב|ohev|love, like, loves (a man)} {אֶת|et|(marks a definite object; not translated)} {הַסֵּפֶר|hasefer|the book}?",
"Do you like the book?"
],
[
"יוסי",
"{כֵּן|ken|yes}, {מְאוֹד|me'od|very}! {וְאַתְּ|ve'at|and you (to a woman)}? {מָה|ma|what} {אַתְּ|at|you (to a woman)} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)}?",
"Yes, very much! And you? What do you like?"
],
[
"דנה",
"{אֲנִי|ani|I} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)} {מוּסִיקָה|musika|music}. {אֲנִי|ani|I} {שָׁרָה|shara|sing, sings (a woman)} {כָּל|kol|every · כָּל יוֹם = every day} {יוֹם|yom|day}!",
"I love music. I sing every day!"
]
],
"q": [
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {אוֹהֵב|ohev|love, like, loves (a man)} {לַעֲשׂוֹת|la'asot|to do}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)} {לַעֲשׂוֹת|la'asot|to do}?",
"What do you like to do?",
"{אֲנִי|ani|I} {אוֹהֵב|ohev|love, like, loves (a man)} {לִקְרוֹא|likro|to read}. // {אֲנִי|ani|I} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)} {לִקְרוֹא|likro|to read}.",
"I like to read."
],
[
"{מָה|ma|what} {יוֹסִי|yosi|Yossi} {קוֹרֵא|kore|read, reads (a man)} {עַכְשָׁיו|achshav|now}?",
"What is Yossi reading now?",
"{הוּא|hu|he} {קוֹרֵא|kore|read, reads (a man)} {אֶת|et|(marks a definite object; not translated)} {הַסֵּפֶר|hasefer|the book} {שֶׁל|shel|of, belonging to} {דָּוִד|david|David}.",
"He's reading David's book."
],
[
"{יוֹסִי|yosi|Yossi} {אוֹהֵב|ohev|love, like, loves (a man)} {אֶת|et|(marks a definite object; not translated)} {הַסֵּפֶר|hasefer|the book}?",
"Does Yossi like the book?",
"{כֵּן|ken|yes}, {מְאוֹד|me'od|very}.",
"Yes, very much."
],
[
"{מָה|ma|what} {דָּנָה|dana|Dana} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)}?",
"What does Dana love?",
"{הִיא|hi|she} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)} {מוּסִיקָה|musika|music}.",
"She loves music."
],
[
"{אַתָּה|ata|you (to a man)} {אוֹהֵב|ohev|love, like, loves (a man)} {קָפֶה|kafe|coffee} {אוֹ|o|or} {תֵּה|te|tea}? // {אַתְּ|at|you (to a woman)} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)} {קָפֶה|kafe|coffee} {אוֹ|o|or} {תֵּה|te|tea}?",
"Do you like coffee or tea?",
"{אֲנִי|ani|I} {אוֹהֵב|ohev|love, like, loves (a man)} {תֵּה|te|tea}. // {אֲנִי|ani|I} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)} {תֵּה|te|tea}.",
"I like tea."
],
[
"{אַתָּה|ata|you (to a man)} {אוֹהֵב|ohev|love, like, loves (a man)} {אֶת|et|(marks a definite object; not translated)} {תֵּל|tel|Tel} {אָבִיב|aviv|Aviv}? // {אַתְּ|at|you (to a woman)} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)} {אֶת|et|(marks a definite object; not translated)} {תֵּל|tel|Tel} {אָבִיב|aviv|Aviv}?",
"Do you like Tel Aviv?",
"{כֵּן|ken|yes}, {אֲנִי|ani|I} {אוֹהֵב|ohev|love, like, loves (a man)} {אֶת|et|(marks a definite object; not translated)} {תֵּל|tel|Tel} {אָבִיב|aviv|Aviv}. // {כֵּן|ken|yes}, {אֲנִי|ani|I} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)} {אֶת|et|(marks a definite object; not translated)} {תֵּל|tel|Tel} {אָבִיב|aviv|Aviv}.",
"Yes, I like Tel Aviv."
],
[
"{אַתֶּם|atem|you (to men, or a group)} {קוֹרְאִים|kor'im|read (men, or a group)} {סְפָרִים|sfarim|books} {בְּעִבְרִית|be'ivrit|in Hebrew}?",
"Do you (all) read books in Hebrew?",
"{עוֹד|od|still; more · עוֹד לֹא = not yet} {לֹא|lo|no, not}. {אֲנַחְנוּ|anachnu|we} {קוֹרְאִים|kor'im|read (men, or a group)} {בְּאַנְגְלִית|be'anglit|in English}.",
"Not yet. We read in English."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {לֹא|lo|no, not} {אוֹהֵב|ohev|love, like, loves (a man)}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {לֹא|lo|no, not} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)}?",
"What don't you like?",
"{אֲנִי|ani|I} {לֹא|lo|no, not} {אוֹהֵב|ohev|love, like, loves (a man)} {לָקוּם|lakum|to get up} {מוּקְדָּם|mukdam|early}. // {אֲנִי|ani|I} {לֹא|lo|no, not} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)} {לָקוּם|lakum|to get up} {מוּקְדָּם|mukdam|early}.",
"I don't like to get up early."
]
],
"s": [
[
"What do you like to do?",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {אוֹהֵב|ohev|love, like, loves (a man)} {לַעֲשׂוֹת|la'asot|to do}?"
],
[
"Do you like music?",
"{אַתָּה|ata|you (to a man)} {אוֹהֵב|ohev|love, like, loves (a man)} {מוּסִיקָה|musika|music}?"
],
[
"What are you reading now?",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {קוֹרֵא|kore|read, reads (a man)} {עַכְשָׁיו|achshav|now}?"
]
],
"x": [
[
"I love Tel Aviv.",
"{אֲנִי|ani|I} {אוֹהֵב|ohev|love, like, loves (a man)} {אֶת|et|(marks a definite object; not translated)} {תֵּל|tel|Tel} {אָבִיב|aviv|Aviv}. // {אֲנִי|ani|I} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)} {אֶת|et|(marks a definite object; not translated)} {תֵּל|tel|Tel} {אָבִיב|aviv|Aviv}."
],
[
"She likes to read books.",
"{הִיא|hi|she} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)} {לִקְרוֹא|likro|to read} {סְפָרִים|sfarim|books}."
],
[
"We don't like to get up early.",
"{אֲנַחְנוּ|anachnu|we} {לֹא|lo|no, not} {אוֹהֲבִים|ohavim|love, like (men, or a group)} {לָקוּם|lakum|to get up} {מוּקְדָּם|mukdam|early}."
],
[
"I like the new book.",
"{אֲנִי|ani|I} {אוֹהֵב|ohev|love, like, loves (a man)} {אֶת|et|(marks a definite object; not translated)} {הַסֵּפֶר|hasefer|the book} {הֶחָדָשׁ|hechadash|the new (masculine)}. // {אֲנִי|ani|I} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)} {אֶת|et|(marks a definite object; not translated)} {הַסֵּפֶר|hasefer|the book} {הֶחָדָשׁ|hechadash|the new (masculine)}."
]
]
},
{
"n": 25,
"id": "sp25",
"u": 3,
"t": "Unit 3 all together",
"he": "הכול ביחד",
"sub": "No new words. Your whole day and week, in Hebrew.",
"tb": [],
"cj": [],
"w": [],
"p": [
"You can now say what you do all day: work, eat, go places, tell the time, name the days, and say what you like. This lesson mixes it all."
],
"d": [
[
"מיכל",
"{דָּוִד|david|David}, {מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, does (a man)} {בְּיוֹם|beyom|on (… day)} {רִאשׁוֹן|rishon|first · יוֹם רִאשׁוֹן = Sunday}?",
"David, what are you doing on Sunday?"
],
[
"דוד",
"{בַּבֹּקֶר|baboker|in the morning} {אֲנִי|ani|I} {עוֹבֵד|oved|work, works (a man)}, {עַד|ad|until} {אַחַת|achat|one (feminine; also for counting)}.",
"In the morning I work, until one."
],
[
"מיכל",
"{וְאַחֲרֵי|ve'acharei|and after} {הָעֲבוֹדָה|ha'avoda|the work, a job}?",
"And after work?"
],
[
"דוד",
"{אַחֲרֵי|acharei|after} {הָעֲבוֹדָה|ha'avoda|the work, a job} {אֲנִי|ani|I} {הוֹלֵךְ|holech|go, goes (a man)} {לַפַּארְק|lapark|to the park}. {אֲנִי|ani|I} {אוֹהֵב|ohev|love, like, loves (a man)} {לִקְרוֹא|likro|to read} {שָׁם|sham|there}.",
"After work I go to the park. I like to read there."
],
[
"מיכל",
"{אֲנִי|ani|I} {רוֹצָה|rotsa|want, wants (a woman)} {לָבוֹא|lavo|to come}?",
"I want to come!"
],
[
"דוד",
"{כֵּן|ken|yes}! {בְּאֵיזוֹ|be'eizo|at which · בְּאֵיזוֹ שָׁעָה = at what time} {שָׁעָה|sha'a|an hour; o'clock}?",
"Yes! At what time?"
],
[
"מיכל",
"{בְּשָׁלוֹשׁ|beshalosh|at three} {וָחֵצִי|vachetsi|and a half · שֶׁבַע וָחֵצִי = half past seven}. {אֲנִי|ani|I} {נוֹסַעַת|nosa'at|go, travel, goes (a woman)} {בְּאוֹטוֹבּוּס|be'otobus|in a bus}.",
"At half past three. I'm going by bus."
]
],
"q": [
[
"{עַד|ad|until} {מָתַי|matai|when} {דָּוִד|david|David} {עוֹבֵד|oved|work, works (a man)} {בְּיוֹם|beyom|on (… day)} {רִאשׁוֹן|rishon|first · יוֹם רִאשׁוֹן = Sunday}?",
"Until when does David work on Sunday?",
"{עַד|ad|until} {אַחַת|achat|one (feminine; also for counting)}.",
"Until one."
],
[
"{לְאָן|le'an|where to} {הוּא|hu|he} {הוֹלֵךְ|holech|go, goes (a man)} {אַחֲרֵי|acharei|after} {הָעֲבוֹדָה|ha'avoda|the work, a job}?",
"Where does he go after work?",
"{הוּא|hu|he} {הוֹלֵךְ|holech|go, goes (a man)} {לַפַּארְק|lapark|to the park}.",
"He goes to the park."
],
[
"{מָה|ma|what} {הוּא|hu|he} {אוֹהֵב|ohev|love, like, loves (a man)} {לַעֲשׂוֹת|la'asot|to do} {בַּפַּארְק|bapark|in the park}?",
"What does he like to do in the park?",
"{הוּא|hu|he} {אוֹהֵב|ohev|love, like, loves (a man)} {לִקְרוֹא|likro|to read}.",
"He likes to read."
],
[
"{מָתַי|matai|when} {מִיכַל|michal|Michal} {בָּאָה|ba'a|come, comes (a woman)} {לַפַּארְק|lapark|to the park}?",
"When is Michal coming to the park?",
"{בְּשָׁלוֹשׁ|beshalosh|at three} {וָחֵצִי|vachetsi|and a half · שֶׁבַע וָחֵצִי = half past seven}.",
"At half past three."
],
[
"{הִיא|hi|she} {הוֹלֶכֶת|holechet|go, goes (a woman)} {בָּרֶגֶל|baregel|on foot}?",
"Is she walking?",
"{לֹא|lo|no, not}, {הִיא|hi|she} {נוֹסַעַת|nosa'at|go, travel, goes (a woman)} {בְּאוֹטוֹבּוּס|be'otobus|in a bus}.",
"No, she's going by bus."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, does (a man)} {אַחֲרֵי|acharei|after} {הַשִּׁיעוּר|hashi'ur|the lesson}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {עוֹשָׂה|osa|do, does (a woman)} {אַחֲרֵי|acharei|after} {הַשִּׁיעוּר|hashi'ur|the lesson}?",
"What do you do after the lesson?",
"{אֲנִי|ani|I} {אוֹכֵל|ochel|eat, eats (a man)} {וְנָח|venach|and rest, rests (a man)}. // {אֲנִי|ani|I} {אוֹכֶלֶת|ochelet|eat, eats (a woman)} {וְנָחָה|venacha|and rest, rests (a woman)}.",
"I eat and rest."
],
[
"{בְּאֵיזֶה|be'eize|in which (masculine); what a…} {יוֹם|yom|day} {אַתָּה|ata|you (to a man)} {לֹא|lo|no, not} {עוֹבֵד|oved|work, works (a man)}? // {בְּאֵיזֶה|be'eize|in which (masculine); what a…} {יוֹם|yom|day} {אַתְּ|at|you (to a woman)} {לֹא|lo|no, not} {עוֹבֶדֶת|ovedet|work, works (a woman)}?",
"On which day don't you work?",
"{בְּשַׁבָּת|beshabat|on Saturday}.",
"On Saturday."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {אוֹהֵב|ohev|love, like, loves (a man)} {לֶאֱכוֹל|le'echol|to eat}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)} {לֶאֱכוֹל|le'echol|to eat}?",
"What do you like to eat?",
"{אֲנִי|ani|I} {אוֹהֵב|ohev|love, like, loves (a man)} {פָלָאפֶל|falafel|falafel}. // {אֲנִי|ani|I} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)} {פָלָאפֶל|falafel|falafel}.",
"I like falafel."
]
],
"s": [
[
"What do you do on Sunday?",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, does (a man)} {בְּיוֹם|beyom|on (… day)} {רִאשׁוֹן|rishon|first · יוֹם רִאשׁוֹן = Sunday}?"
],
[
"What time do you go home?",
"{בְּאֵיזוֹ|be'eizo|at which · בְּאֵיזוֹ שָׁעָה = at what time} {שָׁעָה|sha'a|an hour; o'clock} {אַתָּה|ata|you (to a man)} {הוֹלֵךְ|holech|go, goes (a man)} {הַבַּיְתָה|habayta|home (to home)}?"
],
[
"Where are you going after the lesson?",
"{לְאָן|le'an|where to} {אַתָּה|ata|you (to a man)} {הוֹלֵךְ|holech|go, goes (a man)} {אַחֲרֵי|acharei|after} {הַשִּׁיעוּר|hashi'ur|the lesson}?"
],
[
"What are you reading?",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {קוֹרֵא|kore|read, reads (a man)}?"
]
],
"x": [
[
"I work until five.",
"{אֲנִי|ani|I} {עוֹבֵד|oved|work, works (a man)} {עַד|ad|until} {חָמֵשׁ|chamesh|five}. // {אֲנִי|ani|I} {עוֹבֶדֶת|ovedet|work, works (a woman)} {עַד|ad|until} {חָמֵשׁ|chamesh|five}."
],
[
"After work I go home on foot.",
"{אַחֲרֵי|acharei|after} {הָעֲבוֹדָה|ha'avoda|the work, a job} {אֲנִי|ani|I} {הוֹלֵךְ|holech|go, goes (a man)} {הַבַּיְתָה|habayta|home (to home)} {בָּרֶגֶל|baregel|on foot}. // {אַחֲרֵי|acharei|after} {הָעֲבוֹדָה|ha'avoda|the work, a job} {אֲנִי|ani|I} {הוֹלֶכֶת|holechet|go, goes (a woman)} {הַבַּיְתָה|habayta|home (to home)} {בָּרֶגֶל|baregel|on foot}."
],
[
"On Friday we sit in the park.",
"{בְּשִׁישִׁי|beshishi|on Friday} {אֲנַחְנוּ|anachnu|we} {יוֹשְׁבִים|yoshvim|sit (men, or a group)} {בַּפַּארְק|bapark|in the park}."
],
[
"I like to read in the evening.",
"{אֲנִי|ani|I} {אוֹהֵב|ohev|love, like, loves (a man)} {לִקְרוֹא|likro|to read} {בָּעֶרֶב|ba'erev|in the evening}. // {אֲנִי|ani|I} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)} {לִקְרוֹא|likro|to read} {בָּעֶרֶב|ba'erev|in the evening}."
],
[
"The lesson is at seven.",
"{הַשִּׁיעוּר|hashi'ur|the lesson} {בְּשֶׁבַע|besheva|at seven}."
]
]
},
{
"n": 26,
"id": "sp26",
"u": 4,
"t": "The מדבר family",
"he": "מחפש, מטייל, משלם",
"sub": "Look for things, travel, tell, pay: a family that starts with me-.",
"tb": [
{
"inf": "{לְדַבֵּר|ledaber|to speak, to talk}",
"root": "ד-ב-ר",
"f": [
"{מְדַבֵּר|medaber|speak, speaks (a man)}",
"{מְדַבֶּרֶת|medaberet|speak, speaks (a woman)}",
"{מְדַבְּרִים|medabrim|speak (men, or a group)}",
"{מְדַבְּרוֹת|medabrot|speak (women)}"
],
"k": "p"
}
],
"cj": [
[
"{לְחַפֵּשׂ|lechapes|to look for} · {הִיא|hi|she}",
"{הִיא|hi|she} {מְחַפֶּשֶׂת|mechapeset|look for, looks for (a woman)}"
],
[
"{לְחַפֵּשׂ|lechapes|to look for} · {אֲנַחְנוּ|anachnu|we}",
"{אֲנַחְנוּ|anachnu|we} {מְחַפְּשִׂים|mechapsim|look for (men, or a group)}"
],
[
"{לְטַיֵּל|letayel|to go out and about; to travel, to take a trip} · {הוּא|hu|he}",
"{הוּא|hu|he} {מְטַיֵּל|metayel|go out and about, travel, goes out and about (a man)}"
],
[
"{לְטַיֵּל|letayel|to go out and about; to travel, to take a trip} · {הֵן|hen|they (women)}",
"{הֵן|hen|they (women)} {מְטַיְּלוֹת|metaylot|go out and about, travel (women)}"
],
[
"{לְשַׁלֵּם|leshalem|to pay} · {אַתָּה|ata|you (to a man)}",
"{אַתָּה|ata|you (to a man)} {מְשַׁלֵּם|meshalem|pay, pays (a man)}"
],
[
"{לְשַׁלֵּם|leshalem|to pay} · {אַתְּ|at|you (to a woman)}",
"{אַתְּ|at|you (to a woman)} {מְשַׁלֶּמֶת|meshalemet|pay, pays (a woman)}"
],
[
"{לְסַפֵּר|lesaper|to tell} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {מְסַפְּרִים|mesaprim|tell (men, or a group)}"
],
[
"{לְבַקֵּשׁ|levakesh|to ask for} · {אֲנִי|ani|I} (a man)",
"{אֲנִי|ani|I} {מְבַקֵּשׁ|mevakesh|ask for, asks for (a man)}"
],
[
"{לְבַקֵּשׁ|levakesh|to ask for} · {אַתֶּן|aten|you (to women)}",
"{אַתֶּן|aten|you (to women)} {מְבַקְּשׁוֹת|mevakshot|ask for (women)}"
],
[
"{לְסַפֵּר|lesaper|to tell} · {הִיא|hi|she}",
"{הִיא|hi|she} {מְסַפֶּרֶת|mesaperet|tell, tells (a woman)}"
]
],
"w": [
[
"לְחַפֵּשׂ","lechapes",
"to look for"
],
[
"לְבַקֵּשׁ","levakesh",
"to ask for"
],
[
"לְטַיֵּל","letayel",
"to go out and about; to travel, to take a trip"
],
[
"לְסַפֵּר","lesaper",
"to tell"
],
[
"לְשַׁלֵּם","leshalem",
"to pay"
],
[
"מָקוֹם","makom",
"a place"
],
[
"עַל","al",
"about; on"
],
[
"בֶּאֱמֶת","be'emet",
"really"
],
[
"אַחַר","achar",
"after · אַחַר כָּךְ = later, afterwards"
],
[
"כָּךְ","kach",
"so, this way · אַחַר כָּךְ = later, afterwards"
]
],
"p": [
"<span class=bkin dir=rtl>{מְדַבֵּר|medaber|speak, speaks (a man)}</span> has a family. The present starts with <b>me-</b>: <span class=bkin dir=rtl>{מְחַפֵּשׂ|mechapes|look for, looks for (a man)}</span>, <span class=bkin dir=rtl>{מְטַיֵּל|metayel|go out and about, travel, goes out and about (a man)}</span>, <span class=bkin dir=rtl>{מְשַׁלֵּם|meshalem|pay, pays (a man)}</span>.",
"A woman's form ends in <b>-et</b>, like <span class=bkin dir=rtl>{מְדַבֶּרֶת|medaberet|speak, speaks (a woman)}</span>: <span class=bkin dir=rtl>{מְחַפֶּשֶׂת|mechapeset|look for, looks for (a woman)}</span>, <span class=bkin dir=rtl>{מְשַׁלֶּמֶת|meshalemet|pay, pays (a woman)}</span>.",
"The to-form starts with <b>le-</b> and keeps the same sound: <span class=bkin dir=rtl>{לְדַבֵּר|ledaber|to speak, to talk}</span>, <span class=bkin dir=rtl>{לְטַיֵּל|letayel|to go out and about; to travel, to take a trip}</span>.",
"<span class=bkin dir=rtl>{מְטַיֵּל|metayel|go out and about, travel, goes out and about (a man)}</span> = going out and about, traveling for fun. <span class=bkin dir=rtl>{עַל|al|about; on}</span> = about: <span class=bkin dir=rtl>{הוּא|hu|he} {מְסַפֵּר|mesaper|tell, tells (a man)} {עַל|al|about; on} {הָעִיר|ha'ir|the city}.</span> <span class=bkin dir=rtl>{אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards}</span> = later, afterwards."
],
"d": [
[
"מיכל",
"{דָּוִד|david|David}, {מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, does (a man)} {פֹּה|po|here}?",
"David, what are you doing here?"
],
[
"דוד",
"{אֲנִי|ani|I} {מְחַפֵּשׂ|mechapes|look for, looks for (a man)} {עֲבוֹדָה|avoda|work, a job} {חֲדָשָׁה|chadasha|new (feminine)}.",
"I'm looking for a new job."
],
[
"מיכל",
"{בֶּאֱמֶת|be'emet|really}? {מָה|ma|what} {אַתָּה|ata|you (to a man)} {מְחַפֵּשׂ|mechapes|look for, looks for (a man)}?",
"Really? What are you looking for?"
],
[
"דוד",
"{מַשֶּׁהוּ|mashehu|something} {בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv}. {וְאַתְּ|ve'at|and you (to a woman)}?",
"Something in Tel Aviv. And you?"
],
[
"מיכל",
"{אֲנִי|ani|I} {מְטַיֶּלֶת|metayelet|go out and about, travel, goes out and about (a woman)} {בָּעִיר|ba'ir|in the city} {עִם|im|with} {אִמָּא|ima|mom, mother} {שֶׁלִּי|sheli|my, mine}. {הִיא|hi|she} {רוֹצָה|rotsa|want, wants (a woman)} {לִרְאוֹת|lir'ot|to see} {אֶת|et|(marks a definite object; not translated)} {הַיָּם|hayam|the sea}.",
"I'm going around the city with my mom. She wants to see the sea."
],
[
"דוד",
"{יֵשׁ|yesh|there is, there are} {מָקוֹם|makom|a place} {יָפֶה|yafe|beautiful, nice (masculine)} {לְיַד|leyad|near, next to} {הַיָּם|hayam|the sea}. {אֲנִי|ani|I} {מְסַפֵּר|mesaper|tell, tells (a man)} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have} {אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards}.",
"There's a nice place by the sea. I'll tell you later."
]
],
"q": [
[
"{מָה|ma|what} {דָּוִד|david|David} {מְחַפֵּשׂ|mechapes|look for, looks for (a man)}?",
"What is David looking for?",
"{הוּא|hu|he} {מְחַפֵּשׂ|mechapes|look for, looks for (a man)} {עֲבוֹדָה|avoda|work, a job} {חֲדָשָׁה|chadasha|new (feminine)}.",
"He's looking for a new job."
],
[
"{עִם|im|with} {מִי|mi|who} {מִיכַל|michal|Michal} {מְטַיֶּלֶת|metayelet|go out and about, travel, goes out and about (a woman)}?",
"Who is Michal going around with?",
"{הִיא|hi|she} {מְטַיֶּלֶת|metayelet|go out and about, travel, goes out and about (a woman)} {עִם|im|with} {אִמָּא|ima|mom, mother} {שֶׁלָּהּ|shela|her, hers}.",
"She's going around with her mom."
],
[
"{אַתָּה|ata|you (to a man)} {אוֹהֵב|ohev|love, like, loves (a man)} {לְטַיֵּל|letayel|to go out and about; to travel, to take a trip}? // {אַתְּ|at|you (to a woman)} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)} {לְטַיֵּל|letayel|to go out and about; to travel, to take a trip}?",
"Do you like to travel?",
"{כֵּן|ken|yes}, {אֲנִי|ani|I} {אוֹהֵב|ohev|love, like, loves (a man)} {לְטַיֵּל|letayel|to go out and about; to travel, to take a trip}. // {כֵּן|ken|yes}, {אֲנִי|ani|I} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)} {לְטַיֵּל|letayel|to go out and about; to travel, to take a trip}.",
"Yes, I like to travel."
],
[
"{אֵיפֹה|eifo|where} {אַתָּה|ata|you (to a man)} {אוֹהֵב|ohev|love, like, loves (a man)} {לְטַיֵּל|letayel|to go out and about; to travel, to take a trip}? // {אֵיפֹה|eifo|where} {אַתְּ|at|you (to a woman)} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)} {לְטַיֵּל|letayel|to go out and about; to travel, to take a trip}?",
"Where do you like to travel?",
"{בְּיִשְׂרָאֵל|beyisra'el|in Israel}!",
"In Israel!"
],
[
"{מִי|mi|who} {מְשַׁלֵּם|meshalem|pay, pays (a man)}?",
"Who's paying?",
"{אֲנִי|ani|I} {מְשַׁלֵּם|meshalem|pay, pays (a man)}. // {אֲנִי|ani|I} {מְשַׁלֶּמֶת|meshalemet|pay, pays (a woman)}.",
"I'm paying."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {מְחַפֵּשׂ|mechapes|look for, looks for (a man)}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {מְחַפֶּשֶׂת|mechapeset|look for, looks for (a woman)}?",
"What are you looking for?",
"{אֲנִי|ani|I} {מְחַפֵּשׂ|mechapes|look for, looks for (a man)} {אֶת|et|(marks a definite object; not translated)} {הַסֵּפֶר|hasefer|the book} {שֶׁלִּי|sheli|my, mine}. // {אֲנִי|ani|I} {מְחַפֶּשֶׂת|mechapeset|look for, looks for (a woman)} {אֶת|et|(marks a definite object; not translated)} {הַסֵּפֶר|hasefer|the book} {שֶׁלִּי|sheli|my, mine}.",
"I'm looking for my book."
],
[
"{עַל|al|about; on} {מָה|ma|what} {הוּא|hu|he} {מְסַפֵּר|mesaper|tell, tells (a man)}?",
"What is he telling about?",
"{הוּא|hu|he} {מְסַפֵּר|mesaper|tell, tells (a man)} {עַל|al|about; on} {הָעֲבוֹדָה|ha'avoda|the work, a job} {הַחֲדָשָׁה|hachadasha|the new (feminine)}.",
"He's telling about the new job."
],
[
"{מָה|ma|what} {אַתֶּם|atem|you (to men, or a group)} {מְבַקְּשִׁים|mevakshim|ask for (men, or a group)}?",
"What are you (all) asking for?",
"{אֲנַחְנוּ|anachnu|we} {מְבַקְּשִׁים|mevakshim|ask for (men, or a group)} {מַיִם|mayim|water}, {בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}.",
"We're asking for water, please."
]
],
"s": [
[
"What are you looking for?",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {מְחַפֵּשׂ|mechapes|look for, looks for (a man)}?"
],
[
"Do you like to travel?",
"{אַתָּה|ata|you (to a man)} {אוֹהֵב|ohev|love, like, loves (a man)} {לְטַיֵּל|letayel|to go out and about; to travel, to take a trip}?"
],
[
"Who's paying?",
"{מִי|mi|who} {מְשַׁלֵּם|meshalem|pay, pays (a man)}?"
]
],
"x": [
[
"I'm looking for a new job.",
"{אֲנִי|ani|I} {מְחַפֵּשׂ|mechapes|look for, looks for (a man)} {עֲבוֹדָה|avoda|work, a job} {חֲדָשָׁה|chadasha|new (feminine)}. // {אֲנִי|ani|I} {מְחַפֶּשֶׂת|mechapeset|look for, looks for (a woman)} {עֲבוֹדָה|avoda|work, a job} {חֲדָשָׁה|chadasha|new (feminine)}."
],
[
"We're traveling in Israel.",
"{אֲנַחְנוּ|anachnu|we} {מְטַיְּלִים|metaylim|go out and about, travel (men, or a group)} {בְּיִשְׂרָאֵל|beyisra'el|in Israel}."
],
[
"She's telling about the city.",
"{הִיא|hi|she} {מְסַפֶּרֶת|mesaperet|tell, tells (a woman)} {עַל|al|about; on} {הָעִיר|ha'ir|the city}."
],
[
"Today I'm paying.",
"{הַיּוֹם|hayom|today} {אֲנִי|ani|I} {מְשַׁלֵּם|meshalem|pay, pays (a man)}. // {הַיּוֹם|hayom|today} {אֲנִי|ani|I} {מְשַׁלֶּמֶת|meshalemet|pay, pays (a woman)}."
],
[
"Really?",
"{בֶּאֱמֶת|be'emet|really}?"
]
]
},
{
"n": 27,
"id": "sp27",
"u": 4,
"t": "How are you feeling?",
"he": "איך אתה?",
"sub": "Tired, happy, hungry, busy: say how you are, and why.",
"tb": [],
"cj": [],
"w": [
[
"עָיֵף","ayef",
"tired (masculine)"
],
[
"שָׂמֵחַ","same'ach",
"happy (masculine)"
],
[
"עָצוּב","atsuv",
"sad (masculine)"
],
[
"רָעֵב","ra'ev",
"hungry (masculine)"
],
[
"צָמֵא","tsame",
"thirsty (masculine)"
],
[
"עָסוּק","asuk",
"busy (masculine)"
],
[
"חוֹלֶה","chole",
"sick, ill (masculine)"
],
[
"אֵיךְ","eich",
"how"
],
[
"בֶּטַח","betach",
"sure!"
]
],
"p": [
"Feelings are describing words, so they match the person: <span class=bkin dir=rtl>{אֲנִי|ani|I} {עָיֵף|ayef|tired (masculine)}</span> (a man), <span class=bkin dir=rtl>{אֲנִי|ani|I} {עֲיֵפָה|ayefa|tired (feminine)}</span> (a woman), <span class=bkin dir=rtl>{אֲנַחְנוּ|anachnu|we} {עֲיֵפִים|ayefim|tired (plural)}</span>.",
"<span class=bkin dir=rtl>{אֵיךְ|eich|how}?</span> = how? <span class=bkin dir=rtl>{אֵיךְ|eich|how} {אַתָּה|ata|you (to a man)}?</span> = how are you doing?",
"Ask <span class=bkin dir=rtl>{לָמָּה|lama|why}?</span>, answer <span class=bkin dir=rtl>{כִּי|ki|because}…</span>: <span class=bkin dir=rtl>{לָמָּה|lama|why} {אַתָּה|ata|you (to a man)} {עָיֵף|ayef|tired (masculine)}? {כִּי|ki|because} {אֲנִי|ani|I} {עוֹבֵד|oved|work, works (a man)} {הַרְבֵּה|harbe|a lot of, many}.</span>"
],
"d": [
[
"יוסי",
"{דָּנָה|dana|Dana}, {אֵיךְ|eich|how} {אַתְּ|at|you (to a woman)} {הַיּוֹם|hayom|today}?",
"Dana, how are you today?"
],
[
"דנה",
"{אֲנִי|ani|I} {קְצָת|ktsat|a little} {עֲיֵפָה|ayefa|tired (feminine)}.",
"I'm a little tired."
],
[
"יוסי",
"{לָמָּה|lama|why}?",
"Why?"
],
[
"דנה",
"{כִּי|ki|because} {אֲנִי|ani|I} {עוֹבֶדֶת|ovedet|work, works (a woman)} {הַרְבֵּה|harbe|a lot of, many}.",
"Because I'm working a lot."
],
[
"יוסי",
"{אַתְּ|at|you (to a woman)} {רְעֵבָה|re'eva|hungry (feminine)}? {יֵשׁ|yesh|there is, there are} {פָלָאפֶל|falafel|falafel}.",
"Are you hungry? There's falafel."
],
[
"דנה",
"{לֹא|lo|no, not}, {אֲבָל|aval|but} {אֲנִי|ani|I} {צְמֵאָה|tsme'a|thirsty (feminine)}. {יֵשׁ|yesh|there is, there are} {מַיִם|mayim|water}?",
"No, but I'm thirsty. Is there water?"
],
[
"יוסי",
"{בֶּטַח|betach|sure!}! {בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}.",
"Sure! Here you go."
],
[
"דנה",
"{תּוֹדָה|toda|thank you, thanks}! {עַכְשָׁיו|achshav|now} {אֲנִי|ani|I} {שְׂמֵחָה|smecha|happy (feminine)}.",
"Thanks! Now I'm happy."
]
],
"q": [
[
"{אֵיךְ|eich|how} {אַתָּה|ata|you (to a man)} {הַיּוֹם|hayom|today}? // {אֵיךְ|eich|how} {אַתְּ|at|you (to a woman)} {הַיּוֹם|hayom|today}?",
"How are you today?",
"{אֲנִי|ani|I} {קְצָת|ktsat|a little} {עָיֵף|ayef|tired (masculine)}. // {אֲנִי|ani|I} {קְצָת|ktsat|a little} {עֲיֵפָה|ayefa|tired (feminine)}.",
"I'm a little tired."
],
[
"{לָמָּה|lama|why} {דָּנָה|dana|Dana} {עֲיֵפָה|ayefa|tired (feminine)}?",
"Why is Dana tired?",
"{כִּי|ki|because} {הִיא|hi|she} {עוֹבֶדֶת|ovedet|work, works (a woman)} {הַרְבֵּה|harbe|a lot of, many}.",
"Because she works a lot."
],
[
"{דָּנָה|dana|Dana} {רְעֵבָה|re'eva|hungry (feminine)}?",
"Is Dana hungry?",
"{לֹא|lo|no, not}, {אֲבָל|aval|but} {הִיא|hi|she} {צְמֵאָה|tsme'a|thirsty (feminine)}.",
"No, but she's thirsty."
],
[
"{אַתָּה|ata|you (to a man)} {רָעֵב|ra'ev|hungry (masculine)}? // {אַתְּ|at|you (to a woman)} {רְעֵבָה|re'eva|hungry (feminine)}?",
"Are you hungry?",
"{כֵּן|ken|yes}, {מְאוֹד|me'od|very}!",
"Yes, very!"
],
[
"{אַתָּה|ata|you (to a man)} {עָסוּק|asuk|busy (masculine)} {עַכְשָׁיו|achshav|now}? // {אַתְּ|at|you (to a woman)} {עֲסוּקָה|asuka|busy (feminine)} {עַכְשָׁיו|achshav|now}?",
"Are you busy now?",
"{לֹא|lo|no, not}, {אֲנִי|ani|I} {לֹא|lo|no, not} {עָסוּק|asuk|busy (masculine)}. // {לֹא|lo|no, not}, {אֲנִי|ani|I} {לֹא|lo|no, not} {עֲסוּקָה|asuka|busy (feminine)}.",
"No, I'm not busy."
],
[
"{מָתַי|matai|when} {אַתָּה|ata|you (to a man)} {עָיֵף|ayef|tired (masculine)}? // {מָתַי|matai|when} {אַתְּ|at|you (to a woman)} {עֲיֵפָה|ayefa|tired (feminine)}?",
"When are you tired?",
"{בָּעֶרֶב|ba'erev|in the evening} {אֲנִי|ani|I} {עָיֵף|ayef|tired (masculine)}. // {בָּעֶרֶב|ba'erev|in the evening} {אֲנִי|ani|I} {עֲיֵפָה|ayefa|tired (feminine)}.",
"In the evening I'm tired."
],
[
"{הַיְּלָדִים|hayeladim|the children} {שְׂמֵחִים|smechim|happy (plural)}?",
"Are the children happy?",
"{כֵּן|ken|yes}, {הֵם|hem|they (men, or a group)} {שְׂמֵחִים|smechim|happy (plural)} {מְאוֹד|me'od|very}.",
"Yes, they're very happy."
],
[
"{לָמָּה|lama|why} {הוּא|hu|he} {לֹא|lo|no, not} {בָּא|ba|come, comes (a man)} {הַיּוֹם|hayom|today}?",
"Why isn't he coming today?",
"{כִּי|ki|because} {הוּא|hu|he} {חוֹלֶה|chole|sick, ill (masculine)}.",
"Because he's sick."
]
],
"s": [
[
"How are you today?",
"{אֵיךְ|eich|how} {אַתָּה|ata|you (to a man)} {הַיּוֹם|hayom|today}?"
],
[
"Are you hungry?",
"{אַתָּה|ata|you (to a man)} {רָעֵב|ra'ev|hungry (masculine)}?"
],
[
"Why are you tired?",
"{לָמָּה|lama|why} {אַתָּה|ata|you (to a man)} {עָיֵף|ayef|tired (masculine)}?"
]
],
"x": [
[
"Today I'm very happy.",
"{הַיּוֹם|hayom|today} {אֲנִי|ani|I} {שָׂמֵחַ|same'ach|happy (masculine)} {מְאוֹד|me'od|very}. // {הַיּוֹם|hayom|today} {אֲנִי|ani|I} {שְׂמֵחָה|smecha|happy (feminine)} {מְאוֹד|me'od|very}."
],
[
"She's a little sad.",
"{הִיא|hi|she} {קְצָת|ktsat|a little} {עֲצוּבָה|atsuva|sad (feminine)}."
],
[
"We're tired and hungry.",
"{אֲנַחְנוּ|anachnu|we} {עֲיֵפִים|ayefim|tired (plural)} {וֶרְעֵבִים|vere'evim|and hungry (plural)}."
],
[
"I'm busy now.",
"{אֲנִי|ani|I} {עָסוּק|asuk|busy (masculine)} {עַכְשָׁיו|achshav|now}. // {אֲנִי|ani|I} {עֲסוּקָה|asuka|busy (feminine)} {עַכְשָׁיו|achshav|now}."
],
[
"Is there water? I'm thirsty.",
"{יֵשׁ|yesh|there is, there are} {מַיִם|mayim|water}? {אֲנִי|ani|I} {צָמֵא|tsame|thirsty (masculine)}. // {יֵשׁ|yesh|there is, there are} {מַיִם|mayim|water}? {אֲנִי|ani|I} {צְמֵאָה|tsme'a|thirsty (feminine)}."
]
]
},
{
"n": 28,
"id": "sp28",
"u": 4,
"t": "How much does it cost?",
"he": "כמה זה עולה?",
"sub": "Shop, ask prices, and count with masculine words.",
"tb": [],
"cj": [],
"w": [
[
"שֶׁקֶל","shekel",
"a shekel"
],
[
"לַעֲלוֹת","la'alot",
"to cost (here)"
],
[
"יָקָר","yakar",
"expensive (masculine)"
],
[
"זוֹל","zol",
"cheap (masculine)"
],
[
"סְלִיחָה","slicha",
"excuse me; sorry"
],
[
"שְׁלוֹשָׁה","shlosha",
"three (with a masculine word)"
],
[
"אַרְבָּעָה","arba'a",
"four (with a masculine word)"
],
[
"חֲמִשָּׁה","chamisha",
"five (with a masculine word)"
],
[
"שִׁשָּׁה","shisha",
"six (with a masculine word)"
],
[
"שִׁבְעָה","shiv'a",
"seven (with a masculine word)"
],
[
"שְׁמוֹנָה","shmona",
"eight (with a masculine word)"
],
[
"תִּשְׁעָה","tish'a",
"nine (with a masculine word)"
],
[
"עֲשָׂרָה","asara",
"ten (with a masculine word)"
],
[
"עֶשְׂרִים","esrim",
"twenty"
],
[
"שְׁלוֹשִׁים","shloshim",
"thirty"
],
[
"אַרְבָּעִים","arba'im",
"forty"
],
[
"חֲמִשִּׁים","chamishim",
"fifty"
],
[
"מֵאָה","me'a",
"a hundred"
]
],
"p": [
"<span class=bkin dir=rtl>{כַּמָּה|kama|how many, how much} {זֶה|ze|this, it} {עוֹלֶה|ole|cost, costs (a man)}?</span> = How much does it cost? For a feminine thing: <span class=bkin dir=rtl>{כַּמָּה|kama|how many, how much} {הִיא|hi|she} {עוֹלָה|ola|cost, costs (a woman)}?</span>",
"With masculine words, three to ten take another form, which ends in <b>-a</b>: <span class=bkin dir=rtl>{שְׁלוֹשָׁה|shlosha|three (with a masculine word)} {שְׁקָלִים|shkalim|shekels}</span>, <span class=bkin dir=rtl>{חֲמִשָּׁה|chamisha|five (with a masculine word)} {יְלָדִים|yeladim|children}</span>. Yes: here the <b>-a</b> is for masculine words.",
"Tens never change: <span class=bkin dir=rtl>{עֶשְׂרִים|esrim|twenty}</span>, <span class=bkin dir=rtl>{שְׁלוֹשִׁים|shloshim|thirty}</span>, <span class=bkin dir=rtl>{חֲמִשִּׁים|chamishim|fifty}</span>. <span class=bkin dir=rtl>{מֵאָה|me'a|a hundred}</span> = a hundred. Add the units with <span class=bkin dir=rtl>{וְ|ve|and}</span>: <span class=bkin dir=rtl>{עֶשְׂרִים|esrim|twenty} {וַחֲמִשָּׁה|vachamisha|and five}</span> = 25.",
"<span class=bkin dir=rtl>{סְלִיחָה|slicha|excuse me; sorry}</span> = excuse me, and also: sorry."
],
"d": [
[
"דנה",
"{סְלִיחָה|slicha|excuse me; sorry}, {כַּמָּה|kama|how many, how much} {עוֹלֶה|ole|cost, costs (a man)} {הַלֶּחֶם|halechem|the bread}?",
"Excuse me, how much is the bread?"
],
[
"המוכר",
"{עֲשָׂרָה|asara|ten (with a masculine word)} {שְׁקָלִים|shkalim|shekels}.",
"Ten shekels."
],
[
"דנה",
"{וְהַמִּיץ|vehamits|and the juice}?",
"And the juice?"
],
[
"המוכר",
"{שְׁמוֹנָה|shmona|eight (with a masculine word)} {שְׁקָלִים|shkalim|shekels}.",
"Eight shekels."
],
[
"דנה",
"{וְכַמָּה|vekama|and how many, how much} {עוֹלֶה|ole|cost, costs (a man)} {הַסָּלָט|hasalat|the salad}?",
"And how much is the salad?"
],
[
"המוכר",
"{עֶשְׂרִים|esrim|twenty} {וַחֲמִשָּׁה|vachamisha|and five}.",
"Twenty-five."
],
[
"דנה",
"{עֶשְׂרִים|esrim|twenty} {וַחֲמִשָּׁה|vachamisha|and five}? {זֶה|ze|this, it} {יָקָר|yakar|expensive (masculine)}!",
"Twenty-five? That's expensive!"
],
[
"המוכר",
"{אֲבָל|aval|but} {הוּא|hu|he} {טוֹב|tov|good, well} {מְאוֹד|me'od|very}! {הַכֹּל|hakol|everything} {בְּיַחַד|beyachad|together}: {אַרְבָּעִים|arba'im|forty} {וֶשְׁלוֹשָׁה|veshlosha|and three} {שְׁקָלִים|shkalim|shekels}.",
"But it's very good! Everything together: forty-three shekels."
]
],
"q": [
[
"{כַּמָּה|kama|how many, how much} {עוֹלֶה|ole|cost, costs (a man)} {הַלֶּחֶם|halechem|the bread}?",
"How much is the bread?",
"{עֲשָׂרָה|asara|ten (with a masculine word)} {שְׁקָלִים|shkalim|shekels}.",
"Ten shekels."
],
[
"{כַּמָּה|kama|how many, how much} {עוֹלֶה|ole|cost, costs (a man)} {הַמִּיץ|hamits|the juice}?",
"How much is the juice?",
"{שְׁמוֹנָה|shmona|eight (with a masculine word)} {שְׁקָלִים|shkalim|shekels}.",
"Eight shekels."
],
[
"{הַסָּלָט|hasalat|the salad} {זוֹל|zol|cheap (masculine)}?",
"Is the salad cheap?",
"{לֹא|lo|no, not}, {הוּא|hu|he} {יָקָר|yakar|expensive (masculine)}. {הוּא|hu|he} {עוֹלֶה|ole|cost, costs (a man)} {עֶשְׂרִים|esrim|twenty} {וַחֲמִשָּׁה|vachamisha|and five} {שְׁקָלִים|shkalim|shekels}.",
"No, it's expensive. It costs twenty-five shekels."
],
[
"{כַּמָּה|kama|how many, how much} {דָּנָה|dana|Dana} {מְשַׁלֶּמֶת|meshalemet|pay, pays (a woman)}?",
"How much does Dana pay?",
"{אַרְבָּעִים|arba'im|forty} {וֶשְׁלוֹשָׁה|veshlosha|and three} {שְׁקָלִים|shkalim|shekels}.",
"Forty-three shekels."
],
[
"{כַּמָּה|kama|how many, how much} {יְלָדִים|yeladim|children} {יֵשׁ|yesh|there is, there are} {לָהֶם|lahem|to them (men, or a group) · יֵשׁ לָהֶם = they have}?",
"How many children do they have?",
"{יֵשׁ|yesh|there is, there are} {לָהֶם|lahem|to them (men, or a group) · יֵשׁ לָהֶם = they have} {שְׁלוֹשָׁה|shlosha|three (with a masculine word)} {יְלָדִים|yeladim|children}.",
"They have three children."
],
[
"{כַּמָּה|kama|how many, how much} {אַחִים|achim|brothers, or brothers and sisters} {יֵשׁ|yesh|there is, there are} {לוֹ|lo|to him · יֵשׁ לוֹ = he has}?",
"How many brothers does he have?",
"{יֵשׁ|yesh|there is, there are} {לוֹ|lo|to him · יֵשׁ לוֹ = he has} {אַרְבָּעָה|arba'a|four (with a masculine word)} {אַחִים|achim|brothers, or brothers and sisters}.",
"He has four brothers."
],
[
"{הַדִּירָה|hadira|the apartment} {יְקָרָה|yekara|expensive (feminine)}?",
"Is the apartment expensive?",
"{כֵּן|ken|yes}, {הִיא|hi|she} {יְקָרָה|yekara|expensive (feminine)} {מְאוֹד|me'od|very}.",
"Yes, it's very expensive."
],
[
"{כַּמָּה|kama|how many, how much} {זֶה|ze|this, it}, {חֲמִשִּׁים|chamishim|fifty} {וַחֲמִשִּׁים|vachamishim|and fifty}?",
"How much is fifty and fifty?",
"{מֵאָה|me'a|a hundred}.",
"A hundred."
]
],
"s": [
[
"How much does it cost?",
"{כַּמָּה|kama|how many, how much} {זֶה|ze|this, it} {עוֹלֶה|ole|cost, costs (a man)}?"
],
[
"Is it expensive?",
"{זֶה|ze|this, it} {יָקָר|yakar|expensive (masculine)}?"
],
[
"Excuse me, how much is the bread?",
"{סְלִיחָה|slicha|excuse me; sorry}, {כַּמָּה|kama|how many, how much} {עוֹלֶה|ole|cost, costs (a man)} {הַלֶּחֶם|halechem|the bread}?"
]
],
"x": [
[
"It costs ten shekels.",
"{זֶה|ze|this, it} {עוֹלֶה|ole|cost, costs (a man)} {עֲשָׂרָה|asara|ten (with a masculine word)} {שְׁקָלִים|shkalim|shekels}."
],
[
"That's very expensive!",
"{זֶה|ze|this, it} {יָקָר|yakar|expensive (masculine)} {מְאוֹד|me'od|very}!"
],
[
"They have four children.",
"{יֵשׁ|yesh|there is, there are} {לָהֶם|lahem|to them (men, or a group) · יֵשׁ לָהֶם = they have} {אַרְבָּעָה|arba'a|four (with a masculine word)} {יְלָדִים|yeladim|children}."
],
[
"The juice is cheap.",
"{הַמִּיץ|hamits|the juice} {זוֹל|zol|cheap (masculine)}."
],
[
"Excuse me, how much is the salad?",
"{סְלִיחָה|slicha|excuse me; sorry}, {כַּמָּה|kama|how many, how much} {עוֹלֶה|ole|cost, costs (a man)} {הַסָּלָט|hasalat|the salad}?"
]
]
},
{
"n": 28.5,
"id": "sp28b",
"u": 4,
"t": "How old are you?",
"he": "בן כמה אתה?",
"sub": "Say your age, and the numbers up to 100.",
"tb": [],
"cj": [],
"w": [
[
"בֶּן","ben",
"aged (a man, a boy) · בֶּן כַּמָּה? = how old?"
],
[
"בַּת","bat",
"aged (a woman, a girl) · בַּת כַּמָּה? = how old?"
],
[
"שִׁשִּׁים","shishim",
"sixty"
],
[
"שִׁבְעִים","shiv'im",
"seventy"
],
[
"שְׁמוֹנִים","shmonim",
"eighty"
],
[
"תִּשְׁעִים","tish'im",
"ninety"
]
],
"p": [
"Age: <span class=bkin dir=rtl>{בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?}</span> for a man or a boy, <span class=bkin dir=rtl>{בַּת|bat|aged (a woman, a girl) · בַּת כַּמָּה? = how old?}</span> for a woman or a girl.",
"The question: <span class=bkin dir=rtl>{בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?} {כַּמָּה|kama|how many, how much} {אַתָּה|ata|you (to a man)}?</span> = How old are you? (to a man). <span class=bkin dir=rtl>{בַּת|bat|aged (a woman, a girl) · בַּת כַּמָּה? = how old?} {כַּמָּה|kama|how many, how much} {אַתְּ|at|you (to a woman)}?</span> = How old are you? (to a woman).",
"The answer: <span class=bkin dir=rtl>{אֲנִי|ani|I} {בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?} {שְׁלוֹשִׁים|shloshim|thirty}.</span> = I'm thirty. Use the counting numbers: <span class=bkin dir=rtl>{שָׁלוֹשׁ|shalosh|three}</span>, <span class=bkin dir=rtl>{חָמֵשׁ|chamesh|five}</span>, <span class=bkin dir=rtl>{שֶׁבַע|sheva|seven}</span>.",
"11 to 19: the number + <span class=bkin dir=rtl>{עֶשְׂרֵה|esre|-teen · אַחַת עֶשְׂרֵה = eleven}</span>: <span class=bkin dir=rtl>{אַחַת|achat|one (feminine; also for counting)} {עֶשְׂרֵה|esre|-teen · אַחַת עֶשְׂרֵה = eleven}</span>, <span class=bkin dir=rtl>{שְׁתֵּים|shteim|two · שְׁתֵּים עֶשְׂרֵה = twelve} {עֶשְׂרֵה|esre|-teen · אַחַת עֶשְׂרֵה = eleven}</span>, <span class=bkin dir=rtl>{שְׁלוֹשׁ|shlosh|three (in 13: שְׁלוֹשׁ עֶשְׂרֵה)} {עֶשְׂרֵה|esre|-teen · אַחַת עֶשְׂרֵה = eleven}</span>, <span class=bkin dir=rtl>{חֲמֵשׁ|chamesh|five (in 15: חֲמֵשׁ עֶשְׂרֵה)} {עֶשְׂרֵה|esre|-teen · אַחַת עֶשְׂרֵה = eleven}</span>, <span class=bkin dir=rtl>{שְׁבַע|shva|seven (in 17: שְׁבַע עֶשְׂרֵה)} {עֶשְׂרֵה|esre|-teen · אַחַת עֶשְׂרֵה = eleven}</span>, <span class=bkin dir=rtl>{תְּשַׁע|tsha|nine (in 19: תְּשַׁע עֶשְׂרֵה)} {עֶשְׂרֵה|esre|-teen · אַחַת עֶשְׂרֵה = eleven}</span>.",
"The tens end in <b>-im</b>: <span class=bkin dir=rtl>{עֶשְׂרִים|esrim|twenty}</span>, <span class=bkin dir=rtl>{שְׁלוֹשִׁים|shloshim|thirty}</span>, <span class=bkin dir=rtl>{אַרְבָּעִים|arba'im|forty}</span>, <span class=bkin dir=rtl>{חֲמִשִּׁים|chamishim|fifty}</span>, <span class=bkin dir=rtl>{שִׁשִּׁים|shishim|sixty}</span>, <span class=bkin dir=rtl>{שִׁבְעִים|shiv'im|seventy}</span>, <span class=bkin dir=rtl>{שְׁמוֹנִים|shmonim|eighty}</span>, <span class=bkin dir=rtl>{תִּשְׁעִים|tish'im|ninety}</span>. And <span class=bkin dir=rtl>{מֵאָה|me'a|a hundred}</span> = 100.",
"In between, add <span class=bkin dir=rtl>{וְ|ve|and}</span> (and): <span class=bkin dir=rtl>{עֶשְׂרִים|esrim|twenty} {וְשָׁלוֹשׁ|veshalosh|and three}</span> = 23. <span class=bkin dir=rtl>{אַרְבָּעִים|arba'im|forty} {וְחָמֵשׁ|vechamesh|and five}</span> = 45."
],
"d": [
[
"מיכל",
"{דָּוִד|david|David}, {יֵשׁ|yesh|there is, there are} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {יְלָדִים|yeladim|children}?",
"David, do you have children?"
],
[
"דוד",
"{כֵּן|ken|yes}, {בֵּן|ben|a son} {וְבַּת|vebat|and a daughter}.",
"Yes, a son and a daughter."
],
[
"מיכל",
"{בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?} {כַּמָּה|kama|how many, how much} {הַבֵּן|haben|the son}?",
"How old is the son?"
],
[
"דוד",
"{הוּא|hu|he} {בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?} {שְׁתֵּים|shteim|two · שְׁתֵּים עֶשְׂרֵה = twelve} {עֶשְׂרֵה|esre|-teen · אַחַת עֶשְׂרֵה = eleven}.",
"He's twelve."
],
[
"מיכל",
"{וְהַבַּת|vehabat|and the daughter}?",
"And the daughter?"
],
[
"דוד",
"{הִיא|hi|she} {בַּת|bat|aged (a woman, a girl) · בַּת כַּמָּה? = how old?} {שֵׁשׁ|shesh|six} {עֶשְׂרֵה|esre|-teen · אַחַת עֶשְׂרֵה = eleven}.",
"She's sixteen."
],
[
"מיכל",
"{וְבֶּן|veben|and aged (a man, a boy)} {כַּמָּה|kama|how many, how much} {אַתָּה|ata|you (to a man)}?",
"And how old are you?"
],
[
"דוד",
"{אֲנִי|ani|I} {בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?} {אַרְבָּעִים|arba'im|forty} {וְשָׁלוֹשׁ|veshalosh|and three}. {וְאַבָּא|ve'aba|and dad, father} {שֶׁלִּי|sheli|my, mine} {בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?} {שִׁבְעִים|shiv'im|seventy}!",
"I'm forty-three. And my dad is seventy!"
]
],
"q": [
[
"{בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?} {כַּמָּה|kama|how many, how much} {הַבֵּן|haben|the son} {שֶׁל|shel|of, belonging to} {דָּוִד|david|David}?",
"How old is David's son?",
"{הוּא|hu|he} {בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?} {שְׁתֵּים|shteim|two · שְׁתֵּים עֶשְׂרֵה = twelve} {עֶשְׂרֵה|esre|-teen · אַחַת עֶשְׂרֵה = eleven}.",
"He's twelve."
],
[
"{בַּת|bat|aged (a woman, a girl) · בַּת כַּמָּה? = how old?} {כַּמָּה|kama|how many, how much} {הַבַּת|habat|the daughter} {שֶׁלּוֹ|shelo|his}?",
"How old is his daughter?",
"{הִיא|hi|she} {בַּת|bat|aged (a woman, a girl) · בַּת כַּמָּה? = how old?} {שֵׁשׁ|shesh|six} {עֶשְׂרֵה|esre|-teen · אַחַת עֶשְׂרֵה = eleven}.",
"She's sixteen."
],
[
"{בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?} {כַּמָּה|kama|how many, how much} {דָּוִד|david|David}?",
"How old is David?",
"{הוּא|hu|he} {בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?} {אַרְבָּעִים|arba'im|forty} {וְשָׁלוֹשׁ|veshalosh|and three}.",
"He's forty-three."
],
[
"{בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?} {כַּמָּה|kama|how many, how much} {הָאַבָּא|ha'aba|the dad, father} {שֶׁלּוֹ|shelo|his}?",
"How old is his dad?",
"{הוּא|hu|he} {בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?} {שִׁבְעִים|shiv'im|seventy}.",
"He's seventy."
],
[
"{בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?} {כַּמָּה|kama|how many, how much} {אַתָּה|ata|you (to a man)}? // {בַּת|bat|aged (a woman, a girl) · בַּת כַּמָּה? = how old?} {כַּמָּה|kama|how many, how much} {אַתְּ|at|you (to a woman)}?",
"How old are you?",
"{אֲנִי|ani|I} {בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?} {שְׁלוֹשִׁים|shloshim|thirty} {וְחָמֵשׁ|vechamesh|and five}. // {אֲנִי|ani|I} {בַּת|bat|aged (a woman, a girl) · בַּת כַּמָּה? = how old?} {שְׁלוֹשִׁים|shloshim|thirty} {וְחָמֵשׁ|vechamesh|and five}.",
"I'm thirty-five."
],
[
"{בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?} {כַּמָּה|kama|how many, how much} {הָאַבָּא|ha'aba|the dad, father} {שֶׁלְּךָ|shelcha|your, yours (to a man)}? // {בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?} {כַּמָּה|kama|how many, how much} {הָאַבָּא|ha'aba|the dad, father} {שֶׁלָּךְ|shelach|your, yours (to a woman)}?",
"How old is your dad?",
"{הוּא|hu|he} {בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?} {שִׁשִּׁים|shishim|sixty} {וְשֶׁבַע|vesheva|and seven}.",
"He's sixty-seven."
],
[
"{בַּת|bat|aged (a woman, a girl) · בַּת כַּמָּה? = how old?} {כַּמָּה|kama|how many, how much} {הָאִמָּא|ha'ima|the mom, mother} {שֶׁלְּךָ|shelcha|your, yours (to a man)}? // {בַּת|bat|aged (a woman, a girl) · בַּת כַּמָּה? = how old?} {כַּמָּה|kama|how many, how much} {הָאִמָּא|ha'ima|the mom, mother} {שֶׁלָּךְ|shelach|your, yours (to a woman)}?",
"How old is your mom?",
"{הִיא|hi|she} {בַּת|bat|aged (a woman, a girl) · בַּת כַּמָּה? = how old?} {שִׁשִּׁים|shishim|sixty} {וְאַרְבַּע|ve'arba|and four}.",
"She's sixty-four."
],
[
"{כַּמָּה|kama|how many, how much} {זֶה|ze|this, it} {חֲמִשִּׁים|chamishim|fifty} {וְאַרְבָּעִים|ve'arba'im|and forty}?",
"How much is fifty and forty?",
"{תִּשְׁעִים|tish'im|ninety}.",
"Ninety."
]
],
"s": [
[
"How old are you? (to a man)",
"{בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?} {כַּמָּה|kama|how many, how much} {אַתָּה|ata|you (to a man)}?"
],
[
"How old are you? (to a woman)",
"{בַּת|bat|aged (a woman, a girl) · בַּת כַּמָּה? = how old?} {כַּמָּה|kama|how many, how much} {אַתְּ|at|you (to a woman)}?"
],
[
"How old is your son?",
"{בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?} {כַּמָּה|kama|how many, how much} {הַבֵּן|haben|the son} {שֶׁלְּךָ|shelcha|your, yours (to a man)}?"
]
],
"x": [
[
"I'm twenty-two.",
"{אֲנִי|ani|I} {בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?} {עֶשְׂרִים|esrim|twenty} {וֶשְׁתַּיִם|veshtayim|and two}. // {אֲנִי|ani|I} {בַּת|bat|aged (a woman, a girl) · בַּת כַּמָּה? = how old?} {עֶשְׂרִים|esrim|twenty} {וֶשְׁתַּיִם|veshtayim|and two}."
],
[
"She's eighteen.",
"{הִיא|hi|she} {בַּת|bat|aged (a woman, a girl) · בַּת כַּמָּה? = how old?} {שְׁמוֹנֶה|shmone|eight} {עֶשְׂרֵה|esre|-teen · אַחַת עֶשְׂרֵה = eleven}."
],
[
"My dad is eighty.",
"{אַבָּא|aba|dad, father} {שֶׁלִּי|sheli|my, mine} {בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?} {שְׁמוֹנִים|shmonim|eighty}."
],
[
"He's fifteen.",
"{הוּא|hu|he} {בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?} {חֲמֵשׁ|chamesh|five (in 15: חֲמֵשׁ עֶשְׂרֵה)} {עֶשְׂרֵה|esre|-teen · אַחַת עֶשְׂרֵה = eleven}."
],
[
"My mom is ninety!",
"{אִמָּא|ima|mom, mother} {שֶׁלִּי|sheli|my, mine} {בַּת|bat|aged (a woman, a girl) · בַּת כַּמָּה? = how old?} {תִּשְׁעִים|tish'im|ninety}!"
]
]
},
{
"n": 29,
"id": "sp29",
"u": 4,
"t": "I can, I need to",
"he": "אני יכול, אני צריך",
"sub": "Ask for help, say what you need, and ask if something is allowed.",
"tb": [
{
"inf": "{יָכוֹל|yachol|can, is able (a man)}",
"root": "can",
"f": [
"{יָכוֹל|yachol|can, is able (a man)}",
"{יְכוֹלָה|yechola|can, is able (a woman)}",
"{יְכוֹלִים|yecholim|can (men, or a group)}",
"{יְכוֹלוֹת|yecholot|can (women)}"
],
"k": "p"
},
{
"inf": "{צָרִיךְ|tsarich|need, must (a man)}",
"root": "need, must",
"f": [
"{צָרִיךְ|tsarich|need, must (a man)}",
"{צְרִיכָה|tsricha|need, must (a woman)}",
"{צְרִיכִים|tsrichim|need, must (men, or a group)}",
"{צְרִיכוֹת|tsrichot|need, must (women)}"
],
"k": "p"
}
],
"cj": [],
"w": [
[
"יָכוֹל","yachol",
"can, is able (a man)"
],
[
"צָרִיךְ","tsarich",
"need, must (a man)"
],
[
"אֶפְשָׁר","efshar",
"it's possible; may I…?"
],
[
"אָסוּר","asur",
"it's not allowed"
],
[
"לַעֲזוֹר","la'azor",
"to help"
],
[
"דְּבָרִים","dvarim",
"things"
],
[
"בְּעָיָה","be'aya",
"a problem"
],
[
"בְּשִׂמְחָה","besimcha",
"gladly, with pleasure"
]
],
"p": [
"Before a to-form: <span class=bkin dir=rtl>{אֲנִי|ani|I} {יָכוֹל|yachol|can, is able (a man)} {לָבוֹא|lavo|to come}</span> = I can come. <span class=bkin dir=rtl>{אֲנִי|ani|I} {צָרִיךְ|tsarich|need, must (a man)} {לַעֲבוֹד|la'avod|to work}</span> = I need to work. Both match the person: <span class=bkin dir=rtl>{הִיא|hi|she} {יְכוֹלָה|yechola|can, is able (a woman)}</span>, <span class=bkin dir=rtl>{הִיא|hi|she} {צְרִיכָה|tsricha|need, must (a woman)}</span>.",
"<span class=bkin dir=rtl>{אֶפְשָׁר|efshar|it's possible; may I…?}?</span> = Is it possible? May I? It never changes: <span class=bkin dir=rtl>{אֶפְשָׁר|efshar|it's possible; may I…?} {לְשַׁלֵּם|leshalem|to pay}?</span> <span class=bkin dir=rtl>{אָסוּר|asur|it's not allowed}</span> = it's not allowed: <span class=bkin dir=rtl>{אָסוּר|asur|it's not allowed} {לֶאֱכוֹל|le'echol|to eat} {פֹּה|po|here}.</span>",
"<span class=bkin dir=rtl>{לַעֲזוֹר|la'azor|to help} {לְ|le|to}…</span> = to help someone: <span class=bkin dir=rtl>{אַתָּה|ata|you (to a man)} {יָכוֹל|yachol|can, is able (a man)} {לַעֲזוֹר|la'azor|to help} {לִי|li|to me · יֵשׁ לִי = I have}?</span>"
],
"d": [
[
"מיכל",
"{דָּוִד|david|David}, {אַתָּה|ata|you (to a man)} {יָכוֹל|yachol|can, is able (a man)} {לַעֲזוֹר|la'azor|to help} {לִי|li|to me · יֵשׁ לִי = I have}?",
"David, can you help me?"
],
[
"דוד",
"{בֶּטַח|betach|sure!}. {מָה|ma|what} {אַתְּ|at|you (to a woman)} {צְרִיכָה|tsricha|need, must (a woman)}?",
"Sure. What do you need?"
],
[
"מיכל",
"{אֲנִי|ani|I} {צְרִיכָה|tsricha|need, must (a woman)} {לִקְנוֹת|liknot|to buy} {הַרְבֵּה|harbe|a lot of, many} {דְּבָרִים|dvarim|things}, {וְאֵין|ve'ein|and there isn't, there aren't} {לִי|li|to me · יֵשׁ לִי = I have} {אוֹטוֹ|oto|a car}.",
"I need to buy a lot of things, and I don't have a car."
],
[
"דוד",
"{אֵין|ein|there isn't, there aren't} {בְּעָיָה|be'aya|a problem}! {אֲנִי|ani|I} {יָכוֹל|yachol|can, is able (a man)} {לָבוֹא|lavo|to come} {בְּחָמֵשׁ|bechamesh|at five}.",
"No problem! I can come at five."
],
[
"מיכל",
"{מְצוּיָּן|metsuyan|excellent, great}! {אֶפְשָׁר|efshar|it's possible; may I…?} {גַּם|gam|also, too} {לִשְׁתּוֹת|lishtot|to drink} {קָפֶה|kafe|coffee} {אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards}.",
"Great! We can also drink coffee afterwards."
],
[
"דוד",
"{בְּשִׂמְחָה|besimcha|gladly, with pleasure}!",
"Gladly!"
]
],
"q": [
[
"{אַתָּה|ata|you (to a man)} {יָכוֹל|yachol|can, is able (a man)} {לָבוֹא|lavo|to come} {מָחָר|machar|tomorrow}? // {אַתְּ|at|you (to a woman)} {יְכוֹלָה|yechola|can, is able (a woman)} {לָבוֹא|lavo|to come} {מָחָר|machar|tomorrow}?",
"Can you come tomorrow?",
"{כֵּן|ken|yes}, {אֲנִי|ani|I} {יָכוֹל|yachol|can, is able (a man)}. // {כֵּן|ken|yes}, {אֲנִי|ani|I} {יְכוֹלָה|yechola|can, is able (a woman)}.",
"Yes, I can."
],
[
"{מָה|ma|what} {מִיכַל|michal|Michal} {צְרִיכָה|tsricha|need, must (a woman)} {לַעֲשׂוֹת|la'asot|to do}?",
"What does Michal need to do?",
"{הִיא|hi|she} {צְרִיכָה|tsricha|need, must (a woman)} {לִקְנוֹת|liknot|to buy} {הַרְבֵּה|harbe|a lot of, many} {דְּבָרִים|dvarim|things}.",
"She needs to buy a lot of things."
],
[
"{לָמָּה|lama|why} {דָּוִד|david|David} {צָרִיךְ|tsarich|need, must (a man)} {לָבוֹא|lavo|to come}?",
"Why does David need to come?",
"{כִּי|ki|because} {לְמִיכַל|lemichal|to Michal} {אֵין|ein|there isn't, there aren't} {אוֹטוֹ|oto|a car}.",
"Because Michal doesn't have a car."
],
[
"{בְּאֵיזוֹ|be'eizo|at which · בְּאֵיזוֹ שָׁעָה = at what time} {שָׁעָה|sha'a|an hour; o'clock} {דָּוִד|david|David} {יָכוֹל|yachol|can, is able (a man)} {לָבוֹא|lavo|to come}?",
"What time can David come?",
"{בְּחָמֵשׁ|bechamesh|at five}.",
"At five."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {צָרִיךְ|tsarich|need, must (a man)} {לַעֲשׂוֹת|la'asot|to do} {הַיּוֹם|hayom|today}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {צְרִיכָה|tsricha|need, must (a woman)} {לַעֲשׂוֹת|la'asot|to do} {הַיּוֹם|hayom|today}?",
"What do you need to do today?",
"{אֲנִי|ani|I} {צָרִיךְ|tsarich|need, must (a man)} {לַעֲבוֹד|la'avod|to work}. // {אֲנִי|ani|I} {צְרִיכָה|tsricha|need, must (a woman)} {לַעֲבוֹד|la'avod|to work}.",
"I need to work."
],
[
"{אֶפְשָׁר|efshar|it's possible; may I…?} {לְשַׁלֵּם|leshalem|to pay} {פֹּה|po|here}?",
"Can I pay here?",
"{כֵּן|ken|yes}, {אֶפְשָׁר|efshar|it's possible; may I…?}.",
"Yes, you can."
],
[
"{אֶפְשָׁר|efshar|it's possible; may I…?} {לָשֶׁבֶת|lashevet|to sit} {פֹּה|po|here}?",
"May I sit here?",
"{בֶּטַח|betach|sure!}, {בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}.",
"Sure, please."
],
[
"{אַתֶּם|atem|you (to men, or a group)} {יְכוֹלִים|yecholim|can (men, or a group)} {לְדַבֵּר|ledaber|to speak, to talk} {עִבְרִית|ivrit|Hebrew} {עַכְשָׁיו|achshav|now}?",
"Can you (all) speak Hebrew now?",
"{כֵּן|ken|yes}, {אֲנַחְנוּ|anachnu|we} {יְכוֹלִים|yecholim|can (men, or a group)} {לְדַבֵּר|ledaber|to speak, to talk} {קְצָת|ktsat|a little}.",
"Yes, we can speak a little."
]
],
"s": [
[
"Can you help me?",
"{אַתָּה|ata|you (to a man)} {יָכוֹל|yachol|can, is able (a man)} {לַעֲזוֹר|la'azor|to help} {לִי|li|to me · יֵשׁ לִי = I have}?"
],
[
"What do you need?",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {צָרִיךְ|tsarich|need, must (a man)}?"
],
[
"May I sit here?",
"{אֶפְשָׁר|efshar|it's possible; may I…?} {לָשֶׁבֶת|lashevet|to sit} {פֹּה|po|here}?"
]
],
"x": [
[
"I need to go home.",
"{אֲנִי|ani|I} {צָרִיךְ|tsarich|need, must (a man)} {לָלֶכֶת|lalechet|to go, to walk} {הַבַּיְתָה|habayta|home (to home)}. // {אֲנִי|ani|I} {צְרִיכָה|tsricha|need, must (a woman)} {לָלֶכֶת|lalechet|to go, to walk} {הַבַּיְתָה|habayta|home (to home)}."
],
[
"She can't come today.",
"{הִיא|hi|she} {לֹא|lo|no, not} {יְכוֹלָה|yechola|can, is able (a woman)} {לָבוֹא|lavo|to come} {הַיּוֹם|hayom|today}."
],
[
"No problem!",
"{אֵין|ein|there isn't, there aren't} {בְּעָיָה|be'aya|a problem}!"
],
[
"You can't eat here. (It's not allowed.)",
"{אָסוּר|asur|it's not allowed} {לֶאֱכוֹל|le'echol|to eat} {פֹּה|po|here}."
],
[
"Can I pay?",
"{אֶפְשָׁר|efshar|it's possible; may I…?} {לְשַׁלֵּם|leshalem|to pay}?"
]
]
},
{
"n": 29.5,
"id": "sp29b",
"u": 4,
"t": "Allowed, worth it, must",
"he": "מותר, כדאי, חייב",
"sub": "Say what is allowed, what is worth doing, and what you have to do.",
"tb": [
{
"inf": "{חַיָּיב|chayav|must, has to (a man)}",
"root": "must",
"f": [
"{חַיָּיב|chayav|must, has to (a man)}",
"{חַיֶּיבֶת|chayevet|must, has to (a woman)}",
"{חַיָּיבִים|chayavim|must, have to (men, or a group)}",
"{חַיָּיבוֹת|chayavot|must, have to (women)}"
],
"k": "p"
}
],
"cj": [],
"w": [
[
"מוּתָּר","mutar",
"it's allowed"
],
[
"כְּדַאי","kedai",
"it's worth it; you should"
],
[
"חַיָּיב","chayav",
"must, has to (a man)"
],
[
"לְצַלֵּם","letsalem",
"to take photos"
],
[
"לִשְׂחוֹת","lischot",
"to swim"
],
[
"מוּזֵיאוֹן","muze'on",
"a museum"
]
],
"p": [
"<span class=bkin dir=rtl>{מוּתָּר|mutar|it's allowed}</span> = it's allowed. You already know <span class=bkin dir=rtl>{אָסוּר|asur|it's not allowed}</span> = it's not allowed. Both go with a to-form: <span class=bkin dir=rtl>{מוּתָּר|mutar|it's allowed} {לְצַלֵּם|letsalem|to take photos} {פֹּה|po|here}?</span> = Is it allowed to take photos here?",
"<span class=bkin dir=rtl>{כְּדַאי|kedai|it's worth it; you should}</span> = it's worth it, you should: <span class=bkin dir=rtl>{כְּדַאי|kedai|it's worth it; you should} {לִרְאוֹת|lir'ot|to see} {אֶת|et|(marks a definite object; not translated)} {הַסֶּרֶט|haseret|the movie}.</span> = The movie is worth seeing. <span class=bkin dir=rtl>{לֹא|lo|no, not} {כְּדַאי|kedai|it's worth it; you should}</span> = better not.",
"<span class=bkin dir=rtl>{חַיָּיב|chayav|must, has to (a man)}</span> / <span class=bkin dir=rtl>{חַיֶּיבֶת|chayevet|must, has to (a woman)}</span> = must, have to. Like <span class=bkin dir=rtl>{צָרִיךְ|tsarich|need, must (a man)}</span>, only stronger: <span class=bkin dir=rtl>{אֲנִי|ani|I} {חַיָּיב|chayav|must, has to (a man)} {לָלֶכֶת|lalechet|to go, to walk}.</span> = I have to go."
],
"d": [
[
"יוסי",
"{מוּתָּר|mutar|it's allowed} {לְצַלֵּם|letsalem|to take photos} {בַּמּוּזֵיאוֹן|bamuze'on|in the museum}?",
"Is it allowed to take photos in the museum?"
],
[
"דנה",
"{כֵּן|ken|yes}, {מוּתָּר|mutar|it's allowed}. {אֲבָל|aval|but} {אָסוּר|asur|it's not allowed} {לֶאֱכוֹל|le'echol|to eat} {פֹּה|po|here}.",
"Yes, it's allowed. But eating here isn't."
],
[
"יוסי",
"{אֲבָל|aval|but} {אֲנִי|ani|I} {רָעֵב|ra'ev|hungry (masculine)}!",
"But I'm hungry!"
],
[
"דנה",
"{כְּדַאי|kedai|it's worth it; you should} {לֶאֱכוֹל|le'echol|to eat} {אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards}. {יֵשׁ|yesh|there is, there are} {מִסְעָדָה|mis'ada|a restaurant} {טוֹבָה|tova|good (feminine)} {לְיַד|leyad|near, next to} {הַמּוּזֵיאוֹן|hamuze'on|the museum}.",
"You should eat later. There's a good restaurant next to the museum."
],
[
"יוסי",
"{מְצוּיָּן|metsuyan|excellent, great}. {אֲבָל|aval|but} {בְּשֵׁשׁ|beshesh|at six} {אֲנִי|ani|I} {חַיָּיב|chayav|must, has to (a man)} {לָלֶכֶת|lalechet|to go, to walk}.",
"Great. But at six I have to go."
],
[
"דנה",
"{בְּסֵדֶר|beseder|fine, OK}. {יֵשׁ|yesh|there is, there are} {לָנוּ|lanu|to us · יֵשׁ לָנוּ = we have} {שָׁעָה|sha'a|an hour; o'clock}.",
"OK. We have an hour."
]
],
"q": [
[
"{מוּתָּר|mutar|it's allowed} {לְצַלֵּם|letsalem|to take photos} {בַּמּוּזֵיאוֹן|bamuze'on|in the museum}?",
"Is it allowed to take photos in the museum?",
"{כֵּן|ken|yes}, {מוּתָּר|mutar|it's allowed}.",
"Yes, it's allowed."
],
[
"{מָה|ma|what} {אָסוּר|asur|it's not allowed} {לַעֲשׂוֹת|la'asot|to do} {שָׁם|sham|there}?",
"What isn't allowed there?",
"{אָסוּר|asur|it's not allowed} {לֶאֱכוֹל|le'echol|to eat} {שָׁם|sham|there}.",
"Eating isn't allowed there."
],
[
"{מָתַי|matai|when} {יוֹסִי|yosi|Yossi} {חַיָּיב|chayav|must, has to (a man)} {לָלֶכֶת|lalechet|to go, to walk}?",
"When does Yossi have to go?",
"{בְּשֵׁשׁ|beshesh|at six}.",
"At six."
],
[
"{מָה|ma|what} {כְּדַאי|kedai|it's worth it; you should} {לִרְאוֹת|lir'ot|to see} {בְּיִשְׂרָאֵל|beyisra'el|in Israel}?",
"What is worth seeing in Israel?",
"{כְּדַאי|kedai|it's worth it; you should} {לִרְאוֹת|lir'ot|to see} {אֶת|et|(marks a definite object; not translated)} {יְרוּשָׁלַיִם|yerushalayim|Jerusalem}.",
"Jerusalem is worth seeing."
],
[
"{מוּתָּר|mutar|it's allowed} {לְדַבֵּר|ledaber|to speak, to talk} {אַנְגְלִית|anglit|English} {בַּשִּׁיעוּר|bashi'ur|in the lesson}?",
"Is it allowed to speak English in the lesson?",
"{לֹא|lo|no, not}, {אָסוּר|asur|it's not allowed}! {רַק|rak|only, just} {עִבְרִית|ivrit|Hebrew}.",
"No, it's not allowed! Only Hebrew."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {חַיָּיב|chayav|must, has to (a man)} {לַעֲשׂוֹת|la'asot|to do} {מָחָר|machar|tomorrow}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {חַיֶּיבֶת|chayevet|must, has to (a woman)} {לַעֲשׂוֹת|la'asot|to do} {מָחָר|machar|tomorrow}?",
"What do you have to do tomorrow?",
"{אֲנִי|ani|I} {חַיָּיב|chayav|must, has to (a man)} {לַעֲבוֹד|la'avod|to work}. // {אֲנִי|ani|I} {חַיֶּיבֶת|chayevet|must, has to (a woman)} {לַעֲבוֹד|la'avod|to work}.",
"I have to work."
],
[
"{כְּדַאי|kedai|it's worth it; you should} {לִשְׂחוֹת|lischot|to swim} {בַּיָּם|bayam|in the sea} {בַּבֹּקֶר|baboker|in the morning}?",
"Is it worth swimming in the sea in the morning?",
"{כֵּן|ken|yes}, {כְּדַאי|kedai|it's worth it; you should}. {הַיָּם|hayam|the sea} {יָפֶה|yafe|beautiful, nice (masculine)} {בַּבֹּקֶר|baboker|in the morning}.",
"Yes, it's worth it. The sea is beautiful in the morning."
],
[
"{מוּתָּר|mutar|it's allowed} {לִשְׂחוֹת|lischot|to swim} {פֹּה|po|here}?",
"Is it allowed to swim here?",
"{לֹא|lo|no, not}, {פֹּה|po|here} {אָסוּר|asur|it's not allowed} {לִשְׂחוֹת|lischot|to swim}.",
"No, swimming isn't allowed here."
]
],
"s": [
[
"Is it allowed to take photos here?",
"{מוּתָּר|mutar|it's allowed} {לְצַלֵּם|letsalem|to take photos} {פֹּה|po|here}?"
],
[
"What is worth seeing in Tel Aviv?",
"{מָה|ma|what} {כְּדַאי|kedai|it's worth it; you should} {לִרְאוֹת|lir'ot|to see} {בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv}?"
],
[
"Do you have to go? (to a man)",
"{אַתָּה|ata|you (to a man)} {חַיָּיב|chayav|must, has to (a man)} {לָלֶכֶת|lalechet|to go, to walk}?"
]
],
"x": [
[
"I have to go.",
"{אֲנִי|ani|I} {חַיָּיב|chayav|must, has to (a man)} {לָלֶכֶת|lalechet|to go, to walk}. // {אֲנִי|ani|I} {חַיֶּיבֶת|chayevet|must, has to (a woman)} {לָלֶכֶת|lalechet|to go, to walk}."
],
[
"It's worth it!",
"{כְּדַאי|kedai|it's worth it; you should}!"
],
[
"Eating isn't allowed here.",
"{אָסוּר|asur|it's not allowed} {לֶאֱכוֹל|le'echol|to eat} {פֹּה|po|here}."
],
[
"Is it allowed to sit here?",
"{מוּתָּר|mutar|it's allowed} {לָשֶׁבֶת|lashevet|to sit} {פֹּה|po|here}?"
],
[
"Better not.",
"{לֹא|lo|no, not} {כְּדַאי|kedai|it's worth it; you should}."
],
[
"We have to work tomorrow.",
"{אֲנַחְנוּ|anachnu|we} {חַיָּיבִים|chayavim|must, have to (men, or a group)} {לַעֲבוֹד|la'avod|to work} {מָחָר|machar|tomorrow}."
]
]
},
{
"n": 30,
"id": "sp30",
"u": 4,
"t": "Unit 4 all together",
"he": "הכול ביחד",
"sub": "No new words. Out in the city: shopping, feelings, plans and help.",
"tb": [],
"cj": [],
"w": [],
"p": [
"You can now look for things, ask for things, pay, say how you feel, ask prices, and say what you can and need to do. This lesson mixes it all."
],
"d": [
[
"יוסי",
"{דָּנָה|dana|Dana}, {מָה|ma|what} {נִשְׁמָע|nishma|heard · מָה נִשְׁמָע = what's up?}? {אֵיךְ|eich|how} {אַתְּ|at|you (to a woman)}?",
"Dana, what's up? How are you?"
],
[
"דנה",
"{קְצָת|ktsat|a little} {עֲסוּקָה|asuka|busy (feminine)}. {אֲנִי|ani|I} {מְחַפֶּשֶׂת|mechapeset|look for, looks for (a woman)} {דִּירָה|dira|an apartment} {חֲדָשָׁה|chadasha|new (feminine)}.",
"A little busy. I'm looking for a new apartment."
],
[
"יוסי",
"{בֶּאֱמֶת|be'emet|really}? {אֲנִי|ani|I} {יָכוֹל|yachol|can, is able (a man)} {לַעֲזוֹר|la'azor|to help} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have}.",
"Really? I can help you."
],
[
"דנה",
"{תּוֹדָה|toda|thank you, thanks}! {אֲבָל|aval|but} {הַדִּירוֹת|hadirot|the apartments} {בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv} {יְקָרוֹת|yekarot|expensive (feminine plural)} {מְאוֹד|me'od|very}.",
"Thanks! But the apartments in Tel Aviv are very expensive."
],
[
"יוסי",
"{כֵּן|ken|yes}. {אַתְּ|at|you (to a woman)} {צְרִיכָה|tsricha|need, must (a woman)} {דִּירָה|dira|an apartment} {גְּדוֹלָה|gdola|big (feminine)}?",
"Yes. Do you need a big apartment?"
],
[
"דנה",
"{לֹא|lo|no, not}, {אֲנִי|ani|I} {צְרִיכָה|tsricha|need, must (a woman)} {רַק|rak|only, just} {חֶדֶר|cheder|a room} {אֶחָד|echad|one (masculine)}.",
"No, I just need one room."
],
[
"יוסי",
"{אֵין|ein|there isn't, there aren't} {בְּעָיָה|be'aya|a problem}. {אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards} {אֲנִי|ani|I} {מְסַפֵּר|mesaper|tell, tells (a man)} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have} {עַל|al|about; on} {מָקוֹם|makom|a place} {טוֹב|tov|good, well}.",
"No problem. Later I'll tell you about a good place."
]
],
"q": [
[
"{מָה|ma|what} {דָּנָה|dana|Dana} {מְחַפֶּשֶׂת|mechapeset|look for, looks for (a woman)}?",
"What is Dana looking for?",
"{הִיא|hi|she} {מְחַפֶּשֶׂת|mechapeset|look for, looks for (a woman)} {דִּירָה|dira|an apartment} {חֲדָשָׁה|chadasha|new (feminine)}.",
"She's looking for a new apartment."
],
[
"{אֵיךְ|eich|how} {הַדִּירוֹת|hadirot|the apartments} {בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv}?",
"What are the apartments in Tel Aviv like?",
"{הֵן|hen|they (women)} {יְקָרוֹת|yekarot|expensive (feminine plural)} {מְאוֹד|me'od|very}.",
"They're very expensive."
],
[
"{כַּמָּה|kama|how many, how much} {חֲדָרִים|chadarim|rooms} {דָּנָה|dana|Dana} {צְרִיכָה|tsricha|need, must (a woman)}?",
"How many rooms does Dana need?",
"{הִיא|hi|she} {צְרִיכָה|tsricha|need, must (a woman)} {רַק|rak|only, just} {חֶדֶר|cheder|a room} {אֶחָד|echad|one (masculine)}.",
"She needs just one room."
],
[
"{מִי|mi|who} {יָכוֹל|yachol|can, is able (a man)} {לַעֲזוֹר|la'azor|to help} {לָהּ|la|to her · יֵשׁ לָהּ = she has}?",
"Who can help her?",
"{יוֹסִי|yosi|Yossi} {יָכוֹל|yachol|can, is able (a man)} {לַעֲזוֹר|la'azor|to help} {לָהּ|la|to her · יֵשׁ לָהּ = she has}.",
"Yossi can help her."
],
[
"{אֵיךְ|eich|how} {אַתָּה|ata|you (to a man)} {אַחֲרֵי|acharei|after} {הָעֲבוֹדָה|ha'avoda|the work, a job}? // {אֵיךְ|eich|how} {אַתְּ|at|you (to a woman)} {אַחֲרֵי|acharei|after} {הָעֲבוֹדָה|ha'avoda|the work, a job}?",
"How are you after work?",
"{אֲנִי|ani|I} {עָיֵף|ayef|tired (masculine)} {וְרָעֵב|vera'ev|and hungry (masculine)}. // {אֲנִי|ani|I} {עֲיֵפָה|ayefa|tired (feminine)} {וֶרְעֵבָה|vere'eva|and hungry (feminine)}.",
"I'm tired and hungry."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {צָרִיךְ|tsarich|need, must (a man)} {לִקְנוֹת|liknot|to buy} {הַיּוֹם|hayom|today}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {צְרִיכָה|tsricha|need, must (a woman)} {לִקְנוֹת|liknot|to buy} {הַיּוֹם|hayom|today}?",
"What do you need to buy today?",
"{אֲנִי|ani|I} {צָרִיךְ|tsarich|need, must (a man)} {לִקְנוֹת|liknot|to buy} {לֶחֶם|lechem|bread} {וְמַיִם|vemayim|and water}. // {אֲנִי|ani|I} {צְרִיכָה|tsricha|need, must (a woman)} {לִקְנוֹת|liknot|to buy} {לֶחֶם|lechem|bread} {וְמַיִם|vemayim|and water}.",
"I need to buy bread and water."
],
[
"{אַתָּה|ata|you (to a man)} {אוֹהֵב|ohev|love, like, loves (a man)} {לְטַיֵּל|letayel|to go out and about; to travel, to take a trip}?",
"Do you like to travel?",
"{כֵּן|ken|yes}, {מְאוֹד|me'od|very}!",
"Yes, very much!"
],
[
"{מִי|mi|who} {מְשַׁלֵּם|meshalem|pay, pays (a man)} {הַיּוֹם|hayom|today}?",
"Who's paying today?",
"{הַיּוֹם|hayom|today} {אֲנִי|ani|I} {מְשַׁלֵּם|meshalem|pay, pays (a man)}! // {הַיּוֹם|hayom|today} {אֲנִי|ani|I} {מְשַׁלֶּמֶת|meshalemet|pay, pays (a woman)}!",
"Today I'm paying!"
],
[
"{בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?} {כַּמָּה|kama|how many, how much} {הָאַבָּא|ha'aba|the dad, father} {שֶׁלְּךָ|shelcha|your, yours (to a man)}? // {בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?} {כַּמָּה|kama|how many, how much} {הָאַבָּא|ha'aba|the dad, father} {שֶׁלָּךְ|shelach|your, yours (to a woman)}?",
"How old is your dad?",
"{הוּא|hu|he} {בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?} {שִׁבְעִים|shiv'im|seventy} {וְשָׁלוֹשׁ|veshalosh|and three}.",
"He's seventy-three."
],
[
"{מָה|ma|what} {כְּדַאי|kedai|it's worth it; you should} {לִרְאוֹת|lir'ot|to see} {בָּעִיר|ba'ir|in the city} {שֶׁלְּךָ|shelcha|your, yours (to a man)}? // {מָה|ma|what} {כְּדַאי|kedai|it's worth it; you should} {לִרְאוֹת|lir'ot|to see} {בָּעִיר|ba'ir|in the city} {שֶׁלָּךְ|shelach|your, yours (to a woman)}?",
"What is worth seeing in your city?",
"{כְּדַאי|kedai|it's worth it; you should} {לִרְאוֹת|lir'ot|to see} {אֶת|et|(marks a definite object; not translated)} {הַיָּם|hayam|the sea}.",
"The sea is worth seeing."
],
[
"{מוּתָּר|mutar|it's allowed} {לְצַלֵּם|letsalem|to take photos} {בַּמּוּזֵיאוֹן|bamuze'on|in the museum}?",
"Is it allowed to take photos in the museum?",
"{לֹא|lo|no, not}, {אָסוּר|asur|it's not allowed}.",
"No, it's not allowed."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {חַיָּיב|chayav|must, has to (a man)} {לַעֲשׂוֹת|la'asot|to do} {הַיּוֹם|hayom|today}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {חַיֶּיבֶת|chayevet|must, has to (a woman)} {לַעֲשׂוֹת|la'asot|to do} {הַיּוֹם|hayom|today}?",
"What do you have to do today?",
"{אֲנִי|ani|I} {חַיָּיב|chayav|must, has to (a man)} {לִקְנוֹת|liknot|to buy} {לֶחֶם|lechem|bread}. // {אֲנִי|ani|I} {חַיֶּיבֶת|chayevet|must, has to (a woman)} {לִקְנוֹת|liknot|to buy} {לֶחֶם|lechem|bread}.",
"I have to buy bread."
]
],
"s": [
[
"How much is the apartment?",
"{כַּמָּה|kama|how many, how much} {עוֹלָה|ola|cost, costs (a woman)} {הַדִּירָה|hadira|the apartment}?"
],
[
"Can I help you?",
"{אֲנִי|ani|I} {יָכוֹל|yachol|can, is able (a man)} {לַעֲזוֹר|la'azor|to help} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have}?"
],
[
"Are you busy?",
"{אַתָּה|ata|you (to a man)} {עָסוּק|asuk|busy (masculine)}?"
],
[
"What are you looking for?",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {מְחַפֵּשׂ|mechapes|look for, looks for (a man)}?"
]
],
"x": [
[
"I'm looking for something cheap.",
"{אֲנִי|ani|I} {מְחַפֵּשׂ|mechapes|look for, looks for (a man)} {מַשֶּׁהוּ|mashehu|something} {זוֹל|zol|cheap (masculine)}. // {אֲנִי|ani|I} {מְחַפֶּשֶׂת|mechapeset|look for, looks for (a woman)} {מַשֶּׁהוּ|mashehu|something} {זוֹל|zol|cheap (masculine)}."
],
[
"It costs fifty shekels.",
"{זֶה|ze|this, it} {עוֹלֶה|ole|cost, costs (a man)} {חֲמִשִּׁים|chamishim|fifty} {שְׁקָלִים|shkalim|shekels}."
],
[
"We need to help them.",
"{אֲנַחְנוּ|anachnu|we} {צְרִיכִים|tsrichim|need, must (men, or a group)} {לַעֲזוֹר|la'azor|to help} {לָהֶם|lahem|to them (men, or a group) · יֵשׁ לָהֶם = they have}."
],
[
"I'm happy, because I can come!",
"{אֲנִי|ani|I} {שָׂמֵחַ|same'ach|happy (masculine)}, {כִּי|ki|because} {אֲנִי|ani|I} {יָכוֹל|yachol|can, is able (a man)} {לָבוֹא|lavo|to come}! // {אֲנִי|ani|I} {שְׂמֵחָה|smecha|happy (feminine)}, {כִּי|ki|because} {אֲנִי|ani|I} {יְכוֹלָה|yechola|can, is able (a woman)} {לָבוֹא|lavo|to come}!"
],
[
"Gladly!",
"{בְּשִׂמְחָה|besimcha|gladly, with pleasure}!"
],
[
"I'm forty-five.",
"{אֲנִי|ani|I} {בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?} {אַרְבָּעִים|arba'im|forty} {וְחָמֵשׁ|vechamesh|and five}. // {אֲנִי|ani|I} {בַּת|bat|aged (a woman, a girl) · בַּת כַּמָּה? = how old?} {אַרְבָּעִים|arba'im|forty} {וְחָמֵשׁ|vechamesh|and five}."
],
[
"You must see the sea! (it's worth it)",
"{כְּדַאי|kedai|it's worth it; you should} {לִרְאוֹת|lir'ot|to see} {אֶת|et|(marks a definite object; not translated)} {הַיָּם|hayam|the sea}!"
]
]
},
{
"n": 31,
"id": "sp31",
"u": 5,
"t": "The מרגיש family",
"he": "מרגיש, מתחיל, מזמין",
"sub": "Feel, start, continue, explain, order: a family that starts with ma-.",
"tb": [
{
"inf": "{לְהַרְגִּישׁ|lehargish|to feel}",
"root": "ר-ג-ש",
"f": [
"{מַרְגִּישׁ|margish|feel, feels (a man)}",
"{מַרְגִּישָׁה|margisha|feel, feels (a woman)}",
"{מַרְגִּישִׁים|margishim|feel (men, or a group)}",
"{מַרְגִּישׁוֹת|margishot|feel (women)}"
],
"k": "p"
}
],
"cj": [
[
"{לְהַתְחִיל|lehatchil|to start, to begin} · {הִיא|hi|she}",
"{הִיא|hi|she} {מַתְחִילָה|matchila|start, starts (a woman)}"
],
[
"{לְהַתְחִיל|lehatchil|to start, to begin} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {מַתְחִילִים|matchilim|start (men, or a group)}"
],
[
"{לְהַמְשִׁיךְ|lehamshich|to continue, to go on} · {אֲנַחְנוּ|anachnu|we}",
"{אֲנַחְנוּ|anachnu|we} {מַמְשִׁיכִים|mamshichim|continue (men, or a group)}"
],
[
"{לְהַמְשִׁיךְ|lehamshich|to continue, to go on} · {אַתְּ|at|you (to a woman)}",
"{אַתְּ|at|you (to a woman)} {מַמְשִׁיכָה|mamshicha|continue, continues (a woman)}"
],
[
"{לְהַסְבִּיר|lehasbir|to explain} · {הוּא|hu|he}",
"{הוּא|hu|he} {מַסְבִּיר|masbir|explain, explains (a man)}"
],
[
"{לְהַסְבִּיר|lehasbir|to explain} · {הֵן|hen|they (women)}",
"{הֵן|hen|they (women)} {מַסְבִּירוֹת|masbirot|explain (women)}"
],
[
"{לְהַזְמִין|lehazmin|to order (food); to invite} · {אַתֶּם|atem|you (to men, or a group)}",
"{אַתֶּם|atem|you (to men, or a group)} {מַזְמִינִים|mazminim|order, invite (men, or a group)}"
],
[
"{לְהַזְמִין|lehazmin|to order (food); to invite} · {אֲנִי|ani|I} (a woman)",
"{אֲנִי|ani|I} {מַזְמִינָה|mazmina|order, invite, orders (a woman)}"
],
[
"{לְהַפְסִיק|lehafsik|to stop} · {אַתָּה|ata|you (to a man)}",
"{אַתָּה|ata|you (to a man)} {מַפְסִיק|mafsik|stop, stops (a man)}"
],
[
"{לְהַפְסִיק|lehafsik|to stop} · {הִיא|hi|she}",
"{הִיא|hi|she} {מַפְסִיקָה|mafsika|stop, stops (a woman)}"
]
],
"w": [
[
"לְהַרְגִּישׁ","lehargish",
"to feel"
],
[
"לְהַתְחִיל","lehatchil",
"to start, to begin"
],
[
"לְהַמְשִׁיךְ","lehamshich",
"to continue, to go on"
],
[
"לְהַסְבִּיר","lehasbir",
"to explain"
],
[
"לְהַזְמִין","lehazmin",
"to order (food); to invite"
],
[
"לְהַפְסִיק","lehafsik",
"to stop"
]
],
"p": [
"This family's present starts with <b>ma-</b>: <span class=bkin dir=rtl>{מַרְגִּישׁ|margish|feel, feels (a man)}</span>, <span class=bkin dir=rtl>{מַתְחִיל|matchil|start, starts (a man)}</span>, <span class=bkin dir=rtl>{מַזְמִין|mazmin|order, invite, orders (a man)}</span>.",
"A woman's form ends in <b>-a</b>: <span class=bkin dir=rtl>{מַרְגִּישָׁה|margisha|feel, feels (a woman)}</span>, <span class=bkin dir=rtl>{מַתְחִילָה|matchila|start, starts (a woman)}</span>. The to-form starts with <b>leha-</b>: <span class=bkin dir=rtl>{לְהַרְגִּישׁ|lehargish|to feel}</span>, <span class=bkin dir=rtl>{לְהַתְחִיל|lehatchil|to start, to begin}</span>.",
"<span class=bkin dir=rtl>{אֵיךְ|eich|how} {אַתָּה|ata|you (to a man)} {מַרְגִּישׁ|margish|feel, feels (a man)}?</span> = How do you feel? <span class=bkin dir=rtl>{מַזְמִין|mazmin|order, invite, orders (a man)}</span> = order (food), and also invite."
],
"d": [
[
"דנה",
"{יוֹסִי|yosi|Yossi}, {אֵיךְ|eich|how} {אַתָּה|ata|you (to a man)} {מַרְגִּישׁ|margish|feel, feels (a man)}?",
"Yossi, how do you feel?"
],
[
"יוסי",
"{אֲנִי|ani|I} {מַרְגִּישׁ|margish|feel, feels (a man)} {טוֹב|tov|good, well}, {תּוֹדָה|toda|thank you, thanks}.",
"I feel good, thanks."
],
[
"דנה",
"{מָתַי|matai|when} {הַשִּׁיעוּר|hashi'ur|the lesson} {מַתְחִיל|matchil|start, starts (a man)}?",
"When does the lesson start?"
],
[
"יוסי",
"{בְּשֵׁשׁ|beshesh|at six}. {הַמּוֹרָה|hamora|the teacher (a woman)} {מַסְבִּירָה|masbira|explain, explains (a woman)} {טוֹב|tov|good, well} {מְאוֹד|me'od|very}!",
"At six. The teacher explains very well!"
],
[
"דנה",
"{אַתָּה|ata|you (to a man)} {מַמְשִׁיךְ|mamshich|continue, continues (a man)} {לִלְמוֹד|lilmod|to learn, to study} {עִבְרִית|ivrit|Hebrew}?",
"Are you going on studying Hebrew?"
],
[
"יוסי",
"{כֵּן|ken|yes}, {אֲנִי|ani|I} {לֹא|lo|no, not} {רוֹצֶה|rotse|want, wants (a man)} {לְהַפְסִיק|lehafsik|to stop}!",
"Yes, I don't want to stop!"
],
[
"דנה",
"{מְצוּיָּן|metsuyan|excellent, great}! {אַחֲרֵי|acharei|after} {הַשִּׁיעוּר|hashi'ur|the lesson} {אֲנַחְנוּ|anachnu|we} {מַזְמִינִים|mazminim|order, invite (men, or a group)} {פָלָאפֶל|falafel|falafel}?",
"Great! After the lesson shall we order falafel?"
]
],
"q": [
[
"{אֵיךְ|eich|how} {אַתָּה|ata|you (to a man)} {מַרְגִּישׁ|margish|feel, feels (a man)} {הַיּוֹם|hayom|today}? // {אֵיךְ|eich|how} {אַתְּ|at|you (to a woman)} {מַרְגִּישָׁה|margisha|feel, feels (a woman)} {הַיּוֹם|hayom|today}?",
"How do you feel today?",
"{אֲנִי|ani|I} {מַרְגִּישׁ|margish|feel, feels (a man)} {טוֹב|tov|good, well}. // {אֲנִי|ani|I} {מַרְגִּישָׁה|margisha|feel, feels (a woman)} {טוֹב|tov|good, well}.",
"I feel good."
],
[
"{מָתַי|matai|when} {הַשִּׁיעוּר|hashi'ur|the lesson} {מַתְחִיל|matchil|start, starts (a man)}?",
"When does the lesson start?",
"{בְּשֵׁשׁ|beshesh|at six}.",
"At six."
],
[
"{מִי|mi|who} {מַסְבִּיר|masbir|explain, explains (a man)} {טוֹב|tov|good, well}?",
"Who explains well?",
"{הַמּוֹרָה|hamora|the teacher (a woman)} {מַסְבִּירָה|masbira|explain, explains (a woman)} {טוֹב|tov|good, well} {מְאוֹד|me'od|very}.",
"The teacher explains very well."
],
[
"{יוֹסִי|yosi|Yossi} {מַמְשִׁיךְ|mamshich|continue, continues (a man)} {לִלְמוֹד|lilmod|to learn, to study} {עִבְרִית|ivrit|Hebrew}?",
"Is Yossi going on studying Hebrew?",
"{כֵּן|ken|yes}, {הוּא|hu|he} {לֹא|lo|no, not} {רוֹצֶה|rotse|want, wants (a man)} {לְהַפְסִיק|lehafsik|to stop}.",
"Yes, he doesn't want to stop."
],
[
"{מָה|ma|what} {הֵם|hem|they (men, or a group)} {מַזְמִינִים|mazminim|order, invite (men, or a group)} {אַחֲרֵי|acharei|after} {הַשִּׁיעוּר|hashi'ur|the lesson}?",
"What are they ordering after the lesson?",
"{הֵם|hem|they (men, or a group)} {מַזְמִינִים|mazminim|order, invite (men, or a group)} {פָלָאפֶל|falafel|falafel}.",
"They're ordering falafel."
],
[
"{בְּאֵיזוֹ|be'eizo|at which · בְּאֵיזוֹ שָׁעָה = at what time} {שָׁעָה|sha'a|an hour; o'clock} {אַתָּה|ata|you (to a man)} {מַתְחִיל|matchil|start, starts (a man)} {לַעֲבוֹד|la'avod|to work}? // {בְּאֵיזוֹ|be'eizo|at which · בְּאֵיזוֹ שָׁעָה = at what time} {שָׁעָה|sha'a|an hour; o'clock} {אַתְּ|at|you (to a woman)} {מַתְחִילָה|matchila|start, starts (a woman)} {לַעֲבוֹד|la'avod|to work}?",
"What time do you start work?",
"{אֲנִי|ani|I} {מַתְחִיל|matchil|start, starts (a man)} {בְּשֶׁבַע|besheva|at seven}. // {אֲנִי|ani|I} {מַתְחִילָה|matchila|start, starts (a woman)} {בְּשֶׁבַע|besheva|at seven}.",
"I start at seven."
],
[
"{אַתָּה|ata|you (to a man)} {מַרְגִּישׁ|margish|feel, feels (a man)} {עָיֵף|ayef|tired (masculine)}? // {אַתְּ|at|you (to a woman)} {מַרְגִּישָׁה|margisha|feel, feels (a woman)} {עֲיֵפָה|ayefa|tired (feminine)}?",
"Do you feel tired?",
"{קְצָת|ktsat|a little}.",
"A little."
],
[
"{מָה|ma|what} {אַתֶּם|atem|you (to men, or a group)} {מַזְמִינִים|mazminim|order, invite (men, or a group)}?",
"What are you (all) ordering?",
"{אֲנַחְנוּ|anachnu|we} {מַזְמִינִים|mazminim|order, invite (men, or a group)} {סָלָט|salat|a salad} {וְמִיץ|vemits|and juice}.",
"We're ordering a salad and juice."
]
],
"s": [
[
"How do you feel?",
"{אֵיךְ|eich|how} {אַתָּה|ata|you (to a man)} {מַרְגִּישׁ|margish|feel, feels (a man)}?"
],
[
"When does the lesson start?",
"{מָתַי|matai|when} {הַשִּׁיעוּר|hashi'ur|the lesson} {מַתְחִיל|matchil|start, starts (a man)}?"
],
[
"What are you ordering?",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {מַזְמִין|mazmin|order, invite, orders (a man)}?"
]
],
"x": [
[
"Today I feel very good.",
"{הַיּוֹם|hayom|today} {אֲנִי|ani|I} {מַרְגִּישׁ|margish|feel, feels (a man)} {טוֹב|tov|good, well} {מְאוֹד|me'od|very}. // {הַיּוֹם|hayom|today} {אֲנִי|ani|I} {מַרְגִּישָׁה|margisha|feel, feels (a woman)} {טוֹב|tov|good, well} {מְאוֹד|me'od|very}."
],
[
"The movie starts at eight.",
"{הַסֶּרֶט|haseret|the movie} {מַתְחִיל|matchil|start, starts (a man)} {בִּשְׁמוֹנֶה|bishmone|at eight}."
],
[
"She explains very well.",
"{הִיא|hi|she} {מַסְבִּירָה|masbira|explain, explains (a woman)} {טוֹב|tov|good, well} {מְאוֹד|me'od|very}."
],
[
"We're continuing tomorrow.",
"{אֲנַחְנוּ|anachnu|we} {מַמְשִׁיכִים|mamshichim|continue (men, or a group)} {מָחָר|machar|tomorrow}."
],
[
"I don't want to stop.",
"{אֲנִי|ani|I} {לֹא|lo|no, not} {רוֹצֶה|rotse|want, wants (a man)} {לְהַפְסִיק|lehafsik|to stop}. // {אֲנִי|ani|I} {לֹא|lo|no, not} {רוֹצָה|rotsa|want, wants (a woman)} {לְהַפְסִיק|lehafsik|to stop}."
]
]
},
{
"n": 32,
"id": "sp32",
"u": 5,
"t": "At the café",
"he": "בבית קפה",
"sub": "Order like a local, ask for the bill, and say with and without.",
"tb": [],
"cj": [
[
"{לְקַבֵּל|lekabel|to get, to receive} · {הִיא|hi|she}",
"{הִיא|hi|she} {מְקַבֶּלֶת|mekabelet|get, gets (a woman)}"
],
[
"{לְקַבֵּל|lekabel|to get, to receive} · {אֲנַחְנוּ|anachnu|we}",
"{אֲנַחְנוּ|anachnu|we} {מְקַבְּלִים|mekablim|get (men, or a group)}"
],
[
"{לְקַבֵּל|lekabel|to get, to receive} · {הוּא|hu|he}",
"{הוּא|hu|he} {מְקַבֵּל|mekabel|get, gets (a man)}"
]
],
"w": [
[
"מֶלְצָרִית","meltsarit",
"a waitress"
],
[
"מֶלְצַר","meltsar",
"a waiter"
],
[
"תַּפְרִיט","tafrit",
"a menu"
],
[
"חֶשְׁבּוֹן","cheshbon",
"a bill"
],
[
"בְּלִי","bli",
"without"
],
[
"סוּכָּר","sukar",
"sugar"
],
[
"נַעְנַע","na'na",
"mint"
],
[
"כּוֹס","kos",
"a glass, a cup (of)"
],
[
"לְקַבֵּל","lekabel",
"to get, to receive"
]
],
"p": [
"<span class=bkin dir=rtl>{אֶפְשָׁר|efshar|it's possible; may I…?} {לְקַבֵּל|lekabel|to get, to receive}…?</span> = Can I have…? The polite way to order: <span class=bkin dir=rtl>{אֶפְשָׁר|efshar|it's possible; may I…?} {לְקַבֵּל|lekabel|to get, to receive} {אֶת|et|(marks a definite object; not translated)} {הַתַּפְרִיט|hatafrit|the menu}?</span>",
"<span class=bkin dir=rtl>{עִם|im|with}</span> and <span class=bkin dir=rtl>{בְּלִי|bli|without}</span>: <span class=bkin dir=rtl>{תֵּה|te|tea} {עִם|im|with} {נַעְנַע|na'na|mint}</span>, <span class=bkin dir=rtl>{קָפֶה|kafe|coffee} {בְּלִי|bli|without} {סוּכָּר|sukar|sugar}</span>.",
"At the end: <span class=bkin dir=rtl>{אֶפְשָׁר|efshar|it's possible; may I…?} {אֶת|et|(marks a definite object; not translated)} {הַחֶשְׁבּוֹן|hacheshbon|the bill}?</span> = Can we have the bill?"
],
"d": [
[
"המלצרית",
"{שָׁלוֹם|shalom|hello}! {מָה|ma|what} {אַתֶּם|atem|you (to men, or a group)} {רוֹצִים|rotsim|want (men, or a group)} {לְהַזְמִין|lehazmin|to order (food); to invite}?",
"Hi! What would you like to order?"
],
[
"דוד",
"{אֶפְשָׁר|efshar|it's possible; may I…?} {לְקַבֵּל|lekabel|to get, to receive} {אֶת|et|(marks a definite object; not translated)} {הַתַּפְרִיט|hatafrit|the menu}?",
"Can we have the menu?"
],
[
"המלצרית",
"{בֶּטַח|betach|sure!}, {בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}.",
"Sure, here you go."
],
[
"דוד",
"{אֲנִי|ani|I} {רוֹצֶה|rotse|want, wants (a man)} {קָפֶה|kafe|coffee} {בְּלִי|bli|without} {סוּכָּר|sukar|sugar}, {וְסָלָט|vesalat|and a salad}.",
"I'd like coffee without sugar, and a salad."
],
[
"מיכל",
"{וַאֲנִי|va'ani|and I} {רוֹצָה|rotsa|want, wants (a woman)} {תֵּה|te|tea} {עִם|im|with} {נַעְנַע|na'na|mint}, {וְכוֹס|vekos|and a glass, a cup (of)} {מַיִם|mayim|water}, {בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}.",
"And I'd like tea with mint, and a glass of water, please."
],
[
"המלצרית",
"{מְצוּיָּן|metsuyan|excellent, great}.",
"Great."
],
[
"דוד",
"{סְלִיחָה|slicha|excuse me; sorry}, {אֶפְשָׁר|efshar|it's possible; may I…?} {אֶת|et|(marks a definite object; not translated)} {הַחֶשְׁבּוֹן|hacheshbon|the bill}?",
"Excuse me, can we have the bill?"
]
],
"q": [
[
"{מָה|ma|what} {דָּוִד|david|David} {מַזְמִין|mazmin|order, invite, orders (a man)}?",
"What is David ordering?",
"{הוּא|hu|he} {מַזְמִין|mazmin|order, invite, orders (a man)} {קָפֶה|kafe|coffee} {בְּלִי|bli|without} {סוּכָּר|sukar|sugar}, {וְסָלָט|vesalat|and a salad}.",
"He's ordering coffee without sugar, and a salad."
],
[
"{מָה|ma|what} {מִיכַל|michal|Michal} {רוֹצָה|rotsa|want, wants (a woman)}?",
"What does Michal want?",
"{הִיא|hi|she} {רוֹצָה|rotsa|want, wants (a woman)} {תֵּה|te|tea} {עִם|im|with} {נַעְנַע|na'na|mint}, {וְכוֹס|vekos|and a glass, a cup (of)} {מַיִם|mayim|water}.",
"She wants tea with mint, and a glass of water."
],
[
"{אַתָּה|ata|you (to a man)} {שׁוֹתֶה|shote|drink, drinks (a man)} {קָפֶה|kafe|coffee} {עִם|im|with} {סוּכָּר|sukar|sugar}? // {אַתְּ|at|you (to a woman)} {שׁוֹתָה|shota|drink, drinks (a woman)} {קָפֶה|kafe|coffee} {עִם|im|with} {סוּכָּר|sukar|sugar}?",
"Do you drink coffee with sugar?",
"{לֹא|lo|no, not}, {בְּלִי|bli|without} {סוּכָּר|sukar|sugar}.",
"No, without sugar."
],
[
"{מָה|ma|what} {דָּוִד|david|David} {מְבַקֵּשׁ|mevakesh|ask for, asks for (a man)} {בַּסּוֹף|basof|in the end, at the end}?",
"What does David ask for at the end?",
"{הוּא|hu|he} {מְבַקֵּשׁ|mevakesh|ask for, asks for (a man)} {אֶת|et|(marks a definite object; not translated)} {הַחֶשְׁבּוֹן|hacheshbon|the bill}.",
"He asks for the bill."
],
[
"{מָה|ma|what} {הֵם|hem|they (men, or a group)} {מְקַבְּלִים|mekablim|get (men, or a group)}?",
"What do they get?",
"{הֵם|hem|they (men, or a group)} {מְקַבְּלִים|mekablim|get (men, or a group)} {אֶת|et|(marks a definite object; not translated)} {הַתַּפְרִיט|hatafrit|the menu}.",
"They get the menu."
],
[
"{אֶפְשָׁר|efshar|it's possible; may I…?} {לְקַבֵּל|lekabel|to get, to receive} {כּוֹס|kos|a glass, a cup (of)} {מַיִם|mayim|water}?",
"Can I have a glass of water?",
"{בֶּטַח|betach|sure!}, {בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}.",
"Sure, here you go."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {אוֹהֵב|ohev|love, like, loves (a man)} {לְהַזְמִין|lehazmin|to order (food); to invite} {בְּמִסְעָדָה|bemis'ada|in a restaurant}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)} {לְהַזְמִין|lehazmin|to order (food); to invite} {בְּמִסְעָדָה|bemis'ada|in a restaurant}?",
"What do you like to order in a restaurant?",
"{אֲנִי|ani|I} {אוֹהֵב|ohev|love, like, loves (a man)} {לְהַזְמִין|lehazmin|to order (food); to invite} {סָלָט|salat|a salad}. // {אֲנִי|ani|I} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)} {לְהַזְמִין|lehazmin|to order (food); to invite} {סָלָט|salat|a salad}.",
"I like to order a salad."
],
[
"{הַתַּפְרִיט|hatafrit|the menu} {בְּעִבְרִית|be'ivrit|in Hebrew}?",
"Is the menu in Hebrew?",
"{כֵּן|ken|yes}, {אֲבָל|aval|but} {יֵשׁ|yesh|there is, there are} {גַּם|gam|also, too} {תַּפְרִיט|tafrit|a menu} {בְּאַנְגְלִית|be'anglit|in English}.",
"Yes, but there's also a menu in English."
]
],
"s": [
[
"Can I have the menu?",
"{אֶפְשָׁר|efshar|it's possible; may I…?} {לְקַבֵּל|lekabel|to get, to receive} {אֶת|et|(marks a definite object; not translated)} {הַתַּפְרִיט|hatafrit|the menu}?"
],
[
"Can we have the bill?",
"{אֶפְשָׁר|efshar|it's possible; may I…?} {אֶת|et|(marks a definite object; not translated)} {הַחֶשְׁבּוֹן|hacheshbon|the bill}?"
],
[
"Is there tea with mint?",
"{יֵשׁ|yesh|there is, there are} {תֵּה|te|tea} {עִם|im|with} {נַעְנַע|na'na|mint}?"
]
],
"x": [
[
"A glass of water, please.",
"{כּוֹס|kos|a glass, a cup (of)} {מַיִם|mayim|water}, {בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}."
],
[
"Coffee without sugar.",
"{קָפֶה|kafe|coffee} {בְּלִי|bli|without} {סוּכָּר|sukar|sugar}."
],
[
"I'd like to order a salad.",
"{אֲנִי|ani|I} {רוֹצֶה|rotse|want, wants (a man)} {לְהַזְמִין|lehazmin|to order (food); to invite} {סָלָט|salat|a salad}. // {אֲנִי|ani|I} {רוֹצָה|rotsa|want, wants (a woman)} {לְהַזְמִין|lehazmin|to order (food); to invite} {סָלָט|salat|a salad}."
],
[
"Excuse me, can I have the bill?",
"{סְלִיחָה|slicha|excuse me; sorry}, {אֶפְשָׁר|efshar|it's possible; may I…?} {אֶת|et|(marks a definite object; not translated)} {הַחֶשְׁבּוֹן|hacheshbon|the bill}?"
]
]
},
{
"n": 32.5,
"id": "sp32b",
"u": 5,
"t": "More, less, the most",
"he": "יותר, פחות, הכי",
"sub": "Compare things: better, cheaper, the best.",
"tb": [],
"cj": [],
"w": [
[
"יוֹתֵר","yoter",
"more"
],
[
"פָּחוֹת","pachot",
"less"
],
[
"כְּמוֹ","kmo",
"like, as"
],
[
"הֲכִי","hachi",
"the most · הֲכִי טוֹב = the best"
],
[
"טָעִים","ta'im",
"tasty (masculine)"
],
[
"יִשְׂרְאֵלִי","yisra'eli",
"an Israeli (a man)"
]
],
"p": [
"<span class=bkin dir=rtl>{יוֹתֵר|yoter|more}</span> = more, <span class=bkin dir=rtl>{פָּחוֹת|pachot|less}</span> = less. They come before the describing word: <span class=bkin dir=rtl>{יוֹתֵר|yoter|more} {טוֹב|tov|good, well}</span> = better. <span class=bkin dir=rtl>{פָּחוֹת|pachot|less} {יָקָר|yakar|expensive (masculine)}</span> = less expensive.",
"<b>Than</b> is <span class=bkin dir=rtl>{מִ|mi|than (stuck to the next word)}</span> (or <span class=bkin dir=rtl>{מֵ|me|than (before ha-)}</span> before <b>ha-</b>), stuck to the next word: <span class=bkin dir=rtl>{הַתֵּה|hate|the tea} {יוֹתֵר|yoter|more} {זוֹל|zol|cheap (masculine)} {מֵהַקָּפֶה|mehakafe|than the coffee}.</span> = The tea is cheaper than the coffee.",
"<span class=bkin dir=rtl>{הֲכִי|hachi|the most · הֲכִי טוֹב = the best}</span> = the most: <span class=bkin dir=rtl>{הֲכִי|hachi|the most · הֲכִי טוֹב = the best} {טוֹב|tov|good, well}</span> = the best. <span class=bkin dir=rtl>{זֶה|ze|this, it} {הַקָּפֶה|hakafe|the coffee} {הֲכִי|hachi|the most · הֲכִי טוֹב = the best} {טוֹב|tov|good, well} {בָּעִיר|ba'ir|in the city}!</span> = This is the best coffee in the city!",
"<span class=bkin dir=rtl>{כְּמוֹ|kmo|like, as}</span> = like, as: <span class=bkin dir=rtl>{הוּא|hu|he} {מְדַבֵּר|medaber|speak, speaks (a man)} {כְּמוֹ|kmo|like, as} {יִשְׂרְאֵלִי|yisra'eli|an Israeli (a man)}!</span> = He talks like an Israeli!"
],
"d": [
[
"יוסי",
"{הַקָּפֶה|hakafe|the coffee} {פֹּה|po|here} {יוֹתֵר|yoter|more} {טוֹב|tov|good, well} {מֵהַקָּפֶה|mehakafe|than the coffee} {בָּעֲבוֹדָה|ba'avoda|at work}.",
"The coffee here is better than the coffee at work."
],
[
"דנה",
"{כֵּן|ken|yes}, {אֲבָל|aval|but} {הוּא|hu|he} {גַּם|gam|also, too} {יוֹתֵר|yoter|more} {יָקָר|yakar|expensive (masculine)}.",
"Yes, but it's also more expensive."
],
[
"יוסי",
"{כַּמָּה|kama|how many, how much} {הוּא|hu|he} {עוֹלֶה|ole|cost, costs (a man)}?",
"How much does it cost?"
],
[
"דנה",
"{עֶשְׂרִים|esrim|twenty} {שְׁקָלִים|shkalim|shekels}.",
"Twenty shekels."
],
[
"יוסי",
"{זֶה|ze|this, it} {הַקָּפֶה|hakafe|the coffee} {הֲכִי|hachi|the most · הֲכִי טוֹב = the best} {יָקָר|yakar|expensive (masculine)} {בָּעִיר|ba'ir|in the city}!",
"That's the most expensive coffee in the city!"
],
[
"דנה",
"{אֲבָל|aval|but} {גַּם|gam|also, too} {הֲכִי|hachi|the most · הֲכִי טוֹב = the best} {טָעִים|ta'im|tasty (masculine)}!",
"But also the tastiest!"
],
[
"יוסי",
"{טוֹב|tov|good, well}. {מֵהַיּוֹם|mehayom|from today} {אֲנִי|ani|I} {שׁוֹתֶה|shote|drink, drinks (a man)} {פָּחוֹת|pachot|less} {קָפֶה|kafe|coffee}, {וְיוֹתֵר|veyoter|and more} {מַיִם|mayim|water}.",
"OK. From today I drink less coffee, and more water."
]
],
"q": [
[
"{מָה|ma|what} {יוֹתֵר|yoter|more} {טוֹב|tov|good, well}, {הַקָּפֶה|hakafe|the coffee} {פֹּה|po|here} {אוֹ|o|or} {הַקָּפֶה|hakafe|the coffee} {בָּעֲבוֹדָה|ba'avoda|at work}?",
"Which is better, the coffee here or the coffee at work?",
"{הַקָּפֶה|hakafe|the coffee} {פֹּה|po|here}.",
"The coffee here."
],
[
"{הַקָּפֶה|hakafe|the coffee} {פֹּה|po|here} {יוֹתֵר|yoter|more} {זוֹל|zol|cheap (masculine)}?",
"Is the coffee here cheaper?",
"{לֹא|lo|no, not}, {הוּא|hu|he} {יוֹתֵר|yoter|more} {יָקָר|yakar|expensive (masculine)}.",
"No, it's more expensive."
],
[
"{מָה|ma|what} {יוֹסִי|yosi|Yossi} {שׁוֹתֶה|shote|drink, drinks (a man)} {מֵהַיּוֹם|mehayom|from today}?",
"What does Yossi drink from today?",
"{פָּחוֹת|pachot|less} {קָפֶה|kafe|coffee}, {וְיוֹתֵר|veyoter|and more} {מַיִם|mayim|water}.",
"Less coffee, and more water."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {אוֹהֵב|ohev|love, like, loves (a man)} {יוֹתֵר|yoter|more}, {קָפֶה|kafe|coffee} {אוֹ|o|or} {תֵּה|te|tea}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)} {יוֹתֵר|yoter|more}, {קָפֶה|kafe|coffee} {אוֹ|o|or} {תֵּה|te|tea}?",
"What do you like more, coffee or tea?",
"{אֲנִי|ani|I} {אוֹהֵב|ohev|love, like, loves (a man)} {תֵּה|te|tea} {יוֹתֵר|yoter|more}. // {אֲנִי|ani|I} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)} {תֵּה|te|tea} {יוֹתֵר|yoter|more}.",
"I like tea more."
],
[
"{אֵיזוֹ|eizo|which (feminine)} {עִיר|ir|a city} {הֲכִי|hachi|the most · הֲכִי טוֹב = the best} {יָפָה|yafa|beautiful, nice (feminine)} {בְּיִשְׂרָאֵל|beyisra'el|in Israel}?",
"Which city is the most beautiful in Israel?",
"{יְרוּשָׁלַיִם|yerushalayim|Jerusalem}!",
"Jerusalem!"
],
[
"{עִבְרִית|ivrit|Hebrew} {יוֹתֵר|yoter|more} {יָפָה|yafa|beautiful, nice (feminine)} {מֵאַנְגְלִית|me'anglit|than English}?",
"Is Hebrew more beautiful than English?",
"{כֵּן|ken|yes}, {הִיא|hi|she} {הֲכִי|hachi|the most · הֲכִי טוֹב = the best} {יָפָה|yafa|beautiful, nice (feminine)}!",
"Yes, it's the most beautiful!"
],
[
"{הַתֵּה|hate|the tea} {יוֹתֵר|yoter|more} {זוֹל|zol|cheap (masculine)} {מֵהַקָּפֶה|mehakafe|than the coffee}?",
"Is the tea cheaper than the coffee?",
"{כֵּן|ken|yes}, {הוּא|hu|he} {יוֹתֵר|yoter|more} {זוֹל|zol|cheap (masculine)}.",
"Yes, it's cheaper."
],
[
"{מִי|mi|who} {מְדַבֵּר|medaber|speak, speaks (a man)} {עִבְרִית|ivrit|Hebrew} {כְּמוֹ|kmo|like, as} {יִשְׂרְאֵלִי|yisra'eli|an Israeli (a man)}?",
"Who speaks Hebrew like an Israeli?",
"{הַמּוֹרֶה|hamore|the teacher (a man)}!",
"The teacher!"
]
],
"s": [
[
"What do you like more, coffee or tea?",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {אוֹהֵב|ohev|love, like, loves (a man)} {יוֹתֵר|yoter|more}, {קָפֶה|kafe|coffee} {אוֹ|o|or} {תֵּה|te|tea}?"
],
[
"Which city is the most beautiful?",
"{אֵיזוֹ|eizo|which (feminine)} {עִיר|ir|a city} {הֲכִי|hachi|the most · הֲכִי טוֹב = the best} {יָפָה|yafa|beautiful, nice (feminine)}?"
],
[
"Is it cheaper?",
"{זֶה|ze|this, it} {יוֹתֵר|yoter|more} {זוֹל|zol|cheap (masculine)}?"
]
],
"x": [
[
"The tea is cheaper than the coffee.",
"{הַתֵּה|hate|the tea} {יוֹתֵר|yoter|more} {זוֹל|zol|cheap (masculine)} {מֵהַקָּפֶה|mehakafe|than the coffee}."
],
[
"This is the best restaurant in the city.",
"{זֹאת|zot|this (for a feminine word)} {הַמִּסְעָדָה|hamis'ada|the restaurant} {הֲכִי|hachi|the most · הֲכִי טוֹב = the best} {טוֹבָה|tova|good (feminine)} {בָּעִיר|ba'ir|in the city}."
],
[
"I drink less coffee.",
"{אֲנִי|ani|I} {שׁוֹתֶה|shote|drink, drinks (a man)} {פָּחוֹת|pachot|less} {קָפֶה|kafe|coffee}. // {אֲנִי|ani|I} {שׁוֹתָה|shota|drink, drinks (a woman)} {פָּחוֹת|pachot|less} {קָפֶה|kafe|coffee}."
],
[
"She speaks like an Israeli.",
"{הִיא|hi|she} {מְדַבֶּרֶת|medaberet|speak, speaks (a woman)} {כְּמוֹ|kmo|like, as} {יִשְׂרְאֵלִית|yisra'elit|an Israeli (a woman)}."
],
[
"The coffee here is very tasty.",
"{הַקָּפֶה|hakafe|the coffee} {פֹּה|po|here} {טָעִים|ta'im|tasty (masculine)} {מְאוֹד|me'od|very}."
]
]
},
{
"n": 33,
"id": "sp33",
"u": 5,
"t": "The מתקשר family",
"he": "מתקשר, מתלבש, מתאמן",
"sub": "Call, get dressed, shower, work out: a family that starts with mit-.",
"tb": [
{
"inf": "{לְהִתְקַשֵּׁר|lehitkasher|to call (on the phone)}",
"root": "ק-ש-ר",
"f": [
"{מִתְקַשֵּׁר|mitkasher|call, calls (a man)}",
"{מִתְקַשֶּׁרֶת|mitkasheret|call, calls (a woman)}",
"{מִתְקַשְּׁרִים|mitkashrim|call (men, or a group)}",
"{מִתְקַשְּׁרוֹת|mitkashrot|call (women)}"
],
"k": "p"
}
],
"cj": [
[
"{לְהִתְלַבֵּשׁ|lehitlabesh|to get dressed} · {הִיא|hi|she}",
"{הִיא|hi|she} {מִתְלַבֶּשֶׁת|mitlabeshet|get dressed, gets dressed (a woman)}"
],
[
"{לְהִתְלַבֵּשׁ|lehitlabesh|to get dressed} · {אֲנַחְנוּ|anachnu|we}",
"{אֲנַחְנוּ|anachnu|we} {מִתְלַבְּשִׁים|mitlabshim|get dressed (men, or a group)}"
],
[
"{לְהִתְקַלֵּחַ|lehitkale'ach|to shower} · {הוּא|hu|he}",
"{הוּא|hu|he} {מִתְקַלֵּחַ|mitkale'ach|shower, showers (a man)}"
],
[
"{לְהִתְקַלֵּחַ|lehitkale'ach|to shower} · {אַתְּ|at|you (to a woman)}",
"{אַתְּ|at|you (to a woman)} {מִתְקַלַּחַת|mitkalachat|shower, showers (a woman)}"
],
[
"{לְהִתְאַמֵּן|lehit'amen|to work out, to practice} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {מִתְאַמְּנִים|mit'amnim|work out (men, or a group)}"
],
[
"{לְהִתְאַמֵּן|lehit'amen|to work out, to practice} · {הִיא|hi|she}",
"{הִיא|hi|she} {מִתְאַמֶּנֶת|mit'amenet|work out, works out (a woman)}"
],
[
"{לְהִתְרַגֵּשׁ|lehitragesh|to get excited} · {אֲנִי|ani|I} (a man)",
"{אֲנִי|ani|I} {מִתְרַגֵּשׁ|mitragesh|be excited, is excited (a man)}"
],
[
"{לְהִתְרַגֵּשׁ|lehitragesh|to get excited} · {אַתֶּן|aten|you (to women)}",
"{אַתֶּן|aten|you (to women)} {מִתְרַגְּשׁוֹת|mitragshot|be excited (women)}"
]
],
"w": [
[
"לְהִתְקַשֵּׁר","lehitkasher",
"to call (on the phone)"
],
[
"לְהִתְלַבֵּשׁ","lehitlabesh",
"to get dressed"
],
[
"לְהִתְקַלֵּחַ","lehitkale'ach",
"to shower"
],
[
"לְהִתְאַמֵּן","lehit'amen",
"to work out, to practice"
],
[
"לְהִתְרַגֵּשׁ","lehitragesh",
"to get excited"
],
[
"בֹּקֶר","boker",
"morning"
],
[
"לְבַד","levad",
"alone, by myself"
]
],
"p": [
"This family's present starts with <b>mit-</b>: <span class=bkin dir=rtl>{מִתְקַשֵּׁר|mitkasher|call, calls (a man)}</span>, <span class=bkin dir=rtl>{מִתְלַבֵּשׁ|mitlabesh|get dressed, gets dressed (a man)}</span>. The to-form starts with <b>lehit-</b>: <span class=bkin dir=rtl>{לְהִתְקַשֵּׁר|lehitkasher|to call (on the phone)}</span>.",
"Often it's something you do to yourself: <span class=bkin dir=rtl>{מִתְלַבֵּשׁ|mitlabesh|get dressed, gets dressed (a man)}</span> = get dressed, <span class=bkin dir=rtl>{מִתְקַלֵּחַ|mitkale'ach|shower, showers (a man)}</span> = shower.",
"<span class=bkin dir=rtl>{מִתְקַשֵּׁר|mitkasher|call, calls (a man)} {לְ|le|to}…</span> = call someone. Note the <span class=bkin dir=rtl>{לְ|le|to}</span>: <span class=bkin dir=rtl>{אֲנִי|ani|I} {מִתְקַשֵּׁר|mitkasher|call, calls (a man)} {לְדָנָה|ledana|to Dana}.</span> <span class=bkin dir=rtl>{לְמִי|lemi|to who}?</span> = to whom?"
],
"d": [
[
"יוסי",
"{שָׁלוֹם|shalom|hello} {דָּנָה|dana|Dana}, {אֲנִי|ani|I} {מִתְקַשֵּׁר|mitkasher|call, calls (a man)} {כִּי|ki|because} {אֲנִי|ani|I} {מִתְרַגֵּשׁ|mitragesh|be excited, is excited (a man)}!",
"Hi Dana, I'm calling because I'm excited!"
],
[
"דנה",
"{לָמָּה|lama|why}?",
"Why?"
],
[
"יוסי",
"{מָחָר|machar|tomorrow} {אֲנִי|ani|I} {מַתְחִיל|matchil|start, starts (a man)} {עֲבוֹדָה|avoda|work, a job} {חֲדָשָׁה|chadasha|new (feminine)}!",
"Tomorrow I'm starting a new job!"
],
[
"דנה",
"{מְצוּיָּן|metsuyan|excellent, great}! {מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, does (a man)} {עַכְשָׁיו|achshav|now}?",
"Great! What are you doing now?"
],
[
"יוסי",
"{אֲנִי|ani|I} {מִתְלַבֵּשׁ|mitlabesh|get dressed, gets dressed (a man)} {וְהוֹלֵךְ|veholech|and go, goes (a man)} {לְהִתְאַמֵּן|lehit'amen|to work out, to practice}.",
"I'm getting dressed and going to work out."
],
[
"דנה",
"{אַתָּה|ata|you (to a man)} {מִתְאַמֵּן|mit'amen|work out, works out (a man)} {כָּל|kol|every · כָּל יוֹם = every day} {יוֹם|yom|day}?",
"Do you work out every day?"
],
[
"יוסי",
"{כֵּן|ken|yes}, {כָּל|kol|every · כָּל יוֹם = every day} {בֹּקֶר|boker|morning}, {בַּפַּארְק|bapark|in the park}.",
"Yes, every morning, in the park."
]
],
"q": [
[
"{לָמָּה|lama|why} {יוֹסִי|yosi|Yossi} {מִתְקַשֵּׁר|mitkasher|call, calls (a man)} {לְדָנָה|ledana|to Dana}?",
"Why is Yossi calling Dana?",
"{כִּי|ki|because} {הוּא|hu|he} {מִתְרַגֵּשׁ|mitragesh|be excited, is excited (a man)}. {מָחָר|machar|tomorrow} {הוּא|hu|he} {מַתְחִיל|matchil|start, starts (a man)} {עֲבוֹדָה|avoda|work, a job} {חֲדָשָׁה|chadasha|new (feminine)}.",
"Because he's excited. Tomorrow he's starting a new job."
],
[
"{אֵיפֹה|eifo|where} {יוֹסִי|yosi|Yossi} {מִתְאַמֵּן|mit'amen|work out, works out (a man)}?",
"Where does Yossi work out?",
"{בַּפַּארְק|bapark|in the park}.",
"In the park."
],
[
"{אַתָּה|ata|you (to a man)} {מִתְאַמֵּן|mit'amen|work out, works out (a man)}? // {אַתְּ|at|you (to a woman)} {מִתְאַמֶּנֶת|mit'amenet|work out, works out (a woman)}?",
"Do you work out?",
"{כֵּן|ken|yes}, {אֲנִי|ani|I} {מִתְאַמֵּן|mit'amen|work out, works out (a man)} {כָּל|kol|every · כָּל יוֹם = every day} {בֹּקֶר|boker|morning}. // {כֵּן|ken|yes}, {אֲנִי|ani|I} {מִתְאַמֶּנֶת|mit'amenet|work out, works out (a woman)} {כָּל|kol|every · כָּל יוֹם = every day} {בֹּקֶר|boker|morning}.",
"Yes, I work out every morning."
],
[
"{מָתַי|matai|when} {אַתָּה|ata|you (to a man)} {מִתְקַלֵּחַ|mitkale'ach|shower, showers (a man)}, {בַּבֹּקֶר|baboker|in the morning} {אוֹ|o|or} {בָּעֶרֶב|ba'erev|in the evening}? // {מָתַי|matai|when} {אַתְּ|at|you (to a woman)} {מִתְקַלַּחַת|mitkalachat|shower, showers (a woman)}, {בַּבֹּקֶר|baboker|in the morning} {אוֹ|o|or} {בָּעֶרֶב|ba'erev|in the evening}?",
"When do you shower, in the morning or in the evening?",
"{אֲנִי|ani|I} {מִתְקַלֵּחַ|mitkale'ach|shower, showers (a man)} {בַּבֹּקֶר|baboker|in the morning}. // {אֲנִי|ani|I} {מִתְקַלַּחַת|mitkalachat|shower, showers (a woman)} {בַּבֹּקֶר|baboker|in the morning}.",
"I shower in the morning."
],
[
"{לְמִי|lemi|to who} {אַתָּה|ata|you (to a man)} {מִתְקַשֵּׁר|mitkasher|call, calls (a man)} {הַרְבֵּה|harbe|a lot of, many}? // {לְמִי|lemi|to who} {אַתְּ|at|you (to a woman)} {מִתְקַשֶּׁרֶת|mitkasheret|call, calls (a woman)} {הַרְבֵּה|harbe|a lot of, many}?",
"Who do you call a lot?",
"{אֲנִי|ani|I} {מִתְקַשֵּׁר|mitkasher|call, calls (a man)} {לְאִמָּא|le'ima|to mom, mother} {שֶׁלִּי|sheli|my, mine}. // {אֲנִי|ani|I} {מִתְקַשֶּׁרֶת|mitkasheret|call, calls (a woman)} {לְאִמָּא|le'ima|to mom, mother} {שֶׁלִּי|sheli|my, mine}.",
"I call my mom."
],
[
"{הַיְּלָדִים|hayeladim|the children} {מִתְלַבְּשִׁים|mitlabshim|get dressed (men, or a group)} {לְבַד|levad|alone, by myself}?",
"Do the children get dressed by themselves?",
"{כֵּן|ken|yes}, {הֵם|hem|they (men, or a group)} {מִתְלַבְּשִׁים|mitlabshim|get dressed (men, or a group)} {לְבַד|levad|alone, by myself}.",
"Yes, they get dressed by themselves."
],
[
"{אַתָּה|ata|you (to a man)} {מִתְרַגֵּשׁ|mitragesh|be excited, is excited (a man)} {לִפְנֵי|lifnei|before; ago} {שִׁיעוּר|shi'ur|a lesson}? // {אַתְּ|at|you (to a woman)} {מִתְרַגֶּשֶׁת|mitrageshet|be excited, is excited (a woman)} {לִפְנֵי|lifnei|before; ago} {שִׁיעוּר|shi'ur|a lesson}?",
"Do you get excited before a lesson?",
"{קְצָת|ktsat|a little}.",
"A little."
],
[
"{מִי|mi|who} {מִתְקַשֵּׁר|mitkasher|call, calls (a man)} {לְדָנָה|ledana|to Dana}?",
"Who is calling Dana?",
"{יוֹסִי|yosi|Yossi} {מִתְקַשֵּׁר|mitkasher|call, calls (a man)} {לְדָנָה|ledana|to Dana}.",
"Yossi is calling Dana."
]
],
"s": [
[
"Do you work out?",
"{אַתָּה|ata|you (to a man)} {מִתְאַמֵּן|mit'amen|work out, works out (a man)}?"
],
[
"Who are you calling?",
"{לְמִי|lemi|to who} {אַתָּה|ata|you (to a man)} {מִתְקַשֵּׁר|mitkasher|call, calls (a man)}?"
],
[
"Are you excited?",
"{אַתָּה|ata|you (to a man)} {מִתְרַגֵּשׁ|mitragesh|be excited, is excited (a man)}?"
]
],
"x": [
[
"I'm calling my mom.",
"{אֲנִי|ani|I} {מִתְקַשֵּׁר|mitkasher|call, calls (a man)} {לְאִמָּא|le'ima|to mom, mother} {שֶׁלִּי|sheli|my, mine}. // {אֲנִי|ani|I} {מִתְקַשֶּׁרֶת|mitkasheret|call, calls (a woman)} {לְאִמָּא|le'ima|to mom, mother} {שֶׁלִּי|sheli|my, mine}."
],
[
"She works out every morning.",
"{הִיא|hi|she} {מִתְאַמֶּנֶת|mit'amenet|work out, works out (a woman)} {כָּל|kol|every · כָּל יוֹם = every day} {בֹּקֶר|boker|morning}."
],
[
"We're getting dressed now.",
"{אֲנַחְנוּ|anachnu|we} {מִתְלַבְּשִׁים|mitlabshim|get dressed (men, or a group)} {עַכְשָׁיו|achshav|now}."
],
[
"I'm very excited!",
"{אֲנִי|ani|I} {מִתְרַגֵּשׁ|mitragesh|be excited, is excited (a man)} {מְאוֹד|me'od|very}! // {אֲנִי|ani|I} {מִתְרַגֶּשֶׁת|mitrageshet|be excited, is excited (a woman)} {מְאוֹד|me'od|very}!"
]
]
},
{
"n": 34,
"id": "sp34",
"u": 5,
"t": "My day",
"he": "היום שלי",
"sub": "Tell your whole day in order: first, then, in the end.",
"tb": [],
"cj": [
[
"{לָצֵאת|latset|to go out, to leave} · {הִיא|hi|she}",
"{הִיא|hi|she} {יוֹצֵאת|yotset|go out, leave, leaves (a woman)}"
],
[
"{לָצֵאת|latset|to go out, to leave} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {יוֹצְאִים|yotsim|go out, leave (men, or a group)}"
],
[
"{לִישׁוֹן|lishon|to sleep} · {הוּא|hu|he}",
"{הוּא|hu|he} {יָשֵׁן|yashen|sleep, sleeps (a man)}"
],
[
"{לִישׁוֹן|lishon|to sleep} · {הִיא|hi|she}",
"{הִיא|hi|she} {יְשֵׁנָה|yeshena|sleep, sleeps (a woman)}"
],
[
"{לִישׁוֹן|lishon|to sleep} · {אֲנַחְנוּ|anachnu|we}",
"{אֲנַחְנוּ|anachnu|we} {יְשֵׁנִים|yeshenim|sleep (men, or a group)}"
]
],
"w": [
[
"קוֹדֶם","kodem",
"first, before that"
],
[
"אֲרוּחַת","aruchat",
"a meal of · אֲרוּחַת בֹּקֶר = breakfast"
],
[
"עֶרֶב","erev",
"evening · אֲרוּחַת עֶרֶב = dinner"
],
[
"לָצֵאת","latset",
"to go out, to leave"
],
[
"לִישׁוֹן","lishon",
"to sleep"
]
],
"p": [
"Tell your day in order: <span class=bkin dir=rtl>{קוֹדֶם|kodem|first, before that}</span> = first, <span class=bkin dir=rtl>{אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards}</span> = then, <span class=bkin dir=rtl>{בַּסּוֹף|basof|in the end, at the end}</span> = in the end.",
"<span class=bkin dir=rtl>{אֲרוּחַת|aruchat|a meal of · אֲרוּחַת בֹּקֶר = breakfast} {בֹּקֶר|boker|morning}</span> = breakfast (a morning meal). <span class=bkin dir=rtl>{אֲרוּחַת|aruchat|a meal of · אֲרוּחַת בֹּקֶר = breakfast} {עֶרֶב|erev|evening · אֲרוּחַת עֶרֶב = dinner}</span> = dinner. For breakfast: <span class=bkin dir=rtl>{לַאֲרוּחַת|la'aruchat|for (a meal) · לַאֲרוּחַת בֹּקֶר = for breakfast} {בֹּקֶר|boker|morning}</span>.",
"<span class=bkin dir=rtl>{יוֹצֵא|yotse|go out, leave, leaves (a man)}</span> = go out, leave. <span class=bkin dir=rtl>{יָשֵׁן|yashen|sleep, sleeps (a man)}</span> = sleep. <span class=bkin dir=rtl>{הוֹלֵךְ|holech|go, goes (a man)} {לִישׁוֹן|lishon|to sleep}</span> = go to bed."
],
"d": [
[
"מיכל",
"{דָּנָה|dana|Dana}, {מָה|ma|what} {אַתְּ|at|you (to a woman)} {עוֹשָׂה|osa|do, does (a woman)} {בַּבֹּקֶר|baboker|in the morning}?",
"Dana, what do you do in the morning?"
],
[
"דנה",
"{קוֹדֶם|kodem|first, before that} {אֲנִי|ani|I} {מִתְקַלַּחַת|mitkalachat|shower, showers (a woman)} {וְמִתְלַבֶּשֶׁת|vemitlabeshet|and get dressed, gets dressed (a woman)}. {אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards} {אֲנִי|ani|I} {אוֹכֶלֶת|ochelet|eat, eats (a woman)} {אֲרוּחַת|aruchat|a meal of · אֲרוּחַת בֹּקֶר = breakfast} {בֹּקֶר|boker|morning}.",
"First I shower and get dressed. Then I eat breakfast."
],
[
"מיכל",
"{וְמָתַי|vematai|and when} {אַתְּ|at|you (to a woman)} {יוֹצֵאת|yotset|go out, leave, leaves (a woman)}?",
"And when do you leave?"
],
[
"דנה",
"{בִּשְׁמוֹנֶה|bishmone|at eight}. {אֲנִי|ani|I} {נוֹסַעַת|nosa'at|go, travel, goes (a woman)} {לָעֲבוֹדָה|la'avoda|to work} {בְּאוֹטוֹבּוּס|be'otobus|in a bus}.",
"At eight. I go to work by bus."
],
[
"מיכל",
"{וְבָּעֶרֶב|veba'erev|and in the evening}?",
"And in the evening?"
],
[
"דנה",
"{בָּעֶרֶב|ba'erev|in the evening} {אֲנִי|ani|I} {מִתְאַמֶּנֶת|mit'amenet|work out, works out (a woman)}, {אוֹכֶלֶת|ochelet|eat, eats (a woman)} {אֲרוּחַת|aruchat|a meal of · אֲרוּחַת בֹּקֶר = breakfast} {עֶרֶב|erev|evening · אֲרוּחַת עֶרֶב = dinner}, {וְבַּסּוֹף|vebasof|and in the end} {אֲנִי|ani|I} {הוֹלֶכֶת|holechet|go, goes (a woman)} {לִישׁוֹן|lishon|to sleep}!",
"In the evening I work out, eat dinner, and in the end I go to sleep!"
]
],
"q": [
[
"{מָה|ma|what} {דָּנָה|dana|Dana} {עוֹשָׂה|osa|do, does (a woman)} {קוֹדֶם|kodem|first, before that}?",
"What does Dana do first?",
"{הִיא|hi|she} {מִתְקַלַּחַת|mitkalachat|shower, showers (a woman)} {וְמִתְלַבֶּשֶׁת|vemitlabeshet|and get dressed, gets dressed (a woman)}.",
"She showers and gets dressed."
],
[
"{מָה|ma|what} {הִיא|hi|she} {עוֹשָׂה|osa|do, does (a woman)} {אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards}?",
"What does she do then?",
"{הִיא|hi|she} {אוֹכֶלֶת|ochelet|eat, eats (a woman)} {אֲרוּחַת|aruchat|a meal of · אֲרוּחַת בֹּקֶר = breakfast} {בֹּקֶר|boker|morning}.",
"She eats breakfast."
],
[
"{בְּאֵיזוֹ|be'eizo|at which · בְּאֵיזוֹ שָׁעָה = at what time} {שָׁעָה|sha'a|an hour; o'clock} {דָּנָה|dana|Dana} {יוֹצֵאת|yotset|go out, leave, leaves (a woman)}?",
"What time does Dana leave?",
"{בִּשְׁמוֹנֶה|bishmone|at eight}.",
"At eight."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {אוֹכֵל|ochel|eat, eats (a man)} {לַאֲרוּחַת|la'aruchat|for (a meal) · לַאֲרוּחַת בֹּקֶר = for breakfast} {בֹּקֶר|boker|morning}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {אוֹכֶלֶת|ochelet|eat, eats (a woman)} {לַאֲרוּחַת|la'aruchat|for (a meal) · לַאֲרוּחַת בֹּקֶר = for breakfast} {בֹּקֶר|boker|morning}?",
"What do you eat for breakfast?",
"{אֲנִי|ani|I} {אוֹכֵל|ochel|eat, eats (a man)} {לֶחֶם|lechem|bread} {וְסָלָט|vesalat|and a salad}. // {אֲנִי|ani|I} {אוֹכֶלֶת|ochelet|eat, eats (a woman)} {לֶחֶם|lechem|bread} {וְסָלָט|vesalat|and a salad}.",
"I eat bread and a salad."
],
[
"{מָתַי|matai|when} {אַתָּה|ata|you (to a man)} {יוֹצֵא|yotse|go out, leave, leaves (a man)} {מֵהַבַּיִת|mehabayit|from home}? // {מָתַי|matai|when} {אַתְּ|at|you (to a woman)} {יוֹצֵאת|yotset|go out, leave, leaves (a woman)} {מֵהַבַּיִת|mehabayit|from home}?",
"When do you leave home?",
"{אֲנִי|ani|I} {יוֹצֵא|yotse|go out, leave, leaves (a man)} {בְּשֶׁבַע|besheva|at seven}. // {אֲנִי|ani|I} {יוֹצֵאת|yotset|go out, leave, leaves (a woman)} {בְּשֶׁבַע|besheva|at seven}.",
"I leave at seven."
],
[
"{בְּאֵיזוֹ|be'eizo|at which · בְּאֵיזוֹ שָׁעָה = at what time} {שָׁעָה|sha'a|an hour; o'clock} {אַתָּה|ata|you (to a man)} {הוֹלֵךְ|holech|go, goes (a man)} {לִישׁוֹן|lishon|to sleep}? // {בְּאֵיזוֹ|be'eizo|at which · בְּאֵיזוֹ שָׁעָה = at what time} {שָׁעָה|sha'a|an hour; o'clock} {אַתְּ|at|you (to a woman)} {הוֹלֶכֶת|holechet|go, goes (a woman)} {לִישׁוֹן|lishon|to sleep}?",
"What time do you go to bed?",
"{בְּאַחַת|be'achat|at one} {עֶשְׂרֵה|esre|-teen · אַחַת עֶשְׂרֵה = eleven}.",
"At eleven."
],
[
"{מָה|ma|what} {אַתֶּם|atem|you (to men, or a group)} {אוֹכְלִים|ochlim|eat (men, or a group)} {לַאֲרוּחַת|la'aruchat|for (a meal) · לַאֲרוּחַת בֹּקֶר = for breakfast} {עֶרֶב|erev|evening · אֲרוּחַת עֶרֶב = dinner}?",
"What do you (all) eat for dinner?",
"{אֲנַחְנוּ|anachnu|we} {אוֹכְלִים|ochlim|eat (men, or a group)} {סָלָט|salat|a salad} {גָּדוֹל|gadol|big (masculine)}.",
"We eat a big salad."
],
[
"{כַּמָּה|kama|how many, how much} {שָׁעוֹת|sha'ot|hours} {אַתָּה|ata|you (to a man)} {יָשֵׁן|yashen|sleep, sleeps (a man)}? // {כַּמָּה|kama|how many, how much} {שָׁעוֹת|sha'ot|hours} {אַתְּ|at|you (to a woman)} {יְשֵׁנָה|yeshena|sleep, sleeps (a woman)}?",
"How many hours do you sleep?",
"{אֲנִי|ani|I} {יָשֵׁן|yashen|sleep, sleeps (a man)} {שֶׁבַע|sheva|seven} {שָׁעוֹת|sha'ot|hours}. // {אֲנִי|ani|I} {יְשֵׁנָה|yeshena|sleep, sleeps (a woman)} {שֶׁבַע|sheva|seven} {שָׁעוֹת|sha'ot|hours}.",
"I sleep seven hours."
]
],
"s": [
[
"What do you do in the morning?",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, does (a man)} {בַּבֹּקֶר|baboker|in the morning}?"
],
[
"When do you leave home?",
"{מָתַי|matai|when} {אַתָּה|ata|you (to a man)} {יוֹצֵא|yotse|go out, leave, leaves (a man)} {מֵהַבַּיִת|mehabayit|from home}?"
],
[
"What do you eat for dinner?",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {אוֹכֵל|ochel|eat, eats (a man)} {לַאֲרוּחַת|la'aruchat|for (a meal) · לַאֲרוּחַת בֹּקֶר = for breakfast} {עֶרֶב|erev|evening · אֲרוּחַת עֶרֶב = dinner}?"
]
],
"x": [
[
"First I shower, then I eat breakfast.",
"{קוֹדֶם|kodem|first, before that} {אֲנִי|ani|I} {מִתְקַלֵּחַ|mitkale'ach|shower, showers (a man)}, {אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards} {אֲנִי|ani|I} {אוֹכֵל|ochel|eat, eats (a man)} {אֲרוּחַת|aruchat|a meal of · אֲרוּחַת בֹּקֶר = breakfast} {בֹּקֶר|boker|morning}. // {קוֹדֶם|kodem|first, before that} {אֲנִי|ani|I} {מִתְקַלַּחַת|mitkalachat|shower, showers (a woman)}, {אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards} {אֲנִי|ani|I} {אוֹכֶלֶת|ochelet|eat, eats (a woman)} {אֲרוּחַת|aruchat|a meal of · אֲרוּחַת בֹּקֶר = breakfast} {בֹּקֶר|boker|morning}."
],
[
"I leave at eight.",
"{אֲנִי|ani|I} {יוֹצֵא|yotse|go out, leave, leaves (a man)} {בִּשְׁמוֹנֶה|bishmone|at eight}. // {אֲנִי|ani|I} {יוֹצֵאת|yotset|go out, leave, leaves (a woman)} {בִּשְׁמוֹנֶה|bishmone|at eight}."
],
[
"In the end I go to bed.",
"{בַּסּוֹף|basof|in the end, at the end} {אֲנִי|ani|I} {הוֹלֵךְ|holech|go, goes (a man)} {לִישׁוֹן|lishon|to sleep}. // {בַּסּוֹף|basof|in the end, at the end} {אֲנִי|ani|I} {הוֹלֶכֶת|holechet|go, goes (a woman)} {לִישׁוֹן|lishon|to sleep}."
],
[
"We sleep eight hours.",
"{אֲנַחְנוּ|anachnu|we} {יְשֵׁנִים|yeshenim|sleep (men, or a group)} {שְׁמוֹנֶה|shmone|eight} {שָׁעוֹת|sha'ot|hours}."
]
]
},
{
"n": 34.5,
"id": "sp34b",
"u": 5,
"t": "Two words together",
"he": "בית קפה, כוס מים",
"sub": "Join two words into one idea: a café, a school, a cup of coffee.",
"tb": [],
"cj": [],
"w": [
[
"כּוֹס","kos",
"a cup, a glass · כּוֹס קָפֶה = a cup of coffee"
],
[
"בֵּית","beit",
"house of · בֵּית קָפֶה = a café, בֵּית סֵפֶר = a school"
],
[
"אֲרוּחָה","arucha",
"a meal"
],
[
"חֲדַר","chadar",
"room of · חֲדַר שֵׁינָה = a bedroom"
],
[
"שֵׁינָה","shena",
"sleep · חֲדַר שֵׁינָה = a bedroom"
],
[
"הוּלֶדֶת","huledet",
"birth · יוֹם הוּלֶדֶת = a birthday"
],
[
"מְסִיבָּה","mesiba",
"a party"
]
],
"p": [
"Hebrew joins two words: first the thing, then what kind: <span class=bkin dir=rtl>{כּוֹס|kos|a cup, a glass · כּוֹס קָפֶה = a cup of coffee} {קָפֶה|kafe|coffee}</span> = a cup of coffee. <span class=bkin dir=rtl>{כּוֹס|kos|a cup, a glass · כּוֹס קָפֶה = a cup of coffee} {מַיִם|mayim|water}</span> = a glass of water.",
"The first word sometimes changes its sound. <span class=bkin dir=rtl>{בַּיִת|bayit|a house}</span> becomes <span class=bkin dir=rtl>{בֵּית|beit|house of · בֵּית קָפֶה = a café, בֵּית סֵפֶר = a school}</span>: <span class=bkin dir=rtl>{בֵּית|beit|house of · בֵּית קָפֶה = a café, בֵּית סֵפֶר = a school} {קָפֶה|kafe|coffee · בֵּית קָפֶה = a café}</span> = a café. <span class=bkin dir=rtl>{בֵּית|beit|house of · בֵּית קָפֶה = a café, בֵּית סֵפֶר = a school} {סֵפֶר|sefer|book · בֵּית סֵפֶר = a school (a house of books)}</span> = a school.",
"A word ending in <b>-a</b> changes to <b>-at</b>: <span class=bkin dir=rtl>{אֲרוּחָה|arucha|a meal}</span> → <span class=bkin dir=rtl>{אֲרוּחַת|aruchat|a meal of · אֲרוּחַת בֹּקֶר = breakfast} {בֹּקֶר|boker|morning}</span> = breakfast. <span class=bkin dir=rtl>{יוֹם|yom|day} {הוּלֶדֶת|huledet|birth · יוֹם הוּלֶדֶת = a birthday}</span> = a birthday.",
"<b>The</b> goes on the second word only: <span class=bkin dir=rtl>{בֵּית|beit|house of · בֵּית קָפֶה = a café, בֵּית סֵפֶר = a school} {הַסֵּפֶר|hasefer|the book · בֵּית הַסֵּפֶר = the school}</span> = the school. <span class=bkin dir=rtl>{חֲדַר|chadar|room of · חֲדַר שֵׁינָה = a bedroom} {הַשֵּׁינָה|hashena|the sleep · חֲדַר הַשֵּׁינָה = the bedroom}</span> = the bedroom."
],
"d": [
[
"מיכל",
"{מָחָר|machar|tomorrow} {יוֹם|yom|day} {הוּלֶדֶת|huledet|birth · יוֹם הוּלֶדֶת = a birthday} {לַבַּת|labat|to the daughter} {שֶׁלִּי|sheli|my, mine}.",
"Tomorrow is my daughter's birthday."
],
[
"דנה",
"{בַּת|bat|aged (a woman, a girl) · בַּת כַּמָּה? = how old?} {כַּמָּה|kama|how many, how much} {הִיא|hi|she}?",
"How old is she?"
],
[
"מיכל",
"{שֶׁבַע|sheva|seven}. {הִיא|hi|she} {לוֹמֶדֶת|lomedet|learn, study (a woman)} {בְּבֵית|bebeit|in house of} {סֵפֶר|sefer|book · בֵּית סֵפֶר = a school (a house of books)} {לְיַד|leyad|near, next to} {הַבַּיִת|habayit|the house}.",
"Seven. She goes to a school near the house."
],
[
"דנה",
"{יֵשׁ|yesh|there is, there are} {מְסִיבָּה|mesiba|a party}?",
"Is there a party?"
],
[
"מיכל",
"{כֵּן|ken|yes}, {בָּעֶרֶב|ba'erev|in the evening}, {בְּבֵית|bebeit|in house of} {קָפֶה|kafe|coffee · בֵּית קָפֶה = a café} {קָטָן|katan|small (masculine)}.",
"Yes, in the evening, in a small café."
],
[
"דנה",
"{אֲנִי|ani|I} {יְכוֹלָה|yechola|can, is able (a woman)} {לָבוֹא|lavo|to come}?",
"Can I come?"
],
[
"מיכל",
"{בֶּטַח|betach|sure!}!",
"Sure!"
]
],
"q": [
[
"{מָתַי|matai|when} {יוֹם|yom|day} {הַהוּלֶדֶת|hahuledet|the birth · יוֹם הַהוּלֶדֶת = the birthday} {שֶׁל|shel|of, belonging to} {הַבַּת|habat|the daughter}?",
"When is the daughter's birthday?",
"{מָחָר|machar|tomorrow}.",
"Tomorrow."
],
[
"{אֵיפֹה|eifo|where} {הִיא|hi|she} {לוֹמֶדֶת|lomedet|learn, study (a woman)}?",
"Where does she study?",
"{בְּבֵית|bebeit|in house of} {סֵפֶר|sefer|book · בֵּית סֵפֶר = a school (a house of books)} {לְיַד|leyad|near, next to} {הַבַּיִת|habayit|the house}.",
"At a school near the house."
],
[
"{אֵיפֹה|eifo|where} {הַמְּסִיבָּה|hamesiba|the party}?",
"Where is the party?",
"{בְּבֵית|bebeit|in house of} {קָפֶה|kafe|coffee · בֵּית קָפֶה = a café} {קָטָן|katan|small (masculine)}.",
"In a small café."
],
[
"{אֵיפֹה|eifo|where} {הַיְּלָדִים|hayeladim|the children} {בַּבֹּקֶר|baboker|in the morning}?",
"Where are the children in the morning?",
"{בְּבֵית|bebeit|in house of} {הַסֵּפֶר|hasefer|the book · בֵּית הַסֵּפֶר = the school}.",
"At school."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {אוֹכֵל|ochel|eat, eats (a man)} {בַּאֲרוּחַת|ba'aruchat|in the meal of} {בֹּקֶר|boker|morning}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {אוֹכֶלֶת|ochelet|eat, eats (a woman)} {בַּאֲרוּחַת|ba'aruchat|in the meal of} {בֹּקֶר|boker|morning}?",
"What do you eat for breakfast?",
"{לֶחֶם|lechem|bread} {וְסָלָט|vesalat|and a salad}.",
"Bread and salad."
],
[
"{אַתָּה|ata|you (to a man)} {שׁוֹתֶה|shote|drink, drinks (a man)} {כּוֹס|kos|a cup, a glass · כּוֹס קָפֶה = a cup of coffee} {קָפֶה|kafe|coffee} {בַּבֹּקֶר|baboker|in the morning}? // {אַתְּ|at|you (to a woman)} {שׁוֹתָה|shota|drink, drinks (a woman)} {כּוֹס|kos|a cup, a glass · כּוֹס קָפֶה = a cup of coffee} {קָפֶה|kafe|coffee} {בַּבֹּקֶר|baboker|in the morning}?",
"Do you drink a cup of coffee in the morning?",
"{כֵּן|ken|yes}, {כּוֹס|kos|a cup, a glass · כּוֹס קָפֶה = a cup of coffee} {קָפֶה|kafe|coffee} {וְכוֹס|vekos|and a cup, a glass} {מַיִם|mayim|water}.",
"Yes, a cup of coffee and a glass of water."
],
[
"{יֵשׁ|yesh|there is, there are} {בֵּית|beit|house of · בֵּית קָפֶה = a café, בֵּית סֵפֶר = a school} {קָפֶה|kafe|coffee · בֵּית קָפֶה = a café} {לְיַד|leyad|near, next to} {הַבַּיִת|habayit|the house} {שֶׁלְּךָ|shelcha|your, yours (to a man)}? // {יֵשׁ|yesh|there is, there are} {בֵּית|beit|house of · בֵּית קָפֶה = a café, בֵּית סֵפֶר = a school} {קָפֶה|kafe|coffee · בֵּית קָפֶה = a café} {לְיַד|leyad|near, next to} {הַבַּיִת|habayit|the house} {שֶׁלָּךְ|shelach|your, yours (to a woman)}?",
"Is there a café near your house?",
"{כֵּן|ken|yes}, {יֵשׁ|yesh|there is, there are} {בֵּית|beit|house of · בֵּית קָפֶה = a café, בֵּית סֵפֶר = a school} {קָפֶה|kafe|coffee · בֵּית קָפֶה = a café} {טוֹב|tov|good, well} {מְאוֹד|me'od|very}.",
"Yes, there's a very good café."
],
[
"{חֲדַר|chadar|room of · חֲדַר שֵׁינָה = a bedroom} {הַשֵּׁינָה|hashena|the sleep · חֲדַר הַשֵּׁינָה = the bedroom} {שֶׁלְּךָ|shelcha|your, yours (to a man)} {גָּדוֹל|gadol|big (masculine)}? // {חֲדַר|chadar|room of · חֲדַר שֵׁינָה = a bedroom} {הַשֵּׁינָה|hashena|the sleep · חֲדַר הַשֵּׁינָה = the bedroom} {שֶׁלָּךְ|shelach|your, yours (to a woman)} {גָּדוֹל|gadol|big (masculine)}?",
"Is your bedroom big?",
"{לֹא|lo|no, not}, {הוּא|hu|he} {קָטָן|katan|small (masculine)}.",
"No, it's small."
]
],
"s": [
[
"Is there a café here?",
"{יֵשׁ|yesh|there is, there are} {פֹּה|po|here} {בֵּית|beit|house of · בֵּית קָפֶה = a café, בֵּית סֵפֶר = a school} {קָפֶה|kafe|coffee · בֵּית קָפֶה = a café}?"
],
[
"When is your birthday? (to a man)",
"{מָתַי|matai|when} {יוֹם|yom|day} {הַהוּלֶדֶת|hahuledet|the birth · יוֹם הַהוּלֶדֶת = the birthday} {שֶׁלְּךָ|shelcha|your, yours (to a man)}?"
],
[
"What do you eat for breakfast? (to a man)",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {אוֹכֵל|ochel|eat, eats (a man)} {בַּאֲרוּחַת|ba'aruchat|in the meal of} {בֹּקֶר|boker|morning}?"
]
],
"x": [
[
"A cup of coffee, please.",
"{כּוֹס|kos|a cup, a glass · כּוֹס קָפֶה = a cup of coffee} {קָפֶה|kafe|coffee}, {בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}."
],
[
"A glass of water, please.",
"{כּוֹס|kos|a cup, a glass · כּוֹס קָפֶה = a cup of coffee} {מַיִם|mayim|water}, {בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}."
],
[
"The school is next to the house.",
"{בֵּית|beit|house of · בֵּית קָפֶה = a café, בֵּית סֵפֶר = a school} {הַסֵּפֶר|hasefer|the book · בֵּית הַסֵּפֶר = the school} {לְיַד|leyad|near, next to} {הַבַּיִת|habayit|the house}."
],
[
"I eat breakfast at eight.",
"{אֲנִי|ani|I} {אוֹכֵל|ochel|eat, eats (a man)} {אֲרוּחַת|aruchat|a meal of · אֲרוּחַת בֹּקֶר = breakfast} {בֹּקֶר|boker|morning} {בִּשְׁמוֹנֶה|bishmone|at eight}. // {אֲנִי|ani|I} {אוֹכֶלֶת|ochelet|eat, eats (a woman)} {אֲרוּחַת|aruchat|a meal of · אֲרוּחַת בֹּקֶר = breakfast} {בֹּקֶר|boker|morning} {בִּשְׁמוֹנֶה|bishmone|at eight}."
],
[
"The bedroom is small.",
"{חֲדַר|chadar|room of · חֲדַר שֵׁינָה = a bedroom} {הַשֵּׁינָה|hashena|the sleep · חֲדַר הַשֵּׁינָה = the bedroom} {קָטָן|katan|small (masculine)}."
]
]
},
{
"n": 35,
"id": "sp35",
"u": 5,
"t": "Left, right, straight on",
"he": "ימינה, שמאלה, ישר",
"sub": "Ask the way, and understand the answer.",
"tb": [],
"cj": [],
"w": [
[
"יָמִינָה","yamina",
"to the right"
],
[
"שְׂמֹאלָה","smola",
"to the left"
],
[
"יָשָׁר","yashar",
"straight on"
],
[
"רָחוֹק","rachok",
"far (masculine)"
],
[
"קָרוֹב","karov",
"close (masculine)"
],
[
"מוּל","mul",
"opposite, in front of"
],
[
"תַּחֲנָה","tachana",
"a station, a stop"
],
[
"לְהַגִּיעַ","lehagi'a",
"to get to, to arrive"
],
[
"דַּקּוֹת","dakot",
"minutes"
],
[
"רַבָּה","raba",
"much · תּוֹדָה רַבָּה = thank you very much"
],
[
"אָז","az",
"then; so"
]
],
"p": [
"<span class=bkin dir=rtl>{אֵיךְ|eich|how} {מַגִּיעִים|magi'im|get (to) · אֵיךְ מַגִּיעִים לְ… = how do I get to…} {לְ|le|to}…?</span> = How do I get to…? (literally: how does one get to). The verb in the plural, with no person, means “people in general”.",
"<span class=bkin dir=rtl>{יָמִינָה|yamina|to the right}</span> = to the right, <span class=bkin dir=rtl>{שְׂמֹאלָה|smola|to the left}</span> = to the left, <span class=bkin dir=rtl>{יָשָׁר|yashar|straight on}</span> = straight on. Israelis give directions in the present: <span class=bkin dir=rtl>{הוֹלְכִים|holchim|go (men, or a group)} {יָשָׁר|yashar|straight on}, {וְאָז|ve'az|and then} {יָמִינָה|yamina|to the right}.</span>",
"<span class=bkin dir=rtl>{רָחוֹק|rachok|far (masculine)}</span> = far, <span class=bkin dir=rtl>{קָרוֹב|karov|close (masculine)}</span> = close: <span class=bkin dir=rtl>{זֶה|ze|this, it} {קָרוֹב|karov|close (masculine)} {מְאוֹד|me'od|very}.</span> <span class=bkin dir=rtl>{מוּל|mul|opposite, in front of}</span> = opposite."
],
"d": [
[
"דוד",
"{סְלִיחָה|slicha|excuse me; sorry}, {אֵיךְ|eich|how} {מַגִּיעִים|magi'im|get (to) · אֵיךְ מַגִּיעִים לְ… = how do I get to…} {לַתַּחֲנָה|latachana|to the station, a stop}?",
"Excuse me, how do I get to the station?"
],
[
"אישה",
"{הוֹלְכִים|holchim|go (men, or a group)} {יָשָׁר|yashar|straight on}, {וְאָז|ve'az|and then} {שְׂמֹאלָה|smola|to the left}.",
"You go straight on, and then left."
],
[
"דוד",
"{זֶה|ze|this, it} {רָחוֹק|rachok|far (masculine)}?",
"Is it far?"
],
[
"אישה",
"{לֹא|lo|no, not}, {זֶה|ze|this, it} {קָרוֹב|karov|close (masculine)} {מְאוֹד|me'od|very}. {הַתַּחֲנָה|hatachana|the station, a stop} {מוּל|mul|opposite, in front of} {הַפַּארְק|hapark|the park}.",
"No, it's very close. The station is opposite the park."
],
[
"דוד",
"{וְיֵשׁ|veyesh|and there is, there are} {שָׁם|sham|there} {אוֹטוֹבּוּס|otobus|a bus} {לְחֵיפָה|lecheifa|to Haifa}?",
"And is there a bus to Haifa there?"
],
[
"אישה",
"{כֵּן|ken|yes}, {כָּל|kol|every · כָּל יוֹם = every day} {עֶשֶׂר|eser|ten} {דַּקּוֹת|dakot|minutes}.",
"Yes, every ten minutes."
],
[
"דוד",
"{תּוֹדָה|toda|thank you, thanks} {רַבָּה|raba|much · תּוֹדָה רַבָּה = thank you very much}!",
"Thank you very much!"
]
],
"q": [
[
"{אֵיךְ|eich|how} {מַגִּיעִים|magi'im|get (to) · אֵיךְ מַגִּיעִים לְ… = how do I get to…} {לַתַּחֲנָה|latachana|to the station, a stop}?",
"How do you get to the station?",
"{הוֹלְכִים|holchim|go (men, or a group)} {יָשָׁר|yashar|straight on}, {וְאָז|ve'az|and then} {שְׂמֹאלָה|smola|to the left}.",
"You go straight on, and then left."
],
[
"{הַתַּחֲנָה|hatachana|the station, a stop} {רְחוֹקָה|rechoka|far (feminine)}?",
"Is the station far?",
"{לֹא|lo|no, not}, {הִיא|hi|she} {קְרוֹבָה|kroba|close (feminine)} {מְאוֹד|me'od|very}.",
"No, it's very close."
],
[
"{אֵיפֹה|eifo|where} {הַתַּחֲנָה|hatachana|the station, a stop}?",
"Where is the station?",
"{מוּל|mul|opposite, in front of} {הַפַּארְק|hapark|the park}.",
"Opposite the park."
],
[
"{כָּל|kol|every · כָּל יוֹם = every day} {כַּמָּה|kama|how many, how much} {דַּקּוֹת|dakot|minutes} {יֵשׁ|yesh|there is, there are} {אוֹטוֹבּוּס|otobus|a bus} {לְחֵיפָה|lecheifa|to Haifa}?",
"How often is there a bus to Haifa?",
"{כָּל|kol|every · כָּל יוֹם = every day} {עֶשֶׂר|eser|ten} {דַּקּוֹת|dakot|minutes}.",
"Every ten minutes."
],
[
"{הַבַּיִת|habayit|the house} {שֶׁלְּךָ|shelcha|your, yours (to a man)} {קָרוֹב|karov|close (masculine)} {לַיָּם|layam|to the sea}? // {הַבַּיִת|habayit|the house} {שֶׁלָּךְ|shelach|your, yours (to a woman)} {קָרוֹב|karov|close (masculine)} {לַיָּם|layam|to the sea}?",
"Is your house close to the sea?",
"{לֹא|lo|no, not}, {הוּא|hu|he} {רָחוֹק|rachok|far (masculine)} {מֵהַיָּם|mehayam|from the sea}.",
"No, it's far from the sea."
],
[
"{אֵיךְ|eich|how} {אַתָּה|ata|you (to a man)} {מַגִּיעַ|magi'a|arrive, get (to), arrives (a man)} {לָעֲבוֹדָה|la'avoda|to work}? // {אֵיךְ|eich|how} {אַתְּ|at|you (to a woman)} {מַגִּיעָה|magi'a|arrive, get (to), arrives (a woman)} {לָעֲבוֹדָה|la'avoda|to work}?",
"How do you get to work?",
"{אֲנִי|ani|I} {מַגִּיעַ|magi'a|arrive, get (to), arrives (a man)} {בְּאוֹטוֹבּוּס|be'otobus|in a bus}. // {אֲנִי|ani|I} {מַגִּיעָה|magi'a|arrive, get (to), arrives (a woman)} {בְּאוֹטוֹבּוּס|be'otobus|in a bus}.",
"I get there by bus."
],
[
"{מָה|ma|what} {יֵשׁ|yesh|there is, there are} {מוּל|mul|opposite, in front of} {הַבַּיִת|habayit|the house} {שֶׁלְּךָ|shelcha|your, yours (to a man)}? // {מָה|ma|what} {יֵשׁ|yesh|there is, there are} {מוּל|mul|opposite, in front of} {הַבַּיִת|habayit|the house} {שֶׁלָּךְ|shelach|your, yours (to a woman)}?",
"What is there opposite your house?",
"{יֵשׁ|yesh|there is, there are} {חֲנוּת|chanut|a shop} {קְטַנָּה|ktana|small (feminine)}.",
"There's a small shop."
],
[
"{בְּאֵיזוֹ|be'eizo|at which · בְּאֵיזוֹ שָׁעָה = at what time} {שָׁעָה|sha'a|an hour; o'clock} {אַתָּה|ata|you (to a man)} {מַגִּיעַ|magi'a|arrive, get (to), arrives (a man)} {הַבַּיְתָה|habayta|home (to home)}? // {בְּאֵיזוֹ|be'eizo|at which · בְּאֵיזוֹ שָׁעָה = at what time} {שָׁעָה|sha'a|an hour; o'clock} {אַתְּ|at|you (to a woman)} {מַגִּיעָה|magi'a|arrive, get (to), arrives (a woman)} {הַבַּיְתָה|habayta|home (to home)}?",
"What time do you get home?",
"{בְּשֵׁשׁ|beshesh|at six}.",
"At six."
]
],
"s": [
[
"Excuse me, how do I get to the sea?",
"{סְלִיחָה|slicha|excuse me; sorry}, {אֵיךְ|eich|how} {מַגִּיעִים|magi'im|get (to) · אֵיךְ מַגִּיעִים לְ… = how do I get to…} {לַיָּם|layam|to the sea}?"
],
[
"Is it far?",
"{זֶה|ze|this, it} {רָחוֹק|rachok|far (masculine)}?"
],
[
"Where is the station?",
"{אֵיפֹה|eifo|where} {הַתַּחֲנָה|hatachana|the station, a stop}?"
]
],
"x": [
[
"Go straight on, then right.",
"{הוֹלְכִים|holchim|go (men, or a group)} {יָשָׁר|yashar|straight on}, {וְאָז|ve'az|and then} {יָמִינָה|yamina|to the right}."
],
[
"It's very close.",
"{זֶה|ze|this, it} {קָרוֹב|karov|close (masculine)} {מְאוֹד|me'od|very}."
],
[
"The shop is opposite the station.",
"{הַחֲנוּת|hachanut|the shop} {מוּל|mul|opposite, in front of} {הַתַּחֲנָה|hatachana|the station, a stop}."
],
[
"Thank you very much!",
"{תּוֹדָה|toda|thank you, thanks} {רַבָּה|raba|much · תּוֹדָה רַבָּה = thank you very much}!"
]
]
},
{
"n": 36,
"id": "sp36",
"u": 5,
"t": "Unit 5 all together",
"he": "הכול ביחד",
"sub": "No new words. A whole day out: feelings, the café, your routine, the way.",
"tb": [],
"cj": [],
"w": [],
"p": [
"You now have six verb families in the present, the café, directions and your daily routine. This lesson mixes it all."
],
"d": [
[
"מיכל",
"{דָּוִד|david|David}, {אֵיךְ|eich|how} {אַתָּה|ata|you (to a man)} {מַרְגִּישׁ|margish|feel, feels (a man)}?",
"David, how do you feel?"
],
[
"דוד",
"{טוֹב|tov|good, well} {מְאוֹד|me'od|very}! {אֲנִי|ani|I} {מִתְאַמֵּן|mit'amen|work out, works out (a man)} {כָּל|kol|every · כָּל יוֹם = every day} {בֹּקֶר|boker|morning} {עַכְשָׁיו|achshav|now}.",
"Very good! I work out every morning now."
],
[
"מיכל",
"{יָפֶה|yafe|beautiful, nice (masculine)}! {וְאַחַר|ve'achar|and after} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards}?",
"Nice! And then?"
],
[
"דוד",
"{אֲנִי|ani|I} {מִתְקַלֵּחַ|mitkale'ach|shower, showers (a man)}, {מִתְלַבֵּשׁ|mitlabesh|get dressed, gets dressed (a man)}, {וְיוֹצֵא|veyotse|and go out, leave, leaves (a man)} {לָעֲבוֹדָה|la'avoda|to work} {בְּשֶׁבַע|besheva|at seven} {וָחֵצִי|vachetsi|and a half · שֶׁבַע וָחֵצִי = half past seven}.",
"I shower, get dressed, and leave for work at half past seven."
],
[
"מיכל",
"{אַתָּה|ata|you (to a man)} {רוֹצֶה|rotse|want, wants (a man)} {לִשְׁתּוֹת|lishtot|to drink} {קָפֶה|kafe|coffee} {אַחֲרֵי|acharei|after} {הָעֲבוֹדָה|ha'avoda|the work, a job}?",
"Do you want to drink coffee after work?"
],
[
"דוד",
"{בְּשִׂמְחָה|besimcha|gladly, with pleasure}! {אֵיךְ|eich|how} {מַגִּיעִים|magi'im|get (to) · אֵיךְ מַגִּיעִים לְ… = how do I get to…} {לַמָּקוֹם|lamakom|to the place}?",
"Gladly! How do I get to the place?"
],
[
"מיכל",
"{זֶה|ze|this, it} {קָרוֹב|karov|close (masculine)} {לַתַּחֲנָה|latachana|to the station, a stop}. {אַתָּה|ata|you (to a man)} {הוֹלֵךְ|holech|go, goes (a man)} {יָשָׁר|yashar|straight on}, {וְאָז|ve'az|and then} {יָמִינָה|yamina|to the right}.",
"It's close to the station. You go straight on, and then right."
]
],
"q": [
[
"{מָה|ma|what} {דָּוִד|david|David} {עוֹשֶׂה|ose|do, does (a man)} {כָּל|kol|every · כָּל יוֹם = every day} {בֹּקֶר|boker|morning}?",
"What does David do every morning?",
"{הוּא|hu|he} {מִתְאַמֵּן|mit'amen|work out, works out (a man)}.",
"He works out."
],
[
"{מָה|ma|what} {הוּא|hu|he} {עוֹשֶׂה|ose|do, does (a man)} {אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards}?",
"What does he do then?",
"{הוּא|hu|he} {מִתְקַלֵּחַ|mitkale'ach|shower, showers (a man)}, {מִתְלַבֵּשׁ|mitlabesh|get dressed, gets dressed (a man)}, {וְיוֹצֵא|veyotse|and go out, leave, leaves (a man)} {לָעֲבוֹדָה|la'avoda|to work}.",
"He showers, gets dressed, and leaves for work."
],
[
"{בְּאֵיזוֹ|be'eizo|at which · בְּאֵיזוֹ שָׁעָה = at what time} {שָׁעָה|sha'a|an hour; o'clock} {הוּא|hu|he} {יוֹצֵא|yotse|go out, leave, leaves (a man)}?",
"What time does he leave?",
"{בְּשֶׁבַע|besheva|at seven} {וָחֵצִי|vachetsi|and a half · שֶׁבַע וָחֵצִי = half past seven}.",
"At half past seven."
],
[
"{אֵיךְ|eich|how} {מַגִּיעִים|magi'im|get (to) · אֵיךְ מַגִּיעִים לְ… = how do I get to…} {לַמָּקוֹם|lamakom|to the place}?",
"How do you get to the place?",
"{הוֹלְכִים|holchim|go (men, or a group)} {יָשָׁר|yashar|straight on}, {וְאָז|ve'az|and then} {יָמִינָה|yamina|to the right}.",
"You go straight on, and then right."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {מַזְמִין|mazmin|order, invite, orders (a man)} {בְּמִסְעָדָה|bemis'ada|in a restaurant}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {מַזְמִינָה|mazmina|order, invite, orders (a woman)} {בְּמִסְעָדָה|bemis'ada|in a restaurant}?",
"What do you order in a restaurant?",
"{אֲנִי|ani|I} {מַזְמִין|mazmin|order, invite, orders (a man)} {סָלָט|salat|a salad} {וְכוֹס|vekos|and a glass, a cup (of)} {מַיִם|mayim|water}. // {אֲנִי|ani|I} {מַזְמִינָה|mazmina|order, invite, orders (a woman)} {סָלָט|salat|a salad} {וְכוֹס|vekos|and a glass, a cup (of)} {מַיִם|mayim|water}.",
"I order a salad and a glass of water."
],
[
"{מָתַי|matai|when} {אַתָּה|ata|you (to a man)} {מִתְקַשֵּׁר|mitkasher|call, calls (a man)} {לַהוֹרִים|lahorim|to the parents} {שֶׁלְּךָ|shelcha|your, yours (to a man)}? // {מָתַי|matai|when} {אַתְּ|at|you (to a woman)} {מִתְקַשֶּׁרֶת|mitkasheret|call, calls (a woman)} {לַהוֹרִים|lahorim|to the parents} {שֶׁלָּךְ|shelach|your, yours (to a woman)}?",
"When do you call your parents?",
"{בְּשַׁבָּת|beshabat|on Saturday}.",
"On Saturday."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, does (a man)} {קוֹדֶם|kodem|first, before that} {בַּבֹּקֶר|baboker|in the morning}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {עוֹשָׂה|osa|do, does (a woman)} {קוֹדֶם|kodem|first, before that} {בַּבֹּקֶר|baboker|in the morning}?",
"What do you do first in the morning?",
"{קוֹדֶם|kodem|first, before that} {אֲנִי|ani|I} {שׁוֹתֶה|shote|drink, drinks (a man)} {קָפֶה|kafe|coffee}. // {קוֹדֶם|kodem|first, before that} {אֲנִי|ani|I} {שׁוֹתָה|shota|drink, drinks (a woman)} {קָפֶה|kafe|coffee}.",
"First I drink coffee."
],
[
"{הָעֲבוֹדָה|ha'avoda|the work, a job} {שֶׁלְּךָ|shelcha|your, yours (to a man)} {רְחוֹקָה|rechoka|far (feminine)}? // {הָעֲבוֹדָה|ha'avoda|the work, a job} {שֶׁלָּךְ|shelach|your, yours (to a woman)} {רְחוֹקָה|rechoka|far (feminine)}?",
"Is your work far?",
"{לֹא|lo|no, not}, {הִיא|hi|she} {קְרוֹבָה|kroba|close (feminine)}.",
"No, it's close."
],
[
"{מָה|ma|what} {יוֹתֵר|yoter|more} {טָעִים|ta'im|tasty (masculine)}, {קָפֶה|kafe|coffee} {אוֹ|o|or} {תֵּה|te|tea}?",
"Which is tastier, coffee or tea?",
"{קָפֶה|kafe|coffee} {יוֹתֵר|yoter|more} {טָעִים|ta'im|tasty (masculine)}.",
"Coffee is tastier."
],
[
"{אֵיפֹה|eifo|where} {הַקָּפֶה|hakafe|the coffee} {הֲכִי|hachi|the most · הֲכִי טוֹב = the best} {טוֹב|tov|good, well} {בָּעִיר|ba'ir|in the city}?",
"Where is the best coffee in the city?",
"{בְּבֵית|bebeit|in house of} {קָפֶה|kafe|coffee · בֵּית קָפֶה = a café} {קָטָן|katan|small (masculine)} {לְיַד|leyad|near, next to} {הַיָּם|hayam|the sea}.",
"In a small café by the sea."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {שׁוֹתֶה|shote|drink, drinks (a man)} {בַּאֲרוּחַת|ba'aruchat|in the meal of} {בֹּקֶר|boker|morning}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {שׁוֹתָה|shota|drink, drinks (a woman)} {בַּאֲרוּחַת|ba'aruchat|in the meal of} {בֹּקֶר|boker|morning}?",
"What do you drink at breakfast?",
"{כּוֹס|kos|a cup, a glass · כּוֹס קָפֶה = a cup of coffee} {תֵּה|te|tea}.",
"A cup of tea."
],
[
"{מִי|mi|who} {מְדַבֵּר|medaber|speak, speaks (a man)} {עִבְרִית|ivrit|Hebrew} {כְּמוֹ|kmo|like, as} {יִשְׂרְאֵלִי|yisra'eli|an Israeli (a man)}?",
"Who speaks Hebrew like an Israeli?",
"{הַמּוֹרֶה|hamore|the teacher (a man)} {שֶׁלִּי|sheli|my, mine}.",
"My teacher."
]
],
"s": [
[
"How do you feel today?",
"{אֵיךְ|eich|how} {אַתָּה|ata|you (to a man)} {מַרְגִּישׁ|margish|feel, feels (a man)} {הַיּוֹם|hayom|today}?"
],
[
"When does the lesson start?",
"{מָתַי|matai|when} {הַשִּׁיעוּר|hashi'ur|the lesson} {מַתְחִיל|matchil|start, starts (a man)}?"
],
[
"How do I get to the station?",
"{אֵיךְ|eich|how} {מַגִּיעִים|magi'im|get (to) · אֵיךְ מַגִּיעִים לְ… = how do I get to…} {לַתַּחֲנָה|latachana|to the station, a stop}?"
],
[
"Do you work out?",
"{אַתָּה|ata|you (to a man)} {מִתְאַמֵּן|mit'amen|work out, works out (a man)}?"
]
],
"x": [
[
"First I work out, then I shower.",
"{קוֹדֶם|kodem|first, before that} {אֲנִי|ani|I} {מִתְאַמֵּן|mit'amen|work out, works out (a man)}, {אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards} {אֲנִי|ani|I} {מִתְקַלֵּחַ|mitkale'ach|shower, showers (a man)}. // {קוֹדֶם|kodem|first, before that} {אֲנִי|ani|I} {מִתְאַמֶּנֶת|mit'amenet|work out, works out (a woman)}, {אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards} {אֲנִי|ani|I} {מִתְקַלַּחַת|mitkalachat|shower, showers (a woman)}."
],
[
"Tea with mint, without sugar, please.",
"{תֵּה|te|tea} {עִם|im|with} {נַעְנַע|na'na|mint}, {בְּלִי|bli|without} {סוּכָּר|sukar|sugar}, {בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}."
],
[
"The station is close, opposite the park.",
"{הַתַּחֲנָה|hatachana|the station, a stop} {קְרוֹבָה|kroba|close (feminine)}, {מוּל|mul|opposite, in front of} {הַפַּארְק|hapark|the park}."
],
[
"I'm calling because I'm excited!",
"{אֲנִי|ani|I} {מִתְקַשֵּׁר|mitkasher|call, calls (a man)} {כִּי|ki|because} {אֲנִי|ani|I} {מִתְרַגֵּשׁ|mitragesh|be excited, is excited (a man)}! // {אֲנִי|ani|I} {מִתְקַשֶּׁרֶת|mitkasheret|call, calls (a woman)} {כִּי|ki|because} {אֲנִי|ani|I} {מִתְרַגֶּשֶׁת|mitrageshet|be excited, is excited (a woman)}!"
],
[
"The tea is cheaper than the coffee.",
"{הַתֵּה|hate|the tea} {יוֹתֵר|yoter|more} {זוֹל|zol|cheap (masculine)} {מֵהַקָּפֶה|mehakafe|than the coffee}."
],
[
"A glass of water, please.",
"{כּוֹס|kos|a cup, a glass · כּוֹס קָפֶה = a cup of coffee} {מַיִם|mayim|water}, {בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}."
]
]
},
{
"n": 37,
"id": "sp37",
"u": 6,
"t": "The נכנס family",
"he": "נכנס, נשאר, נפגש",
"sub": "Go in, stay, meet, fall asleep: a family that starts with ni-.",
"tb": [
{
"inf": "{לְהִיכָּנֵס|lehikanes|to enter, to go in}",
"root": "כ-נ-ס",
"f": [
"{נִכְנָס|nichnas|go in, goes in (a man)}",
"{נִכְנֶסֶת|nichneset|go in, goes in (a woman)}",
"{נִכְנָסִים|nichnasim|go in (men, or a group)}",
"{נִכְנָסוֹת|nichnasot|go in (women)}"
],
"k": "p"
}
],
"cj": [
[
"{לְהִישָּׁאֵר|lehisha'er|to stay} · {הִיא|hi|she}",
"{הִיא|hi|she} {נִשְׁאֶרֶת|nish'eret|stay, stays (a woman)}"
],
[
"{לְהִישָּׁאֵר|lehisha'er|to stay} · {אֲנַחְנוּ|anachnu|we}",
"{אֲנַחְנוּ|anachnu|we} {נִשְׁאָרִים|nish'arim|stay (men, or a group)}"
],
[
"{לְהִיפָּגֵשׁ|lehipagesh|to meet (each other)} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {נִפְגָּשִׁים|nifgashim|meet (men, or a group)}"
],
[
"{לְהִיפָּגֵשׁ|lehipagesh|to meet (each other)} · {הֵן|hen|they (women)}",
"{הֵן|hen|they (women)} {נִפְגָּשׁוֹת|nifgashot|meet (women)}"
],
[
"{לְהֵירָדֵם|leheradem|to fall asleep} · {הוּא|hu|he}",
"{הוּא|hu|he} {נִרְדָּם|nirdam|fall asleep, falls asleep (a man)}"
],
[
"{לְהֵירָדֵם|leheradem|to fall asleep} · {אַתְּ|at|you (to a woman)}",
"{אַתְּ|at|you (to a woman)} {נִרְדֶּמֶת|nirdemet|fall asleep, falls asleep (a woman)}"
],
[
"{לְהִיכָּנֵס|lehikanes|to enter, to go in} · {אַתֶּם|atem|you (to men, or a group)}",
"{אַתֶּם|atem|you (to men, or a group)} {נִכְנָסִים|nichnasim|go in (men, or a group)}"
],
[
"{לַחֲזוֹר|lachzor|to come back, to return} · {הִיא|hi|she}",
"{הִיא|hi|she} {חוֹזֶרֶת|chozeret|come back, comes back (a woman)}"
]
],
"w": [
[
"לְהִיכָּנֵס","lehikanes",
"to enter, to go in"
],
[
"לְהִישָּׁאֵר","lehisha'er",
"to stay"
],
[
"לְהִיפָּגֵשׁ","lehipagesh",
"to meet (each other)"
],
[
"לְהֵירָדֵם","leheradem",
"to fall asleep"
],
[
"לַחֲזוֹר","lachzor",
"to come back, to return"
],
[
"קוֹלְנוֹעַ","kolno'a",
"a cinema"
],
[
"תָּמִיד","tamid",
"always"
],
[
"מַהֵר","maher",
"quickly, fast"
]
],
"p": [
"This family's present starts with <b>ni-</b>: <span class=bkin dir=rtl>{נִכְנָס|nichnas|go in, goes in (a man)}</span>, <span class=bkin dir=rtl>{נִשְׁאָר|nish'ar|stay, stays (a man)}</span>, <span class=bkin dir=rtl>{נִפְגָּשׁ|nifgash|meet, meets (a man)}</span>. A woman's form ends in <b>-et</b>: <span class=bkin dir=rtl>{נִכְנֶסֶת|nichneset|go in, goes in (a woman)}</span>.",
"The to-form starts with <b>lehi-</b>: <span class=bkin dir=rtl>{לְהִיכָּנֵס|lehikanes|to enter, to go in}</span>, <span class=bkin dir=rtl>{לְהִישָּׁאֵר|lehisha'er|to stay}</span>.",
"<span class=bkin dir=rtl>{נִפְגָּשִׁים|nifgashim|meet (men, or a group)}</span> = meet each other: <span class=bkin dir=rtl>{אֲנַחְנוּ|anachnu|we} {נִפְגָּשִׁים|nifgashim|meet (men, or a group)} {בְּשֶׁבַע|besheva|at seven}.</span> <span class=bkin dir=rtl>{נִכְנָס|nichnas|go in, goes in (a man)} {לְ|le|to}…</span> = go into: <span class=bkin dir=rtl>{הִיא|hi|she} {נִכְנֶסֶת|nichneset|go in, goes in (a woman)} {לַחֲנוּת|lachanut|to the shop}.</span>",
"<span class=bkin dir=rtl>{חוֹזֵר|chozer|come back, comes back (a man)}</span> (come back) is from the לומד family: <span class=bkin dir=rtl>{אֲנִי|ani|I} {חוֹזֵר|chozer|come back, comes back (a man)} {הַבַּיְתָה|habayta|home (to home)}.</span>"
],
"d": [
[
"מיכל",
"{דָּוִד|david|David}, {אֵיפֹה|eifo|where} {אֲנַחְנוּ|anachnu|we} {נִפְגָּשִׁים|nifgashim|meet (men, or a group)}?",
"David, where are we meeting?"
],
[
"דוד",
"{לְיַד|leyad|near, next to} {הַקּוֹלְנוֹעַ|hakolno'a|the cinema}, {בְּשֶׁבַע|besheva|at seven}.",
"Next to the cinema, at seven."
],
[
"מיכל",
"{וְאַחֲרֵי|ve'acharei|and after} {הַסֶּרֶט|haseret|the movie}? {אַתָּה|ata|you (to a man)} {נִשְׁאָר|nish'ar|stay, stays (a man)} {בָּעִיר|ba'ir|in the city}?",
"And after the movie? Are you staying in town?"
],
[
"דוד",
"{לֹא|lo|no, not}, {אֲנִי|ani|I} {חוֹזֵר|chozer|come back, comes back (a man)} {הַבַּיְתָה|habayta|home (to home)}. {אֲנִי|ani|I} {קָם|kam|get up, gets up (a man)} {מוּקְדָּם|mukdam|early} {מָחָר|machar|tomorrow}.",
"No, I'm going back home. I'm getting up early tomorrow."
],
[
"מיכל",
"{גַּם|gam|also, too} {אֲנִי|ani|I}. {בַּסֶּרֶט|baseret|in the movie (at the cinema)} {אֲנִי|ani|I} {תָּמִיד|tamid|always} {נִרְדֶּמֶת|nirdemet|fall asleep, falls asleep (a woman)}!",
"Me too. At the movies I always fall asleep!"
],
[
"דוד",
"{אָז|az|then; so} {אֲנִי|ani|I} {קוֹנֶה|kone|buy, buys (a man)} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have} {קָפֶה|kafe|coffee}!",
"So I'll buy you a coffee!"
]
],
"q": [
[
"{אֵיפֹה|eifo|where} {דָּוִד|david|David} {וְמִיכַל|vemichal|and Michal} {נִפְגָּשִׁים|nifgashim|meet (men, or a group)}?",
"Where are David and Michal meeting?",
"{לְיַד|leyad|near, next to} {הַקּוֹלְנוֹעַ|hakolno'a|the cinema}.",
"Next to the cinema."
],
[
"{בְּאֵיזוֹ|be'eizo|at which · בְּאֵיזוֹ שָׁעָה = at what time} {שָׁעָה|sha'a|an hour; o'clock} {הֵם|hem|they (men, or a group)} {נִפְגָּשִׁים|nifgashim|meet (men, or a group)}?",
"What time are they meeting?",
"{בְּשֶׁבַע|besheva|at seven}.",
"At seven."
],
[
"{דָּוִד|david|David} {נִשְׁאָר|nish'ar|stay, stays (a man)} {בָּעִיר|ba'ir|in the city} {אַחֲרֵי|acharei|after} {הַסֶּרֶט|haseret|the movie}?",
"Is David staying in town after the movie?",
"{לֹא|lo|no, not}, {הוּא|hu|he} {חוֹזֵר|chozer|come back, comes back (a man)} {הַבַּיְתָה|habayta|home (to home)}.",
"No, he's going back home."
],
[
"{לָמָּה|lama|why} {הוּא|hu|he} {חוֹזֵר|chozer|come back, comes back (a man)} {הַבַּיְתָה|habayta|home (to home)}?",
"Why is he going back home?",
"{כִּי|ki|because} {הוּא|hu|he} {קָם|kam|get up, gets up (a man)} {מוּקְדָּם|mukdam|early} {מָחָר|machar|tomorrow}.",
"Because he's getting up early tomorrow."
],
[
"{מָה|ma|what} {מִיכַל|michal|Michal} {עוֹשָׂה|osa|do, does (a woman)} {בַּסֶּרֶט|baseret|in the movie (at the cinema)}?",
"What does Michal do at the movies?",
"{הִיא|hi|she} {תָּמִיד|tamid|always} {נִרְדֶּמֶת|nirdemet|fall asleep, falls asleep (a woman)}!",
"She always falls asleep!"
],
[
"{אַתָּה|ata|you (to a man)} {נִרְדָּם|nirdam|fall asleep, falls asleep (a man)} {מַהֵר|maher|quickly, fast}? // {אַתְּ|at|you (to a woman)} {נִרְדֶּמֶת|nirdemet|fall asleep, falls asleep (a woman)} {מַהֵר|maher|quickly, fast}?",
"Do you fall asleep quickly?",
"{כֵּן|ken|yes}, {אֲנִי|ani|I} {נִרְדָּם|nirdam|fall asleep, falls asleep (a man)} {מַהֵר|maher|quickly, fast}. // {כֵּן|ken|yes}, {אֲנִי|ani|I} {נִרְדֶּמֶת|nirdemet|fall asleep, falls asleep (a woman)} {מַהֵר|maher|quickly, fast}.",
"Yes, I fall asleep quickly."
],
[
"{אַתָּה|ata|you (to a man)} {נִשְׁאָר|nish'ar|stay, stays (a man)} {בַּבַּיִת|babayit|at home} {בְּשַׁבָּת|beshabat|on Saturday}? // {אַתְּ|at|you (to a woman)} {נִשְׁאֶרֶת|nish'eret|stay, stays (a woman)} {בַּבַּיִת|babayit|at home} {בְּשַׁבָּת|beshabat|on Saturday}?",
"Do you stay home on Saturday?",
"{כֵּן|ken|yes}, {אֲנִי|ani|I} {נִשְׁאָר|nish'ar|stay, stays (a man)} {בַּבַּיִת|babayit|at home}. // {כֵּן|ken|yes}, {אֲנִי|ani|I} {נִשְׁאֶרֶת|nish'eret|stay, stays (a woman)} {בַּבַּיִת|babayit|at home}.",
"Yes, I stay home."
],
[
"{מָתַי|matai|when} {אַתָּה|ata|you (to a man)} {חוֹזֵר|chozer|come back, comes back (a man)} {מֵהָעֲבוֹדָה|meha'avoda|from work}? // {מָתַי|matai|when} {אַתְּ|at|you (to a woman)} {חוֹזֶרֶת|chozeret|come back, comes back (a woman)} {מֵהָעֲבוֹדָה|meha'avoda|from work}?",
"When do you come back from work?",
"{אֲנִי|ani|I} {חוֹזֵר|chozer|come back, comes back (a man)} {בְּשֵׁשׁ|beshesh|at six}. // {אֲנִי|ani|I} {חוֹזֶרֶת|chozeret|come back, comes back (a woman)} {בְּשֵׁשׁ|beshesh|at six}.",
"I come back at six."
]
],
"s": [
[
"Where are we meeting?",
"{אֵיפֹה|eifo|where} {אֲנַחְנוּ|anachnu|we} {נִפְגָּשִׁים|nifgashim|meet (men, or a group)}?"
],
[
"Are you staying here?",
"{אַתָּה|ata|you (to a man)} {נִשְׁאָר|nish'ar|stay, stays (a man)} {פֹּה|po|here}?"
],
[
"When are you coming back?",
"{מָתַי|matai|when} {אַתָּה|ata|you (to a man)} {חוֹזֵר|chozer|come back, comes back (a man)}?"
]
],
"x": [
[
"We're meeting at seven.",
"{אֲנַחְנוּ|anachnu|we} {נִפְגָּשִׁים|nifgashim|meet (men, or a group)} {בְּשֶׁבַע|besheva|at seven}."
],
[
"At the movies I always fall asleep.",
"{בַּסֶּרֶט|baseret|in the movie (at the cinema)} {אֲנִי|ani|I} {תָּמִיד|tamid|always} {נִרְדָּם|nirdam|fall asleep, falls asleep (a man)}. // {בַּסֶּרֶט|baseret|in the movie (at the cinema)} {אֲנִי|ani|I} {תָּמִיד|tamid|always} {נִרְדֶּמֶת|nirdemet|fall asleep, falls asleep (a woman)}."
],
[
"She's going into the shop.",
"{הִיא|hi|she} {נִכְנֶסֶת|nichneset|go in, goes in (a woman)} {לַחֲנוּת|lachanut|to the shop}."
],
[
"Today we're staying home.",
"{הַיּוֹם|hayom|today} {אֲנַחְנוּ|anachnu|we} {נִשְׁאָרִים|nish'arim|stay (men, or a group)} {בַּבַּיִת|babayit|at home}."
]
]
},
{
"n": 37.5,
"id": "sp37b",
"u": 6,
"t": "Give and take",
"he": "נותן, לוקח",
"sub": "Two verbs you need every day: give and take.",
"tb": [
{
"inf": "{לָתֵת|latet|to give}",
"root": "נ-ת-ן",
"f": [
"{נוֹתֵן|noten|give, gives (a man)}",
"{נוֹתֶנֶת|notenet|give, gives (a woman)}",
"{נוֹתְנִים|notnim|give (men, or a group)}",
"{נוֹתְנוֹת|notnot|give (women)}"
],
"k": "p"
},
{
"inf": "{לָקַחַת|lakachat|to take}",
"root": "ל-ק-ח",
"f": [
"{לוֹקֵחַ|loke'ach|take, takes (a man)}",
"{לוֹקַחַת|lokachat|take, takes (a woman)}",
"{לוֹקְחִים|lokchim|take (men, or a group)}",
"{לוֹקְחוֹת|lokchot|take (women)}"
],
"k": "p"
}
],
"cj": [
[
"{לָתֵת|latet|to give} · {הִיא|hi|she}",
"{הִיא|hi|she} {נוֹתֶנֶת|notenet|give, gives (a woman)}"
],
[
"{לָתֵת|latet|to give} · {אֲנַחְנוּ|anachnu|we}",
"{אֲנַחְנוּ|anachnu|we} {נוֹתְנִים|notnim|give (men, or a group)}"
],
[
"{לָתֵת|latet|to give} · {אַתָּה|ata|you (to a man)}",
"{אַתָּה|ata|you (to a man)} {נוֹתֵן|noten|give, gives (a man)}"
],
[
"{לָקַחַת|lakachat|to take} · {אַתְּ|at|you (to a woman)}",
"{אַתְּ|at|you (to a woman)} {לוֹקַחַת|lokachat|take, takes (a woman)}"
],
[
"{לָקַחַת|lakachat|to take} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {לוֹקְחִים|lokchim|take (men, or a group)}"
],
[
"{לָקַחַת|lakachat|to take} · {הֵן|hen|they (women)}",
"{הֵן|hen|they (women)} {לוֹקְחוֹת|lokchot|take (women)}"
]
],
"w": [
[
"לָתֵת","latet",
"to give"
],
[
"לָקַחַת","lakachat",
"to take"
],
[
"מַתָּנָה","matana",
"a gift, a present"
],
[
"מוֹנִית","monit",
"a taxi"
]
],
"p": [
"<span class=bkin dir=rtl>{נוֹתֵן|noten|give, gives (a man)}</span> = give, gives. Give <b>to</b> someone with <span class=bkin dir=rtl>{לְ|le|to}</span> and its endings: <span class=bkin dir=rtl>{הִיא|hi|she} {נוֹתֶנֶת|notenet|give, gives (a woman)} {לִי|li|to me · יֵשׁ לִי = I have} {סֵפֶר|sefer|a book}.</span> = She gives me a book.",
"<span class=bkin dir=rtl>{לוֹקֵחַ|loke'ach|take, takes (a man)}</span> = take, takes: <span class=bkin dir=rtl>{אֲנִי|ani|I} {לוֹקֵחַ|loke'ach|take, takes (a man)} {אוֹטוֹבּוּס|otobus|a bus}.</span> = I take a bus.",
"Their to-forms are short and different. Learn them as they are: <span class=bkin dir=rtl>{לָתֵת|latet|to give}</span> = to give, <span class=bkin dir=rtl>{לָקַחַת|lakachat|to take}</span> = to take."
],
"d": [
[
"דנה",
"{יוֹסִי|yosi|Yossi}, {מָה|ma|what} {אַתָּה|ata|you (to a man)} {נוֹתֵן|noten|give, gives (a man)} {לְאִמָּא|le'ima|to mom, mother} {שֶׁלְּךָ|shelcha|your, yours (to a man)} {לְיוֹם|leyom|to day} {הַהוּלֶדֶת|hahuledet|the birth · יוֹם הַהוּלֶדֶת = the birthday}?",
"Yossi, what are you giving your mom for her birthday?"
],
[
"יוסי",
"{אֲנִי|ani|I} {נוֹתֵן|noten|give, gives (a man)} {לָהּ|la|to her · יֵשׁ לָהּ = she has} {סֵפֶר|sefer|a book}. {הִיא|hi|she} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)} {לִקְרוֹא|likro|to read}.",
"I'm giving her a book. She likes to read."
],
[
"דנה",
"{אַתָּה|ata|you (to a man)} {נוֹסֵעַ|nose'a|go, travel, goes (a man)} {בְּאוֹטוֹבּוּס|be'otobus|in a bus}?",
"Are you going by bus?"
],
[
"יוסי",
"{לֹא|lo|no, not}, {אֲנִי|ani|I} {לוֹקֵחַ|loke'ach|take, takes (a man)} {מוֹנִית|monit|a taxi}. {אֵין|ein|there isn't, there aren't} {לִי|li|to me · יֵשׁ לִי = I have} {זְמַן|zman|time}.",
"No, I'm taking a taxi. I don't have time."
],
[
"דנה",
"{גַּם|gam|also, too} {אֲנִי|ani|I} {רוֹצָה|rotsa|want, wants (a woman)} {לָתֵת|latet|to give} {לָהּ|la|to her · יֵשׁ לָהּ = she has} {מַתָּנָה|matana|a gift, a present} {קְטַנָּה|ktana|small (feminine)}. {אַתָּה|ata|you (to a man)} {יָכוֹל|yachol|can, is able (a man)} {לָקַחַת|lakachat|to take} {אֶת|et|(marks a definite object; not translated)} {הַמַּתָּנָה|hamatana|the gift, a present} {שֶׁלִּי|sheli|my, mine}?",
"I also want to give her a small gift. Can you take my gift?"
],
[
"יוסי",
"{בֶּטַח|betach|sure!}!",
"Sure!"
]
],
"q": [
[
"{מָה|ma|what} {יוֹסִי|yosi|Yossi} {נוֹתֵן|noten|give, gives (a man)} {לְאִמָּא|le'ima|to mom, mother} {שֶׁלּוֹ|shelo|his}?",
"What is Yossi giving his mom?",
"{הוּא|hu|he} {נוֹתֵן|noten|give, gives (a man)} {לָהּ|la|to her · יֵשׁ לָהּ = she has} {סֵפֶר|sefer|a book}.",
"He's giving her a book."
],
[
"{לָמָּה|lama|why} {הוּא|hu|he} {לוֹקֵחַ|loke'ach|take, takes (a man)} {מוֹנִית|monit|a taxi}?",
"Why is he taking a taxi?",
"{כִּי|ki|because} {אֵין|ein|there isn't, there aren't} {לוֹ|lo|to him · יֵשׁ לוֹ = he has} {זְמַן|zman|time}.",
"Because he doesn't have time."
],
[
"{מָה|ma|what} {דָּנָה|dana|Dana} {נוֹתֶנֶת|notenet|give, gives (a woman)} {לְיוֹסִי|leyosi|to Yossi}?",
"What is Dana giving Yossi?",
"{הִיא|hi|she} {נוֹתֶנֶת|notenet|give, gives (a woman)} {לוֹ|lo|to him · יֵשׁ לוֹ = he has} {מַתָּנָה|matana|a gift, a present} {לְאִמָּא|le'ima|to mom, mother} {שֶׁלּוֹ|shelo|his}.",
"She's giving him a gift for his mom."
],
[
"{אַתָּה|ata|you (to a man)} {לוֹקֵחַ|loke'ach|take, takes (a man)} {אוֹטוֹבּוּס|otobus|a bus} {לָעֲבוֹדָה|la'avoda|to work}? // {אַתְּ|at|you (to a woman)} {לוֹקַחַת|lokachat|take, takes (a woman)} {אוֹטוֹבּוּס|otobus|a bus} {לָעֲבוֹדָה|la'avoda|to work}?",
"Do you take a bus to work?",
"{כֵּן|ken|yes}, {אֲנִי|ani|I} {לוֹקֵחַ|loke'ach|take, takes (a man)} {אוֹטוֹבּוּס|otobus|a bus} {כָּל|kol|every · כָּל יוֹם = every day} {יוֹם|yom|day}. // {כֵּן|ken|yes}, {אֲנִי|ani|I} {לוֹקַחַת|lokachat|take, takes (a woman)} {אוֹטוֹבּוּס|otobus|a bus} {כָּל|kol|every · כָּל יוֹם = every day} {יוֹם|yom|day}.",
"Yes, I take a bus every day."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {נוֹתֵן|noten|give, gives (a man)} {לַחֲבֵרִים|lachaverim|to the friends} {לְיוֹם|leyom|to day} {הוּלֶדֶת|huledet|birth · יוֹם הוּלֶדֶת = a birthday}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {נוֹתֶנֶת|notenet|give, gives (a woman)} {לַחֲבֵרִים|lachaverim|to the friends} {לְיוֹם|leyom|to day} {הוּלֶדֶת|huledet|birth · יוֹם הוּלֶדֶת = a birthday}?",
"What do you give friends for a birthday?",
"{אֲנִי|ani|I} {נוֹתֵן|noten|give, gives (a man)} {לָהֶם|lahem|to them (men, or a group) · יֵשׁ לָהֶם = they have} {סֵפֶר|sefer|a book}. // {אֲנִי|ani|I} {נוֹתֶנֶת|notenet|give, gives (a woman)} {לָהֶם|lahem|to them (men, or a group) · יֵשׁ לָהֶם = they have} {סֵפֶר|sefer|a book}.",
"I give them a book."
],
[
"{אַתָּה|ata|you (to a man)} {לוֹקֵחַ|loke'ach|take, takes (a man)} {מוֹנִית|monit|a taxi} {בַּלַּיְלָה|balaila|in the night}? // {אַתְּ|at|you (to a woman)} {לוֹקַחַת|lokachat|take, takes (a woman)} {מוֹנִית|monit|a taxi} {בַּלַּיְלָה|balaila|in the night}?",
"Do you take a taxi at night?",
"{כֵּן|ken|yes}, {בַּלַּיְלָה|balaila|in the night} {אֲנִי|ani|I} {לוֹקֵחַ|loke'ach|take, takes (a man)} {מוֹנִית|monit|a taxi}. // {כֵּן|ken|yes}, {בַּלַּיְלָה|balaila|in the night} {אֲנִי|ani|I} {לוֹקַחַת|lokachat|take, takes (a woman)} {מוֹנִית|monit|a taxi}.",
"Yes, at night I take a taxi."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {לוֹקֵחַ|loke'ach|take, takes (a man)} {לַיָּם|layam|to the sea}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {לוֹקַחַת|lokachat|take, takes (a woman)} {לַיָּם|layam|to the sea}?",
"What do you take to the beach?",
"{אֲנִי|ani|I} {לוֹקֵחַ|loke'ach|take, takes (a man)} {מַיִם|mayim|water} {וְסֵפֶר|vesefer|and a book}. // {אֲנִי|ani|I} {לוֹקַחַת|lokachat|take, takes (a woman)} {מַיִם|mayim|water} {וְסֵפֶר|vesefer|and a book}.",
"I take water and a book."
],
[
"{אֶפְשָׁר|efshar|it's possible; may I…?} {לָקַחַת|lakachat|to take} {אֶת|et|(marks a definite object; not translated)} {הַסֵּפֶר|hasefer|the book}?",
"May I take the book?",
"{בֶּטַח|betach|sure!}, {בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}.",
"Sure, go ahead."
]
],
"s": [
[
"What are you giving her? (to a man)",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {נוֹתֵן|noten|give, gives (a man)} {לָהּ|la|to her · יֵשׁ לָהּ = she has}?"
],
[
"May I take this?",
"{אֶפְשָׁר|efshar|it's possible; may I…?} {לָקַחַת|lakachat|to take} {אֶת|et|(marks a definite object; not translated)} {זֶה|ze|this, it}?"
],
[
"Do you take the bus? (to a man)",
"{אַתָּה|ata|you (to a man)} {לוֹקֵחַ|loke'ach|take, takes (a man)} {אוֹטוֹבּוּס|otobus|a bus}?"
]
],
"x": [
[
"I'm giving you a gift.",
"{אֲנִי|ani|I} {נוֹתֵן|noten|give, gives (a man)} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {מַתָּנָה|matana|a gift, a present}. // {אֲנִי|ani|I} {נוֹתֶנֶת|notenet|give, gives (a woman)} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have} {מַתָּנָה|matana|a gift, a present}."
],
[
"We're taking a taxi.",
"{אֲנַחְנוּ|anachnu|we} {לוֹקְחִים|lokchim|take (men, or a group)} {מוֹנִית|monit|a taxi}."
],
[
"Can you give me water? (to a man)",
"{אַתָּה|ata|you (to a man)} {יָכוֹל|yachol|can, is able (a man)} {לָתֵת|latet|to give} {לִי|li|to me · יֵשׁ לִי = I have} {מַיִם|mayim|water}?"
],
[
"They give us a lot of work.",
"{הֵם|hem|they (men, or a group)} {נוֹתְנִים|notnim|give (men, or a group)} {לָנוּ|lanu|to us · יֵשׁ לָנוּ = we have} {הַרְבֵּה|harbe|a lot of, many} {עֲבוֹדָה|avoda|work, a job}."
],
[
"She takes the bus to work.",
"{הִיא|hi|she} {לוֹקַחַת|lokachat|take, takes (a woman)} {אוֹטוֹבּוּס|otobus|a bus} {לָעֲבוֹדָה|la'avoda|to work}."
]
]
},
{
"n": 38,
"id": "sp38",
"u": 6,
"t": "With me, at my place",
"he": "איתי, אצלי",
"sub": "Two small words with endings: with (עִם) and at someone's place (אֵצֶל).",
"tb": [
{
"inf": "{עִם|im|with}",
"root": "with",
"f": [
"{אִתִּי|iti|with me}",
"{אִתְּךָ|itcha|with you (to a man)}",
"{אִתָּךְ|itach|with you (to a woman)}",
"{אִתּוֹ|ito|with him}",
"{אִתָּהּ|ita|with her}",
"{אִתָּנוּ|itanu|with us}",
"{אִתְּכֶם|itchem|with you (to men, or a group)}",
"{אִתְּכֶן|itchen|with you (to women)}",
"{אִתָּם|itam|with them (men, or a group)}",
"{אִתָּן|itan|with them (women)}"
],
"k": "x"
},
{
"inf": "{אֵצֶל|etsel|at (someone's place)}",
"root": "at someone's place",
"f": [
"{אֶצְלִי|etsli|at my place}",
"{אֶצְלְךָ|etslecha|at your place (to a man)}",
"{אֶצְלֵךְ|etslech|at your place (to a woman)}",
"{אֶצְלוֹ|etslo|at his place}",
"{אֶצְלָהּ|etsla|at her place}",
"{אֶצְלֵנוּ|etslenu|at our place}",
"{אֶצְלְכֶם|etslechem|at your place (to men, or a group)}",
"{אֶצְלְכֶן|etslechen|at your place (to women)}",
"{אֶצְלָם|etslam|at their place (men, or a group)}",
"{אֶצְלָן|etslan|at their place (women)}"
],
"k": "x"
}
],
"cj": [
[
"{עִם|im|with} · {אֲנִי|ani|I}",
"{אִתִּי|iti|with me}"
],
[
"{עִם|im|with} · {הוּא|hu|he}",
"{אִתּוֹ|ito|with him}"
],
[
"{עִם|im|with} · {אֲנַחְנוּ|anachnu|we}",
"{אִתָּנוּ|itanu|with us}"
],
[
"{עִם|im|with} · {אַתְּ|at|you (to a woman)}",
"{אִתָּךְ|itach|with you (to a woman)}"
],
[
"{אֵצֶל|etsel|at (someone's place)} · {הִיא|hi|she}",
"{אֶצְלָהּ|etsla|at her place}"
],
[
"{אֵצֶל|etsel|at (someone's place)} · {הֵם|hem|they (men, or a group)}",
"{אֶצְלָם|etslam|at their place (men, or a group)}"
],
[
"{אֵצֶל|etsel|at (someone's place)} · {אֲנִי|ani|I}",
"{אֶצְלִי|etsli|at my place}"
]
],
"w": [
[
"אִתִּי","iti",
"with me"
],
[
"אֵצֶל","etsel",
"at (someone's place)"
],
[
"אוּלַי","ulai",
"maybe"
],
[
"הַבָּאָה","haba'a",
"next (feminine) · בְּשַׁבָּת הַבָּאָה = next Saturday"
],
[
"אַף","af",
"no (one) · אַף אֶחָד = nobody"
]
],
"p": [
"First with a name: <span class=bkin dir=rtl>{אֲנִי|ani|I} {הוֹלֵךְ|holech|go, goes (a man)} {לַיָּם|layam|to the sea} {עִם|im|with} {דָּנָה|dana|Dana}.</span> Then with an ending: <span class=bkin dir=rtl>{עִם|im|with}</span> → <span class=bkin dir=rtl>{אִתִּי|iti|with me}</span> (with me), <span class=bkin dir=rtl>{אִתְּךָ|itcha|with you (to a man)}</span>, <span class=bkin dir=rtl>{אִתָּךְ|itach|with you (to a woman)}</span>, <span class=bkin dir=rtl>{אִתּוֹ|ito|with him}</span>, <span class=bkin dir=rtl>{אִתָּהּ|ita|with her}</span>, <span class=bkin dir=rtl>{אִתָּנוּ|itanu|with us}</span>, <span class=bkin dir=rtl>{אִתְּכֶם|itchem|with you (to men, or a group)}</span>, <span class=bkin dir=rtl>{אִתְּכֶן|itchen|with you (to women)}</span>, <span class=bkin dir=rtl>{אִתָּם|itam|with them (men, or a group)}</span>, <span class=bkin dir=rtl>{אִתָּן|itan|with them (women)}</span>.",
"<span class=bkin dir=rtl>{אֵצֶל|etsel|at (someone's place)}</span> = at someone's place: <span class=bkin dir=rtl>{אֲנִי|ani|I} {אֵצֶל|etsel|at (someone's place)} {דָּנָה|dana|Dana}.</span> = I'm at Dana's. With an ending: <span class=bkin dir=rtl>{אֶצְלִי|etsli|at my place}</span> = at my place, <span class=bkin dir=rtl>{אֶצְלָהּ|etsla|at her place}</span> = at her place…",
"<span class=bkin dir=rtl>{אוּלַי|ulai|maybe}</span> = maybe. <span class=bkin dir=rtl>{בְּשַׁבָּת|beshabat|on Saturday} {הַבָּאָה|haba'a|next (feminine) · בְּשַׁבָּת הַבָּאָה = next Saturday}</span> = next Saturday. <span class=bkin dir=rtl>{אַף|af|no (one) · אַף אֶחָד = nobody} {אֶחָד|echad|one (masculine)}</span> = nobody."
],
"d": [
[
"יוסי",
"{דָּנָה|dana|Dana}, {אַתְּ|at|you (to a woman)} {רוֹצָה|rotsa|want, wants (a woman)} {לָבוֹא|lavo|to come} {אִתִּי|iti|with me} {לַיָּם|layam|to the sea}?",
"Dana, do you want to come to the beach with me?"
],
[
"דנה",
"{מָתַי|matai|when}?",
"When?"
],
[
"יוסי",
"{בְּשַׁבָּת|beshabat|on Saturday}. {גַּם|gam|also, too} {דָּוִד|david|David} {בָּא|ba|come, comes (a man)} {אִתָּנוּ|itanu|with us}.",
"On Saturday. David is coming with us too."
],
[
"דנה",
"{אֲנִי|ani|I} {לֹא|lo|no, not} {יְכוֹלָה|yechola|can, is able (a woman)}. {בְּשַׁבָּת|beshabat|on Saturday} {אֲנִי|ani|I} {אֵצֶל|etsel|at (someone's place)} {הַהוֹרִים|hahorim|the parents} {שֶׁלִּי|sheli|my, mine}.",
"I can't. On Saturday I'm at my parents'."
],
[
"יוסי",
"{אֵיפֹה|eifo|where} {הֵם|hem|they (men, or a group)} {גָּרִים|garim|live (men, or a group)}?",
"Where do they live?"
],
[
"דנה",
"{בְּחֵיפָה|becheifa|in Haifa}. {אֲנִי|ani|I} {אֶצְלָם|etslam|at their place (men, or a group)} {כָּל|kol|every · כָּל יוֹם = every day} {שַׁבָּת|shabat|Saturday, Shabbat}.",
"In Haifa. I'm at their place every Saturday."
],
[
"יוסי",
"{אָז|az|then; so} {אוּלַי|ulai|maybe} {בְּשַׁבָּת|beshabat|on Saturday} {הַבָּאָה|haba'a|next (feminine) · בְּשַׁבָּת הַבָּאָה = next Saturday}?",
"So maybe next Saturday?"
]
],
"q": [
[
"{עִם|im|with} {מִי|mi|who} {יוֹסִי|yosi|Yossi} {הוֹלֵךְ|holech|go, goes (a man)} {לַיָּם|layam|to the sea}?",
"Who is Yossi going to the beach with?",
"{עִם|im|with} {דָּוִד|david|David}.",
"With David."
],
[
"{לָמָּה|lama|why} {דָּנָה|dana|Dana} {לֹא|lo|no, not} {יְכוֹלָה|yechola|can, is able (a woman)} {לָבוֹא|lavo|to come} {אִתָּם|itam|with them (men, or a group)}?",
"Why can't Dana come with them?",
"{כִּי|ki|because} {בְּשַׁבָּת|beshabat|on Saturday} {הִיא|hi|she} {אֵצֶל|etsel|at (someone's place)} {הַהוֹרִים|hahorim|the parents} {שֶׁלָּהּ|shela|her, hers}.",
"Because on Saturday she's at her parents'."
],
[
"{אֵצֶל|etsel|at (someone's place)} {מִי|mi|who} {דָּנָה|dana|Dana} {כָּל|kol|every · כָּל יוֹם = every day} {שַׁבָּת|shabat|Saturday, Shabbat}?",
"At whose place is Dana every Saturday?",
"{אֵצֶל|etsel|at (someone's place)} {הַהוֹרִים|hahorim|the parents} {שֶׁלָּהּ|shela|her, hers}, {בְּחֵיפָה|becheifa|in Haifa}.",
"At her parents', in Haifa."
],
[
"{אַתָּה|ata|you (to a man)} {רוֹצֶה|rotse|want, wants (a man)} {לָבוֹא|lavo|to come} {אִתִּי|iti|with me}? // {אַתְּ|at|you (to a woman)} {רוֹצָה|rotsa|want, wants (a woman)} {לָבוֹא|lavo|to come} {אִתִּי|iti|with me}?",
"Do you want to come with me?",
"{כֵּן|ken|yes}, {אֲנִי|ani|I} {בָּא|ba|come, comes (a man)} {אִתְּךָ|itcha|with you (to a man)}! // {כֵּן|ken|yes}, {אֲנִי|ani|I} {בָּאָה|ba'a|come, comes (a woman)} {אִתְּךָ|itcha|with you (to a man)}!",
"Yes, I'm coming with you!"
],
[
"{מִי|mi|who} {גָּר|gar|live, lives (a man)} {אִתְּךָ|itcha|with you (to a man)}? // {מִי|mi|who} {גָּר|gar|live, lives (a man)} {אִתָּךְ|itach|with you (to a woman)}?",
"Who lives with you?",
"{אַף|af|no (one) · אַף אֶחָד = nobody} {אֶחָד|echad|one (masculine)}. {אֲנִי|ani|I} {גָּר|gar|live, lives (a man)} {לְבַד|levad|alone, by myself}. // {אַף|af|no (one) · אַף אֶחָד = nobody} {אֶחָד|echad|one (masculine)}. {אֲנִי|ani|I} {גָּרָה|gara|live, lives (a woman)} {לְבַד|levad|alone, by myself}.",
"Nobody. I live alone."
],
[
"{אַתֶּם|atem|you (to men, or a group)} {רוֹצִים|rotsim|want (men, or a group)} {לֶאֱכוֹל|le'echol|to eat} {אֶצְלֵנוּ|etslenu|at our place}?",
"Do you (all) want to eat at our place?",
"{כֵּן|ken|yes}, {תּוֹדָה|toda|thank you, thanks}!",
"Yes, thanks!"
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, does (a man)} {אֵצֶל|etsel|at (someone's place)} {הַהוֹרִים|hahorim|the parents} {שֶׁלְּךָ|shelcha|your, yours (to a man)}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {עוֹשָׂה|osa|do, does (a woman)} {אֵצֶל|etsel|at (someone's place)} {הַהוֹרִים|hahorim|the parents} {שֶׁלָּךְ|shelach|your, yours (to a woman)}?",
"What do you do at your parents'?",
"{אֲנַחְנוּ|anachnu|we} {אוֹכְלִים|ochlim|eat (men, or a group)} {וֶמְדַבְּרִים|vemedabrim|and speak (men, or a group)}.",
"We eat and talk."
],
[
"{דָּוִד|david|David} {בָּא|ba|come, comes (a man)} {אִתָּם|itam|with them (men, or a group)}?",
"Is David coming with them?",
"{כֵּן|ken|yes}, {הוּא|hu|he} {בָּא|ba|come, comes (a man)} {אִתָּם|itam|with them (men, or a group)}.",
"Yes, he's coming with them."
]
],
"s": [
[
"Do you want to come with me?",
"{אַתָּה|ata|you (to a man)} {רוֹצֶה|rotse|want, wants (a man)} {לָבוֹא|lavo|to come} {אִתִּי|iti|with me}?"
],
[
"Who lives with you?",
"{מִי|mi|who} {גָּר|gar|live, lives (a man)} {אִתְּךָ|itcha|with you (to a man)}?"
],
[
"Is David coming with us?",
"{דָּוִד|david|David} {בָּא|ba|come, comes (a man)} {אִתָּנוּ|itanu|with us}?"
]
],
"x": [
[
"I'm going to the beach with her.",
"{אֲנִי|ani|I} {הוֹלֵךְ|holech|go, goes (a man)} {לַיָּם|layam|to the sea} {אִתָּהּ|ita|with her}. // {אֲנִי|ani|I} {הוֹלֶכֶת|holechet|go, goes (a woman)} {לַיָּם|layam|to the sea} {אִתָּהּ|ita|with her}."
],
[
"On Saturday I'm at my parents'.",
"{בְּשַׁבָּת|beshabat|on Saturday} {אֲנִי|ani|I} {אֵצֶל|etsel|at (someone's place)} {הַהוֹרִים|hahorim|the parents} {שֶׁלִּי|sheli|my, mine}."
],
[
"Maybe next Saturday.",
"{אוּלַי|ulai|maybe} {בְּשַׁבָּת|beshabat|on Saturday} {הַבָּאָה|haba'a|next (feminine) · בְּשַׁבָּת הַבָּאָה = next Saturday}."
],
[
"At our place everything is fine.",
"{אֶצְלֵנוּ|etslenu|at our place} {הַכֹּל|hakol|everything} {בְּסֵדֶר|beseder|fine, OK}."
]
]
},
{
"n": 38.5,
"id": "sp38b",
"u": 6,
"t": "Someone, no one, nothing, never",
"he": "מישהו, אף אחד, כלום",
"sub": "Say someone and something, and say no one, nothing and never.",
"tb": [],
"cj": [],
"w": [
[
"מִישֶׁהוּ","mishehu",
"someone; anyone"
],
[
"כְּלוּם","klum",
"nothing, anything (with לֹא)"
],
[
"שׁוּם","shum",
"no, not any · שׁוּם דָּבָר = nothing"
],
[
"דָּבָר","davar",
"a thing · שׁוּם דָּבָר = nothing"
],
[
"פַּעַם","pa'am",
"once; a time · אַף פַּעַם = never"
],
[
"לִפְעָמִים","lif'amim",
"sometimes"
],
[
"סוּפֶּר","super",
"a supermarket"
]
],
"p": [
"<span class=bkin dir=rtl>{מִישֶׁהוּ|mishehu|someone; anyone}</span> = someone. <span class=bkin dir=rtl>{מַשֶּׁהוּ|mashehu|something}</span> = something.",
"Hebrew says the <i>no</i> twice, with <span class=bkin dir=rtl>{לֹא|lo|no, not}</span>: <span class=bkin dir=rtl>{אַף|af|no (one) · אַף אֶחָד = nobody} {אֶחָד|echad|one (masculine)} {לֹא|lo|no, not} {בַּבַּיִת|babayit|at home}.</span> = No one is home. <span class=bkin dir=rtl>{אֲנִי|ani|I} {לֹא|lo|no, not} {רוֹצֶה|rotse|want, wants (a man)} {כְּלוּם|klum|nothing, anything (with לֹא)}.</span> = I don't want anything.",
"<span class=bkin dir=rtl>{שׁוּם|shum|no, not any · שׁוּם דָּבָר = nothing} {דָּבָר|davar|a thing · שׁוּם דָּבָר = nothing}</span> = nothing, like <span class=bkin dir=rtl>{כְּלוּם|klum|nothing, anything (with לֹא)}</span>. <span class=bkin dir=rtl>{אַף|af|no (one) · אַף אֶחָד = nobody} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never}</span> = never: <span class=bkin dir=rtl>{אֲנִי|ani|I} {אַף|af|no (one) · אַף אֶחָד = nobody} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {לֹא|lo|no, not} {שׁוֹתֶה|shote|drink, drinks (a man)} {קָפֶה|kafe|coffee} {בָּעֶרֶב|ba'erev|in the evening}.</span> = I never drink coffee in the evening.",
"<span class=bkin dir=rtl>{לִפְעָמִים|lif'amim|sometimes}</span> = sometimes. <span class=bkin dir=rtl>{תָּמִיד|tamid|always}</span> = always."
],
"d": [
[
"יוסי",
"{הַלּוֹ|halo|hello? (when calling out)}? {יֵשׁ|yesh|there is, there are} {מִישֶׁהוּ|mishehu|someone; anyone} {בַּבַּיִת|babayit|at home}?",
"Hello? Is anyone home?"
],
[
"דנה",
"{כֵּן|ken|yes}, {אֲנִי|ani|I} {פֹּה|po|here}. {אֵין|ein|there isn't, there aren't} {פֹּה|po|here} {אַף|af|no (one) · אַף אֶחָד = nobody} {אֶחָד|echad|one (masculine)}, {רַק|rak|only, just} {אֲנִי|ani|I}.",
"Yes, I'm here. There's no one here, only me."
],
[
"יוסי",
"{אַתְּ|at|you (to a woman)} {רוֹצָה|rotsa|want, wants (a woman)} {מַשֶּׁהוּ|mashehu|something} {מֵהַסּוּפֶּר|mehasuper|from the supermarket}?",
"Do you want something from the supermarket?"
],
[
"דנה",
"{לֹא|lo|no, not}, {תּוֹדָה|toda|thank you, thanks}. {אֲנִי|ani|I} {לֹא|lo|no, not} {צְרִיכָה|tsricha|need, must (a woman)} {כְּלוּם|klum|nothing, anything (with לֹא)}.",
"No, thanks. I don't need anything."
],
[
"יוסי",
"{אַתְּ|at|you (to a woman)} {אַף|af|no (one) · אַף אֶחָד = nobody} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {לֹא|lo|no, not} {צְרִיכָה|tsricha|need, must (a woman)} {שׁוּם|shum|no, not any · שׁוּם דָּבָר = nothing} {דָּבָר|davar|a thing · שׁוּם דָּבָר = nothing}!",
"You never need anything!"
],
[
"דנה",
"{כִּי|ki|because} {לִפְעָמִים|lif'amim|sometimes} {אֲנִי|ani|I} {הוֹלֶכֶת|holechet|go, goes (a woman)} {לַסּוּפֶּר|lasuper|to the supermarket} {בַּבֹּקֶר|baboker|in the morning}.",
"Because sometimes I go to the supermarket in the morning."
]
],
"q": [
[
"{מִי|mi|who} {בַּבַּיִת|babayit|at home}?",
"Who is home?",
"{רַק|rak|only, just} {דָּנָה|dana|Dana}.",
"Only Dana."
],
[
"{דָּנָה|dana|Dana} {רוֹצָה|rotsa|want, wants (a woman)} {מַשֶּׁהוּ|mashehu|something} {מֵהַסּוּפֶּר|mehasuper|from the supermarket}?",
"Does Dana want something from the supermarket?",
"{לֹא|lo|no, not}, {הִיא|hi|she} {לֹא|lo|no, not} {צְרִיכָה|tsricha|need, must (a woman)} {כְּלוּם|klum|nothing, anything (with לֹא)}.",
"No, she doesn't need anything."
],
[
"{מָתַי|matai|when} {הִיא|hi|she} {הוֹלֶכֶת|holechet|go, goes (a woman)} {לַסּוּפֶּר|lasuper|to the supermarket}?",
"When does she go to the supermarket?",
"{לִפְעָמִים|lif'amim|sometimes} {בַּבֹּקֶר|baboker|in the morning}.",
"Sometimes in the morning."
],
[
"{יֵשׁ|yesh|there is, there are} {מִישֶׁהוּ|mishehu|someone; anyone} {בַּבַּיִת|babayit|at home} {שֶׁלְּךָ|shelcha|your, yours (to a man)} {עַכְשָׁיו|achshav|now}? // {יֵשׁ|yesh|there is, there are} {מִישֶׁהוּ|mishehu|someone; anyone} {בַּבַּיִת|babayit|at home} {שֶׁלָּךְ|shelach|your, yours (to a woman)} {עַכְשָׁיו|achshav|now}?",
"Is anyone in your home now?",
"{לֹא|lo|no, not}, {אֵין|ein|there isn't, there aren't} {אַף|af|no (one) · אַף אֶחָד = nobody} {אֶחָד|echad|one (masculine)}.",
"No, there's no one."
],
[
"{אַתָּה|ata|you (to a man)} {רוֹצֶה|rotse|want, wants (a man)} {מַשֶּׁהוּ|mashehu|something} {לִשְׁתּוֹת|lishtot|to drink}? // {אַתְּ|at|you (to a woman)} {רוֹצָה|rotsa|want, wants (a woman)} {מַשֶּׁהוּ|mashehu|something} {לִשְׁתּוֹת|lishtot|to drink}?",
"Do you want something to drink?",
"{לֹא|lo|no, not}, {תּוֹדָה|toda|thank you, thanks}, {אֲנִי|ani|I} {לֹא|lo|no, not} {רוֹצֶה|rotse|want, wants (a man)} {כְּלוּם|klum|nothing, anything (with לֹא)}. // {לֹא|lo|no, not}, {תּוֹדָה|toda|thank you, thanks}, {אֲנִי|ani|I} {לֹא|lo|no, not} {רוֹצָה|rotsa|want, wants (a woman)} {כְּלוּם|klum|nothing, anything (with לֹא)}.",
"No, thanks, I don't want anything."
],
[
"{מִי|mi|who} {מְדַבֵּר|medaber|speak, speaks (a man)} {עִבְרִית|ivrit|Hebrew} {בַּבַּיִת|babayit|at home} {שֶׁלְּךָ|shelcha|your, yours (to a man)}? // {מִי|mi|who} {מְדַבֵּר|medaber|speak, speaks (a man)} {עִבְרִית|ivrit|Hebrew} {בַּבַּיִת|babayit|at home} {שֶׁלָּךְ|shelach|your, yours (to a woman)}?",
"Who speaks Hebrew in your home?",
"{אַף|af|no (one) · אַף אֶחָד = nobody} {אֶחָד|echad|one (masculine)}. {רַק|rak|only, just} {אֲנִי|ani|I}!",
"No one. Only me!"
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, does (a man)} {לִפְעָמִים|lif'amim|sometimes} {בְּשַׁבָּת|beshabat|on Saturday}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {עוֹשָׂה|osa|do, does (a woman)} {לִפְעָמִים|lif'amim|sometimes} {בְּשַׁבָּת|beshabat|on Saturday}?",
"What do you sometimes do on Saturday?",
"{לִפְעָמִים|lif'amim|sometimes} {אֲנִי|ani|I} {הוֹלֵךְ|holech|go, goes (a man)} {לַיָּם|layam|to the sea}. // {לִפְעָמִים|lif'amim|sometimes} {אֲנִי|ani|I} {הוֹלֶכֶת|holechet|go, goes (a woman)} {לַיָּם|layam|to the sea}.",
"Sometimes I go to the beach."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {אַף|af|no (one) · אַף אֶחָד = nobody} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {לֹא|lo|no, not} {עוֹשֶׂה|ose|do, does (a man)}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {אַף|af|no (one) · אַף אֶחָד = nobody} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {לֹא|lo|no, not} {עוֹשָׂה|osa|do, does (a woman)}?",
"What do you never do?",
"{אֲנִי|ani|I} {אַף|af|no (one) · אַף אֶחָד = nobody} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {לֹא|lo|no, not} {שׁוֹתֶה|shote|drink, drinks (a man)} {קָפֶה|kafe|coffee} {בָּעֶרֶב|ba'erev|in the evening}. // {אֲנִי|ani|I} {אַף|af|no (one) · אַף אֶחָד = nobody} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {לֹא|lo|no, not} {שׁוֹתָה|shota|drink, drinks (a woman)} {קָפֶה|kafe|coffee} {בָּעֶרֶב|ba'erev|in the evening}.",
"I never drink coffee in the evening."
]
],
"s": [
[
"Is anyone here?",
"{יֵשׁ|yesh|there is, there are} {פֹּה|po|here} {מִישֶׁהוּ|mishehu|someone; anyone}?"
],
[
"Do you need anything? (to a man)",
"{אַתָּה|ata|you (to a man)} {צָרִיךְ|tsarich|need, must (a man)} {מַשֶּׁהוּ|mashehu|something}?"
],
[
"What do you never do? (to a man)",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {אַף|af|no (one) · אַף אֶחָד = nobody} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {לֹא|lo|no, not} {עוֹשֶׂה|ose|do, does (a man)}?"
]
],
"x": [
[
"No one is home.",
"{אַף|af|no (one) · אַף אֶחָד = nobody} {אֶחָד|echad|one (masculine)} {לֹא|lo|no, not} {בַּבַּיִת|babayit|at home}."
],
[
"I don't need anything.",
"{אֲנִי|ani|I} {לֹא|lo|no, not} {צָרִיךְ|tsarich|need, must (a man)} {כְּלוּם|klum|nothing, anything (with לֹא)}. // {אֲנִי|ani|I} {לֹא|lo|no, not} {צְרִיכָה|tsricha|need, must (a woman)} {כְּלוּם|klum|nothing, anything (with לֹא)}."
],
[
"Nothing!",
"{שׁוּם|shum|no, not any · שׁוּם דָּבָר = nothing} {דָּבָר|davar|a thing · שׁוּם דָּבָר = nothing}!"
],
[
"I never drink coffee in the evening.",
"{אֲנִי|ani|I} {אַף|af|no (one) · אַף אֶחָד = nobody} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {לֹא|lo|no, not} {שׁוֹתֶה|shote|drink, drinks (a man)} {קָפֶה|kafe|coffee} {בָּעֶרֶב|ba'erev|in the evening}. // {אֲנִי|ani|I} {אַף|af|no (one) · אַף אֶחָד = nobody} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {לֹא|lo|no, not} {שׁוֹתָה|shota|drink, drinks (a woman)} {קָפֶה|kafe|coffee} {בָּעֶרֶב|ba'erev|in the evening}."
],
[
"Sometimes I work on Friday.",
"{לִפְעָמִים|lif'amim|sometimes} {אֲנִי|ani|I} {עוֹבֵד|oved|work, works (a man)} {בְּיוֹם|beyom|on (… day)} {שִׁישִׁי|shishi|Friday}. // {לִפְעָמִים|lif'amim|sometimes} {אֲנִי|ani|I} {עוֹבֶדֶת|ovedet|work, works (a woman)} {בְּיוֹם|beyom|on (… day)} {שִׁישִׁי|shishi|Friday}."
]
]
},
{
"n": 39,
"id": "sp39",
"u": 6,
"t": "Me, you, him",
"he": "אותי, אותך, אותו",
"sub": "אֶת with endings: I see you, I hear you, I know him.",
"tb": [
{
"inf": "{אֶת|et|(marks a definite object; not translated)}",
"root": "(object)",
"f": [
"{אוֹתִי|oti|me}",
"{אוֹתְךָ|otcha|you (to a man)}",
"{אוֹתָךְ|otach|you (to a woman)}",
"{אוֹתוֹ|oto|him, it}",
"{אוֹתָהּ|ota|her, it}",
"{אוֹתָנוּ|otanu|us}",
"{אֶתְכֶם|etchem|you (to men, or a group)}",
"{אֶתְכֶן|etchen|you (to women)}",
"{אוֹתָם|otam|them (men, or a group)}",
"{אוֹתָן|otan|them (women)}"
],
"k": "x"
}
],
"cj": [
[
"{אֶת|et|(marks a definite object; not translated)} · {אֲנִי|ani|I}",
"{אוֹתִי|oti|me}"
],
[
"{אֶת|et|(marks a definite object; not translated)} · {הוּא|hu|he}",
"{אוֹתוֹ|oto|him, it}"
],
[
"{אֶת|et|(marks a definite object; not translated)} · {הִיא|hi|she}",
"{אוֹתָהּ|ota|her, it}"
],
[
"{אֶת|et|(marks a definite object; not translated)} · {הֵם|hem|they (men, or a group)}",
"{אוֹתָם|otam|them (men, or a group)}"
],
[
"{אֶת|et|(marks a definite object; not translated)} · {אַתָּה|ata|you (to a man)}",
"{אוֹתְךָ|otcha|you (to a man)}"
],
[
"{לִשְׁמוֹעַ|lishmo'a|to hear} · {הִיא|hi|she}",
"{הִיא|hi|she} {שׁוֹמַעַת|shoma'at|hear, hears (a woman)}"
],
[
"{לְהַכִּיר|lehakir|to know (a person, a place)} · {אֲנַחְנוּ|anachnu|we}",
"{אֲנַחְנוּ|anachnu|we} {מַכִּירִים|makirim|know (men, or a group)}"
]
],
"w": [
[
"אוֹתִי","oti",
"me"
],
[
"לִשְׁמוֹעַ","lishmo'a",
"to hear"
],
[
"לְהַכִּיר","lehakir",
"to know (a person, a place)"
],
[
"יוֹפִי","yofi",
"great!"
],
[
"מְסִיבָּה","mesiba",
"a party"
]
],
"p": [
"Remember <span class=bkin dir=rtl>{אֶת|et|(marks a definite object; not translated)}</span> from lesson 25? With a person-ending it means me, you, him…: <span class=bkin dir=rtl>{אוֹתִי|oti|me}</span> <span class=bkin dir=rtl>{אוֹתְךָ|otcha|you (to a man)}</span> <span class=bkin dir=rtl>{אוֹתָךְ|otach|you (to a woman)}</span> <span class=bkin dir=rtl>{אוֹתוֹ|oto|him, it}</span> <span class=bkin dir=rtl>{אוֹתָהּ|ota|her, it}</span> <span class=bkin dir=rtl>{אוֹתָנוּ|otanu|us}</span> <span class=bkin dir=rtl>{אֶתְכֶם|etchem|you (to men, or a group)}</span> <span class=bkin dir=rtl>{אֶתְכֶן|etchen|you (to women)}</span> <span class=bkin dir=rtl>{אוֹתָם|otam|them (men, or a group)}</span> <span class=bkin dir=rtl>{אוֹתָן|otan|them (women)}</span>.",
"<span class=bkin dir=rtl>{אֲנִי|ani|I} {רוֹאֶה|ro'e|see, sees (a man)} {אוֹתְךָ|otcha|you (to a man)}.</span> = I see you. <span class=bkin dir=rtl>{אַתָּה|ata|you (to a man)} {שׁוֹמֵעַ|shome'a|hear, hears (a man)} {אוֹתִי|oti|me}?</span> = Can you hear me? (Very useful on Zoom.)",
"<span class=bkin dir=rtl>{מַכִּיר|makir|know, knows (a man)}</span> = know a person or a place: <span class=bkin dir=rtl>{אַתָּה|ata|you (to a man)} {מַכִּיר|makir|know, knows (a man)} {אֶת|et|(marks a definite object; not translated)} {דָּנָה|dana|Dana}?</span> (Knowing a fact is another verb. It comes next lesson.)",
"<b>This</b> after a noun: <span class=bkin dir=rtl>{הַסֵּפֶר|hasefer|the book} {הַזֶּה|haze|this (after a masculine word)}</span>, <span class=bkin dir=rtl>{הַמּוּסִיקָה|hamusika|the music} {הַזֹּאת|hazot|this (after a feminine word)}</span>."
],
"d": [
[
"דוד",
"{מִיכַל|michal|Michal}, {אַתְּ|at|you (to a woman)} {שׁוֹמַעַת|shoma'at|hear, hears (a woman)} {אוֹתִי|oti|me}?",
"Michal, can you hear me?"
],
[
"מיכל",
"{כֵּן|ken|yes}, {אֲנִי|ani|I} {שׁוֹמַעַת|shoma'at|hear, hears (a woman)} {אוֹתְךָ|otcha|you (to a man)} {טוֹב|tov|good, well}. {וַאֲנִי|va'ani|and I} {גַּם|gam|also, too} {רוֹאָה|ro'a|see, sees (a woman)} {אוֹתְךָ|otcha|you (to a man)}!",
"Yes, I can hear you well. And I can see you too!"
],
[
"דוד",
"{יוֹפִי|yofi|great!}. {אַתְּ|at|you (to a woman)} {מַכִּירָה|makira|know, knows (a woman)} {אֶת|et|(marks a definite object; not translated)} {יוֹסִי|yosi|Yossi}?",
"Great. Do you know Yossi?"
],
[
"מיכל",
"{כֵּן|ken|yes}, {אֲנִי|ani|I} {מַכִּירָה|makira|know, knows (a woman)} {אוֹתוֹ|oto|him, it}. {לָמָּה|lama|why}?",
"Yes, I know him. Why?"
],
[
"דוד",
"{הוּא|hu|he} {מַזְמִין|mazmin|order, invite, orders (a man)} {אוֹתָנוּ|otanu|us} {לִמְסִיבָּה|limesiba|to a party} {בְּשִׁישִׁי|beshishi|on Friday}.",
"He's inviting us to a party on Friday."
],
[
"מיכל",
"{יוֹפִי|yofi|great!}! {אֲנִי|ani|I} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)} {מְסִיבּוֹת|mesibot|parties}.",
"Great! I love parties."
]
],
"q": [
[
"{מִיכַל|michal|Michal} {שׁוֹמַעַת|shoma'at|hear, hears (a woman)} {אֶת|et|(marks a definite object; not translated)} {דָּוִד|david|David}?",
"Can Michal hear David?",
"{כֵּן|ken|yes}, {הִיא|hi|she} {שׁוֹמַעַת|shoma'at|hear, hears (a woman)} {אוֹתוֹ|oto|him, it} {טוֹב|tov|good, well}.",
"Yes, she can hear him well."
],
[
"{מִיכַל|michal|Michal} {מַכִּירָה|makira|know, knows (a woman)} {אֶת|et|(marks a definite object; not translated)} {יוֹסִי|yosi|Yossi}?",
"Does Michal know Yossi?",
"{כֵּן|ken|yes}, {הִיא|hi|she} {מַכִּירָה|makira|know, knows (a woman)} {אוֹתוֹ|oto|him, it}.",
"Yes, she knows him."
],
[
"{מִי|mi|who} {מַזְמִין|mazmin|order, invite, orders (a man)} {אוֹתָם|otam|them (men, or a group)} {לִמְסִיבָּה|limesiba|to a party}?",
"Who is inviting them to a party?",
"{יוֹסִי|yosi|Yossi} {מַזְמִין|mazmin|order, invite, orders (a man)} {אוֹתָם|otam|them (men, or a group)}.",
"Yossi is inviting them."
],
[
"{אַתָּה|ata|you (to a man)} {שׁוֹמֵעַ|shome'a|hear, hears (a man)} {אוֹתִי|oti|me} {טוֹב|tov|good, well}? // {אַתְּ|at|you (to a woman)} {שׁוֹמַעַת|shoma'at|hear, hears (a woman)} {אוֹתִי|oti|me} {טוֹב|tov|good, well}?",
"Can you hear me well?",
"{כֵּן|ken|yes}, {אֲנִי|ani|I} {שׁוֹמֵעַ|shome'a|hear, hears (a man)} {אוֹתְךָ|otcha|you (to a man)} {טוֹב|tov|good, well}. // {כֵּן|ken|yes}, {אֲנִי|ani|I} {שׁוֹמַעַת|shoma'at|hear, hears (a woman)} {אוֹתְךָ|otcha|you (to a man)} {טוֹב|tov|good, well}.",
"Yes, I can hear you well."
],
[
"{אַתָּה|ata|you (to a man)} {מַכִּיר|makir|know, knows (a man)} {אֶת|et|(marks a definite object; not translated)} {תֵּל|tel|Tel} {אָבִיב|aviv|Aviv}? // {אַתְּ|at|you (to a woman)} {מַכִּירָה|makira|know, knows (a woman)} {אֶת|et|(marks a definite object; not translated)} {תֵּל|tel|Tel} {אָבִיב|aviv|Aviv}?",
"Do you know Tel Aviv?",
"{כֵּן|ken|yes}, {אֲנִי|ani|I} {מַכִּיר|makir|know, knows (a man)} {אוֹתָהּ|ota|her, it} {קְצָת|ktsat|a little}. // {כֵּן|ken|yes}, {אֲנִי|ani|I} {מַכִּירָה|makira|know, knows (a woman)} {אוֹתָהּ|ota|her, it} {קְצָת|ktsat|a little}.",
"Yes, I know it a little."
],
[
"{אַתָּה|ata|you (to a man)} {אוֹהֵב|ohev|love, like, loves (a man)} {אֶת|et|(marks a definite object; not translated)} {הַמּוּסִיקָה|hamusika|the music} {הַזֹּאת|hazot|this (after a feminine word)}? // {אַתְּ|at|you (to a woman)} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)} {אֶת|et|(marks a definite object; not translated)} {הַמּוּסִיקָה|hamusika|the music} {הַזֹּאת|hazot|this (after a feminine word)}?",
"Do you like this music?",
"{כֵּן|ken|yes}, {אֲנִי|ani|I} {אוֹהֵב|ohev|love, like, loves (a man)} {אוֹתָהּ|ota|her, it} {מְאוֹד|me'od|very}. // {כֵּן|ken|yes}, {אֲנִי|ani|I} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)} {אוֹתָהּ|ota|her, it} {מְאוֹד|me'od|very}.",
"Yes, I like it a lot."
],
[
"{אַתֶּם|atem|you (to men, or a group)} {מַכִּירִים|makirim|know (men, or a group)} {אֶת|et|(marks a definite object; not translated)} {הַמּוֹרֶה|hamore|the teacher (a man)} {הַזֶּה|haze|this (after a masculine word)}?",
"Do you (all) know this teacher?",
"{כֵּן|ken|yes}, {אֲנַחְנוּ|anachnu|we} {מַכִּירִים|makirim|know (men, or a group)} {אוֹתוֹ|oto|him, it}.",
"Yes, we know him."
],
[
"{מָתַי|matai|when} {אַתָּה|ata|you (to a man)} {רוֹאֶה|ro'e|see, sees (a man)} {אֶת|et|(marks a definite object; not translated)} {הַהוֹרִים|hahorim|the parents} {שֶׁלְּךָ|shelcha|your, yours (to a man)}? // {מָתַי|matai|when} {אַתְּ|at|you (to a woman)} {רוֹאָה|ro'a|see, sees (a woman)} {אֶת|et|(marks a definite object; not translated)} {הַהוֹרִים|hahorim|the parents} {שֶׁלָּךְ|shelach|your, yours (to a woman)}?",
"When do you see your parents?",
"{אֲנִי|ani|I} {רוֹאֶה|ro'e|see, sees (a man)} {אוֹתָם|otam|them (men, or a group)} {כָּל|kol|every · כָּל יוֹם = every day} {שַׁבָּת|shabat|Saturday, Shabbat}. // {אֲנִי|ani|I} {רוֹאָה|ro'a|see, sees (a woman)} {אוֹתָם|otam|them (men, or a group)} {כָּל|kol|every · כָּל יוֹם = every day} {שַׁבָּת|shabat|Saturday, Shabbat}.",
"I see them every Saturday."
]
],
"s": [
[
"Can you hear me?",
"{אַתָּה|ata|you (to a man)} {שׁוֹמֵעַ|shome'a|hear, hears (a man)} {אוֹתִי|oti|me}?"
],
[
"Do you know Dana?",
"{אַתָּה|ata|you (to a man)} {מַכִּיר|makir|know, knows (a man)} {אֶת|et|(marks a definite object; not translated)} {דָּנָה|dana|Dana}?"
],
[
"Can you see me?",
"{אַתָּה|ata|you (to a man)} {רוֹאֶה|ro'e|see, sees (a man)} {אוֹתִי|oti|me}?"
]
],
"x": [
[
"I can't hear you.",
"{אֲנִי|ani|I} {לֹא|lo|no, not} {שׁוֹמֵעַ|shome'a|hear, hears (a man)} {אוֹתְךָ|otcha|you (to a man)}. // {אֲנִי|ani|I} {לֹא|lo|no, not} {שׁוֹמַעַת|shoma'at|hear, hears (a woman)} {אוֹתְךָ|otcha|you (to a man)}."
],
[
"She knows them.",
"{הִיא|hi|she} {מַכִּירָה|makira|know, knows (a woman)} {אוֹתָם|otam|them (men, or a group)}."
],
[
"He's inviting us to a party.",
"{הוּא|hu|he} {מַזְמִין|mazmin|order, invite, orders (a man)} {אוֹתָנוּ|otanu|us} {לִמְסִיבָּה|limesiba|to a party}."
],
[
"I love this music.",
"{אֲנִי|ani|I} {אוֹהֵב|ohev|love, like, loves (a man)} {אֶת|et|(marks a definite object; not translated)} {הַמּוּסִיקָה|hamusika|the music} {הַזֹּאת|hazot|this (after a feminine word)}. // {אֲנִי|ani|I} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)} {אֶת|et|(marks a definite object; not translated)} {הַמּוּסִיקָה|hamusika|the music} {הַזֹּאת|hazot|this (after a feminine word)}."
]
]
},
{
"n": 40,
"id": "sp40",
"u": 6,
"t": "I think that…",
"he": "אני חושב ש…",
"sub": "Say what you think, know, say and hope, with the little word שֶׁ.",
"tb": [],
"cj": [
[
"{לָדַעַת|lada'at|to know (a fact)} · {הִיא|hi|she}",
"{הִיא|hi|she} {יוֹדַעַת|yoda'at|know, knows (a woman)}"
],
[
"{לָדַעַת|lada'at|to know (a fact)} · {אֲנַחְנוּ|anachnu|we}",
"{אֲנַחְנוּ|anachnu|we} {יוֹדְעִים|yod'im|know (men, or a group)}"
],
[
"{לְהַגִּיד|lehagid|to say, to tell} · {הוּא|hu|he}",
"{הוּא|hu|he} {אוֹמֵר|omer|say, says (a man)}"
],
[
"{לְהַגִּיד|lehagid|to say, to tell} · {הֵן|hen|they (women)}",
"{הֵן|hen|they (women)} {אוֹמְרוֹת|omrot|say (women)}"
],
[
"{לְקַוּוֹת|lekavot|to hope} · {אֲנִי|ani|I} (a woman)",
"{אֲנִי|ani|I} {מְקַוָּה|mekava|hope, hopes (a woman)}"
],
[
"{לִמְצוֹא|limtso|to find} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {מוֹצְאִים|motsim|find (men, or a group)}"
]
],
"w": [
[
"שֶׁ","she",
"that"
],
[
"לָדַעַת","lada'at",
"to know (a fact)"
],
[
"לְהַגִּיד","lehagid",
"to say, to tell"
],
[
"לְקַוּוֹת","lekavot",
"to hope"
],
[
"לִמְצוֹא","limtso",
"to find"
],
[
"נִרְאֶה","nir'e",
"seems · נִרְאֶה לִי שֶׁ… = I think that…"
],
[
"נָכוֹן","nachon",
"right, true"
],
[
"רַעְיוֹן","ra'ayon",
"an idea"
],
[
"קָשֶׁה","kashe",
"hard, difficult (masculine)"
]
],
"p": [
"<span class=bkin dir=rtl>{שֶׁ|she|that}</span> = that. It sticks to the next word: <span class=bkin dir=rtl>{אֲנִי|ani|I} {חוֹשֵׁב|choshev|think, thinks (a man)} {שֶׁזֶּה|sheze|that this, it} {טוֹב|tov|good, well}.</span> = I think that it's good.",
"<span class=bkin dir=rtl>{יוֹדֵעַ|yode'a|know, knows (a man)}</span> = know a fact: <span class=bkin dir=rtl>{אֲנִי|ani|I} {יוֹדֵעַ|yode'a|know, knows (a man)} {שֶׁהוּא|shehu|that he} {פֹּה|po|here}.</span> <span class=bkin dir=rtl>{מַכִּיר|makir|know, knows (a man)}</span> = know a person or a place.",
"<span class=bkin dir=rtl>{נִרְאֶה|nir'e|seems · נִרְאֶה לִי שֶׁ… = I think that…} {לִי|li|to me · יֵשׁ לִי = I have} {שֶׁ|she|that}…</span> = I think… (it seems to me). Israelis say it all the time.",
"<span class=bkin dir=rtl>{אוֹמֵר|omer|say, says (a man)}</span> = say. Its to-form is different: <span class=bkin dir=rtl>{לְהַגִּיד|lehagid|to say, to tell}</span>."
],
"d": [
[
"יוסי",
"{דָּנָה|dana|Dana}, {אַתְּ|at|you (to a woman)} {יוֹדַעַת|yoda'at|know, knows (a woman)} {שֶׁדָּוִד|shedavid|that David} {מְחַפֵּשׂ|mechapes|look for, looks for (a man)} {עֲבוֹדָה|avoda|work, a job}?",
"Dana, do you know that David is looking for a job?"
],
[
"דנה",
"{כֵּן|ken|yes}, {הוּא|hu|he} {אוֹמֵר|omer|say, says (a man)} {שֶׁהוּא|shehu|that he} {רוֹצֶה|rotse|want, wants (a man)} {לַעֲבוֹד|la'avod|to work} {בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv}.",
"Yes, he says that he wants to work in Tel Aviv."
],
[
"יוסי",
"{נִרְאֶה|nir'e|seems · נִרְאֶה לִי שֶׁ… = I think that…} {לִי|li|to me · יֵשׁ לִי = I have} {שֶׁזֶּה|sheze|that this, it} {רַעְיוֹן|ra'ayon|an idea} {טוֹב|tov|good, well}.",
"I think that's a good idea."
],
[
"דנה",
"{גַּם|gam|also, too} {אֲנִי|ani|I} {חוֹשֶׁבֶת|choshevet|think, thinks (a woman)} {שֶׁזֶּה|sheze|that this, it} {טוֹב|tov|good, well}. {אֲנִי|ani|I} {מְקַוָּה|mekava|hope, hopes (a woman)} {שֶׁהוּא|shehu|that he} {מוֹצֵא|motse|find, finds (a man)} {מַשֶּׁהוּ|mashehu|something} {מַהֵר|maher|quickly, fast}.",
"I think it's good too. I hope he finds something fast."
],
[
"יוסי",
"{נָכוֹן|nachon|right, true}. {גַּם|gam|also, too} {אֲנִי|ani|I} {מְקַוֶּה|mekave|hope, hopes (a man)}.",
"Right. I hope so too."
]
],
"q": [
[
"{מָה|ma|what} {דָּוִד|david|David} {מְחַפֵּשׂ|mechapes|look for, looks for (a man)}?",
"What is David looking for?",
"{הוּא|hu|he} {מְחַפֵּשׂ|mechapes|look for, looks for (a man)} {עֲבוֹדָה|avoda|work, a job} {בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv}.",
"He's looking for a job in Tel Aviv."
],
[
"{מָה|ma|what} {דָּנָה|dana|Dana} {חוֹשֶׁבֶת|choshevet|think, thinks (a woman)}?",
"What does Dana think?",
"{הִיא|hi|she} {חוֹשֶׁבֶת|choshevet|think, thinks (a woman)} {שֶׁזֶּה|sheze|that this, it} {רַעְיוֹן|ra'ayon|an idea} {טוֹב|tov|good, well}.",
"She thinks it's a good idea."
],
[
"{מָה|ma|what} {דָּנָה|dana|Dana} {מְקַוָּה|mekava|hope, hopes (a woman)}?",
"What does Dana hope?",
"{הִיא|hi|she} {מְקַוָּה|mekava|hope, hopes (a woman)} {שֶׁדָּוִד|shedavid|that David} {מוֹצֵא|motse|find, finds (a man)} {מַשֶּׁהוּ|mashehu|something} {מַהֵר|maher|quickly, fast}.",
"She hopes David finds something fast."
],
[
"{אַתָּה|ata|you (to a man)} {יוֹדֵעַ|yode'a|know, knows (a man)} {אֵיפֹה|eifo|where} {הַתַּחֲנָה|hatachana|the station, a stop}? // {אַתְּ|at|you (to a woman)} {יוֹדַעַת|yoda'at|know, knows (a woman)} {אֵיפֹה|eifo|where} {הַתַּחֲנָה|hatachana|the station, a stop}?",
"Do you know where the station is?",
"{כֵּן|ken|yes}, {הִיא|hi|she} {מוּל|mul|opposite, in front of} {הַפַּארְק|hapark|the park}.",
"Yes, it's opposite the park."
],
[
"{אַתָּה|ata|you (to a man)} {חוֹשֵׁב|choshev|think, thinks (a man)} {שֶׁעִבְרִית|she'ivrit|that Hebrew} {קָשָׁה|kasha|hard, difficult (feminine)}? // {אַתְּ|at|you (to a woman)} {חוֹשֶׁבֶת|choshevet|think, thinks (a woman)} {שֶׁעִבְרִית|she'ivrit|that Hebrew} {קָשָׁה|kasha|hard, difficult (feminine)}?",
"Do you think Hebrew is hard?",
"{קְצָת|ktsat|a little}, {אֲבָל|aval|but} {הִיא|hi|she} {יָפָה|yafa|beautiful, nice (feminine)}!",
"A little, but it's beautiful!"
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {מְקַוֶּה|mekave|hope, hopes (a man)}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {מְקַוָּה|mekava|hope, hopes (a woman)}?",
"What do you hope?",
"{אֲנִי|ani|I} {מְקַוֶּה|mekave|hope, hopes (a man)} {לְדַבֵּר|ledaber|to speak, to talk} {עִבְרִית|ivrit|Hebrew} {טוֹב|tov|good, well}. // {אֲנִי|ani|I} {מְקַוָּה|mekava|hope, hopes (a woman)} {לְדַבֵּר|ledaber|to speak, to talk} {עִבְרִית|ivrit|Hebrew} {טוֹב|tov|good, well}.",
"I hope to speak Hebrew well."
],
[
"{נִרְאֶה|nir'e|seems · נִרְאֶה לִי שֶׁ… = I think that…} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {שֶׁזֶּה|sheze|that this, it} {יָקָר|yakar|expensive (masculine)}? // {נִרְאֶה|nir'e|seems · נִרְאֶה לִי שֶׁ… = I think that…} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have} {שֶׁזֶּה|sheze|that this, it} {יָקָר|yakar|expensive (masculine)}?",
"Do you think it's expensive?",
"{כֵּן|ken|yes}, {נִרְאֶה|nir'e|seems · נִרְאֶה לִי שֶׁ… = I think that…} {לִי|li|to me · יֵשׁ לִי = I have} {שֶׁזֶּה|sheze|that this, it} {יָקָר|yakar|expensive (masculine)} {מְאוֹד|me'od|very}.",
"Yes, I think it's very expensive."
],
[
"{אַתֶּם|atem|you (to men, or a group)} {יוֹדְעִים|yod'im|know (men, or a group)} {מָה|ma|what} {הַשָּׁעָה|hasha'a|the time · מָה הַשָּׁעָה = what time is it}?",
"Do you (all) know what time it is?",
"{כֵּן|ken|yes}, {שָׁלוֹשׁ|shalosh|three} {וָחֵצִי|vachetsi|and a half · שֶׁבַע וָחֵצִי = half past seven}.",
"Yes, half past three."
]
],
"s": [
[
"Do you know where the station is?",
"{אַתָּה|ata|you (to a man)} {יוֹדֵעַ|yode'a|know, knows (a man)} {אֵיפֹה|eifo|where} {הַתַּחֲנָה|hatachana|the station, a stop}?"
],
[
"What do you think?",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {חוֹשֵׁב|choshev|think, thinks (a man)}?"
],
[
"Is that true?",
"{זֶה|ze|this, it} {נָכוֹן|nachon|right, true}?"
]
],
"x": [
[
"I think that's a good idea.",
"{נִרְאֶה|nir'e|seems · נִרְאֶה לִי שֶׁ… = I think that…} {לִי|li|to me · יֵשׁ לִי = I have} {שֶׁזֶּה|sheze|that this, it} {רַעְיוֹן|ra'ayon|an idea} {טוֹב|tov|good, well}."
],
[
"I don't know.",
"{אֲנִי|ani|I} {לֹא|lo|no, not} {יוֹדֵעַ|yode'a|know, knows (a man)}. // {אֲנִי|ani|I} {לֹא|lo|no, not} {יוֹדַעַת|yoda'at|know, knows (a woman)}."
],
[
"She says that it's expensive.",
"{הִיא|hi|she} {אוֹמֶרֶת|omeret|say, says (a woman)} {שֶׁזֶּה|sheze|that this, it} {יָקָר|yakar|expensive (masculine)}."
],
[
"I hope you're coming.",
"{אֲנִי|ani|I} {מְקַוֶּה|mekave|hope, hopes (a man)} {שֶׁאַתָּה|she'ata|that you (to a man)} {בָּא|ba|come, comes (a man)}. // {אֲנִי|ani|I} {מְקַוָּה|mekava|hope, hopes (a woman)} {שֶׁאַתָּה|she'ata|that you (to a man)} {בָּא|ba|come, comes (a man)}."
],
[
"It's not hard.",
"{זֶה|ze|this, it} {לֹא|lo|no, not} {קָשֶׁה|kashe|hard, difficult (masculine)}."
]
]
},
{
"n": 40.3,
"id": "sp40b",
"u": 6,
"t": "The book that I'm reading",
"he": "הספר שאני קורא",
"sub": "Join a sentence to a word with שֶׁ: the man who, the thing that.",
"tb": [],
"cj": [],
"w": [
[
"אִישׁ","ish",
"a man"
],
[
"מַה","ma",
"what · מַה שֶּׁ = what, whatever"
],
[
"מִדְבָּר","midbar",
"a desert"
],
[
"מֵבִין","mevin",
"understand, understands (a man)"
]
],
"p": [
"<span class=bkin dir=rtl>{שֶׁ|she|that}</span> also joins a sentence to a word, like <i>that</i> or <i>who</i>: <span class=bkin dir=rtl>{הַסֵּפֶר|hasefer|the book} {שֶׁאֲנִי|she'ani|that I} {קוֹרֵא|kore|read, reads (a man)}</span> = the book (that) I'm reading. <span class=bkin dir=rtl>{הָאִישׁ|ha'ish|the man} {שֶׁגָּר|shegar|that live, lives (a man)} {פֹּה|po|here}</span> = the man who lives here.",
"<span class=bkin dir=rtl>{מִי|mi|who} {שֶׁ|she|that}</span> = whoever, the one who: <span class=bkin dir=rtl>{מִי|mi|who} {שֶׁרוֹצֶה|sherotse|that want, wants (a man)}, {יָכוֹל|yachol|can, is able (a man)} {לָבוֹא|lavo|to come}.</span> = Whoever wants can come.",
"<span class=bkin dir=rtl>{מַה|ma|what · מַה שֶּׁ = what, whatever} {שֶּׁ|she|that, which · מַה שֶּׁ = what, whatever}</span> = what, whatever: <span class=bkin dir=rtl>{זֶה|ze|this, it} {מַה|ma|what · מַה שֶּׁ = what, whatever} {שֶּׁאֲנִי|she'ani|that I} {רוֹצֶה|rotse|want, wants (a man)}.</span> = That's what I want."
],
"d": [
[
"דנה",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {קוֹרֵא|kore|read, reads (a man)}?",
"What are you reading?"
],
[
"יוסי",
"{אֶת|et|(marks a definite object; not translated)} {הַסֵּפֶר|hasefer|the book} {שֶׁמִּיכַל|shemichal|that Michal} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)}.",
"The book that Michal loves."
],
[
"דנה",
"{הוּא|hu|he} {טוֹב|tov|good, well}?",
"Is it good?"
],
[
"יוסי",
"{מְאוֹד|me'od|very}. {הוּא|hu|he} {עַל|al|about; on} {אִישׁ|ish|a man} {שֶׁגָּר|shegar|that live, lives (a man)} {לְבַד|levad|alone, by myself} {בַּמִּדְבָּר|bamidbar|in the desert}.",
"Very. It's about a man who lives alone in the desert."
],
[
"דנה",
"{אֲנִי|ani|I} {מְחַפֶּשֶׂת|mechapeset|look for, looks for (a woman)} {סֵפֶר|sefer|a book} {שֶׁאֲנִי|she'ani|that I} {יְכוֹלָה|yechola|can, is able (a woman)} {לִקְרוֹא|likro|to read} {בְּעִבְרִית|be'ivrit|in Hebrew}.",
"I'm looking for a book that I can read in Hebrew."
],
[
"יוסי",
"{זֶה|ze|this, it} {מַה|ma|what · מַה שֶּׁ = what, whatever} {שֶּׁאַתְּ|she'at|that you (to a woman)} {צְרִיכָה|tsricha|need, must (a woman)}! {הוּא|hu|he} {בְּעִבְרִית|be'ivrit|in Hebrew} {קַלָּה|kala|easy (feminine)}.",
"This is what you need! It's in easy Hebrew."
]
],
"q": [
[
"{אֵיזֶה|eize|which (masculine); what a…} {סֵפֶר|sefer|a book} {יוֹסִי|yosi|Yossi} {קוֹרֵא|kore|read, reads (a man)}?",
"Which book is Yossi reading?",
"{אֶת|et|(marks a definite object; not translated)} {הַסֵּפֶר|hasefer|the book} {שֶׁמִּיכַל|shemichal|that Michal} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)}.",
"The book that Michal loves."
],
[
"{עַל|al|about; on} {מָה|ma|what} {הַסֵּפֶר|hasefer|the book}?",
"What is the book about?",
"{עַל|al|about; on} {אִישׁ|ish|a man} {שֶׁגָּר|shegar|that live, lives (a man)} {לְבַד|levad|alone, by myself} {בַּמִּדְבָּר|bamidbar|in the desert}.",
"About a man who lives alone in the desert."
],
[
"{מָה|ma|what} {דָּנָה|dana|Dana} {מְחַפֶּשֶׂת|mechapeset|look for, looks for (a woman)}?",
"What is Dana looking for?",
"{סֵפֶר|sefer|a book} {שֶׁהִיא|shehi|that she} {יְכוֹלָה|yechola|can, is able (a woman)} {לִקְרוֹא|likro|to read} {בְּעִבְרִית|be'ivrit|in Hebrew}.",
"A book that she can read in Hebrew."
],
[
"{מָה|ma|what} {הַסֵּפֶר|hasefer|the book} {שֶׁאַתָּה|she'ata|that you (to a man)} {קוֹרֵא|kore|read, reads (a man)} {עַכְשָׁיו|achshav|now}? // {מָה|ma|what} {הַסֵּפֶר|hasefer|the book} {שֶׁאַתְּ|she'at|that you (to a woman)} {קוֹרֵאת|koret|read, reads (a woman)} {עַכְשָׁיו|achshav|now}?",
"What's the book you're reading now?",
"{הַסֵּפֶר|hasefer|the book} {שֶׁאֲנִי|she'ani|that I} {קוֹרֵא|kore|read, reads (a man)} {עַכְשָׁיו|achshav|now} {הוּא|hu|he} … // {הַסֵּפֶר|hasefer|the book} {שֶׁאֲנִי|she'ani|that I} {קוֹרֵאת|koret|read, reads (a woman)} {עַכְשָׁיו|achshav|now} {הוּא|hu|he} …",
"The book I'm reading now is …"
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {רוֹצֶה|rotse|want, wants (a man)} {לֶאֱכוֹל|le'echol|to eat}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {רוֹצָה|rotsa|want, wants (a woman)} {לֶאֱכוֹל|le'echol|to eat}?",
"What do you want to eat?",
"{מַה|ma|what · מַה שֶּׁ = what, whatever} {שֶּׁיֵּשׁ|sheyesh|that there is · מַה שֶּׁיֵּשׁ = whatever there is}!",
"Whatever there is!"
],
[
"{מִי|mi|who} {יָכוֹל|yachol|can, is able (a man)} {לָבוֹא|lavo|to come} {לַמְּסִיבָּה|lamesiba|to the party}?",
"Who can come to the party?",
"{מִי|mi|who} {שֶׁרוֹצֶה|sherotse|that want, wants (a man)}!",
"Whoever wants!"
],
[
"{יֵשׁ|yesh|there is, there are} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {חָבֵר|chaver|a friend (a man)} {שֶׁמְּדַבֵּר|shemedaber|that speak, speaks (a man)} {עִבְרִית|ivrit|Hebrew}? // {יֵשׁ|yesh|there is, there are} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have} {חָבֵר|chaver|a friend (a man)} {שֶׁמְּדַבֵּר|shemedaber|that speak, speaks (a man)} {עִבְרִית|ivrit|Hebrew}?",
"Do you have a friend who speaks Hebrew?",
"{כֵּן|ken|yes}, {יֵשׁ|yesh|there is, there are} {לִי|li|to me · יֵשׁ לִי = I have} {חָבֵר|chaver|a friend (a man)} {שֶׁגָּר|shegar|that live, lives (a man)} {בְּיִשְׂרָאֵל|beyisra'el|in Israel}.",
"Yes, I have a friend who lives in Israel."
],
[
"{אַתָּה|ata|you (to a man)} {מֵבִין|mevin|understand, understands (a man)} {מַה|ma|what · מַה שֶּׁ = what, whatever} {שֶּׁאֲנִי|she'ani|that I} {אוֹמֵר|omer|say, says (a man)}? // {אַתְּ|at|you (to a woman)} {מְבִינָה|mevina|understand, understands (a woman)} {מַה|ma|what · מַה שֶּׁ = what, whatever} {שֶּׁאֲנִי|she'ani|that I} {אוֹמֵר|omer|say, says (a man)}?",
"Do you understand what I'm saying?",
"{כֵּן|ken|yes}, {אֲנִי|ani|I} {מֵבִין|mevin|understand, understands (a man)} {הַכֹּל|hakol|everything}! // {כֵּן|ken|yes}, {אֲנִי|ani|I} {מְבִינָה|mevina|understand, understands (a woman)} {הַכֹּל|hakol|everything}!",
"Yes, I understand everything!"
]
],
"s": [
[
"What's the book you're reading? (to a man)",
"{מָה|ma|what} {הַסֵּפֶר|hasefer|the book} {שֶׁאַתָּה|she'ata|that you (to a man)} {קוֹרֵא|kore|read, reads (a man)}?"
],
[
"Do you understand what I'm saying? (to a man)",
"{אַתָּה|ata|you (to a man)} {מֵבִין|mevin|understand, understands (a man)} {מַה|ma|what · מַה שֶּׁ = what, whatever} {שֶּׁאֲנִי|she'ani|that I} {אוֹמֵר|omer|say, says (a man)}?"
],
[
"Who's the man who lives here?",
"{מִי|mi|who} {הָאִישׁ|ha'ish|the man} {שֶׁגָּר|shegar|that live, lives (a man)} {פֹּה|po|here}?"
]
],
"x": [
[
"That's what I want.",
"{זֶה|ze|this, it} {מַה|ma|what · מַה שֶּׁ = what, whatever} {שֶּׁאֲנִי|she'ani|that I} {רוֹצֶה|rotse|want, wants (a man)}."
],
[
"Whoever wants can come.",
"{מִי|mi|who} {שֶׁרוֹצֶה|sherotse|that want, wants (a man)}, {יָכוֹל|yachol|can, is able (a man)} {לָבוֹא|lavo|to come}."
],
[
"I have a friend who lives in Haifa.",
"{יֵשׁ|yesh|there is, there are} {לִי|li|to me · יֵשׁ לִי = I have} {חָבֵר|chaver|a friend (a man)} {שֶׁגָּר|shegar|that live, lives (a man)} {בְּחֵיפָה|becheifa|in Haifa}."
],
[
"The woman who works with me is from Eilat.",
"{הָאִשָּׁה|ha'isha|the woman} {שֶׁעוֹבֶדֶת|she'ovedet|that work, works (a woman)} {אִתִּי|iti|with me} {מֵאֵילַת|me'eilat|from Eilat}."
],
[
"Whatever there is!",
"{מַה|ma|what · מַה שֶּׁ = what, whatever} {שֶּׁיֵּשׁ|sheyesh|that there is · מַה שֶּׁיֵּשׁ = whatever there is}!"
]
]
},
{
"n": 40.6,
"id": "sp40c",
"u": 6,
"t": "Because of, in order to",
"he": "בגלל, כדי",
"sub": "Give reasons and say what something is for.",
"tb": [],
"cj": [],
"w": [
[
"בִּגְלַל","biglal",
"because of · בִּגְלַל זֶה = that's why"
],
[
"כְּדֵי","kedei",
"in order to, to"
],
[
"פְּקָק","pkak",
"a traffic jam"
],
[
"דֶּרֶךְ","derech",
"a way, a road · בַּדֶּרֶךְ = on the way"
],
[
"רַכֶּבֶת","rakevet",
"a train"
],
[
"אֲנָשִׁים","anashim",
"people"
]
],
"p": [
"<span class=bkin dir=rtl>{כִּי|ki|because}</span> + a sentence: <span class=bkin dir=rtl>{אֲנִי|ani|I} {עָיֵף|ayef|tired (masculine)} {כִּי|ki|because} {אֲנִי|ani|I} {עוֹבֵד|oved|work, works (a man)} {הַרְבֵּה|harbe|a lot of, many}.</span> = I'm tired because I work a lot. <span class=bkin dir=rtl>{בִּגְלַל|biglal|because of · בִּגְלַל זֶה = that's why}</span> + a word: <span class=bkin dir=rtl>{אֲנִי|ani|I} {עָיֵף|ayef|tired (masculine)} {בִּגְלַל|biglal|because of · בִּגְלַל זֶה = that's why} {הָעֲבוֹדָה|ha'avoda|the work, a job}.</span> = I'm tired because of work.",
"<span class=bkin dir=rtl>{בִּגְלַל|biglal|because of · בִּגְלַל זֶה = that's why} {זֶה|ze|this, it}</span> = that's why, so: <span class=bkin dir=rtl>{אֲנִי|ani|I} {רָעֵב|ra'ev|hungry (masculine)}, {בִּגְלַל|biglal|because of · בִּגְלַל זֶה = that's why} {זֶה|ze|this, it} {אֲנִי|ani|I} {אוֹכֵל|ochel|eat, eats (a man)}.</span> = I'm hungry, that's why I'm eating.",
"<span class=bkin dir=rtl>{כְּדֵי|kedei|in order to, to}</span> + a to-form = in order to, to: <span class=bkin dir=rtl>{אֲנִי|ani|I} {לוֹמֵד|lomed|learn, study (a man)} {עִבְרִית|ivrit|Hebrew} {כְּדֵי|kedei|in order to, to} {לְדַבֵּר|ledaber|to speak, to talk} {עִם|im|with} {יִשְׂרְאֵלִים|yisre'elim|Israelis}.</span> = I'm learning Hebrew to talk with Israelis."
],
"d": [
[
"מיכל",
"{דָּוִד|david|David}, {לָמָּה|lama|why} {אַתָּה|ata|you (to a man)} {עוֹד|od|still; more · עוֹד לֹא = not yet} {לֹא|lo|no, not} {בָּעֲבוֹדָה|ba'avoda|at work}?",
"David, why aren't you at work yet?"
],
[
"דוד",
"{בִּגְלַל|biglal|because of · בִּגְלַל זֶה = that's why} {הַפְּקָק|hapkak|the traffic jam}. {אֲנִי|ani|I} {בָּאוֹטוֹבּוּס|ba'otobus|in the bus}, {וְיֵשׁ|veyesh|and there is, there are} {פְּקָק|pkak|a traffic jam} {גָּדוֹל|gadol|big (masculine)}.",
"Because of the traffic jam. I'm on the bus, and there's a big jam."
],
[
"מיכל",
"{אוּלַי|ulai|maybe} {כְּדַאי|kedai|it's worth it; you should} {לָקַחַת|lakachat|to take} {רַכֶּבֶת|rakevet|a train}?",
"Maybe you should take a train?"
],
[
"דוד",
"{אֲנִי|ani|I} {לוֹקֵחַ|loke'ach|take, takes (a man)} {אוֹטוֹבּוּס|otobus|a bus} {כְּדֵי|kedei|in order to, to} {לִקְרוֹא|likro|to read} {בַּדֶּרֶךְ|baderech|on the way}.",
"I take the bus so I can read on the way."
],
[
"מיכל",
"{אָז|az|then; so} {בִּגְלַל|biglal|because of · בִּגְלַל זֶה = that's why} {זֶה|ze|this, it} {אַתָּה|ata|you (to a man)} {תָּמִיד|tamid|always} {שָׂמֵחַ|same'ach|happy (masculine)}!",
"So that's why you're always happy!"
]
],
"q": [
[
"{לָמָּה|lama|why} {דָּוִד|david|David} {עוֹד|od|still; more · עוֹד לֹא = not yet} {לֹא|lo|no, not} {בָּעֲבוֹדָה|ba'avoda|at work}?",
"Why isn't David at work yet?",
"{בִּגְלַל|biglal|because of · בִּגְלַל זֶה = that's why} {הַפְּקָק|hapkak|the traffic jam}.",
"Because of the traffic jam."
],
[
"{לָמָּה|lama|why} {הוּא|hu|he} {לוֹקֵחַ|loke'ach|take, takes (a man)} {אוֹטוֹבּוּס|otobus|a bus}?",
"Why does he take the bus?",
"{כְּדֵי|kedei|in order to, to} {לִקְרוֹא|likro|to read} {בַּדֶּרֶךְ|baderech|on the way}.",
"To read on the way."
],
[
"{לָמָּה|lama|why} {אַתָּה|ata|you (to a man)} {לוֹמֵד|lomed|learn, study (a man)} {עִבְרִית|ivrit|Hebrew}? // {לָמָּה|lama|why} {אַתְּ|at|you (to a woman)} {לוֹמֶדֶת|lomedet|learn, study (a woman)} {עִבְרִית|ivrit|Hebrew}?",
"Why are you learning Hebrew?",
"{כְּדֵי|kedei|in order to, to} {לְדַבֵּר|ledaber|to speak, to talk} {עִם|im|with} {יִשְׂרְאֵלִים|yisre'elim|Israelis}.",
"To talk with Israelis."
],
[
"{לָמָּה|lama|why} {אַתָּה|ata|you (to a man)} {עָיֵף|ayef|tired (masculine)} {הַיּוֹם|hayom|today}? // {לָמָּה|lama|why} {אַתְּ|at|you (to a woman)} {עֲיֵפָה|ayefa|tired (feminine)} {הַיּוֹם|hayom|today}?",
"Why are you tired today?",
"{בִּגְלַל|biglal|because of · בִּגְלַל זֶה = that's why} {הָעֲבוֹדָה|ha'avoda|the work, a job}.",
"Because of work."
],
[
"{לָמָּה|lama|why} {אֲנָשִׁים|anashim|people} {בָּאִים|ba'im|come (men, or a group)} {לְיִשְׂרָאֵל|leyisra'el|to Israel}?",
"Why do people come to Israel?",
"{כְּדֵי|kedei|in order to, to} {לִרְאוֹת|lir'ot|to see} {אֶת|et|(marks a definite object; not translated)} {יְרוּשָׁלַיִם|yerushalayim|Jerusalem} {וְאֶת|ve'et|and (marks a definite object; not translated)} {הַיָּם|hayam|the sea}.",
"To see Jerusalem and the sea."
],
[
"{אַתָּה|ata|you (to a man)} {רָעֵב|ra'ev|hungry (masculine)}? // {אַתְּ|at|you (to a woman)} {רְעֵבָה|re'eva|hungry (feminine)}?",
"Are you hungry?",
"{כֵּן|ken|yes}, {בִּגְלַל|biglal|because of · בִּגְלַל זֶה = that's why} {זֶה|ze|this, it} {אֲנִי|ani|I} {אוֹכֵל|ochel|eat, eats (a man)} {עַכְשָׁיו|achshav|now}. // {כֵּן|ken|yes}, {בִּגְלַל|biglal|because of · בִּגְלַל זֶה = that's why} {זֶה|ze|this, it} {אֲנִי|ani|I} {אוֹכֶלֶת|ochelet|eat, eats (a woman)} {עַכְשָׁיו|achshav|now}.",
"Yes, that's why I'm eating now."
],
[
"{לָמָּה|lama|why} {אַתָּה|ata|you (to a man)} {הוֹלֵךְ|holech|go, goes (a man)} {לַסּוּפֶּר|lasuper|to the supermarket}? // {לָמָּה|lama|why} {אַתְּ|at|you (to a woman)} {הוֹלֶכֶת|holechet|go, goes (a woman)} {לַסּוּפֶּר|lasuper|to the supermarket}?",
"Why are you going to the supermarket?",
"{כְּדֵי|kedei|in order to, to} {לִקְנוֹת|liknot|to buy} {לֶחֶם|lechem|bread}.",
"To buy bread."
],
[
"{לָמָּה|lama|why} {אַתָּה|ata|you (to a man)} {לֹא|lo|no, not} {שׁוֹתֶה|shote|drink, drinks (a man)} {קָפֶה|kafe|coffee} {בָּעֶרֶב|ba'erev|in the evening}? // {לָמָּה|lama|why} {אַתְּ|at|you (to a woman)} {לֹא|lo|no, not} {שׁוֹתָה|shota|drink, drinks (a woman)} {קָפֶה|kafe|coffee} {בָּעֶרֶב|ba'erev|in the evening}?",
"Why don't you drink coffee in the evening?",
"{כִּי|ki|because} {אֲנִי|ani|I} {רוֹצֶה|rotse|want, wants (a man)} {לִישׁוֹן|lishon|to sleep}. // {כִּי|ki|because} {אֲנִי|ani|I} {רוֹצָה|rotsa|want, wants (a woman)} {לִישׁוֹן|lishon|to sleep}.",
"Because I want to sleep."
]
],
"s": [
[
"Why are you learning Hebrew? (to a man)",
"{לָמָּה|lama|why} {אַתָּה|ata|you (to a man)} {לוֹמֵד|lomed|learn, study (a man)} {עִבְרִית|ivrit|Hebrew}?"
],
[
"Why are you tired? (to a man)",
"{לָמָּה|lama|why} {אַתָּה|ata|you (to a man)} {עָיֵף|ayef|tired (masculine)}?"
],
[
"Is there a traffic jam?",
"{יֵשׁ|yesh|there is, there are} {פְּקָק|pkak|a traffic jam}?"
]
],
"x": [
[
"I'm tired because of work.",
"{אֲנִי|ani|I} {עָיֵף|ayef|tired (masculine)} {בִּגְלַל|biglal|because of · בִּגְלַל זֶה = that's why} {הָעֲבוֹדָה|ha'avoda|the work, a job}. // {אֲנִי|ani|I} {עֲיֵפָה|ayefa|tired (feminine)} {בִּגְלַל|biglal|because of · בִּגְלַל זֶה = that's why} {הָעֲבוֹדָה|ha'avoda|the work, a job}."
],
[
"I'm learning Hebrew to talk with Israelis.",
"{אֲנִי|ani|I} {לוֹמֵד|lomed|learn, study (a man)} {עִבְרִית|ivrit|Hebrew} {כְּדֵי|kedei|in order to, to} {לְדַבֵּר|ledaber|to speak, to talk} {עִם|im|with} {יִשְׂרְאֵלִים|yisre'elim|Israelis}. // {אֲנִי|ani|I} {לוֹמֶדֶת|lomedet|learn, study (a woman)} {עִבְרִית|ivrit|Hebrew} {כְּדֵי|kedei|in order to, to} {לְדַבֵּר|ledaber|to speak, to talk} {עִם|im|with} {יִשְׂרְאֵלִים|yisre'elim|Israelis}."
],
[
"I'm hungry, that's why I'm eating.",
"{אֲנִי|ani|I} {רָעֵב|ra'ev|hungry (masculine)}, {בִּגְלַל|biglal|because of · בִּגְלַל זֶה = that's why} {זֶה|ze|this, it} {אֲנִי|ani|I} {אוֹכֵל|ochel|eat, eats (a man)}. // {אֲנִי|ani|I} {רְעֵבָה|re'eva|hungry (feminine)}, {בִּגְלַל|biglal|because of · בִּגְלַל זֶה = that's why} {זֶה|ze|this, it} {אֲנִי|ani|I} {אוֹכֶלֶת|ochelet|eat, eats (a woman)}."
],
[
"I'm going to the supermarket to buy bread.",
"{אֲנִי|ani|I} {הוֹלֵךְ|holech|go, goes (a man)} {לַסּוּפֶּר|lasuper|to the supermarket} {כְּדֵי|kedei|in order to, to} {לִקְנוֹת|liknot|to buy} {לֶחֶם|lechem|bread}. // {אֲנִי|ani|I} {הוֹלֶכֶת|holechet|go, goes (a woman)} {לַסּוּפֶּר|lasuper|to the supermarket} {כְּדֵי|kedei|in order to, to} {לִקְנוֹת|liknot|to buy} {לֶחֶם|lechem|bread}."
]
]
},
{
"n": 41,
"id": "sp41",
"u": 6,
"t": "Unit 6 all together",
"he": "הכול ביחד",
"sub": "No new words. Plans with friends, and what everyone thinks.",
"tb": [],
"cj": [],
"w": [],
"p": [
"You now have all seven verb families in the present, and the small words with endings: <span class=bkin dir=rtl>{לִי|li|to me · יֵשׁ לִי = I have}</span>, <span class=bkin dir=rtl>{שֶׁלִּי|sheli|my, mine}</span>, <span class=bkin dir=rtl>{אִתִּי|iti|with me}</span>, <span class=bkin dir=rtl>{אֶצְלִי|etsli|at my place}</span>, <span class=bkin dir=rtl>{אוֹתִי|oti|me}</span>. This lesson mixes it all."
],
"d": [
[
"דנה",
"{יוֹסִי|yosi|Yossi}, {אַתָּה|ata|you (to a man)} {שׁוֹמֵעַ|shome'a|hear, hears (a man)} {אוֹתִי|oti|me}?",
"Yossi, can you hear me?"
],
[
"יוסי",
"{כֵּן|ken|yes}, {עַכְשָׁיו|achshav|now} {אֲנִי|ani|I} {שׁוֹמֵעַ|shome'a|hear, hears (a man)} {אוֹתָךְ|otach|you (to a woman)}. {מָה|ma|what} {נִשְׁמָע|nishma|heard · מָה נִשְׁמָע = what's up?}?",
"Yes, now I can hear you. What's up?"
],
[
"דנה",
"{אַתָּה|ata|you (to a man)} {יוֹדֵעַ|yode'a|know, knows (a man)} {שֶׁמִּיכַל|shemichal|that Michal} {עוֹשָׂה|osa|do, does (a woman)} {מְסִיבָּה|mesiba|a party} {אֶצְלָהּ|etsla|at her place} {בְּשִׁישִׁי|beshishi|on Friday}?",
"Do you know that Michal is having a party at her place on Friday?"
],
[
"יוסי",
"{כֵּן|ken|yes}! {הִיא|hi|she} {מַזְמִינָה|mazmina|order, invite, orders (a woman)} {אוֹתָנוּ|otanu|us}. {אַתְּ|at|you (to a woman)} {בָּאָה|ba'a|come, comes (a woman)}?",
"Yes! She's inviting us. Are you coming?"
],
[
"דנה",
"{אֲנִי|ani|I} {לֹא|lo|no, not} {יוֹדַעַת|yoda'at|know, knows (a woman)}. {אֲנִי|ani|I} {עֲיֵפָה|ayefa|tired (feminine)}, {וְאוּלַי|ve'ulai|and maybe} {אֲנִי|ani|I} {נִשְׁאֶרֶת|nish'eret|stay, stays (a woman)} {בַּבַּיִת|babayit|at home}.",
"I don't know. I'm tired, and maybe I'm staying home."
],
[
"יוסי",
"{נִרְאֶה|nir'e|seems · נִרְאֶה לִי שֶׁ… = I think that…} {לִי|li|to me · יֵשׁ לִי = I have} {שֶׁזֶּה|sheze|that this, it} {לֹא|lo|no, not} {רַעְיוֹן|ra'ayon|an idea} {טוֹב|tov|good, well}! {אֲנִי|ani|I} {בָּא|ba|come, comes (a man)} {אִתָּךְ|itach|with you (to a woman)}.",
"I don't think that's a good idea! I'll come with you."
],
[
"דנה",
"{טוֹב|tov|good, well}, {אָז|az|then; so} {אֲנַחְנוּ|anachnu|we} {נִפְגָּשִׁים|nifgashim|meet (men, or a group)} {בְּשֶׁבַע|besheva|at seven}, {לְיַד|leyad|near, next to} {הַתַּחֲנָה|hatachana|the station, a stop}.",
"OK, so we meet at seven, next to the station."
]
],
"q": [
[
"{מִי|mi|who} {עוֹשָׂה|osa|do, does (a woman)} {מְסִיבָּה|mesiba|a party}?",
"Who is having a party?",
"{מִיכַל|michal|Michal} {עוֹשָׂה|osa|do, does (a woman)} {מְסִיבָּה|mesiba|a party} {אֶצְלָהּ|etsla|at her place}.",
"Michal is having a party at her place."
],
[
"{מָתַי|matai|when} {הַמְּסִיבָּה|hamesiba|the party}?",
"When is the party?",
"{בְּשִׁישִׁי|beshishi|on Friday}.",
"On Friday."
],
[
"{לָמָּה|lama|why} {דָּנָה|dana|Dana} {לֹא|lo|no, not} {יוֹדַעַת|yoda'at|know, knows (a woman)} ?",
"Why doesn't Dana know?",
"{כִּי|ki|because} {הִיא|hi|she} {עֲיֵפָה|ayefa|tired (feminine)}.",
"Because she's tired."
],
[
"{מָה|ma|what} {יוֹסִי|yosi|Yossi} {חוֹשֵׁב|choshev|think, thinks (a man)}?",
"What does Yossi think?",
"{הוּא|hu|he} {חוֹשֵׁב|choshev|think, thinks (a man)} {שֶׁזֶּה|sheze|that this, it} {לֹא|lo|no, not} {רַעְיוֹן|ra'ayon|an idea} {טוֹב|tov|good, well} {לְהִישָּׁאֵר|lehisha'er|to stay} {בַּבַּיִת|babayit|at home}.",
"He thinks it's not a good idea to stay home."
],
[
"{אֵיפֹה|eifo|where} {הֵם|hem|they (men, or a group)} {נִפְגָּשִׁים|nifgashim|meet (men, or a group)}?",
"Where are they meeting?",
"{לְיַד|leyad|near, next to} {הַתַּחֲנָה|hatachana|the station, a stop}, {בְּשֶׁבַע|besheva|at seven}.",
"Next to the station, at seven."
],
[
"{עִם|im|with} {מִי|mi|who} {אַתָּה|ata|you (to a man)} {גָּר|gar|live, lives (a man)}? // {עִם|im|with} {מִי|mi|who} {אַתְּ|at|you (to a woman)} {גָּרָה|gara|live, lives (a woman)}?",
"Who do you live with?",
"{אֲנִי|ani|I} {גָּר|gar|live, lives (a man)} {עִם|im|with} {חָבֵר|chaver|a friend (a man)}. // {אֲנִי|ani|I} {גָּרָה|gara|live, lives (a woman)} {עִם|im|with} {חֲבֵרָה|chavera|a friend (a woman)}.",
"I live with a friend."
],
[
"{אַתָּה|ata|you (to a man)} {מַכִּיר|makir|know, knows (a man)} {אֶת|et|(marks a definite object; not translated)} {הַמִּשְׁפָּחָה|hamishpacha|the family} {שֶׁלְּךָ|shelcha|your, yours (to a man)}?",
"Do you know your family? (a joke)",
"{כֵּן|ken|yes}, {אֲנִי|ani|I} {מַכִּיר|makir|know, knows (a man)} {אוֹתָם|otam|them (men, or a group)} {טוֹב|tov|good, well} {מְאוֹד|me'od|very}!",
"Yes, I know them very well!"
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {חוֹשֵׁב|choshev|think, thinks (a man)} {עַל|al|about; on} {עִבְרִית|ivrit|Hebrew}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {חוֹשֶׁבֶת|choshevet|think, thinks (a woman)} {עַל|al|about; on} {עִבְרִית|ivrit|Hebrew}?",
"What do you think about Hebrew?",
"{נִרְאֶה|nir'e|seems · נִרְאֶה לִי שֶׁ… = I think that…} {לִי|li|to me · יֵשׁ לִי = I have} {שֶׁהִיא|shehi|that she} {יָפָה|yafa|beautiful, nice (feminine)}, {אֲבָל|aval|but} {קָשָׁה|kasha|hard, difficult (feminine)}.",
"I think it's beautiful, but hard."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {נוֹתֵן|noten|give, gives (a man)} {לַמִּשְׁפָּחָה|lamishpacha|to the family} {לְיוֹם|leyom|to day} {הוּלֶדֶת|huledet|birth · יוֹם הוּלֶדֶת = a birthday}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {נוֹתֶנֶת|notenet|give, gives (a woman)} {לַמִּשְׁפָּחָה|lamishpacha|to the family} {לְיוֹם|leyom|to day} {הוּלֶדֶת|huledet|birth · יוֹם הוּלֶדֶת = a birthday}?",
"What do you give your family for a birthday?",
"{מַתָּנָה|matana|a gift, a present} {קְטַנָּה|ktana|small (feminine)}.",
"A small gift."
],
[
"{אַתָּה|ata|you (to a man)} {לוֹקֵחַ|loke'ach|take, takes (a man)} {מוֹנִית|monit|a taxi} {אוֹ|o|or} {רַכֶּבֶת|rakevet|a train}? // {אַתְּ|at|you (to a woman)} {לוֹקַחַת|lokachat|take, takes (a woman)} {מוֹנִית|monit|a taxi} {אוֹ|o|or} {רַכֶּבֶת|rakevet|a train}?",
"Do you take a taxi or a train?",
"{אֲנִי|ani|I} {לוֹקֵחַ|loke'ach|take, takes (a man)} {רַכֶּבֶת|rakevet|a train}, {כִּי|ki|because} {הִיא|hi|she} {יוֹתֵר|yoter|more} {זוֹלָה|zola|cheap (feminine)}. // {אֲנִי|ani|I} {לוֹקַחַת|lokachat|take, takes (a woman)} {רַכֶּבֶת|rakevet|a train}, {כִּי|ki|because} {הִיא|hi|she} {יוֹתֵר|yoter|more} {זוֹלָה|zola|cheap (feminine)}.",
"I take a train, because it's cheaper."
],
[
"{אַתָּה|ata|you (to a man)} {צָרִיךְ|tsarich|need, must (a man)} {מַשֶּׁהוּ|mashehu|something}? // {אַתְּ|at|you (to a woman)} {צְרִיכָה|tsricha|need, must (a woman)} {מַשֶּׁהוּ|mashehu|something}?",
"Do you need anything?",
"{לֹא|lo|no, not}, {תּוֹדָה|toda|thank you, thanks}, {שׁוּם|shum|no, not any · שׁוּם דָּבָר = nothing} {דָּבָר|davar|a thing · שׁוּם דָּבָר = nothing}.",
"No, thanks, nothing."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, does (a man)} {בַּדֶּרֶךְ|baderech|on the way} {לָעֲבוֹדָה|la'avoda|to work}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {עוֹשָׂה|osa|do, does (a woman)} {בַּדֶּרֶךְ|baderech|on the way} {לָעֲבוֹדָה|la'avoda|to work}?",
"What do you do on the way to work?",
"{אֲנִי|ani|I} {קוֹרֵא|kore|read, reads (a man)} {סֵפֶר|sefer|a book}. // {אֲנִי|ani|I} {קוֹרֵאת|koret|read, reads (a woman)} {סֵפֶר|sefer|a book}.",
"I read a book."
],
[
"{לָמָּה|lama|why} {אַתָּה|ata|you (to a man)} {לוֹמֵד|lomed|learn, study (a man)} {עִבְרִית|ivrit|Hebrew}? // {לָמָּה|lama|why} {אַתְּ|at|you (to a woman)} {לוֹמֶדֶת|lomedet|learn, study (a woman)} {עִבְרִית|ivrit|Hebrew}?",
"Why are you learning Hebrew?",
"{כְּדֵי|kedei|in order to, to} {לְדַבֵּר|ledaber|to speak, to talk} {עִם|im|with} {אֲנָשִׁים|anashim|people} {בְּיִשְׂרָאֵל|beyisra'el|in Israel}.",
"To talk with people in Israel."
],
[
"{אַתָּה|ata|you (to a man)} {מֵבִין|mevin|understand, understands (a man)} {אֶת|et|(marks a definite object; not translated)} {הַשִּׁיעוּר|hashi'ur|the lesson}? // {אַתְּ|at|you (to a woman)} {מְבִינָה|mevina|understand, understands (a woman)} {אֶת|et|(marks a definite object; not translated)} {הַשִּׁיעוּר|hashi'ur|the lesson}?",
"Do you understand the lesson?",
"{כֵּן|ken|yes}, {הַשִּׁיעוּר|hashi'ur|the lesson} {קַל|kal|easy (masculine)}!",
"Yes, the lesson is easy!"
]
],
"s": [
[
"Can you hear me?",
"{אַתָּה|ata|you (to a man)} {שׁוֹמֵעַ|shome'a|hear, hears (a man)} {אוֹתִי|oti|me}?"
],
[
"Are you coming with us?",
"{אַתָּה|ata|you (to a man)} {בָּא|ba|come, comes (a man)} {אִתָּנוּ|itanu|with us}?"
],
[
"What do you think?",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {חוֹשֵׁב|choshev|think, thinks (a man)}?"
],
[
"Do you know Michal?",
"{אַתָּה|ata|you (to a man)} {מַכִּיר|makir|know, knows (a man)} {אֶת|et|(marks a definite object; not translated)} {מִיכַל|michal|Michal}?"
]
],
"x": [
[
"I think it's a good idea.",
"{נִרְאֶה|nir'e|seems · נִרְאֶה לִי שֶׁ… = I think that…} {לִי|li|to me · יֵשׁ לִי = I have} {שֶׁזֶּה|sheze|that this, it} {רַעְיוֹן|ra'ayon|an idea} {טוֹב|tov|good, well}."
],
[
"Maybe I'm staying home.",
"{אוּלַי|ulai|maybe} {אֲנִי|ani|I} {נִשְׁאָר|nish'ar|stay, stays (a man)} {בַּבַּיִת|babayit|at home}. // {אוּלַי|ulai|maybe} {אֲנִי|ani|I} {נִשְׁאֶרֶת|nish'eret|stay, stays (a woman)} {בַּבַּיִת|babayit|at home}."
],
[
"She's inviting us to her place.",
"{הִיא|hi|she} {מַזְמִינָה|mazmina|order, invite, orders (a woman)} {אוֹתָנוּ|otanu|us} {אֶצְלָהּ|etsla|at her place}."
],
[
"We're meeting next to the cinema.",
"{אֲנַחְנוּ|anachnu|we} {נִפְגָּשִׁים|nifgashim|meet (men, or a group)} {לְיַד|leyad|near, next to} {הַקּוֹלְנוֹעַ|hakolno'a|the cinema}."
],
[
"I know him well.",
"{אֲנִי|ani|I} {מַכִּיר|makir|know, knows (a man)} {אוֹתוֹ|oto|him, it} {טוֹב|tov|good, well}. // {אֲנִי|ani|I} {מַכִּירָה|makira|know, knows (a woman)} {אוֹתוֹ|oto|him, it} {טוֹב|tov|good, well}."
],
[
"No one is home.",
"{אַף|af|no (one) · אַף אֶחָד = nobody} {אֶחָד|echad|one (masculine)} {לֹא|lo|no, not} {בַּבַּיִת|babayit|at home}."
],
[
"That's what I want.",
"{זֶה|ze|this, it} {מַה|ma|what · מַה שֶּׁ = what, whatever} {שֶּׁאֲנִי|she'ani|that I} {רוֹצֶה|rotse|want, wants (a man)}."
],
[
"I'm tired because of the traffic jam.",
"{אֲנִי|ani|I} {עָיֵף|ayef|tired (masculine)} {בִּגְלַל|biglal|because of · בִּגְלַל זֶה = that's why} {הַפְּקָק|hapkak|the traffic jam}. // {אֲנִי|ani|I} {עֲיֵפָה|ayefa|tired (feminine)} {בִּגְלַל|biglal|because of · בִּגְלַל זֶה = that's why} {הַפְּקָק|hapkak|the traffic jam}."
]
]
},
{
"n": 42,
"id": "sp42",
"u": 7,
"t": "I was, it was",
"he": "הייתי, היה",
"sub": "The past of “to be”: where you were, how it was, what you had.",
"tb": [
{
"inf": "{לִהְיוֹת|lihyot|to be}",
"root": "past",
"f": [
"{הָיִיתִי|hayiti|I was}",
"{הָיִיתָ|hayita|you were (to a man)}",
"{הָיִית|hayit|you were (to a woman)}",
"{הָיָה|haya|was, it was}",
"{הָיְתָה|hayta|she was}",
"{הָיִינוּ|hayinu|we were}",
"{הֱיִיתֶם|heyitem|you were (to men, or a group)}",
"{הֱיִיתֶן|heyiten|you were (to women)}",
"{הָיוּ|hayu|they were}",
"{הָיוּ|hayu|they were}"
],
"k": "x"
}
],
"cj": [
[
"{לִהְיוֹת|lihyot|to be} · {אֲנִי|ani|I}",
"{הָיִיתִי|hayiti|I was}"
],
[
"{לִהְיוֹת|lihyot|to be} · {הִיא|hi|she}",
"{הָיְתָה|hayta|she was}"
],
[
"{לִהְיוֹת|lihyot|to be} · {אֲנַחְנוּ|anachnu|we}",
"{הָיִינוּ|hayinu|we were}"
],
[
"{לִהְיוֹת|lihyot|to be} · {הֵם|hem|they (men, or a group)}",
"{הָיוּ|hayu|they were}"
],
[
"{לִהְיוֹת|lihyot|to be} · {אַתָּה|ata|you (to a man)}",
"{הָיִיתָ|hayita|you were (to a man)}"
],
[
"{לִהְיוֹת|lihyot|to be} · {אַתֶּם|atem|you (to men, or a group)}",
"{הֱיִיתֶם|heyitem|you were (to men, or a group)}"
]
],
"w": [
[
"לִהְיוֹת","lihyot",
"to be"
],
[
"שָׁנָה","shana",
"a year"
],
[
"חוּפְשָׁה","chufsha",
"a vacation, a holiday"
],
[
"כֵּיף","kef",
"fun"
],
[
"מָלוֹן","malon",
"a hotel"
]
],
"p": [
"<span class=bkin dir=rtl>{לִהְיוֹת|lihyot|to be}</span> (to be) has no present, but it has a past. You know <span class=bkin dir=rtl>{הָיִיתִי|hayiti|I was}</span>, <span class=bkin dir=rtl>{הָיָה|haya|was, it was}</span>. Here are all the forms.",
"<span class=bkin dir=rtl>{הָיָה|haya|was, it was} {לִי|li|to me · יֵשׁ לִי = I have}</span> = I had (there was to me). For a feminine thing: <span class=bkin dir=rtl>{הָיְתָה|hayta|she was} {לִי|li|to me · יֵשׁ לִי = I have} {חוּפְשָׁה|chufsha|a vacation, a holiday} {טוֹבָה|tova|good (feminine)}.</span> = I had a good vacation.",
"<span class=bkin dir=rtl>{לִפְנֵי|lifnei|before; ago}</span> + a time = ago: <span class=bkin dir=rtl>{לִפְנֵי|lifnei|before; ago} {שָׁנָה|shana|a year}</span> = a year ago."
],
"d": [
[
"מיכל",
"{דָּוִד|david|David}, {אֵיפֹה|eifo|where} {הֱיִיתֶם|heyitem|you were (to men, or a group)} {בַּחוּפְשָׁה|bachufsha|on vacation}?",
"David, where were you (all) on vacation?"
],
[
"דוד",
"{הָיִינוּ|hayinu|we were} {בְּאֵילַת|be'eilat|in Eilat}!",
"We were in Eilat!"
],
[
"מיכל",
"{וְאֵיךְ|ve'eich|and how} {הָיָה|haya|was, it was}?",
"And how was it?"
],
[
"דוד",
"{הָיָה|haya|was, it was} {כֵּיף|kef|fun}! {הַיְּלָדִים|hayeladim|the children} {הָיוּ|hayu|they were} {בַּיָּם|bayam|in the sea} {כָּל|kol|every · כָּל יוֹם = every day} {יוֹם|yom|day}.",
"It was fun! The children were in the sea every day."
],
[
"מיכל",
"{וְהָיָה|vehaya|and was, it was} {חַם|cham|hot, warm}?",
"And was it hot?"
],
[
"דוד",
"{חַם|cham|hot, warm} {מְאוֹד|me'od|very}! {אֲבָל|aval|but} {הָיָה|haya|was, it was} {לָנוּ|lanu|to us · יֵשׁ לָנוּ = we have} {מָלוֹן|malon|a hotel} {טוֹב|tov|good, well}.",
"Very hot! But we had a good hotel."
],
[
"מיכל",
"{הָיָה|haya|was, it was} {לָכֶם|lachem|to you (to men, or a group) · יֵשׁ לָכֶם = you have} {גַּם|gam|also, too} {זְמַן|zman|time} {לָנוּחַ|lanu'ach|to rest}?",
"Did you also have time to rest?"
],
[
"דוד",
"{כֵּן|ken|yes}, {הַרְבֵּה|harbe|a lot of, many}!",
"Yes, lots!"
],
[
"מיכל",
"{אֲנִי|ani|I} {הָיִיתִי|hayiti|I was} {בְּאֵילַת|be'eilat|in Eilat} {לִפְנֵי|lifnei|before; ago} {שָׁנָה|shana|a year}. {הָיְתָה|hayta|she was} {לִי|li|to me · יֵשׁ לִי = I have} {חוּפְשָׁה|chufsha|a vacation, a holiday} {מְצוּיֶּנֶת|metsuyenet|excellent (feminine)}!",
"I was in Eilat a year ago. I had an excellent vacation!"
]
],
"q": [
[
"{אֵיפֹה|eifo|where} {דָּוִד|david|David} {הָיָה|haya|was, it was} {בַּחוּפְשָׁה|bachufsha|on vacation}?",
"Where was David on vacation?",
"{הוּא|hu|he} {הָיָה|haya|was, it was} {בְּאֵילַת|be'eilat|in Eilat}.",
"He was in Eilat."
],
[
"{אֵיךְ|eich|how} {הָיָה|haya|was, it was}?",
"How was it?",
"{הָיָה|haya|was, it was} {כֵּיף|kef|fun}!",
"It was fun!"
],
[
"{אֵיפֹה|eifo|where} {הַיְּלָדִים|hayeladim|the children} {הָיוּ|hayu|they were} {כָּל|kol|every · כָּל יוֹם = every day} {יוֹם|yom|day}?",
"Where were the children every day?",
"{הֵם|hem|they (men, or a group)} {הָיוּ|hayu|they were} {בַּיָּם|bayam|in the sea}.",
"They were in the sea."
],
[
"{מָה|ma|what} {הָיָה|haya|was, it was} {לָהֶם|lahem|to them (men, or a group) · יֵשׁ לָהֶם = they have}?",
"What did they have?",
"{הָיָה|haya|was, it was} {לָהֶם|lahem|to them (men, or a group) · יֵשׁ לָהֶם = they have} {מָלוֹן|malon|a hotel} {טוֹב|tov|good, well}.",
"They had a good hotel."
],
[
"{הָיָה|haya|was, it was} {קַר|kar|cold} {בְּאֵילַת|be'eilat|in Eilat}?",
"Was it cold in Eilat?",
"{לֹא|lo|no, not}, {הָיָה|haya|was, it was} {חַם|cham|hot, warm} {מְאוֹד|me'od|very}.",
"No, it was very hot."
],
[
"{מָתַי|matai|when} {מִיכַל|michal|Michal} {הָיְתָה|hayta|she was} {בְּאֵילַת|be'eilat|in Eilat}?",
"When was Michal in Eilat?",
"{לִפְנֵי|lifnei|before; ago} {שָׁנָה|shana|a year}.",
"A year ago."
],
[
"{אֵיפֹה|eifo|where} {הָיִיתָ|hayita|you were (to a man)} {לִפְנֵי|lifnei|before; ago} {שָׁנָה|shana|a year}? // {אֵיפֹה|eifo|where} {הָיִית|hayit|you were (to a woman)} {לִפְנֵי|lifnei|before; ago} {שָׁנָה|shana|a year}?",
"Where were you a year ago?",
"{לִפְנֵי|lifnei|before; ago} {שָׁנָה|shana|a year} {הָיִיתִי|hayiti|I was} {בְּ|be|in}…",
"A year ago I was in…"
],
[
"{הָיָה|haya|was, it was} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {זְמַן|zman|time} {אֶתְמוֹל|etmol|yesterday}? // {הָיָה|haya|was, it was} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have} {זְמַן|zman|time} {אֶתְמוֹל|etmol|yesterday}?",
"Did you have time yesterday?",
"{לֹא|lo|no, not}, {לֹא|lo|no, not} {הָיָה|haya|was, it was} {לִי|li|to me · יֵשׁ לִי = I have} {זְמַן|zman|time}.",
"No, I didn't have time."
],
[
"{אֵיפֹה|eifo|where} {הֱיִיתֶם|heyitem|you were (to men, or a group)} {בְּשַׁבָּת|beshabat|on Saturday}?",
"Where were you (all) on Saturday?",
"{הָיִינוּ|hayinu|we were} {בַּבַּיִת|babayit|at home}.",
"We were at home."
]
],
"s": [
[
"Where were you on vacation?",
"{אֵיפֹה|eifo|where} {הָיִיתָ|hayita|you were (to a man)} {בַּחוּפְשָׁה|bachufsha|on vacation}?"
],
[
"How was it?",
"{אֵיךְ|eich|how} {הָיָה|haya|was, it was}?"
],
[
"Did you have time?",
"{הָיָה|haya|was, it was} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {זְמַן|zman|time}?"
]
],
"x": [
[
"We were in Eilat a year ago.",
"{הָיִינוּ|hayinu|we were} {בְּאֵילַת|be'eilat|in Eilat} {לִפְנֵי|lifnei|before; ago} {שָׁנָה|shana|a year}."
],
[
"It was fun!",
"{הָיָה|haya|was, it was} {כֵּיף|kef|fun}!"
],
[
"I had an excellent vacation.",
"{הָיְתָה|hayta|she was} {לִי|li|to me · יֵשׁ לִי = I have} {חוּפְשָׁה|chufsha|a vacation, a holiday} {מְצוּיֶּנֶת|metsuyenet|excellent (feminine)}."
],
[
"I didn't have time.",
"{לֹא|lo|no, not} {הָיָה|haya|was, it was} {לִי|li|to me · יֵשׁ לִי = I have} {זְמַן|zman|time}."
],
[
"They were at home.",
"{הֵם|hem|they (men, or a group)} {הָיוּ|hayu|they were} {בַּבַּיִת|babayit|at home}."
]
]
},
{
"n": 42.5,
"id": "sp42b",
"u": 7,
"t": "I had, I didn't have",
"he": "היה לי, לא היה לי",
"sub": "Say what you had, and what you didn't have.",
"tb": [
{
"inf": "{הָיָה|haya|was, it was} {לְ|le|to}",
"root": "had",
"f": [
"{הָיָה|haya|was, it was} {לִי|li|to me · יֵשׁ לִי = I have}",
"{הָיָה|haya|was, it was} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have}",
"{הָיָה|haya|was, it was} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have}",
"{הָיָה|haya|was, it was} {לוֹ|lo|to him · יֵשׁ לוֹ = he has}",
"{הָיָה|haya|was, it was} {לָהּ|la|to her · יֵשׁ לָהּ = she has}",
"{הָיָה|haya|was, it was} {לָנוּ|lanu|to us · יֵשׁ לָנוּ = we have}",
"{הָיָה|haya|was, it was} {לָכֶם|lachem|to you (to men, or a group) · יֵשׁ לָכֶם = you have}",
"{הָיָה|haya|was, it was} {לָכֶן|lachen|to you (to women)}",
"{הָיָה|haya|was, it was} {לָהֶם|lahem|to them (men, or a group) · יֵשׁ לָהֶם = they have}",
"{הָיָה|haya|was, it was} {לָהֶן|lahen|to them (women)}"
],
"k": "x"
}
],
"cj": [],
"w": [
[
"כֶּלֶב","kelev",
"a dog"
],
[
"חָתוּל","chatul",
"a cat"
],
[
"מַזָּל","mazal",
"luck · מַזָּל טוֹב = congratulations"
]
],
"p": [
"In the past, <span class=bkin dir=rtl>{יֵשׁ|yesh|there is, there are} {לִי|li|to me · יֵשׁ לִי = I have}</span> becomes <span class=bkin dir=rtl>{הָיָה|haya|was, it was} {לִי|li|to me · יֵשׁ לִי = I have}</span>: <span class=bkin dir=rtl>{הָיָה|haya|was, it was} {לִי|li|to me · יֵשׁ לִי = I have} {זְמַן|zman|time}.</span> = I had time. <span class=bkin dir=rtl>{אֵין|ein|there isn't, there aren't} {לִי|li|to me · יֵשׁ לִי = I have}</span> becomes <span class=bkin dir=rtl>{לֹא|lo|no, not} {הָיָה|haya|was, it was} {לִי|li|to me · יֵשׁ לִי = I have}</span>: <span class=bkin dir=rtl>{לֹא|lo|no, not} {הָיָה|haya|was, it was} {לִי|li|to me · יֵשׁ לִי = I have} {זְמַן|zman|time}.</span> = I didn't have time.",
"The verb matches the thing you had: <span class=bkin dir=rtl>{הָיָה|haya|was, it was} {לִי|li|to me · יֵשׁ לִי = I have} {כֶּלֶב|kelev|a dog}</span> (masculine). <span class=bkin dir=rtl>{הָיְתָה|hayta|she was} {לִי|li|to me · יֵשׁ לִי = I have} {בְּעָיָה|be'aya|a problem}</span> (feminine). <span class=bkin dir=rtl>{הָיוּ|hayu|they were} {לִי|li|to me · יֵשׁ לִי = I have} {חֲבֵרִים|chaverim|friends}</span> (plural).",
"The ending on <span class=bkin dir=rtl>{לְ|le|to}</span> tells who had it: <span class=bkin dir=rtl>{הָיָה|haya|was, it was} {לָנוּ|lanu|to us · יֵשׁ לָנוּ = we have}</span> = we had. <span class=bkin dir=rtl>{הָיָה|haya|was, it was} {לָהּ|la|to her · יֵשׁ לָהּ = she has}</span> = she had."
],
"d": [
[
"דנה",
"{אֵיךְ|eich|how} {הָיָה|haya|was, it was} {בַּחוּפְשָׁה|bachufsha|on vacation}?",
"How was the vacation?"
],
[
"יוסי",
"{הָיְתָה|hayta|she was} {לָנוּ|lanu|to us · יֵשׁ לָנוּ = we have} {בְּעָיָה|be'aya|a problem}. {לֹא|lo|no, not} {הָיָה|haya|was, it was} {לָנוּ|lanu|to us · יֵשׁ לָנוּ = we have} {מָקוֹם|makom|a place} {לִישׁוֹן|lishon|to sleep}!",
"We had a problem. We didn't have a place to sleep!"
],
[
"דנה",
"{מָה|ma|what}? {בֶּאֱמֶת|be'emet|really}?",
"What? Really?"
],
[
"יוסי",
"{הָיוּ|hayu|they were} {לָנוּ|lanu|to us · יֵשׁ לָנוּ = we have} {חֲבֵרִים|chaverim|friends} {בְּאֵילַת|be'eilat|in Eilat}, {וְהָיָה|vehaya|and was, it was} {לָהֶם|lahem|to them (men, or a group) · יֵשׁ לָהֶם = they have} {חֶדֶר|cheder|a room}.",
"We had friends in Eilat, and they had a room."
],
[
"דנה",
"{הָיָה|haya|was, it was} {לָכֶם|lachem|to you (to men, or a group) · יֵשׁ לָכֶם = you have} {מַזָּל|mazal|luck · מַזָּל טוֹב = congratulations}!",
"You were lucky!"
]
],
"q": [
[
"{מָה|ma|what} {הָיְתָה|hayta|she was} {הַבְּעָיָה|habe'aya|the problem} {בַּחוּפְשָׁה|bachufsha|on vacation}?",
"What was the problem on the vacation?",
"{לֹא|lo|no, not} {הָיָה|haya|was, it was} {לָהֶם|lahem|to them (men, or a group) · יֵשׁ לָהֶם = they have} {מָקוֹם|makom|a place} {לִישׁוֹן|lishon|to sleep}.",
"They didn't have a place to sleep."
],
[
"{מָה|ma|what} {הָיָה|haya|was, it was} {לַחֲבֵרִים|lachaverim|to the friends} {בְּאֵילַת|be'eilat|in Eilat}?",
"What did the friends in Eilat have?",
"{הָיָה|haya|was, it was} {לָהֶם|lahem|to them (men, or a group) · יֵשׁ לָהֶם = they have} {חֶדֶר|cheder|a room}.",
"They had a room."
],
[
"{הָיָה|haya|was, it was} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {זְמַן|zman|time} {אֶתְמוֹל|etmol|yesterday}? // {הָיָה|haya|was, it was} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have} {זְמַן|zman|time} {אֶתְמוֹל|etmol|yesterday}?",
"Did you have time yesterday?",
"{כֵּן|ken|yes}, {הָיָה|haya|was, it was} {לִי|li|to me · יֵשׁ לִי = I have} {זְמַן|zman|time} {בָּעֶרֶב|ba'erev|in the evening}.",
"Yes, I had time in the evening."
],
[
"{הָיָה|haya|was, it was} {לָכֶם|lachem|to you (to men, or a group) · יֵשׁ לָכֶם = you have} {כֶּלֶב|kelev|a dog} {בַּבַּיִת|babayit|at home}?",
"Did you (all) have a dog at home?",
"{לֹא|lo|no, not}, {הָיָה|haya|was, it was} {לָנוּ|lanu|to us · יֵשׁ לָנוּ = we have} {חָתוּל|chatul|a cat}.",
"No, we had a cat."
],
[
"{הָיְתָה|hayta|she was} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {בְּעָיָה|be'aya|a problem} {הַיּוֹם|hayom|today}? // {הָיְתָה|hayta|she was} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have} {בְּעָיָה|be'aya|a problem} {הַיּוֹם|hayom|today}?",
"Did you have a problem today?",
"{לֹא|lo|no, not}, {לֹא|lo|no, not} {הָיְתָה|hayta|she was} {לִי|li|to me · יֵשׁ לִי = I have} {שׁוּם|shum|no, not any · שׁוּם דָּבָר = nothing} {בְּעָיָה|be'aya|a problem}.",
"No, I didn't have any problem."
],
[
"{הָיוּ|hayu|they were} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {הַרְבֵּה|harbe|a lot of, many} {חֲבֵרִים|chaverim|friends} {בְּבֵית|bebeit|in house of} {הַסֵּפֶר|hasefer|the book · בֵּית הַסֵּפֶר = the school}? // {הָיוּ|hayu|they were} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have} {הַרְבֵּה|harbe|a lot of, many} {חֲבֵרִים|chaverim|friends} {בְּבֵית|bebeit|in house of} {הַסֵּפֶר|hasefer|the book · בֵּית הַסֵּפֶר = the school}?",
"Did you have a lot of friends at school?",
"{כֵּן|ken|yes}, {הָיוּ|hayu|they were} {לִי|li|to me · יֵשׁ לִי = I have} {הַרְבֵּה|harbe|a lot of, many} {חֲבֵרִים|chaverim|friends}.",
"Yes, I had a lot of friends."
],
[
"{הָיָה|haya|was, it was} {לָכֶם|lachem|to you (to men, or a group) · יֵשׁ לָכֶם = you have} {יוֹם|yom|day} {טוֹב|tov|good, well}?",
"Did you (all) have a good day?",
"{כֵּן|ken|yes}, {הָיָה|haya|was, it was} {לָנוּ|lanu|to us · יֵשׁ לָנוּ = we have} {יוֹם|yom|day} {מְצוּיָּן|metsuyan|excellent, great}.",
"Yes, we had a great day."
],
[
"{הָיָה|haya|was, it was} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {שִׁיעוּר|shi'ur|a lesson} {אֶתְמוֹל|etmol|yesterday}? // {הָיָה|haya|was, it was} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have} {שִׁיעוּר|shi'ur|a lesson} {אֶתְמוֹל|etmol|yesterday}?",
"Did you have a lesson yesterday?",
"{כֵּן|ken|yes}, {הָיָה|haya|was, it was} {לִי|li|to me · יֵשׁ לִי = I have} {שִׁיעוּר|shi'ur|a lesson} {עִבְרִית|ivrit|Hebrew}.",
"Yes, I had a Hebrew lesson."
]
],
"s": [
[
"Did you have time? (to a man)",
"{הָיָה|haya|was, it was} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {זְמַן|zman|time}?"
],
[
"Did you have a problem? (to a woman)",
"{הָיְתָה|hayta|she was} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have} {בְּעָיָה|be'aya|a problem}?"
],
[
"Did you have a dog? (to a group)",
"{הָיָה|haya|was, it was} {לָכֶם|lachem|to you (to men, or a group) · יֵשׁ לָכֶם = you have} {כֶּלֶב|kelev|a dog}?"
]
],
"x": [
[
"I didn't have time.",
"{לֹא|lo|no, not} {הָיָה|haya|was, it was} {לִי|li|to me · יֵשׁ לִי = I have} {זְמַן|zman|time}."
],
[
"We had a problem.",
"{הָיְתָה|hayta|she was} {לָנוּ|lanu|to us · יֵשׁ לָנוּ = we have} {בְּעָיָה|be'aya|a problem}."
],
[
"She had a lot of friends.",
"{הָיוּ|hayu|they were} {לָהּ|la|to her · יֵשׁ לָהּ = she has} {הַרְבֵּה|harbe|a lot of, many} {חֲבֵרִים|chaverim|friends}."
],
[
"I had a great day.",
"{הָיָה|haya|was, it was} {לִי|li|to me · יֵשׁ לִי = I have} {יוֹם|yom|day} {מְצוּיָּן|metsuyan|excellent, great}."
],
[
"You were lucky! (to a man)",
"{הָיָה|haya|was, it was} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {מַזָּל|mazal|luck · מַזָּל טוֹב = congratulations}!"
]
]
},
{
"n": 43,
"id": "sp43",
"u": 7,
"t": "The past: the לומד family",
"he": "כתבתי, עבדתי, אכלתי",
"sub": "One set of endings for the whole past. Learn it once.",
"tb": [
{
"inf": "{לִכְתּוֹב|lichtov|to write}",
"root": "past",
"f": [
"{כָּתַבְתִּי|katavti|I wrote}",
"{כָּתַבְתָּ|katavta|you wrote (to a man)}",
"{כָּתַבְתְּ|katavt|you wrote (to a woman)}",
"{כָּתַב|katav|he wrote}",
"{כָּתְבָה|katva|she wrote}",
"{כָּתַבְנוּ|katavnu|we wrote}",
"{כְּתַבְתֶּם|katavtem|you wrote (to men, or a group)}",
"{כְּתַבְתֶּן|katavten|you wrote (to women)}",
"{כָּתְבוּ|katvu|they wrote}",
"{כָּתְבוּ|katvu|they wrote}"
],
"k": "x"
}
],
"cj": [
[
"{לִלְמוֹד|lilmod|to learn, to study} · {אֲנִי|ani|I}",
"{לָמַדְתִּי|lamadeti|I studied}"
],
[
"{לִלְמוֹד|lilmod|to learn, to study} · {הִיא|hi|she}",
"{הִיא|hi|she} {לָמְדָה|lamda|she studied}"
],
[
"{לַעֲבוֹד|la'avod|to work} · {אֲנַחְנוּ|anachnu|we}",
"{עָבַדְנוּ|avadnu|we worked}"
],
[
"{לַעֲבוֹד|la'avod|to work} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {עָבְדוּ|avdu|they worked}"
],
[
"{לֶאֱכוֹל|le'echol|to eat} · {אַתָּה|ata|you (to a man)}",
"{אָכַלְתָּ|achalta|you ate (to a man)}"
],
[
"{לֶאֱכוֹל|le'echol|to eat} · {אַתְּ|at|you (to a woman)}",
"{אָכַלְתְּ|achalt|you ate (to a woman)}"
],
[
"{לָלֶכֶת|lalechet|to go, to walk} · {הוּא|hu|he}",
"{הוּא|hu|he} {הָלַךְ|halach|he went}"
],
[
"{לָלֶכֶת|lalechet|to go, to walk} · {אַתֶּם|atem|you (to men, or a group)}",
"{הֲלַכְתֶּם|halachtem|you went (to men, or a group)}"
],
[
"{לַחֲזוֹר|lachzor|to come back, to return} · {הִיא|hi|she}",
"{הִיא|hi|she} {חָזְרָה|chazra|she came back}"
],
[
"{לַחֲזוֹר|lachzor|to come back, to return} · {אֲנִי|ani|I}",
"{חָזַרְתִּי|chazarti|I came back}"
]
],
"w": [
[
"הוֹדָעָה","hoda'a",
"a message"
],
[
"עָבָר","avar",
"the past (tense)"
]
],
"p": [
"The past is built on the <b>he</b> form: <span class=bkin dir=rtl>{כָּתַב|katav|he wrote}</span> = he wrote. Then add endings:",
"I <b>-ti</b> <span class=bkin dir=rtl>{כָּתַבְתִּי|katavti|I wrote}</span> · you <b>-ta</b> / <b>-t</b> <span class=bkin dir=rtl>{כָּתַבְתָּ|katavta|you wrote (to a man)}</span> <span class=bkin dir=rtl>{כָּתַבְתְּ|katavt|you wrote (to a woman)}</span> · she <b>-a</b> <span class=bkin dir=rtl>{כָּתְבָה|katva|she wrote}</span> · we <b>-nu</b> <span class=bkin dir=rtl>{כָּתַבְנוּ|katavnu|we wrote}</span> · you (men, or a group) <b>-tem</b> <span class=bkin dir=rtl>{כְּתַבְתֶּם|katavtem|you wrote (to men, or a group)}</span> · you (women) <b>-ten</b> <span class=bkin dir=rtl>{כְּתַבְתֶּן|katavten|you wrote (to women)}</span> · they <b>-u</b> <span class=bkin dir=rtl>{כָּתְבוּ|katvu|they wrote}</span>.",
"The endings are the same for every verb, in every family. Remember <span class=bkin dir=rtl>{לָמַדְתִּי|lamadeti|I studied}</span> from lesson 14? Now you know why.",
"Not: put <span class=bkin dir=rtl>{לֹא|lo|no, not}</span> first: <span class=bkin dir=rtl>{לֹא|lo|no, not} {עָבַדְתִּי|avadeti|I worked}.</span>"
],
"d": [
[
"דנה",
"{יוֹסִי|yosi|Yossi}, {מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {אֶתְמוֹל|etmol|yesterday}?",
"Yossi, what did you do yesterday?"
],
[
"יוסי",
"{עָבַדְתִּי|avadeti|I worked} {עַד|ad|until} {שֵׁשׁ|shesh|six}, {וְאַחַר|ve'achar|and after} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards} {הָלַכְתִּי|halachti|I went} {לַפַּארְק|lapark|to the park}.",
"I worked until six, and then I went to the park."
],
[
"דנה",
"{וְאָכַלְתָּ|ve'achalta|and you ate (to a man)} {שָׁם|sham|there}?",
"And did you eat there?"
],
[
"יוסי",
"{כֵּן|ken|yes}, {אָכַלְנוּ|achalnu|we ate} {פָלָאפֶל|falafel|falafel}, {אֲנִי|ani|I} {וְדָוִד|vedavid|and David}.",
"Yes, we ate falafel, David and I."
],
[
"דנה",
"{וְמָתַי|vematai|and when} {חֲזַרְתֶּם|chazartem|you came back (to men, or a group)} {הַבַּיְתָה|habayta|home (to home)}?",
"And when did you come back home?"
],
[
"יוסי",
"{חָזַרְנוּ|chazarnu|we came back} {בְּעֶשֶׂר|be'eser|at ten}. {וְאָז|ve'az|and then} {כָּתַבְתִּי|katavti|I wrote} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have} {הוֹדָעָה|hoda'a|a message}!",
"We came back at ten. And then I wrote you a message!"
]
],
"q": [
[
"{עַד|ad|until} {מָתַי|matai|when} {יוֹסִי|yosi|Yossi} {עָבַד|avad|he worked} {אֶתְמוֹל|etmol|yesterday}?",
"Until when did Yossi work yesterday?",
"{הוּא|hu|he} {עָבַד|avad|he worked} {עַד|ad|until} {שֵׁשׁ|shesh|six}.",
"He worked until six."
],
[
"{לְאָן|le'an|where to} {הוּא|hu|he} {הָלַךְ|halach|he went} {אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards}?",
"Where did he go then?",
"{הוּא|hu|he} {הָלַךְ|halach|he went} {לַפַּארְק|lapark|to the park}.",
"He went to the park."
],
[
"{מָה|ma|what} {הֵם|hem|they (men, or a group)} {אָכְלוּ|achlu|they ate}?",
"What did they eat?",
"{הֵם|hem|they (men, or a group)} {אָכְלוּ|achlu|they ate} {פָלָאפֶל|falafel|falafel}.",
"They ate falafel."
],
[
"{מָתַי|matai|when} {הֵם|hem|they (men, or a group)} {חָזְרוּ|chazru|they came back} {הַבַּיְתָה|habayta|home (to home)}?",
"When did they come back home?",
"{הֵם|hem|they (men, or a group)} {חָזְרוּ|chazru|they came back} {בְּעֶשֶׂר|be'eser|at ten}.",
"They came back at ten."
],
[
"{מָה|ma|what} {יוֹסִי|yosi|Yossi} {כָּתַב|katav|he wrote} {לְדָנָה|ledana|to Dana}?",
"What did Yossi write to Dana?",
"{הוּא|hu|he} {כָּתַב|katav|he wrote} {לָהּ|la|to her · יֵשׁ לָהּ = she has} {הוֹדָעָה|hoda'a|a message}.",
"He wrote her a message."
],
[
"{עָבַדְתָּ|avadeta|you worked (to a man)} {אֶתְמוֹל|etmol|yesterday}? // {עָבַדְתְּ|avadet|you worked (to a woman)} {אֶתְמוֹל|etmol|yesterday}?",
"Did you work yesterday?",
"{כֵּן|ken|yes}, {עָבַדְתִּי|avadeti|I worked}. // {לֹא|lo|no, not}, {לֹא|lo|no, not} {עָבַדְתִּי|avadeti|I worked}.",
"Yes, I worked. / No, I didn't work."
],
[
"{מָה|ma|what} {אָכַלְתָּ|achalta|you ate (to a man)} {בַּבֹּקֶר|baboker|in the morning}? // {מָה|ma|what} {אָכַלְתְּ|achalt|you ate (to a woman)} {בַּבֹּקֶר|baboker|in the morning}?",
"What did you eat in the morning?",
"{אָכַלְתִּי|achalti|I ate} {לֶחֶם|lechem|bread} {וְסָלָט|vesalat|and a salad}.",
"I ate bread and a salad."
],
[
"{מָה|ma|what} {לְמַדְתֶּם|lamadetem|you studied (to men, or a group)} {בַּשִּׁיעוּר|bashi'ur|in the lesson}?",
"What did you (all) learn in the lesson?",
"{לָמַדְנוּ|lamadnu|we studied} {אֶת|et|(marks a definite object; not translated)} {הֶעָבָר|he'avar|the past (tense)}!",
"We learned the past!"
]
],
"s": [
[
"What did you eat?",
"{מָה|ma|what} {אָכַלְתָּ|achalta|you ate (to a man)}?"
],
[
"When did you come back?",
"{מָתַי|matai|when} {חָזַרְתָּ|chazarta|you came back (to a man)}?"
],
[
"Did you work yesterday?",
"{עָבַדְתָּ|avadeta|you worked (to a man)} {אֶתְמוֹל|etmol|yesterday}?"
]
],
"x": [
[
"I worked until six.",
"{עָבַדְתִּי|avadeti|I worked} {עַד|ad|until} {שֵׁשׁ|shesh|six}."
],
[
"We went to the park.",
"{הָלַכְנוּ|halachnu|we went} {לַפַּארְק|lapark|to the park}."
],
[
"She wrote a book.",
"{הִיא|hi|she} {כָּתְבָה|katva|she wrote} {סֵפֶר|sefer|a book}."
],
[
"They came back late.",
"{הֵם|hem|they (men, or a group)} {חָזְרוּ|chazru|they came back} {מְאוּחָר|me'uchar|late}."
],
[
"I didn't eat.",
"{לֹא|lo|no, not} {אָכַלְתִּי|achalti|I ate}."
]
]
},
{
"n": 44,
"id": "sp44",
"u": 7,
"t": "The past: the גר and רוצה families",
"he": "קמתי, באתי, רציתי",
"sub": "Same endings, two small changes.",
"tb": [
{
"inf": "{לָגוּר|lagur|to live}",
"root": "past",
"f": [
"{גַּרְתִּי|garti|I lived}",
"{גַּרְתָּ|garta|you lived (to a man)}",
"{גַּרְתְּ|gart|you lived (to a woman)}",
"{גָּר|gar|he lived}",
"{גָּרָה|gara|she lived}",
"{גַּרְנוּ|garnu|we lived}",
"{גַּרְתֶּם|gartem|you lived (to men, or a group)}",
"{גַּרְתֶּן|garten|you lived (to women)}",
"{גָּרוּ|garu|they lived}",
"{גָּרוּ|garu|they lived}"
],
"k": "x"
},
{
"inf": "{לִרְצוֹת|lirtsot|to want}",
"root": "past",
"f": [
"{רָצִיתִי|ratsiti|I wanted}",
"{רָצִיתָ|ratsita|you wanted (to a man)}",
"{רָצִית|ratsit|you wanted (to a woman)}",
"{רָצָה|ratsa|he wanted}",
"{רָצְתָה|ratsta|she wanted}",
"{רָצִינוּ|ratsinu|we wanted}",
"{רְצִיתֶם|ratsitem|you wanted (to men, or a group)}",
"{רְצִיתֶן|ratsiten|you wanted (to women)}",
"{רָצוּ|ratsu|they wanted}",
"{רָצוּ|ratsu|they wanted}"
],
"k": "x"
}
],
"cj": [
[
"{לָקוּם|lakum|to get up} · {אֲנִי|ani|I}",
"{קַמְתִּי|kamti|I got up}"
],
[
"{לָקוּם|lakum|to get up} · {אֲנַחְנוּ|anachnu|we}",
"{קַמְנוּ|kamnu|we got up}"
],
[
"{לָבוֹא|lavo|to come} · {אַתָּה|ata|you (to a man)}",
"{בָּאתָ|bata|you came (to a man)}"
],
[
"{לָבוֹא|lavo|to come} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {בָּאוּ|ba'u|they came}"
],
[
"{לָרוּץ|laruts|to run} · {אֲנִי|ani|I}",
"{רַצְתִּי|ratsti|I ran}"
],
[
"{לִשְׁתּוֹת|lishtot|to drink} · {הִיא|hi|she}",
"{הִיא|hi|she} {שָׁתְתָה|shateta|she drank}"
],
[
"{לִקְנוֹת|liknot|to buy} · {אֲנַחְנוּ|anachnu|we}",
"{קָנִינוּ|kaninu|we bought}"
],
[
"{לַעֲשׂוֹת|la'asot|to do} · {אַתְּ|at|you (to a woman)}",
"{עָשִׂית|asit|you did (to a woman)}"
],
[
"{לִרְאוֹת|lir'ot|to see} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {רָאוּ|ra'u|they saw}"
],
[
"{לִרְצוֹת|lirtsot|to want} · {הִיא|hi|she}",
"{הִיא|hi|she} {רָצְתָה|ratsta|she wanted}"
]
],
"w": [],
"p": [
"The גר family: the middle letter drops, and the endings are the usual ones: <span class=bkin dir=rtl>{גַּרְתִּי|garti|I lived}</span>, <span class=bkin dir=rtl>{קַמְתִּי|kamti|I got up}</span>, <span class=bkin dir=rtl>{בָּאתִי|bati|I came}</span>.",
"For he and she, the past looks just like the present: <span class=bkin dir=rtl>{הוּא|hu|he} {קָם|kam|he got up} {בְּשֵׁשׁ|beshesh|at six}</span> = he got up at six. A time word (<span class=bkin dir=rtl>{אֶתְמוֹל|etmol|yesterday}</span>, <span class=bkin dir=rtl>{הַבֹּקֶר|haboker|this morning}</span>) tells you it's the past.",
"The רוצה family: the ה turns into <b>-i-</b> before the ending: <span class=bkin dir=rtl>{רָצִיתִי|ratsiti|I wanted}</span>, <span class=bkin dir=rtl>{עָשִׂיתִי|asiti|I did}</span>, <span class=bkin dir=rtl>{רָאִיתִי|ra'iti|I saw}</span>. She: <b>-ta</b>: <span class=bkin dir=rtl>{רָצְתָה|ratsta|she wanted}</span>, <span class=bkin dir=rtl>{עָשְׂתָה|asta|she did}</span>. So that's why it's <span class=bkin dir=rtl>{עָשִׂיתִי|asiti|I did}</span> and <span class=bkin dir=rtl>{רָאִיתִי|ra'iti|I saw}</span>!"
],
"d": [
[
"מיכל",
"{יוֹסִי|yosi|Yossi}, {מָתַי|matai|when} {קַמְתָּ|kamta|you got up (to a man)} {הַבֹּקֶר|haboker|this morning}?",
"Yossi, when did you get up this morning?"
],
[
"יוסי",
"{קַמְתִּי|kamti|I got up} {בְּשֵׁשׁ|beshesh|at six} {וְרַצְתִּי|veratsti|and I ran} {בַּפַּארְק|bapark|in the park}.",
"I got up at six and ran in the park."
],
[
"מיכל",
"{רָאִיתָ|ra'ita|you saw (to a man)} {אֶת|et|(marks a definite object; not translated)} {דָּנָה|dana|Dana}?",
"Did you see Dana?"
],
[
"יוסי",
"{כֵּן|ken|yes}, {הִיא|hi|she} {בָּאָה|ba'a|she came} {לָרוּץ|laruts|to run} {אִתִּי|iti|with me}.",
"Yes, she came to run with me."
],
[
"מיכל",
"{וְמָה|vema|and what} {עֲשִׂיתֶם|asitem|you did (to men, or a group)} {אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards}?",
"And what did you do afterwards?"
],
[
"יוסי",
"{קָנִינוּ|kaninu|we bought} {קָפֶה|kafe|coffee} {וְשָׁתִינוּ|veshatinu|and we drank} {אוֹתוֹ|oto|him, it} {בַּפַּארְק|bapark|in the park}.",
"We bought coffee and drank it in the park."
],
[
"מיכל",
"{גַּם|gam|also, too} {אֲנִי|ani|I} {רָצִיתִי|ratsiti|I wanted} {לָבוֹא|lavo|to come}!",
"I wanted to come too!"
]
],
"q": [
[
"{מָתַי|matai|when} {יוֹסִי|yosi|Yossi} {קָם|kam|he got up} {הַבֹּקֶר|haboker|this morning}?",
"When did Yossi get up this morning?",
"{הוּא|hu|he} {קָם|kam|he got up} {בְּשֵׁשׁ|beshesh|at six}.",
"He got up at six."
],
[
"{מָה|ma|what} {הוּא|hu|he} {עָשָׂה|asa|he did} {אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards}?",
"What did he do afterwards?",
"{הוּא|hu|he} {רָץ|rats|he ran} {בַּפַּארְק|bapark|in the park}.",
"He ran in the park."
],
[
"{מִי|mi|who} {בָּאָה|ba'a|she came} {לָרוּץ|laruts|to run} {אִתּוֹ|ito|with him}?",
"Who came to run with him?",
"{דָּנָה|dana|Dana} {בָּאָה|ba'a|she came}.",
"Dana came."
],
[
"{מָה|ma|what} {הֵם|hem|they (men, or a group)} {קָנוּ|kanu|they bought}?",
"What did they buy?",
"{הֵם|hem|they (men, or a group)} {קָנוּ|kanu|they bought} {קָפֶה|kafe|coffee}.",
"They bought coffee."
],
[
"{אֵיפֹה|eifo|where} {הֵם|hem|they (men, or a group)} {שָׁתוּ|shatu|they drank} {אוֹתוֹ|oto|him, it}?",
"Where did they drink it?",
"{בַּפַּארְק|bapark|in the park}.",
"In the park."
],
[
"{מָתַי|matai|when} {קַמְתָּ|kamta|you got up (to a man)} {הַבֹּקֶר|haboker|this morning}? // {מָתַי|matai|when} {קַמְתְּ|kamt|you got up (to a woman)} {הַבֹּקֶר|haboker|this morning}?",
"When did you get up this morning?",
"{קַמְתִּי|kamti|I got up} {בְּשֶׁבַע|besheva|at seven}.",
"I got up at seven."
],
[
"{אֵיפֹה|eifo|where} {גַּרְתָּ|garta|you lived (to a man)} {לִפְנֵי|lifnei|before; ago} {שָׁנָה|shana|a year}? // {אֵיפֹה|eifo|where} {גַּרְתְּ|gart|you lived (to a woman)} {לִפְנֵי|lifnei|before; ago} {שָׁנָה|shana|a year}?",
"Where did you live a year ago?",
"{לִפְנֵי|lifnei|before; ago} {שָׁנָה|shana|a year} {גַּרְתִּי|garti|I lived} {בְּ|be|in}…",
"A year ago I lived in…"
],
[
"{מָה|ma|what} {רָצִיתָ|ratsita|you wanted (to a man)} {לַעֲשׂוֹת|la'asot|to do} {אֶתְמוֹל|etmol|yesterday}? // {מָה|ma|what} {רָצִית|ratsit|you wanted (to a woman)} {לַעֲשׂוֹת|la'asot|to do} {אֶתְמוֹל|etmol|yesterday}?",
"What did you want to do yesterday?",
"{רָצִיתִי|ratsiti|I wanted} {לִרְאוֹת|lir'ot|to see} {סֶרֶט|seret|a movie}.",
"I wanted to see a movie."
]
],
"s": [
[
"When did you get up?",
"{מָתַי|matai|when} {קַמְתָּ|kamta|you got up (to a man)}?"
],
[
"What did you buy?",
"{מָה|ma|what} {קָנִיתָ|kanita|you bought (to a man)}?"
],
[
"Where did you live a year ago?",
"{אֵיפֹה|eifo|where} {גַּרְתָּ|garta|you lived (to a man)} {לִפְנֵי|lifnei|before; ago} {שָׁנָה|shana|a year}?"
]
],
"x": [
[
"I got up at seven.",
"{קַמְתִּי|kamti|I got up} {בְּשֶׁבַע|besheva|at seven}."
],
[
"We came late.",
"{בָּאנוּ|banu|we came} {מְאוּחָר|me'uchar|late}."
],
[
"She wanted to come.",
"{הִיא|hi|she} {רָצְתָה|ratsta|she wanted} {לָבוֹא|lavo|to come}."
],
[
"They bought a new apartment.",
"{הֵם|hem|they (men, or a group)} {קָנוּ|kanu|they bought} {דִּירָה|dira|an apartment} {חֲדָשָׁה|chadasha|new (feminine)}."
],
[
"What did you (all) do?",
"{מָה|ma|what} {עֲשִׂיתֶם|asitem|you did (to men, or a group)}?"
]
]
},
{
"n": 45,
"id": "sp45",
"u": 7,
"t": "The past: the מדבר family",
"he": "דיברתי, טיילתי, שילמתי",
"sub": "me- goes, i comes in. The endings? As always.",
"tb": [
{
"inf": "{לְדַבֵּר|ledaber|to speak, to talk}",
"root": "past",
"f": [
"{דִּבַּרְתִּי|dibarti|I spoke}",
"{דִּבַּרְתָּ|dibarta|you spoke (to a man)}",
"{דִּבַּרְתְּ|dibart|you spoke (to a woman)}",
"{דִּבֵּר|diber|he spoke}",
"{דִּבְּרָה|dibra|she spoke}",
"{דִּבַּרְנוּ|dibarnu|we spoke}",
"{דִּבַּרְתֶּם|dibartem|you spoke (to men, or a group)}",
"{דִּבַּרְתֶּן|dibarten|you spoke (to women)}",
"{דִּבְּרוּ|dibru|they spoke}",
"{דִּבְּרוּ|dibru|they spoke}"
],
"k": "x"
}
],
"cj": [
[
"{לְטַיֵּל|letayel|to go out and about; to travel, to take a trip} · {אֲנִי|ani|I}",
"{טִיַּלְתִּי|tiyalti|I traveled}"
],
[
"{לְטַיֵּל|letayel|to go out and about; to travel, to take a trip} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {טִיְּלוּ|tiylu|they traveled}"
],
[
"{לְשַׁלֵּם|leshalem|to pay} · {הִיא|hi|she}",
"{הִיא|hi|she} {שִׁלְּמָה|shilma|she paid}"
],
[
"{לְשַׁלֵּם|leshalem|to pay} · {אֲנַחְנוּ|anachnu|we}",
"{שִׁלַּמְנוּ|shilamnu|we paid}"
],
[
"{לְסַפֵּר|lesaper|to tell} · {הוּא|hu|he}",
"{הוּא|hu|he} {סִפֵּר|siper|he told}"
],
[
"{לְסַפֵּר|lesaper|to tell} · {אַתָּה|ata|you (to a man)}",
"{סִפַּרְתָּ|siparta|you told (to a man)}"
],
[
"{לְחַפֵּשׂ|lechapes|to look for} · {אֲנִי|ani|I}",
"{חִפַּשְׂתִּי|chipasti|I looked for}"
],
[
"{לְחַפֵּשׂ|lechapes|to look for} · {אַתְּ|at|you (to a woman)}",
"{חִפַּשְׂתְּ|chipast|you looked for (to a woman)}"
]
],
"w": [
[
"טִיּוּל","tiyul",
"a trip"
],
[
"אוֹכֶל","ochel",
"food"
],
[
"פַּעַם","pa'am",
"once; ever"
],
[
"טֶלֶפוֹן","telefon",
"a phone"
]
],
"p": [
"Present <span class=bkin dir=rtl>{מְדַבֵּר|medaber|speak, speaks (a man)}</span> → past <span class=bkin dir=rtl>{דִּבֵּר|diber|he spoke}</span> = he spoke. The <b>me-</b> goes, and you hear <b>i</b>: <span class=bkin dir=rtl>{דִּבַּרְתִּי|dibarti|I spoke}</span>, <span class=bkin dir=rtl>{טִיַּלְתִּי|tiyalti|I traveled}</span>, <span class=bkin dir=rtl>{שִׁלַּמְתִּי|shilamti|I paid}</span>.",
"The endings are the same as always: <span class=bkin dir=rtl>{דִּבַּרְנוּ|dibarnu|we spoke}</span>, <span class=bkin dir=rtl>{דִּבַּרְתֶּם|dibartem|you spoke (to men, or a group)}</span>, <span class=bkin dir=rtl>{דִּבַּרְתֶּן|dibarten|you spoke (to women)}</span>, <span class=bkin dir=rtl>{דִּבְּרוּ|dibru|they spoke}</span>.",
"<span class=bkin dir=rtl>{פַּעַם|pa'am|once; ever}</span> = ever, once: <span class=bkin dir=rtl>{טִיַּלְתָּ|tiyalta|you traveled (to a man)} {פַּעַם|pa'am|once; ever} {בְּיִשְׂרָאֵל|beyisra'el|in Israel}?</span> = Have you ever traveled in Israel?"
],
"d": [
[
"דנה",
"{דָּוִד|david|David}, {טִיַּלְתָּ|tiyalta|you traveled (to a man)} {בְּסוֹף|besof|at the end · בְּסוֹף שָׁבוּעַ = on the weekend} {הַשָּׁבוּעַ|hashavu'a|the week; this week}?",
"David, did you travel on the weekend?"
],
[
"דוד",
"{כֵּן|ken|yes}, {טִיַּלְנוּ|tiyalnu|we traveled} {בִּירוּשָׁלַיִם|birushalayim|in Jerusalem}.",
"Yes, we traveled in Jerusalem."
],
[
"דנה",
"{וְדִבַּרְתֶּם|vedibartem|and you spoke (to men, or a group)} {עִבְרִית|ivrit|Hebrew}?",
"And did you speak Hebrew?"
],
[
"דוד",
"{כֵּן|ken|yes}! {דִּבַּרְתִּי|dibarti|I spoke} {עִבְרִית|ivrit|Hebrew} {כָּל|kol|every · כָּל יוֹם = every day} {הַיּוֹם|hayom|today}.",
"Yes! I spoke Hebrew all day."
],
[
"דנה",
"{וְמִי|vemi|and who} {שִׁלֵּם|shilem|he paid}?",
"And who paid?"
],
[
"דוד",
"{מִיכַל|michal|Michal} {שִׁלְּמָה|shilma|she paid} {עַל|al|about; on} {הָאוֹכֶל|ha'ochel|the food}, {וַאֲנִי|va'ani|and I} {שִׁלַּמְתִּי|shilamti|I paid} {עַל|al|about; on} {הַמָּלוֹן|hamalon|the hotel}.",
"Michal paid for the food, and I paid for the hotel."
],
[
"דנה",
"{אֵיזֶה|eize|which (masculine); what a…} {טִיּוּל|tiyul|a trip} {יָפֶה|yafe|beautiful, nice (masculine)}!",
"What a lovely trip!"
]
],
"q": [
[
"{אֵיפֹה|eifo|where} {דָּוִד|david|David} {טִיֵּל|tiyel|he traveled}?",
"Where did David travel?",
"{הוּא|hu|he} {טִיֵּל|tiyel|he traveled} {בִּירוּשָׁלַיִם|birushalayim|in Jerusalem}.",
"He traveled in Jerusalem."
],
[
"{מָה|ma|what} {הוּא|hu|he} {דִּבֵּר|diber|he spoke} {כָּל|kol|every · כָּל יוֹם = every day} {הַיּוֹם|hayom|today}?",
"What did he speak all day?",
"{הוּא|hu|he} {דִּבֵּר|diber|he spoke} {עִבְרִית|ivrit|Hebrew}.",
"He spoke Hebrew."
],
[
"{מִי|mi|who} {שִׁלְּמָה|shilma|she paid} {עַל|al|about; on} {הָאוֹכֶל|ha'ochel|the food}?",
"Who paid for the food?",
"{מִיכַל|michal|Michal} {שִׁלְּמָה|shilma|she paid}.",
"Michal paid."
],
[
"{עַל|al|about; on} {מָה|ma|what} {דָּוִד|david|David} {שִׁלֵּם|shilem|he paid}?",
"What did David pay for?",
"{הוּא|hu|he} {שִׁלֵּם|shilem|he paid} {עַל|al|about; on} {הַמָּלוֹן|hamalon|the hotel}.",
"He paid for the hotel."
],
[
"{טִיַּלְתָּ|tiyalta|you traveled (to a man)} {פַּעַם|pa'am|once; ever} {בְּיִשְׂרָאֵל|beyisra'el|in Israel}? // {טִיַּלְתְּ|tiyalt|you traveled (to a woman)} {פַּעַם|pa'am|once; ever} {בְּיִשְׂרָאֵל|beyisra'el|in Israel}?",
"Have you ever traveled in Israel?",
"{כֵּן|ken|yes}, {טִיַּלְתִּי|tiyalti|I traveled} {בִּירוּשָׁלַיִם|birushalayim|in Jerusalem}. // {עוֹד|od|still; more · עוֹד לֹא = not yet} {לֹא|lo|no, not}.",
"Yes, I traveled in Jerusalem. / Not yet."
],
[
"{עִם|im|with} {מִי|mi|who} {דִּבַּרְתָּ|dibarta|you spoke (to a man)} {הַיּוֹם|hayom|today}? // {עִם|im|with} {מִי|mi|who} {דִּבַּרְתְּ|dibart|you spoke (to a woman)} {הַיּוֹם|hayom|today}?",
"Who did you talk to today?",
"{דִּבַּרְתִּי|dibarti|I spoke} {עִם|im|with} {אִמָּא|ima|mom, mother} {שֶׁלִּי|sheli|my, mine}.",
"I talked to my mom."
],
[
"{מָה|ma|what} {חִפַּשְׂתָּ|chipasta|you looked for (to a man)}? // {מָה|ma|what} {חִפַּשְׂתְּ|chipast|you looked for (to a woman)}?",
"What were you looking for?",
"{חִפַּשְׂתִּי|chipasti|I looked for} {אֶת|et|(marks a definite object; not translated)} {הַטֶּלֶפוֹן|hatelefon|the phone} {שֶׁלִּי|sheli|my, mine}.",
"I was looking for my phone."
],
[
"{מָה|ma|what} {הוּא|hu|he} {סִפֵּר|siper|he told} {לָכֶם|lachem|to you (to men, or a group) · יֵשׁ לָכֶם = you have}?",
"What did he tell you (all)?",
"{הוּא|hu|he} {סִפֵּר|siper|he told} {לָנוּ|lanu|to us · יֵשׁ לָנוּ = we have} {עַל|al|about; on} {הַטִּיּוּל|hatiyul|the trip}.",
"He told us about the trip."
]
],
"s": [
[
"Have you ever traveled in Israel?",
"{טִיַּלְתָּ|tiyalta|you traveled (to a man)} {פַּעַם|pa'am|once; ever} {בְּיִשְׂרָאֵל|beyisra'el|in Israel}?"
],
[
"Who did you talk to?",
"{עִם|im|with} {מִי|mi|who} {דִּבַּרְתָּ|dibarta|you spoke (to a man)}?"
],
[
"Who paid?",
"{מִי|mi|who} {שִׁלֵּם|shilem|he paid}?"
]
],
"x": [
[
"We traveled in Jerusalem.",
"{טִיַּלְנוּ|tiyalnu|we traveled} {בִּירוּשָׁלַיִם|birushalayim|in Jerusalem}."
],
[
"I spoke Hebrew all day.",
"{דִּבַּרְתִּי|dibarti|I spoke} {עִבְרִית|ivrit|Hebrew} {כָּל|kol|every · כָּל יוֹם = every day} {הַיּוֹם|hayom|today}."
],
[
"She paid for the food.",
"{הִיא|hi|she} {שִׁלְּמָה|shilma|she paid} {עַל|al|about; on} {הָאוֹכֶל|ha'ochel|the food}."
],
[
"He told us about the trip.",
"{הוּא|hu|he} {סִפֵּר|siper|he told} {לָנוּ|lanu|to us · יֵשׁ לָנוּ = we have} {עַל|al|about; on} {הַטִּיּוּל|hatiyul|the trip}."
]
]
},
{
"n": 46,
"id": "sp46",
"u": 7,
"t": "The past: three more families",
"he": "הרגשתי, התקשרתי, נכנסתי",
"sub": "ma- becomes hi-, mit- becomes hit-, ni- stays.",
"tb": [
{
"inf": "{לְהַרְגִּישׁ|lehargish|to feel}",
"root": "past",
"f": [
"{הִרְגַּשְׁתִּי|hirgashti|I felt}",
"{הִרְגַּשְׁתָּ|hirgashta|you felt (to a man)}",
"{הִרְגַּשְׁתְּ|hirgasht|you felt (to a woman)}",
"{הִרְגִּישׁ|hirgish|he felt}",
"{הִרְגִּישָׁה|hirgisha|she felt}",
"{הִרְגַּשְׁנוּ|hirgashnu|we felt}",
"{הִרְגַּשְׁתֶּם|hirgashtem|you felt (to men, or a group)}",
"{הִרְגַּשְׁתֶּן|hirgashten|you felt (to women)}",
"{הִרְגִּישׁוּ|hirgishu|they felt}",
"{הִרְגִּישׁוּ|hirgishu|they felt}"
],
"k": "x"
},
{
"inf": "{לְהִתְקַשֵּׁר|lehitkasher|to call (on the phone)}",
"root": "past",
"f": [
"{הִתְקַשַּׁרְתִּי|hitkasharti|I called}",
"{הִתְקַשַּׁרְתָּ|hitkasharta|you called (to a man)}",
"{הִתְקַשַּׁרְתְּ|hitkashart|you called (to a woman)}",
"{הִתְקַשֵּׁר|hitkasher|he called}",
"{הִתְקַשְּׁרָה|hitkashra|she called}",
"{הִתְקַשַּׁרְנוּ|hitkasharnu|we called}",
"{הִתְקַשַּׁרְתֶּם|hitkashartem|you called (to men, or a group)}",
"{הִתְקַשַּׁרְתֶּן|hitkasharten|you called (to women)}",
"{הִתְקַשְּׁרוּ|hitkashru|they called}",
"{הִתְקַשְּׁרוּ|hitkashru|they called}"
],
"k": "x"
},
{
"inf": "{לְהִיכָּנֵס|lehikanes|to enter, to go in}",
"root": "past",
"f": [
"{נִכְנַסְתִּי|nichnasti|I went in}",
"{נִכְנַסְתָּ|nichnasta|you went in (to a man)}",
"{נִכְנַסְתְּ|nichnast|you went in (to a woman)}",
"{נִכְנַס|nichnas|he went in}",
"{נִכְנְסָה|nichnesa|she went in}",
"{נִכְנַסְנוּ|nichnasnu|we went in}",
"{נִכְנַסְתֶּם|nichnastem|you went in (to men, or a group)}",
"{נִכְנַסְתֶּן|nichnasten|you went in (to women)}",
"{נִכְנְסוּ|nichnesu|they went in}",
"{נִכְנְסוּ|nichnesu|they went in}"
],
"k": "x"
}
],
"cj": [
[
"{לְהַתְחִיל|lehatchil|to start, to begin} · {אֲנִי|ani|I}",
"{הִתְחַלְתִּי|hitchalti|I started}"
],
[
"{לְהַתְחִיל|lehatchil|to start, to begin} · {הִיא|hi|she}",
"{הִיא|hi|she} {הִתְחִילָה|hitchila|she started}"
],
[
"{לְהַגִּיעַ|lehagi'a|to get to, to arrive} · {אֲנַחְנוּ|anachnu|we}",
"{הִגַּעְנוּ|higanu|we arrived}"
],
[
"{לְהַגִּיעַ|lehagi'a|to get to, to arrive} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {הִגִּיעוּ|higi'u|they arrived}"
],
[
"{לְהִתְקַשֵּׁר|lehitkasher|to call (on the phone)} · {אַתָּה|ata|you (to a man)}",
"{הִתְקַשַּׁרְתָּ|hitkasharta|you called (to a man)}"
],
[
"{לְהִתְקַשֵּׁר|lehitkasher|to call (on the phone)} · {הִיא|hi|she}",
"{הִיא|hi|she} {הִתְקַשְּׁרָה|hitkashra|she called}"
],
[
"{לְהִישָּׁאֵר|lehisha'er|to stay} · {אֲנִי|ani|I}",
"{נִשְׁאַרְתִּי|nish'arti|I stayed}"
],
[
"{לְהִיפָּגֵשׁ|lehipagesh|to meet (each other)} · {אֲנַחְנוּ|anachnu|we}",
"{נִפְגַּשְׁנוּ|nifgashnu|we met}"
],
[
"{לְהֵירָדֵם|leheradem|to fall asleep} · {הוּא|hu|he}",
"{הוּא|hu|he} {נִרְדַּם|nirdam|he fell asleep}"
],
[
"{לְהַרְגִּישׁ|lehargish|to feel} · {אַתְּ|at|you (to a woman)}",
"{הִרְגַּשְׁתְּ|hirgasht|you felt (to a woman)}"
]
],
"w": [
[
"כְּבָר","kvar",
"already"
],
[
"פַּעֲמַיִם","pa'amayim",
"twice"
]
],
"p": [
"The מרגיש family: <b>ma-</b> becomes <b>hi-</b>: <span class=bkin dir=rtl>{מַרְגִּישׁ|margish|feel, feels (a man)}</span> → <span class=bkin dir=rtl>{הִרְגַּשְׁתִּי|hirgashti|I felt}</span>, <span class=bkin dir=rtl>{מַתְחִיל|matchil|start, starts (a man)}</span> → <span class=bkin dir=rtl>{הִתְחַלְתִּי|hitchalti|I started}</span>.",
"The מתקשר family: <b>mit-</b> becomes <b>hit-</b>: <span class=bkin dir=rtl>{מִתְקַשֵּׁר|mitkasher|call, calls (a man)}</span> → <span class=bkin dir=rtl>{הִתְקַשַּׁרְתִּי|hitkasharti|I called}</span>.",
"The נכנס family: the <b>ni-</b> stays: <span class=bkin dir=rtl>{נִכְנָס|nichnas|go in, goes in (a man)}</span> → <span class=bkin dir=rtl>{נִכְנַסְתִּי|nichnasti|I went in}</span>, <span class=bkin dir=rtl>{נִשְׁאַרְתִּי|nish'arti|I stayed}</span>.",
"And the endings? The same as always. Now you can say the past of every verb you know."
],
"d": [
[
"מיכל",
"{יוֹסִי|yosi|Yossi}, {הִגַּעְתָּ|higata|you arrived (to a man)} {הַבַּיְתָה|habayta|home (to home)}?",
"Yossi, did you get home?"
],
[
"יוסי",
"{כֵּן|ken|yes}, {הִגַּעְתִּי|higati|I arrived} {לִפְנֵי|lifnei|before; ago} {שָׁעָה|sha'a|an hour; o'clock}. {הִתְקַשַּׁרְתְּ|hitkashart|you called (to a woman)}?",
"Yes, I got home an hour ago. Did you call?"
],
[
"מיכל",
"{כֵּן|ken|yes}, {הִתְקַשַּׁרְתִּי|hitkasharti|I called} {פַּעֲמַיִם|pa'amayim|twice}!",
"Yes, I called twice!"
],
[
"יוסי",
"{סְלִיחָה|slicha|excuse me; sorry}, {נִרְדַּמְתִּי|nirdamti|I fell asleep}. {הִרְגַּשְׁתִּי|hirgashti|I felt} {עָיֵף|ayef|tired (masculine)} {מְאוֹד|me'od|very}.",
"Sorry, I fell asleep. I felt very tired."
],
[
"מיכל",
"{אֵין|ein|there isn't, there aren't} {בְּעָיָה|be'aya|a problem}. {הַסֶּרֶט|haseret|the movie} {כְּבָר|kvar|already} {הִתְחִיל|hitchil|he started}, {אָז|az|then; so} {נִשְׁאַרְתִּי|nish'arti|I stayed} {בַּבַּיִת|babayit|at home}.",
"No problem. The movie had already started, so I stayed home."
]
],
"q": [
[
"{מָתַי|matai|when} {יוֹסִי|yosi|Yossi} {הִגִּיעַ|higi'a|he arrived} {הַבַּיְתָה|habayta|home (to home)}?",
"When did Yossi get home?",
"{לִפְנֵי|lifnei|before; ago} {שָׁעָה|sha'a|an hour; o'clock}.",
"An hour ago."
],
[
"{כַּמָּה|kama|how many, how much} {פְּעָמִים|pe'amim|times} {מִיכַל|michal|Michal} {הִתְקַשְּׁרָה|hitkashra|she called}?",
"How many times did Michal call?",
"{הִיא|hi|she} {הִתְקַשְּׁרָה|hitkashra|she called} {פַּעֲמַיִם|pa'amayim|twice}.",
"She called twice."
],
[
"{לָמָּה|lama|why} {יוֹסִי|yosi|Yossi} {לֹא|lo|no, not} {עָנָה|ana|he answered}?",
"Why didn't Yossi answer?",
"{כִּי|ki|because} {הוּא|hu|he} {נִרְדַּם|nirdam|he fell asleep}.",
"Because he fell asleep."
],
[
"{אֵיךְ|eich|how} {יוֹסִי|yosi|Yossi} {הִרְגִּישׁ|hirgish|he felt}?",
"How did Yossi feel?",
"{הוּא|hu|he} {הִרְגִּישׁ|hirgish|he felt} {עָיֵף|ayef|tired (masculine)} {מְאוֹד|me'od|very}.",
"He felt very tired."
],
[
"{לָמָּה|lama|why} {מִיכַל|michal|Michal} {נִשְׁאֲרָה|nish'ara|she stayed} {בַּבַּיִת|babayit|at home}?",
"Why did Michal stay home?",
"{כִּי|ki|because} {הַסֶּרֶט|haseret|the movie} {כְּבָר|kvar|already} {הִתְחִיל|hitchil|he started}.",
"Because the movie had already started."
],
[
"{מָתַי|matai|when} {הִתְחַלְתָּ|hitchalta|you started (to a man)} {לִלְמוֹד|lilmod|to learn, to study} {עִבְרִית|ivrit|Hebrew}? // {מָתַי|matai|when} {הִתְחַלְתְּ|hitchalt|you started (to a woman)} {לִלְמוֹד|lilmod|to learn, to study} {עִבְרִית|ivrit|Hebrew}?",
"When did you start learning Hebrew?",
"{הִתְחַלְתִּי|hitchalti|I started} {לִפְנֵי|lifnei|before; ago} {שָׁבוּעַ|shavu'a|a week}.",
"I started a week ago. (for example)"
],
[
"{לְמִי|lemi|to who} {הִתְקַשַּׁרְתָּ|hitkasharta|you called (to a man)} {אֶתְמוֹל|etmol|yesterday}? // {לְמִי|lemi|to who} {הִתְקַשַּׁרְתְּ|hitkashart|you called (to a woman)} {אֶתְמוֹל|etmol|yesterday}?",
"Who did you call yesterday?",
"{הִתְקַשַּׁרְתִּי|hitkasharti|I called} {לְאִמָּא|le'ima|to mom, mother} {שֶׁלִּי|sheli|my, mine}.",
"I called my mom."
],
[
"{אֵיפֹה|eifo|where} {נִפְגַּשְׁתֶּם|nifgashtem|you met (to men, or a group)}?",
"Where did you (all) meet?",
"{נִפְגַּשְׁנוּ|nifgashnu|we met} {לְיַד|leyad|near, next to} {הַתַּחֲנָה|hatachana|the station, a stop}.",
"We met next to the station."
]
],
"s": [
[
"Did you get home?",
"{הִגַּעְתָּ|higata|you arrived (to a man)} {הַבַּיְתָה|habayta|home (to home)}?"
],
[
"When did you start?",
"{מָתַי|matai|when} {הִתְחַלְתָּ|hitchalta|you started (to a man)}?"
],
[
"Where did you (all) meet?",
"{אֵיפֹה|eifo|where} {נִפְגַּשְׁתֶּם|nifgashtem|you met (to men, or a group)}?"
]
],
"x": [
[
"I called Dana twice.",
"{הִתְקַשַּׁרְתִּי|hitkasharti|I called} {לְדָנָה|ledana|to Dana} {פַּעֲמַיִם|pa'amayim|twice}."
],
[
"I fell asleep!",
"{נִרְדַּמְתִּי|nirdamti|I fell asleep}!"
],
[
"The movie already started.",
"{הַסֶּרֶט|haseret|the movie} {כְּבָר|kvar|already} {הִתְחִיל|hitchil|he started}."
],
[
"We stayed home.",
"{נִשְׁאַרְנוּ|nish'arnu|we stayed} {בַּבַּיִת|babayit|at home}."
],
[
"She arrived late.",
"{הִיא|hi|she} {הִגִּיעָה|higi'a|she arrived} {מְאוּחָר|me'uchar|late}."
]
]
},
{
"n": 47,
"id": "sp47",
"u": 7,
"t": "Last weekend",
"he": "בסוף השבוע",
"sub": "Tell a whole story in the past.",
"tb": [],
"cj": [
[
"{לִנְסוֹעַ|linso'a|to go, to travel (by bus, car, train)} · {אֲנִי|ani|I}",
"{נָסַעְתִּי|nasati|I went, traveled}"
],
[
"{לִנְסוֹעַ|linso'a|to go, to travel (by bus, car, train)} · {הִיא|hi|she}",
"{הִיא|hi|she} {נָסְעָה|nas'a|she went, traveled}"
],
[
"{לִנְסוֹעַ|linso'a|to go, to travel (by bus, car, train)} · {אֲנַחְנוּ|anachnu|we}",
"{נָסַעְנוּ|nasanu|we went, traveled}"
]
],
"w": [
[
"שֶׁעָבַר","she'avar",
"last (that passed) · בַּשָּׁבוּעַ שֶׁעָבַר = last week"
],
[
"קָרָה","kara",
"happened"
],
[
"פִּתְאוֹם","pit'om",
"suddenly"
],
[
"גֶּשֶׁם","geshem",
"rain"
],
[
"יָרַד","yarad",
"came down · יָרַד גֶּשֶׁם = it rained"
],
[
"אוֹי","oi",
"oh no!"
]
],
"p": [
"<span class=bkin dir=rtl>{בַּשָּׁבוּעַ|bashavu'a|in the week} {שֶׁעָבַר|she'avar|last (that passed) · בַּשָּׁבוּעַ שֶׁעָבַר = last week}</span> = last week (the week that passed). <span class=bkin dir=rtl>{בְּסוֹף|besof|at the end · בְּסוֹף שָׁבוּעַ = on the weekend} {הַשָּׁבוּעַ|hashavu'a|the week; this week}</span> = on the weekend.",
"<span class=bkin dir=rtl>{מָה|ma|what} {קָרָה|kara|happened}?</span> = What happened? <span class=bkin dir=rtl>{פִּתְאוֹם|pit'om|suddenly}</span> = suddenly. <span class=bkin dir=rtl>{יָרַד|yarad|came down · יָרַד גֶּשֶׁם = it rained} {גֶּשֶׁם|geshem|rain}</span> = it rained (rain came down).",
"Join the story with <span class=bkin dir=rtl>{קוֹדֶם|kodem|first, before that}</span>, <span class=bkin dir=rtl>{אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards}</span>, <span class=bkin dir=rtl>{וְאָז|ve'az|and then}</span>, <span class=bkin dir=rtl>{בַּסּוֹף|basof|in the end, at the end}</span>."
],
"d": [
[
"דנה",
"{יוֹסִי|yosi|Yossi}, {מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {בְּסוֹף|besof|at the end · בְּסוֹף שָׁבוּעַ = on the weekend} {הַשָּׁבוּעַ|hashavu'a|the week; this week}?",
"Yossi, what did you do on the weekend?"
],
[
"יוסי",
"{בְּשִׁישִׁי|beshishi|on Friday} {נָסַעְנוּ|nasanu|we went, traveled} {לְחֵיפָה|lecheifa|to Haifa}, {לַהוֹרִים|lahorim|to the parents} {שֶׁלִּי|sheli|my, mine}.",
"On Friday we went to Haifa, to my parents."
],
[
"דנה",
"{וְמָה|vema|and what} {קָרָה|kara|happened}?",
"And what happened?"
],
[
"יוסי",
"{הָלַכְנוּ|halachnu|we went} {לַיָּם|layam|to the sea}, {וְפִּתְאוֹם|vepit'om|and suddenly} {יָרַד|yarad|came down · יָרַד גֶּשֶׁם = it rained} {גֶּשֶׁם|geshem|rain}!",
"We went to the beach, and suddenly it rained!"
],
[
"דנה",
"{אוֹי|oi|oh no!}! {וְמָה|vema|and what} {עֲשִׂיתֶם|asitem|you did (to men, or a group)}?",
"Oh no! And what did you do?"
],
[
"יוסי",
"{חָזַרְנוּ|chazarnu|we came back} {הַבַּיְתָה|habayta|home (to home)}, {שָׁתִינוּ|shatinu|we drank} {תֵּה|te|tea}, {וְרָאִינוּ|vera'inu|and we saw} {סֶרֶט|seret|a movie}. {בַּסּוֹף|basof|in the end, at the end} {הָיָה|haya|was, it was} {כֵּיף|kef|fun}!",
"We went back home, drank tea and watched a movie. In the end it was fun!"
],
[
"דנה",
"{וֶבְּשַׁבָּת|vebeshabat|and on Saturday}?",
"And on Saturday?"
],
[
"יוסי",
"{בְּשַׁבָּת|beshabat|on Saturday} {נִשְׁאַרְנוּ|nish'arnu|we stayed} {אֵצֶל|etsel|at (someone's place)} {הַהוֹרִים|hahorim|the parents}, {וְחָזַרְנוּ|vechazarnu|and we came back} {בָּעֶרֶב|ba'erev|in the evening}.",
"On Saturday we stayed at my parents', and came back in the evening."
]
],
"q": [
[
"{לְאָן|le'an|where to} {יוֹסִי|yosi|Yossi} {נָסַע|nasa|he went, traveled} {בְּשִׁישִׁי|beshishi|on Friday}?",
"Where did Yossi go on Friday?",
"{הוּא|hu|he} {נָסַע|nasa|he went, traveled} {לְחֵיפָה|lecheifa|to Haifa}, {לַהוֹרִים|lahorim|to the parents} {שֶׁלּוֹ|shelo|his}.",
"He went to Haifa, to his parents."
],
[
"{מָה|ma|what} {קָרָה|kara|happened} {בַּיָּם|bayam|in the sea}?",
"What happened at the beach?",
"{פִּתְאוֹם|pit'om|suddenly} {יָרַד|yarad|came down · יָרַד גֶּשֶׁם = it rained} {גֶּשֶׁם|geshem|rain}.",
"Suddenly it rained."
],
[
"{מָה|ma|what} {הֵם|hem|they (men, or a group)} {עָשׂוּ|asu|they did} {אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards}?",
"What did they do afterwards?",
"{הֵם|hem|they (men, or a group)} {חָזְרוּ|chazru|they came back} {הַבַּיְתָה|habayta|home (to home)}, {שָׁתוּ|shatu|they drank} {תֵּה|te|tea} {וְרָאוּ|vera'u|and they saw} {סֶרֶט|seret|a movie}.",
"They went back home, drank tea and watched a movie."
],
[
"{מָתַי|matai|when} {הֵם|hem|they (men, or a group)} {חָזְרוּ|chazru|they came back} {לְתֵל|letel|to Tel} {אָבִיב|aviv|Aviv}?",
"When did they come back to Tel Aviv?",
"{בְּשַׁבָּת|beshabat|on Saturday} {בָּעֶרֶב|ba'erev|in the evening}.",
"On Saturday evening."
],
[
"{מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {בְּסוֹף|besof|at the end · בְּסוֹף שָׁבוּעַ = on the weekend} {הַשָּׁבוּעַ|hashavu'a|the week; this week}? // {מָה|ma|what} {עָשִׂית|asit|you did (to a woman)} {בְּסוֹף|besof|at the end · בְּסוֹף שָׁבוּעַ = on the weekend} {הַשָּׁבוּעַ|hashavu'a|the week; this week}?",
"What did you do on the weekend?",
"{בְּשִׁישִׁי|beshishi|on Friday} {נִפְגַּשְׁתִּי|nifgashti|I met} {עִם|im|with} {חֲבֵרִים|chaverim|friends}, {וֶבְּשַׁבָּת|vebeshabat|and on Saturday} {נַחְתִּי|nachti|I rested}.",
"On Friday I met friends, and on Saturday I rested."
],
[
"{מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {בַּשָּׁבוּעַ|bashavu'a|in the week} {שֶׁעָבַר|she'avar|last (that passed) · בַּשָּׁבוּעַ שֶׁעָבַר = last week}? // {מָה|ma|what} {עָשִׂית|asit|you did (to a woman)} {בַּשָּׁבוּעַ|bashavu'a|in the week} {שֶׁעָבַר|she'avar|last (that passed) · בַּשָּׁבוּעַ שֶׁעָבַר = last week}?",
"What did you do last week?",
"{בַּשָּׁבוּעַ|bashavu'a|in the week} {שֶׁעָבַר|she'avar|last (that passed) · בַּשָּׁבוּעַ שֶׁעָבַר = last week} {עָבַדְתִּי|avadeti|I worked} {הַרְבֵּה|harbe|a lot of, many}.",
"Last week I worked a lot."
],
[
"{יָרַד|yarad|came down · יָרַד גֶּשֶׁם = it rained} {גֶּשֶׁם|geshem|rain} {אֶתְמוֹל|etmol|yesterday}?",
"Did it rain yesterday?",
"{לֹא|lo|no, not}, {הָיָה|haya|was, it was} {חַם|cham|hot, warm}.",
"No, it was hot."
],
[
"{אֵיךְ|eich|how} {הָיָה|haya|was, it was} {בְּחֵיפָה|becheifa|in Haifa}?",
"How was it in Haifa?",
"{בַּסּוֹף|basof|in the end, at the end} {הָיָה|haya|was, it was} {כֵּיף|kef|fun}!",
"In the end it was fun!"
]
],
"s": [
[
"What did you do on the weekend?",
"{מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {בְּסוֹף|besof|at the end · בְּסוֹף שָׁבוּעַ = on the weekend} {הַשָּׁבוּעַ|hashavu'a|the week; this week}?"
],
[
"What happened?",
"{מָה|ma|what} {קָרָה|kara|happened}?"
],
[
"Did it rain?",
"{יָרַד|yarad|came down · יָרַד גֶּשֶׁם = it rained} {גֶּשֶׁם|geshem|rain}?"
]
],
"x": [
[
"Last week I worked a lot.",
"{בַּשָּׁבוּעַ|bashavu'a|in the week} {שֶׁעָבַר|she'avar|last (that passed) · בַּשָּׁבוּעַ שֶׁעָבַר = last week} {עָבַדְתִּי|avadeti|I worked} {הַרְבֵּה|harbe|a lot of, many}."
],
[
"Suddenly it rained.",
"{פִּתְאוֹם|pit'om|suddenly} {יָרַד|yarad|came down · יָרַד גֶּשֶׁם = it rained} {גֶּשֶׁם|geshem|rain}."
],
[
"We went to Haifa.",
"{נָסַעְנוּ|nasanu|we went, traveled} {לְחֵיפָה|lecheifa|to Haifa}."
],
[
"In the end it was fun.",
"{בַּסּוֹף|basof|in the end, at the end} {הָיָה|haya|was, it was} {כֵּיף|kef|fun}."
]
]
},
{
"n": 47.5,
"id": "sp47b",
"u": 7,
"t": "Before, after, while, until",
"he": "לפני, אחרי, בזמן ש, עד",
"sub": "Tell what happened first and what came next.",
"tb": [],
"cj": [],
"w": [
[
"עַד","ad",
"until · עַד מָתַי? = until when?"
],
[
"בִּזְמַן","bizman",
"during · בִּזְמַן שֶׁ = while"
],
[
"מוּזִיקָה","muzika",
"music"
]
],
"p": [
"<span class=bkin dir=rtl>{לִפְנֵי|lifnei|before; ago}</span> = before, <span class=bkin dir=rtl>{אַחֲרֵי|acharei|after}</span> = after, with a word: <span class=bkin dir=rtl>{אַחֲרֵי|acharei|after} {הָעֲבוֹדָה|ha'avoda|the work, a job}</span> = after work.",
"With a whole sentence, add <span class=bkin dir=rtl>{שֶׁ|she|that}</span>: <span class=bkin dir=rtl>{אַחֲרֵי|acharei|after} {שֶׁאָכַלְתִּי|she'achalti|that I ate}, {הָלַכְתִּי|halachti|I went} {הַבַּיְתָה|habayta|home (to home)}.</span> = After I ate, I went home.",
"<span class=bkin dir=rtl>{בִּזְמַן|bizman|during · בִּזְמַן שֶׁ = while} {שֶׁ|she|that}</span> = while: <span class=bkin dir=rtl>{בִּזְמַן|bizman|during · בִּזְמַן שֶׁ = while} {שֶׁהוּא|shehu|that he} {עָבַד|avad|he worked}, {הִיא|hi|she} {לָמְדָה|lamda|she studied}.</span> = While he worked, she studied.",
"<span class=bkin dir=rtl>{עַד|ad|until · עַד מָתַי? = until when?}</span> = until: <span class=bkin dir=rtl>{אֲנִי|ani|I} {עוֹבֵד|oved|work, works (a man)} {עַד|ad|until · עַד מָתַי? = until when?} {חָמֵשׁ|chamesh|five}.</span> = I work until five. With a sentence: <span class=bkin dir=rtl>{עַד|ad|until · עַד מָתַי? = until when?} {שֶׁ|she|that}</span>."
],
"d": [
[
"דנה",
"{מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {אֶתְמוֹל|etmol|yesterday}?",
"What did you do yesterday?"
],
[
"יוסי",
"{לִפְנֵי|lifnei|before; ago} {הָעֲבוֹדָה|ha'avoda|the work, a job} {הָלַכְתִּי|halachti|I went} {לַיָּם|layam|to the sea}.",
"Before work I went to the beach."
],
[
"דנה",
"{לִפְנֵי|lifnei|before; ago} {הָעֲבוֹדָה|ha'avoda|the work, a job}? {מָתַי|matai|when} {קַמְתָּ|kamta|you got up (to a man)}?",
"Before work? When did you get up?"
],
[
"יוסי",
"{בְּשֵׁשׁ|beshesh|at six}. {וְאַחֲרֵי|ve'acharei|and after} {שֶׁעָבַדְתִּי|she'avadeti|that I worked}, {אָכַלְתִּי|achalti|I ate} {עִם|im|with} {חֲבֵרִים|chaverim|friends}.",
"At six. And after I worked, I ate with friends."
],
[
"דנה",
"{וְבָּעֶרֶב|veba'erev|and in the evening}?",
"And in the evening?"
],
[
"יוסי",
"{רָאִיתִי|ra'iti|I saw} {סֶרֶט|seret|a movie} {עַד|ad|until · עַד מָתַי? = until when?} {שֶׁהָיִיתִי|shehayiti|that I was} {עָיֵף|ayef|tired (masculine)} {מְאוֹד|me'od|very}.",
"I watched a movie until I was very tired."
]
],
"q": [
[
"{מָה|ma|what} {יוֹסִי|yosi|Yossi} {עָשָׂה|asa|he did} {לִפְנֵי|lifnei|before; ago} {הָעֲבוֹדָה|ha'avoda|the work, a job}?",
"What did Yossi do before work?",
"{הוּא|hu|he} {הָלַךְ|halach|he went} {לַיָּם|layam|to the sea}.",
"He went to the beach."
],
[
"{מָה|ma|what} {הוּא|hu|he} {עָשָׂה|asa|he did} {אַחֲרֵי|acharei|after} {שֶׁהוּא|shehu|that he} {עָבַד|avad|he worked}?",
"What did he do after he worked?",
"{הוּא|hu|he} {אָכַל|achal|he ate} {עִם|im|with} {חֲבֵרִים|chaverim|friends}.",
"He ate with friends."
],
[
"{עַד|ad|until · עַד מָתַי? = until when?} {מָתַי|matai|when} {הוּא|hu|he} {רָאָה|ra'a|he saw} {סֶרֶט|seret|a movie}?",
"Until when did he watch a movie?",
"{עַד|ad|until · עַד מָתַי? = until when?} {שֶׁהוּא|shehu|that he} {הָיָה|haya|was, it was} {עָיֵף|ayef|tired (masculine)} {מְאוֹד|me'od|very}.",
"Until he was very tired."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, does (a man)} {לִפְנֵי|lifnei|before; ago} {הַשִּׁיעוּר|hashi'ur|the lesson}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {עוֹשָׂה|osa|do, does (a woman)} {לִפְנֵי|lifnei|before; ago} {הַשִּׁיעוּר|hashi'ur|the lesson}?",
"What do you do before the lesson?",
"{לִפְנֵי|lifnei|before; ago} {הַשִּׁיעוּר|hashi'ur|the lesson} {אֲנִי|ani|I} {שׁוֹתֶה|shote|drink, drinks (a man)} {קָפֶה|kafe|coffee}. // {לִפְנֵי|lifnei|before; ago} {הַשִּׁיעוּר|hashi'ur|the lesson} {אֲנִי|ani|I} {שׁוֹתָה|shota|drink, drinks (a woman)} {קָפֶה|kafe|coffee}.",
"Before the lesson I drink coffee."
],
[
"{מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {אַחֲרֵי|acharei|after} {הָעֲבוֹדָה|ha'avoda|the work, a job} {אֶתְמוֹל|etmol|yesterday}? // {מָה|ma|what} {עָשִׂית|asit|you did (to a woman)} {אַחֲרֵי|acharei|after} {הָעֲבוֹדָה|ha'avoda|the work, a job} {אֶתְמוֹל|etmol|yesterday}?",
"What did you do after work yesterday?",
"{אַחֲרֵי|acharei|after} {הָעֲבוֹדָה|ha'avoda|the work, a job} {הָלַכְתִּי|halachti|I went} {הַבַּיְתָה|habayta|home (to home)}.",
"After work I went home."
],
[
"{עַד|ad|until · עַד מָתַי? = until when?} {מָתַי|matai|when} {אַתָּה|ata|you (to a man)} {עוֹבֵד|oved|work, works (a man)} {הַיּוֹם|hayom|today}? // {עַד|ad|until · עַד מָתַי? = until when?} {מָתַי|matai|when} {אַתְּ|at|you (to a woman)} {עוֹבֶדֶת|ovedet|work, works (a woman)} {הַיּוֹם|hayom|today}?",
"Until when are you working today?",
"{עַד|ad|until · עַד מָתַי? = until when?} {חָמֵשׁ|chamesh|five}.",
"Until five."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, does (a man)} {בִּזְמַן|bizman|during · בִּזְמַן שֶׁ = while} {שֶׁאַתָּה|she'ata|that you (to a man)} {נוֹסֵעַ|nose'a|go, travel, goes (a man)} {בָּאוֹטוֹבּוּס|ba'otobus|in the bus}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {עוֹשָׂה|osa|do, does (a woman)} {בִּזְמַן|bizman|during · בִּזְמַן שֶׁ = while} {שֶׁאַתְּ|she'at|that you (to a woman)} {נוֹסַעַת|nosa'at|go, travel, goes (a woman)} {בָּאוֹטוֹבּוּס|ba'otobus|in the bus}?",
"What do you do while you ride the bus?",
"{אֲנִי|ani|I} {קוֹרֵא|kore|read, reads (a man)} {אוֹ|o|or} {שׁוֹמֵעַ|shome'a|hear, hears (a man)} {מוּזִיקָה|muzika|music}. // {אֲנִי|ani|I} {קוֹרֵאת|koret|read, reads (a woman)} {אוֹ|o|or} {שׁוֹמַעַת|shoma'at|hear, hears (a woman)} {מוּזִיקָה|muzika|music}.",
"I read or listen to music."
],
[
"{מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {לִפְנֵי|lifnei|before; ago} {שֶׁבָּאתָ|shebata|that you came (to a man)} {לַשִּׁיעוּר|lashi'ur|to the lesson}? // {מָה|ma|what} {עָשִׂית|asit|you did (to a woman)} {לִפְנֵי|lifnei|before; ago} {שֶׁבָּאת|shebat|that you came (to a woman)} {לַשִּׁיעוּר|lashi'ur|to the lesson}?",
"What did you do before you came to the lesson?",
"{אָכַלְתִּי|achalti|I ate} {מַשֶּׁהוּ|mashehu|something}.",
"I ate something."
]
],
"s": [
[
"What did you do after work? (to a man)",
"{מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {אַחֲרֵי|acharei|after} {הָעֲבוֹדָה|ha'avoda|the work, a job}?"
],
[
"Until when are you working? (to a man)",
"{עַד|ad|until · עַד מָתַי? = until when?} {מָתַי|matai|when} {אַתָּה|ata|you (to a man)} {עוֹבֵד|oved|work, works (a man)}?"
],
[
"What do you do before the lesson? (to a man)",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, does (a man)} {לִפְנֵי|lifnei|before; ago} {הַשִּׁיעוּר|hashi'ur|the lesson}?"
]
],
"x": [
[
"Before work I went to the beach.",
"{לִפְנֵי|lifnei|before; ago} {הָעֲבוֹדָה|ha'avoda|the work, a job} {הָלַכְתִּי|halachti|I went} {לַיָּם|layam|to the sea}."
],
[
"After I ate, I went home.",
"{אַחֲרֵי|acharei|after} {שֶׁאָכַלְתִּי|she'achalti|that I ate}, {הָלַכְתִּי|halachti|I went} {הַבַּיְתָה|habayta|home (to home)}."
],
[
"I work until five.",
"{אֲנִי|ani|I} {עוֹבֵד|oved|work, works (a man)} {עַד|ad|until · עַד מָתַי? = until when?} {חָמֵשׁ|chamesh|five}. // {אֲנִי|ani|I} {עוֹבֶדֶת|ovedet|work, works (a woman)} {עַד|ad|until · עַד מָתַי? = until when?} {חָמֵשׁ|chamesh|five}."
],
[
"While he worked, she studied.",
"{בִּזְמַן|bizman|during · בִּזְמַן שֶׁ = while} {שֶׁהוּא|shehu|that he} {עָבַד|avad|he worked}, {הִיא|hi|she} {לָמְדָה|lamda|she studied}."
]
]
},
{
"n": 48,
"id": "sp48",
"u": 7,
"t": "Unit 7 all together",
"he": "הכול ביחד",
"sub": "No new words. Tell a whole week in the past.",
"tb": [],
"cj": [],
"w": [],
"p": [
"You can now tell what happened, with every verb family you know. This lesson mixes it all."
],
"d": [
[
"מיכל",
"{דָּוִד|david|David}, {אֵיךְ|eich|how} {הָיָה|haya|was, it was} {הַשָּׁבוּעַ|hashavu'a|the week; this week} {שֶׁלְּךָ|shelcha|your, yours (to a man)}?",
"David, how was your week?"
],
[
"דוד",
"{עָבַדְתִּי|avadeti|I worked} {הַרְבֵּה|harbe|a lot of, many}, {אֲבָל|aval|but} {בְּשִׁישִׁי|beshishi|on Friday} {טִיַּלְנוּ|tiyalnu|we traveled} {בִּירוּשָׁלַיִם|birushalayim|in Jerusalem}.",
"I worked a lot, but on Friday we traveled in Jerusalem."
],
[
"מיכל",
"{מִי|mi|who} {הָיָה|haya|was, it was} {אִתְּךָ|itcha|with you (to a man)}?",
"Who was with you?"
],
[
"דוד",
"{דָּנָה|dana|Dana} {וְהַיְּלָדִים|vehayeladim|and the children}. {נִפְגַּשְׁנוּ|nifgashnu|we met} {עִם|im|with} {יוֹסִי|yosi|Yossi}, {וְאָכַלְנוּ|ve'achalnu|and we ate} {בְּמִסְעָדָה|bemis'ada|in a restaurant} {טוֹבָה|tova|good (feminine)}.",
"Dana and the kids. We met Yossi, and ate at a good restaurant."
],
[
"מיכל",
"{וְמִי|vemi|and who} {שִׁלֵּם|shilem|he paid}?",
"And who paid?"
],
[
"דוד",
"{יוֹסִי|yosi|Yossi}!",
"Yossi!"
],
[
"מיכל",
"{יוֹפִי|yofi|great!}! {וְמָתַי|vematai|and when} {חֲזַרְתֶּם|chazartem|you came back (to men, or a group)}?",
"Great! And when did you come back?"
],
[
"דוד",
"{בְּשַׁבָּת|beshabat|on Saturday} {בָּעֶרֶב|ba'erev|in the evening}. {הַיְּלָדִים|hayeladim|the children} {נִרְדְּמוּ|nirdemu|they fell asleep} {בָּאוֹטוֹ|ba'oto|in the car}.",
"On Saturday evening. The kids fell asleep in the car."
]
],
"q": [
[
"{אֵיךְ|eich|how} {הָיָה|haya|was, it was} {הַשָּׁבוּעַ|hashavu'a|the week; this week} {שֶׁל|shel|of, belonging to} {דָּוִד|david|David}?",
"How was David's week?",
"{הוּא|hu|he} {עָבַד|avad|he worked} {הַרְבֵּה|harbe|a lot of, many}.",
"He worked a lot."
],
[
"{אֵיפֹה|eifo|where} {הֵם|hem|they (men, or a group)} {טִיְּלוּ|tiylu|they traveled} {בְּשִׁישִׁי|beshishi|on Friday}?",
"Where did they travel on Friday?",
"{הֵם|hem|they (men, or a group)} {טִיְּלוּ|tiylu|they traveled} {בִּירוּשָׁלַיִם|birushalayim|in Jerusalem}.",
"They traveled in Jerusalem."
],
[
"{עִם|im|with} {מִי|mi|who} {הֵם|hem|they (men, or a group)} {נִפְגְּשׁוּ|nifgeshu|they met}?",
"Who did they meet?",
"{הֵם|hem|they (men, or a group)} {נִפְגְּשׁוּ|nifgeshu|they met} {עִם|im|with} {יוֹסִי|yosi|Yossi}.",
"They met Yossi."
],
[
"{מִי|mi|who} {שִׁלֵּם|shilem|he paid} {בַּמִּסְעָדָה|bamis'ada|in the restaurant}?",
"Who paid at the restaurant?",
"{יוֹסִי|yosi|Yossi} {שִׁלֵּם|shilem|he paid}.",
"Yossi paid."
],
[
"{מָה|ma|what} {הַיְּלָדִים|hayeladim|the children} {עָשׂוּ|asu|they did} {בָּאוֹטוֹ|ba'oto|in the car}?",
"What did the kids do in the car?",
"{הֵם|hem|they (men, or a group)} {נִרְדְּמוּ|nirdemu|they fell asleep}.",
"They fell asleep."
],
[
"{מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {אֶתְמוֹל|etmol|yesterday} {בָּעֶרֶב|ba'erev|in the evening}? // {מָה|ma|what} {עָשִׂית|asit|you did (to a woman)} {אֶתְמוֹל|etmol|yesterday} {בָּעֶרֶב|ba'erev|in the evening}?",
"What did you do yesterday evening?",
"{הִתְקַשַּׁרְתִּי|hitkasharti|I called} {לְחָבֵר|lechaver|to a friend (a man)}, {וְאַחַר|ve'achar|and after} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards} {רָאִיתִי|ra'iti|I saw} {סֶרֶט|seret|a movie}.",
"I called a friend, and then I watched a movie."
],
[
"{מָתַי|matai|when} {הִתְחַלְתָּ|hitchalta|you started (to a man)} {לַעֲבוֹד|la'avod|to work} {הַיּוֹם|hayom|today}? // {מָתַי|matai|when} {הִתְחַלְתְּ|hitchalt|you started (to a woman)} {לַעֲבוֹד|la'avod|to work} {הַיּוֹם|hayom|today}?",
"When did you start work today?",
"{הִתְחַלְתִּי|hitchalti|I started} {בְּשֶׁבַע|besheva|at seven}.",
"I started at seven."
],
[
"{אֵיפֹה|eifo|where} {הָיִיתָ|hayita|you were (to a man)} {בַּחוּפְשָׁה|bachufsha|on vacation}?",
"Where were you on vacation?",
"{הָיִיתִי|hayiti|I was} {בְּאֵילַת|be'eilat|in Eilat}.",
"I was in Eilat."
],
[
"{הָיָה|haya|was, it was} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {כֶּלֶב|kelev|a dog} {אוֹ|o|or} {חָתוּל|chatul|a cat}? // {הָיָה|haya|was, it was} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have} {כֶּלֶב|kelev|a dog} {אוֹ|o|or} {חָתוּל|chatul|a cat}?",
"Did you have a dog or a cat?",
"{הָיָה|haya|was, it was} {לִי|li|to me · יֵשׁ לִי = I have} {חָתוּל|chatul|a cat}.",
"I had a cat."
],
[
"{מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {לִפְנֵי|lifnei|before; ago} {הַשִּׁיעוּר|hashi'ur|the lesson}? // {מָה|ma|what} {עָשִׂית|asit|you did (to a woman)} {לִפְנֵי|lifnei|before; ago} {הַשִּׁיעוּר|hashi'ur|the lesson}?",
"What did you do before the lesson?",
"{שָׁתִיתִי|shatiti|I drank} {כּוֹס|kos|a cup, a glass · כּוֹס קָפֶה = a cup of coffee} {קָפֶה|kafe|coffee}.",
"I drank a cup of coffee."
],
[
"{עַד|ad|until · עַד מָתַי? = until when?} {מָתַי|matai|when} {עָבַדְתָּ|avadeta|you worked (to a man)} {אֶתְמוֹל|etmol|yesterday}? // {עַד|ad|until · עַד מָתַי? = until when?} {מָתַי|matai|when} {עָבַדְתְּ|avadet|you worked (to a woman)} {אֶתְמוֹל|etmol|yesterday}?",
"Until when did you work yesterday?",
"{עַד|ad|until · עַד מָתַי? = until when?} {שֵׁשׁ|shesh|six}.",
"Until six."
],
[
"{הָיְתָה|hayta|she was} {לָכֶם|lachem|to you (to men, or a group) · יֵשׁ לָכֶם = you have} {בְּעָיָה|be'aya|a problem} {בַּחוּפְשָׁה|bachufsha|on vacation}?",
"Did you (all) have a problem on vacation?",
"{לֹא|lo|no, not}, {הָיָה|haya|was, it was} {לָנוּ|lanu|to us · יֵשׁ לָנוּ = we have} {מַזָּל|mazal|luck · מַזָּל טוֹב = congratulations}!",
"No, we were lucky!"
]
],
"s": [
[
"How was your week?",
"{אֵיךְ|eich|how} {הָיָה|haya|was, it was} {הַשָּׁבוּעַ|hashavu'a|the week; this week} {שֶׁלְּךָ|shelcha|your, yours (to a man)}?"
],
[
"Who was with you?",
"{מִי|mi|who} {הָיָה|haya|was, it was} {אִתְּךָ|itcha|with you (to a man)}?"
],
[
"When did you come back?",
"{מָתַי|matai|when} {חָזַרְתָּ|chazarta|you came back (to a man)}?"
],
[
"Who paid?",
"{מִי|mi|who} {שִׁלֵּם|shilem|he paid}?"
]
],
"x": [
[
"I worked a lot this week.",
"{הַשָּׁבוּעַ|hashavu'a|the week; this week} {עָבַדְתִּי|avadeti|I worked} {הַרְבֵּה|harbe|a lot of, many}."
],
[
"We met at a good restaurant.",
"{נִפְגַּשְׁנוּ|nifgashnu|we met} {בְּמִסְעָדָה|bemis'ada|in a restaurant} {טוֹבָה|tova|good (feminine)}."
],
[
"The children fell asleep.",
"{הַיְּלָדִים|hayeladim|the children} {נִרְדְּמוּ|nirdemu|they fell asleep}."
],
[
"I called twice.",
"{הִתְקַשַּׁרְתִּי|hitkasharti|I called} {פַּעֲמַיִם|pa'amayim|twice}."
],
[
"Last year we lived in Haifa.",
"{בַּשָּׁנָה|bashana|in the year} {שֶׁעָבְרָה|she'avra|last (that passed, feminine) · בַּשָּׁנָה שֶׁעָבְרָה = last year} {גַּרְנוּ|garnu|we lived} {בְּחֵיפָה|becheifa|in Haifa}."
],
[
"After work I went home.",
"{אַחֲרֵי|acharei|after} {הָעֲבוֹדָה|ha'avoda|the work, a job} {הָלַכְתִּי|halachti|I went} {הַבַּיְתָה|habayta|home (to home)}."
],
[
"I didn't have time yesterday.",
"{לֹא|lo|no, not} {הָיָה|haya|was, it was} {לִי|li|to me · יֵשׁ לִי = I have} {זְמַן|zman|time} {אֶתְמוֹל|etmol|yesterday}."
]
]
},
{
"n": 49,
"id": "sp49",
"u": 8,
"t": "What are you going to do?",
"he": "מה אתה הולך לעשות?",
"sub": "Talk about tomorrow and next week, and the future of “to be”.",
"tb": [
{
"inf": "{לִהְיוֹת|lihyot|to be}",
"root": "future",
"f": [
"{אֶהְיֶה|ehye|I will be}",
"{תִּהְיֶה|tihye|you will be (to a man)}",
"{תִּהְיִי|tihyi|you will be (to a woman)}",
"{יִהְיֶה|yihye|will be, it will be}",
"{תִּהְיֶה|tihye|she will be}",
"{נִהְיֶה|nihye|we will be}",
"{תִּהְיוּ|tihyu|you will be (to a group)}",
"{תִּהְיוּ|tihyu|you will be (to a group)}",
"{יִהְיוּ|yihyu|they will be}",
"{יִהְיוּ|yihyu|they will be}"
],
"k": "x"
}
],
"cj": [
[
"{לִהְיוֹת|lihyot|to be} · {אֲנִי|ani|I}",
"{אֶהְיֶה|ehye|I will be}"
],
[
"{לִהְיוֹת|lihyot|to be} · {אֲנַחְנוּ|anachnu|we}",
"{נִהְיֶה|nihye|we will be}"
],
[
"{לִהְיוֹת|lihyot|to be} · {אַתְּ|at|you (to a woman)}",
"{תִּהְיִי|tihyi|you will be (to a woman)}"
],
[
"{לִהְיוֹת|lihyot|to be} · {הֵם|hem|they (men, or a group)}",
"{יִהְיוּ|yihyu|they will be}"
]
],
"w": [
[
"בְּעוֹד","be'od",
"in (… from now) · בְּעוֹד שָׁבוּעַ = in a week"
],
[
"יוֹמַיִם","yomayim",
"two days"
],
[
"צָפוֹן","tsafon",
"the north"
]
],
"p": [
"The easy way to talk about the future: <span class=bkin dir=rtl>{הוֹלֵךְ|holech|go, goes (a man)}</span> + to-form: <span class=bkin dir=rtl>{אֲנִי|ani|I} {הוֹלֵךְ|holech|go, goes (a man)} {לִלְמוֹד|lilmod|to learn, to study}.</span> = I'm going to study.",
"<i>To be</i> in the future: <span class=bkin dir=rtl>{אֶהְיֶה|ehye|I will be}</span> = I'll be, <span class=bkin dir=rtl>{יִהְיֶה|yihye|will be, it will be}</span> = it will be. <span class=bkin dir=rtl>{יִהְיֶה|yihye|will be, it will be} {לִי|li|to me · יֵשׁ לִי = I have}</span> = I'll have.",
"<span class=bkin dir=rtl>{בְּעוֹד|be'od|in (… from now) · בְּעוֹד שָׁבוּעַ = in a week}</span> + a time = in (… from now): <span class=bkin dir=rtl>{בְּעוֹד|be'od|in (… from now) · בְּעוֹד שָׁבוּעַ = in a week} {שָׁבוּעַ|shavu'a|a week}</span> = in a week. <span class=bkin dir=rtl>{יוֹמַיִם|yomayim|two days}</span> = two days."
],
"d": [
[
"מיכל",
"{דָּוִד|david|David}, {מָה|ma|what} {אַתָּה|ata|you (to a man)} {הוֹלֵךְ|holech|go, goes (a man)} {לַעֲשׂוֹת|la'asot|to do} {בַּחוּפְשָׁה|bachufsha|on vacation}?",
"David, what are you going to do on vacation?"
],
[
"דוד",
"{אֲנִי|ani|I} {הוֹלֵךְ|holech|go, goes (a man)} {לְטַיֵּל|letayel|to go out and about; to travel, to take a trip} {בַּצָּפוֹן|batsafon|in the north}.",
"I'm going to travel in the north."
],
[
"מיכל",
"{כַּמָּה|kama|how many, how much} {זְמַן|zman|time} {תִּהְיֶה|tihye|you will be (to a man)} {שָׁם|sham|there}?",
"How long will you be there?"
],
[
"דוד",
"{אֶהְיֶה|ehye|I will be} {שָׁם|sham|there} {שָׁבוּעַ|shavu'a|a week}. {אֲנַחְנוּ|anachnu|we} {נוֹסְעִים|nos'im|go, travel (men, or a group)} {בְּעוֹד|be'od|in (… from now) · בְּעוֹד שָׁבוּעַ = in a week} {יוֹמַיִם|yomayim|two days}.",
"I'll be there a week. We're leaving in two days."
],
[
"מיכל",
"{יִהְיֶה|yihye|will be, it will be} {קַר|kar|cold}?",
"Will it be cold?"
],
[
"דוד",
"{אוּלַי|ulai|maybe}. {אֲבָל|aval|but} {יִהְיֶה|yihye|will be, it will be} {יָפֶה|yafe|beautiful, nice (masculine)}!",
"Maybe. But it will be beautiful!"
]
],
"q": [
[
"{מָה|ma|what} {דָּוִד|david|David} {הוֹלֵךְ|holech|go, goes (a man)} {לַעֲשׂוֹת|la'asot|to do} {בַּחוּפְשָׁה|bachufsha|on vacation}?",
"What is David going to do on vacation?",
"{הוּא|hu|he} {הוֹלֵךְ|holech|go, goes (a man)} {לְטַיֵּל|letayel|to go out and about; to travel, to take a trip} {בַּצָּפוֹן|batsafon|in the north}.",
"He's going to travel in the north."
],
[
"{כַּמָּה|kama|how many, how much} {זְמַן|zman|time} {הוּא|hu|he} {יִהְיֶה|yihye|will be, it will be} {שָׁם|sham|there}?",
"How long will he be there?",
"{שָׁבוּעַ|shavu'a|a week}.",
"A week."
],
[
"{מָתַי|matai|when} {הֵם|hem|they (men, or a group)} {נוֹסְעִים|nos'im|go, travel (men, or a group)}?",
"When are they leaving?",
"{בְּעוֹד|be'od|in (… from now) · בְּעוֹד שָׁבוּעַ = in a week} {יוֹמַיִם|yomayim|two days}.",
"In two days."
],
[
"{יִהְיֶה|yihye|will be, it will be} {קַר|kar|cold} {בַּצָּפוֹן|batsafon|in the north}?",
"Will it be cold in the north?",
"{אוּלַי|ulai|maybe}, {אֲבָל|aval|but} {יִהְיֶה|yihye|will be, it will be} {יָפֶה|yafe|beautiful, nice (masculine)}.",
"Maybe, but it will be beautiful."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {הוֹלֵךְ|holech|go, goes (a man)} {לַעֲשׂוֹת|la'asot|to do} {מָחָר|machar|tomorrow}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {הוֹלֶכֶת|holechet|go, goes (a woman)} {לַעֲשׂוֹת|la'asot|to do} {מָחָר|machar|tomorrow}?",
"What are you going to do tomorrow?",
"{מָחָר|machar|tomorrow} {אֲנִי|ani|I} {הוֹלֵךְ|holech|go, goes (a man)} {לַעֲבוֹד|la'avod|to work}. // {מָחָר|machar|tomorrow} {אֲנִי|ani|I} {הוֹלֶכֶת|holechet|go, goes (a woman)} {לַעֲבוֹד|la'avod|to work}.",
"Tomorrow I'm going to work."
],
[
"{אֵיפֹה|eifo|where} {תִּהְיֶה|tihye|you will be (to a man)} {בְּשַׁבָּת|beshabat|on Saturday}? // {אֵיפֹה|eifo|where} {תִּהְיִי|tihyi|you will be (to a woman)} {בְּשַׁבָּת|beshabat|on Saturday}?",
"Where will you be on Saturday?",
"{אֶהְיֶה|ehye|I will be} {בַּבַּיִת|babayit|at home}.",
"I'll be at home."
],
[
"{יִהְיֶה|yihye|will be, it will be} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {זְמַן|zman|time} {מָחָר|machar|tomorrow}? // {יִהְיֶה|yihye|will be, it will be} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have} {זְמַן|zman|time} {מָחָר|machar|tomorrow}?",
"Will you have time tomorrow?",
"{כֵּן|ken|yes}, {יִהְיֶה|yihye|will be, it will be} {לִי|li|to me · יֵשׁ לִי = I have} {זְמַן|zman|time} {בָּעֶרֶב|ba'erev|in the evening}.",
"Yes, I'll have time in the evening."
],
[
"{אֵיפֹה|eifo|where} {תִּהְיוּ|tihyu|you will be (to a group)} {בַּחוּפְשָׁה|bachufsha|on vacation}?",
"Where will you (all) be on vacation?",
"{נִהְיֶה|nihye|we will be} {בְּאֵילַת|be'eilat|in Eilat}.",
"We'll be in Eilat."
]
],
"s": [
[
"What are you going to do tomorrow?",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {הוֹלֵךְ|holech|go, goes (a man)} {לַעֲשׂוֹת|la'asot|to do} {מָחָר|machar|tomorrow}?"
],
[
"Where will you be on Saturday?",
"{אֵיפֹה|eifo|where} {תִּהְיֶה|tihye|you will be (to a man)} {בְּשַׁבָּת|beshabat|on Saturday}?"
],
[
"Will you have time?",
"{יִהְיֶה|yihye|will be, it will be} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {זְמַן|zman|time}?"
]
],
"x": [
[
"I'm going to study in the evening.",
"{אֲנִי|ani|I} {הוֹלֵךְ|holech|go, goes (a man)} {לִלְמוֹד|lilmod|to learn, to study} {בָּעֶרֶב|ba'erev|in the evening}. // {אֲנִי|ani|I} {הוֹלֶכֶת|holechet|go, goes (a woman)} {לִלְמוֹד|lilmod|to learn, to study} {בָּעֶרֶב|ba'erev|in the evening}."
],
[
"We'll be in Haifa in two days.",
"{נִהְיֶה|nihye|we will be} {בְּחֵיפָה|becheifa|in Haifa} {בְּעוֹד|be'od|in (… from now) · בְּעוֹד שָׁבוּעַ = in a week} {יוֹמַיִם|yomayim|two days}."
],
[
"It will be fun!",
"{יִהְיֶה|yihye|will be, it will be} {כֵּיף|kef|fun}!"
],
[
"I'll be at home.",
"{אֶהְיֶה|ehye|I will be} {בַּבַּיִת|babayit|at home}."
],
[
"She'll be at work.",
"{הִיא|hi|she} {תִּהְיֶה|tihye|she will be} {בָּעֲבוֹדָה|ba'avoda|at work}."
]
]
},
{
"n": 50,
"id": "sp50",
"u": 8,
"t": "The future: the לומד family",
"he": "אכתוב, אגמור, אפגוש",
"sub": "A letter in front tells who. Learn four letters, and you have the future.",
"tb": [
{
"inf": "{לִכְתּוֹב|lichtov|to write}",
"root": "future",
"f": [
"{אֶכְתּוֹב|echtov|I will write}",
"{תִּכְתּוֹב|tichtov|you will write (to a man)}",
"{תִּכְתְּבִי|tichtevi|you will write (to a woman)}",
"{יִכְתּוֹב|yichtov|he will write}",
"{תִּכְתּוֹב|tichtov|she will write}",
"{נִכְתּוֹב|nichtov|we will write}",
"{תִּכְתְּבוּ|tichtevu|you will write (to a group)}",
"{תִּכְתְּבוּ|tichtevu|you will write (to a group)}",
"{יִכְתְּבוּ|yichtevu|they will write}",
"{יִכְתְּבוּ|yichtevu|they will write}"
],
"k": "x"
}
],
"cj": [
[
"{לִגְמוֹר|ligmor|to finish} · {אֲנִי|ani|I}",
"{אֶגְמוֹר|egmor|I will finish}"
],
[
"{לִגְמוֹר|ligmor|to finish} · {אֲנַחְנוּ|anachnu|we}",
"{נִגְמוֹר|nigmor|we will finish}"
],
[
"{לִפְגּוֹשׁ|lifgosh|to meet (someone)} · {הוּא|hu|he}",
"{הוּא|hu|he} {יִפְגּוֹשׁ|yifgosh|he will meet}"
],
[
"{לִפְגּוֹשׁ|lifgosh|to meet (someone)} · {אַתְּ|at|you (to a woman)}",
"{תִּפְגְּשִׁי|tifgeshi|you will meet (to a woman)}"
],
[
"{לִזְכּוֹר|lizkor|to remember} · {אַתָּה|ata|you (to a man)}",
"{תִּזְכּוֹר|tizkor|you will remember (to a man)}"
],
[
"{לִזְכּוֹר|lizkor|to remember} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {יִזְכְּרוּ|yizkeru|they will remember}"
],
[
"{לִכְתּוֹב|lichtov|to write} · {אַתֶּם|atem|you (to men, or a group)}",
"{תִּכְתְּבוּ|tichtevu|you will write (to a group)}"
],
[
"{לִכְתּוֹב|lichtov|to write} · {הִיא|hi|she}",
"{הִיא|hi|she} {תִּכְתּוֹב|tichtov|she will write}"
]
],
"w": [
[
"לִגְמוֹר","ligmor",
"to finish"
],
[
"לִפְגּוֹשׁ","lifgosh",
"to meet (someone)"
],
[
"לִזְכּוֹר","lizkor",
"to remember"
],
[
"מִלִּים","milim",
"words"
]
],
"p": [
"The future puts a letter in front: <b>e-</b> I <span class=bkin dir=rtl>{אֶכְתּוֹב|echtov|I will write}</span> · <b>ti-</b> you, and she <span class=bkin dir=rtl>{תִּכְתּוֹב|tichtov|you will write (to a man)}</span> · <b>yi-</b> he <span class=bkin dir=rtl>{יִכְתּוֹב|yichtov|he will write}</span> · <b>ni-</b> we <span class=bkin dir=rtl>{נִכְתּוֹב|nichtov|we will write}</span>.",
"A woman adds <b>-i</b>: <span class=bkin dir=rtl>{תִּכְתְּבִי|tichtevi|you will write (to a woman)}</span>. More than one adds <b>-u</b>: <span class=bkin dir=rtl>{תִּכְתְּבוּ|tichtevu|you will write (to a group)}</span>, <span class=bkin dir=rtl>{יִכְתְּבוּ|yichtevu|they will write}</span>.",
"<b>You</b> (to a man) and <b>she</b> look the same: <span class=bkin dir=rtl>{אַתָּה|ata|you (to a man)} {תִּכְתּוֹב|tichtov|you will write (to a man)}</span>, <span class=bkin dir=rtl>{הִיא|hi|she} {תִּכְתּוֹב|tichtov|she will write}</span>. The pronoun tells you who.",
"Some everyday verbs sound a little different. Learn them as they are: <span class=bkin dir=rtl>{אֵלֵךְ|elech|I'll go}</span> = I'll go, <span class=bkin dir=rtl>{נֵלֵךְ|nelech|we'll go; let's go}</span> = we'll go, let's go, <span class=bkin dir=rtl>{אֶלְמַד|elmad|I'll learn}</span> = I'll learn, <span class=bkin dir=rtl>{אוֹכַל|ochal|I'll eat}</span> = I'll eat, <span class=bkin dir=rtl>{אֶעֱבוֹד|e'evod|I'll work}</span> = I'll work."
],
"d": [
[
"מיכל",
"{דָּנָה|dana|Dana}, {מָתַי|matai|when} {תִּגְמְרִי|tigmeri|you will finish (to a woman)} {לַעֲבוֹד|la'avod|to work} {הַיּוֹם|hayom|today}?",
"Dana, when will you finish work today?"
],
[
"דנה",
"{אֶגְמוֹר|egmor|I will finish} {בְּחָמֵשׁ|bechamesh|at five}. {לָמָּה|lama|why}?",
"I'll finish at five. Why?"
],
[
"מיכל",
"{אֲנִי|ani|I} {אֶפְגּוֹשׁ|efgosh|I will meet} {אֶת|et|(marks a definite object; not translated)} {יוֹסִי|yosi|Yossi} {בְּשֵׁשׁ|beshesh|at six}. {אַתְּ|at|you (to a woman)} {רוֹצָה|rotsa|want, wants (a woman)} {לָבוֹא|lavo|to come}?",
"I'm meeting Yossi at six. Do you want to come?"
],
[
"דנה",
"{כֵּן|ken|yes}! {נֵלֵךְ|nelech|we'll go; let's go} {בְּיַחַד|beyachad|together}. {לְאָן|le'an|where to}?",
"Yes! We'll go together. Where to?"
],
[
"מיכל",
"{לַמִּסְעָדָה|lamis'ada|to the restaurant} {לְיַד|leyad|near, next to} {הַתַּחֲנָה|hatachana|the station, a stop}. {נֹאכַל|nochal|we'll eat} {שָׁם|sham|there}.",
"To the restaurant next to the station. We'll eat there."
],
[
"דנה",
"{מְצוּיָּן|metsuyan|excellent, great}. {אֲנִי|ani|I} {אֶכְתּוֹב|echtov|I will write} {לְיוֹסִי|leyosi|to Yossi} {שֶׁאֲנִי|she'ani|that I} {בָּאָה|ba'a|come, comes (a woman)}.",
"Great. I'll write Yossi that I'm coming."
]
],
"q": [
[
"{מָתַי|matai|when} {דָּנָה|dana|Dana} {תִּגְמוֹר|tigmor|she will finish} {לַעֲבוֹד|la'avod|to work}?",
"When will Dana finish work?",
"{הִיא|hi|she} {תִּגְמוֹר|tigmor|she will finish} {בְּחָמֵשׁ|bechamesh|at five}.",
"She'll finish at five."
],
[
"{אֶת|et|(marks a definite object; not translated)} {מִי|mi|who} {מִיכַל|michal|Michal} {תִּפְגּוֹשׁ|tifgosh|she will meet}?",
"Who will Michal meet?",
"{הִיא|hi|she} {תִּפְגּוֹשׁ|tifgosh|she will meet} {אֶת|et|(marks a definite object; not translated)} {יוֹסִי|yosi|Yossi}.",
"She'll meet Yossi."
],
[
"{לְאָן|le'an|where to} {הֵן|hen|they (women)} {יֵלְכוּ|yelchu|they'll go}?",
"Where will they go?",
"{לַמִּסְעָדָה|lamis'ada|to the restaurant} {לְיַד|leyad|near, next to} {הַתַּחֲנָה|hatachana|the station, a stop}.",
"To the restaurant next to the station."
],
[
"{מָה|ma|what} {דָּנָה|dana|Dana} {תִּכְתּוֹב|tichtov|she will write} {לְיוֹסִי|leyosi|to Yossi}?",
"What will Dana write to Yossi?",
"{שֶׁהִיא|shehi|that she} {בָּאָה|ba'a|come, comes (a woman)}.",
"That she's coming."
],
[
"{מָתַי|matai|when} {תִּגְמוֹר|tigmor|you will finish (to a man)} {לַעֲבוֹד|la'avod|to work} {מָחָר|machar|tomorrow}? // {מָתַי|matai|when} {תִּגְמְרִי|tigmeri|you will finish (to a woman)} {לַעֲבוֹד|la'avod|to work} {מָחָר|machar|tomorrow}?",
"When will you finish work tomorrow?",
"{אֶגְמוֹר|egmor|I will finish} {בְּשֵׁשׁ|beshesh|at six}.",
"I'll finish at six."
],
[
"{אֶת|et|(marks a definite object; not translated)} {מִי|mi|who} {תִּפְגּוֹשׁ|tifgosh|you will meet (to a man)} {בְּסוֹף|besof|at the end · בְּסוֹף שָׁבוּעַ = on the weekend} {הַשָּׁבוּעַ|hashavu'a|the week; this week}? // {אֶת|et|(marks a definite object; not translated)} {מִי|mi|who} {תִּפְגְּשִׁי|tifgeshi|you will meet (to a woman)} {בְּסוֹף|besof|at the end · בְּסוֹף שָׁבוּעַ = on the weekend} {הַשָּׁבוּעַ|hashavu'a|the week; this week}?",
"Who will you meet on the weekend?",
"{אֶפְגּוֹשׁ|efgosh|I will meet} {חֲבֵרִים|chaverim|friends}.",
"I'll meet friends."
],
[
"{תִּזְכּוֹר|tizkor|you will remember (to a man)} {אֶת|et|(marks a definite object; not translated)} {הַמִּלִּים|hamilim|the words} {הַחֲדָשׁוֹת|hachadashot|the new (feminine plural)}? // {תִּזְכְּרִי|tizkeri|you will remember (to a woman)} {אֶת|et|(marks a definite object; not translated)} {הַמִּלִּים|hamilim|the words} {הַחֲדָשׁוֹת|hachadashot|the new (feminine plural)}?",
"Will you remember the new words?",
"{כֵּן|ken|yes}, {אֶזְכּוֹר|ezkor|I will remember}!",
"Yes, I'll remember!"
],
[
"{לְאָן|le'an|where to} {נֵלֵךְ|nelech|we'll go; let's go} {אַחֲרֵי|acharei|after} {הַשִּׁיעוּר|hashi'ur|the lesson}?",
"Where shall we go after the lesson?",
"{נֵלֵךְ|nelech|we'll go; let's go} {לַפַּארְק|lapark|to the park}.",
"Let's go to the park."
]
],
"s": [
[
"When will you finish?",
"{מָתַי|matai|when} {תִּגְמוֹר|tigmor|you will finish (to a man)}?"
],
[
"Who will you meet?",
"{אֶת|et|(marks a definite object; not translated)} {מִי|mi|who} {תִּפְגּוֹשׁ|tifgosh|you will meet (to a man)}?"
],
[
"Will you remember?",
"{תִּזְכּוֹר|tizkor|you will remember (to a man)}?"
]
],
"x": [
[
"I'll write you a message.",
"{אֲנִי|ani|I} {אֶכְתּוֹב|echtov|I will write} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {הוֹדָעָה|hoda'a|a message}. // {אֲנִי|ani|I} {אֶכְתּוֹב|echtov|I will write} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have} {הוֹדָעָה|hoda'a|a message}."
],
[
"We'll go together.",
"{נֵלֵךְ|nelech|we'll go; let's go} {בְּיַחַד|beyachad|together}."
],
[
"I'll finish at five.",
"{אֶגְמוֹר|egmor|I will finish} {בְּחָמֵשׁ|bechamesh|at five}."
],
[
"I'll remember!",
"{אֶזְכּוֹר|ezkor|I will remember}!"
],
[
"Tomorrow I'll work, and in the evening I'll learn Hebrew.",
"{מָחָר|machar|tomorrow} {אֶעֱבוֹד|e'evod|I'll work}, {וְבָּעֶרֶב|veba'erev|and in the evening} {אֶלְמַד|elmad|I'll learn} {עִבְרִית|ivrit|Hebrew}."
]
]
},
{
"n": 51,
"id": "sp51",
"u": 8,
"t": "The future: the גר and רוצה families",
"he": "אבוא, אקום, ארצה",
"sub": "The same front letters, with the family's own sound.",
"tb": [
{
"inf": "{לָבוֹא|lavo|to come}",
"root": "future",
"f": [
"{אָבוֹא|avo|I will come}",
"{תָּבוֹא|tavo|you will come (to a man)}",
"{תָּבוֹאִי|tavo'i|you will come (to a woman)}",
"{יָבוֹא|yavo|he will come}",
"{תָּבוֹא|tavo|she will come}",
"{נָבוֹא|navo|we will come}",
"{תָּבוֹאוּ|tavo'u|you will come (to a group)}",
"{תָּבוֹאוּ|tavo'u|you will come (to a group)}",
"{יָבוֹאוּ|yavo'u|they will come}",
"{יָבוֹאוּ|yavo'u|they will come}"
],
"k": "x"
},
{
"inf": "{לִרְצוֹת|lirtsot|to want}",
"root": "future",
"f": [
"{אֶרְצֶה|ertse|I will want}",
"{תִּרְצֶה|tirtse|you will want (to a man)}",
"{תִּרְצִי|tirtsi|you will want (to a woman)}",
"{יִרְצֶה|yirtse|he will want}",
"{תִּרְצֶה|tirtse|she will want}",
"{נִרְצֶה|nirtse|we will want}",
"{תִּרְצוּ|tirtsu|you will want (to a group)}",
"{תִּרְצוּ|tirtsu|you will want (to a group)}",
"{יִרְצוּ|yirtsu|they will want}",
"{יִרְצוּ|yirtsu|they will want}"
],
"k": "x"
}
],
"cj": [
[
"{לָקוּם|lakum|to get up} · {אֲנִי|ani|I}",
"{אָקוּם|akum|I will get up}"
],
[
"{לָקוּם|lakum|to get up} · {אַתְּ|at|you (to a woman)}",
"{תָּקוּמִי|takumi|you will get up (to a woman)}"
],
[
"{לָגוּר|lagur|to live} · {אֲנַחְנוּ|anachnu|we}",
"{נָגוּר|nagur|we will live}"
],
[
"{לָטוּס|latus|to fly} · {הוּא|hu|he}",
"{הוּא|hu|he} {יָטוּס|yatus|he will fly}"
],
[
"{לִשְׁתּוֹת|lishtot|to drink} · {אֲנִי|ani|I}",
"{אֶשְׁתֶּה|eshte|I will drink}"
],
[
"{לִקְנוֹת|liknot|to buy} · {אַתָּה|ata|you (to a man)}",
"{תִּקְנֶה|tikne|you will buy (to a man)}"
],
[
"{לַעֲשׂוֹת|la'asot|to do} · {אַתְּ|at|you (to a woman)}",
"{תַּעֲשִׂי|ta'asi|you will do (to a woman)}"
],
[
"{לַעֲשׂוֹת|la'asot|to do} · {אֲנַחְנוּ|anachnu|we}",
"{נַעֲשֶׂה|na'ase|we will do}"
],
[
"{לִרְצוֹת|lirtsot|to want} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {יִרְצוּ|yirtsu|they will want}"
]
],
"w": [
[
"קַיִץ","kayits",
"summer"
],
[
"חוֹדֶשׁ","chodesh",
"a month"
],
[
"לְבַקֵּר","levaker",
"to visit"
]
],
"p": [
"The גר family: <b>a-</b> in front, and the ו stays: <span class=bkin dir=rtl>{אָגוּר|agur|I will live}</span>, <span class=bkin dir=rtl>{אָקוּם|akum|I will get up}</span>, <span class=bkin dir=rtl>{אָבוֹא|avo|I will come}</span>. You: <span class=bkin dir=rtl>{תָּבוֹא|tavo|you will come (to a man)}</span>, <span class=bkin dir=rtl>{תָּבוֹאִי|tavo'i|you will come (to a woman)}</span>. We: <span class=bkin dir=rtl>{נָבוֹא|navo|we will come}</span>.",
"The רוצה family ends in <b>-e</b>: <span class=bkin dir=rtl>{אֶרְצֶה|ertse|I will want}</span>, <span class=bkin dir=rtl>{אֶקְנֶה|ekne|I will buy}</span>, <span class=bkin dir=rtl>{אֶעֱשֶׂה|e'ese|I will do}</span>. A woman: <b>-i</b>: <span class=bkin dir=rtl>{תִּרְצִי|tirtsi|you will want (to a woman)}</span>, <span class=bkin dir=rtl>{תַּעֲשִׂי|ta'asi|you will do (to a woman)}</span>. More than one: <b>-u</b>: <span class=bkin dir=rtl>{תִּרְצוּ|tirtsu|you will want (to a group)}</span>.",
"<span class=bkin dir=rtl>{נִרְאֶה|nir'e|we'll see}</span> = we'll see. Israelis say it when they're not sure yet!",
"<span class=bkin dir=rtl>{מָה|ma|what} {תַּעֲשֶׂה|ta'ase|you will do (to a man)}?</span> = What will you do? One of the most useful future questions."
],
"d": [
[
"יוסי",
"{דָּנָה|dana|Dana}, {מָה|ma|what} {תַּעֲשִׂי|ta'asi|you will do (to a woman)} {בַּקַּיִץ|bakayits|in the summer}?",
"Dana, what will you do in the summer?"
],
[
"דנה",
"{אָטוּס|atus|I will fly} {לְאַנְגְלִיָּה|le'angliya|to England}, {לַמִּשְׁפָּחָה|lamishpacha|to the family} {שֶׁלִּי|sheli|my, mine}.",
"I'll fly to England, to my family."
],
[
"יוסי",
"{כַּמָּה|kama|how many, how much} {זְמַן|zman|time} {תִּהְיִי|tihyi|you will be (to a woman)} {שָׁם|sham|there}?",
"How long will you be there?"
],
[
"דנה",
"{חוֹדֶשׁ|chodesh|a month}.",
"A month."
],
[
"יוסי",
"{אָבוֹא|avo|I will come} {לְבַקֵּר|levaker|to visit} {אוֹתָךְ|otach|you (to a woman)}!",
"I'll come to visit you!"
],
[
"דנה",
"{נִרְאֶה|nir'e|we'll see}! {אֲבָל|aval|but} {אֶקְנֶה|ekne|I will buy} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {מַשֶּׁהוּ|mashehu|something} {מִלּוֹנְדוֹן|milondon|from London}.",
"We'll see! But I'll buy you something from London."
]
],
"q": [
[
"{מָה|ma|what} {דָּנָה|dana|Dana} {תַּעֲשֶׂה|ta'ase|she will do} {בַּקַּיִץ|bakayits|in the summer}?",
"What will Dana do in the summer?",
"{הִיא|hi|she} {תָּטוּס|tatus|she will fly} {לְאַנְגְלִיָּה|le'angliya|to England}.",
"She'll fly to England."
],
[
"{כַּמָּה|kama|how many, how much} {זְמַן|zman|time} {הִיא|hi|she} {תִּהְיֶה|tihye|she will be} {שָׁם|sham|there}?",
"How long will she be there?",
"{חוֹדֶשׁ|chodesh|a month}.",
"A month."
],
[
"{מִי|mi|who} {יָבוֹא|yavo|he will come} {לְבַקֵּר|levaker|to visit} {אוֹתָהּ|ota|her, it}?",
"Who will come to visit her?",
"{יוֹסִי|yosi|Yossi}.",
"Yossi."
],
[
"{מָה|ma|what} {דָּנָה|dana|Dana} {תִּקְנֶה|tikne|she will buy} {לְיוֹסִי|leyosi|to Yossi}?",
"What will Dana buy for Yossi?",
"{מַשֶּׁהוּ|mashehu|something} {מִלּוֹנְדוֹן|milondon|from London}.",
"Something from London."
],
[
"{מָה|ma|what} {תַּעֲשֶׂה|ta'ase|you will do (to a man)} {בַּקַּיִץ|bakayits|in the summer}? // {מָה|ma|what} {תַּעֲשִׂי|ta'asi|you will do (to a woman)} {בַּקַּיִץ|bakayits|in the summer}?",
"What will you do in the summer?",
"{אָטוּס|atus|I will fly} {לְיִשְׂרָאֵל|leyisra'el|to Israel}!",
"I'll fly to Israel!"
],
[
"{מָתַי|matai|when} {תָּקוּם|takum|you will get up (to a man)} {מָחָר|machar|tomorrow}? // {מָתַי|matai|when} {תָּקוּמִי|takumi|you will get up (to a woman)} {מָחָר|machar|tomorrow}?",
"When will you get up tomorrow?",
"{אָקוּם|akum|I will get up} {בְּשֶׁבַע|besheva|at seven}.",
"I'll get up at seven."
],
[
"{מָה|ma|what} {תִּשְׁתֶּה|tishte|you will drink (to a man)}? // {מָה|ma|what} {תִּשְׁתִּי|tishti|you will drink (to a woman)}?",
"What will you drink?",
"{אֶשְׁתֶּה|eshte|I will drink} {תֵּה|te|tea}, {תּוֹדָה|toda|thank you, thanks}.",
"I'll have tea, thanks."
],
[
"{תָּבוֹאוּ|tavo'u|you will come (to a group)} {מָחָר|machar|tomorrow}?",
"Will you (all) come tomorrow?",
"{כֵּן|ken|yes}, {נָבוֹא|navo|we will come} {בָּעֶרֶב|ba'erev|in the evening}.",
"Yes, we'll come in the evening."
]
],
"s": [
[
"What will you do in the summer?",
"{מָה|ma|what} {תַּעֲשֶׂה|ta'ase|you will do (to a man)} {בַּקַּיִץ|bakayits|in the summer}?"
],
[
"What will you drink?",
"{מָה|ma|what} {תִּשְׁתֶּה|tishte|you will drink (to a man)}?"
],
[
"Will you come tomorrow?",
"{תָּבוֹא|tavo|you will come (to a man)} {מָחָר|machar|tomorrow}?"
]
],
"x": [
[
"I'll come at eight.",
"{אָבוֹא|avo|I will come} {בִּשְׁמוֹנֶה|bishmone|at eight}."
],
[
"We'll see!",
"{נִרְאֶה|nir'e|we'll see}!"
],
[
"I'll buy bread.",
"{אֶקְנֶה|ekne|I will buy} {לֶחֶם|lechem|bread}."
],
[
"They'll live in Haifa.",
"{הֵם|hem|they (men, or a group)} {יָגוּרוּ|yaguru|they will live} {בְּחֵיפָה|becheifa|in Haifa}."
],
[
"I'll get up early.",
"{אָקוּם|akum|I will get up} {מוּקְדָּם|mukdam|early}."
]
]
},
{
"n": 52,
"id": "sp52",
"u": 8,
"t": "The future: four more families",
"he": "אדבר, אתחיל, אתקשר, אשאר",
"sub": "The family's sound stays. You already know the front letters.",
"tb": [
{
"inf": "{לְדַבֵּר|ledaber|to speak, to talk}",
"root": "future",
"f": [
"{אֲדַבֵּר|adaber|I will speak}",
"{תְּדַבֵּר|tedaber|you will speak (to a man)}",
"{תְּדַבְּרִי|tedabri|you will speak (to a woman)}",
"{יְדַבֵּר|yedaber|he will speak}",
"{תְּדַבֵּר|tedaber|she will speak}",
"{נְדַבֵּר|nedaber|we will speak}",
"{תְּדַבְּרוּ|tedabru|you will speak (to a group)}",
"{תְּדַבְּרוּ|tedabru|you will speak (to a group)}",
"{יְדַבְּרוּ|yedabru|they will speak}",
"{יְדַבְּרוּ|yedabru|they will speak}"
],
"k": "x"
},
{
"inf": "{לְהַתְחִיל|lehatchil|to start, to begin}",
"root": "future",
"f": [
"{אַתְחִיל|atchil|I will start}",
"{תַּתְחִיל|tatchil|you will start (to a man)}",
"{תַּתְחִילִי|tatchili|you will start (to a woman)}",
"{יַתְחִיל|yatchil|he will start}",
"{תַּתְחִיל|tatchil|she will start}",
"{נַתְחִיל|natchil|we will start}",
"{תַּתְחִילוּ|tatchilu|you will start (to a group)}",
"{תַּתְחִילוּ|tatchilu|you will start (to a group)}",
"{יַתְחִילוּ|yatchilu|they will start}",
"{יַתְחִילוּ|yatchilu|they will start}"
],
"k": "x"
},
{
"inf": "{לְהִתְקַשֵּׁר|lehitkasher|to call (on the phone)}",
"root": "future",
"f": [
"{אֶתְקַשֵּׁר|etkasher|I will call}",
"{תִּתְקַשֵּׁר|titkasher|you will call (to a man)}",
"{תִּתְקַשְּׁרִי|titkashri|you will call (to a woman)}",
"{יִתְקַשֵּׁר|yitkasher|he will call}",
"{תִּתְקַשֵּׁר|titkasher|she will call}",
"{נִתְקַשֵּׁר|nitkasher|we will call}",
"{תִּתְקַשְּׁרוּ|titkashru|you will call (to a group)}",
"{תִּתְקַשְּׁרוּ|titkashru|you will call (to a group)}",
"{יִתְקַשְּׁרוּ|yitkashru|they will call}",
"{יִתְקַשְּׁרוּ|yitkashru|they will call}"
],
"k": "x"
},
{
"inf": "{לְהִישָּׁאֵר|lehisha'er|to stay}",
"root": "future",
"f": [
"{אֶשָּׁאֵר|esha'er|I will stay}",
"{תִּשָּׁאֵר|tisha'er|you will stay (to a man)}",
"{תִּשָּׁאֲרִי|tisha'ari|you will stay (to a woman)}",
"{יִשָּׁאֵר|yisha'er|he will stay}",
"{תִּשָּׁאֵר|tisha'er|she will stay}",
"{נִשָּׁאֵר|nisha'er|we will stay}",
"{תִּשָּׁאֲרוּ|tisha'aru|you will stay (to a group)}",
"{תִּשָּׁאֲרוּ|tisha'aru|you will stay (to a group)}",
"{יִשָּׁאֲרוּ|yisha'aru|they will stay}",
"{יִשָּׁאֲרוּ|yisha'aru|they will stay}"
],
"k": "x"
}
],
"cj": [
[
"{לְשַׁלֵּם|leshalem|to pay} · {אֲנִי|ani|I}",
"{אֲשַׁלֵּם|ashalem|I will pay}"
],
[
"{לְשַׁלֵּם|leshalem|to pay} · {הוּא|hu|he}",
"{הוּא|hu|he} {יְשַׁלֵּם|yeshalem|he will pay}"
],
[
"{לְטַיֵּל|letayel|to go out and about; to travel, to take a trip} · {אֲנַחְנוּ|anachnu|we}",
"{נְטַיֵּל|netayel|we will travel}"
],
[
"{לְהַזְמִין|lehazmin|to order (food); to invite} · {אַתָּה|ata|you (to a man)}",
"{תַּזְמִין|tazmin|you will order (to a man)}"
],
[
"{לְהַזְמִין|lehazmin|to order (food); to invite} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {יַזְמִינוּ|yazminu|they will order}"
],
[
"{לְהִתְקַשֵּׁר|lehitkasher|to call (on the phone)} · {אַתְּ|at|you (to a woman)}",
"{תִּתְקַשְּׁרִי|titkashri|you will call (to a woman)}"
],
[
"{לְהִיפָּגֵשׁ|lehipagesh|to meet (each other)} · {אֲנַחְנוּ|anachnu|we}",
"{נִפָּגֵשׁ|nipagesh|we will meet}"
],
[
"{לְהִישָּׁאֵר|lehisha'er|to stay} · {אֲנִי|ani|I}",
"{אֶשָּׁאֵר|esha'er|I will stay}"
]
],
"w": [],
"p": [
"The family's sound stays, after the usual front letters: <span class=bkin dir=rtl>{אֲדַבֵּר|adaber|I will speak}</span> (like <span class=bkin dir=rtl>{מְדַבֵּר|medaber|speak, speaks (a man)}</span>), <span class=bkin dir=rtl>{אַתְחִיל|atchil|I will start}</span> (like <span class=bkin dir=rtl>{מַתְחִיל|matchil|start, starts (a man)}</span>), <span class=bkin dir=rtl>{אֶתְקַשֵּׁר|etkasher|I will call}</span> (like <span class=bkin dir=rtl>{מִתְקַשֵּׁר|mitkasher|call, calls (a man)}</span>), <span class=bkin dir=rtl>{אֶשָּׁאֵר|esha'er|I will stay}</span> (like <span class=bkin dir=rtl>{נִשְׁאָר|nish'ar|stay, stays (a man)}</span>).",
"<span class=bkin dir=rtl>{נְדַבֵּר|nedaber|we will speak}!</span> = We'll talk! Israelis end phone calls with it. <span class=bkin dir=rtl>{הַפַּעַם|hapa'am|this time}</span> = this time."
],
"d": [
[
"דוד",
"{מִיכַל|michal|Michal}, {אֲנִי|ani|I} {לֹא|lo|no, not} {יָכוֹל|yachol|can, is able (a man)} {לְדַבֵּר|ledaber|to speak, to talk} {עַכְשָׁיו|achshav|now}. {אֶתְקַשֵּׁר|etkasher|I will call} {אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards}.",
"Michal, I can't talk now. I'll call later."
],
[
"מיכל",
"{בְּסֵדֶר|beseder|fine, OK}. {מָחָר|machar|tomorrow} {נִפָּגֵשׁ|nipagesh|we will meet}?",
"OK. Shall we meet tomorrow?"
],
[
"דוד",
"{כֵּן|ken|yes}. {נִפָּגֵשׁ|nipagesh|we will meet} {בְּשֶׁבַע|besheva|at seven}, {וְנַזְמִין|venazmin|and we will order} {אוֹכֶל|ochel|food}.",
"Yes. We'll meet at seven, and order food."
],
[
"מיכל",
"{וְמִי|vemi|and who} {יְשַׁלֵּם|yeshalem|he will pay}?",
"And who will pay?"
],
[
"דוד",
"{הַפַּעַם|hapa'am|this time} {אֲנִי|ani|I} {אֲשַׁלֵּם|ashalem|I will pay}!",
"This time I'll pay!"
],
[
"מיכל",
"{יוֹפִי|yofi|great!}! {נְדַבֵּר|nedaber|we will speak}!",
"Great! Talk soon!"
]
],
"q": [
[
"{מָתַי|matai|when} {דָּוִד|david|David} {יִתְקַשֵּׁר|yitkasher|he will call}?",
"When will David call?",
"{אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards}.",
"Later."
],
[
"{מָתַי|matai|when} {הֵם|hem|they (men, or a group)} {יִפָּגְשׁוּ|yipagshu|they will meet}?",
"When will they meet?",
"{מָחָר|machar|tomorrow} {בְּשֶׁבַע|besheva|at seven}.",
"Tomorrow at seven."
],
[
"{מָה|ma|what} {הֵם|hem|they (men, or a group)} {יַזְמִינוּ|yazminu|they will order}?",
"What will they order?",
"{הֵם|hem|they (men, or a group)} {יַזְמִינוּ|yazminu|they will order} {אוֹכֶל|ochel|food}.",
"They'll order food."
],
[
"{מִי|mi|who} {יְשַׁלֵּם|yeshalem|he will pay}?",
"Who will pay?",
"{דָּוִד|david|David} {יְשַׁלֵּם|yeshalem|he will pay}.",
"David will pay."
],
[
"{מָתַי|matai|when} {תַּתְחִיל|tatchil|you will start (to a man)} {לַעֲבוֹד|la'avod|to work} {מָחָר|machar|tomorrow}? // {מָתַי|matai|when} {תַּתְחִילִי|tatchili|you will start (to a woman)} {לַעֲבוֹד|la'avod|to work} {מָחָר|machar|tomorrow}?",
"When will you start work tomorrow?",
"{אַתְחִיל|atchil|I will start} {בְּשֶׁבַע|besheva|at seven}.",
"I'll start at seven."
],
[
"{תִּשָּׁאֵר|tisha'er|you will stay (to a man)} {בַּבַּיִת|babayit|at home} {בְּשַׁבָּת|beshabat|on Saturday}? // {תִּשָּׁאֲרִי|tisha'ari|you will stay (to a woman)} {בַּבַּיִת|babayit|at home} {בְּשַׁבָּת|beshabat|on Saturday}?",
"Will you stay home on Saturday?",
"{לֹא|lo|no, not}, {אֲטַיֵּל|atayel|I will travel} {עִם|im|with} {חֲבֵרִים|chaverim|friends}.",
"No, I'll go out with friends."
],
[
"{לְמִי|lemi|to who} {תִּתְקַשֵּׁר|titkasher|you will call (to a man)} {הָעֶרֶב|ha'erev|this evening, tonight}? // {לְמִי|lemi|to who} {תִּתְקַשְּׁרִי|titkashri|you will call (to a woman)} {הָעֶרֶב|ha'erev|this evening, tonight}?",
"Who will you call this evening?",
"{אֶתְקַשֵּׁר|etkasher|I will call} {לְאִמָּא|le'ima|to mom, mother} {שֶׁלִּי|sheli|my, mine}.",
"I'll call my mom."
],
[
"{נְדַבֵּר|nedaber|we will speak} {מָחָר|machar|tomorrow}?",
"Shall we talk tomorrow?",
"{כֵּן|ken|yes}, {נְדַבֵּר|nedaber|we will speak}!",
"Yes, we'll talk!"
]
],
"s": [
[
"When will you call?",
"{מָתַי|matai|when} {תִּתְקַשֵּׁר|titkasher|you will call (to a man)}?"
],
[
"Shall we meet tomorrow?",
"{נִפָּגֵשׁ|nipagesh|we will meet} {מָחָר|machar|tomorrow}?"
],
[
"Who will pay?",
"{מִי|mi|who} {יְשַׁלֵּם|yeshalem|he will pay}?"
]
],
"x": [
[
"I'll call later.",
"{אֶתְקַשֵּׁר|etkasher|I will call} {אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards}."
],
[
"This time I'll pay!",
"{הַפַּעַם|hapa'am|this time} {אֲנִי|ani|I} {אֲשַׁלֵּם|ashalem|I will pay}!"
],
[
"We'll start at seven.",
"{נַתְחִיל|natchil|we will start} {בְּשֶׁבַע|besheva|at seven}."
],
[
"Talk soon!",
"{נְדַבֵּר|nedaber|we will speak}!"
],
[
"I'll stay home.",
"{אֶשָּׁאֵר|esha'er|I will stay} {בַּבַּיִת|babayit|at home}."
]
]
},
{
"n": 53,
"id": "sp53",
"u": 8,
"t": "Come! Wait! Don't worry!",
"he": "בוא! חכה! אל תדאג!",
"sub": "The commands you'll hear every day in Israel.",
"tb": [],
"cj": [],
"w": [
[
"בּוֹא","bo",
"come! (to a man)"
],
[
"תֵּן","ten",
"give! (to a man)"
],
[
"שֵׁב","shev",
"sit! (to a man)"
],
[
"חַכֶּה","chake",
"wait! (to a man)"
],
[
"רֶגַע","rega",
"a moment · רֶגַע! = just a moment!"
],
[
"תַּגִּיד","tagid",
"tell me… (to a man)"
],
[
"אַל","al",
"don't (+ future)"
],
[
"תִּדְאַג","tid'ag",
"worry (to a man) · אַל תִּדְאַג = don't worry"
],
[
"אוֹרֵחַ","ore'ach",
"a guest"
]
],
"p": [
"A few short commands you'll hear all the time: <span class=bkin dir=rtl>{בּוֹא|bo|come! (to a man)}</span> / <span class=bkin dir=rtl>{בּוֹאִי|bo'i|come! (to a woman)}</span> (come), <span class=bkin dir=rtl>{תֵּן|ten|give! (to a man)}</span> / <span class=bkin dir=rtl>{תְּנִי|tni|give! (to a woman)}</span> (give), <span class=bkin dir=rtl>{שֵׁב|shev|sit! (to a man)}</span> / <span class=bkin dir=rtl>{שְׁבִי|shvi|sit! (to a woman)}</span> (sit), <span class=bkin dir=rtl>{חַכֶּה|chake|wait! (to a man)}</span> / <span class=bkin dir=rtl>{חַכִּי|chaki|wait! (to a woman)}</span> (wait). To a group: <span class=bkin dir=rtl>{בּוֹאוּ|bo'u|come! (to a group)}</span>, <span class=bkin dir=rtl>{שְׁבוּ|shvu|sit! (to a group)}</span>.",
"In everyday Hebrew, the future is also a polite command: <span class=bkin dir=rtl>{תָּבוֹא|tavo|you will come (to a man)} {מָחָר|machar|tomorrow}!</span> = Come tomorrow! <span class=bkin dir=rtl>{תַּגִּיד|tagid|tell me… (to a man)}…</span> = Tell me…",
"Don't: <span class=bkin dir=rtl>{אַל|al|don't (+ future)}</span> + the future: <span class=bkin dir=rtl>{אַל|al|don't (+ future)} {תִּדְאַג|tid'ag|worry (to a man) · אַל תִּדְאַג = don't worry}</span> = don't worry. <span class=bkin dir=rtl>{רֶגַע|rega|a moment · רֶגַע! = just a moment!}!</span> = just a moment!"
],
"d": [
[
"מיכל",
"{יוֹסִי|yosi|Yossi}, {בּוֹא|bo|come! (to a man)}! {הָאוֹטוֹבּוּס|ha'otobus|the bus} {מַגִּיעַ|magi'a|arrive, get (to), arrives (a man)}!",
"Yossi, come! The bus is coming!"
],
[
"יוסי",
"{רֶגַע|rega|a moment · רֶגַע! = just a moment!}, {חַכִּי|chaki|wait! (to a woman)}! {אֲנִי|ani|I} {מְחַפֵּשׂ|mechapes|look for, looks for (a man)} {אֶת|et|(marks a definite object; not translated)} {הַטֶּלֶפוֹן|hatelefon|the phone} {שֶׁלִּי|sheli|my, mine}.",
"Just a moment, wait! I'm looking for my phone."
],
[
"מיכל",
"{אַל|al|don't (+ future)} {תִּדְאַג|tid'ag|worry (to a man) · אַל תִּדְאַג = don't worry}, {הוּא|hu|he} {אֶצְלִי|etsli|at my place}. {בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}.",
"Don't worry, I have it. Here you go."
],
[
"יוסי",
"{תּוֹדָה|toda|thank you, thanks}! {תַּגִּידִי|tagidi|tell me… (to a woman)}, {לְאָן|le'an|where to} {אֲנַחְנוּ|anachnu|we} {נוֹסְעִים|nos'im|go, travel (men, or a group)}?",
"Thanks! Tell me, where are we going?"
],
[
"מיכל",
"{לַיָּם|layam|to the sea}! {שֵׁב|shev|sit! (to a man)} {פֹּה|po|here}, {לְיָדִי|leyadi|next to me}.",
"To the beach! Sit here, next to me."
],
[
"יוסי",
"{תְּנִי|tni|give! (to a woman)} {לִי|li|to me · יֵשׁ לִי = I have} {אֶת|et|(marks a definite object; not translated)} {הַמַּיִם|hamayim|the water}, {בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}. {אֲנִי|ani|I} {צָמֵא|tsame|thirsty (masculine)}!",
"Give me the water, please. I'm thirsty!"
]
],
"q": [
[
"{אֵיפֹה|eifo|where} {הַטֶּלֶפוֹן|hatelefon|the phone} {שֶׁל|shel|of, belonging to} {יוֹסִי|yosi|Yossi}?",
"Where is Yossi's phone?",
"{אֵצֶל|etsel|at (someone's place)} {מִיכַל|michal|Michal}.",
"Michal has it."
],
[
"{לְאָן|le'an|where to} {הֵם|hem|they (men, or a group)} {נוֹסְעִים|nos'im|go, travel (men, or a group)}?",
"Where are they going?",
"{לַיָּם|layam|to the sea}.",
"To the beach."
],
[
"{מָה|ma|what} {יוֹסִי|yosi|Yossi} {מְבַקֵּשׁ|mevakesh|ask for, asks for (a man)}?",
"What is Yossi asking for?",
"{הוּא|hu|he} {מְבַקֵּשׁ|mevakesh|ask for, asks for (a man)} {אֶת|et|(marks a definite object; not translated)} {הַמַּיִם|hamayim|the water}.",
"He's asking for the water."
],
[
"{תַּגִּיד|tagid|tell me… (to a man)}, {מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {הַיּוֹם|hayom|today}? // {תַּגִּידִי|tagidi|tell me… (to a woman)}, {מָה|ma|what} {עָשִׂית|asit|you did (to a woman)} {הַיּוֹם|hayom|today}?",
"Tell me, what did you do today?",
"{הַיּוֹם|hayom|today} {עָבַדְתִּי|avadeti|I worked} {וְלָמַדְתִּי|velamadeti|and I studied} {עִבְרִית|ivrit|Hebrew}.",
"Today I worked and studied Hebrew."
],
[
"{חָבֵר|chaver|a friend (a man)} {שֶׁלְּךָ|shelcha|your, yours (to a man)} {דּוֹאֵג|do'eg|worries, is worried (a man)}. {מָה|ma|what} {אַתָּה|ata|you (to a man)} {אוֹמֵר|omer|say, says (a man)} {לוֹ|lo|to him · יֵשׁ לוֹ = he has}? // {חָבֵר|chaver|a friend (a man)} {שֶׁלָּךְ|shelach|your, yours (to a woman)} {דּוֹאֵג|do'eg|worries, is worried (a man)}. {מָה|ma|what} {אַתְּ|at|you (to a woman)} {אוֹמֶרֶת|omeret|say, says (a woman)} {לוֹ|lo|to him · יֵשׁ לוֹ = he has}?",
"Your friend is worried. What do you say to him?",
"{אַל|al|don't (+ future)} {תִּדְאַג|tid'ag|worry (to a man) · אַל תִּדְאַג = don't worry}!",
"Don't worry!"
],
[
"{אַתָּה|ata|you (to a man)} {רוֹצֶה|rotse|want, wants (a man)} {מַיִם|mayim|water}. {מָה|ma|what} {אַתָּה|ata|you (to a man)} {אוֹמֵר|omer|say, says (a man)} {לַמֶּלְצַר|lameltsar|to the waiter}? // {אַתְּ|at|you (to a woman)} {רוֹצָה|rotsa|want, wants (a woman)} {מַיִם|mayim|water}. {מָה|ma|what} {אַתְּ|at|you (to a woman)} {אוֹמֶרֶת|omeret|say, says (a woman)} {לַמֶּלְצַר|lameltsar|to the waiter}?",
"You want water. What do you say to the waiter?",
"{תֵּן|ten|give! (to a man)} {לִי|li|to me · יֵשׁ לִי = I have} {מַיִם|mayim|water}, {בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}.",
"Give me water, please."
],
[
"{אוֹרֵחַ|ore'ach|a guest} {נִכְנָס|nichnas|go in, goes in (a man)} {הַבַּיְתָה|habayta|home (to home)}. {מָה|ma|what} {אַתָּה|ata|you (to a man)} {אוֹמֵר|omer|say, says (a man)} {לוֹ|lo|to him · יֵשׁ לוֹ = he has}? // {אוֹרֵחַ|ore'ach|a guest} {נִכְנָס|nichnas|go in, goes in (a man)} {הַבַּיְתָה|habayta|home (to home)}. {מָה|ma|what} {אַתְּ|at|you (to a woman)} {אוֹמֶרֶת|omeret|say, says (a woman)} {לוֹ|lo|to him · יֵשׁ לוֹ = he has}?",
"A guest comes into the house. What do you say to him?",
"{בּוֹא|bo|come! (to a man)}, {שֵׁב|shev|sit! (to a man)}!",
"Come, sit down!"
],
[
"{אַתָּה|ata|you (to a man)} {צָרִיךְ|tsarich|need, must (a man)} {עוֹד|od|still; more · עוֹד לֹא = not yet} {רֶגַע|rega|a moment · רֶגַע! = just a moment!}. {מָה|ma|what} {אַתָּה|ata|you (to a man)} {אוֹמֵר|omer|say, says (a man)}? // {אַתְּ|at|you (to a woman)} {צְרִיכָה|tsricha|need, must (a woman)} {עוֹד|od|still; more · עוֹד לֹא = not yet} {רֶגַע|rega|a moment · רֶגַע! = just a moment!}. {מָה|ma|what} {אַתְּ|at|you (to a woman)} {אוֹמֶרֶת|omeret|say, says (a woman)}?",
"You need another moment. What do you say?",
"{רֶגַע|rega|a moment · רֶגַע! = just a moment!}, {חַכֶּה|chake|wait! (to a man)}! // {רֶגַע|rega|a moment · רֶגַע! = just a moment!}, {חַכִּי|chaki|wait! (to a woman)}!",
"Just a moment, wait!"
]
],
"s": [
[
"Come here! (to a man)",
"{בּוֹא|bo|come! (to a man)} {לְפֹה|lepo|(to) here}!"
],
[
"Tell me… (to a man)",
"{תַּגִּיד|tagid|tell me… (to a man)}…"
],
[
"Just a moment, wait! (to a man)",
"{רֶגַע|rega|a moment · רֶגַע! = just a moment!}, {חַכֶּה|chake|wait! (to a man)}!"
]
],
"x": [
[
"Come with me! (to a woman)",
"{בּוֹאִי|bo'i|come! (to a woman)} {אִתִּי|iti|with me}!"
],
[
"Don't worry! (to a man)",
"{אַל|al|don't (+ future)} {תִּדְאַג|tid'ag|worry (to a man) · אַל תִּדְאַג = don't worry}!"
],
[
"Give me the bill, please. (to a man)",
"{תֵּן|ten|give! (to a man)} {לִי|li|to me · יֵשׁ לִי = I have} {אֶת|et|(marks a definite object; not translated)} {הַחֶשְׁבּוֹן|hacheshbon|the bill}, {בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}."
],
[
"Sit here, next to me. (to a group)",
"{שְׁבוּ|shvu|sit! (to a group)} {פֹּה|po|here}, {לְיָדִי|leyadi|next to me}."
],
[
"Come tomorrow! (to a group)",
"{תָּבוֹאוּ|tavo'u|you will come (to a group)} {מָחָר|machar|tomorrow}!"
]
]
},
{
"n": 54,
"id": "sp54",
"u": 8,
"t": "If, when, maybe",
"he": "אם, כש־, אולי",
"sub": "Make plans, and say what will happen if…",
"tb": [],
"cj": [],
"w": [
[
"אִם","im",
"if"
],
[
"כְּשֶׁ","kshe",
"when (not a question)"
],
[
"בָּטוּחַ","batu'ach",
"sure (a man)"
],
[
"תָּכְנִית","tochnit",
"a plan"
]
],
"p": [
"<span class=bkin dir=rtl>{אִם|im|if}</span> = if. When you talk about the future, the future comes after it too: <span class=bkin dir=rtl>{אִם|im|if} {יִהְיֶה|yihye|will be, it will be} {חַם|cham|hot, warm}, {נֵלֵךְ|nelech|we'll go; let's go} {לַיָּם|layam|to the sea}.</span> = If it's hot, we'll go to the beach.",
"<span class=bkin dir=rtl>{כְּשֶׁ|kshe|when (not a question)}</span> = when (not a question). It sticks to the next word: <span class=bkin dir=rtl>{כְּשֶׁאֲנִי|ksheani|when I} {עָיֵף|ayef|tired (masculine)}, {אֲנִי|ani|I} {הוֹלֵךְ|holech|go, goes (a man)} {לִישׁוֹן|lishon|to sleep}.</span> <span class=bkin dir=rtl>{מָתַי|matai|when}?</span> is only for questions.",
"<span class=bkin dir=rtl>{אֲנִי|ani|I} {בָּטוּחַ|batu'ach|sure (a man)}</span> / <span class=bkin dir=rtl>{אֲנִי|ani|I} {בְּטוּחָה|betucha|sure (a woman)}</span> = I'm sure. <span class=bkin dir=rtl>{תָּכְנִית|tochnit|a plan}</span> = a plan."
],
"d": [
[
"דנה",
"{יוֹסִי|yosi|Yossi}, {מָה|ma|what} {הַתָּכְנִיּוֹת|hatochniyot|the plans} {שֶׁלְּךָ|shelcha|your, yours (to a man)} {לְסוֹף|lesof|for the end of} {הַשָּׁבוּעַ|hashavu'a|the week; this week}?",
"Yossi, what are your plans for the weekend?"
],
[
"יוסי",
"{אִם|im|if} {יִהְיֶה|yihye|will be, it will be} {חַם|cham|hot, warm}, {אֵלֵךְ|elech|I'll go} {לַיָּם|layam|to the sea}.",
"If it's hot, I'll go to the beach."
],
[
"דנה",
"{וְאִם|ve'im|and if} {יֵרֵד|yered|will come down · יֵרֵד גֶּשֶׁם = it will rain} {גֶּשֶׁם|geshem|rain}?",
"And if it rains?"
],
[
"יוסי",
"{אָז|az|then; so} {אֶשָּׁאֵר|esha'er|I will stay} {בַּבַּיִת|babayit|at home} {וְאֶקְרָא|ve'ekra|and I'll read} {סֵפֶר|sefer|a book}.",
"Then I'll stay home and read a book."
],
[
"דנה",
"{כְּשֶׁתֵּדַע|ksheteda|when you'll know (to a man)}, {תִּתְקַשֵּׁר|titkasher|you will call (to a man)}?",
"When you know, will you call?"
],
[
"יוסי",
"{בֶּטַח|betach|sure!}. {אֲנִי|ani|I} {בָּטוּחַ|batu'ach|sure (a man)} {שֶׁיִּהְיֶה|sheyihye|that will be, it will be} {חַם|cham|hot, warm}!",
"Sure. I'm sure it will be hot!"
]
],
"q": [
[
"{מָה|ma|what} {יוֹסִי|yosi|Yossi} {יַעֲשֶׂה|ya'ase|he will do} {אִם|im|if} {יִהְיֶה|yihye|will be, it will be} {חַם|cham|hot, warm}?",
"What will Yossi do if it's hot?",
"{הוּא|hu|he} {יֵלֵךְ|yelech|he'll go} {לַיָּם|layam|to the sea}.",
"He'll go to the beach."
],
[
"{וְמָה|vema|and what} {הוּא|hu|he} {יַעֲשֶׂה|ya'ase|he will do} {אִם|im|if} {יֵרֵד|yered|will come down · יֵרֵד גֶּשֶׁם = it will rain} {גֶּשֶׁם|geshem|rain}?",
"And what will he do if it rains?",
"{הוּא|hu|he} {יִשָּׁאֵר|yisha'er|he will stay} {בַּבַּיִת|babayit|at home} {וְיִקְרָא|veyikra|and he'll read} {סֵפֶר|sefer|a book}.",
"He'll stay home and read a book."
],
[
"{מָה|ma|what} {דָּנָה|dana|Dana} {רוֹצָה|rotsa|want, wants (a woman)}?",
"What does Dana want?",
"{הִיא|hi|she} {רוֹצָה|rotsa|want, wants (a woman)} {שֶׁהוּא|shehu|that he} {יִתְקַשֵּׁר|yitkasher|he will call}.",
"She wants him to call."
],
[
"{יוֹסִי|yosi|Yossi} {בָּטוּחַ|batu'ach|sure (a man)} {שֶׁיִּהְיֶה|sheyihye|that will be, it will be} {חַם|cham|hot, warm}?",
"Is Yossi sure it will be hot?",
"{כֵּן|ken|yes}, {הוּא|hu|he} {בָּטוּחַ|batu'ach|sure (a man)}.",
"Yes, he's sure."
],
[
"{מָה|ma|what} {תַּעֲשֶׂה|ta'ase|you will do (to a man)} {אִם|im|if} {יִהְיֶה|yihye|will be, it will be} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {זְמַן|zman|time} {מָחָר|machar|tomorrow}? // {מָה|ma|what} {תַּעֲשִׂי|ta'asi|you will do (to a woman)} {אִם|im|if} {יִהְיֶה|yihye|will be, it will be} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have} {זְמַן|zman|time} {מָחָר|machar|tomorrow}?",
"What will you do if you have time tomorrow?",
"{אִם|im|if} {יִהְיֶה|yihye|will be, it will be} {לִי|li|to me · יֵשׁ לִי = I have} {זְמַן|zman|time}, {אֲטַיֵּל|atayel|I will travel}.",
"If I have time, I'll go out and about."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, does (a man)} {כְּשֶׁאַתָּה|ksheata|when you (to a man)} {עָיֵף|ayef|tired (masculine)}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {עוֹשָׂה|osa|do, does (a woman)} {כְּשֶׁאַתְּ|ksheat|when you (to a woman)} {עֲיֵפָה|ayefa|tired (feminine)}?",
"What do you do when you're tired?",
"{כְּשֶׁאֲנִי|ksheani|when I} {עָיֵף|ayef|tired (masculine)}, {אֲנִי|ani|I} {הוֹלֵךְ|holech|go, goes (a man)} {לִישׁוֹן|lishon|to sleep}. // {כְּשֶׁאֲנִי|ksheani|when I} {עֲיֵפָה|ayefa|tired (feminine)}, {אֲנִי|ani|I} {הוֹלֶכֶת|holechet|go, goes (a woman)} {לִישׁוֹן|lishon|to sleep}.",
"When I'm tired, I go to sleep."
],
[
"{מָה|ma|what} {הַתָּכְנִיּוֹת|hatochniyot|the plans} {שֶׁלְּךָ|shelcha|your, yours (to a man)} {לַשָּׁבוּעַ|lashavu'a|to the week} {הַבָּא|haba|next (masculine) · בַּשָּׁבוּעַ הַבָּא = next week}? // {מָה|ma|what} {הַתָּכְנִיּוֹת|hatochniyot|the plans} {שֶׁלָּךְ|shelach|your, yours (to a woman)} {לַשָּׁבוּעַ|lashavu'a|to the week} {הַבָּא|haba|next (masculine) · בַּשָּׁבוּעַ הַבָּא = next week}?",
"What are your plans for next week?",
"{בַּשָּׁבוּעַ|bashavu'a|in the week} {הַבָּא|haba|next (masculine) · בַּשָּׁבוּעַ הַבָּא = next week} {אֲנִי|ani|I} {הוֹלֵךְ|holech|go, goes (a man)} {לִלְמוֹד|lilmod|to learn, to study} {הַרְבֵּה|harbe|a lot of, many}. // {בַּשָּׁבוּעַ|bashavu'a|in the week} {הַבָּא|haba|next (masculine) · בַּשָּׁבוּעַ הַבָּא = next week} {אֲנִי|ani|I} {הוֹלֶכֶת|holechet|go, goes (a woman)} {לִלְמוֹד|lilmod|to learn, to study} {הַרְבֵּה|harbe|a lot of, many}.",
"Next week I'm going to study a lot."
],
[
"{אַתָּה|ata|you (to a man)} {בָּטוּחַ|batu'ach|sure (a man)}? // {אַתְּ|at|you (to a woman)} {בְּטוּחָה|betucha|sure (a woman)}?",
"Are you sure?",
"{כֵּן|ken|yes}, {אֲנִי|ani|I} {בָּטוּחַ|batu'ach|sure (a man)}. // {כֵּן|ken|yes}, {אֲנִי|ani|I} {בְּטוּחָה|betucha|sure (a woman)}.",
"Yes, I'm sure."
]
],
"s": [
[
"What are your plans?",
"{מָה|ma|what} {הַתָּכְנִיּוֹת|hatochniyot|the plans} {שֶׁלְּךָ|shelcha|your, yours (to a man)}?"
],
[
"What will you do if it rains?",
"{מָה|ma|what} {תַּעֲשֶׂה|ta'ase|you will do (to a man)} {אִם|im|if} {יֵרֵד|yered|will come down · יֵרֵד גֶּשֶׁם = it will rain} {גֶּשֶׁם|geshem|rain}?"
],
[
"Are you sure?",
"{אַתָּה|ata|you (to a man)} {בָּטוּחַ|batu'ach|sure (a man)}?"
]
],
"x": [
[
"If it's hot, we'll go to the beach.",
"{אִם|im|if} {יִהְיֶה|yihye|will be, it will be} {חַם|cham|hot, warm}, {נֵלֵךְ|nelech|we'll go; let's go} {לַיָּם|layam|to the sea}."
],
[
"When I finish, I'll call.",
"{כְּשֶׁאֶגְמוֹר|ksheegmor|when I will finish}, {אֶתְקַשֵּׁר|etkasher|I will call}."
],
[
"Maybe I'll stay home.",
"{אוּלַי|ulai|maybe} {אֶשָּׁאֵר|esha'er|I will stay} {בַּבַּיִת|babayit|at home}."
],
[
"I'm sure it will be fun!",
"{אֲנִי|ani|I} {בָּטוּחַ|batu'ach|sure (a man)} {שֶׁיִּהְיֶה|sheyihye|that will be, it will be} {כֵּיף|kef|fun}! // {אֲנִי|ani|I} {בְּטוּחָה|betucha|sure (a woman)} {שֶׁיִּהְיֶה|sheyihye|that will be, it will be} {כֵּיף|kef|fun}!"
]
]
},
{
"n": 55,
"id": "sp55",
"u": 8,
"t": "The whole book together",
"he": "כל הספר ביחד",
"sub": "No new words. Past, present and future in one real conversation. You did it!",
"tb": [],
"cj": [],
"w": [],
"p": [
"You now speak in the present, the past and the future, with all seven verb families, and you can ask and answer about almost everything in daily life. From here, the best teacher is conversation: Let's Talk, levels 2 to 5."
],
"d": [
[
"מיכל",
"{דָּנָה|dana|Dana}! {מָה|ma|what} {נִשְׁמָע|nishma|heard · מָה נִשְׁמָע = what's up?}? {לֹא|lo|no, not} {רָאִיתִי|ra'iti|I saw} {אוֹתָךְ|otach|you (to a woman)} {הַרְבֵּה|harbe|a lot of, many} {זְמַן|zman|time}!",
"Dana! What's up? I haven't seen you for a long time!"
],
[
"דנה",
"{הָיִיתִי|hayiti|I was} {בְּלוֹנְדוֹן|belondon|in London} {חוֹדֶשׁ|chodesh|a month}, {אֵצֶל|etsel|at (someone's place)} {הַמִּשְׁפָּחָה|hamishpacha|the family} {שֶׁלִּי|sheli|my, mine}.",
"I was in London for a month, with my family."
],
[
"מיכל",
"{וְאֵיךְ|ve'eich|and how} {הָיָה|haya|was, it was}?",
"And how was it?"
],
[
"דנה",
"{הָיָה|haya|was, it was} {כֵּיף|kef|fun}, {אֲבָל|aval|but} {יָרַד|yarad|came down · יָרַד גֶּשֶׁם = it rained} {גֶּשֶׁם|geshem|rain} {כָּל|kol|every · כָּל יוֹם = every day} {יוֹם|yom|day}! {וְמָה|vema|and what} {אִתָּךְ|itach|with you (to a woman)}?",
"It was fun, but it rained every day! And how about you?"
],
[
"מיכל",
"{אֲנִי|ani|I} {עוֹבֶדֶת|ovedet|work, works (a woman)} {הַרְבֵּה|harbe|a lot of, many}, {וְבָּעֶרֶב|veba'erev|and in the evening} {אֲנִי|ani|I} {לוֹמֶדֶת|lomedet|learn, study (a woman)} {אַנְגְלִית|anglit|English}.",
"I'm working a lot, and in the evening I study English."
],
[
"דנה",
"{יוֹפִי|yofi|great!}! {אַתְּ|at|you (to a woman)} {רוֹצָה|rotsa|want, wants (a woman)} {לִשְׁתּוֹת|lishtot|to drink} {קָפֶה|kafe|coffee} {מָחָר|machar|tomorrow}?",
"Great! Do you want to have coffee tomorrow?"
],
[
"מיכל",
"{בְּשִׂמְחָה|besimcha|gladly, with pleasure}! {אִם|im|if} {אֶגְמוֹר|egmor|I will finish} {מוּקְדָּם|mukdam|early}, {אֶתְקַשֵּׁר|etkasher|I will call}.",
"Gladly! If I finish early, I'll call."
],
[
"דנה",
"{מְצוּיָּן|metsuyan|excellent, great}. {נְדַבֵּר|nedaber|we will speak}!",
"Great. Talk soon!"
]
],
"q": [
[
"{אֵיפֹה|eifo|where} {דָּנָה|dana|Dana} {הָיְתָה|hayta|she was}?",
"Where was Dana?",
"{הִיא|hi|she} {הָיְתָה|hayta|she was} {בְּלוֹנְדוֹן|belondon|in London}, {אֵצֶל|etsel|at (someone's place)} {הַמִּשְׁפָּחָה|hamishpacha|the family} {שֶׁלָּהּ|shela|her, hers}.",
"She was in London, with her family."
],
[
"{כַּמָּה|kama|how many, how much} {זְמַן|zman|time} {הִיא|hi|she} {הָיְתָה|hayta|she was} {שָׁם|sham|there}?",
"How long was she there?",
"{חוֹדֶשׁ|chodesh|a month}.",
"A month."
],
[
"{אֵיךְ|eich|how} {הָיָה|haya|was, it was} {בְּלוֹנְדוֹן|belondon|in London}?",
"How was it in London?",
"{הָיָה|haya|was, it was} {כֵּיף|kef|fun}, {אֲבָל|aval|but} {יָרַד|yarad|came down · יָרַד גֶּשֶׁם = it rained} {גֶּשֶׁם|geshem|rain} {כָּל|kol|every · כָּל יוֹם = every day} {יוֹם|yom|day}.",
"It was fun, but it rained every day."
],
[
"{מָה|ma|what} {מִיכַל|michal|Michal} {עוֹשָׂה|osa|do, does (a woman)} {בָּעֶרֶב|ba'erev|in the evening}?",
"What does Michal do in the evening?",
"{הִיא|hi|she} {לוֹמֶדֶת|lomedet|learn, study (a woman)} {אַנְגְלִית|anglit|English}.",
"She studies English."
],
[
"{מָתַי|matai|when} {מִיכַל|michal|Michal} {תִּתְקַשֵּׁר|titkasher|she will call}?",
"When will Michal call?",
"{אִם|im|if} {הִיא|hi|she} {תִּגְמוֹר|tigmor|she will finish} {מוּקְדָּם|mukdam|early}.",
"If she finishes early."
],
[
"{מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {בַּשָּׁבוּעַ|bashavu'a|in the week} {שֶׁעָבַר|she'avar|last (that passed) · בַּשָּׁבוּעַ שֶׁעָבַר = last week}? // {מָה|ma|what} {עָשִׂית|asit|you did (to a woman)} {בַּשָּׁבוּעַ|bashavu'a|in the week} {שֶׁעָבַר|she'avar|last (that passed) · בַּשָּׁבוּעַ שֶׁעָבַר = last week}?",
"What did you do last week?",
"{בַּשָּׁבוּעַ|bashavu'a|in the week} {שֶׁעָבַר|she'avar|last (that passed) · בַּשָּׁבוּעַ שֶׁעָבַר = last week} {עָבַדְתִּי|avadeti|I worked} {וְלָמַדְתִּי|velamadeti|and I studied} {עִבְרִית|ivrit|Hebrew}.",
"Last week I worked and studied Hebrew."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, does (a man)} {עַכְשָׁיו|achshav|now}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {עוֹשָׂה|osa|do, does (a woman)} {עַכְשָׁיו|achshav|now}?",
"What are you doing now?",
"{אֲנִי|ani|I} {מְדַבֵּר|medaber|speak, speaks (a man)} {עִבְרִית|ivrit|Hebrew}! // {אֲנִי|ani|I} {מְדַבֶּרֶת|medaberet|speak, speaks (a woman)} {עִבְרִית|ivrit|Hebrew}!",
"I'm speaking Hebrew!"
],
[
"{מָה|ma|what} {תַּעֲשֶׂה|ta'ase|you will do (to a man)} {בַּשָּׁבוּעַ|bashavu'a|in the week} {הַבָּא|haba|next (masculine) · בַּשָּׁבוּעַ הַבָּא = next week}? // {מָה|ma|what} {תַּעֲשִׂי|ta'asi|you will do (to a woman)} {בַּשָּׁבוּעַ|bashavu'a|in the week} {הַבָּא|haba|next (masculine) · בַּשָּׁבוּעַ הַבָּא = next week}?",
"What will you do next week?",
"{אֶלְמַד|elmad|I'll learn} {עוֹד|od|still; more · עוֹד לֹא = not yet} {עִבְרִית|ivrit|Hebrew}!",
"I'll learn more Hebrew!"
],
[
"{אֶת|et|(marks a definite object; not translated)} {מִי|mi|who} {תִּפְגּוֹשׁ|tifgosh|you will meet (to a man)} {בְּסוֹף|besof|at the end · בְּסוֹף שָׁבוּעַ = on the weekend} {הַשָּׁבוּעַ|hashavu'a|the week; this week}? // {אֶת|et|(marks a definite object; not translated)} {מִי|mi|who} {תִּפְגְּשִׁי|tifgeshi|you will meet (to a woman)} {בְּסוֹף|besof|at the end · בְּסוֹף שָׁבוּעַ = on the weekend} {הַשָּׁבוּעַ|hashavu'a|the week; this week}?",
"Who will you meet on the weekend?",
"{אֶפְגּוֹשׁ|efgosh|I will meet} {חֲבֵרִים|chaverim|friends}, {וְנֵלֵךְ|venelech|and we'll go; let's go} {לַיָּם|layam|to the sea}.",
"I'll meet friends, and we'll go to the beach."
],
[
"{מָה|ma|what} {הַתָּכְנִית|hatochnit|the plan} {שֶׁלְּךָ|shelcha|your, yours (to a man)} {לַקַּיִץ|lakayits|to the summer}? // {מָה|ma|what} {הַתָּכְנִית|hatochnit|the plan} {שֶׁלָּךְ|shelach|your, yours (to a woman)} {לַקַּיִץ|lakayits|to the summer}?",
"What's your plan for the summer?",
"{אֲנִי|ani|I} {עוֹד|od|still; more · עוֹד לֹא = not yet} {לֹא|lo|no, not} {בָּטוּחַ|batu'ach|sure (a man)}. {נִרְאֶה|nir'e|we'll see}! // {אֲנִי|ani|I} {עוֹד|od|still; more · עוֹד לֹא = not yet} {לֹא|lo|no, not} {בְּטוּחָה|betucha|sure (a woman)}. {נִרְאֶה|nir'e|we'll see}!",
"I'm not sure yet. We'll see!"
],
[
"{חָבֵר|chaver|a friend (a man)} {נִכְנָס|nichnas|go in, goes in (a man)} {הַבַּיְתָה|habayta|home (to home)}. {מָה|ma|what} {אַתָּה|ata|you (to a man)} {אוֹמֵר|omer|say, says (a man)} {לוֹ|lo|to him · יֵשׁ לוֹ = he has}? // {חָבֵר|chaver|a friend (a man)} {נִכְנָס|nichnas|go in, goes in (a man)} {הַבַּיְתָה|habayta|home (to home)}. {מָה|ma|what} {אַתְּ|at|you (to a woman)} {אוֹמֶרֶת|omeret|say, says (a woman)} {לוֹ|lo|to him · יֵשׁ לוֹ = he has}?",
"A friend comes to your place. What do you say to him?",
"{בּוֹא|bo|come! (to a man)}, {שֵׁב|shev|sit! (to a man)}! {מָה|ma|what} {תִּשְׁתֶּה|tishte|you will drink (to a man)}?",
"Come, sit down! What will you drink?"
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, does (a man)} {כְּשֶׁיּוֹרֵד|ksheyored|when … comes down · כְּשֶׁיּוֹרֵד גֶּשֶׁם = when it rains} {גֶּשֶׁם|geshem|rain}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {עוֹשָׂה|osa|do, does (a woman)} {כְּשֶׁיּוֹרֵד|ksheyored|when … comes down · כְּשֶׁיּוֹרֵד גֶּשֶׁם = when it rains} {גֶּשֶׁם|geshem|rain}?",
"What do you do when it rains?",
"{כְּשֶׁיּוֹרֵד|ksheyored|when … comes down · כְּשֶׁיּוֹרֵד גֶּשֶׁם = when it rains} {גֶּשֶׁם|geshem|rain}, {אֲנִי|ani|I} {נִשְׁאָר|nish'ar|stay, stays (a man)} {בַּבַּיִת|babayit|at home} {וְקוֹרֵא|vekore|and read, reads (a man)} {סֵפֶר|sefer|a book}. // {כְּשֶׁיּוֹרֵד|ksheyored|when … comes down · כְּשֶׁיּוֹרֵד גֶּשֶׁם = when it rains} {גֶּשֶׁם|geshem|rain}, {אֲנִי|ani|I} {נִשְׁאֶרֶת|nish'eret|stay, stays (a woman)} {בַּבַּיִת|babayit|at home} {וְקוֹרֵאת|vekoret|and read, reads (a woman)} {סֵפֶר|sefer|a book}.",
"When it rains, I stay home and read a book."
]
],
"s": [
[
"What did you do on the weekend?",
"{מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {בְּסוֹף|besof|at the end · בְּסוֹף שָׁבוּעַ = on the weekend} {הַשָּׁבוּעַ|hashavu'a|the week; this week}?"
],
[
"What are you doing tomorrow?",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, does (a man)} {מָחָר|machar|tomorrow}?"
],
[
"What will you do in the summer?",
"{מָה|ma|what} {תַּעֲשֶׂה|ta'ase|you will do (to a man)} {בַּקַּיִץ|bakayits|in the summer}?"
],
[
"Do you want to drink coffee?",
"{אַתָּה|ata|you (to a man)} {רוֹצֶה|rotse|want, wants (a man)} {לִשְׁתּוֹת|lishtot|to drink} {קָפֶה|kafe|coffee}?"
]
],
"x": [
[
"I haven't seen you for a long time!",
"{לֹא|lo|no, not} {רָאִיתִי|ra'iti|I saw} {אוֹתְךָ|otcha|you (to a man)} {הַרְבֵּה|harbe|a lot of, many} {זְמַן|zman|time}! // {לֹא|lo|no, not} {רָאִיתִי|ra'iti|I saw} {אוֹתָךְ|otach|you (to a woman)} {הַרְבֵּה|harbe|a lot of, many} {זְמַן|zman|time}!"
],
[
"I was in Israel a year ago.",
"{הָיִיתִי|hayiti|I was} {בְּיִשְׂרָאֵל|beyisra'el|in Israel} {לִפְנֵי|lifnei|before; ago} {שָׁנָה|shana|a year}."
],
[
"Now I'm learning Hebrew.",
"{עַכְשָׁיו|achshav|now} {אֲנִי|ani|I} {לוֹמֵד|lomed|learn, study (a man)} {עִבְרִית|ivrit|Hebrew}. // {עַכְשָׁיו|achshav|now} {אֲנִי|ani|I} {לוֹמֶדֶת|lomedet|learn, study (a woman)} {עִבְרִית|ivrit|Hebrew}."
],
[
"Next year I'll live in Israel.",
"{בַּשָּׁנָה|bashana|in the year} {הַבָּאָה|haba'a|next (feminine) · בְּשַׁבָּת הַבָּאָה = next Saturday} {אָגוּר|agur|I will live} {בְּיִשְׂרָאֵל|beyisra'el|in Israel}."
],
[
"In two days I'll travel in the north.",
"{בְּעוֹד|be'od|in (… from now) · בְּעוֹד שָׁבוּעַ = in a week} {יוֹמַיִם|yomayim|two days} {אֲטַיֵּל|atayel|I will travel} {בַּצָּפוֹן|batsafon|in the north}."
],
[
"If I have time, I'll come to visit you.",
"{אִם|im|if} {יִהְיֶה|yihye|will be, it will be} {לִי|li|to me · יֵשׁ לִי = I have} {זְמַן|zman|time}, {אָבוֹא|avo|I will come} {לְבַקֵּר|levaker|to visit} {אוֹתְךָ|otcha|you (to a man)}. // {אִם|im|if} {יִהְיֶה|yihye|will be, it will be} {לִי|li|to me · יֵשׁ לִי = I have} {זְמַן|zman|time}, {אָבוֹא|avo|I will come} {לְבַקֵּר|levaker|to visit} {אוֹתָךְ|otach|you (to a woman)}."
],
[
"Don't worry, I'll remember the new words!",
"{אַל|al|don't (+ future)} {תִּדְאַג|tid'ag|worry (to a man) · אַל תִּדְאַג = don't worry}, {אֶזְכּוֹר|ezkor|I will remember} {אֶת|et|(marks a definite object; not translated)} {הַמִּלִּים|hamilim|the words} {הַחֲדָשׁוֹת|hachadashot|the new (feminine plural)}! // {אַל|al|don't (+ future)} {תִּדְאֲגִי|tid'agi|worry (to a woman) · אַל תִּדְאֲגִי = don't worry}, {אֶזְכּוֹר|ezkor|I will remember} {אֶת|et|(marks a definite object; not translated)} {הַמִּלִּים|hamilim|the words} {הַחֲדָשׁוֹת|hachadashot|the new (feminine plural)}!"
],
[
"Talk soon!",
"{נְדַבֵּר|nedaber|we will speak}!"
]
]
},
{
"n": 56,
"id": "spx1",
"u": "x",
"t": "I don't feel well",
"he": "כואב לי הראש",
"sub": "Say what hurts, at the doctor and with friends.",
"tb": [],
"cj": [],
"w": [
[
"כּוֹאֵב","ko'ev",
"hurts (a masculine thing) · כּוֹאֵב לִי הָרֹאשׁ = my head hurts"
],
[
"רֹאשׁ","rosh",
"a head"
],
[
"בֶּטֶן","beten",
"a stomach, a belly"
],
[
"גָּרוֹן","garon",
"a throat"
],
[
"רֶגֶל","regel",
"a leg, a foot"
],
[
"רוֹפֵא","rofe",
"a doctor (a man)"
],
[
"חוֹם","chom",
"a fever; heat"
],
[
"תְּרוּפָה","trufa",
"a medicine"
]
],
"p": [
"What hurts: <span class=bkin dir=rtl>{כּוֹאֵב|ko'ev|hurts (a masculine thing) · כּוֹאֵב לִי הָרֹאשׁ = my head hurts} {לִי|li|to me · יֵשׁ לִי = I have} {הָרֹאשׁ|harosh|the head}.</span> = My head hurts. Word for word: <i>hurts to me the head</i>.",
"<span class=bkin dir=rtl>{כּוֹאֵב|ko'ev|hurts (a masculine thing) · כּוֹאֵב לִי הָרֹאשׁ = my head hurts}</span> matches the body part. <span class=bkin dir=rtl>{רֹאשׁ|rosh|a head}</span> and <span class=bkin dir=rtl>{גָּרוֹן|garon|a throat}</span> are masculine: <span class=bkin dir=rtl>{כּוֹאֵב|ko'ev|hurts (a masculine thing) · כּוֹאֵב לִי הָרֹאשׁ = my head hurts} {לִי|li|to me · יֵשׁ לִי = I have} {הַגָּרוֹן|hagaron|the throat}.</span> <span class=bkin dir=rtl>{בֶּטֶן|beten|a stomach, a belly}</span> and <span class=bkin dir=rtl>{רֶגֶל|regel|a leg, a foot}</span> are feminine: <span class=bkin dir=rtl>{כּוֹאֶבֶת|ko'evet|hurts (a feminine thing) · כּוֹאֶבֶת לִי הַבֶּטֶן = my stomach hurts} {לִי|li|to me · יֵשׁ לִי = I have} {הַבֶּטֶן|habeten|the stomach}.</span>",
"<span class=bkin dir=rtl>{אֲנִי|ani|I} {לֹא|lo|no, not} {מַרְגִּישׁ|margish|feel, feels (a man)} {טוֹב|tov|good, well}.</span> = I don't feel well. <span class=bkin dir=rtl>{יֵשׁ|yesh|there is, there are} {לִי|li|to me · יֵשׁ לִי = I have} {חוֹם|chom|a fever; heat}.</span> = I have a fever.",
"To someone who is sick: <span class=bkin dir=rtl>{רְפוּאָה|refu'a|healing · רְפוּאָה שְׁלֵמָה = get well soon} {שְׁלֵמָה|shlema|complete · רְפוּאָה שְׁלֵמָה = get well soon}!</span> = Get well soon!"
],
"d": [
[
"רופאה",
"{שָׁלוֹם|shalom|hello}, {מָה|ma|what} {שְׁלוֹמְךָ|shlomcha|your well-being · מָה שְׁלוֹמְךָ = how are you? (to a man)}?",
"Hello, how are you?"
],
[
"יוסי",
"{לֹא|lo|no, not} {טוֹב|tov|good, well}. {אֲנִי|ani|I} {לֹא|lo|no, not} {מַרְגִּישׁ|margish|feel, feels (a man)} {טוֹב|tov|good, well}.",
"Not good. I don't feel well."
],
[
"רופאה",
"{מָה|ma|what} {כּוֹאֵב|ko'ev|hurts (a masculine thing) · כּוֹאֵב לִי הָרֹאשׁ = my head hurts} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have}?",
"What hurts?"
],
[
"יוסי",
"{כּוֹאֵב|ko'ev|hurts (a masculine thing) · כּוֹאֵב לִי הָרֹאשׁ = my head hurts} {לִי|li|to me · יֵשׁ לִי = I have} {הָרֹאשׁ|harosh|the head}, {וְגַם|vegam|and also} {כּוֹאֵב|ko'ev|hurts (a masculine thing) · כּוֹאֵב לִי הָרֹאשׁ = my head hurts} {לִי|li|to me · יֵשׁ לִי = I have} {הַגָּרוֹן|hagaron|the throat}.",
"My head hurts, and my throat hurts too."
],
[
"רופאה",
"{יֵשׁ|yesh|there is, there are} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {חוֹם|chom|a fever; heat}?",
"Do you have a fever?"
],
[
"יוסי",
"{כֵּן|ken|yes}, {קְצָת|ktsat|a little}.",
"Yes, a little."
],
[
"רופאה",
"{קַח|kach|take! (to a man)} {אֶת|et|(marks a definite object; not translated)} {הַתְּרוּפָה|hatrufa|the medicine} {הַזֹּאת|hazot|this (after a feminine word)}, {וְתִשְׁתֶּה|vetishte|and you will drink (to a man)} {הַרְבֵּה|harbe|a lot of, many} {מַיִם|mayim|water}. {רְפוּאָה|refu'a|healing · רְפוּאָה שְׁלֵמָה = get well soon} {שְׁלֵמָה|shlema|complete · רְפוּאָה שְׁלֵמָה = get well soon}!",
"Take this medicine, and drink a lot of water. Get well soon!"
]
],
"q": [
[
"{מָה|ma|what} {כּוֹאֵב|ko'ev|hurts (a masculine thing) · כּוֹאֵב לִי הָרֹאשׁ = my head hurts} {לְיוֹסִי|leyosi|to Yossi}?",
"What hurts Yossi?",
"{כּוֹאֵב|ko'ev|hurts (a masculine thing) · כּוֹאֵב לִי הָרֹאשׁ = my head hurts} {לוֹ|lo|to him · יֵשׁ לוֹ = he has} {הָרֹאשׁ|harosh|the head} {וְהַגָּרוֹן|vehagaron|and the throat}.",
"His head and his throat hurt."
],
[
"{יֵשׁ|yesh|there is, there are} {לוֹ|lo|to him · יֵשׁ לוֹ = he has} {חוֹם|chom|a fever; heat}?",
"Does he have a fever?",
"{כֵּן|ken|yes}, {קְצָת|ktsat|a little}.",
"Yes, a little."
],
[
"{מָה|ma|what} {הָרוֹפְאָה|harof'a|the doctor (a woman)} {אוֹמֶרֶת|omeret|say, says (a woman)} {לוֹ|lo|to him · יֵשׁ לוֹ = he has} {לַעֲשׂוֹת|la'asot|to do}?",
"What does the doctor tell him to do?",
"{לָקַחַת|lakachat|to take} {תְּרוּפָה|trufa|a medicine} {וְלִשְׁתּוֹת|velishtot|and to drink} {הַרְבֵּה|harbe|a lot of, many} {מַיִם|mayim|water}.",
"To take medicine and drink a lot of water."
],
[
"{אַתָּה|ata|you (to a man)} {מַרְגִּישׁ|margish|feel, feels (a man)} {טוֹב|tov|good, well} {הַיּוֹם|hayom|today}? // {אַתְּ|at|you (to a woman)} {מַרְגִּישָׁה|margisha|feel, feels (a woman)} {טוֹב|tov|good, well} {הַיּוֹם|hayom|today}?",
"Do you feel well today?",
"{כֵּן|ken|yes}, {אֲנִי|ani|I} {מַרְגִּישׁ|margish|feel, feels (a man)} {מְצוּיָּן|metsuyan|excellent, great}. // {כֵּן|ken|yes}, {אֲנִי|ani|I} {מַרְגִּישָׁה|margisha|feel, feels (a woman)} {מְצוּיָּן|metsuyan|excellent, great}.",
"Yes, I feel great."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, does (a man)} {כְּשֶׁכּוֹאֵב|ksheko'ev|when hurts (a masculine thing)} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {הָרֹאשׁ|harosh|the head}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {עוֹשָׂה|osa|do, does (a woman)} {כְּשֶׁכּוֹאֵב|ksheko'ev|when hurts (a masculine thing)} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have} {הָרֹאשׁ|harosh|the head}?",
"What do you do when your head hurts?",
"{אֲנִי|ani|I} {שׁוֹתֶה|shote|drink, drinks (a man)} {מַיִם|mayim|water} {וְהוֹלֵךְ|veholech|and go, goes (a man)} {לִישׁוֹן|lishon|to sleep}. // {אֲנִי|ani|I} {שׁוֹתָה|shota|drink, drinks (a woman)} {מַיִם|mayim|water} {וְהוֹלֶכֶת|veholechet|and go, goes (a woman)} {לִישׁוֹן|lishon|to sleep}.",
"I drink water and go to sleep."
],
[
"{כּוֹאֶבֶת|ko'evet|hurts (a feminine thing) · כּוֹאֶבֶת לִי הַבֶּטֶן = my stomach hurts} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {הַבֶּטֶן|habeten|the stomach}? // {כּוֹאֶבֶת|ko'evet|hurts (a feminine thing) · כּוֹאֶבֶת לִי הַבֶּטֶן = my stomach hurts} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have} {הַבֶּטֶן|habeten|the stomach}?",
"Does your stomach hurt?",
"{לֹא|lo|no, not}, {הַבֶּטֶן|habeten|the stomach} {בְּסֵדֶר|beseder|fine, OK}.",
"No, my stomach is fine."
],
[
"{מָתַי|matai|when} {אַתָּה|ata|you (to a man)} {הוֹלֵךְ|holech|go, goes (a man)} {לָרוֹפֵא|larofe|to the doctor}? // {מָתַי|matai|when} {אַתְּ|at|you (to a woman)} {הוֹלֶכֶת|holechet|go, goes (a woman)} {לָרוֹפֵא|larofe|to the doctor}?",
"When do you go to the doctor?",
"{כְּשֶׁאֲנִי|ksheani|when I} {חוֹלֶה|chole|sick, ill (masculine)}. // {כְּשֶׁאֲנִי|ksheani|when I} {חוֹלָה|chola|sick, ill (feminine)}.",
"When I'm sick."
],
[
"{מָה|ma|what} {אוֹמְרִים|omrim|say (men, or a group)} {לְמִישֶׁהוּ|lemishehu|to someone; anyone} {שֶׁחוֹלֶה|shechole|that sick, ill (masculine)}?",
"What do you say to someone who is sick?",
"{רְפוּאָה|refu'a|healing · רְפוּאָה שְׁלֵמָה = get well soon} {שְׁלֵמָה|shlema|complete · רְפוּאָה שְׁלֵמָה = get well soon}!",
"Get well soon!"
]
],
"s": [
[
"What hurts? (to a man)",
"{מָה|ma|what} {כּוֹאֵב|ko'ev|hurts (a masculine thing) · כּוֹאֵב לִי הָרֹאשׁ = my head hurts} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have}?"
],
[
"Do you have a fever? (to a man)",
"{יֵשׁ|yesh|there is, there are} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {חוֹם|chom|a fever; heat}?"
],
[
"Do you feel well? (to a woman)",
"{אַתְּ|at|you (to a woman)} {מַרְגִּישָׁה|margisha|feel, feels (a woman)} {טוֹב|tov|good, well}?"
]
],
"x": [
[
"My head hurts.",
"{כּוֹאֵב|ko'ev|hurts (a masculine thing) · כּוֹאֵב לִי הָרֹאשׁ = my head hurts} {לִי|li|to me · יֵשׁ לִי = I have} {הָרֹאשׁ|harosh|the head}."
],
[
"My stomach hurts.",
"{כּוֹאֶבֶת|ko'evet|hurts (a feminine thing) · כּוֹאֶבֶת לִי הַבֶּטֶן = my stomach hurts} {לִי|li|to me · יֵשׁ לִי = I have} {הַבֶּטֶן|habeten|the stomach}."
],
[
"I don't feel well.",
"{אֲנִי|ani|I} {לֹא|lo|no, not} {מַרְגִּישׁ|margish|feel, feels (a man)} {טוֹב|tov|good, well}. // {אֲנִי|ani|I} {לֹא|lo|no, not} {מַרְגִּישָׁה|margisha|feel, feels (a woman)} {טוֹב|tov|good, well}."
],
[
"I need a doctor.",
"{אֲנִי|ani|I} {צָרִיךְ|tsarich|need, must (a man)} {רוֹפֵא|rofe|a doctor (a man)}. // {אֲנִי|ani|I} {צְרִיכָה|tsricha|need, must (a woman)} {רוֹפֵא|rofe|a doctor (a man)}."
],
[
"Get well soon!",
"{רְפוּאָה|refu'a|healing · רְפוּאָה שְׁלֵמָה = get well soon} {שְׁלֵמָה|shlema|complete · רְפוּאָה שְׁלֵמָה = get well soon}!"
]
]
},
{
"n": 57,
"id": "spx2",
"u": "x",
"t": "The weather and the seasons",
"he": "מה מזג האוויר?",
"sub": "Hot, cold, rain and sun: talk about the weather.",
"tb": [],
"cj": [],
"w": [
[
"מֶזֶג","mezeg",
"temper · מֶזֶג אֲוִויר = the weather"
],
[
"שֶׁמֶשׁ","shemesh",
"sun · יֵשׁ שֶׁמֶשׁ = it's sunny"
],
[
"נָעִים","na'im",
"pleasant, nice"
],
[
"מְעוּנָּן","me'unan",
"cloudy"
],
[
"חֹרֶף","choref",
"winter"
],
[
"אָבִיב","aviv",
"spring"
],
[
"סְתָיו","stav",
"autumn, fall"
]
],
"p": [
"<span class=bkin dir=rtl>{מָה|ma|what} {מֶזֶג|mezeg|temper · מֶזֶג אֲוִויר = the weather} {הָאֲוִויר|ha'avir|the air · מֶזֶג הָאֲוִויר = the weather}?</span> = What's the weather like? Answers: <span class=bkin dir=rtl>{חַם|cham|hot, warm}</span> = hot. <span class=bkin dir=rtl>{קַר|kar|cold}</span> = cold. <span class=bkin dir=rtl>{נָעִים|na'im|pleasant, nice}</span> = nice, pleasant.",
"<span class=bkin dir=rtl>{יֵשׁ|yesh|there is, there are} {שֶׁמֶשׁ|shemesh|sun · יֵשׁ שֶׁמֶשׁ = it's sunny}.</span> = It's sunny. <span class=bkin dir=rtl>{יוֹרֵד|yored|comes down · יוֹרֵד גֶּשֶׁם = it's raining} {גֶּשֶׁם|geshem|rain}.</span> = It's raining (rain comes down). <span class=bkin dir=rtl>{מְעוּנָּן|me'unan|cloudy}.</span> = It's cloudy.",
"The seasons: <span class=bkin dir=rtl>{קַיִץ|kayits|summer}</span> summer, <span class=bkin dir=rtl>{סְתָיו|stav|autumn, fall}</span> autumn, <span class=bkin dir=rtl>{חֹרֶף|choref|winter}</span> winter, <span class=bkin dir=rtl>{אָבִיב|aviv|spring}</span> spring. In the summer: <span class=bkin dir=rtl>{בַּקַּיִץ|bakayits|in the summer}</span>."
],
"d": [
[
"דנה",
"{מָה|ma|what} {מֶזֶג|mezeg|temper · מֶזֶג אֲוִויר = the weather} {הָאֲוִויר|ha'avir|the air · מֶזֶג הָאֲוִויר = the weather} {בִּירוּשָׁלַיִם|birushalayim|in Jerusalem}?",
"What's the weather like in Jerusalem?"
],
[
"דוד",
"{קַר|kar|cold}, {וְיוֹרֵד|veyored|and comes down} {גֶּשֶׁם|geshem|rain}. {וְאֶצְלֵךְ|ve'etslech|and at your place (to a woman)}?",
"Cold, and it's raining. And where you are?"
],
[
"דנה",
"{בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv} {נָעִים|na'im|pleasant, nice}. {יֵשׁ|yesh|there is, there are} {שֶׁמֶשׁ|shemesh|sun · יֵשׁ שֶׁמֶשׁ = it's sunny}.",
"In Tel Aviv it's nice. It's sunny."
],
[
"דוד",
"{כֵּן|ken|yes}, {בִּירוּשָׁלַיִם|birushalayim|in Jerusalem} {תָּמִיד|tamid|always} {יוֹתֵר|yoter|more} {קַר|kar|cold} {בַּחֹרֶף|bachoref|in the winter}.",
"Yes, in Jerusalem it's always colder in the winter."
],
[
"דנה",
"{אָז|az|then; so} {בּוֹא|bo|come! (to a man)} {לְתֵל|letel|to Tel} {אָבִיב|aviv|Aviv}!",
"So come to Tel Aviv!"
],
[
"דוד",
"{אָבוֹא|avo|I will come} {בָּאָבִיב|ba'aviv|in the spring}!",
"I'll come in the spring!"
]
],
"q": [
[
"{מָה|ma|what} {מֶזֶג|mezeg|temper · מֶזֶג אֲוִויר = the weather} {הָאֲוִויר|ha'avir|the air · מֶזֶג הָאֲוִויר = the weather} {בִּירוּשָׁלַיִם|birushalayim|in Jerusalem}?",
"What's the weather like in Jerusalem?",
"{קַר|kar|cold}, {וְיוֹרֵד|veyored|and comes down} {גֶּשֶׁם|geshem|rain}.",
"Cold, and it's raining."
],
[
"{וְמָה|vema|and what} {מֶזֶג|mezeg|temper · מֶזֶג אֲוִויר = the weather} {הָאֲוִויר|ha'avir|the air · מֶזֶג הָאֲוִויר = the weather} {בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv}?",
"And what's the weather like in Tel Aviv?",
"{נָעִים|na'im|pleasant, nice}, {וְיֵשׁ|veyesh|and there is, there are} {שֶׁמֶשׁ|shemesh|sun · יֵשׁ שֶׁמֶשׁ = it's sunny}.",
"Nice, and it's sunny."
],
[
"{מָתַי|matai|when} {דָּוִד|david|David} {יָבוֹא|yavo|he will come} {לְתֵל|letel|to Tel} {אָבִיב|aviv|Aviv}?",
"When will David come to Tel Aviv?",
"{בָּאָבִיב|ba'aviv|in the spring}.",
"In the spring."
],
[
"{מָה|ma|what} {מֶזֶג|mezeg|temper · מֶזֶג אֲוִויר = the weather} {הָאֲוִויר|ha'avir|the air · מֶזֶג הָאֲוִויר = the weather} {אֶצְלְךָ|etslecha|at your place (to a man)} {הַיּוֹם|hayom|today}? // {מָה|ma|what} {מֶזֶג|mezeg|temper · מֶזֶג אֲוִויר = the weather} {הָאֲוִויר|ha'avir|the air · מֶזֶג הָאֲוִויר = the weather} {אֶצְלֵךְ|etslech|at your place (to a woman)} {הַיּוֹם|hayom|today}?",
"What's the weather like where you are today?",
"{הַיּוֹם|hayom|today} {חַם|cham|hot, warm}, {וְיֵשׁ|veyesh|and there is, there are} {שֶׁמֶשׁ|shemesh|sun · יֵשׁ שֶׁמֶשׁ = it's sunny}.",
"Today it's hot, and it's sunny."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {אוֹהֵב|ohev|love, like, loves (a man)} {יוֹתֵר|yoter|more}, {קַיִץ|kayits|summer} {אוֹ|o|or} {חֹרֶף|choref|winter}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)} {יוֹתֵר|yoter|more}, {קַיִץ|kayits|summer} {אוֹ|o|or} {חֹרֶף|choref|winter}?",
"What do you like more, summer or winter?",
"{אֲנִי|ani|I} {אוֹהֵב|ohev|love, like, loves (a man)} {יוֹתֵר|yoter|more} {אֶת|et|(marks a definite object; not translated)} {הַחֹרֶף|hachoref|the winter}. // {אֲנִי|ani|I} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)} {יוֹתֵר|yoter|more} {אֶת|et|(marks a definite object; not translated)} {הַחֹרֶף|hachoref|the winter}.",
"I like the winter more."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, does (a man)} {כְּשֶׁיּוֹרֵד|ksheyored|when … comes down · כְּשֶׁיּוֹרֵד גֶּשֶׁם = when it rains} {גֶּשֶׁם|geshem|rain}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {עוֹשָׂה|osa|do, does (a woman)} {כְּשֶׁיּוֹרֵד|ksheyored|when … comes down · כְּשֶׁיּוֹרֵד גֶּשֶׁם = when it rains} {גֶּשֶׁם|geshem|rain}?",
"What do you do when it rains?",
"{אֲנִי|ani|I} {נִשְׁאָר|nish'ar|stay, stays (a man)} {בַּבַּיִת|babayit|at home}. // {אֲנִי|ani|I} {נִשְׁאֶרֶת|nish'eret|stay, stays (a woman)} {בַּבַּיִת|babayit|at home}.",
"I stay home."
],
[
"{חַם|cham|hot, warm} {בְּיִשְׂרָאֵל|beyisra'el|in Israel} {בַּקַּיִץ|bakayits|in the summer}?",
"Is it hot in Israel in the summer?",
"{כֵּן|ken|yes}, {חַם|cham|hot, warm} {מְאוֹד|me'od|very}!",
"Yes, very hot!"
],
[
"{מָתַי|matai|when} {כְּדַאי|kedai|it's worth it; you should} {לְטַיֵּל|letayel|to go out and about; to travel, to take a trip} {בְּיִשְׂרָאֵל|beyisra'el|in Israel}?",
"When is it worth traveling in Israel?",
"{בָּאָבִיב|ba'aviv|in the spring} {אוֹ|o|or} {בַּסְּתָיו|bastav|in the autumn}.",
"In the spring or in the autumn."
]
],
"s": [
[
"What's the weather like?",
"{מָה|ma|what} {מֶזֶג|mezeg|temper · מֶזֶג אֲוִויר = the weather} {הָאֲוִויר|ha'avir|the air · מֶזֶג הָאֲוִויר = the weather}?"
],
[
"Is it cold there?",
"{קַר|kar|cold} {שָׁם|sham|there}?"
],
[
"Do you like the winter? (to a man)",
"{אַתָּה|ata|you (to a man)} {אוֹהֵב|ohev|love, like, loves (a man)} {אֶת|et|(marks a definite object; not translated)} {הַחֹרֶף|hachoref|the winter}?"
]
],
"x": [
[
"It's hot today.",
"{הַיּוֹם|hayom|today} {חַם|cham|hot, warm}."
],
[
"It's raining.",
"{יוֹרֵד|yored|comes down · יוֹרֵד גֶּשֶׁם = it's raining} {גֶּשֶׁם|geshem|rain}."
],
[
"In the summer it's very hot.",
"{בַּקַּיִץ|bakayits|in the summer} {חַם|cham|hot, warm} {מְאוֹד|me'od|very}."
],
[
"It's cloudy and cold.",
"{מְעוּנָּן|me'unan|cloudy} {וְקַר|vekar|and cold}."
],
[
"It's nice today.",
"{הַיּוֹם|hayom|today} {נָעִים|na'im|pleasant, nice}."
]
]
},
{
"n": 58,
"id": "spx3",
"u": "x",
"t": "Months, dates and years",
"he": "מתי יום ההולדת שלך?",
"sub": "Say a date, a month and a year: birthdays, trips and plans.",
"tb": [],
"cj": [],
"w": [
[
"תַּאֲרִיךְ","ta'arich",
"a date"
],
[
"יָנוּאָר","yanu'ar",
"January"
],
[
"מֶרְץ","merts",
"March"
],
[
"מַאי","mai",
"May"
],
[
"יוּנִי","yuni",
"June"
],
[
"אוֹגוּסְט","ogust",
"August"
],
[
"אַלְפַּיִם","alpayim",
"two thousand"
]
],
"p": [
"The months sound almost like in English: <span class=bkin dir=rtl>{יָנוּאָר|yanu'ar|January}</span>, <span class=bkin dir=rtl>{פֶבְּרוּאָר|febru'ar|February}</span>, <span class=bkin dir=rtl>{מֶרְץ|merts|March}</span>, <span class=bkin dir=rtl>{אַפְּרִיל|april|April}</span>, <span class=bkin dir=rtl>{מַאי|mai|May}</span>, <span class=bkin dir=rtl>{יוּנִי|yuni|June}</span>, <span class=bkin dir=rtl>{יוּלִי|yuli|July}</span>, <span class=bkin dir=rtl>{אוֹגוּסְט|ogust|August}</span>, <span class=bkin dir=rtl>{סֶפְּטֶמְבֶּר|september|September}</span>, <span class=bkin dir=rtl>{אוֹקְטוֹבֶּר|oktober|October}</span>, <span class=bkin dir=rtl>{נוֹבֶמְבֶּר|november|November}</span>, <span class=bkin dir=rtl>{דֶּצֶמְבֶּר|detsember|December}</span>. In May: <span class=bkin dir=rtl>{בְּמַאי|bemai|in May}</span>.",
"A date: the day, then <span class=bkin dir=rtl>{בְּ|be|in}</span> + the month: <span class=bkin dir=rtl>{עֶשְׂרִים|esrim|twenty} {בְּמֶרְץ|bemerts|in March}</span> = March 20. The day uses the price numbers: <span class=bkin dir=rtl>{חֲמִשָּׁה|chamisha|five (with a masculine word)} {בְּיוּנִי|beyuni|in June}</span> = June 5.",
"Years: <span class=bkin dir=rtl>{אַלְפַּיִם|alpayim|two thousand}</span> = 2000. <span class=bkin dir=rtl>{אַלְפַּיִם|alpayim|two thousand} {עֶשְׂרִים|esrim|twenty} {וְאַרְבַּע|ve'arba|and four}</span> = 2024.",
"<span class=bkin dir=rtl>{מָה|ma|what} {הַתַּאֲרִיךְ|hata'arich|the date} {הַיּוֹם|hayom|today}?</span> = What's the date today?"
],
"d": [
[
"מיכל",
"{יוֹסִי|yosi|Yossi}, {מָתַי|matai|when} {יוֹם|yom|day} {הַהוּלֶדֶת|hahuledet|the birth · יוֹם הַהוּלֶדֶת = the birthday} {שֶׁלְּךָ|shelcha|your, yours (to a man)}?",
"Yossi, when is your birthday?"
],
[
"יוסי",
"{בַּחֲמִשָּׁה|bachamisha|in the five (with a masculine word)} {בְּיוּנִי|beyuni|in June}. {וְשֶׁלָּךְ|veshelach|and your, yours (to a woman)}?",
"On June 5. And yours?"
],
[
"מיכל",
"{בְּעֶשְׂרִים|be'esrim|in twenty} {בְּמֶרְץ|bemerts|in March}.",
"On March 20."
],
[
"יוסי",
"{עֶשְׂרִים|esrim|twenty} {בְּמֶרְץ|bemerts|in March}? {זֶה|ze|this, it} {בְּעוֹד|be'od|in (… from now) · בְּעוֹד שָׁבוּעַ = in a week} {שָׁבוּעַ|shavu'a|a week}!",
"March 20? That's in a week!"
],
[
"מיכל",
"{כֵּן|ken|yes}! {וְהַשָּׁנָה|vehashana|and this year} {אֲנִי|ani|I} {בַּת|bat|aged (a woman, a girl) · בַּת כַּמָּה? = how old?} {שְׁלוֹשִׁים|shloshim|thirty}.",
"Yes! And this year I'm thirty."
],
[
"יוסי",
"{וַאו|wow|wow!}! {מַזָּל|mazal|luck · מַזָּל טוֹב = congratulations} {טוֹב|tov|good, well}!",
"Wow! Congratulations!"
]
],
"q": [
[
"{מָתַי|matai|when} {יוֹם|yom|day} {הַהוּלֶדֶת|hahuledet|the birth · יוֹם הַהוּלֶדֶת = the birthday} {שֶׁל|shel|of, belonging to} {יוֹסִי|yosi|Yossi}?",
"When is Yossi's birthday?",
"{בַּחֲמִשָּׁה|bachamisha|in the five (with a masculine word)} {בְּיוּנִי|beyuni|in June}.",
"On June 5."
],
[
"{מָתַי|matai|when} {יוֹם|yom|day} {הַהוּלֶדֶת|hahuledet|the birth · יוֹם הַהוּלֶדֶת = the birthday} {שֶׁל|shel|of, belonging to} {מִיכַל|michal|Michal}?",
"When is Michal's birthday?",
"{בְּעֶשְׂרִים|be'esrim|in twenty} {בְּמֶרְץ|bemerts|in March}.",
"On March 20."
],
[
"{בַּת|bat|aged (a woman, a girl) · בַּת כַּמָּה? = how old?} {כַּמָּה|kama|how many, how much} {מִיכַל|michal|Michal} {הַשָּׁנָה|hashana|this year}?",
"How old is Michal this year?",
"{שְׁלוֹשִׁים|shloshim|thirty}.",
"Thirty."
],
[
"{מָתַי|matai|when} {יוֹם|yom|day} {הַהוּלֶדֶת|hahuledet|the birth · יוֹם הַהוּלֶדֶת = the birthday} {שֶׁלְּךָ|shelcha|your, yours (to a man)}? // {מָתַי|matai|when} {יוֹם|yom|day} {הַהוּלֶדֶת|hahuledet|the birth · יוֹם הַהוּלֶדֶת = the birthday} {שֶׁלָּךְ|shelach|your, yours (to a woman)}?",
"When is your birthday?",
"{בְּעֶשְׂרִים|be'esrim|in twenty} {בְּאוֹגוּסְט|beogust|in August}.",
"On August 20."
],
[
"{בְּאֵיזֶה|be'eize|in which (masculine); what a…} {חוֹדֶשׁ|chodesh|a month} {הֲכִי|hachi|the most · הֲכִי טוֹב = the best} {חַם|cham|hot, warm} {בְּיִשְׂרָאֵל|beyisra'el|in Israel}?",
"In which month is it hottest in Israel?",
"{בְּאוֹגוּסְט|beogust|in August}.",
"In August."
],
[
"{בְּאֵיזֶה|be'eize|in which (masculine); what a…} {חוֹדֶשׁ|chodesh|a month} {אַתָּה|ata|you (to a man)} {נוֹסֵעַ|nose'a|go, travel, goes (a man)} {לְחוּפְשָׁה|lechufsha|to a vacation, a holiday}? // {בְּאֵיזֶה|be'eize|in which (masculine); what a…} {חוֹדֶשׁ|chodesh|a month} {אַתְּ|at|you (to a woman)} {נוֹסַעַת|nosa'at|go, travel, goes (a woman)} {לְחוּפְשָׁה|lechufsha|to a vacation, a holiday}?",
"In which month are you going on vacation?",
"{בְּמַאי|bemai|in May}.",
"In May."
],
[
"{בְּאֵיזוֹ|be'eizo|at which · בְּאֵיזוֹ שָׁעָה = at what time} {שָׁנָה|shana|a year} {הָיִיתָ|hayita|you were (to a man)} {בְּיִשְׂרָאֵל|beyisra'el|in Israel}? // {בְּאֵיזוֹ|be'eizo|at which · בְּאֵיזוֹ שָׁעָה = at what time} {שָׁנָה|shana|a year} {הָיִית|hayit|you were (to a woman)} {בְּיִשְׂרָאֵל|beyisra'el|in Israel}?",
"In which year were you in Israel?",
"{בְּאַלְפַּיִם|be'alpayim|in two thousand} {עֶשְׂרִים|esrim|twenty} {וְאַרְבַּע|ve'arba|and four}.",
"In 2024."
],
[
"{מָה|ma|what} {הַתַּאֲרִיךְ|hata'arich|the date} {הַיּוֹם|hayom|today}?",
"What's the date today?",
"{הַיּוֹם|hayom|today} {עֶשְׂרִים|esrim|twenty} {בְּמֶרְץ|bemerts|in March}.",
"Today is March 20."
]
],
"s": [
[
"When is your birthday? (to a man)",
"{מָתַי|matai|when} {יוֹם|yom|day} {הַהוּלֶדֶת|hahuledet|the birth · יוֹם הַהוּלֶדֶת = the birthday} {שֶׁלְּךָ|shelcha|your, yours (to a man)}?"
],
[
"What's the date today?",
"{מָה|ma|what} {הַתַּאֲרִיךְ|hata'arich|the date} {הַיּוֹם|hayom|today}?"
],
[
"In which month?",
"{בְּאֵיזֶה|be'eize|in which (masculine); what a…} {חוֹדֶשׁ|chodesh|a month}?"
]
],
"x": [
[
"My birthday is on June 5.",
"{יוֹם|yom|day} {הַהוּלֶדֶת|hahuledet|the birth · יוֹם הַהוּלֶדֶת = the birthday} {שֶׁלִּי|sheli|my, mine} {בַּחֲמִשָּׁה|bachamisha|in the five (with a masculine word)} {בְּיוּנִי|beyuni|in June}."
],
[
"In August it's very hot.",
"{בְּאוֹגוּסְט|beogust|in August} {חַם|cham|hot, warm} {מְאוֹד|me'od|very}."
],
[
"I was in Israel in 2024.",
"{הָיִיתִי|hayiti|I was} {בְּיִשְׂרָאֵל|beyisra'el|in Israel} {בְּאַלְפַּיִם|be'alpayim|in two thousand} {עֶשְׂרִים|esrim|twenty} {וְאַרְבַּע|ve'arba|and four}."
],
[
"Today is March 20.",
"{הַיּוֹם|hayom|today} {עֶשְׂרִים|esrim|twenty} {בְּמֶרְץ|bemerts|in March}."
]
]
},
{
"n": 59,
"id": "spx4",
"u": "x",
"t": "Colors and clothes",
"he": "חולצה כחולה",
"sub": "Colors, clothes, and what you're wearing.",
"tb": [
{
"inf": "{לִלְבּוֹשׁ|lilbosh|to wear}",
"root": "ל-ב-שׁ",
"f": [
"{לוֹבֵשׁ|lovesh|wear, wears (a man)}",
"{לוֹבֶשֶׁת|loveshet|wear, wears (a woman)}",
"{לוֹבְשִׁים|lovshim|wear (men, or a group)}",
"{לוֹבְשׁוֹת|lovshot|wear (women)}"
],
"k": "p"
}
],
"cj": [],
"w": [
[
"צֶבַע","tseva",
"a color"
],
[
"אָדוֹם","adom",
"red (masculine)"
],
[
"כָּחוֹל","kachol",
"blue (masculine)"
],
[
"יָרוֹק","yarok",
"green (masculine)"
],
[
"צָהוֹב","tsahov",
"yellow (masculine)"
],
[
"שָׁחוֹר","shachor",
"black (masculine)"
],
[
"לָבָן","lavan",
"white (masculine)"
],
[
"חוּלְצָה","chultsa",
"a shirt"
],
[
"מִכְנָסַיִם","michnasayim",
"trousers, pants (plural)"
],
[
"נַעֲלַיִים","na'alayim",
"shoes (plural)"
],
[
"לִלְבּוֹשׁ","lilbosh",
"to wear"
]
],
"p": [
"Colors are describing words. They come after the thing, and they match it: <span class=bkin dir=rtl>{כּוֹבַע|kova|a hat} {אָדוֹם|adom|red (masculine)}</span> (masculine), <span class=bkin dir=rtl>{חוּלְצָה|chultsa|a shirt} {אֲדוּמָּה|aduma|red (feminine)}</span> (feminine).",
"Plural: <span class=bkin dir=rtl>{מִכְנָסַיִם|michnasayim|trousers, pants (plural)} {כְּחוּלִּים|kchulim|blue (masculine plural)}</span> (masculine), <span class=bkin dir=rtl>{נַעֲלַיִים|na'alayim|shoes (plural)} {שְׁחוֹרוֹת|shchorot|black (feminine plural)}</span> (feminine).",
"<span class=bkin dir=rtl>{לוֹבֵשׁ|lovesh|wear, wears (a man)}</span> / <span class=bkin dir=rtl>{לוֹבֶשֶׁת|loveshet|wear, wears (a woman)}</span> = wear, wears: <span class=bkin dir=rtl>{הִיא|hi|she} {לוֹבֶשֶׁת|loveshet|wear, wears (a woman)} {שִׂמְלָה|simla|a dress} {לְבָנָה|levana|white (feminine)}.</span> = She's wearing a white dress.",
"<span class=bkin dir=rtl>{אֵיזֶה|eize|which (masculine); what a…} {צֶבַע|tseva|a color}?</span> = What color?"
],
"d": [
[
"מוכרת",
"{שָׁלוֹם|shalom|hello}, {אֶפְשָׁר|efshar|it's possible; may I…?} {לַעֲזוֹר|la'azor|to help}?",
"Hello, can I help?"
],
[
"דנה",
"{כֵּן|ken|yes}, {אֲנִי|ani|I} {מְחַפֶּשֶׂת|mechapeset|look for, looks for (a woman)} {חוּלְצָה|chultsa|a shirt}.",
"Yes, I'm looking for a shirt."
],
[
"מוכרת",
"{אֵיזֶה|eize|which (masculine); what a…} {צֶבַע|tseva|a color}?",
"What color?"
],
[
"דנה",
"{כְּחוּלָּה|kchula|blue (feminine)} {אוֹ|o|or} {יְרוּקָּה|yeruka|green (feminine)}.",
"Blue or green."
],
[
"מוכרת",
"{יֵשׁ|yesh|there is, there are} {לָנוּ|lanu|to us · יֵשׁ לָנוּ = we have} {חוּלְצָה|chultsa|a shirt} {כְּחוּלָּה|kchula|blue (feminine)} {יָפָה|yafa|beautiful, nice (feminine)} {מְאוֹד|me'od|very}.",
"We have a very nice blue shirt."
],
[
"דנה",
"{כַּמָּה|kama|how many, how much} {הִיא|hi|she} {עוֹלָה|ola|cost, costs (a woman)}?",
"How much does it cost?"
],
[
"מוכרת",
"{מֵאָה|me'a|a hundred} {שְׁקָלִים|shkalim|shekels}.",
"A hundred shekels."
],
[
"דנה",
"{טוֹב|tov|good, well}, {אֲנִי|ani|I} {לוֹקַחַת|lokachat|take, takes (a woman)} {אוֹתָהּ|ota|her, it}!",
"OK, I'll take it!"
]
],
"q": [
[
"{מָה|ma|what} {דָּנָה|dana|Dana} {מְחַפֶּשֶׂת|mechapeset|look for, looks for (a woman)}?",
"What is Dana looking for?",
"{חוּלְצָה|chultsa|a shirt}.",
"A shirt."
],
[
"{אֵיזֶה|eize|which (masculine); what a…} {צֶבַע|tseva|a color} {הִיא|hi|she} {רוֹצָה|rotsa|want, wants (a woman)}?",
"What color does she want?",
"{כְּחוּלָּה|kchula|blue (feminine)} {אוֹ|o|or} {יְרוּקָּה|yeruka|green (feminine)}.",
"Blue or green."
],
[
"{כַּמָּה|kama|how many, how much} {עוֹלָה|ola|cost, costs (a woman)} {הַחוּלְצָה|hachultsa|the shirt}?",
"How much does the shirt cost?",
"{מֵאָה|me'a|a hundred} {שְׁקָלִים|shkalim|shekels}.",
"A hundred shekels."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {לוֹבֵשׁ|lovesh|wear, wears (a man)} {עַכְשָׁיו|achshav|now}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {לוֹבֶשֶׁת|loveshet|wear, wears (a woman)} {עַכְשָׁיו|achshav|now}?",
"What are you wearing now?",
"{אֲנִי|ani|I} {לוֹבֵשׁ|lovesh|wear, wears (a man)} {חוּלְצָה|chultsa|a shirt} {לְבָנָה|levana|white (feminine)} {וְמִכְנָסַיִם|vemichnasayim|and trousers} {כְּחוּלִּים|kchulim|blue (masculine plural)}. // {אֲנִי|ani|I} {לוֹבֶשֶׁת|loveshet|wear, wears (a woman)} {חוּלְצָה|chultsa|a shirt} {לְבָנָה|levana|white (feminine)} {וְמִכְנָסַיִם|vemichnasayim|and trousers} {כְּחוּלִּים|kchulim|blue (masculine plural)}.",
"I'm wearing a white shirt and blue trousers."
],
[
"{מָה|ma|what} {הַצֶּבַע|hatseva|the color} {שֶׁאַתָּה|she'ata|that you (to a man)} {הֲכִי|hachi|the most · הֲכִי טוֹב = the best} {אוֹהֵב|ohev|love, like, loves (a man)}? // {מָה|ma|what} {הַצֶּבַע|hatseva|the color} {שֶׁאַתְּ|she'at|that you (to a woman)} {הֲכִי|hachi|the most · הֲכִי טוֹב = the best} {אוֹהֶבֶת|ohevet|love, like, loves (a woman)}?",
"What's the color you like best?",
"{כָּחוֹל|kachol|blue (masculine)}.",
"Blue."
],
[
"{אֵיזֶה|eize|which (masculine); what a…} {צֶבַע|tseva|a color} {הַנַּעֲלַיִים|hana'alayim|the shoes} {שֶׁלְּךָ|shelcha|your, yours (to a man)}? // {אֵיזֶה|eize|which (masculine); what a…} {צֶבַע|tseva|a color} {הַנַּעֲלַיִים|hana'alayim|the shoes} {שֶׁלָּךְ|shelach|your, yours (to a woman)}?",
"What color are your shoes?",
"{הֵן|hen|they (women)} {שְׁחוֹרוֹת|shchorot|black (feminine plural)}.",
"They're black."
],
[
"{אֵיזֶה|eize|which (masculine); what a…} {צֶבַע|tseva|a color} {הַשָּׁמַיִם|hashamayim|the sky}?",
"What color is the sky?",
"{הַשָּׁמַיִם|hashamayim|the sky} {כְּחוּלִּים|kchulim|blue (masculine plural)}.",
"The sky is blue."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {לוֹבֵשׁ|lovesh|wear, wears (a man)} {בַּחֹרֶף|bachoref|in the winter}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {לוֹבֶשֶׁת|loveshet|wear, wears (a woman)} {בַּחֹרֶף|bachoref|in the winter}?",
"What do you wear in the winter?",
"{בַּחֹרֶף|bachoref|in the winter} {אֲנִי|ani|I} {לוֹבֵשׁ|lovesh|wear, wears (a man)} {מְעִיל|me'il|a coat}. // {בַּחֹרֶף|bachoref|in the winter} {אֲנִי|ani|I} {לוֹבֶשֶׁת|loveshet|wear, wears (a woman)} {מְעִיל|me'il|a coat}.",
"In the winter I wear a coat."
]
],
"s": [
[
"What color?",
"{אֵיזֶה|eize|which (masculine); what a…} {צֶבַע|tseva|a color}?"
],
[
"How much does the shirt cost?",
"{כַּמָּה|kama|how many, how much} {עוֹלָה|ola|cost, costs (a woman)} {הַחוּלְצָה|hachultsa|the shirt}?"
],
[
"Is there this in blue?",
"{יֵשׁ|yesh|there is, there are} {אֶת|et|(marks a definite object; not translated)} {זֶה|ze|this, it} {בְּכָחוֹל|bechachol|in blue}?"
]
],
"x": [
[
"I'm looking for a red shirt.",
"{אֲנִי|ani|I} {מְחַפֵּשׂ|mechapes|look for, looks for (a man)} {חוּלְצָה|chultsa|a shirt} {אֲדוּמָּה|aduma|red (feminine)}. // {אֲנִי|ani|I} {מְחַפֶּשֶׂת|mechapeset|look for, looks for (a woman)} {חוּלְצָה|chultsa|a shirt} {אֲדוּמָּה|aduma|red (feminine)}."
],
[
"He's wearing a black hat.",
"{הוּא|hu|he} {לוֹבֵשׁ|lovesh|wear, wears (a man)} {כּוֹבַע|kova|a hat} {שָׁחוֹר|shachor|black (masculine)}."
],
[
"My shoes are white.",
"{הַנַּעֲלַיִים|hana'alayim|the shoes} {שֶׁלִּי|sheli|my, mine} {לְבָנוֹת|levanot|white (feminine plural)}."
],
[
"She's wearing a yellow dress.",
"{הִיא|hi|she} {לוֹבֶשֶׁת|loveshet|wear, wears (a woman)} {שִׂמְלָה|simla|a dress} {צְהוּבָּה|tsehuba|yellow (feminine)}."
]
]
},
{
"n": 60,
"id": "spx5",
"u": "x",
"t": "For me, to me, about me, from me",
"he": "בשבילי, אליי, עליי, ממני",
"sub": "Four more small words with the endings you know.",
"tb": [
{
"inf": "{בִּשְׁבִיל|bishvil|for}",
"root": "for",
"f": [
"{בִּשְׁבִילִי|bishvili|for me}",
"{בִּשְׁבִילְךָ|bishvilcha|for you (to a man)}",
"{בִּשְׁבִילֵךְ|bishvilech|for you (to a woman)}",
"{בִּשְׁבִילוֹ|bishvilo|for him}",
"{בִּשְׁבִילָהּ|bishvila|for her}",
"{בִּשְׁבִילֵנוּ|bishvilenu|for us}",
"{בִּשְׁבִילְכֶם|bishvilchem|for you (to men, or a group)}",
"{בִּשְׁבִילְכֶן|bishvilchen|for you (to women)}",
"{בִּשְׁבִילָם|bishvilam|for them (men, or a group)}",
"{בִּשְׁבִילָן|bishvilan|for them (women)}"
],
"k": "x"
},
{
"inf": "{אֶל|el|to (toward someone)}",
"root": "to",
"f": [
"{אֵלַי|elay|to me}",
"{אֵלֶיךָ|elecha|to you (to a man)}",
"{אֵלַיִךְ|elayich|to you (to a woman)}",
"{אֵלָיו|elav|to him}",
"{אֵלֶיהָ|eleha|to her}",
"{אֵלֵינוּ|elenu|to us}",
"{אֲלֵיכֶם|alechem|to you (to men, or a group)}",
"{אֲלֵיכֶן|alechen|to you (to women)}",
"{אֲלֵיהֶם|alehem|to them (men, or a group)}",
"{אֲלֵיהֶן|alehen|to them (women)}"
],
"k": "x"
},
{
"inf": "{עַל|al|about; on}",
"root": "about",
"f": [
"{עָלַי|alay|about me, on me}",
"{עָלֶיךָ|alecha|about you (to a man)}",
"{עָלַיִךְ|alayich|about you (to a woman)}",
"{עָלָיו|alav|about him}",
"{עָלֶיהָ|aleha|about her}",
"{עָלֵינוּ|alenu|about us}",
"{עֲלֵיכֶם|alechem|about you (to men, or a group)}",
"{עֲלֵיכֶן|alechen|about you (to women)}",
"{עֲלֵיהֶם|alehem|about them (men, or a group)}",
"{עֲלֵיהֶן|alehen|about them (women)}"
],
"k": "x"
},
{
"inf": "{מִן|min|from}",
"root": "from",
"f": [
"{מִמֶּנִּי|mimeni|from me}",
"{מִמְּךָ|mimcha|from you (to a man)}",
"{מִמֵּךְ|mimech|from you (to a woman)}",
"{מִמֶּנּוּ|mimenu|from him}",
"{מִמֶּנָּה|mimena|from her}",
"{מֵאִיתָּנוּ|me'itanu|from us}",
"{מִכֶּם|mikem|from you (to men, or a group)}",
"{מִכֶּן|miken|from you (to women)}",
"{מֵהֶם|mehem|from them (men, or a group)}",
"{מֵהֶן|mehen|from them (women)}"
],
"k": "x"
}
],
"cj": [],
"w": [
[
"בִּשְׁבִיל","bishvil",
"for"
],
[
"אֶל","el",
"to (toward someone)"
],
[
"מִן","min",
"from"
]
],
"p": [
"You know <span class=bkin dir=rtl>{לִי|li|to me · יֵשׁ לִי = I have}</span>, <span class=bkin dir=rtl>{אִתִּי|iti|with me}</span>, <span class=bkin dir=rtl>{אֶצְלִי|etsli|at my place}</span>. More small words take the same endings, so you can often guess them.",
"<span class=bkin dir=rtl>{בִּשְׁבִיל|bishvil|for}</span> = for: <span class=bkin dir=rtl>{זֶה|ze|this, it} {בִּשְׁבִילְךָ|bishvilcha|for you (to a man)}!</span> = This is for you!",
"<span class=bkin dir=rtl>{אֶל|el|to (toward someone)}</span> = to (toward someone): <span class=bkin dir=rtl>{תִּתְקַשֵּׁר|titkasher|you will call (to a man)} {אֵלַי|elay|to me}!</span> = Call me! Israelis often say <span class=bkin dir=rtl>{לִי|li|to me · יֵשׁ לִי = I have}</span> here too.",
"<span class=bkin dir=rtl>{עַל|al|about; on}</span> = about: <span class=bkin dir=rtl>{אֲנִי|ani|I} {חוֹשֵׁב|choshev|think, thinks (a man)} {עָלַיִךְ|alayich|about you (to a woman)}.</span> = I'm thinking about you.",
"<span class=bkin dir=rtl>{מִן|min|from}</span> = from: <span class=bkin dir=rtl>{קִיבַּלְתִּי|kibalti|I got, I received} {מִמֶּנּוּ|mimenu|from him} {הוֹדָעָה|hoda'a|a message}.</span> = I got a message from him."
],
"d": [
[
"דנה",
"{יוֹסִי|yosi|Yossi}, {זֶה|ze|this, it} {בִּשְׁבִילְךָ|bishvilcha|for you (to a man)}!",
"Yossi, this is for you!"
],
[
"יוסי",
"{מַתָּנָה|matana|a gift, a present}? {מִמִּי|mimi|from whom}?",
"A gift? From whom?"
],
[
"דנה",
"{מִמֶּנִּי|mimeni|from me} {וְמִמִּיכַל|vemimichal|and from Michal}.",
"From me and from Michal."
],
[
"יוסי",
"{תּוֹדָה|toda|thank you, thanks}! {אֲנִי|ani|I} {אֶתְקַשֵּׁר|etkasher|I will call} {אֵלֶיהָ|eleha|to her} {הָעֶרֶב|ha'erev|this evening, tonight}.",
"Thanks! I'll call her this evening."
],
[
"דנה",
"{הִיא|hi|she} {דִּבְּרָה|dibra|she spoke} {עָלֶיךָ|alecha|about you (to a man)} {כָּל|kol|every · כָּל יוֹם = every day} {הַיּוֹם|hayom|today}!",
"She talked about you all day!"
],
[
"יוסי",
"{עָלַי|alay|about me, on me}? {מָה|ma|what} {הִיא|hi|she} {אָמְרָה|amra|she said}?",
"About me? What did she say?"
],
[
"דנה",
"{שֶׁאַתָּה|she'ata|that you (to a man)} {הֶחָבֵר|hechaver|the friend (a man)} {הֲכִי|hachi|the most · הֲכִי טוֹב = the best} {טוֹב|tov|good, well} {שֶׁלָּהּ|shela|her, hers}.",
"That you're her best friend."
]
],
"q": [
[
"{בִּשְׁבִיל|bishvil|for} {מִי|mi|who} {הַמַּתָּנָה|hamatana|the gift, a present}?",
"Who is the gift for?",
"{בִּשְׁבִיל|bishvil|for} {יוֹסִי|yosi|Yossi}.",
"For Yossi."
],
[
"{מִמִּי|mimi|from whom} {הַמַּתָּנָה|hamatana|the gift, a present}?",
"Who is the gift from?",
"{מִדָּנָה|midana|from Dana} {וְמִמִּיכַל|vemimichal|and from Michal}.",
"From Dana and from Michal."
],
[
"{לְמִי|lemi|to who} {יוֹסִי|yosi|Yossi} {יִתְקַשֵּׁר|yitkasher|he will call} {הָעֶרֶב|ha'erev|this evening, tonight}?",
"Who will Yossi call this evening?",
"{לְמִיכַל|lemichal|to Michal}.",
"Michal."
],
[
"{עַל|al|about; on} {מִי|mi|who} {מִיכַל|michal|Michal} {דִּבְּרָה|dibra|she spoke}?",
"Who did Michal talk about?",
"{עַל|al|about; on} {יוֹסִי|yosi|Yossi}.",
"About Yossi."
],
[
"{מִי|mi|who} {מִתְקַשֵּׁר|mitkasher|call, calls (a man)} {אֵלֶיךָ|elecha|to you (to a man)} {הֲכִי|hachi|the most · הֲכִי טוֹב = the best} {הַרְבֵּה|harbe|a lot of, many}? // {מִי|mi|who} {מִתְקַשֵּׁר|mitkasher|call, calls (a man)} {אֵלַיִךְ|elayich|to you (to a woman)} {הֲכִי|hachi|the most · הֲכִי טוֹב = the best} {הַרְבֵּה|harbe|a lot of, many}?",
"Who calls you the most?",
"{אִמָּא|ima|mom, mother} {שֶׁלִּי|sheli|my, mine}!",
"My mom!"
],
[
"{עַל|al|about; on} {מָה|ma|what} {אַתָּה|ata|you (to a man)} {חוֹשֵׁב|choshev|think, thinks (a man)} {עַכְשָׁיו|achshav|now}? // {עַל|al|about; on} {מָה|ma|what} {אַתְּ|at|you (to a woman)} {חוֹשֶׁבֶת|choshevet|think, thinks (a woman)} {עַכְשָׁיו|achshav|now}?",
"What are you thinking about now?",
"{עַל|al|about; on} {הַשִּׁיעוּר|hashi'ur|the lesson}.",
"About the lesson."
],
[
"{מִמִּי|mimi|from whom} {אַתָּה|ata|you (to a man)} {לוֹמֵד|lomed|learn, study (a man)} {עִבְרִית|ivrit|Hebrew}? // {מִמִּי|mimi|from whom} {אַתְּ|at|you (to a woman)} {לוֹמֶדֶת|lomedet|learn, study (a woman)} {עִבְרִית|ivrit|Hebrew}?",
"Who are you learning Hebrew from?",
"{מִמְּךָ|mimcha|from you (to a man)}!",
"From you!"
],
[
"{לְמִי|lemi|to who} {אַתָּה|ata|you (to a man)} {קוֹנֶה|kone|buy, buys (a man)} {מַתָּנוֹת|matanot|gifts}? // {לְמִי|lemi|to who} {אַתְּ|at|you (to a woman)} {קוֹנָה|kona|buy, buys (a woman)} {מַתָּנוֹת|matanot|gifts}?",
"Who do you buy gifts for?",
"{לַמִּשְׁפָּחָה|lamishpacha|to the family} {וְלַחֲבֵרִים|velachaverim|and to the friends}.",
"For my family and friends."
]
],
"s": [
[
"Is this for me?",
"{זֶה|ze|this, it} {בִּשְׁבִילִי|bishvili|for me}?"
],
[
"Can you call me? (to a man)",
"{אַתָּה|ata|you (to a man)} {יָכוֹל|yachol|can, is able (a man)} {לְהִתְקַשֵּׁר|lehitkasher|to call (on the phone)} {אֵלַי|elay|to me}?"
],
[
"What are you thinking about? (to a man)",
"{עַל|al|about; on} {מָה|ma|what} {אַתָּה|ata|you (to a man)} {חוֹשֵׁב|choshev|think, thinks (a man)}?"
]
],
"x": [
[
"This is for you!",
"{זֶה|ze|this, it} {בִּשְׁבִילְךָ|bishvilcha|for you (to a man)}! // {זֶה|ze|this, it} {בִּשְׁבִילֵךְ|bishvilech|for you (to a woman)}!"
],
[
"Call me tomorrow!",
"{תִּתְקַשֵּׁר|titkasher|you will call (to a man)} {אֵלַי|elay|to me} {מָחָר|machar|tomorrow}! // {תִּתְקַשְּׁרִי|titkashri|you will call (to a woman)} {אֵלַי|elay|to me} {מָחָר|machar|tomorrow}!"
],
[
"We're talking about you.",
"{אֲנַחְנוּ|anachnu|we} {מְדַבְּרִים|medabrim|speak (men, or a group)} {עָלֶיךָ|alecha|about you (to a man)}. // {אֲנַחְנוּ|anachnu|we} {מְדַבְּרִים|medabrim|speak (men, or a group)} {עָלַיִךְ|alayich|about you (to a woman)}."
],
[
"I got a message from her.",
"{קִיבַּלְתִּי|kibalti|I got, I received} {מִמֶּנָּה|mimena|from her} {הוֹדָעָה|hoda'a|a message}."
]
]
},
{
"n": 61,
"id": "spx6",
"u": "x",
"t": "What to say when…",
"he": "מזל טוב! בהצלחה!",
"sub": "The short phrases Israelis say all the time: congratulations, good luck, enjoy.",
"tb": [],
"cj": [],
"w": [
[
"בְּהַצְלָחָה","behatslacha",
"good luck!"
],
[
"תִּתְחַדֵּשׁ","titchadesh",
"enjoy it! (to a man with something new)"
],
[
"בְּתֵאָבוֹן","bete'avon",
"enjoy your meal!"
],
[
"נְסִיעָה","nesi'a",
"a trip · נְסִיעָה טוֹבָה = have a good trip"
],
[
"כָּבוֹד","kavod",
"respect · כָּל הַכָּבוֹד = well done!"
],
[
"בְּרוּכִים","bruchim",
"blessed · בְּרוּכִים הַבָּאִים = welcome!"
],
[
"חַג","chag",
"a holiday · חַג שָׂמֵחַ = happy holiday"
]
],
"p": [
"<span class=bkin dir=rtl>{מַזָּל|mazal|luck · מַזָּל טוֹב = congratulations} {טוֹב|tov|good, well}!</span> = Congratulations! For a birthday, a new job, any good news.",
"<span class=bkin dir=rtl>{בְּהַצְלָחָה|behatslacha|good luck!}!</span> = Good luck! Before a test, an interview, a new start.",
"<span class=bkin dir=rtl>{תִּתְחַדֵּשׁ|titchadesh|enjoy it! (to a man with something new)}!</span> / <span class=bkin dir=rtl>{תִּתְחַדְּשִׁי|titchadshi|enjoy it! (to a woman with something new)}!</span> = Enjoy it! To someone with something new: clothes, a phone, a car.",
"<span class=bkin dir=rtl>{בְּתֵאָבוֹן|bete'avon|enjoy your meal!}!</span> = Enjoy your meal! <span class=bkin dir=rtl>{נְסִיעָה|nesi'a|a trip · נְסִיעָה טוֹבָה = have a good trip} {טוֹבָה|tova|good (feminine)}!</span> = Have a good trip! <span class=bkin dir=rtl>{רְפוּאָה|refu'a|healing · רְפוּאָה שְׁלֵמָה = get well soon} {שְׁלֵמָה|shlema|complete · רְפוּאָה שְׁלֵמָה = get well soon}!</span> = Get well soon!",
"<span class=bkin dir=rtl>{כָּל|kol|every · כָּל יוֹם = every day} {הַכָּבוֹד|hakavod|the respect · כָּל הַכָּבוֹד = well done!}!</span> = Well done! <span class=bkin dir=rtl>{בְּרוּכִים|bruchim|blessed · בְּרוּכִים הַבָּאִים = welcome!} {הַבָּאִים|haba'im|the ones who come · בְּרוּכִים הַבָּאִים = welcome!}!</span> = Welcome! <span class=bkin dir=rtl>{שַׁבָּת|shabat|Saturday, Shabbat} {שָׁלוֹם|shalom|hello}!</span> on Friday and Saturday. <span class=bkin dir=rtl>{חַג|chag|a holiday · חַג שָׂמֵחַ = happy holiday} {שָׂמֵחַ|same'ach|happy (masculine)}!</span> = Happy holiday!"
],
"d": [
[
"דנה",
"{יוֹסִי|yosi|Yossi}! {יֵשׁ|yesh|there is, there are} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {עֲבוֹדָה|avoda|work, a job} {חֲדָשָׁה|chadasha|new (feminine)}? {מַזָּל|mazal|luck · מַזָּל טוֹב = congratulations} {טוֹב|tov|good, well}!",
"Yossi! You have a new job? Congratulations!"
],
[
"יוסי",
"{תּוֹדָה|toda|thank you, thanks}! {אֲנִי|ani|I} {מַתְחִיל|matchil|start, starts (a man)} {מָחָר|machar|tomorrow}.",
"Thanks! I start tomorrow."
],
[
"דנה",
"{בְּהַצְלָחָה|behatslacha|good luck!}! {וְזֹאת|vezot|and this (for a feminine word)} {חוּלְצָה|chultsa|a shirt} {חֲדָשָׁה|chadasha|new (feminine)}? {תִּתְחַדֵּשׁ|titchadesh|enjoy it! (to a man with something new)}!",
"Good luck! And is that a new shirt? Enjoy it!"
],
[
"יוסי",
"{תּוֹדָה|toda|thank you, thanks} {רַבָּה|raba|much · תּוֹדָה רַבָּה = thank you very much}! {בּוֹאִי|bo'i|come! (to a woman)}, {נֹאכַל|nochal|we'll eat} {מַשֶּׁהוּ|mashehu|something}.",
"Thank you very much! Come, let's eat something."
],
[
"דנה",
"{יוֹפִי|yofi|great!}. {בְּתֵאָבוֹן|bete'avon|enjoy your meal!}!",
"Great. Enjoy your meal!"
]
],
"q": [
[
"{מָה|ma|what} {אוֹמְרִים|omrim|say (men, or a group)} {לְמִישֶׁהוּ|lemishehu|to someone; anyone} {שֶׁיֵּשׁ|sheyesh|that there is, there are} {לוֹ|lo|to him · יֵשׁ לוֹ = he has} {יוֹם|yom|day} {הוּלֶדֶת|huledet|birth · יוֹם הוּלֶדֶת = a birthday}?",
"What do you say to someone who has a birthday?",
"{מַזָּל|mazal|luck · מַזָּל טוֹב = congratulations} {טוֹב|tov|good, well}!",
"Congratulations!"
],
[
"{מָה|ma|what} {אוֹמְרִים|omrim|say (men, or a group)} {לִפְנֵי|lifnei|before; ago} {מִבְחָן|mivchan|a test, an exam}?",
"What do you say before a test?",
"{בְּהַצְלָחָה|behatslacha|good luck!}!",
"Good luck!"
],
[
"{מָה|ma|what} {אוֹמְרִים|omrim|say (men, or a group)} {לְמִישֶׁהוּ|lemishehu|to someone; anyone} {שֶׁקָּנָה|shekana|who bought} {בֶּגֶד|beged|a piece of clothing} {חָדָשׁ|chadash|new (masculine)}?",
"What do you say to someone who bought new clothes?",
"{תִּתְחַדֵּשׁ|titchadesh|enjoy it! (to a man with something new)}!",
"Enjoy it!"
],
[
"{מָה|ma|what} {אוֹמְרִים|omrim|say (men, or a group)} {לִפְנֵי|lifnei|before; ago} {שֶׁאוֹכְלִים|she'ochlim|that eat (men, or a group)}?",
"What do you say before eating?",
"{בְּתֵאָבוֹן|bete'avon|enjoy your meal!}!",
"Enjoy your meal!"
],
[
"{מָה|ma|what} {אוֹמְרִים|omrim|say (men, or a group)} {לְמִישֶׁהוּ|lemishehu|to someone; anyone} {שֶׁנּוֹסֵעַ|shenose'a|who is traveling}?",
"What do you say to someone who is traveling?",
"{נְסִיעָה|nesi'a|a trip · נְסִיעָה טוֹבָה = have a good trip} {טוֹבָה|tova|good (feminine)}!",
"Have a good trip!"
],
[
"{מָה|ma|what} {אוֹמְרִים|omrim|say (men, or a group)} {לְמִישֶׁהוּ|lemishehu|to someone; anyone} {שֶׁעָשָׂה|she'asa|who did} {עֲבוֹדָה|avoda|work, a job} {טוֹבָה|tova|good (feminine)}?",
"What do you say to someone who did a good job?",
"{כָּל|kol|every · כָּל יוֹם = every day} {הַכָּבוֹד|hakavod|the respect · כָּל הַכָּבוֹד = well done!}!",
"Well done!"
],
[
"{מָה|ma|what} {אוֹמְרִים|omrim|say (men, or a group)} {לְאוֹרְחִים|le'orchim|to guests} {שֶׁבָּאִים|sheba'im|who come}?",
"What do you say to guests who arrive?",
"{בְּרוּכִים|bruchim|blessed · בְּרוּכִים הַבָּאִים = welcome!} {הַבָּאִים|haba'im|the ones who come · בְּרוּכִים הַבָּאִים = welcome!}!",
"Welcome!"
],
[
"{מָה|ma|what} {אוֹמְרִים|omrim|say (men, or a group)} {בְּיוֹם|beyom|on (… day)} {שִׁישִׁי|shishi|Friday}?",
"What do you say on Friday?",
"{שַׁבָּת|shabat|Saturday, Shabbat} {שָׁלוֹם|shalom|hello}!",
"Shabbat shalom!"
]
],
"s": [
[
"Good luck!",
"{בְּהַצְלָחָה|behatslacha|good luck!}!"
],
[
"Enjoy your meal!",
"{בְּתֵאָבוֹן|bete'avon|enjoy your meal!}!"
],
[
"Get well soon!",
"{רְפוּאָה|refu'a|healing · רְפוּאָה שְׁלֵמָה = get well soon} {שְׁלֵמָה|shlema|complete · רְפוּאָה שְׁלֵמָה = get well soon}!"
]
],
"x": [
[
"Congratulations on the new job!",
"{מַזָּל|mazal|luck · מַזָּל טוֹב = congratulations} {טוֹב|tov|good, well} {עַל|al|about; on} {הָעֲבוֹדָה|ha'avoda|the work, a job} {הַחֲדָשָׁה|hachadasha|the new (feminine)}!"
],
[
"Have a good trip!",
"{נְסִיעָה|nesi'a|a trip · נְסִיעָה טוֹבָה = have a good trip} {טוֹבָה|tova|good (feminine)}!"
],
[
"Welcome!",
"{בְּרוּכִים|bruchim|blessed · בְּרוּכִים הַבָּאִים = welcome!} {הַבָּאִים|haba'im|the ones who come · בְּרוּכִים הַבָּאִים = welcome!}!"
],
[
"Well done!",
"{כָּל|kol|every · כָּל יוֹם = every day} {הַכָּבוֹד|hakavod|the respect · כָּל הַכָּבוֹד = well done!}!"
],
[
"Happy holiday!",
"{חַג|chag|a holiday · חַג שָׂמֵחַ = happy holiday} {שָׂמֵחַ|same'ach|happy (masculine)}!"
]
]
},
{
"n": 62,
"id": "sp62",
"u": 9,
"t": "The past, one more time: the לומד family",
"he": "סגרתי, פתחתי, שכחתי",
"sub": "More verbs with the same music. Close, open, forget, ask.",
"tb": [
{
"inf": "{לִסְגּוֹר|lisgor|to close}",
"root": "past",
"f": [
"{סָגַרְתִּי|sagarti|I closed}",
"{סָגַרְתָּ|sagarta|you closed (to a man)}",
"{סָגַרְתְּ|sagart|you closed (to a woman)}",
"{סָגַר|sagar|he closed}",
"{סָגְרָה|sagra|she closed}",
"{סָגַרְנוּ|sagarnu|we closed}",
"{סְגַרְתֶּם|sagartem|you closed (to men, or a group)}",
"{סְגַרְתֶּן|sagarten|you closed (to women)}",
"{סָגְרוּ|sagru|they closed}",
"{סָגְרוּ|sagru|they closed}"
],
"k": "x"
},
{
"inf": "{לִשְׁמוֹעַ|lishmo'a|to hear}",
"root": "past",
"f": [
"{שָׁמַעְתִּי|shamati|I heard}",
"{שָׁמַעְתָּ|shamata|you heard (to a man)}",
"{שָׁמַעְתְּ|shamat|you heard (to a woman)}",
"{שָׁמַע|shama|he heard}",
"{שָׁמְעָה|sham'a|she heard}",
"{שָׁמַעְנוּ|shamanu|we heard}",
"{שְׁמַעְתֶּם|shamatem|you heard (to men, or a group)}",
"{שְׁמַעְתֶּן|shamaten|you heard (to women)}",
"{שָׁמְעוּ|sham'u|they heard}",
"{שָׁמְעוּ|sham'u|they heard}"
],
"k": "x"
}
],
"cj": [
[
"{לִסְגּוֹר|lisgor|to close} · {הִיא|hi|she}",
"{הִיא|hi|she} {סָגְרָה|sagra|she closed}"
],
[
"{לִפְתּוֹחַ|liftoach|to open} · {אֲנִי|ani|I}",
"{פָּתַחְתִּי|patachti|I opened}"
],
[
"{לִשְׁכּוֹחַ|lishko'ach|to forget} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {שָׁכְחוּ|shachchu|they forgot}"
],
[
"{לִשְׁאוֹל|lish'ol|to ask (a question)} · {אַתָּה|ata|you (to a man)}",
"{שָׁאַלְתָּ|sha'alta|you asked (to a man)}"
],
[
"{לִשְׁאוֹל|lish'ol|to ask (a question)} · {אַתְּ|at|you (to a woman)}",
"{שָׁאַלְתְּ|sha'alt|you asked (to a woman)}"
],
[
"{לִפְגּוֹשׁ|lifgosh|to meet (someone)} · {אֲנַחְנוּ|anachnu|we}",
"{פָּגַשְׁנוּ|pagashnu|we met}"
],
[
"{לִגְמוֹר|ligmor|to finish} · {אַתֶּם|atem|you (to men, or a group)}",
"{גְּמַרְתֶּם|gamartem|you finished (to men, or a group)}"
],
[
"{לִזְכּוֹר|lizkor|to remember} · {הוּא|hu|he}",
"{הוּא|hu|he} {זָכַר|zachar|he remembered}"
],
[
"{לִשְׁמוֹעַ|lishmo'a|to hear} · {הִיא|hi|she}",
"{הִיא|hi|she} {שָׁמְעָה|sham'a|she heard}"
],
[
"{לִשְׁמוֹעַ|lishmo'a|to hear} · {אֲנִי|ani|I}",
"{שָׁמַעְתִּי|shamati|I heard}"
]
],
"w": [
[
"לִסְגּוֹר","lisgor",
"to close"
],
[
"לִפְתּוֹחַ","liftoach",
"to open"
],
[
"לִשְׁכּוֹחַ","lishko'ach",
"to forget"
],
[
"לִשְׁאוֹל","lish'ol",
"to ask (a question)"
],
[
"דֶּלֶת","delet",
"a door"
],
[
"חַלּוֹן","chalon",
"a window"
],
[
"מַפְתֵּחַ","mafte'ach",
"a key"
],
[
"שְׁאֵלָה","she'ela",
"a question"
],
[
"הִנֵּה","hine",
"here is, here it is"
]
],
"p": [
"Most verbs in this family have the same music in the past: <b>a</b>…<b>a</b>. <span class=bkin dir=rtl>{סָגַרְתִּי|sagarti|I closed}</span> = I closed, <span class=bkin dir=rtl>{פָּתַחְתִּי|patachti|I opened}</span> = I opened, <span class=bkin dir=rtl>{שָׁכַחְתִּי|shachachti|I forgot}</span> = I forgot.",
"When the ending starts with a vowel, the second <b>a</b> drops: she <span class=bkin dir=rtl>{סָגְרָה|sagra|she closed}</span> (sagra), they <span class=bkin dir=rtl>{סָגְרוּ|sagru|they closed}</span> (sagru).",
"You already know the endings: <span class=bkin dir=rtl>{פָּגַשְׁתִּי|pagashti|I met}</span> · <span class=bkin dir=rtl>{פָּגַשְׁתָּ|pagashta|you met (to a man)}</span> · <span class=bkin dir=rtl>{פָּגַשְׁתְּ|pagasht|you met (to a woman)}</span> · <span class=bkin dir=rtl>{פָּגַשְׁנוּ|pagashnu|we met}</span> · <span class=bkin dir=rtl>{פְּגַשְׁתֶּם|pagashtem|you met (to men, or a group)}</span>.",
"<span class=bkin dir=rtl>{שָׁאַלְתִּי|sha'alti|I asked}</span> = I asked (a question). Who you ask gets <span class=bkin dir=rtl>{אֶת|et|(marks a definite object; not translated)}</span>: <span class=bkin dir=rtl>{שָׁאַלְתִּי|sha'alti|I asked} {אֶת|et|(marks a definite object; not translated)} {דָּנָה|dana|Dana}.</span> = I asked Dana.",
"<span class=bkin dir=rtl>{הִנֵּה|hine|here is, here it is}</span> = here it is, here is: <span class=bkin dir=rtl>{הִנֵּה|hine|here is, here it is} {הַמַּפְתֵּחַ|hamafte'ach|the key}!</span> = Here's the key!"
],
"d": [
[
"דנה",
"{יוֹסִי|yosi|Yossi}, {סָגַרְתָּ|sagarta|you closed (to a man)} {אֶת|et|(marks a definite object; not translated)} {הַחַלּוֹן|hachalon|the window}?",
"Yossi, did you close the window?"
],
[
"יוסי",
"{כֵּן|ken|yes}, {סָגַרְתִּי|sagarti|I closed}. {וְגַם|vegam|and also} {אֶת|et|(marks a definite object; not translated)} {הַדֶּלֶת|hadelet|the door}.",
"Yes, I closed it. And the door too."
],
[
"דנה",
"{וְאֵיפֹה|ve'eifo|and where} {הַמַּפְתֵּחַ|hamafte'ach|the key}?",
"And where's the key?"
],
[
"יוסי",
"{אוֹי|oi|oh no!}! {אֲנִי|ani|I} {חוֹשֵׁב|choshev|think, thinks (a man)} {שֶׁשָּׁכַחְתִּי|sheshachachti|that I forgot} {אוֹתוֹ|oto|him, it} {בַּבַּיִת|babayit|at home}.",
"Oh no! I think I forgot it at home."
],
[
"דנה",
"{מָה|ma|what}? {אֲבָל|aval|but} {סָגַרְנוּ|sagarnu|we closed} {אֶת|et|(marks a definite object; not translated)} {הַדֶּלֶת|hadelet|the door}!",
"What? But we closed the door!"
],
[
"יוסי",
"{רֶגַע|rega|a moment · רֶגַע! = just a moment!}… {לֹא|lo|no, not}, {הִנֵּה|hine|here is, here it is} {הוּא|hu|he}!",
"Wait… no, here it is!"
],
[
"דנה",
"{יוֹפִי|yofi|great!}. {שָׁאַלְתָּ|sha'alta|you asked (to a man)} {אֶת|et|(marks a definite object; not translated)} {מִיכַל|michal|Michal} {מָתַי|matai|when} {הִיא|hi|she} {בָּאָה|ba'a|come, comes (a woman)}?",
"Great. Did you ask Michal when she's coming?"
],
[
"יוסי",
"{שָׁאַלְתִּי|sha'alti|I asked}, {אֲבָל|aval|but} {הִיא|hi|she} {לֹא|lo|no, not} {עָנְתָה|anta|she answered}.",
"I asked, but she didn't answer."
],
[
"דנה",
"{אוּלַי|ulai|maybe} {הִיא|hi|she} {לֹא|lo|no, not} {שָׁמְעָה|sham'a|she heard} {אֶת|et|(marks a definite object; not translated)} {הַטֶּלֶפוֹן|hatelefon|the phone}.",
"Maybe she didn't hear the phone."
]
],
"q": [
[
"{מָה|ma|what} {יוֹסִי|yosi|Yossi} {סָגַר|sagar|he closed}?",
"What did Yossi close?",
"{הוּא|hu|he} {סָגַר|sagar|he closed} {אֶת|et|(marks a definite object; not translated)} {הַחַלּוֹן|hachalon|the window} {וְאֶת|ve'et|and (marks a definite object; not translated)} {הַדֶּלֶת|hadelet|the door}.",
"He closed the window and the door."
],
[
"{יוֹסִי|yosi|Yossi} {שָׁכַח|shachach|he forgot} {אֶת|et|(marks a definite object; not translated)} {הַמַּפְתֵּחַ|hamafte'ach|the key}?",
"Did Yossi forget the key?",
"{לֹא|lo|no, not}, {הַמַּפְתֵּחַ|hamafte'ach|the key} {הָיָה|haya|was, it was} {אִתּוֹ|ito|with him}.",
"No, the key was with him."
],
[
"{אֶת|et|(marks a definite object; not translated)} {מִי|mi|who} {יוֹסִי|yosi|Yossi} {שָׁאַל|sha'al|he asked}?",
"Who did Yossi ask?",
"{הוּא|hu|he} {שָׁאַל|sha'al|he asked} {אֶת|et|(marks a definite object; not translated)} {מִיכַל|michal|Michal}.",
"He asked Michal."
],
[
"{מִיכַל|michal|Michal} {עָנְתָה|anta|she answered}?",
"Did Michal answer?",
"{לֹא|lo|no, not}, {הִיא|hi|she} {לֹא|lo|no, not} {עָנְתָה|anta|she answered}.",
"No, she didn't answer."
],
[
"{סָגַרְתָּ|sagarta|you closed (to a man)} {אֶת|et|(marks a definite object; not translated)} {הַחַלּוֹן|hachalon|the window} {הַבֹּקֶר|haboker|this morning}? // {סָגַרְתְּ|sagart|you closed (to a woman)} {אֶת|et|(marks a definite object; not translated)} {הַחַלּוֹן|hachalon|the window} {הַבֹּקֶר|haboker|this morning}?",
"Did you close the window this morning?",
"{כֵּן|ken|yes}, {סָגַרְתִּי|sagarti|I closed}. // {לֹא|lo|no, not}, {לֹא|lo|no, not} {סָגַרְתִּי|sagarti|I closed}.",
"Yes, I closed it. / No, I didn't."
],
[
"{מָה|ma|what} {שָׁכַחְתָּ|shachachta|you forgot (to a man)} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never}? // {מָה|ma|what} {שָׁכַחְתְּ|shachacht|you forgot (to a woman)} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never}?",
"What did you once forget?",
"{פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {שָׁכַחְתִּי|shachachti|I forgot} {אֶת|et|(marks a definite object; not translated)} {הַמַּפְתֵּחַ|hamafte'ach|the key}.",
"Once I forgot the key."
],
[
"{מָתַי|matai|when} {גְּמַרְתֶּם|gamartem|you finished (to men, or a group)} {אֶת|et|(marks a definite object; not translated)} {הַשִּׁיעוּר|hashi'ur|the lesson} {אֶתְמוֹל|etmol|yesterday}?",
"When did you (all) finish the lesson yesterday?",
"{גָּמַרְנוּ|gamarnu|we finished} {בְּשֶׁבַע|besheva|at seven}.",
"We finished at seven."
],
[
"{אֶת|et|(marks a definite object; not translated)} {מִי|mi|who} {פְּגַשְׁתֶּם|pagashtem|you met (to men, or a group)} {בַּשָּׁבוּעַ|bashavu'a|in the week} {שֶׁעָבַר|she'avar|last (that passed) · בַּשָּׁבוּעַ שֶׁעָבַר = last week}?",
"Who did you (all) meet last week?",
"{פָּגַשְׁנוּ|pagashnu|we met} {אֶת|et|(marks a definite object; not translated)} {דָּנָה|dana|Dana} {וְאֶת|ve'et|and (marks a definite object; not translated)} {יוֹסִי|yosi|Yossi}.",
"We met Dana and Yossi."
],
[
"{שָׁמַעְתָּ|shamata|you heard (to a man)} {מוּזִיקָה|muzika|music} {הַבֹּקֶר|haboker|this morning}? // {שָׁמַעְתְּ|shamat|you heard (to a woman)} {מוּזִיקָה|muzika|music} {הַבֹּקֶר|haboker|this morning}?",
"Did you listen to music this morning?",
"{כֵּן|ken|yes}, {שָׁמַעְתִּי|shamati|I heard} {מוּזִיקָה|muzika|music} {בָּאוֹטוֹבּוּס|ba'otobus|in the bus}.",
"Yes, I listened to music on the bus."
]
],
"s": [
[
"Did you close the door?",
"{סָגַרְתָּ|sagarta|you closed (to a man)} {אֶת|et|(marks a definite object; not translated)} {הַדֶּלֶת|hadelet|the door}?"
],
[
"What did you forget?",
"{מָה|ma|what} {שָׁכַחְתָּ|shachachta|you forgot (to a man)}?"
],
[
"Did you ask her?",
"{שָׁאַלְתָּ|sha'alta|you asked (to a man)} {אוֹתָהּ|ota|her, it}?"
]
],
"x": [
[
"I forgot the key.",
"{שָׁכַחְתִּי|shachachti|I forgot} {אֶת|et|(marks a definite object; not translated)} {הַמַּפְתֵּחַ|hamafte'ach|the key}."
],
[
"She opened the window.",
"{הִיא|hi|she} {פָּתְחָה|patcha|she opened} {אֶת|et|(marks a definite object; not translated)} {הַחַלּוֹן|hachalon|the window}."
],
[
"We finished early.",
"{גָּמַרְנוּ|gamarnu|we finished} {מוּקְדָּם|mukdam|early}."
],
[
"They didn't hear.",
"{הֵם|hem|they (men, or a group)} {לֹא|lo|no, not} {שָׁמְעוּ|sham'u|they heard}."
],
[
"I asked a question.",
"{שָׁאַלְתִּי|sha'alti|I asked} {שְׁאֵלָה|she'ela|a question}."
]
]
},
{
"n": 63,
"id": "sp63",
"u": 9,
"t": "The past: verbs that start with א, ע, ח",
"he": "עזרתי, חשבתי, אמרתי",
"sub": "The same music. Help, think, love, say, move.",
"tb": [
{
"inf": "{לַעֲזוֹר|la'azor|to help}",
"root": "past",
"f": [
"{עָזַרְתִּי|azarti|I helped}",
"{עָזַרְתָּ|azarta|you helped (to a man)}",
"{עָזַרְתְּ|azart|you helped (to a woman)}",
"{עָזַר|azar|he helped}",
"{עָזְרָה|azra|she helped}",
"{עָזַרְנוּ|azarnu|we helped}",
"{עֲזַרְתֶּם|azartem|you helped (to men, or a group)}",
"{עֲזַרְתֶּן|azarten|you helped (to women)}",
"{עָזְרוּ|azru|they helped}",
"{עָזְרוּ|azru|they helped}"
],
"k": "x"
},
{
"inf": "{לוֹמַר|lomar|to say}",
"root": "past",
"f": [
"{אָמַרְתִּי|amarti|I said}",
"{אָמַרְתָּ|amarta|you said (to a man)}",
"{אָמַרְתְּ|amart|you said (to a woman)}",
"{אָמַר|amar|he said}",
"{אָמְרָה|amra|she said}",
"{אָמַרְנוּ|amarnu|we said}",
"{אֲמַרְתֶּם|amartem|you said (to men, or a group)}",
"{אֲמַרְתֶּן|amarten|you said (to women)}",
"{אָמְרוּ|amru|they said}",
"{אָמְרוּ|amru|they said}"
],
"k": "x"
}
],
"cj": [
[
"{לַעֲזוֹר|la'azor|to help} · {הִיא|hi|she}",
"{הִיא|hi|she} {עָזְרָה|azra|she helped}"
],
[
"{לַעֲזוֹר|la'azor|to help} · {אַתֶּם|atem|you (to men, or a group)}",
"{עֲזַרְתֶּם|azartem|you helped (to men, or a group)}"
],
[
"{לַחְשׁוֹב|lachshov|to think} · {אֲנִי|ani|I}",
"{חָשַׁבְתִּי|chashavti|I thought}"
],
[
"{לַחְשׁוֹב|lachshov|to think} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {חָשְׁבוּ|chashvu|they thought}"
],
[
"{לֶאֱהוֹב|le'ehov|to love, to like} · {אַתָּה|ata|you (to a man)}",
"{אָהַבְתָּ|ahavta|you loved, liked (to a man)}"
],
[
"{לֶאֱהוֹב|le'ehov|to love, to like} · {הִיא|hi|she}",
"{הִיא|hi|she} {אָהֲבָה|ahava|she loved, liked}"
],
[
"{לוֹמַר|lomar|to say} · {אַתְּ|at|you (to a woman)}",
"{אָמַרְתְּ|amart|you said (to a woman)}"
],
[
"{לוֹמַר|lomar|to say} · {אֲנַחְנוּ|anachnu|we}",
"{אָמַרְנוּ|amarnu|we said}"
],
[
"{לַעֲבוֹר|la'avor|to move (home); to pass} · {הוּא|hu|he}",
"{הוּא|hu|he} {עָבַר|avar|he moved; passed}"
],
[
"{לַעֲמוֹד|la'amod|to stand} · {אֲנִי|ani|I}",
"{עָמַדְתִּי|amadeti|I stood}"
]
],
"w": [
[
"לוֹמַר","lomar",
"to say"
],
[
"לַעֲמוֹד","la'amod",
"to stand"
],
[
"לַעֲבוֹר","la'avor",
"to move (home); to pass"
],
[
"מִיָּד","miyad",
"right away"
]
],
"p": [
"Verbs that start with <b>א</b>, <b>ע</b> or <b>ח</b> work just like the last lesson: <span class=bkin dir=rtl>{עָזַרְתִּי|azarti|I helped}</span> = I helped, <span class=bkin dir=rtl>{חָשַׁבְתִּי|chashavti|I thought}</span> = I thought, <span class=bkin dir=rtl>{אָהַבְתִּי|ahavti|I loved, liked}</span> = I loved, I liked.",
"The only change is in writing: you (a group) starts with a short <b>a</b> sign, <span class=bkin dir=rtl>{עֲזַרְתֶּם|azartem|you helped (to men, or a group)}</span>. You say it the same way: azartem.",
"<span class=bkin dir=rtl>{לְהַגִּיד|lehagid|to say, to tell}</span> (to say) has no past of its own. For the past, Hebrew uses <span class=bkin dir=rtl>{אָמַרְתִּי|amarti|I said}</span> = I said: <span class=bkin dir=rtl>{הוּא|hu|he} {אָמַר|amar|he said} {שֶׁהוּא|shehu|that he} {עָיֵף|ayef|tired (masculine)}.</span> = He said he's tired.",
"<span class=bkin dir=rtl>{עָבַרְנוּ|avarnu|we moved; passed} {דִּירָה|dira|an apartment}</span> = we moved (home). <span class=bkin dir=rtl>{עָבַר|avar|he moved; passed}</span> also means passed: <span class=bkin dir=rtl>{הַשָּׁבוּעַ|hashavu'a|the week; this week} {עָבַר|avar|he moved; passed} {מַהֵר|maher|quickly, fast}.</span> = The week passed quickly.",
"<span class=bkin dir=rtl>{מִיָּד|miyad|right away}</span> = right away: <span class=bkin dir=rtl>{הוּא|hu|he} {בָּא|ba|come, comes (a man)} {מִיָּד|miyad|right away}.</span>"
],
"d": [
[
"מיכל",
"{דָּוִד|david|David}, {שָׁמַעְתִּי|shamati|I heard} {שֶׁעֲבַרְתֶּם|she'avartem|that you moved; passed (to men, or a group)} {דִּירָה|dira|an apartment}!",
"David, I heard you (all) moved home!"
],
[
"דוד",
"{כֵּן|ken|yes}, {עָבַרְנוּ|avarnu|we moved; passed} {בַּשָּׁבוּעַ|bashavu'a|in the week} {שֶׁעָבַר|she'avar|last (that passed) · בַּשָּׁבוּעַ שֶׁעָבַר = last week}.",
"Yes, we moved last week."
],
[
"מיכל",
"{מִי|mi|who} {עָזַר|azar|he helped} {לָכֶם|lachem|to you (to men, or a group) · יֵשׁ לָכֶם = you have}?",
"Who helped you?"
],
[
"דוד",
"{יוֹסִי|yosi|Yossi} {וְדָנָה|vedana|and Dana} {עָזְרוּ|azru|they helped} {לָנוּ|lanu|to us · יֵשׁ לָנוּ = we have} {כָּל|kol|every · כָּל יוֹם = every day} {הַיּוֹם|hayom|today}.",
"Yossi and Dana helped us all day."
],
[
"מיכל",
"{וְאֵיךְ|ve'eich|and how} {הַדִּירָה|hadira|the apartment}?",
"And how's the apartment?"
],
[
"דוד",
"{אֲנִי|ani|I} {חָשַׁבְתִּי|chashavti|I thought} {שֶׁהִיא|shehi|that she} {קְטַנָּה|ktana|small (feminine)}, {אֲבָל|aval|but} {הַיְּלָדִים|hayeladim|the children} {אָהֲבוּ|ahavu|they loved, liked} {אוֹתָהּ|ota|her, it} {מִיָּד|miyad|right away}.",
"I thought it was small, but the children loved it right away."
],
[
"מיכל",
"{וְמָה|vema|and what} {דָּנָה|dana|Dana} {אָמְרָה|amra|she said}?",
"And what did Dana say?"
],
[
"דוד",
"{הִיא|hi|she} {אָמְרָה|amra|she said} {שֶׁהַדִּירָה|shehadira|that the apartment} {יָפָה|yafa|beautiful, nice (feminine)}, {אֲבָל|aval|but} {שֶׁהַיָּם|shehayam|that the sea} {רָחוֹק|rachok|far (masculine)}.",
"She said the apartment is nice, but that the sea is far."
],
[
"מיכל",
"{וְכַמָּה|vekama|and how many, how much} {זְמַן|zman|time} {עֲבַדְתֶּם|avadetem|you worked (to men, or a group)}?",
"And how long did you (all) work?"
],
[
"דוד",
"{עָבַדְנוּ|avadnu|we worked} {עַד|ad|until · עַד מָתַי? = until when?} {הַלַּיְלָה|halaila|the night}! {עָמַדְתִּי|amadeti|I stood} {כָּל|kol|every · כָּל יוֹם = every day} {הַיּוֹם|hayom|today}.",
"We worked until night! I stood all day."
]
],
"q": [
[
"{מָתַי|matai|when} {דָּוִד|david|David} {עָבַר|avar|he moved; passed} {דִּירָה|dira|an apartment}?",
"When did David move home?",
"{הוּא|hu|he} {עָבַר|avar|he moved; passed} {בַּשָּׁבוּעַ|bashavu'a|in the week} {שֶׁעָבַר|she'avar|last (that passed) · בַּשָּׁבוּעַ שֶׁעָבַר = last week}.",
"He moved last week."
],
[
"{מִי|mi|who} {עָזַר|azar|he helped} {לָהֶם|lahem|to them (men, or a group) · יֵשׁ לָהֶם = they have}?",
"Who helped them?",
"{יוֹסִי|yosi|Yossi} {וְדָנָה|vedana|and Dana} {עָזְרוּ|azru|they helped} {לָהֶם|lahem|to them (men, or a group) · יֵשׁ לָהֶם = they have}.",
"Yossi and Dana helped them."
],
[
"{מָה|ma|what} {דָּוִד|david|David} {חָשַׁב|chashav|he thought} {עַל|al|about; on} {הַדִּירָה|hadira|the apartment}?",
"What did David think about the apartment?",
"{הוּא|hu|he} {חָשַׁב|chashav|he thought} {שֶׁהִיא|shehi|that she} {קְטַנָּה|ktana|small (feminine)}.",
"He thought it was small."
],
[
"{וְמָה|vema|and what} {הַיְּלָדִים|hayeladim|the children} {חָשְׁבוּ|chashvu|they thought}?",
"And what did the children think?",
"{הֵם|hem|they (men, or a group)} {אָהֲבוּ|ahavu|they loved, liked} {אוֹתָהּ|ota|her, it} {מִיָּד|miyad|right away}.",
"They loved it right away."
],
[
"{מָה|ma|what} {דָּנָה|dana|Dana} {אָמְרָה|amra|she said}?",
"What did Dana say?",
"{הִיא|hi|she} {אָמְרָה|amra|she said} {שֶׁהַדִּירָה|shehadira|that the apartment} {יָפָה|yafa|beautiful, nice (feminine)}.",
"She said the apartment is nice."
],
[
"{עָבַרְתָּ|avarta|you moved; passed (to a man)} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {דִּירָה|dira|an apartment}? // {עָבַרְתְּ|avart|you moved; passed (to a woman)} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {דִּירָה|dira|an apartment}?",
"Have you ever moved home?",
"{כֵּן|ken|yes}, {עָבַרְתִּי|avarti|I moved; passed} {דִּירָה|dira|an apartment} {לִפְנֵי|lifnei|before; ago} {שָׁנָה|shana|a year}.",
"Yes, I moved a year ago."
],
[
"{מִי|mi|who} {עָזַר|azar|he helped} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have}? // {מִי|mi|who} {עָזַר|azar|he helped} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have}?",
"Who helped you?",
"{הַחֲבֵרִים|hachaverim|the friends} {שֶׁלִּי|sheli|my, mine} {עָזְרוּ|azru|they helped} {לִי|li|to me · יֵשׁ לִי = I have}.",
"My friends helped me."
],
[
"{אָהַבְתָּ|ahavta|you loved, liked (to a man)} {אֶת|et|(marks a definite object; not translated)} {הַסֶּרֶט|haseret|the movie}? // {אָהַבְתְּ|ahavt|you loved, liked (to a woman)} {אֶת|et|(marks a definite object; not translated)} {הַסֶּרֶט|haseret|the movie}?",
"Did you like the film?",
"{כֵּן|ken|yes}, {אָהַבְתִּי|ahavti|I loved, liked} {אוֹתוֹ|oto|him, it} {מְאוֹד|me'od|very}.",
"Yes, I liked it a lot."
],
[
"{מָה|ma|what} {אֲמַרְתֶּם|amartem|you said (to men, or a group)} {לַמּוֹרֶה|lamore|to the teacher (a man)}?",
"What did you (all) say to the teacher?",
"{אָמַרְנוּ|amarnu|we said} {לוֹ|lo|to him · יֵשׁ לוֹ = he has} {תּוֹדָה|toda|thank you, thanks}.",
"We said thank you to him."
]
],
"s": [
[
"Who helped you?",
"{מִי|mi|who} {עָזַר|azar|he helped} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have}?"
],
[
"What did she say?",
"{מָה|ma|what} {הִיא|hi|she} {אָמְרָה|amra|she said}?"
],
[
"Did you like it?",
"{אָהַבְתָּ|ahavta|you loved, liked (to a man)} {אֶת|et|(marks a definite object; not translated)} {זֶה|ze|this, it}?"
]
],
"x": [
[
"I thought it was small.",
"{חָשַׁבְתִּי|chashavti|I thought} {שֶׁהִיא|shehi|that she} {קְטַנָּה|ktana|small (feminine)}."
],
[
"We moved last week.",
"{עָבַרְנוּ|avarnu|we moved; passed} {דִּירָה|dira|an apartment} {בַּשָּׁבוּעַ|bashavu'a|in the week} {שֶׁעָבַר|she'avar|last (that passed) · בַּשָּׁבוּעַ שֶׁעָבַר = last week}."
],
[
"She helped me right away.",
"{הִיא|hi|she} {עָזְרָה|azra|she helped} {לִי|li|to me · יֵשׁ לִי = I have} {מִיָּד|miyad|right away}."
],
[
"They said it was fun.",
"{הֵם|hem|they (men, or a group)} {אָמְרוּ|amru|they said} {שֶׁהָיָה|shehaya|that was, it was} {כֵּיף|kef|fun}."
],
[
"I stood all day.",
"{עָמַדְתִּי|amadeti|I stood} {כָּל|kol|every · כָּל יוֹם = every day} {הַיּוֹם|hayom|today}."
]
]
},
{
"n": 64,
"id": "sp64",
"u": 9,
"t": "The past: verbs that end in ה",
"he": "עשיתי, עניתי, מה קרה?",
"sub": "An i before every ending. Build, cry, answer, turn, happen.",
"tb": [
{
"inf": "{לַעֲנוֹת|la'anot|to answer}",
"root": "past",
"f": [
"{עָנִיתִי|aniti|I answered}",
"{עָנִיתָ|anita|you answered (to a man)}",
"{עָנִית|anit|you answered (to a woman)}",
"{עָנָה|ana|he answered}",
"{עָנְתָה|anta|she answered}",
"{עָנִינוּ|aninu|we answered}",
"{עֲנִיתֶם|anitem|you answered (to men, or a group)}",
"{עֲנִיתֶן|aniten|you answered (to women)}",
"{עָנוּ|anu|they answered}",
"{עָנוּ|anu|they answered}"
],
"k": "x"
},
{
"inf": "{לִקְנוֹת|liknot|to buy}",
"root": "past",
"f": [
"{קָנִיתִי|kaniti|I bought}",
"{קָנִיתָ|kanita|you bought (to a man)}",
"{קָנִית|kanit|you bought (to a woman)}",
"{קָנָה|kana|he bought}",
"{קָנְתָה|kanta|she bought}",
"{קָנִינוּ|kaninu|we bought}",
"{קְנִיתֶם|kanitem|you bought (to men, or a group)}",
"{קְנִיתֶן|kaniten|you bought (to women)}",
"{קָנוּ|kanu|they bought}",
"{קָנוּ|kanu|they bought}"
],
"k": "x"
}
],
"cj": [
[
"{לַעֲנוֹת|la'anot|to answer} · {הִיא|hi|she}",
"{הִיא|hi|she} {עָנְתָה|anta|she answered}"
],
[
"{לַעֲנוֹת|la'anot|to answer} · {אֲנִי|ani|I}",
"{עָנִיתִי|aniti|I answered}"
],
[
"{לִבְנוֹת|livnot|to build} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {בָּנוּ|banu|they built}"
],
[
"{לִפְנוֹת|lifnot|to turn} · {אֲנַחְנוּ|anachnu|we}",
"{פָּנִינוּ|paninu|we turned}"
],
[
"{לִבְכּוֹת|livkot|to cry} · {אַתְּ|at|you (to a woman)}",
"{בָּכִית|bachit|you cried (to a woman)}"
],
[
"{לַעֲשׂוֹת|la'asot|to do} · {אַתֶּם|atem|you (to men, or a group)}",
"{עֲשִׂיתֶם|asitem|you did (to men, or a group)}"
],
[
"{לִרְאוֹת|lir'ot|to see} · {הִיא|hi|she}",
"{הִיא|hi|she} {רָאֲתָה|ra'ata|she saw}"
],
[
"{לִקְנוֹת|liknot|to buy} · {אַתָּה|ata|you (to a man)}",
"{קָנִיתָ|kanita|you bought (to a man)}"
],
[
"{לִשְׁתּוֹת|lishtot|to drink} · {הוּא|hu|he}",
"{הוּא|hu|he} {שָׁתָה|shata|he drank}"
],
[
"{לִרְצוֹת|lirtsot|to want} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {רָצוּ|ratsu|they wanted}"
]
],
"w": [
[
"לִבְנוֹת","livnot",
"to build"
],
[
"לִבְכּוֹת","livkot",
"to cry"
],
[
"לַעֲנוֹת","la'anot",
"to answer"
],
[
"לִפְנוֹת","lifnot",
"to turn"
],
[
"לִקְרוֹת","likrot",
"to happen"
],
[
"כֶּסֶף","kesef",
"money"
]
],
"p": [
"You know <span class=bkin dir=rtl>{עָשִׂיתִי|asiti|I did}</span>, <span class=bkin dir=rtl>{רָאִיתִי|ra'iti|I saw}</span>, <span class=bkin dir=rtl>{קָנִיתִי|kaniti|I bought}</span>. Verbs that end in <b>ה</b> put an <b>i</b> before the ending: <span class=bkin dir=rtl>{עָנִיתִי|aniti|I answered}</span> = I answered, <span class=bkin dir=rtl>{בָּנִינוּ|baninu|we built}</span> = we built.",
"He ends in <b>-a</b>: <span class=bkin dir=rtl>{עָנָה|ana|he answered}</span>. She ends in <b>-ta</b>: <span class=bkin dir=rtl>{עָנְתָה|anta|she answered}</span>. They end in <b>-u</b>: <span class=bkin dir=rtl>{עָנוּ|anu|they answered}</span>.",
"<span class=bkin dir=rtl>{מָה|ma|what} {קָרָה|kara|happened}?</span> = What happened? Use it all the time.",
"<span class=bkin dir=rtl>{כַּמָּה|kama|how many, how much} {זֶה|ze|this, it} {עָלָה|ala|cost, it cost · כַּמָּה זֶה עָלָה? = how much did it cost?}?</span> = How much did it cost? <span class=bkin dir=rtl>{זֶה|ze|this, it} {עָלָה|ala|cost, it cost · כַּמָּה זֶה עָלָה? = how much did it cost?} {מֵאָה|me'a|a hundred} {שְׁקָלִים|shkalim|shekels}.</span> = It cost a hundred shekels.",
"<span class=bkin dir=rtl>{פָּנִיתִי|paniti|I turned} {יָמִינָה|yamina|to the right}</span> = I turned right."
],
"d": [
[
"יוסי",
"{דָּנָה|dana|Dana}, {מָה|ma|what} {קָרָה|kara|happened}? {בָּכִית|bachit|you cried (to a woman)}?",
"Dana, what happened? Did you cry?"
],
[
"דנה",
"{קָנִיתִי|kaniti|I bought} {טֶלֶפוֹן|telefon|a phone} {חָדָשׁ|chadash|new (masculine)}, {וְשָׁכַחְתִּי|veshachachti|and I forgot} {אוֹתוֹ|oto|him, it} {בַּמּוֹנִית|bamonit|in the taxi}!",
"I bought a new phone, and I forgot it in the taxi!"
],
[
"יוסי",
"{אוֹי|oi|oh no!}! {כַּמָּה|kama|how many, how much} {הוּא|hu|he} {עָלָה|ala|cost, it cost · כַּמָּה זֶה עָלָה? = how much did it cost?}?",
"Oh no! How much did it cost?"
],
[
"דנה",
"{הַרְבֵּה|harbe|a lot of, many} {כֶּסֶף|kesef|money}.",
"A lot of money."
],
[
"יוסי",
"{הִתְקַשַּׁרְתְּ|hitkashart|you called (to a woman)} {לַטֶּלֶפוֹן|latelefon|to the phone}?",
"Did you call the phone?"
],
[
"דנה",
"{כֵּן|ken|yes}, {וְמִישֶׁהוּ|vemishehu|and someone; anyone} {עָנָה|ana|he answered}!",
"Yes, and someone answered!"
],
[
"יוסי",
"{יוֹפִי|yofi|great!}! {וְמָה|vema|and what} {הוּא|hu|he} {אָמַר|amar|he said}?",
"Great! And what did he say?"
],
[
"דנה",
"{הוּא|hu|he} {אָמַר|amar|he said} {שֶׁהוּא|shehu|that he} {פָּנָה|pana|he turned} {יָמִינָה|yamina|to the right} {וְחָזַר|vechazar|and he came back} {לַתַּחֲנָה|latachana|to the station, a stop}.",
"He said he turned right and went back to the station."
],
[
"יוסי",
"{וְהַטֶּלֶפוֹן|vehatelefon|and the phone} {הָיָה|haya|was, it was} {שָׁם|sham|there}?",
"And the phone was there?"
],
[
"דנה",
"{כֵּן|ken|yes}! {עָלִיתִי|aliti|I went up; got on} {לַמּוֹנִית|lamonit|to the taxi}, {וְהִנֵּה|vehine|and here is, here it is} {הוּא|hu|he}.",
"Yes! I got into the taxi, and here it is."
]
],
"q": [
[
"{מָה|ma|what} {דָּנָה|dana|Dana} {קָנְתָה|kanta|she bought}?",
"What did Dana buy?",
"{הִיא|hi|she} {קָנְתָה|kanta|she bought} {טֶלֶפוֹן|telefon|a phone} {חָדָשׁ|chadash|new (masculine)}.",
"She bought a new phone."
],
[
"{אֵיפֹה|eifo|where} {הִיא|hi|she} {שָׁכְחָה|shachcha|she forgot} {אוֹתוֹ|oto|him, it}?",
"Where did she forget it?",
"{הִיא|hi|she} {שָׁכְחָה|shachcha|she forgot} {אוֹתוֹ|oto|him, it} {בַּמּוֹנִית|bamonit|in the taxi}.",
"She forgot it in the taxi."
],
[
"{כַּמָּה|kama|how many, how much} {הוּא|hu|he} {עָלָה|ala|cost, it cost · כַּמָּה זֶה עָלָה? = how much did it cost?}?",
"How much did it cost?",
"{הוּא|hu|he} {עָלָה|ala|cost, it cost · כַּמָּה זֶה עָלָה? = how much did it cost?} {הַרְבֵּה|harbe|a lot of, many} {כֶּסֶף|kesef|money}.",
"It cost a lot of money."
],
[
"{מִי|mi|who} {עָנָה|ana|he answered} {לַטֶּלֶפוֹן|latelefon|to the phone}?",
"Who answered the phone?",
"{מִישֶׁהוּ|mishehu|someone; anyone} {עָנָה|ana|he answered}.",
"Someone answered."
],
[
"{לְאָן|le'an|where to} {הַמּוֹנִית|hamonit|the taxi} {פָּנְתָה|panta|she turned}?",
"Where did the taxi turn?",
"{הִיא|hi|she} {פָּנְתָה|panta|she turned} {יָמִינָה|yamina|to the right}.",
"It turned right."
],
[
"{מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {אֶתְמוֹל|etmol|yesterday} {בָּעֶרֶב|ba'erev|in the evening}? // {מָה|ma|what} {עָשִׂית|asit|you did (to a woman)} {אֶתְמוֹל|etmol|yesterday} {בָּעֶרֶב|ba'erev|in the evening}?",
"What did you do last night?",
"{רָאִיתִי|ra'iti|I saw} {סֶרֶט|seret|a movie} {וְשָׁתִיתִי|veshatiti|and I drank} {תֵּה|te|tea}.",
"I watched a film and drank tea."
],
[
"{מָה|ma|what} {קָנִיתָ|kanita|you bought (to a man)} {הַשָּׁבוּעַ|hashavu'a|the week; this week}? // {מָה|ma|what} {קָנִית|kanit|you bought (to a woman)} {הַשָּׁבוּעַ|hashavu'a|the week; this week}?",
"What did you buy this week?",
"{קָנִיתִי|kaniti|I bought} {סֵפֶר|sefer|a book} {חָדָשׁ|chadash|new (masculine)}.",
"I bought a new book."
],
[
"{כַּמָּה|kama|how many, how much} {הַסֵּפֶר|hasefer|the book} {עָלָה|ala|cost, it cost · כַּמָּה זֶה עָלָה? = how much did it cost?}?",
"How much did the book cost?",
"{הוּא|hu|he} {עָלָה|ala|cost, it cost · כַּמָּה זֶה עָלָה? = how much did it cost?} {חֲמִשִּׁים|chamishim|fifty} {שְׁקָלִים|shkalim|shekels}.",
"It cost fifty shekels."
],
[
"{מָה|ma|what} {רְצִיתֶם|ratsitem|you wanted (to men, or a group)} {לַעֲשׂוֹת|la'asot|to do} {בְּשַׁבָּת|beshabat|on Saturday}?",
"What did you (all) want to do on Saturday?",
"{רָצִינוּ|ratsinu|we wanted} {לִנְסוֹעַ|linso'a|to go, to travel (by bus, car, train)} {לַיָּם|layam|to the sea}.",
"We wanted to go to the sea."
]
],
"s": [
[
"What happened?",
"{מָה|ma|what} {קָרָה|kara|happened}?"
],
[
"How much did it cost?",
"{כַּמָּה|kama|how many, how much} {זֶה|ze|this, it} {עָלָה|ala|cost, it cost · כַּמָּה זֶה עָלָה? = how much did it cost?}?"
],
[
"Who answered?",
"{מִי|mi|who} {עָנָה|ana|he answered}?"
]
],
"x": [
[
"I answered right away.",
"{עָנִיתִי|aniti|I answered} {מִיָּד|miyad|right away}."
],
[
"She bought a new phone.",
"{הִיא|hi|she} {קָנְתָה|kanta|she bought} {טֶלֶפוֹן|telefon|a phone} {חָדָשׁ|chadash|new (masculine)}."
],
[
"We turned left.",
"{פָּנִינוּ|paninu|we turned} {שְׂמֹאלָה|smola|to the left}."
],
[
"They built a house.",
"{הֵם|hem|they (men, or a group)} {בָּנוּ|banu|they built} {בַּיִת|bayit|a house}."
],
[
"It cost a lot of money.",
"{זֶה|ze|this, it} {עָלָה|ala|cost, it cost · כַּמָּה זֶה עָלָה? = how much did it cost?} {הַרְבֵּה|harbe|a lot of, many} {כֶּסֶף|kesef|money}."
]
]
},
{
"n": 65,
"id": "sp65",
"u": 9,
"t": "The past: short verbs, and the ones to learn by heart",
"he": "שמתי, נתתי, לקחתי",
"sub": "Put, fly, sing, and five everyday verbs that are a little different.",
"tb": [
{
"inf": "{לָשִׂים|lasim|to put}",
"root": "past",
"f": [
"{שַׂמְתִּי|samti|I put}",
"{שַׂמְתָּ|samta|you put (to a man)}",
"{שַׂמְתְּ|samt|you put (to a woman)}",
"{שָׂם|sam|he put}",
"{שָׂמָה|sama|she put}",
"{שַׂמְנוּ|samnu|we put}",
"{שַׂמְתֶּם|samtem|you put (to men, or a group)}",
"{שַׂמְתֶּן|samten|you put (to women)}",
"{שָׂמוּ|samu|they put}",
"{שָׂמוּ|samu|they put}"
],
"k": "x"
},
{
"inf": "{לָתֵת|latet|to give}",
"root": "past",
"f": [
"{נָתַתִּי|natati|I gave}",
"{נָתַתָּ|natata|you gave (to a man)}",
"{נָתַתְּ|natat|you gave (to a woman)}",
"{נָתַן|natan|he gave}",
"{נָתְנָה|natna|she gave}",
"{נָתַנּוּ|natanu|we gave}",
"{נְתַתֶּם|natatem|you gave (to men, or a group)}",
"{נְתַתֶּן|nataten|you gave (to women)}",
"{נָתְנוּ|natnu|they gave}",
"{נָתְנוּ|natnu|they gave}"
],
"k": "x"
},
{
"inf": "{לָצֵאת|latset|to go out, to leave}",
"root": "past",
"f": [
"{יָצָאתִי|yatsati|I went out}",
"{יָצָאתָ|yatsata|you went out (to a man)}",
"{יָצָאת|yatsat|you went out (to a woman)}",
"{יָצָא|yatsa|he went out}",
"{יָצְאָה|yats'a|she went out}",
"{יָצָאנוּ|yatsanu|we went out}",
"{יְצָאתֶם|yatsatem|you went out (to men, or a group)}",
"{יְצָאתֶן|yatsaten|you went out (to women)}",
"{יָצְאוּ|yats'u|they went out}",
"{יָצְאוּ|yats'u|they went out}"
],
"k": "x"
}
],
"cj": [
[
"{לָשִׂים|lasim|to put} · {אֲנִי|ani|I}",
"{שַׂמְתִּי|samti|I put}"
],
[
"{לָשִׂים|lasim|to put} · {הִיא|hi|she}",
"{הִיא|hi|she} {שָׂמָה|sama|she put}"
],
[
"{לָטוּס|latus|to fly} · {אֲנַחְנוּ|anachnu|we}",
"{טַסְנוּ|tasnu|we flew}"
],
[
"{לָתֵת|latet|to give} · {הוּא|hu|he}",
"{הוּא|hu|he} {נָתַן|natan|he gave}"
],
[
"{לָתֵת|latet|to give} · {אֲנִי|ani|I}",
"{נָתַתִּי|natati|I gave}"
],
[
"{לָקַחַת|lakachat|to take} · {אַתָּה|ata|you (to a man)}",
"{לָקַחְתָּ|lakachta|you took (to a man)}"
],
[
"{לָשֶׁבֶת|lashevet|to sit} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {יָשְׁבוּ|yashvu|they sat}"
],
[
"{לָצֵאת|latset|to go out, to leave} · {הִיא|hi|she}",
"{הִיא|hi|she} {יָצְאָה|yats'a|she went out}"
],
[
"{לָצֵאת|latset|to go out, to leave} · {אַתֶּם|atem|you (to men, or a group)}",
"{יְצָאתֶם|yatsatem|you went out (to men, or a group)}"
],
[
"{לָדַעַת|lada'at|to know (a fact)} · {אַתְּ|at|you (to a woman)}",
"{יָדַעְתְּ|yadat|you knew (to a woman)}"
]
],
"w": [
[
"לָשִׂים","lasim",
"to put"
],
[
"תִּיק","tik",
"a bag"
],
[
"שׁוּלְחָן","shulchan",
"a table"
]
],
"p": [
"Short verbs like <span class=bkin dir=rtl>{קַמְתִּי|kamti|I got up}</span> have one vowel: <b>a</b>. The same with <span class=bkin dir=rtl>{שַׂמְתִּי|samti|I put}</span> = I put, <span class=bkin dir=rtl>{טַסְתִּי|tasti|I flew}</span> = I flew, <span class=bkin dir=rtl>{שַׁרְתִּי|sharti|I sang}</span> = I sang.",
"He and she in the past sound like the present: <span class=bkin dir=rtl>{הוּא|hu|he} {שָׂם|sam|he put}</span> = he put, or he puts. <span class=bkin dir=rtl>{אֶתְמוֹל|etmol|yesterday}</span> or <span class=bkin dir=rtl>{עַכְשָׁיו|achshav|now}</span> tells you when.",
"Five everyday verbs to learn as they are: <span class=bkin dir=rtl>{נָתַתִּי|natati|I gave}</span> = I gave, <span class=bkin dir=rtl>{לָקַחְתִּי|lakachti|I took}</span> = I took, <span class=bkin dir=rtl>{יָשַׁבְתִּי|yashavti|I sat}</span> = I sat, <span class=bkin dir=rtl>{יָצָאתִי|yatsati|I went out}</span> = I went out, <span class=bkin dir=rtl>{יָדַעְתִּי|yadati|I knew}</span> = I knew.",
"In <span class=bkin dir=rtl>{נָתַתִּי|natati|I gave}</span> the נ of the root hides: natati, not natanti. But he is <span class=bkin dir=rtl>{נָתַן|natan|he gave}</span>, with the נ."
],
"d": [
[
"מיכל",
"{יוֹסִי|yosi|Yossi}, {לָקַחְתָּ|lakachta|you took (to a man)} {אֶת|et|(marks a definite object; not translated)} {הַתִּיק|hatik|the bag} {שֶׁלִּי|sheli|my, mine}?",
"Yossi, did you take my bag?"
],
[
"יוסי",
"{לֹא|lo|no, not}, {לֹא|lo|no, not} {לָקַחְתִּי|lakachti|I took} {אוֹתוֹ|oto|him, it}. {אֵיפֹה|eifo|where} {שַׂמְתְּ|samt|you put (to a woman)} {אוֹתוֹ|oto|him, it}?",
"No, I didn't take it. Where did you put it?"
],
[
"מיכל",
"{שַׂמְתִּי|samti|I put} {אוֹתוֹ|oto|him, it} {עַל|al|about; on} {הַשּׁוּלְחָן|hashulchan|the table}, {לְיַד|leyad|near, next to} {הַדֶּלֶת|hadelet|the door}.",
"I put it on the table, next to the door."
],
[
"יוסי",
"{אוּלַי|ulai|maybe} {דָּנָה|dana|Dana} {לָקְחָה|lakcha|she took} {אוֹתוֹ|oto|him, it}? {הִיא|hi|she} {יָצְאָה|yats'a|she went out} {לִפְנֵי|lifnei|before; ago} {רֶגַע|rega|a moment · רֶגַע! = just a moment!}.",
"Maybe Dana took it? She went out a moment ago."
],
[
"מיכל",
"{לֹא|lo|no, not}, {נָתַתִּי|natati|I gave} {לָהּ|la|to her · יֵשׁ לָהּ = she has} {אֶת|et|(marks a definite object; not translated)} {הַתִּיק|hatik|the bag} {שֶׁלָּהּ|shela|her, hers} {קוֹדֶם|kodem|first, before that}.",
"No, I gave her her own bag before."
],
[
"יוסי",
"{רֶגַע|rega|a moment · רֶגַע! = just a moment!}, {יָשַׁבְתְּ|yashavt|you sat (to a woman)} {בַּחֶדֶר|bacheder|in the room} {שֶׁל|shel|of, belonging to} {הַיְּלָדִים|hayeladim|the children}?",
"Wait, did you sit in the children's room?"
],
[
"מיכל",
"{כֵּן|ken|yes}! {הִנֵּה|hine|here is, here it is} {הוּא|hu|he}, {בַּחֶדֶר|bacheder|in the room}.",
"Yes! Here it is, in the room."
],
[
"יוסי",
"{יָדַעְתִּי|yadati|I knew}!",
"I knew it!"
]
],
"q": [
[
"{מָה|ma|what} {מִיכַל|michal|Michal} {רָצְתָה|ratsta|she wanted}?",
"What did Michal want?",
"{הִיא|hi|she} {רָצְתָה|ratsta|she wanted} {אֶת|et|(marks a definite object; not translated)} {הַתִּיק|hatik|the bag} {שֶׁלָּהּ|shela|her, hers}.",
"She wanted her bag."
],
[
"{אֵיפֹה|eifo|where} {הִיא|hi|she} {חָשְׁבָה|chashva|she thought} {שֶׁהִיא|shehi|that she} {שָׂמָה|sama|she put} {אוֹתוֹ|oto|him, it}?",
"Where did she think she put it?",
"{עַל|al|about; on} {הַשּׁוּלְחָן|hashulchan|the table}, {לְיַד|leyad|near, next to} {הַדֶּלֶת|hadelet|the door}.",
"On the table, next to the door."
],
[
"{מִי|mi|who} {יָצְאָה|yats'a|she went out} {לִפְנֵי|lifnei|before; ago} {רֶגַע|rega|a moment · רֶגַע! = just a moment!}?",
"Who went out a moment ago?",
"{דָּנָה|dana|Dana} {יָצְאָה|yats'a|she went out}.",
"Dana went out."
],
[
"{מָה|ma|what} {מִיכַל|michal|Michal} {נָתְנָה|natna|she gave} {לְדָנָה|ledana|to Dana}?",
"What did Michal give Dana?",
"{הִיא|hi|she} {נָתְנָה|natna|she gave} {לָהּ|la|to her · יֵשׁ לָהּ = she has} {אֶת|et|(marks a definite object; not translated)} {הַתִּיק|hatik|the bag} {שֶׁלָּהּ|shela|her, hers}.",
"She gave her her bag."
],
[
"{אֵיפֹה|eifo|where} {הָיָה|haya|was, it was} {הַתִּיק|hatik|the bag}?",
"Where was the bag?",
"{בַּחֶדֶר|bacheder|in the room} {שֶׁל|shel|of, belonging to} {הַיְּלָדִים|hayeladim|the children}.",
"In the children's room."
],
[
"{לְאָן|le'an|where to} {טַסְתָּ|tasta|you flew (to a man)} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never}? // {לְאָן|le'an|where to} {טַסְתְּ|tast|you flew (to a woman)} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never}?",
"Where have you flown?",
"{פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {טַסְתִּי|tasti|I flew} {לְלוֹנְדוֹן|lelondon|to London}.",
"Once I flew to London."
],
[
"{מָה|ma|what} {נָתַתָּ|natata|you gave (to a man)} {לְאִמָּא|le'ima|to mom, mother} {שֶׁלְּךָ|shelcha|your, yours (to a man)}? // {מָה|ma|what} {נָתַתְּ|natat|you gave (to a woman)} {לְאִמָּא|le'ima|to mom, mother} {שֶׁלָּךְ|shelach|your, yours (to a woman)}?",
"What did you give your mother?",
"{נָתַתִּי|natati|I gave} {לָהּ|la|to her · יֵשׁ לָהּ = she has} {מַתָּנָה|matana|a gift, a present}.",
"I gave her a gift."
],
[
"{יְצָאתֶם|yatsatem|you went out (to men, or a group)} {בְּשַׁבָּת|beshabat|on Saturday} {בָּעֶרֶב|ba'erev|in the evening}?",
"Did you (all) go out on Saturday evening?",
"{כֵּן|ken|yes}, {יָצָאנוּ|yatsanu|we went out} {לְמִסְעָדָה|lemis'ada|to a restaurant}.",
"Yes, we went out to a restaurant."
],
[
"{אֵיפֹה|eifo|where} {יְשַׁבְתֶּם|yashavtem|you sat (to men, or a group)}?",
"Where did you (all) sit?",
"{יָשַׁבְנוּ|yashavnu|we sat} {לְיַד|leyad|near, next to} {הַחַלּוֹן|hachalon|the window}.",
"We sat next to the window."
]
],
"s": [
[
"Where did you put it?",
"{אֵיפֹה|eifo|where} {שַׂמְתָּ|samta|you put (to a man)} {אֶת|et|(marks a definite object; not translated)} {זֶה|ze|this, it}?"
],
[
"Did you take my bag?",
"{לָקַחְתָּ|lakachta|you took (to a man)} {אֶת|et|(marks a definite object; not translated)} {הַתִּיק|hatik|the bag} {שֶׁלִּי|sheli|my, mine}?"
],
[
"I knew it!",
"{יָדַעְתִּי|yadati|I knew}!"
]
],
"x": [
[
"I put it on the table.",
"{שַׂמְתִּי|samti|I put} {אֶת|et|(marks a definite object; not translated)} {זֶה|ze|this, it} {עַל|al|about; on} {הַשּׁוּלְחָן|hashulchan|the table}."
],
[
"She gave me a gift.",
"{הִיא|hi|she} {נָתְנָה|natna|she gave} {לִי|li|to me · יֵשׁ לִי = I have} {מַתָּנָה|matana|a gift, a present}."
],
[
"We went out in the evening.",
"{יָצָאנוּ|yatsanu|we went out} {בָּעֶרֶב|ba'erev|in the evening}."
],
[
"They sat next to the window.",
"{הֵם|hem|they (men, or a group)} {יָשְׁבוּ|yashvu|they sat} {לְיַד|leyad|near, next to} {הַחַלּוֹן|hachalon|the window}."
],
[
"He took a taxi.",
"{הוּא|hu|he} {לָקַח|lakach|he took} {מוֹנִית|monit|a taxi}."
]
]
},
{
"n": 66,
"id": "sp66",
"u": 9,
"t": "Telling a story",
"he": "קודם, אחר כך, בסוף",
"sub": "Put the past together: first, then, suddenly, in the end. And: already, not yet.",
"tb": [],
"cj": [],
"w": [
[
"אֲפִילוּ","afilu",
"even"
],
[
"לְמַזָּלִי","lemazali",
"luckily (for me)"
],
[
"עוֹד לֹא",
"od lo",
"not yet"
],
[
"בְּדִיּוּק","bediyuk",
"exactly"
]
],
"p": [
"A story needs little words that move it on: <span class=bkin dir=rtl>{קוֹדֶם|kodem|first, before that}</span> = first, <span class=bkin dir=rtl>{אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards}</span> = after that, <span class=bkin dir=rtl>{וְאָז|ve'az|and then}</span> = and then, <span class=bkin dir=rtl>{פִּתְאוֹם|pit'om|suddenly}</span> = suddenly, <span class=bkin dir=rtl>{בַּסּוֹף|basof|in the end, at the end}</span> = in the end.",
"<span class=bkin dir=rtl>{כְּבָר|kvar|already}</span> = already: <span class=bkin dir=rtl>{כְּבָר|kvar|already} {אָכַלְתִּי|achalti|I ate}.</span> And the other side, <span class=bkin dir=rtl>{עוֹד|od|still; more · עוֹד לֹא = not yet} {לֹא|lo|no, not}</span> = not yet: <span class=bkin dir=rtl>{עוֹד|od|still; more · עוֹד לֹא = not yet} {לֹא|lo|no, not} {אָכַלְתִּי|achalti|I ate}.</span>",
"<span class=bkin dir=rtl>{אֲפִילוּ|afilu|even}</span> = even: <span class=bkin dir=rtl>{אֲפִילוּ|afilu|even} {לֹא|lo|no, not} {שָׁתִיתִי|shatiti|I drank} {קָפֶה|kafe|coffee}!</span> = I didn't even drink coffee!",
"<span class=bkin dir=rtl>{לְמַזָּלִי|lemazali|luckily (for me)}</span> = luckily (for me): <span class=bkin dir=rtl>{לְמַזָּלִי|lemazali|luckily (for me)}, {הָיְתָה|hayta|she was} {מוֹנִית|monit|a taxi}.</span>"
],
"d": [
[
"דנה",
"{מִיכַל|michal|Michal}, {אֵיךְ|eich|how} {הָיָה|haya|was, it was} {בִּירוּשָׁלַיִם|birushalayim|in Jerusalem}?",
"Michal, how was it in Jerusalem?"
],
[
"מיכל",
"{אוֹי|oi|oh no!}, {אֵיזֶה|eize|which (masculine); what a…} {יוֹם|yom|day}! {קוֹדֶם|kodem|first, before that}, {קַמְתִּי|kamti|I got up} {מְאוּחָר|me'uchar|late}.",
"Oh, what a day! First, I got up late."
],
[
"דנה",
"{וְהָאוֹטוֹבּוּס|veha'otobus|and the bus}?",
"And the bus?"
],
[
"מיכל",
"{רַצְתִּי|ratsti|I ran} {לַתַּחֲנָה|latachana|to the station, a stop}, {אֲבָל|aval|but} {הָאוֹטוֹבּוּס|ha'otobus|the bus} {כְּבָר|kvar|already} {יָצָא|yatsa|he went out}.",
"I ran to the station, but the bus had already left."
],
[
"דנה",
"{וְמָה|vema|and what} {עָשִׂית|asit|you did (to a woman)}?",
"And what did you do?"
],
[
"מיכל",
"{לְמַזָּלִי|lemazali|luckily (for me)}, {הָיְתָה|hayta|she was} {מוֹנִית|monit|a taxi}. {לָקַחְתִּי|lakachti|I took} {אוֹתָהּ|ota|her, it}, {וְהִגַּעְתִּי|vehigati|and I arrived} {בְּדִיּוּק|bediyuk|exactly} {בַּזְּמַן|bazman|on time · בְּדִיּוּק בַּזְּמַן = exactly on time}.",
"Luckily, there was a taxi. I took it, and I arrived exactly on time."
],
[
"דנה",
"{וְאַחַר|ve'achar|and after} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards}?",
"And after that?"
],
[
"מיכל",
"{טִיַּלְנוּ|tiyalnu|we traveled} {כָּל|kol|every · כָּל יוֹם = every day} {הַיּוֹם|hayom|today}, {וְפִּתְאוֹם|vepit'om|and suddenly} {הִתְחִיל|hitchil|he started} {גֶּשֶׁם|geshem|rain}. {אֲפִילוּ|afilu|even} {לֹא|lo|no, not} {הָיָה|haya|was, it was} {לִי|li|to me · יֵשׁ לִי = I have} {זְמַן|zman|time} {לֶאֱכוֹל|le'echol|to eat}.",
"We walked around all day, and suddenly it started to rain. I didn't even have time to eat."
],
[
"דנה",
"{וְבַּסּוֹף|vebasof|and in the end}?",
"And in the end?"
],
[
"מיכל",
"{בַּסּוֹף|basof|in the end, at the end} {חָזַרְתִּי|chazarti|I came back} {הַבַּיְתָה|habayta|home (to home)} {בָּעֶרֶב|ba'erev|in the evening}. {עוֹד|od|still; more · עוֹד לֹא = not yet} {לֹא|lo|no, not} {אָכַלְתִּי|achalti|I ate}!",
"In the end I came back home in the evening. I haven't eaten yet!"
]
],
"q": [
[
"{מָה|ma|what} {מִיכַל|michal|Michal} {עָשְׂתָה|asta|she did} {קוֹדֶם|kodem|first, before that}?",
"What did Michal do first?",
"{הִיא|hi|she} {קָמָה|kama|she got up} {מְאוּחָר|me'uchar|late}.",
"She got up late."
],
[
"{לָמָּה|lama|why} {הִיא|hi|she} {לֹא|lo|no, not} {נָסְעָה|nas'a|she went, traveled} {בָּאוֹטוֹבּוּס|ba'otobus|in the bus}?",
"Why didn't she go by bus?",
"{כִּי|ki|because} {הָאוֹטוֹבּוּס|ha'otobus|the bus} {כְּבָר|kvar|already} {יָצָא|yatsa|he went out}.",
"Because the bus had already left."
],
[
"{מָה|ma|what} {הִיא|hi|she} {לָקְחָה|lakcha|she took}?",
"What did she take?",
"{הִיא|hi|she} {לָקְחָה|lakcha|she took} {מוֹנִית|monit|a taxi}.",
"She took a taxi."
],
[
"{מָתַי|matai|when} {הִיא|hi|she} {הִגִּיעָה|higi'a|she arrived}?",
"When did she arrive?",
"{בְּדִיּוּק|bediyuk|exactly} {בַּזְּמַן|bazman|on time · בְּדִיּוּק בַּזְּמַן = exactly on time}.",
"Exactly on time."
],
[
"{מָה|ma|what} {קָרָה|kara|happened} {פִּתְאוֹם|pit'om|suddenly}?",
"What happened suddenly?",
"{פִּתְאוֹם|pit'om|suddenly} {הִתְחִיל|hitchil|he started} {גֶּשֶׁם|geshem|rain}.",
"Suddenly it started to rain."
],
[
"{הִיא|hi|she} {כְּבָר|kvar|already} {אָכְלָה|achla|she ate}?",
"Has she eaten already?",
"{לֹא|lo|no, not}, {הִיא|hi|she} {עוֹד|od|still; more · עוֹד לֹא = not yet} {לֹא|lo|no, not} {אָכְלָה|achla|she ate}.",
"No, she hasn't eaten yet."
],
[
"{כְּבָר|kvar|already} {אָכַלְתָּ|achalta|you ate (to a man)} {הַיּוֹם|hayom|today}? // {כְּבָר|kvar|already} {אָכַלְתְּ|achalt|you ate (to a woman)} {הַיּוֹם|hayom|today}?",
"Have you already eaten today?",
"{כֵּן|ken|yes}, {כְּבָר|kvar|already} {אָכַלְתִּי|achalti|I ate}. // {לֹא|lo|no, not}, {עוֹד|od|still; more · עוֹד לֹא = not yet} {לֹא|lo|no, not} {אָכַלְתִּי|achalti|I ate}.",
"Yes, I've already eaten. / No, not yet."
],
[
"{מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {קוֹדֶם|kodem|first, before that} {הַבֹּקֶר|haboker|this morning}? // {מָה|ma|what} {עָשִׂית|asit|you did (to a woman)} {קוֹדֶם|kodem|first, before that} {הַבֹּקֶר|haboker|this morning}?",
"What did you do first this morning?",
"{קוֹדֶם|kodem|first, before that} {שָׁתִיתִי|shatiti|I drank} {קָפֶה|kafe|coffee}, {וְאַחַר|ve'achar|and after} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards}…",
"First I drank coffee, and after that…"
],
[
"{מָה|ma|what} {קָרָה|kara|happened} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {בַּטִּיּוּל|batiyul|on the trip}? // {מָה|ma|what} {קָרָה|kara|happened} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {בַּטִּיּוּל|batiyul|on the trip}?",
"What once happened to you on a trip?",
"{פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {שָׁכַחְתִּי|shachachti|I forgot} {אֶת|et|(marks a definite object; not translated)} {הַתִּיק|hatik|the bag} {בָּאוֹטוֹבּוּס|ba'otobus|in the bus}!",
"Once I forgot my bag on the bus!"
]
],
"s": [
[
"And then what happened?",
"{וְאָז|ve'az|and then} {מָה|ma|what} {קָרָה|kara|happened}?"
],
[
"Have you eaten yet?",
"{כְּבָר|kvar|already} {אָכַלְתָּ|achalta|you ate (to a man)}?"
],
[
"And in the end?",
"{וְבַּסּוֹף|vebasof|and in the end}?"
]
],
"x": [
[
"First I got up late.",
"{קוֹדֶם|kodem|first, before that} {קַמְתִּי|kamti|I got up} {מְאוּחָר|me'uchar|late}."
],
[
"The bus had already left.",
"{הָאוֹטוֹבּוּס|ha'otobus|the bus} {כְּבָר|kvar|already} {יָצָא|yatsa|he went out}."
],
[
"Luckily, there was a taxi.",
"{לְמַזָּלִי|lemazali|luckily (for me)}, {הָיְתָה|hayta|she was} {מוֹנִית|monit|a taxi}."
],
[
"I haven't eaten yet.",
"{עוֹד|od|still; more · עוֹד לֹא = not yet} {לֹא|lo|no, not} {אָכַלְתִּי|achalti|I ate}."
],
[
"I didn't even drink coffee.",
"{אֲפִילוּ|afilu|even} {לֹא|lo|no, not} {שָׁתִיתִי|shatiti|I drank} {קָפֶה|kafe|coffee}."
]
]
},
{
"n": 67,
"id": "sp67",
"u": 9,
"t": "Unit 9 all together",
"he": "הכל ביחד",
"sub": "No new words. Tell what happened, with every family of the past.",
"tb": [],
"cj": [],
"w": [],
"p": [
"Every family has the same endings in the past: <b>-ti</b>, <b>-ta</b>, <b>-t</b>, <b>-nu</b>, <b>-tem</b>, <b>-ten</b>. Only the inside changes: <span class=bkin dir=rtl>{סָגַרְתִּי|sagarti|I closed}</span>, <span class=bkin dir=rtl>{עָנִיתִי|aniti|I answered}</span>, <span class=bkin dir=rtl>{שַׂמְתִּי|samti|I put}</span>, <span class=bkin dir=rtl>{נָתַתִּי|natati|I gave}</span>.",
"Tell it in order: <span class=bkin dir=rtl>{קוֹדֶם|kodem|first, before that}</span>, <span class=bkin dir=rtl>{אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards}</span>, <span class=bkin dir=rtl>{וְאָז|ve'az|and then}</span>, <span class=bkin dir=rtl>{בַּסּוֹף|basof|in the end, at the end}</span>."
],
"d": [
[
"יוסי",
"{שָׁלוֹם|shalom|hello} {דָּוִד|david|David}! {מָה|ma|what} {עֲשִׂיתֶם|asitem|you did (to men, or a group)} {בְּסוֹף|besof|at the end · בְּסוֹף שָׁבוּעַ = on the weekend} {הַשָּׁבוּעַ|hashavu'a|the week; this week}?",
"Hi David! What did you (all) do at the weekend?"
],
[
"דוד",
"{בְּשִׁישִׁי|beshishi|on Friday} {קַמְנוּ|kamnu|we got up} {מוּקְדָּם|mukdam|early} {וְנָסַעְנוּ|venasanu|and we went, traveled} {לַצָּפוֹן|latsafon|to the north}.",
"On Friday we got up early and drove north."
],
[
"יוסי",
"{לְאָן|le'an|where to} {בְּדִיּוּק|bediyuk|exactly}?",
"Where exactly?"
],
[
"דוד",
"{לְחֵיפָה|lecheifa|to Haifa}. {גַּרְנוּ|garnu|we lived} {שָׁם|sham|there} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never}, {לִפְנֵי|lifnei|before; ago} {הַיְּלָדִים|hayeladim|the children}.",
"To Haifa. We lived there once, before the children."
],
[
"יוסי",
"{וְמָה|vema|and what} {עֲשִׂיתֶם|asitem|you did (to men, or a group)} {שָׁם|sham|there}?",
"And what did you do there?"
],
[
"דוד",
"{קוֹדֶם|kodem|first, before that} {הָלַכְנוּ|halachnu|we went} {לַיָּם|layam|to the sea}. {אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards} {פָּגַשְׁנוּ|pagashnu|we met} {חֲבֵרִים|chaverim|friends}, {וְיָשַׁבְנוּ|veyashavnu|and we sat} {בְּמִסְעָדָה|bemis'ada|in a restaurant} {עַד|ad|until · עַד מָתַי? = until when?} {הַלַּיְלָה|halaila|the night}.",
"First we went to the sea. After that we met friends, and we sat in a restaurant until night."
],
[
"יוסי",
"{וְהַיְּלָדִים|vehayeladim|and the children} {אָהֲבוּ|ahavu|they loved, liked}?",
"And did the children like it?"
],
[
"דוד",
"{מְאוֹד|me'od|very}! {הֵם|hem|they (men, or a group)} {אֲפִילוּ|afilu|even} {לֹא|lo|no, not} {רָצוּ|ratsu|they wanted} {לַחֲזוֹר|lachzor|to come back, to return} {הַבַּיְתָה|habayta|home (to home)}.",
"A lot! They didn't even want to come back home."
],
[
"יוסי",
"{וְמָתַי|vematai|and when} {חֲזַרְתֶּם|chazartem|you came back (to men, or a group)}?",
"And when did you come back?"
],
[
"דוד",
"{בְּשַׁבָּת|beshabat|on Saturday} {בַּלַּיְלָה|balaila|in the night}. {עוֹד|od|still; more · עוֹד לֹא = not yet} {לֹא|lo|no, not} {פָּתַחְתִּי|patachti|I opened} {אֶת|et|(marks a definite object; not translated)} {הַתִּיק|hatik|the bag}!",
"On Saturday night. I haven't opened the bag yet!"
]
],
"q": [
[
"{מָתַי|matai|when} {הֵם|hem|they (men, or a group)} {יָצְאוּ|yats'u|they went out}?",
"When did they leave?",
"{בְּשִׁישִׁי|beshishi|on Friday} {בַּבֹּקֶר|baboker|in the morning}.",
"On Friday morning."
],
[
"{לְאָן|le'an|where to} {הֵם|hem|they (men, or a group)} {נָסְעוּ|nas'u|they went, traveled}?",
"Where did they go?",
"{הֵם|hem|they (men, or a group)} {נָסְעוּ|nas'u|they went, traveled} {לְחֵיפָה|lecheifa|to Haifa}.",
"They went to Haifa."
],
[
"{מָתַי|matai|when} {הֵם|hem|they (men, or a group)} {גָּרוּ|garu|they lived} {בְּחֵיפָה|becheifa|in Haifa}?",
"When did they live in Haifa?",
"{לִפְנֵי|lifnei|before; ago} {הַיְּלָדִים|hayeladim|the children}.",
"Before the children."
],
[
"{מָה|ma|what} {הֵם|hem|they (men, or a group)} {עָשׂוּ|asu|they did} {קוֹדֶם|kodem|first, before that}?",
"What did they do first?",
"{הֵם|hem|they (men, or a group)} {הָלְכוּ|halchu|they went} {לַיָּם|layam|to the sea}.",
"They went to the sea."
],
[
"{אֶת|et|(marks a definite object; not translated)} {מִי|mi|who} {הֵם|hem|they (men, or a group)} {פָּגְשׁוּ|pagshu|they met}?",
"Who did they meet?",
"{הֵם|hem|they (men, or a group)} {פָּגְשׁוּ|pagshu|they met} {חֲבֵרִים|chaverim|friends}.",
"They met friends."
],
[
"{הַיְּלָדִים|hayeladim|the children} {רָצוּ|ratsu|they wanted} {לַחֲזוֹר|lachzor|to come back, to return}?",
"Did the children want to come back?",
"{לֹא|lo|no, not}, {הֵם|hem|they (men, or a group)} {אֲפִילוּ|afilu|even} {לֹא|lo|no, not} {רָצוּ|ratsu|they wanted} {לַחֲזוֹר|lachzor|to come back, to return}.",
"No, they didn't even want to come back."
],
[
"{מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {בְּסוֹף|besof|at the end · בְּסוֹף שָׁבוּעַ = on the weekend} {הַשָּׁבוּעַ|hashavu'a|the week; this week}? // {מָה|ma|what} {עָשִׂית|asit|you did (to a woman)} {בְּסוֹף|besof|at the end · בְּסוֹף שָׁבוּעַ = on the weekend} {הַשָּׁבוּעַ|hashavu'a|the week; this week}?",
"What did you do at the weekend?",
"{קוֹדֶם|kodem|first, before that}…, {אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards}…, {וְבַּסּוֹף|vebasof|and in the end}…",
"First…, after that…, and in the end…"
],
[
"{מָה|ma|what} {עוֹד|od|still; more · עוֹד לֹא = not yet} {לֹא|lo|no, not} {עָשִׂיתָ|asita|you did (to a man)} {הַשָּׁבוּעַ|hashavu'a|the week; this week}? // {מָה|ma|what} {עוֹד|od|still; more · עוֹד לֹא = not yet} {לֹא|lo|no, not} {עָשִׂית|asit|you did (to a woman)} {הַשָּׁבוּעַ|hashavu'a|the week; this week}?",
"What haven't you done yet this week?",
"{עוֹד|od|still; more · עוֹד לֹא = not yet} {לֹא|lo|no, not}…",
"I haven't … yet."
],
[
"{מִי|mi|who} {עָזַר|azar|he helped} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {הַשָּׁבוּעַ|hashavu'a|the week; this week}? // {מִי|mi|who} {עָזַר|azar|he helped} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have} {הַשָּׁבוּעַ|hashavu'a|the week; this week}?",
"Who helped you this week?",
"… {עָזַר|azar|he helped} {לִי|li|to me · יֵשׁ לִי = I have}.",
"… helped me."
]
],
"s": [
[
"What did you do at the weekend?",
"{מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {בְּסוֹף|besof|at the end · בְּסוֹף שָׁבוּעַ = on the weekend} {הַשָּׁבוּעַ|hashavu'a|the week; this week}?"
],
[
"Where exactly?",
"{לְאָן|le'an|where to} {בְּדִיּוּק|bediyuk|exactly}?"
],
[
"And when did you come back?",
"{וְמָתַי|vematai|and when} {חָזַרְתָּ|chazarta|you came back (to a man)}?"
]
],
"x": [
[
"We got up early and drove north.",
"{קַמְנוּ|kamnu|we got up} {מוּקְדָּם|mukdam|early} {וְנָסַעְנוּ|venasanu|and we went, traveled} {לַצָּפוֹן|latsafon|to the north}."
],
[
"We lived there once.",
"{גַּרְנוּ|garnu|we lived} {שָׁם|sham|there} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never}."
],
[
"We met friends.",
"{פָּגַשְׁנוּ|pagashnu|we met} {חֲבֵרִים|chaverim|friends}."
],
[
"They didn't even want to come back.",
"{הֵם|hem|they (men, or a group)} {אֲפִילוּ|afilu|even} {לֹא|lo|no, not} {רָצוּ|ratsu|they wanted} {לַחֲזוֹר|lachzor|to come back, to return}."
],
[
"I haven't opened the bag yet.",
"{עוֹד|od|still; more · עוֹד לֹא = not yet} {לֹא|lo|no, not} {פָּתַחְתִּי|patachti|I opened} {אֶת|et|(marks a definite object; not translated)} {הַתִּיק|hatik|the bag}."
]
]
},
{
"n": 68,
"id": "sp68",
"u": 10,
"t": "The past: the מדבר family, more verbs",
"he": "ביקשתי, קיבלתי, חיכיתי",
"sub": "i…a in the past. Ask for, get, visit, take photos, wait, try.",
"tb": [
{
"inf": "{לְקַבֵּל|lekabel|to get, to receive}",
"root": "past",
"f": [
"{קִבַּלְתִּי|kibalti|I got, received}",
"{קִבַּלְתָּ|kibalta|you got, received (to a man)}",
"{קִבַּלְתְּ|kibalt|you got, received (to a woman)}",
"{קִבֵּל|kibel|he got, received}",
"{קִבְּלָה|kibla|she got, received}",
"{קִבַּלְנוּ|kibalnu|we got, received}",
"{קִבַּלְתֶּם|kibaltem|you got, received (to men, or a group)}",
"{קִבַּלְתֶּן|kibalten|you got, received (to women)}",
"{קִבְּלוּ|kiblu|they got, received}",
"{קִבְּלוּ|kiblu|they got, received}"
],
"k": "x"
},
{
"inf": "{לְחַכּוֹת|lechakot|to wait}",
"root": "past",
"f": [
"{חִכִּיתִי|chikiti|I waited}",
"{חִכִּיתָ|chikita|you waited (to a man)}",
"{חִכִּית|chikit|you waited (to a woman)}",
"{חִכָּה|chika|he waited}",
"{חִכְּתָה|chikta|she waited}",
"{חִכִּינוּ|chikinu|we waited}",
"{חִכִּיתֶם|chikitem|you waited (to men, or a group)}",
"{חִכִּיתֶן|chikiten|you waited (to women)}",
"{חִכּוּ|chiku|they waited}",
"{חִכּוּ|chiku|they waited}"
],
"k": "x"
}
],
"cj": [
[
"{לְבַקֵּשׁ|levakesh|to ask for} · {אֲנִי|ani|I}",
"{בִּקַּשְׁתִּי|bikashti|I asked for}"
],
[
"{לְבַקֵּשׁ|levakesh|to ask for} · {הִיא|hi|she}",
"{הִיא|hi|she} {בִּקְּשָׁה|biksha|she asked for}"
],
[
"{לְקַבֵּל|lekabel|to get, to receive} · {אַתָּה|ata|you (to a man)}",
"{קִבַּלְתָּ|kibalta|you got, received (to a man)}"
],
[
"{לְקַבֵּל|lekabel|to get, to receive} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {קִבְּלוּ|kiblu|they got, received}"
],
[
"{לְבַקֵּר|levaker|to visit} · {אֲנַחְנוּ|anachnu|we}",
"{בִּקַּרְנוּ|bikarnu|we visited}"
],
[
"{לְצַלֵּם|letsalem|to take photos} · {הוּא|hu|he}",
"{הוּא|hu|he} {צִלֵּם|tsilem|he took photos}"
],
[
"{לְחַכּוֹת|lechakot|to wait} · {אֲנִי|ani|I}",
"{חִכִּיתִי|chikiti|I waited}"
],
[
"{לְחַכּוֹת|lechakot|to wait} · {הִיא|hi|she}",
"{הִיא|hi|she} {חִכְּתָה|chikta|she waited}"
],
[
"{לְנַסּוֹת|lenasot|to try} · {אַתְּ|at|you (to a woman)}",
"{נִסִּית|nisit|you tried (to a woman)}"
],
[
"{לְנַסּוֹת|lenasot|to try} · {אַתֶּם|atem|you (to men, or a group)}",
"{נִסִּיתֶם|nisitem|you tried (to men, or a group)}"
]
],
"w": [
[
"לְחַכּוֹת","lechakot",
"to wait"
],
[
"לְנַסּוֹת","lenasot",
"to try"
],
[
"חֲצִי","chatsi",
"half · חֲצִי שָׁעָה = half an hour"
],
[
"תְּמוּנָה","tmuna",
"a picture, a photo"
]
],
"p": [
"You know <span class=bkin dir=rtl>{דִּבַּרְתִּי|dibarti|I spoke}</span>. The whole family has <b>i</b>…<b>a</b> in the past: <span class=bkin dir=rtl>{בִּקַּשְׁתִּי|bikashti|I asked for}</span> = I asked for, <span class=bkin dir=rtl>{קִבַּלְתִּי|kibalti|I got, received}</span> = I got, <span class=bkin dir=rtl>{בִּקַּרְתִּי|bikarti|I visited}</span> = I visited.",
"He has <b>i</b>…<b>e</b>: <span class=bkin dir=rtl>{בִּקֵּשׁ|bikesh|he asked for}</span>, <span class=bkin dir=rtl>{קִבֵּל|kibel|he got, received}</span>. She and they drop the second vowel: <span class=bkin dir=rtl>{קִבְּלָה|kibla|she got, received}</span> (kibla), <span class=bkin dir=rtl>{קִבְּלוּ|kiblu|they got, received}</span> (kiblu).",
"Verbs that end in <b>ה</b> in this family: <b>-iti</b>, like <span class=bkin dir=rtl>{קָנִיתִי|kaniti|I bought}</span>. <span class=bkin dir=rtl>{חִכִּיתִי|chikiti|I waited}</span> = I waited, <span class=bkin dir=rtl>{נִסִּיתִי|nisiti|I tried}</span> = I tried. He: <span class=bkin dir=rtl>{חִכָּה|chika|he waited}</span>. She: <span class=bkin dir=rtl>{חִכְּתָה|chikta|she waited}</span>.",
"Wait <b>for</b> = <span class=bkin dir=rtl>{לְחַכּוֹת|lechakot|to wait}</span> + <span class=bkin dir=rtl>{לְ|le|to}</span>: <span class=bkin dir=rtl>{חִכִּיתִי|chikiti|I waited} {לְדָנָה|ledana|to Dana}.</span> = I waited for Dana.",
"Women only: you (women) ends in <b>-ten</b>: <span class=bkin dir=rtl>{מָה|ma|what} {עֲשִׂיתֶן|asiten|you did (to women)}?</span> = What did you (women) do?"
],
"d": [
[
"יוסי",
"{דָּנָה|dana|Dana}, {בִּקַּרְתְּ|bikart|you visited (to a woman)} {אֶת|et|(marks a definite object; not translated)} {מִיכַל|michal|Michal} {בְּחֵיפָה|becheifa|in Haifa}?",
"Dana, did you visit Michal in Haifa?"
],
[
"דנה",
"{כֵּן|ken|yes}! {אֲבָל|aval|but} {חִכִּיתִי|chikiti|I waited} {לָהּ|la|to her · יֵשׁ לָהּ = she has} {בַּתַּחֲנָה|batachana|at the station} {חֲצִי|chatsi|half · חֲצִי שָׁעָה = half an hour} {שָׁעָה|sha'a|an hour; o'clock}.",
"Yes! But I waited for her at the station for half an hour."
],
[
"יוסי",
"{לָמָּה|lama|why}?",
"Why?"
],
[
"דנה",
"{הִיא|hi|she} {נִסְּתָה|nista|she tried} {לְהַגִּיעַ|lehagi'a|to get to, to arrive} {מוּקְדָּם|mukdam|early}, {אֲבָל|aval|but} {הָיָה|haya|was, it was} {פְּקָק|pkak|a traffic jam}.",
"She tried to arrive early, but there was a traffic jam."
],
[
"יוסי",
"{וְמָה|vema|and what} {עֲשִׂיתֶן|asiten|you did (to women)} {אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards}?",
"And what did you (women) do after that?"
],
[
"דנה",
"{טִיַּלְנוּ|tiyalnu|we traveled} {לְיַד|leyad|near, next to} {הַיָּם|hayam|the sea}, {וְצִלַּמְתִּי|vetsilamti|and I took photos} {הַרְבֵּה|harbe|a lot of, many}.",
"We walked by the sea, and I took a lot of photos."
],
[
"יוסי",
"{נָכוֹן|nachon|right, true}, {קִבַּלְתִּי|kibalti|I got, received} {אֶת|et|(marks a definite object; not translated)} {הַתְּמוּנוֹת|hatmunot|the photos}!",
"Right, I got the photos!"
],
[
"דנה",
"{וְאָהַבְתָּ|ve'ahavta|and you loved, liked (to a man)}?",
"And did you like them?"
],
[
"יוסי",
"{מְאוֹד|me'od|very}. {בִּקַּשְׁתִּי|bikashti|I asked for} {מִמִּיכַל|mimichal|from Michal} {עוֹד|od|still; more · עוֹד לֹא = not yet} {תְּמוּנוֹת|tmunot|pictures, photos}.",
"A lot. I asked Michal for more photos."
]
],
"q": [
[
"{אֶת|et|(marks a definite object; not translated)} {מִי|mi|who} {דָּנָה|dana|Dana} {בִּקְּרָה|bikra|she visited}?",
"Who did Dana visit?",
"{הִיא|hi|she} {בִּקְּרָה|bikra|she visited} {אֶת|et|(marks a definite object; not translated)} {מִיכַל|michal|Michal}.",
"She visited Michal."
],
[
"{כַּמָּה|kama|how many, how much} {זְמַן|zman|time} {הִיא|hi|she} {חִכְּתָה|chikta|she waited}?",
"How long did she wait?",
"{הִיא|hi|she} {חִכְּתָה|chikta|she waited} {חֲצִי|chatsi|half · חֲצִי שָׁעָה = half an hour} {שָׁעָה|sha'a|an hour; o'clock}.",
"She waited half an hour."
],
[
"{לָמָּה|lama|why} {מִיכַל|michal|Michal} {לֹא|lo|no, not} {הִגִּיעָה|higi'a|she arrived} {מוּקְדָּם|mukdam|early}?",
"Why didn't Michal arrive early?",
"{כִּי|ki|because} {הָיָה|haya|was, it was} {פְּקָק|pkak|a traffic jam}.",
"Because there was a traffic jam."
],
[
"{מָה|ma|what} {דָּנָה|dana|Dana} {עָשְׂתָה|asta|she did} {לְיַד|leyad|near, next to} {הַיָּם|hayam|the sea}?",
"What did Dana do by the sea?",
"{הִיא|hi|she} {צִלְּמָה|tsilma|she took photos} {הַרְבֵּה|harbe|a lot of, many}.",
"She took a lot of photos."
],
[
"{מָה|ma|what} {יוֹסִי|yosi|Yossi} {קִבֵּל|kibel|he got, received}?",
"What did Yossi get?",
"{הוּא|hu|he} {קִבֵּל|kibel|he got, received} {אֶת|et|(marks a definite object; not translated)} {הַתְּמוּנוֹת|hatmunot|the photos}.",
"He got the photos."
],
[
"{לְמִי|lemi|to who} {חִכִּיתָ|chikita|you waited (to a man)} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {הַרְבֵּה|harbe|a lot of, many} {זְמַן|zman|time}? // {לְמִי|lemi|to who} {חִכִּית|chikit|you waited (to a woman)} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {הַרְבֵּה|harbe|a lot of, many} {זְמַן|zman|time}?",
"Who did you once wait a long time for?",
"{פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {חִכִּיתִי|chikiti|I waited} {לְ|le|to}… {שָׁעָה|sha'a|an hour; o'clock}!",
"Once I waited an hour for…!"
],
[
"{מָה|ma|what} {קִבַּלְתָּ|kibalta|you got, received (to a man)} {לְיוֹם|leyom|to day} {הַהוּלֶדֶת|hahuledet|the birth · יוֹם הַהוּלֶדֶת = the birthday}? // {מָה|ma|what} {קִבַּלְתְּ|kibalt|you got, received (to a woman)} {לְיוֹם|leyom|to day} {הַהוּלֶדֶת|hahuledet|the birth · יוֹם הַהוּלֶדֶת = the birthday}?",
"What did you get for your birthday?",
"{קִבַּלְתִּי|kibalti|I got, received} {סֵפֶר|sefer|a book}.",
"I got a book."
],
[
"{אֶת|et|(marks a definite object; not translated)} {מִי|mi|who} {בִּקַּרְתֶּם|bikartem|you visited (to men, or a group)} {בַּחוּפְשָׁה|bachufsha|on vacation}?",
"Who did you (all) visit on vacation?",
"{בִּקַּרְנוּ|bikarnu|we visited} {אֶת|et|(marks a definite object; not translated)} {הַהוֹרִים|hahorim|the parents}.",
"We visited our parents."
],
[
"{נִסִּיתָ|nisita|you tried (to a man)} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {פָלָאפֶל|falafel|falafel}? // {נִסִּית|nisit|you tried (to a woman)} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {פָלָאפֶל|falafel|falafel}?",
"Have you ever tried falafel?",
"{כֵּן|ken|yes}, {נִסִּיתִי|nisiti|I tried}. {זֶה|ze|this, it} {טָעִים|ta'im|tasty (masculine)}!",
"Yes, I tried it. It's tasty!"
]
],
"s": [
[
"Did you get the photos?",
"{קִבַּלְתָּ|kibalta|you got, received (to a man)} {אֶת|et|(marks a definite object; not translated)} {הַתְּמוּנוֹת|hatmunot|the photos}?"
],
[
"Who did you visit?",
"{אֶת|et|(marks a definite object; not translated)} {מִי|mi|who} {בִּקַּרְתָּ|bikarta|you visited (to a man)}?"
],
[
"Did you wait a long time?",
"{חִכִּיתָ|chikita|you waited (to a man)} {הַרְבֵּה|harbe|a lot of, many} {זְמַן|zman|time}?"
]
],
"x": [
[
"I waited for her half an hour.",
"{חִכִּיתִי|chikiti|I waited} {לָהּ|la|to her · יֵשׁ לָהּ = she has} {חֲצִי|chatsi|half · חֲצִי שָׁעָה = half an hour} {שָׁעָה|sha'a|an hour; o'clock}."
],
[
"She tried to arrive early.",
"{הִיא|hi|she} {נִסְּתָה|nista|she tried} {לְהַגִּיעַ|lehagi'a|to get to, to arrive} {מוּקְדָּם|mukdam|early}."
],
[
"We visited friends.",
"{בִּקַּרְנוּ|bikarnu|we visited} {חֲבֵרִים|chaverim|friends}."
],
[
"He took a lot of photos.",
"{הוּא|hu|he} {צִלֵּם|tsilem|he took photos} {הַרְבֵּה|harbe|a lot of, many}."
],
[
"They got a gift.",
"{הֵם|hem|they (men, or a group)} {קִבְּלוּ|kiblu|they got, received} {מַתָּנָה|matana|a gift, a present}."
]
]
},
{
"n": 69,
"id": "sp69",
"u": 10,
"t": "The past: the הזמין family",
"he": "הזמנתי, החלטתי, הבנתי",
"sub": "ma- becomes hi-. Invite, explain, decide, stop, understand.",
"tb": [
{
"inf": "{לְהַזְמִין|lehazmin|to order (food); to invite}",
"root": "past",
"f": [
"{הִזְמַנְתִּי|hizmanti|I invited; ordered}",
"{הִזְמַנְתָּ|hizmanta|you invited; ordered (to a man)}",
"{הִזְמַנְתְּ|hizmant|you invited; ordered (to a woman)}",
"{הִזְמִין|hizmin|he invited; ordered}",
"{הִזְמִינָה|hizmina|she invited; ordered}",
"{הִזְמַנּוּ|hizmanu|we invited; ordered}",
"{הִזְמַנְתֶּם|hizmantem|you invited; ordered (to men, or a group)}",
"{הִזְמַנְתֶּן|hizmanten|you invited; ordered (to women)}",
"{הִזְמִינוּ|hizminu|they invited; ordered}",
"{הִזְמִינוּ|hizminu|they invited; ordered}"
],
"k": "x"
},
{
"inf": "{לְהָבִין|lehavin|to understand}",
"root": "past",
"f": [
"{הֵבַנְתִּי|hevanti|I understood}",
"{הֵבַנְתָּ|hevanta|you understood (to a man)}",
"{הֵבַנְתְּ|hevant|you understood (to a woman)}",
"{הֵבִין|hevin|he understood}",
"{הֵבִינָה|hevina|she understood}",
"{הֵבַנּוּ|hevanu|we understood}",
"{הֲבַנְתֶּם|hevantem|you understood (to men, or a group)}",
"{הֲבַנְתֶּן|hevanten|you understood (to women)}",
"{הֵבִינוּ|hevinu|they understood}",
"{הֵבִינוּ|hevinu|they understood}"
],
"k": "x"
}
],
"cj": [
[
"{לְהַזְמִין|lehazmin|to order (food); to invite} · {אֲנִי|ani|I}",
"{הִזְמַנְתִּי|hizmanti|I invited; ordered}"
],
[
"{לְהַזְמִין|lehazmin|to order (food); to invite} · {הִיא|hi|she}",
"{הִיא|hi|she} {הִזְמִינָה|hizmina|she invited; ordered}"
],
[
"{לְהַסְבִּיר|lehasbir|to explain} · {אַתָּה|ata|you (to a man)}",
"{הִסְבַּרְתָּ|hisbarta|you explained (to a man)}"
],
[
"{לְהַסְבִּיר|lehasbir|to explain} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {הִסְבִּירוּ|hisbiru|they explained}"
],
[
"{לְהַחְלִיט|lehachlit|to decide} · {אֲנַחְנוּ|anachnu|we}",
"{הֶחְלַטְנוּ|hechlatnu|we decided}"
],
[
"{לְהַחְלִיט|lehachlit|to decide} · {הוּא|hu|he}",
"{הוּא|hu|he} {הֶחְלִיט|hechlit|he decided}"
],
[
"{לְהַפְסִיק|lehafsik|to stop} · {אַתְּ|at|you (to a woman)}",
"{הִפְסַקְתְּ|hifsakt|you stopped (to a woman)}"
],
[
"{לְהָבִין|lehavin|to understand} · {אֲנִי|ani|I}",
"{הֵבַנְתִּי|hevanti|I understood}"
],
[
"{לְהָבִין|lehavin|to understand} · {אַתֶּם|atem|you (to men, or a group)}",
"{הֲבַנְתֶּם|hevantem|you understood (to men, or a group)}"
],
[
"{לְהַכִּיר|lehakir|to know (a person, a place)} · {הִיא|hi|she}",
"{הִיא|hi|she} {הִכִּירָה|hikira|she knew, got to know}"
]
],
"w": [
[
"לְהַחְלִיט","lehachlit",
"to decide"
],
[
"לְהָבִין","lehavin",
"to understand"
]
],
"p": [
"In the present this family starts with <b>ma-</b>: <span class=bkin dir=rtl>{מַזְמִין|mazmin|order, invite, orders (a man)}</span>. In the past it starts with <b>hi-</b>: <span class=bkin dir=rtl>{הִזְמַנְתִּי|hizmanti|I invited; ordered}</span> = I invited, I ordered.",
"I, you and we have <b>a</b>: <span class=bkin dir=rtl>{הִזְמַנְתִּי|hizmanti|I invited; ordered}</span>, <span class=bkin dir=rtl>{הִזְמַנּוּ|hizmanu|we invited; ordered}</span>. He, she and they keep the <b>i</b>: <span class=bkin dir=rtl>{הִזְמִין|hizmin|he invited; ordered}</span>, <span class=bkin dir=rtl>{הִזְמִינָה|hizmina|she invited; ordered}</span>, <span class=bkin dir=rtl>{הִזְמִינוּ|hizminu|they invited; ordered}</span>.",
"With <b>ח</b> at the start of the root, hi- becomes <b>he-</b>: <span class=bkin dir=rtl>{הֶחְלַטְתִּי|hechlateti|I decided}</span> = I decided.",
"Two short ones: <span class=bkin dir=rtl>{הֵבַנְתִּי|hevanti|I understood}</span> = I understood, <span class=bkin dir=rtl>{הִכַּרְתִּי|hikarti|I knew, got to know}</span> = I knew (someone), I got to know. <span class=bkin dir=rtl>{לֹא|lo|no, not} {הֵבַנְתִּי|hevanti|I understood}</span> = I didn't understand: very useful!",
"<span class=bkin dir=rtl>{הִפְסַקְתִּי|hifsakti|I stopped} {לְ|le|to}…</span> = I stopped (doing): <span class=bkin dir=rtl>{הִפְסַקְתִּי|hifsakti|I stopped} {לִשְׁתּוֹת|lishtot|to drink} {קָפֶה|kafe|coffee}.</span>"
],
"d": [
[
"מיכל",
"{דָּוִד|david|David}, {הִזְמַנְתָּ|hizmanta|you invited; ordered (to a man)} {אֶת|et|(marks a definite object; not translated)} {הַחֲבֵרִים|hachaverim|the friends} {לַמְּסִיבָּה|lamesiba|to the party}?",
"David, did you invite the friends to the party?"
],
[
"דוד",
"{כֵּן|ken|yes}, {הִזְמַנְתִּי|hizmanti|I invited; ordered} {אוֹתָם|otam|them (men, or a group)} {אֶתְמוֹל|etmol|yesterday}.",
"Yes, I invited them yesterday."
],
[
"מיכל",
"{וְהֶחְלַטְתֶּם|vehechlatetem|and you decided (to men, or a group)} {אֵיפֹה|eifo|where}?",
"And did you (all) decide where?"
],
[
"דוד",
"{הֶחְלַטְנוּ|hechlatnu|we decided}: {בַּפַּארְק|bapark|in the park}, {לְיַד|leyad|near, next to} {הַבַּיִת|habayit|the house} {שֶׁלָּנוּ|shelanu|our, ours}.",
"We decided: in the park, next to our house."
],
[
"מיכל",
"{וְהִסְבַּרְתָּ|vehisbarta|and you explained (to a man)} {לָהֶם|lahem|to them (men, or a group) · יֵשׁ לָהֶם = they have} {אֵיךְ|eich|how} {מַגִּיעִים|magi'im|get (to) · אֵיךְ מַגִּיעִים לְ… = how do I get to…}?",
"And did you explain to them how to get there?"
],
[
"דוד",
"{הִסְבַּרְתִּי|hisbarti|I explained}, {אֲבָל|aval|but} {יוֹסִי|yosi|Yossi} {לֹא|lo|no, not} {הֵבִין|hevin|he understood}.",
"I explained, but Yossi didn't understand."
],
[
"מיכל",
"{יוֹסִי|yosi|Yossi}? {הוּא|hu|he} {אַף|af|no (one) · אַף אֶחָד = nobody} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {לֹא|lo|no, not} {מֵבִין|mevin|understand, understands (a man)}!",
"Yossi? He never understands!"
],
[
"דוד",
"{בַּסּוֹף|basof|in the end, at the end} {דָּנָה|dana|Dana} {הִסְבִּירָה|hisbira|she explained} {לוֹ|lo|to him · יֵשׁ לוֹ = he has}, {וְהוּא|vehu|and he} {הֵבִין|hevin|he understood}.",
"In the end Dana explained it to him, and he understood."
],
[
"מיכל",
"{יוֹפִי|yofi|great!}. {וְהִזְמַנְתָּ|vehizmanta|and you invited; ordered (to a man)} {גַּם|gam|also, too} {אֶת|et|(marks a definite object; not translated)} {מוֹר|mor|Mor, your teacher}?",
"Great. And did you invite Mor too?"
],
[
"דוד",
"{בֶּטַח|betach|sure!}! {הִכַּרְתִּי|hikarti|I knew, got to know} {אוֹתוֹ|oto|him, it} {בַּשִּׁיעוּר|bashi'ur|in the lesson}.",
"Sure! I got to know him in the lesson."
]
],
"q": [
[
"{אֶת|et|(marks a definite object; not translated)} {מִי|mi|who} {דָּוִד|david|David} {הִזְמִין|hizmin|he invited; ordered}?",
"Who did David invite?",
"{הוּא|hu|he} {הִזְמִין|hizmin|he invited; ordered} {אֶת|et|(marks a definite object; not translated)} {הַחֲבֵרִים|hachaverim|the friends}.",
"He invited the friends."
],
[
"{מָה|ma|what} {הֵם|hem|they (men, or a group)} {הֶחְלִיטוּ|hechlitu|they decided}?",
"What did they decide?",
"{הֵם|hem|they (men, or a group)} {הֶחְלִיטוּ|hechlitu|they decided}: {בַּפַּארְק|bapark|in the park}.",
"They decided: in the park."
],
[
"{מִי|mi|who} {לֹא|lo|no, not} {הֵבִין|hevin|he understood}?",
"Who didn't understand?",
"{יוֹסִי|yosi|Yossi} {לֹא|lo|no, not} {הֵבִין|hevin|he understood}.",
"Yossi didn't understand."
],
[
"{מִי|mi|who} {הִסְבִּירָה|hisbira|she explained} {לוֹ|lo|to him · יֵשׁ לוֹ = he has}?",
"Who explained it to him?",
"{דָּנָה|dana|Dana} {הִסְבִּירָה|hisbira|she explained} {לוֹ|lo|to him · יֵשׁ לוֹ = he has}.",
"Dana explained it to him."
],
[
"{אֵיפֹה|eifo|where} {דָּוִד|david|David} {הִכִּיר|hikir|he knew, got to know} {אֶת|et|(marks a definite object; not translated)} {מוֹר|mor|Mor, your teacher}?",
"Where did David get to know Mor?",
"{בַּשִּׁיעוּר|bashi'ur|in the lesson}.",
"In the lesson."
],
[
"{מָה|ma|what} {הֶחְלַטְתָּ|hechlateta|you decided (to a man)} {לַעֲשׂוֹת|la'asot|to do} {הַשָּׁנָה|hashana|the year}? // {מָה|ma|what} {הֶחְלַטְתְּ|hechlatet|you decided (to a woman)} {לַעֲשׂוֹת|la'asot|to do} {הַשָּׁנָה|hashana|the year}?",
"What did you decide to do this year?",
"{הֶחְלַטְתִּי|hechlateti|I decided} {לִלְמוֹד|lilmod|to learn, to study} {עִבְרִית|ivrit|Hebrew}!",
"I decided to learn Hebrew!"
],
[
"{מָה|ma|what} {הִזְמַנְתָּ|hizmanta|you invited; ordered (to a man)} {בַּמִּסְעָדָה|bamis'ada|in the restaurant}? // {מָה|ma|what} {הִזְמַנְתְּ|hizmant|you invited; ordered (to a woman)} {בַּמִּסְעָדָה|bamis'ada|in the restaurant}?",
"What did you order at the restaurant?",
"{הִזְמַנְתִּי|hizmanti|I invited; ordered} {סָלָט|salat|a salad} {וְמִיץ|vemits|and juice}.",
"I ordered a salad and a juice."
],
[
"{אֵיפֹה|eifo|where} {הִכַּרְתֶּם|hikartem|you knew, got to know (to men, or a group)}?",
"Where did you (two) meet (for the first time)?",
"{הִכַּרְנוּ|hikarnu|we knew, got to know} {בָּעֲבוֹדָה|ba'avoda|at work}.",
"We met at work."
],
[
"{הֵבַנְתָּ|hevanta|you understood (to a man)} {אֶת|et|(marks a definite object; not translated)} {הַשִּׁיעוּר|hashi'ur|the lesson}? // {הֵבַנְתְּ|hevant|you understood (to a woman)} {אֶת|et|(marks a definite object; not translated)} {הַשִּׁיעוּר|hashi'ur|the lesson}?",
"Did you understand the lesson?",
"{כֵּן|ken|yes}, {הֵבַנְתִּי|hevanti|I understood} {הַכֹּל|hakol|everything}. // {לֹא|lo|no, not} {הֵבַנְתִּי|hevanti|I understood}.",
"Yes, I understood everything. / I didn't understand."
]
],
"s": [
[
"I didn't understand.",
"{לֹא|lo|no, not} {הֵבַנְתִּי|hevanti|I understood}."
],
[
"What did you decide?",
"{מָה|ma|what} {הֶחְלַטְתָּ|hechlateta|you decided (to a man)}?"
],
[
"Where did you meet?",
"{אֵיפֹה|eifo|where} {הִכַּרְתֶּם|hikartem|you knew, got to know (to men, or a group)}?"
]
],
"x": [
[
"I invited them yesterday.",
"{הִזְמַנְתִּי|hizmanti|I invited; ordered} {אוֹתָם|otam|them (men, or a group)} {אֶתְמוֹל|etmol|yesterday}."
],
[
"We decided to go to the park.",
"{הֶחְלַטְנוּ|hechlatnu|we decided} {לָלֶכֶת|lalechet|to go, to walk} {לַפַּארְק|lapark|to the park}."
],
[
"She explained it to him.",
"{הִיא|hi|she} {הִסְבִּירָה|hisbira|she explained} {לוֹ|lo|to him · יֵשׁ לוֹ = he has}."
],
[
"He didn't understand.",
"{הוּא|hu|he} {לֹא|lo|no, not} {הֵבִין|hevin|he understood}."
],
[
"I stopped drinking coffee.",
"{הִפְסַקְתִּי|hifsakti|I stopped} {לִשְׁתּוֹת|lishtot|to drink} {קָפֶה|kafe|coffee}."
]
]
},
{
"n": 70,
"id": "sp70",
"u": 10,
"t": "The past: the הת family",
"he": "התלבשתי, הסתכלתי, התחתנו",
"sub": "mit- becomes hit-. Get dressed, get married, look, use.",
"tb": [
{
"inf": "{לְהִתְלַבֵּשׁ|lehitlabesh|to get dressed}",
"root": "past",
"f": [
"{הִתְלַבַּשְׁתִּי|hitlabashti|I got dressed}",
"{הִתְלַבַּשְׁתָּ|hitlabashta|you got dressed (to a man)}",
"{הִתְלַבַּשְׁתְּ|hitlabasht|you got dressed (to a woman)}",
"{הִתְלַבֵּשׁ|hitlabesh|he got dressed}",
"{הִתְלַבְּשָׁה|hitlabsha|she got dressed}",
"{הִתְלַבַּשְׁנוּ|hitlabashnu|we got dressed}",
"{הִתְלַבַּשְׁתֶּם|hitlabashtem|you got dressed (to men, or a group)}",
"{הִתְלַבַּשְׁתֶּן|hitlabashten|you got dressed (to women)}",
"{הִתְלַבְּשׁוּ|hitlabshu|they got dressed}",
"{הִתְלַבְּשׁוּ|hitlabshu|they got dressed}"
],
"k": "x"
},
{
"inf": "{לְהִסְתַּכֵּל|lehistakel|to look · לְהִסְתַּכֵּל עַל = to look at}",
"root": "past",
"f": [
"{הִסְתַּכַּלְתִּי|histakalti|I looked}",
"{הִסְתַּכַּלְתָּ|histakalta|you looked (to a man)}",
"{הִסְתַּכַּלְתְּ|histakalt|you looked (to a woman)}",
"{הִסְתַּכֵּל|histakel|he looked}",
"{הִסְתַּכְּלָה|histakla|she looked}",
"{הִסְתַּכַּלְנוּ|histakalnu|we looked}",
"{הִסְתַּכַּלְתֶּם|histakaltem|you looked (to men, or a group)}",
"{הִסְתַּכַּלְתֶּן|histakalten|you looked (to women)}",
"{הִסְתַּכְּלוּ|histaklu|they looked}",
"{הִסְתַּכְּלוּ|histaklu|they looked}"
],
"k": "x"
}
],
"cj": [
[
"{לְהִתְלַבֵּשׁ|lehitlabesh|to get dressed} · {אֲנִי|ani|I}",
"{הִתְלַבַּשְׁתִּי|hitlabashti|I got dressed}"
],
[
"{לְהִתְלַבֵּשׁ|lehitlabesh|to get dressed} · {הִיא|hi|she}",
"{הִיא|hi|she} {הִתְלַבְּשָׁה|hitlabsha|she got dressed}"
],
[
"{לְהִתְקַלֵּחַ|lehitkale'ach|to shower} · {הוּא|hu|he}",
"{הוּא|hu|he} {הִתְקַלֵּחַ|hitkale'ach|he showered}"
],
[
"{לְהִתְחַתֵּן|lehitchaten|to get married} · {אֲנַחְנוּ|anachnu|we}",
"{הִתְחַתַּנּוּ|hitchatanu|we got married}"
],
[
"{לְהִתְחַתֵּן|lehitchaten|to get married} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {הִתְחַתְּנוּ|hitchatnu|they got married}"
],
[
"{לְהִסְתַּכֵּל|lehistakel|to look · לְהִסְתַּכֵּל עַל = to look at} · {אַתָּה|ata|you (to a man)}",
"{הִסְתַּכַּלְתָּ|histakalta|you looked (to a man)}"
],
[
"{לְהִשְׁתַּמֵּשׁ|lehishtamesh|to use · לְהִשְׁתַּמֵּשׁ בְּ = to use (something)} · {אַתְּ|at|you (to a woman)}",
"{הִשְׁתַּמַּשְׁתְּ|hishtamasht|you used (to a woman)}"
],
[
"{לְהִשְׁתַּמֵּשׁ|lehishtamesh|to use · לְהִשְׁתַּמֵּשׁ בְּ = to use (something)} · {הִיא|hi|she}",
"{הִיא|hi|she} {הִשְׁתַּמְּשָׁה|hishtamsha|she used}"
],
[
"{לְהִתְרַגֵּשׁ|lehitragesh|to get excited} · {אַתֶּם|atem|you (to men, or a group)}",
"{הִתְרַגַּשְׁתֶּם|hitragashtem|you got excited, got emotional (to men, or a group)}"
],
[
"{לְהִתְקַשֵּׁר|lehitkasher|to call (on the phone)} · {אֲנִי|ani|I}",
"{הִתְקַשַּׁרְתִּי|hitkasharti|I called}"
]
],
"w": [
[
"לְהִתְחַתֵּן","lehitchaten",
"to get married"
],
[
"לְהִסְתַּכֵּל","lehistakel",
"to look · לְהִסְתַּכֵּל עַל = to look at"
],
[
"לְהִשְׁתַּמֵּשׁ","lehishtamesh",
"to use · לְהִשְׁתַּמֵּשׁ בְּ = to use (something)"
],
[
"חֲתוּנָה","chatuna",
"a wedding"
]
],
"p": [
"In the present this family starts with <b>mit-</b>: <span class=bkin dir=rtl>{מִתְלַבֵּשׁ|mitlabesh|get dressed, gets dressed (a man)}</span>. In the past, <b>hit-</b>: <span class=bkin dir=rtl>{הִתְלַבַּשְׁתִּי|hitlabashti|I got dressed}</span> = I got dressed. You know <span class=bkin dir=rtl>{הִתְקַשַּׁרְתִּי|hitkasharti|I called}</span> already.",
"I, you and we have <b>a</b>: <span class=bkin dir=rtl>{הִתְלַבַּשְׁתִּי|hitlabashti|I got dressed}</span>. He has <b>e</b>: <span class=bkin dir=rtl>{הִתְלַבֵּשׁ|hitlabesh|he got dressed}</span>. She and they drop it: <span class=bkin dir=rtl>{הִתְלַבְּשָׁה|hitlabsha|she got dressed}</span>, <span class=bkin dir=rtl>{הִתְלַבְּשׁוּ|hitlabshu|they got dressed}</span>.",
"When the root starts with <b>ס</b> or <b>שׁ</b>, the ת jumps one place: <span class=bkin dir=rtl>{הִסְתַּכַּלְתִּי|histakalti|I looked}</span> = I looked (not hit-sakalti), <span class=bkin dir=rtl>{הִשְׁתַּמַּשְׁתִּי|hishtamashti|I used}</span> = I used.",
"They come with a small word: <span class=bkin dir=rtl>{הִסְתַּכַּלְתִּי|histakalti|I looked} {עַל|al|about; on} {הַתְּמוּנוֹת|hatmunot|the photos}</span> = I looked at the photos. <span class=bkin dir=rtl>{הִשְׁתַּמַּשְׁתִּי|hishtamashti|I used} {בַּטֶּלֶפוֹן|batelefon|on the phone; the phone (after לְהִשְׁתַּמֵּשׁ בְּ)}</span> = I used the phone.",
"<span class=bkin dir=rtl>{הִתְחַתַּנּוּ|hitchatanu|we got married}</span> = we got married. <span class=bkin dir=rtl>{מַזָּל|mazal|luck · מַזָּל טוֹב = congratulations} {טוֹב|tov|good, well}!</span> = Congratulations!"
],
"d": [
[
"דנה",
"{מִיכַל|michal|Michal}, {הִסְתַּכַּלְתִּי|histakalti|I looked} {עַל|al|about; on} {הַתְּמוּנוֹת|hatmunot|the photos} {מֵהַחֲתוּנָה|mehachatuna|from the wedding}!",
"Michal, I looked at the photos from the wedding!"
],
[
"מיכל",
"{נָכוֹן|nachon|right, true}? {הָאָח|ha'ach|the brother} {שֶׁלִּי|sheli|my, mine} {הִתְחַתֵּן|hitchaten|he got married}!",
"Right? My brother got married!"
],
[
"דנה",
"{מַזָּל|mazal|luck · מַזָּל טוֹב = congratulations} {טוֹב|tov|good, well}! {הִתְרַגַּשְׁתְּ|hitragasht|you got excited, got emotional (to a woman)}?",
"Congratulations! Were you moved?"
],
[
"מיכל",
"{מְאוֹד|me'od|very}! {בָּכִיתִי|bachiti|I cried} {כָּל|kol|every · כָּל יוֹם = every day} {הַחֲתוּנָה|hachatuna|the wedding}.",
"Very! I cried the whole wedding."
],
[
"דנה",
"{וְהִתְלַבַּשְׁתְּ|vehitlabasht|and you got dressed (to a woman)} {יָפֶה|yafe|beautiful, nice (masculine)} {מְאוֹד|me'od|very}.",
"And you got dressed very nicely."
],
[
"מיכל",
"{תּוֹדָה|toda|thank you, thanks}! {הִתְלַבַּשְׁתִּי|hitlabashti|I got dressed} {שָׁעָה|sha'a|an hour; o'clock}, {וְהִתְקַלַּחְתִּי|vehitkalachti|and I showered} {פַּעֲמַיִם|pa'amayim|twice}!",
"Thanks! I got dressed for an hour, and I showered twice!"
],
[
"דנה",
"{וְמִי|vemi|and who} {צִלֵּם|tsilem|he took photos}?",
"And who took the photos?"
],
[
"מיכל",
"{יוֹסִי|yosi|Yossi}. {הוּא|hu|he} {הִשְׁתַּמֵּשׁ|hishtamesh|he used} {בַּטֶּלֶפוֹן|batelefon|on the phone; the phone (after לְהִשְׁתַּמֵּשׁ בְּ)} {הֶחָדָשׁ|hechadash|the new (masculine)} {שֶׁלּוֹ|shelo|his}.",
"Yossi. He used his new phone."
],
[
"דנה",
"{וְאַתֶּם|ve'atem|and you (to men, or a group)} {הִתְחַתַּנְתֶּם|hitchatantem|you got married (to men, or a group)} {בַּקַּיִץ|bakayits|in the summer}, {נָכוֹן|nachon|right, true}?",
"And you (two) got married in the summer, right?"
],
[
"מיכל",
"{כֵּן|ken|yes}, {לִפְנֵי|lifnei|before; ago} {שָׁנָה|shana|a year}. {הַזְּמַן|hazman|the time} {עוֹבֵר|over|passes · הַזְּמַן עוֹבֵר מַהֵר = time flies} {מַהֵר|maher|quickly, fast}!",
"Yes, a year ago. Time passes quickly!"
]
],
"q": [
[
"{עַל|al|about; on} {מָה|ma|what} {דָּנָה|dana|Dana} {הִסְתַּכְּלָה|histakla|she looked}?",
"What did Dana look at?",
"{הִיא|hi|she} {הִסְתַּכְּלָה|histakla|she looked} {עַל|al|about; on} {הַתְּמוּנוֹת|hatmunot|the photos} {מֵהַחֲתוּנָה|mehachatuna|from the wedding}.",
"She looked at the photos from the wedding."
],
[
"{מִי|mi|who} {הִתְחַתֵּן|hitchaten|he got married}?",
"Who got married?",
"{הָאָח|ha'ach|the brother} {שֶׁל|shel|of, belonging to} {מִיכַל|michal|Michal} {הִתְחַתֵּן|hitchaten|he got married}.",
"Michal's brother got married."
],
[
"{מִיכַל|michal|Michal} {הִתְרַגְּשָׁה|hitragsha|she got excited, got emotional}?",
"Was Michal moved?",
"{כֵּן|ken|yes}, {מְאוֹד|me'od|very}. {הִיא|hi|she} {בָּכְתָה|bachta|she cried} {כָּל|kol|every · כָּל יוֹם = every day} {הַחֲתוּנָה|hachatuna|the wedding}.",
"Yes, very. She cried the whole wedding."
],
[
"{כַּמָּה|kama|how many, how much} {זְמַן|zman|time} {הִיא|hi|she} {הִתְלַבְּשָׁה|hitlabsha|she got dressed}?",
"How long did she get dressed for?",
"{שָׁעָה|sha'a|an hour; o'clock}!",
"An hour!"
],
[
"{בְּמָה|bema|with what, what · בְּמָה הִשְׁתַּמַּשְׁתָּ? = what did you use?} {יוֹסִי|yosi|Yossi} {הִשְׁתַּמֵּשׁ|hishtamesh|he used}?",
"What did Yossi use?",
"{הוּא|hu|he} {הִשְׁתַּמֵּשׁ|hishtamesh|he used} {בַּטֶּלֶפוֹן|batelefon|on the phone; the phone (after לְהִשְׁתַּמֵּשׁ בְּ)} {הֶחָדָשׁ|hechadash|the new (masculine)} {שֶׁלּוֹ|shelo|his}.",
"He used his new phone."
],
[
"{מָתַי|matai|when} {מִיכַל|michal|Michal} {הִתְחַתְּנָה|hitchatna|she got married}?",
"When did Michal get married?",
"{לִפְנֵי|lifnei|before; ago} {שָׁנָה|shana|a year}, {בַּקַּיִץ|bakayits|in the summer}.",
"A year ago, in the summer."
],
[
"{מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {הַבֹּקֶר|haboker|this morning} {קוֹדֶם|kodem|first, before that}, {הִתְקַלַּחְתָּ|hitkalachta|you showered (to a man)} {אוֹ|o|or} {הִתְלַבַּשְׁתָּ|hitlabashta|you got dressed (to a man)}? // {מָה|ma|what} {עָשִׂית|asit|you did (to a woman)} {הַבֹּקֶר|haboker|this morning} {קוֹדֶם|kodem|first, before that}, {הִתְקַלַּחְתְּ|hitkalacht|you showered (to a woman)} {אוֹ|o|or} {הִתְלַבַּשְׁתְּ|hitlabasht|you got dressed (to a woman)}?",
"What did you do first this morning, shower or get dressed?",
"{קוֹדֶם|kodem|first, before that} {הִתְקַלַּחְתִּי|hitkalachti|I showered}, {וְאַחַר|ve'achar|and after} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards} {הִתְלַבַּשְׁתִּי|hitlabashti|I got dressed}.",
"First I showered, and then I got dressed."
],
[
"{הָיִיתָ|hayita|you were (to a man)} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {בַּחֲתוּנָה|bachatuna|at the wedding} {בְּיִשְׂרָאֵל|beyisra'el|in Israel}? // {הָיִית|hayit|you were (to a woman)} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {בַּחֲתוּנָה|bachatuna|at the wedding} {בְּיִשְׂרָאֵל|beyisra'el|in Israel}?",
"Have you ever been at a wedding in Israel?",
"{כֵּן|ken|yes}, {פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {אַחַת|achat|one (feminine; also for counting)}. // {עוֹד|od|still; more · עוֹד לֹא = not yet} {לֹא|lo|no, not}.",
"Yes, once. / Not yet."
],
[
"{בְּמָה|bema|with what, what · בְּמָה הִשְׁתַּמַּשְׁתָּ? = what did you use?} {הִשְׁתַּמַּשְׁתֶּם|hishtamashtem|you used (to men, or a group)} {בַּשִּׁיעוּר|bashi'ur|in the lesson}?",
"What did you (all) use in the lesson?",
"{הִשְׁתַּמַּשְׁנוּ|hishtamashnu|we used} {בַּסֵּפֶר|basefer|in the book}.",
"We used the book."
]
],
"s": [
[
"Congratulations!",
"{מַזָּל|mazal|luck · מַזָּל טוֹב = congratulations} {טוֹב|tov|good, well}!"
],
[
"Did you look at the photos?",
"{הִסְתַּכַּלְתָּ|histakalta|you looked (to a man)} {עַל|al|about; on} {הַתְּמוּנוֹת|hatmunot|the photos}?"
],
[
"When did you get married?",
"{מָתַי|matai|when} {הִתְחַתַּנְתֶּם|hitchatantem|you got married (to men, or a group)}?"
]
],
"x": [
[
"I got dressed and went out.",
"{הִתְלַבַּשְׁתִּי|hitlabashti|I got dressed} {וְיָצָאתִי|veyatsati|and I went out}."
],
[
"We got married a year ago.",
"{הִתְחַתַּנּוּ|hitchatanu|we got married} {לִפְנֵי|lifnei|before; ago} {שָׁנָה|shana|a year}."
],
[
"She looked at the picture.",
"{הִיא|hi|she} {הִסְתַּכְּלָה|histakla|she looked} {עַל|al|about; on} {הַתְּמוּנָה|hatmuna|the picture}."
],
[
"He used my phone.",
"{הוּא|hu|he} {הִשְׁתַּמֵּשׁ|hishtamesh|he used} {בַּטֶּלֶפוֹן|batelefon|on the phone; the phone (after לְהִשְׁתַּמֵּשׁ בְּ)} {שֶׁלִּי|sheli|my, mine}."
],
[
"They were very moved.",
"{הֵם|hem|they (men, or a group)} {הִתְרַגְּשׁוּ|hitragshu|they got excited, got emotional} {מְאוֹד|me'od|very}."
]
]
},
{
"n": 71,
"id": "sp71",
"u": 10,
"t": "The past: the נכנס family",
"he": "נולדתי, נהניתי, נבהלתי",
"sub": "ni- stays in the past. Be born, enjoy, get scared, suddenly remember.",
"tb": [
{
"inf": "{לְהִיבָּהֵל|lehibahel|to get scared}",
"root": "past",
"f": [
"{נִבְהַלְתִּי|nivhalti|I got scared}",
"{נִבְהַלְתָּ|nivhalta|you got scared (to a man)}",
"{נִבְהַלְתְּ|nivhalt|you got scared (to a woman)}",
"{נִבְהַל|nivhal|he got scared}",
"{נִבְהֲלָה|nivhala|she got scared}",
"{נִבְהַלְנוּ|nivhalnu|we got scared}",
"{נִבְהַלְתֶּם|nivhaltem|you got scared (to men, or a group)}",
"{נִבְהַלְתֶּן|nivhalten|you got scared (to women)}",
"{נִבְהֲלוּ|nivhalu|they got scared}",
"{נִבְהֲלוּ|nivhalu|they got scared}"
],
"k": "x"
},
{
"inf": "{לְהִיוָּלֵד|lehivaled|to be born}",
"root": "past",
"f": [
"{נוֹלַדְתִּי|noladeti|I was born}",
"{נוֹלַדְתָּ|noladeta|you were born (to a man)}",
"{נוֹלַדְתְּ|noladet|you were born (to a woman)}",
"{נוֹלַד|nolad|he was born}",
"{נוֹלְדָה|nolda|she was born}",
"{נוֹלַדְנוּ|noladnu|we were born}",
"{נוֹלַדְתֶּם|noladetem|you were born (to men, or a group)}",
"{נוֹלַדְתֶּן|noladeten|you were born (to women)}",
"{נוֹלְדוּ|noldu|they were born}",
"{נוֹלְדוּ|noldu|they were born}"
],
"k": "x"
}
],
"cj": [
[
"{לְהִיבָּהֵל|lehibahel|to get scared} · {אֲנִי|ani|I}",
"{נִבְהַלְתִּי|nivhalti|I got scared}"
],
[
"{לְהִיבָּהֵל|lehibahel|to get scared} · {הִיא|hi|she}",
"{הִיא|hi|she} {נִבְהֲלָה|nivhala|she got scared}"
],
[
"{לְהִיזָּכֵר|lehizacher|to remember (suddenly), to recall} · {הוּא|hu|he}",
"{הוּא|hu|he} {נִזְכַּר|nizkar|he remembered (suddenly)}"
],
[
"{לְהִיוָּלֵד|lehivaled|to be born} · {אַתָּה|ata|you (to a man)}",
"{נוֹלַדְתָּ|noladeta|you were born (to a man)}"
],
[
"{לְהִיוָּלֵד|lehivaled|to be born} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {נוֹלְדוּ|noldu|they were born}"
],
[
"{לֵהָנוֹת|lehanot|to enjoy} · {אֲנַחְנוּ|anachnu|we}",
"{נֶהֱנֵינוּ|nehenenu|we enjoyed}"
],
[
"{לֵהָנוֹת|lehanot|to enjoy} · {אַתְּ|at|you (to a woman)}",
"{נֶהֱנֵית|nehenet|you enjoyed (to a woman)}"
],
[
"{לְהִיכָּנֵס|lehikanes|to enter, to go in} · {הִיא|hi|she}",
"{הִיא|hi|she} {נִכְנְסָה|nichnesa|she went in}"
],
[
"{לְהִישָּׁאֵר|lehisha'er|to stay} · {אַתֶּם|atem|you (to men, or a group)}",
"{נִשְׁאַרְתֶּם|nish'artem|you stayed (to men, or a group)}"
],
[
"{לְהִיפָּגֵשׁ|lehipagesh|to meet (each other)} · {אֲנַחְנוּ|anachnu|we}",
"{נִפְגַּשְׁנוּ|nifgashnu|we met}"
]
],
"w": [
[
"לְהִיוָּלֵד","lehivaled",
"to be born"
],
[
"לֵהָנוֹת","lehanot",
"to enjoy"
],
[
"לְהִיבָּהֵל","lehibahel",
"to get scared"
],
[
"לְהִיזָּכֵר","lehizacher",
"to remember (suddenly), to recall"
],
[
"גַּלִּים","galim",
"waves"
]
],
"p": [
"You know <span class=bkin dir=rtl>{נִכְנַסְתִּי|nichnasti|I went in}</span> and <span class=bkin dir=rtl>{נִשְׁאַרְתִּי|nish'arti|I stayed}</span>. In this family <b>ni-</b> stays in the past: <span class=bkin dir=rtl>{נִבְהַלְתִּי|nivhalti|I got scared}</span> = I got scared, <span class=bkin dir=rtl>{נִזְכַּרְתִּי|nizkarti|I remembered (suddenly)}</span> = I suddenly remembered.",
"He has no ending: <span class=bkin dir=rtl>{נִבְהַל|nivhal|he got scared}</span>. She and they: <span class=bkin dir=rtl>{נִבְהֲלָה|nivhala|she got scared}</span>, <span class=bkin dir=rtl>{נִבְהֲלוּ|nivhalu|they got scared}</span>.",
"<span class=bkin dir=rtl>{נוֹלַדְתִּי|noladeti|I was born}</span> = I was born. Ask: <span class=bkin dir=rtl>{אֵיפֹה|eifo|where} {נוֹלַדְתָּ|noladeta|you were born (to a man)}?</span> = Where were you born? Answer: <span class=bkin dir=rtl>{נוֹלַדְתִּי|noladeti|I was born} {בְּחֵיפָה|becheifa|in Haifa}.</span>",
"<span class=bkin dir=rtl>{נֶהֱנֵיתִי|neheneti|I enjoyed}</span> = I enjoyed (it). It ends in ה, so it has <b>-eti</b>: <span class=bkin dir=rtl>{נֶהֱנֵינוּ|nehenenu|we enjoyed}</span> = we enjoyed. <span class=bkin dir=rtl>{נֶהֱנֵיתִי|neheneti|I enjoyed} {מְאוֹד|me'od|very}!</span> = I really enjoyed it!",
"<span class=bkin dir=rtl>{לְהִיזָּכֵר|lehizacher|to remember (suddenly), to recall}</span> = to remember suddenly, it came back to me: <span class=bkin dir=rtl>{פִּתְאוֹם|pit'om|suddenly} {נִזְכַּרְתִּי|nizkarti|I remembered (suddenly)} {שֶׁ|she|that}…</span>"
],
"d": [
[
"יוסי",
"{דָּוִד|david|David}, {אֵיפֹה|eifo|where} {נוֹלַדְתָּ|noladeta|you were born (to a man)}?",
"David, where were you born?"
],
[
"דוד",
"{נוֹלַדְתִּי|noladeti|I was born} {בְּלוֹנְדוֹן|belondon|in London}, {אֲבָל|aval|but} {גַּרְתִּי|garti|I lived} {בְּחֵיפָה|becheifa|in Haifa} {הַרְבֵּה|harbe|a lot of, many} {שָׁנִים|shanim|years}.",
"I was born in London, but I lived in Haifa for many years."
],
[
"יוסי",
"{וְנֶהֱנֵיתָ|veneheneta|and you enjoyed (to a man)} {בְּחֵיפָה|becheifa|in Haifa}?",
"And did you enjoy Haifa?"
],
[
"דוד",
"{מְאוֹד|me'od|very}! {כָּל|kol|every · כָּל יוֹם = every day} {יוֹם|yom|day} {הָלַכְנוּ|halachnu|we went} {לַיָּם|layam|to the sea}.",
"Very much! Every day we went to the sea."
],
[
"יוסי",
"{וְלֹא|velo|and no, not} {נִבְהַלְתָּ|nivhalta|you got scared (to a man)} {מֵהַגַּלִּים|mehagalim|from the waves}?",
"And weren't you scared of the waves?"
],
[
"דוד",
"{פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {אַחַת|achat|one (feminine; also for counting)} {נִבְהַלְתִּי|nivhalti|I got scared} {מְאוֹד|me'od|very}, {אֲבָל|aval|but} {אַבָּא|aba|dad, father} {שֶׁלִּי|sheli|my, mine} {עָזַר|azar|he helped} {לִי|li|to me · יֵשׁ לִי = I have}.",
"Once I got very scared, but my dad helped me."
],
[
"יוסי",
"{וְהַיְּלָדִים|vehayeladim|and the children} {שֶׁלְּךָ|shelcha|your, yours (to a man)} {נוֹלְדוּ|noldu|they were born} {בְּחֵיפָה|becheifa|in Haifa}?",
"And were your children born in Haifa?"
],
[
"דוד",
"{לֹא|lo|no, not}, {הֵם|hem|they (men, or a group)} {נוֹלְדוּ|noldu|they were born} {בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv}. {רֶגַע|rega|a moment · רֶגַע! = just a moment!}… {פִּתְאוֹם|pit'om|suddenly} {נִזְכַּרְתִּי|nizkarti|I remembered (suddenly)} {שֶׁיֵּשׁ|sheyesh|that there is, there are} {לִי|li|to me · יֵשׁ לִי = I have} {שִׁיעוּר|shi'ur|a lesson}!",
"No, they were born in Tel Aviv. Wait… I suddenly remembered that I have a lesson!"
],
[
"יוסי",
"{אָז|az|then; so} {מַהֵר|maher|quickly, fast}!",
"So hurry!"
]
],
"q": [
[
"{אֵיפֹה|eifo|where} {דָּוִד|david|David} {נוֹלַד|nolad|he was born}?",
"Where was David born?",
"{הוּא|hu|he} {נוֹלַד|nolad|he was born} {בְּלוֹנְדוֹן|belondon|in London}.",
"He was born in London."
],
[
"{אֵיפֹה|eifo|where} {הוּא|hu|he} {גָּר|gar|live, lives (a man)} {הַרְבֵּה|harbe|a lot of, many} {שָׁנִים|shanim|years}?",
"Where did he live for many years?",
"{בְּחֵיפָה|becheifa|in Haifa}.",
"In Haifa."
],
[
"{הוּא|hu|he} {נֶהֱנָה|nehena|he enjoyed} {בְּחֵיפָה|becheifa|in Haifa}?",
"Did he enjoy Haifa?",
"{כֵּן|ken|yes}, {מְאוֹד|me'od|very}.",
"Yes, very much."
],
[
"{מִמָּה|mima|from what} {הוּא|hu|he} {נִבְהַל|nivhal|he got scared} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never}?",
"What did he once get scared of?",
"{מֵהַגַּלִּים|mehagalim|from the waves}.",
"Of the waves."
],
[
"{אֵיפֹה|eifo|where} {הַיְּלָדִים|hayeladim|the children} {שֶׁלּוֹ|shelo|his} {נוֹלְדוּ|noldu|they were born}?",
"Where were his children born?",
"{הֵם|hem|they (men, or a group)} {נוֹלְדוּ|noldu|they were born} {בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv}.",
"They were born in Tel Aviv."
],
[
"{מָה|ma|what} {הוּא|hu|he} {נִזְכַּר|nizkar|he remembered (suddenly)} {פִּתְאוֹם|pit'om|suddenly}?",
"What did he suddenly remember?",
"{שֶׁיֵּשׁ|sheyesh|that there is, there are} {לוֹ|lo|to him · יֵשׁ לוֹ = he has} {שִׁיעוּר|shi'ur|a lesson}.",
"That he has a lesson."
],
[
"{אֵיפֹה|eifo|where} {נוֹלַדְתָּ|noladeta|you were born (to a man)}? // {אֵיפֹה|eifo|where} {נוֹלַדְתְּ|noladet|you were born (to a woman)}?",
"Where were you born?",
"{נוֹלַדְתִּי|noladeti|I was born} {בְּ|be|in}…",
"I was born in…"
],
[
"{מָתַי|matai|when} {נֶהֱנֵיתָ|neheneta|you enjoyed (to a man)} {מְאוֹד|me'od|very}? // {מָתַי|matai|when} {נֶהֱנֵית|nehenet|you enjoyed (to a woman)} {מְאוֹד|me'od|very}?",
"When did you really enjoy yourself?",
"{נֶהֱנֵיתִי|neheneti|I enjoyed} {מְאוֹד|me'od|very} {בַּחוּפְשָׁה|bachufsha|on vacation}.",
"I really enjoyed the vacation."
],
[
"{נֶהֱנֵיתֶם|nehenetem|you enjoyed (to men, or a group)} {בַּשִּׁיעוּר|bashi'ur|in the lesson}?",
"Did you (all) enjoy the lesson?",
"{כֵּן|ken|yes}, {נֶהֱנֵינוּ|nehenenu|we enjoyed} {מְאוֹד|me'od|very}!",
"Yes, we really enjoyed it!"
]
],
"s": [
[
"Where were you born?",
"{אֵיפֹה|eifo|where} {נוֹלַדְתָּ|noladeta|you were born (to a man)}?"
],
[
"Did you enjoy it?",
"{נֶהֱנֵיתָ|neheneta|you enjoyed (to a man)}?"
],
[
"I suddenly remembered.",
"{פִּתְאוֹם|pit'om|suddenly} {נִזְכַּרְתִּי|nizkarti|I remembered (suddenly)}."
]
],
"x": [
[
"I was born in London.",
"{נוֹלַדְתִּי|noladeti|I was born} {בְּלוֹנְדוֹן|belondon|in London}."
],
[
"We really enjoyed it.",
"{נֶהֱנֵינוּ|nehenenu|we enjoyed} {מְאוֹד|me'od|very}."
],
[
"She got scared.",
"{הִיא|hi|she} {נִבְהֲלָה|nivhala|she got scared}."
],
[
"They stayed at home.",
"{הֵם|hem|they (men, or a group)} {נִשְׁאֲרוּ|nish'aru|they stayed} {בַּבַּיִת|babayit|at home}."
],
[
"He went into the room.",
"{הוּא|hu|he} {נִכְנַס|nichnas|he went in} {לַחֶדֶר|lacheder|to the room}."
]
]
},
{
"n": 72,
"id": "sp72",
"u": 10,
"t": "Which family is it?",
"he": "איזו משפחה?",
"sub": "Look at the he form, and you know the whole past.",
"tb": [],
"cj": [
[
"{לִכְתּוֹב|lichtov|to write} · {הִיא|hi|she}",
"{הִיא|hi|she} {כָּתְבָה|katva|she wrote}"
],
[
"{לִקְנוֹת|liknot|to buy} · {אֲנַחְנוּ|anachnu|we}",
"{קָנִינוּ|kaninu|we bought}"
],
[
"{לָקוּם|lakum|to get up} · {אֲנִי|ani|I}",
"{קַמְתִּי|kamti|I got up}"
],
[
"{לְדַבֵּר|ledaber|to speak, to talk} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {דִּבְּרוּ|dibru|they spoke}"
],
[
"{לְהַזְמִין|lehazmin|to order (food); to invite} · {אַתָּה|ata|you (to a man)}",
"{הִזְמַנְתָּ|hizmanta|you invited; ordered (to a man)}"
],
[
"{לְהִתְלַבֵּשׁ|lehitlabesh|to get dressed} · {הִיא|hi|she}",
"{הִיא|hi|she} {הִתְלַבְּשָׁה|hitlabsha|she got dressed}"
],
[
"{לְהִיכָּנֵס|lehikanes|to enter, to go in} · {אֲנַחְנוּ|anachnu|we}",
"{נִכְנַסְנוּ|nichnasnu|we went in}"
],
[
"{לָתֵת|latet|to give} · {אֲנִי|ani|I}",
"{נָתַתִּי|natati|I gave}"
],
[
"{לְהָבִין|lehavin|to understand} · {הוּא|hu|he}",
"{הוּא|hu|he} {הֵבִין|hevin|he understood}"
],
[
"{לְחַכּוֹת|lechakot|to wait} · {אַתְּ|at|you (to a woman)}",
"{חִכִּית|chikit|you waited (to a woman)}"
]
],
"w": [],
"p": [
"Every verb belongs to a family. Look at the <b>he</b> form in the past, and you know the rest:",
"<span class=bkin dir=rtl>{כָּתַב|katav|he wrote}</span> <b>a-a</b>: <span class=bkin dir=rtl>{כָּתַבְתִּי|katavti|I wrote}</span> · <span class=bkin dir=rtl>{קָנָה|kana|he bought}</span> <b>ends in -a</b>: <span class=bkin dir=rtl>{קָנִיתִי|kaniti|I bought}</span> · <span class=bkin dir=rtl>{קָם|kam|get up, gets up (a man)}</span> <b>one syllable</b>: <span class=bkin dir=rtl>{קַמְתִּי|kamti|I got up}</span>",
"<span class=bkin dir=rtl>{דִּבֵּר|diber|he spoke}</span> <b>i-e</b>: <span class=bkin dir=rtl>{דִּבַּרְתִּי|dibarti|I spoke}</span> · <span class=bkin dir=rtl>{הִזְמִין|hizmin|he invited; ordered}</span> <b>hi-</b>: <span class=bkin dir=rtl>{הִזְמַנְתִּי|hizmanti|I invited; ordered}</span> · <span class=bkin dir=rtl>{הִתְלַבֵּשׁ|hitlabesh|he got dressed}</span> <b>hit-</b>: <span class=bkin dir=rtl>{הִתְלַבַּשְׁתִּי|hitlabashti|I got dressed}</span> · <span class=bkin dir=rtl>{נִכְנַס|nichnas|he went in}</span> <b>ni-</b>: <span class=bkin dir=rtl>{נִכְנַסְתִּי|nichnasti|I went in}</span>",
"The endings never change: <b>-ti</b>, <b>-ta</b>, <b>-t</b>, <b>-nu</b>, <b>-tem</b>, <b>-ten</b>, and <b>-a</b>, <b>-u</b> for she and they."
],
"d": [
[
"מיכל",
"{דָּנָה|dana|Dana}, {אֵיךְ|eich|how} {הָיְתָה|hayta|she was} {הַחוּפְשָׁה|hachufsha|the vacation, a holiday}!",
"Dana, how was the vacation?"
],
[
"דנה",
"{מְצוּיֶּנֶת|metsuyenet|excellent (feminine)}! {קוֹדֶם|kodem|first, before that} {טַסְנוּ|tasnu|we flew} {לְאֵילַת|le'eilat|to Eilat}.",
"Excellent! First we flew to Eilat."
],
[
"מיכל",
"{וְאֵיפֹה|ve'eifo|and where} {הֱיִיתֶם|heyitem|you were (to men, or a group)}?",
"And where were you?"
],
[
"דנה",
"{הִזְמַנּוּ|hizmanu|we invited; ordered} {מָלוֹן|malon|a hotel} {לְיַד|leyad|near, next to} {הַיָּם|hayam|the sea}. {נִכְנַסְנוּ|nichnasnu|we went in} {לַחֶדֶר|lacheder|to the room}, {וְהַיָּם|vehayam|and the sea} {הָיָה|haya|was, it was} {מוּל|mul|opposite, in front of} {הַחַלּוֹן|hachalon|the window}!",
"We booked a hotel by the sea. We went into the room, and the sea was opposite the window!"
],
[
"מיכל",
"{וְנֶהֱנֵיתֶם|venehenetem|and you enjoyed (to men, or a group)}?",
"And did you enjoy it?"
],
[
"דנה",
"{מְאוֹד|me'od|very}. {טִיַּלְנוּ|tiyalnu|we traveled}, {צִלַּמְנוּ|tsilamnu|we took photos}, {וְנִשְׁאַרְנוּ|venish'arnu|and we stayed} {בַּיָּם|bayam|in the sea} {עַד|ad|until · עַד מָתַי? = until when?} {הָעֶרֶב|ha'erev|this evening, tonight}.",
"Very much. We walked around, took photos, and stayed at the sea until the evening."
],
[
"מיכל",
"{וְיוֹסִי|veyosi|and Yossi}?",
"And Yossi?"
],
[
"דנה",
"{יוֹסִי|yosi|Yossi} {הֶחְלִיט|hechlit|he decided} {לָנוּחַ|lanu'ach|to rest}. {הוּא|hu|he} {קָרָא|kara|he read} {סֵפֶר|sefer|a book} {וְשָׁתָה|veshata|and he drank} {מִיץ|mits|juice}.",
"Yossi decided to rest. He read a book and drank juice."
]
],
"q": [
[
"{לְאָן|le'an|where to} {הֵם|hem|they (men, or a group)} {טָסוּ|tasu|they flew}?",
"Where did they fly to?",
"{הֵם|hem|they (men, or a group)} {טָסוּ|tasu|they flew} {לְאֵילַת|le'eilat|to Eilat}.",
"They flew to Eilat."
],
[
"{מָה|ma|what} {הֵם|hem|they (men, or a group)} {הִזְמִינוּ|hizminu|they invited; ordered}?",
"What did they book?",
"{הֵם|hem|they (men, or a group)} {הִזְמִינוּ|hizminu|they invited; ordered} {מָלוֹן|malon|a hotel} {לְיַד|leyad|near, next to} {הַיָּם|hayam|the sea}.",
"They booked a hotel by the sea."
],
[
"{מָה|ma|what} {הָיָה|haya|was, it was} {מוּל|mul|opposite, in front of} {הַחַלּוֹן|hachalon|the window}?",
"What was opposite the window?",
"{הַיָּם|hayam|the sea}.",
"The sea."
],
[
"{מָה|ma|what} {יוֹסִי|yosi|Yossi} {הֶחְלִיט|hechlit|he decided}?",
"What did Yossi decide?",
"{הוּא|hu|he} {הֶחְלִיט|hechlit|he decided} {לָנוּחַ|lanu'ach|to rest}.",
"He decided to rest."
],
[
"{מָה|ma|what} {הוּא|hu|he} {עָשָׂה|asa|he did}?",
"What did he do?",
"{הוּא|hu|he} {קָרָא|kara|he read} {סֵפֶר|sefer|a book} {וְשָׁתָה|veshata|and he drank} {מִיץ|mits|juice}.",
"He read a book and drank juice."
],
[
"{הִזְמִין|hizmin|he invited; ordered} → {אֲנִי|ani|I}?",
"הִזְמִין: how do you say it with I?",
"{הִזְמַנְתִּי|hizmanti|I invited; ordered}.",
"I invited, I ordered."
],
[
"{הִתְלַבֵּשׁ|hitlabesh|he got dressed} → {הִיא|hi|she}?",
"הִתְלַבֵּשׁ: how do you say it with she?",
"{הִתְלַבְּשָׁה|hitlabsha|she got dressed}.",
"She got dressed."
],
[
"{קָנָה|kana|he bought} → {אֲנַחְנוּ|anachnu|we}?",
"קָנָה: how do you say it with we?",
"{קָנִינוּ|kaninu|we bought}.",
"We bought."
],
[
"{מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {בַּחוּפְשָׁה|bachufsha|on vacation} {שֶׁעָבְרָה|she'avra|last (that passed, feminine) · בַּשָּׁנָה שֶׁעָבְרָה = last year}? // {מָה|ma|what} {עָשִׂית|asit|you did (to a woman)} {בַּחוּפְשָׁה|bachufsha|on vacation} {שֶׁעָבְרָה|she'avra|last (that passed, feminine) · בַּשָּׁנָה שֶׁעָבְרָה = last year}?",
"What did you do on your last vacation?",
"{קוֹדֶם|kodem|first, before that}…, {וְאָז|ve'az|and then}…, {וְבַּסּוֹף|vebasof|and in the end}…",
"First…, then…, and in the end…"
]
],
"s": [
[
"How was the vacation?",
"{אֵיךְ|eich|how} {הָיְתָה|hayta|she was} {הַחוּפְשָׁה|hachufsha|the vacation, a holiday}?"
],
[
"Did you enjoy it?",
"{נֶהֱנֵיתֶם|nehenetem|you enjoyed (to men, or a group)}?"
],
[
"And where were you?",
"{וְאֵיפֹה|ve'eifo|and where} {הֱיִיתֶם|heyitem|you were (to men, or a group)}?"
]
],
"x": [
[
"We flew to Eilat.",
"{טַסְנוּ|tasnu|we flew} {לְאֵילַת|le'eilat|to Eilat}."
],
[
"We booked a hotel.",
"{הִזְמַנּוּ|hizmanu|we invited; ordered} {מָלוֹן|malon|a hotel}."
],
[
"We went into the room.",
"{נִכְנַסְנוּ|nichnasnu|we went in} {לַחֶדֶר|lacheder|to the room}."
],
[
"She got dressed and went out.",
"{הִיא|hi|she} {הִתְלַבְּשָׁה|hitlabsha|she got dressed} {וְיָצְאָה|veyats'a|and she went out}."
],
[
"He decided to rest.",
"{הוּא|hu|he} {הֶחְלִיט|hechlit|he decided} {לָנוּחַ|lanu'ach|to rest}."
]
]
},
{
"n": 73,
"id": "sp73",
"u": 10,
"t": "Unit 10 all together",
"he": "הכל ביחד",
"sub": "No new words. A whole conversation about last year.",
"tb": [],
"cj": [],
"w": [],
"p": [
"Mix every family, and tell it in order: <span class=bkin dir=rtl>{קוֹדֶם|kodem|first, before that}</span>, <span class=bkin dir=rtl>{אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards}</span>, <span class=bkin dir=rtl>{וְאָז|ve'az|and then}</span>, <span class=bkin dir=rtl>{בַּסּוֹף|basof|in the end, at the end}</span>."
],
"d": [
[
"דוד",
"{מוֹר|mor|Mor, your teacher}, {מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {בַּשָּׁנָה|bashana|in the year} {שֶׁעָבְרָה|she'avra|last (that passed, feminine) · בַּשָּׁנָה שֶׁעָבְרָה = last year}?",
"Mor, what did you do last year?"
],
[
"מור",
"{הַרְבֵּה|harbe|a lot of, many}! {קוֹדֶם|kodem|first, before that} {עָבַרְתִּי|avarti|I moved; passed} {דִּירָה|dira|an apartment}.",
"A lot! First I moved home."
],
[
"דוד",
"{לְאָן|le'an|where to}?",
"Where to?"
],
[
"מור",
"{לְתֵל|letel|to Tel} {אָבִיב|aviv|Aviv}. {הֶחְלַטְתִּי|hechlateti|I decided} {לָגוּר|lagur|to live} {קָרוֹב|karov|close (masculine)} {לַיָּם|layam|to the sea}.",
"To Tel Aviv. I decided to live close to the sea."
],
[
"דוד",
"{וְנֶהֱנֵיתָ|veneheneta|and you enjoyed (to a man)}?",
"And did you enjoy it?"
],
[
"מור",
"{מְאוֹד|me'od|very}. {אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards} {הִתְחַלְתִּי|hitchalti|I started} {לַעֲבוֹד|la'avod|to work} {בְּמָקוֹם|bemakom|in a place} {חָדָשׁ|chadash|new (masculine)}.",
"Very much. After that I started working in a new place."
],
[
"דוד",
"{וְהִכַּרְתָּ|vehikarta|and you knew, got to know (to a man)} {שָׁם|sham|there} {אֲנָשִׁים|anashim|people}?",
"And did you get to know people there?"
],
[
"מור",
"{כֵּן|ken|yes}, {הִכַּרְתִּי|hikarti|I knew, got to know} {הַרְבֵּה|harbe|a lot of, many} {אֲנָשִׁים|anashim|people}. {וְאָז|ve'az|and then} {הִזְמַנְתִּי|hizmanti|I invited; ordered} {אוֹתָם|otam|them (men, or a group)} {לַחֲתוּנָה|lachatuna|to the wedding} {שֶׁל|shel|of, belonging to} {הָאָח|ha'ach|the brother} {שֶׁלִּי|sheli|my, mine}.",
"Yes, I got to know a lot of people. And then I invited them to my brother's wedding."
],
[
"דוד",
"{וְהֵם|vehem|and they} {בָּאוּ|ba'u|they came}?",
"And did they come?"
],
[
"מור",
"{כֵּן|ken|yes}! {וְנִשְׁאַרְנוּ|venish'arnu|and we stayed} {שָׁם|sham|there} {עַד|ad|until · עַד מָתַי? = until when?} {הַבֹּקֶר|haboker|this morning}.",
"Yes! And we stayed there until the morning."
]
],
"q": [
[
"{מָה|ma|what} {מוֹר|mor|Mor, your teacher} {עָשָׂה|asa|he did} {קוֹדֶם|kodem|first, before that}?",
"What did Mor do first?",
"{הוּא|hu|he} {עָבַר|avar|he moved; passed} {דִּירָה|dira|an apartment}.",
"He moved home."
],
[
"{לְאָן|le'an|where to} {הוּא|hu|he} {עָבַר|avar|he moved; passed}?",
"Where did he move to?",
"{לְתֵל|letel|to Tel} {אָבִיב|aviv|Aviv}.",
"To Tel Aviv."
],
[
"{לָמָּה|lama|why}?",
"Why?",
"{הוּא|hu|he} {הֶחְלִיט|hechlit|he decided} {לָגוּר|lagur|to live} {קָרוֹב|karov|close (masculine)} {לַיָּם|layam|to the sea}.",
"He decided to live close to the sea."
],
[
"{מָה|ma|what} {הוּא|hu|he} {הִתְחִיל|hitchil|he started} {אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards}?",
"What did he start after that?",
"{הוּא|hu|he} {הִתְחִיל|hitchil|he started} {לַעֲבוֹד|la'avod|to work} {בְּמָקוֹם|bemakom|in a place} {חָדָשׁ|chadash|new (masculine)}.",
"He started working in a new place."
],
[
"{אֶת|et|(marks a definite object; not translated)} {מִי|mi|who} {הוּא|hu|he} {הִזְמִין|hizmin|he invited; ordered} {לַחֲתוּנָה|lachatuna|to the wedding}?",
"Who did he invite to the wedding?",
"{הוּא|hu|he} {הִזְמִין|hizmin|he invited; ordered} {אֶת|et|(marks a definite object; not translated)} {הָאֲנָשִׁים|ha'anashim|the people} {מֵהָעֲבוֹדָה|meha'avoda|from work}.",
"He invited the people from work."
],
[
"{עַד|ad|until · עַד מָתַי? = until when?} {מָתַי|matai|when} {הֵם|hem|they (men, or a group)} {נִשְׁאֲרוּ|nish'aru|they stayed}?",
"Until when did they stay?",
"{עַד|ad|until · עַד מָתַי? = until when?} {הַבֹּקֶר|haboker|this morning}.",
"Until the morning."
],
[
"{מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {בַּשָּׁנָה|bashana|in the year} {שֶׁעָבְרָה|she'avra|last (that passed, feminine) · בַּשָּׁנָה שֶׁעָבְרָה = last year}? // {מָה|ma|what} {עָשִׂית|asit|you did (to a woman)} {בַּשָּׁנָה|bashana|in the year} {שֶׁעָבְרָה|she'avra|last (that passed, feminine) · בַּשָּׁנָה שֶׁעָבְרָה = last year}?",
"What did you do last year?",
"{קוֹדֶם|kodem|first, before that}…, {אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards}…, {וְבַּסּוֹף|vebasof|and in the end}…",
"First…, after that…, and in the end…"
],
[
"{מָה|ma|what} {הֶחְלַטְתָּ|hechlateta|you decided (to a man)} {בַּשָּׁנָה|bashana|in the year} {שֶׁעָבְרָה|she'avra|last (that passed, feminine) · בַּשָּׁנָה שֶׁעָבְרָה = last year}? // {מָה|ma|what} {הֶחְלַטְתְּ|hechlatet|you decided (to a woman)} {בַּשָּׁנָה|bashana|in the year} {שֶׁעָבְרָה|she'avra|last (that passed, feminine) · בַּשָּׁנָה שֶׁעָבְרָה = last year}?",
"What did you decide last year?",
"{הֶחְלַטְתִּי|hechlateti|I decided} {לִלְמוֹד|lilmod|to learn, to study} {עִבְרִית|ivrit|Hebrew}.",
"I decided to learn Hebrew."
],
[
"{אֶת|et|(marks a definite object; not translated)} {מִי|mi|who} {הִכַּרְתָּ|hikarta|you knew, got to know (to a man)} {הַשָּׁנָה|hashana|the year}? // {אֶת|et|(marks a definite object; not translated)} {מִי|mi|who} {הִכַּרְתְּ|hikart|you knew, got to know (to a woman)} {הַשָּׁנָה|hashana|the year}?",
"Who did you get to know this year?",
"{הִכַּרְתִּי|hikarti|I knew, got to know} {אֶת|et|(marks a definite object; not translated)}…",
"I got to know…"
]
],
"s": [
[
"What did you do last year?",
"{מָה|ma|what} {עָשִׂיתָ|asita|you did (to a man)} {בַּשָּׁנָה|bashana|in the year} {שֶׁעָבְרָה|she'avra|last (that passed, feminine) · בַּשָּׁנָה שֶׁעָבְרָה = last year}?"
],
[
"Did you get to know people?",
"{הִכַּרְתָּ|hikarta|you knew, got to know (to a man)} {אֲנָשִׁים|anashim|people}?"
],
[
"And did they come?",
"{וְהֵם|vehem|and they} {בָּאוּ|ba'u|they came}?"
]
],
"x": [
[
"First I moved home.",
"{קוֹדֶם|kodem|first, before that} {עָבַרְתִּי|avarti|I moved; passed} {דִּירָה|dira|an apartment}."
],
[
"I decided to live close to the sea.",
"{הֶחְלַטְתִּי|hechlateti|I decided} {לָגוּר|lagur|to live} {קָרוֹב|karov|close (masculine)} {לַיָּם|layam|to the sea}."
],
[
"I started working in a new place.",
"{הִתְחַלְתִּי|hitchalti|I started} {לַעֲבוֹד|la'avod|to work} {בְּמָקוֹם|bemakom|in a place} {חָדָשׁ|chadash|new (masculine)}."
],
[
"I invited them to the wedding.",
"{הִזְמַנְתִּי|hizmanti|I invited; ordered} {אוֹתָם|otam|them (men, or a group)} {לַחֲתוּנָה|lachatuna|to the wedding}."
],
[
"We stayed until the morning.",
"{נִשְׁאַרְנוּ|nish'arnu|we stayed} {עַד|ad|until · עַד מָתַי? = until when?} {הַבֹּקֶר|haboker|this morning}."
]
]
},
{
"n": 74,
"id": "sp74",
"u": 11,
"t": "The future: o or a",
"he": "אסגור, אשמע, אשכח",
"sub": "Most verbs have o in the future. Some have a: hear, open, forget, ask, learn.",
"tb": [
{
"inf": "{לִשְׁמוֹעַ|lishmo'a|to hear}",
"root": "future",
"f": [
"{אֶשְׁמַע|eshma|I will hear}",
"{תִּשְׁמַע|tishma|you will hear (to a man)}",
"{תִּשְׁמְעִי|tishme'i|you will hear (to a woman)}",
"{יִשְׁמַע|yishma|he will hear}",
"{תִּשְׁמַע|tishma|she will hear}",
"{נִשְׁמַע|nishma|we will hear}",
"{תִּשְׁמְעוּ|tishme'u|you will hear (to a group)}",
"{תִּשְׁמְעוּ|tishme'u|you will hear (to a group)}",
"{יִשְׁמְעוּ|yishme'u|they will hear}",
"{יִשְׁמְעוּ|yishme'u|they will hear}"
],
"k": "x"
},
{
"inf": "{לִסְגּוֹר|lisgor|to close}",
"root": "future",
"f": [
"{אֶסְגּוֹר|esgor|I will close}",
"{תִּסְגּוֹר|tisgor|you will close (to a man)}",
"{תִּסְגְּרִי|tisgeri|you will close (to a woman)}",
"{יִסְגּוֹר|yisgor|he will close}",
"{תִּסְגּוֹר|tisgor|she will close}",
"{נִסְגּוֹר|nisgor|we will close}",
"{תִּסְגְּרוּ|tisgeru|you will close (to a group)}",
"{תִּסְגְּרוּ|tisgeru|you will close (to a group)}",
"{יִסְגְּרוּ|yisgeru|they will close}",
"{יִסְגְּרוּ|yisgeru|they will close}"
],
"k": "x"
}
],
"cj": [
[
"{לִשְׁמוֹעַ|lishmo'a|to hear} · {אֲנִי|ani|I}",
"{אֶשְׁמַע|eshma|I will hear}"
],
[
"{לִשְׁמוֹעַ|lishmo'a|to hear} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {יִשְׁמְעוּ|yishme'u|they will hear}"
],
[
"{לִפְתּוֹחַ|liftoach|to open} · {אֲנַחְנוּ|anachnu|we}",
"{נִפְתַּח|niftach|we will open}"
],
[
"{לִשְׁכּוֹחַ|lishko'ach|to forget} · {אַתָּה|ata|you (to a man)}",
"{תִּשְׁכַּח|tishkach|you will forget (to a man)}"
],
[
"{לִשְׁכּוֹחַ|lishko'ach|to forget} · {אַתְּ|at|you (to a woman)}",
"{תִּשְׁכְּחִי|tishkechi|you will forget (to a woman)}"
],
[
"{לִשְׁאוֹל|lish'ol|to ask (a question)} · {הוּא|hu|he}",
"{הוּא|hu|he} {יִשְׁאַל|yish'al|he will ask}"
],
[
"{לִסְגּוֹר|lisgor|to close} · {אֲנִי|ani|I}",
"{אֶסְגּוֹר|esgor|I will close}"
],
[
"{לִסְגּוֹר|lisgor|to close} · {אַתֶּם|atem|you (to men, or a group)}",
"{תִּסְגְּרוּ|tisgeru|you will close (to a group)}"
],
[
"{לִלְמוֹד|lilmod|to learn, to study} · {הִיא|hi|she}",
"{הִיא|hi|she} {תִּלְמַד|tilmad|she will learn}"
],
[
"{לִלְמוֹד|lilmod|to learn, to study} · {אֲנַחְנוּ|anachnu|we}",
"{נִלְמַד|nilmad|we will learn}"
]
],
"w": [
[
"מִבְחָן","mivchan",
"a test, an exam"
]
],
"p": [
"You know <span class=bkin dir=rtl>{אֶכְתּוֹב|echtov|I will write}</span>: the future has <b>o</b> in the middle. <span class=bkin dir=rtl>{אֶסְגּוֹר|esgor|I will close}</span> = I'll close.",
"Some verbs have <b>a</b> instead: <span class=bkin dir=rtl>{אֶשְׁמַע|eshma|I will hear}</span> = I'll hear, <span class=bkin dir=rtl>{אֶפְתַּח|eftach|I will open}</span> = I'll open, <span class=bkin dir=rtl>{אֶשְׁכַּח|eshkach|I will forget}</span> = I'll forget, <span class=bkin dir=rtl>{אֶשְׁאַל|esh'al|I will ask}</span> = I'll ask, <span class=bkin dir=rtl>{אֶלְמַד|elmad|I'll learn}</span> = I'll learn.",
"When the root ends in <b>ע</b> or <b>ח</b> it's always <b>a</b>: <span class=bkin dir=rtl>{אֶשְׁמַע|eshma|I will hear}</span>, <span class=bkin dir=rtl>{אֶפְתַּח|eftach|I will open}</span>, <span class=bkin dir=rtl>{אֶשְׁכַּח|eshkach|I will forget}</span>.",
"The front letters stay the same: <b>e-</b> I · <b>ti-</b> you, she · <b>yi-</b> he · <b>ni-</b> we. And <b>-i</b> for a woman, <b>-u</b> for more than one: <span class=bkin dir=rtl>{תִּשְׁכְּחִי|tishkechi|you will forget (to a woman)}</span>, <span class=bkin dir=rtl>{יִשְׁכְּחוּ|yishkechu|they will forget}</span>.",
"<span class=bkin dir=rtl>{אַל|al|don't (+ future)} {תִּשְׁכַּח|tishkach|you will forget (to a man)}!</span> = Don't forget! (to a man) · <span class=bkin dir=rtl>{אַל|al|don't (+ future)} {תִּשְׁכְּחִי|tishkechi|you will forget (to a woman)}!</span> (to a woman)"
],
"d": [
[
"דנה",
"{יוֹסִי|yosi|Yossi}, {מָחָר|machar|tomorrow} {יֵשׁ|yesh|there is, there are} {לִי|li|to me · יֵשׁ לִי = I have} {מִבְחָן|mivchan|a test, an exam} {בְּעִבְרִית|be'ivrit|in Hebrew}.",
"Yossi, tomorrow I have a test in Hebrew."
],
[
"יוסי",
"{וְאַתְּ|ve'at|and you (to a woman)} {יוֹדַעַת|yoda'at|know, knows (a woman)} {הַכֹּל|hakol|everything}?",
"And do you know everything?"
],
[
"דנה",
"{לֹא|lo|no, not}! {הַיּוֹם|hayom|today} {בָּעֶרֶב|ba'erev|in the evening} {אֶלְמַד|elmad|I'll learn} {אֶת|et|(marks a definite object; not translated)} {הֶעָבָר|he'avar|the past (tense)}.",
"No! Tonight I'll learn the past."
],
[
"יוסי",
"{אֲנִי|ani|I} {אֶסְגּוֹר|esgor|I will close} {אֶת|et|(marks a definite object; not translated)} {הַדֶּלֶת|hadelet|the door}, {וְלֹא|velo|and no, not} {תִּשְׁמְעִי|tishme'i|you will hear (to a woman)} {אֶת|et|(marks a definite object; not translated)} {הַיְּלָדִים|hayeladim|the children}.",
"I'll close the door, and you won't hear the children."
],
[
"דנה",
"{תּוֹדָה|toda|thank you, thanks}! {וְאִם|ve'im|and if} {יֵשׁ|yesh|there is, there are} {לִי|li|to me · יֵשׁ לִי = I have} {שְׁאֵלָה|she'ela|a question}, {אֶשְׁאַל|esh'al|I will ask} {אֶת|et|(marks a definite object; not translated)} {מוֹר|mor|Mor, your teacher}.",
"Thanks! And if I have a question, I'll ask Mor."
],
[
"יוסי",
"{הוּא|hu|he} {תָּמִיד|tamid|always} {עוֹזֵר|ozer|help, helps (a man)}.",
"He always helps."
],
[
"דנה",
"{וְאַל|ve'al|and don't (+ future)} {תִּשְׁכַּח|tishkach|you will forget (to a man)}: {מָחָר|machar|tomorrow} {בַּבֹּקֶר|baboker|in the morning} {אַתָּה|ata|you (to a man)} {לוֹקֵחַ|loke'ach|take, takes (a man)} {אֶת|et|(marks a definite object; not translated)} {הַיְּלָדִים|hayeladim|the children}.",
"And don't forget: tomorrow morning you're taking the children."
],
[
"יוסי",
"{לֹא|lo|no, not} {אֶשְׁכַּח|eshkach|I will forget}. {וְאַחֲרֵי|ve'acharei|and after} {הַמִּבְחָן|hamivchan|the test} {נֵלֵךְ|nelech|we'll go; let's go} {לְמִסְעָדָה|lemis'ada|to a restaurant}!",
"I won't forget. And after the test we'll go out to a restaurant!"
]
],
"q": [
[
"{מָה|ma|what} {יֵשׁ|yesh|there is, there are} {לְדָנָה|ledana|to Dana} {מָחָר|machar|tomorrow}?",
"What does Dana have tomorrow?",
"{יֵשׁ|yesh|there is, there are} {לָהּ|la|to her · יֵשׁ לָהּ = she has} {מִבְחָן|mivchan|a test, an exam} {בְּעִבְרִית|be'ivrit|in Hebrew}.",
"She has a test in Hebrew."
],
[
"{מָה|ma|what} {הִיא|hi|she} {תִּלְמַד|tilmad|you will learn (to a man)} {הַיּוֹם|hayom|today} {בָּעֶרֶב|ba'erev|in the evening}?",
"What will she learn tonight?",
"{הִיא|hi|she} {תִּלְמַד|tilmad|you will learn (to a man)} {אֶת|et|(marks a definite object; not translated)} {הֶעָבָר|he'avar|the past (tense)}.",
"She'll learn the past."
],
[
"{מָה|ma|what} {יוֹסִי|yosi|Yossi} {יִסְגּוֹר|yisgor|he will close}?",
"What will Yossi close?",
"{הוּא|hu|he} {יִסְגּוֹר|yisgor|he will close} {אֶת|et|(marks a definite object; not translated)} {הַדֶּלֶת|hadelet|the door}.",
"He'll close the door."
],
[
"{אֶת|et|(marks a definite object; not translated)} {מִי|mi|who} {דָּנָה|dana|Dana} {תִּשְׁאַל|tish'al|you will ask (to a man)}?",
"Who will Dana ask?",
"{הִיא|hi|she} {תִּשְׁאַל|tish'al|you will ask (to a man)} {אֶת|et|(marks a definite object; not translated)} {מוֹר|mor|Mor, your teacher}.",
"She'll ask Mor."
],
[
"{מָה|ma|what} {יוֹסִי|yosi|Yossi} {לֹא|lo|no, not} {יִשְׁכַּח|yishkach|he will forget}?",
"What won't Yossi forget?",
"{הוּא|hu|he} {לֹא|lo|no, not} {יִשְׁכַּח|yishkach|he will forget} {לָקַחַת|lakachat|to take} {אֶת|et|(marks a definite object; not translated)} {הַיְּלָדִים|hayeladim|the children}.",
"He won't forget to take the children."
],
[
"{מָה|ma|what} {תִּלְמַד|tilmad|you will learn (to a man)} {מָחָר|machar|tomorrow}? // {מָה|ma|what} {תִּלְמְדִי|tilmedi|you will learn (to a woman)} {מָחָר|machar|tomorrow}?",
"What will you learn tomorrow?",
"{מָחָר|machar|tomorrow} {אֶלְמַד|elmad|I'll learn}…",
"Tomorrow I'll learn…"
],
[
"{אֶת|et|(marks a definite object; not translated)} {מִי|mi|who} {תִּשְׁאַל|tish'al|you will ask (to a man)} {אִם|im|if} {לֹא|lo|no, not} {תֵּדַע|teda|you'll know (to a man)}?",
"Who will you ask if you don't know?",
"{אֶשְׁאַל|esh'al|I will ask} {אֶת|et|(marks a definite object; not translated)} {הַמּוֹרֶה|hamore|the teacher (a man)}.",
"I'll ask the teacher."
],
[
"{מָה|ma|what} {אַף|af|no (one) · אַף אֶחָד = nobody} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {לֹא|lo|no, not} {תִּשְׁכַּח|tishkach|you will forget (to a man)}? // {מָה|ma|what} {אַף|af|no (one) · אַף אֶחָד = nobody} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {לֹא|lo|no, not} {תִּשְׁכְּחִי|tishkechi|you will forget (to a woman)}?",
"What will you never forget?",
"{אַף|af|no (one) · אַף אֶחָד = nobody} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {לֹא|lo|no, not} {אֶשְׁכַּח|eshkach|I will forget} {אֶת|et|(marks a definite object; not translated)}…",
"I'll never forget…"
],
[
"{מָתַי|matai|when} {תִּפְתְּחוּ|tiftechu|you will open (to a group)} {אֶת|et|(marks a definite object; not translated)} {הַמַּתָּנָה|hamatana|the gift, a present}?",
"When will you (all) open the present?",
"{נִפְתַּח|niftach|we will open} {אוֹתָהּ|ota|her, it} {בָּעֶרֶב|ba'erev|in the evening}.",
"We'll open it in the evening."
]
],
"s": [
[
"Don't forget!",
"{אַל|al|don't (+ future)} {תִּשְׁכַּח|tishkach|you will forget (to a man)}!"
],
[
"I'll ask him.",
"{אֶשְׁאַל|esh'al|I will ask} {אוֹתוֹ|oto|him, it}."
],
[
"Will you close the door?",
"{תִּסְגּוֹר|tisgor|you will close (to a man)} {אֶת|et|(marks a definite object; not translated)} {הַדֶּלֶת|hadelet|the door}?"
]
],
"x": [
[
"I'll learn tonight.",
"{אֶלְמַד|elmad|I'll learn} {הַיּוֹם|hayom|today} {בָּעֶרֶב|ba'erev|in the evening}."
],
[
"I won't forget.",
"{לֹא|lo|no, not} {אֶשְׁכַּח|eshkach|I will forget}."
],
[
"She'll ask the teacher.",
"{הִיא|hi|she} {תִּשְׁאַל|tish'al|she will ask} {אֶת|et|(marks a definite object; not translated)} {הַמּוֹרָה|hamora|the teacher (a woman)}."
],
[
"We'll open the window.",
"{נִפְתַּח|niftach|we will open} {אֶת|et|(marks a definite object; not translated)} {הַחַלּוֹן|hachalon|the window}."
],
[
"They won't hear us.",
"{הֵם|hem|they (men, or a group)} {לֹא|lo|no, not} {יִשְׁמְעוּ|yishme'u|they will hear} {אוֹתָנוּ|otanu|us}."
]
]
},
{
"n": 75,
"id": "sp75",
"u": 11,
"t": "The future: א, ע, ח verbs and ה verbs",
"he": "אעבוד, אגיד, אקנה",
"sub": "A front a for some verbs, and -e for the ה verbs. Work, help, think, say, answer, cost.",
"tb": [
{
"inf": "{לַעֲבוֹד|la'avod|to work}",
"root": "future",
"f": [
"{אֶעֱבוֹד|e'evod|I'll work}",
"{תַּעֲבוֹד|ta'avod|you will work (to a man)}",
"{תַּעַבְדִי|ta'avdi|you will work (to a woman)}",
"{יַעֲבוֹד|ya'avod|he will work}",
"{תַּעֲבוֹד|ta'avod|she will work}",
"{נַעֲבוֹד|na'avod|we will work}",
"{תַּעַבְדוּ|ta'avdu|you will work (to a group)}",
"{תַּעַבְדוּ|ta'avdu|you will work (to a group)}",
"{יַעַבְדוּ|ya'avdu|they will work}",
"{יַעַבְדוּ|ya'avdu|they will work}"
],
"k": "x"
},
{
"inf": "{לְהַגִּיד|lehagid|to say, to tell}",
"root": "future",
"f": [
"{אַגִּיד|agid|I will say, tell}",
"{תַּגִּיד|tagid|you'll say, you'll tell (to a man) · תַּגִּיד… = tell me…}",
"{תַּגִּידִי|tagidi|you'll say, you'll tell (to a woman) · תַּגִּידִי… = tell me…}",
"{יַגִּיד|yagid|he will say, tell}",
"{תַּגִּיד|tagid|she will say, tell}",
"{נַגִּיד|nagid|we will say, tell}",
"{תַּגִּידוּ|tagidu|you will say, tell (to a group)}",
"{תַּגִּידוּ|tagidu|you will say, tell (to a group)}",
"{יַגִּידוּ|yagidu|they will say, tell}",
"{יַגִּידוּ|yagidu|they will say, tell}"
],
"k": "x"
},
{
"inf": "{לִקְנוֹת|liknot|to buy}",
"root": "future",
"f": [
"{אֶקְנֶה|ekne|I will buy}",
"{תִּקְנֶה|tikne|you will buy (to a man)}",
"{תִּקְנִי|tikni|you will buy (to a woman)}",
"{יִקְנֶה|yikne|he will buy}",
"{תִּקְנֶה|tikne|she will buy}",
"{נִקְנֶה|nikne|we will buy}",
"{תִּקְנוּ|tiknu|you will buy (to a group)}",
"{תִּקְנוּ|tiknu|you will buy (to a group)}",
"{יִקְנוּ|yiknu|they will buy}",
"{יִקְנוּ|yiknu|they will buy}"
],
"k": "x"
}
],
"cj": [
[
"{לַעֲבוֹד|la'avod|to work} · {הוּא|hu|he}",
"{הוּא|hu|he} {יַעֲבוֹד|ya'avod|he will work}"
],
[
"{לַעֲבוֹד|la'avod|to work} · {אַתְּ|at|you (to a woman)}",
"{תַּעַבְדִי|ta'avdi|you will work (to a woman)}"
],
[
"{לַעֲזוֹר|la'azor|to help} · {אֲנִי|ani|I}",
"{אֶעֱזוֹר|e'ezor|I will help}"
],
[
"{לַעֲזוֹר|la'azor|to help} · {אֲנַחְנוּ|anachnu|we}",
"{נַעֲזוֹר|na'azor|we will help}"
],
[
"{לַחְשׁוֹב|lachshov|to think} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {יַחְשְׁבוּ|yachshevu|they will think}"
],
[
"{לְהַגִּיד|lehagid|to say, to tell} · {אֲנִי|ani|I}",
"{אַגִּיד|agid|I will say, tell}"
],
[
"{לְהַגִּיד|lehagid|to say, to tell} · {אַתֶּם|atem|you (to men, or a group)}",
"{תַּגִּידוּ|tagidu|you will say, tell (to a group)}"
],
[
"{לִקְנוֹת|liknot|to buy} · {הִיא|hi|she}",
"{הִיא|hi|she} {תִּקְנֶה|tikne|she will buy}"
],
[
"{לַעֲנוֹת|la'anot|to answer} · {אַתָּה|ata|you (to a man)}",
"{תַּעֲנֶה|ta'ane|you will answer (to a man)}"
],
[
"{לַעֲלוֹת|la'alot|to cost (here)} · {זֶה|ze|this, it}",
"{זֶה|ze|this, it} {יַעֲלֶה|ya'ale|he will go up; cost}"
]
],
"w": [
[
"מְחִיר","mechir",
"a price"
],
[
"שִׂמְלָה","simla",
"a dress"
]
],
"p": [
"When the root starts with <b>א</b>, <b>ע</b> or <b>ח</b>, the front letters get an <b>a</b>: <span class=bkin dir=rtl>{תַּעֲבוֹד|ta'avod|you will work (to a man)}</span> (ta'avod), <span class=bkin dir=rtl>{יַעֲזוֹר|ya'azor|he will help}</span> (ya'azor), <span class=bkin dir=rtl>{נַחְשׁוֹב|nachshov|we will think}</span> (nachshov). Only I stays <b>e-</b>: <span class=bkin dir=rtl>{אֶעֱבוֹד|e'evod|I'll work}</span>.",
"<span class=bkin dir=rtl>{לְהַגִּיד|lehagid|to say, to tell}</span> has a future, and you already know part of it: <span class=bkin dir=rtl>{תַּגִּיד|tagid|you'll say, you'll tell (to a man) · תַּגִּיד… = tell me…}</span>! <span class=bkin dir=rtl>{אַגִּיד|agid|I will say, tell}</span> = I'll say, I'll tell, <span class=bkin dir=rtl>{יַגִּיד|yagid|he will say, tell}</span> = he'll say.",
"Verbs that end in <b>ה</b> end in <b>-e</b> in the future: <span class=bkin dir=rtl>{אֶקְנֶה|ekne|I will buy}</span>, <span class=bkin dir=rtl>{תִּקְנֶה|tikne|you will buy (to a man)}</span>, <span class=bkin dir=rtl>{יִקְנֶה|yikne|he will buy}</span>. A woman: <span class=bkin dir=rtl>{תִּקְנִי|tikni|you will buy (to a woman)}</span>. More than one: <span class=bkin dir=rtl>{יִקְנוּ|yiknu|they will buy}</span>.",
"<span class=bkin dir=rtl>{כַּמָּה|kama|how many, how much} {זֶה|ze|this, it} {יַעֲלֶה|ya'ale|he will go up; cost}?</span> = How much will it cost? <span class=bkin dir=rtl>{מָה|ma|what} {הַמְּחִיר|hamechir|the price}?</span> = What's the price?"
],
"d": [
[
"מיכל",
"{דָּנָה|dana|Dana}, {מָה|ma|what} {תִּקְנִי|tikni|you will buy (to a woman)} {לַחֲתוּנָה|lachatuna|to the wedding}?",
"Dana, what will you buy for the wedding?"
],
[
"דנה",
"{אֲנִי|ani|I} {חוֹשֶׁבֶת|choshevet|think, thinks (a woman)} {שֶׁאֶקְנֶה|she'ekne|that I will buy} {שִׂמְלָה|simla|a dress} {חֲדָשָׁה|chadasha|new (feminine)}.",
"I think I'll buy a new dress."
],
[
"מיכל",
"{וְכַמָּה|vekama|and how many, how much} {הִיא|hi|she} {תַּעֲלֶה|ta'ale|she will go up; cost}?",
"And how much will it cost?"
],
[
"דנה",
"{אֲנִי|ani|I} {לֹא|lo|no, not} {יוֹדַעַת|yoda'at|know, knows (a woman)}. {אֶשְׁאַל|esh'al|I will ask} {מָה|ma|what} {הַמְּחִיר|hamechir|the price}.",
"I don't know. I'll ask what the price is."
],
[
"מיכל",
"{אֲנִי|ani|I} {אֶעֱזוֹר|e'ezor|I will help} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have}! {נֵלֵךְ|nelech|we'll go; let's go} {בְּיַחַד|beyachad|together} {בְּשִׁישִׁי|beshishi|on Friday}.",
"I'll help you! We'll go together on Friday."
],
[
"דנה",
"{אֲבָל|aval|but} {בְּשִׁישִׁי|beshishi|on Friday} {אֲנִי|ani|I} {עוֹבֶדֶת|ovedet|work, works (a woman)}. {אֶעֱבוֹד|e'evod|I'll work} {עַד|ad|until · עַד מָתַי? = until when?} {אַרְבַּע|arba|four}.",
"But on Friday I'm working. I'll work until four."
],
[
"מיכל",
"{אָז|az|then; so} {נֵלֵךְ|nelech|we'll go; let's go} {אַחֲרֵי|acharei|after} {הָעֲבוֹדָה|ha'avoda|the work, a job}. {וְתַגִּידִי|vetagidi|and you'll say, you'll tell (to a woman)} {לְיוֹסִי|leyosi|to Yossi} {שֶׁהוּא|shehu|that he} {יַעֲזוֹר|ya'azor|he will help} {עִם|im|with} {הַיְּלָדִים|hayeladim|the children}.",
"So we'll go after work. And tell Yossi that he'll help with the children."
],
[
"דנה",
"{אַגִּיד|agid|I will say, tell} {לוֹ|lo|to him · יֵשׁ לוֹ = he has}. {אֲבָל|aval|but} {הוּא|hu|he} {יַחְשׁוֹב|yachshov|he will think} {שֶׁזֶּה|sheze|that this, it} {יָקָר|yakar|expensive (masculine)}!",
"I'll tell him. But he'll think it's expensive!"
],
[
"מיכל",
"{הוּא|hu|he} {לֹא|lo|no, not} {יַגִּיד|yagid|he will say, tell} {כְּלוּם|klum|nothing, anything (with לֹא)}, {הוּא|hu|he} {יִרְאֶה|yir'e|he will see} {כַּמָּה|kama|how many, how much} {הִיא|hi|she} {יָפָה|yafa|beautiful, nice (feminine)}.",
"He won't say a thing, he'll see how pretty it is."
]
],
"q": [
[
"{מָה|ma|what} {דָּנָה|dana|Dana} {תִּקְנֶה|tikne|she will buy}?",
"What will Dana buy?",
"{הִיא|hi|she} {תִּקְנֶה|tikne|she will buy} {שִׂמְלָה|simla|a dress} {חֲדָשָׁה|chadasha|new (feminine)}.",
"She'll buy a new dress."
],
[
"{מִי|mi|who} {יַעֲזוֹר|ya'azor|he will help} {לָהּ|la|to her · יֵשׁ לָהּ = she has}?",
"Who will help her?",
"{מִיכַל|michal|Michal} {תַּעֲזוֹר|ta'azor|she will help} {לָהּ|la|to her · יֵשׁ לָהּ = she has}.",
"Michal will help her."
],
[
"{עַד|ad|until · עַד מָתַי? = until when?} {מָתַי|matai|when} {דָּנָה|dana|Dana} {תַּעֲבוֹד|ta'avod|she will work} {בְּשִׁישִׁי|beshishi|on Friday}?",
"Until when will Dana work on Friday?",
"{עַד|ad|until · עַד מָתַי? = until when?} {אַרְבַּע|arba|four}.",
"Until four."
],
[
"{מָתַי|matai|when} {הֵן|hen|they (women)} {יֵלְכוּ|yelchu|they'll go} {לַחֲנוּת|lachanut|to the shop}?",
"When will they go to the shop?",
"{אַחֲרֵי|acharei|after} {הָעֲבוֹדָה|ha'avoda|the work, a job}.",
"After work."
],
[
"{מָה|ma|what} {יוֹסִי|yosi|Yossi} {יַחְשׁוֹב|yachshov|he will think}?",
"What will Yossi think?",
"{הוּא|hu|he} {יַחְשׁוֹב|yachshov|he will think} {שֶׁזֶּה|sheze|that this, it} {יָקָר|yakar|expensive (masculine)}.",
"He'll think it's expensive."
],
[
"{עַד|ad|until · עַד מָתַי? = until when?} {מָתַי|matai|when} {תַּעֲבוֹד|ta'avod|you will work (to a man)} {מָחָר|machar|tomorrow}? // {עַד|ad|until · עַד מָתַי? = until when?} {מָתַי|matai|when} {תַּעַבְדִי|ta'avdi|you will work (to a woman)} {מָחָר|machar|tomorrow}?",
"Until when will you work tomorrow?",
"{אֶעֱבוֹד|e'evod|I'll work} {עַד|ad|until · עַד מָתַי? = until when?}…",
"I'll work until…"
],
[
"{מָה|ma|what} {תִּקְנֶה|tikne|you will buy (to a man)} {בְּסוֹף|besof|at the end · בְּסוֹף שָׁבוּעַ = on the weekend} {הַשָּׁבוּעַ|hashavu'a|the week; this week}? // {מָה|ma|what} {תִּקְנִי|tikni|you will buy (to a woman)} {בְּסוֹף|besof|at the end · בְּסוֹף שָׁבוּעַ = on the weekend} {הַשָּׁבוּעַ|hashavu'a|the week; this week}?",
"What will you buy at the weekend?",
"{אֶקְנֶה|ekne|I will buy}…",
"I'll buy…"
],
[
"{מָה|ma|what} {תַּגִּיד|tagid|you'll say, you'll tell (to a man) · תַּגִּיד… = tell me…} {לַמּוֹרֶה|lamore|to the teacher (a man)} {מָחָר|machar|tomorrow}? // {מָה|ma|what} {תַּגִּידִי|tagidi|you'll say, you'll tell (to a woman) · תַּגִּידִי… = tell me…} {לַמּוֹרֶה|lamore|to the teacher (a man)} {מָחָר|machar|tomorrow}?",
"What will you tell the teacher tomorrow?",
"{אַגִּיד|agid|I will say, tell} {לוֹ|lo|to him · יֵשׁ לוֹ = he has} {שֶׁ|she|that}…",
"I'll tell him that…"
],
[
"{כַּמָּה|kama|how many, how much} {זֶה|ze|this, it} {יַעֲלֶה|ya'ale|he will go up; cost}?",
"How much will it cost?",
"{זֶה|ze|this, it} {יַעֲלֶה|ya'ale|he will go up; cost} {מֵאָה|me'a|a hundred} {שְׁקָלִים|shkalim|shekels}.",
"It'll cost a hundred shekels."
]
],
"s": [
[
"How much will it cost?",
"{כַּמָּה|kama|how many, how much} {זֶה|ze|this, it} {יַעֲלֶה|ya'ale|he will go up; cost}?"
],
[
"I'll help you.",
"{אֶעֱזוֹר|e'ezor|I will help} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have}."
],
[
"What will you tell him?",
"{מָה|ma|what} {תַּגִּיד|tagid|you'll say, you'll tell (to a man) · תַּגִּיד… = tell me…} {לוֹ|lo|to him · יֵשׁ לוֹ = he has}?"
]
],
"x": [
[
"I'll buy a new dress.",
"{אֶקְנֶה|ekne|I will buy} {שִׂמְלָה|simla|a dress} {חֲדָשָׁה|chadasha|new (feminine)}."
],
[
"We'll work until four.",
"{נַעֲבוֹד|na'avod|we will work} {עַד|ad|until · עַד מָתַי? = until when?} {אַרְבַּע|arba|four}."
],
[
"He'll think it's expensive.",
"{הוּא|hu|he} {יַחְשׁוֹב|yachshov|he will think} {שֶׁזֶּה|sheze|that this, it} {יָקָר|yakar|expensive (masculine)}."
],
[
"I'll tell her tomorrow.",
"{אַגִּיד|agid|I will say, tell} {לָהּ|la|to her · יֵשׁ לָהּ = she has} {מָחָר|machar|tomorrow}."
],
[
"They'll answer right away.",
"{הֵם|hem|they (men, or a group)} {יַעֲנוּ|ya'anu|they will answer} {מִיָּד|miyad|right away}."
]
]
},
{
"n": 76,
"id": "sp76",
"u": 11,
"t": "The future: the ones to learn by heart",
"he": "אשב, אצא, אתן, אקח",
"sub": "Sit, go out, go, know, give, take, eat: e- with a different sound. Learn them as they are.",
"tb": [
{
"inf": "{לָשֶׁבֶת|lashevet|to sit}",
"root": "future",
"f": [
"{אֵשֵׁב|eshev|I will sit}",
"{תֵּשֵׁב|teshev|you will sit (to a man)}",
"{תֵּשְׁבִי|teshvi|you will sit (to a woman)}",
"{יֵשֵׁב|yeshev|he will sit}",
"{תֵּשֵׁב|teshev|she will sit}",
"{נֵשֵׁב|neshev|we will sit}",
"{תֵּשְׁבוּ|teshvu|you will sit (to a group)}",
"{תֵּשְׁבוּ|teshvu|you will sit (to a group)}",
"{יֵשְׁבוּ|yeshvu|they will sit}",
"{יֵשְׁבוּ|yeshvu|they will sit}"
],
"k": "x"
},
{
"inf": "{לָתֵת|latet|to give}",
"root": "future",
"f": [
"{אֶתֵּן|eten|I will give}",
"{תִּתֵּן|titen|you will give (to a man)}",
"{תִּתְּנִי|titni|you will give (to a woman)}",
"{יִתֵּן|yiten|he will give}",
"{תִּתֵּן|titen|she will give}",
"{נִתֵּן|niten|we will give}",
"{תִּתְּנוּ|titnu|you will give (to a group)}",
"{תִּתְּנוּ|titnu|you will give (to a group)}",
"{יִתְּנוּ|yitnu|they will give}",
"{יִתְּנוּ|yitnu|they will give}"
],
"k": "x"
},
{
"inf": "{לֶאֱכוֹל|le'echol|to eat}",
"root": "future",
"f": [
"{אוֹכַל|ochal|I'll eat}",
"{תֹּאכַל|tochal|you will eat (to a man)}",
"{תֹּאכְלִי|tochli|you will eat (to a woman)}",
"{יֹאכַל|yochal|he will eat}",
"{תֹּאכַל|tochal|she will eat}",
"{נֹאכַל|nochal|we'll eat}",
"{תֹּאכְלוּ|tochlu|you will eat (to a group)}",
"{תֹּאכְלוּ|tochlu|you will eat (to a group)}",
"{יֹאכְלוּ|yochlu|they will eat}",
"{יֹאכְלוּ|yochlu|they will eat}"
],
"k": "x"
}
],
"cj": [
[
"{לָשִׂים|lasim|to put} · {אֲנִי|ani|I}",
"{אָשִׂים|asim|I will put}"
],
[
"{לָשֶׁבֶת|lashevet|to sit} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {יֵשְׁבוּ|yeshvu|they will sit}"
],
[
"{לָצֵאת|latset|to go out, to leave} · {אֲנִי|ani|I}",
"{אֵצֵא|etse|I will go out}"
],
[
"{לָצֵאת|latset|to go out, to leave} · {אַתְּ|at|you (to a woman)}",
"{תֵּצְאִי|tets'i|you will go out (to a woman)}"
],
[
"{לָלֶכֶת|lalechet|to go, to walk} · {הוּא|hu|he}",
"{הוּא|hu|he} {יֵלֵךְ|yelech|he'll go}"
],
[
"{לָדַעַת|lada'at|to know (a fact)} · {אֲנַחְנוּ|anachnu|we}",
"{נֵדַע|neda|we will know}"
],
[
"{לָתֵת|latet|to give} · {אַתָּה|ata|you (to a man)}",
"{תִּתֵּן|titen|you will give (to a man)}"
],
[
"{לָקַחַת|lakachat|to take} · {אֲנִי|ani|I}",
"{אֶקַּח|ekach|I will take}"
],
[
"{לָקַחַת|lakachat|to take} · {אַתֶּם|atem|you (to men, or a group)}",
"{תִּקְּחוּ|tikchu|you will take (to a group)}"
],
[
"{לֶאֱכוֹל|le'echol|to eat} · {הִיא|hi|she}",
"{הִיא|hi|she} {תֹּאכַל|tochal|she will eat}"
]
],
"w": [
[
"אוֹרְחִים","orchim",
"guests"
],
[
"סַלּוֹן","salon",
"a living room"
]
],
"p": [
"Short verbs like <span class=bkin dir=rtl>{אָקוּם|akum|I will get up}</span> have <b>a-</b> in front: <span class=bkin dir=rtl>{אָשִׂים|asim|I will put}</span> = I'll put, <span class=bkin dir=rtl>{תָּשִׂים|tasim|you will put (to a man)}</span>, <span class=bkin dir=rtl>{יָשִׂים|yasim|he will put}</span>.",
"Some everyday verbs lose the first letter of the root, and the front gets <b>e</b>: <span class=bkin dir=rtl>{אֵשֵׁב|eshev|I will sit}</span> = I'll sit, <span class=bkin dir=rtl>{אֵצֵא|etse|I will go out}</span> = I'll go out, <span class=bkin dir=rtl>{אֵלֵךְ|elech|I'll go}</span> = I'll go, <span class=bkin dir=rtl>{אֵדַע|eda|I will know}</span> = I'll know.",
"<span class=bkin dir=rtl>{אֶתֵּן|eten|I will give}</span> = I'll give and <span class=bkin dir=rtl>{אֶקַּח|ekach|I will take}</span> = I'll take: a doubled sound, no נ, no ל.",
"<span class=bkin dir=rtl>{אֶסַּע|esa|I will go, travel}</span> = I'll go (by bus, car…), <span class=bkin dir=rtl>{נִסַּע|nisa|we will go, travel}</span> = we'll go: the נ hides here too.",
"And <span class=bkin dir=rtl>{אוֹכַל|ochal|I'll eat}</span> = I'll eat: <span class=bkin dir=rtl>{תֹּאכַל|tochal|you will eat (to a man)}</span> (tochal), <span class=bkin dir=rtl>{יֹאכַל|yochal|he will eat}</span> (yochal).",
"Learn them as words, the way you learned <span class=bkin dir=rtl>{אֵלֵךְ|elech|I'll go}</span>. Say them out loud: <span class=bkin dir=rtl>{אֵשֵׁב|eshev|I will sit}</span>, <span class=bkin dir=rtl>{אֵצֵא|etse|I will go out}</span>, <span class=bkin dir=rtl>{אֶתֵּן|eten|I will give}</span>, <span class=bkin dir=rtl>{אֶקַּח|ekach|I will take}</span>."
],
"d": [
[
"יוסי",
"{דָּנָה|dana|Dana}, {מָתַי|matai|when} {הָאוֹרְחִים|ha'orchim|the guests} {בָּאִים|ba'im|come (men, or a group)}?",
"Dana, when are the guests coming?"
],
[
"דנה",
"{בְּשֶׁבַע|besheva|at seven}. {מָה|ma|what} {תַּעֲשֶׂה|ta'ase|you will do (to a man)} {עַד|ad|until · עַד מָתַי? = until when?} {אָז|az|then; so}?",
"At seven. What will you do until then?"
],
[
"יוסי",
"{אֵצֵא|etse|I will go out} {לִקְנוֹת|liknot|to buy} {לֶחֶם|lechem|bread}, {וְאֶקַּח|ve'ekach|and I will take} {אֶת|et|(marks a definite object; not translated)} {הַיְּלָדִים|hayeladim|the children} {אִתִּי|iti|with me}.",
"I'll go out to buy bread, and I'll take the children with me."
],
[
"דנה",
"{יוֹפִי|yofi|great!}. {וְאֵיפֹה|ve'eifo|and where} {הָאוֹרְחִים|ha'orchim|the guests} {יֵשְׁבוּ|yeshvu|they will sit}?",
"Great. And where will the guests sit?"
],
[
"יוסי",
"{הֵם|hem|they (men, or a group)} {יֵשְׁבוּ|yeshvu|they will sit} {בַּסַּלּוֹן|basalon|in the living room}, {וְנָשִׂים|venasim|and we will put} {אֶת|et|(marks a definite object; not translated)} {הָאוֹכֶל|ha'ochel|the food} {עַל|al|about; on} {הַשּׁוּלְחָן|hashulchan|the table}.",
"They'll sit in the living room, and we'll put the food on the table."
],
[
"דנה",
"{וְמָה|vema|and what} {הַיְּלָדִים|hayeladim|the children} {יֹאכְלוּ|yochlu|they will eat}?",
"And what will the children eat?"
],
[
"יוסי",
"{הֵם|hem|they (men, or a group)} {יֹאכְלוּ|yochlu|they will eat} {פָלָאפֶל|falafel|falafel}. {אֶתֵּן|eten|I will give} {לָהֶם|lahem|to them (men, or a group) · יֵשׁ לָהֶם = they have} {קוֹדֶם|kodem|first, before that}.",
"They'll eat falafel. I'll give them first."
],
[
"דנה",
"{וְאַתָּה|ve'ata|and you (to a man)} {תֵּדַע|teda|you'll know (to a man)} {לְהַגִּיעַ|lehagi'a|to get to, to arrive} {לַחֲנוּת|lachanut|to the shop} {הַחֲדָשָׁה|hachadasha|the new (feminine)}?",
"And will you know how to get to the new shop?"
],
[
"יוסי",
"{אֵדַע|eda|I will know}! {אֵלֵךְ|elech|I'll go} {יָשָׁר|yashar|straight on} {וְאָז|ve'az|and then} {שְׂמֹאלָה|smola|to the left}.",
"I'll know! I'll go straight and then left."
]
],
"q": [
[
"{מָתַי|matai|when} {הָאוֹרְחִים|ha'orchim|the guests} {יָבוֹאוּ|yavo'u|they will come}?",
"When will the guests come?",
"{בְּשֶׁבַע|besheva|at seven}.",
"At seven."
],
[
"{מָה|ma|what} {יוֹסִי|yosi|Yossi} {יַעֲשֶׂה|ya'ase|he will do} {עַד|ad|until · עַד מָתַי? = until when?} {אָז|az|then; so}?",
"What will Yossi do until then?",
"{הוּא|hu|he} {יֵצֵא|yetse|he will go out} {לִקְנוֹת|liknot|to buy} {לֶחֶם|lechem|bread}.",
"He'll go out to buy bread."
],
[
"{אֶת|et|(marks a definite object; not translated)} {מִי|mi|who} {הוּא|hu|he} {יִקַּח|yikach|he will take} {אִתּוֹ|ito|with him}?",
"Who will he take with him?",
"{הוּא|hu|he} {יִקַּח|yikach|he will take} {אֶת|et|(marks a definite object; not translated)} {הַיְּלָדִים|hayeladim|the children}.",
"He'll take the children."
],
[
"{אֵיפֹה|eifo|where} {הָאוֹרְחִים|ha'orchim|the guests} {יֵשְׁבוּ|yeshvu|they will sit}?",
"Where will the guests sit?",
"{הֵם|hem|they (men, or a group)} {יֵשְׁבוּ|yeshvu|they will sit} {בַּסַּלּוֹן|basalon|in the living room}.",
"They'll sit in the living room."
],
[
"{מָה|ma|what} {הַיְּלָדִים|hayeladim|the children} {יֹאכְלוּ|yochlu|they will eat}?",
"What will the children eat?",
"{הֵם|hem|they (men, or a group)} {יֹאכְלוּ|yochlu|they will eat} {פָלָאפֶל|falafel|falafel}.",
"They'll eat falafel."
],
[
"{אֵיפֹה|eifo|where} {תֵּשֵׁב|teshev|you will sit (to a man)} {מָחָר|machar|tomorrow} {בָּעֲבוֹדָה|ba'avoda|at work}? // {אֵיפֹה|eifo|where} {תֵּשְׁבִי|teshvi|you will sit (to a woman)} {מָחָר|machar|tomorrow} {בָּעֲבוֹדָה|ba'avoda|at work}?",
"Where will you sit at work tomorrow?",
"{אֵשֵׁב|eshev|I will sit} {לְיַד|leyad|near, next to} {הַחַלּוֹן|hachalon|the window}.",
"I'll sit next to the window."
],
[
"{מָתַי|matai|when} {תֵּצֵא|tetse|you will go out (to a man)} {מֵהַבַּיִת|mehabayit|from home} {מָחָר|machar|tomorrow}? // {מָתַי|matai|when} {תֵּצְאִי|tets'i|you will go out (to a woman)} {מֵהַבַּיִת|mehabayit|from home} {מָחָר|machar|tomorrow}?",
"When will you leave home tomorrow?",
"{אֵצֵא|etse|I will go out} {בִּשְׁמוֹנֶה|bishmone|at eight}.",
"I'll leave at eight."
],
[
"{מָה|ma|what} {תֹּאכַל|tochal|you will eat (to a man)} {הָעֶרֶב|ha'erev|this evening, tonight}? // {מָה|ma|what} {תֹּאכְלִי|tochli|you will eat (to a woman)} {הָעֶרֶב|ha'erev|this evening, tonight}?",
"What will you eat tonight?",
"{אוֹכַל|ochal|I'll eat} {סָלָט|salat|a salad}.",
"I'll eat a salad."
],
[
"{מָה|ma|what} {תִּתְּנוּ|titnu|you will give (to a group)} {לָהּ|la|to her · יֵשׁ לָהּ = she has} {לְיוֹם|leyom|to day} {הַהוּלֶדֶת|hahuledet|the birth · יוֹם הַהוּלֶדֶת = the birthday}?",
"What will you (all) give her for her birthday?",
"{נִתֵּן|niten|we will give} {לָהּ|la|to her · יֵשׁ לָהּ = she has} {סֵפֶר|sefer|a book}.",
"We'll give her a book."
]
],
"s": [
[
"Where will you sit?",
"{אֵיפֹה|eifo|where} {תֵּשֵׁב|teshev|you will sit (to a man)}?"
],
[
"Will you take me?",
"{תִּקַּח|tikach|you will take (to a man)} {אוֹתִי|oti|me}?"
],
[
"What will you eat?",
"{מָה|ma|what} {תֹּאכַל|tochal|you will eat (to a man)}?"
]
],
"x": [
[
"I'll go out at eight.",
"{אֵצֵא|etse|I will go out} {בִּשְׁמוֹנֶה|bishmone|at eight}."
],
[
"I'll take the children with me.",
"{אֶקַּח|ekach|I will take} {אֶת|et|(marks a definite object; not translated)} {הַיְּלָדִים|hayeladim|the children} {אִתִּי|iti|with me}."
],
[
"We'll put the food on the table.",
"{נָשִׂים|nasim|we will put} {אֶת|et|(marks a definite object; not translated)} {הָאוֹכֶל|ha'ochel|the food} {עַל|al|about; on} {הַשּׁוּלְחָן|hashulchan|the table}."
],
[
"I'll give him a gift.",
"{אֶתֵּן|eten|I will give} {לוֹ|lo|to him · יֵשׁ לוֹ = he has} {מַתָּנָה|matana|a gift, a present}."
],
[
"They'll sit in the living room.",
"{הֵם|hem|they (men, or a group)} {יֵשְׁבוּ|yeshvu|they will sit} {בַּסַּלּוֹן|basalon|in the living room}."
]
]
},
{
"n": 77,
"id": "sp77",
"u": 11,
"t": "The future: the מדבר and הזמין families",
"he": "אחכה, אנסה, אסביר, אבין",
"sub": "a…e and a…i in front. Wait, try, get, explain, decide, understand.",
"tb": [
{
"inf": "{לְחַכּוֹת|lechakot|to wait}",
"root": "future",
"f": [
"{אֲחַכֶּה|achake|I will wait}",
"{תְּחַכֶּה|techake|you will wait (to a man)}",
"{תְּחַכִּי|techaki|you will wait (to a woman)}",
"{יְחַכֶּה|yechake|he will wait}",
"{תְּחַכֶּה|techake|she will wait}",
"{נְחַכֶּה|nechake|we will wait}",
"{תְּחַכּוּ|techaku|you will wait (to a group)}",
"{תְּחַכּוּ|techaku|you will wait (to a group)}",
"{יְחַכּוּ|yechaku|they will wait}",
"{יְחַכּוּ|yechaku|they will wait}"
],
"k": "x"
},
{
"inf": "{לְהַסְבִּיר|lehasbir|to explain}",
"root": "future",
"f": [
"{אַסְבִּיר|asbir|I will explain}",
"{תַּסְבִּיר|tasbir|you will explain (to a man)}",
"{תַּסְבִּירִי|tasbiri|you will explain (to a woman)}",
"{יַסְבִּיר|yasbir|he will explain}",
"{תַּסְבִּיר|tasbir|she will explain}",
"{נַסְבִּיר|nasbir|we will explain}",
"{תַּסְבִּירוּ|tasbiru|you will explain (to a group)}",
"{תַּסְבִּירוּ|tasbiru|you will explain (to a group)}",
"{יַסְבִּירוּ|yasbiru|they will explain}",
"{יַסְבִּירוּ|yasbiru|they will explain}"
],
"k": "x"
}
],
"cj": [
[
"{לְבַקֵּשׁ|levakesh|to ask for} · {אֲנִי|ani|I}",
"{אֲבַקֵּשׁ|avakesh|I will ask for}"
],
[
"{לְבַקֵּשׁ|levakesh|to ask for} · {הוּא|hu|he}",
"{הוּא|hu|he} {יְבַקֵּשׁ|yevakesh|he will ask for}"
],
[
"{לְחַכּוֹת|lechakot|to wait} · {אַתְּ|at|you (to a woman)}",
"{תְּחַכִּי|techaki|you will wait (to a woman)}"
],
[
"{לְחַכּוֹת|lechakot|to wait} · {אֲנַחְנוּ|anachnu|we}",
"{נְחַכֶּה|nechake|we will wait}"
],
[
"{לְנַסּוֹת|lenasot|to try} · {אֲנִי|ani|I}",
"{אֲנַסֶּה|anase|I will try}"
],
[
"{לְקַבֵּל|lekabel|to get, to receive} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {יְקַבְּלוּ|yekablu|they will get, receive}"
],
[
"{לְהַסְבִּיר|lehasbir|to explain} · {אַתָּה|ata|you (to a man)}",
"{תַּסְבִּיר|tasbir|you will explain (to a man)}"
],
[
"{לְהַחְלִיט|lehachlit|to decide} · {אַתֶּם|atem|you (to men, or a group)}",
"{תַּחְלִיטוּ|tachlitu|you will decide (to a group)}"
],
[
"{לְהָבִין|lehavin|to understand} · {אֲנִי|ani|I}",
"{אָבִין|avin|I will understand}"
],
[
"{לְהָבִין|lehavin|to understand} · {הִיא|hi|she}",
"{הִיא|hi|she} {תָּבִין|tavin|she will understand}"
]
],
"w": [
[
"רֵאָיוֹן","re'ayon",
"an interview"
],
[
"מְנַהֵל","menahel",
"a manager"
],
[
"מַשְׂכּוֹרֶת","maskoret",
"a salary"
],
[
"לְאַט","le'at",
"slowly"
]
],
"p": [
"You know <span class=bkin dir=rtl>{אֲדַבֵּר|adaber|I will speak}</span>. The מדבר family has <b>a-</b>, <b>te-</b>, <b>ye-</b>, <b>ne-</b> in front: <span class=bkin dir=rtl>{אֲבַקֵּשׁ|avakesh|I will ask for}</span> = I'll ask for, <span class=bkin dir=rtl>{תְּקַבֵּל|tekabel|you will get, receive (to a man)}</span> = you'll get, <span class=bkin dir=rtl>{יְבַקֵּשׁ|yevakesh|he will ask for}</span> = he'll ask for.",
"Ending in <b>ה</b>: <span class=bkin dir=rtl>{אֲחַכֶּה|achake|I will wait}</span> = I'll wait, <span class=bkin dir=rtl>{אֲנַסֶּה|anase|I will try}</span> = I'll try. A woman: <span class=bkin dir=rtl>{תְּחַכִּי|techaki|you will wait (to a woman)}</span>. More than one: <span class=bkin dir=rtl>{יְחַכּוּ|yechaku|they will wait}</span>.",
"You know <span class=bkin dir=rtl>{אַזְמִין|azmin|I will order}</span>. The הזמין family has <b>a-</b>, <b>ta-</b>, <b>ya-</b>, <b>na-</b> and an <b>i</b>: <span class=bkin dir=rtl>{אַסְבִּיר|asbir|I will explain}</span> = I'll explain, <span class=bkin dir=rtl>{תַּחְלִיט|tachlit|you will decide (to a man)}</span> = you'll decide.",
"Short ones: <span class=bkin dir=rtl>{אָבִין|avin|I will understand}</span> = I'll understand, <span class=bkin dir=rtl>{תָּבִין|tavin|you will understand (to a man)}</span>, <span class=bkin dir=rtl>{יָבִין|yavin|he will understand}</span>.",
"<span class=bkin dir=rtl>{אֲנַסֶּה|anase|I will try}</span> = I'll try: a very polite way to say maybe. <span class=bkin dir=rtl>{אֲנִי|ani|I} {אֲנַסֶּה|anase|I will try} {לָבוֹא|lavo|to come}.</span> = I'll try to come."
],
"d": [
[
"דוד",
"{מוֹר|mor|Mor, your teacher}, {מָחָר|machar|tomorrow} {יֵשׁ|yesh|there is, there are} {לִי|li|to me · יֵשׁ לִי = I have} {רֵאָיוֹן|re'ayon|an interview} {עֲבוֹדָה|avoda|work, a job}.",
"Mor, tomorrow I have a job interview."
],
[
"מור",
"{מָה|ma|what} {תַּגִּיד|tagid|you'll say, you'll tell (to a man) · תַּגִּיד… = tell me…} {לַמְּנַהֵל|lamenahel|to the manager}?",
"What will you tell the manager?"
],
[
"דוד",
"{אַסְבִּיר|asbir|I will explain} {לוֹ|lo|to him · יֵשׁ לוֹ = he has} {מָה|ma|what} {עָשִׂיתִי|asiti|I did} {בָּעֲבוֹדָה|ba'avoda|at work} {שֶׁלִּי|sheli|my, mine}.",
"I'll explain to him what I did at my job."
],
[
"מור",
"{וְאִם|ve'im|and if} {הוּא|hu|he} {יְדַבֵּר|yedaber|he will speak} {מַהֵר|maher|quickly, fast}, {וְלֹא|velo|and no, not} {תָּבִין|tavin|you will understand (to a man)}?",
"And if he speaks fast, and you don't understand?"
],
[
"דוד",
"{אֲבַקֵּשׁ|avakesh|I will ask for} {שֶׁיְּדַבֵּר|sheyedaber|that he will speak} {לְאַט|le'at|slowly}.",
"I'll ask him to speak slowly."
],
[
"מור",
"{וְמָה|vema|and what} {עִם|im|with} {הַמַּשְׂכּוֹרֶת|hamaskoret|the salary}?",
"And what about the salary?"
],
[
"דוד",
"{אֲנַסֶּה|anase|I will try} {לְבַקֵּשׁ|levakesh|to ask for} {יוֹתֵר|yoter|more}. {נִרְאֶה|nir'e|seems · נִרְאֶה לִי שֶׁ… = I think that…} {מָה|ma|what} {הֵם|hem|they (men, or a group)} {יַחְלִיטוּ|yachlitu|they will decide}.",
"I'll try to ask for more. We'll see what they decide."
],
[
"מור",
"{וְמָתַי|vematai|and when} {תְּקַבֵּל|tekabel|you will get, receive (to a man)} {הוֹדָעָה|hoda'a|a message}?",
"And when will you get a message?"
],
[
"דוד",
"{הֵם|hem|they (men, or a group)} {אָמְרוּ|amru|they said} {שֶׁאֲנִי|she'ani|that I} {אֲחַכֶּה|achake|I will wait} {שָׁבוּעַ|shavu'a|a week}.",
"They said I'll wait a week."
]
],
"q": [
[
"{מָה|ma|what} {יֵשׁ|yesh|there is, there are} {לְדָוִד|ledavid|to David} {מָחָר|machar|tomorrow}?",
"What does David have tomorrow?",
"{יֵשׁ|yesh|there is, there are} {לוֹ|lo|to him · יֵשׁ לוֹ = he has} {רֵאָיוֹן|re'ayon|an interview} {עֲבוֹדָה|avoda|work, a job}.",
"He has a job interview."
],
[
"{מָה|ma|what} {הוּא|hu|he} {יַסְבִּיר|yasbir|he will explain} {לַמְּנַהֵל|lamenahel|to the manager}?",
"What will he explain to the manager?",
"{מָה|ma|what} {הוּא|hu|he} {עָשָׂה|asa|he did} {בָּעֲבוֹדָה|ba'avoda|at work} {שֶׁלּוֹ|shelo|his}.",
"What he did at his job."
],
[
"{מָה|ma|what} {הוּא|hu|he} {יְבַקֵּשׁ|yevakesh|he will ask for} {אִם|im|if} {הוּא|hu|he} {לֹא|lo|no, not} {יָבִין|yavin|he will understand}?",
"What will he ask for if he doesn't understand?",
"{שֶׁהַמְּנַהֵל|shehamenahel|that the manager} {יְדַבֵּר|yedaber|he will speak} {לְאַט|le'at|slowly}.",
"That the manager speak slowly."
],
[
"{מָה|ma|what} {הוּא|hu|he} {יְנַסֶּה|yenase|he will try} {לְבַקֵּשׁ|levakesh|to ask for}?",
"What will he try to ask for?",
"{יוֹתֵר|yoter|more} {כֶּסֶף|kesef|money}.",
"More money."
],
[
"{כַּמָּה|kama|how many, how much} {זְמַן|zman|time} {הוּא|hu|he} {יְחַכֶּה|yechake|he will wait}?",
"How long will he wait?",
"{שָׁבוּעַ|shavu'a|a week}.",
"A week."
],
[
"{מָה|ma|what} {תְּבַקֵּשׁ|tevakesh|you will ask for (to a man)} {לְיוֹם|leyom|to day} {הַהוּלֶדֶת|hahuledet|the birth · יוֹם הַהוּלֶדֶת = the birthday}? // {מָה|ma|what} {תְּבַקְּשִׁי|tevakshi|you will ask for (to a woman)} {לְיוֹם|leyom|to day} {הַהוּלֶדֶת|hahuledet|the birth · יוֹם הַהוּלֶדֶת = the birthday}?",
"What will you ask for, for your birthday?",
"{אֲבַקֵּשׁ|avakesh|I will ask for}…",
"I'll ask for…"
],
[
"{מָה|ma|what} {תְּנַסֶּה|tenase|you will try (to a man)} {לַעֲשׂוֹת|la'asot|to do} {הַשָּׁבוּעַ|hashavu'a|the week; this week}? // {מָה|ma|what} {תְּנַסִּי|tenasi|you will try (to a woman)} {לַעֲשׂוֹת|la'asot|to do} {הַשָּׁבוּעַ|hashavu'a|the week; this week}?",
"What will you try to do this week?",
"{אֲנַסֶּה|anase|I will try} {לִקְרוֹא|likro|to read} {סֵפֶר|sefer|a book} {בְּעִבְרִית|be'ivrit|in Hebrew}.",
"I'll try to read a book in Hebrew."
],
[
"{תְּחַכֶּה|techake|you will wait (to a man)} {לִי|li|to me · יֵשׁ לִי = I have} {אַחֲרֵי|acharei|after} {הַשִּׁיעוּר|hashi'ur|the lesson}? // {תְּחַכִּי|techaki|you will wait (to a woman)} {לִי|li|to me · יֵשׁ לִי = I have} {אַחֲרֵי|acharei|after} {הַשִּׁיעוּר|hashi'ur|the lesson}?",
"Will you wait for me after the lesson?",
"{בֶּטַח|betach|sure!}, {אֲחַכֶּה|achake|I will wait} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have}. // {בֶּטַח|betach|sure!}, {אֲחַכֶּה|achake|I will wait} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have}.",
"Sure, I'll wait for you."
],
[
"{מָתַי|matai|when} {תַּחְלִיטוּ|tachlitu|you will decide (to a group)} {לְאָן|le'an|where to} {לִנְסוֹעַ|linso'a|to go, to travel (by bus, car, train)}?",
"When will you (all) decide where to go?",
"{נַחְלִיט|nachlit|we will decide} {מָחָר|machar|tomorrow}.",
"We'll decide tomorrow."
]
],
"s": [
[
"I'll try to come.",
"{אֲנַסֶּה|anase|I will try} {לָבוֹא|lavo|to come}."
],
[
"Will you wait for me?",
"{תְּחַכֶּה|techake|you will wait (to a man)} {לִי|li|to me · יֵשׁ לִי = I have}?"
],
[
"I'll explain later.",
"{אַסְבִּיר|asbir|I will explain} {אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards}."
]
],
"x": [
[
"I'll ask for more money.",
"{אֲבַקֵּשׁ|avakesh|I will ask for} {יוֹתֵר|yoter|more} {כֶּסֶף|kesef|money}."
],
[
"I'll wait a week.",
"{אֲחַכֶּה|achake|I will wait} {שָׁבוּעַ|shavu'a|a week}."
],
[
"She'll explain to you.",
"{הִיא|hi|she} {תַּסְבִּיר|tasbir|she will explain} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have}."
],
[
"We'll decide tomorrow.",
"{נַחְלִיט|nachlit|we will decide} {מָחָר|machar|tomorrow}."
],
[
"You'll understand everything.",
"{תָּבִין|tavin|you will understand (to a man)} {הַכֹּל|hakol|everything}."
]
]
},
{
"n": 78,
"id": "sp78",
"u": 11,
"t": "The future: the הת and נכנס families",
"he": "אתלבש, אכנס, אהנה",
"sub": "et- for one family, a doubled sound for the other. Get dressed, look, use, go in, enjoy.",
"tb": [
{
"inf": "{לְהִתְלַבֵּשׁ|lehitlabesh|to get dressed}",
"root": "future",
"f": [
"{אֶתְלַבֵּשׁ|etlabesh|I will get dressed}",
"{תִּתְלַבֵּשׁ|titlabesh|you will get dressed (to a man)}",
"{תִּתְלַבְּשִׁי|titlabshi|you will get dressed (to a woman)}",
"{יִתְלַבֵּשׁ|yitlabesh|he will get dressed}",
"{תִּתְלַבֵּשׁ|titlabesh|she will get dressed}",
"{נִתְלַבֵּשׁ|nitlabesh|we will get dressed}",
"{תִּתְלַבְּשׁוּ|titlabshu|you will get dressed (to a group)}",
"{תִּתְלַבְּשׁוּ|titlabshu|you will get dressed (to a group)}",
"{יִתְלַבְּשׁוּ|yitlabshu|they will get dressed}",
"{יִתְלַבְּשׁוּ|yitlabshu|they will get dressed}"
],
"k": "x"
},
{
"inf": "{לְהִיכָּנֵס|lehikanes|to enter, to go in}",
"root": "future",
"f": [
"{אֶכָּנֵס|ekanes|I will go in}",
"{תִּכָּנֵס|tikanes|you will go in (to a man)}",
"{תִּכָּנְסִי|tikansi|you will go in (to a woman)}",
"{יִכָּנֵס|yikanes|he will go in}",
"{תִּכָּנֵס|tikanes|she will go in}",
"{נִכָּנֵס|nikanes|we will go in}",
"{תִּכָּנְסוּ|tikansu|you will go in (to a group)}",
"{תִּכָּנְסוּ|tikansu|you will go in (to a group)}",
"{יִכָּנְסוּ|yikansu|they will go in}",
"{יִכָּנְסוּ|yikansu|they will go in}"
],
"k": "x"
}
],
"cj": [
[
"{לְהִתְלַבֵּשׁ|lehitlabesh|to get dressed} · {אֲנִי|ani|I}",
"{אֶתְלַבֵּשׁ|etlabesh|I will get dressed}"
],
[
"{לְהִתְלַבֵּשׁ|lehitlabesh|to get dressed} · {אַתְּ|at|you (to a woman)}",
"{תִּתְלַבְּשִׁי|titlabshi|you will get dressed (to a woman)}"
],
[
"{לְהִסְתַּכֵּל|lehistakel|to look · לְהִסְתַּכֵּל עַל = to look at} · {הוּא|hu|he}",
"{הוּא|hu|he} {יִסְתַּכֵּל|yistakel|he will look}"
],
[
"{לְהִשְׁתַּמֵּשׁ|lehishtamesh|to use · לְהִשְׁתַּמֵּשׁ בְּ = to use (something)} · {אֲנַחְנוּ|anachnu|we}",
"{נִשְׁתַּמֵּשׁ|nishtamesh|we will use}"
],
[
"{לְהִתְחַתֵּן|lehitchaten|to get married} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {יִתְחַתְּנוּ|yitchatnu|they will get married}"
],
[
"{לְהִיכָּנֵס|lehikanes|to enter, to go in} · {אֲנִי|ani|I}",
"{אֶכָּנֵס|ekanes|I will go in}"
],
[
"{לְהִיכָּנֵס|lehikanes|to enter, to go in} · {אַתֶּם|atem|you (to men, or a group)}",
"{תִּכָּנְסוּ|tikansu|you will go in (to a group)}"
],
[
"{לְהִישָּׁאֵר|lehisha'er|to stay} · {הִיא|hi|she}",
"{הִיא|hi|she} {תִּשָּׁאֵר|tisha'er|she will stay}"
],
[
"{לֵהָנוֹת|lehanot|to enjoy} · {אַתָּה|ata|you (to a man)}",
"{תֵּהָנֶה|tehane|you will enjoy (to a man)}"
],
[
"{לְהִיזָּכֵר|lehizacher|to remember (suddenly), to recall} · {אֲנִי|ani|I}",
"{אֶזָּכֵר|ezacher|I will remember}"
]
],
"w": [
[
"לְהִתְחַפֵּשׂ","lehitchapes",
"to dress up (in a costume)"
],
[
"תַּחְפּוֹשֶׂת","tachposet",
"a costume"
],
[
"פּוּרִים","purim",
"Purim"
]
],
"p": [
"You know <span class=bkin dir=rtl>{אֶתְקַשֵּׁר|etkasher|I will call}</span>. The הת family has <b>et-</b>, <b>tit-</b>, <b>yit-</b>, <b>nit-</b> in front: <span class=bkin dir=rtl>{אֶתְלַבֵּשׁ|etlabesh|I will get dressed}</span> = I'll get dressed, <span class=bkin dir=rtl>{תִּתְלַבֵּשׁ|titlabesh|you will get dressed (to a man)}</span>, <span class=bkin dir=rtl>{יִתְלַבֵּשׁ|yitlabesh|he will get dressed}</span>.",
"The ת jumps here too: <span class=bkin dir=rtl>{אֶסְתַּכֵּל|estakel|I will look}</span> = I'll look, <span class=bkin dir=rtl>{אֶשְׁתַּמֵּשׁ|eshtamesh|I will use}</span> = I'll use.",
"You know <span class=bkin dir=rtl>{אֶשָּׁאֵר|esha'er|I will stay}</span> and <span class=bkin dir=rtl>{אֶפָּגֵשׁ|epagesh|I will meet}</span>. The נכנס family has no נ in the future, the next sound is doubled instead: <span class=bkin dir=rtl>{אֶכָּנֵס|ekanes|I will go in}</span> = I'll go in, <span class=bkin dir=rtl>{תִּכָּנֵס|tikanes|you will go in (to a man)}</span>, <span class=bkin dir=rtl>{יִכָּנֵס|yikanes|he will go in}</span>.",
"<span class=bkin dir=rtl>{לְהִתְחַפֵּשׂ|lehitchapes|to dress up (in a costume)}</span> = to dress up in a costume, for Purim: <span class=bkin dir=rtl>{הוּא|hu|he} {יִתְחַפֵּשׂ|yitchapes|he will dress up (in a costume)} {לְמוֹרֶה|lemore|to a teacher (a man)}.</span> = He'll dress up as a teacher.",
"<span class=bkin dir=rtl>{תֵּהָנֶה|tehane|you will enjoy (to a man)}!</span> = Enjoy! (to a man) · <span class=bkin dir=rtl>{תֵּהָנִי|tehani|you will enjoy (to a woman)}!</span> (to a woman) · <span class=bkin dir=rtl>{תֵּהָנוּ|tehanu|you will enjoy (to a group)}!</span> (to a group). Israelis say it all the time."
],
"d": [
[
"מיכל",
"{דָּנָה|dana|Dana}, {לְמָה|lema|as what · לְמָה תִּתְחַפֵּשׂ? = what will you dress up as?} {הַיְּלָדִים|hayeladim|the children} {יִתְחַפְּשׂוּ|yitchapsu|they will dress up (in a costume)} {בְּפּוּרִים|bepurim|on Purim}?",
"Dana, what will the children dress up as on Purim?"
],
[
"דנה",
"{הַבֵּן|haben|the son} {שֶׁלִּי|sheli|my, mine} {יִתְחַפֵּשׂ|yitchapes|he will dress up (in a costume)} {לְמוֹרֶה|lemore|to a teacher (a man)}!",
"My son will dress up as a teacher!"
],
[
"מיכל",
"{וְהַבַּת|vehabat|and the daughter}?",
"And your daughter?"
],
[
"דנה",
"{הִיא|hi|she} {עוֹד|od|still; more · עוֹד לֹא = not yet} {לֹא|lo|no, not} {הֶחְלִיטָה|hechlita|she decided}. {הִיא|hi|she} {תִּסְתַּכֵּל|tistakel|she will look} {בַּחֲנוּת|bachanut|in the shop} {וְאָז|ve'az|and then} {תַּחְלִיט|tachlit|she will decide}.",
"She hasn't decided yet. She'll look in the shop and then she'll decide."
],
[
"מיכל",
"{וְאַתְּ|ve'at|and you (to a woman)}? {תִּתְחַפְּשִׂי|titchapsi|you will dress up (in a costume) (to a woman)}?",
"And you? Will you dress up?"
],
[
"דנה",
"{אֶשְׁתַּמֵּשׁ|eshtamesh|I will use} {בַּתַּחְפּוֹשֶׂת|batachposet|in the costume} {מֵהַשָּׁנָה|mehashana|from the year} {שֶׁעָבְרָה|she'avra|last (that passed, feminine) · בַּשָּׁנָה שֶׁעָבְרָה = last year}.",
"I'll use the costume from last year."
],
[
"מיכל",
"{וְמָתַי|vematai|and when} {תָּבוֹאוּ|tavo'u|you will come (to a group)} {לַמְּסִיבָּה|lamesiba|to the party}?",
"And when will you (all) come to the party?"
],
[
"דנה",
"{נִכָּנֵס|nikanes|we will go in} {בְּשֶׁבַע|besheva|at seven}, {וְנִשָּׁאֵר|venisha'er|and we will stay} {עַד|ad|until · עַד מָתַי? = until when?} {תֵּשַׁע|tesha|nine}.",
"We'll come in at seven, and we'll stay until nine."
],
[
"מיכל",
"{מְצוּיָּן|metsuyan|excellent, great}. {תֵּהָנוּ|tehanu|you will enjoy (to a group)}!",
"Excellent. Enjoy!"
]
],
"q": [
[
"{לְמָה|lema|as what · לְמָה תִּתְחַפֵּשׂ? = what will you dress up as?} {הַבֵּן|haben|the son} {שֶׁל|shel|of, belonging to} {דָּנָה|dana|Dana} {יִתְחַפֵּשׂ|yitchapes|he will dress up (in a costume)}?",
"What will Dana's son dress up as?",
"{הוּא|hu|he} {יִתְחַפֵּשׂ|yitchapes|he will dress up (in a costume)} {לְמוֹרֶה|lemore|to a teacher (a man)}.",
"He'll dress up as a teacher."
],
[
"{הַבַּת|habat|the daughter} {כְּבָר|kvar|already} {הֶחְלִיטָה|hechlita|she decided}?",
"Has the daughter decided already?",
"{לֹא|lo|no, not}, {הִיא|hi|she} {עוֹד|od|still; more · עוֹד לֹא = not yet} {לֹא|lo|no, not} {הֶחְלִיטָה|hechlita|she decided}.",
"No, she hasn't decided yet."
],
[
"{אֵיפֹה|eifo|where} {הִיא|hi|she} {תִּסְתַּכֵּל|tistakel|she will look}?",
"Where will she look?",
"{הִיא|hi|she} {תִּסְתַּכֵּל|tistakel|she will look} {בַּחֲנוּת|bachanut|in the shop}.",
"She'll look in the shop."
],
[
"{בְּמָה|bema|with what, what · בְּמָה הִשְׁתַּמַּשְׁתָּ? = what did you use?} {דָּנָה|dana|Dana} {תִּשְׁתַּמֵּשׁ|tishtamesh|she will use}?",
"What will Dana use?",
"{בַּתַּחְפּוֹשֶׂת|batachposet|in the costume} {מֵהַשָּׁנָה|mehashana|from the year} {שֶׁעָבְרָה|she'avra|last (that passed, feminine) · בַּשָּׁנָה שֶׁעָבְרָה = last year}.",
"The costume from last year."
],
[
"{מָתַי|matai|when} {הֵם|hem|they (men, or a group)} {יִכָּנְסוּ|yikansu|they will go in} {לַמְּסִיבָּה|lamesiba|to the party}?",
"When will they come in to the party?",
"{בְּשֶׁבַע|besheva|at seven}.",
"At seven."
],
[
"{מָתַי|matai|when} {תִּתְלַבֵּשׁ|titlabesh|you will get dressed (to a man)} {מָחָר|machar|tomorrow}? // {מָתַי|matai|when} {תִּתְלַבְּשִׁי|titlabshi|you will get dressed (to a woman)} {מָחָר|machar|tomorrow}?",
"When will you get dressed tomorrow?",
"{אֶתְלַבֵּשׁ|etlabesh|I will get dressed} {אַחֲרֵי|acharei|after} {הַקָּפֶה|hakafe|the coffee}.",
"I'll get dressed after the coffee."
],
[
"{בְּמָה|bema|with what, what · בְּמָה הִשְׁתַּמַּשְׁתָּ? = what did you use?} {תִּשְׁתַּמֵּשׁ|tishtamesh|you will use (to a man)} {בַּשִּׁיעוּר|bashi'ur|in the lesson} {הַבָּא|haba|next (masculine) · בַּשָּׁבוּעַ הַבָּא = next week}? // {בְּמָה|bema|with what, what · בְּמָה הִשְׁתַּמַּשְׁתָּ? = what did you use?} {תִּשְׁתַּמְּשִׁי|tishtamshi|you will use (to a woman)} {בַּשִּׁיעוּר|bashi'ur|in the lesson} {הַבָּא|haba|next (masculine) · בַּשָּׁבוּעַ הַבָּא = next week}?",
"What will you use in the next lesson?",
"{אֶשְׁתַּמֵּשׁ|eshtamesh|I will use} {בַּסֵּפֶר|basefer|in the book}.",
"I'll use the book."
],
[
"{עַד|ad|until · עַד מָתַי? = until when?} {מָתַי|matai|when} {תִּשָּׁאֲרוּ|tisha'aru|you will stay (to a group)} {בַּמְּסִיבָּה|bamesiba|at the party}?",
"Until when will you (all) stay at the party?",
"{נִשָּׁאֵר|nisha'er|we will stay} {עַד|ad|until · עַד מָתַי? = until when?} {תֵּשַׁע|tesha|nine}.",
"We'll stay until nine."
],
[
"{תֵּהָנֶה|tehane|you will enjoy (to a man)} → {אִשָּׁה|isha|a woman}?",
"Enjoy! How do you say it to a woman?",
"{תֵּהָנִי|tehani|you will enjoy (to a woman)}!",
"Enjoy!"
]
],
"s": [
[
"Enjoy!",
"{תֵּהָנֶה|tehane|you will enjoy (to a man)}!"
],
[
"Will you dress up?",
"{תִּתְחַפֵּשׂ|titchapes|you will dress up (in a costume) (to a man)}?"
],
[
"When will you come in?",
"{מָתַי|matai|when} {תִּכָּנֵס|tikanes|you will go in (to a man)}?"
]
],
"x": [
[
"I'll get dressed and go out.",
"{אֶתְלַבֵּשׁ|etlabesh|I will get dressed} {וְאֵצֵא|ve'etse|and I will go out}."
],
[
"I'll look in the shop.",
"{אֶסְתַּכֵּל|estakel|I will look} {בַּחֲנוּת|bachanut|in the shop}."
],
[
"We'll come in at seven.",
"{נִכָּנֵס|nikanes|we will go in} {בְּשֶׁבַע|besheva|at seven}."
],
[
"He'll use my phone.",
"{הוּא|hu|he} {יִשְׁתַּמֵּשׁ|yishtamesh|he will use} {בַּטֶּלֶפוֹן|batelefon|on the phone; the phone (after לְהִשְׁתַּמֵּשׁ בְּ)} {שֶׁלִּי|sheli|my, mine}."
],
[
"They'll get married in the summer.",
"{הֵם|hem|they (men, or a group)} {יִתְחַתְּנוּ|yitchatnu|they will get married} {בַּקַּיִץ|bakayits|in the summer}."
]
]
},
{
"n": 79,
"id": "sp79",
"u": 11,
"t": "Could you…? I want you to…",
"he": "תוכל? אני רוצה שתבוא",
"sub": "Ask for help, say what you want someone to do, and say don't.",
"tb": [
{
"inf": "{יָכוֹל|yachol|can, is able (a man)}",
"root": "future",
"f": [
"{אוּכַל|uchal|I will be able to}",
"{תּוּכַל|tuchal|you will be able to (to a man)}",
"{תּוּכְלִי|tuchli|you will be able to (to a woman)}",
"{יוּכַל|yuchal|he will be able to}",
"{תּוּכַל|tuchal|she will be able to}",
"{נוּכַל|nuchal|we will be able to}",
"{תּוּכְלוּ|tuchlu|you will be able to (to a group)}",
"{תּוּכְלוּ|tuchlu|you will be able to (to a group)}",
"{יוּכְלוּ|yuchlu|they will be able to}",
"{יוּכְלוּ|yuchlu|they will be able to}"
],
"k": "x"
}
],
"cj": [
[
"{יָכוֹל|yachol|can, is able (a man)} · {אֲנִי|ani|I}",
"{אוּכַל|uchal|I will be able to}"
],
[
"{יָכוֹל|yachol|can, is able (a man)} · {אַתָּה|ata|you (to a man)}",
"{תּוּכַל|tuchal|you will be able to (to a man)}"
],
[
"{יָכוֹל|yachol|can, is able (a man)} · {אַתְּ|at|you (to a woman)}",
"{תּוּכְלִי|tuchli|you will be able to (to a woman)}"
],
[
"{יָכוֹל|yachol|can, is able (a man)} · {אֲנַחְנוּ|anachnu|we}",
"{נוּכַל|nuchal|we will be able to}"
],
[
"{לָבוֹא|lavo|to come} · {אֲנִי|ani|I} {רוֹצֶה|rotse|want, wants (a man)} {שֶׁאַתָּה|she'ata|that you (to a man)}…",
"{אֲנִי|ani|I} {רוֹצֶה|rotse|want, wants (a man)} {שֶׁתָּבוֹא|shetavo|that you will come (to a man)}"
],
[
"{לְחַכּוֹת|lechakot|to wait} · {אַל|al|don't (+ future)}, {אַתָּה|ata|you (to a man)}",
"{אַל|al|don't (+ future)} {תְּחַכֶּה|techake|you will wait (to a man)}"
],
[
"{לִשְׁכּוֹחַ|lishko'ach|to forget} · {אַל|al|don't (+ future)}, {אַתְּ|at|you (to a woman)}",
"{אַל|al|don't (+ future)} {תִּשְׁכְּחִי|tishkechi|you will forget (to a woman)}"
],
[
"{לִשְׁאוֹל|lish'ol|to ask (a question)} · {כְּדַאי|kedai|it's worth it; you should} {שֶׁאַתָּה|she'ata|that you (to a man)}…",
"{כְּדַאי|kedai|it's worth it; you should} {שֶׁתִּשְׁאַל|shetish'al|that you will ask (to a man)}"
]
],
"w": [
[
"שָׁכֵן","shachen",
"a neighbor"
],
[
"חֲבִילָה","chavila",
"a package"
]
],
"p": [
"<span class=bkin dir=rtl>{תּוּכַל|tuchal|you will be able to (to a man)}…?</span> = Could you…? (to a man) · <span class=bkin dir=rtl>{תּוּכְלִי|tuchli|you will be able to (to a woman)}…?</span> (to a woman). <span class=bkin dir=rtl>{תּוּכַל|tuchal|you will be able to (to a man)} {לַעֲזוֹר|la'azor|to help} {לִי|li|to me · יֵשׁ לִי = I have}?</span> = Could you help me?",
"I want you to… = <span class=bkin dir=rtl>{אֲנִי|ani|I} {רוֹצֶה|rotse|want, wants (a man)} {שֶׁ|she|that}</span> + the future: <span class=bkin dir=rtl>{אֲנִי|ani|I} {רוֹצָה|rotsa|want, wants (a woman)} {שֶׁתָּבוֹא|shetavo|that you will come (to a man)}.</span> = I want you to come. Not with לָבוֹא: that is only for yourself, <span class=bkin dir=rtl>{אֲנִי|ani|I} {רוֹצֶה|rotse|want, wants (a man)} {לָבוֹא|lavo|to come}</span>.",
"<span class=bkin dir=rtl>{כְּדַאי|kedai|it's worth it; you should} {שֶׁ|she|that}</span> + the future = you'd better, it's a good idea: <span class=bkin dir=rtl>{כְּדַאי|kedai|it's worth it; you should} {שֶׁתִּשְׁאַל|shetish'al|that you will ask (to a man)} {אֶת|et|(marks a definite object; not translated)} {הַמּוֹרֶה|hamore|the teacher (a man)}.</span>",
"Don't = <span class=bkin dir=rtl>{אַל|al|don't (+ future)}</span> + the future: <span class=bkin dir=rtl>{אַל|al|don't (+ future)} {תְּחַכֶּה|techake|you will wait (to a man)}!</span> = Don't wait! <span class=bkin dir=rtl>{אַל|al|don't (+ future)} {תִּשְׁכְּחִי|tishkechi|you will forget (to a woman)}!</span> = Don't forget!",
"The future is also a soft way to ask: <span class=bkin dir=rtl>{תִּסְגּוֹר|tisgor|you will close (to a man)} {אֶת|et|(marks a definite object; not translated)} {הַדֶּלֶת|hadelet|the door}, {בְּבַקָּשָׁה|bevakasha|please · also: here you go, you're welcome}.</span> = Close the door, please. And: <span class=bkin dir=rtl>{תַּעֲשֶׂה|ta'ase|you will do (to a man)} {לִי|li|to me · יֵשׁ לִי = I have} {טוֹבָה|tova|a favor · תַּעֲשֶׂה לִי טוֹבָה? = will you do me a favor?}?</span> = Will you do me a favor?"
],
"d": [
[
"דנה",
"{דָּוִד|david|David}, {תּוּכַל|tuchal|you will be able to (to a man)} {לַעֲשׂוֹת|la'asot|to do} {לִי|li|to me · יֵשׁ לִי = I have} {טוֹבָה|tova|a favor · תַּעֲשֶׂה לִי טוֹבָה? = will you do me a favor?}?",
"David, could you do me a favor?"
],
[
"דוד",
"{בֶּטַח|betach|sure!}. {מָה|ma|what} {צָרִיךְ|tsarich|need, must (a man)}?",
"Sure. What do you need?"
],
[
"דנה",
"{מָחָר|machar|tomorrow} {תָּבוֹא|tavo|she will come} {חֲבִילָה|chavila|a package}, {וַאֲנִי|va'ani|and I} {לֹא|lo|no, not} {אֶהְיֶה|ehye|I will be} {בַּבַּיִת|babayit|at home}.",
"Tomorrow a package will come, and I won't be at home."
],
[
"דנה",
"{אֲנִי|ani|I} {רוֹצָה|rotsa|want, wants (a woman)} {שֶׁתִּקַּח|shetikach|that you will take (to a man)} {אוֹתָהּ|ota|her, it}.",
"I want you to take it."
],
[
"דוד",
"{אֵין|ein|there isn't, there aren't} {בְּעָיָה|be'aya|a problem}. {אֵיפֹה|eifo|where} {לָשִׂים|lasim|to put} {אוֹתָהּ|ota|her, it}?",
"No problem. Where should I put it?"
],
[
"דנה",
"{תָּשִׂים|tasim|you will put (to a man)} {אוֹתָהּ|ota|her, it} {אֶצְלְךָ|etslecha|at your place (to a man)}, {וַאֲנִי|va'ani|and I} {אָבוֹא|avo|I will come} {בָּעֶרֶב|ba'erev|in the evening}.",
"Put it at your place, and I'll come in the evening."
],
[
"דוד",
"{וְאִם|ve'im|and if} {מִישֶׁהוּ|mishehu|someone; anyone} {יִתְקַשֵּׁר|yitkasher|he will call}?",
"And if someone calls?"
],
[
"דנה",
"{כְּדַאי|kedai|it's worth it; you should} {שֶׁתַּעֲנֶה|sheta'ane|that you will answer (to a man)} {וְתַגִּיד|vetagid|and you'll say, you'll tell (to a man)} {שֶׁאַתָּה|she'ata|that you (to a man)} {הַשָּׁכֵן|hashachen|the neighbor}.",
"You'd better answer and say that you're the neighbor."
],
[
"דוד",
"{בְּסֵדֶר|beseder|fine, OK}. {וְאַל|ve'al|and don't (+ future)} {תִּדְאֲגִי|tid'agi|worry (to a woman) · אַל תִּדְאֲגִי = don't worry}, {אֲנִי|ani|I} {בַּבַּיִת|babayit|at home} {כָּל|kol|every · כָּל יוֹם = every day} {הַיּוֹם|hayom|today}.",
"OK. And don't worry, I'm at home all day."
],
[
"דנה",
"{תּוֹדָה|toda|thank you, thanks} {רַבָּה|raba|much · תּוֹדָה רַבָּה = thank you very much}! {אַתָּה|ata|you (to a man)} {שָׁכֵן|shachen|a neighbor} {מְצוּיָּן|metsuyan|excellent, great}.",
"Thank you so much! You're an excellent neighbor."
]
],
"q": [
[
"{מָה|ma|what} {דָּנָה|dana|Dana} {בִּקְּשָׁה|biksha|she asked for} {מִדָּוִד|midavid|from David}?",
"What did Dana ask David?",
"{שֶׁיַּעֲשֶׂה|sheya'ase|that he will do} {לָהּ|la|to her · יֵשׁ לָהּ = she has} {טוֹבָה|tova|a favor · תַּעֲשֶׂה לִי טוֹבָה? = will you do me a favor?}.",
"To do her a favor."
],
[
"{מָה|ma|what} {תָּבוֹא|tavo|she will come} {מָחָר|machar|tomorrow}?",
"What will come tomorrow?",
"{חֲבִילָה|chavila|a package}.",
"A package."
],
[
"{מָה|ma|what} {דָּנָה|dana|Dana} {רוֹצָה|rotsa|want, wants (a woman)} {שֶׁדָּוִד|shedavid|that David} {יַעֲשֶׂה|ya'ase|he will do}?",
"What does Dana want David to do?",
"{הִיא|hi|she} {רוֹצָה|rotsa|want, wants (a woman)} {שֶׁהוּא|shehu|that he} {יִקַּח|yikach|he will take} {אֶת|et|(marks a definite object; not translated)} {הַחֲבִילָה|hachavila|the package}.",
"She wants him to take the package."
],
[
"{אֵיפֹה|eifo|where} {הוּא|hu|he} {יָשִׂים|yasim|he will put} {אוֹתָהּ|ota|her, it}?",
"Where will he put it?",
"{אֶצְלוֹ|etslo|at his place}.",
"At his place."
],
[
"{מָתַי|matai|when} {דָּנָה|dana|Dana} {תָּבוֹא|tavo|she will come}?",
"When will Dana come?",
"{בָּעֶרֶב|ba'erev|in the evening}.",
"In the evening."
],
[
"{מָה|ma|what} {תַּגִּיד|tagid|you'll say, you'll tell (to a man) · תַּגִּיד… = tell me…} {לְחָבֵר|lechaver|to a friend (a man)} {שֶׁאַתָּה|she'ata|that you (to a man)} {רוֹצֶה|rotse|want, wants (a man)} {שֶׁיָּבוֹא|sheyavo|that he will come}? // {מָה|ma|what} {תַּגִּידִי|tagidi|you'll say, you'll tell (to a woman) · תַּגִּידִי… = tell me…} {לְחָבֵר|lechaver|to a friend (a man)} {שֶׁאַתְּ|she'at|that you (to a woman)} {רוֹצָה|rotsa|want, wants (a woman)} {שֶׁיָּבוֹא|sheyavo|that he will come}?",
"What will you say to a friend you want to come?",
"{אֲנִי|ani|I} {רוֹצֶה|rotse|want, wants (a man)} {שֶׁתָּבוֹא|shetavo|that you will come (to a man)}! // {אֲנִי|ani|I} {רוֹצָה|rotsa|want, wants (a woman)} {שֶׁתָּבוֹא|shetavo|that you will come (to a man)}!",
"I want you to come!"
],
[
"{מָה|ma|what} {כְּדַאי|kedai|it's worth it; you should} {שֶׁאֲנִי|she'ani|that I} {אֶעֱשֶׂה|e'ese|I will do} {בְּיִשְׂרָאֵל|beyisra'el|in Israel}?",
"What should I do in Israel?",
"{כְּדַאי|kedai|it's worth it; you should} {שֶׁתִּסַּע|shetisa|that you will go, travel (to a man)} {לִירוּשָׁלַיִם|lirushalayim|to Jerusalem}.",
"You should go to Jerusalem."
],
[
"{תּוּכַל|tuchal|you will be able to (to a man)} {לַעֲזוֹר|la'azor|to help} {לִי|li|to me · יֵשׁ לִי = I have} {מָחָר|machar|tomorrow}? // {תּוּכְלִי|tuchli|you will be able to (to a woman)} {לַעֲזוֹר|la'azor|to help} {לִי|li|to me · יֵשׁ לִי = I have} {מָחָר|machar|tomorrow}?",
"Could you help me tomorrow?",
"{בֶּטַח|betach|sure!}, {אֶעֱזוֹר|e'ezor|I will help} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have}. // {אֲנִי|ani|I} {לֹא|lo|no, not} {יָכוֹל|yachol|can, is able (a man)}, {סְלִיחָה|slicha|excuse me; sorry}.",
"Sure, I'll help you. / I can't, sorry."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {אוֹמֵר|omer|say, says (a man)} {לְמִישֶׁהוּ|lemishehu|to someone; anyone} {שֶׁדּוֹאֵג|shedo'eg|that worries, is worried (a man)}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {אוֹמֶרֶת|omeret|say, says (a woman)} {לְמִישֶׁהוּ|lemishehu|to someone; anyone} {שֶׁדּוֹאֵג|shedo'eg|that worries, is worried (a man)}?",
"What do you say to someone who's worried?",
"{אַל|al|don't (+ future)} {תִּדְאַג|tid'ag|worry (to a man) · אַל תִּדְאַג = don't worry}!",
"Don't worry!"
]
],
"s": [
[
"Could you help me?",
"{תּוּכַל|tuchal|you will be able to (to a man)} {לַעֲזוֹר|la'azor|to help} {לִי|li|to me · יֵשׁ לִי = I have}?"
],
[
"I want you to come.",
"{אֲנִי|ani|I} {רוֹצֶה|rotse|want, wants (a man)} {שֶׁתָּבוֹא|shetavo|that you will come (to a man)}."
],
[
"Don't wait!",
"{אַל|al|don't (+ future)} {תְּחַכֶּה|techake|you will wait (to a man)}!"
]
],
"x": [
[
"Will you do me a favor?",
"{תַּעֲשֶׂה|ta'ase|you will do (to a man)} {לִי|li|to me · יֵשׁ לִי = I have} {טוֹבָה|tova|a favor · תַּעֲשֶׂה לִי טוֹבָה? = will you do me a favor?}?"
],
[
"I want you to take it.",
"{אֲנִי|ani|I} {רוֹצָה|rotsa|want, wants (a woman)} {שֶׁתִּקַּח|shetikach|that you will take (to a man)} {אֶת|et|(marks a definite object; not translated)} {זֶה|ze|this, it}."
],
[
"You'd better ask the teacher.",
"{כְּדַאי|kedai|it's worth it; you should} {שֶׁתִּשְׁאַל|shetish'al|that you will ask (to a man)} {אֶת|et|(marks a definite object; not translated)} {הַמּוֹרֶה|hamore|the teacher (a man)}."
],
[
"Don't forget!",
"{אַל|al|don't (+ future)} {תִּשְׁכְּחִי|tishkechi|you will forget (to a woman)}!"
],
[
"We won't be able to come.",
"{לֹא|lo|no, not} {נוּכַל|nuchal|we will be able to} {לָבוֹא|lavo|to come}."
]
]
},
{
"n": 80,
"id": "sp80",
"u": 11,
"t": "Unit 11 all together",
"he": "הכל ביחד",
"sub": "No new words. A whole plan for next month, in the future.",
"tb": [],
"cj": [],
"w": [],
"p": [
"The future, family by family: <span class=bkin dir=rtl>{אֶכְתּוֹב|echtov|I will write}</span> · <span class=bkin dir=rtl>{אֶשְׁמַע|eshma|I will hear}</span> · <span class=bkin dir=rtl>{אֶקְנֶה|ekne|I will buy}</span> · <span class=bkin dir=rtl>{אָקוּם|akum|I will get up}</span> · <span class=bkin dir=rtl>{אֵצֵא|etse|I will go out}</span> · <span class=bkin dir=rtl>{אֲדַבֵּר|adaber|I will speak}</span> · <span class=bkin dir=rtl>{אַזְמִין|azmin|I will order}</span> · <span class=bkin dir=rtl>{אֶתְלַבֵּשׁ|etlabesh|I will get dressed}</span> · <span class=bkin dir=rtl>{אֶכָּנֵס|ekanes|I will go in}</span>.",
"The front letters never change: <b>e/a-</b> I · <b>t-</b> you, she · <b>y-</b> he · <b>n-</b> we, and <b>-i</b>, <b>-u</b> at the end."
],
"d": [
[
"מיכל",
"{דָּוִד|david|David}, {מָה|ma|what} {תַּעֲשׂוּ|ta'asu|you will do (to a group)} {בַּחוֹדֶשׁ|bachodesh|in the month} {הַבָּא|haba|next (masculine) · בַּשָּׁבוּעַ הַבָּא = next week}?",
"David, what will you (all) do next month?"
],
[
"דוד",
"{נִסַּע|nisa|we will go, travel} {לְאֵילַת|le'eilat|to Eilat} {לְשָׁבוּעַ|leshavu'a|for a week}!",
"We'll go to Eilat for a week!"
],
[
"מיכל",
"{אֵיזֶה|eize|which (masculine); what a…} {כֵּיף|kef|fun}! {אֵיפֹה|eifo|where} {תִּהְיוּ|tihyu|you will be (to a group)}?",
"How fun! Where will you be?"
],
[
"דוד",
"{נַזְמִין|nazmin|we will order} {מָלוֹן|malon|a hotel} {לְיַד|leyad|near, next to} {הַיָּם|hayam|the sea}. {אֲנִי|ani|I} {עוֹד|od|still; more · עוֹד לֹא = not yet} {לֹא|lo|no, not} {יוֹדֵעַ|yode'a|know, knows (a man)} {אֵיזֶה|eize|which (masculine); what a…}.",
"We'll book a hotel by the sea. I don't know which one yet."
],
[
"מיכל",
"{וְמָה|vema|and what} {תַּעֲשׂוּ|ta'asu|you will do (to a group)} {שָׁם|sham|there}?",
"And what will you do there?"
],
[
"דוד",
"{הַיְּלָדִים|hayeladim|the children} {יִהְיוּ|yihyu|they will be} {בַּיָּם|bayam|in the sea} {כָּל|kol|every · כָּל יוֹם = every day} {הַיּוֹם|hayom|today}, {וַאֲנִי|va'ani|and I} {אֵשֵׁב|eshev|I will sit} {וְאֶקְרָא|ve'ekra|and I'll read}.",
"The children will be in the sea all day, and I'll sit and read."
],
[
"מיכל",
"{וְדָנָה|vedana|and Dana}?",
"And Dana?"
],
[
"דוד",
"{הִיא|hi|she} {תְּטַיֵּל|tetayel|you will travel (to a man)}. {וְבָּעֶרֶב|veba'erev|and in the evening} {נֵצֵא|netse|we will go out} {לְמִסְעָדָה|lemis'ada|to a restaurant}.",
"She'll walk around. And in the evening we'll go out to a restaurant."
],
[
"מיכל",
"{תֵּהָנוּ|tehanu|you will enjoy (to a group)}! {וְאַל|ve'al|and don't (+ future)} {תִּשְׁכְּחוּ|tishkechu|you will forget (to a group)} {לְהִתְקַשֵּׁר|lehitkasher|to call (on the phone)}.",
"Enjoy! And don't forget to call."
],
[
"דוד",
"{נִתְקַשֵּׁר|nitkasher|we will call} {כָּל|kol|every · כָּל יוֹם = every day} {יוֹם|yom|day}!",
"We'll call every day!"
]
],
"q": [
[
"{לְאָן|le'an|where to} {הֵם|hem|they (men, or a group)} {יִסְעוּ|yis'u|they will go, travel}?",
"Where will they go?",
"{הֵם|hem|they (men, or a group)} {יִסְעוּ|yis'u|they will go, travel} {לְאֵילַת|le'eilat|to Eilat}.",
"They'll go to Eilat."
],
[
"{מָה|ma|what} {הֵם|hem|they (men, or a group)} {יַזְמִינוּ|yazminu|they will order}?",
"What will they book?",
"{מָלוֹן|malon|a hotel} {לְיַד|leyad|near, next to} {הַיָּם|hayam|the sea}.",
"A hotel by the sea."
],
[
"{אֵיפֹה|eifo|where} {הַיְּלָדִים|hayeladim|the children} {יִהְיוּ|yihyu|they will be} {כָּל|kol|every · כָּל יוֹם = every day} {הַיּוֹם|hayom|today}?",
"Where will the children be all day?",
"{בַּיָּם|bayam|in the sea}.",
"In the sea."
],
[
"{מָה|ma|what} {דָּוִד|david|David} {יַעֲשֶׂה|ya'ase|he will do}?",
"What will David do?",
"{הוּא|hu|he} {יֵשֵׁב|yeshev|he will sit} {וְיִקְרָא|veyikra|and he'll read}.",
"He'll sit and read."
],
[
"{מָה|ma|what} {הֵם|hem|they (men, or a group)} {יַעֲשׂוּ|ya'asu|they will do} {בָּעֶרֶב|ba'erev|in the evening}?",
"What will they do in the evening?",
"{הֵם|hem|they (men, or a group)} {יֵצְאוּ|yets'u|they will go out} {לְמִסְעָדָה|lemis'ada|to a restaurant}.",
"They'll go out to a restaurant."
],
[
"{מָה|ma|what} {תַּעֲשֶׂה|ta'ase|you will do (to a man)} {בַּחוֹדֶשׁ|bachodesh|in the month} {הַבָּא|haba|next (masculine) · בַּשָּׁבוּעַ הַבָּא = next week}? // {מָה|ma|what} {תַּעֲשִׂי|ta'asi|you will do (to a woman)} {בַּחוֹדֶשׁ|bachodesh|in the month} {הַבָּא|haba|next (masculine) · בַּשָּׁבוּעַ הַבָּא = next week}?",
"What will you do next month?",
"{בַּחוֹדֶשׁ|bachodesh|in the month} {הַבָּא|haba|next (masculine) · בַּשָּׁבוּעַ הַבָּא = next week} {אֶסַּע|esa|I will go, travel} {לְ|le|to}…",
"Next month I'll go to…"
],
[
"{לְאָן|le'an|where to} {תִּסַּע|tisa|you will go, travel (to a man)} {בַּחוּפְשָׁה|bachufsha|on vacation} {הַבָּאָה|haba'a|next (feminine) · בְּשַׁבָּת הַבָּאָה = next Saturday}? // {לְאָן|le'an|where to} {תִּסְעִי|tis'i|you will go, travel (to a woman)} {בַּחוּפְשָׁה|bachufsha|on vacation} {הַבָּאָה|haba'a|next (feminine) · בְּשַׁבָּת הַבָּאָה = next Saturday}?",
"Where will you go on your next vacation?",
"{אֶסַּע|esa|I will go, travel} {לְ|le|to}…",
"I'll go to…"
],
[
"{מָה|ma|what} {תֹּאכַל|tochal|you will eat (to a man)} {הַיּוֹם|hayom|today} {בָּעֶרֶב|ba'erev|in the evening}? // {מָה|ma|what} {תֹּאכְלִי|tochli|you will eat (to a woman)} {הַיּוֹם|hayom|today} {בָּעֶרֶב|ba'erev|in the evening}?",
"What will you eat this evening?",
"{אוֹכַל|ochal|I'll eat}…",
"I'll eat…"
],
[
"{מָתַי|matai|when} {תִּתְקַשְּׁרוּ|titkashru|you will call (to a group)} {לַהוֹרִים|lahorim|to the parents}?",
"When will you (all) call your parents?",
"{נִתְקַשֵּׁר|nitkasher|we will call} {מָחָר|machar|tomorrow}.",
"We'll call tomorrow."
]
],
"s": [
[
"What will you do next month?",
"{מָה|ma|what} {תַּעֲשֶׂה|ta'ase|you will do (to a man)} {בַּחוֹדֶשׁ|bachodesh|in the month} {הַבָּא|haba|next (masculine) · בַּשָּׁבוּעַ הַבָּא = next week}?"
],
[
"Where will you be?",
"{אֵיפֹה|eifo|where} {תִּהְיוּ|tihyu|you will be (to a group)}?"
],
[
"Enjoy!",
"{תֵּהָנוּ|tehanu|you will enjoy (to a group)}!"
]
],
"x": [
[
"We'll go to Eilat for a week.",
"{נִסַּע|nisa|we will go, travel} {לְאֵילַת|le'eilat|to Eilat} {לְשָׁבוּעַ|leshavu'a|for a week}."
],
[
"We'll book a hotel.",
"{נַזְמִין|nazmin|we will order} {מָלוֹן|malon|a hotel}."
],
[
"I'll sit and read.",
"{אֵשֵׁב|eshev|I will sit} {וְאֶקְרָא|ve'ekra|and I'll read}."
],
[
"We'll go out in the evening.",
"{נֵצֵא|netse|we will go out} {בָּעֶרֶב|ba'erev|in the evening}."
],
[
"Don't forget to call!",
"{אַל|al|don't (+ future)} {תִּשְׁכַּח|tishkach|you will forget (to a man)} {לְהִתְקַשֵּׁר|lehitkasher|to call (on the phone)}!"
]
]
},
{
"n": 81,
"id": "sp81",
"u": 12,
"t": "When I was a child",
"he": "כשהייתי ילד, הייתי…",
"sub": "Say what you used to do: הָיִיתִי + the present.",
"tb": [],
"cj": [
[
"{לָלֶכֶת|lalechet|to go, to walk} · {אֲנִי|ani|I}, used to",
"{הָיִיתִי|hayiti|I was} {הוֹלֵךְ|holech|go, goes (a man)}"
],
[
"{לְשַׂחֵק|lesachek|to play} · {הוּא|hu|he}, used to",
"{הוּא|hu|he} {הָיָה|haya|was, it was} {מְשַׂחֵק|mesachek|play, plays (a man)}"
],
[
"{לַעֲשׂוֹת|la'asot|to do} · {הִיא|hi|she}, used to",
"{הִיא|hi|she} {הָיְתָה|hayta|she was} {עוֹשָׂה|osa|do, does (a woman)}"
],
[
"{לָגוּר|lagur|to live} · {אֲנַחְנוּ|anachnu|we}, used to",
"{הָיִינוּ|hayinu|we were} {גָּרִים|garim|live (men, or a group)}"
],
[
"{לִנְסוֹעַ|linso'a|to go, to travel (by bus, car, train)} · {הֵם|hem|they (men, or a group)}, used to",
"{הֵם|hem|they (men, or a group)} {הָיוּ|hayu|they were} {נוֹסְעִים|nos'im|go, travel (men, or a group)}"
],
[
"{לָקוּם|lakum|to get up} · {אֲנִי|ani|I}, used to",
"{הָיִיתִי|hayiti|I was} {קָם|kam|get up, gets up (a man)}"
]
],
"w": [
[
"יֶלֶד","yeled",
"a child, a boy"
],
[
"יַלְדָּה","yalda",
"a girl, a child"
],
[
"סַבְתָּא","savta",
"grandma"
],
[
"סָבָא","saba",
"grandpa"
],
[
"לְשַׂחֵק","lesachek",
"to play"
]
],
"p": [
"<span class=bkin dir=rtl>{כְּשֶׁהָיִיתִי|keshehayiti|when I was} {יֶלֶד|yeled|a child, a boy}</span> = when I was a child (a boy). A woman: <span class=bkin dir=rtl>{כְּשֶׁהָיִיתִי|keshehayiti|when I was} {יַלְדָּה|yalda|a girl, a child}</span>.",
"Used to = the past of <span class=bkin dir=rtl>{לִהְיוֹת|lihyot|to be}</span> + the present: <span class=bkin dir=rtl>{הָיִיתִי|hayiti|I was} {הוֹלֵךְ|holech|go, goes (a man)} {לַיָּם|layam|to the sea} {כָּל|kol|every · כָּל יוֹם = every day} {יוֹם|yom|day}.</span> = I used to go to the sea every day. A woman: <span class=bkin dir=rtl>{הָיִיתִי|hayiti|I was} {הוֹלֶכֶת|holechet|go, goes (a woman)}</span>.",
"With everyone: <span class=bkin dir=rtl>{הוּא|hu|he} {הָיָה|haya|was, it was} {מְשַׂחֵק|mesachek|play, plays (a man)}</span> · <span class=bkin dir=rtl>{הִיא|hi|she} {הָיְתָה|hayta|she was} {מְשַׂחֶקֶת|mesacheket|play, plays (a woman)}</span> · <span class=bkin dir=rtl>{הָיִינוּ|hayinu|we were} {מְשַׂחֲקִים|mesachakim|play (men, or a group)}</span> · <span class=bkin dir=rtl>{הֵם|hem|they (men, or a group)} {הָיוּ|hayu|they were} {מְשַׂחֲקִים|mesachakim|play (men, or a group)}</span>.",
"<span class=bkin dir=rtl>{פַּעַם|pa'am|once; a time · אַף פַּעַם = never}</span> at the start = back then, once: <span class=bkin dir=rtl>{פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {הָיִיתִי|hayiti|I was} {קָם|kam|get up, gets up (a man)} {מוּקְדָּם|mukdam|early}.</span> = I used to get up early."
],
"d": [
[
"דנה",
"{מוֹר|mor|Mor, your teacher}, {אֵיפֹה|eifo|where} {גַּרְתָּ|garta|you lived (to a man)} {כְּשֶׁהָיִיתָ|kshehayita|when you were (to a man)} {יֶלֶד|yeled|a child, a boy}?",
"Mor, where did you live when you were a child?"
],
[
"מור",
"{גַּרְתִּי|garti|I lived} {בְּחֵיפָה|becheifa|in Haifa}, {לְיַד|leyad|near, next to} {הַסַּבְתָּא|hasavta|the grandma} {שֶׁלִּי|sheli|my, mine}.",
"I lived in Haifa, next to my grandma."
],
[
"דנה",
"{וְמָה|vema|and what} {הֱיִיתֶם|heyitem|you were (to men, or a group)} {עוֹשִׂים|osim|do (men, or a group)} {כָּל|kol|every · כָּל יוֹם = every day} {יוֹם|yom|day}?",
"And what did you (all) use to do every day?"
],
[
"מור",
"{אַחֲרֵי|acharei|after} {בֵּית|beit|house of · בֵּית קָפֶה = a café, בֵּית סֵפֶר = a school} {הַסֵּפֶר|hasefer|the book · בֵּית הַסֵּפֶר = the school} {הָיִינוּ|hayinu|we were} {הוֹלְכִים|holchim|go (men, or a group)} {לַיָּם|layam|to the sea}.",
"After school we used to go to the sea."
],
[
"מור",
"{וְבָּעֶרֶב|veba'erev|and in the evening} {הָיִינוּ|hayinu|we were} {מְשַׂחֲקִים|mesachakim|play (men, or a group)} {בַּפַּארְק|bapark|in the park} {עַד|ad|until · עַד מָתַי? = until when?} {הַלַּיְלָה|halaila|the night}.",
"And in the evening we used to play in the park until night."
],
[
"דנה",
"{וְהַסַּבְתָּא|vehasavta|and the grandma} {שֶׁלְּךָ|shelcha|your, yours (to a man)}?",
"And your grandma?"
],
[
"מור",
"{הִיא|hi|she} {הָיְתָה|hayta|she was} {עוֹשָׂה|osa|do, does (a woman)} {לָנוּ|lanu|to us · יֵשׁ לָנוּ = we have} {פָלָאפֶל|falafel|falafel} {כָּל|kol|every · כָּל יוֹם = every day} {שִׁישִׁי|shishi|Friday}!",
"She used to make us falafel every Friday!"
],
[
"דנה",
"{אֵיזֶה|eize|which (masculine); what a…} {כֵּיף|kef|fun}! {אֲנִי|ani|I} {הָיִיתִי|hayiti|I was} {גָּרָה|gara|live, lives (a woman)} {בְּלוֹנְדוֹן|belondon|in London}. {הָיָה|haya|was, it was} {קַר|kar|cold}, {וְהָיִינוּ|vehayinu|and we were} {מְשַׂחֲקִים|mesachakim|play (men, or a group)} {בַּבַּיִת|babayit|at home}.",
"How fun! I used to live in London. It was cold, and we used to play at home."
],
[
"מור",
"{וְהַיּוֹם|vehayom|and today}?",
"And today?"
],
[
"דנה",
"{הַיּוֹם|hayom|today} {אֲנִי|ani|I} {גָּרָה|gara|live, lives (a woman)} {בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv}, {וַאֲנִי|va'ani|and I} {הוֹלֶכֶת|holechet|go, goes (a woman)} {לַיָּם|layam|to the sea} {כָּל|kol|every · כָּל יוֹם = every day} {שַׁבָּת|shabat|Saturday, Shabbat}!",
"Today I live in Tel Aviv, and I go to the sea every Saturday!"
]
],
"q": [
[
"{אֵיפֹה|eifo|where} {מוֹר|mor|Mor, your teacher} {גָּר|gar|live, lives (a man)} {כְּשֶׁהוּא|kshehu|when he} {הָיָה|haya|was, it was} {יֶלֶד|yeled|a child, a boy}?",
"Where did Mor live when he was a child?",
"{בְּחֵיפָה|becheifa|in Haifa}, {לְיַד|leyad|near, next to} {הַסַּבְתָּא|hasavta|the grandma} {שֶׁלּוֹ|shelo|his}.",
"In Haifa, next to his grandma."
],
[
"{מָה|ma|what} {הֵם|hem|they (men, or a group)} {הָיוּ|hayu|they were} {עוֹשִׂים|osim|do (men, or a group)} {אַחֲרֵי|acharei|after} {בֵּית|beit|house of · בֵּית קָפֶה = a café, בֵּית סֵפֶר = a school} {הַסֵּפֶר|hasefer|the book · בֵּית הַסֵּפֶר = the school}?",
"What did they use to do after school?",
"{הֵם|hem|they (men, or a group)} {הָיוּ|hayu|they were} {הוֹלְכִים|holchim|go (men, or a group)} {לַיָּם|layam|to the sea}.",
"They used to go to the sea."
],
[
"{אֵיפֹה|eifo|where} {הֵם|hem|they (men, or a group)} {הָיוּ|hayu|they were} {מְשַׂחֲקִים|mesachakim|play (men, or a group)} {בָּעֶרֶב|ba'erev|in the evening}?",
"Where did they use to play in the evening?",
"{בַּפַּארְק|bapark|in the park}.",
"In the park."
],
[
"{מָה|ma|what} {הַסַּבְתָּא|hasavta|the grandma} {הָיְתָה|hayta|she was} {עוֹשָׂה|osa|do, does (a woman)} {כָּל|kol|every · כָּל יוֹם = every day} {שִׁישִׁי|shishi|Friday}?",
"What did the grandma use to make every Friday?",
"{הִיא|hi|she} {הָיְתָה|hayta|she was} {עוֹשָׂה|osa|do, does (a woman)} {פָלָאפֶל|falafel|falafel}.",
"She used to make falafel."
],
[
"{אֵיפֹה|eifo|where} {דָּנָה|dana|Dana} {הָיְתָה|hayta|she was} {גָּרָה|gara|live, lives (a woman)}?",
"Where did Dana use to live?",
"{בְּלוֹנְדוֹן|belondon|in London}.",
"In London."
],
[
"{אֵיפֹה|eifo|where} {גַּרְתָּ|garta|you lived (to a man)} {כְּשֶׁהָיִיתָ|kshehayita|when you were (to a man)} {יֶלֶד|yeled|a child, a boy}? // {אֵיפֹה|eifo|where} {גַּרְתְּ|gart|you lived (to a woman)} {כְּשֶׁהָיִית|kshehayit|when you were (to a woman)} {יַלְדָּה|yalda|a girl, a child}?",
"Where did you live when you were a child?",
"{כְּשֶׁהָיִיתִי|keshehayiti|when I was} {יֶלֶד|yeled|a child, a boy}, {גַּרְתִּי|garti|I lived} {בְּ|be|in}… // {כְּשֶׁהָיִיתִי|keshehayiti|when I was} {יַלְדָּה|yalda|a girl, a child}, {גַּרְתִּי|garti|I lived} {בְּ|be|in}…",
"When I was a child, I lived in…"
],
[
"{מָה|ma|what} {הָיִיתָ|hayita|you were (to a man)} {עוֹשֶׂה|ose|do, does (a man)} {אַחֲרֵי|acharei|after} {בֵּית|beit|house of · בֵּית קָפֶה = a café, בֵּית סֵפֶר = a school} {הַסֵּפֶר|hasefer|the book · בֵּית הַסֵּפֶר = the school}? // {מָה|ma|what} {הָיִית|hayit|you were (to a woman)} {עוֹשָׂה|osa|do, does (a woman)} {אַחֲרֵי|acharei|after} {בֵּית|beit|house of · בֵּית קָפֶה = a café, בֵּית סֵפֶר = a school} {הַסֵּפֶר|hasefer|the book · בֵּית הַסֵּפֶר = the school}?",
"What did you use to do after school?",
"{הָיִיתִי|hayiti|I was} {מְשַׂחֵק|mesachek|play, plays (a man)} {עִם|im|with} {חֲבֵרִים|chaverim|friends}. // {הָיִיתִי|hayiti|I was} {מְשַׂחֶקֶת|mesacheket|play, plays (a woman)} {עִם|im|with} {חֲבֵרִים|chaverim|friends}.",
"I used to play with friends."
],
[
"{מָה|ma|what} {הַסַּבְתָּא|hasavta|the grandma} {שֶׁלְּךָ|shelcha|your, yours (to a man)} {הָיְתָה|hayta|she was} {עוֹשָׂה|osa|do, does (a woman)}? // {מָה|ma|what} {הַסַּבְתָּא|hasavta|the grandma} {שֶׁלָּךְ|shelach|your, yours (to a woman)} {הָיְתָה|hayta|she was} {עוֹשָׂה|osa|do, does (a woman)}?",
"What did your grandma use to do?",
"{הִיא|hi|she} {הָיְתָה|hayta|she was}…",
"She used to…"
],
[
"{מָה|ma|what} {הֱיִיתֶם|heyitem|you were (to men, or a group)} {עוֹשִׂים|osim|do (men, or a group)} {בַּקַּיִץ|bakayits|in the summer}?",
"What did you (all) use to do in the summer?",
"{הָיִינוּ|hayinu|we were} {נוֹסְעִים|nos'im|go, travel (men, or a group)} {לַיָּם|layam|to the sea}.",
"We used to go to the sea."
]
],
"s": [
[
"Where did you live as a child?",
"{אֵיפֹה|eifo|where} {גַּרְתָּ|garta|you lived (to a man)} {כְּשֶׁהָיִיתָ|kshehayita|when you were (to a man)} {יֶלֶד|yeled|a child, a boy}?"
],
[
"What did you use to do?",
"{מָה|ma|what} {הָיִיתָ|hayita|you were (to a man)} {עוֹשֶׂה|ose|do, does (a man)}?"
],
[
"And today?",
"{וְהַיּוֹם|vehayom|and today}?"
]
],
"x": [
[
"When I was a child, I lived in Haifa.",
"{כְּשֶׁהָיִיתִי|keshehayiti|when I was} {יֶלֶד|yeled|a child, a boy}, {גַּרְתִּי|garti|I lived} {בְּחֵיפָה|becheifa|in Haifa}."
],
[
"I used to go to the sea every day.",
"{הָיִיתִי|hayiti|I was} {הוֹלֵךְ|holech|go, goes (a man)} {לַיָּם|layam|to the sea} {כָּל|kol|every · כָּל יוֹם = every day} {יוֹם|yom|day}."
],
[
"We used to play in the park.",
"{הָיִינוּ|hayinu|we were} {מְשַׂחֲקִים|mesachakim|play (men, or a group)} {בַּפַּארְק|bapark|in the park}."
],
[
"She used to make us falafel.",
"{הִיא|hi|she} {הָיְתָה|hayta|she was} {עוֹשָׂה|osa|do, does (a woman)} {לָנוּ|lanu|to us · יֵשׁ לָנוּ = we have} {פָלָאפֶל|falafel|falafel}."
],
[
"I used to get up early.",
"{פַּעַם|pa'am|once; a time · אַף פַּעַם = never} {הָיִיתִי|hayiti|I was} {קָם|kam|get up, gets up (a man)} {מוּקְדָּם|mukdam|early}."
]
]
},
{
"n": 82,
"id": "sp82",
"u": 12,
"t": "I was supposed to…",
"he": "הייתי אמור, התכוונתי",
"sub": "Say what you were supposed to do, what you meant to do, and what happened instead.",
"tb": [
{
"inf": "{לְהִתְכַּוֵּן|lehitkaven|to mean; to intend}",
"root": "past",
"f": [
"{הִתְכַּוַּנְתִּי|hitkavanti|I meant}",
"{הִתְכַּוַּנְתָּ|hitkavanta|you meant (to a man)}",
"{הִתְכַּוַּנְתְּ|hitkavant|you meant (to a woman)}",
"{הִתְכַּוֵּן|hitkaven|he meant}",
"{הִתְכַּוְּנָה|hitkavna|she meant}",
"{הִתְכַּוַּנּוּ|hitkavanu|we meant}",
"{הִתְכַּוַּנְתֶּם|hitkavantem|you meant (to men, or a group)}",
"{הִתְכַּוַּנְתֶּן|hitkavanten|you meant (to women)}",
"{הִתְכַּוְּנוּ|hitkavnu|they meant}",
"{הִתְכַּוְּנוּ|hitkavnu|they meant}"
],
"k": "x"
}
],
"cj": [
[
"{אָמוּר|amur|supposed to (a man)} · {אֲנִי|ani|I} (a man)",
"{אֲנִי|ani|I} {אָמוּר|amur|supposed to (a man)}"
],
[
"{אָמוּר|amur|supposed to (a man)} · {הִיא|hi|she}",
"{הִיא|hi|she} {אֲמוּרָה|amura|supposed to (a woman)}"
],
[
"{אָמוּר|amur|supposed to (a man)} · {הֵם|hem|they (men, or a group)}",
"{הֵם|hem|they (men, or a group)} {אֲמוּרִים|amurim|supposed to (men, or a group)}"
],
[
"{אָמוּר|amur|supposed to (a man)} · {אֲנִי|ani|I}, in the past",
"{הָיִיתִי|hayiti|I was} {אָמוּר|amur|supposed to (a man)}"
],
[
"{לְהִתְכַּוֵּן|lehitkaven|to mean; to intend} · {אֲנִי|ani|I}",
"{הִתְכַּוַּנְתִּי|hitkavanti|I meant}"
],
[
"{לְהִתְכַּוֵּן|lehitkaven|to mean; to intend} · {הִיא|hi|she}",
"{הִיא|hi|she} {הִתְכַּוְּנָה|hitkavna|she meant}"
],
[
"{לְהִתְכַּוֵּן|lehitkaven|to mean; to intend} · {אַתָּה|ata|you (to a man)}",
"{הִתְכַּוַּנְתָּ|hitkavanta|you meant (to a man)}"
]
],
"w": [
[
"אָמוּר","amur",
"supposed to (a man)"
],
[
"לְהִתְכַּוֵּן","lehitkaven",
"to mean; to intend"
]
],
"p": [
"<span class=bkin dir=rtl>{אֲנִי|ani|I} {אָמוּר|amur|supposed to (a man)} {לְ|le|to}…</span> = I'm supposed to: <span class=bkin dir=rtl>{אֲנִי|ani|I} {אָמוּר|amur|supposed to (a man)} {לָבוֹא|lavo|to come} {בְּשֶׁבַע|besheva|at seven}.</span> A woman: <span class=bkin dir=rtl>{אֲנִי|ani|I} {אֲמוּרָה|amura|supposed to (a woman)}</span>. More than one: <span class=bkin dir=rtl>{אֲמוּרִים|amurim|supposed to (men, or a group)}</span>.",
"In the past, add <span class=bkin dir=rtl>{הָיִיתִי|hayiti|I was}</span>: <span class=bkin dir=rtl>{הָיִיתִי|hayiti|I was} {אָמוּר|amur|supposed to (a man)} {לָבוֹא|lavo|to come}, {אֲבָל|aval|but}…</span> = I was supposed to come, but…",
"<span class=bkin dir=rtl>{הִתְכַּוַּנְתִּי|hitkavanti|I meant} {לְ|le|to}…</span> = I meant to: <span class=bkin dir=rtl>{הִתְכַּוַּנְתִּי|hitkavanti|I meant} {לְהִתְקַשֵּׁר|lehitkasher|to call (on the phone)}.</span> = I meant to call.",
"<span class=bkin dir=rtl>{לֹא|lo|no, not} {הִתְכַּוַּנְתִּי|hitkavanti|I meant}!</span> = I didn't mean it! And <span class=bkin dir=rtl>{מָה|ma|what} {אַתָּה|ata|you (to a man)} {מִתְכַּוֵּן|mitkaven|mean, means (a man)}?</span> = What do you mean?"
],
"d": [
[
"דנה",
"{יוֹסִי|yosi|Yossi}, {הָיִיתָ|hayita|you were (to a man)} {אָמוּר|amur|supposed to (a man)} {לִהְיוֹת|lihyot|to be} {פֹּה|po|here} {בְּשֵׁשׁ|beshesh|at six}!",
"Yossi, you were supposed to be here at six!"
],
[
"יוסי",
"{אֲנִי|ani|I} {יוֹדֵעַ|yode'a|know, knows (a man)}, {סְלִיחָה|slicha|excuse me; sorry}. {הִתְכַּוַּנְתִּי|hitkavanti|I meant} {לְהִתְקַשֵּׁר|lehitkasher|to call (on the phone)}.",
"I know, sorry. I meant to call."
],
[
"דנה",
"{אָז|az|then; so} {לָמָּה|lama|why} {לֹא|lo|no, not} {הִתְקַשַּׁרְתָּ|hitkasharta|you called (to a man)}?",
"So why didn't you call?"
],
[
"יוסי",
"{הַטֶּלֶפוֹן|hatelefon|the phone} {שֶׁלִּי|sheli|my, mine} {לֹא|lo|no, not} {עָבַד|avad|he worked}.",
"My phone didn't work."
],
[
"דנה",
"{וְלֹא|velo|and no, not} {הָיִיתָ|hayita|you were (to a man)} {אָמוּר|amur|supposed to (a man)} {לָקַחַת|lakachat|to take} {אֶת|et|(marks a definite object; not translated)} {הַיְּלָדִים|hayeladim|the children}?",
"And weren't you supposed to take the children?"
],
[
"יוסי",
"{מִיכַל|michal|Michal} {לָקְחָה|lakcha|she took} {אוֹתָם|otam|them (men, or a group)}. {הִיא|hi|she} {הָיְתָה|hayta|she was} {אֲמוּרָה|amura|supposed to (a woman)} {לַחֲזוֹר|lachzor|to come back, to return} {בְּחָמֵשׁ|bechamesh|at five}.",
"Michal took them. She was supposed to come back at five."
],
[
"דנה",
"{וְאֵיפֹה|ve'eifo|and where} {הֵם|hem|they (men, or a group)} {עַכְשָׁיו|achshav|now}?",
"And where are they now?"
],
[
"יוסי",
"{הֵם|hem|they (men, or a group)} {אֲמוּרִים|amurim|supposed to (men, or a group)} {לְהַגִּיעַ|lehagi'a|to get to, to arrive} {עוֹד|od|still; more · עוֹד לֹא = not yet} {רֶגַע|rega|a moment · רֶגַע! = just a moment!}.",
"They're supposed to arrive any moment."
],
[
"דנה",
"{טוֹב|tov|good, well}. {אֲבָל|aval|but} {בַּפַּעַם|bapa'am|(the) time · בַּפַּעַם הַבָּאָה = next time} {הַבָּאָה|haba'a|next (feminine) · בְּשַׁבָּת הַבָּאָה = next Saturday}, {תִּתְקַשֵּׁר|titkasher|you will call (to a man)}!",
"OK. But next time, call!"
],
[
"יוסי",
"{סְלִיחָה|slicha|excuse me; sorry}, {לֹא|lo|no, not} {הִתְכַּוַּנְתִּי|hitkavanti|I meant}.",
"Sorry, I didn't mean to."
]
],
"q": [
[
"{מָתַי|matai|when} {יוֹסִי|yosi|Yossi} {הָיָה|haya|was, it was} {אָמוּר|amur|supposed to (a man)} {לִהְיוֹת|lihyot|to be} {שָׁם|sham|there}?",
"When was Yossi supposed to be there?",
"{בְּשֵׁשׁ|beshesh|at six}.",
"At six."
],
[
"{מָה|ma|what} {הוּא|hu|he} {הִתְכַּוֵּן|hitkaven|he meant} {לַעֲשׂוֹת|la'asot|to do}?",
"What did he mean to do?",
"{הוּא|hu|he} {הִתְכַּוֵּן|hitkaven|he meant} {לְהִתְקַשֵּׁר|lehitkasher|to call (on the phone)}.",
"He meant to call."
],
[
"{לָמָּה|lama|why} {הוּא|hu|he} {לֹא|lo|no, not} {הִתְקַשֵּׁר|hitkasher|he called}?",
"Why didn't he call?",
"{הַטֶּלֶפוֹן|hatelefon|the phone} {שֶׁלּוֹ|shelo|his} {לֹא|lo|no, not} {עָבַד|avad|he worked}.",
"His phone didn't work."
],
[
"{מִי|mi|who} {לָקְחָה|lakcha|she took} {אֶת|et|(marks a definite object; not translated)} {הַיְּלָדִים|hayeladim|the children}?",
"Who took the children?",
"{מִיכַל|michal|Michal} {לָקְחָה|lakcha|she took} {אוֹתָם|otam|them (men, or a group)}.",
"Michal took them."
],
[
"{מָתַי|matai|when} {מִיכַל|michal|Michal} {הָיְתָה|hayta|she was} {אֲמוּרָה|amura|supposed to (a woman)} {לַחֲזוֹר|lachzor|to come back, to return}?",
"When was Michal supposed to come back?",
"{בְּחָמֵשׁ|bechamesh|at five}.",
"At five."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {אָמוּר|amur|supposed to (a man)} {לַעֲשׂוֹת|la'asot|to do} {מָחָר|machar|tomorrow}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {אֲמוּרָה|amura|supposed to (a woman)} {לַעֲשׂוֹת|la'asot|to do} {מָחָר|machar|tomorrow}?",
"What are you supposed to do tomorrow?",
"{אֲנִי|ani|I} {אָמוּר|amur|supposed to (a man)} {לַעֲבוֹד|la'avod|to work}. // {אֲנִי|ani|I} {אֲמוּרָה|amura|supposed to (a woman)} {לַעֲבוֹד|la'avod|to work}.",
"I'm supposed to work."
],
[
"{מָה|ma|what} {הִתְכַּוַּנְתָּ|hitkavanta|you meant (to a man)} {לַעֲשׂוֹת|la'asot|to do} {הַשָּׁבוּעַ|hashavu'a|the week; this week}, {וְלֹא|velo|and no, not} {עָשִׂיתָ|asita|you did (to a man)}? // {מָה|ma|what} {הִתְכַּוַּנְתְּ|hitkavant|you meant (to a woman)} {לַעֲשׂוֹת|la'asot|to do} {הַשָּׁבוּעַ|hashavu'a|the week; this week}, {וְלֹא|velo|and no, not} {עָשִׂית|asit|you did (to a woman)}?",
"What did you mean to do this week, and didn't?",
"{הִתְכַּוַּנְתִּי|hitkavanti|I meant} {לִקְרוֹא|likro|to read}, {אֲבָל|aval|but} {לֹא|lo|no, not} {הָיָה|haya|was, it was} {לִי|li|to me · יֵשׁ לִי = I have} {זְמַן|zman|time}.",
"I meant to read, but I didn't have time."
],
[
"{לְאָן|le'an|where to} {הָיִיתָ|hayita|you were (to a man)} {אָמוּר|amur|supposed to (a man)} {לִנְסוֹעַ|linso'a|to go, to travel (by bus, car, train)}? // {לְאָן|le'an|where to} {הָיִית|hayit|you were (to a woman)} {אֲמוּרָה|amura|supposed to (a woman)} {לִנְסוֹעַ|linso'a|to go, to travel (by bus, car, train)}?",
"Where were you supposed to go?",
"{הָיִיתִי|hayiti|I was} {אָמוּר|amur|supposed to (a man)} {לִנְסוֹעַ|linso'a|to go, to travel (by bus, car, train)} {לְאֵילַת|le'eilat|to Eilat}, {אֲבָל|aval|but}… // {הָיִיתִי|hayiti|I was} {אֲמוּרָה|amura|supposed to (a woman)} {לִנְסוֹעַ|linso'a|to go, to travel (by bus, car, train)} {לְאֵילַת|le'eilat|to Eilat}, {אֲבָל|aval|but}…",
"I was supposed to go to Eilat, but…"
],
[
"{מָה|ma|what} {אוֹמְרִים|omrim|say (men, or a group)} {כְּשֶׁלֹּא|keshelo|when … not} {הִתְכַּוַּנְתָּ|hitkavanta|you meant (to a man)}?",
"What do you say when you didn't mean it?",
"{סְלִיחָה|slicha|excuse me; sorry}, {לֹא|lo|no, not} {הִתְכַּוַּנְתִּי|hitkavanti|I meant}!",
"Sorry, I didn't mean it!"
]
],
"s": [
[
"What do you mean?",
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {מִתְכַּוֵּן|mitkaven|mean, means (a man)}?"
],
[
"I didn't mean it.",
"{לֹא|lo|no, not} {הִתְכַּוַּנְתִּי|hitkavanti|I meant}."
],
[
"Weren't you supposed to come?",
"{לֹא|lo|no, not} {הָיִיתָ|hayita|you were (to a man)} {אָמוּר|amur|supposed to (a man)} {לָבוֹא|lavo|to come}?"
]
],
"x": [
[
"I was supposed to come at six.",
"{הָיִיתִי|hayiti|I was} {אָמוּר|amur|supposed to (a man)} {לָבוֹא|lavo|to come} {בְּשֵׁשׁ|beshesh|at six}."
],
[
"I meant to call.",
"{הִתְכַּוַּנְתִּי|hitkavanti|I meant} {לְהִתְקַשֵּׁר|lehitkasher|to call (on the phone)}."
],
[
"She's supposed to arrive soon.",
"{הִיא|hi|she} {אֲמוּרָה|amura|supposed to (a woman)} {לְהַגִּיעַ|lehagi'a|to get to, to arrive} {עוֹד|od|still; more · עוֹד לֹא = not yet} {רֶגַע|rega|a moment · רֶגַע! = just a moment!}."
],
[
"We were supposed to go, but it rained.",
"{הָיִינוּ|hayinu|we were} {אֲמוּרִים|amurim|supposed to (men, or a group)} {לִנְסוֹעַ|linso'a|to go, to travel (by bus, car, train)}, {אֲבָל|aval|but} {יָרַד|yarad|came down · יָרַד גֶּשֶׁם = it rained} {גֶּשֶׁם|geshem|rain}."
],
[
"Sorry, I didn't mean it.",
"{סְלִיחָה|slicha|excuse me; sorry}, {לֹא|lo|no, not} {הִתְכַּוַּנְתִּי|hitkavanti|I meant}."
]
]
},
{
"n": 83,
"id": "sp83",
"u": 12,
"t": "He said he would come",
"he": "הוא אמר שהוא יבוא",
"sub": "Tell what someone said, asked, thought or promised. Hebrew keeps the time they used.",
"tb": [],
"cj": [
[
"{אָבוֹא|avo|I will come} → {הוּא|hu|he} {אָמַר|amar|he said} {שֶׁ|she|that}…",
"{הוּא|hu|he} {אָמַר|amar|he said} {שֶׁהוּא|shehu|that he} {יָבוֹא|yavo|he will come}"
],
[
"{אֶתְקַשֵּׁר|etkasher|I will call} → {הִיא|hi|she} {אָמְרָה|amra|she said} {שֶׁ|she|that}…",
"{הִיא|hi|she} {אָמְרָה|amra|she said} {שֶׁהִיא|shehi|that she} {תִּתְקַשֵּׁר|titkasher|she will call}"
],
[
"{אֲנִי|ani|I} {עָיֵף|ayef|tired (masculine)} → {הוּא|hu|he} {אָמַר|amar|he said} {שֶׁ|she|that}…",
"{הוּא|hu|he} {אָמַר|amar|he said} {שֶׁהוּא|shehu|that he} {עָיֵף|ayef|tired (masculine)}"
],
[
"{לְהַבְטִיחַ|lehavti'ach|to promise} · {אֲנִי|ani|I}",
"{הִבְטַחְתִּי|hivtachti|I promised}"
],
[
"{לְהַבְטִיחַ|lehavti'ach|to promise} · {הוּא|hu|he}",
"{הוּא|hu|he} {הִבְטִיחַ|hivti'ach|he promised}"
],
[
"{לְהַגִּיעַ|lehagi'a|to get to, to arrive} · {אֲנַחְנוּ|anachnu|we}, future",
"{נַגִּיעַ|nagi'a|we will arrive}"
]
],
"w": [
[
"לְהַבְטִיחַ","lehavti'ach",
"to promise"
],
[
"שׁוּב","shuv",
"again"
]
],
"p": [
"Hebrew keeps the time of what was said. David said: <span class=bkin dir=rtl>{אָבוֹא|avo|I will come}</span>. You tell it: <span class=bkin dir=rtl>{הוּא|hu|he} {אָמַר|amar|he said} {שֶׁהוּא|shehu|that he} {יָבוֹא|yavo|he will come}.</span> = He said he would come. English says would, Hebrew keeps the future.",
"The same with the present: <span class=bkin dir=rtl>{הִיא|hi|she} {אָמְרָה|amra|she said} {שֶׁהִיא|shehi|that she} {עֲיֵפָה|ayefa|tired (feminine)}.</span> = She said she was tired. Hebrew: she is tired.",
"Asked if = <span class=bkin dir=rtl>{שָׁאַל|sha'al|he asked} {אִם|im|if}</span>: <span class=bkin dir=rtl>{הוּא|hu|he} {שָׁאַל|sha'al|he asked} {אִם|im|if} {הַיְּלָדִים|hayeladim|the children} {יִהְיוּ|yihyu|they will be}.</span> = He asked if the children would be there.",
"<span class=bkin dir=rtl>{הִבְטַחְתִּי|hivtachti|I promised} {שֶׁ|she|that}</span> + the future: <span class=bkin dir=rtl>{הִבְטַחְתִּי|hivtachti|I promised} {שֶׁאֶתְקַשֵּׁר|she'etkasher|that I will call}.</span> = I promised I'd call. <span class=bkin dir=rtl>{אֲנִי|ani|I} {מַבְטִיחַ|mavti'ach|promise, promises (a man)}!</span> = I promise!",
"<span class=bkin dir=rtl>{חָשַׁבְתִּי|chashavti|I thought} {שֶׁ|she|that}</span> + the future: <span class=bkin dir=rtl>{חָשַׁבְתִּי|chashavti|I thought} {שֶׁיֵּרֵד|sheyered|that will come down} {גֶּשֶׁם|geshem|rain}.</span> = I thought it would rain."
],
"d": [
[
"מיכל",
"{דִּבַּרְתִּי|dibarti|I spoke} {עִם|im|with} {דָּוִד|david|David}.",
"I spoke with David."
],
[
"דנה",
"{וְמָה|vema|and what} {הוּא|hu|he} {אָמַר|amar|he said}?",
"And what did he say?"
],
[
"מיכל",
"{הוּא|hu|he} {אָמַר|amar|he said} {שֶׁהוּא|shehu|that he} {יָבוֹא|yavo|he will come} {לַמְּסִיבָּה|lamesiba|to the party}, {אֲבָל|aval|but} {שֶׁהוּא|shehu|that he} {יַגִּיעַ|yagi'a|he will arrive} {מְאוּחָר|me'uchar|late}.",
"He said he'd come to the party, but that he'd arrive late."
],
[
"דנה",
"{וְהוּא|vehu|and he} {שָׁאַל|sha'al|he asked} {אִם|im|if} {הַיְּלָדִים|hayeladim|the children} {יִהְיוּ|yihyu|they will be}?",
"And did he ask if the children would be there?"
],
[
"מיכל",
"{כֵּן|ken|yes}, {וְאָמַרְתִּי|ve'amarti|and I said} {לוֹ|lo|to him · יֵשׁ לוֹ = he has} {שֶׁהֵם|shehem|that they (men, or a group)} {יִהְיוּ|yihyu|they will be} {אֵצֶל|etsel|at (someone's place)} {סַבְתָּא|savta|grandma}.",
"Yes, and I told him they'd be at Grandma's."
],
[
"דנה",
"{וְיוֹסִי|veyosi|and Yossi}? {הוּא|hu|he} {הִבְטִיחַ|hivti'ach|he promised} {שֶׁהוּא|shehu|that he} {יַעֲזוֹר|ya'azor|he will help}.",
"And Yossi? He promised he'd help."
],
[
"מיכל",
"{הוּא|hu|he} {הִבְטִיחַ|hivti'ach|he promised}, {אֲבָל|aval|but} {אֲנִי|ani|I} {חוֹשֶׁבֶת|choshevet|think, thinks (a woman)} {שֶׁהוּא|shehu|that he} {יִשְׁכַּח|yishkach|he will forget}!",
"He promised, but I think he'll forget!"
],
[
"דנה",
"{הוּא|hu|he} {לֹא|lo|no, not} {יִשְׁכַּח|yishkach|he will forget}. {אַגִּיד|agid|I will say, tell} {לוֹ|lo|to him · יֵשׁ לוֹ = he has} {שׁוּב|shuv|again}.",
"He won't forget. I'll tell him again."
],
[
"מיכל",
"{וְאַתְּ|ve'at|and you (to a woman)}? {אָמַרְתְּ|amart|you said (to a woman)} {שֶׁתִּקְנִי|shetikni|that you will buy (to a woman)} {לֶחֶם|lechem|bread}.",
"And you? You said you'd buy bread."
],
[
"דנה",
"{נָכוֹן|nachon|right, true}. {אֲנִי|ani|I} {מַבְטִיחָה|mavticha|promise, promises (a woman)}!",
"Right. I promise!"
]
],
"q": [
[
"{מָה|ma|what} {דָּוִד|david|David} {אָמַר|amar|he said}?",
"What did David say?",
"{הוּא|hu|he} {אָמַר|amar|he said} {שֶׁהוּא|shehu|that he} {יָבוֹא|yavo|he will come}, {אֲבָל|aval|but} {שֶׁהוּא|shehu|that he} {יַגִּיעַ|yagi'a|he will arrive} {מְאוּחָר|me'uchar|late}.",
"He said he'd come, but that he'd arrive late."
],
[
"{מָה|ma|what} {הוּא|hu|he} {שָׁאַל|sha'al|he asked}?",
"What did he ask?",
"{הוּא|hu|he} {שָׁאַל|sha'al|he asked} {אִם|im|if} {הַיְּלָדִים|hayeladim|the children} {יִהְיוּ|yihyu|they will be}.",
"He asked if the children would be there."
],
[
"{אֵיפֹה|eifo|where} {הַיְּלָדִים|hayeladim|the children} {יִהְיוּ|yihyu|they will be}?",
"Where will the children be?",
"{אֵצֶל|etsel|at (someone's place)} {סַבְתָּא|savta|grandma}.",
"At Grandma's."
],
[
"{מָה|ma|what} {יוֹסִי|yosi|Yossi} {הִבְטִיחַ|hivti'ach|he promised}?",
"What did Yossi promise?",
"{הוּא|hu|he} {הִבְטִיחַ|hivti'ach|he promised} {שֶׁהוּא|shehu|that he} {יַעֲזוֹר|ya'azor|he will help}.",
"He promised he'd help."
],
[
"{מָה|ma|what} {מִיכַל|michal|Michal} {חוֹשֶׁבֶת|choshevet|think, thinks (a woman)}?",
"What does Michal think?",
"{שֶׁהוּא|shehu|that he} {יִשְׁכַּח|yishkach|he will forget}.",
"That he'll forget."
],
[
"{מָה|ma|what} {דָּנָה|dana|Dana} {אָמְרָה|amra|she said} {שֶׁהִיא|shehi|that she} {תִּקְנֶה|tikne|she will buy}?",
"What did Dana say she'd buy?",
"{הִיא|hi|she} {אָמְרָה|amra|she said} {שֶׁהִיא|shehi|that she} {תִּקְנֶה|tikne|she will buy} {לֶחֶם|lechem|bread}.",
"She said she'd buy bread."
],
[
"{מָה|ma|what} {הַמּוֹרֶה|hamore|the teacher (a man)} {אָמַר|amar|he said} {בַּשִּׁיעוּר|bashi'ur|in the lesson} {שֶׁעָבַר|she'avar|last (that passed) · בַּשָּׁבוּעַ שֶׁעָבַר = last week}?",
"What did the teacher say in the last lesson?",
"{הוּא|hu|he} {אָמַר|amar|he said} {שֶׁ|she|that}…",
"He said that…"
],
[
"{מָה|ma|what} {הִבְטַחְתָּ|hivtachta|you promised (to a man)} {לְמִישֶׁהוּ|lemishehu|to someone; anyone} {הַשָּׁבוּעַ|hashavu'a|the week; this week}? // {מָה|ma|what} {הִבְטַחְתְּ|hivtacht|you promised (to a woman)} {לְמִישֶׁהוּ|lemishehu|to someone; anyone} {הַשָּׁבוּעַ|hashavu'a|the week; this week}?",
"What did you promise someone this week?",
"{הִבְטַחְתִּי|hivtachti|I promised} {שֶׁאֶתְקַשֵּׁר|she'etkasher|that I will call}.",
"I promised I'd call."
],
[
"{מָה|ma|what} {חֲשַׁבְתֶּם|chashavtem|you thought (to men, or a group)} {שֶׁיִּהְיֶה|sheyihye|that will be, it will be} {בַּשִּׁיעוּר|bashi'ur|in the lesson}?",
"What did you (all) think would be in the lesson?",
"{חָשַׁבְנוּ|chashavnu|we thought} {שֶׁנִּלְמַד|shenilmad|that we will learn} {עוֹד|od|still; more · עוֹד לֹא = not yet} {מִלִּים|milim|words}.",
"We thought we'd learn more words."
]
],
"s": [
[
"What did he say?",
"{מָה|ma|what} {הוּא|hu|he} {אָמַר|amar|he said}?"
],
[
"I promise!",
"{אֲנִי|ani|I} {מַבְטִיחַ|mavti'ach|promise, promises (a man)}!"
],
[
"Did she ask if I'd come?",
"{הִיא|hi|she} {שָׁאֲלָה|sha'ala|she asked} {אִם|im|if} {אָבוֹא|avo|I will come}?"
]
],
"x": [
[
"He said he would come.",
"{הוּא|hu|he} {אָמַר|amar|he said} {שֶׁהוּא|shehu|that he} {יָבוֹא|yavo|he will come}."
],
[
"She said she was tired.",
"{הִיא|hi|she} {אָמְרָה|amra|she said} {שֶׁהִיא|shehi|that she} {עֲיֵפָה|ayefa|tired (feminine)}."
],
[
"I promised I'd call.",
"{הִבְטַחְתִּי|hivtachti|I promised} {שֶׁאֶתְקַשֵּׁר|she'etkasher|that I will call}."
],
[
"I thought it would rain.",
"{חָשַׁבְתִּי|chashavti|I thought} {שֶׁיֵּרֵד|sheyered|that will come down} {גֶּשֶׁם|geshem|rain}."
],
[
"He asked if we'd arrive on time.",
"{הוּא|hu|he} {שָׁאַל|sha'al|he asked} {אִם|im|if} {נַגִּיעַ|nagi'a|we will arrive} {בַּזְּמַן|bazman|on time · בְּדִיּוּק בַּזְּמַן = exactly on time}."
]
]
},
{
"n": 84,
"id": "sp84",
"u": 12,
"t": "How long? Since when?",
"he": "כבר שלוש שנים, מאז",
"sub": "Say how long, since when, before and after.",
"tb": [],
"cj": [],
"w": [
[
"מֵאָז","me'az",
"since; since then"
],
[
"עֲדַיִן","adayin",
"still · עֲדַיִן לֹא = not yet"
]
],
"p": [
"How long? = <span class=bkin dir=rtl>{כַּמָּה|kama|how many, how much} {זְמַן|zman|time}</span>. For something that still goes on, Hebrew uses the present + <span class=bkin dir=rtl>{כְּבָר|kvar|already}</span>: <span class=bkin dir=rtl>{אֲנִי|ani|I} {גָּר|gar|live, lives (a man)} {פֹּה|po|here} {כְּבָר|kvar|already} {שָׁלוֹשׁ|shalosh|three} {שָׁנִים|shanim|years}.</span> = I've been living here for three years.",
"<span class=bkin dir=rtl>{מֵאָז|me'az|since; since then}</span> = since, since then: <span class=bkin dir=rtl>{מֵאָז|me'az|since; since then} {אֲנִי|ani|I} {לוֹמֵד|lomed|learn, study (a man)} {עִבְרִית|ivrit|Hebrew}.</span> = Since then I've been learning Hebrew. With a sentence: <span class=bkin dir=rtl>{מֵאָז|me'az|since; since then} {שֶׁעָבַרְתִּי|she'avarti|that I moved; passed} {לְתֵל|letel|to Tel} {אָבִיב|aviv|Aviv}…</span> = Ever since I moved to Tel Aviv…",
"After = <span class=bkin dir=rtl>{אַחֲרֵי|acharei|after} {שֶׁ|she|that}</span> + the past: <span class=bkin dir=rtl>{אַחֲרֵי|acharei|after} {שֶׁאָכַלְנוּ|she'achalnu|that we ate}, {יָצָאנוּ|yatsanu|we went out}.</span> = After we ate, we went out.",
"Before = <span class=bkin dir=rtl>{לִפְנֵי|lifnei|before; ago} {שֶׁ|she|that}</span> + the future: <span class=bkin dir=rtl>{לִפְנֵי|lifnei|before; ago} {שֶׁאֵצֵא|she'etse|that I will go out}, {אֶתְקַשֵּׁר|etkasher|I will call}.</span> = Before I go out, I'll call.",
"<span class=bkin dir=rtl>{עֲדַיִן|adayin|still · עֲדַיִן לֹא = not yet}</span> = still: <span class=bkin dir=rtl>{הוּא|hu|he} {עֲדַיִן|adayin|still · עֲדַיִן לֹא = not yet} {יָשֵׁן|yashen|sleep, sleeps (a man)}.</span> = He's still asleep. <span class=bkin dir=rtl>{עֲדַיִן|adayin|still · עֲדַיִן לֹא = not yet} {לֹא|lo|no, not}</span> = not yet, like <span class=bkin dir=rtl>{עוֹד|od|still; more · עוֹד לֹא = not yet} {לֹא|lo|no, not}</span>."
],
"d": [
[
"מיכל",
"{דָּוִד|david|David}, {כַּמָּה|kama|how many, how much} {זְמַן|zman|time} {אַתָּה|ata|you (to a man)} {גָּר|gar|live, lives (a man)} {בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv}?",
"David, how long have you been living in Tel Aviv?"
],
[
"דוד",
"{כְּבָר|kvar|already} {חָמֵשׁ|chamesh|five} {שָׁנִים|shanim|years}. {עָבַרְנוּ|avarnu|we moved; passed} {אַחֲרֵי|acharei|after} {שֶׁהַבַּת|shehabat|that the daughter} {נוֹלְדָה|nolda|she was born}.",
"Five years already. We moved after our daughter was born."
],
[
"מיכל",
"{וְמֵאָז|veme'az|and since; since then} {אַתֶּם|atem|you (to men, or a group)} {גָּרִים|garim|live (men, or a group)} {שָׁם|sham|there}?",
"And since then you've been living there?"
],
[
"דוד",
"{לֹא|lo|no, not}, {עָבַרְנוּ|avarnu|we moved; passed} {דִּירָה|dira|an apartment} {לִפְנֵי|lifnei|before; ago} {שָׁנָה|shana|a year}. {חֲצִי|chatsi|half · חֲצִי שָׁעָה = half an hour} {מֵהַדְּבָרִים|mehadvarim|of the things} {עֲדַיִן|adayin|still · עֲדַיִן לֹא = not yet} {בַּחֶדֶר|bacheder|in the room}!",
"No, we moved a year ago. Half the things are still in the room!"
],
[
"מיכל",
"{וְכַמָּה|vekama|and how many, how much} {זְמַן|zman|time} {אַתָּה|ata|you (to a man)} {לוֹמֵד|lomed|learn, study (a man)} {עִבְרִית|ivrit|Hebrew}?",
"And how long have you been learning Hebrew?"
],
[
"דוד",
"{כְּבָר|kvar|already} {שָׁנָה|shana|a year}. {מֵאָז|me'az|since; since then} {שֶׁהִתְחַלְתִּי|shehitchalti|that I started}, {אֲנִי|ani|I} {מְדַבֵּר|medaber|speak, speaks (a man)} {הַרְבֵּה|harbe|a lot of, many} {יוֹתֵר|yoter|more}.",
"A year already. Since I started, I've been speaking a lot more."
],
[
"מיכל",
"{וְמָה|vema|and what} {תַּעֲשֶׂה|ta'ase|you will do (to a man)} {הַיּוֹם|hayom|today} {אַחֲרֵי|acharei|after} {הָעֲבוֹדָה|ha'avoda|the work, a job}?",
"And what will you do today after work?"
],
[
"דוד",
"{לִפְנֵי|lifnei|before; ago} {שֶׁאֶחֱזוֹר|she'echzor|that I will come back} {הַבַּיְתָה|habayta|home (to home)}, {אֵלֵךְ|elech|I'll go} {לַשִּׁיעוּר|lashi'ur|to the lesson} {שֶׁל|shel|of, belonging to} {מוֹר|mor|Mor, your teacher}.",
"Before I go back home, I'll go to Mor's lesson."
]
],
"q": [
[
"{כַּמָּה|kama|how many, how much} {זְמַן|zman|time} {דָּוִד|david|David} {גָּר|gar|live, lives (a man)} {בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv}?",
"How long has David been living in Tel Aviv?",
"{כְּבָר|kvar|already} {חָמֵשׁ|chamesh|five} {שָׁנִים|shanim|years}.",
"Five years already."
],
[
"{מָתַי|matai|when} {הֵם|hem|they (men, or a group)} {עָבְרוּ|avru|they moved; passed} {לְתֵל|letel|to Tel} {אָבִיב|aviv|Aviv}?",
"When did they move to Tel Aviv?",
"{אַחֲרֵי|acharei|after} {שֶׁהַבַּת|shehabat|that the daughter} {נוֹלְדָה|nolda|she was born}.",
"After their daughter was born."
],
[
"{מָה|ma|what} {עֲדַיִן|adayin|still · עֲדַיִן לֹא = not yet} {בַּחֶדֶר|bacheder|in the room}?",
"What's still in the room?",
"{חֲצִי|chatsi|half · חֲצִי שָׁעָה = half an hour} {מֵהַדְּבָרִים|mehadvarim|of the things}.",
"Half the things."
],
[
"{כַּמָּה|kama|how many, how much} {זְמַן|zman|time} {הוּא|hu|he} {לוֹמֵד|lomed|learn, study (a man)} {עִבְרִית|ivrit|Hebrew}?",
"How long has he been learning Hebrew?",
"{כְּבָר|kvar|already} {שָׁנָה|shana|a year}.",
"A year already."
],
[
"{מָה|ma|what} {הוּא|hu|he} {יַעֲשֶׂה|ya'ase|he will do} {לִפְנֵי|lifnei|before; ago} {שֶׁהוּא|shehu|that he} {יַחֲזוֹר|yachzor|he will come back} {הַבַּיְתָה|habayta|home (to home)}?",
"What will he do before he goes back home?",
"{הוּא|hu|he} {יֵלֵךְ|yelech|he'll go} {לַשִּׁיעוּר|lashi'ur|to the lesson} {שֶׁל|shel|of, belonging to} {מוֹר|mor|Mor, your teacher}.",
"He'll go to Mor's lesson."
],
[
"{כַּמָּה|kama|how many, how much} {זְמַן|zman|time} {אַתָּה|ata|you (to a man)} {לוֹמֵד|lomed|learn, study (a man)} {עִבְרִית|ivrit|Hebrew}? // {כַּמָּה|kama|how many, how much} {זְמַן|zman|time} {אַתְּ|at|you (to a woman)} {לוֹמֶדֶת|lomedet|learn, study (a woman)} {עִבְרִית|ivrit|Hebrew}?",
"How long have you been learning Hebrew?",
"{אֲנִי|ani|I} {לוֹמֵד|lomed|learn, study (a man)} {כְּבָר|kvar|already}… // {אֲנִי|ani|I} {לוֹמֶדֶת|lomedet|learn, study (a woman)} {כְּבָר|kvar|already}…",
"I've been learning for…"
],
[
"{כַּמָּה|kama|how many, how much} {זְמַן|zman|time} {אַתָּה|ata|you (to a man)} {גָּר|gar|live, lives (a man)} {בַּדִּירָה|badira|in the apartment} {שֶׁלְּךָ|shelcha|your, yours (to a man)}? // {כַּמָּה|kama|how many, how much} {זְמַן|zman|time} {אַתְּ|at|you (to a woman)} {גָּרָה|gara|live, lives (a woman)} {בַּדִּירָה|badira|in the apartment} {שֶׁלָּךְ|shelach|your, yours (to a woman)}?",
"How long have you been living in your apartment?",
"{כְּבָר|kvar|already}… {שָׁנִים|shanim|years}.",
"For … years."
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, does (a man)} {אַחֲרֵי|acharei|after} {שֶׁאַתָּה|she'ata|that you (to a man)} {קָם|kam|get up, gets up (a man)}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {עוֹשָׂה|osa|do, does (a woman)} {אַחֲרֵי|acharei|after} {שֶׁאַתְּ|she'at|that you (to a woman)} {קָמָה|kama|get up, gets up (a woman)}?",
"What do you do after you get up?",
"{אַחֲרֵי|acharei|after} {שֶׁאֲנִי|she'ani|that I} {קָם|kam|get up, gets up (a man)}, {אֲנִי|ani|I} {שׁוֹתֶה|shote|drink, drinks (a man)} {קָפֶה|kafe|coffee}.",
"After I get up, I drink coffee."
],
[
"{מָה|ma|what} {תַּעֲשֶׂה|ta'ase|you will do (to a man)} {לִפְנֵי|lifnei|before; ago} {שֶׁתֵּצֵא|shetetse|that you will go out (to a man)} {מָחָר|machar|tomorrow}? // {מָה|ma|what} {תַּעֲשִׂי|ta'asi|you will do (to a woman)} {לִפְנֵי|lifnei|before; ago} {שֶׁתֵּצְאִי|shetets'i|that you will go out (to a woman)} {מָחָר|machar|tomorrow}?",
"What will you do before you go out tomorrow?",
"{לִפְנֵי|lifnei|before; ago} {שֶׁאֵצֵא|she'etse|that I will go out}, {אֶתְלַבֵּשׁ|etlabesh|I will get dressed}.",
"Before I go out, I'll get dressed."
]
],
"s": [
[
"How long have you been here?",
"{כַּמָּה|kama|how many, how much} {זְמַן|zman|time} {אַתָּה|ata|you (to a man)} {פֹּה|po|here}?"
],
[
"Since when?",
"{מִמָּתַי|mimatai|since when}?"
],
[
"Is he still asleep?",
"{הוּא|hu|he} {עֲדַיִן|adayin|still · עֲדַיִן לֹא = not yet} {יָשֵׁן|yashen|sleep, sleeps (a man)}?"
]
],
"x": [
[
"I've been living here for three years.",
"{אֲנִי|ani|I} {גָּר|gar|live, lives (a man)} {פֹּה|po|here} {כְּבָר|kvar|already} {שָׁלוֹשׁ|shalosh|three} {שָׁנִים|shanim|years}."
],
[
"Since then I've been learning Hebrew.",
"{מֵאָז|me'az|since; since then} {אֲנִי|ani|I} {לוֹמֵד|lomed|learn, study (a man)} {עִבְרִית|ivrit|Hebrew}."
],
[
"After we ate, we went out.",
"{אַחֲרֵי|acharei|after} {שֶׁאָכַלְנוּ|she'achalnu|that we ate}, {יָצָאנוּ|yatsanu|we went out}."
],
[
"Before I go out, I'll call.",
"{לִפְנֵי|lifnei|before; ago} {שֶׁאֵצֵא|she'etse|that I will go out}, {אֶתְקַשֵּׁר|etkasher|I will call}."
],
[
"She's still at work.",
"{הִיא|hi|she} {עֲדַיִן|adayin|still · עֲדַיִן לֹא = not yet} {בָּעֲבוֹדָה|ba'avoda|at work}."
]
]
},
{
"n": 85,
"id": "sp85",
"u": 12,
"t": "Past, present and future",
"he": "עבר, הווה, עתיד",
"sub": "No new words. One long conversation with every time and every family. You did it!",
"tb": [],
"cj": [],
"w": [],
"p": [
"Now you can tell what was, what is, and what will be. Listen for the time words: <span class=bkin dir=rtl>{פַּעַם|pa'am|once; a time · אַף פַּעַם = never}</span>, <span class=bkin dir=rtl>{אֶתְמוֹל|etmol|yesterday}</span>, <span class=bkin dir=rtl>{עַכְשָׁיו|achshav|now}</span>, <span class=bkin dir=rtl>{כְּבָר|kvar|already}</span>, <span class=bkin dir=rtl>{מָחָר|machar|tomorrow}</span>, <span class=bkin dir=rtl>{בַּשָּׁנָה|bashana|in the year} {הַבָּאָה|haba'a|next (feminine) · בְּשַׁבָּת הַבָּאָה = next Saturday}</span>."
],
"d": [
[
"מור",
"{דָּוִד|david|David}, {אֵיפֹה|eifo|where} {הָיִיתָ|hayita|you were (to a man)} {לִפְנֵי|lifnei|before; ago} {שָׁנָה|shana|a year}?",
"David, where were you a year ago?"
],
[
"דוד",
"{לִפְנֵי|lifnei|before; ago} {שָׁנָה|shana|a year} {גַּרְתִּי|garti|I lived} {בְּלוֹנְדוֹן|belondon|in London}, {וְלֹא|velo|and no, not} {דִּבַּרְתִּי|dibarti|I spoke} {עִבְרִית|ivrit|Hebrew}.",
"A year ago I lived in London, and I didn't speak Hebrew."
],
[
"מור",
"{וְעַכְשָׁיו|ve'achshav|and now}?",
"And now?"
],
[
"דוד",
"{עַכְשָׁיו|achshav|now} {אֲנִי|ani|I} {גָּר|gar|live, lives (a man)} {בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv}, {וַאֲנִי|va'ani|and I} {מְדַבֵּר|medaber|speak, speaks (a man)} {כָּל|kol|every · כָּל יוֹם = every day} {יוֹם|yom|day}.",
"Now I live in Tel Aviv, and I speak every day."
],
[
"מור",
"{מָה|ma|what} {הָיָה|haya|was, it was} {הֲכִי|hachi|the most · הֲכִי טוֹב = the best} {קָשֶׁה|kashe|hard, difficult (masculine)}?",
"What was the hardest?"
],
[
"דוד",
"{הֶעָבָר|he'avar|the past (tense)}! {לֹא|lo|no, not} {זָכַרְתִּי|zacharti|I remembered} {אֵיזוֹ|eizo|which (feminine)} {מִשְׁפָּחָה|mishpacha|a family} {זֹאת|zot|this (for a feminine word)}.",
"The past! I didn't remember which family it was."
],
[
"מור",
"{וְמָה|vema|and what} {תַּעֲשֶׂה|ta'ase|you will do (to a man)} {בַּשָּׁנָה|bashana|in the year} {הַבָּאָה|haba'a|next (feminine) · בְּשַׁבָּת הַבָּאָה = next Saturday}?",
"And what will you do next year?"
],
[
"דוד",
"{אֲנִי|ani|I} {אָמוּר|amur|supposed to (a man)} {לְהַתְחִיל|lehatchil|to start, to begin} {עֲבוֹדָה|avoda|work, a job} {חֲדָשָׁה|chadasha|new (feminine)}. {אֲנִי|ani|I} {מְקַוֶּה|mekave|hope, hopes (a man)} {שֶׁאֲדַבֵּר|she'adaber|that I will speak} {שָׁם|sham|there} {רַק|rak|only, just} {עִבְרִית|ivrit|Hebrew}.",
"I'm supposed to start a new job. I hope I'll speak only Hebrew there."
],
[
"מור",
"{אֲנִי|ani|I} {בָּטוּחַ|batu'ach|sure (a man)} {שֶׁזֶּה|sheze|that this, it} {יִהְיֶה|yihye|will be, it will be} {מְצוּיָּן|metsuyan|excellent, great}.",
"I'm sure it'll be excellent."
],
[
"דוד",
"{תּוֹדָה|toda|thank you, thanks}, {מוֹר|mor|Mor, your teacher}! {הַשִּׁיעוּרִים|hashi'urim|the lessons} {עָזְרוּ|azru|they helped} {לִי|li|to me · יֵשׁ לִי = I have} {מְאוֹד|me'od|very}.",
"Thanks, Mor! The lessons helped me a lot."
]
],
"q": [
[
"{אֵיפֹה|eifo|where} {דָּוִד|david|David} {גָּר|gar|live, lives (a man)} {לִפְנֵי|lifnei|before; ago} {שָׁנָה|shana|a year}?",
"Where did David live a year ago?",
"{בְּלוֹנְדוֹן|belondon|in London}.",
"In London."
],
[
"{אֵיפֹה|eifo|where} {הוּא|hu|he} {גָּר|gar|live, lives (a man)} {עַכְשָׁיו|achshav|now}?",
"Where does he live now?",
"{בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv}.",
"In Tel Aviv."
],
[
"{מָה|ma|what} {הָיָה|haya|was, it was} {הֲכִי|hachi|the most · הֲכִי טוֹב = the best} {קָשֶׁה|kashe|hard, difficult (masculine)}?",
"What was the hardest?",
"{הֶעָבָר|he'avar|the past (tense)}.",
"The past."
],
[
"{מָה|ma|what} {הוּא|hu|he} {אָמוּר|amur|supposed to (a man)} {לַעֲשׂוֹת|la'asot|to do} {בַּשָּׁנָה|bashana|in the year} {הַבָּאָה|haba'a|next (feminine) · בְּשַׁבָּת הַבָּאָה = next Saturday}?",
"What is he supposed to do next year?",
"{לְהַתְחִיל|lehatchil|to start, to begin} {עֲבוֹדָה|avoda|work, a job} {חֲדָשָׁה|chadasha|new (feminine)}.",
"To start a new job."
],
[
"{מָה|ma|what} {הוּא|hu|he} {מְקַוֶּה|mekave|hope, hopes (a man)}?",
"What does he hope?",
"{שֶׁהוּא|shehu|that he} {יְדַבֵּר|yedaber|he will speak} {שָׁם|sham|there} {רַק|rak|only, just} {עִבְרִית|ivrit|Hebrew}.",
"That he'll speak only Hebrew there."
],
[
"{אֵיפֹה|eifo|where} {הָיִיתָ|hayita|you were (to a man)} {לִפְנֵי|lifnei|before; ago} {שָׁנָה|shana|a year}? // {אֵיפֹה|eifo|where} {הָיִית|hayit|you were (to a woman)} {לִפְנֵי|lifnei|before; ago} {שָׁנָה|shana|a year}?",
"Where were you a year ago?",
"{לִפְנֵי|lifnei|before; ago} {שָׁנָה|shana|a year} {הָיִיתִי|hayiti|I was}…",
"A year ago I was…"
],
[
"{מָה|ma|what} {אַתָּה|ata|you (to a man)} {עוֹשֶׂה|ose|do, does (a man)} {עַכְשָׁיו|achshav|now} {שֶׁלֹּא|shelo|that no, not} {עָשִׂיתָ|asita|you did (to a man)} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never}? // {מָה|ma|what} {אַתְּ|at|you (to a woman)} {עוֹשָׂה|osa|do, does (a woman)} {עַכְשָׁיו|achshav|now} {שֶׁלֹּא|shelo|that no, not} {עָשִׂית|asit|you did (to a woman)} {פַּעַם|pa'am|once; a time · אַף פַּעַם = never}?",
"What do you do now that you didn't do before?",
"{עַכְשָׁיו|achshav|now} {אֲנִי|ani|I}…",
"Now I…"
],
[
"{מָה|ma|what} {הָיָה|haya|was, it was} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have} {הֲכִי|hachi|the most · הֲכִי טוֹב = the best} {קָשֶׁה|kashe|hard, difficult (masculine)} {בְּעִבְרִית|be'ivrit|in Hebrew}? // {מָה|ma|what} {הָיָה|haya|was, it was} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have} {הֲכִי|hachi|the most · הֲכִי טוֹב = the best} {קָשֶׁה|kashe|hard, difficult (masculine)} {בְּעִבְרִית|be'ivrit|in Hebrew}?",
"What was hardest for you in Hebrew?",
"{הֲכִי|hachi|the most · הֲכִי טוֹב = the best} {קָשֶׁה|kashe|hard, difficult (masculine)} {הָיָה|haya|was, it was}…",
"The hardest was…"
],
[
"{מָה|ma|what} {תַּעֲשֶׂה|ta'ase|you will do (to a man)} {בַּשָּׁנָה|bashana|in the year} {הַבָּאָה|haba'a|next (feminine) · בְּשַׁבָּת הַבָּאָה = next Saturday}? // {מָה|ma|what} {תַּעֲשִׂי|ta'asi|you will do (to a woman)} {בַּשָּׁנָה|bashana|in the year} {הַבָּאָה|haba'a|next (feminine) · בְּשַׁבָּת הַבָּאָה = next Saturday}?",
"What will you do next year?",
"{בַּשָּׁנָה|bashana|in the year} {הַבָּאָה|haba'a|next (feminine) · בְּשַׁבָּת הַבָּאָה = next Saturday} {אֲנִי|ani|I}…",
"Next year I…"
]
],
"s": [
[
"Where were you a year ago?",
"{אֵיפֹה|eifo|where} {הָיִיתָ|hayita|you were (to a man)} {לִפְנֵי|lifnei|before; ago} {שָׁנָה|shana|a year}?"
],
[
"What was the hardest?",
"{מָה|ma|what} {הָיָה|haya|was, it was} {הֲכִי|hachi|the most · הֲכִי טוֹב = the best} {קָשֶׁה|kashe|hard, difficult (masculine)}?"
],
[
"What will you do next year?",
"{מָה|ma|what} {תַּעֲשֶׂה|ta'ase|you will do (to a man)} {בַּשָּׁנָה|bashana|in the year} {הַבָּאָה|haba'a|next (feminine) · בְּשַׁבָּת הַבָּאָה = next Saturday}?"
]
],
"x": [
[
"A year ago I lived in London.",
"{לִפְנֵי|lifnei|before; ago} {שָׁנָה|shana|a year} {גַּרְתִּי|garti|I lived} {בְּלוֹנְדוֹן|belondon|in London}."
],
[
"Now I speak every day.",
"{עַכְשָׁיו|achshav|now} {אֲנִי|ani|I} {מְדַבֵּר|medaber|speak, speaks (a man)} {כָּל|kol|every · כָּל יוֹם = every day} {יוֹם|yom|day}."
],
[
"I'm supposed to start a new job.",
"{אֲנִי|ani|I} {אָמוּר|amur|supposed to (a man)} {לְהַתְחִיל|lehatchil|to start, to begin} {עֲבוֹדָה|avoda|work, a job} {חֲדָשָׁה|chadasha|new (feminine)}."
],
[
"I hope I'll speak only Hebrew.",
"{אֲנִי|ani|I} {מְקַוֶּה|mekave|hope, hopes (a man)} {שֶׁאֲדַבֵּר|she'adaber|that I will speak} {רַק|rak|only, just} {עִבְרִית|ivrit|Hebrew}."
],
[
"The lessons helped me a lot.",
"{הַשִּׁיעוּרִים|hashi'urim|the lessons} {עָזְרוּ|azru|they helped} {לִי|li|to me · יֵשׁ לִי = I have} {מְאוֹד|me'od|very}."
]
]
},
{
"n": 86,
"id": "spx7",
"u": "x",
"t": "Natural Hebrew",
"he": "סבבה, יאללה, בכיף",
"sub": "For students who already speak: the mistakes almost everyone makes, and the words Israelis really use.",
"tb": [],
"cj": [],
"w": [
[
"סַבַּבָּה","sababa",
"OK, cool, fine (spoken)"
],
[
"יַאלְלָה","yalla",
"come on, let's go; OK, bye (spoken)"
],
[
"בְּכֵיף","bekef",
"gladly, with pleasure (spoken)"
],
[
"מַצָּב","matsav",
"a situation · אֵין מַצָּב = no way! (spoken)"
],
[
"אַחְלָה","achla",
"great, excellent (spoken)"
],
[
"נוּ","nu",
"well? come on! (spoken)"
],
[
"וַאלְלָה","wala",
"really? wow (spoken)"
],
[
"תַּכְלֶס","tachles",
"basically, bottom line (spoken)"
],
[
"נִתְרָאֶה","nitra'e",
"see you!"
]
],
"p": [
"<b>I have</b>: <span class=bkin dir=rtl>{יֵשׁ|yesh|there is, there are} {לִי|li|to me · יֵשׁ לִי = I have} {אָח|ach|a brother}.</span> = I have a brother. Not <s>אני יש אח</s>.",
"<b>I want you to</b>: <span class=bkin dir=rtl>{אֲנִי|ani|I} {רוֹצֶה|rotse|want, wants (a man)} {שֶׁתָּבוֹא|shetavo|that you will come (to a man)}.</span> = I want you to come. שֶׁ + the future. Not <s>אני רוצה אותך לבוא</s>: that is English word order.",
"<b>Help, wait, call</b> take <span class=bkin dir=rtl>{לְ|le|to}</span>: <span class=bkin dir=rtl>{עָזַרְתִּי|azarti|I helped} {לוֹ|lo|to him · יֵשׁ לוֹ = he has}</span> = I helped him, <span class=bkin dir=rtl>{חִכִּיתִי|chikiti|I waited} {לָךְ|lach|to you (to a woman) · יֵשׁ לָךְ = you have}</span> = I waited for you, <span class=bkin dir=rtl>{הִתְקַשַּׁרְתִּי|hitkasharti|I called} {לְדָנָה|ledana|to Dana}</span> = I called Dana. Not <s>עזרתי אותו</s>.",
"<b>Ask, meet, see</b> take <span class=bkin dir=rtl>{אֶת|et|(marks a definite object; not translated)}</span>: <span class=bkin dir=rtl>{שָׁאַלְתִּי|sha'alti|I asked} {אוֹתוֹ|oto|him, it}</span> = I asked him, <span class=bkin dir=rtl>{פָּגַשְׁתִּי|pagashti|I met} {אֶת|et|(marks a definite object; not translated)} {דָּנָה|dana|Dana}</span> = I met Dana. Not <s>שאלתי לו</s>, not <s>פגשתי עם דנה</s>. With <span class=bkin dir=rtl>{עִם|im|with}</span> it's <span class=bkin dir=rtl>{נִפְגַּשְׁתִּי|nifgashti|I met} {עִם|im|with} {דָּנָה|dana|Dana}</span>.",
"<span class=bkin dir=rtl>{אֶת|et|(marks a definite object; not translated)}</span> before every definite thing: <span class=bkin dir=rtl>{רָאִיתִי|ra'iti|I saw} {אֶת|et|(marks a definite object; not translated)} {הַסֶּרֶט|haseret|the movie}</span> = I saw the film. Not <s>ראיתי הסרט</s>.",
"<b>Know</b> a person or a place = <span class=bkin dir=rtl>{מַכִּיר|makir|know, knows (a man)}</span>. Know a fact = <span class=bkin dir=rtl>{יוֹדֵעַ|yode'a|know, knows (a man)}</span>: <span class=bkin dir=rtl>{אֲנִי|ani|I} {מַכִּיר|makir|know, knows (a man)} {אֶת|et|(marks a definite object; not translated)} {דָּנָה|dana|Dana}</span>, <span class=bkin dir=rtl>{אֲנִי|ani|I} {יוֹדֵעַ|yode'a|know, knows (a man)} {אֵיפֹה|eifo|where} {הִיא|hi|she}</span>.",
"<b>Age</b>: <span class=bkin dir=rtl>{אֲנִי|ani|I} {בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?} {עֶשְׂרִים|esrim|twenty}</span> = I'm twenty. A woman: <span class=bkin dir=rtl>{אֲנִי|ani|I} {בַּת|bat|aged (a woman, a girl) · בַּת כַּמָּה? = how old?} {עֶשְׂרִים|esrim|twenty}</span>. Not <s>יש לי עשרים שנה</s>.",
"<b>Numbers</b>: a masculine word takes the form with <b>-a</b>: <span class=bkin dir=rtl>{שְׁלוֹשָׁה|shlosha|three (with a masculine word)} {יְלָדִים|yeladim|children}</span>, <span class=bkin dir=rtl>{חֲמִשָּׁה|chamisha|five (with a masculine word)} {שְׁקָלִים|shkalim|shekels}</span>. A feminine word takes the short form: <span class=bkin dir=rtl>{שָׁלוֹשׁ|shalosh|three} {שָׁנִים|shanim|years}</span>, <span class=bkin dir=rtl>{חָמֵשׁ|chamesh|five} {דַּקּוֹת|dakot|minutes}</span>. Yes, the other way round from what you'd expect!",
"<b>Spoken words</b> you'll hear every day: <span class=bkin dir=rtl>{סַבַּבָּה|sababa|OK, cool, fine (spoken)}</span> <span class=bkin dir=rtl>{יַאלְלָה|yalla|come on, let's go; OK, bye (spoken)}</span> <span class=bkin dir=rtl>{בְּכֵיף|bekef|gladly, with pleasure (spoken)}</span> <span class=bkin dir=rtl>{אַחְלָה|achla|great, excellent (spoken)}</span> <span class=bkin dir=rtl>{נוּ|nu|well? come on! (spoken)}</span> <span class=bkin dir=rtl>{וַאלְלָה|wala|really? wow (spoken)}</span> <span class=bkin dir=rtl>{תַּכְלֶס|tachles|basically, bottom line (spoken)}</span>",
"<span class=bkin dir=rtl>{מָה|ma|what} {קוֹרֶה|kore|happens · מָה קוֹרֶה? = what's up?}?</span> = What's up?",
"<span class=bkin dir=rtl>{אֵין|ein|there isn't, there aren't} {מַצָּב|matsav|a situation · אֵין מַצָּב = no way! (spoken)}!</span> = No way!"
],
"d": [
[
"יוסי",
"{נוּ|nu|well? come on! (spoken)}, {מָה|ma|what} {קוֹרֶה|kore|happens · מָה קוֹרֶה? = what's up?}?",
"So, what's up?"
],
[
"דנה",
"{סַבַּבָּה|sababa|OK, cool, fine (spoken)}. {אַתָּה|ata|you (to a man)} {בָּא|ba|come, comes (a man)} {הָעֶרֶב|ha'erev|this evening, tonight} {לַמְּסִיבָּה|lamesiba|to the party}?",
"Fine. Are you coming to the party tonight?"
],
[
"יוסי",
"{אֵין|ein|there isn't, there aren't} {מַצָּב|matsav|a situation · אֵין מַצָּב = no way! (spoken)}, {אֲנִי|ani|I} {גָּמוּר|gamur|finished; wiped out (spoken: I'm exhausted)} {מֵהָעֲבוֹדָה|meha'avoda|from work}.",
"No way, I'm wiped out from work."
],
[
"דנה",
"{נוּ|nu|well? come on! (spoken)}, {יַאלְלָה|yalla|come on, let's go; OK, bye (spoken)}! {יִהְיֶה|yihye|will be, it will be} {אַחְלָה|achla|great, excellent (spoken)}.",
"Oh come on! It'll be great."
],
[
"יוסי",
"{טוֹב|tov|good, well}, {אֲבָל|aval|but} {רַק|rak|only, just} {לְשָׁעָה|lesha'a|for an hour}.",
"OK, but only for an hour."
],
[
"דנה",
"{בְּכֵיף|bekef|gladly, with pleasure (spoken)}. {אֶקַּח|ekach|I will take} {אוֹתְךָ|otcha|you (to a man)} {בְּשֶׁבַע|besheva|at seven}?",
"Gladly. Shall I pick you up at seven?"
],
[
"יוסי",
"{וַאלְלָה|wala|really? wow (spoken)}, {תּוֹדָה|toda|thank you, thanks}! {תַּכְלֶס|tachles|basically, bottom line (spoken)}, {אֲנִי|ani|I} {לֹא|lo|no, not} {רוֹצֶה|rotse|want, wants (a man)} {לִנְסוֹעַ|linso'a|to go, to travel (by bus, car, train)} {לְבַד|levad|alone, by myself}.",
"Really, thanks! Basically, I don't want to go alone."
],
[
"דנה",
"{יַאלְלָה|yalla|come on, let's go; OK, bye (spoken)}, {נִתְרָאֶה|nitra'e|see you!}!",
"OK, see you!"
]
],
"q": [
[
"{לָמָּה|lama|why} {יוֹסִי|yosi|Yossi} {לֹא|lo|no, not} {רָצָה|ratsa|he wanted} {לָבוֹא|lavo|to come}?",
"Why didn't Yossi want to come?",
"{הוּא|hu|he} {הָיָה|haya|was, it was} {גָּמוּר|gamur|finished; wiped out (spoken: I'm exhausted)} {מֵהָעֲבוֹדָה|meha'avoda|from work}.",
"He was wiped out from work."
],
[
"{כַּמָּה|kama|how many, how much} {זְמַן|zman|time} {הוּא|hu|he} {יִשָּׁאֵר|yisha'er|he will stay}?",
"How long will he stay?",
"{רַק|rak|only, just} {שָׁעָה|sha'a|an hour; o'clock}.",
"Only an hour."
],
[
"{מִי|mi|who} {יִקַּח|yikach|he will take} {אוֹתוֹ|oto|him, it}?",
"Who will pick him up?",
"{דָּנָה|dana|Dana}.",
"Dana."
],
[
"{מָה|ma|what} {אוֹמְרִים|omrim|say (men, or a group)} {כְּשֶׁהַכֹּל|kshehakol|when everything} {בְּסֵדֶר|beseder|fine, OK}?",
"What do you say when everything's fine?",
"{סַבַּבָּה|sababa|OK, cool, fine (spoken)}!",
"Cool!"
],
[
"{מָה|ma|what} {אוֹמְרִים|omrim|say (men, or a group)} {כְּשֶׁמִּישֶׁהוּ|keshemishehu|when someone} {מְבַקֵּשׁ|mevakesh|ask for, asks for (a man)} {טוֹבָה|tova|a favor · תַּעֲשֶׂה לִי טוֹבָה? = will you do me a favor?}?",
"What do you say when someone asks you a favor?",
"{בְּכֵיף|bekef|gladly, with pleasure (spoken)}!",
"Gladly!"
],
[
"{מָה|ma|what} {אוֹמְרִים|omrim|say (men, or a group)} {כְּשֶׁאַתָּה|ksheata|when you (to a man)} {לֹא|lo|no, not} {רוֹצֶה|rotse|want, wants (a man)}?",
"What do you say when you really don't want to?",
"{אֵין|ein|there isn't, there aren't} {מַצָּב|matsav|a situation · אֵין מַצָּב = no way! (spoken)}!",
"No way!"
],
[
"{מָה|ma|what} {קוֹרֶה|kore|happens · מָה קוֹרֶה? = what's up?}?",
"What's up?",
"{סַבַּבָּה|sababa|OK, cool, fine (spoken)}, {וְאִתְּךָ|ve'itcha|and with you (to a man)}? // {סַבַּבָּה|sababa|OK, cool, fine (spoken)}, {וְאִתָּךְ|ve'itach|and with you (to a woman)}?",
"Fine, and you?"
],
[
"{אַתָּה|ata|you (to a man)} {מַכִּיר|makir|know, knows (a man)} {אֶת|et|(marks a definite object; not translated)} {הַמּוֹרֶה|hamore|the teacher (a man)} {שֶׁלִּי|sheli|my, mine}? // {אַתְּ|at|you (to a woman)} {מַכִּירָה|makira|know, knows (a woman)} {אֶת|et|(marks a definite object; not translated)} {הַמּוֹרֶה|hamore|the teacher (a man)} {שֶׁלִּי|sheli|my, mine}?",
"Do you know my teacher?",
"{כֵּן|ken|yes}, {אֲנִי|ani|I} {מַכִּיר|makir|know, knows (a man)} {אוֹתוֹ|oto|him, it}. // {כֵּן|ken|yes}, {אֲנִי|ani|I} {מַכִּירָה|makira|know, knows (a woman)} {אוֹתוֹ|oto|him, it}.",
"Yes, I know him."
],
[
"{בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?} {כַּמָּה|kama|how many, how much} {אַתָּה|ata|you (to a man)}? // {בַּת|bat|aged (a woman, a girl) · בַּת כַּמָּה? = how old?} {כַּמָּה|kama|how many, how much} {אַתְּ|at|you (to a woman)}?",
"How old are you?",
"{אֲנִי|ani|I} {בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?}… // {אֲנִי|ani|I} {בַּת|bat|aged (a woman, a girl) · בַּת כַּמָּה? = how old?}…",
"I'm…"
]
],
"s": [
[
"What's up?",
"{מָה|ma|what} {קוֹרֶה|kore|happens · מָה קוֹרֶה? = what's up?}?"
],
[
"No way!",
"{אֵין|ein|there isn't, there aren't} {מַצָּב|matsav|a situation · אֵין מַצָּב = no way! (spoken)}!"
],
[
"See you!",
"{נִתְרָאֶה|nitra'e|see you!}!"
]
],
"x": [
[
"Fix it: אני יש אח",
"{יֵשׁ|yesh|there is, there are} {לִי|li|to me · יֵשׁ לִי = I have} {אָח|ach|a brother}."
],
[
"Fix it: אני רוצה אותך לבוא",
"{אֲנִי|ani|I} {רוֹצֶה|rotse|want, wants (a man)} {שֶׁתָּבוֹא|shetavo|that you will come (to a man)}."
],
[
"Fix it: עזרתי אותו",
"{עָזַרְתִּי|azarti|I helped} {לוֹ|lo|to him · יֵשׁ לוֹ = he has}."
],
[
"Fix it: חיכיתי אותך",
"{חִכִּיתִי|chikiti|I waited} {לְךָ|lecha|to you (to a man) · יֵשׁ לְךָ = you have}."
],
[
"Fix it: שאלתי לו",
"{שָׁאַלְתִּי|sha'alti|I asked} {אוֹתוֹ|oto|him, it}."
],
[
"Fix it: פגשתי עם דנה",
"{פָּגַשְׁתִּי|pagashti|I met} {אֶת|et|(marks a definite object; not translated)} {דָּנָה|dana|Dana}."
],
[
"Fix it: ראיתי הסרט",
"{רָאִיתִי|ra'iti|I saw} {אֶת|et|(marks a definite object; not translated)} {הַסֶּרֶט|haseret|the movie}."
],
[
"Fix it: אני יודע את דנה",
"{אֲנִי|ani|I} {מַכִּיר|makir|know, knows (a man)} {אֶת|et|(marks a definite object; not translated)} {דָּנָה|dana|Dana}."
],
[
"Fix it: יש לי עשרים שנה",
"{אֲנִי|ani|I} {בֶּן|ben|aged (a man, a boy) · בֶּן כַּמָּה? = how old?} {עֶשְׂרִים|esrim|twenty}."
],
[
"Fix it: שלוש ילדים",
"{שְׁלוֹשָׁה|shlosha|three (with a masculine word)} {יְלָדִים|yeladim|children}."
]
]
}
];
const BKUREAL = {"1": {"kind": "chat", "t": "A WhatsApp chat", "lead": "Dana and Yossi are texting. Read it out loud, one part each. Then swap.", "head": "", "headen": "", "lines": [["דנה", "{שָׁלוֹם|shalom|hello} {יוֹסִי|yosi|Yossi}! {מָה|ma|what} {נִשְׁמָע|nishma|heard · מָה נִשְׁמָע = what's up?}?", "Hi Yossi! What's up?"], ["יוסי", "{הַכֹּל|hakol|everything} {טוֹב|tov|good, well}, {תּוֹדָה|toda|thank you, thanks}. {וְאַתְּ|ve'at|and you (to a woman)}?", "All good, thanks. And you?"], ["דנה", "{מְצוּיָּן|metsuyan|excellent, great}! {אֲנִי|ani|I} {בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv} {עַכְשָׁיו|achshav|now}.", "Great! I'm in Tel Aviv now."], ["יוסי", "{גַּם|gam|also, too} {אֲנִי|ani|I}! {אַתְּ|at|you (to a woman)} {רוֹצָה|rotsa|want, wants (a woman)} {קָפֶה|kafe|coffee}?", "Me too! Do you want coffee?"], ["דנה", "{כֵּן|ken|yes}, {וְגַם|vegam|and also} {פָלָאפֶל|falafel|falafel}!", "Yes, and falafel too!"], ["יוסי", "{אֵיפֹה|eifo|where} {אַתְּ|at|you (to a woman)}?", "Where are you?"], ["דנה", "{פֹּה|po|here}!", "Here!"]]}, "2": {"kind": "sign", "t": "An apartment ad", "lead": "You see this ad on a wall in Tel Aviv. Read it out loud. What do you know about the apartment?", "head": "{דִּירָה|dira|an apartment} {בְּתֵל|betel|in Tel} {אָבִיב|aviv|Aviv}", "headen": "An apartment in Tel Aviv", "lines": [["", "{דִּירָה|dira|an apartment} {חֲדָשָׁה|chadasha|new (feminine)}!", "A new apartment!"], ["", "{שְׁנֵי|shnei|two (before a masculine word)} {חֲדָרִים|chadarim|rooms} {גְּדוֹלִים|gdolim|big (plural)}.", "Two big rooms."], ["", "{לְיַד|leyad|near, next to} {הַיָּם|hayam|the sea}.", "Next to the sea."], ["", "{יֵשׁ|yesh|there is, there are} {פַּארְק|park|a park} {וְמִסְעָדוֹת|vemis'adot|and restaurants}.", "There's a park and restaurants."], ["", "{רוֹצִים|rotsim|want (men, or a group)} {לִרְאוֹת|lir'ot|to see}? {מָחָר|machar|tomorrow} {בָּעֶרֶב|ba'erev|in the evening}!", "Want to see it? Tomorrow evening!"]]}, "3": {"kind": "sign", "t": "A note on the board", "lead": "This note hangs on a board at work. Read it out loud. When is the lesson?", "head": "{שִׁיעוּר|shi'ur|a lesson} {עִבְרִית|ivrit|Hebrew}", "headen": "A Hebrew lesson", "lines": [["", "{בְּיוֹם|beyom|on (… day)} {שֵׁנִי|sheni|second · יוֹם שֵׁנִי = Monday} {וֶבְּיוֹם|vebeyom|and on (… day)} {חֲמִישִׁי|chamishi|fifth · יוֹם חֲמִישִׁי = Thursday}", "On Monday and on Thursday"], ["", "{בְּשָׁעָה|besha'a|at (… o'clock)} {שֵׁשׁ|shesh|six} {וָחֵצִי|vachetsi|and a half · שֶׁבַע וָחֵצִי = half past seven} {בָּעֶרֶב|ba'erev|in the evening},", "at half past six in the evening,"], ["", "{אַחֲרֵי|acharei|after} {הָעֲבוֹדָה|ha'avoda|work · אַחֲרֵי הָעֲבוֹדָה = after work}.", "after work."], ["", "{אוֹהֲבִים|ohavim|love, like (men, or a group)} {לְדַבֵּר|ledaber|to speak, to talk} {עִבְרִית|ivrit|Hebrew}?", "Do you like speaking Hebrew?"], ["", "{יֵשׁ|yesh|there is, there are} {קָפֶה|kafe|coffee} {וְתֵה|vete|and tea}!", "There's coffee and tea!"]]}, "4": {"kind": "menu", "t": "A café menu", "lead": "Read the menu out loud, with the prices. Then order something and ask how much it costs.", "head": "{קָפֶה|kafe|coffee} {דָּנָה|dana|Dana}", "headen": "Café Dana", "lines": [["", "{קָפֶה|kafe|coffee} · 12 {שְׁקָלִים|shkalim|shekels}", "Coffee · 12 shekels"], ["", "{תֵּה|te|tea} · 10 {שְׁקָלִים|shkalim|shekels}", "Tea · 10 shekels"], ["", "{מִיץ|mits|juice} · 15 {שְׁקָלִים|shkalim|shekels}", "Juice · 15 shekels"], ["", "{פָלָאפֶל|falafel|falafel} · 25 {שְׁקָלִים|shkalim|shekels}", "Falafel · 25 shekels"], ["", "{סָלָט|salat|a salad} · 40 {שְׁקָלִים|shkalim|shekels}", "Salad · 40 shekels"], ["", "{הַכֹּל|hakol|everything} {טוֹב|tov|good, well} {וְזוֹל|vezol|and cheap (masculine)}!", "Everything is good and cheap!"]]}, "5": {"kind": "chat", "t": "A WhatsApp invitation", "lead": "Michal invites David to her party. Read it out loud, one part each. How does he get there?", "head": "", "headen": "", "lines": [["מיכל", "{יֵשׁ|yesh|there is, there are} {לִי|li|to me · יֵשׁ לִי = I have} {יוֹם|yom|day} {הוּלֶדֶת|huledet|birth · יוֹם הוּלֶדֶת = a birthday} {בְּשַׁבָּת|beshabat|on Saturday}! {יֵשׁ|yesh|there is, there are} {מְסִיבָּה|mesiba|a party} {בָּעֶרֶב|ba'erev|in the evening}.", "It's my birthday on Saturday! There's a party in the evening."], ["דוד", "{מְצוּיָּן|metsuyan|excellent, great}! {אֵיךְ|eich|how} {מַגִּיעִים|magi'im|get (to) · אֵיךְ מַגִּיעִים לְ… = how do I get to…}?", "Great! How do you get there?"], ["מיכל", "{מֵהַתַּחֲנָה|mehatachana|from the station} {יָשָׁר|yashar|straight on}, {וְאָז|ve'az|and then} {יָמִינָה|yamina|to the right}.", "From the station straight on, and then right."], ["מיכל", "{הַבַּיִת|habayit|the house} {מוּל|mul|opposite, in front of} {הַפַּארְק|hapark|the park}.", "The house is opposite the park."], ["דוד", "{זֶה|ze|this, it} {רָחוֹק|rachok|far (masculine)}?", "Is it far?"], ["מיכל", "{לֹא|lo|no, not}, {זֶה|ze|this, it} {קָרוֹב|karov|close (masculine)}. {עֶשֶׂר|eser|ten} {דַּקּוֹת|dakot|minutes}.", "No, it's close. Ten minutes."], ["דוד", "{אֲנִי|ani|I} {מִתְרַגֵּשׁ|mitragesh|be excited, is excited (a man)}!", "I'm excited!"]]}, "6": {"kind": "chat", "t": "Stuck in traffic", "lead": "Yossi is on his way to Michal's. Read it out loud, one part each. How does he get there in the end?", "head": "", "headen": "", "lines": [["יוסי", "{הַלּוֹ|halo|hello? (when calling out)}, {אֲנִי|ani|I} {בַּדֶּרֶךְ|baderech|on the way}, {אֲבָל|aval|but} {יֵשׁ|yesh|there is, there are} {פְּקָק|pkak|a traffic jam}.", "Hi, I'm on the way, but there's a traffic jam."], ["דנה", "{אוּלַי|ulai|maybe} {כְּדַאי|kedai|it's worth it; you should} {לָקַחַת|lakachat|to take} {רַכֶּבֶת|rakevet|a train}?", "Maybe it's worth taking a train?"], ["יוסי", "{אֵין|ein|there isn't, there aren't} {רַכֶּבֶת|rakevet|a train} {מִפֹּה|mipo|from here}. {אֲנִי|ani|I} {לוֹקֵחַ|loke'ach|take, takes (a man)} {מוֹנִית|monit|a taxi}.", "There's no train from here. I'm taking a taxi."], ["דנה", "{יוֹפִי|yofi|great!}! {אֲנַחְנוּ|anachnu|we} {אֵצֶל|etsel|at (someone's place)} {מִיכַל|michal|Michal}.", "Great! We're at Michal's place."], ["יוסי", "{אֲנִי|ani|I} {יוֹדֵעַ|yode'a|know, knows (a man)}. {אֲנִי|ani|I} {מְקַוֶּה|mekave|hope, hopes (a man)} {שֶׁיֵּשׁ|sheyesh|that there is, there are} {עוֹד|od|still; more · עוֹד לֹא = not yet} {פָלָאפֶל|falafel|falafel}!", "I know. I hope there's still falafel!"], ["דנה", "{יֵשׁ|yesh|there is, there are} {הַרְבֵּה|harbe|a lot of, many}!", "There's a lot!"]]}, "7": {"kind": "chat", "t": "A message from a trip", "lead": "Dana writes to her mom from a trip. Read it out loud. What happened in the morning?", "head": "", "headen": "", "lines": [["דנה", "{אִמָּא|ima|mom, mother}, {אֲנַחְנוּ|anachnu|we} {בַּמִּדְבָּר|bamidbar|in the desert}!", "Mom, we're in the desert!"], ["דנה", "{אֶתְמוֹל|etmol|yesterday} {טִיַּלְנוּ|tiyalnu|we traveled} {כָּל|kol|every · כָּל יוֹם = every day} {הַיּוֹם|hayom|today}.", "Yesterday we traveled all day."], ["דנה", "{בַּבֹּקֶר|baboker|in the morning} {הָלַכְנוּ|halachnu|we went} {בָּרֶגֶל|baregel|on foot}, {וְאָז|ve'az|and then} {פִּתְאוֹם|pit'om|suddenly} {יָרַד|yarad|came down · יָרַד גֶּשֶׁם = it rained} {גֶּשֶׁם|geshem|rain}!", "In the morning we walked, and then suddenly it rained!"], ["דנה", "{נִכְנַסְנוּ|nichnasnu|we went in} {לְמִסְעָדָה|lemis'ada|to a restaurant} {קְטַנָּה|ktana|small (feminine)} {וְאָכַלְנוּ|ve'achalnu|and we ate} {פָלָאפֶל|falafel|falafel}.", "We went into a small restaurant and ate falafel."], ["דנה", "{בָּעֶרֶב|ba'erev|in the evening} {נִרְדַּמְתִּי|nirdamti|I fell asleep} {מוּקְדָּם|mukdam|early}. {הָיָה|haya|was, it was} {טִיּוּל|tiyul|a trip} {מְצוּיָּן|metsuyan|excellent, great}!", "In the evening I fell asleep early. It was a great trip!"], ["אמא", "{יוֹפִי|yofi|great!}! {תּוֹדָה|toda|thank you, thanks} {שֶׁכָּתַבְתְּ|shekatavt|that you wrote (to a woman)}!", "Great! Thanks for writing!"]]}, "8": {"kind": "note", "t": "A note on the fridge", "lead": "Yossi leaves a note for Dana. Read it out loud. What will they do if it rains?", "head": "", "headen": "", "lines": [["", "{דָּנָה|dana|Dana}, {מָחָר|machar|tomorrow} {אֲנִי|ani|I} {אָקוּם|akum|I will get up} {מוּקְדָּם|mukdam|early} {וְאֵלֵךְ|ve'elech|and I'll go} {לָעֲבוֹדָה|la'avoda|to work}.", "Dana, tomorrow I'll get up early and go to work."], ["", "{אֲנִי|ani|I} {אֶגְמוֹר|egmor|I will finish} {בְּחָמֵשׁ|bechamesh|at five}.", "I'll finish at five."], ["", "{בָּעֶרֶב|ba'erev|in the evening} {נִפְגּוֹשׁ|nifgosh|we will meet} {אֶת|et|(marks a definite object; not translated)} {מִיכַל|michal|Michal} {וְדָוִד|vedavid|and David} {בַּמִּסְעָדָה|bamis'ada|in the restaurant}.", "In the evening we'll meet Michal and David at the restaurant."], ["", "{אִם|im|if} {יֵרֵד|yered|will come down · יֵרֵד גֶּשֶׁם = it will rain} {גֶּשֶׁם|geshem|rain}, {נִשָּׁאֵר|nisha'er|we will stay} {בַּבַּיִת|babayit|at home}.", "If it rains, we'll stay home."], ["", "{תִּתְקַשְּׁרִי|titkashri|you will call (to a woman)} {כְּשֶׁאַתְּ|ksheat|when you (to a woman)} {בַּבַּיִת|babayit|at home}!", "Call when you're home!"], ["", "{יוֹסִי|yosi|Yossi}", "Yossi"]]}, "9": {"kind": "chat", "t": "What a day!", "lead": "Yossi tells Dana about his day. Read it out loud, one part each. Where was the key in the end?", "head": "", "headen": "", "lines": [["יוסי", "{אֵיזֶה|eize|which (masculine); what a…} {יוֹם|yom|day}! {קוֹדֶם|kodem|first, before that} {שָׁכַחְתִּי|shachachti|I forgot} {אֶת|et|(marks a definite object; not translated)} {הַמַּפְתֵּחַ|hamafte'ach|the key} {בַּבַּיִת|babayit|at home}.", "What a day! First I forgot the key at home."], ["דנה", "{אוֹי|oi|oh no!}! {וְמָה|vema|and what} {עָשִׂיתָ|asita|you did (to a man)}?", "Oh no! And what did you do?"], ["יוסי", "{הִתְקַשַּׁרְתִּי|hitkasharti|I called} {לְמִיכַל|lemichal|to Michal}, {אֲבָל|aval|but} {הִיא|hi|she} {לֹא|lo|no, not} {עָנְתָה|anta|she answered}.", "I called Michal, but she didn't answer."], ["יוסי", "{בַּסּוֹף|basof|in the end, at the end} {יָשַׁבְתִּי|yashavti|I sat} {בַּפַּארְק|bapark|in the park} {שָׁעָה|sha'a|an hour; o'clock}.", "In the end I sat in the park for an hour."], ["דנה", "{וְאָז|ve'az|and then}?", "And then?"], ["יוסי", "{וְאָז|ve'az|and then} {מִיכַל|michal|Michal} {בָּאָה|ba'a|she came} {וְפָּתְחָה|vepatcha|and she opened} {לִי|li|to me · יֵשׁ לִי = I have} {אֶת|et|(marks a definite object; not translated)} {הַדֶּלֶת|hadelet|the door}.", "And then Michal came and opened the door for me."], ["דנה", "{יוֹפִי|yofi|great!}! {וְאֵיפֹה|ve'eifo|and where} {הָיָה|haya|was, it was} {הַמַּפְתֵּחַ|hamafte'ach|the key}?", "Great! And where was the key?"], ["יוסי", "{עַל|al|about; on} {הַשּׁוּלְחָן|hashulchan|the table}, {בְּדִיּוּק|bediyuk|exactly} {אֵיפֹה|eifo|where} {שֶׁשַּׂמְתִּי|shesamti|that I put} {אוֹתוֹ|oto|him, it}!", "On the table, exactly where I put it!"]]}, "10": {"kind": "note", "t": "A page from a diary", "lead": "Dana writes in her diary. Read it out loud. What did she remember in the evening?", "head": "{יוֹם|yom|day} {שִׁישִׁי|shishi|Friday}", "headen": "Friday", "lines": [["", "{הַיּוֹם|hayom|today} {קַמְתִּי|kamti|I got up} {מְאוּחָר|me'uchar|late}, {הִתְקַלַּחְתִּי|hitkalachti|I showered} {וְהִתְלַבַּשְׁתִּי|vehitlabashti|and I got dressed} {מַהֵר|maher|quickly, fast}.", "Today I got up late, showered and got dressed quickly."], ["", "{בַּבֹּקֶר|baboker|in the morning} {בִּקַּרְתִּי|bikarti|I visited} {אֶת|et|(marks a definite object; not translated)} {אִמָּא|ima|mom, mother}, {וְהִיא|vehi|and she} {הִזְמִינָה|hizmina|she invited; ordered} {אוֹתִי|oti|me} {לַאֲרוּחַת|la'aruchat|for (a meal) · לַאֲרוּחַת בֹּקֶר = for breakfast} {עֶרֶב|erev|evening · אֲרוּחַת עֶרֶב = dinner}.", "In the morning I visited Mom, and she invited me to dinner."], ["", "{אַחַר|achar|after · אַחַר כָּךְ = later, afterwards} {כָּךְ|kach|so, this way · אַחַר כָּךְ = later, afterwards} {חִכִּיתִי|chikiti|I waited} {לְמִיכַל|lemichal|to Michal} {בַּפַּארְק|bapark|in the park} {חֲצִי|chatsi|half · חֲצִי שָׁעָה = half an hour} {שָׁעָה|sha'a|an hour; o'clock}.", "After that I waited for Michal in the park for half an hour."], ["", "{הִיא|hi|she} {שָׁכְחָה|shachcha|she forgot}, {אֲבָל|aval|but} {בַּסּוֹף|basof|in the end, at the end} {הִיא|hi|she} {בָּאָה|ba'a|she came}, {וְנֶהֱנֵינוּ|venehenenu|and we enjoyed} {מְאוֹד|me'od|very}.", "She forgot, but in the end she came, and we really enjoyed ourselves."], ["", "{בָּעֶרֶב|ba'erev|in the evening} {פִּתְאוֹם|pit'om|suddenly} {נִזְכַּרְתִּי|nizkarti|I remembered (suddenly)} {שֶׁעוֹד|she'od|that still; more} {לֹא|lo|no, not} {הִתְקַשַּׁרְתִּי|hitkasharti|I called} {לְיוֹסִי|leyosi|to Yossi}.", "In the evening I suddenly remembered that I hadn't called Yossi yet."], ["", "{מָחָר|machar|tomorrow}!", "Tomorrow!"]]}, "11": {"kind": "chat", "t": "Plans for Saturday", "lead": "Michal invites Dana. Read it out loud, one part each. Who will drive?", "head": "", "headen": "", "lines": [["מיכל", "{מָה|ma|what} {תַּעֲשׂוּ|ta'asu|you will do (to a group)} {בְּשַׁבָּת|beshabat|on Saturday}?", "What will you (all) do on Saturday?"], ["דנה", "{עוֹד|od|still; more · עוֹד לֹא = not yet} {לֹא|lo|no, not} {יוֹדַעַת|yoda'at|know, knows (a woman)}. {לָמָּה|lama|why}?", "Don't know yet. Why?"], ["מיכל", "{נִסַּע|nisa|we will go, travel} {לַצָּפוֹן|latsafon|to the north}! {אֲנִי|ani|I} {רוֹצָה|rotsa|want, wants (a woman)} {שֶׁתָּבוֹאוּ|shetavo'u|that you will come (to a group)} {אִתָּנוּ|itanu|with us}.", "We'll go north! I want you to come with us."], ["דנה", "{יוֹפִי|yofi|great!}! {מָתַי|matai|when} {נֵצֵא|netse|we will go out}?", "Great! When will we leave?"], ["מיכל", "{נֵצֵא|netse|we will go out} {בְּשֶׁבַע|besheva|at seven}. {אֶקַּח|ekach|I will take} {אֶתְכֶם|etchem|you (to men, or a group)} {מֵהַבַּיִת|mehabayit|from home}.", "We'll leave at seven. I'll pick you up from home."], ["דנה", "{וְמָה|vema|and what} {נֹאכַל|nochal|we'll eat}?", "And what will we eat?"], ["מיכל", "{נֵשֵׁב|neshev|we will sit} {בְּמִסְעָדָה|bemis'ada|in a restaurant} {לְיַד|leyad|near, next to} {הַיָּם|hayam|the sea}. {אַל|al|don't (+ future)} {תִּשְׁכְּחִי|tishkechi|you will forget (to a woman)} {לְהַגִּיד|lehagid|to say, to tell} {לְיוֹסִי|leyosi|to Yossi}!", "We'll sit in a restaurant by the sea. Don't forget to tell Yossi!"], ["דנה", "{אַגִּיד|agid|I will say, tell} {לוֹ|lo|to him · יֵשׁ לוֹ = he has}. {תּוֹדָה|toda|thank you, thanks}!", "I'll tell him. Thanks!"]]}, "12": {"kind": "note", "t": "A letter to the teacher", "lead": "David writes to Mor after a year of lessons. Read it out loud. What does he promise?", "head": "{מוֹר|mor|Mor, your teacher} {שָׁלוֹם|shalom|hello},", "headen": "Dear Mor,", "lines": [["", "{כְּשֶׁהִתְחַלְתִּי|kshehitchalti|when I started} {לִלְמוֹד|lilmod|to learn, to study}, {לֹא|lo|no, not} {הֵבַנְתִּי|hevanti|I understood} {כְּלוּם|klum|nothing, anything (with לֹא)}.", "When I started learning, I didn't understand a thing."], ["", "{הָיִיתִי|hayiti|I was} {אָמוּר|amur|supposed to (a man)} {לִלְמוֹד|lilmod|to learn, to study} {חֲצִי|chatsi|half · חֲצִי שָׁעָה = half an hour} {שָׁנָה|shana|a year}, {אֲבָל|aval|but} {אֲנִי|ani|I} {לוֹמֵד|lomed|learn, study (a man)} {כְּבָר|kvar|already} {שָׁנָה|shana|a year}!", "I was supposed to learn for half a year, but I've been learning for a year already!"], ["", "{מֵאָז|me'az|since; since then} {הִכַּרְתִּי|hikarti|I knew, got to know} {הַרְבֵּה|harbe|a lot of, many} {אֲנָשִׁים|anashim|people}, {וַאֲנִי|va'ani|and I} {מְדַבֵּר|medaber|speak, speaks (a man)} {עִבְרִית|ivrit|Hebrew} {כָּל|kol|every · כָּל יוֹם = every day} {יוֹם|yom|day}.", "Since then I've got to know a lot of people, and I speak Hebrew every day."], ["", "{בַּחוֹדֶשׁ|bachodesh|in the month} {הַבָּא|haba|next (masculine) · בַּשָּׁבוּעַ הַבָּא = next week} {אֶסַּע|esa|I will go, travel} {לְאֵילַת|le'eilat|to Eilat}, {וַאֲנִי|va'ani|and I} {מַבְטִיחַ|mavti'ach|promise, promises (a man)} {שֶׁאֲדַבֵּר|she'adaber|that I will speak} {שָׁם|sham|there} {רַק|rak|only, just} {עִבְרִית|ivrit|Hebrew}!", "Next month I'll go to Eilat, and I promise I'll speak only Hebrew there!"], ["", "{תּוֹדָה|toda|thank you, thanks} {עַל|al|about; on} {הַכֹּל|hakol|everything},", "Thanks for everything,"], ["", "{דָּוִד|david|David}", "David"]]}};
const BKGOALS = {"1": ["introduce myself: my name, where I'm from and where I live", "greet someone and ask how they are", "order a coffee, tea or falafel", "say which languages I speak and learn"], "2": ["talk about my family", "say what I have and what I don't have", "describe my apartment and my city", "say what I did yesterday", "count from 1 to 10"], "3": ["say where I'm going", "tell the time", "say which day something happens", "say what I like and love to do"], "4": ["say how I feel", "ask what something costs and understand the price", "say my age", "say what I can, need, must and want to do"], "5": ["describe my day, from the morning to the evening", "order in a café", "compare things: more, less, the most", "ask the way and give directions"], "6": ["say who is with me and at whose place I am", "give and take, and say what someone said", "say what I think", "give a reason: because, in order to"], "7": ["say where I was and what I had", "tell what I did, with every person: I, you, he, we, they", "tell about last weekend", "say what happened before, after and while"], "12": ["say what I used to do", "say what I was supposed to do, and what I meant to do", "tell what someone said, asked or promised", "say how long, since when, before and after"], "11": ["say what I will do tomorrow, next week and next month", "use the future of every family: I'll close, I'll buy, I'll go out, I'll explain, I'll go in", "ask for a favor, and say what I want someone to do", "say don't, and you'd better"], "10": ["say what I asked for, got, waited for and tried", "say what I decided, understood and explained", "talk about a wedding, a party or a visit", "say where I was born, and what I enjoyed"], "9": ["tell what happened, in the right order", "say what I forgot, asked, opened or closed", "say what someone said, thought or gave me", "say what I have already done, and what I haven't done yet"], "8": ["talk about my plans", "say what I will do, with every person", "invite, ask someone to wait, or tell them not to worry", "say what will happen if, or when, something happens"]};
const BKPATHDEF = ["alef","sp1","sp2","sp3","sp4","sp5","sp6","sp7","sp8","sp9","cp","sp10","sp11","sp12","sp13","sp14","sp15","sp16","sp17","sp18","sp19","cp","sp20","sp21","sp22","sp23","sp24","sp25","cp","sp26","sp27","sp28","sp28b","sp29","sp29b","sp30","cp","sp31","sp32","sp32b","sp33","sp34","sp34b","sp35","sp36","cp","sp37","sp37b","sp38","sp38b","sp39","sp40","sp40b","sp40c","sp41","cp","sp42","sp42b","sp43","sp44","sp45","sp46","sp47","sp47b","sp48","cp","sp49","sp50","sp51","sp52","sp53","sp54","sp55","cp","sp62","sp63","sp64","sp65","sp66","sp67","cp","sp68","sp69","sp70","sp71","sp72","sp73","cp","sp74","sp75","sp76","sp77","sp78","sp79","sp80","cp","sp81","sp82","sp83","sp84","sp85","cp"];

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
"{עָבַדְתִּי|avadeti|I worked}, {וְבָּעֶרֶב|veba'erev|and in the evening} {נַחְתִּי|nachti|I rested} {בַּבַּיִת|babayit|at home}.",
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
"{מָחָר|machar|tomorrow} {אֲנִי|ani|I} {אֶעֱבוֹד|e'evod|I'll work}, {וְבָּעֶרֶב|veba'erev|and in the evening} {אֶפְגּוֹשׁ|efgosh|I'll meet} {חֲבֵרִים|chaverim|friends}.",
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
"{אֲנִי|ani|I} {גָּר|gar|live (m.)} {בְּעִיר|be'ir|in a city} {קְטַנָּה|ktana|small} {וֶשְׁקֵטָה|veshketa|and quiet}, {לְיַד|leyad|near, next to} {הַיָּם|hayam|the sea}. // {אֲנִי|ani|I} {גָּרָה|gara|live (f.)} {בְּעִיר|be'ir|in a city} {קְטַנָּה|ktana|small} {וֶשְׁקֵטָה|veshketa|and quiet}, {לְיַד|leyad|near, next to} {הַיָּם|hayam|the sea}.",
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
