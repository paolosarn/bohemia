#!/usr/bin/env python3
"""THE CHAMPIONS: the VOTE card (CHARACTER 4, 11/27/26, rule 493(c)). Each band's champion beside three of his own men, drawn
from the fight's own sheets (slices/fight_rig: the frame the fight draws, his first facing), at the fight's size and at three
times it, and his face as his card shows it (the face strip the pack wrote). Reads the sheets
tools/bohemia_character_four_the_champions.py pack wrote. Writes CHARACTER_FOUR_THE_CHAMPIONS.webp and the tab's first picture."""
import json, os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = os.path.join(ROOT, 'records/target/character/the_champions')
FR = os.path.join(ROOT, 'slices/fight_rig')
FIRST = os.path.join(ROOT, 'records/target/vote_first/character4-the-champions-11-27.webp')
BANDS = [
    ('THE ROAD CREW', 'the one in the long black coat and the black hat with the orange band',
     ['person_anarchists_0', 'person_cartel_0', 'person_homeless_1'], ['enemy_champion_road_0', 'enemy_champion_road_1']),
    ('THE KIDS', 'a black oversize coat over the pale kids, the runners\' green at his neck, his face shows',
     ['enemy_runner_0', 'enemy_runner_3', 'enemy_runner_5'], ['enemy_champion_kids_0', 'enemy_champion_kids_1']),
    ('THE HEAVIES', 'black leather under the frame, rust plate, a welder\'s mask down',
     ['enemy_heavy_0', 'enemy_heavy_1', 'enemy_heavy_3'], ['enemy_champion_heavy_0', 'enemy_champion_heavy_1']),
]


def font(sz, bold=False):
    p = '/usr/share/fonts/truetype/dejavu/DejaVuSansMono%s.ttf' % ('-Bold' if bold else '')
    return ImageFont.truetype(p, sz) if os.path.exists(p) else ImageFont.load_default()


def frame(I, look, row=0):
    """the fight's own Stand frame of a look (row 0 is his first facing, S; row 1 SE), cropped to its pixels"""
    e = I['looks'][look]; s = Image.open(os.path.join(FR, e['file'])).convert('RGBA')
    c = s.crop((0, row * e['h'], e['w'], (row + 1) * e['h'])); return c.crop(c.getbbox())


def face(I, look):
    F = I['faces']; S = F['size']
    for strip in [dict(file=F['file'], order=F['order'])] + list(F.get('more', [])):
        if look in strip['order']:
            k = strip['order'].index(look); im = Image.open(os.path.join(FR, strip['file'])).convert('RGBA')
            return im.crop((k * S, 0, (k + 1) * S, S))
    return None


