#!/usr/bin/env python3
"""BOHEMIA -- COOK SEVEN [the ballpark, finished] (12/1/26; COMBAT FOUR's ballpark asked 'FOR COOK (SIX)'; VAMILY rule 480(b): finished art
where a stand-in still stands; rule 482; rule 495(b): this tool says only what is its own, the cut and the sheet are the inside kit's; rules
461, 441, 416, 451(a)).

COMBAT FOUR's ballpark (THE BALLPARK, slices/fight_ground/ballpark/ballpark.json, the Las Vegas Ballpark in Summerlin): its concourse behind
the seats (concession stands, the team store, the restrooms, tables and umbrellas, bins, beer carts, condiment stations, the tunnels to the
bowl) or the home clubhouse under the stands (lockers, batting cages, pitching machines, the weight room, benches, the trainers' tubs and
tables, laundry carts, equipment trunks). All 18 of its pieces were stand-ins and its ceiling was drawn by the page. These are the pictures
under its names, through the master rig, ON this lane's arsenal tool:

  THE FLOOR        ballpark_floor_0.webp (floor.floor, floor.ring): the concourse's concrete, sticky underfoot: soda dried in rings and pools,
                   gum trodden black, the lanes the crowds walked; cups and wrappers; every mark inside its tile. Twenty cells.
  THE PIECES       bp_stand (a concession stand a tile long, its shutter half down over the counter, the grills, fryers and the soda fountain
                   cold behind it, the menu board dark), bp_store (the team store: wall shelving a tile long, round racks stripped, the counter),
                   bp_restrooms (the restrooms' block building, its doorway dark, its roof slab), bp_tables (tables, chairs and umbrellas knocked
                   over), bp_bins (trash and recycling bins overflowing), bp_beercart (a beer cart, its kegs and dry taps, its canopy),
                   bp_condiments (a condiment station waist high, its pumps), bp_lockers (the clubhouse's open wooden lockers a tile long, the
                   jerseys still on the hooks, the names over them), bp_trunks (equipment trunks, bats and helmets in them), bp_laundry (laundry
                   carts of uniforms nobody washed), bp_cages (a batting cage a tile long, netting on its poles, the turf mat), bp_pitching (a
                   pitching machine on its legs, its bucket of balls, the L-screen), bp_weights (the weight room's racks, plates, a bench),
                   bp_benches (clubhouse benches bolted down), bp_tubs (the trainers' steel tubs, dry), bp_trainers (padded trainers' tables, the
                   tape cabinet), bp_wall_ew/_ns (the clubhouse's block, painted, a stripe of the team's colour long faded).
  THE CEILING      ballpark_ceiling.webp (rule 451(a), 'joist'): the underside of the stands: the raked concrete stepping down, its beams, the
                   conduit, a dead menu board hanging in every bay.

  /tmp/v/bin/python tools/bohemia_cook7_the_ballpark_finished_12_1_26.py render bp_floor | bp_concourse | bp_clubhouse | ceil_ballpark
  python3 tools/bohemia_cook7_the_ballpark_finished_12_1_26.py cut | sheet <before_dir> <page_dir>

REFERENCE CHECK: a minor-league ballpark's concourse (concession stands with roll-down shutters, grills and fountains, a team store, block-built
restrooms, tables with umbrellas, bins, beer carts, condiment stations, the vomitories to the bowl) and its home clubhouse (open wooden lockers
with nameplates, batting cages of netting on poles over turf, pitching machines with L-screens, a weight room, trainers' padded tables and
stainless whirlpool tubs, laundry carts, equipment trunks); the underside of a stadium's stands is stepped concrete. No team marks.
The twins: this lane's arsenal (the floor's scatter), fire station (the lockers, the kitchen) and aquarium (the benches) kits.
ANALOG HORROR: the jerseys still on their hooks under names nobody calls; a pitching machine's bucket still full beside a cage nobody bats in.
No reference game.
"""
import os, sys, json, math, re
import numpy as np
from PIL import Image

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'tools'))
import bohemia_cook7_inside_kit as KIT                            # this lane's: the cut, the sheet, the ceiling's hand-off, once (rule 495(b))
import bohemia_cook7_the_arsenal_finished_11_28_26 as AR          # this lane's: the arsenal (and the chain under it)

AQ = AR.AQ; NB = AR.NB; FH = AR.FH; TS = AR.TS; TG = AR.TG; FW = AR.FW; HS = AR.HS
W, H, PPM, PYM, SIDE, TMT, TW, TH = TG.W, TG.H, TG.PPM, TG.PYM, TG.SIDE, TG.TM, TG.TW, TG.TH
tile_xy = HS.tile_xy
ROWS = AR.ROWS                                                    # twenty cells (the aquarium's measure)


# ---- the ground: the concourse's concrete, sticky ---------------------------------------------------------------------------------
def plan_bp_floor(ID, seed=389):
    xm, ty, lx, ly, col, row = TG.tgrid(); rng = np.random.RandomState(seed)
    gid = np.full((H, W), ID['hall_slab'], np.uint8)
    w = TG.win(lx, ly, 0.5, 1.5)
    dust = TG.mixn(FW.vnoise((H, W), 2.0 * PPM, rng), TG.pnoise(rng, 2.0), w)
    dark = 0.16 + np.clip((0.5 - dust) / 0.3, 0, 1) * 0.08; pale = np.zeros((H, W), np.float32)
    for r in range(5):
        for c in range(5):
            sy, sx = tile_xy(r, c); X, Y = lx[sy, sx], ly[sy, sx]; D, Pl = dark[sy, sx], pale[sy, sx]
            Wn = TG.win(X, Y, 0.9, 1.2); nn = FW.vnoise(X.shape, 0.7 * PPM, rng)
            ang = rng.uniform(0, math.pi); cx, cy = rng.uniform(4.5, 7.5), rng.uniform(4.5, 7.5)              # where the crowds walked
            d0 = np.abs((X - cx) * math.sin(ang) - (Y - cy) * math.cos(ang)); D[:] += np.clip(1 - d0 / 1.8, 0, 1) * Wn * (0.06 + 0.05 * nn)
            for _ in range(rng.randint(2, 5)):                                                              # soda dried in pools, its ring
                cx, cy = rng.uniform(2.5, 9.5), rng.uniform(2.5, 9.5); rr = rng.uniform(0.3, 0.9)
                d0 = np.hypot(X - cx, (Y - cy) * 1.2) * (0.8 + 0.4 * nn)
                D[:] = np.maximum(D, np.clip((rr - d0) / 0.25, 0, 1) * 0.32 * Wn)
                D[:] = np.maximum(D, np.clip(1 - np.abs(d0 - rr) / 0.04, 0, 1) * 0.5 * Wn)
            for _ in range(rng.randint(30, 70)):                                                            # gum trodden black
                cx, cy = rng.uniform(1.2, 10.8), rng.uniform(1.2, 10.8)
                D[np.hypot(X - cx, Y - cy) < rng.uniform(0.03, 0.06)] = 0.6
    return gid, np.clip(dark, 0, 1), np.clip(pale, 0, 1)


TG.PLANS['bp_floor'] = plan_bp_floor


