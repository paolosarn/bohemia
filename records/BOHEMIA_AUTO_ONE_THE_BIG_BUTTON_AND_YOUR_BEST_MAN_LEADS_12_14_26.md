# AUTO ONE: AUTO SHARES THE BIG BUTTON, A TAP ON A MAN TAKES HIM BACK, YOUR BEST MAN LEADS (12/14/26)

BUILD 12/14l - AUTO SHARES THE BIG BUTTON.

VAMILY rule 640 (a)(b)(c), ask rows 1142, 1143, 1144. The fight's auto brain and its big button; nothing else touched (the
people pictures are MEMORY ONE's, the cover cars CARS ONE's). COMBAT FIFTEEN's two (kill the handler first, a won boss stays won)
are kept and measured green.

Paolo 12/13, verbatim:
- 'I also want the auto combat button to be bigger maybe like where there would be like that big turn button maybe you can be split
  in half for the auto combat and the [end turn] they can share that space... when it's running, you can click it to stop it'
- 'if auto combat [is on] but then I click on a man, the auto combat will stop when it gets to that man's turn, so I can easily jump in'
- 'I have the main guy start off with hella [stats]. He pretty much [can] take anything on his own and then for some reason he's not
  the first person taking the lead in charge of killing a bunch of enemies, he's playing defensively, and then someone else with
  worse stats than him ends up in front of the enemies rather than him. It's very strange.'

## s1. BATTLE BROTHERS FIRST (rule 499(h))

- Its engage brain (the Legends mod's full copy of Battle Brothers' own ai_engage_melee.nut, read raw off GitHub): a long weapon
  WAITS while a front-rank man of its side is still to act (IsWaitingBeforeMove: 'ally.getIdealRange() == 1 && ally.getActionPoints()
  >= 4'); the man nearer the target takes him (letOthersGoScore +0.5 for every ally nearer); a careful engager stops a tile short
  when he cannot strike on arrival (PreferCarefulEngage).
- Its line is the player's: the wiki's orc-camp page (reference/library/grok/wiki/pages/0164_Axes.txt): 'Indomitable tanks at the
  front of my formation... 2-handers with 2-tile items should advance behind the tanks'. The best armoured, best armed man holds the
  front; the rest come in behind him.
- Battle Brothers has no AUTO for the player and no shared button; the split is his ask.

## s2. MEASURED BEFORE

(a) The big button on his phone was END TURN alone, 102 x 28 points upright (92 x 25 sideways, 128 x 35 on the laptop); AUTO was a
    21 x 22 icon in the small row beside WAIT, END ROUND and RETREAT. On AUTO the END TURN button was dead (disabled).
(b) While AUTO ran, a tap on the board was 'skip their turn': a tap on one of his men did nothing. Played on the live demo from his
    late save at all three sizes: tapped THE PIT's face while AUTO ran; AUTO played his turn anyway (and on the upright phone played
    the whole fight to its end).
(c) tools/bohemia_auto_one_who_leads.js: his day-52 road fight as the map handed it (eleven brigands on the freeway against his
    twelve, captured off the live demo into records/target/auto_one/late_opts.json), his main man made the one who can take anything
    (a greataxe, 130 health, plate 300 and 260, melee 95, defence 30), the hires given plain kit (the late save hands them fists),
    both sides AUTO, 12 seeds: the main man was the first of his beside them 0 of 12, the front of his melee line when they met
    0 of 12, 2 to 2.5 tiles behind the nearest other man, starting in the back column or the front. WHY: his plate walks a tile less
    and goes late in the round (initiative), so every lighter man who acts before him walks past him, and the line (rule 70b) and
    NO LONG CHASE (rule 332) held him back while they did. On the live demo (tools/bohemia_auto_one_lead_shot.js, phone upright):
    THE PIT met them first, the main man 6 tiles back.

## s3. WHAT CHANGED

(a) __THE_BIG_BUTTON_SPLITS__ (slices/bohemia_phone.js .fbig, slices/BOHEMIA_FIGHT.html):
- The phone's big row is two halves: END TURN (FIGHT at the line-up) on the left, AUTO on the right, the same tin and height, each a
  half of the row (upright 52 x 28 and 46 x 28 points, was 102 and a 21 x 22 icon; sideways 47 and 42 x 25; laptop 66 and 58 x 35).
  AUTO left the small row (WAIT, END ROUND, RETREAT, the speed).
