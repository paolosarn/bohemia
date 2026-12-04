#!/usr/bin/env python3
"""BOHEMIA -- BOSSES [THE SEED: his place, what his verb leaves, and what he does to the map] (12/4/26, BOSSES TWO; rules 482, 497,
499(h), 510: made with what they do, not with talk).

THE SEED, the ladder's 21st (records/BOHEMIA_THE_BOSS_LADDER_v7_8_7_26.md: what was saved from before; THE LOCK: this year's crop cannot
become next year's; besting him: save seed, so a harvest repeats without you finding one), painted exactly the way THE SOIL was: the
seven-to-nine places tool (tools/bohemia_bosses_seven_to_nine_places_11_11_26.py) is imported and never edited; its scenes, render and
finish run here with this file's places, props, pieces and folder put in its globals.

  THE SEED LIBRARY  a 1970s brick branch library, one storey, a long glass front in steel mullions under a flat roof, a blue book drop
                    by the door, raised timber seed beds beside it. BEFORE: the glass dark, the doors chained, a padlock on the book
                    drop, his beds behind chain-link panels with his seed envelopes stapled to stakes at the row ends. AFTER: the doors
                    open and lit, the panels down, the beds full of beans up their poles, and a line of plants hung upside down to dry
                    under the eave (that is how seed is saved).
  and what SEED leaves on a block: YOUR PLOT, a dug square of dark soil, sprouts in two rows and the empty envelope on its stake.
  and the piece he leaves on a street block where his reach ends:
  SEEDBED  BEFORE: two raised beds of thin seedlings behind a chain-link panel, his envelopes on stakes, a padlocked seed box. AFTER:
           the panel down flat, the beds full and tall on their poles, the box open.

  python3 tools/bohemia_bosses_the_seed_places_12_4_26.py scenes | render (BOHEMIA_BPY=<venv>/bin/python) | finish

REFERENCE CHECK (the 9/4 standing duty): the twins are THE SOIL's clubhouse and fairway beside these, at the game's scale; the real
things: a one-storey brick public library branch of the 1970s with a curtain-wall front, a steel book return box (about 1.2 m), raised
garden beds of 2 x 6 timber (30 cm high, 1.2 m wide), pole beans on 2 m stakes, chain-link fence panels on feet (construction fencing),
seed packets on row stakes, plants hung head down to dry for seed. No reference game.
REUSE CHECK (REUSE-FIRST): THE SOIL's places tool's way, the seven-to-nine places tool and through it BOSSES 4's places frame, COOK's
map rig.
ANALOG HORROR: the only lit thing on the block is the drying line after he falls; before, the envelopes on the stakes are the only white,
paper tags on a fenced bed nobody may touch.
"""
import os, sys
import numpy as np

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'tools'))
import bohemia_bosses_seven_to_nine_places_11_11_26 as Q

PB, HF, win = Q.PB, Q.HF, Q.win
STEEL, STEEL_DK, CONC, CONC_DK, ROOF, ROOF_DK = Q.STEEL, Q.STEEL_DK, Q.CONC, Q.CONC_DK, Q.ROOF, Q.ROOF_DK
CHAIN, BENCH, DIRT, DIRT_DK = Q.CHAIN, Q.BENCH, Q.DIRT, Q.DIRT_DK
BRICK, BRICK_DK = (148, 104, 80), (114, 78, 60)
GLASS, MULLION = (46, 56, 62), (70, 72, 74)
DROP, DROP_DK = (54, 80, 120), (36, 56, 88)
TIMBER, TIMBER_DK = (140, 106, 68), (100, 74, 46)
SOIL, SOIL_DK = (82, 64, 46), (62, 48, 34)
LEAF, LEAF_DK = (96, 146, 62), (68, 110, 44)
POLE, ENVELOPE = (154, 124, 84), (226, 220, 204)
FENCE, FENCE_DK = (150, 154, 156), (104, 108, 110)
DRY, DRY_DK = (150, 124, 72), (112, 90, 52)


