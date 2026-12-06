# PERKS SIX: THE DOCTOR FITS THE PART (12/6/26)

VAMILY rule 524 with (f) and (g), the coordinator's VAMILY to PERKS SIX. Paolo 12/6, his words:

- 'right off the bat, wherever settlements you think are good enough to have it at, you can buy endgame implants... if you grew a
  character, they've been living a long time, they can get one, but anyone could, you just need the money, you need the batteries'
- 'What do you mean back rooms... the doctor has nothing to do with this? We already have doctors and shit, bro' (524(f))
- 'have it fair, tough, but not often... if something does happen, let's say a 15-day debuff, some calm shit, we have a bunch of
  debuffs you can be inspired by' (524(g))

BUILD 12/6o - THE DOCTOR FITS THE PART. BUILT, NOT YET SEEN. VOTE perks6-the-doctor-fits-the-part-12-6 (a stand-in: three phone screens
of the real town screen). Gate THE DOCTOR FITS THE PART 19/0 (new, in the suite; --plant turns D1 and D3 red).

## s1 MEASURED FIRST

- The five real parts, their prices (implants.json, ECONOMY THREE 11/27, held in the one battery table) and their seven perks
  (implant_perks.json, BohemiaRoster.fitImplant, PERKS 5 12/5) were in the game. Nothing fitted one: fitImplant had no caller but its
  gate. Only the men whose bodies came with a part (the old guard's knee, the heavies' champion's arm, the Drill Sergeant's knee) ever
  had a perk of one.
- implants.json still said 'sold_by: a back-room surgeon, never the clinic' (rule 486(b)), which 524(f) overturned.
- The town screen's clinic (CAMP's __THE_CLINIC_HALVES_BOTH__ in RUN TWO's file) halves a fresh wound; with nobody hurt it said 'Come
  back when somebody is.' and offered nothing.
- A fresh wound (engine/bohemia_condition.js m.wound) was always a fight's: keyed by the mark for life it grew out of, read through
  engine/bohemia_long_injury.js freshOf, so only the eleven struck-down rows could ever be a wound, and the main character never had one.
- A man's parts lived only on m.implants of whatever copy a screen held; no store kept them, so a part fitted on one screen was gone on
  the next.

## s2 WHAT WAS BUILT (each at its owning module, rule 495)

