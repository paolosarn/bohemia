#!/usr/bin/env python3
"""BOHEMIA -- COOK ELEVEN, THE NIGHT WATER HEARD: each new night-water feed its own sound, from real recordings, at the feeds' quiet
(VAMILY rule 617; the camera feeds' own rules: 342 (b) 'each with its own sound from real recordings', 348 (d) 'not super loud'; the
second votes 9/23: NO SAND, sounds from real material). UI 6's way, its helpers imported (tools/bohemia_ui_the_camera_feeds_sounds.py,
which imports UI 5's chain): every source a CC0 recording from the ESC-50 bank (reference/library/sound_bank/esc50_cc0), nothing
synthesised, the chain what the camera's own microphone does to the place; ten seconds, five bars at 120 BPM, looped by the title's
own player; every feed at -33 dB rms, the same as the ten already on the title.

  k  THE MARINA        the lake lapping at the hulls, the dock creaking twice on its floats, the wind off the water
  l  THE TAILRACE      the river's rush in the canyon, and under it the powerhouse still humming
  m  THE TUNNEL        water dripping and running in the concrete, and once, far back in the dark, somebody coughs
  n  THE LAKE OUT FRONT the wind down the boulevard, the lamp's hum under the water, a civil defence siren somewhere across the valley
  o  THE POOL          the crickets, the pool's filter still gurgling, a motel door creaking once
  p  LAKE LAS VEGAS    the crickets across the water, the water at the quay, the chapel clock striking in the empty resort
  q  THE SHORELINE     the wind on the camcorder's mic, the lake lapping the mud, the work light's generator, a dog far off

REUSE CHECK: UI 6's feed-sound chain is USED, imported (tools/bohemia_ui_the_camera_feeds_sounds.py and through it UI 5's
tools/bohemia_ui_the_first_minute_sounds.py: load, fit, band, onepole, level, at, trim); every source is a recording already in the
game's CC0 bank (reference/library/sound_bank/esc50_cc0, its LICENCES.md read for each line); nothing from banks/ (they are pictures).

REFERENCE CHECK: AH-01 (the analog horror bible: the sound is the room, hum, hiss, silence as an instrument), AH-02 (the real dead
broadcast: a security camera's microphone, a camcorder's), each place against its real sound (a marina's water at the hulls, a
tailrace's rush under a powerhouse, a storm drain's drip, a motel pool's filter, a desert lake's crickets).

    python3 tools/bohemia_cook_eleven_the_night_water_sounds.py [out_dir]
"""
import os, sys, json, subprocess
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
import bohemia_ui_the_camera_feeds_sounds as CFS   # at, trim, TARGET, and UI 5's chain through it
U5 = CFS.U5
SR, N, TARGET = CFS.SR, CFS.N, CFS.TARGET


