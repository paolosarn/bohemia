#!/usr/bin/env python3
"""BOHEMIA -- FIGHT SCREEN SEVENTEEN [the ceilings] 12/13/26: THE TEN INSIDES' CEILINGS THAT WERE STILL DRAWN IN CODE.

VAMILY rule 634(d) (NO OLD ASSET: every stand-in replaced, nothing shows a stand-in while loading; his screen law 15) and rule 451(a)
(an inside shows its ceiling, faint, at about 10%). ASSETS ONE's record (records/BOHEMIA_ASSETS_ONE_EVERY_OLD_ASSET_12_13_26.md s3) named
the convention hall, the stadium, the terminal, the data hall and the warehouse as the kinds with no picture. MEASURED FIRST (rule 12):
those five have had COOK FIVE's and COOK SIX's pictures since 11/17 to 11/20 ('have' true, the file in the folder). The insides that
REALLY still wear the fight's drawn stand-in are ten live ones (fight_ground/insides.json lists them, each with a board and a kit, each
'have' false and no picture): the justice center, the mini grand prix, the natural history museum, the radio station, the rail shops,
the animal shelter, the speedway, the storage place, the TV station and the water plant. These are their pictures, made the way every
ceiling since the garage was made: one bay seen from below at the fight's camera, five bays by five that repeat edge to edge, through the
master rig, cut to 645 x 455 (a bay 129 x 91, the picture covering ten fight tiles each way), the data file's ceiling entry 'have' true
and 'tile' [10, 10] (the one agreed edit, KIT.mark_ceiling's). Only the ceilings: the ten insides' PIECES are COOK's list (handoffs/
COOK_FIVE.md, COOK NINE's NEXT) and are not touched here.

Each ceiling is an earlier ceiling CALLED (REUSE-FIRST), with what that building really hangs over its floor added in every bay:
  justice     the police station's dropped grid (the corridor and the courtrooms); a second camera's dome in every bay and a blank
              courtroom placard on two rods. ANALOG HORROR: every hallway is still watched; one placard hangs by one rod
  minigp      the aquarium's black deck (an arcade's), its girders and duct; a dead neon racing stripe in every bay and the finish line's
              checker bunting along every girder. ANALOG HORROR: one stripe still glows, faint, over a track nobody races
  natmuseum   the courthouse's coffered plaster (the halls' high ceiling); a track of dead spots across every bay. ANALOG HORROR: in three
              bays the steel cables the skeleton hung from still hang, its turnbuckles, and nothing on them
  radio       the campus's acoustic drop ceiling (the studios); a ladder tray of coax across every bay and an ON AIR lamp. ANALOG HORROR:
              one ON AIR lamp is still lit
  railshop    the truck stop's steel roof (the shop's trusses); the overhead crane's runway beams along every bay, a smoke jack's
              sooted hood in every bay. ANALOG HORROR: one hoist's hook hangs low on its chain
  shelter     the truck stop's steel roof (the kennels'); a big fan in every bay, one blade gone, and a strip light. ANALOG HORROR: a
              leash tied to the sprinkler main, hanging empty
  speedway    the truck stop's steel roof (the garage row's); an exhaust hose reel in every bay, its hose looping down, and the faded
              checker bunting along every girder
  storage     the truck stop's steel roof (the hall's); the units' wire mesh tops in a grid with the corridors between. ANALOG HORROR:
              somebody lived up on the mesh: a bedroll and a bag seen from below through the wire
  tvstation   the aquarium's black deck (the studio's); the lighting grid's pipes both ways and the fresnels hanging from it, dead.
              ANALOG HORROR: over one empty set one light is still on
  watertreat  the truck stop's steel roof (the gallery's); the pump hall's crane runway, two process mains across every bay with
              their flanges and valve wheels, the stains of the sweat off them

REFERENCE CHECK (the 9/4 standing duty): a courthouse corridor's 2 x 4 grid with its domes; an indoor kart track's black deck and its neon;
a natural history hall's coffered plaster and the aircraft cable of a hung skeleton (the turnbuckles); a broadcast studio's acoustic tile
and its ladder tray; a railroad shop's crane runway and the smoke jacks over the pits; a kennel building's big HVLS fans; a race garage's
hose reels; a self-storage hall's 2 in. wire mesh unit tops; a TV studio's 1.5 in. pipe grid and fresnels; a treatment plant's pump
gallery and its ductile iron mains. Battle Brothers never goes under a roof: no reference game here.
TASTE CHECK: nothing of his is changed; the ceilings stay at the data's 10%.

  <venv>/bin/python tools/bohemia_fight_screen_seventeen_the_ten_ceilings_12_13_26.py render <kit> [<kit> ...] [--quick]
  python3 ... cut          (the ten pictures -> slices/fight_ground/<kit>/<kit>_ceiling.webp; each data file's 'have' and 'tile')
  python3 ... sheet <out>  (every ceiling at full strength, a bay by a bay and a half; the VOTE sheet's bottom row)
"""
import os, sys, json, math
import numpy as np
from PIL import Image

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'tools'))
import bohemia_cook7_inside_kit as KIT                                 # the ceiling's hand-off (mark_ceiling), once (rule 495(b))
import bohemia_cook9_the_jobs_office_finished_12_6_26 as JO            # the newest kit (and the whole chain under it: hangar ... TG)
import bohemia_cook7_the_police_station_finished_11_27_26 as PD        # (already loaded by the chain: its dropped grid)
import bohemia_cook7_the_aquarium_finished_11_28_26 as AQ              # (already loaded: its black deck)
import bohemia_cook6_the_courthouse_finished_11_21_26 as CT            # the courthouse: its coffered plaster and its materials

