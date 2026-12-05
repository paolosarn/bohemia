#!/usr/bin/env python3
"""EYES 6's VOTE card (12/5/26): one picture, drawn from the round's own walks (records/eyes_six_12_05/), never hand-typed numbers.
   python3 tools/bohemia_eyes_six_card.py <spec.json> <out.webp>
   spec: { title, foot, mem: {laptop:[...], phone:[...], gate:[...]}, panels: [{img, crop:[x,y,w,h]|null, w, caption:[lines], color}], lines: [[text, color]] }
"""
import json, sys
from PIL import Image, ImageDraw, ImageFont

spec = json.load(open(sys.argv[1])); OUT = sys.argv[2]
W, H = 1560, 1000
BG, INK, DIM, GREEN, RED, AMBER = (22, 20, 17), (236, 228, 212), (150, 142, 128), (110, 190, 110), (214, 82, 62), (226, 178, 88)
COL = {'green': GREEN, 'red': RED, 'amber': AMBER, 'ink': INK, 'dim': DIM}
F = lambda n, b=False: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono' + ('-Bold' if b else '') + '.ttf', n)
im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
d.text((24, 16), spec['title'], font=F(26, True), fill=INK)

# left: the tab's memory as bars (laptop red, phone amber outline), the gate's count, the 400 line
x0, y0, bw, bh = 24, 70, 720, 440
d.rectangle([x0, y0, x0 + bw, y0 + bh], outline=(70, 64, 56))
d.text((x0 + 12, y0 + 10), spec['memTitle'], font=F(19, True), fill=INK)
mem = spec['mem']; n = len(mem['laptop']); top = 2200.0
gx0, gy0, gx1, gy1 = x0 + 60, y0 + 60, x0 + bw - 14, y0 + bh - 110
def Y(v): return gy1 - (gy1 - gy0) * v / top
for v in (400, 1000, 2000):
    d.line([gx0, Y(v), gx1, Y(v)], fill=(60, 56, 50)); d.text((x0 + 10, Y(v) - 8), str(v), font=F(13), fill=DIM)
step = (gx1 - gx0) / n
for i in range(n):
    cx = gx0 + step * i + 4
    d.rectangle([cx, Y(mem['laptop'][i]), cx + step * 0.42, gy1], fill=RED)
    d.rectangle([cx + step * 0.44, Y(mem['phone'][i]), cx + step * 0.86, gy1], fill=(160, 70, 54))
    d.rectangle([cx, Y(mem['gate'][i]), cx + step * 0.42, gy1], fill=AMBER)
    d.text((cx, gy1 + 6), mem['labels'][i], font=F(12), fill=DIM)
d.line([gx0, Y(400), gx1, Y(400)], fill=GREEN, width=3)
yy = gy1 + 28
for t, c in spec['memLegend']:
    d.text((x0 + 12, yy), t, font=F(15), fill=COL[c]); yy += 21

# left bottom: plain lines
yy = y0 + bh + 18
d.rectangle([x0, yy, x0 + bw, H - 24], outline=(70, 64, 56)); yy += 12
for t, c in spec['lines']:
    if t == '': yy += 8; continue
    big = c.endswith('!'); c = c.rstrip('!')
    d.text((x0 + 12, yy), t, font=F(19 if big else 16, big), fill=COL[c]); yy += 28 if big else 22

# right: the pictures, each with its caption
px, py = 770, 70
for p in spec['panels']:
    src = Image.open(p['img']).convert('RGB')
    if p.get('crop'): x, y, w, h = p['crop']; src = src.crop((x, y, x + w, y + h))
    tw = p['w']; th = int(src.height * tw / src.width)
    if p.get('maxh') and th > p['maxh']: th = p['maxh']; tw = int(src.width * th / src.height)
    src = src.resize((tw, th), Image.LANCZOS)
    if p.get('at'): px, py = p['at']
    im.paste(src, (px, py)); d.rectangle([px, py, px + tw, py + th], outline=(90, 84, 74))
    for k, mark in enumerate(p.get('marks', [])):
        mx, my, mw, mh = [int(v * tw / (p['crop'][2] if p.get('crop') else Image.open(p['img']).width)) for v in mark[:4]]
        d.rectangle([px + mx, py + my, px + mx + mw, py + my + mh], outline=COL[mark[4]], width=3)
    cy = py + th + 6
    for t, c in p['caption']:
        d.text((px, cy), t, font=F(15), fill=COL[c]); cy += 20
    if p.get('next') == 'right': px = px + tw + 16
    else: py = cy + 14
d.text((W - 24 - d.textlength(spec['foot'], font=F(14)), H - 22), spec['foot'], font=F(14), fill=DIM)
im.save(OUT, 'WEBP', quality=82, method=6)
print(OUT, im.size)