def bp_floor_things(bpy, NF, M, rng):
    inside = lambda r_: (12.0 * r_.randint(5) + r_.uniform(1.4, 10.6), 12.0 * r_.randint(5) + r_.uniform(1.4, 10.6))   # (inside a tile)
    out = FW.debris(bpy, NF, {'rubber': M['rubber'], 'card': M['card'], 'paper': M['paper']}, rng, inside, 90)
    cups = []
    for _ in range(260):
        x, y = inside(rng); cups.append((x, y, 0.0, 0.09, 0.09, 0.12, rng.uniform(0, 6.3), 0.0))
    mat = NF.material(bpy, 'in_cup_waxed', 'clay_bone', 4, 0.86)
    o = NF.instances(bpy, 'cups', (NF.CUBE_V, NF.CUBE_F), cups, mat, 0.2, rng)
    return out + ([o] if o is not None else [])


TG.GARAGE_THINGS['bp_floor'] = bp_floor_things

# ---- the pieces ------------------------------------------------------------------------------------------------------------
CON_AT = dict(stand=(8.0, 46.0), store=(24.0, 46.0), restrooms=(40.0, 44.6), tables=(7.0, 26.0), bins=(19.0, 26.0), beercart=(31.0, 26.0),
              condiments=(43.0, 26.0), wall_ew=(10.0, 8.0), wall_ns=(57.5, 6.0))
CLUB_AT = dict(lockers=(8.0, 46.0), cages=(24.0, 46.0), weights=(40.0, 46.0), trunks=(7.0, 26.0), laundry=(19.0, 26.0), pitching=(31.0, 26.0),
               benches=(43.0, 26.0), tubs=(8.0, 8.0), trainers=(24.0, 8.0))
WALL_H = 3.4


def stand(P, ox, oy, rng):
    """a concession stand a tile long: its counter front, the roll-down shutter half down, the grills, fryers and the soda fountain cold on
    the back bar, the menu board dark over it, the posts; so a run of C is one long stand"""
    y0 = oy + 0.5
    P.box('bp_steel', ox - 6.0, ox + 6.0, y0, y0 + 0.7, 0.0, 1.0); P.box('bp_steel_d', ox - 6.0, ox + 6.0, y0 - 0.05, y0 + 0.75, 1.0, 1.05)
    for x in np.arange(ox - 6.0, ox + 6.0, 3.0): P.box('bp_panel', x + 0.05, x + 2.95, y0 - 0.01, y0, 0.1, 0.9)
    P.box('bp_shutter', ox - 6.0, ox + 6.0, y0 + 0.1, y0 + 0.2, 1.8, 2.8)
    for z in np.arange(1.85, 2.8, 0.09): P.box('bp_steel_d', ox - 6.0, ox + 6.0, y0 + 0.095, y0 + 0.1, z, z + 0.015)
    y1 = y0 + 2.2
    P.box('bp_steel', ox - 6.0, ox + 6.0, y1, y1 + 0.8, 0.0, 0.92)
    for (x, m, h) in ((ox - 5.0, 'aq_black', 0.25), (ox - 3.4, 'bp_steel_d', 0.4), (ox - 1.6, 'aq_black', 0.25), (ox + 0.6, 'bp_steel_d', 0.55), (ox + 2.6, 'aq_black', 0.25), (ox + 4.4, 'bp_steel_d', 0.4)):
        P.box(m, x, x + 1.2, y1 + 0.05, y1 + 0.75, 0.92, 0.92 + h)
    P.box('bp_red', ox + 0.7, ox + 1.7, y1 + 0.1, y1 + 0.7, 1.47, 1.9)
    P.box('aq_black', ox - 6.0, ox + 6.0, y1 + 0.75, y1 + 0.85, 2.1, 2.9)
    for x in np.arange(ox - 5.8, ox + 6.0, 2.0): P.box('bp_menu', x, x + 1.8, y1 + 0.74, y1 + 0.75, 2.2, 2.8)
    for x in (ox - 6.0, ox + 5.85): P.box('bp_steel_d', x, x + 0.15, y0, y1 + 0.85, 0.0, 3.0)
    P.box('bp_steel_d', ox - 6.0, ox + 6.0, y0, y1 + 0.85, 2.9, 3.0)
    for _ in range(10): u = ox + rng.uniform(-5.6, 5.4); P.box(('bp_red', 'paper', 'bp_yellow')[rng.randint(3)], u, u + 0.18, y0 + 0.15, y0 + 0.45, 1.05, 1.05 + rng.uniform(0.05, 0.25))


def store(P, ox, oy, rng):
    """the team store: wall shelving a tile long, nearly bare; round racks in front with a few shirts left, two tipped; the counter"""
    y1 = oy + 3.2
    P.box('bp_shelf', ox - 6.0, ox + 6.0, y1, y1 + 0.5, 0.0, 2.2)
    for z in (0.4, 0.9, 1.4, 1.9): P.box('bp_steel_d', ox - 6.0, ox + 6.0, y1 - 0.02, y1, z, z + 0.03)
    for x in np.arange(ox - 6.0, ox + 6.0, 1.2): P.box('bp_steel_d', x, x + 0.04, y1 - 0.03, y1, 0.0, 2.2)
    for _ in range(14): u, z = ox + rng.uniform(-5.8, 5.6), (0.42, 0.92, 1.42, 1.92)[rng.randint(4)]; P.box(('bp_shirt', 'bp_red', 'bp_cap', 'bp_shirt_w')[rng.randint(4)], u, u + 0.3, y1 - 0.25, y1, z, z + 0.15)
    for k, (dx, dy) in enumerate(((-4.4, 1.2), (-1.8, 1.4), (0.8, 1.1), (3.4, 1.4))):
        x, y = ox + dx, oy + dy
        if k in (1, 3): P.tube_x('bp_steel_d', x - 0.6, x + 0.6, y, 0.05, 0.05, 8); P.poly('bp_shirt', [(x - 0.5, y + 0.1), (x + 0.4, y + 0.2), (x + 0.3, y + 0.6), (x - 0.4, y + 0.5)], 0.0, 0.02); continue
        P.drum('bp_steel_d', x, y, 0.0, 0.05, 0.3, 12); P.drum('bp_steel_d', x, y, 0.05, 1.35, 0.03, 8)
        for i in range(10): a = 6.2832 * i / 10; P.bar('bp_steel_d', (x, y, 1.35), (x + 0.6 * math.cos(a), y + 0.6 * math.sin(a), 1.35), 0.012)
        for i in range(rng.randint(2, 5)): a = rng.uniform(0, 6.28); P.box(('bp_shirt', 'bp_shirt_w', 'bp_red')[rng.randint(3)], x + 0.5 * math.cos(a) - 0.15, x + 0.5 * math.cos(a) + 0.15, y + 0.5 * math.sin(a) - 0.03, y + 0.5 * math.sin(a) + 0.03, 0.7, 1.33)
    P.box('bp_shelf', ox + 4.4, ox + 6.0, oy + 0.0, oy + 0.7, 0.0, 1.0); P.box('bp_steel_d', ox + 4.35, ox + 6.0, oy - 0.05, oy + 0.75, 1.0, 1.04)
    for _ in range(10): u, v = ox + rng.uniform(-5.6, 3.8), oy + rng.uniform(-0.6, 0.6); a = rng.uniform(0, 3.14); P.poly(('bp_shirt', 'bp_cap', 'bp_shirt_w')[rng.randint(3)], [(u, v), (u + 0.35 * math.cos(a), v + 0.35 * math.sin(a)), (u + 0.35 * math.cos(a) - 0.3 * math.sin(a), v + 0.35 * math.sin(a) + 0.3 * math.cos(a)), (u - 0.3 * math.sin(a), v + 0.3 * math.cos(a))], 0.0, 0.015)


