#!/usr/bin/env python3
"""CARS ONE: THE REAL CAR (12/14/26, ask row 1173).

PAOLO 12/14 (his zoom on the burned-out car in a fight and beside a town's lot): 'this car doesnt fit the worlds aesthetic old ass 2d
asset you want to keep pushing on the game swap this out or fucking something make a 3d model of it like you have everything else man'.

THE OLD: the five cover cars of the fight's kit (slices/fight_ground/kit_cover/cover_car_*.webp) were cut by COOK 2 on 10/10 from a
bought 2-D pack, the only cars not made from our models. Every car that WAS made from a model (the fight board's dead cars, the street
board's wrecks and patrol cars, the parking garage, the drone reel) wore the 10/20 wreck.glb: a car of boxes (slab doors, a block
cabin, rust as flat stickers). The coordinator ran the kit cars through it on 12/14 and did not ship: it read worse than the sprite.

THE NEW: one real car, modelled at the source in real metres, a body with its own shape:
  * THE BODY is lofted from its sections like a clay buck: a side profile (bumper, bonnet, cowl, belt, deck, tail), a plan (the
    corners rounded, the tail narrower), a section at every 3 cm (tuck-under, the widest line at the waist, the shoulder rolled to
    the top). The wheel arches are in the section, not cut later: the side panel's lower edge follows the arch, the wheelhouse is
    a dark ceiling behind it. Door shut lines are real gaps at the A, B and C lines; the bonnet and the boot lid are their own
    panels over a real engine bay and a real boot, so a bonnet can go missing or spring up and a boot can stand open.
  * THE GLASSHOUSE is its own loft over the belt, the roof narrower than the waist (tumblehome), a raked screen and a raked back
    glass; the window openings are cut through it with their pillars (a thin A, a blacked-out B, a thick C), each pane its own
    piece, so glass can be there, crazed, or gone, and where it is gone you see in: the seats, the headrests, the dash, the wheel.
  * THE DETAIL a car is read by: wrap-round headlamps, the grille and its surround, the lower intake, rub strips, the plates (no
    words: law 18), tail lamps, mirrors, door handles, wipers, an aerial; wheels with tyres whose shoulders are round, five-spoke
    steel-grey rims, hub caps.
  * THE DAMAGE IS IN THE METAL: dents pushed into the panels (a crushed corner, a caved door, a sagging roof), rust where a car
    rusts (the sills, the arch lips, the door bottoms, the roof and bonnet where the sun took the clear coat), rust THROUGH where
    it has eaten the sill (holes you see the panel's thickness in), the primer under flaked paint, flat tyres, a corner down on a
    bare rim, glass gone. Every colour a step of one role of records/target/BOHEMIA_STYLE_PALETTE.json.
  * FROM THE ONE CAR: the SUV (the same builder on a taller, longer-roofed, bigger-wheeled section set, three side windows, a
    tailgate), the patrol car (the sedan in black and white, a dead light bar, a push bar, a pillar spotlight) and the burned car
    (the sedan after a fire: no glass, no tyres, down on its rims, the paint burned to ash grey and rust, soot round every opening,
    the seats burned to their frames, the bonnet sprung up, a front door hanging open).

THE CARS (each a glb in reference/models/bohemia/; the lane car is wreck.glb and the patrol car is patrol.glb):
  wreck (lane)      DEAD CAR, IN THE LANE: the sedan in teal, a front corner crushed, a flat tyre, the side glass gone.
  cars_one_kerb     DEAD CAR, AT THE KERB: bone white, down on a bare rim at the back, the bonnet gone, the engine in the open.
  patrol            DEAD PATROL CAR: black and white, the light bar dead on the roof, the push bar, a flat, the driver's door open.
  cars_one_suv      DEAD SUV: faded mustard, roof rails, the tailgate's glass gone, a door caved.
  cars_one_burned   BURNED-OUT CAR: charred to the metal, no glass, no tyres, the bonnet up, a front door hanging open.
  wreck.glb and patrol.glb are the lane car and the patrol car (with the same part names the old ones had: bonnet,
  window_*, screen_*, tyre_*, hub_*, rim_*, lamp_*, paint_teal / paint_teal_low), so every tool that imports them (the garage, the
  drone reel, the towns, the street board) takes the real car with no other change. The old box car is in graveyard/.

  <venv>/bin/python tools/bohemia_cars_one_the_real_car_12_14_26.py model <car> [--out path.glb]
  <venv>/bin/python tools/bohemia_cars_one_the_real_car_12_14_26.py models          (all five)
  <venv>/bin/python tools/bohemia_cars_one_the_real_car_12_14_26.py renders [run ...]  (each through the master rig and the grime)
  <venv>/bin/python tools/bohemia_cars_one_the_real_car_12_14_26.py cut [target ...]    (into the old files, same canvas, same foot)
  (venv: python3.11 -m venv v && v/bin/pip install bpy==4.2.0 numpy pillow)

[bb] Battle Brothers' cover is the land's own (trees, rocks, wagons); ours is the city's dead cars, each its own story (rule 59).
[analog horror] the patrol car's light bar still says what it is to nobody; the kerb car's bonnet is gone and its battery with it.
REFERENCE CHECK (the 9/4 standing duty): real 2000s mid-size sedans (4.85 x 1.82 x 1.45 m, 2.78 m wheelbase, 215/60 R16 tyres),
a body-on-frame police sedan, a mid-size SUV (4.9 x 1.92 x 1.82 m, 245/70 R17), cars burned out on real streets (ash-grey panels,
rust bloom, soot over every opening, seat springs, rims on the ground); beside them in the fight's own camera, the town and fight
renders (records/BOHEMIA_CARS_ONE_THE_REAL_CAR_12_14_26.md).
REUSE CHECK (REUSE-FIRST): bohemia_cook_model_props (mat, box, cyl, rod, the palette), the master rig and the 10/20 grime pass for
every render. No new palette, no new camera.
"""
import os, sys, json, math, random

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'tools'))
MODELS = os.path.join(R, 'reference/models/bohemia')


