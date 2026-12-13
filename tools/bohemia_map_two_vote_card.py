#!/usr/bin/env python3
"""MAP TWO (12/13/26): the VOTE card's picture, before | after, three rows: his first boss on the map, sideways (one name now), the phone up
close beside him (no map name through its glass), a camp's ground (at its own pixels). Reads records/target/map_two/{before,after}_u_*.jpg,
writes records/target/MAP_TWO_THE_MAP_MATCHES_12_13.webp.   python3 tools/bohemia_map_two_vote_card.py"""
import os
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = os.path.join(ROOT, 'records/target/map_two')
OUT = os.path.join(ROOT, 'records/target/MAP_TWO_THE_MAP_MATCHES_12_13.webp')
# (shot, crop box in the 1170 x 2532 upright frame)
ROWS = [('s_2_boss', (700, 250, 2532, 1170)), ('u_1_glass', None), ('u_5_camp', (0, 140, 1170, 1700))]
H = 520
tiles = []
for name, box in ROWS:
    pair = []
    for tag in ('before', 'after'):
        im = Image.open(os.path.join(D, '%s_%s.jpg' % (tag, name))).convert('RGB')
        if box:
            im = im.crop(box)
        im = im.resize((max(1, round(im.width * H / im.height)), H), Image.LANCZOS)
        pair.append(im)
    tiles.append(pair)
W = max(p[0].width + p[1].width for p in tiles) + 30
card = Image.new('RGB', (W, (H + 10) * len(tiles) + 10), (12, 10, 8))
y = 10
for a, b in tiles:
    card.paste(a, (10, y)); card.paste(b, (20 + a.width, y))
    ImageDraw.Draw(card).line([(15 + a.width, y), (15 + a.width, y + H)], fill=(235, 227, 205), width=2)
    y += H + 10
card.save(OUT, 'WEBP', quality=82)
print('wrote', OUT, card.size)
