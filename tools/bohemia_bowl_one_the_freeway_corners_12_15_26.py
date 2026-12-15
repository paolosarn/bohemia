#!/usr/bin/env python3
"""BOHEMIA -- BOWL ONE (12/15/26): THE FREEWAY AT A FREEWAY TOWN'S CORNERS. VAMILY rule 649(c), ask row 1186.

*** BOWL TWO 12/15 (ask row 1195): DO NOT RUN THIS FILE'S render TO MAKE THE GAME'S PICTURES. It bakes the legs into the decks at
fixed places, which put a leg on the Remnants' barber's wall. The game's pictures come from
tools/bohemia_bowl_two_the_freeway_stands_on_its_own_feet_12_15_26.py, which imports this file's deck, cars, lamp and gantry untouched,
renders the decks with no legs and a pier the town stands on open ground. ***

PAOLO 12/15 (his screen records/paolo_screens/PAOLO_THE_FREEWAY_CORNERS_HIGHLIGHTER_12_15_26.png, the CARAVANS' settlement screen with
its top-left and bottom-right corners coloured in yellow): 'any settlement that gets that freeway shit, I don't know if it's just the
caravans or it could be anyone, whatever you think is best... If I play on my laptop or I flip my phone sideways... no matter what
the angle... the different corner angles can just have some of that freeway vibe on that, and then there's, like, a little more
shadows'.

WHAT THIS MAKES: two pieces of freeway, modelled in Blender at the TOWN pictures' own camera (orthographic, tilted 45, 42.9167 pixels
a metre, heights stretched 1/cos(tilt), exactly COOK EIGHT's towns and NEON ONE's pieces) through the master rig's one sun, film and
wear at the source (tools/bohemia_direction_master_rig.py), by day and by night (COOK EIGHT's night), their shadows caught on the
ground under them (a shadow catcher: only the shade lands in the picture):
  corner_tl  the mainline: a deck 10 m up crossing the top-left corner on the diagonal and coming down off its viaduct toward the
             left edge (an approach ramp), three lanes and its shoulders, Jersey parapets, a girder's fascia, two-column bents every
             20 m tagged as high as anybody could reach, shrinking as it falls, the cars that stopped on it, a lamp mast (one sodium
             head still comes on at night), the deck's shade on the ground under it
  corner_br  the freeway's lanes across the bottom-right corner, 9 m up: a sign gantry over them with its green panel hanging from
             one bolt, a lamp, a sedan and a burned-out one
The town screen lays each at its corner of the glass (whatever corner the glass shows: the phone upright, sideways, a laptop), on
every town whose ground on the map touches a freeway (slices/bohemia_freeway_corners.js), and draws the lamp's flicker live.

REFERENCE CHECK (the 9/4 standing duty): the real I-15 and US-95 viaducts through Las Vegas (a deck on bents of columns 25 to 60 m
apart, a concrete barrier each edge and down the median, 7 to 8 m of air under; records/BOHEMIA_CITY_ONE_THE_CITY_LOOKS_REAL_12_12_26.md
s1), hammerhead piers, cobra-head high-mast lamps; no reference game added.
REUSE CHECK: the camera, the stretch, the sun, the film, the night and the wear are COOK EIGHT's, NEON ONE's and the master rig's,
imported untouched (tools/bohemia_neon_one_the_towns_get_a_little_cyberpunk_12_15_26.py's Kit); new here only the freeway's parts.
ANALOG HORROR: one sodium head over a road nobody drives still comes on at dusk and buzzes; the semi's trailer doors stand open;
the tags stop at the height a man can reach.

Run (bpy 4.2 in a python3.11 venv: python3.11 -m venv v && v/bin/pip install bpy==4.2.0 numpy pillow):
    <venv>/bin/python tools/bohemia_bowl_one_the_freeway_corners_12_15_26.py render [corner_tl corner_br] [--quick]
 -> slices/freeway_corners/<id>_day.webp, <id>_night.webp, slices/freeway_corners/freeway_corners.json
"""
import os, sys, json, math

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'tools'))
OUT = os.path.join(R, 'slices/freeway_corners')
DATA = os.path.join(OUT, 'freeway_corners.json')
PPM = 42.916666666666664          # the towns' own (settlement_ground.json px_per_metre)
TILT = 45.0
# the plan direction of the freeway: on the glass it runs from the lower left to the upper right at 45 degrees (his yellow corners)
AX = (1.0 / math.sqrt(3.0), math.sqrt(2.0 / 3.0))     # (0.577, 0.816): u along x, v = y cos45, so the glass sees it at 45
NX = (-AX[1], AX[0])                                   # its normal in plan, toward the north-west


