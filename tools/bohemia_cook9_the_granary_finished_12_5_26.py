#!/usr/bin/env python3
"""BOHEMIA -- COOK NINE [the granary, finished] (12/5/26; COMBAT FOUR's granary, the fifteenth of the 27 stand-in insides; COOK EIGHT's NEXT
(3), handoffs/COOK_FIVE.md; VAMILY rule 480(b): finished art where a stand-in still stands; rule 482; rule 495(b): this tool says only what
is its own, the cut and the sheet are the inside kit's; rule 512: every picture inside the site's budget; rules 461, 441, 416, 451(a)).

COMBAT FOUR's granary (THE GRANARY, slices/fight_ground/granary/granary.json; Paolo 7/6: 'the oldest building in the world, a dead grocery
distribution center recommissioned. Harvest storage, seed stock, and the cold rooms double as the MEDICINE VAULT'; one of the legendary gear
places, 'guarded by up to sixty men'): its grain hall (pallet racking in long rows loaded with sacks, grain bins, seed crates, forklifts,
spilled grain, sandbags, the guards' camp) or its cold rooms (the medicine vault's door, the cold rooms' insulated walls, the refrigeration
plant, medicine carts, the dispensing counter). All 15 of its pieces were stand-ins and its ceiling was drawn by the page. These are the
pictures under its names, through the master rig, ON this lane's fuel depot tool:

  THE FLOOR        granary_floor_0.webp (floor.floor, floor.ring): the distribution center's sealed slab, the forklifts' tyre-black lanes,
                   grain trodden into the joints in pale drifts, a rat's path, every mark inside its tile. Laid from twenty cells.
  THE PIECES       gr_racking (pallet racking a tile long: orange beams on blue uprights, three levels of pallets of sacks, gaps where
                   they were taken; so RRR is one run), gr_sacks (grain sacks on pallets, one slit and spilled), gr_bin (a grain bin, its
                   ribbed steel, its cone, the auger's spout), gr_seed (seed crates stacked, stencilled lids blank), gr_forklift (a
                   forklift, its forks down, a pallet on them), gr_spill (spilled grain, a drift of it and the split sacks), gr_sandbags
                   (sandbags waist high, sacks of grain among them), gr_camp (the guards' camp: cots, a drum fire's ring, a rifle on a
                   crate, the tally of the days scratched on a pallet), gr_vault (THE MEDICINE VAULT: a walk-in's door a foot thick, its
                   handle, a chain and padlock, ITS TEMPERATURE LIGHT STILL ON), gr_coldwall (a cold room's wall: insulated panels, the
                   frost line, the strip curtain), gr_carts (medicine carts, their drawers), gr_plant (the refrigeration plant: the
                   compressors, the receiver, the condenser's fans, the frosted lines), gr_counter (the dispensing counter: its grille,
                   the ledger, the cold boxes), gr_wall_ew/_ns (the center's tilt-up concrete, the dock bumpers' scars).
  THE CEILING      granary_ceiling.webp (rule 451(a), 'joist'): the truck stop's steel roof, the distribution center's dead high-bays,
                   and the unit coolers' ducts across every bay.

  /tmp/v/bin/python tools/bohemia_cook9_the_granary_finished_12_5_26.py render gr_floor | gr_hall | gr_cold | ceil_granary
  python3 tools/bohemia_cook9_the_granary_finished_12_5_26.py cut | sheet <before_dir> <page_dir>

REFERENCE CHECK: a grocery distribution center (selective pallet racking about 5 m high in long rows, orange step beams on blue uprights,
pallets of sacked goods, forklifts, dock doors; walk-in freezers and coolers behind insulated metal panels about 0.1 to 0.15 m thick with
heavy hinged doors, strip curtains and a temperature display by the door; the refrigeration plant's compressors, receiver and condenser)
recommissioned as a granary (grain in 25 to 50 kg woven sacks on pallets, corrugated steel bins with conical tops and augers, seed in crates)
and a medicine vault. No company marks.
The twins: this lane's fuel depot (the pipes, the drums), battery farm (the racks, the cooling unit) and the warehouse's racking.
ANALOG HORROR: the medicine vault's temperature light still on, the one thing in the building still keeping its promise; the tally of the
days scratched on a pallet by the guards' camp, and where it stops.
No reference game.
"""
import os, sys, json, math, re
import numpy as np
from PIL import Image

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'tools'))
import bohemia_cook7_inside_kit as KIT                            # the cut, the sheet, the ceiling's hand-off, once (rule 495(b))
import bohemia_cook9_the_fuel_depot_finished_12_5_26 as FD        # the fuel depot (and the chain under it: city hall, the campus, ...)

CH = FD.CH; CP = FD.CP; BT = FD.BT; TS = FD.TS; TG = FD.TG; FW = FD.FW; HS = FD.HS
W, H, PPM, PYM, SIDE, TMT, TW, TH = TG.W, TG.H, TG.PPM, TG.PYM, TG.SIDE, TG.TM, TG.TW, TG.TH
tile_xy = HS.tile_xy
ROWS = FD.ROWS


