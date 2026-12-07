# EVERY SONG IS DARK: THE SWEEP (SOUNDS SEVEN 12/7/26; VAMILY rule 576(b)(c)(d), rule 570(c)(e); ask rows 994, 996, 1002)

## HIS WORDS
12/6: 'The drive in shows the same reel is terrible, doesnt fit our world.' 'Hands that still work is a terrible song too, remove it.'
'The slot machines still sing to you is a terrible song.' 12/7: 'Fluorescent Dawn is a terrible song too, bro. All of these songs are
supposed to be creepy, morbid vibes, like the original songs that I told you that I like, that were just dark vibes, like you keep
giving me fucking bubbly Mario tracks, bro. Like, what the fuck?'

## 1. WHAT PLAYS (measured in the demo, the game's own pools in the page, 12/7)
The street's fence: 29 recorded songs (his nine, the four he kept, the sixteen more). The opening: his nine. The parts of town: 13
engine songs (one or two a faction; CHURCH and VOLUNTEERS already had none left). The day's and dusk's engine songs and the extra
menu songs are fenced out: they never play (RATTLESNAKE's chiptune lead among them: it would read bright, it is not in the rotation).

## 2. RESEARCH: WHAT THE FOUR HE KILLED SHARE, AND WHAT HIS OWN SOUND LIKE (rule 556)
- The four killed: THE DRIVE-IN SHOWS THE SAME REEL (A flat MAJOR, a honky-tonk piano), THE SLOT MACHINES STILL SING TO NOBODY (B MAJOR,
  a toy piano, an 808, a bell pad), HANDS THAT STILL BUILD (a six-note MAJOR scale, a chime), FLUORESCENT DAWN (MAJOR pentatonic with
  its seventh, a Wurlitzer, swung). Every one a bright major key, three with a toy or party lead. 'Bubbly Mario' is exactly that: the
  major pentatonic and a bright plucked or chip lead (Koji Kondo's overworld themes are major and bouncy; horror scores sit in minor,
  modal and chromatic keys and in dark timbres).
- His own: his nine and the four he kept are minor or modal (aeolian, phrygian, dorian, harmonic minor, the dark pentatonics), on
  organs, cold pianos, a ghost flute, a drowned piano, a real church bell. TWO ARE MAJOR AND STILL DARK: SATELLITE PRAYER (one of his
  nine) and THE MARKER ON THE DOOR (8/2: 'one of my new favorite songs'): major pentatonic, and the darkest sound in their groups.
- THE FINDING THAT PROVED THE EASY RULE WRONG: brightness of sound alone does not separate what he hated. The two killed recordings
  measure 439 and 397 Hz (centroid), 19.8 and 15.1 dB under the whole over 2 kHz; the church bell he kept measures 2,657 Hz, 2.0 dB.
  And a major key alone is not the test either (SATELLITE PRAYER, THE MARKER ON THE DOOR).

## 3. THE MEASURE (tools/bohemia_sounds_every_song_is_dark.py; readings frozen in records/sounds_seven_12_07/song_readings_*.json)
A song reads BRIGHT when its lead is a toy or a party (a music box, a toy piano, a honky-tonk, a chime, a confetti pop, a chiptune), OR
its key is a bright major (the major third, no minor third, no flat second) AND it sounds brighter than every major song of his own in
its group (its centroid or its share over 2 kHz). The readings are the songs' own audio: a recording's level 1 (the map level, 40 s),
an engine song rendered by the engine's own scheduler (tools/bohemia_eyes_hear.js, 12 bars), each group against its own (his major
recorded: SATELLITE PRAYER 138 Hz, -52.1 dB; his major engine songs: SATELLITE PRAYER and THE MARKER ON THE DOOR, at most 146 Hz,
-29.0 dB). THE CHECK: FLUORESCENT DAWN, killed 12/7, measured the same way, reads bright (358 Hz, -27.8 dB): the measure agrees with his
ear on the one song it can be checked against. None of his originals reads bright.

## 4. TAKEN OUT AT ONCE (quarantined: out of every pool, everything kept; tools/bohemia_sounds_quarantine.py --back brings one back)
THE ICE CREAM TRUCK STILL PLAYS ITS SONG (G lydian, a music box), THE IMPERSONATOR DOES TWO SHOWS A NIGHT (E flat mixolydian, a twangy
guitar, swung, clapping), THE BUS TO BARSTOW NEVER COMES (D mixolydian, a harmonica, swung), HIGHWAY 15 SOUTH (CARAVANS' song, major
pentatonic), PARADE OF LOST BALLOONS (COLORFUL's song, major pentatonic, a party-pop lead). The three recordings stay on disk (their list
entries kept in more_songs/index.json 'quarantine'); the two engine songs' rows, tags, canon marks and 8/2 tool lines are kept word for
word in records/target/bb/songs_quarantine.json. COLORFUL's and CARAVANS' ground now plays the open road's set (rule 570(d)'s fallback).
The book: 29 to 26 recorded songs. The rotation still turns every song once before any twice (EVERY SONG IN TURN 24/0).

