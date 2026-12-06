#!/usr/bin/env python3
"""BOHEMIA -- COOK NINE [the hangar, finished] (12/5/26; COMBAT FOUR's hangar, the sixteenth of the 27 stand-in insides; COOK EIGHT's NEXT
(3), handoffs/COOK_FIVE.md; VAMILY rule 480(b): finished art where a stand-in still stands; rule 482; rule 495(b): this tool says only what
is its own, the cut and the sheet are the inside kit's; rule 512: every picture inside the site's budget; rules 461, 441, 416, 451(a)).

COMBAT FOUR's hangar (THE HANGAR, slices/fight_ground/hangar/hangar.json; the airport's and the air base's maintenance hangar, 'one open
floor under a steel truss roof, its doors the whole front wall'): the cargo jet (seven tiles of fuselage, its wings across five, two engines
under them) or the two fighters, and round them the tow tractors, the power carts, the boarding stairs, the parts carts, the cargo dollies,
the tool boxes, a spare engine on its stand, the tool cribs along the wall and at the air base the munitions trailers. All 16 of its pieces
were stand-ins (a wreck for the nose, a container for the fuselage, a dozer for an engine) and its ceiling was drawn by the page. These are
the pictures under its names, through the master rig, ON this lane's granary tool:

  THE FLOOR        hangar_floor_0.webp (floor.floor, floor.ring): the hangar's grey epoxy over concrete, its tie-down rings on a 6 m grid
                   with their yellow grounding marks, oil and hydraulic fluid dripped dark under where aircraft stood, the tug's tyre arcs,
                   the epoxy lifted in pale flakes; every mark inside its tile. Laid from twenty cells.
  THE PIECES       hg_fuselage (a tile of the fuselage, the cargo jet's white skin and grey belly, ONE BAY'S PANELS OFF: the green-primed
                   frames and stringers and the cargo deck inside; two jacks under the belly; so FFFFFF is one aircraft), hg_nose (the
                   cockpit, its windows, the forward door open and dark, THE RADOME SWUNG UP ON ITS HINGE OVER A DEAD RADAR DISH, the nose
                   gear and its tow bar), hg_tail (the tail cone, the fin and rudder a storey and a half high, the stabilizers out to the
                   tile's edges, the APU's exhaust, the tail stand), hg_engine (a turbofan under the wing, ITS FAN COWL DOORS PROPPED OPEN
                   like a beetle's, the fan case and its lines, the wing's bare structure over it), hg_wing (under the wing: the wing's
                   structure with its skin taken off, thin spars and ribs at four metres casting their grid on the floor, a wing jack, the
                   bowser's hose, a drip tray, a work stand, the skin panels stacked), hg_tug, hg_gpu (a power cart and an air start cart,
                   their cables and ducts coiled), hg_stairs (towable boarding stairs to a door nobody opens), hg_carts, hg_dollies (a train
                   of three: a container, an empty bed, a netted pallet), hg_toolbox (the red roll cabinet, a drawer out, a creeper, the
                   compressor, aircraft tyres stacked), hg_enginestand (a spare engine on its cradle, its intake capped red, a tarp half off),
                   hg_crib (a caged tool crib, its bins, the sign-out board), hg_munitions (a trailer of bombs on their cradles, a rack of
                   two missiles, no markings), hg_wall_ew/_ns (corrugated steel siding over a concrete curb, its girts, rust run down).
                   THE NOSE, THE TAIL AND AN ENGINE FACE A WAY, AND A LAYOUT MAY BE DRAWN MIRRORED (hangar.json flip.cols): each has its
                   mirror (hg_nose_m, hg_tail_m, hg_engine_m), modelled the other way round, not a flipped picture (the light stays where
                   it is); slices/bohemia_big_inside.js draws the mirror on a mirrored layout.
  THE CEILING      hangar_ceiling.webp (rule 451(a), 'joist'): the truck stop's steel roof, and across every bay a bank of high-bay lamps,
                   all dead, on their conduit.

  /tmp/v/bin/python tools/bohemia_cook9_the_hangar_finished_12_5_26.py render hg_ground | hg_jet | hg_kit | ceil_hangar
  python3 tools/bohemia_cook9_the_hangar_finished_12_5_26.py cut | sheet <before_dir> <page_dir>

REFERENCE CHECK: a wide-body freighter in a maintenance hangar on a heavy check (fuselage about 6 m across, its belly about 1.5 m off the
floor, the cockpit's windows high on the nose, the radome hinged at its top and swung up to reach the weather radar, a fin about 13 m over
the floor, the engines' fan cowl doors hinged at the top and held open on hold-open rods, tripod jacks under the wings and the fuselage,
the interior structure primed yellow-green), ground support equipment (a conventional tow tractor about 6 m long and 1.4 m high, a ground
power unit and an air start unit on trailers, towable passenger stairs, ULD dollies with roller beds and an LD3 container), a spare
engine on its transport stand with an inlet cover, a caged tool crib, a munitions handling trailer with general-purpose bombs. No
company marks, no tail number, no stencils.
The twins: the boneyard's sign shop and the truck stop (the high bay), this lane's fuel depot (the tanker, the pipes) and battery farm.
ANALOG HORROR: the last aircraft in the valley, half taken apart for a check that will never be signed off; its radome raised like a
jaw over a dead radar; the wing's ribs throwing their grid on the floor where nobody stands under it.
No reference game.
"""
import os, sys, json, math, re
import numpy as np
from PIL import Image

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'tools'))
import bohemia_cook7_inside_kit as KIT                            # the cut, the sheet, the ceiling's hand-off, once (rule 495(b))
import bohemia_cook9_the_granary_finished_12_5_26 as GR           # the granary (and the chain under it: the fuel depot, city hall, ...)

FD = GR.FD; TS = GR.TS; TG = GR.TG; FW = GR.FW; HS = GR.HS
W, H, PPM, PYM, SIDE, TMT, TW, TH = TG.W, TG.H, TG.PPM, TG.PYM, TG.SIDE, TG.TM, TG.TW, TG.TH
tile_xy = HS.tile_xy
ROWS = GR.ROWS
TAU = 2.0 * math.pi


# ---- the ground: the hangar's grey epoxy, tie-downs, the drips ------------------------------------------------------------------
def plan_hg_floor(ID, seed=433):
    xm, ty, lx, ly, col, row = TG.tgrid(); rng = np.random.RandomState(seed)
    gid = np.full((H, W), ID['hall_slab'], np.uint8)
    w = TG.win(lx, ly, 0.5, 1.5)
    dust = TG.mixn(FW.vnoise((H, W), 2.0 * PPM, rng), TG.pnoise(rng, 2.0), w)
    dark = 0.09 + np.clip((0.5 - dust) / 0.3, 0, 1) * 0.05; pale = np.zeros((H, W), np.float32)
    # the tie-down rings on a 6 m grid (3 m in from every tile's edge, so any tile meets any), a yellow grounding mark beside each
    for tx in (3.0, 9.0):
        for tyy in (3.0, 9.0):
            d = np.hypot(lx - tx, ly - tyy)
            dark = np.where((d > 0.11) & (d < 0.17), dark + 0.3, dark); dark = np.where(d < 0.05, dark + 0.2, dark)
            gid[(np.abs(lx - tx - 0.45) < 0.16) & (np.abs(ly - tyy) < 0.16)] = ID['gar_yellow']
    for r in range(5):
        for c in range(5):
            sy, sx = tile_xy(r, c); X, Y = lx[sy, sx], ly[sy, sx]; D, Pl = dark[sy, sx], pale[sy, sx]
            Wn = TG.win(X, Y, 0.9, 1.2); nn = FW.vnoise(X.shape, 0.6 * PPM, rng)
            for _ in range(rng.randint(2, 5)):                                                             # oil and hydraulic fluid, dripped
                cx, cy = rng.uniform(2.5, 9.5), rng.uniform(2.5, 9.5); rr = rng.uniform(0.3, 1.1)
                d0 = np.hypot((X - cx) * 1.2, Y - cy) * (0.75 + 0.5 * nn)
                D[:] += np.clip((rr - d0) / (0.4 * rr), 0, 1) * (0.14 + 0.1 * rng.rand()) * Wn
            cx, cy, rr = rng.uniform(4.0, 8.0), rng.uniform(4.0, 8.0), rng.uniform(3.0, 4.5)                  # the tug's tyre arc
            arc = np.abs(np.hypot(X - cx, Y - cy) - rr)
            D[:] += np.clip(1 - arc / 0.12, 0, 1) * ((X - cx) > -0.4 * rr) * 0.07 * Wn
            for _ in range(rng.randint(3, 7)):                                                             # the epoxy lifted in pale flakes
                cx, cy = rng.uniform(2.0, 10.0), rng.uniform(2.0, 10.0); rr = rng.uniform(0.1, 0.35)
                Pl[:] = np.maximum(Pl, np.clip((rr - np.hypot(X - cx, (Y - cy) * 1.4) * (0.7 + 0.6 * nn)) / (0.5 * rr), 0, 1) * 0.5 * Wn)
    return gid, np.clip(dark, 0, 1), np.clip(pale, 0, 1)


