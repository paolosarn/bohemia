#!/usr/bin/env python3
"""EYES 7's VOTE card (12/6/26): one picture from the round's own walks (records/eyes_seven_12_06/), numbers read from the spec the
   record's walks produced, never hand-drawn.
   python3 tools/bohemia_eyes_seven_card.py <spec.json> <out.webp>
   spec: { title, sub, charts: [{ title, unit, line: [value, label] | null, bars: [[label, value, color]] }],
           panels: [{ img, crop: [x,y,w,h] | null, caption: [lines], color }], lines: [[text, color]] }"""
import json, sys
from PIL import Image, ImageDraw, ImageFont

spec = json.load(open(sys.argv[1])); OUT = sys.argv[2]
W, H = 1600, 1040
BG, INK, DIM, GREEN, RED, AMBER = (22, 20, 17), (236, 228, 212), (150, 142, 128), (110, 190, 110), (214, 82, 62), (226, 178, 88)
COL = {'green': GREEN, 'red': RED, 'amber': AMBER, 'ink': INK, 'dim': DIM}
F = lambda n, b=False: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono' + ('-Bold' if b else '') + '.ttf', n)
im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)

def wrap(text, font, width):
    out, cur = [], ''
    for w in text.split(' '):
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=font) <= width: cur = t
        else: out.append(cur); cur = w
    if cur: out.append(cur)
    return out

y = 14
for ln in wrap(spec['title'], F(25, True), W - 48): d.text((24, y), ln, font=F(25, True), fill=INK); y += 31
if spec.get('sub'): d.text((24, y + 2), spec['sub'], font=F(15), fill=DIM); y += 24
y += 8
# the charts, side by side
cw = (W - 48 - 20 * (len(spec['charts']) - 1)) // max(1, len(spec['charts'])); ch = 300
for i, c in enumerate(spec['charts']):
    x0 = 24 + i * (cw + 20)
    d.rectangle([x0, y, x0 + cw, y + ch], outline=(70, 64, 56))
    tl = wrap(c['title'], F(16, True), cw - 20)
    for j, t in enumerate(tl): d.text((x0 + 10, y + 8 + j * 20), t, font=F(16, True), fill=INK)
    top = max([b[1] for b in c['bars']] + ([c['line'][0]] if c.get('line') else [])) * 1.18
    gy0, gy1 = y + 18 + 20 * len(tl), y + ch - 46
    gx0, gx1 = x0 + 14, x0 + cw - 14
    n = len(c['bars']); bw = (gx1 - gx0) / n
    for j, (lab, v, colr) in enumerate(c['bars']):
        bx = gx0 + j * bw + 6; by = gy1 - (gy1 - gy0) * v / top
        d.rectangle([bx, by, bx + bw - 12, gy1], fill=COL[colr])
        d.text((bx, by - 20), (('%g' % v) + c.get('unit', '')), font=F(15, True), fill=INK)
        for k2, t in enumerate(wrap(lab, F(12), bw - 8)[:3]): d.text((bx, gy1 + 4 + k2 * 14), t, font=F(12), fill=DIM)
    if c.get('line'):
        ly = gy1 - (gy1 - gy0) * c['line'][0] / top
        d.line([gx0, ly, gx1, ly], fill=GREEN, width=2); d.text((gx1 - d.textlength(c['line'][1], font=F(12)), ly + 3), c['line'][1], font=F(12), fill=GREEN)
y += ch + 14
# the panels: stills with captions
pw = (W - 48 - 16 * (len(spec['panels']) - 1)) // max(1, len(spec['panels'])); ph = spec.get('panelH', 330)
for i, p in enumerate(spec['panels']):
    x0 = 24 + i * (pw + 16)
    d.rectangle([x0, y, x0 + pw, y + ph + 92], outline=(70, 64, 56))
    try:
        img = Image.open(p['img']).convert('RGB')
        if p.get('crop'): cx, cy, cw2, ch2 = p['crop']; img = img.crop((cx, cy, cx + cw2, cy + ch2))
        img.thumbnail((pw - 12, ph - 8)); im.paste(img, (x0 + (pw - img.width) // 2, y + 6))
    except Exception as e:
        d.text((x0 + 8, y + 8), 'no still: ' + str(e)[:40], font=F(12), fill=DIM)
    yy = y + ph + 4
    for t in p['caption']:
        for ln in wrap(t, F(13), pw - 14):
            d.text((x0 + 7, yy), ln, font=F(13), fill=COL[p.get('color', 'ink')]); yy += 16
y += ph + 104
for t, c in spec['lines']:
    for ln in wrap(t, F(15), W - 48):
        if y > H - 20: break
        d.text((24, y), ln, font=F(15), fill=COL[c]); y += 20
im.save(OUT, quality=82)
print('wrote', OUT, im.size)
