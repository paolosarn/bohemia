#!/usr/bin/env python3
"""BOHEMIA -- COOK NINE [city hall, finished] (12/5/26; COMBAT FOUR's city hall, the thirteenth of the 27 stand-in insides; COOK EIGHT's NEXT
(3), handoffs/COOK_FIVE.md; VAMILY rule 480(b): finished art where a stand-in still stands; rule 482; rule 495(b): this tool says only what
is its own, the cut and the sheet are the inside kit's; rule 512: every picture inside the site's budget; rules 461, 441, 416, 451(a)).

COMBAT FOUR's city hall (CITY HALL, slices/fight_ground/cityhall/cityhall.json; the map seats it downtown beside the courthouse, the mayor
arc's office): its council chamber (the dais curved round for the mayor and the council, the staff tables, the public's podium, the cameras
that broadcast the meetings, the public's seats in rows, planters) or its permit floor (service counters behind glass, the counter's end,
cubicles, copiers, file cabinets, waiting benches, the information desk). All 15 of its pieces were stand-ins and its ceiling was drawn by
the page. These are the pictures under its names, through the master rig, ON this lane's campus tool:

  THE FLOOR        cityhall_floor_0.webp (floor.floor, floor.ring): the civic floor's terrazzo, bone chips in grey, a brass divider strip
                   inside every tile, the queue's path worn dull to the counters, a bill or a form trodden flat, every mark inside its tile.
                   Laid from twenty cells.
  THE PIECES       ch_dais (the dais a tile long: the raised bench in walnut, its fascia, the council's chairs behind it, the nameplates
                   blank, the microphones on their goosenecks; so AAAAAAAA is the long bench), ch_tables (the staff's tables, chairs, binders,
                   a laptop shut), ch_podium (the public's podium, its mic and its little light), ch_cameras (two broadcast cameras on
                   tripods, ONE TALLY LIGHT STILL ON), ch_seats (the public's seats a tile long, so a run of s is one row), ch_planters (a
                   square planter, its ficus dead), ch_cubicles (cubicles a tile long: their fabric panels, desks, monitors, chairs; so uuu
                   is one block), ch_copiers (a copier, its lid up, the last page still on the glass; a shredder), ch_files (file
                   cabinets, drawers out, folders spilled), ch_glass (a service counter's glass a tile long: the counter, the glass panes
                   with their speaking holes, the windows' numbers gone; so GGGG is one counter), ch_counter (the counter's end, the
                   take-a-number stand), ch_benches (waiting benches, steel, three seats each), ch_infodesk (the information desk, curved,
                   its brochure rack), ch_wall_ew/_ns (the hall's stone-faced wall, a wood dado, the seal's ghost on it).
  THE CEILING      cityhall_ceiling.webp (rule 451(a), 'joist'): the chamber's acoustic panels from under them, their slots, the dead
                   recessed cans, the air grilles.

  /tmp/v/bin/python tools/bohemia_cook9_the_city_hall_finished_12_5_26.py render ch_floor | ch_chamber | ch_permits | ceil_cityhall
  python3 tools/bohemia_cook9_the_city_hall_finished_12_5_26.py cut | sheet <before_dir> <page_dir>

REFERENCE CHECK: a city council chamber (a raised dais in a long curve with the members' chairs, nameplates and gooseneck microphones; the
clerk's and staff's tables below; a public lectern; broadcast cameras on tripods for the meetings' channel; fixed public seating in rows) and
a public service floor (counters behind glass with speaking holes and numbered windows, a take-a-number stand, cubicles of fabric panels,
copiers, file cabinets, steel waiting benches, an information desk, square planters). Terrazzo with brass divider strips underfoot, an
acoustic panel ceiling. No city's seal, no names.
The twins: this lane's campus (the seats, the carts), battery farm (the desk) and ballpark (the store's counter).
ANALOG HORROR: the nameplates on the dais with no names on them; one camera's tally light still on, recording an empty room; the last page
still on the copier's glass.
No reference game.
"""
import os, sys, json, math, re
import numpy as np
from PIL import Image

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'tools'))
import bohemia_cook7_inside_kit as KIT                            # the cut, the sheet, the ceiling's hand-off, once (rule 495(b))
import bohemia_cook9_the_campus_finished_12_5_26 as CP            # the campus (and the chain under it: the battery farm, the ballpark, ...)

BT = CP.BT; TS = CP.TS; TG = CP.TG; FW = CP.FW; HS = CP.HS
W, H, PPM, PYM, SIDE, TMT, TW, TH = TG.W, TG.H, TG.PPM, TG.PYM, TG.SIDE, TG.TM, TG.TW, TG.TH
tile_xy = HS.tile_xy
ROWS = CP.ROWS


# ---- the ground: terrazzo ----------------------------------------------------------------------------------------------------------
def plan_ch_floor(ID, seed=409):
    xm, ty, lx, ly, col, row = TG.tgrid(); rng = np.random.RandomState(seed)
    gid = np.full((H, W), ID['hall_slab'], np.uint8)
    w = TG.win(lx, ly, 0.5, 1.5)
    dust = TG.mixn(FW.vnoise((H, W), 2.0 * PPM, rng), TG.pnoise(rng, 2.0), w)
    dark = 0.05 + np.clip((0.5 - dust) / 0.3, 0, 1) * 0.05
    chips = FW.vnoise((H, W), 0.04 * PPM, rng)                                                              # the bone chips in the grey
    pale = 0.1 + np.clip((chips - 0.62) / 0.1, 0, 1) * 0.3 + np.clip((0.3 - chips) / 0.1, 0, 1) * 0.0
    dark = dark + np.clip((0.28 - chips) / 0.1, 0, 1) * 0.18
    # THE BRASS STRIP: a divider 2.0 m inside every tile's edge, and across its middle (never on an edge: any tile meets any)
    m0, m1, lw = 2.0, TMT - 2.0, 0.025
    strip = (((np.abs(lx - m0) < lw) | (np.abs(lx - m1) < lw) | (np.abs(lx - TMT / 2) < lw)) & (ly > m0 - lw) & (ly < m1 + lw)) | \
            (((np.abs(ly - m0) < lw) | (np.abs(ly - m1) < lw)) & (lx > m0 - lw) & (lx < m1 + lw))
    gid[strip] = ID['gar_yellow']
    pale = pale.astype(np.float32)
    for r in range(5):
        for c in range(5):
            sy, sx = tile_xy(r, c); X, Y = lx[sy, sx], ly[sy, sx]; D, Pl = dark[sy, sx], pale[sy, sx]
            Wn = TG.win(X, Y, 0.9, 1.2); nn = FW.vnoise(X.shape, 0.6 * PPM, rng)
            ax = rng.uniform(3.5, 8.5)                                                                     # the queue's path worn dull
            D[:] += np.clip(1 - np.abs(X - ax) / 1.3, 0, 1) * Wn * (0.06 + 0.05 * nn)
            Pl[:] *= 1 - np.clip(1 - np.abs(X - ax) / 1.3, 0, 1) * Wn * 0.35
            for _ in range(rng.randint(2, 6)):                                                             # heel marks
                cx, cy = rng.uniform(1.5, 10.5), rng.uniform(1.5, 10.5); a = rng.uniform(0, 3.14)
                D[TS.seg_d(X, Y, cx, cy, cx + 0.25 * math.cos(a), cy + 0.25 * math.sin(a)) < 0.015] = 0.45
            if rng.rand() < 0.3:                                                                           # water through the roof, its ring
                cx, cy = rng.uniform(3.5, 8.5), rng.uniform(3.5, 8.5); rr = rng.uniform(0.7, 1.5)
                d0 = np.hypot(X - cx, (Y - cy) * 1.1) * (0.8 + 0.4 * nn)
                D[:] = np.maximum(D, np.clip(1 - np.abs(d0 - rr) / 0.06, 0, 1) * 0.3 * Wn)
    return gid, np.clip(dark, 0, 1), np.clip(pale, 0, 1)


