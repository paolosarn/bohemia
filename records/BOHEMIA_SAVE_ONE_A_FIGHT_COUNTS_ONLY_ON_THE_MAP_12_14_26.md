# SAVE ONE: A FIGHT COUNTS ONLY ON THE MAP (12/14/26)

VAMILY rule 646, ask row 1180. BUILD 12/14o - A FIGHT COUNTS ONLY ON THE MAP.

Paolo 12/14, verbatim: 'bro you gotta make sure that if i refresh the page or leave the game and come back before a fight is over
like even at the success screen that it will redo the fight man wtf. one of my guys died during the fight i think i pressed loot all
before i went back to the map screen if i refresh or close the app and reopen it it needs to just not save my guy dying and redo the
fight do you undferstand'.

How Battle Brothers does it (rule 33, from the 10/26 record, recall): it saves the campaign the moment a battle begins and never inside
it; quit, crash or close mid-battle and the next load is the start of that same battle; the battle's results are written only when you
are back on the world map. Rule 233 (10/26) asked for exactly that; rule 646 (12/14) says it again with the success and loot screens
named, and newest date wins over COMBAT FIFTEEN's 12/13 exception.

## s1. THE MAP OF EVERY WRITE (job 1)

tools/bohemia_save_one_the_fight_writes.js: his late save (the coordinator's: day 52, ten killers, 44,000 batteries), a road fight
through the map's one door, a man of his killed, AUTO to the end, the end screen, LOOT ALL, LEAVE, the map on the glass. An init script
in every frame logs every localStorage, sessionStorage, IndexedDB and cookie write with its phase, frame and the two lines that made it.

- Storage before the fight: 31 keys, 46,386 characters (the fight's start record copies 30; the one it skips is bohemia_sfxvol, his
  sound volume). The start record at the hand-over: 56,398 characters, 30 keys. Far under a phone's 5 MB.
- 36 distinct writes from three frames (the shell 14, the map 16, the fight 9; the end screen's stash write counted with the map's):
  the shell's two-slot city save (bohemia_city_save.a/.b and the old single key removed), the crew's wounds (bohemia.condition.v1),
  the company book (bohemia.book.v1: who fought, who died), the after-fight keep (bohemia.fight.after.v1), mood, the camp book, the
  rounds and supplies the fight spent, the stash (bohemia.bag.v1, LOOT ALL), renown, the dead's graves and carcasses, his map (the
  boss's fall), the company goals, the feed, the burn ledger, the fight's own met-kinds, line and formation, the songs heard.
- No IndexedDB, no cookies, no sessionStorage in a fight (sessionStorage is touched only by NEW GAME). No write by property
  (localStorage.x = ...) anywhere in slices/ or engine/.
- Every key the code can write (a static sweep of 637 key literals in slices/ and engine/) checked against the record's filter: the
  keys it skips as his are only settings, notes, votes, music and sound (BOH_SETTINGS, bohemia.notes.v1, bohemia.vote.*,
  bohemia_sfxvol, the per-page notes); no game key escapes it, and no game key is written under another prefix.
- The one write the record does not cover: the fight page deletes its own old per-turn keep (bohemia.fight.kept.v1) at its start,
  a keep the shell switched off in 11/2 (the fight never writes it).

So the record (engine/bohemia_fight_start.js, FINISHER 11/2, rule 233) already held the whole game at the hand-over. Two things in
the code let the fight count before the map:

1. __A_WON_FIGHT_STAYS_WON__ (COMBAT FIFTEEN 12/13, ask row 1132): the moment a fight was WON, the shell's nfOverIn called
   BohemiaFightStart.won(), which DROPPED EVERY KEY of the record. From the win to the map, a refresh put nothing back: the dead stayed
   dead, the wounds, levels and loot stayed, and the map was handed the win. This is his bug, exactly: a man died, he pressed LOOT ALL,
   he refreshed, the death was saved.
2. The record went the moment the map's first save answered after LEAVE (RUN SIX's __THE_BELL_GOES_WHEN_THE_MAP_HAS_SAVED__, with a
   2.5 s fall-back), while the way home was still on the glass: a refresh on the walk back kept the fight.

