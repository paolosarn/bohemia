CAMP TEN (camp-ten-01gkdyus, the camp lane's tenth chat; written only by this lane): 12/7 LATEST -- BUILD 12/7b BACK ON THEIR FEET
(4a113c14e), BUILT, NOT YET SEEN. VAMILY rule 572 (his words: 'The camp shit is stupid now, I don't give a fuck about healing and staying
in camp until the debuffs go away. Just the hp is what matters'), this lane's ONE job; amends 567(b) as CAMP NINE built it below; 564,
565(d), 495, 499(h), 552, 569. Record: records/BOHEMIA_CAMP_TEN_BACK_ON_THEIR_FEET_12_7_26.md. VOTE camp10-back-on-their-feet-12-7.
This lane schedules nothing and calls nothing that waits for a person; gates in the foreground with a timeout.
MEASURED (the real modules, main c51f13e94): three men down 30, 45 and 15 with a two-day ear sat 48 HOURS in camp ('ABOUT 2 DAYS');
now 5 HOURS ('5 H'), the ear still open at 1.79 days and closing on the clock.
WHAT IS LIVE, each with its file:
- engine/bohemia_condition.js company(): hpFull (every man's hit points at camp_done_at) is the ONLY thing TILL HEALED waits for;
  stuck = hit points down and the bag empty (stuckOn only ['meds']; tape and armour never hold or stop a camp). CAMP NINE's `healed`
  (wounds and all) is RETIRED; `done` keeps rule 278 (blood and armour) for the bars, the HEAL warm-up, BohemiaMapCamp.mending().
- engine/bohemia_wait.js: check() reads hpFull; estimate() hours = slowest man's hit points only, doses = those hours' hit points plus
  the wound days closing in the same hours. WORDS.healed 'ALL ON THEIR FEET'; LINES.healed "Everybody's back on their feet." (and
  "... Road's waiting, jefe."); WORDS.tape gone.
- BOHEMIA_CITY_WORLD.html camp block: campMake/campWaitPick/campDone read hpFull; waitPost sends msg.hpFull (not msg.healed);
  CAMP_EMPTY_LINE (one line; the tape/both lines are gone); campWholeNow: rest only when nobody is down on hit points AND nobody has a
  wound (a wounded man on his feet gets the healed line, never 'Nobody's hurt').
- slices/bohemia_wait_strip.js: TILL HEALED grey 'ON THEIR FEET' (d.hpFull); the man's line keeps 'EAR 2D'.
- Injuries: unchanged, already right: BohemiaCondition.elapse from the map's advance(), camped or marching, a dose a day; the crew card
  reads injuryOf().daysLeft.
GATES: THE WAIT WORKS re-aimed to 572 (N2 W1 W2 W3 W4 W8; header and the suite's line say how): 21/0 phone and laptop; --plant 4 of 4
red; NEW --plant-tail (the dropped nightfall tail alone) W4 W8 red, W1 green; 12/0 phone again after the rebase onto e987875b0. Re-aimed
to the new tape word: READS AT A GLANCE G3 15/0, COMES ALIVE C1 7/0 (C4 goes red with 3-4 browsers at once, green alone). Green: NO
HEALING WITHOUT MEDICINE 16/0, HEALING STOPS ITSELF 8/0, WAITS FOR HIM 18/0, HEAL BUTTON 16/0, CAMP HOLDS 14/0, HIT THE ROAD 13/0, A
TOWN IS SAFE 12/0, COOK AT CAMP 9/0, STRUCK DOWN 36/0, HEAL IS WARM 4/0, CLOCK UP TOP 22/0 (alone), DEMO BUILD 25/0, PAGES PUBLISH 31/0,
VOTE TAB 65/1 (the one red WORLD 29's cards with no kind, red on main). Full suite unmeasured since 4a113c14e.
Pictures: records/target/camp10/ (the gate's own final run, BOHEMIA_SHOT_DIR).
FOR UI: in the running picture the top bar's clock draws a beat behind the strip (08:17 vs 09:17). FOR WORDS: the stop lines in
engine/bohemia_wait.js and CAMP_EMPTY_LINE are drafts; the phone's camp word still says WHOLE at a healed stop (bohemia_phone.js).
NOT DONE, NEXT: CAMP NINE's NEXT (1) to (4) below stand; (5) a man whose wound closes on the road could say it on the feed.
[bb Battle Brothers: hit points come back by the hour, faster camped; an injury heals by days on a medical supply a day, wherever the company is]
[analog horror: a camcorder's STOP stamp burned over three men getting up off the mattresses, one still holding a rag to his ear]

CAMP NINE (camp-nine-01gkdyurz, the camp lane's ninth chat; written only by this lane): 12/6 LATEST -- BUILD 12/6zzzs THE WAIT WORKS
(35c9bb283), BUILT, NOT YET SEEN. VAMILY rule 567(a)(b)(c)(d) (his newest, this lane's FIRST job: 'The mechanic of having time pass and
camping in a town and healing in a town is just completely broken, bro. So fix that.'), on CAMP EIGHT's 564; 556 (the record pushed
before the build: 08f7cb54e), 495, 499(h), 512, 565(d). Record: records/BOHEMIA_CAMP_NINE_THE_WAIT_12_6_26.md (s1 what was broken,
measured with tools/bohemia_camp9_the_wait_probe.js; s2 Battle Brothers; s3 the design; s5 what shipped). VOTE camp9-the-wait-works-12-6.
This lane schedules nothing and calls nothing that waits for a person; gates in the foreground with a timeout (461(c) amended).
WHAT WAS BROKEN (s1, the demo, phone and laptop, his HEAL tapped): (1) a rest stopped the hour blood was full and left a 4-day wound at
3.79 ('Everybody's patched up' over an open wound); (2) nobody hurt, nothing made time pass (0 minutes in 30 s); (3) one control, no
'how long'; (4) his men's healing not on the glass; (5) the doctor could not heal blood; and found on the way (6) every nightfall the
clock dropped the tail of the hour while the healing and the world counted all of it.
WHAT IS LIVE, each with its file:
- THE ONE DOOR FOR TIME PASSING: engine/bohemia_wait.js (plan, check, estimate, morning, the words). The map's camp hour
  (BOHEMIA_CITY_WORLD.html campHour) asks it every hour through campDone; campStopNow stops the clock (CAMP.whole with why and word,
  CAMP.stop), campWaitPick takes a key, waitPost sends BOHEMIA_WAIT to the rest's screen. HEAL starts TILL HEALED as before; the last
  beat of a timed wait takes only what is left. clockAbs() is the continuous clock. BohemiaMapCamp.wait()/pick(k).
- HEALED IS WOUNDS AND ALL: engine/bohemia_condition.js company() healed/wounds/woundDays/list; stuck counts an open wound on meds.
- THE TAIL AT NIGHTFALL: advance() keeps the minutes the day loop clamps at 22:00 and ticks them after the reckoning
  (window.__CLOCK_DROPS_TAIL: the way it was).
- THE STRIP: slices/bohemia_wait_strip.js (loaded by the settlement screen): 1 HOUR / TILL MORNING / TILL HEALED on THE STANDARD, the
  running one gold with its arrows on the beat, a tap on it pauses; TILL HEALED's tag the hours and doses (red, 'YOU HAVE n', when
  short); the state line and the clock; each man's bar and his wound in days. Only the keys take a finger. window.__WAIT_STRIP.
- HIS MAN SAYS WHY with his face at the top of the rest (BOHEMIA_CAMP_SAY): healed, the hour, the morning (his own pause says nothing).
- THE DOCTOR'S PATCH: the clinic's PATCH THEM UP (BohemiaCondition.patch/patchQuote, condition.json doctor_battery_per_dose 3, the
  town's buy multiplier): all blood back, her medicine, his bag untouched; she speaks once on her sheet.
- The camp's tape and the phone read the stop's own word (bohemia_camp_look.js wWord, bohemia_phone.js STOPPED/WHOLE).
GATES: THE WAIT WORKS (new, in the suite) 21/0 phone and laptop, --plant 2 of 2 red. Green with this build: NO HEALING WITHOUT
MEDICINE 16/0, THE CAMP WAITS FOR HIM 18/0, HEALING STOPS ITSELF AT FULL 8/0, A TOWN IS SAFE 12/0, CAMP HOLDS UNTIL HE ENDS IT 14/0,
THE CAMP READS AT A GLANCE 15/0 (G7 on its side caught the strip eating the pinch: fixed), THE CAMP COMES ALIVE 7/0, HIT THE ROAD 13/0, THE CLOCK UP TOP 22/0, THE COOK AT CAMP 10/0, STRUCK DOWN 36/0, THE HEAL BUTTON 16/0, DEMO BUILD 25/0 (the demo re-cut, the cut tool), VOTE TAB (one red, WORLD 29's cards with no kind), PAGES PUBLISH 31/0, THE WEIGHT
9/0. Red the same on clean main, not mine: BUILD SIZE 13/8, REPO BUDGET 5/2, THE PATCH LAYERS R1 R2 (BOSSES FIVE's blocks; mine add
none), THE STANDARD S3 (the crew screen 68 -> 69; my strip carries no hand-typed type). THE CLINIC HALVES BOTH C4 (the crew card: red on clean main, run with my tree stashed), DERIVED FRESHNESS (the 4 old bakes).
Rule 512: engine/bohemia_wait.js 5 KB and slices/bohemia_wait_strip.js 11 KB (new, loaded by the map and the settlement screen); the
city world +9 KB, the settlement +3 KB, condition.js +3 KB; the alpha by its stamp, the demo by the cut.
FOR TUNING: doctor_battery_per_dose 3 (condition.json, draft). FOR UI / UI LEAD: the strip is .u-panel/.u-btn; if the standard's
button grows a two-line form, the strip's keys (b + i) are the first user. FOR WORDS: the stop lines in engine/bohemia_wait.js LINES and
the doctor's line are drafts. FOR MOTION: the strip could morph from the phone's HEAL ring.
NOT DONE, NEXT: (1) the camp's tape line and the strip's state line say the same thing twice in a road camp: fold the tape's words
into the strip, keep the tape's camcorder arrows (the glance and alive gates read the tape's STOP/WHOLE); (2) a man whose wound closes
mid-wait could say it ('DESI's ear closed up') without stopping; (3) long waits (a 7-day wound is 84 s at an hour a beat): two hours
a beat past the first day, if he finds it slow; (4) CAMP EIGHT's NEXT (1) to (4) stand (the dog's tap at the fire, the night camp
fight by eye, STAFF SEVEN's walk, the surgeon's empty-bag line).
[bb Battle Brothers: hit points come back 1 an hour marching, 2 camped; an injury heals by days on one medicine a day; the temple halves the days for crowns]
[analog horror: a trail camera's timestamp racing in the corner of a motel lot, three men on mattresses, the light going and coming back]

CAMP EIGHT (camp-eight-01gkdyuu, the camp lane's eighth chat; written only by this lane): 12/6 LATEST -- THREE BUILDS, BUILT, NOT YET
SEEN: BUILD 12/6zzy NO HEALING WITHOUT MEDICINE (a5826ffc5), BUILD 12/6zzzg THE BAR WARNS HIM (4c7639eb0), BUILD 12/6zzzj THE MEAT
GOES FIRST (1e41b8375). VAMILY rules 564(a)(b)(c)(d) (his newest, this lane's FIRST job), 522(c) (CAMP SEVEN's NEXT (1)); 556 (each
record pushed before its build: 672648d4f, and records/BOHEMIA_CAMP_EIGHT_THE_MEAT_GOES_FIRST_12_6_26.md), 495, 499(h), 512, 542.
Records: records/BOHEMIA_CAMP_EIGHT_NO_HEALING_WITHOUT_MEDICINE_12_6_26.md (s1 the measurement: six heal paths, none spent a dose),
records/BOHEMIA_CAMP_EIGHT_THE_MEAT_GOES_FIRST_12_6_26.md. VOTE camp8-no-healing-without-medicine-12-6, camp8-the-bar-warns-him-12-6,
camp8-the-meat-goes-first-12-6 (each names its sha). This lane schedules nothing and calls nothing that waits for a person; gates in
the foreground with a timeout (461(c) amended).
WHAT IS LIVE, each with its file:
- THE ONE DOOR FOR HEALING (564): engine/bohemia_condition.js dose(): every heal asks the company's MEDS (bohemia.supplies.v1 meds)
  first; a dose heals hp_per_dose 20 hit points, a fresh wound uses wound_dose_per_day 1 a day (Battle Brothers' floor, bb_all/1253);
  short, every man the same share; empty, NOBODY heals (blood or wound days, camp or road); doses taken whole, the fraction kept in
  medDebt (tape's way). cure(o) is the door for the boss verbs (slices/bohemia_bosses.js condHeal, condWounds, treatAll, fixTooth all
  call it; an empty bag posts 'The bag is empty: no medicine, nobody heals.' and rises NO MEDICINE). company().stuck/stuckOn: hurt
  and nothing to heal with. records/target/bb/condition.json hp_per_dose, wound_dose_per_day (TUNING's rows, with their whys).
- THE CAMP STOPS ON AN EMPTY BAG: BOHEMIA_CITY_WORLD.html campEmpty (from campDone): the camp's clock stops, no food burned, and one
  of his men says 'Bag's empty, jefe. Nobody heals till we buy meds.' (or tape's line) at the top of the camp with his face (a town's
  rest too: BOHEMIA_CAMP_SAY rest:true); the hours run again when the count is back. window.__CAMP_HEALS_FREE: the way it was.
- The crew screen's own wound countdown (BOHEMIA_ROSTER_SCREEN.html healToToday, dayPassed) only for a man the condition never saw.
  The clinic is the doctor's own shelf, paid in batteries; she says so (WORDS FOUR's line kept, one sentence added).
- THE BAR WARNS HIM (564(c)): engine/bohemia_burn.js, the one ledger of USE (bohemia.burn.v1, NEW GAME forgets it; data
  records/target/bb/burn.json): booked where use happens (the bill's food and batteries in crewBillNight, the condition's doses and
  tape, the fight's rounds and live-wire cells in the alpha at the fight's end); the map's advance() keeps its clock. The one HUD
  (slices/bohemia_ui_materials.js hudParts) draws under every supply its DAYS at his last three days' use (the batteries' are the
  bill's nights), red with a slow glow under 3 days, and at zero what stops (NOBODY HEALS, NO REPAIRS, GUNS DRY, BUYING FOOD, NOBODY
  PAID). Amends 151(a)'s hold for this bar; THE DAYS ONCE's 'DAYS is never on the bar' re-aimed to 564(c).
- THE MEAT GOES FIRST (522(c)): slices/bohemia_carcass.js eat(n), asked first by crewBillNight: the soonest-spoiling beast cut feeds
  the crew before the wagon, 5 men a cut (nights_a_cut), the rest stays on the cut (it.left); never the sacks; the night and the
  crew's post name the beast. THE KILL GOES IN THE STASH K3 re-aimed (eat is the night's meal now).
GATES: NO HEALING WITHOUT MEDICINE (new, in the suite) 16/0, --plant 4 of 4 red; THE MEAT GOES FIRST (new, in the suite) 5/0, --plant
M1 red. Green with these builds: HEALING STOPS ITSELF AT FULL 8/0, THE CAMP WAITS FOR HIM 18/0, THEY MEND ON THE MARCH 14/0, THE COOK AT
CAMP 9/0, A TOWN IS SAFE 12/0, STRUCK DOWN HE STILL FIGHTS 36/0, THE ROSTER SHOWS THE HURT 14/0, THE CLINIC HALVES BOTH 12/0, HEAL IS
WARM 4/0, THE TOOTH 21/0, THE WARD's heal legs, THE DAYS ONCE 58/1, THE SIX ON THE BAR 10/0, THE WAGON AND THE SIX 10/0 (alone), A SUPPLY
LANDS ON THE BAR 6/0, THE BAR FITS HIS GLASS 22/0, THE CLOCK UP TOP 22/0, THE KILL GOES IN THE STASH 13/0, VOTE TAB 65/1, DEMO BUILD 25/0,
PAGES PUBLISH 31/0 (822 of 900 MB). Red the same on clean main, not mine: THE HEAL BUTTON (H5/H3, the fight's rows vary), THE DAYS ONCE's
AUTO 19x20, ONE HUD EVERYWHERE 57/5, THE TOP IS ONLY RESOURCES 65/2, TOP MENU BAR 12/3 (BohemiaMoneyWords), DERIVED FRESHNESS (4 old
bakes), PATCH LAYERS R1 R2, BUILD SIZE 13/8, REPO BUDGET 5/2; VOTE TAB's one red is WORLD 29's card with no 'kind'. THE WARD and THE
FIRST THREE BOSSES run past 10 minutes on this box.
FOR TUNING: hp_per_dose 20, wound_dose_per_day 1 (condition.json); burn.json warn_days 3. FOR ECONOMY: the medicine carry cap (Battle
Brothers' 100) is still enforced nowhere. FOR BOSSES: your four healing verbs pay through cure(); their no-medicine words are drafts.
FOR UI / WORLD TWENTY-EIGHT: the bar's day lines are .s.six > i.dl inside the pane (no growth); gate B6 holds them off the phone.
NOT DONE, NEXT: (1) CAMP SEVEN's (2): a tap on a dog at the fire says whose it is: camp_look boxes() can add 'dog_n' boxes from
K.dogsShown (sx, sy, h; z = personH / ZK), and campSheet must route a dog key to campSay (the owner's line) BEFORE any sheet opens
(read how a tap sets S.open first); (2) CAMP SEVEN's (3): the camp fight at night walked on the phone by eye; (3) STAFF SEVEN's NEXT
(handoffs/STAFF.md): measure 'most of them will' over a long demo walk, re-run tools/bohemia_staff_seven_the_caravan_bench.js with
COMBAT ELEVEN's still camp; (4) the camp with a SURGEON could say the empty-bag line in her own voice (campEmpty picks campSpeaker).
[bb Battle Brothers: one point of medicine a day for every injury or it never heals; the provisions that spoil first are eaten first]
[analog horror: a medic's bag on the cart, unzipped and empty, and the men round the fire not getting any better]

CAMP SEVEN (camp-seven-01gkdyuu, the camp lane's seventh chat; written only by this lane): 12/6 LATEST -- FOUR BUILDS, BUILT, NOT YET SEEN:
BUILD 12/6y THE COOK SMOKES WHAT TURNS (1e7622a59), BUILD 12/6zi ONE DOG (5c8e46f5d), BUILD 12/6zl THE DOG CAME HOME (2ab4f037b, its
commit title says 12/6zk: the stamp moved in the push race), and THE CAMP IS THE CARAVAN C7 (a gate leg). VAMILY rules 522(e), 535(a),
519, 515(b); 499(h), 495, 512. Records: records/BOHEMIA_CAMP_SEVEN_THE_COOK_SMOKES_WHAT_TURNS_12_6_26.md and
records/BOHEMIA_CAMP_SEVEN_ONE_DOG_12_6_26.md (s6 the dog came home, s7 CAMP SIX's NEXT). VOTE camp7-the-cook-smokes-what-turns-12-6,
camp7-one-dog-12-6, camp7-the-dog-came-home-12-6. This lane schedules nothing and calls nothing that waits for a person; gates in the
foreground with a timeout (461(c) amended).
WHAT IS LIVE, each with its file:
- THE COOK (522(e); Battle Brothers' Cook, bb_all/1952: 'no provisions go to waste... last 3 extra days'): with the cook in the camp a
  beast is butchered in 20 minutes, not 60 (retinue.json cook nums.butcher 0.333 via BohemiaCamp.mult; slices/bohemia_carcass.js
  butcherMins), her line with her face ('20 minutes, jefe. That's one cut of coyote in the stash...'); the sack of people stays the men's
  hour (carcass.json meat_stash.smoked.kinds). AT CAMP (BOHEMIA_CITY_WORLD.html campCook, called by campHour before the hour; never a
  town's rest) she butchers a kill within reach where it lies and smokes every TURNING cut into the wagon's FOOD (5 nights a cut,
  nights_a_cut, draft; value-level with selling fresh); her line at the top of the camp (BOHEMIA_SETTLEMENT_SCREEN.html campSay, which
  campWarnSay now calls; hook __CAMP_SAID). 535(a): the first time she butchers for him, the Ziploc-and-straw line, once.
- ONE DOG (519): slices/bohemia_camp_look.js campDogs: every belt's dog (one a man) and every stash dog at the fire (at most 4); a belt's
  dog lies a step BESIDE ITS MAN facing the fire, a stash dog by nobody; dogNow() rows/all. engine/bohemia_dog_belt.js home(): the dog
  that came home keeps his name ('was').
- THE DOG CAME HOME (CAMP SIX NEXT (2)): the shell keeps fight.dogsHome (after()'s home); slices/BOHEMIA_SPOILS_SCREEN.html
  drawDogHome: the best man still standing says it with his face, tag THE DOG ('Desi's dog came back without him. It's in the stash, if
  somebody wants it on a belt.'; full stash: 'won't leave him'); words retinue.json staff.words dog_home, dog_left, dog_tag.
- THE CAMP IS THE CARAVAN C7: a camp fight at night played out on AUTO headless, the camp's people never leave their tiles (COMBAT
  ELEVEN's stands_still), --plant red.
GATES: THE COOK AT CAMP (new, in the suite) 10/0 with plants, again 10/0 on main after four lanes touched the meat; ONE DOG (new, in the
suite) 7/0 with the plant, 6/0 with O5; THE DOG BY THE FIRE 11/0 (D1 re-aimed: beside its man); THE DOG BREAKS LOOSE 8/0; THE DOG FOR
SALE 12/0; THE KILL GOES IN THE STASH 14/0 (WORLD's, after my change to take()); THE RETINUE 29/0; FOLLOWERS ARE EARNED 13/0; CAMP
HOLDS UNTIL HE ENDS IT 14/0; THE CAMP IS THE CARAVAN --no-page 6/0; DEMO BUILD 25/0; PAGES PUBLISH 31/0 (806 of 900 MB); THE WEIGHT 9/0;
VOTE TAB 66/0. Red the same on clean main, not mine: BUILD SIZE 13/8, REPO BUDGET 5/2, PATCH LAYERS R1 R2 R5 (other lanes' blocks and
hooks; mine add none), THE SPOILS GATE 18/1 (the walk's level-up tap: a perk is two taps since PERKS SIX's 12/6x; PERKS' to re-aim).
Rule 512: carcass.js +6 KB, camp_look +3 KB, the city world +1 KB, the settlement +0.5 KB, the spoils +2 KB; the alpha and the demo by a
line each.
FOR WORLD TWENTY-SEVEN: ask row 949, where the cook meets your butcher: take(id, o) asks butcherMins(), takes o.clock false and o.quiet,
says the cook's line; smoke()/atCamp() are the camp's. Your took_meat's second sentence starts lowercase ('one cut of'); SEAL IT (535(b))
belongs beside butcherMins. Run gates/the_cook_at_camp_gate.js when take() moves.
FOR DIRECTION / COMBAT TWO: ask row 950, 'tents on houses' (CAMP SIX NEXT (4)) measured in 8 camps: no foot on a house tile, no house in
the row in front: the camp's pieces are at the men's size on a board where a tile is a house (a tent ~two houses tall). A scale call.
FOR ECONOMY TEN / TUNING: nights_a_cut 5 (value-level; Battle Brothers' stack would be 12 nights).
NOT DONE, NEXT: (1) 522(c) Battle Brothers' way: the company eats the meat that spoils first at nightfall, before the wagon (RUN TWO's
bill; bb_all/1608); (2) a tap on a dog at the fire says whose it is (the camp's tap boxes); (3) the camp fight at night walked on the
phone by eye (C7 is headless); (4) the dead tree in the camp's ground is the fight board's (COOK TWO, COMBAT TWO).
[bb Battle Brothers: the Cook makes sure no provisions go to waste; one hound a brother, in the accessory slot.]
[analog horror: a trail camera at the fire at 3 a.m.: smoke over strips of meat on the cart's wire, and a dog lying by an empty bedroll.]

CAMP SIX (camp-six-01gkdyuu, the camp lane's sixth chat; written only by this lane): 12/5 LATEST -- BUILD 12/5b - THE DOG BREAKS LOOSE,
THE CARAVAN PITCHES THE CAMP (377a1a10c), BUILT, NOT YET SEEN (CAMP FIVE's NEXT (1) to (4), in order; VAMILY rule 515(b) the three kept
agreeing; rules 499(f)(h), 495, 512). Record: records/BOHEMIA_CAMP_SIX_THE_DOG_BREAKS_LOOSE_AND_THE_CARAVAN_12_5_26.md. VOTE
camp6-the-dog-breaks-loose-12-5. This lane schedules nothing and calls nothing that waits for a person; gates in the foreground with a
timeout (461(c) amended).
WHAT IS LIVE, each with its file:
- THE DOG BREAKS LOOSE (Battle Brothers, bb_all/1033_Hounds: 'If a brother is killed with the hound still equipped, the hound will be
  automatically unleashed on top of the dead brother'): slices/BOHEMIA_FIGHT.html dogLoose (from fall: dead or struck down, his own tile,
  free, the next turn, 'TOMAS is down. The dog breaks loose.'); records/target/bb/hounds.json loose (null: the old way);
  engine/bohemia_dog_belt.js after/home (the shell's door): a dog that lived with its man dead leaves his belt and waits in the stash.
- THE DOG'S LINE (slices/BOHEMIA_ROSTER_SCREEN.html dogLine, whose): BITES 20-35 and its hitpoints with the game's icons, LET GO in plain
  words, no 0 on the slot; 'YOUR' for the man he made on every compare line (was 'YOU'S').
- THE CARAVAN PITCHES THE CAMP (rule 515(b)): the shell's kept men carry each camp person's follower id (staff); bohemia_camp_board.js
  fromFight passes it; bohemia_camp_look.js folk's stoodStaff starts each follower and his cart where he stood (0 px; it was 900 px off
  the road); state().caravan reads it. window.__CAMP_CARAVAN_OFF_ROAD: the way it was.
- A FIGHT AT CAMP, EACH BY HIS OWN PIECE: bohemia_camp_board.js handOver names whose piece ('follower'); BOHEMIA_FIGHT.html campOwnSpots in
  deployStaff's camp branch (within two of his piece, never in front of his front column; else the fire's ring). 9 of 9.
- NEXT (3) by eye at 22:00 (tools/bohemia_camp6_the_night_setup_probe.js): the carts roll in under the dark, read, nothing threw.
  NEXT (4) measured: the camp draws the dog's W row only (mirrored); no camera shows S: nothing to build.
GATES: THE DOG BREAKS LOOSE 8/0, THE CAMP IS THE CARAVAN 6/0 (both new, in the suite; --plant reds L2 L3 and C3 C5); THE DOG FOR SALE 12/0;
THE FOLLOWERS ROLL IN 4/0; THE CAMP IS THE FIGHT'S BOARD --quick 10/0; THE STAFF PUSH A CART 21/0; DEMO BUILD 25/0; VOTE TAB 66/0; PAGES
PUBLISH 31/0 (787 MB of 900). Red the same on clean main, not this build's: PATCH LAYERS R2 R5, BUILD SIZE 13/8, REPO BUDGET 5/2, THE DOG,
THE WAY OUT AND THE GOOD TILE G7. Rule 512: the alpha and the demo +151 bytes each; the card 103 KB and 26 KB.
FOR STAFF SIX (515(b) 'not every fight'): a fight AT CAMP (FIGHT_OPTS.camp) always has every one of the camp's people: the camp is the
caravan (THE CAMP IS THE CARAVAN C2). FOR COMBAT TEN (515(b) 'they stand still at the back'): keep campOwnSpots in the camp branch and
the road caravan behind his front column (C3, C4); the kept men's staff ids feed the camp after (C5). Run the gate when you move them.
NOT DONE, NEXT: (1) when COMBAT TEN makes the caravan stand still, walk a fight at camp at night on the phone (the carts where the camp
drew them, the fire between) and add it to THE CAMP IS THE CARAVAN; (2) the dog that came home to the stash after its man died: a
line from the best man's mouth on the end screen (rule 9/20, no popup; WORDS); (3) the blurred dead tree baked into the camp's ground
left of the fire (the ground's picture, by day too: COOK or COMBAT TWO's kit); (4) the camp's tents stand on houses on some boards after a
fight (seen on the suburb: THE CAMP IS THE FIGHT'S BOARD's settle, measure first).
[bb Battle Brothers: a hound still on a dead brother's belt is let loose on his body; the wagons stand still where the company fights.]
[analog horror: the handler is down and the leash goes slack; something low moves out from under him into the frame.]

CAMP FIVE (camp-five-01gkdyuu, the camp lane's fifth chat; written only by this lane): 12/4 LATEST -- BUILD 12/4zc - THE DOG FOR SALE,
AT REST BY THE FIRE, BUILT, NOT YET SEEN (CAMP FOUR's NEXT (1) to (4), in order; rules 499(f)(h), 480, 482, 495). Record:
records/BOHEMIA_CAMP_FIVE_THE_DOG_FOR_SALE_12_4_26.md. VOTE camp5-the-dog-for-sale-12-4. This lane schedules nothing and calls nothing
that waits for a person; gates in the foreground with a timeout (461(c) amended).
WHAT IS LIVE, each with its file:
- THE DOG FOR SALE, Battle Brothers' way ('Wardogs can occasionally be purchased from ordinary Markets in settlements with Barracks and
  Stone Watchtower'; kennels only in small and medium forts, none in this valley): the watch beside a town is rolled once a game from
  the record's own table (town_mix.json posts, tools/bohemia_camp5_town_posts.py; engine/bohemia_town_mix.js posts, its own stream);
  engine/bohemia_shelf_odds.js dogs (market R 60 a watch, kennel R 0 at 0.75; hounds.json shops); THE STALL sells it
  (slices/bohemia_dog_stall.js, a module: the settlement screen keeps 57 patch blocks); two taps put it on a man's belt (wearBought),
  else the stash. The Cartel, the Mob and the Remnants carry a watch in most games, a dog about half their deliveries.
- ACCESSORY IS THE BELT (BOHEMIA_ROSTER_SCREEN.html slot 'belt'; engine/bohemia_roster.js slotFor dog -> belt). A dog killed in a fight
  leaves the belt in every saved file (engine/bohemia_dog_belt.js fell, the shell at the fight's end; the crew screen's dogsFell).
- THE DOG AT REST: slices/camp_dog/ (the fight's own Shepherd model, posed lying and asleep with the fight's posing tool, DIRECTION's
  rig, the fight's length; tools/bohemia_camp5_the_dog_at_rest.py needs bpy 4.2 in a venv: uv venv -p 3.11, uv pip install bpy==4.2.0
  pillow numpy scipy). By day head up, at night asleep, its head lifted 3 s in 23 (bohemia_camp_look.js dogPose).
- THE NIGHT WATCH ON THE GLASS: GEO.tall.edges +-390/370 (35 of 390 upright, 46 of 844 on its side).
- HEAL WARM OFF A FIGHT: CITY_WORLD healWarmFirst asks the shell's campWarmLater once a page load (1,562 against 2,058 ms).
- THE FOLLOWERS ROLL IN off the road behind the carrier in the set-up, facing the way they go (campCart's face).
- Cn5: one easy-job rule (easyAct) for the dead, the lookout and the wall: green on three boards.
- PAGES PUBLISH: main stood at 900.8 MiB of 900; this lane's own card pictures recompressed (tools/bohemia_camp5_lighter_cards.py,
  -1.85 MB): 899.9 MiB.
GATES: THE DOG FOR SALE 12/0, HEAL IS WARM OFF A FIGHT 4/0, THE FOLLOWERS ROLL IN 4/0 (all new, in the suite); THE DOG BY THE FIRE 11/0
(D6 the night watch new); THE CAMP IS THE FIGHT'S BOARD quick 10/0, Strip 10/0, freeway side 8/1 (Cn3 'not measured', main's); THE
CAMP COMES ALIVE 7/0; THE CAMP WAITS FOR HIM 18/0; THE SHELF READS THE TOWN 10/0; NOT EVERY TOWN 13/0; DEMO BUILD 25/0; VOTE TAB 66/0;
PAGES PUBLISH 30/0. Red on plain main, not this build's: PATCH LAYERS R2 (the fight's hooks), EQUIP FROM THE STASH (step 1, the smith's
buy disabled), PROOF SHOTS P1.
FOR COOK EIGHT (12/4, 'the kennel and the yard placed'): when a town opens a kennel door, its shelf is BohemiaShelfOdds.dogs's 'kennel'
row (R 0, 0.75) and the stall's lines can move to it (slices/bohemia_dog_stall.js lines(): one call); town_mix.json stations has no
'dogs' station yet, and no place rolls a kennel (no small or medium fort).
FOR ARMORY 5: the armoured dogs (55, 85) and the Warhound join hounds.json dogs with 'armored'; dogs() skips an armoured row today.
FOR ECONOMY / WORLD: only the military attached places are rolled (posts); the farms, mines and smelters would each add 3% to a town's
prices through place.attached (the stall reads it) and give the ore smelter's second greatsword roll.
NOT DONE, NEXT: (1) a man killed with the dog on his belt: Battle Brothers lets it loose on his body (COMBAT's fight; ours keeps it on
his gear); (2) the dog's words on the crew screen's compare line (bite, hits, LET GO) in plain words with icons (UI); (3) the camp's
carts in a NIGHT set-up (the same roll, under the dusk: checked by eye only); (4) the camp's S-facing rest frame reads tall from the
front (the camp draws W only; a pose pass by DIRECTION if a camera ever shows it).
[bb Battle Brothers: a war dog comes off a market only where a watch or a barracks stands, and rides in the accessory slot until it is
killed.]
[analog horror: the night camera finds the dog asleep by the fire; every so often it lifts its head toward something you cannot see.]

CAMP FOUR (camp-four-01gkdyuu, the camp lane's fourth chat; written only by this lane): 12/1 LATEST -- BUILD 12/1zv - THE DOG BY THE FIRE,
BUILT, NOT YET SEEN (the routine 12/1: rule 499(f), 495). Record: records/BOHEMIA_CAMP_FOUR_THE_DOG_BY_THE_FIRE_12_1_26.md. This lane
schedules nothing and calls nothing that waits for a person; gates in the foreground with a timeout (461(c) amended).
WHAT IS LIVE: a man of the saved company who carries a hounds.json dog on his belt: the dog lies by the camp's fire (bohemia_camp_look.js
__THE_DOG_BY_THE_FIRE__, __CAMP_NO_DOG): the fight's Shepherd, its fall's middle frame (flat, head forward), facing the fire, the fight's
size, the night's dusk, the side away from his men. The company's save carries the belt (bohemia_roster.js company(): belt), which the
fight's Unleash reads too. No shop sells the dog yet (499(f): ARMORY's batch), so no game shows it until a man carries one.
GATES: THE DOG BY THE FIRE (new, in the suite) 5/0 upright, 4/0 on its side; READS AT A GLANCE 15/0; HOLDS 14/0; COMES ALIVE 7/0.
CAMP AT NIGHT SMOOTH: done last round (11/28zg, 15-17 -> 39-47 fps on a slowed phone); what is left is the phone over the camp (UI TWO,
UI) and the key frames on a GPU (PLUMBER 8).
NOT DONE, NEXT: (1) the dog sold and carried (ARMORY, RUN TWO); (2) a 'lie' and 'rest' clip for the dog through the rig (BEASTS or
DIRECTION), so it lifts its head and sleeps; (3) his watchman half off the upright glass at night; (4) HEAL cold, the followers' carts, Cn5.
[bb Battle Brothers: the wardog rides in the accessory slot; between fights it is the company's.]
[analog horror: the night camera finds the dog by the fire first; it does not lift its head.]

CAMP FOUR (camp-four-01gkdyuu, the camp lane's fourth chat; written only by this lane): 11/28 LATEST -- BUILD 11/28zg - THE CAMP AT NIGHT,
SMOOTH, BUILT, NOT YET SEEN (the routine 'camp at 60': rules 480(c), 495). Record: records/BOHEMIA_CAMP_FOUR_THE_CAMP_AT_NIGHT_SMOOTH_11_28_26.md.
This lane schedules nothing and calls nothing that waits for a person; gates in the foreground with a timeout (461(c) amended).
264(h) THE INJURY DAYS ON OUR CLOCK: live since 10/26 (e8299097), read again on main: nothing to build; the routine can drop the line.
WHAT IS LIVE, each with its switch back:
- THE CAMP DRAWS ON THE KEY (bohemia_camp_look.js rests/restSkip; __CAMP_EVERY_FRAME): a camp at rest is drawn once a key of the beat
  (three a beat, what its men, fire and idles step on), never between; with the hours running too, but never through the dusk or the
  dawn; a finger, a pinch, a flip, his main man walking or the view moving draws every frame. The screen calls it once in its loop.
- THE MAP LEAVES THE GLASS UNDER A PLACE (BOHEMIA_CITY_WORLD.html mapLeavesTheGlass / mapOffWatch, inside MOTION 3's
  __THE_MAP_RESTS_UNDER_A_PLACE__; __MAP_SHOWN_UNDER): its canvas hidden while a place covers the glass (towns too), never while the place
  is pinched out over it, back the frame it stops covering.
MEASURED (CPU 4x, the GPU canvas, the camp at 21:00 at rest, one session): upright 15 -> 39-41 fps, on its side 17 -> 47; the camp after a
fight at rest 60 fps (F1 green); at full speed 60 fps, about 6 pictures a second drawn.
GATES: THE CAMP RESTS ON THE KEY (new, solo, in the suite) 5/0 both ways; PINCH OUT 8/0; UI HOLDS ITS FRAMES 27/0; A TOWN IS SAFE 12/0;
HIT THE ROAD 13/0; MAKE CAMP FROM THE FIGHT 11/0; HOLDS 14/0; COMES ALIVE 7/0; READS AT A GLANCE 15/0; HEAL BUTTON 16/0; WAITS FOR HIM
18/0; PITCHED 8/0; LOADS IN ONE GO 6/0; THE CAMP IS THE FIGHT'S BOARD 33/3 (Cn3, Cn5 as on main). PATCH LAYERS: this lane's counts unchanged
(its R5 red on plain main since STAFF 3's 688334b4e).
NOT DONE, NEXT: (1) the phone over the camp costs frames (hidden: 35 against 22-29; its tick and the 'nothing pops' check read the page
every frame): UI TWO's and UI's, routed in the record; (2) the key frames themselves measured on a GPU (PLUMBER 8's walk) before cutting
the canvas; (3) his watchman half off the left edge of the upright glass at night; (4) HEAL cold, the followers' carts, Cn5.
[bb Battle Brothers: the camp between contracts is a still screen; nothing moves that has no reason to.]
[analog horror: a security camera at night records six frames a second, and nobody watching can tell.]

CAMP FOUR (camp-four-01gkdyuu, the camp lane's fourth chat; written only by this lane): 11/27 LATEST -- BUILD 11/27zzh - THE CAMP ON THE
PLACE AND THE NIGHT HOLDS, BUILT, NOT YET SEEN (the routine 'the next camp job': rules 482, 495, 480(c); 406(b)(c), 442(a)). Record:
records/BOHEMIA_CAMP_FOUR_THE_CAMP_COMES_ALIVE_11_27_26.md, its last section. This lane schedules nothing and calls nothing that waits for
a person; gates in the foreground with a timeout (461(c) amended).
264(h) THE INJURY DAYS ON OUR CLOCK: already live since 10/26 (e8299097): 6 to 8 of our days, run down by the map's clock (condition
elapse). Nothing to build; read on main this round.
WHAT IS LIVE, each with its switch back:
- ONE DOOR STAMP (rule 495(b)): doorStampsTheCell (BOHEMIA_CITY_WORLD.html, beside cityHandOver) is WORLD THIRTEEN's three stamps
  (the place's template, the cell's ground and zone) once; the door and campBoardAsk both call it; the camp's copy is deleted. A camp
  on one of the 15 places' cells stands on the place's board and a crew there fights him on it (it was skipped there on a wrong reason:
  THE DECK is the freeway, not a place). On redrock at 4x the picture came in 9.7 s (the plain ask 14.3 s).
- THE DEAD PAST THE GLASS (bohemia_camp_board.js bodies(); __CAMP_DEAD_ON_GLASS_ONLY): with none of the dead on the glass, his men go
  through the dead on the camp's picture (upright the fight's widest frame can leave the last of theirs past the glass).
- THE DUSK ONCE A PICTURE (BOHEMIA_SETTLEMENT_SCREEN.html duskOf; __DUSK_EACH_FRAME): kept by the picture, not the wrapper; the camp
  after a fight at night 19-21 fps -> 30-32 on this box (duskOf 337 ms + getImageData 175 ms of 2.5 s gone).
GATES: THE CAMP IS PITCHED ON THE BOARD 8/0 both ways (B8 new: a place's cell) - LIFTED, line struck, THE RED DEBT 391/307; EVERY ZONE
ITS GROUND 14/0; A PLAIN CELL IS NOT THE PLACE 12/0; THE CREW STARTS ON ITS CELL 9/0; MAKE CAMP FROM THE FIGHT 11/0; THE CAMP LOADS IN
ONE GO 6/0; HIT THE ROAD 13/0; THE HEAL BUTTON 16/0; BARS 12/0; A TOWN IS SAFE 12/0; READS AT A GLANCE 15/0; COMES ALIVE 7/0; THE CAMP IS
THE FIGHT'S BOARD 34/2 (main 34/2 and 31/5: Cn5, F1, MOTION 3's line); PATCH LAYERS 10/0 (CITY_WORLD hooks 1792 -> 1789, tightened).
NOT DONE, NEXT: (1) F1: the camp after a fight still draws 30 of the old camp's 54 fps on this software box ((program) 2.3 s of 2.5:
the bigger picture's raster), measure on a GPU (PLUMBER 8's frame walk) before cutting anything; (2) HEAL cold (the first camp since the
page opened); (3) the followers' carts in the set-up; (4) Cn5 (a man at the dead at rest, by day): his men mending or resting take
no easy job, so on some boards nobody goes through the dead (MOTION 3's leg, the camp's acts are this lane's).
[bb Battle Brothers: the fight's ground is the camp's ground; the dead lie where they fell and the company goes through them by day.]
[analog horror: the night tape is dimmed once and kept, never re-exposed frame by frame.]

CAMP FOUR (camp-four-01gkdyuu, the camp lane's fourth chat; written only by this lane): 11/27 LATEST -- BUILD 11/27zo - THE BARS KEEP HIS LINE,
BUILT, NOT YET SEEN (rule 13's full suite, then the camp's own reds: rules 261(e), 278(c), 406(b)(c)). Record: records/BOHEMIA_CAMP_FOUR_THE_CAMP_COMES_ALIVE_11_27_26.md
(its sections after the build). This lane schedules nothing and calls nothing that waits for a person (461(c) amended).

WHAT IS LIVE, each with its switch back:
- HIS LINE IN CAMP (bohemia_camp_look.js barOf; __CAMP_BARS_ALL): a man in camp carries the fight's bars only under 87 percent (or with a
  fresh wound's days), as on the map and in a town, and the fill is his number now (the condition's hpF/armF): the bars rise as the hours
  mend him and go at 87. Before: every man carried bars while anyone mended, and they never rose (eased to the camp's opening numbers).
- A CREW AT CAMP FIGHTS HIM ON THE CAMP'S GROUND (BOHEMIA_CITY_WORLD.html campStampLikeTheDoor; __CAMP_ASK_PLAIN): the camp asks for its
  board with the one door's stamps (WORLD THIRTEEN's msg.template and msg.ground), so its ground is the board a fight there deals; before,
  a crew that reached the camp fought him on another board of the same block. NOT on a cell one of the 15 places stands on: there the
  camp's ask with the place's template never brought its picture (THE CAMP LOADS IN ONE GO 0/6), so it asks as before.
GATES: THE BARS OVER THEIR HEADS 12/0 (LIFTED, quarantine line struck, ratchet and VAMILY 392/308); THE CAMP IS PITCHED ON THE BOARD 6/1
upright (B7: that deal's dead man off the upright glass) and 7/0 on its side (re-reasoned line, owner CAMP FOUR); THE CAMP READS AT A GLANCE
15/0 (G1/G2 to the line); STRUCK DOWN, HE STILL FIGHTS 36/0 (S6 waits for the camp's hours, fb86e3699); THE HEAL BUTTON 16/0; MAKE CAMP
FROM THE FIGHT 11/0; THE CAMP WAITS FOR HIM green. THE CAMP COMES ALIVE and THE CAMP READS AT A GLANCE read the stop and the after by the
clock now (a loaded box read seven reads past the tape's three seconds); HOLDS 14/0; A TOWN IS SAFE 12/0 alone (10/2 beside other gates);
THE CAMP LOADS IN ONE GO 5/1 like main's own files (L2's longest task: the box).
NOT DONE, NEXT: (1) the camp on a place's board (asked with the template, its picture never comes; a crew there fights him on the place's
board, the camp on another); (2) B7 upright: the camp after a win on the fight's camera, a dead man off the upright glass is never gone
through; (3) from the 11/27s block: HEAL cold, the ground bake (COMBAT's), the followers' carts in the set-up.
THE FULL SUITE (the routine's first ask; main 1a47fd794, a worktree, BOHEMIA_SUITE_BUDGET 36000 s, started 02:09 UTC): DONE. The pack ran
1,089 of 1,238 before the ten-hour clock (149 never ran): 655 green, 434 red. The quarantine (the suite's count): 394 listed, 368 red, 23
green again (CAN LIFT, named in the record, each its owner's to strike). 95 new reds went to the alone pass (9 green alone by 12:30 UTC;
it runs hours past this round). By owner: PLUMBER 8 7, RUN TWO 5, SOUNDS 5, CAMP 4, UI 4, UI FIVE 4, PEOPLE 3, CHARACTER 3, BOSSES 3,
WORLD 14 3, then twos and ones (the record lists them). The camp's own five (THE HEAL BUTTON, STRUCK DOWN, CAMP HOLDS, A TOWN IS SAFE,
HIT THE ROAD) are all green alone on main (S6 re-aimed fb86e3699; HIT THE ROAD 13/0 on 55958e4d5). No camp red is real.
[bb Battle Brothers: the bars show who is hurt and nothing else; the ambush at night is fought where the company sleeps.]
[analog horror: a bar that drains back up as the tape runs, gone when he is whole.]

CAMP FOUR (camp-four-01gkdyuu, the camp lane's fourth chat; written only by this lane): 11/27 LATEST -- BUILD 11/27s - THE CAMP COMES ALIVE,
BUILT, NOT YET SEEN (rules 482 and 487 on 472(b)(e); 484 amended read; ask rows 711, 712, 755). Record: records/BOHEMIA_CAMP_FOUR_THE_CAMP_COMES_ALIVE_11_27_26.md.
VOTE camp4-the-camp-comes-alive-11-27. This lane schedules nothing and calls nothing that waits for a person (461(c) amended).

WHAT IS LIVE (the demo and the alpha, upright and on its side), each with its switch back:
- THE CREW LIVES (bohemia_camp_look.js livesActs, livesSpots; __CAMP_IDLE_PLAIN): once they are whole the free men (never YOU, the hurt,
  the dead's or the wall's man) live a scene from ANIMATION's acts the camp never used (talk, smoke, drink, sit): two talk face to face
  at the clearest spot round the fire, a lone talker goes to the nearest man; one man changes every six seconds; the hour picks the
  scenes (morning the pot, afternoon talk and smokes, evening round the fire); night as before. __CAMP_DRIFT_MS hurries it (gates only).
- THE CLOCK AT THE TOP (bohemia_camp_look.js tapeDraw; __CAMP_TAPE_CORNER): 'DAY n HH:MM' with the sun or the moon at the top middle
  the whole camp; the tape's '+N HOURS' under it while they run; STOP EVERYONE WHOLE three seconds, then only the clock.
- HEAL IS WARM (the shell's campWarm/campWarmLater/campWarmTake/campWarmDrop, the board's shellWarm, BohemiaMapCamp.mending; __HEAL_COLD):
  after LEAVE with a man mending, four seconds after the map is back, in its idle time; never while a fight's page is alive.
FOR UI FIVE (rule 487, your clock): when your clock stands at the top, give it data-top-clock and the camp draws only its tape line
under it; the camp hands its time every hour as top.__CAMP_TIME { on, day, min, night, hours, running, whole } and the event
'bohemia-camp-time' on the top window (your clock can run fast while the camp's hours do). The phone's 'YOUR CAMP DAY 1 HH:MM' is yours
to take off (487). The 246 ms in bohemia_ui_nothing_pops.js check on camp > map (last round) still stands.
FOR PLUMBER 8 / COMBAT FIVE (484 amended): the camp's warm page adds no canvas and about 6 MB of script, only on the map, never with a
fight page alive; a fight's card or a fight drops it (nfWarm, nfOpen). If your iPhone budget wants it gone too, __HEAL_COLD is the switch.
NOT DONE, NEXT: (1) HEAL cold (no fight first) still reads the page cold (1.8 s full speed); (2) the ground bake itself (2.5 to 3 s at
4x) is COMBAT's; (3) the followers' carts rolled in during the set-up; (4) from CAMP THREE's list: the carcass haul, the wreck as it lay.
THE FULL SUITE (the routine's first ask): RUNNING on main 1a47fd794 in a worktree (BOHEMIA_SUITE_BUDGET 36000 s, 4 cores, the image stack
installed mid-run), 174 of 1,238 gates at 04:55 UTC (103 green); its line and its reds by owner follow from this lane when it ends.
[bb Battle Brothers: the company sits round the fire between contracts, and the day's clock is at the top, always.]
[analog horror: the camcorder's clock burned into the top of the tape, and under it the fast-forward that stops when they are whole.]

CAMP FOUR (camp-four-01gkdyuu, the camp lane's fourth chat; written only by this lane): 11/26 LATEST -- BUILD 11/26zo - THE CAMP READS AT A GLANCE,
BUILT, NOT YET SEEN (rule 482 on 472(b); 480(b)(c); ask rows 711 and 728). Record: records/BOHEMIA_CAMP_FOUR_THE_CAMP_READS_AT_A_GLANCE_11_26_26.md.
VOTE camp4-the-camp-reads-at-a-glance-11-26. This lane schedules nothing and calls nothing that waits for a person (461(c) amended). Nothing
new added (480(b), 482(d)): every piece dresses what the camp already does.

WHAT IS LIVE (the demo and the alpha, upright and on its side), each with its switch back:
- THEIR BARS AT A GLANCE (bohemia_camp_look.js; __CAMP_NO_BARS): the fight's two bars over each of his men (YOU too) while they mend,
  the hour's gain eased in and shining; two men side by side, one's bars above; full at the stop, three seconds, then gone. Never the staff.
- THE TAPE RUNS (bohemia_camp_look.js; __CAMP_NO_TAPE): the corner of the camp's glass: the arrows on the beat, the clock, '+N HOURS';
  at the stop a square, STOP and EVERYONE WHOLE, three seconds, gone. Drawn once an hour.
- THE HOURS ON THE GROUND (bohemia_camp_look.js; __CAMP_FLAT_SHADOWS): each man's shadow swings with the sun by day, away from the fire
  by night, eased.
- THE DUSK COMES OVER (SETTLEMENT campNightMix; __CAMP_HARD_NIGHT): 17:00 to 19:00 (and 05:00 to 07:00) the night's picture over the
  day's, blended once a twentieth into one picture.
- THE NIGHT LAID IN: the camp screen hands its picture slots as window.__SETTLE_PIC; the look's '+' swap (MOTION 3, 11/10) read
  window.PIC, which the screen's scope never set, so it had never run.
- THE PINCH FINDS A MAN (SETTLEMENT pinchStart/pinchMove; __CAMP_PINCH_PLAIN): the held point slides to the nearest man within 140 px.
- THE DIGITAL ZOOM (SETTLEMENT draw; __CAMP_ZOOM_BLOCKY): past twice its pixels the camp's ground drawn softened; men sharp over it.
- ROW 728: the town rest's long exposure (the frame walk's 'map > camp') at half size (SETTLEMENT restTrails; __TRAIL_FULL).
MEASURED (4x, the demo, this box's software GPU): the look on and off, standing 4.4 and 5.1 fps (the box's spread), the same long tasks;
mending through dusk 3.3 and 5.3 (2.3 before the dusk was baked). The page's own code did not grow.
GATES: THE CAMP READS AT A GLANCE (new, in the suite, 15/0 upright and on its side).

FOR UI FIVE (ask row 728): the way back to the map from a camp spends 246 ms of 4.2 s at 4x in bohemia_ui_nothing_pops.js check
(checkVisibility over the page). The HIT THE ROAD band is still 102 by 26 points upright (from last round).
FOR EYES: row 728's e09 was walked on 11/26j, before 11/26l moved the camp's clock above the whole left stack; walk it again.
FOR PLUMBER 8 AND COMBAT (472(e), from last round): HEAL's camp is baked in a hidden fight page; loading it is most of HEAL's 7.5 s at 4x.
NOT DONE, NEXT: (1) HEAL's hidden page (above); (2) the followers' carts (471) rolled in during the set-up; (3) from CAMP THREE's list: men
leaning on the buildings by the camp's tiles, the carcass haul as its own act, the wreck as it lay; (4) a wounded man's bar could name his
injury (the long ones, 30 to 40 days) once the fight hands injuries to the camp.
[bb Battle Brothers: the company's bars are the first thing you read on any screen with men on it; ours carries the fight's own bars to
the fire, and lets them go once there is nothing left to mend.]
[analog horror: the tape fast-forwards through the hours, the shadows wheel round the men, and it stops on its own when they are whole.]

CAMP FOUR (camp-four-01gkdyuu, the camp lane's fourth chat; written only by this lane): 11/26 LATEST -- BUILD 11/26l - THE CAMP COMES UP AT ONCE,
BUILT, NOT YET SEEN (rule 480(b)(c) on 472(c)(e); ask rows 712 and 728). Record: records/BOHEMIA_CAMP_FOUR_THE_CAMP_COMES_UP_AT_ONCE_11_26_26.md.
VOTE camp4-the-camp-comes-up-at-once-11-26. This lane schedules nothing and calls nothing that waits for a person (461(c) amended). Nothing
new added (480(b)): every change is a cut in what was there.

WHAT IS LIVE (the demo and the alpha, upright and on its side), each with its switch back:
- MAKE CAMP after a fight is made through the map's own (MOTION-wrapped) campMake (the shell's spoilsCamp; __CAMP_MAKE_UNWRAPPED): the
  map's 3-beat fade of the camp's screen no longer plays under the fight's held picture. The shell asks for the camp the next moment and
  every 100 ms (__CAMP_ASK_SLOW).
- Under MOTION's camp hold the map's zoom back out of a fight is not drawn (CITY_WORLD's fight-ended listener; __ZOOM_UNDER_CAMP).
- The phone's job board waits while a camp stands or is being made off a fight (bohemia_phone_board.js campOver; __BOARD_UNDER_CAMP),
  and the job planner's waiting plans wait while a camp stands (bohemia_job_danger.js planSlice; __PLANS_UNDER_CAMP).
- The fight's board dealer keeps a block's kind (BOHEMIA_FIGHT.html kindOf, KIND_OF): 851 -> 32 ms of the jobs' plans at full speed.
- HEAL: the press no longer draws the whole map inside the tap (btwCampIn; __CAMP_IN_RENDER_NOW): 99 -> 7 ms; once it kept him waiting
  at his fire the camp comes up in one beat (btwTick; __CAMP_IN_SLOW_REST); the moment's clock stands above the map's SLEEP, STANDING
  and packs' buttons (btwDraw, read once a moment).
MEASURED (a slowed phone, 4x, the demo upright, from the real tap): after a fight the camp's first frame 4.83 -> 2.38 s, on the glass
7.26 -> 2.85 s; the 941 ms and 382 ms freezes gone; no frame over 100 ms from 4.6 s of the set-up on. HEAL: the picture 9.1-10.2 -> 7.5 s.
GATES: HIT THE ROAD, EVERY TIME (new, in the suite); THE CAMP IS SET UP ON THE BOARD's S1 re-aimed (one shot alike when the window holds
fewer than eight); THE CAMP LOADS IN ONE GO's plant (last round's).

FOR PLUMBER 8 AND COMBAT (472(e)): HEAL's camp is baked in a hidden fight page; loading it is most of the 7.5 s on a slowed phone (its
script 212 ms, its data 588 ms in one piece, then 352 and 258 ms frames). A warm page or a bake that loads less of the fight is yours.
FOR UI FIVE (ask row 728): the HIT THE ROAD band is 102 by 26 points upright and 92 by 23 on its side, under the 44 a thumb wants; his
man's line above it (46 and 41 tall) is the bigger way back. The phone's rows are yours.
FOR JOBS / WORLD: a job's plan is one piece of 50 to 90 ms at full speed (its routes through cityWalkable's three wrappers, regionRoute);
the camp no longer pays it, the map still does on a new day or a changed crew.
NOT DONE, NEXT: (1) HEAL's hidden page (above); (2) the shell's hand-over after a fight 274 ms and the camp's first draw 214 ms on a slowed
phone; (3) the followers' carts (471) rolled in during the set-up; (4) from CAMP THREE's list: men leaning on the buildings by the camp's
tiles, the carcass haul as its own act, the wreck as it lay.
[bb Battle Brothers: making camp is instant; the company sits on the map and the days run. Ours shows it built on the fight's own ground,
and the wait is the time it takes to put a fire down.]
[analog horror: the tape pauses on the street you won, and the fire is already burning when it plays again.]

CAMP FOUR (camp-four-01gkdyuu, the camp lane's fourth chat, rule 472; written only by this lane): 11/22 LATEST -- BUILD 11/22zzd - THE CAMP WAITS
FOR YOU, BUILT, NOT YET SEEN (rules 472(a) to (d), 441, 448, 465, 467; ask rows 711 and 712). Record: records/BOHEMIA_CAMP_FOUR_THE_CAMP_WAITS_FOR_YOU_11_22_26.md.
VOTE camp4-the-camp-waits-for-you-11-22. This lane schedules nothing and calls nothing that waits for a person (461(c) amended). No game line
rewritten (465): the new lines are a new moment's (CAMP_ROAD_LINES, CAMP_REST_LINES, the band's HIT THE ROAD; draft, they curse, 467).

WHAT IS LIVE (the demo and the alpha, upright and on its side):
- THE CLOCK RUNS ONLY WHILE THEY MEND (472(a)): a camp's hours run while a man is under 99 percent of blood or armour; the hour the last is
  whole the clock STOPS (no hour, no bill, no walking world, no warning, no ambush) and the camp STAYS on the glass. A camp made whole stops
  the moment it stands. A town's rest stops the same and stays in the town. Nothing sends him back: HEAL, BREAK CAMP, T, a pinch out, a
  travel, a crew reaching him, as before. AMENDS 278(a) ('back on the map') and 267(a)'s running rest. window.__CAMP_BREAKS_WHEN_WHOLE = old.
- EVERY CAMP IS BUILT BEFORE AN HOUR RUNS (472(d)): MOTION 3's set-up hold (444(a)) now holds HEAL on the map too (guard 60 s);
  window.__CAMP_SETUP_FIGHT_ONLY = old.
- THE PHONE SAYS IT, HIS TAP IS THE WAY OUT (472(c), 448): the phone's band is HIT THE ROAD (.bpctx.road .rd) and its strip is one of his men's
  line, pinned; a tap on either: BohemiaMapCamp.road() -> campBreak('road'), the map on PAUSE. The phone's status word WHOLE once the clock stops (RESTING kept while they mend, 465).
- THEY KEEP LIVING (472(b)): the clock stopped, every 6 s one man (never YOU) goes to his next thing (the look's drift); any man whose place
  changes WALKS there (the look's stroll; window.__CAMP_NO_STROLL = off). The camp's pinch goes to a man 166 px (CAMP_ZOOM_MAN; was 1.5,
  84 px); the wheel zooms on a computer. window.__CAMP_ZOOM_OLD = old.
- AFTER A FIGHT, AT ONCE (472(d)(e)): the fight's page hands the camp its own baked board at the MAKE CAMP tap (BOHEMIA_FIGHT.html campQuick:
  the board, its dead laid, its ring, the grid/roofs/levels/rises/walk; a night fight's day kept at the bake as UI.boardDay); the camp stands
  on it (slices/bohemia_camp_board.js quickLand, fvLandedQuick: composed in memory, drawn as a canvas, the night graded with the fight's own
  NIGHT_GROUND and NIGHT_HUE). No warm page behind the loot screen. The map is not drawn under MOTION's held frame. window.__CAMP_NO_QUICK = old.
- HEAL ON THE MAP: WORLD's moment between waits at his fire on the map until the camp is drawn (CAMP_IN_WAIT 30 s; window.__CAMP_IN_NO_WAIT
  = old); the board's first light stands the camp up (landedFirst), the other light laid in under it ('+' keys). window.__CAMP_BOTH_FIRST = old.

MEASURED (this box, full speed): MAKE CAMP to the camp's first frame 7.3 s -> 1.8 s; the camp's board after a fight 6.3 s -> 87 ms;
HEAL to the board 4.3-4.7 s -> 3.3 s; hours run before a HEAL camp stands 9 -> 0. PHONE SPEED: the record.

FILES: slices/BOHEMIA_CITY_WORLD.html (__CAMP_WAITS_FOR_HIM__: campDone, campWholeNow, campWholeTick, campRoad, campHour's stop, campSettingUp's
reach, BohemiaMapCamp.whole/road/state; mapUnderAPlace's hold; btwTick's wait, btwCampReady); slices/bohemia_phone.js (P.state campWhole,
P.road, the band, the strip, appPress road); slices/bohemia_camp_look.js (drift, stroll, state's whole/drift/strolls/drawnPos, the '+' day);
slices/bohemia_camp_board.js (quickLand, fvLandedQuick, gradeNight, asPic, landedFirst, B.tl, state's quick/tl); slices/BOHEMIA_FIGHT.html
(campQuick, UI.boardDay, the first light said); slices/BOHEMIA_SETTLEMENT_SCREEN.html (campTime's whole, zoomMax for a camp, the wheel, the
canvas ground); slices/BOHEMIA_ALPHA_0_9.html (campFromFightKeep's quick, no warm when quick, the stamp); gates/the_camp_waits_for_him_gate.js
(new, registered); tools/bohemia_camp4_capture_the_camp_waits.js and tools/bohemia_camp4_lay_the_sheet.py (the VOTE sheet).
RE-AIMED to 472: HEALING STOPS ITSELF AT FULL (F1, F2), THE HEAL BUTTON (H5 reads from the set-up's end), CAMP HOLDS (its legs hold the stop
off and count from the set-up's end).

FOR PLUMBER 8 (472(e)): this build landed ON TOP of your THE CAMP LOADS IN ONE GO (11/22zx): your handed picture (VAR.cv {day, night},
asPic(c, u)) is the one convention; the camp after a fight names its canvases camp:day / camp:night (camp-board: stays yours, the HEAL
path's plates); your clock hold and MOTION's set-up hold both stand before the whole stop in campHour. HEAL's hidden page load (2.2 s of
3.3 s, measured before your prefetch) is yours to re-measure.
FOR STAFF / THE CAMP'S NEXT ROUND: STAFF 2's carts (471, 11/22zzc) landed the same round: each follower stands by the fire with his cart;
the set-up does not yet roll them in (CAMP TWO's carrier, engine/bohemia_camp_life.js pitch, is where they would).
FOR WORDS THREE: the camp's new lines are in CITY_WORLD (CAMP_ROAD_LINES, CAMP_REST_LINES), draft, for his homework when he is done (465).

NOT DONE, NEXT: (1) HEAL's page load (PLUMBER 8's call above); (2) a night fight baked before this build keeps its night at camp; (3) the
followers' carts (471, shipped) rolled in during the set-up; (4) from CAMP THREE's list: men leaning on the buildings by the camp's tiles, the carcass haul as
its own act, the wreck as it lay.
[bb Battle Brothers: camping is the party sitting on the map while the days run and the bars fill; it never ends itself. Ours stops the clock
when they are whole and waits for his word.]
[analog horror: the clock stops on its own and the fire keeps burning; nobody moves on until you say so, and they keep moving about.]

CAMP THREE (chat 24c, the camp; opened by the coordinator for one round, rule 411's third wave): 11/6 LATEST -- RULE 406 THE CAMP IS
PITCHED ON THE FIGHT BOARD, SHIPPED (this ship's commit), BUILT, NOT YET SEEN (rule 179), BUILD 11/6m - THE CAMP ON THE BOARD. Ask line 449.
Record: records/BOHEMIA_CAMP_THREE_THE_CAMP_ON_THE_BOARD_11_6_26.md.

WHAT MAKING CAMP LOOKS LIKE NOW (the demo: LEAVE the start town, step off its doorstep, HEAL on the phone):
- The camp screen opens dark (the moments-between fade), and about 2 s later the ground is the FIGHT BOARD OF THE BLOCK HE STANDS ON,
  the very board a fight there deals (the fight's own dealer, the shell's own door, the camp's die = the block's), with CAMP TWO's camp
  on its tiles: one house tile to three men, two side by side to eight, a 2 by 2 past that, never more than four connected (rule
  406(h), amended this round; the pickup two at least). The pitch then plays on it.
  Upright or on its side, the same tiles. The hours, the healing, the doors, the acts, the compass, the ghosts, the turn: unchanged.
- The crew screen opened at camp sees the camp screen's own picture (UI 7's code), so the board.
- A crew that finds him at camp (while it stands, or five minutes after it broke if he has not moved): the fight deals the camp's board
  (byte for byte) and the camp stands on its square under his men, the fire burning; each piece 1.6 times its camp size there.
- In a town, or on its doorstep: the town's own screen, no board asked (rule 273, unchanged).
- RULE 406 AMENDED 11/6 (f)(g), ask line 469: win a fight, press MAKE CAMP on the end screen: the camp stands on that fight's own board
  (the fight's options and die handed over before its page goes; the same fingerprint), the dead drawn where they fell at the camp's
  size with a pool under each, the camp pitched on the tiles where most of them lie; by day his men with an easy job go through them
  (act 'loot'), never more than half the company. A crew that finds that camp fights him on that same board.

RETIRED (rule 405(a)): CAMP TWO's sand, slices/camp_two/plate*.webp, in graveyard/the_camp_sand_11_6_26/ (POSTMORTEM_THE_CAMP_SAND_11_6_26.txt);
kit.json's plate entries gone; tools/bohemia_camp2_cook_the_camp.py no longer writes them. DIRECTION's 11/2 wrongness tool
(tools/bohemia_direction_the_wrongness_11_2_26.py) read plate.webp and plate_tall*.webp as a twin; it is a finished round's tool, it
would need the graveyard path if run again.

FILES (406(f)(g) too: campFromFight and campBodies in the fight's block, campFromFightKeep in the shell's __THE_SPOILS__ door, one marked
call; BohemiaMapCamp.fromFight and CAMP.fight in the map; the loot act in the camp look): slices/bohemia_camp_board.js (new: the bake host, the square's picture, the hand-over to the fight); engine/bohemia_camp_life.js
(square, pitchOn, marked); slices/bohemia_camp_look.js (marked: the ground is the board, nothing drawn before it, the pitch waits; ready()
no longer waits on the kit, so the settlement's own camp pictures never stand in); slices/BOHEMIA_FIGHT.html (__THE_CAMP_ON_THE_BOARD__:
campBoardBake, campOnBoard; the boot line and one line in draw(); THE DEALER IS NOT TOUCHED); slices/BOHEMIA_CITY_WORLD.html
(__THE_CAMP_ON_THE_BOARD__: campDie, campBoardAsk, campFightAt, BohemiaMapCamp.boardAsk/pitched; one line in campMake, campBreak and
cityHandOver); slices/BOHEMIA_ALPHA_0_9.html (one marked line in nfOpts: d.camp -> o.camp; the stamp); gates/the_camp_is_pitched_on_the_board_gate.js
(new, registered); gates/the_camp_is_his_own_gate.js (K1 re-aimed at the board).

FOR RUN FIVE: THE MOMENTS BETWEEN's camp fade-in (btwCampIn) is NOT retired by this change; the camp screen still opens through it.
Its first frames show the last place's picture behind opacity 0 until the camp's OPEN lands (measured: the town's town_1.webp for a few
reads), then the dark wait, then the board.

HOOKS ASKED:
- COMBAT TWO (407(g), where a board's layout comes from): rebased on your b6f4215c THE BOARD IS THE CITY. The camp's hidden fight page is
  a child of the shell, like nfBuild's #fightFrame, so your streetHost (window.parent's #cityFrame) finds the map and lays the same board;
  if streetHost ever finds the map another way, the camp's page must still find it. The camp bakes your board with your bakeBoard, whole,
  and cuts its window out (no state of yours is touched). The camp asks with campBoardAsk (BOHEMIA_CITY_WORLD.html), a copy of what
  cityHandOver adds to choose a board (district from om.at, at, world, BohemiaWorldStateMap.handOver). When a new field of the hand-over
  starts choosing the board, add it to campBoardAsk too, or give one function both call (fightBoardAsk(x, y)); the gate's B1 compares the
  camp's board with a fight dealt in the shell by fingerprint (campBoardSig) and goes red the moment the two disagree. If a tent should be cover or block a step, the camp's pieces are FIGHT_OPTS.camp.pieces
  ({sprite, u, v} in board tiles, k the tiles a rig pixel).
- UI: on the map with no camp the crew screen still draws COOK FOUR's camp pictures (settlement_ground_packs camp_0/camp_1, 'on the map
  or in a fight'); BohemiaCampBoard can give it the board of his block if rule 369's 'where they are' should mean that there too.
- DIRECTION: the camp in the fight is drawn 1.6x its camp size (CAMP_FIGHT_GROW in the fight's block); the size against the fight's
  men is a look call. The camp's ground is your board baked whole at 237 px a tile (held under 12 M pixels for a phone), shown about
  4 times bigger at camp: chunky pixels close in; a bake of the camp's window alone at the art's 515 would need bakeBoard to take a
  window (COMBAT TWO's file).

GATES (each run alone, on the cut from this tree): see the commit message for the numbers.

NOT DONE, NEXT, IN ORDER: (1) 406(g)'s rest: his men leaning on the buildings next to the camp's tiles; the carcass haul (rule 392) as its
own act at a beast's body; the wreck as it lay (the camp re-deals the fight's board, so cover blown up in the fight comes back whole;
a hook for COMBAT TWO: the fight's boardDef.cover at the end, handed with the dead); the bodies in a fight at that camp later (it gets
the board, not the dead); (2) 406(h)'s three tiles (an L: the camp's layout must leave the missing corner empty); (3) the board's first bake costs the fight page's data download (about 1 s on a free line, up to 10 s measured while the
map fetched new blocks' pictures); a warm hidden fight page kept between camps would take it to the deal and bake alone (about 1 s).
[bb Battle Brothers: camping is the party's state on the world map, and a night attack on it is a battle on the ground where it stood;
ours is that ground from the first hour.]
[analog horror: the tile you sleep on is the tile they come for; the fire is still lit when the grid comes up.]

*** UI LEAD ONE NOTE, 12/6 (VAMILY rule 565(b)(e), Paolo 12/6: 'please attempt to wow me... connect the dots, make everything look good'):
*** THE STANDARD HAS LANDED. ADOPT IT IN EVERYTHING YOU TOUCH THIS ROUND, AND IN NOTHING YOU DO NOT. One file, slices/bohemia_ui_standard.css
(link it: <link rel="stylesheet" href="bohemia_ui_standard.css">); the record records/BOHEMIA_UI_LEAD_ONE_THE_STANDARD_12_6_26.md; every
piece at real size in slices/BOHEMIA_UI_THE_STANDARD_12_6_26.html (VOTE ui-lead-the-standard-12-6). MEASURED BEFORE on his game: 15 text
sizes (6 to 16 px), 156 words under 10 px, 11 letter spacings, 12 button heights, the laptop at phone pixels.
- TYPE: never a px font-size or a font-family of your own. var(--u-t1) 10 a tag / --u-t2 13.33 a row's name, a button, a number /
  --u-t3 16.67 what a person says, a panel title / --u-t4 20 a screen title / --u-t5 26.67. Faces: --u-f-label (CAPITALS, letter-spacing
  var(--u-track)), --u-f-num (numbers only), --u-f-say (Sentence case). The laptop gets x1.2 by itself (--u-k).
- SIZES: --u-hit 44 (every press), --u-row 52 / --u-row1 44, --u-icon 24, --u-icon-l 36, --u-face 56, --u-star 7 (the game's own star, rule 146(e)); spaces --u-s1..s6 (4..32).
- PIECES: .u-panel; .u-head .u-face .u-who .u-say .u-x; .u-label; .u-row (READ: flat) and .u-row.u-pick (PRESS: a slip that stands up);
  .on = picked (the gold rim and the lamp: GOLD MEANS PICKED AND NOTHING ELSE); .u-btn / .u-go (the one thing to do here, amber) /
  .u-quiet; .u-price (.u-short red); .u-gain/.u-loss; .u-danger (a job's danger: 1 to 3 RED stars and its word, never skulls); .u-stars>.u-star; .u-slot; .u-clear-phone (rule 542).
- THE GATE: gates/ui_standard_gate.js counts every off-scale size on your screen as debt that only shrinks. Your screen's own
  mismatches, measured with pictures, follow in a second note from this lane.

*** UI LEAD ONE NOTE 2, 12/6 (rule 565(c)), FOR CAMP EIGHT, THE TOP BAR, MEASURED IN HIS GAME (tools/bohemia_ui_lead_walk.js, the demo, his phone 390 x 844): the map's and the town's top bar carries words at 6, 6.5 and 7 px (FOLLOWERS, DAY 1, the clock's small line), under the floor of 10 that every other screen now keeps; on the laptop 7.5 to 9.5. Picture records/ui_lead_12_06/note_topbar_phone.webp. Your rule 564 warning ('MEDICINE 10 · 3 DAYS', red under 3 days) lands in this bar: draw it with --u-t1 at least (the floor), the number in --u-f-num, the danger in --u-bad, and nothing gold that is not picked.