# ---- smooth profiles: a monotone cubic through key points (no overshoot, so a bonnet never bulges past its keys) ----------
def pchip(pts):
    xs = [p[0] for p in pts]; ys = [p[1] for p in pts]; n = len(pts)
    h = [xs[i + 1] - xs[i] for i in range(n - 1)]; d = [(ys[i + 1] - ys[i]) / h[i] for i in range(n - 1)]
    m = [0.0] * n; m[0] = d[0]; m[-1] = d[-1]
    for i in range(1, n - 1):
        if d[i - 1] * d[i] <= 0: m[i] = 0.0
        else:
            w1, w2 = 2 * h[i] + h[i - 1], h[i] + 2 * h[i - 1]
            m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i])

    def f(x):
        if x <= xs[0]: return ys[0]
        if x >= xs[-1]: return ys[-1]
        i = 0
        while xs[i + 1] < x: i += 1
        t = (x - xs[i]) / h[i]; t2, t3 = t * t, t * t * t
        return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h[i] * m[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h[i] * m[i + 1]
    return f


# ---- THE BODIES: real cars in metres, the nose at +X, the left (driver's) side at +Y, the ground at z 0 ---------------------
SEDAN = dict(
    L=4.85, W=1.82, xw=(1.45, -1.33), rt=0.325, ra=0.378, tw=0.215, rim=0.205, crown=0.03,
    zb=[(-2.425, 0.42), (-2.36, 0.31), (-2.1, 0.245), (-1.75, 0.225), (1.9, 0.22), (2.22, 0.265), (2.425, 0.37)],
    zt=[(-2.425, 0.80), (-2.385, 0.905), (-2.28, 0.968), (-1.9, 0.995), (-1.5, 1.0), (0.985, 0.985), (1.6, 0.905), (2.15, 0.822),
        (2.37, 0.757), (2.425, 0.665)],
    w=[(-2.425, 0.70), (-2.385, 0.79), (-2.26, 0.86), (-1.9, 0.903), (1.85, 0.91), (2.2, 0.882), (2.36, 0.832), (2.425, 0.752)],
    gh=dict(x0=-1.50, x1=0.985, roof_hw=0.655,
            zr=[(-1.50, 1.0), (-1.24, 1.225), (-0.98, 1.378), (-0.72, 1.432), (0.0, 1.447), (0.28, 1.428), (0.56, 1.30), (0.985, 0.985)],
            header=0.33, cowl=0.93, bl_top=-0.92, bl_base=-1.43),
    A=1.02, B=-0.075, C=-1.0, hood=(1.005, 2.33), boot=(-2.32, -1.535),
    windows=[('f', 'B', 'A'), ('r', 'C', 'B')], a_off=0.075, c_off=0.13, belt_gap=0.05, roof_gap=0.048,
    seats=dict(front_x=0.08, rear_x=-0.86, floor=0.27), dash_x=0.62, quarter=None)

SUV = dict(
    L=4.90, W=1.92, xw=(1.45, -1.43), rt=0.372, ra=0.425, tw=0.245, rim=0.225, crown=0.035,
    zb=[(-2.45, 0.56), (-2.38, 0.44), (-2.15, 0.375), (-1.9, 0.355), (1.95, 0.35), (2.25, 0.40), (2.45, 0.52)],
    zt=[(-2.45, 1.02), (-2.43, 1.12), (-2.40, 1.165), (-2.2, 1.18), (0.90, 1.165), (1.5, 1.115), (2.2, 1.045), (2.40, 0.985),
        (2.45, 0.885)],
    w=[(-2.45, 0.86), (-2.42, 0.91), (-2.25, 0.955), (1.9, 0.96), (2.25, 0.935), (2.40, 0.885), (2.45, 0.80)],
    gh=dict(x0=-2.405, x1=0.90, roof_hw=0.74,
            zr=[(-2.405, 1.17), (-2.395, 1.42), (-2.37, 1.68), (-2.32, 1.775), (-2.1, 1.81), (0.10, 1.83), (0.33, 1.80), (0.60, 1.55),
                (0.90, 1.17)],
            header=0.38, cowl=0.85, bl_top=-2.29, bl_base=-2.392),
    A=0.95, B=-0.20, C=-1.18, hood=(0.92, 2.36), boot=None,
    windows=[('f', 'B', 'A'), ('r', 'C', 'B'), ('q', 'D', 'C')], a_off=0.08, c_off=0.06, d_off=0.12, belt_gap=0.05, roof_gap=0.05,
    seats=dict(front_x=0.02, rear_x=-0.98, floor=0.40), dash_x=0.58, quarter=True)


# ---- THE CARS: each the body above with its paint, its glass and its damage ---------------------------------------------------
CARS = {
    'lane': dict(body='sedan', seed=11, paint=('clay_teal', 2), low=('clay_teal', 1), rust=0.5, primer=0.35, holes=0.6,
                 wheels=dict(fr='flat'), glass=dict(window_r_f='gone', window_r_r='gone', screen_front='crazed'),
                 dents=[((2.3, -0.78, 0.62), 0.55, 0.16, (0.55, 1, 0.15)), ((0.45, -0.92, 0.62), 0.38, 0.07, (0, 1, 0)), ((-0.3, 0.1, 1.46), 0.42, 0.05, (0, 0, -1))],
                 lamps_gone=('head_r',)),
    'kerb': dict(body='sedan', seed=12, paint=('clay_bone', 3), low=('clay_bone', 2), rust=0.7, primer=0.5, holes=0.8,
                 wheels=dict(rr='bare'), glass=dict(window_r_r='gone', screen_rear='gone', window_l_f='gone'), drop=('bonnet',),
                 dents=[((-2.2, -0.6, 0.7), 0.5, 0.12, (-1, 0.6, 0)), ((-0.6, -0.92, 0.55), 0.35, 0.06, (0, 1, 0))]),
    'patrol': dict(body='sedan', seed=13, paint=('cloth_black', 1), low=('cloth_black', 0), white=('clay_bone', 4), rust=0.32,
                   primer=0.2, holes=0.3, patrol=True, wheels=dict(fl='flat'), glass=dict(window_r_r='gone', screen_front='crazed'),
                   doors=[('l', 'f', 52)], dents=[((1.9, 0.9, 0.6), 0.4, 0.07, (0, -1, 0))]),
    'suv': dict(body='suv', seed=14, paint=('clay_mustard', 2), low=('clay_mustard', 1), rust=0.55, primer=0.45, holes=0.6,
                rails=True, wheels=dict(rl='flat'), glass=dict(screen_rear='gone', window_r_q='gone', window_r_r='gone'),
                dents=[((-0.75, -0.98, 0.78), 0.42, 0.09, (0, 1, 0)), ((2.35, 0.5, 0.75), 0.4, 0.08, (-1, -0.3, 0))]),
    'burned': dict(body='sedan', seed=15, burned=True, rust=1.0, primer=0.0, holes=1.0,
                   wheels=dict(fl='burnt', fr='burnt', rl='burnt', rr='burnt'), glass='all_gone', bonnet_up=13,
                   doors=[('r', 'f', 24)], lamps_gone=('head_l', 'head_r', 'tail_l', 'tail_r'),
                   dents=[((-0.35, 0.0, 1.46), 0.62, 0.085, (0, 0, -1)), ((2.3, 0.7, 0.65), 0.4, 0.06, (-1, 0, 0))]),
}


def fs(spec):
    S = dict(spec)
    S['fzb'], S['fzt'], S['fw'] = pchip(S['zb']), pchip(S['zt']), pchip(S['w'])
    S['fzr'] = pchip(S['gh']['zr'])
    S['xf'], S['xr'] = S['L'] / 2, -S['L'] / 2
    S['zc'] = S['rt'] + 0.006
    return S


def arch_z(S, x):
    """how high the side panel's lower edge is at x: up round a wheel, else the sill"""
    z = None
    for xw in S['xw']:
        d = abs(x - xw)
        if d <= S['ra']:
            za = S['zc'] + math.sqrt(max(0.0, S['ra'] ** 2 - d * d))
            z = za if z is None else max(z, za)
    return z


SEG_LOWER = ['under', 'liner_wall', 'liner', 'rocker', 'side_low', 'side', 'side_up', 'shoulder', 'top_edge', 'shut_outer',
             'shut', 'top_in', 'top_in']


def ring_lower(S, x):
    zb, zt, w = S['fzb'](x), S['fzt'](x), S['fw'](x)
    h = zt - zb
    za = arch_z(S, x)
    lo = za if za is not None else zb
    c = S['crown']
    z1, z2, z3, z4, z5 = zb + 0.045, zb + 0.22 * h, zb + 0.50 * h, zb + 0.86 * h, zt - 0.03
    zs = [max(z1, lo + 0.001), max(z2, lo + 0.002), max(z3, lo + 0.003), max(z4, lo + 0.004)]
    z5 = max(z5, zs[-1] + 0.002)
    return [(0.0, zb), (w - 0.33, zb), (w - 0.31, max(lo, zb + 0.001)), (w - 0.07, max(lo, zb + 0.002)),
            (w - 0.02, zs[0]), (w - 0.002, zs[1]), (w + 0.008, zs[2]), (w - 0.004, zs[3]), (w - 0.035, z5),
            (w - 0.095, zt - 0.004), (w - 0.125, zt), (w - 0.145, zt + 0.002), (w * 0.45, zt + c * 0.8), (0.0, zt + c)]


def gh_top_hw(S, x):
    """the glasshouse's half-width at its top edge: the roof's width, widening to the base's where the screens meet the body"""
    g = S['gh']; zr = S['fzr'](x); belt = S['fzt'](x)
    roof = max(v for _, v in g['zr'])
    base = S['fw'](x) - 0.11
    t = max(0.0, min(1.0, (zr - belt) / max(0.01, roof - belt)))
    return (base - 0.02) - ((base - 0.02) - g['roof_hw']) * t ** 0.55


SEG_GH = ['gside', 'gside', 'gside', 'gside', 'gtop_edge', 'gtop', 'gtop']


def ring_gh(S, x):
    belt = S['fzt'](x); zb = belt - 0.03; zr = max(S['fzr'](x), zb + 0.0005)
    gwb = S['fw'](x) - 0.11; gt = gh_top_hw(S, x); c = S['crown']
    pts = []
    for t in (0.0, 0.3, 0.62, 0.86, 1.0):
        pts.append((gwb + (gt + 0.012 - gwb) * (t ** 1.15), zb + (zr - zb) * t))
    pts += [(gt - 0.06, zr + c * 0.3), (gt * 0.5, zr + c * 0.8), (0.0, zr + c)]
    return pts


def stations(S, lo, hi, step, extra=()):
    xs = set()
    n = int(math.ceil((hi - lo) / step))
    for i in range(n + 1): xs.add(round(lo + (hi - lo) * i / n, 5))
    for e in extra:
        if lo < e < hi: xs.add(round(e, 5))
    xs = sorted(xs)
    out = [xs[0]]
    for x in xs[1:]:
        if x - out[-1] > 0.0015: out.append(x)
    return out


REFINE = dict(rocker=2, side_low=3, side=3, side_up=3, shoulder=2, top_in=4, gside=3, gtop=3, gtop_edge=1)


def loft(bm, xs, ringf, segtags, cap=True, closed=True):
    """a ring at every station, mirrored to the other side; quads between; returns (faces with their tags). Each segment of a
    section is cut into REFINE[tag] pieces, so a rust bloom or a dent has vertices to take its shape from"""
    rings = []
    ftags = []
    for x in xs:
        half0 = ringf(x)
        half = [half0[0]]
        ft = []
        for i in range(len(half0) - 1):
            k = REFINE.get(segtags[i], 1)
            (y0, z0), (y1, z1) = half0[i], half0[i + 1]
            for j in range(1, k + 1):
                half.append((y0 + (y1 - y0) * j / k, z0 + (z1 - z0) * j / k)); ft.append(segtags[i])
        if not ftags: ftags = ft
        if closed: full = half + [(-y, z) for (y, z) in half[-2:0:-1]]
        else: full = half + [(-y, z) for (y, z) in half[-2::-1]]     # an open section: both bottoms kept, never joined
        rings.append([bm.verts.new((x, y, z)) for (y, z) in full])
    n = len(rings[0])
    nh = len(ftags)
    tags = ftags + ftags[::-1]
    sides = [1] * nh + [-1] * nh
    out = []
    for s in range(len(xs) - 1):
        a, b = rings[s], rings[s + 1]
        for j in range(n if closed else n - 1):
            k = (j + 1) % n
            try:
                f = bm.faces.new((a[j], a[k], b[k], b[j]))
            except ValueError:
                continue
            out.append((f, tags[j], sides[j], xs[s], xs[s + 1]))
    if cap:
        for r in (rings[0], rings[-1]):
            try: out.append((bm.faces.new(r), 'cap', 0, xs[0] if r is rings[0] else xs[-1], xs[0] if r is rings[0] else xs[-1]))
            except ValueError: pass
    return out


class Slots:
    """one mesh's material slots by name"""
    def __init__(self, me): self.me, self.ix = me, {}
    def __call__(self, m):
        if m.name not in self.ix:
            self.me.materials.append(m); self.ix[m.name] = len(self.me.materials) - 1
        return self.ix[m.name]


def noise3(mathutils, p, scale, off):
    return mathutils.noise.noise(mathutils.Vector((p[0] * scale + off, p[1] * scale + off * 0.7, p[2] * scale - off * 0.3)))


def fractal(mathutils, p, scale, off, oct=4):
    return mathutils.noise.fractal(mathutils.Vector((p[0] * scale + off, p[1] * scale + off * 0.7, p[2] * scale - off * 0.3)), 0.8, 2.1, oct)


def rust_fields(mathutils, S, C, p, n, off):
    """where a car rusts, as numbers: low (the sill), arch (the lip), edge (a shut line, the window's foot), up (a top the sun
    bakes); score above 0 is rust, sun above 0 is paint the sun has taken the shine and the colour out of"""
    low = max(0.0, 1 - (p.z - 0.2) / 0.38)
    arch = 0.0
    for xw in S['xw']:
        dd = math.hypot(p.x - xw, p.z - S['zc']) - S['ra']
        if -0.01 <= dd < 0.14: arch = max(arch, 1 - max(0.0, dd) / 0.14)
    edge = 0.0
    for sx in (S['A'], S['B'], S['C']):
        if abs(p.x - sx) < 0.09 and p.z < S['fzt'](p.x): edge = max(edge, 1 - abs(p.x - sx) / 0.09)
    belt = S['fzt'](p.x)
    if abs(p.z - belt) < 0.07: edge = max(edge, 0.7 * (1 - abs(p.z - belt) / 0.07))
    up = max(0.0, n.z) ** 2
    nz = fractal(mathutils, p, 2.2, off) * 0.55 + fractal(mathutils, p, 7.5, off + 3, 3) * 0.3
    score = C['rust'] * (0.75 * low + 0.7 * arch + 0.42 * edge + 0.16 * up) + nz * 0.5 - 0.42
    sun = fractal(mathutils, p, 1.3, off + 9, 3) * 0.6 + C['primer'] * up * 0.8 - 0.42
    return dict(low=low, arch=arch, edge=edge, up=up, nz=nz, score=score, sun=sun)


def burn_mat(r_, rust, rust_d, ash, soot, rust_x, tag):
    """a burned car: the paint gone to ash grey where it burned hottest (the tops), rust blooming everywhere after, soot black
    round every opening and low where the tyres burned"""
    s = r_['nz'] + 0.3 * r_['low'] + 0.2 * r_['arch'] - 0.3 * r_['up']
    if r_['edge'] > 0.55 or (tag in ('top_edge', 'shut_outer', 'gtop_edge') and r_['nz'] > 0.0): return soot
    if r_['up'] > 0.45 and r_['nz'] < -0.36: return ash
    if r_['up'] > 0.3 and r_['nz'] > 0.42: return soot
    if s > 0.26: return rust
    if s < -0.4: return rust_x
    return rust_d


def tyre_mesh(bpy, bmesh, nm, m, xw, yo, rt, rim, tw, flat=False, segs=36):
    """a tyre turned on a lathe: the tread, round shoulders, the sidewalls down to the bead at the rim (a ring, so the rim
    shows in it); flat, its lower half spread on the road"""
    prof = [(rim + 0.004, -tw / 2 + 0.012), (rt - 0.07, -tw / 2), (rt - 0.03, -tw / 2 + 0.012), (rt - 0.006, -tw / 2 + 0.04),
            (rt, -tw / 2 + 0.07), (rt, tw / 2 - 0.07), (rt - 0.006, tw / 2 - 0.04), (rt - 0.03, tw / 2 - 0.012), (rt - 0.07, tw / 2),
            (rim + 0.004, tw / 2 - 0.012)]
    bm = bmesh.new(); rings = []
    for i in range(segs):
        th = 2 * math.pi * i / segs
        ring = []
        for (r, a) in prof:
            x, z = r * math.sin(th), r * math.cos(th)
            yy = a
            if flat and z < 0:
                z *= 0.70
                if z < -rt * 0.5: yy *= 1.0 + 0.16 * ((-z / (rt * 0.7)) - 0.5) / 0.5
            ring.append(bm.verts.new((xw + x, yo + yy, z)))
        rings.append(ring)
    n = len(prof)
    for i in range(segs):
        a, b = rings[i], rings[(i + 1) % segs]
        for j in range(n):
            k = (j + 1) % n
            bm.faces.new((a[j], a[k], b[k], b[j]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    me = bpy.data.meshes.new(nm); bm.to_mesh(me); bm.free()
    me.materials.append(m); me.shade_smooth(); me.set_sharp_from_angle(angle=math.radians(50))
    o = bpy.data.objects.new(nm, me); bpy.context.collection.objects.link(o)
    return o


def build_car(bpy, name):
    import bmesh, mathutils
    import bohemia_cook_model_props as P
    C = CARS[name]
    S = fs(SEDAN if C['body'] == 'sedan' else SUV)
    rnd = random.Random(C['seed']); off = rnd.uniform(0, 50)
    burned = bool(C.get('burned'))
    M = {}

    def mat(key, role, step, glow=0.0, nm=None):
        if key not in M: M[key] = P.mat(bpy, nm or key, role, step, glow)
        return M[key]
    # the paint: named paint_teal / paint_teal_low so the old wreck's recolourers (the garage, the coordinator) still find it
    if burned:
        paint = mat('paint', 'tape_grey', 2, nm='paint_teal'); low = mat('low', 'clay_rust', 1, nm='paint_teal_low')
    else:
        paint = mat('paint', C['paint'][0], C['paint'][1], nm='paint_teal'); low = mat('low', C['low'][0], C['low'][1], nm='paint_teal_low')
    if burned: sun = paint
    else:
        sun = mat('sun', C['paint'][0], C['paint'][1], nm='paint_sun')
        ramp = P.PAL[C['paint'][0]]['ramp']; a_, b_ = P.lin(ramp[C['paint'][1]]), P.lin(ramp[min(len(ramp) - 1, C['paint'][1] + 1)])
        sun.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = tuple(a_[i] + (b_[i] - a_[i]) * 0.38 for i in range(3)) + (1,)
    seam = mat('seam', 'cloth_black', 0, nm='seam_gap')
    rust = mat('rust', 'clay_rust', 2); rust_d = mat('rust_d', 'clay_rust', 1, nm='rust_dark'); rust_x = mat('rust_x', 'clay_rust', 0, nm='rust_through')
    primer = mat('primer', 'tape_grey', 2, nm='primer') if not burned else mat('ash', 'tape_grey', 2, nm='ash')
    liner = mat('liner', 'rubber', 0, nm='arch_liner'); under = mat('under', 'rubber', 1, nm='underbody')
    black = mat('black', 'rubber', 1, nm='trim_black'); inner = mat('inner', 'cloth_black', 1, nm='inner_metal')
    soot = mat('soot', 'cloth_black', 0, nm='soot')
    white = mat('white', C['white'][0], C['white'][1], nm='patrol_white') if C.get('patrol') else None

    # ---------- THE BODY BELOW THE BELT ----------
    xf, xr = S['xf'], S['xr']
    seams = [S['A'], S['B'], S['C']]
    extra = []
    for xw in S['xw']:
        extra += [xw - S['ra'], xw + S['ra'], xw - S['ra'] - 0.003, xw + S['ra'] + 0.003]
        extra += [xw + S['ra'] * math.sin(a) for a in [i * math.pi / 24 - math.pi / 2 for i in range(25)]]
    for sx in seams: extra += [sx - 0.0125, sx + 0.0125]
    hood0, hood1 = S['hood']
    extra += [hood0 - 0.02, hood0, hood1, hood1 + 0.02]
    if S['boot']: extra += [S['boot'][0] - 0.02, S['boot'][0], S['boot'][1], S['boot'][1] + 0.02]
    g = S['gh']
    extra += [g['x0'] + 0.02, g['x1'] - 0.02]
    ends = [xr + d for d in (0.004, 0.012, 0.025, 0.045, 0.07)] + [xf - d for d in (0.004, 0.012, 0.025, 0.045, 0.07)]
    xs = stations(S, xr, xf, 0.016, extra + ends)
    me = bpy.data.meshes.new('body'); bm = bmesh.new()
    faces = loft(bm, xs, lambda x: ring_lower(S, x), SEG_LOWER)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    tops = [f for f, tag, side, x0, x1 in faces if tag == 'top_in']
    if sum(f.normal.z for f in tops) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces[:])
    sl = Slots(me)
    for f, tag, side, x0, x1 in faces:
        f.material_index = sl(paint)
        if tag in ('under', 'liner_wall', 'cap') and tag != 'cap': f.material_index = sl(under)
        if tag == 'liner': f.material_index = sl(liner)
        if tag in ('rocker',): f.material_index = sl(low)
    # the door shut lines, the bonnet's and the boot's
    side_tags = ('rocker', 'side_low', 'side', 'side_up', 'shoulder', 'top_edge')
    lid = []
    for f, tag, side, x0, x1 in faces:
        xm = (x0 + x1) / 2
        if tag in side_tags and any(abs(xm - sx) < 0.0125 for sx in seams): f.material_index = sl(seam)
        if tag == 'shut' and (hood0 - 0.02 <= xm <= hood1 + 0.02 or (S['boot'] and S['boot'][0] - 0.02 <= xm <= S['boot'][1] + 0.02)): f.material_index = sl(seam)
        if tag == 'top_in' and (hood0 - 0.02 <= xm <= hood0 or hood1 <= xm <= hood1 + 0.02): f.material_index = sl(seam)
        if S['boot'] and tag == 'top_in' and (S['boot'][0] - 0.02 <= xm <= S['boot'][0] or S['boot'][1] <= xm <= S['boot'][1] + 0.02): f.material_index = sl(seam)
        if C.get('patrol') and tag in side_tags and S['C'] + 0.0125 < xm < S['A'] - 0.0125 and f.material_index == sl(paint): f.material_index = sl(white)
    # dents in the metal (before the panels come apart, so a dent runs across a shut line)
    def dent_all(verts):
        for (c, r, d, dirv) in C.get('dents', []):
            cv = mathutils.Vector(c); dv = mathutils.Vector(dirv).normalized()
            for v in verts:
                u = (v.co - cv).length / r
                if u < 1:
                    k = (1 - u * u) ** 2 * (1 + 0.55 * noise3(mathutils, v.co, 9.0, off + r))
                    v.co += dv * d * k
    dent_all(bm.verts)
    # the rust where a car rusts (the sills, the arch lips, the door bottoms and shut lines, the window's foot, the sun-side tops),
    # the paint the sun took on the tops, and rust THROUGH the sills and arch lips (holes)
    bm.faces.ensure_lookup_table()
    holes = []
    for f, tag, side, x0, x1 in faces:
        if not f.is_valid or tag in ('under', 'liner', 'liner_wall', 'cap'): continue
        if f.material_index == sl(seam): continue
        p = f.calc_center_median(); n = f.normal
        r_ = rust_fields(mathutils, S, C, p, n, off)
        if burned:
            f.material_index = sl(burn_mat(r_, rust, rust_d, primer, soot, rust_x, tag))
            continue
        if r_['score'] > 0.0: f.material_index = sl(rust)
        if r_['score'] > 0.16: f.material_index = sl(rust_d)
        if tag in ('rocker', 'side_low', 'side') and r_['score'] > 0.42 - 0.1 * C['holes'] and (r_['low'] > 0.45 or r_['arch'] > 0.35): holes.append(f)
    # the bonnet and the boot lid come away as their own panels
    def take(pred, nm):
        sel = [f for f, tag, side, x0, x1 in faces if f.is_valid and pred(tag, side, (x0 + x1) / 2)]
        if not sel: return None
        bm2 = bmesh.new(); vm = {}
        for f in sel:
            vs = []
            for v in f.verts:
                if v not in vm: vm[v] = bm2.verts.new(v.co)
                vs.append(vm[v])
            nf = bm2.faces.new(vs); nf.material_index = f.material_index
        me2 = bpy.data.meshes.new(nm); bm2.to_mesh(me2); bm2.free()
        for m_ in me.materials: me2.materials.append(m_)
        o2 = bpy.data.objects.new(nm, me2); bpy.context.collection.objects.link(o2)
        bmesh.ops.delete(bm, geom=sel, context='FACES')
        return o2
    bonnet = take(lambda t, s, x: t == 'top_in' and hood0 < x < hood1, 'bonnet')
    boot = take(lambda t, s, x: t == 'top_in' and S['boot'][0] < x < S['boot'][1], 'boot_lid') if S['boot'] else None
    # the cabin: open above the belt inside the glasshouse
    sel = [f for f, tag, side, x0, x1 in faces if f.is_valid and tag in ('shut', 'top_in') and g['x0'] + 0.02 < (x0 + x1) / 2 < g['x1'] - 0.02]
    bmesh.ops.delete(bm, geom=sel, context='FACES')
    # doors that hang open come away from the side
    door_objs = []
    for (sd, which, ang) in C.get('doors', []):
        sg = 1 if sd == 'l' else -1
        if which == 'f': a, b = S['B'] + 0.0125, S['A'] - 0.0125
        elif which == 'r': a, b = S['C'] + 0.0125, S['B'] - 0.0125
        o2 = take(lambda t, s, x, a=a, b=b, sg=sg: t in side_tags and s == sg and a < x < b, 'door_%s_%s' % (sd, which))
        if o2: door_objs.append((o2, sg, b, ang, which))
    # rust through: the holes
    holes = [f for f in holes if f.is_valid]
    if holes: bmesh.ops.delete(bm, geom=holes, context='FACES')
    bm.to_mesh(me); bm.free()
    body = bpy.data.objects.new('body', me); bpy.context.collection.objects.link(body)
    parts = [body]

    # ---------- THE GLASSHOUSE ----------
    gx = stations(S, g['x0'] + 0.001, g['x1'] - 0.001, 0.018, [S['B'], S['B'] - 0.05, S['B'] + 0.05] +
                  [g['x0'] + d for d in (0.005, 0.012, 0.025)] + [g['x1'] - d for d in (0.005, 0.012, 0.025)])
    meg = bpy.data.meshes.new('glasshouse'); bmg = bmesh.new()
    gfaces = loft(bmg, gx, lambda x: ring_gh(S, x), SEG_GH, cap=False, closed=False)
    bmesh.ops.recalc_face_normals(bmg, faces=bmg.faces[:])
    tops = [f for f, tag, side, x0, x1 in gfaces if tag == 'gtop']
    if sum(f.normal.z for f in tops) < 0: bmesh.ops.reverse_faces(bmg, faces=bmg.faces[:])
    slg = Slots(meg)
    for f, tag, side, x0, x1 in gfaces:
        f.material_index = slg(paint) if not C.get('patrol') or tag != 'gtop' or True else slg(paint)
        if C.get('patrol') and tag in ('gtop', 'gtop_edge'): f.material_index = slg(white)
    dent_all(bmg.verts)
    for f, tag, side, x0, x1 in gfaces:
        if not f.is_valid: continue
        p = f.calc_center_median(); n = f.normal
        r_ = rust_fields(mathutils, S, C, p, n, off)
        if burned:
            f.material_index = slg(burn_mat(r_, rust, rust_d, primer, soot, rust_x, tag)); continue
        if r_['score'] > 0.05: f.material_index = slg(rust)
        if r_['score'] > 0.2: f.material_index = slg(rust_d)
    bmg.to_mesh(meg); bmg.free()
    gho = bpy.data.objects.new('glasshouse', meg); bpy.context.collection.objects.link(gho)
    parts.append(gho)

    # ---------- THE WINDOW OPENINGS AND THEIR PANES ----------
    fzr = S['fzr']

    def x_at_z_front(z):   # the screen's line, from the header down to the cowl
        lo, hi = g['header'] - 0.2, g['x1']
        for _ in range(40):
            mid = (lo + hi) / 2
            if fzr(mid) > z: lo = mid
            else: hi = mid
        return lo

    def win_poly(kind):
        """the side window's outline in (x, z): its belt, its line along the pillar in front, its top under the roof rail"""
        belt_hi = lambda x: S['fzt'](x) + S['belt_gap']
        if kind == 'f':
            xa, xb = S['B'] + 0.045, None
            top = lambda x: min(fzr(x) - S['roof_gap'], fzr(x + S['a_off']) - 0.03)
        elif kind == 'r':
            xb = S['B'] - 0.045
            top = lambda x: min(fzr(x) - S['roof_gap'], fzr(x - S['c_off']) - 0.03)
        else:
            xb = S['C'] - 0.05
            top = lambda x: min(fzr(x) - S['roof_gap'], fzr(x - S['d_off']) - 0.03)
        if kind == 'f':
            xs_ = [xa + i * 0.01 for i in range(400)]
            xs_ = [x for x in xs_ if top(x) - belt_hi(x) > 0.02 and x < g['x1']]
            x0, x1 = xa, xs_[-1]
        else:
            xs_ = [xb - i * 0.01 for i in range(400)]
            xs_ = [x for x in xs_ if top(x) - belt_hi(x) > 0.02 and x > g['x0']]
            x0, x1 = xs_[-1], xb
        if kind == 'r' and S['quarter']: x0 = max(x0, S['C'] + 0.05)
        n = 24
        bot = [(x0 + (x1 - x0) * i / n, belt_hi(x0 + (x1 - x0) * i / n)) for i in range(n + 1)]
        tp = [(x0 + (x1 - x0) * i / n, max(belt_hi(x0 + (x1 - x0) * i / n) + 0.004, top(x0 + (x1 - x0) * i / n))) for i in range(n, -1, -1)]
        return bot + tp

    def side_y(x, z):
        belt = S['fzt'](x); zb = belt - 0.03; zr = max(fzr(x), zb + 0.001)
        gwb = S['fw'](x) - 0.11; gt = gh_top_hw(S, x)
        t = max(0.0, min(1.0, (z - zb) / (zr - zb)))
        return gwb + (gt + 0.012 - gwb) * t ** 1.15

    def prism(nm, poly, sg, y0, y1):
        bmx = bmesh.new()
        a = [bmx.verts.new((x, sg * y0, z)) for x, z in poly]
        b = [bmx.verts.new((x, sg * y1, z)) for x, z in poly]
        bmx.faces.new(a); bmx.faces.new(b[::-1])
        for i in range(len(poly)):
            j = (i + 1) % len(poly)
            bmx.faces.new((a[i], a[j], b[j], b[i]))
        bmesh.ops.recalc_face_normals(bmx, faces=bmx.faces[:])
        mx = bpy.data.meshes.new(nm); bmx.to_mesh(mx); bmx.free()
        o = bpy.data.objects.new(nm, mx); bpy.context.collection.objects.link(o); return o

    def hull(nm, pts):
        bmx = bmesh.new()
        for p in pts: bmx.verts.new(p)
        bmesh.ops.convex_hull(bmx, input=bmx.verts[:])
        mx = bpy.data.meshes.new(nm); bmx.to_mesh(mx); bmx.free()
        o = bpy.data.objects.new(nm, mx); bpy.context.collection.objects.link(o); return o

    cutters, panes = [], []
    glass_st = C['glass'] if isinstance(C['glass'], dict) else {}
    all_gone = C['glass'] == 'all_gone'
    for (kind, _, _) in S['windows']:
        poly = win_poly(kind)
        for sd, sg in (('l', 1), ('r', -1)):
            cutters.append(prism('cut_%s_%s' % (kind, sd), poly, sg, 0.35, 1.4))
            nm = 'window_%s_%s' % (sd, kind)
            if all_gone or glass_st.get(nm) == 'gone': continue
            panes.append((nm, [(x, sg * (side_y(x, z) - 0.014), z) for x, z in poly], glass_st.get(nm)))
    # the screens: a hull either side of the glass, inset from the pillars and the header
    def screen_pts(xa_, xb_, inset_y, n=14):
        pts, surf = [], []
        for i in range(n + 1):
            x = xa_ + (xb_ - xa_) * i / n
            hw = gh_top_hw(S, x) - inset_y
            z = fzr(x)
            for sg in (1, -1):
                pts += [(x, sg * hw, z + 0.16), (x, sg * hw, z - 0.16)]
            surf.append((x, hw, z))
        return pts, surf
    fr_pts, fr_surf = screen_pts(g['header'], g['cowl'], 0.055)
    cutters.append(hull('cut_screen_front', fr_pts))
    bl_pts, bl_surf = screen_pts(g['bl_top'], g['bl_base'], 0.06 if not S['quarter'] else 0.07)
    cutters.append(hull('cut_screen_rear', bl_pts))
    for nm, surf in (('screen_front', fr_surf), ('screen_rear', bl_surf)):
        if all_gone or glass_st.get(nm) == 'gone': continue
        pts = []
        for (x, hw, z) in surf:
            row = []
            for j in range(9):
                y = -hw + 2 * hw * j / 8
                row.append((x, y, z + S['crown'] * (1 - (y / max(hw, 0.01)) ** 2) - 0.016))
            pts.append(row)
        panes.append((nm, pts, glass_st.get(nm)))
    # the glasshouse gets its thickness, then the openings are cut through it
    sol = gho.modifiers.new('sol', 'SOLIDIFY'); sol.thickness = 0.022; sol.offset = -1; sol.use_even_offset = True
    nslot = len(meg.materials)
    for _ in range(nslot): meg.materials.append(inner)
    sol.material_offset = nslot; sol.material_offset_rim = nslot
    bpy.context.view_layer.objects.active = gho
    with bpy.context.temp_override(object=gho, active_object=gho): bpy.ops.object.modifier_apply(modifier='sol')
    bmv = bmesh.new(); bmv.from_mesh(meg); vol = bmv.calc_volume(signed=True)
    print('  glasshouse shell volume', round(vol, 4), 'manifold', all(e.is_manifold for e in bmv.edges), flush=True)
    if vol < 0: bmesh.ops.reverse_faces(bmv, faces=bmv.faces[:]); bmv.to_mesh(meg)
    bmv.free()
    # every opening in ONE pass (one after another, the third cut on a mesh the first had opened took the SUV's roof with it)
    cc = bpy.data.collections.new('cutters')
    for ct in cutters:
        for c_ in list(ct.users_collection): c_.objects.unlink(ct)
        cc.objects.link(ct)
    md = gho.modifiers.new('cut', 'BOOLEAN'); md.operand_type = 'COLLECTION'; md.collection = cc; md.operation = 'DIFFERENCE'
    md.solver = 'EXACT'; md.use_self = True; md.use_hole_tolerant = True
    with bpy.context.temp_override(object=gho, active_object=gho): bpy.ops.object.modifier_apply(modifier='cut')
    for ct in cutters: bpy.data.objects.remove(ct, do_unlink=True)
    bpy.data.collections.remove(cc)
    # the B pillar blacked out, and a black frame round each opening (how a real one reads)
    gl_m = mat('glass', 'glass_eye', 1, nm='glass')
    gl_sky = mat('glass_sky', 'tape_grey', 1, nm='glass_sky')
    gl_crack = mat('glass_crack', 'tape_grey', 2, nm='glass_crazed')
    gl_crack.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = tuple(0.5 * (a + b) for a, b in zip(P.lin(P.PAL['tape_grey']['ramp'][1]), P.lin(P.PAL['tape_grey']['ramp'][2])))[:3] + (1,)
    if not burned:
        bmg = bmesh.new(); bmg.from_mesh(meg)
        ib = Slots(meg)
        for f in bmg.faces:
            p = f.calc_center_median(); n = f.normal
            if abs(n.y) > 0.55 and abs(p.x - S['B']) < 0.047 and p.z > S['fzt'](p.x) + 0.02 and p.z < fzr(p.x) - 0.02:
                f.material_index = ib(black)
        bmg.to_mesh(meg); bmg.free()
    # the panes
    def pane_mesh(nm, pts, state):
        bmx = bmesh.new()
        if isinstance(pts[0], tuple):
            vs = [bmx.verts.new(p) for p in pts]
            f = bmx.faces.new(vs)
            bmesh.ops.triangulate(bmx, faces=[f])
        else:
            grid = [[bmx.verts.new(p) for p in row] for row in pts]
            for i in range(len(grid) - 1):
                for j in range(len(grid[0]) - 1):
                    bmx.faces.new((grid[i][j], grid[i][j + 1], grid[i + 1][j + 1], grid[i + 1][j]))
        bmesh.ops.recalc_face_normals(bmx, faces=bmx.faces[:])
        mx = bpy.data.meshes.new(nm)
        sx = Slots(mx)
        for f in bmx.faces:
            if f.normal.z < 0 and nm.startswith('screen'): f.normal_flip()
            f.material_index = sx(gl_sky if nm.startswith('screen') else gl_m)
            if state == 'crazed':
                p = f.calc_center_median()
                d_ = (p - mathutils.Vector(crack_at)).length
                if d_ < 0.42 and noise3(mathutils, p, 14.0, off + 5) > -0.15 + d_: f.material_index = sx(gl_crack)
        bmx.to_mesh(mx); bmx.free()
        o = bpy.data.objects.new(nm, mx); bpy.context.collection.objects.link(o)
        return o
    crack_at = ((g['header'] + g['cowl']) / 2 + 0.05, 0.3, fzr((g['header'] + g['cowl']) / 2 + 0.05))
    for nm, pts, state in panes:
        parts.append(pane_mesh(nm, pts, state))

    # ---------- THICKNESS: the body's panels and the lids, dark inside ----------
    for o in [body] + ([bonnet] if bonnet else []) + ([boot] if boot else []) + [d[0] for d in door_objs]:
        n0 = len(o.data.materials)
        for _ in range(n0): o.data.materials.append(inner)
        s2 = o.modifiers.new('sol', 'SOLIDIFY'); s2.thickness = 0.02; s2.offset = -1; s2.use_even_offset = True
        s2.material_offset = n0; s2.material_offset_rim = n0
        with bpy.context.temp_override(object=o, active_object=o): bpy.ops.object.modifier_apply(modifier='sol')
    if bonnet:
        bonnet.data.transform(mathutils.Matrix.Translation((0, 0, 0.004)))
        parts.append(bonnet)
    if boot: parts.append(boot)

    # ---------- INSIDE: the floor, the seats, the dash, the wheel; the engine bay; the boot ----------
    st = S['seats']; flz = st['floor']
    cloth = mat('seat', 'tape_grey', 1, nm='seat_cloth') if not burned else mat('seat_burnt', 'cloth_black', 0, nm='seat_burnt')
    carpet = mat('carpet', 'cloth_black', 1, nm='carpet')
    dashm = mat('dash', 'cloth_black', 2, nm='dash')
    belt0 = S['fzt'](0)
    P.box(bpy, 'cabin_floor', carpet, (g['x1'] - g['x0'] - 0.1, S['W'] - 0.2, 0.05), ((g['x1'] + g['x0']) / 2, 0, flz))
    def seat(nm, x, y, wdt, back_h, bench=False):
        if burned:   # burned to the springs: the frame and its wire
            fr = mat('frame', 'clay_rust', 0, nm='seat_frame')
            P.box(bpy, nm + '_base', fr, (0.5, wdt, 0.04), (x + 0.22, y, flz + 0.22))
            P.box(bpy, nm + '_back', fr, (0.05, wdt, back_h * 0.85), (x - 0.04, y, flz + 0.22 + back_h * 0.42), rot=(0, math.radians(-14), 0))
            for k in range(4): P.rod(bpy, '%s_spring_%d' % (nm, k), fr, (x, y - wdt / 2 + (k + 0.5) * wdt / 4, flz + 0.24), (x + 0.45, y - wdt / 2 + (k + 0.5) * wdt / 4, flz + 0.24), 0.008, 4)
            return
        P.box(bpy, nm + '_cushion', cloth, (0.52, wdt, 0.16), (x + 0.24, y, flz + 0.2), bevel=0.04)
        P.box(bpy, nm + '_back', cloth, (0.14, wdt * 0.96, back_h), (x - 0.03, y, flz + 0.27 + back_h / 2), rot=(0, math.radians(-14), 0), bevel=0.04)
        if not bench:
            P.box(bpy, nm + '_rest', cloth, (0.1, wdt * 0.55, 0.16), (x - 0.13, y, flz + 0.3 + back_h + 0.08), rot=(0, math.radians(-12), 0), bevel=0.035)
    for sg in (1, -1): seat('seat_f_%d' % sg, st['front_x'], sg * 0.38, 0.52, 0.62)
    seat('seat_rear', st['rear_x'], 0.0, S['W'] - 0.36, 0.58, bench=True)
    if not burned:
        for sg in (1, -1): P.box(bpy, 'rest_r_%d' % sg, cloth, (0.1, 0.26, 0.13), (st['rear_x'] - 0.12, sg * 0.42, flz + 0.95), rot=(0, math.radians(-12), 0), bevel=0.03)
    dx = S['dash_x']
    P.box(bpy, 'dash', dashm if not burned else mat('frame', 'clay_rust', 0, nm='seat_frame'), (0.42, S['W'] - 0.24, 0.2 if not burned else 0.06), (dx + 0.1, 0, belt0 - 0.08), rot=(0, math.radians(8), 0), bevel=0.03 if not burned else 0)
    if not burned:
        bpy.ops.mesh.primitive_torus_add(major_radius=0.19, minor_radius=0.018, location=(dx - 0.1, 0.38, belt0 + 0.02), rotation=(0, math.radians(-62), 0))
        sw = bpy.context.active_object; sw.name = 'steer_wheel'; sw.data.materials.append(dashm)
        P.box(bpy, 'console', dashm, (0.6, 0.22, 0.18), (dx - 0.32, 0, flz + 0.12))
        P.box(bpy, 'shelf', dashm, (0.26, S['W'] - 0.3, 0.03), (g['x0'] + 0.18, 0, belt0 - 0.02))
    # the engine bay under the bonnet, the boot under its lid
    eng = mat('engine', 'tape_grey', 1, nm='engine_metal'); eng_d = mat('engine_d', 'rubber', 1, nm='engine_dark')
    hz = S['fzt']((hood0 + hood1) / 2)
    P.box(bpy, 'bay_floor', eng_d, (hood1 - hood0 - 0.1, S['W'] - 0.3, 0.04), ((hood0 + hood1) / 2, 0, S['fzb']((hood0 + hood1) / 2) + 0.18))
    P.box(bpy, 'engine_block', eng, (0.55, 0.62, 0.36), (hood0 + 0.55, 0.02, hz - 0.36), bevel=0.03)
    P.box(bpy, 'engine_cover', eng_d, (0.42, 0.5, 0.06), (hood0 + 0.55, 0.02, hz - 0.15), bevel=0.02)
    P.box(bpy, 'radiator', eng_d, (0.06, S['W'] - 0.5, 0.36), (hood1 - 0.12, 0, hz - 0.24))
    if name != 'kerb':
        P.box(bpy, 'battery', mat('batt', 'cloth_black', 2, nm='battery'), (0.24, 0.17, 0.18), (hood0 + 0.45, -0.56, hz - 0.22))
    for sg in (1, -1): P.cyl(bpy, 'strut_%d' % sg, eng, 0.07, 0.12, (hood0 + 0.32, sg * 0.6, hz - 0.1), verts=10)
    if S['boot']:
        b0, b1 = S['boot']
        P.box(bpy, 'boot_floor', carpet, (b1 - b0 - 0.05, S['W'] - 0.4, 0.04), ((b0 + b1) / 2, 0, S['fzt']((b0 + b1) / 2) - 0.45))

    # ---------- THE FRONT, THE BACK, THE SIDES' SMALL THINGS ----------
    chrome = mat('chrome', 'chrome', 1, nm='trim_chrome') if not burned else rust_d
    lens = mat('lens', 'chrome', 2, nm='lamp_lens'); amber = mat('amber', 'sodium', 2, nm='lamp_amber')
    redl = mat('red', 'blood', 1, nm='lamp_red'); plate = mat('plate', 'tape_masking', 3, nm='plate_blank') if not burned else soot
    gone = set(C.get('lamps_gone', ()))
    zf = S['fzt'](xf - 0.035)
    for sg, sd in ((1, 'l'), (-1, 'r')):
        yl = sg * (S['fw'](xf - 0.06) - 0.24)
        P.box(bpy, 'socket_head_%s' % sd, black, (0.05, 0.4, 0.12), (xf - 0.06, yl, zf - 0.05), rot=(0, math.radians(38), sg * math.radians(-14)))
        if 'head_' + sd not in gone:
            P.box(bpy, 'lamp_head_%s' % sd, lens, (0.07, 0.4, 0.12), (xf - 0.045, yl, zf - 0.045), rot=(0, math.radians(38), sg * math.radians(-14)), bevel=0.02)
            P.box(bpy, 'lamp_turn_%s' % sd, amber, (0.06, 0.08, 0.06), (xf - 0.11, sg * (S['fw'](xf - 0.11) - 0.03), zf - 0.12), bevel=0.01)
        yt = sg * (S['fw'](xr + 0.04) - 0.2)
        zt_r = S['fzt'](xr + 0.03)
        P.box(bpy, 'socket_tail_%s' % sd, black, (0.05, 0.36, 0.15), (xr + 0.035, yt, zt_r - 0.1))
        if 'tail_' + sd not in gone:
            P.box(bpy, 'lamp_tail_%s' % sd, redl, (0.06, 0.38, 0.16), (xr + 0.028, yt, zt_r - 0.1), rot=(0, math.radians(-10), 0), bevel=0.015)
    if not (C.get('patrol')):
        P.box(bpy, 'grille', black, (0.05, 0.62 if S is not None else 0.6, 0.12), (xf - 0.03, 0, zf - 0.055), rot=(0, math.radians(38), 0))
        P.box(bpy, 'grille_frame', chrome, (0.04, 0.68, 0.025), (xf - 0.005, 0, zf - 0.105), rot=(0, math.radians(38), 0))
    else:
        P.box(bpy, 'grille', black, (0.05, 0.7, 0.13), (xf - 0.03, 0, zf - 0.055), rot=(0, math.radians(38), 0))
    zb_f = S['fzb'](xf - 0.01)
    P.box(bpy, 'intake', black, (0.03, 1.0, 0.09), (xf - 0.002, 0, zb_f + 0.07))
    P.box(bpy, 'strip_front', black, (0.04, 2 * S['fw'](xf) - 0.06, 0.05), (xf + 0.002, 0, zb_f + 0.2), bevel=0.012)
    P.box(bpy, 'plate_front', plate, (0.01, 0.3, 0.15), (xf + 0.01, 0, zb_f + 0.12))
    zr_b = S['fzb'](xr + 0.01)
    P.box(bpy, 'strip_rear', black, (0.04, 2 * S['fw'](xr) - 0.04, 0.05), (xr - 0.002, 0, zr_b + 0.16), bevel=0.012)
    P.box(bpy, 'plate_rear', plate, (0.01, 0.3, 0.15), (xr - 0.006, 0, zr_b + 0.29))
    # mirrors, handles, wipers, the aerial
    for sg, sd in ((1, 'l'), (-1, 'r')):
        xm = S['A'] - 0.17; zm = S['fzt'](xm) + 0.09; ym = sg * (S['fw'](xm) + 0.06)
        P.box(bpy, 'mirror_%s' % sd, paint if not C.get('patrol') else black, (0.1, 0.17, 0.11), (xm, ym, zm), bevel=0.025)
        P.box(bpy, 'mirror_glass_%s' % sd, mat('glass', 'glass_eye', 1, nm='glass'), (0.01, 0.13, 0.08), (xm - 0.052, ym, zm))
        P.box(bpy, 'mirror_arm_%s' % sd, black, (0.05, 0.1, 0.03), (xm + 0.02, sg * (S['fw'](xm) - 0.01), zm - 0.04))
        for xh in (S['A'] - 0.38, S['B'] - 0.32):
            if any(d[1] == sg and ((d[4] == 'f' and xh > S['B']) or (d[4] == 'r' and xh < S['B'])) for d in door_objs): continue
            P.box(bpy, 'handle_%s_%d' % (sd, int(xh * 100)), chrome if not burned else soot, (0.12, 0.02, 0.03), (xh, sg * (S['fw'](xh) + 0.008), S['fzt'](xh) - 0.1))
    if not burned:
        for k, yy in enumerate((0.3, -0.25)):
            P.box(bpy, 'wiper_%d' % k, black, (0.03, 0.5, 0.015), (g['cowl'] + 0.02, yy, fzr(g['cowl'] + 0.02) + 0.03), rot=(0, 0, math.radians(8)))
        P.rod(bpy, 'aerial', black, (xr + 0.35, -0.55, S['fzt'](xr + 0.35)), (xr + 0.45, -0.55, S['fzt'](xr + 0.35) + 0.55), 0.004, 4)

    # ---------- THE PATROL CAR'S KIT; THE SUV'S RAILS ----------
    roof_z = max(v for _, v in g['zr'])
    if C.get('patrol'):
        bar = mat('bar', 'tape_grey', 1, nm='bar_dead')
        xb = -0.2
        P.box(bpy, 'lightbar_base', bar, (0.3, 1.25, 0.05), (xb, 0, roof_z + S['crown'] + 0.03), bevel=0.015)
        P.box(bpy, 'lens_red', mat('lens_red', 'blood', 1, nm='lens_red'), (0.26, 0.52, 0.09), (xb, 0.32, roof_z + S['crown'] + 0.1), bevel=0.025)
        P.box(bpy, 'lens_blue', mat('lens_blue', 'glass_eye', 1, nm='lens_blue'), (0.26, 0.52, 0.09), (xb, -0.32, roof_z + S['crown'] + 0.1), bevel=0.025)
        P.box(bpy, 'lens_mid', bar, (0.26, 0.1, 0.08), (xb, 0, roof_z + S['crown'] + 0.1))
        for sg in (1, -1): P.box(bpy, 'bar_foot_%d' % sg, black, (0.12, 0.05, 0.05), (xb, sg * 0.6, roof_z + S['crown'] - 0.0))
        pb = mat('pushbar', 'rubber', 2, nm='push_bar')
        for sg in (1, -1):
            P.rod(bpy, 'push_up_%d' % sg, pb, (xf + 0.08, sg * 0.32, zb_f + 0.04), (xf + 0.08, sg * 0.32, zf + 0.06), 0.03, 8)
            P.rod(bpy, 'push_mount_%d' % sg, pb, (xf + 0.08, sg * 0.32, zb_f + 0.22), (xf - 0.05, sg * 0.32, zb_f + 0.22), 0.025, 8)
        P.rod(bpy, 'push_top', pb, (xf + 0.08, 0.34, zf + 0.04), (xf + 0.08, -0.34, zf + 0.04), 0.03, 8)
        P.box(bpy, 'push_pad', black, (0.04, 0.7, 0.12), (xf + 0.1, 0, zf - 0.08))
        P.box(bpy, 'spot_lamp', chrome, (0.14, 0.12, 0.12), (S['A'] - 0.1, 0.86, S['fzt'](S['A']) + 0.16), bevel=0.03)
        P.rod(bpy, 'aerial_2', black, (-0.6, -0.3, roof_z + S['crown']), (-0.68, -0.3, roof_z + 0.5), 0.004, 4)
    if C.get('rails'):
        rm = mat('rail', 'rubber', 2, nm='roof_rail')
        for sg in (1, -1):
            P.rod(bpy, 'rail_%d' % sg, rm, (-2.1, sg * 0.62, roof_z + 0.08), (0.1, sg * 0.62, roof_z + 0.1), 0.02, 6)
            for xx in (-2.05, 0.05): P.box(bpy, 'rail_foot_%d_%d' % (sg, int(xx * 10)), rm, (0.1, 0.05, 0.09), (xx, sg * 0.62, roof_z + 0.05))

    # ---------- THE WHEELS ----------
    rub = mat('tyre', 'rubber', 1, nm='tyre_rubber'); rimm = mat('rim', 'tape_grey', 2, nm='rim_steel') if not burned else rust_d
    capm = mat('hubcap', 'tape_grey', 3, nm='hub_cap'); dark = mat('wheel_dark', 'cloth_black', 0, nm='wheel_dark')
    ws = C.get('wheels', {})
    axle = {}
    for tag, (xw, sg) in {'fl': (S['xw'][0], 1), 'fr': (S['xw'][0], -1), 'rl': (S['xw'][1], 1), 'rr': (S['xw'][1], -1)}.items():
        state = ws.get(tag, 'ok')
        yo = sg * (S['fw'](xw) - 0.02 - S['tw'] / 2)
        rt, tw = S['rt'], S['tw']
        az = rt
        if state in ('ok', 'flat'):
            ty = tyre_mesh(bpy, bmesh, 'tyre_' + tag, rub, xw, yo, rt, S['rim'], tw, state == 'flat')
            az = rt * 0.84 if state == 'flat' else rt
            ty.location.z = az
            parts.append(ty)
        elif state == 'bare':
            az = S['rim'] + 0.012
        elif state == 'burnt':
            az = S['rim'] + 0.01
        axle[tag] = (xw, sg * (S['fw'](xw) - 0.1), az)
        rim_r = S['rim']
        face_y = yo + sg * (tw / 2 - 0.03)          # the rim's face, recessed inside the tyre's wall
        barrel = 0.03 if state in ('ok', 'flat') else tw * 0.85
        P.cyl(bpy, 'rim_' + tag, rimm, rim_r, barrel, (xw, face_y - sg * (barrel / 2 + 0.012), az), rot=(math.pi / 2, 0, 0), verts=28)
        P.cyl(bpy, 'hub_dark_' + tag, dark, rim_r * 0.9, 0.01, (xw, face_y - sg * 0.004, az), rot=(math.pi / 2, 0, 0), verts=24)
        bpy.ops.mesh.primitive_torus_add(major_radius=rim_r * 0.92, minor_radius=0.02, location=(xw, face_y, az), rotation=(math.pi / 2, 0, 0), major_segments=28, minor_segments=6)
        lip = bpy.context.active_object; lip.name = 'rim_lip_' + tag; lip.data.materials.append(rimm)
        for k in range(5):   # five spokes over the dark between them
            a = k * 2 * math.pi / 5 + 0.3
            P.box(bpy, 'hub_spoke_%s_%d' % (tag, k), rimm, (0.06, 0.016, rim_r * 0.72), (xw + math.sin(a) * rim_r * 0.5, face_y + sg * 0.004, az + math.cos(a) * rim_r * 0.5), rot=(0, a, 0))
        P.cyl(bpy, 'hub_cap_' + tag, capm if not burned else rust_d, 0.065, 0.03, (xw, face_y + sg * 0.01, az), rot=(math.pi / 2, 0, 0), verts=14)
        if state == 'burnt':   # what the fire left of the tyre: its steel belts in a ring on the road
            bpy.ops.mesh.primitive_torus_add(major_radius=rt * 0.92, minor_radius=0.012, location=(xw, yo, 0.016), rotation=(0, 0, 0), major_segments=32, minor_segments=5)
            bt_ = bpy.context.active_object; bt_.name = 'belt_wire_' + tag; bt_.data.materials.append(rust_x)
    # the body down where a wheel is: a plane through the four axles
    import numpy as np
    A_ = np.array([[1, v[0], v[1]] for v in axle.values()]); b_ = np.array([v[2] - S['rt'] for v in axle.values()])
    a0, bx, cy = np.linalg.lstsq(A_, b_, rcond=None)[0]

    # ---------- the bonnet up, the doors open, the boot ----------
    if C.get('bonnet_up') and bonnet:
        piv = mathutils.Vector((hood0 + 0.02, 0, S['fzt'](hood0)))
        Rm = mathutils.Matrix.Translation(piv) @ mathutils.Matrix.Rotation(math.radians(-C['bonnet_up']), 4, 'Y') @ mathutils.Matrix.Translation(-piv)
        bonnet.data.transform(Rm)
    for (o2, sg, xh, ang, which) in door_objs:
        piv = mathutils.Vector((xh, sg * S['fw'](xh), 0))
        Rm = mathutils.Matrix.Translation(piv) @ mathutils.Matrix.Rotation(math.radians(-sg * ang), 4, 'Z') @ mathutils.Matrix.Translation(-piv)
        o2.data.transform(Rm); parts.append(o2)

    # ---------- the burned car's soot on the ground, glass on the road where it fell ----------
    if burned:
        P.cyl(bpy, 'ash_ground', mat('ash_g', 'cloth_black', 1, nm='ash_ground'), 1.0, 0.004, (0, 0, 0.002), verts=24, smooth=False)
        ag = bpy.context.active_object; ag.scale = (2.3, 1.12, 1); ag.name = 'ash_ground'

    # the whole car under one handle, down on its wheels, its plane tilted to them
    bpy.ops.object.empty_add(location=(0, 0, 0)); root = bpy.context.active_object; root.name = 'car_' + name
    for o in bpy.context.scene.objects:
        if o is not root and o.parent is None and not o.name.startswith(('belt_wire', 'ash_ground', 'shards')): o.parent = root
    root.rotation_euler = (math.atan(cy), -math.atan(bx), 0)
    root.location.z = a0
    for o in [body, gho] + ([bonnet] if bonnet else []) + ([boot] if boot else []) + [d[0] for d in door_objs]:
        o.data.shade_smooth(); o.data.set_sharp_from_angle(angle=math.radians(38))
    for nm in C.get('drop', ()):
        for o in list(bpy.context.scene.objects):
            if o.name.startswith(nm): bpy.data.objects.remove(o, do_unlink=True)
    return root, S


def glb_of(name):
    """the lane car IS the wreck every tool imports, the patrol car IS the patrol; the rest are their own files"""
    return os.path.join(MODELS, {'lane': 'wreck.glb', 'patrol': 'patrol.glb'}.get(name, 'cars_one_%s.glb' % name))


def model(name, out=None):
    import bpy
    bpy.ops.wm.read_factory_settings(use_empty=True)
    root, S = build_car(bpy, name)
    bpy.context.view_layer.update()
    import bohemia_cook_model_props as P
    d = P.dims(bpy)
    out = out or glb_of(name)
    for o in bpy.context.scene.objects: o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', use_selection=False, export_apply=True)
    nv = sum(len(o.data.vertices) for o in bpy.context.scene.objects if o.type == 'MESH')
    print('  model', name, 'dims', d, 'verts', nv, 'objects', len(bpy.context.scene.objects), '->', os.path.relpath(out, R), flush=True)
    return d


# ==== THE RENDERS: every car picture the game draws, through the fight's camera, into its old file ===========================
OUT = os.path.join(R, 'records/target/cars_one')
SHIP = os.path.join(R, 'slices/fight_ground')
PPM = 515 / 12.0                     # the fight's 42.9 px a metre
SEDAN_K = 4.7 / 4.85                 # the board's dead cars stand at the 10/20 wreck's 4.7 m, so every footprint on every board holds

# a run: one car, turned (skew) on the ground before the camera, rendered at all eight facings through the rig and the grime
RUNS = {
    'lane': dict(car='lane', seed=311, skew=0.0), 'kerb': dict(car='kerb', seed=312, skew=0.0), 'patrol': dict(car='patrol', seed=313, skew=0.0),
    'lane_k': dict(car='lane', seed=321, skew='fit', face='S'), 'kerb_k': dict(car='kerb', seed=322, skew='fit', face='N'),
    'patrol_k': dict(car='patrol', seed=323, skew='fit', face='N'), 'suv_k': dict(car='suv', seed=324, skew='fit', face='S', k=4.9 / 4.9),
    'burned_k': dict(car='burned', seed=325, skew='fit', face='S'),
}
# a target: (run, facing, the file, how its foot is found)
KIT = 'kit_cover/'
TARGETS = {
    'cover_car_lane': ('lane_k', 'S', KIT + 'cover_car_lane.webp', 'bottom'),
    'cover_car_kerb': ('kerb_k', 'N', KIT + 'cover_car_kerb.webp', 'bottom'),
    'cover_car_drive': ('patrol_k', 'N', KIT + 'cover_car_drive.webp', 'bottom'),
    'cover_car_suv': ('suv_k', 'S', KIT + 'cover_car_suv.webp', 'bottom'),
    'cover_car_burned': ('burned_k', 'S', KIT + 'cover_car_burned.webp', 'bottom'),
    'fg_car_lane': ('lane', 'N', 'cover_car_lane.webp', 'old'),
    'fg_car_kerb': ('kerb', 'S', 'cover_car_kerb.webp', 'old'),
    'fg_car_drive': ('patrol', 'W', 'cover_car_drive.webp', 'old'),
    'sb_wreck_S': ('lane', 'S', 'street_board/kit/sb_wreck_S.webp', 'dressing'),
    'sb_wreck_E': ('lane', 'E', 'street_board/kit/sb_wreck_E.webp', 'dressing'),
    'sb_patrol_S': ('patrol', 'S', 'street_board/kit/sb_patrol_S.webp', 'dressing'),
    'sb_patrol_E': ('patrol', 'E', 'street_board/kit/sb_patrol_E.webp', 'dressing'),
}


def canvas_of(target):
    from PIL import Image
    run, f, rel, how = TARGETS[target]
    im = Image.open(os.path.join(OUT, 'orig', rel)).convert('RGBA') if os.path.exists(os.path.join(OUT, 'orig', rel)) else Image.open(os.path.join(SHIP, rel)).convert('RGBA')
    return im


def keep_orig():
    """the pictures as they were before this lane, kept beside the renders so a re-cut always reads the old foot"""
    import shutil
    for t, (run, f, rel, how) in TARGETS.items():
        dst = os.path.join(OUT, 'orig', rel)
        if not os.path.exists(dst):
            os.makedirs(os.path.dirname(dst), exist_ok=True); shutil.copy(os.path.join(SHIP, rel), dst)


def prep(run):
    """the car's glb turned on the ground by its skew (the largest, up to 10 degrees, that keeps the car inside its kit canvas at
    the board's scale), re-exported for the rig; returns the long side the rig scales by"""
    import bpy, mathutils
    D = RUNS[run]; src = glb_of(D['car'])
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=src)
    for o in list(bpy.context.scene.objects):
        if o.type == 'MESH' and o.name.startswith('Icosphere') and o.parent is None and len(o.data.vertices) == 42: bpy.data.objects.remove(o, do_unlink=True)
    dg = bpy.context.evaluated_depsgraph_get()
    pts = []
    for o in bpy.context.scene.objects:
        if o.type != 'MESH': continue
        for v in o.data.vertices: pts.append(o.matrix_world @ v.co)
    xs_ = [p.x for p in pts]; ys_ = [p.y for p in pts]
    length = max(max(xs_) - min(xs_), max(ys_) - min(ys_))
    body_len = 4.9 if D['car'] == 'suv' else 4.85
    k = (4.9 if D['car'] == 'suv' else 4.7) / body_len
    skew = D['skew']
    if skew == 'fit':
        rel = [t for t in TARGETS.values() if t[0] == run][0][2]
        from PIL import Image
        W, H = Image.open(os.path.join(SHIP, rel) if not os.path.exists(os.path.join(OUT, 'orig', rel)) else os.path.join(OUT, 'orig', rel)).size
        face = D['face']; sgn = -1 if face == 'S' else 1
        skew = 0.0
        for deg in [x * 0.5 for x in range(24, -1, -1)]:
            a = math.radians(sgn * deg); c, s_ = math.cos(a), math.sin(a)
            rx = [p.x * c - p.y * s_ for p in pts]; ry = [p.x * s_ + p.y * c for p in pts]
            sv = [0.7071 * y + p.z for y, p in zip(ry, pts)]
            w_px = (max(rx) - min(rx)) * k * PPM; h_px = (max(sv) - min(sv)) * k * PPM
            if w_px <= W - 4 and h_px <= H - 3: skew = sgn * deg; break
    root = bpy.data.objects.new('turn', None); bpy.context.scene.collection.objects.link(root)
    for o in list(bpy.context.scene.objects):
        if o.parent is None and o is not root: o.parent = root
    root.rotation_euler = (0, 0, math.radians(skew))
    bpy.context.view_layer.update()
    pts = []
    for o in bpy.context.scene.objects:
        if o.type == 'MESH':
            for v in o.data.vertices: pts.append(o.matrix_world @ v.co)
    long_side = max(max(p.x for p in pts) - min(p.x for p in pts), max(p.y for p in pts) - min(p.y for p in pts))
    out = os.path.join(OUT, run); os.makedirs(out, exist_ok=True)
    for o in bpy.context.scene.objects: o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=os.path.join(out, 'model.glb'), export_format='GLB', use_selection=False)
    json.dump(dict(car=D['car'], skew_deg=skew, k=round(k, 4), real_length=round(long_side * k, 4), model_long_side=round(long_side, 4)), open(os.path.join(out, 'prep.json'), 'w'))
    print('  prep', run, 'skew', skew, 'real length', round(long_side * k, 3), flush=True)


