# ARENA THREE -- THE PIT STANDS ON ITS OWN GROUND, AND THE CROWD WATCHES THE FIGHT (VAMILY rule 548, Paolo 12/6)
# The research and the cooked design, written BEFORE the first build commit (rule 556). Both builds cite this file.

His words (12/6, his screenshot records/paolo_screens/BOHEMIA_PAOLO_THE_PIT_SITS_ON_A_CAR_12_6_26.jpg): 'Do you see how like the
pool arena is like overlapping on top of a car? It's so fucking strange. And then when I'm in the arena, like that's what Battle
Brothers did with its arena. Like there were people on the outskirts like watching. Like what the fuck, bro?'

## 1. MEASURED BEFORE (this round, on main 8989e679e)

THE PIT ON THE TOWN (548a). The pit is a transparent picture (slices/arena/pit_day.webp, 408 x 330 px at the towns' 42.9 px a metre)
that the town screen lays over the Mob's rendered picture at a point written BY HAND per picture (slices/arena/arena_town.json,
'measured by laying the pit on the picture'). Nothing about the picture's own pieces was ever asked. Laid on each of the Mob's four
pictures and checked against that picture's own piece list (COOK's plan, records/target/cook_town_screens/cook8/tall/*.json, and the
walk blocks in settlement_walk.json):
- upright, phone right (his screenshot): the pit covers the teal car (wreck, [169,1396,254,1608]), the yard's dummies (yard_train,
  [431,1350,578,1524]) and a bench (fill_bench, [289,1457,376,1511]). The car pokes out under its left side.
- upright plain and phone left: the same three, shifted.
- wide: the pit covers the car parked in the drained plaza, a second car pokes out under its front, its poles touch the stall's stools.
- A search of every 8 px over each shipped picture for ground the pit's 408 x 330 could stand on with nothing under it: wide 4,431
  spots (the opened sides), every upright 0. The uprights are packed; no place exists for it in the pictures as they are drawn.
So the cause is at the root: THE PIT WAS NEVER PART OF THE TOWN'S PLAN. COOK's plan places every building, the kennel and the yard
(tools/bohemia_cook8_the_shops_read_12_4_26.py place_extras: the best free spot past every walk check, the phone's two corners and
every tap, scenery it stands in place of named and taken away) and renders the town from it. The pit was pasted on after.

THE PIT'S FIGHT (548b). Driven in the demo this round (the Mob's town, the pit, three men, FIGHT, auto to the end): the crowd is
HEARD (12 reactions in one fight: 9 gasps at misses, a boo when the bull ran, a cheer at the kill, the long cheer at the win; real
voices through the Mob's PA, slices/bohemia_arena_crowd.js) but NOT SEEN: the people round the pool are painted into the board's
render at the world's metre (1.7 m people beside men drawn two tiles tall), about a tenth of a fighter's height, still, and they
never react. On his phone they read as grass.

## 2. HOW BATTLE BROTHERS DOES IT (first, rule 499(h))

- THE ARENA IS A BUILDING OF THE TOWN (reference/library/grok/wiki/pages/0131_Arena.txt, 'Category: Settlement Buildings'; the
  BB-way settlement screen, GROK_SETTLEMENT_SCREEN_BB_WAY_2026_10_24.md): the town screen is one composed picture where every building
  has its own slot; the arena is one of those slots, drawn in with the town, never pasted over another building or a cart.
- THE FIGHT IS SMALL AND WATCHED: 'a smaller map than regular battles and in front of cheering spectators. Your every move is
  commented with cheers and boos; missed that attack with a 95% chance to hit? People will gasp alongside you. Killed that beast
  with one swift stroke? People will cheer and applaud. Flee from your opponents? People will boo, because they paid for a match to
  the death and expect you to die proper bloody' (Dev Blog 142, quoted in records/BOHEMIA_ARENA_HOW_BATTLE_BROTHERS_DOES_IT_11_3_26.md
  section 4). The spectators stand at the arena's edge, outside the ground you fight on; they never block a tile.
- WHAT MAKES IT GREAT: the crowd answers YOUR moment, not every swing; it is on your side and against you at once (it wants blood,
  yours or theirs); you hear it AND you see it, so a kill feels public.

## 3. THE REAL WORLD

- A real site plan gives every structure its own footprint with clearance round it (setbacks, fire lanes, a pool deck kept clear
  of parking): a drained resort pool used as a pit would have its deck, and the cars would be parked off it or pushed off it.
- Real fight crowds (boxing, MMA, the cage, the street fight, the cock pit): the roar is loudest at a knockdown or a finish; the
  'ooh' comes at a near miss (a big swing that does not land); boos and slow claps come at stalling (MMA referees stand fighters up
  after about ten to twenty seconds of nothing; a boxing crowd boos the clinch). The crowd turns its heads with the action. In an
  underground fight they stand right at the edge, packed, some on chairs to see, and they throw things in (cups, cans, paper).
- Cheap crowds that read: a crowd made of a few still people who each move on their own offset (no two in step) and all react
  TOGETHER at the moment, reads as alive; a crowd in lockstep reads as a machine; a crowd that never moves reads as scenery.

## 4. THE COOKED DESIGN (what he sees, hears and does)

### (a) THE PIT ON ITS OWN GROUND
- The pit becomes a PLACE OF THE TOWN'S PLAN, the way the kennel and the yard are: COOK's place_extras finds it the best free spot
  in each layout (wide, upright plain, phone right, phone left), past every walk check, never under the phone, never on a tap or
  in front of a shop's door; scenery under it (the wrecked cars, a dumpster, a jersey barrier) goes; the yard and the kennel find
  their spots after it. Its size is the pit's own picture (slices/arena/pit.json, its ground in metres), one place.
- The Mob's four pictures are rendered again from that plan (same seed, same light, same night), so the pit's ground is clear
  in the picture itself: no car under it, nothing poking out.
- The pit's place on each picture is WRITTEN BY THE PLAN into the town's own record (settlement_ground.json, the composition's
  box 'arena'), never measured by eye; the town screen reads it from there. arena_town.json keeps only which town has the pit.
- WHAT HE SEES: the Mob's town, upright or sideways, the drained pool on its own clear deck of concrete; the car is gone or parked
  elsewhere; nothing under it, nothing poking out.
- THE GATE (every town, every layout): no two pieces of a town's picture sit on each other: every piece's ground (its drawn box
  less its height) is checked against every other piece's in every composition's plan, and every piece the screen lays over a
  picture (the pit) is checked against the whole drawn box of every piece of that picture. A piece that is part of another
  (a sign on a wall, a prop at a shop's front, a marquee on its casino) is named once in the gate as belonging to its building.

### (b) THE CROWD WATCHES THE FIGHT
- WHO: the town's own people (REUSE-FIRST): the same hand the town deals (BohemiaRigBodies.cast with the town's own seed, the
  town's name from arena_town.json), each in his own standing render (the 6 KB stills the town draws, eight facings), never one of
  your men. About two dozen: a front row and a back row along the north deck behind the velvet ropes (faces to the camera, the
  best read), a few at the west steps and the east ramp, one or two at each south corner. Gaps where nobody comes any more (the
  Mob's duct tape: a small crowd). They stand OUTSIDE the pool, never on a tile; nobody stands on anybody.
- SIZE: the fight's own man size (THE GROUND MAY ZOOM, THE PERSON MAY NOT): they are as tall as the fighters.
- ALIVE BETWEEN MOMENTS: each breathes and shifts his weight on his own offset; each turns his head toward the action (the man whose
  turn it is), one eighth of a turn a beat at most, never a spin.
- THE MOMENTS, ON THE BEAT (120 BPM), driven by the same decision that plays the sound (the shell's crowd: one brain; the fight
  draws its bodies), so what he sees is always what he hears:
    ROAR (a kill, a man of theirs struck down, a big hit of yours): the crowd jumps on the beat for four beats, the near ones
      highest; a few throw things in (casino chips and paper, the Mob's house) that arc onto the pool's edge and lie there.
    THE LONG ROAR (the win): eight beats of it, more thrown.
    GASP (your miss, your man down): everybody jolts up at once and freezes, no breathing, for two beats, then settles.
    BOOS (a man runs; the loss; AND NOW WHEN IT DRAGS: a whole round passes after the first blow with no blood at all): they
      sway side to side on the beat and stamp, four beats; the boo comes through the PA (the sound SOUNDS' chain already made).
- NEVER: a word box, a popup or a number (nothing pops up); never in the first second; never booing while he is still choosing
  (the drag is counted in rounds, not seconds).
- CHEAP (rule 512): only in the pit (the two small scripts load when a pit fight starts, never in any other fight); two dozen small
  stills (about 40 KB each held), one draw each a frame, no new sound files, no new picture files.
- NIGHT: the same night tint the fighters get.

## 5. WHAT BAD VERSIONS DO, AND WHY THIS ONE DOES NOT
- A fix that slides the pit by eye to where the car is not: breaks again the next time COOK re-lays the town. The plan owns it.
- A crowd of 300 tiny figures: noise, and a frame cost. Two dozen at the fighters' size read as people.
- A crowd that reacts to every swing: tiring; BB's crowd answers moments. Ours keeps the brain's own gaps (a cheer not twice in
  1.4 s, a gasp not twice in 0.9 s, a boo not twice in 1.5 s).
- A crowd in front of the pool hiding the bottom row: they stand only where they hide no tile.

[bb Battle Brothers' arena is a town building drawn into the town and a small fight in front of a crowd that answers your moment]
[analog horror: a drained resort pool with a crowd that turns its heads all together toward the man who is about to die]

## 6. AS BUILT (12/6, the two builds)

### (b) the crowd, BUILD 12/6zzn (346a4be05)
As designed. 25 people (19 to 20 on the glass on his phone), at manH exactly (measured 60.8 to 77.7 css px, equal to the fighters').
The module loads only from the pit's own board setup (arenaPit), so no other fight loads a byte; the play loop's 'arena_ran' line
moved into it (it reads the fight's log), so the fight page's hook lines stayed at 457. A word that arrives before the crowd has
finished loading waits and plays (THE ARENA H2 caught the first two words of a fight being dropped).

### (a) the pit's ground: what the plan had to give
- THE PIT'S PICTURE WAS TIGHTENED TO ITS DECK: 9.5 m with a broken deck chunk lying past its left edge, 9.1 m now (x -4.4..4.7);
  the picture is solid to its edges, so the reserve is the whole picture and nothing less.
- SIDEWAYS: the search finds the pit (10.6, 13.0) in place of one jersey barrier; the yard, found after it, moves to (22.1, 13.5) in
  place of the two parked cars and two barriers (the cars go, as he said).
- UPRIGHT: no 9-metre pool fits between the phone's two corners (the pad is 410 of 1024 px each side below 1262), so the pit stands in
  the corner each drawing's phone leaves open, the way ARENA placed it 11/3: 'arena_l' (18.27, 5.75) in place of the car, for the
  phone on the right and the plain drawing; 'arena_r' (32.47, 5.75) in place of the motel pylon and the other car, for the phone on
  the left (the pylon was already cleared from the phone-right drawing, so upright it was only ever seen with the phone on the left).
  The yard keeps the strip COOK NINE gave it (28.17, 10.0, found first upright); the fountain is untouched; the second drum fire is
  gone from the Mob's upright (it stood on the only ground the right-hand pit can take, and a fire carries its light, so it could not
  simply be hidden).
- COOK's search learned three things, each the place's own, the kennel's and the yard's results unchanged: a place's margin is its
  own (the pit has none: its picture is its ground), its step is finer when it has no margin, and a sided place keeps off only the
  phone's corner of its own drawing (the composer's both-corners tap line does not apply to it).

### FOR COOK: real crossings the gate froze (records/target/town_pieces_frozen.json, 297 pairs in 56 layouts, most are overhangs)
The ones that look real from the boxes: Remnants wide 'cage' over 'stall' (344 px); Homeless wide 'culvert' through the clinic and
three tarps; Trades 'crane' over a tent (259 px) and over the heap; Anarchists the stage on two wrecks; Reds upright 'cashing' on a
patrol (134 px); Custom the garage on a wreck (217 px). They are frozen (a layout may lose them, never gain one); they are COOK's to clear.
