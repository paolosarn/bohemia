# ENDGAME (lane ENDGAME ONE; VAMILY ask row 1128). Newest block on top. Written only by this lane.

## ENDGAME ONE, 12/13, session_01GKDyutcMLZF4ZaFiMoTNLL -- BUILD 12/13r: THE LATE GAME IS WORTH IT
ASK ROW 1128 (Paolo 12/13: 'It's day 52, and I have 10 certified killers, and I have 40K batteries. I've run out of things to do. The
only fun thing to attempt to do is to try to go through the settlements and find more killers'), with rules 612, 614, 493, 499(h), 526,
459, 563, 568, 117. STATE: step 1 (measure by play) DONE and committed first (1f33f28ba); step 2 (a) the money, (b) things worth doing,
(c) the hunt BUILT; step 3 the numbers, the pictures and the gate DONE. SEEN IN PICTURES, NOT YET IN HIS HANDS.

WHAT SHIPPED
- Record: records/BOHEMIA_ENDGAME_ONE_DAY_52_12_13_26.md (s1-7 measured before any build; s8 the build; s9 before and after; s10 the
  pictures against his standing screen laws). Battle Brothers' day 50 to 200 from the library is s6; ours against it s7.
- Tools: tools/bohemia_endgame_one_day52.js (his state in the live demo: what a day-52 company meets), tools/bohemia_endgame_one_the_money_curve.js
  (a careful company read off the live board at day 5 to 100, AFTER the map's danger reads: a job read before its read is the old sum),
  tools/bohemia_endgame_one_shots.js (the pictures). Data: records/target/endgame_one/ (before and after JSON, the pictures).
- THE MONEY (careful company, buys nothing: day 52 27,018 -> 7,680; day 100 96,270 -> 24,168; the night unchanged, already Battle Brothers'):
  renown.json pay_mult.curve + engine/bohemia_renown.js payMult (Battle Brothers' own '(renown x 0.3%) ^ 0.39, 1.35 to 2.7', a ramp under
  720); job_pay.json danger.by_company (45, 1.1) + engine/bohemia_job_pay.js fromDanger(strength) + slices/bohemia_job_danger.js (the
  read carries str) + slices/BOHEMIA_SETTLEMENT_SCREEN.html dangerHere (the contract carries it: the board's number is the number paid);
  job_pay.json most 2,500 -> 1,000 with battery_table.json bands.one_job and the worked sums; the hoards 790-1,150 -> 110-470 through their
  own rule and tool (tools/bohemia_economy_prize_worth.js lairs() pays the hard job as the company is paid it; bands.a_hoard min 100).
- THE CRISIS AT OUR PACE: party_math.json crisis warn_day 32-38, warn_to_start_days 14, peace_days 36 (the war live day 46 to 52; the
  next 50 to 100 days after). gates/the_crisis_comes_gate.js re-aimed to the careful company's measured curve (F2 by day 55).
- THE LATE GOALS: ambitions.json +8 rows (THE NEXT BIG ONE, A NAMED SET, A LEGEND FOUND, END IT, TWELVE OF THEM ALL DOWN, A MAN WITH
  THE GIFT, FIVE THOUSAND BANKED, 8,000 FOLLOWERS), each a Battle Brothers page with its reward and its line; slices/bohemia_company_goals.js
  late() hands bosses, champions, biggest_win, legendary, crisis_live, crisis_won, talent, named_kinds (the fight's end heard through
  BohemiaRenown.fightEnd, kept in bohemia.endgame.v1 per campaign).
- THE HUNT: rare_recruits.json hunt (a fortress x1.6, a camp x0.6; the name x1 to x2 at 4,000) read by the hall's rareHunt (exported on
  BohemiaSettlement). A fortress at THE LEGEND: 19.2 in 100 a slot.
- TUNING's one table: section Z (every number above with its feel line).
- Gate THE LATE GAME IS WORTH IT (gates/the_late_game_is_worth_it_gate.js, registered): F1-F6 files (2 s), P1 the money band on the
  live board, P2 the crisis on its own, P3 the list does not end, P4 the hunt at a fortress. --plant clout / crisis turn it red.
- Re-aimed to the newer rule (their checks held the old numbers): money_teaches M5 (x2.75 at 2,000 -> the curve's x2.01; the gate is
  red on clean main too at M2, 'Cannot read properties of null (reading textContent)', the hall card it reads moved: RUN TWO's line);
  more_rare_hires H4b (a fortress at the table x1.6); the_prizes_are_worth_the_blood P1 (the plant a hoard under the new hard job).
  W4 of the prizes gate is red on clean main as here: the shared battery table's 195 faults are other lanes' files (locations.json,
  real_places.json, quest lines).

WHERE PAOLO SEES IT: TAB RUN. Play past day 30: the war's rumours come from his best man and the FEED (from day 32), the war is live
by day 46 to 52 with its sieges and convoys on the boards; the phone's FEED page lists the late goals once the early ones are kept; the
fortresses' halls hold more great men, more as his name grows; and a job of a late company pays a few hundred, not two thousand.
SETTINGS -> THE LATE GAME -> START THE CRISIS NOW (TEST) still starts the war at once.

NOT DONE / NEXT (in this order)
1. A HOARD TAX (Battle Brothers' Player Is Rich over 30,000 crowns, Greedy Demands Raise over 4,000): routed to EVENTS, a road event
   when the purse is fat (the record s5).
2. The champion as its own goal: Battle Brothers has none (its Bounty Hunter pays for them); ours points at champions through A NAMED SET.
   If the coordinator wants a champion goal anyway, the fact is already counted (champions, bohemia.endgame.v1).
3. The legendary places have a mark and a find pay but no fight and no prize behind them (Battle Brothers' Black Monolith and the rest):
   a lane of its own (WORLD or BOSSES), the biggest missing late thing after this build.
4. His place's guard as a reason for twenty men: HOME BASE's (pointed at, not built).
5. PRICES ONE's records/target/bb/price_compare.json (landed 0dd9ed729 while this built) was written against the old pay: its contract
   rows (return_item_*_top, board_median_*) and the hoards read the new numbers when its tool runs again (node
   tools/bohemia_prices_one_price_compare.js); its gate reports and never fails. Not re-written here (its lane's file).
6. The careful company's band is a model: when he plays a real late game, read his purse at day 30, 52 and 100 against it.