def restrooms(P, ox, oy, rng):
    """the restrooms' block building: block walls, a roof slab, the doorway dark with its privacy wall, the sign gone, a drinking fountain;
    a tile wide, so RR is one building"""
    x0, x1, y0, y1, h = ox - 6.0, ox + 6.0, oy - 0.6, oy + 6.0, 3.2
    P.box('bp_block', x0, x1, y0, y1, 0.0, h); P.box('bp_slab', x0 - 0.1, x1 + 0.1, y0 - 0.15, y1 + 0.1, h, h + 0.2)
    for k in range(1, 16): z = k * 0.2; P.box('ts_course', x0, x1, y0 - 0.004, y0, z - 0.006, z + 0.006)
    for xd in (ox - 3.6, ox + 2.0):
        P.box('aq_black', xd, xd + 1.6, y0 - 0.006, y0, 0.0, 2.3); P.box('bp_block', xd - 0.4, xd + 2.0, y0 - 1.3, y0 - 1.1, 0.0, 2.1)
        P.box('bp_sign', xd + 0.4, xd + 1.2, y0 - 0.02, y0 - 0.006, 2.45, 2.85)
    P.box('bp_steel', ox - 0.6, ox + 0.2, y0 - 0.35, y0, 0.6, 1.0)
    for _ in range(14): u, z = x0 + rng.uniform(0.2, 11.6), rng.uniform(0.1, 2.8); P.box('stain', u, u + rng.uniform(0.2, 0.9), y0 - 0.006, y0 - 0.004, z, z + rng.uniform(0.05, 0.4))
    for _ in range(4): TG.bloom(P, 'stain', ox + rng.uniform(-5, 5), oy + rng.uniform(0.5, 5.0), rng.uniform(0.5, 1.2), rng, 6)


def table_one(P, x, y, rng, down=False):
    if down:
        P.poly('bp_table', [(x - 0.6, y - 0.05), (x + 0.6, y - 0.05), (x + 0.6, y + 0.05), (x - 0.6, y + 0.05)], 0.0, 0.75); P.box('bp_steel_d', x - 0.04, x + 0.04, y + 0.05, y + 0.75, 0.3, 0.38)
        return
    P.drum('bp_table', x, y, 0.72, 0.76, 0.55, 16); P.drum('bp_steel_d', x, y, 0.0, 0.72, 0.04, 8); P.drum('bp_steel_d', x, y, 0.0, 0.03, 0.3, 10)


def umbrella(P, x, y, a, rng, up=False):
    if up:
        P.drum('bp_steel_d', x, y, 0.76, 2.3, 0.02, 6); P.drum('bp_umbrella', x, y, 2.0, 2.35, 1.2, 8, 0.05); return
    ca, sa = math.cos(a), math.sin(a)
    P.bar('bp_steel_d', (x, y, 0.05), (x + 2.2 * ca, y + 2.2 * sa, 0.05), 0.02)
    cx, cy = x + 1.7 * ca, y + 1.7 * sa
    P.poly('bp_umbrella', [(cx + 1.1 * math.cos(6.2832 * i / 8) * (0.4 if i % 4 in (0,) else 1.0), cy + 1.1 * math.sin(6.2832 * i / 8)) for i in range(8)], 0.02, 0.4)


def tables(P, ox, oy, rng):
    """tables and their umbrellas, knocked over: four tables, two on their sides, chairs about, two umbrellas down and one still up"""
    for k, (dx, dy) in enumerate(((-3.4, 0.8), (-0.6, 1.8), (2.2, 0.6), (0.6, -0.4))):
        table_one(P, ox + dx, oy + dy, rng, down=(k in (1, 3)))
    umbrella(P, ox - 3.4, oy + 0.8, 0.0, rng, up=True); umbrella(P, ox + 2.2, oy + 0.6, 2.6, rng); umbrella(P, ox - 0.6, oy + 1.8, 1.0, rng)
    for _ in range(9):
        u, v = ox + rng.uniform(-4.4, 4.0), oy + rng.uniform(-0.8, 2.6)
        if rng.rand() < 0.5: P.box('bp_chair', u, u + 0.45, v, v + 0.45, 0.42, 0.46); P.box('bp_chair', u, u + 0.45, v + 0.4, v + 0.45, 0.46, 0.85); P.box('bp_steel_d', u + 0.05, u + 0.4, v + 0.05, v + 0.4, 0.0, 0.42)
        else: P.box('bp_chair', u, u + 0.45, v, v + 0.85, 0.0, 0.06)


def bins(P, ox, oy, rng):
    """trash and recycling bins in a row and a pair, overflowing long ago: their lids, the bags split, cups and wrappers round them"""
    for k, (dx, dy) in enumerate(((-3.6, 0.6), (-2.8, 0.6), (-2.0, 0.6), (0.4, 1.4), (1.2, 1.4), (3.0, 0.4))):
        x, y = ox + dx, oy + dy; m = ('bp_bin', 'bp_bin_b', 'bp_bin')[k % 3]
        P.box(m, x, x + 0.7, y, y + 0.7, 0.0, 1.0); P.prism_y(m, y, y + 0.7, [(x - 0.02, 1.0), (x + 0.72, 1.0), (x + 0.72, 1.06), (x - 0.02, 1.2)])
        for _ in range(4): P.drum(('aq_black', 'paper', 'bp_cup')[rng.randint(3)], x + rng.uniform(0.1, 0.6), y + rng.uniform(0.1, 0.6), 1.06, 1.06 + rng.uniform(0.1, 0.3), rng.uniform(0.1, 0.25), 8)
    for _ in range(8): u, v = ox + rng.uniform(-4.0, 4.0), oy + rng.uniform(-0.9, 0.3); P.drum('aq_black', u, v, 0.0, rng.uniform(0.2, 0.45), rng.uniform(0.25, 0.4), 10)
    for _ in range(30): u, v = ox + rng.uniform(-4.2, 4.2), oy + rng.uniform(-1.0, 2.4); P.drum(('bp_cup', 'paper', 'bp_red')[rng.randint(3)], u, v, 0.0, 0.1, 0.05, 6)


