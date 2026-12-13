#!/usr/bin/env python3
"""SOUND SWEEP ONE: what he hears, scene by scene, off the recording of the end of the chain (12/13/26).
   python3 tools/bohemia_sound_sweep_one_scenes.py <heard.json> <heard.webm>
   The ear's recording (MediaRecorder on the shell's brickwall) is cut by the scene clock the ear kept (the AudioContext's own time);
   per scene: its RMS level, the loudest 400 ms, both flat and through a phone's band (two 350 Hz high-passes), the longest stretch
   under -60 dBFS, and the brickwall's worst gain reduction. The town screen's own AudioContext is not in this recording (it has its
   own speaker path): its sounds are read per start from the ear's log."""
import sys, json, subprocess, math
import numpy as np
from scipy.signal import butter, sosfilt
SR = 16000
def main():
    H = json.load(open(sys.argv[1])); E = H['ears']
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[2], '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, dtype=np.float32).astype(np.float64)
    sos = butter(2, 350, 'highpass', fs=SR, output='sos'); ph = sosfilt(sos, sosfilt(sos, x))
    t0 = H.get('rec_t0') or float(sys.argv[3]) if len(sys.argv) > 3 else None
    if t0 is None: raise SystemExit('give the recording start (ac time) as the third argument')
    sc = E['sc'] + [[1e9, 'END']]
    red = E.get('red') or []
    out = []
    for (a, name), (b, _) in zip(sc, sc[1:]):
        i, j = int(max(0, a - t0) * SR), int(max(0, min(b, t0 + len(x) / SR) - t0) * SR)
        if j - i < SR * 0.5: continue
        seg, segp = x[i:j], ph[i:j]
        def loud(s):
            n = int(0.4 * SR); c = np.cumsum(np.concatenate([[0], s * s])); m = (c[n:] - c[:-n]) / n; return 10 * math.log10(max(m.max(), 1e-12))
        rms = 10 * math.log10(max(np.mean(seg * seg), 1e-12)); rmsp = 10 * math.log10(max(np.mean(segp * segp), 1e-12))
        n = int(0.1 * SR); blocks = [10 * math.log10(max(np.mean(seg[k:k + n] ** 2), 1e-12)) for k in range(0, len(seg) - n, n)]
        run = best = 0
        for v in blocks:
            run = run + 1 if v < -60 else 0; best = max(best, run)
        rr = [r for (t, r, s) in red if a <= t < b]
        out.append({'scene': name, 's': round((j - i) / SR, 1), 'rms': round(rms, 1), 'loud400': round(loud(seg), 1), 'phone_rms': round(rmsp, 1), 'phone_loud400': round(loud(segp), 1),
                    'silent_s': round(best * 0.1, 1), 'lim_worst': round(min(rr), 1) if rr else None})
    for o in out: print('  %-18s %6.1fs  rms %6.1f  loud400 %6.1f | phone rms %6.1f loud400 %6.1f | silent %4.1fs | brickwall %s' % (o['scene'][:18], o['s'], o['rms'], o['loud400'], o['phone_rms'], o['phone_loud400'], o['silent_s'], o['lim_worst']))
    if '--json' in sys.argv: json.dump(out, open(sys.argv[sys.argv.index('--json') + 1], 'w'), indent=1)
if __name__ == '__main__': main()
