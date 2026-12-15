#!/usr/bin/env python3
"""BOHEMIA -- BOWL TWO (12/15/26): THE FREEWAY STANDS ON ITS OWN FEET. Ask row 1195, a bug of VAMILY rule 649(c).

PAOLO 12/15 (his screen records/paolo_screens/PAOLO_THE_FREEWAY_LEG_ON_A_WALL_12_15_26.png, the Remnants' town screen's top-left
freeway corner from BOWL ONE's BUILD 12/15f): 'this looks decent just keep in mind that freeway leg doesnt look organic especially
when just slappen ontop of a buildings wall and shit not looking pysically possible pls'.

WHAT WAS WRONG: BOWL ONE baked four two-column bents INTO each corner picture at fixed places. The picture is laid on the glass's
corner, so wherever the glass sits on a town, the legs land on whatever the town has there: on the Remnants' screen upright one
stood on the barber's roof edge and wall.

WHAT THIS MAKES (the deck is kept; only its legs move):
  corner_<id>_deck_<day|night>.webp   the deck and everything on it (parapets, cars, the lamp, the gantry), no legs, no shade
  corner_<id>_shade_<day|night>.webp  the deck's shade on the ground, caught alone (the sun runs along the freeway's line, so the
                                      shade lies right under the deck)
  pier_<v>_<day|night>.webp           a hammerhead pier, three of them (tags and a tally; a tarp lean-to and a cart; a burned barrel
                                      and tyres), 12.6 m of column on a cracked footing pad with its broken corner and rebar, the
                                      ground round it dirty and cracked, its contact shadow caught on the ground. Lit as it stands:
                                      in the deck's shade (no sun reaches under a deck the sun runs along), by the sky and the bounce
The town screen (slices/bohemia_freeway_corners.js) lays the shade, then stands a pier wherever the deck needs one AND the ground is
open (out of every building, wall, roof, stall and prop the town picture holds, and off every shop's front), cuts each pier's column
at the deck's underside, then lays the deck over them. The deck's own line in the ground's metres is in freeway_corners.json
(geometry), so the screen knows where every foot would land.

REFERENCE CHECK (the 9/4 standing duty): the real I-15 and US-95 viaducts through Las Vegas: single-column hammerhead piers and
two-column bents 25 to 60 m apart, footings poured below grade with the pad's top showing, a column 2 to 3 m across under a 15 m
three-lane deck; people living under the viaducts (the tunnels and the camps under the Spaghetti Bowl are real: tarps lashed to the
piers, carts, a barrel fire). No reference game added.
REUSE CHECK: the deck, the cars, the lamp, the gantry, the camera, the stretch, the sun, the film, the night and the wear are BOWL
ONE's, NEON ONE's and the master rig's, imported untouched (tools/bohemia_bowl_one_the_freeway_corners_12_15_26.py); new here only
the split of the layers, the pier and its ground.
ANALOG HORROR: a tally of days scratched on a pier at the height a man can reach; the lean-to's cart still has someone's things in it.

Run (bpy 4.2 in a python3.11 venv: python3.11 -m venv v && v/bin/pip install bpy==4.2.0 numpy pillow):
    <venv>/bin/python tools/bohemia_bowl_two_the_freeway_stands_on_its_own_feet_12_15_26.py render [corner_tl corner_br piers] [--quick]
 -> slices/freeway_corners/*.webp, slices/freeway_corners/freeway_corners.json
"""
import os, sys, json, math

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'tools'))
import bohemia_bowl_one_the_freeway_corners_12_15_26 as B1

OUT = B1.OUT
DATA = B1.DATA
PPM = B1.PPM
TILT = B1.TILT
AX, NX, P = B1.AX, B1.NX, B1.P
ANG = math.atan2(AX[1], AX[0])
SQ = math.cos(math.radians(TILT))          # a metre across the ground (north) is 0.707 m on the glass; a metre up is one metre


