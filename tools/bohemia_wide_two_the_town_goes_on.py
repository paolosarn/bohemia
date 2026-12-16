#!/usr/bin/env python3
"""BOHEMIA -- WIDE TWO [the town goes on] (ask row 1220, standing screen law 17; Paolo 12/15 on his laptop, about 1910 x 800, the Mob's
town with THE PIT: 'why is the left side of the screen so empty and my phone is on the right side hello???').

WHAT WAS WRONG, MEASURED (records/BOHEMIA_WIDE_TWO_THE_TOWN_FILLS_THE_LAPTOP_12_15_26.md): every wide town picture is 3260 x 1092, the
town's own 2060 in the middle and 600 px of its plain ground opened on each side (RUN FIVE 11/6, tools/bohemia_run5_the_town_drawn_whole_11_6_26.py:
'the plan continued, never mirrored' -- the street and the slabs run on, a few worn patches, and nothing else). On a phone that ground lies
under the phone and is never seen; on a laptop's wide glass the room the phone leaves is wider than the town, so its two edges show the
opened ground, plain pavement top to bottom, and when the camera sat off the fit (his screen) a third of the glass was nothing.

WHAT THIS DRAWS: THE TOWN GOES ON. In each side's opened ground, the town's NEXT buildings along its own street (the back row continued:
the heart's concrete blocks, the fortress's walls and rows, the edge's houses, the camp's tents and shelters) and what people leave about
on the near side (the town's own fill list), built by COOK's own builders (block, shack, storage_row, tower, the glbs) with the town's own
kit (its palette, its faction's faded colour, its night windows), in the SAME scene frame as the shipped picture: the same orthographic
camera at 45 degrees, 42.9 px a metre, the master rig's one sun, fill, film and passes. Only the new things are built; the ground under them
is a shadow catcher, so each lands on the shipped picture with its own shadow, day and night, the town's own pixels untouched. Nothing new
stands on a thing the picture already draws (the walk blocks) or on the street; a shadow lands only on open ground.
Every new thing is measured, roof to foot, into settlement_walk.json, so nobody walks through it and the laptop gate sees it.

  <bvenv>/bin/python tools/bohemia_wide_two_the_town_goes_on.py [Town ...] [--quick] [--day-only] [--no-ship] [--plan-only]
  (venv: python3.11 -m venv bv && bv/bin/pip install bpy==4.2.0 numpy pillow scipy)
  -> records/target/wide_two/goes_on/<slug>.png, <slug>_night.png (the new layer, local), <slug>.json (committed: what stands where)
  -> slices/settlement_ground_towns/<slug>.webp, <slug>_night.webp (the layer laid on), settlement_walk.json (its blocks added)

REFERENCE CHECK: Battle Brothers' town screen is one painted panorama whose buildings run on past the menus to the frame's edge
(the coordinator's [bb] line on rule 383); real Las Vegas: Fremont's blocks shoulder to shoulder, the edge's houses and yards in a row along
the road. No reference game added. REUSE CHECK: every builder, kit, fill list, light and camera is COOK's and RUN FIVE's, imported; new here
only the margins' recipe, the shadow catcher and the laying-on.
"""
import os, sys, json, math, hashlib, random
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'tools'))
import numpy as np

EXT = 600
WPW, WPH = 3260, 1092
PPM = 515 / 12.0
OUT = os.path.join(R, 'records/target/wide_two/goes_on')
SHIP = os.path.join(R, 'slices/settlement_ground_towns')


def px_of(x, y, z=0.0):
    """a point of the scene (metres) on the whole picture (px): the 45 degree orthographic camera over (30, 30)"""
    return WPW / 2 + (x - 30.0) * PPM, WPH / 2 - ((y - 30.0) * 0.70711 + z) * PPM


def box_of(x0, x1, y0, y1, h):
    """a thing's box on the picture, roof to front foot"""
    a, b = px_of(x0, y1, h), px_of(x1, y0, 0.0)
    return [a[0], a[1], b[0], b[1]]


def hits(b, L, pad=0.0):
    return any(not (b[2] + pad < q[0] or b[0] - pad > q[2] or b[3] + pad < q[1] or b[1] - pad > q[3]) for q in L)


# THE STREET each plan lays (tools/bohemia_cook_every_town_its_own_screen_10_25_26.py plan()): (y0, y1) metres; None = no street band
STREET = {'Church': (29.0, 34.6), 'Reds': (29.0, 34.6), 'Anarchists': (29.0, 34.6), 'Blues': (29.6, 34.0), 'Mob': (37.0, 41.0),
          'Caravans': None, 'Cartel': (35.0, 38.0), 'Network': (37.0, 41.0), 'Remnants': (37.0, 41.0), 'Homeless': (28.0, 36.0),
          'Custom': (28.0, 31.0), 'Trades': (28.0, 31.0), 'Volunteers': (28.0, 31.0), 'Colorful': (28.0, 31.0)}