# ---- the ground: the distribution center's slab, grain in the joints -----------------------------------------------------------------
def plan_gr_floor(ID, seed=421):
    xm, ty, lx, ly, col, row = TG.tgrid(); rng = np.random.RandomState(seed)
    gid = np.full((H, W), ID['hall_slab'], np.uint8)
    w = TG.win(lx, ly, 0.5, 1.5)
    dust = TG.mixn(FW.vnoise((H, W), 2.0 * PPM, rng), TG.pnoise(rng, 2.0), w)
    dark = 0.12 + np.clip((0.5 - dust) / 0.3, 0, 1) * 0.06; pale = np.zeros((H, W), np.float32)
    joint = (np.minimum(lx % 4.0, 4.0 - lx % 4.0) < 0.015) | (np.minimum(ly % 4.0, 4.0 - ly % 4.0) < 0.015)   # sawn joints every 4 m (on every tile's edge too)
    dark = np.where(joint, dark + 0.18, dark)
    for r in range(5):
        for c in range(5):
            sy, sx = tile_xy(r, c); X, Y = lx[sy, sx], ly[sy, sx]; D, Pl = dark[sy, sx], pale[sy, sx]
            Wn = TG.win(X, Y, 0.9, 1.2); nn = FW.vnoise(X.shape, 0.5 * PPM, rng)
            for x0 in (rng.uniform(3.0, 4.5), rng.uniform(7.5, 9.0)):                                       # the forklifts' lanes, tyre-black
                D[:] += np.clip(1 - np.abs(X - x0) / 0.25, 0, 1) * (0.08 + 0.08 * nn) * Wn
            for _ in range(rng.randint(2, 5)):                                                             # grain trodden in, pale drifts
                cx, cy = rng.uniform(2.5, 9.5), rng.uniform(2.5, 9.5); rr = rng.uniform(0.4, 1.2)
                d0 = np.hypot((X - cx) * 1.3, Y - cy) * (0.7 + 0.6 * nn)
                Pl[:] = np.maximum(Pl, np.clip((rr - d0) / (0.5 * rr), 0, 1) * 0.45 * Wn)
            Pl[:] = np.maximum(Pl, (np.minimum(X % 4.0, 4.0 - X % 4.0) < 0.05) * (nn > 0.6) * 0.35 * Wn)          # grain in the joints
            cx, cy = rng.uniform(2.0, 4.0), rng.uniform(2.0, 10.0)                                           # a rat's path along a wall's foot
            D[:] = np.maximum(D, np.clip(1 - np.abs(Y - cy - 0.6 * np.sin(X * 1.3)) / 0.06, 0, 1) * (X > cx) * (X < cx + 5.0) * 0.18 * Wn)
    return gid, np.clip(dark, 0, 1), np.clip(pale, 0, 1)


TG.PLANS['gr_floor'] = plan_gr_floor


