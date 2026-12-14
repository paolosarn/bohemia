#!/usr/bin/env python3
"""BOHEMIA -- THE COORDINATOR, THE FIGHT'S OWN LOADING SCREEN: THE LAST POLICE DRONE (VAMILY rule 641, ask row 1148).

PAOLO 12/13: 'we have the loading screens right? They look really good but it's kind of like chill vibes a little bit. What if I
needed you to create the coolest loading screen but this would be the transition from the worlds into the actual combat... right
now that overworld transition zooming in stuff honestly it just looks so ugly bro... the coolest combat loading screen to really
capture the feeling of Bohemia, its combat and its world and the economic apocalypse... take one stab at it and really try to
impress me.'

THE PICTURE. The city stopped paying its police in the crash, and one patrol drone still flies its route over the valley. It finds
the fight before you do: a suburb street of ranch houses behind block walls, your company in the street below it, the other crew
behind a burning car and a wall of shopping carts, a pallet of car batteries in the road between them (the money they are about to
kill each other for). It films in thermal, white-hot, for a dispatch that stopped answering. The living burn white; the two already
down have started to go grey as they cool (morbid, never gore). On the beat (120 BPM, three keys a beat, twelve keys a bar) the guns
flash: their side on the one, yours on the three, a streak of tracer each.

THE CRAFT is the camera feeds' (tools/bohemia_ui_the_camera_feeds.py, the loading screens he loves): the game's own models (the
ranch houses, the walls, the wreck, the carts, the barrier, the drums; the six rigged men of COOK THREE posed by COMBAT's own fight
poses, tools/bohemia_combat_the_fight_poses.py: Aim, its kick, and the Fall's last key), rendered in Cycles on the CPU, the medium
baked into every frame in the post pass: a microbolometer's white-hot picture (every surface an emitter at its own warmth, the warmth
falling off at a grazing angle the way emissivity does), the camera's auto gain that dips when a muzzle flash fills its window, the
halo a thermal core draws round anything hot, its column stripes, its noise, the codec's blocks. Twelve keys, TALL (432 x 768) and
WIDE (768 x 432), each its own aim. The drone's reticle and the boxes on the other crew are baked in (they ride the picture); its
words are drawn by the page from slices/fightload/drone.json (draft:true), the way the feeds' REC is.

Run with Blender's Python (bpy 4.2 in a python3.11 venv, as the master rig and the feeds):
    <venv>/bin/python tools/bohemia_coordinator_the_last_police_drone.py render <wide|tall> <out_dir> [--samples 16] [--one K]
then (any Python with numpy and Pillow):
    <venv>/bin/python tools/bohemia_coordinator_the_last_police_drone.py post <wide|tall> <out_dir> slices/fightload/drone_<view>.webp
REFERENCE CHECK (the 9/4 standing duty): beside the feeds it joins (feed_c THE ROAD IN, feed_d THE INTAKE) on the VOTE card; analog
horror at the source (the medium is the camera's own, no filter on the page); no reference game.
"""
import os, sys, math, json, random

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
M = os.path.join(ROOT, 'reference/models/bohemia/')
P = M + 'fight_props/'
RIG = os.path.join(ROOT, 'records/cook3/rig/')
KEYS = 12
SIZE = {'wide': (1536, 864), 'tall': (864, 1536)}   # HD (Paolo 12/13, ask row 1162: 'not as HD as I would like'): twice the feeds' size
GRID = {'wide': (3, 4), 'tall': (4, 3)}              # the keys laid out in a grid (cols, rows): a strip of twelve HD keys would pass the WebP limit
S = 0.25            # every warmth is scaled by this so a muzzle flash (4.0) still fits a 16-bit PNG
TAU = math.pi * 2

# where the drone hangs and where it looks, per view (metres; the street runs away from it along +Y)
CAM = {
    'wide': dict(loc=(2.6, -4.0, 17.0), look=(0.0, 20.0, 0.5), lens=30.0),
    'tall': dict(loc=(1.4, -2.0, 19.0), look=(0.0, 19.0, 0.5), lens=32.0),
}
# your company (facing +Y) and theirs (facing -Y): (x, y, pose, flash key or None, model)
# THE GAME'S PEOPLE AS THEY ARE NOW (Paolo 12/13 of THE BOOK's first crowd: 'Wtf is this guy man some old ass asset man', screen law 15):
# PORTRAIT's tool builds every body from CHARACTER's looks (tools/bohemia_portrait_the_head_from_the_model.py --crew-body you,
# --faction-body <gang>), COMBAT's clips pose them. Your company: you and four of the city's own; theirs: the Mob, the cartel, the reds
# your company (facing +Y) and theirs (facing -Y): (x, y, pose, flash key or None, model)
OURS = [(-3.4, 11.4, 'aim', 6, 'crew_you'), (-0.8, 10.2, 'aim', 7, 'volunteers'), (1.9, 11.0, 'aim', None, 'remnants'),
        (4.4, 9.8, 'carry', None, 'trades'), (-5.5, 8.9, 'aim', 9, 'homeless')]
THEIRS = [(-4.3, 29.4, 'aim', 0, 'mob'), (-1.7, 30.2, 'aim', 1, 'cartel'), (1.1, 29.6, 'aim', None, 'reds'),
          (3.7, 30.4, 'aim', 3, 'mob'), (5.6, 32.4, 'carry', None, 'cartel'), (-6.4, 32.0, 'carry', None, 'network'),
          (0.3, 33.4, 'aim', None, 'reds')]