def P(p, s, n=0.0):
    """a point s metres along the axis from p and n metres across it (toward the north-west)"""
    return (p[0] + AX[0] * s + NX[0] * n, p[1] + AX[1] * s + NX[1] * n)


# =================================================================================================================== THE PARTS
def ribbon(K, name, pts, w, d, mat, off=0.0):
    """a deck-like strip: pts are (x, y, z_top) along its centre line (the plan direction is taken from them), w wide, d deep below
    z_top; off moves it across (toward the north-west). A mesh of boxes, one a step, sides and bottom closed."""
    bpy = K.bpy
    vs, fs = [], []
    n = len(pts)
    for i, (x, y, z) in enumerate(pts):
        a = pts[min(n - 1, i + 1)]; b = pts[max(0, i - 1)]
        dx, dy = a[0] - b[0], a[1] - b[1]; L = math.hypot(dx, dy) or 1.0; nx, ny = -dy / L, dx / L
        cx, cy = x + nx * off, y + ny * off
        for sx, sz in ((-1, 0), (1, 0), (1, -d), (-1, -d)):
            vs.append((cx + nx * sx * w / 2, cy + ny * sx * w / 2, z + sz))
    for i in range(n - 1):
        a, b = 4 * i, 4 * (i + 1)
        for k in range(4):
            k2 = (k + 1) % 4; fs.append((a + k, a + k2, b + k2, b + k))
    fs.append((3, 2, 1, 0)); fs.append((4 * (n - 1), 4 * (n - 1) + 1, 4 * (n - 1) + 2, 4 * (n - 1) + 3))
    me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs); me.update()
    return K._obj(name, me, mat, (0, 0, 0))


def line(p0, p1, z0, z1, steps):
    return [(p0[0] + (p1[0] - p0[0]) * t, p0[1] + (p1[1] - p0[1]) * t, z0 + (z1 - z0) * t) for t in [i / float(steps) for i in range(steps + 1)]]


def deck(K, C, pts, w, girder=1.7, lanes=3, broken=None, seed=1):
    """the deck: concrete girder, asphalt, Jersey parapets each side, lane paint dashed, sand drifted at the barrier"""
    import random
    rnd = random.Random(seed)
    ribbon(K, 'girder', pts, w, girder, C['concrete'])
    ribbon(K, 'asphalt', [(x, y, z + 0.03) for x, y, z in pts], w - 1.0, 0.05, C['asphalt'])
    for side in (-1, 1):
        par = pts
        if broken and side == broken[0]:   # the parapet broken where something went over
            i0, i1 = broken[1], broken[2]
            for seg in (pts[:i0 + 1], pts[i1:]):
                if len(seg) > 1: ribbon(K, 'parapet', [(x, y, z + 0.85) for x, y, z in seg], 0.45, 0.85, C['jersey'], off=side * (w / 2 - 0.3))
            continue
        ribbon(K, 'parapet', [(x, y, z + 0.85) for x, y, z in par], 0.45, 0.85, C['jersey'], off=side * (w / 2 - 0.3))
    # lane paint: dashes 3 m every 9 m, the edge lines solid
    lw = (w - 3.0) / lanes
    for k in range(1, lanes):
        off = -(w - 3.0) / 2 + lw * k
        acc = 0.0
        for i in range(len(pts) - 1):
            a, b = pts[i], pts[i + 1]; seg = math.dist(a[:2], b[:2])
            if int(acc / 4.5) % 2 == 0 and rnd.random() > 0.12:   # some dashes worn away
                ribbon(K, 'paint', [(a[0], a[1], a[2] + 0.085), (b[0], b[1], b[2] + 0.085)], 0.16, 0.02, C['paint'], off=off)
            acc += seg
    for side in (-1, 1):
        ribbon(K, 'paint', [(x, y, z + 0.085) for x, y, z in pts], 0.16, 0.02, C['paint'], off=side * ((w - 3.0) / 2 + 0.2))


