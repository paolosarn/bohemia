#!/usr/bin/env python3
"""THE PURGE OF 12/7 (VOTE ONE, VAMILY rule 580(c)). ONE TIME. Kept as the record of every decision.

Every card with no verdict of his was read against the game as it is on main b508d1e3f (12/7) and either ASKED (it is
his look or sound choice and still true: "ask" and, where the game has files for it, "thing" written on the card) or
RETIRED (the reason written on the card). Nothing is deleted. The reasons are in plain words because a card's reason is
the one thing anybody will read when they wonder where it went. records/BOHEMIA_VOTE_ONE_ONLY_HIS_LOOKS_AND_SOUNDS_12_7_26.md
has the measure before and after and how each group was decided.

HOW "STILL TRUE" WAS DECIDED, ONE GROUP AT A TIME (git history back to 10/30 fetched for it):
  the fight places (COOK 6, 7, 9): every file in its fight_ground folder untouched since its card -> asked
  the yards (COOK 8's kennel-and-yard, COOK 9's forts' yards): the towns' yard pictures redrawn as gyms by WORLD 29 -> retired
  COOK 8's shop signs: only the towns' two list files changed after it, never a picture -> asked
  the 11/3 district boards (COMBAT MAPS 3): their block pictures untouched and still in fight_ground.json -> asked
                                            (they stay held off his list by 408(c) until DIRECTION marks them)
  the outfits (CHARACTER 2 to 5): their sprites untouched since -> asked; 'every champion dressed' is a rule, not a look
  the songs: in slices/vote/songs/more_songs/index.json songs[] -> asked; in out[] (his kills, 570) or the quarantine
             (576) -> retired, the quarantine's call lives on SOUNDS SEVEN's card
  the sounds: their sound files untouched since -> asked; the dog-and-blade, the hog and the beast's bite were remade by
              SOUNDS FIVE and SEVEN -> retired
  words homework sheet 9 (11 of 12 open, none judged): its lines still in the data they came from -> asked; the doctor's
              line came from a pop-up quest that is off (QUEST LINES 2, 12/6) -> retired
  everything else: a build's update (kind ui), a rule or number question (verdict, tuning), words a build wrote (line, not
              homework), a stand-in (not the look, by its own band), or tagged green or gray by the coordinator's 10/18 sort
              and never shown -> retired, each with its own reason

Run once: python3 tools/bohemia_vote_purge_12_7.py --write   (without --write it prints what it would do)
"""
import json
import os
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bohemia_vote_sort as S  # noqa: E402

FG = 'slices/fight_ground/'
FR = 'slices/fight_rig/'


def commit_files(sha, keep=None, drop=()):
    out = subprocess.run(['git', 'show', '--name-only', '--format=', sha], cwd=S.ROOT, capture_output=True, text=True).stdout.split()
    fs = [f for f in out if f.startswith('slices/') and f.rsplit('.', 1)[-1] in ('webp', 'png', 'mp3', 'ogg')]
    if keep:
        fs = [f for f in fs if any(k in f for k in keep)]
    return [f for f in fs if not any(d in f for d in drop)]


