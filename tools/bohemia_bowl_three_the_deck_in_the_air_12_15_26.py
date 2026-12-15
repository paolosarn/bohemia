#!/usr/bin/env python3
"""BOHEMIA -- BOWL THREE (12/15/26): THE DECK IN THE AIR. Ask row 1210, a bug of VAMILY rule 649(c).

PAOLO 12/15 (his screen records/paolo_screens/PAOLO_THE_STALL_ON_TOP_OF_THE_FREEWAY_12_15_26.png, the Church town's settlement screen,
the freeway deck across the top-left corner with the bar stall, its bartender, bottles, string lights and stools drawn ON TOP of it):
'look at this fucking ai slop man cmon'. Earlier, of the deck itself: 'this looks decent'.

WHAT WAS WRONG WITH THE DECK'S OWN PICTURE (measured on BOWL TWO's renders, records/BOHEMIA_BOWL_THREE_THE_DECK_IN_THE_AIR_12_15_26.md s0):
the deck was one solid block of concrete 1.7 m deep (BOWL ONE's 'girder' ribbon), so its edge was one flat grey face, the same grey as
the barrier above it, with nothing under it: from the town's camera it read as a band painted on the ground, not a road in the air.

WHAT THIS MAKES (the deck's top is BOWL ONE's, untouched: its asphalt, lanes, barriers, cars, lamp and gantry):
  the slab, 0.5 m, and its cast edge (the fascia) proud of it and a shade lighter, hanging 0.28 m below the slab (the drip edge);
  under the slab five precast I-girders 1.2 m deep (a web and a bottom flange each), the outer ones 1.7 m in from the edge, so from the
  town's camera the edge reads as a lit lip, then the dark recess under the overhang, then the near girder in its own shade, then air;
  the underside's depth is the same 1.7 m as before (freeway_corners.json z_under unchanged, so every pier still meets it);
  the water's marks: dark streaks down the fascia and the barrier's face from the drains every few metres, rust under a scupper pipe,
  one spalled patch with its rebar out; a stained bedsheet tied to the barrier [analog horror: somebody hung it there to be read from
  the town, and whatever was painted on it has washed to a shape].
Rendered through BOWL TWO's render (the towns' camera, the master rig's sun, film and wear, the shade split from the deck), so the
deck's and shade's files and freeway_corners.json keep their names.

REFERENCE CHECK (the 9/4 standing duty): the I-15 and US-95 viaducts through Las Vegas are precast I-girder and box decks on hammerhead
piers and bents, a cast fascia with a drip edge, water and rust streaks under every drain (NDOT bridge inspection photos are mostly
these stains); no reference game added.
REUSE CHECK: tools/bohemia_bowl_one_the_freeway_corners_12_15_26.py's deck (asphalt, barriers, paint) and pieces, BOWL TWO's render,
imported untouched; new here only what hangs under and down the deck's edge.

Run (bpy 4.2 in a python3.11 venv: python3.11 -m venv v && v/bin/pip install bpy==4.2.0 numpy pillow):
    <venv>/bin/python tools/bohemia_bowl_three_the_deck_in_the_air_12_15_26.py render [corner_tl corner_br] [--quick] [--out <dir>]
 -> slices/freeway_corners/corner_<id>_deck_<day|night>.webp, corner_<id>_shade_<day|night>.webp, freeway_corners.json
"""
import os, sys, json, math, random

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'tools'))
import bohemia_bowl_one_the_freeway_corners_12_15_26 as B1
import bohemia_bowl_two_the_freeway_stands_on_its_own_feet_12_15_26 as B2

AX, NX, P, ANG = B1.AX, B1.NX, B1.P, B2.ANG
SLAB = 0.45         # the slab under the asphalt
LIP = (0.24, 0.52)  # the cast fascia: thick, deep (a drip edge just under the slab)
GIRDERS = (-6.85, -3.42, 0.0, 3.42, 6.85)   # the I-girders across the deck (m from its middle; the outer ones' flanges 0.2 m in from the
                    # edge: from the town's camera (a 45 degree look through the towns' 1/cos stretch) only a girder within ~0.5 m of the
                    # edge shows under it; any further in and the slab hides it to its foot, measured on the first trial render)
ORIG_DECK = B1.deck


def pts_at(pts, dz=0.0):
    return [(x, y, z + dz) for x, y, z in pts]


