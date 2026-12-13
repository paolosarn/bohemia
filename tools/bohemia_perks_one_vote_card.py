#!/usr/bin/env python3
"""PERKS ONE: the VOTE card perks-one-the-tree-12-13 (rule 580: a look choice is his; 580(d): a card only for a look he chooses).
INSERTED AS TEXT, never re-serialized (tools/bohemia_vote_registry_add.py's rule: every other lane's bytes stay as found).
Then: python3 tools/bohemia_vote_sort.py --ask perks-one-the-tree-12-13 look slices/bohemia_perk_tree.js slices/perk_icons_tape
  python3 tools/bohemia_perks_one_vote_card.py [sha]     (sha: the build's commit, set on the card in place when given)"""
import io, json, re, sys
P = 'records/target/BOHEMIA_VOTE_REGISTRY.json'
ID = 'perks-one-the-tree-12-13'
s = io.open(P, encoding='utf-8').read()
if ID in s:
    if len(sys.argv) > 1:
        i = s.index('"id": "' + ID + '"'); j = s.index('"sha": "', i); k = s.index('"', j + 8)   # the card's own sha, wherever --ask put its fields
        out = s[:j + 8] + sys.argv[1] + s[k:]
        json.loads(out); io.open(P, 'w', encoding='utf-8', newline='').write(out); print('sha set', sys.argv[1])
    else:
        print('already there')
    sys.exit(0)
obj = {
    "id": ID, "kind": "screen", "lane": "perks", "sha": sys.argv[1] if len(sys.argv) > 1 else "pending", "made": "12/13", "draft": True,
    "title": "THE PERK TREE, DRAWN: WHICH LOOK?",
    "said": "The perk tree is still ugly as fuck. I know you try to do some research and whatnot into the design of it. Did you come up with any solutions, bro?",
    "why": "Every perk is now a little drawing of a real thing: a fire axe, a riot shield, a hard hat, a lit molotov. The perks a man has are in color and everything else is black and white like old tape, so you see his build at a glance, the way Battle Brothers does it. One tap shows what a perk does on the phone; a second tap, or TAKE IT on the phone, takes it. B is in the game now. See it in the RUN tab: tap CREW on the phone, then STATS.",
    "options": [
        "A, THE CAMCORDER MENU: white on-screen symbols, his own in gold",
        "B, COLOR IS HIS: his perks in color, the rest black and white (keep this one)",
        "C, THE NIGHT CAMERA: a wall of green security monitors, his own lit with REC"
    ],
    "show": {"how": "image", "src": "../records/target/perks_one/THE_PERK_TREE_THREE_LOOKS.webp"},
    "before_after": {
        "before": "51 brown clay renders shrunk to 26 px on a box that ran under the phone; 24 perks he could take in loud gold boxes, the 2 he had a pale square with a dot; row 4 wrapping one square onto its own line",
        "after": "51 drawings made for the size, 34 px upright and 28 on its side, nothing under the phone; his own perks in color on a gold line, the rest black and white, what a point can take in a thin white frame; row 4 two lines of six; the card on the phone with TAKE IT",
        "scale": "1:1"
    },
    "record": "records/BOHEMIA_PERKS_ONE_THE_PERK_TREE_12_13_26.md",
    "build": "BUILD 12/13i - THE PERK TREE, DRAWN",
    "takes": {"worn": "B", "files": "slices/bohemia_perk_tree.js", "switch": "BohemiaPerkTree.take('A'|'B'|'C')"}
}
block = '\n'.join('    ' + ln for ln in json.dumps(obj, indent=1, ensure_ascii=False).split('\n'))
m = re.search(r'\n(\s*)\],\n(\s*)"verdicts"', s)
assert m, 'cannot find the end of items[]'
out = s[:m.start()] + ',\n' + block + '\n' + m.group(1) + '],\n' + m.group(2) + '"verdicts"' + s[m.end():]
json.loads(out)
io.open(P, 'w', encoding='utf-8', newline='').write(out)
print('spliced; items', len(json.loads(out)['items']))
