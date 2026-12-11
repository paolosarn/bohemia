# SOUNDS THREE -- the handoff block (written only by SOUNDS THREE; chat 08c, opened 11/27 by the coordinator for rule 488, ask row 756)

*** COORDINATOR NOTE 12/7 00:20 UTC (not a lane block), FOR SOUNDS SEVEN, READ BEFORE ANYTHING ELSE: VAMILY rule 576, Paolo: 'Fluorescent Dawn is a terrible song too, bro. All of these songs are supposed to be creepy, morbid vibes, like the original songs that I told you that I like, that were just dark vibes; you keep giving me bubbly Mario tracks.' The coordinator pulls FLUORESCENT DAWN itself. YOUR step 4 changes: measure EVERY song in the rotation (key, tempo, brightness, the instruments) against his originals (slices/vote/songs/three_levels, his nine) and the four he kept (new_four); every song that reads bright, bubbly or cheerful comes OUT OF THE ROTATION at once (quarantined, files kept, never deleted), and one VOTE card lists them all, each playable, for him to bring back or kill. Then make new dark songs the way his originals were made. Rule 575 (the enemies' hit sounds) stays your first job. ***

SOUNDS NINE (session_01GKDyuvEsK2TKQhoTgF2rsG; the coordinator's VAMILY: rule 587 only, SOUNDS EIGHT died on a permission prompt and
pushed nothing; this lane's file): 12/11 LATEST -- BUILD 12/11b ONE FIGHT SONG: EVERY FIGHT PLAYS TOURNIQUET, BUILT, NOT YET HEARD BY HIM (12/11a was
DOGS ONE's; the build 843e19f32 and the beat fix 06d7b1ff1 carry 12/11a in their messages, the stamp says 12/11b).
Research first (rule 556): records/BOHEMIA_SOUNDS_NINE_ONE_FIGHT_SONG_12_11_26.md (932092861, its own commit before the build). THE
FINDING THAT PROVES US WRONG: Battle Brothers has one battle track PER ENEMY KIND (Thug Life for brigands, Bone March, the orcs' two,
Werewolf Woods...), the same every time, which is why a brigand-heavy early game feels like one song; FFX one Normal Battle theme and a
boss's own. His ruling (one song, a boss may have a second) is built as he gave it; the finding is routed to the coordinator.
WHICH SONG (tools/bohemia_sounds_one_fight_song_measure.py, frozen records/sounds_nine_12_11/the_nine_in_a_fight.json): SLOW BLEED is the
most tense of his nine in a fight (4.28; SLOW CREEP 3.71, PIT BOSS 3.44 ... SATELLITE PRAYER -3.87). HIS NOTES READ OFF HIS ENGINE
(tools/bohemia_sounds_one_fight_song_notes.js -> records/sounds_nine_12_11/slow_bleed_notes.json: 40 tune, 192 top-tier line, 96 bass,
his form and key moves). THE SONG (tools/bohemia_sounds_one_fight_song.py render all; index): TOURNIQUET (draft name), physical models
only, no recording, no noise (NO SAND): a bowed low string (stick-slip, his tune an octave down), struck membranes, a heart (lub, dub), a
blade dragged on a steel plate (stick-slip through plate modes, never struck), a drone G / A flat / D flat that never resolves under his
moving bass, his bass on a driven string, a dead clock on their turn; the held bus draws back before each beat and slams in on it; every
strike has its edge on the grid (the heart's valve snap, the drum's knock, the blade's bite); REPO MAN take A's tape.
Three takes, three levels + hit each, slices/vote/songs/one_fight_song/take_{a,b,c}/ (2.4 MB a take) and A FIGHT previews in
fight_previews/one_fight_song/: A THE DRUMS, B THE SAW, C THE HEART. L1 -36.95 / L2 -33.35 / L3 -25.35 dB on a phone. Against his nine
(index.json beside.table): C 5.98, A 5.31, B 4.56, SLOW BLEED 3.10; less top (-38.3 to -41.6 vs -37.1 dB over 2 kHz), the beat twice as
hard (12.5 to 13.8 vs 6.3). SAID OUT LOUD: the centre sits higher than SLOW BLEED's (103 to 106 vs 91 Hz: the knocks that put the beat on
the grid). FOUND IN THE GAME: THE SONGS GO IN's BEAT ON THE GRID read level 2 62 ms off (a low thump ripples and the reader took the
ripple for the beat; 5 of 9 levels off); fixed in the music (records s4b), all 9 at 0 ms (tools/bohemia_sounds_beat_phase.py, gate F8).
Nobody's ear is claimed: numbers and the card only. THE TAKE THAT PLAYS: C (the most tense), until his
pick: set 'his_pick' in slices/vote/songs/one_fight_song/index.json (A, B or C), run the tool's index, then
tools/bohemia_sounds_the_songs_go_in_patch.py, then node tools/bohemia_cut_the_demo.js.
IN THE GAME (tools/bohemia_sounds_the_songs_go_in_patch.py, __THE_SONGS_GO_IN__ in the alpha, the demo cut): BOOK.fight (tagged FIGHT,
never OVERWORLD NIGHT; the fence allows it only while a fight holds it, its pool never has it); its two fight levels and hit held as
bytes from the first play (1.6 MB), decoded when a fight is coming; fightTurn() at the top of every booked step: the fight coming
(KILLMUS.threat/nf/coming) and its level in -> on the next bar line MUS.cur = the fight song, MUS.step 0 (its own first bar); the fight
over -> AFTERSONG's swap, else the street's pick on a bar; its load failing -> BOOK.fight_fallback SLOW BLEED (587(e)).
engine/bohemia_part_of_town.js: F.fight defers to SONGBOOK.fightTakes() (the rebuilt fight coming: a faction song hands it to the fight
song, one change; the frozen fight's old door keeps the old hand-off, ONE SONG ONLY O5) and the warm to fightOwns().
Boss fights play the same song (587(b) 'may': nothing built).
GATES: ONE FIGHT SONG 9/0 files + 8/0 computer + 8/0 phone 4x (gates/one_fight_song_gate.js, new; --plant takes the fight out); THE
SONGS GO IN's book-count leg re-aimed (the fight song is not a road song); THE MAP PLAYS THE PART OF TOWN leg 7 re-aimed to 587 (a faction
song gives way to the fight song, on its bar). The rest in the build commit.
VOTE card sounds9-one-fight-song-12-11 (TAB: VOTE; page slices/BOHEMIA_ONE_FIGHT_SONG_12_11_26.html: the three takes and BEFORE, his
SLOW BLEED as a fight played it; pictures records/target/SOUNDS_NINE_ONE_FIGHT_SONG_12_11_{phone,laptop}.webp), ask sound, A/B/C.
NEXT (this lane, in order): (1) his pick on the card; (2) if he says it repeats: 64 bars (128 s, BB's tracks run ~5 min), +2.4 MB a
take; (3) a boss's own song only when asked (587(b)); (4) SOUNDS SEVEN's NEXT below still stands.
NOTED: the coordinator (rows 1014, 1015, 1020 DONE-BUILT; the BB per-enemy finding), BOSSES (a boss song would be a second 'fight' entry
keyed by the boss), EYES (hear a fight on his phone), PLUMBER (1.6 MB held from first play; decoded only in a fight).
PENDING Paolo: nothing blocking (his A/B/C on the card).
[bb Battle Brothers gives every enemy kind its own battle track, the same one every time; ours gives every ordinary fight one song, his
SLOW BLEED made darker, from its own first bar.]
[analog horror: a drone that never resolves under a heart that will not slow down, a blade dragged on steel in a dark room, off the same
worn tape as his songs; nothing bright, nothing that rings.]

SOUNDS SEVEN (sounds-seven-01gkdyut; the coordinator's 12/7 VAMILY: rule 575 first, then rule 570(c)(e), widened by rule 576; this
lane's file): 12/7 LATEST -- TWO BUILDS, BOTH ON MAIN, BUILT, NOT YET HEARD BY HIM.
(1) BUILD 12/7d EVERY BLOW CRIES OUT (rule 575, ask row 1001). Research first: records/BOHEMIA_SOUNDS_SEVEN_EVERY_BLOW_CRIES_OUT_12_7_26.md
(ac9a90b52), the build 5382ba900, the stamp 0b5ca8d9c (deployed, pages SUCCESS). VOTE card sounds7-every-blow-cries-out-12-7 (TAB: VOTE,
page slices/BOHEMIA_EVERY_BLOW_CRIES_OUT_12_07_26.html, pictures records/target/SOUNDS_SEVEN_EVERY_BLOW_CRIES_OUT_12_7_{phone,laptop}.webp).
MEASURED BEFORE (tools/bohemia_sounds_seven_struck_probe.js, the demo through nfOpen, a phone and a laptop; readings in
records/sounds_seven_12_07/): every landed blow on theirs STARTED a cry, none was heard: 10.8 dB under the blow's tail, 35 ms in, pushed
far (-4 dB, 5.2 kHz), three made throats for 24 kinds of beast. BUILT: slices/fight_cries/ (tools/bohemia_sounds_the_beasts_cry.py, 22
families x 3 hurt takes by how hard it landed + a death, CC0 recordings of real animals only: dogs, cats, pigs, cows, crows, a rooster;
30 kinds named in index.json, a new beast row gets its family there or is guessed by name); engine/bohemia_beast_cries.js (BOH_CRIES,
head script tag; a family decoded alone through BOH_PIECES at 22.05 kHz when its beast is on the board, 8 held, let go between fights);
engine/bohemia_punch_heard.js (the cry a sixteenth after the blow, NUM.CRY 0.125; the blow's tail ducked 8 dB, NUM.DUCK_DB; a man's
made cry +7 dB; theirs -1.5 dB, top kept; pan; a beast from the bank, the old made cry while it decodes); engine/bohemia_death_sounds.js
(a killed beast its family's death, placed); the fight's sound block (SND.panOf, SND.beastsOn, BOHEMIA_COMBAT_STARTED carries beasts);
the two patch tools (the death patch now replaces the demo's block too). GATE EVERY BLOW CRIES OUT 8/0 (in the suite; ~7 min; plant red):
152 blows on the living over 11 seeded fights, 0 silent, 0 wrong, 24 of 24 beast kinds struck, 32 of 32 killed beasts their own death;
every cry 6.4 to 8.5 dB over the blow (before: 11 under).
(2) BUILD 12/7g EVERY SONG IS DARK (rule 576(c)(d), 570(c)(e), ask rows 994, 996, 1002). Research first:
records/BOHEMIA_SOUNDS_SEVEN_EVERY_SONG_IS_DARK_12_7_26.md (9ff1473d0), the build d4b563cb8, the stamp f06c6a9b2 (pages QUEUED when I
stopped). VOTE card sounds7-every-song-is-dark-12-7 (TAB: VOTE, page slices/BOHEMIA_EVERY_SONG_IS_DARK_12_07_26.html, each song playable).
WHAT PLAYS (asked of the demo's own pools): the fence's 29 recorded songs, the opening's nine, 13 part-of-town songs. THE MEASURE
(tools/bohemia_sounds_every_song_is_dark.py; readings frozen in records/sounds_seven_12_07/song_readings_*.json): a toy or party lead,
or a bright major key brighter than his own major songs (SATELLITE PRAYER, THE MARKER ON THE DOOR, his 8/2 favourite) reads bright;
FLUORESCENT DAWN, killed 12/7, reads bright (the check). QUARANTINED at once (tools/bohemia_sounds_quarantine.py; everything kept in
records/target/bb/songs_quarantine.json and more_songs/index.json 'quarantine'; --back NAME brings one back): THE ICE CREAM TRUCK STILL
PLAYS ITS SONG, THE IMPERSONATOR DOES TWO SHOWS A NIGHT, THE BUS TO BARSTOW NEVER COMES (the book 29 -> 26), HIGHWAY 15 SOUTH (CARAVANS),
PARADE OF LOST BALLOONS (COLORFUL); those two grounds play the open road. CLOSEST TO THE LINE, still playing, on the card: THE WATER TOWER,
THE BINGO HALL, THE LAST CAB, ONE SIGN IN THE BONEYARD, THE BUFFET, BROKEN WINDOW ANTHEM. GATE EVERY SONG IS DARK 4/0 (in the suite;
plant red). THE SONGS GO IN 151/0, EVERY SONG IN TURN 24/0, THE MAP PLAYS THE PART OF TOWN 17/0, MORE SONGS 613/0, MORE MUSIC 42/0,
NOW PLAYING 15/0, DEMO BUILD 25/0, PAGES PUBLISH 31/0. Also green for (1): THE WEIGHT HEARD 11/0, DEATH SOUNDS 20/0, A BEAST BITES 8/0,
THE DOG AND THE BIG BLADE 9/0, ONE DECODER 4/0. Red the same on main, not mine: music_gate SCREECH, VOTE TAB (world29 kind, run8 why),
PATCH LAYERS R1 R2 R5 (BOSSES FIVE, COMBAT THIRTEEN, PERKS EIGHT), FIRST LOAD T1 T2 (this box; R1 6.3 of 7.5 MB holds).
SAID OUT LOUD: nobody's ear is claimed (renders and numbers only). No horse, goat, llama, elephant or condor recording is in the bank
(this box reaches only the package registries): those cries are shaped from pigs, cats, a rooster and a crow; a real recording swaps in by
family. The cries are measured against the blow, not yet under the fight's music. Enemy people are all men's looks in the rig, so theirs
cry as men. The VOTE card for (1) has his A/B; the songs card has 'A keep all five out' / 'B bring back the ones I name'.
NEXT (this lane, in order): (1) rule 576(c)'s second half: new dark songs for the grounds left without one (VOLUNTEERS, CHURCH, COLORFUL,
CARAVANS), made the way his originals were (the four's render, tools/bohemia_sounds_four_new_songs.js), offered in the VOTE tab before they
play; (2) when his word lands on the songs card: --back for an A, the coordinator buries a kill (the row and the files); (3) measure the cries
under the fight's music (THE FIGHT AS HE HEARS IT's ears: the effects bus against level 3); (4) SOUNDS SIX's NEXT (1) to (6) still stand
(the songs in pieces first).
NOTED: the coordinator (rows 1001, 1002, 994, 996 can read DONE-BUILT; his words on both cards; THE MARKER ON THE DOOR is held as his
original by his 8/2 words), COMBAT THIRTEEN / FIGHT SCREEN TEN (the fight's sound block gained SND.panOf, SND.beastsOn and pan on
struck/death facts; MUSIC.started sends beasts), BESTIARY (a new beast row needs its family in slices/fight_cries/index.json kinds, or the
gate's B1 goes red), EYES (hear a fight on his phone: a coyote's yip, a mammoth's trumpet; and the songs card), PLUMBER (fight_cries 608 KB,
0.4 MB at most decoded per family in a fight).
PENDING Paolo: nothing blocking (his A/B on the two cards).
[bb Battle Brothers gives every actor type its own DamageReceived and Death sets, played where the actor stands; ours gives every beast
family its own hurt cries by how hard it landed and its own death, every man a grunt and a groan, placed where he sees them; and its music
follows the place and the faction and never plays a happy tune over a ruin.]
[analog horror: real animals on worn tape, the killing blow's cry slowing as the tape dies; the songs that sounded happy in a dead city are
out of the deck, in a box for his word.]

SOUNDS SIX (sounds-six-01gkdyus; the coordinator's 12/6 VAMILY: rule 532 first, then SOUNDS FIVE's NEXT; this lane's file): 12/6 LATEST --
BUILD 12/6zr THE VOICES BY FAMILY, BUILT, NOT YET SEEN (row 869, rule 512(c); SOUNDS FIVE's NEXT (2), taken before (1): the bigger
number, and it builds the piece decoder (1) needs). On main 8c290d85c. VOTE card sounds6-the-voices-by-family-12-6 (TAB: VOTE). Record
records/BOHEMIA_SOUNDS_SIX_THE_VOICES_BY_FAMILY_12_6_26.md. MEASURED BEFORE: the voices' two sheets decoded whole, 29.9 MB all session.
BUILT: engine/bohemia_mp3_pieces.js (BOH_PIECES, one script tag in the alpha's head): an mp3 decoded in pieces (frame headers past the
ID3 tag, LAME's Info frame left out, 8 frames of warm-up for the bit reservoir, through THE ONE DECODER; where this browser puts the
sound measured once a file: Chromium 25.08 ms = 576 + 529 samples). engine/bohemia_voice_recorded.js (inlined by tools/bohemia_squiggle_
patch.py): each family decoded from its own frames when it first speaks (fam/famNow), the nearest in by pitch while it decodes, the last
FAMS_HELD (8) kept by a use count, the breaths their own piece, borrow(T) (slices/bohemia_busy_heard.js: the town's walkers, one copy),
warm() for renders, held(); no piece decoder = each sheet whole as it comes in, the old way, every family at once. Re-aimed with reasons:
THE PC PLAYTEST, THE SOUND (borrow, warm), tools/bohemia_squiggle_level.js, ONE DECODER D3.
GATES: THE VOICES BY FAMILY 12/0 (new, in the suite): 26 families + breaths identical to the whole decode sample for sample at 44.1 kHz,
within one sample at 22.05 kHz (the whole decode trims 1,105 samples, odd, before halving: 23 us); the real demo 4.5 MB after one
speaker, 8.78 MB after fourteen people; plant 29.93 MB. ONE DECODER 4/0, DEMO BUILD 25/0, VOTE TAB 66/0, FIRST LOAD R1 6.8/7.5 MB.
The same reds as main BEFORE either of my builds (run both ways): THE SQUIGGLE, CREEPIER 17/2 (no Praat; no breath inside a line),
THE PC PLAYTEST, THE SOUND 13/2 (a town line 5.39 s; the song after the battle is a faction's, BROKEN WINDOW ANTHEM).
THE BUILD BEFORE: 12/6zf NOW PLAYING, BUILT, NOT YET SEEN. On main 69550e860. VOTE card sounds6-now-playing-12-6 (TAB: VOTE; the picture
records/target/SOUNDS_SIX_NOW_PLAYING_12_6.webp with BEFORE). Record records/BOHEMIA_SOUNDS_SIX_NOW_PLAYING_12_6_26.md.
MEASURED BEFORE: the phone's first line on the map empty; 23 of 178 songs named only by their faction or SONG 2 (11 more behind a MENU or
faction prefix); NO PLAY LOG WITH A CLOCK: SONGTURN kept an order number, no time, on his phone only, so the song he liked at about 07:45 12/6
CANNOT BE FOUND. Said so; no heart planted on a guess (a fresh game's first map song is the origin's own, but he had played that game a while).
BUILT (1) engine/bohemia_now_playing.js (BOH_NOW_PLAYING, one script tag in the alpha's head; the demo re-cut): nameOf, now, love(key)
(phone 'bohemia.songs.loved.v1' + a YES in the VOTE tab's own memory 'bohemia.vote.verdicts.v1' as song-heart-<key dashed>, kind song, title
'♥ NAME', heart:true, key; a take-back deletes only heart:true entries), turnsOf. (2) records/target/bb/songs.json (draft:true): 23 names,
loved_turns 2, loved [] (tools/bohemia_sounds_hearts.py folds filed song-heart verdicts in; --check). (3) SONGTURN (engine/bohemia_every_song_in_
turn.js, inlined by its patch tool): THE ORDER IS WHEN EACH SONG IS DUE (a round after its turn, a loved one loved_turns times sooner, the
unchosen now by heard-longest-ago): no hearts = the old order exactly (EVERY SONG IN TURN 24/0); a loved song every 16 songs, spread (half a
turn and a share-of-turns both bunched its two plays at the round's seam: measured, gaps 2 and 31). THE PLAY LOG: every start with its clock
and screen ('bohemia.songs.heard.v1', 300), heardAt(ms). (4) slices/bohemia_phone.js __NOW_PLAYING__ (UI NINE's file, one block, merged over
its 12/6v mapRead; NOTE for UI NINE): the map's home face only; BohemiaROM 6.5 px, a worn LCD's red/teal bleed; a long name steps a letter
every eighth of the beat across and back (one CSS transform, steps(n)); a tap keeps or takes back the heart, painted apart from the scroll.
GATES: NOW PLAYING 15/0 (new, in the suite after EVERY SONG IN TURN; at home the part of town takes the music back to the origin's song on its
next phrase, so the gate holds the long song as the opening tape does, PARTOFTOWN.tape), EVERY SONG IN TURN 24/0, DEMO BUILD 25/0, PAGES
PUBLISH 31/0, VOTE TAB 66/0, THE CLOCK UP TOP 22/0. Red and not this build's: PATCH LAYERS R1 R2 (the same on clean main), FIRST LOAD T1 T2
(this box; R1 6.4 of 7.5 MB holds), THE DAYS ONCE's fight AUTO 19x20.
SAID OUT LOUD: seen in pictures and measured, never heard or touched on his phone (EYES, 179). The 23 names are mine, drafts. A heart reaches
the registry only through his VOTE save. DIVIDEND DAY (an older SONG 2 name) holds the word DAY, which two clock gates read; the fence never
plays a faction SONG 2 on the map. Main moved six times under this build (12/6v to 12/6zd taken): the stamp is 12/6zf.
NEXT (this lane, in order): (1) THE SONGS IN PIECES (row 869, ~6 MB a level, ~18 MB in a fight), WITH BOH_PIECES: a level's
pieces of 8 bars (16 s at 120 BPM, each with its 8 frames of warm-up) decoded ahead on the audio clock, the playing piece and the next
held for the level playing and the level a turn would switch to; a level switch starts the other level's piece at the same step (both
pieces share frame edges, so a switch is sample-aligned: measured for the voices, bit for bit at the file's rate); THE SONGS GO IN's
block (tools/bohemia_sounds_the_songs_go_in_patch.py, the alpha's __THE_SONGS_GO_IN__) is where it lives; the probe's R.delay stays; the
seam between two pieces of one level is exact (the same untrimmed stream); hold THE FIGHT AS HE HEARS IT, ONE BEAT FOR EVERYTHING, THE
SONGS GO IN green, a long gate run; (2) warm the families of the people on screen when a town opens (the first line his own voice too);
(3) the landings only in a fight; (4) THE SONGS GO IN's BEAT ON THE GRID re-aimed; (5) SOUNDS FOUR's town in the rain and the raft's road
card; (6) when his VOTE save carries hearts: run tools/bohemia_sounds_hearts.py (or the coordinator does as it files them).
NOTED: UI NINE (__NOW_PLAYING__ lives in your phone file, one block, the map's home face; the strip's paint is nowPaint/nowLove), the
coordinator (his hearts arrive in his VOTE save as 'YES ♥ <song>' lines; file them like a card's), EYES (walk the strip and a heart on a
phone; a town's talk on his phone), PLUMBER (the voices 29.9 -> 4.5 to 9 MB for the session budget; BOH_PIECES for the songs next),
RUN TWO (bohemia_busy_heard.js borrows by SQ.borrow(T) now; the settlement screen opened alone decodes the sheets whole, as before).
PENDING Paolo: nothing.
[bb Battle Brothers has no now-playing line and no favourites: its tracks follow the place and the faction; ours names the song on the phone
and lets him keep the ones he loves.]
[analog horror: a cheap car stereo's window in a dead city, the name crawling a letter at a time, a red heart like a standby lamp.]

SOUNDS FIVE (sounds-five-01gkdyus; the coordinator's 12/5 VAMILY: rule 515(a) the weapon sounds and the grunts, and row 869; this lane's
file): 12/5 LATEST -- BUILD 12/5h THE WEIGHT AND THE GRUNTS, BUILT, NOT YET SEEN. On main b16dfaa07. VOTE card
sounds5-the-weight-and-the-grunts-12-05 (TAB: VOTE; page slices/BOHEMIA_THE_WEIGHT_AND_THE_GRUNTS_12_05_26.html with BEFORE). Record
records/BOHEMIA_SOUNDS_FIVE_THE_WEIGHT_AND_THE_GRUNTS_12_05_26.md. ARMORY 6's note below was read and used (hits_as is the fight's first read).
MEASURED BEFORE: a club, a sword and a spear swung one swing and missed one scuff; a sword and a spear landed one blade; a blow on one of his
was always the pipe (hurt_body, a real person's breath in it); nobody cried out when hit. The guns already had their own shot and landing.
BUILT (1) THE WEIGHT: tools/bohemia_sounds_the_punch.py appends 9 voices from frozen CC0 recordings: swing/hit/miss for a club (550 Hz), a
blade (a whistle, 2.6 kHz), a point (a thrust); and heavy_hit under any blow at ours.punch.heavy_sev 0.6 (punchSev) or of a hits_as 'heavy'
weapon. (2) THE CRIES, MADE: tools/bohemia_the_made_voice.py (LF glottal pulses by Rd, jitter, shimmer, subharmonics, fry; Klatt resonators;
the breath a sea wash's turbulence): grunt_man x6, grunt_woman x6, groan_man x3, groan_woman x3, hurt_canine/cat/big x3. No person, no
animal recorded (manifest 'made'). Men 162 to 210 Hz, women 281 to 360 Hz, F1/F2 on Peterson and Barney. (3) THE HIT EVENT: the fight's SND
(slices/BOHEMIA_FIGHT.html) says kindOf (ARMORY's hits_as, a blade on a spear a thrust, a heavy weapon its class's family, fists a fist),
heavyArm, and SND.struck(t, e): who, voice (man, woman by t.sex, beast), sev, heavy, down; engine/bohemia_punch_heard.js plays them, the cry
35 ms after the blow, his close, theirs far, once in 450 ms a man, never from a man put down; a round's cry rides the bullets' landing.
(4) ROW 869 AT THE ROOT: measured by file (tools/bohemia_sounds_five_audio_alive.js), the big 'songs' were the voices' sprites (59.9 MB);
engine/bohemia_decode.js ONE DECODER decodes by measured band (voices, deaths, radio 22.05 kHz; 22 of 31 songs 24 kHz on a laptop, b24 in the
book; a phone unchanged), lets the deaths and guns go between fights and the radio when idle. His path, laptop: 131.3 -> 73.0 MB in towns.
FOUND AND FIXED: re-running the old patch tools undid three guards others added by hand in the alpha (PLUMBER 14 __AFTER_THE_DOOR__, PLUMBER 8
__FIRST_PLAY_IS_LIGHT__ twice): the guards live in the tools now. FIRST LOAD R1 9.5 MB (ceiling 9.6).
GATES: THE WEIGHT, HEARD 11/0 (new), ONE DECODER 4/0 (new), THE DOG AND THE BIG BLADE 9/0 and A BEAST BITES LIKE A BEAST 8/0 (re-aimed),
EVERY WEAPON SAYS WHAT HIT 12/0, DEATH SOUNDS 20/0, BULLET LANDS 17/0, EVERY SONG IN TURN 24/0, RADIO LIVES IN THE FEED 6/0, DEMO BUILD 25/0,
PAGES PUBLISH 31/0, THE WEIGHT 7/0, THE SONGS GO IN 175/1 (BEAT ON THE GRID, quarantined). Red the same on clean main: GUNS HEARD (4),
SQUIGGLE CREEPIER (2, no Praat), PATCH LAYERS R2 R5, FIRST LOAD T1 T2 (this box).
SAID OUT LOUD: nobody's ear is claimed; the cries were checked by numbers and pictures, never heard here. heavy_sev 0.6 is a draft: in the gate's
lopsided fight nearly every blow that did not drop a man was heavy. Older sounds still hold real people's voices (the deaths' 17 breathing,
coughing, laughing, snoring clips; the punch's breaths; the squiggle from LJ Speech and AudioMNIST): rule 515(a) names the grunts, the rest is
the coordinator's call (NOTEd).
NEXT (this lane, in order): (1) THE SONGS IN PIECES (row 869's literal ask, the rest of the songs: 6.5 MB a level, ~20 MB in a fight): all 124
level files are mono CBR MPEG-1 with the same encoder delay (576): decode a piece's frames with 8 frames of warm-up, schedule pieces back to back
on the audio clock with a 4 ms overlap, hold the piece playing and the next. (2) THE VOICES BY FAMILY (29.9 MB): the same piece decoder over the
sprite's byte ranges, the families on screen only. (3) THE LANDINGS (17.6 MB) only in a fight: the count-up's tick and tally to their own small
sprite first. (4) THE SONGS GO IN's BEAT ON THE GRID re-aimed content-free: the old fold and a kit-onset fold both miss by more than 15 ms on
levels with no kit (35 and 23 of 186): check each level's encoder delay against the probe's instead. (5) SOUNDS FOUR's NEXT (1) THE TOWN IN
THE RAIN, (2) the raft's road card sound. (6) EYES hears the card and a fight on his phone (179).
NOTED: COMBAT TEN (SND.struck(t, e) is the hit's facts as they are), FIGHT SCREEN SEVEN (the big shake can read ours.punch.heavy_sev / punchSev,
the same line as the heavy hit; ARMORY's 'heavy' the other), TUNING (heavy_sev), PLUMBER SIXTEEN (the decoder and the alive tool for the
budgets), the coordinator (the real voices; patch tools whose glue had drifted).
PENDING Paolo: nothing.
[bb Battle Brothers gives every attack skill its own use and hit sound and every actor type its own hurt and death sounds; ours gives every
weapon family its swing, hit and miss and every struck body its own made cry.]
[analog horror: the cries come off the same worn tape as the blows, a throat that is not a person's, close when it is yours and down the
street when it is theirs.]

FROM ARMORY 6, 12/5 (a hand-off note for SOUNDS FIVE, not this lane's block; rule 515(a), the coordinator: 'give that list to both lanes'):
EVERY WEAPON NOW SAYS WHAT HIT (BUILD 12/5d, 2235af095). Every weapons.json row carries 'hits_as', one of six: club, blade, pistol, rifle,
shotgun, heavy (229 rows: 57, 45, 18, 32, 12, 65). THE ONE READ in the fight: (w.of && w.of.hits_as) || w.hits_as (u.weapon; a pistol's shot
rides a javelin row and now carries 'pistol' itself); bare fists are ours.weapon_kinds.bare_hands ('club'); a beast is no row (SND.beastOf).
A whip is a 'club' and keeps its 'whip' key for the crack. SND.blow's blunt/piercing/cutting by class is untouched: fold it onto hits_as as you
like. What each kind sounds like (armory.json hits_as.kinds[k].says): club a thud, blade a swish and a cut, pistol a short sharp crack, rifle a
long crack that carries, shotgun one deep boom and the spread, heavy the big one. Every row by kind: records/BOHEMIA_ARMORY_SIX_EVERY_WEAPON_
SAYS_WHAT_HIT_12_5_26.md (THE LIST). Gate EVERY WEAPON SAYS WHAT HIT 12/0 holds the data; a new weapon gets its kind from tools/bohemia_armory.py.

SOUNDS FOUR (sounds-four-01gkdyus; the coordinator's 12/4 VAMILY: 'You are SOUNDS FOUR... do SOUNDS THREE's NEXT'; this lane's file): 12/4 LATEST --
BUILD 12/4s THE RAIN AND THE RAFT HEARD, BUILT, NOT YET SEEN (rule 501; SOUNDS THREE's NEXT, done). On main 7e2ac105f.
MEASURED BEFORE: WORLD 18's rain, washes, raft and lake pontoon were silent; a storm on the map played the dry desert wind.
FIRST THE ROOM (482(c)): 29 A/B copies of long-voted cards (before_*.mp3, the kept rainforest beds; 2.53 MB) shipped with folders the
engines name whole; moved to reference/library/sound_bank/ab_archive/<folder>/; tools/bohemia_from_a_recording.py writes them there (ab());
SETTLEMENT HEARD reads the kept beds there and holds that none ship. (Other lanes have since filled the room: the site is 899 of 900 again.)
MADE: tools/bohemia_water_heard.py -> slices/vote/water_heard/ (12 files, 659 KB, CC0 through FR's tape): rain, wash_far (times the flow),
thunder_1..3, raft_open, raft_under (FR's new room kind 'culvert', convolved round the loop; the impulse frozen in
reference/library/sound_bank/rooms/culvert.flac so two runs give one md5), boat (oars on beat three of every bar: WORLD's boat is oars and a
sheet, never a motor), raft_off/raft_in/boat_off/boat_in. Its --check: eight bars and the overlap, the seam as the engine plays it, every blow
on a beat (on_attack: the blow, not the clip's first click, on the beat) and 4 dB out of the water in its band; loops with blows never limited.
AT THE ROOT (495): slices/bohemia_rain_raft.js RR.heard() (WORLD's file, read-only, 7 lines); mapState().water (RUN's, one field);
engine/bohemia_water_heard.js (window.BOH_WATER) by ONE script tag in the alpha's head, the demo re-cut; plays where MAPDESERT.want() says
the map is heard, every start on window.__beatNext; ambience on __ambBus, the rides on __sfxOut. Patch census unchanged.
Gate THE WATER HEARD 27/0 (in the suite, after THE DOG AND THE BIG BLADE): the real demo's first rain heard, a 71-block raft ride heard open
then under the street then landing, the boat heard, the town takes over, 13 of 13 starts on the grid. Card
sounds4-the-rain-and-the-raft-heard-12-04 (TAB: VOTE; page slices/BOHEMIA_THE_RAIN_AND_THE_RAFT_HEARD_12_04_26.html with BEFORE).
Record records/BOHEMIA_SOUNDS_FOUR_THE_RAIN_AND_THE_RAFT_HEARD_12_04_26.md. Green too: MAP HEARD 17/0, TRAVEL STEPS 31/0, THE RAIN RAFT 16/0,
THE WATER FARE 7/0, DEMO BUILD 25/0, PAGES PUBLISH 30/0. Red before and not ours: SETTLEMENT HEARD's three missing fight-board art json;
THE PATCH LAYERS ONLY GO DOWN R2/R5 (COMBAT 8, CHARACTER 7).
SAID OUT LOUD: frames on this box (CPU 4x, a storm and a raft ride): 8.8 fps heard, 9.6 with the files blocked, long frames 37 vs 36; the box
is far slower than a phone; the frame walk has no storm (NOTEd PLUMBER 8). Nobody's ear is claimed: chosen by numbers and pictures.
NEXT (this lane, in order, the same routine): (1) THE TOWN IN THE RAIN: a settlement screen and his place under the camera still play dry
in a storm (engine/bohemia_settlement_heard.js is SOUNDS'; the screen's OPEN message would carry the weather, the bed lays the rain under
the town's own); (2) check the raft's and the boat's event cards make the road card's sound (PUNCH 'road_stop' from roadCardSeen) when
they stop a ride; (3) SOUNDS THREE's (2): re-aim THE SONGS GO IN's 'THE BEAT ON THE GRID' to read the kit; (4) the next song batch when
there is room (899 of 900); (5) EYES hears the card and a storm on his phone (179).
NOTED: RUN (mapState().water), WORLD (RR.heard()), PLUMBER 8 (a storm and a ride in the frame walk), PLUMBER 9 (four two-copy loop
players in the shell: one engine loop player would retire three).
PENDING Paolo: nothing.
[bb Battle Brothers' world map changes its ambience with the ground; it has no weather and its ports jump, so there is no ride to hear. Ours adds both.]
[analog horror: a flood under a dead city in the dark; the raft's knocks come back off a tunnel nobody can see the end of.]

SOUNDS THREE (sounds-three-01gkdyus): 12/1 LATEST -- BUILD 12/1zs THE DOG AND THE BIG BLADE, BUILT, NOT YET SEEN (rule 499 (e)(f), note 8; the
routine 12/1). The dog barks when let go (the fight never played the let-go: 'dog' was missing from NOTE_BEATS, fixed and NOTEd to COMBAT),
bites as a big dog (not the coyote's lowered bark), the longsword's sweep is heavier (two-handed = heavy). tools/bohemia_sounds_the_punch.py
voices swing_big, dog_bark, dog_bite (appended; ESC-50 CC0, four big dogs measured); engine/bohemia_punch_heard.js routes let_go, {heavy},
{dog}; the punch patch now also replaces the demo's block. Gate THE DOG AND THE BIG BLADE, HEARD 9/0 (the real fight, bare). Card
sounds3-the-dog-and-the-big-blade-12-01. Record records/BOHEMIA_SOUNDS_THREE_THE_DOG_AND_THE_BIG_BLADE_12_01_26.md.
ALSO 12/1: THE SOIL's field (BOSSES 11/29, a thing he can stand at his place) was silent there: it has its sound now (a hoe in dry
ground, the wind in the stalks; by day only), and HIS PLACE HEARD reads the screen's list whole (a comment on its line had blinded D1).
NEXT (the same routine, not started): THE RAIN, THE RAFT AND THE LAKE BOAT HEARD (rule 501). Found: WORLD 18's slices/bohemia_rain_raft.js owns
the raft (RR.raining(), RR.flow(), RR.ride); the map's state (slices/BOHEMIA_CITY_WORLD.html mapState(), RUN's) carries no weather and no
ride, and the map's sounds are the shell's MAPDESERT (inline in the alpha/demo, the desert bed on 'bohemia-mapstate'). The way: two fields
in mapState (rain/flow and the ride's kind, under the street or not), one engine module of SOUNDS' (the rain bed, far thunder, the raft's
rush in the channel and its culvert echo under the street, the boat's outboard and the lake) loaded by a script tag in both shells, its
files from ESC-50 CC0 (40 rain, 11 thunderstorm, 7 sea waves, 13 engine, 16 toilet-flush rushes found CC0; the bank's list and licence
fetched from raw.githubusercontent.com to /tmp/claude-0/ext/esc50, audio by file the same way). The site is about 893 of 900 MB.

ROUND SIX (BUILD 11/29zs): SIX MORE SONGS, BUILT, NOT YET SEEN (rules 482, 488; the routines
'the next batch of songs the same way as the good ones'). FIRST THE ROOM (1bd2e8d99, rule 495): the book names each song's folder and a
named folder ships whole, so the VOTE-only A FIGHT previews shipped for good; they now live in slices/vote/songs/fight_previews/<list>/
with their measurements, named by each list's index.json (tools/bohemia_sounds_three_levels.js previewOf), so a voted song's preview
leaves the site (885.5 -> 880.5 MB). THEN six songs in tools/bohemia_sounds_more_songs.js (made '11/29'; record ONE slug at a time now,
94 to 228 s each, never 'all': a re-record re-renders levels 2 and 3): 31 in the book, the first repeat 74.4 minutes in. Six cards
sounds-more-song-<slug>-11-29 (a card's sha is the commit of its RECORDINGS now, not its folder). The VOTE tab gate's FULL SIZE leg takes
its sample from behind MORE when the first screen has none (told to RUN TWO). The site is 893 of 900 MB: the next batch needs room again
(the six previews leave when he votes, 1.9 MB). Record: records/BOHEMIA_SOUNDS_THREE_MORE_SONGS_THE_SAME_WAY_11_27_26.md round four.
SAID OUT LOUD 11/29: THE FIGHT AS HE HEARS IT --fast reads D red on this box with and without the six (blows 103 of 115 and 105 of
122 within 25 ms of a beat, 23 to 25 sounds reaching the shell late from the fight page's own thread); the songs' legs are green (all 31
at least 7.8 dB his turn over theirs). The lateness is the fight page's thread under load: PLUMBER's, as the leg's own note says.

ROUND FIVE (BUILD 11/29s): YOUR PLACE HEARD, BUILT, NOT YET SEEN (rule 496, ask row 720; the
routines 'his place's own sound under the one camera'). Under the one camera his place played the town's desert bed; now the camera's own
bed (feed b's night made long: the ballast on keys 4 and 9 of every bar, the siren moved to the far pool; by day the wind) and every thing
on his plots (all 15 the screen can stand, and a plot going up) heard through the camera's mic, one at a time on the shell's beat, louder by
the camera's real metres; at night the people's work stops; a tap answers up close. tools/bohemia_his_place_heard.py ->
slices/vote/his_place_heard/ (709 KB, CC0); engine/bohemia_settlement_heard.js home(); the screen's homeFeedSync tells it (three lines).
HIS PLACE HEARD 16/0 (in the suite). Card sounds3-his-place-heard-11-28 (TAB: VOTE). Record:
records/BOHEMIA_SOUNDS_THREE_HIS_PLACE_HEARD_11_28_26.md. NEXT HERE: his people's steps on the footage once 496(d) walks them.

ROUND THREE (BUILD 11/27zr): THE DRONE HEARD, BUILT, NOT YET SEEN (rule 490, the routine's
'the next songs and the drone'). The drone whines going up, lands with a blast (the rocket's house too), pops and clatters shot
down, from real recordings (tools/bohemia_bullet_lands.py voices drone_whine, blast, drone_down; the fight names them in its own
sound lines; engine/bohemia_bullet_lands.js plays them, the old power-on and shot until loaded). BULLET LANDS 17/0, THE GUNS GROW UP
23/0. Card sounds3-the-drone-heard-11-27 (TAB: VOTE). The bursts were already real guns, one per round.

ROUND TWO (BUILD 11/27w): BUILD 11/27w EVERY ORIGIN ITS OWN SONG, BUILT, NOT YET SEEN (the routine's
'keep cooking', rule 488(b) on 237(b)). Before it: BUILD 11/27i TWELVE MORE SONGS, EVERY ONE IN TURN (below).

ROUND TWO, WHAT HE HEARS (TAB: VOTE, the card EVERY ORIGIN ITS OWN SONG; and a new game as THE PROMISE KEEPERS or THE HUNTERS):
those two origins no longer borrow another's song: THE PROMISE KEEPERS open on THE ORGAN IN THE DROWNED CHAPEL, THE HUNTERS on
SLOW CREEP, his own songs, from the tape's first beat (his engine plays them at once; the tape ends 3 s before any recording may
load). Fifteen origins, fifteen songs. engine/bohemia_part_of_town.js ORIGIN_SONG 'SONG:<name>'; the part-of-town patch now
replaces the demo's block too; THE MAP PLAYS THE PART OF TOWN 17/0 (every origin its own, no two the same).
THE NEXT BATCH WAITS ON ROOM: the published site was 899 of 900 MB (885 on 11/29); a song is about 2 MB. The cap and the publish list are PLUMBER
8's (10.1 MB of the songs' A FIGHT previews ship though only cards play them, 13 of those cards already voted). Not squeezed in.

ROUND ONE (BUILD 11/27i):
TWELVE MORE SONGS, EVERY ONE IN TURN, BUILT, NOT YET SEEN
(rule 488, ask row 756). Record: records/BOHEMIA_SOUNDS_THREE_MORE_SONGS_THE_SAME_WAY_11_27_26.md.

WHAT HE HEARS (TAB: VOTE, twelve cards 'A NEW SONG: ...', each plays 1, 2, 3 and A FIGHT; and the DEMO and the alpha on the
map, in every fight and after it): twelve new songs made exactly the way the four of 10/25 were (same tool, same form, same
tape, same three levels, same 120 beat), so the road plays 25 songs instead of 13; and the rotation now plays every song
once before any plays twice, never the same twice in a row, the least played next. An hour never repeats a song.

WHAT WAS WRONG, MEASURED (the alpha's own pickers, 400 simulated hours, a song every 144 s): 13 songs; 11.5 different an hour;
the first repeat a median 12 minutes in; a song back after 4.8 minutes. Nothing missing on rule 237: 13 of 13 factions and
15 of 15 origins have a song; two pairs of origins share one (THE FAITHFUL and THE PROMISE KEEPERS; THE DESERTERS and THE
HUNTERS).

WHAT IS BUILT:
- THE TWELVE: tools/bohemia_sounds_more_songs.js (no render of its own; it records through
  tools/bohemia_sounds_four_new_songs.js, whose render now also takes a five-note scale, a B-section chord line, a measured
  bass and pad balance and a drum cut at its peak; the four render as before). slices/vote/songs/more_songs/<slug>/.
- THE GAME: tools/bohemia_sounds_the_songs_go_in_patch.py reads more_songs too: the book is 25 songs in the alpha and the demo.
- THE ROTATION: engine/bohemia_every_song_in_turn.js, inlined by tools/bohemia_sounds_every_song_in_turn_patch.py (after
  __THE_PART_OF_TOWN__, and one line at the head of CITYMUS.pick and MENUMUS.pick). window.SONGTURN.
- THE CARDS: twelve, registry ids sounds-more-song-<slug>-11-27, pages slices/BOHEMIA_MORE_SONG_<SLUG>_11_27_26.html.
- THE GATES (in the suite): MORE SONGS, THE SAME WAY (gates/more_songs_the_same_way_gate.py); EVERY SONG IN TURN
  (gates/every_song_in_turn_gate.js, with THE PLANT). THE SONGS GO IN re-aimed to the bigger book.

SAID OUT LOUD:
- Nobody's ear is claimed: the songs are chosen and checked by numbers and by the tune's picture. He is the ear, on the cards.
- A new song has no live engine: silent until its recording decodes. The rotation chooses the next song a phrase early and
  THE SONGS GO IN loads it then, so on the road it is in; after a fight the queued song's bytes are held and it decodes on the
  first bar (the phone's time to decode not measured this round).

NEXT (this lane, in order): (1) the next batch (rule 237(e): the thirteen faction songs remade at three levels the same way,
then more road songs) when there is room under the 900 MB cap (893 on 11/29; his votes on the six free 1.9 MB); (2) re-aim THE SONGS GO IN's 'THE BEAT ON THE GRID'
to read the kit, not a slow lead's swell (it reads the same file 0 ms at 44.1 kHz and 75 ms at 24 kHz); (3) EYES hears the
twelve and the two origins on his phone (179).
PENDING Paolo: nothing.
[bb Battle Brothers ships a dozen or so exploration tracks and cycles them; ours now cycles 25 on the road, every one before a repeat.]
[analog horror: every song goes through the same worn tape; the drums are real recordings of a dead city (a crow on the rail,
a car horn at the drive-in, a cough on the ward, a bottle breaking in the motel lot).]
