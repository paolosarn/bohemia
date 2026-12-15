# ARENA ONE: ARENA FIGHTS TAKE NO ACCESSORIES, AND NOTHING SAYS SO (12/15/26)

VAMILY rule 660, ask row 1219; builds on rule 375 (THE ARENA, the Mob's pit, on the Strip since MOB HOME ONE 12/15j) and rule 646 (a fight
counts only once he is back on the map). His words: 'oh and arena fights no accesories btw. so yeah. dont even mention that anywhere just
no accesories'. BUILD 12/15w - THE PIT TAKES NO ACCESSORIES.

## 1. MEASURED BEFORE

- The accessory slot in our game is two gear keys: `belt` (the crew screen's ACCESSORY, records/target/bb/hounds.json slot: where the guard
  dog rides, Battle Brothers' hound in the accessory slot) and `acc` (the cell vest, records/target/bb/ours.json cell_vest: 'Battle
  Brothers' own slot for a dog or a bandage').
- The shell's pit door (slices/BOHEMIA_ALPHA_0_9.html nfOpts, __THE_ARENA__) took off `gear.acc` only. A man with a guard dog on his belt
  walked into the pit WITH it: the fight built him `u.belt` (crewUnit reads `G[hound('slot')]`), so LET GO was on his phone, and the dog
  broke loose where he fell. Reproduced headless: the fight with the shell's old door handed TEO's dog straight in (the gate's P2:
  `belts: 1`).
- Two screens SAID the rule, which he now does not want said anywhere: the pick's top line 'NO DOGS OR ACCESSORIES IN THE PIT.' and the
  card's house rules 'no collar, so whatever he wears on his belt stays outside.'
- The arena's own side: no enemy kind is ever made with a belt or a vest, so nothing reached the board from their side; nothing held it
  either, so a future enemy with a dog would have walked into the pit.

## 2. BUILT

- records/target/bb/arena.json `accessory_slots`: ["belt", "acc"], sourced to hounds.json's slot and the cell vest's key. A new accessory
  key goes here and nowhere else.
- engine/bohemia_arena.js `bare(man)` and `accessorySlots()`: a COPY of a man with every accessory slot empty, what came off in `.took`.
  The man handed in, and every saved file he lives in, is never touched.
- slices/BOHEMIA_ALPHA_0_9.html (the pit block in nfOpts): every picked man goes through `bare`, so the fight is handed no dog and no
  vest; the shell keeps what came off in `window.__NF_ARENA.took` (for the gates, never a screen). Re-cut into the demo.
- slices/BOHEMIA_FIGHT.html `__NO_ACCESSORIES_IN_THE_PIT__`: with `S.arena`, every unit of BOTH sides has `belt` and `vest` null before the
  board is laid, whatever door handed the fight. No LET GO, no dog loose when a man falls, no vest to go off, no dog in the sound or
  rig preloads.
- slices/bohemia_arena_town.js: the pick has no rule line; the house rules read 'House rules: nobody runs once the gate shuts. Nothing
  comes off the dead.' No greyed slot, no mark on a man, no tooltip: nothing anywhere says it.
- After the fight: the hand-back's crew rows carry head and body only, so nothing writes a belt or a vest back; the dog is on TEO and the
  vest on NENO in every saved file the moment he is home (measured in his game, L3 below).

## 3. CHECKED FROM HIS LATE SAVE, ALL THREE GLASSES (screen law 17)

`node gates/arena_fights_take_no_accessories_gate.js --profile <glass> --pictures <dir>` on the demo: his late save (day 52 on the
clock's own book, 44,000 batteries, 2,700 followers), a company with a guard dog on TEO's belt and a cell vest on NENO, the Mob's town
(Wendell's offer answered by a tap), the pit, WHO GOES IN, FIGHT WITH 3, won, home, then a road fight off the town.

| glass | L1 says nothing | L2 the pit fight | L3 home, all back | L4 a road fight |
|---|---|---|---|---|
| upright 390 x 844 | ok | TEO, NENO, YOU: 0 belts, 0 vests, no LET GO | dog on TEO, vest on NENO | dog on TEO, vest on NENO |
| sideways 844 x 390 | ok | the same | the same | the same |
| laptop 1920 x 1080 | ok | the same | the same | the same |

17 of 17 on each glass. I looked at every picture (records/arena_one/): the card's house rules carry no collar clause; WHO GOES IN has
its title, the foes and the purse, the men, BACK and FIGHT WITH 3 and nothing else; in the pit TEO's phone shows FIGHT, AUTO, RELOAD and
STRIKE, no LET GO. In the road fight after, the same TEO carries his dog. (The laptop pictures of both fights caught the fight's loading
reel; the gate now waits for it to leave before a picture. The data on the laptop is the same as upright.)

## 4. THE GATE

gates/arena_fights_take_no_accessories_gate.js, in the suite as ARENA FIGHTS TAKE NO ACCESSORIES. 12 legs in about 2 s without the live
leg (E engine, D the shell's own pit block run in node, H the fight's own rules headless: both sides, AUTO played out on four seeds, the
road as before, S nothing says so in the screens' strings or the pit's data words), plus L in his game. Planted reds, kept IN the file
(the clone here is shallow, so an old sha leaves it within hours; ONE WAY TO PICK YOUR MEN's P1 is red for exactly that reason today):
P1 the fight without its guard, P2 the shell's old door, P3 the pit's two old lines. Each goes red.

Re-aimed by rule 660 (each says so in its comment): THE ARENA's B4 (house rules: no collar word), C3 (the pick says nothing; no rule
line), C4 (no dog on a belt in the pit either); ONE WAY TO PICK YOUR MEN's B3 (no rule line) and P1 (the old pick caught by its marks).

## 5. RULE 13

Pre-push pass, on this tree: ARENA FIGHTS TAKE NO ACCESSORIES 17/0 on three glasses; THE ARENA 39/1 with the demo, the 1 is E2 (the pit gear
and the restock), red on untouched main too; ONE WAY TO PICK YOUR MEN 19/1, the 1 is P1 'git show failed' for 4f105f022, a sha this shallow clone does not hold (environment,
not this change); ON AUTO THE DOGS WAIT 7/0; INLINED-FRESH 3/0; THE CELL VEST 9/10, V9 THE FEAR red on untouched main too (not this
change); DERIVED FRESHNESS 10/1 (NOTHING IS BAKED ONCE: the alpha re-derived by tools/bohemia_city_chunk_tile_bank.py), the same 10/1 on
untouched main. Full suite unmeasured since the
SUITE LINE's d97cecd3.

[bb Battle Brothers: the arena collar is worn in the accessory slot, so no hound comes into the arena (bb_all/0620); the game never
explains it on the way in either: the collar is simply put on. Ours: no collar step at all, the slot simply does not come in, and his
dog is on his belt again the moment he is home.]
[analog horror: the pit takes the man and nothing he brought to lean on; nobody tells you, the dog just is not there when you reach for it.]
