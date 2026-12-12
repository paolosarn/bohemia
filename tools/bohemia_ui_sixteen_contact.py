#!/usr/bin/env python3
"""UI SIXTEEN (12/12/26, VAMILY rule 607(d)): a BEFORE and AFTER contact sheet at phone size, one column a screen, BEFORE on top.
   python3 tools/bohemia_ui_sixteen_contact.py <out.webp> <label> <before.png> <after.png> [<label> <before> <after> ...]"""
import sys
from PIL import Image, ImageDraw
out, args = sys.argv[1], sys.argv[2:]
cols = [args[i:i + 3] for i in range(0, len(args), 3)]
ims = [(l, Image.open(b).convert('RGB'), Image.open(a).convert('RGB')) for l, b, a in cols]
W = max(max(b.width, a.width) for _, b, a in ims); H = max(b.height for _, b, a in ims) + max(a.height for _, b, a in ims)
pad, lab = 8, 22
S = Image.new('RGB', (len(ims) * (W + pad) + pad, H + 2 * lab + 3 * pad), (12, 13, 16)); d = ImageDraw.Draw(S)
for i, (l, b, a) in enumerate(ims):
    x = pad + i * (W + pad)
    d.text((x, 4), 'BEFORE  ' + l, fill=(244, 243, 236)); S.paste(b, (x, lab))
    y = lab + b.height + pad
    d.text((x, y + 4), 'AFTER  ' + l, fill=(248, 203, 94)); S.paste(a, (x, y + lab))
S.save(out, 'WEBP', quality=72, method=6); print(out, S.size)
