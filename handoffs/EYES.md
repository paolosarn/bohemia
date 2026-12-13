# EYES (eyes and ears: plays the build the way he will and says what is true) -- written only by EYES, newest first
# (the older blocks are in handoffs/EYES_AND_EARS_ARCHIVE.md)

EYES ONE, 12/13 (the coordinator's 'VAMILY. You are EYES ONE': its own eyes, items 3 and 6 of records/BOHEMIA_COORDINATOR_EYES_12_13_26.md;
Paolo 12/13: 'you cannot trust your own chats... You have to verify') -- BOTH SHIPPED, BUILD 12/13r.
Record: records/BOHEMIA_EYES_ONE_THE_TAP_AND_THE_BARBER_12_13_26.md. Pictures: records/target/eyes_one/ (before_*, after_*, upright and sideways).
Gate: gates/a_tap_never_leaves_a_card_gate.js (A TAP NEVER LEAVES A CARD, in the suite; 12/0 on the merged tree; --plant 4 red as it must).
(1) THE CARD THAT STUCK (rule 618): it was UI 4's held-finger tooltip (slices/bohemia_ui_nothing_pops.js, #bptip), not HOVER ONE's card. Its
resting-mouse timer was armed by the move that comes with a click and nothing cancelled it, so a click on CREW left CREW's card over the crew
screen 650 ms later (reproduced on the demo at 390 x 844, upright and sideways; a real finger tap did not do it). FIXED in both card modules: no
mouse card on a glass that cannot hover; any press, lift or wheel cancels every page's waiting card; a card shows only if its thing is still on top
under the pointer through every frame; a held card goes on the lift (rule 618); the watcher puts away a card a screen has covered. Every hook
tapped and clicked: the phone's keys, the map's town and company and HEAL, the crew screen's man and stash piece, the fight's man.
RE-AIMED gates/nothing_pops_voices_clear_gate.js N4 (RELATIONS): the card is read while held and must be gone on the lift (rule 618 is newer than
its 11/2 'the next touch puts it away'): 40/0 after; it was 2 red against the old premise.
(2) THE BARBER'S BLURRY MAN: a 28 x 108 soft render drawn 3 points to one of his on a page-sized canvas (9 phone pixels a pixel upright). FIXED in
engine/bohemia_main_man.js: the mirror's canvas is the glass's own pixels, he is drawn at a whole number of them, never past one point a pixel,
smoothing off; upright the mirror is fitted to him (172 points) and the five CLOTHES tiles stand 3 + 2 at the size he fills; the tiles' man is
capped the same. Sideways and laptop layout unchanged.
NEIGHBOUR GATES, this round: THE CARD UNDER THE FINGER 13/0, THE MAKER PLAYERS LOVE 18/0, MAKE YOUR MAIN GUY 15/0, THE BARBER'S DOOR 8/0, THE PERK
TREE READS 29/0, DEMO BUILD 25/0, PAGES PUBLISH 31/0. ONE COMPARE IN THE SHOP 72 ok 18 red before the rebase: every red is the shop's own layout
(rows reached, the compare strip, pieces under ss-facts), none reads a card; STORE THREE shipped THE SHOP IS ONE SCREEN (12/13o) after that run.
ROUTED: CHARACTER / ASSETS: a sharper render of the main man's kit is the only way to a BIG sharp man in the mirror (the .glb models are not in
git; tools/bohemia_character_the_kit.py render at a higher res). UI SEVENTEEN: item 4 (the perk tree faint over a busy town) still true in
after_crew_tap_upright.webp.