def column(K, C, at, z_under, cap_w, seed=0, tag=True):
    """a hammerhead pier: the column to the ground, the cap under the deck; tagged as high as anybody could reach"""
    import random
    rnd = random.Random(seed)
    h = max(0.4, z_under - 1.3)
    ang = math.atan2(AX[1], AX[0])
    K.box('cap', (1.9, cap_w, 1.3), (at[0], at[1], z_under - 0.65), C['concrete'], rot=(0, 0, ang))
    for side in ((-1, 1) if cap_w > 6 else (0,)):   # a bent: two columns under a wide deck, one under a ramp
        c = (at[0] + NX[0] * side * cap_w * 0.3, at[1] + NX[1] * side * cap_w * 0.3)
        K.box('column', (1.3, 1.6, h), (c[0], c[1], h / 2), C['concrete'], rot=(0, 0, ang))
        if tag:   # paint on it, as high as a man can reach
            for k in range(rnd.randint(1, 2)):
                hh = rnd.uniform(0.5, min(h, 2.4) - 0.2)
                col = rnd.choice(['tag_red', 'tag_white', 'tag_teal', 'tag_black'])
                K.box('tag', (1.34, 1.64, rnd.uniform(0.25, 0.55)), (c[0], c[1], hh), C[col], rot=(0, 0, ang), bevel=0)   # a band of paint round it


def car(K, C, at, z, ang, kind='sedan', paint='car_a'):
    if kind == 'semi':
        K.box('semi_cab', (2.5, 2.6, 3.0), (at[0], at[1], z + 1.5), C[paint], rot=(0, 0, ang))
        t = (at[0] - math.cos(ang) * 9.5, at[1] - math.sin(ang) * 9.5)
        K.box('semi_trailer', (14.0, 2.6, 3.6), (t[0], t[1], z + 2.0), C['trailer'], rot=(0, 0, ang))
        return
    K.box('car_body', (4.6, 1.85, 0.75), (at[0], at[1], z + 0.55), C[paint], rot=(0, 0, ang))
    K.box('car_cab', (2.4, 1.6, 0.6), (at[0] - math.cos(ang) * 0.3, at[1] - math.sin(ang) * 0.3, z + 1.2), C['glass'], rot=(0, 0, ang))


def mast(K, C, at, z, lit):
    """a cobra-head lamp on its pole at the parapet; one head still comes on at night"""
    K.cyl('mast', 0.13, 9.0, (at[0], at[1], z + 4.5), C['steel'])
    ang = math.atan2(NX[1], NX[0]) + math.pi
    hx, hy = at[0] + math.cos(ang) * 1.6, at[1] + math.sin(ang) * 1.6
    K.box('arm', (3.2, 0.14, 0.14), ((at[0] + hx) / 2, (at[1] + hy) / 2, z + 9.0), C['steel'], rot=(0, 0, ang))
    K.box('head', (0.9, 0.4, 0.22), (hx, hy, z + 8.9), C['lamp_on' if lit else 'lamp_dead'], rot=(0, 0, ang))
    if lit: K.glow((hx, hy, z + 8.6), (255, 170, 80), 3.2, kind='sodium')


# =================================================================================================================== THE TWO CORNERS
def gantry(K, C, c, zt, w, dead=True):
    """a sign gantry across the lanes: a post each side, a truss over the lanes, the green panel hanging crooked from one bolt"""
    ang = math.atan2(AX[1], AX[0])
    for side in (-1, 1):
        q = (c[0] + NX[0] * side * (w / 2 - 0.4), c[1] + NX[1] * side * (w / 2 - 0.4))
        K.box('gantry_post', (0.45, 0.45, 7.2), (q[0], q[1], zt + 3.6), C['steel'], rot=(0, 0, ang))
    K.box('gantry_truss', (0.7, w - 0.4, 0.9), (c[0], c[1], zt + 7.0), C['steel'], rot=(0, 0, ang))
    q = (c[0] + NX[0] * 2.0 - AX[0] * 0.5, c[1] + NX[1] * 2.0 - AX[1] * 0.5)
    K.box('sign_panel', (0.12, 5.6, 2.4), (q[0], q[1], zt + 5.2), C['sign_green'], rot=(0.0, 0.16, ang))   # hanging from one bolt
    K.box('sign_border', (0.13, 5.0, 0.12), (q[0], q[1], zt + 6.15), C['sign_white'], rot=(0.0, 0.16, ang))


