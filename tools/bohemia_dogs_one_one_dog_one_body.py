#!/usr/bin/env python3
"""ONE DOG, ONE BODY (DOGS ONE, 12/15/26; ask row 1205, Paolo: 'also the dogs are weird bro they look like a coyote but when they
attack they look like a dog its buggy and ugly asf man'). Record: records/BOHEMIA_DOGS_ONE_ONE_DOG_ONE_BODY_12_15_26.md.

MEASURED FROM HIS LATE SAVE (a road fight, the guard dog let go, every draw of the dog logged by the sheet it came from):
  stand    -> slices/rig_idles/beast_feral_dog_shepherd_beast.webp   (ANIMATION's idles, 10/23, rendered from the OLD model:
                                                                     reference/models/bohemia/feral_dog_shepherd.glb, the Khronos
                                                                     FOX's mesh stretched, which is why it read as a coyote)
  walk, bite, hit, fall -> slices/fight_rig/beast_feral_dog_shepherd.webp (BEASTS 2, 11/3, its OWN body:
                                                                     reference/models/bohemia/own_body/feral_dog_shepherd.glb)
Two models in one dog: a fox-coyote standing, a black-and-tan mutt the moment it moved. And his dog was the wild pack's own sheet
(kind 'wardog' -> ours.beast_rig_looks -> beast_feral_dog_shepherd, the Feral Dogs he fights).

THE FIX AT THE SOURCE: HIS dog is its own animal (the beasts tool's 'war_dog': a catch dog, pit-and-bulldog cross, brindle, the
orange cut collar), and EVERY picture of it comes out of that one model through the same pipe:
  <venv bpy 4.2>/bin/python tools/bohemia_beasts_every_beast_its_own_body.py model war_dog    the 3D model (own_body/war_dog.glb)
  <venv>/bin/python tools/bohemia_beasts_every_beast_its_own_body.py pose|render war_dog     stand, walk, bite, hit, fall
  <venv>/bin/python tools/bohemia_beasts_every_beast_its_own_body.py pack war_dog            slices/fight_rig/beast_war_dog.webp
  <venv>/bin/python tools/bohemia_dogs_one_one_dog_one_body.py idles war_dog                 its idles (sniff, pant, shake) FROM THE
                                                                                            SAME posed model, packed the idle tool's
                                                                                            way, merged into slices/rig_idles
  <venv>/bin/python tools/bohemia_camp5_the_dog_at_rest.py --dog war_dog pose|render; python3 ... --dog war_dog pack   camp
  python3 tools/bohemia_camp5_the_dog_icon.py                                                the shop / stash / slot / card icon
The same `idles` step re-renders a wild beast's idles from its own body (feral_dog_shepherd, dire_wolf, cave_hyena: the same bug,
their idles were the 10/23 fox-built models too), so no animal in the fight changes body when it stops.

Why a step of its own: the idle tool's `pack` wipes slices/rig_idles and repacks every look from the local renders (which are not
in git), so on any box but the one that rendered all of them it would delete every other look's idles. This packs ONE look with
the idle tool's own cut, palette and rim (its functions' bodies, kept line for line) and merges it into the index.
"""
import json, os, subprocess, sys, importlib.util

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def load(name, path):
    spec = importlib.util.spec_from_file_location(name, os.path.join(ROOT, path))
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); return m


def idles(name):
    """the idle set laid on the beast's own posed model and rendered by the same master rig, camera and length as its fight sheet"""
    BE = load('beasts', 'tools/bohemia_beasts_every_beast_its_own_body.py')
    ID = load('idles', 'tools/bohemia_animation_everybody_idles.py')
    fb = BE.fmb(); look = fb.LOOK[name]
    posed = os.path.join(ROOT, fb.POSED, look + '.glb')
    if not os.path.exists(posed): fb.pose(name)   # its own body with the fight's clips (Walk is the still the idles stand on)
    glb = os.path.join(ROOT, ID.POSED, look + '.glb'); os.makedirs(os.path.dirname(glb), exist_ok=True)
    fb.run([sys.executable, os.path.join(ROOT, 'tools/bohemia_animation_everybody_idles.py'), 'pose_beast', posed, glb], glb)
    n = len(ID.source()['sets']['beast']['poses'])
    fb.CLIPS = [('Walk', 6), ('IdleBeast', n)]   # Walk first: the master rig's still and box are the beast's own (ID.beasts)
    fb.POSED, fb.RENDERS = ID.POSED, ID.RENDERS
    fb.render(name)
    pack(look)


