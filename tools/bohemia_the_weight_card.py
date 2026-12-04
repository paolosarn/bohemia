#!/usr/bin/env python3
"""THE WEIGHT'S VOTE PICTURE (PLUMBER 14, 12/4/26, rule 512): the site and the first download, before and after, against their lines.

  python3 tools/bohemia_the_weight_card.py OUT.jpg SITE_BEFORE SITE_AFTER DOOR_OLD_COUNT DOOR_BEFORE DOOR_AFTER [DOOR_NOW]
  (round two, 12/4: a sixth number adds the door's 'now' bar under 'round one'; the note says what came off)

Numbers in MB (1,048,576 bytes). The lines (the site's 870 and 900, the door's 9 and 10) are read from records/BOHEMIA_THE_WEIGHT.json.
A phone-shaped card, upright, big words, the way the VOTE tab shows a picture.
"""
import json, os, sys
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H = 1080, 1500
BG, INK, DIM, RED, AMBER, GREEN, GRID = (13, 11, 9), (226, 214, 188), (120, 108, 88), (196, 64, 48), (205, 154, 63), (110, 170, 96), (40, 34, 27)


def font(size, bold=True):
    for p in ['/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf' if bold else '/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf',
              '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf']:
        if os.path.exists(p): return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def bars(d, top, title, rows, lines, scale_min, scale_max, unit='MB'):
    """rows: [(label, value, colour)], lines: [(value, label, colour)]; the bars start at scale_min, which the axis says"""
    d.text((60, top), title, font=font(42), fill=INK)
    x0, x1 = 300, W - 70
    y = top + 120
    px = lambda v: x0 + (x1 - x0) * (min(v, scale_max) - scale_min) / (scale_max - scale_min)
    for i, (v, lab, col) in enumerate(lines):   # each line's word on its own row above the bars, never on top of another
        x = px(v)
        d.line([(x, y - 14 - 34 * (len(lines) - 1 - i)), (x, y + len(rows) * 120 - 30)], fill=col, width=4)
        d.text((x - 8, y - 48 - 34 * (len(lines) - 1 - i)), lab, font=font(26), fill=col, anchor='ra')
    for lab, v, col in rows:
        d.text((60, y + 18), lab, font=font(30, False), fill=DIM)
        d.rectangle([x0, y, px(v), y + 70], fill=col)
        d.text((px(v) - 14, y + 35), ('%.1f %s' % (v, unit)), font=font(34), fill=BG, anchor='rm')
        y += 120
    d.text((x0, y - 34), 'from %g %s' % (scale_min, unit), font=font(22, False), fill=DIM)
    return y + 40


def main():
    a = sys.argv[1:]
    if len(a) < 6: print(__doc__); return 1
    out, sb, sa, dold, db, da = a[0], *[float(x) for x in a[1:6]]
    dn = float(a[6]) if len(a) > 6 else None
    B = json.load(open(os.path.join(ROOT, 'records/BOHEMIA_THE_WEIGHT.json')))
    im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    for yy in range(0, H, 4): d.line([(0, yy), (W, yy)], fill=(16, 14, 11))   # the screen's own lines, faint
    d.text((60, 60), 'HOW HEAVY THE GAME IS', font=font(58), fill=INK)
    d.text((60, 138), 'rule 512: small, light, anywhere', font=font(30, False), fill=DIM)
    y = bars(d, 240, 'THE WHOLE SITE (what GitHub holds)', [('before', sb, RED), ('now', sa, AMBER)],
             [(B['site']['red_mb'], 'red line %d' % B['site']['red_mb'], AMBER), (B['site']['cap_mb'], 'breaks at %d' % B['site']['cap_mb'], RED)], 700, 920)
    door_rows = [('old count', dold, DIM), ('real, before', db, RED)] + ([('round one', da, AMBER), ('now', dn, GREEN)] if dn else [('now', da, AMBER)])
    y = bars(d, y, 'THE FIRST DOWNLOAD (before NEW GAME)', door_rows,
             [(B['door']['red_mb'], 'red line %g' % B['door']['red_mb'], GREEN), (B['door']['budget_mb'], 'budget %g' % B['door']['budget_mb'], AMBER)], 0, 14)
    note = ['The old count was wrong both ways: it read the', 'city page unzipped and missed about 5 MB it never saw.',
            'Next: comments ride to the phone (about 1.6 MB),', 'and the old 2-D street pictures (1.9 MB).'] if not dn else [
            'Round one: three loads wait for NEW GAME.', 'Round two: the code\'s notes stay home; only the', 'game goes to the phone (the city page 2.3 -> 1.3 MB).',
            'Next: the old 2-D street pictures (1.9 MB).']
    for i, t in enumerate(note): d.text((60, y + i * 44), t, font=font(30, False), fill=DIM)
    im.save(out, quality=86, optimize=True)
    print('wrote', out, os.path.getsize(out), 'bytes')
    return 0


if __name__ == '__main__':
    sys.exit(main())
