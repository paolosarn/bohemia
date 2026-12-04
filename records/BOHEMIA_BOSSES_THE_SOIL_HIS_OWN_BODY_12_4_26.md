# BOSSES, 12/4/26: THE SOIL IN HIS OWN BODY, AND THE LADDER IS ONE LADDER (BOSSES TWO; rules 480(b), 482, 337, 495(b), 499(h), 510), BUILD 12/4a

The 11/29 record's NEXT 1 (records/BOHEMIA_BOSSES_THE_SOIL_11_29_26.md): 'HIS BODY: NOT MADE THIS ROUND... he fights in his kind's
body and his card shows a tradesman's face from the crowd (person_trades_1) as a stand-in. FIRST THING NEXT ROUND.' Rule 482(a) and
480(b): improve what is in the game before adding: the 20th boss was in the game without his own man. Now he has one.

## WHAT HE IS NOW (tools/bohemia_bosses_the_soil_body_12_4_26.py)
THE MAN WHO KEEPS THE GREENS, made the way bosses 16 to 18 were (CHARACTER's barber and wardrobe, DIRECTION's master rig, COMBAT's
poses and clips, RUN TWO's render and faces, BOSSES 4's pack), nothing added to the wardrobe:
- a heavy older man, grey comb-over, GREY WRAPAROUNDS, a BONE MOCK-NECK under an OLIVE VEST, WIDE PLEATED storm-grey trousers, WHITE
  golf shoes, a leather belt;
- his own pieces, modelled on his body: THE SEVEN IRON in his fist (black rubber grip, chrome shaft, hosel, the iron's blade with its
  face grooves and rust; drawn half again bigger than a real 7.5 x 4.5 cm head so it reads at a fight's size), THE PIN across his back
  (the top half of the seventh green's flagstick in yellow and white bands, the red flag past his right shoulder, its strap across his
  chest), A WHITE GOLF TOWEL with a green stripe on his belt by its brass grommet.
- TRIED AND THROWN OUT, measured: the tan QUILTED VEST first. The wardrobe's own contrast rule read the bone mock-neck as one with it
  (154 against 118 of 255) and cut the shirt in storm grey, so the whole man was grey and tan. The olive vest keeps the light shirt
  (and it is green, for the greens).
- On the fight's sheet (slices/fight_rig/boss_soil_0.webp, kind 'boss', own_kit, THE SMITH's cell faction_trades, 307 KB, its atlas
  packed by the demo cut), his face on the bosses' strip after THE SMITH (faces_bosses.webp) and in PORTRAIT's manifest so it talks on
  the mouth cards. His row (records/target/bb/boss_act_one.json) now names boss_soil_0, so his meet card's face and the man on the board
  are him. Never purple: 0.0% (the Amalgamation's alone).
- THE ONE KIT (rule 495(b), shared logic lives once): tools/bohemia_bosses_piece_kit.py holds the piece helpers every boss tool used
  to re-state inside its own boss_pieces (solid, weighted, torso_w, paint, box, cyl, ball, pipe, hand, torso_ring, noise, hip, and a new
  back()). THE SOIL is the first built with it; the older tools keep their copies because their pictures already ship and are not re-run.
- Time: model and eight stills 44 s; street and fight passes 2 min 46 s on this box.

## RULE 510 (12/4): ONE ACT, SO THE LADDER IS ONE LADDER
- THE SOIL's rows carried 'act': 2 (boss_act_one.json and WORLD TWO's boss_map.json row 20, written by this lane 11/29). Nothing read it;
  it is gone, and both notes say the ladder is one ladder. The ladder's own file (records/BOHEMIA_THE_BOSS_LADDER_v7_8_7_26.md and its
  generated data) is his and keeps its act columns as history; the boss ladder gate reads those, untouched.
- THE MIDWIFE's card told the player 'THE FIRST ONE CLOSES ACT ONE IF SOMEBODY SPEAKS FOR YOU.' There is no act to close. The sentence
  is cut (rule 466(c), do less; nothing rewritten, rule 454(a)): her card says 'DELIVER: BESIDE A HOUSE WHERE A BIRTH IS COMING, ONCE A
  DAY.' The mechanism stays as it was (BohemiaBosses.actOne(), 'bohemia:act-one-closes', the vouch): nothing listens to it, and what it
  becomes inside the nation game is DYNASTY's fold (Grok ASK 51: 'no page should treat the three acts as still active').
- Bosses 21 and up were act two's in the ladder's file. They are simply the next bosses of the one act, in the ladder's order.

## THE GATES (each in the foreground)
- THE SOIL 12/0 (about 6 min): new H1 HIS OWN BODY: his row's look is his own model (kind boss, own kit), his face on the bosses' strip
  and in the portraits, and the boss on the walked board wears it (the whole-ladder walk now records R.himLook, the body the boss on the
  board wears); P6 planted: the crowd stand-in on his row turns it red. D1, W1, V1, R1, B1 unchanged and green.
- EVERY BOSS HOLDS ITS FRAMES 13/0. DEMO BUILD 25/0 (the demo re-cut, stamp DEMO - BUILD 12/4a). THE SHEETS ARE PACKED 4/0.
  EVERY SPEAKER HAS A FACE 10/0. ONE SKIN, ONE PERSON 15/0.
- RED BEFORE THIS ROUND, NOT MINE TO LOOSEN, ONE MORE FACE IN IT: THE FACE IS THE BODY'S FACE ('STARRED boss_x has a person in
  CHARACTER's file': 18 bosses red on main, 19 with THE SOIL) and WHO THE FACE IS ('every face PORTRAIT shipped has an entry': the same
  bosses). The cause, measured: every boss face goes into PORTRAIT's crew manifest through BOSSES' pack (tools/bohemia_bosses_the_three_men.py
  pack, since 11/2) so it talks on the mouth cards, but the boss faces come from RUN TWO's barber render, not the starred-head pipe the
  portrait gate reads (tools/bohemia_portrait_the_face_is_the_bodys_face.py --render/--masks work on crew and faction groups only: no
  person in BOHEMIA_ONE_SKIN.json, no entry in THE_SKIN_OF_RECORD, no mask_128.png). The root fix is one: the boss pack writes each boss
  into CHARACTER's one-skin file (the roll's tone and rig skin) and renders his mask through the head tool. It is PORTRAIT's pipe (no lane
  open); written here so whoever opens it fixes 19 at once. NO FACE FROM A BODY's 8 reds are the town's people, not bosses.

## FOR EYES
His VOTE card plays him turning, walking, swinging the iron and taking a hit, his face talking, his place before and after. On the
phone: the MAP after THE MIDWIFE, his flyer on a sprinkler head; his fight shows the man with the flag on his back.

[bb Battle Brothers tells a champion or a legendary place's master apart by named gear with a unique look (reference/library/grok/
GROK_NAMED_LEGENDARY_ITEM_RULES_2026_10_24.md: 'named items... rare items with unique looks'); THE SOIL's named Seven Iron is in his
fist on the board, the prize you take off him is the thing you saw him swing]
[analog horror: the pin's red flag is the only red on him, the flag men used to aim at, carried on his back like a standard]