TG.PLANS['ch_floor'] = plan_ch_floor


def ch_floor_things(bpy, NF, M, rng):
    inside = lambda r_: (12.0 * r_.randint(5) + r_.uniform(1.4, 10.6), 12.0 * r_.randint(5) + r_.uniform(1.4, 10.6))   # (inside a tile)
    out = FW.debris(bpy, NF, {'rubber': M['rubber'], 'card': M['card'], 'paper': M['paper']}, rng, inside, 150)       # forms, bills, tickets
    tickets = []                                                                                           # the take-a-number tickets
    for _ in range(120):
        x, y = inside(rng); tickets.append((x, y, 0.0, 0.05, 0.03, 0.003, rng.uniform(0, 6.3), 0.0))
    mat = NF.material(bpy, 'in_ticket_red', 'clay_rust', 3, 0.95)
    o = NF.instances(bpy, 'tickets', (NF.CUBE_V, NF.CUBE_F), tickets, mat, 0.2, rng)
    return out + ([o] if o is not None else [])


TG.GARAGE_THINGS['ch_floor'] = ch_floor_things

# ---- the pieces ------------------------------------------------------------------------------------------------------------
CHAMBER_AT = dict(dais=(8.0, 46.0), seats=(24.0, 46.0), tables=(38.0, 46.0), podium=(50.0, 46.0), cameras=(7.0, 26.0), planters=(19.0, 26.0),
                  wall_ew=(10.0, 8.0), wall_ns=(57.5, 6.0))
PERMIT_AT = dict(glass=(8.0, 46.0), cubicles=(24.0, 46.0), infodesk=(39.0, 46.0), counter=(51.0, 46.0), benches=(7.0, 26.0), copiers=(20.0, 26.0),
                 files=(32.0, 26.0))
WALL_H = 3.8


def chair(P, x, y, m, back=1.0, face=-1):
    """an office chair: its star base, the post, the seat, the back (face -1: he sits facing south)"""
    P.drum('aq_black', x, y, 0.0, 0.06, 0.3, 10); P.drum('chrome', x, y, 0.06, 0.45, 0.035, 8)
    P.box(m, x - 0.25, x + 0.25, y - 0.25, y + 0.25, 0.45, 0.53)
    yb = y + 0.22 if face < 0 else y - 0.3
    P.box(m, x - 0.23, x + 0.23, yb, yb + 0.08, 0.55, 0.55 + 0.55 * back)


def dais(P, ox, oy, rng):
    """the dais a tile long (so AAAAAAAA is the long bench): the raised platform, the bench's walnut fascia, its top, the council's high
    chairs behind it, the nameplates blank, the goosenecks, the binders open"""
    y0, y1 = oy + 0.4, oy + 1.2
    P.box('ch_carpet', ox - 6.0, ox + 6.0, y0 - 0.1, y1 + 1.8, 0.0, 0.45)                                    # the riser
    P.box('ch_walnut', ox - 6.0, ox + 6.0, y0, y0 + 0.08, 0.0, 1.25); P.box('ch_walnut_d', ox - 6.0, ox + 6.0, y0 - 0.02, y0, 0.0, 0.12)
    for x in np.arange(ox - 6.0, ox + 6.0, 1.5): P.box('ch_walnut_d', x, x + 0.02, y0 - 0.01, y0, 0.12, 1.2)
    P.box('ch_walnut', ox - 6.0, ox + 6.0, y0, y1, 1.15, 1.2); P.box('ch_walnut_d', ox - 6.0, ox + 6.0, y0 - 0.03, y0 + 0.05, 1.2, 1.24)
    for k in range(6):
        x = ox - 5.0 + k * 2.0
        P.box('ch_plate', x - 0.2, x + 0.2, y0 + 0.02, y0 + 0.08, 1.24, 1.32)                                 # the nameplate, blank
        P.bar('aq_black', (x + 0.3, y0 + 0.5, 1.24), (x + 0.3, y0 + 0.15, 1.5), 0.01); P.drum('aq_black', x + 0.3, y0 + 0.13, 1.48, 1.54, 0.025, 8)
        if rng.rand() < 0.6: P.box('ch_binder', x - 0.5, x - 0.05, y0 + 0.3, y0 + 0.65, 1.2, 1.23)
        cx, cy = x, y1 + 0.6                                                                                   # the high-backed chair
        P.drum('aq_black', cx, cy, 0.45, 0.5, 0.3, 10); P.drum('chrome', cx, cy, 0.5, 0.9, 0.035, 8)
        P.box('ch_leather', cx - 0.3, cx + 0.3, cy - 0.28, cy + 0.28, 0.9, 1.0); P.box('ch_leather', cx - 0.28, cx + 0.28, cy + 0.22, cy + 0.34, 1.0, 1.85)


def seats(P, ox, oy, rng):
    """the public's seats a tile long (so a run of s is one row): upholstered chairs joined on a beam, a seat or two tipped up, a coat left"""
    y0 = oy + 0.3; n = 20; sw = 12.0 / n
    P.box('ch_steel', ox - 6.0, ox + 6.0, y0 + 0.2, y0 + 0.28, 0.35, 0.4)
    for k in range(n):
        a = ox - 6.0 + k * sw; b = a + sw
        if k % 5 == 0: P.box('ch_steel', a, a + 0.05, y0 + 0.15, y0 + 0.33, 0.0, 0.4)
        up = rng.rand() < 0.15
        P.box('ch_seat', a + 0.03, b - 0.03, y0 + (0.35 if up else 0.0), y0 + 0.45, 0.42 if not up else 0.45, 0.5 if not up else 0.85)
        P.box('ch_seat', a + 0.03, b - 0.03, y0 + 0.42, y0 + 0.52, 0.48, 0.95)
    u = ox + rng.uniform(-4.0, 3.0); P.poly('ch_coat', [(u, y0), (u + 0.6, y0 + 0.05), (u + 0.55, y0 + 0.45), (u - 0.05, y0 + 0.4)], 0.5, 0.56)


