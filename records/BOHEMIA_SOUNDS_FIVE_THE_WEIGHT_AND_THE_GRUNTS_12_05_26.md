# SOUNDS FIVE: THE WEIGHT AND THE GRUNTS, AND THE SOUND THAT STAYED IN MEMORY (12/5/26)

Lane: SOUNDS FIVE (sounds-five-01gkdyus), the coordinator's VAMILY of 12/5 (rule 515(f): 'SOUNDS FIVE (a) the weapon sounds and the
grunts, plus row 869'). Rules: 515(a), 512(c), 495, 499(h), 480, 482, the analog horror law. BUILD 12/5h - THE WEIGHT AND THE GRUNTS.
VOTE card: sounds5-the-weight-and-the-grunts-12-05 (TAB: VOTE), page slices/BOHEMIA_THE_WEIGHT_AND_THE_GRUNTS_12_05_26.html.

## 1. HIS WORDS (NOTE 14, records/BOHEMIA_PAOLO_PLAYS_BATTLE_BROTHERS_FROM_THE_TOP_11_30_26.md)
'it doesn't feel like there's enough weight between the weapon types. Like they don't get their own sound effects that I hear. I don't
hear the people like moan and grunt as they get hit.' The coordinator: every weapon kind its own swing, hit and miss (a club, a blade, a
pistol, a rifle and a shotgun each sound like themselves), a heavy hit; a grunt or groan when someone is hit, a few kinds, a man, a woman
and a beast; MADE, never recorded, never a real person's voice; wired to the fight's hit event.

## 2. MEASURED BEFORE (main 6c83cf271, the router fed every fact the fight sent)
- A club, a sword and a spear swung ONE swing (the sport breath and the wind) and missed ONE scuff (a foot on gravel).
- A sword and a spear landed ONE 'blade'; a club and a fist ONE 'blunt'.
- A blow on one of HIS was always 'hurt_body', the blunt blow with a real person's breath under it: a knife in his man sounded like a pipe.
- Nobody made a sound when hit. A shot had its own gun (the guns heard, 10/19) and its own landing (flesh_pistol, flesh_rifle,
  flesh_shotgun: the bullet lands, 10/24), so the guns already sounded like themselves; the man the round hit said nothing.
- Battle Brothers (how it does it, rule 499(h); from its scripts as modders read them, not a page in our library, so marked UNSURE):
  every attack skill carries its own SoundOnUse and SoundOnHit (a bash is not a slash is not a thrust is not a chop), a miss is the
  use sound alone, and every actor type carries its own DamageReceived and Death sets (a brother grunts, a wolf yelps, an orc roars).
  Ours does the same: the weapon's family picks the swing, the hit and the miss; the struck one's kind picks the cry.

## 3. WHAT WAS BUILT
### 3a. THE WEAPONS (tools/bohemia_sounds_the_punch.py, appended after the 26 voices before them, which stay take for take)
Every take from frozen CC0 recordings (ESC-50), cut and layered by us, through the fight's tape (FR's chain):
| voice | what it is | made of | centroid | under 300 Hz | over 3 kHz |
|---|---|---|---|---|---|
| swing_club | a thick head through air, a low roar | wind through a band rising 140 to 620 Hz with the swing's speed; a rotor blade's slap slowed for the mass | 550 Hz | -13.4 dB | -37.2 dB |
| swing_blade | the edge's whistle | a sea wash's turbulence through a narrow band rising 1.3 to 4.6 kHz (Strouhal: a thin edge sheds high) | 2,627 Hz | -35.0 | -4.6 |
| swing_point | a short fast thrust | the same air, 0.7 to 2.6 kHz, 0.13 s, and the step in behind it | 1,734 Hz | -33.0 | -11.3 |
| club_hit | a club in a man | a carpet step slowed (the body), a wood door's knock (the club's mass), a door's thump, skin; one take in three a pipe (a little steel) | 430 Hz | -1.8 | -16.2 |
| point_hit | a point going in | a sip's wet, a hand saw's stroke quickened (cloth and skin parting), the body behind it | 2,798 Hz | -8.3 | -4.7 |
| heavy_hit | under any heavy blow | a door's slam slowed, the knock slowed, the body, a log's snap in a fire twice (a bone going), a glass crush slowed | 160 Hz | -0.3 | -21.3 |
| miss_club | the head slams the ground | the foot thrown aside, a heavy step on concrete slowed, the grit | 1,062 Hz | -2.9 | -9.8 |
| miss_blade | the edge past his ear | the foot thrown aside, a high whistle passing | 3,426 Hz | -21.6 | -1.8 |
| miss_point | the point past him | the foot thrown aside, a short hiss | 2,105 Hz | -23.0 | -8.5 |
Kept: 'blade' (a sword, an axe, a cleaver), 'blunt' (a fist), 'swing_big' (a two-handed blade, 12/1); a two-handed club plays its own
swing at 0.86 speed (the tape way: slower is heavier). Levels through the game's own chain (tools/bohemia_sounds_the_punch_level.js): a
club -14 (a dB over a fist), a point -16, the heavy hit -17 under the blow it rides, swings -20/-22/-23, misses -21/-23/-23.

