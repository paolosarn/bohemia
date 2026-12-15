#!/usr/bin/env python3
"""HARVEST TWO 12/15/26 (VAMILY rule 654(a)(d)(e), ask rows 1197 and 1199): THE FIELD DRESSING KIT, drawn as real objects in the
pack's pixels. Paolo: 'very early in the game you should be able to get a meat harvesting kit... some real research on what a
rudimentary meat harvesting kit should be'; 'and remember we are in an economic apolcolypse' (rule 654(e): nobody sells a neat kit;
it is scrounged: a kitchen knife and a stone, a bedsheet cut into game bags, dish gloves, baling twine; a real gut hook or a bone saw
is a find).

Every piece is drawn at one pixel a cell on a small grid (the pack's market tiles are 2x pixels at 80 to 96 px: g_salt, g_game_bag),
outlined in the pack's dark brown, lit from the top left, then doubled. Writes:
  slices/market_icons/k_field_kit.png         the kit rolled in its rag, for the stash (80 x 96, the pack's goods' size)
  slices/harvest_kit/<piece>.png              each piece alone, 1x, for the harvest card's cloth (the card doubles them, crisp)
  slices/harvest_kit/cloth.png                the rag laid open (1x)
Run: python3 tools/bohemia_harvest_two_the_kit.py   (PIL)
"""
import os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_ICON = os.path.join(ROOT, 'slices', 'market_icons', 'k_field_kit.png')
OUT_DIR = os.path.join(ROOT, 'slices', 'harvest_kit')

OUTLINE = (38, 24, 14, 255)
PAL = {
    'steel_hi': (226, 228, 222), 'steel': (168, 172, 170), 'steel_lo': (110, 114, 116), 'steel_dk': (72, 74, 78),
    'rust': (122, 70, 40), 'rust_lo': (88, 50, 30),
    'grip': (40, 34, 32), 'grip_hi': (78, 70, 64), 'rivet': (196, 170, 110),
    'wood': (150, 98, 54), 'wood_hi': (190, 134, 80), 'wood_lo': (104, 64, 34),
    'stone_hi': (150, 150, 140), 'stone': (116, 116, 108), 'stone_lo': (82, 82, 78), 'stone_wet': (72, 76, 80),
    'twine_hi': (240, 160, 70), 'twine': (214, 120, 40), 'twine_lo': (156, 78, 26),
    'sheet_hi': (236, 230, 214), 'sheet': (208, 200, 182), 'sheet_lo': (168, 158, 140), 'print': (126, 150, 178), 'print_lo': (98, 118, 146), 'blush': (178, 140, 128),
    'glove_hi': (250, 222, 96), 'glove': (226, 184, 52), 'glove_lo': (172, 130, 30),
    'rag_hi': (150, 136, 104), 'rag': (122, 108, 80), 'rag_lo': (92, 80, 58), 'rag_dk': (70, 60, 44), 'stitch': (176, 160, 120), 'stain': (98, 70, 52),
    'saw_hi': (92, 140, 186), 'saw': (58, 102, 150), 'saw_lo': (38, 70, 108),
    'hook_grip': (176, 74, 40), 'hook_grip_hi': (214, 108, 60),
}


