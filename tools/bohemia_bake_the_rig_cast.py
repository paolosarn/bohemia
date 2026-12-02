#!/usr/bin/env python3
"""BOHEMIA -- RUN [the demo wears the rig] (rule 115g), 10/18: THE GANGS ON THE MAP WEAR THE RIG.

PAOLO 10/18: 'is the demo changing, I liked the robot that got made type shit.' The thirteen gang looks
built as 3D models on the rig (CHARACTER, character-the-thirteen-through-the-rig-10-18) got his YES
('Nice direction very good not final'). The map's roaming parties ARE those thirteen gangs (MAP_ART.fac:
Anarchists, Blues, ... Volunteers, the same thirteen names as the rig's folders), and they were drawn from
the street's twelve generic cast bodies under a coloured flag. So each party now wears its own gang's rig
model: its eight turns standing and its six-key walk in eight, straight from CHARACTER's renders.

ONE FILE, NOT 728. The renders are 13 gangs x 8 turns x 7 frames of PNG; a phone fetching 728 files is the
first-load row's enemy. This packs them into ONE sheet, every frame cropped to the one box all of them fit,
at the render's own pixels (nothing resampled: one native pixel size, rule 114a), with a small index:
    slices/BOHEMIA_RIG_CAST.png   the sheet: a row per gang and turn, columns = still, walk k00..k05
    slices/BOHEMIA_RIG_CAST.json  {w, h, foot, gangs, dirs, cols, src}
The map fetches it after the door, only when a party is first drawn; until it lands a party keeps the cast.

AND THE PEOPLE (RUN [the 3D models in the demo], rule 121(b) and (e), 10/19: 'we have to do a full
implementation of the 3D models, that's top priority'; 'EVERYTHING IS A 3D MODEL NOW... WTF TRYING TO COMBINE
THE TWO'). Every other person on the map was the street's old flat cast: him, his two men, the crowds at the
places and the crews on a job. A second sheet, the same way, of the 3D people he voted up that are not a gang:
    body          HIM: CHARACTER's 3D twin of the game's own flat body (character-the-walk-of-every-look-10-18, BODY)
    coil_crown, temple_taper, layered_fall   the barber's 3D man with three of his cuts (character-the-barber-on-the-skull-10-18):
                  his two men, and the plain people in a crowd
    thug, marksman, poacher   COOK THREE's tiers on the rig (cook3-the-thug-through-the-rig-10-18, cook3-the-marksman-through-
                  the-rig-10-18, cook3-the-poachers-body-again-10-18): the crew on a job, a party with no gang
All render at the same 57 px a metre (each rig.json's res over ortho_scale), so they stand at one size beside the gangs.
    slices/BOHEMIA_RIG_PEOPLE.png / .json   (the same index, 'gangs' naming the looks)
    python3 tools/bohemia_bake_the_rig_cast.py            # both sheets (the gangs' is byte-identical run to run)
"""
import json, os, sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'records/target/character/rig')
OUT_PNG = os.path.join(ROOT, 'slices/BOHEMIA_RIG_CAST.png')
OUT_JSON = os.path.join(ROOT, 'slices/BOHEMIA_RIG_CAST.json')
GANGS = ['anarchists', 'blues', 'caravans', 'cartel', 'church', 'colorful', 'homeless',
         'mob', 'network', 'reds', 'remnants', 'trades', 'volunteers']
DIRS = ['S', 'SE', 'E', 'NE', 'N', 'NW', 'W', 'SW']
WALK = 6
T = 'records/target/'
PEOPLE = {'body': T + 'character/rig/body', 'coil_crown': T + 'character/barber/coil_crown',
          'temple_taper': T + 'character/barber/temple_taper', 'layered_fall': T + 'character/barber/layered_fall',
          'thug': T + 'cook3/rig/thug', 'marksman': T + 'cook3/rig/marksman', 'poacher': T + 'cook3/rig/poacher_again'}
