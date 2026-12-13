#!/usr/bin/env python3
"""BOHEMIA -- COOK ELEVEN, THE NIGHT WATER: MORE OF THE INTAKE (VAMILY rule 617; ask row 1084; Paolo 12/12: 'that nighttime water
with like a light in it, like that Lake Mead intake, is really, really good looking... we can lean into that'; 12/13: 'Go crazy').

THE RECIPE IS THE INTAKE'S (records/BOHEMIA_COOK_ELEVEN_THE_NIGHT_WATER_12_13_26.md section 2): UI 6's camera feeds pipe
(tools/bohemia_ui_the_camera_feeds.py), imported, never edited, the intake (its scene 'd') untouched. Every new feed is a real place of
the valley by its water, at NIGHT, with ONE LIGHT ON THE WATER and the rest held dark; the game's own models in metres; near-black
glossy water whose noise slides each key so the light's column crawls; Cycles on the CPU; the master rig's SOURCE PASS on everything
but the water and the lights (the intake kept its lake out of it: the pass makes a surface matte); then the feeds' own post: the sky
behind the film, the POPULATION SNAP to the prop palette, and THE MEDIUM baked into every picture by the feeds' own medium()
(the tube bloom that drags a light along its line, the interlace, the tape). Same sizes (432 x 768 tall, 768 x 432 wide, each its own
composition, never a crop), same sheet (frames stacked, WEBP 80).

  k  THE MARINA        Lake Mead's marina: houseboats on a dock that kept stepping down after the lake; one solar lamp at the dock's end
                       still lit, its warm column on the black water; a bass boat swamped at its slip. Colour CCTV on the office pole.
  l  THE TAILRACE      below the dam in Black Canyon: the Colorado black and moving, the powerhouse low on the river with one window still
                       lit, its light torn up by the current; the dam's face going up into the dark. The river gauge's camera.
  m  THE TUNNEL        the flood channel under the Strip where people really lived: storm water running out of a culvert's mouth, and in
                       the dark of it one lantern on a crate (somebody's home); a cart on its side in the water. A camcorder on the ledge.
  n  THE LAKE OUT FRONT the Strip's dead fountain lake in front of a dark casino: still black water, the nozzles dead in their rows, one
                       light still burning UNDER the water. The casino roof's colour camera.
  o  THE POOL          a motel on the old Boulevard: the pool's one light still on under green water, a white chair on the bottom, the
                       doors in a row. Colour CCTV on the motel's corner.
  p  LAKE BOHEMIA      Henderson's private lake (Lake Las Vegas; the game's LAKE BOHEMIA, whose concierge says 'the eye in the sky still
                       watches the boardwalk'): the empty resort across the still water, its bridge, one window lit up there and its
                       reflection long across the lake. The resort's grey camera, the intake's sibling.
  q  THE SHORELINE     the lakebed the water left: cracked mud down to the low lake and a rusted barrel standing in it, found when the
                       water went (Lake Mead, 2022); a trail camera's infrared flash on the wet edge.
  (r, tried and dropped: THE WEIR and then THE UNDERPASS, five versions between them; neither put its light on the water the way
   the intake does, and a fourth version means stop. records/BOHEMIA_COOK_ELEVEN_THE_NIGHT_WATER_12_13_26.md section 5.)

REUSE CHECK: the intake's own pipe is USED, imported as a module (tools/bohemia_ui_the_camera_feeds.py: SIZE, KEYS, medium()), and
the master rig's source pass and population (tools/bohemia_direction_master_rig.py); every object is the game's own model
(reference/models/bohemia and its fight_props: marina_houseboat, marina_cruiser, marina_bass_boat, shore_dock, shore_buoys, lamp,
wash_culvert, wash_cart, wash_jam, tunnel_camp_a, golf_dead_palm, bld_tower_casino, bld_casino, bld_motel, bld_motel_sign, bld_church,
bld_chapel, strip_bridge, oil_drum, streetlight, cover_rock_*); nothing from the banks/ folder fit a 3-D night render (they are 2-D
tile packs), so no bank is opened; the canyon walls, the dam, the basins and the step are plain blocks as the intake's walls were.

REFERENCE CHECK: AH-01 (the analog horror bible: the ordinary frame with one wrong thing, the still camera, the light that was there),
AH-02 (the real dead broadcast: a security camera's grey and interlace, a camcorder's tape, a trail camera's infrared), BLDG-04 (the
Strip's pool and fountain race: the casino's lake out front). Each place checked against the real one: Lake Mead's marinas chasing the
water down (Callville Bay, Echo Bay's dry ramps), Hoover Dam's powerhouse wings at the river below the face, the Las Vegas flood
channels and the people living in them, a Boulevard motel's pool, Lake Las Vegas's resort village and its bridge, the barrels found in
the lakebed in 2022.

Run with Blender's Python (bpy 4.2, Python 3.11; `python3.11 -m venv v && v/bin/pip install bpy==4.2.0 numpy pillow`):
    <venv>/bin/python tools/bohemia_cook_eleven_the_night_water.py <k..q> <tall|wide> <out_dir> [--samples 32 --one K --preview]
then (any Python with numpy and Pillow):
    python3 tools/bohemia_cook_eleven_the_night_water.py --post <k..q> <tall|wide> <out_dir> slices/crashbox/feed_<x>_<tall|wide>.webp
"""
import os, sys, math, json, random

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
import bohemia_ui_the_camera_feeds as CF   # the intake's own pipe: its sizes, its bar, its medium

M = os.path.join(ROOT, 'reference/models/bohemia/')
P = M + 'fight_props/'
KEYS, SIZE = CF.KEYS, CF.SIZE
PROOF = os.path.join(ROOT, 'records/target/cook_eleven')