def deck3(K, C, pts, w, girder=1.7, lanes=3, broken=None, seed=1):
    """BOWL ONE's deck with its solid block replaced by a slab on girders, and the water's marks down its edge"""
    rnd = random.Random(seed * 13 + 5)
    ORIG_DECK(K, C, pts, w, girder=SLAB, lanes=lanes, broken=broken, seed=seed)   # the slab, asphalt, barriers, paint
    for side in (-1, 1):   # the cast edge, proud of the slab and lighter, hanging below it (the drip edge)
        B1.ribbon(K, 'fascia', pts, LIP[0], LIP[1], C['fascia'], off=side * (w / 2 - LIP[0] / 2 + 0.07))
    gd = girder - SLAB
    for off in GIRDERS:   # precast I-girders: a web and a bottom flange
        B1.ribbon(K, 'girder_web', pts_at(pts, -SLAB), 0.32, gd - 0.22, C['girder'], off=off)
        B1.ribbon(K, 'girder_flange', pts_at(pts, -girder + 0.24), 0.9, 0.24, C['girder'], off=off)
        B1.ribbon(K, 'girder_flange', pts_at(pts, -SLAB), 0.75, 0.14, C['girder'], off=off)
    # the drains: a scupper pipe out under the slab every few metres on the side the town sees, its rust streak down the girder
    L = len(pts)
    def at_s(i, n, dz=0.0):
        x, y, z = pts[i]; return (x + NX[0] * n, y + NX[1] * n, z + dz)
    face = -(w / 2 + 0.075)
    i = rnd.randint(1, 3)
    while i < L - 1:
        x, y, z = at_s(i, -(w / 2 - 0.35))
        K.cyl('scupper', 0.09, 0.6, (x, y, z - SLAB - 0.25), C['steeld'], n=8)
        g = at_s(i, -(GIRDERS[-1] + 0.46))
        K.box('stain', (rnd.uniform(0.25, 0.6), 0.02, 1.05), (g[0], g[1], z - SLAB - 0.6), C['stain_rust'], rot=(0, 0, ANG), bevel=0)
        i += rnd.randint(3, 6)
    # one spalled patch on the fascia, its rebar out
    k = max(2, min(L - 3, int(L * rnd.uniform(0.35, 0.6))))
    x, y, z = at_s(k, face - 0.01)
    K.box('spall', (1.1, 0.03, 0.42), (x, y, z - 0.42), C['spall'], rot=(0, 0, ANG), bevel=0)
    for j in range(4):
        q = (x + AX[0] * (-0.4 + j * 0.26), y + AX[1] * (-0.4 + j * 0.26))
        K.tube('rebar', [(q[0], q[1], z - 0.3), (q[0] - NX[0] * 0.12, q[1] - NX[1] * 0.12, z - 0.48 - 0.1 * rnd.random())], 0.022, C['rebar'])
    # a bedsheet tied to the barrier, hanging down the fascia: whatever was painted on it has washed to a shape
    k = max(2, min(L - 3, int(L * rnd.uniform(0.62, 0.8))))
    x, y, z = at_s(k, face - 0.05)
    sw, sh = 2.2, 1.6
    a0 = (x - AX[0] * sw / 2, y - AX[1] * sw / 2); a1 = (x + AX[0] * sw / 2, y + AX[1] * sw / 2)
    me = K.bpy.data.meshes.new('sheet')
    zt = z + 0.8
    vs = [(a0[0], a0[1], zt), (a1[0], a1[1], zt - 0.05), (a1[0] - NX[0] * 0.08, a1[1] - NX[1] * 0.08, zt - sh + 0.2), (x - NX[0] * 0.12, y - NX[1] * 0.12, zt - sh), (a0[0] - NX[0] * 0.06, a0[1] - NX[1] * 0.06, zt - sh + 0.12)]
    me.from_pydata(vs, [], [(0, 1, 2, 3, 4)]); me.update()
    o = K._obj('sheet', me, C['sheet'], (0, 0, 0)); so = o.modifiers.new('sol', 'SOLIDIFY'); so.thickness = 0.02
    K.box('sheet_mark', (0.9, 0.025, 0.5), (x - NX[0] * 0.14, y - NX[1] * 0.14, zt - 0.75), C['stain_rust'], rot=(0.08, 0, ANG + 0.03), bevel=0)


