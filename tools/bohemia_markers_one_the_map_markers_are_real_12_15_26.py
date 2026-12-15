#!/usr/bin/env python3
"""BOHEMIA -- MARKERS ONE (12/15/26): THE MAP'S MARKERS ARE REAL THINGS. Ask row 1229.

PAOLO 12/15, over his screen of the map with six markers circled in red (records/paolo_screens/PAOLO_THE_SLOP_MAP_MARKERS_12_15_26.png:
a flat brown slab with a yellow glow by the hills, an orange-and-white striped bar on the freeway, a yellow flag on a pole with a small
orange tent beside it, a brown bus-like slab, a red flag on a pole with a tiny orange mark, a blue flag on a pole with a tiny yellow mark):
'LOOK BROT THESE FUCKING SLOP LOGOS I COLORED IN RED ARE SO DOGSHIT MAN COME THE FUCK ON'.

WHAT THEY WERE (found, measured from his late save, records/target/markers_one/before/): every one was painted in code with fillRect, a
few flat squares of one colour each, never a thing: the valley's road blocks (slices/bohemia_world_state_map.js roadblock(): the
barricade a row of orange and cream pixels, the truck a cream slab, the overpass grey dashes, the rockslide a sand triangle), its lairs
(wreck(): a rust slab with four bone-white pixels: the brown bus), its camps (a smoke column and a 2 x 1 orange square), its ruins and
its masts (columns of pixels); the wild's homes (slices/bohemia_wild_bands.js drawHome(): a camp a grey triangle, a square of the flag's
colour and an orange square for a fire; a robot yard two grey rectangles; a beast lair the rust slab again) each beside a black stick
with a rectangle of colour on it; and every band's and post's flag (mapFlagDraw in BOHEMIA_CITY_WORLD.html): a stick and a rectangle.

WHAT THEY ARE NOW: real things in the valley, modelled here in Blender and rendered through the master rig's sun, film and wear at the
source (tools/bohemia_direction_master_rig.py light_and_film, source_pass, dent_pass, imported untouched), at THE MAP'S OWN CAMERA:
orthographic, 30 degrees above the ground, the ground's grid turned 45 so its two axes run down-right and down-left at two across to one
down exactly as the map's iso() draws them, and heights stretched 1/sin(60) so a metre up is the same pixels as a metre across, as the
map's people are drawn (the rig's 45-degree camera with its 1/cos(45) stretch). ONE SCALE FOR THE FAMILY: every marker is a token the
way Battle Brothers draws its camps and ruins, half its true size beside his men (the caravan's truck is 0.6, WORLD 16), so a camp
is a little bigger than a band and a road block about the width of a road; the map draws them with the men's own ruler (98 art pixels to a
man at full size), so they shrink and grow with the men at every zoom. Each is drawn with its contact shadow caught on the ground.
COLOUR IS TERRITORY: a camp's tarps and every banner are rendered twice, once in their own colour and once in white, and the map tints
the white layer with the owner's colour live (a multiply), so one picture serves every faction and the colour is the faction's own.

  barricade_x, barricade_y   a faction's barricade across a road: two water-filled jersey barriers, a sawhorse with its reflective
                             stripes gone grey, sandbags, a burn drum; a mannequin propped behind it in a hard hat, the guard nobody is
  truck_x, truck_y           a jackknifed semi across the lanes: the cab turned, the trailer on its side, its doors open, the load out
  overpass_x, overpass_y     the overpass came down: a deck slab broken in two on the road, rebar out of the break, a pier stump, a car
                             under it
  slide                      a rockslide across a pass: boulders and scree, one car's roof under it
  lair                       where a lab beast sleeps: the bus it dragged off the road, on its side, the roof peeled, gouges down its
                             flank, bones and a big ribcage round a dug hollow, a pile of shoes
  camp                       a camp: a canvas ridge tent and a blue poly tarp lean-to, a fire ring with logs and a pot on a tripod,
                             crates, a lawn chair facing away from the fire, its banner on a pole (tinted: the owner's colour); the keepers are the map's own men,
                             drawn live beside it
  yard                       a yard of dead machines: two robot hulks slumped, a scrap heap, a work lamp on a pole, its banner (tinted)
  ruin                       a tall place that burned out: a three-storey shell, the floors gone, the windows black, soot up the walls
  mast                       a legendary mast: a lattice tower on guys, a dish, a hut at its foot; its red light is drawn live
  banner_0, banner_1         a banner on a real pole with a crossbar and a weighted foot, the cloth in two winds (tinted): every
                             band's, post's and job's flag on the map

  <venv>/bin/python tools/bohemia_markers_one_the_map_markers_are_real_12_15_26.py render [id ...] [--quick]   (bpy 4.2, python3.11)
  python3 tools/bohemia_markers_one_the_map_markers_are_real_12_15_26.py pack     (the sheet: slices/map_markers/real/markers.webp/.json)
  python3 tools/bohemia_markers_one_the_map_markers_are_real_12_15_26.py sheet    (a proof card: records/target/markers_one/sheet.png)

REFERENCE CHECK (the 9/4 standing duty, compared to the world before calling it done): real Las Vegas and Nevada first: NDOT's
water-filled barriers and type III barricades at a freeway closure, a tent city under the I-15 off Owens Avenue (ridge tents, blue
tarps on shopping-cart frames, lawn chairs, a fire in a rim), a jackknifed tractor-trailer on I-15 at the Spaghetti Bowl, the 2008
Lake Mead Parkway rockfall, a burned-out apartment block in North Las Vegas (soot over every window), the Black Mountain radio masts
over Henderson. The twins on the map are the caravan's truck (the master rig, 0.6) and the people. No reference game added (Battle
Brothers' map, the overworld's own reference, sets only the token idea: a location is a little diorama, bigger than a party).
REUSE CHECK: NEON ONE's kit (box, cyl, sphere, plane, tube, catcher, lin) imported untouched; the master rig's light, film, source and
dent passes imported untouched; the map's camera numbers are COOK's map-through-the-rig ones (tilt 60, the grid at 45).
ANALOG HORROR, at the source: a mannequin in a hard hat behind the barricade; a lawn chair at the fire facing away from it, toward
the road; a pile of shoes by the bus the beast dragged; the shell's one window that is not black; the mast's red light blinking over
a valley with no power.
"""
import os, sys, json, math

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'tools'))
OUT = os.path.join(R, 'slices/map_markers/real')
REC = os.path.join(R, 'records/target/markers_one')
TMP = os.environ.get('MARKERS_TMP') or os.path.join(REC, 'raw')
SCALE = 0.5                      # every marker beside his men, half their size (a token, like the caravan truck's 0.6): one family, one ruler
PPM = 57.0 * SCALE               # the art's pixels a metre: the men's 57 (98 px = 1.72 m), times the token's scale
TILT = 60.0                      # the map's camera: 30 degrees above the ground
ZS = 1.0 / math.sin(math.radians(TILT))   # a metre up the same pixels as a metre across (the people's proportion)
TINT_DEFAULT = '#6a6f6a'         # a tarp with no owner: faded army green-grey (WORLD 7's camps before a band claims them)

IDS = ['barricade_x', 'barricade_y', 'truck_x', 'truck_y', 'overpass_x', 'overpass_y', 'slide', 'lair', 'lair_pickup', 'lair_sedan', 'camp',
       'camp_carts', 'yard', 'ruin', 'mast', 'banner_0', 'banner_1', 'grave', 'grave_mine', 'bundle_1', 'bundle_3']


def rot_of(axis):
    """the grid's axis on the ground: the map's x runs down-right on the glass, its y down-left (iso(): sx = (x - y), sy = (x + y) / 2)"""
    return math.radians(-45.0) if axis == 'x' else math.radians(-135.0)


