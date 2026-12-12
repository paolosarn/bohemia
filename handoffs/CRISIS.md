# CRISIS (lane CRISIS ONE; VAMILY rule 612). Newest block on top. Written only by this lane.

## CRISIS ONE, 12/12, session_01GKDyuvy5KwcmdYcbhFLBY7 -- BUILD 12/12h: THE LATE-GAME CRISIS, THE DAM WAR
RULE: 612 (Paolo 12/12: 'I'm on day 250. I did two endgame crises and it was just so much fun... I know we don't have endgame
crisis'), with 556 (research first), 499(h) (Battle Brothers first), 526 (morbid realistic), 510 (the nation game), 604.
STATE: (a) research DONE, (b) translation DONE, (c) the first crisis BUILT and in the demo, (d) the nation hand-off DESIGNED.

WHAT SHIPPED
- Research and the cooked design: records/BOHEMIA_CRISIS_ONE_THE_RESEARCH_FIRST_12_12_26.md (Battle Brothers' crises from the
  library: the clock, the rumours, the contracts, the situations, the words not numbers, the outro, Retirement's endings; the
  finding that proves us wrong: our houses' wars are always on, so a war could never be an event; the translation; minute by
  minute).
- The hand-off design (for the coordinator): records/BOHEMIA_CRISIS_ONE_THE_HANDOFF_TO_THE_NATION_GAME_12_12_26.md (the door
  opens at the first crisis's end, offered at every outro, crossing ends the company like Battle Brothers' retirement; what
  carries: the legacy's size, him as leader, his veterans as great people, his base as the capital, the houses as city-states,
  how he ended the crises as the government, golden ages, gold, great works).
- engine/bohemia_crisis.js (pure: the clock, the meter, the sides, the sieges, the jobs, the end); slices/bohemia_crisis.js (the
  map's half: the best man's lines on the glass and the FEED, the siege camp and the taker's flag on the map, the town screen's
  card, the board's work, the test door in SETTINGS); records/target/bb/crises.json (three kinds, words, situations, 13 board
  rows); party_math.json crisis (22 numbers, sourced). Hooks: BOHEMIA_CITY_WORLD.html (script tags after the leaders, the draw,
  the town card beside the leaders', took() at take); bohemia_board_shelf.js (the loader appends crises.json's offers; the map's
  places carry the crisis traits; the war's work asks first, skips the day's floor and is never swapped out by the kinds pass or
  the red pass; a remembered board re-deals when a siege is news).
- Gate THE CRISIS COMES (gates/the_crisis_comes_gate.js), 36/0 on the demo: forty seeded 320-day campaigns
  warned day 50 to 60, started 70 to 80, the war first, two over by day 250 in 39 of 40; never for a weak company; untouched the
  war ends itself in 100 days, worked in 30; the test door, the siege nearest him drawn, UNDER SIEGE at Battle Brothers' prices,
  the board asks for the war first, taking it is a real siege job against the other house and picks his side, the war's road
  events stop him with a face (Battle Brothers' five: conscription, the hungry block, refugees, the wall, the ambush; in
  crises.json, appended by slices/bohemia_road_events.js, met only while the war is live), the town turns, the last fight ends it.
- THE BOARD'S OWN GATES on this tree: green A JOB HAS ONE DOOR, ABOUT 20% MORE JOBS, CLOUT IS FOLLOWERS (alone; red once
  in a pack of five browsers), THE BOARDS ALWAYS HAVE WORK, THE JOBS RUN OUT, THE KINDS HE MEETS, THE LEADERS TALK, DEMO BUILD,
  PAGES PUBLISH. Red, and red the same way on clean main fed4be101 (so not this change; their owners' lines): A NAME FADES, THE
  BIG HOUSES SAY THEIR PRICE, THE BOARD'S QUESTS ARE PEOPLE, THE CARD READS CLEAN (C1 reads bohemia_job_kinds.js), THE HUNTS GO
  WHERE THE ANIMALS ARE, THE NAME AT BATTLE BROTHERS' PACE, THE NAME GOES BOTH WAYS, THE WORK FOLLOWS WHAT IS SHORT, THE WORK
  SPANS HIS STRENGTH, THE TOWN'S BOOK (A1's sized() mark is missing on main too). Cut by a 15-minute cap with no red seen: THE NEW
  KINDS (6 ok), THE NIGHT, THE TURN AND THE BID (7 ok).
- NOTE for the next lane: since TRANSITIONS ONE (12/12b-g) the map does not paint under an open town screen, and draws on the
  next frame; a gate reads MAP_DREW a frame after render() and out of the town.
- PIPE: gates/bohemia_gates.py row 'PICK A LINE WHEN THE FIGHT OPENS' had 3 fields and the runner refused every gate; added the
  `slow` field (True).

WHERE PAOLO SEES IT: SETTINGS (the gear) -> THE LATE GAME -> START THE CRISIS NOW (TEST), on any game. Close it, LEAVE the town,
look at the map: a town nearest him (never a big house, rule 506(b)) is UNDER SIEGE with the attackers' camp; his best man says
it started and who stands with who; that town's board asks 'Break the siege'; three days on it falls and flies the taker's flag.

NOT DONE / NEXT (in this order)
1. The war's armies as moving bands between seats (WORLD's wild bands carry the invasions' kinds already; the war's soldiers
   walk nowhere yet; the siege camp is drawn at the town).
2. The invasions (THE MINES EMPTY, THE OLD ORDER WAKES) run from data and are gated in node, but only the war was walked on the
   demo; their invaders' extra homes (more heavies and kids camps, more Old Order posts) are not added to the wild yet.
3. A 'Defeat the crisis' ambition (Battle Brothers': Make Nobles Aware + 1,500 renown, shows the status words) on the phone.
4. The camp's siege drawing is the map's own small kit; DIRECTION may want it bigger and readable at the far zoom.
5. The legacy profile file (hand-off page s7) when the coordinator opens it.
