"""
BOHEMIA - THE HEARTS COME HOME (SOUNDS SIX 12/6/26, VAMILY rule 532(b)).

A heart he keeps on a song (a finger on the song's name on the phone's first line, engine/bohemia_now_playing.js) is a YES in
the VOTE tab's own memory under the id 'song-heart-<the song's key, small letters, dashed>'. It leaves his phone in his next VOTE
save, and the coordinator files it in records/target/BOHEMIA_VOTE_REGISTRY.json's verdicts[] the way every card's vote is filed.
This folds those filed hearts into records/target/bb/songs.json's 'loved' (by the song's key), so the music plays them more on
any phone, a cleared one too. The newest verdict for an id wins: a later NO (or a heart taken back and filed so) takes it out.

  python3 tools/bohemia_sounds_hearts.py          # write songs.json's loved
  python3 tools/bohemia_sounds_hearts.py --check  # say what it would write; exit 1 if songs.json is behind the registry
Gate: gates/now_playing_gate.js (N1 reads songs.json whole).
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REG = os.path.join(ROOT, 'records', 'target', 'BOHEMIA_VOTE_REGISTRY.json')
SONGS = os.path.join(ROOT, 'records', 'target', 'bb', 'songs.json')
ALPHA = os.path.join(ROOT, 'slices', 'BOHEMIA_ALPHA_0_9.html')
PREFIX = 'song-heart-'


def slug(key):
    return PREFIX + re.sub(r'^-|-$', '', re.sub(r'[^a-z0-9]+', '-', key.lower()))


def keys():
    """every song key the music can name: the lib's names (MFACTIONS and MLOOPS), and the faction songs' SONG 2s"""
    s = open(ALPHA, encoding='utf-8').read()
    a, b = s.index('const MFACTIONS=['), s.index('];', s.index('const MFACTIONS=['))
    fac = re.findall(r"\{n:'([^']+)'", s[a:b])
    c = s.index('const MLOOPS=[')
    d = s.index('\n];', c)
    loops = re.findall(r"\{n:'([^']+)'", s[c:d])
    e = s.index('/*BOOK*/') + len('/*BOOK*/')
    book = json.JSONDecoder().raw_decode(s[e:])[0]   # the recorded songs THE SONGS GO IN pushes onto MLOOPS
    out = list(fac) + [f + ' (SONG 2)' for f in fac] + list(loops) + [n for n in book.get('songs', {}) if n not in loops]
    return {slug(k): k for k in out}


def main():
    reg = json.load(open(REG, encoding='utf-8'))
    by = keys()
    last = {}
    for v in reg.get('verdicts', []):
        if v and str(v.get('id', '')).startswith(PREFIX):
            last[v['id']] = v
    loved, unknown = [], []
    for vid, v in last.items():
        k = v.get('key') or by.get(vid)
        if not k:
            unknown.append(vid)
            continue
        if v.get('vote') == 'up':
            loved.append(k)
    loved.sort()
    t = json.load(open(SONGS, encoding='utf-8'))
    behind = t.get('loved', []) != loved
    print('hearts filed: %d, loved: %s%s' % (len(last), ', '.join(loved) or 'none',
                                             ('; no song for ' + ', '.join(unknown)) if unknown else ''))
    if '--check' in sys.argv:
        print('songs.json is ' + ('BEHIND the registry' if behind else 'in step with the registry'))
        sys.exit(1 if behind else 0)
    if behind:
        t['loved'] = loved
        open(SONGS, 'w', encoding='utf-8').write(json.dumps(t, indent=2, ensure_ascii=False) + '\n')
        print('wrote ' + os.path.relpath(SONGS, ROOT))


if __name__ == '__main__':
    main()