DEAD = [(-1.9, 15.6, 30, 'blues', 0.42), (3.3, 22.4, 200, 'mob', 0.34)]   # x, y, heading deg, model, warmth (cooling)

# the warmth of every material by its name (the game's own material names), at night in the desert: asphalt and roofs still give
# back the day, metal and glass have gone cold, glass shows the cold sky
WARM = [('glass', 0.05), ('lamp', 0.05), ('lens', 0.05), ('sodium', 0.05), ('roof', 0.10), ('tyre', 0.17), ('rubber', 0.17),
        ('tread', 0.17), ('rust', 0.12), ('metal', 0.12), ('steel', 0.11), ('galv', 0.10), ('chrome', 0.08), ('wire', 0.10),
        ('trim', 0.12), ('paint', 0.13), ('ply', 0.15), ('concrete', 0.18), ('cmu', 0.18), ('mortar', 0.17), ('cap', 0.17),
        ('stone', 0.15), ('stucco', 0.15), ('pale', 0.15), ('dark', 0.14), ('black', 0.12), ('red', 0.14), ('burlap', 0.15),
        ('sand', 0.16), ('bag', 0.15), ('cardboard', 0.15), ('water', 0.11), ('clay', 0.16), ('cloth', 0.15), ('tape', 0.14),
        ('handle', 0.12), ('caster', 0.12), ('lid', 0.13), ('hole', 0.10), ('flat', 0.10)]


def warmth_of(name, default=0.16):
    n = name.lower()
    for k, v in WARM:
        if k in n:
            return v
    return default


