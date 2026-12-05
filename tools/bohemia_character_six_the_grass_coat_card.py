#!/usr/bin/env python3
"""THE GRASS COAT COMES OFF: the VOTE card (CHARACTER 6, 11/30/26; rule 159 'no rainbow', CHARACTER 5's measurement
records/BOHEMIA_CHARACTER_FIVE_THE_WEAKEST_LOOK_ON_THE_MAP_MEASURED_11_28_26.md, the debt gates/BOHEMIA_NO_RAINBOW_ON_A_PERSON_DEBT.json).

One re-dressed town person, BEFORE (the files at a git sha) beside NOW (the tree), every place he is drawn: his still in four turns at
twice the street's size, the fight's own frames (stand, walk, aim) at one to one, his cell on the map's people sheet at one to one,
and his work at the camp (the towns' activity sheet) when he has one. The ground's colour behind, the street's.

    python3 tools/bohemia_character_six_the_grass_coat_card.py <pid> <before-sha> [<pid> <before-sha> ...]
    BOHEMIA_CARD_BY=character7 BOHEMIA_CARD_DAY=12-2 ... names the preview by the chat that made it and the day (the VOTE id)
    BOHEMIA_CARD_KIND=loud BOHEMIA_CARD_HEAD='...' BOHEMIA_CARD_SUB='...' ... the card's title and its first line for the round's own pieces
"""
import io, json, os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'records/target/character/the_grass_coats')
BG, INK, DIM, GROUND = (24, 21, 18), (226, 214, 190), (150, 138, 116), (74, 66, 54)


def font(n, bold=False):
    for p in ('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf' if bold else '/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf',):
        if os.path.exists(p): return ImageFont.truetype(p, n)
    return ImageFont.load_default()


def at(rel, sha):
    if sha is None: return Image.open(os.path.join(ROOT, rel)).convert('RGBA')
    b = subprocess.run(['git', 'show', '%s:%s' % (sha, rel)], cwd=ROOT, capture_output=True).stdout
    return Image.open(io.BytesIO(b)).convert('RGBA')


def jat(rel, sha):
    if sha is None: return json.load(open(os.path.join(ROOT, rel)))
    return json.loads(subprocess.run(['git', 'show', '%s:%s' % (sha, rel)], cwd=ROOT, capture_output=True, text=True).stdout)


def pieces(pid, sha):
    # an enemy of the nine or the champions is named by his look (enemy_<id>); his stills are the nine's street pass (CHARACTER 8, 12/4)
    tag = pid if pid.startswith('enemy_') else 'person_' + pid
    sd = 'records/character/enemies_nine_street/%s' % tag if tag.startswith('enemy_') else 'records/target/character/barber/%s' % tag
    stills = [at('%s/rig_%s.png' % (sd, d), sha) for d in ('S', 'SE', 'E', 'N')]
    FJ = jat('slices/fight_rig/fight_rig.json', sha); I = FJ['looks'].get(tag); fight = []
    if I:   # a person who only stands on the map (CHARACTER 8, 12/4: four of the rainbow debt) has no fight sheet: his row shows none
        sh = at('slices/fight_rig/' + I['file'], sha); w, h = I['w'], I['h']; cols = FJ['cols']
        fight = [sh.crop((cols.index(c) * w, r * h, cols.index(c) * w + w, r * h + h)) for c, r in (('stand', 0), ('walk@2', 1), ('aim@1', 3))]
    cell = None
    for s in [x for x in os.listdir(os.path.join(ROOT, 'slices/rig_mix')) if x.endswith('.json') and x != 'index.json']:
        m = jat('slices/rig_mix/' + s, sha)
        if isinstance(m.get('gangs'), list) and tag in m['gangs']:
            gi = m['gangs'].index(tag); png = at('slices/rig_mix/' + s.replace('.json', '.png'), sha)
            cell = [png.crop((0, (gi * len(m['dirs']) + r) * m['h'], m['w'], (gi * len(m['dirs']) + r + 1) * m['h'])) for r in (0, 1)]
            break
    work = None
    tp = 'slices/rig_town/%s.json' % tag
    if os.path.exists(os.path.join(ROOT, tp)):
        T = jat(tp, sha)
        for act, S in (T.get('sheets') or {}).items():
            png = at('slices/rig_town/' + S['file'], sha); x, y, cw, ch = S['cells'][0][:4]
            work = (act, png.crop((x, y, x + cw, y + ch))); break
    return stills, fight, cell, work


