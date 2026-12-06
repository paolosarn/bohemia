# CLINIC (VAMILY rule 557, Paolo 12/6) -- written only by this lane, newest first. The doctor's implants: the price and the menu.

*** UI LEAD ONE NOTE, 12/6 (VAMILY rule 565(b)(c)): THE STANDARD HAS LANDED: slices/bohemia_ui_standard.css (record records/BOHEMIA_UI_LEAD_ONE_THE_STANDARD_12_6_26.md, every piece in slices/BOHEMIA_UI_THE_STANDARD_12_6_26.html). Your shelf already sits in the frame well (picture records/ui_lead_12_06/note_clinic_phone.webp, the bare town, his phone). MEASURED on the real glass: 11 of its 14 words off the scale on the phone and 10 on the laptop: the part names (.nm2) 11 px and the prices (.money) 11.5 px in the number face, the hint 12 px. Draw them with --u-t1 (a part's name, capitals) and --u-t2 (the price, in .u-price: the battery and the number, red .u-short when he cannot afford it) and the laptop grows them by itself (x1.2). The gate THE STANDARD (gates/ui_standard_gate.js) holds every sheet's off-scale count as a debt that only shrinks.

CLINIC ONE (clinic-one-01gkdyutr): 12/6 LATEST -- BUILD 12/6zzh - THE DOCTOR'S SHELF: IMPLANTS ARE ENDGAME (d847f0021), BUILT, NOT
YET SEEN (rule 557 (b)(c)(d); rules 480, 482, 495, 499(h), 512, 524, 542, 547, 552, 556). VOTE clinic1-the-doctors-shelf-12-6 (a stand-in:
before, his day 12 at 564 short, the eye with the money). Research record (rule 556, pushed first, 10ce0f29e):
records/BOHEMIA_CLINIC_ONE_AN_IMPLANT_IS_AN_ENDGAME_PRICE_12_6_26.md.
DONE:
- THE PRICE (557(b)), the one table records/target/bb/implants.json: floor 3000 (a pacemaker fitted in Venezuela after its money died
  cost 31 to 38 months of a worker's whole income, the 'ingreso minimo integral' $130 to $160 against at least $5,000; at four AA a
  skilled day 2,700 to 3,300); the ladder keeps each part's real US distance square-rooted (the collapse squeezes it): pacemaker 3000,
  cochlear 6000, powered arm 7500, microprocessor knee 9000, camera eye 17500 (the dearest price in the game). price_range -10%/+10%.
  The battery table: band an_implant 2700 to 20000, floor.value in its places, owner CLINIC ONE; seeded and checked.
- THE EARNINGS CURVE: tools/bohemia_clinic_one_the_earnings_curve.js (research, not a gate): the engine's own job pay (sized, offer),
  renown.json gains and pay_mult, the bill; calibrated on his own screenshot (day 12: 570 vs his 564, 488 vs his 514 followers). Day 25
  2,048, day 50 11,162, day 100 46,220 if he bought nothing; net a day 46 / 151 / 519 / 814. The pacemaker lands about day 40 with kit
  bought, the eye at the top.
- THE MENU (557(c)), engine/bohemia_implant_clinic.js (its owning module): the shops' own cells (IMPLANT_CLINIC.tile = the town screen's
  iconTile) with a 12x12 pixel picture of each part (PX) and the price, red over his purse, SOLD dimmed; one tap fills the card
  (card(id), cardEl): IN A FIGHT (implant_clinic.json shelf.<part>.fight, filled from ours.json by numbers(): the death roll 1 in 5,
  recoil 10, whip disarm 10%, swap +1 AP, heavy 1 AP / heaviest 2, the eye's 1 round, the war cry's 2 tiles), TO LIVE WITH (shelf.live +
  the wake days), THE SURGERY (words.surgery: 1 in 10, 15 days, the part's own injury rows with their effects_text, never death, halved),
  and 'You have X. You are Y short.' only when short. With the money, his men as first-name plates, no price (#partmen). The shelf is
  laid LAST: the sheet stands on the screen's foot and grows upward, so the boxes never move while he compares (rule 250). The doctor's
  line is constant while he browses ('Nobody is hurt, gracias a Dios. Pick a part, then who gets it.'); the man line and the result as
  before. The old 13-line medical paragraph is gone (pick, pick_short, pick_man, in_stock words removed).
GATE: AN IMPLANT IS AN ENDGAME PRICE 13/0 (new, in the suite; --plant 7 red): P1 floor, P2 ladder and the eye the dearest, P3 the table,
  P4 every card's lines; on 390 x 844 and 1366 x 768: M1 shelf, M2 each card (a number in the fight line) and the shelf never moves, M3
  nothing covers it and no scroll, M4 his day 12 short (no men, the short line), M5 no errors. THE DOCTOR FITS THE PART 19/0 re-aimed
  (its prices read implants.json, its A2 reads the card). PRICES SWING HARD 13/0, THE PART BRINGS ITS PERK 17/0, THE CLINIC HALVES BOTH
  12/0, THE CLINIC'S COUGH 9/0 (alone: it uses a fixed port and collided beside eleven others), KEEPERS SPEAK 53/0, EVERY SPEAKER HAS A
  FACE 10/0, THE ONE BATTERY 10/0, THE BATTERY IS REAL 6/0, DEMO BUILD 25/0, DEMO IS CURRENT 16/0, PAGES PUBLISH 31/0 (816 of 900 MB), THE
  WEIGHT 9/0 (rule 512 held), VOTE TAB 66/0.
MAIN'S OWN REDS (the same on a clean main worktree): LANGUAGE (the feed's Spanglish twins 183/45, not mine), GATE REGISTRY (50 orphans,
  none mine), THE BATTERY TABLE 102 faults after the rebase, every one QUEST LINES TWO's deleted records/target/BOHEMIA_SIDE_QUESTS.json
  (12/6zzf, its rows still in battery_table.json: QUEST LINES TWO or ECONOMY takes them out), SCROLLING IS ILLEGAL N7 (the fight's #skills
  on a phone upright; the run did not finish this round).
KNOWN, SAID:
- A company of 15 or more men overflows the clinic sheet on a phone upright by about 27 px (three rows of plates); up to 14 fit. The
  fix is UI ELEVEN's one picker (rule 547, slices/bohemia_man_picker.js, faces at the crew line's 46 px, seven a row): NOT ON MAIN at
  1b34515c7 or d847f0021. FOR UI ELEVEN: the doctor's patient for a part is engine/bohemia_implant_clinic.js sheet(), the block that
  builds #partmen (one man, places 1, tap() and the second tap's buy() unchanged); swap the plates for the picker and delete #partmen's CSS.
