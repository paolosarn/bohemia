# PERKS 3, ROUND 1 (12/4/26): OUR HALF OF NINE PERKS, THEN TWELVE, AND THE FIRST CARRIED PERK THAT BECAME A BUTTON

VAMILY rule 509(e)(f); PERKS 3 is the building lane for the perk tree only (CHARACTER keeps the looks). PERKS 2's NEXT, in order:
the carried ADDs first, the icon re-rimmed where an ADD makes a carried perk pressed, then the number-only perks each a job from the
bank (records/BOHEMIA_PERKS_EVERY_PERK_CHANGES_HOW_YOU_PLAY_12_2_26.md s6), Battle Brothers first, every felt number in the one table.
The implant perks wait on his D, E or F; the LOOK waits (default Y). Neither is touched.

HIS WORDS (12/3, on the tree card): 'lets try to see what sort of combination we can make. battle brothers has good pers too dont get
me wrong'. RULED 509(e): Battle Brothers' tree is the base; 'the 26 number-only perks each get a job'.

## 1. WHAT WAS BUILT, AND WHERE EACH LIVES (rule 495(e))

Battle Brothers' own half of each perk stays where it was read (PERKS 2 wired the missing ones). Ours sits on top, each in the fight's
owning function, each number its own row in records/target/bb/ours.json (perk_*, value, source, quote, why; TUNING's to tune). One new
block of functions under THE PERKS in slices/BOHEMIA_FIGHT.html's rules ('OUR HALF OF EVERY PERK'); no patch block, no hook.

| perk (ours / Battle Brothers') | Battle Brothers first (the library) | ours: the new thing it does | where | numbers (ours.json) |
|---|---|---|---|---|
| READS YOU / Fast Adaptation | +10 to hit a miss, reset on a hit (bb_all/0741) | the man he missed is the man he has read: his next blow at that same man costs 1 AP less, until one lands | skillAP(w, s, u, t) -> readCut; apply marks readOn; canStrike, strikeWhy, strike, canSweep, sweep pass the man | perk_reads_you.ap_cut 1 |
| KEEPS YOU OUT / Reach Advantage | +5 melee defence a two-hander hit, to 5 stacks (bb_all/1645); Repel 'pushes target one tile away... 10 Fatigue' (bb_all/1681); Knock Back 'except... rooted, immune, or blocked' (bb_all/1130) | his first two-hander hit of the turn drives the man a house back where pushTile finds room; a netted, pinned or IMMOVABLE man stays; +10 breath | keepOut, end of apply; beginTurn resets the count | perk_keeps_you_out: shoves_per_turn 1, target_fatigue 10 |
| DOOR MAN / Shield Expert | +25% on the shield (bb_all/1777) | the friend beside him, the door man nearer the shooter, takes the door's ranged defence (with the quarter and the wall in it) against that shot; Paolo 11/30, note 11: 'I can just have him right behind my other guy' | doorCover in chanceWith (the shot's reasons say 'door') | perk_door_man: friend_share 1, beside_tiles 1 |
| SEES IT COMING / Anticipation | +1 and 10% of base ranged defence a tile (bb_all/0117) | HE HITS THE DECK: a man he can see takes aim from 3 houses or more, he drops flat before it flies; flat, every shot from that far is 15 harder until his turn, which opens with 2 AP spent getting up | hitTheDeck in strike; flatCut in chanceWith; getUp in beginTurn | perk_sees_it_coming: from_tiles 3, hit_cut 15, rise_ap 2 |
| MACHETE WORK / Sword Mastery | a quarter less fatigue, Split and Swing +10 (bb_all/1913); Riposte '-10%... counterattack missed or blocked melee attacks' (bb_all/1696) | a blow at him from beside him that misses draws a free cut back, at Riposte's -10, once a round, the machete in his hand | cutBack, in riposte (the duelist's guard keeps its own) | perk_machete_work: cut_backs_per_round 1, hit_bonus -10 |
| CLEAVER WORK / Cleaver Mastery | bleeding 10 a stack (bb_all/0255) | a stack his cut opened bleeds double at the close of a turn in which the man walked (his own steps, never a shove): a heart working hard pumps more out of a cut | whipLanded marks the stack; bleedTick, walkedThisTurn | perk_cleaver_work.walk_mult 2 |
| RIFLE WORK / Crossbow and Firearms Mastery | +20% through armour, the handgonne's reload (bb_all/0460) | BRACED: in the cover his turn began in, not left, the rifle rests on it: 1 tile more range; the pistol's shot is PISTOL WORK's, never this | braced, inside rangeOf (the range card, the lit tiles and the brains all see it) | perk_rifle_work.braced_range_bonus 1 |
| SHAKES IT OFF / Resilient | a bad effect lasts 1 turn (bb_all/1684; PERKS 2's lasts) | once a fight, 1 AP as his turn opens throws off the worst thing on him: the net or the pin first, then the bleeding, the needle, the acid | shakeOff in beginTurn, before the needle's AP and the net's roll | perk_shakes_it_off: per_fight 1, ap_cost 1 |
| THE NAME THEY WHISPER / Fearsome | any blow that draws blood makes them check their nerve at 15% of his resolve, capped 20 (bb_all/0754) | A BUTTON: he says his name. 4 AP, 15 breath (Battle Brothers' Taunt's cost), once a turn: every man of theirs within 2 houses checks his nerve at Fearsome's own penalty. Theirs say it when 2 of his men would hear; AUTO never presses it for him (rule 180) | ACTIVE gains 'fearsome'; skillNums reads the row; canUse, useSkill, shoutHears, shout; aiLast for theirs | perk_the_name_they_whisper: skill_ap_cost 4, skill_fatigue_cost 15, range_tiles 2, theirs_shout_at 2 |

THE ENEMY CARRIES THEM TOO: ours.perk_builds deals Battle Brothers' builds to their men by weapon (the sledge build has KEEPS YOU OUT,
the rifle build READS YOU and SEES IT COMING, the pipe build DOOR MAN), so his men meet these jobs from the other side.

