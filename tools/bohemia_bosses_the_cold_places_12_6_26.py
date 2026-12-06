#!/usr/bin/env python3
"""BOHEMIA -- BOSSES [THE COLD: his place, what his verb leaves, and what he does to the map] (12/6/26, BOSSES FOUR; rules 482, 497,
499(h), 510: made with what they do, not with talk).

THE COLD, the ladder's 23rd (records/BOHEMIA_THE_BOSS_LADDER_v7_8_7_26.md: the last compressor; THE LOCK: nothing perishable can be
kept at all; besting him: chill meat, medicine and culture, which no granary can hold), painted exactly the way THE VAT was: the
seven-to-nine places tool (tools/bohemia_bosses_seven_to_nine_places_11_11_26.py) is imported and never edited; its scenes, render and
finish run here with this file's places, props, pieces and folder put in its globals.

  THE ICE HOUSE  a cold-storage warehouse: one tall windowless box of white insulated panels, a loading dock along its front with two
                 dock doors in rubber seals, and the last compressor on its roof (a steel box, two fan drums, a frosted pipe down the
                 wall). BEFORE: the dock doors down and chained, frost on the pipe, only a red lamp lit over the doors. AFTER: one door
                 up and lit inside (a cold white), the chain off, pallets of wrapped cuts out on the dock.
  and what CHILL leaves on a block: HIS COOLER, a white chest cooler with its lid up, block ice and two wrapped cuts in it.
  and the piece he leaves on a street block where his reach ends:
  REEFER  BEFORE: a refrigerated trailer box, its unit on the nose, its rear doors chained and padlocked, his stencil on its side.
          AFTER: the chain off, the doors open, two wrapped cuts on a pallet at its tail.

  python3 tools/bohemia_bosses_the_cold_places_12_6_26.py scenes | render (BOHEMIA_BPY=<venv>/bin/python) | finish

REFERENCE CHECK (the 9/4 standing duty): the twins are THE VAT's hall and feed tank beside these, at the game's scale; the real things: a
cold-storage warehouse (insulated metal panel walls, 8 to 10 m tall, dock doors 2.5 x 3 m with rubber dock seals), a rooftop
condensing unit (a steel box with two or three fan drums), a refrigerated trailer (a 2.6 m white box with its unit on the nose), a
chest cooler (a 1 m white plastic chest), block ice, cuts wrapped in butcher's paper. No reference game.
REUSE CHECK (REUSE-FIRST): THE VAT's places tool's way, the seven-to-nine places tool and through it BOSSES 4's places frame, COOK's
map rig, the iso scene's own prism (the fan drums).
ANALOG HORROR: before he falls the only light on the block is a red lamp over a chained door and the frost on the pipe; after, the
door's cold white is the light, and the cuts are wrapped in paper, nobody asks whose.
"""
import os, sys
import numpy as np

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'tools'))
import bohemia_bosses_seven_to_nine_places_11_11_26 as Q

PB, HF, win = Q.PB, Q.HF, Q.win
STEEL, STEEL_DK, CONC, CONC_DK, ROOF, ROOF_DK = Q.STEEL, Q.STEEL_DK, Q.CONC, Q.CONC_DK, Q.ROOF, Q.ROOF_DK
CHAIN = Q.CHAIN
PANEL, PANEL_DK, PANEL_TOP = (196, 198, 194), (150, 152, 150), (176, 178, 174)
SEAL, DOOR, DOOR_DK = (30, 30, 32), (168, 172, 172), (124, 128, 128)
FROST, LAMP = (226, 232, 236), (190, 50, 44)
PAPER, PAPER_DK = (204, 186, 150), (160, 142, 110)
PALLET = (138, 108, 72)
TYRE = (34, 32, 30)
STENCIL = (60, 64, 70)
COOLER, COOLER_DK = (220, 222, 218), (170, 172, 168)


def _cuts(s, x, y, n=2):
    """wrapped cuts on a pallet: butcher's paper, tied"""
    s.box((x, y, 0), (1.1, 1.1, 0.14), {'c': PALLET})
    for k in range(n): s.box((x + 0.12 + k * 0.48, y + 0.2, 0.14), (0.42, 0.7, 0.26), {'top': {'c': PAPER}, 'px': {'c': PAPER_DK}, 'py': {'c': PAPER}, 'nx': {'c': PAPER_DK}, 'ny': {'c': PAPER}})


def icehouse(after):
    H = HF(); from bohemia_iso3d import Scene
    s = Scene()
    H._ground(s, (-2, -2, 13, 13), groundc=PB.GROUND_LOT)
    s.box((0, 0, 0), (9.0, 7.0, 5.4), {'top': {'c': ROOF}, 'px': {'c': PANEL}, 'py': {'c': PANEL}, 'nx': {'c': PANEL_DK}, 'ny': {'c': PANEL}})
    for k in range(1, 9): s.box((k * 1.0, 7.0, 0), (0.04, 0.03, 5.4), {'c': PANEL_DK})                            # the panels' seams
    s.box((0, 7.0, 0), (9.0, 1.4, 1.2), {'top': {'c': CONC}, 'px': {'c': CONC_DK}, 'py': {'c': CONC}, 'nx': {'c': CONC_DK}, 'ny': {'c': CONC}})   # the dock
    for i, dx in enumerate((1.4, 5.0)):
        s.box((dx - 0.2, 6.95, 1.2), (2.9, 0.12, 3.3), {'c': SEAL})                                                # the rubber seal
        if after and i == 0:
            s.box((dx, 6.9, 1.2), (2.5, 0.10, 2.8), {'c': (226, 234, 238)})                                        # the door up: the cold inside
            s.box((dx, 6.95, 3.8), (2.5, 0.10, 0.25), {'c': DOOR_DK})
        else:
            s.box((dx, 7.0, 1.2), (2.5, 0.08, 2.8), {'c': DOOR})
            for k in range(6): s.box((dx, 7.06, 1.5 + k * 0.42), (2.5, 0.03, 0.05), {'c': DOOR_DK})
            if not after:
                for k in range(4): s.box((dx + 0.2 + k * 0.55, 7.12, 1.4), (0.5, 0.06, 0.06), {'c': CHAIN})       # chained at its foot
    if not after: s.box((3.7, 7.05, 4.6), (0.5, 0.12, 0.22), {'c': LAMP})                                         # the red lamp over the doors
    s.box((5.6, 1.0, 5.4), (2.6, 2.2, 1.2), {'c': STEEL})                                                         # the compressor on the roof
    for cx in (6.3, 7.5): s.prism(cx, 2.1, 6.6, 0.5, 0.18, 14, {'c': STEEL_DK}, {'c': (50, 52, 54)})            # its two fan drums
    s.box((8.95, 1.6, 0.4), (0.18, 0.18, 5.0), {'c': FROST})                                                      # the frosted pipe down the wall
    if after: _cuts(s, 1.6, 7.3); _cuts(s, 6.8, 7.3, 1)
    return s


