#!/usr/bin/env python3
"""UI NINE 12/6/26: THE SELL SAYS WHAT IT MAKES, the VOTE card (VAMILY rule 528).

Three rows, each the stall's TRADE GOODS on his phone upright, at three times the phone's points (the size his own screenshot is):
  BEFORE  his own screenshot (records/paolo_screens/BOHEMIA_PAOLO_TRADE_GOODS_SELL_IN_GREEN_AT_A_LOSS_12_6_26.jpg): +52 in green on
          pharmacy stock he paid about 75 for
  NOW     his case on the new box (gates/the_sell_says_what_it_makes_gate.js P1: Mob's stall, paid 75): what it makes, red
  A REAL BUCK  the same good paid well under Mob's price (P2): green
The two NOW pictures are the gate's own proof shots (os.tmpdir()/bohemia_proof_shots, or records/target with --shoot).
Run: python3 tools/bohemia_ui_nine_the_sell_card_12_6_26.py [shots dir]
"""
import os
import sys
import tempfile

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'records', 'target', 'UI_NINE_THE_SELL_SAYS_WHAT_IT_MAKES_12_6.webp')
SHOTS = sys.argv[1] if len(sys.argv) > 1 else os.path.join(tempfile.gettempdir(), 'bohemia_proof_shots')
ROWS = [('BEFORE (YOUR SCREENSHOT): +52 GREEN, A LOSS OF 23', os.path.join(ROOT, 'records/paolo_screens/BOHEMIA_PAOLO_TRADE_GOODS_SELL_IN_GREEN_AT_A_LOSS_12_6_26.jpg'), (230, 96, 70)),
        ('NOW, PAID 75: WHAT IT MAKES, RED', os.path.join(SHOTS, 'UI_NINE_SELL_HIS_CASE_12_6.png'), (230, 96, 70)),
        ('NOW, PAID 30: A REAL BUCK, GREEN', os.path.join(SHOTS, 'UI_NINE_SELL_A_REAL_BUCK_12_6.png'), (143, 209, 106))]   # draft:true
W, CAP = 1170, 70


def main():
    ims = []
    for word, p, col in ROWS:
        im = Image.open(p).convert('RGB')
        h = round(im.height * W / im.width)
        ims.append((word, im.resize((W, h), Image.NEAREST), col))
    H = sum(CAP + im.height for _, im, _ in ims) + 8 * (len(ims) - 1)
    sheet = Image.new('RGB', (W, H), (18, 14, 10))
    d = ImageDraw.Draw(sheet)
    font = ImageFont.load_default(size=34)
    y = 0
    for word, im, col in ims:
        d.rectangle([0, y, W - 1, y + CAP - 6], fill=(28, 22, 16))
        d.text((16, y + 14), word, fill=col, font=font)
        sheet.paste(im, (0, y + CAP))
        y += CAP + im.height + 8
    sheet.save(OUT, 'WEBP', quality=88)
    print(OUT, sheet.size)


if __name__ == '__main__':
    main()
