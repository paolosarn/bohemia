#!/usr/bin/env python3
"""THE RAIN RAFT AND THE LAKE BOAT, BAKED (WORLD 18, 11/30/26; VAMILY rule 501, Paolo 11/30: 'this creepy sewage boat thing,
hop on some makeshift ass economic apocalypse raft'; record records/BOHEMIA_WORLD_EIGHTEEN_THE_RAIN_RAFT_11_30_26.md).

Two pictures for the map, built from small 3-D blocks (a tenth of a metre each) and drawn at the map's own angle (2:1, the
iso the tiles use: a block east goes down-right, a block south goes down-left), lit from the map's light (the top brightest,
the left face lighter than the right), and cut to their pixels:

  raft  the tunnel people's raft: an old door and pallet boards lashed on four blue plastic drums riding half under, a tarp
        lean-to on two poles at the back, a car battery on the deck feeding one bulb on a pole (one light: the analog horror),
        two trash bags of somebody's things. About 2.6 m by 1.8 m.
  boat  the lake boat: a pontoon boat off a dead marina, two tubes, a grey deck, a railing with gaps, a tin box for a cabin, the
        outboard dead on its stern, and a street-sign pole for a mast carrying a stained bedsheet. About 6 m by 2.4 m.

Both lie along the block-x direction ('\\' on the glass); the map mirrors them for '/'. The anchor is the waterline under the
middle of the hull; px_per_m is the ruler (a man 1.75 m tall is 1.75 x px_per_m pixels in this picture), so the map scales them
by its own man's height and they stay in proportion to the people standing on them at every zoom (THE PERSON MAY NOT ZOOM).

  python3 tools/bohemia_world_eighteen_the_rain_raft_bake.py     -> slices/map_markers/rain_raft.webp + rain_raft.json
"""
import json
import math
import os
import random

from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_IMG = os.path.join(ROOT, 'slices', 'map_markers', 'rain_raft.webp')
OUT_JSON = os.path.join(ROOT, 'slices', 'map_markers', 'rain_raft.json')
V = 0.1          # metres a block
PX = 2           # pixels per block step on the glass (a block's top is 4 x 2)
PX_PER_M = PX / V  # vertical pixels a metre (z goes up 2 px a block)

# the palette: act one's, the hue a ghost, the value doing the work (the map's own grey-brown), one warm light
C = {
    'drum':   (78, 96, 112), 'drum2': (118, 124, 118), 'door': (110, 92, 70), 'doorln': (78, 64, 48),
    'pallet': (122, 106, 82), 'tarp': (70, 92, 112), 'tarp2': (122, 84, 52), 'pole': (82, 70, 56),
    'batt': (30, 30, 30), 'bulb': (250, 222, 150), 'bag': (34, 40, 32), 'rope': (150, 136, 104),
    'tube': (128, 130, 128), 'deck': (96, 92, 86), 'rail': (140, 140, 136), 'tin': (112, 84, 64),
    'tin2': (134, 104, 78), 'roof': (92, 90, 86), 'motor': (26, 26, 28), 'sign': (150, 150, 146),
    'sheet': (186, 180, 164), 'stain': (138, 120, 92),
}


