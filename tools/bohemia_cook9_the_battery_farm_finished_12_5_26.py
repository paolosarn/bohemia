#!/usr/bin/env python3
"""BOHEMIA -- COOK NINE [the battery farm, finished] (12/5/26; COMBAT FOUR's battery farm, the eleventh of the 27 stand-in insides; COOK
EIGHT's NEXT (3), handoffs/COOK_FIVE.md; VAMILY rule 480(b): finished art where a stand-in still stands; rule 482; rule 495(b): this tool
says only what is its own, the cut and the sheet are the inside kit's; rule 512: every picture inside the site's budget; rules 461, 441,
416, 451(a); rule 510(g): more science and salvaged tech in what is drawn, inside the analog horror law).

COMBAT FOUR's battery farm (THE BATTERY FARM, slices/fight_ground/battery/battery.json, laid by slices/bohemia_big_inside.js; the map seats it
beside the solar field: 'solar without storage dies every night'): its battery hall (racks of cells in long rows, the cooling units, the
inverter skids, control cabinets, the modules the crews pulled, coolant drums) or its control house (switchgear lineups, the operators' desks,
the transformer bays). All 11 of its pieces were stand-ins (the casino's screens, a container, the garage's booth and core, bales, rubble, a
tunnel wall, a dozer, the casino's bar) on the mall's floor, and its ceiling was drawn by the page. These are the pictures under its names,
through the master rig, ON this lane's ballpark tool:

  THE FLOOR        battery_floor_0.webp (floor.floor, floor.ring): the hall's sealed concrete, grey epoxy worn to the slab where the crews
                   walked, a yellow keep-clear box painted inside every tile, the tide lines where the sprinklers' water stood and dried,
                   and the black scorch of a cell that burned, every mark inside its tile. Laid from twenty cells.
  THE PIECES       bt_racks (two runs of battery racks back to back a tile long, eight shelves of modules, gaps where the crews pulled
                   them, one bay burned black up its face; ONE AMBER LIGHT still on in a run of dead ones: 'some still holding the night's
                   charge'; so a run of R is one long row), bt_cooling (a cooling unit a tile long and as big as a truck: louvred sides,
                   four fan shrouds on its roof, its pipes down to the floor, the ladder), bt_inverter (an inverter skid: three steel
                   cabinets on a skid, their vents, the conduit), bt_cabinets (control cabinets, their doors hanging, the breakers
                   thrown), bt_modules (battery modules pulled and stacked on pallets, the crews' last job, a pallet jack), bt_drums
                   (coolant drums, two on their sides, the glycol dried in a stain), bt_switchgear (a switchgear lineup a tile long: the
                   metal-clad sections, breaker doors, handles, the mimic bus painted across them; so SSSS is one lineup), bt_transformer
                   (a transformer in its bay: the tank, the radiator fins down both sides, the bushings, the conservator on its frame,
                   its oil on the pad), bt_desk (the operators' desk: a console of dead screens, ONE SCREEN STILL LIT AMBER, the chairs,
                   one tipped), bt_wall_ew/_ns (the hall's tilt-up concrete, its panel joints, a hazard band, the conduit run along it).
  THE CEILING      battery_ceiling.webp (rule 451(a), 'joist'): the truck stop's steel roof, and under it the hall's ladder cable trays
                   east to west and the sprinkler main with its heads, in every bay.

  /tmp/v/bin/python tools/bohemia_cook9_the_battery_farm_finished_12_5_26.py render bt_floor | bt_hall | bt_control | ceil_battery
  python3 tools/bohemia_cook9_the_battery_farm_finished_12_5_26.py cut | sheet <before_dir> <page_dir>

REFERENCE CHECK: a grid battery storage hall (racks of lithium-ion modules in long rows about 2.4 m high, each module a handled steel case
with a status light; liquid-cooled halls fed by chiller units with fans on their roofs and insulated pipe headers; inverter (power
conversion) skids of steel cabinets; control cabinets of breakers; the crews pull modules onto pallets; coolant is water and glycol in drums)
and its control house (metal-clad switchgear in lineups of sections about 0.9 m wide and 2.3 m high, breaker doors and racking handles, the
mimic bus painted across the fronts; operators' consoles; oil-filled transformers with radiator fins, porcelain bushings and a conservator
tank). A battery fire is fought with water: the sprinklers' water stands on the floor after, and dries in tide lines. No company marks.
The twins: this lane's ballpark (the stand's shutters, the store's shelving), arsenal (the racks, the drums) and the garage's floor paint.
ANALOG HORROR: one amber light still on in a rack of dead ones, the night's charge nobody spent; one operator's screen still lit amber over a
tipped chair; the tide lines of the water that put the fire out, and the black where it did not.
No reference game.
"""
import os, sys, json, math, re
import numpy as np
from PIL import Image

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'tools'))
import bohemia_cook7_inside_kit as KIT                            # the cut, the sheet, the ceiling's hand-off, once (rule 495(b))
import bohemia_cook7_the_ballpark_finished_12_1_26 as BP          # the ballpark (and the chain under it: arsenal, aquarium, boneyard, ...)

AR = BP.AR; TS = BP.TS; TG = BP.TG; FW = BP.FW; HS = BP.HS
W, H, PPM, PYM, SIDE, TMT, TW, TH = TG.W, TG.H, TG.PPM, TG.PYM, TG.SIDE, TG.TM, TG.TW, TG.TH
tile_xy = HS.tile_xy
ROWS = BP.ROWS                                                    # twenty cells (the aquarium's measure)


