#!/usr/bin/env python3
"""BOHEMIA -- BOSSES [THE SOIL: his place, what his verb leaves, and what he does to the map] (11/29/26, the routine 'BOSSES: 19 and up,
each a building', rules 441, 453, 454(a), 497: made with what they do, not with talk).

THE SOIL, the ladder's 20th and act two's first (records/BOHEMIA_THE_BOSS_LADDER_v7_8_7_26.md: the golf courses, irrigation already in
the ground; THE LOCK: your population is capped by food; besting him: farm the fairways, strip-fields on the dogleg ghosts, greens as
seedbeds), painted exactly the way sixteen to eighteen were: the seven-to-nine places tool
(tools/bohemia_bosses_seven_to_nine_places_11_11_26.py) is imported and never edited; its scenes, render and finish run here with this
file's places, props, pieces and folder put in its globals.

  THE CLUBHOUSE   a low stucco clubhouse under a flat roof, a green awning over its door. BEFORE: a strip of bright watered lawn out
                  front behind a chain on posts, a sprinkler running on it, his green flag on its pin, a white board on a stake, the
                  door shut. AFTER: the lawn turned into furrows with green rows in them, the chain on the ground, a wheelbarrow, the
                  door open.
  and what SOW leaves: A SEED TRAY OF SEEDLINGS AND A TROWEL.
  and the piece he leaves on a street block:
  FAIRWAY  THE SOIL's green where his reach ends. BEFORE: a patch of bright watered grass, a flag on its pin, a sprinkler head throwing
           water on it and a low chain round it, while the valley goes hungry. AFTER: the same patch plowed into three rows of green,
           the chain cut and on the ground.

  python3 tools/bohemia_bosses_the_soil_places_11_29_26.py scenes | render (BOHEMIA_BPY=<venv>/bin/python) | finish

REFERENCE CHECK (the 9/4 standing duty): the twins are the eighteen places and pieces before him (the clinic, the roof tanks, the forge
and their pieces); the real things: a one-storey desert golf clubhouse (stucco, flat roof, an awning), a pop-up irrigation head with
its fan of spray, a golf flagstick (2.1 m) on a putting green, post-and-chain rope fencing, raised furrows 30 cm apart, a wooden seed
flat of 50 x 25 cm, a hand trowel. No reference game.
REUSE CHECK (REUSE-FIRST): the seven-to-nine places tool and through it THE NEXT THREE's frame, BOSSES 4's places frame, COOK's map rig.
ANALOG HORROR: a sprinkler running on a green nobody may eat off, behind a chain, while the valley goes hungry; the green turned over
into rows the morning after he falls.
"""
import os, sys
import numpy as np

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'tools'))
import bohemia_bosses_seven_to_nine_places_11_11_26 as Q

PB, HF, win = Q.PB, Q.HF, Q.win
STEEL, STEEL_DK, CONC, CONC_DK, ROOF, ROOF_DK = Q.STEEL, Q.STEEL_DK, Q.CONC, Q.CONC_DK, Q.ROOF, Q.ROOF_DK
CHAIN, BENCH, DIRT, DIRT_DK = Q.CHAIN, Q.BENCH, Q.DIRT, Q.DIRT_DK
STUCCO, STUCCO_DK = (196, 182, 156), (156, 142, 118)
AWNING, AWNING_DK = (52, 98, 62), (36, 70, 44)
LAWN, LAWN_DK = (92, 150, 58), (66, 118, 44)
ROW, ROW_DK = (112, 164, 66), (80, 126, 48)
FURROW, FURROW_DK = (98, 80, 58), (72, 58, 42)
POST, FLAGC, PIN = (210, 206, 196), (60, 132, 70), (226, 222, 210)
BOARD, BOARD_DK, HEAD = (226, 222, 212), (150, 146, 138), (70, 72, 70)
TRAY, TRAY_DK, BARROW, BARROW_DK = (150, 116, 74), (108, 82, 52), (162, 46, 36), (112, 32, 26)