# =================================================================================================================== THE DECKS, NO LEGS
def g_corner_tl():
    """BOWL ONE's top-left mainline, its numbers exactly: 10 m up, 15 m wide, coming down off the viaduct toward the left edge"""
    zt, w = 10.0, 15.0
    A = (14.4, -(zt - 1.7) / 0.707)
    p0 = P((A[0] - 60 * AX[0], A[1] - 60 * AX[1]), 0, w / 2)
    zf = lambda s: max(4.2, zt - max(0.0, 60.0 - s) * 0.14)
    return dict(p0=p0, w=w, s0=0, s1=120, girder=1.7, zf=zf)


def g_corner_br():
    zt, w = 9.0, 15.0
    B = (-14.4, -(zt + 0.85) / 0.707)
    c = (B[0] - NX[0] * w / 2, B[1] - NX[1] * w / 2)
    p0 = P(c, -50)
    return dict(p0=p0, w=w, s0=0, s1=111, girder=1.7, zf=lambda s: zt)


GEOM = {'corner_tl': g_corner_tl, 'corner_br': g_corner_br}


def build_deck(pid, K, C):
    """BOWL ONE's builder with its columns taken out (the deck, its cars, lamps and gantry are untouched)"""
    keep = B1.column
    B1.column = lambda *a, **k: None
    try: B1.BUILD[pid](K, C)
    finally: B1.column = keep


# =================================================================================================================== THE PIER
PIER_WIN = dict(left=180, top=640, w=360, h=760)     # the foot (the pier's own 0,0 on the ground) at px (230, 660) of its picture
COL = (1.8, 2.4, 12.6)                                # along the deck, across it, tall: a hammerhead's column under a 15 m deck
PAD = (3.0, 3.4, 0.3)


def pier_mats(K, C):
    C['pad'] = K.mat('footing_concrete', (0.36, 0.34, 0.31), rough=0.97)
    C['rebar'] = K.mat('rebar_rust', (0.16, 0.07, 0.035), rough=0.8, metal=0.3)
    C['rubble'] = K.mat('rubble_concrete', (0.33, 0.315, 0.29), rough=0.98)
    C['tarp'] = K.mat('tarp_blue_faded', (0.07, 0.085, 0.105), rough=0.88)
    C['tarp2'] = K.mat('tarp_brown', (0.16, 0.11, 0.07), rough=0.9)
    C['card'] = K.mat('cardboard_wet', (0.24, 0.17, 0.1), rough=0.95)
    C['barrel'] = K.mat('barrel_burnt', (0.07, 0.035, 0.02), rough=0.85, metal=0.4)
    C['ash'] = K.mat('ash_grey', (0.12, 0.115, 0.11), rough=1.0)
    C['cloth'] = K.mat('cloth_red_faded', (0.25, 0.05, 0.04), rough=0.95)
    return C


def at(u, v):
    """a point u metres along the deck's line and v across it (toward the north-west), from the foot"""
    return (AX[0] * u + NX[0] * v, AX[1] * u + NX[1] * v)