def streaked(K, m, dark, scale=(9.0, 9.0, 0.55), amt=0.75, seed=0.0):
    """water run down concrete: a noise stretched tall (in the object's own metres, before the camera's stretch), darkening the base
    colour in long streaks, heavier toward the bottom of each face (where the water stops and the dirt stays)"""
    nt = m.node_tree; N = nt.nodes; Lk = nt.links
    b = N['Principled BSDF']; base = tuple(b.inputs['Base Color'].default_value)
    tc = N.new('ShaderNodeTexCoord'); mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = scale
    mp.inputs['Location'].default_value = (seed, seed * 0.7, 0.0)
    nz = N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 1.0; nz.inputs['Detail'].default_value = 6.0
    if 'Roughness' in nz.inputs: nz.inputs['Roughness'].default_value = 0.62
    cr = N.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].position = 0.42; cr.color_ramp.elements[0].color = (1, 1, 1, 1)
    cr.color_ramp.elements[1].position = 0.68; cr.color_ramp.elements[1].color = (0, 0, 0, 1)
    mix = N.new('ShaderNodeMix'); mix.data_type = 'RGBA'; mix.inputs['Factor'].default_value = 1.0
    Lk.new(tc.outputs['Object'], mp.inputs['Vector']); Lk.new(mp.outputs['Vector'], nz.inputs['Vector']); Lk.new(nz.outputs['Fac'], cr.inputs['Fac'])
    mul = N.new('ShaderNodeMath'); mul.operation = 'MULTIPLY'; mul.inputs[1].default_value = amt
    inv = N.new('ShaderNodeMath'); inv.operation = 'SUBTRACT'; inv.inputs[0].default_value = 1.0
    Lk.new(cr.outputs['Color'], inv.inputs[1]); Lk.new(inv.outputs['Value'], mul.inputs[0])
    Lk.new(mul.outputs['Value'], mix.inputs['Factor'])
    mix.inputs['A'].default_value = base; mix.inputs['B'].default_value = tuple(dark) + (1,)
    Lk.new(mix.outputs['Result'], b.inputs['Base Color'])
    return m


def mats3(K):
    C = ORIG_MATS(K)
    C['fascia'] = streaked(K, K.mat('fascia_concrete', (0.43, 0.41, 0.38), rough=0.93), (0.09, 0.08, 0.07), amt=0.8, seed=1.3)
    C['girder'] = streaked(K, K.mat('girder_concrete', (0.3, 0.29, 0.27), rough=0.96), (0.07, 0.065, 0.06), amt=0.7, seed=4.1)
    streaked(K, C['jersey'], (0.1, 0.09, 0.08), scale=(7.0, 7.0, 0.9), amt=0.55, seed=2.2)
    C['stain_dark'] = K.mat('water_stain', (0.075, 0.07, 0.065), rough=0.98)
    C['stain_rust'] = K.mat('rust_stain', (0.19, 0.085, 0.04), rough=0.95)
    C['spall'] = K.mat('spalled_concrete', (0.11, 0.1, 0.09), rough=1.0)
    C['rebar'] = K.mat('rebar_rust', (0.16, 0.07, 0.035), rough=0.8, metal=0.3)
    C['sheet'] = K.mat('bedsheet_grey', (0.42, 0.4, 0.36), rough=0.97)
    return C


ORIG_MATS = B1.materials


# =================================================================================================================== THE C-BENT
# BOWL THREE: WHERE THE GROUND UNDER THE DECK IS BUILDINGS, THE LEG STANDS BESIDE IT. Measured on the Church town upright (s0 of the
# record): every place under the deck's near edge where a hammerhead's column would show stood on the back row of buildings, and the
# street the deck crosses lies past the glass's left edge, so the deck crossed the whole glass on no leg he could see. Real viaducts step
# over what they cannot stand on with an outrigger (a C-bent): the column on open ground beside the deck, its cap beam reaching across
# under the girders. Here: a 1.8 m square column 3.5 m outside the deck's near edge (n = -11 from its middle), a cap 2 m along the deck
# and 1.5 m deep running 5.5 m from the column's far face to 1.5 m under the deck. Two pictures, the column (its foot, its ground, cut
# at the cap's underside by the town screen) and the cap alone (laid at the deck's underside by the town screen, whatever its height),
# because the deck's underside runs from 2.5 to 8.3 m along the top-left piece. In the sun: it stands outside the deck's shade.
BENT_N = [-11.0, -13.5]        # 3.5 or 6 m outside the deck's near edge (the town screen takes whichever stands clear)
CAP = (2.0, 9.5, 1.5)          # along, across (from 0.9 m past the column's outer face to under the deck; what runs under the girders the deck hides), deep
BPAD = (2.4, 2.4, 0.3)         # its footing's pad, and its dirt kept to 1.6 m (a plaza is crowded: the barrels and the benches stand close)
CAP_TOP = 10.0                 # the cap's top in its own picture (the screen moves it to the deck's underside)
BENT_WIN = dict(left=520, top=700, w=680, h=820)