# THE BACK ROW: where the town's own row of buildings stands (its fronts' y, metres), read off each layout
BACK = {'Church': 35.8, 'Reds': 35.8, 'Anarchists': 36.0, 'Blues': 36.0, 'Mob': 41.8, 'Caravans': 42.4, 'Cartel': 39.0, 'Network': 42.0,
        'Remnants': 41.0, 'Homeless': 38.5, 'Custom': 36.5, 'Trades': 36.5, 'Volunteers': 36.5, 'Colorful': 36.5}
HEART = ('Church', 'Reds', 'Mob')


def recipe(town, side, rnd):
    """the next buildings and the things about, for one side ('west' or 'east'): a list of (kind, x0, x1, yf, params); x in metres,
    the side's ground runs x -7.6 to 5.6 (west) or 54.4 to 67.6 (east); the town's own things near the seam are avoided by place()"""
    n, t = town['name'], town['tier']
    xs = (-7.6, 5.8) if side == 'west' else (54.2, 67.6)
    back, st = BACK[n], STREET[n]
    out = []
    if n in HEART:
        w1 = rnd.uniform(9.0, 11.5)
        floors = [rnd.randint(5, 8), rnd.randint(3, 6)]
        kinds = ['office', 'shop'] if rnd.random() < 0.5 else ['shop', 'blank']
        out.append(('block', 'next_a', w1, back + rnd.uniform(-0.2, 0.3), dict(D=14 if n != 'Mob' else 12, floors=floors[0], kind=kinds[0])))
        out.append(('block', 'next_b', rnd.uniform(6.5, 9.0), back + rnd.uniform(-0.2, 0.3), dict(D=12, floors=floors[1], kind=kinds[1])))
        out.append(('model', 'lamp', 'streetlight.glb', (st[1] + 0.6) if st else back - 1.0, 0.0))
        out.append(('model', 'car', rnd.choice(['wreck.glb', 'patrol.glb', 'wreck.glb']), (st[0] + st[1]) / 2 if st else back - 4, math.radians(rnd.choice([86, 94, 268]))))
        if n == 'Mob': out.append(('palm', 'palm', back - 6.8))
        out.append(('fill', 3))
    elif n == 'Caravans':
        out.append(('model', 'trailer', 'trailer.glb', 42.4, 0.0))
        out.append(('model', 'tyres', 'tyres.glb', 36.0, 0.0))
        out.append(('model', 'propane', 'propane.glb', 37.5, 0.0))
        out.append(('fill', 4))
    elif n == 'Cartel':
        out.append(('storage', 'row_next', rnd.uniform(9.0, 12.0), 39.0, dict(D=5.0, h=3.0)))
        out.append(('model', 'wall', 'wall.glb', 46.0, 0.0))
        out.append(('model', 'wall2', 'wall.glb', 12.2, 0.0))
        out.append(('fill', 3))
    elif n == 'Network':
        out.append(('block', 'next_a', rnd.uniform(9.0, 11.0), 43.2, dict(D=10, floors=rnd.randint(2, 3), kind='blank')))
        out.append(('model', 'container', 'container.glb', 30.0, 0.0))
        out.append(('fill', 3))
    elif n == 'Remnants':
        out.append(('pwall', 'pwall_next', None, 45.0, {}))
        out.append(('tower', 'guard_next', None, 42.0, dict(h=7.0, w=2.8)))
        out.append(('block', 'cells_next', rnd.uniform(8.0, 10.0), 39.5, dict(D=9, floors=2, kind='cells')))
        out.append(('fill', 3))
    elif n == 'Anarchists':
        out.append(('model', 'house', rnd.choice(['bld_ranch_porch.glb', 'bld_ranch_carport.glb']), 36.0, 0.0))
        out.append(('burnt', 'burnt_car', 'wreck.glb', 31.5, math.radians(rnd.choice([80, 100, 260]))))
        out.append(('fill', 4))
    elif n == 'Blues':
        out.append(('hoop', 'hoop_next', rnd.uniform(6.5, 9.0), 36.2, {}))
        out.append(('model', 'shed', 'shed.glb', 24.0, 0.0))
        out.append(('fill', 3))
    elif n == 'Custom':
        out.append(('model', 'garage', 'shed.glb', 37.0, 0.0))
        out.append(('model', 'wreck_a', 'wreck.glb', 36.4, math.radians(rnd.choice([0, 8, 90]))))
        out.append(('fill', 4))
    elif n == 'Homeless':
        out.append(('tarp', 'tarp_a', rnd.uniform(2.6, 3.4), 39.0, {}))
        out.append(('tent', 'tent_a', 3.0, 40.6, {}))
        out.append(('tarp', 'tarp_b', rnd.uniform(2.4, 3.0), 22.0, {}))
        out.append(('fill', 4))
    elif n == 'Trades':
        out.append(('model', 'shed', 'shed.glb', 38.0, 0.0))
        out.append(('model', 'heap', 'heap.glb', 33.0, 0.0))
        out.append(('fill', 4))
    elif n == 'Volunteers':
        out.append(('bigtent', 'ward_next', rnd.uniform(7.0, 9.0), 38.8, {}))
        out.append(('tent', 'tent_a', 3.0, 22.5, {}))
        out.append(('fill', 3))
    else:   # Colorful
        out.append(('tent', 'tent_a', 3.2, 39.5, {}))
        out.append(('tent', 'tent_b', 3.0, 40.8, {}))
        out.append(('tent', 'tent_c', 3.0, 22.0, {}))
        out.append(('fill', 4))
    # THE NEAR ROW BY THE SEAM (what a laptop's room shows beside the town: the 2 to 4 m of ground next to the town's own frame, top to
    # bottom): one thing of the town's near row south of the street, and the things people leave about, as near the seam as they fit
    near = {'Church': ('block', dict(D=9, floors=3, kind='shop')), 'Reds': ('block', dict(D=9, floors=2, kind='shop')), 'Mob': ('block', dict(D=9, floors=2, kind='shop')),
            'Caravans': ('model', 'shed.glb'), 'Cartel': ('storage', dict(D=4.0, h=2.8)), 'Network': ('block', dict(D=7, floors=1, kind='blank')),
            'Remnants': ('tower', dict(h=6.0, w=2.6)), 'Anarchists': ('shack', {}), 'Blues': ('model', 'shed.glb'), 'Custom': ('shack', {}),
            'Homeless': ('tarp', {}), 'Trades': ('shack', {}), 'Volunteers': ('tent', {}), 'Colorful': ('tent', {})}[n]
    ny = rnd.uniform(16.0, 22.0) if st else rnd.uniform(16.0, 24.0)
    if st and ny + 9 > st[0] - 1.0: ny = max(13.5, st[0] - 10.0)
    if near[0] == 'block': out.append(('block', 'near_row', rnd.uniform(5.0, 6.5), ny, dict(near[1], near=True)))
    elif near[0] == 'storage': out.append(('storage', 'near_row', rnd.uniform(5.0, 6.0), ny, dict(near[1], near=True)))
    elif near[0] == 'tower': out.append(('tower', 'near_tower', None, ny + 3.0, dict(near[1], near=True)))
    elif near[0] == 'model': out.append(('model', 'near_shed', near[1], ny, 0.0))
    elif near[0] == 'shack': out.append(('shack', 'near_shack', rnd.uniform(3.2, 4.2), ny, {}))
    elif near[0] == 'tarp': out.append(('tarp', 'near_tarp', rnd.uniform(2.6, 3.2), ny, {}))
    else: out.append(('tent', 'near_tent', 3.0, ny, {}))
    out.append(('nearfill', 3))
    return xs, out


