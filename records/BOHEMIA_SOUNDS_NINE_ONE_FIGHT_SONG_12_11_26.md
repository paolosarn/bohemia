# SOUNDS NINE: ONE FIGHT SONG, AND IT SOUNDS LIKE YOU COULD LOSE A LIMB (12/11/26)

VAMILY rule 587 (Paolo 12/7), ask rows 1014, 1015, 1020. The research and the cooked design (rule 556), written before the build
commit and cited by it. SOUNDS EIGHT (session_01GKDyuuNr1QmJnQVcbUD4pn) died on a permission prompt and pushed nothing; this lane
started over.

His words, 12/7: 'in Battle Brothers they only had one combat song, I think, maybe maximum two. You should look into that. I kind of
fucked with that vibe... you remembered when it was combat time, and that change is significant... they had one impressive combat
track and that's all they needed... sometimes in this game the fun sound effects of some of the songs are playing... we need one
morbid sounding, realistic, like if you don't succeed you're gonna get your limbs chopped off. That's how Battle Brothers made you
feel... it's gonna be a variation of one of the early songs that I liked that are kind of stressful sounding... combat pretty
serious. I don't want no fucking whistles and Christmas sounding bullshit going on in the background' and 'you can do research, I
love Final Fantasy 10'.

## s1. THE RESEARCH: HOW BATTLE BROTHERS DOES ITS FIGHT MUSIC (the library first, rule 499(h); then its soundtrack's own listing)

Sources this box could reach: the repo's library (reference/library/battle_brothers/10_UI_AND_FEEL.md), and web search results for
the soundtrack's Steam page (store.steampowered.com/app/365380), VGMdb (vgmdb.net/album/66964 and /102580) and the developer's own
music posts (battlebrothersgame.com, 'Orchestrating the Onslaught' and ?p=16109). The pages themselves would not load here (the
network refuses battlebrothersgame.com and vgmdb.net), so what follows is what the search results quote from them, named as such.

- THE FINDING THAT PROVES US WRONG: Battle Brothers does NOT have one combat song. Its battle music is ONE TRACK PER ENEMY KIND. The
  soundtrack lists the battle tracks with the faction in brackets: 'Thug Life (Brigands)' (track 2, about 5:10), 'Bone March
  (Undead)', 'The Black Iron Pact (Orcs)', 'Rise and Fall of House Kaltenborn (Noble Houses)', the first beast battle track
  'Werewolf Woods', and in the Blazing Deserts DLC 'Battle of Ras Sanan (Southerners)'. The developers wrote that the second orc
  battle track was made 'more up-tempo and agitated than the first'. Our own library line agrees: 'music tracks per biome and a
  battle theme per enemy kind'. Steam: 39 tracks, over two and a half hours of orchestral music; composer Breakdown Epiphanies
  (VGMdb: Patrick Delaney and Dennis Meyer).
- WHY HE REMEMBERS ONE: a company's early game is brigands, fight after fight, so the player hears 'Thug Life' over and over: the
  same track every time for the same kind of enemy. That is the feeling he named ('you remembered when it was combat time'): THE
  SAME MUSIC EVERY FIGHT IS HOW THE EAR KNOWS IT IS A FIGHT. His ruling stands as he gave it (one song; a boss may have a second);
  the finding is routed (s6): Battle Brothers' real shape is one per enemy kind, if he ever wants it.
- LENGTH AND LOOP: the battle tracks run about five minutes, so a fight rarely hears the seam. Ours are 64 seconds a pass (32 bars at
  120, as every song in the book); a routine fight (2 to 4 minutes, rule 9/29) hears the pass two to four times. What keeps it from
  reading as a loop: his song's own form (A B B A C B D B A B C A D D B A, with his key moves) and the turns changing its level on
  the beat. If he says it repeats, the next step is 64 bars (128 s): +2.4 MB a take, measured, not guessed.
- HOW IT STARTS AND ENDS (what the search could confirm is thin, said plainly): the track belongs to the enemy, so it is decided
  when the fight opens; the fight's end is a sting and the world's music again. Ours: decided before the board (s3), and the fight's
  end hands back to the song after the battle (AFTERSONG, 10/25), as before.

