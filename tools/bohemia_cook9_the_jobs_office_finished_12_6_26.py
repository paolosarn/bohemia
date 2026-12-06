#!/usr/bin/env python3
"""BOHEMIA -- COOK NINE [the jobs office, finished] (12/6/26; COMBAT FOUR's jobs office, the seventeenth of the 27 stand-in insides; COOK
EIGHT's NEXT (3), handoffs/COOK_FIVE.md; VAMILY rule 480(b): finished art where a stand-in still stands; rule 482; rule 495(b): this tool
says only what is its own, the cut and the sheet are the inside kit's, and what city hall and the campus already drew is called, not
copied; rule 512: every picture inside the site's budget; rules 461, 441, 416, 451(a)).

COMBAT FOUR's jobs office (THE JOBS OFFICE, slices/fight_ground/jobsoffice/jobsoffice.json; WORLD's real place, Nevada JobConnect on South
Maryland Parkway: 'in the collapse the line never went home: it is where a company finds men who need work'): its claims hall (numbered
windows behind glass along one wall, banks of joined chairs facing them, queue barriers, the ticket kiosks, the caseworkers' desks, the
bedrolls of the line) or its resource room (the job boards, rows of job-search terminals, printers, the workshop's folding tables). All 17
of its pieces were stand-ins and its ceiling was drawn by the page. These are the pictures under its names, through the master rig, ON
this lane's hangar tool:

  THE FLOOR        jobsoffice_floor_0.webp (floor.floor, floor.ring): the public floor's grey vinyl, the line's path worn into it, gum and
                   scuffs, and THE 2020 STICKERS STILL ON THE FLOOR, yellow circles six feet apart where the line was told to stand, worn
                   to their edges; every mark inside its tile. Laid from twenty cells.
  THE PIECES       jo_glass (city hall's counter glass a tile long, so GGG is one counter, A CLOSED PLACARD IN EVERY WINDOW), jo_counter (the
                   counter between the windows, its flap up, the dead NOW SERVING board on its post, the forms), jo_desks (two caseworkers'
                   desks, their screens dark, the in-trays, a client's chair in front of each), jo_files (city hall's file cabinets),
                   jo_barriers (the queue's belt stanchions in a switchback, one post down, the tickets on the floor), jo_chairs (a bank of
                   twenty joined plastic chairs a tile long facing the windows, so cccc is one bank, a shell broken), jo_bins (bins and the
                   bags they overflowed into), jo_vending (the snack machine smashed and empty, the change machine, the drinks machine on its
                   face), jo_planters (city hall's trough of dead ficus), jo_kiosk (two ticket kiosks, THE LAST TICKET STILL IN THE SLOT),
                   jo_bedrolls (THE LINE THAT NEVER WENT HOME: bedrolls on cardboard, bags, a camp stove, water jugs, shoes set side by side),
                   jo_boards (the job boards a tile long, cork on legs, the postings torn down to their pins and corners), jo_terminals (four
                   job-search carrels a tile long, ONE SCREEN STILL LIT), jo_printers, jo_tables (the workshop's folding tables and chairs, a
                   coffee urn), jo_wall_ew/_ns (painted block, a chair rail).
  THE CEILING      jobsoffice_ceiling.webp (rule 451(a), 'coffer'): the campus's drop ceiling, tiles fallen and stained, and in every bay a
                   NOW SERVING sign hanging dead on its chains.

  /tmp/v/bin/python tools/bohemia_cook9_the_jobs_office_finished_12_6_26.py render jo_ground | jo_claims | jo_room | ceil_jobsoffice
  python3 tools/bohemia_cook9_the_jobs_office_finished_12_6_26.py cut | sheet <before_dir> <page_dir>

REFERENCE CHECK: a state unemployment office's public floor (service windows behind glazing with speaking holes and deal trays, a queue
of retractable-belt stanchions, ticket-dispensing kiosks and a NOW SERVING display, banks of beam-mounted polypropylene chairs, VCT
flooring, a 2 x 4 suspended ceiling with troffers) and its resource room (study carrels with computers, a multifunction printer, cork job
boards, folding tables for workshops); in 2020 floor decals at 6 ft spacing marked where to stand. No agency marks, no text.
The twins: city hall's permit floor (the counter glass, the files, the planters are its own pictures' code, called) and the campus.
ANALOG HORROR: the last ticket still in the kiosk's slot, its number never called; the stickers on the floor still telling a line where to
stand; one terminal still lit on a job search nobody finished.
No reference game.
"""
import os, sys, json, math, re
import numpy as np
from PIL import Image

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'tools'))
import bohemia_cook7_inside_kit as KIT                            # the cut, the sheet, the ceiling's hand-off, once (rule 495(b))
import bohemia_cook9_the_hangar_finished_12_5_26 as HG            # the hangar (and the chain under it: the granary, the fuel depot, city hall, ...)

GR = HG.GR; CH = GR.FD.CH; CP = CH.CP; TS = HG.TS; TG = HG.TG; FW = HG.FW; HS = HG.HS
W, H, PPM, PYM, SIDE, TMT, TW, TH = TG.W, TG.H, TG.PPM, TG.PYM, TG.SIDE, TG.TM, TG.TW, TG.TH
tile_xy = HS.tile_xy
ROWS = HG.ROWS
chair = CH.chair


