#!/usr/bin/env python3
"""HIS STARS ON A HELD FINGER: the VOTE card (CHARACTER 9, 12/5/26; CHARACTER 6's NEXT, rule 499(d)(j), Paolo 11/30 note 11: a man read
by his stars before you hire him, Battle Brothers' hire).

Three shots of the real demo's hall on his phone upright (tools/bohemia_character_nine_the_hall_hold_shots.js): BEFORE, the build before,
a held finger on a stat (his trait's words, no stat, no stars); NOW, a held finger on a stat (its name in both words and what it does);
NOW, a held finger on the man (the card's words, then his stars whole). Each cut from the top of the hall at the shot's own pixels,
laid side by side at one size.

    python3 tools/bohemia_character_nine_the_stars_card.py <shots dir> <shots dir>/before <vote id>
"""
import os, sys
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BG, INK, DIM = (24, 21, 18), (226, 214, 190), (150, 138, 116)


def font(n, bold=False):
    p = '/usr/share/fonts/truetype/dejavu/DejaVuSansMono%s.ttf' % ('-Bold' if bold else '')
    return ImageFont.truetype(p, n) if os.path.exists(p) else ImageFont.load_default()


def main(now, before, vid):
    shots = [(os.path.join(before, 'hall_hold_stat.png'), 'BEFORE: A FINGER ON HIS HEALTH', 'his trait\'s words, no stat, no stars'),
             (os.path.join(now, 'hall_hold_stat.png'), 'NOW: A FINGER ON A STAT', 'its name in both words and what it does'),
             (os.path.join(now, 'hall_hold_man.png'), 'NOW: A FINGER ON THE MAN', 'his words, then his stars whole')]
    W, top, bot = 420, 0.085, 0.48            # the hall's top: the tip and his first rows (the shot's own pixels, one scale for all three)
    panels = []
    for p, t, s in shots:
        im = Image.open(p).convert('RGB'); w, h = im.size
        im = im.crop((0, int(h * top), w, int(h * bot)))
        panels.append((im.resize((W, int(im.size[1] * W / w)), Image.LANCZOS), t, s))
    ph = max(q[0].size[1] for q in panels)
    card = Image.new('RGB', (W * 3 + 16 * 4, ph + 120), BG); d = ImageDraw.Draw(card)
    d.text((16, 12), 'THE HALL: HOLD A FINGER ON A MAN, READ HIS STARS', fill=INK, font=font(22, True))
    d.text((16, 42), 'his phone upright, the real demo, a church town\'s hall (RUN tab, any town, the hall)', fill=DIM, font=font(14))
    for i, (im, t, s) in enumerate(panels):
        x = 16 + i * (W + 16)
        d.text((x, 70), t, fill=INK, font=font(15, True)); d.text((x, 90), s, fill=DIM, font=font(13))
        card.paste(im, (x, 112))
    out = os.path.join(ROOT, 'records/target/character/CHARACTER_NINE_HIS_STARS_ON_A_HELD_FINGER.webp')
    card.save(out, quality=88)
    first = card.crop((16 + W + 16 - 30, 60, 16 + W + 16 - 30 + 480, 60 + 334))
    fp = os.path.join(ROOT, 'records/target/vote_first/%s.webp' % vid); first.save(fp, quality=88)
    print(os.path.relpath(out, ROOT), card.size, '|', os.path.relpath(fp, ROOT), first.size, '| firstAt', [16 + W + 16 - 30, 60, 480, 334])


if __name__ == '__main__':
    main(*sys.argv[1:4])
