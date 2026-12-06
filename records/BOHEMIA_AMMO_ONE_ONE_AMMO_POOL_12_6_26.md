# AMMO ONE: ONE AMMO POOL, EVERY BULLET BOUGHT IS A BULLET SHOT (12/6/26)

Lane: AMMO ONE (a small lane with one job; the handoff is handoffs/AMMO.md). Rules: VAMILY 521 (Paolo 12/6, amends 478), 495 (no duct
tape: the fix at the root, in the owning block), 499(h) (Battle Brothers first, then ours), 512 (small and light). Build: BUILD 12/6f -
ONE AMMO POOL, NO ROUNDS NO SHOT.

His words, 12/6, angry, the second time after rule 478: "how the fuck do I have the ability to shoot, why are my people shooting when I
have no ammo, what is going on? Each bullet that I buy matches that I shoot... I'm all together, a combination of everything... with a
gun's rapid shoot, each round of shooting is one ammo."

## 1. THE CAUSE (measured by the coordinator; confirmed here before a line changed)

slices/BOHEMIA_FIGHT.html __NO_AMMO_NO_SHOT__ (COMBAT FOUR 11/22) gave every gun of his its OWN load, Battle Brothers' quiver:
- `roundsIn(u, w)`: a gun walked in with what his name kept for it (bohemia.rounds.v1), and a gun with no record (a new gun, a new man,
  a cleared save) walked in FULL from ours.gun_rounds (a pistol 10, a rifle 10, a shotgun 7, a submachine gun up to 30, the belt-fed 100),
  whatever the company's count said.
- `settleRounds()`: only AFTER the fight did the company's count (bohemia.supplies.v1 'rounds') refill the guns.
- So with 0 ROUNDS on the bar his men walked in full and shot. Reproduced headless before the change: the old gate's own fights at a
  count of 0 fired (its N1 walked men in with kept records; with no record every gun was full).

## 2. THE RULE NOW (521(a) to (f)), AND WHERE IT LIVES

All in the one owning block, `__NO_AMMO_NO_SHOT__` in slices/BOHEMIA_FIGHT.html (rule 495(b): one thing, one place). Nothing outside the
block was edited but one word: `pool: pool` on the FIGHT export line, so the bar has a number to draw.

(a) THE COMPANY'S ROUNDS ARE THE ONLY AMMO. `readStock()` reads bohemia.supplies.v1 'rounds' (ours.gun_rounds 'stock' names the key and
    the count); `openPool()` reads it as each man of his is armed when the fight is dealt (`S.poolStart`). The pool now is
    `poolLeft()` = that count less what his men have fired, each man's own `poolSpent`. Keeping the spend ON THE MEN is what makes the
    pool survive every copy the fight makes of itself without a line outside the block: `freeze()` copies every key of every man, so a
    step taken back, a fight kept mid-way and resumed after a reload (keptRead: setup re-reads the count, then thaw puts the men back with
    their spend), and the odds' second copy of the rules on the same page (ODDS.F, thawed from a snapshot, never dealt: `poolStart()`
    reads the same count the first time it asks) all read the same pool. MEASURED (gate Z9): a fight at 0 of 40, frozen and thawed into a
    dealt copy and into an undealt odds copy, reads 0 in both.