## s2. FINAL FANTASY X, IN ITS OWN DEPARTMENT (the sound, 9/6; cited for the fight's music only)

- 'Battle Theme' ('Normal Battle', 3:22 on the soundtrack, Uematsu) plays for almost every ordinary encounter; a review calls it his
  standard battle template, kept fresh by its tunes and its chord movement. A boss has its own ('Seymour Battle', a remix of
  Seymour's theme). THE LESSON: one theme for every ordinary fight, so its first bars mean 'fight'; the boss is marked by a different
  one. Rule 587(b) is exactly this shape.
- What made bad versions bad (ours, measured): a fight played WHATEVER map song he walked in on (the street's pick, or on a faction's
  ground a random one of his set, PARTOFTOWN.fightSong), so the ear never learned the fight; and some of those songs were the bright
  ones he killed (rule 576).

## s3. THE COOKED DESIGN: WHAT HE HEARS, MINUTE BY MINUTE

- On the map, in the towns, at camp: all his songs, as they are (587(b)). The fight song is never on the road: it is tagged FIGHT,
  not OVERWORLD NIGHT, and the fence refuses it outside a fight.
- A fight is coming (the fight's frame in the page, seconds before the board; 6.5 to 9 s on his phone): the fight song's two fight
  levels decode from bytes held since his first play (1.6 MB), and on the next bar line the music becomes TOURNIQUET from its own
  first bar, at level 2: the drone, the heart, the dead clock, his bass. Measured in the demo: in before the board on the computer
  and on the 4x phone (s5).
- Their turn: level 2. His turn: level 3, 8 dB over through a phone, the hit on the beat it comes back to him (rule 207 kept).
- The fight ends: the song after the battle takes another of his songs on the next bar (10/25); if nothing does, the street's pick
  comes in on a bar line. The next fight: TOURNIQUET again, from its first bar.
- A boss fight: the same song for now (587(b) says a boss MAY have a second; nothing is built until one is asked for).
- If the song's recording cannot load: the fight takes his most tense of the nine (587(e)), SLOW BLEED, already in the book.

## s4. WHICH OF HIS NINE, AND THE SONG

- MEASURED (tools/bohemia_sounds_one_fight_song_measure.py, readings frozen in records/sounds_nine_12_11/the_nine_in_a_fight.json):
  the two fight levels of each of his nine: the spectral centre, the share over 2 kHz, the share under 200 Hz, how hard the beat
  hits (onset on the beat over off it), and the key from his own row (a flat second and a tritone count for tension, a major third
  against). SLOW BLEED 4.28, SLOW CREEP 3.71, THE PIT BOSS IS GONE 3.44, THE ORGAN IN THE DROWNED CHAPEL 1.44, THE VAULT 1.32,
  CAMPFIRE CONFESSION 0.80, REPO MAN -1.55, GHOST IN THE GRID -3.56, SATELLITE PRAYER -3.87. SLOW BLEED is remade.
- HIS NOTES, READ, NEVER GUESSED: his engine plays SLOW BLEED's 32-bar pass (tools/bohemia_sounds_one_fight_song_notes.js, the alpha
  opened read only): 40 tune notes, 192 notes of his top tier's line, 96 bass notes, his form and his key moves, in G with the flat
  second (A flat), the fourth, the tritone (D flat) and the flat seventh. His high 'deadsat' ping is left out (no bells).
- THE NAME: TOURNIQUET (what you tie on a limb so you do not lose it). Draft; his to rename.
- THE VOICES, ALL PHYSICAL MODELS, NO RECORDING, NO NOISE (587(c) 'made sounds only'; NO SAND, the second votes: band-limited noise
  is dead): the bow (a stick-slip Helmholtz motion through a wooden body, rolled off from 1 kHz) plays his tune an octave under his
  lead; the drums are struck membranes (six Bessel modes, the pitch dropping as the skin relaxes); the heart is two low knocks a beat;
  the metal is a blade dragged over a steel plate (the same stick-slip at the drag's speed, the blade catching, through the plate's
  inharmonic modes: never struck, so it never rings); the drone holds G, A flat and D flat under his moving bass and never resolves;
  his bass line on a driven low string; their turn's dead clock is a damped wooden knock. The held voices breathe with the heart (they
  drop away on every beat and swell back), so every beat lands in a hole. One worn tape over all (REPO MAN take A's spec).
- THREE TAKES (587(d)): A THE DRUMS (low war drums lead his turn, the metal where a snare would be), B THE SAW (a blade sawing on
  steel, push and pull on the eighths), C THE HEART (the heartbeat is the drum, racing on his turn). Every take: L1 -36.95, L2 -33.35,
  L3 about -25.5 dB through a phone (3.6 and about 7.8 dB up). Against his nine on the same measure: C 5.11, A 4.27, B 4.02, SLOW
  BLEED 3.32 (with the takes in the table); every take darker (centre 81 to 82 Hz against 91) and with far less over 2 kHz (-41 to
  -51 dB against -37). THE ONE THING SLOW BLEED STILL DOES HARDER: its beat (onset 6.3 against our 3.7 to 4.6): its level 3 runs
  through a compressor that slams on every kick; ours holds a drone and a bow under the beat. Said, not hidden.
- NO WHISTLE, NO BELL (tools/bohemia_sounds_one_fight_song_whistle.py): a whistle, a music box, a celesta or a bell is a high line
  with no lower note under it; the takes' longest is 0.09 s and in under 5 percent of moments; the same check catches THE WATER
  TOWER's whistle (0.28 s) and THE HOSPITAL's celesta (0.56 s, 53 percent). The first version of the check flagged every held
  note's overtones (it read the bow's harmonics as lines); the bow was darkened anyway and the check now asks the right question.
