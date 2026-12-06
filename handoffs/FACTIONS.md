# FACTIONS (written only by the FACTIONS lane)

## FACTIONS TWO, 12/6/26: THE LEADERS TALK TO EACH OTHER (VAMILY rule 527, with 526, 499(h), 495, 512), BUILD 12/6h (91638d0a2), BUILT, NOT YET SEEN
His words: 'I wanna see the characters really interact with each other more, like the leaders of settlements interacting with each
other... I want the world to feel like it's interacting with each other too'. Record: records/BOHEMIA_FACTIONS_TWO_THE_LEADERS_TALK_12_6_26.md.
VOTE factions2-the-leaders-talk-12-6 (two real board shots: a leader telling his deal, a betrayed leader asking for the job).
Gate THE LEADERS TALK (gates/the_leaders_talk_gate.js, in the suite, about 6 min; 'static' runs S1 to S9 in seconds).
- MEASURED BEFORE: the thirteen towns are the faction seats; the man at every board was 'THE ELDER' with no name; nothing a town did
  ever reached another town; the feed had no row for it; the arrival card is never opened by the map, so the BOARD is where he talks.
- BATTLE BROTHERS FIRST (record s2, bb_all quotes in leaders.json school): houses with generated leaders that feud and war (routes
  severed), caravans and patrols between real places, situation cards that move prices, shelves and men, one tavern rumour free.
- THE DATA: records/target/bb/leaders.json (one file a modder edits): 13 seats (THE BOSS, THE COLONEL, EL PATRÓN, THE CONVOY BOSS, THE
  PASTOR, THE HANDLER, THE CHAIRMAN, THE SPEAKER, THE LOUDEST, THE HOST, THE KING HOBO, THE COORDINATOR, THE FOREMAN; tempers from the
  graph's canon notes), standings from the graph (permanent war never makes peace), 9 acts (trade, envoy, marry = a hostage, feast =
  a third town SHORT ON FOOD, debt_of_bodies = a debt paid in men, threaten = tribute, feud = road cut and patrols, make_peace,
  betray = across a tie only), 11 Battle Brothers situation cards, mouth / gossip / shop / job lines (draft), bosses.ties EMPTY.
- THE ENGINE: engine/bohemia_leaders.js, pure: the history is the campaign code + the day, walked from day 1 (he comes back to a
  valley that went on without him; a reload is the same). at(), mix(), parties(), roads(), jobs(), events(), ties(), bossFell().
- THE MAP: slices/bohemia_leaders_live.js (one script tag in BOHEMIA_CITY_WORLD.html; it loads the engine, the file and the faces
  only after NEW GAME): fires each day's acts into the feed (BohemiaFeed.fire, last four at most), hands visit(name) to the town.
- THE TOWN (BOHEMIA_SETTLEMENT_SCREEN.html __THE_LEADERS_TALK__): the board's keeper IS the leader (his rolled face and name, no
  surname twice); the first board tap of a visit he says what he did lately (never over a shut house or 'none left'); the web's
  cards stand with the town's situations (traitMult reads them); the bar's free rumour leads with the newest meeting; the stall
  says a price the leaders moved; a deal opens a drawn shut gear shop, a feud shuts the weaker side's (never the last door).
- THE FEED: 10 rows in tools/feed/BOHEMIA_FEED_ROWS.json (leaders_*), built by FEED's tool; THE FEED IS ALIVE 15/0 headless.
- THE BOARD (slices/bohemia_board_shelf.js, 3 hooks): leaders.json jobs.rows join the shelf; a betrayed town asks first, names
  the betrayer; the client is the betrayed town's own leader (the screen's webClient). Kinds: recover-return, clear-crew, free.
- MEASURED AFTER: 40 games x 60 days: 1.10 meetings a day, a feud in 40, a betrayal in 33, a feast in 40, a marriage in 40;
  Remnants and Cartel peace 0; Volunteers 3 of 489 hostile targets. On the demo (K7QM9X): 13 leaders with faces; the phone posted
  'Wyatt Sandoval made Anarchists an offer. Anarchists could not refuse it.'; at Reds (betrayed by Network on day 46) JARVIS
  CASTELLANOS, THE CHAIRMAN asks 'Network broke the deal and kept what we sent. Go to their yard and bring it home'.
- PRE-PUSH: THE LEADERS TALK 15/0 (on the demo), TWO FIGHTS AND TEN TOWNS 14/0, THE FEED IS ALIVE 15/0 (headless), DEMO BUILD 25/0; ENGINE CENSUS 9/1, NO ORPHAN
  SCRIPT 4/1, GATE REGISTRY 6/1 are the same reds on clean main (none mine). Full suite unmeasured since this sha.
- NOT BUILT (said plainly): the map does not DRAW the envoys, caravans and patrols (parties(day), roads(day) hand them: WORLD
  TWENTY-SEVEN); a cut road raises prices and shuts a shop but does not block the march; the bosses' ties are empty (BOSSES FOUR).