def raft():
    vox = {}
    rnd = random.Random(501)

    def put(x, y, z, m):
        if z >= 0:
            vox[(x, y, z)] = m
    # four drums, axis along x, half under the water (z 0 is the waterline)
    for (x0, x1, yc, mat) in [(1, 11, 2, 'drum'), (13, 23, 2, 'drum2'), (1, 11, 16, 'drum2'), (13, 23, 16, 'drum')]:
        for x in range(x0, x1):
            for y in range(yc - 3, yc + 4):
                for z in range(0, 4):
                    if (y + 0.5 - yc - 0.0) ** 2 + (z + 0.5 - 1.2) ** 2 <= 3.0 ** 2:
                        put(x, y, z, mat)
    # the deck: a door down the middle, pallet slats either side (gaps between slats)
    for x in range(0, 26):
        for y in range(2, 17):
            if 2 <= x <= 21 and 5 <= y <= 12:
                put(x, y, 4, 'doorln' if (x in (2, 21) or y in (5, 12) or (x == 11) or (y in (8, 9) and x in range(4, 20, 7))) else 'door')
            elif x % 3 != 2:
                put(x, y, 4, 'pallet')
    # the lean-to at the back: two poles, a tarp sloping down toward the stern
    for (px, py) in [(18, 3), (18, 15), (25, 3), (25, 15)]:
        for z in range(5, 13 if px == 18 else 11):
            put(px, py, z, 'pole')
    for x in range(18, 26):
        for y in range(3, 16):
            sag = 1 if (6 <= y <= 12 and 20 <= x <= 23) else 0
            put(x, y, (12 if x < 22 else 11) - sag, 'tarp2' if (y < 6 and x > 22) else 'tarp')
    for y in range(3, 16):   # the front edge of the tarp hangs down
        put(18, y, 11, 'tarp')
    # the battery and its bulb on a pole at the bow
    for x in range(3, 6):
        for y in range(2, 4):
            for z in range(5, 7):
                put(x, y, z, 'batt')
    for z in range(5, 15):
        put(2, 3, z, 'pole')
    put(2, 3, 15, 'bulb')
    put(3, 3, 15, 'bulb')
    # two trash bags of somebody's things, a coil of rope
    for (bx, by) in [(13, 13), (15, 3)]:
        for x in range(bx, bx + 3):
            for y in range(by, by + 3):
                for z in range(5, 8 if (x - bx == 1 and y - by == 1) else 7):
                    put(x, y, z, 'bag')
    for (rx, ry) in [(7, 14), (8, 14), (8, 15), (7, 15)]:
        put(rx, ry, 5, 'rope')
    return vox, (13, 9), {'bulb': (2.5, 3.5, 15.5)}