TG.PLANS['hg_ground'] = plan_hg_floor


def hg_floor_things(bpy, NF, M, rng):
    inside = lambda r_: (12.0 * r_.randint(5) + r_.uniform(1.4, 10.6), 12.0 * r_.randint(5) + r_.uniform(1.4, 10.6))   # (inside a tile)
    return FW.debris(bpy, NF, {'rubber': M['rubber'], 'card': M['card'], 'paper': M['paper']}, rng, inside, 46)


TG.GARAGE_THINGS['hg_ground'] = hg_floor_things

# ---- the pieces ------------------------------------------------------------------------------------------------------------
JET_AT = dict(nose=(8.0, 4.0), fuselage=(22.0, 4.0), tail=(36.0, 4.0), tail_m=(50.0, 4.0),
              nose_m=(8.0, 33.0), wing=(22.0, 33.0), engine=(36.0, 33.0), engine_m=(50.0, 33.0))
KIT_AT = dict(crib=(8.0, 46.0), munitions=(22.0, 46.0), tug=(36.0, 46.0), gpu=(50.0, 46.0), stairs=(8.0, 26.0), carts=(21.0, 26.0),
              dollies=(35.0, 26.0), toolbox=(49.0, 26.0), enginestand=(22.0, 8.0), wall_ew=(36.0, 8.0), wall_ns=(57.5, 6.0))
FY = dict(nose=0.92, fuselage=0.92, tail=0.95, engine=0.9, wing=0.8)    # hangar.json's legend 'at': where each piece's foot is on its tile
WALL_H = 4.6
RF, ZF = 2.9, 4.4                                                 # the fuselage: its radius, its axis over the floor
WZ0, WZ1 = 4.15, 4.55                                             # the wing's structure: the spars' foot and cap


def yc_of(oy, key): return oy + 12.0 * (FY[key] - 0.5)          # the tile's middle, north of the foot
def ty0_of(oy, key): return oy - 12.0 * (1.0 - FY[key])        # the tile's south edge


def loft_x(P, m, secs, n=24, f=None):
    """a body of revolution along x, any section an ellipse: secs [(x, cy, cz, ry, rz)]; f maps every point after (a radome swung up)"""
    secs = sorted(secs, key=lambda s: s[0]); verts = []
    for (x, cy, cz, ry, rz) in secs:
        for i in range(n):
            t = TAU * i / n; p = (x, cy + ry * math.cos(t), cz + rz * math.sin(t)); verts.append(f(*p) if f else p)
    k = len(secs); faces = [(s * n + i, s * n + (i + 1) % n, (s + 1) * n + (i + 1) % n, (s + 1) * n + i) for s in range(k - 1) for i in range(n)]
    faces += [tuple(range(n - 1, -1, -1)), tuple(range((k - 1) * n, k * n))]
    P._add(m, verts, faces)


def shell_x(P, m, x0, x1, cy, cz, r, t0, t1, th=0.05, n=18):
    """a skin panel round x: the arc t0..t1 of radius r, th thick"""
    ts = np.linspace(t0, t1, n)
    prof = [(cy + r * math.cos(t), cz + r * math.sin(t)) for t in ts] + [(cy + (r - th) * math.cos(t), cz + (r - th) * math.sin(t)) for t in ts[::-1]]
    P.prism_x(m, min(x0, x1), max(x0, x1), prof)


def ring_bars(P, m, x, cy, cz, r, rr=0.03, n=20, t0=0.0, t1=TAU):
    pts = [(x, cy + r * math.cos(t), cz + r * math.sin(t)) for t in np.linspace(t0, t1, n + 1)]
    for a, b in zip(pts[:-1], pts[1:]): P.bar(m, a, b, rr)


def poly_ccw(P, m, pts, z0, z1):
    a = sum(x0 * y1 - x1 * y0 for (x0, y0), (x1, y1) in zip(pts, pts[1:] + pts[:1]))
    P.poly(m, pts if a > 0 else pts[::-1], z0, z1)


def prism_y_ccw(P, m, y0, y1, prof):
    a = sum(x0 * z1 - x1 * z0 for (x0, z0), (x1, z1) in zip(prof, prof[1:] + prof[:1]))
    P.prism_y(m, y0, y1, prof if a > 0 else prof[::-1])


def tripod(P, x, y, ztop, spread=0.9, m='hg_jack'):
    """a tripod jack: three legs from the floor to its head, the ram up to its pad"""
    zh = ztop - 0.6
    for k in range(3):
        a = TAU * k / 3 + 0.5; P.bar(m, (x + spread * math.cos(a), y + spread * math.sin(a), 0.0), (x, y, zh), 0.05)
        P.box(m, x + spread * math.cos(a) - 0.12, x + spread * math.cos(a) + 0.12, y + spread * math.sin(a) - 0.12, y + spread * math.sin(a) + 0.12, 0.0, 0.05)
    P.drum(m, x, y, zh - 0.5, zh, 0.14, 10); P.drum('chrome', x, y, zh, ztop - 0.06, 0.07, 8); P.drum('hg_jack_d', x, y, ztop - 0.06, ztop, 0.2, 10)


def interp(secs, u):
    us = [s[0] for s in secs]; return [float(np.interp(u, us, [s[j] for s in secs])) for j in range(1, 4)]


def seams(P, x0, x1, yc, zc, r, step=2.0):
    for x in np.arange(x0 + step / 2, x1, step): ring_bars(P, 'hg_seam', x, yc, zc, r + 0.012, 0.012, 24)


# THE NOSE: local u runs toward the tip (d is the way the nose points: -1 west, as COMBAT FOUR laid it; +1 its mirror)
NOSE = [(-6.0, 0.0, 1.0, 1.0), (-1.0, 0.0, 1.0, 1.0), (1.0, 0.1, 0.96, 0.97), (2.6, 0.35, 0.86, 0.85), (3.8, 0.6, 0.7, 0.68),
        (4.6, 0.8, 0.52, 0.5), (5.2, 0.95, 0.33, 0.31), (5.65, 1.05, 0.1, 0.1)]


def nose(P, ox, oy, rng, d=-1):
    """the cockpit end: its windows high on the nose, the forward door open and dark, THE RADOME SWUNG UP ON ITS HINGE over the dead
    radar dish, the nose gear on its two wheels with the tow bar still on, a jack under the forward belly, the panel seams"""
    yc = yc_of(oy, 'nose'); X = lambda u: ox + d * u
    sec = lambda u: (lambda dz, ry, rz: (dz, ry * RF, rz * RF))(*interp(NOSE, u))
    body = [(X(u), yc, ZF + dz, ry * RF, rz * RF) for (u, dz, ry, rz) in NOSE if u <= 4.6]
    loft_x(P, 'hg_skin', body, 28)
    shell_x(P, 'hg_belly', X(-6.0), X(1.0), yc, ZF, RF + 0.012, 3.85, 5.57, 0.03, 16)
    seams(P, min(X(-6.0), X(0.5)), max(X(-6.0), X(0.5)), yc, ZF, RF)
    dz4, ry4, rz4 = sec(4.6); hz = ZF + dz4 + rz4; hu = 4.6                                                 # the radome's hinge, at its top
    ang = 1.45

    def swing(x, y, z):
        u = (x - ox) * d; du, dzz = u - hu, z - hz
        return (ox + d * (hu + du * math.cos(ang) - dzz * math.sin(ang)), y, hz + du * math.sin(ang) + dzz * math.cos(ang))
    loft_x(P, 'hg_radome', [(X(u), yc, ZF + dz, ry * RF, rz * RF) for (u, dz, ry, rz) in NOSE if u >= 4.6], 24, swing)
    P.tube_x('hg_bulk', min(X(4.6), X(4.64)), max(X(4.6), X(4.64)), yc, ZF + dz4, ry4 - 0.02, 24)              # the pressure bulkhead, bare
    P.tube_x('hg_dish', min(X(4.64), X(4.74)), max(X(4.64), X(4.74)), yc, ZF + dz4 + 0.1, 0.8, 24)             # the weather radar's flat dish
    P.bar('chrome', (X(4.64), yc, ZF + dz4 - 0.6), (X(4.64), yc, ZF + dz4 - 1.0), 0.05)
    on = lambda u, t: (X(u), yc + sec(u)[1] * math.cos(t), ZF + sec(u)[0] + sec(u)[2] * math.sin(t))
    for (ua, ub, t) in ((3.25, 3.6, 2.05), (3.68, 4.0, 2.0), (4.08, 4.34, 1.9), (4.38, 4.56, 1.7)):        # the cockpit's windows, a row of panes
        P.bar('aq_black', on(ua, t), on(ub, t), 0.2)
    dz1, ry1, rz1 = sec(1.3)                                                                                # THE FORWARD DOOR, open, dark
    shell_x(P, 'aq_black', X(0.8), X(1.85), yc, ZF + dz1, ry1 + 0.03, 2.62, 3.45, 0.05, 8)
    P.box('hg_skin', min(X(1.9), X(2.02)), max(X(1.9), X(2.02)), yc - RF - 1.05, yc - RF + 0.15, 2.6, 4.6)        # the door, swung forward against the skin
    u = 3.0; zb = ZF + sec(u)[0] - sec(u)[2]                                                                # THE NOSE GEAR
    P.bar('hg_gear', (X(u), yc, zb), (X(u), yc, 0.6), 0.09); P.bar('hg_gear', (X(u - 0.9), yc, zb + 0.1), (X(u), yc, 1.1), 0.05)
    for y in (yc - 0.38, yc + 0.38): P.wheel('aq_black', X(u), y, 0.55, 0.55, 0.3, 16)
    for s_ in (-1, 1): P.box('hg_belly', min(X(u - 1.0), X(u + 0.6)), max(X(u - 1.0), X(u + 0.6)), yc + s_ * 0.55 - 0.03, yc + s_ * 0.55 + 0.03, zb - 0.9, zb)
    P.bar('hg_tug', (X(u + 0.1), yc, 0.5), (X(5.9), yc - 0.4, 0.32), 0.07); P.wheel('aq_black', X(4.8), yc - 0.3, 0.22, 0.22, 0.12, 10)   # the tow bar
    P.box('hg_cover', min(X(3.7), X(3.75)), max(X(3.7), X(3.75)), yc - sec(3.7)[1] - 0.06, yc - sec(3.7)[1] - 0.02, ZF - 0.4, ZF + 0.5)   # a streamer
    tripod(P, X(-3.5), yc, ZF - RF)