def _bed(s, x, y, full, w=1.2, l=4.0):
    """a raised timber bed at (x, y), l along y: its frame, its soil, and what grows in it"""
    s.box((x, y, 0), (w, l, 0.32), {'top': {'c': SOIL}, 'px': {'c': TIMBER}, 'py': {'c': TIMBER_DK}, 'nx': {'c': TIMBER_DK}, 'ny': {'c': TIMBER}})
    if full:
        for j in range(5):
            for i in (0, 1):
                px, py = x + 0.3 + i * 0.6, y + 0.4 + j * 0.8
                s.box((px - 0.03, py - 0.03, 0.32), (0.06, 0.06, 1.9), {'c': POLE})                      # the bean pole
                s.box((px - 0.18, py - 0.18, 0.5), (0.36, 0.36, 1.2 + 0.15 * ((i + j) % 2)), {'c': LEAF if (i + j) % 2 else LEAF_DK})   # leaves up it
    else:
        for j in range(6):
            for i in (0, 1): s.box((x + 0.28 + i * 0.6, y + 0.35 + j * 0.62, 0.32), (0.12, 0.12, 0.14), {'c': LEAF_DK})   # thin seedlings


def _envelope(s, x, y):
    s.box((x, y, 0), (0.05, 0.05, 0.7), {'c': TIMBER_DK}); s.box((x - 0.1, y + 0.02, 0.5), (0.26, 0.02, 0.34), {'c': ENVELOPE})


def _panel(s, x, y, l, down):
    """a chain-link construction panel along y at x: up on its feet, or knocked flat"""
    if down:
        s.box((x - 1.9, y, 0.0), (1.9, l, 0.04), {'c': FENCE_DK})
    else:
        s.box((x, y, 0), (0.05, l, 1.9), {'c': FENCE})
        for k in range(int(l / 1.2) + 1): s.box((x - 0.15, y + k * 1.2, 0), (0.35, 0.25, 0.12), {'c': CONC_DK})   # its feet


def seedlibrary(after):
    H = HF(); from bohemia_iso3d import Scene
    s = Scene()
    H._ground(s, (-2, -2, 13, 13), groundc=PB.GROUND_LOT)
    front = win(GLASS, 5, 1, after, 121)
    s.box((0, 0, 0), (8.4, 5.8, 3.4), {'top': {'c': ROOF}, 'px': win(BRICK, 3, 1, after, 122), 'py': front, 'nx': {'c': BRICK_DK}, 'ny': {'c': BRICK}})
    s.box((-0.1, -0.1, 3.3), (8.6, 6.0, 0.4), {'c': BRICK_DK})                                                # the parapet
    for k in range(6): s.box((0.6 + k * 1.45, 5.8, 0.2), (0.08, 0.06, 2.9), {'c': MULLION})                    # the glass front's mullions
    H._door_face(s, (0, 0, 0), (8.4, 5.8, 3.4), width=1.6, ztop=2.4)
    s.box((5.8, 6.4, 0), (0.7, 0.7, 1.15), {'c': DROP}); s.box((5.75, 6.35, 1.15), (0.8, 0.8, 0.12), {'c': DROP_DK})   # the book drop
    if not after:
        for k in range(4): s.box((2.6 + k * 0.5, 5.86, 1.0), (0.48, 0.06, 0.06), {'c': CHAIN})                  # the doors chained
        s.box((6.05, 7.12, 0.8), (0.2, 0.06, 0.24), {'c': STEEL})                                               # a padlock on the drop
        for x in (9.4, 11.0): _bed(s, x, 1.2, False)
        _panel(s, 9.1, 0.8, 5.0, False)
        for x in (9.9, 11.5): _envelope(s, x, 5.5)
    else:
        for x in (9.4, 11.0): _bed(s, x, 1.2, True)
        _panel(s, 9.1, 0.8, 5.0, True)
        for k in range(7):                                                                                     # the drying line under the eave
            s.box((0.8 + k * 1.0, 6.25, 2.3), (0.04, 0.04, 0.5), {'c': DRY_DK})
            s.box((0.62 + k * 1.0, 6.08, 1.7), (0.38, 0.38, 0.6), {'c': DRY if k % 2 else DRY_DK})
        s.box((0.6, 6.22, 2.78), (7.2, 0.04, 0.04), {'c': STEEL_DK})
    return s