def clubhouse(after):
    H = HF(); from bohemia_iso3d import Scene
    s = Scene()
    H._ground(s, (-2, -2, 13, 13), groundc=PB.GROUND_LOT)
    s.box((0, 0, 0), (8.0, 5.6, 3.2), {'top': {'c': ROOF}, 'px': win(STUCCO, 3, 1, after, 91), 'py': win(STUCCO_DK, 2, 1, after, 92), 'nx': {'c': STUCCO_DK}, 'ny': {'c': STUCCO}})
    s.box((-0.05, -0.05, 3.1), (8.1, 5.7, 0.3), {'c': STUCCO_DK})
    H._door_face(s, (0, 0, 0), (8.0, 5.6, 3.2), width=1.4, ztop=2.3)
    s.box((1.6, 5.6, 2.35), (3.0, 1.2, 0.12), {'c': AWNING}); s.box((1.6, 6.72, 2.0), (3.0, 0.08, 0.4), {'c': AWNING_DK})   # the green awning
    for x0 in (1.7, 4.4): s.box((x0, 6.68, 0), (0.1, 0.1, 2.35), {'c': STEEL_DK})
    if not after:
        s.box((0.4, 7.4, 0), (7.4, 3.6, 0.12), {'c': LAWN})                                               # his watered lawn, proud of the lot
        for k in range(6): s.box((0.6 + k * 1.2, 7.6, 0.12), (0.6, 3.2, 0.02), {'c': LAWN_DK})            # its mowing stripes
        for (x, y) in ((0.3, 7.3), (7.9, 7.3), (0.3, 11.1), (7.9, 11.1), (4.1, 11.1)):
            s.box((x, y, 0), (0.14, 0.14, 0.7), {'c': POST})                                              # the chain's posts
        for k in range(12): s.box((0.4 + k * 0.62, 11.12 + 0.05 * (k % 2), 0.55), (0.6, 0.08, 0.06), {'c': CHAIN})   # the chain along the front
        s.prism(5.6, 9.2, 0.12, 0.12, 0.14, 8, {'c': HEAD}, {'c': HEAD})                                 # the sprinkler head
        s.box((2.4, 9.4, 0), (0.05, 0.05, 2.1), {'c': PIN}); s.box((2.45, 9.4, 1.6), (0.7, 0.04, 0.45), {'c': FLAGC})   # his flag on its pin
        s.box((6.6, 10.6, 0), (0.08, 0.08, 0.9), {'c': BOARD_DK}); s.box((6.2, 10.62, 0.9), (0.9, 0.05, 0.55), {'c': BOARD})   # his white board
    else:
        for k in range(5):                                                                                  # the lawn turned into rows
            s.box((0.4 + k * 1.5, 7.4, 0), (1.1, 3.6, 0.12), {'c': FURROW if k % 2 == 0 else FURROW_DK})
            for j in range(6): s.box((0.75 + k * 1.5, 7.6 + j * 0.58, 0.12), (0.4, 0.3, 0.16), {'c': ROW if (j + k) % 2 else ROW_DK})
        for k in range(5): s.box((7.4 - k * 0.5, 11.3, 0.02), (0.48, 0.08, 0.05), {'c': CHAIN})            # the chain on the ground
        s.box((8.6, 8.6, 0.25), (1.2, 0.8, 0.5), {'c': BARROW}); s.box((8.5, 8.5, 0.7), (1.4, 1.0, 0.08), {'c': BARROW_DK})   # a wheelbarrow
        s.prism(8.4, 9.0, 0, 0.18, 0.36, 10, {'c': (30, 30, 30)}, {'c': (30, 30, 30)})
    return s


def seedtray(_after):
    """a wooden seed flat of seedlings on the ground, a hand trowel stuck in the dirt by it"""
    from bohemia_iso3d import Scene
    s = Scene()
    s.box((-0.6, -0.3, 0), (1.2, 0.6, 0.16), {'top': {'c': FURROW}, 'px': {'c': TRAY}, 'py': {'c': TRAY_DK}, 'nx': {'c': TRAY_DK}, 'ny': {'c': TRAY}})
    for i in range(5):
        for j in range(2): s.box((-0.5 + i * 0.22, -0.18 + j * 0.26, 0.16), (0.1, 0.1, 0.14 + 0.03 * ((i + j) % 2)), {'c': ROW if (i + j) % 2 else ROW_DK})
    s.box((0.9, -0.1, 0), (0.08, 0.2, 0.32), {'c': STEEL}); s.box((0.88, -0.06, 0.32), (0.12, 0.12, 0.3), {'c': BENCH})   # the trowel in the dirt
    return s


