# BOHEMIA -- THE BIG HOUSES SAY THEIR PRICE (UI SEVEN, 12/4/26; VAMILY rule 506(b), with 504(a); rules 402, 433, 441, 480(b), 495)

The coordinator's routine to UI SEVEN: 'make rules 504(a) and 506 read on the map and the town screen: when a town's recruits, shops and
jobs come back; what renown the big houses need before they will talk to him. Nothing pops up.'

PAOLO 12/1 (rule 506): 'in Battle Brothers the biggest, most important cities, the castle cities... you can't even get their quest until
your renown, your clout, is at a certain level... You can still pull up to the city, do everything else, but you're not getting their
quest because the important people don't think you're important enough to even talk to you.'

BUILD 12/4zr - THE BIG HOUSES SAY THEIR PRICE. VOTE card ui7-the-big-houses-12-4 (STAND-IN, before and now). Gate THE BIG HOUSES SAY
THEIR PRICE (new, in the suite).

## 1. MEASURED FIRST (main cb6701e27, the demo upright and on its side, a new crew at 0 FOLLOWERS)

504(a), when things come back: ALREADY READ, by WORLD 19 (12/2l), JOBS 3 (12/2p) and UI SIX (12/2r). In a town the phone's top line has a
man, a pinned note and a crate (lit when new, else the days); the hall keeper says 'New faces come tomorrow'; the board says 'NEW JOBS
HERE IN 18 HRS'; the shelf's head says when its stock turns. On the map a town he has been in says NEW MEN / STOCK / WORK on its plate and
a held finger says 'NEW MEN TOMORROW · NEW STOCK TOMORROW' and '3 JOBS · NEW JOBS IN 18 HRS'. Nothing was missing; nothing was rebuilt.

506, what the big houses want: HALF READ. Inside a fortress the phone's red padlock (UI SIX) and an orange label on the board ('MORE
WORK HERE AT 250 FOLLOWERS · YOU HAVE 0', JOBS 11/18), and no person said it. ON THE MAP, where he plans his round, NOTHING: a fortress
was its bare name, and its held finger said nothing about its bosses.

## 2. WHAT HAPPENED THIS ROUND, HONESTLY (two lanes on 506 in the same hour)

This lane built the map's reading AND a town half: a 'bosses' man' with his own face standing beside the board's keeper, saying 'Come
back when people know your name.' (four placements measured on the board, section 4). While it ran its gates, JOBS 4 shipped 506(e) and
506(b) at the root (7047016c1, BUILD 12/4zb YOUR NAME GROWS AT BATTLE BROTHERS PACE): a fortress's every job waits for 1050 (siege and
root-out 1500, hunts by their beast), a shut big house posts nothing, and THE BOARD'S OWN KEEPER says 'Los jefes here don't talk to a crew
nobody knows. Come back when people know your name.' from his face, with 'THE BOSSES TALK AT 1050 FOLLOWERS · YOU HAVE 0' under the board
(records/target/bb/job_clout.json words). RULE 495 (one owner a thing): the refusal is JOBS', in the board keeper's mouth; this lane's
bosses' man was taken out before it shipped (two faces saying one sentence is the duplicate the rule names), and its readings now read
JOBS 4's number AND JOBS 4's sentence (waits().words.line_shut), so the map, the finger, the phone and the board say one line.
THE SAME LESSON UI SIX WROTE DOWN (records/BOHEMIA_UI_SIX_THE_ROUND_READS_12_2_26.md s1): when the coordinator hands one rule to two lanes
in one hour, fetch main before building the shared half.

## 3. BUILT (one reading, the pages only call it; rule 495)

slices/bohemia_ui_materials.js __THE_BIG_HOUSES_SAY_THEIR_PRICE__ (UI's own module, beside UI SIX's round glyphs):
- bigHouse(name, tier, day): {need, have, word, shut, line} for a FORTRESS (job_clout.json big_houses) whose bosses' work waits, read from
  JOBS' BohemiaBoardShelf.waits and BohemiaRenown; null for a town or a camp (506(b): small towns serve anybody). Kept per day and per
  FOLLOWERS count (the map asks every plate every frame).
- bigHouseLine(b): the board's own words (JOBS 4's line_shut): 'THE BOSSES TALK AT 1050 FOLLOWERS · YOU HAVE 0'.
- plateLock / plateLockDraw: the map plate's red padlock (the phone's own ROUND_GLYPH lock and ROUND_INK.lock) and the number after the
  name, inside the same plate; its room is counted where the plate is made, so the plates' collision rule (__NO_NAME_COVERS_ANOTHER__) and
  the tap boxes include it.
- lockLabel(label): the board's label at a fortress wears the same padlock.

Callers (no new patch block, no new hook line in the big pages):
- THE MAP (slices/BOHEMIA_CITY_WORLD.html): townBosses / townBossesLine (plain functions), both plate sites (the painted map and the street)
  and mapPlatesDraw; townRound's phone words say the same line (UI SIX's R5 still reads FOLLOWERS).
