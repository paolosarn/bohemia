#!/usr/bin/env python3
"""THE TOWN WORDS ARE WHOLE ENGLISH (WORDS FIVE 12/6/26; VAMILY rules 539(d), 552(b)(d)(e), 553(c)(d); ask rows 960, 974, 976)

PAOLO 12/6: 'All the broken English in this game needs to be fixed, bro. All of it.' and 'Why is there no cursing in this game?
I told you many times, people are gonna cuss.' Rule 539(d): a gate that only shrinks, a plain-talk check over all live player-facing
text with a frozen list of the old lines that still fail; a new line that fails is refused, the list only gets shorter until it is
empty. This is WORDS FIVE's half (552(e): the towns, the shops and stalls, the crew screen, the phone and the help); WORDS FOUR's
half (the fight, the map, the road and the jobs) holds its own. The check is ONE function (tools/bohemia_words_five_plain.py check()).

THE LEGS
  W1  NO NEW BROKEN LINE: every line in this half that fails the check is on the old list (records/words_five/the_old_town_words.json).
  W2  THE OLD LIST ONLY SHRINKS: every entry is a line still in the game and still failing (a fixed or gone line comes off the
      same commit), and the list is no longer than the ratchet below (lower it when the list shrinks; it never goes up).
  W3  NOTHING BLEEPED (553(c)): no curse with stars or dashes in any line of this half.
  W4  THE MOUTHS THAT WOULD CURSE DO (553(d)): the street's people, the bar (its rumours and its news) and the keepers' town lines are
      never all clean; each has at least one line in five with a real curse in full.
  W5  NOT EVERY LINE, NEVER FOR SHOW (553(c), 467): the Elder and the help are clean (his starred Elder does not swear; a sign is not
      a mouth), and no spoken kind curses in every one of its lines (467 amended: most people curse, the ones who would not stay clean).
  W6  SPANGLISH IS RARE (Paolo 11/3: 'it should really be like 15%'): at most 15% of the spoken lines in this half carry Spanish, and
      the player's own lines on the lot carry none (9/21).
  W7  NEVER 'IT PAYS' (470(g)) anywhere in this half.
  W8  ONE CHECK FOR EVERY MOUTH (539(d), shared with WORDS FOUR): every spoken line of this half's data files and the street also passes
      WORDS FOUR's faults() (tools/bohemia_plain_talk.py), the check its half is held to (a sign or a label is held by W1 alone).
  P   PLANTS on copies: a new clipped line, a new 'it pays', a bleep, a fixed line left on the old list, an all-clean street, a cursing
      Elder, Spanish in the player's mouth, a ratchet raised: each caught; and one good new line (whole, cursing where a person would)
      passes every leg.

   python3 gates/the_town_words_are_whole_english_gate.py
Record: records/BOHEMIA_WORDS_FIVE_THE_TOWN_VOICE_12_6_26.md
"""
import copy, json, os, re, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
import bohemia_words_five_plain as W  # noqa: E402
import bohemia_plain_talk as PT  # noqa: E402   (WORDS FOUR's check, 12/6)

RATCHET = 0   # the old list's length may only go down: lower this the commit the list shrinks (12/6 build one: 0, every failing line fixed)
SETTLE = 'slices/BOHEMIA_SETTLEMENT_SCREEN.html'


def street_lines():
    src = open(os.path.join(ROOT, SETTLE), encoding='utf-8').read()
    m = re.search(r'var STREET_LINES = \[(.*?)\];', src, re.S)
    return [json.loads(x) for x in re.findall(r'"(?:[^"\\]|\\.)*"', m.group(1))] if m else []


