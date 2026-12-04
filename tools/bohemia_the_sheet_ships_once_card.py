#!/usr/bin/env python3
"""THE SHEET SHIPS ONCE, THE VOTE PICTURE (PLUMBER 14 B, 12/4/26, rule 512(c)): the site before and after against its lines, and the
same hires drawn the old way (the whole sheet) and the new (the atlas, on a server that has only what the site publishes).

  python3 tools/bohemia_the_sheet_ships_once_card.py OUT.jpg PICS_DIR SITE_BEFORE SITE_AFTER CARDS SAME

PICS_DIR holds hall_town.png and hire_<i>_old.png / hire_<i>_new.png (the probe's pictures). Numbers in MB (1,048,576 bytes); the
site's lines (870 and 900) are read from records/BOHEMIA_THE_WEIGHT.json.
"""
import json, os, sys
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H = 1080, 1680
BG, INK, DIM, RED, AMBER, GREEN = (13, 11, 9), (226, 214, 188), (120, 108, 88), (196, 64, 48), (205, 154, 63), (110, 170, 96)


def font(size, bold=True):
    for p in ['/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf' if bold else '/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf',
              '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf']:
        if os.path.exists(p): return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def main():
    out, pics, before, after, cards, same = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4]), int(sys.argv[5]), int(sys.argv[6])
    wt = json.load(open(os.path.join(ROOT, 'records/BOHEMIA_THE_WEIGHT.json')))['site']
    im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    d.text((60, 50), 'THE FIGHT\'S PICTURES', font=font(64), fill=INK)
    d.text((60, 125), 'SHIP ONCE, NOT TWICE', font=font(64), fill=AMBER)
    d.text((60, 215), 'every man\'s sheet went up whole AND packed;', font=font(30, False), fill=DIM)
    d.text((60, 255), 'now only the packed one goes to the phone', font=font(30, False), fill=DIM)

    # THE SITE, against its lines
    top, x0, x1, lo, hi = 330, 300, W - 70, 700.0, 920.0
    px = lambda v: x0 + (x1 - x0) * (min(v, hi) - lo) / (hi - lo)
    d.text((60, top), 'THE SITE', font=font(42), fill=INK)
    y = top + 120
    for v, lab, col in [(wt['red_mb'], 'red line %d' % wt['red_mb'], AMBER), (wt['cap_mb'], 'cap %d' % wt['cap_mb'], RED)]:
        x = px(v); d.line([(x, y - 20), (x, y + 230)], fill=col, width=4)
        d.text((x - 8, y - 56 if col == RED else y - 92), lab, font=font(26), fill=col, anchor='ra')
    for lab, v, col in [('before', before, RED), ('now', after, GREEN)]:
        d.text((60, y + 18), lab, font=font(30, False), fill=DIM)
        d.rectangle([x0, y, px(v), y + 70], fill=col)
        d.text((px(v) - 14, y + 35), '%.1f MB' % v, font=font(34), fill=BG, anchor='rm')
        y += 120
    d.text((x0, y - 34), 'from %d MB' % lo, font=font(22, False), fill=DIM)
    d.text((60, y + 10), '%.0f MB of room for the lanes\' new art' % (wt['red_mb'] - after), font=font(34), fill=GREEN)

    # THE SAME MEN, OLD AND NEW
    y += 90
    d.text((60, y), 'THE SAME MEN, PIXEL FOR PIXEL', font=font(42), fill=INK)
    d.text((60, y + 56), 'hires at the hall: the old way | the new way', font=font(28, False), fill=DIM)
    y += 110
    cw = 150
    for i in range(3):
        for j, kind in enumerate(['old', 'new']):
            p = os.path.join(pics, 'hire_%d_%s.png' % (i, kind))
            if not os.path.exists(p): continue
            f = Image.open(p).convert('RGBA'); k = min(cw / f.width, 220 / f.height); f = f.resize((int(f.width * k), int(f.height * k)), Image.NEAREST)
            X = 60 + i * 340 + j * (cw + 10)
            d.rectangle([X - 2, y - 2, X + cw + 2, y + 222], outline=(48, 40, 32), width=2)
            im.paste(f, (X + (cw - f.width) // 2, y + (220 - f.height)), f)
            d.text((X + cw // 2, y + 236), kind, font=font(24), fill=DIM if kind == 'old' else GREEN, anchor='ma')
    y += 290
    d.text((60, y), '%d of %d cards the same, 0 pixels apart' % (same, cards), font=font(34), fill=GREEN if same == cards else RED)

    # THE HALL ON HIS PHONE (the new way)
    y += 70
    hall = os.path.join(pics, 'hall_town.png')
    if os.path.exists(hall):
        h = Image.open(hall).convert('RGB'); k = (H - y - 30) / h.height; h = h.resize((int(h.width * k), int(h.height * k)), Image.LANCZOS)
        im.paste(h, ((W - h.width) // 2, y))
    im.save(out, quality=86)
    print('wrote ' + out)


if __name__ == '__main__':
    main()
