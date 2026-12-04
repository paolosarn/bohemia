#!/usr/bin/env python3
"""THE DOG'S ICON (CAMP FIVE, 12/4/26; rule 499(f), ARMORY 3's open 'the dog's own icon').

The Guard Dog on a shelf, in the stash and in a man's ACCESSORY slot is the fight's own Shepherd (records/target/bb/hounds.json
look.fight, slices/fight_rig/beast_feral_dog_shepherd.webp, its row in slices/fight_rig/fight_rig.json): the standing frame (clip
'stand'), side on (the rig's 'E' row), trimmed to its pixels and set in a square so a square slot never stretches it. No pixel of the
dog is changed, as every market icon is a pack tile copied as is (slices/market_icons/SOURCES.txt).

Run: python3 tools/bohemia_camp5_the_dog_icon.py
"""
import json, os
from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
RIG = json.load(open(os.path.join(ROOT, 'slices', 'fight_rig', 'fight_rig.json')))
H = json.load(open(os.path.join(ROOT, 'records', 'target', 'bb', 'hounds.json')))
OUT = os.path.join(ROOT, 'slices', 'market_icons', 'a_guard_dog.png')


def main():
    dog = [d for d in H['dogs'] if d['id'] == 'guard_dog'][0]
    key = os.path.basename(dog['look']['fight']).replace('.webp', '')
    L = RIG['looks'][key]
    im = Image.open(os.path.join(ROOT, 'slices', 'fight_rig', L['file'])).convert('RGBA')
    row = RIG['dirs'].index('E'); col = L['clips']['stand'][0]
    fr = im.crop((col * L['w'], row * L['h'], (col + 1) * L['w'], (row + 1) * L['h']))
    bb = fr.getbbox(); fr = fr.crop(bb)
    n = max(fr.size) + 2
    sq = Image.new('RGBA', (n, n), (0, 0, 0, 0))
    sq.paste(fr, ((n - fr.width) // 2, n - fr.height - 1 - (n - fr.height) // 4), fr)
    sq.save(OUT, optimize=True)
    src = os.path.join(ROOT, 'slices', 'market_icons', 'SOURCES.txt')
    t = open(src).read(); line = 'a_guard_dog <- fight_rig/' + L['file'] + " (CAMP FIVE 12/4: the fight's own Shepherd, 'stand' side on, trimmed into a square; tools/bohemia_camp5_the_dog_icon.py)\n"
    if 'a_guard_dog <-' not in t:
        open(src, 'a').write(('' if t.endswith('\n') else '\n') + line)
    print('wrote', OUT, sq.size, 'from', L['file'], 'row E col', col)


if __name__ == '__main__':
    main()
