# CART (CART ONE, VAMILY rule 656, ask rows 1201, 1202)

SHIPPED 12/15o: THE CART IS THE STASH, 99 TO START.
- Battle Brothers' numbers, read off its wiki copy (reference/library/grok/wiki/PAGES_ALL.tar.gz): the Donkey 99 (its origins: Lone Wolf
  and Gladiators 90, Poachers 81, Militia and Manhunters 108), Cart / Wagon / Big Wagon +27 at 5,000 / 10,000 / 20,000 crowns
  (500 / 1,000 / 2,000 batteries). engine/bohemia_camp.js stashSlots() is the one number; origins.json `stash` is the file
  (tools/bohemia_cart_one_bake.js bakes the camp's copy). The 36 is dead (its source: a 10/5 comment on the shop).
- Our skin: a shopping cart (1 man), a pickup bed on a tow bar (2), a trailer (3), a dead car on ropes (4). Models:
  tools/bohemia_cart_one_the_stash_carts.py (bpy 4.2 venv; render / pack / sheet) -> slices/fight_rig/stash_carts.webp + .json.
- Who pushes: BohemiaCamp.pushers(line): a caravan hand first, else the lowest in the line; the main man only when short of hands.
  The map (slices/BOHEMIA_CITY_WORLD.html __THE_CART_IS_THE_STASH__) draws it; cityStepMins reads the pace (hands over need).
- The crew screen's fitter (slices/bohemia_ui_no_scroll.js stashDense, ns-d4): a stash past the last step goes to icon-only tiles
  40 -> 24 px until every piece is on the glass (rule 402(a): smaller, never a scroll).
- Old saves: the four 12-slot steps move down one (cv:2); the bag is never touched.
- Gate: gates/the_bag_starts_at_battle_brothers_gate.js (12/0, eight planted reds). Eyes: tools/bohemia_cart_one_eyes.js
  <profile> <outdir> [origin] [cartLevel] [hires].
- Re-aimed other lanes' gates to the one number: the_camp_gate C5 (126), settlement_screen_gate, market_pack_art_gate,
  every_limit_says_how_gate (a full bag is 99), and the fallbacks in four more.

NEXT (named, not done): the camp scene's own carrier (engine/bohemia_camp_life.js CARRIERS) should draw the cart he has; a beast or fuel
that pulls instead of men (656(b), no lane); thicker ropes on the dead car at the far zoom.
