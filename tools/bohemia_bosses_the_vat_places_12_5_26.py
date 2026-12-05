#!/usr/bin/env python3
"""BOHEMIA -- BOSSES [THE VAT: his place, what his verb leaves, and what he does to the map] (12/5/26, BOSSES THREE; rules 482, 497,
499(h), 510: made with what they do, not with talk).

THE VAT, the ladder's 22nd (records/BOHEMIA_THE_BOSS_LADDER_v7_8_7_26.md: the surviving bioreactors; THE LOCK: protein cannot be
produced at all, only hunted or traded for; besting him: culture protein at volume, it feeds a city, and real meat becomes a luxury),
painted exactly the way THE SEED was: the seven-to-nine places tool (tools/bohemia_bosses_seven_to_nine_places_11_11_26.py) is imported
and never edited; its scenes, render and finish run here with this file's places, props, pieces and folder put in its globals.

  THE VAT HALL  a tilt-up concrete food plant, one tall storey under a low-pitched steel roof, a roll-up door on its front, and three
                stainless fermenters standing on their legs beside it, a catwalk across their tops, pipes into the wall. BEFORE: the
                roll-up door down and chained, the fermenters behind a chain-link panel, only their sight glasses lit (the culture, a
                dull flesh pink). AFTER: the door up and lit inside, the panel down, pallets of plain tins out front for anybody.
  and what CULTURE leaves on a block: HIS STARTER, a steel pail of pale culture, the glass jar it came out of, two stacks of plain tins.
  and the piece he leaves on a street block where his reach ends:
  FEEDTANK  BEFORE: a stainless tank trailer, its valve chained and padlocked, his stencil on its side, its sight glass lit. AFTER: the
            chain off, the valve open over a pail, a stack of plain tins beside it.

  python3 tools/bohemia_bosses_the_vat_places_12_5_26.py scenes | render (BOHEMIA_BPY=<venv>/bin/python) | finish

REFERENCE CHECK (the 9/4 standing duty): the twins are THE SEED's library and seed bed beside these, at the game's scale; the real
things: a tilt-up concrete food plant (a 5 m wall, a 4 x 4 m roll-up door), stainless fermenters (the airlift and stirred kind, 2 to 3 m
across and 6 to 10 m tall on legs, a sight glass, a top catwalk), a stainless tank trailer (a 2 m barrel on a single axle), a 20 L steel
pail, a 1 L glass media bottle, plain food tins (the 'no label' cans of a ration line). No reference game.
REUSE CHECK (REUSE-FIRST): THE SEED's places tool's way, the seven-to-nine places tool and through it BOSSES 4's places frame, COOK's
map rig, the iso scene's own prism (the tank's drum).
ANALOG HORROR: before he falls the only light on the block is the culture behind the sight glasses, a dull flesh pink in steel; after,
the hall's door is the light, and the tins are plain, no label, nobody asks.
"""
import os, sys
import numpy as np

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'tools'))
import bohemia_bosses_seven_to_nine_places_11_11_26 as Q

PB, HF, win = Q.PB, Q.HF, Q.win
STEEL, STEEL_DK, CONC, CONC_DK, ROOF, ROOF_DK = Q.STEEL, Q.STEEL_DK, Q.CONC, Q.CONC_DK, Q.ROOF, Q.ROOF_DK
CHAIN = Q.CHAIN
TILT, TILT_DK = (164, 160, 150), (126, 122, 114)
SS, SS_DK, SS_TOP = (178, 182, 184), (128, 132, 136), (150, 154, 156)
CULTURE, CULTURE_DK = (196, 150, 140), (150, 108, 100)
DOOR, DOOR_DK = (120, 124, 126), (86, 90, 92)
TIN, TIN_DK = (186, 188, 184), (140, 142, 138)
PALLET = (138, 108, 72)
FENCE, FENCE_DK = (150, 154, 156), (104, 108, 110)
TYRE = (34, 32, 30)
STENCIL = (226, 220, 204)


