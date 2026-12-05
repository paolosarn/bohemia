#!/usr/bin/env python3
"""THE DOOR IS LIGHTER, THE VOTE PICTURE (PLUMBER 14 C, 12/5/26, VAMILY rule 512(c): the first download before NEW GAME lights
under 10 MB). The demo's door and the alpha's, before and after, against the line and the budget; what now waits for NEW GAME; when
NEW GAME lit, before and after, measured back to back on the same box.

  python3 tools/bohemia_the_door_is_lighter_card.py OUT.jpg SPEC.json

SPEC.json: {"demo": [before, after], "alpha": [before, after], "ready_before": [s, ...], "ready_after": [s, ...],
            "held": [[label, MB], ...], "build": "BUILD ..."}
Numbers in MB (1,048,576 bytes). The line and the budget are read from records/BOHEMIA_THE_WEIGHT.json (door.red_mb, door.budget_mb).
A phone-shaped card, upright, big words, the way the VOTE tab shows a picture.
"""
import json, os, sys
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H = 1080, 1720
BG, INK, DIM, RED, AMBER, GREEN, GRID = (13, 11, 9), (226, 214, 188), (120, 108, 88), (196, 64, 48), (205, 154, 63), (110, 170, 96), (40, 34, 27)


def font(size, bold=True):
    for p in ['/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf' if bold else '/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf',
              '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf']:
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def main():
    out, spec = sys.argv[1], json.load(open(sys.argv[2]))
    door = json.load(open(os.path.join(ROOT, 'records/BOHEMIA_THE_WEIGHT.json')))['door']
    line, budget = float(door['red_mb']), float(door['budget_mb'])
    im = Image.new('RGB', (W, H), BG)
    d = ImageDraw.Draw(im)
    d.text((60, 50), 'THE FIRST DOWNLOAD', font=font(64), fill=INK)
    d.text((60, 125), '%.1f MB -> %.1f MB' % (spec['demo'][0], spec['demo'][1]), font=font(64), fill=AMBER)
    d.text((60, 205), 'what a stranger\'s phone pulls before NEW GAME lights', font=font(26, False), fill=DIM)

    # the bars: 0 to 11 MB across
    x0, x1, top = 60, W - 60, 290
    scale = lambda mb: x0 + (x1 - x0) * min(mb, 11.0) / 11.0
    rows = [('THE DEMO, BEFORE', spec['demo'][0], RED), ('THE DEMO, NOW', spec['demo'][1], GREEN)]
    if spec['alpha'][0] != spec['alpha'][1]:
        rows += [('YOUR LINK (THE ALPHA), BEFORE', spec['alpha'][0], AMBER), ('YOUR LINK, NOW', spec['alpha'][1], GREEN)]
    else:
        rows += [('YOUR LINK (THE ALPHA), NOW', spec['alpha'][1], GREEN)]
    bottom = top + 140 * len(rows)
    for mb, col, word in [(line, AMBER, 'LINE %.1f' % line), (budget, RED, 'BUDGET %d' % budget)]:   # the lines first, under the words
        x = scale(mb)
        d.line([x, top - 8, x, bottom - 30], fill=col, width=4)
        d.text((x - 70, bottom - 24), word, font=font(24), fill=col)
    y = top
    for label, mb, col in rows:
        d.text((x0, y), label, font=font(28), fill=INK)
        d.rectangle([x0, y + 42, x1, y + 102], fill=GRID)
        d.rectangle([x0, y + 42, scale(mb), y + 102], fill=col)
        tx = x0 + 16
        tb = d.textbbox((tx, y + 52), '%.1f MB' % mb, font=font(34))
        d.rectangle([tb[0] - 8, tb[1] - 6, tb[2] + 8, tb[3] + 6], fill=BG)
        d.text((tx, y + 52), '%.1f MB' % mb, font=font(34), fill=INK)
        y += 140

    # what waits for NEW GAME now
    y += 40
    d.text((x0, y), 'NOW IT WAITS FOR NEW GAME', font=font(40), fill=AMBER)
    y += 64
    for label, mb in spec['held']:
        d.text((x0, y), '- ' + label, font=font(30, False), fill=INK)
        d.text((x1 - 170, y), '%.2f MB' % mb, font=font(30), fill=INK)
        y += 50
    d.text((x0, y + 6), 'it comes in while you read the title and pick your crew', font=font(24, False), fill=DIM)

    # when NEW GAME lit
    y += 90
    d.text((x0, y), 'NEW GAME LIT (a slow phone, 4x)', font=font(40), fill=AMBER)
    y += 64
    rb, ra = spec['ready_before'], spec['ready_after']
    d.text((x0, y), 'before  ' + ', '.join('%.0f s' % s for s in rb), font=font(32), fill=INK)
    d.text((x0, y + 52), 'now     ' + ', '.join('%.0f s' % s for s in ra), font=font(32), fill=GREEN)
    d.text((x0, y + 110), 'the same box, one after the other: no slower, never later', font=font(24, False), fill=DIM)

    d.text((x0, H - 70), spec.get('build', ''), font=font(26), fill=DIM)
    im.save(out, quality=88)
    print('wrote', out)


if __name__ == '__main__':
    main()
