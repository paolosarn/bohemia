#!/usr/bin/env python3
"""AUTO TWO (VAMILY rule 657(d)): one sheet per glass from tools/bohemia_auto_two_the_dogs_play.js's shots, side by side with a
label over each: his real road fight on AUTO (the dogs still on the belts), the staged five (AUTO running, the dogs waiting), the staged
five (a dog let go, every one of theirs held). python3 tools/bohemia_auto_two_the_dogs_sheet.py <shotdir> <outdir>"""
import os, sys
from PIL import Image, ImageDraw, ImageFont

SRC, OUT = sys.argv[1], sys.argv[2]
PANELS = [('REAL FIGHT: AUTO RUNS, DOGS ON BELTS', '{p}_2_auto_runs_dogs_wait.png'),
          ('STAGED 5: AUTO RUNS, DOGS WAIT', '{p}_few5_2_auto_runs_dogs_wait.png'),
          ('STAGED 5: ALL HELD, A DOG GOES', '{p}_few5_3_a_dog_goes.png')]
os.makedirs(OUT, exist_ok=True)
try:
    font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 22)
except Exception:
    font = ImageFont.load_default()
for p in ('phone_portrait', 'phone_landscape', 'widescreen'):
    ims = []
    for label, f in PANELS:
        fp = os.path.join(SRC, f.format(p=p))
        if not os.path.exists(fp):
            continue
        im = Image.open(fp).convert('RGB')
        w = 520 if p == 'phone_portrait' else 900
        im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        ims.append((label, im))
    if not ims:
        continue
    pad, top = 12, 40
    W = sum(i.width for _, i in ims) + pad * (len(ims) + 1)
    if W > 2800:   # the laptop's three side by side are too wide: stack them
        W = max(i.width for _, i in ims) + pad * 2
        H = sum(i.height + top for _, i in ims) + pad * (len(ims) + 1)
        sheet = Image.new('RGB', (W, H), (18, 16, 14)); d = ImageDraw.Draw(sheet); y = pad
        for label, im in ims:
            d.text((pad, y + 8), label, fill=(224, 176, 98), font=font); sheet.paste(im, (pad, y + top)); y += im.height + top + pad
    else:
        H = max(i.height for _, i in ims) + top + pad * 2
        sheet = Image.new('RGB', (W, H), (18, 16, 14)); d = ImageDraw.Draw(sheet); x = pad
        for label, im in ims:
            d.text((x, pad + 6), label, fill=(224, 176, 98), font=font); sheet.paste(im, (x, pad + top)); x += im.width + pad
    out = os.path.join(OUT, 'THE_DOGS_WAIT_' + p.upper() + '.png')
    sheet.quantize(colors=128, method=Image.MEDIANCUT).save(out, optimize=True)
    print(out, sheet.size, os.path.getsize(out))
