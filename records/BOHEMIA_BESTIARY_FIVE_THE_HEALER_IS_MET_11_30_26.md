# BESTIARY 5 -- THE HEALER IS MET (BUILD 11/30g - THE HEALER IS MET), 11/30/26

VAMILY rule 499 (h)(i). Paolo 11/30, note 10 of records/BOHEMIA_PAOLO_PLAYS_BATTLE_BROTHERS_FROM_THE_TOP_11_30_26.md: 'Battle Brothers
has unholds, that regenerate a lot of health every turn, enough to notice, especially for a one-man lone wolf playstyle until I find good
bros. We don't even have any enemies like that, bro. That's what I'm saying.' RULED: a beast on paper he never meets does not exist;
BESTIARY makes every Battle Brothers beast's special real, seen and met in play (the healer first); JOBS adds the hunts that send him.
JOBS 2 shipped the hunts the same hour (BUILD 11/30e THE BEAST HUNTS: the giant bear, the ground sloth, two lone bears on the boards).

## 1. HOW BATTLE BROTHERS DID IT (bb_all/2071_Unhold.txt, 1661_Regeneration.txt, 1052_Hunting Unholds.txt)
- The unhold: 500 hitpoints, 'Regeneration will heal for 15% of their max Hitpoints at the start of each turn', Fling Back, Sweep,
  Unstoppable Charge. It spawns in the hills and the tundra and roams from the start; a town under 'unhold attacks' posts the hunt.
- The wiki's own tip is the lesson: 'HP regeneration makes defensive strategies less effective. Try to concentrate damage rather than
  spread it. Use weapons with high raw damage.' A lone man cannot out-hit 75 a turn: it is a wall until he has good men.
- You SEE it: the green number rises off the unhold and its bar fills, every turn.

## 2. MEASURED BEFORE (main d583fc446; tools/bohemia_bestiary_five_the_healer_met.js --before)
- THE RULES had it (BEASTS 2 11/3): the Short-Faced Bear (450 hp) and the Shasta Ground Sloth (500), brain 'unhold', 15% a turn,
  wired at the start of each turn (slices/BOHEMIA_FIGHT.html beginTurn).
- THE GLASS DID NOT: the heal's event fell to the fallback line ('BEAR uses regenerates') in the kept feed (rule 67: never on the glass).
  Nothing on the board: the bar simply jumped. The Fling Back the same: the 'uses' line, no picture of its own.
- THE ROAD DID NOT BRING IT: of every road party in act one over every district of the valley, by day and by night, 0.6 in 100 were a
  healer (348 rolls; 1.6 in 100 on 696); walked as a run of road fights from his third fight, 3 in 100 runs had met one by his 5th road
  fight, 8 by his 8th, 10 by his 12th. The hunts kept the giants off every board (rule 389, THE GIANTS ARE RARE). He never met one.

