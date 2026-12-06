#!/usr/bin/env python3
"""THE PART BRINGS ITS PERK (PERKS 5, 12/5; VAMILY rule 509(e)(f), Paolo 12/3: 'battle brothers has good pers too dont get me wrong.
but i feel like were also going to have cyberware shit going on so we can add a perk or 2 to that type shit').

The card perks2-the-implant-perks-12-3 put three ways on his phone (D, E, F); his letter is not in, so its default D stands and is
built, so he meets it in play (the coordinator's VAMILY 12/5; EVERYTHING IS A THUMB): THE PART'S OWN BRANCH. Fit the part and its
perks are his, no level point; each wakes when the part has healed in and he has learned it. Seven perks: two the knee, two the
arm, one the eye, one the ear, one the heart; the brain chip is a story, never a shelf (implants.json never_sold).

THIS TOOL WRITES ONE FILE, records/target/bb/implant_perks.json (the branch, the seven, each part's days, and who already wears a part,
read off the rolls CHARACTER's implant module reads: tools/bohemia_character_implants.py worn()), and the seven felt rows of
records/target/bb/ours.json (perk_marches_on_it ... perk_keeps_time, the one numbers table, TUNING's to tune). The prices, risks and
the parts themselves stay ECONOMY THREE's (records/target/bb/implants.json); how a part sits on a body stays CHARACTER's.

    python3 tools/bohemia_perks5_the_part_brings_its_perk.py write    (writes both; idempotent)
    python3 tools/bohemia_perks5_the_part_brings_its_perk.py check    (exit 1 when the file and the rolls disagree)
"""
import json, os, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
BB = os.path.join(ROOT, 'records', 'target', 'bb')
OUT = os.path.join(BB, 'implant_perks.json')
OURS = os.path.join(BB, 'ours.json')
sys.path.insert(0, os.path.join(ROOT, 'tools'))

RULE = ("VAMILY.md rule 509(e)(f) (Paolo 12/3: 'battle brothers has good pers too dont get me wrong. but i feel like were also going "
        "to have cyberware shit going on so we can add a perk or 2 to that type shit'); the card perks2-the-implant-perks-12-3's default D "
        "(his letter not in; EVERYTHING IS A THUMB: built as the default so he meets it in play, the coordinator's VAMILY 12/5); rule 486 "
        "(real tech only, never chrome); records/BOHEMIA_PERKS_FIVE_THE_PART_BRINGS_ITS_PERK_12_5_26.md")

# which look a roll's id is in the game (CHARACTER's rolls; a roll with no look in the game is a test bench, never dealt)
LOOK_OF = {
    'records/hires/BOHEMIA_HIRES_THE_RARE_ROLL.json': 'person_{}',
    'records/run2/BOHEMIA_RUN2_THE_PEOPLE_ROLL.json': 'person_{}',
    'records/character/BOHEMIA_THE_CHAMPIONS_ROLL.json': 'enemy_{}',
}
# a body's side of a part is the same part (CHARACTER's KNEES and ARMS dress the left or the right; the perk is the part's)
PART_OF = {'powered_knee': 'powered_knee', 'powered_knee_right': 'powered_knee', 'powered_arm': 'powered_arm', 'powered_arm_right': 'powered_arm',
           'camera_eye': 'camera_eye', 'cochlear': 'cochlear', 'pacemaker': 'pacemaker'}

PARTS = {
    'powered_knee': {'perks': ['marches_on_it', 'caught_stumble'], 'wakes_after_days': 14,
                     'why': "a socket limb is learned before it is trusted: weeks of walking on it (the card's 'about 2 weeks for a limb')"},
    'powered_arm': {'perks': ['steady_grip', 'wont_let_go'], 'wakes_after_days': 14,
                    'why': "a hand read off the muscles of the stump is trained, weeks of it (the card's 'about 2 weeks for a limb')"},
    'cochlear': {'perks': ['switched_off'], 'wakes_after_days': 30,
                 'why': "the processor is switched on weeks after the wire goes in, then the sound is learned (the card's 'a month for the ear'; implants.json: 'months to learn it')"},
    'camera_eye': {'perks': ['sees_the_flash'], 'wakes_after_days': 60,
                   'why': "the camera is switched on after the eye heals and the flashes are learned over months (the card's 'two for the eye')"},
    'pacemaker': {'perks': ['keeps_time'], 'wakes_after_days': 0,
                  'why': "a pacemaker paces from the day it is in (the card's 'a pacemaker at once')"},
}

