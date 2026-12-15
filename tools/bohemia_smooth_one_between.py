#!/usr/bin/env python3
"""SMOOTH ONE (VAMILY rule 662(b), ask rows 1222 and 1224; Paolo 12/15: 'smooth a'). THE IN-BETWEEN TABLE.

Which two drawn poses may be BLENDED into each other on the glass, and which may not. Measured, never guessed.

THE RULER (the research record's finding: records/BOHEMIA_SMOOTH_ONE_HIS_MEN_MOVE_SMOOTH_12_15_26.md s2): a cross-dissolve
between two drawings reads as motion only while the body moves a little between them; past that it reads as two bodies (the
ghost). For every pair of poses that follow each other in a timeline, both silhouettes are laid on one frame (each cell at its own
offset in the look's box) and the distance every pixel of one has to travel to reach the other is taken; its 95th percentile is the
pair's EDGE SHIFT in art pixels. Per body the median over four facings; per pair the 90th percentile over the sampled bodies. A pair at or under MAX_PX
(3 art px, three percent of a 98 px man, one art pixel is three device pixels on his phone) is blended; over it, the pair keeps its
hard key until the rig renders the in-betweens (step two of the rule, the record's s5).

    python3 tools/bohemia_smooth_one_between.py         writes slices/rig_idles/between.json (the fight, the towns, the camp)

The file is DATA (a modder's file, rule 22): max_px, window_keys (how many keys before a pose lands the blend begins), step_ms (one
in-between every 1/24 s: the film rate) and every measured pair. engine/bohemia_idles.js reads it."""
import json, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'slices/rig_idles/between.json')
MAX_PX = 3.0
WINDOW_KEYS = 2
STEP_MS = round(1000 / 24, 2)
FACINGS = (0, 1, 2, 3)   # S SE E NE: the facings he sees most (the west ones are their mirror renders on the same rig)


def shift(A, B):
    ma, mb = A[..., 3] > 127, B[..., 3] > 127
    if not ma.any() or not mb.any():
        return None
    da = ndimage.distance_transform_edt(~mb)
    db = ndimage.distance_transform_edt(~ma)
    s = np.concatenate([da[ma & ~mb], db[mb & ~ma]])
    return float(np.percentile(s, 95)) if s.size else 0.0


def pair(ima, ca, imb, cb):
    """both cells laid in one frame the size of their union box (each at its own offset in the look's box), 2 px of margin"""
    x0, y0 = min(ca[4], cb[4]) - 2, min(ca[5], cb[5]) - 2
    x1, y1 = max(ca[4] + ca[2], cb[4] + cb[2]) + 2, max(ca[5] + ca[3], cb[5] + cb[3]) + 2
    out = []
    for im, c in ((ima, ca), (imb, cb)):
        x, y, w, h, ox, oy = c[:6]
        f = np.zeros((y1 - y0, x1 - x0, 4), np.uint8)
        f[oy - y0:oy - y0 + h, ox - x0:ox - x0 + w] = im[y:y + h, x:x + w]
        out.append(f)
    return out


def pairs_of(timelines):
    out = set()
    for kind, tl in timelines.items():
        seq = [p for p, n in tl]
        for a, b in zip(seq, seq[1:]):
            if a != b:
                out.add((a, b))
        # the last pose hands over to the next slot's first: the rest and every first pose of the set
    return out


def measure(sheet_of, poses, timelines, worst, seen, label):
    """sheet_of(pose) -> (numpy image, cells) ; poses[pose] -> 8 cell indices"""
    for a, b in sorted(pairs_of(timelines) | {(r, f) for r in REST for f in FIRST} | {(f, r) for r in REST for f in LAST}):
        if a not in poses or b not in poses:
            continue
        vals = []
        for f in FACINGS:
            ia, ib = poses[a][f], poses[b][f]
            if ia is None or ib is None:
                continue
            ima, ca = sheet_of(a); imb, cb = sheet_of(b)
            A, B = pair(ima, ca[ia], imb, cb[ib]); v = shift(A, B)
            if v is not None:
                vals.append(v)
        if not vals:
            continue
        m = round(float(np.median(vals)), 2)
        for k in (a + '>' + b, b + '>' + a):
            worst.setdefault(k, []).append(m)
            seen.setdefault(k, set()).add(label)


REST, FIRST, LAST = set(), set(), set()


