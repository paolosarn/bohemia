# SAVE (VAMILY rule 646, ask row 1180) -- written only by this lane, newest first

SAVE ONE (save-one): session_01GKDyuwkDgvP9yn6jZWdSnT, 12/14 LATEST -- VAMILY rule 646, ask row 1180 (Paolo 12/14: 'if i refresh the
page or leave the game and come back before a fight is over like even at the success screen that it will redo the fight... one of my
guys died during the fight i think i pressed loot all before i went back to the map screen... it needs to just not save my guy dying
and redo the fight'). BUILD 12/14o - A FIGHT COUNTS ONLY ON THE MAP, BUILT, SEEN FROM HIS LATE SAVE AT THE THREE SIZES, NOT YET IN HIS
HANDS. No VOTE card (rule 580: a fix). Record: records/BOHEMIA_SAVE_ONE_A_FIGHT_COUNTS_ONLY_ON_THE_MAP_12_14_26.md.
THE CAUSE (reproduced on his late save, the demo as it shipped: a man killed, won, closed on the success screen, opened again: no fight,
the man dead): COMBAT FIFTEEN's 12/13 __A_WON_FIGHT_STAYS_WON__ turned the fight's start record into the win the moment a fight was won,
dropping every key it would have put back. And the record went the moment the map's first save answered, the way home still playing.
THE MAP OF WRITES (tools/bohemia_save_one_the_fight_writes.js): 36 writes from the shell, the map, the fight and the end screen, every one
a game key the start record copies; no IndexedDB, cookies or sessionStorage in a fight; a static sweep of 637 key literals finds no game
key the record skips (it skips only his settings, notes, votes and sound).
DONE: engine/bohemia_fight_start.js owns it now: home(at) (the shell's nfHome calls it) asks the map to save at once and commits the fight
in ONE step (commit(at): the record removed, one write) once the map is ON THE GLASS (onGlass: no fight page, end screen, loading reel,
way home or camp's held board) two looks running and that save has landed (5 s fall-back, 15 s cap). The shell lost its won() call and
its 2.5 s clear (patch census: the alpha 40 blocks unchanged, hook lines 395 -> 392). Legacy: a record an older build turned into a win
still hands the map its win. Planted befores: window.__FIGHT_WON_KEPT_AT_THE_WIN, window.__FIGHT_COMMITS_AT_THE_SAVE.
GATES: A FIGHT COUNTS ONLY ON THE MAP (gates/a_fight_counts_only_on_the_map_gate.js, ~35 min, --profile): his late save, closed or killed
and opened again at the loading screen, the line, mid-fight, a death, the success screen, after LOOT ALL, the walk back: every game key
as at the hand-over read at the boot's first moment, the map first, the same fight again, the dead man standing; planted P1.
A FIGHT ON THE MAP IS KEPT (gates/a_fight_on_the_map_is_kept_gate.js, ~20 min): the record stands all through the way home and goes with
the map on the glass; reopened, the dead stay dead and the loot stays taken; MAKE CAMP the same; planted P2. Re-aimed to rule 646: THE
FIGHT SAVES AT ITS START (S3) and A WON BOSS STAYS WON (W1, W2, W4, M1, P1).
MEASURED AFTER (the cut of this tree): A FIGHT COUNTS ONLY ON THE MAP upright 29 + 9 (the walk back alone), sideways 35/0, laptop
35/0; A FIGHT ON THE MAP IS KEPT upright, sideways and laptop 8/0 each; THE FIGHT SAVES AT ITS START, A WON BOSS STAYS WON 9/0, RUN SIX's
THE SAVE COMES BACK THE SAME 26/0. Pictures records/target/save_one/ (seven webp: after LOOT ALL with DESI dead, then refreshed: the
same fight with DESI standing, at each size; the laptop taken home and refreshed: the map, the fight kept).
FOUND, NOT MINE (HOME BASE, slices/bohemia_your_place.js men()/who()): with no bohemia.company.v1 the home offer's speaker comes from
window.CREW_DEFS.men, which never marks the dead, so DESI (dead, in the company book) said 'We need a place of our own.' after the
reopen. The death itself is kept (the next fight hands 11 men without him). One line for its owner.
FOUND, NOT MINE (the coordinator's reel, slices/bohemia_fight_drone.js): a fight that ends before the loading reel has cut (a checker's
instant win; a real retreat in the first second could do it) leaves the reel over the map until its 45 s timeout, because its readiness
reads the fight's page, which is gone. The commit rightly waits; the gates wait for the board the way a player does.
NEXT: nothing queued for this lane. If he says a fight came back that he had finished on the map, or a death stayed after a refresh, run
both gates on his profile first; the write map tool lists every write if a new system starts writing outside the game's keys.
