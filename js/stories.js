/* ==========================================================================
   Germanly — Phase 2: Interactive Story Mode (Zero Dependencies)
   - Engaging German mini-stories for every room (all 22 rooms!)
   - Click ANY word -> instant English + Roman Urdu + audio + Spotlight jump
   - Click/highlight ANY sentence -> full English + Roman Urdu translation +
     Listen + compact inline temporary Record/Play
   - Full Story Read-Aloud with live sentence-by-sentence highlight
   ========================================================================== */
(function () {
  // Core A1/A2 word-level mini-dictionary: [english, romanUrdu, partOfSpeech]
  // POS tags: 'adj' (Adjective), 'adv' (Adverb), 'verb', 'prep', 'art', 'conj'
  const COMMON_DICT = {
    der: ['the (masculine)', 'yeh / woh (der)', 'art'],
    die: ['the (feminine / plural)', 'yeh / woh (die)', 'art'],
    das: ['the (neuter)', 'yeh / woh (das)', 'art'],
    den: ['the (masc. accusative)', 'ko (der)', 'art'],
    dem: ['the (dative)', 'mein / par (dative)', 'art'],
    ein: ['a / an', 'ek', 'art'],
    eine: ['a / an (fem.)', 'ek', 'art'],
    einen: ['a / an (masc. acc.)', 'ek', 'art'],
    einem: ['a / an (dative)', 'ek', 'art'],
    einer: ['a / an (fem. dative)', 'ek', 'art'],
    im: ['in the', 'ke andar / mein', 'prep'],
    am: ['at the / on the', 'par / ke paas', 'prep'],
    auf: ['on / onto', 'ke upar', 'prep'],
    neben: ['next to / beside', 'ke barabar', 'prep'],
    unter: ['under', 'ke neeche', 'prep'],
    über: ['above / over', 'ke upar', 'prep'],
    vor: ['in front of', 'ke saamne', 'prep'],
    hinter: ['behind', 'ke peeche', 'prep'],
    in: ['in / inside', 'mein', 'prep'],
    an: ['at / on (vertical)', 'par', 'prep'],
    mit: ['with', 'ke sath', 'prep'],
    für: ['for', 'ke liye', 'prep'],
    von: ['from / of', 'se / ka', 'prep'],
    und: ['and', 'aur', 'conj'],
    aber: ['but', 'lekin', 'conj'],
    oder: ['or', 'ya', 'conj'],
    während: ['while', 'jabke', 'conj'],
    // Adverbs (Amber highlight!)
    auch: ['also / too', 'bhi', 'adv'],
    hier: ['here', 'yahan', 'adv'],
    dort: ['there', 'wahan', 'adv'],
    heute: ['today', 'aaj', 'adv'],
    morgens: ['in the morning', 'subah ko', 'adv'],
    morgen: ['morning / tomorrow', 'subah / kal', 'adv'],
    abends: ['in the evening', 'shaam ko', 'adv'],
    jetzt: ['now', 'abhi', 'adv'],
    immer: ['always', 'hamesha', 'adv'],
    sehr: ['very', 'bohat', 'adv'],
    ganz: ['quite / completely', 'bilkul', 'adv'],
    gerne: ['gladly / like to', 'shauq se', 'adv'],
    gern: ['gladly / like to', 'shauq se', 'adv'],
    draußen: ['outside', 'bahar', 'adv'],
    drinnen: ['inside', 'andar', 'adv'],
    links: ['on the left', 'baayein taraf', 'adv'],
    rechts: ['on the right', 'daayein taraf', 'adv'],
    unten: ['down / below', 'neeche', 'adv'],
    vorn: ['in front', 'aage', 'adv'],
    direkt: ['directly / right', 'bilkul', 'adv'],
    plötzlich: ['suddenly', 'achanak', 'adv'],
    später: ['later', 'baad mein', 'adv'],
    entspannt: ['relaxedly', 'pursukoon andaaz mein', 'adv'],
    ruhig: ['calmly / quietly', 'sukoon se', 'adv'],
    friedlich: ['peacefully', 'sukoon se', 'adv'],
    // Verbs
    ist: ['is', 'hai', 'verb'],
    sind: ['are', 'hain', 'verb'],
    hat: ['has', 'ke paas hai', 'verb'],
    haben: ['have', 'rakhna', 'verb'],
    sitzt: ['sits', 'baitha hai', 'verb'],
    steht: ['stands', 'khara hai', 'verb'],
    stehen: ['stand', 'khare hain', 'verb'],
    liegt: ['lies / is resting', 'para hua hai', 'verb'],
    liegen: ['lie', 'pare hue hain', 'verb'],
    hängt: ['hangs', 'latka hua hai', 'verb'],
    hängen: ['hang', 'latke hue hain', 'verb'],
    trinkt: ['drinks', 'peeta hai', 'verb'],
    isst: ['eats', 'khaata hai', 'verb'],
    liest: ['reads', 'parhta hai', 'verb'],
    schläft: ['sleeps', 'so raha hai', 'verb'],
    ruht: ['rests', 'aaram kar raha hai', 'verb'],
    singt: ['sings', 'gaata hai', 'verb'],
    scheint: ['shines', 'chamak raha hai', 'verb'],
    leuchtet: ['glows / shines', 'roshan hai', 'verb'],
    spielt: ['plays', 'khelta hai', 'verb'],
    arbeitet: ['works', 'kaam karta hai', 'verb'],
    lächelt: ['smiles', 'muskurata hai', 'verb'],
    schaut: ['looks', 'dekhta hai', 'verb'],
    kommt: ['comes', 'aata hai', 'verb'],
    geht: ['goes', 'jaata hai', 'verb'],
    fährt: ['drives / rides', 'chalta hai', 'verb'],
    fliegt: ['flies', 'urta hai', 'verb'],
    schwimmt: ['swims', 'tairta hai', 'verb'],
    duftet: ['smells wonderful', 'khushboo aati hai', 'verb'],
    riecht: ['smells', 'khushboo aati hai', 'verb'],
    schmeckt: ['tastes', 'zaiqedar hai', 'verb'],
    genießt: ['enjoys', 'lutf uthata hai', 'verb'],
    wartet: ['waits', 'intezaar karta hai', 'verb'],
    warten: ['wait', 'intezaar kar rahe hain', 'verb'],
    parkt: ['parks / is parked', 'khara hai', 'verb'],
    besucht: ['visits', 'sair karta hai', 'verb'],
    sieht: ['sees', 'dekhta hai', 'verb'],
    gehören: ['belong', 'taalluq rakhte hain', 'verb'],
    // Adjectives (Purple highlight!)
    freundlich: ['friendly', 'dostana', 'adj'],
    freundliche: ['friendly', 'dostana', 'adj'],
    sonnig: ['sunny', 'dhoop bhara', 'adj'],
    sonniger: ['sunny', 'dhoop bhara', 'adj'],
    sonnigen: ['sunny', 'dhoop bhare', 'adj'],
    warm: ['warm', 'garam', 'adj'],
    warme: ['warm', 'garam', 'adj'],
    warmen: ['warm', 'garam', 'adj'],
    heiß: ['hot', 'garam', 'adj'],
    heiße: ['hot', 'garam', 'adj'],
    heißen: ['hot', 'garam', 'adj'],
    frisch: ['fresh', 'taaza', 'adj'],
    frische: ['fresh', 'taaza', 'adj'],
    frischen: ['fresh', 'taaza', 'adj'],
    frisches: ['fresh', 'taaza', 'adj'],
    groß: ['big / large', 'bara', 'adj'],
    große: ['big / large', 'bari', 'adj'],
    großen: ['big / large', 'bare', 'adj'],
    klein: ['small / little', 'chota', 'adj'],
    kleine: ['small / little', 'choti', 'adj'],
    kleinen: ['small / little', 'chote', 'adj'],
    hell: ['bright', 'roshan', 'adj'],
    helle: ['bright', 'roshan', 'adj'],
    hellen: ['bright', 'roshan', 'adj'],
    modern: ['modern', 'jadeed', 'adj'],
    moderne: ['modern', 'jadeed', 'adj'],
    modernen: ['modern', 'jadeed', 'adj'],
    schön: ['beautiful', 'khoobsurat', 'adj'],
    schöne: ['beautiful', 'khoobsurat', 'adj'],
    schönen: ['beautiful', 'khoobsurat', 'adj'],
    gemütlich: ['cozy', 'aaramdeh', 'adj'],
    gemütliche: ['cozy', 'aaramdeh', 'adj'],
    spannendes: ['exciting', 'dilchasp', 'adj'],
    offene: ['open', 'khula hua', 'adj'],
    klare: ['clear', 'saaf', 'adj'],
    rosa: ['rose / pink', 'gulaabi', 'adj'],
    klassischen: ['classic', 'classic', 'adj'],
    blau: ['blue', 'neela', 'adj'],
    blaue: ['blue', 'neela', 'adj'],
    blauen: ['blue', 'neele', 'adj'],
    rot: ['red', 'laal', 'adj'],
    rote: ['red', 'laal', 'adj'],
    roten: ['red', 'laal', 'adj'],
    grün: ['green', 'sabz', 'adj'],
    grüne: ['green', 'sabz', 'adj'],
    grünen: ['green', 'sabz', 'adj'],
    weiß: ['white', 'safed', 'adj'],
    weiße: ['white', 'safed', 'adj'],
    weißen: ['white', 'safed', 'adj'],
    golden: ['golden', 'sunehri', 'adj'],
    goldene: ['golden', 'sunehri', 'adj'],
    goldenen: ['golden', 'sunehri', 'adj'],
    weich: ['soft', 'naram', 'adj'],
    weichen: ['soft', 'naram', 'adj'],
    sauber: ['clean', 'saaf', 'adj'],
    lecker: ['delicious', 'mazedaar', 'adj'],
    alles: ['everything', 'sab kuch', 'pron'],
    jeder: ['every', 'har', 'pron'],
    seinen: ['his', 'apna', 'pron'],
    seinem: ['his', 'apne', 'pron'],
    ihren: ['her', 'apni', 'pron'],
    ihrem: ['her', 'apne', 'pron'],
    ihm: ['him', 'us ke', 'pron'],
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

  const POS_LABELS = {
    noun: 'Noun',
    adj: 'Adjective',
    adv: 'Adverb',
    verb: 'Verb',
    prep: 'Preposition',
    art: 'Article',
    conj: 'Conjunction',
    pron: 'Pronoun',
  };

  function getWordPos(rawToken) {
    const lower = rawToken.replace(/[.,!?;:„“"()]/g, '').trim().toLowerCase();
    return COMMON_DICT[lower]?.[2] || null;
  }

  // Returns all room noun IDs referenced inside a German sentence (for live room spotlight!)
  function getSentenceNounIds(sentenceDe, room) {
    const tokens = sentenceDe
      .split(/\s+/)
      .map((t) => t.replace(/[.,!?;:„“"()]/g, '').toLowerCase())
      .filter(Boolean);
    const ids = [];
    tokens.forEach((tok) => {
      const found = room.nouns.find((n) => n.word.toLowerCase() === tok);
      if (found && !ids.includes(found.id)) ids.push(found.id);
    });
    return ids;
  }

  function lookupWord(rawToken, room) {
    const clean = rawToken.replace(/[.,!?;:„“"()]/g, '').trim();
    const lower = clean.toLowerCase();
    if (!clean) return null;

    // 1. Check exact room nouns first (for Live Spotlight + gender highlight!)
    const roomNoun = room.nouns.find((n) => n.word.toLowerCase() === lower || n.plural.toLowerCase().includes(lower));
    if (roomNoun) {
      return {
        word: `${roomNoun.article} ${roomNoun.word}`,
        article: roomNoun.article,
        pos: 'noun',
        posLabel: `Noun (${roomNoun.article})`,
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
          pos: 'noun',
          posLabel: `Noun (${found.article})`,
          english: found.english,
          urdu: found.urdu,
          plural: found.plural,
          nounId: null,
        };
      }
    }

    // 3. Check core A1/A2 common words dictionary (Adjectives, Adverbs, Verbs, Prepositions)
    if (COMMON_DICT[lower]) {
      const [en, ur, pos] = COMMON_DICT[lower];
      return {
        word: clean,
        article: null,
        pos: pos || 'word',
        posLabel: POS_LABELS[pos] || 'Word',
        english: en,
        urdu: ur,
        plural: null,
        nounId: null,
      };
    }

    return {
      word: clean,
      article: null,
      pos: 'word',
      posLabel: 'Word',
      english: 'Click sentence Translate for full context',
      urdu: 'Poora jumla translate karein',
      plural: null,
      nounId: null,
    };
  }

  window.GermanlyStories = {
    getStory: buildStoryForRoom,
    lookupWord,
    getWordPos,
    getSentenceNounIds,
  };
})();