def _panel(s, x, y, l, down):
    """a chain-link construction panel along y at x: up on its feet, or knocked flat (THE SEED's own panel)"""
    if down:
        s.box((x - 1.9, y, 0.0), (1.9, l, 0.04), {'c': FENCE_DK})
    else:
        s.box((x, y, 0), (0.05, l, 1.9), {'c': FENCE})
        for k in range(int(l / 1.2) + 1): s.box((x - 0.15, y + k * 1.2, 0), (0.35, 0.25, 0.12), {'c': CONC_DK})


def _fermenter(s, cx, cy, h=5.2, r=0.95):
    """a stainless fermenter on four legs: its cone, its drum, its domed lid, the sight glass on its face"""
    for dx, dy in ((-0.6, -0.6), (0.6, -0.6), (-0.6, 0.6), (0.6, 0.6)): s.box((cx + dx - 0.06, cy + dy - 0.06, 0), (0.12, 0.12, 1.2), {'c': SS_DK})
    s.prism(cx, cy, 0.8, r * 0.55, 0.45, 14, {'c': SS_DK}, {'c': SS_DK})                                       # the cone, roughly
    s.prism(cx, cy, 1.2, r, h, 18, {'c': SS}, {'c': SS_TOP})                                                   # the drum
    s.prism(cx, cy, 1.2 + h, r * 0.6, 0.28, 14, {'c': SS_TOP}, {'c': SS_TOP})                                  # the lid
    s.box((cx - 0.12, cy + r - 0.02, 2.6), (0.24, 0.06, 1.1), {'c': CULTURE})                                  # the sight glass, the culture in it


