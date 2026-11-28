#!/usr/bin/env python3
"""BOHEMIA -- COOK SEVEN [the arsenal, finished] (11/28/26; COMBAT FOUR's arsenal asked 'FOR COOK (SIX)'; VAMILY rule 480(b): finished art
where a stand-in still stands; rule 482; rule 495(b): this tool says only what is its own, the cut and the sheet are the inside kit's; rules
461, 441, 416, 451(a)).

COMBAT FOUR's arsenal (THE ARSENAL, slices/fight_ground/arsenal/arsenal.json, laid by slices/bohemia_big_inside.js; Paolo 7/5: 'the range that
houses tanks + helicopters, one block off the strip on the rail side'): its firing range (the backstop down the west wall, a firing line of
booths, target stands, drill barricades, sandbags, the counter, the racks) or its vehicle hall (tanks, helicopters and Humvees on display, ammo
crates, drums). All 16 of its pieces were stand-ins and its roof was drawn by the page. These are the pictures under its names, through the
master rig, ON this lane's aquarium tool:

  THE FLOOR        arsenal_floor_0.webp (floor.floor, floor.ring): the hall's sealed slab, worn where the lanes were walked, and THE BRASS: spent
                   casings in drifts where men stood and fired, every drift inside its tile. Laid from twenty cells.
  THE PIECES       ar_backstop (the steel plates over a bank of sand at the end of the lanes, north to south a tile long, so a column of K is
                   one backstop), ar_booths (the firing line: nine booths north to south a tile long, their baffled partitions and the shelf),
                   ar_targets (target stands, the paper shot to rags, steel plates, one stand down), ar_barricade (drill barricades, plywood on
                   frames with their ports), ar_sandbags (a sandbag wall waist high), ar_counter (the counter, its glass cases smashed and
                   empty, the register), ar_racks (steel gun racks to the ceiling, three runs a tile long, stripped bare), ar_ammo (ammo crates,
                   steel cans in wooden cases, empty), ar_drums (oil drums and fuel cans), ar_tank (a tank on display, its tracks on blocks, the
                   gun west), ar_helicopter (a helicopter's fuselage on display, its rotor tied down fore and aft), ar_humvee (two Humvees on
                   display, their tyres flat), ar_wall_ew/_ns (the arsenal's block wall, a safety stripe).
  THE CEILING      arsenal_ceiling.webp (rule 451(a), 'joist'): the truck stop's steel roof, and across every bay the range's overhead baffles.

  /tmp/v/bin/python tools/bohemia_cook7_the_arsenal_finished_11_28_26.py render ar_floor | ar_range | ar_hall | ceil_arsenal
  python3 tools/bohemia_cook7_the_arsenal_finished_11_28_26.py cut | sheet <before_dir> <page_dir>

REFERENCE CHECK: the valley's indoor shooting ranges (a firing line of booths with baffled partitions and shelves, lanes downrange to a steel
bullet trap over sand, target carriers and stands, drill barricades with ports, overhead safety baffles, the counter with its glass cases, the
racks) and a display hall of vehicles (a main battle tank about 10 m long and 2.4 high on blocks, a utility helicopter's fuselage about 12.7 m
with its rotor tied down, Humvees about 4.6 m long and 1.8 high). The twins: this lane's fire station (the engines on flat tires, the roof)
and aquarium kits.
ANALOG HORROR: brass in drifts on the floor where the last men fired and nobody swept; the racks to the ceiling, every slot empty.
No reference game.
"""
import os, sys, json, math, re
import numpy as np
from PIL import Image

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'tools'))
import bohemia_cook7_inside_kit as KIT                            # this lane's: the cut, the sheet, the ceiling's hand-off, once (rule 495(b))
import bohemia_cook7_the_aquarium_finished_11_28_26 as AQ         # this lane's: the aquarium (and the chain under it)

NB = AQ.NB; FH = AQ.FH; TS = AQ.TS; TG = AQ.TG; FW = AQ.FW; HS = AQ.HS
W, H, PPM, PYM, SIDE, TMT, TW, TH = TG.W, TG.H, TG.PPM, TG.PYM, TG.SIDE, TG.TM, TG.TW, TG.TH
tile_xy = HS.tile_xy
ROWS = (0, 1, 2, 3)                                               # twenty cells, the mall floor's count (the aquarium's measure)


# ---- the ground: the hall's slab, the lanes walked, the brass --------------------------------------------------------------------
def plan_ar_floor(ID, seed=373):
    xm, ty, lx, ly, col, row = TG.tgrid(); rng = np.random.RandomState(seed)
    gid = np.full((H, W), ID['hall_slab'], np.uint8)
    w = TG.win(lx, ly, 0.5, 1.5)
    dust = TG.mixn(FW.vnoise((H, W), 2.0 * PPM, rng), TG.pnoise(rng, 2.0), w)
    dark = 0.15 + np.clip((0.5 - dust) / 0.3, 0, 1) * 0.08; pale = np.zeros((H, W), np.float32)
    for r in range(5):
        for c in range(5):
            sy, sx = tile_xy(r, c); X, Y = lx[sy, sx], ly[sy, sx]; D, Pl = dark[sy, sx], pale[sy, sx]
            Wn = TG.win(X, Y, 0.9, 1.2); nn = FW.vnoise(X.shape, 0.9 * PPM, rng)
            for y0 in (rng.uniform(2.5, 4.5), rng.uniform(7.0, 9.5)):                                       # a lane walked grey, east to west
                D[:] += np.clip(1 - np.abs(Y - y0) / 0.7, 0, 1) * (0.05 + 0.05 * nn) * Wn
            for _ in range(rng.randint(3, 7)):                                                              # scuffs, heel turns
                cx, cy = rng.uniform(2, 10), rng.uniform(2, 10); a = rng.uniform(0, 3.14)
                D[TS.seg_d(X, Y, cx, cy, cx + 0.3 * math.cos(a), cy + 0.3 * math.sin(a)) < 0.02] = 0.45
            for _ in range(rng.randint(1, 3)):                                                              # oil under a vehicle long gone
                cx, cy = rng.uniform(3.5, 8.5), rng.uniform(3.5, 8.5); d0 = np.hypot((X - cx) / 0.9, (Y - cy) / 0.5) * (0.75 + 0.5 * nn)
                D[:] = np.maximum(D, np.clip((1 - d0) * 3.0, 0, 1) * 0.42 * Wn)
    return gid, np.clip(dark, 0, 1), np.clip(pale, 0, 1)


TG.PLANS['ar_floor'] = plan_ar_floor