TG = JO.TG; TS = JO.TS; CP = JO.CP; TMT = TG.TM
at = TG.at

KITS = ('justice', 'minigp', 'natmuseum', 'radio', 'railshop', 'shelter', 'speedway', 'storage', 'tvstation', 'watertreat')


def f17_mats(bpy, NF, F, M, which):
    if which != 'tun_pieces': return
    m = lambda n, role, step, mul: NF.material(bpy, n, role, step, mul)
    M.update(f17_sign=m('in_ceil_f17_placard', 'tape_grey', 1, 1.0), f17_neon=m('in_ceil_f17_neon_dead', 'glass_eye', 2, 1.0),
             f17_neon_lit=m('in_ceil_f17_neon_lit', 'clay_rust', 4, 1.0), f17_chk_w=m('in_ceil_f17_check_white', 'clay_bone', 3, 0.85),
             f17_chk_b=m('in_ceil_f17_check_black', 'rubber', 1, 1.0), f17_rail=m('in_ceil_f17_crane_rail', 'clay_mustard', 2, 0.85),
             f17_soot=m('in_ceil_f17_soot', 'rubber', 0, 1.0), f17_hood=m('in_ceil_f17_hood', 'tape_grey', 2, 0.9),
             f17_fan=m('in_ceil_f17_fan', 'tape_grey', 3, 0.9), f17_strip=m('in_ceil_f17_strip_dead', 'clay_bone', 3, 0.85),
             f17_leash=m('in_ceil_f17_leash', 'clay_rust', 2, 0.95), f17_hose=m('in_ceil_f17_hose', 'rubber', 2, 1.0),
             f17_reel=m('in_ceil_f17_reel', 'clay_rust', 2, 0.9), f17_mesh=m('in_ceil_f17_mesh', 'chrome', 2, 1.0),
             f17_bed=m('in_ceil_f17_bedroll', 'clay_teal', 1, 0.95), f17_bag=m('in_ceil_f17_bag', 'tape_masking', 2, 0.9),
             f17_pipe=m('in_ceil_f17_pipe', 'clay_teal', 2, 0.9), f17_flange=m('in_ceil_f17_flange', 'tape_grey', 1, 1.0),
             f17_wheel=m('in_ceil_f17_valve', 'clay_rust', 2, 0.95), f17_sweat=m('in_ceil_f17_sweat', 'clay_teal', 0, 1.0),
             f17_onair=m('in_ceil_f17_onair_dead', 'clay_rust', 1, 0.9), f17_onair_lit=m('in_ceil_f17_onair_lit', 'clay_rust', 4, 1.0),
             f17_tray=m('in_ceil_f17_tray', 'chrome', 1, 1.0), f17_coax=m('in_ceil_f17_coax', 'rubber', 2, 1.0),
             f17_cable=m('in_ceil_f17_aircraft_cable', 'chrome', 2, 1.0), f17_grid=m('in_ceil_f17_pipe_grid', 'rubber', 2, 1.0),
             f17_fresnel=m('in_ceil_f17_fresnel', 'rubber', 1, 1.0), f17_spot=m('in_ceil_f17_track_spot', 'tape_grey', 1, 1.0))


