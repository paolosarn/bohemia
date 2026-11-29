#!/usr/bin/env python3
"""NO RAINBOW ON A PERSON (CHARACTER 5, 11/29/26; VAMILY rule 159, Paolo 10/24, LOCKED: 'it's an economic apocalypse... there shouldn't
be so much colour'; COLOUR IS TERRITORY: a gang wears its own colour). A LAW WITHOUT A MACHINE GATE IS NOT ENFORCED: rule 159 had legs
for the towns and the buildings, none for the people. The outfit step already never SWAPS to a loud cloth
(tools/bohemia_character_the_outfit.py contrast_pick), but the rolls dealt before 10/24 still carry loud cloth, and nothing stopped a
new roll from dealing more.

WHAT IT HOLDS, with the outfit step's own two tests (one place: loud() and gang_hue(), imported, never copied):
  N1 every roll a person is built from parses (RUN TWO's people, the nine enemies, the champions, the rare men, the powered arm's men)
  N2 NO NEW LOUD CLOTH: a top, coat, trousers, shoes or kit piece that is loud and not its wearer's gang's own colour is red unless it
     is a line of the frozen debt (gates/BOHEMIA_NO_RAINBOW_ON_A_PERSON_DEBT.json, 19 lines on 11/29, each a man and the cloth)
  N3 THE DEBT ONLY SHRINKS: a debt line no longer loud on its man (re-dressed, or his gang now owns the colour) must be struck from the
     file the same commit, so the number can only go down
  N4 PLANTED: a town man in a GRASS WRAP COAT turns N2 red; a Remnants man in it does not (it is the Remnants' own green)
    python3 gates/no_rainbow_on_a_person_gate.py
"""
import json, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
ROLLS = ['records/run2/BOHEMIA_RUN2_THE_PEOPLE_ROLL.json', 'records/character/BOHEMIA_THE_NINE_ENEMIES_ROLL.json',
         'records/character/BOHEMIA_THE_CHAMPIONS_ROLL.json', 'records/hires/BOHEMIA_HIRES_THE_RARE_ROLL.json',
         'records/character/BOHEMIA_THE_POWERED_ARM_ROLL.json']
DEBT = os.path.join(ROOT, 'gates/BOHEMIA_NO_RAINBOW_ON_A_PERSON_DEBT.json')
passed, failed = 0, []


def ok(name, cond, detail=''):
    global passed
    if cond: passed += 1; print('  ok  ', name)
    else: failed.append(name); print('  FAIL', name, ('  [%s]' % detail) if detail else '')


import bohemia_character_the_outfit as O, bohemia_character_garments_base as BA, bohemia_character_garments_outer as OU   # noqa: E402
import bohemia_character_garments_legs as LE, bohemia_character_garments_gear as GE   # noqa: E402


def loud_cloths(p):
    own = O.gang_hue(p.get('gang') or 'Body'); out = []
    for key, bank in (('top', BA.BY), ('coat', OU.BY), ('legs', LE.BY), ('feet', LE.BY)):
        nm = p.get(key)
        if nm and nm in bank and O.loud(bank[nm]) and not own(bank[nm]): out.append('%s %s' % (key, nm))
    for k in p.get('kit') or []:
        if k in GE.BY and O.loud(GE.BY[k]) and not own(GE.BY[k]): out.append('kit %s' % k)
    return out


now = set(); parsed = 0
for rp in ROLLS:
    try: R = json.load(open(os.path.join(ROOT, rp))); parsed += 1
    except (OSError, ValueError): continue
    for p in R:
        for c in loud_cloths(p): now.add('%s | %s | %s' % (os.path.basename(rp), p['id'], c))
ok('N1 every roll a person is built from parses', parsed == len(ROLLS), '%d of %d' % (parsed, len(ROLLS)))
debt = set(json.load(open(DEBT))['lines'])
new = sorted(now - debt)
ok('N2 no new loud cloth on a person outside his gang\'s colour (%d now, all in the debt)' % len(now), not new, '; '.join(new))
gone = sorted(debt - now)
ok('N3 the debt only shrinks: every debt line is still loud on its man (strike the ones fixed)', not gone, '; '.join(gone))
town = dict(id='planted', gang='Body', coat='GRASS WRAP COAT'); rem = dict(id='planted', gang='Remnants', coat='GRASS WRAP COAT')
ok('N4 planted: a town man in a grass coat is red, a Remnants man in it is not (their own green)', bool(loud_cloths(town)) and not loud_cloths(rem))
print('NO RAINBOW ON A PERSON: %d passed, %d failed (the debt: %d lines)' % (passed, len(failed), len(debt)))
sys.exit(1 if failed else 0)