### 3b. THE CRIES, MADE (tools/bohemia_the_made_voice.py; no person and no animal recorded)
A model of a throat: the Liljencrants-Fant glottal pulse shaped by Rd (Fant 1995), one pulse a period on a pitch line with jitter and
shimmer; subharmonics (period doubling) and vocal fry at the end for strain and pain (the nonlinear phenomena Anikin, Pisanski and Reby
added to real cries to raise the pain heard; the method is soundgen's: Anikin 2019, Behavior Research Methods 51: 778-792); the breath
is a real sea wash's turbulence gated by the folds (no random number, 'no sand' holds); five Klatt resonators moving over the take at
Peterson and Barney's vowel means; a beast's throat from its length (a tube closed at one end: a dog's 12 cm, a big cat's 16, a bear's 30).
MEASURED on the takes (autocorrelation pitch, LPC formants on the loudest 40 ms; can't be heard here, so measured):
- grunt_man x6 (uh!, hnh, agh): pitch medians 162 to 210 Hz, F1 625 to 698 Hz, F2 1,073 to 1,239 (the nasal 'hnh': F1 278 to 286)
- grunt_woman x6: medians 281 to 360 Hz, F1 704 to 799, F2 1,201 to 1,376
- groan_man x3 / groan_woman x3 (a heavy hit): 0.5 to 0.73 s, high at the blow and falling, breaking (subharmonics), fry at the end
- hurt_canine x3 (a yelp, one take a yi-yi): 500 to 1,026 Hz; hurt_cat x3 (a snarl, 229 to 258 Hz, breathy); hurt_big x3 (a bellow, rough)
Marks: a grunt -19, a groan -17, a beast's cry -17/-18 (under the blow that drew it). Played 35 ms after the blow (the air knocked out
comes after it), theirs over there (the bullets' far: -4 dB, 5.2 kHz), never twice in 450 ms for one man, never from a man the blow put
down (the fall and the death speak for him), never from a machine, a ghost or a cutout.

### 3c. THE HIT EVENT (slices/BOHEMIA_FIGHT.html, the sound block SND; the shell's engine/bohemia_punch_heard.js)
- SND.kindOf(w, class) reads ARMORY 6's one tag first ((w.of && w.of.hits_as) || w.hits_as: club, blade, pistol, rifle, shotgun,
  heavy; BUILD 12/5d landed while this round ran), folded for the ear: a blade on a spear or a pole is a thrust ('point'), a 'heavy'
  weapon is its class's family (a hammer a club, a greatsword a blade) with the weight on every blow it lands (heavy_arm), bare fists a
  fist (a punch, not a pipe; ARMORY's bare_hands 'club' is the shake's); without a tag, the class.
- SND.struck(t, e): who (t.id), voice (man, woman by t.sex 'f', beast with its kind; none for a machine, a ghost, a decoy), sev (the
  fight's own punchSev: the same number the freeze and the glass's kick read), heavy (sev at or over ours.punch.heavy_sev, 0.6: a blow
  that takes about half his health, or a third with a head hit), down (the blow put him off the field). Every landed hit carries them,
  melee and shot alike; SND.resolve takes the attack's own note e (two call lines pass it).
- THE NUMBER IN THE TABLE: records/target/bb/ours.json punch.value.heavy_sev = 0.6 (draft, TUNING's to tune; FIGHT SCREEN SEVEN's
  big shake may read the same line). In the gate's fight (four armed men against club thugs and coyotes) nearly every blow that did not
  drop a man was heavy (sev 1): those men are thin; against armour the share falls. Said out loud, not tuned here.
- THE SHELL: swing_air {kind, heavy} picks the kind's swing; a blow {kind, heavy, voice} plays the kind's hit, the heavy hit under a heavy
  one, and the cry; 'hurt' (one of his) the same, close, his ruled 'that was you' still on top; a round {gun, voice, heavy}: the cry and
  the heavy weight only, the bullets still land it; a miss {kind} the kind's miss. A page from before the facts keeps its old sound.

### 3d. ROW 869: THE SOUND THAT STAYED IN MEMORY (engine/bohemia_decode.js, ONE DECODER)
THE FINDING THAT PROVES US WRONG: row 869 said 'the songs are decoded whole... a 230 s song 39 MB'. Measured with the file each decoded
sound came from (tools/bohemia_sounds_five_audio_alive.js: every decodeAudioData tagged, counted alive after two collections; the laptop,
his path of two fights and five towns): the 230 s and 126 s 'songs' are the VOICES' two sprites (voice_heard 59.9 MB); one song level
is alive at a time (11.6 MB). BEFORE (main 6c83cf271): the first town 112.2 MB; after the first fight and every step after 131.3 MB
(voice_heard 59.9, fight_death 19.1, fight_heard 17.6, a song 11.6, guns 8.2, punch 8.1, the town's bed 3.9, small ones).
WHAT EACH HOLDS (its energy over a frequency, the whole file): the voices -61 dB over 8 kHz and -100 dB over 11 kHz; the deaths -46.7
over 11 kHz; the radio -92.7 over 10 kHz; 22 of 31 songs' levels -40 dB or less over 12 kHz (nine carry a hat up there, -27 to -39);
the guns, the landings and the punch -27 to -32 over 11 kHz (a crack lives there).
BUILT: one decoder (engine/bohemia_decode.js, one script tag in the alpha's head, the demo cut with it) decodes a folder whose band ends
under a rate's half at that rate: the voices, the deaths and the radio at 22.05 kHz, a song's levels at 24 kHz when all three fit (b24,
measured per song by the songs' patch and cached by its md5; a phone has decoded every song at 24 kHz since 10/25, unchanged); never
under 22.05 kHz (the browser plays a buffer at another rate through a linear interpolator: at 16 kHz the voices' images would sit at
14 kHz, 17 dB under; at 22.05 kHz every image lands at 17 kHz or over and 11 dB or more under). The fight's own sounds only in a fight:
the deaths and the guns are let go 8 s after the fight's frame leaves and decoded again from their kept bytes the moment a fight's frame
comes up; the radio 30 s after its last slice ends. The guns, the landings and the punch keep the full rate (their treble), and the
landings and the punch stay (the count-up and the map's moments use them).
AFTER (the same walk, this tree): the first town 90.8 MB; after the fights 90.8 to 95.9 (a song with a hat at 44.1 kHz: 11.7); every
town after them 73.0 MB (voice_heard 29.9, fight_heard 17.6, punch 12.1 with the weight's 16 voices, a song 6.6, the bed 3.9, small
ones). 131.3 -> 73.0 MB in the towns, 44 percent; the deaths and the guns gone between fights.
NOT DONE, AND WHY: the songs in pieces (decode a piece at a time, played back to back on the audio clock): the songs were a tenth of it
(6.5 MB a level at 24 kHz now), so the big cut came first; the pieces are the next 5 to 15 MB in a fight (NEXT 1). The voices' 30 MB
by family on demand (NEXT 2). The landings' 17.6 MB: only the count-up's ticks are needed off the fight (NEXT 3).
Gate ONE DECODER (gates/one_decoder_gate.py) re-measures every file of every folder in the table and every b24 song: a new file with
treble in a band-limited folder goes red before it ships dull.

## 4. A REAL PERSON'S VOICE, SAID OUT LOUD (rule 515(a): 'never a real person's voice')
The new cries are made. Older sounds still hold real people's voices, from CC0 recordings, built before this rule: the punch's hurt_body
and down (a sport breath out, a frightened breath in), the swing's air (a breath out); the deaths' 'the man' layers (ESC-50 breathing,
coughing, laughing, snoring: 17 clips); the squiggle voices (LJ Speech, public domain, and AudioMNIST, MIT: twenty real people saying
letters). This round: hurt_body no longer plays when the fight says what struck (a blow on his man is the weapon's own hit and a made
grunt). The rest is the coordinator's call (NOTEd): rule 515(a) names the grunts; 9/23 ('sounds from real material') and 10/24 (the
squiggle from a recording) made the others on purpose.

## 5. GATES (pre-push pass, this tree)
THE WEIGHT, HEARD 11/0 (new, in the suite; --plant 5/6 red); ONE DECODER 4/0 (new, in the suite; --plant 2/2 red); THE DOG AND THE BIG
BLADE, HEARD 9/0 (re-aimed: the three sit after the 23, a thug's club its own swing, the before-sprite frozen in the repo since a shallow
clone has no 558c5cbae: it was red on any fresh clone); A BEAST BITES LIKE A BEAST 8/0 (re-aimed: his BLOWS, a round's cry is no blow);
DEATH SOUNDS THAT TERRIFY 20/0; THE BULLET LANDS 17/0; DEMO BUILD 25/0. THE GUNS HEARD red here and on clean main (quarantined since
11/10, SOUNDS', 'too few guns in 30 s'). The rest of the pass in the handoff block.

[bb Battle Brothers gives every attack skill its own use and hit sound and every actor type its own hurt and death sounds; ours gives
every weapon family its swing, hit and miss and every struck body its own made cry.]
[analog horror: the cries come off the same worn tape as the blows, a throat that is not a person's, close when it is yours and down the
street when it is theirs.]
