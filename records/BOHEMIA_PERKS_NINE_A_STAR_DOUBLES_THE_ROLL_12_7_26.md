# A STAR MAKES A BIG, FELT DIFFERENCE ON EVERY LEVEL-UP (PERKS NINE, 12/7/26; VAMILY rule 577)

His words (12/7, his screenshot: three 3-star stats rolled +3, +4, +3 beside no-star stats at +4, +4, +4,
records/paolo_screens/BOHEMIA_PAOLO_STARS_DO_NOTHING_12_7_26.jpg): "it feels like the stars next to their name literally do
nothing and mean nothing towards how many points you get when leveling up... No variation, no deviation. It's insane. I can have
3 stars next to my stats, and it's the same increase compared to the other shits."

Rule 556: this record is the research and the design, committed before the build commit that cites it.

## 1. WHAT WE HAD (PERKS SEVEN measured it, 12/6)

The code was right and the table was Battle Brothers' own: a star raises the FLOOR of the roll by one (rules.json
experience.stat_gains_by_stars, bb_all/1926_Talents). So a star is worth about +0.5 a level, and every stat had its own range:

| stat | no star | 1 star | 2 stars | 3 stars |
|---|---|---|---|---|
| HP, fatigue, resolve, ranged skill, ranged def | 2-4 | 3-4 | 4 | 4-5 |
| melee skill, melee def | 1-3 | 2-3 | 3 | 3-4 |
| initiative | 3-5 | 4-5 | 5 | 5-6 |

His sheet is the table working as written: a 3-star melee rolls 3 or 4, a no-star fatigue rolls 2, 3 or 4, and they tie or the
no-star wins on many levels. On one sheet, across stats, a starred row beat an unstarred row only 57% of the time, tied 25% and
LOST 18% (200,000 seeded sheets on the old table at 60/30/10 stars). That is "the stars do nothing".

## 2. HOW THE BEST CHARACTER SYSTEMS MAKE TALENT FELT

- **Battle Brothers (first, rule 499(h)).** The community's own sum: "each talent star increases the average gain by about 0.5
  points per level-up... an additional 5 points by level 11" (a build guide; Steam forum). Players learn the per-stat ranges by
  staring. AND THE PLAYERS MOD IT BIGGER: Talent+ adds bonus rolls by stars (0-1 for one star, 0-2 for two, 1-2 for three);
  another mod (Nexus 545) has a version that lowers the top roll for a man with no talent; a third (Nexus 45) puts the stars on the
  stats that matter more often. The game he loves is the floor, and its own fans already asked for what he is asking for.
- **Fire Emblem (growth rates).** Talent is a per-stat chance to grow, so a gifted stat grows on most levels and a weak one on few;
  over a few levels the gap is huge and the player SEES it every level. Its lesson about the bad version: a blank level-up feels
  terrible, so three of its games re-roll a level that raised nothing, and one gives +1 hit points instead. We take that: a
  no-star roll never shows +0; the lowest is +1.
- **The pattern that works:** the gifted stat's roll is above the ungifted one's almost every time (you see it on one sheet,
  not over ten levels), the ungifted stat still moves (low and high both happen, so levels differ), and the gap over a career is
  big enough to plan a company around.

## 3. THE REAL WORLD

The HERITAGE Family Study (473 sedentary adults, 99 families, the same 20-week training for everyone): the gain in VO2max ran from
-114 to +1,097 ml/min around a mean of about 400, and it was about 47% heritable. Carriers of 19 or more of the 21 favourable gene
variants gained about 604 ml/min; carriers of 9 or fewer gained about 221. The gifted gained about two to three times as much
from the same work. That is the size of a star: about double, not +0.5.

## 4. THE FINDING THAT PROVES US WRONG

We said "the code is right" and stopped. It was right and it was BB's, and BB's star is only half a point a level, smaller than the
gap between two stats' ranges. Being faithful to the table was the bug: the size of the effect is below what a player can see on one
sheet. A star has to be bigger than the noise.

## 5. THE COOKED DESIGN: ONE FOOTING, AND A STAR LIFTS THE WHOLE ROLL

Every stat rolls on the same four columns (a star on melee means what a star on stamina means; a +4 is a +4 on any row):

| | no star | 1 star | 2 stars | 3 stars |
|---|---|---|---|---|
| every stat | 1-3 | 3-4 | 4 | 4-5 |
| typical gain a level | 2 | 3.5 | 4 | 4.5 |
| over ten levels (to 11) | +20 | +35 | +40 | +45 |

