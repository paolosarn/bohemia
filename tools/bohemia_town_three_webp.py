#!/usr/bin/env python3
"""TOWN THREE 12/13/26: turn the shots tool's PNGs in records/target/town_three into webp (quality 70, 900 px at most) and delete the PNGs.
   python3 tools/bohemia_town_three_webp.py [prefix]"""
import os, sys, glob
from PIL import Image
D = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'records/target/town_three')
pre = sys.argv[1] if len(sys.argv) > 1 else ''
n = 0
for f in sorted(glob.glob(os.path.join(D, pre + '*.png'))):
    im = Image.open(f).convert('RGB')
    if im.width > 900 or im.height > 900:
        k = 900 / max(im.width, im.height); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    im.save(f[:-4] + '.webp', 'WEBP', quality=70); os.remove(f); n += 1
print('webp', n)
