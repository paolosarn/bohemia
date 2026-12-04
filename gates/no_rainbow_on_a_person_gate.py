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
  N5 WHAT IS WORN IS WHAT IS READ (CHARACTER 8, 12/4): the top, mid and coat are the outfit step's own return (what the build
     dresses and the map draws), the trousers, shoes and kit the roll's; a loud top the step swaps away is never drawn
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


def worn(p):
    """WHAT HE WEARS, not what the roll first dealt (CHARACTER 8, 12/4): the outfit step (O.outfit, the one place) may wear his
    top or coat as the same cut in another colour when two layers read as one, and the build dresses what it returns
    (records/character/rig/person_<id>.json 'worn'). town_10's roll says RED SHIRT; he is built, drawn and named in the
    BONE BUTTON-UP the step swapped it to (rule 159's own swap, 10/23). A cloth on a man is the cloth that is drawn. A roll
    the outfit step leaves alone (no top, the barber's crowd) is read as rolled. The names keep the roll's keys, so a
    debt line reads the same either way."""
    o = O.outfit(p)
    if not o: return {k: p.get(k) for k in ('top', 'coat')}
    return dict(top=o['base'], mid=o['mid'], coat=o['outer'])


def loud_cloths(p):
    own = O.gang_hue(p.get('gang') or 'Body'); out = []
    w = worn(p)
    for key, bank, nm in (('top', BA.BY, w.get('top')), ('top', BA.BY, w.get('mid')), ('coat', OU.BY, w.get('coat')),
                          ('legs', LE.BY, p.get('legs')), ('feet', LE.BY, p.get('feet'))):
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
# N5 WHAT IS WORN IS WHAT IS READ (12/4): a loud top the outfit step keeps under a coat is red; the same loud top the step swaps
# away (it reads as one with the coat) is not, because it is never drawn; a loud mid layer the step adds would be red too
kept = dict(id='planted', gang='Body', top='SIGNAL RED SHIRT', coat='BONE COCOON COAT')
swapped = dict(id='town_10', gang='Body', top='RED SHIRT', coat='OLIVE ASYM COAT')
ok('N5 what he wears is read: a loud top kept under a coat is red, one the outfit swaps away is not',
   bool(loud_cloths(kept)) and not loud_cloths(swapped) and O.outfit(swapped)['base'] != 'RED SHIRT',
   'kept %s, swapped %s -> %s' % (loud_cloths(kept), loud_cloths(swapped), (O.outfit(swapped) or {}).get('base')))
print('NO RAINBOW ON A PERSON: %d passed, %d failed (the debt: %d lines)' % (passed, len(failed), len(debt)))
sys.exit(1 if failed else 0)