def coldbox(_after):
    """HIS COOLER: a white chest cooler, its lid up, block ice and two wrapped cuts in it"""
    from bohemia_iso3d import Scene
    s = Scene()
    s.box((-0.5, -0.3, 0), (1.0, 0.6, 0.5), {'top': {'c': FROST}, 'px': {'c': COOLER}, 'py': {'c': COOLER_DK}, 'nx': {'c': COOLER_DK}, 'ny': {'c': COOLER}})
    s.box((-0.5, -0.36, 0.5), (1.0, 0.06, 0.45), {'c': COOLER_DK})                                                  # the lid, up
    s.box((-0.4, -0.2, 0.5), (0.38, 0.4, 0.12), {'c': PAPER})
    s.box((0.05, -0.2, 0.5), (0.35, 0.4, 0.14), {'c': PAPER_DK})
    return s


def reefer(state):
    from bohemia_iso3d import Scene
    s = Scene()
    after = state == 'after'
    for x in (4.6, 5.4):
        s.box((x, 2.2, 0), (0.2, 0.5, 0.5), {'c': TYRE}); s.box((x, 4.0, 0), (0.2, 0.5, 0.5), {'c': TYRE})       # the rear tyres
    s.box((1.0, 2.0, 1.0), (0.2, 0.2, 0.0), {'c': STEEL_DK})
    s.box((0.8, 2.3, 0.5), (5.4, 2.0, 2.6), {'top': {'c': PANEL_TOP}, 'px': {'c': PANEL}, 'py': {'c': PANEL_DK}, 'nx': {'c': PANEL_DK}, 'ny': {'c': PANEL}})   # the box
    s.box((0.4, 2.7, 1.6), (0.4, 1.2, 1.1), {'c': STEEL})                                                         # its unit on the nose
    s.box((2.2, 4.31, 1.6), (2.2, 0.03, 0.4), {'c': STENCIL if not after else PANEL_DK})                          # his stencil (scrubbed after)
    s.box((0.9, 2.2, 0.0), (0.1, 0.1, 0.5), {'c': STEEL_DK})                                                       # the landing leg
    if not after:
        for k in range(3): s.box((6.22, 2.6 + k * 0.4, 1.4), (0.06, 0.36, 0.06), {'c': CHAIN})                   # the rear doors chained
        s.box((6.28, 3.3, 1.2), (0.16, 0.06, 0.2), {'c': STEEL})                                                  # its padlock
    else:
        s.box((6.2, 2.3, 0.5), (0.08, 0.06, 2.6), {'c': DOOR_DK}); s.box((6.2, 4.3, 0.5), (0.9, 0.06, 2.6), {'c': DOOR})   # a door swung open
        _cuts(s, 6.6, 2.6)
    return s


PLACES = {'icehouse': icehouse}
PROPS = {'coldbox': coldbox}
PIECES = [('reefer', reefer, ('before', 'after'))]


def moving(sc, frame):
    """the red lamp over his chained doors blinks while he stands; the open door's cold white after"""
    L = np.zeros((sc['h'], sc['w'], 4), np.float64)
    key = sc['key']; PJ = (lambda p: Q.NT.P(sc, p)) if sc.get('piece') else (lambda p: PB.proj(sc, p))
    if key == 'icehouse_before':
        a, b = PJ((3.95, 7.1, 4.7)); PB.blob(L, a, b, 3.0, (240, 70, 60), 0.5 if frame else 0.12)
    elif key == 'icehouse_after':
        a, b = PJ((2.65, 7.0, 2.4)); PB.blob(L, a, b, 12, (214, 232, 255), 0.3 if frame else 0.22)
    elif key == 'reefer_before':
        a, b = PJ((0.6, 3.3, 2.2)); PB.blob(L, a, b, 2.0, (240, 70, 60), 0.4 if frame else 0.1)
    elif key == 'coldbox':
        a, b = PJ((0.0, 0.0, 0.6)); PB.blob(L, a, b, 5, (214, 232, 255), 0.16 if frame else 0.08)
    return L


Q.OUT = os.path.join(R, 'records/target/bosses_the_cold')
Q.PLACES, Q.PROPS, Q.PIECES, Q.moving = PLACES, PROPS, PIECES, moving
Q.P4.PLACES.update(PLACES); Q.P4.PROPS.update(PROPS)

if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'all'
    if cmd in ('scenes', 'all'): Q.scenes()
    if cmd in ('render', 'all'): Q.render()
    if cmd in ('finish', 'all'): Q.finish()
