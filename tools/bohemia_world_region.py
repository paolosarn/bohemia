#!/usr/bin/env python3
"""
BOHEMIA -- THE REGION (10/17/26, WORLD lane).  Row [the region], rules 109, 110, 46, 33, 77.

PAOLO 10/16: "our map has to be as big as fucking Battle Brothers and that's still not
the case... I don't know if we need to break the grid and have more grids... you gotta
pick one and I'm choosing Battle Brothers... a larger grid or something."

THE JOB. RUN broke the grid in two (slices/bohemia_region.js): the valley keeps its 96 x 96
blocks and a REGION of the same blocks runs 200 past every rim, 496 x 496. RUN reads what
each region block is off the land PAINTER, which is a picture (basin-and-range noise, a
lake out past whichever corner the valley's own lake rectangle sits in, roads that keep
going straight). This file replaces the picture with THE LAND: the real Las Vegas region,
every block its terrain from rule 46's fifteen, the real roads faster than the dirt, the
real places as destinations hours apart. NOTHING HERE DRAWS. The land is data; RUN paints it.

THE SCALE, ONE NUMBER (10/18, settled with RUN in the record, replacing the 10/17 333 m).
The valley's own law, laws/BOHEMIA_ADDENDUM_VALLEY_SCALE_LAW_7_6_26.md (Paolo 7/6, LOCKED):
"Valley span = 96 x 96m = ~5.7 miles across = Los Santos scale, a 1:4 linear compression of
the real 22.9 mi valley (GTA's exact proven ratio)." So ONE MAP BLOCK IS 96 m DRAWN AND
384 m OF REAL LAS VEGAS (22.9 mi = 36.85 km over 96 blocks). The 10/17 round read the
5.73 miles against a 32 km valley and got 333 m; the law had already written the ratio,
and RUN's twelve hand-placed towns sat anywhere from 195 to 383 m a block. At 384 m the
496-block region is 190 km of real ground across and Henderson is INSIDE the valley, which
is what the 7/6 law says ("the 96x96 overmap IS the whole Las Vegas valley").

ONE CLOCK, THE VALLEY'S: the minutes a block costs are the street's own (MIN_PER_CELL 0.084
a fine cell x FN 128 = 10.75 an open block; PAVED_SPEED.factor 0.5 on a road; RUN's 1.8 on
rough ground), so a step past the rim costs exactly what slices/bohemia_region.js charges.
A day is the game's 1,440 minutes. Read at the real scale that clock is a man walking
4.3 km/h on a road and 2.1 off it without stopping: the time is compressed the way Battle
Brothers compresses it, and a crossing lands in its 2 to 4 days (EYES 10/17).
(A block in the FIGHT is still a house: the fight is a piece of the city, not a map cell.
TWO SCALES, ONE GAME.)

ORIENTATION. The data is REAL: north is y = 0 (the land painter's own rule), east is +x.
The valley rolls its east-west mirror per seed (the compass in vbCore: east is x1 when the
15 runs west of the Strip, else x0). engine/bohemia_region_land.js mirrors x when the
compass says so; this file never knows the seed. Rule 40g: the bones never move.

WHAT IS MINE AND WHAT IS NOT. Mine: which kind each block is, which road class crosses it,
how many minutes a block costs on foot, where the places are and how far. Not mine: the
pixels (RUN, COOK), the step the party takes (RUN), the felt numbers (TUNING: the walking
speeds below ship tagged tuned:false with their source), who holds what (FACTIONS).

  python3 tools/bohemia_world_region.py            writes engine/BOHEMIA_REGION_LAND.json
  python3 tools/bohemia_world_region.py --thumb    also prints a 62-wide ascii thumbnail
"""
import json, math, os, sys, hashlib, heapq
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bohemia_world_region_districts as DISTRICTS_OF   # [the districts as data, joined], 10/18

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'engine', 'BOHEMIA_REGION_LAND.json')

N, K = 96, 200
D = N + 2 * K
METRES_PER_CELL = 384.0          # real metres a block: the 7/6 law's 1:4 of the real 22.9 mi valley over 96 blocks
METRES_DRAWN = 96.0              # game metres a block (TILE_M in engine/bohemia_overmap.js)
LAT0, LON0 = 36.135, -115.170    # the valley's middle block (47.5, 47.5): the Strip's north end, Sahara and the 15
KM_PER_DEG_LAT = 111.0
KM_PER_DEG_LON = 111.0 * math.cos(math.radians(LAT0))   # 89.7 at 36.1 N

def cell_of(lat, lon):
    """real -> grid, real orientation (north y0, east +x). Fractional."""
    x = (N - 1) / 2 + (lon - LON0) * KM_PER_DEG_LON * 1000 / METRES_PER_CELL
    y = (N - 1) / 2 - (lat - LAT0) * KM_PER_DEG_LAT * 1000 / METRES_PER_CELL
    return x, y

def km_of(lat, lon):
    dx = (lon - LON0) * KM_PER_DEG_LON; dy = (lat - LAT0) * KM_PER_DEG_LAT
    return math.hypot(dx, dy), (math.degrees(math.atan2(dx, dy)) + 360) % 360

def hash01(x, y, s):
    h = (s ^ (x * 374761393) ^ (y * 668265263)) & 0xffffffff
    h = (h ^ (h >> 13)) * 1274126177 & 0xffffffff
    return ((h ^ (h >> 16)) & 0xffffffff) / 4294967296.0

# ---- the kinds: rule 46's fifteen, the thirteen the map hands over, in the inventory's names ----
# one character a cell. 'V' is the valley's own 96 x 96, rolled per game; '~' is open water
# (a passability, its fight kind is the shore); '^' is a peak: hills you cannot cross.
CODE = {
    '.': 'open_desert', 'h': 'hills', '^': 'hills', '~': 'wash_and_shore', 's': 'wash_and_shore',
    'f': 'freeway', 'b': 'suburb_block', 'i': 'industrial', 'a': 'airport', 'p': 'solar_and_pumps',
    'l': 'landfill', 'g': 'golf_and_park', 't': 'trailer_park', 'x': 'lot_and_bigbox', 'V': 'valley',
}
ROADCODE = {0: '-', 1: 'F', 2: 'S', 3: 'D'}   # the road layer's own letters: none, freeway/US, state route, dirt
# RUN's own passability codes (slices/bohemia_region.js): 0 open ground, 1 a road, 2 rough, 3 cannot be crossed
PASS = {'.': 0, 'b': 0, 'i': 0, 'a': 0, 'p': 0, 'l': 0, 'g': 0, 'x': 0, 't': 0, 'f': 1,
        'h': 2, 's': 2, '~': 3, '^': 4, 'V': 0}   # WORLD 11/2 (ask line 288): 4, a peak crossed at the mountain pace

# ---- the clock: the valley's own, so a block out here costs what RUN charges for it ----
# slices/BOHEMIA_CITY_WORLD.html: MIN_PER_CELL 0.084 a fine cell, FN 128 fine cells a block,
# PAVED_SPEED.factor 0.5; slices/bohemia_region.js: COST [open 1, road PAVED_SPEED.factor, rough 1.8].
# RUN charges a region block by its pass code only, so dirt is a road (0.5) and a wash is rough (1.8);
# a finer ladder (a dirt track slower than tarmac, a wash kinder than a slope) is TUNING's row, not this file's.
MIN_PER_FINE, FN = 0.084, 128
OPEN_BLOCK_MIN = MIN_PER_FINE * FN          # 10.752
FACTOR = {'paved': 0.5, 'dirt': 0.5, 'valley': 0.5, 'streets': 1.0, 'open': 1.0, 'wash': 1.8, 'hills': 1.8, 'mountain': 3.0}
MINUTES_A_DAY = 1440
def mins_of(sc): return OPEN_BLOCK_MIN * FACTOR[sc]
def kmh_of(sc): return (METRES_PER_CELL / 1000.0) / (mins_of(sc) / 60.0)   # the real-ground pace the clock implies
def speed_class(code, road):
    if road in (1, 2): return 'paved'
    if road == 3: return 'dirt'
    if code == 'V': return 'valley'
    if code in ('b', 'i', 'a', 'p', 'l', 'g', 'x', 't'): return 'streets'
    if code == '.': return 'open'
    if code == 's': return 'wash'
    if code == 'h': return 'hills'
    if code == '^': return 'mountain'   # WORLD 11/2 (ask line 288): over the mountain, slowly
    return None   # '~'

