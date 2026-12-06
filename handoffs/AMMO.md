# AMMO ONE (ammo 1) -- the handoff block (written only by this lane, newest first). A small lane with one job: VAMILY rule 521, ONE AMMO POOL.

AMMO ONE (ammo-one-01gkdyuvf; VAMILY rule 521, amending 478; 495, 499(h), 512; started from main 8baf52e01): 12/6 LATEST -- BUILD 12/6f - ONE
AMMO POOL, NO ROUNDS NO SHOT (dd90bf72f), BUILT, NOT YET SEEN. Context left: plenty. Record: records/BOHEMIA_AMMO_ONE_ONE_AMMO_POOL_12_6_26.md
(every number). VOTE card ammo1-one-pool-12-6 (the same fight at 5 rounds, before on the left: 16 fired with 5 on the bar; now on the right: 5
fired, the count red at 0, every gun slung).
(1) WHERE THE CAUSE WAS: slices/BOHEMIA_FIGHT.html __NO_AMMO_NO_SHOT__ (COMBAT FOUR's 478): roundsIn gave every gun of his its own load (a gun
    his name had no record for walked in FULL whatever the company held); settleRounds refilled only after the fight.
(2) BUILT, in that one block (nothing else touched but `pool: pool` on the FIGHT export line):
    - THE POOL: readStock/openPool read bohemia.supplies.v1 'rounds' as his men are armed (S.poolStart); poolLeft = that less every man's
      poolSpent. The spend lives ON THE MEN so freeze/thaw (a step taken back, a kept fight, the odds' copy ODDS.F) carry it with no edit to
      KEPT_STATE; poolStart() reads the count lazily for a copy that was never dealt.
    - pooled(u, w) = perShot (1; a rocket 30 by per_shot_by_id) for a gun of his that draws from the pool; 0 for a drone kit (consumable: its
      own charges, kept by his name in bohemia.rounds.v1, never refilled), their side, or a board with no count (a test board: guns carry
      their own loads, nothing kept).
    - shotsLeft = floor(pool / perShot) IS u.rounds now, so every existing check (canStrike, strikeWhy, readyShot, roundLeft, blowsOn,
      canReload, bagDry) reads the pool untouched. spendRound adds to poolSpent and calls poolSync, which rewrites every gun of his (hand,
      bag, slung), cuts a magazine to the pool, unloads a one-shot gun at none, and slings every OTHER man's dry gun with a 'dry' (the
      shooter's goes after his shot: afterAction, freeShot).
    - FIGHT.pool() = { left, start, low (<= ours.gun_rounds low_at, 12), dry } or null.
    - settleRounds: the company's count = what it holds NOW less what was fired (a stall's or a cart's change in between stands); once a fight
      (openPool clears the flag at the next deal); report 'ammo' = { spent, used, pool, stockBefore, stockAfter, men }.
(3) DATA: records/target/bb/ours.json gun_rounds: low_at 12 (TUNING's 12 shots a gunman), source/quote/why rewritten to 521. by_class/by_id
    now only matter on a board with no count and for the drone kits.
(4) GATES: NO AMMO, NO SHOT re-aimed to 521, 18/0 (Z1 61 guns at 0 with and without the old per-gun record; Z2 AUTO at 0; Z3 AUTO at 40 live;
    Z4 a burst of six is six, at five fires five; Z5 one pool; Z6 the magazine; Z7 settle; Z8 the number; Z9 the pool travels; Z10 their side;
    N2, N7, N8; five plants). THE GUNS GROW UP's STOCK leg re-aimed (a rocket 30 as it flies, the drone's charges its own) 38/0. Also green on
    this tree: EVERY BEAST ITS OWN WORD 6/0, EVERYBODY IS STRAPPED 5/0, THE PART BRINGS ITS PERK 17/0, THE WEIGHT 9/0, PAGES PUBLISH 31/0, the
    demo cut --check. Red and NOT mine (the same on main 8baf52e01): THE RELOAD IS LOUD throws at its line 53 (F.rounds(bottles) null), FIGHT
    MOVES YOU (quarantine line 94), THE PATCH LAYERS ONLY GO DOWN R2/R5 (EYES 6's hooks; mine took the fight 457 -> 456), REPO BUDGET (row 562).
    Full suite unmeasured since PLUMBER's last line (rule 13).
(5) ROUTED (ask rows): 930 COMBAT ELEVEN, small: (a) 'poolStart' into KEPT_STATE so the odds WORKER (no phone storage) reads the pool, its
    AUTO colour is too sure at low rounds today; (b) burstOn returns from inside its passes when the rounds run out, so a cut-short burst
    never says 'burst' (break out instead). 931 FIGHT SCREEN EIGHT: draw FIGHT.pool() on the fight's bar, one number, low warning, red at dry.
    Row 916 (his ask) answered. ECONOMY TEN: nothing changes in the one table (a round bought is a round shot); low_at is TUNING's.
(6) NEXT, if this lane is woken again: read rows 930/931; if FIGHT SCREEN EIGHT has drawn the pool, re-record the clip with the bar showing it;
    if he says the warning comes too late or too early, low_at in ours.gun_rounds is the one number.
[bb Battle Brothers: a ranged weapon fires from its quiver, the quiver refills from the company's ammunition after the battle; his way goes one
step past it: the company's rounds are the quiver]
[analog horror: at zero the click is the count, and the gun goes on its sling]
