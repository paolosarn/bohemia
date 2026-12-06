#!/usr/bin/env python3
"""WORDS FOUR's MEASURE (12/6/26; VAMILY rules 539(c)(d), 552(d), 553(d); ask rows 960, 974, 976).

Counts, mouth by mouth, the lines that fail THE PLAIN TALK CHECK (tools/bohemia_plain_talk.py) and the share of lines that curse,
and for the fight's why line, the share by who says it. Reads the game's own data files through the one list of where every mouth
keeps its lines (records/words_two/the_mouths.py). Writes nothing unless --out is given.

   python3 tools/bohemia_words_four_measure.py                 print the table (the files on disk)
   python3 tools/bohemia_words_four_measure.py --at <commit>   the same table at an older commit (the BEFORE)
   python3 tools/bohemia_words_four_measure.py --out <path>    also write the numbers as JSON
"""
import collections, json, os, subprocess, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
sys.path.insert(0, os.path.join(ROOT, 'records', 'words_two'))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
from the_mouths import pools  # noqa: E402
import bohemia_plain_talk as PT  # noqa: E402

# WORDS FOUR's half (rule 552(e)): the fight, the map, the road events and the jobs. WORDS FIVE has the towns, shops, crew screen,
# phone and help; QUEST LINES TWO the quests.
MINE = ['fight: the why line', 'road: what the stranger says', 'road: the answer after his choice', 'road: his own buttons',
        'fight: his men mid-fight', 'fight: the survivor after', 'town: job givers at the board',
        'places: who you meet at a real place', 'map: your second']
BARKS = {'fight: his men mid-fight', 'fight: the survivor after'}
# who would curse (553(c)): raiders and gangs the most; a doc, a kid or an elder the way they really would
RAIDERS = {'brigands', 'heavies', 'takers', 'hired', 'kids', 'pit_fighters', 'boss_crews', 'water', 'keepers', 'old_order', 'house', 'casino'}


def reader(at):
    if not at:
        def J(p):
            with open(os.path.join(ROOT, p), encoding='utf-8') as f:
                return json.load(f)
        return J

    def J(p):
        return json.loads(subprocess.check_output(['git', 'show', at + ':' + p], cwd=ROOT).decode('utf-8'))
    return J


def kind_of(m):
    return 'button' if m == 'road: his own buttons' else ('bark' if m in BARKS else 'say')


def measure(J):
    P = pools(J, buttons=True, small=True)
    try:
        HIS = PT.his_lines(J)
    except Exception:   # an old commit may not have the homework yet
        HIS = set()
    out = collections.OrderedDict()
    for m, L in P.items():
        k = kind_of(m)
        F = collections.Counter()
        bad = 0
        for l in L:
            f = [] if PT.letters(l) in HIS else PT.faults(l, k)   # his own words pass (the VOTE tab's homework)
            bad += 1 if f else 0
            F.update(f)
        c = sum(1 for l in L if PT.curses(l))
        out[m] = {'mine': m in MINE, 'lines': len(L), 'fail': bad, 'faults': dict(F.most_common()), 'curse': c,
                  'curse_share': round(c / len(L), 3) if L else 0}
    # the why line by who says it
    fr = J('records/target/bb/fight_reasons.json')
    by = collections.OrderedDict()
    for r in fr['rules']:
        for side in ('them', 'ours'):
            for l in r.get(side) or []:
                key = ('them: ' + (r['who'] if isinstance(r['who'], str) else '|'.join(r['who']))) if side == 'them' else 'ours: his men'
                b = by.setdefault(key, {'lines': 0, 'curse': 0, 'fail': 0})
                b['lines'] += 1
                b['curse'] += 1 if PT.curses(l) else 0
                b['fail'] += 1 if PT.faults(l) else 0
    for b in by.values():
        b['curse_share'] = round(b['curse'] / b['lines'], 3)
    return out, by


def main():
    at = sys.argv[sys.argv.index('--at') + 1] if '--at' in sys.argv else None
    out, by = measure(reader(at))
    print('THE PLAIN TALK CHECK, mouth by mouth' + (' at ' + at if at else ' (on disk)'))
    tl = tf = tc = 0
    for m, v in out.items():
        print('  %s %-42s %5d lines  %4d fail  %4d curse (%4.1f%%)  %s' % ('*' if v['mine'] else ' ', m, v['lines'], v['fail'], v['curse'],
                                                                         100 * v['curse_share'], ' '.join('%s %d' % kv for kv in v['faults'].items())))
        if v['mine']:
            tl, tf, tc = tl + v['lines'], tf + v['fail'], tc + v['curse']
    print('  WORDS FOUR (*): %d lines, %d fail, %d curse' % (tl, tf, tc))
    print('THE WHY LINE by who says it')
    for k, v in by.items():
        print('  %-28s %3d lines  %3d fail  %3d curse (%4.1f%%)' % (k, v['lines'], v['fail'], v['curse'], 100 * v['curse_share']))
    if '--out' in sys.argv:
        p = sys.argv[sys.argv.index('--out') + 1]
        with open(os.path.join(ROOT, p), 'w', encoding='utf-8') as f:
            json.dump({'at': at or 'disk', 'mouths': out, 'why_by_who': by, 'mine': {'lines': tl, 'fail': tf, 'curse': tc}}, f, indent=1)
            f.write('\n')
    return 0


if __name__ == '__main__':
    sys.exit(main())
