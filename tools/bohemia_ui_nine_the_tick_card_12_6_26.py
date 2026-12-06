#!/usr/bin/env python3
"""UI NINE 12/6/26: THE MAP READ ONCE A TICK, the VOTE card (UI EIGHT's NEXT (1), VAMILY rule 480(c)).
Two runs before and two after, the demo in the first town on a phone slowed four times, 5.4 s each (the measure is
the map's state read wrapped and timed; records/BOHEMIA_UI_NINE_THE_MAP_READ_ONCE_A_TICK_12_6_26.md): each bar the time the
phone spent asking the map, its number of reads on it.
Run: python3 tools/bohemia_ui_nine_the_tick_card_12_6_26.py"""
import os
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'records', 'target', 'UI_NINE_THE_MAP_READ_ONCE_A_TICK_12_6.webp')
RUNS = [('BEFORE', 82, 124.0), ('BEFORE', 85, 139.6), ('NOW', 29, 68.3), ('NOW', 28, 70.2)]   # measured 12/6, the record s2
W, H = 1170, 560
im = Image.new('RGB', (W, H), (18, 14, 10)); d = ImageDraw.Draw(im)
big, small = ImageFont.load_default(size=40), ImageFont.load_default(size=30)
d.text((30, 24), 'THE PHONE ASKING THE MAP, 5.4 SECONDS IN A TOWN', fill=(236, 226, 204), font=big)   # draft:true
d.text((30, 78), 'a phone slowed four times; each bar is the time it took', fill=(170, 160, 140), font=small)
x0, y, scale = 260, 150, 3.8
for lab, n, ms in RUNS:
    col = (210, 80, 60) if lab == 'BEFORE' else (120, 190, 90)
    d.text((30, y + 8), lab, fill=col, font=big)
    d.rectangle([x0, y, x0 + int(ms * scale), y + 70], fill=col)
    d.text((x0 + int(ms * scale) + 16, y + 14), '%d ms, %d reads' % (round(ms), n), fill=(236, 226, 204), font=big)
    y += 96
im.save(OUT, 'WEBP', quality=90); print(OUT, im.size)
