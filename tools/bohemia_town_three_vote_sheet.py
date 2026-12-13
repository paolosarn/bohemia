#!/usr/bin/env python3
"""TOWN THREE 12/13/26: the VOTE item's picture: the three plates he hated over the three real things, at phone size, from the
shots tool's own crops (records/target/town_three/before_crop_* and after_crop_*), THE TUNNELS upright, plus the night.
   python3 tools/bohemia_town_three_vote_sheet.py
Writes records/target/town_three/TOWN_THREE_REAL_THINGS_NOT_SIGNS.webp"""
import os
from PIL import Image, ImageDraw
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = os.path.join(R, 'records/target/town_three')
def get(n):
    for ext in ('.png', '.webp'):
        f = os.path.join(D, n + ext)
        if os.path.exists(f): return Image.open(f).convert('RGB')
    return None
place = 'THE_TUNNELS_Homeless'
rows = []
for tag in ('before', 'after'):
    ims = [get('%s_crop_%s_%s_up' % (tag, place, k)) for k in ('hall', 'bar', 'lot')]
    ims = [i for i in ims if i]
    H = 300
    ims = [i.resize((max(1, round(i.width * H / i.height)), H), Image.LANCZOS) for i in ims]
    rows.append(ims)
night = get('after_%s_side_night' % place)
W = max(sum(i.width for i in r) + 12 * (len(r) - 1) for r in rows)
NH = round(night.height * W / night.width) if night else 0
sheet = Image.new('RGB', (W + 24, 24 + 300 * 2 + 28 + (NH + 16 if night else 0)), (18, 14, 10))
y = 12
for r in rows:
    x = 12
    for i in r: sheet.paste(i, (x, y)); x += i.width + 12
    y += 300 + 14
if night: sheet.paste(night.resize((W, NH), Image.LANCZOS), (12, y + 2))
sheet.save(os.path.join(D, 'TOWN_THREE_REAL_THINGS_NOT_SIGNS.webp'), 'WEBP', quality=78)
print(sheet.size)