- THE TAKE THAT PLAYS: C, the most tense. His VOTE pick writes 'his_pick' into slices/vote/songs/one_fight_song/index.json and the
  songs patch puts that take in the book (587(d)).

## s5. MEASURED IN THE GAME (gates/one_fight_song_gate.js, the demo, a road fight started as THE SONGS GO IN starts one)

- Computer: the map played THE VAULT; the fight frame came, TOURNIQUET came in on a bar at its step 0 before the board; their turn 2
  and his turn 3 both on it; after the fight THE WATER TOWER at level 1; the second fight TOURNIQUET again. 8 of 8.
- Phone (CPU 4x slower): SLOW BLEED on the map, the frame at 28.1 s, TOURNIQUET in, the board at 35.6 s; never silent from the frame
  (the quietest window -41 dB); after the fight CAMPFIRE CONFESSION; the second fight TOURNIQUET. 8 of 8.

## s6. ROUTED

- THE COORDINATOR: rows 1014, 1015, 1020 can read DONE-BUILT. His word on the card (sounds9-one-fight-song-12-11, TAB: VOTE): an A,
  B or C sets his_pick (python3 tools/bohemia_sounds_one_fight_song.py index, then python3
  tools/bohemia_sounds_the_songs_go_in_patch.py and the demo re-cut). The finding of s1 (Battle Brothers is one battle track per
  enemy kind) is his to hear, if he ever wants more than one.
- BOSSES: a boss's own fight song (587(b)) would be a second 'fight' entry in the book keyed by the boss; nothing is built.
- EYES: hear a fight on his phone (the drone under the turns, the hit into his turn).
- PLUMBER: 1.6 MB of the fight song's bytes held from the first play; its two levels decoded only in a fight (as any song's).

[bb Battle Brothers gives every enemy kind its own battle track, the same one every time, so a company that fights brigands hears the
same five minutes until it knows a fight by ear; ours gives every ordinary fight one song, his SLOW BLEED made darker, from its own
first bar.]
[analog horror: a drone that never resolves under a heart that will not slow down, metal dragged in a dark room, all of it off the
same worn tape as his songs; nothing bright, nothing that rings.]
