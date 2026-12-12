# RECRUITS ONE: THE GUARD STARS (12/12/26, VAMILY rule 610)

**His words (Paolo, rule 610):** "when I'm recruiting people, I wanna see like a 10 or 15% increase in people that have stars in their ranged defense and melee defense category, especially if they're gonna be the best recruit of the settlement."

**The coordinator's job:** find every door that rolls a man's stars, measure first over 1,000 seeded recruits a door, then make a star in either defence 10 to 15% more likely for every recruit (relative to today's rate), and more for the settlement's best recruit (25 to 30%), keeping three talents a man (rule 184(b)), one roll function for all doors, the numbers in the tuning table with before and after, the hall's list still putting the best man on top.

## 1. Every door that deals a man his stars

| door | where | how it rolled before this lane |
|---|---|---|
| the crew's own men | `engine/bohemia_roster.js` manOf -> talents() | three of eight at random, 60/30/10 (Battle Brothers) |
| the origins | `engine/bohemia_origin_start.js` rollMan -> its own copy of talents() | the same, a copy (the alpha loads this file without the roster); the Lone Wolf's stars are written in origins.json and stay his |
| a man who joins on the road | `slices/bohemia_road_events.js` -> BohemiaRoster.talents | the roster's roll |
| an old road man mended once | `engine/bohemia_hire_lock.js` repair -> BohemiaRoster.talents | the roster's roll |
| **the hire hall's posts** | `engine/bohemia_goodbros.js` starredStatFor (the post's own lead star, which lifts his roll in that stat) + `slices/BOHEMIA_SETTLEMENT_SCREEN.html` hireTalents (the other two) | **a DIFFERENT roll**: the lead at random, the other two "the stats where his roll sits highest in his background's range", a tie going to the stat earlier in the list |
| the rare men | `records/target/bb/rare_recruits.json` | never rolled: each of the fourteen is a written person with his own three stars; untouched |
| heirs | `engine/bohemia_heirs.js` | copied from the parent, never rolled |

The hall's best-man ranking is rule 216's ceiling (`engine/bohemia_roster.js` ceiling(), `records/target/bb/recruit_ceiling.json`): the hall lists by it, highest first.

## 2. THE FINDING THAT PROVES US WRONG

The hall, the one door he recruits at, was quietly leaning **against** ranged defence. Its two extra stars went to the stats "where his roll sits highest in his background's range", and a tie went to the stat earlier in the list. The defences are the last two in the list and their ranges are narrow (a farmhand's 0 to 5), so they tie often and lose the tie. Measured on the real page over 6,000 halls:

- a man at the hall had a ranged-defence star **34.3** times in 100 against the fair 37.5;
- the hall's **best man** had one **26.2** times in 100.

Battle Brothers says talents are "completely randomly assigned, without any connection to a background or trait" (bb_all/1926_Talents). So the hall's own roll was ours, not theirs, and it was the one hiding the stars he asked for.

## 3. What was built

1. **THE ONE ROLL** (`engine/bohemia_roster.js` talents(R, lead)). Three of the eight, the count 60/30/10 as before, but each pick is weighed by `rules.json experience.talent_star_lean.weights`: melee defence 1.22, ranged defence 1.22, every other stat 1. With every weight one it is the old roll exactly (the same seeds give the same men). The origin door keeps a copy word for word; goodbros' lead star uses the same pick and weights. The gate holds all three equal to the table.
2. **The hall now deals from the one roll.** Its lead star (goodbros) leads; the other two come from talents() on the man's own key (the trait's key). The "highest in range" pick and its tie-break are gone.
3. **The best man's second chance** (`BohemiaRoster.guardPick`, called by the hall's `hallPick` once a roll of men, before any card is drawn, and the same way for the 400-post reference roll that ranks him). The hall's top man by ceiling, never a rare man: for each defence he has no star in, melee first, at its chance (`best.melee_defense` 0.65, `best.ranged_defense` 0.28), one of his stars on a stat his kind's ceiling never counts (never his lead star, never a defence) moves there with its count. One move at most. He keeps three stars, his ceiling never falls, so the list still puts him on top.

