/* ==========================================================================
   Germanly — Phase 3: Production-Level Spatial Grammar Lab (Zero Deps)
   Covers:
   1. Spatial Prepositions (Wechselpräpositionen: auf, unter, neben, an, in, über, vor)
      + Position Verbs (steht, liegt, hängt, sitzt) + Dativ/Akkusativ Case Shifts
   2. Adjectives & Opposites with real German declensions
   3. Interactive Fill-in-the-Blank Grammar Drill with instant rule explanations
   ========================================================================== */
(function () {
  const ADJ_BANK = [
    { adj: 'groß', opp: 'klein', en: 'big ↔ small', ur: 'bara ↔ chota' },
    { adj: 'warm', opp: 'kalt', en: 'warm ↔ cold', ur: 'garam ↔ thanda' },
    { adj: 'modern', opp: 'alt', en: 'modern ↔ old', ur: 'jadeed ↔ purana' },
    { adj: 'hell', opp: 'dunkel', en: 'bright ↔ dark', ur: 'roshan ↔ andhera' },
    { adj: 'weich', opp: 'hart', en: 'soft ↔ hard', ur: 'naram ↔ sakht' },
    { adj: 'frisch', opp: 'alt', en: 'fresh ↔ stale', ur: 'taaza ↔ baasi' },
    { adj: 'sauber', opp: 'schmutzig', en: 'clean ↔ dirty', ur: 'saaf ↔ ganda' },
    { adj: 'neu', opp: 'alt', en: 'new ↔ old', ur: 'naya ↔ purana' },
    { adj: 'schön', opp: 'hässlich', en: 'beautiful ↔ ugly', ur: 'khoobsurat ↔ badsoorat' },
    { adj: 'ruhig', opp: 'laut', en: 'quiet ↔ loud', ur: 'khaamosh ↔ shor wala' },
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
    return room.nouns.slice(0, 8).map((n, i) => {
      const pair = ADJ_BANK[i % ADJ_BANK.length];
      const cap = n.article[0].toUpperCase() + n.article.slice(1);
      // Nominative definite article declension is ALWAYS "-e" for der, die, and das!
      const declined = `${pair.adj}e`;
      return {
        nounId: n.id,
        article: n.article,
        phrase: `${n.article} ${declined} ${n.word}`,
        adj: pair.adj,
        opp: pair.opp,
        enPair: pair.en,
        urPair: pair.ur,
        de: `${cap} ${declined} ${n.word} fällt sofort auf.`,
        en: `The ${pair.en.split(' ↔ ')[0]} ${n.english.toLowerCase()} stands out right away.`,
        ur: `${pair.ur.split(' ↔ ')[0]} ${n.urdu} foran nazar aata hai.`,
      };
    });
  }

  function buildGrammarDrills(room) {
    const spatial = getSpatialItems(room);
    const drills = [];

    // 1. Preposition + Dativ Case Shift Drills
    spatial.forEach((item) => {
      const [before, after] = item.shift.split(' → ');
      if (!before || !after) return;
      const correctArt = after.split(' ')[0]; // 'dem' or 'der'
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

    // 3. Definite Adjective Ending Drill (-e rule!)
    const adjSample = getAdjectiveItems(room).slice(0, 2);
    adjSample.forEach((a) => {
      const cap = a.article[0].toUpperCase() + a.article.slice(1);
      drills.push({
        type: 'Adjective Ending',
        nounId: a.nounId,
        prompt: `${cap} ${a.adj}___ ${a.phrase.split(' ').slice(2).join(' ')} ist hier.`,
        en: `The ${a.enPair.split(' ↔ ')[0]} item is here.`,
        ur: `${a.urPair.split(' ↔ ')[0]} cheez yahan hai.`,
        answer: 'e',
        options: ['e', 'en', 'er', 'es'].sort(() => Math.random() - 0.5),
        fullDe: `${cap} ${a.adj}e ${a.phrase.split(' ').slice(2).join(' ')} ist hier.`,
        rule: `Golden Rule: After definite articles (der / die / das) in Nominative singular, adjectives ALWAYS take "-e"!`,
      });
    });

    return drills;
  }

  window.GermanlyGrammar = {
    getSpatialItems,
    getAdjectiveItems,
    buildGrammarDrills,
  };
})();