- NEXT: (1) WORLD TWENTY-SEVEN draws BohemiaLeadersLive.parties() and roads(); (2) BOSSES FOUR writes bosses.ties and calls
  BohemiaLeadersLive.bossFell(id) at a boss's fall (THE VAT's kitchen is the first, rule 527(d)); (3) a leader who walks to another
  town in person when his envoy goes (met on the road, rule 527(a)); (4) a leader remembers what HE (the player) did for or against
  his partners (the relations bar moves with the web: helping a town's ally +, its enemy's job -); (5) the price swings of rule
  528(b) read roads(day) so 'the road to the Cartel is cut: salt doubled' is said at the stall with the number.

[bb Battle Brothers' houses have generated leaders who feud and war and its towns carry situations; its leaders never meet on screen: ours do, two at a time]
[analog horror: the feast is the famine's other side; the bride is a hostage; the work gang never comes home]

## FACTIONS (BEASTS 2), 11/3/26: THE LAB BEASTS ALL LOOK LIKE A COYOTE (rule 345 AMENDED, rule 359, ask line 381), ALL SIX PIECES SHIPPED
His words: 'maybe the beasts can look better, the lab beasts that got out, everything's looking like a fucking coyote'. Record of the
job: records/BOHEMIA_PAOLO_THE_LAB_BEASTS_ALL_LOOK_LIKE_A_COYOTE_11_3_26.md. MEASURED (rule 12): the road can roll the five
(coyotes, lions, hogs, camels, bulls; by act, ground and night through the fight's roadOpts, which the map's job_danger roll runs),
but the 'beasts' party (ours.enemy_tiers.mix.beasts) and the hunt jobs (bohemia_job_kinds.js BEAST_META) deal only wolves and
hyenas, so the beast fights he plays are dogs.
- PIECE 1 SHIPPED, BUILD 11/3zzzh: the cave hyena its own body on the builder (sloped back, heavy neck under a mane, round ears,
  spots, a big yellow numbered ear tag and a stitched shoulder patch). VOTE beasts2-the-cave-hyena-own-body-11-3 (slices/vote/BEASTS_THE_CAVE_HYENA.html, the card on the hyena).
- PIECE 2 SHIPPED (de92f6fc, BUILD 11/3zzzi): no beast fight is always dogs. bohemia_enemies.json's one-animal parties (wolves, hyenas,
  dogs); BOHEMIA_JOB_KINDS.json beasts_by_ground and beast_looks, the named offers deal their animal; bohemia_job_kinds.js picks a
  'beasts' job's animal by the ground its fight is on and draws each beast from its own sheet with its cell read from the fight's
  index (the typed sizes had gone stale). Probe tools/bohemia_beasts_every_party_its_own_animal_probe.js 8/8. VOTE
  beasts2-the-beasts-into-the-fight-11-3. Record records/BOHEMIA_BEASTS_THE_LAB_BEASTS_NOT_A_COYOTE_11_3_26.md.
- PIECE 3 SHIPPED (40bcd8b2, BUILD 11/3zzzk): the short-faced bear and the Shasta ground sloth on the builder, on Battle Brothers'
  unhold (bohemia_enemies.json brain 'unhold', numbers regenerate and fling; two small hooks in BOHEMIA_FIGHT.html read them).
  VOTE beasts2-the-bear-and-the-sloth-11-3.
- PIECE 4 SHIPPED (f02618757, BUILD 11/3zzzo): the sabre-tooth, the American lion, the ancient bison, the Ice Age horse, each its own
  body and rule set (brains ambusher and pride; the bull's charge; the camel's kick). VOTE beasts2-the-ice-age-four-11-3.
- PIECE 5 SHIPPED (d001cbe1c, BUILD 11/3zzzs): the lab's hi-vis collar plate on the nape of every lab beast and the farm's lime tag on
  the bull and the hog, read from the fight's camera (6+ px in 5 to 8 of 8 facings, was 0); the pack keeps the mark's colour; rule 359
  folded in (the batch is one sheet: one face; bohemia_enemies.json 'water' for WORLD). VOTE beasts2-the-lab-marks-11-3.
- PIECE 6 SHIPPED (30e9d48e7, BUILD 11/3zzzt): gates/every_beast_its_own_outline_gate.py in the suite (B1 to B7, plants, 11/0); the
  schrat out of the late beasts mix (real DNA only). VOTE beasts2-the-outlines-11-3.
- THE LIST IS DONE. WHAT IS LEFT (no Paolo needed): his verdicts on the six cards; COMBAT's turn strip draws one red wolf-head glyph
  for every beast (rule 115(h), named to COMBAT); WORLD places the beasts at their waters (bohemia_enemies.json 'water').
- COMBAT 7 owns BOHEMIA_FIGHT.html: this lane works in the data and the sheets (piece 3's two hooks are the only fight edits).
  The builder: tools/bohemia_beasts_every_beast_its_own_body.py (bpy 4.2 in a python3.11 venv); a VOTE card per piece through
  slices/vote/BEASTS_EVERY_BEAST_ITS_OWN_BODY.html#a,b or #marks:a,b.

## FACTIONS (BEASTS 2), 11/3/26: EVERY BEAST ITS OWN BODY (rule 345, ask line 354), BUILD 11/3zzy (the bull) and 11/3zzza (the six)
Record: records/BOHEMIA_BEASTS_EVERY_BEAST_ITS_OWN_BODY_11_3_26.md. His words on THE FERAL BULL: 'They look wayyy to similar to the
og coyote the wolf actually'. Measured: every rig beast was the Khronos Fox's one mesh stretched.
- THE BUILDER: tools/bohemia_beasts_every_beast_its_own_body.py keeps only the Fox's skeleton; each animal's body is grown from its
  real measures in metres (metaball anatomy, calibrated), its bones moved to its own joints, its skin weighted by the part each
  vertex grew from, its own 24-frame walk on its own gait (GAITS, STRIDE), its own attack (ATTACKS), its coat painted from the 3D
  shape with its mark (tags, the camel's stitched neck patch, the lion's GPS collar, the coyote's mange, the dog's collar). Then the
  five-beasts tool's pose / render / pack (bpy 4.2 in a python3.11 venv; a beast is 2 to 6 minutes at 24 samples on 2 cores).
  `<venv>/bin/python tools/bohemia_beasts_every_beast_its_own_body.py model|pose|render <name>` then `pack <a,b,...>`; models in
  reference/models/bohemia/own_body/, the measures in records/target/beasts_own_body/<name>_audit.json.
- SHIPPED: the bull (559517cb), Camelops, the mountain lion, the feral hog, the coyote, the dire wolf, the feral dog (f7346a72), each
  in the fight's own sheet under its old look name (nothing in the fight's rules or data changed).
- VOTE: one card, beasts2-every-beast-its-own-body-11-3 (slices/vote/BEASTS_EVERY_BEAST_ITS_OWN_BODY.html): WAS beside a man of
  ours beside NOW for each, a line-up of all seven, every beast's eight facings. The old sheets' SE rows are kept in
  slices/vote/beasts_was/ for it.
WHAT IS LEFT (no Paolo needed): the cave hyena is still the Fox reshape (not in his note); ANIMATION may refine the walk and attack
tables; his verdict on the card decides the next pass.

## FACTIONS (BEASTS), 11/3/26: FIVE MORE BEASTS THAT CAN REALLY LIVE IN THE MOJAVE (ask line 343), BUILD 11/3zzb
Record: records/BOHEMIA_FACTIONS_FIVE_MORE_BEASTS_11_3_26.md (the Mojave test with sources, the mammoth answered, what shipped).
- THE FIVE, each through the rig in eight facings (tools/bohemia_factions_five_more_beasts.py: the Fox reshaped by the hyena tool's
  reshape plus our NECK, HUMP and HORNS, the coat from the 3D shape, the poses tool's Hit and Fall, DIRECTION's master rig, packed
  into slices/fight_rig/beast_<x>.webp and merged into fight_rig.json): COYOTE (eats the dead), MOUNTAIN LION (hides, waits, jumps
  and pins; it CLIMBS roofs), FERAL HOG (the gash bleeds; water ground only), CAMELOPS (kicks every man beside it), FERAL BULL
  (charges 2 to 4 tiles down a straight line, knocks flat).
- THE DATA in records/target/bb/bohemia_enemies.json (5 factions, 5 rows on their wiki twins: Wolf, Serpent, Hyena, Unhold, Unhold;
  5 brains; numbers gash, kick, charge, feed, lurk.wait_rounds; mix, count_scale, the road's by_act, holds and night). The fight
  folds the beast block in (ownEnemies: rig look, attack page, climbs) and builds the rules (slices/BOHEMIA_FIGHT.html beastLanded,
  kickAll, charge, feed, the lion's wait; cannotClimb reads ours.climbers.climbs).
- Skipped and why: the Shasta ground sloth (no living mother its size), the golden eagle and the Gila monster (they do not fight a
  crew). The mammoth: only at Lake Mead's shore, act three at the earliest.
- PROOF: tools/bohemia_factions_five_more_beasts_shots.js (his phone upright, four of his men): every rule fired, page errors 0
  (records/target/factions_five_beasts/shots.json). VOTE: five items, slices/vote/FACTIONS_FIVE_MORE_BEASTS.html#<beast>.
WHAT IS LEFT (no Paolo needed): the camel's N, NE and NW stills read thin (a camel from behind is thin; three passes, stopped); a
kick clip and a horn-hook clip (the bite stands in) are ANIMATION's; the map's own 'beasts' mix could take the five by act (COMBAT);
prices for hide, meat, camel milk and a live Gila monster (ECONOMY); words draft:true (WORDS); numbers tuned:false (TUNING).
Render cost: bpy 4.2 in a python3.11 venv; a beast is about 5 minutes on one core (the camel 15).
