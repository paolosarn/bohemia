#!/usr/bin/env python3
"""PERKS EIGHT: THE PUNCH's VOTE card picture (12/6/26; VAMILY rule 531(c)-(e), rule 565(d): a real picture from the live build
at a phone's size and a laptop's). It lays out pictures tools/bohemia_perks8_the_punch_in_play.js took in his game (the alpha's own
door, the Mob's town): on the phone his row, his sheet, one tap, two taps, the crew screen with the point back; on the laptop his sheet with the trade. Nothing is drawn.
  python3 tools/bohemia_perks8_the_punch_card.py <phone_walk_dir> <laptop_walk_dir> <out.webp>"""
import sys, os, glob
from PIL import Image, ImageDraw, ImageFont

def pick(d, key):
    m = sorted(glob.glob(os.path.join(d, '*' + key + '*.png')))
    return Image.open(m[-1]).convert('RGB') if m else None

def main():
    ph, lp, out = sys.argv[1], sys.argv[2], sys.argv[3]
    phone = [pick(ph, k) for k in ('0_his_row', '1_the_man', '2_one_tap', '3_the_second', '4_the_crew')]
    lap = pick(lp, '2_one_tap') or pick(lp, '1_the_man')
    phone = [p for p in phone if p is not None]
    W = 300                                         # one phone at 300 wide (his 390 at 2x, scaled)
    ps = [p.resize((W, int(p.height * W / p.width)), Image.LANCZOS) for p in phone]
    ph_h = max(p.height for p in ps) if ps else 0
    lw = W * len(ps) + 16 * (len(ps) - 1)
    lap_s = lap.resize((lw, int(lap.height * lw / lap.width)), Image.LANCZOS) if lap else None
    H = 40 + ph_h + (24 + 30 + lap_s.height if lap_s else 0) + 20
    img = Image.new('RGB', (lw + 40, H), (18, 14, 10))
    d = ImageDraw.Draw(img)
    try:
        f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf', 15)
    except Exception:
        f = ImageFont.load_default()
    labels = ['HIS ROW IN THE YARD', 'TAP HIM: HIS SHEET', 'TAP A PERK: THE PRICE', 'TAP AGAIN: IT IS GONE', 'CREW: THE POINT IS BACK']
    x = 20
    for i, p in enumerate(ps):
        d.text((x, 12), labels[i] if i < len(labels) else '', fill=(217, 168, 90), font=f)
        img.paste(p, (x, 40))
        x += W + 16
    if lap_s:
        y = 40 + ph_h + 24
        d.text((20, y), 'THE CHEAP LAPTOP (1366 x 768): THE SAME SHEET, THE TRADE', fill=(217, 168, 90), font=f)
        img.paste(lap_s, (20, y + 30))
    os.makedirs(os.path.dirname(out), exist_ok=True)
    img.save(out, 'WEBP', quality=80, method=6)
    print(out, img.size, os.path.getsize(out))

if __name__ == '__main__':
    main()