def b_corner_tl(K, C):
    """the mainline across the top-left corner: its near edge from 14 m right of the corner along the top down to the left edge (his
    yellow triangle), 10 m up where it leaves the glass at the top and coming down off the viaduct toward the left edge (an approach
    ramp, its bents shrinking with it), 15 m wide, on two-column bents every 20 m, the cars that stopped on it, a lamp"""
    zt, w = 10.0, 15.0
    A = (14.4, -(zt - 1.7) / 0.707)                       # the near fascia's foot at the top edge, 14.4 m right of the corner
    p0 = P((A[0] - 60 * AX[0], A[1] - 60 * AX[1]), 0, w / 2)
    zf = lambda s: max(4.2, zt - max(0.0, 60.0 - s) * 0.14)   # level past the glass's top, a 14% fall toward the left edge
    deck(K, C, [(*P(p0, s), zf(s)) for s in range(0, 121, 3)], w, seed=3)
    for s in (34, 54, 74, 94):
        column(K, C, P(p0, s), zf(s) - 1.7, w * 0.72, seed=s)
    ang = math.atan2(AX[1], AX[0])
    car(K, C, P(p0, 60, -2.4), zf(60), ang, 'sedan', 'car_a')
    car(K, C, P(p0, 78, 2.4), zf(78), ang + 0.18, 'semi', 'car_b')
    car(K, C, P(p0, 46, 2.2), zf(46), ang - 0.12, 'sedan', 'car_c')
    car(K, C, P(p0, 38, -2.6), zf(38), ang + 0.1, 'sedan', 'car_burnt')
    mast(K, C, P(p0, 40, -(w / 2 - 0.6)), zf(40), lit=True)    # its head inside the glass on every size
    mast(K, C, P(p0, 72, -(w / 2 - 0.6)), zf(72), lit=False)
    K.catcher('floor', -80, 80, -90, 40)


def b_corner_br(K, C):
    """the freeway's top across the bottom-right corner: its far parapet along his yellow line (14 m left of the corner to 14 m up),
    9 m up, a sign gantry over its lanes with the green panel hanging, a lamp, the cars that stopped"""
    zt, w = 9.0, 15.0
    B = (-14.4, -(zt + 0.85) / 0.707)                     # the far parapet's top at the bottom edge, 14.4 m left of the corner
    c = (B[0] - NX[0] * w / 2, B[1] - NX[1] * w / 2)
    p0 = P(c, -50)
    pts = [(*P(p0, s), zt) for s in range(0, 112, 3)]
    deck(K, C, pts, w, seed=11)
    for s in (20, 40, 60, 80):
        column(K, C, P(p0, s), zt - 1.7, w * 0.72, seed=s + 5, tag=False)
    gantry(K, C, P(p0, 62), zt, w)
    ang = math.atan2(AX[1], AX[0])
    car(K, C, P(p0, 52, 2.4), zt, ang + math.pi, 'sedan', 'car_b')
    car(K, C, P(p0, 70, -2.3), zt, ang + math.pi - 0.2, 'sedan', 'car_burnt')
    mast(K, C, P(p0, 46, w / 2 - 0.6), zt, lit=True)
    K.catcher('floor', -90, 60, -80, 40)


BUILD = {'corner_tl': b_corner_tl, 'corner_br': b_corner_br}
# where each piece's own (0, 0) on the ground lands on the glass: the corner of the glass it belongs to, in the piece's pixels
WINDOW = {   # [left px past the corner, top px past the corner, width, height], the anchor is the glass corner
    'corner_tl': dict(corner='tl', left=380, top=380, w=1500, h=1450, z0=0.0),
    'corner_br': dict(corner='br', left=1150, top=1080, w=1500, h=1350, z0=0.0),
}
WHY = {'corner_tl': 'The freeway over the town: the mainline coming down off its viaduct across the top-left corner on its columns, its shade under it.',
       'corner_br': 'The freeway across the bottom-right corner: its lanes, a gantry with its green sign hanging from one bolt, a lamp.'}