# =====================================================================================
# THE LAND, in real coordinates. Every number below is a place on a real map.
# =====================================================================================
# the ranges: a spine (lat, lon) polyline, a half width in km, how much of it is peak
RANGES = [
    ('SPRING MOUNTAINS',   [(35.95, -115.49), (36.02, -115.50), (36.10, -115.47), (36.17, -115.52), (36.27, -115.69), (36.36, -115.69), (36.46, -115.76)], 9.0, 0.45),
    ('MT POTOSI',          [(35.95, -115.49), (35.88, -115.45)], 5.0, 0.4),
    ('RED ROCK ESCARPMENT',[(36.08, -115.44), (36.16, -115.46)], 3.0, 0.35),
    ('BLUE DIAMOND HILL',  [(36.06, -115.40), (36.09, -115.37)], 2.2, 0.0),
    ('LAS VEGAS RANGE',    [(36.32, -115.08), (36.40, -115.18), (36.48, -115.24)], 4.5, 0.45),
    ('SHEEP RANGE',        [(36.45, -115.17), (36.58, -115.21), (36.70, -115.24)], 7.0, 0.45),
    ('DESERT RANGE',       [(36.52, -115.42), (36.70, -115.50)], 5.0, 0.4),
    ('PINTWATER RANGE',    [(36.60, -115.60), (36.78, -115.68)], 4.5, 0.4),
    ('SPOTTED RANGE',      [(36.62, -115.86), (36.76, -115.92)], 4.0, 0.4),
    ('FRENCHMAN MOUNTAIN', [(36.12, -114.99), (36.19, -114.97), (36.24, -114.96)], 2.6, 0.45),
    ('MUDDY MOUNTAINS',    [(36.22, -114.78), (36.32, -114.68), (36.42, -114.58)], 6.5, 0.45),
    ('DRY LAKE RANGE',     [(36.42, -114.90), (36.56, -114.86)], 3.0, 0.4),
    ('ARROW CANYON RANGE', [(36.55, -114.98), (36.75, -114.95)], 3.0, 0.4),
    ('RIVER MOUNTAINS',    [(36.02, -114.90), (36.09, -114.86)], 3.0, 0.4),
    ('BLACK MOUNTAINS AZ', [(36.00, -114.65), (35.80, -114.60), (35.60, -114.58)], 5.5, 0.45),
    ('ELDORADO MOUNTAINS', [(35.95, -114.80), (35.78, -114.78), (35.60, -114.76)], 4.5, 0.45),
    ('MCCULLOUGH RANGE',   [(35.98, -115.04), (35.85, -115.06), (35.70, -115.10), (35.55, -115.12)], 5.0, 0.4),
    ('BIRD SPRING RANGE',  [(35.92, -115.38), (35.80, -115.34), (35.68, -115.38)], 3.5, 0.4),
    ('LUCY GRAY MOUNTAINS',[(35.62, -115.22), (35.55, -115.26)], 3.0, 0.4),
    ('SPRING RANGE SOUTH', [(35.88, -115.60), (35.75, -115.70)], 4.0, 0.4),
    ('NEWBERRY MOUNTAINS', [(35.45, -114.80), (35.55, -114.75)], 4.0, 0.4),
    ('HIGHLAND RANGE',     [(35.52, -115.00), (35.68, -114.98)], 3.0, 0.4),
    ('MORMON MESA EDGE',   [(36.70, -114.45), (36.78, -114.35)], 3.0, 0.3),
]
# Lake Mead and the water: circles (lat, lon, radius km) and channels (polyline, half width km)
WATER_DISCS = [
    (36.09, -114.77, 6.5),   # Boulder Basin
    (36.13, -114.84, 2.6),   # Las Vegas Bay
    (36.04, -114.79, 2.6),   # Boulder Beach, Hemenway Harbor
    (36.14, -114.68, 3.0),   # toward Boulder Canyon
    (36.11, -114.93, 1.1),   # Lake Las Vegas (made, 1991)
    (36.20, -114.45, 3.0), (36.30, -114.39, 2.4), (36.40, -114.36, 2.4),   # the Overton Arm
    (36.13, -114.50, 3.6), (36.10, -114.40, 3.2),                           # the Virgin Basin
]
WATER_CHANNELS = [
    ([(36.06, -114.74), (36.016, -114.737)], 0.5),                      # Black Canyon to the dam
    ([(36.016, -114.737), (35.95, -114.72), (35.85, -114.68), (35.75, -114.66), (35.60, -114.67)], 0.35),   # the Colorado below the dam
    ([(36.14, -114.68), (36.15, -114.58)], 1.2),                        # Boulder Canyon
    # THE LAKE A LITTLE BIGGER (WORLD 18, 11/30, VAMILY rule 501(a), Paolo: 'we could play with Lake Mead a little bit, maybe
    # make it a little bigger'). MEASURED: the discs left the Overton Arm (135 blocks, ECHO BAY's water) and the Virgin Basin
    # as ponds cut off from Boulder Basin; on the real lake they are one water, joined at the Narrows (Boulder Canyon's east
    # mouth into the Virgin Basin) and where the Overton Arm opens off the Virgin Basin's north shore. These two channels are
    # those real joins, drawn a little wider than the drawn-down lake has them, so a boat goes from BOULDER BEACH to ECHO BAY.
    ([(36.15, -114.58), (36.14, -114.53)], 1.0),                        # the Narrows, into the Virgin Basin
    ([(36.14, -114.48), (36.17, -114.46), (36.20, -114.45)], 1.0),      # the Virgin Basin up into the Overton Arm
    ([(36.20, -114.45), (36.25, -114.42), (36.30, -114.39), (36.40, -114.36)], 0.8),   # the Overton Arm is one long arm, not three pools
]
# the washes: dry channels, sand and tamarisk, slow going
WASHES = [
    ([(36.10, -115.00), (36.11, -114.95), (36.12, -114.88)], 0.5),      # Las Vegas Wash to the Bay
    ([(36.03, -115.06), (36.07, -115.00)], 0.35),                        # Duck Creek
    ([(36.00, -115.00), (36.05, -114.97)], 0.3),                         # Pittman Wash
    ([(36.33, -115.26), (36.27, -115.22)], 0.35),                        # Tule Springs wash
    ([(36.42, -114.96), (36.30, -114.88), (36.22, -114.82)], 0.4),       # California Wash
    ([(36.58, -114.80), (36.48, -114.68)], 0.5),                         # the Muddy River bottoms
    ([(35.85, -114.92), (35.86, -114.98)], 1.2),                         # Eldorado dry lake
    ([(35.78, -115.30), (35.74, -115.30)], 1.1),                         # Jean dry lake
    ([(35.68, -115.31), (35.65, -115.32)], 1.0),                         # Roach dry lake
    ([(36.52, -115.62), (36.56, -115.60)], 1.2),                         # Three Lakes playa
    ([(36.42, -114.84), (36.45, -114.86)], 0.9),                         # Dry Lake
]
# the roads: name, class (1 freeway or US highway, 2 state route, 3 dirt), polyline
ROADS = [
    ('I-15 S',       1, [(36.03, -115.18), (35.94, -115.21), (35.85, -115.29), (35.78, -115.33), (35.68, -115.36), (35.61, -115.39), (35.52, -115.42), (35.30, -115.55), (35.15, -115.75)]),   # on to Baker: past the rim at 384 m
    ('I-15 N',       1, [(36.24, -115.07), (36.28, -115.02), (36.35, -114.94), (36.42, -114.86), (36.52, -114.76), (36.60, -114.68), (36.72, -114.55), (36.85, -114.40), (37.00, -114.20)]),
    ('US-95 NW',     1, [(36.24, -115.26), (36.30, -115.37), (36.38, -115.48), (36.46, -115.58), (36.57, -115.67), (36.66, -115.99), (36.72, -116.20), (36.80, -116.45)]),   # on to Beatty
    ('I-515 / US-93',1, [(36.08, -115.03), (36.04, -114.98), (35.97, -114.92)]),                 # Boulder Highway to Railroad Pass
    ('I-11 / US-93', 1, [(35.97, -114.92), (35.95, -114.86), (35.97, -114.80), (36.00, -114.76), (36.015, -114.74), (35.99, -114.70), (35.90, -114.62), (35.75, -114.55), (35.45, -114.20), (35.30, -113.95)]),   # the Boulder City bypass, the dam bridge, Arizona
    ('US-93 OLD',    2, [(35.97, -114.92), (35.98, -114.84), (36.00, -114.80), (36.016, -114.737)]),   # through Boulder City to the dam's crest
    ('US-95 S',      1, [(35.97, -114.92), (35.90, -114.95), (35.80, -114.95), (35.65, -114.93), (35.47, -114.92), (35.35, -114.90), (35.10, -114.85)]),
    ('NV-160',       2, [(36.03, -115.26), (36.05, -115.40), (36.02, -115.50), (36.08, -115.62), (36.15, -115.80), (36.21, -115.98), (36.25, -116.10), (36.30, -116.40)]),
    ('NV-159',       2, [(36.16, -115.33), (36.13, -115.43), (36.07, -115.45), (36.05, -115.40)]),
    ('NV-157 KYLE',  2, [(36.30, -115.37), (36.28, -115.50), (36.26, -115.64)]),
    ('NV-156 LEE',   2, [(36.46, -115.58), (36.40, -115.66), (36.33, -115.68)]),
    ('NV-158',       2, [(36.26, -115.64), (36.33, -115.68)]),
    ('NV-147 LAKE MEAD BLVD', 2, [(36.20, -115.08), (36.18, -114.95), (36.17, -114.85), (36.20, -114.75), (36.24, -114.62), (36.30, -114.52), (36.37, -114.45), (36.43, -114.43), (36.50, -114.42), (36.54, -114.44)]),
    ('NV-169 VALLEY OF FIRE', 2, [(36.43, -114.43), (36.43, -114.52)]),
    ('ECHO BAY RD',    2, [(36.30, -114.52), (36.31, -114.43)]),
    ('NV-168 MOAPA',   2, [(36.64, -114.63), (36.68, -114.60)]),
    ('NV-564 LAKE MEAD PKWY', 2, [(36.05, -115.00), (36.10, -114.93), (36.08, -114.86), (36.04, -114.80)]),
    ('LAKESHORE RD', 2, [(36.04, -114.80), (36.09, -114.84), (36.14, -114.88), (36.17, -114.85)]),
    ('NV-146 ST ROSE', 2, [(36.01, -115.03), (36.02, -115.18)]),
    ('NV-161 GOODSPRINGS', 2, [(35.78, -115.33), (35.83, -115.43), (35.82, -115.62)]),
    ('NV-165 NELSON', 2, [(35.95, -114.86), (35.85, -114.80), (35.71, -114.83)]),
    ('NV-604 LV BLVD N', 2, [(36.24, -115.07), (36.30, -115.00), (36.37, -114.93)]),
    ('CORN CREEK RD',  3, [(36.38, -115.48), (36.44, -115.36)]),
    ('COTTONWOOD TRAIL', 3, [(36.02, -115.50), (35.93, -115.45), (35.83, -115.43)]),
    ('POWERLINE RD',   3, [(36.14, -114.88), (36.20, -114.90), (36.20, -114.75)]),
    ('ELDORADO RANCH RD', 3, [(35.86, -114.95), (35.80, -114.98)]),
    ('GASS PEAK RD',   3, [(36.37, -114.93), (36.42, -115.10), (36.40, -115.18)]),
    ('MERCURY HWY',    2, [(36.66, -115.99), (36.72, -116.08), (36.78, -116.15), (36.95, -116.25)]),   # into the proving ground
    ('CREECH RD',      2, [(36.57, -115.67), (36.59, -115.68)]),
]
# patches of ground: (lat, lon, radius km, code)
PATCHES = [
    # the outer city past the valley's rim, where the real one keeps going
    (36.17, -115.35, 5.5, 'b'), (36.27, -115.28, 4.5, 'b'), (36.28, -115.15, 4.0, 'b'), (36.26, -115.04, 2.5, 'b'),
    (36.16, -115.03, 3.5, 'b'), (36.08, -115.02, 3.5, 'b'), (36.04, -114.98, 4.0, 'b'), (35.98, -115.08, 3.0, 'b'),
    (35.96, -115.03, 2.2, 'b'), (36.03, -115.26, 4.5, 'b'), (35.99, -115.20, 2.5, 'b'), (36.08, -115.35, 3.0, 'b'),
    (36.11, -114.93, 2.0, 'g'), (36.06, -115.07, 0.9, 'g'), (35.99, -115.19, 1.0, 'g'), (36.43, -115.33, 1.0, 'g'),
    (36.32, -115.27, 0.7, 'g'), (36.03, -115.03, 1.3, 'i'), (35.97, -115.13, 0.9, 'a'), 
    (36.37, -114.93, 2.0, 'i'), (36.39, -114.96, 1.6, 'l'), (35.94, -115.21, 0.9, 'i'), (36.07, -115.38, 0.8, 'i'),
    (36.05, -115.40, 0.35, 't'), (35.83, -115.43, 0.5, 't'), (35.82, -115.62, 0.7, 't'), (36.13, -115.43, 0.35, 'x'),
    (35.98, -114.83, 2.2, 'b'), (35.98, -114.84, 0.5, 'x'), (35.95, -114.86, 0.9, 'a'), (35.97, -114.85, 0.5, 'g'),
    (36.016, -114.737, 0.8, 'p'), (35.97, -114.92, 0.45, 'x'), (36.08, -114.84, 0.5, 'p'),   # the Eldorado disc (35.80, -114.98, 3.0) is the solar side's plants now (SOLAR ONE 12/15)
    (36.09, -114.87, 0.5, 'p'), (36.05, -114.80, 0.6, 'x'), (36.12, -114.86, 0.4, 'x'),
    (35.78, -115.33, 0.7, 'x'), (35.76, -115.32, 0.5, 'i'), (35.77, -115.34, 0.5, 'a'),
    (35.61, -115.39, 1.0, 'x'), (35.59, -115.40, 0.6, 'p'),
    (36.21, -115.98, 5.0, 'b'), (36.20, -115.97, 0.7, 'x'), (36.57, -115.67, 1.5, 't'), (36.59, -115.68, 1.6, 'a'),
    (36.66, -115.99, 1.2, 'i'), (36.68, -114.60, 1.2, 't'), (35.47, -114.92, 0.9, 't'), (36.44, -115.36, 0.4, 'g'),
    (36.26, -115.64, 0.5, 'g'), (35.71, -114.83, 0.4, 't'), (36.43, -114.52, 0.5, 'x'),
    (36.72, -114.55, 0.9, 't'), (36.20, -114.92, 0.3, 'x'), (36.31, -114.43, 0.5, 'x'), (36.54, -114.44, 0.8, 't'),
]
# the places: name, lat, lon, tier (camp / town / fortress), role, one line of what it is
# THE THREE SIZES, BATTLE BROTHERS' WAY (WORLD [the three sizes of place], 10/25, from the coordinator's NOTE: Grok's 10/25
# answer, reference/library/grok/GROK_ASK_118_MAP_SIZE_NUMBERS_2026_10_25.md, 'cite as source: Grok, unverified, plus your own
# check'): a typical Battle Brothers map holds 17 settlements, 2 city halls, 3 town halls, 6 village halls, 2 strongholds,
# 2 castles, 2 fortified manors: by size 4 large, 5 middle, 8 small. MEASURED here before: the region's 21 bases were 0
# large, 4 middle, 17 small, so a man who left the valley never met a big friendly place in 190 km; the six big places out
# here were all held ground to fight (the dam, the intake, the solar fields, Creech, Mercury, Ivanpah), Battle Brothers'
# military six. NOW the region's two biggest real towns are its two cities (fortress, the large size): PAHRUMP (about
# 44,000 people at the last count, the biggest town in Nye County) and BOULDER CITY (about 15,000, the dam's own town);
# the census figures are the real world's, the sizes are this file's (draft). records/BOHEMIA_WORLD_THE_PLACE_IN_THE_DARK_
# THE_ROSTER_SAID_AND_THE_SIZES_10_25_26.md section 3.
PLACES = [
    ('HENDERSON',          36.040, -114.981, 'town',     'base',  'Water Street; the second city, its own grid and its own mind'),
    ('BOULDER CITY',       35.979, -114.832, 'fortress', 'base',  'the dam builders\' town; no casinos by law, water from the lake'),
    ('HOOVER DAM',         36.016, -114.737, 'fortress', 'fight', 'the powerhouse, a hundred and ninety thousand batteries a second when the river gives, the one wall that never fell'),
    ('RAILROAD PASS',      35.970, -114.920, 'camp',     'base',  'the oldest casino licence in Nevada at the pass to the lake'),
    ('LAKE BOHEMIA',       36.102, -114.930, 'camp',     'base',  'a made lake behind an earthen dam; the resorts round it'),
    ('BOULDER BEACH',      36.050, -114.800, 'camp',     'base',  'the marina, the beach, the boats the lake left on the mud'),
    ('BOHEMIA BAY',        36.120, -114.860, 'camp',     'fight', 'the drowned marina; the ramp ends in air since the water fell'),
    ('THE INTAKE',         36.080, -114.840, 'fortress', 'fight', 'Intake No. 3, the straw at the bottom of the lake; the pumps that lift the city\'s water a thousand feet'),
    ('ELDORADO SOLAR',     35.800, -114.980, 'fortress', 'fight', 'two thousand acres of panels in the dry lake valley; the batteries\' mint'),
    ('NELSON',             35.710, -114.830, 'camp',     'base',  'Eldorado Canyon; the gold camp with the worst reputation on the river'),
    ('APEX',               36.370, -114.930, 'camp',     'base',  'the industrial park on the 15; where the trucks turned off'),
    ('APEX LANDFILL',      36.390, -114.960, 'camp',     'fight', 'the biggest landfill in the country, 2,200 acres; it still vents'),
    ('SLOAN',              35.940, -115.210, 'camp',     'base',  'the limestone quarry and the rail siding south of the valley'),
    ('JEAN',               35.780, -115.330, 'camp',     'base',  'two casinos at an off-ramp, the prison behind them, a dry lake'),
    ('GOODSPRINGS',        35.830, -115.430, 'camp',     'base',  'the Pioneer Saloon, 1913; a lead and zinc camp that never quite died'),
    ('SANDY VALLEY',       35.820, -115.620, 'camp',     'base',  'the valley over the pass; ranches and a strip for small planes'),
    ('BLUE DIAMOND',       36.050, -115.400, 'camp',     'base',  'a gypsum company town under the hill the mine ate'),
    ('RED ROCK',           36.130, -115.430, 'camp',     'fight', 'the visitor centre at the escarpment; the loop road'),
    ('MT CHARLESTON LODGE',36.260, -115.640, 'camp',     'base',  'the lodge at the top of Kyle Canyon; snow in the desert'),
    ('CORN CREEK',         36.440, -115.360, 'camp',     'base',  'the refuge headquarters; the springs; the road into the Sheep Range'),
    ('TULE SPRINGS',       36.320, -115.270, 'camp',     'fight', 'the fossil beds: mammoth, camel, dire wolf, the lab\'s own source'),
    ('GYPSUM CAVE',        36.200, -114.920, 'camp',     'fight', 'the cave under Frenchman where the ground sloth dung was found'),
    ('INDIAN SPRINGS',     36.570, -115.670, 'town',     'base',  'the town on the 95 at the foot of the range; the drones\' town'),
    ('CREECH',             36.590, -115.680, 'fortress', 'fight', 'the drone base; the hangars; the one place the war was flown from'),
    ('MERCURY',            36.660, -115.990, 'fortress', 'fight', 'the test site\'s gate town; the proving ground behind the fence'),
    ('PAHRUMP',            36.210, -115.980, 'fortress', 'base',  'the valley over the Spring Mountains; wells, lots, no law to speak of'),
    ('PRIMM',              35.610, -115.390, 'town',     'base',  'three casinos and an outlet mall at the state line; the lottery store'),
    ('IVANPAH SOLAR',      35.590, -115.400, 'fortress', 'fight', 'the three towers; the mirrors; the light you can see from the pass'),
    ('MOAPA',              36.680, -114.600, 'camp',     'base',  'the river town and the travel plaza on the 15'),
    ('SEARCHLIGHT',        35.470, -114.920, 'camp',     'base',  'a gold town on the 95 going south; the casino, the gas, the dust'),
    ('VALLEY OF FIRE',     36.430, -114.520, 'camp',     'fight', 'the red sandstone; the road through it to the Overton Arm'),
    ('ECHO BAY',           36.310, -114.430, 'camp',     'base',  'the marina on the Overton Arm; the hotel the water left behind'),
    ('GLENDALE',           36.720, -114.550, 'camp',     'base',  'the junction where the 93 leaves the 15 for the north'),
    ('OVERTON',            36.540, -114.440, 'camp',     'base',  'the town at the top of the arm; the Lost City museum; the farms the lake drowned'),
    ('GASS PEAK',          36.400, -115.180, 'camp',     'fight', 'the towers on the peak north of the city; the whole valley under you'),
    # __THE_MISSING_REAL_PLACES__ (WORLD TEN 11/6, VAMILY rule 409(c), ask line 458): Pocket City 2's eco research lab and its large
    # power plant, as the real valley has them (records/target/bb/real_places.json carries their real story, sources, finds, feed).
    # THE LAB: the beasts law s3 puts it on the fossil beds; the ground is real (the monument's south-east edge, where the city meets
    # it), the building is ours. LENZIE STATION: NV Energy's Chuck Lenzie gas plant at Apex (36.383719 N, 114.9218 W, GEM), the mint
    # past the city if batteries are the money.
    ('TULE SPRINGS LAB',   36.305, -115.235, 'fortress', 'fight', 'the lab on the fossil beds; the pens the dire wolf and the mammoth calf walked out of when the dollar died'),
    ('LENZIE STATION',     36.3837, -114.9218, 'fortress', 'fight', 'the big gas plant at Apex; three turbines and no gas; whoever gets one turning prints money'),
    # WORLD 14 (11/9, VAMILY rule 440(c), rule 409(c)'s 'the ranch' and 'the campground and RV park'): two more missing places on the
    # real land past the rim. SPRING MOUNTAIN RANCH: the state park's historic ranch in Red Rock (36.06972 N, 115.45056 W, Wikipedia's
    # infobox; TopoZone 36.06969, -115.45667), a working ranch from the 1870s, owned by Howard Hughes in the 1960s. CALLVILLE BAY: the
    # Lake Mead campground (52 sites, the NPS) and its concession RV park (36.143263 N, 114.725594 W, the listings agree).
    ('SPRING MOUNTAIN RANCH', 36.0697, -115.4506, 'camp', 'fight', 'the old ranch in Red Rock: the corrals, the long barn, the last cattle in the valley, the hay under the cliffs'),
    ('CALLVILLE BAY',      36.1433, -114.7256, 'camp',     'fight', 'the campground and the RV park on the lake: fifty-two sites, the motorhomes that never left, the marina on the mud'),
]
# beyond the rim: real places the roads go on to, named at the edge with their distance
BEYOND = [
    ('MESQUITE',      36.805, -114.067, 'I-15 N',   'the last town before Utah'),
    ('ST GEORGE',     37.096, -113.568, 'I-15 N',   'Utah'),
    ('BEATTY',        36.908, -116.759, 'US-95 NW', 'Death Valley\'s door'),
    ('TONOPAH',       38.067, -117.230, 'US-95 NW', 'the silver town'),
    ('DEATH VALLEY JUNCTION', 36.302, -116.414, 'NV-160', 'past Pahrump'),
    ('BAKER',         35.272, -116.073, 'I-15 S',   'the thermometer'),
    ('BARSTOW',       34.896, -117.022, 'I-15 S',   'California'),
    ('LAUGHLIN',      35.168, -114.573, 'US-95 S',  'the river casinos'),
    ('KINGMAN',       35.189, -114.053, 'I-11 / US-93', 'Arizona'),
    ('ELY',           39.248, -114.889, 'I-15 N',   'the 93 north'),
]