def main():
    worst, seen = {}, {}
    M = json.load(open(os.path.join(ROOT, 'slices/rig_idles/rig_idles.json')))
    T = M['timelines']
    global REST, FIRST, LAST
    REST = {'C'}
    FIRST = {tl[0][0] for tl in T.values()}
    LAST = {tl[-1][0] for tl in T.values()}
    looks = [k for k in sorted(M['looks']) if os.path.exists(os.path.join(ROOT, 'slices/rig_idles', k + '.json'))]
    # a spread of bodies: the player, the cast, the gangs, the beasts (every fourth look, and every beast)
    pick = [k for i, k in enumerate(looks) if i % 10 == 0 or k.startswith('beast_') or k in ('you', 'fight_you')]
    for lk in pick:
        d = json.load(open(os.path.join(ROOT, 'slices/rig_idles', lk + '.json')))
        for st, S in (d.get('sheets') or {}).items():
            p = os.path.join(ROOT, 'slices/rig_idles', S['file'])
            if not os.path.exists(p) or st not in d.get('poses', {}):
                continue
            im = np.array(Image.open(p).convert('RGBA'))
            measure(lambda pose: (im, S['cells']), d['poses'][st], T, worst, seen, lk + ':' + st)
    TW = json.load(open(os.path.join(ROOT, 'slices/rig_town/rig_town.json')))
    TT = TW['timelines']
    REST = {A['rest'] for A in TW['activities'].values() if A.get('rest')}
    FIRST = {tl[0][0] for tl in TT.values()}
    LAST = {tl[-1][0] for tl in TT.values()}
    tlooks = sorted(TW['looks'])
    for i, lk in enumerate(tlooks):
        if i % 12:
            continue
        jp = os.path.join(ROOT, 'slices/rig_town', TW['looks'][lk]['json'])
        if not os.path.exists(jp):
            continue
        d = json.load(open(jp))
        for act, S in (d.get('sheets') or {}).items():
            p = os.path.join(ROOT, 'slices/rig_town', S['file'])
            if not os.path.exists(p) or act not in d.get('poses', {}):
                continue
            im = np.array(Image.open(p).convert('RGBA'))
            measure(lambda pose: (im, S['cells']), d['poses'][act], TT, worst, seen, lk + ':' + act)
    # a pair's number is the 90th percentile of its per-body medians: nine bodies in ten move it this little or less (the worst
    # single body of 81 is one odd render, and one odd render is not the rule for the other eighty)
    # THE FIGHT'S HELD IDLES (slices/rig_hold: a pistol in his hand, in cover with a long gun, a pistol or bare hands): their
    # timelines are key numbers into each clip, so a pair is named 'hold:<clip>:<a>><b>' (the fight's holdIdle asks it by that name)
    HM = json.load(open(os.path.join(ROOT, 'slices/rig_hold/rig_hold.json')))
    for i, lk in enumerate(sorted(HM['looks'])):
        if i % 6:
            continue
        jp = os.path.join(ROOT, 'slices/rig_hold', HM['looks'][lk]['json'])
        if not os.path.exists(jp):
            continue
        d = json.load(open(jp)); Sh = d['sheet']; p = os.path.join(ROOT, 'slices/rig_hold', Sh['file'])
        if not os.path.exists(p):
            continue
        im = np.array(Image.open(p).convert('RGBA'))
        for clip, tls in HM['timelines'].items():
            ck = d['clips'].get(clip)
            if not ck:
                continue
            prs = set()
            for tl in tls:
                seq = [a for a, n in tl]
                prs |= {(a, b) for a, b in zip(seq, seq[1:]) if a != b}
            for a, b in prs:
                if a >= len(ck) or b >= len(ck):
                    continue
                vals = []
                for f in FACINGS:
                    ia, ib = ck[a][f], ck[b][f]
                    if ia is None or ib is None:
                        continue
                    A, B = pair(im, Sh['cells'][ia], im, Sh['cells'][ib]); v = shift(A, B)
                    if v is not None:
                        vals.append(v)
                if vals:
                    m = round(float(np.median(vals)), 2)
                    for k in ('hold:%s:%d>%d' % (clip, a, b), 'hold:%s:%d>%d' % (clip, b, a)):
                        worst.setdefault(k, []).append(m); seen.setdefault(k, set()).add(lk + ':hold')
    worst = {k: round(float(np.percentile(v, 90)), 2) for k, v in worst.items()}
    blend = sorted(k for k, v in worst.items() if v <= MAX_PX)
    out = {
        'version': 1, 'lane': 'SMOOTH ONE', 'rule': 'VAMILY 662(b)', 'ask': [1222, 1224],
        'source': 'tools/bohemia_smooth_one_between.py (edge shift p95 between two poses laid in one box; per body the median over facings S SE E NE; per pair the 90th percentile over the sampled bodies)',
        'record': 'records/BOHEMIA_SMOOTH_ONE_HIS_MEN_MOVE_SMOOTH_12_15_26.md',
        'max_px': MAX_PX, 'window_keys': WINDOW_KEYS, 'step_ms': STEP_MS,
        'about': 'a pose pair whose edge shift is at or under max_px is drawn as a cross-dissolve over the last window_keys keys before the next pose lands on its key (one in-between every step_ms); over it, the hard key holds until the rig renders the in-betweens',
        'looks_sampled': len(set(x for v in seen.values() for x in v)),
        'blend': len(blend), 'hard': len(worst) - len(blend),
        'pairs': {k: worst[k] for k in sorted(worst)},
    }
    json.dump(out, open(OUT, 'w'), indent=0, sort_keys=False)
    print('pairs', len(worst), 'blend', len(blend), 'hard', len(worst) - len(blend), 'looks', out['looks_sampled'])


if __name__ == '__main__':
    main()
