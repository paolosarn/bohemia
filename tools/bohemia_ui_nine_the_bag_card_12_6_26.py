#!/usr/bin/env python3
"""UI NINE 12/6/26: THE BAG IN HIS GAME, the VOTE card (VAMILY rule 519).

Three phone pictures, side by side, each the demo upright at 390 x 844 as he holds it, shot by the walks named in
records/BOHEMIA_UI_NINE_THE_BAG_IN_HIS_GAME_12_6_26.md (his own game: a new game, the kennel's dog, the fights, a level,
a full stash):
  BEFORE  the BAG side with a full stash on main's fitter: his numbers over his body, the stash four across
  NOW     the same save on the new fitter: his numbers under him, the stash eight across above the phone
  THE DOG the kennel's buy opening the crew screen on the man who has it, BELT (DOG) lit
Run: python3 tools/bohemia_ui_nine_the_bag_card_12_6_26.py BEFORE.png NOW.png DOG.png
"""
import os
import sys

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'records', 'target', 'UI_NINE_THE_BAG_IN_HIS_GAME_12_6.webp')
WORDS = ['BEFORE: HIS NUMBERS ON HIM', 'NOW: UNDER HIM, 8 ACROSS', 'THE DOG: OPENS ON HIM']   # draft:true


def main():
    shots = sys.argv[1:4]
    ims = [Image.open(p).convert('RGB') for p in shots]
    w, h = ims[0].size
    cap = 64
    sheet = Image.new('RGB', (w * 3 + 16, h + cap), (18, 14, 10))
    d = ImageDraw.Draw(sheet)
    font = ImageFont.load_default(size=22)
    for i, im in enumerate(ims):
        x = i * (w + 8)
        sheet.paste(im.resize((w, h)), (x, cap))
        col = (230, 96, 70) if i == 0 else (143, 209, 106)
        d.rectangle([x, 0, x + w - 1, cap - 6], fill=(28, 22, 16))
        d.text((x + 10, 18), WORDS[i], fill=col, font=font)
    sheet.save(OUT, 'WEBP', quality=88)
    print(OUT, sheet.size)


if __name__ == '__main__':
    main()