def b_bent(K, C, part, variant):
    rnd = random.Random(71 + variant)
    rot = (0, 0, ANG)
    at = B2.at
    if part == 'cap':
        c = at(0, CAP[1] / 2 - 0.9)
        K.box('cap', CAP, (c[0], c[1], CAP_TOP - CAP[2] / 2), C['girder'], rot=rot, bevel=0.1)
        return
    col = (1.8, 1.8, 12.6)
    K.box('column', col, (0, 0, col[2] / 2), C['girder'], rot=rot, bevel=0.12)
    pa, pb, ph = BPAD
    for (u, v, a, b, tilt) in [(-pa / 4, 0, pa / 2 - 0.04, pb - 0.05, 0.0), (pa / 4, 0, pa / 2 - 0.04, pb - 0.05, 1.0)]:
        cc = at(u, v)
        K.box('pad', (a, b, ph), (cc[0], cc[1], ph / 2 - 0.1), C['pad'], rot=(0, math.radians(tilt), ANG), bevel=0.04)
    for face, nrm in ((0, (-1, 0)), (1, (0, -1))):   # paint as high as a man can reach
        for k in range(rnd.randint(2, 3)):
            hh = rnd.uniform(0.55, 2.2); ww = rnd.uniform(0.4, 1.2); th = rnd.uniform(0.2, 0.5)
            colr = rnd.choice(['tag_red', 'tag_white', 'tag_teal'])
            ww = min(ww, 0.9); th = min(th, 0.35)
            if face == 0:
                cc = at(-col[0] / 2 - 0.012, rnd.uniform(-0.3, 0.3)); K.box('tag', (0.02, ww, th), (cc[0], cc[1], hh), C[colr], rot=rot, bevel=0)
            else:
                cc = at(rnd.uniform(-0.3, 0.3), -col[1] / 2 - 0.012); K.box('tag', (ww, 0.02, th), (cc[0], cc[1], hh), C[colr], rot=rot, bevel=0)
    # a handprint's height of soot where a fire was kept against it [analog horror: somebody lived against this leg]
    cc = at(0.2, -col[1] / 2 - 0.016)
    K.box('soot', (1.0, 0.02, 1.6), (cc[0], cc[1], 0.85), C['ash'], rot=rot, bevel=0)
    for k in range(10):
        a = rnd.uniform(0, 2 * math.pi); r = rnd.uniform(1.25, 1.55)
        sz = rnd.uniform(0.1, 0.26)
        K.box('rubble', (sz, sz * 0.8, sz * 0.6), (math.cos(a) * r, math.sin(a) * r * 0.9, sz * 0.25), C['rubble'], rot=(0.2, 0.1, rnd.uniform(0, 3)), bevel=0.02)
    if variant == 1:   # a shopping cart chained to it
        ct = at(0.6, -col[1] / 2 - 0.7)
        K.box('cart_basket', (0.95, 0.55, 0.5), (ct[0], ct[1], 0.75), C['steel'], rot=(0, 0, ANG + 0.3), bevel=0.02)
        for dx, dy in ((-0.4, -0.22), (0.4, -0.22), (-0.4, 0.22), (0.4, 0.22)):
            q = (ct[0] + math.cos(ANG + 0.3) * dx - math.sin(ANG + 0.3) * dy, ct[1] + math.sin(ANG + 0.3) * dx + math.cos(ANG + 0.3) * dy)
            K.cyl('cart_leg', 0.02, 0.5, (q[0], q[1], 0.25), C['steel'], n=5)
    K.catcher('floor', -4.5, 4.5, -4.5, 4.5)


