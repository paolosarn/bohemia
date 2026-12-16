# NEW SONG ONE -- THE MAID STILL MAKES UP THE EMPTY ROOMS, THE 25TH STREET SONG (12/16/26)

BUILD 12/16i - THE MAID, THE 25TH SONG. Ask row 1279; VAMILY rules 488(b) (25 songs or more, an hour never repeats), 576 (every song
is dark), 532 (his twilight morning), 580 (the VOTE tab holds his sound choices), 664 (no slop ships). Lane NEW SONG ONE, opened by the
coordinator with the word.

## 1. HIS WORDS
Paolo 12/16, on a fight's success screen after a harvest, levelling his men: 'my sister says this song sounds too circus shit so yeah
just know that'. BUILD 12/16a (the coordinator) took THE BUFFET STILL LAYS OUT THE TRAYS (an accordion polka with a laugh for its snare)
out of every pool into the quarantine. That left the street 24 songs and EVERY SONG IN TURN E4 red (rule 488(b): 25 or more).

## 2. WHAT A CIRCUS IS, AND THE OPPOSITE ON EVERY AXIS
What THE BUFFET was, read off its own recipe: an accordion (a bellows lead), oom-pah (the kick on one and three, the bass bouncing on
the quarters), a snare on 4, 12 and 14, a laugh for that snare, C sharp harmonic minor with a bright leading tone, eighth-note runs.
The new song, written against each of those:
- the key: G sharp minor (aeolian): the minor third, no major third anywhere, a minor v, no leading tone;
- the tune: slow and sighing, the minor sixth falling to the fifth (bars 1 and 3 of every phrase), a phrase that asks on the v chord and
  answers home; the B section climbs to the minor third above the octave and stops on the fifth;
