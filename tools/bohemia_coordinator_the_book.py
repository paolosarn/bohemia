#!/usr/bin/env python3
"""BOHEMIA -- THE COORDINATOR, THE FIGHT'S SECOND LOADING SCREEN: THE BOOK (VAMILY rule 641, ask row 1163).

PAOLO 12/13, of THE LAST POLICE DRONE: 'the combat loading page is decent. I like it... try to make one more in a completely different
direction. Still try to impress me.'

THE PICTURE, THE DRONE'S OPPOSITE: warm, crowded, inside, money. A dead casino's sportsbook still takes bets on real fights, and
tonight the fight is yours. The wall of screens is dead but one, and that one shows the police drone's feed of your street (the two
reels are one night). The odds are chalked on a slate beside it: your crew against the house, first man down, how many dead, who walks
off with the batteries, no refunds for the dead. The crowd stands in the dark between the seat rows with its back to you, lit by the
screen; at the cashier's cage a man pays his bet in a car battery and the bookie stacks it with the rest. When the screen flashes with
the gunfire the whole room flashes with it; one man throws up his fist on your shots. Candles and battery lamps on the counters.

THE CRAFT: the game's own casino kit (the screen wall, the cage, the bar, the seat rows, the slot bank, the carpet), COOK THREE's men
in COMBAT's poses, lit for real in Cycles on the CPU; the screen is the drone loop itself, key for key. The medium baked in: a second
generation VHS dub, the copy of a copy (his word on the VHS UI, 12/13: 'I like a copy of the copy'): the colour bleeding right, the
tracking band drifting up the bottom, the head-switching tear, the warm lifted blacks; HD underneath (ask row 1162). Twelve keys at
120 BPM in a grid, tall and wide.

    <venv>/bin/python tools/bohemia_coordinator_the_book.py render <wide|tall> <out_dir> --posed <dir> --tv <dir> --board <png> [--samples 32] [--one K]
    <venv>/bin/python tools/bohemia_coordinator_the_book.py post <wide|tall> <out_dir> slices/fightload/book_<view>.webp
REFERENCE CHECK: beside THE LAST POLICE DRONE (its twin, the same night) and the feeds; analog horror at the source; no reference game.
"""
import os, sys, math, json, random

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
M = os.path.join(ROOT, 'reference/models/bohemia/')
KEYS = 12
TAU = math.pi * 2
SIZE = {'wide': (1536, 864), 'tall': (864, 1536)}
GRID = {'wide': (3, 4), 'tall': (4, 3)}
FLASH = {0, 1, 3, 6, 7, 9}   # the drone's keys that flash (their side 0 1 3, yours 6 7 9): the room flashes with the screen
CAM = {
    'wide': dict(loc=(1.6, 1.0, 3.25), look=(-0.3, 15.0, 1.75), lens=22.0),
    'tall': dict(loc=(-1.0, 2.6, 3.3), look=(-1.0, 15.0, 3.1), lens=40.0),   # on a phone the slate hangs over the screen, both inside a phone's crop
}