# draft:true words; WORDS may better them. 'does' is the fight's rule, 'real' what the part does that it stands on
PERKS = [
    {'id': 'marches_on_it', 'part': 'powered_knee', 'name': 'MARCHES ON IT',
     'does': 'The knee carries the load: heavy armour costs him no tile of walking.',
     'real': "a powered knee drives the leg on the step and the stair: the weight on him is the motor's, not his",
     'source': "implants.json powered_knee: 'he walks and runs on it' (the Power Knee's own job, its charge row)",
     'changed': "the card said 'walking costs him no breath'; the fight has no breath on a step (rules.json move_fatigue unread, PERKS 2), so that perk would do nothing, the 12/2 bug; the part's own job, the load, is the perk"},
    {'id': 'caught_stumble', 'part': 'powered_knee', 'name': 'CAUGHT STUMBLE',
     'does': 'A charge or a trample that lands never knocks him off his feet: he keeps his turn.',
     'real': "a microprocessor knee locks the moment it senses a stumble",
     'source': "implants.json powered_knee: 'falls less'",
     'changed': "the card said 'nothing shoves him or knocks him down'; the shove is BUILT LIKE A DOOR's since PERKS 4, so the knee keeps the knock-down: Battle Brothers' stagger, the charge's and the trample's, which no perk answered"},
    {'id': 'steady_grip', 'part': 'powered_arm', 'name': 'STEADY GRIP',
     'does': "A burst keeps its aim: every round after the first hits as the first. The hand opens slowly: a swap costs 1 AP more.",
     'real': "motors hold a grip with no tired muscle",
     'source': "rule 509(e)'s own example: 'an arm that holds the heavy gun steady'"},
    {'id': 'wont_let_go', 'part': 'powered_arm', 'name': "WON'T LET GO",
     'does': 'Nobody takes his weapon: the whip that would rip it out of his hand only pulls.',
     'real': 'a powered hand holds until it is told to open'},
    {'id': 'sees_the_flash', 'part': 'camera_eye', 'name': 'SEES THE FLASH',
     'does': 'At night a gun of theirs that fires shows to his whole crew through the next round, if his eye has a line to it.',
     'real': 'the camera eye gives flashes and edges, never faces: a muzzle flash in the dark is the one thing it sees best'},
    {'id': 'switched_off', 'part': 'cochlear', 'name': 'SWITCHED OFF',
     'does': 'He fights with the processor off: no shout, no taunt reaches him. Nor your ON ME.',
     'real': 'take the processor off and a cochlear man hears nothing'},
    {'id': 'keeps_time', 'part': 'pacemaker', 'name': 'KEEPS TIME',
     'does': "Struck down, he does not die where he falls: the box keeps his heart. Hold the field and he lives. Lose it and the fall's roll comes then.",
     'real': "keeps a failing heart in time; the one part that is no upgrade: it saves a man who would die",
     'source': "implants.json pacemaker: 'the one implant that is no upgrade: it saves a man who would die'",
     'changed': "the card said 'his death roll is halved': only a number; now where the fight ends decides it"},
]

OURS_ROWS = [
    ('perk_marches_on_it', {'armour_walk_free': True},
     "MARCHES ON IT (the powered knee): his armour's weight class (ours.armour_weight, rule 377) takes no AP off his walk; its breath and initiative stay (the fight's walkCap, the crew screen's worn())."),
    ('perk_caught_stumble', {'never_staggered': True},
     "CAUGHT STUMBLE (the powered knee): the charge's and the trample's stagger (the fight's staggers(), the one test) never takes his turn; the blow and the push are as before (the push is BUILT LIKE A DOOR's)."),
    ('perk_steady_grip', {'recoil_kept_pct': 0, 'swap_extra_ap': 1},
     "STEADY GRIP (the powered arm): of a burst's recoil (ours.armory_fire.burst.recoil_per_round) he keeps recoil_kept_pct; a swap costs him swap_extra_ap more (the hand opens slowly, the card's catch)."),
    ('perk_wont_let_go', {'never_disarmed': True},
     "WON'T LET GO (the powered arm): the whip's disarm (ours.whip.disarm_pct) still rolls, and when it takes, his hand holds."),
    ('perk_sees_the_flash', {'shown_rounds': 1, 'guns_only': True},
     "SEES THE FLASH (the camera eye): at night a man of theirs whose gun fired shows to his side through shown_rounds round after, a line from the eye man to him (sees()), any distance; a bow or a bottle makes no flash."),
    ('perk_switched_off', {'hears_no_shout': True, 'hears_no_taunt': True, 'hears_no_rally': True},
     "SWITCHED OFF (the cochlear implant): THE NAME THEY WHISPER's shout, COME AT ME (Taunt) and ON ME (Rally the Troops) never reach him, theirs or yours."),
    ('perk_keeps_time', {'no_roll_where_he_falls': True, 'roll_if_the_field_is_lost': True},
     "KEEPS TIME (the pacemaker): struck down he is laid up as a man who lives; if the fight ends anything but won, the fall's own death roll (deathChance) is rolled then."),
]