# =================================================================================================================== THE PARTS
def mats(K):
    lin = NE.lin
    C = {}
    C['concrete'] = K.mat('concrete', lin('#8d877c'), rough=0.95)
    C['concrete_d'] = K.mat('concrete_dark', lin('#5f5a52'), rough=0.95)
    C['asphalt'] = K.mat('asphalt', lin('#2d2b29'), rough=0.95)
    C['rebar'] = K.mat('rebar_rust', lin('#5a3320'), rough=0.8, metal=0.3)
    C['rust'] = K.mat('rust', lin('#6b3b22'), rough=0.85, metal=0.2)
    C['rust_d'] = K.mat('rust_dark', lin('#3d2417'), rough=0.9, metal=0.2)
    C['steel'] = K.mat('steel', lin('#5c5e60'), rough=0.6, metal=0.5)
    C['steel_d'] = K.mat('steel_dark', lin('#2a2b2d'), rough=0.6, metal=0.5)
    C['black'] = K.mat('rubber_black', lin('#151414'), rough=0.92)
    C['glass'] = K.mat('glass_dark', lin('#101418'), rough=0.4)
    C['wood'] = K.mat('wood', lin('#6b4a2e'), rough=0.9)
    C['wood_d'] = K.mat('wood_dark', lin('#3e2a1a'), rough=0.92)
    C['ash'] = K.mat('ash', lin('#3a3633'), rough=1.0)
    C['char'] = K.mat('char', lin('#1c1916'), rough=1.0)
    C['ember'] = K.mat('ember', lin('#3a1a0c'), rough=1.0, emit=lin('#ff6a1a'), day=2.5, night=6.0)
    C['bone'] = K.mat('bone', lin('#d6ccb4'), rough=0.85)
    C['bone_d'] = K.mat('bone_old', lin('#a89c82'), rough=0.9)
    C['sand'] = K.mat('sandbag', lin('#9a8a68'), rough=1.0)
    C['rock'] = K.mat('rock', lin('#7d6a58'), rough=1.0)
    C['rock_d'] = K.mat('rock_dark', lin('#5a4b3e'), rough=1.0)
    C['scree'] = K.mat('scree', lin('#a08a70'), rough=1.0)
    C['dirt'] = K.mat('dirt', lin('#5e4c3a'), rough=1.0)
    C['trodden'] = K.mat('ground_trodden', lin('#3a2f25'), rough=1.0)   # a place's worn ground: kept out of the dust pass, darker than the map's
    C['oiled'] = K.mat('ground_oiled', lin('#2a2622'), rough=1.0)
    C['orange'] = K.mat('reflective_orange', lin('#b8551c'), rough=0.7)
    C['cream'] = K.mat('reflective_white', lin('#cfc6b2'), rough=0.7)
    C['white'] = K.mat('paint_white', lin('#c9c3b5'), rough=0.85)
    C['yellow'] = K.mat('hardhat_yellow', lin('#c79a2a'), rough=0.6)
    C['skin'] = K.mat('mannequin', lin('#bfae98'), rough=0.6)
    C['cab'] = K.mat('cab_paint', lin('#7a2a22'), rough=0.75)
    C['trailer'] = K.mat('trailer_side', lin('#b9b4a8'), rough=0.85)
    C['bus'] = K.mat('bus_paint', lin('#9a8a6a'), rough=0.85)   # a work van's cream, gone to dust
    C['pickup'] = K.mat('pickup_paint', lin('#6e3326'), rough=0.85)
    C['sedan'] = K.mat('sedan_paint', lin('#5d6266'), rough=0.8)
    C['cartwire'] = K.mat('cart_wire', lin('#8d9093'), rough=0.6, metal=0.6)
    C['bus_d'] = K.mat('bus_paint_old', lin('#7a6030'), rough=0.9)
    C['car'] = K.mat('car_paint', lin('#4f5a63'), rough=0.75)
    C['shoe'] = K.mat('shoe_mixed', lin('#3a332c'), rough=0.9)
    C['shoe2'] = K.mat('shoe_canvas', lin('#7d7466'), rough=0.9)
    C['robot'] = K.mat('robot_shell', lin('#767069'), rough=0.7, metal=0.3)
    C['robot_d'] = K.mat('robot_joint', lin('#33312e'), rough=0.6, metal=0.4)
    C['eye'] = K.mat('robot_eye', lin('#101010'), rough=0.5, emit=lin('#ff3b2a'), day=0.6, night=4.0)
    C['lamp'] = K.mat('lamp_lens', lin('#d8d2b8'), rough=0.4, emit=lin('#ffd8a0'), day=0.2, night=3.0)
    C['redlight'] = K.mat('mast_light', lin('#4a0e0a'), rough=0.5, emit=lin('#ff2a1a'), day=1.0, night=5.0)
    C['window'] = K.mat('window_black', lin('#0b0a09'), rough=1.0)
    C['window_lit'] = K.mat('window_one', lin('#2a1d10'), rough=1.0, emit=lin('#ffb060'), day=0.25, night=2.0)
    C['wall'] = K.mat('shell_wall', lin('#4a4440'), rough=1.0)
    C['wall_soot'] = K.mat('shell_soot', lin('#211d1a'), rough=1.0)
    C['plastic'] = K.mat('lawn_chair', lin('#a69c86'), rough=0.8)
    C['pot'] = K.mat('pot_black', lin('#1d1b19'), rough=0.6, metal=0.4)
    C['crate'] = K.mat('crate_plastic', lin('#4d5a4c'), rough=0.85)
    C['canvas'] = K.mat('tent_canvas', lin('#8a7c62'), rough=0.95)   # old army canvas, sun-faded
    C['poly'] = K.mat('tarp_poly_blue', lin('#3e5670'), rough=0.9)   # a poly tarp gone chalky in the sun
    # the cloth: rendered in its own colour for the base, and in white for the tint layer (COLOUR IS TERRITORY)
    C['cloth'] = K.mat('cloth_tint', lin(TINT_DEFAULT), rough=0.95)
    return C


def mesh(K, name, verts, faces, mat, loc=(0, 0, 0), rot=(0, 0, 0), smooth=False):
    me = K.bpy.data.meshes.new(name); me.from_pydata(verts, [], faces); me.update()
    if smooth:
        for p in me.polygons: p.use_smooth = True
    return K._obj(name, me, mat, loc, rot)


def prism(K, name, prof, length, mat, loc, rot=(0, 0, 0)):
    """a profile in (y, z) pushed along x: a jersey barrier, a ridge tent, a slab"""
    n = len(prof); v = [(-length / 2, y, z) for y, z in prof] + [(length / 2, y, z) for y, z in prof]
    f = [tuple(range(n - 1, -1, -1)), tuple(range(n, 2 * n))] + [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]
    return mesh(K, name, v, f, mat, loc, rot)


def rock(K, name, r, loc, mat, seed, squash=0.7):
    import random
    rnd = random.Random(seed)
    o = K.sphere(name, r, loc, mat, n=5)
    for v in o.data.vertices:
        k = 0.72 + 0.5 * rnd.random(); v.co.x *= k; v.co.y *= 0.8 + 0.4 * rnd.random(); v.co.z *= squash * (0.8 + 0.4 * rnd.random())
    for p in o.data.polygons: p.use_smooth = False
    o.rotation_euler = (0, 0, rnd.uniform(0, 6.28))
    return o


def tarp(K, name, w, d, corners_z, sag, mat, loc, rot=(0, 0, 0), n=6):
    """a cloth sheet over (w x d) with its four corners at heights corners_z, sagging between them"""
    v, f = [], []
    for j in range(n + 1):
        for i in range(n + 1):
            u, t = i / float(n), j / float(n)
            z = (corners_z[0] * (1 - u) * (1 - t) + corners_z[1] * u * (1 - t) + corners_z[2] * u * t + corners_z[3] * (1 - u) * t)
            z -= sag * math.sin(math.pi * u) * math.sin(math.pi * t)
            v.append(((u - 0.5) * w, (t - 0.5) * d, z))
    for j in range(n):
        for i in range(n):
            a = j * (n + 1) + i; f.append((a, a + 1, a + n + 2, a + n + 1))
    o = mesh(K, name, v, f, mat, loc, rot, smooth=True)
    s = o.modifiers.new('thick', 'SOLIDIFY'); s.thickness = 0.02
    return o


def person_stub(K, C, loc, rot_z=0.0, hat=True):
    """the mannequin behind the barricade: a shop dummy in a hard hat (no face), stood up as a guard"""
    x, y, z = loc
    K.cyl('dummy_leg', 0.07, 0.8, (x - 0.09, y, z + 0.4), C['skin'], n=8)
    K.cyl('dummy_leg', 0.07, 0.8, (x + 0.09, y, z + 0.4), C['skin'], n=8)
    K.box('dummy_torso', (0.38, 0.22, 0.6), (x, y, z + 1.1), C['orange'], rot=(0, 0, rot_z), bevel=0.03)
    K.box('dummy_vest_stripe', (0.39, 0.23, 0.05), (x, y, z + 1.15), C['cream'], rot=(0, 0, rot_z), bevel=0)
    K.cyl('dummy_arm', 0.05, 0.6, (x - 0.24, y, z + 1.05), C['skin'], rot=(0, math.radians(8), 0), n=8)
    K.cyl('dummy_arm', 0.05, 0.6, (x + 0.24, y, z + 1.05), C['skin'], rot=(0, math.radians(-8), 0), n=8)
    K.sphere('dummy_head', 0.12, (x, y, z + 1.55), C['skin'], n=6)
    if hat:
        K.cyl('dummy_hardhat', 0.15, 0.1, (x, y, z + 1.65), C['yellow'], n=10, r2=0.11)


# =================================================================================================================== THE MODELS
def b_barricade(K, C, axis):
    """a faction's barricade across a road (local x runs across the road)"""
    import random
    rnd = random.Random(7)
    jersey = [(-0.3, 0.0), (0.3, 0.0), (0.3, 0.08), (0.12, 0.33), (0.1, 0.8), (-0.1, 0.8), (-0.12, 0.33), (-0.3, 0.08)]
    for i, x in enumerate((-2.6, -0.6, 1.5)):
        o = prism(K, 'jersey', jersey, 1.9, C['concrete'] if i != 1 else C['white'], (x, 0.15 * rnd.uniform(-1, 1), 0), rot=(0, 0, math.radians(rnd.uniform(-8, 8))))
    K.box('jersey_chip', (0.3, 0.2, 0.25), (-1.65, 0.1, 0.9), C['concrete_d'], rot=(0.3, 0.4, 0.2))
    # the sawhorse: two A legs, three boards with the stripes worn grey, in front of the barriers
    bx, by = 0.4, -1.1
    for dx in (-1.0, 1.0):
        for s in (-1, 1):
            K.box('sawhorse_leg', (0.07, 0.07, 1.15), (bx + dx, by + s * 0.18, 0.55), C['steel'], rot=(math.radians(-s * 12), 0, 0), bevel=0)
    for k, h in enumerate((0.35, 0.65, 0.95)):
        for st in range(6):
            col = C['orange'] if (st + k) % 2 == 0 else C['cream']
            K.box('sawhorse_stripe', (0.36, 0.04, 0.2), (bx - 0.9 + st * 0.36, by, h), col, rot=(0, math.radians(-30 if k != 1 else 30) * 0, 0), bevel=0.005)
    # sandbags at both ends
    for (x0, y0) in ((-3.9, 0.1), (3.0, 0.0)):
        for row in range(3):
            for c in range(3 - row):
                K.sphere('sandbag', 0.28, (x0 + c * 0.5 + row * 0.25, y0 + 0.1 * rnd.uniform(-1, 1), 0.12 + row * 0.2), C['sand'], n=6).scale = (1.0, 0.65, 0.42)
    # the burn drum, its fire drawn live
    K.cyl('drum', 0.3, 0.85, (2.6, 0.9, 0.43), C['rust'], n=14)
    K.cyl('drum_ash', 0.27, 0.04, (2.6, 0.9, 0.86), C['ember'], n=14)
    K.glow((2.6, 0.9, 1.0), (255, 150, 60), 0.6, fire=True)
    # the guard nobody is: a mannequin in a hard hat, behind the line
    person_stub(K, C, (-1.4, 0.9, 0), rot_z=0.2)
    K.catcher('floor', -6, 6, -4, 4)


