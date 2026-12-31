/* ==========================================================================
   Germanly — Hyper-Realistic Real-World Memory Palace Rooms
   Exact object coordinates (x%, y%) and tight spotlight clip boxes
   [left%, top%, right%, bottom%] mapped directly to each 16:9 room render.
   ========================================================================== */
window.GermanlyRooms = {
  'der-room': {
    id: 'der-room',
    gender: 'der',
    image: 'assets/scenes/der-room.webp',
    badge: 'DER · Masculine (Blue World)',
    title: 'Der König im Wohnzimmer',
    subtitle: '26 real-world masculine (der) objects in one sunlit living room & balcony.',
    nouns: [
      {
        id: 'koenig', article: 'der', word: 'König', plural: 'die Könige',
        english: 'King', urdu: 'Badshah', x: 36.8, y: 46.5, box: [30.5, 36.0, 53.5, 90.0],
        mnemonic: 'The King sits relaxed in his sunlit living room — every single object in his room shares his masculine article "der"!',
        sentences: [
          { de: 'Der König sitzt entspannt am Holztisch.', en: 'The king sits relaxed at the wooden table.' },
          { de: 'Der König trägt eine goldene Krone.', en: 'The king is wearing a golden crown.' },
        ],
      },
      {
        id: 'spiegel', article: 'der', word: 'Spiegel', plural: 'die Spiegel',
        english: 'Mirror', urdu: 'Aaina', x: 13.2, y: 36.0, box: [7.5, 17.5, 18.8, 54.8],
        mnemonic: 'The gold-framed arched mirror hangs on the left wall so the King can check his crown: "der Spiegel" (-el ending!).',
        sentences: [
          { de: 'Der Spiegel hängt links an der Wand.', en: 'The mirror hangs on the left wall.' },
          { de: 'Im Spiegel sieht man den blauen Mantel.', en: 'In the mirror you can see the blue coat.' },
        ],
      },
      {
        id: 'regenschirm', article: 'der', word: 'Regenschirm', plural: 'die Regenschirme',
        english: 'Umbrella', urdu: 'Chatri', x: 7.8, y: 68.0, box: [5.0, 54.5, 10.8, 84.5],
        mnemonic: 'A blue umbrella waits neatly in the ceramic stand by the entrance: "der Regenschirm".',
        sentences: [
          { de: 'Der Regenschirm steht neben der Tür.', en: 'The umbrella stands next to the door.' },
          { de: 'Bei Regen nehme ich den blauen Regenschirm mit.', en: 'In rain I take the blue umbrella along.' },
        ],
      },
      {
        id: 'schuh', article: 'der', word: 'Schuh', plural: 'die Schuhe',
        english: 'Shoe', urdu: 'Joota', x: 13.8, y: 81.8, box: [10.4, 78.0, 17.4, 85.8],
        mnemonic: 'A neat pair of blue sneakers sits right beside the backpack on the oak floor: "der Schuh".',
        sentences: [
          { de: 'Der blaue Schuh steht ordentlich im Flur.', en: 'The blue shoe stands neatly in the hall.' },
          { de: 'Meine neuen Schuhe sind sehr bequem.', en: 'My new shoes are very comfortable.' },
        ],
      },
      {
        id: 'rucksack', article: 'der', word: 'Rucksack', plural: 'die Rucksäcke',
        english: 'Backpack', urdu: 'Bag / Backpack', x: 18.2, y: 72.5, box: [14.2, 63.2, 22.0, 81.2],
        mnemonic: 'The King’s brown leather backpack leans against the wall ready for travel: "der Rucksack".',
        sentences: [
          { de: 'Der Rucksack aus Leder steht an der Wand.', en: 'The leather backpack stands against the wall.' },
          { de: 'Ich packe meinen Laptop in den Rucksack.', en: 'I pack my laptop into the backpack.' },
        ],
      },
      {
        id: 'mantel', article: 'der', word: 'Mantel', plural: 'die Mäntel',
        english: 'Coat', urdu: 'Coat', x: 22.3, y: 47.0, box: [19.4, 31.5, 25.4, 62.8],
        mnemonic: 'The King’s blue wool coat hangs on the wooden coat rack: "der Mantel" (-el ending!).',
        sentences: [
          { de: 'Der blaue Mantel hängt an der Garderobe.', en: 'The blue coat hangs on the coat rack.' },
          { de: 'Im Herbst brauche ich einen warmen Mantel.', en: 'In autumn I need a warm coat.' },
        ],
      },
      {
        id: 'hut', article: 'der', word: 'Hut', plural: 'die Hüte',
        english: 'Hat', urdu: 'Topi', x: 27.3, y: 37.2, box: [24.8, 30.5, 30.0, 44.0],
        mnemonic: 'Right beside the blue coat hangs the King’s sun hat: "der Hut".',
        sentences: [
          { de: 'Der Hut hängt oben am Kleiderständer.', en: 'The hat hangs at the top of the coat stand.' },
          { de: 'Im Sommer schützt der Hut vor der Sonne.', en: 'In summer the hat protects from the sun.' },
        ],
      },
      {
        id: 'stuhl', article: 'der', word: 'Stuhl', plural: 'die Stühle',
        english: 'Chair', urdu: 'Kursi', x: 34.5, y: 69.5, box: [28.8, 52.0, 44.5, 89.0],
        mnemonic: 'The King sits comfortably in his upholstered wooden armchair: "der Stuhl".',
        sentences: [
          { de: 'Der Stuhl am Tisch ist sehr bequem.', en: 'The chair at the table is very comfortable.' },
          { de: 'Stell bitte den Stuhl etwas näher heran.', en: 'Please pull the chair a bit closer.' },
        ],
      },
      {
        id: 'tisch', article: 'der', word: 'Tisch', plural: 'die Tische',
        english: 'Table', urdu: 'Mez', x: 56.0, y: 63.0, box: [40.5, 53.8, 72.2, 88.2],
        mnemonic: 'The sturdy oak dining table in the center holds coffee, laptop, apple, key & plate: "der Tisch".',
        sentences: [
          { de: 'Der Tisch aus Eichenholz steht auf dem Teppich.', en: 'The oak table stands on the rug.' },
          { de: 'Auf dem Tisch stehen Kaffee und ein Laptop.', en: 'Coffee and a laptop are on the table.' },
        ],
      },
      {
        id: 'kaffee', article: 'der', word: 'Kaffee', plural: 'die Kaffees',
        english: 'Coffee', urdu: 'Coffee', x: 47.2, y: 55.2, box: [45.2, 49.5, 49.2, 57.5],
        mnemonic: 'A steaming white cup of coffee sits right beside the King’s hand: "der Kaffee".',
        sentences: [
          { de: 'Der Kaffee dampft noch in der Tasse.', en: 'The coffee is still steaming in the cup.' },
          { de: 'Morgens trinke ich gern einen heißen Kaffee.', en: 'In the morning I like drinking a hot coffee.' },
        ],
      },
      {
        id: 'apfel', article: 'der', word: 'Apfel', plural: 'die Äpfel',
        english: 'Apple', urdu: 'Seb', x: 50.6, y: 54.4, box: [49.2, 51.8, 51.9, 56.8],
        mnemonic: 'A crisp red apple sits right next to the laptop on the oak table: "der Apfel".',
        sentences: [
          { de: 'Der rote Apfel liegt neben dem Kaffee.', en: 'The red apple lies next to the coffee.' },
          { de: 'Jeden Tag esse ich einen frischen Apfel.', en: 'Every day I eat a fresh apple.' },
        ],
      },
      {
        id: 'laptop', article: 'der', word: 'Laptop', plural: 'die Laptops',
        english: 'Laptop', urdu: 'Laptop', x: 54.8, y: 52.2, box: [49.2, 47.8, 58.6, 58.0],
        mnemonic: 'The King’s open silver laptop sits cleanly in the center of the oak table: "der Laptop".',
        sentences: [
          { de: 'Der Laptop steht offen auf dem Tisch.', en: 'The laptop stands open on the table.' },
          { de: 'Ich lerne Deutsch an meinem Laptop.', en: 'I learn German on my laptop.' },
        ],
      },
      {
        id: 'kugelschreiber', article: 'der', word: 'Kugelschreiber', plural: 'die Kugelschreiber',
        english: 'Ballpoint pen', urdu: 'Pen', x: 56.5, y: 58.0, box: [54.6, 56.8, 58.4, 59.3],
        mnemonic: 'A royal blue pen rests right in front of the laptop: "der Kugelschreiber" (-er ending!).',
        sentences: [
          { de: 'Der blaue Kugelschreiber liegt vor dem Laptop.', en: 'The blue pen lies in front of the laptop.' },
          { de: 'Hast du kurz einen Kugelschreiber für mich?', en: 'Do you have a pen for me briefly?' },
        ],
      },
      {
        id: 'schluessel', article: 'der', word: 'Schlüssel', plural: 'die Schlüssel',
        english: 'Key', urdu: 'Chaabi', x: 59.5, y: 57.8, box: [58.0, 56.6, 61.0, 59.0],
        mnemonic: 'The gleaming golden key lies right beside the pen on the table: "der Schlüssel" (-el ending!).',
        sentences: [
          { de: 'Der goldene Schlüssel liegt auf dem Holztisch.', en: 'The golden key lies on the wooden table.' },
          { de: 'Wo habe ich meinen Schlüssel hingelegt?', en: 'Where did I put my key?' },
        ],
      },
      {
        id: 'teller', article: 'der', word: 'Teller', plural: 'die Teller',
        english: 'Plate', urdu: 'Plate', x: 61.2, y: 55.8, box: [58.5, 54.4, 63.8, 57.3],
        mnemonic: 'A clean white ceramic plate rests on the right side of the table: "der Teller" (-er ending!).',
        sentences: [
          { de: 'Der weiße Teller steht rechts auf dem Tisch.', en: 'The white plate stands on the right of the table.' },
          { de: 'Leg bitte den Apfel auf den Teller.', en: 'Please put the apple on the plate.' },
        ],
      },
      {
        id: 'loeffel', article: 'der', word: 'Löffel', plural: 'die Löffel',
        english: 'Spoon', urdu: 'Chammach', x: 64.8, y: 56.4, box: [63.2, 55.2, 66.5, 57.7],
        mnemonic: 'A shining silver spoon lies neatly beside the white plate: "der Löffel" (-el ending!).',
        sentences: [
          { de: 'Der Löffel liegt direkt neben dem Teller.', en: 'The spoon lies right next to the plate.' },
          { de: 'Für die Suppe brauche ich einen Löffel.', en: 'For the soup I need a spoon.' },
        ],
      },
      {
        id: 'teppich', article: 'der', word: 'Teppich', plural: 'die Teppiche',
        english: 'Rug / Carpet', urdu: 'Qaleen', x: 45.5, y: 92.0, box: [20.5, 70.5, 81.0, 99.5],
        mnemonic: 'The large woven blue geometric rug anchors the entire living room: "der Teppich" (-ich ending!).',
        sentences: [
          { de: 'Der blaue Teppich liegt unter dem Tisch.', en: 'The blue rug lies under the table.' },
          { de: 'Der Teppich macht das Wohnzimmer gemütlich.', en: 'The rug makes the living room cozy.' },
        ],
      },
      {
        id: 'ball', article: 'der', word: 'Ball', plural: 'die Bälle',
        english: 'Ball', urdu: 'Ball / Gend', x: 77.2, y: 83.5, box: [74.5, 78.6, 80.0, 88.6],
        mnemonic: 'A blue-and-white soccer ball rests right next to the dog’s paws: "der Ball".',
        sentences: [
          { de: 'Der Ball liegt direkt neben dem Hund.', en: 'The ball lies right next to the dog.' },
          { de: 'Im Park spielen wir gern mit dem Ball.', en: 'In the park we like playing with the ball.' },
        ],
      },
      {
        id: 'hund', article: 'der', word: 'Hund', plural: 'die Hunde',
        english: 'Dog', urdu: 'Kutta', x: 88.0, y: 81.5, box: [79.0, 72.5, 98.5, 89.8],
        mnemonic: 'The King’s loyal golden retriever relaxes peacefully on the warm wooden floor: "der Hund".',
        sentences: [
          { de: 'Der Hund ruht friedlich auf dem Holzboden.', en: 'The dog rests peacefully on the wooden floor.' },
          { de: 'Mein Hund liebt lange Spaziergänge.', en: 'My dog loves long walks.' },
        ],
      },
      {
        id: 'schrank', article: 'der', word: 'Schrank', plural: 'die Schränke',
        english: 'Cabinet / Bookshelf', urdu: 'Almaari', x: 94.0, y: 48.0, box: [87.4, 20.0, 100.0, 77.5],
        mnemonic: 'The tall oak cabinet & bookshelf stands proudly against the right wall: "der Schrank".',
        sentences: [
          { de: 'Der Schrank rechts ist aus massivem Holz.', en: 'The cabinet on the right is made of solid wood.' },
          { de: 'Im Schrank stehen viele Bücher und Schalen.', en: 'In the cabinet are many books and bowls.' },
        ],
      },
      {
        id: 'vogel', article: 'der', word: 'Vogel', plural: 'die Vögel',
        english: 'Bird', urdu: 'Parinda', x: 76.6, y: 45.2, box: [74.8, 42.5, 78.6, 48.0],
        mnemonic: 'A bright blue bird perches right on the sunlit balcony rail: "der Vogel" (-el ending!).',
        sentences: [
          { de: 'Der blaue Vogel sitzt auf dem Geländer.', en: 'The blue bird sits on the railing.' },
          { de: 'Hörst du, wie schön der Vogel singt?', en: 'Do you hear how beautifully the bird sings?' },
        ],
      },
      {
        id: 'balkon', article: 'der', word: 'Balkon', plural: 'die Balkone',
        english: 'Balcony', urdu: 'Balcony', x: 72.5, y: 58.0, box: [61.5, 13.0, 81.8, 74.0],
        mnemonic: 'Tall open glass doors lead straight out onto the sunlit balcony: "der Balkon".',
        sentences: [
          { de: 'Der Balkon lässt viel Sonnenlicht herein.', en: 'The balcony lets lots of sunlight in.' },
          { de: 'Im Sommer sitzen wir abends auf dem Balkon.', en: 'In summer we sit on the balcony in the evening.' },
        ],
      },
      {
        id: 'baum', article: 'der', word: 'Baum', plural: 'die Bäume',
        english: 'Tree', urdu: 'Darakht', x: 70.2, y: 38.0, box: [66.5, 28.0, 75.5, 48.5],
        mnemonic: 'A lush green tree rises right outside the balcony railing: "der Baum".',
        sentences: [
          { de: 'Der grüne Baum wächst direkt vor dem Balkon.', en: 'The green tree grows right outside the balcony.' },
          { de: 'Im Frühling bekommt der Baum frische Blätter.', en: 'In spring the tree gets fresh leaves.' },
        ],
      },
      {
        id: 'himmel', article: 'der', word: 'Himmel', plural: 'die Himmel',
        english: 'Sky', urdu: 'Aasmaan', x: 73.0, y: 23.5, box: [66.5, 16.5, 79.0, 32.0],
        mnemonic: 'Look out through the tall doors — the bright blue sky above the tree is masculine: "der Himmel".',
        sentences: [
          { de: 'Der Himmel ist heute klar und blau.', en: 'The sky is clear and blue today.' },
          { de: 'Weiße Wolken ziehen langsam über den Himmel.', en: 'White clouds drift slowly across the sky.' },
        ],
      },
      {
        id: 'vorhang', article: 'der', word: 'Vorhang', plural: 'die Vorhänge',
        english: 'Curtain', urdu: 'Parda', x: 84.5, y: 34.0, box: [81.0, 8.8, 88.0, 73.8],
        mnemonic: 'Soft linen curtains frame the balcony doors on either side: "der Vorhang".',
        sentences: [
          { de: 'Der helle Vorhang bewegt sich im Wind.', en: 'The light curtain moves in the wind.' },
          { de: 'Abends ziehen wir den Vorhang zu.', en: 'In the evening we draw the curtain closed.' },
        ],
      },
      {
        id: 'boden', article: 'der', word: 'Boden', plural: 'die Böden',
        english: 'Floor', urdu: 'Farsh', x: 18.0, y: 92.5, box: [0.0, 82.0, 35.0, 100.0],
        mnemonic: 'Warm natural oak planks form the living room floor: "der Boden".',
        sentences: [
          { de: 'Der Boden ist aus warmem Eichenholz.', en: 'The floor is made of warm oak wood.' },
          { de: 'Der Hund schläft gern auf dem glatten Boden.', en: 'The dog likes sleeping on the smooth floor.' },
        ],
      },
    ],
  },

  'die-room': {
    id: 'die-room',
    gender: 'die',
    image: 'assets/scenes/die-room.webp',
    badge: 'DIE · Feminine (Rose World)',
    title: 'Die Königin im Café',
    subtitle: '22 real-world feminine (die) objects in one warm golden-hour European café.',
    nouns: [
      {
        id: 'koenigin', article: 'die', word: 'Königin', plural: 'die Königinnen',
        english: 'Queen', urdu: 'Malika', x: 37.5, y: 50.0, box: [28.5, 33.5, 48.5, 99.5],
        mnemonic: 'The smiling Queen wearing a gold tiara rules the Rose DIE café — every object around her takes "die"!',
        sentences: [
          { de: 'Die Königin genießt die Sonne im Café.', en: 'The queen enjoys the sun in the café.' },
          { de: 'Die Königin lächelt warm und freundlich.', en: 'The queen smiles warmly and kindly.' },
        ],
      },
      {
        id: 'tuer', article: 'die', word: 'Tür', plural: 'die Türen',
        english: 'Door', urdu: 'Darwaza', x: 4.5, y: 48.0, box: [0.0, 0.0, 10.0, 92.0],
        mnemonic: 'The tall arched oak-and-glass entrance door opens onto the European street: "die Tür".',
        sentences: [
          { de: 'Die Tür zum Café ist aus hellem Holz.', en: 'The door to the café is made of light wood.' },
          { de: 'Mach bitte die Tür hinter dir zu.', en: 'Please close the door behind you.' },
        ],
      },
      {
        id: 'uhr', article: 'die', word: 'Uhr', plural: 'die Uhren',
        english: 'Clock / Watch', urdu: 'Ghari', x: 23.4, y: 18.5, box: [18.5, 9.5, 28.2, 27.5],
        mnemonic: 'The minimalist brass wall clock ticks quietly on the sunlit café wall: "die Uhr".',
        sentences: [
          { de: 'Die Uhr an der Wand zeigt kurz nach zehn.', en: 'The clock on the wall shows just after ten.' },
          { de: 'Wie viel Uhr ist es jetzt?', en: 'What time is it now?' },
        ],
      },
      {
        id: 'tasche', article: 'die', word: 'Tasche', plural: 'die Taschen',
        english: 'Handbag / Bag', urdu: 'Handbag', x: 17.6, y: 84.5, box: [13.2, 74.5, 22.2, 93.0],
        mnemonic: 'The Queen’s rose leather handbag rests neatly on the parquet floor: "die Tasche" (-e ending!).',
        sentences: [
          { de: 'Die rosa Tasche steht neben dem Stuhl.', en: 'The rose handbag stands next to the chair.' },
          { de: 'Hast du dein Handy in der Tasche?', en: 'Do you have your phone in the bag?' },
        ],
      },
      {
        id: 'lampe', article: 'die', word: 'Lampe', plural: 'die Lampen',
        english: 'Lamp', urdu: 'Lamp', x: 50.0, y: 20.5, box: [45.8, 0.0, 54.4, 29.5],
        mnemonic: 'A glowing ribbed glass pendant lamp hangs right above the Queen’s table: "die Lampe".',
        sentences: [
          { de: 'Die Lampe leuchtet warm über dem Tisch.', en: 'The lamp glows warmly above the table.' },
          { de: 'Abends schalten wir die kleine Lampe ein.', en: 'In the evening we switch on the small lamp.' },
        ],
      },
      {
        id: 'tasse', article: 'die', word: 'Tasse', plural: 'die Tassen',
        english: 'Cup / Teacup', urdu: 'Pyali / Cup', x: 44.2, y: 72.2, box: [41.0, 68.5, 47.4, 76.2],
        mnemonic: 'Coffee is "der Kaffee", but the rose porcelain cup holding it is feminine: "die Tasse"!',
        sentences: [
          { de: 'Die rosa Tasse steht vor der Königin.', en: 'The rose cup stands in front of the queen.' },
          { de: 'Ich bestelle noch eine Tasse Kaffee.', en: 'I am ordering another cup of coffee.' },
        ],
      },
      {
        id: 'zeitung', article: 'die', word: 'Zeitung', plural: 'die Zeitungen',
        english: 'Newspaper', urdu: 'Akhbaar', x: 40.2, y: 78.2, box: [33.0, 73.5, 47.5, 82.8],
        mnemonic: 'Golden Rule: 100% of "-ung" nouns are feminine! The folded newspaper on the marble table is "die Zeitung".',
        sentences: [
          { de: 'Die Zeitung liegt ordentlich gefaltet auf dem Tisch.', en: 'The newspaper lies neatly folded on the table.' },
          { de: 'Morgens lese ich gern die Zeitung im Café.', en: 'In the morning I like reading the newspaper in the café.' },
        ],
      },
      {
        id: 'flasche', article: 'die', word: 'Flasche', plural: 'die Flaschen',
        english: 'Bottle', urdu: 'Botal', x: 48.8, y: 64.5, box: [47.0, 54.5, 50.8, 74.2],
        mnemonic: 'A clear glass water bottle stands tall in the middle of the marble table: "die Flasche".',
        sentences: [
          { de: 'Die Flasche Wasser steht mitten auf dem Tisch.', en: 'The bottle of water stands in the middle of the table.' },
          { de: 'Eine Flasche Mineralwasser, bitte!', en: 'One bottle of mineral water, please!' },
        ],
      },
      {
        id: 'blume', article: 'die', word: 'Blume', plural: 'die Blumen',
        english: 'Flower / Rose', urdu: 'Phool', x: 52.5, y: 62.5, box: [49.8, 55.8, 55.5, 74.5],
        mnemonic: 'A fresh red rose blooms in a small glass vase on the table: "die Blume" (-e ending!).',
        sentences: [
          { de: 'Die rote Blume duftet wunderbar.', en: 'The red flower smells wonderful.' },
          { de: 'Auf jedem Tisch steht eine frische Blume.', en: 'A fresh flower stands on every table.' },
        ],
      },
      {
        id: 'torte', article: 'die', word: 'Torte', plural: 'die Torten',
        english: 'Layer cake', urdu: 'Cream cake', x: 54.0, y: 75.5, box: [49.5, 70.8, 58.2, 80.5],
        mnemonic: 'A delicious berry cream layer cake rests on a small porcelain plate: "die Torte".',
        sentences: [
          { de: 'Die Torte mit Beeren sieht köstlich aus.', en: 'The berry layer cake looks delicious.' },
          { de: 'Zum Kaffee nehme ich ein Stück Torte.', en: 'With coffee I will have a slice of layer cake.' },
        ],
      },
      {
        id: 'gabel', article: 'die', word: 'Gabel', plural: 'die Gabeln',
        english: 'Fork', urdu: 'Kaanta', x: 59.8, y: 79.5, box: [56.5, 76.8, 63.8, 82.8],
        mnemonic: 'A silver dessert fork rests right beside the cake plate: "die Gabel".',
        sentences: [
          { de: 'Die Gabel liegt neben dem Kuchenteller.', en: 'The fork lies next to the cake plate.' },
          { de: 'Ich esse die Torte mit der kleinen Gabel.', en: 'I eat the cake with the small fork.' },
        ],
      },
      {
        id: 'schuessel', article: 'die', word: 'Schüssel', plural: 'die Schüsseln',
        english: 'Bowl', urdu: 'Pyala / Bowl', x: 57.8, y: 71.2, box: [54.2, 68.2, 61.5, 74.5],
        mnemonic: 'A cream ceramic bowl holds fresh fruit on the table: "die Schüssel".',
        sentences: [
          { de: 'Die Schüssel ist mit frischem Obst gefüllt.', en: 'The bowl is filled with fresh fruit.' },
          { de: 'Stell bitte die Schüssel auf den Tisch.', en: 'Please put the bowl on the table.' },
        ],
      },
      {
        id: 'banane', article: 'die', word: 'Banane', plural: 'die Bananen',
        english: 'Banana', urdu: 'Kela', x: 56.0, y: 66.5, box: [54.4, 62.5, 58.2, 70.2],
        mnemonic: 'Bright yellow bananas rise out of the fruit bowl: "die Banane" (-e ending!).',
        sentences: [
          { de: 'Die gelbe Banane liegt in der Obstschüssel.', en: 'The yellow banana lies in the fruit bowl.' },
          { de: 'Nach dem Sport esse ich gern eine Banane.', en: 'After sports I like eating a banana.' },
        ],
      },
      {
        id: 'orange', article: 'die', word: 'Orange', plural: 'die Orangen',
        english: 'Orange', urdu: 'Maalta / Orange', x: 59.2, y: 68.0, box: [57.4, 65.5, 61.2, 70.8],
        mnemonic: 'A juicy orange sits right beside the bananas: "die Orange" (-e ending!).',
        sentences: [
          { de: 'Die Orange ist süß und voller Vitamin C.', en: 'The orange is sweet and full of vitamin C.' },
          { de: 'Frisch gepresste Orangen schmecken am besten.', en: 'Freshly squeezed oranges taste best.' },
        ],
      },
      {
        id: 'kerze', article: 'die', word: 'Kerze', plural: 'die Kerzen',
        english: 'Candle', urdu: 'Mombatti', x: 63.2, y: 71.5, box: [60.6, 65.0, 66.0, 77.2],
        mnemonic: 'A softly glowing wax candle burns in a brass dish on the table: "die Kerze".',
        sentences: [
          { de: 'Die Kerze brennt ruhig auf dem Marmortisch.', en: 'The candle burns calmly on the marble table.' },
          { de: 'Kerzenlicht macht das Café besonders gemütlich.', en: 'Candlelight makes the café especially cozy.' },
        ],
      },
      {
        id: 'brille', article: 'die', word: 'Brille', plural: 'die Brillen',
        english: 'Glasses', urdu: 'Ainak', x: 63.8, y: 78.5, box: [60.5, 75.8, 67.4, 81.2],
        mnemonic: 'Delicate gold reading glasses rest right in front of the candle: "die Brille".',
        sentences: [
          { de: 'Die Brille liegt vorn auf dem Tisch.', en: 'The glasses lie at the front of the table.' },
          { de: 'Zum Zeitunglesen brauche ich meine Brille.', en: 'To read the newspaper I need my glasses.' },
        ],
      },
      {
        id: 'katze', article: 'die', word: 'Katze', plural: 'die Katzen',
        english: 'Cat', urdu: 'Billi', x: 71.0, y: 62.5, box: [66.0, 58.5, 76.2, 66.5],
        mnemonic: 'A cozy ginger cat naps peacefully on the velvet window bench: "die Katze".',
        sentences: [
          { de: 'Die Katze schläft gemütlich auf der Bank.', en: 'The cat sleeps cozily on the bench.' },
          { de: 'Unsere Katze liebt warme Sonnenplätze.', en: 'Our cat loves warm sunny spots.' },
        ],
      },
      {
        id: 'sonne', article: 'die', word: 'Sonne', plural: 'die Sonnen',
        english: 'Sun', urdu: 'Sooraj', x: 79.5, y: 44.5, box: [74.0, 38.0, 84.5, 51.0],
        mnemonic: 'In German the Sun is feminine! Watch it glow warmly through the arched window: "die Sonne".',
        sentences: [
          { de: 'Die Sonne scheint golden durch das Fenster.', en: 'The sun shines golden through the window.' },
          { de: 'Heute genießen wir die warme Abendsonne.', en: 'Today we enjoy the warm evening sun.' },
        ],
      },
      {
        id: 'wolke', article: 'die', word: 'Wolke', plural: 'die Wolken',
        english: 'Cloud', urdu: 'Baadal', x: 76.5, y: 31.0, box: [64.0, 12.0, 84.8, 42.0],
        mnemonic: 'Soft golden-lit clouds float outside the arched café window: "die Wolke".',
        sentences: [
          { de: 'Die weiße Wolke zieht langsam über den Himmel.', en: 'The white cloud drifts slowly across the sky.' },
          { de: 'Hinter der Wolke leuchtet die Sonne.', en: 'Behind the cloud shines the sun.' },
        ],
      },
      {
        id: 'kanne', article: 'die', word: 'Kanne', plural: 'die Kannen',
        english: 'Teapot / Jug', urdu: 'Chai-daan', x: 88.0, y: 55.2, box: [84.2, 50.2, 92.2, 59.8],
        mnemonic: 'A sleek cream ceramic teapot sits ready on the marble café counter: "die Kanne".',
        sentences: [
          { de: 'Die Kanne steht bereit auf der Theke.', en: 'The teapot stands ready on the counter.' },
          { de: 'Wir bestellen eine ganze Kanne Kräutertee.', en: 'We are ordering a whole pot of herbal tea.' },
        ],
      },
      {
        id: 'kueche', article: 'die', word: 'Küche', plural: 'die Küchen',
        english: 'Kitchen / Espresso Bar', urdu: 'Bawarchi-khana', x: 92.0, y: 46.5, box: [76.0, 38.0, 100.0, 99.5],
        mnemonic: 'The shining espresso bar & café kitchen anchors the right side: "die Küche".',
        sentences: [
          { de: 'Aus der Küche duftet es nach frischem Espresso.', en: 'Fresh espresso aroma comes from the kitchen.' },
          { de: 'Die Küche im Café ist blitzsauber.', en: 'The kitchen in the café is spotless.' },
        ],
      },
      {
        id: 'wand', article: 'die', word: 'Wand', plural: 'die Wände',
        english: 'Wall', urdu: 'Deewar', x: 14.5, y: 36.0, box: [9.5, 0.0, 35.0, 58.0],
        mnemonic: 'Warm textured cream plaster walls wrap the Queen’s café: "die Wand".',
        sentences: [
          { de: 'An der Wand hängt eine goldene Uhr.', en: 'A golden clock hangs on the wall.' },
          { de: 'Die Wand strahlt im warmen Sonnenlicht.', en: 'The wall glows in the warm sunlight.' },
        ],
      },
    ],
  },

  'das-room': {
    id: 'das-room',
    gender: 'das',
    image: 'assets/scenes/das-room.webp',
    badge: 'DAS · Neuter (Emerald World)',
    title: 'Das Kind im Studio',
    subtitle: '20 real-world neuter (das) objects in one sunlit Scandinavian studio bedroom.',
    nouns: [
      {
        id: 'kind', article: 'das', word: 'Kind', plural: 'die Kinder',
        english: 'Child', urdu: 'Bacha', x: 56.5, y: 52.0, box: [50.8, 44.5, 62.0, 86.5],
        mnemonic: 'The cheerful Child rules the Emerald DAS studio — every single object in this room takes "das"!',
        sentences: [
          { de: 'Das Kind liest begeistert ein Buch.', en: 'The child reads a book enthusiastically.' },
          { de: 'Das Kind sitzt ruhig am Schreibtisch.', en: 'The child sits quietly at the desk.' },
        ],
      },
      {
        id: 'bild', article: 'das', word: 'Bild', plural: 'die Bilder',
        english: 'Picture / Painting', urdu: 'Tasveer', x: 12.8, y: 27.5, box: [8.2, 13.5, 17.2, 41.0],
        mnemonic: 'A framed Scandinavian mountain painting hangs above the bed: "das Bild".',
        sentences: [
          { de: 'Das Bild an der Wand zeigt ruhige Berge.', en: 'The painting on the wall shows calm mountains.' },
          { de: 'Das Bild passt perfekt zu den grünen Farben.', en: 'The painting matches the green colors perfectly.' },
        ],
      },
      {
        id: 'regal', article: 'das', word: 'Regal', plural: 'die Regale',
        english: 'Shelf / Bookcase', urdu: 'Shelf', x: 33.2, y: 31.8, box: [22.8, 27.0, 44.0, 37.5],
        mnemonic: 'A floating oak wall shelf holds rows of colorful books above the bed: "das Regal".',
        sentences: [
          { de: 'Das Regal hängt ordentlich über dem Bett.', en: 'The shelf hangs neatly above the bed.' },
          { de: 'Im Regal stehen viele spannende Bücher.', en: 'Many exciting books stand on the shelf.' },
        ],
      },
      {
        id: 'bett', article: 'das', word: 'Bett', plural: 'die Betten',
        english: 'Bed', urdu: 'Bistar', x: 29.0, y: 60.5, box: [7.2, 43.0, 45.8, 75.5],
        mnemonic: 'The cozy oak bed with an emerald knit blanket anchors the left side: "das Bett".',
        sentences: [
          { de: 'Das Bett ist frisch bezogen und weich.', en: 'The bed is freshly made and soft.' },
          { de: 'Abends lese ich noch kurz im Bett.', en: 'In the evening I read briefly in bed.' },
        ],
      },
      {
        id: 'kissen', article: 'das', word: 'Kissen', plural: 'die Kissen',
        english: 'Pillow', urdu: 'Takiya', x: 16.5, y: 52.5, box: [9.5, 45.8, 24.0, 59.2],
        mnemonic: 'Plump crisp white pillows rest against the oak headboard: "das Kissen".',
        sentences: [
          { de: 'Das weiße Kissen ist herrlich weich.', en: 'The white pillow is wonderfully soft.' },
          { de: 'Auf dem Bett liegen drei große Kissen.', en: 'Three big pillows lie on the bed.' },
        ],
      },
      {
        id: 'sofa', article: 'das', word: 'Sofa', plural: 'die Sofas',
        english: 'Sofa', urdu: 'Sofa', x: 10.8, y: 78.5, box: [0.0, 55.5, 22.0, 100.0],
        mnemonic: 'A soft sage-green sofa sits in the foreground corner of the studio: "das Sofa".',
        sentences: [
          { de: 'Das grüne Sofa lädt zum Entspannen ein.', en: 'The green sofa invites you to relax.' },
          { de: 'Wir sitzen gern zusammen auf dem Sofa.', en: 'We like sitting together on the sofa.' },
        ],
      },
      {
        id: 'auto', article: 'das', word: 'Auto', plural: 'die Autos',
        english: 'Car', urdu: 'Gaari', x: 31.0, y: 86.5, box: [27.2, 83.0, 34.8, 90.8],
        mnemonic: 'A glossy emerald toy car rests right on the oak floor: "das Auto".',
        sentences: [
          { de: 'Das grüne Auto steht auf dem Holzboden.', en: 'The green car sits on the wooden floor.' },
          { de: 'Morgen fahren wir mit dem Auto ans Meer.', en: 'Tomorrow we drive by car to the sea.' },
        ],
      },
      {
        id: 'geschenk', article: 'das', word: 'Geschenk', plural: 'die Geschenke',
        english: 'Gift / Present', urdu: 'Tohfa', x: 36.2, y: 82.2, box: [32.5, 77.2, 40.0, 87.5],
        mnemonic: 'A neatly ribbon-wrapped gift box sits right beside the green car: "das Geschenk" (Ge- prefix!).',
        sentences: [
          { de: 'Das Geschenk ist hübsch mit einer Schleife verpackt.', en: 'The gift is nicely wrapped with a ribbon.' },
          { de: 'Vielen Dank für das tolle Geschenk!', en: 'Many thanks for the great gift!' },
        ],
      },
      {
        id: 'buch', article: 'das', word: 'Buch', plural: 'die Bücher',
        english: 'Book', urdu: 'Kitaab', x: 57.5, y: 60.2, box: [53.0, 57.5, 62.2, 62.8],
        mnemonic: 'The Child reads an open hardcover storybook right in the center of the desk: "das Buch".',
        sentences: [
          { de: 'Das Buch liegt aufgeschlagen auf dem Tisch.', en: 'The book lies open on the table.' },
          { de: 'Ich lese jeden Abend ein interessantes Buch.', en: 'Every evening I read an interesting book.' },
        ],
      },
      {
        id: 'heft', article: 'das', word: 'Heft', plural: 'die Hefte',
        english: 'Notebook', urdu: 'Copy / Register', x: 50.2, y: 61.8, box: [46.6, 59.5, 53.8, 64.2],
        mnemonic: 'A neat spiral notebook waits on the left side of the desk for notes: "das Heft".',
        sentences: [
          { de: 'Das Heft liegt links neben dem Buch.', en: 'The notebook lies left of the book.' },
          { de: 'Ich schreibe neue Wörter in mein Heft.', en: 'I write new words into my notebook.' },
        ],
      },
      {
        id: 'handy', article: 'das', word: 'Handy', plural: 'die Handys',
        english: 'Mobile phone', urdu: 'Mobile', x: 53.8, y: 64.8, box: [51.6, 62.8, 56.2, 66.8],
        mnemonic: 'A sleek black smartphone lies right in front of the notebook: "das Handy".',
        sentences: [
          { de: 'Das Handy liegt griffbereit auf dem Schreibtisch.', en: 'The phone lies within reach on the desk.' },
          { de: 'Auf dem Handy übe ich täglich Deutsch.', en: 'On my phone I practice German daily.' },
        ],
      },
      {
        id: 'tablet', article: 'das', word: 'Tablet', plural: 'die Tablets',
        english: 'Tablet', urdu: 'Tablet', x: 59.2, y: 64.2, box: [55.4, 61.8, 63.4, 66.8],
        mnemonic: 'A slim modern tablet rests right in front of the open book: "das Tablet".',
        sentences: [
          { de: 'Das Tablet hat einen hellen Bildschirm.', en: 'The tablet has a bright screen.' },
          { de: 'Mit dem Tablet kann man super zeichnen.', en: 'With the tablet you can draw great.' },
        ],
      },
      {
        id: 'glas', article: 'das', word: 'Glas', plural: 'die Gläser',
        english: 'Glass', urdu: 'Glass', x: 63.6, y: 58.2, box: [62.0, 55.0, 65.2, 62.2],
        mnemonic: 'A clear glass of fresh water sits right beside the Child’s book: "das Glas".',
        sentences: [
          { de: 'Das Glas ist mit frischem Wasser gefüllt.', en: 'The glass is filled with fresh water.' },
          { de: 'Ich trinke ein Glas kaltes Wasser.', en: 'I am drinking a glass of cold water.' },
        ],
      },
      {
        id: 'brot', article: 'das', word: 'Brot', plural: 'die Brote',
        english: 'Bread', urdu: 'Roti / Bread', x: 67.5, y: 60.2, box: [64.8, 56.8, 70.5, 63.5],
        mnemonic: 'A warm crusty German loaf sits on the oak cutting board: "das Brot".',
        sentences: [
          { de: 'Das frische Brot duftet herrlich.', en: 'The fresh bread smells wonderful.' },
          { de: 'In Deutschland gibt es über dreihundert Sorten Brot.', en: 'In Germany there are over 300 kinds of bread.' },
        ],
      },
      {
        id: 'brett', article: 'das', word: 'Brett', plural: 'die Bretter',
        english: 'Cutting board', urdu: 'Takhta / Board', x: 68.0, y: 63.8, box: [63.0, 60.8, 73.2, 65.6],
        mnemonic: 'A solid wooden cutting board sits underneath the loaf of bread: "das Brett".',
        sentences: [
          { de: 'Das Brett aus Holz liegt rechts auf dem Tisch.', en: 'The wooden board lies on the right of the table.' },
          { de: 'Wir schneiden das Brot auf dem Brett.', en: 'We slice the bread on the board.' },
        ],
      },
      {
        id: 'messer', article: 'das', word: 'Messer', plural: 'die Messer',
        english: 'Knife', urdu: 'Chhuri', x: 71.2, y: 62.2, box: [69.2, 60.0, 73.4, 64.2],
        mnemonic: 'Spoon is "der Löffel", fork is "die Gabel", and the bread knife on the board is neuter: "das Messer"!',
        sentences: [
          { de: 'Das Messer liegt neben dem frischen Brot.', en: 'The knife lies next to the fresh bread.' },
          { de: 'Sei vorsichtig, das Messer ist scharf.', en: 'Be careful, the knife is sharp.' },
        ],
      },
      {
        id: 'fahrrad', article: 'das', word: 'Fahrrad', plural: 'die Fahrräder',
        english: 'Bicycle', urdu: 'Cycle', x: 78.5, y: 61.5, box: [69.0, 45.2, 87.8, 77.5],
        mnemonic: 'A sleek emerald city bicycle stands indoors by the sunny window: "das Fahrrad".',
        sentences: [
          { de: 'Das grüne Fahrrad steht am großen Fenster.', en: 'The green bicycle stands by the big window.' },
          { de: 'Ich fahre jeden Morgen mit dem Fahrrad.', en: 'I ride my bicycle every morning.' },
        ],
      },
      {
        id: 'fenster', article: 'das', word: 'Fenster', plural: 'die Fenster',
        english: 'Window', urdu: 'Khirki', x: 81.8, y: 35.5, box: [70.0, 8.0, 93.0, 74.5],
        mnemonic: 'Door is "die Tür", but the huge sunlit Scandinavian window overlooking green hills is neuter: "das Fenster"!',
        sentences: [
          { de: 'Das große Fenster bietet Blick auf grüne Hügel.', en: 'The big window offers a view of green hills.' },
          { de: 'Öffne bitte das Fenster für frische Luft.', en: 'Please open the window for fresh air.' },
        ],
      },
      {
        id: 'klavier', article: 'das', word: 'Klavier', plural: 'die Klaviere',
        english: 'Piano', urdu: 'Piano', x: 93.8, y: 64.5, box: [86.5, 41.2, 100.0, 89.5],
        mnemonic: 'A warm wooden upright piano stands proudly along the right studio wall: "das Klavier".',
        sentences: [
          { de: 'Das Klavier steht rechts an der Wand.', en: 'The piano stands on the right wall.' },
          { de: 'Das Kind spielt jeden Nachmittag Klavier.', en: 'The child plays piano every afternoon.' },
        ],
      },
      {
        id: 'zimmer', article: 'das', word: 'Zimmer', plural: 'die Zimmer',
        english: 'Room', urdu: 'Kamra', x: 54.5, y: 26.5, box: [46.5, 20.5, 62.0, 48.0],
        mnemonic: 'The entire bright, sunlit Scandinavian room itself is neuter: "das Zimmer".',
        sentences: [
          { de: 'Das Zimmer ist hell, ruhig und modern.', en: 'The room is bright, quiet, and modern.' },
          { de: 'In diesem Zimmer lernt man besonders gut.', en: 'In this room you learn especially well.' },
        ],
      },
    ],
  },
};