# each feed: its camera's medium (the feeds' own kinds), its sky (top, horizon, stars, the horizon's own thing), and the readout the
# title prints on it (the feeds' own fields: a security camera prints its number and place, a camcorder REC and its battery)
FEEDS = {
    'k': dict(name='THE MARINA', medium='cctv_colour', sky=((5, 7, 13), (18, 18, 26), 90, 'ridge'), top_left='cam', cam='CAM 04', place='MARINA · DOCK C', reading='signal', corner='clock', tear=True,
              what="the marina's pole camera: houseboats on a dock that kept stepping down after the lake, one solar lamp at the dock's end still lit on the black water, a bass boat swamped at its slip"),
    'l': dict(name='THE TAILRACE', medium='cctv', sky=((5, 7, 13), (14, 16, 22), 70, None), top_left='cam', cam='GAUGE 2', place='TAILRACE · RIVER', reading='signal', corner='clock', tear=True,
              what="the river gauge's camera below the dam: the Colorado black and moving in the canyon, the powerhouse with one window still lit, its light torn up by the current"),
    'm': dict(name='THE TUNNEL', medium='vhs_cold', sky=((4, 6, 12), (12, 13, 18), 30, None), top_left='rec', reading='battery', corner='counter',
              what="a camcorder left on the flood channel's ledge: storm water running out of a culvert's mouth, one lantern on a crate in the dark of it, somebody's home"),
    'n': dict(name='THE LAKE OUT FRONT', medium='cctv_colour', sky=((5, 6, 11), (16, 15, 20), 40, None), top_left='cam', cam='CAM 31', place='LAKE · NORTH', reading='signal', corner='clock', tear=True,
              what="a casino roof's camera over its dead fountain lake: the nozzles dead in their rows, one light still burning under the water, the dark tower across the boulevard"),
    'o': dict(name='THE POOL', medium='cctv_colour', sky=((5, 6, 11), (15, 14, 18), 30, None), top_left='cam', cam='CAM 02', place='POOL', reading='signal', corner='clock', tear=True,
              what="a motel's camera over its pool: the pool light still on under green water, a white chair on the bottom, the doors in a row"),
    'p': dict(name='LAKE BOHEMIA', medium='cctv', sky=((5, 7, 14), (16, 18, 26), 110, 'ridge'), top_left='cam', cam='CAM 09', place='LAKE · BOARDWALK', reading='signal', corner='clock', tear=True,
              what="the resort's own camera on Lake Bohemia (Lake Las Vegas): the empty resort across the still water, its bridge, one window lit up there and its reflection long across the lake"),
    'q': dict(name='THE SHORELINE', medium='vhs_cold', sky=((4, 6, 12), (14, 15, 20), 80, None), top_left='rec', reading='battery', corner='counter',
              what="a camcorder across a cove of the low lake: a rusted barrel standing in the cracked mud where the water left it, and the work light somebody left on beside it"),
}
# THE PLACES BY THE WATER (the map's own names): each opens with its own camera across the top of its card (slices/bohemia_place_visits.js
# nightBand). THE INTAKE shows the intake itself, untouched.
PLACES = {'THE INTAKE': 'd', 'HOOVER DAM': 'l', 'BOULDER BEACH': 'k', 'CALLVILLE BAY': 'k', 'BOHEMIA BAY': 'q', 'ECHO BAY': 'q', 'LAKE BOHEMIA': 'p'}
FRAMES = {k: (6 if f['medium'] in ('cctv', 'ir', 'cctv_colour') else 12) for k, f in FEEDS.items()}
GLINTS = {'k': 96}   # scene -> samples with the denoiser off (the glints are the picture; the medium's own smear does the rest)


def opt(k, d):
    a = sys.argv
    return type(d)(a[a.index(k) + 1]) if k in a else d