def rig(run):
    import bohemia_cook_the_floor_not_final_10_20_26 as NF
    RIG = NF.RIG
    out = os.path.join(OUT, run); pj = json.load(open(os.path.join(out, 'prep.json')))
    sys.argv = ['rig', os.path.join(out, 'model.glb'), out, '--ppm', repr(PPM), '--no-calibration', '--no-id-pass', '--seed', str(RUNS[run]['seed']), '--real-length', str(pj['real_length'])]
    A = RIG.args()
    NF.LEDGER.clear(); NF.LEDGER.update(fires=[], seed=RUNS[run]['seed'] % 97, bid=run)
    meta, stills, clips, portrait = RIG.render(A)
    pop, bins, ntiles = RIG.population(A['fam'])
    outs, box = RIG.post(list(stills), out, A, pop, shadow=A['shadow'])
    meta.update(model=os.path.relpath(glb_of(RUNS[run]['car']), R), ppm=A['ppm'], prep=pj, files=[os.path.relpath(o, R) for o in outs], crop_box_px=box, grime=NF.LEDGER.get('grime'))
    json.dump(meta, open(os.path.join(out, 'rig.json'), 'w'), indent=1, default=str)
    print('  rig', run, 'box', box, flush=True)


def body_box(a, thr=200):
    import numpy as np
    ys, xs = np.nonzero(a[..., 3] > thr)
    return xs.min(), ys.min(), xs.max() + 1, ys.max() + 1