TG.MAT_HOOKS.append(f17_mats)


# ---- what every bay hangs (each placed the same in every bay, or inside a bay and never on its edge: ANY BAY MEETS ANY BAY) ----------
def bunting(P, rngless_y=0.7):
    """the checker bunting along every girder's line, east to west, faded: small flags on a line, white and black by turns"""
    for r in range(-1, 6):
        _, y = at(0, r, 0, rngless_y, 0.95)
        P.box('f17_chk_b', -3.0, 63.0, y - 0.015, y + 0.015, 0.94, 0.95)
        for k in range(0, 165):
            x = -3.0 + k * 0.4
            P.box('f17_chk_w' if k % 2 else 'f17_chk_b', x + 0.03, x + 0.35, y - 0.3, y, 0.95, 0.97)


def crane_runway(P, lys=(1.4, 10.6)):
    """the overhead crane's runway: a heavy beam and its rail along every bay, east to west"""
    for r in range(-1, 6):
        for ly in lys:
            y0, y1 = TG.band_y(r, ly, 0.45, 1.3); P.box('black', -3.0, 63.0, y0, y1, 0.9, 1.3); P.box('f17_rail', -3.0, 63.0, y0 + 0.12, y1 - 0.12, 1.3, 1.36)


def ceil_justice(P, rng):
    PD.ceil_police(P, rng)
    for r in range(5):
        for c in range(5):
            x, y = at(c, r, 3.0, 2.4, 0.08); P.drum('black', x, y, 0.035, 0.12, 0.12, 12, 0.08)                  # a second dome: every hallway watched
            x, y = at(c, r, 9.0, 9.0, 0.5); one_rod = (c, r) in ((1, 3), (3, 1))
            for dx in (-0.55, 0.55):
                if one_rod and dx > 0: continue
                P.bar('chrome', (x + dx, y + 0.7, 0.04), (x + dx, y, 0.5), 0.012)
            if one_rod: P.bar('f17_sign', (x - 0.7, y, 0.5), (x + 0.6, y, 1.15), 0.09)                          # rule 20: hanging by one rod
            else: P.box('f17_sign', x - 0.7, x + 0.7, y - 0.07, y + 0.07, 0.5, 0.82); P.box('white', x - 0.6, x + 0.6, y - 0.08, y - 0.07, 0.56, 0.76)


def ceil_minigp(P, rng):
    AQ.ceil_aquarium(P, rng)
    bunting(P, 0.75)
    for r in range(5):
        for c in range(5):
            lit = (c, r) == (2, 3)
            pts = [(1.6, 6.2), (3.4, 4.6), (5.2, 6.2), (7.0, 4.6), (8.8, 6.2), (10.4, 4.6)]                        # the neon racing stripe: a zigzag of tube
            for (ax, ay), (bx, by) in zip(pts, pts[1:]):
                a = at(c, r, ax, ay, 0.55); b = at(c, r, bx, by, 0.55)
                P.bar('f17_neon_lit' if lit else 'f17_neon', (a[0], a[1], 0.55), (b[0], b[1], 0.55), 0.06)
            for ax in (1.6, 10.4): a = at(c, r, ax, 5.4, 0.3); P.bar('chrome', (a[0], a[1], 0.04), (a[0], a[1], 0.55), 0.01)


