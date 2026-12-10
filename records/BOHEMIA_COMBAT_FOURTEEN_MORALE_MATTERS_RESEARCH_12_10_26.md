# COMBAT FOURTEEN: MORALE MATTERS, AND HE SEES IT (the research first)

VAMILY rule 591 (Paolo 12/7: 'one thing I've noticed: morale does not matter in my game for some reason. I've never seen it impact
anything... Battle Brothers, they always put the morale, there's like six different ones, I think it's like three, one neutral,
three good, three bad or something... it's important, bro'). Rule 556 (research how awesome it can be before the build), rule 499(h)
(Battle Brothers first, then ours). Written before the first build commit. Session combat-fourteen.

## 1. MEASURED FIRST (rule 591(a)): it moves, he cannot see it

Probe: `node tools/bohemia_combat_fourteen_morale_probe_12_10_26.js --n 60` on main 5ec8b8e59, the tuning bench's own 60 fights
(companies of 3, 6 and 12, early to late, brigands, kids, machines, heavies; both sides on AUTO; the live fight's rules).

| | ours | theirs |
|---|---|---|
| men | 420 | 455 |
| men whose morale moved at least once | 244 (58%) | 301 (66%) |
| fell to Wavering / Breaking / Fleeing | 171 / 169 / 117 | 230 / 119 / 49 |
| rose to Confident | 99 | 103 |
| steps taken off Steady | 31% | 37% |
| rallied | 11 | 6 |

13 of 60 fights saw their whole side break at once. Of 2,387 landed hits, 1,002 were 15 health or more (Battle Brothers' struck check).

So the RULES are in: the fight has carried Battle Brothers' morale since the rebuild (six states, the x1.1 / x0.9 / x0.8 / x0.7
multipliers on skill and defence, checks on a big hit, a death, a man running, rally, the edge). It moves in two fights of three
for most men. HE NEVER SEES IT, and that is the bug:

1. A change of nerve draws a coloured ring on the ground for two beats (pop()) and puts its words in the fight's hidden log
   (rule 67: no combat log). No word on the screen, no sound but a two-note synth beep on Fleeing, no beat held (NOTE_BEATS
   morale: 0). At AUTO's speed it is gone before the eye lands.
2. FIGHT SCREEN 8 (12/6) added a small mark right of the bars (an arrow up, one or two arrows down, a white flag), shown only off
   Steady, five cells at the bars' own cell size, after the skull, the shield, the door and the tent. It is an arrow, not a face;
   nothing says what it means or why it changed.
3. There is no company MOOD at all (grep: no mood in engine/ for the crew). Every man starts every fight at Steady, so pay,
   wins, deaths and hunger never reach the fight.
4. Battle Brothers' own ENEMY SURROUNDS check (the wiki's row) was never built: being ganged up on shakes nobody.
5. His own triggers from 591(c) (the leader drops, outnumbered, a won duel, a big swing on three) are not there.

## 2. BATTLE BROTHERS FIRST (rule 499(h)): two layers, from the library