def fairway(state):
    from bohemia_iso3d import Scene
    s = Scene()
    if state == 'before':
        s.box((2.0, 2.4, 0), (5.6, 4.6, 0.04), {'c': LAWN})                                                # his green, watered
        for k in range(4): s.box((2.3 + k * 1.4, 2.6, 0.04), (0.7, 4.2, 0.01), {'c': LAWN_DK})
        for (x, y) in ((1.9, 2.3), (7.6, 2.3), (1.9, 7.0), (7.6, 7.0)): s.box((x, y, 0), (0.12, 0.12, 0.6), {'c': POST})
        for k in range(9): s.box((2.0 + k * 0.62, 7.02 + 0.04 * (k % 2), 0.48), (0.6, 0.07, 0.05), {'c': CHAIN})   # the chain round it
        for k in range(7): s.box((7.62 + 0.04 * (k % 2), 2.4 + k * 0.66, 0.48), (0.07, 0.64, 0.05), {'c': CHAIN})
        s.box((4.6, 4.4, 0), (0.05, 0.05, 2.0), {'c': PIN}); s.box((4.65, 4.4, 1.55), (0.66, 0.04, 0.42), {'c': FLAGC})   # his flag
        s.prism(3.0, 5.8, 0.04, 0.11, 0.1, 8, {'c': HEAD}, {'c': HEAD})                                     # the sprinkler head
    else:
        for k in range(3):                                                                                  # three rows of green
            s.box((2.0 + k * 1.9, 2.4, 0), (1.4, 4.6, 0.12), {'c': FURROW if k % 2 == 0 else FURROW_DK})
            for j in range(7): s.box((2.4 + k * 1.9, 2.6 + j * 0.62, 0.12), (0.55, 0.34, 0.16), {'c': ROW if (j + k) % 2 else ROW_DK})
        for k in range(4): s.box((2.2 + k * 0.5, 7.4, 0.02), (0.46, 0.08, 0.05), {'c': CHAIN})               # the chain cut, on the ground
        s.box((7.9, 3.2, 0), (0.12, 0.12, 0.6), {'c': POST})
    return s


PLACES = {'clubhouse': clubhouse}
PROPS = {'seedtray': seedtray}
PIECES = [('fairway', fairway, ('before', 'after'))]


def moving(sc, frame):
    """the sprinkler's fan of water over his green (it never stops while he stands); the rows catch the light after"""
    L = np.zeros((sc['h'], sc['w'], 4), np.float64)
    key = sc['key']; PJ = (lambda p: Q.NT.P(sc, p)) if sc.get('piece') else (lambda p: PB.proj(sc, p))
    if key == 'clubhouse_before':
        a, b = PJ((5.6, 9.2, 0.5)); PB.blob(L, a + (2 if frame else -2), b, 7, (210, 232, 255), 0.42 if frame else 0.3)
    elif key == 'fairway_before':
        a, b = PJ((3.0, 5.8, 0.45)); PB.blob(L, a + (2 if frame else -2), b, 5, (210, 232, 255), 0.45 if frame else 0.32)
    elif key == 'clubhouse_after':
        a, b = PJ((4.0, 9.0, 0.3)); PB.blob(L, a, b, 10, (200, 230, 150), 0.12 if frame else 0.08)
    return L


Q.OUT = os.path.join(R, 'records/target/bosses_the_soil')
Q.PLACES, Q.PROPS, Q.PIECES, Q.moving = PLACES, PROPS, PIECES, moving
Q.P4.PLACES.update(PLACES); Q.P4.PROPS.update(PROPS)

if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'all'
    if cmd in ('scenes', 'all'): Q.scenes()
    if cmd in ('render', 'all'): Q.render()
    if cmd in ('finish', 'all'): Q.finish()
