# SWEEP FOUR: THE WORDS AND THE EVENTS (12/13/26)

Ask row 1138 (Paolo 12/13: 'when I mean full sweep, the whole enchilada of the game'); ask row 1126 ('I need you to do a full sweep
of all this AI slop that is annoying me and pissing me off... I tell you so often what's annoying, what's not working now, what's
ugly, and you don't give a shit'); ask row 1000 ('How am I supposed to do this?', the Sausage Maker). My area: road and camp
events, quests and quest lines, the contracts' words, every line a person says, the phone's feed, boss leads and rumours.
Checked against records/BOHEMIA_HIS_STANDING_SCREEN_LAWS_12_12_26.md (17 laws). PATROL ONE's scorecard read first and not
repeated (its F6, the Sausage Maker's how, and N11, 'Anarchists pays us', were HANDED with no lane on them: I take both).
LEDGER ONE's record has not landed yet.

## IN PLAIN WORDS

The writing itself is mostly good: the road's people, the board's people and the feed sound like people. The slop is in the
plumbing around the words:

1. The Sausage Maker still never says how to bag the meat.
2. When a stranger on the road answers you, more than half the answers (128 of 241) are a narrator's sentence printed under the stranger's own
   name on your phone: 'A WOMAN WITH TWO JUGS: She runs on into the dark.' 'A CROW ON A BODY: The crow goes back to work.'
   Two of YOUR OWN lines (the cookie, the parade) are said by the wrong person.
3. Eleven of the 23 bosses have no lead at all. No one asks for help, no rumour, no tip, and the clue at his sign is an empty
   card: a face, the word THE FLYER, no words, GOT IT.
4. The feed says the same sentence from four different people in one week, and reposts some word for word.
5. Six road events disagree with themselves (the preacher asks for one battery and you give five; a dog is the one talking).
6. A town boss says 'Anarchists pays us to stay away'.

## HOW I PLAYED (so nobody has to trust me)

- The demo (slices/BOHEMIA_DEMO.html, cut from main 17c06f719) on Playwright Chromium, served the way Pages serves it
  (tools/bohemia_drive_the_demo.js), phone 390x844 upright and 844x390 sideways, touch, real taps on the choices.
- ROAD EVENTS: fired through the game's own door (BohemiaRoadEvents.fire, what the director calls), each card shot, one choice
  tapped with a real finger, the answer read where it lands (the phone's feed: a quiet answer is a post, rule 398(b)). Shots:
  records/target/sweep_four/before_up_E_* and before_side_E_* (1card = the question, 2reply = after the tap, the answer on the phone).
- THE FEED: a new game, the map clock run one in-game week (168 hours, the map's own advance), the phone's feed read every six
  hours: 103 posts, every one in records/target/sweep_four/feed_one_week.txt.
- THE DATA: every word file in my area read line by line or machine-scanned: records/target/BOHEMIA_ROAD_EVENTS.json (85 events,
  241 answers, all read), BOHEMIA_QUEST_LINES.json (the Sausage Maker, 16 beats, all read), BOHEMIA_BOARD_SHELF.json and the job
  file's board people (154 contracts, all read), bb/boss_act_one.json (23 boss leads, all read), BOHEMIA_RAIN_RAFT.json (the
  lake), bb/leaders.json, bb/feed_kinds.json and feed_world.json (scanned), and 27 files in all (5,137 lines) for slop words,
  copy-paste repeats and Spanish in the player's own mouth.
- The Sausage Maker's 'how' was checked in the code that does it (slices/bohemia_carcass.js), then by play after the fix.

## RANKED, WORST FIRST (how often he meets it x how angry it makes him)

| # | what | where | proof | who |
|---|---|---|---|---|
| W1 | THE SAUSAGE MAKER NEVER SAYS HOW TO BAG THE MEAT. Wendell: 'Bag them and bring me the meat inside a day.' The phone's MAIN step: 'Win a fight against people, bag the meat, and sell it to Wendell inside a day.' Nothing says HOW. What the game does: after a won fight against people the dead lie in one bundle under a tarp beside the fight; a tap on it walks the crew there and bags them in an hour, one sack for about every man, into the bag, and the sack turns in about a day. Nobody in the game ever says so. His exact words, row 1000: 'How am I supposed to do this?' | records/target/BOHEMIA_QUEST_LINES.json beats offer.says, first_sale.step and .waits, more.step, fresher.step; slices/bohemia_carcass.js fightHome (the tarp) and take (the hour, the sacks) | records/target/patrol_one/side_T_Mob_smith.jpg (Wendell's card, day 52) | MINE |
| W2 | THE ROAD'S ANSWERS COME OUT OF THE WRONG MOUTH. A quiet answer goes on the phone as 'NAME: words', NAME being the stranger who stopped you. 128 of the 241 answers are a narrator's sentence about the stranger or about you, so the stranger narrates himself: 'A WOMAN WITH TWO JUGS: She runs on into the dark.' 'THE MAN WHO CHANGES THEM: He takes ten and walks back to his pole.' 'A MAN IN A POLO SHIRT: He calls after you that the offer ends today.' 'A CROW ON A BODY: The crow goes back to work.' 11 more hide a second person, or a stage note, inside the first one's mouth with a stage note in brackets: 'DOÑA LUPE: (Lupe's cousin, out of breath) You got my truck back'. HIS OWN two lines are in the wrong mouth: 'That stranger was lost before you guys came and saved the day. What do you want, a fucking cookie?' is said by the sick man himself; 'What, you want a fucking parade?' by the girl in the drain, a bracket naming the neighbour. Law 8: text comes from a mouth. He meets it on every road event. | records/target/BOHEMIA_ROAD_EVENTS.json every fx.say; slices/bohemia_road_events.js chose() and the fight's end post (the 'NAME: ' prefix) | records/target/sweep_four/before_up_E_the_water_thief_2reply.jpg and before_side_E_the_water_thief_2reply.jpg (the phone: 'A WOMAN WITH TWO JUGS: She runs on into the dark.'), before_up_E_the_last_canteen_2reply.jpg | MINE |
| W3 | ELEVEN BOSSES HAVE NO LEAD. THE BARBER, THE INK, THE DOGS, THE WARD, THE CISTERN, THE SMITH, THE MIDWIFE, THE SOIL, THE SEED, THE VAT and THE COLD: no one asks for help, no rumour on the feed, an empty tip, and the clue at his sign is an empty card: one of his men's face, a heading (THE FLYER, THE WALL, THE RADIO...), no words, one button, GOT IT. Rule 623(c): 'the boss's lead stays the reason'. Rule 243: a boss is found by a sign. Half the bosses are found by a sign that says nothing. | records/target/bb/boss_act_one.json bosses[12..22] lead.thing.says '', rumour null, tip ''; slices/bohemia_bosses.js thing() draws text: T.says or '' | by data and the code that draws it | MINE (the words only; BOSSES TEN keeps the fights, boards and lairs) |
| W4 | THE FEED SAYS THE SAME SENTENCE FROM FOUR PEOPLE. One week, 103 posts: 'heard the X are on Y coming our way. probably nothing. bring the kids in anyway.' from 4 different accounts; 'a line of X crossing the boulevard at sundown. thirty, maybe more. in a hurry.' from 3; 'X moving near Y. if you're out past dark, don't be.' from 3; and 3 posts reposted word for word by the same account. A real feed never does this; it is the bot tell. CAUSE: a party sighting has 6 sentences and the rotation only skips the last 2 used; the word-for-word memory is 40 posts, under half a week. | engine/bohemia_feedstream.js publish (lastVariant hold = min(2, n-1)); records/target/bb/feed_kinds.json pace.no_repeat 40, kinds party_seen (6 sentences) | records/target/sweep_four/feed_one_week.txt | MINE (the rotation and the memory; FEED's rows keep their words) |
| W5 | SIX ROAD EVENTS DISAGREE WITH THEMSELVES. (a) THE PREACHER asks 'give one battery to the Church' and the choice is 'Give five.' (b) THE LAST CANTEEN: Desi says 'I'm going to break RAUL's face unless you solve this shit right now.' and never says why (it is the water); after you split the water he says 'The cans stay full another day.' (c) THE THREE O'CLOCK BELL: 'so when I can, I burden this duty' is broken English (rule 552), and his answers talk about 'thirty-one doors' and 'tonight's street' that nobody set up. (d) A THREE-LEGGED DOG is the one talking ('Chato smells water... Two batteries and he finds you a cistern'): the dog's owner is. (e) THE CARTEL CHECKPOINT says 'pay the tax' and the choice says 'Pay the tenth.' (f) THE PLASMA VAN: '{man} there looks healthy. He'll be up' when the man picked is ROSA or LUZ. | BOHEMIA_ROAD_EVENTS.json ev_the_preacher, ev_the_last_canteen, ev_the_three_oclock_bell, ev_the_dog, ev_the_cartel_checkpoint, ev_the_plasma_van | records/target/sweep_four/before_up_E_the_last_canteen_1card.jpg, before_up_E_the_three_oclock_bell_1card.jpg, before_up_E_the_dog_1card.jpg, before_side_E_the_preacher_1card.jpg | MINE |
| W6 | A TOWN BOSS SAYS 'Anarchists pays us to stay away.' (PATROL N11). {other} is a faction's name, and most of them are plural (Anarchists, Blues, Reds, Trades, Caravans, Remnants, Volunteers), but the leaders' lines put a singular verb after it: '{other} pays us', '{other} stuffs its fucking face', '{other} was soft', '{other} ran on the debt'. | records/target/bb/leaders.json (the leader's own line at his board, the bar's line) | records/target/patrol_one/up_T_Blues_board.jpg | MINE |
| W7 | THE LAKE RAFT'S ANSWERS, SAME AS W2: 'LALO: Lalo pushes him off with the pole and doesn't say anything.' and '{man}... slams him into the rack' (him for a woman). | records/target/BOHEMIA_RAIN_RAFT.json events | by data | MINE if it posts through the road's door, else HANDED |
| W8 | SMALL ONES. (a) THE HUNGRY KID offers 'I know how to shine and clean some of your equipment' and no choice takes him up on it: it is HIS OWN line (rule 458(a), kept exactly), so it stays; the choice that would use it needs a gear-cleaning effect the road does not have (HANDED to EVENTS). (b) The feed's 'messaged you.' reply stood alone once in the week (its request post had scrolled off). (c) His own company's page posted 'One heavies out of the crusher yard. keeping clear.' once (a count and a plural, a lower-case sentence on a sentence-case page): its writer was not found in one pass. | feed_kinds.json replies; the company page | feed_one_week.txt minute 1860, 7381 | NOTED, HANDED |

## CHECKED AND FINE (so nobody re-checks it)

- THE PLAYER NEVER SPEAKS SPANGLISH: 0 Spanish words in the player's own choices across the 85 road events, the Sausage Maker's
  16 beats, the lake and the crises.
- SLOP WORDS: tapestry, testament, whisper, echo, delve, realm, journey, resilience, beacon, 'a reminder', 'in a world' and 30
  more: 2 hits in 5,137 lines (both in a designer note, not a line). The slop is the plumbing (W2, W3, W4), not the vocabulary.
- THE BOARD: the 39 shelf contracts and the 115 board people read one by one: short, plain, a person with a want and a price.
  Spot-checked promises: the clinic watch's 'one of my nurses goes home with you' is wired (a nurse moves into his place).
- THE SAUSAGE MAKER'S WRITING apart from the how: morbid realistic, never gore, every no turns the story (R14).
- THE FEED post by post: most read as people (the piano teacher who taught the last ten years for free, the 24 candles, the
  dead credit card at the internet cafe). EVENTS ONE's 24 event fights still match their words.
- THE 12 BOSSES WITH A LEAD (THE POT to THE LENS): each has an asker, a clue that says where, a rumour and a tip.

## HANDED

- EVENTS (W8a): the hungry kid's offer to clean the gear (his line) wants a choice with a gear-cleaning effect.
- FEED (W8b, W8c): a reply whose request has scrolled off the phone; the company page's 'One heavies' post.
- PATROL ONE fixed F6's first step and N11's one line in parallel (12/13m); this sweep kept their words and did the rest (W1, W6).
- BOSSES TEN: the fight tip ('tip', shown on the boss's fight card) of THE BARBER to THE COLD is still empty; their clue and rumour are written here.

## THE FIXES

### BUILD 12/13x - EVERY LINE HAS ITS MOUTH (W1, W2, W3, W4, W5, W6, W7)

TAB: the MAP (the road's people, the phone's feed, the boss clues) and RUN (Wendell on the Mob's stew row, the phone's MAIN step).

- W1 THE SAUSAGE MAKER SAYS HOW. PATROL ONE fixed the first step and Wendell's wait in parallel (BUILD 12/13m, 'tap the bundle they
  leave on the map'); this build kept their words and finished the rest in the same word, 'bundle': Wendell's offer ('Every fight leaves
  a bundle of bodies under a tarp. Bag it, an hour's work. Bring me the sacks inside a day.'), the three-sacks step and wait ('Two dead
  make about one sack; tap every bundle you leave on the map'), the six-hours step and wait ('Fight near the Mob, tap the bundle on the
  map, and walk straight to his stall'). PROVEN BY PLAY at 390x844: a road fight won against three, the bundle lay on the map beside it,
  ONE REAL TAP on it, an hour went by, 2 sacks of 37 kg went into the bag ('An hour nobody talks about. 2 sacks in the stash.').
  Shots: records/target/sweep_four/after_up_T1_the_tarp_on_the_map.jpg, after_up_T2_tapped_the_sacks_in_the_bag.jpg. The quest's own
  gate shows the new step on the phone's MAIN slot (THE QUEST LINES 19/0, Q7f).
- W2 THE ANSWER HAS ITS MOUTH. The road's data says who says each answer: 128 answers are told by one of HIS OWN men ('by': 'crew'),
  7 by the person the bracket used to name (an overpass man, a Red sergeant, a neighbour on her fence, the convoy boss twice, Lupe's
  cousin, a woman in town); the bracket stage notes are gone (11). His own two lines kept word for word, in the right mouth: 'A WOMAN IN
  TOWN: That stranger was lost before you guys came and saved the day. What do you want, a fucking cookie?' and 'A NEIGHBOUR ON HER
  FENCE: That little girl ran home without even saying thanks. What, you want a fucking parade?'. The engine (slices/bohemia_road_events.js
  __THE_ANSWER_HAS_ITS_MOUTH__, mouthOf): one of his men, never the main man and never the man the line is about, the event's seed picking
  among his three best; read on both doors (the answer's post and the fight's end). Narration that said 'you' now says 'we' where his
  man tells it ('We took the antibiotics...', 'We got out.'). AFTER, by play with real taps: 'RAUL: She runs on into the dark.' upright
  (after_up_E_the_water_thief_2reply.jpg), sideways (after_side_E_the_water_thief_2reply.jpg) and on the 1920x1080 laptop
  (after_wide_E_the_water_thief_2reply.jpg, screen law 17); 'RAUL: Thirty-one doors on his street...' (the bell); '@lupescousin: You got
  my truck back...' after a won fight (after_up_E_the_raid_wagon_4after.jpg); 'A WOMAN IN TOWN: ...cookie?' sideways.
- W3 EVERY BOSS HAS A LEAD. THE BARBER to THE COLD each have a clue one of his men reads at the sign (where he is, what he does to the
  map, how to walk in, 'I marked it.'), with what the sign is ('a toe tag tied to a fence'), and a rumour on the feed from a person in
  the valley, morbid realistic ('Paid the Cold to keep my mother in one of his trailers till the ground softens. Every week he wants
  more. I can't stop paying. I can't bury her either.'). Still no asker (their rows stay quiet). Their fight tips are BOSSES TEN's (the
  fight card): HANDED. PROVEN BY DATA AND THE CODE THAT DRAWS IT (slices/bohemia_bosses.js thing() draws T.says): I could not raise the
  clue card on demand on the demo in three tries (the card waits for the sign walk), so there is no shot of it; the rotation gate
  THE BARBER CHANGES THE MAP (quarantined, 600 s) is re-aimed to want the clue instead of an empty card.
- W4 THE FEED DOES NOT REPEAT ITSELF IN A WEEK. engine/bohemia_feedstream.js: a kind runs through all but two of its sentences before
  one comes back (it only skipped the last two); FEED's rows: the word-for-word memory holds 120 posts (a week measured at 103); WORDS'
  bank: a party sighting has 16 sentences (10 new: 'watched {faction} carry something long down {road}, wrapped in a tarp. four of them
  on it. heavy.'). The file rebuilt by its own tool (tools/bohemia_feed_build.py --check same).
- W5 SIX EVENTS AGREE WITH THEMSELVES: the preacher asks for five; Desi says 'Somebody drank from the water cans last night, and RAUL is
  the only one of us who isn't thirsty. Sort this shit out right now, boss, or I break RAUL's face.'; the bell: 'So many people died in
  the crash with nobody to send them off. Every night at three I ring for one street. Tonight it is this one.'; A MAN WITH A THREE-LEGGED
  DOG talks; 'Pay the tax.'; the plasma van says no 'he'. Shots: after_up_E_the_last_canteen_1card.jpg, after_up_E_the_three_oclock_bell_*,
  after_up_E_the_dog_*, after_side_E_the_preacher_*.
- W6 THE LEADERS' GRAMMAR: PATROL ONE fixed 'pays us' (12/13m, kept); this build fixed the other three ('stuffs its fucking face', 'is
  done', 'was soft').
- W7 THE LAKE: its narration posts on his company's own page (his crew's voice), so the mouth was right; the one 'him' for {man} is gone.
- W9 (from LEDGER ONE's list, row 707, his vote 11/22: 'you keep referring to saying it pays. What do you mean it pays? Who's paying'):
  19 contract lines still said 'it pays {pay} batteries' (17 board people in records/target/BOHEMIA_JOB_KINDS.json, 2 shelf people in
  records/target/BOHEMIA_BOARD_SHELF.json). Each client now says who pays: 'Bring me his red ring and I pay {pay} batteries.' THE OLD
  WORDS SHRINK's list frozen again from the game, pin 63 -> 51 (it can only go down). Note: BOARD_SHELF.json is baked from questbook
  designs by tools/bohemia_run2_board_shelf.py; a re-bake would bring the two 'it pays' back from the designs (HANDED: whoever re-bakes).
- Three of this build's new answers failed THE OLD WORDS SHRINK's grammar (a sentence with no verb, a colon) and were rewritten whole
  ('His street has thirty-one doors.', 'Inside there are forty thousand in twenties...', 'We sit four quiet hours on the pump.'); the
  bell's shot shows the first wording.

GATE: THE WORDS AND THE EVENTS (gates/the_words_and_the_events_gate.js, registered) 13/0: Q the how and the sack math, M the mouths (135
of 241 named, no bracket) and the engine on both doors, E the six events, B all 23 bosses a clue and a rumour, F the feed's rotation,
memory and build, L the leaders' grammar, P planted mouths out and an empty clue go red, D on the demo a real tap puts 'RAUL: She runs on
into the dark.' on the phone. Re-aimed: THE NEXT THREE CHANGE THE MAP T1 and T2 (a quiet boss has a rumour and a clue now).
PRE-PUSH: DEMO BUILD 25/0, PAGES PUBLISH 31/0, THE OLD WORDS SHRINK 5/0, THE QUEST LINES 19/0, PATROL ONE (data) 8/0, AN EVENT'S FIGHT 10/0, DIALOGUE CATALOGUE
63/0, ASK HAS A MOUTH 29/0. Red and the same on untouched main (checked in a clean copy of main): LANGUAGE 105/2 (the settlement
screen's dial; the feed's twins frozen at 171, main has 183), EVERY BOSS HIS OWN MOUTH 13/1 (M7 the tracker's size), FEED STREAM 17/2
(B2, B3), WHO SAYS THIS 8/1 (the walked city's face), THE FEED IS ALIVE 29/2 (C5b, posts from handles not in the file).
