/* Hebrew course content.
 *
 * Every item is a string:  "hebrew|transliteration|english|note|speak|plain"
 *   - hebrew: pointed (with vowel signs) up to A2; unpointed from B1 on, as Hebrew is normally written
 *   - note, speak and plain are optional. `speak` is the Hebrew that text-to-speech reads (defaults to `plain`, then `hebrew`).
 *   - plain: the everyday unpointed spelling, shown when vowel points are switched off. Only needed where it is not
 *     simply `hebrew` without its points: unpointed Hebrew adds ו and י as vowel letters (בֹּקֶר → בוקר, not בקר).
 * kind: 'letters'   – the answer is the letter's name (transliteration field)
 *       'syllables' – the answer is the sound (transliteration field)
 *       'words'     – the answer is the English meaning
 * level: 0 = Alef-Bet, 1..6 = A1..C2
 */
(function (root) {
  const SH = 'שׁ'; // shin with its right-hand dot
  const SI = 'שׂ'; // sin with its left-hand dot

  const LEVELS = [
    { n: 0, code: 'Alef-Bet', name: 'The letters' },
    { n: 1, code: 'A1', name: 'Beginner' },
    { n: 2, code: 'A2', name: 'Elementary' },
    { n: 3, code: 'B1', name: 'Intermediate' },
    { n: 4, code: 'B2', name: 'Upper intermediate' },
    { n: 5, code: 'C1', name: 'Advanced' },
    { n: 6, code: 'C2', name: 'Mastery' }
  ];

  const UNITS = [
    /* ───────────── Alef-Bet ───────────── */
    { id: 'l1', level: 0, kind: 'letters', emoji: 'א', title: 'Letters I', blurb: 'Alef to yod — the first ten letters', raw: [
      'א|alef|silent — it just carries a vowel|Like the tiny pause in “uh-oh”. Example: אַבָּא (aba, dad).|אַבָּא',
      'ב|bet|b as in bed (with a dot: בּ) · v as in van (without)|Example: בַּיִת (bayit, house).|בַּיִת',
      'ג|gimel|g as in go|Example: גָּדוֹל (gadol, big).|גָּדוֹל',
      'ד|dalet|d as in dog|Example: דֶּלֶת (delet, door).|דֶּלֶת',
      'ה|he|h as in hat|At the end of a word it is usually silent. Example: הַר (har, mountain).|הַר',
      'ו|vav|v as in van|It also writes the vowels “o” and “u”. Example: וֶרֶד (vered, rose).|וֶרֶד',
      'ז|zayin|z as in zoo|Example: זָהָב (zahav, gold).|זָהָב',
      'ח|khet|kh — the ch of Scottish “loch”|A rasping sound from the throat. Example: חָלָב (khalav, milk).|חָלָב',
      'ט|tet|t as in top|Sounds just like tav (ת). Example: טוֹב (tov, good).|טוֹב',
      'י|yod|y as in yes|It also writes the vowel “i”. Example: יָד (yad, hand).|יָד'
    ] },
    { id: 'l2', level: 0, kind: 'letters', emoji: 'ל', title: 'Letters II', blurb: 'Kaf to resh — ten more letters', raw: [
      'כ|kaf|k as in kite (with a dot: כּ) · kh (without)|Example: כֶּלֶב (kelev, dog).|כֶּלֶב',
      'ל|lamed|l as in let|Example: לֶחֶם (lekhem, bread).|לֶחֶם',
      'מ|mem|m as in map|Example: מַיִם (mayim, water).|מַיִם',
      'נ|nun|n as in net|Example: נֵר (ner, candle).|נֵר',
      'ס|samekh|s as in sun|Sounds just like sin (שׂ). Example: סֵפֶר (sefer, book).|סֵפֶר',
      'ע|ayin|silent in most speech (a throaty stop in older Hebrew)|Example: עַיִן (ayin, eye).|עַיִן',
      'פ|pe|p as in pen (with a dot: פּ) · f as in fun (without)|Example: פִּיל (pil, elephant).|פִּיל',
      'צ|tsadi|ts as in cats|Example: צִפּוֹר (tsipor, bird).|צִפּוֹר',
      'ק|kuf|k as in kite|Sounds just like kaf (כּ). Example: קָפֶה (kafe, coffee).|קָפֶה',
      'ר|resh|r — a soft, throaty r|Example: רַכֶּבֶת (rakevet, train).|רַכֶּבֶת'
    ] },
    { id: 'l3', level: 0, kind: 'letters', emoji: 'ת', title: 'Letters III', blurb: 'Shin, sin, tav and the five final forms', raw: [
      SH + '|shin|sh as in shop|The dot is on the right. Example: שָׁלוֹם (shalom, hello).|שָׁלוֹם',
      SI + '|sin|s as in sun|The dot is on the left. Example: שָׂמֵחַ (sameakh, happy).|שָׂמֵחַ',
      'ת|tav|t as in top|Example: תּוֹדָה (toda, thanks).|תּוֹדָה',
      'ך|final kaf|kh — only at the end of a word|Five letters change shape at the end of a word. Example: מֶלֶךְ (melekh, king).|מֶלֶךְ',
      'ם|final mem|m — only at the end of a word|A closed box. Example: מַיִם (mayim, water).|מַיִם',
      'ן|final nun|n — only at the end of a word|It drops below the line. Example: גַּן (gan, garden).|גַּן',
      'ף|final pe|f — only at the end of a word|Example: כַּף (kaf, spoon).|כַּף',
      'ץ|final tsadi|ts — only at the end of a word|Example: עֵץ (ets, tree).|עֵץ'
    ] },
    { id: 'l4', level: 0, kind: 'syllables', emoji: 'אָ', title: 'Vowel signs', blurb: 'Read the dots and dashes under the letters', raw: [
      'בַּ|ba|patakh — “a” as in father|A small line under the letter. In בּ the dot (dagesh) just makes it a hard b.|',
      'בֵּ|be|tsere — “e” as in bed|Two dots side by side under the letter.|',
      'בִּ|bi|khirik — “i” as in machine|One dot under the letter.|',
      'בֹּ|bo|kholam — “o” as in more|A dot above the letter.|',
      'בּוּ|bu|shuruk — “u” as in flute|A dot inside a vav.|',
      'מָ|ma|kamats — “a” as in father|The T-shaped sign. It sounds the same as patakh.|',
      'שֶׁ|she|segol — “e” as in bed|Three dots in a triangle.|',
      'דִּי|di|khirik + yod — “i” as in machine|A yod after the dot makes the “i” sound long.|',
      'לוֹ|lo|kholam male — “o” as in more|A vav with a dot above is another way to write “o”.|',
      'כֻּ|ku|kubuts — “u” as in flute|Three diagonal dots under the letter.|'
    ] },

    /* ───────────── A1 ───────────── */
    { id: 'a1', level: 1, kind: 'words', emoji: '👋', title: 'First words', blurb: 'Greetings and good manners', raw: [
      'שָׁלוֹם|shalom|Hello; goodbye; peace|Used for both “hello” and “goodbye”.',
      'בֹּקֶר טוֹב|boker tov|Good morning|||בוקר טוב',
      'עֶרֶב טוֹב|erev tov|Good evening',
      'תּוֹדָה|toda|Thank you|Add רַבָּה (raba) for “thank you very much”.',
      'בְּבַקָּשָׁה|bevakasha|Please; you’re welcome',
      'כֵּן|ken|Yes',
      'לֹא|lo|No',
      'סְלִיחָה|slikha|Sorry; excuse me',
      'מַה נִּשְׁמָע?|ma nishma?|What’s up? How are you?|Literally “what is heard?”. A common reply is בְּסֵדֶר (beseder, fine).',
      'לְהִתְרָאוֹת|lehitra’ot|See you; goodbye|Literally “to seeing each other”.'
    ] },
    { id: 'a2', level: 1, kind: 'words', emoji: '🤝', title: 'Me & you', blurb: 'Introduce yourself and meet someone', raw: [
      'אֲנִי|ani|I',
      'אַתָּה|ata|you (to a man)|Hebrew has different words for “you” to a man and to a woman.',
      'אַתְּ|at|you (to a woman)',
      'הוּא|hu|he',
      'הִיא|hi|she',
      'אֲנַחְנוּ|anakhnu|we',
      'מָה שִׁמְךָ?|ma shimkha?|What’s your name? (to a man)|To a woman: מָה שְׁמֵךְ? (ma shmekh?)',
      'קוֹרְאִים לִי דָּנָה.|kor’im li Dana.|My name is Dana.|Literally “they call me Dana”.',
      'נָעִים מְאוֹד.|na’im me’od.|Nice to meet you.',
      'אֲנִי מִיִּשְׂרָאֵל.|ani miyisra’el.|I’m from Israel.|מִ־ (mi-) means “from”.'
    ] },
    { id: 'a3', level: 1, kind: 'words', emoji: '🍞', title: 'Food & drink', blurb: 'Order something and say it’s tasty', raw: [
      'מַיִם|mayim|water|Always plural in Hebrew.',
      'לֶחֶם|lekhem|bread',
      'קָפֶה|kafe|coffee',
      'תַּפּוּחַ|tapuakh|apple',
      'חָלָב|khalav|milk',
      'אֲנִי רוֹצֶה מַיִם.|ani rotse mayim.|I want water. (a man speaking)|A woman says רוֹצָה (rotsa). Verbs agree with the speaker’s gender.',
      'אֲנִי שׁוֹתֶה קָפֶה.|ani shote kafe.|I drink coffee. (a man speaking)|A woman says שׁוֹתָה (shota).',
      'טָעִים|ta’im|tasty',
      'הַתַּפְרִיט, בְּבַקָּשָׁה.|hatafrit, bevakasha.|The menu, please.',
      'הַחֶשְׁבּוֹן, בְּבַקָּשָׁה.|hakheshbon, bevakasha.|The bill, please.'
    ] },
    { id: 'a4', level: 1, kind: 'words', emoji: '🏠', title: 'Family & home', blurb: 'People, places and pets', raw: [
      'אִמָּא|ima|mum',
      'אַבָּא|aba|dad',
      'יֶלֶד|yeled|boy; child|A girl is יַלְדָּה (yalda).',
      'בַּיִת|bayit|house; home',
      'אָח|akh|brother',
      'אָחוֹת|akhot|sister',
      'כֶּלֶב|kelev|dog',
      'חָתוּל|khatul|cat',
      'יֵשׁ לִי כֶּלֶב.|yesh li kelev.|I have a dog.|Hebrew has no verb “to have”: it says “there is to-me a dog”.',
      'הַמִּשְׁפָּחָה שֶׁלִּי גְּדוֹלָה.|hamishpakha sheli gdola.|My family is big.'
    ] },
    { id: 'a5', level: 1, kind: 'words', emoji: '🚆', title: 'Getting around', blurb: 'Ask for directions and for help', raw: [
      'אֵיפֹה הַתַּחֲנָה?|eifo hatakhana?|Where is the station?',
      'יָמִינָה|yamina|to the right',
      'שְׂמֹאלָה|smola|to the left',
      'יָשָׁר|yashar|straight ahead',
      'אוֹטוֹבּוּס|otobus|bus',
      'רַכֶּבֶת|rakevet|train',
      'שְׂדֵה תְּעוּפָה|sde te’ufa|airport|Literally “field of flight”.',
      'מָלוֹן|malon|hotel',
      'אֲנִי צָרִיךְ עֶזְרָה.|ani tsarikh ezra.|I need help. (a man speaking)|A woman says צְרִיכָה (tsrikha).',
      'אֲנִי לֹא מֵבִין.|ani lo mevin.|I don’t understand. (a man speaking)|A woman says מְבִינָה (mevina).'
    ] },
    { id: 'a6', level: 1, kind: 'words', emoji: '⏰', title: 'Numbers & time', blurb: 'Count to five and talk about days', raw: [
      'אַחַת|akhat|one|These are the counting forms. Before a masculine noun: אֶחָד, שְׁנַיִם, שְׁלוֹשָׁה…',
      'שְׁתַּיִם|shtayim|two|||שתיים',
      'שָׁלוֹשׁ|shalosh|three',
      'אַרְבַּע|arba|four',
      'חָמֵשׁ|khamesh|five',
      'הַיּוֹם|hayom|today',
      'מָחָר|makhar|tomorrow',
      'אֶתְמוֹל|etmol|yesterday',
      'עַכְשָׁיו|akhshav|now',
      'נִתְרָאֶה מָחָר.|nitra’e makhar.|See you tomorrow.'
    ] },

    /* ───────────── A2 ───────────── */
    { id: 'b1', level: 2, kind: 'words', emoji: '🛍️', title: 'Shopping & money', blurb: 'Prices, sizes and paying', raw: [
      'כַּמָּה זֶה עוֹלֶה?|kama ze ole?|How much does it cost?',
      'יָקָר|yakar|expensive',
      'זוֹל|zol|cheap',
      'שֶׁקֶל|shekel|shekel|The currency of Israel. Plural: שְׁקָלִים (shkalim).',
      'אֲנִי רוֹצֶה לִקְנוֹת חוּלְצָה.|ani rotse liknot khultsa.|I want to buy a shirt. (a man speaking)',
      'מִדָּה|mida|size|||מידה',
      'אֶפְשָׁר לְשַׁלֵּם בְּכַרְטִיס?|efshar leshalem bekartis?|Can I pay by card?|אֶפְשָׁר (efshar) = “is it possible”. Very useful.',
      'קֻפָּה|kupa|checkout; cash desk|||קופה',
      'מִבְצָע|mivtsa|sale; special offer',
      'תּוֹדָה, אֲנִי רַק מִסְתַּכֵּל.|toda, ani rak mistakel.|Thanks, I’m just looking. (a man speaking)'
    ] },
    { id: 'b2', level: 2, kind: 'words', emoji: '🌅', title: 'Daily routine', blurb: 'Mornings, evenings and everything between', raw: [
      'אֲנִי מִתְעוֹרֵר בְּשֶׁבַע.|ani mit’orer besheva.|I wake up at seven. (a man speaking)',
      'אֲרוּחַת בֹּקֶר|arukhat boker|breakfast|||ארוחת בוקר',
      'אֲנִי הוֹלֵךְ לָעֲבוֹדָה.|ani holekh la’avoda.|I’m going to work. (a man speaking)',
      'אֲרוּחַת צָהֳרַיִם|arukhat tsohorayim|lunch|||ארוחת צהריים',
      'אֲרוּחַת עֶרֶב|arukhat erev|dinner',
      'אֲנִי חוֹזֵר הַבַּיְתָה.|ani khozer habayta.|I’m going back home. (a man speaking)',
      'אֲנִי רוֹאֶה טֶלֶוִיזְיָה.|ani ro’e televizya.|I’m watching TV. (a man speaking)|||אני רואה טלוויזיה.',
      'אֲנִי הוֹלֵךְ לִישֹׁן.|ani holekh lishon.|I’m going to sleep. (a man speaking)|||אני הולך לישון.',
      'כָּל יוֹם|kol yom|every day',
      'אֲנִי מִתְקַלֵּחַ בַּבֹּקֶר.|ani mitkale’akh baboker.|I shower in the morning. (a man speaking)|||אני מתקלח בבוקר.'
    ] },
    { id: 'b3', level: 2, kind: 'words', emoji: '🌦️', title: 'Weather & seasons', blurb: 'Talk about the weather and the year', raw: [
      'מֶזֶג אֲוִויר|mezeg avir|weather',
      'חַם|kham|hot',
      'קַר|kar|cold',
      'גֶּשֶׁם|geshem|rain',
      'שֶׁמֶשׁ|shemesh|sun',
      'קַיִץ|kayits|summer',
      'חֹרֶף|khoref|winter|In Israel, winter is the rainy season.||חורף',
      'אָבִיב|aviv|spring',
      'סְתָו|stav|autumn|||סתיו',
      'הַיּוֹם חַם מְאוֹד.|hayom kham me’od.|It’s very hot today.'
    ] },
    { id: 'b4', level: 2, kind: 'words', emoji: '🩺', title: 'Body & health', blurb: 'Feeling unwell and getting help', raw: [
      'רֹאשׁ|rosh|head',
      'יָד|yad|hand; arm',
      'עַיִן|ayin|eye',
      'בֶּטֶן|beten|stomach',
      'רוֹפֵא|rofe|doctor|A woman doctor: רוֹפְאָה (rofa).',
      'בֵּית חוֹלִים|beit kholim|hospital|Literally “house of the sick”.',
      'כּוֹאֵב לִי הָרֹאשׁ.|ko’ev li harosh.|I have a headache.|Literally “the head hurts me”.',
      'אֲנִי לֹא מַרְגִּישׁ טוֹב.|ani lo margish tov.|I don’t feel well. (a man speaking)',
      'תְּרוּפָה|trufa|medicine',
      'צָרִיךְ לָלֶכֶת לָרוֹפֵא.|tsarikh lalekhet larofe.|You need to go to the doctor.'
    ] },
    { id: 'b5', level: 2, kind: 'words', emoji: '📆', title: 'Yesterday & tomorrow', blurb: 'Talk about the past and make plans', raw: [
      'אֶתְמוֹל הָלַכְתִּי לַשּׁוּק.|etmol halakhti lashuk.|Yesterday I went to the market.',
      'אֶתְמוֹל אָכַלְתִּי פִּיצָה.|etmol akhalti pitsa.|Yesterday I ate pizza.',
      'מָחָר אֵלֵךְ לַיָּם.|makhar elekh layam.|Tomorrow I’ll go to the sea.',
      'בַּשָּׁבוּעַ הַבָּא|bashavua haba|next week',
      'בַּשָּׁבוּעַ שֶׁעָבַר|bashavua she’avar|last week',
      'אֲנִי אֶלְמַד עִבְרִית.|ani elmad ivrit.|I will study Hebrew.',
      'לָמַדְתִּי עִבְרִית.|lamadti ivrit.|I studied Hebrew.|Past tense: the ending -תִּי (-ti) means “I”.',
      'יוֹם רִאשׁוֹן|yom rishon|Sunday|Literally “first day”. The week runs Sunday–Saturday.',
      'מָה עָשִׂיתָ אֶתְמוֹל?|ma asita etmol?|What did you do yesterday? (to a man)',
      'מָה תַּעֲשֶׂה מָחָר?|ma ta’ase makhar?|What will you do tomorrow? (to a man)'
    ] },

    /* ───────────── B1 (unpointed from here) ───────────── */
    { id: 'c1', level: 3, kind: 'words', emoji: '💼', title: 'Work & study', blurb: 'Jobs, offices and classes', raw: [
      'עבודה|avoda|work; job',
      'משרד|misrad|office',
      'מורה|more|teacher',
      'סטודנט|student|student (male)|A woman: סטודנטית (studentit).',
      'אני לומד באוניברסיטה.|ani lomed ba’universita.|I study at university. (a man speaking)',
      'יש לי פגישה בעשר.|yesh li pgisha be’eser.|I have a meeting at ten.',
      'אני עובד בחברת הייטק.|ani oved bekhevrat hai-tek.|I work at a high-tech company. (a man speaking)',
      'מה אתה עושה בחיים?|ma ata ose bakhayim?|What do you do for a living? (to a man)',
      'משכורת|maskoret|salary',
      'קורות חיים|korot khayim|CV; résumé'
    ] },
    { id: 'c2', level: 3, kind: 'words', emoji: '🧳', title: 'Travel', blurb: 'Hotels, tickets and trips', raw: [
      'דרכון|darkon|passport',
      'כרטיס טיסה|kartis tisa|plane ticket',
      'מזוודה|mizvada|suitcase',
      'הזמנתי חדר במלון.|hizmanti kheder bemalon.|I booked a room at a hotel.',
      'באיזו שעה הטיסה?|be’ezo sha’a hatisa?|What time is the flight?',
      'תחנה מרכזית|takhana merkazit|central bus station',
      'חופשה|khufsha|holiday; vacation',
      'נסענו לאילת.|nasanu le’eilat.|We travelled to Eilat.',
      'איפה אפשר לשכור רכב?|eifo efshar liskor rekhev?|Where can I rent a car?',
      'הטיסה התעכבה.|hatisa hit’akheva.|The flight was delayed.'
    ] },
    { id: 'c3', level: 3, kind: 'words', emoji: '💭', title: 'Feelings & opinions', blurb: 'Say what you feel and think', raw: [
      'אני שמח.|ani sameakh.|I’m happy. (a man speaking)|A woman says שמחה (smekha).',
      'אני עצוב.|ani atsuv.|I’m sad. (a man speaking)',
      'אני מתרגש.|ani mitragesh.|I’m excited; I’m moved. (a man speaking)',
      'לדעתי|leda’ati|in my opinion',
      'אני חושב שזה רעיון טוב.|ani khoshev sheze ra’ayon tov.|I think it’s a good idea. (a man speaking)',
      'אני מסכים.|ani maskim.|I agree. (a man speaking)',
      'אני לא מסכים.|ani lo maskim.|I disagree. (a man speaking)',
      'זה מעניין.|ze me’anyen.|That’s interesting.',
      'נמאס לי.|nimas li.|I’m fed up.|Literally “it has become boring to me”.',
      'אכפת לי.|ekhpat li.|I care.'
    ] },
    { id: 'c4', level: 3, kind: 'words', emoji: '📱', title: 'Technology & media', blurb: 'Phones, messages and the news', raw: [
      'טלפון|telefon|phone',
      'הודעה|hoda’a|message',
      'אינטרנט|internet|internet',
      'סיסמה|sisma|password',
      'אפשר לשלוח לי הודעה?|efshar lishlokh li hoda’a?|Can you send me a message?',
      'האפליקציה לא עובדת.|ha’aplikatsya lo ovedet.|The app isn’t working.',
      'חדשות|khadashot|news',
      'כתבה|katava|article; news report',
      'מצאתי את זה ברשת.|matsati et ze barashet.|I found it online.',
      'תוריד את האפליקציה.|torid et ha’aplikatsya.|Download the app. (to a man)'
    ] },
    { id: 'c5', level: 3, kind: 'words', emoji: '📌', title: 'Plans & invitations', blurb: 'Invite, accept, decline and reschedule', raw: [
      'בא לך לבוא לארוחת ערב?|ba lekha lavo le’arukhat erev?|Do you feel like coming to dinner? (to a man)',
      'בכיף|bekhef|gladly; with pleasure|Informal and very common.',
      'לצערי, לא אוכל.|letsa’ari, lo ukhal.|Unfortunately, I can’t.',
      'אפשר לדחות?|efshar lidkhot?|Can we postpone?',
      'מתי נוח לך?|matay nokhe lekha?|When is it convenient for you? (to a man)',
      'נתראה בערב.|nitra’e ba’erev.|See you this evening.',
      'אני מאחר.|ani me’akher.|I’m running late. (a man speaking)',
      'בוא נלך לסרט.|bo nelekh lasret.|Let’s go to a film. (to a man)',
      'מקום המפגש|mekom hamifgash|the meeting place',
      'נקבע על שבע?|nikba al sheva?|Shall we say seven o’clock?'
    ] },
    { id: 'c6', level: 3, kind: 'words', emoji: '🎨', title: 'Free time', blurb: 'Hobbies, sport and music', raw: [
      'תחביב|takhbiv|hobby',
      'ספורט|sport|sport',
      'מוזיקה|muzika|music',
      'סרט|seret|film',
      'ספר|sefer|book',
      'אני אוהב לרוץ.|ani ohev laruts.|I love running. (a man speaking)',
      'אני משחק כדורגל.|ani misakhek kaduregel.|I play football. (a man speaking)',
      'חוף הים|khof hayam|the beach',
      'קונצרט|kontsert|concert',
      'מה אתה עושה בזמן הפנוי?|ma ata ose bazman hapanuy?|What do you do in your free time? (to a man)'
    ] },

    /* ───────────── B2 ───────────── */
    { id: 'd1', level: 4, kind: 'words', emoji: '📰', title: 'Society & news', blurb: 'Discuss current events', raw: [
      'חברה|khevra|society; company',
      'ממשלה|memshala|government',
      'בחירות|bekhirot|elections',
      'כלכלה|kalkala|economy',
      'מחאה|makha’a|protest',
      'יוקר המחיה|yoker hamikhya|cost of living',
      'הציבור דורש שינוי.|hatsibur dorash shinui.|The public demands change.',
      'הדיון בכנסת התחמם.|hadiyun baknesset hitkhamem.|The debate in the Knesset heated up.',
      'זכויות אדם|zkhuyot adam|human rights',
      'לפי הסקר|lefi hasekar|according to the survey'
    ] },
    { id: 'd2', level: 4, kind: 'words', emoji: '🗣️', title: 'Making a case', blurb: 'Argue, compare and conclude', raw: [
      'מצד אחד… מצד שני…|mitsad ekhad… mitsad sheni…|on the one hand… on the other hand…',
      'לדעתי יש כאן טעות.|leda’ati yesh kan ta’ut.|In my view there’s a mistake here.',
      'בנוסף|benosaf|in addition',
      'לעומת זאת|le’umat zot|by contrast',
      'למרות שהוא צודק|lamrot shehu tsodek|even though he’s right',
      'הסיבה העיקרית|hasiba ha’ikarit|the main reason',
      'כתוצאה מכך|ketotsa’a mikakh|as a result',
      'אני מתנגד להצעה.|ani mitnaged lahatsa’a.|I object to the proposal. (a man speaking)',
      'צריך להוכיח את זה.|tsarikh lehokhi’akh et ze.|That needs to be proven.',
      'לסיכום|lesikum|in conclusion'
    ] },
    { id: 'd3', level: 4, kind: 'words', emoji: '🏢', title: 'At work', blurb: 'Professional conversations', raw: [
      'ישיבה|yeshiva|meeting',
      'מנהל|menahel|manager',
      'לקוח|lakoakh|client; customer',
      'דוח|do’akh|report',
      'תקציב|taktsiv|budget',
      'מועד אחרון|moed akharon|deadline',
      'אשלח לך את המסמך עד סוף היום.|eshlakh lekha et hamismakh ad sof hayom.|I’ll send you the document by the end of the day.',
      'נשמח לשתף פעולה.|nismakh leshatef pe’ula.|We’d be glad to cooperate.',
      'אפשר לקבוע שיחת וידאו?|efshar likbo’a sikhat video?|Can we schedule a video call?',
      'הפרויקט מתקדם לפי התוכנית.|haproyekt mitkadem lefi hatokhnit.|The project is progressing according to plan.'
    ] },
    { id: 'd4', level: 4, kind: 'words', emoji: '🕎', title: 'Culture & holidays', blurb: 'Celebrations, customs and food culture', raw: [
      'שבת|shabbat|Sabbath; Saturday',
      'ראש השנה|rosh hashana|the Jewish New Year',
      'יום כיפור|yom kipur|Day of Atonement',
      'פסח|pesakh|Passover',
      'חנוכה|khanuka|Hanukkah',
      'סופגנייה|sufganiya|jelly doughnut|The traditional Hanukkah treat.',
      'חג שמח!|khag sameakh!|Happy holiday!',
      'ארוחת שבת|arukhat shabbat|Shabbat dinner',
      'יום העצמאות|yom ha’atsma’ut|Independence Day',
      'מדליקים נרות.|madlikim nerot.|They light candles.'
    ] },

    /* ───────────── C1 ───────────── */
    { id: 'e1', level: 5, kind: 'words', emoji: '🌫️', title: 'Nuance', blurb: 'Soften, qualify and be precise', raw: [
      'אולי|ulay|maybe',
      'כנראה|kanir’e|apparently; probably',
      'בהחלט|behekhlet|definitely',
      'לא בהכרח|lo behekhrekh|not necessarily',
      'יחסית|yakhasit|relatively',
      'במידה מסוימת|bemida mesuyemet|to a certain extent',
      'אין ספק שהמצב מורכב.|ein safek shehamatsav murkav.|There is no doubt the situation is complex.',
      'מה שחשוב הוא העיקרון.|ma shekhashuv hu ha’ikaron.|What matters is the principle.',
      'אם אפשר לומר כך|im efshar lomar kakh|if one can put it that way',
      'בקושי|bekoshi|barely'
    ] },
    { id: 'e2', level: 5, kind: 'words', emoji: '🖋️', title: 'Formal writing', blurb: 'Letters, emails and official language', raw: [
      'לכבוד|likhvod|To (the heading of a formal letter)|Literally “in honour of”.',
      'הנדון|hanidon|Re:; the subject at hand',
      'בכבוד רב|bikhvod rav|Yours sincerely',
      'אני פונה אליכם בנוגע למשרה.|ani poneh alekhem benogea lamisra.|I am writing to you regarding the position.',
      'מצורף מסמך.|mitsoraf mismakh.|A document is attached.',
      'אודה לכם על תשובתכם.|odeh lakhem al teshuvatkhem.|I would be grateful for your reply.',
      'בהתאם להסכם|beheta’em lahesekem|in accordance with the agreement',
      'אנו מתנצלים על אי הנוחות.|anu mitnatslim al i hanokhut.|We apologise for the inconvenience.',
      'תוקף|tokef|validity',
      'נא לשמור על סודיות.|na lishmor al sodiyut.|Please maintain confidentiality.'
    ] },
    { id: 'e3', level: 5, kind: 'words', emoji: '🔮', title: 'What if…', blurb: 'Conditions, wishes and regrets', raw: [
      'אילו הייתי עשיר…|ilu hayiti ashir…|If I were rich… (a man speaking)',
      'אם ירד גשם, נישאר בבית.|im yered geshem, nisha’er babayit.|If it rains, we’ll stay home.',
      'הלוואי שהיה לי יותר זמן.|halevay shehaya li yoter zman.|I wish I had more time.',
      'חבל שלא באת.|khaval shelo bata.|Too bad you didn’t come. (to a man)',
      'אם הייתי יודע, הייתי בא.|im hayiti yode’a, hayiti ba.|If I had known, I would have come. (a man speaking)',
      'בתנאי שתגיע בזמן|bitnai shtagi’a bazman|on condition that you arrive on time',
      'אלמלא|elmale|were it not for',
      'אפילו אם|afilu im|even if',
      'במקרה כזה|bemikre ze|in that case',
      'מה היה קורה אילו לא הייתי שם?|ma haya kore ilu lo hayiti sham?|What would have happened if I hadn’t been there?'
    ] },

    /* ───────────── C2 ───────────── */
    { id: 'f1', level: 6, kind: 'words', emoji: '😎', title: 'Idioms & slang', blurb: 'How Israelis really talk', raw: [
      'סבבה|sababa|cool; fine; OK|From Arabic. You’ll hear it constantly.',
      'יאללה|yalla|come on; let’s go|From Arabic.',
      'אין מצב|ein matsav|no way',
      'על הפנים|al hapanim|awful|Literally “on the face”.',
      'חבל על הזמן|khaval al hazman|amazing; top quality|Literally “a waste of time” — but said as praise!',
      'לשבור את הראש|lishbor et harosh|to rack one’s brain',
      'ירד לי האסימון|yarad li ha’asimon|the penny dropped|From the old payphone tokens (אסימון).',
      'אין לי כוח|ein li ko’akh|I can’t be bothered|Literally “I have no strength”.',
      'דווקא|davka|specifically; on purpose; actually',
      'תכלס|takhles|to be frank; bottom line'
    ] },
    { id: 'f2', level: 6, kind: 'words', emoji: '📜', title: 'Biblical & literary', blurb: 'Phrases that echo through the language', raw: [
      'בראשית|bereshit|in the beginning|The first word of the Bible.',
      'ואהבת לרעך כמוך|ve’ahavta lere’akha kamokha|love your neighbour as yourself|Leviticus 19:18.',
      'אם אין אני לי מי לי|im ein ani li mi li|if I am not for myself, who will be for me|Hillel, Pirkei Avot.',
      'לא על הלחם לבדו יחיה האדם|lo al halekhem levado yikhye ha’adam|man shall not live by bread alone|Deuteronomy 8:3.',
      'עין תחת עין|ayin takhat ayin|an eye for an eye',
      'כל העולם כולו גשר צר מאוד|kol ha’olam kulo gesher tsar me’od|the whole world is a very narrow bridge|Attributed to Rabbi Nachman of Breslov.',
      'שמע ישראל|shma yisra’el|Hear, O Israel|The opening of the central Jewish prayer.',
      'הנה מה טוב ומה נעים|hine ma tov uma na’im|how good and how pleasant|Psalm 133.',
      'דרך ארץ|derekh erets|good manners; decency|Literally “the way of the land”.',
      'תיקון עולם|tikun olam|repairing the world'
    ] },
    { id: 'f3', level: 6, kind: 'words', emoji: '🔬', title: 'Ideas & rhetoric', blurb: 'Research, evidence and discovery', raw: [
      'השערה|hash’ara|hypothesis',
      'ראיות|re’ayot|evidence',
      'מחקר|mekhkar|research',
      'תגלית|tagalit|discovery',
      'המסקנה נובעת מהנתונים.|hamaskana nove’at mehanetunim.|The conclusion follows from the data.',
      'יש לבחון את ההנחה.|yesh livkhon et hahanakha.|We need to examine the assumption.',
      'אין זה מובן מאליו.|ein ze muvan me’eilav.|That is not self-evident.',
      'השאלה היא לא רק מה אלא גם למה.|hash’ela hi lo rak ma ela gam lama.|The question is not only what, but also why.',
      'הפער בין התיאוריה למעשה|hapa’ar ben hateoriya lama’ase|the gap between theory and practice',
      'האדם הוא יצור חברתי.|ha’adam hu yetsur khevrati.|Man is a social creature.'
    ] },

    /* ───────────── Goal units: only on the path of learners who chose that goal ───────────── */
    { id: 'tr1', goal: 'travel', level: 2, kind: 'words', emoji: '🚕', title: 'Around town', blurb: 'Taxis, buses, maps and getting unlost', raw: [
      'מוֹנִית|monit|taxi',
      'תַּחֲנַת אוֹטוֹבּוּס|takhanat otobus|bus stop|Two nouns side by side: the first changes slightly (תַּחֲנָה → תַּחֲנַת).',
      'מַפָּה|mapa|map',
      'אֲנִי אָבוּד.|ani avud.|I’m lost. (a man speaking)|A woman says אֲבוּדָה (avuda).',
      'תַּעֲצֹר פֹּה, בְּבַקָּשָׁה.|ta’atsor po, bevakasha.|Stop here, please. (to a man)|To a woman: תַּעַצְרִי (ta’atsri).||תעצור פה, בבקשה.',
      'כַּמָּה זְמַן זֶה לוֹקֵחַ?|kama zman ze lokeakh?|How long does it take?',
      'יֵשׁ מָקוֹם פָּנוּי?|yesh makom panuy?|Is there a free seat?',
      'אֶפְשָׁר לְצַלֵּם?|efshar letsalem?|May I take a photo?',
      'חוֹף|khof|beach',
      'שׁוּק|shuk|market'
    ] },
    { id: 'tr2', goal: 'travel', level: 3, kind: 'words', emoji: '🆘', title: 'When things go wrong', blurb: 'Lost, ill, robbed or delayed', raw: [
      'אבד לי הדרכון.|avad li hadarkon.|I’ve lost my passport.',
      'תקראו למשטרה.|tikre’u lamishtara.|Call the police. (to several people)',
      'איפה בית המרקחת?|eifo beit hamirkakhat?|Where is the pharmacy?',
      'אני צריך רופא דחוף.|ani tsarikh rofe dakhuf.|I urgently need a doctor. (a man speaking)',
      'גנבו לי את התיק.|ganvu li et hataik.|My bag was stolen.',
      'אני אלרגי לאגוזים.|ani alergi le’egozim.|I’m allergic to nuts. (a man speaking)',
      'הכרטיס לא עובד.|hakartis lo oved.|The card isn’t working.',
      'אפשר להחליף כסף?|efshar lehakhlif kesef?|Can I exchange money?',
      'הרכבת האחרונה כבר יצאה.|harakevet ha’akharona kvar yatsa.|The last train has already left.',
      'ההזמנה בוטלה.|hahazmana butla.|The booking was cancelled.'
    ] },
    { id: 'wk1', goal: 'work', level: 2, kind: 'words', emoji: '🧑‍💼', title: 'Introducing your job', blurb: 'Say what you do and manage your day', raw: [
      'אֲנִי מְהַנְדֵּס.|ani mehandes.|I’m an engineer. (a man speaking)|A woman says מְהַנְדֶּסֶת (mehandeset).',
      'אֲנִי עוֹבֵד בְּחֶבְרָה.|ani oved bekhevra.|I work for a company. (a man speaking)',
      'צֶוֶת|tsevet|team|||צוות',
      'מַחְשֵׁב|makhshev|computer',
      'אִימֵייל|imeil|email',
      'פְּגִישָׁה|pgisha|meeting',
      'שְׁעוֹת עֲבוֹדָה|sha’ot avoda|working hours',
      'יֵשׁ לִי יוֹם עָמוּס.|yesh li yom amus.|I have a busy day.',
      'אֶשְׁלַח לְךָ מָחָר.|eshlakh lekha makhar.|I’ll send it to you tomorrow. (to a man)',
      'סְלִיחָה עַל הָאִחוּר.|slikha al ha’ikhur.|Sorry for being late.|||סליחה על האיחור.'
    ] },
    { id: 'wk2', goal: 'work', level: 3, kind: 'words', emoji: '📝', title: 'Job hunting', blurb: 'Applications, interviews and offers', raw: [
      'ראיון עבודה|re’ayon avoda|job interview',
      'מכתב מקדים|mikhtav mekadem|cover letter',
      'ניסיון|nisayon|experience',
      'משרה|misra|position; post',
      'אני מחפש עבודה.|ani mekhapes avoda.|I’m looking for a job. (a man speaking)',
      'מה החוזקות שלך?|ma hakhozkot shelkha?|What are your strengths? (to a man)',
      'מתי אפשר להתחיל?|matay efshar lehatkhil?|When can I start?',
      'שכר|sakhar|pay; salary',
      'המלצות|hamlatsot|references; recommendations',
      'תודה על ההזדמנות.|toda al hahizdamnut.|Thank you for the opportunity.'
    ] },
    { id: 'fm1', goal: 'family', level: 2, kind: 'words', emoji: '👵', title: 'Talking with family', blurb: 'Grandparents, cousins and kind words', raw: [
      'סַבָּא|saba|grandpa',
      'סַבְתָּא|savta|grandma',
      'דּוֹד|dod|uncle',
      'דּוֹדָה|doda|aunt',
      'בֶּן דּוֹד|ben dod|cousin (male)',
      'מָה שְׁלוֹם הַמִּשְׁפָּחָה?|ma shlom hamishpakha?|How is the family?',
      'אֲנִי אוֹהֵב אוֹתְךָ.|ani ohev otkha.|I love you. (a man to a man)|A woman says אוֹהֶבֶת (ohevet); to a woman, אוֹתָךְ (otakh).',
      'אֲנִי מִתְגַּעְגֵּעַ אֵלֶיךָ.|ani mitga’age’a elekha.|I miss you. (a man to a man)',
      'יוֹם הֻלֶּדֶת שָׂמֵחַ!|yom huledet sameakh!|Happy birthday!|||יום הולדת שמח!',
      'בּוֹא לְבַקֵּר.|bo levaker.|Come and visit. (to a man)'
    ] },
    { id: 'fm2', goal: 'family', level: 3, kind: 'words', emoji: '🎉', title: 'Celebrations & small talk', blurb: 'Weddings, Friday dinners and catching up', raw: [
      'מזל טוב!|mazal tov!|Congratulations!',
      'חתונה|khatuna|wedding',
      'תבוא לארוחת שישי.|tavo le’arukhat shishi.|Come to Friday dinner. (to a man)|Friday-night dinner is the big weekly family meal.',
      'מה חדש?|ma khadash?|What’s new?',
      'מה קורה?|ma kore?|How’s it going?',
      'היה לי כיף איתך.|haya li kef itkha.|I had fun with you. (to a man)',
      'תמסור דרישת שלום להורים.|timsor drishat shalom lahorim.|Give my regards to your parents. (to a man)',
      'אנחנו משפחה גדולה.|anakhnu mishpakha gdola.|We’re a big family.',
      'איזה כיף לראות אותך!|eize kef lir’ot otkha!|How nice to see you! (to a man)',
      'נדבר בקרוב.|nedaber bekarov.|Talk soon.'
    ] },
    { id: 'fa1', goal: 'faith', level: 2, kind: 'words', emoji: '🕯️', title: 'Shabbat & prayer words', blurb: 'The vocabulary of the synagogue and the Friday table', raw: [
      'שַׁבָּת שָׁלוֹם|shabbat shalom|Shabbat peace — the Shabbat greeting',
      'בָּרוּךְ|barukh|blessed',
      'אָמֵן|amen|amen',
      'תְּפִלָּה|tfila|prayer|||תפילה',
      'בֵּית כְּנֶסֶת|beit knesset|synagogue|Literally “house of assembly”.',
      'סֵפֶר תּוֹרָה|sefer tora|Torah scroll',
      'נֵרוֹת שַׁבָּת|nerot shabbat|Shabbat candles',
      'יַיִן|yayin|wine',
      'חַלָּה|khala|challah',
      'קִדּוּשׁ|kidush|kiddush; the blessing over wine|||קידוש'
    ] },
    { id: 'fa2', goal: 'faith', level: 3, kind: 'words', emoji: '📖', title: 'Roots & the text', blurb: 'How Hebrew words are built — the key to reading sources', raw: [
      'תורה|tora|Torah; teaching',
      'נביאים|nevi’im|Prophets',
      'תהילים|tehilim|Psalms',
      'פרשה|parasha|weekly Torah portion',
      'פסוק|pasuk|verse',
      'שורש|shoresh|root|Almost every Hebrew word grows from a three-letter root. כ־ת־ב (k-t-v) gives כתב, כתבה, מכתב, כתובת — all about writing.',
      'בניין|binyan|verb pattern|Seven patterns (בניינים) shape a root’s meaning: active, passive, intensive, causative…',
      'עברית מקראית|ivrit mikra’it|Biblical Hebrew',
      'פירוש|peirush|commentary; explanation',
      'לימוד|limud|study'
    ] },
    { id: 'mv1', goal: 'move', level: 2, kind: 'words', emoji: '🏦', title: 'Everyday errands', blurb: 'Bank, post office, rent and the health fund', raw: [
      'תְּעוּדַת זֶהוּת|te’udat zehut|ID card',
      'בַּנְק|bank|bank',
      'דּוֹאַר|do’ar|post office; mail',
      'דִּירָה|dira|apartment',
      'שָׁכֵן|shakhen|neighbour (male)',
      'שְׂכַר דִּירָה|skhar dira|rent',
      'קוּפַּת חוֹלִים|kupat kholim|health fund|Israelis join a kupat kholim for their health care.',
      'תּוֹר|tor|queue; appointment',
      'אֲנִי צָרִיךְ לְמַלֵּא טֹפֶס.|ani tsarikh lemale tofes.|I need to fill in a form. (a man speaking)|||אני צריך למלא טופס.',
      'חֶשְׁבּוֹן חַשְׁמַל|kheshbon khashmal|electricity bill'
    ] },
    { id: 'mv2', goal: 'move', level: 3, kind: 'words', emoji: '🗂️', title: 'Bureaucracy & ulpan', blurb: 'Offices, permits and the intensive Hebrew course', raw: [
      'אולפן|ulpan|intensive Hebrew course',
      'עולה חדש|ole khadash|new immigrant (male)',
      'משרד הפנים|misrad hapnim|Interior Ministry',
      'אשרה|ashra|visa',
      'ארנונה|arnona|municipal property tax',
      'חוזה שכירות|khoze skhirut|rental contract',
      'ביטוח לאומי|bituakh le’umi|National Insurance',
      'אפשר לקבוע תור?|efshar likbo’a tor?|Can I book an appointment?',
      'מה צריך להביא?|ma tsarikh lehavi?|What do I need to bring?',
      'התעודה עדיין לא הגיעה.|hate’uda adayin lo higi’a.|The document hasn’t arrived yet.'
    ] },
    { id: 'cu1', goal: 'culture', level: 2, kind: 'words', emoji: '🎬', title: 'Films & music', blurb: 'Talk about what you watch and listen to', raw: [
      'סֶרֶט|seret|film',
      'שִׁיר|shir|song',
      'זַמָּר|zamar|singer (male)',
      'קוֹלְנוֹעַ|kolno’a|cinema',
      'תֵּיאַטְרוֹן|te’atron|theatre',
      'סִדְרָה|sidra|TV series',
      'כְּתוּבִיּוֹת|ktuviyot|subtitles',
      'אֲנִי אוֹהֵב לִרְאוֹת סְרָטִים.|ani ohev lir’ot sratim.|I love watching films. (a man speaking)',
      'הוֹפָעָה|hofa’a|concert; performance',
      'מָה כְּדַאי לִרְאוֹת?|ma kedai lir’ot?|What’s worth watching?'
    ] },
    { id: 'cu2', goal: 'culture', level: 3, kind: 'words', emoji: '🇮🇱', title: 'Inside Israeli culture', blurb: 'Food, attitude and the things everyone mentions', raw: [
      'צבא|tsava|army|Most Israelis serve; it shapes talk about school, work and friends.',
      'קיבוץ|kibuts|kibbutz',
      'שוק|shuk|market',
      'חומוס|khumus|hummus',
      'סלט ישראלי|salat yisre’eli|Israeli salad',
      'דוגרי|dugri|straight talk|Borrowed from Arabic: saying exactly what you think.',
      'חוצפה|khutspa|chutzpah; audacity',
      'יהיה בסדר.|yihye beseder.|It’ll be OK.|Something close to a national motto.',
      'לא נורא.|lo nora.|No big deal.',
      'תרבות|tarbut|culture'
    ] }
  ];

  /* What the learner wants to achieve. Shapes the path (which units come first, which are optional, which extra
   * units appear) and the exercise mix:  listen = more listening · read = more reading practice · write = more typing & building. */
  const GOALS = [
    { id: 'travel', emoji: '✈️', title: 'Travel in Israel', blurb: 'Get around, order food, handle problems', mix: 'listen',
      core: ['a3', 'a5', 'b1', 'b4', 'c2', 'c5'],
      optional: ['c1', 'd1', 'd2', 'd3', 'e2', 'e3', 'f2', 'f3'] },
    { id: 'work', emoji: '💼', title: 'Work & career', blurb: 'Meetings, emails, interviews, office Hebrew', mix: 'write',
      core: ['b1', 'c1', 'c4', 'c5', 'd2', 'd3', 'e2'],
      optional: ['b3', 'c6', 'd4', 'f2'] },
    { id: 'family', emoji: '👨‍👩‍👧', title: 'Family & friends', blurb: 'Talk with relatives and people you love', mix: 'listen',
      core: ['a2', 'a3', 'a4', 'c3', 'c5', 'd4'],
      optional: ['c1', 'd1', 'd3', 'e2', 'f3'] },
    { id: 'faith', emoji: '🕎', title: 'Prayer, Bible & texts', blurb: 'Read Hebrew sources and understand how words are built', mix: 'read',
      core: ['d4', 'f2', 'e1'],
      optional: ['b1', 'c2', 'c4', 'd1', 'd3', 'e2'] },
    { id: 'move', emoji: '🏡', title: 'Live in Israel', blurb: 'Everyday life, paperwork and ulpan', mix: 'write',
      core: ['b1', 'b4', 'c1', 'd1', 'e2'],
      optional: ['c6', 'f2', 'f3'] },
    { id: 'culture', emoji: '🎬', title: 'Films, music & news', blurb: 'Understand media and Israeli culture', mix: 'read',
      core: ['c3', 'c4', 'c6', 'd1', 'd4', 'f1'],
      optional: ['c1', 'd3', 'e2'] },
    { id: 'general', emoji: '🌱', title: 'Just curious', blurb: 'The full course, in order', mix: 'balanced', core: [], optional: [] }
  ];

  /* Time per day. `length` sets how long each lesson is; `goalXp` is the daily target that keeps a streak. */
  const PACES = [
    { id: 'p5',  minutes: 5,  length: 'quick',    goalXp: 10, name: 'Quick' },
    { id: 'p10', minutes: 10, length: 'standard', goalXp: 20, name: 'Steady' },
    { id: 'p20', minutes: 20, length: 'deep',     goalXp: 30, name: 'Focused' },
    { id: 'p30', minutes: 30, length: 'deep',     goalXp: 45, name: 'Intensive' }
  ];

  const api = { LEVELS, UNITS, GOALS, PACES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.HEB_DATA = api;
})(typeof self !== 'undefined' ? self : this);
