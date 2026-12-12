# BOSSES EIGHT: EVERY BOSS HIS OWN MOUTH, AND HIS CARD SAYS WHAT YOU WIN (12/12/26)

VAMILY rule 623 (a) and (b); ask rows 1096, 1097. BUILD 12/12t. TAB: MAP (a boss's fight card, the tracker's list) and COMBAT (the
fight's first sentence on a boss fight).

PAOLO 12/12, a screenshot of THE TAP's fight card saying his own line 'You got some beef? You better fucking shoot me before I stuff
your fucking face in.': 'This was for the cook. Why can't you come up with witty morbid shit for the rest of the bosses. Why am I even
killing these bosses, what do I benefit, for me and my settlement.'

## s1 MEASURED BEFORE (main 80c6bba97, the demo, a phone upright, records/target/bosses_eight/before_*)

- His line was the second of two in the why table's shared `boss.men` pool (records/target/bb/fight_reasons.json), so ANY boss of men
  could say it. On the demo: THE POT's first card said the pool's other line ('You came into my place to kill me...'); THE TAP's second
  card said his POT line (his screenshot, reproduced: before_phone_portrait_2b_the_tap_card_again.png).
- No card and no tracker line said what a boss's fall gives his place.
- The fight page's bell (slices/BOHEMIA_FIGHT.html whyOpen) picks from the same pool and keeps the card's words only when the card's
  note names a rule the table knows.

## s2 WHAT IS BUILT

- slices/bohemia_fight_why.js (__EVERY_BOSS_HIS_OWN_MOUTH__): `BohemiaFightWhy.boss` = { load, ready, name, lines, win }. A page fetches
  records/target/bb/boss_lines.json once at load (the file the coordinator wrote: 2 lines for each of the 23 bosses, his POT line THE
  POT's first, and a 'win' map). In `pick()`, on a boss's own fight (the map's word 'boss:<his name>', or q.boss) with a man of theirs
  who talks, the boss says HIS OWN line, never the same one twice running (memory key `boss@<NAME>/them`). It rides on the table's own
  boss rule (`boss.men`), so the bell's check of the card's note finds a rule it knows and keeps the card's words. The shared pool
  speaks only for a boss with no lines (or when the file cannot be read).
- No edit to the fight page: the boss's name already rides in the fight's start word ('boss:THE TAP'), so the bell finds his own lines
  by itself (measured on the fight page: THE TAP opens with his own line from his own mouth; with the card's note it says the card's
  words again, card {line: true, face: true}).
- records/target/bb/fight_reasons.json: his line left `boss.men` them[] (his words untouched, now only at THE POT); a second plain line
  for a boss with none ('You came all this way to bleed on my floor, so come get it over with.', draft) keeps the table's two-wordings
  rule (THE WHY LINE W1); the `his` list's entry for card words-two-hw01-12 now points at boss_lines.json, THE POT, i 0.
  records/target/words_two/homework_01.json card 12's pull points there too (the card is answered; the pointer is history kept true).
  tools/bohemia_words_four_why_lines.py and tools/bohemia_words_two_every_mouth_record.py read the new place, so a re-run cannot put his
  line back in the pool.
- slices/bohemia_fight_opener.js: the card waits for the bosses' file, hands the picker the boss's name, and his own line comes out of
  HIS mouth (the boss is the speaker when the line is his own). WIN LINE: one more line in the boss's own column (under his title and
  tip, the same 11 px BohemiaCasing), 'WIN: ' in the tip's gold and the words in the card's sand colour; no box of its own (rule 607).
- slices/bohemia_map_says_less.js (the tracker, one line): the boss row carries his WIN line under it, 10 px, on the tracker's own 35%
  backing.
- The file is published (tools/bohemia_publish_list.js reads the literal path in the script) and records/target is in _config.yml and
  the workflow's copy list already; the demo loads the city page live, so the cut needs nothing new.

## s3 MEASURED AFTER (the same setup; records/target/bosses_eight/after_*)

- Upright and sideways, each card opened twice: THE POT 'You got some beef?...' then 'The last guy who touched my pot is in the stock
  now. Have a taste.'; THE TAP 'Water costs. You pay in jugs or you pay in sons.' then 'Thirsty? Come closer, bro. I'll fill your lungs
  for free.' Each card's WIN line inside the card in his column; every card fits the glass at step 0 (upright 374 x ~410 of 832;
  sideways 640 x ~265 of 378).
- The tracker (off the start town, whose screen stands over the map): 'THE POT · 3 MEN · FOUND / WIN: HIS POT GOES HOME. RESTING AT
  YOUR PLACE, YOUR CREW HEALS TWICE AS FAST.'
- Checked against records/BOHEMIA_HIS_STANDING_SCREEN_LAWS_12_12_26.md: no new button anywhere (1); the phone untouched (2); one small
  line in the card's own type, no box, data on the tracker's see-through backing (3); no map text added (4); the WIN line is words, not
  a trophy button (5); the line comes from the boss's own mouth with his face (8).

## s4 GATES

- EVERY BOSS HIS OWN MOUTH (gates/every_boss_his_own_mouth_gate.js, new, registered) 14/0: M1 every boss has lines and a WIN line
  (planted: THE TAP's out); M2 no line over 16 words, no dash; M3 his line at THE POT letter for letter his registry answer, in no rule
  and no other boss, both pointers find it; the picker driven with the 22 other bosses on their real bands (with and without the file,
  facts off and on, alone and not, 240 picks each) never says it; THE POT says it 120 of 240 and only his own (planted: back in the
  pool, THE TAP says it); M4 each boss only his own lines, each, never twice running; M5 the bell's check holds; M6 the wiring and the
  publish list; M7 on the demo upright the two cards twice and the tracker; M8 the bell on the fight's own page.
- THE WHY LINE 21/0, THE CARD THAT OPENS A FIGHT 8/0 (alone; 6/2 when it shared the box with THE WHY LINE's page leg, green alone),
  DEMO BUILD 25/0, PAGES PUBLISH 31/0.
- RED HERE AND RED ON PLAIN MAIN the same hour (work stashed), not this change: THE OLD WORDS SHRINK O2 (a 'places' line), THE VOICE IS
  HIS WORDS V6 (sheet 09 names records/target/BOHEMIA_SIDE_QUESTS.json, which is not there).

## s5 NEXT

- When BOSSES SEVEN's reward data lands in boss_act_one.json, the WIN line can read its live number (boss_lines.json's 'win' stays the
  words and the fallback, as its win_about says).
- WORDS may sharpen any boss line but his; a third line per boss would make a repeat even rarer.
- The tracker's button is outside the phone (rule 238(h)); PHONE ONE's sweep owns moving it. The WIN line rides on the line data
  (`win` on the boss line from BohemiaMapLess.lines()), so it follows wherever the list is drawn.

[bb Battle Brothers tells you the prize before you walk in: a legendary location's tooltip names what it guards]
[analog horror: the boss's tape counter keeps running while he says it, and the WIN line under him reads like a label on a VHS box]