# =====================================================================================
# THE SOLAR SIDE (SOLAR ONE 12/15, VAMILY rule 647, ask row 1183; Paolo 12/15: 'one side of the, like, of Vegas is
# going to be, like, all solar panels... that's what Elon Musk was talking about... Bohemia is, like, on the border of
# that... I want to see way more flat land on the side of the map that the solar panels are on... a lot still do').
# Record: records/BOHEMIA_SOLAR_ONE_THE_SOLAR_SIDE_AND_THE_BIG_COURSE_12_15_26.md.
# WHICH SIDE, MEASURED ON THIS FILE: the real fields are south-east of the city in the Eldorado Valley (Copper Mountain,
# Boulder Solar, Techren, Nevada Solar One, the Eldorado and McCullough substations, on Boulder City's 107,500-acre
# transfer area) and north-east at Apex and Moapa (Harry Allen, Dry Lake, Gemini). Here the Eldorado Valley is open
# desert at x 85 to 118, y 100 to 175, between the McCullough Range (x 50 to 90) and the Eldorado Mountains (x 122+),
# with the dry lake in the middle; the north-east is the Apex industrial park, the landfill and the Muddy Mountains. So
# the south-east it is, and the McCullough's north half is the only thing between the valley's south edge and the
# sea: it goes flat (his 'way more flat land'), its south tail stays as the sea's south-west shore.
# THE LOBE: cells in the real orientation (north y0, east +x), the valley box is x 0..95, y 0..95. Its north edge is the
# valley's south edge, so the city sits on the border of the sea.
SOLAR_LOBE = [(40, 96), (104, 96), (112, 100), (116, 112), (118, 130), (117, 150), (114, 166), (106, 176), (94, 176),
              (80, 171), (70, 165), (63, 156), (54, 147), (44, 139), (34, 132), (30, 122), (33, 110), (37, 101)]