def ceil_natmuseum(P, rng):
    CT.ceil_courthouse(P, rng)
    for r in range(5):
        for c in range(5):
            xa, ya = at(c, r, 1.6, 7.2, 0.5); xb, _ = at(c, r, 10.4, 7.2, 0.5); P.box('f17_spot', xa, xb, ya - 0.05, ya + 0.05, 0.42, 0.5)   # the track
            for k in range(4):
                x, y = at(c, r, 2.6 + k * 2.3, 7.2, 0.75); P.drum('f17_spot', x, y, 0.5, 0.75, 0.12, 12); P.drum('black', x, y, 0.75, 0.76, 0.08, 12)
            if (c, r) in ((1, 1), (3, 2), (2, 4)):                                                                # rule 20: the cables the skeleton hung from, nothing on them
                for lx, ly in ((3.2, 3.0), (8.8, 3.4), (6.0, 9.4)):
                    x, y = at(c, r, lx, ly); L = rng.uniform(2.2, 3.4)
                    P.bar('f17_cable', (x, y, 0.2), (x + rng.uniform(-0.15, 0.15), y, L), 0.018)
                    P.drum('chrome', x, y, L * 0.45, L * 0.45 + 0.25, 0.05, 8)                                    # its turnbuckle
                    P.drum('f17_flange', x, y, L, L + 0.06, 0.07, 8)                                              # the empty clamp


def radio_bay(P, c, r):
    """a ladder tray of coax across the bay (continuous bay to bay) and the ON AIR lamp"""
    y0, y1 = TG.band_y(r, 10.2, 0.6, 0.5)
    P.box('f17_tray', c * TMT, (c + 1) * TMT, y0, y0 + 0.05, 0.45, 0.55); P.box('f17_tray', c * TMT, (c + 1) * TMT, y1 - 0.05, y1, 0.45, 0.55)
    for x in np.arange(c * TMT, (c + 1) * TMT, 0.4): P.box('f17_tray', x, x + 0.05, y0, y1, 0.45, 0.48)
    for x in np.arange(c * TMT, (c + 1) * TMT, 0.6): P.box('f17_coax', x, x + 0.5, y0 + 0.1, y1 - 0.1, 0.4, 0.45)
    if 0 <= c < 5 and 0 <= r < 5:
        x, y = at(c, r, 9.6, 2.6, 0.4); lit = (c, r) == (3, 1)
        P.bar('chrome', (x, y + 0.5, 0.03), (x, y, 0.4), 0.012)
        P.box('f17_hood', x - 0.42, x + 0.42, y - 0.12, y + 0.12, 0.4, 0.66); P.box('f17_onair_lit' if lit else 'f17_onair', x - 0.36, x + 0.36, y - 0.13, y - 0.12, 0.44, 0.62)


def ceil_radio(P, rng): CP.ceil_campus(P, rng, extra=radio_bay)


def ceil_railshop(P, rng):
    TS.ceil_truckstop(P, rng)
    crane_runway(P)
    for r in range(5):
        for c in range(5):
            x, y = at(c, r, 9.0, 6.4, 1.1)                                                                       # the smoke jack's hood over a pit, sooted
            P.drum('f17_hood', x, y, 0.06, 1.1, 0.75, 16, 0.25); P.drum('f17_soot', x, y, 1.1, 1.11, 0.68, 16)
            sx, sy = at(c, r, rng.uniform(7.6, 10.4), rng.uniform(5.2, 7.6)); TG.bloom(P, 'f17_soot', sx, sy, rng.uniform(1.2, 1.8), rng, 9)
            if (c, r) == (1, 2):                                                                                  # rule 20: a hoist's hook hanging low
                x, y = at(c, r, 4.0, 1.4, 1.3)
                for k in range(16): P.drum('steel', x, y, 1.36 + k * 0.16, 1.48 + k * 0.16, 0.05, 6)
                P.drum('f17_rail', x, y, 3.9, 4.15, 0.22, 10)


