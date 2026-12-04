#!/usr/bin/env python3
"""THE WATCH BESIDE A TOWN (CAMP FIVE, 12/4/26; VAMILY rule 499(f)(h), CAMP FOUR's NEXT (1) 'the dog sold and carried').

Battle Brothers first: a war dog is sold by a KENNEL (small and medium forts only) and, 'occasionally', by the plain MARKET of a
place that keeps a stone watchtower or a fortified outpost beside it (bb_all/1033_Hounds.txt: 'Wardogs can occasionally be purchased
from ordinary Markets in settlements with Barracks and Stone Watchtower'; ARMORY 4's read of the decompiled scripts, records/
BOHEMIA_ARMORY_FOUR_THE_SHELF_READS_THE_TOWN_12_1_26.md part one: 'A stone watchtower or a fortified outpost puts war dogs (R 60)
... on the MARKETPLACE'). Our valley has no small or medium fort, so the watch is the dog's only door.

This tool reads the coordinator's count of Battle Brothers' own settlement files (records/BOHEMIA_BATTLE_BROTHERS_THE_TOWN_MIX_12_1_26.md
section 5, 'Per-file table: attached locations (chance after the cap)') and writes the MILITARY attached places of every file, each
with its chance, into records/target/bb/town_mix.json 'posts' (the other attached places, the farms and the mines, stay out: each
one would add 3% to every price the town charges, Battle Brothers' Game Guide, and that is ECONOMY's call, not this lane's).

Run: python3 tools/bohemia_camp5_town_posts.py [check]
"""
import json, re, sys, os

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
REC = os.path.join(ROOT, 'records', 'BOHEMIA_BATTLE_BROTHERS_THE_TOWN_MIX_12_1_26.md')
OUT = os.path.join(ROOT, 'records', 'target', 'bb', 'town_mix.json')
POSTS = {'wooden watchtower': 'wooden_watchtower', 'stone watchtower': 'stone_watchtower',
         'fortified outpost': 'fortified_outpost', 'militia training camp': 'militia_trainingcamp'}


def read_posts():
    txt = open(REC, encoding='utf8').read()
    sec = txt.split('## 5. Per-file table: attached locations')[1].split('\n## ')[0]
    out = {}
    for line in sec.split('\n'):
        m = re.match(r'^\| ([a-z_]+)\.nut \| (\d+) \| (.*) \|$', line)
        if not m or m.group(1) == 'city_state':
            continue
        posts = {}
        for name, p in re.findall(r'\*\*([a-z ]+)\*\* (\d+)', m.group(3)):
            if name in POSTS:
                posts[POSTS[name]] = int(p)
        out[m.group(1)] = posts
    return out


def main():
    posts = read_posts()
    F = json.load(open(OUT, encoding='utf8'))
    missing = [k for k in F.get('files', {}) if k not in posts]
    if missing:
        sys.exit('files with no row in the record: ' + ', '.join(missing))
    block = {
        '_why': "CAMP FIVE 12/4 (rule 499(f)(h): the dog sold, Battle Brothers first). The military places Battle Brothers builds beside a settlement, each file's chance after its cap (records/BOHEMIA_BATTLE_BROTHERS_THE_TOWN_MIX_12_1_26.md s5, written by tools/bohemia_camp5_town_posts.py). Rolled once a game, each on its own chance (the record gives each one's chance, not how they fall together), on its own stream so the shops' roll never moves (engine/bohemia_town_mix.js posts). A stone watchtower or a fortified outpost puts the war dog on the market (records/target/bb/hounds.json shops). The farms and mines beside a town are not rolled here: each adds 3% to the town's prices (Battle Brothers' Game Guide), ECONOMY's call",
        'source': 'records/BOHEMIA_BATTLE_BROTHERS_THE_TOWN_MIX_12_1_26.md section 5',
        'words': {'wooden_watchtower': 'a wooden watchtower', 'stone_watchtower': 'a stone watchtower',
                  'fortified_outpost': 'a fortified outpost', 'militia_trainingcamp': 'a militia camp', 'draft': True},
        'files': {k: posts[k] for k in sorted(F['files'])},
    }
    if len(sys.argv) > 1 and sys.argv[1] == 'check':
        same = F.get('posts') == block
        print('posts', 'match' if same else 'DIFFER')
        sys.exit(0 if same else 1)
    F['posts'] = block
    s = json.dumps(F, indent=1, ensure_ascii=False) + '\n'
    open(OUT, 'w', encoding='utf8').write(s)
    n = sum(1 for k in block['files'] if block['files'][k])
    print('wrote posts for', len(block['files']), 'files,', n, 'with a military place')


if __name__ == '__main__':
    main()
