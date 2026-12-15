#!/usr/bin/env python3
"""GRIP ONE (12/15/26, ask row 1225): the close pictures. Every armed man the measure photographed, cut out of the whole glass around
his feet and enlarged three times with the pixels kept, labelled with what he holds; one sheet per run, BEFORE above AFTER when both
are given.  python3 tools/bohemia_grip_one_close_pictures.py <out.png> <grip.json> [<grip.json> ...] [--per N]"""
import json, sys
from PIL import Image, ImageDraw
per = int(sys.argv[sys.argv.index('--per') + 1]) if '--per' in sys.argv else 12
args = [a for i, a in enumerate(sys.argv[1:], 1) if not a.startswith('--') and sys.argv[i - 1] != '--per']; out, runs = args[0], args[1:]
rows = []
for r in runs:
    R = json.load(open(r)); shots = [s for s in R.get('shots', []) if isinstance(s, dict) and s.get('men')]
    if not shots: continue
    tiles = []
    for sh in shots:
        im = Image.open(sh['file']).convert('RGB')
        for m in sh['men']:
            if not m.get('w') or len(tiles) >= per: continue
            k = m.get('k', 1.27); hw, up, dn = int(48 * k), int(118 * k), int(14 * k)
            c = im.crop((int(m['x'] - hw), int(m['y'] - up), int(m['x'] + hw), int(m['y'] + dn))).resize((hw * 2 * 3, (up + dn) * 3), Image.NEAREST)
            tiles.append((c, '%s %s%s' % (m['id'], m['w'], ' + ' + m['sh'] if m.get('sh') else '')))
        if len(tiles) >= per: break
    rows.append((('OLD (the way it was)' if R.get('old') else 'NOW') + ' - ' + R.get('profile', ''), tiles))
W = max(sum(t[0].width + 6 for t in ts) for _, ts in rows) + 6; H = sum(max(t[0].height for t in ts) + 40 for _, ts in rows) + 6
sheet = Image.new('RGB', (W, H), (20, 18, 16)); d = ImageDraw.Draw(sheet); y = 6
for name, ts in rows:
    d.text((8, y), name, fill=(240, 220, 160)); y += 16; x = 6
    for c, lab in ts:
        sheet.paste(c, (x, y)); d.text((x + 2, y + c.height + 2), lab[:34], fill=(230, 230, 230)); x += c.width + 6
    y += max(t[0].height for t in ts) + 24
sheet.save(out); print('SHEET', out, [len(t) for _, t in rows])
