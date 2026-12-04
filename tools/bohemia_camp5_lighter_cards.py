#!/usr/bin/env python3
"""THE CAMP LANE'S CARDS, LIGHTER (CAMP FIVE, 12/4/26; rules 480(c), 482(c): leftovers go, the game gets lighter; PAGES PUBLISH's cap).
MEASURED: main's publish list stood at 900.8 MiB of its 900 cap. Every published picture of the camp lane's own VOTE cards (CAMP's,
CAMP FOUR's, CAMP FIVE's: the sheet and its first picture) is written again as WebP at quality 70, the same pixels in size, kept only
when it comes out smaller. Lossy stays lossy; a lossless sheet is left as it is.
  python3 tools/bohemia_camp5_lighter_cards.py [check]
"""
import glob, io, os, sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PATS = ['records/target/CAMP_FOUR_*.webp', 'records/target/CAMP_FIVE_*.webp', 'records/target/vote_first/camp4-*.webp',
        'records/target/vote_first/camp5-*.webp', 'records/target/vote_first/camp-*.webp', 'slices/vote/CAMP_*.webp']


def main():
    check = len(sys.argv) > 1 and sys.argv[1] == 'check'
    saved = 0
    for pat in PATS:
        for f in sorted(glob.glob(os.path.join(ROOT, pat))):
            im = Image.open(f)
            if im.info.get('lossless'): continue
            b0 = os.path.getsize(f); buf = io.BytesIO()
            (im.convert('RGBA') if 'A' in im.getbands() else im.convert('RGB')).save(buf, 'WEBP', quality=70, method=6)
            b1 = buf.tell()
            if b1 < b0 * 0.85:   # only a real saving: a second run never re-encodes its own output
                saved += b0 - b1
                if not check: open(f, 'wb').write(buf.getvalue())
                print(os.path.relpath(f, ROOT), b0, '->', b1)
    saved += narrower(check)
    print('saved', saved, 'bytes' + (' (check: nothing written)' if check else ''))


# a card's sheet wider than any phone needs, drawn narrower; its card's firstAt (the first picture's place on the sheet) scaled with it
NARROW = {'camp4-the-camp-comes-up-at-once-11-26': 1700}


def narrower(check):
    import json
    reg = os.path.join(ROOT, 'records/target/BOHEMIA_VOTE_REGISTRY.json'); txt = open(reg, encoding='utf8').read(); saved = 0
    for cid, w in NARROW.items():
        i = txt.index('{"id": "' + cid + '"'); it, j = json.JSONDecoder().raw_decode(txt, i); line = txt[i:j]
        f = os.path.join(ROOT, 'records/target', os.path.basename(it['show']['src'])); im = Image.open(f)
        if im.width <= w: continue
        k = w / im.width; b0 = os.path.getsize(f); buf = io.BytesIO()
        im.convert('RGB').resize((w, round(im.height * k)), Image.LANCZOS).save(buf, 'WEBP', quality=70, method=6)
        it['show']['firstAt'] = [round(v * k) for v in it['show']['firstAt']]
        saved += b0 - buf.tell(); print(os.path.relpath(f, ROOT), b0, '->', buf.tell(), 'firstAt', it['show']['firstAt'])
        if not check:
            open(f, 'wb').write(buf.getvalue())
            txt = txt[:i] + json.dumps(it, ensure_ascii=False) + txt[i + len(line):]
    if not check: open(reg, 'w', encoding='utf8').write(txt)
    return saved


if __name__ == '__main__':
    main()