# ---- the ground: the public floor's grey vinyl, the line's path, the 2020 stickers ------------------------------------------------
def plan_jo_floor(ID, seed=439):
    xm, ty, lx, ly, col, row = TG.tgrid(); rng = np.random.RandomState(seed)
    gid = np.full((H, W), ID['hall_slab'], np.uint8)
    w = TG.win(lx, ly, 0.5, 1.5)
    dust = TG.mixn(FW.vnoise((H, W), 2.0 * PPM, rng), TG.pnoise(rng, 2.0), w)
    dark = 0.1 + np.clip((0.5 - dust) / 0.3, 0, 1) * 0.05; pale = np.zeros((H, W), np.float32)
    worn = FW.vnoise((H, W), 0.25 * PPM, rng)
    for (sx, sy) in ((3.0, 3.0), (9.0, 3.0), (3.0, 9.0), (9.0, 9.0)):                                       # THE STICKERS, six feet apart, worn
        d = np.hypot(lx - sx, ly - sy)
        gid[(d < 0.3) & (worn > 0.28 + 0.5 * np.clip((d - 0.2) / 0.1, 0, 1))] = ID['gar_yellow']
        dark = np.where((d > 0.3) & (d < 0.33), dark + 0.12, dark)
    for r in range(5):
        for c in range(5):
            sy, sx = tile_xy(r, c); X, Y = lx[sy, sx], ly[sy, sx]; D, Pl = dark[sy, sx], pale[sy, sx]
            Wn = TG.win(X, Y, 0.9, 1.2); nn = FW.vnoise(X.shape, 0.6 * PPM, rng)
            ax = rng.uniform(5.0, 7.0)                                                                     # the line's path, worn dull
            D[:] += np.clip(1 - np.abs(X - ax) / 1.4, 0, 1) * Wn * (0.05 + 0.05 * nn)
            for _ in range(rng.randint(12, 24)):                                                           # gum, black spots
                cx, cy = rng.uniform(1.5, 10.5), rng.uniform(1.5, 10.5); D[:] += (np.hypot(X - cx, Y - cy) < 0.04 + 0.03 * rng.rand()) * 0.35 * Wn
            for _ in range(rng.randint(3, 7)):                                                             # heel scuffs
                cx, cy = rng.uniform(2.0, 10.0), rng.uniform(2.0, 10.0); a = rng.uniform(0, 3.14)
                u = (X - cx) * math.cos(a) + (Y - cy) * math.sin(a); v = -(X - cx) * math.sin(a) + (Y - cy) * math.cos(a)
                D[:] += np.clip(1 - np.hypot(u / 0.35, v / 0.03), 0, 1) * 0.2 * Wn
            cx, cy, rr = rng.uniform(3.0, 9.0), rng.uniform(3.0, 9.0), rng.uniform(0.25, 0.45)                # a coffee ring
            Pl[:] = np.maximum(Pl, (np.abs(np.hypot(X - cx, Y - cy) - rr) < 0.03) * 0.2 * Wn); D[:] += (np.abs(np.hypot(X - cx, Y - cy) - rr) < 0.03) * 0.12 * Wn
    return gid, np.clip(dark, 0, 1), np.clip(pale, 0, 1)


TG.PLANS['jo_ground'] = plan_jo_floor


def jo_floor_things(bpy, NF, M, rng):
    inside = lambda r_: (12.0 * r_.randint(5) + r_.uniform(1.4, 10.6), 12.0 * r_.randint(5) + r_.uniform(1.4, 10.6))   # (inside a tile)
    out = FW.debris(bpy, NF, {'rubber': M['rubber'], 'card': M['card'], 'paper': M['paper']}, rng, inside, 40)
    tick = []                                                                                              # take-a-number tickets, dropped
    for _ in range(90):
        x, y = inside(rng); tick.append((x, y, 0.0, 0.03, 0.05, 0.003, rng.uniform(0, 6.3), 0.0))
    mat = NF.material(bpy, 'in_jo_ticket', 'clay_bone', 4, 0.86)
    o = NF.instances(bpy, 'tickets', (NF.CUBE_V, NF.CUBE_F), tick, mat, 0.2, rng)
    return out + ([o] if o is not None else [])


TG.GARAGE_THINGS['jo_ground'] = jo_floor_things

# ---- the pieces ------------------------------------------------------------------------------------------------------------
CLAIMS_AT = dict(glass=(8.0, 46.0), chairs=(24.0, 46.0), counter=(38.0, 46.0), desks=(52.0, 46.0), files=(8.0, 26.0), barriers=(21.0, 26.0),
                 kiosk=(34.0, 26.0), bedrolls=(48.0, 26.0), wall_ew=(10.0, 8.0), wall_ns=(57.5, 6.0))
ROOM_AT = dict(boards=(8.0, 46.0), terminals=(24.0, 46.0), printers=(39.0, 46.0), vending=(52.0, 46.0), tables=(8.0, 26.0), bins=(24.0, 26.0),
               planters=(37.0, 26.0))
WALL_H = 3.6


def glass(P, ox, oy, rng):
    """a claims window's glass a tile long (city hall's counter glass, called), A CLOSED PLACARD IN EVERY WINDOW, a sign-up sheet taped up"""
    CH.glass(P, ox, oy, rng); yg = oy + 0.85
    for k in range(6):
        x = ox - 5.0 + k * 2.0; P.box('jo_placard', x - 0.3, x + 0.3, yg - 0.06, yg - 0.03, 1.1, 1.45)
        P.box('aq_black', x - 0.26, x + 0.26, yg - 0.065, yg - 0.06, 1.25, 1.28)
    P.box('paper', ox + 1.2, ox + 1.5, yg - 0.035, yg - 0.03, 1.5, 1.9)


def counter(P, ox, oy, rng):
    """THE COUNTER between the windows a tile long (on the glass's line, so kGGGk is one counter): its flap up, the dead NOW SERVING board
    on its post, the forms in their trays, a bell, a stool behind"""
    y0, y1 = oy - 0.7, oy + 0.0
    P.box('ch_counter', ox - 6.0, ox - 0.6, y0, y1, 0.0, 1.05); P.box('ch_counter', ox + 0.6, ox + 6.0, y0, y1, 0.0, 1.05)
    P.box('ch_counter_d', ox - 6.0, ox - 0.6, y0 - 0.02, y1 + 0.02, 1.05, 1.09); P.box('ch_counter_d', ox + 0.6, ox + 6.0, y0 - 0.02, y1 + 0.02, 1.05, 1.09)
    P.box('ch_counter_d', ox - 0.6, ox + 0.6, y1 - 0.02, y1 + 0.02, 1.05, 2.25)                                 # the flap, up
    P.box('ch_counter', ox - 0.55, ox + 0.55, y0 + 0.1, y1 - 0.1, 0.0, 0.9)                                    # the half door under it
    x = ox - 3.0; P.box('ch_steel', x - 0.04, x + 0.04, y1 + 0.2, y1 + 0.28, 0.0, 2.3)                          # NOW SERVING, dead
    P.box('aq_black', x - 0.7, x + 0.7, y1 + 0.14, y1 + 0.24, 2.2, 2.75); P.box('jo_led', x - 0.6, x + 0.6, y1 + 0.13, y1 + 0.14, 2.3, 2.65)
    for k in range(3): P.box('ch_steel', ox + 1.6 + k * 0.5, ox + 2.0 + k * 0.5, y0 + 0.1, y0 + 0.45, 1.09, 1.15); P.box('paper', ox + 1.65 + k * 0.5, ox + 1.95 + k * 0.5, y0 + 0.12, y0 + 0.43, 1.15, 1.18 + 0.04 * k)
    P.drum('chrome', ox + 4.0, y0 + 0.3, 1.09, 1.15, 0.06, 10)
    for _ in range(10): u = ox + rng.uniform(-5.6, 5.4); P.box('paper', u, u + 0.21, y0 + 0.05, y0 + 0.35, 1.09, 1.095)
    P.drum('ch_steel', ox + 2.5, y1 + 0.8, 0.0, 0.7, 0.04, 8); P.drum('ch_fabric', ox + 2.5, y1 + 0.8, 0.7, 0.78, 0.2, 12)


