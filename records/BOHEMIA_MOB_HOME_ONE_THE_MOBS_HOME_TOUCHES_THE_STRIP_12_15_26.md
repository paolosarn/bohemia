# MOB HOME ONE: THE MOB'S HOME TOUCHES THE STRIP (12/15/26)

VAMILY rule 653, ask rows 1187 and 1192. Lane MOB HOME ONE. TAB: RUN (the map, the Strip; the Mob's town).

His words (12/15, his answer to row 1187): 'For the mobs base whatever u think is best prob touching the strip idgaf whatever to help
it not feel cluttered with other nearby settlements. I just feel it should touch the strip tho'.

## 1. Measured before

Where the seats come from (two sources, both read by every system through `ctBases()` and `powerSeats()` in
slices/BOHEMIA_CITY_WORLD.html):
- the BENCH (no campaign code: the checkers' valley and his late save's, tools/bohemia_coordinator_late_save_eyes.js): the fixed list
  `CT_BASES_BAKED`; the Mob at 41,29.
- a ROLLED game (every new game on his phone since rule 318 rolls a code): `worldBases()`, the seed placer
  (engine/bohemia_world_seed.js), one answer per code; the Mob anywhere a casino or resort kind is.

The Strip is the 'strip' district: two columns, x 43 and 44, y 29 to 70 on the bench (the Strat at 43,28 caps its north end). A
fortress (the Mob is one) paints 4 x 4 blocks round its seat (townFoot, vbTownsInput).

| valley | the Mob stood | touching the Strip? | open blocks to the nearest town's ground |
|---|---|---|---|
| bench (his late save) | 41,29, the north tip | yes, along 2 blocks | 0: the Network's ground touches its own; the Reds 1 block off, the Volunteers 3 |
| K7QM9X (rolled) | 71,67, a casino | no, 25 blocks east | 6 |
| H4RT2W (rolled) | 41,49, a resort | yes | 6 |

So on the valley he is checked on, the north tip was the most cluttered corner of the map: four towns (Mob, Network, Reds,
Volunteers) jammed inside 6 blocks of each other.

The best room at each part of the Strip (a spot touching the Strip there, the rule below, but without the casino-row test):

| valley | north half, the casino row (y 29 to 42) | middle | past the last casino (y 66 to 70, by the airport) |
|---|---|---|---|
| bench | **8** (41,38, between the Network and the Church) | 4 (by the Church) | 11 (42 to 44,73, by the Caravans) |
| K7QM9X | **3** | 3 | 4 |
| H4RT2W | **7** | 6 | 17 |

The north tip itself (y 29 to 33, the Sahara and Circus Circus end the coordinator leaned to) has 0 to 1 open blocks on the bench:
the Network, the Reds and the Volunteers are all there.

FIRST CUT, THROWN AWAY BEFORE IT SHIPPED: the plain rule (any 'strip' block) put the Mob past the last casino, at 43,73, 11 open
blocks from anybody. Seen from his late save on the 1920 x 1080 laptop: a walled fort by the airport's empty apron, houses round it,
the casino towers six blocks up the road. It touched the boulevard and did not read as the Strip. The Strip he means is the
boulevard where the casinos stand, so the rule now counts a 'strip' block only with the casino row beside it (a resort, a casino or a
Strip landmark within two blocks across), and asks for two of them along the Mob's ground (a side, never a corner).

## 2. The rule (built)

`__THE_MOB_ON_THE_STRIP__`, its own block right after the seed block in slices/BOHEMIA_CITY_WORLD.html:
- The Mob's 4 x 4 ground TOUCHES THE STRIP WHERE IT READS AS THE STRIP: two blocks or more of the boulevard, each with a resort, a
  casino or a Strip landmark within two blocks across it, share a side with its ground.
- None of its ground is the Strip, a freeway, the water, a peak, a landmark (the overmap's BIG masses: the Strat, the Sphere, the
  airport, the sign...) or the Strip's mall; the Strip's own resorts and casinos it may take; its seat block is ground, never a street.
- Its ground stays 3 blocks off his planted place (a save planted before the rule).
- Of every spot like that: THE MOST OPEN BLOCKS between its ground and the nearest other town's ground; equal room, the one nearest
  the Strat (the north end: the coordinator's lean); then the one touching the Strip along more blocks; then one roll of the game's
  code.
- Only the Mob moves. Every other seat stands where it stood, in every game.
- Worked out at every boot and never saved, so A SAVE MADE BEFORE OPENS WITH THE MOB IN ITS NEW HOME.

Hooks: `ctBases()` returns `mobStripBases(...)` on both its paths (the bench's list, a rolled game's seats); `powerSeats()` maps the
Mob's row through `mobStripRows(...)`. So the map's painter, its labels, the town door, the turf, the parties' home, the raids, the
ledger, the jobs (job targets are laid off the town's own spot), the envoys, the crisis, the bosses' map and the real places'
restamp (a place never stands on a town) all read the new spot from the two functions they already read. The Mob keeps its own
kind (the outfit it is: the economy reads it); the block under its seat is `ground`.

The bench's answer is baked (`MOB_STRIP_BENCH`, tools/bohemia_mob_strip_bake.js) because the turf's first build (buildPower, at load)
runs in an earlier script than the one holding `CT_BASES_BAKED`; the gate holds the baked answer equal to the rule worked live. A
rolled game works it out from its own seats the first time any system asks (worldBases is in the first script).

THE RUMOURS: the bar's keeper read every town's spot from records/target/BOHEMIA_BAR_NEWS_PLACES.json (the bench's fixed list),
so his news would still have put the Mob at 41,29. slices/bohemia_bar_news.js now reads the map's live towns (`ctBases()` of the
page that holds the town screen) and the file only where no map is there (a gate, a test). This also points a rolled game's rumours
at that game's towns, which they never did. And a place is never its own nearest town, however it is handed in.

THE ARENA (rule 375) is a place of the Mob's own town plan (slices/bohemia_arena_town.js), so it went with the town: the pit draws
in the Mob's screen at its new home.

## 3. Where it landed

| valley | the Mob was | the Mob now | touching the Strip | open blocks to the nearest town |
|---|---|---|---|---|
| bench (his late save) | 41,29, the north tip (0) | 41,38, a resort block, the west side of the casino row | along 3 | **8** (the Network north, the Church south) |
| K7QM9X (rolled) | 71,67, 25 blocks east (6) | 41,31, the north end's west side | along 4 | 3 (the Reds; no Strip spot has more) |

On the bench it stands in the Strip's north half, between the Strat and the Fashion Show's block, its ground on four of the casino
row's resort blocks. Real grounding, for the record only (no words in the game were written from it): that stretch is where the
Stardust, the Riviera and the Desert Inn stood, the casinos the mob skimmed.

## 4. Gate

gates/the_mob_on_the_strip_gate.js, in the suite as THE MOB ON THE STRIP: M1 touches the Strip's casino row along two blocks or
more, by its own reading of the valley; M2 at least 8 open blocks on the bench (3 on a rolled game) and no such spot with more; M3 the painter, the turf, the
door, its parties, the turf at its seat and the bar's rumours on the new spot; M4 nothing at the old spot; M5 every other seat where
it stood; M6 the baked bench answer is the rule; M7 from his late save the Mob's town opens at its new home and the pit stands in
it; M8 the rolled game K7QM9X too; M9 PLANTED: the bench's old 41,29 (0 open blocks) caught by M2, the rolled game's 71,67 caught by
M1; M10 nothing threw. 18/0.

gates/a_new_valley_every_game_gate.js re-aimed (N2, N6, N7): the bench and a rolled game keep every seat but the Mob's, which
stands on the Strip.

## 5. Seen

From his late save (day 52, 44,000 batteries, ten killers) on the phone upright 390 x 844, sideways 844 x 390 and the 1920 x 1080
laptop: the map far, mid and close round the Mob, and the Mob's town opened once. Pictures records/target/mobhome1/.
