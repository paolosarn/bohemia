# THE MAN WHO PUNCHES IT OUT OF YOU (PERKS SEVEN, 12/6/26; VAMILY rule 531(c)(d)(e), the engine and the town side)

His words (12/6): "I accidentally picked a perk I didn't want, that happens sometimes, and this is basically Iron Man mode so I
can't go back to a previous save... maybe there's someone in town that can reset your perks... they just punch you in the face,
and depending on how long you've had a perk, that's how many more batteries it takes for this guy... and maybe you have a debuff
for one day... and maybe we introduce this in a quest line, like the cannibal sausage stuff."

Rule 556: research and design first; the build commit cites this record. His QUEST LINE (531(f)) is a MAIN quest (rule 555),
QUEST LINES TWO's to cook and build; this builds only what the mechanic needs, and leaves the hook the line will use.

## 1. HOW BATTLE BROTHERS DOES IT (rule 499(h))

- One undo exists: the Potion of Oblivion. "If a player decides to make some adjustment to perks already chosen, he can reset
  selected character's perks with a Potion of Oblivion" (the wiki's Perks page, in our library). Every perk goes, every point
  comes back. It is rare (a legendary place's reward; mods add it to the taxidermist), so a reset is a real decision.
- Perks a background or an origin gave for free are non-refundable (a mod's changelog: the Old Swordmaster's free perks added
  'as non-refundable via resetPerks (e.g. Oblivion Potion)'), and a reset must never cost a point it did not give (the same
  changelog fixed the militia origin losing one).
- So Battle Brothers' lesson: an undo is allowed, it is dear, and it gives back exactly what the man spent.

## 2. THE REAL WORLD

- A punch to the face is a concussion's door: confusion and headache for hours, usually gone in a day (a mild traumatic brain
  injury; CDC and Mayo Clinic's plain pages), and a hit to the nose is the most common facial fracture. The one-day daze is the
  injury table's own BROKEN NOSE (blunt, the head), held to a single day (531(e): never worse).
- The longer a habit is carried, the harder it is to beat out of you, and it sets: Lally et al. 2010 (European Journal of Social
  Psychology, 96 people, a habit a day) found automaticity climbs on a curve that flattens, a median of 66 days to reach 95% of
  where it stops. So the price is that curve: cheap the week he took it, dear after two months, and no dearer after that.
- Las Vegas was boxing's town for forty years (Caesars Palace's parking-lot ring, the MGM Grand Garden's title nights): an old
  cut man or a washed-up prizefighter who knows exactly where to put a fist is a real person in this city. WHO he is, why the
  punch works and what it cost the men he did it to are QUEST LINES TWO's (531(f)); this only stands him somewhere.

## 3. THE COOKED DESIGN

WHAT HE SEES, MINUTE BY MINUTE: he walks into the Strip's bar; past the round for the crew stands one more person with a face,
a man at the end of the bar. One tap on him: he says what he does in one line ("Point at the thing you learned wrong. One punch,
and it is gone. The longer you carried it, the harder I hit."). Under it, his men with a perk, each perk a line with its price.
One tap on a perk: the man and the perk, the price, and the one day of BROKEN NOSE after. A second tap pays and it is done: the
perk is gone, the point is back, the man has a broken nose for a day, and the crew screen's tree has the point to spend again.

- WHERE HE STANDS: the bar of the town held by THE MOB (the Strip, a fortress), the bar the town mix opens there; if this game's
  mix gave that town no bar, the next building of his list that it did open (the training yard, then the clinic). One man, one
  town, for good (531(f)). Data: records/target/bb/the_punch.json (WORLD may move him; a modder can).
- THE QUEST HOOK: the_punch.json `needs_quest` (null now: he stands there from the first day, so the undo he asked for works in
  his iron-man game today); when QUEST LINES TWO builds his line it names its quest there and he stands only after it.
- WHAT HE TAKES: one perk the man spent a point on. Never a perk his door gave free (the Lone Wolf's RECOVER, a rare man's trade
  perk that took no point stays; one that took a point is his to lose), never a part's perk (that goes with the part), never the
  stars (531(b)). Its ON-TAKE is undone at the root: NATURAL's waiting raise (if still waiting) goes; STREET SCHOOL's extra point
  is taken back if he still has it. The point comes back to spend (BohemiaRoster.undoPerk).
- THE PRICE (531(d)), ECONOMY's to tune, in the one table (ours.json perk_punch_out): base 10 + 290 x (1 - e^(-days / 22)):
  the day he took it about 10, a week about 90, a month about 220, sixty-six days about 285, a hundred days about 297, never past
  300. Against the battery table (rule 524): a man's day costs 3 to 11, an early job pays 10 to 300, a car battery 250: a
  mistake fixed the same week costs a cheap job; a habit carried a season costs the best early job.
- THE DAZE (531(e)): BohemiaCondition.operated with BROKEN NOSE for one day (the injury table's row, the clinic halves it like any
  wound, rule 241); never a mark, never death.
- THE ROLL: none. A punch always works (his words ask nothing else). The day he took each perk is kept in the engine's book
  (bohemia.perks.taken.v1), so the price is true across reloads; a perk taken before the book knew its day is priced as held
  since day 1 of the game (the honest floor: we do not know, so he pays the most a game this old can ask).
- THE GATE: gates/the_man_who_punches_it_out_gate.js: undoPerk gives back exactly the point and the on-take; a free perk or a
  part's perk is refused; the price follows the curve and only rises with the days; the daze is BROKEN NOSE for one day; on the
  town screen at his phone's size: he stands only in his town's building, two taps take it, the batteries go, the perk is gone,
  the point is back.

[bb Battle Brothers' only undo is the Potion of Oblivion: rare, total, every point back; ours is one perk, one punch, priced by
how long he carried it]
[analog horror: the man keeps a ledger of every jaw he has broken since the dollar died, in a casino's comp book, and reads your
man's name into it before he swings]