# ---- the ground: the hall's sealed concrete, the keep-clear boxes, the tide lines, the scorch -------------------------------------
def plan_bt_floor(ID, seed=397):
    xm, ty, lx, ly, col, row = TG.tgrid(); rng = np.random.RandomState(seed)
    gid = np.full((H, W), ID['hall_slab'], np.uint8)
    w = TG.win(lx, ly, 0.5, 1.5)
    dust = TG.mixn(FW.vnoise((H, W), 2.0 * PPM, rng), TG.pnoise(rng, 2.0), w)
    dark = 0.14 + np.clip((0.5 - dust) / 0.3, 0, 1) * 0.07; pale = np.zeros((H, W), np.float32)
    # THE KEEP-CLEAR BOX: a yellow line painted 1.6 m inside every tile's edge, worn through where the crews' carts turned
    m0, m1, lw = 1.6, TMT - 1.6, 0.09
    on_x = ((np.abs(lx - m0) < lw) | (np.abs(lx - m1) < lw)) & (ly > m0 - lw) & (ly < m1 + lw)
    on_y = ((np.abs(ly - m0) < lw) | (np.abs(ly - m1) < lw)) & (lx > m0 - lw) & (lx < m1 + lw)
    worn = FW.vnoise((H, W), 0.6 * PPM, rng)
    gid[(on_x | on_y) & (worn > 0.32)] = ID['gar_yellow']
    for r in range(5):
        for c in range(5):
            sy, sx = tile_xy(r, c); X, Y = lx[sy, sx], ly[sy, sx]; D, Pl = dark[sy, sx], pale[sy, sx]
            Wn = TG.win(X, Y, 0.9, 1.2); nn = FW.vnoise(X.shape, 0.7 * PPM, rng)
            ax = rng.uniform(3.5, 8.5)                                                                     # the crews' path, north to south
            D[:] += np.clip(1 - np.abs(X - ax) / 1.1, 0, 1) * Wn * (0.05 + 0.04 * nn)
            for _ in range(rng.randint(1, 3)):                                                             # THE TIDE LINES: water stood and dried
                cx, cy = rng.uniform(3.5, 8.5), rng.uniform(3.5, 8.5); rr = rng.uniform(1.0, 2.6)
                d0 = np.hypot((X - cx) * 0.9, Y - cy) * (0.82 + 0.36 * nn)
                for k, f in enumerate((1.0, 0.84, 0.7)):
                    Pl[:] = np.maximum(Pl, np.clip(1 - np.abs(d0 - rr * f) / 0.05, 0, 1) * (0.42 - 0.1 * k) * Wn)
                D[:] = np.maximum(D, np.clip((rr * 0.7 - d0) / 0.4, 0, 1) * 0.08 * Wn)
            if rng.rand() < 0.45:                                                                          # THE SCORCH: a cell that burned
                cx, cy = rng.uniform(4.0, 8.0), rng.uniform(4.0, 8.0); rr = rng.uniform(0.9, 1.7)
                d0 = np.hypot(X - cx, (Y - cy) * 1.15) * (0.7 + 0.6 * nn)
                D[:] = np.maximum(D, np.clip((rr - d0) / (0.6 * rr), 0, 1) * 0.86 * Wn)
                Pl[:] = np.maximum(Pl, np.clip(1 - np.abs(d0 - rr * 1.12) / 0.12, 0, 1) * 0.3 * Wn)      # the ash ring
            for _ in range(rng.randint(2, 5)):                                                             # drag marks where a module was hauled
                x0, y0 = rng.uniform(2.5, 9.5), rng.uniform(2.5, 9.5); a = rng.uniform(0, 3.14); L = rng.uniform(0.8, 2.2)
                D[TS.seg_d(X, Y, x0, y0, x0 + L * math.cos(a), y0 + L * math.sin(a)) < 0.03] = 0.4
    return gid, np.clip(dark, 0, 1), np.clip(pale, 0, 1)


TG.PLANS['bt_floor'] = plan_bt_floor


def bt_floor_things(bpy, NF, M, rng):
    inside = lambda r_: (12.0 * r_.randint(5) + r_.uniform(1.4, 10.6), 12.0 * r_.randint(5) + r_.uniform(1.4, 10.6))   # (inside a tile)
    out = FW.debris(bpy, NF, {'rubber': M['rubber'], 'card': M['card'], 'paper': M['paper']}, rng, inside, 60)
    bits = []                                                                                              # cable offcuts and lugs the crews dropped
    for _ in range(140):
        x, y = inside(rng); bits.append((x, y, 0.0, rng.uniform(0.05, 0.3), 0.02, 0.02, rng.uniform(0, 6.3), 0.0))
    mat = NF.material(bpy, 'in_cable_offcut', 'rubber', 2, 1.0)
    o = NF.instances(bpy, 'offcuts', (NF.CUBE_V, NF.CUBE_F), bits, mat, 0.2, rng)
    return out + ([o] if o is not None else [])


TG.GARAGE_THINGS['bt_floor'] = bt_floor_things

# ---- the pieces ------------------------------------------------------------------------------------------------------------
HALL_AT = dict(racks=(8.0, 46.0), cooling=(24.0, 46.0), inverter=(40.0, 46.0), cabinets=(7.0, 26.0), modules=(19.0, 26.0), drums=(31.0, 26.0),
               wall_ew=(10.0, 8.0), wall_ns=(57.5, 6.0))
CTRL_AT = dict(switchgear=(8.0, 46.0), transformer=(24.0, 45.0), desk=(40.0, 46.0))
WALL_H = 3.6


def module(P, x, y, z, rng, lit=False, gone=False, burnt=False):
    """one battery module on its shelf: a handled steel case 1.08 m wide, its front plate, its handle, its status light"""
    if gone:
        P.box('aq_black', x + 0.02, x + 1.06, y + 0.02, y + 0.06, z + 0.02, z + 0.24); return
    m = 'bt_soot' if burnt else ('bt_module' if rng.rand() < 0.8 else 'bt_module_b')
    P.box(m, x + 0.02, x + 1.06, y, y + 0.7, z, z + 0.24)
    P.box('bt_soot' if burnt else 'bt_face', x + 0.04, x + 1.04, y - 0.01, y, z + 0.02, z + 0.22)
    P.box('chrome' if not burnt else 'bt_soot', x + 0.42, x + 0.66, y - 0.05, y - 0.01, z + 0.15, z + 0.18)
    P.box('bt_led' if lit else 'bt_led_dead', x + 0.86, x + 0.94, y - 0.02, y - 0.01, z + 0.08, z + 0.13)