# ------------------------------------------------------------------------------------------------ the scene (bpy)
def heat_mat(name, h, var=0.14, scale=2.5, face=0.4, people=False):
    """every surface an emitter at its warmth: noise for the patchy way things hold heat, and less warmth read at a grazing angle"""
    import bpy
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); L = nt.links.new
    out = nt.nodes.new('ShaderNodeOutputMaterial'); em = nt.nodes.new('ShaderNodeEmission'); em.inputs['Color'].default_value = (1, 1, 1, 1)
    tc = nt.nodes.new('ShaderNodeTexCoord'); nz = nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = scale
    nz.inputs['Detail'].default_value = 4.0; L(tc.outputs['Object'], nz.inputs['Vector'])
    def mth(op, a=None, b=None, va=None, vb=None):
        n = nt.nodes.new('ShaderNodeMath'); n.operation = op
        if a is not None: L(a, n.inputs[0])
        elif va is not None: n.inputs[0].default_value = va
        if b is not None: L(b, n.inputs[1])
        elif vb is not None: n.inputs[1].default_value = vb
        return n.outputs[0]
    A = mth('MULTIPLY_ADD', nz.outputs['Fac'], None, None, 2 * var)   # fac*2var + (1-var)
    A.node.inputs[2].default_value = 1 - var
    lw = nt.nodes.new('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value = 0.45
    B = mth('MULTIPLY_ADD', lw.outputs['Facing'], None, None, -face); B.node.inputs[2].default_value = 1.0
    st = mth('MULTIPLY', A, B)
    if people:   # the head and hands burn hotter than the clothes: warmth climbs with height above his feet
        ge = nt.nodes.new('ShaderNodeNewGeometry'); oi = nt.nodes.new('ShaderNodeObjectInfo')
        sz = nt.nodes.new('ShaderNodeSeparateXYZ'); L(ge.outputs['Position'], sz.inputs[0])
        so = nt.nodes.new('ShaderNodeSeparateXYZ'); L(oi.outputs['Location'], so.inputs[0])
        hgt = mth('SUBTRACT', sz.outputs['Z'], so.outputs['Z'])
        g = mth('MULTIPLY_ADD', hgt, None, None, 0.20); g.node.inputs[2].default_value = 0.72
        g = mth('MINIMUM', g, None, None, 1.12)
        st = mth('MULTIPLY', st, g)
    st = mth('MULTIPLY', st, None, None, h * S)
    L(st, em.inputs['Strength']); L(em.outputs[0], out.inputs['Surface'])
    m['heat'] = h
    return m


def import_glb(path):
    import bpy
    before = set(bpy.context.scene.objects)
    bpy.ops.import_scene.gltf(filepath=path)
    new = [o for o in bpy.context.scene.objects if o not in before]
    for o in list(new):   # the importer's stray 42-vertex Icosphere
        if o.type == 'MESH' and o.name.startswith('Icosphere') and o.parent is None and len(o.data.vertices) == 42:
            bpy.data.objects.remove(o, do_unlink=True); new.remove(o)
    return new


_LIB = {}
def inst(path):
    """a model read once and then copied (its meshes shared), far quicker than reading the file again for every house"""
    import bpy
    if path not in _LIB:
        objs = import_glb(path)
        col = bpy.data.collections.new('lib ' + os.path.basename(path))
        for o in objs:
            for c in list(o.users_collection): c.objects.unlink(o)
            col.objects.link(o)
        _LIB[path] = objs
    mp = {}
    for o in _LIB[path]:
        n = o.copy(); mp[o] = n; bpy.context.scene.collection.objects.link(n)
    for o, n in mp.items():
        if o.parent in mp:
            n.parent = mp[o.parent]; n.matrix_parent_inverse = o.matrix_parent_inverse.copy()
        for md in n.modifiers:
            if md.type == 'ARMATURE' and md.object in mp: md.object = mp[md.object]
    return list(mp.values())


_MATS = {}
def warm_up(objs, mul=1.0, people=False, fixed=None):
    """swap every material for its heat twin (shared by name), on the object (its mesh is shared with its copies)"""
    for o in objs:
        if o.type != 'MESH': continue
        for i, slot in enumerate(o.material_slots):
            dm = o.data.materials[i] if i < len(o.data.materials) else None
            slot.link = 'OBJECT'
            nm = dm.name if dm else 'none'
            h = (fixed if fixed is not None else warmth_of(nm)) * mul
            key = ('P' if people else 'S') + nm + '%.3f' % h
            if key not in _MATS:
                _MATS[key] = heat_mat('heat_' + key, h, people=people, var=0.06 if people else 0.14, face=0.25 if people else 0.4)
            slot.material = _MATS[key]
        if not o.material_slots:
            h = (fixed if fixed is not None else 0.16) * mul
            key = 'Sdefault%.3f' % h
            if key not in _MATS: _MATS[key] = heat_mat('heat_' + key, h)
            o.data.materials.append(_MATS[key])
            o.material_slots[0].link = 'OBJECT'; o.material_slots[0].material = _MATS[key]


def place(objs, loc, rot_deg=0.0, scale=1.0):
    """move a freshly imported model: its roots (no parent) to loc, turned about Z"""
    import mathutils
    for o in objs:
        if o.parent is None:
            o.location = mathutils.Vector(loc); o.rotation_mode = 'XYZ'
            o.rotation_euler = (0, 0, math.radians(rot_deg)); o.scale = (scale, scale, scale)


def plane(name, x0, y0, x1, y1, z, mat):
    import bpy
    me = bpy.data.meshes.new(name)
    me.from_pydata([(x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z)], [], [(0, 1, 2, 3)])
    ob = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(ob); ob.data.materials.append(mat)
    return ob


def box(name, c, d, mat, rot=0.0):
    import bpy
    bpy.ops.mesh.primitive_cube_add(size=1, location=c); ob = bpy.context.active_object; ob.name = name
    ob.scale = (d[0], d[1], d[2]); ob.rotation_euler = (0, 0, math.radians(rot)); ob.data.materials.append(mat)
    return ob


class Man:
    """one of COOK THREE's rigged men, posed by evaluating COMBAT's own clip curves at a key (no action left running)"""
    def __init__(self, model, x, y, face_deg, pose, flash=None, warmth=0.86):
        import bpy, mathutils
        self.objs = inst(os.path.join(POSED, model + '.glb'))
        self.arm = next(o for o in self.objs if o.type == 'ARMATURE')
        self.curves = {}
        for act in bpy.data.actions:
            if act.name.startswith(('Aim', 'Fall', 'Carry_', 'Stand')):
                self.curves[act.name.split('_')[0]] = [(fc.data_path, fc.array_index, fc) for fc in act.fcurves]
        self.arm.animation_data_clear()
        for o in self.objs:
            if o.type == 'MESH' and o.animation_data: o.animation_data_clear()
        self.pose, self.flash, self.x, self.y, self.face = pose, flash, x, y, face_deg
        warm_up(self.objs, people=True, fixed=warmth)
        # his height: the rig's man stands about 1.5 m; a grown man in boots is 1.8
        self.set_pose('Stand', 1); bpy.context.view_layer.update()
        zs = [(o.matrix_world @ mathutils.Vector(c)).z for o in self.objs if o.type == 'MESH' for c in o.bound_box]
        hgt = max(zs) - min(zs) if zs else 1.5
        self.k = 1.8 / max(0.5, hgt)
        # which way he faces: the Aim pose puts his hands ahead of him. He is moved by his ROOT (the importer's Z_UP node, which
        # with the armature's own turn stands him up): the root keeps its turn and is set in the world, turned, sized and placed
        self.root = next(o for o in self.objs if o.parent is None)
        M0 = self.root.matrix_world.copy()
        self.set_pose('Aim', 1); bpy.context.view_layer.update()
        hb = self.arm.pose.bones.get('Skeleton_arm_joint_R__3_') or self.arm.pose.bones[-1]
        hw = self.arm.matrix_world @ hb.head
        self.fwd0 = math.atan2(hw.y, hw.x)
        R = mathutils.Matrix.Rotation(math.radians(face_deg) - self.fwd0, 4, 'Z')
        self.root.matrix_world = mathutils.Matrix.Translation((x, y, 0)) @ R @ mathutils.Matrix.Scale(self.k, 4) @ M0

    def set_pose(self, clip, frame):
        import bpy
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

    def key(self, k):
        """the pose at key k: aiming, the kick on his flash key, the low ready, or the body on the ground"""
        if self.pose == 'dead':
            self.set_pose('Fall', 5)
        elif self.pose == 'carry':
            self.set_pose('Carry', 1)
        else:
            kick = self.flash is not None and k == self.flash
            self.set_pose('Aim', 3 if kick else 1)

    def muzzle(self):
        """the gun's muzzle: three quarters of a metre past his right hand along where he faces, at the hand's height"""
        import mathutils
        hb = self.arm.pose.bones.get('Skeleton_arm_joint_R__3_')
        hw = self.arm.matrix_world @ (hb.tail if hb else mathutils.Vector((0, 0, 1.3)))
        a = math.radians(self.face)
        return mathutils.Vector((hw.x + math.cos(a) * 0.75, hw.y + math.sin(a) * 0.75, hw.z + 0.04)), mathutils.Vector((math.cos(a), math.sin(a), 0))

    def head(self):
        import mathutils
        zs = [(o.matrix_world @ mathutils.Vector(c)) for o in self.objs if o.type == 'MESH' for c in o.bound_box]
        return max(zs, key=lambda v: v.z) if zs else mathutils.Vector((self.x, self.y, 1.8))


POSED = None


def build(view):
    import bpy, mathutils
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    W, H = SIZE[view]
    sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = W, H, 100
    sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'
    sc.cycles.max_bounces = 0; sc.cycles.transparent_max_bounces = 12; sc.cycles.use_denoising = False
    sc.cycles.filter_width = 1.2
    sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'None'; sc.view_settings.exposure = 0; sc.view_settings.gamma = 1
    sc.display_settings.display_device = 'sRGB'
    sc.sequencer_colorspace_settings.name = 'Non-Color'
    sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_depth = '16'; sc.render.image_settings.color_mode = 'BW'
    sc.render.film_transparent = False
    world = bpy.data.worlds.new('cold sky'); world.use_nodes = True; world.node_tree.nodes['Background'].inputs[1].default_value = 0.0
    sc.world = world
    rnd = random.Random(52)

    # ---- the ground: the desert yards, the street, its curbs and walks, the cross street ----
    yard = heat_mat('yard', 0.11, var=0.3, scale=0.35)
    asph = heat_mat('asphalt', 0.17, var=0.12, scale=0.8)
    paint = heat_mat('paint', 0.14, var=0.05)
    walk = heat_mat('walk', 0.15, var=0.08, scale=1.5)
    plane('ground', -220, -120, 220, 420, -0.02, yard)
    plane('street', -6, -120, 6, 420, 0.0, asph)
    plane('cross', -220, 58, 220, 70, 0.001, asph)
    for sgn in (-1, 1):
        box('curb%d' % sgn, (sgn * 6.1, 150, 0.07), (0.25, 540, 0.15), walk)
        plane('walk%d' % sgn, min(sgn * 6.2, sgn * 8.2), -120, max(sgn * 6.2, sgn * 8.2), 420, 0.14, walk)
    for y in range(-110, 410, 9):   # the centre line's dashes, half worn away
        if rnd.random() < 0.8: plane('dash%d' % y, -0.08, y, 0.08, y + 3.0, 0.003, paint)

    # ---- the houses: the game's ranch houses behind block walls, both sides, every 19 m; a pool in some back yards ----
    kinds = ['bld_ranch_plain', 'bld_ranch_garage', 'bld_ranch_porch', 'bld_ranch_wing', 'bld_ranch_carport', 'bld_ranch_plain_2s', 'bld_ranch_garage_2s']
    lit_house = (1, 1)   # the one house with somebody still in it: its windows warm
    n = 0
    for sgn in (-1, 1):
        for j, y in enumerate(range(-60, 260, 19)):
            if 58 <= y <= 74: continue
            kd = kinds[(j * 3 + (sgn > 0)) % len(kinds)]
            objs = inst(M + kd + '.glb')
            mul = 1.0 + rnd.uniform(-0.08, 0.08)
            warm_up(objs, mul=mul)
            if (sgn, j) in ((1, 3),):   # somebody home, a fire inside: the glass reads warm
                for o in objs:
                    for sl in o.material_slots:
                        if sl.material and 'glass' in sl.material.name.lower():
                            key = 'Lglass'
                            if key not in _MATS: _MATS[key] = heat_mat('heat_lit_glass', 0.62, var=0.3)
                            sl.material = _MATS[key]
            place(objs, (sgn * 19.0, y, 0), rot_deg=(90 if sgn < 0 else -90) + rnd.choice((0, 0, 180 * 0)))
            n += 1
            # the block wall along the front of the lot, broken where a gate was
            for xx in (13.4, 19.4, 25.4, 31.4):   # the block wall between this lot and the next, the valley's way
                w = inst(M + 'wall.glb'); warm_up(w); place(w, (sgn * xx, y + 9.5, 0), rot_deg=0)
            if rnd.random() < 0.45:
                p = inst(P + 'suburbs_pool.glb'); warm_up(p); place(p, (sgn * 31.0, y, 0), rot_deg=90)
            if rnd.random() < 0.35:
                p = inst(P + 'golf_dead_palm.glb'); warm_up(p, mul=0.75); place(p, (sgn * 12.5, y + rnd.uniform(-5, 5), 0), rot_deg=rnd.uniform(0, 360))
        # dead streetlights along the walk
        for y in range(-50, 260, 32):
            s = inst(M + 'streetlight.glb'); warm_up(s); place(s, (sgn * 7.4, y + (8 if sgn > 0 else 0), 0), rot_deg=(180 if sgn > 0 else 0))
    st = inst(M + 'stop_sign.glb'); warm_up(st); place(st, (7.0, 57.0, 0), rot_deg=180)
    # cars left at the curb when the gas ran out: cold
    for (x, y, r) in ((-4.6, -8.0, 92), (4.7, 44.0, 87), (-4.8, 51.0, 270), (4.6, 95.0, 90), (-4.7, 120.0, 268)):
        c = inst(M + 'wreck.glb'); warm_up(c, mul=0.85); place(c, (x, y, 0.0), rot_deg=r)   # CARS ONE 12/14: the real car stands on its own wheels (the box car sat 0.17 m low)

    # ---- the barricade: the burning car across the street, the barrier, the sandbags, the carts and the tyres ----
    burn = inst(M + 'wreck.glb'); warm_up(burn, mul=2.6); place(burn, (0.2, 25.2, 0.0), rot_deg=8)
    for (o, x, y, r) in ((M + 'barrier.glb', -4.2, 24.6, 4), (M + 'sandbags.glb', 4.4, 24.8, -6), (M + 'tyres.glb', -6.6, 25.4, 0),
                         (M + 'cart.glb', 2.6, 23.8, 30), (M + 'cart.glb', 3.4, 24.2, -20), (M + 'cart.glb', -2.7, 23.9, 70),
                         (M + 'oil_drum.glb', -5.2, 32.6, 0), (M + 'dumpster.glb', 6.8, 27.0, 90)):
        ob = inst(o); warm_up(ob); place(ob, (x, y, 0), rot_deg=r)
    # ---- the prize: a pallet of car batteries in the road between them ----
    pal = heat_mat('pallet', 0.15, var=0.2); bat = heat_mat('battery', 0.19, var=0.08)
    box('pallet', (1.2, 18.6, 0.07), (1.2, 1.0, 0.14), pal, rot=12)
    for i in range(4):
        for j in range(3):
            for l in range(2):
                box('bat%d%d%d' % (i, j, l), (1.2 + (i - 1.5) * 0.29 * math.cos(0.21) - (j - 1) * 0.3 * math.sin(0.21),
                                             18.6 + (i - 1.5) * 0.29 * math.sin(0.21) + (j - 1) * 0.3 * math.cos(0.21), 0.24 + l * 0.2),
                    (0.26, 0.17, 0.19), bat, rot=12)

    # ---- the men ----
    men = []
    for (x, y, pose, fk, mdl) in OURS:
        men.append(('ours', Man(mdl, x, y, 90 + rnd.uniform(-6, 6), pose, fk)))
    for (x, y, pose, fk, mdl) in THEIRS:
        men.append(('theirs', Man(mdl, x, y, -90 + rnd.uniform(-8, 8), pose, fk)))
    for (x, y, hd, mdl, w) in DEAD:
        men.append(('dead', Man(mdl, x, y, hd, 'dead', None, warmth=w)))

    # ---- the fire: tongues of flame from the wreck and the drum, a warm plume of gas above, all looping on the bar ----
    fire = []
    flame_mat = heat_mat('flame', 3.2, var=0.45, scale=6.0, face=0.1)
    for i in range(11):   # tongues out of the cab and the engine bay, tall and thin, never a ball
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=1, location=(0, 0, 0)); f = bpy.context.active_object
        cx = 0.2 + rnd.uniform(-1.7, 1.7); cy = 25.2 + rnd.uniform(-0.35, 0.35); cz = 0.75 + rnd.uniform(0, 0.35)
        f.data.materials.append(flame_mat); fire.append((f, (cx, cy, cz), rnd.uniform(0.12, 0.26), rnd.uniform(1.6, 3.0), rnd.uniform(0, TAU)))
    for i in range(5):
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=1, location=(0, 0, 0)); f = bpy.context.active_object
        f.data.materials.append(flame_mat); fire.append((f, (-5.2 + rnd.uniform(-0.15, 0.15), 32.6 + rnd.uniform(-0.15, 0.15), 1.05), rnd.uniform(0.12, 0.2), rnd.uniform(0.3, 0.6), rnd.uniform(0, TAU)))
    plume = []
    pm = bpy.data.materials.new('plume'); pm.use_nodes = True; nt = pm.node_tree; nt.nodes.clear(); Lk = nt.links.new
    o_ = nt.nodes.new('ShaderNodeOutputMaterial'); mix = nt.nodes.new('ShaderNodeMixShader'); tr = nt.nodes.new('ShaderNodeBsdfTransparent')
    em = nt.nodes.new('ShaderNodeEmission'); em.inputs['Strength'].default_value = 0.28 * S
    tc = nt.nodes.new('ShaderNodeTexCoord'); nz = nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 1.4; nz.inputs['Detail'].default_value = 5
    Lk(tc.outputs['Object'], nz.inputs['Vector']); grd = nt.nodes.new('ShaderNodeTexGradient'); grd.gradient_type = 'SPHERICAL'
    Lk(tc.outputs['Object'], grd.inputs['Vector'])
    mm = nt.nodes.new('ShaderNodeMath'); mm.operation = 'MULTIPLY'; Lk(nz.outputs['Fac'], mm.inputs[0]); Lk(grd.outputs['Fac'], mm.inputs[1])
    mm2 = nt.nodes.new('ShaderNodeMath'); mm2.operation = 'MULTIPLY'; Lk(mm.outputs[0], mm2.inputs[0]); mm2.inputs[1].default_value = 1.6
    Lk(mm2.outputs[0], mix.inputs[0]); Lk(tr.outputs[0], mix.inputs[1]); Lk(em.outputs[0], mix.inputs[2]); Lk(mix.outputs[0], o_.inputs['Surface'])
    pm.blend_method = 'BLEND' if hasattr(pm, 'blend_method') else None

    # ---- the shots: a flash at the muzzle and a streak of tracer toward the other side, made once and moved per key ----
    flash_mat = heat_mat('muzzle', 16.0, var=0.2, scale=8.0, face=0.0)
    trace_mat = heat_mat('tracer', 7.0, var=0.0, face=0.0)
    shots = []
    for side, m in men:
        if m.flash is None: continue
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=0.3, location=(0, 0, -50)); fl = bpy.context.active_object; fl.data.materials.append(flash_mat)
        bpy.ops.mesh.primitive_cylinder_add(vertices=6, radius=0.035, depth=1.0, location=(0, 0, -50)); tc_ = bpy.context.active_object; tc_.data.materials.append(trace_mat)
        shots.append((side, m, fl, tc_))
    # every gun: a dark bar from his hand (metal at night is cold)
    gun_mat = heat_mat('gun', 0.12, var=0.05, face=0.2)
    guns = []
    for side, m in men:
        if m.pose == 'dead': continue
        bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, -50)); g = bpy.context.active_object; g.scale = (0.95, 0.05, 0.08)
        g.data.materials.append(gun_mat); guns.append((m, g))

    cam_data = bpy.data.cameras.new('drone'); cam_data.lens = CAM[view]['lens']; cam_data.sensor_width = 36
    cam_data.sensor_fit = 'HORIZONTAL' if view == 'wide' else 'VERTICAL'
    if view == 'tall': cam_data.sensor_height = 36
    cam = bpy.data.objects.new('drone', cam_data); sc.collection.objects.link(cam); sc.camera = cam
    return dict(sc=sc, cam=cam, men=men, fire=fire, plume=plume, shots=shots, guns=guns)


