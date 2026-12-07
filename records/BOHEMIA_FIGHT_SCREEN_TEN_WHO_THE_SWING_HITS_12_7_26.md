# FIGHT SCREEN TEN: BEFORE A BIG SWING, HE SEES EXACTLY WHO IT HITS (12/7/26)

VAMILY rule 573 (Paolo 12/7: 'when I got this Claymore, I'm not very sure, when I do the swing, what I'm about to hit, bro.
You need to make that fucking clear'). Ask row 999. Research first (rule 556), then the build, then the gate on the real glass
(rule 573(c)) and real pictures (rule 565(d)). This record is committed BEFORE the build commit that cites it.

## 1. BATTLE BROTHERS FIRST (rule 499(h))

READ, not recalled, in the Legends copy of the game's scripts (github.com/Battle-Brothers-Legends/Legends-public at
e340a50bf385206a2225444910e8932feb780c3e, scripts/skills/actives/legend_double_swing_skill.nut, the vanilla Swing pattern with
two hands):

- A skill that hits more than one tile carries TWO functions. `onUse(_user, _targetTile)` is what it strikes: the target tile,
  then the next tile each way round the striker (`dir + 1`, `dir - 1` on the hex ring), each only if an actor stands there, is
  attackable and within one level of height. `onTargetSelected(_targetTile)` is what it LIGHTS: the same three tiles, each with
  `Tactical.getHighlighter().addOverlayIcon(Const.Tactical.Settings.AreaOfEffectIcon, tile, ...)`, whether a man stands there or
  not. It runs the moment a target is selected under the cursor, before the click that commits.
- So in Battle Brothers the whole shape lights as he aims, empty tiles too, and it moves with the cursor.
- ITS OWN TRAP: the two are separate copies of one tile walk (onUse adds the 'is someone there' checks, onTargetSelected does not).
  A mod that changes one and not the other lights tiles the blow never strikes. The job says 'read the tiles from the same code
  that resolves the swing, never a second copy': ours already has one (FIGHT.shapeTiles, which FIGHT.sweep strikes through
  FIGHT.shapeFoes); the drawing reads exactly that.
- THE CHANCE: the hover card of the man under the cursor says the chance to hit and its reasons (the skill's hit factors;
  `getHitFactors` lives in skills/skill.nut, found in the Legends copy by code search, mod_legends/hooks/skills/skill.nut). Only the
  man under the cursor gets the number; the others caught carry only the area icon. Rule 573(b) asks for more than that: every
  man caught carries his own chance. Ours already works each one out (FIGHT.hitChance per man, the hurt tags of rule 312).
- FRIENDS: vanilla Swing and Round Swing strike anyone attackable in the shape, friend or foe (onUse checks isAttackable, never
  the side). OURS IS FOE ONLY (rule 117, records/target/bb/weapon_shapes.json _rule.foe_only: 'a friend in the shape is passed
  over'). So the honest mark on his own man is that he is SAFE, never a fake danger (rule 565(d): nothing claimed that is not
  so). The mark reads the resolver: if a later ruling turns friendly fire on, FIGHT.shapeFoes carries the friend and his mark
  becomes his chance, in the warning red, with no change to the drawing.
- Recalled, not read (the vanilla tactical screen is compiled): with an attack skill picked, the walk's lit tiles give way to the
  skill's own; the screen shows one thing at a time.

## 2. WHAT OURS DID BEFORE (read in slices/BOHEMIA_FIGHT.html at main 95e3c0d6c)

1. SWING PICKED, NOT AIMED: the board lit the UNION of every aim he could take: every tile any one of his possible swings would
   reach, at once. A swing strikes three tiles; the picture showed every tile of every possible swing. That is the 'not very
   sure what I'm about to hit': the picture showed tiles no one swing strikes together.
2. ON A LAPTOP THE MOUSE DID NOTHING with the swing picked: the hover code returned at once on a picked sweep (hoverAt: 'UI.sweep'
   sends it to hoverBuilding). Only a click on a man showed that one swing; the next click swung.
3. THE COLOUR: the lit tiles were the walk's own lift (rgb 16,16,16 added: +16 on each channel, a step brighter, nearly invisible
   on sand) with a rust outline #c48454. The SAME rust is on the corners of every man he can hit, and the enemy's zone hatch is
   rust too. Nothing on the board said 'these, and only these'.
4. A FRIEND in the shape: dim chalk corners (#b8a886), no word.
5. The men caught: a hurt tag (chance and what one blow takes), faint (62%) until he aimed.

## 3. THE DESIGN (what he sees and does)

- He taps SWING (or SPLIT, ROUND SWING, SHATTER, THRESH, REAP: any skill with a shape). AT ONCE it is aimed at the man where it
  catches the most of theirs (a tie: the best chance first; the man he had picked, if he had one and it reaches him). Nothing waits.
- ONE CLEAR COLOUR: every tile that swing strikes is filled in THE STANDARD's danger red (--u-bad, slices/bohemia_ui_standard.css,
  rule 565: 'a danger'), with one unbroken outline in the same red round the whole shape. Nothing else on the board is that colour
  while he aims.
- EVERY MAN OF THEIRS ON IT: bright chalk corners on his tile and his tag: his chance and what one blow takes (64% -12). The man
  it is aimed at carries the same on the receipt over him (SWING 64% -12, row 797's one tag a man).
- HIS OWN MAN ON IT: teal corners (the board's 'yours' mark) and a plain SAFE tag on chalk paper.
- AS HE AIMS: the mouse over another man in reach turns the swing on him (hover to see, click to do, rule 164 item 16); a finger
  taps another man to turn it (one tap to see). The lit man clicked or tapped swings. The big button reads SWING and the chance.
- While a swing is aimed the 'you can hit him' corners on men outside it are not drawn, and the walk's ground labels step aside:
  one thing on the board at a time (Battle Brothers' own, recalled).
- No man in reach: nothing is lit and the line says so.

## 4. THE GATE (rule 573(c))

On the real fight page, his phone (390 x 844, touch) and a cheap laptop (1366 x 768, mouse): the claymore (greatsword: SPLIT a line
of two, SWING an arc of three) and the fire axe (greataxe: ROUND SWING, the three in front, rule 333), three of theirs and one of
his own placed round him. With each swing picked: the tiles the page lit (UI.shapeLit) equal FIGHT.shapeTiles for that aim and
skill, tile for tile; the men tagged with a chance equal FIGHT.shapeFoes; his own man in the shape carries SAFE; and ON THE PIXELS
every lit tile turned red against the same frame unarmed while no tile outside it did. The mouse moved onto another man turns it
(laptop); a tap on another man turns it (phone); the lit man pressed swings and exactly the men tagged are struck. A planted
fault (a lit tile the swing does not strike) must go red. Pictures at both sizes in records/fight_screen_ten_12_7/.

[bb Battle Brothers lights the swing's tiles with its area icon the moment a target is under the cursor, from a second copy of
the tile walk; ours lights them from the one the swing strikes through, and tags every man caught with his chance, where Battle
Brothers numbers only the man under the cursor]
[analog horror: the strike zone is one flat red laid on the ground like a warning slide on an old broadcast; no glow, no
animation, it just sits there until he swings]