def ar_floor_things(bpy, NF, M, rng):
    inside = lambda r_: (12.0 * r_.randint(5) + r_.uniform(1.4, 10.6), 12.0 * r_.randint(5) + r_.uniform(1.4, 10.6))   # (inside a tile)
    out = FW.debris(bpy, NF, {'rubber': M['rubber'], 'card': M['card'], 'paper': M['paper']}, rng, inside, 40)
    brass = []                                                                                             # THE BRASS: drifts where men fired
    for r in range(5):
        for c in range(5):
            for _ in range(rng.randint(3, 6)):
                cx, cy = 12.0 * c + rng.uniform(2.0, 10.0), 12.0 * r + rng.uniform(2.0, 10.0); sp = rng.uniform(0.4, 1.1)
                for _k in range(rng.randint(80, 200)):
                    x, y = cx + rng.normal(0, sp), cy + rng.normal(0, sp * 0.7)
                    if not (12.0 * c + 1.2 < x < 12.0 * c + 10.8 and 12.0 * r + 1.2 < y < 12.0 * r + 10.8): continue
                    brass.append((x, y, 0.0, rng.uniform(0.025, 0.05), 0.014, 0.014, rng.uniform(0, 6.3), 0.0))
    mat = NF.material(bpy, 'in_brass_casing', 'clay_mustard', 3, 0.8)
    o = NF.instances(bpy, 'brass', (NF.CUBE_V, NF.CUBE_F), brass, mat, 0.2, rng)
    return out + ([o] if o is not None else [])


TG.GARAGE_THINGS['ar_floor'] = ar_floor_things

# ---- the pieces ------------------------------------------------------------------------------------------------------------
RANGE_AT = dict(backstop=(7.0, 40.0), booths=(24.0, 42.0), targets=(38.0, 46.0), counter=(51.0, 46.0),
                sandbags=(7.0, 24.0), barricade=(19.0, 24.0), ammo=(31.0, 24.0), drums=(43.0, 24.0), racks=(8.0, 4.0))
HALL_AT = dict(tank=(8.0, 44.0), helicopter=(24.0, 44.0), humvee=(40.0, 44.0), wall_ew=(10.0, 24.0), wall_ns=(57.5, 22.0))
WALL_H = 3.6


def display(P, ox, oy, x0, x1, y0, y1, rng):
    """a display's rope: posts round it, the rope between them sagging, one post down; its placard"""
    pts = [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]
    for k, (a, b) in enumerate(zip(pts, pts[1:] + pts[:1])):
        n = max(1, int(math.hypot(b[0] - a[0], b[1] - a[1]) / 2.4))
        for i in range(n):
            u0 = (a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n); u1 = (a[0] + (b[0] - a[0]) * (i + 1) / n, a[1] + (b[1] - a[1]) * (i + 1) / n)
            P.drum('aq_black', u0[0], u0[1], 0.0, 0.04, 0.15, 10); P.drum('bk_brass', u0[0], u0[1], 0.04, 0.95, 0.03, 8)
            if (k + i) % 5 != 3: P.bar('ar_rope', (u0[0], u0[1], 0.9), ((u0[0] + u1[0]) / 2, (u0[1] + u1[1]) / 2, 0.75), 0.025); P.bar('ar_rope', ((u0[0] + u1[0]) / 2, (u0[1] + u1[1]) / 2, 0.75), (u1[0], u1[1], 0.9), 0.025)
    P.box('aq_kiosk', x0 + 0.4, x0 + 1.4, y0 - 0.45, y0 - 0.38, 0.4, 1.1); P.box('ar_placard', x0 + 0.45, x0 + 1.35, y0 - 0.46, y0 - 0.45, 0.5, 1.0)


def backstop(P, ox, oy, rng):
    """the backstop at the end of the lanes, north to south a tile long: a bank of sand to the west, its face to the east under steel plates
    lapped like scales, pitted grey; the trap's lip; sand spilled out onto the floor; so a column of K is one backstop"""
    y0, y1 = oy - 0.6, oy + 11.4
    P.prism_y('ar_sand', y0, y1, [(ox - 6.0, 0.0), (ox + 3.0, 0.0), (ox - 2.0, 3.4), (ox - 6.0, 3.4)])
    for k in range(5):                                                                                     # the plates, lapped up the face
        xa, za = ox + 3.0 - k * 1.0, 0.68 * k; xb, zb = xa - 1.15, za + 0.78
        P.prism_y('ar_plate' if k % 2 else 'ar_plate_d', y0, y1, [(xa + 0.06, za + 0.02), (xa + 0.1, za + 0.06), (xb + 0.04, zb + 0.06), (xb, zb + 0.02)])
    P.prism_y('ar_steel', y0, y1, [(ox - 2.2, 3.35), (ox - 1.8, 3.35), (ox - 1.8, 3.75), (ox - 2.2, 3.75)])          # the lip
    for y in np.arange(y0 + 0.5, y1, 1.0): P.box('ar_steel', ox - 2.3, ox - 1.7, y, y + 0.08, 3.3, 3.8)
    for _ in range(40):                                                                                    # the pits, the hits
        u = rng.uniform(0.2, 3.6); y = rng.uniform(y0 + 0.2, y1 - 0.2); x = ox + 3.0 - u * 1.3; z = u * 0.9
        P.drum('aq_black', x, y, z, z + 0.06, rng.uniform(0.04, 0.1), 8)
    for _ in range(5):                                                                                     # sand spilled onto the floor
        cy = rng.uniform(y0 + 1.0, y1 - 1.0); n = 8
        P.poly('ar_sand', [(ox + 3.2 + rng.uniform(0.3, 1.2) * math.cos(6.2832 * i / n) * 0.8, cy + rng.uniform(0.4, 1.0) * math.sin(6.2832 * i / n)) for i in range(n)], 0.0, 0.08)


def booths(P, ox, oy, rng):
    """the firing line, north to south a tile long: nine booths, their baffled partitions (carpet over steel, a frame, a target carrier's
    switch), the shelf along the front, a deflector over it; ear muffs and brass on the shelf; so a run of B is the whole line"""
    y0, y1 = oy - 1.8, oy + 10.2
    P.box('ar_steel', ox - 0.7, ox - 0.3, y0, y1, 0.0, 0.85); P.box('ar_shelf', ox - 0.9, ox - 0.2, y0, y1, 0.85, 0.92)   # the shelf, its stand
    P.prism_y('ar_baffle', y0, y1, [(ox - 0.9, 2.1), (ox - 0.3, 2.1), (ox + 0.4, 2.5), (ox - 0.2, 2.5)])        # the deflector over it
    for k in range(10):
        y = y0 + k * (y1 - y0) / 9.0 - 0.04
        y = min(max(y, y0), y1 - 0.08)
        P.box('ar_baffle', ox - 0.25, ox + 1.6, y, y + 0.08, 0.0, 2.1); P.box('ar_steel', ox - 0.25, ox + 1.6, y - 0.01, y + 0.09, 2.08, 2.14)
        P.box('ar_steel', ox + 1.55, ox + 1.65, y - 0.01, y + 0.09, 0.0, 2.14)
        if k < 9: P.box('aq_black', ox - 0.2, ox, y + 0.09, y + 0.25, 1.2, 1.4)
    for _ in range(9):
        y = rng.uniform(y0 + 0.3, y1 - 0.3)
        if rng.rand() < 0.5: P.box('ar_muffs', ox - 0.75, ox - 0.45, y, y + 0.18, 0.92, 1.02)
        else: P.box('ar_ammo_can', ox - 0.8, ox - 0.45, y, y + 0.2, 0.92, 1.1)
    for _ in range(4): y = rng.uniform(y0 + 0.4, y1 - 0.4); P.prism_x('ar_ply', ox + 0.3, ox + 1.4, [(y, 0.0), (y + 0.03, 0.0), (y + 0.35, 0.9), (y + 0.32, 0.9)])   # a stool on its side


