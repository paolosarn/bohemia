#!/usr/bin/env python3
"""BOHEMIA - ONE FIGHT SONG: THE VOTE CARD (SOUNDS NINE 12/11/26; VAMILY rule 587(d): 'It goes in the VOTE tab as two or three takes of
the same song (rule 580: a sound choice is his); the best-measured take plays in every fight from the round it is made, and his vote
swaps it'). INSERT, DO NOT RE-SERIALIZE (tools/bohemia_vote_registry_add.py's rule): the card goes in as text at the end of items[],
every other lane's bytes as they were. Then: python3 tools/bohemia_vote_sort.py --ask sounds9-one-fight-song-12-11 sound <the takes>.

  python3 tools/bohemia_sounds_one_fight_song_register.py [--sha SHA]
"""
import io, json, re, sys

P = 'records/target/BOHEMIA_VOTE_REGISTRY.json'
ID = 'sounds9-one-fight-song-12-11'
s = io.open(P, encoding='utf-8').read()
sha = sys.argv[sys.argv.index('--sha') + 1] if '--sha' in sys.argv else None
if ID in s:
    if sha:
        a = s.index('"id": "' + ID + '"')
        m = re.compile(r'"sha": "[^"]*"').search(s, a)
        s = s[:m.start()] + '"sha": "' + sha + '"' + s[m.end():]
        json.loads(s)
        io.open(P, 'w', encoding='utf-8', newline='').write(s)
        print('sha set', sha)
    else:
        print('already there')
    sys.exit(0)
I = json.load(open('slices/vote/songs/one_fight_song/index.json'))
obj = {
    "id": ID, "kind": "song", "lane": "sounds 9", "sha": sha or "pending", "made": "12/11", "draft": True,
    "title": "ONE FIGHT SONG: EVERY FIGHT NOW PLAYS THE SAME ONE SONG, YOUR SLOW BLEED MADE DARKER, IN THREE TAKES",
    "said": "We need one morbid sounding, realistic, like if you don't succeed you're gonna get your limbs chopped off... I don't want no fucking whistles and Christmas sounding bullshit going on in the background.",
    "why": "Every fight now plays the same one song, TOURNIQUET, your SLOW BLEED made darker with low drums, a heartbeat, metal being dragged and a drone that never settles, and no whistles or bells. You hear it here in the VOTE tab, all three takes and BEFORE, and in every fight in the demo (take " + I['plays'] + " plays until you pick).",
    "options": ["A, take A: the drums", "B, take B: the saw", "C, take C: the heart"],
    "show": {"how": "page", "src": "BOHEMIA_ONE_FIGHT_SONG_12_11_26.html"},
    "before_after": {
        "before": "a fight played whatever song you walked in on (on a gang's ground a random one of your road songs), so a fight never sounded like a fight; some of them were the bright ones you killed",
        "after": "every fight plays TOURNIQUET from its own first bar, on the next bar line after the fight opens (before the board on a computer and a slow phone): your SLOW BLEED's own tune, bass and key, played on a low bowed string over war drums, a heartbeat, a blade dragged on steel and a drone of G and A flat that never resolves; their turn level 2, your turn level 3 with a hit; after the fight another of your songs; nothing recorded, nothing that whistles or rings",
        "scale": "the card page at a phone upright (390 x 844) and a cheap laptop (1366 x 768): records/target/SOUNDS_NINE_ONE_FIGHT_SONG_12_11_phone.webp, records/target/SOUNDS_NINE_ONE_FIGHT_SONG_12_11_laptop.webp"},
    "record": "records/BOHEMIA_SOUNDS_NINE_ONE_FIGHT_SONG_12_11_26.md",
    "build": "BUILD 12/11a - ONE FIGHT SONG: EVERY FIGHT PLAYS TOURNIQUET",
}
block = '\n'.join('  ' + ln for ln in json.dumps(obj, indent=1, ensure_ascii=False).split('\n'))
m = re.search(r'\n(\s*)\],\n(\s*)"verdicts"', s)
assert m, 'cannot find the end of items[]'
out = s[:m.start()] + ',\n' + block + '\n' + m.group(1) + '],\n' + m.group(2) + '"verdicts"' + s[m.end():]
json.loads(out)
io.open(P, 'w', encoding='utf-8', newline='').write(out)
print('spliced; items', len(json.loads(out)['items']))
