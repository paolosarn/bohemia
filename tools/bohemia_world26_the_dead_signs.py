#!/usr/bin/env python3
"""THE SHUT SHOP GOES DARK (WORLD 26, 12/5/26; ask row 872, EYES FIVE 3(b): 'a shut shop still wears its sign lit: a boarded clinic
shows its green cross lit beside the red X; a boarded barber its scissors and its pole; a shut bar its cocktail glass').

MEASURED: COOK EIGHT's 12/4zzi and 12/4zzk drew every shop's front into the fourteen towns' pictures (a sign on its wall or its post,
its props at the facade's ends, salvage on a tall roof), one picture for every game; which shops a town has is rolled per game (rule
503), so a shop the game shut still wore its front, lit. The town screen laid its shutter and its dead sign (WORLD 22's drawShut) on
top, and the live front beside it said open.

NOW: the front comes off a shut shop, at the source. For every picture (14 towns x wide / tall / tall_left / tall_right x day / night)
this tool takes the picture as it was before COOK EIGHT dressed it (its parent commit) and the picture now; where they differ inside a
shop that can be shut (the gun shop, the armour shop, the stall that sells both, the bar, the barber, the doctor) is that shop's
front. Each differing piece is given to the nearest shop box (0 inside it, at most NEAR past it; so a neighbour's front is never
taken), and becomes a patch with a soft edge, in one small atlas per picture: the old pixels back in where the two pictures agree
round it (the front taken down), else its own lights switched off (Blues' night picture before COOK EIGHT was lit another way: its
pixels put back made blotches). A colour pass switches off a shut doctor's green and a shut bar's pink that both pictures share. The town screen draws a shut shop's
patches over the picture before its shutter (slices/BOHEMIA_SETTLEMENT_SCREEN.html deadSigns), so the shut shop stands undressed,
its sign down, its shutter and its dead sign on it; an open shop keeps its front. Nothing is invented: every pixel is COOK's own
render of the same building before the dressing.

  python3 tools/bohemia_world26_the_dead_signs.py build [town ...]   writes slices/settlement_ground_towns/dead_signs/
  python3 tools/bohemia_world26_the_dead_signs.py check              the atlases match the pictures and the list (the gate's S leg)
"""
import io, json, os, subprocess, sys
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOWNS = os.path.join(R, 'slices', 'settlement_ground_towns')
OUT = os.path.join(TOWNS, 'dead_signs')
LIST = os.path.join(OUT, 'dead_signs.json')
SHUT = ['arms', 'smith', 'armourer', 'bar', 'barber', 'clinic']         # the town screen's townMixClose RL less the kennel and the yard (always open)
KMAP = {'posts': 'hall', 'board': 'board', 'stall': 'stall', 'barber': 'barber', 'clinic': 'clinic'}   # the screen's KMAP
COOK8 = ('dd0fda3ba', 'a336df3a6')                                       # COOK EIGHT's two commits: the fronts
THRESH = 54          # summed RGB difference that is a real change (the renders' own noise sits under ~30)
MIN_PIECE = 40       # pixels: a smaller differing piece is noise (a grain, a pebble's edge)
GROW = 3             # px the mask grows past the piece (its antialiased rim)
FEATHER = 1.6        # px of soft edge
NEAR = 90            # px past a box a piece may still be its shop's (the bar's glass on its post at the back of its patch)
RING = 6             # px round a piece where the old and the new picture must agree for the old pixels to go back in
RING_OK = 9.0        # median per-channel difference in that ring: more, and the old render was lit another way (a seam): the light goes off instead
DIM = 0.36           # a light switched off: its own pixels, grey, at this much of their brightness


def git_bytes(rev, rel):
    return subprocess.run(['git', 'show', '%s:%s' % (rev, rel)], cwd=R, capture_output=True, check=True).stdout


def dressed_by(rel):
    """the COOK EIGHT commit that dressed this picture (the newest of the two that touched it), or None"""
    out = subprocess.run(['git', 'log', '--format=%h', '--', rel], cwd=R, capture_output=True, text=True, check=True).stdout.split()
    for h in out:
        if any(h.startswith(c[:len(h)]) or c.startswith(h) for c in COOK8):
            return h
    return None


def boxes_of(comp):
    b = {}
    for h, v in (comp.get('hotspots') or {}).items():
        k = KMAP.get(h)
        if k: b[k] = v['box']
    for k, v in (comp.get('boxes') or {}).items():
        if k != 'look': b[k] = v
    return b