def pack(look):
    """ID.pack's beast branch for one look, merged into slices/rig_idles/rig_idles.json (every other look kept)"""
    import numpy as np
    from PIL import Image
    ID = load('idles', 'tools/bohemia_animation_everybody_idles.py')
    D = ID.source()
    G = json.load(open(os.path.join(ROOT, 'records/target/BOHEMIA_STYLE_GUIDE.json')))['rig']
    FR = json.load(open(os.path.join(ROOT, 'slices/fight_rig/fight_rig.json')))
    RIM = tuple(FR['rim']); poses = list(D['sets']['beast']['poses']); clip = ID.CLIP['beast']
    d = os.path.join(ROOT, ID.RENDERS, look); rj = json.load(open(os.path.join(d, 'rig.json'))); fl = FR['looks'][look]
    cx0, cy0, cx1, cy1 = rj['crop_box_px']
    fx0 = cx0 + rj['ground_px'][0] - fl['foot'][0]; fy0 = cy0 + rj['ground_px'][1] - fl['foot'][1]
    sheet_pal = np.asarray(Image.open(os.path.join(ROOT, 'slices/fight_rig', fl['file'])).convert('RGBA'))
    pal = np.array(sorted(set(map(tuple, sheet_pal[sheet_pal[..., 3] > 0][:, :3].tolist()))), np.int32)   # its fight sheet's colours

    def to_pal(a):
        u, inv = np.unique(a[..., :3].reshape(-1, 3), axis=0, return_inverse=True)
        dd = ((u.astype(np.int32)[:, None, :] - pal[None, :, :]) ** 2).sum(2)
        a[..., :3] = pal[dd.argmin(1)][inv.reshape(-1)].reshape(a.shape[:2] + (3,)).astype(np.uint8); return a

    def full(fn, cb):
        a = np.asarray(Image.open(fn).convert('RGBA')).copy()
        if a.shape[0] != rj['res']:
            z = np.zeros((rj['res'], rj['res'], 4), np.uint8); z[cb[1]:cb[3], cb[0]:cb[2]] = a; a = z
        return a

    def cut(a, thr):
        op = a[..., 3] > thr; a = a.copy(); a[..., 3] = np.where(op, 255, 0); a[~op] = 0
        ys, xs = np.nonzero(op)
        if not len(xs): return None
        y0, y1, x0, x1 = ys.min() - 1, ys.max() + 2, xs.min() - 1, xs.max() + 2
        a = np.pad(a, ((1, 1), (1, 1), (0, 0)))[y0 + 1:y1 + 1, x0 + 1:x1 + 1].copy(); op = a[..., 3] > 0
        near = np.zeros_like(op)
        near[1:, :] |= op[:-1, :]; near[:-1, :] |= op[1:, :]; near[:, 1:] |= op[:, :-1]; near[:, :-1] |= op[:, 1:]
        a[near & ~op] = RIM
        return a, x0, y0

    lst, cells = [], {}
    for pi, p in enumerate(poses):
        for row, f in enumerate(ID.FIGHT_DIRS):
            r = cut(full(os.path.join(d, 'rig_%s_%s_k%02d.png' % (clip, f, pi)), rj['crop_box_px']), int(G['alpha_threshold']))
            if r is None: continue
            a, x0, y0 = r; a = to_pal(a)
            cells.setdefault(p, [None] * 8)[row] = len(lst); lst.append((a, x0 - fx0, y0 - fy0))
    order = sorted(range(len(lst)), key=lambda i: -lst[i][0].shape[0]); x = y = sh = 0; rects = [None] * len(lst); width = 2048
    for i in order:
        h, w = lst[i][0].shape[:2]
        if x + w > width: x = 0; y += sh; sh = 0
        rects[i] = [x, y, w, h, int(lst[i][1]), int(lst[i][2])]; x += w; sh = max(sh, h)
    body = Image.new('RGBA', (width, y + sh), (0, 0, 0, 0))
    for i, (a, _, _) in enumerate(lst): body.paste(Image.fromarray(a, 'RGBA'), (rects[i][0], rects[i][1]))
    out = os.path.join(ROOT, ID.OUT); fn = look + '_beast.webp'
    body.save(os.path.join(out, fn), 'WEBP', lossless=True, quality=100, method=6)
    src = 'reference/models/bohemia/own_body/%s.glb' % look[len('beast_'):]   # the beasts tool's MODELS: the one model it was posed from
    entry = dict(fight=fl['file'], foot=fl['foot'], model=src if os.path.exists(os.path.join(ROOT, src)) else None,
                 sheets={'beast': dict(file=fn, cells=rects, size=list(body.size))}, poses={'beast': {p: cells[p] for p in poses}},
                 by='tools/bohemia_dogs_one_one_dog_one_body.py idles (DOGS ONE 12/15, ask row 1205): the idles from the same posed model as its fight sheet')
    if entry['model'] is None: entry.pop('model')
    json.dump(entry, open(os.path.join(out, look + '.json'), 'w'), separators=(',', ':'))
    ip = os.path.join(out, 'rig_idles.json'); index = json.load(open(ip))
    index['looks'][look] = dict(json=look + '.json')
    json.dump(index, open(ip, 'w'), separators=(',', ':'))
    print('PACKED', look, body.size, len(lst), 'cells', os.path.getsize(os.path.join(out, fn)), 'bytes', flush=True)


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    if cmd == 'idles':
        for n in sys.argv[2].split(','): idles(n)
    elif cmd == 'pack':
        for n in sys.argv[2].split(','): pack('beast_' + n)
    else:
        sys.exit('idles <beast[,beast]> | pack <beast[,beast]>')
