# STAFF 4, 12/1/26: THE CAMP FEARS GUNS (BUILD 12/1a; VAMILY rule 502(d))

HIS WORDS (11/30, playing our game, angry): 'My staff are not optimized to be scared of ranged weapons. You know the guys pushing the
carts and combat.' RULED (502(d)): the cart pushers and staff in a fight keep out of a shooter's line, duck behind the cart or cover,
and never stand in the open against guns. Owner STAFF 4.

## THE CAUSE, MEASURED (rule 495(a): at the root)
The camp's own AUTO (slices/BOHEMIA_FIGHT.html __THEY_FIGHT_LIKE_STAFF__, STAFF 11/22) weighs every tile its walk reaches. Its
'danger' is dangerAt, Battle Brothers' PotentialDanger: the clubs of theirs who could stand beside the tile next turn. dangerAt
skips every man of theirs holding a gun (`if (isRanged(fo.weapon)) return false`), and nothing else in the sum counted a shot. So a
camp person weighed a tile in a rifleman's sights as safe as a tile behind a wall, and a man with a pistol strapped in his bag (rule
489: everybody strapped, 6.7 guns of theirs a fight at day 20) did not exist to them at all.

## THE FIX
staffShotsAt (beside staffTile): every man of theirs with a gun (in his hands, or the pistol in his bag with rounds left: staffGunOf)
who could shoot the tile next turn adds that shot's own chance, the fight's chanceWith with everything it already knows (the board's
cover beside him, his cart turned the way it turns when he stops there, a shield-bearer of his in front, the storeys, the gun's
band), times the share of damage the band carries; a shooter one step short of his reach counts half (shot_step). The tile's score
adds shots x shot. Weights in records/target/bb/ai.json staff_ground (shot 25 per sure hit, shot_step 0.5), a modder's row.
Nothing on the board is left moved (the tile, the cart's face and the shooter's drawn gun are given back).
WHY 25: at 10 the exposure fell a third and the shots on the camp barely moved (2.6 to 2.4); at 25 (a sure hit weighs two and a
half clubs in reach: a pistol round is most of a cook's 40 to 50 hitpoints) the camp's own way still keeps behind the line (S12 96%).

## MEASURED (gates/the_staff_fight_too_gate.js S13, 30 fights each in --quick, the same seeds, day 20, brigands/water/house)
| | the shots left out (before) | his camp's own way (now) |
|---|---|---|
| sure shots on him at a turn's end | 0.15 | 0.08 |
| turns in the open against a gun | 22.6% | 14.0% |
| shots on the camp a fight | 4.1 | 2.6 |
| the camp dead a fight | 50.0% | 27.8% |
S12 (they fight like staff) unchanged: behind the line 96%, beside one of theirs 2.5%. THE STAFF FIGHT TOO 41/0 --quick; its full
S10 sims run past ten minutes on this box (not a red, not finished).

## ON THE PHONE
tools/bohemia_staff_fear_guns_on_the_phone.js (the demo, upright): three of the camp hired (said), two weeks on the map's clock
(day one's crews carry no guns), the bounty squad on the road (three pistols), AUTO to the end: 30 camp turns, 0 in the open against
a gun, the camp's step 8 ms at worst (median 0.6). G1-G3 and P green. The picture: the camp's three carts against the wall while
theirs hold the street.

## GATES
THE STAFF FIGHT TOO 41/0 (--quick; S13 new), THE STAFF PUSH A CART 21/0, EVERY MAN ACTS ON AUTO 22/0, DEMO BUILD 25/0.

## NOT DONE
- The cart still faces the nearest of theirs (so his body and the cart agree on the glass); a camp person under a gun's sights
  whose nearest foe is a club is covered by the board and his men, not by his cart. Turning the cart to the gun needs his body to
  turn with it (the UI's facing): CHARACTER/COMBAT's draw, routed.
- 'Out of a shooter's line' counts the shots at HIM; standing in the line of a shot at one of his men is not weighed (no stray shot
  hits the man in between in our fight yet).

[bb Battle Brothers: a man in the open against bows is a dead man; a camp follower never stands where a crossbow can see him]
[analog horror: the cook kneels behind a shopping cart full of rice while the pistol rounds ring off the wire]