def materials(K):
    from bohemia_neon_one_the_towns_get_a_little_cyberpunk_12_15_26 import common
    C = common(K)
    C['concrete'] = K.mat('freeway_concrete', (0.30, 0.285, 0.265), rough=0.95)
    C['jersey'] = K.mat('jersey_concrete', (0.40, 0.385, 0.36), rough=0.92)
    C['asphalt'] = K.mat('asphalt_old', (0.028, 0.027, 0.026), rough=0.97)
    C['paint'] = K.mat('lane_paint', (0.55, 0.54, 0.5), rough=0.9)
    C['trailer'] = K.mat('trailer_white', (0.38, 0.37, 0.35), rough=0.85)
    C['car_a'] = K.mat('car_red_faded', (0.22, 0.06, 0.05), rough=0.7)
    C['car_b'] = K.mat('car_blue_faded', (0.06, 0.09, 0.15), rough=0.7)
    C['car_c'] = K.mat('car_beige_faded', (0.28, 0.24, 0.18), rough=0.75)
    C['car_burnt'] = K.mat('car_burnt', (0.03, 0.025, 0.022), rough=0.95)
    C['sign_green'] = K.mat('sign_green_faded', (0.012, 0.07, 0.035), rough=0.7)
    C['sign_white'] = K.mat('sign_white_faded', (0.45, 0.46, 0.44), rough=0.7)
    C['tag_red'] = K.mat('tag_red', (0.35, 0.03, 0.03), rough=0.8)
    C['tag_white'] = K.mat('tag_white', (0.6, 0.6, 0.58), rough=0.8)
    C['tag_teal'] = K.mat('tag_teal', (0.02, 0.2, 0.18), rough=0.8)
    C['tag_black'] = K.mat('tag_black', (0.02, 0.02, 0.02), rough=0.8)
    C['lamp_dead'] = K.mat('lamp_dead', (0.08, 0.08, 0.075), rough=0.6)
    C['lamp_on'] = K.mat('lamp_sodium', (0.25, 0.2, 0.12), rough=0.5, emit=(1.0, 0.55, 0.18), day=0.0, night=14.0)
    return C


