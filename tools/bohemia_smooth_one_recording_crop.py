#!/usr/bin/env python3
"""SMOOTH ONE (rule 662): the crop of tools/bohemia_smooth_one_recording.js. In <dir>/off and <dir>/on (the glass, every composited
frame), the window where the NEW recording changes a little most often and the OLD one rarely (a person breathing) is found; that
window is laid out frame by frame (top: the old way, bottom: the new, x2) in <dir>/strip.png, and both are written as animated webp
(<dir>/off.webp, <dir>/on.webp, at the recording's own frame times) to watch.
python3 tools/bohemia_smooth_one_recording_crop.py <dir>"""
import glob, os, sys
import numpy as np
from PIL import Image

D = sys.argv[1]
W, H = 80, 120


def frames(way):
    fs = sorted(glob.glob(os.path.join(D, way, '*.jpg')))
    return [np.asarray(Image.open(f).convert('RGB'), dtype=np.int16) for f in fs]


def busy(F):
    ch = np.zeros(F[0].shape[:2])
    for a, b in zip(F, F[1:]):
        d = np.abs(a - b).sum(-1)
        ch += ((d > 24) & (d < 500))
    return ch


off, on = frames('off'), frames('on')
if len(off) < 3 or len(on) < 3:
    print('too few frames', len(off), len(on)); sys.exit(0)
score = busy(on) - 0.5 * busy(off)
I = score.cumsum(0).cumsum(1)
Hh, Ww = score.shape
best, at = -1e18, (0, 0)
for y in range(0, Hh - H, 4):
    for x in range(0, Ww - W, 4):
        v = I[y + H - 1, x + W - 1] - (I[y - 1, x + W - 1] if y else 0) - (I[y + H - 1, x - 1] if x else 0) + (I[y - 1, x - 1] if x and y else 0)
        if v > best:
            best, at = v, (x, y)
x, y = at
k, cols = 2, 30
rows = []
for F in (off, on):
    row = Image.new('RGB', (W * k * cols, H * k), (24, 20, 16))
    for i, f in enumerate(F[:cols]):
        row.paste(Image.fromarray(f[y:y + H, x:x + W].astype(np.uint8)).resize((W * k, H * k), Image.NEAREST), (i * W * k, 0))
    rows.append(row)
img = Image.new('RGB', (rows[0].width, rows[0].height * 2 + 6), (210, 170, 70))
img.paste(rows[0], (0, 0)); img.paste(rows[1], (0, rows[0].height + 6)); img.save(os.path.join(D, 'strip.png'))
for way, F in (('off', off), ('on', on)):
    ims = [Image.fromarray(f[y:y + H, x:x + W].astype(np.uint8)).resize((W * 3, H * 3), Image.NEAREST) for f in F]
    ims[0].save(os.path.join(D, way + '.webp'), save_all=True, append_images=ims[1:], duration=1000 // 60, loop=0, lossless=False, quality=80)
print('window %d,%d frames off %d on %d' % (x, y, len(off), len(on)))