- HIS MAP'S HELD FINGER (slices/bohemia_his_map.js, line (9)): on a fortress, been there or not (everybody knows who runs a fortress), under
  the refill lines a town he has been in already had.
- THE TOWN (slices/BOHEMIA_SETTLEMENT_SCREEN.html): one call, lockLabel on JOBS 4's label at a fortress; one CSS rule for the padlock.

The price moves as his name grows: at 0 the plate, the finger, the phone and the board say 1050; at 1050 (the bosses talk) the plate says
1500 (the siege and root-out work) and the board's label 'MORE WORK HERE AT 1500'; past the last the padlocks are gone.

## 4. ROOM ON THE BOARD (rule 402), MEASURED

The fortress board's share of the glass (tools/bohemia_no_scroll.js small()), Caravans, three jobs, on main cb6701e27: 52% upright, 72 to
77% on its side: the board was already over half on main (the job cards, 82 px each upright, two rows of 71 on its side), the quarantined
red SCROLLING IS ILLEGAL N3 sideways (gates/BOHEMIA_QUARANTINE.txt, owner JOBS, ask row 669). The bosses' man cost 5 to 8 points upright
in the best of four placements (the keeper's row): one more reason the keeper's own mouth (JOBS 4) is the right place, it costs nothing.
JOBS 4's shut big house posts no jobs to a nobody, so a nobody's fortress board is now short. The padlock adds no height.
On the first tree: SCROLLING IS ILLEGAL upright 13/0, on its side 11/1 (N3: a town's board 56%, the quarantined red).

## 5. THE GATE: THE BIG HOUSES SAY THEIR PRICE (gates/the_big_houses_say_their_price_gate.js), 22/0 on the demo upright and on its side and
the alpha upright, on main 7047016c1 + this

B1 every fortress says the board's own number, every town and camp none; B2 standing at a fortress its plate carries the padlock and the
number, at a town none; B3 a held finger says THE BOSSES TALK AT n; B4 the phone's padlock and its tap; B5 the fortress board's label wears
the padlock with the number, and while shut its keeper says JOBS 4's refusal (read from job_clout.json, not copied); a town's board no
padlock; B6 his FOLLOWERS grown to each number: 1050 -> 1500 -> open, the padlocks gone; B7 nothing threw. PLANTED: bigHouse null and the
label's padlock never put on: B1, B2, B5 red (3).
WHAT THE WALK TAUGHT THE GATE (for any lane that moves him on the map in a check): a cut is not a change the map hears with its clock
stopped (ask it for a frame, render(), as the glide does; CITY_FRAME stood still 8 s otherwise); reset the glide (CITY_GLIDE.tx = null) or
he walks there at the map's pace; a town left at boot can put him at its gate late, so stand him again; a road crew's card holds the
picture (CONTACT_DEAD); a plate's words grow while he stands there ('CARAVANS · NEW WORK'), so read a plate by the town's name at its head;
a data-URL picture decodes later on a busy box, so wait for it to complete.

## 6. THE NEIGHBOURS, RUN (rule 13(a))

On the first tree (before JOBS 4): THE ROUND READS 22/0, THE ROUND OF THE TOWNS 8/0, THE TOWN'S BOOK 12/0, A NAME FADES 4/0 and CLOUT IS
FOLLOWERS 4/0 (each 3/1 once under a three-gate load, green alone), HIS MAP 40/2 (F2 the fog, main's). On main 7047016c1 + this: THE BIG
HOUSES 22/0, DEMO BUILD green (re-cut), VOTE TAB 66/0, THE PATCH LAYERS: this lane's blocks and hooks 0, its R2 (hooks: CHARACTER 7,
COMBAT 8, JOBS 3, UI SIX) red on main, not this lane's. JOBS 4 ran THE ROUND OF THE TOWNS, A NAME FADES, CLOUT IS FOLLOWERS on its build.

## 7. NEXT FOR THIS LANE (UI SIX's NEXT, in order)

(1) the settings card's opening hitch on the slowed phone (UI SIX measured it: the map paints at full rate under the card); (2) the crew
screen's weight line as a picture with RUN TWO; (3) THE ROUND READS' padlock reads JOBS 4's waits (B4 here holds it); (4) what EYES finds
in 12/2r, 12/2s, 12/2t and 12/4zr. A small UI SIX leftover seen on the card: the phone's tapped words (#bohroundtip) stay four seconds
even when a building's sheet opens under them, and cover its keeper's line; they should go when a sheet opens.

[bb Battle Brothers: a noble house's castle gives a company under its renown nothing, and the world map never says why; ours says the
price on the map, in the phone and from the keeper's mouth]
[analog horror: a padlock stencilled on a gate sign, a number under it in red paint, kept current by somebody you never see]