def build(town, quick=False, day_only=False, plan_only=False):
    import bpy, mathutils
    import bohemia_cook_every_town_its_own_screen_10_25_26 as V
    import bohemia_cook_every_town_tall_and_wide_10_26_26 as T
    import bohemia_cook_model_props as P
    import bohemia_cook_model_buildings as BLD
    import bohemia_cook_the_floor_not_final_10_20_26 as NF
    import bohemia_cook_the_settlements_through_the_rig_10_20_26 as S
    RIG = NF.RIG
    slug = town['slug']
    seed = int(hashlib.sha1(('goes_on:' + town['name']).encode()).hexdigest()[:6], 16) % 9973
    rnd = random.Random(seed)
    walk = json.load(open(os.path.join(SHIP, 'settlement_walk.json')))
    bj = os.path.join(OUT, 'base', slug + '_blocks.json')
    occ = [list(b) for b in (json.load(open(bj)) if os.path.exists(bj) else walk['pictures'][slug + '.webp']['blocks'])]
    # the town's own things, as COOK measured them, plus what the screen lays on it (the pit, the doors) -- never stood on
    man = json.load(open(os.path.join(SHIP, 'settlement_ground.json')))['towns'][town['name']]['wide']
    for k, b in (man.get('boxes') or {}).items():
        if k != 'look' and b and len(b) >= 4: occ.append(list(b))
    for k, d in (man.get('doors') or {}).items():
        if d and len(d) >= 2: occ.append([d[0] - 60, d[1] - 140, d[0] + 60, d[1] + 30])
    st = STREET[town['name']]
    ent = man.get('entrance') or {}
    ent_pts = [tuple(ent[k]) for k in ('left', 'right', 'at') if isinstance(ent.get(k), list)]
    ends = [p[0] for p in ent_pts] + [EXT, WPW - EXT]
    street_px = None
    if st:
        a, b = px_of(0, st[1]), px_of(0, st[0]); street_px = (a[1] - 6, b[1] + 6)
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
    NF.LEDGER.clear(); NF.LEDGER.update(bid='settle.' + slug, seed=seed % 97)
    K = V.Kit(bpy, P, BLD, town, rnd)
    pl = V.Town(bpy, P, rnd)
    placed, refused = [], []
    for side in ('west', 'east'):
        xs, R_ = recipe(town, side, random.Random(seed + (1 if side == 'west' else 2)))
        lo, hi = xs
        seam = (hi - 6.4, hi) if side == 'west' else (lo, lo + 6.4)
        def try_at(name, w, yf, D, h, put, on_street=False, tries=40, prefer=None, zone=None):
            """find x on this side where a thing w wide, D deep, h tall stands on nothing and (unless on_street) off the street"""
            cands = []
            for i in range(tries):
                if prefer is not None and i == 0: x0 = prefer
                elif zone is not None: x0 = rnd.uniform(zone[0], max(zone[0], zone[1] - w))
                else: x0 = rnd.uniform(lo, hi - w)
                cands.append(x0)
            for x0 in cands:
                if x0 < lo - 0.01 or x0 + w > hi + 0.01: continue
                bx = box_of(x0, x0 + w, yf, yf + D, h)
                if hits(bx, occ, 14): continue
                # THE STREET STAYS OPEN (the tall-and-wide gate's 'every door from either end of the street'): nothing new's drawn box, roof
                # to foot, on the street's band; a car or a lamp meant for the street may stand on it, never within 260 px of a street's end
                if not on_street and street_px and not (bx[3] < street_px[0] - 12 or bx[1] > street_px[1] + 12): continue
                if on_street and any(abs((bx[0] + bx[2]) / 2 - ex) < 260 for ex in ends): continue
                if any(bx[0] - 90 < ex[0] < bx[2] + 90 and bx[1] - 90 < ex[1] < bx[3] + 90 for ex in ent_pts): continue
                if bx[1] > WPH - 10 or bx[3] < 40: continue
                put(x0)
                occ.append(bx); placed.append(dict(side=side, name=name, box=[round(v) for v in bx], x=round(x0, 2), yf=round(yf, 2), w=round(w, 2)))
                return True
            refused.append(dict(side=side, name=name)); return False
        for item in R_:
            kind = item[0]
            if kind == 'block':
                _, nm, w, yf, p = item
                floors = p['floors']; H = 4.4 + 3.3 * max(0, floors - 1)
                prefer = (hi - w - 0.2) if side == 'west' else lo + 0.2
                ok = try_at(nm, w, yf, p['D'], H + 0.8, lambda x0, nm=nm, w=w, yf=yf, p=p: pl.here(side + '_' + nm, V.block, K, nm, x0, x0 + w, yf, p['D'], p['floors'], p['kind'],
                       accent=K.fac if rnd.random() < 0.4 else None, sign=(x0 + w - 1.0, K.fac) if rnd.random() < 0.35 else None), prefer=prefer, zone=seam if p.get('near') else None)
                if not ok and p.get('near'):   # the town's own corner building stands over the seam: a lower one, then a kiosk
                    refused.pop()
                    w2 = 4.6
                    ok = try_at(nm, w2, yf, 6.0, 4.4 + 0.8, lambda x0, nm=nm, w2=w2, yf=yf, p=p: pl.here(side + '_' + nm, V.block, K, nm, x0, x0 + w2, yf, 6.0, 1, 'shop',
                                accent=K.fac if rnd.random() < 0.5 else None), zone=(seam[0] - 2.5, seam[1] + 2.5) if side == 'west' else (seam[0] - 2.5, seam[1] + 2.5), tries=60)
                    if not ok:
                        refused.pop()
                        try_at(nm, 3.6, yf, 2.8, 2.8, lambda x0, nm=nm, yf=yf: pl.here(side + '_' + nm, V.shack, K, nm, x0, x0 + 3.6, yf, 2.8, 2.4, tarp=rnd.choice([K.blue_tarp, K.fac, None])), zone=seam, tries=60)
            elif kind == 'shack':
                _, nm, w, yf, p = item
                try_at(nm, w, yf, 2.8, 2.8, lambda x0, nm=nm, w=w, yf=yf: pl.here(side + '_' + nm, V.shack, K, nm, x0, x0 + w, yf, 2.8, 2.4, tarp=rnd.choice([K.blue_tarp, K.fac, K.rust, None])),
                       prefer=(hi - w - 0.3) if side == 'west' else lo + 0.3, zone=seam)
            elif kind == 'nearfill':
                kinds = V.TOWN_FILL.get(town['name'], ['crates', 'drums']); got = 0
                for _ in range(60):
                    if got >= item[1]: break
                    k = rnd.choice(kinds); w, d, h, put = V.FILL[k]
                    yf = rnd.uniform(13.0, (st[0] - 1.2) if st else 34.0)
                    if try_at('fill_' + k, w, yf, d, h, lambda x0, put=put, w=w, yf=yf: put(pl, K, x0 + w / 2, yf), tries=8, zone=seam): got += 1
            elif kind == 'storage':
                _, nm, w, yf, p = item
                try_at(nm, w, yf, p['D'], p['h'] + 0.4, lambda x0, nm=nm, w=w, yf=yf, p=p: pl.here(side + '_' + nm, V.storage_row, K, nm, x0, x0 + w, yf, p['D'], p['h']),
                       prefer=(hi - w - 0.2) if side == 'west' else lo + 0.2, zone=seam if p.get('near') else None)
            elif kind == 'pwall':
                _, nm, _w, yf, p = item
                x0, x1 = (lo, min(hi, 0.2)) if side == 'west' else (max(lo, 59.8), hi)
                def pw(_x, x0=x0, x1=x1, yf=yf, nm=nm):
                    V.Bx(K, nm, K.concrete, x0, x1, yf, yf + 0.6, 0, 5.2); V.razor(K, nm + '_wire', x0, x1, yf + 0.3, 5.4)
                try_at(nm, x1 - x0, yf, 0.6, 5.6, lambda _x, pw=pw: pl.here(side + '_' + nm, pw, _x), prefer=x0, tries=1)
            elif kind == 'tower':
                _, nm, _w, yf, p = item
                try_at(nm, p['w'], yf, p['w'], p['h'] + 1.5, lambda x0, nm=nm, yf=yf, p=p: pl.here(side + '_' + nm, V.tower, K, nm, x0 + p['w'] / 2, yf, p['h'], p['w'], K.fac), zone=seam if p.get('near') else None)
            elif kind == 'hoop':
                _, nm, w, yf, p = item
                try_at(nm, w, yf, 9.0, 3.2, lambda x0, nm=nm, w=w, yf=yf: pl.here(side + '_' + nm, V.hoop_house, K, nm, x0, x0 + w, yf, 9.0, K.blue_tarp if rnd.random() < 0.6 else K.plastic))
            elif kind == 'bigtent':
                _, nm, w, yf, p = item
                try_at(nm, w, yf, 8.0, 4.4, lambda x0, nm=nm, w=w, yf=yf: pl.here(side + '_' + nm, V.big_tent, K, nm, x0, x0 + w, yf, 8.0, 4.0, K.sage if rnd.random() < 0.5 else K.bone, None))
            elif kind == 'tent':
                _, nm, w, yf, p = item
                cloth = rnd.choice([K.blue_tarp, K.ply, K.fac, K.rust, K.sage, K.teal])
                def tent_put(x0, w=w, yf=yf, cloth=cloth):
                    root, _ = pl.built(S.tent, x0 + w / 2, yf, w, rnd.uniform(-0.3, 0.3), 1.0, w)
                    for o in root.children_recursive:
                        if o.type == 'MESH' and o.data.materials and o.data.materials[0].name.startswith('tent_tarp'): o.data.materials[0] = cloth
                try_at(nm, w, yf, 3.9, 2.0, tent_put, zone=seam if nm.startswith('near') else None)
            elif kind == 'tarp':
                _, nm, w, yf, p = item
                def tarp_put(x0, w=w, yf=yf, nm=nm):
                    def shelter():
                        cl = K.blue_tarp if rnd.random() < 0.6 else K.ply
                        for x in (x0, x0 + w):
                            for y in (yf, yf + 2.6): P.rod(bpy, 'tp', K.wood, (x, y, 0), (x, y, 2.0), 0.05, 6)
                        P.box(bpy, 'tarp', cl, (w + 0.6, 3.2, 0.04), (x0 + w / 2, yf + 1.3, 2.0), rot=(0.12, 0.05, 0))
                        V.Bx(K, 'tarp_wall', cl, x0, x0 + w, yf + 2.55, yf + 2.6, 0, 2.0)
                    pl.here(side + '_' + nm, shelter)
                try_at(nm, w, yf, 3.2, 2.3, tarp_put, zone=seam if nm.startswith('near') else None)
            elif kind == 'palm':
                _, nm, yf = item
                try_at(nm, 1.2, yf, 1.2, 8.8, lambda x0, nm=nm, yf=yf: pl.here(side + '_' + nm, V.palm, K, 'palm', x0 + 0.6, yf, 8.5))
            elif kind in ('model', 'burnt'):
                _, nm, glb, yf, rot = item
                # its size before it is placed: load it, measure, then seat it where it fits
                w = {'streetlight.glb': 0.8, 'wreck.glb': 4.9, 'patrol.glb': 4.9, 'trailer.glb': 12.5, 'tyres.glb': 1.8, 'propane.glb': 3.0,
                     'wall.glb': 8.2, 'container.glb': 6.1, 'bld_ranch_porch.glb': 12.0, 'bld_ranch_carport.glb': 12.0, 'shed.glb': 3.4, 'heap.glb': 4.0}.get(glb, 3.0)
                h = {'streetlight.glb': 6.5, 'trailer.glb': 4.0, 'wall.glb': 2.6, 'container.glb': 2.6, 'bld_ranch_porch.glb': 5.0, 'bld_ranch_carport.glb': 5.0,
                     'shed.glb': 3.0, 'heap.glb': 2.0, 'propane.glb': 2.2}.get(glb, 1.7)
                D = 2.0 if glb in ('wreck.glb', 'patrol.glb') else (w * 0.7 if glb.startswith('bld_') else 2.4)
                if abs(math.sin(rot)) > 0.7: w, D = D, w
                on_street = nm in ('car', 'burnt_car', 'lamp')
                def mput(x0, glb=glb, w=w, yf=yf, rot=rot, kind=kind):
                    if glb == 'streetlight.glb': pl.lamp(x0 + w / 2, yf, 'streetlight.glb'); return
                    sc_ = 1.0 if not glb.startswith('bld_') else None
                    root, _ = pl.model(glb, x0 + w / 2, yf, (w if glb.startswith('bld_') else None), rot, sc_)
                    if kind == 'burnt':
                        for i_, o in enumerate(root.children_recursive):
                            if o.type == 'MESH': o.data.materials.clear(); o.data.materials.append(K.rust if i_ % 5 == 2 else K.char)
                try_at(nm, w, yf, D, h, mput, on_street=on_street, zone=seam if nm.startswith('near') else None)
            elif kind == 'fill':
                kinds = V.TOWN_FILL.get(town['name'], ['crates', 'drums'])
                got = 0
                for _ in range(80):
                    if got >= item[1]: break
                    k = rnd.choice(kinds); w, d, h, put = V.FILL[k]
                    yf = rnd.uniform(14.0, (st[0] - 1.5) if st else 30.0) if rnd.random() < 0.7 else rnd.uniform((st[1] + 1.0) if st else 32.0, BACK[town['name']] - 1.0)
                    if try_at('fill_' + k, w, yf, d, h, lambda x0, put=put, w=w, yf=yf: put(pl, K, x0 + w / 2, yf), tries=6): got += 1
    rec = dict(name=town['name'], slug=slug, seed=seed, placed=placed, refused=refused, lamps=pl.lamps, fires=pl.fires)
    os.makedirs(OUT, exist_ok=True)
    if plan_only:
        json.dump(rec, open(os.path.join(OUT, slug + '.json'), 'w'), indent=1); return rec
    # the measure, roof to foot, in the whole picture's px (TallTown's per-piece outlines with the frame opened)
    V.PW = WPW
    try: outl = T.TallTown.outlines(pl)
    finally: V.PW = 2060
    rec['outlines'] = [o['box'] for o in outl]
    # THE GROUND IS THE PICTURE'S: a shadow catcher under everything, so a thing lands with its shadow and nothing else
    gp = bpy.data.meshes.new('catch'); gp.from_pydata([(-14, 4, 0), (74, 4, 0), (74, 56, 0), (-14, 56, 0)], [], [(0, 1, 2, 3)])
    go = bpy.data.objects.new('catch', gp); sc.collection.objects.link(go); go.is_shadow_catcher = True
    meshes = [o for o in sc.objects if o.type == 'MESH' and o is not go]
    RIG.source_pass(meshes, float(RIG.G['wear']), 1.0, seed % 5); RIG.dent_pass(meshes, 1.0)
    zs = 1.0 / math.cos(math.radians(float(RIG.G['tilt_deg'])))
    stretch = bpy.data.objects.new('stretch', None); sc.collection.objects.link(stretch); stretch.scale = (1, 1, zs)
    for o in list(sc.objects):
        if o.parent is None and o is not go and o is not stretch and o.type in ('MESH', 'EMPTY'): o.parent = stretch
    NF.LEDGER['fires'] = []
    sun = RIG.light_and_film(sc, dict(sun_rot=list(RIG.G['sun_rot_deg'])))
    sc.render.film_transparent = True
    cd = bpy.data.cameras.new('cam'); cd.type = 'ORTHO'; cd.sensor_fit = 'HORIZONTAL'; cd.ortho_scale = WPW / PPM
    cam = bpy.data.objects.new('cam', cd); sc.collection.objects.link(cam); sc.camera = cam
    t = math.radians(float(RIG.G['tilt_deg'])); cam.rotation_euler = (t, 0, 0)
    look = mathutils.Vector((30.0, 30.0, 0)); dvec = mathutils.Vector((0, math.sin(t), -math.cos(t)))
    cam.location = look - dvec * 80; cd.clip_end = 400
    sc.render.resolution_x, sc.render.resolution_y = WPW, WPH; sc.render.resolution_percentage = 25 if quick else 100
    sc.cycles.samples = 8 if quick else 24; sc.cycles.use_denoising = True; sc.cycles.use_adaptive_sampling = True; sc.cycles.adaptive_threshold = 0.02
    sc.cycles.max_bounces = 3; sc.cycles.diffuse_bounces = 1; sc.cycles.glossy_bounces = 0; sc.cycles.transmission_bounces = 0
    for m in bpy.data.materials:
        if m.use_nodes:
            for nd in m.node_tree.nodes:
                if nd.type in ('AMBIENT_OCCLUSION', 'BEVEL'): nd.samples = 1
    # only the two opened sides (and the reach of their shadows) are rendered
    sc.render.use_border = True; sc.render.use_crop_to_border = False
    od = os.path.join(OUT, 'quick' if quick else 'render'); os.makedirs(od, exist_ok=True)
    outs = {}
    for light in (('day',) if day_only else ('day', 'night')):
        if light == 'night':
            sun.data.energy *= 0.045; sun.data.color = (0.55, 0.66, 1.0)
            bg = sc.world.node_tree.nodes['Background']; c = bg.inputs[0].default_value; bg.inputs[0].default_value = (c[0] * 0.45, c[1] * 0.55, c[2] * 1.0, 1); bg.inputs[1].default_value *= 0.08
            for m in K.night_win: m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 2.4
            # THE NIGHT IS THE PICTURE'S: the new things are lit by the town's OWN lamps and fires, where the shipped night picture already
            # has their pools on the ground (records/target/cook_town_screens/whole/wide/<slug>.json, RUN FIVE's render); a new streetlight
            # stands dark (its pool would need the ground drawn again, and a lit thing on unlit ground reads as pasted)
            tj = os.path.join(R, 'records/target/cook_town_screens/whole/wide', slug + '.json')
            tw = json.load(open(tj)) if os.path.exists(tj) else {}
            for (x, y, h) in tw.get('lamps', []):
                L_ = bpy.data.lights.new('lamp', 'POINT'); L_.energy = 1600 if h < 5 else 3200; L_.color = (1.0, 0.62, 0.28); L_.shadow_soft_size = 0.3
                o = bpy.data.objects.new('lamp_light', L_); sc.collection.objects.link(o); o.location = (x, y, min(h, 8.0) * zs)
            for (x, y, r) in tw.get('fires', []):
                L_ = bpy.data.lights.new('fire', 'POINT'); L_.energy = 900; L_.color = (1.0, 0.5, 0.18); L_.shadow_soft_size = 0.4
                o = bpy.data.objects.new('fire_light', L_); sc.collection.objects.link(o); o.location = (x, y, 1.6 * zs)
        parts = []
        for (a, b) in ((0.0, (EXT + 420) / WPW), ((WPW - EXT - 420) / WPW, 1.0)):
            sc.render.border_min_x, sc.render.border_max_x = a, b; sc.render.border_min_y, sc.render.border_max_y = 0.0, 1.0
            p = os.path.join(od, '%s_%s_%d.png' % (slug, light, len(parts))); sc.render.filepath = p
            bpy.ops.render.render(write_still=True); parts.append(p)
        outs[light] = parts
    rec['renders'] = outs
    json.dump(rec, open(os.path.join(OUT, slug + '.json'), 'w'), indent=1)
    return rec