ON HIS PHONE (perk_translation.json, draft): the nine skins now say both halves in one line (all 92 characters or fewer, THE PERKS
FIT); each row carries 'job' (our half alone, the card's words) and 'job_by'. In the fight, the page's feed gets a line for each
(CUTS BACK, DRIVEN BACK, HITS THE DECK, gets up, SHAKES IT OFF, SAYS HIS NAME), with a coloured pop on the man; the fight writes no
words on the board (rule 67, rule 46f). The shout's button lights the men it reaches before it goes (selfMarks, one function for the
rally and the shout, where two copies of the rally's test stood).

## 2. THE RE-RIM (the carried perk that became a button)

THE NAME THEY WHISPER was a carried perk (gold rim); the shout makes it pressed. EVERY PERK A PICTURE holds the rim to the fight's
ACTIVE list, so the icon had to turn steel blue the same round. The icons are COOK's, made by the master rig (Blender Cycles) whose
runs live outside the repo. FOUND: the icon tool kept its own COPY of the ACTIVE list, which went stale the moment a perk moved.
FIXED AT THE ROOT (rule 495(b)): tools/bohemia_cook_the_fifty_perk_icons_10_26_26.py now reads ACTIVE from the fight, the same read
the picture gate makes, and has a --rerim mode: the plate is drawn in the tool, seeded by the perk's id, so every pixel the rig's
picture left bare is exactly the old plate; those take the new plate, the picture's pixels stay. Measured on the gas mask: 6,607 of
9,216 pixels new plate, 141 soft-edge pixels shifted. TWO FAULTS CAUGHT BY EYE AND FIXED BEFORE SHIPPING: a first cut tinted the
mask's black rubber blue (a dark picture pixel read as plate showing through), so only pixels touching bare plate shift; and the
mask's top over the rim came out a saturated blue, so no shift on the rim or the dots. EVERY PERK A PICTURE 5/0 (all 51 rims right).

## 3. THE GATE: NO PERK OFFERED DOES NOTHING grows N8 and N9 (32/0)

N8 OUR HALF, on the real fight page at his phone's profile, every number read off ours.json: a READS YOU 4 -> 3 AP on the man
missed (another man 4, no perk 4, after a hit 4); b KEEPS YOU OUT moved one house, +10 breath, once a turn, never a one-hander, the
perk or a netted man; c DOOR MAN 69 -> 44 with the door beside him off the line of fire, 0 for the man in front of the door; d SEES
IT COMING 60 -> 45 from 3 houses, no drop from 2, getting up 2 AP; e MACHETE WORK one cut back a round; f CLEAVER WORK 10 still, 20
walked, 10 shoved; g RIFLE WORK 7 -> 8 braced, 7 walked, 7 in the open; h SHAKES IT OFF the net off for 1 AP, once a fight; i THE
NAME THEY WHISPER a button, 2 heard, 4 AP spent, not twice. N9 the page says each over the man and lights the shout's men.

## 4. THE CARD (VOTE: perks3-our-half-12-4, a stand-in: it shows, it asks nothing)

records/target/perks3_our_half_12_4/our_half.webp, one picture (rule 512: the published site is already past its 900 MB cap on main, PAGES PUBLISH; the frames live only inside the sheet; tools/bohemia_perks3_our_half_card_12_4_26.js): the nine rows (the icon as it
ships, the name, the new thing, his phone's line) and THE REAL FIGHT ON HIS PHONE: the suburb board at 390 x 844, his man with the
Two-Handed Mallet beside a thug, then one KEEPS YOU OUT hit later the thug a house back (x 4 -> 5, +10 breath). The tool stages it on
the real page and refuses to write the card if the shove did not happen or the page threw.

## 5. NOT BUILT, SAID

- BOW WORK's 'quiet: a bow kill does not wake the next man': nothing in the fight sleeps on their side or hears a shot (the only
  sleepers are his men under the dart), so the job has nowhere to stand. It needs a job the fight has; next round.
- BUILT LIKE A DOOR (carry a downed friend): a man struck down has his fate rolled the moment he falls (fall: death or a long injury),
  so carrying him off changes nothing yet. LEAVES A MARK and HEADHUNTER wait on the dial (the important shot). SLEDGE WORK (break
  a door or a fence) and BOTTLE WORK (a bottle on a tile, the ground burns): the board's cover pieces are drawn once and never break,
  and a throw has no tile target. AXE WORK's split waits with shields that take no damage (COMBAT's, PERKS 2's WAITS).
- The 8 FOLDs (THREADS THE NEEDLE, SLIPPERY, FINISHER, NOTHING SCARES HIM, HARD HEAD, CARRIES THE WEIGHT, NO QUIT, BLOOD UP).
- SEES IT COMING's man is not DRAWN flat (the rig has no lying pose in the fight's sheets): the rules and the feed know it, the
  body does not. Routed to ANIMATION / CHARACTER.