def patch(K, C, r, loc, mat, seed, squash=1.0):
    """the ground a place has worn: an uneven disc of trampled, dug or oiled earth, a hair above the map's own ground"""
    import random
    rnd = random.Random(seed); n = 18
    v = [(0, 0, 0.01)] + [(math.cos(i / float(n) * 6.283) * r * (0.75 + 0.35 * rnd.random()), math.sin(i / float(n) * 6.283) * r * squash * (0.75 + 0.35 * rnd.random()), 0.01) for i in range(n)]
    f = [(0, i + 1, (i + 1) % n + 1) for i in range(n)]
    return mesh(K, 'ground_patch', v, f, mat, loc)


def wheel(K, C, loc, rot, r=0.42, w=0.28):
    K.cyl('tyre', r, w, loc, C['black'], rot=rot, n=14)
    K.cyl('rim', r * 0.55, w + 0.02, loc, C['steel'], rot=rot, n=10)


def b_truck(K, C, axis):
    """a jackknifed box truck across the lanes (local x across the road): the box on its side, the cab twisted off it, the load out"""
    rz = math.radians(6)
    # the box on its side: its floor toward the camera's right, its roof down the road, the rear door torn open
    K.box('truck_box', (6.0, 2.3, 2.4), (-1.0, 0.5, 1.15), C['trailer'], rot=(0, 0, rz), bevel=0.05)
    for i in range(6):
        K.box('truck_box_rib', (0.07, 2.36, 2.46), (-3.6 + i * 1.04, 0.5 + (-3.6 + i * 1.04 + 1.0) * math.tan(rz), 1.15), C['steel'], rot=(0, 0, rz), bevel=0)
    K.box('truck_box_floor', (6.0, 0.22, 2.4), (-1.0, 1.72, 1.15), C['rust_d'], rot=(0, 0, rz), bevel=0)
    K.box('truck_box_stripe', (5.9, 0.02, 0.3), (-1.0, -0.66, 1.6), C['cab'], rot=(0, 0, rz), bevel=0)   # the fleet's faded stripe
    for x in (-3.2, -2.1):   # its rear axles in the air, on the floor's side
        wheel(K, C, (x, 1.98 + x * 0.1, 0.6), (math.radians(90), 0, rz))
        wheel(K, C, (x, 1.98 + x * 0.1, 1.7), (math.radians(90), 0, rz))
    K.box('truck_door', (0.05, 1.1, 2.2), (-4.25, -0.4, 1.1), C['trailer'], rot=(0, 0, math.radians(55)), bevel=0)
    for i, (x, y) in enumerate(((-4.9, 0.8), (-5.4, -0.2), (-4.6, -1.1))):
        K.box('pallet', (0.9, 0.9, 0.12), (x, y, 0.06), C['wood'], rot=(0, 0, 0.35 * i))
        K.box('load', (0.7, 0.7, 0.5 + 0.2 * (i % 2)), (x, y, 0.38), C['crate'] if i % 2 else C['wood_d'], rot=(0, 0, 0.35 * i + 0.2))
    # the cab, twisted off the box at the hitch, still on its wheels, nose into the lane
    cx, cy, cr = 2.9, -1.3, math.radians(-58)
    def cab(dx, dy, dz, size, mat, bev=0.08):
        c, s_ = math.cos(cr), math.sin(cr)
        K.box('cab', size, (cx + dx * c - dy * s_, cy + dx * s_ + dy * c, dz), mat, rot=(0, 0, cr), bevel=bev)
    cab(0, 0, 1.45, (1.9, 2.2, 1.9), C['cab'])
    cab(1.25, 0, 0.95, (1.0, 2.1, 0.95), C['cab'])
    cab(0.96, 0, 1.75, (0.05, 1.9, 0.75), C['glass'], 0)
    cab(1.76, 0, 0.9, (0.05, 1.7, 0.6), C['steel_d'], 0)
    cab(1.78, 0.75, 1.2, (0.05, 0.25, 0.18), C['lamp'], 0)
    cab(1.78, -0.75, 1.2, (0.05, 0.25, 0.18), C['glass'], 0)   # one headlight gone
    for dx, dy in ((1.1, 1.0), (1.1, -1.0), (-0.6, 1.0), (-0.6, -1.0)):
        c, s_ = math.cos(cr), math.sin(cr)
        wheel(K, C, (cx + dx * c - dy * s_, cy + dx * s_ + dy * c, 0.45), (math.radians(90), 0, cr), r=0.45)
    K.box('glass_on_road', (1.2, 0.9, 0.02), (cx + 1.5, cy - 0.2, 0.01), C['glass'], rot=(0, 0, 0.6), bevel=0)
    K.catcher('floor', -8, 8, -6, 6)


def b_overpass(K, C, axis):
    """the overpass came down on the road (local x across the road): its deck in two, rebar out of the break, a car under it"""
    import random
    rnd = random.Random(3)
    K.box('deck', (3.4, 3.2, 0.6), (-1.8, 0, 0.3), C['concrete'], rot=(0, math.radians(4), 0), bevel=0.05)
    K.box('deck_tilt', (3.4, 3.2, 0.6), (1.7, 0, 1.25), C['concrete'], rot=(0, math.radians(-30), 0), bevel=0.05)
    K.box('deck_top', (3.3, 3.1, 0.05), (-1.8, 0, 0.62), C['asphalt'], rot=(0, math.radians(4), 0), bevel=0)
    K.box('deck_top', (3.3, 3.1, 0.05), (1.73, 0, 1.55), C['asphalt'], rot=(0, math.radians(-30), 0), bevel=0)
    K.box('lane_paint', (1.0, 0.08, 0.01), (-1.8, 0.0, 0.66), C['white'], rot=(0, math.radians(4), 0), bevel=0)
    for y in (-1.5, 1.5):
        K.box('parapet', (3.3, 0.22, 0.5), (-1.8, y, 0.82), C['concrete_d'], rot=(0, math.radians(4), 0), bevel=0.03)
        K.box('parapet', (3.3, 0.22, 0.5), (1.68, y, 1.75), C['concrete_d'], rot=(0, math.radians(-30), 0), bevel=0.03)
    K.box('pier', (1.1, 1.1, 2.7), (3.6, 0.3, 1.35), C['concrete_d'], bevel=0.04)
    for i in range(8):
        y = -1.4 + i * 0.4; K.tube('rebar', [(0.0, y, 0.55), (0.3 + rnd.random() * 0.35, y + rnd.uniform(-0.2, 0.2), 1.0 + rnd.random() * 0.5)], 0.022, C['rebar'])
    for i in range(9):
        rock(K, 'rubble', 0.2 + 0.18 * rnd.random(), (rnd.uniform(-0.6, 0.9), rnd.uniform(-2.2, 2.2), 0.08), C['concrete_d'], seed=40 + i)
    K.box('car_body', (3.2, 1.6, 0.6), (1.2, -2.4, 0.4), C['car'], rot=(0, 0, math.radians(20)), bevel=0.12)
    K.box('car_roof_crushed', (1.5, 1.4, 0.2), (1.0, -2.45, 0.76), C['car'], rot=(0, 0, math.radians(20)), bevel=0.05)
    K.catcher('floor', -6, 6, -5, 5)


def b_slide(K, C, axis):
    """a rockslide across a pass"""
    import random
    rnd = random.Random(11)
    for i in range(26):   # scree first, then the big ones on top
        a = rnd.uniform(0, 6.28); d = rnd.uniform(0, 3.2)
        rock(K, 'scree', 0.18 + 0.2 * rnd.random(), (math.cos(a) * d * 1.3, math.sin(a) * d, 0.05), C['scree'], seed=i, squash=0.5)
    for i, (x, y, r) in enumerate(((0, 0, 1.2), (-1.6, 0.6, 0.9), (1.4, 0.4, 1.0), (0.4, 1.4, 0.8), (-0.6, -1.2, 0.7), (2.6, -0.6, 0.6), (-2.8, -0.4, 0.6))):
        rock(K, 'boulder', r, (x, y, r * 0.45), C['rock'] if i % 2 == 0 else C['rock_d'], seed=100 + i)
    # one car's roof under the rock
    K.box('car_roof', (1.6, 1.3, 0.35), (2.2, 1.6, 0.25), C['car'], rot=(0.2, 0, 0.5), bevel=0.08)
    K.catcher('floor', -6, 6, -5, 5)