# the card's three lines, one per kind of re-dress (BOHEMIA_CARD_KIND); 'loud' is CHARACTER 8's (12/4), the rest of the rainbow debt
TITLES = {'grass': ('THE GRASS COAT COMES OFF: A TOWN PERSON IN A DRAB COAT OF THE SAME CUT',
                    'No rainbow on a person (rule 159): a town person in lawn green. Now the same cut in leather, brick or ash,',
                    'every place the person is drawn: the still, the fight frames, the map cells, the work in a town or the camp.'),
          'loud': (os.environ.get('BOHEMIA_CARD_HEAD') or 'THE LOUD COLOURS COME OFF: TEAL, COBALT, SIGNAL RED, GOLD',
                   os.environ.get('BOHEMIA_CARD_SUB') or 'No rainbow on a person (rule 159): town people in toy colours, now the same cut in bone, ash or sage,',
                   'everywhere drawn: the still, the fight (if he fights), the map cells, his work at the camp.'),
          # CHARACTER 8, 12/4 (rule 486, 510(g)): an implant put on a man the player already meets, the same card
          'knee': ('THE DRILL SERGEANT WALKS ON A SALVAGED COMPUTER KNEE',
                   'Rule 486, real tech, salvaged: his left leg ends above the knee in a pale socket, a graphite knee,',
                   'a bare pole and a taped orange battery. His still, his fights, the map, his talk at the camp.')}


def card(pids, out, first):
    rows = []
    for pid, sha in pids:
        rows.append((pid, pieces(pid, sha), pieces(pid, None)))
    W = 1000; H = 96 + len(rows) * 2 * 300
    c = Image.new('RGB', (W, H), BG); g = ImageDraw.Draw(c)
    T = TITLES.get(os.environ.get('BOHEMIA_CARD_KIND', 'grass'))
    g.text((20, 16), T[0], font=font(22, True), fill=INK)
    g.text((20, 50), T[1], font=font(15), fill=DIM)
    g.text((20, 70), T[2], font=font(15), fill=DIM)
    y = 96
    for pid, was, now in rows:
        for label, (stills, fight, cell, work) in (('BEFORE', was), ('NOW', now)):
            g.text((20, y + 4), '%s  %s' % (label, pid if pid.startswith('enemy_') else 'person_' + pid), font=font(15, True), fill=DIM)
            g.rectangle((20, y + 26, W - 20, y + 290), fill=GROUND); x = 30
            for im in stills:
                bb = im.getbbox(); im = im.crop(bb) if bb else im; big = im.resize((im.size[0] * 2, im.size[1] * 2), Image.NEAREST)
                c.paste(big, (x, y + 282 - big.size[1]), big); x += big.size[0] + 10
            x += 16
            for im in fight + (cell or []) + ([work[1]] if work else []):
                bb = im.getbbox(); im = im.crop(bb) if bb else im
                c.paste(im, (x, y + 282 - im.size[1]), im); x += im.size[0] + 10
            y += 300
    c.save(out, 'WEBP', quality=90)
    c.crop((0, 0, W, 96 + 600)).resize((480, round((96 + 600) * 480 / W)), Image.LANCZOS).save(first, 'WEBP', quality=86)
    print('card', c.size, 'first', (480, round((96 + 600) * 480 / W)))


if __name__ == '__main__':
    a = sys.argv[1:]
    if len(a) < 2 or len(a) % 2: sys.exit(__doc__)
    os.makedirs(OUT, exist_ok=True)
    pids = [(a[i], a[i + 1]) for i in range(0, len(a), 2)]
    name = '_'.join(p for p, _ in pids)
    if os.environ.get('BOHEMIA_CARD_KIND') in ('loud', 'knee'):   # CHARACTER 8, 12/4: one card for the round's men, named by the chat and the day
        by, day = os.environ.get('BOHEMIA_CARD_BY', 'character8'), os.environ.get('BOHEMIA_CARD_DAY', '12-4')
        what = 'the-loud-colours-come-off' if os.environ['BOHEMIA_CARD_KIND'] == 'loud' else 'the-powered-knee-at-the-camp'
        chat = {'character8': 'CHARACTER_EIGHT', 'character9': 'CHARACTER_NINE', 'character10': 'CHARACTER_TEN'}.get(by, by.upper())   # the card names the chat that made it (CHARACTER 9, 12/5)
        card(pids, os.path.join(OUT, '%s_%s_%s.webp' % (chat, what.upper().replace('-', '_'), name.upper())),
             os.path.join(ROOT, 'records/target/vote_first/%s-%s-%s.webp' % (by, what, day)))
    else:
        card(pids, os.path.join(OUT, 'CHARACTER_SIX_THE_GRASS_COAT_COMES_OFF_%s.webp' % name.upper()),
             os.path.join(ROOT, 'records/target/vote_first/' + os.environ.get('BOHEMIA_CARD_BY', 'character6') + '-the-grass-coat-comes-off-%s.webp'
                          % ('11-30' if name == 'town_23' else name.replace('_', '-') + '-' + os.environ.get('BOHEMIA_CARD_DAY', '12-1'))))   # one preview a card
