#!/usr/bin/env python3
"""THE PLACES BESIDE A TOWN (WORLD TWENTY-FOUR, 12/4/26; WORLD 22's NEXT (1), VAMILY rules 503 (Paolo 12/1: 'Not all cities and
settlements have the same stuff... That's why you want to go explore'), 504(a) ('plus one per attached place'), 499(h) (Battle Brothers
first, then ours), 495(b) (one thing, one place)).

Battle Brothers builds small places OUTSIDE a settlement (a watchtower, a smelter, a pig farm, a lumber camp): its 'attached locations'.
Each one, while it works, lets one more man stand in the town's hall (settlement.nut: the roster's maximum is the size's minimum plus one
per active attached location), adds 3% to everything the town charges and pays (the Game Guide), and changes what its shops and its
market carry (bb_all/1765_Settlements and attached locations.txt). How many a place may keep is its file's cap (AttachedLocationsMax:
small 3, medium 4, large forts 5, large villages 6, plus the harbor's dock on the coast).

This tool reads the coordinator's count of Battle Brothers' own settlement files (records/BOHEMIA_BATTLE_BROTHERS_THE_TOWN_MIX_12_1_26.md
section 5, every attached place of every northern file with its chance AFTER the cap) and writes records/target/bb/town_mix.json
'attached': the cap, each file's places in the record's order with the record's chance, and the RAW chance this tool fits so that
rolling them in that order and stopping at the cap gives back exactly the record's chance (the record keeps the chances after the cap,
not the order the file calls them in: the record's order, highest first, stands in, and the cap cuts the last ones as it cuts the last
calls in the file). engine/bohemia_town_mix.js attached() rolls it once a game; posts() (CAMP FIVE's watch, the dog's door) is its
military part, so the town rolls its places once.

Run: python3 tools/bohemia_world24_attached_places.py [check|table]   (table: the record's s3, what each does, and the mean a file keeps)
"""
import json, re, sys, os

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
REC = os.path.join(ROOT, 'records', 'BOHEMIA_BATTLE_BROTHERS_THE_TOWN_MIX_12_1_26.md')
OUT = os.path.join(ROOT, 'records', 'target', 'bb', 'town_mix.json')

MILITARY = ['wooden_watchtower', 'stone_watchtower', 'fortified_outpost', 'militia_trainingcamp']
IDS = {'militia training camp': 'militia_trainingcamp'}

