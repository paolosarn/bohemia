# CREW TWO, BUILD ONE: NOBODY IS LET GO BY ACCIDENT (12/16/26)

VAMILY rule 670(b), ask row 1311. Paolo 12/16: 'you made me accidentally kick two of my fucking veterans and I can't get them back...
I had a recruiter on me and because I couldn't hire anyone else and there's no easy dismissal... when I click on [her] it doesn't treat
it like a full person so I'm trying to dismiss her and it was really the options of someone else because they were both highlighted
bro you just made me kick two fucking veterans out of my crew... fix that shit right now'.

## 1. REPRODUCED FROM HIS LATE SAVE, THE PHONE UPRIGHT (390x844)
His late save (day 52, his company and nine hired veterans), the recruiter and the cook hired into his camp, the crew screen opened by
the phone's CREW, a finger on RAUL, then a finger on the recruiter in the CAMP row:
- both cells lit (RAUL's and hers): `lit ["man:2", "camp:recruiter"]`;
- her card drawn on top (YOLANDA REYES, THE RECRUITER, CAMP), but RAUL'S PERKS still under it;
- the phone said YOLANDA REYES over the keys STATS, INVENTORY, DISMISS, and all three were RAUL's: the keys are drawn from the man
  picked (`S.sel`), and a camp tap never moved `S.sel`;
- DISMISS asked about RAUL; NOTHING let RAUL go. Twice, and two veterans were gone.
Picture: the scratch shot `phone_portrait_3_recruiter.png` (before): her card, his tree, both lit, DISMISS on the phone.

## 2. THE FIX
- ONE PERSON IS PICKED, a man or one of the camp, never both. A camp tap picks her (a second tap keeps her picked; it used to unpick
  her and light the man behind again), drops the man's question, his slot pick and his perk read; no man of the line is lit while she
  is; the man's STATS, INVENTORY, DISMISS and his perk tree come off. Any pick of a man (the line, a swipe, Tab, the camp's own glass)
  drops the camp's pick (`campDrop` in `choose`).
- A CAMP PERSON IS A WHOLE PERSON: picked, she has her OWN DISMISS on the screen's row, which the phone carries. Pressed, the phone asks
  LET YOLANDA GO? with her face and LEVEL 1 · THE RECRUITER; YES lets HER go (the piece in her hand back to the stash, out of the camp,
  a town's hall can hire her again), KEEP HER keeps her. Words: `records/target/bb/retinue.json` staff.words let_go_*, draft:true.
- THE QUESTION NAMES ONE MAN, ON THE PHONE: LET RAUL GO? with his face and LEVEL 2 · OLD FRIEND, over PAY 1 / NOTHING / KEEP HIM. The
  glass's one line says what happens (his days, the payoff, his gear to the stash, his wage stops), grown while it asks so nothing is
  cut (it was cut at three lines). A name that starts THE is said whole: LET THE ROAD KNIGHT GO? (the old line said LET THE GO?).
- EVERY KEY OF THE QUESTION CHECKS AT THE PRESS, BY NAME: the man it was drawn for must still be the one picked and the one asked about
  (an index moves when the line moves); else it asks nothing, acts on nobody, and the screen redraws. The camp's YES checks her id.

Files: `slices/BOHEMIA_ROSTER_SCREEN.html` (__ONE_MAN_PER_LET_GO__), `slices/bohemia_crew_camp.js`
(__A_CAMP_PERSON_IS_A_WHOLE_PERSON__), `slices/bohemia_phone.js` (the phone's man line asks), `records/target/bb/retinue.json`.

## 3. PROVED, THE GATE (gates/nobody_is_let_go_by_accident_gate.js, NOBODY IS LET GO BY ACCIDENT)
On the demo through the one driver, his late save, the phone upright, on its side and the 1920x1080 laptop, every press a finger:
L1 one pick (only the recruiter lit; the phone carries her DISMISS, never his STATS or INVENTORY; his tree off), L2 LET YOLANDA GO? on
the phone with her face and level, L3 YES takes her alone (every man still in the company, nobody in the let-go list), L4 RAUL's
question dropped by a tap on the cook (no NOTHING / YES / PAY anywhere, RAUL kept), L5 LET THE ROAD KNIGHT GO? with face and level,
NOTHING takes him alone, L6 a stale NOTHING (the pick moved under it) lets nobody go, L7 nothing thrown.
PLANTED: P1 `__PLANT_CAMP_NOT_A_PICK` (L1 red: two lit), P2 `__PLANT_PRESS_UNCHECKED` (L6 red: a man let go by a stale key).
RE-AIMED: THE CREW SCREEN READS R10 reads the question where it now is (the phone's, off `.askwho`), rule 670(b).

## 4. WHAT IS NEXT (CREW TWO's own order)
(2) his two veterans come back: the shelter line (670(c)(f)). MEASURED for it: a man let go loses his level, perks and stats record on
the crew screen's next save (`saveClimb` writes only the men in the company); his level, perks and last injury survive in
`bohemia.fight.after.v1` (the last 30 fights' rows), his face in the let-go row. (3) the camp is the black ball (670(a)(e)).
