#!/usr/bin/env python3
"""THE CHAMPIONS' MARKS: the VOTE cards (CHARACTER 5, 11/28/26; CHARACTER 4's NEXT: the House's and the keepers' champions a bigger mark). A card per champion in CARDS.

One of his men (enemy_house_shield_0), the champion BEFORE (main's stills and fight sheet out of git at BEFORE) and NOW (the cape cut
from a casino showroom's gold stage curtain, over the tabard; tools/bohemia_character_four_the_champions.py), every turn at twice the
fight's size, then the fight's own frames at one to one on the ground's colour. Helpers are the knee card's (one place).

    python3 tools/bohemia_character_five_the_champion_marks_card.py [house]
"""
import json, os, sys
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
import bohemia_character_five_the_powered_knee_card as K   # noqa: E402

D = os.path.join(ROOT, 'records/target/character/the_champions')
STILL = 'records/character/enemies_nine_street/%s/rig_%s.png'
CARDS = {
    'house': dict(champ='enemy_champion_house_0', man='enemy_house_shield_0', before='09e8c170b',
                  out='CHARACTER_FIVE_THE_HOUSE_CHAMPION_CAPE.webp', first='character5-the-house-champion-cape-11-28.webp',
                  title='THE HOUSE\'S CHAMPION: A CAPE YOU SEE FROM ACROSS THE BOARD',
                  lines=('His gold was a thin edge on his shoulders, so he looked like one of his men. Now a cape',
                         'cut from a casino showroom\'s gold stage curtain hangs over his tabard to below the knee.')),
}


def card(which):
    S = CARDS[which]; CHAMP, MAN, BEFORE = S['champ'], S['man'], S['before']
    FIRST = os.path.join(ROOT, 'records/target/vote_first', S['first'])
    W = 1000
    BG, INK, DIM, GROUND = (24, 21, 18), (226, 214, 190), (150, 138, 116), (74, 66, 54)
    rows = [('ONE OF HIS MEN', [K.git_image(STILL % (MAN, t), BEFORE) for t in K.TURNS]),
            ('THE CHAMPION BEFORE', [K.git_image(STILL % (CHAMP, t), BEFORE) for t in K.TURNS]),
            ('THE CHAMPION NOW', [Image.open(os.path.join(ROOT, STILL % (CHAMP, t))).convert('RGBA') for t in K.TURNS])]
    idx = json.load(open(os.path.join(ROOT, 'slices/fight_rig/fight_rig.json')))
    wants = [('stand', 'S'), ('walk@2', 'SE'), ('aim@1', 'NE'), ('stand', 'N'), ('walk@4', 'NW')]
    sheets = [(MAN, K.git_image('slices/fight_rig/%s.webp' % MAN, BEFORE)), (CHAMP, K.git_image('slices/fight_rig/%s.webp' % CHAMP, BEFORE)),
              (CHAMP, Image.open(os.path.join(ROOT, 'slices/fight_rig/%s.webp' % CHAMP)).convert('RGBA'))]
    H = 110 + 3 * 270 + 250
    c = Image.new('RGB', (W, H), BG); g = ImageDraw.Draw(c)
    g.text((20, 16), S['title'], font=K.font(24, True), fill=INK)
    for i, line in enumerate(S['lines']): g.text((20, 54 + 22 * i), line, font=K.font(17), fill=DIM)
    y = 110
    for name, row in rows:
        g.text((20, y), '%s, EVERY TURN, TWICE THE FIGHT\'S SIZE' % name, font=K.font(16, True), fill=DIM)
        x = 20
        for im in row:
            bb = im.getbbox(); im = im.crop(bb) if bb else im
            big = im.resize((im.size[0] * 2, im.size[1] * 2), Image.NEAREST)
            c.paste(big, (x, y + 24 + 238 - big.size[1]), big); x += 122
        y += 270
    g.text((20, y + 4), 'IN THE FIGHT, ONE TO ONE (stand, walk, aim, his back, walk): his man | before | now', font=K.font(16, True), fill=DIM)
    g.rectangle((20, y + 30, W - 20, y + 30 + 200), fill=GROUND)
    x = 34
    for tag, sh in sheets:
        for im in K.fight_cells(sh, idx, wants, tag):
            bb = im.getbbox(); im = im.crop(bb) if bb else im
            c.paste(im, (x, y + 30 + 180 - im.size[1]), im); x += im.size[0] + 12
        x += 40
    out = os.path.join(D, S['out'])
    c.save(out, 'WEBP', quality=90)
    os.makedirs(os.path.dirname(FIRST), exist_ok=True)
    c.crop((0, 0, W, 650)).resize((480, 312), Image.LANCZOS).save(FIRST, 'WEBP', quality=86)
    print('card', which, c.size, os.path.getsize(out) // 1024, 'KB')


if __name__ == '__main__':
    for w in (sys.argv[1:] or CARDS): card(w)