def fuselage(P, ox, oy, rng):
    """a tile of the fuselage (so FFFFFF is one aircraft): the white skin and the grey belly, ONE BAY'S PANELS OFF on the side he sees, the
    frames and stringers primed green and the cargo deck inside; two tripod jacks under the belly; the panels taken off stacked beside"""
    yc = yc_of(oy, 'fuselage'); x0, x1 = ox - 6.0, ox + 6.0; b0, b1 = ox - 2.4, ox + 2.4
    for (a, b) in ((x0, b0), (b1, x1)): P.tube_x('hg_skin', a, b, yc, ZF, RF, 28)
    shell_x(P, 'hg_skin', b0, b1, yc, ZF, RF, 3.35, 1.75 + TAU, 0.05, 28)                                        # the bay: all but the window
    shell_x(P, 'aq_black', b0, b1, yc, ZF, RF - 0.25, -1.4, 1.95, 0.04, 14)                                    # the far side from inside
    shell_x(P, 'hg_belly', x0, x1, yc, ZF, RF + 0.012, 3.85, 5.57, 0.03, 16)
    for x in np.arange(b0 + 0.05, b1, 0.4): ring_bars(P, 'hg_frame', x, yc, ZF, RF - 0.08, 0.04, 16, 1.6, 3.5)  # the frames, where the skin is off
    for t in np.linspace(1.85, 3.25, 9):                                                                     # the stringers
        P.bar('hg_frame', (b0, yc + (RF - 0.04) * math.cos(t), ZF + (RF - 0.04) * math.sin(t)), (b1, yc + (RF - 0.04) * math.cos(t), ZF + (RF - 0.04) * math.sin(t)), 0.018)
    P.box('hg_uld', b0 + 0.5, b0 + 2.1, yc - 0.8, yc + 0.8, ZF - 0.64, ZF + 1.0)                                  # a container still on the deck
    P.box('hg_deck', b0, b1, yc - RF + 0.5, yc + RF - 0.5, ZF - 0.75, ZF - 0.68)                                # the cargo deck
    for x in np.arange(b0 + 0.3, b1, 0.6): P.box('chrome', x - 0.03, x + 0.03, yc - RF + 0.6, yc + RF - 0.6, ZF - 0.68, ZF - 0.64)   # its rollers
    seams(P, x0, b0, yc, ZF, RF); seams(P, b1, x1, yc, ZF, RF)
    P.box('stain', x0, x1, yc - RF * math.cos(0.35) - 0.02, yc - RF * math.cos(0.35) + 0.02, ZF - RF * math.sin(0.35) - 0.25, ZF - RF * math.sin(0.35))   # the grime line
    for x in (ox - 4.2, ox + 4.2): tripod(P, x, yc, ZF - RF)
    for k in range(6):                                                                                       # the panels taken off, stacked
        P.box('hg_skin_w' if k % 2 else 'hg_skin', ox - 1.6 + 0.05 * k, ox + 1.6 - 0.05 * k, oy + 0.3 + 0.03 * k, oy + 1.5 - 0.03 * k, 0.12 + k * 0.05, 0.16 + k * 0.05)
    P.box('bt_pallet', ox - 1.7, ox + 1.7, oy + 0.25, oy + 1.55, 0.0, 0.12)


TAIL = [(-6.0, 0.0, 1.0, 1.0), (-2.5, 0.0, 1.0, 1.0), (0.0, 0.4, 0.9, 0.88), (2.0, 1.0, 0.72, 0.68), (3.8, 1.6, 0.5, 0.46),
        (5.1, 2.0, 0.28, 0.26), (5.8, 2.2, 0.12, 0.12)]


def tail(P, ox, oy, rng, d=1):
    """the tail end (d the way it points: +1 east as COMBAT FOUR laid it, -1 its mirror): the cone sweeping up to the APU's exhaust, the fin
    and rudder a storey and a half over the floor, the stabilizers and elevators out to the tile's edges, the tail stand, a jack"""
    yc = yc_of(oy, 'tail'); X = lambda u: ox + d * u
    sec = lambda u: (lambda dz, ry, rz: (dz, ry * RF, rz * RF))(*interp(TAIL, u))
    loft_x(P, 'hg_skin', [(X(u), yc, ZF + dz, ry * RF, rz * RF) for (u, dz, ry, rz) in TAIL], 28)
    shell_x(P, 'hg_belly', X(-6.0), X(-2.5), yc, ZF, RF + 0.012, 3.85, 5.57, 0.03, 16)
    seams(P, min(X(-6.0), X(-2.5)), max(X(-6.0), X(-2.5)), yc, ZF, RF)
    P.tube_x('aq_black', min(X(5.78), X(5.86)), max(X(5.78), X(5.86)), yc, ZF + 2.2, 0.26, 12)                 # the APU's exhaust
    top = lambda u: ZF + sec(u)[0] + sec(u)[2] - 0.25
    prism_y_ccw(P, 'hg_skin', yc - 0.22, yc + 0.22, [(X(-0.8), top(-0.8)), (X(5.0), top(5.0)), (X(5.7), 13.6), (X(3.4), 13.6)])     # the fin
    prism_y_ccw(P, 'hg_belly', yc - 0.24, yc + 0.24, [(X(4.0), top(4.0) + 0.3), (X(5.0), top(5.0) + 0.3), (X(5.7), 13.5), (X(5.05), 13.5)])   # the rudder
    P.box('hg_seam', min(X(3.35), X(5.75)), max(X(3.35), X(5.75)), yc - 0.25, yc + 0.25, 13.6, 13.7)
    zs0, zs1 = ZF + 1.25, ZF + 1.5
    for s_ in (-1, 1):                                                                                       # the stabilizers, the elevators
        poly_ccw(P, 'hg_skin', [(X(1.0), yc + s_ * 1.9), (X(5.0), yc + s_ * 0.9), (X(5.55), yc + s_ * 5.5), (X(3.9), yc + s_ * 5.5)], zs0, zs1)
        poly_ccw(P, 'hg_belly', [(X(4.55), yc + s_ * 1.05), (X(5.15), yc + s_ * 0.95), (X(5.7), yc + s_ * 5.45), (X(5.2), yc + s_ * 5.45)], zs0 - 0.01, zs1 + 0.01)
    u = 3.2; P.bar('hg_jack', (X(u), yc, 0.0), (X(u), yc, ZF + sec(u)[0] - sec(u)[2]), 0.08)                    # the tail stand
    P.box('hg_jack', min(X(u - 0.6), X(u + 0.6)), max(X(u - 0.6), X(u + 0.6)), yc - 0.6, yc + 0.6, 0.0, 0.08)
    tripod(P, X(-4.0), yc, ZF - RF)


def skeleton(P, ox, ty0):
    """the wing's structure with its skin off, a tile of it (so it meets the next): spars north to south every 3 m, ribs east to west every
    2 m (thin: a man stands under them and must still be seen), a fuel line along a spar"""
    for x in (ox - 3.0, ox + 3.0): P.box('hg_frame', x - 0.07, x + 0.07, ty0, ty0 + 12.0, WZ0, WZ1)
    for y in np.arange(ty0 + 1.5, ty0 + 12.0, 3.0): P.box('hg_frame', ox - 6.0, ox + 6.0, y - 0.035, y + 0.035, WZ0 + 0.06, WZ1 - 0.06)
    P.bar('hg_pipe', (ox - 2.8, ty0, WZ0 + 0.1), (ox - 2.8, ty0 + 12.0, WZ0 + 0.1), 0.04)


