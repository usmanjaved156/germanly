/* ==========================================================================
   Germanly — Multi-Room Hyper-Realistic Palace Registry (Zero Dependencies)
   Every room registers itself here with exact 16:9 (0..100%) coordinates.
   ========================================================================== */
window.GermanlyRegistry = (function () {
  const rooms = [];
  const byId = {};

  function addRoom(room) {
    const g = room.gender;
    const cap = g[0].toUpperCase() + g.slice(1);
    const normalized = {
      id: room.id,
      gender: g,
      title: room.title,
      shortTitle: room.shortTitle || room.title,
      image: room.image,
      nouns: room.nouns.map((n, i) => {
        // Support both full object and compact tuple:
        // [id, word, plural, english, urdu, x, y, box, de1, en1, de2, en2]
        if (Array.isArray(n)) {
          const [id, word, plural, english, urdu, x, y, box, de1, en1, de2, en2] = n;
          return {
            id: `${room.id}-${id || i}`,
            article: g,
            word,
            plural: plural || `die ${word}e`,
            english,
            urdu,
            x,
            y,
            box,
            mnemonic: `In "${room.shortTitle || room.title}", picture "${g} ${word}" (${english}) right in this ${g.toUpperCase()} room.`,
            sentences: [
              { de: de1 || `${cap} ${word} ist hier im Raum.`, en: en1 || `The ${english.toLowerCase()} is here in the room.` },
              {
                de: de2 || `Ich sehe ${g === 'der' ? 'den' : g} ${word} ganz deutlich.`,
                en: en2 || `I see the ${english.toLowerCase()} very clearly.`,
              },
            ],
          };
        }
        return { ...n, id: n.id.startsWith(room.id) ? n.id : `${room.id}-${n.id}` };
      }),
    };
    rooms.push(normalized);
    byId[normalized.id] = normalized;
  }

  return {
    addRoom,
    getAll: () => rooms,
    getById: (id) => byId[id],
    getByGender: (g) => rooms.filter((r) => r.gender === g),
  };
})();

// Bridge our first 6 already-verified rooms into the 40-room registry seamlessly
(function () {
  if (!window.GermanlyRooms) return;
  const order = ['der-room', 'die-room', 'das-room'];
  order.forEach((oldId) => {
    const rm = window.GermanlyRooms[oldId];
    if (!rm) return;
    const westNouns = rm.nouns.filter((n) => (n.wing ?? 0) === 0);
    const eastNouns = rm.nouns.filter((n) => n.wing === 1);

    window.GermanlyRegistry.addRoom({
      id: `${rm.gender}-01`,
      gender: rm.gender,
      title: rm.wings ? rm.wings[0].label.replace(/^West:\s*/, '') : rm.title,
      shortTitle: rm.wings ? rm.wings[0].label.replace(/^West:\s*/, '') : rm.title,
      image: rm.wings ? rm.wings[0].image : rm.image,
      nouns: westNouns,
    });

    if (eastNouns.length && rm.wings?.[1]) {
      window.GermanlyRegistry.addRoom({
        id: `${rm.gender}-02`,
        gender: rm.gender,
        title: rm.wings[1].label.replace(/^East:\s*/, ''),
        shortTitle: rm.wings[1].label.replace(/^East:\s*/, ''),
        image: rm.wings[1].image,
        nouns: eastNouns,
      });
    }
  });
})();