## 3. BUILT, each in its owner (rule 495: no new patch block, no new hook; THE PATCH LAYERS 11/0, FIGHT 28/422/0 unchanged)
### THE HEAL ON THE GLASS (slices/BOHEMIA_FIGHT.html, the fight's player)
- A green +N over the beast the moment its turn opens (the breath tag's plate turned green, 16 px bold, the tag placer every tag uses),
  1.5 beats; a big green ring under it; the heal holds the glass a whole beat (it was half) so it is seen before the beast moves.
- ITS BAR: held where it was until the heal plays (u._healOwed, set when the event is taken), then it fills over three quarters of a beat
  with the part that came back lit green (healShown), every turn; a turn skipped by a tap owes nothing.
- The tape's whisper (ghost_whisper, the approved sound; SOUNDS owes the wound closing), the line in the kept feed with its numbers
  ('BEAR heals: +68 health (271 of 450)'), and once on this phone his veteran: 'Mira, it heals every turn. Hit it all at once.' (the
  wiki's own tip; draft:true). A beast in the dark heals unseen. UI.healLog keeps the last forty for the gates.
- THE THROW: Fling Back plays its own picture now: the swing, the body landing, a big ring on the thrown man, 'BEAR throws YOU over its back.'
### THE HEALER ROAMS UNTIL HE MEETS IT (records/target/bb/bohemia_enemies.json road; the fight's roll, roadOpts)
- BATTLE BROTHERS FIRST: the bear and the sloth up in act one (0.1 each -> 0.25 and 0.2; act two 0.3/0.2, act three 0.35/0.25):
  Battle Brothers' unholds roam from the first day and our hills are one district of 93 (by_act_why).
- OURS ADDED, road.until_met {from_met 2, mult bears 8, sloths 8}: a beast he has never fought walks his road eight times as often until he
  fights one, from his third fight (his first two stay the lesson fights). MET IS A FIGHT BEGUN: the fight page's start keeps the factions
  this game has fought in bohemia.fight.met_kinds.v1 (the band's own rows' factions and the road's), the map's roll
  (slices/bohemia_job_danger.js) hands them to the rules, and NEW GAME forgets them (the alpha's and the demo's forget lists). A caller
  that keeps no list (every bench) rolls as before.

## 4. MEASURED AFTER (tools/bohemia_bestiary_five_the_healer_met.js; banks/BOHEMIA_BESTIARY_FIVE_THE_HEALER_MET_{BEFORE,AFTER}_11_30_26.json)
    road parties that are a healer, act one, every district by day and night (348 rolls each):
      never met one        0.6 -> 18.4 in 100 (bears 44, sloths 20)
      met the bear         0.6 ->  7.8 in 100 (the sloth still unmet)
      met both             0.6 ->  2.0 in 100 (the act's weight)
    met a healer by his road fight (150 runs from his third fight):
      3rd   3 -> 37 in 100     5th   3 -> 52     8th   8 -> 74     12th  10 -> 88
THE WALL (banks/BOHEMIA_BESTIARY_FIVE_THE_WALL_11_30_26.json; AUTO both sides, early kit, day 3, 6 fights a cell; the band the road deals: one):
    1 man  vs the bear: won 17 in 100, it healed 3 times a fight, +44 each        vs the sloth: won 50, healed 5.3 times
    3 men  vs the bear: won 33 in 100, it healed 8.8 times a fight, +63 each, 556 a fight (more than its whole 450)
    6 men  vs the bear: won 83 in 100, 3.7 heals                                  vs the sloth: won 100
  That is Battle Brothers' wall: a lone man or a new crew should walk away (the meet card says BEAR and its odds; FALL BACK), six good
  men take it. The sloth is slow (initiative 40): a lone man can outlast it half the time.
ON THE GLASS (gates/the_healer_is_met_gate.js B2, the shipped page at 390 x 844): '+68' over the bear (15% of 450), rgb(220,255,212) on
  green, 16 px; its bar 133 -> filling of 201; the whisper heard; the line kept. The clip: records/target/bestiary_proof/
  BESTIARY5_THE_HEALER_ON_THE_GLASS_11_30.mp4 (three of his men against one bear, AUTO, real time, three heals in 17 s).

## 5. (b) EVERY BATTLE BROTHERS BEAST'S TRICK, AUDITED (tools/bohemia_bestiary_five_every_beast_trick.js --md; read off the files)
DATA: a row of ours whose brain carries the trick. WIRED: the flag is read by the fight's rules. SEEN: the trick's event has a picture of its
own (not the 'uses' line). MET: the act-one road weight as a share of every road party (flat, no ground or hour; 'unmet -> met' where
road.until_met moves it). The beasts law stands: ours are lab-made, and a Battle Brothers archetype may live in a man's skin.

    BB BEAST     ITS TRICK                                   OURS (data / wired / seen / met in 100 road parties)
    unhold       Regeneration 15% a turn                     BEAR, SLOTH: yes / yes / YES NOW (was no) / 10.1, 8.2 unmet -> 1.4, 1.1
                 Fling Back                                  BEAR, SLOTH, the heavies' BRUISER: yes / yes / YES NOW (was the 'uses' line) / as above, 2.8
                 Sweep (3 men)                               CAMEL, HORSE, LLAMA (kick), the House GREATSWORD (swing): yes / yes / yes / 2.8, 1.7, 0.8, 8.3
                 Unstoppable Charge                          BULL, BISON, GOAT, LONGHORN, the water OUTLAW: yes / yes / yes / 4.2 .. 0.2, 6.9
    direwolf     fast, the pack goes round to the weak man   COYOTE, LION, SABRE-TOOTH, GIANT LION, CHEETAH, JAGUAR, the FERAL, the CUTTER: yes / yes / yes / 5.5 .. 0.2
    hyena        Hyena Bite: bleeding                        HOG, SHRUB-OX, SABRE-TOOTH, the CUTTER: yes / yes / yes / 2.8, 0.6, 0.3, 6.9
    nachzehrer   Gruesome Feast: eats a body, heals          COYOTE, TERATORN: yes / yes / yes / 5.5, 1.7
                 ...and grows; Swallow Whole                 NONE (it heals, never grows; nothing swallows a man)
    webknecht    Weave Web: held where he stands             the keepers' THRALL net, the DRONE OPERATOR: yes / yes / yes / 4.2, 0.6
                 poison bite                                 the water NEEDLE: yes / yes / yes / 6.9
                 the eggs hatch more                         NONE
    serpent      Drag: pulls a man to it; hides              LION, JAGUAR, SABRE-TOOTH, the CUTTER: wait, spring and pin (no pull) / yes / yes / 1.4, 0.2, 0.3, 6.9
    hexe         Charm: your man fights for her              the flock's PREACHER: yes / yes / yes / 1.1
                 Hex: what hurts her hurts him               the flock's PENITENT: yes / yes / yes / 1.1
    alp          Sleep                                       the takers' DARTER: yes / yes / yes / 0.6
                 Nightmare; Fade                             NONE
    lindwurm     Acid Blood: your armour burns               the machines' BATTERY MAN: yes / yes / yes / 5.5
                 Gorge; the tail                             NONE
    schrat       Grow Shield, saplings when hit, Uproot      NONE (no beast of ours)
    ifrit        splits in two when it dies, then again      NONE
    kraken       Ensnare, Devour                             NONE (the dam's water is the place for it, if ever)
    ijirok       regenerates, Gore                           the healers and the chargers above
THE GAPS, BIGGEST FEEL FIRST (Battle Brothers first, then ours; the lab-made law: real DNA, Ice Age and after):
  1. MET, the Hexe's charm and the Alp's sleep come 1.1 and 0.6 in 100: they are men's tricks (the flock, the takers), so road.until_met
     can carry them the same way (a flock or takers' crew sooner until he has met one), measured before it is set.
  2. THE NACHZEHRER GROWS: Battle Brothers' ghoul that eats grows a size (small, medium, large) and the large one swallows a man whole; our
     coyote and teratorn heal on a body and never grow. Ours: a coyote that has eaten twice stands bigger and hits harder (its row's
     numbers), the realism a fed animal's; the swallow stays Battle Brothers' (no real animal swallows a man).
  3. THE SERPENT DRAGS: ours pins where it lands; Battle Brothers' pulls a man two tiles to it out of his line. The mountain lion and the
     jaguar drag a man off the line into the dark (a big cat drags its kill), a step for the stalker brain.
  4. THE SPLIT, THE SAPLINGS, THE EGGS: no beast of ours makes more of itself. The lab-made law allows a clutch (the teratorn's eggs, a
     nest on the board that hatches if left), measured, never invented past what real DNA allows.
  5. THE OLD ORDER'S MACHINES (BESTIARY 4's handoff, 0 of 15 Battle Brothers types) follow.

## 5b. THE FIRST GAP CLOSED, THE SAME ROUND (BUILD 11/30h - THE LION WAITS): THE SERPENT'S GRAB, MET
The mountain lion is ours of Battle Brothers' serpent (the stalker brain: it lies unseen until a man is near, springs and holds him down,
wired and seen) and came 2.0 road parties in 100 in act one. road.until_met now carries it at x4 until he has fought one: 7.8 in 100
(9.5 once the healers are met), then the act's weight (3.2, the sample's). Measured on the same 348 rolls (gate THE HEALER IS MET, H2's lion
leg). The Hexe's charm and the Alp's sleep stay where they are: the flock's preacher and the takers' darter are in no 'first' phase mix,
so pushing their crews early would only bring the faithful and the head takers (Battle Brothers' Hexen and Alps come later too).

## 5c. THE SECOND GAP CLOSED (BUILD 11/30p - THE CAT DRAGS): THE SERPENT'S DRAG
Battle Brothers' serpent: 'Drag pulls the target closer to the serpent, ends Shieldwall, Spearwall and Riposte' (6 AP, 20 fatigue,
bb_all/0661_Drag (20 fatigue).txt). Ours pinned and never dragged. Now the big cat (the stalker and ambusher brains: the mountain lion,
the jaguar, the sabre-tooth, and the water people's cutter who shares the ambusher's brain) hauls the man it holds down onto the tile it
leaves while it backs a tile further from his friends, only when that takes him further from them (a big cat moves its kill to cover);
his wall and his guard end; the page shows DRAGGED on him with the drag's sound. slices/BOHEMIA_FIGHT.html drag(), the brains' 'drags',
numbers.drag. MEASURED (10 AUTO fights a cell, night, day 20): a lion against 3 men drags 0.9 times a fight (6 men: 0.1, his friends are
near), a sabre-tooth 0.7 (6 men: 0.2); the wins do not move (3 men beat a lion 90 in 100, a sabre-tooth 70; 6 men 100): the drag is a
feel, not a wall. Gate THE CAT DRAGS 4/0 (D2 the drag, D3 never toward his friends, P1 planted).

## 6. FOR JOBS 2: WHICH OF OURS IS WHICH (their handoff asked)
  Hunting Unholds   -> the bear, the sloth (built, 11/30e)
  Roaming Beasts    -> direwolves 35: the giant lion's pride or the cheetahs; nachzehrers 30: coyotes (they eat the dead); webknechts 30:
                       no beast of ours (the keepers' thrall nets in a man's skin)
  Hunting Serpents  -> the mountain lion, the jaguar, the sabre-tooth (they wait, spring and hold)
  Hunting Hexen     -> the flock's preacher and penitent (men, a faction's crew, not a hunt)
  Hunting Alps      -> the takers' darter (a man)
  Hunting Lindwurms -> the battery man (a machine)
  Hunting Schrats, Webknechts, Ifrits -> none yet (gap 4)

## 7. GATE
gates/the_healer_is_met_gate.js, in the suite as THE HEALER IS MET: 12/0 (H1 the data, H2 until he meets one 18.4 / met 2.0 / no list 2.0,
H3 his first two fights not pushed, H4 the heal in the rules +68 of 450, H5 the roll and NEW GAME, P1 planted x1 reads 2.0, B1 the page keeps
'bears', B2 the +68 on the glass and the bar filling, B3 the throw's own picture, B4 nothing threw). Also green: THE BESTIARY 10/0, A BEAST
BITES LIKE A BEAST 8/0, EVERY BEAST ITS OWN WORD 6/0, THE PATCH LAYERS 11/0.
TOOLS: tools/bohemia_bestiary_five_the_healer_met.js (--before --part road,first,wall), tools/bohemia_bestiary_five_every_beast_trick.js
(--md), tools/bohemia_bestiary_five_the_healer_clip.js (the clip and the VOTE card's first frame).

[bb Battle Brothers' unhold stands in the hills from the first day; you see the green number and you learn to hit it all at once]
[analog horror: the bear's wound closes on the tape's whisper, and the number over it is green like an old terminal]