- Running, AUTO's half is lit amber, says STOP and its loop turns on the beat; END TURN's half dims. A tap on EITHER half stops AUTO at
  once (autoOff: the one door), and the END TURN half never ends a turn AUTO is playing. Measured with real taps: off within the
  next frame the tool reads (76 to 453 ms of the tool's own polling).
- THE FIGHT'S WORDS (VAMILY rule 644, screen law 18): the big button's words (END TURN, FIGHT, AUTO, STOP, FINISHING) now come from a
  words file by id, records/target/bb/fight_words.json, read by fword(id, slots) (a new DATA_FILES row); the phone shows what the
  fight's own buttons say and types none. The words wrap at spaces, never cut (END TURN goes to two lines in its half).
(b) __TAP_A_MAN_TO_TAKE_HIM_BACK__ (slices/BOHEMIA_FIGHT.html): while AUTO runs, a tap on one of his men (his face first, it floats
  over the tile north of him; then his tile; then his body) marks him: a plain ring of his hand's amber (AUTO's own glow) two cells
  thick one cell outside his face, a dark edge outside it, the corners round, steady, never over the bands (screen law 7: the face's
  fill stays the data). AUTO plays on until his turn, then stops and hands it to him (takeBackDue in the director's tick and in
  AUTO's think-ahead, so his turn is never decided ahead); a second tap takes the mark off; turning AUTO off clears the marks.
  Measured: THE PIT marked, AUTO played on and stopped at his turn with his whole AP (9 of 9), nothing of his played on AUTO.
(c) __YOUR_BEST_MAN_LEADS__ (slices/BOHEMIA_FIGHT.html; numbers ours.auto_best_man_leads, TUNING's):
- HIS BEST MAN is the melee man of his who drops the most of them before he falls: the blows of theirs he can take (his health and
  armour over what one blow of theirs takes, against what faces him) times the share of a man of theirs his blows take a turn. A man
  under hurt_below (0.5) of his health never leads; a shooter never leads.
- Until his best man has met them (a man of theirs in his reach), no man of his who is clearly worse (the best man's worth at least
  worse_by, 1.5, times his) ends a walk nearer the fight than the best man stands (the ground alone, huntField open), nor walks in
  to a blow; a kill on offer (rule 332's own exception) and a blow on a handler (rule 639(a)) still go. A shooter is held only from
  a tile beside a man of theirs: he finds his shot from behind (rule 322). The best man is never held by the line (rule 70b) or NO
  LONG CHASE (rule 332): the long walk in is his.
- It lets go the moment the lines meet anywhere (S.contact: the first blow in arm's reach), when a man of theirs is on the man
  himself, after follow_turns (1) of his turns held (Battle Brothers' wait is one) (rule 435(c): nobody stands a whole fight), and while a handler of
  theirs is on the field (rule 639(a) stands over it: the whole team pushes through).
- Every held turn says why over him: 'follows_his_best' (rule 435(d)).
- MEASURED BY BUILDING IT THREE WAYS (s5): holding everyone behind him cost the big swing (rule 551(a)) its chances (79 of 102 ->
  60 of 83 taken) because a crew of equals waited too; a local version (the better man within three tiles) lost the lead (3 of 12);
  the one shipped holds only the clearly worse men: the lead 9 of 12, the big swing 66 of 87 (76%).

## s4. AFTER

(c) tools/bohemia_auto_one_who_leads.js, the same 12 seeds: the main man first beside them 9 of 12 (was 0), the front of his line at
    the end of round 1 11 and 12 of 12 (was 2 and 3), at contact 9 of 12 (was 0), leading by 0.33 to 0.42 tiles (was -2.5 and -2).
    The three he was not first: a man of theirs walked to one of his (their choice, never his men's walk). The live demo at all three
    sizes (tools/bohemia_auto_one_lead_shot.js): the main man first, round 1, the rest 2 behind.
(a)(b) tools/bohemia_auto_one_play.js, his late save, real taps, upright, sideways, laptop: the halves, STOP lit, stopped by either
    half, a later man marked, AUTO stopped at his turn with 9 of 9 AP (THE PIT upright and sideways, THE BLADE on the laptop).

Pictures (records/target/auto_one/):
- AUTO_ONE_THE_BIG_BUTTON_BEFORE_AFTER_12_14.webp: the phone at his turn before (END TURN alone, the AUTO icon in the small row),
  after (END TURN | AUTO), and AUTO running (END TURN dim, STOP lit), upright, sideways and the laptop.
- AUTO_ONE_TAP_A_MAN_TO_TAKE_HIM_BACK_12_14.webp: before (tapped, nothing), after (the ring while AUTO runs), his turn handed back.
- AUTO_ONE_YOUR_BEST_MAN_LEADS_BEFORE_AFTER_12_14.webp: the moment the first of his meets them, before (THE PIT, the main man 6 back)
  and after (the main man), upright, the laptop and sideways.

## s5. GATES

AUTO SHARES THE BIG BUTTON (gates/auto_shares_the_big_button_gate.js, new, in the suite): 15 passed, 0 failed. C1 the row is data;
C2 his man leads (front at contact 7 of 8, first 7 of 8); C2p PLANTED the rule off leads 0 of 8; C3 22 steps of clearly worse men
watched before the lines meet, 0 past him; C4 a worse man held, a handler of theirs frees him; C5 an equal is never held; A1 the two
halves (52.5 and 46.5 of a 102 row, 28 tall, AUTO out of the small row); A2 AUTO runs lit saying STOP, END TURN dim and pressable;
A3 STOP stops it, the END TURN half stops it; A3p PLANTED the stop door out: caught; B1 the ring on a later man; B2 AUTO stopped at
his turn, his by hand, 9 of 9 AP, nothing of his on AUTO, 38 acts of others before it; B3 a second tap unmarks; B3p PLANTED the stop
at his turn out: AUTO played him, caught; B9 nothing threw.

The auto gates, on this tree: KILL THE HANDLER 14/0, AUTO PLAYS THE BEST TURN 7/0, EVERY MAN ACTS ON AUTO green, THE BIG SWING green,
AUTO NEVER WASTES A TURN 9/0, AUTO KNOWS ITS MAN 11/0, AUTO HOLDS THE ROOF 3/0, CLIMB OR ATTACK green, THE SHIELD HOLDS 5/0, THE ENEMY
WANTS TO LIVE 4/0. Red on clean main too, the same lines before and after: AUTO KILLS ONE AT A TIME F9 (51:e0->e8@r1), AUTO NEVER
LEAVES A MAN N1 (seed 8 r1: 5->2 climbed), AUTO PLAYS SMART H4's first leg (a shooter with no shot while a tile gave one, wolves 1
and the boss 1).

The glass's gates on this tree: EVERY BUTTON ON THE PHONE 22/0, THE DAYS ONCE 59/0, DEMO BUILD 25/0, PAGES PUBLISH 31/0, THE PHONE
265/9, THE FIGHT BY HAND QUICKER 17/3, ONE HUD EVERYWHERE 59/3, THE FIGHT'S BAR IS STUDIO MADE 13/2. Every one of those reds is red on
clean main 716ced5ea too, the same lines (run in a clean copy of main the same round): THE PHONE's BREAK CAMP and 'combat time plays on
the phone at the start' at the three sizes; BY HAND's BACK after a free swing, the speed pane's tin, the skip lesson; ONE HUD's town
board presses (5 on main); THE FIGHT'S BAR's paper edge and cardboard cut. THE PHONE's own fight legs (the commands on the phone, AUTO
pressed and lit) pass.

RE-AIMED, each with its reason in the file:
- EVERY MAN ACTS ON AUTO M1, M6, M8/M8b: a turn held behind his best man, said over him ('follows_his_best'), is the rule working and
  counted apart (rule 640(c) is newer than 435); never a pass for a man who says nothing or has a man in reach.
- KILL THE HANDLER H9 and AUTO PLAYS THE BEST TURN B6 (its probe's --old-his): the 'before' arm is the brain before 639(a) and 332,
  which had no 640(c) either. Measured: with the new rule in both arms, the hold made the before arms better on their own (the
  keeper down in round 4.83 before 640(c)'s handler exemption; the old brain's wins 14 -> 16), so the arms measured the two rules
  against each other.
- AUTO PLAYS SMART's probe (tools/bohemia_combat_auto_plays_smart_probe_11_2_26.js) counts a turn held behind his best man apart
  (followed_his_best), as it counts posting up.
- THE BIG SWING's probe (tools/bohemia_combat_thirteen_xp_probe_12_6_26.js): a tile past his best man before the lines meet is no
  walk AUTO may take, so no offer either (asked of the rule itself, FIGHT._t.pastHisBest).
- WINS: AUTO PLAYS THE BEST TURN's four kinds at 16 fights a kind, the rule on against off: won 36 against 35, his men down 139
  against 143.

## s6. STANDING SCREEN LAWS (records/BOHEMIA_HIS_STANDING_SCREEN_LAWS_12_12_26.md)

1 every button on the phone: the halves are on the phone, the phone did not grow (the big row is the same 28 points). 3 small, clean:
no new box, the same tins. 7 the fight face: the ring is outside his face, the fill untouched. 8, 9 no words on the board: the mark is
a picture. 16 one game, one phone: nothing outside it. 17 checked upright 390 x 844, sideways 844 x 390 and the 1920 x 1080 laptop
(pictures above). 18 the big button's words from a words file by id, wrapping at spaces. Seen while there, not this lane's: the
veteran's teach line on the laptop read 'Point at a c' cut at its box's edge (FIGHT SCREEN's #why).

No VOTE card: rule 580 (these are how AUTO works, not a look or a sound he picks).

## s7. NOT DONE / NEXT

- The fight page alone (COMBAT's bench, no phone) keeps its old bar: END TURN in the bar, AUTO in the top strip. It is not his
  surface (the phone hides it); the same split there is a small job if he ever plays the bench.
- A tap on a man's face in the phone's turn strip does not mark him yet (the board's tap does).
- TUNING may tune worse_by, hurt_below, follow_turns; the best man's worth reads the men he faces now (a man of theirs out of sight
  counts once seen).

[bb] Battle Brothers' tanks hold the front and its long weapons wait for the front man to go; letOthersGoScore hands the target to
the man nearer it.
[analog horror] the ring is the tape's amber REC frame round the face he wants back; STOP is the deck's own key.
