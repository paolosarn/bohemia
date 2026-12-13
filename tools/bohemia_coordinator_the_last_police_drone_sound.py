#!/usr/bin/env python3
"""BOHEMIA -- THE LAST POLICE DRONE, HEARD (the coordinator, VAMILY rule 641, ask row 1148): the fight's loading screen's own sound.

The feeds' way (tools/bohemia_ui_the_camera_feeds_sounds.py, UI 5's chain in tools/bohemia_ui_the_first_minute_sounds.py): every
source a CC0 recording, nothing synthesised (the second votes 9/23: NO SAND, sounds from real material), the chain what the drone's
own microphone would make of it. Ten seconds, five bars at 120 BPM, looped by the page.

  the rotors    ESC-50's helicopter, read 2.3 times as fast: the chop of a big rotor becomes the whine of a small one, close
  the street    the Free Firearm Sound Library's far shots and bursts, laid on the keys the picture flashes on (their side on keys
                0, 1 and 3 of every bar; yours on 6, 7 and 9), heard from above through the houses: low-passed, with the slap of
                the walls off each shot (two late copies, 110 and 270 ms)
  the fire      ESC-50's crackling fire, far under it all
  the wind      ESC-50's wind across the drone's mic, its low end gone
It sits at -30 dB RMS: three over the feeds (-33), because this one is the fight, and still under the music.

    python3 tools/bohemia_coordinator_the_last_police_drone_sound.py [out.mp3]
"""
import os, sys, subprocess
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
import bohemia_ui_the_first_minute_sounds as U5   # load, fit, band, onepole, level, gain, rms_db: UI 5's own chain
import bohemia_ui_the_camera_feeds_sounds as F6   # ffsl, at, trim, stem_of: UI 6's
SR, N = U5.SR, int(U5.SECONDS * U5.SR)
KEY = 2.0 / 12   # a key of the picture: a bar is 2 s at 120 BPM, twelve keys


def shot(stem, db, lp=2400):
    a = F6.trim(F6.ffsl(stem), 1.6, fade=0.05)
    a = U5.onepole(U5.onepole(a, lp), lp)
    a = a / (np.max(np.abs(a)) + 1e-9) * U5.gain(np.ones(1), db)[0]
    out = np.zeros(len(a) + int(0.27 * SR) + 1); out[:len(a)] += a
    for d, g in ((0.11, -9), (0.27, -15)):   # the walls give it back
        s = int(d * SR); out[s:s + len(a)] += U5.gain(a, g)
    return out


def make(dst):
    rot = U5.level(U5.band(U5.fit(U5.load(F6.stem_of('Helicopter'), 2.3), N), 160, 5200), -36)
    fire = U5.level(U5.band(U5.fit(U5.load(F6.stem_of('Crackling fire'), 0.9), N), 80, 3000), -44)
    wind = U5.level(U5.onepole(U5.fit(U5.load(F6.stem_of('Wind'), 1.0), N), 180, True), -43)
    street = np.zeros(N)
    theirs = ['B_21_0_far', 'K_16_0_far', 'O_15_0_far', 'X_31_0_far', 'H_15_0_far', 'W_23_0_far']
    ours = ['K_15_0_shot', 'O_14_0_shot', 'X_30_0_shot', 'M_21_0_shot', 'V_20_0_shot', 'W_22_0_shot']
    rnd = np.random.default_rng(641)
    for bar in range(5):
        t0 = bar * 2.0
        for j, k in enumerate((0, 1, 3)):
            if bar == 2 and k == 3: continue   # a gun jams; the bars are never quite the same
            street += F6.at(shot(theirs[(bar + j) % len(theirs)], -9 - rnd.uniform(0, 4), lp=1700), t0 + k * KEY, N)
        for j, k in enumerate((6, 7, 9)):
            street += F6.at(shot(ours[(bar * 2 + j) % len(ours)], -7 - rnd.uniform(0, 3), lp=2300), t0 + k * KEY, N)
        if bar == 4:   # the last bar a burst from their side under it all
            street += F6.at(shot('C_29_0_burst', -12, lp=1500), t0 + 4 * KEY, N)
    mix = rot + fire + wind + street
    mix = U5.gain(mix, -30 - U5.rms_db(mix))
    pk = np.max(np.abs(mix))
    if pk > 0.95: mix = mix * 0.95 / pk   # never clip
    raw = (np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes()
    os.makedirs(os.path.dirname(os.path.abspath(dst)), exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '64k', dst], input=raw, check=True)
    print('WROTE', dst, os.path.getsize(dst), 'rms', round(U5.rms_db(mix), 1), 'peak', round(float(np.max(np.abs(mix))), 3))


if __name__ == '__main__':
    make(sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'slices/crashbox/fight_drone.mp3'))