def target_stand(P, x, y, a, rng, down=False):
    """a target stand: two legs, a crossbar, the target stapled to a board, shot to rags"""
    ca, sa = math.cos(a), math.sin(a); w = 0.32
    if down:
        q = [(-0.3, -0.7), (0.3, -0.7), (0.3, 0.7), (-0.3, 0.7)]
        P.poly('ar_card', [(x + u * ca - v * sa, y + u * sa + v * ca) for (u, v) in q], 0.0, 0.03)
        P.poly('paper', [(x + u * ca * 0.85 - v * sa * 0.85, y + u * sa * 0.85 + v * ca * 0.85) for (u, v) in q], 0.03, 0.035)
        return
    for s in (-1, 1): P.bar('ar_steel', (x + s * w * ca, y + s * w * sa, 0.0), (x + s * w * ca, y + s * w * sa, 1.9), 0.025)
    P.bar('ar_steel', (x - w * ca, y - w * sa, 1.9), (x + w * ca, y + w * sa, 1.9), 0.02)
    th = 0.012; nx, ny = -sa * th, ca * th
    corner = lambda u: (x + u * ca, y + u * sa)
    P.poly('ar_card', [(corner(-w)[0] - nx, corner(-w)[1] - ny), (corner(w)[0] - nx, corner(w)[1] - ny), (corner(w)[0] + nx, corner(w)[1] + ny), (corner(-w)[0] + nx, corner(-w)[1] + ny)], 0.7, 1.85)
    hang = rng.uniform(1.05, 1.5)
    P.poly('paper', [(corner(-w + 0.04)[0] - 2 * nx, corner(-w + 0.04)[1] - 2 * ny), (corner(w - 0.04)[0] - 2 * nx, corner(w - 0.04)[1] - 2 * ny),
                     (corner(w - 0.04)[0] - 3 * nx, corner(w - 0.04)[1] - 3 * ny), (corner(-w + 0.04)[0] - 3 * nx, corner(-w + 0.04)[1] - 3 * ny)], hang, 1.8)
    P.poly('aq_black', [(corner(-0.12)[0] - 3 * nx, corner(-0.12)[1] - 3 * ny), (corner(0.12)[0] - 3 * nx, corner(0.12)[1] - 3 * ny),
                        (corner(0.12)[0] - 4 * nx, corner(0.12)[1] - 4 * ny), (corner(-0.12)[0] - 4 * nx, corner(-0.12)[1] - 4 * ny)], max(hang, 1.2), 1.65)   # the silhouette


def targets(P, ox, oy, rng):
    """target stands in the lane, the paper shot to rags: five turned to the line, one down; steel plates on their stand; scraps"""
    for (dx, dy, a) in ((-3.6, 0.6, -0.5), (-1.8, 1.6, -0.35), (0.2, 0.4, -0.6), (2.0, 1.8, -0.4), (3.6, 0.8, -0.55),
                        (-2.8, 3.0, -0.45), (-0.6, 2.8, -0.5), (1.4, 3.3, -0.3), (3.4, 2.9, -0.6)):
        target_stand(P, ox + dx, oy + dy, a, rng)
    target_stand(P, ox + 2.6, oy - 0.5, -0.9, rng, down=True)
    target_stand(P, ox - 0.8, oy - 0.6, 0.4, rng, down=True)
    P.box('ar_steel', ox - 4.4, ox - 2.6, oy + 2.6, oy + 2.8, 0.0, 0.6)                                         # the plate rack
    for k in range(4): P.drum('ar_plate', ox - 4.2 + k * 0.45, oy + 2.55, 0.65, 0.66, 0.16, 12); P.box('ar_plate', ox - 4.25 + k * 0.45, ox - 4.15 + k * 0.45, oy + 2.55, oy + 2.6, 0.6, 0.95)
    for _ in range(18): u, v = ox + rng.uniform(-4.2, 4.2), oy + rng.uniform(-1.0, 2.4); a = rng.uniform(0, 3.14); P.poly('paper', [(u, v), (u + 0.18 * math.cos(a), v + 0.18 * math.sin(a)), (u + 0.18 * math.cos(a) - 0.12 * math.sin(a), v + 0.18 * math.sin(a) + 0.12 * math.cos(a)), (u - 0.12 * math.sin(a), v + 0.12 * math.cos(a))], 0.0, 0.006)


def barricade_one(P, x0, x1, y, h, rng, ports):
    """a drill barricade: plywood on a frame of studs, its ports cut, its feet"""
    P.box('ar_ply', x0, x1, y, y + 0.04, 0.05, h)
    for (a, b, za, zb) in ports: P.box('aq_black', x0 + a, x0 + b, y - 0.005, y + 0.045, za, zb)
    for x in (x0, (x0 + x1) / 2 - 0.04, x1 - 0.08): P.box('ar_stud', x, x + 0.08, y + 0.04, y + 0.12, 0.0, h)
    for z in (0.05, h - 0.08): P.box('ar_stud', x0, x1, y + 0.04, y + 0.12, z, z + 0.08)
    for x in (x0 + 0.1, x1 - 0.5): P.box('ar_stud', x, x + 0.4, y - 0.5, y + 0.6, 0.0, 0.08)


def barricade(P, ox, oy, rng):
    """drill barricades in the lane, plywood on frames: a tall one with its ports, a low one, one blown over; its shot-out plywood"""
    barricade_one(P, ox - 3.8, ox - 1.4, oy + 0.6, 2.1, rng, ((0.3, 0.8, 1.3, 1.6), (1.5, 2.1, 0.5, 0.9), (0.9, 1.4, 0.2, 0.45)))
    barricade_one(P, ox - 0.8, ox + 1.6, oy + 1.6, 1.2, rng, ((0.4, 1.1, 0.7, 0.95),))
    P.poly('ar_ply', [(ox + 2.0, oy - 0.2), (ox + 4.2, oy + 0.1), (ox + 4.0, oy + 2.0), (ox + 1.8, oy + 1.7)], 0.0, 0.06)
    P.poly('aq_black', [(ox + 2.6, oy + 0.4), (ox + 3.2, oy + 0.5), (ox + 3.1, oy + 1.0), (ox + 2.5, oy + 0.9)], 0.06, 0.065)
    for k in range(3): P.box('ar_stud', ox + 1.9 + k * 0.9, ox + 1.98 + k * 0.9, oy - 0.1, oy + 2.0, 0.06, 0.14)
    for _ in range(14): u, v = ox + rng.uniform(-4.0, 4.0), oy + rng.uniform(-0.9, 0.4); P.box('ar_ply', u, u + rng.uniform(0.1, 0.4), v, v + rng.uniform(0.05, 0.15), 0.0, 0.02)