def lay_on(town, rec, ship=True):
    """the new layer laid on the shipped picture, day and night: a new thing's own pixels (alpha near one) everywhere it stands; its
    shadow (the catcher's dark, alpha under one) only on open ground (never darkening a thing the picture already draws)"""
    from PIL import Image
    slug = town['slug']
    walkp = os.path.join(SHIP, 'settlement_walk.json'); walk = json.load(open(walkp))
    base_d = os.path.join(OUT, 'base'); os.makedirs(base_d, exist_ok=True)   # the picture as RUN FIVE drew it: every lay starts from it
    bj = os.path.join(base_d, slug + '_blocks.json')
    if not os.path.exists(bj): json.dump(walk['pictures'][slug + '.webp']['blocks'], open(bj, 'w'))
    old = [list(b) for b in json.load(open(bj))]
    mask = np.zeros((WPH, WPW), bool)
    for b in old:
        x0, y0, x1, y1 = [int(round(v)) for v in b]; mask[max(0, y0):min(WPH, y1), max(0, x0):min(WPW, x1)] = True
    for light, parts in rec['renders'].items():
        src = os.path.join(SHIP, slug + ('' if light == 'day' else '_night') + '.webp')
        keep = os.path.join(base_d, slug + ('' if light == 'day' else '_night') + '.webp')
        if not os.path.exists(keep):
            import shutil; shutil.copyfile(src, keep)
        base = np.asarray(Image.open(keep).convert('RGB')).astype(np.float32)
        lay = np.zeros((WPH, WPW, 4), np.float32)
        for p in parts:
            a = np.asarray(Image.open(p).convert('RGBA')).astype(np.float32)
            if a.shape[1] != WPW: a = np.asarray(Image.open(p).convert('RGBA').resize((WPW, WPH), Image.LANCZOS)).astype(np.float32)
            take = a[..., 3] > lay[..., 3]
            lay[take] = a[take]
        al = lay[..., 3:4] / 255.0
        solid = al[..., 0] > 0.97
        shade = (~solid) & (al[..., 0] > 0.01) & mask          # a shadow over a thing the picture draws: not laid
        al[shade] = 0.0
        out = base * (1 - al) + lay[..., :3] * al
        im = Image.fromarray(np.clip(out + 0.5, 0, 255).astype(np.uint8))
        if ship: im.save(src, quality=82, method=6)
        im.resize((WPW // 3, WPH // 3)).save(os.path.join(OUT, slug + '_' + light + '_laid.png'))
    if ship and not NO_WALK:
        add = [list(map(int, b)) for b in rec.get('outlines', [])]
        for key in (slug + '.webp', slug + '_night.webp'):
            bl = [list(b) for b in old]; have = {tuple(b) for b in bl}
            for b in add:
                if tuple(b) not in have: bl.append(b)
            walk['pictures'][key]['blocks'] = bl
        json.dump(walk, open(walkp, 'w'), indent=1)


NO_WALK = '--no-walk' in sys.argv   # a run beside another: the walk file is written once, after, by --walk-only


def walk_only(names):
    """every town's walk blocks: its original blocks and what this tool laid on it (records/target/wide_two/goes_on/<slug>.json)"""
    walkp = os.path.join(SHIP, 'settlement_walk.json'); walk = json.load(open(walkp))
    for slug in names:
        bj, rj = os.path.join(OUT, 'base', slug + '_blocks.json'), os.path.join(OUT, slug + '.json')
        if not (os.path.exists(bj) and os.path.exists(rj)): print('  no layer for', slug); continue
        old = [list(b) for b in json.load(open(bj))]; add = [list(map(int, b)) for b in json.load(open(rj)).get('outlines', [])]
        for key in (slug + '.webp', slug + '_night.webp'):
            bl = [list(b) for b in old]; have = {tuple(b) for b in bl}
            for b in add:
                if tuple(b) not in have: bl.append(b)
            walk['pictures'][key]['blocks'] = bl
        print('  walk', slug, len(old), '+', len(add))
    json.dump(walk, open(walkp, 'w'), indent=1)


if __name__ == '__main__':
    import bohemia_cook_every_town_its_own_screen_10_25_26 as V
    names = [a for a in sys.argv[1:] if not a.startswith('--')]
    if '--walk-only' in sys.argv:
        walk_only([t['slug'] for t in V.towns() if not names or t['name'] in names]); sys.exit(0)
    quick, day_only = '--quick' in sys.argv, '--day-only' in sys.argv
    for town in V.towns():
        if names and town['name'] not in names: continue
        print('==', town['name'], flush=True)
        rec = build(town, quick=quick, day_only=day_only, plan_only='--plan-only' in sys.argv)
        print('  placed', len(rec['placed']), 'refused', len(rec['refused']), [p['name'] for p in rec['placed']], flush=True)
        if '--plan-only' in sys.argv: continue
        lay_on(town, rec, ship=not ('--no-ship' in sys.argv or quick))
    sys.stdout.flush(); os._exit(0)   # bpy can fault at the interpreter's exit; the work is written