def tables(P, ox, oy, rng):
    """the staff's tables below the dais: two tables end to end, their skirts, chairs, binders, a laptop shut, a water jug; the clerk's
    cart of agenda boxes beside them (a piece of cover must paint a tenth of its tile to read as one on his phone: COMBAT FOUR's 9%)"""
    y0 = oy + 0.6
    for k, x in enumerate((ox - 3.6, ox - 0.4)):
        P.box('ch_walnut', x, x + 3.0, y0, y0 + 0.8, 0.72, 0.77); P.box('ch_skirt', x, x + 3.0, y0 - 0.02, y0, 0.25, 0.72)
        for u in (x + 0.05, x + 2.9): P.box('chrome', u, u + 0.05, y0 + 0.05, y0 + 0.75, 0.0, 0.72)
        P.box('ch_binder', x + 0.3, x + 0.65, y0 + 0.2, y0 + 0.5, 0.77, 0.82); P.box('aq_black', x + 1.4, x + 1.75, y0 + 0.2, y0 + 0.45, 0.77, 0.79)
        chair(P, x + 0.8, y0 + 1.25, 'ch_leather', 1.0); chair(P, x + 2.2, y0 + 1.25, 'ch_leather', 1.0)
    P.drum('cp_glass', ox + 2.0, y0 + 0.4, 0.77, 1.0, 0.07, 10)
    cx = ox + 2.8                                                                                              # the clerk's cart of agenda boxes
    for (u, v) in ((cx, oy - 0.2), (cx + 0.8, oy - 0.2), (cx, oy + 0.3), (cx + 0.8, oy + 0.3)): P.drum('aq_black', u + 0.05, v + 0.05, 0.0, 0.1, 0.05, 8)
    P.box('ch_steel', cx, cx + 0.9, oy - 0.2, oy + 0.4, 0.12, 0.16)
    for k in range(3): P.box(('card', 'ch_folder', 'card')[k], cx + 0.05, cx + 0.85, oy - 0.15, oy + 0.35, 0.16 + k * 0.3, 0.44 + k * 0.3)


def podium(P, ox, oy, rng):
    """the public's podium on its low riser: the walnut body, the mic, the little light that told him his time was up; the sign-in table
    with its clipboard; the queue the stanchions and their ropes held for the people who came to speak"""
    P.box('ch_carpet', ox - 1.3, ox + 1.3, oy + 0.1, oy + 1.9, 0.0, 0.18)                                    # the riser
    x0, x1, y0, y1 = ox - 0.5, ox + 0.5, oy + 0.5, oy + 1.1
    P.box('ch_walnut', x0, x1, y0, y1, 0.18, 1.23); P.prism_y('ch_walnut_d', y0 - 0.1, y1, [(x0 - 0.05, 1.23), (x1 + 0.05, 1.23), (x1 + 0.05, 1.33), (x0 - 0.05, 1.4)])
    P.bar('aq_black', (ox + 0.2, y1 - 0.1, 1.33), (ox + 0.1, y0 + 0.1, 1.63), 0.01); P.drum('aq_black', ox + 0.1, y0 + 0.08, 1.61, 1.68, 0.025, 8)
    P.box('ch_tally', ox - 0.35, ox - 0.2, y0 - 0.06, y0 - 0.02, 1.3, 1.38)
    tx = ox - 3.6                                                                                              # the sign-in table, its clipboard
    P.box('ch_counter', tx, tx + 1.8, oy + 0.5, oy + 1.2, 0.72, 0.76); P.box('ch_skirt', tx, tx + 1.8, oy + 0.48, oy + 0.5, 0.2, 0.72)
    for u in (tx + 0.05, tx + 1.7): P.box('chrome', u, u + 0.05, oy + 0.55, oy + 1.15, 0.0, 0.72)
    P.box('ch_folder', tx + 0.6, tx + 0.9, oy + 0.7, oy + 1.0, 0.76, 0.78); P.box('paper', tx + 0.62, tx + 0.88, oy + 0.72, oy + 0.98, 0.78, 0.785)
    for k, x in enumerate((ox + 1.6, ox + 2.8, ox + 4.0)):                                                     # the stanchions, their ropes
        for y in (oy + 0.2, oy + 1.6):
            P.drum('chrome', x, y, 0.0, 0.04, 0.17, 10); P.drum('chrome', x, y, 0.04, 0.95, 0.025, 8)
            if k < 2: P.bar('ch_rope', (x, y, 0.9), (x + 1.2, y, 0.9), 0.025)
    P.bar('ch_rope', (ox + 4.0, oy + 0.2, 0.9), (ox + 4.0, oy + 1.6, 0.9), 0.025)
    ex, ey = ox - 1.4, oy + 2.4                                                                                # an easel, its board blank
    for a in (-0.35, 0.35): P.bar('ch_walnut', (ex + a, ey, 0.0), (ex + a * 0.2, ey + 0.1, 1.9), 0.02)
    P.bar('ch_walnut', (ex, ey + 0.6, 0.0), (ex, ey + 0.15, 1.8), 0.02); P.box('ch_soft', ex - 0.5, ex + 0.5, ey - 0.06, ey - 0.02, 0.8, 1.9)


