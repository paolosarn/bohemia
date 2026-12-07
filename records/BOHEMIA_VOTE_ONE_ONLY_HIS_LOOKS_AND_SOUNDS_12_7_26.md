# VOTE ONE: THE VOTE TAB HOLDS ONLY HIS OPEN LOOK-AND-SOUND CHOICES (VAMILY rule 580, ask row 1006, 12/7/26)

BUILD 12/7h - ONLY YOUR LOOKS AND SOUNDS. TAB: VOTE (the alpha opens on it, rule 579).

His words, the moment the alpha opened on VOTE: "Refilter the votes so it's aesthetic choices, never like updated. Bro,
I'm behind, there's like 300 votes, I don't know what's outdated and I'm chill with."

## s1 THE MEASURE BEFORE (main b508d1e3f, the tab's own draw replayed, then the real tab in a browser, the same numbers)

The live site is not reachable from this box (the proxy refuses paolosarn.github.io), so the measure is main's own files,
which are what Pages serves. The registry held 1,679 cards and 1,148 verdicts: 545 open.

- The tab drew **376 cards**: 12 in front, **364 behind MORE**. Its header said **12 WAITING**, so the 364 were out of sight
  until he opened MORE. 27 more were held back (408(c), no mark) and 142 hidden by the coordinator's 10/18 green and gray tags.
- What the 376 were, by kind: ui 219, tile 40, animation 30, line 28, song 19, outfit 18, verdict 10, sound 9, art 3.
- Read card by card: 219 were a lane showing what its build did ("THE GAME GETS LIGHTER", "THE WAIT WORKS"), most marked
  STAND-IN, NOT THE LOOK by their own maker; two songs he had killed (rule 570) and three taken out of the game (rule 576)
  still asked him; the start screen it asked about was changed by his ruling 422 on 11/7; the kill cams he had already
  called "ugly dogshit"; the perk tree's three looks after UI TEN had already built the tree.

Pictures (the real tab, before left, now right): records/target/VOTE_ONE_ONLY_HIS_LOOKS_12_7_phone.webp (390 x 844, the
first screen and the MORE fold) and records/target/VOTE_ONE_ONLY_HIS_LOOKS_12_7_laptop.webp (1366 x 768).

## s2 THE FILTER (rule 580(b)), ONE RULE IN ONE PLACE

A card shows only if it is all three:
1. **His look or sound choice, said on the card**: `"ask": "look"` or `"sound"`; or `"ask": "words"` on a line of a words
   homework sheet (with its `homework`). A stand-in is never one (its own band says it is not the look).
2. **Open**: no verdict (A VOTE CONSUMES, 9/14).
3. **Still true**: not `retired`; no newer card redoes it (`redoOf`); its `thing` (the game's own files that ARE what he
   is choosing, hashed when it was asked) unchanged; a song still in the rotation (slices/vote/songs/more_songs/index.json
   songs[], never out[] or the quarantine); a words line still in the data file it was pulled from.

Where it lives:
- tools/bohemia_vote_sort.py: the rule (report, problems), the line-edit writer (one line per field under the card's id,
  never a rewrite of the 2.4 MB file, so lanes appending in the same round merge clean), and the commands: `--ask ID
  look|sound|words PATH...`, `--retire ID WHY`, `--stale` (retire every asked card no longer true, and every unsorted
  card, each with the reason), `--snap ID` (a re-encode that did not change the look), `--json` (the gate's reader).
- slices/BOHEMIA_VOTE_TAB.html: `hisChoice` (parts 1, 2, the redo and retired half of 3; the file half needs git, so the
  tool and the gate hold it). The header now says the whole backlog ("61 WAITING" = the front plus behind MORE). The one
  line under VOTE reads: "Only how things look and sound, and only what is still in the game."
- The order stands: the coordinator's red first, then newest first (by the day made, then the file); his words homework
  sheet is tagged yellow, so it waits behind MORE. The newest at the top is SOUNDS SEVEN's EVERY SONG IS DARK (the call on
  the five songs taken out), then EVERY BLOW CRIES OUT, then the fight places COOK NINE finished.

## s3 THE PURGE (rule 580(c)): tools/bohemia_vote_purge_12_7.py, run once, every decision kept in it

Git history back to 10/30 was fetched so every card could be checked against the commits after it. 545 open cards:
**71 asked, 474 retired, 0 undecided**. Each retired card carries `"retired": {"why", "when": "12/7", "by": "vote 1"}`;
nothing was deleted, no other field of any card was touched (checked: every card equals itself plus the new fields).