The numbers live in one place: `records/target/bb/rules.json` experience.talent_star_lean, right after talent_star_odds, with a `measured` block holding before and after.

## 4. Before and after

"Fair" is the same roll with no lean: Battle Brothers' three of eight, exactly 37.5 in 100 for any stat. "The rise" is counted over the BETTER of the old game and the fair roll, so fixing the hall's lean is never counted as the lean.

**The roll, worked exactly (every door):** melee defence 37.5 -> 42.25 (+12.7%), ranged defence 37.5 -> 42.25 (+12.7%). Every other stat 37.5 -> 35.92 (-4.2%, keeps 96% of its share).

**1,000 seeded men a door (as asked; 1,000 men sway about 1.5 points either way):**

| door | melee defence before -> after | ranged defence before -> after | either before -> after |
|---|---|---|---|
| crew | 36.5 -> 42.4 | 38.3 -> 42.3 | 63.9 -> 70.4 |
| origin | 37.3 -> 44.9 | 39.8 -> 43.3 | 66.0 -> 73.5 |
| road | 41.1 -> 43.2 | 36.2 -> 41.6 | 66.5 -> 71.7 |
| mend | 37.4 -> 44.0 | 37.8 -> 43.8 | 63.7 -> 70.7 |

At 20,000 men a door (the gate): crew 42.4 / 42.5, origin 42.5 / 41.8, road 42.1 / 42.0, mend 42.1 / 42.3, all on the exact 42.25.

**The real hall, 6,000 halls, 28,244 men (the page's own open() and recruits()):**

| | melee defence | ranged defence | either |
|---|---|---|---|
| every man's roll, before | 37.1 | 34.3 | 62.0 |
| every man's roll, fair | 37.7 | 37.5 | 64.2 |
| **every man's roll, now** | **42.6 (+13.0%)** | **42.0 (+12.0%; +22.4% over the old hall)** | 70.3 |
| the BEST man, before | 52.4 | 26.2 | 68.3 |
| the BEST man, fair | 51.3 | 30.0 | 68.6 |
| **the BEST man, now** | **66.6 (+27.1%)** | **38.4 (+28.0% over fair; +46.6% over the old hall)** | **81.1** |

The second chance fired in 1,026 of 6,000 halls; a rare man topped 1,125 halls (his stars are his own). In every one of the 1,026 the man who got it was still the hall's top and his ceiling never fell.

Ranged defence at the hall rises more than 15 over the old hall because the old hall hid it (section 2). Counted over the fair roll it is the asked 12 and 28.

## 5. Gates

- `gates/the_guard_stars_gate.js` (new): E1 one roll one table, E2 the exact roll in the band, E3 every door at 20,000 men, E4 the count still 60/30/10, E5 the second chance never lowers a ceiling, H1 every recruit in the band on the real hall, H2 the best recruit in the band, H3 three stars and the top stays the top, H4 a real tap: the first card is the best man with his own stars, H5 nothing threw. `--plant`: the roll without its lean (E3, H1 red), the hall without the second chance (H2 red). 10/0, 12/0 with plants.
- `gates/the_stars_lead_the_level_up_gate.js` E2: its oracle for manOf re-aimed to the weighted pick (it was the old uniform loop written out; with every weight one they are the same).
- Run with the star and recruit gates: see the handoff (handoffs/RECRUITS.md) for the list and results.

## 6. Not done, on purpose

- The rare men's written stars are not touched: each is a person HIRES wrote (rule 351). Seven of the fourteen have no defence star (the lab hunter, the pit fighter, the static hunter, the dune rider, the desert wild, the oath keeper, the road raider); that is a HIRES call.
- The ceiling's weights (TUNING's, rule 216) are not touched: the best man is still the best by the same calculator.
- The level-up roll (rule 577) is not touched.
