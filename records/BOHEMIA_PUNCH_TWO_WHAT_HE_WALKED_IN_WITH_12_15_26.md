# PUNCH TWO: WHAT HE WALKED IN WITH PUNCHES OUT TOO (12/15/26)

VAMILY rule 531(g) AMENDED 12/15, ask row 1203. BUILD 12/15s - PUNCH OUT WHAT YOU WALKED IN WITH. TAB: RUN (the Mob's bar, the
old prizefighter; then CREW, his perks).

## HIS WORDS AND HIS SCREEN

'im trying to punch out lone wolf on my main guy and it wont let me i dont like that'

His screen (records/paolo_screens/PAOLO_CANT_PUNCH_OUT_LONE_WOLF_12_15_26.png): SUNNY CARRASCO, OLD PRIZEFIGHTER says 'Nobody taught
you that one. I can't punch out what you walked in with.' over his main man's LONE WOLF (YOU, HAD IT 6 DAYS, CAME WITH HIM, in red);
on the row his three bought perks at 79 each and his three gifts greyed with GIFT under them.

## WHAT WAS WRONG, AT THE ROOT

PERKS EIGHT (12/6) read rule 531(b), 'the stars never change', as 'what he walked in with is his, like his stars', and locked every
gift: engine/bohemia_roster.js undoWhy returned 'free' for any perk on his door's gift list (origins.json gift_perks: the Lone Wolf's
RECOVER, LONE WOLF, THE NAME THEY WHISPER), punchable marked them 'free', the tree gave them no punch, and the prizefighter's sheet
greyed them and said the refusal. Rule 531(g) as amended kills that reading: only the stars never change.

## WHAT IS BUILT

