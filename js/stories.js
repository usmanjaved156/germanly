/* ==========================================================================
   Germanly — Phase 2: Interactive Story Mode (Zero Dependencies)
   - 100% Noun Coverage across ALL 22 rooms (every single object in every room!)
   - Rich conversational German Verbs, Adjectives & Adverbs color-highlighted
   - Click ANY word -> instant German audio + English + Roman Urdu + Spotlight
   - Click ANY sentence -> live room spotlight + full audio + translation
   ========================================================================== */
(function () {
  // Core A1/A2 word-level dictionary: [english, romanUrdu, partOfSpeech]
  // POS tags: 'adj' (Adjective), 'adv' (Adverb), 'verb' (Verb), 'prep', 'art', 'conj', 'pron'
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
    diesen: ['this', 'is', 'art'],
    diesem: ['this (dative)', 'is', 'art'],
    im: ['in the', 'ke andar / mein', 'prep'],
    am: ['at the / on the', 'par / ke paas', 'prep'],
    zum: ['to the', 'ke liye / aakhir mein', 'prep'],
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
    zu: ['to', 'ko / ke sath', 'prep'],
    durch: ['through', 'ke zariye / mein se', 'prep'],
    und: ['and', 'aur', 'conj'],
    sowie: ['as well as', 'aur saath hi', 'conj'],
    aber: ['but', 'lekin', 'conj'],
    oder: ['or', 'ya', 'conj'],
    denn: ['because', 'kyunki', 'conj'],
    während: ['while', 'jabke', 'conj'],
    wofür: ['what for', 'kis cheez ke liye', 'conj'],
    // Conversational Adverbs (Amber highlight!)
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
    daneben: ['next to it', 'us ke barabar', 'adv'],
    plötzlich: ['suddenly', 'achanak', 'adv'],
    später: ['later', 'baad mein', 'adv'],
    zuerst: ['first', 'sabse pehle', 'adv'],
    sofort: ['immediately / right away', 'foran', 'adv'],
    endlich: ['finally', 'aakhir-kaar', 'adv'],
    eigentlich: ['actually', 'asal mein', 'adv'],
    normalerweise: ['normally', 'aam taur par', 'adv'],
    übrigens: ['by the way', 'waise', 'adv'],
    natürlich: ['of course', 'beshak', 'adv'],
    manchmal: ['sometimes', 'kabhi kabhi', 'adv'],
    sogar: ['even', 'yahan tak ke', 'adv'],
    wirklich: ['really', 'waqai', 'adv'],
    einfach: ['simply / just', 'bas / aasani se', 'adv'],
    zusammen: ['together', 'saath mil kar', 'adv'],
    einmal: ['once', 'ek baar', 'adv'],
    genau: ['closely / exactly', 'ghaur se / bilkul', 'adv'],
    kurz: ['briefly', 'thori der', 'adv'],
    noch: ['still / once more', 'abhi / aur', 'adv'],
    nicht: ['not', 'nahi', 'adv'],
    hin: ['there / towards', 'udhar', 'adv'],
    aufmerksam: ['attentively', 'tawajjoh se', 'adv'],
    entspannt: ['relaxedly', 'pursukoon andaaz mein', 'adv'],
    ruhig: ['calmly / quietly', 'sukoon se', 'adv'],
    friedlich: ['peacefully', 'sukoon se', 'adv'],
    leise: ['quietly / softly', 'aahista se', 'adv'],
    ordentlich: ['neatly / tidily', 'tarteeb se', 'adv'],
    lächelnd: ['smilingly', 'muskurate hue', 'adv'],
    neugierig: ['curiously', 'dilchaspi se', 'adv'],
    // Conversational Verbs (Teal highlight!)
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
    lacht: ['laughs', 'hansta hai', 'verb'],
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
    nimmt: ['takes', 'leta hai', 'verb'],
    bemerkt: ['notices', 'ghaur karta hai', 'verb'],
    zeigt: ['points / shows', 'ishara karta hai', 'verb'],
    braucht: ['needs', 'zaroorat hoti hai', 'verb'],
    entdeckt: ['discovers', 'dhoondh nikalta hai', 'verb'],
    vergleicht: ['compares', 'muqabla karta hai', 'verb'],
    sucht: ['searches for', 'talaash karta hai', 'verb'],
    findet: ['finds', 'dhoondh leta hai', 'verb'],
    erklärt: ['explains', 'samjhata hai', 'verb'],
    benutzt: ['uses', 'istemaal karta hai', 'verb'],
    darf: ['may / is allowed to', 'ijazat hai', 'verb'],
    vergessen: ['forget', 'bhoolna', 'verb'],
    machen: ['make', 'banate hain', 'verb'],
    macht: ['makes', 'banata hai', 'verb'],
    bringt: ['brings', 'laata hai', 'verb'],
    räumt: ['tidies up', 'samait-ta hai', 'verb'],
    prüft: ['checks', 'check karta hai', 'verb'],
    freut: ['is happy / rejoices', 'khush hota hai', 'verb'],
    öffnet: ['opens', 'kholta hai', 'verb'],
    schließt: ['closes', 'band karta hai', 'verb'],
    begrüßt: ['greets', 'khush-aamdeed kehta hai', 'verb'],
    bestellt: ['orders', 'order karta hai', 'verb'],
    probiert: ['tries / tastes', 'chakhta / aazmata hai', 'verb'],
    erzählt: ['tells / chats', 'sunata hai', 'verb'],
    hört: ['hears / listens', 'sunta hai', 'verb'],
    plant: ['plans', 'plan banata hai', 'verb'],
    zeichnet: ['draws / sketches', 'banata hai', 'verb'],
    schreibt: ['writes', 'likhta hai', 'verb'],
    versteckt: ['hides', 'chhupata hai', 'verb'],
    träumt: ['dreams', 'khwaab dekhta hai', 'verb'],
    beobachtet: ['watches / observes', 'dekhta rehta hai', 'verb'],
    packt: ['packs', 'pack karta hai', 'verb'],
    stellt: ['places (upright)', 'rakhta hai', 'verb'],
    legt: ['lays / puts down', 'rakhta hai', 'verb'],
    zieht: ['pulls / wears', 'kheencht / pehenta hai', 'verb'],
    weht: ['blows / sways', 'lehra raha hai', 'verb'],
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
    besonderen: ['special', 'khaas', 'adj'],
    lebendig: ['lively', 'zinda-dil', 'adj'],
    ruhige: ['quiet / peaceful', 'pur-sukoon', 'adj'],
    sanften: ['gentle / soft', 'halki / naram', 'adj'],
    hohen: ['tall', 'ooncha', 'adj'],
    hölzernen: ['wooden', 'lakri ka', 'adj'],
    // Pronouns
    man: ['one / you (general)', 'insaan / koi bhi', 'pron'],
    sich: ['oneself', 'khud ko', 'pron'],
    er: ['he', 'woh', 'pron'],
    sie: ['she / they', 'woh', 'pron'],
    es: ['it', 'woh', 'pron'],
    alles: ['everything', 'sab kuch', 'pron'],
    jeder: ['every', 'har', 'pron'],
    jeden: ['every', 'har', 'pron'],
    seinen: ['his', 'apna', 'pron'],
    seinem: ['his', 'apne', 'pron'],
    ihren: ['her', 'apni', 'pron'],
    ihrem: ['her', 'apne', 'pron'],
    ihm: ['him', 'us ke', 'pron'],
  };

  // Bespoke 100%-coverage conversational stories for flagship rooms (EVERY noun included!)
  const CUSTOM_STORIES = {
    'der-01': {
      title: 'Ein sonniger Morgen beim König',
      subtitle: 'All 26 DER nouns + conversational verbs, adjectives & adverbs in one lively morning story!',
      sentences: [
        {
          de: 'Heute Morgen nimmt sich der König endlich Zeit, sitzt ganz entspannt auf dem Stuhl am Tisch und plant seinen Tag.',
          en: 'This morning the king finally takes time, sits very relaxed on the chair at the table, and plans his day.',
          ur: 'Aaj subah badshah aakhir-kaar waqt nikalta hai, mez ke paas kursi par bilkul pursukoon baitha hai aur apna din plan karta hai.',
        },
        {
          de: 'Er trinkt genüsslich den heißen Kaffee, probiert den roten Apfel und öffnet den modernen Laptop.',
          en: 'He happily drinks the hot coffee, tries the red apple, and opens the modern laptop.',
          ur: 'Woh maze se garam coffee peeta hai, laal seb chakhta hai aur jadeed laptop kholta hai.',
        },
        {
          de: 'Direkt neben dem Teller sucht er kurz den Kugelschreiber, findet sofort den goldenen Schlüssel und legt den Löffel ordentlich daneben.',
          en: 'Right next to the plate he briefly looks for the ballpoint pen, immediately finds the golden key, and neatly places the spoon beside it.',
          ur: 'Plate ke bilkul barabar woh thori der pen dhoondhta hai, foran sunehri chaabi pa leta hai aur chammach tarteeb se barabar rakhta hai.',
        },
        {
          de: 'Links an der Wand prüft er im Spiegel sein Lächeln, während der blaue Mantel und der Hut ordentlich hängen.',
          en: 'On the left wall he checks his smile in the mirror while the blue coat and the hat hang neatly.',
          ur: 'Baayein deewar par woh aaine mein apni muskurahat check karta hai, jabke neela coat aur topi tarteeb se latke hue hain.',
        },
        {
          de: 'Unten auf dem Boden packt er schon den Rucksack, stellt den praktischen Regenschirm bereit und zieht später den blauen Schuh an.',
          en: 'Down on the floor he already packs the backpack, sets the practical umbrella ready, and puts on the blue shoe later.',
          ur: 'Neeche farsh par woh pehle hi backpack pack karta hai, kaam ki chhatri tayyar rakhta hai aur baad mein neela joota pehenta hai.',
        },
        {
          de: 'Auf dem weichen Teppich beobachtet der freundliche Hund neugierig den Ball und wartet geduldig auf ein Spiel.',
          en: 'On the soft rug the friendly dog curiously watches the ball and waits patiently for a game.',
          ur: 'Naram qaleen par dostana kutta dilchaspi se ball ko dekhta hai aur khelne ka intezaar karta hai.',
        },
        {
          de: 'Rechts neben dem hohen Schrank weht der weiße Vorhang leise im Wind, und draußen auf dem Balkon singt der blaue Vogel vor dem Baum unter dem hellen Himmel.',
          en: 'Right next to the tall cabinet the white curtain sways softly in the breeze, and outside on the balcony the blue bird sings in front of the tree under the bright sky.',
          ur: 'Daayein taraf oonchi almari ke paas safed parda hawa mein aahista lehra raha hai, aur bahar balcony par neela parinda darakht ke saamne roshan aasmaan ke neeche ga raha hai.',
        },
      ],
    },
    'die-01': {
      title: 'Goldene Stunde im Café der Königin',
      subtitle: 'All 22 DIE nouns + conversational verbs, adjectives & adverbs in one warm café story!',
      sentences: [
        {
          de: 'Die Königin öffnet lächelnd die Tür, begrüßt ihre Freunde und setzt sich unter die warme Lampe.',
          en: 'The queen opens the door smilingly, greets her friends, and sits down under the warm lamp.',
          ur: 'Malika muskurate hue darwaza kholti hai, apne doston ko khush-aamdeed kehti hai aur garam lamp ke neeche baith jati hai.',
        },
        {
          de: 'Zuerst schaut sie kurz auf die goldene Uhr an der Wand und stellt die rosa Tasche sicher neben sich.',
          en: 'First she briefly checks the golden clock on the wall and sets the rose handbag safely beside her.',
          ur: 'Sabse pehle woh deewar par sunehri ghari dekhti hai aur gulaabi handbag apne paas mehfooz rakhti hai.',
        },
        {
          de: 'Auf dem Tisch bestellt sie eine heiße Tasse Tee, liest aufmerksam die Zeitung und bewundert die rote Blume neben der klaren Flasche.',
          en: 'At the table she orders a hot cup of tea, reads the newspaper attentively, and admires the red flower next to the clear bottle.',
          ur: 'Mez par woh garam chai ki pyali order karti hai, tawajjoh se akhbaar parhti hai aur saaf botal ke paas laal phool ki tareef karti hai.',
        },
        {
          de: 'Dann probiert die Königin begeistert die frische Torte mit der Gabel, während die Kerze ruhig leuchtet.',
          en: 'Then the queen enthusiastically tastes the fresh layer cake with the fork while the candle glows calmly.',
          ur: 'Phir Malika shauq se kaante ke sath taaza cake chakhti hai, jabke mombatti sukoon se jal rahi hai.',
        },
        {
          de: 'In der Schüssel entdeckt sie die süße Banane und die saftige Orange, und vorn findet sie sofort ihre Brille wieder.',
          en: 'In the bowl she discovers the sweet banana and the juicy orange, and in front she immediately finds her glasses again.',
          ur: 'Pyale mein woh meetha kela aur rasdar maalta dekhti hai, aur aage use foran apni ainak mil jati hai.',
        },
        {
          de: 'Auf der Bank schläft die ruhige Katze friedlich, draußen scheint die Sonne hinter der Wolke, und in der Küche wartet schon die Kanne.',
          en: 'On the bench the calm cat sleeps peacefully, outside the sun shines behind the cloud, and in the kitchen the teapot is already waiting.',
          ur: 'Bench par khaamosh billi sukoon se so rahi hai, bahar baadal ke peeche sooraj chamak raha hai, aur kitchen mein chai-daan pehle se tayyar hai.',
        },
      ],
    },
    'das-01': {
      title: 'Ein kreativer Nachmittag im Studio',
      subtitle: 'All 20 DAS nouns + conversational verbs, adjectives & adverbs in one lively studio story!',
      sentences: [
        {
          de: 'Heute Nachmittag sitzt das Kind ganz ruhig im hellen Zimmer, öffnet ein spannendes Buch und liest aufmerksam.',
          en: 'This afternoon the child sits very quietly in the bright room, opens an exciting book, and reads attentively.',
          ur: 'Aaj dopehr bacha roshan kamre mein bilkul sukoon se baitha hai, ek dilchasp kitaab kholta hai aur tawajjoh se parhta hai.',
        },
        {
          de: 'Daneben schreibt es Ideen ins Heft, prüft kurz eine Nachricht auf dem Handy und zeichnet später auf dem modernen Tablet.',
          en: 'Beside it, the child writes ideas in the notebook, briefly checks a message on the phone, and draws later on the modern tablet.',
          ur: 'Barabar mein woh copy mein ideas likhta hai, mobile par ek message check karta hai aur baad mein jadeed tablet par drawing banata hai.',
        },
        {
          de: 'Zwischendurch trinkt das Kind aus dem Glas, schneidet das frische Brot auf dem Brett und legt das Messer vorsichtig zurück.',
          en: 'In between, the child drinks from the glass, slices the fresh bread on the board, and carefully puts the knife back.',
          ur: 'Darmiyan mein bacha glass se paani peeta hai, takhte par taaza roti kaat-ta hai aur chhuri ehtiyat se wapas rakhta hai.',
        },
        {
          de: 'Hinter dem grünen Sofa wartet das gemütliche Bett mit dem weichen Kissen für eine kurze Pause.',
          en: 'Behind the green sofa waits the cozy bed with the soft pillow for a short break.',
          ur: 'Sabz sofe ke peeche chhoti si break ke liye naram takiye ke sath aaramdeh bistar tayyar hai.',
        },
        {
          de: 'Über dem Bett hängen das schöne Bild und das Regal, während unten das kleine Auto neben dem bunten Geschenk liegt.',
          en: 'Above the bed hang the lovely painting and the shelf, while down below the little car lies next to the colorful gift.',
          ur: 'Bistar ke upar khoobsurat tasveer aur shelf latke hain, jabke neeche choti gaari rangeen tohfe ke barabar pari hai.',
        },
        {
          de: 'Am großen Fenster träumt das Kind von einer Tour mit dem grünen Fahrrad und spielt zum Schluss noch fröhlich auf dem klassischen Klavier.',
          en: 'By the big window the child dreams of a ride on the green bicycle and finally plays happily on the classic piano.',
          ur: 'Bari khirki ke paas bacha sabz cycle par sair ka khwaab dekhta hai aur aakhir mein classic piano par khushi se dhun bajata hai.',
        },
      ],
    },
  };

  function acc(n) {
    return `${n.article === 'der' ? 'den' : n.article} ${n.word}`;
  }
  function dat(n) {
    return `${n.article === 'die' ? 'der' : 'dem'} ${n.word}`;
  }
  function nom(n) {
    return `${n.article} ${n.word}`;
  }

  // Generates a rich, varied, conversational story covering 100% of EVERY noun in ANY of the 22 rooms!
  function buildStoryForRoom(room) {
    if (CUSTOM_STORIES[room.id]) {
      return CUSTOM_STORIES[room.id];
    }

    const nouns = room.nouns;
    const g = room.gender;
    const hero = g === 'der' ? 'der König' : g === 'die' ? 'die Königin' : 'das Kind';
    const heroCap = hero[0].toUpperCase() + hero.slice(1);
    const heroEn = g === 'der' ? 'the king' : g === 'die' ? 'the queen' : 'the child';
    const heroUr = g === 'der' ? 'Badshah' : g === 'die' ? 'Malika' : 'Bacha';

    const sentences = [
      {
        de: `Heute nimmt sich ${hero} endlich Zeit und besucht neugierig diesen besonderen Ort: ${room.shortTitle}.`,
        en: `Today ${heroEn} finally takes time and curiously visits this special place: ${room.shortTitle}.`,
        ur: `Aaj ${heroUr} aakhir-kaar waqt nikalta hai aur dilchaspi se is khaas jagah (${room.shortTitle}) ki sair karta hai.`,
      },
    ];

    // Varied conversational story beats with rich everyday German verbs & adverbs
    const beats = [
      (a, b, c) => ({
        de: `Zuerst bemerkt ${hero} sofort ${acc(a)} und zeigt lächelnd auf ${acc(b)} sowie ${acc(c)}.`,
        en: `First ${heroEn} immediately notices the ${a.english.toLowerCase()} and points smilingly at the ${b.english.toLowerCase()} as well as the ${c.english.toLowerCase()}.`,
        ur: `Sabse pehle ${heroUr} foran ${a.urdu} par ghaur karta hai aur muskurate hue ${b.urdu} aur ${c.urdu} ki taraf ishara karta hai.`,
      }),
      (a, b, c) => ({
        de: `Eigentlich braucht man hier jeden Tag ${acc(a)}, während ${nom(b)} und ${nom(c)} direkt daneben warten.`,
        en: `Actually, you need the ${a.english.toLowerCase()} here every day, while the ${b.english.toLowerCase()} and the ${c.english.toLowerCase()} wait right beside it.`,
        ur: `Asal mein yahan rozana ${a.urdu} ki zaroorat hoti hai, jabke ${b.urdu} aur ${c.urdu} bilkul barabar intezaar kar rahe hain.`,
      }),
      (a, b, c) => ({
        de: `Plötzlich entdeckt ${hero} ${acc(a)} und vergleicht ${acc(b)} aufmerksam mit ${dat(c)}.`,
        en: `Suddenly ${heroEn} discovers the ${a.english.toLowerCase()} and carefully compares the ${b.english.toLowerCase()} with the ${c.english.toLowerCase()}.`,
        ur: `Achanak ${heroUr} ${a.urdu} ko dhoondh nikalta hai aur tawajjoh se ${b.urdu} ka muqabla ${c.urdu} se karta hai.`,
      }),
      (a, b, c) => ({
        de: `Übrigens erklärt ${hero} einem Freund gerne, wofür man ${acc(a)}, ${acc(b)} und ${acc(c)} im Alltag benutzt.`,
        en: `By the way, ${heroEn} gladly explains to a friend what the ${a.english.toLowerCase()}, the ${b.english.toLowerCase()}, and the ${c.english.toLowerCase()} are used for in daily life.`,
        ur: `Waise, ${heroUr} ek dost ko shauq se samjhata hai ke rozmarra mein ${a.urdu}, ${b.urdu}, aur ${c.urdu} kis kaam aate hain.`,
      }),
      (a, b, c) => ({
        de: `Später schaut ${hero} noch einmal genau hin, sucht kurz ${acc(a)} und findet sofort ${acc(b)} und ${acc(c)}.`,
        en: `Later ${heroEn} looks closely once more, briefly searches for the ${a.english.toLowerCase()}, and immediately finds the ${b.english.toLowerCase()} and the ${c.english.toLowerCase()}.`,
        ur: `Baad mein ${heroUr} ek baar phir ghaur se dekhta hai, thori der ${a.urdu} talaash karta hai aur foran ${b.urdu} aur ${c.urdu} pa leta hai.`,
      }),
      (a, b, c) => ({
        de: `Natürlich darf man ${acc(a)} nicht vergessen, denn auch ${nom(b)} und ${nom(c)} machen diesen Raum wirklich lebendig.`,
        en: `Of course you must not forget the ${a.english.toLowerCase()}, because the ${b.english.toLowerCase()} and the ${c.english.toLowerCase()} also make this room truly lively.`,
        ur: `Beshak ${a.urdu} ko nahi bhoolna chahiye, kyunki ${b.urdu} aur ${c.urdu} bhi is jagah ko waqai zinda-dil banate hain.`,
      }),
      (a, b, c) => ({
        de: `Normalerweise gehören ${nom(a)}, ${nom(b)} und ${nom(c)} einfach zusammen und erzählen ihre eigene kleine Geschichte.`,
        en: `Normally the ${a.english.toLowerCase()}, the ${b.english.toLowerCase()}, and the ${c.english.toLowerCase()} simply belong together and tell their own little story.`,
        ur: `Aam taur par ${a.urdu}, ${b.urdu}, aur ${c.urdu} saath mil kar rehte hain aur apni chhoti si kahani sunate hain.`,
      }),
      (a, b, c) => ({
        de: `Manchmal bringt ${hero} sogar ${acc(a)} mit und genießt die ruhige Zeit neben ${dat(b)} und ${dat(c)}.`,
        en: `Sometimes ${heroEn} even brings along the ${a.english.toLowerCase()} and enjoys the quiet time next to the ${b.english.toLowerCase()} and the ${c.english.toLowerCase()}.`,
        ur: `Kabhi kabhi ${heroUr} ${a.urdu} bhi saath le aata hai aur ${b.urdu} aur ${c.urdu} ke paas pur-sukoon waqt ka maza leta hai.`,
      }),
      (a, b, c) => ({
        de: `Zum Schluss prüft ${hero} noch kurz ${acc(a)}, ${acc(b)} und ${acc(c)} und freut sich sehr über den schönen Besuch.`,
        en: `Finally ${heroEn} briefly checks the ${a.english.toLowerCase()}, the ${b.english.toLowerCase()}, and the ${c.english.toLowerCase()} and is very happy about the lovely visit.`,
        ur: `Aakhir mein ${heroUr} thori der ${a.urdu}, ${b.urdu}, aur ${c.urdu} check karta hai aur is khoobsurat sair se bohat khush hota hai.`,
      }),
    ];

    // Cover 100% of ALL room nouns (zero left behind!)
    let beatIdx = 0;
    for (let i = 0; i < nouns.length; i += 3) {
      const chunk = nouns.slice(i, i + 3);
      if (chunk.length === 3) {
        sentences.push(beats[beatIdx % beats.length](chunk[0], chunk[1], chunk[2]));
        beatIdx += 1;
      } else if (chunk.length === 2) {
        const [a, b] = chunk;
        sentences.push({
          de: `Zum Schluss prüft ${hero} auch noch ${acc(a)} sowie ${acc(b)} und freut sich wirklich sehr.`,
          en: `Finally ${heroEn} also checks the ${a.english.toLowerCase()} as well as the ${b.english.toLowerCase()} and is really happy.`,
          ur: `Aakhir mein ${heroUr} ${a.urdu} aur ${b.urdu} bhi check karta hai aur waqai bohat khush hota hai.`,
        });
      } else if (chunk.length === 1) {
        const [a] = chunk;
        sentences.push({
          de: `Ganz am Ende bemerkt ${heroCap.toLowerCase()} sogar noch ${acc(a)} und lächelt zufrieden.`,
          en: `Right at the end ${heroEn} even notices the ${a.english.toLowerCase()} and smiles contentedly.`,
          ur: `Bilkul aakhir mein ${heroUr} ${a.urdu} par bhi ghaur karta hai aur itminan se muskurata hai.`,
        });
      }
    }

    return {
      title: `${room.title} — Complete Story`,
      subtitle: `All ${nouns.length} ${g.toUpperCase()} nouns + conversational verbs, adjectives & adverbs!`,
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

    // 3. Check core A1/A2 common words dictionary (Verbs, Adjectives, Adverbs, Prepositions)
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