def desks(P, ox, oy, rng):
    """two caseworkers' desks side by side, a low partition between: the screens dark, keyboards, the in-trays full, files stacked, a
    phone off its hook; the caseworker's chair behind each, a client's chair in front"""
    for k, x0 in enumerate((ox - 3.1, ox + 0.1)):
        x1 = x0 + 3.0; y0, y1 = oy + 0.9, oy + 1.8
        P.box('jo_desk', x0, x1, y0, y1, 0.72, 0.76); P.box('jo_desk', x0, x0 + 0.05, y0, y1, 0.0, 0.72); P.box('jo_desk', x1 - 0.05, x1, y0, y1, 0.0, 0.72)
        P.box('jo_desk', x0 + 0.05, x1 - 0.05, y1 - 0.05, y1, 0.2, 0.72)                                       # the modesty panel
        mx = x0 + 1.2; P.box('aq_black', mx - 0.3, mx + 0.3, y0 + 0.45, y0 + 0.5, 0.8, 1.2); P.box('ch_steel', mx - 0.05, mx + 0.05, y0 + 0.5, y0 + 0.6, 0.76, 0.85)
        P.box('ch_steel', mx - 0.25, mx + 0.25, y0 + 0.2, y0 + 0.35, 0.76, 0.78)
        for i in range(3): P.box('ch_steel', x0 + 2.1, x0 + 2.5, y0 + 0.2, y0 + 0.5, 0.76 + i * 0.09, 0.78 + i * 0.09); P.box('paper', x0 + 2.12, x0 + 2.48, y0 + 0.22, y0 + 0.48, 0.78 + i * 0.09, 0.84 + i * 0.09)
        for i in range(4): P.box('ch_folder', x0 + 0.2, x0 + 0.55, y0 + 0.2, y0 + 0.5, 0.76 + i * 0.04, 0.79 + i * 0.04)
        chair(P, mx, y1 + 0.6, 'ch_fabric', 0.9, face=1); chair(P, mx + 0.3, y0 - 0.6, 'jo_seat', 0.8, face=-1)
    P.box('jo_carrel', ox - 0.05, ox + 0.05, oy + 0.9, oy + 1.8, 0.0, 1.5)
    P.box('aq_black', ox - 2.0, ox - 1.75, oy + 1.2, oy + 1.4, 0.76, 0.84); P.bar('aq_black', (ox - 1.9, oy + 1.3, 0.84), (ox - 1.6, oy + 0.7, 0.3), 0.006)


def files(P, ox, oy, rng): CH.files(P, ox, oy, rng)
def planters(P, ox, oy, rng): CH.planters(P, ox, oy, rng)


def barriers(P, ox, oy, rng):
    """QUEUE BARRIERS: belt stanchions in a switchback of three lanes, the belts' gaps at alternate ends, one post down with its belt on the
    floor, tape on the floor where the line began, tickets dropped"""
    for r, y in enumerate((oy + 0.3, oy + 1.4, oy + 2.5)):
        for k in range(7):
            x = ox - 3.6 + k * 1.2
            if r == 1 and k == 4: P.tube_x('ch_steel', x - 0.5, x + 0.45, y + 0.1, 0.04, 0.03, 8); continue      # one down
            P.drum('ch_steel', x, y, 0.0, 0.03, 0.17, 10); P.drum('ch_steel', x, y, 0.03, 0.97, 0.03, 8); P.drum('aq_black', x, y, 0.92, 0.97, 0.045, 8)
            gap = (r == 0 and k == 6) or (r == 1 and k == 0) or (r == 2 and k == 6)
            if k < 6 and not gap and not (r == 1 and k in (3, 4)): P.bar('jo_belt', (x, y, 0.92), (x + 1.2, y, 0.92), 0.025)
        if r == 1: P.bar('jo_belt', (ox + 0.0, y, 0.02), (ox + 1.4, y + 0.3, 0.02), 0.025)
    P.box('gar_yellow_tape', ox - 4.2, ox - 3.9, oy - 0.4, oy + 2.9, 0.0, 0.004)
    for _ in range(16): u, v = ox + rng.uniform(-3.6, 3.6), oy + rng.uniform(-0.4, 2.8); P.box('paper', u, u + 0.05, v, v + 0.03, 0.0, 0.004)


def chairs(P, ox, oy, rng):
    """WAITING CHAIRS: a bank of twenty joined plastic chairs a tile long on their beam (so cccc is one bank), facing the windows, their
    backs to him; a shell broken off its frame, a coat over one, a bag under another"""
    y0 = oy + 0.5; n = 20; sw = 12.0 / n
    P.box('ch_steel', ox - 6.0, ox + 6.0, y0 + 0.25, y0 + 0.33, 0.3, 0.36)
    for k in range(n):
        a = ox - 6.0 + k * sw; b = a + sw
        if k % 4 == 0: P.box('ch_steel', a + 0.02, a + 0.08, y0 + 0.2, y0 + 0.38, 0.0, 0.36); P.box('ch_steel', a - 0.1, a + 0.2, y0 + 0.05, y0 + 0.55, 0.0, 0.02)
        if k == 13: P.poly('jo_seat', [(a, y0 - 0.5), (b, y0 - 0.45), (b - 0.05, y0 - 0.05), (a - 0.05, y0 - 0.1)], 0.0, 0.05); continue   # the broken shell
        P.box('jo_seat', a + 0.03, b - 0.03, y0 + 0.08, y0 + 0.52, 0.42, 0.47)
        P.box('jo_seat', a + 0.03, b - 0.03, y0 + 0.0, y0 + 0.08, 0.45, 0.88)
    u = ox + 1.8; P.poly('ch_coat', [(u, y0 - 0.02), (u + 0.62, y0 - 0.02), (u + 0.6, y0 + 0.5), (u, y0 + 0.5)], 0.47, 0.52); P.box('ch_coat', u + 0.05, u + 0.55, y0 - 0.05, y0, 0.3, 0.88)
    for (u, m) in ((ox - 3.3, 'rubber'), (ox + 4.2, 'cp_pack_b')): P.box(m, u, u + 0.4, y0 + 0.15, y0 + 0.45, 0.0, 0.3)