def pieces(old, new, boxes):
    """{shop: [(y0, y1, x0, x1, mask)]}: the differing pieces given to the nearest shut-able shop box that holds their middle"""
    d = np.abs(old.astype(np.int16) - new.astype(np.int16)).sum(2)
    m = d > THRESH
    m = ndimage.binary_opening(m, iterations=1)
    m = ndimage.binary_closing(m, iterations=2)
    lab, n = ndimage.label(m)
    out = {}
    objs = ndimage.find_objects(lab)
    H, W = m.shape
    for i, sl in enumerate(objs, 1):
        if sl is None: continue
        piece = lab[sl] == i
        if piece.sum() < MIN_PIECE: continue
        ys, xs = np.nonzero(piece)
        cy, cx = sl[0].start + ys.mean(), sl[1].start + xs.mean()
        best, bd = None, (1e18, 1e18)
        for k, b in boxes.items():                                       # the nearest box (0 inside it), then the nearest middle among equals:
            ox = max(b[0] - cx, 0, cx - b[2]); oy = max(b[1] - cy, 0, cy - b[3])   # a sign on its own post can stand just past its shop's box
            out_d = (ox * ox + oy * oy) ** .5
            if out_d > NEAR: continue
            dd = (round(out_d), (cx - (b[0] + b[2]) / 2) ** 2 + (cy - (b[1] + b[3]) / 2) ** 2)
            if dd < bd: bd, best = dd, k
        if best not in SHUT: continue                                    # a piece in an open-always place (the hall, the stall, the street) stays
        y0, y1 = max(0, sl[0].start - GROW - RING - 2), min(H, sl[0].stop + GROW + RING + 2)
        x0, x1 = max(0, sl[1].start - GROW - RING - 2), min(W, sl[1].stop + GROW + RING + 2)
        mm = np.zeros((y1 - y0, x1 - x0), bool)
        mm[sl[0].start - y0:sl[0].stop - y0, sl[1].start - x0:sl[1].stop - x0] = piece
        mm = ndimage.binary_dilation(mm, iterations=GROW)
        out.setdefault(best, []).append((y0, y1, x0, x1, mm))
    return out


def pack(rects, width=1024):
    """shelf packing: [(w, h)] -> [(x, y)], total height"""
    order = sorted(range(len(rects)), key=lambda i: -rects[i][1])
    pos = [None] * len(rects); x = y = rowh = 0
    for i in order:
        w, h = rects[i]
        if x + w > width: x, y, rowh = 0, y + rowh + 1, 0
        pos[i] = (x, y); x += w + 1; rowh = max(rowh, h)
    return pos, y + rowh


def build_pic(rel, comp, rev):
    new_im = Image.open(os.path.join(R, rel)).convert('RGB')
    old_im = Image.open(io.BytesIO(git_bytes(rev + '^', rel))).convert('RGB')
    if old_im.size != new_im.size: return None
    old, new = np.asarray(old_im), np.asarray(new_im)
    B = boxes_of(comp); P = pieces(old, new, B)
    for k, rng in HUES.items():                                           # a light both pictures share (an older front): the shop's own colour, off
        for q in lights(new, B.get(k), rng, P.get(k, []), [v for kk, v in B.items() if kk != k]): P.setdefault(k, []).append(q + (True,))
    items = [(k, p) for k in sorted(P) for p in P[k]]
    if not items: return {'shops': {}}
    pos, H = pack([(p[3] - p[2], p[1] - p[0]) for k, p in items])
    W = max(p[3] - p[2] + x for (k, p), (x, y) in zip(items, pos))
    atlas = Image.new('RGBA', (W, H), (0, 0, 0, 0)); shops = {}
    how = {'back': 0, 'off': 0, 'kept': 0}
    for (k, pc), (ax, ay) in zip(items, pos):
        y0, y1, x0, x1, mm = pc[:5]
        rgb, mask = (dead(new[y0:y1, x0:x1]), mm) if len(pc) > 5 else patch(old[y0:y1, x0:x1], new[y0:y1, x0:x1], mm)
        if rgb is None: how['kept'] += 1; continue
        how['back' if mask is mm else 'off'] += 1
        a = Image.fromarray((mask * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(FEATHER))
        a = Image.fromarray(np.minimum(np.asarray(a).astype(np.int32) * 2, 255).astype(np.uint8))   # soft only at the rim: the piece itself whole
        rgba = Image.fromarray(rgb).convert('RGBA'); rgba.putalpha(a)
        atlas.paste(rgba, (ax, ay))
        shops.setdefault(k, []).append([ax, ay, x1 - x0, y1 - y0, x0, y0])
    return {'atlas': atlas, 'shops': shops, 'how': how}


def lit(px):
    """the pixels that are a light: bright and strongly coloured (the cross, the neon, the pole's stripes) or near white-hot"""
    f = px.astype(np.float32) / 255.0; mx = f.max(2); mn = f.min(2); sat = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0)
    return ((sat > 0.45) & (mx > 0.5)) | (mx > 0.9)