def gr_floor_things(bpy, NF, M, rng):
    inside = lambda r_: (12.0 * r_.randint(5) + r_.uniform(1.4, 10.6), 12.0 * r_.randint(5) + r_.uniform(1.4, 10.6))   # (inside a tile)
    out = FW.debris(bpy, NF, {'rubber': M['rubber'], 'card': M['card'], 'paper': M['paper']}, rng, inside, 40)
    kern = []                                                                                              # loose grain, kernels in drifts
    for _ in range(40):
        x, y = inside(rng)
        for _k in range(rng.randint(30, 90)):
            u, v = x + rng.normal(0, 0.35), y + rng.normal(0, 0.25)
            if (12.0 * (u // 12) + 1.2 < u < 12.0 * (u // 12) + 10.8) and (12.0 * (v // 12) + 1.2 < v < 12.0 * (v // 12) + 10.8):
                kern.append((u, v, 0.0, 0.012, 0.008, 0.006, rng.uniform(0, 6.3), 0.0))
    mat = NF.material(bpy, 'in_grain_kernel', 'clay_mustard', 3, 0.85)
    o = NF.instances(bpy, 'kernels', (NF.CUBE_V, NF.CUBE_F), kern, mat, 0.2, rng)
    return out + ([o] if o is not None else [])


TG.GARAGE_THINGS['gr_floor'] = gr_floor_things

# ---- the pieces ------------------------------------------------------------------------------------------------------------
HALL_AT = dict(racking=(8.0, 46.0), bin=(22.0, 45.0), forklift=(34.0, 46.0), camp=(48.0, 45.0), sacks=(7.0, 26.0), seed=(19.0, 26.0), spill=(31.0, 26.0),
               sandbags=(44.0, 26.0), wall_ew=(10.0, 8.0), wall_ns=(57.5, 6.0))
COLD_AT = dict(vault=(8.0, 46.0), coldwall=(24.0, 46.0), plant=(40.0, 45.0), carts=(7.0, 26.0), counter=(20.0, 26.0))
WALL_H = 4.0


def sack(P, x, y, z, rng, a=0.0, m=None):
    """a woven grain sack lying on its side, 0.8 by 0.5, its tied end"""
    m = m or ('gr_sack' if rng.rand() < 0.7 else 'gr_sack_b')
    P.box(m, x, x + 0.8, y, y + 0.5, z, z + 0.22); P.box(m, x + 0.05, x + 0.75, y + 0.05, y + 0.45, z + 0.22, z + 0.27)
    P.box('gr_tie', x + 0.76, x + 0.84, y + 0.2, y + 0.3, z + 0.05, z + 0.17)


def pallet_of_sacks(P, x, y, z, rng, layers=3):
    P.box('bt_pallet', x, x + 1.2, y, y + 1.0, z, z + 0.14)
    for l in range(layers):
        for i in range(2):
            sack(P, x + 0.1 + (0.0 if l % 2 else 0.2) * 0, y + 0.02 + i * 0.48, z + 0.14 + l * 0.26, rng)


def racking(P, ox, oy, rng):
    """pallet racking a tile long (so RRR is one run): blue uprights every 2.7 m, orange step beams at three levels, pallets of sacks on
    them, gaps where they were taken, the wire decks"""
    y0, y1 = oy + 0.4, oy + 1.5
    for x in np.arange(ox - 6.0, ox + 6.01, 2.4):
        xx = min(max(x, ox - 5.96), ox + 5.96)
        for y in (y0, y1): P.box('gr_upright', xx - 0.04, xx + 0.04, y - 0.04, y + 0.04, 0.0, 4.8)
        for z in np.arange(0.6, 4.6, 0.6): P.bar('gr_upright', (xx, y0, z), (xx, y1, z + 0.5), 0.015)
    for z in (1.6, 3.2):
        for y in (y0, y1): P.box('gr_beam', ox - 6.0, ox + 6.0, y - 0.05, y + 0.05, z - 0.12, z)
    for b in range(5):
        x = ox - 6.0 + b * 2.4
        for z in (0.0, 1.6, 3.2):
            if rng.rand() < 0.22: continue
            pallet_of_sacks(P, x + 0.15, y0 + 0.05, z, rng, layers=2 if z > 0 else 3)
            if rng.rand() < 0.5: pallet_of_sacks(P, x + 1.15, y0 + 0.05, z, rng, layers=2)


def sacks(P, ox, oy, rng):
    """grain sacks on pallets in a block of five, one slit and its grain run out in a cone, loose sacks thrown down (a piece of cover must
    paint a tenth of its tile to read as one on his phone: COMBAT FOUR's 9%)"""
    for k, (dx, dy) in enumerate(((-3.6, 0.5), (-2.3, 0.5), (-1.0, 0.6), (-3.0, 1.7), (-1.7, 1.8))):
        pallet_of_sacks(P, ox + dx, oy + dy, 0.0, rng, layers=4 - k % 2)
    sack(P, ox + 0.4, oy + 0.5, 0.0, rng, m='gr_sack_b'); P.drum('gr_grain', ox + 1.5, oy + 0.7, 0.0, 0.28, 0.55, 16, 0.05)
    for _ in range(6): sack(P, ox + rng.uniform(0.0, 2.2), oy + rng.uniform(1.2, 2.4), 0.0, rng)


def gbin(P, ox, oy, rng):
    """a grain bin: its ribbed steel ring, the cone roof, the peak's cap, the ladder up its side, the auger's spout and its pile"""
    cx, cy, r, h = ox, oy + 2.6, 2.4, 3.6
    P.drum('fd_ring', cx, cy, 0.0, 0.2, r + 0.1, 32); P.drum('gr_bin', cx, cy, 0.2, h, r, 32)
    for z in np.arange(0.5, h, 0.35): P.drum('gr_bin_d', cx, cy, z, z + 0.04, r + 0.01, 32)
    P.drum('gr_bin', cx, cy, h, h + 1.4, r + 0.1, 32, 0.4); P.drum('gr_bin_d', cx, cy, h + 1.4, h + 1.6, 0.42, 16)
    for z in np.arange(0.4, h + 1.2, 0.3): P.box('bt_frame', cx - 0.25, cx + 0.25, cy - r - 0.22, cy - r - 0.19, z, z + 0.03)
    for x in (cx - 0.25, cx + 0.25): P.box('bt_frame', x - 0.03, x + 0.03, cy - r - 0.25, cy - r - 0.17, 0.0, h + 1.3)
    P.bar('gr_auger', (cx + r * 0.7, cy - r * 0.7, 0.6), (cx + r + 1.2, cy - r - 0.6, 1.4), 0.12); P.drum('gr_grain', cx + r + 1.3, cy - r - 0.7, 0.0, 0.35, 0.6, 16, 0.05)


def seed(P, ox, oy, rng):
    """seed crates stacked, their lids nailed, the stencils blank, eight stacks and one open, its packets"""
    for k in range(8):
        x = ox - 3.0 + (k % 4) * 1.0; y = oy + 0.6 + (k // 4) * 0.75
        n = 1 + (k * 7 + 3) % 3
        for i in range(n): P.box('gr_crate', x, x + 0.9, y, y + 0.7, i * 0.5, i * 0.5 + 0.48); P.box('gr_crate_d', x + 0.05, x + 0.85, y - 0.005, y, i * 0.5 + 0.2, i * 0.5 + 0.3)
    P.box('gr_crate', ox + 1.2, ox + 2.1, oy + 0.4, oy + 1.1, 0.0, 0.45); P.box('aq_black', ox + 1.25, ox + 2.05, oy + 0.45, oy + 1.05, 0.44, 0.45)
    for i in range(8): P.box(('paper', 'gr_packet')[i % 2], ox + 1.3 + (i % 4) * 0.18, ox + 1.45 + (i % 4) * 0.18, oy + 0.5 + (i // 4) * 0.25, oy + 0.7 + (i // 4) * 0.25, 0.42, 0.47)


def forklift(P, ox, oy, rng):
    """a forklift, its forks down with a pallet of sacks still on them, the mast, the overhead guard, the counterweight; the next pallet
    waiting beside it and a pallet jack left in the aisle"""
    x0, x1, y0, y1 = ox - 1.0, ox + 1.0, oy + 1.6, oy + 4.0
    for (x, y) in ((x0 + 0.2, y0 + 0.4), (x1 - 0.2, y0 + 0.4), (x0 + 0.2, y1 - 0.4), (x1 - 0.2, y1 - 0.4)): P.drum('aq_black', x, y, 0.0, 0.5, 0.28, 12)
    P.box('gr_fork', x0, x1, y0, y1, 0.3, 1.1); P.box('gr_fork_d', x0, x1, y1 - 0.7, y1, 0.3, 1.5)
    for x in (x0 + 0.05, x1 - 0.1): P.box('rubber', x, x + 0.05, y0 + 0.2, y0 + 0.25, 1.1, 2.2); P.box('rubber', x, x + 0.05, y1 - 0.9, y1 - 0.85, 1.1, 2.2)
    P.box('rubber', x0, x1, y0 + 0.2, y1 - 0.85, 2.2, 2.25)
    P.box('gr_mast', x0 + 0.2, x1 - 0.2, y0 - 0.1, y0, 0.0, 2.5)
    for x in (x0 + 0.35, x1 - 0.5): P.box('chrome', x, x + 0.12, y0 - 1.3, y0 - 0.1, 0.05, 0.1)
    pallet_of_sacks(P, ox - 0.6, y0 - 1.25, 0.1, rng, layers=2)
    P.box('gr_seat', x0 + 0.5, x1 - 0.5, y0 + 0.8, y0 + 1.3, 1.1, 1.5)
    pallet_of_sacks(P, ox + 1.4, oy + 0.3, 0.0, rng, layers=3); pallet_of_sacks(P, ox - 2.8, oy + 0.6, 0.0, rng, layers=2)
    jx, jy = ox + 1.5, oy + 2.0                                                                                # the pallet jack
    P.box('bt_jack', jx, jx + 0.15, jy, jy + 1.2, 0.02, 0.1); P.box('bt_jack', jx + 0.6, jx + 0.75, jy, jy + 1.2, 0.02, 0.1)
    P.box('bt_jack', jx, jx + 0.75, jy - 0.2, jy, 0.02, 0.3); P.bar('bt_jack', (jx + 0.38, jy - 0.1, 0.3), (jx + 0.38, jy - 0.6, 1.2), 0.03)


def spill(P, ox, oy, rng):
    """spilled grain: a long drift of it from split sacks, the sacks emptied flat, footprints through it, a broom left in it"""
    for k in range(8): P.drum('gr_grain', ox - 3.4 + k * 0.9 + rng.uniform(-0.2, 0.2), oy + 0.9 + rng.uniform(-0.4, 0.6), 0.0, 0.1 + 0.14 * rng.rand(), 0.6 + 0.35 * rng.rand(), 16, 0.1)
    for k in range(5): P.poly('gr_sack', [(ox - 3.4 + k * 1.4, oy + 1.9), (ox - 2.7 + k * 1.4, oy + 2.0), (ox - 2.8 + k * 1.4, oy + 2.5), (ox - 3.5 + k * 1.4, oy + 2.4)], 0.0, 0.03)
    for k in range(3): sack(P, ox - 3.0 + k * 2.2, oy + 2.6, 0.0, rng)
    for i in range(12): u = ox - 3.6 + i * 0.6; P.box('gr_print', u, u + 0.12, oy + 0.8 + (i % 2) * 0.25, oy + 1.06 + (i % 2) * 0.25, 0.1, 0.12)
    P.bar('ch_trunk', (ox + 2.4, oy + 0.4, 0.02), (ox + 3.6, oy + 1.1, 0.04), 0.02); P.box('gr_crate_d', ox + 2.2, ox + 2.6, oy + 0.25, oy + 0.55, 0.0, 0.08)


def sandbags(P, ox, oy, rng):
    """sandbags waist high in a U, sacks of grain laid among them where the sand ran out"""
    for l in range(4):
        for i in range(6):
            x = ox - 3.0 + i * 0.85 + (0.42 if l % 2 else 0.0)
            if x > ox + 2.2: continue
            sack(P, x, oy + 0.6, l * 0.26, rng, m=('ar_bag' if (i + l) % 3 else 'gr_sack'))
    for side in (ox - 3.1, ox + 2.2):
        for l in range(3):
            for i in range(2): sack(P, side, oy + 1.15 + i * 0.85, l * 0.26, rng, m='ar_bag' if (i + l) % 2 else 'gr_sack')


def camp(P, ox, oy, rng):
    """the guards' camp: three cots and their blankets, a drum fire's ring of stones, a table with the radio and a water jug, a rifle on
    a crate, a pallet stood on end with the tally of the days scratched on it, and where it stops"""
    for k, (dx, dy) in enumerate(((-3.4, 0.6), (-3.4, 1.8), (-1.2, 2.6))):
        x, y = ox + dx, oy + dy
        P.box('bt_frame', x, x + 2.0, y, y + 0.75, 0.35, 0.4); P.box(('gr_blanket', 'gr_blanket_b', 'gr_blanket')[k], x + 0.05, x + 1.95, y + 0.05, y + 0.7, 0.4, 0.5)
        for (u, v) in ((x, y), (x + 1.95, y), (x, y + 0.7), (x + 1.95, y + 0.7)): P.box('bt_frame', u, u + 0.05, v, v + 0.05, 0.0, 0.4)
    P.drum('fd_drum_r', ox + 0.2, oy + 1.2, 0.0, 0.9, 0.29, 16); P.drum('aq_black', ox + 0.2, oy + 1.2, 0.88, 0.9, 0.27, 16)
    for i in range(9): a = 6.28 * i / 9; P.drum('fd_gravel', ox + 0.2 + 0.6 * math.cos(a), oy + 1.2 + 0.6 * math.sin(a), 0.0, 0.12, 0.09, 6)
    tx, ty = ox - 0.6, oy - 0.2                                                                                # the table, the radio, the jug
    P.box('gr_crate', tx, tx + 1.4, ty, ty + 0.7, 0.7, 0.75)
    for (u, v) in ((tx + 0.05, ty + 0.05), (tx + 1.3, ty + 0.05), (tx + 0.05, ty + 0.6), (tx + 1.3, ty + 0.6)): P.box('bt_frame', u, u + 0.05, v, v + 0.05, 0.0, 0.7)
    P.box('fd_radio', tx + 0.1, tx + 0.6, ty + 0.15, ty + 0.45, 0.75, 0.95); P.drum('cp_bottle_b', tx + 1.0, ty + 0.35, 0.75, 1.1, 0.12, 10)
    P.box('gr_crate', ox + 1.2, ox + 2.0, oy + 0.4, oy + 1.0, 0.0, 0.5); P.box('aq_black', ox + 1.25, ox + 1.95, oy + 0.65, oy + 0.75, 0.5, 0.56); P.box('ar_stock', ox + 1.25, ox + 1.55, oy + 0.64, oy + 0.76, 0.5, 0.58)
    x, y = ox + 2.4, oy + 2.2                                                                                 # the pallet on end, the tally
    P.box('bt_pallet', x, x + 1.2, y, y + 0.14, 0.0, 1.0)
    for g in range(11):
        gx = x + 0.08 + (g % 6) * 0.18; gz = 0.6 if g < 6 else 0.25
        for s_ in range(4): P.box('gr_tally', gx + s_ * 0.03, gx + s_ * 0.03 + 0.008, y - 0.005, y, gz, gz + 0.22)
        if g < 10: P.bar('gr_tally', (gx - 0.01, y - 0.004, gz + 0.02), (gx + 0.12, y - 0.004, gz + 0.2), 0.004)


def vault(P, ox, oy, rng):
    """THE MEDICINE VAULT: the walk-in's front a tile long in insulated panel, its door a foot thick on its heavy hinges, the handle, a chain
    and padlock through it, the strip curtain behind, the temperature display beside the door STILL LIT"""
    y0 = oy + 0.5
    P.box('gr_panel', ox - 6.0, ox + 6.0, y0, y0 + 0.3, 0.0, 3.2)
    for x in np.arange(ox - 6.0, ox + 6.01, 1.2): P.box('gr_panel_d', max(ox - 6.0, x - 0.01), min(ox + 6.0, x + 0.01), y0 - 0.004, y0, 0.0, 3.2)
    P.box('gr_panel_d', ox - 6.0, ox + 6.0, y0 - 0.03, y0 + 0.33, 3.2, 3.28)
    x0, x1 = ox - 1.0, ox + 0.6
    P.box('gr_door', x0, x1, y0 - 0.32, y0, 0.05, 2.25); P.box('gr_panel_d', x0 - 0.06, x1 + 0.06, y0 - 0.02, y0, 0.0, 2.32)
    for z in (0.35, 1.85): P.box('chrome', x1 - 0.05, x1 + 0.12, y0 - 0.3, y0 - 0.05, z, z + 0.25)
    P.box('chrome', x0 + 0.1, x0 + 0.3, y0 - 0.45, y0 - 0.32, 1.0, 1.2); P.bar('fd_chain', (x0 + 0.2, y0 - 0.4, 1.1), (x1 + 0.2, y0 - 0.1, 1.15), 0.02)
    P.box('chrome', x0 + 0.15, x0 + 0.3, y0 - 0.5, y0 - 0.42, 0.85, 1.0)
    P.box('aq_black', ox + 1.0, ox + 1.5, y0 - 0.03, y0, 1.4, 1.7); P.box('gr_temp', ox + 1.06, ox + 1.44, y0 - 0.035, y0 - 0.03, 1.45, 1.65)   # the temperature light, on
    P.box('gr_frost', ox - 6.0, ox + 6.0, y0 - 0.006, y0, 0.0, 0.25)
    P.box('fd_guard', ox + 2.0, ox + 2.6, y0 - 0.02, y0, 1.6, 2.2)


def coldwall(P, ox, oy, rng):
    """a cold room's wall a tile long: insulated panels, the frost line at their foot, a doorway hung with a strip curtain, the unit
    cooler's drip stain"""
    y0 = oy + 0.5
    for (a, b) in ((ox - 6.0, ox - 1.0), (ox + 1.0, ox + 6.0)):
        P.box('gr_panel', a, b, y0, y0 + 0.3, 0.0, 3.2); P.box('gr_frost', a, b, y0 - 0.006, y0, 0.0, 0.3)
        for x in np.arange(a, b + 0.01, 1.2): P.box('gr_panel_d', max(a, x - 0.01), min(b, x + 0.01), y0 - 0.004, y0, 0.0, 3.2)
    P.box('gr_panel', ox - 1.0, ox + 1.0, y0, y0 + 0.3, 2.4, 3.2)
    for x in np.arange(ox - 0.95, ox + 0.95, 0.2): P.box('gr_strip', x, x + 0.19, y0 + 0.12, y0 + 0.14, 0.05 + 0.1 * rng.rand(), 2.4)
    P.box('gr_panel_d', ox - 6.0, ox + 6.0, y0 - 0.03, y0 + 0.33, 3.2, 3.28)
    P.box('fd_runstain', ox + 3.0, ox + 3.6, y0 - 0.006, y0 - 0.004, 1.0, 3.1)


def plant(P, ox, oy, rng):
    """the refrigeration plant: three compressors on their skid, the receiver tank lying across, the condenser with its fans, the lines up
    and away, frost on the suction line"""
    x0, x1, y0, y1 = ox - 4.4, ox + 4.4, oy + 0.6, oy + 3.6
    P.box('fd_skid', x0, x1, y0, y1, 0.0, 0.2)
    for k in range(3):
        x = x0 + 0.8 + k * 1.6; P.tube_x('gr_comp', x, x + 1.2, y0 + 0.9, 0.7, 0.45, 16); P.box('gr_comp_d', x + 0.1, x + 1.1, y0 + 0.5, y0 + 1.3, 0.2, 0.4)
    P.tube_x('gr_recv', x0 + 0.6, x0 + 4.6, y1 - 0.8, 0.6, 0.35, 16)
    P.box('bt_case', x1 - 3.0, x1, y0 + 0.2, y1 - 0.2, 0.2, 2.0)
    for k in range(2):
        cx = x1 - 2.25 + k * 1.5; P.drum('bt_case_d', cx, (y0 + y1) / 2, 2.0, 2.25, 0.65, 20); P.drum('aq_black', cx, (y0 + y1) / 2, 2.2, 2.26, 0.58, 20)
        for i in range(6): a = math.pi * i / 6; P.bar('bt_louvre', (cx - 0.58 * math.cos(a), (y0 + y1) / 2 - 0.58 * math.sin(a), 2.27), (cx + 0.58 * math.cos(a), (y0 + y1) / 2 + 0.58 * math.sin(a), 2.27), 0.01)
    for k in range(2): P.bar('gr_line' if k else 'gr_frost', (x0 + 1.0 + k * 0.4, y0 + 0.4, 1.1), (x0 + 1.0 + k * 0.4, y0 + 0.4, 3.0), 0.05 + 0.02 * k)
    for z in np.arange(0.3, 1.9, 0.15): P.box('bt_louvre', x1 - 2.9, x1 - 0.1, y0 + 0.17, y0 + 0.2, z, z + 0.05)


def carts(P, ox, oy, rng):
    """medicine carts: three drawer carts, a drawer pulled, the boxes and blister packs; cold boxes stacked, one with its lid off; the
    medicine fridge, glass door, its light dead"""
    for k, (dx, dy) in enumerate(((-3.0, 0.7), (-1.8, 1.2), (-0.6, 0.6), (-2.6, 2.1))):
        x, y = ox + dx, oy + dy
        for (u, v) in ((x, y), (x + 0.8, y), (x, y + 0.5), (x + 0.8, y + 0.5)): P.drum('aq_black', u + 0.05, v + 0.05, 0.0, 0.1, 0.05, 8)
        P.box('gr_cart', x, x + 0.9, y, y + 0.6, 0.1, 1.0); P.box('gr_cart_d', x - 0.02, x + 0.92, y - 0.02, y + 0.62, 1.0, 1.04)
        for d in range(5): P.box('gr_cart_d', x + 0.05, x + 0.85, y - 0.01, y, 0.15 + d * 0.17, 0.28 + d * 0.17)
        if k == 0: P.box('gr_cart', x + 0.05, x + 0.85, y - 0.45, y, 0.66, 0.8)
        for i in range(4): P.box(('gr_med', 'paper', 'gr_med_b')[i % 3], x + 0.1 + i * 0.18, x + 0.24 + i * 0.18, y + 0.1, y + 0.3, 1.04, 1.12)
    for i in range(3): P.box('gr_coldbox', ox + 0.6, ox + 1.4, oy + 0.6, oy + 1.1, i * 0.5, i * 0.5 + 0.48)
    P.box('gr_coldbox', ox + 1.6, ox + 2.4, oy + 0.6, oy + 1.1, 0.0, 0.5); P.box('aq_black', ox + 1.65, ox + 2.35, oy + 0.65, oy + 1.05, 0.49, 0.5)
    P.poly('gr_coldbox', [(ox + 2.5, oy + 0.4), (ox + 3.3, oy + 0.5), (ox + 3.25, oy + 1.0), (ox + 2.45, oy + 0.9)], 0.0, 0.05)
    fx, fy = ox + 0.6, oy + 1.6                                                                                # the medicine fridge
    P.box('gr_cart', fx, fx + 0.75, fy, fy + 0.7, 0.0, 1.9); P.box('gr_strip', fx + 0.05, fx + 0.7, fy - 0.01, fy, 0.1, 1.8)
    for z in (0.5, 0.9, 1.3): P.box('chrome', fx + 0.06, fx + 0.69, fy + 0.02, fy + 0.6, z, z + 0.02)


def counter(P, ox, oy, rng):
    """the dispensing counter: its steel front, the grille over it to the ceiling, the slot, the ledger open, two cold boxes behind"""
    y0, y1 = oy + 0.6, oy + 1.3
    P.box('gr_cart', ox - 3.0, ox + 3.0, y0, y1, 0.0, 1.05); P.box('gr_cart_d', ox - 3.0, ox + 3.0, y0 - 0.02, y1 + 0.02, 1.05, 1.09)
    for x in np.arange(ox - 3.0, ox + 3.01, 0.12): P.box('gr_grille', x - 0.008, x + 0.008, (y0 + y1) / 2 - 0.01, (y0 + y1) / 2 + 0.01, 1.09, 2.6)
    for z in np.arange(1.2, 2.6, 0.3): P.box('gr_grille', ox - 3.0, ox + 3.0, (y0 + y1) / 2 - 0.01, (y0 + y1) / 2 + 0.01, z, z + 0.015)
    P.box('aq_black', ox - 0.3, ox + 0.3, y0 - 0.02, y0, 1.1, 1.25)
    P.box('paper', ox - 1.6, ox - 0.9, y0 + 0.1, y0 + 0.5, 1.09, 1.1); P.box('ch_binder', ox - 0.95, ox - 0.9, y0 + 0.1, y0 + 0.5, 1.09, 1.11)
    for x in (ox + 0.8, ox + 1.8): P.box('gr_coldbox', x, x + 0.8, y1 + 0.3, y1 + 0.8, 0.0, 0.5)


def wall_ew(P, ox, oy, rng):
    """the distribution center's tilt-up concrete a tile long: its panel joints, the dock bumpers' black scars at a truck's height, stains"""
    P.box('bt_wall', ox - 6.0, ox + 6.0, oy, oy + 0.3, 0.0, WALL_H)
    for x in (ox - 6.0, ox, ox + 6.0): P.box('aq_black', max(ox - 6.0, x - 0.012), min(ox + 6.0, x + 0.012), oy - 0.004, oy, 0.0, WALL_H)
    for x in (ox - 4.0, ox - 1.2, ox + 2.8): P.box('rubber', x, x + 0.25, oy - 0.12, oy, 0.9, 1.4); P.box('aq_black', x - 0.3, x + 0.55, oy - 0.006, oy - 0.004, 0.85, 1.5)
    P.box('pd_cap', ox - 6.0, ox + 6.0, oy - 0.02, oy + 0.32, WALL_H, WALL_H + 0.05)
    for _ in range(10): u, z = ox + rng.uniform(-5.8, 5.6), rng.uniform(0.1, 3.0); P.box('stain', u, u + rng.uniform(0.2, 0.9), oy - 0.006, oy - 0.004, z, z + rng.uniform(0.05, 0.4))


def wall_ns(P, ox, oy, rng):
    P.box('bt_wall', ox - 0.15, ox + 0.15, oy, oy + 12.0, 0.0, WALL_H); P.box('pd_cap', ox - 0.17, ox + 0.17, oy, oy + 12.0, WALL_H, WALL_H + 0.05)


HALL_F = dict(racking=racking, bin=gbin, forklift=forklift, camp=camp, sacks=sacks, seed=seed, spill=spill, sandbags=sandbags, wall_ew=wall_ew, wall_ns=wall_ns)
COLD_F = dict(vault=vault, coldwall=coldwall, plant=plant, carts=carts, counter=counter)


def gr_hall_parts(P, rng):
    for k, f in HALL_F.items(): f(P, *HALL_AT[k], rng)


def gr_cold_parts(P, rng):
    for k, f in COLD_F.items(): f(P, *COLD_AT[k], rng)


def gr_mats(bpy, NF, F, M, which):
    if which not in ('gr_hall', 'gr_cold', 'tun_pieces'): return
    if which in ('gr_hall', 'gr_cold'): FD.fd_mats(bpy, NF, F, M, 'fd_pumps')
    m = lambda n, role, step, mul: NF.material(bpy, n, role, step, mul)
    M.update(gr_sack=m('in_sack_woven', 'tape_masking', 3, 0.88), gr_sack_b=m('in_sack_burlap', 'tape_masking', 2, 0.92), gr_tie=m('in_sack_tie', 'clay_rust', 1, 1.0),
             gr_upright=m('in_rack_upright_blue', 'clay_teal', 1, 1.0), gr_beam=m('in_rack_beam_orange', 'clay_rust', 3, 0.92), gr_grain=m('in_grain_pile', 'clay_mustard', 3, 0.9),
             gr_bin=m('in_bin_steel', 'tape_grey', 3, 0.9), gr_bin_d=m('in_bin_rib', 'tape_grey', 1, 1.0), gr_auger=m('in_auger', 'clay_mustard', 1, 1.0),
             gr_crate=m('in_seed_crate', 'tape_masking', 2, 0.9), gr_crate_d=m('in_crate_band', 'tape_masking', 1, 1.0), gr_packet=m('in_seed_packet', 'clay_teal', 3, 0.92),
             gr_fork=m('in_forklift_yellow', 'clay_mustard', 2, 0.95), gr_fork_d=m('in_forklift_weight', 'rubber', 2, 1.0), gr_mast=m('in_forklift_mast', 'rubber', 1, 1.0),
             gr_seat=m('in_forklift_seat', 'rubber', 3, 1.0), gr_print=m('in_grain_print', 'tape_masking', 1, 1.0), gr_blanket=m('in_blanket_olive', 'metal_painted', 2, 0.95),
             gr_blanket_b=m('in_blanket_grey', 'tape_grey', 2, 0.92), gr_tally=m('in_tally_scratch', 'clay_bone', 4, 0.86), gr_panel=m('in_cold_panel', 'clay_bone', 3, 0.9),
             gr_panel_d=m('in_cold_panel_seam', 'tape_grey', 2, 0.92), gr_door=m('in_vault_door', 'clay_bone', 3, 0.88), gr_temp=m('in_temp_lit', 'sodium', 4, 1.0),
             gr_frost=m('in_frost_line', 'clay_bone', 4, 0.84), gr_strip=m('in_strip_curtain', 'glass_eye', 1, 1.0), gr_comp=m('in_compressor', 'metal_painted', 2, 0.95),
             gr_comp_d=m('in_compressor_base', 'metal_painted', 1, 1.0), gr_recv=m('in_receiver', 'tape_grey', 2, 0.92), gr_line=m('in_ref_line', 'clay_rust', 1, 1.0),
             gr_cart=m('in_med_cart', 'clay_bone', 3, 0.9), gr_cart_d=m('in_med_drawer', 'clay_teal', 1, 1.0), gr_med=m('in_med_box', 'clay_bone', 4, 0.86),
             gr_med_b=m('in_med_box_teal', 'clay_teal', 3, 0.92), gr_coldbox=m('in_cold_box', 'clay_teal', 2, 0.95), gr_grille=m('in_counter_grille', 'chrome', 1, 1.0),
             gr_duct=m('in_cooler_duct', 'chrome', 1, 1.0))


TG.PARTS['gr_hall'] = gr_hall_parts
TG.PARTS['gr_cold'] = gr_cold_parts
TG.MAT_HOOKS.append(gr_mats)


# ---- the ceiling: the truck stop's steel roof, the unit coolers' ducts across every bay ---------------------------------------------
def ceil_granary(P, rng):
    TS.ceil_truckstop(P, rng)
    for r in range(-1, 6):
        _, y = TG.at(0, r, 0, 3.2, 0.6); P.tube_x('gr_duct', -3.0, 63.0, y, 0.6, 0.28, 14)                     # a cooler's duct, every bay
        for c in range(-1, 6):
            for lx in (2.0, 6.0, 10.0):
                x = c * TMT + lx; P.drum('gr_duct', x, y - 0.35, 0.3, 0.6, 0.12, 10); P.drum('aq_black', x, y - 0.35, 0.29, 0.31, 0.1, 10)


TG.CEILINGS['granary'] = (ceil_granary, 'granary/granary_ceiling.webp', "the distribution center's steel roof from under it: the deck, the girders, the open-web joists, a skylight and a dead lamp in every bay, and the unit coolers' duct with its drops across every bay")
TG.CEIL_DATA['granary'] = 'granary/granary.json'

# ---- the cut (the inside kit's) --------------------------------------------------------------------------------------------------
KIND = dict(racking='WALL', sacks='COVER', bin='WALL', seed='COVER', forklift='COVER', spill='LOW_COVER', sandbags='LOW_COVER', camp='COVER',
            vault='WALL', coldwall='WALL', carts='LOW_COVER', plant='WALL', counter='COVER', wall_ew='WALL', wall_ns='WALL')
HM = dict(racking=4.8, sacks=1.2, bin=5.2, seed=1.5, forklift=2.5, spill=0.3, sandbags=1.05, camp=1.1, vault=3.3, coldwall=3.3, carts=1.9, plant=3.0,
          counter=2.6, wall_ew=WALL_H + 0.05, wall_ns=WALL_H + 0.05)
NAME = dict(racking='PALLET RACKING', sacks='GRAIN SACKS', bin='A GRAIN BIN', seed='SEED CRATES', forklift='A FORKLIFT', spill='SPILLED GRAIN',
            sandbags='SANDBAGS', camp="THE GUARDS' CAMP", vault='THE MEDICINE VAULT', coldwall="A COLD ROOM'S WALL", carts='MEDICINE CARTS',
            plant='THE REFRIGERATION PLANT', counter='THE DISPENSING COUNTER', wall_ew="THE CENTER'S WALL", wall_ns="THE CENTER'S WALL")
BOX = dict(racking=(-6.0, 6.01, -0.1, 1.7 + 4.85 * 1.45), bin=(-2.8, 4.0, -0.6, 5.2 + 5.25 * 1.45), forklift=(-3.0, 2.6, 0.0, 4.2 + 2.55 * 1.45),
           camp=(-3.8, 3.8, -0.4, 3.5 + 1.15 * 1.45), sacks=(-3.8, 2.6, 0.2, 3.0 + 1.25 * 1.45), seed=(-3.2, 2.3, 0.2, 2.2 + 1.55 * 1.45),
           spill=(-4.2, 3.8, -0.2, 3.2 + 0.4 * 1.45), sandbags=(-3.4, 2.8, 0.4, 2.9 + 1.1 * 1.45), wall_ew=(-6.0, 6.01, -0.3, 0.4 + (WALL_H + 0.1) * 1.45),
           wall_ns=(-0.6, 0.6, -0.05, 12.1 + (WALL_H + 0.1) * 1.45), vault=(-6.0, 6.01, -0.1, 0.9 + 3.3 * 1.45), coldwall=(-6.0, 6.01, -0.1, 0.9 + 3.3 * 1.45),
           plant=(-4.6, 4.6, 0.4, 3.8 + 3.05 * 1.45), carts=(-3.2, 3.5, 0.0, 2.8 + 1.95 * 1.45), counter=(-3.2, 2.8, 0.4, 2.2 + 2.65 * 1.45))
SHADOW = dict(wall_ns=0.5, racking=0.6, vault=0.6, coldwall=0.6, bin=0.6)

K = KIT.make(TG, kit='granary', prefix='gr_', floor_render='gr_floor', floor_lists=[('floor', ROWS), ('ring', ROWS)],
             scenes=[('gr_hall', HALL_AT), ('gr_cold', COLD_AT)], box=BOX, kind=KIND, hm=HM, name=NAME, shadow=SHADOW, date='12_05', lane_tag='COOK9',
             lane="cook 9 (COOK FIVE's list, after COOK EIGHT)", version='cook9-granary-art-12-05',
             art_for="COMBAT FOUR's granary (slices/fight_ground/granary/granary.json): the names its handoff asked for, the garage's format. floor.floor and floor.ring are the distribution center's sealed slab (its joints every 4 m, the forklifts' tyre-black lanes, grain trodden in pale drifts and into the joints, a rat's path, loose kernels), every mark inside its tile; laid from twenty of the sheet's cells.",
             how_it_lays={'the grain hall': "gr_racking is pallet racking a tile long, so RRR is one run, its pallets of sacks with gaps where they were taken; the guards' camp keeps the tally of the days.",
                          'the cold rooms': "gr_vault is the medicine vault's front a tile long, its temperature light still on; gr_coldwall a cold room's wall a tile long, so WWW is one wall, the strip curtain in its doorway."},
             sheet_name='THE_GRANARY', card_id='cook9-the-granary-12-5', heading='THE GRANARY, BEFORE AND NOW',
             sub='on his phone, 390 x 844, as the fight opens in the grain hall: before (every piece a stand-in), now, and now with the roof at his 10%',
             off_label='NOW, THE ROOF OFF', meets_label='NOW, AS HE MEETS IT: THE ROOF AT 10%', close_title='CLOSE IN, AND THE COLD ROOMS',
             close_sub='the racking and the guards\' camp; the cold rooms: the medicine vault, the plant, the carts, the counter',
             closes=[('THE RACKING', 'racking'), ('THE CAMP', 'camp')], other=('THE COLD ROOMS', 'cold'), pieces_title='THE PIECES AT THEIR OWN PIXELS',
             pieces_sub="racking, a grain bin, a forklift, the guards' camp, sacks, seed, spill, sandbags; the vault, a cold wall, the plant, carts, the counter",
             rows=[(('racking', 'vault'), 190), (('bin', 'plant', 'forklift'), 220), (('camp', 'sacks', 'seed', 'counter'), 150), (('spill', 'sandbags', 'carts', 'wall_ew'), 130)],
             floor_title="THE CENTER'S FLOOR AND THE ROOF AT FULL STRENGTH", floor_sub='the slab, the forklifts\' lanes, grain in the joints; the joists, a skylight, the coolers\' duct')


def cut(): KIT.cut(K)


def sheet(before_dir, page_dir): KIT.sheet(K, before_dir, page_dir)


if __name__ == '__main__':
    a = sys.argv[1:]
    if a and a[0] == 'render':
        for n in [x for x in a[1:] if not x.startswith('--')]:
            fn = TG.scene_ground(n, '--quick' in a) if n == 'gr_floor' else TG.scene_pieces(n, '--quick' in a) if n in ('gr_hall', 'gr_cold') else TG.scene_ceiling('granary', '--quick' in a)
            print('  rendered', n, fn, flush=True)
    elif a and a[0] == 'cut': cut()
    elif a and a[0] == 'sheet': sheet(a[1], a[2])
    else: print(__doc__)
