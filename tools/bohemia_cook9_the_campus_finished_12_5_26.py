#!/usr/bin/env python3
"""BOHEMIA -- COOK NINE [the campus, finished] (12/5/26; COMBAT FOUR's campus, the twelfth of the 27 stand-in insides; COOK EIGHT's NEXT (3),
handoffs/COOK_FIVE.md; VAMILY rule 480(b): finished art where a stand-in still stands; rule 482; rule 495(b): this tool says only what is its
own, the cut and the sheet are the inside kit's; rule 512: every picture inside the site's budget; rules 461, 441, 416, 451(a); rule 510(g):
more science and salvaged tech in what is drawn, inside the analog horror law).

COMBAT FOUR's campus (THE CAMPUS, slices/fight_ground/campus/campus.json; the map's university east of the Strip): its lecture hall (fixed rows
of seats with their tablet arms, the demonstration bench and the lectern at the front, carts, the bags left on the floor) or its science labs
(fume hoods along the walls, island lab benches with their sinks and gas taps, gas cylinders chained in racks, the stockroom's shelves, the
vending machines in the corridor, carts). All 12 of its pieces were stand-ins and its ceiling was drawn by the page. These are the pictures
under its names, through the master rig, ON this lane's battery farm tool:

  THE FLOOR        campus_floor_0.webp (floor.floor, floor.ring): the halls' vinyl tile laid in a checker of 1.5 m blocks, bone and grey
                   (the size his phone can see), the bone worn through where the feet went, scuffed black where the chairs were dragged, a
                   chemical burn bleached into it, chalk dust, every mark inside its tile. Laid from twenty cells.
  THE PIECES       cp_seats (a row of fixed seats a tile long, their tablet arms up or down, a seat or two broken; so sssss is one row),
                   cp_demobench (the demonstration bench a tile long: its black top, its sink and taps, the burners, the glassware still on
                   it; so BBB is one bench), cp_lectern (the lectern, its gooseneck, the slide remote), cp_carts (an AV cart and a lab cart,
                   the projector still on one), cp_bags (the bags left where they were dropped: backpacks, a laptop sleeve, a notebook
                   open), cp_hoods (a bank of fume hoods a tile long: steel cabinets taller than a man, their glass sashes, ONE SASH HALF
                   DOWN OVER A FLASK STILL STANDING, the duct up; so HHH is one bank), cp_shelves (the stockroom's steel shelves a tile
                   long, brown bottles and boxes, gaps), cp_benches (an island lab bench a tile wide: its black resin top, the sink, the
                   gas taps and the reagent shelf down its spine; so the LL block is one island), cp_gas (gas cylinders chained in a rack,
                   one down), cp_vending (two vending machines, glass fronts, the coils empty, ONE STILL LIT), cp_wall_ew/_ns (painted
                   block, a chair rail, a corkboard of notices gone blank).
  THE CEILING      campus_ceiling.webp (rule 451(a), 'joist'): the halls' drop ceiling from under it: its grid, the acoustic tiles, a
                   few fallen through to the dark, a dead troffer in every bay, a projector on its mount, the labs' ducts.

  /tmp/v/bin/python tools/bohemia_cook9_the_campus_finished_12_5_26.py render cp_floor | cp_hall | cp_labs | ceil_campus
  python3 tools/bohemia_cook9_the_campus_finished_12_5_26.py cut | sheet <before_dir> <page_dir>

REFERENCE CHECK: a university lecture hall (fixed upholstered seats about 0.55 m a seat with fold-down tablet arms, banks with aisles; at the
front a demonstration bench of black epoxy resin with a sink and gas, the lectern, the screens; projection) and its teaching labs (island
benches about 0.75 m high with resin tops, sinks, gas cocks and a reagent shelf down the middle; fume hoods about 2.4 m high and 1.5 m wide
with vertical glass sashes and their exhaust ducts; compressed gas cylinders about 1.5 m chained in racks; a stockroom of steel shelving and
brown reagent bottles; vending machines in the corridor). Vinyl composition tile underfoot, a suspended acoustic ceiling over it.
No school marks. The twins: this lane's battery farm (the cabinets, the desk), ballpark (the store's shelving) and arsenal (the racks).
ANALOG HORROR: the bags still on the floor where they were dropped when the dollar died; one vending machine still lit with nothing in it;
a fume hood's sash half down over a flask nobody took out.
No reference game.
"""
import os, sys, json, math, re
import numpy as np
from PIL import Image

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'tools'))
import bohemia_cook7_inside_kit as KIT                            # the cut, the sheet, the ceiling's hand-off, once (rule 495(b))
import bohemia_cook9_the_battery_farm_finished_12_5_26 as BT      # the battery farm (and the chain under it: ballpark, arsenal, ...)

BP = BT.BP; TS = BT.TS; TG = BT.TG; FW = BT.FW; HS = BT.HS
W, H, PPM, PYM, SIDE, TMT, TW, TH = TG.W, TG.H, TG.PPM, TG.PYM, TG.SIDE, TG.TM, TG.TW, TG.TH
tile_xy = HS.tile_xy
ROWS = BT.ROWS


