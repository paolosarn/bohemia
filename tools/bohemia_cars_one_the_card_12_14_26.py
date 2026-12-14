#!/usr/bin/env python3
"""CARS ONE: THE VOTE CARD'S PICTURE (12/14/26, ask row 1173; rule 580: the new car's look is his choice).

One picture, top to bottom: the lot where he zoomed (his own shot of the 2-D car, the same lot in the game before, the same lot now);
the five kit cars before and after; the fight's own dead cars (the box car before, the real car after); the garage's cars; and the game
as he holds it after (his phone upright, his phone sideways, his laptop, the lot and a road fight).
    python3 tools/bohemia_cars_one_the_card_12_14_26.py <eyes_dir> [out.webp]
<eyes_dir> holds new/lot, new/fight, old/lot, old/fight from tools/bohemia_coordinator_late_save_eyes.js (his late save).
"""
import os, sys
from PIL import Image

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EYES = sys.argv[1]
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(R, 'records/target/cars_one/CARS_ONE_THE_REAL_CAR.webp')
BG, PANEL, GAP = (34, 31, 28, 255), (96, 88, 74, 255), 16
W = 1600


def im(p): return Image.open(p).convert('RGBA')


def on_panel(a, k=2):
    b = Image.new('RGBA', a.size, PANEL); b.alpha_composite(a)
    return b.resize((a.width * k, a.height * k), Image.NEAREST) if k != 1 else b


def fit(a, w=None, h=None):
    k = min((w or 1e9) / a.width, (h or 1e9) / a.height)
    return a.resize((max(1, int(a.width * k)), max(1, int(a.height * k))), Image.LANCZOS)


def row(pics, w=W):
    """pictures side by side, scaled together to fill the width"""
    tot = sum(p.width for p in pics) + GAP * (len(pics) - 1)
    k = min(1.0, (w - 2 * GAP) / tot)
    pics = [p.resize((max(1, int(p.width * k)), max(1, int(p.height * k))), Image.NEAREST if k == 1.0 else Image.LANCZOS) for p in pics]
    h = max(p.height for p in pics)
    r = Image.new('RGBA', (w, h + 2 * GAP), BG); x = GAP
    for p in pics: r.alpha_composite(p, (x, GAP + h - p.height)); x += p.width + GAP
    return r


rows = []
# 1. the lot: his shot, the game before, the game now (the laptop's lot, cropped round the car)
his = im(os.environ.get('CARS_HIS') or os.path.join(R, 'records/paolo_screens/PAOLO_THE_2D_COVER_CAR_12_14_26.png'))
crop = (930, 470, 1400, 840)
old_lot = os.path.join(EYES, 'old/lot/widescreen_1_lot.png')
new_lot = os.path.join(EYES, 'new/lot/widescreen_1_lot.png')
lot = [fit(his, h=520)]
if os.path.exists(old_lot): lot.append(fit(im(old_lot).crop(crop), h=520))
lot.append(fit(im(new_lot).crop(crop), h=520))
rows.append(row(lot))
# 2. the five kit cars: before above, after below
KIT = ['cover_car_burned', 'cover_car_lane', 'cover_car_kerb', 'cover_car_drive', 'cover_car_suv']
rows.append(row([on_panel(im(os.path.join(R, 'records/target/cars_one/orig/kit_cover', k + '.webp'))) for k in KIT]))
rows.append(row([on_panel(im(os.path.join(R, 'slices/fight_ground/kit_cover', k + '.webp'))) for k in KIT]))
# 3. the fight's own dead cars: the box car before, the real car after
FG = ['cover_car_lane.webp', 'cover_car_kerb.webp', 'street_board/kit/sb_patrol_S.webp', 'street_board/kit/sb_wreck_E.webp']
rows.append(row([on_panel(im(os.path.join(R, 'records/target/cars_one/orig', f))) for f in FG]))
rows.append(row([on_panel(im(os.path.join(R, 'slices/fight_ground', f))) for f in FG]))
# 4. the garage
GA = ['garage_cars_a', 'garage_cars_b', 'garage_cars_c']
rows.append(row([on_panel(im(os.path.join(R, 'records/target/cars_one/orig/garage_cars', g + '.webp')), 1) for g in GA] +
                [on_panel(im(os.path.join(R, 'slices/fight_ground/garage_cars', g + '.webp')), 1) for g in GA]))
# 5. the game as he holds it: the lot upright, sideways, on the laptop; the road fight on the laptop with a close look at its cars
ga = [fit(im(os.path.join(EYES, 'new/lot/phone_portrait_1_lot.png')), h=720),
      fit(im(os.path.join(EYES, 'new/lot/phone_landscape_1_lot.png')), h=360),
      fit(im(new_lot), h=360)]
rows.append(row(ga))
nf = os.path.join(EYES, 'new/fight/widescreen_1_fight.png')
of = os.path.join(EYES, 'old/fight/widescreen_1_fight.png')
FC = (610, 560, 790, 660)   # round the dead car under the deck, left of the middle
fr = [fit(im(nf), h=420)]
if os.path.exists(of): fr.insert(0, im(of).crop(FC).resize((720, 400), Image.NEAREST))
fr.append(im(nf).crop(FC).resize((720, 400), Image.NEAREST))
rows.append(row(fr))
H = sum(r.height for r in rows)
card = Image.new('RGBA', (W, H), BG); y = 0
for r in rows: card.alpha_composite(r, (0, y)); y += r.height
os.makedirs(os.path.dirname(OUT), exist_ok=True)
card.convert('RGB').save(OUT, quality=84, method=6)
print('card', OUT, card.size, round(os.path.getsize(OUT) / 1024), 'KB')