- A 3-star stat's typical gain is 2.25 times the same stat with none; 1 and 2 stars step between; the means rise with every star.
- The no-star roll is the widest (1, 2 or 3: low and high both happen, levels feel different); every starred roll is higher AND
  tighter. The first star is the biggest step (+1.5) because 60% of all stars are single stars: the one he sees most must be felt.
- A +5 only ever comes from a 3-star stat. A no-star stat never rolls above 3; a starred stat never rolls below 3.
- On one sheet a starred row out-rolls an unstarred row 90% of the time, ties 10% (a one-star 3 against a no-star 3), never loses.
- No +0 (Fire Emblem's lesson). The four picks a level stay (rule 541(d)). Veterans past 11 stay +1 on four (unchanged).
- Why the floor is 1-3 and not higher: the ceiling (below). A no-star mean of 2.5 lets a plain man pass the melee line.

## 6. SIZED AGAINST THE KILLER-COMPANY CEILING (TUNING 10/25)

The ceiling is TUNING's level-11 killer company on four picks (banks/BOHEMIA_TUNING_THE_KILLER_COMPANY_10_25_26.json
'four|any|11'): front melee skill 84, melee def 30, fatigue 131, ranged def 39; back ranged skill 83, fatigue 130, HP 88, ranged
def 38. Same men, same backgrounds, same four picks, rolled on the new table, 3,000 companies (the measuring tool, section 7):

| level 11 | front melee | front mdef | front fatigue | front rdef | back ranged | back fatigue | back HP | back rdef |
|---|---|---|---|---|---|---|---|---|
| the ceiling | 84 | 30 | 131 | 39 | 83 | 130 | 88 | 38 |
| a PLAIN man (no star on his plan) | 81.6 | 27.6 | 117.9 | 26.3 | 70.5 | 117.5 | 75 | 25.2 |
| a STARRED man (his three on his plan) | 99.1 | 45.1 | 135.4 | (unstarred) | 88 | 135 | 92.5 | (unstarred) |

A starred man reaches the line on every stat he is starred in; a plain man misses it on all eight. Under Battle Brothers' table the
plain man missed by 3 to 7; now he misses by 2 to 14, and the starred man clears it by 4 to 15. Talent decides the company.
The other three tables tried: 1-4 / 3-4 / 4-5 / 5-6 lets the plain man pass melee (86.6) and melee def (32.6); 1-3 / 2-4 / 3-5 / 4-5
leaves the starred rolls as wide as the plain one (not felt on one sheet); 1-3 / 3-4 / 4-5 / 5 makes three stars 2.5 times.

## 7. THE BUILD, THE GATE, THE PICTURE

- ONE TABLE: records/target/bb/rules.json experience.stat_gains_by_stars, eight rows, the same four columns. Every reader stays on
  it: engine/bohemia_roster.js levelUp / rollRange / gainMean / the Gifted perk, engine/bohemia_origin_start.js, the settlement
  screen's hire roll (it fetches rules.json), engine/bohemia_stats.js (the bars' most-possible and the tick, through
  records/target/bb/stat_max.json, written again by tools/bohemia_ui_three_stat_max.js, never by hand).
