# CREW TWO, BUILD TWO: THE SHELTER LINE, HIS TWO VETERANS COME BACK (12/16/26)

VAMILY rule 670(c)(f), ask rows 1311 and 1313. Paolo 12/16: 'you made me accidentally kick two of my fucking veterans and I can't get
them back' and 'where would I go to get people I dismissed'. The coordinator's default of his three pitches (the shelter line, the
day-labor lot, the rival crew), built until he picks another: THE SHELTER LINE.

## 1. MEASURED FIRST: WHERE A MAN'S DATA LIVED, AND WHAT A LET-GO DID TO IT
- `bohemia.climb.v1` (the crew screen's record of every man: level, XP, points, perks, numbers, gear, wounds, tally): the crew screen's
  `saveClimb` writes ONLY the men in the company, and the let-go calls it at once, so his record was gone the moment he was let go.
- `bohemia.hired.v1` (his hire: background, rolled numbers, stars, trait, look): the hire lock's scrub took him out at once.
- `bohemia.company.v1` and `bohemia.company.line.v1` (the hand-over and the line): scrubbed.
- `bohemia.fight.after.v1` (the fights' rows: level, perks, last wound): the crew screen EMPTIES this queue every time it opens.
- What survives a let-go: his name and face (the let-go row), his wounds, marks and max health (`bohemia.condition.v1`, by name), his
  days, kills and EVERY FIGHT HE STOOD IN (`bohemia.book.v1` fought, the last 800 fights, by name).
So before this build a man let go could never come back whole, and the two veterans the highlight fault let go have no level or perks
left anywhere in the save. Nothing invented replaces them: see 3.

## 2. THE SHELTER LINE (the default)
- THE LET-GO ROW KEEPS HIM: `engine/bohemia_hire_lock.js` dismiss keeps his hire's row (before the scrub) and the caller's record of
  him; the crew screen hands his whole record (level, XP, points, perks, numbers, stars, trait, the gear he walked off in, wounds,
  tally) and the town nearest the company (the map's `startTownPick`), with the map's own day. His let-go is `why: 'let go'`; the road's
  and the bill's walk-offs ('road', 'deserted') are in no line: they left on their own.
- THE LINE: he waits in that town's line with the men looking for work at its hall, the line the town already draws (the post's
  rail): he STANDS IN IT in the town's picture as himself, and a tap on him opens the hall at his row under AT THE SHELTER: his face, his
  name, LEVEL n, his nights there, what he owes the shelter, how much thinner he is; a tap on his face and he says it from his own
  mouth ('Cot by the door at the shelter, one bowl a day. I owe them 10 batteries. Square it and I'm yours again, boss.').
- TAKE BACK pays the shelter (2 batteries the first night, 2 a night after: a few batteries against a hire's 30 to 200) and he is in
  the company again WHOLE: his record rides in his hire's row (`def.climb`) and the crew screen lays it on him while its own record has
  none of him. A full company greys the key and says why.
- HUNGRIER AND WEAKER: a point of health and of endurance a night, six at most, kept on his sheet when he comes back.
- GONE: after 10 nights he leaves the line; the map's nightly bill asks the line, and the feed says where he went, once (a salvage crew
  going north, a bus to Barstow, under the overpass the next morning: rule 526, morbid realistic, never gore).
- WHERE TO FIND HIM: the let-go line on the crew screen ends 'He walks to the shelter at Church. Find him in the line by its hall.'
- One day for the line: the map's own (`loopDay`), read up the frames (`BohemiaShelter.today`): the crew screen's door and the town each
  carried another (the crew screen said day 1 while the map said 52).
- MEASURED AND FIXED ON THE WAY: the town screen is loaded with another place in the background before he walks in (his late save: THE
  WASH, NORTH BOHEMIA, while he walked into Church), and that unseen place claimed the fault's men; a man with no town yet now joins
  only the line of a town on the glass that the map says he is in (`shelterOnGlass`).
Numbers and words: `records/target/bb/shelter_line.json` (TUNING's numbers, WORDS' attempts, draft:true).

## 3. HIS TWO VETERANS (the fault's men)
A let-go row from before this build (no record kept) and let go within 20 days of today is the highlight fault's: he stands in the
line of the first town he opens, FRESH (owes nothing, not thinner: the fault was ours), and comes back with:
- his name and his face (the let-go row), his wounds and marks (the condition book, by name, never touched by the let-go);
- his LEVEL: the fights' rows if any are left; else the level of the men who stood in most of his fights beside him (the median of
  their levels now, from the company book's 800 fights), never a number with nothing behind it; none known, level 1;
- his perks were erased by the old let-go: his points come back to pick them again.
A let-go row older than 20 days left long ago and is not shown.

## 4. PROVED (gates/the_shelter_line_gate.js, THE SHELTER LINE)
HEADLESS 11/0: H1 owes and thins by the night, capped; H2 takeBack carries his record; H3 the fault's man fresh, at his fight-mates'
level, perk points to re-pick, an older one quietly gone; H4 the road's and the bill's men in no line; H5 he leaves after his nights,
said once; H6 the engine reads the file.
LIVE from his late save, a finger (the mouse on the laptop): L1 the let-go line says where he went, his row keeps record and town;
L2 he stands in the post line in the picture and the hall shows him AT THE SHELTER, LEVEL 9, owes 2; L3 he says it; L4 TAKE BACK takes 2,
he is hired, out of the let-go list and the line; L5 the crew screen: level 9, XP 9333, his perk, his numbers exactly as before; L6 his
fault-lost veteran in the same line, fresh, free, at his mates' level, and back; L7 nothing thrown.
PLANTED: P1 `__PLANT_SHELTER_NO_RECORD` (L5 red: XP 9000, no perk), P2 `__PLANT_SHELTER_FREE` (L4 red: nothing paid).
Pictures looked at: the town with him in the post line, the hall with AT THE SHELTER and his card opened, upright; sideways and the
laptop by the gate's walk.
