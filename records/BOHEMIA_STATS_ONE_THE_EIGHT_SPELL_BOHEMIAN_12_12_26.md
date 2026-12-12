# STATS ONE: THE EIGHT SPELL BOHEMIAN, AND THE HALL SHOWS EACH STAT WITH ITS STARS (12/12/26)

VAMILY rules 615 and 616. Lane STATS ONE (session_01GKDyurx4SH41R1WXcwCox5). BUILD 12/12j - THE EIGHT SPELL BOHEMIAN, EACH STAT WITH ITS STARS.

## HIS WORDS

- 615, LOCKED: 'I like this a lot... This is what it was supposed to be.' The eight stats renamed and ordered so their first
  letters spell BOHEMIAN, the way a word made of the stats works (the idea only, never another game's names or look):
  B BLOCK (melee defense), O OFFENSE (melee skill), H HEALTH (hit points), E ENDURANCE (fatigue), M MARKSMANSHIP (ranged skill),
  I INITIATIVE, A AVOIDANCE (ranged defense), N NERVE (resolve). Ask row 1081 (the coordinator's plain stat words).
- 616: 'in the settlement recruitment screen the UI still sucks ass when it comes to showing the stars with their stat. I
  appreciate the logo that we have, we could keep that.'

## MEASURED BEFORE (main 04cef6f6d, the real demo through the title, his phone upright 390 x 844)

- The hall: each man's eight in ONE strip of eight columns on a paper slip, in rule 247's order (HP, FATIGUE, RANGED SKILL,
  MELEE SKILL, RANGED DEFENCE, MELEE DEFENCE, RESOLVE, INITIATIVE), each the stat's picture and its number, the stars a strip of
  their own floating 9 px ABOVE the number, the bar a 4 px line under it. Two neighbouring columns sat 13 px apart, so which
  number a star belonged to was a guess (his 'sucks ass'). No stat word on the row at all; a held finger said 'FATIGUE (stamina)'.
- The crew screen: the eight as bars in rule 247's order; only a starred stat named, in Battle Brothers' word with his in
  brackets ('FATIGUE (stamina)', 'RESOLVE (confidence)', 'HITPOINTS (health)').
- The old words on his glass, counted in the code that draws a stat: the one table (engine/bohemia_stats.js NAME, SHORT, HIS),
  the roster's STAT_NAME, the town's STAT_WORD (MELEE DEF ... HITPOINTS) and STAT_SHORT (MSK RSK MDF RDF FAT RES), the
  close-up's names, the item card's MELEE DEF / RANGED DEF / BREATH A BLOW / FATIGUE, the injury card's words (melee defence,
  wind, hitpoints, blood a turn), the fight sheet's word rows (Fatigue, Melee skill / defence, Ranged skill / defence, Resolve),
  the weapon card's 'N fatigue' and BREATH, the fight's top bars' labels (HITPOINTS, FATIGUE), the heavy kit's 'BREATH HELD AT',
  the boss's '-N BLOOD' and 'EVERY MAN'S BLOOD BACK' (BLOOD for health), the fight's end table's BLOOD column; 23 perk lines in
  records/target/bb/perk_translation.json ('25% less fatigue', '+25% resolve', '+25% hitpoints', '+5 melee defense'); the stat
  help's 'Low resolve'; 7 VOTE cards' titles and whys.

## WHAT IS LIVE

- THE ONE TABLE (engine/bohemia_stats.js, marked __BOHEMIAN__): ORDER is the BOHEMIAN order; NAME the whole words; ABBR the one
  short set, BLK OFF HP END MRK INI AVD NRV (each starts with its BOHEMIAN letter, so the short set spells the word too; HP kept
  because every player reads it as health at a glance and it is the only two-letter one); WORD the words in a sentence; say() is
  the name alone (HIS emptied: the BOHEMIAN names ARE his words, nothing rides in brackets); starred() and so starWords() list
  in the BOHEMIAN order; reword(text) turns a line of the game's data still in Battle Brothers' words into the BOHEMIAN ones in
  the line's own case. row() takes o.abbr: the three letters on the row, the first one lit gold, after the picture.
- THE DICE ARE UNTOUCHED: engine/bohemia_roster.js STATS and engine/bohemia_origin_start.js STATS keep Battle Brothers' order,
  so no saved man re-rolls; every data key stays. records/target/bb/stat_max.json re-written by its own tool (order only).
- EVERY HAND-KEPT COPY is the one table's: the roster's STAT_NAME, the town's STAT_WORD and STAT_SHORT, the shop's chips
  (BLOCK, AVOIDANCE, ENDURANCE), the close-up (slices/bohemia_the_squad_up_close.js: its lines in the BOHEMIAN order now), the
  item card (BLOCK, AVOIDANCE, ENDURANCE A BLOW), the injury card (offense, marksmanship, block, avoidance, nerve, endurance,
  health, 'health lost a turn'), the weapon card (END, and the skill's own wiki words reworded), the fight's top bars (HEALTH,
  ENDURANCE), the heavy kit ('ENDURANCE HELD AT'), the fight sheet's word rows (Health, Endurance, Offense / Block, Marksmanship /
  Avoidance, Initiative, Nerve; UI THREE's bars now take them by a mark, .r.st, never by the word, because the stat NERVE and his
  nerve right now, the morale row, share a word), the weapon card's skill cost ('4 AP, 15 endurance'), the end table (DEALT),
  the boss's words (HEALTH), the crew screen's mark lines (the wiki's injury words through reword()).
- THE DATA HE READS: 23 perk lines and one perk job (records/target/bb/perk_translation.json; ALLEY CAT kept to 91 letters), the stat help's resolve line, the boss's five health words
  (records/target/bb/boss_act_one.json), 7 live VOTE cards' titles and whys (their meaning kept). The wiki's own copies
  (injuries.json effects_text, traits.json, the bb text) stay verbatim: they are the source; what reaches his glass goes through
  reword().
- THE HALL (616; slices/BOHEMIA_SETTLEMENT_SCREEN.html, marked __STATS_ONE_THE_HALL_ROWS__, and the set row's one number in
  slices/bohemia_ui_no_scroll.js): each stat ONE CLEAN CELL, two lines of four read across (B O H E, then M I A N), so the first
  letters spell the word. Each cell: the stat's own picture (the logo he likes, kept), its three letters with the first lit, ITS
  STARS RIGHT AFTER ITS LETTERS in one fixed column (a star can only belong to the stat it sits with), the number in the camera's
  white with its black edge at the cell's end (BohemiaROM, the number face), and under the whole cell a thin bar to the most
  possible with the tick at his own ceiling. On the tape (597(f)): a dark band at about a third (607(b): data over a 20 to 40%
  backing, never an opaque box), scan lines, the colour fringe; a starred stat's letters full white, a plain one's a step dimmer;
  a stat his trait moved shows its number green or red. SMALL (607): 14 px a line, the strip 33 px, the set row 97 -> 103 px
  (BohemiaNoScroll.HIRE_ROW, the one number the hall's gates read); six men on his phone upright, where five were. MEASURED THE
  OTHER WAY FIRST: one ROW a stat in two columns of four made every man 125 px, and a camp's three men with its staff cards ran 47
  px off the list (THE HIRE SCREEN NEVER SCRUNCHES R6, the rule that a small hall never moves); two lines of four keep the stars
  with their stat and every man on the glass. The best man is still on top (216): the order of the men is untouched. UI SIXTEEN's
  slip (bohemia_ui_materials.js U16_ROWS flipped .hstats light with a white halo, the same round) stops at this strip: five ids
  and three classes beat its five and two; its halo is cut at the strip. No font size typed (THE STANDARD's debt stays at main's).
- THE CREW SCREEN (slices/BOHEMIA_ROSTER_SCREEN.html, marked __BOHEMIAN__): every stat row and every level-up pick carries the
  three letters after its picture, so the word reads down the card; a picked (gold) pick's first letter in the dark red ink.
- THE CREW SCREEN'S FIT (slices/bohemia_ui_no_scroll.js fitBody, one line): MEASURED on his phone on its side after a level was
  raised, the said line laid clear of the phone AFTER the fit's steps grew the page 5 px past the glass at the second step (a
  shorter sentence, now the names have no brackets, let the second step pass first); the fit measures once more after it and
  takes the third step if it must. THE PERKS FIT 10/0 (it was 8/2 with the rename alone).

## THE PICTURES (rule 565(d))

records/target/stats_one/: STATS_ONE_HALL_BEFORE_AFTER.webp, STATS_ONE_CREW_BEFORE_AFTER.webp and STATS_ONE_LEVELUP_BEFORE_AFTER.webp
(his phone upright, the real demo through the title, the BLOCK WATCH company), AFTER_PHONE_LANDSCAPE_HALL.webp and
AFTER_PHONE_LANDSCAPE_CREW.webp (on its side), AFTER_PHONE_PORTRAIT_FIGHT_CARD.webp (a road fight off the town, one of his men's
sheet up), AFTER_LEVELUP_PHONE.webp. Both sides taken by tools/bohemia_stats_one_shots.js: the before on main 616b6116e (the same
tree without this lane's change), the after on this build.

## THE GATES

- NEW: gates/bohemian_stats_gate.js, BOHEMIAN, in the suite. S1 the one table (order, names and short set spell BOHEMIAN, say()
  bare, reword()); S2 the dice untouched; S3 every hand-kept copy; S4 the old display words gone from 13 files' code outside
  their comments; S5 from the data he reads (perks, stat help, the boss, every VOTE card); H1 and H2 the hall upright and on its
  side (the cells, the order, the letters lit, the stars in their own cells between the letters and the number, two lines of four,
  the set row; no old word on the sheet, its titles or its held-finger words); C1 and C2 the crew screen and the level-up (the
  order; no old word); F1 the fight's sheet (the bars' order; no old word on the sheet or the weapon card); E. 13/0; --plant six
  plants, each turns its legs red: 19/0.
- RE-AIMED to the newer rule (newest date wins; each says so in its header): STATS ARE BARS IN HIS ORDER (ORDER the BOHEMIAN; the hall's stars at one x in EACH of its four columns; HD1 measures the fill and the tick against the cell's own bar, under its number), THE STAT ICONS (I4's
  order and words), HIS STARS, PLAINLY (S: say() the BOHEMIAN name alone; H1: the stars in their stat's cell between its letters and its number, not above the number; Q:
  the BOHEMIAN order), THE STARS SIT WITH THE WORDS (S4: the hall's star is the kit's gold picture on the tape), THE TRAIT
  BEFORE YOU HIRE (the short set), THE HIRE SCREEN NEVER SCRUNCHES (R2: the star in its stat's cell before its number).
- PLANTS RE-AIMED with their legs: HIS STARS PLAINLY's Q plant puts an old word in the close-up's own copy (its copy is the BOHEMIAN
  names now, so bypassing the table no longer changed a word); its H3 plant was stale before this round (the text it planted on,
  '.hstarsay' in a list, had become said(...) in bohemia_ui_no_scroll.js, so it never bit; it plants on the said(...) now); STATS ARE
  BARS' C7 plant was stale since 12/6 (C7 measures INVENTORY's slots and stash, never the bars, so growing the bars' change column
  could not bite); it moves a compared slot now. Plant runs: HIS STARS PLAINLY 18/0, STATS ARE BARS 47/0, BOHEMIAN 19/0.
- GREEN ON THIS BUILD: BOHEMIAN 13/0, STATS ARE BARS IN HIS ORDER 38/0, THE STAT ICONS 5/0, HIS STARS PLAINLY 10/0, THE STARS SIT
  WITH THE WORDS, THE TRAIT BEFORE YOU HIRE, THE HIRE SCREEN NEVER SCRUNCHES, THE PERKS FIT 10/0, THE STARS LEAD THE LEVEL-UP, A STAR
  DOUBLES THE ROLL, THE GUARD STARS, THE PERKS ARE LIVE, DEMO BUILD, PAGES PUBLISH, THE SWEEP (UI SIXTEEN), ALL THE UI IS A TAPE.
- RED ON MAIN BEFORE THIS ROUND, the same reds after (each run on main and on this tree): THE BEST RECRUIT AT THE TOP C7
  (quarantined), THE ROSTER AND POSTS LOOK (quarantined; main has one red more than this build), SETTLEMENT SCREEN (filed, row
  675), SCROLLING IS ILLEGAL N6/N7/N8/N9 (filed, row 669; the hall's words 11 px, as on main), EVERY ORIGIN STARTS LIKE ITSELF, THE
  BAG IN HIS GAME, THE STANDARD S3 and R4 (1,047 typed sizes on main and here, file for file), VOTE TAB (other lanes' cards:
  world29's kind, transitions-one's three sentences and stage).

## NOTES FOR OTHER LANES (named, not changed)

- COMBAT / FIGHT SCREEN: WIND_SAYS.block ('-N BLOCK' over a man when he spends endurance blocking) now shares a word with the
  stat BLOCK; if a board word ever shows it again, 'GUARD' would not.
- UI SIXTEEN: the hall's stat strip is in your U16_ROWS slip list; this lane owns the hall's stat rows this round and laid them on
  the tape, so your slip stops at .hstats (the strip says why in its CSS).
- WORDS: the wiki's own text (injuries, traits) is kept verbatim as the source and reworded on the way to his glass; a new line
  written for him uses the BOHEMIAN names (BohemiaStats.WORD).