def wing(P, ox, oy, rng):
    """UNDER THE WING: the wing's bare structure overhead casting its grid on the floor, a wing jack under a spar, the bowser's hose across
    the tile (so it runs on under the next), a drip tray, a work stand on its casters, the skin panels stacked on a dolly"""
    ty0 = ty0_of(oy, 'wing'); skeleton(P, ox, ty0)
    tripod(P, ox - 3.0, oy + 1.2, WZ0, 1.0); tripod(P, ox + 3.0, oy + 5.6, WZ0, 1.0)
    xs = np.linspace(ox - 6.0, ox + 6.0, 25); ys = oy + 0.2 + 0.35 * np.sin((xs - ox + 6.0) / 12.0 * 2 * TAU)     # the hose: same y at both ends
    for i in range(24): P.bar('rubber', (xs[i], ys[i], 0.06), (xs[i + 1], ys[i + 1], 0.06), 0.06)
    P.box('fd_skid', ox + 0.4, ox + 2.2, oy + 6.0, oy + 7.2, 0.0, 0.12); P.box('aq_black', ox + 0.5, ox + 2.1, oy + 6.1, oy + 7.1, 0.12, 0.13)   # a drip tray
    sx0, sx1, sy0, sy1, sz = ox + 1.8, ox + 4.2, oy + 1.4, oy + 2.6, 2.7                                       # a work stand
    for (u, v) in ((sx0, sy0), (sx1, sy0), (sx0, sy1), (sx1, sy1)):
        P.box('hg_stand', u - 0.05, u + 0.05, v - 0.05, v + 0.05, 0.15, sz); P.drum('aq_black', u, v, 0.0, 0.15, 0.08, 8)
    P.box('hg_grate', sx0, sx1, sy0, sy1, sz, sz + 0.06)
    for (a, b) in (((sx0, sy0), (sx1, sy0)), ((sx1, sy0), (sx1, sy1)), ((sx0, sy1), (sx1, sy1))):
        P.bar('hg_stand', (a[0], a[1], sz + 1.0), (b[0], b[1], sz + 1.0), 0.03); P.bar('hg_stand', (a[0], a[1], sz), (a[0], a[1], sz + 1.0), 0.03)
    for k in range(9): P.box('hg_stand', sx0 - 0.9 + 0.1 * k, sx0 - 0.7 + 0.1 * k, sy0 + 0.2, sy1 - 0.2, sz * k / 9, sz * k / 9 + 0.04)
    P.box('hg_dolly', ox - 5.5, ox - 2.9, oy + 6.6, oy + 7.8, 0.15, 0.3)                                       # the skin panels, stacked
    for k in range(7): P.box('hg_skin_w' if k % 3 else 'hg_skin', ox - 5.45 + 0.04 * k, ox - 2.95 - 0.04 * k, oy + 6.65, oy + 7.75, 0.3 + k * 0.05, 0.34 + k * 0.05)
    for (u, v) in ((ox - 5.3, oy + 6.7), (ox - 3.1, oy + 6.7), (ox - 5.3, oy + 7.7), (ox - 3.1, oy + 7.7)): P.drum('aq_black', u, v, 0.0, 0.15, 0.1, 8)


def engine(P, ox, oy, rng, d=-1):
    """AN ENGINE under the wing (d the way its intake faces, the nose's way): the wing's bare structure over it, the pylon, the turbofan's
    intake and the fan inside it, ITS FAN COWL DOORS PROPPED OPEN on their rods, the fan case and its lines and boxes, the thrust reverser,
    the core's nozzle and plug; a drip tray under it"""
    ty0 = ty0_of(oy, 'engine'); skeleton(P, ox, ty0)
    yc, zc = yc_of(oy, 'engine'), 2.35; X = lambda u: ox + d * u
    P.box('hg_belly', min(X(-1.6), X(1.8)), max(X(-1.6), X(1.8)), yc - 0.18, yc + 0.18, zc + 1.45, WZ0 + 0.05)    # the pylon
    loft_x(P, 'hg_skin', [(X(u), yc, zc, r, r) for (u, r) in ((2.3, 1.5), (2.8, 1.52), (3.2, 1.42))], 28)       # the intake's lip
    P.tube_x('aq_black', min(X(3.15), X(3.22)), max(X(3.15), X(3.22)), yc, zc, 1.3, 24)
    loft_x(P, 'chrome', [(X(u), yc, zc, r, r) for (u, r) in ((3.0, 0.38), (3.35, 0.2), (3.55, 0.03))], 14)      # the spinner
    for k in range(18):
        a = TAU * k / 18; P.bar('hg_fan', (X(3.1), yc + 0.35 * math.cos(a), zc + 0.35 * math.sin(a)), (X(3.12), yc + 1.25 * math.cos(a + 0.12), zc + 1.25 * math.sin(a + 0.12)), 0.05)
    P.tube_x('chrome', min(X(-0.2), X(2.3)), max(X(-0.2), X(2.3)), yc, zc, 1.36, 28)                          # the fan case, the cowl off
    for (u, t, s) in ((0.6, 3.6, 0.45), (1.5, 3.9, 0.35), (0.2, 4.3, 0.3)):                                   # its boxes and lines (the side he sees)
        cy, cz = yc + 1.38 * math.cos(t), zc + 1.38 * math.sin(t); P.box('hg_core', min(X(u), X(u + 0.7)), max(X(u), X(u + 0.7)), cy - s / 2, cy + s / 2, cz - s / 2, cz + s / 2)
    for t in (3.0, 3.3, 3.7): P.bar('hg_pipe', (X(-0.1), yc + 1.4 * math.cos(t), zc + 1.4 * math.sin(t)), (X(2.2), yc + 1.4 * math.cos(t + 0.15), zc + 1.4 * math.sin(t + 0.15)), 0.035)
    loft_x(P, 'hg_skin', [(X(u), yc, zc, r, r) for (u, r) in ((-2.0, 1.22), (-1.0, 1.42), (-0.2, 1.5))], 28)    # the thrust reverser
    loft_x(P, 'hg_core', [(X(u), yc, zc - 0.05, r, r) for (u, r) in ((-2.9, 0.62), (-2.0, 0.85))], 20)         # the core's nozzle
    loft_x(P, 'hg_core', [(X(u), yc, zc - 0.05, r, r) for (u, r) in ((-3.5, 0.04), (-2.9, 0.4))], 14)          # the plug
    hy, hz = yc, zc + 1.55                                                                                   # THE COWL DOORS, hinged at the top
    for (t0, t1, ang) in ((1.62, 4.65, -0.8), (-1.52, 1.52, 0.8)):
        arc = lambda r: [(hy + r * math.cos(t) * math.cos(ang) - (r * math.sin(t) + zc - hz) * math.sin(ang),
                          hz + r * math.cos(t) * math.sin(ang) + (r * math.sin(t) + zc - hz) * math.cos(ang)) for t in np.linspace(t0, t1, 16)]
        pts = arc(1.55); P.prism_x('hg_belly', min(X(-0.2), X(2.3)), max(X(-0.2), X(2.3)), pts + arc(1.5)[::-1])
        e = pts[-1] if ang < 0 else pts[0]; P.bar('chrome', (X(1.0), e[0], e[1]), (X(1.0), yc + (1.3 if ang > 0 else -1.3), zc), 0.03)   # its hold-open rod
    P.box('fd_skid', min(X(-2.5), X(2.5)), max(X(-2.5), X(2.5)), yc - 1.3, yc + 1.3, 0.0, 0.1); P.box('aq_black', min(X(-2.4), X(2.4)), max(X(-2.4), X(2.4)), yc - 1.2, yc + 1.2, 0.1, 0.11)


def tug(P, ox, oy, rng):
    """a tow tractor, low and heavy: its yellow body, the cab with its roll cage at one end, four big wheels, the hitch; the tow bar it
    left beside it on its two little wheels, the chocks"""
    x0, x1, y0, y1 = ox - 3.1, ox + 3.1, oy + 0.6, oy + 3.2
    for x in (x0 + 0.9, x1 - 0.9):
        for y in (y0 + 0.15, y1 - 0.15): P.wheel('aq_black', x, y, 0.6, 0.6, 0.45, 16)
    P.box('hg_tug', x0, x1, y0 + 0.4, y1 - 0.4, 0.35, 1.25); P.box('hg_tug_d', x0 + 0.1, x1 - 1.8, y0 + 0.45, y1 - 0.45, 1.25, 1.3)
    for x in (x0 + 0.9, x1 - 0.9): P.box('hg_tug', x - 0.75, x + 0.75, y0, y1, 1.0, 1.25)                     # the wheel arches
    P.box('hg_tug', x1 - 1.7, x1 - 0.2, y0 + 0.5, y1 - 0.5, 1.25, 1.65); P.box('rubber', x1 - 1.5, x1 - 0.9, y0 + 0.9, y1 - 0.9, 1.65, 1.95)   # the seat
    for (u, v) in ((x1 - 1.7, y0 + 0.5), (x1 - 0.2, y0 + 0.5), (x1 - 1.7, y1 - 0.5), (x1 - 0.2, y1 - 0.5)): P.bar('hg_tug_d', (u, v, 1.25), (u, v, 2.6), 0.05)
    P.box('hg_tug_d', x1 - 1.75, x1 - 0.15, y0 + 0.45, y1 - 0.45, 2.6, 2.66)
    for x in (x0, x1): P.box('rubber', x - 0.12, x, y0 + 0.5, y1 - 0.5, 0.4, 0.8)
    P.box('chrome', x0 - 0.35, x0 - 0.1, (y0 + y1) / 2 - 0.15, (y0 + y1) / 2 + 0.15, 0.5, 0.65); P.drum('aq_black', x1 - 1.0, (y0 + y1) / 2, 2.66, 2.85, 0.12, 10)
    P.bar('hg_tug', (ox - 3.2, oy + 4.1, 0.35), (ox + 2.6, oy + 4.3, 0.35), 0.07)                             # the tow bar
    for y in (oy + 3.9, oy + 4.5): P.wheel('aq_black', ox - 0.3, y, 0.22, 0.22, 0.12, 10)
    for k in range(3): P.box('hg_tug', ox + 1.0 + k * 0.6, ox + 1.35 + k * 0.6, oy + 0.1, oy + 0.4, 0.0, 0.2)   # chocks