def render_bent(part, variant=0, quick=False):
    import bpy, mathutils
    import bohemia_direction_master_rig as RIG
    from bohemia_neon_one_the_towns_get_a_little_cyberpunk_12_15_26 import Kit
    import numpy as np
    from PIL import Image
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    t = math.radians(B2.TILT); zs = 1.0 / math.cos(t)
    root = bpy.data.objects.new('stretch', None); sc.collection.objects.link(root); root.scale = (1, 1, zs)
    K = Kit(bpy, root, zs); C = B1.materials(K); B2.pier_mats(K, C)
    C['girder'] = streaked(K, K.mat('bent_concrete', (0.24, 0.23, 0.215), rough=0.97), (0.06, 0.055, 0.05), scale=(6.0, 6.0, 0.35), amt=0.75, seed=7.7)
    b_bent(K, C, part, variant)
    bpy.context.view_layer.update()
    plain = [o for o in K.objs if o.type == 'MESH' and not any(m.name.startswith(('tag', 'water_stain')) for m in o.data.materials)]
    RIG.source_pass(plain, float(RIG.G['wear']), 1.0, 9 + variant)
    sun = RIG.light_and_film(sc, dict(sun_rot=list(RIG.G['sun_rot_deg'])))
    fd = bpy.data.lights.new('sky_under', 'SUN'); fd.energy = float(RIG.G['sun_energy']) * 0.28; fd.use_shadow = False; fd.color = (0.8, 0.84, 0.95)
    fo = bpy.data.objects.new('sky_under', fd); sc.collection.objects.link(fo); fo.rotation_euler = (math.radians(60), 0, math.radians(180))
    sc.render.film_transparent = True
    bpy.context.view_layer.update()
    up = mathutils.Vector((0, math.cos(t), math.sin(t)))
    Wd = BENT_WIN
    x_left, v_top = -Wd['left'] / B2.PPM, Wd['top'] / B2.PPM
    Wp, Hp = Wd['w'], Wd['h']
    uc = x_left + Wp / (2 * B2.PPM); vc = v_top - Hp / (2 * B2.PPM)
    cd = bpy.data.cameras.new('cam'); cd.type = 'ORTHO'; cd.sensor_fit = 'VERTICAL' if Hp > Wp else 'HORIZONTAL'; cd.ortho_scale = max(Wp, Hp) / B2.PPM
    cam = bpy.data.objects.new('cam', cd); sc.collection.objects.link(cam); sc.camera = cam
    cam.rotation_euler = (t, 0, 0)
    fwd = mathutils.Vector((0, math.sin(t), -math.cos(t)))
    cam.location = mathutils.Vector((uc, 0, 0)) + up * vc - fwd * 120; cd.clip_end = 400
    sc.render.resolution_x, sc.render.resolution_y = Wp, Hp; sc.render.resolution_percentage = 100
    sc.cycles.samples = 16 if quick else 64; sc.cycles.use_denoising = True; sc.cycles.use_adaptive_sampling = True
    sc.cycles.max_bounces = 4; sc.cycles.diffuse_bounces = 2; sc.cycles.glossy_bounces = 1; sc.cycles.transmission_bounces = 0
    tmp = os.environ.get('BOWL_TMP') or '/tmp/bowl_three'; os.makedirs(tmp, exist_ok=True)
    bg = sc.world.node_tree.nodes['Background']
    day = (sun.data.energy, tuple(sun.data.color), tuple(bg.inputs[0].default_value), bg.inputs[1].default_value)
    name = 'bent_cap' if part == 'cap' else 'bent_%d' % variant
    files = {}

    def shoot(tag, catcher_on):
        for o in K.catch: o.hide_render = not catcher_on
        fn = os.path.join(tmp, '%s_%s.png' % (name, tag)); sc.render.filepath = fn
        bpy.ops.render.render(write_still=True)
        return np.asarray(Image.open(fn).convert('RGBA'), dtype=np.float32) / 255.0

    for when in ('day', 'night'):
        if when == 'night':
            sun.data.energy = day[0] * 0.045; sun.data.color = (0.55, 0.66, 1.0); fd.energy = day[0] * 0.28 * 0.06
            c = day[2]; bg.inputs[0].default_value = (c[0] * 0.45, c[1] * 0.55, c[2] * 1.0, 1); bg.inputs[1].default_value = day[3] * 0.08
        obj = shoot(when + '_obj', False)
        if part == 'cap':
            a = obj
        else:
            full = shoot(when + '_full', True)
            yy, xx = np.mgrid[0:Hp, 0:Wp].astype(np.float32)
            rr = np.hypot((xx - Wd['left']) / B2.PPM, (Wd['top'] - yy) / (B2.SQ * B2.PPM))
            keep = np.clip((1.9 - rr) / 0.5, 0, 1)    # the sun's shade of a tall column, kept to its foot (the town's ground is not this catcher)
            sh = full.copy(); sh[..., 3] = full[..., 3] * np.clip(1.0 - obj[..., 3] * 1.6, 0, 1) * keep
            g0, p0_ = B2.GROUND_R, B2.PAD; B2.GROUND_R, B2.PAD = 1.6, BPAD
            try: gr = B2.ground(131 + variant, Wp, Hp, Wd['left'], Wd['top'])
            finally: B2.GROUND_R, B2.PAD = g0, p0_
            if when == 'night': gr[..., :3] *= 0.5
            a = B2.over(obj, B2.over(sh, gr))
        b = (np.clip(a, 0, 1) * 255 + 0.5).astype('uint8'); b[..., 3] = np.where(b[..., 3] < 6, 0, b[..., 3])
        fn = '%s_%s.webp' % (name, when); Image.fromarray(b).save(os.path.join(B2.OUT, fn), 'WEBP', quality=86, alpha_quality=90, method=6)
        files[when] = fn
        if when == 'night':
            sun.data.energy, sun.data.color = day[0], day[1]; bg.inputs[0].default_value = day[2]; bg.inputs[1].default_value = day[3]; fd.energy = float(RIG.G['sun_energy']) * 0.28
    print('drawn', name, flush=True)
    rec = dict(size=[Wp, Hp], foot=[Wd['left'], Wd['top']], files=files, ppm=B2.PPM)
    if part == 'cap':
        rec.update(top_m=CAP_TOP, cap=list(CAP))
    else:
        im = np.asarray(Image.open(os.path.join(tmp, '%s_day_obj.png' % name)).convert('RGBA'))
        cut = int(Wd['top'] - 0.6 * B2.PPM)
        ys, xs = np.nonzero(im[cut:, :, 3] > 40); ys = ys + cut
        R_ = 1.6 * B2.PPM
        rec.update(variant=variant, n=BENT_N, tall_m=12.6,
                   foot_box=[int(min(-R_, xs.min() - Wd['left'])), int(min(-R_ * B2.SQ, ys.min() - Wd['top'])), int(max(R_, xs.max() + 1 - Wd['left'])), int(max(R_ * B2.SQ, ys.max() + 1 - Wd['top']))],
                   column_px=[-39, 39], parts=sorted(set(o.name.split('.')[0] for o in K.objs)))
        hi = im[int(Wd['top'] - 6 * B2.PPM), :, 3] > 60; cx = np.nonzero(hi)[0]
        rec['column_px'] = [int(cx.min()) - Wd['left'], int(cx.max()) + 1 - Wd['left']]
    return rec


