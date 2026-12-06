#!/usr/bin/env python3
"""EYES 7 (12/6/26): the AUTO walks summed (tools/bohemia_eyes_seven_auto.js writes <dir>/auto.json per run).
   python3 tools/bohemia_eyes_seven_auto_sum.py <crew label> <dir> [<dir> ...]
   Prints, over every fight that came: hurt and standing a round (theirs who lost health and still stand at each round's start),
   the spread (how many different men of theirs our blows landed on in a round), the leader (champion or boss if any, else the
   strongest hitter at the bell) and the rounds he stood, the melee turns that walked past a man in reach to strike another, and the
   hits to kill (rule 517) for every man of theirs who died, by kind, the strongest named."""
import json, sys, os
label, dirs = sys.argv[1], sys.argv[2:]
F = []
for d in dirs:
    p = os.path.join(d, 'auto.json')
    if not os.path.exists(p): continue
    j = json.load(open(p))
    F += [f for f in j['fights'] if f.get('A') and f['A'].get('perRound')]
R = [r for f in F for r in f['A']['perRound']]
T = [t for f in F for t in f['A'].get('turns', [])]
SP = [s[1] for f in F for s in f['A'].get('spread', [])]
print('== %s: %d fights, won %d, %d rounds' % (label, len(F), sum(1 for f in F if f['A']['result'] == 'won'), len(R)))
print('  hurt and standing a round: %.2f   (rounds with 2 or more: %d of %d; the most in one round: %d)' % (sum(r['hurt'] for r in R) / max(1, len(R)), sum(1 for r in R if r['hurt'] >= 2), len(R), max([r['hurt'] for r in R] or [0])))
print('  different men our blows landed on, a round they landed: %.2f' % (sum(SP) / max(1, len(SP))))
print('  melee turns %d: walked past one in reach to strike another %d; walked with one in reach %d; the leader in reach and another struck %d' % (len(T), sum(1 for t in T if t['past']), sum(1 for t in T if t['away']), sum(1 for t in T if t['leadLetGo'])))
for t in T:
    if t.get('eg'): print('    e.g.', t['eg'])
L = [(f['A']['leader'], f['bell']['leader'], f['A']['rounds']) for f in F if f['A'].get('leader')]
print('  the leader: %s' % ', '.join('%s (%s) fell r%s of %s' % (a['kind'], 'champion' if b['how'].startswith('champion') else 'strongest hitter', a['fellRound'], n) for a, b, n in L))
print('  the leader stood %.1f rounds of %.1f a fight (%.0f%%); champions met: %d' % (sum(a['roundsStood'] for a, b, n in L) / max(1, len(L)), sum(n for a, b, n in L) / max(1, len(L)),
      100 * sum(a['roundsStood'] for a, b, n in L) / max(1, sum(n for a, b, n in L)), sum(1 for f in F for t in f['bell']['them'] if t['champion'] or t['boss'])))
print('  ours struck down or dead: %d in %d fights' % (sum(1 for f in F for m in f['A']['oursLost'] if m['dead'] or m['down']), len(F)))
print('  the rewind checked against the live snapshot: %d of %d fights off' % (sum(1 for f in F if isinstance(f['A'].get('check'), dict) and f['A']['check'].get('mismatch')), len(F)))
D = [d for f in F for d in f['A']['dead'] if d['by'] == 'ours']
byk = {}
for d in D: byk.setdefault(d['kind'], []).append(d)
print('  HITS TO KILL (rule 517; his line: 4 to 5 for the strongest with good gear):')
for kk, v in sorted(byk.items(), key=lambda kv: -max(x['hp'] + x['arm'] for x in kv[1])):
    hs = [x['hits'] for x in v]
    print('    %-22s %2d killed  health %3d armour %3d   hits %.1f (%d to %d)   arms %s' % (kk, len(v), max(x['hp'] for x in v), max(x['arm'] for x in v), sum(hs) / len(hs), min(hs), max(hs),
          ', '.join(sorted({a for x in v for a in x['arms']}))))
if D:
    top = max(D, key=lambda x: x['hp'] + x['arm'])
    print('  the strongest killed: %s, %d health %d armour, %d hits (%s)' % (top['kind'], top['hp'], top['arm'], top['hits'], json.dumps(top['arms'])))