class BookMan:
    """one of COOK THREE's men in his own clothes, posed by COMBAT's clips (the drone tool's way, without the heat)"""
    def __init__(self, DR, posed, model, x, y, face_deg, clip='Stand', frame=1):
        import bpy, mathutils
        self.objs = DR.inst(os.path.join(posed, model + '.glb'))
        self.arm = next(o for o in self.objs if o.type == 'ARMATURE')
        self.curves = {}
        for act in bpy.data.actions:
            nm = act.name.split('_')[0]
            if nm in ('Aim', 'Fall', 'Carry', 'Stand', 'Swing', 'Hit'):
                self.curves[nm] = [(fc.data_path, fc.array_index, fc) for fc in act.fcurves]
        self.arm.animation_data_clear()
        for o in self.objs:
            if o.type == 'MESH' and o.animation_data: o.animation_data_clear()
        self.root = next(o for o in self.objs if o.parent is None)
        self.set_pose('Stand', 1); bpy.context.view_layer.update()
        zs = [(o.matrix_world @ mathutils.Vector(c)).z for o in self.objs if o.type == 'MESH' for c in o.bound_box]
        k = 1.8 / max(0.5, (max(zs) - min(zs)) if zs else 1.5)
        M0 = self.root.matrix_world.copy()
        self.set_pose('Aim', 1); bpy.context.view_layer.update()
        hb = self.arm.pose.bones.get('Skeleton_arm_joint_R__3_') or self.arm.pose.bones[-1]
        hw = self.arm.matrix_world @ hb.head
        fwd0 = math.atan2(hw.y, hw.x)
        R = mathutils.Matrix.Rotation(math.radians(face_deg) - fwd0, 4, 'Z')
        self.root.matrix_world = mathutils.Matrix.Translation((x, y, 0)) @ R @ mathutils.Matrix.Scale(k, 4) @ M0
        self.face = face_deg
        self.set_pose(clip, frame)

    def set_pose(self, clip, frame):
        for path, idx, fc in self.curves.get(clip, []):
            try:
                prop = self.arm.path_resolve(path, False)
                tgt, attr = prop.data, path.rsplit('.', 1)[-1]
                val = getattr(tgt, attr)
                if hasattr(val, '__len__'):
                    val[idx] = fc.evaluate(frame); setattr(tgt, attr, val)
                else:
                    setattr(tgt, attr, fc.evaluate(frame))
            except Exception:
                pass

    def hand(self):
        import mathutils
        hb = self.arm.pose.bones.get('Skeleton_arm_joint_R__3_')
        return self.arm.matrix_world @ (hb.tail if hb else mathutils.Vector((0, 0, 1.2)))


def mat_image(name, path, emit=0.0, rough=0.9):
    import bpy
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); L = nt.links.new
    out = nt.nodes.new('ShaderNodeOutputMaterial'); tex = nt.nodes.new('ShaderNodeTexImage')
    tex.image = bpy.data.images.load(path); tex.interpolation = 'Linear'
    if emit > 0:
        em = nt.nodes.new('ShaderNodeEmission'); em.inputs['Strength'].default_value = emit
        L(tex.outputs['Color'], em.inputs['Color']); L(em.outputs[0], out.inputs['Surface'])
    else:
        bs = nt.nodes.new('ShaderNodeBsdfPrincipled'); bs.inputs['Roughness'].default_value = rough
        L(tex.outputs['Color'], bs.inputs['Base Color']); L(bs.outputs[0], out.inputs['Surface'])
    return m, tex


def mat_plain(name, col, rough=0.8, metal=0.0, emit=None):
    import bpy
    m = bpy.data.materials.new(name); m.use_nodes = True; bs = m.node_tree.nodes['Principled BSDF']
    bs.inputs['Base Color'].default_value = (*col, 1); bs.inputs['Roughness'].default_value = rough; bs.inputs['Metallic'].default_value = metal
    if emit:
        bs.inputs['Emission Color'].default_value = (*emit[0], 1); bs.inputs['Emission Strength'].default_value = emit[1]
    return m


def quad(name, w, h, mat):
    """an upright picture w x h metres, facing -Y, its centre at the origin (moved after)"""
    import bpy
    me = bpy.data.meshes.new(name)
    me.from_pydata([(-w / 2, 0, -h / 2), (w / 2, 0, -h / 2), (w / 2, 0, h / 2), (-w / 2, 0, h / 2)], [], [(0, 1, 2, 3)])
    me.uv_layers.new(); uv = me.uv_layers[0].data
    for i, c in enumerate([(0, 0), (1, 0), (1, 1), (0, 1)]): uv[i].uv = c
    ob = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(ob); ob.data.materials.append(mat)
    return ob