def ceil_shelter(P, rng):
    TS.ceil_truckstop(P, rng)
    for r in range(5):
        for c in range(5):
            x, y = at(c, r, 9.2, 7.2, 0.9); P.bar('steel', (x, y + 0.9, 0.05), (x, y, 0.9), 0.04)                 # the big fan on its down-rod
            P.drum('f17_fan', x, y, 0.9, 1.05, 0.3, 14)
            gone = (c * 3 + r) % 7 == 2
            for k in range(6):
                if gone and k == 4: continue                                                                     # one blade gone
                a = k * math.pi / 3 + 0.2; P.bar('f17_fan', (x, y, 1.0), (x + 2.2 * math.cos(a), y + 2.2 * math.sin(a), 1.0), 0.09)
            x, y = at(c, r, 2.4, 4.4, 0.5); P.box('f17_strip', x - 1.2, x + 1.2, y - 0.1, y + 0.1, 0.5, 0.58)       # a strip light, dead
            for dx in (-1.0, 1.0): P.bar('chrome', (x + dx, y + 0.4, 0.05), (x + dx, y, 0.5), 0.01)
            if (c, r) == (3, 3):                                                                                  # rule 20: a leash tied to the main, hanging empty
                _, ym = at(0, r, 0, 7.0, 0.8); x0 = c * TMT + 5.0
                P.bar('f17_leash', (x0, ym, 0.8), (x0 + 0.1, ym, 2.4), 0.03); P.drum('chrome', x0 + 0.1, ym, 2.4, 2.48, 0.06, 8)


def ceil_speedway(P, rng):
    TS.ceil_truckstop(P, rng)
    bunting(P, 0.75)
    for r in range(5):
        for c in range(5):
            x, y = at(c, r, 9.4, 6.4, 0.5); P.drum('f17_reel', x, y, 0.1, 0.5, 0.42, 16); P.drum('black', x, y, 0.5, 0.52, 0.2, 12)   # the reel
            pts = [(9.4, 6.4, 0.5), (9.8, 6.0, 1.6), (9.2, 5.6, 2.4), (8.4, 6.0, 2.0), (8.0, 6.6, 1.2)]       # its hose looping down
            for p, q in zip(pts, pts[1:]):
                a = at(c, r, p[0], p[1]); b = at(c, r, q[0], q[1]); P.bar('f17_hose', (a[0], a[1], p[2]), (b[0], b[1], q[2]), 0.07)


def ceil_storage(P, rng):
    TS.ceil_truckstop(P, rng)
    zm = 1.7; q = 0.6
    for r in range(-1, 6):                                                                                          # the mesh tops, a corridor at ly 5.4..6.6 in every bay
        for j in range(21):
            ly = j * q
            if 5.3 < ly < 6.7: continue
            y = at(0, r, 0, ly, zm)[1]; P.box('f17_mesh', -3.0, 63.0, y - 0.012, y + 0.012, zm, zm + 0.01)
        ya, yb = at(0, r, 0, 0.0, zm)[1], at(0, r, 0, 5.3, zm)[1]; yc, yd = at(0, r, 0, 6.7, zm)[1], at(0, r, 0, 12.0, zm)[1]
        for x in np.arange(-3.0, 63.0, q):
            P.box('f17_mesh', x - 0.012, x + 0.012, yb, ya, zm, zm + 0.01); P.box('f17_mesh', x - 0.012, x + 0.012, yd, yc, zm, zm + 0.01)
        for x in np.arange(-3.0, 63.0, 3.0):                                                                     # the units' partition tops
            P.box('black', x - 0.03, x + 0.03, yb, ya, zm - 0.02, zm); P.box('black', x - 0.03, x + 0.03, yd, yc, zm - 0.02, zm)
    for r in range(5):
        for c in range(5):
            x, y = at(c, r, 6.0, 6.0, 0.9); P.box('f17_strip', x - 1.0, x + 1.0, y - 0.08, y + 0.08, 0.86, 0.94)    # the corridor's light, dead
            if (c, r) in ((2, 1), (0, 3), (4, 4)):                                                                # rule 20: somebody lived up on the mesh
                x, y = at(c, r, rng.uniform(2.0, 4.0), rng.uniform(1.6, 3.6), zm - 0.2)
                P.box('f17_bed', x - 0.4, x + 0.4, y - 1.0, y, zm - 0.18, zm - 0.02)
                x2, y2 = at(c, r, rng.uniform(7.5, 9.5), rng.uniform(8.0, 10.0), zm - 0.3); P.drum('f17_bag', x2, y2, zm - 0.35, zm - 0.02, 0.32, 10)