def aim_cam(cam, loc, look, roll=0.0):
    import mathutils
    cam.location = mathutils.Vector(loc)
    d = mathutils.Vector(look) - mathutils.Vector(loc)
    q = d.to_track_quat('-Z', 'Y'); cam.rotation_mode = 'QUATERNION'
    cam.rotation_quaternion = q @ mathutils.Quaternion((0, 0, 1), math.radians(roll))


def key(B, view, k):
    """set every moving thing at key k of the bar (k = 0..11; all of it periodic over the bar, so key 12 is key 0)"""
    import bpy, mathutils
    th = TAU * k / KEYS
    c = CAM[view]
    lx, ly, lz = c['loc']
    # the drone holds station in the wind: a small loop, a little roll, the same place every bar
    aim_cam(B['cam'], (lx + 0.32 * math.cos(th), ly + 0.22 * math.sin(2 * th), lz + 0.12 * math.sin(th)),
            (c['look'][0] + 0.10 * math.sin(th), c['look'][1], c['look'][2]), roll=0.35 * math.sin(th + 0.8))
    for side, m in B['men']:
        m.key(k)
    bpy.context.view_layer.update()
    for m, g in B['guns']:
        mz, fw = m.muzzle()
        g.location = mz - fw * 0.48; g.rotation_mode = 'XYZ'; g.rotation_euler = (0, 0, math.atan2(fw.y, fw.x))
    for (f, (cx, cy, cz), r, hh, ph) in B['fire']:
        u = math.sin(th * 2 + ph) * 0.5 + 0.5; v = math.sin(th * 3 + ph * 1.7)
        f.location = (cx + 0.06 * v, cy, cz + 0.35 * u * hh * r * 3)
        f.scale = (r * (0.75 + 0.35 * u), r * (0.75 + 0.35 * u), r * hh * (1.1 + 0.8 * u))
    for (f, i) in B['plume']:
        rise = ((i + k / KEYS) % 7) / 7.0
        f.location = (0.2 + 0.9 * rise + 0.12 * math.sin(th + i), 25.6 + 1.5 * rise, 2.2 + 7.5 * rise)
        s = 1.0 + 2.2 * rise; f.scale = (s, s, s * 1.3)
    tgt = {'ours': [m for s, m in B['men'] if s == 'theirs' and m.pose != 'dead'], 'theirs': [m for s, m in B['men'] if s == 'ours' and m.pose != 'dead']}
    for side, m, fl, tr in B['shots']:
        lit = (k == m.flash); after = (k == (m.flash + 1) % KEYS)
        mz, fw = m.muzzle()
        if lit:
            fl.location = mz + fw * 0.35; fl.rotation_mode = 'QUATERNION'; fl.rotation_quaternion = fw.to_track_quat('Z', 'Y'); fl.scale = (1.0, 1.0, 2.2)
        else:
            fl.location = (0, 0, -50)
        if lit or after:
            others = tgt[side]; t = others[(KEYS + m.flash) % len(others)].head() if others else mz + fw * 20
            d = (t - mz); dl = d.length; dn = d.normalized()
            a, b = (2.0, 6.0) if lit else (8.0, 13.0)
            b = min(b, dl - 0.5); a = min(a, b - 0.5)
            mid = mz + dn * ((a + b) / 2); tr.location = mid
            tr.rotation_mode = 'QUATERNION'; tr.rotation_quaternion = dn.to_track_quat('Z', 'Y'); tr.scale = (1, 1, max(0.2, b - a))
        else:
            tr.location = (0, 0, -50)


