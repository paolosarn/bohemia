#!/usr/bin/env python3
"""THE DOG BREAKS LOOSE, THE CARAVAN PITCHES THE CAMP -- the VOTE card (CAMP SIX, 12/5/26; rules 499(f)(h), 515(b); CAMP FIVE's NEXT).
Lays the shots into one sheet, a row each, and cuts the first picture into records/target/vote_first/:
  1 THE DOG BREAKS LOOSE (the fight page, an upright phone): TOMAS with the Guard Dog on his belt, then down, the dog on his tile
    (tools/bohemia_camp6_the_dog_breaks_loose_probe.js)
  2 THE DOG'S LINE (the crew screen): one tap on the dog in the stash (gates/the_dog_breaks_loose_gate.js P1's proof shot)
  3 THE CARAVAN PITCHES THE CAMP (the demo, after a won fight, MAKE CAMP): the camp's people start where they stood, then at their places
    (gates/the_camp_is_the_caravan_gate.js C5's proof shots)
  4 AT NIGHT (22:00): the carts roll in under the dark, the camp pitched (tools/bohemia_camp6_the_night_setup_probe.js)
  python3 tools/bohemia_camp6_lay_the_card.py LOOSE_BEFORE LOOSE_AFTER DOGLINE PITCHES PITCHED NIGHT_A NIGHT_C
"""
import os, sys
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'records/target/CAMP_SIX_THE_DOG_BREAKS_LOOSE_12_5.webp')
FIRST = os.path.join(ROOT, 'records/target/vote_first/camp6-the-dog-breaks-loose-12-5.webp')
INK, PAPER, RED = (236, 224, 196), (18, 14, 10), (214, 60, 44)


def font(n):
    for f in ['/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf']:
        if os.path.exists(f): return ImageFont.truetype(f, n)
    return ImageFont.load_default()


F, FB = font(18), font(24)


def fit(im, h): return im.resize((round(im.width * h / im.height), h), Image.LANCZOS)


def cell(im, cap, h):
    im = fit(im.convert('RGB'), h); cw = max(im.width, int(ImageDraw.Draw(Image.new('RGB', (1, 1))).textlength(cap, font=F)) + 16)
    c = Image.new('RGB', (cw, h + 32), PAPER); c.paste(im, ((cw - im.width) // 2, 0)); ImageDraw.Draw(c).text((8, h + 7), cap, font=F, fill=INK); return c


def row(label, cells):
    tw = int(ImageDraw.Draw(Image.new('RGB', (1, 1))).textlength(label, font=FB)) + 28
    W = max(tw, sum(c.width for c in cells) + 14 * (len(cells) + 1)); H = max(c.height for c in cells) + 50
    R = Image.new('RGB', (W, H), PAPER); ImageDraw.Draw(R).text((14, 10), label, font=FB, fill=INK); x = 14
    for c in cells: R.paste(c, (x, 46)); x += c.width + 14
    return R


def crop(path, box_frac):
    im = Image.open(path).convert('RGB'); W, H = im.size
    return im.crop((int(box_frac[0] * W), int(box_frac[1] * H), int(box_frac[2] * W), int(box_frac[3] * H)))


def main(a):
    lb, la, dl, pa, pb, na, nc = a
    fight = (0.0, 0.25, 0.72, 0.55)
    rows = [row('1  HE GOES DOWN WITH THE DOG ON HIS BELT: IT BREAKS LOOSE WHERE HE FELL', [cell(crop(lb, fight), 'BEFORE: TOMAS, THE DOG ON HIS BELT', 300), cell(crop(la, fight), 'NOW: TOMAS DOWN, THE DOG ON HIS TILE, ITS TURN NEXT', 300)]),
            row('2  THE CREW SCREEN: ONE TAP ON THE DOG SAYS WHAT IT DOES', [cell(crop(dl, (0.0, 0.765, 1.0, 0.95)), 'BITES 20-35, 50 HITPOINTS, LET GO IN PLAIN WORDS; NO +0', 200)]),
            row('3  AFTER THE FIGHT, MAKE CAMP: THE CAMP\'S PEOPLE START WHERE THEY STOOD', [cell(crop(pa, (0.0, 0.24, 1.0, 0.56)), 'FIRST FRAME: AT THE BACK, WITH THEIR CARTS', 300), cell(crop(pb, (0.0, 0.24, 1.0, 0.56)), 'THEN: AT THEIR PLACES', 300)]),
            row('4  AT NIGHT (22:00): THE CARTS ROLL IN UNDER THE DARK', [cell(crop(na, (0.0, 0.24, 1.0, 0.58)), 'ROLLING IN', 300), cell(crop(nc, (0.0, 0.17, 1.0, 0.58)), 'PITCHED, THE FIRE LIT', 300)])]
    W = max(r.width for r in rows); H = sum(r.height for r in rows)
    S = Image.new('RGB', (W, H), PAPER); y = 0
    for r in rows: S.paste(r, (0, y)); y += r.height
    S.save(OUT, 'WEBP', quality=62, method=6)
    fa = (14, 46, 650, 376); S.crop((fa[0], fa[1], fa[0] + fa[2], fa[1] + fa[3])).save(FIRST, 'WEBP', quality=62, method=6)
    print(OUT, S.size, os.path.getsize(OUT), FIRST, os.path.getsize(FIRST), 'firstAt', list(fa))


if __name__ == '__main__':
    main(sys.argv[1:])