# ---- the ground: the halls' vinyl tile ---------------------------------------------------------------------------------------------
def plan_cp_floor(ID, seed=401):
    xm, ty, lx, ly, col, row = TG.tgrid(); rng = np.random.RandomState(seed)
    gid = np.full((H, W), ID['hall_slab'], np.uint8)
    w = TG.win(lx, ly, 0.5, 1.5)
    dust = TG.mixn(FW.vnoise((H, W), 2.0 * PPM, rng), TG.pnoise(rng, 2.0), w)
    dark = 0.06 + np.clip((0.5 - dust) / 0.3, 0, 1) * 0.05
    # THE TILE, LAID IN A CHECKER THE PHONE CAN SEE: a house tile is about 44 points on his phone, so a 30 cm square is one point and
    # vanishes (measured on the first render, 12/5: the floor read as plain slab). The halls are laid the way school floors are, in
    # 1.5 m blocks of the two tones (the bone tile and the grey), eight to a house tile so every edge meets; the bone one wears
    # through to grey where the feet went (the paint's own wornthrough)
    # laid half a block off the tile's edge (measured 12/5: laid ON the edge, every join is a block's edge and the gate's ANY TILE MEETS
    # ANY TILE read 24.8 against 11.8; half a block off, a tile's edge runs through the middle of a block both tiles share)
    q = 1.5; ix, iy = np.floor((lx + q / 2) / q).astype(int), np.floor((ly + q / 2) / q).astype(int)
    gid[(ix + iy) % 2 == 1] = ID['gar_white']
    pale = np.full((H, W), 0.08, np.float32)
    for r in range(5):
        for c in range(5):
            sy, sx = tile_xy(r, c); X, Y = lx[sy, sx], ly[sy, sx]; D, Pl = dark[sy, sx], pale[sy, sx]
            Wn = TG.win(X, Y, 0.9, 1.2); nn = FW.vnoise(X.shape, 0.5 * PPM, rng)
            for _ in range(rng.randint(8, 18)):                                                            # chair scuffs, black arcs
                cx, cy = rng.uniform(1.5, 10.5), rng.uniform(1.5, 10.5); a = rng.uniform(0, 3.14); L = rng.uniform(0.2, 0.6)
                D[TS.seg_d(X, Y, cx, cy, cx + L * math.cos(a), cy + L * math.sin(a)) < 0.018] = 0.5
            if rng.rand() < 0.35:                                                                          # a chemical burn, bleached
                cx, cy = rng.uniform(3.5, 8.5), rng.uniform(3.5, 8.5); rr = rng.uniform(0.4, 0.9)
                d0 = np.hypot(X - cx, (Y - cy) * 1.2) * (0.7 + 0.6 * nn)
                Pl[:] = np.maximum(Pl, np.clip((rr - d0) / (0.4 * rr), 0, 1) * 0.55 * Wn)
                D[:] = np.maximum(D, np.clip(1 - np.abs(d0 - rr) / 0.05, 0, 1) * 0.35 * Wn)
            for _ in range(rng.randint(1, 3)):                                                             # chalk dust trodden in
                cx, cy = rng.uniform(3.0, 9.0), rng.uniform(3.0, 9.0)
                Pl[:] = np.maximum(Pl, np.clip(1 - np.hypot(X - cx, Y - cy) / rng.uniform(0.6, 1.3), 0, 1) * 0.2 * (0.5 + nn) * Wn)
            ax = rng.uniform(3.5, 8.5)                                                                     # the walk worn grey
            D[:] += np.clip(1 - np.abs(Y - ax) / 1.0, 0, 1) * Wn * (0.04 + 0.04 * nn)
    return gid, np.clip(dark, 0, 1), np.clip(pale, 0, 1)


TG.PLANS['cp_floor'] = plan_cp_floor


def cp_floor_things(bpy, NF, M, rng):
    inside = lambda r_: (12.0 * r_.randint(5) + r_.uniform(1.4, 10.6), 12.0 * r_.randint(5) + r_.uniform(1.4, 10.6))   # (inside a tile)
    out = FW.debris(bpy, NF, {'rubber': M['rubber'], 'card': M['card'], 'paper': M['paper']}, rng, inside, 120)       # handouts, wrappers
    bits = []                                                                                              # pens and chalk stubs
    for _ in range(160):
        x, y = inside(rng); bits.append((x, y, 0.0, rng.uniform(0.08, 0.14), 0.012, 0.012, rng.uniform(0, 6.3), 0.0))
    mat = NF.material(bpy, 'in_pen_blue', 'clay_teal', 1, 1.0)
    o = NF.instances(bpy, 'pens', (NF.CUBE_V, NF.CUBE_F), bits, mat, 0.2, rng)
    return out + ([o] if o is not None else [])


TG.GARAGE_THINGS['cp_floor'] = cp_floor_things

# ---- the pieces ------------------------------------------------------------------------------------------------------------
HALL_AT = dict(seats=(8.0, 46.0), demobench=(24.0, 46.0), lectern=(40.0, 46.0), carts=(52.0, 46.0), bags=(7.0, 26.0), vending=(21.0, 26.0),
               gas=(33.0, 26.0), wall_ew=(10.0, 8.0), wall_ns=(57.5, 6.0))
LABS_AT = dict(hoods=(8.0, 46.0), shelves=(24.0, 46.0), benches=(40.0, 41.0))
WALL_H = 3.4


def seats(P, ox, oy, rng):
    """a row of fixed seats a tile long (so a run of s is one row): the standards bolted to the floor, the upholstered seat and back, the
    tablet arm folded down on some, a seat or two broken off"""
    y0 = oy + 0.3; n = 22; sw = 12.0 / n
    P.box('cp_steel', ox - 6.0, ox + 6.0, y0 + 0.3, y0 + 0.36, 0.0, 0.04)                                     # the riser rail
    for k in range(n):
        a = ox - 6.0 + k * sw; b = a + sw
        P.box('cp_steel', a - 0.02, a + 0.03, y0 + 0.1, y0 + 0.62, 0.0, 0.62)                                 # the standard
        if rng.rand() < 0.07:                                                                               # broken off
            P.box('cp_seat', a + 0.05, b - 0.03, y0 - 0.6, y0 - 0.15, 0.0, 0.1); continue
        down = rng.rand() < 0.6
        P.box('cp_seat', a + 0.04, b - 0.02, y0, y0 + 0.48, 0.42, 0.5) if down else P.box('cp_seat', a + 0.04, b - 0.02, y0 + 0.3, y0 + 0.42, 0.45, 0.92)
        P.box('cp_seat', a + 0.04, b - 0.02, y0 + 0.48, y0 + 0.6, 0.45, 0.95)                                   # the back
        P.box('cp_seat_d', a + 0.04, b - 0.02, y0 + 0.58, y0 + 0.62, 0.5, 0.95)
        if rng.rand() < 0.45: P.box('cp_tablet', a + 0.06, min(b + 0.12, ox + 6.0), y0 - 0.05, y0 + 0.25, 0.68, 0.71)   # the tablet arm, down (never past the row's end)
    P.box('cp_steel', ox - 6.0, ox + 6.0, y0 + 0.6, y0 + 0.66, 0.94, 0.97)


