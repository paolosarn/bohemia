#!/usr/bin/env python3
"""SOUND SWEEP ONE: THE TOWN'S TAPS AT ONE LEVEL (12/13/26, ask row 1138; records/BOHEMIA_SOUND_SWEEP_ONE_EVERY_SOUND_12_13_26.md).

MEASURED: the town screen plays every building's answer (the hall, the board, the clinic's door, the smith's saw...) at the same gain,
and the recordings themselves sit 11.5 dB apart through a phone's speaker (the clinic's door -11.5 dB, the board's nail -23.0 dB, the
loudest 400 ms through two 350 Hz high-passes). So which building he taps decides how loud the town answers, not the building. His
place's things (the tank, the vat, the yard...) are 10 dB apart too, and are left so: they are heard now and then as the place's own
noises, and a cold room's hum is quieter than a forge in the world too.

THE TRIM: each file's own correction to one target, in dB, so the only reasons one is louder than another are the ones the game means
(the distance to the camera, the night). A cut is free; a lift stops 1 dB under the file's own peak (the screen has its own
AudioContext and no limiter after it). The table is written into engine/bohemia_settlement_heard.js between its markers; play()
applies it to every file it plays.

  python3 tools/bohemia_sound_sweep_one_trims.py          # measure, write the table
  python3 tools/bohemia_sound_sweep_one_trims.py --check  # measure, exit 1 if the table in the engine is not what the files say
"""
import os, sys, json, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bohemia_sound_sweep_one_level import level  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ENGINE = os.path.join(ROOT, 'engine', 'bohemia_settlement_heard.js')
TOWN = os.path.join(ROOT, 'slices', 'vote', 'settlement_heard')
HOME = os.path.join(ROOT, 'slices', 'vote', 'his_place_heard')
# the building taps and the screen's own events (engine TAPS and event()), and his place's things (HOME_IDS + building)
TOWN_IDS = ['hall_who_wants_work', 'board_nail', 'stall_can', 'barber_clippers', 'yard_drill', 'arms_counter', 'smith_saw',
            'armourer_rivets', 'lot_scavenge', 'build_hammer_and_saw', 'clinic_door_open', 'clinic_door_shut', 'stall_buy', 'bar_round']
HOME_IDS = ['garden', 'field', 'seedstore', 'vat', 'coldroom', 'tank', 'solar', 'roof', 'wall', 'shed', 'pump', 'stall', 'yard', 'forge',
            'lookout', 'grinder', 'cook', 'open', 'purify', 'building']
TARGET = -20.0      # dB, the loudest 400 ms through a phone's band: the middle of the town's own taps, measured (median -18.9, mean -17.5)
CUT_MAX = -12.0     # never more than this taken off
HEAD = -1.0         # a lift stops this far under the file's own peak
START, END = '/* __TAPS_AT_ONE_LEVEL__ (tools/bohemia_sound_sweep_one_trims.py writes this line) */', '/* /__TAPS_AT_ONE_LEVEL__ */'

def table():
    out, rows = {}, []
    for folder, ids, key in ((TOWN, TOWN_IDS, lambda i: i),):   # his place's things keep their own loudness: a cold room's hum IS quieter than a forge, and the camera's distance is applied after
        for i in ids:
            f = os.path.join(folder, i + '.mp3')
            if not os.path.exists(f): continue
            L = level(f)
            t = max(CUT_MAX, min(TARGET - L['phone'], HEAD - L['peak']))
            out[key(i)] = round(t, 1)
            rows.append((key(i), L['phone'], L['peak'], round(t, 1), round(L['phone'] + t, 1)))
    return out, rows

def main():
    T, rows = table()
    line = START + ' var TRIM_DB = ' + json.dumps(T, separators=(',', ':')) + '; ' + END
    src = open(ENGINE, encoding='utf8').read()
    m = re.search(re.escape(START) + r'.*?' + re.escape(END), src)
    if '--check' in sys.argv:
        ok = bool(m) and m.group(0) == line
        print('TAPS AT ONE LEVEL: the engine\'s table ' + ('matches' if ok else 'DOES NOT MATCH') + ' the files (%d)' % len(T))
        sys.exit(0 if ok else 1)
    if not m: raise SystemExit('the markers are not in ' + ENGINE)
    src = src[:m.start()] + line + src[m.end():]
    open(ENGINE, 'w', encoding='utf8').write(src)
    for r in rows: print('  %-36s phone %6.1f peak %6.1f trim %+5.1f -> %6.1f' % r)
    after = [r[4] for r in rows if not r[0].startswith('vote/')]
    before = [r[1] for r in rows if not r[0].startswith('vote/')]
    print('the town\'s taps: %.1f dB apart before, %.1f after' % (max(before) - min(before), max(after) - min(after)))

if __name__ == '__main__':
    main()
