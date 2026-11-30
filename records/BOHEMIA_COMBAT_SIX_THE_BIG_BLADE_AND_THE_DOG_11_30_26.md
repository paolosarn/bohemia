# COMBAT SIX: THE BIG BLADE'S TWO MOVES, PROVED; THE DOG, THE WAY OUT AND THE GOOD TILE HANDED ON (11/30/26)

The routine 'COMBAT SIX: the big sword and the dog' (VAMILY rules 499, 500; records/BOHEMIA_PAOLO_PLAYS_BATTLE_BROTHERS_FROM_THE_TOP_11_30_26.md
notes 1, 4, 5, 7, 8). This session reached its context line during the round: (a) is proved on the fight's page; (b), (c), (d) are handed
to the next combat chat with exact places to start.

## (a) THE BIG BLADE'S TWO MOVES: ALREADY REAL, PROVED

- records/target/bb/weapons.json: longsword and greatsword (sword, two hands) both carry Overhead Strike, Split, Swing, Split Shield.
- The fight's rules already make a shaped blow (slices/BOHEMIA_FIGHT.html shapeOf / shapeTiles / shapeFoes / sweepSkills / sweep, from
  weapon_shapes.json: Split = line of 2, Swing = arc of 3 counterclockwise on our ring of eight).
- The screen already shows them: hud() lays one icon button a sweep (its shape drawn on it, its AP: 6) in the bottom bar; a tap arms it
  (sweepTap: 'SWING: tap a man of theirs. It hits him and the next two around you.' / 'SPLIT: ... him and the man behind him.'); while
  armed, every tile it would hit on every man he could strike is hatched BEFORE he taps (draw(), UI.sweep); a tap on a man lights that
  blow's own tiles, tags him 'SWING 52% -77' and the strike button reads 'SWING 52%' until he confirms (UI.pend).
- PROBED (tools/bohemia_combat_six_the_big_blade_probe_11_30_26.js, the fight's own page upright, the Lone Wolf alone with a greatsword,
  thugs east, south-east, north-east of him and one behind the east man): sweeps offered [Split, Swing]; SWING on the east man lights
  east, north-east, north (the ring counterclockwise) and strikes the two men standing there; SPLIT lights east and the tile behind it
  and strikes both men; no page error. Stills: records/combat6_11_30/ (2_swing_armed, 3_swing_on_him, 2_split_armed, 3_split_on_him).
- NOT DONE: the VOTE card (the stills are made for it; the probe's camera was not on his man, re-take with it framed); a gate leg that
  holds the two buttons and their lit tiles (the probe is its body). Swing's arc runs counterclockwise from the man tapped, as Battle
  Brothers does: three men only when he taps the right one; the armed hatch shows which.

## (b) THE DOG, FIGHT SIDE: NOT STARTED (where to start)

- The wardog's numbers are in records/target/bb/enemies.json (row 'wardog' at about line 11176, 'armored_wardog' after it).
- ARMORY makes the dog ITEM (read handoffs/ARMORY.md; use its file, no second dog).
- A unit set on the board mid-fight already exists: the cardboard decoy (rule 367), slices/BOHEMIA_FIGHT.html near line 5117
  (Object.assign(c, { id: u.id + 'c' + ..., decoy: true, owner: u.id, x: q.x, y: q.y, ... })): UNLEASH is that path with a real unit
  (the wardog's row, initiative 130, a bite), placed on a free tile next to him, acting at once.
- 'Gone for good, no morale hit': its death must skip the morale checks a friend's death raises; 'men keep swinging at the man they were
  on': the brain's target pick keeps a man's last target while it stands (rule 499's own words).

## (c) RULE 500, HARD NEVER IMPOSSIBLE: NOT STARTED (where to start)

The early retreat already gets 99.2% of 1,000 fights out (COMBAT 9, rule 256: retreatStep near line 5158, getOut near line 5107,
the RETREAT button). Measure the case the rule names: a losing fight in the middle (not the lineup) with his men hurt and surrounded,
how often backing off keeps them alive, and close the holes found (a man with no free edge path, a lone man ringed in).

## (d) THE GOOD TILE READS AS GOOD: NOT STARTED (where to start)

The rules know the good tiles: FIGHT.hides(x, y) (cover), FIGHT.isRoof(x, y) (high ground, rule 'high ground is a roof'), FIGHT.level;
the move tiles are lit for his reach. Mark the good ones among them before he steps (one glyph on the lit tile, drawn in the fight's
analog-horror look), and count 'how many can come at him there' (the free ring tiles round it) for the corner and the doorway.

[bb Battle Brothers' longsword: Swing three counterclockwise, Split two in a line; the wardog unleashed from a man's bag]
[analog horror: the blade's arc is chalked on the tape before it falls]