def beercart(P, ox, oy, rng):
    """a beer cart, its taps dry: the cart's body on its wheels, the kegs under it and two rolled away, the tap tower, its canopy; a second,
    smaller cart beside it with its cooler open"""
    x0, x1, y0, y1 = ox - 2.6, ox + 0.8, oy + 0.6, oy + 1.6
    for (u, v) in ((x0 + 0.3, y0), (x1 - 0.3, y0), (x0 + 0.3, y1), (x1 - 0.3, y1)): P.wheel('aq_black', u, v, 0.15, 0.15, 0.06, 10)
    P.box('bp_cart', x0, x1, y0, y1, 0.3, 1.05); P.box('bp_steel', x0 - 0.05, x1 + 0.05, y0 - 0.05, y1 + 0.05, 1.05, 1.1)
    P.box('bp_steel', ox - 1.2, ox - 0.6, y0 + 0.3, y0 + 0.7, 1.1, 1.6)
    for k in range(3): P.bar('chrome', (ox - 1.1 + k * 0.2, y0 + 0.3, 1.45), (ox - 1.1 + k * 0.2, y0 + 0.1, 1.45), 0.02)
    for x in (x0 + 0.05, x1 - 0.1): P.box('bp_steel_d', x, x + 0.05, y0 + 0.45, y0 + 0.5, 1.1, 2.4)
    P.box('bp_canopy', x0 - 0.3, x1 + 0.3, y0 - 0.2, y1 + 0.2, 2.4, 2.48)
    P.tube_x('bp_steel', ox + 1.4, ox + 1.95, oy + 0.4, 0.21, 0.21, 12); P.drum('bp_steel', ox + 2.6, oy + 1.2, 0.0, 0.58, 0.21, 12)
    P.box('bp_cart', ox + 1.6, ox + 3.6, oy + 1.9, oy + 2.7, 0.0, 0.9); P.box('aq_black', ox + 1.7, ox + 3.5, oy + 2.0, oy + 2.6, 0.9, 0.91)
    P.prism_y('bp_cart', oy + 2.7, oy + 2.75, [(ox + 1.6, 0.9), (ox + 3.6, 0.9), (ox + 3.6, 1.6), (ox + 1.6, 1.6)])
    for _ in range(12): u, v = ox + rng.uniform(-3.4, 3.8), oy + rng.uniform(-0.9, 0.3); P.drum('bp_cup', u, v, 0.0, 0.1, 0.05, 6)


def condiments(P, ox, oy, rng):
    """a condiment station, waist high: stainless, its pumps and dispensers, the napkins blown out of it, the mess under it; a second"""
    for (x0, y0) in ((ox - 3.2, oy + 0.6), (ox + 0.8, oy + 1.4)):
        P.box('bp_steel', x0, x0 + 2.4, y0, y0 + 0.8, 0.0, 0.95); P.box('bp_steel_d', x0, x0 + 2.4, y0 - 0.01, y0, 0.1, 0.85)
        for k in range(4): x = x0 + 0.3 + k * 0.55; P.drum(('bp_red', 'bp_yellow', 'aq_black', 'bp_steel_d')[k], x, y0 + 0.4, 0.95, 1.2, 0.09, 10); P.box('bp_steel_d', x - 0.02, x + 0.02, y0 + 0.4, y0 + 0.55, 1.2, 1.26)
        P.box('paper', x0 + 2.0, x0 + 2.35, y0 + 0.2, y0 + 0.6, 0.95, 1.2)
    for _ in range(26): u, v = ox + rng.uniform(-4.0, 4.0), oy + rng.uniform(-0.9, 2.6); P.box('paper', u, u + 0.12, v, v + 0.12, 0.0, 0.004)
    for _ in range(4): TG.bloom(P, ('bp_red', 'bp_yellow')[rng.randint(2)], ox + rng.uniform(-3.0, 3.0), oy + rng.uniform(-0.6, 0.4), rng.uniform(0.1, 0.25), rng, 5)


def locker_run(P, x0, x1, y0, face, rng):
    """one run of the clubhouse's open wooden lockers facing 'face' (-1 south, +1 north): stalls 0.9 m wide, the shelf, the hooks with the
    jerseys still on them, a nameplate over each, a stool"""
    d = 0.7; ya, yb = (y0, y0 + d)
    P.box('bp_wood_d', x0, x1, ya, yb, 0.0, 0.08); P.box('bp_wood', x0, x1, ya, yb, 2.2, 2.3)
    fy = ya if face < 0 else yb
    for x in np.arange(x0, x1 + 1e-6, 0.9): P.box('bp_wood', max(x0, x - 0.03), min(x1, x + 0.03), ya, yb, 0.0, 2.3)
    P.box('bp_wood_d', x0, x1, (yb - 0.04) if face < 0 else ya, (yb) if face < 0 else ya + 0.04, 0.0, 2.3)
    for x in np.arange(x0 + 0.05, x1 - 0.5, 0.9):
        P.box('bp_wood', x, x + 0.8, ya + 0.05, yb - 0.05, 1.75, 1.79)
        P.box('bp_plate', x + 0.15, x + 0.65, fy - 0.01 * face, fy, 2.0, 2.12)
        if rng.rand() < 0.75: P.box(('bp_shirt_w', 'bp_shirt', 'bp_shirt_w')[rng.randint(3)], x + 0.2, x + 0.6, ya + 0.25, yb - 0.25, 0.8, 1.7)
        if rng.rand() < 0.4: P.drum('bp_cap', x + 0.4, (ya + yb) / 2, 1.79, 1.9, 0.12, 10)
        if rng.rand() < 0.5: P.box('aq_black', x + 0.15, x + 0.65, (ya + 0.05) if face < 0 else yb - 0.35, (ya + 0.35) if face < 0 else yb - 0.05, 0.08, 0.3)


def lockers(P, ox, oy, rng):
    """the clubhouse's lockers, a tile long: two runs back to back (a run of L is one wall of lockers), a stool or two left out"""
    locker_run(P, ox - 6.0, ox + 6.0, oy + 0.4, -1, rng); locker_run(P, ox - 6.0, ox + 6.0, oy + 1.15, 1, rng)
    for _ in range(4): u = ox + rng.uniform(-5.4, 5.2); P.drum('bp_chair', u, oy - 0.3, 0.0, 0.45, 0.2, 10)


def cages(P, ox, oy, rng):
    """a batting cage a tile long: steel poles every 3 m, netting down both sides and over the top (the mesh drawn as its cords), the turf
    mat on the floor, home plate, a few balls; so a run of N is one long cage"""
    y0, y1, h = oy + 0.5, oy + 4.3, 3.6
    P.box('bp_turf', ox - 6.0, ox + 6.0, y0, y1, 0.0, 0.03)
    P.poly('bp_plate_w', [(ox - 4.0, (y0 + y1) / 2 - 0.22), (ox - 3.78, (y0 + y1) / 2 - 0.22), (ox - 3.56, (y0 + y1) / 2), (ox - 3.78, (y0 + y1) / 2 + 0.22), (ox - 4.0, (y0 + y1) / 2 + 0.22)], 0.03, 0.04)
    for x in np.arange(ox - 6.0, ox + 6.01, 3.0):
        xx = min(max(x, ox - 5.96), ox + 5.96)
        for y in (y0, y1): P.bar('bp_pole', (xx, y, 0.0), (xx, y, h), 0.04)
        P.bar('bp_pole', (xx, y0, h), (xx, y1, h), 0.035)
    for y in (y0, y1):                                                                                     # the netting's cords, both sides
        for z in np.arange(0.2, h, 0.3): P.bar('bp_net', (ox - 6.0, y, z), (ox + 6.0, y, z), 0.012)
        for x in np.arange(ox - 5.9, ox + 6.0, 0.3): P.bar('bp_net', (x, y, 0.05), (x, y, h - 0.05), 0.012)
    for y in np.arange(y0 + 0.3, y1, 0.3): P.bar('bp_net', (ox - 6.0, y, h - 0.02), (ox + 6.0, y, h - 0.02), 0.01)
    for x in np.arange(ox - 5.9, ox + 6.0, 0.6): P.bar('bp_net', (x, y0, h - 0.02), (x, y1, h - 0.02), 0.01)
    for _ in range(10): P.drum('bp_ball', ox + rng.uniform(-5.6, 5.6), rng.uniform(y0 + 0.2, y1 - 0.2), 0.03, 0.1, 0.04, 8)