def ceil_tvstation(P, rng):
    AQ.ceil_aquarium(P, rng)
    zg = 1.8; q = 1.5
    for r in range(-1, 6):                                                                                          # the pipe grid, both ways
        for j in range(8):
            y = at(0, r, 0, j * q + 0.75, zg)[1]; P.box('f17_grid', -3.0, 63.0, y - 0.03, y + 0.03, zg, zg + 0.05)
    for x in np.arange(-3.0 + 0.75, 63.0, q): P.box('f17_grid', x - 0.03, x + 0.03, -3.0 - 2.6, 63.0, zg, zg + 0.05)
    for r in range(5):
        for c in range(5):
            for i, (lx, ly) in enumerate(((2.25, 2.25), (6.75, 3.75), (3.75, 8.25), (9.75, 6.75), (8.25, 9.75))):   # the fresnels on their clamps, dead
                x, y = at(c, r, lx, ly, zg + 0.4); lit = (c, r) == (1, 2) and i == 1
                P.drum('f17_fresnel', x, y, zg + 0.05, zg + 0.45, 0.2, 12); P.drum('lit' if lit else 'f17_flange', x, y, zg + 0.45, zg + 0.46, 0.15, 12)
                P.box('f17_fresnel', x - 0.04, x + 0.04, y - 0.25, y + 0.25, zg + 0.2, zg + 0.24)


def ceil_watertreat(P, rng):
    TS.ceil_truckstop(P, rng)
    crane_runway(P, (10.8,))
    for r in range(-1, 6):
        for ly in (2.6, 4.2):                                                                                       # two process mains across every bay
            _, y = at(0, r, 0, ly, 1.0); P.tube_x('f17_pipe', -3.0, 63.0, y, 1.0, 0.32, 14)
            for x in np.arange(-3.0, 63.0, 6.0): P.tube_x('f17_flange', x - 0.06, x + 0.06, y, 1.0, 0.38, 14)
    for r in range(5):
        for c in range(5):
            for ly in (2.6, 4.2):
                _, y = at(0, r, 0, ly, 1.0); x = c * TMT + (3.0 if ly < 3 else 8.6)
                P.bar('f17_wheel', (x, y, 1.32), (x, y, 1.6), 0.03); P.drum('f17_wheel', x, y, 1.6, 1.66, 0.3, 14)   # a valve wheel on each
            for _ in range(rng.randint(2, 4)):                                                                    # the sweat off the mains, stained under them
                x, y = at(c, r, rng.uniform(1.6, 10.4), rng.uniform(5.0, 6.4), 0.05); TG.bloom(P, 'f17_sweat', x, y, rng.uniform(0.4, 0.9), rng, 6)


