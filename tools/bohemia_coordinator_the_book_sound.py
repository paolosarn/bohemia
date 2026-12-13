#!/usr/bin/env python3
"""BOHEMIA -- THE BOOK, HEARD (the coordinator, VAMILY rule 641, ask row 1163): the fight's second loading screen's own sound.

The feeds' way: CC0 recordings only (ESC-50's Freesound cuts and the Free Firearm Sound Library), nothing synthesised (NO SAND), the
chain what a camcorder in that room would make of it. Ten seconds, five bars at 120 BPM.
  the room      a crowd that is not one recording: ESC-50's laughing, coughing, breathing and footsteps, each slowed and laid end to end
                far back, low, so they blur into people waiting in a big dead room
  the screen    THE LAST POLICE DRONE's own sound (slices/crashbox/fight_drone.mp3, itself CC0 shots and rotors) through a television's
                small speaker: its top and bottom gone, a little room on it; the shots land on the same keys the screen flashes
  the bet       on the three of every bar (key 6, the battery set down on the counter in the picture) a door knock, slowed: a car
                battery set down on marble; once a bar a short cheer of hands (ESC-50's clapping) after your shots
  the counter   the cage's clock ticking under it all
Sits at -30 dB RMS like THE LAST POLICE DRONE.
    python3 tools/bohemia_coordinator_the_book_sound.py [out.mp3]
"""
import os, sys, subprocess
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
import bohemia_ui_the_first_minute_sounds as U5
import bohemia_ui_the_camera_feeds_sounds as F6
SR, N = U5.SR, int(U5.SECONDS * U5.SR)
KEY = 2.0 / 12


def stems(cat):
    out = []
    for l in open(os.path.join(U5.BANK, 'LICENCES.md')).read().splitlines():
        p = [x.strip() for x in l.split('|')]
        if len(p) > 3 and p[2] == cat: out.append(p[1])
    return out


def bed(cat, speed, db, lo=120, hi=3500):
    parts = [U5.load(s, speed) for s in stems(cat)]
    a = np.concatenate(parts) if parts else np.zeros(N)
    return U5.level(U5.band(U5.fit(a, N), lo, hi), db)


def make(dst):
    room = bed('Laughing', 0.82, -44) + bed('Coughing', 0.85, -47) + bed('Breathing', 0.8, -50) + bed('Footsteps', 0.9, -46)
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(ROOT, 'slices/crashbox/fight_drone.mp3'), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    tv = np.frombuffer(raw, np.float32).astype(float)[:N]
    tv = np.pad(tv, (0, max(0, N - len(tv))))
    tv = U5.band(tv, 650, 3400)                                    # a television's small speaker
    tv = tv + 0.3 * np.roll(tv, int(0.035 * SR)) + 0.15 * np.roll(tv, int(0.09 * SR))   # the dead room gives it back
    tv = U5.level(tv, -34)
    knock = F6.trim(U5.load(stems('Door knock')[0], 0.7), 0.5, fade=0.02)
    knock = knock / (np.max(np.abs(knock)) + 1e-9) * U5.gain(np.ones(1), -14)[0]
    clap = F6.trim(U5.load(stems('Clapping')[0], 1.0), 0.9, fade=0.15)
    clap = U5.band(clap, 200, 4000); clap = clap / (np.max(np.abs(clap)) + 1e-9) * U5.gain(np.ones(1), -22)[0]
    clock = U5.level(U5.band(U5.fit(U5.load(stems('Clock tick')[0], 1.0), N), 400, 6000), -52)
    ev = np.zeros(N)
    for bar in range(5):
        ev += F6.at(knock, bar * 2.0 + 6 * KEY, N)
        if bar in (1, 3, 4): ev += F6.at(clap, bar * 2.0 + 7.5 * KEY, N)
    mix = room + tv + ev + clock
    mix = U5.gain(mix, -30 - U5.rms_db(mix))
    pk = np.max(np.abs(mix))
    if pk > 0.95: mix = mix * 0.95 / pk
    pcm = (np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes()
    os.makedirs(os.path.dirname(os.path.abspath(dst)), exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '64k', dst], input=pcm, check=True)
    print('WROTE', dst, os.path.getsize(dst), 'rms', round(U5.rms_db(mix), 1))


if __name__ == '__main__':
    make(sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'slices/crashbox/fight_book.mp3'))
