#!/usr/bin/env python3
"""BOHEMIA -- COOK NINE [the fuel depot, finished] (12/5/26; COMBAT FOUR's fuel depot, the fourteenth of the 27 stand-in insides; COOK EIGHT's
NEXT (3), handoffs/COOK_FIVE.md; VAMILY rule 480(b): finished art where a stand-in still stands; rule 482; rule 495(b): this tool says only
what is its own, the cut and the sheet are the inside kit's; rule 512: every picture inside the site's budget; rules 461, 441, 416, 451(a)).

COMBAT FOUR's fuel depot (THE FUEL DEPOT, slices/fight_ground/fueldepot/fueldepot.json; Paolo 7/5: 'the city's two straws for gasoline...
both terminals were the most fought-over stockpiles of the hell years'): its pump house (the mainline pumps on their skids, day tanks, the
manifolds of valves, valve stands, meter skids, the control desk, pipes underfoot, drums) or its truck loading rack (tanker trucks in their
bays, the loading arms on their risers, jerry cans, drums, the berms). All 14 of its pieces were stand-ins and its ceiling was drawn by the
page. These are the pictures under its names, through the master rig, ON this lane's city hall tool:

  THE FLOOR        fueldepot_floor_0.webp (floor.floor, floor.ring): the terminal's oil-dark concrete, its joints, the fuel stains that never
                   dried in rainbowless black pools, the trench grates' shadows, tyre-black where the tankers turned, every mark inside its
                   tile. Laid from twenty cells.
  THE PIECES       fd_pump (a mainline pump on its skid: the motor, the coupling guard, the pump casing, the suction and discharge pipes
                   and their valves; so the PP block is one pump), fd_daytank (a day tank, upright, its ladder, its level gauge, bullet
                   holes stitched across it, the stain run down from them), fd_manifold (the manifold a tile long: the header pipes on their
                   stands, the gate valves' handwheels, so MMMM is one manifold), fd_valves (a valve stand: two big gate valves on their
                   pipe stubs, the wheels, a chain), fd_meters (a meter skid: the meters, the strainer, the air eliminator, the dial),
                   fd_desk (the control desk: its console, the dead screens, a radio, the log open), fd_pipes (pipes underfoot, run along
                   the floor on sleepers), fd_drums (fuel drums, red and olive, one on its side leaking into the slick), fd_tanker (a tanker
                   truck a tile long: the cab, the tank, its hatches and walkway, the hose reel; so KKK is three nose to tail), fd_arm (a
                   loading arm on its riser: the swivels, the counterweight, the drop tube ONE STILL IN A HATCH), fd_cans (jerry cans
                   stacked and scattered), fd_berm (an earth berm, its gravel and its weeds), fd_wall_ew/_ns (the pump house's corrugated
                   steel on a block base).
  THE CEILING      fueldepot_ceiling.webp (rule 451(a), 'joist'): the truck stop's steel roof, and the pump house's crane rail and pipe
                   racks across every bay.

  /tmp/v/bin/python tools/bohemia_cook9_the_fuel_depot_finished_12_5_26.py render fd_floor | fd_pumps | fd_rack | ceil_fueldepot
  python3 tools/bohemia_cook9_the_fuel_depot_finished_12_5_26.py cut | sheet <before_dir> <page_dir>

REFERENCE CHECK: a refined-products pipeline terminal (mainline centrifugal pumps on skids with their motors and coupling guards; day tanks;
manifolds of gate valves with handwheels on pipe stands; positive-displacement meter skids with strainers and air eliminators; the
operator's control desk) and its truck loading rack (tank trucks about 10 m long in bays, top-loading arms on risers with counterweights and
drop tubes, the drum line, jerry cans, earth berms round the tank farm). Oil-stained concrete with trench drains underfoot. No company marks.
The twins: this lane's battery farm (the cabinets, the transformer's tank), arsenal (the drums) and the fire station's engines.
ANALOG HORROR: one loading arm's drop tube still down a tanker's hatch, the load never finished; bullet holes stitched across a day tank,
the stain still run down from each; the slick on the concrete that never dried.
No reference game.
"""
import os, sys, json, math, re
import numpy as np
from PIL import Image

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'tools'))
import bohemia_cook7_inside_kit as KIT                            # the cut, the sheet, the ceiling's hand-off, once (rule 495(b))
import bohemia_cook9_the_city_hall_finished_12_5_26 as CH         # city hall (and the chain under it: the campus, the battery farm, ...)

CP = CH.CP; BT = CH.BT; TS = CH.TS; TG = CH.TG; FW = CH.FW; HS = CH.HS
W, H, PPM, PYM, SIDE, TMT, TW, TH = TG.W, TG.H, TG.PPM, TG.PYM, TG.SIDE, TG.TM, TG.TW, TG.TH
tile_xy = HS.tile_xy
ROWS = CH.ROWS