def demobench(P, ox, oy, rng):
    """the demonstration bench a tile long (so BBB is one bench): the black resin top, the cabinets under it, the sink and its gooseneck
    tap, gas cocks, two burners, the glassware still on it, the projection screen behind it on its own frame, bare"""
    y0, y1 = oy + 0.5, oy + 1.4
    P.box('cp_cab', ox - 6.0, ox + 6.0, y0 + 0.05, y1, 0.0, 0.86); P.box('cp_resin', ox - 6.0, ox + 6.0, y0, y1 + 0.05, 0.86, 0.92)
    for x in np.arange(ox - 6.0, ox + 6.0, 1.2): P.box('cp_cab_d', x + 0.04, x + 1.16, y0 + 0.04, y0 + 0.05, 0.1, 0.78); P.box('chrome', x + 0.5, x + 0.7, y0, y0 + 0.04, 0.68, 0.72)
    for sx in (ox - 3.0, ox + 3.0):
        P.box('aq_black', sx - 0.35, sx + 0.35, y0 + 0.25, y0 + 0.75, 0.9, 0.93); P.bar('chrome', (sx, y1 - 0.15, 0.92), (sx, y1 - 0.15, 1.3), 0.02); P.bar('chrome', (sx, y1 - 0.15, 1.3), (sx, y0 + 0.5, 1.2), 0.02)
    for x in np.arange(ox - 5.4, ox + 6.0, 1.5): P.box('cp_gascock', x, x + 0.08, y1 - 0.08, y1, 0.92, 1.0)
    for bx_ in (ox - 1.2, ox + 1.4): P.drum('chrome', bx_, y0 + 0.4, 0.92, 1.05, 0.05, 8); P.drum('cp_glass', bx_, y0 + 0.4, 1.2, 1.4, 0.11, 10, 0.03)
    for _ in range(9):                                                                                          # the glassware still on it
        u = ox + rng.uniform(-5.6, 5.6); v = y0 + rng.uniform(0.2, 0.7); hh = rng.uniform(0.12, 0.28)
        P.drum('cp_glass', u, v, 0.92, 0.92 + hh, rng.uniform(0.04, 0.08), 10, 0.02 if rng.rand() < 0.5 else None)
    P.box('aq_black', ox - 4.0, ox + 4.0, y1 + 0.5, y1 + 0.56, 1.4, 3.2); P.box('cp_screen', ox - 3.9, ox + 3.9, y1 + 0.49, y1 + 0.5, 1.5, 3.1)   # the screen on its frame,
    for x in (ox - 4.05, ox + 3.95):                                                                            # its two legs to the floor and their feet
        P.box('cp_steel', x, x + 0.1, y1 + 0.48, y1 + 0.58, 0.0, 3.25); P.box('cp_steel', x - 0.25, x + 0.35, y1 + 0.2, y1 + 0.9, 0.0, 0.05)


def lectern(P, ox, oy, rng):
    """the lectern at the front of the hall: its body and slanted top, the gooseneck mic, the slide remote left on it; the instructor's
    table beside it and its chair; a rolling whiteboard, wiped but for a ghost; the cable to the floor box (a piece of cover must paint
    a tenth of its tile to read as one on his phone: COMBAT FOUR's 9%, the first cut of the lectern alone measured 2.5%)"""
    x0, x1, y0, y1 = ox - 0.6, ox + 0.6, oy + 0.5, oy + 1.2
    P.box('cp_wood', x0, x1, y0, y1, 0.0, 1.0); P.prism_y('cp_wood', y0 - 0.1, y1, [(x0 - 0.05, 1.0), (x1 + 0.05, 1.0), (x1 + 0.05, 1.12), (x0 - 0.05, 1.18)])
    P.bar('aq_black', (ox + 0.4, y1 - 0.1, 1.12), (ox + 0.25, y0 + 0.2, 1.45), 0.012); P.drum('aq_black', ox + 0.25, y0 + 0.2, 1.43, 1.5, 0.03, 8)
    P.box('aq_black', ox - 0.2, ox - 0.05, y0 + 0.3, y0 + 0.4, 1.12, 1.15)
    tx = ox + 1.2                                                                                              # the instructor's table, its chair
    P.box('cp_tablet', tx, tx + 2.4, oy + 0.6, oy + 1.4, 0.72, 0.76); P.box('cp_steel', tx, tx + 2.4, oy + 0.58, oy + 0.62, 0.3, 0.72)
    for u in (tx + 0.05, tx + 2.3): P.box('cp_steel', u, u + 0.05, oy + 0.65, oy + 1.35, 0.0, 0.72)
    P.box('paper', tx + 0.3, tx + 0.8, oy + 0.8, oy + 1.2, 0.76, 0.8); P.drum('bp_cup', tx + 1.9, oy + 1.0, 0.76, 0.86, 0.04, 8)
    P.drum('cp_steel', tx + 1.2, oy + 1.9, 0.0, 0.45, 0.03, 8); P.box('cp_seat', tx + 0.95, tx + 1.45, oy + 1.65, oy + 2.15, 0.45, 0.52); P.box('cp_seat', tx + 0.97, tx + 1.43, oy + 2.1, oy + 2.18, 0.52, 0.95)
    wx = ox - 3.6                                                                                              # the rolling whiteboard
    for u in (wx, wx + 1.9): P.box('cp_steel', u, u + 0.05, oy + 0.9, oy + 0.95, 0.0, 1.95); P.box('cp_steel', u - 0.25, u + 0.3, oy + 0.6, oy + 1.25, 0.0, 0.04)
    P.box('cp_screen', wx, wx + 1.95, oy + 0.88, oy + 0.92, 0.8, 1.9); P.box('cp_steel', wx, wx + 1.95, oy + 0.84, oy + 0.92, 0.78, 0.82)
    P.box('cp_ghost', wx + 0.3, wx + 1.5, oy + 0.875, oy + 0.88, 1.2, 1.6)
    P.drum('cp_steel', ox - 1.4, oy + 0.6, 0.0, 0.7, 0.03, 8); P.drum('cp_seat', ox - 1.4, oy + 0.6, 0.7, 0.76, 0.2, 12)                     # the stool
    P.bar('aq_black', (ox, y0 + 0.1, 0.02), (ox - 1.6, oy - 0.2, 0.02), 0.015); P.box('cp_steel', ox - 1.8, ox - 1.5, oy - 0.4, oy - 0.1, 0.0, 0.03)


def av_cart(P, x, y, rng, proj=True):
    for (u, v) in ((x, y), (x + 0.9, y), (x, y + 0.6), (x + 0.9, y + 0.6)): P.drum('aq_black', u, v, 0.0, 0.1, 0.05, 8)
    for z in (0.15, 0.55, 1.0): P.box('cp_cart', x - 0.05, x + 0.95, y - 0.05, y + 0.65, z, z + 0.04)
    for (u, v) in ((x - 0.05, y - 0.05), (x + 0.92, y - 0.05), (x - 0.05, y + 0.62), (x + 0.92, y + 0.62)): P.box('cp_cart', u, u + 0.03, v, v + 0.03, 0.1, 1.04)
    if proj: P.box('cp_proj', x + 0.15, x + 0.75, y + 0.1, y + 0.55, 1.04, 1.2); P.drum('cp_glass', x + 0.3, y + 0.1, 1.08, 1.17, 0.05, 10)
    else: P.box('aq_black', x + 0.05, x + 0.85, y + 0.05, y + 0.55, 0.59, 0.9); P.box('aq_black', x + 0.1, x + 0.8, y + 0.1, y + 0.5, 1.04, 1.45)