(b) EVERY ROUND FIRED SPENDS ONE, LIVE. `spendRound(a)` (called by every shot the fight makes: strike, the burst's every round through
    spendOne, the free shot on a runner, the drone launch) adds the gun's `perShot` to the shooter's `poolSpent` when the gun is the
    pool's (`pooled`), then `poolSync`. A burst of six is six (the belt-fed's magazine and the count both down 6); a burst at five fires
    five (both down 5, the count 0); a rocket takes its own price from the pool as it flies (per_shot_by_id, 30, ARMORY 3's), so 100
    rounds hold 3 rockets.
(c) AT ZERO NO GUN OF HIS FIRES OR RELOADS, by hand or on AUTO. A gun's `rounds` is now the shots the pool still holds for it
    (`shotsLeft` = floor(pool / perShot)); every check the fight already makes reads it (canStrike, strikeWhy, readyShot, roundLeft,
    blowsOn, canReload, bagDry), so no check had to be touched. `poolSync` after each shot writes it to every gun of his: the hand, the
    bag, the slung; a magazine is cut to what the pool holds; a one-shot gun is unloaded at none. The moment the pool holds nothing for a
    gun, every man of his holding one (but the shooter, whose gun goes after his shot is resolved: afterAction, freeShot) is slung with a
    'dry' (the fight's NO ROUNDS pop and line) and his fists come up; from his fists AUTO swaps to his bag's melee like any swap (4 AP).
    At the bell (`armRounds`) a gun with nothing in the pool walks in slung.
(d) THE ONE NUMBER. `FIGHT.pool()` = `{ left, start, low, dry }` (null on a board with no company count): `left` the company's rounds now,
    going down shot by shot; `low` at ours.gun_rounds `low_at` (12: TUNING's first-guns study, records/BOHEMIA_TUNING_THE_FIRST_KIT_IS_GUNS_10_19_26.md,
    12 shots a gunman a fight) or fewer; `dry` at 0. The map's bar already draws bohemia.supplies.v1 'rounds' (UI's supplyCounts in
    slices/bohemia_ui_materials.js), and `settleRounds` writes the fight's spend there the moment the fight ends, so the two numbers are
    one. The fight's bar is FIGHT SCREEN's to draw (row 931).
(e) A MAGAZINE IS ONLY THE SHOTS BEFORE A RELOAD, FILLED FROM THE POOL: at the bell `setRounds` loads min(magazine, the pool's shots); the
    reload (outside the block, unchanged) already loads `Math.min(mag, a.rounds)` and `a.rounds` is now the pool: a pistol (magazine 5)
    at 7 fires 5 and reloads 2; at 2 it walks in with 2 and never reloads.
(f) THEIR SIDE KEEPS BATTLE BROTHERS' ENDLESS QUIVERS: nothing on their side reads the pool (`pooled` is his side's only); the waistband
    pistol (rule 489(a)) keeps its few rounds.

When the fight ends (`settleRounds`): the company's count becomes what it holds NOW less what was fired (so a change in between, a
stall's or a cart's, stands); once a fight (openPool clears it at the next deal, which the old flag never did across fights on one
engine); a board with no count writes none. The report home ('ammo') carries `spent` (rounds his men fired), `used` (rounds out of the
pool), `pool` (the count the fight opened with), `stockBefore`, `stockAfter`, and each man's guns.

