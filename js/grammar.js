/* ==========================================================================
   Germanly — Phase 3: Production-Level Spatial Grammar Lab (Zero Deps)
   Covers:
   1. Spatial Prepositions (Wechselpräpositionen: auf, unter, neben, an, in, über, vor)
      + Position Verbs (steht, liegt, hängt, sitzt) + Dativ/Akkusativ Case Shifts
   2. Conversational Adjectives & Adverbs (natural everyday spoken German,
      semantically matched to each object — zero robotic repetition!)
   3. Interactive Fill-in-the-Blank Grammar Drill with live room spotlight
   ========================================================================== */
(function () {
  // Hand-crafted conversational Adjective + Adverb cards for flagship rooms
  const CUSTOM_ADJ_ADV = {
    'der-01': [
      {
        nounId: 'der-01-koenig', article: 'der', phrase: 'der entspannte König',
        adj: 'entspannt', opp: 'gestresst', enPair: 'relaxed ↔ stressed', urPair: 'pur-sukoon ↔ pareshan',
        adv: 'eigentlich', advEn: 'actually', advUr: 'asal mein',
        de: 'Eigentlich wirkt der entspannte König heute sehr freundlich.',
        en: 'Actually, the relaxed king seems very friendly today.',
        ur: 'Asal mein pur-sukoon Badshah aaj bohat dostana lag raha hai.',
      },
      {
        nounId: 'der-01-kaffee', article: 'der', phrase: 'der heiße Kaffee',
        adj: 'heiß', opp: 'kalt', enPair: 'hot ↔ cold', urPair: 'garam ↔ thanda',
        adv: 'wirklich', advEn: 'really', advUr: 'waqai',
        de: 'Der heiße Kaffee schmeckt morgens wirklich fantastisch!',
        en: 'The hot coffee tastes really fantastic in the morning!',
        ur: 'Garam coffee subah waqai lajawab lagti hai!',
      },
      {
        nounId: 'der-01-spiegel', article: 'der', phrase: 'der große Spiegel',
        adj: 'groß', opp: 'klein', enPair: 'big ↔ small', urPair: 'bara ↔ chota',
        adv: 'irgendwie', advEn: 'somehow', advUr: 'kisi tarah',
        de: 'Der große Spiegel macht das Zimmer irgendwie viel heller.',
        en: 'The big mirror somehow makes the room much brighter.',
        ur: 'Bara aaina kamre ko kisi tarah bohat roshan bana deta hai.',
      },
      {
        nounId: 'der-01-regenschirm', article: 'der', phrase: 'der praktische Regenschirm',
        adj: 'praktisch', opp: 'unpraktisch', enPair: 'practical ↔ impractical', urPair: 'kaam ka ↔ bekar',
        adv: 'leider', advEn: 'unfortunately', advUr: 'afsos',
        de: 'Leider vergesse ich den praktischen Regenschirm fast immer.',
        en: 'Unfortunately, I almost always forget the practical umbrella.',
        ur: 'Afsos, main kaam ki chhatri taqreeban hamesha bhool jata hoon.',
      },
      {
        nounId: 'der-01-stuhl', article: 'der', phrase: 'der bequeme Stuhl',
        adj: 'bequem', opp: 'unbequem', enPair: 'comfortable ↔ uncomfortable', urPair: 'aaramdeh ↔ be-aaram',
        adv: 'übrigens', advEn: 'by the way', advUr: 'waise',
        de: 'Übrigens ist der bequeme Stuhl mein absoluter Lieblingsplatz.',
        en: 'By the way, the comfortable chair is my absolute favorite spot.',
        ur: 'Waise, yeh aaramdeh kursi meri sabse pasandeeda jagah hai.',
      },
      {
        nounId: 'der-01-laptop', article: 'der', phrase: 'der schnelle Laptop',
        adj: 'schnell', opp: 'langsam', enPair: 'fast ↔ slow', urPair: 'tez ↔ aahista',
        adv: 'normalerweise', advEn: 'normally', advUr: 'aam taur par',
        de: 'Normalerweise läuft der schnelle Laptop den ganzen Tag ohne Probleme.',
        en: 'Normally, the fast laptop runs all day without any issues.',
        ur: 'Aam taur par tez laptop poora din bina masle ke chalta hai.',
      },
      {
        nounId: 'der-01-hund', article: 'der', phrase: 'der treue Hund',
        adj: 'treu', opp: 'scheu', enPair: 'loyal ↔ shy', urPair: 'wafadar ↔ sharmeela',
        adv: 'manchmal', advEn: 'sometimes', advUr: 'kabhi kabhi',
        de: 'Manchmal schläft der treue Hund ziemlich tief auf dem Teppich.',
        en: 'Sometimes the loyal dog sleeps quite deeply on the rug.',
        ur: 'Kabhi kabhi wafadar kutta qaleen par kaafi gehri neend sota hai.',
      },
      {
        nounId: 'der-01-apfel', article: 'der', phrase: 'der frische Apfel',
        adj: 'frisch', opp: 'alt', enPair: 'fresh ↔ stale', urPair: 'taaza ↔ baasi',
        adv: 'besonders', advEn: 'especially', advUr: 'khaas taur par',
        de: 'Der frische Apfel ist heute besonders süß und knackig.',
        en: 'The fresh apple is especially sweet and crunchy today.',
        ur: 'Taaza seb aaj khaas taur par meetha aur karara hai.',
      },
    ],
    'die-01': [
      {
        nounId: 'die-01-koenigin', article: 'die', phrase: 'die freundliche Königin',
        adj: 'freundlich', opp: 'unfreundlich', enPair: 'friendly ↔ unfriendly', urPair: 'dostana ↔ bad-akhlaq',
        adv: 'immer', advEn: 'always', advUr: 'hamesha',
        de: 'Die freundliche Königin begrüßt ihre Gäste immer mit einem Lächeln.',
        en: 'The friendly queen always greets her guests with a smile.',
        ur: 'Dostana Malika apne mehmano ko hamesha muskurahat se milti hain.',
      },
      {
        nounId: 'die-01-lampe', article: 'die', phrase: 'die gemütliche Lampe',
        adj: 'gemütlich', opp: 'kalt', enPair: 'cozy ↔ harsh', urPair: 'pur-sukoon ↔ sakht',
        adv: 'abends', advEn: 'in the evening', advUr: 'shaam ko',
        de: 'Abends macht die gemütliche Lampe das Café wirklich einladend.',
        en: 'In the evening, the cozy lamp makes the café really inviting.',
        ur: 'Shaam ko pur-sukoon lamp café ko waqai dilkash bana deta hai.',
      },
      {
        nounId: 'die-01-tasche', article: 'die', phrase: 'die leichte Tasche',
        adj: 'leicht', opp: 'schwer', enPair: 'light ↔ heavy', urPair: 'halka ↔ bhaari',
        adv: 'eigentlich', advEn: 'actually', advUr: 'asal mein',
        de: 'Eigentlich nehme ich die leichte Tasche fast überallhin mit.',
        en: 'Actually, I take the light handbag almost everywhere with me.',
        ur: 'Asal mein main halka handbag taqreeban har jagah saath le jati hoon.',
      },
      {
        nounId: 'die-01-katze', article: 'die', phrase: 'die ruhige Katze',
        adj: 'ruhig', opp: 'laut', enPair: 'calm ↔ loud', urPair: 'khaamosh ↔ shor wali',
        adv: 'meistens', advEn: 'mostly', advUr: 'zyada tar',
        de: 'Meistens liegt die ruhige Katze einfach entspannt in der Sonne.',
        en: 'Mostly, the calm cat just lies relaxed in the sunshine.',
        ur: 'Zyada tar khaamosh billi bas dhoop mein aaram se leti rehti hai.',
      },
      {
        nounId: 'die-01-uhr', article: 'die', phrase: 'die genaue Uhr',
        adj: 'genau', opp: 'ungenau', enPair: 'accurate ↔ inaccurate', urPair: 'durust ↔ ghalat',
        adv: 'zum Glück', advEn: 'luckily', advUr: 'khush-qismati se',
        de: 'Zum Glück geht die genaue Uhr an der Wand niemals nach.',
        en: 'Luckily, the accurate clock on the wall never runs slow.',
        ur: 'Khush-qismati se deewar par lagi durust ghari kabhi peeche nahi rehti.',
      },
      {
        nounId: 'die-01-blume', article: 'die', phrase: 'die frische Blume',
        adj: 'frisch', opp: 'welk', enPair: 'fresh ↔ wilted', urPair: 'taaza ↔ murjhaya',
        adv: 'besonders', advEn: 'especially', advUr: 'khaas taur par',
        de: 'Die frische Blume duftet heute besonders angenehm am Fenster.',
        en: 'The fresh flower smells especially pleasant by the window today.',
        ur: 'Taaza phool aaj khirki ke paas khaas taur par khushgawar mehak raha hai.',
      },
    ],
    'das-01': [
      {
        nounId: 'das-01-kind', article: 'das', phrase: 'das neugierige Kind',
        adj: 'neugierig', opp: 'gelangweilt', enPair: 'curious ↔ bored', urPair: 'mutajassis ↔ bore',
        adv: 'ständig', advEn: 'constantly', advUr: 'musalsal',
        de: 'Das neugierige Kind stellt ständig spannende Fragen über alles.',
        en: 'The curious child constantly asks exciting questions about everything.',
        ur: 'Mutajassis bacha musalsal har cheez ke baare mein dilchasp sawaal poochta hai.',
      },
      {
        nounId: 'das-01-brot', article: 'das', phrase: 'das frische Brot',
        adj: 'frisch', opp: 'trocken', enPair: 'fresh ↔ dry', urPair: 'taaza ↔ sookha',
        adv: 'wirklich', advEn: 'really', advUr: 'waqai',
        de: 'Das frische Brot vom Bäcker riecht wirklich unglaublich gut.',
        en: 'The fresh bread from the bakery smells really unbelievably good.',
        ur: 'Bakery ki taaza roti ki khushboo waqai be-hadd umda hai.',
      },
      {
        nounId: 'das-01-kissen', article: 'das', phrase: 'das weiche Kissen',
        adj: 'weich', opp: 'hart', enPair: 'soft ↔ hard', urPair: 'naram ↔ sakht',
        adv: 'total', advEn: 'totally', advUr: 'bilkul',
        de: 'Das weiche Kissen ist abends nach der Arbeit total bequem.',
        en: 'The soft pillow is totally comfortable in the evening after work.',
        ur: 'Naram takiya kaam ke baad shaam ko bilkul aaramdeh lagta hai.',
      },
      {
        nounId: 'das-01-fahrrad', article: 'das', phrase: 'das schnelle Fahrrad',
        adj: 'schnell', opp: 'langsam', enPair: 'fast ↔ slow', urPair: 'tez ↔ aahista',
        adv: 'normalerweise', advEn: 'normally', advUr: 'aam taur par',
        de: 'Normalerweise fahre ich mit dem schnellen Fahrrad direkt zur Arbeit.',
        en: 'Normally, I ride the fast bicycle straight to work.',
        ur: 'Aam taur par main tez cycle par seedha kaam par jata hoon.',
      },
      {
        nounId: 'das-01-bild', article: 'das', phrase: 'das bunte Bild',
        adj: 'bunt', opp: 'farblos', enPair: 'colorful ↔ colorless', urPair: 'rangeen ↔ berang',
        adv: 'übrigens', advEn: 'by the way', advUr: 'waise',
        de: 'Übrigens hat ein Freund das bunte Bild selbst gemalt.',
        en: 'By the way, a friend painted the colorful picture himself.',
        ur: 'Waise, yeh rangeen tasveer ek dost ne khud banayi hai.',
      },
      {
        nounId: 'das-01-fenster', article: 'das', phrase: 'das offene Fenster',
        adj: 'offen', opp: 'geschlossen', enPair: 'open ↔ closed', urPair: 'khula ↔ band',
        adv: 'morgens', advEn: 'in the morning', advUr: 'subah',
        de: 'Morgens lässt das offene Fenster endlich frische Luft herein.',
        en: 'In the morning, the open window finally lets fresh air in.',
        ur: 'Subah khuli khirki aakhir-kaar taaza hawa andar aane deti hai.',
      },
    ],
  };

  // Semantic Adjective + Conversational Adverb templates for all 22 rooms
  const SEMANTIC_RULES = [
    {
      match: /coffee|tea|bread|apple|cake|soup|salad|water|juice|milk|cheese|egg|fish|meat|fruit|banana|orange|wine|beer|butter|sugar|salt|pizza|pasta|honey|chocolate|kaffee|tee|brot|apfel|kuchen|suppe|wasser|käse|obst/i,
      adj: 'frisch', opp: 'alt', enPair: 'fresh ↔ stale', urPair: 'taaza ↔ baasi',
      adv: 'wirklich', advEn: 'really', advUr: 'waqai',
      make: (cap, art, w, en, ur) => ({
        de: `${cap} frische ${w} schmeckt heute wirklich lecker!`,
        en: `The fresh ${en} tastes really delicious today!`,
        ur: `Taaza ${ur} aaj waqai mazedaar lag raha hai!`,
      }),
    },
    {
      match: /chair|sofa|couch|bed|pillow|blanket|rug|carpet|armchair|bench|stool|cushion|stuhl|bett|kissen|teppich|sofa|sessel|bank/i,
      adj: 'bequem', opp: 'unbequem', enPair: 'comfortable ↔ uncomfortable', urPair: 'aaramdeh ↔ be-aaram',
      adv: 'besonders', advEn: 'especially', advUr: 'khaas taur par',
      make: (cap, art, w, en, ur) => ({
        de: `${cap} bequeme ${w} ist abends besonders gemütlich.`,
        en: `The comfortable ${en} is especially cozy in the evening.`,
        ur: `Aaramdeh ${ur} shaam ko khaas taur par pur-sukoon lagta hai.`,
      }),
    },
    {
      match: /laptop|phone|computer|tablet|screen|monitor|camera|printer|watch|clock|radio|lamp|light|cable|battery|router|handy|uhr|lampe|bildschirm/i,
      adj: 'modern', opp: 'alt', enPair: 'modern ↔ old', urPair: 'jadeed ↔ purana',
      adv: 'normalerweise', advEn: 'normally', advUr: 'aam taur par',
      make: (cap, art, w, en, ur) => ({
        de: `Normalerweise funktioniert ${art} moderne ${w} total zuverlässig.`,
        en: `Normally, the modern ${en} works totally reliably.`,
        ur: `Aam taur par jadeed ${ur} bilkul bharosemand chalta hai.`,
      }),
    },
    {
      match: /coat|jacket|hat|shoe|boot|scarf|shirt|dress|bag|backpack|umbrella|glasses|ring|belt|glove|mantel|hut|schuh|tasche|brille|schirm/i,
      adj: 'praktisch', opp: 'unpraktisch', enPair: 'practical ↔ impractical', urPair: 'kaam ka ↔ bekar',
      adv: 'eigentlich', advEn: 'actually', advUr: 'asal mein',
      make: (cap, art, w, en, ur) => ({
        de: `Eigentlich benutze ich ${art === 'der' ? 'den praktischen' : `${art} praktische`} ${w} fast jeden Tag.`,
        en: `Actually, I use the practical ${en} almost every day.`,
        ur: `Asal mein main kaam ka ${ur} taqreeban rozana istemaal karta hoon.`,
      }),
    },
    {
      match: /dog|cat|bird|horse|cow|sheep|duck|fox|deer|fish|bear|wolf|rabbit|bee|butterfly|hund|katze|vogel|pferd|tier/i,
      adj: 'ruhig', opp: 'laut', enPair: 'calm ↔ loud', urPair: 'khaamosh ↔ shor wala',
      adv: 'manchmal', advEn: 'sometimes', advUr: 'kabhi kabhi',
      make: (cap, art, w, en, ur) => ({
        de: `Manchmal ist ${art} ruhige ${w} plötzlich sehr neugierig.`,
        en: `Sometimes the calm ${en} is suddenly very curious.`,
        ur: `Kabhi kabhi khaamosh ${ur} achanak bohat mutajassis ho jata hai.`,
      }),
    },
    {
      match: /king|queen|man|woman|child|doctor|teacher|chef|friend|guest|student|driver|pilot|baker|könig|königin|kind|mann|frau|arzt/i,
      adj: 'freundlich', opp: 'streng', enPair: 'friendly ↔ strict', urPair: 'dostana ↔ sakht',
      adv: 'immer', advEn: 'always', advUr: 'hamesha',
      make: (cap, art, w, en, ur) => ({
        de: `${cap} freundliche ${w} hat immer gute Laune.`,
        en: `The friendly ${en} is always in a good mood.`,
        ur: `Dostana ${ur} ka mood hamesha acha rehta hai.`,
      }),
    },
    {
      match: /tree|flower|plant|forest|lake|river|mountain|sun|cloud|sky|moon|star|garden|park|sea|beach|baum|blume|wald|see|berg|sonne/i,
      adj: 'schön', opp: 'grau', enPair: 'beautiful ↔ gray', urPair: 'khoobsurat ↔ pheeka',
      adv: 'heute', advEn: 'today', advUr: 'aaj',
      make: (cap, art, w, en, ur) => ({
        de: `${cap} schöne ${w} sieht heute wirklich beeindruckend aus.`,
        en: `The beautiful ${en} looks really impressive today.`,
        ur: `Khoobsurat ${ur} aaj waqai shandaar lag raha hai.`,
      }),
    },
    {
      match: /car|bike|bicycle|bus|train|ship|boat|plane|truck|bridge|street|road|auto|fahrrad|zug|schiff|straße/i,
      adj: 'schnell', opp: 'langsam', enPair: 'fast ↔ slow', urPair: 'tez ↔ aahista',
      adv: 'meistens', advEn: 'mostly', advUr: 'zyada tar',
      make: (cap, art, w, en, ur) => ({
        de: `Meistens ist ${art} schnelle ${w} pünktlich da.`,
        en: `Mostly, the fast ${en} arrives right on time.`,
        ur: `Zyada tar tez ${ur} bilkul waqt par pohanch jata hai.`,
      }),
    },
  ];

  const GENERAL_CONV_FALLBACKS = [
    {
      adj: 'neu', opp: 'alt', enPair: 'new ↔ old', urPair: 'naya ↔ purana',
      adv: 'übrigens', advEn: 'by the way', advUr: 'waise',
      make: (cap, art, w, en, ur) => ({
        de: `Übrigens gefällt mir ${art} neue ${w} richtig gut.`,
        en: `By the way, I really like the new ${en}.`,
        ur: `Waise, mujhe naya ${ur} bohat pasand aaya hai.`,
      }),
    },
    {
      adj: 'sauber', opp: 'schmutzig', enPair: 'clean ↔ dirty', urPair: 'saaf ↔ ganda',
      adv: 'natürlich', advEn: 'of course', advUr: 'beshak',
      make: (cap, art, w, en, ur) => ({
        de: `Natürlich halten wir ${art === 'der' ? 'den sauberen' : `${art} saubere`} ${w} immer ordentlich.`,
        en: `Of course, we always keep the clean ${en} tidy.`,
        ur: `Beshak, hum saaf ${ur} ko hamesha tarteeb se rakhte hain.`,
      }),
    },
    {
      adj: 'nützlich', opp: 'unnötig', enPair: 'useful ↔ unnecessary', urPair: 'mufeed ↔ ghair-zaroori',
      adv: 'ziemlich', advEn: 'quite', advUr: 'kaafi',
      make: (cap, art, w, en, ur) => ({
        de: `${cap} nützliche ${w} ist im Alltag ziemlich wichtig.`,
        en: `The useful ${en} is quite important in daily life.`,
        ur: `Mufeed ${ur} rozmarra zindagi mein kaafi zaroori hai.`,
      }),
    },
    {
      adj: 'schön', opp: 'hässlich', enPair: 'lovely ↔ ugly', urPair: 'khoobsurat ↔ badsoorat',
      adv: 'eigentlich', advEn: 'actually', advUr: 'asal mein',
      make: (cap, art, w, en, ur) => ({
        de: `Eigentlich passt ${art} schöne ${w} perfekt in diesen Raum.`,
        en: `Actually, the lovely ${en} fits perfectly in this room.`,
        ur: `Asal mein khoobsurat ${ur} is kamre mein bilkul perfect lagta hai.`,
      }),
    },
    {
      adj: 'wichtig', opp: 'unwichtig', enPair: 'important ↔ unimportant', urPair: 'aham ↔ ghair-aham',
      adv: 'leider', advEn: 'unfortunately', advUr: 'afsos',
      make: (cap, art, w, en, ur) => ({
        de: `Leider finde ich ${art === 'der' ? 'den wichtigen' : `${art} wichtige`} ${w} manchmal nicht sofort.`,
        en: `Unfortunately, sometimes I don't find the important ${en} right away.`,
        ur: `Afsos, kabhi kabhi mujhe aham ${ur} foran nahi milta.`,
      }),
    },
  ];

  // Rich hand-crafted spatial grammar entries for flagship rooms
  const CUSTOM_SPATIAL = {
    'der-01': [
      {
        prep: 'auf', verb: 'sitzt', caseName: 'Dativ (Wo?)', shift: 'der Stuhl → dem Stuhl',
        de: 'Der König sitzt auf dem Stuhl.', en: 'The king sits on the chair.', ur: 'Badshah kursi par baitha hai.',
        nounId: 'der-01-koenig',
      },
      {
        prep: 'an', verb: 'hängt', caseName: 'Dativ (Wo?)', shift: 'die Wand → der Wand',
        de: 'Der Spiegel hängt an der Wand.', en: 'The mirror hangs on the wall.', ur: 'Aaina deewar par latka hua hai.',
        nounId: 'der-01-spiegel',
      },
      {
        prep: 'unter', verb: 'liegt', caseName: 'Dativ (Wo?)', shift: 'der Tisch → dem Tisch',
        de: 'Der blaue Teppich liegt unter dem Tisch.', en: 'The blue rug lies under the table.', ur: 'Neela qaleen mez ke neeche bicha hai.',
        nounId: 'der-01-teppich',
      },
      {
        prep: 'auf', verb: 'steht', caseName: 'Dativ (Wo?)', shift: 'der Tisch → dem Tisch',
        de: 'Der heiße Kaffee steht auf dem Tisch.', en: 'The hot coffee stands on the table.', ur: 'Garam coffee mez ke upar rakhi hai.',
        nounId: 'der-01-kaffee',
      },
      {
        prep: 'neben', verb: 'liegt', caseName: 'Dativ (Wo?)', shift: 'der Hund → dem Hund',
        de: 'Der Ball liegt direkt neben dem Hund.', en: 'The ball lies right next to the dog.', ur: 'Ball kutte ke bilkul barabar para hai.',
        nounId: 'der-01-ball',
      },
      {
        prep: 'vor', verb: 'sitzt', caseName: 'Dativ (Wo?)', shift: 'der Baum → dem Baum',
        de: 'Der blaue Vogel sitzt vor dem Baum auf dem Balkon.', en: 'The blue bird sits in front of the tree on the balcony.', ur: 'Neela parinda balcony par darakht ke saamne baitha hai.',
        nounId: 'der-01-vogel',
      },
    ],
    'die-01': [
      {
        prep: 'über', verb: 'hängt', caseName: 'Dativ (Wo?)', shift: 'der Tisch → dem Tisch',
        de: 'Die warme Lampe hängt über dem Tisch.', en: 'The warm lamp hangs above the table.', ur: 'Garam lamp mez ke upar latka hua hai.',
        nounId: 'die-01-lampe',
      },
      {
        prep: 'an', verb: 'hängt', caseName: 'Dativ (Wo?)', shift: 'die Wand → der Wand',
        de: 'Die goldene Uhr hängt an der Wand.', en: 'The golden clock hangs on the wall.', ur: 'Sunehri ghari deewar par latki hui hai.',
        nounId: 'die-01-uhr',
      },
      {
        prep: 'neben', verb: 'steht', caseName: 'Dativ (Wo?)', shift: 'der Stuhl → dem Stuhl',
        de: 'Die rosa Tasche steht neben dem Stuhl.', en: 'The rose handbag stands next to the chair.', ur: 'Gulaabi handbag kursi ke barabar para hai.',
        nounId: 'die-01-tasche',
      },
      {
        prep: 'in', verb: 'liegen', caseName: 'Dativ (Wo?)', shift: 'die Schüssel → der Schüssel',
        de: 'Die Banane und die Orange liegen in der Schüssel.', en: 'The banana and orange lie in the bowl.', ur: 'Kela aur maalta pyale ke andar pare hain.',
        nounId: 'die-01-schuessel',
      },
      {
        prep: 'auf', verb: 'schläft', caseName: 'Dativ (Wo?)', shift: 'die Bank → der Bank',
        de: 'Die Katze schläft ruhig auf der Bank.', en: 'The cat sleeps calmly on the bench.', ur: 'Billi bench par sukoon se so rahi hai.',
        nounId: 'die-01-katze',
      },
      {
        prep: 'hinter', verb: 'scheint', caseName: 'Dativ (Wo?)', shift: 'die Wolke → der Wolke',
        de: 'Die Sonne scheint hell hinter der Wolke.', en: 'The sun shines brightly behind the cloud.', ur: 'Sooraj baadal ke peeche chamak raha hai.',
        nounId: 'die-01-sonne',
      },
    ],
    'das-01': [
      {
        prep: 'über', verb: 'hängt', caseName: 'Dativ (Wo?)', shift: 'das Bett → dem Bett',
        de: 'Das schöne Bild hängt über dem Bett.', en: 'The lovely painting hangs above the bed.', ur: 'Khoobsurat tasveer bistar ke upar latki hai.',
        nounId: 'das-01-bild',
      },
      {
        prep: 'auf', verb: 'liegt', caseName: 'Dativ (Wo?)', shift: 'das Bett → dem Bett',
        de: 'Das weiße Kissen liegt auf dem Bett.', en: 'The white pillow lies on the bed.', ur: 'Safed takiya bistar ke upar para hai.',
        nounId: 'das-01-kissen',
      },
      {
        prep: 'auf', verb: 'liegt', caseName: 'Dativ (Wo?)', shift: 'das Brett → dem Brett',
        de: 'Das frische Brot liegt auf dem Brett neben dem Messer.', en: 'The fresh bread lies on the board next to the knife.', ur: 'Taaza roti takhte par chhuri ke barabar pari hai.',
        nounId: 'das-01-brot',
      },
      {
        prep: 'am', verb: 'steht', caseName: 'Dativ (Wo?)', shift: 'das Fenster → dem Fenster',
        de: 'Das grüne Fahrrad steht am großen Fenster.', en: 'The green bicycle stands by the big window.', ur: 'Sabz cycle bari khirki ke paas khari hai.',
        nounId: 'das-01-fahrrad',
      },
      {
        prep: 'neben', verb: 'steht', caseName: 'Dativ (Wo?)', shift: 'das Geschenk → dem Geschenk',
        de: 'Das kleine Auto steht neben dem Geschenk.', en: 'The little car stands next to the gift.', ur: 'Choti gaari tohfe ke barabar khari hai.',
        nounId: 'das-01-auto',
      },
      {
        prep: 'in', verb: 'sitzt', caseName: 'Dativ (Wo?)', shift: 'das Zimmer → dem Zimmer',
        de: 'Das Kind sitzt ruhig in dem hellen Zimmer.', en: 'The child sits quietly in the bright room.', ur: 'Bacha roshan kamre ke andar sukoon se baitha hai.',
        nounId: 'das-01-kind',
      },
    ],
  };

  function getDativeArticle(g) {
    return g === 'die' ? 'der' : 'dem';
  }

  function getSpatialItems(room) {
    if (CUSTOM_SPATIAL[room.id]) return CUSTOM_SPATIAL[room.id];

    const nouns = room.nouns;
    const templates = [
      { prep: 'in', verb: 'steht', loc: 'im Raum', shift: 'der Raum → dem Raum', enP: 'stands in the room', urP: 'kamre mein khara hai' },
      { prep: 'neben', verb: 'liegt', loc: null, enP: 'lies next to', urP: 'ke barabar para hai' },
      { prep: 'vor', verb: 'steht', loc: null, enP: 'stands in front of', urP: 'ke saamne hai' },
      { prep: 'auf', verb: 'liegt', loc: 'auf dem Platz', shift: 'der Platz → dem Platz', enP: 'lies on the spot', urP: 'jagah par para hai' },
      { prep: 'an', verb: 'hängt', loc: 'an der Wand', shift: 'die Wand → der Wand', enP: 'is placed by the wall', urP: 'deewar ke paas hai' },
      { prep: 'unter', verb: 'liegt', loc: 'unter dem Licht', shift: 'das Licht → dem Licht', enP: 'rests under the light', urP: 'roshni ke neeche hai' },
    ];

    return nouns.slice(0, 6).map((n, i) => {
      const t = templates[i % templates.length];
      const cap = n.article[0].toUpperCase() + n.article.slice(1);
      const partner = nouns[(i + 1) % nouns.length];
      if (!t.loc && partner) {
        const dat = getDativeArticle(partner.article);
        return {
          prep: t.prep,
          verb: t.verb,
          caseName: 'Dativ (Wo?)',
          shift: `${partner.article} ${partner.word} → ${dat} ${partner.word}`,
          de: `${cap} ${n.word} ${t.verb} ${t.prep} ${dat} ${partner.word}.`,
          en: `The ${n.english.toLowerCase()} ${t.enP} the ${partner.english.toLowerCase()}.`,
          ur: `${n.urdu}, ${partner.urdu} ${t.urP}.`,
          nounId: n.id,
        };
      }
      return {
        prep: t.prep,
        verb: t.verb,
        caseName: 'Dativ (Wo?)',
        shift: t.shift,
        de: `${cap} ${n.word} ${t.verb} ${t.loc}.`,
        en: `The ${n.english.toLowerCase()} ${t.enP}.`,
        ur: `${n.urdu} ${t.urP}.`,
        nounId: n.id,
      };
    });
  }

  function getAdjectiveItems(room) {
    if (CUSTOM_ADJ_ADV[room.id]) return CUSTOM_ADJ_ADV[room.id];

    return room.nouns.slice(0, 8).map((n, i) => {
      const cap = n.article[0].toUpperCase() + n.article.slice(1);
      const key = `${n.english} ${n.word}`;
      const matched = SEMANTIC_RULES.find((r) => r.match.test(key));
      const tpl = matched || GENERAL_CONV_FALLBACKS[i % GENERAL_CONV_FALLBACKS.length];
      const built = tpl.make(cap, n.article, n.word, n.english.toLowerCase(), n.urdu);
      return {
        nounId: n.id,
        article: n.article,
        phrase: `${n.article} ${tpl.adj}e ${n.word}`,
        adj: tpl.adj,
        opp: tpl.opp,
        enPair: tpl.enPair,
        urPair: tpl.urPair,
        adv: tpl.adv,
        advEn: tpl.advEn,
        advUr: tpl.advUr,
        de: built.de,
        en: built.en,
        ur: built.ur,
      };
    });
  }

  function highlightAdjAdv(sentenceDe, adj, adv) {
    let out = sentenceDe;
    if (adv) {
      const advEsc = adv.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      out = out.replace(new RegExp(`\\b(${advEsc})\\b`, 'gi'), '<span class="g-hl-adv">$1</span>');
    }
    if (adj) {
      const adjEsc = adj.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      out = out.replace(new RegExp(`\\b(${adjEsc}[a-zäöüß]*)\\b`, 'gi'), '<span class="g-hl-adj">$1</span>');
    }
    return out;
  }

  function buildGrammarDrills(room) {
    const spatial = getSpatialItems(room);
    const drills = [];

    // 1. Preposition + Dativ Case Shift Drills
    spatial.forEach((item) => {
      const [before, after] = item.shift.split(' → ');
      if (!before || !after) return;
      const correctArt = after.split(' ')[0];
      const targetNoun = after.split(' ').slice(1).join(' ');
      const masked = item.de.replace(`${item.prep} ${after}`, `${item.prep} ___ ${targetNoun}`);
      if (masked === item.de) return;

      const options = [...new Set([correctArt, 'der', 'die', 'das', 'den', 'dem'])].slice(0, 4);
      if (!options.includes(correctArt)) options[0] = correctArt;
      options.sort(() => Math.random() - 0.5);

      drills.push({
        type: 'Dativ Case Shift',
        nounId: item.nounId,
        prompt: masked,
        en: item.en,
        ur: item.ur,
        answer: correctArt,
        options,
        fullDe: item.de,
        rule: `Wo? (Static location after "${item.prep}") takes Dativ: ${item.shift}.`,
      });
    });

    // 2. Position Verb Drill (steht / liegt / hängt / sitzt)
    spatial.slice(0, 3).forEach((item) => {
      if (!['steht', 'liegt', 'hängt', 'sitzt'].includes(item.verb)) return;
      const masked = item.de.replace(` ${item.verb} `, ' ___ ');
      if (masked === item.de) return;
      const options = ['steht', 'liegt', 'hängt', 'sitzt'].sort(() => Math.random() - 0.5);
      drills.push({
        type: 'Position Verb',
        nounId: item.nounId,
        prompt: masked,
        en: item.en,
        ur: item.ur,
        answer: item.verb,
        options,
        fullDe: item.de,
        rule: `Use "${item.verb}" here: steht (upright), liegt (flat), hängt (hanging), sitzt (seated).`,
      });
    });

    // 3. Conversational Adverb Drill!
    const adjSample = getAdjectiveItems(room).slice(0, 2);
    adjSample.forEach((a) => {
      if (!a.adv) return;
      const advEsc = a.adv.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const masked = a.de.replace(new RegExp(`\\b${advEsc}\\b`, 'i'), '___');
      if (masked === a.de) return;
      const pool = ['eigentlich', 'wirklich', 'leider', 'normalerweise', 'manchmal', 'besonders', 'übrigens', 'meistens'];
      const distractors = pool.filter((x) => x.toLowerCase() !== a.adv.toLowerCase()).slice(0, 3);
      const options = [a.adv, ...distractors].sort(() => Math.random() - 0.5);

      drills.push({
        type: 'Conversational Adverb',
        nounId: a.nounId,
        prompt: masked,
        en: a.en,
        ur: a.ur,
        answer: a.adv,
        options,
        fullDe: a.de,
        rule: `"${a.adv}" means "${a.advEn}" (${a.advUr}) — a high-frequency German conversational word!`,
      });
    });

    return drills;
  }

  window.GermanlyGrammar = {
    getSpatialItems,
    getAdjectiveItems,
    highlightAdjAdv,
    buildGrammarDrills,
  };
})();