SETS = {
    'gangs': dict(looks=GANGS, src=lambda g: os.path.join(SRC, g), png=OUT_PNG, json=OUT_JSON,
                  what='RUN [the demo wears the rig] 10/18: the thirteen gangs rendered on the rig, one row per gang and turn',
                  frm='records/target/character/rig (CHARACTER, character-the-thirteen-through-the-rig-10-18, his YES)'),
    'people': dict(looks=list(PEOPLE), src=lambda g: os.path.join(ROOT, PEOPLE[g]),
                   png=os.path.join(ROOT, 'slices/BOHEMIA_RIG_PEOPLE.png'), json=os.path.join(ROOT, 'slices/BOHEMIA_RIG_PEOPLE.json'),
                   what='RUN [the 3D models in the demo] 10/19: everybody on the map who is not a gang, rendered on the rig, one row per look and turn',
                   frm=dict((g, PEOPLE[g]) for g in PEOPLE)),
}
SET = SETS['gangs']


def frames(g, d):
    base = SET['src'](g)
    out = [os.path.join(base, 'rig_%s.png' % d)]
    out += [os.path.join(base, 'rig_Anim_0_%s_k%02d.png' % (d, k)) for k in range(WALK)]
    return out



def bake_rows(png, js, look, src):
    """ONE MAN RE-LAID IN A BAKED SHEET (CHARACTER 4, 11/28): a re-dressed man's rows of a sheet of twelve, from his new renders, with
    bake()'s own rule (his picture's middle on the cell's middle, the lowest painted row of his eight standing turns on the cell's
    ground line), every other man's cells as they were; the sheet held to 256 colours as bake() holds it. For a sheet whose other men's
    renders are not on this box (they are .gitignore'd): a whole bake would need all twelve re-rendered"""
    meta = json.load(open(js)); w, h, foot = meta['w'], meta['h'], meta['foot']; gi = meta['gangs'].index(look)
    sheet = Image.open(png).convert('RGBA'); base = src(look)
    st = [Image.open(os.path.join(base, 'rig_%s.png' % d)).convert('RGBA') for d in meta['dirs']]
    gfoot = max(im.getbbox()[3] for im in st); laid = lost = 0
    for di, d in enumerate(meta['dirs']):
        row = gi * len(meta['dirs']) + di
        for c in range(meta['cols']):
            p = os.path.join(base, 'rig_%s.png' % d) if c == 0 else os.path.join(base, 'rig_Anim_0_%s_k%02d.png' % (d, c - 1))
            if c and look not in meta.get('walks', []): continue   # a sheet that does not walk him keeps his walk cells empty
            if not os.path.exists(p): continue
            im = Image.open(p).convert('RGBA'); cell = Image.new('RGBA', (w, h), (0, 0, 0, 0))
            cell.paste(im, (w // 2 - im.size[0] // 2, foot - gfoot), im)
            lost += int(sum(1 for a in im.getchannel('A').getdata() if a)) - int(sum(1 for a in cell.getchannel('A').getdata() if a))
            sheet.paste(cell, (c * w, row * h)); laid += 1
    sheet.quantize(256, method=Image.FASTOCTREE, dither=Image.NONE).save(png, optimize=True)
    stamp(png, js)
    print('%s: %s re-laid, %d cells, %d px outside his cells' % (os.path.basename(png), look, laid, lost))


def stamp(png, js):
    """THE SHEET SAYS ITS OWN SIZE (CHARACTER 7, 12/2; rule 495(a), PLUMBER 9's routed red s10): the map asked the server for every
    whole people sheet (a HEAD) only to learn whether its packed atlas was cut from the sheet as it is now, and read the 404 the site
    answers for a fresh one as 'use the atlas': 13 failed requests on every phone. The sheet's meta, which the map reads first anyway,
    carries the png's bytes, written here by the one module that writes the sheets (bake and bake_rows), so the map compares it with
    the atlas's table and asks nothing; THE MAP'S PEOPLE ARE PACKED holds every meta's bytes to its png on disk"""
    meta = json.load(open(js)); meta['bytes'] = os.path.getsize(png)
    with open(js, 'w') as f:
        json.dump(meta, f, indent=1)
        f.write('\n')


def main():
    global SET, GANGS
    for name in SETS:
        SET = SETS[name]; GANGS = SET['looks']
        bake()


def bake():
    ims, box = {}, None
    for g in GANGS:
        for d in DIRS:
            for i, p in enumerate(frames(g, d)):
                if not os.path.exists(p):
                    if i == 0:
                        sys.exit('MISSING ' + os.path.relpath(p, ROOT))
                    continue   # a gang CHARACTER has not walked yet stands (its walk cells stay empty); 10/19 all thirteen walk
                im = Image.open(p).convert('RGBA')
                ims[p] = im
                b = im.getbbox()
                if b:
                    box = b if box is None else (min(box[0], b[0]), min(box[1], b[1]), max(box[2], b[2]), max(box[3], b[3]))
    # The renders are not one size: the four walked gangs come at 86 x 131, the nine standing ones cropped
    # tight per gang (31 to 38 wide). Within a gang every frame is one size and one camera. So every frame
    # goes into one cell with its own picture's middle on the cell's middle and its gang's ground line on the
    # cell's ground line (the lowest painted row of that gang's eight standing turns: the feet).
    gfoot, above, below, half = {}, 0, 0, 0
    for g in GANGS:
        st = [ims[frames(g, d)[0]] for d in DIRS]
        gfoot[g] = max(im.getbbox()[3] for im in st)
        for p, im in ims.items():
            if os.path.dirname(p) != SET['src'](g):
                continue
            bb = im.getbbox()
            if not bb:
                continue
            above = max(above, gfoot[g] - bb[1]); below = max(below, bb[3] - gfoot[g])
            half = max(half, im.size[0] / 2 - bb[0], bb[2] - im.size[0] / 2)
    w, h = int(2 * half + 2) // 2 * 2, above + below + 1
    foot = above
    cols = 1 + WALK
    sheet = Image.new('RGBA', (w * cols, h * len(GANGS) * len(DIRS)), (0, 0, 0, 0))
    for gi, g in enumerate(GANGS):
        for di, d in enumerate(DIRS):
            row = gi * len(DIRS) + di
            for c, p in enumerate(frames(g, d)):
                if p not in ims:
                    continue
                im = ims[p]
                sheet.alpha_composite(im, (c * w + w // 2 - im.size[0] // 2, row * h + foot - gfoot[g]))
    # 123,000 colours raw (1.7 MB); held to 256 with no dither it is about 370 KB and looks the same at 2x
    # (checked side by side), and a phone fetches a fifth of it
    sheet.quantize(256, method=Image.FASTOCTREE, dither=Image.NONE).save(SET['png'], optimize=True)
    meta = {'what': SET['what'], 'src': SET['frm'],
            'walks': [g for g in GANGS if all(os.path.exists(p) for d in DIRS for p in frames(g, d))],
            'w': w, 'h': h, 'foot': foot, 'cols': cols, 'gangs': GANGS, 'dirs': DIRS, 'bytes': os.path.getsize(SET['png'])}   # stamp()
    with open(SET['json'], 'w') as f:
        json.dump(meta, f, indent=1)
        f.write('\n')
    print('%s: %d frames, cell %dx%d, feet at %d, sheet %dx%d, %d KB' % (
        os.path.basename(SET['png']), len(ims), w, h, foot, sheet.size[0], sheet.size[1], os.path.getsize(SET['png']) // 1024))


if __name__ == '__main__':
    if sys.argv[1:2] == ['stamp']:   # every map people sheet's meta told its png's bytes, nothing baked
        D = os.path.join(ROOT, 'slices/rig_mix')
        pairs = [(S_['png'], S_['json']) for S_ in SETS.values()] + [(os.path.join(D, n), os.path.join(D, n[:-4] + '.json'))
                                                                    for n in sorted(os.listdir(D)) if n.endswith('.png')]
        pairs = [(a_, b_) for a_, b_ in pairs if os.path.exists(a_) and os.path.exists(b_)]
        for a_, b_ in pairs: stamp(a_, b_)
        print('stamped', len(pairs), 'sheets (the gangs, the people, slices/rig_mix)')
    else:
        main()
