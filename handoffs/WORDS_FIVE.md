# WORDS FIVE -- the handoff block (written only by this lane, newest first)
# A fresh lane opened by the coordinator 12/6 on Paolo's words (VAMILY rules 539, 552(e), 553; ask rows 960, 974, 976). On VAMILY: pull main,
# re-read CLAUDE.md and the VAMILY front page (rules 454, 465, 467, 480, 482, 495, 510 to 512, 526, 537(c), 539, 552, 553, 556), then
# continue from the newest block below.
# WHAT THIS LANE OWNS (552(e)): the words of the towns, the shops and stalls, the crew screen, the phone and the help. Whole English, people
# curse where a real person would, no riddles, no shorthand, Spanglish rare and never in the player's mouth. WORDS FOUR has the fight, the
# map, the road and the jobs (the board's job givers and OFFERS too); QUEST LINES TWO has the quests.
# THE VOICE TO FOLLOW: laws/BOHEMIA_LAW_THE_VOICE_11_17_26.md (his own lines first) and this lane's record
# records/BOHEMIA_WORDS_FIVE_THE_TOWN_VOICE_12_6_26.md (rule 556: the research and the eight rules of the town voice).

WORDS FIVE (words-five-01gkdyus): 12/6 LATEST -- BUILD 12/6zze - THE TOWN TALKS LIKE PEOPLE, BUILT, NOT YET SEEN (rules 539, 552, 553, 556, 537(c); VOTE words-five-the-town-talks-12-6).
WHAT CHANGED (words only, no system touched):
- slices/BOHEMIA_SETTLEMENT_SCREEN.html, 81 strings: the Elder's arrival (his starred line, card 1.7, cut in two so a two-second card reads:
  the town says the first half, the fortress the second), the first-town line, the street's six people (they curse: 5 of 6), the gun stall
  (his shopkeeper line, card 1.14), the smith, the empty shelf, buy/sell/buy-back messages, every weapon's and armour's plain line in whole
  sentences ('ON A BELT. LET GO, IT FIGHTS.' style gone), the shut places a neighbour names, building at his place, the camp, the hall,
  the barber, the bar ('No batteries, no fucking round, compa.'), the doc (his line, card 2.7), the lot (YOU: 'Four hours of digging, and we
  found jack shit.'), the finds, the fallback rumours. (The stall's gear label 'YOUR GEAR: THEY TAKE ANY OF IT' left the game with ECONOMY
  ELEVEN's 12/6zz, rule 544: the stall is food.)
- records/target/settlement_traits.json (all 41 trait lines) and settlement_rumours.json (11 rumours, 14 news lines): whole sentences,
  curses where people would, Spanish cut from 21 of those lines to 3; 'it pays' gone; the tall tale he hated (card 1.17) is now a kid
  taken by the tower; the riddles (same haircut, the robotics plant) are plain.
- slices/bohemia_dog_stall.js: the kennel in whole English ('IT RIDES ON A MAN'S BELT AND ATTACKS WHEN YOU LET IT GO.', 'YOU BOUGHT THE
  KENNEL'S LAST DOG.'), the kennel man curses. (The watch's dog, 'A DOG FROM THE WATCH', left the game with ECONOMY ELEVEN's 12/6zz, rule 550.)
THE MOUTH IS OPEN: records/words_two/the_voice_switch.json opens 'town: keepers, the Elder, the bar' on his 12/6 words (VAMILY.md rule 553);
every one of its 63 new lines is marked (records/words_two/the_voice_marks.json). gates/the_voice_holds_gate.py now reads his words on
VAMILY.md (no slash) and its 'one good rewrite' plant opens its mouth BESIDE the real open ones (it used to replace them). WORDS FOUR: open
your mouths the same way (one entry each, his words from VAMILY.md rule 553), and add your marks under your mouth's name.
MEASURED (tools/bohemia_words_five_plain.py, the same check before and after): main 8989e679e 496 lines, 34 fail (28 clipped, 6 of his own
examples, 1 'it pays'), 0 curse words in any line, Spanish in 43 lines (16 of 27 at the bar). After: 497 lines, 0 fail; curses: the street
5 of 6, the bar 5 of 25, the keepers 5 of 25, the lot 2 of 6; the Elder and the help clean; Spanish in 4 of 96 spoken lines.
THE GATE (539(d), my half): gates/the_town_words_are_whole_english_gate.py 10/0 (in the suite; W8 holds every spoken line of my half to
WORDS FOUR's faults() in tools/bohemia_plain_talk.py too, so both halves answer to one check for speech), the old list records/words_five/the_old_town_words.json
EMPTY, ratchet 0. My check (tools/bohemia_words_five_plain.py check()) also reads labels and signs, which 552(b) allows and WORDS FOUR's
flags as shorthand; WORDS FOUR's own gate is THE OLD WORDS SHRINK (5/0 with my merge).
GATES RE-AIMED (the stale pin, never loosened): keeper_lines_gate (the 10/10 line OR the line WORDS FIVE marked), the_kennel_and_the_yard_open
and the_dog_for_sale (the kennel's new head words), tools/bohemia_words_two_homework.js --check (a card he already answered is history, its line may
leave the game; the check already said so after the pull).
PRE-PUSH PASS green: THE TOWN WORDS 9/0, THE VOICE HOLDS 11/0, THE VOICE IS HIS WORDS 17/0, KEEPERS SPEAK 53/0, THE ARRIVAL 37/0, ARRIVAL
TRAITS 45/0, THE BAR NAMES THE NEWS 22/0, THE NEWS DOWN THE ROAD 28/0, THE CLINIC'S COUGH 9/0, THE KENNEL AND THE YARD 12/0, THE DOG FOR
SALE 12/0, EVERY SPEAKER HAS A FACE 10/0, THE BOARD'S QUESTS ARE PEOPLE 19/0, ONE TRUE COUNT 6/0, VOTE TAB 66/0, DEMO BUILD 25/0, PAGES
PUBLISH 31/0. RED THE SAME ON CLEAN MAIN, NOT MINE: THE NEIGHBOUR TAKES THE REFUGEES (the shelves 33 vs 32, items not words), LANGUAGE (the
feed's Spanglish twins 183 and 45 against 171 and 46: feed_kinds.json, untouched here), IT IS CALLED BOHEMIA J and V (stall_prices.json and a
WORLD 15 card say Vegas).
FOR THE ARRIVAL'S OWNER (RUN TWO / UI): the arrival card leaves at 2 s (ARRIVE_MS) whatever its line; a person reads about 4 words a second,
so his starred Elder (27 words) could not be read and is cut in two. A card that holds by its words would let his whole line stand.

NEXT (in his order, 539(c)): (1) the first hour's own words: the origins (records/target/bb/origins.json names and lines, e.g. 'Three of you, a
debt paid off, and a name to fix.'), the title and the new-company picks in the alpha (#front, #newco, BOH_START), the help plates
(slices/crashbox/crashbox.json hints); (2) the phone: its first posts (game_start rows: tools/feed/BOHEMIA_FEED_ROWS.json and
banks/BOHEMIA_WORDS_THE_FEED_BANK.json, then tools/bohemia_feed_build.py; NEVER edit feed_kinds.json by hand, it is built), its own words in
slices/bohemia_phone.js; (3) the town leaders' lines (records/target/bb/leaders.json says, gossip, shop_says: riddles like 'A wedding, they
called it. A hostage, I call it.' and 'Not with that face.'); (4) the yard (records/target/bb/training_hall.json 'His next fight teaches him half
again', his own example; WORLD TWENTY-NINE is rebuilding the yard this round under rule 546: words only, after it lands); the stall's sale
lines (ECONOMY ELEVEN's part this round: STALL_WORDS in the town screen, after it lands).

THE CREW SCREEN'S FIXED LINES, FOR ITS NEXT OWNER (UI TEN owns slices/BOHEMIA_ROSTER_SCREEN.html this round; this lane did not edit it).
Read against 552 (line numbers on main 12/6): most are whole and fine. These read as notes or half sentences and want whole English:
- 1046 'He can fight. A clinic halves the days and the wound for ' + price: a fragment glued to a number -> 'He can fight. A clinic can cut his
  time and his wound in half for ' + price + '.'
- 838 'TWO-HANDED.' / 'ONE-HANDED.' -> clean labels without the full stop ('TWO-HANDED').
- 1029/1033 'Armour weight' -> 'ARMOUR WEIGHT' (a label like the rest of the screen) or 'How heavy his armour is.'
- 1343 'Left his gear.' / 'Took nothing.' -> 'He left his gear behind.' / 'He took nothing with him.'
- 1920 'Back to it.' -> fine as a button; 1921 'The company did not load.' -> "Your company didn't load. Tap to try again."
- 1209 'TAP IT AGAIN: THE MAP' -> 'TAP AGAIN TO SEE IT ON THE MAP'; 'THE MAP MARKS WHO PAYS' -> 'THE MAP SHOWS WHO BUYS IT'.
- 1280 'That does not go there.' -> "That doesn't go there."; 398 'Nobody climbed this time.' -> 'Nobody leveled up this time.'
- 1057-1059 the stat lines ('How much he takes before he drops.') are whole and good; keep them.
[bb Battle Brothers' town: a building is a plain name and one plain sentence of what you do there; the people speak in whole sentences with something at stake]
[analog horror: 'The kennel? The dogs ate the last of the feed, and then people ate the dogs.']