def sandbags(P, ox, oy, rng):
    """a sandbag wall waist high: an L, five courses, the bags laid as stretchers, the top course slumped; a few split bags"""
    def bag(x, y, z, along_x=True):
        L, Wd = (0.6, 0.34) if along_x else (0.34, 0.6); j = rng.uniform(-0.03, 0.03)
        P.box(('ar_bag', 'ar_bag_d')[rng.randint(2)], x + j, x + L + j, y, y + Wd, z, z + 0.16)
    for c in range(5):
        z = c * 0.17; off = 0.3 * (c % 2)
        for k in range(9):
            if c == 4 and rng.rand() < 0.3: continue
            bag(ox - 3.6 + off + k * 0.62, oy + 0.6, z)
        for k in range(4):
            if c == 4 and rng.rand() < 0.3: continue
            bag(ox - 3.6, oy + 1.0 + off + k * 0.62, z, False)
    for c in range(4):
        z = c * 0.17
        for k in range(6): bag(ox + 0.2 + 0.3 * (c % 2) + k * 0.62, oy + 2.4, z)
        for k in range(3): bag(ox + 3.9, oy + 2.8 + (0.3 * (c % 2)) + k * 0.62, z, False)
    for _ in range(6): u, v = ox + rng.uniform(-3.8, 3.8), oy + rng.uniform(-0.8, 0.3); P.box('ar_bag_d', u, u + 0.55, v, v + 0.3, 0.0, 0.07); P.poly('ar_sand', [(u + 0.5, v), (u + 0.9, v + 0.1), (u + 0.8, v + 0.4), (u + 0.5, v + 0.3)], 0.0, 0.03)


def counter(P, ox, oy, rng):
    """the range's counter, its glass cases smashed and empty: an L of cases, their bases, the broken tops; the register; the pegboard behind
    with the hooks bare"""
    for (x0, x1, y0, y1) in ((ox - 3.6, ox + 1.4, oy + 0.6, oy + 1.4), (ox + 1.4, ox + 2.2, oy + 0.6, oy + 3.4)):
        P.box('ar_case', x0, x1, y0, y1, 0.0, 0.62)
        P.box('ar_steel', x0, x1, y0, y1, 0.62, 0.66); P.box('aq_black', x0 + 0.05, x1 - 0.05, y0 + 0.05, y1 - 0.05, 0.66, 0.67)
        for k in range(int((x1 - x0) / 0.5) + 1):
            xa = x0 + k * 0.5
            if xa < x1 - 0.1 and rng.rand() < 0.45: P.box('glass_d', xa + 0.02, min(x1, xa + 0.48), y0 + 0.02, y1 - 0.02, 0.98, 1.0)   # what glass is left
        for x in (x0, x1 - 0.04): P.box('chrome', x, x + 0.04, y0, y1, 0.66, 1.0)
        P.box('chrome', x0, x1, y0, y0 + 0.04, 0.96, 1.0); P.box('chrome', x0, x1, y1 - 0.04, y1, 0.96, 1.0)
    P.box('aq_black', ox - 1.4, ox - 0.8, oy + 0.8, oy + 1.2, 1.0, 1.25)                                        # the register
    P.box('ar_peg', ox - 3.8, ox + 2.4, oy + 3.8, oy + 3.85, 0.4, 2.4)
    for _ in range(40): u, z = ox + rng.uniform(-3.7, 2.3), rng.uniform(0.5, 2.3); P.box('chrome', u, u + 0.02, oy + 3.7, oy + 3.8, z, z + 0.02)
    for _ in range(22): u, v = ox + rng.uniform(-3.8, 2.6), oy + rng.uniform(-0.9, 0.5); P.box('glass_d', u, u + rng.uniform(0.05, 0.2), v, v + rng.uniform(0.05, 0.15), 0.0, 0.01)
    P.box('ar_case', ox - 3.4, ox - 2.8, oy - 0.4, oy + 0.2, 0.0, 0.45)                                        # a stool


def rack_run(P, x0, x1, y0, rng, h=3.2):
    """one double-faced run of steel gun racks: uprights every metre, a butt shelf and a muzzle bar each side, the slots between, empty"""
    y1 = y0 + 0.9
    for x in np.arange(x0, x1 + 1e-6, 1.0): P.box('ar_rack', max(x0, x - 0.03), min(x1, x + 0.03), y0, y1, 0.0, h)
    for (a, b) in ((y0, y0 + 0.3), (y1 - 0.3, y1)):
        for z in (0.25, 1.35, 1.75, 2.85): P.box('ar_rack', x0, x1, a, b, z, z + 0.05)
        yy = a if a == y0 else b - 0.02
        for z in (1.1, 2.6):
            P.box('ar_rack', x0, x1, yy, yy + 0.02, z, z + 0.08)
            for x in np.arange(x0 + 0.08, x1, 0.12): P.box('aq_black', x, x + 0.04, yy - 0.002, yy + 0.022, z + 0.01, z + 0.07)
    P.box('ar_rack', x0, x1, y0, y1, h - 0.04, h)
    for _ in range(2):
        x = rng.uniform(x0 + 0.5, x1 - 0.5); P.bar('ar_stock', (x, y0 + 0.15, 0.3), (x + 0.08, y0 + 0.1, 1.15), 0.035)   # a broken stock left in a slot


def racks(P, ox, oy, rng):
    """steel gun racks to the ceiling, stripped bare: three double runs a tile long, so a run of r is one wall of racks"""
    for j in range(3): rack_run(P, ox - 6.0, ox + 6.0, oy + 0.3 + j * 2.6, rng)