def gpu(P, ox, oy, rng):
    """A POWER CART and an air start cart on their trailers: louvres, the output cable coiled on the floor, the start cart's fat duct"""
    for (x0, x1, m, zt) in ((ox - 3.4, ox - 0.4, 'hg_gpu', 1.8), (ox + 0.4, ox + 3.4, 'hg_air', 1.6)):
        y0, y1 = oy + 0.7, oy + 2.4
        for x in (x0 + 0.45, x1 - 0.45):
            for y in (y0 + 0.05, y1 - 0.05): P.wheel('aq_black', x, y, 0.32, 0.32, 0.2, 12)
        P.box('hg_dolly', x0, x1, y0 + 0.15, y1 - 0.15, 0.35, 0.48); P.box(m, x0 + 0.1, x1 - 0.1, y0 + 0.2, y1 - 0.2, 0.48, zt)
        for z in np.arange(0.7, zt - 0.2, 0.12): P.box('hg_tug_d', x0 + 0.4, x0 + 1.6, y0 + 0.18, y0 + 0.2, z, z + 0.04)
        xt = x0 - 0.35 if x0 < ox else x1 + 0.35; P.bar('hg_dolly', (x0 if x0 < ox else x1, (y0 + y1) / 2, 0.42), (xt, (y0 + y1) / 2 + 0.3, 0.15), 0.05)   # the tongue
    for k in range(4): ring_xy(P, 'rubber', ox - 1.2, oy + 3.3, 0.55 - 0.06 * k, 0.04 + 0.06 * k)                # the cable, coiled
    P.bar('rubber', (ox - 2.0, oy + 2.0, 1.2), (ox - 1.6, oy + 3.0, 0.08), 0.04)
    for k in range(5): P.bar('rubber', (ox + 1.0 + k * 0.4, oy + 2.4 + 0.5 * math.sin(k), 0.15), (ox + 1.4 + k * 0.4, oy + 2.4 + 0.5 * math.sin(k + 1), 0.15), 0.15)   # the duct


def ring_xy(P, m, cx, cy, r, z, rr=0.035, n=18):
    pts = [(cx + r * math.cos(t), cy + r * math.sin(t), z) for t in np.linspace(0, TAU, n + 1)]
    for a, b in zip(pts[:-1], pts[1:]): P.bar(m, a, b, rr)


def stairs(P, ox, oy, rng):
    """towable boarding stairs: the base on four wheels, sixteen treads up to a platform at a door's sill, the rails both sides"""
    x0, x1, y0, y1, zt = ox - 3.4, ox + 1.7, oy + 0.9, oy + 2.5, 4.4
    for x in (x0 + 0.4, x1 + 0.9):
        for y in (y0 - 0.05, y1 + 0.05): P.wheel('aq_black', x, y, 0.35, 0.35, 0.2, 12)
    P.box('hg_stairs_d', x0, x1 + 1.4, y0 + 0.1, y1 - 0.1, 0.4, 0.62)
    for k in range(16):
        t = k / 15.0; x = x0 + 0.2 + t * (x1 - x0 - 0.2); z = 0.62 + t * (zt - 0.62)
        P.box('hg_stairs', x - 0.16, x + 0.16, y0 + 0.08, y1 - 0.08, z - 0.05, z)
    for y in (y0 + 0.05, y1 - 0.05):
        P.bar('hg_stairs_d', (x0 + 0.1, y, 0.62), (x1, y, zt), 0.07); P.bar('chrome', (x0 + 0.1, y, 1.6), (x1, y, zt + 1.0), 0.03)
        P.bar('chrome', (x0 + 0.1, y, 0.62), (x0 + 0.1, y, 1.6), 0.03)
    P.box('hg_stairs', x1, x1 + 1.35, y0, y1, zt - 0.08, zt)
    for (u, v) in ((x1 + 1.3, y0 + 0.05), (x1 + 1.3, y1 - 0.05), (x1, y0 + 0.05), (x1, y1 - 0.05)): P.bar('hg_stairs_d', (u, v, 0.62), (u, v, zt), 0.06)
    for (a, b) in (((x1, y0 + 0.05), (x1 + 1.3, y0 + 0.05)), ((x1, y1 - 0.05), (x1 + 1.3, y1 - 0.05))): P.bar('chrome', (a[0], a[1], zt + 1.0), (b[0], b[1], zt + 1.0), 0.03)
    P.bar('hg_stairs_d', (x0, (y0 + y1) / 2, 0.5), (x0 - 0.3, (y0 + y1) / 2, 0.15), 0.05)