def make(out):
    L, fit, band, lp, lev, at, trim = U5.load, U5.fit, U5.band, U5.onepole, U5.level, CFS.at, CFS.trim
    made = {}
    # k THE MARINA
    lap = lp(lp(fit(L('4-182613-A-11', 0.8), N), 900), 900)
    creak = at(trim(L('3-103401-C-33', 0.7), 1.6), 3.5) + 0.6 * at(trim(L('4-107120-A-33', 0.7), 1.4), 8.1)
    wind = fit(L('5-179496-A-16'), N)
    made['k'] = (band(lev(lap, -33) + lev(creak, -40) + lev(wind, -39), 120, 5000), ['4-182613-A-11', '3-103401-C-33', '4-107120-A-33', '5-179496-A-16'])
    # l THE TAILRACE
    rush = lp(fit(L('1-26222-A-10', 0.7), N), 1800) + lp(fit(L('5-208810-A-11', 0.7), N), 1800)
    hum = lp(lp(fit(L('5-207811-A-35', 0.5), N), 300), 300)
    made['l'] = (band(lev(rush, -33) + lev(hum, -38), 60, 6000), ['1-26222-A-10', '5-208810-A-11', '5-207811-A-35'])
    # m THE TUNNEL
    drip = fit(L('3-166326-A-15'), N); drops = fit(L('5-262641-A-15'), N)
    run = lp(fit(L('5-207781-A-17', 0.6), N), 2500)
    cough = lp(lp(at(trim(L('3-146873-A-24'), 1.8), 6.2), 1200), 1200)
    made['m'] = (band(lev(drip, -35) + lev(drops, -38) + lev(run, -40) + lev(cough, -43), 150, 6500), ['3-166326-A-15', '5-262641-A-15', '5-207781-A-17', '3-146873-A-24'])
    # n THE LAKE OUT FRONT
    wd = fit(L('3-117504-A-16'), N)
    siren = lp(lp(fit(L('1-54084-A-42', 0.9), N), 900), 900)
    lamp = lp(lp(fit(L('5-231551-A-36', 0.4), N), 200), 200)
    made['n'] = (band(lev(wd, -36) + lev(siren, -41) + lev(lamp, -42), 60, 5000), ['3-117504-A-16', '1-54084-A-42', '5-231551-A-36'])
    # o THE POOL
    cr = fit(L('4-202749-A-13'), N)
    gurgle = lp(fit(L('3-164592-A-15', 0.5), N), 900) + lp(fit(L('5-207781-A-17', 0.5), N), 700)
    door = lp(at(trim(L('3-94355-A-33'), 2.0), 7.0), 2400)
    made['o'] = (band(lev(cr, -36) + lev(gurgle, -38) + lev(door, -43), 150, 6000), ['4-202749-A-13', '3-164592-A-15', '5-207781-A-17', '3-94355-A-33'])
    # p LAKE LAS VEGAS
    cr2 = lp(fit(L('4-202749-A-13', 0.95), N), 3000)
    quay = lp(lp(fit(L('5-208810-A-11'), N), 700), 700)
    bell = lp(lp(at(trim(L('5-219044-A-46'), 4.0, 0.6), 2.0), 1500), 1500)
    made['p'] = (band(lev(cr2, -38) + lev(quay, -37) + lev(bell, -41), 100, 5000), ['4-202749-A-13', '5-208810-A-11', '5-219044-A-46'])
    # q THE SHORELINE
    gust = fit(L('5-179496-A-16'), N); rumble = lp(lp(gust, 160), 160) * 3.0
    edge = lp(fit(L('4-182613-B-11'), N), 1100)
    gen = lp(lp(fit(L('5-207811-A-35', 0.6), N), 400), 400)
    dog = lp(lp(at(trim(L('1-59513-A-0'), 2.0), 6.0), 1400), 1400)
    made['q'] = (band(lev(gust, -34) + lev(rumble, -38) + lev(edge, -36) + lev(gen, -40) + lev(dog, -44), 50, 7000), ['5-179496-A-16', '4-182613-B-11', '5-207811-A-35', '1-59513-A-0'])
    os.makedirs(out, exist_ok=True)
    lic = open(os.path.join(U5.BANK, 'LICENCES.md')).read()
    rows = {}
    for k, (sig, stems) in sorted(made.items()):
        sig = lev(sig, TARGET)
        pk = 20 * np.log10(np.abs(sig).max() + 1e-12)
        if pk > -3: sig = U5.gain(sig, -3 - pk)
        f = os.path.join(out, 'feed_%s.mp3' % k)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-b:a', '64k', f],
                       input=sig.astype(np.float32).tobytes(), check=True)
        src = []
        for s in stems:
            line = [l for l in lic.splitlines() if l.startswith('| ' + s + ' |')]
            src.append(line[0] if line else s)
        rows[k] = {'file': os.path.basename(f), 'seconds': U5.SECONDS, 'rms_db': round(U5.rms_db(sig), 1), 'peak_db': round(20 * np.log10(np.abs(sig).max() + 1e-12), 1),
                   'bytes': os.path.getsize(f), 'sources': src, 'by': 'COOK ELEVEN 12/13 (rule 617): tools/bohemia_cook_eleven_the_night_water_sounds.py'}
        print(f, rows[k]['rms_db'], 'dB rms', rows[k]['bytes'], 'bytes')
    p = os.path.join(out, 'feed_sounds.json'); old = json.load(open(p)) if os.path.exists(p) else {'feeds': {}}
    old['feeds'].update(rows)
    json.dump(old, open(p, 'w'), indent=1)


if __name__ == '__main__':
    make(sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'slices/crashbox'))