def bins(P, ox, oy, rng):
    """BINS: three wheeled bins, lids up, and the black bags they overflowed into heaped round them, a cart of shredded paper"""
    for k, x in enumerate((ox - 2.6, ox - 1.6, ox - 0.6)):
        P.box(('jo_bin', 'bp_bin', 'jo_bin')[k], x - 0.35, x + 0.35, oy + 0.8, oy + 1.5, 0.0, 1.0)
        P.box('jo_bin', x - 0.37, x + 0.37, oy + 1.4, oy + 1.48, 1.0, 1.6)                                         # the lid, up
        for (u, v) in ((x - 0.25, oy + 1.4), (x + 0.25, oy + 1.4)): P.wheel('aq_black', u, v, 0.1, 0.1, 0.06, 8)
    for _ in range(9):
        cx, cy = ox + rng.uniform(-3.4, 1.2), oy + rng.uniform(0.1, 0.7); r = rng.uniform(0.25, 0.4)
        P.drum('jo_bag', cx, cy, 0.0, r * 1.1, r, 10, r * 0.4)
    x0 = ox + 0.8; P.box('jo_carrel', x0, x0 + 1.6, oy + 0.6, oy + 1.5, 0.15, 0.95)                             # the shred cart
    for (u, v) in ((x0 + 0.1, oy + 0.7), (x0 + 1.5, oy + 0.7), (x0 + 0.1, oy + 1.4), (x0 + 1.5, oy + 1.4)): P.drum('aq_black', u, v, 0.0, 0.15, 0.07, 8)
    P.drum('paper', x0 + 0.8, oy + 1.05, 0.95, 1.25, 0.5, 14, 0.2)
    for _ in range(20): u, v = ox + rng.uniform(0.6, 2.8), oy + rng.uniform(0.2, 1.8); P.box('paper', u, u + 0.12, v, v + 0.02, 0.0, 0.004)


def vending(P, ox, oy, rng):
    """A VENDING MACHINE: the snack machine's glass smashed and its coils emptied, the change machine beside it, the drinks machine pulled
    over on its face; the glass on the floor"""
    x, y0 = ox - 2.6, oy + 0.6                                                                                # the snacks, smashed
    P.box('cp_vend_b', x, x + 1.0, y0, y0 + 0.85, 0.0, 1.85); P.box('aq_black', x + 0.06, x + 0.72, y0 - 0.01, y0, 0.3, 1.75)
    for z in np.arange(0.45, 1.7, 0.25):
        P.box('cp_steel', x + 0.08, x + 0.7, y0 + 0.02, y0 + 0.3, z, z + 0.015)
        for j in range(4): P.bar('cp_coil', (x + 0.15 + j * 0.15, y0 + 0.05, z + 0.04), (x + 0.15 + j * 0.15, y0 + 0.28, z + 0.04), 0.012)
    P.box('aq_black', x + 0.76, x + 0.95, y0 - 0.01, y0, 1.0, 1.4)
    P.box('ch_steel', x + 1.05, x + 1.55, y0 + 0.2, y0 + 0.75, 0.0, 1.6); P.box('aq_black', x + 1.15, x + 1.45, y0 + 0.19, y0 + 0.2, 0.9, 1.2)   # the change machine
    P.box('cp_vend', ox + 0.0, ox + 1.85, oy + 0.3, oy + 1.15, 0.0, 0.85); P.box('aq_black', ox + 0.05, ox + 1.8, oy + 0.29, oy + 0.3, 0.1, 0.75)   # the drinks, on its face
    for _ in range(40): u, v = ox + rng.uniform(-2.8, -1.4), oy + rng.uniform(-0.3, 0.6); P.box('jo_shard', u, u + rng.uniform(0.02, 0.08), v, v + rng.uniform(0.02, 0.06), 0.0, 0.006)
    for _ in range(8): u, v = ox + rng.uniform(-1.4, 2.2), oy + rng.uniform(-0.4, 0.3); P.box(('cp_pack_b', 'bp_red')[rng.randint(2)], u, u + 0.12, v, v + 0.08, 0.0, 0.02)


def kiosk(P, ox, oy, rng):
    """THE TICKET KIOSK: three on their pedestals, the screens dark (one smashed), the ticket printers' slots, THE LAST TICKET STILL IN ONE;
    the NOW SERVING board on its stand behind them, dead; the A-frame sign, the first stanchions of the line, tickets on the floor (the first
    cut, two kiosks, painted 7.6% of a tile: a piece the table calls cover must paint a tenth to read as one on his phone)"""
    for k, x in enumerate((ox - 1.6, ox - 0.2, ox + 1.2)):
        y0 = oy + 0.8
        P.box('jo_kiosk', x - 0.35, x + 0.35, y0, y0 + 0.5, 0.0, 1.15); P.prism_x('jo_kiosk', x - 0.35, x + 0.35, [(y0, 1.15), (y0 + 0.5, 1.15), (y0 + 0.5, 1.55), (y0 + 0.1, 1.3)])
        P.prism_x('aq_black', x - 0.3, x + 0.3, [(y0 + 0.04, 1.32), (y0 + 0.46, 1.52), (y0 + 0.46, 1.53), (y0 + 0.04, 1.33)])
        P.box('aq_black', x - 0.12, x + 0.12, y0 - 0.01, y0, 0.95, 0.99)
        if k == 0: P.box('jo_ticket', x - 0.05, x + 0.05, y0 - 0.09, y0, 0.96, 0.975)                              # the last ticket
        if k == 2:
            for _ in range(12): u, v = x + rng.uniform(-0.4, 0.4), y0 - rng.uniform(0.05, 0.5); P.box('jo_shard', u, u + 0.04, v, v + 0.03, 0.0, 0.005)
    for xx in (ox - 1.0, ox + 0.6): P.box('ch_steel', xx - 0.04, xx + 0.04, oy + 1.8, oy + 1.88, 0.0, 2.3)        # NOW SERVING, on its stand
    P.box('aq_black', ox - 1.3, ox + 0.9, oy + 1.76, oy + 1.86, 1.75, 2.45); P.box('jo_led', ox - 1.2, ox + 0.8, oy + 1.75, oy + 1.76, 1.85, 2.35)
    P.prism_y('jo_placard', oy + 0.6, oy + 0.62, [(ox + 1.8, 0.0), (ox + 2.5, 0.0), (ox + 2.25, 1.0), (ox + 2.05, 1.0)])   # the A-frame
    P.prism_y('jo_placard', oy + 0.9, oy + 0.92, [(ox + 1.8, 0.0), (ox + 2.5, 0.0), (ox + 2.25, 1.0), (ox + 2.05, 1.0)])
    for k in range(4):
        x, y = ox - 2.6 + k * 1.2, oy - 0.2
        P.drum('ch_steel', x, y, 0.0, 0.03, 0.17, 10); P.drum('ch_steel', x, y, 0.03, 0.97, 0.03, 8)
        if k < 3: P.bar('jo_belt', (x, y, 0.92), (x + 1.2, y, 0.92), 0.025)
    for _ in range(14): u, v = ox + rng.uniform(-2.4, 2.0), oy + rng.uniform(-0.6, 1.6); P.box('jo_ticket', u, u + 0.05, v, v + 0.03, 0.0, 0.004)