def b_lair(K, C, axis, variant='van'):
    """where a lab beast sleeps: what it dragged off the road (a van on its side, a pickup on its roof, a sedan torn open), raked by its
    claws; bones round a dug hollow"""
    import random
    rnd = random.Random({'van': 5, 'pickup': 6, 'sedan': 7}[variant])
    patch(K, C, 3.4, (0.2, -0.6, 0), C['trodden'], seed=21 + len(variant), squash=0.85)
    rz = math.radians({'van': -20, 'pickup': 14, 'sedan': -38}[variant]); c, s_ = math.cos(rz), math.sin(rz)
    def at(dx, dy): return (-0.6 + dx * c - dy * s_, 1.0 + dx * s_ + dy * c)
    if variant != 'van':
        lair_wreck(K, C, variant, at, rz, rnd)
        lair_ground(K, C, rnd)
        return
    # the van on its side: its underside toward the hollow (wheels up the side), its windows facing the sky
    x, y = at(0, 0)
    K.box('van_body', (5.0, 1.9, 2.0), (x, y, 1.0), C['bus'], rot=(0, 0, rz), bevel=0.14)
    x, y = at(0.4, 0)
    K.box('van_windows', (3.4, 1.5, 0.04), (x, y, 2.02), C['glass'], rot=(0, 0, rz), bevel=0)
    x, y = at(-2.52, 0)
    K.box('van_windscreen', (0.04, 1.5, 0.9), (x, y, 1.25), C['glass'], rot=(0, 0, rz), bevel=0)
    for i in range(4):   # raked down its roof in fours, the claws of the thing that dragged it
        x, y = at(1.2 + i * 0.18, -0.2)
        K.box('gouge', (1.5, 0.05, 0.05), (x, y - 0.97, 1.05 + i * 0.2), C['rust_d'], rot=(0, math.radians(-16), rz), bevel=0)
    for dx in (-1.6, 1.6):
        x, y = at(dx, 1.0)
        wheel(K, C, (x, y, 0.55), (math.radians(90), 0, rz), r=0.38, w=0.24)
        wheel(K, C, (x, y, 1.45), (math.radians(90), 0, rz), r=0.38, w=0.24)
    x, y = at(-1.0, -1.15)
    K.box('van_door', (1.0, 0.05, 1.4), (x, y, 0.7), C['bus_d'], rot=(0, 0, rz + 0.9), bevel=0)
    lair_ground(K, C, rnd)


def lair_wreck(K, C, variant, at, rz, rnd):
    if variant == 'pickup':   # a pickup on its roof, the bed torn open, its wheels in the air
        x, y = at(0.4, 0); K.box('pickup_cab', (1.8, 1.8, 0.95), (x, y, 0.55), C['pickup'], rot=(0, 0, rz), bevel=0.12)
        x, y = at(1.7, 0); K.box('pickup_hood', (1.2, 1.8, 0.6), (x, y, 0.75), C['pickup'], rot=(0, math.radians(-6), rz), bevel=0.1)
        x, y = at(-1.4, 0); K.box('pickup_bed', (2.0, 1.8, 0.5), (x, y, 0.8), C['rust'], rot=(0, math.radians(8), rz), bevel=0.06)
        x, y = at(0.4, -0.92); K.box('pickup_glass', (1.4, 0.04, 0.45), (x, y, 0.45), C['glass'], rot=(0, 0, rz), bevel=0)
        for dx in (-1.3, 1.6):
            for dy in (-0.85, 0.85):
                x, y = at(dx, dy); wheel(K, C, (x, y, 1.3), (math.radians(90), 0, rz), r=0.38, w=0.24)
        for i in range(3):
            x, y = at(1.0 + i * 0.2, -0.3); K.box('gouge', (1.3, 0.05, 0.05), (x, y - 0.6, 1.02), C['rust_d'], rot=(0, 0, rz + 0.4), bevel=0)
    else:   # a sedan torn open: the roof peeled back off the cabin, a door gone
        x, y = at(0, 0); K.box('sedan_body', (4.4, 1.75, 0.7), (x, y, 0.55), C['sedan'], rot=(0, 0, rz), bevel=0.14)
        x, y = at(1.6, 0); K.box('sedan_hood', (1.2, 1.7, 0.12), (x, y, 0.92), C['sedan'], rot=(0, math.radians(-4), rz), bevel=0.04)
        x, y = at(-0.2, 0); K.box('sedan_cabin_dark', (2.0, 1.5, 0.1), (x, y, 0.92), C['char'], rot=(0, 0, rz), bevel=0)
        x, y = at(-1.6, 0); K.box('sedan_roof_peeled', (1.9, 1.5, 0.06), (x, y, 1.35), C['sedan'], rot=(0, math.radians(-55), rz), bevel=0.02)
        for dx in (-1.4, 1.4):
            for dy in (-0.85, 0.85):
                x, y = at(dx, dy); wheel(K, C, (x, y, 0.36), (math.radians(90), 0, rz), r=0.34, w=0.22)
        x, y = at(0.2, -1.6); K.box('sedan_door', (1.0, 0.06, 0.6), (x, y, 0.04), C['sedan'], rot=(math.radians(90), 0, rz + 0.5), bevel=0)


def lair_ground(K, C, rnd):
    # the dug hollow in front, the spoil thrown round it
    K.cyl('hollow', 1.2, 0.04, (1.4, -2.0, 0.025), C['char'], n=16).scale = (1.0, 0.8, 1.0)
    for i in range(12):
        a = i / 12.0 * 6.28; rock(K, 'spoil', 0.26 + 0.12 * rnd.random(), (1.4 + math.cos(a) * 1.5, -2.0 + math.sin(a) * 1.2, 0.06), C['dirt'], seed=200 + i, squash=0.45)
    # the ribcage of something big, half sunk, and long bones
    for i in range(5):
        x0 = -2.2 + i * 0.3
        K.tube('rib', [(x0, -1.2, 0.03), (x0 + 0.08, -1.6, 0.55), (x0 + 0.04, -2.1, 0.7), (x0, -2.5, 0.45)], 0.04, C['bone'])
    K.tube('spine', [(-2.4, -1.25, 0.06), (-0.7, -1.3, 0.08)], 0.06, C['bone_d'])
    for i in range(7):
        a = rnd.uniform(0, 6.28); d = rnd.uniform(1.8, 3.0)
        K.cyl('bone', 0.045, 0.4 + 0.35 * rnd.random(), (0.6 + math.cos(a) * d, -1.4 + math.sin(a) * d * 0.7, 0.05), C['bone'] if i % 2 else C['bone_d'],
              rot=(math.radians(90), 0, rnd.uniform(0, 6.28)), n=6)
    K.sphere('skull', 0.26, (2.6, -0.7, 0.18), C['bone'], n=6).scale = (1.35, 0.9, 0.8)
    K.box('skull_eye', (0.08, 0.04, 0.08), (2.45, -0.93, 0.22), C['char'], bevel=0)
    for i in range(12):   # a pile of shoes by the van
        K.box('shoe', (0.26, 0.1, 0.09), (-3.2 + rnd.uniform(-0.45, 0.45), -0.5 + rnd.uniform(-0.35, 0.35), 0.05 + 0.05 * (i % 3)), C['shoe'] if i % 3 else C['shoe2'],
              rot=(rnd.uniform(-0.5, 0.5), rnd.uniform(-0.5, 0.5), rnd.uniform(0, 6.28)), bevel=0.02)
    K.catcher('floor', -6, 6, -5, 5)