def b_pier(K, C, variant):
    import random
    rnd = random.Random(31 + variant * 7)
    rot = (0, 0, ANG)
    # the column, its edges chamfered, the cap's flare at its head is under the deck and never seen
    K.box('column', COL, (0, 0, COL[2] / 2), C['concrete'], rot=rot, bevel=0.14)
    # the footing's pad, its top showing through the ground, broken in three and a corner off, the rebar out of the break
    pa, pb, ph = PAD
    pieces = [(-pa / 4, -pb / 4, pa / 2 - 0.04, pb / 2 - 0.04, 0.0), (pa / 4, -pb / 4, pa / 2 - 0.04, pb / 2 - 0.04, 1.2),
              (0.0, pb / 4, pa - 0.04, pb / 2 - 0.05, -0.8)]
    for (u, v, a, b, tilt) in pieces:
        c = at(u, v)
        K.box('pad', (a, b, ph), (c[0], c[1], ph / 2 - 0.1 + rnd.uniform(-0.03, 0.04)), C['pad'],
              rot=(math.radians(tilt * 0.6), math.radians(tilt), ANG + math.radians(rnd.uniform(-1.2, 1.2))), bevel=0.04)
    # the corner off: a chunk lying beside it, rebar out of the break
    cc = at(-pa / 2 - 0.3, -pb / 2 + 0.3)
    K.box('rubble', (0.9, 0.7, 0.28), (cc[0], cc[1], 0.1), C['rubble'], rot=(0.3, 0.2, ANG + 0.6), bevel=0.05)
    for k in range(4):
        b0 = at(-pa / 2 + 0.15, -pb / 2 + 0.3 + k * 0.28)
        b1 = at(-pa / 2 - 0.25 - 0.15 * rnd.random(), -pb / 2 + 0.3 + k * 0.28 + rnd.uniform(-0.2, 0.2))
        K.tube('rebar', [(b0[0], b0[1], 0.16), ((b0[0] + b1[0]) / 2, (b0[1] + b1[1]) / 2, 0.24 + 0.1 * rnd.random()), (b1[0], b1[1], 0.08 + 0.2 * rnd.random())], 0.025, C['rebar'])
    # rubble and the stuff that collects at a pier's foot
    for k in range(14):
        a = rnd.uniform(0, 2 * math.pi); r = rnd.uniform(1.75, 2.35)
        c = (math.cos(a) * r, math.sin(a) * r * 0.9)
        sz = rnd.uniform(0.12, 0.38)
        K.box('rubble', (sz, sz * rnd.uniform(0.6, 1.1), sz * 0.6), (c[0], c[1], sz * 0.25), C['rubble'],
              rot=(rnd.uniform(-0.4, 0.4), rnd.uniform(-0.4, 0.4), rnd.uniform(0, 3)), bevel=0.02)
    # paint on it, on the two faces the town sees, as high as a man can reach; and a tally of days
    for face, nrm in ((0, (-1, 0)), (1, (0, -1))):
        for k in range(rnd.randint(2, 3)):
            hh = rnd.uniform(0.55, 2.2); ww = rnd.uniform(0.5, 1.4); th = rnd.uniform(0.22, 0.6)
            col = rnd.choice(['tag_red', 'tag_white', 'tag_teal', 'tag_black'])
            if face == 0:
                off = rnd.uniform(-COL[1] / 2 + ww / 2 + 0.1, COL[1] / 2 - ww / 2 - 0.1)
                c = at(-COL[0] / 2 - 0.012, off); K.box('tag', (0.02, ww, th), (c[0], c[1], hh), C[col], rot=rot, bevel=0)
            else:
                off = rnd.uniform(-COL[0] / 2 + min(ww, 1.5) / 2 + 0.05, COL[0] / 2 - min(ww, 1.5) / 2 - 0.05)
                ww = min(ww, 1.5); c = at(off, -COL[1] / 2 - 0.012); K.box('tag', (ww, 0.02, th), (c[0], c[1], hh), C[col], rot=rot, bevel=0)
    for k in range(9):   # the tally: four strokes and a bar, twice, and one more
        grp, i = divmod(k, 5)
        u = -0.55 + grp * 0.42 + i * 0.07
        c = at(u, -COL[1] / 2 - 0.014)
        if i < 4 or k == 8: K.box('tag', (0.025, 0.02, 0.36), (c[0], c[1], 1.62), C['tag_white'], rot=rot, bevel=0)
        else:
            c = at(-0.55 + grp * 0.42 + 0.1, -COL[1] / 2 - 0.016)
            K.box('tag', (0.36, 0.02, 0.025), (c[0], c[1], 1.62), C['tag_white'], rot=(0, math.radians(-35), ANG), bevel=0)
    if variant == 1:
        # a tarp lean-to lashed to the column on the town's side, a mattress under it, a cart with somebody's things
        v0, v1 = -COL[1] / 2, -COL[1] / 2 - 1.7
        tw = 2.0
        A0 = at(-tw / 2, v0); A1 = at(tw / 2, v0); B0 = at(-tw / 2 - 0.2, v1); B1_ = at(tw / 2 + 0.15, v1)
        me = K.bpy.data.meshes.new('tarp')
        me.from_pydata([(A0[0], A0[1], 2.05), (A1[0], A1[1], 2.15), (B1_[0], B1_[1], 0.55), (B0[0], B0[1], 0.5),
                        ((A0[0] + B0[0]) / 2, (A0[1] + B0[1]) / 2, 1.18), ((A1[0] + B1_[0]) / 2, (A1[1] + B1_[1]) / 2, 1.22)], [],
                       [(0, 1, 5, 4), (4, 5, 2, 3)])
        me.update(); o = K._obj('tarp', me, C['tarp'], (0, 0, 0))
        so = o.modifiers.new('sol', 'SOLIDIFY'); so.thickness = 0.03
        for e in (B0, B1_):
            K.cyl('pole', 0.035, 0.6, (e[0], e[1], 0.28), C['wood'], n=6)
        m = at(0.1, -COL[1] / 2 - 0.85)
        K.box('mattress', (1.7, 0.8, 0.16), (m[0], m[1], 0.08), C['card'], rot=(0, 0, ANG + 0.08), bevel=0.03)
        K.box('blanket', (1.2, 0.95, 0.07), (m[0] + 0.2, m[1] - 0.05, 0.19), C['cloth'], rot=(0.05, 0, ANG + 0.2), bevel=0.02)
        ct = at(tw / 2 + 0.45, -COL[1] / 2 - 1.1)
        K.box('cart_basket', (0.95, 0.55, 0.5), (ct[0], ct[1], 0.75), C['steel'], rot=(0, 0, ANG + 0.5), bevel=0.02)
        K.box('cart_load', (0.8, 0.45, 0.32), (ct[0], ct[1], 1.0), C['tarp2'], rot=(0, 0.1, ANG + 0.45), bevel=0.05)
        for dx, dy in ((-0.4, -0.22), (0.4, -0.22), (-0.4, 0.22), (0.4, 0.22)):
            q = (ct[0] + math.cos(ANG + 0.5) * dx - math.sin(ANG + 0.5) * dy, ct[1] + math.sin(ANG + 0.5) * dx + math.cos(ANG + 0.5) * dy)
            K.cyl('cart_leg', 0.02, 0.5, (q[0], q[1], 0.25), C['steel'], n=5)
    elif variant == 2:
        # a burned barrel on the town's side, the ash round it, a stack of tyres against the column
        bb = at(-COL[0] / 2 - 0.55, -COL[1] / 2 - 0.9)
        K.cyl('barrel', 0.3, 0.9, (bb[0], bb[1], 0.45), C['barrel'], n=14)
        K.cyl('ash', 0.6, 0.02, (bb[0], bb[1], 0.01), C['ash'], n=12)
        tc = at(COL[0] / 2 + 0.55, -COL[1] / 2 - 0.3)
        for k in range(3):
            K.cyl('tyre', 0.36, 0.24, (tc[0] + 0.03 * k, tc[1], 0.12 + 0.25 * k), C['black'], n=14, r2=0.36)
    else:
        # a mattress against the column, stood on end, and a crate
        m = at(0.2, -COL[1] / 2 - 0.15)
        K.box('mattress', (1.8, 0.16, 1.0), (m[0], m[1], 0.5), C['card'], rot=(math.radians(8), 0, ANG), bevel=0.03)
        cr = at(1.25, -COL[1] / 2 - 0.75)
        K.box('crate', (0.6, 0.5, 0.45), (cr[0], cr[1], 0.225), C['wood'], rot=(0, 0, ANG + 0.3), bevel=0.02)
    K.catcher('floor', -4.5, 4.5, -4.5, 4.5)