def project(B, view):
    """where the other crew stands in the picture (their boxes ride the picture), and where your men stand"""
    from bpy_extras.object_utils import world_to_camera_view
    import mathutils
    sc, cam = B['sc'], B['cam']; out = {'theirs': [], 'ours': [], 'dead': []}
    for side, m in B['men']:
        hd = m.head(); ft = mathutils.Vector((m.x, m.y, 0))
        a = world_to_camera_view(sc, cam, hd); b = world_to_camera_view(sc, cam, ft)
        out[side].append([round(a.x, 4), round(1 - a.y, 4), round(b.x, 4), round(1 - b.y, 4)])
    return out


def render(view, out, samples=16, one=None):
    import bpy
    os.makedirs(out, exist_ok=True)
    B = build(view)
    B['sc'].cycles.samples = samples
    B['sc'].render.threads_mode = 'FIXED'; B['sc'].render.threads = int(os.environ.get('FD_THREADS', '2'))   # two views at once on four cores
    proj = {}
    for k in (range(KEYS) if one is None else [one]):
        key(B, view, k)
        B['sc'].render.filepath = os.path.join(out, '%s_%02d.png' % (view, k))
        bpy.ops.render.render(write_still=True)
        proj[k] = project(B, view)
        print('KEY', view, k, flush=True)
    json.dump(proj, open(os.path.join(out, '%s_proj.json' % view), 'w'))