def bedrolls(P, ox, oy, rng):
    """THE LINE THAT NEVER WENT HOME: three bedrolls on flattened cardboard along the wall of the line, a tarp, bags and a backpack, a
    camp stove and its pot, water jugs, a pair of shoes set side by side"""
    for k, (x, y, m) in enumerate(((ox - 4.6, oy + 0.4, 'jo_roll_a'), (ox - 1.6, oy + 0.6, 'jo_roll_b'), (ox + 1.4, oy + 0.3, 'jo_roll_c'))):
        P.box('card', x - 0.2, x + 2.4, y - 0.15, y + 1.0, 0.0, 0.012)
        P.tube_x(m, x, x + 2.0, y + 0.4, 0.15, 0.17, 12); P.tube_x(m, x + 0.03, x + 0.4, y + 0.4, 0.16, 0.19, 12)
        P.box('ch_coat', x + 1.9, x + 2.3, y + 0.15, y + 0.65, 0.0, 0.15)                                        # the pillow, a coat rolled
    P.poly('jo_tarp', [(ox - 4.8, oy + 1.4), (ox + 4.2, oy + 1.5), (ox + 4.1, oy + 2.4), (ox - 4.7, oy + 2.3)], 0.0, 0.02)
    for (u, v, s) in ((ox - 4.0, oy + 1.7, 0.4), (ox - 3.3, oy + 1.8, 0.35), (ox + 0.2, oy + 1.7, 0.45), (ox + 3.3, oy + 1.8, 0.4)):
        P.box(('rubber', 'cp_pack_b', 'jo_roll_b', 'rubber')[int(u) % 4], u, u + s, v, v + s * 0.7, 0.02, 0.02 + s * 0.9)
    x, y = ox - 1.0, oy + 2.0                                                                                # the stove, the pot
    P.box('ch_steel', x, x + 0.3, y, y + 0.3, 0.02, 0.12); P.drum('chrome', x + 0.15, y + 0.15, 0.12, 0.27, 0.13, 12)
    for k in range(3): P.box('jo_jug', ox + 1.2 + k * 0.28, ox + 1.45 + k * 0.28, oy + 2.0, oy + 2.25, 0.02, 0.32)
    for k in range(2): P.box('rubber', ox + 2.6 + k * 0.14, ox + 2.72 + k * 0.14, oy + 1.95, oy + 2.25, 0.02, 0.1)   # the shoes, side by side


