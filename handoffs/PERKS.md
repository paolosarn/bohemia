# PERKS (research only, VAMILY rule 509, Paolo 12/2) -- written only by this lane, newest first

PERKS ONE (perks-one-01gkdyuu): 12/13 LATEST -- ONE JOB, ask row 1117 (Paolo 12/13: 'The perk tree is still ugly as fuck. I know you try
to do some research and whatnot into the design of it. Did you come up with any solutions, bro?'). DONE. BUILD 12/13i - THE PERK TREE,
DRAWN. VOTE perks-one-the-tree-12-13 (A the camcorder menu / B colour is his, WORN / C the night camera; the sheet
records/target/perks_one/THE_PERK_TREE_THREE_LOOKS.webp: before, the three, the game now upright and on its side).
DESIGN FIRST (committed and pushed before the build, c22509473): records/BOHEMIA_PERKS_ONE_THE_PERK_TREE_12_13_26.md (before pictures,
why eleven rounds never fixed the look, Battle Brothers first: colour is what he has, grey the rest; the three looks rendered on his real
crew screen by tools/bohemia_perks_one_mockups.js; the pick B and why; s12 what was built and measured).
DONE: THE ICONS: 51 drawn by hand at 16 x 16 for the size they are read (slices/perk_icons_tape/, tools/bohemia_perks_one_icons.py: the
  fill one letter a pixel, the black outline the tool's), each one real thing (a work boot, a riot shield, the casino's wet-floor sign, a
  lit molotov, the cardboard cutout of him); shown at whole multiples only (the canvas IS the drawing at k device pixels a pixel).
  THE WORDS: every perk a 'short' line in perk_translation.json (10 words or fewer, its number, the stats BOHEMIAN; draft:true).
  THE RENDERER slices/bohemia_perk_tree.js (the three looks, the card, the fit): seven rows, row 4 two lines of six, each row on its own
  strip of the tape's ghost (no box, nothing under the phone), his own perks in colour on a gold line, the rest black and white, can-take
  in the tape's white key frame, a shut row a ghost with its gate where it fits; 30 px at the most (rule 543), the biggest that clears the
  phone and the glass with no scroll, the crew screen's own steps (.ns-d2/.ns-d3, the UI SIZE zoom) still win and the drawings follow
  (ResizeObserver). THE HAND (rule 626(d), 531(a)): one tap reads, a second tap on the lit one takes (a double tap picks), a held finger
  reads and takes nothing, a resting mouse reads. THE CARD on the phone's crew page (slices/bohemia_phone.js crewPaint, P.roster's
  'perk', P.rosterPress('take')) with TAKE IT; no phone, the screen's own line. The crew screen (slices/BOHEMIA_ROSTER_SCREEN.html)
  draws the engine's own perkTree through it; UI TEN's county form, its paper CSS, gold edges, stamp dot and the old icons on the tree
  DELETED; slices/bohemia_ui_materials.js U16_ROWS lost '.ptree' (its invert turned the tape upside down). The look switch:
  BohemiaPerkTree.take('A'|'B'|'C') (localStorage bohemia.perks.look).