def rack_run(P, x0, x1, y0, face, rng, burnt_bay=None, lit_at=None):
    """one run of battery racks 2.4 m high facing 'face' (-1 south, +1 north): steel uprights every 1.2 m, eight shelves of modules, the
    crews' gaps, the burned bay black up its face, one amber light still on"""
    d = 0.75; ya, yb = y0, y0 + d; fy = ya if face < 0 else yb
    P.box('bt_frame', x0, x1, ya, yb, 0.0, 0.1)
    P.box('bt_frame', x0, x1, ya, yb, 2.36, 2.44)
    nb = int(round((x1 - x0) / 1.2))
    for b in range(nb + 1):
        x = x0 + b * 1.2; P.box('bt_frame', max(x0, x - 0.04), min(x1, x + 0.04), ya, yb, 0.0, 2.44)
    for b in range(nb):
        x = x0 + b * 1.2 + 0.04
        for s in range(8):
            z = 0.12 + s * 0.28
            module(P, x, (fy + 0.02) if face < 0 else (fy - 0.72), z, rng, lit=(lit_at == (b, s)), gone=rng.rand() < 0.12, burnt=(b == burnt_bay))
    if burnt_bay is not None:                                                                               # the soot up the face and over the top
        x = x0 + burnt_bay * 1.2
        P.box('bt_soot', x - 0.3, x + 1.5, ya - 0.02 if face < 0 else yb, ya if face < 0 else yb + 0.02, 0.6, 2.44)
        P.box('bt_soot', x - 0.5, x + 1.7, ya, yb, 2.44, 2.46)
    P.box('bt_tray', x0, x1, ya + 0.15, ya + 0.6, 2.52, 2.56)                                                # the ladder tray on top
    for x in np.arange(x0 + 0.15, x1, 0.3): P.box('bt_tray', x, x + 0.03, ya + 0.15, ya + 0.6, 2.56, 2.6)
    for x in np.arange(x0 + 0.6, x1, 2.4): P.bar('bt_cable', (x, ya + 0.38, 2.56), (x + 0.1, ya + 0.38, 2.3), 0.025)


def racks(P, ox, oy, rng):
    """battery racks a tile long: two runs back to back (a run of R is one long row of racks), one bay burned, one light still amber"""
    rack_run(P, ox - 6.0, ox + 6.0, oy + 0.3, -1, rng, burnt_bay=7, lit_at=(3, 5))
    rack_run(P, ox - 6.0, ox + 6.0, oy + 1.1, 1, rng)
    for _ in range(4): u = ox + rng.uniform(-5.4, 5.2); P.box('bt_module', u, u + 1.04, oy - 0.6, oy - 0.0, 0.0, 0.24)   # modules left on the floor


def cooling(P, ox, oy, rng):
    """a cooling unit a tile long, as big as a truck: its casing, louvred sides, four fan shrouds on its roof with their grilles, the pipe
    header down to the floor, the service ladder, the plinth"""
    x0, x1, y0, y1, h = ox - 5.4, ox + 5.4, oy + 0.4, oy + 2.8, 2.5
    P.box('bt_plinth', x0 - 0.2, x1 + 0.2, y0 - 0.2, y1 + 0.2, 0.0, 0.15)
    P.box('bt_case', x0, x1, y0, y1, 0.15, h)
    for z in np.arange(0.3, h - 0.15, 0.12): P.box('bt_louvre', x0 + 0.2, x1 - 0.2, y0 - 0.03, y0, z, z + 0.05)       # the louvres
    for x in np.arange(x0, x1 + 0.01, 2.7): P.box('bt_case_d', x - 0.05, x + 0.05, y0 - 0.05, y0, 0.15, h)
    for k in range(4):                                                                                       # the fans on its roof, still
        cx = x0 + 1.35 + k * 2.7; cy = (y0 + y1) / 2
        P.drum('bt_case_d', cx, cy, h, h + 0.35, 1.05, 24); P.drum('aq_black', cx, cy, h + 0.3, h + 0.36, 0.95, 24)
        for i in range(8): a = math.pi * i / 8; P.bar('bt_louvre', (cx - 0.95 * math.cos(a), cy - 0.95 * math.sin(a), h + 0.37), (cx + 0.95 * math.cos(a), cy + 0.95 * math.sin(a), h + 0.37), 0.012)
        P.drum('bt_louvre', cx, cy, h + 0.3, h + 0.38, 0.14, 10)
        for i in range(3): a = 2.1 * i + k; P.bar('bt_case_d', (cx, cy, h + 0.32), (cx + 0.8 * math.cos(a), cy + 0.8 * math.sin(a), h + 0.32), 0.05)
    for k, z in enumerate((0.7, 1.2)):                                                                       # the pipe header, insulated, down the east end
        P.tube_x('bt_pipe', x1, x1 + 0.6, y0 + 0.6 + k * 0.7, z, 0.12, 12)
        P.bar('bt_pipe', (x1 + 0.6, y0 + 0.6 + k * 0.7, z), (x1 + 0.6, y0 + 0.6 + k * 0.7, 0.0), 0.12)
    P.box('bt_frame', x0 + 0.3, x0 + 0.35, y0 - 0.45, y0 - 0.4, 0.0, h + 0.3); P.box('bt_frame', x0 + 0.75, x0 + 0.8, y0 - 0.45, y0 - 0.4, 0.0, h + 0.3)
    for z in np.arange(0.3, h, 0.3): P.box('bt_frame', x0 + 0.3, x0 + 0.8, y0 - 0.45, y0 - 0.4, z, z + 0.03)          # the ladder
    for _ in range(3): TG.bloom(P, 'bt_glycol', ox + rng.uniform(-4.0, 4.0), oy + rng.uniform(-0.6, 0.2), rng.uniform(0.3, 0.6), rng, 6)


def inverter(P, ox, oy, rng):
    """an inverter skid: the steel skid, three cabinets on it with their vents and doors, the conduit up out of them, the disconnect"""
    x0, x1, y0, y1 = ox - 3.6, ox + 3.6, oy + 0.4, oy + 1.8
    P.box('bt_frame', x0, x1, y0 - 0.1, y1 + 0.1, 0.0, 0.2)
    for k in range(3):
        a = x0 + 0.1 + k * 2.35; b = a + 2.2
        P.box('bt_cab', a, b, y0, y1, 0.2, 2.3); P.box('bt_cab_d', a, b, y0 - 0.02, y0, 0.25, 0.3)
        P.box('bt_cab_d', (a + b) / 2 - 0.01, (a + b) / 2 + 0.01, y0 - 0.02, y0, 0.3, 2.25)
        for z in np.arange(1.6, 2.15, 0.08): P.box('aq_black', a + 0.3, b - 0.3, y0 - 0.02, y0, z, z + 0.035)          # the vents
        for z in np.arange(0.5, 0.9, 0.08): P.box('aq_black', a + 0.3, b - 0.3, y0 - 0.02, y0, z, z + 0.035)
        P.box('bt_panel', a + 0.8, a + 1.4, y0 - 0.03, y0 - 0.02, 1.2, 1.5)                                 # the dead display
        P.box('chrome', (a + b) / 2 + 0.06, (a + b) / 2 + 0.1, y0 - 0.06, y0 - 0.02, 1.0, 1.3)
    for k in range(4): x = x0 + 0.8 + k * 1.9; P.bar('bt_conduit', (x, y1 - 0.3, 2.3), (x, y1 - 0.3, 2.9), 0.05); P.bar('bt_conduit', (x, y1 - 0.3, 2.9), (x, y1 + 0.6, 2.9), 0.05)
    P.box('bt_stripe', x0, x1, y0 - 0.12, y0 - 0.1, 0.0, 0.2)
    P.box('bt_cab', x1 + 0.3, x1 + 0.9, y0 + 0.2, y0 + 0.6, 0.0, 1.4); P.box('bt_stripe', x1 + 0.3, x1 + 0.9, y0 + 0.19, y0 + 0.2, 1.0, 1.2)