def b_camp(K, C, axis):
    """a camp: a ridge tent and a lean-to tarp (tinted), a fire ring, crates, a lawn chair facing away, its banner"""
    import random
    rnd = random.Random(9)
    patch(K, C, 3.0, (0.0, 0.2, 0), C['trodden'], seed=31, squash=0.9)
    # the ridge tent: two sloped cloth panels over a ridge pole, the flap open on a dark inside
    tx, ty, tr = -1.3, 0.9, math.radians(28)
    L, Wd, Hh = 2.2, 1.7, 1.25
    c, s_ = math.cos(tr), math.sin(tr)
    def P(x, y, z): return (tx + x * c - y * s_, ty + x * s_ + y * c, z)
    v = [P(-L / 2, -Wd / 2, 0), P(L / 2, -Wd / 2, 0), P(L / 2, 0, Hh), P(-L / 2, 0, Hh), P(L / 2, Wd / 2, 0), P(-L / 2, Wd / 2, 0)]
    tent = mesh(K, 'tent_canvas', v, [(0, 1, 2, 3), (3, 2, 4, 5)], C['canvas'])   # the tent is canvas; the owner's colour is the tarp and the banner
    sol = tent.modifiers.new('thick', 'SOLIDIFY'); sol.thickness = 0.03
    back = mesh(K, 'tent_back', [P(L / 2, -Wd / 2, 0), P(L / 2, Wd / 2, 0), P(L / 2, 0, Hh)], [(0, 1, 2)], C['canvas'])
    door = mesh(K, 'tent_door', [P(-L / 2 + 0.02, -Wd / 2 + 0.25, 0.01), P(-L / 2 + 0.02, Wd / 2 - 0.25, 0.01), P(-L / 2 + 0.02, 0, Hh - 0.15)], [(0, 1, 2)], C['char'])
    flap = mesh(K, 'tent_flap', [P(-L / 2, -Wd / 2, 0), P(-L / 2, 0, Hh), P(-L / 2 - 0.5, -Wd / 2 - 0.1, 0.05)], [(0, 1, 2)], C['canvas'])
    K.tube('tent_pole', [P(-L / 2 - 0.05, 0, 0), P(-L / 2 - 0.05, 0, Hh + 0.1)], 0.025, C['wood_d'])
    K.tube('guy', [P(-L / 2 - 0.05, 0, Hh + 0.05), P(-L / 2 - 0.9, 0, 0)], 0.008, C['steel_d'])
    # the lean-to: a tarp off two poles down to the ground, over the crates
    for p in ((1.0, 1.7), (2.3, 1.2)):
        K.cyl('pole', 0.035, 1.4, (p[0], p[1], 0.7), C['wood_d'], n=6)
    tarp(K, 'tarp_poly', 1.4, 1.1, (1.2, 1.2, 0.05, 0.05), 0.1, C['poly'], (1.65, 2.05, 0.0), rot=(0, 0, math.radians(-20)))   # a blue poly tarp, every camp's; the owner's colour flies on the banner
    for i, (x, y) in enumerate(((1.3, 2.1), (1.9, 2.3), (2.2, 1.8))):
        K.box('crate', (0.5, 0.38, 0.34), (x, y, 0.17 + (0.34 if i == 1 else 0)), C['crate'] if i != 2 else C['wood'], rot=(0, 0, rnd.uniform(-0.3, 0.3)))
    # the fire ring: stones round ash and embers, logs, a pot on a tripod
    fx, fy = 0.3, -0.5
    for i in range(9):
        a = i / 9.0 * 6.28; rock(K, 'ring_stone', 0.14, (fx + math.cos(a) * 0.48, fy + math.sin(a) * 0.48, 0.07), C['rock_d'], seed=300 + i)
    K.cyl('fire_ash', 0.4, 0.03, (fx, fy, 0.02), C['ash'], n=12)
    for i in range(4):
        a = i * 1.57 + 0.3; K.cyl('log', 0.06, 0.7, (fx + math.cos(a) * 0.1, fy + math.sin(a) * 0.1, 0.12), C['wood_d'], rot=(math.radians(70), 0, a), n=6)
    K.sphere('embers', 0.2, (fx, fy, 0.08), C['ember'], n=6).scale = (1.0, 1.0, 0.5)
    for a in (0.0, 2.1, 4.2):
        K.tube('tripod', [(fx + math.cos(a) * 0.5, fy + math.sin(a) * 0.5, 0.0), (fx, fy, 1.0)], 0.018, C['steel_d'])
    K.tube('pot_chain', [(fx, fy, 1.0), (fx, fy, 0.66)], 0.008, C['steel_d'])
    K.cyl('pot', 0.15, 0.2, (fx, fy, 0.56), C['pot'], n=10)
    K.glow((fx, fy, 0.3), (255, 140, 50), 1.4, fire=True)
    # the lawn chair, facing away from the fire, toward the road
    cx, cy = 1.3, -1.5
    K.box('chair_seat', (0.46, 0.46, 0.05), (cx, cy, 0.4), C['plastic'], rot=(0, 0, 0.5))
    K.box('chair_back', (0.46, 0.05, 0.5), (cx - 0.11, cy + 0.19, 0.66), C['plastic'], rot=(math.radians(-14), 0, 0.5))
    for dx, dy in ((-0.2, -0.2), (0.2, -0.2), (-0.2, 0.2), (0.2, 0.2)):
        K.cyl('chair_leg', 0.018, 0.4, (cx + dx, cy + dy, 0.2), C['steel'], n=6)
    banner(K, C, (-2.6, -0.9), 2.9, 0, shadow=False)
    K.catcher('floor', -6, 6, -5, 5)


def b_camp_carts(K, C, axis):
    """a camp of carts: a dome tent, two shopping carts with a tarp strung between them over the bedding, a barrel fire, a mattress,
    its banner on a pole (tinted); the keepers are the map's own men"""
    import random
    rnd = random.Random(19)
    patch(K, C, 3.0, (0.0, 0.2, 0), C['trodden'], seed=33, squash=0.9)
    # the dome tent: a squashed half sphere of canvas with a dark door
    d = K.sphere('dome_tent', 1.0, (-1.4, 1.0, 0.0), C['canvas'], n=8); d.scale = (1.15, 1.0, 0.9)
    for v in d.data.vertices:
        if v.co.z < 0: v.co.z = 0.0
    K.box('dome_door', (0.6, 0.05, 0.7), (-1.3, 0.0, 0.35), C['char'], bevel=0)
    # two shopping carts, a tarp strung between their handles over a mattress
    def cart(x, y, rz):
        c, s_ = math.cos(rz), math.sin(rz)
        def P(dx, dy, dz): return (x + dx * c - dy * s_, y + dx * s_ + dy * c, dz)
        for dz in (0.45, 0.9):
            K.box('cart_rim', (0.95, 0.04, 0.03), P(0, -0.28, dz), C['cartwire'], rot=(0, 0, rz), bevel=0)
            K.box('cart_rim', (0.95, 0.04, 0.03), P(0, 0.28, dz), C['cartwire'], rot=(0, 0, rz), bevel=0)
            K.box('cart_rim', (0.04, 0.56, 0.03), P(-0.47, 0, dz), C['cartwire'], rot=(0, 0, rz), bevel=0)
            K.box('cart_rim', (0.04, 0.56, 0.03), P(0.47, 0, dz), C['cartwire'], rot=(0, 0, rz), bevel=0)
        for i in range(6):
            K.box('cart_wire', (0.02, 0.56, 0.45), P(-0.45 + i * 0.18, 0, 0.68), C['cartwire'], rot=(0, 0, rz), bevel=0)
        K.box('cart_load', (0.8, 0.45, 0.35), P(0, 0, 0.62), C['crate'] if x > 0 else C['shoe2'], rot=(0, 0, rz), bevel=0.05)
        K.box('cart_handle', (0.05, 0.6, 0.05), P(-0.55, 0, 1.0), C['steel_d'], rot=(0, 0, rz), bevel=0)
        for dx in (-0.4, 0.4):
            for dy in (-0.24, 0.24):
                K.cyl('cart_wheel', 0.07, 0.04, P(dx, dy, 0.07), C['black'], rot=(math.radians(90), 0, rz), n=8)
                K.cyl('cart_leg', 0.015, 0.4, P(dx, dy, 0.3), C['cartwire'], n=5)
    cart(1.3, 2.0, math.radians(15)); cart(2.4, 0.7, math.radians(-70))
    tarp(K, 'tarp_poly', 1.6, 1.3, (1.0, 1.0, 0.95, 0.95), 0.25, C['poly'], (1.75, 1.35, 0.0), rot=(0, 0, math.radians(-30)))
    K.box('mattress', (1.7, 0.9, 0.18), (1.6, 1.3, 0.09), C['shoe2'], rot=(0, 0, math.radians(-30)), bevel=0.06)
    # the barrel fire, its glow drawn live
    K.cyl('fire_barrel', 0.3, 0.85, (0.2, -0.6, 0.43), C['rust'], n=14)
    K.cyl('barrel_embers', 0.27, 0.04, (0.2, -0.6, 0.86), C['ember'], n=14)
    for i in range(3):
        K.box('barrel_hole', (0.08, 0.04, 0.1), (0.2 + math.cos(i * 2.1) * 0.3, -0.6 + math.sin(i * 2.1) * 0.3, 0.3), C['ember'], rot=(0, 0, i * 2.1), bevel=0)
    K.glow((0.2, -0.6, 0.95), (255, 140, 50), 1.2, fire=True)
    for i in range(5):
        K.box('pallet_slat', (0.9, 0.12, 0.03), (-0.6 + rnd.uniform(-0.3, 0.3), -1.3 + rnd.uniform(-0.3, 0.3), 0.02 + 0.03 * i), C['wood'], rot=(0, 0, rnd.uniform(0, 3.14)), bevel=0)
    banner(K, C, (-2.6, -0.9), 2.9, 0, shadow=False)
    K.catcher('floor', -6, 6, -5, 5)


