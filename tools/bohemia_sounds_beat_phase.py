#!/usr/bin/env python3
"""BOHEMIA - THE BEAT ON THE GRID, OFF THE FILE (SOUNDS NINE 12/11/26): the game's own SONGBOOK.beatPhase (tools/bohemia_sounds_the_songs_go_in_patch.py,
'THE BEAT ON THE GRID' in gates/the_songs_go_in_gate.js) run on a level file, decoded at 24 kHz as a phone and the book's b24 songs decode:
the loudness in 2.5 ms frames, folded on the eighth note (0.25 s) from 0.05 s, the steepest rise of the average; ms off the grid and how
steep (the rise over the mean). The gate wants every decoded level within 15 ms.
  python3 tools/bohemia_sounds_beat_phase.py <level.mp3> ...
"""
import json, subprocess, sys
import numpy as np


def phase(path, sr=24000):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(sr), '-f', 'f32le', 'pipe:1'], capture_output=True, check=True, stdin=subprocess.DEVNULL)
    d = np.abs(np.frombuffer(r.stdout, dtype=np.float32).astype(np.float64))
    fr = max(1, round(sr * 0.0025)); n = len(d) // fr
    a = d[:n * fr].reshape(n, fr).mean(axis=1)
    t = np.arange(n) * fr / sr - 0.05
    keep = t >= 0
    j = (np.floor((t[keep] % 0.25) / 0.0025).astype(int)) % 100
    s = np.bincount(j, weights=a[keep], minlength=100); c = np.bincount(j, minlength=100)
    avg = np.where(c > 0, s / np.maximum(c, 1), 0); mean = avg.mean()
    rise = avg - np.roll(avg, 1); b = int(np.argmax(rise)); ms = b * 2.5
    if ms > 125: ms -= 250
    return {'file': path, 'ms_off_the_grid': ms, 'rise': round(float(rise[b] / (mean or 1)), 2)}


if __name__ == '__main__':
    for p in sys.argv[1:]: print(json.dumps(phase(p)))