SOLAR_HUB = (93, 119)      # the collector yard: SCE Eldorado, LADWP McCullough and Marketplace stand together about 10 miles
                           # south-west of Boulder City (one 500 kV complex, Path 62); the lines out of every plant meet here
SOLAR_TRUNKS = [           # the lines leading out: real corridors, from the hub
    ('TO THE CITY WEST', [SOLAR_HUB, (80, 108), (62, 98), (58, 92)]),       # north-west over the old McCullough into the valley
    ('TO THE CITY EAST', [SOLAR_HUB, (96, 104), (94, 92)]),                 # north, along the 95 corridor into Henderson
    ('TO THE DAM',       [SOLAR_HUB, (110, 108), (124, 96), (140, 86), (147, 82)]),   # north-east past Boulder City to the dam (Mead)
    ('TO IVANPAH',       [SOLAR_HUB, (60, 138), (30, 160), (4, 196)]),      # south-west down the I-15 side to the towers (2013 220 kV)
]
SOLAR_SALT = 0x50a1

def point_in_poly(px, py, poly):
    inside = False
    j = len(poly) - 1
    for i in range(len(poly)):
        xi, yi = poly[i]; xj, yj = poly[j]
        if ((yi > py) != (yj > py)) and (px < (xj - xi) * (py - yi) / (yj - yi + 1e-12) + xi): inside = not inside
        j = i
    return inside

