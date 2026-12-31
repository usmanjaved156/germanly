/* ==========================================================================
   Germanly — Connected East-Wing Hyper-Realistic Rooms (85 NEW real objects)
   Merges with West-Wing rooms into continuous 3840x1080 Panoramic Palaces:
   - DER Palace: 26 (West) + 27 (East) = 53 real photorealistic DER objects
   - DIE Palace: 22 (West) + 28 (East) = 50 real photorealistic DIE objects
   - DAS Palace: 20 (West) + 30 (East) = 50 real photorealistic DAS objects
   ========================================================================== */
(function () {
  function attachEastWing(roomId, wingMeta, rows) {
    const room = window.GermanlyRooms?.[roomId];
    if (!room) return;

    // Tag West-Wing nouns (0..50% of 3840px panorama)
    room.wings = [
      { label: wingMeta.westLabel, image: room.image },
      { label: wingMeta.eastLabel, image: wingMeta.eastImage },
    ];
    room.title = wingMeta.palaceTitle;

    room.nouns.forEach((n) => {
      n.wing = 0;
      n.px = n.x / 2;
      n.pbox = [n.box[0] / 2, n.box[1], n.box[2] / 2, n.box[3]];
    });

    const g = room.gender;
    const cap = g[0].toUpperCase() + g.slice(1);

    rows.forEach((r) => {
      const [id, word, plural, english, urdu, x, y, box, de1, en1, de2, en2] = r;
      room.nouns.push({
        id,
        wing: 1,
        article: g,
        word,
        plural,
        english,
        urdu,
        x,
        y,
        box,
        px: 50 + x / 2,
        pbox: [50 + box[0] / 2, box[1], 50 + box[2] / 2, box[3]],
        mnemonic: `Located in the ${wingMeta.eastLabel} wing of the ${g.toUpperCase()} Palace — picture "${g} ${word}" (${english}) right here!`,
        sentences: [
          { de: de1 || `${cap} ${word} steht hier im Raum.`, en: en1 || `The ${english.toLowerCase()} is right here in the room.` },
          { de: de2 || `Ich sehe ${g === 'der' ? 'den' : g} ${word} ganz deutlich.`, en: en2 || `I see the ${english.toLowerCase()} very clearly.` },
        ],
      });
    });
  }

  // ---------- DER EAST WING (+27 = 53 Total) ----------
  attachEastWing(
    'der-room',
    {
      westLabel: 'West: Living & Balcony',
      eastLabel: 'East: Kitchen & Study',
      eastImage: 'assets/scenes/der-room-2.webp',
      palaceTitle: 'Der König: Grand Palace (53 Objects)',
    },
    [
      ['besen', 'Besen', 'die Besen', 'Broom', 'Jhaaroo', 2.8, 76.0, [0.0, 48.0, 5.8, 88.0], 'Der Besen lehnt links an der Wand.', 'The broom leans against the left wall.'],
      ['kuehlschrank', 'Kühlschrank', 'die Kühlschränke', 'Fridge', 'Fridge', 11.8, 56.0, [4.5, 30.5, 19.0, 84.0], 'Der große Kühlschrank ist aus Edelstahl.', 'The large fridge is made of stainless steel.'],
      ['muell', 'Mülleimer', 'die Mülleimer', 'Trash bin', 'Kachra dabba', 21.0, 90.0, [16.0, 80.5, 26.2, 100.0], 'Der Mülleimer steht neben der Kücheninsel.', 'The trash bin stands next to the island.'],
      ['herd', 'Herd', 'die Herde', 'Stove', 'Choolha', 25.0, 53.2, [21.2, 51.0, 32.5, 55.2], 'Der Herd wird beim Kochen schnell heiß.', 'The stove gets hot quickly while cooking.'],
      ['topf', 'Topf', 'die Töpfe', 'Pot', 'Pateela', 28.2, 50.2, [25.5, 46.8, 31.2, 53.6], 'Der Kupfertopf steht auf dem Herd.', 'The copper pot stands on the stove.'],
      ['ofen', 'Ofen', 'die Öfen', 'Oven', 'Oven', 28.4, 61.5, [24.2, 54.0, 32.8, 69.0], 'Der Ofen backt frischen Kuchen.', 'The oven bakes fresh cake.'],
      ['wasserhahn', 'Wasserhahn', 'die Wasserhähne', 'Faucet / Tap', 'Nal', 37.5, 47.5, [36.0, 43.0, 39.2, 52.0], 'Aus dem Wasserhahn fließt klares Wasser.', 'Clear water flows from the faucet.'],
      ['toaster', 'Toaster', 'die Toaster', 'Toaster', 'Toaster', 43.8, 48.5, [41.8, 45.8, 46.2, 51.2], 'Der Toaster röstet das Brot knusprig.', 'The toaster toasts the bread crispy.'],
      ['wasserkocher', 'Wasserkocher', 'die Wasserkocher', 'Kettle', 'Kettle', 47.5, 48.0, [46.0, 44.5, 49.4, 51.0], 'Der Wasserkocher kocht Wasser für den Tee.', 'The kettle boils water for tea.'],
      ['tee', 'Tee', 'die Tees', 'Tea', 'Chai', 30.8, 68.5, [28.5, 65.0, 33.2, 72.5], 'Der heiße Tee dampft im Glas.', 'The hot tea steams in the glass.'],
      ['saft', 'Saft', 'die Säfte', 'Juice', 'Juice', 34.4, 64.5, [31.8, 58.2, 36.8, 70.5], 'Der frische Orangensaft steht auf der Insel.', 'The fresh orange juice is on the island.'],
      ['kaese', 'Käse', 'die Käse', 'Cheese', 'Cheese', 39.2, 70.2, [35.8, 66.2, 43.2, 74.5], 'Der gelbe Käse liegt auf dem Holzbrett.', 'The yellow cheese lies on the wooden board.'],
      ['kuchen', 'Kuchen', 'die Kuchen', 'Cake', 'Cake', 41.0, 62.5, [37.4, 58.5, 44.5, 68.5], 'Der Kuchen sieht wunderbar fluffig aus.', 'The cake looks wonderfully fluffy.'],
      ['salat', 'Salat', 'die Salate', 'Salad', 'Salaad', 48.0, 62.5, [44.5, 59.0, 51.5, 66.5], 'Der grüne Salat ist knackig und frisch.', 'The green salad is crisp and fresh.'],
      ['fisch', 'Fisch', 'die Fische', 'Fish', 'Machli', 51.2, 67.2, [45.2, 63.8, 57.2, 70.8], 'Der gegrillte Fisch liegt auf der Platte.', 'The grilled fish lies on the platter.'],
      ['reis', 'Reis', 'die Reise', 'Rice', 'Chaawal', 54.2, 61.8, [51.4, 58.8, 57.2, 65.2], 'Der weiße Reis dampft in der Schüssel.', 'The white rice steams in the bowl.'],
      ['honig', 'Honig', 'die Honige', 'Honey', 'Shehad', 58.8, 61.8, [57.2, 57.8, 60.5, 65.8], 'Der goldene Honig schmeckt herrlich süß.', 'The golden honey tastes wonderfully sweet.'],
      ['zucker', 'Zucker', 'die Zucker', 'Sugar', 'Cheeni', 61.0, 63.5, [59.4, 60.2, 62.6, 66.8], 'Der Zucker steht im weißen Gefäß.', 'The sugar is in the white jar.'],
      ['pfeffer', 'Pfeffer', 'die Pfeffer', 'Pepper', 'Kaali mirch', 61.8, 57.8, [60.6, 52.8, 63.0, 63.5], 'Der Pfeffer wird frisch gemahlen.', 'The pepper is freshly ground.'],
      ['wein', 'Wein', 'die Weine', 'Wine', 'Wine', 64.2, 58.0, [62.8, 50.8, 65.6, 65.8], 'Der rote Wein steht rechts auf der Theke.', 'The red wine stands on the right counter.'],
      ['kamin', 'Kamin', 'die Kamine', 'Fireplace', 'Aatishdaan', 69.2, 54.0, [65.0, 47.0, 73.2, 61.5], 'Der Kamin brennt gemütlich im Hintergrund.', 'The fireplace burns cozily in the background.'],
      ['ordner', 'Ordner', 'die Ordner', 'Binder / Folder', 'File folder', 84.5, 31.0, [76.5, 25.0, 93.2, 36.8], 'Die blauen Ordner stehen ordentlich im Regal.', 'The blue binders stand neatly on the shelf.'],
      ['computer', 'Computer', 'die Computer', 'Computer', 'Computer', 83.8, 50.5, [79.0, 44.0, 88.8, 57.8], 'Der Computer steht auf dem Schreibtisch.', 'The computer stands on the desk.'],
      ['kalender', 'Kalender', 'die Kalender', 'Calendar', 'Calendar', 92.0, 44.8, [89.2, 39.2, 94.8, 50.5], 'Der Kalender hängt rechts an der Wand.', 'The calendar hangs on the right wall.'],
      ['wecker', 'Wecker', 'die Wecker', 'Alarm clock', 'Alarm ghari', 91.0, 56.0, [89.2, 52.5, 92.8, 59.8], 'Der goldene Wecker klingelt pünktlich.', 'The golden alarm clock rings on time.'],
      ['schreibtisch', 'Schreibtisch', 'die Schreibtische', 'Study desk', 'Office mez', 84.5, 64.0, [73.8, 55.8, 95.0, 83.2], 'Der Schreibtisch bietet viel Platz zum Lernen.', 'The desk offers lots of room to study.'],
      ['drucker', 'Drucker', 'die Drucker', 'Printer', 'Printer', 97.0, 63.5, [93.5, 57.0, 100.0, 68.8], 'Der weiße Drucker steht rechts auf dem Schrank.', 'The white printer stands on the right cabinet.'],
    ]
  );

  // ---------- DIE EAST WING (+28 = 50 Total) ----------
  attachEastWing(
    'die-room',
    {
      westLabel: 'West: Sunlit Café',
      eastLabel: 'East: Lounge & Boutique',
      eastImage: 'assets/scenes/die-room-2.webp',
      palaceTitle: 'Die Königin: Grand Palace (50 Objects)',
    },
    [
      ['couch', 'Couch', 'die Couches', 'Couch / Sofa', 'Sofa', 9.5, 76.0, [0.0, 55.5, 21.0, 100.0], 'Die rosa Samtcouch ist super bequem.', 'The rose velvet couch is super comfortable.'],
      ['decke', 'Decke', 'die Decken', 'Blanket', 'Kambal', 13.2, 69.0, [8.0, 61.0, 18.8, 78.5], 'Die weiche Decke liegt auf der Couch.', 'The soft blanket lies on the couch.'],
      ['gitarre', 'Gitarre', 'die Gitarren', 'Guitar', 'Guitar', 18.0, 56.0, [14.2, 39.5, 22.8, 72.5], 'Die Gitarre lehnt neben dem Sofa.', 'The guitar leans next to the sofa.'],
      ['geige', 'Geige', 'die Geigen', 'Violin', 'Violin', 24.5, 66.0, [21.2, 50.0, 27.6, 80.5], 'Die Geige steht auf einem Holzständer.', 'The violin stands on a wooden stand.'],
      ['jacke', 'Jacke', 'die Jacken', 'Jacket', 'Jacket', 32.5, 42.0, [28.4, 29.8, 36.8, 54.5], 'Die schicke Jacke hängt an der Garderobe.', 'The chic jacket hangs on the rack.'],
      ['bluse', 'Bluse', 'die Blusen', 'Blouse', 'Blouse', 38.8, 42.0, [35.2, 29.8, 41.8, 54.5], 'Die weiße Bluse ist aus feiner Seide.', 'The white blouse is made of fine silk.'],
      ['hose', 'Hose', 'die Hosen', 'Pants / Jeans', 'Jeans / Pants', 30.8, 65.0, [27.8, 61.2, 34.0, 68.8], 'Die blaue Hose liegt ordentlich gefaltet.', 'The blue jeans lie neatly folded.'],
      ['muetze', 'Mütze', 'die Mützen', 'Beanie / Hat', 'Topi', 35.8, 64.5, [33.6, 60.5, 38.0, 68.5], 'Die warme Mütze ist für den Winter.', 'The warm beanie is for winter.'],
      ['socke', 'Socke', 'die Socken', 'Sock', 'Juraab', 39.4, 65.5, [37.6, 62.0, 41.2, 68.8], 'Die bunten Socken liegen rechts im Regal.', 'The colorful socks lie on the right shelf.'],
      ['tastatur', 'Tastatur', 'die Tastaturen', 'Keyboard', 'Keyboard', 48.2, 50.6, [45.2, 49.5, 51.2, 52.0], 'Die weiße Tastatur liegt auf der Konsole.', 'The white keyboard lies on the console.'],
      ['maus', 'Maus', 'die Mäuse', 'Computer mouse', 'Mouse', 52.2, 50.8, [51.0, 49.5, 53.5, 52.2], 'Die kleine Maus liegt neben der Tastatur.', 'The small mouse lies next to the keyboard.'],
      ['kamera', 'Kamera', 'die Kameras', 'Camera', 'Camera', 54.8, 49.2, [53.2, 46.8, 56.8, 51.8], 'Die Kamera macht gestochen scharfe Fotos.', 'The camera takes razor-sharp photos.'],
      ['kiste', 'Kiste', 'die Kisten', 'Wooden box', 'Dabba / Box', 58.5, 48.0, [56.2, 44.2, 61.0, 51.8], 'Die kleine Holzkiste steht offen.', 'The small wooden box stands open.'],
      ['pflanze', 'Pflanze', 'die Pflanzen', 'Plant', 'Pauda', 62.8, 43.5, [58.6, 35.8, 66.8, 51.8], 'Die grüne Pflanze bringt Leben ins Zimmer.', 'The green plant brings life into the room.'],
      ['rose', 'Rose', 'die Rosen', 'Rose bouquet', 'Gulaab', 51.4, 69.5, [46.0, 61.2, 57.0, 76.5], 'Die roten Rosen blühen prachtvoll.', 'The red roses bloom magnificently.'],
      ['vase', 'Vase', 'die Vasen', 'Vase', 'Guldasta', 51.5, 80.5, [49.2, 74.0, 54.0, 86.2], 'Die klare Glasvase steht auf dem Marmortisch.', 'The clear glass vase stands on the marble table.'],
      ['kette', 'Kette', 'die Ketten', 'Necklace', 'Haar / Chain', 36.5, 79.5, [32.6, 70.5, 40.5, 89.5], 'Die goldene Kette glänzt auf dem Ständer.', 'The gold necklace shines on the stand.'],
      ['sonnenbrille', 'Sonnenbrille', 'die Sonnenbrillen', 'Sunglasses', 'Dhoop ki ainak', 36.6, 93.2, [32.6, 89.8, 40.8, 96.8], 'Die Sonnenbrille liegt vorn auf dem Tisch.', 'The sunglasses lie at the front of the table.'],
      ['buerste', 'Bürste', 'die Bürsten', 'Hairbrush', 'Brush', 47.2, 91.5, [43.2, 86.8, 51.6, 96.2], 'Die Holzbürste liegt neben der Schere.', 'The wooden brush lies next to the scissors.'],
      ['seife', 'Seife', 'die Seifen', 'Soap', 'Saabun', 53.5, 87.2, [50.6, 83.8, 56.5, 90.8], 'Die handgemachte Seife duftet herrlich.', 'The handmade soap smells wonderful.'],
      ['schere', 'Schere', 'die Scheren', 'Scissors', 'Qainchi', 52.8, 93.0, [49.5, 89.5, 56.2, 96.5], 'Die goldene Schere ist besonders scharf.', 'The golden scissors are especially sharp.'],
      ['erdbeere', 'Erdbeere', 'die Erdbeeren', 'Strawberry', 'Strawberry', 79.2, 49.5, [76.5, 45.8, 82.2, 53.5], 'Die frischen Erdbeeren sind knallrot.', 'The fresh strawberries are bright red.'],
      ['zitrone', 'Zitrone', 'die Zitronen', 'Lemon', 'Leemoo', 81.2, 52.0, [78.8, 49.5, 83.6, 54.5], 'Die gelbe Zitrone ist frisch und sauer.', 'The yellow lemon is fresh and sour.'],
      ['tomate', 'Tomate', 'die Tomaten', 'Tomato', 'Tamaatar', 85.0, 52.0, [82.4, 49.8, 87.5, 54.5], 'Die reifen Tomaten leuchten rot.', 'The ripe tomatoes glow red.'],
      ['kartoffel', 'Kartoffel', 'die Kartoffeln', 'Potato', 'Aaloo', 90.0, 50.5, [86.2, 46.8, 93.8, 54.5], 'Die Kartoffeln liegen im geflochtenen Korb.', 'The potatoes lie in the woven basket.'],
      ['pizza', 'Pizza', 'die Pizzen', 'Pizza', 'Pizza', 87.8, 56.5, [82.2, 53.8, 93.5, 59.8], 'Die Pizza kommt warm aus dem Ofen.', 'The pizza comes warm from the oven.'],
      ['milch', 'Milch', 'die Milchen', 'Milk', 'Doodh', 95.5, 51.2, [93.5, 43.8, 97.6, 58.2], 'Die frische Milch steht in der Glasflasche.', 'The fresh milk stands in the glass bottle.'],
      ['schokolade', 'Schokolade', 'die Schokoladen', 'Chocolate', 'Chocolate', 94.6, 61.5, [89.8, 58.5, 99.6, 64.5], 'Die dunkle Schokolade schmilzt auf der Zunge.', 'The dark chocolate melts on the tongue.'],
    ]
  );

  // ---------- DAS EAST WING (+30 = 50 Total) ----------
  attachEastWing(
    'das-room',
    {
      westLabel: 'West: Studio & Bedroom',
      eastLabel: 'East: Kitchen & Countryside',
      eastImage: 'assets/scenes/das-room-2.webp',
      palaceTitle: 'Das Kind: Grand Palace (50 Objects)',
    },
    [
      ['wasser', 'Wasser', 'die Wasser', 'Water', 'Paani', 5.0, 69.0, [1.2, 61.2, 8.8, 77.2], 'Das kühle Wasser steht in der Karaffe.', 'The cool water stands in the pitcher.'],
      ['ei', 'Ei', 'die Eier', 'Egg', 'Anda', 8.6, 78.2, [3.5, 73.2, 13.8, 83.2], 'Die frischen Eier liegen im Holzkarton.', 'The fresh eggs lie in the wooden tray.'],
      ['broetchen', 'Brötchen', 'die Brötchen', 'Bread roll', 'Bun / Roll', 12.6, 65.2, [8.2, 59.5, 17.4, 71.2], 'Die knusprigen Brötchen liegen im Korb.', 'The crispy rolls lie in the basket.'],
      ['croissant', 'Croissant', 'die Croissants', 'Croissant', 'Croissant', 15.8, 71.2, [11.0, 66.8, 20.8, 75.2], 'Das goldene Croissant duftet nach Butter.', 'The golden croissant smells of butter.'],
      ['muesli', 'Müsli', 'die Müslis', 'Muesli / Cereal', 'Cereal', 20.2, 61.8, [17.2, 58.8, 23.2, 65.2], 'Das gesunde Müsli ist perfekt zum Frühstück.', 'The healthy muesli is perfect for breakfast.'],
      ['obst', 'Obst', 'die Obste', 'Fruit', 'Phal', 23.2, 65.2, [18.2, 60.8, 28.5, 69.2], 'Das bunte Obst liegt frisch auf dem Teller.', 'The colorful fruit lies fresh on the platter.'],
      ['eis', 'Eis', 'die Eise', 'Ice cream', 'Ice cream', 23.2, 71.5, [20.2, 68.0, 26.2, 75.2], 'Das cremige Eis schmeckt nach Vanille.', 'The creamy ice cream tastes like vanilla.'],
      ['besteck', 'Besteck', 'die Bestecke', 'Cutlery', 'Chammach kaanta', 22.8, 79.0, [15.0, 73.5, 30.8, 84.8], 'Das Besteck liegt sauber sortiert im Fach.', 'The cutlery lies neatly sorted in the tray.'],
      ['gemuese', 'Gemüse', 'die Gemüse', 'Vegetables', 'Sabzi', 27.8, 58.2, [23.5, 52.5, 31.8, 63.8], 'Das frische Gemüse kommt direkt vom Garten.', 'The fresh vegetables come straight from the garden.'],
      ['salz', 'Salz', 'die Salze', 'Salt', 'Namak', 32.2, 61.2, [31.0, 58.0, 33.4, 64.5], 'Das Salz steht neben dem Olivenöl.', 'The salt stands next to the olive oil.'],
      ['oel', 'Öl', 'die Öle', 'Olive oil', 'Tel', 34.2, 56.0, [32.8, 48.2, 35.8, 63.5], 'Das grüne Olivenöl ist in der Glasflasche.', 'The green olive oil is in the glass bottle.'],
      ['geschirr', 'Geschirr', 'die Geschirre', 'Dishes / Plates', 'Bartan', 31.4, 68.2, [27.0, 64.0, 36.2, 72.5], 'Das weiße Geschirr ist sauber gestapelt.', 'The white dishes are neatly stacked.'],
      ['handtuch', 'Handtuch', 'die Handtücher', 'Kitchen towel', 'Tauliya', 32.5, 79.2, [27.0, 72.2, 38.0, 88.2], 'Das grüne Handtuch hängt über der Kante.', 'The green towel drapes over the edge.'],
      ['radio', 'Radio', 'die Radios', 'Radio', 'Radio', 41.2, 51.8, [37.6, 47.8, 44.8, 55.8], 'Das Retro-Radio spielt deutsche Musik.', 'The retro radio plays German music.'],
      ['telefon', 'Telefon', 'die Telefone', 'Telephone', 'Phone', 47.5, 52.8, [44.8, 49.8, 50.2, 56.0], 'Das klassische Telefon steht auf dem Tisch.', 'The classic telephone stands on the table.'],
      ['kabel', 'Kabel', 'die Kabel', 'Cable', 'Taar / Cable', 50.2, 55.8, [48.4, 54.5, 52.2, 56.8], 'Das Kabel liegt ordentlich aufgerollt.', 'The cable lies neatly coiled.'],
      ['mikrofon', 'Mikrofon', 'die Mikrofone', 'Microphone', 'Mic', 51.4, 50.5, [49.8, 45.2, 53.4, 55.8], 'Das Mikrofon nimmt die Aussprache klar auf.', 'The microphone records pronunciation clearly.'],
      ['paket', 'Paket', 'die Pakete', 'Package / Box', 'Parcel', 47.6, 81.8, [42.5, 73.2, 52.6, 90.2], 'Das Paket wurde heute geliefert.', 'The package was delivered today.'],
      ['spielzeug', 'Spielzeug', 'die Spielzeuge', 'Toy', 'Khilauna', 55.2, 85.8, [48.0, 76.0, 60.2, 95.5], 'Das Spielzeug liegt auf dem warmen Teppich.', 'The toys lie on the warm rug.'],
      ['hemd', 'Hemd', 'die Hemden', 'Shirt', 'Qameez / Shirt', 61.5, 66.2, [58.4, 63.2, 64.8, 69.2], 'Das weiße Hemd liegt gefaltet unten.', 'The white shirt lies folded below.'],
      ['tshirt', 'T-Shirt', 'die T-Shirts', 'T-shirt', 'T-shirt', 63.4, 45.5, [59.8, 36.8, 67.2, 55.0], 'Das grüne T-Shirt hängt am Kleiderbügel.', 'The green T-shirt hangs on the hanger.'],
      ['kleid', 'Kleid', 'die Kleider', 'Dress', 'Libaas / Dress', 67.5, 51.2, [64.2, 36.8, 70.8, 66.2], 'Das luftige Kleid hängt neben dem T-Shirt.', 'The airy dress hangs next to the T-shirt.'],
      ['pferd', 'Pferd', 'die Pferde', 'Horse', 'Ghora', 81.5, 58.0, [78.2, 53.5, 84.8, 62.8], 'Das braune Pferd grast draußen auf der Wiese.', 'The brown horse grazes outside in the meadow.'],
      ['schaf', 'Schaf', 'die Schafe', 'Sheep', 'Bher', 86.5, 63.2, [83.8, 59.5, 89.2, 67.0], 'Das weiße Schaf steht neben dem Pferd.', 'The white sheep stands next to the horse.'],
      ['boot', 'Boot', 'die Boote', 'Boat / Sailboat', 'Kashti', 84.6, 43.8, [82.8, 39.8, 86.5, 47.5], 'Das weiße Boot segelt auf dem blauen See.', 'The white boat sails on the blue lake.'],
      ['flugzeug', 'Flugzeug', 'die Flugzeuge', 'Airplane', 'Hawai jahaaz', 86.8, 19.5, [84.8, 17.2, 88.8, 22.0], 'Das Flugzeug fliegt hoch am blauen Himmel.', 'The airplane flies high in the blue sky.'],
      ['haus', 'Haus', 'die Häuser', 'House', 'Ghar', 96.2, 45.5, [92.2, 40.5, 100.0, 50.8], 'Das rote Haus liegt idyllisch am See.', 'The red house sits idyllically by the lake.'],
      ['zelt', 'Zelt', 'die Zelte', 'Tent', 'Khaima / Tent', 96.5, 58.2, [92.6, 52.5, 100.0, 64.5], 'Das grüne Zelt steht im sonnigen Garten.', 'The green tent stands in the sunny garden.'],
      ['motorrad', 'Motorrad', 'die Motorräder', 'Scooter / Motorcycle', 'Motorbike', 96.8, 71.0, [93.6, 64.2, 100.0, 78.2], 'Das Motorrad parkt draußen auf dem Weg.', 'The motorcycle is parked outside on the path.'],
      ['holz', 'Holz', 'die Hölzer', 'Wood', 'Lakri', 10.0, 86.0, [0.0, 81.0, 31.0, 91.5], 'Die Arbeitsplatte ist aus warmem Holz.', 'The countertop is made of warm wood.'],
    ]
  );
})();
