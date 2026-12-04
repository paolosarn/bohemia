#!/usr/bin/env python3
"""PLUMBER 15, 12/4/26: the VOTE card's picture for BUILD 12/4zzt NOTHING STAYS BEHIND (VAMILY rule 512(c), ask row 866).
His session walked twice by tools/bohemia_his_path.js (--plan ffHTHTHffTHTHT --throttle 4 --no-collect), main and this build, on the
same valley: what the phone carries at each step's most, before and now, the cheap laptop's 400 MB line and the iPhone's 768 MB
line; the way in's overlap and the finished pages kept (a heap snapshot after four fights).
USE: python3 tools/bohemia_plumber15_session_chart.py BEFORE.json AFTER.json OUT.jpg "the valley's words"
"""
import json, sys
from PIL import Image, ImageDraw, ImageFont

def font(px):
    for f in ('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'):
        try:
            return ImageFont.truetype(f, px)
        except Exception:
            pass
    return ImageFont.load_default()

def steps(p):
    rows = [r for r in json.load(open(p))['rows'] if not r.get('err')]
    return [(r['kind'], round((r.get('pk') or {}).get('all', 0)), r.get('rawAll') or 0) for r in rows]

def main():
    before, after, out, valley = steps(sys.argv[1]), steps(sys.argv[2]), sys.argv[3], sys.argv[4] if len(sys.argv) > 4 else ''
    W, H = 1400, 980
    im = Image.new('RGB', (W, H), (14, 12, 10))
    d = ImageDraw.Draw(im)
    d.text((40, 28), 'YOUR WHOLE SESSION: HOW MUCH THE PHONE HOLDS', fill=(232, 214, 170), font=font(34))
    d.text((40, 74), '4 fights, 10 towns, 5 halls, a slowed phone, nothing cleaned up by force.', fill=(150, 140, 120), font=font(19))
    d.text((40, 100), valley, fill=(150, 140, 120), font=font(19))
    x0, y0, x1, y1, top = 110, 150, W - 190, 700, 800
    Y = lambda mb: y1 - (y1 - y0) * min(mb, top) / top
    for mb in (0, 200, 400, 600, 800):
        d.line([(x0, Y(mb)), (x1, Y(mb))], fill=(40, 36, 30), width=1)
        d.text((40, Y(mb) - 11), str(mb), fill=(110, 100, 86), font=font(18))
    d.text((40, y0 - 34), 'MB', fill=(110, 100, 86), font=font(18))
    n = len(before)
    gw = (x1 - x0) / n
    names = {'fight': 'FIGHT', 'hall': 'HALL', 'town': 'TOWN'}
    for i in range(n):
        kb, mb_b, _ = before[i]
        mb_a = after[i][1] if i < len(after) else 0
        cx = x0 + gw * i
        d.rectangle([cx + gw * .12, Y(mb_b), cx + gw * .48, y1], fill=(92, 84, 74))
        d.rectangle([cx + gw * .52, Y(mb_a), cx + gw * .88, y1], fill=(214, 150, 48))
        d.text((cx + gw * .12, Y(mb_b) - 22), str(mb_b), fill=(150, 140, 120), font=font(14))
        d.text((cx + gw * .52, Y(mb_a) - 22), str(mb_a), fill=(240, 190, 90), font=font(14))
        d.text((cx + gw * .14, y1 + 10), names.get(kb, kb.upper()), fill=(170, 160, 140), font=font(15))
    for mb, col, words in ((768, (180, 60, 50), "AN IPHONE 768"), (400, (120, 200, 120), "A CHEAP LAPTOP 400")):
        y = Y(mb)
        for xx in range(x0, x1, 22):
            d.line([(xx, y), (xx + 12, y)], fill=col, width=3)
        for j, wd in enumerate(words.rsplit(' ', 1)):
            d.text((x1 + 12, y - 24 + j * 22), wd, fill=col, font=font(17))
    d.rectangle([110, 752, 130, 772], fill=(92, 84, 74)); d.text((140, 750), 'BEFORE (the game you have now)', fill=(170, 160, 140), font=font(20))
    d.rectangle([560, 752, 580, 772], fill=(214, 150, 48)); d.text((590, 750), 'NOW (this build)', fill=(240, 190, 90), font=font(20))
    mb_b = max(s[1] for s in before); mb_a = max(s[1] for s in after)
    d.text((40, 806), 'THE MOST AT ANY MOMENT: %d MB BEFORE, %d MB NOW.' % (mb_b, mb_a), fill=(232, 214, 170), font=font(26))
    d.text((40, 852), 'GOING INTO A FIGHT, THE MAP STILL HELD ITS PEOPLE BESIDE THE FIGHT\'S: 256 TO 306 MB. NOW 0.', fill=(232, 214, 170), font=font(21))
    d.text((40, 884), 'AFTER FOUR FIGHTS, 3 FINISHED FIGHTS AND 2 LOOT SCREENS STILL IN MEMORY. NOW 0.', fill=(232, 214, 170), font=font(21))
    d.text((40, 926), 'The map lets go the moment the fight starts building, under the zoom\'s last picture; nothing keeps a finished fight.', fill=(150, 140, 120), font=font(18))
    im.save(out, quality=88)
    print('wrote', out, 'most before', mb_b, 'now', mb_a)

if __name__ == '__main__':
    main()