Two things are not rounds and keep their own counts:
- A DRONE KIT is a thing, not a round (Battle Brothers' throwable items "cannot be refilled after use"): its charges are its own, kept by
  his name in bohemia.rounds.v1 (now the drones' only use of that store), never the pool's, never refilled.
- A BOARD WITH NO COMPANY COUNT AT ALL (a test board, the COMBAT tab with no save, a gate's harness) has no pool: his guns carry their own
  loads (ours.gun_rounds by_class/by_id) and nothing is kept. In the real game the count always exists: it is seeded at the door with the
  company (engine/bohemia_origin_start.js seedSupplies, from origins.json supplies.rounds: 0 to 160 by origin and economy).

## 3. THE GATE (gates/no_ammo_no_shot_gate.js, NO AMMO, NO SHOT, re-aimed to 521): 18/0, 37 s

Z1 EVERY GUN OF HIS AT ZERO: 61 guns (every row with a load in ours.gun_rounds, the drone kits aside), each with his name's OLD record of
10 (the leak's own vehicle) and with none: every one slung at the bell, no shot by hand two tiles off, no reload, never brought out of his
bag, the count 0 after. Z2 ON AUTO AT ZERO: 10 fights, 8 men carrying every class of gun at 0: 0 shots, 0 reloads, 188 blows with fists
and swaps to the bag, the count 0 after. Z3 EVERY ROUND FIRED SPENDS ONE, LIVE: 10 fights on AUTO at 40: 82 shots, 400 rounds out of the
pool, no shot with nothing in the pool for it, the pool never under 0 and never up, ran dry in all 10 and no gun left in a hand at none.
Z4 A BURST IS ITS ROUNDS: the belt-fed at 40 fires 6 (magazine and count down 6); at FIVE one press fires 5 (magazine down 5, the count 5
to 0), then the gun on its sling. Z5 ONE POOL FOR THE WHOLE COMPANY: a pistol and a rifle at 3: the pistol fires 3, the rifle man slings
his gun the same moment with his 'dry' and never fires. Z6 THE MAGAZINE: at 2, 2 in it and no reload; at 7, five shots and a reload of 2.
Z7 WHEN THE FIGHT ENDS: 40 fired out of 40, a stall's +6 in between, the count 46 -> 6; a second settle takes nothing; no count, none
written. Z8 THE ONE NUMBER: FIGHT.pool() shot by shot 14 13 12L ... 1L 0D, 0 wrong; null with no count; the map's bar reads the same
count. Z9 THE POOL TRAVELS WITH THE MEN. Z10 THEIR SIDE AS IT WAS. N2 ONLY THE WEAPON IN HIS HANDS FIRES (478(b)). N7 THE CARD SHOWS THE
POOL (a rifle at 12 reads 12 of 12). N8 the turn count goes home. PLANTS, each caught: the old per-gun load back (122 leaks by hand, a shot
on AUTO at 0); the pool not spent; the others not slung at none; the empty hand handed his place's gun; the ammo report under 'rounds'.

Re-aimed beside it: THE GUNS GROW UP's STOCK leg (ARMORY 3's) to the pool: a rocket costs the company 30 as it flies (100 -> 70, 3 rockets
held), the drone kit's 2 charges are its own and kept by his name. 38/0.

Other gates read on this tree: EVERY BEAST ITS OWN WORD 6/0, EVERYBODY IS STRAPPED 5/0, THE PART BRINGS ITS PERK 17/0. Red and not mine
(the same on main 8baf52e01 before this change): THE RELOAD IS LOUD throws at its line 53 (`F.rounds(bottles)` is null for the thrown
bottles); FIGHT MOVES YOU is on the quarantine list (line 94). Full suite unmeasured since PLUMBER's last line (rule 13).

## 4. WHAT HE SEES (the VOTE card ammo1-one-pool-12-6)

records/target/ammo1/AMMO1_ONE_POOL_BEFORE_NOW_12_6.mp4 (tools/bohemia_ammo_one_zero_clip.js): the shipped fight page at phone size twice,
the same seed, the same three gunmen (a submachine gun, a rifle, a pistol) against three brigands on AUTO, the company's count set to 5.
LEFT main before this change: the strip says company rounds 5 the whole fight and rounds fired climbs to 16. RIGHT now: five rounds leave,
the count goes red at 0, every gun goes on its sling (5 NO ROUNDS) and his men swap to their clubs.

## 5. OUTSIDE THE BLOCK: JOBS FOR THE LANES THAT OWN THEM (ask rows 930, 931)

- COMBAT ELEVEN (row 930): (a) the odds WORKER has no localStorage, so on the worker his guns read as carrying their own loads (each gun
  the pool's shots at the snapshot): the AUTO button's colour is too sure of a fight at low rounds. Fix at the root: 'poolStart' in
  KEPT_STATE, then the worker's copy reads the pool (`poolStart()` already prefers S.poolStart). (b) `burstOn` returns from inside its
  passes when the rounds run out (`if (!roundLeft(a) || !onField(a)) return fired;`), so a burst cut short by the pool never says its
  'burst' word (gate Z4 prints it: the press's own word says 1 at five); break out of the passes instead.
- FIGHT SCREEN EIGHT (row 931): draw FIGHT.pool() on the fight's bar as one number (the company's rounds), down shot by shot, the short
  warning at `low`, red at `dry`; the man's card already shows FIGHT.carried (the pool's shots for his gun, of what the fight opened with).
- ECONOMY TEN: nothing changes in the one table: a round bought at the stall is a round in the pool and a round shot; ours.gun_rounds
  low_at (12) is TUNING's to move.

[bb Battle Brothers: a ranged weapon fires from its quiver and the quiver refills from the company's ammunition after the battle; ours now
goes one step past it, his way: the company's rounds are the quiver]
[analog horror: at zero the click is the sound of the count, and the gun goes on its sling]