GATE: THE PERK TREE READS (new, in the suite) 29/0 at a phone upright, on its side and a laptop (G9 the biggest UI SIZE; G4 no second
  box over the tree), rebased on main b090bb124 and run again green. --data the data half (2 s); --plant P1 P2 P3 each red. PRE-PUSH:
  THE PERKS FIT 10/0, ALL THE UI IS A TAPE 43/0, DEMO BUILD 25/0, PAGES PUBLISH 31/0 (842 of 900 MB), THE MAN WHO PUNCHES IT OUT 32/0,
  THE SPOILS 28/0; the VOTE card passes VOTE SHOWS ONLY HIS LOOKS (its 3 reds name other lanes' cards, the same with my diff stashed).
RE-AIMED (each with its reason in the gate): THE PERKS FIT (a picture is the drawn canvas; the card on the phone, the short line),
  TWO SCREENS FOR A MAN T5 (rows counted by tier: row 4 is two lines), THE ROSTER AND THE POSTS LOOK (canvas pictures; a word's ground read
  on its own ink's side), ALL THE UI IS A TAPE R6 (the tree's rows are the tape, not a plate).
PIPE FIX (not my lane, said here): gates/bohemia_gates.py had three rows of three fields (AN EVENT'S FIGHT IS THE FIGHT IT PROMISED,
  LOOT ALL STAYS PUT, A HIRE KEEPS HIS PLACE: EVENTS ONE and HUNT ONE 12/12), so _check_table said NO GATE CAN RUN; each got ', False'.
MAIN'S OWN REDS (measured the same on a clean worktree of 6fbfc3485): THE COMPANY SCREEN BATTLE BROTHERS SIMPLE STATS 162/163 over
  159 on main (160/162 with the new tree: it lowered it); TWO SCREENS FOR A MAN 3 (the inventory's stash off his iPhone glass, identical);
  THE ROSTER AND THE POSTS LOOK (materials, 44-point cells, the stash head contrast, the posts); THE BAG IN HIS GAME (F1 the fight, L1, S1);
  ONE MORE PERK POINT (a road card's 15 s wait); CLIMBING (line 59); THE PATCH LAYERS (the fight page and the alpha); EVERY ORIGIN STARTS
  LIKE ITSELF W2 W4 W5 W5b W10b. Load: with five browsers at once EVERY BUTTON ON THE PHONE B6 and EVERY SCREEN POPS L3 L4 L5 (town
  timings) went red; alone, on clean main AND on this branch, both green (EVERY BUTTON ON THE PHONE 0 failed, EVERY SCREEN POPS 19/0).
ROUTED: COOK / FINISHER: the fight's perk card (BOHEMIA_FIGHT.html perkArt) and the punch (engine punchable icon) still show the old clay
  renders; one icon a perk everywhere would read slices/perk_icons_tape/ (pixelated, whole multiples); WORDS: the 51 short lines are
  attempts (draft:true); TEACH ONE: its line under the points kept (the renderer's o.teach, the same ghost strip); UI: no_scroll.js's
  '.ptree' steps still work on the new tree (the class kept on #ptree for them).
NEXT: none for this job. If he picks A or C on the card: BohemiaPerkTree.take(letter) as the default (one value: DEFAULT in the renderer).
[bb Battle Brothers ships every perk twice, its painting and a black-and-white copy; a man's build is the colour squares in a grey field,
and so is ours now]
[analog horror: what he has not earned is tape the colour has drained out of; the day he earns it, it comes back in colour]

PERKS TEN (perks-ten-01gkdyuu): 12/10 LATEST -- ONE JOB, VAMILY rule 601 (Paolo 12/9: 'I think everyone should get one more perk point.
And then maybe at some point, the first character you start off with, maybe the main character, they can get one perk point through a
main quest or something'). DONE. BUILD 12/10a - ONE MORE PERK POINT FOR EVERYONE, AND ONE FOR YOU, PLAYED IN HIS GAME (the demo, phone
390 x 844 and laptop 1366 x 768). No VOTE card (numbers and story). Research first (rule 556, committed before the build, b16bd11d8):
records/BOHEMIA_PERKS_TEN_ONE_MORE_PERK_POINT_RESEARCH_12_10_26.md; built: records/BOHEMIA_PERKS_TEN_ONE_MORE_PERK_POINT_BUILT_12_10_26.md;
pictures records/target/perks10_one_more_point_12_10/.
DONE: (b) EVERYONE ELEVEN: rules.json experience.veteran_level_rules.value.perk_points_at {"12": 1} (BB's own as 'bb'); the one count
  engine/bohemia_roster.js pointsFor/pointsAt (levelUp, startLevel, the punch's first save read it); copies held equal 1 to 33 in
  engine/bohemia_origin_start.js pointsAt and slices/BOHEMIA_FIGHT.html perkPointsAt (it counted lv - 1); perks.json's BB ten marked unread.
  (c) THE MAIN CHARACTER'S TWELFTH: rules.json experience.main_quest_perk_points 1; the book bohemia.perks.extra.v1 and the one door
  BohemiaRoster.grantPoint(source) (him only, once a source, never past the cap; on his saved climb, else from the book at his first build:
  manOf, startLevel, the punch; extraOf); loadXp (rules.json alone); the quest effect { "perk_point": "you" } (engine/bohemia_quest_lines.js,
  validate refuses it off a main quest or without a reply); slices/bohemia_quest_lines_map.js grants it, +1 PERK POINT on his answer's feed
  post (rule 398(b): an answer with nothing to decide is a post), loads the roster engine itself (a CONTINUE game had none there), saves
  the line only once the point is in, and lets the person who just spoke finish past the visit's three. THE BEAT: THE SAUSAGE MAKER
  the_rows, the best man after BEHIND WENDELL'S STALL: 'You stood in there and read every row, boss...'. ROOT FIX: the crew screen's
  rolledIn took a door's GIFTS off his points too; now only what his points bought. NEW GAME forgets the book and the punch's taken book.
GATE: ONE MORE PERK POINT 13/0 at both sizes (new, in the suite; --plant M1 to M4 red). NO PERK OFFERED DOES NOTHING 46/0 (N4a re-aimed:
  Street School gives nothing MORE past 11 than any man gets). PRE-PUSH and main's own reds: the record s5.
ROUTED (record s6): QUEST LINES the point moves to Ike's HOW beat when THE CUT MAN is built (note on handoffs/QUEST_LINES.md); TUNING
  tools/bohemia_tuning_every_origin.js and _lone_wolf.js perksFor still count ten past 11; WORDS the cold room's five lines.
NEXT: none for this job. If he wants the point elsewhere: the effect is one line of the quest file; the cap one row of rules.json.
[bb Battle Brothers stops at ten and its fans mod in a veteran's perk; ours gives the eleventh at 12, and his twelfth in a cold room]
[analog horror: thirty-one rows in the same neat hand; he can say them all in order now, and he never tried to learn them]

PERKS NINE (perks-nine-01gkdyuw): 12/7 LATEST -- ONE JOB, VAMILY rule 577 (Paolo 12/7, his screenshot: three 3-star stats rolled +3, +4, +3
beside no-star +4, +4, +4: 'it feels like the stars next to their name literally do nothing... No variation, no deviation'). DONE.
BUILD 12/7c - THE STARS DOUBLE, BUILT AND SEEN IN HIS GAME (the demo's own door, the Lone Wolf, phone 390 x 844 and laptop 1366 x 768).
VOTE perks9-the-stars-double-12-7 (his before above, the same man now below). Research first (rule 556, committed before the build):
records/BOHEMIA_PERKS_NINE_A_STAR_DOUBLES_THE_ROLL_12_7_26.md (Battle Brothers' +0.5 a star and its fans' mods, Fire Emblem's growths and
blank levels, HERITAGE's two-to-three-times trainability; the finding: being faithful to BB's table WAS the bug).
DONE: THE ONE TABLE (rules.json experience.stat_gains_by_stars.value) is ONE FOOTING: every stat no star 1-3, one star 3-4, two stars 4,
  three stars 4-5 (means 2 / 3.5 / 4 / 4.5; 3 stars 2.25 times none; no +0; the no-star roll the widest). BB's own kept beside it as 'bb'.
  One sheet: a starred row beats an unstarred one 90 in 100 and never loses (BB's: 57 won, 18 lost); the biggest number only on starred
  rows 98 in 100 (BB's 39). Sized against TUNING's 10/25 ceiling (the bank's four|any|11): a plain man under it on all eight plan stats,
  a starred man at or over it on every starred one. Readers unchanged and on the table (levelUp, rollRange, gainMean, Gifted, the origin
  door, the hall). The bars: stat_max.json rewritten by its tool (melee skill 132, melee def 75, initiative 185), engine/bohemia_stats.js's
  copy the same; the bars gate's hand maxima and six ticks re-aimed. Tools: tools/bohemia_perks9_a_star_doubles.js (engine: means, sheets,
  ceiling; --bb for the old table), tools/bohemia_perks9_the_level_up_in_play.js (his game's picture; PERKS9_LAPTOP, PERKS9_PAGE=alpha).
  PERKS SEVEN's tool now reports the one-sheet count off the glass (sheets).
GATE: A STAR DOUBLES THE ROLL 13/0 (new, in the suite; --plant: BB's table, a +0 roll, a floor-only star, a no-star roll as big as a star's,
  the old no-star column served to the live crew screen: each red). THE STARS LEAD THE LEVEL-UP 16/0 with plants (G8 new: on the glass a
  starred row out-rolls an unstarred one 91.2% of 5,460 pairs, loses 0). PRE-PUSH: STATS ARE BARS 38/0, TWO SCREENS FOR A MAN 75/0, NO
  PERK OFFERED DOES NOTHING 46/0, MORE RARE HIRES 14/0, HIS STARS PLAINLY 10/0, EACH ORIGIN ITS OWN 19/0, THE MAN WHO PUNCHES IT OUT 32/0,
  DEMO BUILD 25/0, PAGES PUBLISH 31/0. Main's own reds, the same on a clean main (measured both ways): CLIMBING (line 59, a stale step),
  THE BEST RECRUIT AT THE TOP C7 (the computer leg); VOTE TAB's WORLD 29 cards with no kind. THE BEST RECRUIT's C6 (the rare man's card
  at week 0) passed on the branch's first run (96 of 100, place 1 of 7, as main) and missed his card once under load: a timing flake to watch.
ROUTED (record s10): TUNING the fight bench on the new table (the average front at 11: melee 84 -> 88, mdef 30 -> 34, fatigue 131 -> 125,
  ranged def 39 -> 33); UI TEN nothing to change (the sheet shows icons and the green amount only, rule 569 held); RUN THREE's hall ceiling
  reads the new middles through gainMean.
NEXT: none for this job. If he says a star still feels small: the lever is the table only (one row, one gate), never a screen.
[bb Battle Brothers' star lifts the floor by one and its own players mod it bigger; ours lifts the whole roll, on every stat alike]
[analog horror: the intake card's ink rings were a county's guess at what a man could become; this time the guess holds]

PERKS EIGHT (perks-eight-01gkdyuu): 12/6 LATEST -- A BUILDING LANE FOR THE PERK TREE AND THE PARTS (rules 509(e)(f), 524, 531, 541, 543).
PERKS SEVEN wrote no block (it died blocked on a permission prompt); its BUILD 12/6zzd (THE STARS LEAD THE LEVEL-UP, rule 541: the road's
men rolled their three talents; gates/the_stars_lead_the_level_up_gate.js) and its three research records are on main inside CAMP EIGHT's
a5826ffc5 (the history was squashed into it): records/BOHEMIA_PERKS_SEVEN_THE_STARS_LEAD_THE_LEVEL_UP_12_6_26.md,
..._THE_TREE_IN_THE_ENGINE_12_6_26.md, ..._THE_MAN_WHO_PUNCHES_IT_OUT_12_6_26.md. This lane built the last two to their designs.
BUILD 12/6zzzp - THE MAN WHO PUNCHES IT OUT (3f6f3f630), BUILT, SEEN IN HIS GAME (rule 531(b)-(e); 543's tree data). VOTE perks8-the-punch-12-6
(his game, the alpha's own door, the Mob's town: his row, his sheet, one tap, two taps; phone 390 x 844 and laptop 1366 x 768).
Record records/BOHEMIA_PERKS_EIGHT_THE_PUNCH_BUILT_12_6_26.md (what was built, what his game showed on the way, ROUTED).
DONE: engine/bohemia_roster.js THE TREE AND THE PUNCH: the book of the day each perk was taken (bohemia.perks.taken.v1, takePerk(m, id,
  today)); giftsOf (a door's gift opens no row, no punch takes it; engine/bohemia_origin_start.js keeps 'gifts' on the roll and mends an
  old roll); perkChoices opens rows by POINTS spent (the Lone Wolf's three gifts opened rows 5 to 7 before); perkTree(m, today) for UI TEN
  (7 rows: open, needs, perks with state taken/can/open/shut, held, free, punch {price, why}; points, spent, free, parts); undoPerk/undoWhy
  (one point back; refused: a gift 'free', a used Natural 'used', Street School paid back at 11 'paid'); punchPrice (ours.json
  perk_punch_out: 10 + 290 x (1 - e^(-days/22)), 300 at most; in the one battery table); punchOut on the SAVED man (the climb, the fight's
  hand-over, the bench; a man never saved written at his roll's level); punchable. engine/bohemia_the_punch.js (new): his row in his
  building, his own sheet 'punch' (no sheet scrolls: the first build hung him under the yard's sheet and his squares were off his glass),
  two taps, the one-day Ripped Ear (BohemiaCondition.operated), THE STANDARD's pieces. records/target/bb/the_punch.json (new, draft):
  where (the Mob's town; the first of bar, yard, clinic its mix opened: his game's Mob rolled no bar, he is in the yard), the quest hook
  needs_quest (null), who, the daze row, his words. The town screen: PUNCH_OUT host + one call at the foot of openB (no block, no hook).
GATE: THE MAN WHO PUNCHES IT OUT 32/0 (new, in the suite; --plant E3 E4 red). PRE-PUSH: THE PERKS FIT, NO PERK OFFERED DOES NOTHING, THE PERKS ARE LIVE, THE PART BRINGS ITS PERK, THE STARS LEAD THE LEVEL-UP, ATTEMPT
  all exit 0; THE DOCTOR FITS THE PART 19/0 (A6 re-aimed to the man's STATS screen: UI TEN's two screens; red on a clean main); THE
  WEIGHT 9/0 (site 823.6 of 840 MB, door 6.2 MB; rule 512 held); THE STANDARD 9/0; DEMO BUILD 25/0; PAGES PUBLISH 31/0; EVERY PERK A
  PICTURE 5/0. Main's own reds, measured on a clean worktree of 4ba41d6d4 with the same reds: EVERY ORIGIN STARTS LIKE ITSELF W4 (his
  line on the card), W5, W5b, W10b (the fight fields nobody); SETTLEMENT SCREEN (the barber's face maker; a claymore's name).
Main's own reds, the same on a clean main (measured both ways): THE PATCH LAYERS R1 (CITY 163 > 160), R2 (FIGHT 458 > 422), R5 (91 > 90);
  THE BATTERY TABLE's check 109 faults before and after (none of them this build's rows). This build added no hook marker, no block.
ROUTED (the record s5): UI TEN: draw the tree from BohemiaRoster.perkTree(m, S.today), pass S.today to takePerk, rolledIn's
  points minus gifts (note on handoffs/UI_FOUR.md); QUEST LINES TWO: his main quest, name it in the_punch.json needs_quest; COMBAT: the
  fight reads no fatigue_recovery_per_turn (then the daze is broken_nose); CHARACTER his face; WORDS his lines; ECONOMY the curve; SOUNDS
  a punch recording for the 'hit' the punch posts.
NEXT (in order): (1) improve what is there (rule 482): when UI TEN draws from perkTree, walk the Lone Wolf's tree in his game and the
  punch's point landing on it; (2) PERKS 5's NEXT: CARGO POCKETS' gate leg once UI draws the two pockets (bagKeys; not drawn 12/6); (3) his
  letter on D/E/F (implant_perks.json 'way'); (4) the LOOK X/Y/Z, default Y (UI TEN built Y on the crew screen 12/6); (5) the doctor's
  and the punch man's lines to WORDS, the seven's numbers and the punch curve to TUNING's review.
[bb Battle Brothers' only undo is the Potion of Oblivion: rare, total, every point back, a door's free perks kept; ours is one perk, one
punch, priced by how long he carried it]
[analog horror: he keeps a ledger of every jaw he has broken since the dollar died in a casino's comp book; the ear he splits rings for a day]

PERKS 6 (perks-six-01gkdyus): 12/6 LATEST -- A BUILDING LANE FOR THE PERK TREE AND THE PARTS (rule 509(e)(f), 524; CHARACTER keeps the looks).
BUILD 12/6o - THE DOCTOR FITS THE PART (c9f670fa2), BUILT, NOT YET SEEN (rule 524 with (f) and (g)). VOTE perks6-the-doctor-fits-the-part-12-6
(a stand-in: three phone screens of the real town screen: the whole trade, two taps and it is in, one in ten 15 days sore and halved).
Record records/BOHEMIA_PERKS_SIX_THE_DOCTOR_FITS_THE_PART_12_6_26.md. PERKS 5's NEXT (1), the back room, is this, as 524(f) amended it.
AND BUILD 12/6x - A PERK IS NEVER ONE TAP (1b32d74c7), BUILT, NOT YET SEEN (rule 531(a), PERKS owns the two-tap take; UI NINE's note FOR
PERKS): the crew screen's perk card took on ONE tap wherever the cards carried their words (only the tight glass asked twice); now on
every glass the first tap lights it (the gold outline, on every glass) and says TAP IT AGAIN TO TAKE IT, the second takes it; perkTight()
gone. Re-aimed to the rule: THE PERKS FIT P2, CLIMBING, THE COMPANY SCREEN BATTLE BROTHERS SIMPLE (+1 tap), THE FIGHT OPENS THE FIGHT, THE
SPOILS. VOTE perks6-a-perk-is-never-one-tap-12-6. Record records/BOHEMIA_PERKS_SIX_A_PERK_IS_NEVER_ONE_TAP_12_6_26.md. CLIMBING ('#raise')
and THE SPOILS ('#pick') are red on clean main before any perk is tapped (stale steps, older than this; their owners').
AND BUILD 12/6za - THE PART SAYS ITS NAME (4786b2677, rule 524(d), 482): the crew card's implant line leads with the part's own name
('A CAMERA EYE: SEES THE FLASH (WAKES IN 48 DAYS)'); implant_perks.json parts carry implants.json's name (the tool's part_names(), its
check holds them equal); implantLines hands it. VOTE perks6-the-part-says-its-name-12-6. Record s5 of the doctor's record.
DONE: THE DOCTOR WE ALREADY HAVE (the town screen's clinic) sells and fits the five parts from the first day: engine/bohemia_implant_clinic.js
  (new; the screen hands IMPLANT_CLINIC beside TOWN_YARD, its sheet draws under the clinic's wound cards). WHERE: records/target/bb/
  implant_clinic.json carried_at (rule 503's mix): a camp's clinic none, a town's four, a fortress's five with the camera eye; his own camp
  never (S.camp). PRICE: implants.json's own (160/700/1200/1500/4000), the only gate, any person or YOU. STOCK: one of each, back with the
  shops' clock (restockPeriod; bohemia.clinic.parts.v1). One tap on a part says the whole trade; one tap on a person the name and price; a
  second pays and fits; HAS ONE is shut. THE DOCTOR'S BOOK: engine/bohemia_roster.js fitImplant(m, id, day, true) keeps the part by name in
  bohemia.implants.v1 and partsOf reads it beside m.implants (the crew card's implant line and company() for the fight); NEW GAME forgets
  both stores. THE RISK: ours.json implant_fitting (0.1, 15 days; TUNING's), seeded by the world seed (a reload never re-rolls); a bad one is
  a fresh wound like a fight's (engine/bohemia_condition.js operated): one of the injury table's own temporary rows the part names
  (implant_clinic.json fitting_wounds; engine/bohemia_long_injury.js freshOf reads TEMP after the marks, the browser inlines the five), on
  the clinic's own card at once and halved there, carried to the fight; never a mark, never death, the part kept; YOU too (wounded() lists
  YOU for a fitting's wound only); a longer wound stays. implants.json sold_by is the clinic now (524(f)).
GATE: THE DOCTOR FITS THE PART 19/0 (new, in the suite; --plant D1 D3 red). THE PART BRINGS ITS PERK 17/0; THE LONG INJURY 57/0; THE CLINIC
  HALVES BOTH 12/0; STRUCK DOWN HE STILL FIGHTS 36/0; THE ROSTER SHOWS THE HURT 14/0; THE FACE SHOWS THE WOUND 32/0; THE KENNEL AND THE YARD
  OPEN 12/0; THE BATTERY IS REAL 54/0; DEMO BUILD 25/0; VOTE TAB 66/0; PAGES PUBLISH 31/0 (804 of 900 MB); THE WEIGHT 9/0 (rule 512 held).
Main's own reds, the same numbers with and without this build (measured both ways): THE PATCH LAYERS R2 (hooks on five pages) and R5 (91 >
  90), THE FIGHT READS ONLY SOURCED NUMBERS (90 typed, leg k). This build added no hook marker and no typed number.
ROUTED: row 946 CHARACTER (a fitted part shows on the person: read BohemiaRoster.partsOf, the doctor's book); row 947 COMBAT/TUNING (the
  fight never reads hitpoints_pct: Infected Wound's -25% hitpoints never bites, an old gap).
NEXT (in order): (1) rule 531(c)-(e), the engine side of THE MAN WHO PUNCHES IT OUT OF YOU: BohemiaRoster undoPerk(m, id) (the perk off,
  the point back, Natural's waiting raise and Street School's point undone), the price curve ECONOMY's, the one-day daze through
  BohemiaCondition.operated (the injury table's row), his town WORLD's, his line QUEST LINES' first (531(f)); (2) PERKS 5's NEXT (4): CARGO
  POCKETS' gate leg once UI draws the two pockets (bagKeys; still not drawn 12/6); (3) his letter on D/E/F (E or F
  changes implant_perks.json 'way' and implantPerks only); (4) the LOOK X/Y/Z waits, default Y; (5) improve what is there (rule 482): the
  the doctor's lines to WORDS; the seven's numbers to TUNING's review.
[bb Battle Brothers' temple heals for crowns and sells nothing; its shops restock on the settlement's clock and the big places carry the
rare stock: ours is the temple that also fits a part, on the same clock, the camera eye only in the big places]
[analog horror: the parts come in a hospital's sealed boxes, the stickers from a supplier that went dark with the dollar; the doctor reads
the date off each one before he cuts]

PERKS 5 (perks-five-01gkdyur): 12/5 LATEST -- A BUILDING LANE FOR THE PERK TREE ONLY (rule 509(e)(f); CHARACTER keeps the looks).
BUILD 12/5c - THE PART BRINGS ITS PERK (0cda2b092), BUILT, NOT YET SEEN. THE IMPLANT CARD'S DEFAULT D IS IN THE GAME. VOTE
perks5-the-part-brings-its-perk-12-5 (a stand-in: the real fight at night, their rifleman unseen, he fires, the camera eye finds
him by the flash); the letter stays on perks2-the-implant-perks-12-3. Record records/BOHEMIA_PERKS_FIVE_THE_PART_BRINGS_ITS_PERK_12_5_26.md.
DONE (D: fit the part, its perks are his, NO level point, each awake after the part's days: knee/arm 14, ear 30, eye 60, heart 0):
  MARCHES ON IT (knee: plate costs no walk; walkCap, the AI's steps, roster weightClass' words); CAUGHT STUMBLE (knee: the charge's
  and trample's stagger never takes his turn; staggers(), the ONE test both now ask); STEADY GRIP (arm: a burst keeps 0% of its
  recoil, a swap +1 AP; recoilOf(), the ONE recoil burstOn, the drone shot and the aim line read; armSlow in swapCost, swapCostOf and
  the AI's swapNext); WON'T LET GO (arm: the whip's disarm rolls, the hand holds; whipLanded); SEES THE FLASH (eye: at night a gun
  of theirs that fires shows to his crew through the next round, a line from his eye, any distance; spendRound marks, sideSees asks
  flashSeen); SWITCHED OFF (ear: no shout, COME AT ME or ON ME reaches him; shoutHears, the taunt's targets, rallyable); KEEPS TIME
  (pacemaker: no death roll where he falls; won he lives, anything else the fall's own roll at the end; fall + heartsSettle in emit
  before 'over'). Each felt number ours.json perk_<id>; the fight's one test IMP(u, id); 'implants' on the company.
WHERE: records/target/bb/implant_perks.json (new, ONLY by tools/bohemia_perks5_the_part_brings_its_perk.py write; 'check' holds
  worn_by to the rolls through CHARACTER's tools/bohemia_character_implants.py worn()); engine/bohemia_roster.js partsOf,
  implantPerks(m, today), fitImplant(m, id, day), implantLines, company(crew, today); the crew screen passes S.today and draws one
  line a part (WAKES IN N DAYS while healing).
WHO HAS ONE NOW: the old guard (person_rare_5, a rare hire, his drawn knee); the heavies' champion (enemy_champion_heavy_1, arm);
  person_town_14 (the Drill Sergeant follower, a knee, fights as staff).
THREE CHANGED FROM THE CARD'S DRAFT (said in the record s2): MARCHES ON IT (no breath on a step exists in the fight), CAUGHT STUMBLE
  (the shove is BUILT LIKE A DOOR's), KEEPS TIME (halved was only a number).
GATE: THE PART BRINGS ITS PERK 17/0 (new, in the suite; --plant red on P2). NO PERK OFFERED DOES NOTHING 46/0; THE PERKS ARE LIVE
  47/0; THE PERKS FIT 10/0; EVERY PERK A PICTURE 5/0; HEAVY ARMOUR COSTS A TILE 8/0; EVERY MAN ACTS ON AUTO 22/0; DEMO BUILD 25/0;
  VOTE TAB 66/0; PAGES PUBLISH 31/0; THE WEIGHT 7/0 (site 787 of 870, door 9.0 MB; rule 512 held).
Main's own reds, the same on a clean main checkout: SOURCED NUMBERS (86 typed, leg k), THE PATCH LAYERS R2 (FIGHT 457 > 422) and R5
  (91 > 90), ONE NUMBER (the fight readout), ROSTER SCREEN (the man's card leg). This round added no hook marker, no typed number.
NEXT (in order): (1) THE BACK ROOM: a surgeon in a town fits a part (fitImplant is its one door; the price and the risk rolls off
  implants.json are ECONOMY's, the screen RUN TWO's): ROUTED, build the perk side the moment it lands; (2) his letter on D/E/F: E or F
  changes implant_perks.json 'way' and implantPerks only; (3) the LOOK X/Y/Z waits, default Y; (4) CARGO POCKETS' gate leg when UI
  draws the two pockets; (5) improve what is there (rule 482): the seven's numbers to TUNING's table review; a staggered man kept on
  his feet and a lit flash are only words over the man (ANIMATION / FIGHT SCREEN when they have room).
[bb Battle Brothers has no implants; the parts answer its own moves, built as it has them: the charge's and trample's stagger, the
whip's disarm, the night's sight]
[analog horror: the camera eye's chip shows the clinic's test pattern for one frame when it wakes; the knee logs every step to a
server that went dark with the dollar]

PERKS 4 (perks-four-01gkdyut): 12/4 LATEST -- A BUILDING LANE FOR THE PERK TREE ONLY (rule 509(e)(f); CHARACTER keeps the looks).
BUILD 12/4zzl - THE LAST TWELVE PERKS (fe7322336), BUILT, NOT YET SEEN. NO PERK THE LEVEL-UP OFFERS IS ONLY A NUMBER NOW. VOTE
perks4-the-last-twelve-12-4 (a stand-in: it shows, asks nothing; the real fight, a bottle that misses and the ground burns). Record
records/BOHEMIA_PERKS_FOUR_THE_LAST_TWELVE_12_4_26.md.
DONE (Battle Brothers' half stays; ours on top, one block 'PERKS 4' under OUR HALF OF EVERY PERK in slices/BOHEMIA_FIGHT.html, each
  read in its owning function; every number a row in ours.json perk_* and 'dazed'): BUILT LIKE A DOOR (no push moves him: movable(),
  the ONE test the shove, KEEPS YOU OUT, sweep knock, charge, trample, fling and drag now all ask; pushes() says STANDS); HEADHUNTER
  (a head hit dazes: Battle Brothers' Dazed status, dazedMult in hitDamage/curIni/rawFatMax); HARD HEAD (bellRings: never dazed);
  LEAVES A MARK (pickLimb in injure: a shooter's arm, anyone else's leg); FINISHER (finish in fall: the dead man's side checks again,
  ripple's hisOnly); THREADS THE NEEDLE (gapShare: the cover on his tile counts 0); CARRIES THE WEIGHT (pullFree in turnOver: the
  netted friend beside him); NO QUIT (winded/spendBreath: one swing with no breath); BLOOD UP (Battle Brothers' own 'attracts more
  attention', never read till now, attention() in bestTarget, Berserk's too; ours: no nerve check while the frenzy runs); SLEDGE WORK
  (breakGuard: the wall and the guard end); BOTTLE WORK (lightRag in strike: hit or miss the tile burns 1 round, never a sling or a
  drone); AXE WORK (hookDoor: the door gives nothing till his turn). Their pipe, sledge, rifle and bottle men carry these (perk_builds).
ROOT FIXES ON THE WAY: two winded() functions (the second silently replaced the first): one now. The drag's own wall-and-guard reset is
  breakGuard. The fight's bag ignored Bags and Belts: bagFor takes bagSlots(c). AN OLD AUTO HOLE THIS BUILD EXPOSED: his thrower with
  every axe thrown stood ('unable_near'; EVERY MAN ACTS ON AUTO M1 went 1 stood): dryGun now sees an empty bundle of his (u.ammo),
  never the pistol's shot (w.of). M1 0 stood.
CARGO POCKETS (NEXT 4): engine/bohemia_roster.js bagKeys(perks) is the one place a man's bag slots come from; company() hands that
  many, gearIds reads every bagN. NOT DRAWN: ROUTED to UI (the crew screen's upright camp grid is fitted four slots a side, 54 px; two
  more need its layout): draw C.bagKeys(m.perks), add bag3/bag4 to SLOT_NAME, gearOf, rolledIn. Everything under it reads them.
THE CARD TOOL: tools/bohemia_perks4_the_last_twelve_card_12_4_26.js requires PERKS 3's card tool's look and words (now exported under
  require.main), never a copy.
GATE: NO PERK OFFERED DOES NOTHING 46/0 (N8m to N8w new, N9 sixteen said). EVERY MAN ACTS ON AUTO 22/0 (see the MONITOR line in the
  record if it changed); THE PERKS ARE LIVE 47/0; THE PERKS FIT 10/0; EVERY PERK A PICTURE 5/0; EVERY SHIELD WALLS 9/0; THE SHIELD
  COVERS THE MAN BEHIND 6/0; THE SHIELD HOLDS 5/0; FATIGUE COMES BACK 8/0; THE BESTIARY 10/0; NO AMMO NO SHOT 12/0; EVERYBODY IS
  STRAPPED 5/0; DEMO BUILD 25/0; VOTE TAB 66/0; THE WEIGHT 7/0 (site 857.7 of 870, door 9.0 MB).
Main's own reds, the same on main's tree (measured on a main worktree): AUTO PLAYS SMART H4 (raiders walled 1), SOURCED NUMBERS (86
  typed, and leg k), THE PATCH LAYERS R2 (EYES 4's hooks 456 > 422; pasted copies 98 -> 97 below its ratchet), GEAR NEVER VANISHES
  (BohemiaMoneyWords), EQUIP FROM THE STASH (a click timeout), FIGHT MOVES YOU (a click timeout), ROSTER SCREEN (the man's card leg).
NEXT (in order): (1) his letter on D/E/F, then build it (the implant perks); (2) the LOOK X/Y/Z waits, default Y, not built; (3) when
  UI draws the two pockets, a gate leg that a CARGO POCKETS man carries four into the fight; (4) improve what is there (rule 482):
  the twelve's numbers to TUNING's table review; a dazed man, a hooked door and SEES IT COMING's flat man are not DRAWN (ANIMATION /
  CHARACTER: route when they have room); Split Shield and Destroy Armor still WAIT on presses (COMBAT).
[bb Battle Brothers' own moves gave the jobs: Knock Back's 'immune', the Dazed status, the stun's 'removes Shieldwall, Riposte', the
fire pot's ground, the Alp's 'woken by a friend', and Killing Frenzy's attention, which the wiki always had and we never read]
[analog horror: the bottle's rag is a strip of a bank's old lobby carpet; it burns blue for a second before it burns orange]

PERKS 3 (perks-three-01gkdyut): 12/4 LATEST -- A BUILDING LANE FOR THE PERK TREE ONLY (rule 509(e)(f); CHARACTER keeps the looks).
BUILD 12/4d - OUR HALF OF NINE PERKS (d739599c4) and 12/4t - OUR HALF OF TWELVE PERKS (3137ecb2e), BUILT, NOT YET SEEN. VOTE
perks3-our-half-12-4 (a stand-in: it shows, asks nothing). Record records/BOHEMIA_PERKS_THREE_OUR_HALF_OF_NINE_PERKS_12_4_26.md (s7 the
second batch).
DONE (Battle Brothers' half stays; ours on top; one block 'OUR HALF OF EVERY PERK' under THE PERKS in slices/BOHEMIA_FIGHT.html, the
  rest in the owning function; every number a row ours.json perk_*): READS YOU (next blow at the man he missed -1 AP: skillAP(w,s,u,t)
  -> readCut); KEEPS YOU OUT (first two-hander hit a turn drives the man a house back, +10 breath: keepOut in apply); DOOR MAN (the
  friend behind his door from the shooter takes its ranged defence: doorCover in chanceWith); SEES IT COMING (aimed at from 3+, he
  hits the deck: -15 till his turn, 2 AP to rise: hitTheDeck/flatCut/getUp); MACHETE WORK (a free cut back at a miss, once a round:
  cutBack in riposte); CLEAVER WORK (his cut bleeds double on a man who walked: bleedTick); RIFLE WORK (braced in the cover his turn
  began in, +1 range: braced in rangeOf); SHAKES IT OFF (once a fight, 1 AP throws off net/bleed/poison/acid: shakeOff in beginTurn);
  THE NAME THEY WHISPER (A BUTTON: 4 AP 15 breath, once a turn, all of theirs within 2 check nerve at Fearsome's penalty; ACTIVE +
  shout; theirs use it at 2 hearing; AUTO never for him); BOW WORK (arrows over his own men: arcsOver; the study's 'quiet' had nothing
  to stand on, said in the row); NOTHING SCARES HIM (the men beside him get a tenth of his resolve on every check: steadyBy, Battle
  Brothers' standard on a man); SLIPPERY (first step out of reach a turn, no free swing: slips in moveTo). Their men carry these too
  through ours.perk_builds.
THE RE-RIM (done): fearsome.png is steel blue. The icon tool's own ACTIVE copy was stale: it now reads the fight's list and has --rerim
  (new plate under the same rig picture, no rig run; edge-only blend, never on the rim). Any future carried->pressed: run
  python3 tools/bohemia_cook_the_fifty_perk_icons_10_26_26.py --rerim, then EVERY PERK A PICTURE.
GATE: NO PERK OFFERED DOES NOTHING 35/0: N8a-l our half on the real page at his phone's profile (every number off ours.json), N9 the
  page says each and lights the shout's men. EVERY PERK A PICTURE 5/0. Merged with COMBAT 9's shield wall (ACTIVE holds both).
NEXT (in order): (1) the 12 still only a number: 6 ADDs that each need a mechanic first (BUILT LIKE A DOOR carry: the fall rolls fate
  at once; LEAVES A MARK and HEADHUNTER: the dial; SLEDGE WORK: cover never breaks; BOTTLE WORK: no tile throw; AXE WORK: shields
  take no damage, COMBAT's WAITS) and 6 FOLDs (THREADS THE NEEDLE, FINISHER, HARD HEAD, CARRIES THE WEIGHT, NO QUIT, BLOOD UP): give
  each a job one of Battle Brothers' own moves already has (Repel, Riposte, Footwork, the standard gave four this round), never a
  new percent; (2) his letter on D/E/F, then build it; (3) the LOOK X/Y/Z waits, default Y, not built; (4) CARGO POCKETS' +2 bag
  slots (the crew screen has two).
  ROUTED: SEES IT COMING's man is not DRAWN flat (ANIMATION / CHARACTER: a lying pose in the fight's sheets).
Main's own reds seen, not this lane's (same on main's tree): AUTO PLAYS SMART (H4 raiders walled 1), THE HIT CHANCE LOOK ('covers
  bspeed'), THE NEW ENEMIES (old_order), PAGES PUBLISH (943.94M bytes vs the 943.72M cap; this lane's builds add 26 KB of published
  code and the one card; PLUMBER, rule 512).
[bb Battle Brothers' own moves gave the jobs: Repel's push, Riposte's cut back, Footwork's free step, the standard's nerve, Taunt's cost]
[analog horror: the name they whisper is the one the radio still reads out at night, from a list nobody updated after the dollar died]

PERKS 2 (perks-two-01gkdyuv): 12/3 LATEST -- A BUILDING LANE FOR THE PERK TREE ONLY (rule 509(e)(f); CHARACTER 7 keeps the looks).
BUILD 12/3a - EVERY PERK DOES SOMETHING (ca1ffb939) and 12/3b - BATTLE BROTHERS HALF OF EVERY PERK, BUILT, NOT YET SEEN. VOTE perks2-the-implant-perks-12-3 (D / E / F). Record
records/BOHEMIA_PERKS_TWO_EVERY_PERK_DOES_SOMETHING_AND_THE_IMPLANT_CARD_12_3_26.md.
DONE: the 4 dead perks wired at the root, Battle Brothers' way (bb_all Student, Gifted, Resilient, Nimble from the library):
  STREET SCHOOL slices/BOHEMIA_FIGHT.html xpShare (experience() +20% under 11) + engine/bohemia_roster.js levelUp (a point at 11);
  NATURAL engine/bohemia_roster.js ON_TAKE.gifted (a waiting raise at the top of every no-star roll; the crew screen names it);
  SHAKES IT OFF fight lasts() (every timed bad effect asks it: whip bleed, tusk gash, needle, acid);
  LIGHT ON HIS FEET fight nimbleShare() in hitDamage, the health half (curve 0.4 + (weight-15)^1.23/100, Steam-sourced, trust 2 of 3,
  perks.json curve_source); wornRaw() split out of wornWeight() so Brawny does not move it.
  DECOY had no row in perk_translation.json so the level-up never offered it: added; THE PERKS ARE LIVE green 47/0 after a month red,
  struck from the quarantine, ratchet 379/301. CARGO POCKETS and QUICK HANDS re-marked live.
SECOND CUT (BUILD 12/3b): Battle Brothers' own half of 8 more perks was never read (AXE/MACHETE/SLEDGE/CHAIN WORK's sweep bonus via
  onSkill + perks.json on_skills; BOW WORK's tile via rangeOf, the ONE range every reader of a fighter's range now uses; POLE WORK 5 AP;
  ALLEY CAT +15 initiative; CLEAVER WORK's whip bleed 10). 11 numbers WAIT on moves the fight lacks (perks.json unread, COMBAT's): NO STEP
  FATIGUE in the fight at all (rules.json move_fatigue_per_terrain unread; KNOWS THE BLOCK's half and THE KNEE's MARCHES ON IT on the board
  wait on it), no Knock Out / Pound / Destroy Armor / Gash / Split Shield presses (a weapon strikes with its first skill and sweeps only), the
  cleaver's own bleed. The skins on his phone now say only what is true.
GATE: gates/no_perk_offered_does_nothing_gate.js (NO PERK OFFERED DOES NOTHING, in the suite) 22/0 (N6 every perk number read or its row
  says why, WAITS ceiling 11, may only go down; N7 the halves), --plant red on N3 and N6. A new perk row must be
  read by id in the fight's rules or the roster's ON_TAKE/perkNums, or the gate is red.
THE CARD: tools/bohemia_perks2_the_implant_perks_card_12_3_26.js (reuses the 12/2 tool's pieces, now exported). D leads (the part's own
  branch, no point, 7 perks, each wakes when learned); E (row 8, one slot, a point, 5); F (the part sharpens a perk he took, 5 pairs).
  Perks: knee MARCHES ON IT / CAUGHT STUMBLE; arm STEADY GRIP / WON'T LET GO; eye SEES THE FLASH; ear SWITCHED OFF; heart KEEPS TIME;
  the brain chip a story only (implants.json never_sold). BUILD NOTHING OF IT UNTIL HIS LETTER.
NEXT (in order): (1) the 24 number-only perks each a job (16 ADD, 8 FOLD; study s6): first those whose mechanic the fight already has
  (BOW WORK quiet vs sleepers, CLEAVER WORK's bleed when he walks, MACHETE WORK vs a miss, KEEPS YOU OUT's shove, AXE WORK's split),
  numbers in ours.json (the one table), a leg each in the gate; (2) his letter on D/E/F, then build it; (3) the LOOK X/Y/Z waits, default
  Y, not built; (4) CARGO POCKETS' +2 bag slots: the fight gives them, the crew screen has two.
  MIND (measured 12/3): an ADD that turns a carried perk into a pressed one (THE NAME THEY WHISPER's shout) changes its icon's rim
  (EVERY PERK A PICTURE holds the rim to the fight's ACTIVE list; the icons are COOK's, rendered by the rig): ask COOK / CHARACTER 7 for
  the re-rim in the same round, or build the carried ADDs first (READS YOU, KEEPS YOU OUT, DOOR MAN, SEES IT COMING).
Main's own reds seen, not this lane's: THE FIGHT READS ONLY SOURCED NUMBERS (86 typed), THE PATCH LAYERS (ECONOMY SIX's hooks, 'fill').
[bb Battle Brothers' four quiet perks are built as it built them, then nothing added]
[analog horror: the parts are pre-collapse medical stock with the clinic's asset tags still on; the knee logs every step to a dead server]

PERKS (perks-01gkdyuv): 12/2 LATEST -- HANDOFF READY. RULE 509 (a) TO (d), RESEARCH ONLY, DONE (no game file changed; the study, two VOTE cards,
a draft bank, a picture tool). Ask rows 839 and 840. Content c88fa5b69.
RECORD: records/BOHEMIA_PERKS_EVERY_PERK_CHANGES_HOW_YOU_PLAY_12_2_26.md. VOTE: perks-the-tree-12-2 (A Battle Brothers' tree, every
perk does something / B Cyberpunk's gates on our numbers / C A plus a branch his people teach) and perks-the-look-12-2 (X one
company file / Y the same file in his people's colour / Z each people its own record); kind verdict, pictures
records/target/perks_the_tree_12_2/the_tree.webp and the_look.webp, each card's first picture the first option's phone.
TOOL: tools/bohemia_perks_the_tree_cards_12_2_26.js (draws both sheets from the bank, the perk icons, the fight's sheets and the
measured people colours; writes cuts.json). BANK: banks/BOHEMIA_PERKS_THE_TREE_12_2_26.json (all 51 marked, a draft fix for each
of the 26 numbers, C's 13 people branches, Z's 13 records).
MEASURED (main a1b6721dd): 51 perks: 8 a new move, 17 change how he plays, 26 only a number (25 of 51 change what he does); row 2
is 1 of 8. THE FINDING: 4 are offered on his phone and do nothing (STREET SCHOOL and NATURAL read nowhere; SHAKES IT OFF and LIGHT
ON HIS FEET held yet offered by perkChoices). The level-up shows nine buttons from row 1, no tree, nothing of what comes next.
CYBERPUNK: 188 perks (156 named, every line from search excerpts); by count about half verbs like ours (73 of
147), but all 16 named capstones and 35 of 46 big perks are things to do and its percents hang under a big perk. CD Projekt's
lessons (509(d)): 'believability' (Amatangelo), a perk is 'to role-play a certain character through abilities' (Matyasik),
rework the core instead of layering fixes (Sasko); fit us: 7, do not: free refunds, use-to-level, their numbers.
ROUTED (record s10): CHARACTER 7 (the 4 dead perks: wire them or stop offering them; a bug, not a vote); UI SIX (the whole tree
on LEVEL UP whatever he picks, a clip per perk, the man in view); COMBAT + TUNING (the 16 ADD fixes, after A or C); WORDS (every
name an attempt); COOK THREE / DIRECTION (X / Y / Z after his letter); FACTIONS (C's 13 branches).
NOT REACHED, SAID: every full page was refused by this box's network (cyberpunk.net, pcgamer.com, fextralife, game8,
progameguides), so the whole Cyberpunk study rests on search excerpts with a 2/1/X trust mark per row; about 32 names are missing
(4 Reflexes, 4 Technical, about 8 Intelligence, about 16 Cool); no GameSpot or GOG interview on the perk rebuild exists that I found.
NEXT IF REOPENED: his letters on the two cards; then the chosen tree's full list (names, numbers, gates) for the building lanes.
[bb Battle Brothers' fifty were already half verbs: 8 buttons and a rule per weapon mastery; ours keeps that floor and asks the
other half to earn a job]
[analog horror: the skills card is a dead county form the company kept using; the office shut years ago and the stamps keep coming]