def cabinets(P, ox, oy, rng):
    """control cabinets in a row, their doors hanging open, the breakers inside thrown; one door off on the floor"""
    for k in range(5):
        a = ox - 3.8 + k * 0.85; b = a + 0.8; y0 = oy + 0.6
        P.box('bt_cab', a, b, y0, y0 + 0.6, 0.0, 2.0); P.box('bt_cab_d', a, b, y0 - 0.01, y0, 0.0, 0.1)
        P.box('aq_black', a + 0.05, b - 0.05, y0 - 0.005, y0, 0.15, 1.9)                                     # the open front
        for z in np.arange(0.4, 1.8, 0.18):                                                                  # the breakers, thrown
            for j in range(3): P.box('bt_breaker', a + 0.1 + j * 0.22, a + 0.25 + j * 0.22, y0 + 0.01, y0 + 0.08, z, z + 0.12)
        if k == 2: P.poly('bt_cab', [(a - 0.6, y0 - 1.2), (a + 0.2, y0 - 1.0), (a + 0.1, y0 - 0.9), (a - 0.7, y0 - 1.1)], 0.0, 0.03); continue
        t = rng.uniform(0.5, 1.3); hx, sg = (b, -1) if k % 2 else (a, 1)                                     # the door, hanging open on its hinge
        ex, ey = hx + sg * 0.78 * math.cos(t), y0 - 0.78 * math.sin(t)
        P.poly('bt_cab', [(hx, y0), (ex, ey), (ex + 0.02, ey + 0.02), (hx + 0.02, y0 + 0.02)], 0.05, 1.95)
    P.bar('bt_cable', (ox - 3.8, oy + 1.0, 2.0), (ox + 0.4, oy + 1.0, 2.0), 0.06)
    for _ in range(10): u, v = ox + rng.uniform(-4.0, 1.0), oy + rng.uniform(-0.6, 0.4); P.box('paper', u, u + 0.2, v, v + 0.28, 0.0, 0.004)