def tube(px):
    """a sign's own light: strongly coloured and bright, never the warm orange a lamp throws on sand and stone (hue 18 to 60)"""
    f = px.astype(np.float32) / 255.0; mx = f.max(2); mn = f.min(2); d = np.maximum(mx - mn, 1e-6); sat = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0)
    r, g, b = f[..., 0], f[..., 1], f[..., 2]
    h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60
    return (sat > 0.35) & (mx > 0.55) & ~((h >= 18) & (h <= 60))   # a tube's glow is pale (the cross's 137, 255, 223)


def patch(o, n, mm):
    """(pixels, mask) for one piece: the old pixels back where the picture round it agrees (the front taken down), else the piece's
    own lights switched off (the front left dark); (None, None) when it has neither"""
    ring = ndimage.binary_dilation(mm, iterations=RING) & ~mm
    agree = ring.any() and np.median(np.abs(o.astype(np.int16) - n.astype(np.int16))[ring].mean(1)) <= RING_OK   # the median: a sign's own glow on part of its ring is the front too
    if agree:                                                           # the front taken down: the old pixels back, any light of their own off
        T = ndimage.binary_dilation(tube(o) & mm, iterations=1) & mm
        if not T.any(): return o, mm
        rgb = o.copy(); rgb[T] = dead(o)[T]; return rgb, mm
    L = ndimage.binary_dilation(tube(n) & mm, iterations=1) & ndimage.binary_dilation(mm, iterations=1)   # the front's own lights, not the lamp's glow on the ground
    if L.sum() < 12: return None, None
    return dead(n), L


HUES = {'clinic': ((110, 175),), 'bar': ((300, 360), (0, 12))}       # the pharmacy cross's green; the neon glass's pink and red
def hue(px):
    f = px.astype(np.float32) / 255.0; mx = f.max(2); mn = f.min(2); d = np.maximum(mx - mn, 1e-6)
    r, g, b = f[..., 0], f[..., 1], f[..., 2]
    return np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60, np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0), mx


def lights(new, b, rng, have, others):
    """the shop's own lit sign where both pictures have it: small bright pieces of its colour in its box (a wall painted that colour is
    never small), not under a patch it already has"""
    if not b: return []
    H, W = new.shape[:2]; X0, Y0 = max(0, int(b[0]) - NEAR), max(0, int(b[1]) - NEAR); X1, Y1 = min(W, int(b[2]) + NEAR), min(H, int(b[3]) + NEAR)
    h, sat, mx = hue(new[Y0:Y1, X0:X1]); m = (sat > 0.28) & (mx > 0.55) & np.any([(h >= a) & (h <= z) for a, z in rng], 0)   # a tube's glow is pale
    for o in others:                                                    # never inside another shop's box (its own sign is its own)
        if o is b: continue
        sx0, sy0, sx1, sy1 = max(int(o[0]), X0), max(int(o[1]), Y0), min(int(o[2]), X1), min(int(o[3]), Y1)
        if sx1 > sx0 and sy1 > sy0 and not (o[0] <= b[0] and o[1] <= b[1] and o[2] >= b[2] and o[3] >= b[3]): m[sy0 - Y0:sy1 - Y0, sx0 - X0:sx1 - X0] = False
    for (y0, y1, x0, x1, mm, *_) in have:                               # what a patch already covers
        sy0, sy1, sx0, sx1 = max(y0, Y0), min(y1, Y1), max(x0, X0), min(x1, X1)
        if sy1 > sy0 and sx1 > sx0: m[sy0 - Y0:sy1 - Y0, sx0 - X0:sx1 - X0] &= ~mm[sy0 - y0:sy1 - y0, sx0 - x0:sx1 - x0]
    lab, n = ndimage.label(ndimage.binary_dilation(m, iterations=2)); out = []
    for i, sl in enumerate(ndimage.find_objects(lab), 1):
        if sl is None: continue
        piece = (lab[sl] == i) & m[sl]; area = (sl[0].stop - sl[0].start) * (sl[1].stop - sl[1].start)
        if piece.sum() < 12 or area > 9000: continue
        y0, y1, x0, x1 = Y0 + sl[0].start - 2, Y0 + sl[0].stop + 2, X0 + sl[1].start - 2, X0 + sl[1].stop + 2
        y0, x0 = max(0, y0), max(0, x0); y1, x1 = min(H, y1), min(W, x1)
        mm = np.zeros((y1 - y0, x1 - x0), bool); mm[Y0 + sl[0].start - y0:Y0 + sl[0].stop - y0, X0 + sl[1].start - x0:X0 + sl[1].stop - x0] = piece
        out.append((y0, y1, x0, x1, ndimage.binary_dilation(mm, iterations=1)))
    return out


