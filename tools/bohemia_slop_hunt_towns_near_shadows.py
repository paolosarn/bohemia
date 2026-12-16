#!/usr/bin/env python3
"""BOHEMIA -- SLOP HUNT TOWNS (12/16/26; ask row 1226): HIS CAMERA'S NEAR SHADOWS ARE SHADOWS, NOT BLACK HOLES.

His place's camera draws a NEAR layer over everything on its lots (records/target/home_settlement/near*/: the street light's arm, the
fan palm beside camera 1, the lines, rendered over the block with its ground as a shadow catcher, so the near things' shadows land on
his lots). tools/bohemia_home_settlement_pipeline_11_3_26.py cut that layer's alpha to two levels for a crisp edge on a thing
(np.where(al > 0.5, 255, (al > 0.12) * 150)), and the same cut made every shadow over half its strength SOLID BLACK: on the glass, by
day, a black hole with a grey rim on the lots (the palm crown's shadow) and a black stroke (the arm's), by night the same. Measured:
in every near picture the flat-black pixels sit at exactly alpha 150 and 255 and nothing else.

The pipeline is mended at its source for its next run (_near_alpha: a shadow keeps its own strength, never past SHADOW_MAX). Its raw
renders are not in the repo, so the shipped pictures are re-cut here by the same rule: a flat-black pixel (the catcher's colour) at
alpha 150 or 255 in a patch that touches no thing's own pixels is a shadow; its alpha becomes the shadow's strength (the core and the
rim kept apart), softened one pixel. A flat-black edge that touches a thing (the palm trunk's dark side at night) is the thing's, kept.
Run twice, it changes nothing the second time (no shadow pixel is left at 150 or 255).

  python3 tools/bohemia_slop_hunt_towns_near_shadows.py [--dry]
"""
import os, sys, glob, json
import numpy as np
from PIL import Image
from scipy import ndimage

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = os.path.join(R, 'records/target/home_settlement')
# the shadow's strength on the glass: the core (cut to 255 before) and the rim (cut to 150): by day sand in a palm's shadow is the sand
# at about half its light (the open sky fills it); by night the camera's own infrared lamp throws harder shadows
STRENGTH = {'day': (112, 64), 'night': (148, 92)}


DARK = {'day': (16, 24), 'night': (8, 16)}   # the catcher's black after the tape's 8-step levels (and its grain), and the least a lit thing reads


def shadow_mask(a, light):
    al = a[..., 3]; mx = a[..., :3].max(-1); lo, hi = DARK[light]
    flat = (al > 0) & (mx <= lo) & ((al == 150) | (al == 255))
    thing = (al > 0) & (mx >= hi)
    lab, n = ndimage.label(flat, structure=np.ones((3, 3), int))
    if not n: return np.zeros_like(flat), 0, 0
    near_thing = ndimage.binary_dilation(thing, structure=np.ones((3, 3), bool))
    touch = np.unique(lab[near_thing & flat]); keep = np.ones(n + 1, bool); keep[0] = False; keep[touch] = False
    return keep[lab], int(n), int(len(touch) - (1 if 0 in touch else 0))


def recut(path, light):
    a = np.asarray(Image.open(path).convert('RGBA')).astype(np.int32)
    m, n, kept = shadow_mask(a, light)
    if not m.any(): return None
    core, rim = STRENGTH[light]
    want = np.zeros(a.shape[:2], np.float32)
    want[m & (a[..., 3] == 255)] = core; want[m & (a[..., 3] == 150)] = rim
    soft = ndimage.uniform_filter(want, size=3)                 # one pixel of softness, the shadow's own edge
    reach = ndimage.binary_dilation(m, structure=np.ones((3, 3), bool)) & (a[..., 3] == 0)
    out = a.copy()
    out[..., 3] = np.where(m, np.maximum(soft, want * .6), out[..., 3])
    out[..., 3] = np.where(reach, np.minimum(soft, rim * .5), out[..., 3])   # the soft edge spills a pixel onto the bare ground
    out[..., :3] = np.where((m | reach)[..., None], a[..., :3] * (m[..., None]) + 0, out[..., :3])
    return out.clip(0, 255).astype(np.uint8), int(m.sum()), n, kept


LIGHTS = (('near', 'night'), ('near_hi', 'night'), ('near_hi_day', 'day'))


def count(path, light):
    """the gate's read: how many pixels of this picture are a shadow cut to solid (a black hole)"""
    return int(shadow_mask(np.asarray(Image.open(path).convert('RGBA')).astype(np.int32), light)[0].sum())


def main():
    if '--count' in sys.argv:   # gates/slop_hunt_towns_gate.js H2: every near picture, or one (--count <png> <day|night>)
        i = sys.argv.index('--count'); a = sys.argv[i + 1:]
        if len(a) >= 2: print(json.dumps({'total': count(a[0], a[1])})); return
        per = {os.path.relpath(p, R): count(p, light) for d, light in LIGHTS for p in sorted(glob.glob(os.path.join(BASE, d, '*.png')))}
        print(json.dumps({'total': sum(per.values()), 'pictures': len(per), 'holes': {k: v for k, v in per.items() if v}})); return
    dry = '--dry' in sys.argv; rec = []
    for d, light in LIGHTS:
        for p in sorted(glob.glob(os.path.join(BASE, d, '*.png'))):
            r = recut(p, light)
            if r is None: continue
            o, px, n, kept = r
            rec.append({'picture': os.path.relpath(p, R), 'shadow_px': px, 'patches': n, 'kept_as_things': kept,
                        'alpha_max_after': int(o[..., 3][shadow_mask(np.asarray(Image.open(p).convert('RGBA')).astype(np.int32), light)[0]].max())})
            print('  %-60s %5d shadow px, %d patches (%d touch a thing, kept)' % (os.path.relpath(p, R), px, n, kept))
            if not dry: Image.fromarray(o).save(p, optimize=True)
    if not dry and rec:
        json.dump({'_about': __doc__.split('\n\n')[0], 'strength': STRENGTH, 'recut': rec},
                  open(os.path.join(R, 'records/target/slop_hunt_towns_near_shadows.json'), 'w'), indent=1)


if __name__ == '__main__':
    main()
