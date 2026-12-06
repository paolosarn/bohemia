# FIXES ELEVEN: ONE DOG IS ONE ITEM (12/6/26)

VAMILY rule 540 (Paolo 12/6: 'a dog is just an item like any other item in the game, and then you can put it in your accessory.
It's that fucking simple. How did I buy one dog and all 3 of my people have it? ... One dog, it's a one item that's an accessory.').
Rules 556 (research first, this page before the build), 495 (the fix where the cause lives), 499(h) (Battle Brothers first), 512.
Ask row 961.

## s1 PLAYED AS HE PLAYS, MEASURED (main 8989e679e, the demo and the alpha, a phone upright, a fresh company of three)

Every place he could meet the dog, read from the saved files AND from the screen, one dog bought each time:

| step | where the dog is, in the files and on the screen |
|---|---|
| the watch's stall (Cartel), two taps | company, climb: YOU only; the shop's line taken by the crew screen the buy opens |
| the kennel (Anarchists), two taps | YOU only |
| the crew screen the buy opens | YOU only (S.crew); the stash none |
| YOU's slot tapped twice (off), DESI picked, one tap on the dog | YOU none, DESI only, the stash none; company and climb the same |
| DONE | company, climb: DESI only |
| the next fight (the toll crew) | one LET GO, DESI's; YOU and RAUL none |
| two fights on AUTO to the end, LOOT ALL, LEAVE | still YOU only; the loot never carries a dog (spoilsOf reads their bodies only) |

So THE FILES NEVER HOLD MORE THAN ONE DOG. Every writer of a man's slot was read: the shop's lines (engine/bohemia_shop_wear.js
apply: one man a line, then break), the town's wearBought, the crew screen's equip and unequip (one item moves, the stash keeps
count), the climb and the hand-over, the dog's fall and its coming home (engine/bohemia_dog_belt.js, only ever takes off), the
fight's door and its belt read (one unit a man). The kennel holds one dog a delivery (hounds.json shops.kennel, one row, one roll),
and bought stays bought, so fast taps cannot buy three either.

## s2 WHERE ONE DOG BECAME THREE: THE SLOT'S NAME (the one line rule 540(b) asks for)

**The crew screen named the accessory slot after the dog: 'BELT (DOG)' (UI NINE 12/6j, reading rule 519(b)), and that name stands
on EVERY man's card. With one Guard Dog on YOU, DESI's card says BELT (DOG) and RAUL's says BELT (DOG): three men, three cards, the
word DOG on each.** Photographed this round (YOU: 'BELT (DOG) GUARD DOG'; DESI: 'BELT (DOG) -'; RAUL: 'BELT (DOG) -'). Every other
slot is named for its kind (HEAD, BODY, MAIN HAND, OFF HAND, AMMO, BAG); only this one was named for one thing that may be in it, so
the screen told him each man had a dog. And the buy said 'on your belt' while he thinks 'accessory': two names for one slot.

## s3 BATTLE BROTHERS FIRST (rule 499(h))

- The company screen's paper doll: 'slots for helmet, body armor, main hand, off hand, ammo, accessory, and four backpack slots'
  (reference/library/grok/GROK_ASK_117_COMPANY_SCREEN_2026_10_25.md).
- The hound 'is carried by a brother into battle in the accessory slot' (bb_all/1033_Hounds, cited in records/target/bb/hounds.json).
- The accessory slot holds many kinds (the wiki's 'Infobox accessory': flasks, potions, bandages, trophies; the hounds), so its name
  is the slot's kind, never one item's. An empty slot is just the empty slot.
- What made it work there: a slot's name says what KIND goes there; the item in it says WHAT it is. What made ours bad: the slot's
  name carried the item, so the item showed on men who did not have it.

## s4 THE FIX, AT THE ROOT (rule 495), SMALL (UI TEN is in the crew screen, ECONOMY ELEVEN at the stall this round)

1. slices/BOHEMIA_ROSTER_SCREEN.html SLOT_NAME.belt: 'ACCESSORY' (his word and Battle Brothers'). The man who carries the dog shows
   its picture and GUARD DOG in it; every other man's ACCESSORY shows the empty dash. The dog's three lines (dogLine) read the same
   name ('YOUR ACCESSORY: GUARD DOG').
2. The words that named the slot 'belt' to him say ACCESSORY: the buy ('RAUL has the Guard Dog in his ACCESSORY.'), his own mouth,
   the stall's line, the one-tap strip, a full company, the kennel man (slices/bohemia_dog_stall.js), and the town's wear line for a
   dog (slices/BOHEMIA_SETTLEMENT_SCREEN.html wearBought). All draft:true.
3. NOT CHANGED: the data key 'belt' (records/target/bb/hounds.json slot, the roster's company(), the fight's read, the camp): a word
   the player never sees, read by four lanes' code; renaming it moves nothing he sees and risks every save.
4. What rule 540(a) asks of the item already holds and is now gated: one item, in the stash or on one man; putting it on a man takes
   it off the last; off, it goes back in the stash.

## s5 THE GATE: ONE DOG IS ONE ITEM (gates/one_dog_is_one_item_gate.js), played as he plays

The alpha, a phone upright, a fresh company of three: the kennel, two taps, one dog. C1 the crew screen: one man has it, every card
says ACCESSORY, the word DOG on no card but his; C2 moved to DESI by taps: YOU none, DESI only, the stash none, the files the same;
C3 the camp fire: one dog, DESI's; C4 the fight: one LET GO, DESI's; C5 a save and a load (the same phone, a new tab, CONTINUE):
the files and the crew screen still one dog on DESI. PLANT: the old name 'BELT (DOG)' turns C1 red.
Re-aimed to the newer ruling, never loosened: THE DOG FOR SALE A3 and THE BAG IN HIS GAME D1 read ACCESSORY now; THE DOG BREAKS
LOOSE P1 reads the line's new name.

## s6 WHAT SHIPPED, AND WHAT THE ROUND FOUND ON THE WAY

- BUILD 12/6zzzc - ONE DOG, ONE ITEM, c9e8f8fe1 on main (three rebases: main moved under it three times this hour); the deploy
  2a596f86a SUCCESS contains it. VOTE fixes11-one-dog-is-one-item-12-6 (8b6ea9286), the picture before and now.
- ONE DOG IS ONE ITEM 6/0 alone on the tree that shipped and on main after it; --plant red. THE DOG FOR SALE 12/0, THE DOG BREAKS
  LOOSE 8/0, THE BAG IN HIS GAME D1 to D3 green (re-aimed to ACCESSORY); VOTE TAB 66/0; THE WEIGHT 9/0; PAGES PUBLISH 31/0.
- UI TEN (rule 549) put a man's slots under INVENTORY, the phone's tab: a man with a level waiting opens on STATS. The gate taps
  INVENTORY as he would (#bohphone .crewp .ctabs, the two-hander gate's way).
- MAIN'S REDS, measured, not fixed here (each its owner's system): ask row 990, THE BAG IN HIS GAME F1/L1: the board's last job is now
  a debt to collect; walked there, nothing happens for 200 s (JOBS). Ask row 991, the camp's pitch waits forever after the kennel and the
  crew screen (CAMP). Old and unchanged: THE PATCH LAYERS R1 and R2 (other lanes' blocks), GATE REGISTRY's 50 orphans, REPO BUDGET's
  26-day-old reading.

[bb Battle Brothers' paper doll names the slot ACCESSORY; the hound in it is the item, and an empty slot is just empty]
[analog horror: three men, three tags that all read DOG, and one leash]
