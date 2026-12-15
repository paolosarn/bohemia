#!/usr/bin/env python3
"""HARVEST ONE 12/15/26 (VAMILY rule 648(c), ask row 1184): THE GAME BAG, the raw cut's own picture.

MEASURED: a field-dressed cut in the stash wore market_icons/g_meat.png, a cooked steak on a plate with vegetables, which its own
source line calls 'a stand-in for a raw cut until a cook makes one' (slices/market_icons/SOURCES.txt, WORLD 27 12/6). A hunter's
quarters go into GAME BAGS: white cotton or muslin sacks that breathe, tied at the neck, that take a faint stain from the meat by the
end of a day (Mississippi State Extension field care; 'game bags' in every hunting outfitter's list). Standing screen law 13: no
placeholder ever.

WHAT IT DOES: the SAME sack the mystery meat wears (market_icons/g_mystery_meat.png, itself pack_16_loot_and_survival_props_020.png
copied as-is), its every pixel kept, its burlap read as light and turned to unbleached muslin on the light's own ramp (the outline
stays the pack's dark), and its lower half taking a muted blush where the meat sits (never red: the cloth's own tone pulled toward
a dried brown-rose, at most a third). One file out: slices/market_icons/g_game_bag.png. carcass.json meat_stash.icon names it.

REFERENCE CHECK (COMPARE EVERY PIECE OF ART TO THE WORLD, 9/4): set beside the stash's own goods, the hides roll
(g_hides.png, pack_16 030) and the sack (g_mystery_meat.png, pack_16 020), on the stash's dark well at 24 and 96 px: the same pack,
the same top-left light, the same outline weight (it is the same drawing); the muslin is a step lighter than the hides' canvas and
reads as cloth, not as a white blob; the two sacks read apart at a glance (white cloth: an animal's meat; burlap: the stew pots').

  python3 tools/bohemia_harvest_one_game_bag.py
"""
import os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'slices/market_icons/g_mystery_meat.png')
OUT = os.path.join(ROOT, 'slices/market_icons/g_game_bag.png')


def main():
    sack = Image.open(SRC).convert('RGBA')
    px = sack.load()
    w, h = sack.size
    out = Image.new('RGBA', (w, h))
    po = out.load()
    top, bot = sack.getbbox()[1], sack.getbbox()[3]
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a == 0:
                continue
            light = (0.3 * r + 0.59 * g + 0.11 * b) / 255.0
            if light < 0.16:                                   # the pack's outline stays its dark
                c = [30 + light * 60, 24 + light * 50, 20 + light * 40]
            else:                                              # burlap read as light, made muslin on the same ramp
                t = min(1.0, (light - 0.16) / 0.5)
                c = [120 + t * 112, 108 + t * 112, 88 + t * 104]
                u = max(0.0, (y - (top + (bot - top) * 0.5)) / ((bot - top) * 0.5))   # the lower half, where the meat sits
                c = [c[0] * (1 - 0.18 * u) + 150 * 0.18 * u, c[1] * (1 - 0.30 * u) + 96 * 0.30 * u, c[2] * (1 - 0.30 * u) + 84 * 0.30 * u]
            po[x, y] = (int(c[0]), int(c[1]), int(c[2]), a)
    out.save(OUT)
    print('wrote', os.path.relpath(OUT, ROOT), out.size)


if __name__ == '__main__':
    main()