def boards(P, ox, oy, rng):
    """THE JOB BOARDS a tile long (so BBBB is one run): cork panels on steel legs, the postings torn down to their pins and corners, a few
    still whole, the scraps on the floor under them"""
    y0, z0, z1 = oy + 0.9, 0.9, 2.2
    for k in range(5):
        a = ox - 6.0 + k * 2.4
        for x in (a + 0.08, a + 2.32): P.box('ch_steel', x - 0.04, x + 0.04, y0 - 0.04, y0 + 0.04, 0.0, z1 + 0.05); P.box('ch_steel', x - 0.04, x + 0.04, y0 - 0.35, y0 + 0.35, 0.0, 0.04)
        P.box('jo_frame', a + 0.04, a + 2.36, y0 - 0.03, y0 + 0.03, z0, z1); P.box('jo_cork', a + 0.08, a + 2.32, y0 - 0.035, y0 - 0.03, z0 + 0.04, z1 - 0.04)
    for i in range(36):
        u = ox - 5.85 + (i % 12) * 0.97 + rng.uniform(-0.05, 0.05); z = 1.0 + (i // 12) * 0.38 + rng.uniform(-0.03, 0.03)
        whole = rng.rand() < 0.2
        if whole: P.box('paper', u, u + 0.21, y0 - 0.04, y0 - 0.035, z, z + 0.29)
        else: P.box('paper', u, u + 0.06 + 0.05 * rng.rand(), y0 - 0.04, y0 - 0.035, z + 0.22, z + 0.29)        # a torn corner
        P.box('jo_pin', u + 0.08, u + 0.11, y0 - 0.06, y0 - 0.04, z + 0.25, z + 0.28)
    for _ in range(30): u, v = ox + rng.uniform(-5.8, 5.6), oy + rng.uniform(0.0, 0.8); P.box('paper', u, u + rng.uniform(0.06, 0.2), v, v + rng.uniform(0.04, 0.25), 0.0, 0.004)


def terminals(P, ox, oy, rng):
    """JOB-SEARCH TERMINALS: four carrels a tile long (so uu is one row), their partitions, the boxy monitors dark, keyboards and the chairs,
    ONE SCREEN STILL LIT on a search nobody finished"""
    y0, y1 = oy + 0.8, oy + 1.6
    for k in range(4):
        a = ox - 6.0 + k * 3.0; b = a + 3.0
        P.box('jo_desk', a + 0.05, b - 0.05, y0, y1, 0.72, 0.76)
        for x in (a + 0.02, b - 0.07): P.box('jo_carrel', x, x + 0.05, y0, y1, 0.0, 1.35)
        P.box('jo_carrel', a + 0.05, b - 0.05, y1 - 0.05, y1, 0.0, 1.35)
        mx = a + 1.5; P.box('jo_crt', mx - 0.25, mx + 0.25, y0 + 0.35, y1 - 0.1, 0.76, 1.2)
        P.box('bt_screen' if k == 2 else 'aq_black', mx - 0.2, mx + 0.2, y0 + 0.34, y0 + 0.35, 0.82, 1.14)
        P.box('ch_steel', mx - 0.25, mx + 0.25, y0 + 0.08, y0 + 0.25, 0.76, 0.78)
        if k != 1: chair(P, mx, y0 - 0.45, 'jo_seat', 0.85, face=-1)
    P.poly('jo_seat', [(ox - 3.6, oy - 0.3), (ox - 3.0, oy - 0.25), (ox - 3.05, oy + 0.2), (ox - 3.65, oy + 0.15)], 0.0, 0.08)   # the one knocked over


def printers(P, ox, oy, rng):
    """A PRINTER STATION: the big copier-printer, its trays out, a jam's sheets spilled; a table of paper reams with a small printer on it,
    the supply cabinet's doors open on its empty shelves, a box of empty cartridges, the recycling box (the first cut painted 8.2%)"""
    x0, y0 = ox - 2.8, oy + 0.6
    P.box('jo_printer', x0, x0 + 1.4, y0, y0 + 0.75, 0.0, 1.15); P.box('jo_printer', x0 + 0.1, x0 + 1.3, y0 + 0.05, y0 + 0.7, 1.15, 1.35)
    for z in (0.25, 0.5, 0.75): P.box('ch_steel', x0 + 0.05, x0 + 1.35, y0 - 0.01, y0, z, z + 0.03)
    P.box('ch_steel', x0 + 0.1, x0 + 1.3, y0 - 0.45, y0, 0.5, 0.55); P.box('aq_black', x0 + 0.95, x0 + 1.25, y0 + 0.1, y0 + 0.3, 1.35, 1.38)
    for _ in range(18): u, v = x0 + rng.uniform(-0.6, 1.8), oy + rng.uniform(-0.4, 0.5); P.box('paper', u, u + 0.21, v, v + 0.3, 0.0, 0.004)
    tx = ox - 0.8; P.box('jo_table', tx, tx + 1.8, oy + 0.8, oy + 1.55, 0.72, 0.76)
    for (u, v) in ((tx + 0.05, oy + 0.85), (tx + 1.7, oy + 0.85), (tx + 0.05, oy + 1.45), (tx + 1.7, oy + 1.45)): P.box('ch_steel', u, u + 0.04, v, v + 0.04, 0.0, 0.72)
    for k in range(6): P.box('paper', tx + 0.1 + (k % 3) * 0.55, tx + 0.4 + (k % 3) * 0.55, oy + 0.9 + (k // 3) * 0.3, oy + 1.12 + (k // 3) * 0.3, 0.76, 0.86 + 0.04 * k)
    P.box('jo_printer', tx + 1.0, tx + 1.6, oy + 1.0, oy + 1.45, 0.76, 1.05); P.box('aq_black', tx + 1.05, tx + 1.55, oy + 0.99, oy + 1.0, 0.85, 0.9)
    cx0 = ox + 1.2; P.box('jo_carrel', cx0, cx0 + 1.0, oy + 1.6, oy + 2.1, 0.0, 1.9)                              # the supply cabinet, open, empty
    for z in (0.45, 0.9, 1.35): P.box('ch_steel', cx0 + 0.05, cx0 + 0.95, oy + 1.62, oy + 2.05, z, z + 0.02)
    P.box('paper', cx0 + 0.1, cx0 + 0.4, oy + 1.65, oy + 1.95, 0.92, 1.0)
    for (u, a) in ((cx0, -1), (cx0 + 1.0, 1)): P.box('jo_carrel', min(u, u + a * 0.5), max(u, u + a * 0.5), oy + 1.55, oy + 1.6, 0.05, 1.85)
    P.box('card', ox + 1.4, ox + 2.0, oy + 0.7, oy + 1.2, 0.0, 0.4); P.box('aq_black', ox + 1.45, ox + 1.95, oy + 0.75, oy + 1.15, 0.4, 0.41)
    P.box('jo_bin', ox + 2.2, ox + 2.8, oy + 0.7, oy + 1.2, 0.0, 0.7)


def tables(P, ox, oy, rng):
    """FOLDING TABLES for the workshop: two end to end, their folding chairs round them (two folded against the table), the flyers, the
    coffee urn and its cups"""
    for k in range(2):
        a = ox - 3.7 + k * 3.7; y0, y1 = oy + 1.0, oy + 1.76
        P.box('jo_table', a, a + 3.6, y0, y1, 0.7, 0.74)
        for (u, v) in ((a + 0.2, y0 + 0.1), (a + 3.4, y0 + 0.1), (a + 0.2, y1 - 0.1), (a + 3.4, y1 - 0.1)): P.bar('ch_steel', (u, v, 0.0), (u, v, 0.7), 0.02)
        for j in range(3):
            cx = a + 0.6 + j * 1.2
            for (cy, face) in ((y0 - 0.45, -1), (y1 + 0.45, 1)):
                if (k + j) % 3 == 2 and face < 0: P.box('jo_chairf', cx - 0.22, cx + 0.22, y0 - 0.12, y0 - 0.06, 0.05, 0.85); continue   # folded, leant on the table
                P.box('jo_chairf', cx - 0.22, cx + 0.22, cy - 0.2, cy + 0.2, 0.43, 0.46)
                yb = cy + 0.18 if face < 0 else cy - 0.22; P.box('jo_chairf', cx - 0.22, cx + 0.22, yb, yb + 0.04, 0.46, 0.85)
                for (u, v) in ((cx - 0.2, cy - 0.18), (cx + 0.2, cy - 0.18), (cx - 0.2, cy + 0.18), (cx + 0.2, cy + 0.18)): P.bar('ch_steel', (u, v, 0.0), (u, v, 0.43), 0.012)
        for i in range(5): u = a + 0.3 + i * 0.65; P.box('paper', u, u + 0.21, y0 + 0.2, y0 + 0.5, 0.74, 0.745)
    P.drum('jo_urn', ox + 2.9, oy + 1.4, 0.74, 1.2, 0.17, 14); P.drum('aq_black', ox + 2.9, oy + 1.4, 1.2, 1.24, 0.12, 14)
    for i in range(6): P.drum('bp_cup', ox + 2.4 + (i % 3) * 0.12, oy + 1.15 + (i // 3) * 0.12, 0.74, 0.86, 0.04, 8)


def wall_ew(P, ox, oy, rng):
    """the office's painted block a tile long: its coursing, a chair rail scuffed by the chairs, a strip of notices torn down, stains"""
    P.box('jo_block', ox - 6.0, ox + 6.0, oy, oy + 0.25, 0.0, WALL_H)
    for z in np.arange(0.2, WALL_H, 0.2): P.box('jo_block_d', ox - 6.0, ox + 6.0, oy - 0.004, oy, z - 0.006, z + 0.006)
    for z in np.arange(0.0, WALL_H, 0.2):
        off = 0.2 if int(round(z / 0.2)) % 2 else 0.0
        for x in np.arange(ox - 6.0 + off + 0.4, ox + 6.0, 0.4): P.box('jo_block_d', x - 0.006, x + 0.006, oy - 0.004, oy, z, min(z + 0.2, WALL_H))
    P.box('jo_rail', ox - 6.0, ox + 6.0, oy - 0.03, oy, 0.85, 0.95)
    for _ in range(7): u = ox + rng.uniform(-5.6, 5.4); P.box('paper', u, u + rng.uniform(0.05, 0.21), oy - 0.008, oy - 0.004, 1.5 + rng.uniform(0, 0.4), 1.65 + rng.uniform(0, 0.4))
    P.box('pd_cap', ox - 6.0, ox + 6.0, oy - 0.02, oy + 0.27, WALL_H, WALL_H + 0.05)
    for _ in range(6): u, z = ox + rng.uniform(-5.8, 5.6), rng.uniform(0.1, 2.6); P.box('stain', u, u + rng.uniform(0.2, 0.7), oy - 0.006, oy - 0.004, z, z + rng.uniform(0.05, 0.3))


def wall_ns(P, ox, oy, rng):
    P.box('jo_block', ox - 0.13, ox + 0.13, oy, oy + 12.0, 0.0, WALL_H); P.box('pd_cap', ox - 0.15, ox + 0.15, oy, oy + 12.0, WALL_H, WALL_H + 0.05)


CLAIMS_F = dict(glass=glass, chairs=chairs, counter=counter, desks=desks, files=files, barriers=barriers, kiosk=kiosk, bedrolls=bedrolls, wall_ew=wall_ew, wall_ns=wall_ns)
ROOM_F = dict(boards=boards, terminals=terminals, printers=printers, vending=vending, tables=tables, bins=bins, planters=planters)


def jo_claims_parts(P, rng):
    for k, f in CLAIMS_F.items(): f(P, *CLAIMS_AT[k], rng)


def jo_room_parts(P, rng):
    for k, f in ROOM_F.items(): f(P, *ROOM_AT[k], rng)


def jo_mats(bpy, NF, F, M, which):
    if which not in ('jo_claims', 'jo_room', 'tun_pieces'): return
    if which in ('jo_claims', 'jo_room'): HG.hg_mats(bpy, NF, F, M, 'hg_jet')
    m = lambda n, role, step, mul: NF.material(bpy, n, role, step, mul)
    M.update(jo_placard=m('in_jo_placard', 'clay_bone', 4, 0.86), jo_led=m('in_jo_led_dead', 'rubber', 1, 1.0), jo_desk=m('in_jo_desk_laminate', 'tape_masking', 2, 0.92),
             jo_seat=m('in_jo_chair_blue', 'clay_teal', 1, 1.0), jo_belt=m('in_jo_belt', 'clay_teal', 0, 1.0), gar_yellow_tape=m('in_jo_floor_tape', 'clay_mustard', 3, 0.92),
             jo_bin=m('in_jo_bin_grey', 'tape_grey', 2, 0.95), jo_bag=m('in_jo_bag_black', 'rubber', 1, 1.0), jo_shard=m('in_jo_glass_shard', 'glass_eye', 2, 1.0),
             jo_kiosk=m('in_jo_kiosk', 'tape_grey', 3, 0.9), jo_ticket=m('in_jo_ticket_last', 'clay_bone', 4, 0.84), jo_roll_a=m('in_jo_roll_olive', 'metal_painted', 2, 0.95),
             jo_roll_b=m('in_jo_roll_red', 'clay_rust', 2, 0.95), jo_roll_c=m('in_jo_roll_blue', 'clay_teal', 2, 0.95), jo_tarp=m('in_jo_tarp', 'clay_teal', 3, 0.9),
             jo_jug=m('in_jo_jug', 'glass_eye', 1, 1.0), jo_frame=m('in_jo_board_frame', 'chrome', 1, 1.0), jo_cork=m('in_jo_cork', 'clay_mustard', 1, 1.0),
             jo_pin=m('in_jo_pin', 'clay_rust', 3, 0.92), jo_carrel=m('in_jo_carrel', 'tape_grey', 2, 0.94), jo_crt=m('in_jo_crt', 'clay_bone', 2, 0.95),
             jo_printer=m('in_jo_printer', 'clay_bone', 3, 0.9), jo_table=m('in_jo_folding_table', 'clay_bone', 3, 0.9), jo_chairf=m('in_jo_folding_chair', 'tape_grey', 1, 1.0),
             jo_urn=m('in_jo_urn', 'chrome', 2, 0.95), jo_block=m('in_jo_block_paint', 'clay_bone', 2, 0.95), jo_block_d=m('in_jo_block_joint', 'tape_grey', 1, 1.0),
             jo_rail=m('in_jo_chair_rail', 'clay_teal', 1, 1.0), jo_sign=m('in_jo_sign_dead', 'rubber', 2, 1.0))


TG.PARTS['jo_claims'] = jo_claims_parts
TG.PARTS['jo_room'] = jo_room_parts
TG.MAT_HOOKS.append(jo_mats)


# ---- the ceiling: the campus's drop ceiling, and a NOW SERVING sign hanging dead in every bay ---------------------------------------
def now_serving(P, c, r):
    at = TG.at; xa = c * TMT + 6.0; _, yp = at(c, r, 6.0, 6.0, 0.7)
    for dx in (-0.5, 0.5): P.bar('chrome', (xa + dx, yp + 1.0, 0.02), (xa + dx, yp, 0.7), 0.01)
    P.box('jo_sign', xa - 0.7, xa + 0.7, yp - 0.1, yp + 0.1, 0.7, 1.05); P.box('aq_black', xa - 0.62, xa + 0.62, yp - 0.11, yp - 0.1, 0.75, 1.0)


def ceil_jobsoffice(P, rng): CP.ceil_campus(P, rng, extra=now_serving)


TG.CEILINGS['jobsoffice'] = (ceil_jobsoffice, 'jobsoffice/jobsoffice_ceiling.webp', "the office's drop ceiling from under it: the acoustic tiles in their grid, a few fallen through to the dark and others stained, a dead troffer pair and a NOW SERVING sign hanging dead in every bay")
TG.CEIL_DATA['jobsoffice'] = 'jobsoffice/jobsoffice.json'

# ---- the cut (the inside kit's) --------------------------------------------------------------------------------------------------
KIND = dict(glass='COVER', counter='LOW_COVER', desks='COVER', files='COVER', barriers='LOW_COVER', chairs='LOW_COVER', bins='LOW_COVER', vending='COVER',
            planters='COVER', kiosk='COVER', bedrolls='LOW_COVER', boards='WALL', terminals='COVER', printers='LOW_COVER', tables='COVER', wall_ew='WALL', wall_ns='WALL')
HM = dict(glass=2.46, counter=2.75, desks=1.5, files=1.35, barriers=0.97, chairs=0.9, bins=1.6, vending=1.85, planters=2.6, kiosk=1.55, bedrolls=0.4,
          boards=2.25, terminals=1.35, printers=1.4, tables=0.9, wall_ew=WALL_H + 0.05, wall_ns=WALL_H + 0.05)
NAME = dict(glass='A CLAIMS WINDOW', counter='THE COUNTER', desks="CASEWORKERS' DESKS", files='FILE CABINETS', barriers='QUEUE BARRIERS', chairs='WAITING CHAIRS',
            bins='BINS', vending='A VENDING MACHINE', planters='A PLANTER', kiosk='THE TICKET KIOSK', bedrolls='BEDROLLS', boards='THE JOB BOARDS',
            terminals='JOB-SEARCH TERMINALS', printers='A PRINTER STATION', tables='FOLDING TABLES', wall_ew="THE OFFICE'S WALL", wall_ns="THE OFFICE'S WALL")
BOX = dict(glass=(-6.0, 6.01, -0.1, 2.1 + 2.5 * 1.45), counter=(-6.0, 6.01, -0.8, 1.2 + 2.8 * 1.45), desks=(-3.3, 3.3, -0.6, 2.6 + 1.5 * 1.45),
           files=(-3.6, 2.6, -0.9, 2.8 + 1.4 * 1.45), barriers=(-4.3, 4.0, -0.5, 2.7 + 1.0 * 1.45), chairs=(-6.0, 6.01, -0.2, 1.1 + 0.95 * 1.45),
           bins=(-3.7, 3.0, -0.2, 1.6 + 1.65 * 1.45), vending=(-2.9, 2.3, -0.5, 1.5 + 1.9 * 1.45), planters=(-3.4, 3.4, -0.6, 2.5 + 2.7 * 1.45),
           kiosk=(-2.8, 2.7, -0.7, 1.9 + 2.5 * 1.45), bedrolls=(-5.0, 4.4, -0.3, 2.5 + 0.45 * 1.45), boards=(-6.0, 6.01, -0.1, 1.3 + 2.3 * 1.45),
           terminals=(-6.0, 6.01, -0.6, 1.7 + 1.4 * 1.45), printers=(-3.5, 2.9, -0.5, 2.2 + 1.95 * 1.45), tables=(-3.8, 3.8, 0.2, 2.3 + 0.9 * 1.45),
           wall_ew=(-6.0, 6.01, -0.3, 0.4 + (WALL_H + 0.1) * 1.45), wall_ns=(-0.6, 0.6, -0.05, 12.1 + (WALL_H + 0.1) * 1.45))
SHADOW = dict(wall_ns=0.5, glass=0.6, boards=0.6)

K = KIT.make(TG, kit='jobsoffice', prefix='jo_', floor_render='jo_ground', floor_lists=[('floor', ROWS), ('ring', ROWS)], calm_shadow=True,
             scenes=[('jo_claims', CLAIMS_AT), ('jo_room', ROOM_AT)], box=BOX, kind=KIND, hm=HM, name=NAME, shadow=SHADOW, date='12_06', lane_tag='COOK9',
             lane="cook 9 (COOK FIVE's list, after COOK EIGHT)", version='cook9-jobsoffice-art-12-06',
             art_for="COMBAT FOUR's jobs office (slices/fight_ground/jobsoffice/jobsoffice.json): the names its handoff asked for, the garage's format. floor.floor and floor.ring are the public floor's grey vinyl (the line's path worn dull, gum, heel scuffs, a coffee ring, the 2020 stickers six feet apart still on it, worn to their edges, the tickets dropped), every mark inside its tile; laid from twenty of the sheet's cells.",
             how_it_lays={'the claims hall': "jo_glass is a claims window's glass a tile long and jo_counter the counter between them on the same line, so kGGGk is one counter; jo_chairs a bank of twenty a tile long, so cccc is one bank; the last ticket still in the kiosk.",
                          'the resource room': "jo_boards is the job boards a tile long, so BBBB is one run; jo_terminals four carrels a tile long, so uu is one row, one screen still lit; jo_tables two folding tables, so TT is one long table."},
             sheet_name='THE_JOBS_OFFICE', card_id='cook9-the-jobs-office-12-6', heading='THE JOBS OFFICE, BEFORE AND NOW',
             sub='on his phone, 390 x 844, as the fight opens in the claims hall: before (every piece a stand-in), now, and now with the ceiling at his 10%',
             off_label='NOW, THE CEILING OFF', meets_label='NOW, AS HE MEETS IT: THE CEILING AT 10%', close_title='CLOSE IN, AND THE RESOURCE ROOM',
             close_sub='the windows and the chairs; the line that never went home; the resource room: the job boards, the terminals, the tables',
             closes=[('THE WINDOWS', 'windows'), ('THE LINE', 'line')], other=('THE RESOURCE ROOM', 'room'), pieces_title='THE PIECES AT THEIR OWN PIXELS',
             pieces_sub='the windows, the counter, the chairs, the job boards, the terminals; desks, files, barriers, the kiosks, bedrolls, bins, vending, printers, tables',
             rows=[(('glass', 'counter'), 170), (('chairs', 'boards'), 150), (('terminals', 'desks', 'files'), 150), (('barriers', 'kiosk', 'bedrolls', 'vending'), 130),
                   (('bins', 'printers', 'tables', 'planters', 'wall_ew'), 120)],
             floor_title="THE PUBLIC FLOOR AND THE CEILING AT FULL STRENGTH", floor_sub='the vinyl, the line\'s path, the 2020 stickers; the drop ceiling, the dead NOW SERVING signs')


def cut(): KIT.cut(K)


def sheet(before_dir, page_dir): KIT.sheet(K, before_dir, page_dir)


if __name__ == '__main__':
    a = sys.argv[1:]
    if a and a[0] == 'render':
        for n in [x for x in a[1:] if not x.startswith('--')]:
            fn = TG.scene_ground(n, '--quick' in a) if n == 'jo_ground' else TG.scene_pieces(n, '--quick' in a) if n in ('jo_claims', 'jo_room') else TG.scene_ceiling('jobsoffice', '--quick' in a)
            print('  rendered', n, fn, flush=True)
    elif a and a[0] == 'cut': cut()
    elif a and a[0] == 'sheet': sheet(a[1], a[2])
    else: print(__doc__)