def judge(L, old, street, ratchet):
    R = {k: [] for k in ('W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8')}
    failing = {}
    for x in L:
        why = W.check(x['line'])
        if why:
            failing.setdefault(x['line'], (x, why))
    oldset = set(old.get('lines') or [])
    for line, (x, why) in failing.items():
        if line not in oldset:
            R['W1'].append('%s %s (%s): "%s"' % (x['file'].split('/')[-1], x['where'], ','.join(why), line[:70]))
    live = set(x['line'] for x in L)
    for line in oldset:
        if line not in live:
            R['W2'].append('on the old list but no longer in the game (take it off): "%s"' % line[:60])
        elif line not in failing:
            R['W2'].append('on the old list but it passes now (take it off): "%s"' % line[:60])
    if len(oldset) > ratchet:
        R['W2'].append('the old list holds %d lines, the ratchet allows %d' % (len(oldset), ratchet))
    if old.get('count') != len(old.get('lines') or []):
        R['W2'].append('the old list says count %s but holds %d lines' % (old.get('count'), len(old.get('lines') or [])))
    for x in L:
        if W.BLEEP.search(x['line']):
            R['W3'].append('%s: "%s"' % (x['who'], x['line'][:60]))
        if W.PAYS.search(x['line']):
            R['W7'].append('%s: "%s"' % (x['who'], x['line'][:60]))
    kinds = {'the street': street, 'the bar': [x['line'] for x in L if x['who'] == 'the bar' and x['file'].endswith('.json')],
             'a keeper': [x['line'] for x in L if x['who'] == 'a keeper' and x['file'].endswith('.json')]}
    share = {}
    for k, lines in kinds.items():
        n = sum(1 for l in lines if W.CURSES.search(l))
        share[k] = (n, len(lines))
        if not lines or n * 5 < len(lines):
            R['W4'].append('%s: %d of %d lines curse (at least one in five)' % (k, n, len(lines)))
        if len(lines) >= 3 and n == len(lines):
            R['W5'].append('%s: all %d lines curse (not every line, 553(c))' % (k, len(lines)))
    for x in L:
        if x['who'] in ('the elder', 'the help') and W.CURSES.search(x['line']):
            R['W5'].append('%s curses: "%s"' % (x['who'], x['line'][:60]))
    spoken = [x for x in L if x['who'] in W.SPOKEN] + [{'line': l, 'who': 'the street'} for l in street]
    sp = sum(1 for x in spoken if W.SPANISH.search(x['line']))
    share['spanish'] = (sp, len(spoken))
    if spoken and sp * 100 > 15 * len(spoken):
        R['W6'].append('%d of %d spoken lines carry Spanish (15%% at most)' % (sp, len(spoken)))
    for x in L:
        if x['who'] == 'a man on the lot' and W.SPANISH.search(x['line']):
            R['W6'].append('the player says Spanish on the lot: "%s"' % x['line'][:60])
    for l in [x['line'] for x in L if x['file'].endswith('.json') and x['who'] in W.SPOKEN] + list(street):
        f = PT.faults(l, 'say')
        if f:
            R['W8'].append('%s: "%s"' % (','.join(f), l[:60]))
    return R, share