def modules(P, ox, oy, rng):
    """battery modules pulled and stacked on pallets, the crews' last job: six pallets in two rows, stacks of three to eight, a pallet
    jack under one, a shelf cart half loaded, modules left on the floor (a piece of cover must paint a tenth of its tile to read as one on
    his phone: COMBAT FOUR's 9%, the first cut measured 6%)"""
    for k, (dx, dy, n) in enumerate(((-4.2, 0.4, 8), (-2.8, 0.4, 6), (-1.4, 0.5, 7), (0.0, 0.4, 4), (-3.6, 1.8, 5), (-2.2, 1.9, 8))):
        x, y = ox + dx, oy + dy
        P.box('bt_pallet', x, x + 1.2, y, y + 1.0, 0.0, 0.14)
        for i in range(n):
            z = 0.14 + (i // 2) * 0.25; xx = x + 0.06; yy = y + 0.05 + (i % 2) * 0.48
            P.box('bt_module' if (i + k) % 3 else 'bt_module_b', xx, xx + 1.08, yy, yy + 0.45, z, z + 0.24)
            P.box('bt_led_dead', xx + 0.9, xx + 0.98, yy - 0.01, yy, z + 0.08, z + 0.13)
    jx, jy = ox + 1.6, oy + 0.5                                                                              # the pallet jack, its handle up
    P.box('bt_jack', jx + 0.2, jx + 0.35, jy - 0.3, jy + 1.0, 0.02, 0.1); P.box('bt_jack', jx + 0.85, jx + 1.0, jy - 0.3, jy + 1.0, 0.02, 0.1)
    P.box('bt_jack', jx + 0.2, jx + 1.0, jy - 0.5, jy - 0.3, 0.02, 0.3); P.bar('bt_jack', (jx + 0.6, jy - 0.4, 0.3), (jx + 0.6, jy - 0.9, 1.2), 0.03)
    cx, cy = ox + 0.0, oy + 1.9                                                                              # the shelf cart
    for (u, v) in ((cx, cy), (cx + 1.1, cy), (cx, cy + 0.6), (cx + 1.1, cy + 0.6)): P.drum('aq_black', u + 0.05, v + 0.05, 0.0, 0.1, 0.05, 8)
    for z in (0.2, 0.7, 1.2): P.box('bt_frame', cx, cx + 1.2, cy, cy + 0.7, z, z + 0.04)
    for (u, v) in ((cx, cy), (cx + 1.16, cy), (cx, cy + 0.66), (cx + 1.16, cy + 0.66)): P.box('bt_frame', u, u + 0.04, v, v + 0.04, 0.1, 1.25)
    for z in (0.24, 0.74): P.box('bt_module', cx + 0.06, cx + 1.14, cy + 0.1, cy + 0.55, z, z + 0.24)
    for _ in range(5): u, v = ox + rng.uniform(-4.4, 2.6), oy + rng.uniform(-0.9, -0.2); P.box('bt_module', u, u + 1.08, v, v + 0.45, 0.0, 0.24)


def ibc(P, x, y, rng):
    """an IBC tote: the white tank in its galvanized cage on its pallet, the valve at its foot"""
    P.box('bt_pallet', x, x + 1.2, y, y + 1.0, 0.0, 0.15); P.box('bt_drum_w', x + 0.08, x + 1.12, y + 0.06, y + 0.94, 0.15, 1.12)
    for u in np.arange(x, x + 1.21, 0.3): P.box('chrome', u - 0.01, u + 0.01, y - 0.01, y, 0.15, 1.16)
    for z in np.arange(0.3, 1.17, 0.29): P.box('chrome', x, x + 1.2, y - 0.01, y, z - 0.01, z + 0.01)
    P.box('chrome', x, x + 1.2, y, y + 1.0, 1.14, 1.17); P.drum('bt_case_d', x + 0.6, y - 0.08, 0.2, 0.34, 0.07, 8)


def drums(P, ox, oy, rng):
    """coolant drums: two IBC totes, a pallet of four, eight more standing, two on their sides, the glycol dried in a stain round them"""
    for k, (dx, dy) in enumerate(((-4.0, 0.8), (-3.3, 0.9), (-2.6, 0.7), (-3.6, 1.5), (-2.9, 1.6), (-2.2, 1.4), (0.6, 1.2), (1.3, 1.5))):
        x, y = ox + dx, oy + dy; m = 'bt_drum' if k % 3 else 'bt_drum_w'
        P.drum(m, x, y, 0.0, 0.88, 0.29, 16); P.drum('bt_case_d', x, y, 0.88, 0.9, 0.27, 16)
        for z in (0.3, 0.6): P.drum('bt_case_d', x, y, z, z + 0.02, 0.3, 16)
    P.box('bt_pallet', ox - 1.6, ox - 0.2, oy + 0.3, oy + 1.5, 0.0, 0.14)
    for (u, v) in ((-1.25, 0.65), (-0.55, 0.65), (-1.25, 1.15), (-0.55, 1.15)): P.drum('bt_drum', ox + u, oy + v, 0.14, 1.02, 0.29, 16); P.drum('bt_case_d', ox + u, oy + v, 1.02, 1.04, 0.27, 16)
    ibc(P, ox + 2.0, oy + 0.4, rng); ibc(P, ox + 2.2, oy + 1.7, rng)
    P.tube_x('bt_drum', ox + 0.2, ox + 1.08, oy + 0.2, 0.29, 0.29, 16); P.tube_x('bt_drum_w', ox - 4.4, ox - 3.52, oy + 0.1, 0.29, 0.29, 16)
    for _ in range(6): TG.bloom(P, 'bt_glycol', ox + rng.uniform(-3.6, 3.0), oy + rng.uniform(-0.5, 1.5), rng.uniform(0.3, 0.7), rng, 6)


def switch_section(P, a, b, y0, rng, k):
    """one metal-clad section 0.9 m wide, 2.3 m high: two breaker doors (the upper and the lower), their handles and windows, vents up top"""
    P.box('bt_gear', a, b, y0, y0 + 2.0, 0.0, 2.3); P.box('bt_gear_d', a, a + 0.03, y0 - 0.01, y0, 0.0, 2.3)
    for (z0, z1) in ((0.1, 1.05), (1.15, 2.0)):
        P.box('bt_gear_d', a + 0.06, b - 0.06, y0 - 0.012, y0 - 0.005, z0, z0 + 0.015); P.box('bt_gear_d', a + 0.06, b - 0.06, y0 - 0.012, y0 - 0.005, z1 - 0.015, z1)
        P.box('chrome', b - 0.2, b - 0.12, y0 - 0.06, y0 - 0.01, (z0 + z1) / 2 - 0.12, (z0 + z1) / 2 + 0.12)
        P.box('aq_black', a + 0.25, a + 0.5, y0 - 0.013, y0 - 0.01, z1 - 0.35, z1 - 0.2)
    for z in np.arange(2.08, 2.26, 0.05): P.box('aq_black', a + 0.15, b - 0.15, y0 - 0.012, y0 - 0.01, z, z + 0.02)
    P.box('bt_mimic', a, b, y0 - 0.014, y0 - 0.012, 1.08, 1.12)                                                # the mimic bus, painted across
    if k % 3 == 1: P.box('bt_mimic', (a + b) / 2 - 0.02, (a + b) / 2 + 0.02, y0 - 0.014, y0 - 0.012, 0.8, 1.1)
    if k % 4 == 2: P.box('bt_tag', a + 0.3, a + 0.55, y0 - 0.016, y0 - 0.013, 0.55, 0.8)                        # a lockout tag, never taken off


def switchgear(P, ox, oy, rng):
    """a switchgear lineup a tile long: thirteen sections, a section's door open on its racked-out breaker, the lineup's top and its
    cable trays; so SSSS is one lineup"""
    y0 = oy + 0.4
    for k in range(13):
        a = ox - 6.0 + k * (12.0 / 13); b = a + 12.0 / 13
        switch_section(P, a, b, y0, rng, k)
    P.box('bt_gear_d', ox - 6.0, ox + 6.0, y0, y0 + 2.0, 2.3, 2.36)
    x = ox + 1.6                                                                                              # a breaker racked out on the floor
    P.box('bt_gear', x, x + 0.75, y0 - 1.1, y0 - 0.35, 0.0, 0.7); P.box('chrome', x + 0.1, x + 0.65, y0 - 1.12, y0 - 1.1, 0.4, 0.5)
    for u in (x + 0.1, x + 0.6): P.wheel('aq_black', u, y0 - 0.4, 0.08, 0.08, 0.04, 10)
    P.box('bt_tray', ox - 6.0, ox + 6.0, y0 + 0.4, y0 + 1.0, 2.7, 2.74)
    for xx in np.arange(ox - 5.9, ox + 6.0, 0.3): P.box('bt_tray', xx, xx + 0.03, y0 + 0.4, y0 + 1.0, 2.74, 2.78)
    for xx in np.arange(ox - 5.0, ox + 6.0, 2.0): P.bar('bt_frame', (xx, y0 + 0.7, 2.36), (xx, y0 + 0.7, 2.7), 0.03)
    for _ in range(6): u, v = ox + rng.uniform(-5.6, 5.4), oy + rng.uniform(-0.6, 0.2); P.box('paper', u, u + 0.21, v, v + 0.3, 0.0, 0.004)


def transformer(P, ox, oy, rng):
    """a transformer in its bay: the tank on its pad, radiator fins down both sides, three bushings and their porcelain, the conservator on
    its frame, the oil it wept on the pad"""
    P.box('bt_pad', ox - 4.6, ox + 4.6, oy - 0.4, oy + 4.4, 0.0, 0.12)
    x0, x1, y0, y1, h = ox - 1.8, ox + 1.8, oy + 0.8, oy + 3.2, 2.6
    P.box('bt_tank', x0, x1, y0, y1, 0.12, h); P.box('bt_tank_d', x0 - 0.05, x1 + 0.05, y0 - 0.05, y1 + 0.05, h, h + 0.08)
    for s in (-1, 1):                                                                                          # the radiators: fins on both sides
        xa = x0 - 1.6 if s < 0 else x1 + 0.25
        for i in range(14):
            y = y0 + 0.1 + i * 0.16; P.box('bt_fin', xa, xa + 1.35, y, y + 0.03, 0.35, h - 0.25)
        P.tube_x('bt_tank_d', xa, xa + 1.35, y0 + 1.2, h - 0.2, 0.06, 8); P.tube_x('bt_tank_d', xa, xa + 1.35, y0 + 1.2, 0.4, 0.06, 8)
    for k in range(3):                                                                                         # the bushings
        x = ox - 1.1 + k * 1.1; y = y0 + 0.6
        P.drum('bt_tank_d', x, y, h + 0.08, h + 0.2, 0.2, 12)
        for j in range(6): P.drum('bt_porcelain', x, y, h + 0.2 + j * 0.13, h + 0.31 + j * 0.13, 0.15 if j % 2 else 0.11, 12)
        P.drum('chrome', x, y, h + 0.98, h + 1.05, 0.06, 8)
    P.tube_x('bt_tank', ox - 1.2, ox + 1.2, y1 - 0.5, h + 0.75, 0.32, 16)                                       # the conservator
    for x in (ox - 0.9, ox + 0.9): P.bar('bt_tank_d', (x, y1 - 0.5, h + 0.08), (x, y1 - 0.5, h + 0.5), 0.04)
    P.box('bt_stripe', x0, x1, y0 - 0.01, y0, 0.3, 0.5)
    for _ in range(4): TG.bloom(P, 'bt_oil', ox + rng.uniform(-2.5, 2.5), oy + rng.uniform(0.0, 0.7), rng.uniform(0.3, 0.8), rng, 7)


def desk(P, ox, oy, rng):
    """the operators' desk: a console of six screens, dead, ONE STILL LIT AMBER; keyboards; two chairs, one tipped; a mug; binders"""
    y0 = oy + 1.2
    P.box('bt_desk', ox - 3.6, ox + 3.6, y0, y0 + 0.9, 0.0, 0.74); P.box('bt_desk_d', ox - 3.6, ox + 3.6, y0 - 0.02, y0, 0.05, 0.7)
    P.box('bt_desk_d', ox - 3.6, ox + 3.6, y0 + 0.6, y0 + 0.9, 0.74, 1.0)
    for k in range(6):
        x = ox - 3.3 + k * 1.15; lit = (k == 2)
        P.box('aq_black', x, x + 0.95, y0 + 0.55, y0 + 0.6, 1.0, 1.58); P.box('bt_screen_lit' if lit else 'bt_screen', x + 0.04, x + 0.91, y0 + 0.545, y0 + 0.55, 1.04, 1.54)
        P.box('aq_black', x + 0.4, x + 0.55, y0 + 0.6, y0 + 0.7, 0.74, 1.0)
        P.box('bt_key', x + 0.1, x + 0.8, y0 + 0.1, y0 + 0.35, 0.74, 0.77)
    for k, (dx, down) in enumerate(((-1.4, False), (1.8, True))):
        cx, cy = ox + dx, oy + 0.3
        if down:
            P.box('bt_chair', cx - 0.3, cx + 0.3, cy - 0.5, cy + 0.2, 0.0, 0.12); P.box('bt_chair', cx - 0.28, cx + 0.28, cy + 0.2, cy + 0.32, 0.0, 0.7)
            P.wheel('aq_black', cx, cy - 0.6, 0.3, 0.3, 0.05, 10)
        else:
            P.drum('aq_black', cx, cy, 0.0, 0.06, 0.32, 10); P.drum('chrome', cx, cy, 0.06, 0.45, 0.04, 8)
            P.box('bt_chair', cx - 0.27, cx + 0.27, cy - 0.27, cy + 0.27, 0.45, 0.55); P.box('bt_chair', cx - 0.25, cx + 0.25, cy + 0.2, cy + 0.3, 0.55, 1.15)
    P.drum('bp_cup', ox - 0.6, y0 + 0.3, 0.74, 0.86, 0.05, 10)
    for k in range(5): P.box(('bt_binder', 'bp_red', 'bt_binder')[k % 3], ox + 2.4 + k * 0.1, ox + 2.48 + k * 0.1, y0 + 0.62, y0 + 0.88, 1.0, 1.3)
    for _ in range(12): u, v = ox + rng.uniform(-3.4, 3.4), oy + rng.uniform(-0.4, 1.0); P.box('paper', u, u + 0.21, v, v + 0.3, 0.0, 0.004)


def wall_ew(P, ox, oy, rng):
    """the hall's tilt-up concrete, a tile long: its panel joints every 6 m, a hazard band, the conduit run along it, stains"""
    P.box('bt_wall', ox - 6.0, ox + 6.0, oy, oy + 0.3, 0.0, WALL_H)
    for x in (ox - 6.0, ox, ox + 6.0): P.box('aq_black', max(ox - 6.0, x - 0.012), min(ox + 6.0, x + 0.012), oy - 0.004, oy, 0.0, WALL_H)
    for i in range(24):                                                                                        # the hazard band, mustard and black
        a = ox - 6.0 + i * 0.5; P.box('bt_hazard' if i % 2 else 'bt_hazard_d', a, a + 0.5, oy - 0.006, oy, 0.9, 1.1)
    P.tube_x('bt_conduit', ox - 6.0, ox + 6.0, oy - 0.08, 2.6, 0.035, 8); P.tube_x('bt_conduit', ox - 6.0, ox + 6.0, oy - 0.08, 2.75, 0.035, 8)
    P.box('pd_cap', ox - 6.0, ox + 6.0, oy - 0.02, oy + 0.32, WALL_H, WALL_H + 0.05)
    for _ in range(10): u, z = ox + rng.uniform(-5.8, 5.6), rng.uniform(0.1, 2.8); P.box('stain', u, u + rng.uniform(0.2, 0.9), oy - 0.006, oy - 0.004, z, z + rng.uniform(0.05, 0.4))


def wall_ns(P, ox, oy, rng):
    P.box('bt_wall', ox - 0.15, ox + 0.15, oy, oy + 12.0, 0.0, WALL_H); P.box('pd_cap', ox - 0.17, ox + 0.17, oy, oy + 12.0, WALL_H, WALL_H + 0.05)
    P.box('bt_hazard', ox - 0.16, ox + 0.16, oy, oy + 12.0, 0.9, 1.1)


HALL_F = dict(racks=racks, cooling=cooling, inverter=inverter, cabinets=cabinets, modules=modules, drums=drums, wall_ew=wall_ew, wall_ns=wall_ns)
CTRL_F = dict(switchgear=switchgear, transformer=transformer, desk=desk)


def bt_hall_parts(P, rng):
    for k, f in HALL_F.items(): f(P, *HALL_AT[k], rng)


def bt_ctrl_parts(P, rng):
    for k, f in CTRL_F.items(): f(P, *CTRL_AT[k], rng)


def bt_mats(bpy, NF, F, M, which):
    if which not in ('bt_hall', 'bt_control', 'tun_pieces'): return
    if which in ('bt_hall', 'bt_control'): BP.bp_mats(bpy, NF, F, M, 'bp_concourse')
    m = lambda n, role, step, mul: NF.material(bpy, n, role, step, mul)
    M.update(bt_frame=m('in_rack_frame', 'tape_grey', 1, 1.0), bt_module=m('in_module_grey', 'tape_grey', 2, 0.92), bt_module_b=m('in_module_bone', 'clay_bone', 2, 0.92),
             bt_face=m('in_module_face', 'tape_grey', 3, 0.9), bt_soot=m('in_soot', 'rubber', 0, 1.0), bt_led=m('in_led_amber', 'sodium', 4, 1.0),
             bt_led_dead=m('in_led_dead', 'glass_eye', 1, 1.0), bt_tray=m('in_ladder_tray', 'chrome', 1, 1.0), bt_cable=m('in_cable_black', 'rubber', 2, 1.0),
             bt_plinth=m('in_plinth', 'tape_grey', 1, 1.0), bt_case=m('in_chiller_case', 'clay_bone', 3, 0.9), bt_case_d=m('in_chiller_dark', 'tape_grey', 1, 1.0),
             bt_louvre=m('in_louvre', 'tape_grey', 2, 0.92), bt_pipe=m('in_pipe_lagging', 'tape_masking', 3, 0.88), bt_glycol=m('in_glycol_stain', 'clay_teal', 1, 1.0),
             bt_cab=m('in_cabinet_grey', 'tape_grey', 3, 0.9), bt_cab_d=m('in_cabinet_dark', 'tape_grey', 1, 1.0), bt_panel=m('in_display_dead', 'glass_eye', 1, 1.0),
             bt_conduit=m('in_conduit', 'chrome', 1, 1.0), bt_stripe=m('in_warning_mustard', 'clay_mustard', 2, 0.95), bt_breaker=m('in_breaker', 'rubber', 3, 1.0),
             bt_pallet=m('in_pallet_bt', 'tape_masking', 2, 0.9), bt_jack=m('in_pallet_jack', 'clay_rust', 2, 0.95), bt_drum=m('in_drum_coolant', 'clay_teal', 2, 0.95),
             bt_drum_w=m('in_drum_white', 'clay_bone', 3, 0.9), bt_gear=m('in_switchgear', 'tape_grey', 3, 0.9), bt_gear_d=m('in_switchgear_dark', 'tape_grey', 1, 1.0),
             bt_mimic=m('in_mimic_bus', 'clay_rust', 2, 0.95), bt_tag=m('in_lockout_tag', 'clay_rust', 3, 0.92), bt_pad=m('in_transformer_pad', 'tape_grey', 2, 0.92),
             bt_tank=m('in_transformer_tank', 'metal_painted', 2, 0.95), bt_tank_d=m('in_transformer_dark', 'metal_painted', 1, 1.0), bt_fin=m('in_radiator_fin', 'metal_painted', 2, 0.95),
             bt_porcelain=m('in_bushing_porcelain', 'clay_rust', 1, 1.0), bt_oil=m('in_transformer_oil', 'rubber', 1, 1.0), bt_desk=m('in_console', 'tape_grey', 3, 0.9),
             bt_desk_d=m('in_console_dark', 'tape_grey', 1, 1.0), bt_screen=m('in_screen_dead', 'glass_eye', 1, 1.0), bt_screen_lit=m('in_screen_amber', 'sodium', 3, 1.0),
             bt_key=m('in_keyboard', 'rubber', 2, 1.0), bt_chair=m('in_ops_chair', 'rubber', 3, 1.0), bt_binder=m('in_binder', 'clay_teal', 2, 0.95),
             bt_wall=m('in_tiltup_concrete', 'tape_grey', 2, 0.92), bt_hazard=m('in_hazard_mustard', 'clay_mustard', 2, 0.95), bt_hazard_d=m('in_hazard_black', 'rubber', 1, 1.0),
             bt_trayc=m('in_ceil_tray', 'chrome', 1, 1.0), bt_spr=m('in_sprinkler_main', 'clay_rust', 2, 0.95))


TG.PARTS['bt_hall'] = bt_hall_parts
TG.PARTS['bt_control'] = bt_ctrl_parts
TG.MAT_HOOKS.append(bt_mats)


# ---- the ceiling: the truck stop's steel roof, the hall's cable trays and its sprinkler main in every bay ---------------------------
def ceil_battery(P, rng):
    TS.ceil_truckstop(P, rng)
    for r in range(-1, 6):
        for ly, wd in ((3.0, 0.6), (8.4, 0.6)):                                                                # two ladder trays east to west, every bay
            y0, y1 = TG.band_y(r, ly, wd, 0.55)
            P.box('bt_trayc', -3.0, 63.0, y0, y0 + 0.05, 0.5, 0.6); P.box('bt_trayc', -3.0, 63.0, y1 - 0.05, y1, 0.5, 0.6)
            for x in np.arange(-3.0, 63.0, 0.4): P.box('bt_trayc', x, x + 0.05, y0, y1, 0.5, 0.53)
            for x in np.arange(-3.0, 63.0, 0.9): P.box('bt_cable', x, x + 0.6, y0 + 0.1, y1 - 0.1, 0.45, 0.5)
        _, y = TG.at(0, r, 0, 5.6, 0.7); P.tube_x('bt_spr', -3.0, 63.0, y, 0.7, 0.06, 8)                       # the sprinkler main and its heads
        for c in range(-1, 6):
            for lx in (3.0, 9.0):
                x = c * TMT + lx; P.bar('bt_spr', (x, y, 0.7), (x, y - 0.3, 0.85), 0.02); P.drum('chrome', x, y - 0.35, 0.85, 0.9, 0.05, 8)


TG.CEILINGS['battery'] = (ceil_battery, 'battery/battery_ceiling.webp', "the battery hall's steel roof from under it: the deck, the girders, the open-web joists, a skylight and a dead lamp in every bay, and two ladder cable trays and the sprinkler main across every bay")
TG.CEIL_DATA['battery'] = 'battery/battery.json'

# ---- the cut (the inside kit's) --------------------------------------------------------------------------------------------------
KIND = dict(racks='WALL', cooling='WALL', inverter='COVER', cabinets='COVER', modules='LOW_COVER', drums='LOW_COVER', switchgear='WALL', transformer='WALL',
            desk='COVER', wall_ew='WALL', wall_ns='WALL')
HM = dict(racks=2.6, cooling=2.9, inverter=2.95, cabinets=2.05, modules=1.25, drums=1.17, switchgear=2.8, transformer=3.75, desk=1.6,
          wall_ew=WALL_H + 0.05, wall_ns=WALL_H + 0.05)
NAME = dict(racks='BATTERY RACKS', cooling='A COOLING UNIT', inverter='AN INVERTER', cabinets='CONTROL CABINETS', modules='STACKED BATTERY MODULES',
            drums='COOLANT DRUMS', switchgear='A SWITCHGEAR LINEUP', transformer='A TRANSFORMER', desk="AN OPERATORS' DESK",
            wall_ew="THE HALL'S WALL", wall_ns="THE HALL'S WALL")
BOX = dict(racks=(-6.0, 6.01, -0.8, 1.95 + 2.65 * 1.45), cooling=(-6.0, 6.21, -0.9, 3.1 + 2.95 * 1.45), inverter=(-4.0, 5.1, -0.4, 2.8 + 2.95 * 1.45),
           cabinets=(-4.6, 1.2, -1.4, 1.3 + 2.05 * 1.45), modules=(-4.6, 2.8, -1.0, 2.8 + 1.3 * 1.45), drums=(-4.8, 3.6, -0.9, 2.9 + 1.2 * 1.45),
           switchgear=(-6.0, 6.01, -1.2, 2.5 + 2.8 * 1.45), transformer=(-4.7, 4.7, -0.6, 4.5 + 3.75 * 1.45), desk=(-3.9, 3.9, -0.7, 2.2 + 1.6 * 1.45),
           wall_ew=(-6.0, 6.01, -0.3, 0.4 + (WALL_H + 0.1) * 1.45), wall_ns=(-0.6, 0.6, -0.05, 12.1 + (WALL_H + 0.1) * 1.45))
SHADOW = dict(wall_ns=0.5, racks=0.6, switchgear=0.6)

K = KIT.make(TG, kit='battery', prefix='bt_', floor_render='bt_floor', floor_lists=[('floor', ROWS), ('ring', ROWS)],
             scenes=[('bt_hall', HALL_AT), ('bt_control', CTRL_AT)], box=BOX, kind=KIND, hm=HM, name=NAME, shadow=SHADOW, date='12_05', lane_tag='COOK9', lane="cook 9 (COOK FIVE's list, after COOK EIGHT)",
             version='cook9-battery-art-12-05',
             art_for="COMBAT FOUR's battery farm (slices/fight_ground/battery/battery.json): the names its handoff asked for, the garage's format. floor.floor and floor.ring are the hall's sealed concrete (the crews' path worn grey, a yellow keep-clear box painted inside every tile, the tide lines where the sprinklers' water stood and dried, the black scorch of a cell that burned, cable offcuts), every mark inside its tile; laid from twenty of the sheet's cells.",
             how_it_lays={'the battery hall': "bt_racks is two runs of racks back to back a tile long, so a run of R is one long row; bt_cooling is a unit a tile long, so HH is two side by side; one amber light still on in a run of dead ones.",
                          'the control house': "bt_switchgear is thirteen sections a tile long, so SSSS is one lineup; bt_transformer is one transformer in its bay, so the XX block is the transformer yard; one operator's screen still lit amber."},
             sheet_name='THE_BATTERY_FARM', card_id='cook9-the-battery-farm-12-5', heading='THE BATTERY FARM, BEFORE AND NOW',
             sub='on his phone, 390 x 844, as the fight opens in the battery hall: before (every piece a stand-in), now, and now with the roof at his 10%',
             off_label='NOW, THE ROOF OFF', meets_label='NOW, AS HE MEETS IT: THE ROOF AT 10%', close_title='CLOSE IN, AND THE CONTROL HOUSE',
             close_sub='the racks and the cooling units; the control house: switchgear, the transformers, the operators\' desks',
             closes=[('THE RACKS', 'racks'), ('THE COOLING UNITS', 'cooling')], other=('THE CONTROL HOUSE', 'ctrl'), pieces_title='THE PIECES AT THEIR OWN PIXELS',
             pieces_sub='racks, a cooling unit, an inverter, cabinets, modules, coolant drums; switchgear, a transformer, the operators\' desk',
             rows=[(('racks', 'cooling'), 200), (('switchgear', 'transformer'), 220), (('inverter', 'desk', 'cabinets'), 170), (('modules', 'drums', 'wall_ew'), 130)],
             floor_title="THE HALL'S FLOOR AND THE ROOF AT FULL STRENGTH", floor_sub='the sealed concrete, the keep-clear boxes, the tide lines, a scorch; the joists, the cable trays, the sprinkler main')


def cut(): KIT.cut(K)


def sheet(before_dir, page_dir): KIT.sheet(K, before_dir, page_dir)


if __name__ == '__main__':
    a = sys.argv[1:]
    if a and a[0] == 'render':
        for n in [x for x in a[1:] if not x.startswith('--')]:
            fn = TG.scene_ground(n, '--quick' in a) if n == 'bt_floor' else TG.scene_pieces(n, '--quick' in a) if n in ('bt_hall', 'bt_control') else TG.scene_ceiling('battery', '--quick' in a)
            print('  rendered', n, fn, flush=True)
    elif a and a[0] == 'cut': cut()
    elif a and a[0] == 'sheet': sheet(a[1], a[2])
    else: print(__doc__)
