#!/usr/bin/env python3
"""BOHEMIA -- CHARACTER [hair four]: ONE VOTE CARD PER CUT, ITS TAKES ON IT (VAMILY rules 580, 595(d), 596(d)).

A haircut is his look choice (rule 580(b)(1)): each new cut gets ONE card, the takes as its options, the first take the one the
game wears meanwhile. The pictures are the game's own (tools/bohemia_character_hair_four_card.js, the maker's compositor on the
made man); the twin is the nearest cut the barber had before (rule 82, three differences); the stage is MADE FROM the
CHARACTER lane's passed golden (the 3D person through DIRECTION's master rig, the same recipe: rule 408(c)).

APPENDS AS TEXT, never rewrites the 2.4 MB registry (the readme: a lane appends one object to items[]); then each card is asked
as a look with the game's own files that ARE the cut snapshotted (tools/bohemia_vote_sort.py --ask), and its first picture is
cut from its own sheet (tools/bohemia_run2_first_picture.py --id --rect).
    python3 tools/bohemia_character_hair_four_register.py <sha> <tag,tag> <build words>   (a card only for a cut in the game's kit)
"""
import json, os, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REG = os.path.join(ROOT, 'records/target/BOHEMIA_VOTE_REGISTRY.json')
GOLDEN = 'character-the-nine-enemies-their-own-clothes-11-7'
RECORD = 'records/BOHEMIA_CHARACTER_HAIR_FOUR_THE_FAUXHAWK_WOLF_CUT_AND_HER_CUTS_12_7_26.md'
CARDS = [
    dict(tag='fauxhawk_wolf_cut', said="Bro, I need a fauxhawk shag wolf cut immediately in this bitch",
         title='THE FAUXHAWK WOLF CUT, IN THREE TAKES: PICK THE ONE YOUR MAN WEARS',
         why=("A wolf cut's choppy layers with a fauxhawk on top: the middle pushed up and forward into a ridge, the sides kept "
              "(never shaved), the back to the collar. Pick a take; A is on him in the game now. See it in the RUN tab: any "
              "town's barber, sit, The mirror, HAIR (it is the first cut after his own), or NEW GAME's chair."),
         options=['A, THE PEAK: keep this one', 'B, THE LOW RIDGE: lower and messier', 'C, THE SHAG: the sides and back longer',
                  'NONE: not like this (say what)'],
         twin_diffs=["THE TOP: the shag's crown lies down in choppy pieces; the fauxhawk's middle stands up and forward in a ridge of pointed pieces, the peak over the front of the top.",
                     "THE SIDES: both keep their sides; the fauxhawk's are combed back toward the ridge and hug the head, so the outline is a peak on a round, never a mop and never shaved.",
                     "THE BACK: the shag stops at the jaw all round; the wolf's back falls to the collar in a choppy V, longer than its sides and blended into them."]),
    dict(tag='emo_side_part', said="do research on emo side part for girls and stuff... you got bangs too",
         title='THE EMO SIDE PART WITH BANGS, IN TWO TAKES',
         why=("A deep side part, the long bang swept across the forehead and down over one eye to the cheek, straight to the "
              "shoulders. Pick a take; A is in the game now. RUN tab: the barber's mirror, HAIR (the second cut), or NEW GAME's chair."),
         options=['A, TO THE SHOULDERS: keep this one', 'B, PAST THE SHOULDERS: the bang to the jaw, razor steps', 'NONE: not like this (say what)'],
         twin_diffs=["THE PART: the curtain cut parts in the middle; this part sits two thirds of the way to the left ear.",
                     "THE BANG: the curtain's two front pieces sweep out to both temples; this bang crosses the whole forehead and hangs over the right eye to the cheek.",
                     "THE LENGTH: the curtain stops at the jaw; this falls straight to the shoulders, the tips point-cut."]),
    dict(tag='side_swoop', said="I need all my fiance's hairstyles... you got bangs too",
         title='THE SIDE SWOOP: SHORT AND CHOPPY, A LONG FRINGE OVER ONE EYE, IN TWO TAKES',
         why=("Her family's short one: the back and sides short and choppy, the same long side fringe swooped over one eye. "
              "Pick a take; A is in the game now. RUN tab: the barber's mirror, HAIR, or NEW GAME's chair."),
         options=['A, TO THE CHEEKBONE: keep this one', 'B, THE SWOOP LONGER, to the jaw', 'NONE: not like this (say what)'],
         twin_diffs=["THE FRINGE: the French crop's fringe is a blunt line high on the forehead; the swoop is long, from a deep part, across over one eye.",
                     "THE SIDES: the crop is clipped; the swoop's sides are short choppy pieces over the tops of the ears.",
                     "THE BACK: the crop is clippered; the swoop's back is choppy layers to the nape."]),
    dict(tag='scene_chop', said="I need all my fiance's hairstyles",
         title='THE SCENE CHOP: A STACKED CROWN, RAZOR LAYERS, THE SIDE BANG, IN TWO TAKES',
         why=("The emo side part with choppy layers: the crown cut short and stacked so it stands up, razor layers stepping down "
              "past the shoulders. Pick a take; A is in the game now. RUN tab: the barber's mirror, HAIR, or NEW GAME's chair."),
         options=['A, PAST THE SHOULDERS: keep this one', 'B, THE CROWN HIGHER over a shorter fall', 'NONE: not like this (say what)'],
         twin_diffs=["THE PART: the layered fall parts in the middle; the chop parts deep on one side, the long bang over one eye.",
                     "THE CROWN: the fall lies flat on top; the chop's crown is cut short and stacked so it stands up.",
                     "THE LAYERS: the fall is one curtain with one layer over it; the chop steps down in razor layers, shorter over longer."]),
    dict(tag='straight_curtain', said="I need all my fiance's hairstyles",
         title='THE STRAIGHT CURTAIN: LONG AND STRAIGHT, A HEAVY BLUNT FRINGE, IN TWO TAKES',
         why=("Long, straight and heavy to the chest, a blunt fringe cut straight across. Pick a take; A is in the game now. "
              "RUN tab: the barber's mirror, HAIR, or NEW GAME's chair."),
         options=['A, THE FRINGE AT THE BROWS: keep this one', 'B, THE FRINGE TO THE LASHES, the curtain shorter', 'NONE: not like this (say what)'],
         twin_diffs=["THE FRINGE: the long drop has none, its face framed by two curtains from a middle part; this one has a heavy blunt fringe straight across.",
                     "THE HEM: the long drop's ends hang loose to the shoulder blades; the curtain ends on one blunt line, cut by hand.",
                     "THE FACE: two straight panels run from the fringe to the chest, so the face reads as a window in the hair."]),
]