def build(view, posed, tvdir, board):
    import bpy, mathutils
    import bohemia_coordinator_the_last_police_drone as DR
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    W, H = SIZE[view]
    sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = W, H, 100
    sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'
    sc.cycles.max_bounces = 4; sc.cycles.diffuse_bounces = 2; sc.cycles.glossy_bounces = 2; sc.cycles.transparent_max_bounces = 8
    sc.cycles.use_light_tree = True; sc.cycles.use_denoising = True
    try: sc.cycles.denoiser = 'OPENIMAGEDENOISE'
    except Exception: pass
    sc.render.use_persistent_data = True
    sc.view_settings.view_transform = 'AgX' if 'AgX' in [i.name for i in type(sc.view_settings).bl_rna.properties['view_transform'].enum_items] else 'Filmic'
    sc.view_settings.look = 'None'; sc.view_settings.exposure = 0.3
    sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_depth = '16'; sc.render.image_settings.color_mode = 'RGB'
    world = bpy.data.worlds.new('the dark room'); world.use_nodes = True
    bg = world.node_tree.nodes['Background']; bg.inputs[0].default_value = (0.006, 0.007, 0.010, 1); bg.inputs[1].default_value = 1.0
    sc.world = world
    rnd = random.Random(1163)

    # ---- the room: the carpet, the walls of screens, the cage, the bar, the seat rows, the dead slots ----
    for x in (-12, 0, 12):
        for y in (-12, 0, 12):
            o = DR.inst(M + 'casino_stage.glb'); DR.place(o, (x, y + 6, -1.01))
    wall = mat_plain('wall', (0.07, 0.06, 0.055), rough=0.95)
    DR.box('backwall', (0, 15.8, 3.0), (40, 0.3, 6.0), wall)
    DR.box('leftwall', (-15.5, 6, 3.0), (0.3, 24, 6.0), wall)
    DR.box('ceiling', (0, 6, 5.2 if view == 'wide' else 6.6), (40, 24, 0.2), mat_plain('ceiling', (0.006, 0.006, 0.007), rough=1.0))
    for x in (-6.0, 6.0):
        o = DR.inst(M + 'casino_screens.glb'); DR.place(o, (x, 15.6, 0.0), rot_deg=180)
    o = DR.inst(M + 'casino_cage.glb'); DR.place(o, (7.4, 10.6, 0.0), rot_deg=90)
    o = DR.inst(M + 'casino_bar.glb'); DR.place(o, (-10.5, 2.5, 0.0), rot_deg=-90)
    for y in (6.0, 9.0, 12.0):
        o = DR.inst(M + 'casino_seats.glb'); DR.place(o, (-1.2, y, 0.0), rot_deg=180)
    o = DR.inst(M + 'cover_slot_bank.glb'); DR.place(o, (-14.6, 9.5, 0.0), rot_deg=90)
    o = DR.inst(M + 'cover_table.glb'); DR.place(o, (4.2, 1.6, 0.0), rot_deg=20)

    # ---- the one screen that works: the drone's feed, key for key; and the odds on the slate beside it ----
    TV = []
    for k in range(KEYS):
        m, tex = mat_image('tv%02d' % k, os.path.join(tvdir, 'tv_%02d.png' % k), emit=0.85)
        TV.append(m)
    TVP, SLP, SLS = ((0.9, 2.75), (-4.2, 2.75), (4.8, 2.72)) if view == 'wide' else ((-1.0, 2.45), (-1.0, 4.75), (3.9, 2.21))
    tv = quad('the screen', 3.6, 2.03, TV[0]); tv.location = (TVP[0], 14.82, TVP[1])
    DR.box('the screen frame', (TVP[0], 14.9, TVP[1]), (3.8, 0.12, 2.2), mat_plain('frame', (0.02, 0.02, 0.02), rough=0.4, metal=0.6))
    bm, _ = mat_image('slate', board, rough=0.95)
    sl = quad('the slate', SLS[0], SLS[1], bm); sl.location = (SLP[0], 14.82, SLP[1])
    DR.box('the slate frame', (SLP[0], 14.9, SLP[1]), (SLS[0] + 0.2, 0.1, SLS[1] + 0.2), mat_plain('wood', (0.16, 0.09, 0.05), rough=0.7))
    # the light the screen throws on the room
    bpy.ops.object.light_add(type='AREA', location=(TVP[0], 14.7, TVP[1])); tvl = bpy.context.active_object
    tvl.visible_camera = False; tvl.visible_glossy = False   # the screen's own light, never seen as a white box
    tvl.data.shape = 'RECTANGLE'; tvl.data.size = 3.6; tvl.data.size_y = 2.0; tvl.data.color = (0.72, 0.82, 1.0)
    tvl.rotation_euler = (math.radians(90), 0, 0)   # facing -Y, into the room
    # a work lamp on the slate, warm
    bpy.ops.object.light_add(type='SPOT', location=(SLP[0], 13.0, SLP[1] + 1.9)); sp = bpy.context.active_object
    sp.data.energy = 650; sp.data.spot_size = math.radians(70); sp.data.color = (1.0, 0.78, 0.52); sp.data.spot_size = math.radians(55); sp.data.spot_blend = 0.6
    d = mathutils.Vector((SLP[0], 14.82, SLP[1])) - sp.location; sp.rotation_mode = 'QUATERNION'; sp.rotation_quaternion = d.to_track_quat('-Z', 'Y')
    bpy.ops.object.light_add(type='AREA', location=(5.0, 9.5, 4.6)); fl = bpy.context.active_object
    fl.data.size = 3.0; fl.data.energy = 220; fl.data.color = (1.0, 0.6, 0.32); fl.visible_camera = False
    # candles and battery lamps on the counters
    lamps = []
    for (x, y, z, pw) in ((6.4, 9.0, 1.25, 30), (6.4, 12.1, 1.25, 24), (-9.6, 2.0, 1.15, 26), (4.0, 1.4, 0.95, 18), (-7.0, 14.6, 1.1, 14)):
        bpy.ops.object.light_add(type='POINT', location=(x, y, z)); L_ = bpy.context.active_object
        L_.data.energy = pw; L_.data.color = (1.0, 0.52, 0.2); L_.data.shadow_soft_size = 0.04
        cm = mat_plain('flame', (1, 0.6, 0.2), emit=((1.0, 0.55, 0.2), 30.0))
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.03, location=(x, y, z)); bpy.context.active_object.data.materials.append(cm)
        lamps.append((L_, pw, rnd.uniform(0, TAU)))

    # ---- the batteries: the bets stacked on the cage's counter, and the one in the bettor's hands ----
    batm = mat_plain('battery', (0.05, 0.05, 0.055), rough=0.5); capm = mat_plain('terminal', (0.6, 0.12, 0.08), rough=0.4)
    for i in range(14):
        x = 6.55 + (i % 2) * 0.05; y = 9.6 + (i // 2) * 0.32; z = 1.12 + (i % 3) * 0.2
        DR.box('bet%d' % i, (x, y, z), (0.18, 0.3, 0.19), batm, rot=rnd.uniform(-8, 8))
    bet = DR.box('the bet', (0, 0, -20), (0.18, 0.3, 0.19), batm)
    betcap = DR.box('the bet terminal', (0, 0, -20), (0.05, 0.05, 0.03), capm)

    # ---- the people: the crowd with its back to you, the bettor at the cage, the bookie behind it ----
    crowd = []
    # THE GAME'S PEOPLE AS THEY ARE NOW (Paolo 12/13 of the first crowd: 'Wtf is this guy man some old ass asset man', standing screen law
    # 15): every gang's own body built by PORTRAIT's tool from CHARACTER's looks (tools/bohemia_portrait_the_head_from_the_model.py
    # --faction-body), posed by COMBAT's clips; the Mob runs the book, a tradesman pays his bet
    spots = [(-5.6, 7.4, 'church'), (-3.4, 7.6, 'blues'), (-0.9, 7.3, 'cartel'), (1.6, 7.7, 'colorful'), (3.8, 7.5, 'reds'),
             (-4.6, 10.4, 'caravans'), (-2.1, 10.6, 'remnants'), (0.6, 10.3, 'network'), (2.9, 10.5, 'anarchists'), (-6.4, 4.4, 'homeless'),
             (5.6, 4.2, 'volunteers'), (-1.8, 4.6, 'church')]
    for (x, y, mdl) in spots:
        crowd.append(BookMan(DR, posed, mdl, x, y, 90 + rnd.uniform(-14, 14), 'Stand', 1))
    cheer = crowd[2]   # one throws up his fist when your shots land on the screen
    bettor = BookMan(DR, posed, 'trades', 5.8, 11.0, 0 + rnd.uniform(-6, 6), 'Carry', 1)
    bookie = BookMan(DR, posed, 'mob', 8.3, 10.8, 180, 'Stand', 1)

    cam_data = bpy.data.cameras.new('the tape'); cam_data.lens = CAM[view]['lens']; cam_data.sensor_width = 36
    cam_data.sensor_fit = 'HORIZONTAL' if view == 'wide' else 'VERTICAL'
    if view == 'tall': cam_data.sensor_height = 36
    cam = bpy.data.objects.new('the tape', cam_data); sc.collection.objects.link(cam); sc.camera = cam
    return dict(sc=sc, cam=cam, tv=tv, TV=TV, tvl=tvl, lamps=lamps, bet=bet, betcap=betcap, bettor=bettor, bookie=bookie, cheer=cheer, crowd=crowd)


def key(B, view, k):
    import bpy, mathutils
    import bohemia_coordinator_the_last_police_drone as DR
    th = TAU * k / KEYS
    c = CAM[view]; lx, ly, lz = c['loc']
    # a camcorder in a hand, held still, breathing
    DR.aim_cam(B['cam'], (lx + 0.03 * math.sin(th), ly + 0.02 * math.sin(2 * th), lz + 0.025 * math.sin(th + 1.0)),
               (c['look'][0] + 0.06 * math.sin(th + 0.4), c['look'][1], c['look'][2] + 0.03 * math.cos(th)), roll=0.6 * math.sin(th + 2.0))
    B['tv'].data.materials[0] = B['TV'][k]
    B['tvl'].data.energy = 2600 if k in FLASH else 1300
    for (L_, pw, ph) in B['lamps']:
        L_.data.energy = pw * (0.85 + 0.15 * math.sin(th * 3 + ph))
    # the bet: in his hands on the first half of the bar, on the counter on the second (it lands on the three)
    B['bettor'].set_pose('Carry' if k < 6 else 'Stand', 1)
    B['cheer'].set_pose('Swing' if k in (6, 7, 8) else 'Stand', 1 if k in (6, 7, 8) else 1)
    bpy.context.view_layer.update()
    if k < 6:
        h = B['bettor'].hand(); B['bet'].location = (h.x + 0.12, h.y, h.z - 0.05)
    else:
        B['bet'].location = (6.62, 9.6 + 7 * 0.32, 1.12)
    B['betcap'].location = (B['bet'].location[0], B['bet'].location[1] - 0.08, B['bet'].location[2] + 0.11)


def render(view, out, posed, tvdir, board, samples=32, one=None):
    import bpy
    os.makedirs(out, exist_ok=True)
    B = build(view, posed, tvdir, board)
    B['sc'].cycles.samples = samples
    B['sc'].render.threads_mode = 'FIXED'; B['sc'].render.threads = int(os.environ.get('FD_THREADS', '2'))
    for k in (range(KEYS) if one is None else [one]):
        key(B, view, k)
        B['sc'].render.filepath = os.path.join(out, 'book_%s_%02d.png' % (view, k))
        bpy.ops.render.render(write_still=True)
        print('KEY', view, k, flush=True)


def post(view, out, dst):
    """the copy of a copy: the colour smeared right, the tracking band drifting up the bottom, the head-switching tear, warm lifted
    blacks, a little tape noise; HD underneath"""
    import numpy as np, io
    from PIL import Image, ImageFilter
    W, H = SIZE[view]; C, R = GRID[view]
    rnd = np.random.default_rng(1163)
    frames = []
    for k in range(KEYS):
        im = Image.open(os.path.join(out, 'book_%s_%02d.png' % (view, k))).convert('RGB')
        a = np.asarray(im, dtype=np.float64) / 255.0
        # to Y and chroma; the chroma is smeared and pushed right (the tape's narrow colour band), twice (the dub)
        Y = 0.299 * a[..., 0] + 0.587 * a[..., 1] + 0.114 * a[..., 2]
        Cb = a[..., 2] - Y; Cr = a[..., 0] - Y
        sh = max(2, W // 380)
        for _ in range(2):
            Cb = np.roll(np.asarray(Image.fromarray(((Cb + 1) * 127.5).astype(np.uint8)).filter(ImageFilter.BoxBlur(sh)), dtype=np.float64) / 127.5 - 1, sh, axis=1)
            Cr = np.roll(np.asarray(Image.fromarray(((Cr + 1) * 127.5).astype(np.uint8)).filter(ImageFilter.BoxBlur(sh)), dtype=np.float64) / 127.5 - 1, sh, axis=1)
        # the edge ring of the deck's sharpening
        Yb = np.asarray(Image.fromarray((np.clip(Y, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.6)), dtype=np.float64) / 255
        Y = Y + 0.35 * (Y - Yb)
        # warm, lifted blacks, a touch less colour
        Y = 0.035 + Y * 0.95
        r = Y + Cr * 0.85; b = Y + Cb * 0.85; g = (Y - 0.299 * r - 0.114 * b) / 0.587
        rgb = np.stack([r * 1.04, g * 1.0, b * 0.9], -1)
        # the tracking band: a few rows near the bottom torn sideways and noisy, drifting up across the bar
        y0 = int(H * (0.97 - 0.10 * (k / KEYS)))
        for y in range(max(0, y0 - H // 60), min(H, y0 + H // 60)):
            rgb[y] = np.roll(rgb[y], int(rnd.normal(0, W / 180)), axis=0) * 0.9 + rnd.normal(0, 0.06, (W, 1))
        # the head-switching tear on the last rows
        hs = max(4, H // 110)
        for y in range(H - hs, H):
            rgb[y] = np.roll(rgb[y], int(W / 60 + rnd.normal(0, W / 300)), axis=0)
        rgb = rgb + rnd.normal(0, 0.012, (H, 1, 1)) + rnd.normal(0, 0.016, (H, W, 1))   # line noise and grain
        im = Image.fromarray((np.clip(rgb, 0, 1) * 255).astype(np.uint8))
        buf = io.BytesIO(); im.save(buf, 'JPEG', quality=80); buf.seek(0); im = Image.open(buf).convert('RGB')
        frames.append(im)
    # ONE PICTURE A KEY (ask row 1168, 12/14): the 4608 x 3456 sheet did not play on his phone; each key is its own file,
    # <dst without .webp>_NN.webp (tools/bohemia_coordinator_fight_load_keys.py)
    for k, im in enumerate(frames): im.save(os.path.join(out, 'book_%s_post_%02d.png' % (view, k)))
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    from bohemia_coordinator_fight_load_keys import write_keys
    files = write_keys(frames, dst[:-5] if dst.endswith('.webp') else dst, 74)
    js = os.path.join(os.path.dirname(os.path.abspath(dst)), 'book.json')
    try: J = json.load(open(js))
    except Exception: J = {}
    J.setdefault('_why', "VAMILY rule 641 (ask row 1163): THE BOOK, the fight's second loading screen; made by tools/bohemia_coordinator_the_book.py; "
                 'the words are draft:true attempts for WORDS (the page draws them; the slate is the world\'s own sign, rule 644 (d))')
    J['keys'] = KEYS; J['beat_ms'] = 500
    J.setdefault('frame', {})[view] = [W, H]; J.pop('grid', None)
    J.setdefault('words', {'draft': True, 'bets': 'BETS IN', 'closed': 'BOOK CLOSED'})
    json.dump(J, open(js, 'w'), indent=1)
    print('WROTE', len(files), 'keys', sum(os.path.getsize(f) for f in files), files[0])


if __name__ == '__main__':
    a = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else sys.argv[1:]
    cmd, view, out = a[0], a[1], a[2]
    opt = lambda k, d=None: a[a.index(k) + 1] if k in a else d
    if cmd == 'render':
        render(view, out, opt('--posed'), opt('--tv'), opt('--board'), int(opt('--samples', 32)), int(opt('--one')) if opt('--one') else None)
        os._exit(0)
    elif cmd == 'post':
        post(view, out, a[3])