# ---- the ground: the terminal's oil-dark concrete ----------------------------------------------------------------------------------
def plan_fd_floor(ID, seed=419):
    xm, ty, lx, ly, col, row = TG.tgrid(); rng = np.random.RandomState(seed)
    gid = np.full((H, W), ID['hall_slab'], np.uint8)
    w = TG.win(lx, ly, 0.5, 1.5)
    dust = TG.mixn(FW.vnoise((H, W), 2.0 * PPM, rng), TG.pnoise(rng, 2.0), w)
    dark = 0.18 + np.clip((0.5 - dust) / 0.3, 0, 1) * 0.1; pale = np.zeros((H, W), np.float32)
    joint = (np.minimum(lx % 6.0, 6.0 - lx % 6.0) < 0.02) | (np.minimum(ly % 6.0, 6.0 - ly % 6.0) < 0.02)   # sawn joints every 6 m (on every tile's edge too)
    dark = np.where(joint, dark + 0.25, dark)
    for r in range(5):
        for c in range(5):
            sy, sx = tile_xy(r, c); X, Y = lx[sy, sx], ly[sy, sx]; D, Pl = dark[sy, sx], pale[sy, sx]
            Wn = TG.win(X, Y, 0.9, 1.2); nn = FW.vnoise(X.shape, 0.6 * PPM, rng)
            for _ in range(rng.randint(2, 4)):                                                             # the fuel that never dried
                cx, cy = rng.uniform(3.0, 9.0), rng.uniform(3.0, 9.0); rr = rng.uniform(0.6, 1.8)
                d0 = np.hypot((X - cx) / 1.3, Y - cy) * (0.7 + 0.6 * nn)
                D[:] = np.maximum(D, np.clip((rr - d0) / (0.35 * rr), 0, 1) * (0.55 + 0.3 * rng.rand()) * Wn)
                Pl[:] = np.maximum(Pl, np.clip(1 - np.abs(d0 - rr * 1.15) / 0.06, 0, 1) * 0.18 * Wn)
            if rng.rand() < 0.5:                                                                           # a trench grate's dark line
                y0 = rng.uniform(3.0, 9.0)
                D[:] = np.maximum(D, (np.abs(Y - y0) < 0.18) * ((X > 2.0) & (X < 10.0)) * 0.7)
                for k in np.arange(2.05, 10.0, 0.12): D[(np.abs(Y - y0) < 0.18) & (np.abs(X - k) < 0.015)] = 0.25
            for _ in range(rng.randint(1, 3)):                                                             # tyre-black where the tankers turned
                cx, cy = rng.uniform(4.0, 8.0), rng.uniform(4.0, 8.0); R0 = rng.uniform(2.5, 4.0)
                d0 = np.hypot(X - cx - R0, Y - cy)
                D[:] = np.maximum(D, np.clip(1 - np.abs(d0 - R0) / 0.15, 0, 1) * (X < cx + R0 * 0.9) * 0.22 * (0.5 + nn) * Wn)
    return gid, np.clip(dark, 0, 1), np.clip(pale, 0, 1)


TG.PLANS['fd_floor'] = plan_fd_floor