RETIRED, by reason (counts):
- 224 a build showing what it did (kind ui), "it lives in its record, the build stamp and the feed"
- 105 tagged gray and 37 tagged green in the coordinator's 10/18 sort, never shown, made before the art revamp (rule 87)
- 59 marked STAND-IN by their own maker (bosses, bestiary, armory, world, the loud colours coming off): not the look
- 16 words a build wrote that are not his homework sheets (words four and five, quest lines, fixes)
- 9 report or design questions (verdict kind: five EYES playtest reports, the road between towns, the big houses'
  castles, the perk tree's shape, the implant perks; the Grok rulings were all tagged in the 10/18 sort, counted above)
- 6 how the fight or the map works (the enemy wants to live, the decoy, heavy armour, no cap, tap a quest, a town is a door),
  1 a feature (the map can turn), 1 numbers (the fight is close: TUNING is research only)
- 5 songs: the drive-in and the slot machines (he killed them, rule 570), the ice cream truck, the impersonator and the bus
  to Barstow (taken out as too happy, rule 576: their call lives on SOUNDS SEVEN's EVERY SONG IS DARK card)
- 3 sounds remade since: the hog's squeal and the beast's bite (SOUNDS SEVEN's 22 animal families), the dog and the big
  blade (SOUNDS FIVE remade every weapon in the same sound file, SOUNDS SEVEN every animal's cry)
- 2 yards redone as gyms: COOK EIGHT's kennel and yard, COOK NINE's forts' yards (WORLD 29, 12/6; the cartel's town picture
  changed after them)
- 1 each: the start screen (ruling 422), your place's twelve cameras (one camera since 11/28), the kill cams (he ruled
  them), the perk tree's look (UI TEN built it), which men wear the champion's clothes (a rule, not a look), the doctor's
  homework line (its pop-up quest is off, QUEST LINES 2)

ASKED, 71 (each with its thing where the game has files for it; 14 have none to hash: two drawings only on their card,
one origin-songs swap with no new file, and 11 homework lines, which are checked against their data file instead):
- 21 fight places, look (COOK 6, 7, 8, 9): the names painted (the courthouse and the school), the terminal, the fort and the
  mall, the swap meet, the truck stop, the police station, the bank, the library, the fire station, the neon boneyard, the
  aquarium, the arsenal, the ballpark, the shops read (the 48 town pictures), the battery farm, the campus, city hall, the
  fuel depot, the granary, the hangar, the jobs office. Each one's fight_ground folder is untouched since its card.
- 10 district boards, look (COMBAT MAPS 3, 11/3: suburb, trailer park, works, landfill, golf, marina, Red Rock, the wash,
  the desert, downtown): their block pictures untouched and still in fight_ground.json. **They carry no stage mark, so
  408(c) still holds them off his list** (the tab says "10 ART PIECES ARE HELD BACK"); DIRECTION marks them or they wait.
- 9 people, look: the cone comes off (the dust rancher hat), the robes come off, the powered arm, the new guns in his hands
  (a ui card that is a look: kept as it was registered before the rule), the champions, the eight champions (the House's
  own files excluded: the gold cape card asks that one), the brigand redressed, the powered knee, the House's cape.
- 14 songs, sound: the 13 more songs still in the rotation, and every origin its own song.
- 6 sounds, sound: the drone heard, your place heard, the rain and the raft, the weight and the grunts, every blow cries
  out, every song is dark.
- 11 words homework (sheet 9, none judged yet): every line still in records/target/BOHEMIA_JOB_KINDS.json,
  BOHEMIA_ROAD_EVENTS.json and bb/boss_act_one.json (WORDS FOUR left the dealer and the smiling man as they are because
  their homework cards still wait for him).

## s4 THE MEASURE AFTER

- The tab draws **61**: 12 in front, 49 behind MORE, and the header says **61 WAITING**. By kind: tile 21, song 14,
  line 11, outfit 8, sound 6, ui 1 (the guns). Plus the 10 district boards held for DIRECTION's mark.
- From 376 to 61: 315 cards fewer on his list, and every one left is a picture or a sound he can judge as it is in the game.

## s5 GOING FORWARD (rule 580(d)(e))

- The registry's _readme carries the rule on top: register a card only for a look or sound choice that is his; `ask` is
  required (no ask, no card); write the thing with `python3 tools/bohemia_vote_sort.py --ask YOUR-ID look PATH...`; kind
  ui and verdict are dead for a new card (the look of a screen is kind `screen`); a stand-in is never a card; a build's
  update lives in its record, the build stamp and the feed. It says this AMENDS 9/21's COOK EVERY ROUND and 565(d)'s
  picture in the VOTE tab, for the VOTE tab only.
- THE GATE, gates/vote_shows_only_his_looks_gate.js, in the suite as VOTE SHOWS ONLY HIS LOOKS (16/0, about 30 s):
  S1 every open card is sorted (ask or retired); S2 every retired card says why, when, by; S3 no kind ui, verdict or art
  made from 12/7 past the five registered before the rule (rig1, run8, perks9, the fight screen's swing, camp10: each
  retired; the list only shrinks); S4 every card he can see is still true; T1 the real tab draws exactly his cards; T2 the
  header says the whole backlog; P1 to P6 planted on copies (an update card, a retired card, a redo, a stand-in that says
  ask look, a thing whose files changed, a song out of the rotation), each red, and each of the first four off the glass.
- MUTATION, by hand: the tab's one filter line taken out, the gate went red at once (T1: 376 drawn, rig1, run8 and perks9
  named as not his; P2 to P4 drawn), the line put back.
- When a lane changes a thing's files, S4 goes red for that card: `python3 tools/bohemia_vote_sort.py --stale` retires it
  with the reason, or `--snap ID` when its look did not change (a re-encode).

## s6 OTHER GATES THAT READ THE TAB OR THE REGISTRY

Re-aimed to rule 580 in this commit, each the same or better than main:
- VOTE TAB (gates/vote_tab_gate.js): 64 ok, 1 failed (main: 64/2). The queue legs read the same card rule as the tab (a
  `hisIn` mirror of hisChoice); a retired card waits for nothing (the why leg); the planted new cards, the redo and the
  FIRST TIME FINAL plants say ask look; F6 now holds that a stand-in is never drawn, even one that says ask look; 'screen'
  joins the kinds. The 1 red is WORLD 29's three cards of kind 'art', the same on main (they are retired now; their kind
  is WORLD 29's to correct). RUN EIGHT's three-sentence why is no longer red: its card is retired.
- THE CARD I NAME IS ON HIS SCREEN: 24/2, the same two reds as main (R3: the coordinator's newest round record names 12
  ids, none on his first screen; B1: a board row). Its plants now say ask look, and its reason line says RETIRED (with the
  why) or NOT HIS TO CHOOSE.
- IT IS CALLED BOHEMIA: 5/1 (main 4/2). V is green: a retired card is not waiting, so it is not read. J (data files that say
  VEGAS) is other lanes', the same on main.
- Green on this tree: THE ALPHA OPENS ON VOTE 31/0, HIS YESES IN THE DEMO 15/0, HIS ANSWER IS KEPT 15/0, THE VOTE TAB IS
  NEVER CHOPPY 7/0, THE SITE SERVES WHAT THE GAME LOADS 7/0.
- THE GUNS HEARD 29/4: its fight loading on a 1.6 Mbps network (51 s) and the guns in it; it does not read the tab's sort.

## s7 ROUTED (named, not done by this lane)

- DIRECTION: the 10 district boards of 11/3 (combat-place-*-11-3b, downtown 11-3c) are his look choices and still true,
  held by 408(c) for want of a stage. Mark them (made_from or golden) or retire them; until then the tab says 10 held.
- WORLD 29: three cards of kind 'art' (world29-the-yard-is-a-building-12-6, -caravans-and-the-mob-get-their-gyms-12-6,
  -the-cartel-gets-its-gym-12-6) keep the VOTE TAB gate's shape leg red; they are retired, the kind is still wrong.
- THE COORDINATOR: the ON HIS SCREEN list in the newest round record names cards that are now retired (R3 above). And
  COOK EVERY ROUND (gates/cook_every_round_gate.js, 9/21) still asks every making lane for a registered card each round;
  580(d) amends it for the VOTE tab, so a lane whose round made no look or sound now registers nothing: the gate wants
  re-aiming (count look and sound cards only, or a round's record) by PLUMBER.
- THE TAB'S STAND-IN BAND (408(c)) is now never drawn (no stand-in reaches the glass); its code stays in row() until the
  tab is next opened for a reason of its own.

[bb Battle Brothers shows the number, not the math (rule 569); the VOTE tab now shows the look, not the build]
[analog horror: 474 cards still in the file, each with a note on why it stopped playing, like tapes on a shelf nobody rewinds]