def sprouts(_after):
    """YOUR PLOT: a dug square of dark soil, two rows of sprouts, the envelope it came out of on its stake"""
    from bohemia_iso3d import Scene
    s = Scene()
    s.box((-0.7, -0.7, 0), (1.4, 1.4, 0.06), {'c': SOIL_DK})
    for i in range(2):
        for j in range(4): s.box((-0.45 + i * 0.7, -0.5 + j * 0.34, 0.06), (0.12, 0.12, 0.12 + 0.04 * ((i + j) % 2)), {'c': LEAF if (i + j) % 2 else LEAF_DK})
    _envelope(s, 0.8, 0.5)
    return s


def seedbed(state):
    from bohemia_iso3d import Scene
    s = Scene()
    full = state == 'after'
    _bed(s, 2.4, 2.4, full); _bed(s, 4.2, 2.4, full)
    _panel(s, 6.0, 2.0, 4.8, full)
    s.box((2.4, 7.0, 0), (1.0, 0.6, 0.6), {'c': TIMBER_DK if not full else TIMBER})                         # the seed box
    if not full:
        s.box((2.8, 7.62, 0.35), (0.16, 0.05, 0.2), {'c': STEEL})                                              # its padlock
        for x in (2.9, 4.7): _envelope(s, x, 6.6)
    else:
        s.box((2.4, 7.55, 0.6), (1.0, 0.06, 0.5), {'c': TIMBER_DK})                                           # its lid up
    return s


PLACES = {'seedlibrary': seedlibrary}
PROPS = {'sprouts': sprouts}
PIECES = [('seedbed', seedbed, ('before', 'after'))]


def moving(sc, frame):
    """the envelopes on their stakes lift in the wind while he stands; the drying line catches the light after"""
    L = np.zeros((sc['h'], sc['w'], 4), np.float64)
    key = sc['key']; PJ = (lambda p: Q.NT.P(sc, p)) if sc.get('piece') else (lambda p: PB.proj(sc, p))
    if key == 'seedlibrary_before':
        for x in (9.9, 11.5):
            a, b = PJ((x, 5.5, 0.7)); PB.blob(L, a + (1 if frame else -1), b, 2.0, (236, 230, 214), 0.5 if frame else 0.25)
    elif key == 'seedlibrary_after':
        a, b = PJ((4.0, 6.2, 2.0)); PB.blob(L, a, b, 11, (255, 214, 150), 0.26 if frame else 0.2)
    elif key == 'seedbed_before':
        for x in (2.9, 4.7):
            a, b = PJ((x, 6.6, 0.7)); PB.blob(L, a + (1 if frame else -1), b, 1.6, (236, 230, 214), 0.5 if frame else 0.25)
    elif key == 'sprouts':
        a, b = PJ((0.0, 0.0, 0.1)); PB.blob(L, a, b, 6, (170, 220, 120), 0.14 if frame else 0.08)
    return L


Q.OUT = os.path.join(R, 'records/target/bosses_the_seed')
Q.PLACES, Q.PROPS, Q.PIECES, Q.moving = PLACES, PROPS, PIECES, moving
Q.P4.PLACES.update(PLACES); Q.P4.PROPS.update(PROPS)

if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'all'
    if cmd in ('scenes', 'all'): Q.scenes()
    if cmd in ('render', 'all'): Q.render()
    if cmd in ('finish', 'all'): Q.finish()
