#!/usr/bin/env python3
"""SOUND SWEEP ONE: one number for how loud a sound is to him (12/13/26).
   level(path) -> {'peak': dBFS, 'loud': loudest 400 ms RMS dBFS, 'phone': the same through a phone speaker's band (two 350 Hz
   high-passes, the fleet's own phone measure), 'dur': s}. Decoded by ffmpeg to 48 kHz mono float.
   python3 tools/bohemia_sound_sweep_one_level.py <files...>"""
import subprocess, sys, json, math
import numpy as np
from scipy.signal import butter, sosfilt

SR = 48000
_SOS = butter(2, 350, 'highpass', fs=SR, output='sos')

def decode(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).astype(np.float64)

def loudest(x, win=0.4):
    n = max(1, int(win * SR))
    if len(x) < n: x = np.concatenate([x, np.zeros(n - len(x))])
    c = np.cumsum(np.concatenate([[0.0], x * x]))
    ms = (c[n:] - c[:-n]) / n
    return 10 * math.log10(max(ms.max(), 1e-12))

def level(path=None, x=None):
    if x is None: x = decode(path)
    ph = sosfilt(_SOS, sosfilt(_SOS, x))
    return {'peak': round(20 * math.log10(max(np.abs(x).max(), 1e-9)), 1), 'loud': round(loudest(x), 1), 'phone': round(loudest(ph), 1), 'dur': round(len(x) / SR, 2)}

if __name__ == '__main__':
    for p in sys.argv[1:]:
        try: print(json.dumps(dict(level(p), file=p)))
        except Exception as e: print(json.dumps({'file': p, 'err': str(e)[:120]}))