def lab_cart(P, x, y, rng):
    for (u, v) in ((x, y), (x + 1.0, y), (x, y + 0.5), (x + 1.0, y + 0.5)): P.drum('aq_black', u, v, 0.0, 0.1, 0.05, 8)
    for z in (0.15, 0.5, 0.85): P.box('cp_steel', x - 0.05, x + 1.05, y - 0.05, y + 0.55, z, z + 0.03)
    for (u, v) in ((x - 0.05, y - 0.05), (x + 1.02, y - 0.05), (x - 0.05, y + 0.52), (x + 1.02, y + 0.52)): P.box('cp_steel', u, u + 0.03, v, v + 0.03, 0.1, 0.9)
    for _ in range(8): P.drum('cp_glass', x + rng.uniform(0.05, 0.95), y + rng.uniform(0.05, 0.45), 0.88, 0.88 + rng.uniform(0.1, 0.22), rng.uniform(0.03, 0.06), 8)
    for _ in range(4): P.drum('cp_bottle', x + rng.uniform(0.05, 0.95), y + rng.uniform(0.05, 0.45), 0.53, 0.75, 0.05, 8)


def carts(P, ox, oy, rng):
    """the carts pushed to the wall: two AV carts (the projector still on one, a dead monitor on the other), two lab carts of glassware,
    one tipped and its glass across the floor, boxes"""
    av_cart(P, ox - 3.2, oy + 0.6, rng); av_cart(P, ox - 2.0, oy + 1.7, rng, proj=False)
    P.bar('aq_black', (ox - 2.45, oy + 0.9, 1.1), (ox - 1.7, oy + 0.2, 0.02), 0.012)
    lab_cart(P, ox - 0.4, oy + 0.4, rng); lab_cart(P, ox + 1.0, oy + 1.6, rng)
    P.box('cp_steel', ox + 2.0, ox + 3.1, oy + 0.3, oy + 0.33, 0.0, 0.55); P.box('cp_steel', ox + 2.0, ox + 3.1, oy + 0.3, oy + 0.85, 0.0, 0.03)   # the tipped one
    for _ in range(14): P.drum('cp_glass', ox + rng.uniform(1.8, 3.6), oy + rng.uniform(-0.6, 0.3), 0.0, 0.04, rng.uniform(0.02, 0.05), 6)
    for k in range(3): P.box(('card', 'cp_box', 'card')[k], ox + 2.6 + k * 0.1, ox + 3.2 + k * 0.1, oy + 1.4 + k * 0.4, oy + 1.8 + k * 0.4, 0.0, 0.4 - k * 0.08)
    for k in range(4):                                                                                        # the chairs stacked by the carts
        z = k * 0.12; P.box('cp_seat', ox - 3.4, ox - 2.9, oy + 2.4, oy + 2.9, 0.45 + z, 0.5 + z); P.box('cp_seat', ox - 3.38, ox - 2.92, oy + 2.85, oy + 2.93, 0.5 + z, 0.95 + z)
    for (u, v) in ((ox - 3.4, oy + 2.4), (ox - 2.95, oy + 2.4), (ox - 3.4, oy + 2.85), (ox - 2.95, oy + 2.85)): P.box('cp_steel', u, u + 0.04, v, v + 0.04, 0.0, 0.45)


def bags(P, ox, oy, rng):
    """the bags left where they were dropped when the room emptied: backpacks slumped along a row's foot, two tipped and spilled, a
    laptop sleeve, a jacket, notebooks open, a water bottle, chairs knocked back"""
    cols = ('cp_pack', 'cp_pack_b', 'cp_pack_c', 'rubber')
    for k, (dx, dy) in enumerate(((-4.0, 0.8), (-3.0, 1.6), (-2.1, 0.6), (-1.0, 1.4), (0.1, 0.7), (1.0, 1.8), (1.9, 0.9), (2.8, 1.6), (-3.6, 2.6), (0.4, 2.7),
                                  (-2.4, 2.2), (1.6, 2.6), (2.9, 0.3), (-0.6, 0.0), (3.4, 2.5))):
        x, y = ox + dx, oy + dy; m = cols[k % 4]
        if k in (3, 7):                                                                                       # tipped, spilled
            P.box(m, x, x + 0.5, y, y + 0.42, 0.0, 0.3); P.poly('paper', [(x - 0.7, y - 0.4), (x - 0.2, y - 0.5), (x - 0.15, y - 0.15), (x - 0.65, y - 0.05)], 0.0, 0.01)
            for _ in range(4): u, v = x + rng.uniform(-0.9, 0.3), y + rng.uniform(-0.8, 0.0); P.box(('paper', 'cp_bottle_b', 'cp_pack_c')[rng.randint(3)], u, u + 0.2, v, v + 0.28, 0.0, 0.03)
            continue
        P.box(m, x, x + 0.5, y, y + 0.3, 0.0, 0.42); P.drum(m, x + 0.25, y + 0.15, 0.4, 0.48, 0.2, 10, 0.12); P.box('aq_black', x + 0.1, x + 0.4, y - 0.04, y, 0.08, 0.3)
    P.poly('cp_pack_c', [(ox - 1.6, oy + 2.4), (ox - 0.7, oy + 2.2), (ox - 0.5, oy + 2.9), (ox - 1.4, oy + 3.1)], 0.0, 0.06)      # a jacket
    P.box('aq_black', ox - 2.6, ox - 2.25, oy - 0.3, oy + 0.0, 0.0, 0.03); P.box('cp_screen', ox - 2.58, ox - 2.27, oy - 0.28, oy - 0.02, 0.03, 0.035)
    P.tube_x('cp_bottle_b', ox + 0.9, ox + 1.15, oy + 0.1, 0.04, 0.04, 8)
    for k, (dx, dy) in enumerate(((3.6, 0.4), (-4.6, 1.6), (-1.6, 3.2), (2.2, 3.1))):                        # chairs knocked back
        x, y = ox + dx, oy + dy; P.box('cp_seat', x - 0.25, x + 0.25, y, y + 0.85, 0.0, 0.08); P.box('cp_steel', x - 0.22, x + 0.22, y + 0.8, y + 0.88, 0.0, 0.45)