def fd_floor_things(bpy, NF, M, rng):
    inside = lambda r_: (12.0 * r_.randint(5) + r_.uniform(1.4, 10.6), 12.0 * r_.randint(5) + r_.uniform(1.4, 10.6))   # (inside a tile)
    out = FW.debris(bpy, NF, {'rubber': M['rubber'], 'card': M['card'], 'paper': M['paper']}, rng, inside, 50)
    brass = []                                                                                             # the fuel fight's brass
    for _ in range(18):
        x, y = inside(rng)
        for _k in range(rng.randint(10, 40)):
            u, v = x + rng.normal(0, 0.5), y + rng.normal(0, 0.35)
            if (12.0 * (u // 12) + 1.2 < u < 12.0 * (u // 12) + 10.8) and (12.0 * (v // 12) + 1.2 < v < 12.0 * (v // 12) + 10.8):
                brass.append((u, v, 0.0, rng.uniform(0.025, 0.05), 0.014, 0.014, rng.uniform(0, 6.3), 0.0))
    mat = NF.material(bpy, 'in_brass_fuel_fight', 'clay_mustard', 3, 0.8)
    o = NF.instances(bpy, 'brass', (NF.CUBE_V, NF.CUBE_F), brass, mat, 0.2, rng)
    return out + ([o] if o is not None else [])


TG.GARAGE_THINGS['fd_floor'] = fd_floor_things

# ---- the pieces ------------------------------------------------------------------------------------------------------------
PUMP_AT = dict(pump=(8.0, 44.0), daytank=(22.0, 44.0), manifold=(38.0, 46.0), valves=(52.0, 46.0), meters=(7.0, 26.0), desk=(19.0, 26.0),
               pipes=(31.0, 26.0), drums=(43.0, 26.0), wall_ew=(10.0, 8.0), wall_ns=(57.5, 6.0))
RACK_AT = dict(tanker=(8.0, 45.0), arm=(24.0, 46.0), cans=(36.0, 46.0), berm=(49.0, 46.0))
WALL_H = 4.2


def flange(P, m, x, y, z, r, ax='x'):
    if ax == 'x': P.tube_x(m, x - 0.04, x + 0.04, y, z, r * 1.5, 14)
    else: P.drum(m, x, y, z - 0.04, z + 0.04, r * 1.5, 14)


def gate_valve(P, x, y, z, r, rng, ax='x'):
    """a gate valve on a pipe: its body, the bonnet up, the stem, the handwheel"""
    P.drum('fd_valve', x, y, z - r * 1.2, z + r * 1.2, r * 1.3, 12) if ax == 'y' else P.tube_x('fd_valve', x - r * 1.2, x + r * 1.2, y, z, r * 1.35, 12)
    P.drum('fd_valve', x, y, z, z + r * 3.0, r * 0.7, 10); P.drum('chrome', x, y, z + r * 3.0, z + r * 3.6, 0.025, 6)
    P.drum('fd_wheel', x, y, z + r * 3.6, z + r * 3.66, r * 1.6, 16); P.drum('aq_black', x, y, z + r * 3.6, z + r * 3.67, r * 1.3, 16)


def pump(P, ox, oy, rng):
    """a mainline pump on its skid (the PP block is one pump): the motor, the coupling guard, the pump's volute, the suction and the
    discharge with their valves, the junction box, the oil it wept on the skid"""
    x0, x1, y0, y1 = ox - 5.0, ox + 5.0, oy + 0.8, oy + 4.0
    P.box('fd_skid', x0, x1, y0, y1, 0.0, 0.3)
    yc = (y0 + y1) / 2
    P.tube_x('fd_motor', x0 + 0.5, x0 + 4.2, yc, 1.3, 1.0, 20)                                                   # the motor, its fins
    for x in np.arange(x0 + 0.7, x0 + 4.1, 0.25): P.tube_x('fd_motor_d', x, x + 0.06, yc, 1.3, 1.06, 20)
    P.box('fd_motor_d', x0 + 1.0, x0 + 3.6, yc - 0.9, yc + 0.9, 0.3, 0.5)
    P.box('fd_guard', x0 + 4.2, x0 + 5.4, yc - 0.45, yc + 0.45, 0.85, 1.75)                                     # the coupling guard, safety yellow
    P.tube_x('fd_pump', x0 + 5.4, x0 + 7.0, yc, 1.3, 0.95, 20); P.box('fd_pump', x0 + 5.6, x0 + 6.8, yc - 0.6, yc + 0.6, 0.3, 1.0)
    P.drum('fd_pipe', x0 + 6.2, yc, 2.2, 3.2, 0.32, 16); P.bar('fd_pipe', (x0 + 6.2, yc, 3.2), (x1 + 0.2, yc, 3.2), 0.32)    # the discharge, up and away
    gate_valve(P, x1 - 1.0, yc, 3.2, 0.28, rng)
    P.tube_x('fd_pipe', x0 + 7.0, x1 + 0.2, yc + 0.7, 0.95, 0.36, 16); gate_valve(P, x1 - 1.8, yc + 0.7, 0.95, 0.3, rng)    # the suction in
    P.box('fd_box', x0 + 0.6, x0 + 1.4, y1 - 0.4, y1 - 0.1, 0.3, 1.4); P.bar('bt_conduit', (x0 + 1.0, y1 - 0.25, 1.4), (x0 + 1.6, yc, 2.2), 0.04)
    for _ in range(3): TG.bloom(P, 'bt_oil', ox + rng.uniform(-4.0, 4.0), oy + rng.uniform(0.2, 0.7), rng.uniform(0.3, 0.7), rng, 6)


def daytank(P, ox, oy, rng):
    """a day tank, upright on its ring: the shell, its seams, the ladder up it, the level gauge's float board, the vent, BULLET HOLES
    stitched across it, a stain run down from each"""
    cx, cy, r, h = ox, oy + 2.2, 2.0, 5.2
    P.drum('fd_ring', cx, cy, 0.0, 0.25, r + 0.15, 32); P.drum('fd_tank', cx, cy, 0.25, h, r, 32)
    for z in np.arange(1.4, h, 1.5): P.drum('fd_tank_d', cx, cy, z, z + 0.03, r + 0.01, 32)
    P.drum('fd_tank_d', cx, cy, h, h + 0.3, r - 0.4, 32, r - 1.6); P.drum('chrome', cx + 0.6, cy, h + 0.25, h + 0.6, 0.1, 8)
    for z in np.arange(0.4, h, 0.3): P.box('bt_frame', cx - 0.3, cx + 0.3, cy - r - 0.25, cy - r - 0.22, z, z + 0.03)   # the ladder
    for x in (cx - 0.3, cx + 0.3): P.box('bt_frame', x - 0.03, x + 0.03, cy - r - 0.27, cy - r - 0.2, 0.0, h + 0.6)
    P.box('fd_gauge', cx + 0.9, cx + 1.1, cy - r * 0.9 - 0.04, cy - r * 0.9, 0.4, h - 0.3); P.box('fd_guard', cx + 0.92, cx + 1.08, cy - r * 0.9 - 0.06, cy - r * 0.9 - 0.04, h - 1.1, h - 0.9)
    for k in range(7):                                                                                        # the bullet holes, a burst
        a = -math.pi / 2 - 0.9 + k * 0.17; z = 2.2 + k * 0.14 + rng.uniform(-0.1, 0.1)
        x, y = cx + r * math.cos(a), cy + r * math.sin(a)
        P.box('aq_black', x - 0.05, x + 0.05, y - 0.03, y, z, z + 0.1); P.box('fd_runstain', x - 0.04, x + 0.04, y - 0.025, y - 0.005, max(0.3, z - 1.6), z)
    P.tube_x('fd_pipe', cx + r, cx + r + 1.6, cy, 0.5, 0.18, 12); gate_valve(P, cx + r + 0.9, cy, 0.5, 0.16, rng)


def manifold(P, ox, oy, rng):
    """the manifold a tile long (so MMMM is one manifold): three header pipes on their stands, their tees up to a run of gate valves with
    handwheels, product tags on the pipes"""
    for k, (yy, z, r) in enumerate(((oy + 0.8, 0.8, 0.28), (oy + 1.6, 0.8, 0.28), (oy + 2.4, 1.0, 0.32))):
        P.tube_x('fd_pipe' if k != 1 else 'fd_pipe_b', ox - 6.0, ox + 6.0, yy, z, r, 16)
        for x in np.arange(ox - 5.0, ox + 6.0, 2.4):
            P.box('fd_stand', x - 0.06, x + 0.06, yy - 0.3, yy + 0.3, 0.0, z - r); P.box('fd_stand', x - 0.3, x + 0.3, yy - 0.35, yy + 0.35, 0.0, 0.05)
        for x in np.arange(ox - 4.4, ox + 6.0, 2.4):
            P.drum('fd_pipe' if k != 1 else 'fd_pipe_b', x, yy, z, z + 0.7, r * 0.6, 12); gate_valve(P, x, yy, z + 0.9, r * 0.55, rng, ax='y')
        P.tube_x('fd_tag', ox - 3.0 + k, ox - 2.6 + k, yy, z, r + 0.01, 16)


def valves(P, ox, oy, rng):
    """a valve stand: three big gate valves on pipe stubs out of the floor on their plate, their handwheels, a chain and padlock on one,
    the spool between two of them (a piece of cover must paint a tenth of its tile to read as one on his phone: COMBAT FOUR's 9%)"""
    P.box('fd_stand', ox - 2.6, ox + 2.6, oy + 0.3, oy + 2.2, 0.0, 0.05)
    for k, x in enumerate((ox - 1.8, ox - 0.1, ox + 1.6)):
        y = oy + 1.0 + (k % 2) * 0.4
        P.drum('fd_pipe', x, y, 0.0, 0.6, 0.3, 14); flange(P, 'fd_valve', x, y, 0.6, 0.3, ax='y')
        gate_valve(P, x, y, 0.9, 0.3, rng, ax='y')
        if k == 0: P.bar('fd_chain', (x - 0.4, y - 0.1, 2.0), (x + 0.4, y + 0.1, 1.95), 0.02); P.box('chrome', x + 0.3, x + 0.42, y + 0.05, y + 0.15, 1.8, 1.95)
    P.tube_x('fd_pipe', ox - 1.8, ox - 0.1, oy + 1.2, 0.35, 0.22, 14)


def meters(P, ox, oy, rng):
    """a meter skid: the strainer, two meters with their registers, the air eliminator, the pipework between, the dial still at a number"""
    x0, x1, y0, y1 = ox - 2.8, ox + 2.8, oy + 0.6, oy + 2.0
    P.box('fd_skid', x0, x1, y0, y1, 0.0, 0.2); yc = (y0 + y1) / 2
    P.tube_x('fd_pipe', x0 - 0.2, x1 + 0.2, yc, 0.7, 0.2, 14)
    P.drum('fd_valve', x0 + 0.8, yc, 0.4, 1.3, 0.3, 14)                                                          # the strainer
    for x in (x0 + 2.0, x0 + 3.6):
        P.box('fd_meter', x - 0.4, x + 0.4, yc - 0.35, yc + 0.35, 0.45, 1.15); P.box('fd_meter_d', x - 0.3, x + 0.3, yc - 0.45, yc - 0.35, 1.15, 1.55)
        P.box('fd_dial', x - 0.2, x + 0.2, yc - 0.47, yc - 0.45, 1.25, 1.45)
    P.drum('fd_valve', x1 - 0.6, yc, 0.7, 1.7, 0.18, 12); P.drum('chrome', x1 - 0.6, yc, 1.7, 1.85, 0.05, 8)


def desk(P, ox, oy, rng):
    """the control desk: the console, its screens dead, the radio, the shift log open, a chair pushed back"""
    y0 = oy + 1.0
    P.box('fd_console', ox - 2.6, ox + 2.6, y0, y0 + 0.8, 0.0, 0.76); P.box('bt_desk_d', ox - 2.6, ox + 2.6, y0 + 0.5, y0 + 0.8, 0.76, 1.05)
    for k in range(3):
        x = ox - 2.2 + k * 1.5; P.box('aq_black', x, x + 1.1, y0 + 0.55, y0 + 0.6, 1.05, 1.6); P.box('bt_screen', x + 0.04, x + 1.06, y0 + 0.545, y0 + 0.55, 1.08, 1.56)
    P.box('fd_radio', ox + 1.7, ox + 2.3, y0 + 0.1, y0 + 0.4, 0.76, 0.92); P.bar('chrome', (ox + 2.2, y0 + 0.3, 0.92), (ox + 2.25, y0 + 0.3, 1.25), 0.008)
    P.box('paper', ox - 1.2, ox - 0.6, y0 + 0.1, y0 + 0.45, 0.76, 0.77); P.box('ch_folder', ox - 0.62, ox - 0.58, y0 + 0.1, y0 + 0.45, 0.76, 0.78)
    CH.chair(P, ox + 0.2, oy + 0.1, 'ch_fabric', 0.9)


def pipes(P, ox, oy, rng):
    """pipes underfoot: three lines run along the floor on concrete sleepers, an elbow up out of the floor, a flange leaking"""
    for k, yy in enumerate((oy + 0.6, oy + 1.2, oy + 1.8)):
        r = 0.22 if k != 1 else 0.16
        P.tube_x('fd_pipe' if k != 1 else 'fd_pipe_b', ox - 4.0, ox + 3.6, yy, 0.35, r, 14)
        for x in np.arange(ox - 3.6, ox + 3.6, 2.0): flange(P, 'fd_valve', x, yy, 0.35, r)
    for x in np.arange(ox - 3.8, ox + 3.6, 1.8): P.box('fd_sleeper', x, x + 0.3, oy + 0.3, oy + 2.1, 0.0, 0.13)
    P.drum('fd_pipe', ox + 3.6, oy + 0.6, 0.35, 1.2, 0.22, 14)
    TG.bloom(P, 'bt_oil', ox - 0.4, oy + 1.0, 0.8, rng, 8)


def drums(P, ox, oy, rng):
    """fuel drums: red and olive, a pallet of five and more off it, one on its side leaking into the slick, a hand pump stuck in one, an
    IBC tote of diesel"""
    P.box('bt_pallet', ox - 3.4, ox - 1.2, oy + 0.6, oy + 1.8, 0.0, 0.14)
    for k, (dx, dy) in enumerate(((-3.0, 0.9), (-2.3, 0.9), (-1.6, 1.0), (-2.8, 1.5), (-2.1, 1.5), (0.2, 1.3), (0.9, 1.6), (-0.5, 0.7), (-0.6, 2.2), (0.3, 2.4))):
        x, y = ox + dx, oy + dy; z0 = 0.14 if k < 5 else 0.0; m = 'fd_drum_r' if k % 3 else 'fd_drum_o'
        P.drum(m, x, y, z0, z0 + 0.88, 0.29, 16); P.drum('bt_case_d', x, y, z0 + 0.86, z0 + 0.9, 0.27, 16)
        for z in (0.3, 0.6): P.drum('bt_case_d', x, y, z0 + z, z0 + z + 0.02, 0.3, 16)
    P.drum('chrome', ox + 0.2, oy + 1.3, 0.88, 1.6, 0.025, 6); P.box('fd_box', ox + 0.1, ox + 0.3, oy + 1.25, oy + 1.4, 1.4, 1.6)
    P.tube_x('fd_drum_r', ox + 1.4, ox + 2.28, oy + 0.4, 0.29, 0.29, 16)
    BT.ibc(P, ox + 1.8, oy + 1.4, rng)
    TG.bloom(P, 'bt_oil', ox + 2.6, oy + 0.3, 0.9, rng, 9)


def tanker(P, ox, oy, rng):
    """a tanker truck a tile long (so KKK is three nose to tail): the cab, the tank on its frame, its hatches and walkway rail, the hose
    trough, the wheels; the paint gone chalky"""
    x0, x1, y0, y1 = ox - 6.0, ox + 6.0, oy + 0.6, oy + 3.0; yc = (y0 + y1) / 2
    for x in (x0 + 1.0, x0 + 4.2, x0 + 8.6, x0 + 10.0):                                                          # the wheels
        for y in (y0 + 0.15, y1 - 0.15): P.wheel('aq_black', x, y, 0.5, 0.5, 0.3, 14)
    P.box('fd_frame', x0 + 0.2, x1 - 0.2, y0 + 0.3, y1 - 0.3, 0.6, 0.9)
    P.box('fd_cab', x0, x0 + 2.6, y0, y1, 0.6, 2.9); P.box('fd_glass', x0 + 0.05, x0 + 0.1, y0 + 0.15, y1 - 0.15, 2.0, 2.7)
    P.box('fd_glass', x0 + 0.3, x0 + 1.6, y0 - 0.01, y0, 2.0, 2.6); P.box('fd_cab_d', x0, x0 + 2.6, y0 - 0.02, y1 + 0.02, 0.6, 1.1)
    P.tube_x('fd_tanker', x0 + 3.0, x1 - 0.2, yc, 2.05, 1.15, 24)
    for x in (x0 + 3.0, x1 - 0.2): P.tube_x('fd_tanker_d', x - 0.05, x + 0.05, yc, 2.05, 1.16, 24)
    for x in np.arange(x0 + 4.0, x1 - 0.5, 2.0): P.drum('fd_tanker_d', x, yc, 3.15, 3.3, 0.3, 14)                 # the hatches
    for y in (yc - 0.6, yc + 0.6): P.box('chrome', x0 + 3.4, x1 - 0.6, y - 0.02, y + 0.02, 3.6, 3.63)
    for x in np.arange(x0 + 3.4, x1 - 0.5, 1.5):
        for y in (yc - 0.6, yc + 0.6): P.box('chrome', x - 0.02, x + 0.02, y - 0.02, y + 0.02, 3.2, 3.62)
    P.box('fd_trough', x0 + 3.2, x1 - 0.5, y0 - 0.1, y0 + 0.1, 0.95, 1.15)


def arm(P, ox, oy, rng):
    """a loading arm on the rack's gantry (top loading): the gantry's platform at a tanker's roof with its handrail and the stair up to it,
    the riser pipe, the swivel joints, the boom out over the bay, the counterweight, the drop tube hanging; ONE STILL DOWN A HATCH (a
    tanker's hatch at its foot, open); the amber beacon on the riser"""
    gx0, gx1, gy0, gy1, gz = ox - 3.0, ox - 0.4, oy + 1.2, oy + 2.6, 3.0
    for (u, v) in ((gx0, gy0), (gx1, gy0), (gx0, gy1), (gx1, gy1)): P.box('fd_stand', u - 0.08, u + 0.08, v - 0.08, v + 0.08, 0.0, gz)
    P.box('fd_grate', gx0, gx1, gy0, gy1, gz, gz + 0.06)
    for x in (gx0, gx1): P.bar('fd_guard', (x, gy0, gz), (x, gy0, gz + 1.0), 0.025)
    P.bar('fd_guard', (gx0, gy0, gz + 1.0), (gx1, gy0, gz + 1.0), 0.025); P.bar('fd_guard', (gx0, gy0, gz + 0.5), (gx1, gy0, gz + 0.5), 0.02)
    for k in range(10): t = k / 10; P.box('fd_grate', gx0 - 1.1 + 1.0 * t, gx0 - 0.9 + 1.0 * t, gy0 + 0.2, gy0 + 1.0, gz * t, gz * t + 0.05)   # the stair
    x, y = ox - 1.6, oy + 1.4
    P.drum('fd_pipe', x, y, 0.0, gz + 1.2, 0.12, 12)
    P.drum('fd_valve', x, y, gz + 1.2, gz + 1.45, 0.18, 12); P.bar('fd_pipe', (x, y, gz + 1.3), (x + 2.6, y - 0.4, gz + 1.6), 0.1)
    P.drum('fd_valve', x + 2.6, y - 0.4, gz + 1.45, gz + 1.75, 0.16, 12); P.bar('fd_pipe', (x + 2.6, y - 0.4, gz + 1.6), (x + 3.2, y - 0.6, 2.8), 0.09)
    P.drum('fd_pipe', x + 3.2, y - 0.6, 1.4, 2.8, 0.08, 10)                                                     # the drop tube, down
    P.bar('fd_stand', (x, y, gz + 1.3), (x - 1.0, y + 0.2, gz + 1.9), 0.06); P.box('fd_weight', x - 1.4, x - 0.8, y, y + 0.4, gz + 1.6, gz + 2.2)
    P.drum('fd_tanker', x + 3.2, y - 0.6, 0.0, 1.4, 0.45, 16); P.drum('aq_black', x + 3.2, y - 0.6, 1.4, 1.42, 0.4, 16)   # the hatch it is still in
    P.drum('fd_beacon', x, y, gz + 1.45, gz + 1.6, 0.08, 10)
    for k in range(3): P.bar('fd_hose', (x + 0.1, y - 0.1, 0.6 + k * 0.3), (x + 1.4, y - 0.6 - k * 0.2, 0.02), 0.04)


def cans(P, ox, oy, rng):
    """jerry cans: a pallet of them three high, olive and red, more stacked against it, red ones about, two on their sides, a spout"""
    P.box('bt_pallet', ox - 3.0, ox - 0.6, oy + 0.6, oy + 1.8, 0.0, 0.14)
    for l in range(3):                                                                                        # the pallet, three high
        for i in range(9):
            for j in range(2):
                if l == 2 and (i + j) % 3 == 0: continue
                x = ox - 2.95 + i * 0.26; y = oy + 0.65 + j * 0.55; z = 0.14 + l * 0.48
                P.box('fd_can_o' if (i + j + l) % 3 else 'fd_can_r', x, x + 0.18, y, y + 0.35, z, z + 0.47); P.box('bt_case_d', x + 0.04, x + 0.14, y + 0.1, y + 0.25, z + 0.47, z + 0.5)
    P.box('bt_pallet', ox - 2.6, ox - 0.4, oy + 2.0, oy + 3.0, 0.0, 0.14)                                       # a second pallet, half taken
    for i in range(8):
        x = ox - 2.55 + i * 0.26; P.box('fd_can_r' if i % 2 else 'fd_can_o', x, x + 0.18, oy + 2.1, oy + 2.45, 0.14, 0.61)
    for k in range(8):                                                                                        # five below, three on them
        x, z = (ox - 0.2 + k * 0.5, 0.0) if k < 5 else (ox + 0.05 + (k - 5) * 0.5, 0.47); y = oy + 0.8
        P.box('fd_can_o' if k % 2 else 'fd_can_r', x, x + 0.18, y, y + 0.35, z, z + 0.47); P.box('bt_case_d', x + 0.04, x + 0.14, y + 0.1, y + 0.25, z + 0.47, z + 0.52)
    for _ in range(9):
        u, v = ox + rng.uniform(-3.2, 2.6), oy + rng.uniform(-0.5, 0.4); P.box(('fd_can_r', 'fd_can_o')[rng.randint(2)], u, u + 0.47, v, v + 0.35, 0.0, 0.18)
    P.bar('fd_hose', (ox + 1.0, oy + 0.2, 0.18), (ox + 1.5, oy + 0.1, 0.02), 0.025)


def berm(P, ox, oy, rng):
    """an earth berm, low and long: the bank of earth (stacked stepped slabs, its crest rounded), gravel on its face, dead weeds"""
    for k in range(6):
        h = 0.2 + k * 0.17; d = 2.6 - k * 0.4
        P.box('fd_earth' if k % 2 else 'fd_earth_d', ox - 3.6 + k * 0.08, ox + 3.6 - k * 0.08, oy + 1.6 - d / 2, oy + 1.6 + d / 2, h - 0.2, h)
    for _ in range(60): u, v = ox + rng.uniform(-3.4, 3.4), oy + rng.uniform(0.3, 2.9); P.drum('fd_gravel', u, v, 0.0, 0.25 + rng.uniform(0, 0.9), rng.uniform(0.03, 0.07), 6)
    for _ in range(14):
        u, v = ox + rng.uniform(-3.2, 3.2), oy + rng.uniform(0.6, 2.6)
        for i in range(4): a = rng.uniform(0, 6.28); P.bar('ch_trunk', (u, v, 0.9), (u + 0.25 * math.cos(a), v + 0.15 * math.sin(a), 1.2), 0.008)


def wall_ew(P, ox, oy, rng):
    """the pump house's wall a tile long: the block base, corrugated steel over it (its ribs every 0.2 m), the girt, rust run from the
    fixings, a hazard placard's frame"""
    P.box('fd_block', ox - 6.0, ox + 6.0, oy, oy + 0.3, 0.0, 1.2)
    P.box('fd_sheet', ox - 6.0, ox + 6.0, oy + 0.05, oy + 0.25, 1.2, WALL_H)
    for x in np.arange(ox - 5.95, ox + 6.0, 0.2): P.box('fd_sheet_d', x, x + 0.06, oy + 0.03, oy + 0.05, 1.2, WALL_H)
    P.box('fd_sheet_d', ox - 6.0, ox + 6.0, oy + 0.01, oy + 0.05, 2.6, 2.7)
    for _ in range(14): u = ox + rng.uniform(-5.8, 5.6); z = rng.uniform(1.5, WALL_H - 0.4); P.box('fd_runstain', u, u + 0.05, oy + 0.02, oy + 0.03, z - rng.uniform(0.3, 1.2), z)
    P.box('fd_guard', ox + 1.0, ox + 1.6, oy + 0.0, oy + 0.02, 1.8, 2.4); P.box('aq_black', ox + 1.06, ox + 1.54, oy - 0.005, oy + 0.0, 1.86, 2.34)
    P.box('pd_cap', ox - 6.0, ox + 6.0, oy - 0.02, oy + 0.32, WALL_H, WALL_H + 0.05)


def wall_ns(P, ox, oy, rng):
    P.box('fd_block', ox - 0.15, ox + 0.15, oy, oy + 12.0, 0.0, 1.2); P.box('fd_sheet', ox - 0.12, ox + 0.12, oy, oy + 12.0, 1.2, WALL_H)
    P.box('pd_cap', ox - 0.17, ox + 0.17, oy, oy + 12.0, WALL_H, WALL_H + 0.05)


PUMP_F = dict(pump=pump, daytank=daytank, manifold=manifold, valves=valves, meters=meters, desk=desk, pipes=pipes, drums=drums, wall_ew=wall_ew, wall_ns=wall_ns)
RACK_F = dict(tanker=tanker, arm=arm, cans=cans, berm=berm)


def fd_pump_parts(P, rng):
    for k, f in PUMP_F.items(): f(P, *PUMP_AT[k], rng)


def fd_rack_parts(P, rng):
    for k, f in RACK_F.items(): f(P, *RACK_AT[k], rng)


def fd_mats(bpy, NF, F, M, which):
    if which not in ('fd_pumps', 'fd_rack', 'tun_pieces'): return
    if which in ('fd_pumps', 'fd_rack'): CH.ch_mats(bpy, NF, F, M, 'ch_chamber')
    m = lambda n, role, step, mul: NF.material(bpy, n, role, step, mul)
    M.update(fd_skid=m('in_pump_skid', 'tape_grey', 1, 1.0), fd_motor=m('in_motor_green', 'metal_painted', 2, 0.95), fd_motor_d=m('in_motor_fins', 'metal_painted', 1, 1.0),
             fd_guard=m('in_guard_yellow', 'clay_mustard', 2, 0.95), fd_pump=m('in_pump_casing', 'clay_rust', 1, 1.0), fd_pipe=m('in_product_pipe', 'tape_grey', 2, 0.92),
             fd_pipe_b=m('in_product_pipe_blue', 'clay_teal', 1, 1.0), fd_valve=m('in_gate_valve', 'rubber', 3, 1.0), fd_wheel=m('in_handwheel_red', 'clay_rust', 2, 0.95),
             fd_box=m('in_junction_box', 'tape_grey', 3, 0.9), fd_ring=m('in_tank_ring', 'tape_grey', 1, 1.0), fd_tank=m('in_day_tank', 'clay_bone', 3, 0.9),
             fd_tank_d=m('in_day_tank_dark', 'tape_grey', 2, 0.92), fd_gauge=m('in_float_board', 'tape_grey', 3, 0.9), fd_runstain=m('in_run_stain', 'clay_rust', 0, 1.0),
             fd_stand=m('in_pipe_stand', 'tape_grey', 1, 1.0), fd_tag=m('in_product_tag', 'clay_mustard', 3, 0.92), fd_chain=m('in_valve_chain', 'chrome', 1, 1.0),
             fd_meter=m('in_meter_body', 'clay_rust', 1, 1.0), fd_meter_d=m('in_meter_register', 'tape_grey', 2, 0.92), fd_dial=m('in_meter_dial', 'clay_bone', 4, 0.86),
             fd_console=m('in_fd_console', 'tape_grey', 3, 0.9), fd_radio=m('in_radio', 'rubber', 2, 1.0), fd_sleeper=m('in_sleeper', 'tape_grey', 2, 0.92),
             fd_drum_r=m('in_fuel_drum_red', 'clay_rust', 2, 0.95), fd_drum_o=m('in_fuel_drum_olive', 'metal_painted', 2, 0.95), fd_frame=m('in_truck_frame', 'rubber', 2, 1.0),
             fd_cab=m('in_cab_white', 'clay_bone', 3, 0.9), fd_cab_d=m('in_cab_bumper', 'tape_grey', 1, 1.0), fd_glass=m('in_cab_glass', 'glass_eye', 1, 1.0),
             fd_tanker=m('in_tank_chalky', 'tape_grey', 3, 0.9), fd_tanker_d=m('in_tank_hatch', 'tape_grey', 1, 1.0), fd_trough=m('in_hose_trough', 'tape_grey', 2, 0.92),
             fd_weight=m('in_counterweight', 'clay_mustard', 1, 1.0), fd_beacon=m('in_rack_beacon', 'sodium', 3, 1.0), fd_hose=m('in_fuel_hose', 'rubber', 2, 1.0),
             fd_can_o=m('in_jerry_olive', 'metal_painted', 2, 0.95), fd_can_r=m('in_jerry_red', 'clay_rust', 2, 0.95), fd_earth=m('in_berm_earth', 'tape_masking', 2, 0.9),
             fd_earth_d=m('in_berm_earth_dark', 'tape_masking', 1, 1.0), fd_gravel=m('in_berm_gravel', 'clay_bone', 2, 0.92), fd_block=m('in_pumphouse_block', 'tape_grey', 2, 0.92),
             fd_sheet=m('in_corrugated', 'tape_grey', 2, 0.92), fd_sheet_d=m('in_corrugated_rib', 'tape_grey', 1, 1.0), fd_rail=m('in_crane_rail', 'clay_mustard', 1, 1.0), fd_grate=m('in_gantry_grate', 'tape_grey', 1, 1.0))


TG.PARTS['fd_pumps'] = fd_pump_parts
TG.PARTS['fd_rack'] = fd_rack_parts
TG.MAT_HOOKS.append(fd_mats)


# ---- the ceiling: the truck stop's steel roof, the pump house's crane rail and pipe racks across every bay ------------------------
def ceil_fueldepot(P, rng):
    TS.ceil_truckstop(P, rng)
    for r in range(-1, 6):
        y0, y1 = TG.band_y(r, 6.0, 0.4, 0.8); P.box('fd_rail', -3.0, 63.0, y0, y1, 0.75, 0.95)                 # the crane rail, every bay
        for ly in (2.6, 9.4):                                                                                  # two pipe racks: three lines on their hangers
            for k in range(3):
                _, y = TG.at(0, r, 0, ly + k * 0.35, 0.55); P.tube_x('fd_pipe' if k != 1 else 'fd_pipe_b', -3.0, 63.0, y, 0.55, 0.1, 10)
            for c in range(-1, 6):
                for lx in (1.0, 7.0):
                    x = c * TMT + lx; ya = TG.at(c, r, lx, ly - 0.1, 0.4)[1]; yb = TG.at(c, r, lx, ly + 0.8, 0.4)[1]
                    P.box('fd_stand', x - 0.04, x + 0.04, yb, ya, 0.35, 0.45)


TG.CEILINGS['fueldepot'] = (ceil_fueldepot, 'fueldepot/fueldepot_ceiling.webp', "the pump house's steel roof from under it: the deck, the girders, the open-web joists, a skylight and a dead lamp in every bay, the crane rail and two pipe racks across every bay")
TG.CEIL_DATA['fueldepot'] = 'fueldepot/fueldepot.json'

# ---- the cut (the inside kit's) --------------------------------------------------------------------------------------------------
KIND = dict(pump='WALL', daytank='WALL', manifold='COVER', valves='COVER', meters='COVER', desk='COVER', pipes='LOW_COVER', drums='LOW_COVER',
            tanker='WALL', arm='COVER', cans='LOW_COVER', berm='LOW_COVER', wall_ew='WALL', wall_ns='WALL')
HM = dict(pump=3.55, daytank=5.85, manifold=2.0, valves=2.1, meters=1.85, desk=1.6, pipes=0.6, drums=1.6, tanker=3.65, arm=6.2, cans=1.6,
          berm=2.1, wall_ew=WALL_H + 0.05, wall_ns=WALL_H + 0.05)
NAME = dict(pump='A MAINLINE PUMP', daytank='A DAY TANK', manifold='THE MANIFOLD', valves='A VALVE STAND', meters='A METER SKID', desk='THE CONTROL DESK',
            pipes='PIPES UNDERFOOT', drums='FUEL DRUMS', tanker='A TANKER TRUCK', arm='A LOADING ARM', cans='JERRY CANS', berm='A BERM',
            wall_ew="THE PUMP HOUSE'S WALL", wall_ns="THE PUMP HOUSE'S WALL")
BOX = dict(pump=(-5.6, 5.6, -0.1, 4.3 + 3.6 * 1.45), daytank=(-2.6, 4.0, -0.3, 4.6 + 5.9 * 1.45), manifold=(-6.0, 6.01, -0.1, 2.9 + 2.0 * 1.45),
           valves=(-2.8, 2.8, 0.0, 2.4 + 2.1 * 1.45), meters=(-3.2, 3.2, 0.2, 2.2 + 1.9 * 1.45), desk=(-2.9, 2.9, -0.4, 2.0 + 1.65 * 1.45),
           pipes=(-4.2, 3.9, 0.0, 2.3 + 0.65 * 1.45), drums=(-3.6, 3.4, -0.5, 2.8 + 1.65 * 1.45), wall_ew=(-6.0, 6.01, -0.3, 0.4 + (WALL_H + 0.1) * 1.45),
           wall_ns=(-0.6, 0.6, -0.05, 12.1 + (WALL_H + 0.1) * 1.45), tanker=(-6.0, 6.01, 0.0, 3.2 + 3.7 * 1.45), arm=(-4.4, 2.2, -0.3, 2.8 + 6.25 * 1.45),
           cans=(-3.4, 3.4, -0.6, 3.1 + 1.6 * 1.45), berm=(-3.8, 3.8, 0.1, 3.1 + 2.1 * 1.45))
SHADOW = dict(wall_ns=0.5, daytank=0.6, tanker=0.6)

K = KIT.make(TG, kit='fueldepot', prefix='fd_', floor_render='fd_floor', floor_lists=[('floor', ROWS), ('ring', ROWS)],
             scenes=[('fd_pumps', PUMP_AT), ('fd_rack', RACK_AT)], box=BOX, kind=KIND, hm=HM, name=NAME, shadow=SHADOW, date='12_05', lane_tag='COOK9', lane="cook 9 (COOK FIVE's list, after COOK EIGHT)",
             version='cook9-fueldepot-art-12-05',
             art_for="COMBAT FOUR's fuel depot (slices/fight_ground/fueldepot/fueldepot.json): the names its handoff asked for, the garage's format. floor.floor and floor.ring are the terminal's oil-dark concrete (its joints every 6 m, the fuel that never dried, trench grates, the tankers' tyre-black, the fuel fight's brass), every mark inside its tile; laid from twenty of the sheet's cells.",
             how_it_lays={'the pump house': "fd_pump is a mainline pump on its skid, so the PP block is one pump; fd_manifold is three headers a tile long, so MMMM is one manifold; a day tank stitched with bullet holes.",
                          'the loading rack': "fd_tanker is a tanker truck a tile long, so KKK is three nose to tail in a bay; one loading arm's drop tube still down a hatch."},
             sheet_name='THE_FUEL_DEPOT', card_id='cook9-the-fuel-depot-12-5', heading='THE FUEL DEPOT, BEFORE AND NOW',
             sub='on his phone, 390 x 844, as the fight opens in the pump house: before (every piece a stand-in), now, and now with the roof at his 10%',
             off_label='NOW, THE ROOF OFF', meets_label='NOW, AS HE MEETS IT: THE ROOF AT 10%', close_title='CLOSE IN, AND THE LOADING RACK',
             close_sub='the pumps and the manifolds; the loading rack: tanker trucks, loading arms, jerry cans, the berms',
             closes=[('THE PUMPS', 'pumps'), ('THE MANIFOLD', 'manifold')], other=('THE LOADING RACK', 'rack'), pieces_title='THE PIECES AT THEIR OWN PIXELS',
             pieces_sub='a pump, a day tank, the manifold, valves, meters, the desk, pipes, drums; a tanker truck, a loading arm, jerry cans, a berm',
             rows=[(('tanker', 'manifold'), 190), (('pump', 'daytank', 'arm'), 220), (('valves', 'meters', 'desk', 'drums'), 150), (('pipes', 'cans', 'berm', 'wall_ew'), 130)],
             floor_title="THE TERMINAL'S FLOOR AND THE ROOF AT FULL STRENGTH", floor_sub='oil-dark concrete, the fuel that never dried, a trench grate, brass; the joists, the crane rail, the pipe racks')


def cut(): KIT.cut(K)


def sheet(before_dir, page_dir): KIT.sheet(K, before_dir, page_dir)


if __name__ == '__main__':
    a = sys.argv[1:]
    if a and a[0] == 'render':
        for n in [x for x in a[1:] if not x.startswith('--')]:
            fn = TG.scene_ground(n, '--quick' in a) if n == 'fd_floor' else TG.scene_pieces(n, '--quick' in a) if n in ('fd_pumps', 'fd_rack') else TG.scene_ceiling('fueldepot', '--quick' in a)
            print('  rendered', n, fn, flush=True)
    elif a and a[0] == 'cut': cut()
    elif a and a[0] == 'sheet': sheet(a[1], a[2])
    else: print(__doc__)
