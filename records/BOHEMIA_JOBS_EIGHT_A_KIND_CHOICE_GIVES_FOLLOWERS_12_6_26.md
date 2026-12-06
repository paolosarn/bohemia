# JOBS EIGHT: A KIND CHOICE SAYS WHAT IT GIVES, AND IT GIVES FOLLOWERS (VAMILY rule 538, Paolo 12/6)

His words: 'there's some options like, if you let people not give the stuff that they want to give you or something,
it says they will hear it or something. What an awkward fucking way to phrase it. We need to change that. But even
then, when it's they will hear it, and then I click it, I don't get more followers. Like that, I thought that was the
whole fucking point.'

Rule 556: researched first (Battle Brothers, then the real world), the cooked design below, then the build; the build
commit cites this record.

## 1. MEASURED ON MAIN (8989e679e), BEFORE

- The chip. slices/bohemia_road_events.js tagOf and slices/bohemia_place_visits.js tagOf print 'THEY WILL HEAR' on a
  choice whose only effect is a town's mood, and NOTHING about the mood when the choice also costs or gives something
  (the road's chip keeps two words: 'Give a gift: ten batteries' showed '-10 BAT · +2 FOOD' and hid that the town would
  like him more). 68 road choices, 10 place-visit effects, 22 quest-line choices and 22 job-leg choices carry a mood.
- The pay. Pressing it moved one town's bar through BohemiaJobKinds.settleJob, A JOB'S SETTLE, with a pretend job
  { from: town, id: 'road:<event>' }. Since JOBS 4 (12/4) that settle also pays the JOB's renown: so
  - 'favor' (35 road choices, his 'tell her to keep it'): BohemiaRenown has no 'favor' row: +0 followers.
  - 'civilian_contract_poor' (8 road choices: carry the sick man to town, walk her to the next town, help him an hour):
    -25 FOLLOWERS, a poorly done job's loss (Battle Brothers' -25), fed as 'The job for Caravans, half done.'
  - 'civilian_contract_done' (3 road choices, 15 side-quest endings): +50, a whole job, keyed once per event for ever.
  - and both of those pinned a nameless deed on his home's cork board and counted a job done in the camp's book.
  So the kindest acts on the road COST him followers or paid nothing, and the chip said 'THEY WILL HEAR'.
  The coordinator's 'BohemiaRenown is never called' is half true: it is called, through the job's door, with the wrong
  numbers. The cause is the road using the job's settle for a town's mood (rule 495(a): fixed at the root, below).

## 2. HOW BATTLE BROTHERS DOES IT (rule 499(h): first, then ours)

Read from the wiki in the library (reference/library/grok/wiki/PAGES_ALL.tar.gz):
- Three numbers, not one. RENOWN (bb_all/1679: how reliable and competent people judge you; contracts and fights),
  REPUTATION, the moral one (bb_all/1683: 'Do you show mercy to your enemies? Do you burn down farmsteads?', 0 to 100,
  Saintly to Dreaded), and each settlement's RELATIONS (bb_all/1670: Doing Them a Favor +15, Civilian Contract
  Completed +10, Poorly +5, Negotiation Fail -2.5, Minor Offensive Action -10, Offensive Action -20, Attacking Them -30).
  Our relations.json already holds that table and our road data names every mood by one of those acts.