def keeps():
    k = {}
    for cid, d in [('cook6-the-names-painted-11-26', ['courthouse/', 'school/']), ('cook6-the-terminal-again-11-26', ['terminal/']),
                   ('cook6-the-fort-and-the-mall-again-11-26', ['datafort/', 'mall/']), ('cook6-the-swap-meet-11-26', ['swapmeet/']),
                   ('cook7-the-truck-stop-11-27', ['truckstop/']), ('cook7-the-police-station-11-27', ['police/']),
                   ('cook7-the-bank-11-27', ['bank/']), ('cook7-the-library-11-27', ['library/']),
                   ('cook7-the-fire-station-11-27', ['firehouse/']), ('cook7-the-neon-boneyard-11-27', ['boneyard/']),
                   ('cook7-the-aquarium-11-28', ['aquarium/']), ('cook7-the-arsenal-11-28', ['arsenal/']),
                   ('cook7-the-ballpark-12-1', ['ballpark/']), ('cook9-the-battery-farm-12-5', ['battery/']),
                   ('cook9-the-campus-12-5', ['campus/']), ('cook9-city-hall-12-5', ['cityhall/']),
                   ('cook9-the-fuel-depot-12-5', ['fueldepot/']), ('cook9-the-granary-12-5', ['granary/']),
                   ('cook9-the-hangar-12-5', ['hangar/']), ('cook9-the-jobs-office-12-6', ['jobsoffice/'])]:
        k[cid] = ('look', [FG + x for x in d])
    k['cook8-the-shops-read-12-4'] = ('look', commit_files('dd0fda3ba'))
    for place, blocks in [('suburb', 'yards'), ('trailer', 'trailer'), ('works', 'rail'), ('landfill', 'dump'), ('golf', 'golf'),
                          ('marina', 'basin'), ('redrock', 'canyon'), ('wash', 'wash'), ('desert', 'desert')]:
        k['combat-place-' + place + '-11-3b'] = ('look', [FG + 'block_' + blocks + '_*'])
    k['combat-place-downtown-11-3c'] = ('look', commit_files('ff97d877'))
    k['character2-the-cone-comes-off-11-26'] = ('look', commit_files('b5658565d', drop=('/faces.webp',)))
    k['character2-the-robes-come-off-11-26'] = ('look', [])            # a code change: no picture file of its own to hash
    k['character3-the-powered-arm-11-27'] = ('look', [])               # nobody wears it yet: the card's drawing is the thing
    k['character3-the-new-guns-in-his-hands-11-27'] = ('look', ['reference/models/bohemia/gun_*_c3.glb'])
    k['character4-the-champions-11-27'] = ('look', commit_files('08da53cfc', drop=('faces_champions',)))
    k['character4-the-eight-champions-11-28'] = ('look', commit_files('55ededf03', drop=('faces_champions', '_house_')))
    k['character4-the-brigand-redressed-11-28'] = ('look', commit_files('df7c524d4', keep=('town_43',)))
    k['character5-the-powered-knee-11-28'] = ('look', commit_files('0161dc7e3'))
    k['character5-the-house-champion-cape-11-28'] = ('look', commit_files('95d321fb6'))
    # every song still in the rotation is asked with its own folder (the rotation file is the source: rule 570, 576)
    with open(S.ROTATION, encoding='utf-8') as f:
        for song in json.load(f).get('songs') or []:
            k[song['id']] = ('sound', ['slices/' + song['dir']])
    k['sounds3-every-origin-its-own-song-11-27'] = ('sound', [])     # his own two songs, given to two origins: no new file
    k['sounds3-the-drone-heard-11-27'] = ('sound', ['slices/fight_heard/lands.mp3'])
    k['sounds3-his-place-heard-11-28'] = ('sound', ['slices/vote/his_place_heard/'])
    k['sounds4-the-rain-and-the-raft-heard-12-04'] = ('sound', ['slices/vote/water_heard/'])
    k['sounds5-the-weight-and-the-grunts-12-05'] = ('sound', ['slices/fight_punch/punch.mp3'])
    k['sounds7-every-blow-cries-out-12-7'] = ('sound', ['slices/fight_cries/cries.mp3'])
    k['sounds7-every-song-is-dark-12-7'] = ('sound', ['records/target/bb/songs_quarantine.json', 'slices/vote/songs/quarantine/'])
    for n in ('01', '02', '04', '05', '06', '07', '08', '09', '10', '11', '12'):
        k['words-two-hw09-' + n] = ('words', [])                       # matched by prefix below
    return k