def main():
    sha, tags, build = sys.argv[1], sys.argv[2].split(','), ' '.join(sys.argv[3:])
    K = json.load(open(os.path.join(ROOT, 'slices/man_kit/kit.json')))
    text = open(REG, encoding='utf-8').read()
    have = set(it.get('id') for it in json.loads(text)['items'])
    from PIL import Image
    objs, ids = [], []
    for C in CARDS:
        cid = 'character-hair-four-%s-12-7' % C['tag'].replace('_', '-')
        if cid in have or C['tag'] not in tags: continue
        if C['tag'] not in K['layers']: print('NOT IN THE GAME YET, no card:', C['tag']); continue
        src = 'records/target/character/hair_four/HAIR_FOUR_%s.webp' % C['tag']
        W, H = Image.open(os.path.join(ROOT, src)).size
        rows = len(C['options']) - 1
        row_h = (H - 76) // rows
        it = dict(id=cid, kind='haircut', lane='character', made='12/7', sha=sha, draft=True, title=C['title'], said=C['said'],
                  why=C['why'], options=C['options'],
                  show=dict(how='image', src='../' + src),
                  twin=dict(src='records/target/character/hair_four/HAIR_FOUR_%s_TWIN.webp' % C['tag'], diffs=C['twin_diffs']),
                  stage='made_from', golden=GOLDEN, record=RECORD, build=build,
                  takes=dict(worn='A', files='slices/man_kit/%s.webp' % C['tag']))
        objs.append((it, [0, 46, W, row_h])); ids.append(cid)
    if not objs: print('nothing new'); return
    # append as text before the end of items[] (the file's own indent of 1): one object a card, nobody else's line touched
    end = text.index('\n],\n "verdicts"')   # the cards before it are one line each: so are these
    add = ''.join(',\n' + json.dumps(o, ensure_ascii=False) for o, _ in objs)
    text = text[:end] + add + text[end:]
    json.loads(text)
    open(REG, 'w', encoding='utf-8').write(text)
    for (o, rect), cid in zip(objs, ids):
        tag = o['takes']['files'].split('/')[-1][:-5]
        subprocess.check_call([sys.executable, 'tools/bohemia_vote_sort.py', '--ask', cid, 'look',
                               'slices/man_kit/%s.webp' % tag, 'slices/man_kit/%s_face.webp' % tag, 'slices/man_kit/%s.json' % tag], cwd=ROOT)
        subprocess.check_call([sys.executable, 'tools/bohemia_run2_first_picture.py', '--id', cid, '--rect'] + [str(v) for v in rect], cwd=ROOT)
    print('registered', len(ids), ids)


if __name__ == '__main__':
    main()
