#!/usr/bin/env python3
"""
BOHEMIA - NO WHISTLE, NO BELL, NO CHIME: THE CHECK (SOUNDS NINE 12/11/26; VAMILY rule 587(c): 'NO whistles, no bells, no chimes, no jingles,
no bright or happy lead'; Paolo 12/7: 'I don't want no fucking whistles and Christmas sounding bullshit going on in the background').

WHAT A WHISTLE OR A BELL IS, TO A SPECTRUM: a high tone that stands ALONE. A low string, a drone or a drum has overtones up past 1 kHz
too, but each one sits on a note under it (its fundamental, or a lower overtone of the same series); a whistle, a music box, a celesta
or a bell's shimmer is a line over 1 kHz with nothing beneath it that it belongs to. So: in every 93 ms frame (4096 points at 44.1 kHz,
half overlapped), every spectral peak 15 dB over its neighbourhood's median (61 bins), within 45 dB of the frame's loudest; a peak between
1 and 6 kHz is LONE when no peak sits at its 1/2 ... 1/24 (within two bins). A file is CLEAN when no lone line holds a quarter second
(about three frames) and lone lines are in fewer than one frame in ten.
RULE ZERO (gates/one_fight_song_gate.js F5): the same check must catch THE WATER TOWER's whistle lead and THE HOSPITAL's celesta.
Measured 12/11: his nine's level 3 run 0.09 to 0.33 s and 0.1 to 32 percent (THE VAULT's ledger bell the longest, GHOST IN THE GRID's
square lead next); the whistle 0.28 s, the celesta 0.56 s and 53 percent.

  python3 tools/bohemia_sounds_one_fight_song_whistle.py <file.mp3> ...          the table
  python3 tools/bohemia_sounds_one_fight_song_whistle.py --json <file.mp3> ...   for the gate
"""
import json, subprocess, sys
import numpy as np
from scipy.ndimage import median_filter

SR = 44100
LONGEST_S = 0.25
SHARE_PCT = 10.0


def pcm(path):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', 'pipe:1'], capture_output=True,
                       check=True, stdin=subprocess.DEVNULL)
    return np.frombuffer(r.stdout, dtype=np.float32).astype(np.float64)


def lone(path):
    x = pcm(path)
    n, hop = 4096, 2048
    w = np.hanning(n)
    f = np.fft.rfftfreq(n, 1 / SR)
    df = f[1]
    run = np.zeros(len(f))
    best, best_hz, frames, tot = 0, 0.0, 0, 0
    for i in range(0, len(x) - n, hop):
        S = 20 * np.log10(np.abs(np.fft.rfft(x[i:i + n] * w)) + 1e-9)
        med = median_filter(S, size=61, mode='nearest')
        pk = (S - med > 15) & (S > np.roll(S, 1)) & (S >= np.roll(S, -1)) & (S > S.max() - 45)
        idx = np.nonzero(pk & (f >= 60))[0]
        low = set(idx.tolist())
        iso = np.zeros(len(f), bool)
        for j in idx:
            if f[j] < 1000 or f[j] > 6000: continue
            under = False
            for k in range(2, 25):
                fj = f[j] / k
                if fj < 60: break
                b = int(round(fj / df))
                if any((b + d) in low for d in (-2, -1, 0, 1, 2)): under = True; break
            if not under: iso[max(0, j - 1):j + 2] = True
        run = np.where(iso, run + 1, 0)
        if run.max() > best: best, best_hz = run.max(), float(f[run.argmax()])
        frames += bool(iso.any())
        tot += 1
    longest = best * hop / SR
    share = 100.0 * frames / max(tot, 1)
    return {'file': path, 'longest_s': round(longest, 2), 'at_hz': round(best_hz), 'share_pct': round(share, 1),
            'clean': bool(longest < LONGEST_S and share < SHARE_PCT)}


def main():
    a = [x for x in sys.argv[1:] if x != '--json']
    R = [lone(p) for p in a]
    if '--json' in sys.argv:
        print(json.dumps(R)); return
    for r in R:
        print('%-70s %s  the longest lone high line %.2f s at %d Hz, in %.1f%% of moments' % (r['file'][-70:], 'clean' if r['clean'] else 'DIRTY', r['longest_s'], r['at_hz'], r['share_pct']))


if __name__ == '__main__':
    main()
