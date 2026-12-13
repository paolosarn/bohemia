#!/usr/bin/env python3
"""THE OLD WORDS SHRINK (WORDS FOUR 12/6/26; VAMILY rules 539(d), 552(d), 553(d), 537(e); ask rows 960, 974, 976, 958)

PAOLO 12/6: 'All the broken English in this game needs to be fixed, bro. All of it.' / 'Why is there no cursing in this game?'
Research first (rule 556): records/BOHEMIA_WORDS_FOUR_HOW_PEOPLE_TALK_THE_RESEARCH_12_6_26.md.

THE PARTS
  THE CHECK   tools/bohemia_plain_talk.py: the one place that says a line is plain, whole English (no sentence of four words without a
              verb, no lanes' shorthand, not too long, no repeated clause, eighth-grade, never 'it pays', never 'Las Vegas', no dash,
              no bleep, no Spanish in his buttons, not on the hand list of riddles) and whether it curses in full.
  THE MOUTHS  records/words_two/the_mouths.py: where every counted mouth keeps its lines. This gate holds WORDS FOUR's half (rule
              552(e)): the fight's why line and his men's talk, the road (the stranger, the answer, his own buttons), the job board,
              who you meet at a real place, his second on the map.
  THE LIST    records/words_four/the_old_lines_that_fail.json: every OLD line of those mouths that still fails the check, frozen
              when this gate was built. It may only get shorter: its size may never pass the pin below, a line on it that is gone
              from the game must come off it, and nothing is ever added.

THE LEGS
  O1  THE LIST ONLY SHRINKS: the list is no longer than OLD_PIN; no line on it is gone from the game (a fixed line comes off).
  O2  A NEW LINE THAT FAILS IS REFUSED: every line in these mouths that fails the check is on the list (an old one, waiting).
  O3  THEY CURSE WHERE A PERSON WOULD (553(d)): every mouth that is rewritten (REWRITTEN below, which only grows) carries curses at
      or above its floor; in the why line every group of raiders and gangs curses, his men curse, and no group of four lines or
      more curses in every line (never every line, never for show).
  O4  THE MOUTHS NOT YET REWRITTEN are listed with their share, so the next round knows (it does not fail).
  P   PLANTS on copies: a dropped-verb line, the lanes' shorthand, his rocks line, 'it pays', a bleep, a long run-on, his button in
      Spanish (each caught by the check); a new failing line in the why table (O2); a line added to the list (O1); a road crew gone
      all clean (O3); and his own line from THE VOICE ('Hey bro, I haven't eaten in two fucking days...') passing clean.
   python3 gates/the_old_words_shrink_gate.py           the gate (seconds)
   python3 gates/the_old_words_shrink_gate.py --freeze  write the list from the game as it stands (once, 12/6; prints the pin)
"""
import collections, copy, json, os, re, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
sys.path.insert(0, os.path.join(ROOT, 'records', 'words_two'))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
from the_mouths import pools  # noqa: E402
import bohemia_plain_talk as PT  # noqa: E402

LIST = 'records/words_four/the_old_lines_that_fail.json'
OLD_PIN = 51      # the list's size when it was frozen (12/6); lower it as the list shrinks, never raise it (67 -> 63 WORDS SIX 12/8: the two plant men rewritten whole, and two places' lines already gone from the game, pruned)   # SWEEP FOUR 12/13: 63 -> 51, the list frozen again from the game after the job givers' 'it pays' lines were rewritten (19 lines)
MINE = ['fight: the why line', 'fight: his men mid-fight', 'fight: the survivor after', 'road: what the stranger says',
        'road: the answer after his choice', 'road: his own buttons', 'town: job givers at the board',
        'places: who you meet at a real place', 'map: your second']
BARKS = {'fight: his men mid-fight', 'fight: the survivor after'}
# a mouth enters REWRITTEN the round WORDS FOUR rewrites it, with the floor of lines that curse it was shipped above; it never leaves
REWRITTEN = {'fight: the why line': 0.40, 'road: what the stranger says': 0.25, 'road: the answer after his choice': 0.05,
             'fight: his men mid-fight': 0.06, 'fight: the survivor after': 0.02,
             'map: your second': 0.2}
RAIDERS = ['brigands', 'heavies', 'kids', 'keepers', 'water', 'house', 'watch', 'machines', 'men']


