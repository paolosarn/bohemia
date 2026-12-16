#!/usr/bin/env python3
"""BOHEMIA -- SLOP HUNT TOWNS (12/15/26; ask row 1226): LAY THE MENDED REGIONS INTO THE SHIPPED TOWN PICTURES.

tools/bohemia_slop_hunt_towns_region_render.py renders, for one town, only the rectangles where its scene changed (each to its own
<picture>_r<n>.png, full frame, the rest of the frame empty), listed in plan_<slug>.json. This lays each into the shipped picture
(slices/settlement_ground_towns/), the same way every shipped picture was cut from its render (the upright's top 1820 rows; the wide
whole), with an 8-pixel feathered edge. BEFORE laying it, the region's edge band (its outer 10 px, where nothing changed) is compared
with the shipped pixels: the same scene and the same seed give the same pixels there (to the webp's loss); a band that does not match
means the region is not of this picture, and it is NOT laid (printed, never forced).

  python3 tools/bohemia_slop_hunt_towns_lay_regions.py <render folder> <slug> [--dry]
"""
import os, sys, json
from PIL import Image, ImageFilter
import numpy as np

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHIP = os.path.join(R, 'slices/settlement_ground_towns')
REC = []
BAND, FEATHER, LIMIT = 10, 8, 9.0     # the band compared, the feather laid, the mean difference (of 255) the band may show (webp q82)


def shipped_of(render_png, slug):
    b = os.path.basename(render_png)[:-4]
    night = b.endswith('_night'); b = b[:-6] if night else b
    if os.path.basename(os.path.dirname(render_png)) == 'wide': name = slug
    else:
        key = b[len(slug) + 1:]
        name = slug + '_tall' + ('' if key == 'plain' else '_' + key)
    return os.path.join(SHIP, name + ('_night' if night else '') + '.webp')


PIN = 'a597c08a8'   # the scene the regions are rendered from (tools/bohemia_slop_hunt_towns_region_render.py PIN)
_REF = {}


def theirs_of(tgt):
    """12/16: what ANOTHER lane has painted on this picture since the pinned scene (WIDE TWO's town that goes on past the frame reached
    into Anarchists' corner, and a region laid there painted over it): the picture as it stood before this lane first touched it, against
    the picture at the pin; changed by more than the webp's grain, as a patch. Those pixels are kept as they are and are never the judge"""
    if tgt in _REF: return _REF[tgt]
    import subprocess, io
    rel = os.path.relpath(tgt, R)
    try:
        log = subprocess.check_output(['git', '-C', R, 'log', '--format=%h %s', '--', rel]).decode().split('\n')
        mine = [l.split()[0] for l in log if l and 'SLOP HUNT TOWNS' in l]
        ref = (mine[-1] + '^') if mine else 'HEAD'
        g = lambda r: np.asarray(Image.open(io.BytesIO(subprocess.check_output(['git', '-C', R, 'show', '%s:%s' % (r, rel)], stderr=subprocess.DEVNULL))).convert('RGB')).astype(np.float32)
        pin, bef = g(PIN), g(ref)
        th = np.abs(bef - pin).mean(-1) > 12
        from scipy import ndimage
        th = ndimage.binary_dilation(ndimage.binary_opening(th, iterations=1), iterations=3)
    except Exception as e:
        th = None
    _REF[tgt] = th; return th