def cut(target):
    """the body over its contact shadow, laid into the old file's own canvas (its size never changes, so no page that reads it
    changes), its foot where the old one's was: the kit's bottom centre, the dressing's recorded foot, or the old body's own"""
    import numpy as np
    from PIL import Image
    run, f, rel, how = TARGETS[target]
    old = np.asarray(canvas_of(target))
    H, W = old.shape[:2]
    body = Image.open(os.path.join(OUT, run, 'rig_%s.png' % f)).convert('RGBA')
    shp = os.path.join(OUT, run, 'shadow_%s.png' % f)
    layer = Image.open(shp).convert('RGBA') if os.path.exists(shp) else Image.new('RGBA', body.size)
    layer.alpha_composite(body)
    bx0, by0, bx1, by1 = body_box(np.asarray(body))
    if how == 'bottom':
        fx, fy = W / 2.0, H - 2
    elif how == 'dressing':
        key = os.path.basename(rel)[:-5]
        d = json.load(open(os.path.join(SHIP, 'street_board/dressing.json')))['kit'][key]
        fx, fy = d['foot']
    else:
        ox0, oy0, ox1, oy1 = body_box(old)
        fx, fy = float(ox0 + ox1) / 2.0, float(oy1)
    dx = int(round(fx - (bx0 + bx1) / 2.0)); dy = int(round(fy - by1))
    # a real sedan stands taller than the 10/20 box car (1.48 m against 1.43, and a real roof): where the old foot would cut the roof
    # off the canvas, the car slides down (or across) just enough to stand whole; the canvas never changes (the fight draws a cover
    # top-left at its own pixel size, so a bigger canvas would move every car on every board)
    dx0, dy0 = dx, dy
    dx = int(max(-bx0, min(W - bx1, dx))); dy = int(max(-by0, min(H - by1, dy)))
    big = Image.new('RGBA', (W + 2 * layer.width, H + 2 * layer.height))
    big.alpha_composite(layer, (dx + layer.width, dy + layer.height))
    outim = big.crop((layer.width, layer.height, layer.width + W, layer.height + H))
    a = np.asarray(outim); kept = (a[..., 3] > 200).sum(); total = (np.asarray(body)[..., 3] > 200).sum()
    dst = os.path.join(SHIP, rel)
    outim.save(dst, quality=90, alpha_quality=100, method=6)
    rec = dict(target=target, file=os.path.relpath(dst, R), size=[W, H], facing=f, run=run, foot=[round(fx, 1), round(fy, 1)], slid_px=[dx - dx0, dy - dy0],
               body_px=int(total), body_clipped_px=int(total - kept), prep=json.load(open(os.path.join(OUT, run, 'prep.json'))))
    led = os.path.join(OUT, 'cut.json'); Lg = json.load(open(led)) if os.path.exists(led) else {}
    Lg[target] = rec; json.dump(Lg, open(led, 'w'), indent=1)
    if target.startswith('cover_car_'):
        J = json.load(open(os.path.join(SHIP, 'kit_cover/kit_cover.json')))
        r_ = J['pieces'][target]
        r_['made'] = dict(by='tools/bohemia_cars_one_the_real_car_12_14_26.py', model=os.path.relpath(glb_of(RUNS[run]['car']), R),
                          facing=f, skew_deg=rec['prep']['skew_deg'], ask_row=1173, was='the 2-D pack sprite (9. Abandoned cards), COOK 2 10/10')
        r_['keys'] = []
        json.dump(J, open(os.path.join(SHIP, 'kit_cover/kit_cover.json'), 'w'), indent=1)
    print('  cut', target, W, 'x', H, 'facing', f, 'slid', rec['slid_px'], 'clipped body px', rec['body_clipped_px'], 'of', total, flush=True)