def ammo(P, ox, oy, rng):
    """ammunition crates, steel cans in wooden cases, empty: stacks, two opened, the cans out and their lids up, a pallet"""
    P.box('ar_pallet', ox - 4.0, ox - 2.8, oy + 0.4, oy + 1.4, 0.0, 0.14)
    spots = [(-4.0, 0.4, 3), (-2.6, 0.5, 2), (-1.2, 0.4, 3), (-3.8, 1.6, 2), (-2.3, 1.7, 1), (0.6, 0.6, 2), (2.0, 0.5, 1), (1.2, 1.8, 2), (3.0, 1.5, 1)]
    for k, (dx, dy, n) in enumerate(spots):
        x, y = ox + dx, oy + dy
        for lev in range(n):
            z = 0.14 * (k == 0) + lev * 0.42
            P.box(('ar_crate', 'ar_crate_d')[(k + lev) % 2], x, x + 1.2, y, y + 0.55, z, z + 0.4)
            P.box('ar_stud', x + 0.05, x + 0.1, y - 0.01, y + 0.56, z + 0.05, z + 0.35); P.box('ar_stud', x + 1.1, x + 1.15, y - 0.01, y + 0.56, z + 0.05, z + 0.35)
        if k in (4, 8): P.box('aq_black', x + 0.05, x + 1.15, y + 0.05, y + 0.5, n * 0.42 - 0.03, n * 0.42 - 0.02)
    for _ in range(14):                                                                                    # the cans out, lids up
        u, v = ox + rng.uniform(-4.0, 4.0), oy + rng.uniform(-1.0, 0.2); a = rng.rand() < 0.5
        P.box('ar_ammo_can', u, u + (0.3 if a else 0.15), v, v + (0.15 if a else 0.3), 0.0, 0.19); P.box('ar_ammo_can', u, u + (0.3 if a else 0.15), v - 0.02, v, 0.19, 0.33)


def drums(P, ox, oy, rng):
    """oil drums and fuel cans: a ring of drums standing, two on their sides, one tipped and spilled; jerry cans in a row"""
    for k, (dx, dy) in enumerate(((-3.2, 0.8), (-2.6, 1.3), (-2.0, 0.7), (-3.1, 1.9), (-2.4, 2.4), (0.6, 1.6), (1.2, 2.1), (1.8, 1.5))):
        m = ('ar_drum', 'ar_drum_r', 'ar_drum', 'aq_black')[k % 4]; x, y = ox + dx, oy + dy
        P.drum(m, x, y, 0.0, 0.88, 0.29, 16); P.drum('aq_black', x, y, 0.88, 0.89, 0.25, 16)
        for z in (0.3, 0.58): P.drum(m, x, y, z, z + 0.03, 0.3, 16)
    P.tube_x('ar_drum_r', ox - 1.2, ox - 0.32, oy + 0.4, 0.29, 0.29, 16); P.tube_x('ar_drum', ox + 2.6, ox + 3.48, oy + 0.8, 0.29, 0.29, 16)
    P.poly('aq_black', [(ox - 0.3, oy + 0.1), (ox + 0.9, oy - 0.2), (ox + 1.4, oy + 0.5), (ox + 0.4, oy + 0.9)], 0.0, 0.01)
    for k in range(6): x = ox - 3.6 + k * 0.4; P.box(('ar_can', 'ar_drum_r')[k % 2], x, x + 0.18, oy - 0.6, oy - 0.25, 0.0, 0.48); P.box('aq_black', x + 0.05, x + 0.13, oy - 0.5, oy - 0.42, 0.48, 0.53)
    P.box('ar_can', ox + 2.4, ox + 2.9, oy - 0.7, oy - 0.52, 0.0, 0.35)


def tank(P, ox, oy, rng):
    """a tank on display, east to west, its gun west: its tracks up on wooden blocks, the side skirts, the road wheels under them, the hull,
    the angled turret and its hatch, the gun; dust on it; the rope round it and its placard"""
    x0, x1, y0, y1 = ox - 4.0, ox + 3.9, oy + 1.0, oy + 4.6; zb = 0.32
    for (u, v) in ((x0 + 0.6, y0 + 0.1), (x1 - 1.2, y0 + 0.1), (x0 + 0.6, y1 - 0.75), (x1 - 1.2, y1 - 0.75)):
        for k in range(3): P.box(('ar_block', 'ar_block_d')[k % 2], u + (0.0 if k % 2 else 0.0), u + 0.6, v + (0.0 if k % 2 == 0 else 0.0), v + 0.65, k * 0.11, k * 0.11 + 0.1)
    for (a, b) in ((y0, y0 + 0.65), (y1 - 0.65, y1)):
        P.box('aq_black', x0 + 0.3, x1 - 0.2, a, b, zb, zb + 0.62)
        for k in range(7): P.wheel('ar_olive_d', x0 + 0.9 + k * 0.95, (a + b) / 2, zb + 0.32, 0.33, 0.6, 14)
        sk = a - 0.02 if a == y0 else b - 0.04
        P.box('ar_olive', x0 + 0.2, x1 - 0.1, sk, sk + 0.06, zb + 0.4, zb + 1.0)
    P.box('ar_olive', x0 + 0.4, x1, y0 + 0.5, y1 - 0.5, zb + 0.5, zb + 1.35)
    P.box('ar_olive', x0 + 0.4, x1, y0, y1, zb + 1.0, zb + 1.38)
    P.prism_y('ar_olive', y0, y1, [(x0 - 0.4, zb + 0.75), (x0 + 0.4, zb + 0.75), (x0 + 0.4, zb + 1.38), (x0 + 0.2, zb + 1.38)])   # the glacis
    cx, cy = ox + 0.4, (y0 + y1) / 2
    tur = [(cx - 2.4, cy - 1.0), (cx - 1.4, cy - 1.7), (cx + 1.9, cy - 1.7), (cx + 2.1, cy - 1.2), (cx + 2.1, cy + 1.2), (cx + 1.9, cy + 1.7), (cx - 1.4, cy + 1.7), (cx - 2.4, cy + 1.0)]
    P.poly('ar_olive', tur, zb + 1.38, zb + 2.05)
    P.poly('ar_olive_d', [(cx + (x - cx) * 0.94, cy + (y - cy) * 0.94) for (x, y) in tur], zb + 2.05, zb + 2.1)
    P.box('ar_olive_d', cx - 2.6, cx - 2.3, cy - 0.35, cy + 0.35, zb + 1.5, zb + 1.95)                             # the mantlet
    P.tube_x('ar_olive', ox - 6.0, cx - 2.5, cy, zb + 1.75, 0.11, 14); P.tube_x('ar_olive_d', ox - 4.2, ox - 3.7, cy, zb + 1.75, 0.15, 14)
    P.drum('ar_olive_d', cx + 0.6, cy + 0.8, zb + 2.1, zb + 2.35, 0.38, 14); P.drum('aq_black', cx + 0.6, cy + 0.8, zb + 2.35, zb + 2.37, 0.3, 14)
    P.bar('ar_olive_d', (cx + 0.9, cy - 0.8, zb + 2.4), (cx - 0.3, cy - 0.8, zb + 2.45), 0.04)
    for (u, v) in ((cx + 1.2, cy - 1.2), (cx + 1.6, cy + 1.1)): P.box('ar_olive_d', u, u + 0.5, v, v + 0.3, zb + 2.1, zb + 2.25)
    for _ in range(6): TG.bloom(P, 'ar_dust', ox + rng.uniform(-3.0, 3.0), oy + rng.uniform(1.4, 4.2), rng.uniform(0.3, 0.7), rng, 5)
    display(P, ox, oy, ox - 5.4, ox + 5.4, oy + 0.2, oy + 5.4, rng)