def card():
    I = json.load(open(os.path.join(FR, 'fight_rig.json')))
    W = 1000
    BG, INK, DIM, GROUND, GOLD = (24, 21, 18), (226, 214, 190), (150, 138, 116), (118, 106, 88), (224, 160, 64)
    band_h = 34 + 140 + 380
    H = 130 + band_h * len(BANDS) + 20
    c = Image.new('RGB', (W, H), BG); g = ImageDraw.Draw(c)
    g.text((20, 16), 'THE CHAMPIONS: THE BOSS OF HIS BAND', font=font(32, True), fill=INK)
    g.text((20, 60), 'Each band\'s named man beside three of his own, the way the fight draws them:', font=font(17), fill=DIM)
    g.text((20, 84), 'one to one on the ground, then three times, and his face as his card shows it.', font=font(17), fill=DIM)
    y = 124
    for name, line, band, champs in BANDS:
        g.text((20, y), name + ':', font=font(19, True), fill=GOLD); g.text((20 + 16 * len(name) + 16, y + 2), line, font=font(15), fill=INK)
        y += 30
        # one to one: his three men, then the two champions, on the ground's colour
        g.rectangle((20, y, W - 20, y + 132), fill=GROUND)
        x = 40
        for k, lk in enumerate(band + champs):
            im = frame(I, lk); c.paste(im, (x, y + 126 - im.size[1]), im); x += im.size[0] + (60 if k == len(band) - 1 else 26)
        g.text((x + 10, y + 52), '<- his men | the champions', font=font(14), fill=(40, 34, 28))
        y += 142
        # three times: one of his men, the two champions (south and south-east), their faces
        g.rectangle((20, y, W - 20, y + 370), fill=GROUND)
        x = 34
        for lk, row in ((band[0], 0), (champs[0], 0), (champs[1], 0), (champs[1], 1)):
            im = frame(I, lk, row); big = im.resize((im.size[0] * 3, im.size[1] * 3), Image.NEAREST)
            c.paste(big, (x, y + 362 - big.size[1]), big); x += big.size[0] + (40 if lk == band[0] else 14)
        fx = W - 20 - 128 - 10
        for k, lk in enumerate(champs):
            f = face(I, lk)
            if f: c.paste(f, (fx, y + 14 + k * 176), f)
            g.text((fx, y + 146 + k * 176), 'HIS CARD', font=font(12, True), fill=(40, 34, 28))
        y += 380
    os.makedirs(D, exist_ok=True)
    out = os.path.join(D, 'CHARACTER_FOUR_THE_CHAMPIONS.webp')
    c.save(out, 'WEBP', quality=90)
    os.makedirs(os.path.dirname(FIRST), exist_ok=True)
    c.crop((0, 0, W, 124 + 30 + 142)).resize((480, int(296 * 480 / W)), Image.LANCZOS).save(FIRST, 'WEBP', quality=86)
    print('card', c.size, os.path.getsize(out) // 1024, 'KB')


BANDS_FIRST = os.path.join(ROOT, 'records/target/vote_first/character4-every-champion-dressed-11-28.webp')


def card_bands(before, after):
    """EVERY CHAMPION DRESSED (11/28): three road-crew bands the fight dealt (the same seed before and now, its champion rolled off an
    ordinary man), the whole band in the fight's own frames, before (his kind's clothes) and now (the road crew's champion's)"""
    I = json.load(open(os.path.join(FR, 'fight_rig.json')))
    B, A = json.load(open(before)), json.load(open(after))
    W = 1000; BG, INK, DIM, GROUND, GOLD = (24, 21, 18), (226, 214, 190), (150, 138, 116), (118, 106, 88), (224, 160, 64)
    rows = list(zip(B, A))[:3]
    H = 120 + len(rows) * (2 * 150 + 44) + 10
    c = Image.new('RGB', (W, H), BG); g = ImageDraw.Draw(c)
    g.text((20, 16), 'EVERY CHAMPION IN HIS OWN CLOTHES', font=font(30, True), fill=INK)
    g.text((20, 58), 'A champion is rolled off any man of the band. Before, only a rolled leader got the champion\'s', font=font(16), fill=DIM)
    g.text((20, 80), 'clothes; now the thug, the raider, the marksman rolled wears them too. The band the fight dealt:', font=font(16), fill=DIM)
    y = 116
    for b, a in rows:
        g.text((20, y), '%s, a %s rolled champion:' % (a['name'], a['champ'].replace('brigand_', '').replace('_', ' ')), font=font(17, True), fill=GOLD); y += 26
        for tag, band, champ in (('BEFORE', b['band'], b['look']), ('NOW', a['band'], a['look'])):
            g.rectangle((20, y, W - 20, y + 140), fill=GROUND); g.text((28, y + 6), tag, font=font(13, True), fill=(40, 34, 28))
            x = 90; done = False
            for lk in band:
                im = frame(I, lk)
                if lk == champ and not done:
                    g.rectangle((x - 3, y + 4, x + im.size[0] + 3, y + 136), outline=GOLD, width=2); done = True
                c.paste(im, (x, y + 132 - im.size[1]), im); x += im.size[0] + 4
            y += 148
        y += 14
    c.save(os.path.join(D, 'CHARACTER_FOUR_EVERY_CHAMPION_DRESSED.webp'), 'WEBP', quality=90)
    c.crop((0, 0, W, 116 + 26 + 296)).resize((480, int(438 * 480 / W)), Image.LANCZOS).save(BANDS_FIRST, 'WEBP', quality=86)
    print('card', c.size)


EIGHT = [('THE HOUSE', 'enemy_house_shield_0', 'the casino\'s gold mantle over the tabard'), ('THE BLOCK WATCH', 'enemy_watch_neighbor_0', 'rust plate over the hi-vis, the green sash'),
         ('THE KEEPERS', 'enemy_keeper_thrall_0', 'the coyote\'s pelt over the strips, a spiked pauldron'), ('THE WATER PEOPLE', 'enemy_water_cutter_0', 'the jug and the needles both, plate over the robe'),
         ('THE FLOCK', 'enemy_flock_faithful_0', 'the one in white under the black cowl'), ('THE HIRED GUNS', 'enemy_hired_gun_0', 'a split-tail coat, the company\'s sash, soot plate'),
         ('THE HEAD TAKERS', 'enemy_head_taker_0', 'an oxblood coat to the shin, plate, the blaze'), ('THE EYE IN THE SKY', 'enemy_casino_gunner_0', 'the pit boss in a white tailcoat, gold tie')]
EIGHT_FIRST = os.path.join(ROOT, 'records/target/vote_first/character4-the-eight-champions-11-28.webp')
EIGHT_LOOK = ['enemy_champion_house_0', 'enemy_champion_watch_0', 'enemy_champion_keepers_0', 'enemy_champion_water_0', 'enemy_champion_flock_0',
              'enemy_champion_hired_0', 'enemy_champion_takers_0', 'enemy_champion_casino_0']


def card_eight():
    """THE EIGHT OTHER CHAMPIONS (11/28): each faction's champion beside one of his men, the fight's own frames at one to one and twice,
    his face on his card"""
    I = json.load(open(os.path.join(FR, 'fight_rig.json')))
    W = 1000; BG, INK, DIM, GROUND, GOLD = (24, 21, 18), (226, 214, 190), (150, 138, 116), (118, 106, 88), (224, 160, 64)
    cell_h = 300; H = 110 + 4 * cell_h + 10
    c = Image.new('RGB', (W, H), BG); g = ImageDraw.Draw(c)
    g.text((20, 16), 'EVERY BAND\'S CHAMPION IN HIS OWN CLOTHES', font=font(28, True), fill=INK)
    g.text((20, 56), 'The eight other factions: one of his men, then him, at the fight\'s size and twice it, his face on his card.', font=font(15), fill=DIM)
    for k, ((name, man, line), lk) in enumerate(zip(EIGHT, EIGHT_LOOK)):
        x0 = 20 + (k % 2) * 490; y0 = 100 + (k // 2) * cell_h
        g.rectangle((x0, y0, x0 + 470, y0 + cell_h - 12), fill=GROUND)
        g.text((x0 + 8, y0 + 6), name, font=font(15, True), fill=(40, 30, 20)); g.text((x0 + 8, y0 + 26), line, font=font(12), fill=(40, 34, 28))
        a, b = frame(I, man), frame(I, lk); x = x0 + 10
        for im in (a, b):
            c.paste(im, (x, y0 + cell_h - 20 - im.size[1]), im); x += im.size[0] + 8
        x += 14
        for im in (a, b):
            big = im.resize((im.size[0] * 2, im.size[1] * 2), Image.NEAREST); c.paste(big, (x, y0 + cell_h - 20 - big.size[1]), big); x += big.size[0] + 6
        f = face(I, lk)
        if f: f = f.resize((96, 96), Image.LANCZOS); c.paste(f, (x0 + 470 - 104, y0 + 50), f)
    c.save(os.path.join(D, 'CHARACTER_FOUR_THE_EIGHT_CHAMPIONS.webp'), 'WEBP', quality=90)
    c.crop((0, 0, W, 100 + 2 * cell_h)).resize((480, int((100 + 2 * cell_h) * 480 / W)), Image.LANCZOS).save(EIGHT_FIRST, 'WEBP', quality=86)
    print('card', c.size, int((100 + 2 * cell_h) * 480 / W))



def card_brigand(base):
    """THE BRIGAND RE-DRESSED (11/28, STAFF's routed row): his still, his fight frame and his map cell, before (main <base>: the grass
    wrap coat the outfit picked on 10/23 and rule 159 refused from 10/24, so no render could match the still) and now (his ash wrap
    coat over a bone shoulder shirt, re-made through every set he is drawn in)"""
    import io, subprocess
    def at(path, sha=None):
        if sha: return Image.open(io.BytesIO(subprocess.run(['git', 'show', '%s:%s' % (sha, path)], cwd=ROOT, capture_output=True).stdout)).convert('RGBA')
        return Image.open(os.path.join(ROOT, path)).convert('RGBA')
    def tight(im): return im.crop(im.getbbox())
    def fightS(sha):
        I = json.loads(subprocess.run(['git', 'show', '%s:slices/fight_rig/fight_rig.json' % sha], cwd=ROOT, capture_output=True).stdout) if sha else json.load(open(os.path.join(FR, 'fight_rig.json')))
        e = I['looks']['person_town_43']; s = at('slices/fight_rig/' + e['file'], sha); return tight(s.crop((0, 0, e['w'], e['h'])))
    def mapS(sha):
        j = json.load(open(os.path.join(ROOT, 'slices/rig_mix/town_4.json'))); gi = j['gangs'].index('person_town_43'); w, h = j['w'], j['h']
        return tight(at('slices/rig_mix/town_4.png', sha).crop((0, gi * 8 * h, w, gi * 8 * h + h)))
    W = 1000; BG, INK, DIM, GROUND, GOLD = (24, 21, 18), (226, 214, 190), (150, 138, 116), (118, 106, 88), (224, 160, 64)
    c = Image.new('RGB', (W, 600), BG); g = ImageDraw.Draw(c)
    g.text((20, 16), 'THE BRIGAND AT YOUR PLACE, RE-DRESSED', font=font(28, True), fill=INK)
    g.text((20, 56), 'His saved picture wore a grass-green coat the clothing rules now refuse, so no new render could match it', font=font(15), fill=DIM)
    g.text((20, 78), 'and he could not be given his drink. Now one man everywhere: an ash wrap coat over a bone shirt.', font=font(15), fill=DIM)
    y = 110
    for tag, sha in (('BEFORE', base), ('NOW', None)):
        g.rectangle((20, y, W - 20, y + 220), fill=GROUND); g.text((28, y + 6), tag, font=font(14, True), fill=(40, 34, 28))
        x = 100
        for f in ('S', 'SE', 'E'):
            im = tight(at('records/target/character/barber/person_town_43/rig_%s.png' % f, sha)); big = im.resize((im.size[0] * 2, im.size[1] * 2), Image.NEAREST)
            c.paste(big, (x, y + 212 - big.size[1]), big); x += big.size[0] + 14
        x += 40
        for lab, im in (('THE FIGHT', fightS(sha)), ('THE MAP', mapS(sha))):
            c.paste(im, (x, y + 212 - im.size[1]), im); g.text((x - 6, y + 30), lab, font=font(11, True), fill=(40, 34, 28)); x += im.size[0] + 50
        y += 236
    g.text((20, y + 4), 'Left: his still at twice the size; then his fight frame and his map cell at the game\'s own size.', font=font(14), fill=DIM)
    c = c.crop((0, 0, W, y + 30))
    c.save(os.path.join(D, 'CHARACTER_FOUR_THE_BRIGAND_REDRESSED.webp'), 'WEBP', quality=90)
    c.crop((0, 0, W, 346)).resize((480, 166), Image.LANCZOS).save(os.path.join(ROOT, 'records/target/vote_first/character4-the-brigand-redressed-11-28.webp'), 'WEBP', quality=86)
    print('card', c.size)


if __name__ == '__main__':
    import sys as _s
    if len(_s.argv) > 1 and _s.argv[1] == 'eight': card_eight(); raise SystemExit
    if len(_s.argv) > 2 and _s.argv[1] == 'brigand': card_brigand(_s.argv[2]); raise SystemExit
    import sys
    if len(sys.argv) > 2: card_bands(sys.argv[1], sys.argv[2])
    else: card()