def worn_by():
    import bohemia_character_implants as IMPLANTS
    out, skipped = {}, []
    for f, rid, parts in IMPLANTS.worn():
        pat = LOOK_OF.get(f)
        if not pat:
            skipped.append(f + ' ' + str(rid)); continue
        look = pat.format(rid)
        ps = sorted(set(PART_OF[p] for p in parts if p in PART_OF))
        if ps: out[look] = ps
    return dict(sorted(out.items())), skipped


def part_names():
    """each part's name as ECONOMY THREE wrote it (implants.json), never typed here"""
    return {r['id']: r['name'] for r in json.load(open(os.path.join(BB, 'implants.json')))['implants']}


def build():
    w, skipped = worn_by()
    parts = {k: dict(v) for k, v in PARTS.items()}
    for k, v in parts.items(): v['name'] = part_names().get(k, k)   # PERKS 6 12/6: the part's own words, implants.json's, for the crew card's line
    return {
        '_about': "PERKS 5 12/5 (rule 509(e)(f)): THE PART BRINGS ITS PERK, the card's D. A part's perks are his once it is fitted and its days "
                  "have passed since (wakes_after_days), no level point; a part he came with (worn_by: his body already wears it, CHARACTER's rolls) "
                  "is awake. The engine's BohemiaRoster.implantPerks reads this file; the fight reads 'implants' off the company and worn_by for "
                  "theirs. Prices and risks: implants.json (ECONOMY THREE). Written by tools/bohemia_perks5_the_part_brings_its_perk.py; do not edit by hand.",
        'draft': True,
        'way': {'value': 'D', 'source': RULE, 'why': "the part's own branch, no point; E (one slot on a row 8) and F (the part sharpens a perk he took) stay on the card until he votes"},
        'parts': {'value': parts, 'source': RULE},
        'perks': {'value': PERKS, 'source': RULE},
        'worn_by': {'value': w, 'source': "the rolls a person is built from (tools/bohemia_character_implants.py worn(), CHARACTER's one module): "
                                          "a roll id is the look 'person_<id>' (the people roll, the rare roll) or 'enemy_<id>' (the champions' roll)",
                    'not_in_the_game': skipped},
    }


def ours_lines():
    return [' "%s": %s,' % (k, json.dumps({'value': v, 'source': RULE, 'why': why}, ensure_ascii=False)) for k, v, why in OURS_ROWS]


def write():
    data = build()
    with open(OUT, 'w') as fh: json.dump(data, fh, indent=1, ensure_ascii=False); fh.write('\n')
    txt = open(OURS).read()
    have = json.loads(txt)
    lines = txt.split('\n')
    new = [l for (k, _, _), l in zip(OURS_ROWS, ours_lines()) if k not in have]
    if new:
        at = [i for i, l in enumerate(lines) if l.startswith(' "perk_axe_work":')]
        if not at: raise SystemExit('no perk_axe_work line in ours.json to write after')
        lines[at[0] + 1:at[0] + 1] = new
        open(OURS, 'w').write('\n'.join(lines))
        json.loads(open(OURS).read())
    print('implant_perks.json: %d perks, %d parts, %d bodies wear a part; ours.json +%d rows' % (len(PERKS), len(PARTS), len(data['worn_by']['value']), len(new)))


def check():
    have = json.load(open(OUT))
    w, _ = worn_by()
    bad = []
    if have['worn_by']['value'] != w: bad.append('worn_by differs from the rolls: ' + json.dumps(w))
    ids = [p['id'] for p in have['perks']['value']]
    names = part_names()
    for k, v in have['parts']['value'].items():
        if v.get('name') != names.get(k): bad.append(k + ' is named ' + str(v.get('name')) + ', implants.json says ' + str(names.get(k)))
        for p in v['perks']:
            if p not in ids: bad.append(k + ' names ' + p + ', no such perk')
    ours = json.load(open(OURS))
    for k, _, _ in OURS_ROWS:
        if k not in ours: bad.append('ours.json has no ' + k)
    print('\n'.join(bad) if bad else 'the file and the rolls agree')
    return not bad


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'check'
    if cmd == 'write': write()
    sys.exit(0 if check() else 1)
