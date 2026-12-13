#!/usr/bin/env python3
"""FIGHT SCREEN SEVENTEEN 12/13/26: the VOTE card's sheet, records/target/FIGHT_SCREEN_SEVENTEEN_ONE_LOOK_12_13.webp.
Every picture is the demo or the fight page on a phone (records/target/fight_screen_seventeen/, the record s1 says how each was taken):
THE POT's fight before and after (upright and sideways), the opening upright before and after, an inside's ceiling before (drawn in code)
and after (its picture), at a strength to judge it and at his 10%, and the ten new ceilings at full strength.
  python3 tools/bohemia_fight_screen_seventeen_the_sheet_12_13_26.py"""
import os
from PIL import Image, ImageDraw, ImageFont

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = os.path.join(R, 'records', 'target', 'fight_screen_seventeen')
OUT = os.path.join(R, 'records', 'target', 'FIGHT_SCREEN_SEVENTEEN_ONE_LOOK_12_13.webp')
KITS = ('justice', 'minigp', 'natmuseum', 'radio', 'railshop', 'shelter', 'speedway', 'storage', 'tvstation', 'watertreat')
WID, BG, INK, DIM = 1170, (16, 14, 12), (232, 222, 196), (150, 140, 118)
font = lambda z: ImageFont.truetype(os.path.join(R, 'slices/fonts/BohemiaROM-Regular.ttf'), z)
rows = []


def title(t, sub=None):
    im = Image.new('RGB', (WID, 66 if sub else 42), BG); d = ImageDraw.Draw(im); d.text((12, 8), t, font=font(24), fill=INK)
    if sub: d.text((12, 40), sub, font=font(14), fill=DIM)
    rows.append(im)


def strip(items, ch):
    """items: (label, file, crop box as fractions or None); each panel the same height"""
    ims = []
    for lab, fn, box in items:
        p = os.path.join(T, fn)
        if not os.path.exists(p): continue
        n = Image.open(p).convert('RGB')
        if box: n = n.crop((int(box[0] * n.width), int(box[1] * n.height), int(box[2] * n.width), int(box[3] * n.height)))
        ims.append((lab, n.resize((max(1, int(n.width * ch / n.height)), ch), Image.LANCZOS)))
    gap = 10; tot = sum(i.width for _, i in ims) + gap * (len(ims) - 1)
    k = min(1.0, WID / max(1, tot)); r = Image.new('RGB', (WID, int(ch * k) + 26), BG); d = ImageDraw.Draw(r); x = 0
    for lab, i in ims:
        i = i.resize((max(1, int(i.width * k)), int(ch * k)), Image.LANCZOS); d.text((x + 4, 4), lab, font=font(14), fill=INK); r.paste(i, (x, 26)); x += i.width + int(gap * k)
    rows.append(r)


title("HIS BOSS: NO WORDS ON THE BOARD", "THE POT on the demo, upright: his tip mid-board, his name on his face, DOWN struck through; now only the tape")
strip((('BEFORE: AT HALF', 'before_pot_u/01_f_his_moment.jpg', None), ('NOW: AT HALF', 'after_pot_u/01_f_his_moment.jpg', None),
       ('BEFORE: HIS FALL', 'before_pot_u/01_g_his_fall.jpg', None), ('BEFORE: HIS CARD, BEFORE THE FIGHT', 'before_pot_u/01_c_his_card.jpg', None)), 560)
title("SIDEWAYS", "before: his name as a lower third at his entrance; now: the tape tears, nothing written")
strip((('BEFORE', 'before_pot_s/01_e_his_entrance.jpg', None), ('NOW', 'after_pot_s/01_e_his_entrance.jpg', None)), 270)
title("THE OPENING, UPRIGHT: A HOUSE TILE YOUR THUMB CAN HIT", "the first road fight while you set your line: a tile 37.5 x 26.5 points before, 43.9 x 31 now; the men 49 then 56")
strip((('BEFORE', 'opening_before_upright.jpg', None), ('NOW', 'opening_after_upright.jpg', None)), 620)
title("A FIGHT INSIDE: THE RADIO STATION'S CEILING", "before, drawn in code (a stand-in); now, its own picture; at 60% to judge it, then at his 10% as you play it")
strip((('BEFORE, 60%', 'ceiling_radio_before_a0.6.jpg', (0, .18, 1, .62)), ('NOW, 60%', 'ceiling_radio_after_a0.6.jpg', (0, .18, 1, .62)),
       ('NOW, AT HIS 10%', 'ceiling_radio_after_a0.1.jpg', (0, .18, 1, .62))), 330)
title("THE TEN NEW CEILINGS AT FULL STRENGTH", "one bay seen from below, five by five, repeating; what is drawn at a tenth over each inside")
cw = (WID - 40) // 5
for half in (KITS[:5], KITS[5:]):
    r = Image.new('RGB', (WID, 26 + int(cw * 455 / 645)), BG); d = ImageDraw.Draw(r); x = 0
    for k in half:
        p = os.path.join(R, 'slices', 'fight_ground', k, '%s_ceiling.webp' % k)
        if os.path.exists(p): r.paste(Image.open(p).convert('RGB').resize((cw, int(cw * 455 / 645)), Image.LANCZOS), (x, 26))
        d.text((x + 4, 4), k.upper(), font=font(14), fill=INK); x += cw + 10
    rows.append(r)
out = Image.new('RGB', (WID, sum(q.height + 8 for q in rows)), BG); y = 0
for q in rows: out.paste(q, (0, y)); y += q.height + 8
out.save(OUT, 'WEBP', quality=78, method=6)
print(OUT, out.size, os.path.getsize(OUT))