1. THE DOCTOR WE ALREADY HAVE SELLS AND FITS (engine/bohemia_implant_clinic.js, new). Inside the clinic's own sheet, under the wound
   cards: FROM BEFORE: PARTS I CAN PUT IN A MAN, one row a part, cheapest first, its price on the right, or SOLD and the shops' clock
   ('NEW STOCK TOMORROW'). One tap on a part: the doctor says the whole trade (the part, the price, what it really is, when it wakes,
   one fitting in ten goes bad, 15 days sore, the part stays) and the company is listed under its perks. One tap on a person says the
   name and the price; a second pays and fits (rule 249, the stall's way). A person who has that part reads HAS ONE and is shut. The
   town screen hands what it borrows (IMPLANT_CLINIC beside TOWN_YARD); its nobody-hurt line becomes the doctor's idle line where the
   clinic carries parts.
2. WHERE (records/target/bb/implant_clinic.json carried_at, rule 503's mix): only a town whose mix opened a clinic; by its size
   (engine/bohemia_towns.js tiers, the strongest third fortresses, the weakest third camps): a camp's clinic none, a town's four (the
   pacemaker, the cochlear implant, the powered arm, the microprocessor knee), a fortress's five with THE CAMERA EYE, the top of the
   band, so the dearest thing in the game is a reason to travel to the big houses' towns. His own camp never sells one (S.camp).
3. THE PRICE IS THE GATE: implants.json's own numbers (160, 700, 1200, 1500, 4000), never typed elsewhere; any person of his, a new
   hire, a veteran or YOU. Paid with the town screen's own debit.
4. THE DELIVERY (rule 524(a), 504(a)): one of each a stock; a part fitted is gone from that clinic until the shops' clock brings the
   next stock (the screen's restockPeriod); the sales are kept by place and period in bohemia.clinic.parts.v1.
5. THE DOCTOR'S BOOK (engine/bohemia_roster.js): fitImplant(m, id, day, true) writes the part to bohemia.implants.v1 by the name in
   capitals; partsOf reads it beside m.implants, so the clinic, the crew screen (his card's implant line) and the fight (company())
   read one list whichever of the company's lists the person is carried in. NEW GAME forgets both stores (the alpha's forget list).
6. THE RISK (rule 524(g)): ours.json implant_fitting (TUNING's): goes_wrong 0.1, debuff_days 15. The roll is the world seed's own hash
   and stream (rule 495(b)), keyed by the place, the person, the part, the map's day and how many parts the book holds, so a reload
   never re-rolls it. Over 4000 seeded fittings 10.4% went wrong.
7. A BAD FITTING IS A FRESH WOUND LIKE A FIGHT'S (engine/bohemia_condition.js operated): one of the injury table's own temporary rows
   the part names (implant_clinic.json fitting_wounds), 15 of the map's days, its penalty fading with them (the same freshShare), on
   the clinic's own card at once and halved there for its usual price (rule 241); it goes to the fight (handOver's fresh). Never a mark
   for life, never death, never the part lost: the part is in and its perks wake on their own days. One wound a person, as a fight
   gives: a longer wound already carried stays. YOU can carry it too (the clinic's list now names YOU for a fitting's wound only; a
   fight still never wounds YOU).
8. THE ROWS (the mildest row of the table that says what really goes wrong; each a row the fight reads):
   - powered knee: Bruised Leg (+1 AP a tile, -20% initiative): the socket rubs the leg raw ('a weak leg')
   - powered arm: Injured Shoulder (-25% damage): the socket drags the shoulder ('a stiff arm')
   - cochlear implant: Infected Wound (-25% max fatigue; its -25% hitpoints is not read by the fight, see s4) or Ripped Ear (-15%
     initiative)
   - camera eye: Infected Wound or Grazed Eye Socket (-50% ranged skill, -2 vision)
   - pacemaker: Infected Wound (the pocket's infection, the real risk)
   The browser inlines these five rows in engine/bohemia_long_injury.js TEMP (Node reads every temporary row); freshOf reads a mark's
   row first, then a temporary row by its own id. The gate holds the copy to injuries.json and to the clinic's list.
9. THE WORDS (draft:true, WORDS owns the voice, rule 524(e)): in implant_clinic.json words. The doctor's lines are neutral about the
   person ('Give it 60 days to settle in', 'Tap again and I start').

## s3 THE GATE: THE DOCTOR FITS THE PART 19/0 (gates/the_doctor_fits_the_part_gate.js, in the suite)

D1 the data (where, the wounds, the table, sold_by), D2 the browser's copy, D3 the engine (the book, the perks' day, company(), a second
refused, the stock, one in ten, a bad one's wound halved and carried to the fight, nobody dead, the part kept, YOU, a longer wound
stays), D4 the prices are the table's; on the town screen, a phone upright: A1 a fortress's clinic on a real finger, five at the
table's prices, A2 one tap says the whole trade, A3 two taps pay 4000 and fit, the eye SOLD, A4 a bad fitting (odds planted at 1) is on
the clinic's card at once and halves for 48, A5 a town's four with no eye, HAS ONE shut, a camp's none, A6 the crew screen draws the
part's perk off the book, A7 no page errors. --plant (a camp carrying the pacemaker, odds of none): D1a, D1c, D3c, D3d, D3e red.

Also run: THE PART BRINGS ITS PERK 17/0, THE LONG INJURY 57/0, THE CLINIC HALVES BOTH 12/0, STRUCK DOWN HE STILL FIGHTS 36/0, THE
ROSTER SHOWS THE HURT 14/0, THE FACE SHOWS THE WOUND 32/0, THE KENNEL AND THE YARD OPEN 12/0, THE BATTERY IS REAL 54/0. THE PATCH LAYERS
R2 and R5 and THE FIGHT READS ONLY SOURCED NUMBERS (typed numbers, leg k) are red on main and read the same numbers with and without
this build (measured both ways).

## s4 NOT DONE, ROUTED

- THE LOOK (rule 524(e), 509: CHARACTER owns how it looks): a part fitted at a clinic does not change the person's sprite, crew card
  picture or fight sprite; only a body that came with one (worn_by) is drawn with it. Ask row: CHARACTER, draw a fitted part off
  BohemiaRoster.partsOf(m) (the doctor's book).
- THE FIGHT DOES NOT READ hitpoints_pct (an old gap, not this build's): Infected Wound's -25% hitpoints never bites; only its -25% max
  fatigue does. COMBAT/TUNING: read it where the man's hitpoints are rolled (the struck-down marks were the only rows with it before).
- A PART'S PERK LINE ON THE CREW CARD names the perks, not the part (PERKS 5's line); the part's own name could lead it.
- THE DOCTOR'S LINES are WORDS' to voice (the record's attempts are draft).

[bb Battle Brothers' temple heals for crowns and sells nothing; its shops restock on the settlement's clock and the big places carry
the rare stock: ours is the temple that also fits a part, on the same clock, the camera eye only in the big places]
[analog horror: the parts come in a hospital's sealed boxes, the stickers on them from a supplier that went dark with the dollar; the
doctor reads the date off each one before he cuts]

## s5 BUILD 12/6za - THE PART SAYS ITS NAME (the same round, a third build; rule 482, 524(d))

The crew card's implant line (PERKS 5's, slices/BOHEMIA_ROSTER_SCREEN.html off BohemiaRoster.implantLines) named the perks only: a man
the doctor had just fitted with a camera eye read 'SEES THE FLASH (WAKES IN 60 DAYS)' and nothing said it was the eye he paid 4,000 for.
Now each part's own name leads its line ('A CAMERA EYE: SEES THE FLASH (WAKES IN 48 DAYS)'): implant_perks.json parts carry implants.json's
name, written by tools/bohemia_perks5_the_part_brings_its_perk.py (part_names(), read off implants.json, never typed; its check holds
the two equal); implantLines hands it. Gate THE DOCTOR FITS THE PART A6 reads the line's start ('A SALVAGED PACEMAKER: KEEPS TIME').
VOTE perks6-the-part-says-its-name-12-6.
