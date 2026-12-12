#!/usr/bin/env python3
"""HOME BASE 10, 12/12/26 (VAMILY rule 611): the VOTE card for YOUR PLACE GROWS, from the gate's own pictures
(gates/home_base_ten_a_place_worth_going_home_to_gate.js --shots, records/target/home_base/hb10_*.png, the demo on a phone held upright):
BEFORE, the people as his phone drew them (the canvas filter Safari ignores); NOW by night (infrared, the hoard at the gate); NOW by day
(the sun's footage, the ranks' lamps and pennant); the shed's sheet (MAKE IT THE STOREHOUSE, DROP IT OFF, TAKE).
python3 tools/bohemia_home_base_ten_card_12_12_26.py"""
import os
from PIL import Image, ImageDraw, ImageFont
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S = os.path.join(R, 'records/target/home_base')
def font(n):
    for f in ('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'):
        if os.path.exists(f): return ImageFont.truetype(f, n)
    return ImageFont.load_default()
O = lambda f: Image.open(os.path.join(S, f)).convert('RGB')
before, now = O('hb10_night_as_his_phone_drew_it_before_phone_portrait.png'), O('hb10_night_hoard_phone_portrait.png')
w, h = before.size
# panel one: the same men, before and now, twice as big (where they stand, the middle of the block)
z1 = before.crop((60, 400, 255, 510)).resize((390, 220), Image.NEAREST); z2 = now.crop((60, 400, 255, 510)).resize((390, 220), Image.NEAREST)
p1 = Image.new('RGB', (w, h), (14, 13, 11)); d1 = ImageDraw.Draw(p1); d1.text((8, 20), 'ON HIS PHONE BEFORE', font=font(14), fill=(232, 160, 120)); p1.paste(z1, (0, 46))
d1.text((8, 300), 'NOW (THE SAME MEN)', font=font(14), fill=(170, 230, 170)); p1.paste(z2, (0, 326))
d1.text((8, 580), 'The tint was a browser filter', font=font(13), fill=(232, 222, 200)); d1.text((8, 600), 'iPhone Safari ignores. Now it is', font=font(13), fill=(232, 222, 200)); d1.text((8, 620), 'done in the pixels, day and night.', font=font(13), fill=(232, 222, 200))
P = [(p1, 'THE PEOPLE: NIGHT VISION AT NIGHT'), (O('hb10_night_ranks_phone_portrait.png'), 'NIGHT: RANKS, LAMPS, THE HOARD'),
     (O('hb10_day_ranks_phone_portrait.png'), 'DAY: THE SUN, RANK II AND III'), (O('hb10_day_shed_sheet_phone_portrait.png'), 'THE SHED: RANK UP, DROP IT OFF')]
gap = 14; top = 46
card = Image.new('RGB', (len(P) * w + (len(P) + 1) * gap, h + top + gap), (14, 13, 11)); d = ImageDraw.Draw(card)
for i, (im, cap) in enumerate(P):
    x = gap + i * (w + gap); card.paste(im, (x, top)); d.text((x, 14), cap, font=font(13), fill=(232, 222, 200))
out = os.path.join(R, 'records/target/HOME_BASE_TEN_YOUR_PLACE_GROWS_12_12.webp')
card.save(out, 'WEBP', quality=80); print(out, card.size, os.path.getsize(out))