## s2. THE FIX (job 2)

- engine/bohemia_fight_start.js: commit(at, why), THE ONE STEP: the record removed in one write, never a newer fight's, stamped
  window.__FIGHT_COMMITTED. won() is no longer called by the game (kept only as the gate's planted before); a record an older build
  already turned into a win (its keys gone) still hands the map its win at the next boot, since there is nothing left to put back.
- engine/bohemia_fight_start.js also owns THE WAIT FOR THE MAP (folded into the module, never a new patch in the shell, rule 495(c)):
  - onGlass(): no fight page, no end screen, no loading reel (BohemiaFightLoad), no way home (BohemiaMotion.dive), no camp's held board
    (BohemiaMotion.campHold), the door's cover off (NFC), the map's frame showing; read off the shell's own globals.
  - home(at): the shell's nfHome calls it. At once the map is asked to save what the fight left (bohemiaSaveNow, behind the fight's end
    in its own queue, RUN SIX's 11/6 way); every 100 ms after, the fight is committed the moment the map has been on the glass two
    looks running AND that save has landed (its bohemiaCitySaved answer, heard by this file's own listener), or 5 s after the ask for
    a map that cannot save. A cap at 15 s commits whatever the glass shows, so a stuck picture can never leave a record standing that
    would put a later game back at this fight. A newer hand-over ends the wait.
  - the planted befores, read by the same listener: window.__FIGHT_WON_KEPT_AT_THE_WIN (the 12/13 record turned into the win) and
    window.__FIGHT_COMMITS_AT_THE_SAVE (the 11/6 record gone at the save's answer, the way home still playing).
- slices/BOHEMIA_ALPHA_0_9.html (the shell): nfOverIn's won() call deleted; nfHome's 2.5 s clear and its save request replaced by one
  call, BohemiaFightStart.home(sa). Patch census (rule 495(c)): the alpha's blocks 40 -> 40, hook lines 395 -> 392.

What a refresh does now, at any moment from the hand-over to the map on the glass: engine/bohemia_fight_start.js (the shell's first
script) puts every game key back as it was at the hand-over before anything reads one; the map comes up on that save (his map on the
glass, the band's hand-over kept); two seconds later the same fight is handed again through the map's one door with the meet already
answered: round one, his line to set, the same band, the same ground (the hand-over's die), every man as he walked in.

## s3. THE GATES (job 3)

Shared driver: tools/bohemia_save_one_late_fight.js (his late save; an init script in every page copies the whole storage the instant
engine/bohemia_fight_start.js has run at boot, before any other script of the game, so 'nothing of the fight survived' is read off the
storage itself; a second one stamps the first moment his map is on the glass). All runs on the demo as cut from this tree (served over
the committed one), 12/14.

THE BEFORE (the demo as it shipped, phone upright, gates/a_fight_counts_only_on_the_map_gate.js): green at the loading screen, the
line, mid-fight and a man's death (rule 233 held there); RED at the success screen: 'NO RECORD: the fight was counted', no fight handed
again, DESI (killed in the fight) not standing. His bug, reproduced.

A FIGHT COUNTS ONLY ON THE MAP (gates/a_fight_counts_only_on_the_map_gate.js), after:
- phone upright 390 x 844: 29 checks green at L N R X W A (the loading screen killed, the line closed, mid-fight on AUTO closed at round
  2, DESI dead and the tab killed, the success screen closed, after LOOT ALL closed: HIS CASE); the walk back and the planted red
  re-run alone (--only walk): 9/0 (H0 the close fell with the record standing and the map not yet back; P1 with the 12/13 before, the
  after-LOOT-ALL close keeps DESI dead and hands no fight). The first upright run's H was a checker's slip: a picture taken between
  LEAVE and the close let the map come back and the fight rightly count first; the picture now comes before LEAVE.
- phone sideways 844 x 390: 35/0.
- laptop 1920 x 1080: 35/0.
Every reopen: every game key (30 or 31) exactly as at the hand-over; his map on the glass 1.3 to 4.3 s before the same fight was handed
again; round one, his line, the same 11 of theirs, his 12 men at the hit points they walked in with, DESI standing; the same record
(put back 1 to 7 times).

A FIGHT ON THE MAP IS KEPT (gates/a_fight_on_the_map_is_kept_gate.js), after:
- laptop 8/0, phone upright 8/0, phone sideways 8/0 (the map at 3206 ms after LEAVE, the record gone at 4526 ms; MAKE CAMP's camp up at 3117 ms, gone 3317 ms).
- K1 the way home, watched from inside the page every 10 ms: the record stood through it and went 0.5 to 0.6 s after the map showed
  (upright: the map at 2585 ms after LEAVE, the record gone at 3179 ms; laptop 2488 / 3085 ms). K2 committed by 'the map on the
  glass, its save landed'. K3 closed and opened again: nothing put back, no fight, the map. K4 DESI in the company's dead (alive at the
  hand-over), LOOT ALL's take in the stash, the wounds as he left them. C1 MAKE CAMP: the record stood until the camp was up (upright
  2252 ms, gone 2423 ms) and went; opened again no fight. P2 with the 11/6 before (the record gone at the map's first save) the watch
  catches it gone while the way home is on the glass.
- A probe beside it (the laptop and upright): after a committed death and a reopen, the next fight hands 11 men, DESI not among them.

THE GATES RE-AIMED TO RULE 646 (both COMBAT FIFTEEN's and FINISHER's asserted the 12/13 'a won fight stays won'):
- THE FIGHT SAVES AT ITS START (gates/the_fight_saves_at_its_start_gate.js): S3 now 'a won fight on the loot screen is fought again';
  6/0 (S1 to S5: a crash mid-fight, a won fight crashed on the spoils and a lost one, each the same fight at round 1; home, the
  record gone and a crash is the map).
- A WON BOSS STAYS WON (gates/a_won_boss_stays_won_gate.js): W1 the record is still the bell on THE POT's loot screen; W2 the page
  dies there, opened again THE POT is not down and his fight is handed again; W4 won again and taken home, the record goes and he is
  down; W3 off his door and back, no card; M1 his robot the same; P1 the 12/13 before keeps him down from a fight that never reached the
  map. 9/0 (THE POT and THE FILTER's robot: each redone after the page died on its loot screen, each down for good once won and
  taken home).
- RUN SIX's THE SAVE COMES BACK THE SAME (gates/the_save_comes_back_the_same_gate.js, its S3: the tab goes one second after the map is
  back and the fight must not come back): 26/0, unchanged by this build (the record goes about half a second after the map shows,
  inside its one second).

Patch census (gates/the_patch_layers_only_go_down_gate.js, red on main before this from other lanes' pages): the alpha 40 blocks
unchanged, its hook lines 395 -> 392; the demo follows the cut.

## s4. WHAT IS NOT MINE, FOUND ON THE WAY

- THE LOADING REEL OUTLIVES A FIGHT ENDED UNDER IT (the coordinator's slices/bohemia_fight_drone.js): its readiness reads the fight's
  page, so a fight that ends before the reel has cut (a checker's instant win; a real retreat in the first second could do it) leaves
  the reel over the map until its 45 s timeout. Measured: 'load: up' 16 s after LEAVE. The commit rightly waits for it; the gates wait
  for the board the way a player does.
- A DEAD MAN SPEAKS THE HOME OFFER (HOME BASE's slices/bohemia_your_place.js men()/who()): with no bohemia.company.v1 (his late save
  has none) it falls back to window.CREW_DEFS.men, which never carries a death, so DESI, dead and in the company book, said 'We need a
  place of our own.' on the map after the reopen (picture laptop_3). The death itself is kept: the next fight hands 11 men without
  him. One line for its owner: read the company book's dead (bohemia.book.v1 .dead) or the after-fight keep before picking.
- THE PATCH CENSUS is red on main from other lanes' pages (the fight 37 > 28 blocks, 534 > 422 hooks, 1 override; 119 > 90 pasted
  copies), none of it this lane's.