def vending(P, ox, oy, rng):
    """the vending machines in the corridor: three (snacks, drinks, coffee), their glass fronts, the coils empty, the keypads, ONE STILL
    LIT; a bin and a recycling bin beside them, wrappers"""
    for k, x in enumerate((ox - 1.6, ox - 0.5, ox + 0.6)):
        lit = (k == 1); y0 = oy + 0.6; m = ('cp_vend_b', 'cp_vend', 'cp_vend_b')[k]
        P.box(m, x, x + 1.0, y0, y0 + 0.85, 0.0, 1.85)
        P.box('cp_vend_lit' if lit else 'aq_black', x + 0.06, x + 0.72, y0 - 0.01, y0, 0.3, 1.75)
        for z in np.arange(0.45, 1.7, 0.25):
            P.box('cp_steel', x + 0.08, x + 0.7, y0 + 0.02, y0 + 0.3, z, z + 0.015)
            for j in range(4): P.bar('cp_coil', (x + 0.15 + j * 0.15, y0 + 0.05, z + 0.04), (x + 0.15 + j * 0.15, y0 + 0.28, z + 0.04), 0.012)
        P.box('aq_black', x + 0.76, x + 0.95, y0 - 0.01, y0, 1.0, 1.4); P.box('cp_steel', x + 0.78, x + 0.93, y0 - 0.02, y0 - 0.01, 0.4, 0.55)
    for k, x in enumerate((ox + 1.9, ox + 2.5)):
        P.drum(('bp_bin', 'bp_bin_b')[k], x, oy + 1.0, 0.0, 0.95, 0.26, 14); P.drum('aq_black', x, oy + 1.0, 0.95, 0.97, 0.22, 14)
    for _ in range(14): u, v = ox + rng.uniform(-2.0, 3.0), oy + rng.uniform(-0.6, 0.4); P.box(('paper', 'bp_red', 'cp_pack_b')[rng.randint(3)], u, u + 0.12, v, v + 0.08, 0.0, 0.02)


def gas(P, ox, oy, rng):
    """gas cylinders chained in two racks against the wall, their caps and regulators, one down on the floor, a cylinder hand truck"""
    for r, (rx, ry, n) in enumerate(((ox - 2.6, oy + 0.9, 5), (ox + 0.8, oy + 1.3, 4))):
        P.box('cp_steel', rx, rx + n * 0.62 + 0.4, ry + 0.3, ry + 0.36, 0.0, 1.3)
        for z in (0.6, 1.1): P.box('cp_chain', rx, rx + n * 0.62 + 0.4, ry - 0.24, ry - 0.2, z, z + 0.03)
        for k in range(n):
            x = rx + 0.3 + k * 0.62; m = ('cp_cyl_g', 'cp_cyl_b', 'cp_cyl_g', 'cp_cyl_y', 'cp_cyl_b')[(k + r) % 5]
            P.drum(m, x, ry, 0.0, 1.45, 0.23, 14, 0.18); P.drum('chrome', x, ry, 1.45, 1.6, 0.06, 8)
            if k % 2 == 0: P.box('chrome', x - 0.05, x + 0.05, ry - 0.15, ry, 1.5, 1.62)
    P.tube_x('cp_cyl_g', ox - 0.6, ox + 0.85, oy + 0.3, 0.23, 0.23, 14); P.drum('chrome', ox + 0.95, oy + 0.3, 0.1, 0.36, 0.06, 8)
    hx, hy = ox + 3.9, oy + 0.6                                                                                 # the hand truck, a cylinder strapped on
    P.bar('cp_steel', (hx - 0.25, hy + 0.2, 0.1), (hx - 0.25, hy + 0.45, 1.4), 0.02); P.bar('cp_steel', (hx + 0.25, hy + 0.2, 0.1), (hx + 0.25, hy + 0.45, 1.4), 0.02)
    P.wheel('aq_black', hx - 0.3, hy + 0.2, 0.15, 0.15, 0.06, 10); P.wheel('aq_black', hx + 0.3, hy + 0.2, 0.15, 0.15, 0.06, 10)
    P.drum('cp_cyl_y', hx, hy + 0.3, 0.12, 1.5, 0.22, 14, 0.17)


def hood_one(P, a, b, y0, rng, half=False):
    """one fume hood 2.0 m wide: the steel cabinet, its base cabinets, the glass sash (up, down or half), the light panel, the duct"""
    P.box('cp_hood', a, b, y0, y0 + 0.9, 0.0, 2.45); P.box('cp_hood_d', a, b, y0 - 0.01, y0, 0.0, 0.9)
    P.box('aq_black', a + 0.12, b - 0.12, y0 - 0.006, y0, 0.95, 2.05)                                          # the opening
    zs = 1.35 if half else (1.95 if rng.rand() < 0.5 else 1.05)
    P.box('cp_sash', a + 0.12, b - 0.12, y0 - 0.04, y0 - 0.02, zs, zs + 0.75); P.box('cp_hood_d', a + 0.12, b - 0.12, y0 - 0.05, y0 - 0.02, zs, zs + 0.04)
    P.box('cp_resin', a + 0.12, b - 0.12, y0, y0 + 0.75, 0.9, 0.95)
    P.box('cp_hood_d', a, b, y0 - 0.01, y0, 2.1, 2.4)
    P.drum('cp_duct', (a + b) / 2, y0 + 0.5, 2.45, 3.3, 0.18, 14)
    if half:                                                                                                   # the flask nobody took out
        P.drum('cp_glass', (a + b) / 2 - 0.3, y0 + 0.3, 0.95, 1.12, 0.09, 12, 0.03); P.drum('cp_flask', (a + b) / 2 - 0.3, y0 + 0.3, 0.95, 1.0, 0.085, 12)
        P.drum('cp_glass', (a + b) / 2 + 0.2, y0 + 0.4, 0.95, 1.2, 0.04, 10)


def hoods(P, ox, oy, rng):
    """a bank of fume hoods a tile long (so HHH is one bank): six hoods side by side, one sash half down over a flask still standing"""
    for k in range(6):
        a = ox - 6.0 + k * 2.0; hood_one(P, a, a + 2.0, oy + 0.4, rng, half=(k == 2))
        if k: P.box('aq_black', a - 0.015, a + 0.015, oy + 0.39, oy + 0.4, 0.0, 2.45)                           # the seam between two hoods


def shelves(P, ox, oy, rng):
    """the stockroom's steel shelves a tile long (so SS is one run): five shelves, brown reagent bottles and boxes, gaps where they were
    taken, a ladder"""
    y0, y1 = oy + 0.5, oy + 1.1
    for x in np.arange(ox - 6.0, ox + 6.01, 1.2):
        xx = min(max(x, ox - 5.97), ox + 5.97); P.box('cp_steel', xx - 0.03, xx + 0.03, y0, y1, 0.0, 2.2)
    for z in (0.15, 0.6, 1.05, 1.5, 1.95):
        P.box('cp_steel', ox - 6.0, ox + 6.0, y0, y1, z, z + 0.03)
        x = ox - 5.9
        while x < ox + 5.7:
            r_ = rng.rand()
            if r_ < 0.25: x += rng.uniform(0.3, 0.8); continue                                                  # a gap
            if r_ < 0.7:
                for i in range(rng.randint(2, 6)): P.drum('cp_bottle', x + 0.07 + i * 0.13, y0 + 0.2, z + 0.03, z + 0.03 + rng.uniform(0.18, 0.26), 0.055, 8)
                x += 0.8
            else:
                w_ = rng.uniform(0.3, 0.6); P.box(('card', 'cp_box', 'paper')[rng.randint(3)], x, x + w_, y0 + 0.05, y1 - 0.05, z + 0.03, z + 0.03 + rng.uniform(0.15, 0.35)); x += w_ + 0.05
    P.bar('cp_steel', (ox + 3.0, y0 - 0.6, 0.0), (ox + 3.0, y0 - 0.05, 2.0), 0.02); P.bar('cp_steel', (ox + 3.45, y0 - 0.6, 0.0), (ox + 3.45, y0 - 0.05, 2.0), 0.02)
    for k in range(6): t = k / 6; P.bar('cp_steel', (ox + 3.0, y0 - 0.6 + 0.55 * t, 0.3 + 1.7 * t), (ox + 3.45, y0 - 0.6 + 0.55 * t, 0.3 + 1.7 * t), 0.015)