# OURS (draft:true): what each place is in the Las Vegas valley after the dollar died (realism first: the scrap, the wrecks, the casino
# farms), in his words; 'the' because the keeper says it about the place he can see from his door
WORDS = {
    'wooden_watchtower': 'the lookout tower', 'stone_watchtower': 'the concrete guard tower', 'fortified_outpost': 'the walled checkpoint',
    'militia_trainingcamp': 'the militia camp', 'ore_smelters': 'the scrap smelter', 'blast_furnace': 'the foundry',
    'workshop': 'the machine shop', 'leather_tanner': 'the tannery', 'surface_iron_vein': 'the car crusher',
    'surface_copper_vein': 'the wire strippers', 'fletchers_hut': 'the reloading bench', 'herbalists_grove': 'the herb garden',
    'wheat_fields': 'the wheat field', 'orchard': 'the orchard', 'pig_farm': 'the pig farm', 'goat_herd': 'the goat pens',
    'beekeeper': 'the beehives', 'fishing_huts': 'the fish ponds', 'gatherers_hut': 'the foragers', 'hunters_cabin': "the hunters' camp",
    'mushroom_grove': 'the mushroom cellar', 'trapper': 'the trappers', 'lumber_camp': 'the house wreckers', 'peat_pit': 'the charcoal pit',
    'brewery': 'the brewery', 'winery': 'the still', 'dye_maker': 'the dye works', 'wool_spinner': 'the sewing room',
    'amber_collector': 'the glass pickers', 'salt_mine': 'the salt dig', 'gem_mine': 'the turquoise dig', 'harbor': 'the dock',
}
# what each does in Battle Brothers (the wiki's page, read 12/4), for the lane that owns it: the shops' stock is ARMORY's, the market's
# goods ECONOMY's, the recruits' trades PEOPLE's. Every one of them, working, is +1 man at the hall and +3% on the town's prices (built)
DOES = {
    'wooden_watchtower': 'militia, deserters and old soldiers come looking for work; the town fields one more patrol',
    'stone_watchtower': 'militia, deserters and old soldiers come looking for work; the town fields one more patrol; its market sometimes sells a war dog (CAMP FIVE)',
    'fortified_outpost': 'militia, deserters, old soldiers, sellswords and hedge knights come looking; one more patrol; its market sometimes sells a war dog (CAMP FIVE)',
    'militia_trainingcamp': 'militia, deserters and old soldiers come looking for work; the town fields one more patrol',
    'ore_smelters': "the gun shop gets its best pieces: the greatsword's second roll (R 45, ARMORY's shop_odds)",
    'blast_furnace': 'the armour shop makes heavy armour', 'leather_tanner': 'more light armour at the armour shop',
    'surface_iron_vein': 'a wider choice of weapons at the gun shop', 'surface_copper_vein': 'copper to trade',
    'workshop': 'tools and supplies at the market', 'fletchers_hut': 'rounds at the market', 'herbalists_grove': 'medicine at the market',
    'wheat_fields': 'grain and bread; farmhands come looking', 'orchard': 'dried fruit', 'pig_farm': 'smoked ham; farmhands come looking',
    'goat_herd': 'goat cheese', 'beekeeper': 'mead; farmhands come looking', 'fishing_huts': 'dried fish and throwing nets; fishermen come looking',
    'gatherers_hut': 'roots and berries', 'hunters_cabin': 'cured meat', 'mushroom_grove': 'mushrooms, the strange ones too; cultists come looking',
    'trapper': 'furs to trade', 'lumber_camp': 'good wood to trade; woodcutters come looking', 'peat_pit': 'fuel bricks to trade',
    'brewery': 'beer', 'winery': 'wine', 'dye_maker': 'dyes to trade', 'wool_spinner': 'cloth to trade', 'amber_collector': 'amber to trade',
    'salt_mine': 'salt to trade', 'gem_mine': 'uncut stones to trade', 'harbor': 'the dock (rule 501(a), the lake boat: never rolled here)',
}


def idof(name):
    return IDS.get(name, name.replace(' ', '_'))


def read_files():
    txt = open(REC, encoding='utf8').read()
    sec = txt.split('## 5. Per-file table: attached locations')[1].split('\n## ')[0]
    out = {}
    for line in sec.split('\n'):
        m = re.match(r'^\| ([a-z_]+)\.nut \| (\d+) \| (.*) \|$', line)
        if not m or m.group(1) == 'city_state':
            continue
        places = []
        for part in m.group(3).split(','):
            pm = re.match(r'^\s*(?:\*\*)?([a-z\' ]+?)(?:\*\*)?\s+(\d+)\s*$', part)
            if not pm:
                sys.exit('cannot read ' + m.group(1) + ': ' + part)
            places.append([idof(pm.group(1)), int(pm.group(2))])
        out[m.group(1)] = {'cap': int(m.group(2)), 'places': places}
    return out


def fit(cap, places):
    """the raw chance of each, rolled in order and stopped at the cap, so that what comes out is the record's chance: q = t / P(room)"""
    dist = [1.0] + [0.0] * cap   # the chance of holding n places so far
    raw, short = [], 0.0
    for pid, pct in places:
        t = pct / 100.0
        room = sum(dist[:cap])
        q = t / room if room > 0 else 1.0
        if q > 1.0:
            short = max(short, (t - room) * 100)
            q = 1.0
        nd = [0.0] * (cap + 1)
        for n in range(cap + 1):
            if n < cap:
                nd[n] += dist[n] * (1 - q)
                nd[n + 1] += dist[n] * q
            else:
                nd[n] += dist[n]
        dist = nd
        raw.append([pid, pct, round(q * 1000) / 10.0])
    mean = sum(n * p for n, p in enumerate(dist))
    return raw, short, mean