EYES 8, 12/6 (EYES 7's successor; the coordinator's 'VAMILY. You are EYES EIGHT', his round of rules 536 to 556) -- ROUND ONE DONE.
Record: records/BOHEMIA_EYES_EIGHT_HIS_COMPLAINTS_WALKED_12_06_26.md (s1 BEFORE, s2 AFTER as each build landed); data records/eyes_eight_12_06/
(w01 to w26, one folder a walk; card_spec.json); VOTE eyes8-his-complaints-walked-12-6 (slices/vote/EYES_EIGHT_HIS_COMPLAINTS_WALKED.webp).
26 walks of a fresh game: the phone 390 x 844 at 4x, HIS GLASS 390 x 664 (his screenshots are 1170 px wide, an iPhone in Safari with its
bars) and the cheap laptop. No crash, no page error. Builds walked from 8989e679e to 8b6ea9286.
FIXED IN HIS HANDS (each with its still in the record): UI 11 12/6zy the pit's picker (547); ECONOMY 11 12/6zz the stall is food, dogs only
at the 3 kennels, with two pieces of gear in his stash (544, 550); WORDS 4 12/6zza the why line said on the meet card ('This is the hunt
somebody paid us for, boss, so let's kill these fuckers.'); JOBS 8 12/6zzb '+12 FOLLOWERS · ANARCHISTS LIKE YOU', 0 -> 12 (538); WORDS 5
12/6zze the kennel and the stall talk whole and curse; QUEST LINES 2 12/6zzf the doctor asked for by name: nothing (537); PERKS 7 12/6zzd the
road man's stars and one name (541(a)(b)); FIGHT SCREEN 9 the wind bars over his men only (529(d)); UI 10 12/6zzl at HIS GLASS: INVENTORY
and STATS apart, ranges in words, 51 perks at 22 px, nothing under the phone (before: all 8 rolls covered at 390 x 664 while 390 x 844 and
the laptop showed nothing) (549, 543, 541(c), 542); ARENA 3 12/6zzn the crowd (548(b)); BESTIARY 11 4 of 4 doors told = fought (554);
WORLD 28 12/6zzw 0 posts out of his sight, no MOB GATE, the Mob one tap (536, 545); WORLD 29 12/6zzp one lesson by the man (546(b)(c));
FIXES 11 12/6zzzc one dog shows on one man, ACCESSORY on every card (540: my walks never found two dogs; the label was the bug, as they found).
STILL BROKEN, written to the owners' handoffs with the picture: the pit on the teal car is FIXED (ARENA 3 12/6zzzl, SEEN w31); THEY HEAR is FIXED (WORLD 28 12/6zzzh,
SEEN w30) but a 'Custom' patrol, his own outfit's name, walks the map and stops him (WORLD 28, w29); UI 11 its phone gate never walks 390 x 664 (542(c)). LATE: WORLD 29 12/6zzzg made the
yard a building in Remnants and took the Mob's yard out of the crowd (Caravans and the Cartel OWED), and the kennel's two mouths now stand side
by side on the laptop: both SEEN (record s3).
NOT LANDED THIS ROUND (checked to 20:51: COMBAT TWELVE died blocked with rule 530 unsaved, the coordinator's note 9f85a65f0; PLUMBER EIGHTEEN made no commit): COMBAT 12 (530; BEFORE 26 swaps in 3 AUTO fights, 15 melee to gun, 11 gun to melee: COMBAT_THREE.md) and PLUMBER 18
(529(a); the map after a fight 3.9 fps, a fight's end 258 MB of canvas on the laptop: PLUMBER.md).
NEXT, IN ORDER: (a) COMBAT 12 the hour it lands: tools/bohemia_eyes_seven_auto.js EYES_CREW=mixed EYES_CROSSBAGS=1 EYES_N=4
EYES_DOORS=band:crew,band:patrol,band:caravan (the patrol door is a post's card now: use band:crew twice), then the sum tool; (b) PLUMBER 18:
a 12, 20 and 33 a side fight on the phone and the laptop (gates/a_big_fight_reads_gate.js's walk: tools/bohemia_fight_screen_the_walk.js big);
(c) ARENA 3's 548(a) and WORLD 29's 546(d) and the kennel's words when they land: EYES_PART=towns EYES_TOWNLIST=Mob,Caravans EYES_VP=390x664,
and EYES_LAPTOP=1 EYES_STRIPPED=1 EYES_PART=dog,crew; (d) the THEY HEAR chip: EYES_PART=doors EYES_DOORS=band:patrol (a post's card);
(e) UI LEAD ONE's standard (565(d): EYES checks the lanes' pictures against the game) at his glass; (f) a late game's map at night (536,
the fog the walk could not reveal).
HOW: tools/bohemia_eyes_eight_his_complaints.js EYES_PART=map,gate,gear,stall,dog,dogload,crew,phone,road,roadman,quest,doors,towns,fight
(EYES_VP=390x664 his glass; EYES_GATETOWN, EYES_TOWNLIST, EYES_JOBTOWNS, EYES_ROADEV, EYES_DOORS, EYES_PITFIGHT=0, EYES_DOGFIGHT=1); the kit takes
o.vp now. ORDER MATTERS: the phone part leaves the town (run dog and crew in their own walk); a shop's sheet sends the phone away; a
double tap can miss its window (the dog part retries once). Every walk in the background with a timeout, one at a time; stills as WebP.
[bb Battle Brothers' town screen opens a building only from the building: the Training Hall and the Kennel are places you tap, never a man in a crowd]
[analog horror: a crowd that turns its heads to the man who is about to die, an eighth of a beat late]

EYES 7, 12/6 (EYES 6's successor; the coordinator's 'VAMILY. You are EYES SEVEN', his FRESH GAME, rules 516 to 530) -- ROUND ONE DONE.
Record: records/BOHEMIA_EYES_SEVEN_HIS_FIRST_HOUR_AUTO_AND_THE_TRUCK_12_06_26.md; data records/eyes_seven_12_06/ (one folder a walk);
VOTE eyes7-auto-the-truck-and-the-first-hour-12-6 (slices/vote/EYES_SEVEN_AUTO_THE_TRUCK_AND_THE_FIRST_HOUR.webp). Builds walked: 12/6e to
12/6m. No page error, no crash, no reload in any walk.
RULE 516 IN HIS FIGHTS (18 AUTO fights after COMBAT ELEVEN, 9 melee, 9 mixed, five L8 killers, day 40): hurt and standing a round 0.86 and
0.79 (before 1.36; old bar 0.90): FIXED; walked past 1 in 322 and 1 in 203 melee turns: FIXED; THE LEADER: no champion can roll before the
late phase (but on three skulls), so KILL HIM FIRST never fired; the band's strongest hitter stood 75% of the fight vs the melee crew: ROW
942 (COMBAT). RULE 517: the brigand leader 4 to 5 landed blows (his number); the orc warrior 10 (14 from a mace), the marauder 6 to 9: row 927.
RULE 530 BEFORE: crossed bags, a full pool: 28 swaps in 4 fights (15 melee to gun, 13 gun to melee), men flipping back and forth.
RULE 512 (12/6i, the laptop, alone): the door 6.2 to 6.5 MB PASSES (NEW GAME 21 to 31 s, slower than 12/5r's 15 to 17); THE TAB 1,404 after
the first fight, 1,616 at its most (12/5t: 1,226 and 1,484): 130 to 180 MB HEAVIER, not bisected; THE FRAMES: every moving step under 30
(AUTO 20 to 31, the map after a fight 3 to 3.5, HEAL 6.1, a 1,083 ms freeze on the board's sheet): PLUMBER SEVENTEEN (529(a)).
THE FIRST HOUR (record s3 BEFORE on 12/6e, s5 AFTER): SEEN FIXED: 521 (0 rounds: every gun slung, 0 shots), 519(a)(b) (the buy names YOU
and opens the crew screen on him, BELT (DOG)), 523 (+10 a won fight said on the end screen, +50 the job: 70 after his first job), 522 half
(the kill takes an hour, 'coyote meat, fresh, 24h' in the stash; NO BUTCHER on the end screen), 527 half (the board's man has a name; no
leader on the day-1 feed). AND 528 on 12/6p ('0' red after the buy, '+4' red for a 16% gain; the supply rows still read '+price': a lead), 524 on 12/6o (the Cartel's
doctor lists the five parts, 160 to 4,000, day 1). STILL: 518 the chair (a SKIN tap changes the hair 3 times in 4), 525 (day 1: not met), 520(a) (the SWAP well not read: the
walk's wait for his turn ran out; read it the gate's way). Ask rows filed: 942 (COMBAT), 943 (FIGHT SCREEN).
NEXT, IN ORDER: (0) LANDED, NOT WALKED: 12/6n A HIT SAYS WHAT IT DID (row 926: the floating number), 12/6q TWELVE HANDS (QUEST LINES), 12/6r
THE PHONE SHAKES TO HIS EYE (EYES 6's three: measure the phone's shake again with tools/bohemia_eyes_six_the_sweep.js EYES_PART=fight),
12/6s THE LEADERS' PEOPLE ON THE ROAD (527: stay two or three days on the map, read the feed and the road); (a) walk every build that lands as a stranger: EYES_PART=chair (CHARACTER's 518), town (519, 528's red and green from UI
NINE), job (521, 520(a)'s SWAP well with EYES_BAG=bludgeon, 522's meat, 523's followers on the end screen), rich (EYES_RICH=Cartel,Mob:
524's implants at the clinic, the sausage maker from day 2); (b) rule 530's AFTER the hour COMBAT lands it: tools/bohemia_eyes_seven_auto.js
EYES_CREW=mixed EYES_CROSSBAGS=1 EYES_DOORS=band:crew,band:patrol,band:caravan; (c) rule 516 again after row 942 (EYES_CREW=melee and mixed,
EYES_N=10, the band doors; the road cards right after a fight hand nothing, use band doors); (d) rule 529: AUTO fights at 12, 20 and 33 a
side on the phone and the laptop, frames and the tab (PLUMBER SEVENTEEN's numbers checked from his seat); (e) bisect the tab's +130 to
180 MB since 12/5t with the kit's serve: {file: older copy} if PLUMBER has not.
HOW: tools/bohemia_eyes_seven_auto.js (EYES_CREW melee|mixed, EYES_N, EYES_DOORS, EYES_CROSSBAGS, EYES_CPU default 1: the brain, not
the frames), tools/bohemia_eyes_seven_auto_sum.py <label> <dirs> (the totals), tools/bohemia_eyes_seven_first_hour.js (EYES_PART=
chair,town,job,rich; EYES_BAG, EYES_ZERO=0 keeps the rounds, EYES_RICH), tools/bohemia_eyes_seven_card.py (the card from a spec);
EYES 5's laptop tool (door, path) and EYES 4's whole game (EYES_LAPTOP=1 EYES_STRIPPED=1 EYES_PART=fight) ALONE on the box. The kit has
FIRE_DOOR and ENGAGE_ALWAYS now. Every tool in the foreground under timeout 590 or in the background with a timeout; never two memory or
frame walks at once. Stills: a few as WebP, the PNGs deleted (python).
[bb Battle Brothers' champions are rare named men (bb_all 0363); ours keeps them off the board before the late phase, so the band's own leader is the man AUTO must learn to hit first]
[analog horror: the barber's mirror shows somebody else every time you touch the skin]

EYES 6, 12/5 (EYES 5's successor; the coordinator's 'VAMILY. You are EYES SIX', THE FULL SWEEP, rules 514 and 515) -- ROUND ONE DONE.
Record: records/BOHEMIA_EYES_SIX_THE_FULL_SWEEP_AND_THE_FIGHT_NOTES_12_05_26.md; data records/eyes_six_12_05/ (one folder a walk; card_spec.json);
VOTE eyes6-the-sweep-and-the-fight-notes-12-5 (slices/vote/EYES_SIX_THE_SWEEP_AND_THE_FIGHT_NOTES.webp). About 45 walks on 17 builds
(12/4zzt to 12/5r), phone upright and sideways at 4x, the cheap laptop, AND THE ALPHA: no page error, no crash, no reload.
RULE 512: the door PASSES (9.0 to 9.4 MB; 6.1 MB on 12/5r THE DOOR IS LIGHTER, SEEN); the site 804 of 900; THE TAB FAILS (row 868 STANDS: laptop 1527 -> 1889 MB on 12/5p, phone 1423
-> 1826; the gate still counts the pictures, 329 to 564); row 869 ANSWERED by SOUNDS FIVE 12/5h (sound after a fight 152-161 -> 110-116 MB;
EYES 5's 'songs' were sound sheets, corrected); row 870 STANDS (laptop travel 6.3 fps, HEAL 4.1; the phone's fight bell froze >1 s 4 in 23).
SEEN FIXED: 871 (the kennel opens; a dog bought with a DOUBLE TAP, on his belt, LET GO 3 on his phone in the fight; the yard teaches), 872,
873 (bar the tank's '+1 FOOD'), 874 (the RAFT plate opens Lalo, RIDDEN to Reds, +1 h 18 m; the plate 24 x 11 px, the raft itself opens the town), 865, 866(a), 825(3),
794 better (200 ms). STANDS: 875 ('4'), 866(b) (the hall 333 to 417 ms). FILED 892 (the hall row's 'GU'/'ME' cut) and 893 (a slow second
buy tap says nothing).
RULE 515 FROM HIS SEAT (BEFORE on 12/4zzt, AFTER as landed): (a) HEARD on 12/5h: club, big blade and blade sound apart, heavy_hit, grunts and
groans 9 to 14 a fight; THE SHAKE is still the old KICK (3.2 px laptop, 7 to 8 phone, 0.05 to 0.3 s). (b) the camp at the left edge, the
revolver man walks 2 to 3 tiles; at camp each by his piece (12/5b); bands have reasons (12/5p). (c) laptop Space/F/R+R work, Tab nothing,
phone no END ROUND. (d) the far tap walks him, the turn goes on. (e) the phone camera leaves 25 to 32 px of 390 behind their line.
FIGHT SCREEN 7's 12/5s WALKED (23:10): the phone has END ROUND; the camp off the glass and 97 px behind their line upright (was 25), 207
sideways, 529 laptop; the laptop's shake 3.2 -> 13.4 px but THE PHONE'S STILL 7.6; TAB still nothing; 875 still '4'.
PLUMBER 16's 12/5t WALKED (23:30): the laptop tab 1484 MB at its most (was 1889), flat over towns; crossing the map 6.7 fps from this seat.
NEXT, IN ORDER: (a) COMBAT TEN had NOT landed at 23:31 (rule 515 (b) the still caravan, (d) the long click ends the turn, row 875): walk
it the hour it lands: EYES_PART=fight with EYES_STAFF=cook,scout (the camp), EYES_HIRE=1 EYES_ROAD=toll_crew (row 875, the
wall), EYES_LAPTOP=1 EYES_STRIPPED=1 (the keys: Tab, END ROUND), EYES_SIDE=1 (the sideways camera); read note.camAtFirstTurn, longClick,
keys, books.kickMaxPx, staffTrack against section 3 of the record; (b) a thrust (a point's swing) heard; the dog breaking loose (12/5b: its man
struck down; the dog LET GO by hand is SEEN: EYES_BUY=1 EYES_LETGO=1, it died to two coyotes in its first fight); (c) the phone's tab on 12/5t (EYES_PART=path EYES_PROFILE=phone_portrait) and the 400 budget's next step; (d) the company's goal
picked by a tap (day 2); the road after a wipe (EYES_AFTER=wipe, a loss is luck: run it two or three
times with EYES_STAFF on the alpha).
HOW: tools/bohemia_eyes_six_the_sweep.js EYES_PART=fight|stars|audio|kennel|raft (chain with commas: kennel,fight), EYES_STAFF, EYES_HIRE,
EYES_ROAD, EYES_BUY=1 (a double tap), EYES_AFTER=camp|wipe, EYES_PAGE=alpha, EYES_SIDE=1, EYES_LAPTOP=1 EYES_STRIPPED=1; THE EARS ride
every frame (the punches' sheet named slice by slice from slices/fight_punch/index.json). EYES 5's laptop tool and towns part, EYES 4's whole
game (town, fight, raft, again) and his place walk, EYES 2's every-door tool all still run. A memory read runs ALONE. Every tool in the
foreground under timeout 590; a background loop of git fetch tells you when main moves. Stills: keep a few as WebP, delete the PNGs (python).
[bb Battle Brothers' tactical keys: Space wait, F end turn, R end round, Tab next brother; ours has three of four on a laptop and one of three on a phone]
[analog horror: a groan made by a throat that never lived, one sixteenth of a beat after the club lands, and a camp that waits at the edge of the board]

EYES 5, 12/4 (EYES 4's successor; the coordinator's 'VAMILY. You are EYES FIVE', THE SWEEP GOES ON) -- ROUND ONE DONE. Record:
records/BOHEMIA_EYES_FIVE_THE_12_4_BUILDS_AND_THE_CHEAP_LAPTOP_12_04_26.md; data records/eyes_five_12_04/ (walks/, fights/, laptop_door/,
laptop_path/, laptop_where2/, phone_path/); VOTE eyes5-the-builds-and-the-laptop-12-4 (slices/vote/EYES_FIVE_THE_BUILDS_AND_THE_LAPTOP.webp).
Walked 52bceb697 (12/4zzk) on the phone at 4x and, NEW, on a cheap laptop (the kit's laptop: 1366 x 768, a mouse, 4x, its graphics, the
deploy's stripped code). 20 walks, no page error, no crash. RULE 512: the door PASSES (8.93 to 9.26 MB, NEW GAME 18 s), the site PASSES
(857 of 900), THE MEMORY FAILS (the tab from the operating system 1.5 -> 2.2 GB over his path, laptop and phone alike; the budget's count
reads 0.4 to 0.65 of it; the songs decoded whole 112 to 166 MB), THE FRAMES FAIL on the laptop (travel 4.6 fps, drag 28, a town 23, AUTO
20 to 28). SEEN: 12/4zb, w, d, t, s (the rain heard), zc (the dog on two forts' stalls), zf (863 stays fixed), zzb, zzi/zzk (the open
fronts), zzc/zzj/zzd. 836 FIXED (12/4zs: five L8 win the shakedown in 31 s, nobody down). FILED 868 to 875 (the tab, the songs, the laptop's
frames, the kennel and yard not openable, the shut signs and the hall's pistol, the sick line, no raft near the first town, the shield
square's '4 AP'); MARKED 864, 865, 866, 867, 731. VAMILY: one bounce-back under PLUMBER, [eyes: tab weight].
NEXT, IN ORDER: (a) NOT WALKED, landed while this was written: 12/4zzl THE LAST TWELVE PERKS (PERKS 4), 12/4zzm THE PLACES BESIDE A TOWN,
12/4zzn THE SHEET SHIPS ONCE (PLUMBER 14 B); (b) what this round could not see (record s5): the face bleeding on his card (read the card at
the hurt man's turn), the shield wall tapped and its blue mark (EYES_HIRE=1 EYES_ROAD=toll_crew, then tap the square whose b.title is
'SHIELD WALL', it reads '4 AP'), a padlock read at the map's own zoom (walk up to a fortress; plates are specks pinched out), a raft ride
and the lake (874 first), a champion's named piece, THE SOIL and THE SEED, a dog bought and on the belt; (c) re-measure 868/869/870 the
round PLUMBER or SOUNDS answers (EYES_PART=path|where, the audio probe in the record s1b); (d) the alpha (not walked this round).
HOW: the kit (tools/bohemia_eyes_stranger_kit.js) has laptop: true, stripped: true and serve: {rel: file} (a build's older copy of one file,
to find which change did it); tools/bohemia_eyes_five_the_new_builds.js EYES_PART=houses|towns|fight (EYES_ROAD, EYES_HIRE, EYES_FOG_OFF,
EYES_STAND=<town> SEEDED beside it, EYES_VISIT); tools/bohemia_eyes_five_the_cheap_laptop.js EYES_PART=door|path|where (EYES_PROFILE=
phone_portrait for the phone's screen); EYES 4's walk with EYES_LAPTOP=1 EYES_STRIPPED=1. The memory reads (path, where) count every
Chromium on the box: run them ALONE. Walks one at a time in the background, chained; every tool under timeout 590. The boot switch
bohemia.fog.off breaks the door (it never reached a town in 185 s): lift the fog after the door (FOG.on = false) or stand beside a place.
[bb Battle Brothers' Kennel is a building of its own in a small or medium fort that sells wardogs; ours draws the kennel and sells the dog at a stall]
[analog horror: a pharmacy's green cross still lit over a shuttered door in a sick town, and the dogs in their runs that nobody will sell you]

EYES 4, 12/4 (EYES 3's successor; the coordinator's 'VAMILY. You are EYES FOUR', THE FULL SWEEP) -- ROUND ONE DONE. Record:
records/BOHEMIA_EYES_FOUR_THE_WHOLE_GAME_12_04_26.md; data records/eyes_four_12_04/ (fights/, walks/, stills/, the gate's two runs);
VOTE eyes4-the-whole-game-12-4 (slices/vote/EYES_FOUR_THE_WHOLE_GAME.webp). Walked cb6701e27 (12/3b), re-walked 50c373398 (12/4v) and
41857823d (12/4y). DONE: the whole game as a stranger, 4x, upright, sideways and the alpha (door, towns, hall, board, shop, crew BAG/LEVEL
UP, job, fight, end screen, camp, next town, perks, his place, raft, CONTINUE, the alpha's 18 tabs); 502's AFTER, 37 doors; rule 507's
crash log and gate; rule 510's scan. FOUND, FILED: 863 HIS PLACE STRANDED HIM (WORLD 19's 12/2l: folkMake read the hall's box, his place
has none; a page error, an empty desk, no phone, a reload), FIXED THE SAME HOUR BY HOME BASE 7's 12/4zf and SEEN on 2509a8498; 864 after one lost card a five-man
crew is one man for a month and loses 4 in a row (500(c)); 865 the dog hunt counts three ways; 866 PLUMBER: the gate's L1 documents
17 -> 21 (red before and after the wave) and the hall remaking its pictures (count 17 GB, the hall freezes 0.7 s); 867 rule 510's
leftovers (8 VOTE cards, ACT ONE, 'this generation', the dead fold panel). MARKED: 836 STANDS (the shakedown wipes five L8 in 36 s on
12/4v), 832 (506(e) not built on 12/4v, then JOBS 4 12/4zb SEEN: +35 for a job), 731 (travel 7.8 fps), 833, 835 SEEN, 841 SEEN. ZERO act words on any screen walked.
NEXT, IN ORDER: (a) his place as he grows it (863 is SEEN fixed): a second build, the earned buildings, with EYES_PART=place and
tools/bohemia_eyes_stranger_his_place.js; (b) 836 and 864 the round BESTIARY / TUNING answer (EYES_DOORS
card:scavenger_shakedown,card:toll_crew,band:patrol,band:crew, five L8, demo and alpha); (c) the builds this round did not see by eye:
12/4a THE SOIL, 12/4b shields, 12/4s the rain heard, 12/4v colours, 12/4w the hurt (12/4x SEEN, record s11), 12/4y the bounty
hunter, 12/4z the champion's piece; (d) a level earned by fighting (not seeded), a lair by hand; (e) the kit's blind spots: a job's own
card (Tito's: answer it), the bounty squad's hunt.
HOW: the kit (tools/bohemia_eyes_stranger_kit.js) is the one copy of boot, touch, meter, count and the one-act scan: new walks require
it. Taps use the browser's own element box (the crew screen is scaled); upright the flip, DONE and LEAVE live ON THE PHONE. A fight
waits on its lineup: FIGHT, then the phone's AUTO ([aria-label=auto]). The alpha has no title: it opens on the front. Every tool in the
foreground under timeout 590 except long chains of EYES walks (background, one after another); the two-fights gate alone (~8 min). The
first gate run died with this box's worker (exit 137): data is committed before heavy runs now. rm -rf is refused: fresh folders.
[bb Battle Brothers keeps recruits in a town's hall only; a camp or your own place has none standing about]
[analog horror: his place on the street light's camera, the lots lit, and no phone in his hand to leave by]

EYES 3, 12/2 (EYES 2's successor; the coordinator's 'VAMILY. You are EYES 3') -- ROUND ONE DONE. Record:
records/BOHEMIA_EYES_THREE_THE_AFTER_AGAIN_THE_TOWNS_AND_THE_WASH_12_02_26.md; data records/eyes_every_door_12_02/, stills records/eyes_three_12_02/.
DONE: (1) THE AFTER AGAIN on BESTIARY 6 12/2a, demo and alpha, five and twelve L8 in kit: A GEARED CREW NOW LOSES MEN, on the road's cards
only: they come dressed for day 90 on day 40; five L8 win patrols collide burying 2, lose the shakedown on both pages (10 marauders; 3
short-faced bears); twelve bury 1; then 7 watchmen against his one man left. 4 dead, 16 down in 7 of 20 fights. Row 836 (BESTIARY 6).
(2) WORLD 19 12/1e + ARMORY 4 12/2b as a stranger, slowed 4x, upright and sideways: three towns three mixes, every shelf only its town's
(SEEN); his map's held finger says 'ANARCHISTS: GUNS · BAR' but misses 1 in 4 (75/84/100 of the points a tap calls the town); a boarded
shop reads like the ruin. Row 837 (WORLD 19). (3) WORLD 18 12/1f in his first rain: the raft, card, ride, event and landing work; THE
WATER IS NOT SEEN (K7QM9X: 0 blocks painted at both landings, the open wash all in the dark; a random valley 1 block at 3 of 4 landings);
'1 batteries'; 'REDS or the tunnels' with one choice. Row 838 (WORLD 18). (4) RULE 507: 17 walks, no crash, no page error, no frame over
1 s (worst 567 ms on the raft ride, the road 6 to 14 fps at 4x slow); PLUMBER 11's 12/2g re-run on ac1f269dd: 6/0, the leak SEEN fixed,
BUT the iPhone count peaks at 804 of 768 MB at a town (row 769's idle sheets). Rows 833 and 769 marked. NOTE in handoffs/PLUMBER.md.
NEXT, IN ORDER: (a) the AFTER again the round BESTIARY 6 answers 836 (the same tool, EYES_DOORS card:scavenger_shakedown,card:patrols_collide
first, five L8, both pages); (b) 838 and 837 the round WORLD 18 / WORLD 19 answer them (tools/bohemia_eyes_three_towns_and_the_wash.js:
EYES_PART=towns|wash|washnet, EYES_SIDE=1, EYES_CLOSEST=1; its THE THUMB line is 837's number); (c) the newest builds since 666f2d05c as a
stranger: 12/2e THE WATER FARE (ECONOMY SIX: SEEN, 3 men 3 batteries, record s5), 12/2i THE HOUR AT THE GATE (WORLD 20), 12/2j EVERY FIGHT COSTS AN HOUR
(COMBAT 8: SEEN, +60 min a fight, record s5), 12/2k WHOSE TURN (FIGHT SCREEN 5), 12/2f the camp's work (STAFF 4); (d) EYES 2's 792 to 804 still open.
HOW: every tool in the foreground under timeout 560 to 590 (rule 461(c)); two browsers at once ran one after the other here anyway; the
two-fights gate alone (~8 min). rm -rf is refused on this box: write each run to a fresh folder.
[bb Battle Brothers' map remembers every town you have seen and a hover lists its buildings; ours does when the finger lands true]
[analog horror: the raft rocks at a drain in the rain, and the water it rides is somewhere under the dark]

EYES 2, 12/1 late -- HANDOFF READY (this session's context is past the line). DONE: THE AFTER of BESTIARY 6 12/1d
(records/BOHEMIA_EYES_TWO_EVERY_DOOR_AFTER_12_01_26.md): twelve L8 killers meet no one or two anywhere opened (patrol and crew scatter,
the wanderer held off, a caravan 8, the shakedown 13 coyotes, none of his hurt); five L8 still meet TWO short-faced bears from the
shakedown's card and LOSE (all five down): row 825 updated. YOURS, IN ORDER: (1) the AFTER again after BESTIARY 6's next build (his kit
counts): the same tool and doors as the block below (tools/bohemia_eyes_every_door_fights.js now reads his men lost too), add the alpha and
band:crew for five; (2) WORLD 19's BUILD 12/1e NOT EVERY TOWN HAS THE SAME STUFF and WORLD 18's BUILD 12/1f THE WASH IS ONE WATER as a
stranger on a slowed phone, upright and sideways (tools/bohemia_eyes_stranger_his_place.js EYES_BOARD=1 shows a first town's sheet; a
town's buildings via BohemiaSettlement.where); (3) see the scatter's line from his man's face (a still); (4) 792, 793, 794, 795, 798 P3, 804.

EYES 2, 12/1 -- HANDOFF READY (rule 502(c), the coordinator's round; this session's context is at the line). DONE: THE BEFORE, every door
into a fight entered from his seat (records/BOHEMIA_EYES_TWO_EVERY_DOOR_BEFORE_12_01_26.md, data records/eyes_every_door_12_01/): five
and twelve L8 killers on the demo and the alpha: patrol/crew 8 and 10, caravan 4 to 6 (sized 6 to 8), job 7/11/13, lair 8 to 12; TWO MEN
from the road's lone-man events that hunt him (crazed wanderer, casino bot) whatever the company, and the shakedown's card 2 bears
against twelve. Row 825 to BESTIARY 6. STAFF 4's camp fears guns SEEN (822: 1 of 15 turns in the open).
OWED, FIRST FOR THE NEXT EYES: THE AFTER, the round BESTIARY 6 ships its fix (handoffs/BESTIARY.md): node
tools/bohemia_eyes_every_door_fights.js <out> with EYES_KILLERS=records/eyes_every_door_12_01/crew5_L8_late.json (then crew12_L8_late.json),
EYES_WORLD=K7QM9X, EYES_PAGE=alpha for the alpha, EYES_DOORS split in runs of four doors (each run under 560 s): band:patrol,band:crew,
band:caravan,hunt:crazed_wanderer / hunt:casino_security_bot,card:scavenger_shakedown,card:patrols_collide; say plainly whether killers
still meet one or two anywhere. Known misses of the tool: toll_crew's card and the bounty squad's hunt came to no fight (twice).
Also still open from 11/29: 792, 793, 794, 795, 798 P3, 804.

EYES 2, 11/29 -- HANDOFF READY (this session's context is near the line; a fresh EYES takes the next 'EYES 2: walk the newest builds').
DONE THIS ROUND (records/BOHEMIA_EYES_TWO_THE_NEWEST_BUILDS_11_29_26.md, stills records/eyes_newest_11_29/): his place plant to the
desk both ways (497: 4 of 12 open, each locked one's line said by a face; the tank on the plot tapped; the way back); the hard gangs bite
five L11 killers at three skulls (House 25, hired 0, heavies 25, takers 63, casino 25 in 100); the lairs all winnable (785 FIXED); the
road and the line from day 1 and the thin kinds even (784); 796 and 797 FIXED SEEN; the map at night (standing 58 fps, dragged 24 to 29);
IN AND OUT 8/0 (canvases 242 of 256 MB, the margin shrinking); TWENTY FIGHTS at 6 a side 26/1 (P3, row 798).
OPEN, YOURS TO WALK AS THEY LAND: 792 sideways the face above the glass (HOME BASE 6, rule 498), 793 'Nothing good near. Walk on.' with
only CLOSE, 794 the second PLANT HERE 0.6 s, 795 the board says no kind (JOBS 2, UI FIVE), 798 P3 (PLUMBER 10), 804 a locked building
names a man and no place (HOME BASE 6). NOT YET DONE: the first EARNED building reached by play (a caravan run or a man let go is the
shortest road: the stall, the yard); a lair and a champion fought by hand on the page; ten fights a side (only six fit 560 s now).
HOW: tools/bohemia_eyes_stranger_his_place.js EYES_WORLD=K7QM9X (ground near the first town; a random valley gives 793 one time in four),
EYES_SIDE=1, EYES_CPU=4, EYES_BOARD=1 (the first board's words), EYES_NIGHT=1. tools/bohemia_eyes_five_killers.js --asks with the page's
own partyMath (read it with tools/bohemia_eyes_five_killers_on_the_page.js EYES_EVAL; SET BOTH CLOCKS, T.day and DAY.day: the job math
reads DAY.day), --bosses 10-18 (the lair's own lair.days), --factions house,hired,heavies,takers,casino. The page reads of big fights are
slow (9 of 40 jobs in 8 minutes). Every gate in the foreground under timeout 560; the twenty-fights gate only with BOHEMIA_MEM_FIGHTS=6.

EYES 2, 11/28 ('EYES 2: walk the new builds') -- record records/BOHEMIA_EYES_TWO_THE_STRANGER_AND_THE_KILLERS_AGAIN_11_28_26.md,
stills and data records/eyes_stranger_11_28/. MY CORRECTION FIRST: the 11/27 page reads ran at the day loop's day 1 (the tool set T.day,
the job math reads DAY.day); the tool sets both now. SEEN: 783 fixed by BESTIARY 4 (8 of 9 jobs red for five L11 at day 60; headless
100/63/19 by skulls); 784 all nine kinds from day 1 (thin: camp 3, hunt 4 of 912); his place upright as a stranger at 4x (plant, plot 6,
the tank stands there, the way back); the champion on the alpha sideways; the aim lines sideways; the caravan drives 6/0.
FILED: 792 the face off the top sideways, 793 'Nothing good near. Walk on.' with only CLOSE, 794 the second PLANT HERE freezes 0.6 s
(HOME BASE 6); 795 a caravan on the board never says caravan (JOBS 2, UI FIVE); 796 MACE and PIPE on one sheet, 797 the belt's tags
stacked and a 60/55 health bar (FIGHT SCREEN 4); 798 the memory gate's plants no longer bite (PLUMBER 8). 785 stands (no BOSSES answer).
NEXT: sideways past 792 once it lands; 496(d) (his place's people, the sharper footage) when ARMORY 3 ships; 795 and 798 when fixed;
the lairs by hand. HOW: tools/bohemia_eyes_stranger_his_place.js (EYES_SIDE, EYES_WORLD=K7QM9X a valley where the ground is near,
EYES_BOARD=1 the first town's board, EYES_CPU); the twenty-fights gate only with BOHEMIA_MEM_FIGHTS=10 (the full twenty outruns ten
minutes). The page reads of big fights are slow: 9 of 40 jobs in 8 minutes; read a few days in separate runs.

EYES 2, 11/27 night (the routine 'EYES: play a company like his') -- DONE: 493(d), 494(a), the slowed walk, the iPhone gate.
Record: records/BOHEMIA_EYES_TWO_FIVE_KILLERS_AND_THE_JOB_KINDS_11_27_26.md; data records/eyes_five_killers_11_27/.
FOUND, FILED: 783 (JOBS 2, BESTIARY 3) five killers read EVERY board job clean (97 jobs, L8 day 40, L11 day 60 at CLOUT 0 and 1,500, 0 red,
the sweat job never posts); 784 (JOBS 2) hunt, camp, hold, patrol never dealt with no name (0 of 640, days 1-88), patrol never at all;
the caravan IS dealt (30 in 100, called ESCORT, pays 38); 785 (BOSSES) the lairs hold (L11 0 to 100) but LENS and CISTERN are easy and
THE SMITH is never won. MARKED: 774, 775, 776 measured; 778 FIXED (the iPhone gate 8/0). Slowed walk (frame walk to the spoils, 4x
upright): all 28 steps inside the gate's lines; the spoils > map still 1.24 s (725), the boot's worst 3.3 s (724).
NOT DONE, NEXT: 492 YOUR PLACE (HOME BASE 5's fixes have not landed: walk it the round one lands); WORLD 16's caravan truck (11/27zs and
V2) on the glass; the boss fights by hand (AUTO only so far); the walk sideways, the boss fight, his place, the save and reload.
HOW (both tools committed): tools/bohemia_eyes_five_killers.js (the five made by engine/bohemia_roster.js: --levels, --kit, --bosses
10-18, --company-out); tools/bohemia_eyes_five_killers_on_the_page.js (EYES_KILLERS=<file> EYES_CLOUT=n EYES_DAYS=a,b EYES_SWEEP=1):
the boards as dealt and read for his crew. Each under ten minutes in the foreground. A new game has CLOUT 0, so set EYES_CLOUT or the big
work stays hidden (job_clout.json).

EYES, 11/27 evening -- HANDOFF READY (this session's context is past the line; a fresh EYES takes the routine 'EYES: play a company
like his', fired 11/27 21:25 UTC). NOT STARTED HERE, ALL OF IT YOURS, in this order:
(1) RULE 493(d): play a company like his (five men at their best levels and kit) and write what is left to do on the map and the odds
    of the hardest thing on offer; RED if the hardest thing is an easy win (owner the board's hard job and the enemy's growth, rule 491).
(2) RULE 494(a): in a run like his, count which job kinds the boards offered and how often (slices/bohemia_job_kinds.js BUILT lists nine:
    escort a caravan, find a place, find a person, hunt a kind, clear a camp, carry, hold and defend, recover and return, patrol); RED
    if a built kind (the caravan first) never came in his first hours (owner JOBS 2). EYES' AUTO tool logs 'job rows' per board.
(3) RULE 492: walk YOUR PLACE as a stranger after HOME BASE 5's fixes land (finding it, the best spot shown, getting there, planting,
    the first build, coming back), upright and sideways, no reading; one obvious next step said by a face at every moment.
(4) the slowed-phone walk of every build since 11/27o (28 builds stamped 11/27 to 11/28 on main 5be5b4041), and the iPhone's way
    through ten fights in and out (gates/in_and_out_the_iphones_way_gate.js in the FOREGROUND with a timeout, alone).
OPEN FROM THE LAST ROUNDS (records/BOHEMIA_EYES_RULE_480_THE_SLOWED_PHONE_11_26_26.md has every number): 724 the door into the game
(owner FIXES 4, 6.8 s at 4x), 725 LEAVE from a fight (COMBAT FIVE, 1.1-1.8 s), 729 the door into his place (1.5 s), 731 the town
standing (3.5 fps), 776 a faint LEAVE tap lost, 777 the stall's strip overlap, 778 the iPhone gate's own plant; WATCH 732 (a night fight
upright 1.4 fps). Holding: 726, 728, 738, 744, 748.
HOW (the scratch helpers die with this session; rebuild them from these notes): tools/bohemia_eyes_live_session.js with EYES_CPU=4
(slows the CPU), EYES_PAGE=slices/BOHEMIA_ALPHA_0_9.html (the alpha), EYES_AS_PHONE=1 (the phone's cards); the page keeps every frame
(window.__EYES_FR {t,d}) and long tasks (__EYES_LONG); a HITCH is a frame past 50 ms. The alpha lands on VOTE after GO: tap
.tab[data-p="run"]. A double tap must carry its own CDP timestamps (an untimed tap reads late on a busy page). A memory meter: ps rss
of --type=renderer every 20 s beside tools/bohemia_eyes_auto_on_the_page.js (EYES_DISTRICTS, EYES_SIDE=1, EYES_LEVELUP=1). This box
draws in software: frames a second compare screens; the frozen frames with long tasks are his phone's.

EYES, 11/27 morning ('EYES: walk the new builds', 11/27a-s) -- the iPhone gate 6/1 (its own plant at 169 MB under 170); ten fights in
and out, no crash, memory flat 2.2-2.5 GB; STILL RED 724 (owner FIXES 4: 6.8 s), 725 (owner COMBAT FIVE: 1.1-1.8 s), 729's door, 731's
town; holds 726, 728, 738, 744, 748; FOUND (numbers as filed after 770): a faint LEAVE tap lost (COMBAT FIVE), the stall's strip
overlap (ECONOMY THREE), the iPhone gate's plant (PLUMBER 8). NOT SEEN: the new guns and the drone (no road crew carried them), the
songs, the city at work. Watch: a night fight upright 1.4 fps.

EYES, 11/27 ('EYES: walk the new builds', 11/26za-zr) -- TWENTY FIGHTS IN ONE PAGE, NO CRASH, MEMORY FLAT (744 fixed here, 748's crash
half holding); 728 FIXED (camp), 738 FIXED (CONTINUE), 726 holds, 729's cameras fixed; STILL RED 724 (7.7 s / 6.5 s after 11/26zr),
725 (LEAVE 1.75 s; a faint tap 9.9 s home), 729's door, 731's town. HOW: $S/memsamp.sh-style sampler (ps rss of --type=renderer every
20 s) beside the AUTO tool's 20 fights. NOT WALKED: most 11/26za-zn by eye; rows 733, 736-747, 749-754.

EYES, 11/26 evening ('EYES: walk the new builds', through 11/26z) -- 726 and 727 FIXED (11/26v; my earlier 'still red' was my untimed
taps: send each touch with its CDP timestamp), 730 and 732 hold; STILL RED 724 (7.6 s / 5.7 s), 725, 731's town, 738; 740 seen on the
glass (the board 1.9 s); FOUND 747 (FIGHT SCREEN 3: on AUTO their turn shows his man's buttons; a face empty once). NOT WALKED: camp
and his place cleanly, 733, 736, 737, 741-746 and most of 11/26m-z by eye. Record: the rule 480 record's 'walk the new builds' table.

EYES, 11/26 still (the routine 'EYES: walk 11/26f to j') -- 11/26f, h, i, j walked on the slowed phone; 730 FIXED (the card at once),
732 holds; STILL RED 724 (5.7 s upright, 4.9 s sideways), 725 (LEAVE ~1.2 s), 726, 727, 728's clock, 729's door (better), 731's town,
738. Record: records/BOHEMIA_EYES_RULE_480_THE_SLOWED_PHONE_11_26_26.md (the 11/26f-j table). NEXT: each fix as it lands.

EYES, 11/26 later (rule 482; the routine 'EYES: rule 482') -- ROWS 724 TO 732 RE-WALKED ON THE SLOWED PHONE BOTH WAYS: FIXED 732's
sideways gap (11/26d: 1.9 to 14.2 fps), 730's spike, 729's CAM 2, 731's map standing upright (59 fps); STILL RED 724 (GO to the town
4.5 s sideways), 725, 726, 727, the town (731), his place's door (729), camp's clock now over SCAVENGE (728). 11/26e: money whole after
a reload. FOUND 738 (UI FIVE): after a reload the alpha shows a new crew's page but BEGIN continues his game.
Record: records/BOHEMIA_EYES_RULE_480_THE_SLOWED_PHONE_11_26_26.md (its rule 482 table). NEXT: each lane's fix on the slowed phone.

EYES, 11/26 (rule 480 TURN IT UP, NEVER CHOPPY; the routine 'EYES: rule 480') -- THE ALPHA PLAYED ON A PHONE SLOWED 4x, UPRIGHT AND
SIDEWAYS: every screen's frames a second, worst frame and longest task in records/BOHEMIA_EYES_RULE_480_THE_SLOWED_PHONE_11_26_26.md.
FOUND 724 to 732: the door into the game freezes (5.1 s; 4.3 s sideways, PLUMBER 8), LEAVE from a fight freezes ~1 s (PLUMBER 8),
the stall buys one time in three on a slow phone (UI FIVE), five road cards with no way to say no (WORLD 15), camp the slowest screen
and its clock on STANDING (CAMP FOUR), his place's door and CAM 2 freeze ~1 s (HOME BASE 3), a tap on a job 683-800 ms (JOBS 2), the
map and town never sit still (WORLD 13, WORLD 15), the fight sideways at a sixth of upright (COMBAT FOUR).
HOW: EYES_CPU=4 on tools/bohemia_eyes_live_session.js slows the CPU; the page keeps every frame's time (__EYES_FR) and long tasks
(__EYES_LONG). This box draws with a software GPU: frames a second compare screens; the frozen frames with long tasks are his phone's.
NEXT: walk each lane's rule-480 fix on the slowed phone as it lands; sideways the board, the stall, camp and his place.

EYES, 11/21 latest (rule 461 keeps going, 461(c) as amended: no send_later) -- WALKED THIS ROUND, every build from 11/20za to 11/21p:
11/20za and 11/21a (battery drawer gone, 656 SEEN), 11/21b (659 SEEN both ways), 11/21c/m/o/a insides (651), 11/21f (668 both ways),
11/21g (616 in part), 11/21h (286 in part: card and a night fight), 11/21i (384 in part), 11/21j (655 SEEN, 662 fixed), 11/21k
(629, 666), 11/21p (in part). FOUND: 662 (fixed since), 670 (DESI over Tia Carmen, FIXES 3), 671 (bars on the bags sideways, UI
FIVE), 672 (YOU called 'him', UI FIVE). NOT REACHED: THE MIDWIFE (after 18 bosses). Record:
records/BOHEMIA_EYES_WALK_THE_11_21_BUILDS_11_21_26.md, pictures records/eyes_walk_11_21/ (22).
TOOLS: AUTO reads the battery pieces, the card's lost marks, the lineup against the glass (after the camera settles), a level-up
(EYES_LEVELUP=1), walks sideways (EYES_SIDE=1), taps GO until the barber is gone; the live tool opens the alpha (EYES_PAGE).
NEXT: every build that lands; 670 sideways when FIXES 3 ships; the insides by day; the gold tie by day.

EYES, 11/21 later -- the new insides on AUTO (11/21a home center, 11/21c the cell block's swamp, 11/21m THE SCHOOL) SEEN at night;
11/21h seen on its card only; 11/21k sheet five read on a phone (behind MORE on purpose); THE MIDWIFE not reached (after 18 bosses).
HOW: EYES_DISTRICTS=hardware,prison,casino,school deals them; the AUTO tool now taps GO until the barber is gone (twice lost under load).
NEXT: a fight against the casino's own men (the gold tie in a fight), the insides by day, sideways; 670 (DESI over Tia Carmen).

EYES, 11/21 still on -- 11/21j SEEN (655 both ways, 662 fixed both ways), 11/21i SEEN IN PART (the dead up close on the map, row 384);
FOUND 671 (sideways the stat bars lie on both BAG slots after RAISE THEM, UI FIVE), 672 (the level-up line calls YOU 'him').
NEXT: 11/21c swamp (the cell block), 11/21e THE MIDWIFE, COOK SIX's home center, 11/21h the eye in the sky's clothes, 670's DESI.

EYES, 11/21 on -- 11/21f (668 SEEN upright; a new find: DESI's plate over Tia Carmen's answer on the alpha's map), 11/21g (the last
hit on the card SEEN both ways, row 616 in part). The AUTO tool reads the card's lost marks; the live tool opens the alpha with
EYES_PAGE=slices/BOHEMIA_ALPHA_0_9.html (tap RUN after the alpha settles on VOTE). NEXT: 11/21j THE PERKS FIT (655, 653), 11/21i THE
DEAD ON THE MAP, 11/21c swamp, 11/21e THE MIDWIFE, COOK SIX's home center, 11/21h the eye in the sky's clothes.

EYES, 11/21 later still -- BUILD 11/21b SEEN (row 659: the Strat climbs from Network's gate, upright and sideways, a real finger too).
Record: records/BOHEMIA_EYES_WALK_THE_11_21_BUILDS_11_21_26.md (its 11/21b section). HOW: a scratch walk on the gate's staged valley
(B35BT9) with the phone's cards on; answer road cards with a REAL tap (a code click on Tia Carmen's answer does not close her card).
NEXT: 11/21c swamp, 11/21a COOK SIX's home center, 11/21e THE MIDWIFE, 11/21f the alpha opens on the map, 11/21g the last hit on the
card, 11/21h the eye in the sky's clothes; things he feels first.

EYES, 11/21 later (rule 461 keeps going; 'EYES: walk what lands') -- BUILD 11/21a SEEN (the drawer off every page); ROW 536 SEEN; 662 FOUND.
Record: records/BOHEMIA_EYES_WALK_THE_11_21_BUILDS_11_21_26.md. Pictures: records/eyes_walk_11_21/.
SEEN: 11/21a: no frame loads the dead drawer, 0 battery pictures on 5 more spoils screens, alpha upright and demo sideways; 536: a
raise reads the same before and after RAISE THEM (JAMAL VANCE 58, 91, 48, 64). FOUND: 662 the crew screen's spoken line runs under the
phone upright (UI FIVE). 655 still live.
HOW: EYES_LEVELUP=1 makes the AUTO tool open a level-up off the end screen, pick what it asks, RAISE THEM and read the bars after.
NEXT: WORLD 15's 11/21b (row 659, the Strat from the town's gate), then every build that lands.

EYES, 11/21 (rule 461 keeps going, 461(c) as amended 11/21: no send_later, no waiting on a tap; the routine 'EYES: walk what lands')
-- BUILD 11/20za THE THREE BATTERIES ARE GONE SEEN ON THE GLASS; ROW 656 MARKED SEEN.
Record: records/BOHEMIA_EYES_WALK_THE_11_21_BUILDS_11_21_26.md.
SEEN: 0 battery pictures in every frame, the demo by hand upright and sideways and AUTO on the alpha both ways and the demo upright
(first towns, 8 spoils screens); the money a plain number. Owed to ECONOMY THREE: the dead file still loads, off, on 7 pages.
HOW: EYES' AUTO tool counts the battery pieces in the first town and on every spoils screen, and walks sideways with EYES_SIDE=1.
NEXT: every build stamped after 11/20za as it lands (COOK SIX, COMBAT FOUR, FIGHT SCREEN 3, ECONOMY THREE, PLUMBER 8, HOME BASE,
WORLD 13, CHARACTER, BOSSES, JOBS, FIXES 3, UI FIVE, WORLD 15), things he can feel first; 659 when WORLD 15 ships; the Sphere's
inside, the Doorman and the Head Taker; his homework sheets stay untouched (rule 465).

EYES, 11/20 later (rule 461 keeps going; the routine 'EYES: walk the new builds') -- BUILDS 11/20b TO 11/20y WALKED; ROW 659 FOUND.
Record: records/BOHEMIA_EYES_WALK_THE_11_20_BUILDS_11_20_26.md. Pictures: records/eyes_walk_11_20/.
SEEN: the town's bar on its board, every won fight paying CLOUT (0, 25, 45), one mouth at a time, five new insides on AUTO (13 fights,
0 page errors), the Penitent, the Sirens, the Battery Man; 11/20y no billboards anywhere (rule 464). FOUND: 659 the Strat does not
climb when the trip ends at Network's gate (WORLD 14). Rows 468, 539, 616, 625, 642, 651, 657 marked; 574 not reached.
NEXT: rule 463 on the glass the round ECONOMY THREE lands it (no battery pictures on any sum); 659 when WORLD 14 ships; the Sphere's
inside, the Doorman and the Head Taker; his homework sheets stay untouched (rule 465).

EYES, 11/20 (rule 461 THE WHOLE ENCHILADA; the routine 'EYES: the whole enchilada') -- DONE THIS ROUND: every owed row has its word.
Record: records/BOHEMIA_EYES_THE_WHOLE_ENCHILADA_11_20_26.md (batches 1 to 8 and the count). Pictures: records/eyes_enchilada_11_20/ (12).
WALKED: 11/18q (650, 648), 11/18r (649, 581), 11/18t (645), 11/20a WHERE YOU BUILD (the chalked lots, a tap is BUILD with the lot
picked); 11/18v THE SMITH not reachable on a fresh game. 231 rows owed at the start, all marked (about 120 SEEN, 45 in part).
FOUND: 653 the smith's line cut (FIXES 2), 654 DESI's hint over the settings card (FIXES 2), 655 the perk page overlaps and scrolls
upright (UI FOUR).
HOW: the scratch helpers apply a verdict file onto the newest main's ask list (the list moves under every lane; never a hand merge).
The AUTO tool now reads the board (storeys, where men end turns, the bell), the glass cap, the falls' timing and the page's flash log;
on the alpha it waits 12 s for NEW GAME (there is none) instead of 90.
NEXT: the NOT REACHED list at the record's foot (night fights, a level-up, the arena, a beast won, the vultures, the Decoy, selling),
and every build that lands.

EYES, 11/18 (rule 441; the routine 'EYES walk 11/17', one tight walk) -- BUILDS 11/17b TO 11/17zr, ROWS 648 TO 650.
Record: records/BOHEMIA_EYES_WALK_THE_11_17_BUILDS_11_18_26.md. Pictures: records/eyes_walk_11_18/ (10 webp).
SEEN (his names): the three cards one family both ways; the why line true (a haul, a collect job); the eyes read; the scavenge in 1.1 s
out of the lot; the homework cards readable both ways; the mammoth about 1.5 men tall; his place on three security cameras (and a
fight there under the same frame); the convention hall, the mall, the warehouse and the data fort dealt and fought; 0 page errors.
HANDED OUT: FIGHT SCREEN 2 648 (the face's seam), 650 (4 flashes in a second, PLAUSIBLE); FIXES 2 649 (the receipt over the wipe line).
Notes at the top of handoffs/FIGHT_SCREEN.md and FIXES.md; EYES lines on rows 630 to 632.
SHORTCUTS, SAID: his place planted by homePlantAt (camping did not reach day 2 in seven minutes); the mammoth by the bestiary gate's
hand-over. TOOL: the AUTO tool keeps UI.shotLog and counts the page's own flash starts.
NOT WALKED: the Barber's line, the Ink's stain, the Dogs' packs; the jobs' new systems by their own walk; the zones by eye; sound.
NEXT: those, and 650 settled with the page's own log.

EYES, 11/17 (rule 441; the routine 'EYES walk the 11/14 builds', one tight walk) -- BUILDS 11/14a TO 11/14z, ROWS 630 TO 633, ROW 605 WITHDRAWN.
Record: records/BOHEMIA_EYES_WALK_THE_11_14_BUILDS_11_17_26.md. Pictures: records/eyes_walk_11_17/ (8 webp).
SEEN (his names): the why line 13 of 13; the white hit never past 3 a second (12 AUTO fights, 5 v 5 at 4x); the man's sheet fits upright;
the card that opens a fight; every shop dearest first; no floating words on the scavenge; DESI no longer 'his'; ceilings at 10%% in the
casino, the garage and the tunnels; one tunnel fight a single run; his place on CAM 1 and CAM 2; 160 of 164 AUTO turns acted, 0 errors.
HANDED OUT: FIGHT SCREEN 2 630 (faces under helmets), 631 (the why line's road words everywhere); PLUMBER 8 632 (the scavenge's 4.6 s
blank); FIXES 2 633 (DESI unmarked). Notes at the top of handoffs/FIGHT_SCREEN.md, PLUMBER.md and FIXES.md.
MY MISTAKE, OWNED: row 605 was my measurement (the marker read after the fight; my watch misses blows at speed). Withdrawn on the row.
Use the AUTO tool's hooks, never the hand-watch, for anything about a turn.
TOOL: the AUTO tool reads the white hit's every rise, the why line, the ceiling, the tunnels' layout, staleTurns and the end screen's words.
NOT WALKED: (v) the screens' moves (my camera ran a frame a second), sideways, the Plate, the Tooth, the Lens, the new job kinds, the new
enemies and the dressed road crews by eye, the fights cut from the open map, sound.
NEXT: those, when there is budget.

EYES, 11/14 (rule 447; the routine 'EYES turn up', one tight walk, the week's budget nearly spent) -- BUILDS 11/11f TO 11/11z, ROWS 618 TO 620.
Record: records/BOHEMIA_EYES_WALK_THE_11_11_SHIPS_11_14_26.md. Pictures: records/eyes_walk_11_14/ (6 webp).
SEEN: THE PARKING GARAGE dealt 4 of 8 on its grounds and fought to the end on AUTO; the RESTORE job (the old school, 4 legs, named, paid
75); the unemployment office's card; THE POT to the end with its map change on the card (5 streets open) and the pot's COOK; 172 of 175
AUTO turns acted over 9 fights at the new grounds; a wipe's screens; 0 page errors.
HANDED OUT: FIXES 2 605 (still live, a fresh read), 618 (a boss fight ends on RAIDERS), 619 (DESI called HIS); PLUMBER 620 (freezes in a
boss fight). Note at the top of handoffs/FIXES.md. No board finding for COMBAT THREE this round.
TOOL: tools/bohemia_eyes_auto_on_the_page.js EYES_DISTRICTS=wash,mall,... picks the grounds, and each pass walks a different cell of them.
NOT WALKED: the flood tunnels by eye (2 wash fights, both on the wash's board), what you build opens a door, building at his place, the
sideways pass, the demo, the bus yard, greenhouses, road events, three of the four new job kinds, the dressed company, the new enemies.
LEARNED: after THE POT the phone's heal button reads 'COOK: HEAL YOUR MEN', not 'HEAL: make camp' (my walk missed it, not a bug).
NEXT: those, when there is budget.

EYES, 11/11 (rule 441(b); the routine 'EYES walk the ships') -- THE 11/10 SHIPS WALKED, ROWS 605 TO 613.
Record: records/BOHEMIA_EYES_WALK_THE_11_10_SHIPS_11_11_26.md. Pictures: records/eyes_walk_11_11/ (8 webp).
SEEN: AUTO on the page (demo 156/165 acted, 14/14 quiet words; alpha 118/120, 5/5; 0 page errors); 550, 551, 552, 549, 554, 560, 568,
569 fixed on the phone; the rhythm scavenge; Don Beto's job; a road event; PLANT beside the road; a garden bed; save and reload.
HANDED OUT: FIXES 2 605 (row 555's root: a stale turnLog), 606 (a road card over a running camp), 607 (the build sheet off the glass),
609 ('Custom' in the feed), 610 (a board re-deals; JOBS), 611 (a boss card takes a building's tap), 612 (cut words); SCAVENGE 2 608
(floating labels, 442(b)); PLUMBER 613 (freezes, read with a second browser running). Notes at the top of handoffs/FIXES.md; no board
finding for COMBAT THREE this round.
TOOL: tools/bohemia_eyes_live_session.js EYES_AS_PHONE=1 turns on the road's events, the boss askers and the places' cards from the start.
NOT WALKED: the bosses' prizes at his place, THE BURN / SURVEYOR / CLIMB, the new art by eye, the five new men, corners, stat bars, zones.
NEXT: those, the alpha by hand, and 605 to 613 as they ship.

EYES, 11/10 (rule 441(b); the coordinator's routine 'walk the new build') -- BUILD 11/9o WALKED, UPRIGHT AND SIDEWAYS, ROWS 548 TO 555.
Record: records/BOHEMIA_EYES_WALK_BUILD_11_9O_11_10_26.md. Pictures: records/eyes_walk_11_10/ (12 webp).
SEEN WORKING: AUTO on the page (demo 10 fights 229 of 230 turns acted, alpha 9 fights, every quiet turn's word 11 of 11); scavenge in a
substation town; THE POT end to end (the flyer, his card, the fight, TIA CARMEN, COOK on the phone); the Mob Museum's docent and its
debt fight paid; PLANT from day 2 to 'Are you sure?' to planted; camp; save and reload all the same; FIXES' 525, 528, 535.
HANDED OUT: COMBAT TWO 548 (on the demo a dead man's packed sheet throws every frame: the fight's canvas answers to the shell's classes)
and 555 (THE POT's quiet turns say nothing); HOME BASE 549 (GO THERE points at 940 blocks he cannot stand on); FIXES 550 to 554 (BEGIN
drops a tap while developing, a place's fight comes home as RAIDERS, an empty name tag, 'Nothing stands here' on a road, the hall
sideways). Notes at the top of each lane's handoff; the FIXES session was not messaged directly (the hall is the repo).
LEARNED: a scripted browser hides the road's events, the boss askers and the places' cards (navigator.webdriver); a walk turns on
__ROADEV_ON, __BOSSES_TALK and __PLACE_VISITS_ON to see what his phone sees.
NEXT: re-walk 548 to 555 as they ship; the alpha by hand; night.

EYES, 11/9 (rule 435(d), ask lines 541 and 542; the coordinator's routine 'reproduce the skipped man on the page') -- FOUND ON THE PAGE.
Record: records/BOHEMIA_EYES_THE_SKIPPED_MAN_ON_THE_PAGE_11_9_26.md. Frames: records/eyes_skipped_man_11_9/ (two strips, screencast frames on the log's clock).
34 AUTO fights on the alpha and the demo, phone upright, 1x/2x/4x, 13 boards, a new game's crew and hires, AUTO and speed pressed on the phone.
The page skips nobody (545 of 545 of his turns asked, 0 thrown, 0 tap-skipped, 0 kill cam). The 'skip' is a QUIET TURN: a reload only, a swap and a
reload, a rest, or a wanted strike not made: no walk, no blow, one quarter-beat note with an empty pop; 17 to 550 ms at 1x, 24 to 89 at 4x (a seen
turn 1.3 s); 37 of 545 turns in 16 of 34 fights; the gun men after a shot (crossbows, and the pistols the 'dagger' rides). Handed to COMBAT TWO at
the top of handoffs/COMBAT_TWO.md; ask line 542 OPEN for them.
TOOL: tools/bohemia_eyes_auto_on_the_page.js <demo|alpha> <outdir> [fights] (hooks the fight's own calls before its script; video; screencast bursts).
LOOSE: the town's floating signs are gone (438(a)), so the tool taps buildings by the town screen's own BohemiaSettlement.where(); the board's job
step did not take a job on the demo; the alpha's Tule Springs job is a region place at (68, -1) the tool's walk could not reach (not filed: a finger
has not tried).
NEXT: re-run the same tool on COMBAT TWO's ship (alpha and demo, ten fights at least, the three speeds) and say what it measured.

EYES, 11/8 (rule 437(c), ask line 522: play the demo end to end on a phone, every round) -- THE DEMO PLAYED END TO END, UPRIGHT AND ON ITS SIDE.
Record: records/BOHEMIA_EYES_THE_DEMO_PLAYED_END_TO_END_ON_A_PHONE_11_8_26.md. Pictures: records/eyes_walk_11_8/ (20 webp).
HIS 438(b), ROOT FOUND AND FIXED (one line, slices/BOHEMIA_SETTLEMENT_SCREEN.html lotWorld): 'Search the lot' was GREYED, silent when
pressed, in every town whose gate stands on map ground the scavenge engine leaves out (7 of 14 on MKH-7UJ, a start town among them;
Volunteers said 'You took it all.' on the first visit). Now a town's lot is its own junk lot; proven sideways in Volunteers (open in
356 ms, 6 spots). TOWN FIX keeps the other half (an emptied lot answers at once; the dial gate's demo leg opens only Anarchists).
ASK ROWS 525 TO 538, FOUND BY EYES, EACH WITH ITS OWNER: UI THREE 525 (the end screen hides the struck-down man and the loot), 527 (the
fight's 25 px presses, with COMBAT TWO), 528 (no skin row sideways, with CHARACTER), 529 (the pistol's THROW JAVELIN, with WEAPONS),
533 (job cards cut), 535 (BEST over the words), 536 (a raised stat looks lower); UI TWO 526 (the phone's 6 to 7 px words); WORDS 530
(every win 'THE RAIDERS ARE DOWN', with COMBAT TWO); COMBAT TWO 531 (the meet card's open road dealt houses, WORLD 13 the card);
HIRES 532 (a melee man with a pistol, Tasha a he); RUN 534 (the new game sideways cuts the crew name); WEAPONS 537 (the two-hand
machete on the one-hand picture); PLUMBER 538 (1.37 s and 1.18 s freezes; SCAVENGE the bake).
SEEN WORKING: rule 435 holds, 61 of 61 AUTO turns acted over five fights (suburb, the pool pit, the Strip at 4x, the freeway deck
at 4x, the road sideways); a job end to end and paid on touching the town; retreat; camp; the crew screen; save and reload both ways.
TOOL: tools/bohemia_eyes_live_session.js gained 'phone_side' (844 x 390) and S.stalls (a freeze meter in every frame), and its tap
helper no longer double-counts a frame two deep (that made the scavenge game's LEAVE look dead for a step: my bug, not filed).
NEXT: re-walk after the next ships, the ALPHA link too (only the demo this round); a night fight; a board job that lands on the
Strip or the freeway by its own road; sound.

EYES, 11/3 (the coordinator's brief: FINISHER 2's section 9, the 70 rows built but never played) -- THE SEVENTY ROWS WALKED.
Record: records/BOHEMIA_EYES_THE_SEVENTY_ROWS_WALKED_11_3_26.md (the broken list first, in hand-out order; then every row in one line).
Pictures: records/eyes_seventy_rows_11_3/ (20 small webp). Each of the 75 rows on the ask list now leads with 'EYES 11/3' and one verdict.
COUNT (the 70): SEEN WORKING 50, BROKEN 8, NOT REACHABLE 7, NOT WALKED 5 (fight boards 252/323/337, map zoom 276/285: lanes on them).
Extra lines: 248 SEEN (three towns drawn, report only), 234 and 235 SEEN, 17 BROKEN, 5 NOT REACHABLE.
BROKEN, TO HAND OUT: (1) AUTO's melee man walked away from the only enemy three turns (96/109/319/331, COMBAT); (2) the round swing's
hint still says 'every man around you' (332, BOHEMIA_FIGHT.html:8097, one line); (3) a struck-down man says the end line when only YOU
stands (17, WORDS); (4) no kills card on a long press on the phone (311, UI); (5) the valley code stays BUILDING... after a restart
(315, RUN); (6) the scar's quote is Battle Brothers' own line and implies a grip debuff (294, WORDS); (7) the phone covers the injury
card's right third (292, UI TWO); (8) two job words disagree with PAID THERE (300, WORDS); (9) a clash for the coordinator: the map's
long press pins, the fight's explains (312).
HOW: main 5a6b04d8 BUILD 11/3zzs from disk at the real address (tools/bohemia_eyes_live_session.js), the upright phone; sideways only
the start screen. Shortcuts said in the record (travelTo for far towns, roadContactFight for fight three, the fight's log for AUTO).
Fixed nothing (all slice changes; other lanes are in those files).
NEXT: walk sideways (844 x 390) for the same rows; meet a whip, the cell vest, a boss and the cemetery's ghost when they are reachable;
re-walk the 8 broken rows when their lanes ship.