def benches(P, ox, oy, rng):
    """an island lab bench a tile wide (so the LL block is one island): two runs of cabinets back to back under a black resin top, the
    sinks at the ends, gas cocks and the reagent shelf down the spine, stools pushed under or left out"""
    x0, x1, y0, y1 = ox - 5.4, ox + 5.4, oy + 2.4, oy + 4.0
    P.box('cp_cab', x0, x1, y0, y1, 0.0, 0.84); P.box('cp_resin', x0 - 0.05, x1 + 0.05, y0 - 0.05, y1 + 0.05, 0.84, 0.9)
    for x in np.arange(x0, x1, 0.9):
        P.box('cp_cab_d', x + 0.03, x + 0.87, y0 - 0.01, y0, 0.1, 0.78); P.box('chrome', x + 0.35, x + 0.55, y0 - 0.04, y0 - 0.01, 0.68, 0.71)
    P.box('cp_steel', x0 + 0.3, x1 - 0.3, (y0 + y1) / 2 - 0.12, (y0 + y1) / 2 + 0.12, 0.9, 1.6); P.box('cp_shelf', x0 + 0.3, x1 - 0.3, (y0 + y1) / 2 - 0.14, (y0 + y1) / 2 + 0.14, 1.25, 1.28)
    for x in np.arange(x0 + 0.8, x1 - 0.5, 1.4):
        P.box('cp_gascock', x, x + 0.08, (y0 + y1) / 2 - 0.2, (y0 + y1) / 2 - 0.12, 0.95, 1.05)
        for i in range(rng.randint(0, 4)): P.drum('cp_bottle', x + 0.2 + i * 0.12, (y0 + y1) / 2, 1.28, 1.48, 0.045, 8)
    for sx in (x0 + 0.6, x1 - 0.6):
        P.box('aq_black', sx - 0.3, sx + 0.3, y0 + 0.15, y0 + 0.6, 0.88, 0.91); P.bar('chrome', (sx, (y0 + y1) / 2, 0.9), (sx, (y0 + y1) / 2, 1.3), 0.02); P.bar('chrome', (sx, (y0 + y1) / 2, 1.3), (sx, y0 + 0.4, 1.2), 0.02)
    for _ in range(7): u = rng.uniform(x0 + 0.5, x1 - 0.5); P.drum('cp_glass', u, y0 + rng.uniform(0.2, 0.5), 0.9, 0.9 + rng.uniform(0.1, 0.24), rng.uniform(0.04, 0.07), 10)
    for k in range(6):                                                                                         # the stools
        u = x0 + 0.7 + k * 1.8 + rng.uniform(-0.2, 0.2); v = y0 - 0.45 if k % 2 else y1 + 0.45
        if rng.rand() < 0.25: P.tube_x('cp_steel', u - 0.3, u + 0.3, v, 0.18, 0.18, 10); continue
        P.drum('cp_steel', u, v, 0.0, 0.62, 0.03, 8); P.drum('cp_seat_d', u, v, 0.62, 0.68, 0.18, 12); P.drum('cp_steel', u, v, 0.25, 0.27, 0.15, 10)


def wall_ew(P, ox, oy, rng):
    """the halls' painted block a tile long: its courses, a chair rail, a corkboard of notices gone blank, the cap; scuffs"""
    P.box('cp_wall', ox - 6.0, ox + 6.0, oy, oy + 0.3, 0.0, WALL_H)
    for k in range(1, 17): z = k * 0.2; P.box('ts_course', ox - 6.0, ox + 6.0, oy - 0.004, oy, z - 0.006, z + 0.006)
    P.box('cp_rail', ox - 6.0, ox + 6.0, oy - 0.05, oy, 0.85, 0.95)
    P.box('cp_cork', ox - 2.0, ox + 0.8, oy - 0.03, oy, 1.2, 2.1)
    for _ in range(9): u, z = ox + rng.uniform(-1.9, 0.5), rng.uniform(1.25, 1.85); P.box('paper', u, u + 0.21, oy - 0.035, oy - 0.03, z, z + 0.25)
    P.box('pd_cap', ox - 6.0, ox + 6.0, oy - 0.02, oy + 0.32, WALL_H, WALL_H + 0.05)
    for _ in range(10): u, z = ox + rng.uniform(-5.8, 5.6), rng.uniform(0.1, 1.0); P.box('stain', u, u + rng.uniform(0.2, 0.9), oy - 0.006, oy - 0.004, z, z + rng.uniform(0.05, 0.3))


def wall_ns(P, ox, oy, rng):
    P.box('cp_wall', ox - 0.15, ox + 0.15, oy, oy + 12.0, 0.0, WALL_H); P.box('pd_cap', ox - 0.17, ox + 0.17, oy, oy + 12.0, WALL_H, WALL_H + 0.05)
    P.box('cp_rail', ox - 0.18, ox + 0.18, oy, oy + 12.0, 0.85, 0.95)


HALL_F = dict(seats=seats, demobench=demobench, lectern=lectern, carts=carts, bags=bags, vending=vending, gas=gas, wall_ew=wall_ew, wall_ns=wall_ns)
LABS_F = dict(hoods=hoods, shelves=shelves, benches=benches)


def cp_hall_parts(P, rng):
    for k, f in HALL_F.items(): f(P, *HALL_AT[k], rng)


def cp_labs_parts(P, rng):
    for k, f in LABS_F.items(): f(P, *LABS_AT[k], rng)