QUARANTINED = 'Taken out of the game as too happy (rule 576, SOUNDS SEVEN 12/7); whether it comes back is asked on the card EVERY SONG IS DARK.'
SAME_FIGHT_RULE = 'How the fight works, not how it looks or sounds (rule 580); it lives in its record.'
RETIRE = {
    'combat-7-the-kill-cams-11-3': "He already ruled on it: 'Kill cams came in like ugly dogshit, they are far from final' (11/3); they are switched off while they are reworked.",
    'combat-7-the-enemy-wants-to-live-11-3': SAME_FIGHT_RULE,
    'combat-7-the-decoy-11-3': SAME_FIGHT_RULE,
    'combat-7-heavy-armour-costs-a-tile-11-3': SAME_FIGHT_RULE,
    'combat-7-no-cap-on-how-many-fight-11-3': SAME_FIGHT_RULE,
    'world-tap-a-quest-11-3': 'How the map works, not how it looks or sounds (rule 580); it lives in its record.',
    'world-a-town-is-always-a-door-11-3': 'How the map works, not how it looks or sounds (rule 580); it lives in its record.',
    'world-the-map-can-turn-11-3': 'A feature (a new game can flip the valley), not a look or sound choice (rule 580); it is in every new game.',
    'tuning-the-fight-is-close-11-3': 'Numbers (how hard each level is), not a look or sound (rule 580); TUNING is research only.',
    'ui-the-words-belong-to-the-picture-11-3': 'The start screen it shows was changed by his ruling 422 (11/7, the lake at night again), so it is not the start screen of today.',
    'home-cameras-intimate-11-3': 'Your place\'s twelve cameras were replaced by one camera that never moves (11/28), so what it shows is not in the game.',
    'perks-the-look-12-2': 'Overtaken: the perk tree was built (UI TEN 12/6, all 51 perks as small squares in the one look of rule 565), so none of its three looks is what the game shows.',
    'bestiary2-the-hog-squeals-11-26': 'Its animal death sounds were remade from real animal recordings by SOUNDS SEVEN (12/7, every blow cries out), which asks the same thing now.',
    'fixes4-a-beast-bites-like-a-beast-11-27': 'Its animal sounds were remade by SOUNDS SEVEN (12/7: 22 animal families, each its own graze, hit and heavy blow), which asks the same thing now.',
    'sounds3-the-dog-and-the-big-blade-12-01': 'Its sounds were remade: SOUNDS FIVE (12/5) gave every weapon, the blade too, its own swing and hit in the same sound file, and SOUNDS SEVEN (12/7) gave every animal its own cry, so what it plays is not what the fight plays now.',
    'character4-every-champion-dressed-11-28': 'A rule about which men wear the champion\'s clothes, not a new look; the look itself is asked on THE CHAMPIONS card.',
    'cook8-the-kennel-and-the-yard-12-4': 'The yards on it were redone: COOK NINE\'s yards (12/5) and WORLD 29\'s gyms (12/6) replaced them, so the picture is not the towns of today.',
    'cook9-the-forts-get-their-yards-12-5': 'Its yards were redone as gyms by WORLD 29 (12/6, all five yards are gyms); the cartel\'s town picture changed after it.',
    'sounds-more-song-the-drive-in-shows-the-same-reel-11-27': "He killed it: 'The drive in shows the same reel is terrible, doesnt fit our world' (12/6, rule 570); it is out of the game.",
    'sounds-more-song-the-slot-machines-still-sing-to-nobody-11-29': "He killed it: 'The slot machines still sing to you is a terrible song' (12/6, rule 570(e)); it is out of the game.",
    'sounds-more-song-the-ice-cream-truck-still-plays-its-song-11-27': QUARANTINED,
    'sounds-more-song-the-impersonator-does-two-shows-a-night-11-27': QUARANTINED,
    'sounds-more-song-the-bus-to-barstow-never-comes-11-29': QUARANTINED,
    'words-two-hw09-03-say-what-the-vote-is-the-doctor-11-26': "The doctor's pop-up quest its line comes from is off (QUEST LINES 2, 12/6: all 37 old pop-up quests are gone), so the line is not in the game.",
}


def generic(it, tag):
    k, lane, cid = it.get('kind'), it.get('lane', ''), it['id']
    if tag in ('green', 'gray', 'grey'):
        what = 'green (the lane\'s pick stands)' if tag == 'green' else 'gray (the team already knew)'
        return ('Marked ' + what + ' in the coordinator\'s 10/18 sort, so it never showed; made in October, before the art '
                'revamp (rule 87) and everything rebuilt since.')
    if k == 'ui':
        return 'A build showing what it did, not a look or sound choice (rule 580); it lives in its record, the build stamp and the feed.'
    if it.get('stage') == 'stand_in':
        return ('Its maker marked it STAND-IN, NOT THE LOOK: it shows how a thing works, so it is not a look or sound choice '
                '(rule 580); it lives in its record.')
    if k == 'verdict':
        if cid.startswith('grok-') or it.get('status') == 'ruled':
            return 'A rule question, already ruled by default; not a look or sound (rule 580).'
        if lane.startswith('eyes'):
            return 'A playtest report, not a choice (rule 580); it lives in its record.'
        return 'A question about how the game works, not how it looks or sounds (rule 580); it lives in its record.'
    if k == 'line' and not it.get('homework'):
        return 'Words a build wrote, not a look or sound and not one of his words homework sheets (rule 580); it lives in its record.'
    return None


def main(write):
    reg = S.load()
    judged = S.judged_ids(reg)
    tri = json.load(open(os.path.join(S.ROOT, 'records/target/BOHEMIA_VOTE_TRIAGE.json'))).get('tags', {})
    K = keeps()
    asks, retires, left = [], [], []
    for it in reg['items']:
        cid = it.get('id')
        if not cid or cid in judged or it.get('ask') or it.get('retired'):
            continue
        key = cid if cid in K else next((p for p in K if p.startswith('words-two-hw09-') and cid.startswith(p + '-')), None)
        if key:
            asks.append((cid,) + K[key])
            continue
        if cid in RETIRE:
            retires.append((cid, RETIRE[cid]))
            continue
        g = generic(it, ((tri.get(cid) or {}).get('tag') or '').lower())
        if g:
            retires.append((cid, g))
        else:
            left.append(cid)
    missing = [c for c in K if not c.startswith('words-two-hw09-') and c not in {a[0] for a in asks}]
    print('ASK', len(asks), '| RETIRE', len(retires), '| UNDECIDED', len(left), '| KEEP IDS NOT FOUND OPEN', missing)
    for c in left:
        print('  UNDECIDED', c)
    if left or missing:
        return 1
    if write:
        S.retire_many(retires)
        S.ask_many(asks)
        print('written')
    return 0


if __name__ == '__main__':
    sys.exit(main('--write' in sys.argv))