def carts(P, ox, oy, rng):
    """parts carts, picked over: three carts of two shelves (a tyre, boxes, a brake), a pallet of crates, a bin knocked over"""
    for k, (dx, dy) in enumerate(((-3.3, 0.6), (-1.8, 1.3), (-0.2, 0.6))):
        x, y = ox + dx, oy + dy
        for (u, v) in ((x, y), (x + 1.2, y), (x, y + 0.7), (x + 1.2, y + 0.7)): P.bar('hg_cart', (u, v, 0.1), (u, v, 1.0), 0.025); P.drum('aq_black', u, v, 0.0, 0.1, 0.06, 8)
        for z in (0.3, 0.95): P.box('hg_cart', x, x + 1.2, y, y + 0.7, z - 0.04, z)
        if k == 0: P.wheel('aq_black', x + 0.6, y + 0.35, 0.95 + 0.45, 0.45, 0.25, 16)
        if k == 1: P.drum('chrome', x + 0.4, y + 0.35, 0.95, 1.15, 0.28, 14); P.box('gr_crate', x + 0.75, x + 1.15, y + 0.1, y + 0.6, 0.95, 1.25)
        P.box('gr_coldbox' if k else 'gr_crate', x + 0.1, x + 0.7, y + 0.1, y + 0.6, 0.3, 0.55)
    P.box('bt_pallet', ox + 1.4, ox + 2.6, oy + 0.6, oy + 1.6, 0.0, 0.14)
    for i in range(5): P.box('gr_crate', ox + 1.45 + (i % 2) * 0.58, ox + 2.0 + (i % 2) * 0.58, oy + 0.65 + (i // 2 % 2) * 0.48, oy + 1.1 + (i // 2 % 2) * 0.48, 0.14 + (i // 4) * 0.45, 0.58 + (i // 4) * 0.45)
    P.poly('gr_coldbox', [(ox + 2.0, oy + 2.0), (ox + 2.6, oy + 2.1), (ox + 2.5, oy + 2.6), (ox + 1.9, oy + 2.5)], 0.0, 0.35)
    for i in range(4): P.box('chrome', ox + 2.8 + i * 0.12, ox + 2.88 + i * 0.12, oy + 2.2, oy + 2.3 + 0.1 * i, 0.0, 0.05)


def dollies(P, ox, oy, rng):
    """cargo dollies hitched in a train (so the hitches make slow going): three roller beds, an aluminium container on the first, the second
    empty, a netted pallet on the third"""
    for k in range(3):
        x0 = ox - 5.4 + k * 3.6; x1 = x0 + 3.0; y0, y1 = oy + 0.7, oy + 2.9
        for x in (x0 + 0.4, x1 - 0.4):
            for y in (y0 + 0.1, y1 - 0.1): P.wheel('aq_black', x, y, 0.25, 0.25, 0.16, 12)
        P.box('hg_dolly', x0, x1, y0 + 0.15, y1 - 0.15, 0.32, 0.45)
        for x in np.arange(x0 + 0.15, x1 - 0.1, 0.25): P.box('rubber', x - 0.04, x + 0.04, y0 + 0.25, y1 - 0.25, 0.45, 0.5)
        for y in (y0 + 0.15, y1 - 0.25): P.box('hg_tug', x0, x1, y, y + 0.1, 0.45, 0.62)
        if k < 2: P.bar('hg_dolly', (x1, (y0 + y1) / 2, 0.38), (x1 + 0.6, (y0 + y1) / 2, 0.38), 0.05)
        if k == 0:                                                                                           # the container
            prism_y_ccw(P, 'hg_uld', y0 + 0.4, y1 - 0.4, [(x0 + 0.5, 0.5), (x1 - 0.5, 0.5), (x1 - 0.5, 1.0), (x1 - 0.05, 1.4), (x1 - 0.05, 2.1), (x0 + 0.5, 2.1)])
            for z in np.arange(0.7, 2.0, 0.25): P.box('aq_black', x0 + 0.55, x1 - 0.55, y0 + 0.36, y0 + 0.4, z, z + 0.02)
        if k == 2:                                                                                           # the netted pallet
            P.box('hg_tarp', x0 + 0.3, x1 - 0.3, y0 + 0.35, y1 - 0.35, 0.5, 1.4)
            for x in np.arange(x0 + 0.35, x1 - 0.3, 0.3): P.box('aq_black', x, x + 0.02, y0 + 0.33, y0 + 0.35, 0.5, 1.4)
            for z in np.arange(0.6, 1.4, 0.3): P.box('aq_black', x0 + 0.3, x1 - 0.3, y0 + 0.33, y0 + 0.35, z, z + 0.02)


def toolbox(P, ox, oy, rng):
    """A TOOL BOX: the red roll cabinet and its top chest, a drawer pulled out, the creeper on the floor, the compressor and its hose,
    aircraft tyres stacked, two drums"""
    x0, x1, y0, y1 = ox - 3.5, ox - 1.9, oy + 0.9, oy + 1.6
    P.box('hg_chest', x0, x1, y0, y1, 0.15, 1.05); P.box('hg_chest', x0 + 0.05, x1 - 0.05, y0 + 0.05, y1 - 0.05, 1.05, 1.5)
    for z in np.arange(0.25, 1.45, 0.15): P.box('aq_black', x0 + 0.06, x1 - 0.06, y0 - 0.01, y0, z, z + 0.015)
    P.box('hg_chest', x0 + 0.1, x1 - 0.1, y0 - 0.45, y0, 0.78, 0.9); P.box('chrome', x0 + 0.15, x1 - 0.15, y0 - 0.4, y0 - 0.05, 0.9, 0.92)
    for (u, v) in ((x0 + 0.1, y0 + 0.1), (x1 - 0.1, y0 + 0.1), (x0 + 0.1, y1 - 0.1), (x1 - 0.1, y1 - 0.1)): P.drum('aq_black', u, v, 0.0, 0.15, 0.07, 8)
    P.box('hg_cart', ox - 3.6, ox - 2.6, oy + 2.1, oy + 2.55, 0.08, 0.13)                                        # the creeper
    cx, cy = ox - 1.2, oy + 1.2                                                                              # the compressor
    P.tube_x('hg_tug', cx - 0.7, cx + 0.7, cy, 0.55, 0.32, 16); P.box('hg_tug_d', cx - 0.4, cx + 0.3, cy - 0.25, cy + 0.25, 0.85, 1.25)
    for x in (cx - 0.5, cx + 0.5): P.box('aq_black', x - 0.05, x + 0.05, cy - 0.3, cy + 0.3, 0.0, 0.25)
    for k in range(3): ring_xy(P, 'hg_pipe', cx + 0.3, cy + 1.2, 0.45 - 0.05 * k, 0.03 + 0.04 * k, 0.025)
    for k in range(4): P.drum('aq_black', ox + 1.0, oy + 1.4, k * 0.36, k * 0.36 + 0.34, 0.6, 20); P.drum('chrome', ox + 1.0, oy + 1.4, k * 0.36 + 0.34, k * 0.36 + 0.35, 0.3, 14)
    P.wheel('aq_black', ox + 2.6, oy + 1.0, 0.6, 0.6, 0.34, 18); P.drum('chrome', ox + 2.6, oy + 1.0, 0.25, 0.95, 0.08, 8)
    for (x, y) in ((ox + 2.3, oy + 2.4), (ox + 3.0, oy + 2.6)): P.drum('fd_drum_r', x, y, 0.0, 0.9, 0.29, 16); P.drum('aq_black', x, y, 0.88, 0.9, 0.27, 16)


def enginestand(P, ox, oy, rng):
    """A SPARE ENGINE on its transport stand: the cradle and its casters, the fan case, the core, the nozzle, the intake capped red, a
    tarp half off it"""
    yc, zc = oy + 1.9, 1.85
    for y in (yc - 0.95, yc + 0.95): P.box('hg_tug', ox - 3.0, ox + 3.0, y - 0.1, y + 0.1, 0.3, 0.48)
    for x in (ox - 2.6, ox + 2.6):
        P.box('hg_tug', x - 0.1, x + 0.1, yc - 1.0, yc + 1.0, 0.3, 0.48)
        for y in (yc - 0.95, yc + 0.95): P.drum('aq_black', x, y, 0.0, 0.3, 0.16, 10)
    for x in (ox - 1.2, ox + 1.4):
        for y in (yc - 0.95, yc + 0.95): P.bar('hg_tug', (x, y, 0.48), (x, yc + (y - yc) * 0.4, zc - 0.6), 0.07)
    P.tube_x('chrome', ox + 0.7, ox + 2.5, yc, zc, 1.25, 28); P.tube_x('hg_cover', ox + 2.5, ox + 2.62, yc, zc, 1.27, 28)   # the fan case, its cap
    P.tube_x('hg_core', ox - 2.0, ox + 0.7, yc, zc, 0.75, 20); loft_x(P, 'hg_core', [(ox - 2.9, yc, zc, 0.45, 0.45), (ox - 2.0, yc, zc, 0.7, 0.7)], 18)
    for t in (2.6, 3.0, 3.5): P.bar('hg_pipe', (ox - 1.9, yc + 0.78 * math.cos(t), zc + 0.78 * math.sin(t)), (ox + 0.7, yc + 0.78 * math.cos(t + 0.2), zc + 0.78 * math.sin(t + 0.2)), 0.03)
    shell_x(P, 'hg_tarp', ox - 1.8, ox + 0.5, yc, zc, 0.84, 0.2, 2.6, 0.03, 14)
    P.poly('hg_tarp', [(ox - 1.2, yc - 1.1), (ox + 0.2, yc - 1.15), (ox + 0.3, yc - 0.85), (ox - 1.1, yc - 0.8)], 0.0, 0.04)


def crib(P, ox, oy, rng):
    """A TOOL CRIB a tile long along the wall: its chain-link cage on steel posts, the window and its shelf, the padlocked door, shelving
    and bins inside, the sign-out board"""
    x0, x1, y0, y1, zt = ox - 6.0, ox + 6.0, oy + 0.9, oy + 8.0, 3.0
    for x in (x0 + 0.05, ox - 2.0, ox + 2.0, x1 - 0.05):
        for y in (y0, y1): P.box('bt_frame', x - 0.05, x + 0.05, y - 0.05, y + 0.05, 0.0, zt)
    for y in (y0, y1): P.box('bt_frame', x0, x1, y - 0.04, y + 0.04, zt - 0.06, zt)
    for x in (x0 + 0.05, x1 - 0.05): P.box('bt_frame', x - 0.04, x + 0.04, y0, y1, zt - 0.06, zt)
    for x in np.arange(x0 + 0.1, x1, 0.16):                                                                 # the chain link (the face he sees)
        if ox - 0.6 < x < ox + 0.6: continue
        P.box('hg_mesh', x - 0.008, x + 0.008, y0 - 0.005, y0 + 0.005, 0.05, zt - 0.06)
    for z in np.arange(0.1, zt - 0.06, 0.16): P.box('hg_mesh', x0, ox - 0.6, y0 - 0.005, y0 + 0.005, z, z + 0.012); P.box('hg_mesh', ox + 0.6, x1, y0 - 0.005, y0 + 0.005, z, z + 0.012)
    for x in (x0 + 0.05, x1 - 0.05):
        for y in np.arange(y0 + 0.1, y1, 0.16): P.box('hg_mesh', x - 0.005, x + 0.005, y - 0.008, y + 0.008, 0.05, zt - 0.06)
    P.box('hg_cart', ox - 0.6, ox + 0.6, y0 - 0.3, y0 + 0.1, 1.0, 1.06)                                       # the window's shelf
    for z in np.arange(1.06, zt - 0.06, 0.16): P.box('chrome', ox - 0.6, ox + 0.6, y0 - 0.005, y0 + 0.005, z, z + 0.012)   # its roll-down grille
    P.box('chrome', ox + 3.2, ox + 3.3, y0 - 0.06, y0, 1.0, 1.15)                                              # the padlock on the door
    for k in range(4):                                                                                       # the shelving inside, its bins
        sx = x0 + 0.6 + k * 2.9
        for z in (0.4, 1.1, 1.8, 2.5):
            P.box('hg_cart', sx, sx + 2.4, y1 - 0.9, y1 - 0.1, z - 0.04, z)
            for i in range(5): P.box(('hg_chest', 'gr_coldbox', 'hg_tug', 'gr_crate')[(i + k + int(z * 3)) % 4], sx + 0.1 + i * 0.46, sx + 0.45 + i * 0.46, y1 - 0.85, y1 - 0.4, z, z + 0.25)
    P.box('white', ox - 4.6, ox - 3.2, y0 - 0.03, y0 - 0.01, 1.2, 2.1)                                          # the sign-out board
    for z in np.arange(1.3, 2.05, 0.1): P.box('aq_black', ox - 4.5, ox - 3.3, y0 - 0.04, y0 - 0.03, z, z + 0.01)


def munitions(P, ox, oy, rng):
    """A MUNITIONS TRAILER: its low bed on four wheels, three bombs on their cradles (a yellow band, no stencils), a rack of two missiles
    beside it, ammunition cans"""
    x0, x1, y0, y1 = ox - 2.4, ox + 1.6, oy + 0.7, oy + 2.4
    for x in (x0 + 0.5, x1 - 0.5):
        for y in (y0 - 0.05, y1 + 0.05): P.wheel('aq_black', x, y, 0.3, 0.3, 0.2, 12)
    P.box('hg_mun', x0, x1, y0, y1, 0.35, 0.5); P.bar('hg_mun', (x0, (y0 + y1) / 2, 0.42), (x0 - 1.0, (y0 + y1) / 2, 0.3), 0.05)
    for (y, z) in ((y0 + 0.45, 0.85), (y1 - 0.45, 0.85), ((y0 + y1) / 2, 1.3)):
        for x in (x0 + 0.8, x1 - 0.9): P.box('hg_tug_d', x - 0.06, x + 0.06, y - 0.25, y + 0.25, 0.5, z - 0.2)
        P.tube_x('hg_bomb', x0 + 0.3, x1 - 0.6, y, z, 0.24, 16)
        loft_x(P, 'hg_bomb', [(x1 - 0.6, y, z, 0.24, 0.24), (x1 - 0.1, y, z, 0.12, 0.12), (x1 + 0.1, y, z, 0.03, 0.03)], 14)
        loft_x(P, 'hg_bomb', [(x0 - 0.3, y, z, 0.1, 0.1), (x0 + 0.3, y, z, 0.24, 0.24)], 14)
        shell_x(P, 'hg_band', x1 - 0.95, x1 - 0.8, y, z, 0.245, 0.0, TAU, 0.02, 18)
        for a in (0.785, 2.356, 3.927, 5.498): P.bar('hg_bomb', (x0 - 0.2, y, z), (x0 - 0.2, y + 0.32 * math.cos(a), z + 0.32 * math.sin(a)), 0.02)
    rx0, rx1, ry = ox - 2.2, ox + 1.6, oy + 3.3                                                                # the missile rack
    for x in (rx0 + 0.3, rx1 - 0.3): P.box('hg_mun', x - 0.05, x + 0.05, ry - 0.4, ry + 0.4, 0.0, 1.0)
    for z in (0.5, 0.9):
        P.tube_x('hg_missile', rx0, rx1, ry, z, 0.09, 10); loft_x(P, 'hg_missile', [(rx1, ry, z, 0.09, 0.09), (rx1 + 0.4, ry, z, 0.01, 0.01)], 10)
        for a in (0.785, 2.356): P.bar('hg_missile', (rx0 + 0.2, ry, z), (rx0 + 0.2, ry + 0.22 * math.cos(a), z + 0.22 * math.sin(a)), 0.015)
    for k in range(4): P.box('hg_mun', ox + 2.0 + (k % 2) * 0.5, ox + 2.4 + (k % 2) * 0.5, oy + 0.9 + (k // 2) * 0.35, oy + 1.2 + (k // 2) * 0.35, 0.0, 0.3)


def wall_ew(P, ox, oy, rng):
    """the hangar's corrugated steel siding a tile long over its concrete curb: the corrugations, the girts, a strip of dirty translucent
    panels high up, the cap, rust run down"""
    P.box('bt_wall', ox - 6.0, ox + 6.0, oy, oy + 0.3, 0.0, 0.6)
    P.box('hg_wall', ox - 6.0, ox + 6.0, oy + 0.05, oy + 0.25, 0.6, WALL_H)
    for x in np.arange(ox - 5.9, ox + 6.0, 0.25): P.box('hg_wall_d', x - 0.03, x + 0.03, oy + 0.03, oy + 0.05, 0.6, WALL_H)
    for z in (1.9, 3.3): P.box('hg_wall_d', ox - 6.0, ox + 6.0, oy + 0.02, oy + 0.05, z, z + 0.06)
    P.box('gr_frost', ox - 6.0, ox + 6.0, oy + 0.025, oy + 0.05, 3.7, 4.2)
    P.box('pd_cap', ox - 6.0, ox + 6.0, oy - 0.02, oy + 0.32, WALL_H, WALL_H + 0.05)
    for _ in range(9): u = ox + rng.uniform(-5.8, 5.5); P.box('fd_runstain', u, u + rng.uniform(0.1, 0.35), oy + 0.015, oy + 0.025, rng.uniform(0.6, 2.0), rng.uniform(2.4, 4.4))


def wall_ns(P, ox, oy, rng):
    P.box('hg_wall', ox - 0.15, ox + 0.15, oy, oy + 12.0, 0.0, WALL_H); P.box('pd_cap', ox - 0.17, ox + 0.17, oy, oy + 12.0, WALL_H, WALL_H + 0.05)


JET_F = dict(nose=nose, fuselage=fuselage, tail=tail, tail_m=lambda P, x, y, r: tail(P, x, y, r, -1), nose_m=lambda P, x, y, r: nose(P, x, y, r, 1),
             wing=wing, engine=engine, engine_m=lambda P, x, y, r: engine(P, x, y, r, 1))
KIT_F = dict(crib=crib, munitions=munitions, tug=tug, gpu=gpu, stairs=stairs, carts=carts, dollies=dollies, toolbox=toolbox, enginestand=enginestand,
             wall_ew=wall_ew, wall_ns=wall_ns)


def hg_jet_parts(P, rng):
    for k, f in JET_F.items(): f(P, *JET_AT[k], rng)


def hg_kit_parts(P, rng):
    for k, f in KIT_F.items(): f(P, *KIT_AT[k], rng)


def hg_mats(bpy, NF, F, M, which):
    if which not in ('hg_jet', 'hg_kit', 'tun_pieces'): return
    if which in ('hg_jet', 'hg_kit'): GR.gr_mats(bpy, NF, F, M, 'gr_hall')
    m = lambda n, role, step, mul: NF.material(bpy, n, role, step, mul)
    M.update(hg_skin=m('in_hg_skin_white', 'clay_bone', 3, 0.9), hg_belly=m('in_hg_belly_grey', 'tape_grey', 2, 0.94), hg_seam=m('in_hg_panel_seam', 'tape_grey', 1, 1.0),
             hg_frame=m('in_hg_primer_green', 'metal_painted', 3, 0.92), hg_cap=m('in_hg_spar_cap', 'chrome', 2, 0.95), hg_skin_w=m('in_hg_wing_skin', 'tape_grey', 3, 0.9),
             hg_deck=m('in_hg_cargo_deck', 'tape_grey', 1, 1.0), hg_radome=m('in_hg_radome', 'tape_grey', 1, 1.0), hg_bulk=m('in_hg_bulkhead', 'metal_painted', 2, 0.95),
             hg_dish=m('in_hg_radar_dish', 'tape_grey', 3, 0.9), hg_gear=m('in_hg_gear_strut', 'chrome', 1, 1.0), hg_jack=m('in_hg_jack_red', 'clay_rust', 3, 0.92),
             hg_jack_d=m('in_hg_jack_pad', 'rubber', 2, 1.0), hg_pipe=m('in_hg_line_brass', 'clay_mustard', 1, 1.0), hg_fan=m('in_hg_fan_blade', 'chrome', 0, 1.0),
             hg_core=m('in_hg_engine_core', 'rubber', 2, 1.0), hg_tug=m('in_hg_gse_yellow', 'clay_mustard', 2, 0.95), hg_tug_d=m('in_hg_gse_dark', 'rubber', 1, 1.0),
             hg_gpu=m('in_hg_gpu_white', 'clay_bone', 2, 0.95), hg_air=m('in_hg_asu_grey', 'tape_grey', 2, 0.95), hg_stairs=m('in_hg_stairs', 'tape_grey', 3, 0.9),
             hg_stairs_d=m('in_hg_stairs_frame', 'clay_mustard', 1, 1.0), hg_cart=m('in_hg_cart_teal', 'clay_teal', 2, 0.95), hg_dolly=m('in_hg_dolly', 'tape_grey', 1, 1.0),
             hg_uld=m('in_hg_uld_alu', 'chrome', 2, 0.95), hg_tarp=m('in_hg_tarp', 'clay_teal', 3, 0.9), hg_chest=m('in_hg_chest_red', 'clay_rust', 2, 0.95),
             hg_cover=m('in_hg_cover_red', 'clay_rust', 3, 0.92), hg_mesh=m('in_hg_chainlink', 'chrome', 1, 1.0), hg_mun=m('in_hg_trailer_olive', 'metal_painted', 2, 0.95),
             hg_bomb=m('in_hg_bomb_olive', 'metal_painted', 1, 1.0), hg_band=m('in_hg_bomb_band', 'clay_mustard', 3, 0.92), hg_missile=m('in_hg_missile', 'tape_grey', 3, 0.9),
             hg_wall=m('in_hg_siding', 'tape_grey', 2, 0.94), hg_wall_d=m('in_hg_siding_rib', 'tape_grey', 1, 1.0), hg_stand=m('in_hg_stand', 'clay_mustard', 2, 0.95),
             hg_grate=m('in_hg_grate', 'rubber', 2, 1.0), hg_lamp=m('in_hg_lamp_housing', 'chrome', 1, 1.0))


TG.PARTS['hg_jet'] = hg_jet_parts
TG.PARTS['hg_kit'] = hg_kit_parts
TG.MAT_HOOKS.append(hg_mats)


# ---- the ceiling: the truck stop's steel roof, a bank of high-bay lamps across every bay, all dead -------------------------------------
def ceil_hangar(P, rng):
    TS.ceil_truckstop(P, rng)
    for r in range(-1, 6):
        _, y = TG.at(0, r, 0, 6.0, 0.6); P.tube_x('hg_lamp', -3.0, 63.0, y, 0.62, 0.05, 8)                      # the conduit
        for c in range(-1, 6):
            for lx in (2.0, 6.0, 10.0):
                x = c * TMT + lx; P.drum('hg_lamp', x, y, 0.3, 0.6, 0.34, 14); P.drum('aq_black', x, y, 0.28, 0.3, 0.29, 14)


TG.CEILINGS['hangar'] = (ceil_hangar, 'hangar/hangar_ceiling.webp', "the hangar's steel roof from under it: the deck, the girders, the open-web joists, a skylight in every bay, and a bank of high-bay lamps across every bay on their conduit, all dead")
TG.CEIL_DATA['hangar'] = 'hangar/hangar.json'

# ---- the cut (the inside kit's) --------------------------------------------------------------------------------------------------
KIND = dict(nose='COVER', fuselage='COVER', tail='COVER', engine='COVER', wing='LOW_COVER', tug='COVER', gpu='COVER', stairs='LOW_COVER', carts='LOW_COVER',
            dollies='LOW_COVER', toolbox='LOW_COVER', enginestand='COVER', crib='COVER', munitions='COVER', wall_ew='WALL', wall_ns='WALL',
            nose_m='COVER', tail_m='COVER', engine_m='COVER')
HM = dict(nose=8.0, fuselage=7.3, tail=13.7, engine=4.6, wing=4.6, tug=2.9, gpu=1.8, stairs=5.4, carts=1.5, dollies=2.1, toolbox=1.5, enginestand=3.1,
          crib=3.0, munitions=1.6, wall_ew=WALL_H + 0.05, wall_ns=WALL_H + 0.05, nose_m=8.0, tail_m=13.7, engine_m=4.6)
NAME = dict(nose='THE NOSE', fuselage='THE FUSELAGE', tail='THE TAIL', engine='AN ENGINE', wing='UNDER THE WING', tug='A TOW TRACTOR', gpu='A POWER CART',
            stairs='BOARDING STAIRS', carts='PARTS CARTS', dollies='CARGO DOLLIES', toolbox='A TOOL BOX', enginestand='A SPARE ENGINE', crib='A TOOL CRIB',
            munitions='A MUNITIONS TRAILER', wall_ew="THE HANGAR'S WALL", wall_ns="THE HANGAR'S WALL", nose_m='THE NOSE', tail_m='THE TAIL', engine_m='AN ENGINE')
BOX = dict(nose=(-6.0, 6.01, -0.1, 17.2), fuselage=(-6.0, 6.01, -0.1, 16.0), tail=(-6.0, 6.01, -0.9, 25.6), engine=(-6.0, 6.01, -1.25, 17.75),
           wing=(-6.0, 6.01, -2.45, 16.55), tug=(-3.7, 3.7, 0.0, 3.3 + 2.9 * 1.45), gpu=(-3.8, 3.8, 0.0, 3.9 + 1.9 * 1.45),
           stairs=(-3.8, 3.4, 0.3, 2.6 + 5.5 * 1.45), carts=(-3.6, 3.4, 0.0, 2.7 + 1.5 * 1.45), dollies=(-5.6, 5.6, 0.3, 3.0 + 2.2 * 1.45),
           toolbox=(-3.8, 3.4, 0.0, 3.0 + 1.6 * 1.45), enginestand=(-3.1, 2.8, 0.4, 3.0 + 3.2 * 1.45), crib=(-6.0, 6.01, 0.5, 8.2 + 3.05 * 1.45),
           munitions=(-3.6, 3.3, 0.3, 3.8 + 1.6 * 1.45), wall_ew=(-6.0, 6.01, -0.3, 0.4 + (WALL_H + 0.1) * 1.45),
           wall_ns=(-0.6, 0.6, -0.05, 12.1 + (WALL_H + 0.1) * 1.45))
BOX.update(nose_m=BOX['nose'], tail_m=BOX['tail'], engine_m=BOX['engine'])
SHADOW = dict(wall_ns=0.5, wall_ew=0.6, crib=0.6, fuselage=0.6, nose=0.6, nose_m=0.6, tail=0.6, tail_m=0.6, wing=0.3, engine=0.3, engine_m=0.3)   # the wing's grid of shadow doubled its grid

K = KIT.make(TG, kit='hangar', prefix='hg_', floor_render='hg_ground', floor_lists=[('floor', ROWS), ('ring', ROWS)], calm_shadow=True,
             scenes=[('hg_jet', JET_AT), ('hg_kit', KIT_AT)], box=BOX, kind=KIND, hm=HM, name=NAME, shadow=SHADOW, date='12_05', lane_tag='COOK9',
             lane="cook 9 (COOK FIVE's list, after COOK EIGHT)", version='cook9-hangar-art-12-05',
             art_for="COMBAT FOUR's hangar (slices/fight_ground/hangar/hangar.json): the names its handoff asked for, the garage's format. floor.floor and floor.ring are the hangar's grey epoxy over concrete (tie-down rings on a 6 m grid with their yellow grounding marks, oil and hydraulic fluid dripped, the tug's tyre arcs, the epoxy lifted in pale flakes), every mark inside its tile; laid from twenty of the sheet's cells. hg_nose_m, hg_tail_m and hg_engine_m are the same pieces modelled the other way round, for a layout drawn mirrored.",
             how_it_lays={'the cargo jet': "hg_fuselage is a tile of the aircraft, so N F F F F F F T is one cargo jet nose to tail; hg_wing and hg_engine carry a tile of the wing's bare structure each, so the w and E tiles are one wing; a mirrored layout draws hg_nose_m, hg_tail_m and hg_engine_m.",
                          'the two fighters': "the same nose, fuselage and tail make each short aircraft; the munitions trailers stand between them."},
             sheet_name='THE_HANGAR', card_id='cook9-the-hangar-12-5', heading='THE HANGAR, BEFORE AND NOW',
             sub='on his phone, 390 x 844, as the fight opens round the cargo jet: before (every piece a stand-in), now, and now with the roof at his 10%',
             off_label='NOW, THE ROOF OFF', meets_label='NOW, AS HE MEETS IT: THE ROOF AT 10%', close_title='CLOSE IN, AND THE TWO FIGHTERS',
             close_sub='the nose with its radome up; an engine with its cowl open under the bare wing; the other layout',
             closes=[('THE NOSE', 'nose'), ('AN ENGINE', 'engine')], other=('THE TWO FIGHTERS', 'fighters'), pieces_title='THE PIECES AT THEIR OWN PIXELS',
             pieces_sub='the nose, a tile of fuselage, the tail; under the wing, an engine, a spare engine; the tug, the carts, the stairs, the dollies, the crib, the munitions',
             rows=[(('nose', 'fuselage', 'tail'), 230), (('wing', 'engine', 'enginestand'), 210), (('tug', 'gpu', 'stairs', 'crib'), 150),
                   (('carts', 'dollies', 'toolbox', 'munitions', 'wall_ew'), 120)],
             floor_title="THE HANGAR'S FLOOR AND THE ROOF AT FULL STRENGTH", floor_sub='the epoxy, the tie-downs, the drips; the joists, a skylight, the dead lamp banks')


def cut(): KIT.cut(K)


def sheet(before_dir, page_dir): KIT.sheet(K, before_dir, page_dir)


if __name__ == '__main__':
    a = sys.argv[1:]
    if a and a[0] == 'render':
        for n in [x for x in a[1:] if not x.startswith('--')]:
            fn = TG.scene_ground(n, '--quick' in a) if n == 'hg_ground' else TG.scene_pieces(n, '--quick' in a) if n in ('hg_jet', 'hg_kit') else TG.scene_ceiling('hangar', '--quick' in a)
            print('  rendered', n, fn, flush=True)
    elif a and a[0] == 'cut': cut()
    elif a and a[0] == 'sheet': sheet(a[1], a[2])
    else: print(__doc__)