def solar_lobe_mask():
    """1 inside the lobe, with a ragged edge two cells deep so the flat does not end on a ruled line"""
    m = bytearray(D * D)
    xs = [p[0] for p in SOLAR_LOBE]; ys = [p[1] for p in SOLAR_LOBE]
    for y in range(min(ys) - 3, max(ys) + 4):
        for x in range(min(xs) - 3, max(xs) + 4):
            if not in_grid(x, y) or in_valley(x, y): continue
            jx = (hash01(x // 2, y // 2, SOLAR_SALT) - 0.5) * 3.0; jy = (hash01(y // 2, x // 2, SOLAR_SALT + 1) - 0.5) * 3.0
            if point_in_poly(x + 0.5 + jx, y + 0.5 + jy, SOLAR_LOBE): m[idx(x, y)] = 1
    return m

def solar_side(grid, road_cells_all):
    """THE SOLAR SIDE, on the grid: the lobe flattened, then the plants laid as fenced rectangles on the flat with a
    cell of open desert between neighbours (the service road and the line corridor), never on a road, a wash, the dry
    lake, the town's edge or a place. Returns the look's own data for the painter (the plants, the hub, the lines)."""
    lobe = solar_lobe_mask()
    flat = 0
    for k in range(D * D):
        if lobe[k] and grid[k] in (ord('h'), ord('^')): grid[k] = ord('.'); flat += 1
    near_road = set()
    for (x, y) in road_cells_all:
        for dx in (-1, 0, 1):
            for dy in (-1, 0, 1): near_road.add((x + dx, y + dy))
    hub_cells = set((SOLAR_HUB[0] + dx, SOLAR_HUB[1] + dy) for dx in (-1, 0, 1, 2) for dy in (-1, 0, 1, 2))
    place_cells = set()
    for name, la, lo, tier, role, what in PLACES:
        cx, cy = cell_of(la, lo)
        for dx in range(-2, 3):
            for dy in range(-2, 3): place_cells.add((int(math.floor(cx)) + dx, int(math.floor(cy)) + dy))
    trunk_cells = set()
    for n, pts in SOLAR_TRUNKS:
        for i in range(len(pts) - 1):
            ax, ay = pts[i]; bx, by = pts[i + 1]
            for c in supercover_line(ax + 0.5, ay + 0.5, bx + 0.5, by + 0.5): trunk_cells.add(c)
    def free(x, y):
        if not in_grid(x, y) or in_valley(x, y): return False
        k = idx(x, y)
        if not lobe[k] or grid[k] != ord('.'): return False
        if (x, y) in near_road or (x, y) in hub_cells or (x, y) in place_cells: return False
        if x == SOLAR_HUB[0]: return False     # the spine: one corridor north to south through the field, its road and its line
        if (x, y) in trunk_cells: return False # the trunks keep their own cleared corridor (the plants were built round the lines)
        return y >= N + 1                      # one cell of open ground between the last house and the first fence
    plants, used = [], set()
    y = N + 1; band = 0
    while y < 180:
        bh = 5 + int(hash01(band, 7, SOLAR_SALT + 3) * 5)          # a band of plants 5 to 9 cells deep (2 to 3.5 km)
        x = 28 + int(hash01(band, 9, SOLAR_SALT + 5) * 4); col = 0
        while x < 120:
            bw = 6 + int(hash01(band * 31 + col, 11, SOLAR_SALT + 7) * 8)   # 6 to 13 wide: Copper Mountain 3 is about 7 x 6
            rect = [(cx, cy) for cy in range(y, y + bh) for cx in range(x, x + bw)]
            ok = [c for c in rect if free(*c) and c not in used]
            skip = hash01(band * 17 + col, 13, SOLAR_SALT + 9) < 0.10        # a lot never built, or stripped to the dirt
            if len(ok) >= 0.72 * len(rect) and not skip:
                xs = [c[0] for c in ok]; ys = [c[1] for c in ok]
                pid = len(plants)
                for c in ok: used.add(c); grid[idx(*c)] = ord('p')
                # the plant's substation: on its north fence, the cell nearest the spine, under the band's feeder line
                top = min(ys); toprow = [c for c in ok if c[1] == top] or ok
                sx, sy = min(toprow, key=lambda c: abs(c[0] - SOLAR_HUB[0]))
                dcity = min(ys) - N                                           # blocks from the valley's south edge
                rows = 'ns' if hash01(pid, 17, SOLAR_SALT + 11) < 0.22 else 'ew'
                worn = round(min(0.45, 0.04 + 0.16 * hash01(pid, 19, SOLAR_SALT + 13) + (0.22 if dcity < 6 else 0.10 if dcity < 14 else 0.0)), 3)
                plants.append({'id': pid, 'x0': min(xs), 'y0': min(ys), 'x1': max(xs), 'y1': max(ys), 'cells': len(ok),
                               'rows': rows, 'worn': worn, 'sub': [sx, sy], 'band': band, 'feederY': y - 0.5})
            x += bw + 1; col += 1
        y += bh + 1; band += 1
    # STRIPPED: the two plants nearest the city were the scavengers' first (the record's realism: cable and panels are
    # the first thing taken from an unguarded solar farm); their glass is gone, the posts stand in their rows
    for p in sorted(plants, key=lambda p: (p['y0'], p['x0']))[:2]: p['stripped'] = True; p['worn'] = 1.0
    for c in hub_cells:
        if in_grid(*c) and not in_valley(*c) and grid[idx(*c)] not in (ord('~'),): grid[idx(*c)] = ord('p')
    # the lines: the trunks from the hub out of the field (to the city, the dam and Ivanpah)
    lines = [{'name': n, 'kv': 500 if i < 3 else 220, 'pts': [[p[0] + 0.5, p[1] + 0.5] for p in pts]} for i, (n, pts) in enumerate(SOLAR_TRUNKS)]
    # THE COLLECTOR LINES RUN WHERE THE ROADS RUN: one feeder along the open strip north of each band of plants, from its
    # farthest plant to the spine, and the spine north and south down the hub's column; every plant's substation sits on
    # its north fence under its band's feeder (a short drop, never a line across another plant)
    hx = SOLAR_HUB[0] + 0.5
    bands = {}
    for p in plants: bands.setdefault(p['band'], []).append(p)
    ys_f = []
    for b, ps in sorted(bands.items()):
        fy = ps[0]['feederY'] + 0.5
        xs_l = [q['sub'][0] + 0.5 for q in ps] + [hx]
        if min(xs_l) < hx: lines.append({'name': 'FEEDER %d W' % b, 'kv': 34.5, 'pts': [[min(xs_l), fy], [hx, fy]]})
        if max(xs_l) > hx: lines.append({'name': 'FEEDER %d E' % b, 'kv': 34.5, 'pts': [[hx, fy], [max(xs_l), fy]]})
        ys_f.append(fy)
    if ys_f:
        lines.append({'name': 'THE SPINE', 'kv': 230, 'pts': [[hx, min(ys_f + [SOLAR_HUB[1] + 0.5])], [hx, max(ys_f + [SOLAR_HUB[1] + 0.5])]]})
    for p in plants: p['subTo'] = [p['sub'][0] + 0.5, p['feederY'] + 0.5]
    cells = sum(p['cells'] for p in plants)
    lobe_cells = sum(lobe)
    return lobe, {
        'lane': 'SOLAR ONE', 'rule': 647, 'askRow': 1183, 'record': 'records/BOHEMIA_SOLAR_ONE_THE_SOLAR_SIDE_AND_THE_BIG_COURSE_12_15_26.md',
        'draft': True, 'orientation': 'REAL cells (north y0, east +x), like everything in this file; engine/bohemia_region_land.js solarSide(compass) mirrors x',
        'lobeRows': rle_rows(lobe, D, D, lambda v: 'L' if v else '-'),
        'hub': list(SOLAR_HUB), 'hubName': 'THE COLLECTOR YARD (Eldorado, McCullough and Marketplace in one fence)',
        'plants': plants, 'lines': lines,
        'numbers': {'lobeCells': lobe_cells, 'lobeKm2': round(lobe_cells * (METRES_PER_CELL / 1000.0) ** 2), 'hillsMadeFlat': flat,
                    'plants': len(plants), 'panelCells': cells, 'panelKm2': round(cells * (METRES_PER_CELL / 1000.0) ** 2),
                    'panelAcres': round(cells * (METRES_PER_CELL ** 2) / 4046.86), 'gigawattsAt5AcresAMegawatt': round(cells * (METRES_PER_CELL ** 2) / 4046.86 / 5 / 1000, 1),
                    'stripped': sum(1 for p in plants if p.get('stripped')), 'trackers': sum(1 for p in plants if p['rows'] == 'ns')},
        'why': 'the look the painter draws (slices/BOHEMIA_CITY_WORLD.html vbCore and vbView): every plant a fenced rectangle of panel rows, '
               'fixed racks in east-west rows tilted south (ew) or trackers in north-south rows frozen where the power died (ns), a gravel '
               'service road every two blocks and inside the fence, its substation on the cell nearest the hub, worn: the share of its rows '
               'dusty, cracked, down or taken (the nearest the city the most), stripped: the glass gone and the posts left in their rows. '
               'The quest that needs this ground is not built (rule 647(d)); the record lists what it will need.'}

# =====================================================================================
# THE ONE BIG COURSE (SOLAR ONE 12/15, VAMILY rule 650, ask row 1188; Paolo 12/15: 'I want to see like one big golf course
# on the map, bro. That was huge. I haven't seen that.'). Record: the solar side's record, section THE COURSE.
# WHICH AND WHY, REALISM FIRST: the valley's own canon (Paolo 7/5, FOOD OVER BMX and THE GOLF DECAY LAW) plowed every dead
# course into farms and kept ONE operational, '[PENDING: does someone powerful keep it]'. Real Las Vegas let its courses go
# (Badlands 2016, Silverstone 2015, Black Mountain 2017; AB 356 bans Colorado River water on nonfunctional turf from 2027; the
# golf water budget cut from 6.3 to 4.0 acre-feet an acre in 2024), so a green course in 2050 needs its OWN water. The one
# place in the region with water nobody else can touch is the made lake behind its earthen dam (LAKE BOHEMIA, the real Lake
# Las Vegas: a private lake, its resorts' courses watered from it). So the one course is KEPT GREEN, by whoever holds that
# lake, beside a city that rations water: that is the morbid part, and the map says it in colour, never in words.
# THE SIZE, at the map's own drawn scale (a block is 96 m on the glass, the houses drawn to it): a par 4 is about 370 m, so
# 3.8 blocks; eighteen holes in six lanes of three, the way the desert courses are routed (parallel fairways, a lane out and
# a lane back), 13 x 14 blocks with the clubhouse, the car park and the range: the size of many city blocks, readable from the
# far stop. Cells in the real orientation (north y0, east +x).
GOLF_AT = (99, 41)            # the course's north-west corner, on the open ground north of the resort patch
GOLF_W, GOLF_H = 13, 14
GOLF_PARS = [4, 5, 3, 4, 4, 3, 4, 5, 4, 4, 3, 5, 4, 4, 3, 4, 5, 4]   # par 72: four par 3s, four par 5s
GOLF_LEN = {3: 1.7, 4: 3.7, 5: 5.0}                                     # blocks at 96 m drawn: 160 m, 355 m, 480 m
GOLF_SALT = 0x601f

def golf_course(grid, road_cells_all):
    """the one big course on the grid ('g', the hills inside its fence made flat) and its look for the painter"""
    x0, y0 = GOLF_AT
    roads = set(road_cells_all)
    holes, bunkers, ponds, paths, trees = [], [], [], [], []
    lanes = [x0 + 1.15 + i * 2.15 for i in range(6)]
    top, bot = y0 + 0.7, y0 + GOLF_H - 2.3                 # the bottom two rows hold the clubhouse, the car park and the range
    n = 0
    for li, lx in enumerate(lanes):
        north = li % 2 == 0
        y = bot if north else top
        # each lane's three holes fit between the lane's ends: a long lane's holes are a little shorter, never past the fence
        lane_len = sum(GOLF_LEN[GOLF_PARS[n + q]] for q in range(3)) + 2 * 0.6
        fit = min(1.0, (bot - top) / lane_len)
        for h in range(3):
            par = GOLF_PARS[n]; L = GOLF_LEN[par] * fit
            sgn = -1 if north else 1
            tee = (lx + (hash01(n, 1, GOLF_SALT) - 0.5) * 0.3, y)
            gy = y + sgn * L
            green = (lx + (hash01(n, 2, GOLF_SALT) - 0.5) * 0.5, gy)
            if par == 3: mid = ((tee[0] + green[0]) / 2, (tee[1] + green[1]) / 2)
            else:
                lat = (hash01(n, 3, GOLF_SALT) - 0.5) * 1.1     # the dogleg, a half block either way
                mid = (lx + lat, y + sgn * L * 0.62)
            holes.append({'n': n + 1, 'par': par, 'tee': [round(tee[0], 2), round(tee[1], 2)], 'mid': [round(mid[0], 2), round(mid[1], 2)], 'green': [round(green[0], 2), round(green[1], 2)]})
            # the bunkers: two by the green's front, one in the fairway's landing zone on the long holes
            for side in (-1, 1):
                if hash01(n, 10 + side, GOLF_SALT) < 0.8:
                    bunkers.append([round(green[0] + side * 0.17, 2), round(green[1] - sgn * 0.08, 2), round(0.07 + 0.04 * hash01(n, 12 + side, GOLF_SALT), 3)])
            if par > 3:
                fb = (mid[0] + (0.22 if hash01(n, 14, GOLF_SALT) < 0.5 else -0.22), mid[1] + sgn * 0.2)
                bunkers.append([round(fb[0], 2), round(fb[1], 2), 0.09])
            # the ponds, between lanes, guarding four greens
            if n in (2, 6, 10, 15):
                py_ = min(max(green[1] + sgn * 0.3, y0 + 0.75), y0 + GOLF_H - 2.6)
                ponds.append([round(green[0] + (1.05 if li < 5 else -1.05), 2), round(py_, 2), round(0.38 + 0.12 * hash01(n, 15, GOLF_SALT), 2)])
            # the cart path, down the hole's right side, tee to green
            off = 0.34 if north else -0.34
            paths.append([[round(tee[0] + off, 2), round(tee[1], 2)], [round(mid[0] + off, 2), round(mid[1], 2)], [round(green[0] + off, 2), round(green[1], 2)]])
            # the trees: a row between this lane and the next, never on a fairway
            for k in range(int(L * 3)):
                ty = y + sgn * (k + 0.5) / 3.0
                if hash01(n, 20 + k, GOLF_SALT) < 0.7: trees.append([round(lx + 1.07 + (hash01(n, 40 + k, GOLF_SALT) - 0.5) * 0.25, 2), round(ty, 2)])
            y = gy + sgn * 0.6 * fit; n += 1
        # each lane's turn: the path across to the next lane's first tee
        if li < 5:
            nx = lanes[li + 1]; ey = top if north else bot
            paths.append([[round(lx + (0.34 if north else -0.34), 2), round(ey, 2)], [round(nx + (-0.34 if north else 0.34), 2), round(ey, 2)]])
    club = [x0 + 0.4, y0 + GOLF_H - 1.6, x0 + 3.4, y0 + GOLF_H - 0.7]            # the clubhouse: pro shop, grill, the locker rooms
    park = [x0 + 3.8, y0 + GOLF_H - 1.7, x0 + 7.6, y0 + GOLF_H - 0.5]            # the car park
    rng = [x0 + 8.2, y0 + GOLF_H - 1.9, x0 + GOLF_W - 0.4, y0 + GOLF_H - 0.4]   # the driving range, its tee line west
    paths.append([[club[2], (club[1] + club[3]) / 2], [lanes[0] + 0.34, bot]])
    paths.append([[club[2], (club[1] + club[3]) / 2], [lanes[5] - 0.34, bot]])
    cells = 0
    for yy in range(y0, y0 + GOLF_H):
        for xx in range(x0, x0 + GOLF_W):
            if not in_grid(xx, yy) or in_valley(xx, yy) or (xx, yy) in roads: continue
            k = idx(xx, yy)
            if grid[k] in (ord('.'), ord('h'), ord('^'), ord('g')): grid[k] = ord('g'); cells += 1   # the wash keeps its channel through the course (the rain raft rides it)
    return {
        'lane': 'SOLAR ONE', 'rule': 650, 'askRow': 1188, 'draft': True,
        'record': 'records/BOHEMIA_SOLAR_ONE_THE_SOLAR_SIDE_AND_THE_BIG_COURSE_12_15_26.md',
        'name': 'THE LAKE COURSE', 'by': 'LAKE BOHEMIA', 'kept': 'green',
        'keptWhy': 'the made lake behind its earthen dam is the one water in the region nobody else can touch; whoever holds it keeps '
                   'these eighteen holes green while the city rations what it drinks (realism: the real valley let its courses die for water; '
                   'the valley\'s canon, Paolo 7/5, kept exactly one operational and plowed the rest into farms)',
        'rect': [x0, y0, x0 + GOLF_W - 1, y0 + GOLF_H - 1], 'cells': cells, 'par': sum(GOLF_PARS),
        'holes': holes, 'bunkers': bunkers, 'ponds': ponds, 'paths': paths, 'trees': trees,
        'clubhouse': [round(v, 2) for v in club], 'parking': [round(v, 2) for v in park], 'range': [round(v, 2) for v in rng],
        'orientation': 'REAL cells (north y0, east +x); engine/bohemia_region_land.js golfCourse(compass) mirrors x'}

# =====================================================================================
# THE RASTER
# =====================================================================================
def seg_dist_km(lat, lon, a, b):
    """distance in km from a point to a segment, in the flat km frame"""
    ax, ay = (a[1] - LON0) * KM_PER_DEG_LON, (a[0] - LAT0) * KM_PER_DEG_LAT
    bx, by = (b[1] - LON0) * KM_PER_DEG_LON, (b[0] - LAT0) * KM_PER_DEG_LAT
    px, py = (lon - LON0) * KM_PER_DEG_LON, (lat - LAT0) * KM_PER_DEG_LAT
    vx, vy = bx - ax, by - ay
    L2 = vx * vx + vy * vy
    t = 0.0 if L2 == 0 else max(0.0, min(1.0, ((px - ax) * vx + (py - ay) * vy) / L2))
    return math.hypot(px - ax - t * vx, py - ay - t * vy), t

def latlon_of(x, y):
    lon = LON0 + (x - (N - 1) / 2) * METRES_PER_CELL / 1000.0 / KM_PER_DEG_LON
    lat = LAT0 - (y - (N - 1) / 2) * METRES_PER_CELL / 1000.0 / KM_PER_DEG_LAT
    return lat, lon

def in_grid(x, y): return -K <= x < N + K and -K <= y < N + K
def in_valley(x, y): return 0 <= x < N and 0 <= y < N
def idx(x, y): return (y + K) * D + (x + K)

def bbox_cells(pts, pad_km):
    xs, ys = [], []
    for la, lo in pts:
        cx, cy = cell_of(la, lo); xs.append(cx); ys.append(cy)
    pad = pad_km * 1000 / METRES_PER_CELL + 1
    return (max(-K, int(min(xs) - pad)), min(N + K - 1, int(max(xs) + pad)),
            max(-K, int(min(ys) - pad)), min(N + K - 1, int(max(ys) + pad)))

def paint_corridor(grid, pts, hw_km, code, core_frac=0.0, core_code=None, noise=0.35, salt=1):
    x0, x1, y0, y1 = bbox_cells(pts, hw_km * (1 + noise))
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            la, lo = latlon_of(x + 0.5, y + 0.5)
            d = 1e9
            for i in range(len(pts) - 1):
                dd, _ = seg_dist_km(la, lo, pts[i], pts[i + 1]); d = min(d, dd)
            w = hw_km * (1 - noise + 2 * noise * hash01(x // 3, y // 3, salt))
            if d < w:
                grid[idx(x, y)] = ord(code)
                if core_code and d < w * core_frac: grid[idx(x, y)] = ord(core_code)

def paint_disc(grid, lat, lon, r_km, code, noise=0.25, salt=5):
    x0, x1, y0, y1 = bbox_cells([(lat, lon)], r_km * (1 + noise))
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            la, lo = latlon_of(x + 0.5, y + 0.5)
            d = math.hypot((lo - lon) * KM_PER_DEG_LON, (la - lat) * KM_PER_DEG_LAT)
            if d < r_km * (1 - noise + 2 * noise * hash01(x // 2, y // 2, salt)):
                grid[idx(x, y)] = ord(code)

def supercover_line(x0, y0, x1, y1):
    """every cell a segment passes through, 4-connected (Lego: a road never jumps a corner)"""
    cells = []
    dx, dy = x1 - x0, y1 - y0
    steps = int(max(abs(dx), abs(dy)) * 2) + 1
    px, py = int(math.floor(x0)), int(math.floor(y0))
    cells.append((px, py))
    for s in range(1, steps + 1):
        t = s / steps
        nx, ny = int(math.floor(x0 + dx * t)), int(math.floor(y0 + dy * t))
        while (nx, ny) != (px, py):
            if nx != px and ny != py:
                # a diagonal: step the axis that the line crosses first, so the road stays 4-connected
                px += 1 if nx > px else -1
            elif nx != px: px += 1 if nx > px else -1
            else: py += 1 if ny > py else -1
            cells.append((px, py))
    return cells

def road_cells(pts):
    out, seen = [], set()
    for i in range(len(pts) - 1):
        ax, ay = cell_of(*pts[i]); bx, by = cell_of(*pts[i + 1])
        for c in supercover_line(ax + 0.0, ay + 0.0, bx + 0.0, by + 0.0):
            if c not in seen: seen.add(c); out.append(c)
    return out

def build():
    grid = bytearray(b'.' * (D * D))
    road = bytearray(D * D)            # 0 none, 1 freeway/US, 2 state route, 3 dirt
    roadname = {}
    # 1. the city past the rim: where the real one keeps going
    for la, lo, r, code in PATCHES:
        if code == 'b': paint_disc(grid, la, lo, r, 'b', noise=0.3, salt=11)
    # 2. the ranges: hills, and a peak core nobody crosses
    for name, spine, hw, core in RANGES:
        paint_corridor(grid, spine, hw, 'h', core_frac=core, core_code='^', noise=0.35, salt=sum(map(ord, name)))
    # 3. the washes and the dry lakes
    for pts, hw in WASHES: paint_corridor(grid, pts, hw, 's', noise=0.2, salt=23)
    # 4. the water
    for la, lo, r in WATER_DISCS: paint_disc(grid, la, lo, r, '~', noise=0.22, salt=31)
    for pts, hw in WATER_CHANNELS: paint_corridor(grid, pts, hw, '~', noise=0.1, salt=37)
    # the shore: one block of wash_and_shore round every water block
    shore = []
    for y in range(-K, N + K):
        for x in range(-K, N + K):
            if grid[idx(x, y)] == ord('~'): continue
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (-1, -1), (1, -1), (-1, 1)):
                nx, ny = x + dx, y + dy
                if in_grid(nx, ny) and grid[idx(nx, ny)] == ord('~'): shore.append((x, y)); break
    for x, y in shore:
        if grid[idx(x, y)] != ord('^'): grid[idx(x, y)] = ord('s')
    # 5. the places' own ground
    for la, lo, r, code in PATCHES:
        if code != 'b': paint_disc(grid, la, lo, r, code, noise=0.2, salt=41)
    # 5b. THE SOLAR SIDE (SOLAR ONE 12/15, rule 647): the lobe south of the valley flattened and the plants laid on it,
    #     before the roads so a road crosses the field on its own ground and no plant sits on a road
    global SOLAR_OUT
    allroads = []
    for name, cls, pts in ROADS: allroads.extend(c for c in road_cells(pts) if in_grid(*c))
    SOLAR_LOBE_MASK, SOLAR_OUT = solar_side(grid, allroads)
    # 5c. THE ONE BIG COURSE (SOLAR ONE 12/15, rule 650): eighteen holes by the made lake, kept green
    global GOLF_OUT
    GOLF_OUT = golf_course(grid, allroads)
    # the Eldorado Solar office: its own yard in the field, so the place stands on the plant it names
    ex, ey = cell_of(35.800, -114.980)
    for dx in (-1, 0, 1):
        for dy in (-1, 0, 1):
            k = idx(int(math.floor(ex)) + dx, int(math.floor(ey)) + dy)
            if grid[k] in (ord('.'), ord('s')): grid[k] = ord('p')
    # 6. the roads, last, so the kit sits on the ground it crosses
    base = bytes(grid)
    portals, endpoints = [], set()
    for name, cls, pts in ROADS:
        cells = road_cells(pts)
        ingrid = [c for c in cells if in_grid(*c)]
        if ingrid: endpoints.add(ingrid[0]); endpoints.add(ingrid[-1])
        prev_in = None
        for (x, y) in cells:
            if not in_grid(x, y): prev_in = None; continue
            inside = in_valley(x, y)
            if prev_in is not None and prev_in and not inside:
                portals.append({'road': name, 'cls': cls, 'x': x, 'y': y, 'edge': edge_of(x, y)})
            if prev_in is not None and (not prev_in) and inside:
                px, py = last
                portals.append({'road': name, 'cls': cls, 'x': px, 'y': py, 'edge': edge_of(px, py)})
            prev_in = inside; last = (x, y)
            if inside: continue
            k = idx(x, y)
            if road[k] == 0 or cls < road[k]: road[k] = cls; roadname[k] = name
            if cls == 1: grid[k] = ord('f')
            elif grid[k] in (ord('~'),): grid[k] = ord('s')      # a bridge or a causeway reads as shore ground with a road on it
            elif grid[k] == ord('^'): grid[k] = ord('h')          # a road cut through a range: a pass
    # 6b. a waypoint can leave a one-block nub where the walk touches it and turns back; a nub is a
    #     road that ends in sand (rule 77), so it is pruned until every road block has two neighbours
    #     or is a real end (a polyline's own end, the valley box, the rim)
    changed = True
    while changed:
        changed = False
        for y in range(-K, N + K):
            for x in range(-K, N + K):
                k = idx(x, y)
                if not road[k] or (x, y) in endpoints or in_valley(x, y): continue
                if x in (-K, N + K - 1) or y in (-K, N + K - 1) or x in (-1, N) or y in (-1, N): continue
                nb = sum(1 for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)) if in_grid(x + dx, y + dy) and road[idx(x + dx, y + dy)])
                if nb <= 1:
                    road[k] = 0; grid[k] = base[k]; changed = True
    # 7. the valley: the generator's, rolled per game
    for y in range(N):
        for x in range(N): grid[idx(x, y)] = ord('V'); road[idx(x, y)] = 0
    return grid, road, roadname, portals

def edge_of(x, y):
    """which side of the valley box a cell just outside it sits on: y0 north, y1 south, x0 west, x1 east"""
    if y < 0: return 'y0'
    if y >= N: return 'y1'
    if x < 0: return 'x0'
    return 'x1'

def rle_rows(buf, width, height, as_chr):
    rows = []
    for j in range(height):
        row, run, cur = [], 0, None
        for i in range(width):
            v = as_chr(buf[j * width + i])
            if v == cur: run += 1
            else:
                if cur is not None: row.append(('%d' % run if run > 1 else '') + cur)
                cur, run = v, 1
        row.append(('%d' % run if run > 1 else '') + cur)
        rows.append(''.join(row))
    return rows

def cost_of(code, rd):
    sc = speed_class(code, rd)
    return None if sc is None else mins_of(sc)

def dijkstra(grid, road, sources):
    INF = float('inf'); dist = [INF] * (D * D); heap = []
    for s in sources: dist[s] = 0.0; heapq.heappush(heap, (0.0, s))
    while heap:
        d, k = heapq.heappop(heap)
        if d > dist[k]: continue
        x, y = (k % D) - K, (k // D) - K
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nx, ny = x + dx, y + dy
            if not in_grid(nx, ny): continue
            nk = idx(nx, ny); c = cost_of(chr(grid[nk]), road[nk])
            if c is None: continue
            nd = d + c
            if nd < dist[nk]: dist[nk] = nd; heapq.heappush(heap, (nd, nk))
    return dist

def main():
    grid, road, roadname, portals = build()
    # the places onto the grid, each pulled to the nearest standable block (never into the valley)
    places, in_valley_places = [], []
    for name, la, lo, tier, role, what in PLACES:
        fx, fy = cell_of(la, lo); x, y = int(math.floor(fx)), int(math.floor(fy))
        if in_valley(x, y):
            # at the one scale this place is INSIDE the valley (the 7/6 law: the overmap is the whole valley);
            # it is the roll's to seat as a district, never this file's to drag out to the rim
            km, bearing = km_of(la, lo)
            in_valley_places.append({'name': name, 'lat': la, 'lon': lo, 'x': x, 'y': y, 'tier': tier, 'role': role,
                                     'km': round(km, 1), 'bearing': round(bearing), 'what': what, 'draft': True})
            continue
        best, bd = None, 1e9
        for r in range(0, 6):
            for dy in range(-r, r + 1):
                for dx in range(-r, r + 1):
                    if max(abs(dx), abs(dy)) != r: continue
                    px, py = x + dx, y + dy
                    if not in_grid(px, py) or in_valley(px, py): continue
                    c = chr(grid[idx(px, py)])
                    if c in ('~', '^'): continue
                    score = r + (0 if road[idx(px, py)] else 2.5)
                    if score < bd: bd = score; best = (px, py)
            if best and r >= 2: break
        if not best: continue
        px, py = best; km, bearing = km_of(la, lo)
        places.append({'name': name, 'lat': la, 'lon': lo, 'x': px, 'y': py, 'tier': tier, 'role': role,
                       'kind': CODE[chr(grid[idx(px, py)])], 'road': int(road[idx(px, py)]),
                       'km': round(km, 1), 'bearing': round(bearing), 'what': what, 'draft': True})
    # how far on foot: from the valley's middle, the valley itself costed as streets
    dist = dijkstra(grid, road, [idx(N // 2, N // 2)])
    for p in places:
        m = dist[idx(p['x'], p['y'])]
        p['hours'] = None if m == float('inf') else round(m / 60.0, 1)
        p['days'] = None if m == float('inf') else round(m / MINUTES_A_DAY, 2)
    # beyond the rim: the road's last grid cell
    beyond = []
    for name, la, lo, via, what in BEYOND:
        rd = next((r for r in ROADS if r[0] == via), None)
        rim = None
        if rd:
            cells = [c for c in road_cells(rd[2]) if in_grid(*c)]
            if cells: rim = cells[-1]
        km, bearing = km_of(la, lo)
        m = dist[idx(*rim)] if rim else float('inf')
        rimkm = km_of(*latlon_of(rim[0] + 0.5, rim[1] + 0.5))[0] if rim else None
        extra_h = ((km - rimkm) / kmh_of('paved')) if rim else None
        beyond.append({'name': name, 'lat': la, 'lon': lo, 'km': round(km), 'bearing': round(bearing), 'via': via,
                       'rimX': rim[0] if rim else None, 'rimY': rim[1] if rim else None, 'what': what, 'draft': True,
                       'days': None if m == float('inf') else round((m / 60.0 + extra_h) * 60.0 / MINUTES_A_DAY, 1)})
    # the crossings: rim to rim, by the cheapest route, on the real roads and across the open
    def cross(a, b):
        d2 = dijkstra(grid, road, [idx(*a)]); m = d2[idx(*b)]
        return None if m == float('inf') else round(m / MINUTES_A_DAY, 2)
    west_rim = next(((x, y) for (x, y) in [(-K, y) for y in range(-K, N + K)] if cost_of(chr(grid[idx(x, y)]), road[idx(x, y)]) is not None and road[idx(x, y)]), (-K, 0))
    i15s = [c for c in road_cells(ROADS[0][2]) if in_grid(*c)][-1]
    i15n = [c for c in road_cells(ROADS[1][2]) if in_grid(*c)][-1]
    us95 = [c for c in road_cells(ROADS[2][2]) if in_grid(*c)][-1]
    us93 = [c for c in road_cells(ROADS[4][2]) if in_grid(*c)][-1]
    crossings = {'I-15 south rim to I-15 north rim': cross(i15s, i15n), 'US-95 north-west rim to US-93 Arizona rim': cross(us95, us93)}
    km_across = round(D * METRES_PER_CELL / 1000.0, 1)
    # the districts and the roads across their lines ([the districts as data, joined], 10/18)
    me = sys.modules.get(__name__) or type(sys)('region')   # loaded by path (the gate) it has no sys.modules entry
    if not hasattr(me, 'build'): me.__dict__.update(globals())
    own, dnames, dletters = DISTRICTS_OF.build_districts(me, grid, road, places, portals)
    line_crossings, road_ends, road_paths = DISTRICTS_OF.roads_across(me, grid, road, own, dnames, places, portals)
    districts = DISTRICTS_OF.describe(me, grid, road, own, dnames, dletters, places, line_crossings, road_paths)
    # every real freeway past the valley, block by block, from the valley's box outward ([the freeway as one road in
    # the data], WORLD 10/18): the loader joins these to the valley's own rolled pieces so each is ONE road end to end
    freeway_paths = {}
    for name, (cls, cells) in road_paths.items():
        if cls != 1: continue
        outside = [c for c in cells if not in_valley(*c)]
        runs = []
        for c in outside:
            dn = dnames[own[idx(*c)]]
            if runs and runs[-1][0] == dn: runs[-1][1] += 1
            else: runs.append([dn, 1])
        freeway_paths[name] = {'cls': cls, 'path': [[x, y] for (x, y) in outside], 'districts': runs,
                               'startsInValley': bool(cells and in_valley(*cells[0]))}
    counts = {}
    for j in range(D):
        for i in range(D):
            c = chr(grid[j * D + i]); counts[CODE[c] if c != 'V' else 'valley'] = counts.get(CODE[c] if c != 'V' else 'valley', 0) + 1
    counts['water (open)'] = sum(1 for j in range(D) for i in range(D) if grid[j * D + i] == ord('~'))
    counts['peak (cannot cross)'] = sum(1 for j in range(D) for i in range(D) if grid[j * D + i] == ord('^'))
    road_counts = {'freeway/US': 0, 'state route': 0, 'dirt': 0}
    for v in road:
        if v == 1: road_counts['freeway/US'] += 1
        elif v == 2: road_counts['state route'] += 1
        elif v == 3: road_counts['dirt'] += 1
    speeds = {k: {'factor': FACTOR[k], 'minutesPerCell': round(mins_of(k), 3), 'kmh': round(kmh_of(k), 2), 'kmPerDay': round(kmh_of(k) * MINUTES_A_DAY / 60.0, 1)} for k in FACTOR}
    out = {
        'version': 1, 'lane': 'WORLD', 'row': '[the region]', 'rules': [109, 110, 46, 33, 77, '40g'],
        'source': 'tools/bohemia_world_region.py (deterministic; re-run it, the file is the same bytes)',
        'orientation': 'REAL: north is y = 0 (the land painter\'s rule), east is +x. The valley rolls its east-west mirror per seed; engine/bohemia_region_land.js mirrors x when the valley\'s compass says east is x0. y never mirrors.',
        'N': N, 'K': K, 'D': D, 'metresPerCell': METRES_PER_CELL,
        'metresPerCellWhy': 'ONE NUMBER (WORLD with RUN, 10/18): laws/BOHEMIA_ADDENDUM_VALLEY_SCALE_LAW_7_6_26.md, Paolo 7/6 LOCKED: the 96 x 96 overmap IS the whole valley, 96 m a block drawn, a 1:4 linear compression of the real 22.9 mi valley (GTA\'s ratio). 36.85 km over 96 blocks is 384 m of real ground a block. The 10/17 cut used 333 m (5.73 miles read against a 32 km valley); the law had the ratio already. The fight\'s house tile is the other scale: TWO SCALES, ONE GAME.', 'metresDrawn': METRES_DRAWN, 'compression': METRES_PER_CELL / METRES_DRAWN,
        'scale': {'metresReal': METRES_PER_CELL, 'metresDrawn': METRES_DRAWN, 'compression': METRES_PER_CELL / METRES_DRAWN, 'law': 'laws/BOHEMIA_ADDENDUM_VALLEY_SCALE_LAW_7_6_26.md', 'record': 'records/BOHEMIA_WORLD_ONE_SCALE_ONE_CLOCK_10_18_26.md',
                  'clock': {'minPerFineCell': MIN_PER_FINE, 'fineCellsPerBlock': FN, 'minutesOpenBlock': OPEN_BLOCK_MIN, 'roadFactor': FACTOR['paved'], 'roughFactor': FACTOR['hills'], 'minutesADay': MINUTES_A_DAY},
                  'readsAs': 'a block is 96 m on the glass and 384 m of the real valley; a day on a road is ' + str(round(MINUTES_A_DAY / mins_of('paved'))) + ' blocks, a day across the open ' + str(round(MINUTES_A_DAY / OPEN_BLOCK_MIN)) + '; the kilometres are the real valley\'s, the days are Battle Brothers\''},
        'origin': {'lat': LAT0, 'lon': LON0, 'cell': [(N - 1) / 2, (N - 1) / 2], 'what': 'the valley\'s middle block; the Strip\'s north end at Sahara and the 15'},
        'kmAcross': km_across,
        'legend': {k: v for k, v in CODE.items()},
        'legendNotes': {'~': 'open water: cannot be crossed; its fight kind is the shore', '^': 'a peak: hills nobody crosses', 'V': 'the valley\'s own 96 x 96, rolled per new game (rule 40g); the generator\'s, never this file\'s'},
        'pass': PASS, 'passWhy': 'slices/bohemia_region.js (RUN): 0 open ground, 1 a road, 2 rough, 3 cannot be crossed (the lake), 4 a peak: crossed, at the mountain pace (WORLD 11/2, ask line 288, Paolo: \'I should be able to walk over the mountains... any time there is difficult terrain you are just slower\'). A block with a road of any class is 1 whatever its ground (a bridge over the water, a cut through a range).',
        'roadCodes': {'-': 'no road', 'F': 'class 1, freeway or US highway', 'S': 'class 2, state route', 'D': 'class 3, dirt track'},
        'roadClasses': {'1': 'freeway or US highway (I-15, I-11, I-515, US-93, US-95, CC-215)', '2': 'state route (NV-160, 159, 157, 156, 147, 564, 146, 161, 165, 604, 167)', '3': 'dirt track'},
        'speeds': speeds, 'speedsTuned': False, 'minutesADay': MINUTES_A_DAY,
        'speedsSource': 'THE VALLEY\'S OWN CLOCK, not a second one: slices/BOHEMIA_CITY_WORLD.html MIN_PER_CELL 0.084 x FN 128 = 10.752 minutes an open block, PAVED_SPEED.factor 0.5 on a road, slices/bohemia_region.js COST 1.8 on rough ground; RUN charges a region block by its pass code, so a dirt track is a road and a wash is rough. tuned:false; the finer ladder (dirt slower than tarmac, a wash kinder than a slope: FM 21-18 and Naismith) is TUNING\'s row. kmh is the real-ground pace the clock implies at 384 m a block.',
        'speedClassOf': 'road class 1 or 2 -> paved; 3 -> dirt; suburb, lot, industrial, airport, solar, landfill, golf, trailer and the valley -> streets; open_desert -> open; wash_and_shore -> wash; hills -> hills; water and peak -> none',
        'rows': rle_rows(grid, D, D, chr),
        'roadRows': rle_rows(road, D, D, lambda v: ROADCODE[v]),
        'rowsWhy': 'one string a row, y = -K first; run-length: a count then the code, no count means one. D cells a row.',
        'portals': portals,
        'portalsWhy': 'where each real highway meets the valley box (the first block outside it, on which side). The valley rolls its own exits per seed; the loader stitches each rolled exit to the nearest portal on the same side (Lego, rule 77: a road never ends in sand).',
        'places': places, 'inValley': in_valley_places, 'inValleyWhy': 'real places that fall inside the valley box at 384 m a block; the valley generator (the roll) seats them as its own districts, so this file lists them and draws nothing', 'beyond': beyond, 'crossingsDays': crossings,
        'counts': counts, 'roadCounts': road_counts,
        'districts': districts,
        'districtRows': rle_rows(own, D, D, lambda v: dletters[v]),
        'districtLegend': {dletters[i]: n for i, n in enumerate(dnames)},
        'districtsWhy': 'THE REGION\'S DISTRICTS ([the districts as data, joined], WORLD 10/18; Paolo 10/18 \'doesn\'t look like shit\'s connected\'): every block belongs to one real district of the real region, a basin (the valley people live in), a range, the lake, or the land past a state line. Each grows from real points by the cost of walking the GROUND (a basin over the flats, a range over the hills, a lake over its water; never along a road), so a line falls where the ground changes, on the ridges, where Nevada\'s real basins are cut. The California line is the real survey line through Primm. A road running along a ridge crosses it once (a dip of under ' + str(DISTRICTS_OF.MIN_RUN) + ' blocks is given back), and every district is one piece. The valley\'s box is the whole real valley (in the game, THE BOHEMIA VALLEY). Rows are run-length like rows, one letter a block. tools/bohemia_world_region_districts.py.',
        'lineCrossings': line_crossings,
        'lineCrossingsWhy': 'every place a road leaves one district for the next: the road, the first block on the far side (x, y) and the last on the near side (fromX, fromY), the two districts, and the road\'s real local name on each side. live: the road layer holds a road on both sides (the valley\'s box counts as road: the roll\'s streets).',
        'localNamesWhy': DISTRICTS_OF.LOCAL_NAMES_WHY,
        'roadEnds': road_ends,
        'freewayPaths': freeway_paths,
        'solarSide': SOLAR_OUT,
        'golfCourse': GOLF_OUT,
        'freewayPathsWhy': 'THE FREEWAY AS ONE ROAD ([the freeway as one road in the data], WORLD 10/18; Paolo 10/18 \'the freeway as it runs through the city should be unified\'): every class-1 road past the valley as its ordered blocks (REAL x, y; the loader mirrors x), from the valley\'s box outward when it starts there, with the district of every run. engine/bohemia_freeways.js joins them to the valley\'s own rolled freeway pieces into one named road each: I-15 (I-15 S + the valley + I-15 N), US-95 (US-95 NW + the valley + I-515 / US-93 + US-95 S), I-11 / US-93 (Railroad Pass to Arizona), CC-215 (the valley\'s ring).',
        'roadEndsWhy': 'what each end of each road really stops at: rim (the road goes on past the region, the beyond list), valley (the box: the roll\'s streets take it, the loader stitches), junction (another road), place, water (a ramp), gate (a fence, a crest, a canyon head: named one by one), or break (nothing: the defect). atLine: the end touches a district line.',
        'numbers': {
            'tilesAcross': D, 'tiles': D * D, 'kmAcross': km_across,
            'valleyTiles': N * N, 'regionTiles': D * D - N * N,
            'places': len(places), 'inValley': len(in_valley_places), 'beyond': len(beyond), 'valleySeats': 14,
            'settlementsInAll': len(places) + 14,
            'districts': len(districts), 'lineCrossings': len(line_crossings),
            'roadEndsBroken': sum(1 for e in road_ends if e['kind'] == 'break'),
            'daysAcross': crossings,
            'daysAcrossRoadStraight': round(D * mins_of('paved') / MINUTES_A_DAY, 2),
            'daysAcrossOpenStraight': round(D * mins_of('open') / MINUTES_A_DAY, 2),
            'battleBrothers': {'tilesAcross': 140, 'tiles': 19600, 'settlements': 17, 'daysAcross': [2, 4], 'daysAcrossSource': 'records/BOHEMIA_EYES_THE_MAPS_FOUR_NUMBERS_OURS_BESIDE_BATTLE_BROTHERS_10_17_26.md (players\' reports, no official figure)',
                               'source': 'reference/library/battle_brothers/01_WORLDMAP.md and records/BOHEMIA_THE_REGION_RUN_10_16_26.md (community-measured; the crossing days are owed, EYES [the map\'s four numbers], Grok ask 26)'},
        },
    }
    s = json.dumps(out, separators=(',', ':'), ensure_ascii=False)
    with open(OUT, 'w', encoding='utf-8') as f: f.write(s)
    print('wrote', os.path.relpath(OUT, ROOT), len(s), 'bytes', 'sha256', hashlib.sha256(s.encode('utf-8')).hexdigest()[:12])
    print('counts', json.dumps(counts)); print('roads', road_counts); print('crossings', crossings)
    for p in places: print('  %-20s x%4d y%4d %-9s %-15s %5.1f km  %s  %s h  %s d' % (p['name'], p['x'], p['y'], p['tier'], p['kind'], p['km'], 'road' if p['road'] else 'off ', p['hours'], p['days']))
    for b in beyond: print('  beyond %-22s %4d km via %-14s rim (%s,%s) %s d' % (b['name'], b['km'], b['via'], b['rimX'], b['rimY'], b['days']))
    print('portals', [(p['road'], p['edge'], p['x'], p['y']) for p in portals])
    for d in districts: print('  district %s %-24s %-6s %6d blocks %5d km2  seat %-20s %s' % (d['id'], d['name'], d['kind'], d['blocks'], d['km2'], d['seat'], ', '.join(d['places'])))
    for c in line_crossings: print('  crossing %-24s %-22s -> %-22s %s -> %s' % (c['road'], c['from'], c['to'], c['nameFrom'], c['nameTo']))
    print('road ends', {k: sum(1 for e in road_ends if e['kind'] == k) for k in ('rim', 'valley', 'junction', 'place', 'water', 'gate', 'break')})
    if '--thumb' in sys.argv:
        step = 8
        for j in range(-K, N + K, step):
            print(''.join(chr(grid[idx(i, j)]) for i in range(-K, N + K, step)))
    return 0

if __name__ == '__main__':
    sys.exit(main())
