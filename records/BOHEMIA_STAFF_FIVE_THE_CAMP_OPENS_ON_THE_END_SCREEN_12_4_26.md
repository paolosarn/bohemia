# STAFF 5 -- THE FOLLOWER WHO OPENS SAYS IT HIMSELF, WALKED ON THE PHONE (12/4/26)

VAMILY rule 499(h) ("always think about how battle brothers did it and then we add to it"), STAFF 4's NEXT (2): "the end screen's
follower row walked on the phone (needs a beast fight; a hunt job's fight)". Rule 482: improve what we have. Rule 12: measure first.

## HOW BATTLE BROTHERS DOES IT
- bb_all/1972 The Scout: "Win 5 battles against Beasts". A follower opens when his requirement is met and the retinue screen offers
  him. Ours (STAFF 4 11/30, __THE_CAMP_OPENS__) says it where it happened: the end screen of the fight that met it, his face and a line.

## MEASURED BEFORE
- The row had never been walked on a phone: STAFF 4's gate E6 read the code (the shell hands fight.campOpened, the screen draws it),
  no fight had ever drawn it on the glass. No beast pack roams the map at the start (measured: patrols, caravans and crews only), so a
  road fight can never be a beast fight.
- The row showed his face and then spoke of him by name: "Danny Nguyen will work for you now. Find him in a town's hall." -- the hall's
  line, said about him, under his own face (the 9/20 law: text comes from a mouth with a portrait; the mouth here is his).

## WHAT CHANGED
- retinue.json staff.words: "opened_self": "I'll work for you now. Find me in a town's hall." (draft).
- engine/bohemia_camp.js openedRows(): each row also carries `self` (his own words); the end screen's row says them (the hall and the
  map's best man still say the third-person line: there the speaker is someone else).
- Gate E6 reads the row's `self` word for word.

## PROOF (tools/bohemia_staff_the_camp_opens_on_the_end_screen.js, upright phone, the demo and --alpha, O1-O3 + P green on both)
- O1: the camp book at four wins against beasts (the scout 4 of 5, nobody hired); a hunt's beast party (the job kinds' fight(): the job's
  party, its faction the beasts, a beast for every man) handed over by the map's one hand-over (cityHandOver, every door's; no pack
  roams to chase); the fight stands with a dire wolf and two hyenas.
- O2: the fight won: the shell counts a win against beasts, the scout opens, the end screen draws DANNY NGUYEN, SCOUT, "I'll work for you
  now. Find me in a town's hall.", his face inked (2,824 pixels), every man's LEVEL still shown (the screen at its third fit step).
- O3: home on the map, three of the moments' ticks later, his best man does not say it again (told once).
- VOTE card records/target/STAFF5_THE_CAMP_OPENS_ON_THE_END_SCREEN_12_4.webp. FOLLOWERS ARE EARNED 13/0.

## MEASURED, NOT BUILT: A CAMP PERSON IN THE LINE OF A SHOT AT ONE OF HIS MEN (STAFF 4's 12/1 NOT DONE)
- Ours has Battle Brothers' blocked shot (attack(): THE SHOT GOES ASTRAY, rule 230(b)): a man of the target's side on the tile before
  him along a shooter's line cuts the shot 75, and what misses flies into him at -15 and three quarters of the damage. So a camp person
  standing in front of one of his fighters could take the bullets meant for him.
- Built the weight (each shot at a man beside him, with him the man in the way, adding its miss share times its astray chance), then
  measured it on 40 real fights (the headless rules, day 20, the cook, the scout and the surgeon against crews with pistols): 916 camp
  stops, a camp person in the line of a shot at one of his men 0 times, astray shots on the camp 0, both with the weight and without
  it; the camp keeps behind his line (THE STAFF FIGHT TOO S12c: 96.3% of turns). The weight changed nothing and cost a camp step's
  p95 3.45 ms against 3.30, so it was taken out (rule 12: a premise, measured, not a gate; rule 495: no code for nothing). Re-open it
  only if a board puts the camp in front of his line (the camp-ambush board, C2, was not measured here).

## NEXT
- The Cook and the Alchemist when food has kinds and the game crafts (Battle Brothers: the Cook's food kinds, the Alchemist's 15 crafts
  at the Taxidermist); the Agent (a town card readable from anywhere) and the Quartermaster (carry caps) with their owners.

[bb Battle Brothers: the Scout joins after five battles won against beasts]
[analog horror: a cab driver's face in the corner of the receipt, saying he'll drive for you now]