def helicopter(P, ox, oy, rng):
    """a helicopter's fuselage on display, east to west, its nose west: the cabin with its door slid open, the windscreen, the engine
    housing, the tail boom and its fin, the skids; the rotor's two blades tied down fore and aft; the rope round it"""
    y0, y1 = oy + 1.4, oy + 4.0; cy = (y0 + y1) / 2
    for y in (y0 - 0.2, y1 + 0.2):                                                                         # the skids and their struts
        P.bar('ar_steel', (ox - 5.0, y, 0.06), (ox - 0.4, y, 0.06), 0.05); P.bar('ar_steel', (ox - 5.4, y, 0.25), (ox - 5.0, y, 0.06), 0.05)
        for x in (ox - 4.0, ox - 1.4): P.bar('ar_steel', (x, y, 0.06), (x, (y + cy) / 2, 0.75), 0.05)
    prof = [(y0, 0.7), (y1, 0.7), (y1, 2.1), (y1 - 0.45, 2.55), (y0 + 0.45, 2.55), (y0, 2.1)]
    P.prism_x('ar_od', ox - 4.6, ox - 0.6, prof)
    P.prism_x('ar_od', ox - 5.7, ox - 4.6, [(y0 + 0.2, 0.85), (y1 - 0.2, 0.85), (y1 - 0.2, 1.7), (y1 - 0.5, 2.0), (y0 + 0.5, 2.0), (y0 + 0.2, 1.7)])   # the nose
    P.prism_y('glass_d', y0 + 0.25, y1 - 0.25, [(ox - 5.7, 1.7), (ox - 4.6, 1.7), (ox - 4.6, 2.5), (ox - 5.3, 2.05)])                       # the windscreen
    P.box('aq_black', ox - 3.6, ox - 1.6, y0 - 0.01, y0, 0.85, 2.0)                                              # the door slid open
    P.box('ar_od_d', ox - 1.6, ox - 0.4, y0 - 0.06, y0 - 0.01, 0.8, 2.05)
    P.box('ar_od_d', ox - 3.4, ox - 0.4, y0 + 0.5, y1 - 0.5, 2.55, 3.1); P.box('aq_black', ox - 0.6, ox - 0.4, y0 + 0.7, y1 - 0.7, 2.6, 3.0)   # the engine
    P.tube_x('ar_od', ox - 0.6, ox + 2.6, cy, 2.0, 0.5, 14); P.tube_x('ar_od', ox + 2.6, ox + 5.6, cy, 2.15, 0.32, 14)   # the boom
    P.prism_x('ar_od', ox + 5.0, ox + 5.7, [(cy - 0.06, 2.2), (cy + 0.06, 2.2), (cy + 0.06, 3.5), (cy - 0.06, 3.3)])   # the fin
    P.box('ar_od_d', ox + 3.6, ox + 4.6, cy - 0.9, cy + 0.9, 2.1, 2.16)                                          # the stabiliser
    P.drum('ar_od_d', ox - 2.0, cy, 3.1, 3.55, 0.15, 12); P.box('ar_od_d', ox - 2.35, ox - 1.65, cy - 0.35, cy + 0.35, 3.5, 3.62)
    P.box('ar_blade', ox - 6.0, ox - 2.0, cy - 0.27, cy + 0.27, 3.58, 3.64); P.box('ar_blade', ox - 2.0, ox + 5.9, cy - 0.27, cy + 0.27, 3.58, 3.64)
    for x in (ox - 5.6, ox + 5.5): P.bar('ar_rope', (x, cy, 3.6), (x, cy + 0.3, 2.3 if x > ox else 0.6), 0.02)   # tied down
    display(P, ox, oy, ox - 5.8, ox + 5.8, oy + 0.3, oy + 5.2, rng)


def humvee_one(P, ox, oy, rng, a=0.0):
    x0, x1, y0, y1 = ox - 2.35, ox + 2.35, oy, oy + 2.2
    for (u, v) in ((x0 + 0.75, y0), (x1 - 0.75, y0), (x0 + 0.75, y1), (x1 - 0.75, y1)):                   # flat tyres
        P.prism_y('aq_black', v - 0.2 if v == y0 else v - 0.15, v + 0.15 if v == y0 else v + 0.2, [(u + 0.47 * math.cos(6.2832 * i / 16), max(0.0, 0.4 + 0.47 * math.sin(6.2832 * i / 16)) if i > 8 else 0.4 + 0.47 * math.sin(6.2832 * i / 16)) for i in range(16)])
    P.box('ar_tan', x0, x1, y0 + 0.05, y1 - 0.05, 0.5, 1.1)
    P.prism_y('ar_tan', y0 + 0.1, y1 - 0.1, [(x0 - 0.05, 0.55), (x0 + 1.5, 0.55), (x0 + 1.5, 1.25), (x0 + 0.1, 1.15)])   # the hood
    P.box('ar_tan', x0 + 1.5, x1 - 0.6, y0 + 0.1, y1 - 0.1, 1.1, 1.85); P.box('ar_tan_d', x0 + 1.45, x1 - 0.55, y0 + 0.05, y1 - 0.05, 1.82, 1.88)
    for (a_, b_) in ((x0 + 1.6, x0 + 2.4), (x0 + 2.55, x0 + 3.4)): P.box('glass_d', a_, b_, y0 + 0.08, y0 + 0.1, 1.2, 1.7)
    P.prism_y('glass_d', y0 + 0.2, y1 - 0.2, [(x0 + 1.45, 1.2), (x0 + 1.55, 1.2), (x0 + 1.55, 1.8), (x0 + 1.45, 1.8)])
    P.box('aq_black', x0 - 0.1, x0 + 0.05, y0 + 0.3, y1 - 0.3, 0.5, 0.95)
    for _ in range(3): TG.bloom(P, 'ar_dust', ox + rng.uniform(-1.6, 1.6), oy + rng.uniform(0.4, 1.8), rng.uniform(0.2, 0.5), rng, 5)


def humvee(P, ox, oy, rng):
    """two Humvees on display, side by side, their tyres flat, the dust on them, a placard"""
    humvee_one(P, ox - 2.6, oy + 0.6, rng); humvee_one(P, ox + 2.6, oy + 3.4, rng)
    P.box('aq_kiosk', ox + 0.6, ox + 1.6, oy + 0.2, oy + 0.27, 0.4, 1.1); P.box('ar_placard', ox + 0.65, ox + 1.55, oy + 0.19, oy + 0.2, 0.5, 1.0)
    for k in range(4): P.drum('aq_black', ox - 5.4 + k * 3.6, oy + 6.0, 0.0, 0.04, 0.15, 10); P.drum('bk_brass', ox - 5.4 + k * 3.6, oy + 6.0, 0.04, 0.95, 0.03, 8)


