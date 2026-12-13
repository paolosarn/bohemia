#!/usr/bin/env python3
"""SOUND SWEEP ONE: THE SONGS AT ONE LEVEL (12/13/26, ask row 1138; records/BOHEMIA_SOUND_SWEEP_ONE_EVERY_SOUND_12_13_26.md, FIX 1).

MEASURED: the road songs' level 1 (what plays on the map and in a town) runs from -34.9 to -23.9 LUFS (ffmpeg's ebur128, the whole
file): his nine at -25.8 to -28.0 (SLOW BLEED and SLOW CREEP already lifted +6.02 by their play gain), the eighteen more songs and the
new four at -30.8 to -34.9 with nothing lifting them. The same first town on two boots read -33.4 and -22.0 dBFS at the speaker.

THE FIX: each road song's play gain (measured.json 'play_gain_db', which the songbook reads: tools/bohemia_sounds_the_songs_go_in_patch.py,
the song's own bus) so its level 1 lands at his nine's level, TARGET (their median, measured below). A song already within TOL of it is
left exactly as it is (his nine keep theirs). A song's three levels ride one gain, so the gaps inside a song (his turn over theirs) never
move. The one fight song is not a road song: it keeps its level (the fight's mix is handed, the record s.3).

  python3 tools/bohemia_sound_sweep_one_song_levels.py           # measure, write each measured.json's play_gain_db
  python3 tools/bohemia_sound_sweep_one_song_levels.py --check   # measure, exit 1 if any road song's level 1 + its gain is off the band
"""
import os, sys, json, subprocess, re, statistics

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SONGS = os.path.join(ROOT, 'slices', 'vote', 'songs')
ROAD = ('three_levels', 'new_four', 'more_songs')   # the road's songs; one_fight_song is the fight's
HIS_NINE = 'three_levels'
TOL = 1.5      # dB: a song this close to the target keeps its gain
BAND = 2.0     # dB: what --check holds every road song's level 1 to

def lufs(path):
    out = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    m = re.findall(r'I:\s+(-?[0-9.]+) LUFS', out)
    return float(m[-1])

def songs():
    out = []
    for grp in ROAD:
        g = os.path.join(SONGS, grp)
        if not os.path.isdir(g): continue
        for name in sorted(os.listdir(g)):
            d = os.path.join(g, name)
            mj, l1 = os.path.join(d, 'measured.json'), os.path.join(d, 'level_1.mp3')
            if os.path.exists(mj) and os.path.exists(l1):
                out.append((grp, name, d, mj, l1))
    return out

def main():
    rows = []
    for grp, name, d, mj, l1 in songs():
        M = json.load(open(mj))
        rows.append({'grp': grp, 'name': name, 'mj': mj, 'l1': lufs(l1), 'gain': float(M.get('play_gain_db', 0))})
    nine = [r['l1'] + r['gain'] for r in rows if r['grp'] == HIS_NINE]
    target = round(statistics.median(nine), 1)
    bad = []
    for r in rows:
        eff = r['l1'] + r['gain']
        want = r['gain'] if abs(eff - target) <= TOL else round(target - r['l1'], 2)
        r['want'] = want; r['after'] = round(r['l1'] + want, 1)
        if abs(r['after'] - target) > BAND: bad.append(r)
    if '--check' in sys.argv:
        off = [r for r in rows if abs(r['l1'] + r['gain'] - target) > BAND]
        print('SONGS AT ONE LEVEL: %d road songs, target %.1f LUFS (his nine\'s median), %d off the %.1f dB band%s' % (
            len(rows), target, len(off), BAND, (': ' + ', '.join('%s %.1f' % (r['name'], r['l1'] + r['gain']) for r in off)) if off else ''))
        sys.exit(1 if off else 0)
    for r in rows:
        if r['want'] != r['gain']:
            M = json.load(open(r['mj']))
            M['play_gain_db'] = r['want']
            M['play_gain_why'] = ('SOUND SWEEP ONE 12/13 (ask row 1138, FIX 1): level 1 measured %.1f LUFS; played at %.1f, his nine\'s median '
                                  '(tools/bohemia_sound_sweep_one_song_levels.py)') % (r['l1'], target)
            open(r['mj'], 'w').write(json.dumps(M, indent=1) + '\n')
        print('  %-14s %-48s L1 %6.1f  gain %+6.2f -> %+6.2f  plays at %6.1f' % (r['grp'], r['name'][:48], r['l1'], r['gain'], r['want'], r['after']))
    before = [r['l1'] + r['gain'] for r in rows]; after = [r['after'] for r in rows]
    print('target %.1f LUFS; the road songs %.1f dB apart before, %.1f after' % (target, max(before) - min(before), max(after) - min(after)))

if __name__ == '__main__':
    main()