Source: reference/library/grok/wiki/PAGES_ALL.tar.gz (bb_all/1315_Mood.txt, 1316_Morale.txt, 1415_News and Dev Blogs.txt Dev
Blog #84 'Mood and Desertion', 1633/1634 Rally), and records/target/bb/rules.json morale (already parsed, every value quoted).

### 2a. MOOD, the man in the company: SEVEN steps, three good, one neutral, three bad (exactly what he remembered)

| step | range | what it does to the fight |
|---|---|---|
| Euphoric | 86-100% | 75% chance to start the fight Confident |
| Eager | 73-85% | 50% chance to start Confident |
| In Good Spirits | 58-72% | 25% chance to start Confident |
| Content | 43-57% | nothing; every day mood trends back here |
| Dissatisfied | 31-42% | can only have Steady morale or worse |
| Disgruntled | 16-30% | can only have Wavering or worse |
| Angry | 0-15% | can only have Breaking or worse; may desert |

What moves it (Mood page, Dev Blog #84): a battle won raises it; a comrade lost lowers it; dismissing men without pay lowers it;
an ambition completed raises it ('confidence in leadership'); not being paid and going to bed hungry lower it (more for a greedy or
gluttonous man, less for a spartan); sitting in reserve for ever can make a man feel useless; a round at the tavern raises it.
Every day it drifts back toward Content (faster for an optimist in a bad mood). It is 'at all times visible both in the roster view
and in detail as a status effect', and 'the last couple of mood changing events, positive or negative, are always listed when
hovering over the mood icon'. Angry men may desert, after time to react. Battle Brothers' own amounts per event live in its code,
not in the library: ours are drafts (section 4) for TUNING.

### 2b. MORALE, the man in the fight: SIX states (Unbreakable for the undead only)

Confident x1.1 melee/ranged skill and defence; Steady (the default, enemies start here); Wavering x0.9 (and resolve); Breaking
x0.8; Fleeing x0.7, cannot fight or use skills, runs from enemies, acts last, the player loses control; rallies on his own when
no enemy is next to him (+2 a round fleeing), or by Rally the Troops (Steady at most; Fleeing to Wavering).
A check: resolve is the chance, capped 95%, a pass or fail moves ONE step. Triggers: a hit of 15 health or more (-40 x missing
health), an ally dies (+20 - 0.035 x his XP value + distance^2.4), an ally flees (+30 ...), an enemy dies (positive: -30 + 0.04 x
XP - distance^3, the killer +15), ENEMY SURROUNDS (+50 - 0.1 x enemy XP, capped +10; only when the count of enemies next to him
passes its highest this turn), pushed into a surround (+40), at the map edge (straight to Breaking), allies adjacent +3 each on a
bad check, enemies adjacent -3 each. A brother's XP value is 100 + 30 x (level - 1): a veteran's death shakes more.
Shown: a status icon on the man (Confident's banner, Wavering's, Breaking's, Fleeing's), the morale bar on hover.

### 2c. WHAT MAKES IT GREAT, AND WHAT MAKES BAD VERSIONS BAD

Great in Battle Brothers: (1) the cascade: one man runs, the men beside him check, the line folds; both ways, so killing their
captain and two more can win the fight before the last man falls; (2) mood is the long game's reason to pay on time and keep the
men fed: the fight remembers how you treated them; (3) the icon is on the man, so the wavering enemy is the one you push.
Bad versions (and Battle Brothers' own weak spots, from his play and the forums he quotes): the checks are hidden ('They are not
shown in the combat log'), so a player feels a run of misses and never knows his man was Breaking; the x0.9 is too small to feel
without being told; a hover-only bar is invisible on a phone. Total War and Darkest Dungeon (games that do this loudly) say it at
the moment it happens: a shout, a shake, a word, the face; we take that loudness, not their parts.

## 3. ONE FINDING THAT PROVES US WRONG

We built Battle Brothers' rules faithfully and still failed his test, because Battle Brothers itself hides the roll. The rules were
never the problem; the SHOWING was. Measured: 117 times in 60 fights one of his men broke and ran, and the only sign was a ring on
the ground for two beats. The fix is mostly on the glass, with the few rules Battle Brothers has that we skipped (surround, mood)
and his own named moments.

## 4. THE DESIGN (ours, Battle Brothers first, then his words)

WHAT HE SEES, MINUTE BY MINUTE:

- The fight opens. Over every man, his side and theirs, a small FACE sits right of his bars, the colour of his nerve: a grin
  (green, Confident), a flat mouth (bone, Steady, dim so it is quiet), a crooked mouth (amber, Wavering), a frown with a drop of
  sweat (orange, Breaking, it pulses on the beat), a screaming mouth on red (Fleeing). Seven cells a side, his bars' own cell size.
  A man who walked in happy starts with the grin; an angry one starts with the frown.
- A man of his takes a 30-point hit and his face goes amber: the face snaps on the beat, and a short word rides over him for a
  beat and a half, plain words: 'WAVERING'. Holding him (the card), the line under his name says why: 'Wavering: saw RAUL go
  down. -10% to hit and to dodge.'
- His man breaks: the glass shakes (the hit's own shake, medium), HIS WILL GOES plays (his approved sound for 'a shooter becomes a
  person running'), 'BREAKING' over him, the face pulses; at Fleeing the man runs for the edge, the player loses him (Battle
  Brothers), AUTO too (rule 516).
- Their captain drops: every man of theirs checks harder, every man of his takes heart; their faces go amber in a ripple across
  their line, and when they all break the fight's own 'spare them or run them down' (rule 198(h)) arrives early: fights stay short.
- His claymore catches three men in one swing: the swinger and the men near him take heart; grins appear.
- After the fight, on the crew screen, a small face by every man's name: his mood, one of seven, the step named on hold with the
  last two things that moved it ('Eager: won at the rail yard; paid on time').

THE RULES (fight):
1. Battle Brothers' checks stay exactly as built (rules.json morale), plus its missing ENEMY SURROUNDS: when a man of the other
   side steps next to him and the count of enemies next to him passes the highest it has been this round (two or more), he checks
   at min(+10, 50 - 0.1 x that enemy's XP value).
2. OURS (591(c), every number in ours.json morale_moves, TUNING's): THE LEADER DROPS (their champion, captain or boss, or his own
   main man) is a harder check for his side (-15 on top of Battle Brothers' death check) and a lift for the other (+15);
   OUTNUMBERED: when the other side's standing men first reach twice his side's, each of his side checks once (+10); A WON DUEL: a
   kill where the killer and the dead man stood alone together (no other enemy next to the killer, no other friend next to the
   dead man) gives the killer +15 more; THE BIG SWING ON THREE: a sweep that lands on three or more lifts the swinger (+20) and his
   men within three tiles (+20 - 10 a tile).
3. The multipliers stay Battle Brothers' (x1.1 / x0.9 / x0.8 / x0.7), and now they are TOLD: the card's line says the number.
4. ENEMIES HAVE IT TOO (they do): their faces show, the leader's fall ripples, the whole line can break.

THE MOOD (company):
5. Every man of his carries a mood 0 to 100 (starts Content, 50). Seven steps, Battle Brothers' ranges and words (our plain
   names on hold: 'Euphoric', 'Eager', 'In good spirits', 'Content', 'Dissatisfied', 'Disgruntled', 'Angry').
6. The fight reads it: Euphoric 75%, Eager 50%, Good Spirits 25% to start Confident; Dissatisfied tops at Steady, Disgruntled at
   Wavering (starts Wavering), Angry at Breaking (starts Breaking). Battle Brothers' numbers exactly.
7. What moves it (drafts, ours.json morale_moves.mood, TUNING's): a fight won +8 (+4 more if he killed), a fight lost or fled -8,
   a brother killed in the fight -10 to every man who stood in it (-5 to the men in camp), he broke or fled in the fight -4, hurt
   (an injury that stays) -5, a night paid +1, a night unpaid -6, a night hungry -5 (three broke nights take a Content man to Disgruntled), a full chest (rule 590's steps) +1 a night;
   every night it drifts 10% of the way back to 50.
8. Shown: a face by his name on the crew screen, the step and the last two reasons on hold.

GATE: THE NERVE MATTERS (gates/the_nerve_matters_gate.js): every man wears a face over him in a real fight (both sides, every
state drawn); a change of nerve carries its why and the card says it; one of his men breaking shakes the glass and asks HIS WILL
GOES; the surround check fires when two step next to a man; their leader's fall lifts his men more than a nobody's; a sweep on
three lifts the swinger; mood sets the start (Euphoric starts Confident about 75%, Angry never above Breaking); after a fight won
every survivor's mood rose; the probe's counts after the build.

[bb] Battle Brothers' morale is two layers, seven moods over six fight states; the roll is hidden and the icon is on the man.
[analog horror] the face is a tape's test card face: four colours, seven cells, a mouth that warps as the signal goes.

## 5. BUILT (BUILD 12/10c - MORALE MATTERS, AND YOU SEE IT), AND MEASURED AFTER

The same 60 fights (`node tools/bohemia_combat_fourteen_morale_probe_12_10_26.js --n 60`; before records/BOHEMIA_COMBAT_FOURTEEN_MORALE_BEFORE_12_10_26.json,
after records/BOHEMIA_COMBAT_FOURTEEN_MORALE_AFTER_12_10_26.json):

| | before | after |
|---|---|---|
| fights where their whole side broke | 13 of 60 | 27 of 60 |
| rounds from their break to the end | - | 0.6 |
| won | 43 | 42 (the same within the dice) |
| rounds a fight | 8.3 | 8.9 |
| his men whose nerve moved | 244 of 420 | 273 of 420 |
| a change with no cause on it | every one | none |

The causes after (his side / theirs): a big hit 89 / 229, a friend down 156 / 132, a friend running 103 / 32, SURROUNDED 169 / 82
(Battle Brothers' row, new), outnumbered 37 / 33, a kill 45 / 31, seeing a kill 64 / 86, their leader down 7 / 15, a won duel 8 / 8,
the edge 123. His men break more too (Fleeing 117 -> 216): being surrounded now counts, as in Battle Brothers.

MOOD SETS THE START (the same first 30 fights): every man Euphoric: 156 of 210 start Confident (74%, Battle Brothers' 75%); every man
Angry: all 210 start Breaking, the company wins 16 of 30 against 23 at Content and the fights run 11.1 rounds against 8.2.

WHAT HE SEES (pictures, real fight page): records/combat14/COMBAT14_THE_FACES_LAPTOP_12_10.webp (a face over every man, both sides, every
state), COMBAT14_THE_FACES_PHONE_12_10.webp (the whole fight framed on a phone: the faces never under 14 pixels),
COMBAT14_HIS_MAN_BREAKS_LAPTOP_12_10.webp (BREAKING over him, his face twice the size for a beat, the glass shakes, HIS WILL GOES),
COMBAT14_THE_CARD_ON_HOLD_PHONE_12_10.webp ('Nerve [face] BREAKING: ... -20% to hit and dodge').

WHERE IT LIVES: slices/BOHEMIA_FIGHT.html __THE_NERVE_MATTERS__ (the rules: NERVE_WHY, nerveSet, leaderOf, wonDuel, surroundCheck,
outnumberCheck, sweepHeart, moodOn; the glass: NERVE_MARK faces, nerveTag, nerveLine on the hold card, the break's shake and sound);
engine/bohemia_mood.js (the company's mood); the shell hands it in (nfOpts) and moves it after a fight (nfOverIn); the map's night
(crewBillNight) moves it; the crew screen's cells and card and the phone's CREW show it; NEW GAME clears it. Every number:
records/target/bb/ours.json morale_moves.

GATES: THE NERVE MATTERS 10/0 (new); A MAN'S NERVE OVER HIM 7/0 (re-aimed: a Steady man wears the quiet face, rule 591 newest);
AUTO KILLS ONE AT A TIME 12/0; EVERY MAN ACTS ON AUTO 22/0; THE BIG SWING 19/0; AUTO KNOWS ITS MAN 11/0; DEMO BUILD 25/0;
PAGES PUBLISH 31/0.

NOT DONE, NAMED: (1) desertion at Angry (Battle Brothers' own end of the mood) is not built: an angry man stays; CAMP's or PEOPLE's
call with words. (2) The full chest (rule 590) lifts mood only when ECONOMY hands window.__CHEST_STEP() on the map; until then it is
0. (3) Dismissing a man unpaid does not yet sour the rest (Battle Brothers does); a line for the crew screen's DISMISS. (4) Traits
(Brave, Craven, Optimist...) do not move morale or mood yet: no sourced trait table in the repo. (5) His Lone Wolf alone against
seven checks OUTNUMBERED once at the start (+10): TUNING may want the lone wolf's own number.