## 5. STILL PLAYING, CLOSEST TO THE LINE (rule 570(c)(e): 'say plainly which might miss the same way'; nothing cut without his word)
All minor; the brightest by their own audio: THE WATER TOWER READS OUT NUMBERS (a whistle), THE BINGO HALL CALLS ONE MORE NUMBER (a muted
trumpet, swung), THE LAST CAB ON THE STRIP (a jazz sax, swung), ONE SIGN IN THE BONEYARD STILL BUZZES (a vibraphone), THE BUFFET STILL
LAYS OUT THE TRAYS (an accordion, oom-pah), and of the parts of town BROKEN WINDOW ANTHEM (the ANARCHISTS', a sparking punk lead). Each
plays in the card.

## 6. THE CARD AND THE GATE
VOTE card sounds7-every-song-is-dark-12-7 (TAB: VOTE), page slices/BOHEMIA_EVERY_SONG_IS_DARK_12_07_26.html: the five taken out, the six
closest, two of his own to compare, each playable (the engine songs' previews in slices/vote/songs/quarantine/). Gate EVERY SONG IS DARK
4/0 (gates/every_song_is_dark_gate.js): D1 every song in the rotation measured and dark, every bright one in quarantine; D2 the measure
agrees with his ear (FLUORESCENT DAWN bright, no original bright); D3 the quarantine out of every list and kept; D4 none plays (the demo,
his phone: the fence, the book, the opening, every part of town, the rooms; COLORFUL and CARAVANS ask for the open road). --plant (a
quarantined row put back) goes red on D3 and D4.

## 7. NEXT (rule 576(c)'s second half)
New dark songs for the factions left without one (VOLUNTEERS, CHURCH, now COLORFUL and CARAVANS), made the way his originals were made,
offered in the VOTE tab before they play. When his word comes on the card: --back for an A, the coordinator buries a kill.

## THE READINGS (every song read; centroid Hz, share over 2 kHz dB)
| song | reads | group | scale | lead | centroid | over 2 kHz |
|---|---|---|---|---|---|---|
| THE ICE CREAM TRUCK STILL PLAYS ITS SONG | OUT (quarantined) | recorded | 0,2,4,6,7,9,11 | musicbox | 881 | -6.8 |
| THE IMPERSONATOR DOES TWO SHOWS A NIGHT | OUT (quarantined) | recorded | 0,2,4,5,7,9,10 | telecaster | 699 | -13.9 |
| THE BUS TO BARSTOW NEVER COMES | OUT (quarantined) | recorded | 0,2,4,5,7,9,10 | harmonica | 317 | -16.7 |
| HIGHWAY 15 SOUTH | OUT (quarantined) | engine | 0,2,4,7,9 | wanderlead | 176 | -29.2 |
| PARADE OF LOST BALLOONS | OUT (quarantined) | engine | 0,2,4,7,9 | confettipop | 292 | -23.9 |
| A NAME NOT YET CHOSEN | dark: plays | engine | 0,3,7,10 | blankslate | 215 | -27.5 |
| BROKEN WINDOW ANTHEM | dark: plays | engine | 0,3,5,6,10 | shatterspark | 405 | -15.7 |
| DEAD MANS SLIDE | dark: plays | engine | 0,3,5,7,10 | lapsteel | 292 | -25.7 |
| DELTA BLUES | dark: plays | engine | 0,3,5,6,7,10 | bottleneck | 114 | -30.0 |
| FLUORESCENT DAWN | killed 12/7: reads bright (the check) | engine | 0,2,4,7,11 | wurli | 358 | -27.8 |
| SERVER FARM | dark: plays | engine | 0,1,3,7,8 | glitch | 141 | -25.0 |
| THE BOSS TAKES HIS CUT | dark: plays | engine | 0,3,5,7,9 | pockettwitch | 179 | -29.8 |
| THE COUNTING ROOM | dark: plays | engine | 0,1,5,6,10 | ledgerscratch | 126 | -23.1 |
| THE FORECLOSURE NOTICE | dark: plays | engine | 0,1,5,6,10 | evictionbell | 103 | -34.4 |
| THE LAST GOOD CHECK | dark: plays | engine | 0,3,5,7,10 | faucetdrip | 108 | -32.3 |
| THE MARKER ON THE DOOR | HIS (the reference) | engine | 0,2,4,7,9 | brokenrosary | 146 | -29.0 |
| THRONE OF STATIC | dark: plays | engine | 0,2,3,7,8 | staticfanfare | 80 | -32.8 |
| WHAT THE APPRENTICE BUILDS | dark: plays | engine | 0,3,5,7,10 | weldflash | 202 | -27.1 |
| CAMPFIRE CONFESSION | HIS (the reference) | recorded | 0,2,3,7,10 | strum | 67 | -50.3 |
| GHOST IN THE GRID | HIS (the reference) | recorded | 0,2,3,7,9 | signalfade | 176 | -37.6 |
| LAKE MEAD GIVES BACK WHAT IT TOOK | dark: plays | recorded | 0,2,3,7,8 | shakuhachi | 554 | -16.5 |
| ONE SIGN IN THE BONEYARD STILL BUZZES | dark: plays | recorded | 0,3,5,7,10 | vibraphone | 712 | -13.6 |
| REPO MAN | HIS (the reference) | recorded | 0,2,3,7,8 | coldpiano | 109 | -27.0 |
| SATELLITE PRAYER | HIS (the reference) | recorded | 0,2,4,7,9 | solarhymn | 138 | -52.1 |
| SLOW BLEED | HIS (the reference) | recorded | 0,1,5,6,10 | rustlead | 87 | -42.8 |
| SLOW CREEP | HIS (the reference) | recorded | 0,1,5,6,10 | rustlead | 97 | -41.8 |
| THE BINGO HALL CALLS ONE MORE NUMBER | dark: plays | recorded | 0,2,3,5,7,8,10 | mutetrumpet | 674 | -9.9 |
| THE BUFFET STILL LAYS OUT THE TRAYS | dark: plays | recorded | 0,2,3,5,7,8,11 | accordion | 374 | -14.3 |
| THE CHURCH CLOCK STRIKES TWELVE | HIS (the reference) | recorded | 0,2,3,5,7,8,10 | church bell | 2657 | -2.0 |
| THE HELICOPTER THAT NEVER LANDS | HIS (the reference) | recorded | 0,2,3,5,7,9,10 | ghostflute | 149 | -25.6 |
| THE HOSPITAL KEEPS ONE LIGHT ON | dark: plays | recorded | 0,2,3,5,7,8,10 | celesta | 489 | -14.3 |
| THE LAST CAB ON THE STRIP | dark: plays | recorded | 0,1,3,5,7,8,10 | jazzsax | 593 | -12.6 |
| THE LOUNGE SINGER STILL TAKES REQUESTS | dark: plays | recorded | 0,2,3,5,7,9,10 | ondes | 527 | -15.8 |
| THE MONORAIL RUNS WITH NOBODY ON IT | dark: plays | recorded | 0,1,4,5,7,8,10 | clarinet | 418 | -15.7 |
| THE MOTEL SIGN SAYS VACANCY | dark: plays | recorded | 0,2,3,5,7,9,10 | lapsteel | 455 | -19.1 |
| THE NIGHT SHIFT AT THE DAM | dark: plays | recorded | 0,2,3,5,7,9,10 | frenchhorn | 352 | -16.2 |
| THE ORGAN IN THE DROWNED CHAPEL | HIS (the reference) | recorded | 0,2,3,7,10 | hollowvowl | 118 | -40.9 |
| THE PAWN COUNTER AT FOUR IN THE MORNING | HIS (the reference) | recorded | 0,2,3,5,7,8,11 | drownedpiano | 315 | -20.2 |
| THE PIT BOSS IS GONE | HIS (the reference) | recorded | 0,2,3,7,8 | rouletteghost | 94 | -41.8 |
| THE POOL ON THE STRIP HAS GONE GREEN | dark: plays | recorded | 0,2,3,5,7,8,10 | kalimba | 425 | -25.5 |
| THE SODA MACHINE STILL TAKES COINS | HIS (the reference) | recorded | 0,1,3,5,7,8,10 | drawbarmorph | 778 | -13.3 |
| THE VAULT | HIS (the reference) | recorded | 0,2,3,7,8 | duskorgan | 96 | -36.1 |
| THE WATER TOWER READS OUT NUMBERS | dark: plays | recorded | 0,1,5,7,8 | whistle | 704 | -9.7 |
| THE WEDDING CHAPEL TAKES ONE MORE BOOKING | dark: plays | recorded | 0,2,3,5,7,8,11 | pumporgan | 531 | -19.3 |

[bb Battle Brothers picks its music by place and faction and never plays a happy tune over a ruin; ours now holds every song to his darkest.]
[analog horror: a happy song in a dead city is a lie; the ones that told it are out of the tape deck, kept in a box for his word.]