def b_yard(K, C, axis):
    """a yard of dead machines: two robot hulks slumped against each other, a scrap heap, a work lamp on a pole, its banner"""
    import random
    rnd = random.Random(13)
    patch(K, C, 3.0, (0.2, 0.0, 0), C['oiled'], seed=41, squash=0.85)

    def hulk(x, y, rz, lean, eye_lit):
        c, s_ = math.cos(rz), math.sin(rz)
        def P(dx, dy, dz): return (x + dx * c - dy * s_, y + dx * s_ + dy * c, dz)
        K.box('robot_hip', (0.6, 0.45, 0.3), P(0, 0.05, 0.28), C['robot_d'], rot=(0, 0, rz), bevel=0.04)
        for sx in (-1, 1):   # the legs out in front of it, sat down
            K.cyl('robot_thigh', 0.1, 0.7, P(sx * 0.2, -0.35, 0.16), C['robot'], rot=(math.radians(90), 0, rz), n=8)
            K.box('robot_foot', (0.2, 0.3, 0.14), P(sx * 0.2, -0.78, 0.1), C['robot_d'], rot=(0, 0, rz), bevel=0.03)
        K.box('robot_chest', (0.75, 0.5, 0.75), P(0, 0.18 + lean * 0.3, 0.78), C['robot'], rot=(lean, 0, rz), bevel=0.1)
        K.box('robot_plate', (0.5, 0.04, 0.35), P(0, -0.08 + lean * 0.3, 0.82), C['robot_d'], rot=(lean, 0, rz), bevel=0)
        K.sphere('robot_head', 0.22, P(0.05, 0.05 + lean * 0.6, 1.3), C['robot'], n=7).scale = (1.0, 0.95, 0.85)
        K.box('robot_visor', (0.28, 0.06, 0.08), P(0.05, -0.15 + lean * 0.6, 1.3), C['eye'] if eye_lit else C['steel_d'], rot=(lean, 0, rz), bevel=0)
        for sx in (-1, 1):
            K.cyl('robot_arm', 0.08, 0.75, P(sx * 0.5, -0.05, 0.55), C['robot_d'], rot=(math.radians(20), sx * 0.3, rz), n=8)
            K.sphere('robot_hand', 0.1, P(sx * 0.55, -0.2, 0.18), C['robot_d'], n=5)
        if eye_lit: K.glow(P(0.05, -0.2 + lean * 0.6, 1.3), (255, 60, 40), 0.25, eye=True)
    hulk(-1.0, 0.5, 0.25, -0.25, False)
    hulk(0.6, 0.9, -0.45, -0.1, True)
    for i in range(16):   # the scrap heap
        a = rnd.uniform(0, 6.28); d = rnd.uniform(0, 0.9)
        K.box('scrap', (0.25 + 0.4 * rnd.random(), 0.18 + 0.25 * rnd.random(), 0.05 + 0.08 * rnd.random()), (2.0 + math.cos(a) * d, -0.8 + math.sin(a) * d, 0.08 + 0.3 * (1 - d) * rnd.random()),
              C['rust'] if i % 3 else C['steel'], rot=(rnd.uniform(-0.6, 0.6), rnd.uniform(-0.6, 0.6), rnd.uniform(0, 6.28)), bevel=0)
    wheel(K, C, (0.2, -1.4, 0.12), (0, 0, 0), r=0.32, w=0.2)
    # the work lamp on its pole, aimed at the hulks
    K.cyl('lamp_pole', 0.045, 2.5, (-0.3, 2.0, 1.25), C['steel_d'], n=6)
    K.box('lamp_head', (0.32, 0.22, 0.22), (-0.3, 1.82, 2.45), C['steel_d'], rot=(math.radians(-35), 0, 0), bevel=0.02)
    K.box('lamp_lens', (0.27, 0.03, 0.18), (-0.3, 1.7, 2.39), C['lamp'], rot=(math.radians(-35), 0, 0), bevel=0)
    K.glow((-0.3, 1.65, 2.35), (255, 220, 160), 0.5, lamp=True)
    banner(K, C, (-2.4, -0.9), 2.9, 0, shadow=False)
    K.catcher('floor', -6, 6, -5, 5)


def b_ruin(K, C, axis):
    """a tall place that burned out: a shell, the floors gone, soot up from every window, every window black but one"""
    import random
    rnd = random.Random(17)
    W, D, FH, floors = 4.4, 3.6, 2.0, 3
    H = FH * floors + 0.3
    ww, wh, sill = 0.75, 1.1, 0.55

    def wall(cx, cy, length, rz, side):
        cols = 3 if length > 4.0 else 2
        bay = length / cols
        c, s_ = math.cos(rz), math.sin(rz)
        def P(x, z, o=0.0): return (cx + c * x - s_ * o, cy + s_ * x + c * o, z)
        out = -1.0 if side in ('front', 'left') else 1.0
        broke = rnd.randrange(cols)   # one bay's top storey is gone
        for f in range(floors):
            z0 = f * FH
            for i in range(cols):
                x0 = -length / 2 + i * bay
                if f == floors - 1 and i == broke and side in ('front', 'right'):
                    K.box('wall', (bay, 0.24, sill * 0.6), P(x0 + bay / 2, z0 + sill * 0.3), C['wall_soot'], rot=(0, 0, rz), bevel=0.02)
                    continue
                pw = (bay - ww) / 2
                K.box('wall', (pw, 0.24, FH), P(x0 + pw / 2, z0 + FH / 2), C['wall'], rot=(0, 0, rz), bevel=0.0)
                K.box('wall', (pw, 0.24, FH), P(x0 + bay - pw / 2, z0 + FH / 2), C['wall'], rot=(0, 0, rz), bevel=0.0)
                K.box('wall', (ww, 0.24, sill), P(x0 + bay / 2, z0 + sill / 2), C['wall'], rot=(0, 0, rz), bevel=0.0)
                top = FH - sill - wh
                K.box('wall', (ww, 0.24, top), P(x0 + bay / 2, z0 + sill + wh + top / 2), C['wall_soot'], rot=(0, 0, rz), bevel=0.0)
                lit = (side == 'front' and f == 1 and i == 1)
                K.box('window', (ww, 0.06, wh), P(x0 + bay / 2, z0 + sill + wh / 2, -out * 0.1), C['window_lit'] if lit else C['window'], rot=(0, 0, rz), bevel=0)
                K.box('soot', (ww * 1.1, 0.03, 0.6), P(x0 + bay / 2, z0 + sill + wh + 0.25, out * 0.13), C['wall_soot'], rot=(0, 0, rz), bevel=0)
        K.box('parapet', (length, 0.28, 0.3), P(0, H - 0.15), C['wall_soot'], rot=(0, 0, rz), bevel=0.02)
    wall(0, -D / 2, W, 0, 'front'); wall(0, D / 2, W, 0, 'back'); wall(-W / 2, 0, D, math.radians(90), 'left'); wall(W / 2, 0, D, math.radians(90), 'right')
    K.box('inside', (W - 0.4, D - 0.4, 0.05), (0, 0, 0.05), C['char'], bevel=0)
    for i in range(14):   # what fell out of it
        rock(K, 'debris', 0.2 + 0.22 * rnd.random(), (rnd.uniform(-3.0, 3.0), rnd.uniform(-3.2, -2.0), 0.07), C['wall'] if i % 2 else C['char'], seed=500 + i, squash=0.5)
    K.box('fallen_beam', (2.2, 0.22, 0.22), (1.1, -2.7, 0.13), C['char'], rot=(0, 0.1, 0.4), bevel=0)
    K.catcher('floor', -6, 6, -5, 5)


def b_mast(K, C, axis):
    """a legendary mast: a three-legged lattice on guys, a dish, a hut at its foot; the red light is drawn live"""
    H = 8.5; r0, r1 = 0.65, 0.22
    legs = [(math.cos(a), math.sin(a)) for a in (math.radians(90), math.radians(210), math.radians(330))]
    def at(i, z):
        r = r0 + (r1 - r0) * z / H; return (legs[i][0] * r, legs[i][1] * r, z)
    for i in range(3):
        K.tube('mast_leg', [at(i, 0), at(i, H)], 0.05, C['steel_d'])
    n = 12
    for k in range(n):
        z0, z1 = H * k / n, H * (k + 1) / n
        for i in range(3):
            j = (i + 1) % 3
            K.tube('mast_brace', [at(i, z0), at(j, z1)], 0.018, C['steel'])
            K.tube('mast_ring', [at(i, z1), at(j, z1)], 0.015, C['steel'])
    K.cyl('mast_top', 0.06, 1.2, (0, 0, H + 0.6), C['steel_d'], n=6)
    K.sphere('mast_lamp', 0.12, (0, 0, H + 1.25), C['redlight'], n=6)
    K.glow((0, 0, H + 1.25), (255, 40, 30), 0.35, blink=True)
    K.cyl('dish', 0.55, 0.15, (0.35, -0.3, 6.0), C['white'], rot=(math.radians(70), 0, math.radians(20)), n=16, r2=0.3)
    for i in range(3):   # the guys out to their anchors
        a = math.radians(30 + 120 * i); gx, gy = math.cos(a) * 3.4, math.sin(a) * 3.4
        K.tube('guy', [(gx, gy, 0.05), at(i, H * 0.7)], 0.01, C['steel_d'])
        K.box('anchor', (0.4, 0.4, 0.2), (gx, gy, 0.1), C['concrete_d'])
    # the hut at its foot, a door hanging open
    K.box('hut', (1.8, 1.4, 1.6), (1.6, -1.2, 0.8), C['concrete'], bevel=0.04)
    K.box('hut_roof', (2.0, 1.6, 0.12), (1.6, -1.2, 1.66), C['steel_d'], rot=(0.05, 0, 0), bevel=0)
    K.box('hut_door', (0.06, 0.8, 1.2), (0.95, -2.0, 0.6), C['rust'], rot=(0, 0, math.radians(-60)), bevel=0)
    K.catcher('floor', -6, 6, -5, 5)


def banner(K, C, foot, tall, frame, shadow=True):
    """a banner on a real pole: a weighted foot, the pole, a crossbar, the cloth hanging off it in folds (two winds)"""
    x, y = foot
    K.cyl('banner_foot', 0.28, 0.16, (x, y, 0.08), C['concrete_d'], n=10)
    K.cyl('banner_pole', 0.045, tall, (x, y, tall / 2), C['steel_d'], n=8)
    K.sphere('banner_cap', 0.07, (x, y, tall + 0.02), C['steel_d'], n=5)
    cw, ch = 1.15, 1.25
    K.cyl('banner_bar', 0.025, cw + 0.15, (x + cw / 2, y, tall - 0.1), C['steel_d'], rot=(0, math.radians(90), 0), n=6)
    v, f = [], []
    nu, nv = 10, 8
    for j in range(nv + 1):
        for i in range(nu + 1):
            u, t = i / float(nu), j / float(nv)
            wave = 0.12 * math.sin(u * math.pi * (2.0 if frame == 0 else 2.5) + (0.0 if frame == 0 else 1.4)) * (0.4 + 0.6 * t)
            flick = (0.18 * t * t * u if frame == 0 else 0.26 * t * t * u)   # the free bottom corner lifts in the wind
            v.append((x + 0.04 + u * cw, y + wave, tall - 0.12 - t * ch + flick))
    for j in range(nv):
        for i in range(nu):
            a = j * (nu + 1) + i; f.append((a, a + 1, a + nu + 2, a + nu + 1))
    # a ragged bottom: two notches cut out of the hem
    o = mesh(K, 'banner_cloth', v, f, C['cloth'], smooth=True)
    s = o.modifiers.new('thick', 'SOLIDIFY'); s.thickness = 0.015
    K.tint.append(o)
    if shadow: K.catcher('floor', -3, 4, -3, 3)