def cameras(P, ox, oy, rng):
    """the meeting channel's broadcast: three cameras on their tripods and one on a pedestal, ONE TALLY LIGHT STILL ON, recording an
    empty room; two light stands with their softboxes; the AV rack on its casters; the cables to the floor box"""
    for k, (dx, dy) in enumerate(((-3.0, 0.8), (-0.6, 1.4), (1.8, 0.7))):
        x, y = ox + dx, oy + dy
        for a in (0.4, 2.5, 4.6): P.bar('aq_black', (x, y, 1.2), (x + 0.6 * math.cos(a), y + 0.6 * math.sin(a), 0.0), 0.02)
        P.drum('aq_black', x, y, 1.1, 1.25, 0.08, 8)
        P.box('ch_cam', x - 0.18, x + 0.18, y - 0.35, y + 0.35, 1.25, 1.6); P.drum('cp_glass', x, y - 0.4, 1.32, 1.52, 0.09, 12)
        P.box('ch_tally' if k == 0 else 'bt_led_dead', x - 0.05, x + 0.05, y - 0.37, y - 0.35, 1.55, 1.59)
        P.bar('aq_black', (x + 0.15, y + 0.3, 1.3), (x + 0.5, y + 0.6, 1.2), 0.015); P.bar('aq_black', (x, y, 0.8), (x + 0.8, y - 0.9, 0.01), 0.015)
    x, y = ox + 3.6, oy + 1.8                                                                                  # the pedestal camera
    P.drum('aq_black', x, y, 0.0, 0.12, 0.45, 12); P.drum('ch_steel', x, y, 0.12, 1.3, 0.09, 10); P.box('ch_cam', x - 0.2, x + 0.2, y - 0.4, y + 0.4, 1.3, 1.7)
    P.wheel('aq_black', ox + 0.9, oy + 0.0, 0.3, 0.3, 0.25, 14); P.wheel('ch_cam', ox + 0.9, oy + 0.0, 0.3, 0.22, 0.27, 14)   # a cable reel
    for (dx, dy) in ((-3.8, 2.2), (0.8, 2.4), (2.4, 2.8)):                                                     # the light stands, softboxes
        x, y = ox + dx, oy + dy
        for a in (0.6, 2.7, 4.8): P.bar('ch_steel', (x, y, 0.9), (x + 0.5 * math.cos(a), y + 0.5 * math.sin(a), 0.0), 0.015)
        P.bar('ch_steel', (x, y, 0.9), (x, y, 2.2), 0.02); P.box('ch_soft', x - 0.45, x + 0.45, y - 0.5, y - 0.1, 1.9, 2.5); P.box('aq_black', x - 0.4, x + 0.4, y - 0.15, y - 0.1, 1.95, 2.45)
    x, y = ox - 2.2, oy + 2.4                                                                                  # the AV rack on casters
    for (u, v) in ((x, y), (x + 0.6, y), (x, y + 0.6), (x + 0.6, y + 0.6)): P.drum('aq_black', u + 0.05, v + 0.05, 0.0, 0.1, 0.05, 8)
    P.box('ch_cam', x, x + 0.7, y, y + 0.7, 0.1, 1.4)
    for z in np.arange(0.25, 1.35, 0.18): P.box('aq_black', x + 0.05, x + 0.65, y - 0.01, y, z, z + 0.12); P.box('bt_led_dead', x + 0.55, x + 0.6, y - 0.012, y - 0.01, z + 0.04, z + 0.08)
    P.box('ch_steel', ox - 0.1, ox + 0.4, oy - 0.3, oy - 0.05, 0.0, 0.05)


def planters(P, ox, oy, rng):
    """a long trough planter, its four ficus dead: the box, the soil, the trunks and the bare branches, the leaves on the floor round it"""
    x0, x1, y0, y1 = ox - 2.6, ox + 2.6, oy + 0.4, oy + 1.6
    P.box('ch_planter', x0, x1, y0, y1, 0.0, 0.75); P.box('ch_soil', x0 + 0.06, x1 - 0.06, y0 + 0.06, y1 - 0.06, 0.7, 0.72)
    for cx in (ox - 1.95, ox - 0.65, ox + 0.65, ox + 1.95):
        cy = (y0 + y1) / 2
        P.bar('ch_trunk', (cx, cy, 0.72), (cx + 0.05, cy, 2.0), 0.045)
        for k in range(9):
            a = rng.uniform(0, 6.28); z = rng.uniform(1.2, 1.95); L = rng.uniform(0.35, 0.8)
            P.bar('ch_trunk', (cx, cy, z), (cx + L * math.cos(a), cy + L * math.sin(a) * 0.6, z + rng.uniform(0.2, 0.7)), 0.013)
    for _ in range(60): u, v = ox + rng.uniform(-2.8, 2.8), oy + rng.uniform(-0.4, 2.4); P.box('ch_leaf', u, u + 0.06, v, v + 0.04, 0.0, 0.005)


def cubicles(P, ox, oy, rng):
    """cubicles a tile long (so uuu is one block): fabric panels in a row of four, each with its desk, a monitor, a chair; one panel down"""
    y0, y1, h = oy + 0.4, oy + 2.4, 1.45
    P.box('ch_panel', ox - 6.0, ox + 6.0, y1 - 0.05, y1, 0.0, h); P.box('ch_steel', ox - 6.0, ox + 6.0, y1 - 0.06, y1 + 0.01, h, h + 0.03)
    for k in range(5):
        x = ox - 6.0 + k * 3.0
        if k == 3: P.poly('ch_panel', [(x - 0.03, y0), (x + 0.03, y0), (x + 0.6, y0 - 1.5), (x + 0.54, y0 - 1.5)], 0.0, 0.05); continue
        P.box('ch_panel', x - 0.03, x + 0.03, y0, y1, 0.0, h); P.box('ch_steel', x - 0.04, x + 0.04, y0, y1, h, h + 0.03)
    for k in range(4):
        x = ox - 6.0 + k * 3.0
        P.box('ch_desk', x + 0.1, x + 2.9, y1 - 0.75, y1 - 0.05, 0.72, 0.75)
        P.box('aq_black', x + 1.1, x + 1.7, y1 - 0.35, y1 - 0.3, 0.75, 1.15); P.box('bt_screen', x + 1.13, x + 1.67, y1 - 0.36, y1 - 0.35, 0.8, 1.12)
        if rng.rand() < 0.7: chair(P, x + 1.4 + rng.uniform(-0.4, 0.4), y1 - 1.2, 'ch_fabric', 0.9, face=1)
        for _ in range(rng.randint(1, 4)): u = x + rng.uniform(0.2, 2.4); P.box('paper', u, u + 0.21, y1 - 0.7, y1 - 0.4, 0.75, 0.76 + rng.uniform(0.0, 0.08))


