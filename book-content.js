// The Daily Hebrew Book: hand-written chapters (explanations and exercises).
// Text format: {עברית|translit|meaning} = a tappable Hebrew word with its own note, {עברית} = tappable, looked up in the app's dictionary.
// Exercise rows:  mc: English | Hebrew with ____ | answer | wrong; wrong | why
//                 pick: Hebrew | answer | wrong; wrong | why          (plain: the Hebrew is shown without transliteration)
//                 build: English | answer // other accepted answer | trap; trap
//                 flip: first sentence | second sentence | English
const BKC = {

/* ------------------------------------------------------------------ */
alef: { t: "The alphabet", he: "א ב ג", sub: "22 letters, written from right to left.",
 learn: [
  ["p", "Hebrew is written from right to left. It has 22 letters, and all of them are consonants. There are no capital letters."],
  ["p", "The vowels are small dots and lines around the letters, called <i>nikud</i>. Books for adults and street signs leave them out. In this app you can switch them on and off with the <b>Vowels</b> switch."],
  ["tbl", "The letters", `א|alef|silent: it only carries a vowel
ב|bet|b or v
ג|gimel|g, as in "good"
ד|dalet|d
ה|he|h (silent at the end of a word)
ו|vav|v, or the vowels o and u
ז|zayin|z
ח|chet|ch, as in "Bach"
ט|tet|t
י|yod|y, or the vowel i
כ|kaf|k or ch
ל|lamed|l
מ|mem|m
נ|nun|n
ס|samech|s
ע|ayin|silent: it only carries a vowel
פ|pe|p or f
צ|tsadi|ts, as in "cats"
ק|kuf|k
ר|resh|r
ש|shin|sh or s
ת|tav|t`, "letters"],
  ["tbl", "Five letters change shape at the end of a word", `ך|final kaf|כ at the end: {דרך|derech|way, road}
ם|final mem|מ at the end: {שלום|shalom|hello, peace}
ן|final nun|נ at the end: {כן|ken|yes}
ף|final pe|פ at the end: {כסף|kesef|money}
ץ|final tsadi|צ at the end: {ארץ|erets|country, land}`, "letters"],
  ["rule", "The tricky part", "Some letters share a sound", [
   ["p", "Three letters have two sounds each: {ב|b / v|bet} , {כ|k / ch|kaf} and {פ|p / f|pe}. At the beginning of a word they are usually b, k and p."],
   ["p", "And some sounds have two letters. You simply learn the spelling of each word, the same way you learn <i>see</i> and <i>sea</i> in English."],
   ["pills", `ט · ת|both sound like t
כ · ק|both can sound like k
ח · כ|both can sound like ch
ס · ש|both can sound like s
א · ע|both are silent
ב · ו|both can sound like v`]
  ]]
 ],
 secs: [
  { t: "Which sound?", lead: "Look at the letter and choose its sound.", type: "pick", plain: 1, rows: `ש|sh or s|ch|ts|The dot on the right makes it sh, the dot on the left makes it s.
ל|l|r|n|ל is the tallest letter. It rises above the line.
ח|ch|h|t|ח sounds like the ch in "Bach".
מ|m|s|t|
ר|r|d|k|ר is round at the corner. ד has a sharp corner.
צ|ts|z|s|
ד|d|r|ch|
נ|n|g|v|
ק|k|p|h|ק goes down below the line.
ג|g|n|z|
ז|z|v|n|
פ|p or f|b or v|k or ch|` },
  { t: "Final letters", lead: "Which letter is this, when it stands at the end of a word?", type: "pick", plain: 1, rows: `ם|מ|ס|ט|
ן|נ|ו|ז|
ך|כ|ד|ר|
ף|פ|ק|כ|
ץ|צ|ע|ש|` },
  { t: "Read the word", lead: "Read the Hebrew word and choose how it sounds.", type: "pick", plain: 1, rows: `שלום|shalom|shalem|salim|hello, goodbye, peace
תודה|toda|tuda|tova|thank you
כן|ken|kan|chen|yes
לא|lo|la|el|no
מים|mayim|mim|yamim|water
בית|bayit|bat|beit|house, home
אבא|aba|ava|ebo|dad
אמא|ima|ama|em|mom
ספר|sefer|safar|sapir|book
בוקר|boker|bakar|voker|morning
לילה|laila|lila|lilu|night
ישראל|yisra'el|yashar|sar'el|Israel` }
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
  ["p", "In the present, Hebrew has no word for <i>am</i>, <i>is</i> or <i>are</i>. You just put the two parts next to each other. There is no <i>a</i> or <i>an</i> either."],
  ["ex", `אני דנה|I am Dana
הוא מורה|He is a teacher
אנחנו חברים|We are friends
הם בבית|They are at home`],
  ["rule", "The tricky part", "“You” depends on who you are talking to", [
   ["p", "English has one <i>you</i>. Hebrew has four. Say {אתה|ata|you, to a man} to a man and {את|at|you, to a woman} to a woman."],
   ["p", "A mixed group is always masculine: {אתם|atem|you, to a group} and {הם|hem|they}. Even one man in a group of a hundred women makes it {הם}."],
   ["p", "In everyday speech, many Israelis say {אתם} and {הם} for groups of women too. You will hear both."]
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
  ["p", "Every Hebrew noun is masculine or feminine, including things. It matters, because adjectives, verbs and numbers all follow the noun."],
  ["p", "The ending usually tells you. A noun that ends in {־ה|-a|the usual feminine ending} or {־ת|-t|another feminine ending} is usually feminine. Most other nouns are masculine."],
  ["tbl", "One and many", `ילד ← ילדים|yeled ← yeladim|boy, child → children
ספר ← ספרים|sefer ← sfarim|book → books
חבר ← חברים|chaver ← chaverim|friend → friends
ילדה ← ילדות|yalda ← yeladot|girl → girls
חברה ← חברות|chavera ← chaverot|friend (f.) → friends (f.)
מכונית ← מכוניות|mechonit ← mechoniyot|car → cars`, "pairs"],
  ["p", "The masculine plural ends in {־ים|-im|masculine plural ending}. The feminine plural ends in {־ות|-ot|feminine plural ending}."],
  ["rule", "The tricky part", "Some very common words break the rule", [
   ["p", "<b>Feminine without a feminine ending:</b> {עיר|ir|city (f.)}, {ארץ|erets|country (f.)}, {דרך|derech|way, road (f.)}, {כוס|kos|glass, cup (f.)}, {יד|yad|hand (f.)}, {שמש|shemesh|sun (f.)}."],
   ["p", "<b>Masculine, although they look feminine:</b> {לילה|laila|night (m.)}, {בית|bayit|house (m.)}."],
   ["p", "<b>Masculine with a plural in ־ות:</b> {שולחנות|shulchanot|tables (m.)}, {רחובות|rechovot|streets (m.)}, {מקומות|mekomot|places (m.)}, {חלונות|chalonot|windows (m.)}."],
   ["p", "<b>Feminine with a plural in ־ים:</b> {שנים|shanim|years (f.)}, {מילים|milim|words (f.)}, {נשים|nashim|women}, {ערים|arim|cities (f.)}."],
   ["p", "The adjective follows the real gender, not the ending:"],
   ["ex", `שולחנות גדולים|big tables
שנים טובות|good years
עיר גדולה|a big city
לילה טוב|good night`]
  ]]
 ],
 secs: [
  { t: "Masculine or feminine?", lead: "Choose the gender of each noun.", type: "pick", rows: `ספר|masculine|feminine|No feminine ending → masculine.
מכונית|feminine|masculine|Ends in ־ת → feminine.
עיר|feminine|masculine|An exception: עיר is feminine. We say עיר גדולה.
בית|masculine|feminine|An exception: בית is masculine. We say בית גדול.
משפחה|feminine|masculine|Ends in ־ה → feminine.
שולחן|masculine|feminine|Masculine, even though the plural is שולחנות.
לילה|masculine|feminine|An exception: לילה is masculine. That is why we say לילה טוב.
דלת|feminine|masculine|Ends in ־ת → feminine.
חבר|masculine|feminine|
ארץ|feminine|masculine|An exception: ארץ is feminine.
כוס|feminine|masculine|An exception: כוס is feminine. We say כוס גדולה.
חלון|masculine|feminine|Masculine, even though the plural is חלונות.` },
  { t: "One → many", lead: "Choose the plural.", type: "mc", nohw: 1, rows: `children|ילד ← ____|ילדים|ילדות; ילדה|Masculine → ־ים
friends (women)|חברה ← ____|חברות|חברים; חברה|Feminine → ־ות
tables|שולחן ← ____|שולחנות|שולחנים; שולחנה|An exception: masculine, but the plural ends in ־ות.
years|שנה ← ____|שנים|שנות; שנה|An exception: feminine, but the plural ends in ־ים.
books|ספר ← ____|ספרים|ספרות; ספרה|Masculine → ־ים
cars|מכונית ← ____|מכוניות|מכוניתים; מכונים|Feminine → ־ות
streets|רחוב ← ____|רחובות|רחובים; רחובה|An exception: masculine, but the plural ends in ־ות.
cities|עיר ← ____|ערים|עירות; עירים|An exception: עיר is feminine, and the plural is ערים.
words|מילה ← ____|מילים|מילות; מילה|An exception: feminine, but the plural ends in ־ים.
days|יום ← ____|ימים|יומים; יומות|A special plural: יום ← ימים.
women|אישה ← ____|נשים|אישות; אישים|A special plural: אישה ← נשים.
places|מקום ← ____|מקומות|מקומים; מקומה|An exception: masculine, but the plural ends in ־ות.` },
  { t: "Make it agree", lead: "The adjective follows the real gender of the noun. Choose the right form.", type: "mc", rows: `big tables|שולחנות ____|גדולים|גדולות; גדול|שולחן is masculine, even though its plural ends in ־ות.
a big city|עיר ____|גדולה|גדול; גדולים|עיר is feminine.
good years|שנים ____|טובות|טובים; טובה|שנה is feminine, even though its plural ends in ־ים.
good night|לילה ____|טוב|טובה; טובים|לילה is masculine.
new words|מילים ____|חדשות|חדשים; חדשה|מילה is feminine.
a small house|בית ____|קטן|קטנה; קטנים|בית is masculine.
nice streets|רחובות ____|יפים|יפות; יפה|רחוב is masculine.
a new glass|כוס ____|חדשה|חדש; חדשים|כוס is feminine.` }
 ] },

/* ------------------------------------------------------------------ */
ze: { t: "This and these", he: "זה · זאת · אלה", sub: "“This is a book” and “this book”.",
 learn: [
  ["tbl", "Three words", `זה|ze|this (masculine)
זאת|zot|this (feminine)
אלה|ele|these`],
  ["p", "To say <i>this is…</i>, put the word first. Remember, there is no <i>is</i>."],
  ["ex", `זה ספר|This is a book
זאת מכונית|This is a car
אלה החברים שלי|These are my friends
מה זה?|What is this?
מי זה?|Who is this?`],
  ["rule", "The tricky part", "“This book” is “the book the this”", [
   ["p", "To say <i>this book</i>, the word comes <b>after</b> the noun, and both get {ה|ha|the}:"],
   ["ex", `הספר הזה|this book
העיר הזאת|this city
הילדים האלה|these children`],
   ["p", "So the word order changes the meaning:"],
   ["ex", `זה ספר טוב|This is a good book
הספר הזה טוב|This book is good`],
   ["p", "You will also hear {זו|zo|this (feminine), the same as זאת} and {אלו|elu|these, the same as אלה}. They mean the same."]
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
  ["p", "Hebrew has no word for <i>a</i>. {ספר|sefer|a book} means <i>a book</i>. To say <i>the</i>, glue {ה|ha|the} to the front: {הספר|hasefer|the book}."],
  ["p", "Several other short words are also glued to the next word:"],
  ["tbl", "One-letter words", `ו|ve|and: {אבא ואמא|aba ve'ima|dad and mom}
ב|be|in, at: {בתל אביב|betel aviv|in Tel Aviv}
ל|le|to, for: {לחיפה|lechaifa|to Haifa}
מ|mi|from: {מישראל|miyisra'el|from Israel}
ש|she|that: {אני חושב שכן|ani choshev sheken|I think so}`],
  ["rule", "The tricky part", "ב and ל swallow the ה", [
   ["p", "When {ב|be|in} or {ל|le|to} meets {ה|ha|the}, the ה disappears and only its sound stays:"],
   ["pills", `ב + הבית = בבית|babayit · in the house, at home
ל + הים = לים|layam · to the sea`],
   ["p", "So <i>in a house</i> and <i>in the house</i> are spelled the same. Only the vowel is different: <b>be</b>vayit is <i>in a house</i>, <b>ba</b>bayit is <i>in the house</i>."],
   ["p", "{מ|mi|from} does not swallow the ה: {מהבית|mehabayit|from the house}."],
   ["p", "An adjective gets ה too. Without it, you get a full sentence:"],
   ["ex", `הבית הגדול|the big house
הבית גדול|The house is big`]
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
  ["ex", `יש זמן|There is time
אין בעיה|No problem
יש פארק ליד הבית|There is a park next to the house
אין אוטובוס בשבת|There is no bus on Saturday`],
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
neg: { t: "Saying no", he: "לא · אין · אל", sub: "Not, don't, never, nothing, nobody.",
 learn: [
  ["tbl", "Three ways to say no", `לא|lo|no, not. It comes before the verb or the adjective.
אין|ein|there isn't, don't have
אל|al|don't! It comes before a future verb.`],
  ["ex", `אני לא יודע|I don't know
היא לא בבית|She is not at home
אין לי זמן|I don't have time
אל תדאג!|Don't worry! (to a man)`],
  ["rule", "The tricky part", "Hebrew needs a double negative", [
   ["p", "In English you say <i>I never drink coffee</i>. In Hebrew you must add {לא|lo|not} as well: <i>I never don't drink</i>."],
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
I never drink coffee in the evening.|אני ____ לא שותה קפה בערב.|אף פעם|שום דבר; אף אחד|never = אף פעם לא
Nobody knows.|____ לא יודע.|אף אחד|אף פעם; שום דבר|nobody = אף אחד לא
I don't want anything.|אני לא רוצה ____.|שום דבר|אף פעם; אף אחד|nothing = שום דבר, together with לא
Nothing happened.|לא קרה ____.|כלום|אף אחד; אף פעם|לא … כלום = nothing
It's not far.|זה ____ רחוק.|לא|אין; אל|Before an adjective → לא
Don't be late! (to a group)|____ תאחרו!|אל|לא; אין|Don't! → אל + a future verb
There is nobody here.|____ פה אף אחד.|אין|לא; אל|there isn't → אין` },
  { t: "Flip it to the negative", lead: "Say each sentence in the negative, out loud. Then tap to check yourself.", type: "flip", labs: ["Positive", "Negative"], rows: `אני מבין.|אני לא מבין.|I understand → I don't understand.
יש לי זמן.|אין לי זמן.|I have time → I don't have time.
תבוא מחר!|אל תבוא מחר!|Come tomorrow! → Don't come tomorrow!
היא תמיד מאחרת.|היא אף פעם לא מאחרת.|She is always late → She is never late.
מישהו בבית.|אף אחד לא בבית.|Somebody is at home → Nobody is at home.` },
  { t: "Build the sentence", lead: "Tap the words in the right order. Some words are traps.", type: "build", rows: `I don't understand.|אני לא מבין|אין; אל
Don't worry. (to a man)|אל תדאג|לא; אין
Nobody is at home.|אף אחד לא בבית|פעם; אין
I never travel by bus.|אני אף פעם לא נוסע באוטובוס|אחד; אין` }
 ] },

/* ------------------------------------------------------------------ */
et: { t: "The little word את", he: "אֶת", sub: "A word English doesn't have.",
 learn: [
  ["p", "{את|et|marks a definite direct object; it has no English translation} comes before the thing you do something to, but <b>only when that thing is definite</b>: it has {ה|ha|the}, or it is a name, or it is <i>my…</i>, <i>this…</i>"],
  ["ex", `אני קורא ספר|I am reading a book
אני קורא את הספר|I am reading the book
אני מכיר את דנה|I know Dana
אני אוהב את העיר הזאת|I love this city`],
  ["rule", "The tricky part", "When not to use it", [
   ["p", "<b>Not</b> before <i>a book</i>, <i>coffee</i>, <i>Hebrew</i>: things without ה."],
   ["p", "<b>Not</b> after verbs that already come with their own small word:"],
   ["ex", `אני מחכה לאוטובוס|I am waiting for the bus
אני מדבר עם דנה|I am talking with Dana
אני עוזר לאמא|I am helping mom`],
   ["p", "It is spelled exactly like {את|at|you (to a woman)}, but it is pronounced <b>et</b>. With <i>me, you, him</i> it becomes {אותי|oti|me}, {אותך|otcha / otach|you}, {אותו|oto|him}. There is a chapter on that under Prepositions."]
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
ש|she|that
כש|kshe|when
לפני ש|lifnei she|before
אחרי ש|acharei she|after
בגלל|biglal|because of
כדי|kedei|in order to`],
  ["ex", `אני עייף אבל שמח|I am tired but happy
אני נשאר בבית כי אני עייף|I'm staying at home because I'm tired
כשיש לי זמן, אני קורא|When I have time, I read`],
  ["rule", "The tricky part", "You can't drop “that”", [
   ["p", "In English you can say <i>I think it's good</i>. In Hebrew you must say <i>that</i>: {ש|she|that}, glued to the next word."],
   ["ex", `אני חושב שזה טוב|I think (that) it's good
היא אמרה שהיא באה|She said (that) she is coming`],
   ["p", "<b>Two words for “when”:</b> {מתי|matai|when? (a question)} asks a question. {כש|kshe|when (not a question)} connects two parts of a sentence."],
   ["p", "<b>Two words for “because”:</b> {כי|ki|because} comes before a full sentence. {בגלל|biglal|because of} comes before a noun: {בגלל הגשם|biglal hageshem|because of the rain}."]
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
It rained, so we stayed at home.|ירד גשם, ____ נשארנו בבית.|אז|כי; או|so → אז
We didn't go out because of the rain.|לא יצאנו ____ הגשם.|בגלל|כי; אבל|Before a noun → בגלל
I am learning Hebrew in order to talk with the family.|אני לומד עברית ____ לדבר עם המשפחה.|כדי|כי; אז|in order to → כדי
When is the lesson?|____ השיעור?|מתי|כש; אם|A question → מתי
Call me after work. (to a man)|תתקשר אליי ____ העבודה.|אחרי|לפני; בגלל|after → אחרי` },
  { t: "Build the sentence", lead: "Tap the words in the right order. Some words are traps.", type: "build", rows: `I am tired but happy.|אני עייף אבל שמח|כי; או
I think that she is right.|אני חושב שהיא צודקת|היא; כי
He is not coming because he is sick.|הוא לא בא כי הוא חולה|אבל; אז
If there is time, we will come.|אם יהיה זמן, נבוא|כי; באנו` }
 ] },

/* ------------------------------------------------------------------ */
smi: { t: "Word pairs", he: "בית ספר", sub: "School is “house of book”.",
 learn: [
  ["p", "Hebrew loves to put two nouns side by side. The second noun describes the first, like <i>of</i> in English."],
  ["tbl", "Everyday pairs", `בית ספר|beit sefer|school (house of book)
חדר שינה|chadar shena|bedroom (room of sleep)
יום הולדת|yom huledet|birthday (day of birth)
תחנת אוטובוס|tachanat otobus|bus station
ארוחת בוקר|aruchat boker|breakfast (meal of morning)
בית חולים|beit cholim|hospital (house of the sick)
סוף שבוע|sof shavua|weekend (end of week)
כרטיס אשראי|kartis ashrai|credit card`],
  ["rule", "The tricky part", "Three small rules", [
   ["p", "<b>1. The first word may change.</b> A feminine ־ה becomes ־ת, and a plural ־ים becomes ־י."],
   ["pills", `תחנה ← תחנת אוטובוס|station → bus station
ארוחה ← ארוחת ערב|meal → dinner
בתים ← בתי ספר|houses → schools
חדרים ← חדרי שינה|rooms → bedrooms`],
   ["p", "<b>2. “The” goes on the second word only.</b>"],
   ["ex", `בית הספר|the school
תחנת האוטובוס|the bus station
יום ההולדת|the birthday`],
   ["p", "In the street you will also hear “הבית ספר”. People say it, but בית הספר is the correct form."],
   ["p", "<b>3. An adjective comes after the whole pair,</b> and follows the first word."],
   ["ex", `בית ספר גדול|a big school
תחנת אוטובוס חדשה|a new bus station`]
  ]]
 ],
 secs: [
  { t: "Make the pair", lead: "Choose the right form.", type: "mc", rows: `a bus station|____ אוטובוס|תחנת|תחנה; תחנות|תחנה → תחנת before another noun
breakfast|____ בוקר|ארוחת|ארוחה; ארוחות|ארוחה → ארוחת before another noun
the school|____|בית הספר|הבית הספר; הבית ספר|ה goes on the second word only.
schools|____ ספר|בתי|בתים; בית|בתים → בתי before another noun
the bus station|____|תחנת האוטובוס|התחנת אוטובוס; התחנה אוטובוס|ה goes on the second word only.
a big school|בית ספר ____|גדול|גדולה; גדולים|The adjective follows בית, which is masculine.
a new bus station|תחנת אוטובוס ____|חדשה|חדש; חדשים|The adjective follows תחנה, which is feminine.
bedrooms|____ שינה|חדרי|חדרים; חדר|חדרים → חדרי before another noun
the birthday|____|יום ההולדת|היום הולדת; היום ההולדת|ה goes on the second word only.
dinner|ארוחת ____|ערב|הערב; ערבים|meal of evening = dinner
the bedroom|____|חדר השינה|החדר שינה; החדר השינה|ה goes on the second word only.` },
  { t: "What does it mean?", lead: "Think: “… of …”.", type: "pick", rows: `בית חולים|hospital|school; pharmacy; hotel|house of the sick
בית קפה|café|kitchen; school; restaurant|house of coffee
חדר אוכל|dining room|bedroom; restaurant; kitchen|room of food
שדה תעופה|airport|bus station; train station; parking lot|field of flying
סוף שבוע|weekend|holiday; birthday; next week|end of week
עורך דין|lawyer|doctor; teacher; driver|
תעודת זהות|ID card|credit card; ticket; passport|certificate of identity
כרטיס אשראי|credit card|ID card; ticket; cash|card of credit` },
  { t: "Build the sentence", lead: "Tap the words in the right order. Some words are traps.", type: "build", rows: `The bus station is far.|תחנת האוטובוס רחוקה|רחוק; תחנה
I have a birthday today.|יש לי יום הולדת היום // היום יש לי יום הולדת|אין; שלי
Where is the school?|איפה בית הספר?|הבית; ספר
We are eating breakfast.|אנחנו אוכלים ארוחת בוקר|ארוחה; הבוקר` }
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
  ["tbl", "The words", `יותר|yoter|more: {יותר גדול|yoter gadol|bigger}
פחות|pachot|less: {פחות חם|pachot cham|less hot}
הכי|hachi|the most: {הכי טוב|hachi tov|the best}
מ|mi / me|than: {יותר גדול מהבית שלי|yoter gadol mehabayit sheli|bigger than my house}
כמו|kmo|like, as
מאוד|me'od|very
קצת|ktsat|a little, a bit
מדי|midai|too (much)
כל כך|kol kach|so
ממש|mamash|really`],
  ["ex", `הבית הזה יותר גדול|This house is bigger
היא הכי גבוהה בכיתה|She is the tallest in the class
זה יקר מדי|It's too expensive
הקפה פה טוב מאוד|The coffee here is very good`],
  ["rule", "The tricky part", "No “-er” and no “-est”", [
   ["p", "English changes the adjective: <i>big, bigger, biggest</i>. Hebrew keeps the adjective and adds a word before it: {גדול|gadol|big}, {יותר גדול|yoter gadol|bigger}, {הכי גדול|hachi gadol|the biggest}."],
   ["p", "The adjective still follows the noun: {היא יותר גבוהה|hi yoter gvoha|she is taller}."],
   ["p", "<i>Than me</i> is one word: {ממני|mimeni|than me, from me}. See the chapter “מ · from” under Prepositions."],
   ["p", "{מאוד|me'od|very} and {מדי|midai|too} usually come <b>after</b> the adjective: {טוב מאוד|tov me'od|very good}, {יקר מדי|yakar midai|too expensive}."]
  ]]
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
כל היום|kol hayom · all day, the whole day`],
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
מתעניינת|mit'anyenet|is interested (f.)
מפחד|mefached|is afraid (m.)
סומכת|somechet|trusts, relies on (f.)
מפתח|mafte'ach|key (m.)
המשפט|hamishpat|the sentence
למטה|lemata|down, downstairs
עצמך|atsmecha / atsmech|yourself
המייל|hameil|the email`;

/* ---- sentences where one word needs a different reading than the app's first choice: sentence → transliteration ---- */
const BKTR = {
 "את תהיי מורה טובה": "at tihyi mora tova",
 "אני אהיה מורה": "ani ehye mora",
 "תהיה לך דירה יפה": "tihye lecha dira yafa",
 "חדר השינה": "chadar hashena",
 "חדרי שינה": "chadrei shena",
 "חדר אוכל": "chadar ochel",
 "זה יותר מדי רחוק": "ze yoter midai rachok",
 "נדבר אחר כך": "nedaber achar kach"
};