def cp_mats(bpy, NF, F, M, which):
    if which not in ('cp_hall', 'cp_labs', 'tun_pieces'): return
    if which in ('cp_hall', 'cp_labs'): BT.bt_mats(bpy, NF, F, M, 'bt_hall')
    m = lambda n, role, step, mul: NF.material(bpy, n, role, step, mul)
    M.update(cp_steel=m('in_campus_steel', 'tape_grey', 1, 1.0), cp_seat=m('in_seat_blue', 'clay_teal', 1, 1.0), cp_seat_d=m('in_seat_blue_dark', 'clay_teal', 0, 1.0),
             cp_tablet=m('in_tablet_laminate', 'clay_bone', 3, 0.9), cp_cab=m('in_lab_cabinet', 'clay_bone', 3, 0.9), cp_cab_d=m('in_lab_cabinet_dark', 'tape_masking', 1, 1.0),
             cp_resin=m('in_resin_top', 'rubber', 1, 1.0), cp_gascock=m('in_gas_cock', 'clay_mustard', 2, 0.95), cp_glass=m('in_lab_glass', 'glass_eye', 1, 1.0),
             cp_screen=m('in_proj_screen', 'clay_bone', 4, 0.84), cp_wood=m('in_lectern_oak', 'tape_masking', 2, 0.9), cp_cart=m('in_av_cart', 'rubber', 2, 1.0),
             cp_proj=m('in_projector', 'clay_bone', 3, 0.9), cp_bottle=m('in_reagent_brown', 'clay_rust', 0, 1.0), cp_bottle_b=m('in_water_bottle', 'clay_teal', 3, 0.92),
             cp_pack=m('in_pack_red', 'clay_rust', 2, 0.95), cp_pack_b=m('in_pack_navy', 'clay_teal', 0, 1.0), cp_pack_c=m('in_pack_olive', 'metal_painted', 2, 0.95),
             cp_vend=m('in_vending_red', 'clay_rust', 1, 1.0), cp_vend_b=m('in_vending_navy', 'clay_teal', 0, 1.0), cp_vend_lit=m('in_vending_lit', 'sodium', 3, 1.0),
             cp_coil=m('in_vending_coil', 'chrome', 1, 1.0), cp_chain=m('in_cyl_chain', 'chrome', 1, 1.0), cp_cyl_g=m('in_cyl_green', 'metal_painted', 2, 0.95),
             cp_cyl_b=m('in_cyl_grey', 'tape_grey', 2, 0.92), cp_cyl_y=m('in_cyl_yellow', 'clay_mustard', 2, 0.95), cp_hood=m('in_hood_steel', 'clay_bone', 3, 0.9),
             cp_hood_d=m('in_hood_dark', 'tape_grey', 1, 1.0), cp_sash=m('in_hood_sash', 'glass_eye', 1, 1.0), cp_duct=m('in_hood_duct', 'chrome', 1, 1.0),
             cp_flask=m('in_flask_left', 'clay_mustard', 3, 0.92), cp_shelf=m('in_reagent_shelf', 'tape_grey', 2, 0.92), cp_box=m('in_stock_box', 'clay_bone', 2, 0.92),
             cp_wall=m('in_campus_block', 'clay_bone', 3, 0.9), cp_rail=m('in_chair_rail', 'clay_teal', 1, 1.0), cp_cork=m('in_corkboard', 'tape_masking', 1, 1.0),
             cp_grid=m('in_ceiling_grid', 'clay_bone', 4, 0.86), cp_acoustic=m('in_acoustic_tile', 'clay_bone', 3, 0.9), cp_trof=m('in_troffer_dead', 'tape_grey', 3, 0.9), cp_ghost=m('in_whiteboard_ghost', 'tape_grey', 3, 0.9), cp_tbar=m('in_tbar_grimed', 'rubber', 2, 1.0), cp_stain=m('in_ceiling_stain', 'clay_rust', 0, 1.0))


TG.PARTS['cp_hall'] = cp_hall_parts
TG.PARTS['cp_labs'] = cp_labs_parts
TG.MAT_HOOKS.append(cp_mats)


# ---- the ceiling: the halls' drop ceiling ----------------------------------------------------------------------------------------
def projector(P, c, r):
    """the projector on its mount, in the middle of bay (c, r)"""
    at = TG.at; xa = c * TMT + 6.0; _, yp = at(c, r, 6.0, 6.0, 0.6)
    P.bar('cp_steel', (xa, yp + 0.85, 0.02), (xa, yp, 0.6), 0.02); P.box('cp_proj', xa - 0.25, xa + 0.25, yp - 0.2, yp + 0.2, 0.6, 0.78)
    P.drum('cp_glass', xa, yp - 0.22, 0.64, 0.74, 0.05, 10)


def ceil_campus(P, rng, extra=projector):
    """the drop ceiling from under it: the dark plenum, the acoustic tiles in their grid (0.6 m, twenty to a bay), the grid grimed dark
    (at his 10% a ceiling must read: 60 steps between its dark and its pale, a tenth of it lines; the clean grid measured 40 steps, 6%),
    tiles fallen through to the dark and others water-stained brown, a dead troffer pair and a projector on its mount in every bay ('extra':
    what else hangs in a bay, COOK NINE 12/5: the jobs office hangs its dead NOW SERVING signs there instead)"""
    at = TG.at
    P.box('aq_black', -3.0, 63.0, -3.0, 63.0, -0.1, 0.0)                                                        # the plenum's dark
    q = 0.6
    for r in range(-1, 6):
        for c in range(-1, 6):
            for i in range(20):
                for j in range(20):
                    h = (i * 7 + j * 13 + r * 3 + c * 5) % 23
                    if 1 <= i <= 18 and 1 <= j <= 18 and h in (0, 11): continue                                 # fallen through to the dark (never on a bay's edge: any bay meets any bay)
                    x0 = c * TMT + i * q; y_a = at(c, r, 0, j * q)[1]; y_b = at(c, r, 0, (j + 1) * q)[1]
                    P.box('cp_acoustic', x0 + 0.03, x0 + q - 0.03, y_b + 0.03, y_a - 0.03, 0.0, 0.02)
                    if 1 <= i <= 18 and 1 <= j <= 18 and h in (4, 15, 19):                                      # a water stain spread across it, brown
                        P.drum('cp_stain', x0 + q / 2, (y_a + y_b) / 2, 0.02, 0.025, q * 0.42, 12)
            for i in range(21):                                                                                 # the grid
                x = c * TMT + i * q; y_a = at(c, r, 0, 0.0, 0.03)[1]; y_b = at(c, r, 0, 12.0, 0.03)[1]
                P.box('cp_tbar', x - 0.03, x + 0.03, y_b, y_a, 0.02, 0.03)
            for j in range(21):
                y = at(c, r, 0, j * q, 0.03)[1]; P.box('cp_tbar', c * TMT, (c + 1) * TMT, y - 0.03, y + 0.03, 0.02, 0.03)
            for (lx, ly) in ((3.0, 3.6), (8.4, 8.4)):                                                           # dead troffers
                xa = c * TMT + lx; ya = at(c, r, lx, ly, 0.04)[1]; yb = at(c, r, lx, ly + 1.2, 0.04)[1]
                P.box('cp_trof', xa, xa + 0.6, yb, ya, 0.02, 0.04)
                for k in range(3): P.box('aq_black', xa + 0.08 + k * 0.17, xa + 0.14 + k * 0.17, yb + 0.05, ya - 0.05, 0.04, 0.045)
            extra(P, c, r)


