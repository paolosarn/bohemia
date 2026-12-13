#!/usr/bin/env python3
"""SCAVENGE ONE (12/13/26): the VOTE card for BUILD 12/13f and its picture (before | the game on the phone | THE HAUL).
python3 records/scavenge_one/vote_card.py <sha>"""
import json, os, sys
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
T = os.path.join(ROOT, 'records/target')
sha = sys.argv[1] if len(sys.argv) > 1 else 'pending'
panels = [('BEFORE', 'scavenge_one/before_upright_06_found_1.webp'),
          ('AFTER: ON THE PHONE', 'scavenge_one/after_upright_06_found_1.webp'),
          ('AFTER: THE HAUL', 'scavenge_one/after_upright_09_the_haul.webp')]
W, H, TOP = 390, 844, 30
out = Image.new('RGB', (W * len(panels) + 8 * (len(panels) - 1), H + TOP), (26, 21, 17))
d = ImageDraw.Draw(out)
try:
    font = ImageFont.truetype(os.path.join(ROOT, 'slices/fonts/BohemiaCasing-Regular.ttf'), 18)
except Exception:
    font = ImageFont.load_default()
for i, (label, f) in enumerate(panels):
    im = Image.open(os.path.join(T, f)).convert('RGB').resize((W, H))
    x = i * (W + 8)
    out.paste(im, (x, TOP))
    d.text((x + 10, 6), label, fill=(236, 228, 208), font=font)
pic = os.path.join(T, 'SCAVENGE_ONE_PART_OF_THE_GAME_12_13.webp')
out.save(pic, 'WEBP', quality=80, method=5)
reg_p = os.path.join(T, 'BOHEMIA_VOTE_REGISTRY.json')
reg = json.load(open(reg_p))
cid = 'scavenge-one-part-of-the-game-12-13'
card = {
    'id': cid, 'kind': 'screen', 'lane': 'scavenge', 'sha': sha, 'made': '12/13', 'draft': True,
    'title': "SCAVENGE RUNS ON YOUR PHONE, AND WHAT YOU DIG UP SHOWS AS THE THING",
    'said': "it doesn't have the phone in the correct place. It looks like it's a different part of the game... you don't even put the icons of the things that we're scavenging. You just say it out loud.",
    'why': "The scavenge game now runs on your phone in its usual corner (the things to search, the beat, the bag and LEAVE), on a board with no grid, your crew standing together, each spot a real door, car or junk heap in torchlight. Every find pops out as its own picture, lands in the phone's bag, and at the end the haul lies laid out until you TAKE IT ALL; you see it in the RUN tab, at a camp's junk, Search the lot.",
    'show': {'how': 'image', 'src': '../records/target/SCAVENGE_ONE_PART_OF_THE_GAME_12_13.webp'},
    'before_after': {
        'before': "its own SCAVENGE / HOUSE / GROUND / CAR / LEAVE box where the phone goes, a dark bar with four dots and TAP A LIT SPOT, a tile grid on the ground, dashed circles, the crew in a column, finds said as words (MEDS)",
        'after': "THE phone in its corner on a SCAVENGE page (a picture of each thing and how many, the beat, THE BAG, LEAVE), no grid, the crew in a knot, torchlight on a door, a car, a junk heap, each find its own picture flying into the bag, THE HAUL laid on the ground and in the phone, TAKE IT ALL",
        'scale': "the demo on a phone held upright, a camp's junk ground, real taps on the beat"
    },
    'stage': 'stand_in',
    'record': 'records/BOHEMIA_SCAVENGE_ONE_PART_OF_THE_GAME_12_13_26.md',
    'build': 'BUILD 12/13k - SCAVENGE IS ON THE PHONE'
}
items = reg['items']
for k, it in enumerate(items):
    if it.get('id') == cid:
        items[k] = card
        break
else:
    items.append(card)
# keep the file's own layout: rewrite only the items list's tail the way the other lanes append (one line per new card)
txt = open(reg_p).read()
start = txt.rfind('\n ],\n "verdicts"')
if start < 0:
    json.dump(reg, open(reg_p, 'w'), indent=1, ensure_ascii=False)
else:
    line = json.dumps(card, ensure_ascii=False)
    pre = txt[:start]
    marker = '{"id": "' + cid + '"'
    if marker in pre:
        a = pre.index(marker); b = pre.index('\n', a)
        pre = pre[:a] + line + (',' if pre[b - 1] == ',' else '') + pre[b:]
        txt = pre + txt[start:]
    else:
        pre = pre.rstrip()
        if pre.endswith('}'):
            pre = pre + ',\n' + line
        txt = pre + txt[start:]
    open(reg_p, 'w').write(txt)
json.load(open(reg_p))
print('card', cid, 'sha', sha, 'picture', os.path.relpath(pic, ROOT), os.path.getsize(pic), 'bytes')
