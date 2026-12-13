#!/usr/bin/env python3
"""PERKS ONE: THE VOTE CARD'S PICTURE (12/13/26; ask row 1117; rule 580: a look choice is his).

One sheet, his phone's pictures only (rule 565(d): real pictures of the live build), every panel the same man at the same moment:
  row 1  BEFORE (the county form, the clay icons) | A THE CAMCORDER MENU | B COLOUR IS HIS | C THE NIGHT CAMERA   (upright, the tree and the phone)
  row 2  IN THE GAME NOW, upright | IN THE GAME NOW, on its side
Reads records/target/perks_one/{before_upright_one_perk_read, mockup_*_upright, after_upright_one_perk_read, after_sideways_one_perk_read}.webp,
writes records/target/perks_one/THE_PERK_TREE_THREE_LOOKS.webp.
"""
import os
from PIL import Image, ImageDraw, ImageFont

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = os.path.join(R, 'records/target/perks_one')


def font(px):
    for f in ('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', '/usr/share/fonts/dejavu/DejaVuSans-Bold.ttf'):
        if os.path.exists(f): return ImageFont.truetype(f, px)
    return ImageFont.load_default()


def crop_up(name):
    im = Image.open(os.path.join(D, name)).convert('RGB')   # 780 x 1688 (390 x 844 at 2x): the tree and the phone
    return im.crop((0, 640, 780, 1690)).resize((390, 525), Image.LANCZOS)


def main():
    up = [('BEFORE: THE OLD TREE', 'before_upright_one_perk_read.webp'), ('A  THE CAMCORDER MENU', 'mockup_A_upright.webp'),
          ('B  COLOUR IS HIS (PICKED)', 'mockup_B_upright.webp'), ('C  THE NIGHT CAMERA', 'mockup_C_upright.webp')]
    pw, ph, lab, gap = 390, 525, 34, 8
    W = 4 * pw + 5 * gap
    side = Image.open(os.path.join(D, 'after_sideways_one_perk_read.webp')).convert('RGB')
    sw = 3 * pw + 2 * gap; sh = round(side.height * sw / side.width); side = side.resize((sw, sh), Image.LANCZOS)
    H = gap + lab + ph + gap + lab + max(ph, sh) + gap
    sheet = Image.new('RGB', (W, H), (15, 16, 19)); g = ImageDraw.Draw(sheet); f = font(17)
    for i, (t, n) in enumerate(up):
        x = gap + i * (pw + gap)
        g.text((x + 4, gap + 8), t, fill=(248, 203, 94) if 'PICKED' in t else (236, 234, 226), font=f)
        sheet.paste(crop_up(n), (x, gap + lab))
    y2 = gap + lab + ph + gap
    g.text((gap + 4, y2 + 8), 'IN THE GAME NOW (B), UPRIGHT', fill=(248, 203, 94), font=f)
    sheet.paste(crop_up('after_upright_one_perk_read.webp'), (gap, y2 + lab))
    g.text((2 * gap + pw + 4, y2 + 8), 'IN THE GAME NOW (B), ON ITS SIDE: TAP READS, DOUBLE TAP OR TAKE IT TAKES', fill=(248, 203, 94), font=f)
    sheet.paste(side, (2 * gap + pw, y2 + lab))
    out = os.path.join(D, 'THE_PERK_TREE_THREE_LOOKS.webp'); sheet.save(out, 'WEBP', quality=84, method=6)
    print('wrote', os.path.relpath(out, R), sheet.size, os.path.getsize(out), 'bytes')


if __name__ == '__main__':
    main()