def sub(cmd, arg):
    import subprocess
    py = os.environ.get('BOHEMIA_BPY', '/home/user/v/bin/python')
    r = subprocess.run([py, os.path.abspath(__file__), cmd, arg], cwd=R, capture_output=True, text=True)
    print('\n'.join(l for l in (r.stdout + r.stderr).splitlines() if l.startswith('  ') or 'Error' in l or 'Traceback' in l), flush=True)


if __name__ == '__main__':
    a = sys.argv[1:]
    cmd = a[0]
    if cmd == 'model':
        model(a[1], a[a.index('--out') + 1] if '--out' in a else None)
    elif cmd == 'prep': prep(a[1])
    elif cmd == 'rig': rig(a[1])
    elif cmd == 'cut':
        keep_orig()
        for t in a[1:] or list(TARGETS): cut(t)
    elif cmd == 'renders':
        keep_orig()
        for r_ in a[1:] or list(RUNS): sub('prep', r_); sub('rig', r_)
    elif cmd == 'models':
        import subprocess
        py = os.environ.get('BOHEMIA_BPY', '/home/user/v/bin/python')
        for n in CARS:
            r = subprocess.run([py, os.path.abspath(__file__), 'model', n], cwd=R, capture_output=True, text=True)
            print('\n'.join(l for l in (r.stdout + r.stderr).splitlines() if l.startswith('  ') or 'Error' in l or 'Traceback' in l), flush=True)
    sys.stdout.flush(); os._exit(0)