def J(p):
    with open(os.path.join(ROOT, p), encoding='utf-8') as f:
        return json.load(f)


def kind(m):
    return 'button' if m == 'road: his own buttons' else ('bark' if m in BARKS else 'say')


def game_now():
    P = pools(J, buttons=True, small=True)
    return collections.OrderedDict((m, list(P.get(m) or [])) for m in MINE)


def why_by_group(fr):
    by = collections.OrderedDict()
    for r in fr['rules']:
        for side in ('them', 'ours'):
            for l in r.get(side) or []:
                ws = r['who'] if isinstance(r['who'], list) else [r['who']]
                for w in (ws if side == 'them' else ['his men']):
                    by.setdefault(w, []).append(l)
    return by


letters = PT.letters


def his_lines():
    return PT.his_lines(J)


HIS = None


def judge(game, lst, fr):
    global HIS
    if HIS is None:
        HIS = his_lines()
    R = {k: [] for k in ('O1', 'O2', 'O3')}
    L = lst.get('mouths') or {}
    n = sum(len(v) for v in L.values())
    if n > OLD_PIN:
        R['O1'].append('the list holds %d lines, more than the pin %d (a line was added)' % (n, OLD_PIN))
    for m, v in L.items():
        G = collections.Counter(game.get(m) or [])
        for l in v:
            if not G[l]:
                R['O1'].append('%s: a line on the list is gone from the game, take it off: "%s"' % (m, l[:60]))
    for m, v in game.items():
        S = set(L.get(m) or [])
        for l in v:
            f = PT.faults(l, kind(m))
            if f and l not in S and letters(l) not in HIS:
                R['O2'].append('%s: a new line fails (%s): "%s"' % (m, ', '.join(f), l[:70]))
    for m, floor in REWRITTEN.items():
        v = game.get(m) or []
        c = sum(1 for l in v if PT.curses(l))
        if not v or c / len(v) < floor:
            R['O3'].append('%s: %d of %d lines curse, under its floor %d%%' % (m, c, len(v), round(100 * floor)))
    by = why_by_group(fr)
    for g, v in by.items():
        c = sum(1 for l in v if PT.curses(l))
        if (g in RAIDERS or g == 'his men') and c == 0:
            R['O3'].append('the why line: %s never curse in %d lines' % (g, len(v)))
        if len(v) >= 4 and c == len(v):
            R['O3'].append('the why line: %s curse in every one of %d lines (never every line)' % (g, len(v)))
    return R, n