def main():
    passed, failed = [0], [0]

    def ok(name, good, why=''):
        print(('  ok   ' if good else '  FAIL ') + name + (('  [' + why + ']') if why else ''))
        (passed if good else failed)[0] += 1

    L = W.lines()
    old = json.load(open(os.path.join(ROOT, W.OLD), encoding='utf-8'))
    street = street_lines()
    R, share = judge(L, old, street, RATCHET)
    print('WORDS FIVE\'S HALF: %d lines; the old list %d (ratchet %d); curses: street %d/%d, bar %d/%d, keepers %d/%d; Spanish %d/%d spoken' % (
        len(L), len(old.get('lines') or []), RATCHET, share['the street'][0], share['the street'][1], share['the bar'][0], share['the bar'][1],
        share['a keeper'][0], share['a keeper'][1], share['spanish'][0], share['spanish'][1]))
    ok('W1 NO NEW BROKEN LINE: every failing line in the towns, shops, phone and help is an old one', not R['W1'], '; '.join(R['W1'][:4]))
    ok('W2 THE OLD LIST ONLY SHRINKS: every entry still in the game and still failing, within the ratchet', not R['W2'], '; '.join(R['W2'][:4]))
    ok('W3 NOTHING BLEEPED', not R['W3'], '; '.join(R['W3'][:3]))
    ok('W4 THE MOUTHS THAT WOULD CURSE DO: the street, the bar, the keepers, one line in five at least', not R['W4'], '; '.join(R['W4'][:3]))
    ok('W5 NOT EVERY LINE, NEVER FOR SHOW: the Elder and the help clean, no kind curses in every line', not R['W5'], '; '.join(R['W5'][:3]))
    ok('W6 SPANGLISH IS RARE: 15% of spoken lines at most, none in the player\'s mouth', not R['W6'], '; '.join(R['W6'][:3]))
    ok('W7 NEVER \'IT PAYS\'', not R['W7'], '; '.join(R['W7'][:3]))
    ok('W8 ONE CHECK FOR EVERY MOUTH: the spoken lines pass WORDS FOUR\'s faults() too', not R['W8'], '; '.join(R['W8'][:3]))

    # ---------- plants, on copies ----------
    caught = []
    def run(Lp=None, oldp=None, streetp=None, rat=RATCHET):
        return judge(Lp if Lp is not None else copy.deepcopy(L), oldp if oldp is not None else copy.deepcopy(old),
                     streetp if streetp is not None else list(street), rat)[0]
    shop = {'file': SETTLE, 'where': 'plant', 'who': 'the town screen'}
    caught.append(('a new clipped line', bool(run(L + [dict(shop, line='On a belt. Let go, it fights.')])['W1'])))
    caught.append(('a new it pays', bool(run(L + [dict(shop, who='a keeper', line='Clear the lot and it pays well.')])['W7'])))
    caught.append(('a bleep', bool(run(L + [dict(shop, who='the bar', line='Those f***ing dogs again.')])['W3'])))
    o2 = copy.deepcopy(old); o2['lines'] = list(o2.get('lines') or []) + ["There's nothing left on this lot. You took it all."]; o2['count'] = len(o2['lines'])
    caught.append(('a fixed line left on the old list', bool(run(oldp=o2, rat=99)['W2'])))
    caught.append(('a street that curses in every line', bool(run(streetp=[l + ' Fuck.' for l in street])['W5'])))
    caught.append(('an all-clean street', bool(run(streetp=[re.sub(W.CURSES, 'darn', l) for l in street])['W4'])))
    caught.append(('a cursing Elder', bool(run(L + [dict(shop, who='the elder', line='Keep your fucking guns down in my town.')])['W5'])))
    caught.append(('Spanish in the player\'s mouth', bool(run(L + [dict(shop, who='a man on the lot', line='Nada here, mijo. We dug for four hours.')])['W6'])))
    o3 = copy.deepcopy(old); o3['lines'] = list(o3.get('lines') or []) + ['plant %d' % i for i in range(RATCHET + 1)]; o3['count'] = len(o3['lines'])
    caught.append(('a spoken line WORDS FOUR\'s check refuses', bool(run(streetp=list(street) + ['ROAD CREW AT THE WASH AGAIN TONIGHT.'])['W8'])))
    caught.append(('the old list grown past the ratchet', bool(run(oldp=o3)['W2'])))
    missed = [n for n, c in caught if not c]
    ok('P  the plants are caught (%d of %d): ' % (len(caught) - len(missed), len(caught)) + ', '.join(n for n, _ in caught), not missed, ('MISSED: ' + ', '.join(missed)) if missed else '')
    good = "Those motherfuckers took the corner again. Stay off that street tonight."
    Rg = run(L + [dict(shop, who='the bar', line=good)])
    bad = [k + ': ' + v[0] for k, v in Rg.items() if v]
    ok('P  ONE GOOD NEW LINE passes every leg: whole, plain, cursing where a person would', not bad, ' | '.join(bad))
    print('\n=== THE TOWN WORDS ARE WHOLE ENGLISH: %d passed, %d failed ===' % (passed[0], failed[0]))
    return 1 if failed[0] else 0


if __name__ == '__main__':
    sys.exit(main())