def b_grave(K, C, axis, mine=False):
    """a grave where a man fell: a low mound of turned dirt, a cross of two weathered slats lashed with wire, stones on the mound; his
    own man's cross carries his helmet"""
    import random
    rnd = random.Random(23 if mine else 29)
    m = K.sphere('grave_mound', 0.9, (0, 0, 0), C['dirt'], n=6); m.scale = (1.05, 0.55, 0.32)
    for v in m.data.vertices:
        if v.co.z < 0: v.co.z = 0.0
    for i in range(5):
        rock(K, 'grave_stone', 0.1 + 0.05 * rnd.random(), (rnd.uniform(-0.6, 0.6), rnd.uniform(-0.3, 0.3), 0.22), C['rock_d'], seed=600 + i + (9 if mine else 0), squash=0.6)
    wood = C['wood_d'] if mine else C['wood']
    lean = math.radians(-6 if mine else 8)
    K.box('grave_post', (0.09, 0.07, 1.25), (0.62, 0.05, 0.58), wood, rot=(0, lean, 0), bevel=0.01)
    K.box('grave_bar', (0.62, 0.07, 0.08), (0.62 + math.sin(lean) * 0.35, 0.03, 0.92), wood, rot=(0, lean, 0), bevel=0.01)
    K.tube('grave_wire', [(0.58, -0.02, 0.88), (0.68, -0.02, 0.96)], 0.012, C['steel_d'])
    if mine:   # his helmet hung on the post
        K.sphere('grave_helmet', 0.16, (0.62 + math.sin(lean) * 0.6, -0.04, 1.14), C['crate'], n=6).scale = (1.0, 1.0, 0.7)
    K.catcher('floor', -3, 3, -2, 2)


def b_bundle(K, C, axis, n=3):
    """the people who fell, under a tarp by the road: long shapes under one sheet, its ropes, a boot showing; no blood, no face"""
    for i in range(n):   # each one wrapped in its own tarp, tied at the neck, the waist and the knees, laid side by side
        y = (i - (n - 1) / 2.0) * 0.6
        wrap = C['poly'] if i % 2 == 0 else C['canvas']
        body = K.sphere('bundle_wrap', 0.5, (0, y, 0.0), wrap, n=8); body.scale = (1.8, 0.5, 0.4)
        for v in body.data.vertices:
            if v.co.z < 0: v.co.z = 0.0
            if v.co.x < -0.3: v.co.z *= 0.85   # the feet end lower than the shoulders
        K.sphere('bundle_head', 0.2, (0.78, y, 0.14), wrap, n=6).scale = (1.0, 1.0, 0.85)
        for u in (-0.5, 0.05, 0.55):
            r_ = K.cyl('bundle_rope', 0.27 if u < 0.3 else 0.22, 0.04, (u, y, 0.0), C['wood_d'], rot=(0, math.radians(90), 0), n=12); r_.scale = (0.75, 1.0, 1.0)
        if i == 0: K.box('bundle_boot', (0.14, 0.12, 0.2), (-0.98, y - 0.08, 0.1), C['black'], bevel=0.02)
    K.catcher('floor', -3, 3, -3, 3)


def b_banner(frame):
    def build(K, C, axis):
        banner(K, C, (0.0, 0.0), 3.4, frame)
    return build


BUILD = {
    'barricade_x': (b_barricade, 'x'), 'barricade_y': (b_barricade, 'y'), 'truck_x': (b_truck, 'x'), 'truck_y': (b_truck, 'y'),
    'overpass_x': (b_overpass, 'x'), 'overpass_y': (b_overpass, 'y'), 'slide': (b_slide, 'x'), 'lair': (b_lair, 'x'), 'camp': (b_camp, 'x'),
    'lair_pickup': (lambda K, C, a: b_lair(K, C, a, 'pickup'), 'x'), 'lair_sedan': (lambda K, C, a: b_lair(K, C, a, 'sedan'), 'x'),
    'camp_carts': (b_camp_carts, 'x'),
    'grave': (lambda K, C, a: b_grave(K, C, a, False), 'x'), 'grave_mine': (lambda K, C, a: b_grave(K, C, a, True), 'x'),
    'bundle_1': (lambda K, C, a: b_bundle(K, C, a, 1), 'x'), 'bundle_3': (lambda K, C, a: b_bundle(K, C, a, 3), 'x'),
    'yard': (b_yard, 'x'), 'ruin': (b_ruin, 'x'), 'mast': (b_mast, 'x'), 'banner_0': (b_banner(0), 'b'), 'banner_1': (b_banner(1), 'b'),
}


# =================================================================================================================== THE RENDER
def render(pid, quick=False):
    import bpy, mathutils
    import numpy as np
    from PIL import Image
    global NE
    import bohemia_neon_one_the_towns_get_a_little_cyberpunk_12_15_26 as NE
    import bohemia_direction_master_rig as RIG
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    t = math.radians(TILT)
    fn_build, axis = BUILD[pid]
    root = bpy.data.objects.new('stretch', None); sc.collection.objects.link(root)
    root.scale = (1, 1, ZS)
    # the model's own x runs across the road; a road along the map's x is crossed along its y, and the other way about
    root.rotation_euler = (0, 0, 0.0 if axis == 'b' else (rot_of('y') if axis == 'x' else rot_of('x')))
    K = NE.Kit(bpy, root, ZS); K.tint = []
    C = mats(K)
    fn_build(K, C, axis)
    bpy.context.view_layer.update()
    lit = set(m.name for m, d, n in K.emit)
    plain = [o for o in K.objs if o.type == 'MESH' and not any(m.name in lit or m.name.startswith(('glass', 'ground_')) for m in o.data.materials)]
    RIG.source_pass(plain, float(RIG.G['wear']), 1.0, hash(pid) % 5)
    RIG.dent_pass([o for o in plain if len(o.data.vertices) <= 64], 1.0)
    sun = RIG.light_and_film(sc, dict(sun_rot=list(RIG.G['sun_rot_deg'])))
    sc.render.film_transparent = True
    bpy.context.view_layer.update()
    up = mathutils.Vector((0, math.cos(t), math.sin(t)))
    us, vs = [], []
    dg = bpy.context.evaluated_depsgraph_get()
    for o in K.objs:
        ev = o.evaluated_get(dg)
        try: me = ev.to_mesh()
        except Exception: continue
        mw = o.matrix_world
        for v in me.vertices:
            w = mw @ v.co; us.append(w.x); vs.append(w.dot(up))
        ev.to_mesh_clear()
    pad = 3; sh = 1.2   # the shadow falls down and right: room for it
    left = int(math.ceil(-min(us) * PPM)) + pad; right = int(math.ceil(max(us) * PPM + sh * PPM)) + pad
    top = int(math.ceil(max(vs) * PPM)) + pad; bot = int(math.ceil(-min(vs) * PPM + sh * PPM * 0.5)) + pad
    Wp, Hp = left + right, top + bot
    x_left = -left / PPM; v_top = top / PPM
    uc = x_left + Wp / (2 * PPM); vc = v_top - Hp / (2 * PPM)
    cd = bpy.data.cameras.new('cam'); cd.type = 'ORTHO'; cd.sensor_fit = 'HORIZONTAL'; cd.ortho_scale = Wp / PPM
    if Hp > Wp: cd.sensor_fit = 'VERTICAL'; cd.ortho_scale = Hp / PPM
    cam = bpy.data.objects.new('cam', cd); sc.collection.objects.link(cam); sc.camera = cam
    cam.rotation_euler = (t, 0, 0)
    fwd = mathutils.Vector((0, math.sin(t), -math.cos(t)))
    cam.location = mathutils.Vector((uc, 0, 0)) + up * vc - fwd * 60; cd.clip_end = 200
    sc.render.resolution_x, sc.render.resolution_y = Wp, Hp; sc.render.resolution_percentage = 100
    sc.cycles.samples = 12 if quick else 48; sc.cycles.use_denoising = True; sc.cycles.use_adaptive_sampling = True
    sc.cycles.max_bounces = 4; sc.cycles.diffuse_bounces = 2; sc.cycles.glossy_bounces = 1; sc.cycles.transmission_bounces = 0
    try: sc.render.threads_mode = 'FIXED'; sc.render.threads = int(os.environ.get('MARKERS_THREADS', '4'))
    except Exception: pass

    def px(p):   # a point in the model's metres -> the sprite's pixel
        w = root.matrix_world @ mathutils.Vector(p); return [round((w.x - x_left) * PPM, 1), round((v_top - w.dot(up)) * PPM, 1)]
    os.makedirs(TMP, exist_ok=True)
    cloth = [o for o in K.tint]
    cloth_mats = set(m.name for o in cloth for m in o.data.materials)

    def cloth_colour(rgb):
        for m in bpy.data.materials:
            if m.name not in cloth_mats or not m.node_tree: continue
            for n in m.node_tree.nodes:
                if n.type == 'RGB': n.outputs[0].default_value = tuple(rgb) + (1,)
            b = m.node_tree.nodes.get('Principled BSDF')
            if b and not b.inputs['Base Color'].links: b.inputs['Base Color'].default_value = tuple(rgb) + (1,)

    def shoot(name):
        fn = os.path.join(TMP, '%s_%s.png' % (pid, name)); sc.render.filepath = fn
        bpy.ops.render.render(write_still=True)
        return np.asarray(Image.open(fn).convert('RGBA')).astype(np.int32)
    with_shadow = shoot('shadow')
    for o in K.catch: o.hide_render = True
    body = shoot('body')
    tint = None
    if cloth:
        cloth_colour(NE.lin('#d8d8d8'))
        for o in K.objs:
            if o not in cloth: o.is_holdout = True
        tint = shoot('tint')
        for o in K.objs: o.is_holdout = False
        cloth_colour(NE.lin(TINT_DEFAULT))
    # THE POST: the body's edge on or off (a pixel edge, never a blur), the ring one step darker, the shadow soft under it
    thr = int(RIG.G['alpha_threshold']); smax = int(round(float(RIG.G['shadow_alpha_max']) * 255))
    a = body.copy(); on = a[..., 3] > thr
    a[..., 3] = np.where(on, 255, 0)
    inner = on.copy()
    inner[1:, :] &= on[:-1, :]; inner[:-1, :] &= on[1:, :]; inner[:, 1:] &= on[:, :-1]; inner[:, :-1] &= on[:, 1:]
    ring = on & ~inner
    a[..., :3][ring] = np.clip(a[..., :3][ring] - int(RIG.G['ring']), 0, 255)
    shadow_a = np.minimum(with_shadow[..., 3], smax)
    sh_px = (~on) & (shadow_a > 6)
    a[..., 0][sh_px] = 14; a[..., 1][sh_px] = 11; a[..., 2][sh_px] = 8; a[..., 3][sh_px] = shadow_a[sh_px]
    os.makedirs(REC, exist_ok=True)
    Image.fromarray(a.astype(np.uint8)).save(os.path.join(TMP, '%s_post.png' % pid))
    if tint is not None:
        ta = tint.copy(); ton = (ta[..., 3] > thr) & on
        lum = (0.3 * ta[..., 0] + 0.59 * ta[..., 1] + 0.11 * ta[..., 2])
        ref = np.percentile(lum[ton], 80) if ton.any() else 200.0
        k = np.clip(lum * (235.0 / max(ref, 1.0)), 0, 255)
        out = np.zeros_like(ta); out[..., 0] = k; out[..., 1] = k; out[..., 2] = k; out[..., 3] = np.where(ton, 255, 0)
        Image.fromarray(out.astype(np.uint8)).save(os.path.join(TMP, '%s_tintpost.png' % pid))
    # the foot: where the model's ground origin falls; the glows and lights where they are
    rec = dict(id=pid, size=[Wp, Hp], foot=px((0, 0, 0)), ppm=PPM, scale_vs_men=SCALE, tilt=TILT, zs=round(ZS, 4), axis=axis,
               glows=[dict({k: v for k, v in g.items() if k != 'pts'}, at=px(g['pts'][0]), r_px=round(g['r_m'] * PPM, 1)) for g in K.glows],
               tint=bool(cloth), materials=K.matlog, parts=sorted(set(o.name.split('.')[0] for o in K.objs)), objects=len(K.objs))
    json.dump(rec, open(os.path.join(TMP, pid + '.json'), 'w'), indent=1)
    print('drawn', pid, Wp, Hp, 'objects', len(K.objs), flush=True)
    return rec


