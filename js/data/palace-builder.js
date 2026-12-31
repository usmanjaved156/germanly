/* ==========================================================================
   Germanly — 1,000-Noun Palace Builder (Zero Dependencies)
   Hydrates compact noun rows into full 2.5D Isometric Palaces with clean
   non-overlapping coordinates across 4 connected isometric zones (50/palace).
   ========================================================================== */
(function () {
  // 4 connected isometric zone centers in our 2400x1400 panoramic campus
  const ZONE_CENTERS = [
    { cx: 660, cy: 480 },
    { cx: 1580, cy: 480 },
    { cx: 740, cy: 1020 },
    { cx: 1660, cy: 1020 },
  ];

  // 13 well-spaced isometric diamond offsets inside each 880x440 zone (zero overlap)
  const ZONE_SLOTS = [
    { dx: 0, dy: -135 },
    { dx: -155, dy: -80 },
    { dx: 155, dy: -80 },
    { dx: -290, dy: -15 },
    { dx: -95, dy: -15 },
    { dx: 95, dy: -15 },
    { dx: 290, dy: -15 },
    { dx: -195, dy: 55 },
    { dx: 0, dy: 55 },
    { dx: 195, dy: 55 },
    { dx: -115, dy: 120 },
    { dx: 115, dy: 120 },
    { dx: 0, dy: 168 },
  ];

  const ACCENTS = {
    der: ['#2563EB', '#1D4ED8', '#3B82F6', '#0284C7', '#4F46E5'],
    die: ['#E11D48', '#BE123C', '#F43F5E', '#DB2777', '#EC4899'],
    das: ['#059669', '#047857', '#10B981', '#0D9488', '#16A34A'],
  };

  function makeSecondSentence(gender, word, english, isAbstract) {
    const cap = gender[0].toUpperCase() + gender.slice(1);
    const acc = gender === 'der' ? 'den' : gender;
    const indef = gender === 'die' ? 'eine' : 'einen';
    const indefNom = gender === 'die' ? 'eine' : 'ein';
    const enLower = english.toLowerCase();

    if (isAbstract) {
      return {
        de: `${cap} ${word} ist im Alltag sehr wichtig.`,
        en: `The ${enLower} is very important in daily life.`,
      };
    }
    if (gender === 'der') {
      return {
        de: `Ich sehe ${acc} ${word} direkt hier.`,
        en: `I see the ${enLower} right here.`,
      };
    }
    if (gender === 'die') {
      return {
        de: `Wir brauchen heute ${indef} gute ${word}.`,
        en: `Today we need a good ${enLower}.`,
      };
    }
    return {
      de: `Dort liegt ${indefNom} neues ${word}.`,
      en: `There is a new ${enLower} over there.`,
    };
  }

  function registerPalace(config) {
    window.GermanlyScenes = window.GermanlyScenes || {};
    const { id, gender, title, subtitle, badge, rows } = config;
    const colors = ACCENTS[gender] || ACCENTS.der;
    const heroName = gender === 'der' ? 'the King (Blue DER)' : gender === 'die' ? 'the Queen (Rose DIE)' : 'the Child (Emerald DAS)';

    const nouns = rows.map((r, idx) => {
      const [word, plural, english, urdu, icon, shape, isAbstract, de1, en1] = r;
      const zoneIdx = Math.floor(idx / 13) % 4;
      const slotIdx = idx % 13;
      const zc = ZONE_CENTERS[zoneIdx];
      const sl = ZONE_SLOTS[slotIdx];
      const x = zc.cx + sl.dx;
      const y = zc.cy + sl.dy;

      const tier = idx < 15 ? 1 : idx < 30 ? 2 : 3;
      const cleanId = `${id}-${idx}-${word.toLowerCase().replace(/[^a-z0-9]+/g, '')}`;
      const cap = gender[0].toUpperCase() + gender.slice(1);

      const s1 = de1
        ? { de: de1, en: en1 }
        : {
            de: `${cap} ${word} gehört zu diesem Raum.`,
            en: `The ${english.toLowerCase()} belongs to this room.`,
          };
      const s2 = makeSecondSentence(gender, word, english, Boolean(isAbstract));

      return {
        id: cleanId,
        tier,
        zone: zoneIdx,
        article: gender,
        word,
        plural: plural || `die ${word}e`,
        phonetic: `${gender} · ${word}`,
        english,
        urdu,
        icon: icon || '✦',
        shape: shape || 'pedestal',
        abstract: Boolean(isAbstract),
        crown: word === 'König' || word === 'Königin',
        color: colors[idx % colors.length],
        pos: { x, y },
        hotspot: { x, y: y - 16 },
        mnemonic: `Inside "${title}", picture "${gender} ${word}" (${english}) belonging to ${heroName}.`,
        sentences: [s1, s2],
      };
    });

    const palace = {
      id,
      gender,
      badge: badge || `${gender.toUpperCase()} · 2.5D Palace (${nouns.length} Nouns)`,
      title,
      subtitle,
      nouns,
      get svg() {
        return window.GermanlyIsoRenderer.renderPalaceSvg(this);
      },
    };

    window.GermanlyScenes[id] = palace;
  }

  window.GermanlyBuilder = { registerPalace };
})();