TG.CEILINGS['campus'] = (ceil_campus, 'campus/campus_ceiling.webp', "the halls' drop ceiling from under it: the acoustic tiles in their grid, a few fallen through to the dark, a dead troffer pair and a projector on its mount in every bay")
TG.CEIL_DATA['campus'] = 'campus/campus.json'

# ---- the cut (the inside kit's) --------------------------------------------------------------------------------------------------
KIND = dict(seats='LOW_COVER', demobench='COVER', lectern='LOW_COVER', carts='LOW_COVER', bags='LOW_COVER', hoods='WALL', shelves='WALL',
            benches='COVER', gas='LOW_COVER', vending='COVER', wall_ew='WALL', wall_ns='WALL')
HM = dict(seats=0.97, demobench=3.2, lectern=1.95, carts=1.45, bags=0.5, hoods=3.3, shelves=2.2, benches=1.6, gas=1.62, vending=1.85,
          wall_ew=WALL_H + 0.05, wall_ns=WALL_H + 0.05)
NAME = dict(seats='A ROW OF SEATS', demobench='THE DEMONSTRATION BENCH', lectern='THE LECTERN', carts='A CART', bags='LEFT BAGS', hoods='A FUME HOOD',
            shelves='STOCKROOM SHELVES', benches='A LAB BENCH', gas='GAS CYLINDERS', vending='A VENDING MACHINE', wall_ew="THE HALL'S WALL", wall_ns="THE HALL'S WALL")
BOX = dict(seats=(-6.0, 6.01, -0.6, 1.0 + 1.0 * 1.45), demobench=(-6.0, 6.01, -0.1, 2.0 + 3.25 * 1.45), lectern=(-4.0, 4.0, -0.6, 2.3 + 2.0 * 1.45),
           carts=(-3.6, 3.7, -0.8, 2.4 + 1.5 * 1.45), bags=(-5.0, 4.2, -1.0, 3.4 + 0.55 * 1.45), vending=(-2.0, 3.0, -0.8, 1.5 + 1.9 * 1.45),
           gas=(-3.0, 4.4, -0.2, 1.7 + 1.65 * 1.45), hoods=(-6.0, 6.01, -0.2, 1.4 + 3.35 * 1.45), shelves=(-6.0, 6.01, -0.3, 1.2 + 2.25 * 1.45),
           benches=(-6.0, 6.01, 1.8, 4.6 + 1.65 * 1.45), wall_ew=(-6.0, 6.01, -0.3, 0.4 + (WALL_H + 0.1) * 1.45), wall_ns=(-0.6, 0.6, -0.05, 12.1 + (WALL_H + 0.1) * 1.45))
SHADOW = dict(wall_ns=0.5, hoods=0.6, shelves=0.6)

K = KIT.make(TG, kit='campus', prefix='cp_', floor_render='cp_floor', floor_lists=[('floor', ROWS), ('ring', ROWS)],
             scenes=[('cp_hall', HALL_AT), ('cp_labs', LABS_AT)], box=BOX, kind=KIND, hm=HM, name=NAME, shadow=SHADOW, date='12_05', lane_tag='COOK9', lane="cook 9 (COOK FIVE's list, after COOK EIGHT)",
             version='cook9-campus-art-12-05',
             art_for="COMBAT FOUR's campus (slices/fight_ground/campus/campus.json): the names its handoff asked for, the garage's format. floor.floor and floor.ring are the halls' vinyl tile (a checker of 1.5 m blocks in bone and grey, eight to a house tile so every edge meets, the bone worn through, scuffed black, a chemical burn bleached in, chalk dust, pens), every mark inside its tile; laid from twenty of the sheet's cells.",
             how_it_lays={'the lecture hall': "cp_seats is a row of 22 seats a tile long, so a run of s is one row; cp_demobench a bench a tile long, so BBB is one bench; the bags left where they were dropped.",
                          'the science labs': "cp_hoods is six fume hoods a tile long, so HHH is one bank, one sash half down over a flask; cp_benches is an island a tile wide, so the LL block is one island; cp_shelves a tile long, so SS is one run."},
             sheet_name='THE_CAMPUS', card_id='cook9-the-campus-12-5', heading='THE CAMPUS, BEFORE AND NOW',
             sub='on his phone, 390 x 844, as the fight opens in the lecture hall: before (every piece a stand-in), now, and now with the ceiling at his 10%',
             off_label='NOW, THE CEILING OFF', meets_label='NOW, AS HE MEETS IT: THE CEILING AT 10%', close_title='CLOSE IN, AND THE SCIENCE LABS',
             close_sub='the rows of seats and the demonstration bench; the labs: fume hoods, island benches, gas, the vending machines',
             closes=[('THE ROWS', 'seats'), ('THE BENCH', 'bench')], other=('THE SCIENCE LABS', 'labs'), pieces_title='THE PIECES AT THEIR OWN PIXELS',
             pieces_sub='a row of seats, the demonstration bench, the lectern, carts, left bags; fume hoods, shelves, a lab bench, gas cylinders, vending machines',
             rows=[(('seats', 'demobench'), 170), (('hoods', 'shelves'), 200), (('benches', 'vending', 'gas'), 170), (('lectern', 'carts', 'bags', 'wall_ew'), 130)],
             floor_title="THE HALLS' FLOOR AND THE CEILING AT FULL STRENGTH", floor_sub='the checker of vinyl tile, scuffs, a chemical burn, chalk; the acoustic tiles, a few fallen, the dead troffers, a projector')


def cut(): KIT.cut(K)


def sheet(before_dir, page_dir): KIT.sheet(K, before_dir, page_dir)


if __name__ == '__main__':
    a = sys.argv[1:]
    if a and a[0] == 'render':
        for n in [x for x in a[1:] if not x.startswith('--')]:
            fn = TG.scene_ground(n, '--quick' in a) if n == 'cp_floor' else TG.scene_pieces(n, '--quick' in a) if n in ('cp_hall', 'cp_labs') else TG.scene_ceiling('campus', '--quick' in a)
            print('  rendered', n, fn, flush=True)
    elif a and a[0] == 'cut': cut()
    elif a and a[0] == 'sheet': sheet(a[1], a[2])
    else: print(__doc__)
