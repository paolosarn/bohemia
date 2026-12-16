#!/usr/bin/env python3
"""BOHEMIA -- GRIP TWO (12/16/26, ask row 1302; VAMILY rule 663, GRIP ONE's ruler). THE END OF THE BARREL, READ OFF THE ART.

Paolo 12/16: 'you have no idea what the end hole of a gun is you keep having muzzle flash not at the end of the gun its insane ur
breaking my fucking heart'. The fight drew every gun's flash at a guess (forward of his feet along the line to his target, a fixed
share of his height up), never at the barrel. This tool measures the barrel's end on every picture of a gun the fight can draw
while a shot goes off, so the flash, the smoke and the round's line leave from it.

THE MEASURE, per gun picture (a cell of a gun sheet, the gun alone, rendered in a man's hands with his body as a holdout):
  1. THE ART. The gun's own pixels; the fist that holds it (GRIP ONE's ruler, slices/rig_hold/grip_hands.json: the right fist
     on that key and facing, the donor man's height); the muzzle is the gun pixel FARTHEST FROM THE FIST on the side he faces
     (the barrel runs forward out of the fist; a stock runs back), its end cap the pixels within a pixel and a half of that
     reach, their middle: the barrel's last pixel along the bore.
  2. THE RIG. One key of one gun is ONE pose turned on the master rig's turntable to eight facings, so the muzzle's offset
     from the fist is one 3-D vector V seen through eight known projections (the master rig's camera: tilted 45 degrees,
     the height stretched by 1/cos(tilt), 45 degrees a facing; GRIP ONE's tool's own numbers). V is fitted by least squares
     to the facings where the art shows the barrel's end (a facing whose end is cut short by his body is dropped), and
     gives the muzzle where his body hides it (facing away: behind him, so the flash is drawn under him) and the ground
     point under the muzzle (for the street the flash lights).
  3. WHERE BOTH ARE THERE, THE ART WINS (the picture is what he sees); the rig only fills what the art cannot show.

THE TABLE (slices/rig_hold/gun_muzzles.json): sheets[<dir/file>][<cell index>] = [mx, my, bx, by, gy] (+ [1] when his body hides the
muzzle on this picture): the muzzle in the cell's own pixels from its top left (x right, y down), the bore's direction on the glass
(x100), the ground under the muzzle (its y in cell pixels; its x is the muzzle's). Cell index: the grid sheets (fight_rig/<look>_guns)
row * 15 + column; the held, own and shield sheets their cell list's own index. Only the keys a shot can be drawn on: the grid's
Aim, the held PAim, CoverPistolAim, CoverLongAim, the shield arm's SAim (own guns: the same in their grid, hold and shield sets).

    python3 tools/bohemia_grip_two_the_muzzle.py                 -> the table, and its numbers
    python3 tools/bohemia_grip_two_the_muzzle.py check [table]   the committed table against the art measured now (the gate's T1)
    python3 tools/bohemia_grip_two_the_muzzle.py sheet <out.png> [file ...]   a contact sheet: body, gun, fist (red), muzzle (yellow,
                                                                            hollow where the rig filled it), for the eye
REUSE CHECK: the fists are GRIP ONE's table, the camera GRIP ONE's tool's constants, the sheets and their cells the fight's own
metadata (fight_rig.json, rig_hold/*.json, own_guns.json, rig_melee/you.json); nothing is drawn into the game.
REFERENCE CHECK (the 9/4 standing duty): nothing is drawn; the measure is on the pictures he already sees.
"""
import json, math, os, sys
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'slices/rig_hold/gun_muzzles.json')
FACINGS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']          # the master rig's turntable order (GRIP ONE's tool)
DIRS = ['S', 'SE', 'E', 'NE', 'N', 'NW', 'W', 'SW']             # the fight sheet's rows
TILT = math.radians(45.0)
CAP = 1.5          # the end cap: gun pixels within this reach of the farthest, art px
FIT_TOL = 2.0      # a facing whose art end is this far off the fitted vector is dropped from the fit
ART_TOL = 2.5      # the art's end within this of the rig's: the art's end stands

RIG = json.load(open(os.path.join(ROOT, 'slices/fight_rig/fight_rig.json')))
HANDS = json.load(open(os.path.join(ROOT, 'slices/rig_hold/grip_hands.json')))
_IMG = {}


def img(path):
    if path not in _IMG: _IMG[path] = np.array(Image.open(os.path.join(ROOT, 'slices', path)).convert('RGBA'))
    return _IMG[path]


def proj(i):
    """the 3 x 3 map from the man's own frame (the rig's world, the height stretched) to [glass x, glass y, toward the glass] for
    fight dir i (the master rig's camera, GRIP ONE's tool's proj without the centre)"""
    th = math.radians(180 - 45 * FACINGS.index(DIRS[i])); c, s = math.cos(th), math.sin(th); ct, st = math.cos(TILT), math.sin(TILT)
    return np.array([[c, -s, 0.0], [-s * ct, -c * ct, -st], [-s * st, -c * st, ct]])


def face_dir(i):
    a = math.radians(45 * i); x, y = math.sin(a), math.cos(a) * math.cos(TILT); n = math.hypot(x, y); return np.array([x / n, y / n])


def fist(look, clip, k, f):
    """the right fist on that key and facing, in the look's fight-cell pixels, and its 'toward the glass' (GRIP ONE's ruler)"""
    L = RIG['looks'][look]; c = HANDS['clips'][clip]; h = c[max(0, min(len(c) - 1, k))][f]
    sc = (L.get('height_m') or 1.72) / 1.72
    return np.array([L['foot'][0] + h[0] * sc, L['foot'][1] + h[1] * sc]), h[4] * sc, sc


def art_end(a, R, F):
    """the barrel's last pixels along the bore: the gun pixel farthest from the gun's own middle on the side he faces (a stock or a
    grip runs back, the barrel forward; the middle, never the ruler's fist, which on the held pistol keys sits a few pixels past the
    drawn hand), its end cap; None if the gun shows nothing there"""
    ys, xs = np.nonzero(a > 0)
    if len(xs) < 3: return None
    P = np.stack([xs + .5, ys + .5], 1)
    c = P.mean(0)
    t = (P - c) @ F
    C = P[t > 0]
    if not len(C): return None
    d = np.hypot(*(C - c).T); m = d.max()
    if m < 1.0: return None
    return C[d >= m - CAP].mean(0)


def near_gun(a, p, r=2.0):
    """is there a gun pixel within r of p (cell px)"""
    ys, xs = np.nonzero(a > 0)
    if not len(xs): return False
    return bool((np.hypot(xs + .5 - p[0], ys + .5 - p[1]) <= r).any())


def solve(items):
    """items: per facing {f, R (fist, cell px), rd, art (or None), off (cell origin in fight-cell px)}: V by least squares on the
    facings whose art shows the end, dropping the worst while it misses by more than FIT_TOL"""
    use = [it for it in items if it['art'] is not None]
    V = None
    while len(use) >= 2:
        A = np.vstack([proj(it['f'])[:2] for it in use]); b = np.concatenate([it['art'] - it['R'] for it in use])
        V = np.linalg.lstsq(A, b, rcond=None)[0]
        res = [np.hypot(*(proj(it['f'])[:2] @ V - (it['art'] - it['R']))) for it in use]
        w = int(np.argmax(res))
        if res[w] <= FIT_TOL: break
        use = use[:w] + use[w + 1:]
    return V, len(use)


def turned(it, V):
    """the muzzle in the master rig's turned, stretched frame (x right, y away from the glass, z up; art px from the ground point):
    the fist's place read back from GRIP ONE's [x, y, toward] plus the turned V"""
    ct, st = math.cos(TILT), math.sin(TILT)
    x, u, w = it['R'][0] + it['off'][0] - it['foot'][0], -(it['R'][1] + it['off'][1] - it['foot'][1]), it['rd']
    qf = np.array([x, u * ct - w * st, u * st + w * ct])
    th = math.radians(180 - 45 * FACINGS.index(DIRS[it['f']])); c, s = math.cos(th), math.sin(th)
    return qf + np.array([c * V[0] - s * V[1], s * V[0] + c * V[1], V[2]])


def family(rows, stats, name):
    """rows: one firing key of one gun on one sheet, its eight facings -> table entries"""
    out = {}
    V, n = solve(rows)
    for it in rows:
        pred = None
        if V is not None:
            P = proj(it['f']); pred = it['R'] + P[:2] @ V
        art = it['art']
        if art is not None and (pred is None or np.hypot(*(art - pred)) <= ART_TOL):
            m, hid, src = art, 0, 'art'
        elif pred is not None:
            # the art does not show the end where the rig puts it: his body hides it (behind him: the muzzle farther from the glass
            # than his middle), or the art's read was a blob seen end on (the rig's point is on the gun's own pixels)
            behind = turned(it, V)[1] > 0   # past his body's middle, away from the glass (the turned frame's y; the glass is at -y)
            shown = near_gun(it['a'], pred)
            if shown: m, src, hid = pred, 'rig', 0                    # on the gun's own pixels: an end seen end on, the art's read was the blob's side
            elif behind: m, src, hid = pred, 'rig', 1                 # his body hides it: the flash goes under him
            elif art is not None: m, src, hid = art, 'art', 0         # in front of him in empty air past the drawn barrel: the drawn barrel wins
            else: m, src, hid = pred, 'rig', 0
            if not shown and not behind: stats['rig_front_unseen'] = stats.get('rig_front_unseen', 0) + 1
        elif art is not None:
            m, hid, src = art, 0, 'art_nofit'
        else:
            stats['none'] = stats.get('none', 0) + 1; stats.setdefault('none_at', []).append(name + ':' + DIRS[it['f']]); continue
        if art is not None and pred is not None: stats.setdefault('agree', []).append(float(np.hypot(*(art - pred))))
        stats[src] = stats.get(src, 0) + 1
        bore = (m - it['R']); bl = np.hypot(*bore)
        if V is not None:   # the bore on the glass: the fitted barrel's own direction (the turned V), never the fist's line
            b2 = proj(it['f'])[:2] @ V; bl2 = np.hypot(*b2)
            if bl2 > 2.0: bore, bl = b2, bl2
        bore = bore / bl if bl > 1e-6 else face_dir(it['f'])
        # the ground under the muzzle: the fist's place in the rig's turned frame, plus the turned V; height to zero
        g = m.copy()
        if V is not None:
            qm = turned(it, V)
            gy = -(qm[1] * math.cos(TILT)) + it['foot'][1] - it['off'][1]   # the ground under the muzzle: its height to zero
            g = np.array([m[0], gy])
        out[it['ci']] = [round(float(m[0]), 1), round(float(m[1]), 1), int(round(bore[0] * 100)), int(round(bore[1] * 100)), round(float(g[1]), 1)] + ([1] if hid else [])
        it['m'], it['hid'] = m, hid
    return out


def grid_sets():
    """the class guns on the grid: fight_rig/<look>_guns.webp, rendered on that look, the Aim keys"""
    G = RIG['guns']; ncol = len(G['cols']); aim = G['clips']['aim']
    files = sorted(set(v['guns'] for v in RIG['looks'].values() if v.get('guns')))
    for fl in files:
        donor = fl[:-len('_guns.webp')]; L = RIG['looks'][donor]; W, H = L['w'], L['h']
        for ki, kind in enumerate(G['order']):
            for k, col in enumerate(aim):
                rows = []
                for f in range(8):
                    row = ki * 8 + f
                    rows.append(dict(sheet='fight_rig/' + fl, ci=row * ncol + col, rect=(col * W, row * H, W, H), off=(0, 0), donor=donor, clip='Aim', k=k, f=f, kind=kind,
                                     body=('fight_rig/' + L['file'], (RIG['clips']['aim'][k] * W, f * H, W, H), (0, 0))))
                yield 'grid:' + fl + ':' + kind + ':' + str(k), rows


HOLD_FIRE = {'pistol': ['PAim', 'CoverPistolAim'], 'rifle': ['CoverLongAim'], 'shotgun': ['CoverLongAim']}


def hold_sets():
    M = json.load(open(os.path.join(ROOT, 'slices/rig_hold/rig_hold.json')))
    seen = set()
    for key, e in sorted(M['looks'].items()):
        d = json.load(open(os.path.join(ROOT, 'slices/rig_hold', e['json'])))
        g = d.get('guns')
        if not g or g['file'] in seen: continue
        donor = g['file'][:-len('_guns.webp')]
        if donor not in RIG['looks']: continue
        dd = d if key == donor else json.load(open(os.path.join(ROOT, 'slices/rig_hold', M['looks'][donor]['json']))) if donor in M['looks'] else d
        seen.add(g['file'])
        for kind, clips in HOLD_FIRE.items():
            for clip in clips:
                ks = g['clips'].get(kind, {}).get(clip)
                if not ks: continue
                for k, fr in enumerate(ks):
                    rows = []
                    for f in range(8):
                        ci = fr[f]
                        if ci is None: rows.append(None); continue
                        c = g['cells'][ci]
                        bci = dd['clips'].get(clip, [[None] * 8] * (k + 1))[k][f] if dd.get('clips') else None
                        body = ('rig_hold/' + dd['sheet']['file'], tuple(dd['sheet']['cells'][bci][:4]), tuple(dd['sheet']['cells'][bci][4:6])) if bci is not None else None
                        rows.append(dict(sheet='rig_hold/' + g['file'], ci=ci, rect=tuple(c[:4]), off=(c[4], c[5]), donor=donor, clip=clip, k=k, f=f, kind=kind, body=body))
                    yield 'hold:' + g['file'] + ':' + kind + ':' + clip + ':' + str(k), rows


def own_sets():
    O = json.load(open(os.path.join(ROOT, 'slices/fight_rig/own_guns.json')))
    want = {'grid': {'aim': 'Aim'}, 'hold': {'PAim': 'PAim', 'CoverPistolAim': 'CoverPistolAim', 'CoverLongAim': 'CoverLongAim'}, 'shield': {'SAim': 'SAim'}}
    for g, e in sorted(O['guns'].items()):
        for sys_, clips in want.items():
            for clip, hc in clips.items():
                ks = e.get(sys_, {}).get(clip)
                if not ks: continue
                for k, fr in enumerate(ks):
                    rows = []
                    for f in range(8):
                        ci = fr[f]
                        if ci is None: rows.append(None); continue
                        c = e['cells'][ci]
                        rows.append(dict(sheet='fight_rig/' + e['file'], ci=ci, rect=tuple(c[:4]), off=(c[4], c[5]), donor='you', clip=hc, k=k, f=f, kind=O['kind'][g], body=None))
                    yield 'own:' + g + ':' + sys_ + ':' + clip + ':' + str(k), rows


def shield_sets():
    """the shield arm's pistol (rig_melee/you.json's 'pistol' on the shield keys): SAim"""
    d = json.load(open(os.path.join(ROOT, 'slices/rig_melee/you.json')))
    p = d.get('props', {}); by = p.get('by', {}).get('pistol', {})
    for clip in ('SAim',):
        q = by.get(clip)
        if not q: continue
        sh = p['sheets'][q['l']]
        for k, fr in enumerate(q['k']):
            rows = []
            for f in range(8):
                ci = fr[f]
                if ci is None: rows.append(None); continue
                c = sh['cells'][ci]
                rows.append(dict(sheet='rig_melee/' + sh['file'], ci=ci, rect=tuple(c[:4]), off=(c[4], c[5]), donor='you', clip=clip, k=k, f=f, kind='pistol', body=None))
            yield 'shield:' + sh['file'] + ':' + clip + ':' + str(k), rows


def measure(rows):
    out = []
    for it in rows:
        if it is None: continue
        L = RIG['looks'][it['donor']]
        R, rd, sc = fist(it['donor'], it['clip'], it['k'], it['f'])
        it['foot'] = np.array(L['foot'], float)
        it['R'] = R - np.array(it['off'], float); it['rd'] = rd
        x, y, w, h = it['rect']; a = img(it['sheet'])[y:y + h, x:x + w, 3]
        it['a'] = a
        it['art'] = art_end(a, it['R'], face_dir(it['f']))
        out.append(it)
    return out


def all_sets():
    for src in (grid_sets, hold_sets, own_sets, shield_sets):
        for name, rows in src(): yield name, rows


def build():
    T = {}; stats = {}; fams = 0
    for name, rows in all_sets():
        rows = measure(rows)
        if not rows: continue
        fams += 1
        ent = family(rows, stats, name)
        T.setdefault(rows[0]['sheet'], {}).update({str(k): v for k, v in ent.items()})
    ag = np.array(stats.get('agree', [0]))
    doc = dict(lane='GRIP TWO', row='ask row 1302', rule='663; GRIP ONE\'s ruler (149, 177)',
               what='sheets[<dir/file>][<cell index>] = [mx, my, bx, by, gy] (+ [1] when his body hides the muzzle on this picture: the flash goes under him): the end of the barrel in the cell\'s own pixels from its top left, the bore on the glass (x100), the ground under the muzzle (its y, cell pixels; its x the muzzle\'s)',
               source='tools/bohemia_grip_two_the_muzzle.py: the gun\'s own pixels (the farthest from the fist on the side he faces, its end cap), the eight facings of one key fitted as one 3-D vector through the master rig\'s camera (GRIP ONE\'s fists and numbers)',
               cell_index='grid sheets (fight_rig/<look>_guns.webp): row * 15 + column; every other sheet: its cell list\'s own index',
               numbers=dict(families=fams, from_art=stats.get('art', 0) + stats.get('art_nofit', 0), from_rig=stats.get('rig', 0), none=stats.get('none', 0),
                            rig_in_front_unseen=stats.get('rig_front_unseen', 0), hidden=sum(1 for s in T.values() for v in s.values() if len(v) > 5),
                            art_vs_rig_median=round(float(np.median(ag)), 2), art_vs_rig_p95=round(float(np.percentile(ag, 95)), 2)),
               sheets=T)
    json.dump(doc, open(OUT, 'w'), separators=(',', ':'))
    print('MUZZLES', OUT, os.path.getsize(OUT), 'bytes;', json.dumps(doc['numbers']))
    return doc


def sheet(outp, only):
    from PIL import ImageDraw
    Z = 3; tiles = []
    for name, rows in all_sets():
        rows = measure(rows)
        if not rows or (only and not any(o in name for o in only)): continue
        family(rows, {}, name)
        for it in rows:
            x, y, w, h = it['rect']; L = RIG['looks'][it['donor']]; W, H = L['w'], L['h']
            t = Image.new('RGBA', (W, H), (52, 60, 52, 255))
            if it.get('body'):
                bf, br, bo = it['body']; bx, by_, bw, bh = br; t.alpha_composite(Image.fromarray(img(bf)[by_:by_ + bh, bx:bx + bw]), (int(bo[0]), int(bo[1])))
            t.alpha_composite(Image.fromarray(img(it['sheet'])[y:y + h, x:x + w]), (int(it['off'][0]), int(it['off'][1])))
            t = t.resize((W * Z, H * Z), Image.NEAREST); dr = ImageDraw.Draw(t)
            R = (it['R'] + it['off']) * Z; dr.rectangle([R[0] - 2, R[1] - 2, R[0] + 2, R[1] + 2], outline=(255, 40, 40, 255))
            if 'm' in it:
                m = (it['m'] + np.array(it['off'])) * Z
                dr.ellipse([m[0] - 5, m[1] - 5, m[0] + 5, m[1] + 5], outline=(255, 230, 0, 255), width=1 if it['hid'] else 2)
                if not it['hid']: dr.point((m[0], m[1]), fill=(255, 230, 0, 255))
            dr.text((3, 3), name.split(':', 1)[1][:40] + ' ' + DIRS[it['f']], fill=(230, 230, 200, 255))
            tiles.append(t.crop((W * Z // 6, 0, W * Z * 5 // 6, H * Z * 3 // 4)))
    if not tiles: print('nothing'); return
    cw, ch = tiles[0].size; cols = 8; rows_ = (len(tiles) + cols - 1) // cols
    S = Image.new('RGBA', (cw * cols, ch * rows_), (30, 30, 30, 255))
    for i, t in enumerate(tiles): S.paste(t.resize((cw, ch)), ((i % cols) * cw, (i // cols) * ch))
    S.convert('RGB').save(outp, quality=88); print('SHEET', outp, len(tiles), 'pictures')


def check(path):
    """the committed table against the art measured now: every firing picture in it, every number the same (to 0.15 px); exit 1 if not"""
    global OUT
    have = json.load(open(path)); keep = OUT; import tempfile; OUT = os.path.join(tempfile.gettempdir(), 'grip_two_muzzle_check_%d.json' % os.getpid())
    try: now = build()
    finally:
        try: os.remove(OUT)
        except OSError: pass
        OUT = keep
    bad, missing, n = [], 0, 0
    for sh, T in now['sheets'].items():
        H = have.get('sheets', {}).get(sh, {})
        for ci, e in T.items():
            n += 1; h = H.get(ci)
            if h is None: missing += 1; continue
            if len(h) != len(e) or abs(h[0] - e[0]) > .15 or abs(h[1] - e[1]) > .15 or abs(h[4] - e[4]) > .15: bad.append(sh + '#' + ci)
    N = now['numbers']; ok = not bad and not missing and N['none'] == 0 and N['art_vs_rig_median'] <= .5 and N['art_vs_rig_p95'] <= 2.0
    print('CHECK', 'ok' if ok else 'RED', json.dumps(dict(pictures=n, missing=missing, moved=len(bad), first=bad[:4], none=N['none'], art_vs_rig_median=N['art_vs_rig_median'], art_vs_rig_p95=N['art_vs_rig_p95'])))
    return ok


if __name__ == '__main__':
    if len(sys.argv) > 2 and sys.argv[1] == 'sheet': sheet(sys.argv[2], sys.argv[3:])
    elif len(sys.argv) > 1 and sys.argv[1] == 'check': sys.exit(0 if check(sys.argv[2] if len(sys.argv) > 2 else OUT) else 1)
    else: build()