class G:
    def __init__(self, w, h):
        self.w, self.h = w, h
        self.c = [[None] * w for _ in range(h)]

    def put(self, x, y, k):
        x, y = int(round(x)), int(round(y))
        if 0 <= x < self.w and 0 <= y < self.h:
            self.c[y][x] = k

    def rect(self, x, y, w, h, k):
        for yy in range(y, y + h):
            for xx in range(x, x + w):
                self.put(xx, yy, k)

    def line(self, x0, y0, x1, y1, k, t=1):
        n = max(abs(x1 - x0), abs(y1 - y0)) or 1
        for i in range(int(n) + 1):
            x = x0 + (x1 - x0) * i / n
            y = y0 + (y1 - y0) * i / n
            for a in range(t):
                for b in range(t):
                    self.put(x + a - (t - 1) / 2, y + b - (t - 1) / 2, k)

    def ell(self, cx, cy, rx, ry, k, hollow=0.0):
        for yy in range(int(cy - ry) - 1, int(cy + ry) + 2):
            for xx in range(int(cx - rx) - 1, int(cx + rx) + 2):
                d = ((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2
                if d <= 1 and d >= hollow:
                    self.put(xx, yy, k)

    def image(self, outline=True):
        im = Image.new('RGBA', (self.w, self.h), (0, 0, 0, 0))
        px = im.load()
        for y in range(self.h):
            for x in range(self.w):
                k = self.c[y][x]
                if k:
                    px[x, y] = PAL[k] + (255,) if len(PAL[k]) == 3 else PAL[k]
        if outline:
            o = im.copy(); po = o.load()
            for y in range(self.h):
                for x in range(self.w):
                    if px[x, y][3]:
                        continue
                    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        xx, yy = x + dx, y + dy
                        if 0 <= xx < self.w and 0 <= yy < self.h and px[xx, yy][3]:
                            po[x, y] = OUTLINE
                            break
            im = o
        return im


def knife():
    """a kitchen knife off somebody's counter: a long thin blade gone grey, a black plastic grip, two rivets, a nick by the heel"""
    g = G(34, 9)
    # blade: from the heel (x 12) to the point (x 32), spine on top, edge curving up to the point
    for x in range(12, 33):
        t = (x - 12) / 20.0
        top = 2 + (0 if t < 0.75 else int((t - 0.75) * 12))
        bot = 6 - (0 if t < 0.55 else int((t - 0.55) * 7))
        for y in range(top, bot + 1):
            g.put(x, y, 'steel')
        g.put(x, top, 'steel_hi')
        if bot > top + 1:
            g.put(x, bot, 'steel_lo')
    g.line(13, 3, 27, 3, 'steel_hi')
    g.put(15, 6, 'steel_dk')  # the nick by the heel
    g.put(21, 6, 'rust'); g.put(22, 6, 'rust_lo')
    # bolster and grip
    g.rect(11, 2, 1, 5, 'steel_dk')
    g.rect(1, 3, 10, 4, 'grip')
    g.line(1, 3, 10, 3, 'grip_hi')
    g.put(4, 5, 'rivet'); g.put(8, 5, 'rivet')
    g.put(0, 4, 'grip'); g.put(0, 5, 'grip')
    return g


def stone():
    """a whetstone, or a piece of one: a grey brick worn hollow in the middle, wet dark where it was last used"""
    g = G(18, 9)
    g.rect(1, 3, 16, 5, 'stone')
    g.rect(2, 1, 14, 2, 'stone_hi')  # the top face, seen from above
    g.rect(5, 1, 7, 1, 'stone_wet'); g.rect(6, 2, 5, 1, 'stone_wet')
    g.line(1, 7, 16, 7, 'stone_lo')
    g.put(3, 5, 'stone_lo'); g.put(12, 4, 'stone_lo'); g.put(14, 6, 'stone_lo'); g.put(8, 5, 'stone_hi')
    return g


def twine():
    """a hank of orange baling twine off a hay bale, looped and tied"""
    g = G(16, 12)
    g.ell(8, 6, 6.5, 4.6, 'twine', hollow=0.35)
    g.ell(8, 6, 6.5, 4.6, 'twine_lo', hollow=0.85)
    for x, y in ((4, 3), (6, 2), (9, 2), (11, 3), (3, 6)):
        g.put(x, y, 'twine_hi')
    g.line(12, 8, 15, 11, 'twine', 1); g.put(15, 10, 'twine_lo')  # the loose end
    g.rect(7, 4, 2, 4, 'twine_lo'); g.put(7, 4, 'twine')  # the tie across the hank
    return g


def bags():
    """game bags cut out of a bedsheet: off-white, a faded blue print, folded, tied with a strip of the same sheet"""
    g = G(18, 13)
    g.rect(1, 2, 16, 10, 'sheet')
    g.rect(1, 2, 16, 2, 'sheet_hi')
    g.line(1, 11, 16, 11, 'sheet_lo')
    g.line(1, 6, 16, 6, 'sheet_lo')  # the fold
    for x in range(2, 16, 4):  # the print, faded
        g.put(x, 4, 'print'); g.put(x + 1, 4, 'print_lo'); g.put(x + 2, 8, 'print'); g.put(x + 1, 9, 'print_lo')
    g.rect(8, 1, 2, 12, 'sheet_lo'); g.rect(8, 1, 1, 12, 'sheet')  # the tie
    g.put(4, 10, 'blush')  # it has been used
    return g


def gloves():
    """a pair of yellow dish gloves, one over the other, cuffs rolled"""
    g = G(16, 14)
    for ox, oy, k, hi, lo in ((0, 2, 'glove_lo', 'glove', 'glove_lo'), (3, 0, 'glove', 'glove_hi', 'glove_lo')):
        g.rect(ox + 2, oy + 6, 7, 6, k)  # the palm
        for i, fx in enumerate((2, 4, 6, 8)):
            g.rect(ox + fx, oy + 2 + (1 if i in (0, 3) else 0), 1, 4, k)
        g.rect(ox + 9, oy + 7, 2, 2, k)  # the thumb
        g.rect(ox + 2, oy + 11, 7, 2, lo)  # the cuff
        g.line(ox + 3, oy + 6, ox + 8, oy + 6, hi)
    return g


def gut_hook():
    """a real gut hook, a find: a short steel blade bent back into a hook, an orange grip somebody's hunter carried"""
    g = G(20, 8)
    g.rect(1, 3, 8, 3, 'hook_grip'); g.line(1, 3, 8, 3, 'hook_grip_hi')
    g.rect(9, 2, 1, 5, 'steel_dk')
    g.rect(10, 3, 7, 3, 'steel'); g.line(10, 3, 16, 3, 'steel_hi')
    g.put(17, 3, 'steel'); g.put(18, 2, 'steel'); g.put(18, 1, 'steel_hi'); g.put(17, 1, 'steel_lo')  # the hook
    g.put(15, 5, 'steel_dk'); g.put(16, 5, 'steel_lo')
    return g


def saw():
    """a hacksaw for a bone saw, a find: a blue frame, the blade's teeth, a wooden grip"""
    g = G(26, 11)
    g.line(3, 2, 24, 2, 'saw', 1); g.line(3, 1, 24, 1, 'saw_hi')
    g.rect(23, 1, 2, 8, 'saw'); g.put(24, 1, 'saw_hi')
    g.rect(3, 1, 2, 4, 'saw_lo')
    g.line(4, 8, 24, 8, 'steel'); g.line(4, 9, 24, 9, 'steel_lo')
    for x in range(5, 24, 2):
        g.put(x, 10, 'steel_dk')
    g.rect(0, 4, 4, 6, 'wood'); g.line(0, 4, 3, 4, 'wood_hi'); g.put(1, 8, 'wood_lo'); g.put(2, 9, 'wood_lo')
    g.rect(3, 5, 1, 4, 'saw_lo')
    return g


def cloth():
    """the rag the kit rolls up in, laid open: an old canvas drop cloth, stained, its edge stitched, the roll still curled at the left"""
    g = G(84, 44)
    g.rect(8, 3, 74, 38, 'rag')
    for y in range(3, 41):
        g.put(8 + (y % 2), y, 'rag_lo')
    g.line(9, 4, 80, 4, 'rag_hi')
    g.line(9, 40, 81, 40, 'rag_lo')
    for x in range(11, 80, 3):  # the stitched hem
        g.put(x, 6, 'stitch'); g.put(x, 38, 'stitch')
    # stains, old: never red
    for cx, cy, rx, ry in ((60, 30, 6, 3), (30, 14, 4, 2), (72, 12, 3, 2)):
        g.ell(cx, cy, rx, ry, 'stain', hollow=0.2)
        g.ell(cx, cy, rx, ry, 'rag_lo', hollow=0.75)
    # the roll still curled on the left
    g.rect(1, 1, 8, 42, 'rag_lo')
    g.rect(2, 1, 3, 42, 'rag_hi')
    g.rect(6, 1, 2, 42, 'rag_dk')
    for y in range(4, 42, 5):
        g.put(3, y, 'rag')
    return g


def kit_icon():
    """the kit rolled up in its rag and tied with twine, the knife's black grip and the stone's end out of the roll, a glove's yellow
    fingers out the other side: the bag's own tile (40 x 48 drawn, doubled to 80 x 96, the pack's goods' size)"""
    g = G(40, 48)
    # the roll, lying on the diagonal: a fat cylinder of drop cloth
    for i in range(0, 26):
        cx, cy = 9 + i, 33 - i * 0.62
        g.ell(cx, cy, 6.0, 8.0, 'rag')
    for i in range(0, 26):
        cx, cy = 9 + i, 33 - i * 0.62
        g.put(cx - 1, cy - 7, 'rag_hi'); g.put(cx, cy - 7, 'rag_hi'); g.put(cx + 1, cy + 7, 'rag_lo'); g.put(cx + 2, cy + 6, 'rag_lo')
    # the near end: the spiral of the roll
    g.ell(9, 33, 6.0, 8.0, 'rag_lo')
    g.ell(9, 33, 4.6, 6.4, 'rag', hollow=0.55)
    g.ell(9, 33, 2.6, 3.8, 'rag_hi', hollow=0.45)
    g.put(9, 33, 'rag_dk')
    # the stitched hem along the top
    for i in range(2, 25, 3):
        g.put(9 + i, 33 - i * 0.62 - 6, 'stitch')
    # two ties of orange baling twine
    for i in (8, 19):
        cx, cy = 9 + i, 33 - i * 0.62
        for dy in range(-8, 9):
            g.put(cx + dy * 0.15, cy + dy, 'twine' if dy < 4 else 'twine_lo')
        g.put(cx, cy - 8, 'twine_hi')
    g.line(28, 26, 31, 33, 'twine', 1); g.put(31, 34, 'twine_lo')  # the loose end of the tie
    # the knife's grip out of the far end, the stone's end beside it
    g.line(33, 16, 38, 11, 'grip', 3); g.line(33, 15, 37, 11, 'grip_hi'); g.put(36, 13, 'rivet')
    g.rect(29, 10, 5, 4, 'stone'); g.rect(29, 10, 5, 1, 'stone_hi'); g.put(32, 12, 'stone_lo')
    return g


def save(img, path, scale):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    if scale != 1:
        img = img.resize((img.width * scale, img.height * scale), Image.NEAREST)
    img.save(path)
    return path


if __name__ == '__main__':
    roll = kit_icon().image()
    # a yellow dish glove hangs out under the near end of the roll, the rest of the kit inside
    icon = Image.new('RGBA', roll.size, (0, 0, 0, 0))
    icon.alpha_composite(roll, (0, 0))
    icon.alpha_composite(gloves().image(), (0, 34))
    # the pack's goods are 80 x 96: the 40 x 48 drawing doubled
    print(save(icon, OUT_ICON, 2))
    for name, fn in (('knife', knife), ('stone', stone), ('twine', twine), ('bags', bags), ('gloves', gloves),
                     ('gut_hook', gut_hook), ('saw', saw)):
        print(save(fn().image(), os.path.join(OUT_DIR, name + '.png'), 1))
    print(save(cloth().image(outline=True), os.path.join(OUT_DIR, 'cloth.png'), 1))