- THE BARS MOVE WITH IT: ten levels at the 3-star top (+5) is now the same for every stat, so the most possible becomes melee skill
  132 (was 122), melee def 75 (was 65), initiative 185 (was 195); the other five are unchanged. The tick (a man's own ceiling) reads
  the new middles.
- THE GATE, gates/a_star_doubles_the_roll_gate.js, over many seeded level-ups through the engine's own grant(): per stat the 3-star
  mean about twice the no-star mean (1.8 to 2.6), the means rising with every star, every stat on one footing, no +0, and on one
  sheet the starred rows out-roll the unstarred far more often than not; the ceiling above (the plain man misses it, the starred man
  reaches it); --plant puts Battle Brothers' table back and turns it red. PERKS SEVEN's gate (rule 541) re-aimed to the new table.
- WHAT HE SEES: a real level-up on the crew screen (CREW in the alpha), a man with three stars rolling the biggest numbers on the
  sheet; no ranges, no math (rule 569). Picture in the VOTE tab.

## 8. NOT BUILT, SAID

- No change to how many stars a man is born with (three at 60/30/10) or to the four picks.
- The fight's balance on the average company moves a little (more melee and melee def, less fatigue, HP and ranged def); the
  starred company is stronger than Battle Brothers' and the plain one weaker. TUNING's fight bench (tools/bohemia_tuning_the_killer_company.js
  --fights) is the instrument if he feels it; routed to TUNING, not re-run here.

Sources: Fire Emblem Wiki, Growth (fireemblemwiki.org/wiki/Growth); Battle Brothers wiki Talents (bb_all/1926_Talents in the library);
Battle Brothers build guide (naguide.com/?p=6201) and Steam forum (steamcommunity.com/app/365360/discussions/0/2252308119744729791);
Talent+ (zeros-90.itch.io/talentmod); Nexus mods 45, 545; HERITAGE: Bouchard et al. 2011, J Appl Physiol (pmc.ncbi.nlm.nih.gov/articles/PMC3098655)
and Bouchard et al. 1999 (the 47%).

[bb Battle Brothers' star lifts the floor by one; its own players mod it bigger; ours lifts the whole roll]
[analog horror: the intake card's ink rings were a county's guess at what a man could become; this time the guess is right]

## 9. BUILT AND SEEN (BUILD 12/7c - THE STARS DOUBLE)

- THE TABLE: rules.json experience.stat_gains_by_stars.value is one footing (1-3 / 3-4 / 4 / 4-5 on all eight); Battle Brothers'
  own kept beside it as 'bb', and 'ours' says why. The bars: stat_max.json written again by its tool (melee skill 132, melee def 75,
  initiative 185; the other five the same), engine/bohemia_stats.js's fallback copy the same numbers; the bars gate's hand-worked
  maxima and its six worked ticks re-aimed to the new middles (75, 90, 146 where they moved).
- THE ENGINE, MEASURED (tools/bohemia_perks9_a_star_doubles.js): every stat 2.00 / 3.50 / 4.00 / 4.50, 3 stars 2.23 to 2.26 times none;
  one sheet: won 89.9%, tied 10.1%, lost 0.0%, the biggest number only on starred rows on 97.8% of sheets (Battle Brothers' table on the
  same seeds: 57.1 / 25.1 / 17.9, 39.2%); the ceiling as section 6.
- IN PLAY, OFF THE GLASS (PERKS SEVEN's tool, the crew screen's own LEVEL UP, every door): 364 level-ups, every mean on the new middle,
  0 shown != rolled, 0 outside the shown column; one sheet: a starred row out-rolled an unstarred one 91.2% of 5,460 pairs, lost 0.0%.
- HIS GAME, BOTH SIZES (tools/bohemia_perks9_the_level_up_in_play.js, the demo's own door, rule 579): the Lone Wolf picked on the front
  (his screenshot's man: three stars in melee skill, ranged def, melee def), CREW on the phone, one level's XP as a fight's recap hands it,
  his LEVEL 5 sheet: MELEE SKILL +4, RANGED DEF +5, MELEE DEF +4 beside HITPOINTS +2, FATIGUE +3, RANGED SKILL +1, RESOLVE +1, INITIATIVE +2.
  No range, no 'stars:', no math on the sheet (rule 569; the tool reads every word). Pictures: records/target/perks9_a_star_doubles_12_7/
  THE_LEVEL_UP.webp (his before above, now below), PHONE.webp (390 x 844), LAPTOP.webp (1366 x 768). VOTE perks9-the-stars-double-12-7.
- GATES: A STAR DOUBLES THE ROLL 13/0 with five plants red (new, in the suite); THE STARS LEAD THE LEVEL-UP 16/0 with its four plants
  (G8 new: the one-sheet check on the glass); STATS ARE BARS 38/0; TWO SCREENS FOR A MAN 75/0; NO PERK OFFERED DOES NOTHING 46/0 (the
  Gifted perk is now +3 on every stat: the top of the no-star roll, still Battle Brothers' 'maximum rolls without talents'); MORE RARE
  HIRES 14/0; HIS STARS, PLAINLY 10/0; EACH ORIGIN ITS OWN 19/0; THE MAN WHO PUNCHES IT OUT 32/0; DEMO BUILD 25/0; PAGES PUBLISH 31/0.

## 10. ROUTED

- TUNING: the fight bench (tools/bohemia_tuning_the_killer_company.js --fights) on the new table when the fight's balance is next read;
  the average company moved (front at 11: melee 84 -> 88, melee def 30 -> 34, fatigue 131 -> 125, ranged def 39 -> 33).
- UI TEN (the crew screen): nothing to change; the sheet already shows the stars as icons and the green amount only. A thought for the
  look, not built: a starred row's green amount could sit a shade brighter. Not this lane's screen.
- RUN THREE's hall ceiling (the best recruit at the top) reads the new middles through gainMean: a starred hire now ranks higher by more.
