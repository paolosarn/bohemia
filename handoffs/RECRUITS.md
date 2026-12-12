RECRUITS ONE (session_01GKDyushoUgMguWahoi9v9u), opened 12/12 by the coordinator for VAMILY rule 610, ask row 1069; written only by this
lane. 12/12 LATEST -- BUILD 12/12b - THE GUARD STARS. BUILT, NOT YET SEEN. Ask row 1069 marked. Record:
records/BOHEMIA_RECRUITS_ONE_THE_GUARD_STARS_12_12_26.md.

HIS WORDS (rule 610): 'when I'm recruiting people, I wanna see like a 10 or 15% increase in people that have stars in their ranged
defense and melee defense category, especially if they're gonna be the best recruit of the settlement.'

WHAT IS LIVE (every door that deals a man his three stars):
- THE ONE ROLL: engine/bohemia_roster.js talents(R, lead). Three of eight, 60/30/10 as before, each pick weighed by rules.json
  experience.talent_star_lean.weights (melee defence 1.22, ranged defence 1.22, the rest 1). The crew's men, the road's joiner, the
  mended road man and the hall all call it; the origin door (engine/bohemia_origin_start.js) holds a word-for-word copy; the hall's
  post lead star (engine/bohemia_goodbros.js starredStatFor) uses the same pick and weights. With every weight one it is the old
  roll exactly.
- THE HALL now deals its man's other two stars from the one roll (slices/BOHEMIA_SETTLEMENT_SCREEN.html hireTalents). It used to
  give them to 'the stats where his roll sits highest', a tie to the earlier stat, the defences last: that hid ranged defence
  (34.3 in 100 against the fair 37.5; 26.2 on the best man). Gone.
- THE BEST MAN'S SECOND CHANCE: BohemiaRoster.guardPick, called by the hall's hallPick once a roll of men before any card, and on
  every post of the 400-post reference roll. The top man by ceiling (never a rare man): for each defence he lacks, melee first, at
  talent_star_lean.best (melee 0.65, ranged 0.28), a star on a stat his kind's ceiling never counts (never his lead star, never a
  defence) moves there with its count. One move. Three stars kept, ceiling never falls, he stays on top.

THE NUMBERS (rules.json experience.talent_star_lean.measured; 6,000 real halls on the page, 20,000 men a door in node):
- the roll, exact: each defence 37.5 -> 42.25 (+12.7%); every other stat 37.5 -> 35.9 (-4.2%)
- 1,000 men a door (as asked, noisy): crew 36.5->42.4 / 38.3->42.3; origin 37.3->44.9 / 39.8->43.3; road 41.1->43.2 / 36.2->41.6;
  mend 37.4->44.0 / 37.8->43.8 (melee / ranged)
- the hall's every man: melee 37.1 -> 42.6 (+13.0% over fair), ranged 34.3 -> 42.0 (+12.0% over fair, +22.4% over the old hall)
- the hall's BEST man: melee 52.4 -> 66.6 (+27.1%), ranged 26.2 -> 38.4 (+28.0% over fair, +46.6% over the old hall); either
  68.3 -> 81.1
- the rise is counted over the better of the old game and the fair roll, so removing the hall's tilt is never counted as the lean

GATES (pre-push pass on this tree):
- THE GUARD STARS (gates/the_guard_stars_gate.js, new): 10/0; --plant 12/0 (the roll without its lean turns E3 and H1 red; the
  hall without the second chance turns H2 red). Instrument: tools/bohemia_recruits_the_guard_stars.js (--before <sha> re-measures
  the old hall from git).
- THE STARS LEAD THE LEVEL-UP 12/0 (E2's oracle for manOf re-aimed to the weighted pick), A STAR DOUBLES THE ROLL 8/0, GOOD BROS
  43/0, ONE MORE PERK POINT 13/0, MORE RARE HIRES 14/0, THE RARE MAN AT THE POST 10/0, THE HIRE PRICE IS THE FORMULA 10/0, HIS STARS
  PLAINLY 10/0, THE HIRE SHOWS THE WHOLE MAN 10/0, STATS ARE BARS 38/0, THE TRAIT BEFORE YOU HIRE 12/0, WHO YOU HIRE FIGHTS 21/0,
  THE TOWN AND THE HIRE 11/0, SOMEBODY HIRES YOU 38/0, THE HIRE SCREEN NEVER SCRUNCHES 23/0, DEMO BUILD 25/0, PAGES PUBLISH 31/0.
- RED ON MAIN TOO, NOT THIS LANE'S (run on f131266d7 alone, same legs): THE BEST RECRUIT AT THE TOP 11/1 (C7 the computer leg; on
  the quarantine list, RUN TWO), EVERY ORIGIN STARTS LIKE ITSELF 10/5 (W2 the bench's Lone Wolf numbers, W4, W5, W5b, W10b).

NOT DONE, ON PURPOSE: the rare men's written stars (HIRES' people; seven of fourteen have no defence star), the ceiling's weights
(TUNING's), the level-up table (rule 577).

NEXT, IF REOPENED: EYES plays the hall at a few towns and reads the top man's stars; if he still feels too few, raise
talent_star_lean in rules.json (the gate's bands will say how far it may go) and the three built-in copies with it.