def copiers(P, ox, oy, rng):
    """two copiers, the near one's lid up and the last page still on its glass; their trays out; a shredder beside them, its bin full;
    a pallet of paper boxes; the paper on the floor"""
    for k, x0 in enumerate((ox - 2.8, ox - 1.0)):
        x1, y0, y1 = x0 + 1.6, oy + 0.6, oy + 1.3
        P.box('ch_copier', x0, x1, y0, y1, 0.0, 1.05); P.box('ch_copier_d', x0, x1, y0 - 0.01, y0, 0.1, 0.9)
        for z in (0.2, 0.45, 0.7): P.box('ch_copier_d', x0 + 0.1, x1 - 0.1, y0 - (0.2 if k == 0 else 0.02), y0, z, z + 0.08)
        P.box('aq_black', x0 + 0.1, x1 - 0.3, y0 + 0.1, y1 - 0.1, 1.05, 1.06)
        if k == 0:
            P.box('paper', x0 + 0.3, x0 + 0.51, y0 + 0.2, y0 + 0.5, 1.06, 1.065)
            P.prism_y('ch_copier', y1 - 0.05, y1 + 0.0, [(x0 + 0.05, 1.05), (x1 - 0.25, 1.05), (x1 - 0.25, 1.65), (x0 + 0.05, 1.65)])
        else: P.box('ch_copier', x0 + 0.05, x1 - 0.25, y0 + 0.05, y1 - 0.05, 1.06, 1.14)
        P.box('ch_copier_d', x1 - 0.25, x1, y0 + 0.1, y0 + 0.4, 1.05, 1.15)
    P.box('ch_shred', ox + 1.0, ox + 1.6, oy + 0.8, oy + 1.25, 0.0, 0.75); P.box('aq_black', ox + 1.02, ox + 1.58, oy + 0.79, oy + 0.8, 0.1, 0.6)
    P.box('bt_pallet', ox + 1.9, ox + 3.1, oy + 0.4, oy + 1.4, 0.0, 0.14)                                       # the paper's pallet
    for i in range(10): P.box('card', ox + 1.95 + (i % 2) * 0.58, ox + 2.5 + (i % 2) * 0.58, oy + 0.45 + (i // 2 % 2) * 0.45, oy + 0.88 + (i // 2 % 2) * 0.45, 0.14 + (i // 4) * 0.27, 0.4 + (i // 4) * 0.27)
    for _ in range(36): u, v = ox + rng.uniform(-3.2, 3.0), oy + rng.uniform(-0.7, 0.5); P.box('paper', u, u + 0.21, v, v + 0.3, 0.0, 0.003 + 0.004 * rng.rand())


def files(P, ox, oy, rng):
    """file cabinets in two runs, four drawers each, drawers pulled out, banker's boxes stacked beside them, the folders spilled"""
    for r, (bx_, by_, n) in enumerate(((ox - 3.0, oy + 0.8, 6), (ox - 2.2, oy + 2.0, 4))):
        for k in range(n):
            a = bx_ + k * 0.5; y0 = by_
            P.box('ch_file', a, a + 0.47, y0, y0 + 0.7, 0.0, 1.35)
            for d in range(4):
                z = 0.05 + d * 0.33; out = (r == 0) and rng.rand() < 0.3
                yo = y0 - (0.5 if out else 0.0)
                P.box('ch_file_d', a + 0.02, a + 0.45, yo - 0.01, yo, z, z + 0.3); P.box('chrome', a + 0.17, a + 0.3, yo - 0.04, yo - 0.01, z + 0.2, z + 0.24)
                if out: P.box('ch_file', a + 0.03, a + 0.44, yo, y0, z, z + 0.04); P.box('ch_folder', a + 0.05, a + 0.42, yo + 0.05, y0 - 0.05, z + 0.04, z + 0.25)
    for i in range(7): P.box('card', ox + 0.4 + (i % 3) * 0.42, ox + 0.8 + (i % 3) * 0.42, oy + 0.8 + (i // 3 % 2) * 0.32, oy + 1.1 + (i // 3 % 2) * 0.32, (i // 6) * 0.28, 0.27 + (i // 6) * 0.28)
    for _ in range(24): u, v = ox + rng.uniform(-3.4, 2.4), oy + rng.uniform(-0.8, 0.3); P.box(('ch_folder', 'paper')[rng.randint(2)], u, u + 0.24, v, v + 0.31, 0.0, 0.006)


def glass(P, ox, oy, rng):
    """a service counter's glass a tile long (so GGGG is one counter): the counter in laminate, the glass panes on it with their speaking
    holes and slots, the mullions, the windows' numbers gone (their frames empty), the staff side's chairs"""
    y0, y1 = oy + 0.5, oy + 1.2
    P.box('ch_counter', ox - 6.0, ox + 6.0, y0, y1, 0.0, 1.05); P.box('ch_counter_d', ox - 6.0, ox + 6.0, y0 - 0.02, y1 + 0.02, 1.05, 1.09)
    for x in np.arange(ox - 6.0, ox + 6.01, 2.0):
        xx = min(max(x, ox - 5.97), ox + 5.97); P.box('ch_mullion', xx - 0.03, xx + 0.03, (y0 + y1) / 2 - 0.03, (y0 + y1) / 2 + 0.03, 1.09, 2.4)
    P.box('ch_pane', ox - 6.0, ox + 6.0, (y0 + y1) / 2 - 0.01, (y0 + y1) / 2 + 0.01, 1.09, 2.4)
    P.box('ch_mullion', ox - 6.0, ox + 6.0, (y0 + y1) / 2 - 0.04, (y0 + y1) / 2 + 0.04, 2.4, 2.46)
    for k in range(6):
        x = ox - 5.0 + k * 2.0
        P.box('aq_black', x - 0.1, x + 0.1, (y0 + y1) / 2 - 0.02, (y0 + y1) / 2 - 0.01, 1.45, 1.6)                # the speaking holes
        P.box('aq_black', x - 0.25, x + 0.25, y0 - 0.02, y0, 1.06, 1.1)                                       # the slot
        P.box('ch_mullion', x - 0.2, x + 0.2, (y0 + y1) / 2 - 0.03, (y0 + y1) / 2 - 0.02, 2.05, 2.3); P.box('aq_black', x - 0.17, x + 0.17, (y0 + y1) / 2 - 0.035, (y0 + y1) / 2 - 0.03, 2.08, 2.27)
        if rng.rand() < 0.6: chair(P, x, y1 + 0.6, 'ch_fabric', 0.9, face=1)
    for _ in range(8): u = ox + rng.uniform(-5.6, 5.4); P.box('paper', u, u + 0.21, y0 + 0.1, y0 + 0.4, 1.09, 1.095)


def counter(P, ox, oy, rng):
    """the counter's end: the short return of the counter, the take-a-number stand, its roll run out, the NOW SERVING display dark; the
    queue's belt stanchions laid out in a switchback for a line that never moved, one down; the forms rack"""
    P.box('ch_counter', ox - 2.8, ox + 0.0, oy + 0.5, oy + 1.2, 0.0, 1.05); P.box('ch_counter_d', ox - 2.82, ox + 0.02, oy + 0.48, oy + 1.22, 1.05, 1.09)
    for _ in range(5): u = ox + rng.uniform(-2.6, -0.4); P.box('paper', u, u + 0.21, oy + 0.6, oy + 0.9, 1.09, 1.095)
    x, y = ox + 0.8, oy + 0.6
    P.drum('ch_steel', x, y, 0.0, 0.04, 0.18, 10); P.drum('ch_steel', x, y, 0.04, 1.1, 0.025, 8); P.box('ch_tally', x - 0.1, x + 0.1, y - 0.08, y + 0.08, 1.1, 1.3)
    P.box('aq_black', ox - 1.2, ox - 0.2, oy + 1.15, oy + 1.2, 1.6, 2.0); P.box('bt_screen', ox - 1.17, ox - 0.23, oy + 1.14, oy + 1.15, 1.63, 1.97)
    P.bar('chrome', (ox - 0.7, oy + 1.17, 2.0), (ox - 0.7, oy + 1.17, 2.6), 0.015)
    P.drum('bp_bin', ox + 0.9, oy + 2.0, 0.0, 0.95, 0.26, 14); P.drum('aq_black', ox + 0.9, oy + 2.0, 0.95, 0.97, 0.22, 14)   # a bin
    for r, y in enumerate((oy - 0.6, oy + 0.0, oy + 1.9, oy + 2.5)):                                           # the belt stanchions, a switchback
        for k in range(4):
            x = ox - 3.4 + k * 1.1
            if r == 2 and k == 3: P.tube_x('ch_steel', x - 0.5, x + 0.45, y, 0.04, 0.03, 8); continue      # one down
            P.drum('ch_steel', x, y, 0.0, 0.03, 0.16, 10); P.drum('ch_steel', x, y, 0.03, 0.95, 0.03, 8)
            if k < 3 and not (r == 2 and k == 2): P.bar('ch_belt', (x, y, 0.9), (x + 1.1, y, 0.9), 0.02)
    fx = ox - 3.8                                                                                              # the forms rack
    P.box('ch_steel', fx, fx + 0.6, oy + 0.9, oy + 1.0, 0.0, 1.6)
    for z in (0.5, 0.85, 1.2): P.box('ch_steel', fx, fx + 0.6, oy + 0.75, oy + 0.95, z, z + 0.02); P.box('paper', fx + 0.05, fx + 0.55, oy + 0.8, oy + 0.85, z + 0.02, z + 0.3)


def benches(P, ox, oy, rng):
    """waiting benches, steel, three seats each on a beam: five benches in rows, a form left on one, a coffee cup under another, a water
    cooler with its bottle dry"""
    for k, (dx, dy) in enumerate(((-4.0, 0.5), (-1.6, 0.5), (0.8, 0.5), (-2.8, 1.9), (-0.4, 1.9))):
        x, y = ox + dx, oy + dy
        P.box('ch_steel', x, x + 2.0, y + 0.2, y + 0.3, 0.3, 0.36)
        for u in (x + 0.1, x + 1.8): P.box('ch_steel', u, u + 0.08, y + 0.15, y + 0.35, 0.0, 0.36); P.box('ch_steel', u - 0.1, u + 0.18, y + 0.1, y + 0.4, 0.0, 0.02)
        for s_ in range(3):
            a = x + 0.05 + s_ * 0.65
            P.box('ch_bench', a, a + 0.6, y, y + 0.5, 0.42, 0.46)
            for g in range(5): P.box('aq_black', a + 0.05 + g * 0.11, a + 0.1 + g * 0.11, y + 0.05, y + 0.45, 0.46, 0.461)
            P.box('ch_bench', a, a + 0.6, y + 0.45, y + 0.5, 0.46, 0.9)
    P.box('paper', ox - 3.6, ox - 3.39, oy + 0.6, oy + 0.9, 0.46, 0.465); P.drum('bp_cup', ox - 0.8, oy + 0.3, 0.0, 0.12, 0.05, 10)
    wx, wy = ox + 2.4, oy + 2.1                                                                                # the water cooler
    P.box('ch_copier', wx, wx + 0.35, wy, wy + 0.35, 0.0, 1.0); P.drum('cp_glass', wx + 0.175, wy + 0.175, 1.0, 1.45, 0.14, 12, 0.06)


def infodesk(P, ox, oy, rng):
    """the information desk, curved in segments: its stone front, the counter, the brochure rack emptied, a monitor, a chair behind"""
    n = 9; R0, R1 = 2.2, 2.9; cx, cy = ox, oy + 3.4
    for k in range(n):
        a0 = math.pi + k * math.pi / n; a1 = a0 + math.pi / n
        pts = [(cx + R0 * math.cos(a0), cy + R0 * math.sin(a0)), (cx + R1 * math.cos(a0), cy + R1 * math.sin(a0)), (cx + R1 * math.cos(a1), cy + R1 * math.sin(a1)), (cx + R0 * math.cos(a1), cy + R0 * math.sin(a1))]
        P.poly('ch_stone', pts, 0.0, 1.05)
        P.poly('ch_counter_d', [(x, y) for x, y in pts], 1.05, 1.1)
    P.box('ch_steel', ox - 0.4, ox + 0.4, cy - 2.95, cy - 2.85, 0.0, 1.3)
    for z in (0.4, 0.75, 1.1): P.box('ch_steel', ox - 0.4, ox + 0.4, cy - 3.05, cy - 2.85, z, z + 0.02)
    P.box('ch_folder', ox - 0.35, ox - 0.15, cy - 3.0, cy - 2.95, 0.42, 0.62)
    P.box('aq_black', ox + 0.6, ox + 1.1, cy - 2.2, cy - 2.15, 1.1, 1.45); P.box('bt_screen', ox + 0.62, ox + 1.08, cy - 2.21, cy - 2.2, 1.13, 1.42)
    chair(P, ox + 0.3, cy - 1.3, 'ch_fabric', 0.9, face=1)


def wall_ew(P, ox, oy, rng):
    """the hall's stone-faced wall a tile long: its slabs and joints, the wood dado, the ghost of the seal where it hung, the cap"""
    P.box('ch_stone', ox - 6.0, ox + 6.0, oy, oy + 0.3, 0.0, WALL_H)
    for z in (1.2, 2.4): P.box('aq_black', ox - 6.0, ox + 6.0, oy - 0.004, oy, z - 0.008, z + 0.008)
    for x in np.arange(ox - 6.0, ox + 6.01, 1.5): P.box('aq_black', max(ox - 6.0, x - 0.008), min(ox + 6.0, x + 0.008), oy - 0.004, oy, 1.2, WALL_H)
    P.box('ch_walnut', ox - 6.0, ox + 6.0, oy - 0.04, oy, 0.0, 1.1); P.box('ch_walnut_d', ox - 6.0, ox + 6.0, oy - 0.06, oy, 1.06, 1.12)
    P.box('ch_ghost', ox - 0.7, ox + 0.7, oy - 0.006, oy - 0.004, 1.7, 3.1)                                    # the seal's ghost, paler where it hung
    P.box('pd_cap', ox - 6.0, ox + 6.0, oy - 0.02, oy + 0.32, WALL_H, WALL_H + 0.05)
    for _ in range(8): u, z = ox + rng.uniform(-5.8, 5.6), rng.uniform(1.3, 3.2); P.box('stain', u, u + rng.uniform(0.2, 0.9), oy - 0.006, oy - 0.004, z, z + rng.uniform(0.05, 0.4))


def wall_ns(P, ox, oy, rng):
    P.box('ch_stone', ox - 0.15, ox + 0.15, oy, oy + 12.0, 0.0, WALL_H); P.box('pd_cap', ox - 0.17, ox + 0.17, oy, oy + 12.0, WALL_H, WALL_H + 0.05)
    P.box('ch_walnut', ox - 0.18, ox + 0.18, oy, oy + 12.0, 0.0, 1.1)


CHAMBER_F = dict(dais=dais, seats=seats, tables=tables, podium=podium, cameras=cameras, planters=planters, wall_ew=wall_ew, wall_ns=wall_ns)
PERMIT_F = dict(glass=glass, cubicles=cubicles, infodesk=infodesk, counter=counter, benches=benches, copiers=copiers, files=files)


def ch_chamber_parts(P, rng):
    for k, f in CHAMBER_F.items(): f(P, *CHAMBER_AT[k], rng)


def ch_permit_parts(P, rng):
    for k, f in PERMIT_F.items(): f(P, *PERMIT_AT[k], rng)


def ch_mats(bpy, NF, F, M, which):
    if which not in ('ch_chamber', 'ch_permits', 'tun_pieces'): return
    if which in ('ch_chamber', 'ch_permits'): CP.cp_mats(bpy, NF, F, M, 'cp_hall')
    m = lambda n, role, step, mul: NF.material(bpy, n, role, step, mul)
    M.update(ch_carpet=m('in_dais_carpet', 'clay_rust', 1, 1.0), ch_walnut=m('in_walnut', 'clay_rust', 1, 0.95), ch_walnut_d=m('in_walnut_dark', 'clay_rust', 0, 1.0),
             ch_plate=m('in_nameplate_blank', 'clay_mustard', 3, 0.9), ch_binder=m('in_council_binder', 'clay_teal', 1, 1.0), ch_leather=m('in_leather_oxblood', 'clay_rust', 0, 1.0),
             ch_steel=m('in_civic_steel', 'tape_grey', 1, 1.0), ch_seat=m('in_public_seat', 'clay_teal', 1, 1.0), ch_coat=m('in_coat_left', 'metal_painted', 1, 1.0),
             ch_skirt=m('in_table_skirt', 'clay_teal', 0, 1.0), ch_tally=m('in_tally_lit', 'sodium', 4, 1.0), ch_rope=m('in_velvet_rope', 'clay_rust', 1, 1.0),
             ch_cam=m('in_broadcast_cam', 'rubber', 2, 1.0), ch_planter=m('in_planter', 'tape_grey', 2, 0.92), ch_soil=m('in_planter_soil', 'rubber', 1, 1.0),
             ch_trunk=m('in_ficus_dead', 'tape_masking', 1, 1.0), ch_leaf=m('in_leaf_dead', 'tape_masking', 2, 0.92), ch_panel=m('in_cubicle_fabric', 'tape_grey', 2, 0.92),
             ch_desk=m('in_cubicle_desk', 'clay_bone', 3, 0.9), ch_fabric=m('in_chair_fabric', 'rubber', 3, 1.0), ch_copier=m('in_copier', 'clay_bone', 3, 0.9),
             ch_copier_d=m('in_copier_dark', 'tape_grey', 1, 1.0), ch_shred=m('in_shredder', 'rubber', 2, 1.0), ch_file=m('in_file_cabinet', 'tape_grey', 2, 0.92),
             ch_file_d=m('in_file_drawer', 'tape_grey', 3, 0.9), ch_folder=m('in_folder_manila', 'tape_masking', 3, 0.88), ch_counter=m('in_counter_laminate', 'clay_bone', 2, 0.92),
             ch_counter_d=m('in_counter_edge', 'clay_rust', 0, 1.0), ch_mullion=m('in_mullion', 'chrome', 1, 1.0), ch_pane=m('in_counter_glass', 'glass_eye', 1, 1.0),
             ch_bench=m('in_bench_steel', 'tape_grey', 2, 0.92), ch_stone=m('in_civic_stone', 'clay_bone', 3, 0.9), ch_ghost=m('in_seal_ghost', 'clay_bone', 4, 0.86),
             ch_acoustic=m('in_chamber_panel', 'tape_masking', 2, 0.9), ch_slot=m('in_panel_slot', 'rubber', 1, 1.0), ch_can=m('in_can_dead', 'tape_grey', 3, 0.9), ch_soft=m('in_softbox', 'clay_bone', 3, 0.9), ch_belt=m('in_queue_belt', 'clay_teal', 0, 1.0))


TG.PARTS['ch_chamber'] = ch_chamber_parts
TG.PARTS['ch_permits'] = ch_permit_parts
TG.MAT_HOOKS.append(ch_mats)


# ---- the ceiling: the chamber's acoustic panels ----------------------------------------------------------------------------------
def ceil_cityhall(P, rng):
    """the chamber's ceiling from under it: the dark above, wood-slat acoustic panels 2.4 by 1.2 in rows, their slots, the reveals
    between them, a dead recessed can between the panels, an air grille in every bay; a panel's reveal on every bay's line"""
    at = TG.at
    P.box('aq_black', -3.0, 63.0, -3.0, 63.0, -0.1, 0.0)
    for r in range(-1, 6):
        for c in range(-1, 6):
            for i in range(5):
                for j in range(10):
                    x0 = c * TMT + i * 2.4; ya = at(c, r, 0, j * 1.2)[1]; yb = at(c, r, 0, (j + 1) * 1.2)[1]
                    P.box('ch_acoustic', x0 + 0.08, x0 + 2.32, yb + 0.08, ya - 0.08, 0.0, 0.03)                      # the reveal round it 16 cm, the dark above (58 steps read too faint at a tenth)
                    for s in range(11): xx = x0 + 0.2 + s * 0.2; P.box('aq_black', xx, xx + 0.04, yb + 0.12, ya - 0.12, 0.03, 0.032)
            for (lx, ly) in ((2.4, 3.6), (7.2, 3.6), (4.8, 8.4), (9.6, 8.4)):                                 # dead cans on the panels' corners
                x = c * TMT + lx; _, y = at(c, r, lx, ly, 0.035); P.drum('ch_can', x, y, 0.03, 0.04, 0.12, 12); P.drum('aq_black', x, y, 0.04, 0.045, 0.08, 12)
            x = c * TMT + 6.0; ya = at(c, r, 6.0, 5.6, 0.04)[1]; yb = at(c, r, 6.0, 6.8, 0.04)[1]                  # the air grille
            P.box('ch_can', x - 0.6, x + 0.6, yb, ya, 0.03, 0.04)
            for k in range(8): P.box('aq_black', x - 0.55, x + 0.55, yb + 0.05 + k * (ya - yb - 0.1) / 8, yb + 0.08 + k * (ya - yb - 0.1) / 8, 0.04, 0.045)


TG.CEILINGS['cityhall'] = (ceil_cityhall, 'cityhall/cityhall_ceiling.webp', "the chamber's ceiling from under it: wood-slat acoustic panels in rows, their reveals, dead recessed cans between them and an air grille in every bay")
TG.CEIL_DATA['cityhall'] = 'cityhall/cityhall.json'

# ---- the cut (the inside kit's) --------------------------------------------------------------------------------------------------
KIND = dict(dais='COVER', tables='COVER', podium='LOW_COVER', cameras='LOW_COVER', seats='LOW_COVER', planters='COVER', cubicles='COVER', copiers='LOW_COVER',
            files='COVER', glass='COVER', counter='LOW_COVER', benches='LOW_COVER', infodesk='COVER', wall_ew='WALL', wall_ns='WALL')
HM = dict(dais=1.9, tables=1.6, podium=1.7, cameras=2.5, seats=0.95, planters=2.6, cubicles=1.5, copiers=1.65, files=1.35, glass=2.46, counter=2.6,
          benches=1.45, infodesk=1.45, wall_ew=WALL_H + 0.05, wall_ns=WALL_H + 0.05)
NAME = dict(dais='THE DAIS', tables='STAFF TABLES', podium='THE PODIUM', cameras='THE CAMERAS', seats="THE PUBLIC'S SEATS", planters='A PLANTER',
            cubicles='CUBICLES', copiers='A COPIER', files='FILE CABINETS', glass="A SERVICE COUNTER'S GLASS", counter="THE COUNTER'S END",
            benches='WAITING BENCHES', infodesk='THE INFORMATION DESK', wall_ew="THE HALL'S WALL", wall_ns="THE HALL'S WALL")
BOX = dict(dais=(-6.0, 6.01, -0.1, 3.3 + 1.9 * 1.45), seats=(-6.0, 6.01, -0.1, 0.9 + 1.0 * 1.45), tables=(-3.9, 3.9, -0.4, 2.6 + 1.6 * 1.45),
           podium=(-3.8, 4.4, -0.1, 2.6 + 1.95 * 1.45), cameras=(-4.5, 4.2, -1.2, 3.4 + 2.55 * 1.45), planters=(-3.4, 3.4, -0.6, 2.5 + 2.7 * 1.45),
           glass=(-6.0, 6.01, -0.1, 2.1 + 2.5 * 1.45), cubicles=(-6.0, 6.01, -1.4, 2.5 + 1.55 * 1.45), infodesk=(-3.1, 3.1, 0.2, 3.5 + 1.5 * 1.45),
           counter=(-4.0, 1.4, -0.8, 2.7 + 2.65 * 1.45), benches=(-4.2, 3.0, -0.2, 2.6 + 1.5 * 1.45), copiers=(-3.4, 3.2, -0.8, 1.6 + 1.7 * 1.45),
           files=(-3.6, 2.6, -0.9, 2.8 + 1.4 * 1.45), wall_ew=(-6.0, 6.01, -0.3, 0.4 + (WALL_H + 0.1) * 1.45), wall_ns=(-0.6, 0.6, -0.05, 12.1 + (WALL_H + 0.1) * 1.45))
SHADOW = dict(wall_ns=0.5, glass=0.6)

K = KIT.make(TG, kit='cityhall', prefix='ch_', floor_render='ch_floor', floor_lists=[('floor', ROWS), ('ring', ROWS)],
             scenes=[('ch_chamber', CHAMBER_AT), ('ch_permits', PERMIT_AT)], box=BOX, kind=KIND, hm=HM, name=NAME, shadow=SHADOW, date='12_05', lane_tag='COOK9', lane="cook 9 (COOK FIVE's list, after COOK EIGHT)",
             version='cook9-cityhall-art-12-05',
             art_for="COMBAT FOUR's city hall (slices/fight_ground/cityhall/cityhall.json): the names its handoff asked for, the garage's format. floor.floor and floor.ring are the civic floor's terrazzo (bone chips in grey, a brass divider inside every tile and across its middle, the queue's path worn dull, heel marks, a water ring, forms and take-a-number tickets), every mark inside its tile; laid from twenty of the sheet's cells.",
             how_it_lays={'the council chamber': "ch_dais is the raised bench a tile long, so AAAAAAAA is the long dais, its nameplates blank; ch_seats a row of 20 a tile long, so a run of s is one row; one camera's tally light still on.",
                          'the permit floor': "ch_glass is a service counter's glass a tile long, so GGGG is one counter; ch_cubicles four cubicles a tile long, so uuu is one block; the last page still on the copier's glass."},
             sheet_name='CITY_HALL', card_id='cook9-city-hall-12-5', heading='CITY HALL, BEFORE AND NOW',
             sub='on his phone, 390 x 844, as the fight opens in the council chamber: before (every piece a stand-in), now, and now with the ceiling at his 10%',
             off_label='NOW, THE CEILING OFF', meets_label='NOW, AS HE MEETS IT: THE CEILING AT 10%', close_title='CLOSE IN, AND THE PERMIT FLOOR',
             close_sub='the dais and the public\'s seats; the permit floor: the counters behind glass, the cubicles, the benches, the information desk',
             closes=[('THE DAIS', 'dais'), ('THE SEATS', 'seats')], other=('THE PERMIT FLOOR', 'permits'), pieces_title='THE PIECES AT THEIR OWN PIXELS',
             pieces_sub="the dais, the seats, staff tables, the podium, the cameras, a planter; the counter's glass, cubicles, the desk, benches, a copier, files",
             rows=[(('dais', 'seats'), 170), (('glass', 'cubicles'), 180), (('infodesk', 'tables', 'counter'), 170), (('podium', 'cameras', 'planters', 'benches'), 140), (('copiers', 'files', 'wall_ew'), 130)],
             floor_title="THE CIVIC FLOOR AND THE CEILING AT FULL STRENGTH", floor_sub='terrazzo, the brass strips, the queue worn dull, the tickets; the acoustic panels, the dead cans, the grilles')


def cut(): KIT.cut(K)


def sheet(before_dir, page_dir): KIT.sheet(K, before_dir, page_dir)


if __name__ == '__main__':
    a = sys.argv[1:]
    if a and a[0] == 'render':
        for n in [x for x in a[1:] if not x.startswith('--')]:
            fn = TG.scene_ground(n, '--quick' in a) if n == 'ch_floor' else TG.scene_pieces(n, '--quick' in a) if n in ('ch_chamber', 'ch_permits') else TG.scene_ceiling('cityhall', '--quick' in a)
            print('  rendered', n, fn, flush=True)
    elif a and a[0] == 'cut': cut()
    elif a and a[0] == 'sheet': sheet(a[1], a[2])
    else: print(__doc__)