- the lead: a duduk (his engine's), a reed that sounds like a person humming; never a toy, a party, a box or a bellows;
- the bass: necrobass, held a whole bar on the map, never bouncing root to fifth; the pad: duskveil;
- no swing; level 1's kick on one and three only, the hat on the quarters (a held breath of a pulse), a half-time limp in level 2's kick;
- the drums, real recordings none of the other songs use (the CC0 bank): thunder far off over the valley for the kick (cut at its
  peak, low-passed at 400 Hz), a door creaking open on an empty floor for the snare, her vacuum down the hall for the hat.
- the story: a hotel tower on the Strip at first light, one maid still pushing her cart down a hall of empty rooms, knocking on every
  door, making beds for guests who are never coming back. His 'twilight morning' (rule 532), morbid without a word of gore (rule 526).

## 3. MADE THE SAME WAY (tools/bohemia_sounds_more_songs.js, rule 488(a))
Written as a 13th entry in the batch's own SONGS (made '12/16'), rendered through the four's own render and record
(tools/bohemia_sounds_four_new_songs.js: the 32-bar form, the worn tape, the measured gap, the hit, A FIGHT, the balance by measuring).
- THE LEAD BY MEASURING: nine candidates rendered note by note (duduk, cello, erhu, sarangi, musicsaw, rotviola, duskorgan, bansuri,
  ebow); the duduk held every written note within 5 cents (415 / 494 / 622 / 831 Hz against 415 / 494 / 622 / 831). The bass and pad
  candidates rendered and read pitched (necrobass 52 Hz, duskveil 104 Hz, under G sharp).
- THE HITS LEVELLED ONE BY ONE by the reading that gives THE HOSPITAL's kit -17.0 / -17.0 (kick and snare -17 dB, the hat -24, then -27).
- EACH HIT'S OWN PITCH, READ (the finding of the round). The first take's vacuum is a motor: a steady C (54% of its pitch under 2 kHz),
  the MAJOR third of G sharp; its first door creaked on G and C. Level 3 read as C minor through a phone (0.51) and A major full range.
  A circus is a major-key bounce, and a real recording can sneak a major third in under a minor tune. The hat is now the vacuum's hiss
  alone (high-passed at 6 kHz), the snare another door whose squeal lands on B, the minor third (54%), set 3 dB back so it creaks behind
  the tune. Then the clean hiss lifted level 1's centre from 554 to 668 Hz, so the hat went 3 dB back: 544 Hz. Three takes; the
  commits 37b257a7f (the first) and c85e964c7 (the final) hold them.
- THE BATCH TOOL'S LIST WRITER KEPT NOTHING OF HIS 'OUT' OR THE QUARANTINE: rebuilt from the folder alone it would have put THE
  DRIVE-IN, THE SLOT MACHINES, THE BUFFET and three more back in the street. It now carries both lists and leaves their songs out
  (checked: the rebuilt list is byte for byte the list on main before the new song). Its card writer re-spread twelve unchanged cards
  over 150 lines; an unchanged card now keeps its text (the registry diff is the one new card, 18 lines).

## 4. MEASURED (the final take, slices/vote/songs/more_songs/the_maid_still_makes_up_the_empty_rooms/)
| | level 1 (the map) | level 2 (their turn) | level 3 (your turn) | A FIGHT |
|---|---|---|---|---|
| through a phone | -36.5 dB | -32.89 dB | -24.14 dB | -27.27 dB |
| the 120 beat (pulse) | 0.90 | 0.92 | 0.54 | 0.65 |
| key heard through a phone | G sharp minor 0.82 (best major 0.56) | G sharp minor 0.77 (B major 0.66) | G sharp minor 0.78 (B major 0.56) | |
The tune 0.57 dB under the mix on a phone, the beat climbs 15.7 dB from level 1 to 3, nothing clipped. Its closest of his songs by
pitch fingerprint THE ORGAN IN THE DROWNED CHAPEL 0.697 (under 0.95). THE DARK MEASURE (records/sounds_seven_12_07/
song_readings_recorded.json, read the frozen way: level 1, the first 40 s, 44.1 kHz, 8192-point windows, which gives THE HOSPITAL 488 /
-14.3, LAKE MEAD 556 / -16.4, THE LAST CAB 593 / -12.6 against the frozen 489 / -14.3, 554 / -16.5, 593 / -12.6): 544 Hz, -14.9 dB over
2 kHz, a minor key, a duduk: dark. 8th of 13 more songs by centre; the batch's brightest still playing is 712 Hz and -9.7 dB.

## 5. HEARD IN THE GAME (the demo, off the game's own music bus, tools/bohemia_new_song_one_end_screen.js)
An AudioWorklet after his slider (window.__MUSVOL), every sample kept, cross-correlated with every street song's level 1:
- HIS LATE SAVE (the coordinator's day-52 seeding, the rotation seeded as his phone: every other street song heard, this one never), a
  real road fight on AUTO to its end screen, on his phone upright, the laptop (1920x1080) and the phone sideways: three runs, three
  times 'TOURNIQUET -> THE MAID STILL MAKES UP THE EMPTY ROOMS, on the bar', the book's switch 'song' to its level 1 at step 0. On the
  first take the heard 15 s matched its level 1 at 0.871 from 0.07 s into it (the next closest song 0.152), never a silent quarter second.
  All three fights were losses (the road crew wipes an AUTO company; weakening them in the board did not take): a win and a loss call
  the same after-battle hook (STING.play 'win' or 'loss' -> AFTERSONG.play, one line), so the gate drives that call.
- THE FINAL TAKE ON HIS LATE SAVE (after the push, AUTO turned on in the fight as the fight gate does; a tap on the phone's AUTO alone
  left the formation waiting for FIGHT): 'TOURNIQUET -> THE MAID, on the bar', the book's own log: its bytes already held, its recording
  started at step 0 0.55 s after the battle's swap; the bus heard it at 0.832 and 0.814 like its level 1 (the next closest 0.187), no
  silent quarter second on the second run (two at -60 / -62 dB on the first, in the intro's sparse bars: level 1's own intro dips to
  -46 dB in the file). The offset reads 7.5 s into it because the intro's bars and A's two phrases repeat exactly (a shift of 4 bars
  matches as well as 0); the book's step-0 switch is the clean proof of the first bar.
- THE GATE'S OWN RUN on the final take: heard 0.799 like its level 1, the next closest THE LAST CAB 0.223, no silent quarter second.
- ON HIS PHONE: every other street song carries a 'last heard' and this one none, so the rotation's due order makes it the next song
  on the street or after a battle, the first time he plays after this build.
- WHERE IT DOES NOT PLAY AFTER A FIGHT, BY DESIGN: inside a part of town with its own song (the MOB's ground plays THE BOSS TAKES HIS
  CUT, rule 237(b)); a road fight on the open road draws from the street's set.

## 6. THE CARD (rule 580: a sound choice of his)
VOTE card sounds-more-song-the-maid-still-makes-up-the-empty-rooms-12-16, page slices/BOHEMIA_MORE_SONG_THE_MAID_STILL_MAKES_UP_THE_
EMPTY_ROOMS_12_16_26.html: 1, 2, 3 and A FIGHT, keep it or take it out. Pictured on the phone upright, sideways and the laptop: the
page loads its five files at each size, no page error. TAB: VOTE.

## 7. THE GATES (pre-push pass; the suite runner, --only)
THE 25TH SONG, NEVER A CIRCUS (new, gates/the_25th_song_never_a_circus_gate.py) 6/0: N1 in every place, N2 never a circus by its
recipe, N3 heard minor through a phone, N4 heard dark (a fresh read, never brighter than the brightest more song), N5 the end screen
plays it heard, N6 the plant (heard last, another song plays). EVERY SONG IN TURN 24/0 (E4: 25 songs, 150 plays in six hours, the closest
repeat 60 minutes, 25 different songs every hour, both shells). EVERY SONG IS DARK 4/0. MORE SONGS, THE SAME WAY 581/0. ONE FIGHT SONG
and THE SONGS GO IN: see the commit and section 9.

## 8. FOUND ON THE WAY (not this lane's system; ask row 1303)
The fight's end screen on the laptop (1920x1080), a lost fight from his late save: WIPED OUT drops under the speaker's line and the
dashed rule runs straight through '-15 FOLLOWERS THEY PUT EVERY ONE OF US DOWN AT CHURCH.' The phone upright and sideways are clean.
slices/BOHEMIA_SPOILS_SCREEN.html is SLOP HUNT FIGHT's this round (batch 2, 12/15): routed there, not touched here.

## 9. GATE RESULTS AT THE PUSH (the suite runner, --only, on the rebased tree 0f5480fb8; pre-push pass, the full suite not run)
EVERY SONG IN TURN 24/0 (E4: 25 songs, the closest repeat 60 minutes, 25 different every hour, the alpha and the demo). EVERY SONG IS
DARK 4/0 (39 songs read, 37 dark, the two bright ones in quarantine). MORE SONGS, THE SAME WAY 581/0. THE 25TH SONG, NEVER A CIRCUS 6/0.
THE SONGS GO IN 146/0. ONE FIGHT SONG: green in the runner (23/2 in the pack, green alone); then measured, because a red that goes green on a retry is not a pass. Twelve runs alone, the first fight's entry logged: EVERY L3/L4 red (the fight song from its own first bar, never silent from the fight's frame) came in from THE BOSS TAKES HIS CUT, the MOB's live engine song, 4 of 4 (main's own shells 109726320: 1 of 5 runs started there, red; BUILD 12/16i's: 3 of 7, all red), and no first fight from that song ever passed; from a recorded song (THE ORGAN, PIT BOSS, SLOW CREEP, SATELLITE PRAYER, GHOST IN THE GRID, SLOW BLEED, REPO MAN, THE VAULT) never an L3/L4 red. Which ground the demo starts on is random (the driver seeds nothing). Two more reds on 12/16i's shells were other legs (once 'the road fight never came up (seq 2)' on the computer: the second fight not starting, not the music). Old, not this song's: ask row 1304, routed to SOUNDS. VOTE SHOWS ONLY HIS LOOKS: the new card was one of its 15 unsorted; sorted as his sound choice with its files' hash (tools/bohemia_vote_sort.py --ask), 14 left, all other lanes' cards (S1, S3 home base and stats 12/12-12/13, S4 guns one and transitions), red before this build. A MERGE DID NOT DELETE A SYSTEM names the book line the songs-go-in patch rewrites on purpose; it is in the quarantine (a PIPE). Pictures looked at (rule 664): the VOTE card at 390x844, 844x390, 1920x1080; the end screen of a lost road
fight from his late save at the same three sizes (the laptop's header overlap is ask row 1303).
