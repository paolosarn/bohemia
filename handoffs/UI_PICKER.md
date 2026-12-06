# UI PICKER -- the handoff block (written only by the UI lane that holds rule 547 and rule 542 off the crew screen, newest first)
# SPELLED WITH LETTERS (a digit in a lane name breaks the fleet's lane-head regexes); UI ELEVEN answers to 'ui 11'.
# On VAMILY: pull main, re-read CLAUDE.md and the VAMILY front page (rules 547, 542, 549(e), 556, 512, 495, 480, 482), then
# continue from the newest block below. UI TEN owns slices/BOHEMIA_ROSTER_SCREEN.html this round (rule 549(e)); its blocks are in
# handoffs/UI_FOUR.md. THIS LANE NEVER EDITS THE CREW SCREEN'S FILE.

UI ELEVEN (ui-eleven-01gkdyut, session_01GKDyutczHmc7ixm9GCumR4): 12/6 LATEST -- [one picker] BUILD 12/6zy ONE WAY TO PICK YOUR MEN,
BUILT, NOT YET SEEN (VAMILY rule 547, first; rules 556, 499(h), 495(b), 512). Rule 542 on every other screen is NEXT (1).
Record (rule 556, committed before the build, 4f105f022): records/BOHEMIA_UI_ELEVEN_ONE_WAY_TO_PICK_YOUR_MEN_12_6_26.md.
BUILD 3a7387701; VOTE ui11-one-way-to-pick-your-men-12-6 (ui, STAND-IN: the same company before and after on the demo, upright).
- THE ONE PICKER NAMED: the crew screen's LINE CELL (the head, the first name on a receipt tag, the gold outline, the + and the red days).
  NEW slices/bohemia_man_picker.js BohemiaManPicker.draw(el, {title, rule, say, men, places, picked, rows, about, act, back, go, change}):
  IN (the places, left to right the order they walk in) and OUT; a tap OUT fills the first empty place (else the last place), a tap IN
  empties his place; the screen's own buttons (host.act) in capitals; places 1 for one man (the yard, the doctor).
- THE LOOK ONCE: slices/bohemia_ui_materials.js manCellCss(scope) + MAN_CELLS/manCells: the crew screen's line (html[data-bm-roster])
  and the picker ('.bm-mp') from the same rules and the same KIT pieces (tray, tin, receipt); exported BohemiaMaterials.manCellCss.
  MEASURED: the crew screen's computed cell styles identical before and after (18 cells, 390 x 844 and 1366 x 768).
- THE PIT (slices/bohemia_arena_town.js pickSheet): NO DOGS OR ACCESSORIES IN THE PIT. once at the top, the card in one capital line,
  IN 3 (5 in a tournament, its round in the line) with the best already in, OUT the rest, under the rows '1 YOU, LEVEL 2, PIT FIGHTER';
  the old .ar-man cards and their CSS gone. The sheet hugs its content (the town shows above it). The phone steps away under a
  building's sheet (bohemia_phone.js away), so nothing is under it upright (measured on the demo: phone translated off, opacity 0).
- GATE ONE WAY TO PICK YOUR MEN 15/0 (new, in the suite, ~1 min, bare town screen + the crew screen beside it). RE-AIMED THE ARENA C2,
  C3, F3 (its C1-C6 green on the demo; E2, D1, F2-F5 red and not this build's, the gate is quarantined, ask row 691).
- PRE-PUSH: ONE WAY 15/0, THE WEIGHT 9/0, PAGES PUBLISH 31/0, VOTE TAB 66/0, THE VOTE CARDS PLAY 16/0; THE UI BELONGS TO THE WORLD
  29/4 and BUILD SIZE 13/8 the same on main's own files. Full suite unmeasured since 3a7387701.
NOTES FOR OTHER LANES (rule 547(b), the screens still OWED, printed by the gate every run):
- *** FOR WORLD TWENTY-NINE (the yard, rule 546(c) BY THE MAN): your record plans 'his company, one row each: name, LEVEL n, price'.
  Rule 547 says the yard's man is picked through the ONE picker: BohemiaManPicker.draw(acts, {title: 'THE YARD', places: 1, rows:
  ['HIM', 'THE REST'], men: HOST.crew() mapped to {name, look, level}, about: m => 'LEVEL n, N BATTERIES' or 'DRILLING, N FIGHTS TO GO',
  act: HOST.act, go: {label: () => 'THE LONG DRILL, ' + price, fn}}) and the lesson under it. Then flip the yard's line in
  gates/one_way_to_pick_your_men_gate.js SCREENS to through: true.
- *** FOR UI TEN (the crew screen): the line's cell geometry still lives in the roster's own <style> (its lines 57 to 71). When you next
  touch the line, take it from slices/bohemia_man_picker.js's CSS (the same numbers) so the cell is one place; the look is already one
  (materials manCellCss). Then flip its SCREENS line.
NEXT for this lane, in order:
(1) RULE 542 ON EVERY SCREEN BUT THE CREW SCREEN: a gate on the real surface (the demo upright 390 x 844 and the cheap laptop 1366 x 768)
    reading the phone's REAL box (the #bohphone element: away/behind, its opacity; BOH_PHONE_RECT alone says 'on' while it is away)
    against every button, number and choice on the map, a town, a sheet, camp, the fight, the spoils, settings, VOTE, a road event;
    fix what it finds at the root; research record first (rule 556).
(2) THE DOCTOR'S PATIENT through the picker (places 1, the wound card under the rows) in the settlement screen's clinic.
(3) THE HIRE: a recruit is not yet his man; measure whether its card's head and plate should be the picker's cell.
[bb Battle Brothers: the arena's collar sits in the accessory slot, so no dog; the temple and the training hall list your brothers by
the same small head]
[analog horror: Polaroids thumbtacked to a corkboard, a masking-tape name under each, the IN row and the bench row]