def wall_ew(P, ox, oy, rng):
    """the arsenal's block wall, a tile long: grey block, a red safety stripe at a metre, a cap; the marks of rounds that went wide"""
    P.box('ar_wall', ox - 6.0, ox + 6.0, oy, oy + 0.3, 0.0, WALL_H)
    for k in range(1, 18): z = k * 0.2; P.box('ts_course', ox - 6.0, ox + 6.0, oy - 0.004, oy, z - 0.006, z + 0.006)
    P.box('ar_stripe', ox - 6.0, ox + 6.0, oy - 0.006, oy, 0.9, 1.05)
    P.box('pd_cap', ox - 6.0, ox + 6.0, oy - 0.02, oy + 0.32, WALL_H, WALL_H + 0.05)
    for _ in range(30): u, z = ox + rng.uniform(-5.8, 5.8), rng.uniform(0.3, 3.2); P.drum('aq_black', u, oy - 0.006, z, z + 0.004, rng.uniform(0.02, 0.05), 8)
    for _ in range(10): u, z = ox + rng.uniform(-5.8, 5.6), rng.uniform(0.1, 3.0); P.box('stain', u, u + rng.uniform(0.2, 0.9), oy - 0.006, oy - 0.004, z, z + rng.uniform(0.05, 0.4))


def wall_ns(P, ox, oy, rng):
    P.box('ar_wall', ox - 0.15, ox + 0.15, oy, oy + 12.0, 0.0, WALL_H); P.box('pd_cap', ox - 0.17, ox + 0.17, oy, oy + 12.0, WALL_H, WALL_H + 0.05)
    P.box('ar_stripe', ox - 0.16, ox + 0.16, oy, oy + 12.0, 0.9, 1.05)


RANGE_F = dict(backstop=backstop, booths=booths, targets=targets, counter=counter, sandbags=sandbags, barricade=barricade, ammo=ammo, drums=drums, racks=racks)
HALL_F = dict(tank=tank, helicopter=helicopter, humvee=humvee, wall_ew=wall_ew, wall_ns=wall_ns)


def ar_range_parts(P, rng):
    for k, f in RANGE_F.items(): f(P, *RANGE_AT[k], rng)


def ar_hall_parts(P, rng):
    for k, f in HALL_F.items(): f(P, *HALL_AT[k], rng)


def ar_mats(bpy, NF, F, M, which):
    if which not in ('ar_range', 'ar_hall', 'tun_pieces'): return
    if which in ('ar_range', 'ar_hall'): AQ.aq_mats(bpy, NF, F, M, 'aq_halls')
    m = lambda n, role, step, mul: NF.material(bpy, n, role, step, mul)
    M.update(ar_sand=m('in_berm_sand', 'tape_masking', 2, 0.9), ar_plate=m('in_trap_plate', 'tape_grey', 2, 0.9), ar_plate_d=m('in_trap_plate_dark', 'tape_grey', 1, 1.0),
             ar_steel=m('in_range_steel', 'tape_grey', 1, 0.95), ar_shelf=m('in_booth_shelf', 'tape_masking', 1, 1.0), ar_baffle=m('in_booth_carpet', 'tape_grey', 2, 0.92),
             ar_muffs=m('in_muffs_orange', 'clay_rust', 3, 0.95), ar_ammo_can=m('in_ammo_can_olive', 'metal_painted', 1, 1.0), ar_ply=m('in_plywood', 'tape_masking', 3, 0.85),
             ar_stud=m('in_stud_pine', 'tape_masking', 2, 0.9), ar_card=m('in_target_board', 'tape_masking', 2, 0.92), ar_bag=m('in_sandbag', 'tape_masking', 2, 0.92),
             ar_bag_d=m('in_sandbag_dark', 'tape_masking', 1, 1.0), ar_case=m('in_case_base', 'rubber', 3, 1.0), ar_peg=m('in_pegboard_grey', 'tape_grey', 2, 0.92),
             ar_rack=m('in_gun_rack', 'tape_grey', 1, 1.0), ar_stock=m('in_stock_wood', 'clay_rust', 1, 1.0), ar_crate=m('in_ammo_crate', 'metal_painted', 2, 0.95),
             ar_crate_d=m('in_ammo_crate_dark', 'metal_painted', 1, 1.0), ar_pallet=m('in_pallet', 'tape_masking', 2, 0.9), ar_drum=m('in_drum_olive', 'metal_painted', 2, 1.0),
             ar_drum_r=m('in_drum_rust', 'clay_rust', 1, 1.0), ar_can=m('in_jerry_can', 'metal_painted', 1, 1.0), ar_olive=m('in_tank_olive', 'metal_painted', 2, 0.95),
             ar_olive_d=m('in_tank_olive_dark', 'metal_painted', 1, 1.0), ar_block=m('in_crib_block', 'tape_masking', 2, 0.9), ar_block_d=m('in_crib_block_dark', 'tape_masking', 1, 1.0),
             ar_dust=m('in_display_dust', 'tape_masking', 3, 0.85), ar_rope=m('in_display_rope', 'clay_rust', 1, 1.0), ar_placard=m('in_placard', 'clay_bone', 3, 0.9),
             ar_od=m('in_heli_drab', 'metal_painted', 1, 1.0), ar_od_d=m('in_heli_drab_dark', 'metal_painted', 0, 1.0), ar_blade=m('in_rotor_blade', 'rubber', 2, 1.0),
             ar_tan=m('in_humvee_tan', 'tape_masking', 2, 0.92), ar_tan_d=m('in_humvee_tan_dark', 'tape_masking', 1, 1.0), ar_wall=m('in_block_range_grey', 'tape_grey', 2, 0.92),
             ar_stripe=m('in_safety_stripe_red', 'clay_rust', 2, 0.95), ar_bafl=m('in_ceil_baffle', 'tape_masking', 1, 1.0), ar_bafl_s=m('in_ceil_baffle_steel', 'tape_grey', 3, 0.9))


TG.PARTS['ar_range'] = ar_range_parts
TG.PARTS['ar_hall'] = ar_hall_parts
TG.MAT_HOOKS.append(ar_mats)


# ---- the ceiling: the truck stop's steel roof, the range's overhead baffles across every bay -------------------------------------
def ceil_arsenal(P, rng):
    TS.ceil_truckstop(P, rng)
    for r in range(5):
        for c in range(5):
            for lx in (2.5, 8.5):                                                                           # two baffles across the lanes, north to south
                ya = TG.at(c, r, lx, 0.4, 0.9)[1]; yb = TG.at(c, r, lx, 11.6, 0.9)[1]; x = c * TMT + lx
                P.box('ar_bafl', x - 0.6, x + 0.6, yb, ya, 0.75, 0.95); P.box('ar_bafl_s', x - 0.62, x - 0.5, yb, ya, 0.95, 1.05)
                for k in range(4):
                    a = TG.at(c, r, lx, 1.0 + k * 3.2, 0.1); b = TG.at(c, r, lx, 1.0 + k * 3.2, 0.75); P.bar('aq_black', (x, a[1], 0.1), (x, b[1], 0.75), 0.012)