def render(pid, quick=False):
    import bpy, mathutils
    import bohemia_direction_master_rig as RIG
    from bohemia_neon_one_the_towns_get_a_little_cyberpunk_12_15_26 import Kit
    import numpy as np
    from PIL import Image
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    t = math.radians(TILT); zs = 1.0 / math.cos(t)
    root = bpy.data.objects.new('stretch', None); sc.collection.objects.link(root); root.scale = (1, 1, zs)
    K = Kit(bpy, root, zs); C = materials(K)
    BUILD[pid](K, C)
    bpy.context.view_layer.update()
    lit = set(e[0].name for e in K.emit)
    plain = [o for o in K.objs if o.type == 'MESH' and not any(m.name in lit or m.name.startswith(('screen_glass', 'lane_paint', 'asphalt')) for m in o.data.materials)]
    RIG.source_pass(plain, float(RIG.G['wear']), 1.0, 5)
    sun = RIG.light_and_film(sc, dict(sun_rot=list(RIG.G['sun_rot_deg'])))
    # the sky under a bridge: the shade under a deck is lit by the sky and the ground's bounce, so its columns read (no shadow of its own)
    fd = bpy.data.lights.new('sky_under', 'SUN'); fd.energy = float(RIG.G['sun_energy']) * 0.28; fd.use_shadow = False; fd.color = (0.8, 0.84, 0.95)
    fo = bpy.data.objects.new('sky_under', fd); sc.collection.objects.link(fo); fo.rotation_euler = (math.radians(60), 0, math.radians(180))
    sc.render.film_transparent = True
    bpy.context.view_layer.update()
    up = mathutils.Vector((0, math.cos(t), math.sin(t)))
    M = root.matrix_world
    Wd = WINDOW[pid]
    if Wd['corner'] == 'tl': x_left, v_top = -Wd['left'] / PPM, Wd['top'] / PPM
    else: x_left, v_top = -Wd['left'] / PPM, Wd['top'] / PPM
    Wp, Hp = Wd['w'], Wd['h']
    uc = x_left + Wp / (2 * PPM); vc = v_top - Hp / (2 * PPM)
    cd = bpy.data.cameras.new('cam'); cd.type = 'ORTHO'; cd.sensor_fit = 'HORIZONTAL'; cd.ortho_scale = Wp / PPM
    if Hp > Wp: cd.sensor_fit = 'VERTICAL'; cd.ortho_scale = Hp / PPM
    cam = bpy.data.objects.new('cam', cd); sc.collection.objects.link(cam); sc.camera = cam
    cam.rotation_euler = (t, 0, 0)
    fwd = mathutils.Vector((0, math.sin(t), -math.cos(t)))
    cam.location = mathutils.Vector((uc, 0, 0)) + up * vc - fwd * 120; cd.clip_end = 400
    sc.render.resolution_x, sc.render.resolution_y = Wp, Hp; sc.render.resolution_percentage = 100
    sc.cycles.samples = 16 if quick else 64; sc.cycles.use_denoising = True; sc.cycles.use_adaptive_sampling = True
    sc.cycles.max_bounces = 4; sc.cycles.diffuse_bounces = 2; sc.cycles.glossy_bounces = 1; sc.cycles.transmission_bounces = 0

    def px(p):
        w = M @ mathutils.Vector(p); return [round((w.x - x_left) * PPM, 1), round((v_top - w.dot(up)) * PPM, 1)]
    os.makedirs(OUT, exist_ok=True)
    tmp = os.environ.get('BOWL_TMP') or '/tmp/bowl_one'; os.makedirs(tmp, exist_ok=True)
    files = {}
    bg = sc.world.node_tree.nodes['Background']
    day = (sun.data.energy, tuple(sun.data.color), tuple(bg.inputs[0].default_value), bg.inputs[1].default_value)
    shade = {}
    for when in ('day', 'night'):
        lights = []
        if when == 'night':   # COOK EIGHT's night, and the lit head burning
            sun.data.energy = day[0] * 0.045; sun.data.color = (0.55, 0.66, 1.0); fd.energy = day[0] * 0.28 * 0.06
            c = day[2]; bg.inputs[0].default_value = (c[0] * 0.45, c[1] * 0.55, c[2] * 1.0, 1); bg.inputs[1].default_value = day[3] * 0.08
            for m, d0, n0 in K.emit: m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = n0
            for g in K.glows:
                L_ = bpy.data.lights.new('own', 'SPOT'); L_.color = [x / 255.0 for x in g['rgb']]; L_.energy = 900.0; L_.spot_size = math.radians(110); L_.shadow_soft_size = 0.3
                o = bpy.data.objects.new('own', L_); sc.collection.objects.link(o)
                p = g['pts'][0]; o.location = M @ mathutils.Vector(p); o.rotation_euler = (0, 0, 0); lights.append(o)
        fn = os.path.join(tmp, '%s_%s.png' % (pid, when)); sc.render.filepath = fn
        bpy.ops.render.render(write_still=True)
        im = Image.open(fn).convert('RGBA'); a = np.asarray(im).copy()
        a[..., 3] = np.where(a[..., 3] < 10, 0, a[..., 3])
        shade[when] = int((a[..., 3] > 10).sum())
        out = os.path.join(OUT, '%s_%s.webp' % (pid, when)); Image.fromarray(a).save(out, 'WEBP', quality=86, alpha_quality=90, method=6)
        files[when] = os.path.basename(out)
        for o in lights: bpy.data.objects.remove(o, do_unlink=True)
        if when == 'night':
            sun.data.energy, sun.data.color = day[0], day[1]; bg.inputs[0].default_value = day[2]; bg.inputs[1].default_value = day[3]; fd.energy = day[0] * 0.28
            for m, d0, n0 in K.emit: m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = d0
    rec = dict(id=pid, corner=Wd['corner'], size=[Wp, Hp], anchor=[Wd['left'], Wd['top']], files=files, ppm=PPM, tilt=TILT, why=WHY[pid],
               glows=[dict({k: v for k, v in g.items() if k != 'pts'}, at=px(g['pts'][0]), r_px=round(g['r_m'] * PPM, 1)) for g in K.glows],
               materials=K.matlog, parts=sorted(set(o.name.split('.')[0] for o in K.objs)), painted=shade)
    print('drawn', pid, Wp, Hp, flush=True)
    return rec


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'render'
    if cmd == 'render' and '--i-know-it-bakes-the-legs' not in sys.argv:
        sys.exit('BOWL TWO 12/15: the game\'s pictures come from tools/bohemia_bowl_two_the_freeway_stands_on_its_own_feet_12_15_26.py (this one bakes the legs in)')
    if cmd == 'render':
        want = [a for a in sys.argv[2:] if not a.startswith('--')] or list(BUILD)
        D = json.load(open(DATA)) if os.path.exists(DATA) else dict(version=1, pieces={})
        D.update(lane='BOWL ONE 12/15/26', rule='VAMILY rule 649(c), ask row 1186', draft=True,
                 note='The freeway at a freeway town\'s corners: each piece is laid at its corner of the glass (anchor = the glass corner in '
                      'the piece\'s pixels), at the town picture\'s own scale, on every town whose ground on the map touches a freeway; drawn '
                      'by slices/bohemia_freeway_corners.js. Made by tools/bohemia_bowl_one_the_freeway_corners_12_15_26.py.')
        for pid in want: D['pieces'][pid] = render(pid, '--quick' in sys.argv)
        json.dump(D, open(DATA, 'w'), separators=(',', ':'))
        print('wrote', DATA)