def main():
    files = read_files()
    F = json.load(open(OUT, encoding='utf8'))
    missing = [k for k in F.get('files', {}) if k not in files]
    if missing:
        sys.exit('files with no row in the record: ' + ', '.join(missing))
    out, shorts, means = {}, {}, {}
    for k in sorted(F['files']):
        raw, short, mean = fit(files[k]['cap'], files[k]['places'])
        out[k] = {'cap': files[k]['cap'], 'roll': raw}
        if short > 0.05:
            shorts[k] = round(short, 1)
        means[k] = round(mean, 2)
    unknown = sorted({p for f in out.values() for p, _a, _b in f['roll']} - set(WORDS))
    if unknown:
        sys.exit('no words for: ' + ', '.join(unknown))
    block = {
        '_why': "WORLD 24 12/4 (WORLD 22's NEXT (1); rules 503, 504(a), 499(h), 495(b)): the small places Battle Brothers builds OUTSIDE a settlement (its attached locations), every one of each northern file, with the file's cap (records/BOHEMIA_BATTLE_BROTHERS_THE_TOWN_MIX_12_1_26.md s2, s3, s5; written by tools/bohemia_world24_attached_places.py). Rolled once a game per place (engine/bohemia_town_mix.js attached), on its own stream so the shops' roll never moves. While one works: +1 man at the hall (town_clock.json men_per_attached; the count each refill between the size's men and that, engine/bohemia_town_clock.js menRoll), +3% on the town's prices both ways (ECONOMY SIX's stall_prices.json attached_add, read off place.attached), and its own change to the shops and the market ('does', each lane's to build). CAMP FIVE's watch (the dog's door, 'posts') is the military part of this one roll",
        'source': 'records/BOHEMIA_BATTLE_BROTHERS_THE_TOWN_MIX_12_1_26.md section 5 (chance after the cap); the cap: s2; what each does: reference/library/grok/wiki/PAGES_ALL.tar.gz bb_all/1765_Settlements and attached locations.txt',
        'how': "roll: [id, the record's chance after the cap, the raw chance rolled]. The places are rolled in the record's order (highest first: the record keeps the chance after the cap, not the order the file calls them in), each on its raw chance while there is room under the cap, so what comes out matches the record's chance (the tool's fit: raw = chance / the chance there is still room). A place's raw chance at 100 where even that cannot reach the record is listed in 'short'",
        'military': MILITARY,
        'start_ruined': {'value': 8, 'why': "Battle Brothers: a usable, non-military place has an 8% chance to be built inactive (the record s3, 'Ruins at start'); ours: it stands burned out, it sends no man and adds no price, and the keeper says so"},
        'skip': {'value': ['harbor'], 'why': "the dock on Lake Mead's shore is the lake boat's own (rule 501(a)), never rolled here; none of our places' files keeps one"},
        'count_each_refill': "Battle Brothers keeps a minimum (the size's 3, 5 or 7) and a maximum (that plus one per working place, the record s2); the men at the hall each refill are rolled between the two, evenly (ours: the record names both ends, not how the script picks between them)",
        'words': dict(WORDS, draft=True),
        'does': "what each one changes, for the lane that owns it (the shops' stock ARMORY's, the market's goods ECONOMY's, the recruits' trades PEOPLE's): records/BOHEMIA_WORLD_24_THE_PLACES_BESIDE_A_TOWN_12_4_26.md s3 (kept out of the game's file: rule 512, the door's weight)",
        'short': shorts,
        'files': out,
    }
    if len(sys.argv) > 1 and sys.argv[1] == 'table':
        for k in sorted(DOES): print('| %s | %s | %s |' % (k, WORDS[k], DOES[k]))
        for k in sorted(means): print('mean', k, means[k])
        return
    if len(sys.argv) > 1 and sys.argv[1] == 'check':
        same = F.get('attached') == block
        print('attached', 'match' if same else 'DIFFER')
        sys.exit(0 if same else 1)
    F['attached'] = block
    s = json.dumps(F, indent=1, ensure_ascii=False) + '\n'
    open(OUT, 'w', encoding='utf8').write(s)
    print('wrote attached places for', len(out), 'files; short:', shorts or 'none')

    print('mean places:', {k: means[k] for k in sorted(means) if k.split('_')[0] in ('small', 'medium', 'large')})


if __name__ == '__main__':
    main()