def dead(px):
    """a dead tube: its own pixels grey, a touch warm, at DIM of their brightness"""
    g = (px.astype(np.float32) @ np.array([0.30, 0.59, 0.11], np.float32))[..., None] * DIM
    return np.clip(np.concatenate([g * 1.04, g, g * 0.92], 2), 0, 255).astype(np.uint8)


def build(only):
    ground = json.load(open(os.path.join(TOWNS, 'settlement_ground.json')))
    os.makedirs(OUT, exist_ok=True)
    L = json.load(open(LIST)) if os.path.exists(LIST) else {}
    L.setdefault('_about', 'WORLD 26 12/5 (ask row 872): a shut shop\'s front taken off, its picture before COOK EIGHT dressed it, per picture: '
                 '{ picture: { atlas, shops: { shop: [[ax, ay, w, h, x, y], ...] } } } (atlas px, size, picture px). tools/bohemia_world26_the_dead_signs.py')
    L.setdefault('pictures', {})
    kinds = json.load(open(os.path.join(R, 'records', 'target', 'bb', 'town_mix.json')))['kinds']
    for name, T in sorted(ground['towns'].items()):
        if only and name not in only: continue
        if name not in kinds:                                            # his own place is never rolled: no shop of it is ever shut
            continue
        for shape in ('wide', 'tall', 'tall_left', 'tall_right'):
            c = T.get(shape)
            if not c or not c.get('src'): continue
            for src in sorted({c['src'], c.get('night_src') or c['src']}):
                rel = 'slices/settlement_ground_towns/' + src
                if not os.path.exists(os.path.join(R, rel)): continue
                rev = dressed_by(rel)
                if not rev: continue
                got = build_pic(rel, c, rev)
                if got is None: continue
                key = src
                if not got['shops']:
                    L['pictures'].pop(key, None); continue
                fn = os.path.splitext(src)[0] + '_dead.webp'
                got['atlas'].save(os.path.join(OUT, fn), 'WEBP', quality=88, method=6)
                L['pictures'][key] = {'atlas': 'dead_signs/' + fn, 'from': rev + '^', 'shops': got['shops']}
                print('%-26s %-10s %s  %s' % (src, rev, ' '.join('%s:%d' % (k, len(v)) for k, v in sorted(got['shops'].items())), got.get('how')))
    json.dump(L, open(LIST, 'w'), indent=1, sort_keys=True); open(LIST, 'a').write('\n')


def check():
    L = json.load(open(LIST)); bad = []
    ground = json.load(open(os.path.join(TOWNS, 'settlement_ground.json')))
    srcs = {c[s] for T in ground['towns'].values() for sh in ('wide', 'tall', 'tall_left', 'tall_right') for c in [T.get(sh)] if c
            for s in ('src', 'night_src') if c.get(s)}
    kinds = json.load(open(os.path.join(R, 'records', 'target', 'bb', 'town_mix.json')))['kinds']
    rolled = {c[s] for n, T in ground['towns'].items() if n in kinds for sh in ('wide', 'tall', 'tall_left', 'tall_right') for c in [T.get(sh)] if c
              for s in ('src', 'night_src') if c.get(s)}
    for s in sorted(rolled - set(L['pictures'])): bad.append(s + ' has no patches')
    for key, e in L['pictures'].items():
        if key not in srcs: bad.append(key + ' is not a town picture')
        if key not in rolled: bad.append(key + ' is not a rolled town\'s picture')
        f = os.path.join(TOWNS, e['atlas'])
        if not os.path.exists(f): bad.append(e['atlas'] + ' missing'); continue
        im = Image.open(f)
        for k, rs in e['shops'].items():
            if k not in SHUT: bad.append(key + ' ' + k + ' is not a shop that shuts')
            for ax, ay, w, h, x, y in rs:
                if ax + w > im.width or ay + h > im.height: bad.append(key + ' ' + k + ' off its atlas')
    print('THE DEAD SIGNS: %d pictures, %d atlases, %s' % (len(L['pictures']), len({e['atlas'] for e in L['pictures'].values()}), 'OK' if not bad else 'BAD ' + '; '.join(bad[:5])))
    return 0 if not bad else 1


if __name__ == '__main__':
    a = sys.argv[1:] or ['check']
    if a[0] == 'build': build(set(a[1:]))
    else: sys.exit(check())
