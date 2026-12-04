#!/usr/bin/env python3
"""THE DOG FOR SALE, AT REST BY THE FIRE -- the VOTE card (CAMP FIVE, 12/4/26; rule 499(f)(h), CAMP FOUR's NEXT (1) to (4)).
Lays the shots the gates take on the demo and the bare town screen into one sheet, a row each:
  1 THE STALL OF A FORT WITH A WATCH: the Guard Dog for sale (the demo, the Cartel, a fortified outpost beside it), and his crew screen
    with the dog on YOU's ACCESSORY slot (gates/the_dog_for_sale_gate.js A3's proof shot)
  2 BY THE FIRE: before (the fight's fall frame, flat on its side: a dead dog) and now (lying, head up; asleep, head down), at the rig's
    own pixels times four; then the camp by day and by night on the demo (gates/the_dog_by_the_fire_gate.js with BOHEMIA_SHOT_DIR)
  3 THE NIGHT WATCH: before (main: half off the left edge of an upright phone) and now (whole on the glass)
and cuts the first picture (the stall's dog line and the dog asleep) into records/target/vote_first/.
  python3 tools/bohemia_camp5_lay_the_card.py STALL.png CREW.png DAY.png NIGHT.png WATCH_BEFORE.png WATCH_NOW.png
"""
import os, sys
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'records/target/CAMP_FIVE_THE_DOG_FOR_SALE_12_4.webp')
FIRST = os.path.join(ROOT, 'records/target/vote_first/camp5-the-dog-for-sale-12-4.webp')
INK, PAPER, RED, DIM = (236, 224, 196), (18, 14, 10), (214, 60, 44), (150, 138, 112)


def font(n):
    for f in ['/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf']:
        if os.path.exists(f): return ImageFont.truetype(f, n)
    return ImageFont.load_default()


F, FB = font(20), font(28)


def fit(im, h):
    return im.resize((round(im.width * h / im.height), h), Image.LANCZOS)


def cell(im, cap, h, red=False):
    im = fit(im.convert('RGB'), h); cw = max(im.width, int(ImageDraw.Draw(Image.new('RGB', (1, 1))).textlength(cap, font=F)) + 16)
    c = Image.new('RGB', (cw, h + 36), PAPER); c.paste(im, ((cw - im.width) // 2, 0))
    ImageDraw.Draw(c).text((8, h + 8), cap, font=F, fill=RED if red else INK); return c


def row(label, cells):
    tw = int(ImageDraw.Draw(Image.new('RGB', (1, 1))).textlength(label, font=FB)) + 28
    W = max(tw, sum(c.width for c in cells) + 14 * (len(cells) + 1)); H = max(c.height for c in cells) + 56
    R = Image.new('RGB', (W, H), PAPER); ImageDraw.Draw(R).text((14, 12), label, font=FB, fill=INK); x = 14
    for c in cells: R.paste(c, (x, 52)); x += c.width + 14
    return R


def frames():
    """the dog by the fire, before and now: the rig's own W-row frames on the camp's ground colour, times four"""
    import json
    rig = json.load(open(os.path.join(ROOT, 'slices/fight_rig/fight_rig.json'))); L = rig['looks']['beast_feral_dog_shepherd']
    rest = json.load(open(os.path.join(ROOT, 'slices/camp_dog/camp_dog.json'))); R = rest['looks']['beast_feral_dog_shepherd']
    fsh = Image.open(os.path.join(ROOT, 'slices/fight_rig', L['file'])).convert('RGBA'); rsh = Image.open(os.path.join(ROOT, 'slices/camp_dog', R['file'])).convert('RGBA')
    rowF, rowR = rig['dirs'].index('W'), rest['dirs'].index('W')
    def one(sh, w, h, col, r):
        fr = sh.crop((col * w, r * h, (col + 1) * w, (r + 1) * h)); bg = Image.new('RGBA', fr.size, (122, 104, 82, 255)); bg.alpha_composite(fr)
        return bg.convert('RGB').resize((fr.width * 4, fr.height * 4), Image.NEAREST)
    fall = L['clips']['fall']; mid = fall[(len(fall) - 1) // 2]
    return [cell(one(fsh, L['w'], L['h'], mid, rowF), 'BEFORE: THE FALL FRAME', 300, True),
            cell(one(rsh, R['w'], R['h'], R['clips']['lie'][0], rowR), 'NOW, BY DAY: HEAD UP', 300),
            cell(one(rsh, R['w'], R['h'], R['clips']['rest'][0], rowR), 'NOW, AT NIGHT: ASLEEP', 300)]


def main():
    stall, crew, day, night, wb, wn = [Image.open(p) for p in sys.argv[1:7]]
    W0 = stall.width; s = W0 / 390.0
    stall_c = stall.crop((0, int(1500 / 2000 * stall.height) - int(120 * s), W0, int(1700 / 2000 * stall.height)))
    crew_c = crew.crop((0, 0, crew.width, int(crew.height * 0.55)))
    def around(im, frac_x, frac_y, wf=0.6, hf=0.22):
        W, H = im.size; cx, cy = int(W * frac_x), int(H * frac_y); w, h = int(W * wf), int(H * hf)
        x0 = max(0, min(W - w, cx - w // 2)); y0 = max(0, min(H - h, cy - h // 2)); return im.crop((x0, y0, x0 + w, y0 + h))
    r1 = row('A FORT WITH A WATCH SELLS THE DOG; IT GOES ON A BELT', [cell(stall_c, 'THE CARTEL\'S STALL: 56 BATTERIES', 340), cell(crew_c, 'CREW: YOU, ACCESSORY', 340)])
    r2 = row('THE DOG BY THE FIRE: AT REST, NOT DEAD', frames() + [cell(around(day, 156 / 390, 255 / 844), 'THE CAMP BY DAY', 300), cell(around(night, 225 / 390, 270 / 844), 'THE CAMP AT NIGHT', 300)])
    r3 = row('THE NIGHT WATCH, UPRIGHT', [cell(around(wb, 0.3, 0.32, 0.6, 0.3), 'BEFORE: HALF OFF', 300, True), cell(around(wn, 0.3, 0.32, 0.6, 0.3), 'NOW: ON THE GLASS', 300)])
    rows = [r1, r2, r3]
    S = Image.new('RGB', (max(r.width for r in rows), sum(r.height for r in rows)), PAPER); y = 0; at = []
    for r in rows: S.paste(r, (0, y)); at.append(y); y += r.height
    S.save(OUT, 'WEBP', quality=84, method=6)
    fx, fy, fw, fh = 14, at[0] + 52, 650, 376   # the stall's cell: the dog line, its picture, its price
    os.makedirs(os.path.dirname(FIRST), exist_ok=True)
    S.crop((fx, fy, fx + fw, fy + fh)).save(FIRST, 'WEBP', quality=86, method=6)
    print(OUT, S.size, 'first', [fx, fy, fw, fh], os.path.getsize(OUT))


if __name__ == '__main__':
    main()
