# CREW TWO (VAMILY rule 670 (a) to (f), ask rows 1311, 1312, 1313)

BUILT 12/16q, NOT YET SEEN BY HIM: THE SHELTER LINE, HIS TWO VETERANS COME BACK (670(c)(f), ask rows 1311, 1313).
- Paolo 12/16: 'you made me accidentally kick two of my fucking veterans and I can't get them back' / 'where would I go to get people I dismissed'.
- Measured: a let-go erased the man (the crew screen's save keeps only the men in the company, the hire lock scrubbed his hire row, the
  crew screen empties the fights' rows each open). What survives: name, face, wounds (condition book), every fight he stood in (company book).
- Built: the let-go row keeps his whole record and the nearest town (map's startTownPick, the map's day); he stands in that town's post line
  by the hall; the hall lists him AT THE SHELTER (face, level, nights, debt); he speaks from his mouth; TAKE BACK pays 2 + 2 a night and he
  is back whole (def.climb in his hire row); a point of HP and END off a night (6 at most); gone after 10 nights, the feed says where.
  His two lost veterans (old let-go rows, within 20 days): first town he opens, free, at the level of the men who fought most of his fights.
  engine/bohemia_shelter_line.js, records/target/bb/shelter_line.json, slices/BOHEMIA_SETTLEMENT_SCREEN.html __THE_SHELTER_LINE__,
  slices/BOHEMIA_ROSTER_SCREEN.html __HE_IS_KEPT__, engine/bohemia_hire_lock.js (the row keeps him), slices/BOHEMIA_CITY_WORLD.html (night).
- Gate: gates/the_shelter_line_gate.js (THE SHELTER LINE): headless 11/0, each size 10/0, P1 and P2 planted red.
- Record: records/BOHEMIA_CREW_TWO_THE_SHELTER_LINE_12_16_26.md.

BUILT 12/16o, NOT YET SEEN BY HIM: NOBODY IS LET GO BY ACCIDENT (670(b), ask row 1311).
- Paolo 12/16: 'when I click on [her] it doesn't treat it like a full person so I'm trying to dismiss her and it was really the options
  of someone else because they were both highlighted bro you just made me kick two fucking veterans out of my crew'.
- Reproduced from his late save, phone upright: a tap on RAUL then the recruiter lit both, drew her card over RAUL'S PERKS, and the
  phone's STATS / INVENTORY / DISMISS were RAUL's (S.sel never moved); DISMISS, NOTHING let RAUL go.
- Fix: one person picked (a man or one of the camp, never both); a camp person has her own DISMISS (LET YOLANDA GO?, YES / KEEP HER,
  back to the halls); the phone asks LET X GO? with the face, the name and LEVEL over the keys; every key checks by name at the press.
  slices/BOHEMIA_ROSTER_SCREEN.html __ONE_MAN_PER_LET_GO__, slices/bohemia_crew_camp.js __A_CAMP_PERSON_IS_A_WHOLE_PERSON__,
  slices/bohemia_phone.js (the man line asks), records/target/bb/retinue.json let_go_* words.
- Gate: gates/nobody_is_let_go_by_accident_gate.js (NOBODY IS LET GO BY ACCIDENT), three sizes, P1 and P2 planted red.
  Re-aimed: THE CREW SCREEN READS R10 (the question is the phone's now).
- Record: records/BOHEMIA_CREW_TWO_NOBODY_LET_GO_BY_ACCIDENT_12_16_26.md.

NEXT: (3) THE CAMP IS THE BLACK BALL (670(a)(e)): one rule in slices/BOHEMIA_FIGHT.html (a non-fighter cannot be hit while a fighter of
his side stands: canStrike, canSweep/shapeFoes, the free swings), their side's drivers/traders/cooks for a caravans band or a camp, the
camp out of the fighters' cap (fieldCap no longer minus staffIn), the crew screen's count and the hall's companyNow without the camp.
