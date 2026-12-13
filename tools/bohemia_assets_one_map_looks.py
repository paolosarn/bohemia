#!/usr/bin/env python3
"""ASSETS ONE (12/13/26, VAMILY rule 634(d), screen law 15): WHO A BAND ON THE MAP IS, IN THE FIGHT'S OWN CURRENT LOOKS.

Paolo 12/13, a roaming band on the map drawn with the first 3-D test mannequins: 'What's up with these old ass ugly assets, bruh?'
The map drew every band of men, every crew on a job and every party with no gang from BOHEMIA_RIG_PEOPLE's thug, marksman and
poacher (COOK THREE's first 3-D tests, 10/19). The fight already dresses each faction's men in their own current looks. This
writes those looks out for the map, one small data file a modder can edit (records/target/bb/map_looks.json):

  job          the fight's default pool (a crew with no faction of its own): the rolled people the fight deals by default
  by_faction   for each band faction of records/target/bb/wild_bands.json, the looks its men wear in the fight, in the order the
               fight deals its kinds (first, early, middle, late), each kind's pool read the fight's way
               (bestiary.look_pools -> people_looks.band -> its bohemia_enemies.json row's looks -> the default pool)

Every look in records/target/BOHEMIA_DEAD_ASSETS.json is left out, so a dead look can never come back through this file.
Run it whenever ours.json, bohemia_enemies.json or wild_bands.json changes; gates/no_old_asset_gate.js says when it is stale.
  python3 tools/bohemia_assets_one_map_looks.py [--check]
"""
import json, os, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
def rd(p):
    with open(os.path.join(ROOT, p)) as f:
        return json.load(f)

def build():
    ours = rd('records/target/bb/ours.json')
    en = rd('records/target/bb/bohemia_enemies.json')
    wb = rd('records/target/bb/wild_bands.json')
    dead = set(rd('records/target/BOHEMIA_DEAD_ASSETS.json')['looks'].keys())
    pl = ours['people_looks']['value']['band']
    lp = ours['bestiary']['value'].get('look_pools', {})
    rows = {r.get('id') or r.get('type'): r for r in en['rows'] if isinstance(r, dict)}
    mixes = dict(en['mix'])
    mixes.update(ours['enemy_tiers']['value']['mix'])
    def pool(kind):
        if kind in lp and lp[kind] in pl: return pl[lp[kind]]
        if kind in pl: return pl[kind]
        if kind in rows and rows[kind].get('looks'): return rows[kind]['looks']
        return pl['default']
    def alive(L):
        return [x for x in L if x not in dead]
    out = {
        '_about': ("ASSETS ONE (12/13/26, VAMILY rule 634(d), screen law 15): who a band, a crew on a job and a party with no gang ARE on "
                   "the map, in the fight's own current looks (person_* off slices/rig_mix, the rest cut from slices/fight_rig). Written by "
                   "tools/bohemia_assets_one_map_looks.py from records/target/bb/ours.json (people_looks.band, bestiary.look_pools, "
                   "enemy_tiers.mix) and records/target/bb/bohemia_enemies.json (mix, rows' looks); no look in "
                   "records/target/BOHEMIA_DEAD_ASSETS.json is ever listed. Edit the fight's data and run the tool again."),
        'draft': True,
        'on_the_map': 3,
        'on_the_map_why': ("how many of a faction's looks the map draws its bands in (the first the fight deals it): each enemy look is its own "
                           "fight sheet, cut to its stand and walk on the phone, so the cap keeps the map from decoding every sheet of a faction"),
        'job': alive(pl['default']),
        'mechanic': alive(pl['mechanic']),
        'by_faction': {},
    }
    for k in wb['order']:
        K = wb['kinds'][k]
        fac = K.get('fac')
        if not fac or K.get('look') == 'beast':
            continue
        M = mixes.get(fac)
        seen, L = set(), []
        if M:
            for ph in ('first', 'early', 'middle', 'late'):
                for kind in M.get(ph, []):
                    for look in alive(pool(kind)):
                        if look not in seen:
                            seen.add(look); L.append(look)
        out['by_faction'][fac] = L or out['job']
    return out

def main():
    new = build()
    path = os.path.join(ROOT, 'records/target/bb/map_looks.json')
    text = json.dumps(new, indent=1) + '\n'
    if '--check' in sys.argv:
        cur = open(path).read() if os.path.exists(path) else ''
        if cur != text:
            print('map_looks.json is STALE: run python3 tools/bohemia_assets_one_map_looks.py'); sys.exit(1)
        print('map_looks.json is current'); return
    with open(path, 'w') as f:
        f.write(text)
    for fac, L in new['by_faction'].items():
        print('%-10s %2d  %s' % (fac, len(L), ' '.join(L[:6])))
    print('job        %2d  %s' % (len(new['job']), ' '.join(new['job'])))

if __name__ == '__main__':
    main()