def main():
    game = game_now()
    if '--freeze' in sys.argv:
        out = collections.OrderedDict()
        for m, v in game.items():
            hl = his_lines()
            bad = [l for l in v if PT.faults(l, kind(m)) and letters(l) not in hl]
            if bad:
                out[m] = bad
        n = sum(len(v) for v in out.values())
        doc = collections.OrderedDict([('draft', False), ('made', '12/6'), ('by', 'WORDS FOUR, gates/the_old_words_shrink_gate.py --freeze'),
               ('_about', 'THE OLD LINES THAT STILL FAIL (rules 539(d), 552(d)): every line of WORDS FOUR\'s mouths that fails the plain talk '
                          'check (tools/bohemia_plain_talk.py) on the day the gate was built. A line comes off when it is rewritten; nothing is '
                          'ever added; the gate pins the size. Empty is the goal.'),
               ('count', n), ('mouths', out)])
        os.makedirs(os.path.join(ROOT, os.path.dirname(LIST)), exist_ok=True)
        with open(os.path.join(ROOT, LIST), 'w', encoding='utf-8') as f:
            json.dump(doc, f, indent=1, ensure_ascii=False)
            f.write('\n')
        print('frozen: %d old lines that fail; set OLD_PIN = %d' % (n, n))
        return 0
    if '--prune' in sys.argv:   # a rewrite took old lines out of the game: take them off the list (never adds; prints the new pin)
        lst = J(LIST)
        for m in list((lst.get('mouths') or {}).keys()):
            G = collections.Counter(game.get(m) or [])
            lst['mouths'][m] = [l for l in lst['mouths'][m] if G[l] and PT.faults(l, kind(m))]
            if not lst['mouths'][m]:
                del lst['mouths'][m]
        lst['count'] = sum(len(v) for v in lst['mouths'].values())
        with open(os.path.join(ROOT, LIST), 'w', encoding='utf-8') as f:
            json.dump(lst, f, indent=1, ensure_ascii=False)
            f.write('\n')
        print('pruned: %d old lines still fail; lower OLD_PIN to %d' % (lst['count'], lst['count']))
        return 0
    passed, failed = [0], [0]

    def ok(name, good, why=''):
        print(('  ok   ' if good else '  FAIL ') + name + (('  [' + why + ']') if why else ''))
        (passed if good else failed)[0] += 1

    lst, fr = J(LIST), J('records/target/bb/fight_reasons.json')
    R, n = judge(game, lst, fr)
    total = sum(len(v) for v in game.values())
    ok('O1 THE LIST ONLY SHRINKS: %d old lines still fail (pin %d), none of them gone from the game' % (n, OLD_PIN), not R['O1'], '; '.join(R['O1'][:3]))
    ok('O2 A NEW LINE THAT FAILS IS REFUSED: %d lines in %d mouths, every failing one an old one on the list' % (total, len(game)), not R['O2'], '; '.join(R['O2'][:3]))
    by = why_by_group(fr)
    share = ', '.join('%s %d/%d' % (g, sum(1 for l in v if PT.curses(l)), len(v)) for g, v in by.items())
    ok('O3 THEY CURSE WHERE A PERSON WOULD: rewritten mouths at their floor; the why line by who says it: ' + share, not R['O3'], '; '.join(R['O3'][:3]))
    owed = ['%s %d/%d curse, %d fail' % (m, sum(1 for l in v if PT.curses(l)), len(v), len((lst.get('mouths') or {}).get(m) or []))
            for m, v in game.items() if m not in REWRITTEN]
    ok('O4 NOT YET REWRITTEN (owed, not failing): ' + '; '.join(owed), True)
    # ---------- the plants ----------
    caught = []
    for name, line, k, want in [('a dropped verb', 'Two days no food.', 'say', 'no_verb'),
                                ('the lanes\' shorthand', 'ON A BELT. LET GO, IT FIGHTS.', 'say', 'shorthand'),
                                ('his rocks line', 'They sent grown men after kids, and we still have more rocks.', 'say', 'riddle'),
                                ('it pays', 'Walk to both and back, and it pays {pay} batteries.', 'say', 'it_pays'),
                                ('a bleep', 'Get the f*** out of my face.', 'say', 'bleep'),
                                ('a run-on', 'We walked the whole way out here from the dam and back again along the wash past the two pump posts and the cut.', 'say', 'long'),
                                ('his button in Spanish', 'Gracias, give him the food.', 'button', 'spanish')]:
        caught.append((name, want in PT.faults(line, k)))
    g = copy.deepcopy(game)
    g['fight: the why line'].append('Two days no food, so the cart.')
    caught.append(('a new failing why line', bool(judge(g, lst, fr)[0]['O2'])))
    l2 = copy.deepcopy(lst)
    l2.setdefault('mouths', {}).setdefault('fight: the why line', []).append('a line slipped onto the list')
    caught.append(('a line added to the list', bool(judge(game, l2, fr)[0]['O1'])))
    f2 = copy.deepcopy(fr)
    for r in f2['rules']:
        if 'brigands' in (r['who'] if isinstance(r['who'], list) else [r['who']]):
            r['them'] = ['This is our road, and your cart is the toll.' for _ in r.get('them') or []]
    caught.append(('a road crew gone all clean', bool(judge(game, lst, f2)[0]['O3'])))
    his = "Hey bro, I haven't eaten in two fucking days. My brother hasn't eaten in three fucking days, man. Can you guys please help me and my brother out? I know how to shine and clean some of your equipment I see."
    caught.append(('his own line passes clean', not PT.faults(his) and PT.curses(his)))
    missed = [n for n, c in caught if not c]
    ok('P  the plants are caught (%d of %d): ' % (len(caught) - len(missed), len(caught)) + ', '.join(n for n, _ in caught), not missed, ('MISSED: ' + ', '.join(missed)) if missed else '')
    print('\n=== THE OLD WORDS SHRINK: %d passed, %d failed ===' % (passed[0], failed[0]))
    return 1 if failed[0] else 0


if __name__ == '__main__':
    sys.exit(main())