# ------------------------------------------------------------------------------------------------ the medium (numpy + Pillow)
def post(view, out, dst):
    """the thermal core's own picture: auto gain over the bar (it dips on a flash), the core's halo, column stripes, noise, the
    codec's blocks; then the reticle and the boxes on the other crew, which ride the picture"""
    import numpy as np
    from PIL import Image, ImageDraw, ImageFilter
    W, H = SIZE[view]
    raw = [np.asarray(Image.open(os.path.join(out, '%s_%02d.png' % (view, k))), dtype=np.float64) / 65535.0 for k in range(KEYS)]
    proj = json.load(open(os.path.join(out, '%s_proj.json' % view)))
    rnd = np.random.default_rng(52)
    col = rnd.normal(0, 1, (1, W)); col = np.convolve(col[0], np.ones(3) / 3, mode='same')[None, :]   # the column stripes, fixed
    frames = []
    enc = lambda v: (12.92 * v) if v <= 0.0031308 else (1.055 * v ** (1 / 2.4) - 0.055)   # the render's own sRGB curve
    lo = enc(0.07 * S); hi0 = enc(0.80 * S)   # the window: a cold yard at the bottom, a man's body at the top
    for k in range(KEYS):
        x = raw[k]
        # AGC: when a flash fills part of the window the camera pulls its gain and the whole street dims for that key
        flash = float(np.mean(x > enc(2.5 * S)))
        hi = hi0 * (1.0 + min(0.22, 60.0 * flash))
        y = np.clip((x - lo) / (hi - lo), 0, None)
        y = y ** 0.72
        # the halo: a hard unsharp mask at a wide radius, the dark ring round anything hot, the glow on the hottest
        img = Image.fromarray(np.clip(y * 255, 0, 255).astype(np.uint8))
        blur = np.asarray(img.filter(ImageFilter.GaussianBlur(radius=max(W, H) / 90)), dtype=np.float64) / 255.0
        y = y + 0.55 * (y - blur)
        glow = np.asarray(Image.fromarray(np.clip((y - 0.85) * 255 * 3, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(radius=max(W, H) / 110)), dtype=np.float64) / 255.0
        y = y + 0.55 * glow
        # the core's noise: fixed column stripes and per-key grain, and the optics' shading (the centre a touch cooler)
        yy, xx = np.mgrid[0:H, 0:W]; r = np.hypot((xx - W / 2) / (W / 2), (yy - H / 2) / (H / 2))
        y = y * (0.93 + 0.07 * np.clip(r, 0, 1)) - 0.07 * np.clip((r - 0.85) / 0.5, 0, 1) ** 2   # the optics' shading, soft to the corners
        y = y + 0.014 * col + rnd.normal(0, 0.016, (H, W))
        g = np.clip(y, 0, 1)
        im = Image.fromarray((g * 255).astype(np.uint8)).convert('RGB')
        # the codec: a downlink at a low rate (real JPEG blocks)
        import io
        buf = io.BytesIO(); im.save(buf, 'JPEG', quality=62); buf.seek(0); im = Image.open(buf).convert('RGB')
        frames.append(im)
    # the reticle and the boxes (white with a black edge, the OSD's own way)
    U = W / (768.0 if view == 'wide' else 432.0)   # the reticle grows with the picture
    for k in range(KEYS):
        im = frames[k]; d = ImageDraw.Draw(im)
        def line(a, b, w=None):
            w = w or max(1, int(round(U)))
            d.line([a, b], fill=(0, 0, 0), width=w + 2); d.line([a, b], fill=(255, 255, 255), width=w)
        cx, cy = W // 2, H // 2; gap, arm = int(6 * U), int(18 * U)
        for (dx, dy) in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            line((cx + dx * gap, cy + dy * gap), (cx + dx * (gap + arm), cy + dy * (gap + arm)))
        # the four corner brackets of the field
        m, L = int((18 if view == 'wide' else 16) * U), int(22 * U)
        for (sx, sy) in ((m, m + int(30 * U)), (W - m, m + int(30 * U)), (m, H - m - int(40 * U)), (W - m, H - m - int(40 * U))):
            ex = 1 if sx < W / 2 else -1; ey = 1 if sy < H / 2 else -1
            line((sx, sy), (sx + ex * L, sy)); line((sx, sy), (sx, sy + ey * L))
        # the heading tape's ticks along the top (the drone turning a little in the wind moves them)
        off = int(6 * U * math.sin(TAU * k / KEYS))
        for i in range(-12, 13):
            x0 = cx + int(i * 22 * U) + off
            if 40 * U < x0 < W - 40 * U: line((x0, int(36 * U)), (x0, int(36 * U) + int((8 if i % 3 == 0 else 4) * U)))
        # the boxes on the other crew: one box round the group, a small one on each man (one in three skipping a key: the tracker
        # losing and finding them)
        P = proj[str(k)]
        th = P['theirs']
        if th:
            xs = [p[0] * W for p in th] + [p[2] * W for p in th]; ys = [p[1] * H for p in th] + [p[3] * H for p in th]
            bx0, by0, bx1, by1 = min(xs) - 10 * U, min(ys) - 10 * U, max(xs) + 10 * U, max(ys) + 8 * U
            q = 12 * U
            for (a, b) in (((bx0, by0), (bx0 + q, by0)), ((bx0, by0), (bx0, by0 + q)), ((bx1, by0), (bx1 - q, by0)), ((bx1, by0), (bx1, by0 + q)),
                           ((bx0, by1), (bx0 + q, by1)), ((bx0, by1), (bx0, by1 - q)), ((bx1, by1), (bx1 - q, by1)), ((bx1, by1), (bx1, by1 - q))):
                line(a, b)
            for i, p in enumerate(th):
                if (i + k) % 5 == 0: continue
                hx, hy, fx, fy = p[0] * W, p[1] * H, p[2] * W, p[3] * H
                s = max(4 * U, (fy - hy) * 0.35)
                for wdt in range(max(1, int(round(U)))): d.rectangle([hx - s - wdt, hy - 2 * U - wdt, hx + s + wdt, fy + U + wdt], outline=(255, 255, 255))
        frames[k] = im
    # ONE PICTURE A KEY (ask row 1168, 12/14): the HD keys as one 4608 x 3456 sheet did not play on his phone; each key is its own
    # file, <dst without .webp>_NN.webp (tools/bohemia_coordinator_fight_load_keys.py); every key kept for THE BOOK's screen
    for k, im in enumerate(frames): im.save(os.path.join(out, '%s_post_%02d.png' % (view, k)))
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    from bohemia_coordinator_fight_load_keys import write_keys
    files = write_keys(frames, dst[:-5] if dst.endswith('.webp') else dst, 72)
    print('WROTE', len(files), 'keys', sum(os.path.getsize(f) for f in files), files[0])
    # the page's words and where the other crew's box rides in each key (the label sits on its top edge), into fight_drone.json
    js = os.path.join(os.path.dirname(os.path.abspath(dst)), 'drone.json')
    try: J = json.load(open(js))
    except Exception: J = {}
    J.setdefault('_why', 'VAMILY rule 641 (ask row 1148): THE LAST POLICE DRONE, the fight\'s own loading screen; made by '
                 'tools/bohemia_coordinator_the_last_police_drone.py; the words are draft:true attempts for WORDS (the page draws them)')
    J['keys'] = KEYS; J['beat_ms'] = 500; J['count'] = len(THEIRS)
    J.setdefault('frame', {})[view] = [W, H]; J.pop('grid', None)
    J.setdefault('words', {'draft': True, 'unit': 'BOHEMIA PD  AIR 2', 'patrol': 'PATROL 0447  CONTRACT LAPSED', 'mode': 'WHT HOT',
                           'zoom': 'NFOV  4.0x', 'dispatch': 'DISPATCH: 10-71 SHOTS FIRED', 'nounits': 'NO UNITS AVAILABLE',
                           'heat': 'HEAT SIGNATURES', 'uplink': 'UPLINK', 'lost': 'SIGNAL LOST', 'batt': 'BATT', 'where': '36.1699N  115.1398W'})
    box = []
    for k in range(KEYS):
        th = proj[str(k)]['theirs']
        xs = [p[0] for p in th] + [p[2] for p in th]; ys = [p[1] for p in th] + [p[3] for p in th]
        box.append([round((min(xs) + max(xs)) / 2, 4), round(min(ys) - 10.0 * U / H, 4)])
    J.setdefault('box', {})[view] = box
    json.dump(J, open(js, 'w'), indent=1)


if __name__ == '__main__':
    a = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else sys.argv[1:]
    cmd, view, out = a[0], a[1], a[2]
    if cmd == 'render':
        POSED = a[a.index('--posed') + 1] if '--posed' in a else os.path.join(out, 'posed')
        smp = int(a[a.index('--samples') + 1]) if '--samples' in a else 16
        one = int(a[a.index('--one') + 1]) if '--one' in a else None
        render(view, out, smp, one)
        os._exit(0)   # bpy's own exit can crash after the files are written
    elif cmd == 'post':
        post(view, out, a[3])