if __name__ == '__main__':
    args = sys.argv[1:]
    cmd = args[0] if args else 'render'
    if '--out' in args:   # a trial: everything written under <dir>, the game's files untouched
        o = args[args.index('--out') + 1]; os.makedirs(o, exist_ok=True)
        B2.OUT = o; B2.DATA = os.path.join(o, 'freeway_corners.json')
        import shutil
        if not os.path.exists(B2.DATA): shutil.copy(B1.DATA, B2.DATA)
        args = [a for a in args if a not in ('--out', o)]
    B1.deck = deck3
    B1.materials = mats3
    if cmd == 'render':
        want = [a for a in args[1:] if not a.startswith('--')] or ['corner_tl', 'corner_br', 'bents']
        D = json.load(open(B2.DATA))
        quick = '--quick' in args
        if 'bents' in want:
            want = [w for w in want if w != 'bents']
            D['bents'] = dict(ppm=B2.PPM, n=BENT_N, cap=render_bent('cap', 0, quick), variants=[render_bent('column', v, quick) for v in range(2)],
                              why='A C-bent: the column on open ground beside the deck, its cap beam reaching across under the girders; stood by the town where the ground under the deck is built on.')
            json.dump(D, open(B2.DATA, 'w'), separators=(',', ':'))
        for pid in want:
            rec = B2.render(pid, quick)
            rec['why'] = rec['why'] + ' A slab on five girders, its cast edge lit over the dark under it, the water\'s stains down its face.'
            rec['made'] = 'tools/bohemia_bowl_three_the_deck_in_the_air_12_15_26.py (BOWL THREE 12/15/26, ask row 1210)'
            old = D['pieces'].get(pid, {})
            if old.get('geometry') and old['geometry'].get('z_under') != rec['geometry']['z_under']:
                print('NOTE z_under changed for', pid)
            D['pieces'][pid] = rec
        D['lane'] = 'BOWL THREE 12/15/26 (BOWL TWO and BOWL ONE 12/15/26 before it)'
        D['rule'] = 'VAMILY rule 649(c), ask rows 1186, 1195 and 1210'
        json.dump(D, open(B2.DATA, 'w'), separators=(',', ':'))
        print('wrote', B2.DATA)