- His AUTO never says THE NAME THEY WHISPER for him (rule 180: abilities are his); theirs do.

## 6. GATES (pre-push pass)

NO PERK OFFERED DOES NOTHING 32/0; EVERY PERK A PICTURE 5/0; THE PERKS ARE LIVE green; THE SHIELD COVERS THE MAN BEHIND green;
THE WHIP REACHES TWO TILES green; EVERY WEAPON HAS ITS RANGE BANDS green; THE PERKS FIT 10/0; DEMO BUILD 25/0; PAGES PUBLISH is RED ON MAIN (measured 12/4 with this build: 943,938,451 bytes against the 943,718,400 cap; this build adds 26 KB of published bytes, so main was about 194 KB over before it; ROUTED to PLUMBER under rule 512); the card is held to one picture at quality 60 (200 KB) and its first cut; THE TURN ENDS ITSELF green; WEAPON SHAPES green; ONE TAP TO
SEE ONE TAP TO DO green. Reds the same on main without this build (measured on main's tree): AUTO PLAYS SMART (H4 raiders walled 1),
THE HIT CHANCE LOOK (H4-H9 'covers bspeed'), THE NEW ENEMIES (old_order missing). THE FIGHT READS ONLY SOURCED NUMBERS stays at
main's 86 typed (none added); THE PATCH LAYERS at FIGHT 28/456/0 (none added). Full suite unmeasured since the suite line.

## 7. THE SAME ROUND, BUILD 12/4t: THREE MORE (twelve in all), EACH ON A MOVE THE FIGHT ALREADY HAS (rule 461(c): the next job in the same turn)

| perk (ours / Battle Brothers') | Battle Brothers first | ours | where | numbers |
|---|---|---|---|---|
| BOW WORK / Bow Mastery | +1 range and vision with a bow, a quarter less fatigue (bb_all/0272; PERKS 2 wired the range) | HIS ARROWS GO OVER HIS OWN MEN: a man of his side in the line of fire no longer blocks a bow's shot (the blocked line's -75 and its astray shot, rule 230); a wall and a man of theirs still do. Archers loose over their own front rank. The study's 'quiet' job had nothing to stand on (on their side nothing sleeps or hears a shot), so the bow got its other real knack, said in the row | arcsOver in chanceWith (coverCut and the astray shot follow) | perk_bow_work.arcs_over_his_men true |
| NOTHING SCARES HIM / Fortified Mind | +25% resolve (bb_all/0808); the Battle Standard: 'Allies at a range of 4 tiles or less receive 10% of the Resolve of the character holding this standard... up to a maximum of the standard bearer's Resolve' (bb_all/0214) | HE STEADIES THE MEN BESIDE HIM: every man of his within 1 house checks his nerve with a tenth of this man's resolve added (the study's FOLD under ON ME: the nerve he lends) | steadyBy in check, beside the standard's own | perk_nothing_scares_him: beside_tiles 1, pct_of_his 10 |
| SLIPPERY / Dodge | 15% of his initiative on his defences (bb_all/0652); Footwork: '...leave it without triggering opportunity attacks' (bb_all/0804) | HE SLIPS OUT: the first step of his turn out of their reach draws no free swing, Footwork's rule with no button, once (the study's FOLD under SIDESTEP) | slips, in moveTo's zone of control | perk_slippery.steps_per_turn 1 |

GATE N8j BOW WORK 22 -> 72 with his man in the line, a man of theirs there still blocks; N8k NOTHING SCARES HIM 0 -> 6 beside a
60-resolve man, 0 two houses off; N8l SLIPPERY on moveTo's real zone of control: without it the free swing comes, with it none and he
is out. NO PERK OFFERED DOES NOTHING 35/0; THE PERKS ARE LIVE 47/0; THE PERKS FIT 10/0; THE SHIELD COVERS THE MAN BEHIND 6/0; THE
WHIP REACHES TWO TILES 13/0; EVERY SHIELD WALLS 9/0; DEMO BUILD 25/0; none typed (86); patch layers unchanged. The card is the same
card, now TWELVE (one picture, 225 KB).

STILL ONLY A NUMBER (12): ADDs that need a mechanic first: BUILT LIKE A DOOR, LEAVES A MARK, HEADHUNTER, SLEDGE WORK, BOTTLE WORK, AXE
WORK (s5); FOLDs: THREADS THE NEEDLE, FINISHER, HARD HEAD, CARRIES THE WEIGHT, NO QUIT, BLOOD UP.

[bb Battle Brothers' half of every perk stays first; ours is what its own moves already do (Repel's push, Riposte's cut back, Taunt's
cost for a shout), given to the perk that was only a number]
[analog horror: the name they whisper is the one the radio still reads out at night, from a list nobody updated after the dollar died]
