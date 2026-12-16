# CREW TWO, BUILD THREE: THE CAMP IS THE BLACK BALL (12/16/26)

VAMILY rule 670(a)(e), amends 468 (THE STAFF FIGHT TOO); ask rows 1312, 1313. Paolo 12/16: 'you made it so the retinue people are part
of the crew that can still get attacked in combat and I don't really like that' and, minutes later: 'I'm down to see them there... it's
like Pool like for you to win like you gotta hit that black ball into the hole... they're not able to be attacked maybe until everyone
else is killed and maybe that it works the other way around too when we have to attack caravans'.

## 1. BATTLE BROTHERS FIRST, THEN HIS POOL
Battle Brothers' followers are their own slots: never on the battlefield, never in the roster's count. His ruling keeps them ON the board
(he wants to see them) and makes them the black ball: nobody can touch them while a fighter of their side still stands. Battle Brothers'
caravans have drivers and traders who do not fight (the escort contracts); ours are the same rule from the other side.

## 2. MEASURED BEFORE (his late save, the recruiter and the cook hired)
- The fight's cap took the camp FIRST: 14 fighters and 3 camp under a cap of 12 stood 9 fighters (the old S1a). His recruiter cost him a
  fighter in every road fight.
- The hall counted the camp in the company (`companyNow` all = fighters + staff), so a full camp shut HIRE ('I couldn't hire anyone
  else'), and a full company shut TAKE ON.
- The crew screen's title counted the camp in YOUR COMPANY n / cap.
- Theirs went for his camp by its pull (ai.json camp_pull) and raided it from behind; nothing stopped a blow on the camp.

## 3. BUILT
- ONE RULE, `blackBall(t)` in slices/BOHEMIA_FIGHT.html (__THE_CAMP_IS_THE_BLACK_BALL__): a non-fighter (his camp `u.staff`; theirs
  `u.nonFighter`) cannot be struck, shot, swept, caught in a blow's shape or free-swung while any fighter of his side is on the board (a
  cutout is not a fighter). Read by `canStrike`, `strikeWhy` (the reason 'black', said on a tap: "THE TRADER doesn't fight. Put the ones
  who do down first."), `canSweep`, `shapeFoes`, `zocOn`, and the brain's own lists (where to walk, whether a foe is in reach, which
  tiles to strike from), so neither AUTO nor theirs ever picks one. The board is scanned only when the target IS a non-fighter and stops
  at the first fighter standing: no cost to the phone's frame.
- THE CAP: the camp stands behind the line ON TOP of the cap; his fighters fill the whole cap again (12 fighters + the camp).
- THE COUNT: the hall's company is his fighters only (HIRE shuts at the roster cap of fighters), TAKE ON is never shut by a full company
  (the fire's places are the camp's own, Renown's slots), the crew screen's title says the camp beside the count, never in it. The camp's
  'take' line: 'Stands behind your line in a fight. Nobody touches your camp while one of your fighters still stands.'
- THE OTHER WAY ROUND: a caravan he runs down on the map (the party's agenda caravan, handed as party.caravan) brings THE DRIVER and THE
  TRADER; a camp of theirs a job sends him to (why contract:camp) brings THE COOK; a beast pack or a machine pack brings nobody. Each is
  one of THEIR people (the band's own look pool), a box cutter, his camp's numbers, Wavering, standing still behind their line with the
  camp's own brain. Numbers and names: records/target/bb/ours.json black_ball (draft:true).
- 471 stands: the camp still pushes the cart on the map.
- FOUND ON THE WAY: (1) my own slip from build 1: the camp engine's built-in copy of the camp's words (engine/bohemia_camp.js
  __STAFF_RULES__) was not refreshed with the let-go words; refreshed (THE STAFF FIGHT TOO S9a). (2) FIGHT ENGINE ONE's speed build read
  `window.__GARBAGE_BACK` unguarded inside the fight's rules (`byId`), which threw in every headless fight gate; guarded with
  `typeof window`, their switch unchanged. Ask row filed.

## 4. PROVED
- gates/the_camp_is_the_black_ball_gate.js (THE CAMP IS THE BLACK BALL), headless on the fight's own rules: B1 the cap (12 fighters + 3
  camp, 2 waiting), B2 behind the line, B3 no blow / shot / sweep / ring on his cook while a fighter stands (reason 'black'), B4 the ball
  goes in once his fighters are down, B5 30 AUTO fights: 0 blows of theirs on his camp while a fighter stood, B6 a caravan's driver and
  trader (their people, Wavering, behind their line), a camp's cook, a beast pack none, B7 30 AUTO caravan fights: 0 blows of his on their
  non-fighters while a fighter of theirs stood, and they are struck after, B8 every caravan fight ends with them out. PLANTED: P1
  __PLANT_BLACK_BALL_OFF (B3 and B5 red: 19 guarded blows on his camp in 8 fights), P2 __PLANT_CAMP_TAKES_THE_CAP (B1 red: 9 fighters).
- RE-AIMED to rule 670 (never deleted): THE STAFF FIGHT TOO S1a, S1b (the cap), S5 (the pull never beats the black ball, counted blow by
  blow), S8b, S8c (the count), S10a, S10b (a full company with its camp wins as without it; the camp dies only in a lost fight), S12d (no
  more blows than a fighter would take), its S12 control patch and its plant (now the old rule).
- LIVE from his late save on the demo (the recruiter and the cook hired, a road fight off the town): 12 fighters stand, the camp's two
  one column behind the line, a blow of theirs on the cook refused with the reason 'black'; on AUTO the camp's health untouched while his
  line held. Pictures looked at: the line-up upright.
- PHONE (rule 668, tools/bohemia_coordinator_phone_fps.js, his late save, CPU x4, pixel ratio 3; four runs each, two of them interleaved
  with only the fight file swapped): FIGHT on AUTO before 11.4, 10.2, 9.5, 6.9 fps (mean 9.5; worst frames 250 to 418 ms), after 9.6,
  6.7, 8.4, 9.6 (mean 8.6; worst 271 to 425 ms). The spread on this box (6.7 to 11.4 either way; the untouched map moved 10.5 to 24.8)
  is wider than the gap. MY RULE COSTS NOTHING PER STEP: the fight's brain headless on the same 40 fights and the same men, the rule on
  and off, 5.5 / 5.4 against 6.5 / 4.9 ms a step (noise). What is new on the board is the ruling itself: his road fight stands 12
  fighters plus his camp where it stood 10 plus the camp (25 men against 23), FIGHT ENGINE ONE's to draw (rule 666, 60 to 80).