# =====================================================================================================================
# THE RENDER (Blender): the intake's film, the intake's water, one light
# =====================================================================================================================
def render(scene, orient, out):
    import bpy, mathutils
    W, H = SIZE[orient]
    SAMPLES, PREVIEW, ONE = opt('--samples', 32), '--preview' in sys.argv, opt('--one', -1)
    import bohemia_direction_master_rig as RIG
    sys.argv = [sys.argv[0]]
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    V = mathutils.Vector
    TALL = orient == 'tall'
    meshes = []   # what the source pass dresses (never the water, never a light's glass)

    def imp(path, loc, rz=0.0, s=1.0, rx=0.0, ry=0.0, dress=True, dim=1.0):
        before, mats0 = set(bpy.data.objects), set(bpy.data.materials)
        bpy.ops.import_scene.gltf(filepath=path)
        new = [o for o in bpy.data.objects if o not in before]
        if dim != 1.0:
            for m in bpy.data.materials:
                if m in mats0 or not m.use_nodes: continue
                bs = next((n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None)
                if bs and not bs.inputs['Base Color'].links:
                    c = bs.inputs['Base Color'].default_value; bs.inputs['Base Color'].default_value = (c[0] * dim, c[1] * dim, c[2] * dim, 1)
        root = bpy.data.objects.new('root', None); sc.collection.objects.link(root)
        for o in new:
            if o.parent is None: o.parent = root
        root.location = loc; root.rotation_euler = (math.radians(rx), math.radians(ry), math.radians(rz)); root.scale = (s, s, s)
        if dress: meshes.extend(o for o in new if o.type == 'MESH')
        return root

    def mat(name, rgb, rough=1.0, emit=None, es=0.0):
        m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
        b.inputs['Base Color'].default_value = tuple(rgb) + (1,); b.inputs['Roughness'].default_value = rough
        if emit: b.inputs['Emission Color'].default_value = tuple(emit) + (1,); b.inputs['Emission Strength'].default_value = es
        return m

    def box(name, loc, dims, m, rz=0.0, rx=0.0, ry=0.0, dress=True):
        bpy.ops.mesh.primitive_cube_add(size=1, location=loc); o = bpy.context.active_object; o.name = name
        o.scale = dims; o.rotation_euler = (math.radians(rx), math.radians(ry), math.radians(rz))
        bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
        o.data.materials.append(m)
        if dress: meshes.append(o)
        return o

    def cyl(name, loc, r, d, m, verts=16, rx=0.0, ry=0.0, dress=True):
        bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=r, depth=d, location=loc); o = bpy.context.active_object; o.name = name
        o.rotation_euler = (math.radians(rx), math.radians(ry), 0); o.data.materials.append(m)
        if dress: meshes.append(o)
        return o

    def plane(name, loc, sx, sy, m, rx=0.0):
        bpy.ops.mesh.primitive_plane_add(size=1, location=loc); o = bpy.context.active_object; o.name = name
        o.scale = (sx, sy, 1); o.rotation_euler = (math.radians(rx), 0, 0); bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
        o.data.materials.append(m); return o

    def light(name, kind, loc, energy, rgb, size=0.2, rot=None, spot=None, blend=0.5):
        d = bpy.data.lights.new(name, kind); o = bpy.data.objects.new(name, d); sc.collection.objects.link(o)
        o.location = loc; d.energy = energy; d.color = rgb
        if kind != 'SUN': d.shadow_soft_size = size
        if rot: o.rotation_euler = tuple(math.radians(r) for r in rot)
        if spot: d.spot_size = math.radians(spot); d.spot_blend = blend
        return o, d

    def water(name, rgb, rough, scale, strength, stretch=(1, 1, 1), trans=0.0, detail=2.0):
        """THE INTAKE'S WATER: near-black and glossy, a noise bump on object coordinates the keys slide; stretch draws a current's streaks"""
        m = mat(name, rgb, rough); nt = m.node_tree; b = nt.nodes['Principled BSDF']
        tex = nt.nodes.new('ShaderNodeTexNoise'); tex.inputs['Scale'].default_value = scale; tex.inputs['Detail'].default_value = detail
        bump = nt.nodes.new('ShaderNodeBump'); bump.inputs['Strength'].default_value = strength
        mp = nt.nodes.new('ShaderNodeMapping'); tc = nt.nodes.new('ShaderNodeTexCoord'); mp.inputs['Scale'].default_value = stretch
        nt.links.new(tc.outputs['Object'], mp.inputs['Vector']); nt.links.new(mp.outputs['Vector'], tex.inputs['Vector'])
        nt.links.new(tex.outputs['Fac'], bump.inputs['Height']); nt.links.new(bump.outputs['Normal'], b.inputs['Normal'])
        if trans: b.inputs['Transmission Weight'].default_value = trans; b.inputs['IOR'].default_value = 1.33
        return m, mp

    def emis(m):
        return m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength']

    def look(cam, at):
        d = V(at) - cam.location; cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()

    def shoot(tall, wide):
        loc, at, fov, roll = tall if TALL else wide
        cam.location = loc; look(cam, at)
        if roll: cam.rotation_euler.rotate_axis('Z', math.radians(roll))
        cam_d.sensor_fit = 'VERTICAL'; cam_d.sensor_height = 24.0
        cam_d.lens = 12.0 / math.tan(math.radians(fov) / 2)

    # THE FILM: the intake's (Cycles, CPU, Standard, no blur, transparent film for the sky)
    sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = 12 if PREVIEW else SAMPLES
    sc.cycles.use_denoising = scene not in GLINTS; sc.cycles.max_bounces = 4; sc.cycles.use_light_tree = True
    if scene in GLINTS and not PREVIEW: sc.cycles.samples = max(SAMPLES, GLINTS[scene])
    sc.cycles.transmission_bounces = 6; sc.cycles.caustics_reflective = False; sc.cycles.caustics_refractive = False
    sc.render.resolution_x = W // (2 if PREVIEW else 1); sc.render.resolution_y = H // (2 if PREVIEW else 1); sc.render.resolution_percentage = 100
    sc.render.film_transparent = True; sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'
    sc.render.filter_size = 0.8; sc.render.use_motion_blur = False; sc.render.dither_intensity = 0.0
    sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'None'
    world = bpy.data.worlds.new('night'); sc.world = world; world.use_nodes = True
    bg = world.node_tree.nodes['Background']; bg.inputs[0].default_value = (0.008, 0.010, 0.018, 1); bg.inputs[1].default_value = 1.0
    cam_d = bpy.data.cameras.new('cam'); cam = bpy.data.objects.new('cam', cam_d); sc.collection.objects.link(cam); sc.camera = cam
    cam_d.clip_end = 8000
    moon, moon_d = light('moon', 'SUN', (0, 0, 10), 0.05, (0.62, 0.72, 1.0), rot=(60, 0, 150)); moon_d.angle = math.radians(2)
    R = random.Random(ord(scene))
    rock = lambda: mat('rock', (0.13, 0.085, 0.06))
    conc = lambda v=0.30: mat('concrete', (v, v * 0.97, v * 0.92))

    if scene == 'k':   # THE MARINA: one solar lamp at the dock's end, its column on the black water to the pole camera
        bg.inputs[0].default_value = (0.010, 0.012, 0.022, 1); moon_d.energy = 0.015; moon.rotation_euler = (math.radians(70), 0, math.radians(30))
        wm, wmap = water('lake', (0.010, 0.014, 0.018), 0.02, 2.4, 0.40, detail=4.0); plane('lake', (0, 150, 0), 500, 500, wm)
        # the dock: sections end to end from the left shore out into the bay, the houseboats moored on its far side (the left)
        for k in range(3): imp(P + 'shore_dock.glb', (-9.0, 4 + k * 19.0, -0.15), 90)
        imp(P + 'marina_houseboat.glb', (-16.5, 14, 0), 92); imp(P + 'marina_houseboat.glb', (-17.0, 38, 0), 88)
        imp(P + 'marina_cruiser.glb', (-16.0, 56, 0), 91)
        imp(P + 'marina_bass_boat.glb', (-4.6, 26, -0.75), 95, rx=-9, ry=6)   # swamped at its slip on the open side, the stern under
        imp(P + 'shore_buoys.glb', (8, 44, -0.2), 30); imp(P + 'shore_buoys.glb', (20, 80, -0.2), 70)
        # the far shore: low ridges of dark rock round the bay, and the white ring the lake left on them
        ring = mat('ring', (0.30, 0.29, 0.26))
        for k in range(12):
            x = -220 + k * 40 + R.uniform(-8, 8); y = 300 + R.uniform(-30, 30)
            box('hill', (x, y, 10), (52, 40, 20 + R.uniform(-6, 16)), rock(), R.uniform(-25, 25))
            box('ring', (x, y - 20.3, 1.5), (52, 1.0, 3), ring, R.uniform(-25, 25))
        # THE ONE LIGHT: the dock's last lamp, solar, still lit (the lamp model; its bulb at its arm's end, 0.75 m out, 2.65 up)
        imp(M + 'lamp.glb', (-6.6, 44.0, 0.25), 0)
        bx, by_, bz = -6.6 + 0.75, 44.0 - 0.1, 0.25 + 2.62
        gl = mat('lamp_glass', (1, 0.75, 0.45), 1.0, (1.0, 0.66, 0.32), 150.0)
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.18, location=(bx, by_, bz)); bpy.context.active_object.data.materials.append(gl)   # a solar globe
        lp, lp_d = light('lamp', 'POINT', (bx, by_, bz - 0.05), 4800, (1.0, 0.64, 0.30), 0.18)
        sc.view_settings.exposure = 1.4
        shoot(((2.0, -4.0, 1.9), (-4.5, 44.0, 0.3), 56, 0), ((3.0, -4.0, 1.8), (-4.0, 44.0, 1.1), 38, 0))
        def key(i):
            wmap.inputs['Location'].default_value = (0.02 * i, 0.04 * i, 0.03 * math.sin(i))
            f = 0.55 if i == 4 else 1.0   # the solar cell's charge, dipping once a bar
            lp_d.energy = 4800 * f; emis(gl).default_value = 150.0 * f

    elif scene == 'l':   # THE TAILRACE: the river below the dam, one powerhouse window lit, the current tearing its light
        bg.inputs[0].default_value = (0.010, 0.012, 0.020, 1); moon_d.energy = 0.16; moon.rotation_euler = (math.radians(62), 0, math.radians(250))
        wm, wmap = water('river', (0.010, 0.013, 0.016), 0.06, 3.0, 0.32, stretch=(1.0, 0.18, 1.0), detail=4.0)   # stretched along the flow: a current's streaks
        plane('river', (0, 300, 0), 160, 900, wm)
        canyon = mat('canyon', (0.19, 0.13, 0.09))
        for side in (-1, 1):   # Black Canyon: the walls close and sheer, ragged, running past the dam's ends
            for k in range(13):
                y = -20 + k * 42; x = side * (60 + R.uniform(-6, 10) + (k % 3) * 4 + (12 if y > 400 else 0))
                box('wall', (x + side * 20, y, 100), (46, 46, 200 + R.uniform(-20, 40)), canyon, R.uniform(-6, 6), ry=side * R.uniform(2, 7))
        dam_m = conc(0.26); lift = conc(0.20)
        for k in range(13):   # the dam's face: an arc of slabs, leaning back as it climbs, its ends buried in the walls
            a = math.radians(-36 + k * 6); x = 220 * math.sin(a); y = 480 - 220 * (1 - math.cos(a)) * 0.6
            box('dam', (x, y, 110), (36, 14, 230), dam_m, -math.degrees(a), rx=-12)
            for z in range(20, 220, 24): box('lift', (x, y - 7.3 - (z - 110) * math.tan(math.radians(12)), z), (36, 0.4, 0.5), lift, -math.degrees(a), rx=-12)   # the pour lines
        # the powerhouse wings at the river, both banks, a U at the dam's foot; their windows dark, one lit
        ph = conc(0.30); dark = mat('window_dark', (0.02, 0.02, 0.025), 0.3)
        for side in (-1, 1):
            box('powerhouse', (side * 40, 420, 14), (22, 120, 28), ph)
            for k in range(9):
                for row in (8, 18):
                    box('win', (side * 28.9, 370 + k * 12, row), (0.2, 3.0, 4.0), dark, dress=False)
        lit = mat('window_lit', (1.0, 0.8, 0.55), 1.0, (1.0, 0.74, 0.42), 70.0)
        box('win_lit', (-28.85, 406, 8), (0.2, 3.0, 4.0), lit, dress=False)
        wl, wl_d = light('window', 'AREA', (-28.0, 406, 8), 7000, (1.0, 0.74, 0.42), 3.0, rot=(0, 90, 0))
        box('deck', (0, 360, 1.0), (60, 4, 2), ph)   # the tailrace deck across, low on the river
        sc.view_settings.exposure = 1.9
        shoot(((22, -60, 7), (-10, 380, 40), 50, 0), ((18, -60, 6), (-8, 380, 26), 34, 0))
        def key(i):
            wmap.inputs['Location'].default_value = (0.0, -0.32 * i, 0.04 * math.sin(i))   # the river runs at the camera
            f = 0.45 if i == 8 else 1.0   # the window's light dips once a bar: somebody walks past it
            wl_d.energy = 7000 * f; emis(lit).default_value = 70.0 * f

    elif scene == 'm':   # THE TUNNEL: the flood channel, a sheet of water out of the culvert, one lantern inside
        bg.inputs[0].default_value = (0.006, 0.007, 0.012, 1); moon_d.energy = 0.02; moon.rotation_euler = (math.radians(50), 0, math.radians(170))
        fl = conc(0.22); box('floor', (0, 30, -0.15), (14, 100, 0.3), fl)
        for side in (-1, 1): box('bank', (side * 9.8, 10, 1.6), (6.5, 28, 0.4), fl, ry=side * 38)   # the channel's sloped sides, up to the headwall
        wm, wmap = water('sheet', (0.012, 0.014, 0.016), 0.05, 7.0, 0.28, stretch=(1.0, 0.3, 1.0), detail=3.0)
        plane('sheet', (0, 30, 0.04), 12.5, 100, wm)
        # THE CULVERT: a two-cell concrete box under the road, its headwall stained, each cell 4.4 m wide and 3.2 high, running far back
        hw = conc(0.24)
        for (x0, x1) in ((-12, -4.8), (-0.4, 0.4), (4.8, 12)): box('pier', ((x0 + x1) / 2, 24.5, 3.25), (x1 - x0, 1.0, 6.5), hw)
        box('lintel', (0, 24.5, 4.85), (9.6, 1.0, 3.3), hw)
        box('stain', (0, 23.98, 3.6), (9.6, 0.02, 0.5), mat('stain', (0.08, 0.07, 0.06)))   # the high-water line under the lintel
        inner = conc(0.16)
        for x in (-4.85, -0.35, 0.35, 4.85): box('cellwall', (x, 52, 1.6), (0.1, 54, 3.2), inner)
        box('cellroof', (0, 52, 3.3), (9.8, 54, 0.2), inner)
        box('deck', (0, 30, 6.9), (30, 14, 0.8), conc(0.18))   # the road over it
        box('far', (0, 79, 1.6), (9.8, 0.2, 3.2), mat('black', (0.0, 0.0, 0.0)), dress=False)   # where the cells go on into the dark
        imp(M + 'tunnel_camp_a.glb', (-2.6, 41.0, 0.05), 180, 0.42)   # somebody's home in the left cell: the mattress, the couch, the jugs
        box('crate', (-1.4, 38.4, 0.3), (0.5, 0.5, 0.5), mat('crate', (0.26, 0.18, 0.10)))
        gl = mat('lantern', (1, 0.8, 0.5), 1.0, (1.0, 0.72, 0.38), 80.0); cyl('lantern', (-1.4, 38.4, 0.70), 0.07, 0.22, gl, 10, dress=False)
        ln, ln_d = light('lantern', 'POINT', (-1.4, 38.2, 0.75), 160, (1.0, 0.70, 0.36), 0.05)
        imp(P + 'wash_cart.glb', (1.8, 9.5, 0.1), 40, 1.0, ry=88)   # a cart on its side in the water
        imp(P + 'wash_jam.glb', (5.4, 18.5, 0.0), -20); imp(P + 'wash_sofa.glb', (-6.4, 16.5, 0.9), 70, ry=-30)
        sc.view_settings.exposure = 1.9
        shoot(((-1.0, -2.0, 1.3), (-2.2, 30.0, 1.0), 58, 0), ((-0.4, -2.5, 1.3), (-1.4, 30.0, 1.3), 38, 0))
        base = cam.rotation_euler.copy()
        lev = [R.uniform(0.82, 1.0) for _ in range(KEYS)]
        def key(i):
            wmap.inputs['Location'].default_value = (0.0, -0.09 * i, 0.03 * math.sin(i))   # the water runs out of the dark at the lens
            ln_d.energy = 70 * lev[i]; emis(gl).default_value = 60.0 * lev[i]   # a flame behind glass
            a = 2 * math.pi * i / KEYS   # the camcorder on the ledge does not move; the ledge does, a hair (a truck over the road)
            cam.rotation_euler = (base.x + 0.0015 * math.cos(a), base.y, base.z + 0.0015 * math.sin(a))

    elif scene == 'n':   # THE LAKE OUT FRONT: the dead fountain lake, one light still burning under the water
        bg.inputs[0].default_value = (0.006, 0.007, 0.012, 1); moon_d.energy = 0.0
        box('basin', (0, 70, -1.3), (420, 140, 0.2), mat('basin', (0.22, 0.22, 0.20)))   # the basin's floor, pale concrete under a metre of water
        wm, wmap = water('lake', (0.30, 0.46, 0.40), 0.02, 2.6, 0.16, trans=0.86, detail=3.0)   # the transmission's tint is the base: a murky green
        plane('lake', (0, 70, 0), 420, 140, wm)
        noz = mat('nozzle', (0.16, 0.16, 0.15), 0.6)
        for row, (y0, x0, n, dx) in enumerate(((40, -60, 31, 4.0), (62, -80, 41, 4.0), (88, -50, 26, 4.0))):   # the dead nozzles in their arcs
            for k in range(n):
                x = x0 + k * dx; y = y0 + 0.004 * (x ** 2) * (1 if row != 1 else -0.6)
                cyl('noz', (x, y, -0.4), 0.12, 1.6, noz, 6)
        # THE ONE LIGHT, under the water: a fountain lamp on the basin floor still on, its glow up through the black, the ripples bending it
        gl = mat('underwater', (0.8, 1.0, 0.9), 1.0, (0.70, 1.0, 0.86), 60.0); cyl('lamp', (-4.0, 30.6, -1.15), 0.7, 0.12, gl, 24, dress=False)
        ul, ul_d = light('under', 'POINT', (-4.0, 30.6, -0.95), 9000, (0.70, 1.0, 0.86), 0.6)
        box('balustrade', (0, 0.8, 0.9), (420, 0.8, 1.0), conc(0.40))
        for k in range(40): box('baluster', (-80 + k * 4.1, 0.8, 0.45), (0.35, 0.35, 0.9), conc(0.36))
        for (x, y) in ((-40, 6), (30, 8), (-60, 30), (52, 34)): imp(P + 'golf_dead_palm.glb', (x, y, 0.3), R.uniform(0, 360), 1.4)
        imp(M + 'bld_tower_casino.glb', (8, 340, 0), 180, 4.6, dim=0.3); imp(M + 'bld_casino.glb', (-70, 205, 0), 170, 2.4, dim=0.3)
        box('boulevard', (0, 170, -0.05), (400, 30, 0.1), mat('asphalt', (0.05, 0.05, 0.05)))
        sc.view_settings.exposure = 1.3
        shoot(((-6, -16, 21), (-3, 80, 4), 56, 0), ((-8, -18, 19), (-3, 70, 1), 38, 0))
        def key(i):
            wmap.inputs['Location'].default_value = (0.02 * i, 0.03 * i, 0.03 * math.sin(i))
            f = 0.7 if i in (4,) else 1.0
            ul_d.energy = 9000 * f; emis(gl).default_value = 60.0 * f

    elif scene == 'o':   # THE POOL: a motel pool, its one light on under green water
        bg.inputs[0].default_value = (0.008, 0.009, 0.014, 1); moon_d.energy = 0.04; moon.rotation_euler = (math.radians(60), 0, math.radians(200))
        deck = mat('deck', (0.24, 0.22, 0.19)); tile = mat('tile', (0.42, 0.50, 0.50), 0.6)
        L0, W0, D0 = 12.0, 6.0, 2.0   # the pool: 12 m by 6, two deep, its shell in pale tile
        for (cx, cy, sx, sy) in ((0, 10 - W0 / 2 - 4, 40, 8), (0, 10 + W0 / 2 + 6, 40, 12), (-L0 / 2 - 10, 10, 20, W0), (L0 / 2 + 10, 10, 20, W0)):
            box('deck', (cx, cy, -0.1), (sx, sy, 0.2), deck)
        box('floor', (0, 10, -D0), (L0, W0, 0.1), tile)
        for (cx, cy, sx, sy) in ((0, 10 - W0 / 2, L0, 0.1), (0, 10 + W0 / 2, L0, 0.1), (-L0 / 2, 10, 0.1, W0), (L0 / 2, 10, 0.1, W0)):
            box('wall', (cx, cy, -D0 / 2), (sx, sy, D0), tile)
        box('coping', (0, 10 - W0 / 2 - 0.2, 0.02), (L0 + 0.8, 0.4, 0.06), conc(0.55)); box('coping', (0, 10 + W0 / 2 + 0.2, 0.02), (L0 + 0.8, 0.4, 0.06), conc(0.55))
        wm, wmap = water('pool', (0.20, 0.42, 0.32), 0.03, 3.5, 0.10, trans=0.9)
        plane('pool', (0, 10, -0.18), L0, W0, wm)
        # THE ONE LIGHT: the pool light on the deep end's wall, under the water
        gl = mat('pool_light', (0.85, 1.0, 0.9), 1.0, (0.78, 1.0, 0.86), 40.0)
        cyl('pool_light', (L0 / 2 - 0.06, 10, -1.1), 0.18, 0.06, gl, 18, ry=90, dress=False)
        pl, pl_d = light('pool_light', 'POINT', (L0 / 2 - 0.5, 10, -1.1), 260, (0.70, 1.0, 0.80), 0.15)
        # the white chair on the bottom: a plastic stacker, tipped on its side
        white = mat('chair', (0.75, 0.74, 0.70), 0.5)
        box('seat', (-2.0, 9.4, -1.75), (0.45, 0.45, 0.04), white, rz=25, rx=70); box('back', (-2.0, 9.1, -1.55), (0.45, 0.04, 0.45), white, rz=25, rx=70)
        for (dx, dy) in ((-0.2, -0.2), (0.2, -0.2), (-0.2, 0.2), (0.2, 0.2)): box('leg', (-2.0 + dx, 9.6 + dy, -1.85), (0.03, 0.42, 0.03), white, rz=25)
        box('lounger', (-8.5, 4.5, 0.25), (0.7, 1.9, 0.08), white, rz=10); box('lounger_back', (-8.5, 3.6, 0.55), (0.7, 0.08, 0.7), white, rz=10, rx=-30)
        imp(M + 'bld_motel.glb', (0, 21.0, 0), 0); imp(M + 'bld_motel_sign.glb', (15, 3.0, 0), 160)   # the doors in a row face the pool
        box('fence', (0, -1.8, 0.6), (40, 0.05, 1.2), mat('fence', (0.10, 0.10, 0.10)))
        sc.view_settings.exposure = 1.4
        shoot(((-5.5, -4.5, 6.2), (0.8, 10.5, -1.0), 60, 0), ((-8.0, -4.0, 5.4), (0.5, 11.5, -0.2), 44, 0))
        def key(i):
            wmap.inputs['Location'].default_value = (0.015 * i, 0.02 * i, 0.03 * math.sin(i))

    elif scene == 'p':   # LAKE LAS VEGAS: the empty resort across the still water, one window lit, its reflection long
        bg.inputs[0].default_value = (0.008, 0.010, 0.018, 1); moon_d.energy = 0.035; moon.rotation_euler = (math.radians(66), 0, math.radians(20))
        wm, wmap = water('lake', (0.010, 0.013, 0.018), 0.05, 1.8, 0.10, detail=3.0)
        plane('lake', (0, 300, 0), 800, 900, wm)
        stucco = [mat('stucco_a', (0.17, 0.14, 0.11)), mat('stucco_b', (0.14, 0.12, 0.10)), mat('stucco_c', (0.19, 0.16, 0.12))]
        imp(M + 'bld_church.glb', (-24, 190, 0.6), 180, 1.3, dim=0.5); imp(M + 'bld_chapel.glb', (22, 196, 0.6), 190, 1.4, dim=0.5)
        for k in range(14):   # the village's blocks along the far shore, stepping up the hill, tile roofs gone dark
            x = -150 + k * 22 + R.uniform(-4, 4); h = 9 + R.uniform(0, 12) + (3 if abs(x) < 50 else 0)
            if abs(x - 0) < 40: continue
            box('block', (x, 205 + R.uniform(0, 30), h / 2 + 0.6), (16 + R.uniform(-3, 5), 14, h), stucco[k % 3], R.uniform(-6, 6))
        box('quay', (0, 182, 0.3), (400, 8, 0.6), conc(0.30))
        imp(P + 'strip_bridge.glb', (64, 150, 0), 90, 2.4)   # the footbridge over the water to the village
        for k in range(8): box('hill', (-300 + k * 85, 330, 30), (110, 60, 60 + R.uniform(-15, 30)), rock(), R.uniform(-8, 8))
        dark = mat('window_dark', (0.02, 0.02, 0.025), 0.3)
        lit = mat('window_lit', (1.0, 0.78, 0.5), 1.0, (1.0, 0.72, 0.40), 9.0)
        wx, wy, wz = -56.0, 199.5, 14.0
        box('tall_block', (wx, wy + 7.4, 9.0), (14, 14, 18), stucco[0])
        for row in (5.0, 9.5, 14.0):
            for col in range(4): box('win', (wx - 5 + col * 3.3, wy, row), (1.4, 0.2, 2.0), dark, dress=False)
        box('win_lit', (wx - 5 + 2 * 3.3, wy - 0.05, wz), (1.4, 0.2, 2.0), lit, dress=False)
        wl, wl_d = light('window', 'AREA', (wx - 5 + 2 * 3.3, wy - 0.6, wz), 500, (1.0, 0.72, 0.40), 1.6, rot=(-90, 0, 0))
        sc.view_settings.exposure = 1.5
        shoot(((-36, -8, 5.0), (-44, 190, 6.0), 46, 0), ((-30, -10, 4.5), (-30, 190, 9.0), 30, 0))
        def key(i):
            wmap.inputs['Location'].default_value = (0.01 * i, 0.02 * i, 0.025 * math.sin(i))

    elif scene == 'q':   # THE SHORELINE: across a cove of the low lake, the barrel standing in the cracked mud and the work light left on by it
        bg.inputs[0].default_value = (0.006, 0.007, 0.012, 1); moon_d.energy = 0.02; moon.rotation_euler = (math.radians(60), 0, math.radians(200))
        mud = mat('mud', (0.17, 0.14, 0.11), 0.9); nt = mud.node_tree; b = nt.nodes['Principled BSDF']
        tc = nt.nodes.new('ShaderNodeTexCoord'); wob = nt.nodes.new('ShaderNodeTexNoise'); wob.inputs['Scale'].default_value = 3.0
        mix = nt.nodes.new('ShaderNodeMixRGB'); mix.blend_type = 'ADD'; mix.inputs['Fac'].default_value = 0.08
        nt.links.new(tc.outputs['Object'], mix.inputs['Color1']); nt.links.new(wob.outputs['Color'], mix.inputs['Color2'])
        vor = nt.nodes.new('ShaderNodeTexVoronoi'); vor.feature = 'DISTANCE_TO_EDGE'; vor.inputs['Scale'].default_value = 2.6
        nt.links.new(mix.outputs['Color'], vor.inputs['Vector'])
        ramp = nt.nodes.new('ShaderNodeMapRange'); ramp.inputs['From Min'].default_value = 0.0; ramp.inputs['From Max'].default_value = 0.025
        bump = nt.nodes.new('ShaderNodeBump'); bump.inputs['Strength'].default_value = 0.5; bump.inputs['Distance'].default_value = 0.03
        nt.links.new(vor.outputs['Distance'], ramp.inputs['Value']); nt.links.new(ramp.outputs['Result'], bump.inputs['Height']); nt.links.new(bump.outputs['Normal'], b.inputs['Normal'])
        crack = nt.nodes.new('ShaderNodeMixRGB'); crack.inputs['Color1'].default_value = (0.02, 0.016, 0.012, 1); crack.inputs['Color2'].default_value = (0.17, 0.14, 0.11, 1)
        nt.links.new(ramp.outputs['Result'], crack.inputs['Fac']); nt.links.new(crack.outputs['Color'], b.inputs['Base Color'])
        plane('bank', (0, 42, 0.6), 120, 24, mud, rx=7)   # the far bank: the lakebed rising out of the water, cracked as it dried
        ring = mat('ring', (0.17, 0.16, 0.14))
        for k in range(16):   # behind it the old shore, high and ragged, with the white ring the lake left
            x = -110 + k * 14 + R.uniform(-5, 5); y = 72 + R.uniform(-6, 10); hgt = 16 + R.uniform(-6, 18)
            box('cliff', (x, y, hgt / 2), (16 + R.uniform(0, 8), 12, hgt), rock(), R.uniform(-30, 30))
            box('ring', (x, y - 6.2, 3.0), (16, 0.6, 5 + R.uniform(-1, 2)), ring, R.uniform(-30, 30))
        wm, wmap = water('cove', (0.010, 0.013, 0.016), 0.03, 3.6, 0.34, detail=4.0)
        plane('cove', (0, 10, 0), 160, 60, wm)
        imp(M + 'oil_drum.glb', (-1.2, 31.6, 0.05), 30, 1.15, rx=12, ry=-9)   # the barrel, half out of the mud where the water left it
        imp(M + 'cover_rock_3.glb', (-7.0, 33.0, 0.2), 40, 0.5); imp(M + 'cover_rock_6.glb', (6.0, 34.0, 0.4), 200, 0.4)
        # THE ONE LIGHT: a work light on a tripod, left on beside it, pointed back across the cove
        tri = mat('tripod', (0.12, 0.12, 0.11), 0.6)
        for a in (0, 120, 240): cyl('leg', (1.2 + 0.35 * math.cos(math.radians(a)), 32.6 + 0.35 * math.sin(math.radians(a)), 0.75), 0.02, 1.6, tri, 6, rx=12 * math.sin(math.radians(a)), ry=-12 * math.cos(math.radians(a)))
        box('head', (1.2, 32.6, 1.62), (0.42, 0.18, 0.30), tri)
        gl = mat('work_light', (1, 1, 0.95), 1.0, (1.0, 0.97, 0.90), 60.0); box('lens', (1.2, 32.50, 1.62), (0.34, 0.02, 0.22), gl, dress=False)
        wl, wl_d = light('work', 'SPOT', (1.2, 32.4, 1.62), 1500, (1.0, 0.96, 0.88), 0.15, rot=(102, 0, 150), spot=80, blend=0.5)
        wl2, wl2_d = light('work_fill', 'POINT', (0.6, 31.9, 1.3), 260, (1.0, 0.96, 0.88), 0.1)
        sc.view_settings.exposure = 1.2
        shoot(((1.5, 4.0, 2.4), (-0.5, 32.0, 0.5), 48, 0), ((2.5, 4.0, 2.2), (-0.5, 32.0, 1.2), 32, 0))
        lev = [1.0] * KEYS; lev[5] = 0.9
        def key(i):
            wmap.inputs['Location'].default_value = (0.02 * i, 0.04 * i, 0.03 * math.sin(i))
            wl_d.energy = 1500 * lev[i]

    else:
        raise SystemExit('scene k..q')

    # THE LOOK AT THE SOURCE: the master rig's own pass on every material but the water and the lights' glass (the intake's way)
    seen = set(); uniq = []
    for o in meshes:
        if o.name in seen or o.type != 'MESH': continue
        seen.add(o.name); uniq.append(o)
    done = RIG.source_pass(uniq, float(RIG.G['wear']), 1.0, seed=ord(scene))
    os.makedirs(out, exist_ok=True)
    n = FRAMES[scene]
    keys = [ONE] if ONE >= 0 else [k * KEYS // n for k in range(n)]
    for i in keys:
        key(i)
        sc.render.filepath = os.path.join(out, 'raw_%02d.png' % i)
        bpy.ops.render.render(write_still=True)
        print('key', i, flush=True)
    json.dump({'scene': scene, 'orient': orient, 'w': W, 'h': H, 'samples': SAMPLES, 'keys': list(keys),
               'materials': len(done.get('materials', []))}, open(os.path.join(out, 'render.json'), 'w'), indent=1)


# =====================================================================================================================
# THE POST: the intake's post (the sky behind the film, the population snap, the medium), its proof still in records/target/cook_eleven
# =====================================================================================================================
def post(scene, orient, out, dst):
    import numpy as np
    from PIL import Image
    import bohemia_direction_master_rig as RIG
    files = sorted(f for f in os.listdir(out) if f.startswith('raw_'))
    keys = [int(f[4:6]) for f in files]
    fr = [np.asarray(Image.open(os.path.join(out, f)).convert('RGBA')).astype(float) for f in files]
    H, W = fr[0].shape[:2]
    R = np.random.RandomState(ord(scene))
    top, low, stars, thing = FEEDS[scene]['sky']
    yy = np.arange(H)[:, None] / H
    sky = np.zeros((H, W, 3)); f = np.clip(yy / 0.55, 0, 1) ** 1.6
    for c in range(3): sky[..., c] = top[c] + (low[c] - top[c]) * f
    for _ in range(int(stars * W * H / (390 * 520))):
        x, y = R.randint(0, W), R.randint(0, int(H * 0.5)); v = R.choice([70, 100, 130, 180])
        sky[y, x] = (v, v, v * 1.05)
    if thing == 'ridge':   # the ranges round the valley, a step darker than the sky (the feeds' own cut)
        hz = int(H * (0.36 if orient == 'tall' else 0.42))
        ridge = hz - (6 + 6 * np.sin(np.arange(W) / (31.0 * W / 390)) + 3 * np.sin(np.arange(W) / 9.0)).astype(int)
        for x in range(W): sky[ridge[x]:, x] = (11, 11, 15)
    pop, nb, nf = RIG.population('prop')
    SNAP = 0.3
    by = {}
    for i, a in zip(keys, fr):
        al = a[..., 3:4] / 255.0
        rgb = a[..., :3] * al + sky * (1 - al)
        b = np.clip((rgb // 8).astype(int), 0, 31)
        rgb = rgb + (pop[b[..., 0], b[..., 1], b[..., 2]] - rgb) * SNAP
        by[i] = CF.medium(FEEDS[scene]['medium'], rgb, i, scene)
    n = len(keys)
    sheet = np.zeros((H * n, W, 3), np.uint8)
    for k, i in enumerate(sorted(by)): sheet[k * H:(k + 1) * H] = by[i]
    Image.fromarray(sheet).save(dst, 'WEBP', quality=80, method=6)
    os.makedirs(PROOF, exist_ok=True)
    Image.fromarray(by[sorted(by)[0]]).save(os.path.join(PROOF, os.path.basename(dst).replace('.webp', '_still.webp')), 'WEBP', quality=82, method=6)
    print(dst, os.path.getsize(dst), 'bytes', W, 'x', H, 'x', n)


# =====================================================================================================================
# THE WIRE: the new feeds and the places into the title's one file (slices/crashbox/crashbox.json), the words placed on their own frames by
# the feeds' own placer (CF.place) on a copy that holds only the new ones, so the ten already there keep their entries byte for byte
# =====================================================================================================================
def wire():
    path = os.path.join(ROOT, 'slices/crashbox/crashbox.json')
    J = json.load(open(path)); F = J['feed']
    new = {}
    for k, f in FEEDS.items():
        o = {'name': f['name'], 'what': f['what'], 'tall': 'crashbox/feed_%s_tall.webp' % k, 'wide': 'crashbox/feed_%s_wide.webp' % k,
             'sound': 'crashbox/feed_%s.mp3' % k, 'frames': FRAMES[k], 'top_left': f['top_left']}
        if f['top_left'] == 'cam': o['cam'] = f['cam']; o['place'] = f['place']
        o['reading'] = f['reading']; o['corner'] = f['corner']
        if f.get('tear'): o['tear'] = True
        o['by'] = 'COOK ELEVEN 12/13 (rule 617): tools/bohemia_cook_eleven_the_night_water.py, the intake\'s recipe'
        new[k] = o
    os.makedirs(PROOF, exist_ok=True)
    tmp = os.path.join(PROOF, '_place_words.json')
    json.dump({'feed': {'options': new}}, open(tmp, 'w'), indent=1, ensure_ascii=False)
    CF.place(tmp)
    placed = json.load(open(tmp))['feed']['options']; os.remove(tmp)
    for k in new: F['options'][k] = placed[k]
    F['places'] = dict(PLACES)
    F['places_why'] = ("COOK ELEVEN 12/13 (VAMILY rule 617, Paolo 12/12: 'that nighttime water with like a light in it, like that Lake Mead intake... "
                       "we can lean into that'): the places by the water open with their own camera across the top of their card (slices/"
                       "bohemia_place_visits.js nightBand, the Battle Brothers way: a location's window carries its picture). THE INTAKE shows the "
                       "intake itself, untouched. Names are the map's own (records/target/bb/locations.json region, real_places.json).")
    json.dump(J, open(path, 'w'), indent=1, ensure_ascii=False)
    for k in new: print(k, new[k]['name'], placed[k]['words']['tall']['ok'], placed[k]['words']['wide']['ok'])


def js_lines():
    """the page's own defaults (slices/bohemia_ui_crashbox.js D.feed.options), one line a feed, the ten's own form"""
    out = []
    for k, f in FEEDS.items():
        q = lambda v: "'" + v.replace('\u00b7', '\\u00b7') + "'"
        parts = ['frames: %d' % FRAMES[k], "tall: 'crashbox/feed_%s_tall.webp'" % k, "wide: 'crashbox/feed_%s_wide.webp'" % k, "sound: 'crashbox/feed_%s.mp3'" % k, "top_left: '%s'" % f['top_left']]
        if f['top_left'] == 'cam': parts += ['cam: ' + q(f['cam']), 'place: ' + q(f['place'])]
        parts += ["reading: '%s'" % f['reading'], "corner: '%s'" % f['corner']]
        if f.get('tear'): parts.append('tear: true')
        out.append('        %s: { %s }' % (k, ', '.join(parts)))
    return out


def sheet():
    """the VOTE card's picture (rule 580: a look choice is his): the intake first, untouched, then every new one, each the first picture
    of its own sheet (tall above, wide below), its letter, its name and where it shows"""
    import numpy as np
    from PIL import Image, ImageDraw, ImageFont
    J = json.load(open(os.path.join(ROOT, 'slices/crashbox/crashbox.json')))['feed']
    keys = ['d'] + list(FEEDS)
    where = {}
    for pl, k in J.get('places', {}).items(): where.setdefault(k, []).append(pl)
    fnt = lambda n: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf', n)
    TW, TH, cap = 216, 384, 46
    cols = len(keys) // 2 + len(keys) % 2
    ww, wh, rowsW = 192, 108, (len(keys) + 3) // 4   # the sideways pictures, four a row
    out = Image.new('RGB', (max(cols * (TW + 8), 4 * (ww + 48)) + 8, 2 * (TH + cap + 8) + rowsW * (wh + 28) + 16), (5, 4, 3))
    d = ImageDraw.Draw(out)
    def frame0(path, n):
        im = Image.open(path).convert('RGB'); return im.crop((0, 0, im.width, im.height // n))
    for i, k in enumerate(keys):
        o = J['options'][k]; x = 8 + (i % cols) * (TW + 8); y = 8 + (i // cols) * (TH + cap + 8)
        out.paste(frame0(os.path.join(ROOT, 'slices', o['tall']), o['frames']).resize((TW, TH), Image.LANCZOS), (x, y))
        col = (226, 189, 106) if k == 'd' else (239, 230, 210)
        d.text((x, y + TH + 4), (k.upper() + '  ' + o['name'])[:26], font=fnt(12), fill=col)
        d.text((x, y + TH + 20), ('THE ONE HE LOVES' if k == 'd' else 'NEW') + (' · ' + ', '.join(where[k])[:34] if where.get(k) else ' · TITLE ONLY'), font=fnt(9), fill=(150, 140, 120))
    y0 = 8 + 2 * (TH + cap + 8) + 8
    for i, k in enumerate(keys):
        o = J['options'][k]; x = 8 + (i % 4) * (ww + 8 + 40); y = y0 + (i // 4) * (wh + 28)
        out.paste(frame0(os.path.join(ROOT, 'slices', o['wide']), o['frames']).resize((ww, wh), Image.LANCZOS), (x, y))
        d.text((x, y + wh + 3), k.upper() + ' sideways', font=fnt(10), fill=(150, 140, 120))
    dst = os.path.join(PROOF, 'COOK_ELEVEN_THE_NIGHT_WATER.webp')
    out.save(dst, 'WEBP', quality=84, method=6); print(dst, out.size, os.path.getsize(dst))


if __name__ == '__main__':
    if '--sheet' in sys.argv:
        sheet()
    elif '--wire' in sys.argv:
        wire()
    elif '--js' in sys.argv:
        print(',\n'.join(js_lines()))
    elif '--post' in sys.argv:
        a = sys.argv[sys.argv.index('--post') + 1:]
        post(a[0], a[1], a[2], a[3])
    else:
        a = [x for x in sys.argv[1:] if not x.startswith('--')]
        render(a[0], a[1], a[2])
        sys.stdout.flush(); os._exit(0)   # bpy 4.2 as a module crashes on its own teardown after a glTF import; every picture is on disk by now