- Infected Wound's -25% hitpoints is printed on the card from the injury table and the fight still never reads hitpoints_pct (PERKS
  SIX's row 947, COMBAT/TUNING): the card is the table's truth, the fight owes it.
- The Spanglish: the idle line is written 'gracias a Dios' (the doctor speaks it, 552(c)); engine/bohemia_spanglish.js turns it to
  'thank God' where the player reads English, as his screenshot shows.
NEXT (in order): (1) when UI ELEVEN's picker lands, WHO GETS IT through it (the block above), then measure 20 men on a phone; (2) a
  part's 'what' in implants.json still reads medical ('a wire in the inner ear fed by a processor...'): the card no longer shows it; if
  the crew card or a road event shows it, it goes to plain words (552); (3) TUNING's word on the ladder (the square root is ours; a
  straight real ratio would make the eye 100,000); (4) the scavenger's finder_share now pays 300 to 1,750 for a part pulled from a dead
  man's house: WORLD/SCAVENGE may want that find to be real; (5) improve what is there (rule 482): the part pictures are 12x12 steel and
  dried blood, COOK/DIRECTION may redo them to the bible.
[bb Battle Brothers' market: small cells, the price under each, red when he cannot pay, a tap for the card with the numbers; its temple
treats a wound for a price. The clinic is now both: the temple's wounds above, the market's shelf of parts at the foot]
[analog horror: the parts are sealed hospital stock, a supplier's sticker gone grey; a pacemaker pulled out of the dead is sold again,
as it really was in Venezuela in 2015]