def main():
    folder, slug = sys.argv[1], sys.argv[2]; dry = '--dry' in sys.argv
    plan = json.load(open(os.path.join(folder, 'plan_%s.json' % slug)))
    report = []
    global REC; REC = []
    for png, regs in sorted(plan.items()):
        tgt = shipped_of(png, slug)
        if not regs or not os.path.exists(tgt): continue
        base = Image.open(tgt).convert('RGB'); A = np.asarray(base).astype(np.float32); W, H = base.size
        laid = 0
        for i, r in enumerate(regs):
            rp = png.replace('.png', '_r%d.png' % i)
            if not os.path.exists(rp): report.append((os.path.basename(tgt), i, 'not rendered')); continue
            im = Image.open(rp).convert('RGBA')
            x0, y0, x1, y1 = max(0, r[0]), max(0, r[1]), min(W, r[2]), min(H, r[3])
            if x1 - x0 < 3 * BAND or y1 - y0 < 3 * BAND: continue
            reg = np.asarray(im.crop((x0, y0, x1, y1))).astype(np.float32)
            if reg[..., 3].mean() < 250: report.append((os.path.basename(tgt), i, 'region empty')); continue
            old = A[y0:y1, x0:x1]
            # a side that sits on the picture's own border is no seam: it is neither compared nor feathered (12/16: the feather there
            # let half of Blues' scissors sign bleed back in at the left edge)
            seam = (x0 > 0, y0 > 0, x1 < W, y1 < H)          # left, top, right, bottom
            band = np.zeros(old.shape[:2], bool)
            if seam[1]: band[:BAND, :] = True
            if seam[3]: band[-BAND:, :] = True
            if seam[0]: band[:, :BAND] = True
            if seam[2]: band[:, -BAND:] = True
            TH = theirs_of(tgt); th = TH[y0:y1, x0:x1] if TH is not None else np.zeros(old.shape[:2], bool)
            band &= ~th                                          # their paint is never the judge of the seam
            if not band.any(): report.append((os.path.basename(tgt), i, 'NOT LAID: no edge left outside another lane\'s paint')); continue
            d = float(np.abs(reg[..., :3][band] - old[band]).mean())
            inner = float(np.abs(reg[..., :3][~band] - old[~band]).mean())
            if d > LIMIT: report.append((os.path.basename(tgt), i, 'NOT LAID: the edge band differs by %.1f' % d)); continue
            def ramp(n, lo, hi):
                v = np.ones(n, np.float32); k = np.arange(n, dtype=np.float32)
                if lo: v = np.minimum(v, np.clip((k - FEATHER / 2) / FEATHER, 0, 1))
                if hi: v = np.minimum(v, np.clip((n - 1 - k - FEATHER / 2) / FEATHER, 0, 1))
                return v
            m = ramp(y1 - y0, seam[1], seam[3])[:, None] * ramp(x1 - x0, seam[0], seam[2])[None, :]
            if th.any():                                         # keep every pixel another lane painted, feathered off it
                from scipy import ndimage
                m = np.minimum(m, ndimage.uniform_filter(1.0 - th.astype(np.float32), size=7)); m[th] = 0.0
            before = [round(float(v), 2) for v in old[FEATHER:-FEATHER, FEATHER:-FEATHER].reshape(-1, 3).mean(0)]
            A[y0:y1, x0:x1] = old * (1 - m[..., None]) + reg[..., :3] * m[..., None]
            after = [round(float(v), 2) for v in A[y0 + FEATHER:y1 - FEATHER, x0 + FEATHER:x1 - FEATHER].reshape(-1, 3).mean(0)]
            laid += 1; report.append((os.path.basename(tgt), i, 'laid: band %.1f, inside %.1f, box %s%s' % (d, inner, [x0, y0, x1, y1], ', kept %d px of another lane\'s paint' % int(th.sum()) if th.any() else '')))
            REC.append({'picture': os.path.basename(tgt), 'box': [x0, y0, x1, y1], 'band': round(d, 2), 'inside': round(inner, 2), 'before': before, 'after': after, 'kept_theirs_px': int(th.sum())})
        if laid and not dry:
            Image.fromarray(np.clip(A, 0, 255).astype(np.uint8)).save(tgt, quality=82, method=6)
    for r in report: print('  %-34s r%d  %s' % r)
    recp = os.path.join(R, 'records/target/slop_hunt_towns_laid.json')   # what the gate reads: each region laid, the picture's mean inside it before and after
    if not dry and REC:
        allr = json.load(open(recp)) if os.path.exists(recp) else {'_about': 'SLOP HUNT TOWNS 12/15 (ask row 1226): every region of a shipped town picture re-rendered from its mended scene and laid in (tools/bohemia_slop_hunt_towns_region_render.py, tools/bohemia_slop_hunt_towns_lay_regions.py); before/after are the mean RGB inside the region (its feather off), for gates/slop_hunt_towns_gate.js B2', 'laid': []}
        keep = [e for e in allr['laid'] if e['picture'] not in {r['picture'] for r in REC}]
        allr['laid'] = keep + REC; json.dump(allr, open(recp, 'w'), indent=1)


if __name__ == '__main__':
    main()