def boat():
    vox = {}

    def put(x, y, z, m):
        if z >= 0:
            vox[(x, y, z)] = m
    for yc in (4, 20):
        for x in range(3, 57):
            for y in range(yc - 3, yc + 4):
                for z in range(0, 4):
                    if (y + 0.5 - yc) ** 2 + (z + 0.5 - 1.0) ** 2 <= 3.0 ** 2:
                        put(x, y, z, 'tube')
    for x in range(0, 60):
        for y in range(0, 24):
            put(x, y, 4, 'deck')
    # the railing with gaps where it broke
    for x in range(0, 60, 6):
        for y in (0, 23):
            if (x // 6) % 4 == 3:
                continue
            for z in range(5, 10):
                put(x, y, z, 'rail')
    for x in range(0, 60):
        for y in (0, 23):
            if 18 <= x <= 26 and y == 23:
                continue
            if 40 <= x <= 47 and y == 0:
                continue
            put(x, y, 10, 'rail')
    # the cabin: a tin box, its sheets in two shades, a flat roof
    for x in range(38, 56):
        for y in range(5, 19):
            for z in range(5, 17):
                if x in (38, 55) or y in (5, 18):
                    put(x, y, z, 'tin2' if ((x + y) // 3) % 2 else 'tin')
        for y in range(4, 20):
            put(x, y, 17, 'roof')
    # the dead outboard on the stern
    for x in range(60, 63):
        for y in range(10, 14):
            for z in range(2, 9):
                put(x, y, z, 'motor')
    # the mast (a street-sign pole) and the bedsheet
    for z in range(5, 36):
        put(24, 12, z, 'sign')
    for x in range(10, 24):
        top = 34 - (24 - x) // 2
        for z in range(10, top):
            n = math.sin(x * 0.9 + z * 0.35) + math.sin(z * 0.55 - x * 0.4) + math.sin((x + z) * 0.23)
            stain = n > 1.35 or (z < 13 and n > 0.2)
            put(x, 12, z, 'stain' if stain else 'sheet')
    # a lantern on the cabin roof
    put(46, 12, 18, 'batt')
    put(46, 12, 19, 'bulb')
    return vox, (30, 12), {'bulb': (46.5, 12.5, 19.5)}


def shade(rgb, k, jit):
    return tuple(max(0, min(255, int(round(c * k * jit)))) for c in rgb)


def render(vox, centre):
    xs = [p[0] for p in vox]; ys = [p[1] for p in vox]; zs = [p[2] for p in vox]
    W = (max(xs) - min(ys) + max(ys) - min(xs) + 8) * PX + 16
    H = (max(xs) + max(ys) + 8) * (PX // 2 if PX > 1 else 1) + (max(zs) + 4) * PX + 16
    u0 = (max(ys) + 4) * PX + 8
    v0 = (max(zs) + 4) * PX + 8
    im = Image.new('RGBA', (int(W), int(H)), (0, 0, 0, 0))
    dr = ImageDraw.Draw(im)

    def P(x, y, z):
        return (u0 + (x - y) * PX, v0 + (x + y) * (PX / 2) - z * PX)
    rnd = random.Random(7)
    for (x, y, z) in sorted(vox, key=lambda p: (p[0] + p[1], p[2], p[0])):
        m = vox[(x, y, z)]
        base = C[m]
        jit = 1.0 + (rnd.random() - 0.5) * 0.10
        glow = (m == 'bulb')
        if (x, y, z + 1) not in vox:
            dr.polygon([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], fill=shade(base, 1.0, jit) + (255,))
        if (x, y + 1, z) not in vox:
            dr.polygon([P(x, y + 1, z + 1), P(x + 1, y + 1, z + 1), P(x + 1, y + 1, z), P(x, y + 1, z)], fill=shade(base, 1.0 if glow else 0.80, jit) + (255,))
        if (x + 1, y, z) not in vox:
            dr.polygon([P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x + 1, y + 1, z), P(x + 1, y, z)], fill=shade(base, 0.95 if glow else 0.62, jit) + (255,))
    bb = im.getbbox()
    im = im.crop(bb)
    cu, cv = P(centre[0] + 0.5, centre[1] + 0.5, 0)
    return im, (cu - bb[0], cv - bb[1]), (bb, P)


def main():
    frames = []
    for name, fn in (('raft', raft), ('boat', boat)):
        vox, centre, marks = fn()
        im, anchor, (bb, P) = render(vox, centre)
        mk = {}
        for k, (mx, my, mz) in marks.items():
            u, v = P(mx, my, mz)
            mk[k] = [round(u - bb[0], 1), round(v - bb[1], 1)]
        frames.append((name, im, anchor, mk, len(vox)))
    W = sum(f[1].width for f in frames) + 4 * len(frames)
    H = max(f[1].height for f in frames)
    sheet = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    meta = {'_about': 'THE RAIN RAFT AND THE LAKE BOAT (WORLD 18, 11/30/26, rule 501): baked by tools/bohemia_world_eighteen_the_rain_raft_bake.py. '
                      'Each cell: [x, y, w, h] in this sheet, anchor [u, v] = the waterline under the middle of the hull, marks (the bulb). '
                      'px_per_m: a man 1.75 m tall is 1.75 x px_per_m pixels in this picture. Both lie along the block-x direction; mirror for block-y.',
            'px_per_m': PX_PER_M, 'cells': {}, 'draft': True}
    x = 0
    for name, im, anchor, mk, n in frames:
        sheet.paste(im, (x, 0))
        meta['cells'][name] = {'rect': [x, 0, im.width, im.height], 'anchor': [round(anchor[0], 1), round(anchor[1], 1)], 'marks': mk, 'blocks': n}
        x += im.width + 4
    sheet.save(OUT_IMG, 'WEBP', lossless=True)
    json.dump(meta, open(OUT_JSON, 'w'), indent=1)
    print('wrote', os.path.relpath(OUT_IMG, ROOT), sheet.size, {k: v['rect'] for k, v in meta['cells'].items()})


if __name__ == '__main__':
    main()