WHAT = dict(
    justice=(ceil_justice, "the corridor's and the courtrooms' dropped grid from under it: the 2-by-4 tiles stained and out in clusters, a troffer, two camera domes, a smoke head and a blank courtroom placard in every bay, one hanging by one rod"),
    minigp=(ceil_minigp, "the arcade's black deck from under it: its girders, joists and duct, a dead track of spots, a dead neon racing stripe in every bay (one still glowing), the finish line's checker bunting along every girder"),
    natmuseum=(ceil_natmuseum, "the halls' coffered plaster from under it: deep coffers with a rosette in each, patches fallen to the lath, a track of dead spots in every bay, and in three bays the cables a skeleton hung from, with nothing on them"),
    radio=(ceil_radio, "the studios' acoustic drop ceiling from under it: the tiles in their grid, some fallen to the dark, dead troffers, a ladder tray of coax across every bay and an ON AIR lamp (one still lit)"),
    railshop=(ceil_railshop, "the shop's steel roof from under it: the deck, the girders, the open-web joists, the overhead crane's runway beams along every bay, a smoke jack's sooted hood over every pit, one hoist's hook hanging low"),
    shelter=(ceil_shelter, "the kennels' steel roof from under it: the deck, the girders, the open-web joists, a big fan in every bay (one with a blade gone), a dead strip light, a leash tied to the sprinkler main"),
    speedway=(ceil_speedway, "the garage row's steel roof from under it: the deck, the girders, the open-web joists, an exhaust hose reel in every bay with its hose looping down, the faded checker bunting along every girder"),
    storage=(ceil_storage, "the hall's steel roof from under it, and under that the units' wire mesh tops in a grid with the corridors between, a dead light over every corridor, and a bedroll and a bag lying up on the mesh"),
    tvstation=(ceil_tvstation, "the studio's black deck from under it, and under that the lighting grid's pipes both ways with the fresnels hanging on their clamps, every one dead but one over an empty set"),
    watertreat=(ceil_watertreat, "the pump gallery's steel roof from under it: the deck, the girders, the joists, the crane's runway, two process mains across every bay with their flanges and valve wheels, the stains of the sweat off them"),
)
for k, (f, what) in WHAT.items():
    TG.CEILINGS[k] = (f, '%s/%s_ceiling.webp' % (k, k), what)
    TG.CEIL_DATA[k] = '%s/%s.json' % (k, k)


def cut():
    """each render as the picture the fight asks for by name (whole, no alpha: the strength is the data file's); the data file's ceiling
    entry 'have' true and 'tile' [10, 10] (KIT.mark_ceiling: the one agreed edit, nothing else of the data file)"""
    out = {}
    for k in KITS:
        cp = os.path.join(TG.REND, 'ceil_%s.png' % k)
        if not os.path.exists(cp): print('  no render for', k); continue
        im = Image.open(cp).convert('RGBA')
        bg = Image.new('RGBA', im.size, tuple(int(v) for v in np.asarray(im)[..., :3].reshape(-1, 3).mean(0)) + (255,)); bg.alpha_composite(im)
        fn = os.path.join(TG.FG, k, '%s_ceiling.webp' % k); bg.convert('RGB').resize(TG.CEIL_PX, Image.LANCZOS).save(fn, 'WEBP', quality=70, method=6)
        out[k] = os.path.getsize(fn); KIT.mark_ceiling(TG, k)
    print('ceilings', out)


def sheet(fn):
    """every one of the ten at full strength, a bay and a half by a bay, labelled (what is drawn at a tenth over his fight)"""
    from PIL import ImageDraw, ImageFont
    font = lambda z: ImageFont.truetype(os.path.join(R, 'slices/fonts/BohemiaROM-Regular.ttf'), z)
    WID, BG, INK = 1170, (16, 14, 12), (232, 222, 196); cw = (WID - 40) // 5; rows = []
    for half in (KITS[:5], KITS[5:]):
        r = Image.new('RGB', (WID, 30 + int(cw * 455 / 645 * 1.0)), BG); d = ImageDraw.Draw(r); x = 0
        for k in half:
            im = Image.open(os.path.join(TG.FG, k, '%s_ceiling.webp' % k)).convert('RGB').resize((cw, int(cw * 455 / 645)), Image.LANCZOS)
            d.text((x + 4, 6), k.upper(), font=font(16), fill=INK); r.paste(im, (x, 30)); x += cw + 10
        rows.append(r)
    out = Image.new('RGB', (WID, sum(q.height for q in rows)), BG); y = 0
    for q in rows: out.paste(q, (0, y)); y += q.height
    out.save(fn, 'WEBP', quality=80); print('sheet', fn, os.path.getsize(fn))


if __name__ == '__main__':
    a = sys.argv[1:]
    if a and a[0] == 'render':
        for n in [x for x in a[1:] if not x.startswith('--')]:
            print('  rendered', n, TG.scene_ceiling(n, '--quick' in a), flush=True)
    elif a and a[0] == 'cut': cut()
    elif a and a[0] == 'sheet': sheet(a[1])
    else: print(__doc__)