TG.CEILINGS['arsenal'] = (ceil_arsenal, 'arsenal/arsenal_ceiling.webp', "the range's steel roof from under it: the deck, the girders, the open-web joists, a skylight and a dead lamp in every bay, and two overhead baffles across the lanes in every bay")
TG.CEIL_DATA['arsenal'] = 'arsenal/arsenal.json'

# ---- the cut (the inside kit's) --------------------------------------------------------------------------------------------------
KIND = dict(backstop='WALL', booths='COVER', targets='LOW_COVER', counter='COVER', racks='WALL', ammo='COVER', sandbags='LOW_COVER', barricade='LOW_COVER',
            tank='WALL', helicopter='WALL', humvee='WALL', drums='LOW_COVER', wall_ew='WALL', wall_ns='WALL')
HM = dict(backstop=3.8, booths=2.5, targets=1.95, counter=2.4, racks=3.2, ammo=1.3, sandbags=0.85, barricade=2.1, tank=2.7, helicopter=3.65, humvee=1.9,
          drums=0.9, wall_ew=WALL_H + 0.05, wall_ns=WALL_H + 0.05)
NAME = dict(backstop='THE BACKSTOP', booths='A SHOOTING BOOTH', targets='TARGET STANDS', counter='THE COUNTER', racks='GUN RACKS', ammo='AMMO CRATES',
            sandbags='SANDBAGS', barricade='A DRILL BARRICADE', tank='A TANK', helicopter='A HELICOPTER', humvee='A HUMVEE', drums='DRUMS',
            wall_ew="THE ARSENAL'S WALL", wall_ns="THE ARSENAL'S WALL")
BOX = dict(backstop=(-6.0, 6.01, -0.6, 11.4 + 3.85 * 1.45), booths=(-1.2, 2.0, -1.8, 10.2 + 2.6 * 1.45), targets=(-4.6, 4.6, -1.4, 3.6 + 2.0 * 1.45),
           counter=(-4.2, 2.8, -1.0, 3.9 + 2.5 * 1.45), racks=(-6.0, 6.01, 0.0, 6.4 + 3.3 * 1.45), ammo=(-4.4, 4.4, -1.1, 2.4 + 1.3 * 1.45),
           sandbags=(-4.0, 4.6, -0.9, 4.9 + 0.9 * 1.45), barricade=(-4.2, 4.4, -1.0, 2.3 + 2.2 * 1.45), drums=(-4.0, 4.0, -0.9, 2.8 + 1.0 * 1.45),
           tank=(-6.0, 6.01, -0.6, 5.6 + 2.8 * 1.45), helicopter=(-6.0, 6.01, -0.4, 5.4 + 3.7 * 1.45), humvee=(-6.0, 6.01, -0.6, 6.3 + 2.0 * 1.45),
           wall_ew=(-6.0, 6.01, -0.3, 0.4 + (WALL_H + 0.1) * 1.45), wall_ns=(-0.6, 0.6, -0.05, 12.1 + (WALL_H + 0.1) * 1.45))
SHADOW = dict(wall_ns=0.5, backstop=0.6, booths=0.6)

K = KIT.make(TG, kit='arsenal', prefix='ar_', floor_render='ar_floor', floor_lists=[('floor', ROWS), ('ring', ROWS)],
             scenes=[('ar_range', RANGE_AT), ('ar_hall', HALL_AT)], box=BOX, kind=KIND, hm=HM, name=NAME, shadow=SHADOW, date='11_28',
             art_for="COMBAT FOUR's arsenal (slices/fight_ground/arsenal/arsenal.json): the names its handoff asked for, the garage's format. floor.floor and floor.ring are the range's and the hall's sealed slab (the hall's calibrated ground), the lanes walked grey, scuffs, old oil, and the brass in drifts where men fired, every mark inside its tile; laid from twenty of the sheet's cells.",
             how_it_lays={'the firing range': "ar_backstop runs north to south a tile long, sand to the west and its plates facing the line, so the column of K is one backstop; ar_booths is nine booths north to south a tile long, so a run of B is the firing line; ar_racks is three runs a tile long.",
                          'the vehicle hall': "ar_tank is one tank east to west, its gun west, so MMM is three on display nose to tail; ar_helicopter one fuselage with its rotor tied fore and aft, so HHHH is four; ar_humvee two side by side."},
             sheet_name='THE_ARSENAL', card_id='cook7-the-arsenal-11-28', heading='THE ARSENAL, BEFORE AND NOW',
             sub='on his phone, 390 x 844, as the fight opens on the firing range: before (every piece a stand-in), now, and now with the roof at his 10%',
             off_label='NOW, THE ROOF OFF', meets_label='NOW, AS HE MEETS IT: THE ROOF AT 10%', close_title='CLOSE IN, AND THE VEHICLE HALL',
             close_sub='the backstop and the targets; the firing line; the hall: tanks, helicopters, Humvees on display',
             closes=[('THE BACKSTOP', 'backstop'), ('THE FIRING LINE', 'booths')], other=('THE VEHICLE HALL', 'hall'), pieces_title='THE PIECES AT THEIR OWN PIXELS',
             pieces_sub='the backstop, the booths, target stands, a barricade, sandbags, the counter, racks, ammo, drums; the tank, the helicopter, the Humvees',
             rows=[(('tank', 'helicopter'), 220), (('humvee', 'racks'), 200), (('backstop', 'booths', 'counter'), 230), (('targets', 'barricade', 'sandbags'), 140), (('ammo', 'drums', 'wall_ew'), 130)],
             floor_title="THE RANGE'S FLOOR AND THE ROOF AT FULL STRENGTH", floor_sub='the slab, the lanes walked, the brass in drifts; the joists, a skylight, the baffles across the lanes')


def cut(): KIT.cut(K)


def sheet(before_dir, page_dir): KIT.sheet(K, before_dir, page_dir)


if __name__ == '__main__':
    a = sys.argv[1:]
    if a and a[0] == 'render':
        for n in [x for x in a[1:] if not x.startswith('--')]:
            fn = TG.scene_ground(n, '--quick' in a) if n == 'ar_floor' else TG.scene_pieces(n, '--quick' in a) if n in ('ar_range', 'ar_hall') else TG.scene_ceiling('arsenal', '--quick' in a)
            print('  rendered', n, fn, flush=True)
    elif a and a[0] == 'cut': cut()
    elif a and a[0] == 'sheet': sheet(a[1], a[2])
    else: print(__doc__)