PIERS = 3
GROUND_R = 2.5     # metres: the dirt and the cracks round a foot reach no further


# =================================================================================================================== THE GROUND AT ITS FOOT
def ground(seed, W, H, left, top):
    """the ground round a pier's foot, as RGBA over the town: grime soaked in near the pad, fading out ragged; cracks run out
    from the pad's corners; an oil stain. Worked in the ground's own metres and laid through the camera (a metre north is 0.707)"""
    import numpy as np
    rnd = np.random.RandomState(seed)
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    gx = (xx - left) / PPM; gy = (top - yy) / (SQ * PPM)       # the ground's metres (east, north) under each pixel
    u = gx * AX[0] + gy * AX[1]; v = gx * NX[0] + gy * NX[1]     # along and across the deck
    ang = np.arctan2(v, u); r = np.hypot(u, v)
    # a ragged edge: a few harmonics of the angle
    edge = 2.45 + sum(rnd.uniform(0.06, 0.18) * np.sin(k * ang + rnd.uniform(0, 6.28)) for k in (2, 3, 5, 7))
    box = np.maximum(np.abs(u) / (PAD[0] / 2 + 0.35), np.abs(v) / (PAD[1] / 2 + 0.35))
    soak = np.clip(1.0 - (r - 1.7) / np.maximum(0.3, edge - 1.7), 0, 1) ** 1.6
    soak = np.maximum(soak, np.clip(1.25 - box, 0, 1) * 1.4)
    # grain: the soak is never even
    def noise(scale):
        n = rnd.rand(int(H / scale) + 2, int(W / scale) + 2).astype(np.float32)
        from PIL import Image
        return np.asarray(Image.fromarray((n * 255).astype('uint8')).resize((W, H), Image.BILINEAR), dtype=np.float32) / 255.0
    g = 0.55 * noise(14) + 0.3 * noise(5) + 0.15 * noise(2)
    a = np.clip(soak * (0.35 + 0.5 * g), 0, 0.62)
    rgb = np.zeros((H, W, 3), np.float32); rgb[..., 0] = 0.12; rgb[..., 1] = 0.095; rgb[..., 2] = 0.075
    # an oil stain, darker and cooler
    ou, ov = rnd.uniform(-1.7, -1.1), rnd.uniform(-1.8, -1.2)
    oil = np.clip(1.0 - np.hypot((u - ou) / 0.7, (v - ov) / 0.5), 0, 1) ** 0.8 * (0.5 + 0.5 * g)
    a = np.maximum(a, oil * 0.55); rgb = rgb * (1 - oil[..., None] * 0.5) + oil[..., None] * np.array([0.03, 0.03, 0.035], np.float32) * 0.5
    # cracks from the pad's corners and edges out into the ground, a random walk, 1 to 2 px, dark
    crack = np.zeros((H, W), np.float32)
    starts = [(PAD[0] / 2, PAD[1] / 2), (-PAD[0] / 2, PAD[1] / 2), (PAD[0] / 2, -PAD[1] / 2), (-PAD[0] / 2, -PAD[1] / 2), (0, -PAD[1] / 2), (PAD[0] / 2, 0)]
    for (cu, cv) in starts:
        for branch in range(rnd.randint(1, 2)):
            pu, pv = cu, cv; th = math.atan2(cv, cu) + rnd.uniform(-0.6, 0.6); L = rnd.uniform(0.5, 1.05)
            steps = int(L / 0.06)
            for k in range(steps):
                th += rnd.uniform(-0.35, 0.35); pu += math.cos(th) * 0.06; pv += math.sin(th) * 0.06
                ex = pu * AX[0] + pv * NX[0]; ey = pu * AX[1] + pv * NX[1]
                px = int(round(left + ex * PPM)); py = int(round(top - ey * SQ * PPM))
                wdt = 1 if k > steps * 0.6 else 2
                if 0 <= px < W - 2 and 0 <= py < H - 2:
                    crack[py:py + wdt, px:px + wdt] = np.maximum(crack[py:py + wdt, px:px + wdt], 1.0 - k / float(steps) * 0.55)
    a = np.maximum(a, crack * 0.75); rgb = rgb * (1 - crack[..., None] * 0.6)
    a = a * np.clip((GROUND_R - r) / 0.45, 0, 1)   # nothing past the dirt's reach
    out = np.zeros((H, W, 4), np.float32); out[..., :3] = rgb; out[..., 3] = a
    return out


