# THE TREE IN THE ENGINE (PERKS SEVEN, 12/6/26; VAMILY rule 543, with 549(e): UI TEN draws, PERKS SEVEN hands the data)

His words (12/6): "I asked you to make progress on the perk tree and whatnot, and you didn't fucking do nothing. It looks like dog
shit, and you have the UI of the perks way too big."

Rule 556: research and design first; the build commit cites this record.

## 1. HOW BATTLE BROTHERS DOES IT (rule 499(h))

- The character screen's PERKS tab is the whole tree at once: seven rows, one per tier, every perk a small square icon in its row
  (the wiki's Perks page: "There is a total of 7 Perk rows. To unlock the second perk row, you need to spend one perk point. To
  unlock the third row you need to spend two perk points... These points can be allocated in any of the unlocked perk rows").
- Three looks for an icon: TAKEN (full colour), CAN TAKE (open row, a point to spend), SHUT (its row not open yet, greyed). A hover
  gives the name and its words; a click takes it. Nothing else is on the tree: no cards, no words under the icons.
- A man past level 11 gets no more points; the row count is what he spent, not his level.
- The only way back is the rare Potion of Oblivion: every perk forgotten, every point back (the wiki's Perks page; mod notes say a
  background's free perks are non-refundable). Ours is one perk at a time (rule 531, the man who punches it out).

## 2. CYBERPUNK 2.0, FOR THE TREE ONLY (rule 509)

- Every perk is a thing you do, not a percent; locked ones show what opens them. The Relic tree sits apart, earned outside the
  levels: the shape for our implant perks (rule 509(e): earned by fitting the part, never a level point).

## 3. OURS, MEASURED

- 51 perks in perk_translation.json: row 1 nine, row 2 eight, row 3 nine, row 4 twelve, row 5 five, row 6 four, row 7 four. Each
  has its name (ours), its one plain line (`skin`, what the crew screen says now), its job, and an icon at
  slices/perk_icons/<id>.png (EVERY PERK A PICTURE holds the set).
- The engine had only perkChoices(m) (the perks he may take NOW) and takePerk. Nothing said which rows are open, which perks
  he has, or what a perk he has cost; so the screen could only draw nine buttons from row 1 and never the tree.

## 4. THE COOKED DESIGN: BohemiaRoster.perkTree(m, today)

One call, everything the tree needs, read by the crew screen (UI TEN) and by anything else that shows a man's perks:
- rows: seven, in order: { tier, open (spent >= tier - 1), needs (points to spend before it opens), perks: [...] }
- each perk: { id, name, says (one plain line), icon ('perk_icons/<id>.png'), state: 'taken' | 'can' | 'open' | 'shut' }
  taken = he has it (lit); can = its row is open and he has a point (bright); open = its row is open, no point now; shut = its
  row is not open (dim). For a taken perk: day (the map day he took it, when known), held (days he has carried it), and what the
  man who punches it out asks for it (punch: { price } from rule 531's curve), and free: true for a perk his door gave him
  without a point (the Lone Wolf's gift), which the punch never takes.
- points (to spend), spent (perks taken with a point), parts: his implant perks, awake or waking (the Relic shape, apart from the
  rows, never a point).
- takePerk(m, id, today) stamps the day he took it in the engine's own book (bohemia.perks.taken.v1, by his name: the crew
  screen's save is UI TEN's and does not carry new fields), so the price of the punch and the tree's 'held' are true across
  reloads. A day not handed in is read off the map (the same lookup the crew door makes).
- Small (543(c)) is the screen's; this hands nothing large: names, one line each, the icon's path.
- A gate leg: the tree from the engine holds all 51 perks in seven rows, the states follow Battle Brothers' rule for a man at
  every point count, a taken perk is never 'can', and a shut row never has a 'can'.

[bb the perks tab is seven rows of small squares, lit, bright or grey; the words wait under a finger]
[analog horror: the tree is a wall chart in a union hall, its squares stamped by hand, the ones nobody earned still grey from the
copier]
