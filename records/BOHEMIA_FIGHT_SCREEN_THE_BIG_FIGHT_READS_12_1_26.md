# FIGHT SCREEN 5 -- BUILD 12/2k WHOSE TURN, AND THE BIG BLADE AT A GLANCE (12/1/26)

The coordinator's round (routine, 12/1): 'The fights are bigger now (BESTIARY 6, BUILD 12/1d): make a 10 to 13 man fight read clear and
punchy on a phone (who is who, who is hurt, whose turn), and the new Swing and Split tiles and the dog's Unleash read at a glance. Register a
VOTE card for what he can see.' VAMILY rules 482, 495, 499 (notes 4 and 5: the round swing from the good tile; the dog let go when they
surround him).

## MEASURED FIRST (the real demo, twelve a side)
tools/bohemia_fight_screen_the_walk.js grew three things for this: COMPANY=<file> (his company swapped for the file's men as the crew screen
keeps them, bohemia.company.v1, as BESTIARY 6's from-his-seat tool does), the 'big' band (a road crew of twelve) and BIG=1 (on his first turn:
the whole board, then his big-blade man's SWING and SPLIT and his dog man's LET GO armed through the fight's own buttons, a still each, the
phone's big row read at each). Twelve of his: YOU with the longsword (Swing, Split), DESI with a guard dog on her belt, ten more of mixed kit.
BEFORE (main, BUILD 11/28zh), upright and on its side, the far zoom the fight opens on (0.27):
- WHOSE TURN: the phone's card said MEMO; on the board the man acting was told only by four tape corners on his tile (mkCorners, COMBAT's),
  lost among twelve men with twelve gold-rimmed bars like his. A new player cannot find MEMO.
- SWING, SPLIT, THE DOG: on the phone, three 20-point squares (the .ab grid) with no word, under a STRIKE well five times their size; SWING's
  and SPLIT's pictures are two near-identical rows of squares. The fight's own line ('SWING: tap a man of theirs...') told it once armed.
- WHO IS HURT: every man's bar over his head (the board's) reads, green-in-gold for his, red for theirs; nothing on the glass hid them.
- And: 'You have no skills yet' would sit under a man whose big row now holds his swings.

## BUILT (each where its cause was, rule 495(e))
1. WHOSE TURN, OVER HIM (slices/BOHEMIA_FIGHT.html placeTurn, #turntag): the man acting carries his name on a paper tag over his head, his
   side's rim under it (SIDE_RIM) and a point to his head: the name the phone's card says. Laid by the one placer (tagOver) as the frame's
   first tag; never on the lineup, at the end, in a cut, or over a man of theirs the glass does not show. Battle Brothers rings the man acting
   and puts his face first on the turn bar; ours names him where he stands.
2. NO TAG ON A TALKING CARD (tagOver, tagsLaid): measured on its side, the man acting stood under the veteran's card and his tag lay on it
   (30 x 16). The frame's first tag reads the talking cards up (the bell's sentence, the veteran, the crew's call, the hint line) into the
   frame's laid list; every tag steps round them as round another tag. A frame with no tag reads nothing.
3. THE WEAPON'S OWN ON THE BIG ROW (slices/bohemia_phone.js P.abilities, fightPaint): Battle Brothers lays a weapon's own skills first in the
   bar beside its plain attack. After the drone, the reload and STRIKE come the weapon's sweeps and the dog on his belt, each a well with its
   word (the fight's own: the sweep's name, the dog's button 'LET GO'), lit gold when armed, three wells at most (a size down at three); the
   rest stay squares. The 'no skills yet' note is never shown to a man whose weapon or belt gives him a press.

## GATES
A BIG FIGHT READS (new, registered; gates/a_big_fight_reads_gate.js, --part=upright|sideways|plant each under ten minutes): B1 twelve a side;
B2 at every still of his turn the tag says the card's man, on the glass, on no talking card; B3 SWING, SPLIT, LET GO wells with their word,
lit when armed, as tall as STRIKE (upright 50, on its side 45); B4 the glass clean; errors 0. Upright 5/0, sideways 5/0 (red on its side
before fix 2: 'vet/turntag 30x16'), planted (BIG_PLANT: the tag never laid, the swings kept off the big row) B2 and B3 red.
FOUND ON THE WAY: packed twelve deep, a dog man can stand with no free tile beside him; then LET GO is honestly dimmed (the fight's own
skillTargets) and the gate presses it with a dog man who has room (three carry one). After the rebase onto 12/2g: upright 5/0, sideways 5/0, plant red.
THE PRESS IS SAID 8/0; THE MAN'S CARD ON THE PHONE 22/0 (three parts); THE PHONE 268/0; THE WAY IN IS CLEAR 5/0; DEMO BUILD; HANDOFF; VOTE TAB.
THE PATCH LAYERS: this build adds no block, hook or copy (FIGHT 28/448/0 with and without it); main is red on three that are not this lane's
(COMBAT SEVEN's THE_DOG_ON_HIS_BELT +22, THE_GOOD_TILE +5, THE_WAY_OUT +4 hook lines in the fight page; CHARACTER 6's THE_STARS_READ_IN_THE_HALL
block in the settlement screen; the pasted 'fill' in bohemia_bosses.js and bohemia_camp_moments.js): PLUMBER 9's list.
PAGES PUBLISH: main is over its 900 MB cap before this build (902 MB, 15,602 files, measured on a clean worktree of origin/main); this
build adds 0.15 MB (the card's two pictures, made smaller for it): PLUMBER's / RUN's to bring the list back under.

## NOT DONE, NAMED
- The fight opens at the far zoom (0.27) where twelve men stand shoulder to shoulder; the camera and the first framing are COMBAT's (on one run
  seven of theirs began off the glass; on the next, one).
- The board's own bars are the 'who is hurt' read; at the far zoom they are 3 points tall. COMBAT's (the board), if he asks for more.
- Rule 133's OUTCLASSES YOU chevrons on every head of a strong band (by rule; for his eye).
[bb Battle Brothers rings the man acting and lays his weapon's skills first in the bar; ours names him over his head and puts SWING and SPLIT beside STRIKE with their word]
[analog horror: a strip of paper tape with a name on it follows whoever's turn it is, like a label on a tape in an evidence box]