- engine/bohemia_roster.js: undoWhy has no 'free' any more. A gift goes like any perk: off, one perk point back (the same one point any
  punch gives), the same one-day daze (the sheet's own path, BohemiaCondition.operated, ours.json daze_days 1). punchPrice prices a gift
  at the dear end: the curve's share is never under ours.json perk_punch_out.gift_at (1: the floor plus the rise, 300 batteries; his
  bought perks at six days are 79). undoPerk strikes the gift off what says it was a gift (dropGift: the man a screen carries and his
  kept roll's gifts), so a point he later spends on that perk counts like any point (rows open by it) and nothing hands it back.
  punchOut also takes the punched perk off his kept roll's perks (offRoll), so the fight's hand-over before the crew screen ever saved
  him (the alpha's picks read the roll) cannot carry it back, and off the fight's copy and the bench as before. punchable and the tree
  carry gift:true and a price for every gift.
- engine/bohemia_the_punch.js: a gift is a live square with its price, never greyed, never 'GIFT'; one tap, he says the trade the
  gift's way; the card's held line says YOU · CAME WITH IT: THE TOP PRICE; two taps punch (531(a) holds). A square with
  nothing left to knock out (Natural's raise taken, Street School paid) reads USED, not GIFT (it read GIFT before, a small lie).
- records/target/bb/the_punch.json (words by id, draft:true): the refusal keys free, free_you, came_with, gift_short are DELETED (rule
  607: old words are deleted, never hidden). New: pick_gift / pick_gift_you ('You walked in with LONE WOLF. That one's in the bone, so
  it costs the most: 300 batteries. You're slow for a day after. Tap it again and I swing.'), card_held_gift, used_short.
- records/target/bb/ours.json perk_punch_out.gift_at: 1, sourced to 531(g); ECONOMY's to tune (0.5 would be 155).

## A SIDEWAYS PHONE COULD NOT FINISH THE PUNCH (found by looking, fixed)

Measured from his late save on a phone on its side (844 x 390, the town's glass 844 x 346): with a perk lit, his card stood over his
squares and pushed them 46 px under the sheet's edge, so the second tap had nothing to land on. On a short, wide glass (max-height 560,
aspect 3:2 or wider) his card and his squares now stand side by side under his head, where he stands is one line instead of a
press-tall row, his face is the size of a press, and the card's short lines run on one after another. Nothing is cut and no word is
hidden; the upright phone and the laptop keep the stacked sheet. The gate's town is held in a frame with the shell's no-scroll layer, as
his game holds it (the town on its own bench gives the sheet 220 px where his game gives 331).

## THE STARS

Untouched. Nothing in the punch writes a star: the gate seeds his three stars on the climb and on the roll and reads them back the same
after the punch (G5), and a plant that wipes them turns G5 red.

## NOTHING ELSE BREAKS, MEASURED

- The origin's other effects: the Lone Wolf's rules (one man, the avatar, caps 12 and 12) are origin rows, not perks; nothing reads the
  gift to apply them.
- The save: the punch writes his climb (bohemia.climb.v1), the fight's copy (bohemia.company.v1), the bench, the kept roll
  (bohemia.origin.roll.v1) and the taken book; the origin's mend on a reload (engine/bohemia_origin_start.js mendGifts) only fills a
  roll that never said its gifts, so a punched gift stays gone (G6, run as the browser runs it).
- The crew screen's row: the tree draws LONE WOLF untaken, 1 POINT TO SPEND, the daze on his face (seen in his game, below).
- The fight reading LONE WOLF: the fight reads it only through PK(u, 'lone_wolf') on the man's own perks (two lines in
  slices/BOHEMIA_FIGHT.html, the other is its icon), and the company handed from his climb carries none (G6).
- Nothing else in engine/ or slices/ reads a man's gifts (G6 sweeps it).

## THE GATE

gates/what_he_walked_in_with_punches_out_gate.js, WHAT HE WALKED IN WITH: G1 the old refusal gone, the new lines draft; G2 his gifts at
300, his bought perks on the curve, a gift never cheaper on any day; G3 the punch takes LONE WOLF off the climb, the fight's copy and the
roll, one point back, his other two gifts still gifts; G4 the point spends like any point and a gift bought back counts; G5 the stars
never change; G6 nothing else breaks; B1 to B6 on the town screen at 390 x 844, 844 x 390 and 1920 x 1080 and the crew screen.
PLANTED, each alone (--plant): the refusal back (G2, G3 red), a gift on the curve (G2), no point back (G3), the stars wiped (G5), the
old line back (G1): 5 of 5 bit. The old gate (THE MAN WHO PUNCHES IT OUT) E4, A1 and A6 now hold the new rule.

## SEEN IN HIS GAME (his late save, tools/bohemia_coordinator_late_save_eyes.js, the Mob's bar)

His late save, CREW opened once as he does, his main man (YOU) given the Lone Wolf's three bought perks and three gifts exactly as his
screen showed them (the bought ones taken six days before: 79 each).

| glass | his sheet (content in sheet, px) | with LONE WOLF lit | the second tap |
|---|---|---|---|
| phone upright 390 x 844 | 305 in 305 | 448 in 448 | 44000 -> 43700, LONE WOLF off, points 0 -> 1, Ripped Ear 1 day |
| phone on its side 844 x 390 | 200 in 200 | 277 in 277 (card left, squares right) | the same |
| widescreen 1920 x 1080 | 311 in 311 | 409 in 409 | the same |

Every glass: YOU's squares colossus 79, steel brow 79, brawny 79, recover 300, lone wolf 300, fearsome 300 (none greyed, none GIFT);
one tap, his line 'You walked in with LONE WOLF. That one's in the bone, so it costs the most: 300 batteries. You're slow for a day
after. Tap it again and I swing.'; the card 'YOU · CAME WITH IT: THE TOP PRICE'; after the second tap his climb, the fight's copy and
the roll carry recover and fearsome as gifts and no lone wolf, and the crew screen (CREW) shows 1 POINT TO SPEND, LONE WOLF untaken,
the 1d daze on his face. Before the sideways fix, the same glass ran his squares 46 px under the sheet with a perk lit.

SAID PLAINLY: the late save is a new crew (not the Lone Wolf origin), so his main man was given the Lone Wolf's three bought perks and
three gifts the way the crew screen and the origin's roll keep them; everything after is the game's own path (the Mob's bar opened the
way his tap opens it, his row by a real tap; the squares pressed with the page's own click). Wendell's main-quest card comes up over
the Mob's town on arrival, a few seconds late on the wider glasses (QUEST LINES'), and stood over two of the pictures; the numbers
above are read under it.