def pitching(P, ox, oy, rng):
    """a pitching machine on its legs, its two wheels, the chute; its bucket of balls still full; the L-screen in front of it; a second
    machine, older, on its side"""
    x, y = ox - 1.0, oy + 1.2
    for a in (0.6, 2.6, 4.5): P.bar('bp_steel_d', (x, y, 1.0), (x + 0.6 * math.cos(a), y + 0.6 * math.sin(a), 0.0), 0.03)
    P.box('bp_machine', x - 0.35, x + 0.35, y - 0.3, y + 0.3, 1.0, 1.4)
    for s in (-1, 1): P.wheel('aq_black', x + s * 0.2, y, 1.6, 0.26, 0.08, 14)
    P.bar('bp_steel', (x + 0.4, y, 1.75), (x + 0.9, y + 0.1, 1.9), 0.04)
    P.drum('bp_bucket', ox + 0.4, oy + 1.8, 0.0, 0.45, 0.2, 12)
    for i in range(7): P.drum('bp_ball', ox + 0.4 + 0.1 * math.cos(i), oy + 1.8 + 0.1 * math.sin(i), 0.42, 0.5, 0.04, 8)
    sx = ox - 3.0                                                                                          # the L-screen
    for (a, b) in (((sx, oy + 0.4, 0.0), (sx, oy + 0.4, 2.1)), ((sx, oy + 0.4, 2.1), (sx, oy + 2.2, 2.1)), ((sx, oy + 2.2, 2.1), (sx, oy + 2.2, 0.0)), ((sx, oy + 1.3, 1.1), (sx, oy + 2.2, 1.1))):
        P.bar('bp_pole', a, b, 0.03)
    for z in np.arange(0.15, 2.1, 0.2): P.bar('bp_net', (sx, oy + 0.4, z), (sx, oy + 2.2 if z > 1.1 else oy + 1.3, z), 0.01)
    for yy in np.arange(oy + 0.5, oy + 2.2, 0.2): P.bar('bp_net', (sx, yy, 0.05), (sx, yy, 2.05 if yy < oy + 1.3 else 1.1), 0.01)
    x2, y2 = ox + 2.4, oy + 1.6                                                                            # a second machine, standing
    for a in (0.6, 2.6, 4.5): P.bar('bp_steel_d', (x2, y2, 1.0), (x2 + 0.6 * math.cos(a), y2 + 0.6 * math.sin(a), 0.0), 0.03)
    P.box('bp_machine', x2 - 0.35, x2 + 0.35, y2 - 0.3, y2 + 0.3, 1.0, 1.4); P.wheel('aq_black', x2, y2, 1.6, 0.26, 0.08, 14)
    P.box('bp_steel_d', ox + 0.8, ox + 1.8, oy - 0.2, oy + 0.4, 0.0, 0.8)                                       # the ball cart
    for i in range(12): P.drum('bp_ball', ox + 0.9 + (i % 4) * 0.25, oy - 0.1 + (i // 4) * 0.2, 0.8, 0.88, 0.05, 8)
    for _ in range(18): P.drum('bp_ball', ox + rng.uniform(-3.8, 3.6), oy + rng.uniform(-0.9, 2.6), 0.0, 0.08, 0.04, 8)


def weights(P, ox, oy, rng):
    """the weight room: a squat rack and its bar, plate trees, a bench press, a dumbbell rack, plates on the floor, the rubber mats"""
    P.box('aq_black', ox - 4.4, ox + 4.4, oy - 0.4, oy + 3.0, 0.0, 0.02)
    for (x, y) in ((ox - 3.6, oy + 0.8), (ox - 2.2, oy + 0.8), (ox - 3.6, oy + 2.0), (ox - 2.2, oy + 2.0)): P.box('bp_steel_d', x, x + 0.08, y, y + 0.08, 0.0, 2.3)
    P.box('bp_steel_d', ox - 3.6, ox - 2.12, oy + 0.8, oy + 2.08, 2.25, 2.3); P.bar('chrome', (ox - 4.2, oy + 0.9, 1.4), (ox - 1.5, oy + 0.9, 1.4), 0.025)
    for x in (ox - 4.0, ox - 1.75): P.wheel('aq_black', x, oy + 0.9, 1.4, 0.22, 0.06, 14)
    P.box('bp_pad', ox - 0.6, ox + 0.6, oy + 1.2, oy + 1.5, 0.4, 0.5); P.box('bp_steel_d', ox - 0.55, ox + 0.55, oy + 1.25, oy + 1.45, 0.0, 0.4)
    for x in (ox - 0.7, ox + 0.7): P.box('bp_steel_d', x - 0.04, x + 0.04, oy + 1.25, oy + 1.33, 0.0, 1.1)
    P.bar('chrome', (ox - 1.1, oy + 1.29, 1.05), (ox + 1.1, oy + 1.29, 1.05), 0.022)
    P.box('bp_steel_d', ox + 1.6, ox + 4.2, oy + 2.0, oy + 2.6, 0.0, 0.8)
    for k in range(9): P.tube_x('aq_black', ox + 1.7 + k * 0.28, ox + 1.9 + k * 0.28, oy + 2.3, 0.85, 0.07, 8)
    for (x, y) in ((ox + 2.4, oy + 0.6), (ox + 3.4, oy + 0.6)):
        P.drum('bp_steel_d', x, y, 0.0, 1.2, 0.03, 8)
        for k in range(4): P.drum('aq_black', x, y, 0.1 + k * 0.06, 0.14 + k * 0.06, 0.22 - k * 0.03, 14)
    for _ in range(6): u, v = ox + rng.uniform(-4.0, 4.0), oy + rng.uniform(-0.3, 2.8); P.drum('aq_black', u, v, 0.0, 0.05, rng.uniform(0.12, 0.23), 14)


def trunks(P, ox, oy, rng):
    """equipment trunks, black road cases on casters, lids up, the bats and the helmets still in them; a bat bag; helmets rolled out"""
    for k, (dx, dy) in enumerate(((-3.8, 0.6), (-2.0, 0.6), (-0.2, 0.7), (1.8, 0.5), (-3.0, 1.8), (0.8, 1.9))):
        x, y = ox + dx, oy + dy
        P.box('bp_trunk', x, x + 1.5, y, y + 0.8, 0.1, 0.85)
        for u in (x + 0.1, x + 1.3): P.drum('aq_black', u, y + 0.1, 0.0, 0.1, 0.06, 8)
        if k % 2 == 0:
            P.box('aq_black', x + 0.05, x + 1.45, y + 0.05, y + 0.75, 0.85, 0.86)
            P.prism_y('bp_trunk', y + 0.78, y + 0.82, [(x, 0.85), (x + 1.5, 0.85), (x + 1.5, 1.6), (x, 1.6)])
            for i in range(5): P.bar('bp_bat', (x + 0.2 + i * 0.25, y + 0.2, 0.86), (x + 0.3 + i * 0.25, y + 0.7, 0.9), 0.03)
        else:
            for i in range(3): P.drum('bp_helmet', x + 0.3 + i * 0.45, y + 0.4, 0.85, 1.05, 0.15, 12, 0.11)
    for _ in range(5): P.drum('bp_helmet', ox + rng.uniform(-4.0, 3.6), oy + rng.uniform(-0.8, 0.3), 0.0, 0.2, 0.15, 12, 0.11)
    P.tube_x('bp_cart', ox + 2.4, ox + 3.8, oy + 2.4, 0.15, 0.15, 10)


def laundry(P, ox, oy, rng):
    """laundry carts of uniforms nobody washed: four canvas bins on their frames, heaped, one tipped and its whites across the floor"""
    for k, (dx, dy) in enumerate(((-3.6, 0.6), (-1.8, 1.4), (0.2, 0.5), (2.2, 1.3))):
        x, y = ox + dx, oy + dy
        if k == 2:
            P.box('bp_canvas', x, x + 1.2, y, y + 0.8, 0.0, 0.8); P.poly('bp_shirt_w', [(x + 1.2, y), (x + 2.6, y - 0.3), (x + 2.8, y + 0.7), (x + 1.2, y + 0.8)], 0.0, 0.08)
            continue
        for (u, v) in ((x, y), (x + 1.1, y), (x, y + 0.7), (x + 1.1, y + 0.7)): P.drum('aq_black', u + 0.05, v + 0.05, 0.0, 0.1, 0.05, 8)
        P.box('bp_steel_d', x, x + 1.2, y, y + 0.8, 0.1, 0.16); P.box('bp_canvas', x + 0.02, x + 1.18, y + 0.02, y + 0.78, 0.16, 0.95)
        for _ in range(4): P.drum(('bp_shirt_w', 'bp_shirt', 'bp_shirt_w')[rng.randint(3)], x + rng.uniform(0.25, 0.95), y + rng.uniform(0.2, 0.6), 0.9, 1.1, rng.uniform(0.15, 0.28), 8)
    for _ in range(8): u, v = ox + rng.uniform(-4.0, 3.6), oy + rng.uniform(-0.8, 0.2); P.poly(('bp_shirt_w', 'bp_shirt')[rng.randint(2)], [(u, v), (u + 0.5, v + 0.1), (u + 0.4, v + 0.5), (u - 0.1, v + 0.4)], 0.0, 0.03)


def benches(P, ox, oy, rng):
    """clubhouse benches, bolted down: three long benches of wood on steel, a towel left on one, shoes under another"""
    for k, (dx, dy) in enumerate(((-3.8, 0.6), (-0.6, 1.6), (1.4, 0.4), (-3.4, 2.6), (1.0, 2.8))):
        x, y = ox + dx, oy + dy
        P.box('bp_wood', x, x + 2.8, y, y + 0.4, 0.42, 0.48)
        for u in (x + 0.3, x + 2.4): P.box('bp_steel_d', u, u + 0.06, y + 0.05, y + 0.35, 0.0, 0.42); P.box('bp_steel_d', u - 0.1, u + 0.16, y, y + 0.4, 0.0, 0.02)
    P.box('bp_shirt_w', ox - 3.2, ox - 2.6, oy + 0.55, oy + 1.05, 0.48, 0.52)
    for i in range(4): P.box('aq_black', ox + 1.8 + i * 0.35, ox + 2.05 + i * 0.35, oy + 0.0, oy + 0.3, 0.0, 0.1)


def tubs(P, ox, oy, rng):
    """the trainers' steel tubs, dry: two whirlpool tubs on their bases, the turbine arms, the ladder steps, the hoses, the drain"""
    for (x, y) in ((ox - 2.6, oy + 1.4), (ox + 1.8, oy + 1.6)):
        P.drum('bp_steel', x, y, 0.0, 1.0, 0.95, 20); P.drum('aq_black', x, y, 1.0, 1.01, 0.88, 20); P.drum('bp_steel_d', x, y, 0.95, 1.03, 0.97, 20)
        P.box('bp_steel', x + 0.7, x + 1.2, y - 0.3, y + 0.3, 1.0, 1.5); P.bar('bp_steel_d', (x + 0.9, y, 1.4), (x + 0.3, y, 0.6), 0.04)
        P.box('bp_steel_d', x - 1.3, x - 0.9, y - 0.4, y + 0.4, 0.0, 0.5)
    P.bar('aq_black', (ox - 1.6, oy + 1.2, 0.05), (ox + 0.6, oy + 0.4, 0.05), 0.03)
    P.drum('aq_black', ox - 0.2, oy + 0.2, 0.0, 0.01, 0.15, 10)


def trainers(P, ox, oy, rng):
    """trainers' tables, padded, on steel legs: three in a row, a roll of tape left on one; the tape cabinet, a stool on its casters"""
    for k, dx in enumerate((-3.6, -2.2, -0.8, 0.6)):
        x = ox + dx
        P.box('bp_pad', x, x + 0.8, oy + 0.5, oy + 2.4, 0.75, 0.88)
        for (u, v) in ((x + 0.05, oy + 0.55), (x + 0.7, oy + 0.55), (x + 0.05, oy + 2.3), (x + 0.7, oy + 2.3)): P.box('bp_steel_d', u, u + 0.05, v, v + 0.05, 0.0, 0.75)
        if k == 1: P.drum('paper', x + 0.4, oy + 1.0, 0.88, 0.94, 0.06, 10)
    P.box('bp_cab', ox + 2.6, ox + 4.0, oy + 1.8, oy + 2.4, 0.0, 1.8); P.box('aq_black', ox + 2.65, ox + 3.95, oy + 1.79, oy + 1.8, 0.2, 1.7)
    P.drum('bp_pad', ox + 2.4, oy + 0.8, 0.45, 0.55, 0.22, 12); P.drum('bp_steel_d', ox + 2.4, oy + 0.8, 0.0, 0.45, 0.03, 8)


def wall_ew(P, ox, oy, rng):
    """the clubhouse's block, a tile long, painted; a stripe of the team's colour long faded at a metre; a cap; scuffs"""
    P.box('bp_wall', ox - 6.0, ox + 6.0, oy, oy + 0.3, 0.0, WALL_H)
    for k in range(1, 17): z = k * 0.2; P.box('ts_course', ox - 6.0, ox + 6.0, oy - 0.004, oy, z - 0.006, z + 0.006)
    P.box('bp_red', ox - 6.0, ox + 6.0, oy - 0.006, oy, 1.0, 1.25); P.box('bp_navy', ox - 6.0, ox + 6.0, oy - 0.006, oy, 1.25, 1.35)
    P.box('pd_cap', ox - 6.0, ox + 6.0, oy - 0.02, oy + 0.32, WALL_H, WALL_H + 0.05)
    for _ in range(12): u, z = ox + rng.uniform(-5.8, 5.6), rng.uniform(0.1, 2.8); P.box('stain', u, u + rng.uniform(0.2, 0.9), oy - 0.006, oy - 0.004, z, z + rng.uniform(0.05, 0.4))


def wall_ns(P, ox, oy, rng):
    P.box('bp_wall', ox - 0.15, ox + 0.15, oy, oy + 12.0, 0.0, WALL_H); P.box('pd_cap', ox - 0.17, ox + 0.17, oy, oy + 12.0, WALL_H, WALL_H + 0.05)
    P.box('bp_red', ox - 0.16, ox + 0.16, oy, oy + 12.0, 1.0, 1.25)


CON_F = dict(stand=stand, store=store, restrooms=restrooms, tables=tables, bins=bins, beercart=beercart, condiments=condiments, wall_ew=wall_ew, wall_ns=wall_ns)
CLUB_F = dict(lockers=lockers, cages=cages, weights=weights, trunks=trunks, laundry=laundry, pitching=pitching, benches=benches, tubs=tubs, trainers=trainers)


def bp_con_parts(P, rng):
    for k, f in CON_F.items(): f(P, *CON_AT[k], rng)


def bp_club_parts(P, rng):
    for k, f in CLUB_F.items(): f(P, *CLUB_AT[k], rng)


def bp_mats(bpy, NF, F, M, which):
    if which not in ('bp_concourse', 'bp_clubhouse', 'tun_pieces'): return
    if which in ('bp_concourse', 'bp_clubhouse'): AR.ar_mats(bpy, NF, F, M, 'ar_range')
    m = lambda n, role, step, mul: NF.material(bpy, n, role, step, mul)
    M.update(bp_steel=m('in_stainless_stand', 'tape_grey', 3, 0.86), bp_steel_d=m('in_steel_dark_park', 'tape_grey', 1, 1.0), bp_panel=m('in_stand_panel', 'clay_rust', 2, 0.92),
             bp_shutter=m('in_shutter', 'tape_grey', 2, 0.9), bp_red=m('in_park_red', 'clay_rust', 2, 0.92), bp_yellow=m('in_mustard', 'clay_mustard', 3, 0.92),
             bp_menu=m('in_menu_dead', 'tape_grey', 1, 1.0), bp_shelf=m('in_store_shelf', 'clay_bone', 3, 0.9), bp_shirt=m('in_shirt_navy', 'clay_teal', 0, 1.0),
             bp_shirt_w=m('in_shirt_white', 'clay_bone', 4, 0.86), bp_cap=m('in_cap_red', 'clay_rust', 1, 1.0), bp_block=m('in_block_restroom', 'clay_bone', 3, 0.9),
             bp_slab=m('in_roof_slab', 'tape_grey', 2, 0.9), bp_sign=m('in_sign_dead', 'clay_teal', 2, 0.95), bp_table=m('in_table_green', 'metal_painted', 2, 0.95),
             bp_umbrella=m('in_umbrella_faded', 'clay_rust', 3, 0.9), bp_chair=m('in_chair_green', 'metal_painted', 2, 0.95), bp_bin=m('in_bin_grey', 'tape_grey', 2, 0.92),
             bp_bin_b=m('in_bin_blue', 'clay_teal', 1, 1.0), bp_cup=m('in_cup_white', 'clay_bone', 4, 0.86), bp_cart=m('in_cart_navy', 'clay_teal', 0, 1.0),
             bp_canopy=m('in_canopy_red', 'clay_rust', 2, 0.92), bp_wood=m('in_locker_oak', 'tape_masking', 2, 0.9), bp_wood_d=m('in_locker_oak_dark', 'clay_rust', 0, 1.0),
             bp_plate=m('in_nameplate', 'clay_bone', 4, 0.86), bp_turf=m('in_turf_dead', 'metal_painted', 1, 1.0), bp_plate_w=m('in_plate_white', 'clay_bone', 4, 0.86),
             bp_pole=m('in_cage_pole', 'tape_grey', 1, 1.0), bp_net=m('in_cage_net', 'rubber', 2, 1.0), bp_ball=m('in_ball_white', 'clay_bone', 4, 0.86),
             bp_machine=m('in_machine_blue', 'clay_teal', 1, 1.0), bp_bucket=m('in_bucket_orange', 'clay_rust', 3, 0.92), bp_pad=m('in_pad_vinyl', 'clay_teal', 0, 1.0),
             bp_trunk=m('in_trunk_black', 'rubber', 3, 1.0), bp_bat=m('in_bat_ash', 'tape_masking', 3, 0.9), bp_helmet=m('in_helmet_navy', 'clay_teal', 0, 1.0),
             bp_canvas=m('in_canvas_grey', 'tape_grey', 2, 0.92), bp_cab=m('in_cab_white', 'clay_bone', 3, 0.9), bp_wall=m('in_block_club', 'clay_bone', 3, 0.88),
             bp_navy=m('in_stripe_navy', 'clay_teal', 0, 1.0), bp_conc=m('in_stands_concrete', 'tape_grey', 2, 0.92), bp_conc_d=m('in_stands_concrete_dark', 'tape_grey', 1, 1.0))


TG.PARTS['bp_concourse'] = bp_con_parts
TG.PARTS['bp_clubhouse'] = bp_club_parts
TG.MAT_HOOKS.append(bp_mats)


# ---- the ceiling: the underside of the stands --------------------------------------------------------------------------------------
def ceil_ballpark(P, rng):
    """the underside of the stands from below: the raked concrete stepping down row by row (a riser every 0.8 m, each step a tone), its
    beams on every bay's line, conduit, a dead menu board hanging in every bay"""
    at = TG.at
    P.box('bp_conc', -3.0, 63.0, -3.0, 63.0, 0.0, 0.04)
    for r in range(-1, 6):
        for k in range(15):                                                                                 # the steps
            ya = at(0, r, 0, k * 0.8, 0.05)[1]; yb = at(0, r, 0, k * 0.8 + 0.4, 0.05)[1]
            P.box('bp_conc_d' if k % 2 else 'bp_conc', -3.0, 63.0, yb, ya, 0.04, 0.05 + 0.005 * (k % 3))
        y0, y1 = TG.band_y(r, 0.0, 0.6, 1.0); P.box('bp_conc_d', -3.0, 63.0, y0, y1, 0.04, 1.04)
        _, y = at(0, r, 0, 6.0, 0.4); P.tube_x('bp_steel_d', -3.0, 63.0, y, 0.4, 0.05, 8); P.tube_x('rustp', -3.0, 63.0, y + 0.3, 0.4, 0.06, 8)
    for c in range(-1, 6):
        x = c * TMT; P.box('bp_conc_d', x - 0.3, x + 0.3, -3.0, 63.0, 0.04, 0.9)
    for r in range(5):
        for c in range(5):
            x, y = at(c, r, 6.0, 8.0, 1.3); P.box('aq_black', x - 1.6, x + 1.6, y - 0.1, y + 0.1, 1.1, 1.6); P.box('bp_menu', x - 1.5, x + 1.5, y - 0.12, y - 0.1, 1.15, 1.55)
            for u in (x - 1.2, x + 1.2): P.bar('aq_black', (u, y, 0.05), (u, y, 1.1), 0.012)


TG.CEILINGS['ballpark'] = (ceil_ballpark, 'ballpark/ballpark_ceiling.webp', "the underside of the stands from below: the raked concrete stepping down, its beams, conduit, a dead menu board hanging in every bay")
TG.CEIL_DATA['ballpark'] = 'ballpark/ballpark.json'

# ---- the cut (the inside kit's) --------------------------------------------------------------------------------------------------
KIND = dict(stand='COVER', store='COVER', restrooms='WALL', tables='LOW_COVER', bins='LOW_COVER', beercart='COVER', condiments='LOW_COVER', lockers='WALL',
            trunks='COVER', laundry='LOW_COVER', cages='COVER', pitching='LOW_COVER', weights='COVER', benches='LOW_COVER', tubs='COVER', trainers='COVER',
            wall_ew='WALL', wall_ns='WALL')
HM = dict(stand=3.0, store=2.2, restrooms=3.4, tables=2.35, bins=1.5, beercart=2.5, condiments=1.3, lockers=2.3, trunks=1.6, laundry=1.15, cages=3.6,
          pitching=2.1, weights=2.3, benches=0.55, tubs=1.5, trainers=1.8, wall_ew=WALL_H + 0.05, wall_ns=WALL_H + 0.05)
NAME = dict(stand='A CONCESSION STAND', store='THE TEAM STORE', restrooms='THE RESTROOMS', tables='TABLES AND UMBRELLAS', bins='BINS', beercart='A BEER CART',
            condiments='A CONDIMENT STATION', lockers='LOCKERS', trunks='EQUIPMENT TRUNKS', laundry='LAUNDRY CARTS', cages='A BATTING CAGE',
            pitching='A PITCHING MACHINE', weights='WEIGHT RACKS', benches='BENCHES', tubs='STEEL TUBS', trainers="TRAINERS' TABLES",
            wall_ew="THE CLUBHOUSE'S WALL", wall_ns="THE CLUBHOUSE'S WALL")
BOX = dict(stand=(-6.0, 6.01, -0.1, 3.7 + 3.1 * 1.45), store=(-6.0, 6.01, -0.9, 3.8 + 2.3 * 1.45), restrooms=(-6.0, 6.01, -2.0, 6.2 + 3.5 * 1.45),
           tables=(-5.0, 4.6, -1.0, 3.2 + 2.4 * 1.45), bins=(-4.4, 4.4, -1.1, 2.6 + 1.5 * 1.45), beercart=(-3.6, 4.0, -1.0, 2.8 + 2.5 * 1.45),
           condiments=(-4.2, 4.2, -1.0, 2.8 + 1.3 * 1.45), lockers=(-6.0, 6.01, -0.5, 1.9 + 2.35 * 1.45), trunks=(-4.2, 4.2, -1.0, 2.8 + 1.65 * 1.45),
           laundry=(-4.2, 4.0, -1.0, 2.3 + 1.15 * 1.45), cages=(-6.0, 6.01, 0.4, 4.4 + 3.65 * 1.45), pitching=(-4.0, 3.2, -1.0, 2.7 + 2.1 * 1.45),
           weights=(-4.6, 4.6, -0.5, 3.1 + 2.35 * 1.45), benches=(-4.0, 4.4, -0.1, 3.3 + 0.6 * 1.45), tubs=(-4.2, 3.2, -0.1, 2.7 + 1.55 * 1.45),
           trainers=(-3.8, 4.2, 0.4, 2.5 + 1.85 * 1.45), wall_ew=(-6.0, 6.01, -0.3, 0.4 + (WALL_H + 0.1) * 1.45), wall_ns=(-0.6, 0.6, -0.05, 12.1 + (WALL_H + 0.1) * 1.45))
SHADOW = dict(wall_ns=0.5, restrooms=0.6)

K = KIT.make(TG, kit='ballpark', prefix='bp_', floor_render='bp_floor', floor_lists=[('floor', ROWS), ('ring', ROWS)],
             scenes=[('bp_concourse', CON_AT), ('bp_clubhouse', CLUB_AT)], box=BOX, kind=KIND, hm=HM, name=NAME, shadow=SHADOW, date='12_01',
             art_for="COMBAT FOUR's ballpark (slices/fight_ground/ballpark/ballpark.json): the names its handoff asked for, the garage's format. floor.floor and floor.ring are the concourse's concrete, sticky underfoot (soda dried in pools and rings, gum trodden black, the lanes the crowds walked; cups and wrappers), every mark inside its tile; laid from twenty of the sheet's cells.",
             how_it_lays={'the concourse': "bp_stand is a concession stand a tile long, so CCC is one long stand; bp_store's shelving a tile long, so SSS is one store; bp_restrooms is a block building a tile wide, so RR is one.",
                          'the clubhouse': "bp_lockers is two runs of open lockers back to back a tile long, so a run of L is a wall of lockers; bp_cages is a batting cage a tile long, so NNNN is one long cage."},
             sheet_name='THE_BALLPARK', card_id='cook7-the-ballpark-12-1', heading='THE BALLPARK, BEFORE AND NOW',
             sub='on his phone, 390 x 844, as the fight opens on the concourse: before (every piece a stand-in), now, and now with the stands overhead at his 10%',
             off_label='NOW, THE STANDS OFF', meets_label='NOW, AS HE MEETS IT: THE STANDS AT 10%', close_title='CLOSE IN, AND THE CLUBHOUSE',
             close_sub='the concession stands and the restrooms; the clubhouse: lockers, batting cages, the weight room, the tubs',
             closes=[('THE STANDS', 'stands'), ('THE RESTROOMS', 'restrooms')], other=('THE CLUBHOUSE', 'club'), pieces_title='THE PIECES AT THEIR OWN PIXELS',
             pieces_sub='a concession stand, the store, the restrooms, tables, bins, a beer cart, condiments; lockers, a batting cage, a pitching machine, weights, trunks, laundry, benches, tubs, trainers\' tables',
             rows=[(('stand', 'store'), 190), (('restrooms', 'lockers'), 220), (('cages', 'weights'), 190), (('tables', 'bins', 'beercart', 'condiments'), 140), (('trunks', 'laundry', 'pitching', 'benches'), 130), (('tubs', 'trainers', 'wall_ew'), 130)],
             floor_title="THE CONCOURSE'S CONCRETE AND THE STANDS OVERHEAD AT FULL STRENGTH", floor_sub='soda dried in rings, gum trodden black, cups; the raked concrete underside, a dead menu board in every bay')


def cut(): KIT.cut(K)


def sheet(before_dir, page_dir): KIT.sheet(K, before_dir, page_dir)


if __name__ == '__main__':
    a = sys.argv[1:]
    if a and a[0] == 'render':
        for n in [x for x in a[1:] if not x.startswith('--')]:
            fn = TG.scene_ground(n, '--quick' in a) if n == 'bp_floor' else TG.scene_pieces(n, '--quick' in a) if n in ('bp_concourse', 'bp_clubhouse') else TG.scene_ceiling('ballpark', '--quick' in a)
            print('  rendered', n, fn, flush=True)
    elif a and a[0] == 'cut': cut()
    elif a and a[0] == 'sheet': sheet(a[1], a[2])
    else: print(__doc__)