- What a road event pays. Of 415 event pages, a kind choice nearly always pays +1 to +5 moral Reputation and +5 to +15
  Relations; the deeds the whole country hears also pay RENOWN, and then it is +25 (one contract's worth) or +50 for the
  brave one: Civilwar Hungry Hamlet ('Alright, let's give those poor folks some food': +3 Reputation, +25 Renown;
  standing up to the lord's men for it: +50), Sword Eater (pay him 5 crowns: +5 Relations, +25 Renown), Religious
  Peasants (+25), Greenskins Caravan Ambush (+25); and backing out of it after promising: -25 Renown. Walking past is
  '(nothing happens)', never a loss. Taking from the broken cart is -2 Reputation; helping it is +2.
- Battle Brothers shows the cost and the gain in the event's own result lines ('You gain', 'You lose'), never a
  promise you cannot read.
- Those renown events are rare (cooldowns 15 to 60 days). Ours fire two to four an in-game day of walking
  (BOHEMIA_ROAD_EVENTS.json director), so a kind road deed cannot be a whole job's +50 each time.

THE REAL WORLD: a kind act is told forward when it is seen and it cost the giver something; a refusal is mostly not
news; a cruel act travels further than a kind one (people repeat bad news more, the negativity bias), so a cruel act
loses about what a kind one gains, sized by how bad it was. Ours: Paolo merged renown and reputation into ONE count
(his 7/21 'one number', rule 470(b): FOLLOWERS), so a kind deed must move FOLLOWERS, which is his whole complaint.

## 3. THE COOKED DESIGN (what he sees, presses, gets)

- THE CHIP SAYS IT BEFORE HE PRESSES: '+12 FOLLOWERS · CARAVANS LIKE YOU'. A cruel one: '-8 FOLLOWERS · REDS LIKE YOU
  LESS'. A refusal: 'BLUES LIKE YOU LESS' (no follower number: nobody follows or leaves you for walking on). The town
  is the one the choice really moves (the same town the press moves, worked out the same way). The verb agrees with the
  name (REDS LIKE, CHURCH LIKES). The follower part never falls off the chip: it rides after whatever the choice costs
  ('-10 BAT · -2 FOOD · +12 FOLLOWERS · CARAVANS LIKE YOU'); the chip may take two lines.
- THE PRESS PAYS EXACTLY THAT, through BohemiaRenown (the one door), keyed once per press (the event or place, the
  choice, the town, the day), with the minstrel's rate on it like every other deed, rounded where paid (so the chip
  shows the paid number).
- THE RESULT LINE SAYS THE SAME WORDS AS THE CHIP ('+12 FOLLOWERS · CARAVANS LIKE YOU'), and that line is what the
  quiet card posts to the phone's FEED, so the deed says itself on the feed once (rule 523(d)), never twice.
- THE SIZE (records/target/bb/renown.json heard, TUNING's): Battle Brothers' own relation table (relations.json acts)
  times 0.8, so one number reads both ways (the town's liking and the people who follow):
    favor (the gift, the mercy, letting them keep it)       +12   (his own example number)
    civilian_contract_done (did their work for free)        +8
    civilian_contract_poor (a small help)                   +4
    negotiation_fail (said no, walked on)                   0     (Battle Brothers: 'nothing happens')
    minor_offensive_action (took it, turned her in)         -8
    offensive_action (hurt them)                            -16
    attack_them (started a fight with them)                 0     (a fight's name is the fight's own: won pays, a run costs)
  AGAINST A JOB (rule 523(g): a job is 26 to 85 followers): a favor is 14% to 46% of a job, a real fraction, never a
  rounding error; a road deed is never a whole job (Battle Brothers' +25 deeds are a season apart, ours are hours).
  A day of walking with one kind choice adds about +12 to a job's ~28 a day, x1.4 for a kind player; a cruel one -8.
- A SIDE QUEST'S ENDING is a finished piece of work for that town, not a road deed: a good ending (a kind act) pays
  a job done's followers (gains.civilian_contract_done, +50); a cruel ending pays the cruel deed's loss. (Before: +50
  for 'done' endings and -25 for the one 'poor' ending, by accident of the job's door.)
- A JOB'S OWN STEP (a leg's effect he did not choose there: the still burnt, the water delivered past the rivals) moves
  the town's bar and pays NO heard followers: the job's own card already says what the job pays (rule 523(b)); a choice
  he makes INSIDE a job (let the courier go, take half, pay the debt himself) is a deed and pays like the road, and its
  chip says so after the pay share ('40% PAY · +12 FOLLOWERS · NETWORK LIKES YOU').
- THE TOWN'S BAR moves through a new relations-only door (BohemiaJobKinds.hear: the queue the next town takes, the
  settled-acts trace the gates read). The job's settle calls it and adds the job's own renown, deed and camp count; the
  road never calls the job's settle again.
- 'THEY WILL HEAR' is gone from every chip; a gate holds it.

## 4. THE GATE (A KIND CHOICE GIVES FOLLOWERS, gates/a_kind_choice_gives_followers_gate.js)

Node, no browser (seconds): loads engine/bohemia_renown.js, slices/bohemia_road_events.js, slices/bohemia_place_visits.js
and the job kinds' hear door on a bench; for EVERY road event choice (85 events) and EVERY place-visit choice
(records/target/bb/real_places.json) whose chip names FOLLOWERS, presses it and checks the score moved by exactly the
chip's number and the result line carries the chip's words; a kind act pays more than 0, a cruel one less; no chip
and no source line says 'THEY WILL HEAR'; the heard table sits inside 523(g)'s band (a favor between a tenth and a
half of a job); a road mood never reaches the job's settle (no -25 for carrying the sick man).

## 5. NOT BUILT, ROUTED

- QUEST LINES ONE (slices/bohemia_quest_lines_map.js chip): 7 quest-line choices carry two moods (one faction pleased,
  another not); their chip passes only the first mood to tagOf, so the second town's followers are paid unannounced.
  The fix is one line in their chip (hand every mood: tagOf sums fx.moods, already built here).
- FACTIONS (slices/bohemia_envoys.js): the envoy's rob chip reads 'A FIGHT · THEY HEAR' (hard-coded); attack_them pays
  0 followers, so only the town part is true; BohemiaRoadEvents.heardTag(mood) gives the real words.
- The camp's 'job done' count and the home's cork-board deed no longer see road deeds or side-quest endings (they were
  never meant to: nameless deeds). A side quest ending as a pinned deed with its title is HOME BASE's to want.
</content>
</invoke>

## 6. SHIPPED (BUILD 12/6zzb - A KIND CHOICE GIVES FOLLOWERS, 93708f349; the stamp letter moved twice as two lanes landed first)

- As designed in s3, every piece in its owning module (rule 495(b)): the table renown.json heard (TUNING's), the pay
  engine/bohemia_renown.js heard/heardGain/heardPaid, the town's bar slices/bohemia_job_kinds.js hear (settle() is hear()
  plus the job's own), the words slices/bohemia_road_events.js heardOf/heardTag (exported; place visits and a job's talk
  read them), the press keyed 'road:<id>:<choice>:<town>:<act>:d<day>'.
- On the demo (tools/bohemia_jobs8_kind_choice_card.js): LUPE ORTIZ's 'Tell her to keep it.' read 'THEY WILL HEAR' on
  main's module and '+12 FOLLOWERS · CHURCH LIKES YOU' now; pressed, FOLLOWERS 0 to 12 on the bar and the answer line
  '+12 FOLLOWERS · CHURCH LIKES YOU'. The chip breaks between its parts on two lines, never inside 'CHURCH LIKES YOU'.
- THE GATE: A KIND CHOICE GIVES FOLLOWERS 11/0 (213 road choices pressed on their cards, 49 chips name followers and
  each paid exactly that; 35 place choices, 5 such chips; 62 moods heard through the relations door, 0 through a job's
  settle; planted 3/3). With it: THE ROAD KNOWS HIS PLACE re-aimed (its hook watched settleJob for the road's moods; it
  watches hear() now), demo upright 10/0; TWELVE MORE ON THE ROAD node 6/0; THE PLACES GET THEIR USE node 6/0; THE WHY
  LINE 20/0; A PLAIN WAY TO DROP A JOB 6/0; MORE FOLLOWERS 9/0 (both surfaces); THE NAME AT BATTLE BROTHERS PACE node 12/0;
  THE QUEST LINES node 9/0; DEMO BUILD, DEMO CURRENT, PAGES PUBLISH, VOTE TAB 66/0 green on the rebased tree.
- RED, NOT THIS BUILD: THE VOTE TAB IS NEVER CHOPPY N1/N3 (53.9 and 49.6 fps on the tap on MORE) is red on clean main
  (b9e43c146 checked out alone, the same two legs): WORDS THREE's gate, PLUMBER's frame walk.
- Rule 512: the build adds about 4 KB of script and one 137 KB picture under records/target (the VOTE card); nothing on
  the first download before NEW GAME grows but the script.

## 7. JOBS SEVEN'S NEXT (1): THE NEW KINDS' PHONE HALF (ask row 676, quarantined 11/21)

- MEASURED: the quarantine's reason was the clock ('timed out after 600s'), and under it the walk could never pass: since
  JOBS 4 (rule 506(a)) root out and break the ring post nothing under 1,500 renown (Battle Brothers' break_siege_action.nut
  and root_out_undead_action.nut), and the walk's new crew had 0, so two of its five kinds were never on any board.
- BUILT: tools/bohemia_jobs_the_new_kinds_on_the_phone.js --name (1,500 by default, PEOPLE ASK FOR YOU), the walk's one
  plant, said in the tool; gates/the_new_kinds_gate.js takes one surface held one way (demo-up, demo-side, alpha-up,
  alpha-side; P4 with demo-up), and the suite runs it as four entries, each a walk of five jobs played to the pay.
- On the demo upright, the five kinds now each play to the pay: root out (Remnants) +100, break the ring +100, get it +60,
  restore +70, find a person +30.
- THE WHOLE GATE, ALL FOUR SURFACES (1,189 s): N1 to N6 green; 18 of 20 jobs played to the pay. The two misses are both
  sideways and both the walk's: the demo's clerk 'Take it made no job' after four jobs on day 19 (alone, sideways, it
  took and paid on day 4; the map's target placement probed fine on days 4, 7 and 19); the alpha's finger found no
  'Take it' it could reach on the break-the-ring card (the card stands and the button is drawn).
- P3 RE-AIMED (stale since JOBS 2 11/26, __THE_CARD_READS_CLEAN__): it counted 'N fights' (the card no longer says it)
  and its number reader wanted no space after 'with', so it read 0 fights said and no number on any card and called
  every job a lie. It reads the stop lines now (a sure fight is a stop with a count, a maybe one that 'can come to' a
  fight; planted 2 said and 5 met is caught). What it finds is ONE REAL LIE, on both surfaces: the find-a-person card
  says 'The ones holding them: 1 lion' and the fight is 5 coyotes (jb-find-clerk at Reds). That is rule 554's ('what
  you are told is what you fight', BESTIARY ELEVEN this round) and JOBS' card; ROUTED, not loosened.
- THE SUITE: THE NEW KINDS walks the demo upright with the planted check, 283 s through the runner (was killed at 600 s
  every run); the other three surfaces by hand (demo-side, alpha-up, alpha-side). It stays QUARANTINED with the true
  reason (the lie, and the find-a-person step's flake: 1 run in 3 the clerk's card not up in 15 s); THE RED DEBT ONLY
  SHRINKS 4/0 (one line replaced by one line: splitting it into four entries would have grown the debt by three).