# =================================================================================================================== THE SHEET
def pack():
    """every post render cut to what is there and packed into one sheet; the tint layers in the same cells of a second sheet"""
    from PIL import Image
    import numpy as np
    os.makedirs(OUT, exist_ok=True)
    cells, ims, tims = {}, {}, {}
    for pid in IDS:
        jf = os.path.join(TMP, pid + '.json')
        if not os.path.exists(jf): print('missing', pid); continue
        rec = json.load(open(jf))
        im = Image.open(os.path.join(TMP, pid + '_post.png')).convert('RGBA')
        bb = im.getbbox(); cut = im.crop(bb); ims[pid] = cut
        tp = os.path.join(TMP, pid + '_tintpost.png')
        tims[pid] = Image.open(tp).convert('RGBA').crop(bb) if rec.get('tint') and os.path.exists(tp) else None
        fx, fy = rec['foot'][0] - bb[0], rec['foot'][1] - bb[1]
        cells[pid] = dict(w=cut.width, h=cut.height, foot=[round(fx, 1), round(fy, 1)], axis=rec['axis'], tint=tims[pid] is not None,
                          glows=[dict(g, at=[round(g['at'][0] - bb[0], 1), round(g['at'][1] - bb[1], 1)]) for g in rec['glows']],
                          parts=rec['parts'], objects=rec['objects'], materials=len(rec['materials']))
    # shelf packing, tall first
    order = sorted(cells, key=lambda k: -cells[k]['h'])
    SW = 1024; x = y = sh = 0; pad = 2
    for k in order:
        c = cells[k]
        if x + c['w'] > SW: x = 0; y += sh + pad; sh = 0
        c['x'], c['y'] = x, y; x += c['w'] + pad; sh = max(sh, c['h'])
    H = y + sh
    sheet = Image.new('RGBA', (SW, H), (0, 0, 0, 0)); tsheet = Image.new('RGBA', (SW, H), (0, 0, 0, 0))
    for k, c in cells.items():
        sheet.alpha_composite(ims[k], (c['x'], c['y']))
        if tims[k] is not None: tsheet.alpha_composite(tims[k], (c['x'], c['y']))
    sheet.save(os.path.join(OUT, 'markers.webp'), 'WEBP', lossless=True, quality=100, method=6)
    tsheet.save(os.path.join(OUT, 'markers_tint.webp'), 'WEBP', lossless=True, quality=100, method=6)
    data = dict(version=1, lane='MARKERS ONE 12/15/26', ask=1229, rule="screen law 13 (no placeholder ever), COLOUR IS TERRITORY",
                about="the map's markers as real things: modelled in Blender, rendered at the map's own camera (30 degrees up, the grid at 45, "
                      "heights stretched 1/sin 60) through the master rig's sun, film and wear, half of true size beside the men; drawn with the men's "
                      "ruler (man_px: a man at full size is 98 art px). tools/bohemia_markers_one_the_map_markers_are_real_12_15_26.py",
                man_px=98, ppm=PPM, scale_vs_men=SCALE, camera=dict(tilt=TILT, grid_turn=45, zs=round(ZS, 4)),
                size=[SW, H], decoded_mb=round(SW * H * 4 * 2 / 1e6, 2), tint_default=TINT_DEFAULT, cells=cells)
    json.dump(data, open(os.path.join(OUT, 'markers.json'), 'w'), indent=1)
    print('packed', len(cells), 'cells', SW, 'x', H)


def sheet_card():
    """a proof card: every marker on a strip of the map's own ground colour, tinted three ways where it is tinted"""
    from PIL import Image, ImageDraw
    import numpy as np
    d = json.load(open(os.path.join(OUT, 'markers.json')))
    S = Image.open(os.path.join(OUT, 'markers.webp')).convert('RGBA'); T = Image.open(os.path.join(OUT, 'markers_tint.webp')).convert('RGBA')
    ids = [k for k in IDS if k in d['cells']]
    W = 1400; card = Image.new('RGBA', (W, 900), (58, 54, 50, 255)); dr = ImageDraw.Draw(card)
    x, y, rowh = 20, 20, 0
    cols = ['#8a2f1c', '#2f6f86', '#b8862a']
    for k in ids:
        c = d['cells'][k]; im = S.crop((c['x'], c['y'], c['x'] + c['w'], c['y'] + c['h']))
        if c['tint']:
            tl = np.asarray(T.crop((c['x'], c['y'], c['x'] + c['w'], c['y'] + c['h']))).astype(float)
            reps = []
            for col in cols:
                rgb = [int(col[i:i + 2], 16) for i in (1, 3, 5)]; b = np.asarray(im).astype(float).copy(); m = tl[..., 3] > 0
                for ch in range(3): b[..., ch][m] = tl[..., ch][m] * rgb[ch] / 255.0
                reps.append(Image.fromarray(b.astype(np.uint8)))
        else: reps = [im]
        for r_ in reps:
            r2 = r_.resize((r_.width * 2, r_.height * 2), Image.NEAREST)
            if x + r2.width > W - 20: x = 20; y += rowh + 26; rowh = 0
            card.alpha_composite(r2, (x, y)); dr.text((x, y + r2.height + 2), k, fill=(230, 220, 200, 255))
            x += r2.width + 16; rowh = max(rowh, r2.height)
    card = card.crop((0, 0, W, min(card.height, y + rowh + 30)))
    os.makedirs(REC, exist_ok=True); card.convert('RGB').save(os.path.join(REC, 'sheet.png'))
    print('card', os.path.join(REC, 'sheet.png'))


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'render'
    if cmd == 'render':
        want = [a for a in sys.argv[2:] if not a.startswith('--')] or IDS
        for pid in want: render(pid, quick='--quick' in sys.argv)
    elif cmd == 'pack': pack()
    elif cmd == 'sheet': sheet_card()