def over(top, bot):
    """a over b, straight alpha, float 0..1"""
    import numpy as np
    ta = top[..., 3:4]; ba = bot[..., 3:4]
    oa = ta + ba * (1 - ta)
    rgb = (top[..., :3] * ta + bot[..., :3] * ba * (1 - ta)) / np.maximum(oa, 1e-6)
    return np.concatenate([rgb, oa], -1)


# =================================================================================================================== THE RENDER
def render(pid, quick=False, variant=0):
    import bpy, mathutils
    import bohemia_direction_master_rig as RIG
    from bohemia_neon_one_the_towns_get_a_little_cyberpunk_12_15_26 import Kit
    import numpy as np
    from PIL import Image
    is_pier = pid == 'pier'
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    t = math.radians(TILT); zs = 1.0 / math.cos(t)
    root = bpy.data.objects.new('stretch', None); sc.collection.objects.link(root); root.scale = (1, 1, zs)
    K = Kit(bpy, root, zs); C = B1.materials(K)
    if is_pier:
        pier_mats(K, C); b_pier(K, C, variant)
    else:
        build_deck(pid, K, C)
    bpy.context.view_layer.update()
    lit = set(e[0].name for e in K.emit)
    plain = [o for o in K.objs if o.type == 'MESH' and not any(m.name in lit or m.name.startswith(('screen_glass', 'lane_paint', 'asphalt', 'tag', 'tarp')) for m in o.data.materials)]
    RIG.source_pass(plain, float(RIG.G['wear']), 1.0, 5 + variant)
    sun = RIG.light_and_film(sc, dict(sun_rot=list(RIG.G['sun_rot_deg'])))
    fd = bpy.data.lights.new('sky_under', 'SUN'); fd.energy = float(RIG.G['sun_energy']) * 0.28; fd.use_shadow = False; fd.color = (0.8, 0.84, 0.95)
    fo = bpy.data.objects.new('sky_under', fd); sc.collection.objects.link(fo); fo.rotation_euler = (math.radians(60), 0, math.radians(180))
    if is_pier:   # under the deck: the sun runs along the freeway's line and never reaches a pier; the sky and the bounce do
        sun.data.energy = 0.0
    sc.render.film_transparent = True
    bpy.context.view_layer.update()
    up = mathutils.Vector((0, math.cos(t), math.sin(t)))
    M = root.matrix_world
    Wd = PIER_WIN if is_pier else B1.WINDOW[pid]
    x_left, v_top = -Wd['left'] / PPM, Wd['top'] / PPM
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
    tmp = os.environ.get('BOWL_TMP') or '/tmp/bowl_two'; os.makedirs(tmp, exist_ok=True)
    bg = sc.world.node_tree.nodes['Background']
    day = (sun.data.energy, tuple(sun.data.color), tuple(bg.inputs[0].default_value), bg.inputs[1].default_value)
    files, painted = {}, {}
    name = ('pier_%d' % variant) if is_pier else pid

    def shoot(tag, catcher_on):
        for o in K.catch: o.hide_render = not catcher_on
        fn = os.path.join(tmp, '%s_%s.png' % (name, tag)); sc.render.filepath = fn
        bpy.ops.render.render(write_still=True)
        return np.asarray(Image.open(fn).convert('RGBA'), dtype=np.float32) / 255.0

    def save(a, fn):
        b = (np.clip(a, 0, 1) * 255 + 0.5).astype('uint8'); b[..., 3] = np.where(b[..., 3] < 6, 0, b[..., 3])
        Image.fromarray(b).save(os.path.join(OUT, fn), 'WEBP', quality=86, alpha_quality=90, method=6)
        return fn

    for when in ('day', 'night'):
        lights = []
        if when == 'night':
            sun.data.energy = day[0] * 0.045 * (0.0 if is_pier else 1.0); sun.data.color = (0.55, 0.66, 1.0); fd.energy = day[0] * 0.28 * 0.06 if not is_pier else float(RIG.G['sun_energy']) * 0.28 * 0.06
            c = day[2]; bg.inputs[0].default_value = (c[0] * 0.45, c[1] * 0.55, c[2] * 1.0, 1); bg.inputs[1].default_value = day[3] * 0.08
            for m, d0, n0 in K.emit: m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = n0
            for g in K.glows:
                L_ = bpy.data.lights.new('own', 'SPOT'); L_.color = [x / 255.0 for x in g['rgb']]; L_.energy = 900.0; L_.spot_size = math.radians(110); L_.shadow_soft_size = 0.3
                o = bpy.data.objects.new('own', L_); sc.collection.objects.link(o)
                p = g['pts'][0]; o.location = M @ mathutils.Vector(p); o.rotation_euler = (0, 0, 0); lights.append(o)
        full = shoot(when + '_full', True)
        if is_pier:
            # the pier alone, then its contact shadow alone (kept to the dirt round its foot: the sky's shade of a tall column
            # spreads faint and wide, and anything this draws lands on the town)
            obj = shoot(when + '_obj', False)
            yy, xx = np.mgrid[0:Hp, 0:Wp].astype(np.float32)
            rr = np.hypot((xx - Wd['left']) / PPM, (Wd['top'] - yy) / (SQ * PPM))
            keep = np.clip((GROUND_R - rr) / 0.6, 0, 1)
            sh = full.copy(); sh[..., 3] = full[..., 3] * np.clip(1.0 - obj[..., 3] * 1.6, 0, 1) * keep
            gr = ground(101 + variant, Wp, Hp, Wd['left'], Wd['top'])
            if when == 'night': gr[..., :3] *= 0.5
            a = over(obj, over(sh, gr))
            files[when] = save(a, '%s_%s.webp' % (name, when)); painted[when] = int((a[..., 3] > 0.04).sum())
        else:
            obj = shoot(when + '_obj', False)
            oa = obj[..., 3:4]
            shade = full.copy(); shade[..., 3:4] = full[..., 3:4] * np.clip(1.0 - oa * 1.6, 0, 1)
            files[when] = dict(deck=save(obj, '%s_deck_%s.webp' % (name, when)), shade=save(shade, '%s_shade_%s.webp' % (name, when)))
            painted[when] = int((obj[..., 3] > 0.04).sum())
        for o in lights: bpy.data.objects.remove(o, do_unlink=True)
        if when == 'night':
            sun.data.energy, sun.data.color = day[0], day[1]; bg.inputs[0].default_value = day[2]; bg.inputs[1].default_value = day[3]; fd.energy = float(RIG.G['sun_energy']) * 0.28
            for m, d0, n0 in K.emit: m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = d0
    print('drawn', name, Wp, Hp, flush=True)
    if is_pier:
        # what of it stands on the ground: every painted pixel below 3.2 m of column, the column's own edges, the foot box
        # the ground it covers: the dirt's reach round the foot, and whatever of it stands on the ground (its lowest 0.6 m: the pad,
        # the rubble, the lean-to's foot, the cart, the barrel)
        im = np.asarray(Image.open(os.path.join(OUT, files['day'])).convert('RGBA'))
        ob = np.asarray(Image.open(os.path.join(tmp, '%s_day_obj.png' % name)).convert('RGBA'))
        cut = int(Wd['top'] - 0.6 * PPM)
        ys, xs = np.nonzero(ob[cut:, :, 3] > 40); ys = ys + cut
        gx0, gx1 = -GROUND_R * PPM, GROUND_R * PPM; gy0, gy1 = -GROUND_R * SQ * PPM, GROUND_R * SQ * PPM
        foot_box = [int(min(gx0, xs.min() - Wd['left'])), int(min(gy0, ys.min() - Wd['top'])), int(max(gx1, xs.max() + 1 - Wd['left'])), int(max(gy1, ys.max() + 1 - Wd['top']))]
        al = im[..., 3] > 24
        stray = int(al.sum() - al[Wd['top'] + foot_box[1]:Wd['top'] + foot_box[3], Wd['left'] + foot_box[0]:Wd['left'] + foot_box[2]].sum() - (ob[:Wd['top'] + foot_box[1], :, 3] > 24).sum())
        hi = im[int(Wd['top'] - 8 * PPM), :, 3] > 60   # a row of bare column, 8 m up
        cx = np.nonzero(hi)[0]
        return dict(variant=variant, size=[Wp, Hp], foot=[Wd['left'], Wd['top']], files=files, foot_box=foot_box,
                    column_px=[int(cx.min()) - Wd['left'], int(cx.max()) + 1 - Wd['left']], tall_m=COL[2], painted=painted, stray_px=stray,
                    parts=sorted(set(o.name.split('.')[0] for o in K.objs)))
    G = GEOM[pid]()
    zu = [round(G['zf'](s) - G['girder'], 3) for s in range(G['s0'], G['s1'] + 1)]
    rec = dict(id=pid, corner=Wd['corner'], size=[Wp, Hp], anchor=[Wd['left'], Wd['top']], files=files, ppm=PPM, tilt=TILT, why=B1.WHY[pid].replace(' on its columns', ''),
               glows=[dict({k: v for k, v in g.items() if k != 'pts'}, at=px(g['pts'][0]), r_px=round(g['r_m'] * PPM, 1)) for g in K.glows],
               geometry=dict(x_left=round(x_left, 4), v_top=round(v_top, 4), p0=[round(G['p0'][0], 4), round(G['p0'][1], 4)], ax=list(AX), nx=list(NX),
                             w=G['w'], s0=G['s0'], s1=G['s1'], z_under=zu, sq=SQ),
               materials=K.matlog, parts=sorted(set(o.name.split('.')[0] for o in K.objs)), painted=painted, legs='none: the town stands its piers on open ground')
    return rec


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'render'
    if cmd == 'render':
        want = [a for a in sys.argv[2:] if not a.startswith('--')] or ['corner_tl', 'corner_br', 'piers']
        D = json.load(open(DATA)) if os.path.exists(DATA) else dict(pieces={})
        D.update(version=2, lane='BOWL TWO 12/15/26 (BOWL ONE 12/15/26 before it)', rule='VAMILY rule 649(c), ask rows 1186 and 1195', draft=True,
                 note='The freeway at a freeway town\'s corners: each deck is laid at its corner of the glass (anchor = the glass corner in the '
                      'piece\'s pixels), at the town picture\'s own scale, on every town whose ground on the map touches a freeway. Its legs are not '
                      'in its picture: the town screen stands a pier (piers.variants) wherever the deck needs one and the ground is open, from the '
                      'deck\'s line in metres (geometry). Drawn by slices/bohemia_freeway_corners.js. Made by '
                      'tools/bohemia_bowl_two_the_freeway_stands_on_its_own_feet_12_15_26.py.')
        quick = '--quick' in sys.argv
        for pid in want:
            if pid == 'piers':
                D['piers'] = dict(ppm=PPM, span_m=[16, 34, 46], variants=[render('pier', quick, v) for v in range(PIERS)],
                                  why='A hammerhead pier on its cracked footing, the ground dirty round it; stood by the town where the ground is open.')
            else:
                D['pieces'][pid] = render(pid, quick)
        json.dump(D, open(DATA, 'w'), separators=(',', ':'))
        print('wrote', DATA)
