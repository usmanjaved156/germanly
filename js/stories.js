/* ==========================================================================
   Germanly — Phase 2: Interactive Story Mode (Zero Dependencies)
   - Engaging German mini-stories for every room (all 22 rooms!)
   - Click ANY word -> instant English + Roman Urdu + audio + Spotlight jump
   - Click/highlight ANY sentence -> full English + Roman Urdu translation +
     Listen + compact inline temporary Record/Play
   - Full Story Read-Aloud with live sentence-by-sentence highlight
   ========================================================================== */
(function () {
  // Core A1/A2 word-level mini-dictionary for non-noun story words (verbs, prepositions, adjectives)
  const COMMON_DICT = {
    der: ['the (masculine)', 'yeh / woh (der)'],
    die: ['the (feminine / plural)', 'yeh / woh (die)'],
    das: ['the (neuter)', 'yeh / woh (das)'],
    den: ['the (masc. accusative)', 'ko (der)'],
    dem: ['the (dative)', 'mein / par (dative)'],
    ein: ['a / an', 'ek'],
    eine: ['a / an (fem.)', 'ek'],
    einen: ['a / an (masc. acc.)', 'ek'],
    einem: ['a / an (dative)', 'ek'],
    einer: ['a / an (fem. dative)', 'ek'],
    im: ['in the', 'ke andar / mein'],
    am: ['at the / on the', 'par / ke paas'],
    auf: ['on / onto', 'ke upar'],
    neben: ['next to / beside', 'ke barabar'],
    unter: ['under', 'ke neeche'],
    über: ['above / over', 'ke upar'],
    vor: ['in front of', 'ke saamne'],
    hinter: ['behind', 'ke peeche'],
    in: ['in / inside', 'mein'],
    an: ['at / on (vertical)', 'par'],
    mit: ['with', 'ke sath'],
    für: ['for', 'ke liye'],
    von: ['from / of', 'se / ka'],
    und: ['and', 'aur'],
    aber: ['but', 'lekin'],
    oder: ['or', 'ya'],
    auch: ['also / too', 'bhi'],
    hier: ['here', 'yahan'],
    dort: ['there', 'wahan'],
    heute: ['today', 'aaj'],
    morgens: ['in the morning', 'subah ko'],
    morgen: ['morning / tomorrow', 'subah / kal'],
    abends: ['in the evening', 'shaam ko'],
    jetzt: ['now', 'abhi'],
    immer: ['always', 'hamesha'],
    sehr: ['very', 'bohat'],
    ganz: ['quite / completely', 'bilkul'],
    gerne: ['gladly / like to', 'shauq se'],
    gern: ['gladly / like to', 'shauq se'],
    ist: ['is', 'hai'],
    sind: ['are', 'hain'],
    hat: ['has', 'ke paas hai'],
    haben: ['have', 'rakhna'],
    sitzt: ['sits', 'baitha hai'],
    steht: ['stands', 'khara hai'],
    stehen: ['stand', 'khare hain'],
    liegt: ['lies / is resting', 'para hua hai'],
    liegen: ['lie', 'pare hue hain'],
    hängt: ['hangs', 'latka hua hai'],
    trinkt: ['drinks', 'peeta hai'],
    isst: ['eats', 'khaata hai'],
    liest: ['reads', 'parhta hai'],
    schläft: ['sleeps', 'so raha hai'],
    ruht: ['rests', 'aaram kar raha hai'],
    singt: ['sings', 'gaata hai'],
    scheint: ['shines', 'chamak raha hai'],
    leuchtet: ['glows / shines', 'roshan hai'],
    spielt: ['plays', 'khelta hai'],
    arbeitet: ['works', 'kaam karta hai'],
    lächelt: ['smiles', 'muskurata hai'],
    schaut: ['looks', 'dekhta hai'],
    kommt: ['comes', 'aata hai'],
    geht: ['goes', 'jaata hai'],
    fährt: ['drives / rides', 'chalta hai'],
    fliegt: ['flies', 'urta hai'],
    schwimmt: ['swims', 'tairta hai'],
    duftet: ['smells wonderful', 'khushboo aati hai'],
    riecht: ['smells', 'khushboo aati hai'],
    schmeckt: ['tastes', 'zaiqedar hai'],
    genießt: ['enjoys', 'lutf uthata hai'],
    wartet: ['waits', 'intezaar karta hai'],
    entspannt: ['relaxed', 'pursukoon'],
    ruhig: ['calm / quiet', 'khaamosh / sukoon se'],
    friedlich: ['peacefully', 'sukoon se'],
    freundlich: ['friendly', 'dostana'],
    sonnig: ['sunny', 'dhoop bhara'],
    sonnigen: ['sunny', 'dhoop bhare'],
    warm: ['warm', 'garam'],
    warme: ['warm', 'garam'],
    warmen: ['warm', 'garam'],
    heiß: ['hot', 'garam'],
    heißen: ['hot', 'garam'],
    frisch: ['fresh', 'taaza'],
    frische: ['fresh', 'taaza'],
    frischen: ['fresh', 'taaza'],
    frisches: ['fresh', 'taaza'],
    groß: ['big / large', 'bara'],
    große: ['big / large', 'bari'],
    großen: ['big / large', 'bare'],
    klein: ['small / little', 'chota'],
    kleine: ['small / little', 'choti'],
    kleinen: ['small / little', 'chote'],
    hell: ['bright', 'roshan'],
    helle: ['bright', 'roshan'],
    hellen: ['bright', 'roshan'],
    modern: ['modern', 'jadeed'],
    modernen: ['modern', 'jadeed'],
    schön: ['beautiful', 'khoobsurat'],
    schöne: ['beautiful', 'khoobsurat'],
    gemütlich: ['cozy', 'aaramdeh'],
    blau: ['blue', 'neela'],
    blaue: ['blue', 'neela'],
    blauen: ['blue', 'neele'],
    rot: ['red', 'laal'],
    rote: ['red', 'laal'],
    roten: ['red', 'laal'],
    grün: ['green', 'sabz'],
    grüne: ['green', 'sabz'],
    grünen: ['green', 'sabz'],
    weiß: ['white', 'safed'],
    weiße: ['white', 'safed'],
    weißen: ['white', 'safed'],
    golden: ['golden', 'sunehri'],
    goldene: ['golden', 'sunehri'],
    goldenen: ['golden', 'sunehri'],
    weich: ['soft', 'naram'],
    sauber: ['clean', 'saaf'],
    lecker: ['delicious', 'mazedaar'],
    alles: ['everything', 'sab kuch'],
    jeder: ['every', 'har'],
    seinen: ['his', 'apna'],
    seinem: ['his', 'apne'],
    ihren: ['her', 'apni'],
    ihrem: ['her', 'apne'],
    draußen: ['outside', 'bahar'],
    drinnen: ['inside', 'andar'],
    links: ['on the left', 'baayein taraf'],
    rechts: ['on the right', 'daayein taraf'],
    direkt: ['directly / right', 'bilkul'],
    plötzlich: ['suddenly', 'achanak'],
    später: ['later', 'baad mein'],
  };

  // Bespoke flagship stories for key rooms
  const CUSTOM_STORIES = {
    'der-01': {
      title: 'Ein sonniger Morgen beim König',
      subtitle: 'Follow the King through his sunlit living room & balcony — every blue noun is masculine (der)!',
      sentences: [
        {
          de: 'Heute Morgen sitzt der König ganz entspannt auf dem Stuhl am Tisch.',
          en: 'This morning the king is sitting very relaxed on the chair at the table.',
          ur: 'Aaj subah badshah mez ke paas kursi par bilkul pursukoon baitha hai.',
        },
        {
          de: 'Vor ihm stehen der heiße Kaffee, der rote Apfel und der offene Laptop.',
          en: 'In front of him stand the hot coffee, the red apple, and the open laptop.',
          ur: 'Us ke saamne garam coffee, laal seb, aur khula hua laptop pare hain.',
        },
        {
          de: 'Direkt neben dem Teller liegen der Kugelschreiber, der goldene Schlüssel und der Löffel.',
          en: 'Right next to the plate lie the ballpoint pen, the golden key, and the spoon.',
          ur: 'Plate ke bilkul barabar pen, sunehri chaabi, aur chammach pare hain.',
        },
        {
          de: 'Links an der Wand hängen der Spiegel, der blaue Mantel und der Hut.',
          en: 'On the left wall hang the mirror, the blue coat, and the hat.',
          ur: 'Baayein deewar par aaina, neela coat, aur topi latke hue hain.',
        },
        {
          de: 'Unten auf dem Boden warten der Rucksack, der Regenschirm und der blaue Schuh.',
          en: 'Down on the floor wait the backpack, the umbrella, and the blue shoe.',
          ur: 'Neeche farsh par backpack, chatri, aur neela joota pare hain.',
        },
        {
          de: 'Auf dem Teppich ruht der freundliche Hund neben dem Ball, und draußen auf dem Balkon singt der blaue Vogel vor dem Baum unter dem hellen Himmel.',
          en: 'On the rug rests the friendly dog next to the ball, and outside on the balcony the blue bird sings in front of the tree under the bright sky.',
          ur: 'Qaleen par dostana kutta ball ke paas aaram kar raha hai, aur bahar balcony par neela parinda darakht ke saamne roshan aasmaan ke neeche ga raha hai.',
        },
      ],
    },
    'die-01': {
      title: 'Goldene Stunde im Café der Königin',
      subtitle: 'Step into the warm sunlit café — every rose noun is feminine (die)!',
      sentences: [
        {
          de: 'Die Königin lächelt freundlich im warmen Café unter der hellen Lampe.',
          en: 'The queen smiles warmly in the cozy café under the bright lamp.',
          ur: 'Malika roshan lamp ke neeche garam café mein dostana muskurati hai.',
        },
        {
          de: 'An der Wand links hängt die goldene Uhr, und neben dem Stuhl steht die rosa Tasche.',
          en: 'On the left wall hangs the golden clock, and next to the chair stands the rose handbag.',
          ur: 'Baayein deewar par sunehri ghari latki hai, aur kursi ke paas gulaabi handbag para hai.',
        },
        {
          de: 'Auf dem Tisch warten die Tasse, die Zeitung, die klare Flasche und die rote Blume.',
          en: 'On the table wait the cup, the newspaper, the clear bottle, and the red flower.',
          ur: 'Mez par pyali, akhbaar, saaf botal, aur laal phool rakhe hain.',
        },
        {
          de: 'Die Königin genießt die frische Torte mit der Gabel, während die Kerze ruhig leuchtet.',
          en: 'The queen enjoys the fresh layer cake with the fork while the candle glows calmly.',
          ur: 'Malika kaante ke sath taaza cake ka maza leti hai, jabke mombatti sukoon se jal rahi hai.',
        },
        {
          de: 'In der Schüssel liegen die Banane und die Orange, und vorn liegt die Brille.',
          en: 'In the bowl lie the banana and the orange, and in front lie the glasses.',
          ur: 'Pyale mein kela aur maalta pare hain, aur aage ainak rakhi hai.',
        },
        {
          de: 'Auf der Bank schläft die Katze, draußen scheint die Sonne hinter der Wolke, und in der Küche wartet die Kanne.',
          en: 'On the bench sleeps the cat, outside the sun shines behind the cloud, and in the kitchen waits the teapot.',
          ur: 'Bench par billi so rahi hai, bahar baadal ke peeche sooraj chamak raha hai, aur kitchen mein chai-daan rakha hai.',
        },
      ],
    },
    'das-01': {
      title: 'Ein kreativer Nachmittag im Studio',
      subtitle: 'Explore the bright Scandinavian studio — every emerald noun is neuter (das)!',
      sentences: [
        {
          de: 'Das Kind sitzt ruhig im hellen Zimmer und liest ein spannendes Buch.',
          en: 'The child sits quietly in the bright room and reads an exciting book.',
          ur: 'Bacha roshan kamre mein sukoon se baitha hai aur ek dilchasp kitaab parh raha hai.',
        },
        {
          de: 'Links neben dem Buch liegen das Heft, das Handy und das moderne Tablet.',
          en: 'Left of the book lie the notebook, the mobile phone, and the modern tablet.',
          ur: 'Kitaab ke baayein taraf copy, mobile, aur jadeed tablet pare hain.',
        },
        {
          de: 'Rechts stehen das Glas Wasser und das frische Brot auf dem Brett neben dem Messer.',
          en: 'On the right stand the glass of water and the fresh bread on the board next to the knife.',
          ur: 'Daayein taraf paani ka glass aur taaza roti takhte par chhuri ke paas rakhi hai.',
        },
        {
          de: 'Hinter dem grünen Sofa steht das gemütliche Bett mit dem weichen Kissen.',
          en: 'Behind the green sofa stands the cozy bed with the soft pillow.',
          ur: 'Sabz sofe ke peeche naram takiye ke sath aaramdeh bistar hai.',
        },
        {
          de: 'Über dem Bett hängen das schöne Bild und das Regal, und am Boden liegen das Auto und das Geschenk.',
          en: 'Above the bed hang the lovely painting and the shelf, and on the floor lie the car and the gift.',
          ur: 'Bistar ke upar khoobsurat tasveer aur shelf hain, aur farsh par gaari aur tohfa pare hain.',
        },
        {
          de: 'Am großen Fenster parkt das grüne Fahrrad direkt neben dem klassischen Klavier.',
          en: 'By the big window parks the green bicycle right next to the classic piano.',
          ur: 'Bari khirki ke paas sabz cycle classic piano ke bilkul barabar khari hai.',
        },
      ],
    },
  };

  // Generates a natural, engaging 5-sentence German story for ANY of the 22 rooms
  function buildStoryForRoom(room) {
    if (CUSTOM_STORIES[room.id]) {
      return CUSTOM_STORIES[room.id];
    }

    const nouns = room.nouns;
    const g = room.gender;
    const hero = g === 'der' ? 'Der König' : g === 'die' ? 'Die Königin' : 'Das Kind';
    const heroEn = g === 'der' ? 'The king' : g === 'die' ? 'The queen' : 'The child';
    const heroUr = g === 'der' ? 'Badshah' : g === 'die' ? 'Malika' : 'Bacha';

    // Pick up to 12 nouns in groups of 3 to weave into natural sentences
    const picks = nouns.slice(0, 12);
    const sentences = [];

    sentences.push({
      de: `Heute besucht ${hero.toLowerCase()} diesen schönen Ort: ${room.shortTitle}.`,
      en: `Today ${heroEn.toLowerCase()} visits this lovely place: ${room.shortTitle}.`,
      ur: `Aaj ${heroUr.toLowerCase()} is khoobsurat jagah (${room.shortTitle}) ki sair kar raha hai.`,
    });

    for (let i = 0; i < picks.length; i += 3) {
      const chunk = picks.slice(i, i + 3);
      if (chunk.length === 3) {
        const [a, b, c] = chunk;
        sentences.push({
          de: `Hier sieht man ${a.article} ${a.word}, ${b.article} ${b.word} und ${c.article} ${c.word}.`,
          en: `Here you can see the ${a.english.toLowerCase()}, the ${b.english.toLowerCase()}, and the ${c.english.toLowerCase()}.`,
          ur: `Yahan ${a.urdu}, ${b.urdu}, aur ${c.urdu} saaf nazar aate hain.`,
        });
      } else if (chunk.length > 0) {
        const listDe = chunk.map((n) => `${n.article} ${n.word}`).join(' und ');
        const listEn = chunk.map((n) => `the ${n.english.toLowerCase()}`).join(' and ');
        const listUr = chunk.map((n) => n.urdu).join(' aur ');
        sentences.push({
          de: `Auch ${listDe} gehören direkt hierher.`,
          en: `${listEn} also belong right here.`,
          ur: `${listUr} bhi bilkul yahin maujood hain.`,
        });
      }
    }

    // Add 1 memorable real example sentence from the room itself
    const sample = nouns[0]?.sentences?.[0];
    if (sample) {
      sentences.push({
        de: sample.de,
        en: sample.en,
        ur: `${nouns[0].urdu} is kamre ka khaas hissa hai.`,
      });
    }

    return {
      title: `${room.title} — Mini-Story`,
      subtitle: `Click any word for instant meaning, or click any sentence to translate & practice speaking!`,
      sentences,
    };
  }

  function lookupWord(rawToken, room) {
    const clean = rawToken.replace(/[.,!?;:„“"()]/g, '').trim();
    const lower = clean.toLowerCase();
    if (!clean) return null;

    // 1. Check exact room nouns first (for Spotlight jump + gender highlight!)
    const roomNoun = room.nouns.find((n) => n.word.toLowerCase() === lower || n.plural.toLowerCase().includes(lower));
    if (roomNoun) {
      return {
        word: `${roomNoun.article} ${roomNoun.word}`,
        article: roomNoun.article,
        english: roomNoun.english,
        urdu: roomNoun.urdu,
        plural: roomNoun.plural,
        nounId: roomNoun.id,
      };
    }

    // 2. Check all 502 nouns across all rooms
    for (const rm of window.GermanlyRegistry.getAll()) {
      const found = rm.nouns.find((n) => n.word.toLowerCase() === lower);
      if (found) {
        return {
          word: `${found.article} ${found.word}`,
          article: found.article,
          english: found.english,
          urdu: found.urdu,
          plural: found.plural,
          nounId: null,
        };
      }
    }

    // 3. Check core A1/A2 common words dictionary
    if (COMMON_DICT[lower]) {
      return {
        word: clean,
        article: null,
        english: COMMON_DICT[lower][0],
        urdu: COMMON_DICT[lower][1],
        plural: null,
        nounId: null,
      };
    }

    return {
      word: clean,
      article: null,
      english: 'Click sentence translate for full context',
      urdu: 'Poora jumla translate karein',
      plural: null,
      nounId: null,
    };
  }

  window.GermanlyStories = {
    getStory: buildStoryForRoom,
    lookupWord,
  };
})();