def _tins(s, x, y, n=3, k=4):
    """a stack of plain tins (no label) on a pallet"""
    s.box((x, y, 0), (1.1, 1.1, 0.14), {'c': PALLET})
    for i in range(k):
        for j in range(n): s.prism(x + 0.2 + i * 0.24, y + 0.3 + (j % 2) * 0.5, 0.14 + 0.0, 0.1, 0.24 + 0.24 * (j // 2), 8, {'c': TIN}, {'c': TIN_DK})


def vathall(after):
    H = HF(); from bohemia_iso3d import Scene
    s = Scene()
    H._ground(s, (-2, -2, 14, 13), groundc=PB.GROUND_LOT)
    s.box((0, 0, 0), (8.0, 6.0, 4.6), {'top': {'c': ROOF}, 'px': win(TILT, 3, 1, after, 131), 'py': {'c': TILT}, 'nx': {'c': TILT_DK}, 'ny': {'c': TILT}})
    s.box((-0.1, -0.1, 4.6), (8.2, 6.2, 0.25), {'c': ROOF_DK})                                                # the roof's edge
    if not after:
        s.box((2.2, 6.0, 0), (3.4, 0.08, 3.6), {'c': DOOR})                                                    # the roll-up door, down
        for k in range(9): s.box((2.2, 6.06, 0.3 + k * 0.38), (3.4, 0.03, 0.05), {'c': DOOR_DK})               # its slats
        for k in range(5): s.box((2.4 + k * 0.6, 6.12, 0.5), (0.56, 0.06, 0.06), {'c': CHAIN})                 # chained at its foot
    else:
        s.box((2.2, 5.9, 0), (3.4, 0.12, 3.6), {'c': (54, 46, 40)})                                            # the door up: the hall
        s.box((2.2, 5.95, 3.45), (3.4, 0.10, 0.25), {'c': DOOR_DK})                                            # rolled up in its box
        for x in (2.3, 4.4): _tins(s, x, 7.0)
    for k, cy in enumerate((0.8, 3.0, 5.2)): _fermenter(s, 10.2, cy)                                           # his three fermenters
    s.box((9.0, 0.0, 6.5), (0.5, 6.0, 0.12), {'c': STEEL_DK})                                                  # the catwalk across their tops
    for cy in (0.8, 3.0, 5.2): s.box((8.0, cy - 0.08, 3.4), (1.3, 0.16, 0.16), {'c': SS_DK})                   # pipes into the wall
    _panel(s, 12.2, -0.4, 7.2, after)
    return s


def starter(_after):
    """HIS STARTER: a steel pail of pale culture, the glass jar it came out of, two stacks of plain tins"""
    from bohemia_iso3d import Scene
    s = Scene()
    s.prism(0.0, 0.0, 0, 0.34, 0.46, 14, {'c': SS}, {'c': CULTURE})
    s.prism(0.55, -0.25, 0, 0.13, 0.30, 12, {'c': CULTURE_DK}, {'c': SS_DK})
    for (x, y) in ((-0.55, 0.35), (-0.25, 0.6)):
        for j in range(3): s.prism(x, y, j * 0.16, 0.11, 0.15, 8, {'c': TIN}, {'c': TIN_DK})
    return s


def feedtank(state):
    from bohemia_iso3d import Scene
    s = Scene()
    after = state == 'after'
    for x in (2.6, 5.4):
        s.box((x, 2.2, 0), (0.2, 0.5, 0.5), {'c': TYRE}); s.box((x, 4.0, 0), (0.2, 0.5, 0.5), {'c': TYRE})       # the axle's tyres
    s.box((2.4, 2.5, 0.45), (3.6, 1.8, 0.14), {'c': STEEL_DK})                                                  # the trailer's bed
    s.box((2.5, 2.6, 0.6), (3.4, 1.6, 1.6), {'top': {'c': SS_TOP}, 'px': {'c': SS}, 'py': {'c': SS_DK}, 'nx': {'c': SS_DK}, 'ny': {'c': SS}})   # the tank
    s.box((3.6, 4.2, 1.1), (1.0, 0.03, 0.5), {'c': STENCIL if not after else TIN_DK})                           # his stencil (scrubbed after)
    s.box((5.9, 3.2, 0.7), (0.4, 0.3, 0.3), {'c': SS_DK})                                                       # the valve
    s.box((4.6, 4.21, 1.6), (0.3, 0.03, 0.5), {'c': CULTURE})                                                   # the sight glass
    if not after:
        for k in range(3): s.box((6.0, 3.0 + k * 0.25, 0.5), (0.06, 0.22, 0.06), {'c': CHAIN})                   # the valve chained
        s.box((6.1, 3.7, 0.4), (0.16, 0.06, 0.2), {'c': STEEL})                                                  # its padlock
    else:
        s.prism(6.6, 3.35, 0, 0.3, 0.4, 12, {'c': SS}, {'c': CULTURE})                                           # a pail under the open tap
        _tins(s, 6.4, 4.3, n=2, k=3)
    return s


PLACES = {'vathall': vathall}
PROPS = {'starter': starter}
PIECES = [('feedtank', feedtank, ('before', 'after'))]


def moving(sc, frame):
    """the culture behind the sight glasses breathes a dull pink while he stands; the hall's door is lit after"""
    L = np.zeros((sc['h'], sc['w'], 4), np.float64)
    key = sc['key']; PJ = (lambda p: Q.NT.P(sc, p)) if sc.get('piece') else (lambda p: PB.proj(sc, p))
    if key == 'vathall_before':
        for cy in (0.8, 3.0, 5.2):
            a, b = PJ((10.2, cy + 0.95, 3.1)); PB.blob(L, a, b, 3.0, (230, 150, 140), 0.42 if frame else 0.22)
    elif key == 'vathall_after':
        a, b = PJ((3.9, 6.0, 1.6)); PB.blob(L, a, b, 12, (255, 214, 150), 0.28 if frame else 0.2)
    elif key == 'feedtank_before':
        a, b = PJ((4.75, 4.22, 1.85)); PB.blob(L, a, b, 2.4, (230, 150, 140), 0.45 if frame else 0.2)
    elif key == 'starter':
        a, b = PJ((0.0, 0.0, 0.5)); PB.blob(L, a, b, 5, (230, 160, 150), 0.16 if frame else 0.08)
    return L


Q.OUT = os.path.join(R, 'records/target/bosses_the_vat')
Q.PLACES, Q.PROPS, Q.PIECES, Q.moving = PLACES, PROPS, PIECES, moving
Q.P4.PLACES.update(PLACES); Q.P4.PROPS.update(PROPS)

if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'all'
    if cmd in ('scenes', 'all'): Q.scenes()
    if cmd in ('render', 'all'): Q.render()
    if cmd in ('finish', 'all'): Q.finish()
