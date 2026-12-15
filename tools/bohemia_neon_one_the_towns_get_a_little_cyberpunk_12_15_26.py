#!/usr/bin/env python3
"""BOHEMIA -- NEON ONE (12/15/26): THE TOWNS GET A LITTLE CYBERPUNK. VAMILY rule 651, ask row 1189.

PAOLO 12/15: 'I'm fucking with the vibes of everything we've done so far. It really is giving economic apocalypse... maybe in all
the settlements... just give like the buildings like cyberpunk like accessories... That would make sense in our world... I don't
want it to look like steampunk shit, but like, you know, Cyberpunk 2077... 1 or 2 building accessories or like... floor
accessories... just each different main settlement'. CYBERPUNK 2077 is named for this one department: the settlements' dressing
(how 2050 hardware sits on a ruin), never its story, names, art or words.

WHAT THIS MAKES: every main town (the thirteen faction seats; Custom is the player's own place, YOUR PLACE TWO's) gets one or two
pieces of 2050 hardware the crash left half working, each in its faction's colour (COLOUR IS TERRITORY) and for its faction's
own reason. Modelled here in Blender, rendered through the master rig's one sun, one film and its wear at the source
(tools/bohemia_direction_master_rig.py source_pass, dent_pass), at the TOWN pictures' own camera: orthographic, tilted 45, turned
0, 42.9167 pixels a metre, heights stretched 1/cos(tilt) exactly as COOK EIGHT's towns are (tools/bohemia_cook8_the_shops_read_
12_4_26.py), so a piece is the same pixel as the wall it hangs on. Every piece is drawn twice, by day and by night (COOK EIGHT's
night: the sun x0.045 and blue, the sky x0.08, the lit parts burning), its shadow caught on the wall, the roof or the ground it
stands on (a shadow catcher, so only the shadow lands in the picture). What moves is NOT baked: the ticker's words, the static,
the blinking eyes, the charge running up a battery, the candle flames and every glow at night are drawn live by the town screen
(slices/bohemia_neon_pieces.js) on the beat, from the rectangles and points this file measures in the sprite.

NEVER STEAMPUNK (rule 651(c)): no gear, no cog, no show pipe, no valve wheel, no gauge dial, nothing Victorian, and no metal that
reads as brass, bronze or copper. Every material is recorded with its colour and metalness so the gate refuses a brass one
(gates/the_towns_get_a_little_cyberpunk_gate.js).

Run (bpy 4.2 in a python3.11 venv: python3.11 -m venv v && v/bin/pip install bpy==4.2.0 numpy pillow):
    <venv>/bin/python tools/bohemia_neon_one_the_towns_get_a_little_cyberpunk_12_15_26.py render [piece ...] [--quick]
    python3 tools/bohemia_neon_one_the_towns_get_a_little_cyberpunk_12_15_26.py place      (the anchors on every picture)
    python3 tools/bohemia_neon_one_the_towns_get_a_little_cyberpunk_12_15_26.py sheet      (a proof: every town with its pieces)
 -> slices/neon_pieces/<id>_day.webp, <id>_night.webp, slices/neon_pieces/neon_pieces.json

REFERENCE CHECK (the 9/4 standing duty): CYBERPUNK 2077 for the dressing only (rule 651; how the near future sits bolted onto
old buildings). Real Las Vegas and real 2020s hardware first: the gas station price pylon, the Watermill water kiosks of the
valley's strip malls, the police mobile surveillance trailers parked in Las Vegas lots (a mast, a camera pod, floodlights, a
solar panel), the stock ticker bands of old bank fronts, the vertical LED blades of the Strip's casinos, vaccine solar fridges
(WHO PQS), consumer quad drones and their landing pads. No reference game added.
REUSE CHECK: the camera, the stretch, the sun, the film, the night and the wear are COOK EIGHT's and the master rig's, imported
untouched; new here only the pieces and where they hang.
ANALOG HORROR: the ticker scrolls rates to a town with no market; the camera's red eye records a street nobody walks; the holo-ad
is static with an eye rolling through it; the church's screen shows a cross nobody sent; the cold box keeps four degrees for
vaccines nobody makes; teal light leaks up a storm grate from servers the people above do not know are there.
"""
import os, sys, json, math

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'tools'))
OUT = os.path.join(R, 'slices/neon_pieces')
DATA = os.path.join(OUT, 'neon_pieces.json')
MEAS = os.path.join(R, 'records/target/neon_one/measures')   # what each render measured in its sprite (committed; the raw renders are not)
GROUND = os.path.join(R, 'slices/settlement_ground_towns/settlement_ground.json')
PPM = 42.916666666666664          # the towns' own (settlement_ground.json px_per_metre)
TILT = 45.0
EXT = 600                         # the re-laid wide town's ground opened each side (towns[n].wide.whole.ext)

FACTION = {   # BOHEMIA_FACTION_COLOURS, measured off the wardrobe (slices/BOHEMIA_CITY_WORLD.html); the paint is this hue, worn
    'Caravans': '#6d5c42', 'Colorful': '#689c46', 'Anarchists': '#513a27', 'Blues': '#3860a3', 'Homeless': '#746d69',
    'Church': '#f8d565', 'Reds': '#63322a', 'Cartel': '#3f3d3f', 'Trades': '#553e2a', 'Mob': '#433f40', 'Network': '#369985',
    'Volunteers': '#7a756c', 'Remnants': '#4d5339'}

# WHO GETS WHAT, AND WHY (rule 651(b): it makes sense in our world). draft:true, WORDS may better any line.
PIECES = {
    'caravans_rack': dict(town='Caravans', name='the charge rack', mount='ground',
        why='The caravans sell charge by the battery. A truck-stop rack of car batteries on clips, fed by a patch of solar '
            'shingles on the roof; each battery shows its charge climbing, and the price in dead-segment digits on top.'),
    'cartel_dock': dict(town='Cartel', name='the drone dock', mount='roof',
        why='Their supply runs over the Caravan routes at night by drone. A matte black quad sits on a pad on the roof, a red '
            'ring chasing round it, a swap box beside it.'),
    'remnants_watch': dict(town='Remnants', name='the watch unit', mount='roof',
        why='What is left of the police kept a mobile surveillance unit: a mast, a camera pod, two floodlights, one dead, a '
            'light bar with the blue gone, on a solar panel, bolted to the roof in olive.'),
    'network_eyes': dict(town='Network', name='the eyes', mount='wall',
        why='The Network watches. Three cameras and a dome on a bracket at the corner, teal rings round the lenses, red eyes '
            'recording a street nobody walks; a junction box and a cable bundle down the wall.'),
    'network_holo': dict(town='Network', name='the holo-ad', mount='roof',
        why='A projector on the roof still throws the Network\'s ad into the air, gone to static, an eye rolling through it.'),
    'mob_blade': dict(town='Mob', name='the static screen', mount='wall',
        why='The Strip\'s screens were the Mob\'s before the crash. One still hangs on the hotel, a charcoal frame of bulbs '
            'half dead round a screen gone to static, the cards and the dice rolling through the snow.'),
    'church_screen': dict(town='Church', name='the candle-lit screen', mount='wall',
        why='A dead city screen hung over a boarded window, a car battery on the shelf below it and candles all along: a gold '
            'cross nobody sent comes and goes through the static, and they keep it lit.'),
    'reds_ticker': dict(town='Reds', name='the ticker', mount='wall',
        why='The bank\'s stock ticker still scrolls the rates across the front, red, three sections dead: battery prices to a '
            'town with no market.'),
    'blues_water': dict(town='Blues', name='the water kiosk', mount='ground',
        why='The Blues share water. A strip-mall water kiosk, blue, a drop lit on its face, a solar shingle patch on its roof '
            'and a jug left in the nook.'),
    'anarchists_wall': dict(town='Anarchists', name='the dead channel wall', mount='ground',
        why='The stage\'s screens: mismatched televisions and monitors stacked on milk crates, static, colour bars, a rolling '
            'bar, one dead, whatever the generator can feed.'),
    'anarchists_mast': dict(town='Anarchists', name='the pirate mast', mount='wall',
        why='They broadcast. A mast clamped to the porch house, a salvaged dish and two whips on top, a red beacon for no aircraft, '
            'a box with its on-air lamp lit, the whole rig on a car battery at the foot.'),
    'colorful_neon': dict(town='Colorful', name='the neon heart', mount='wall',
        why='Bent glass tube on the hall, a heart and a ring in their green, half of it dead, buzzing at night.'),
    'trades_roof': dict(town='Trades', name='the patched roof', mount='roof',
        why='The guild builds solar for everyone and its own roof shows it: mismatched shingles, one cracked, cable taped along '
            'the seams, and a work drone charging on its perch.'),
    'homeless_grate': dict(town='Homeless', name='the grate', mount='ground',
        why='A cable bundle goes down a storm grate and up into a humming box. At night teal light leaks up through the slats: '
            'the Network\'s servers, under the people who do not know they are there.'),
    'volunteers_cold': dict(town='Volunteers', name='the cold box', mount='ground',
        why='A solar vaccine fridge by the hospital door, its panel on a pole, the display holding four degrees. The one thing '
            'they will not let die.'),
}

# WHERE EACH HANGS: the building (a glide piece of its town, settlement_ground.json towns[n].glide.pieces) and the offset of the
# piece's origin from that building's foot, in the WIDE picture's pixels (the building is the same render in the upright ones,
# so the offset carries). Measured by eye on the shipped pictures (NEON ONE 12/15, crops with a 25 px ruler).
PLACE = {
    'caravans_rack': ('clinic', -135, 0), 'cartel_dock': ('clinic', 80, 0), 'remnants_watch': ('barber', 110, 0),
    'network_eyes': ('clinic', -232, 0), 'network_holo': ('barber', 120, 0), 'mob_blade': ('barber', -60, -458),
    'church_screen': ('barber', 207, -305), 'reds_ticker': ('clinic', 0, -275), 'blues_water': ('bld_warehouse', 165, 0),
    'anarchists_wall': ('stage', 55, 0), 'anarchists_mast': ('bld_ranch_porch', 190, 0), 'colorful_neon': ('hall', 150, -200), 'trades_roof': ('shed', -10, 0),
    'homeless_grate': ('culvert', 207, -117), 'volunteers_cold': ('hospital', 110, -11),
}

# the words a piece shows (rule 644: by id, one whole line, draft:true). A ticker's line scrolls whole.
WORDS = {
    'neon.reds.ticker': 'BATTERY 1.00   CHARGE 0.25   LOANS 4% A DAY   WATER 12   BREAD 3   YOUR DEBT IS AN ASSET   ',
    'neon.caravans.price': '0.25',
    'neon.volunteers.temp': '4.0',
}


def lin(hexs):
    h = hexs.lstrip('#'); c = [int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4)]
    return tuple(((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in c)


def mix(a, b, t):
    return tuple(a[i] * (1 - t) + b[i] * t for i in range(3))


# =================================================================================================================== THE KIT (bpy)
class Kit:
    """the parts every piece is made of; every material is recorded for the gate's brass test"""

    def __init__(self, bpy, root, zs):
        self.bpy, self.root, self.zs = bpy, root, zs
        self.objs, self.mats, self.matlog, self.emit = [], {}, [], []
        self.screens, self.leds, self.neon, self.glows, self.flames, self.catch = [], [], [], [], [], []

    def mat(self, name, rgb, rough=0.85, metal=0.0, emit=None, day=0.0, night=0.0, alpha=1.0):
        key = name
        if key in self.mats: return self.mats[key]
        bpy = self.bpy
        m = bpy.data.materials.new(name); m.use_nodes = True
        b = m.node_tree.nodes['Principled BSDF']
        b.inputs['Base Color'].default_value = tuple(rgb) + (1,); b.inputs['Roughness'].default_value = rough
        b.inputs['Metallic'].default_value = metal
        for sp in ('Specular IOR Level', 'Specular'):
            if sp in b.inputs: b.inputs[sp].default_value = 0.2
        if emit is not None:
            b.inputs['Emission Color'].default_value = tuple(emit) + (1,); b.inputs['Emission Strength'].default_value = day
            self.emit.append((m, day, night))
        self.mats[key] = m
        self.matlog.append(dict(name=name, rgb=[round(x, 4) for x in rgb], metal=metal, emit=bool(emit is not None)))
        return m

    def _obj(self, name, me, mat, loc, rot=(0, 0, 0)):
        bpy = self.bpy
        o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o)
        o.location = loc; o.rotation_euler = rot; o.parent = self.root
        if mat is not None: me.materials.append(mat)
        self.objs.append(o); return o

    def box(self, name, size, loc, mat, rot=(0, 0, 0), bevel=0.012):
        sx, sy, sz = [s / 2.0 for s in size]
        v = [(-sx, -sy, -sz), (sx, -sy, -sz), (sx, sy, -sz), (-sx, sy, -sz), (-sx, -sy, sz), (sx, -sy, sz), (sx, sy, sz), (-sx, sy, sz)]
        f = [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
        me = self.bpy.data.meshes.new(name); me.from_pydata(v, [], f); me.update()
        o = self._obj(name, me, mat, loc, rot)
        if bevel and min(size) > bevel * 2.5:
            b = o.modifiers.new('bev', 'BEVEL'); b.width = bevel; b.segments = 1
        return o

    def cyl(self, name, r, depth, loc, mat, rot=(0, 0, 0), n=12, r2=None):
        r2 = r if r2 is None else r2
        v, f = [], []
        for i in range(n):
            a = 2 * math.pi * i / n; v.append((r * math.cos(a), r * math.sin(a), -depth / 2.0))
        for i in range(n):
            a = 2 * math.pi * i / n; v.append((r2 * math.cos(a), r2 * math.sin(a), depth / 2.0))
        for i in range(n):
            j = (i + 1) % n; f.append((i, j, n + j, n + i))
        f.append(tuple(range(n - 1, -1, -1))); f.append(tuple(range(n, 2 * n)))
        me = self.bpy.data.meshes.new(name); me.from_pydata(v, [], f); me.update()
        for p in me.polygons: p.use_smooth = len(p.vertices) == 4
        return self._obj(name, me, mat, loc, rot)

    def sphere(self, name, r, loc, mat, n=8):
        v, f = [], []
        for i in range(1, n):
            th = math.pi * i / n
            for j in range(n * 2):
                ph = 2 * math.pi * j / (n * 2); v.append((r * math.sin(th) * math.cos(ph), r * math.sin(th) * math.sin(ph), r * math.cos(th)))
        top = len(v); v.append((0, 0, r)); bot = len(v); v.append((0, 0, -r)); m = n * 2
        for i in range(n - 2):
            for j in range(m):
                a = i * m + j; b = i * m + (j + 1) % m; f.append((a, b, b + m, a + m))
        for j in range(m):
            f.append((top, (j + 1) % m, j)); f.append((bot, (n - 2) * m + j, (n - 2) * m + (j + 1) % m))
        me = self.bpy.data.meshes.new(name); me.from_pydata(v, [], f); me.update()
        for p in me.polygons: p.use_smooth = True
        return self._obj(name, me, mat, loc)

    def plane(self, name, w, h, loc, mat, face='front'):
        """a rectangle: 'front' faces the camera (normal -y, in x/z), 'top' faces the sky (in x/y)"""
        if face == 'front': v = [(-w / 2, 0, -h / 2), (w / 2, 0, -h / 2), (w / 2, 0, h / 2), (-w / 2, 0, h / 2)]
        else: v = [(-w / 2, -h / 2, 0), (w / 2, -h / 2, 0), (w / 2, h / 2, 0), (-w / 2, h / 2, 0)]
        me = self.bpy.data.meshes.new(name); me.from_pydata(v, [], [(0, 1, 2, 3)]); me.update()
        return self._obj(name, me, mat, loc)

    def tube(self, name, pts, r, mat, res=6):
        """a cable or a glass tube through points (metres), round, sagging is the caller's"""
        bpy = self.bpy
        cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = 2; cu.resolution_u = res
        sp = cu.splines.new('POLY'); sp.points.add(len(pts) - 1)
        for i, p in enumerate(pts): sp.points[i].co = (p[0], p[1], p[2], 1)
        cu.use_fill_caps = True
        o = bpy.data.objects.new(name, cu); bpy.context.scene.collection.objects.link(o); o.parent = self.root
        cu.materials.append(mat); self.objs.append(o); return o

    def sag(self, a, b, drop, n=10):
        return [(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t - drop * math.sin(math.pi * t)) for t in [i / float(n) for i in range(n + 1)]]

    def catcher(self, kind, x0, x1, a0, a1, at=0.0):
        """the surface the piece's shadow falls on: 'wall' the plane y=at from z a0..a1, 'floor' the plane z=at from y a0..a1"""
        bpy = self.bpy
        if kind == 'wall': v = [(x0, at, a0), (x1, at, a0), (x1, at, a1), (x0, at, a1)]
        else: v = [(x0, a0, at), (x1, a0, at), (x1, a1, at), (x0, a1, at)]
        me = bpy.data.meshes.new('catch'); me.from_pydata(v, [], [(0, 1, 2, 3)]); me.update()
        o = bpy.data.objects.new('catch', me); bpy.context.scene.collection.objects.link(o); o.parent = self.root
        o.is_shadow_catcher = True; self.catch.append(o); return o

    # what the town screen draws live, measured in the sprite after the camera is set
    def screen(self, kind, centre, w, h, face='front', **kw):
        cx, cy, cz = centre
        if face == 'front': pts = [(cx - w / 2, cy, cz - h / 2), (cx + w / 2, cy, cz + h / 2)]
        else: pts = [(cx - w / 2, cy - h / 2, cz), (cx + w / 2, cy + h / 2, cz)]
        d = dict(kind=kind, pts=pts); d.update(kw); self.screens.append(d)

    def led(self, at, rgb, blink='on', **kw):
        d = dict(pts=[at], rgb=rgb, blink=blink); d.update(kw); self.leds.append(d)

    def glow(self, at, rgb, r_m, **kw):
        d = dict(pts=[at], rgb=rgb, r_m=r_m); d.update(kw); self.glows.append(d)

    def flame(self, at, **kw):
        d = dict(pts=[at]); d.update(kw); self.flames.append(d)


# ---------------------------------------------------------------------------------------------------- shared parts
def paint_of(K, town, lift=0.0, name=None):
    """the faction's hue as paint: the wardrobe's colour, its saturation lifted against what the wear pass takes back (the
    rig's paint_sat_mul and the sun's bleach), so the worn piece lands on the faction's own colour"""
    import colorsys
    h = FACTION[town].lstrip('#'); r, g, b = [int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4)]
    hh, ss, vv = colorsys.rgb_to_hsv(r, g, b); ss = min(1.0, ss * 1.55); vv = min(1.0, vv * 1.05)
    r, g, b = colorsys.hsv_to_rgb(hh, ss, vv)
    c = lin('#%02x%02x%02x' % (int(r * 255), int(g * 255), int(b * 255)))
    c = mix(c, (1, 1, 1), lift) if lift > 0 else mix(c, (0, 0, 0), -lift)
    return K.mat(name or ('paint_' + town.lower()), c, rough=0.78)


def common(K):
    C = {}
    C['black'] = K.mat('rubber_black', (0.018, 0.018, 0.02), rough=0.92)
    C['steel'] = K.mat('steel_grey', (0.16, 0.16, 0.165), rough=0.6, metal=0.6)
    C['steeld'] = K.mat('steel_dark', (0.05, 0.05, 0.055), rough=0.65, metal=0.5)
    C['glass'] = K.mat('screen_glass', (0.008, 0.009, 0.011), rough=0.95)   # matte enough that the sky does not draw a shape in it
    C['concrete'] = K.mat('concrete', (0.32, 0.30, 0.28), rough=0.95)
    C['battery'] = K.mat('battery_case', (0.035, 0.035, 0.04), rough=0.7)
    C['red'] = K.mat('lead_red', (0.38, 0.03, 0.02), rough=0.6)
    C['yellow'] = K.mat('cable_blue', (0.03, 0.07, 0.2), rough=0.7)   # a coloured run in the bundle: blue, never a yellow that reads as brass
    C['tape'] = K.mat('duct_tape', (0.34, 0.34, 0.33), rough=0.75)
    C['white'] = K.mat('plastic_white', (0.62, 0.62, 0.6), rough=0.8)
    C['solar'] = K.mat('solar_cell', (0.012, 0.02, 0.05), rough=0.3)
    C['solar_old'] = K.mat('solar_cell_faded', (0.04, 0.06, 0.11), rough=0.5)
    C['solar_grid'] = K.mat('solar_grid', (0.5, 0.52, 0.55), rough=0.4, metal=0.5)
    C['wood'] = K.mat('plank', (0.22, 0.14, 0.08), rough=0.9)
    return C


def solar_patch(K, C, x0, y0, z, cols, rows, cell=0.42, gap=0.02, seed=3, cracked=(1, 0), missing=None):
    """mismatched solar shingles on a roof (in x/y at height z), each its own little slab, a few faded, one cracked"""
    import random
    rnd = random.Random(seed)
    for i in range(cols):
        for j in range(rows):
            if missing and (i, j) in missing: continue
            old = rnd.random() < 0.35
            w = cell * (0.85 + 0.3 * rnd.random()) if rnd.random() < 0.25 else cell
            x = x0 + i * (cell + gap) + w / 2; y = y0 + j * (cell * 0.62 + gap) + cell * 0.31
            K.box('shingle', (w, cell * 0.62, 0.035), (x, y, z + 0.02 + 0.01 * rnd.random()), C['solar_old'] if old else C['solar'],
                  rot=(math.radians(rnd.uniform(-2, 2)), 0, math.radians(rnd.uniform(-2.5, 2.5))), bevel=0.004)
            K.box('shingle_rail', (w, 0.012, 0.005), (x, y - cell * 0.15, z + 0.045), C['solar_grid'], bevel=0)
            K.box('shingle_rail', (w, 0.012, 0.005), (x, y + cell * 0.15, z + 0.045), C['solar_grid'], bevel=0)
            if (i, j) == cracked:   # a cracked one: a pale split across its face
                K.box('crack', (w * 0.9, 0.01, 0.004), (x, y, z + 0.048), C['white'], rot=(0, 0, math.radians(28)), bevel=0)


def junction_box(K, C, paint, at, w=0.42, d=0.16, h=0.52, lit=None):
    x, y, z = at
    K.box('jbox', (w, d, h), (x, y - d / 2, z), paint)
    K.box('jbox_lid', (w * 0.92, 0.01, h * 0.9), (x, y - d - 0.005, z), paint, bevel=0)
    K.box('jbox_hinge', (0.02, 0.02, h * 0.7), (x - w / 2 + 0.01, y - d - 0.01, z), C['steeld'], bevel=0)
    K.box('jbox_lock', (0.05, 0.03, 0.07), (x + w * 0.35, y - d - 0.02, z - 0.02), C['steel'], bevel=0)
    K.box('jbox_tape', (w * 0.7, 0.012, 0.05), (x, y - d - 0.012, z + h * 0.3), C['tape'], rot=(0, math.radians(4), 0), bevel=0)
    if lit:
        K.box('jbox_led', (0.025, 0.01, 0.025), (x - w * 0.3, y - d - 0.015, z + h * 0.32), lit[0], bevel=0)
        K.led((x - w * 0.3, y - d - 0.02, z + h * 0.32), lit[1], lit[2])


# ---------------------------------------------------------------------------------------------------- THE PIECES
def b_caravans_rack(K, C):
    paint = paint_of(K, 'Caravans', 0.12)
    W, D, H = 2.2, 0.55, 1.95
    for sx in (-1, 1):
        for y in (-0.06, -D):
            K.box('upright', (0.05, 0.05, H), (sx * (W / 2 - 0.03), y, H / 2), paint)
    for z in (0.22, 0.82, 1.42):
        K.box('shelf', (W, D, 0.035), (0, -D / 2 - 0.03, z), paint)
        K.box('shelf_lip', (W, 0.02, 0.06), (0, -D - 0.02, z + 0.02), paint)
    K.box('back_bus', (W - 0.1, 0.03, H - 0.2), (0, -0.05, H / 2), C['steeld'])
    import random
    rnd = random.Random(11)
    caps = [C['red'], K.mat('cap_blue', (0.03, 0.08, 0.28), rough=0.6), C['yellow']]
    for k, z in enumerate((0.24, 0.84, 1.44)):
        n = 5 if k < 2 else 4
        for i in range(n):
            if k == 2 and i == 3: continue   # one slot empty, its clips hanging
            x = -W / 2 + 0.25 + i * (W - 0.4) / (n - 1) * (1 if n > 1 else 0)
            K.box('battery', (0.3, 0.19, 0.21), (x, -0.32, z + 0.13), C['battery'])
            K.box('battery_label', (0.2, 0.005, 0.07), (x, -0.418, z + 0.15), caps[(i + k) % 3], bevel=0)
            K.cyl('post', 0.018, 0.03, (x - 0.08, -0.3, z + 0.255), C['steel'])
            K.cyl('post', 0.018, 0.03, (x + 0.08, -0.3, z + 0.255), C['steel'])
            K.tube('clip_red', K.sag((x - 0.08, -0.3, z + 0.27), (x - 0.06, -0.07, z + 0.4), 0.06, 5), 0.011, C['red'])
            K.tube('clip_blk', K.sag((x + 0.08, -0.3, z + 0.27), (x + 0.1, -0.07, z + 0.4), 0.05, 5), 0.011, C['black'])
            for s in range(3):   # the charge bar on its face: three LEDs, drawn running up live
                K.led((x - 0.06 + s * 0.06, -0.425, z + 0.07), [90, 255, 120], 'charge', seg=s, bay=len(K.leds) // 3, of=3)
            K.box('led_bezel', (0.2, 0.004, 0.03), (x, -0.42, z + 0.07), C['black'], bevel=0)
    # the empty slot's clips hang down
    K.tube('clip_hang', [(0.6, -0.08, 1.75), (0.62, -0.25, 1.6), (0.6, -0.3, 1.47)], 0.011, C['red'])
    # the header: the price in seven segments behind cracked glass
    K.box('header', (W, 0.16, 0.36), (0, -0.12, H + 0.2), paint)
    K.plane('header_glass', W - 0.4, 0.24, (0, -0.205, H + 0.2), C['glass'])
    K.screen('digits', (0, -0.21, H + 0.2), W - 0.5, 0.22, words='neon.caravans.price', rgb=[255, 176, 60])
    # the feed: a cable bundle up the wall to the roof, the patch of shingles up there
    for i, dx in enumerate((-0.03, 0.0, 0.03)):
        K.tube('feed', [(0.9 + dx, -0.12, H + 0.3), (0.95 + dx, -0.03, H + 0.6), (0.98 + dx, -0.03, 6.5), (0.98 + dx, 0.4, 6.75), (0.7 + dx, 0.9, 6.62)], 0.016, C['black'])
    for z in (2.6, 3.4, 4.2, 5.0, 5.8):
        K.box('cable_clip', (0.12, 0.03, 0.03), (0.98, -0.04, z), C['steel'], bevel=0)
    solar_patch(K, C, -0.9, 0.8, 6.55, 4, 3, seed=7, cracked=(2, 1), missing={(3, 2)})
    K.catcher('wall', -2.0, 2.4, 0, 7.0, at=0.0)
    K.catcher('floor', -2.0, 2.4, -1.6, 0.0, at=0.0)
    K.catcher('floor', -2.0, 2.4, 0.3, 3.4, at=6.55)
    K.glow((0, -0.25, H + 0.2), [255, 160, 60], 1.2)


def b_cartel_dock(K, C):
    paint = paint_of(K, 'Cartel', -0.2)
    z0 = 3.62; cy = 2.1
    for sx in (-1, 1):
        for sy in (-1, 1):
            K.box('leg', (0.08, 0.08, 0.16), (sx * 0.95, cy + sy * 0.95, z0 + 0.08), C['steeld'])
    K.box('pad', (2.2, 2.2, 0.06), (0, cy, z0 + 0.19), paint, bevel=0.02)
    K.box('pad_ring', (1.5, 1.5, 0.01), (0, cy, z0 + 0.225), K.mat('pad_mark', (0.12, 0.11, 0.11), rough=0.9), bevel=0)
    K.box('pad_ring_in', (1.4, 1.4, 0.012), (0, cy, z0 + 0.226), paint, bevel=0)
    for i in range(10):   # the red ring of small lights chasing round the pad
        a = 2 * math.pi * i / 10; p = (math.cos(a) * 1.0, cy + math.sin(a) * 1.0, z0 + 0.24)
        K.cyl('pad_led', 0.03, 0.02, p, K.mat('led_red', (0.3, 0.01, 0.01), emit=(1, 0.05, 0.03), day=0.6, night=6.0))
        K.led(p, [255, 40, 30], 'chase', i=i, of=10)
    # the drone: matte black, four arms, four rotors, a taped payload
    dz = z0 + 0.36; mb = K.mat('drone_matte', (0.02, 0.02, 0.022), rough=0.95)
    K.box('drone_body', (0.5, 0.36, 0.13), (0.05, cy, dz), mb, bevel=0.03)
    K.box('drone_payload', (0.3, 0.24, 0.16), (0.05, cy, dz - 0.14), C['tape'], bevel=0.01)
    for sx in (-1, 1):
        for sy in (-1, 1):
            K.box('arm', (0.5, 0.05, 0.035), (0.05 + sx * 0.25, cy + sy * 0.2, dz + 0.02), mb, rot=(0, 0, math.radians(sx * sy * 38)), bevel=0)
            K.cyl('motor', 0.045, 0.07, (0.05 + sx * 0.44, cy + sy * 0.35, dz + 0.05), C['steeld'])
            K.cyl('rotor', 0.2, 0.008, (0.05 + sx * 0.44, cy + sy * 0.35, dz + 0.095), K.mat('rotor', (0.035, 0.035, 0.04), rough=0.5), n=18)
    K.led((-0.2, cy - 0.17, dz + 0.02), [255, 40, 30], 'beat', phase=0)
    K.led((0.3, cy - 0.17, dz + 0.02), [60, 255, 90], 'beat', phase=0.5)
    K.led((0.05, cy - 0.19, dz + 0.07), [255, 255, 255], 'strobe')
    # the swap box beside it, its cable to the pad
    K.box('swap_box', (0.62, 0.42, 0.72), (-1.55, cy - 0.3, z0 + 0.36), paint)
    K.box('swap_door', (0.5, 0.01, 0.56), (-1.55, cy - 0.515, z0 + 0.38), paint, bevel=0)
    K.box('swap_led', (0.03, 0.01, 0.03), (-1.4, cy - 0.53, z0 + 0.6), K.mat('led_amber', (0.3, 0.15, 0.01), emit=(1, 0.55, 0.05), day=0.6, night=5.0), bevel=0)
    K.led((-1.4, cy - 0.535, z0 + 0.6), [255, 150, 40], 'slow')
    K.tube('swap_cable', K.sag((-1.3, cy - 0.3, z0 + 0.1), (-0.9, cy - 0.4, z0 + 0.2), 0.03, 6), 0.02, C['black'])
    K.cyl('antenna', 0.01, 1.2, (-1.75, cy - 0.15, z0 + 1.3), C['steeld'])
    K.catcher('floor', -2.6, 2.0, 0.4, 4.2, at=z0)
    K.glow((0, cy, z0 + 0.25), [255, 40, 30], 1.6)


def b_remnants_watch(K, C):
    paint = paint_of(K, 'Remnants', 0.05); z0 = 5.35; cy = 2.0
    K.box('cabinet', (1.0, 0.62, 0.9), (0, cy, z0 + 0.45), paint)
    K.box('cabinet_plate', (0.5, 0.01, 0.22), (-0.15, cy - 0.315, z0 + 0.6), K.mat('stencil_plate', (0.42, 0.42, 0.38), rough=0.8), bevel=0)
    K.box('cabinet_vent', (0.3, 0.01, 0.15), (0.25, cy - 0.315, z0 + 0.3), C['steeld'], bevel=0)
    # its solar panel tilted on top
    K.box('solar_frame', (1.1, 0.78, 0.04), (0, cy + 0.05, z0 + 1.02), C['steeld'], rot=(math.radians(-22), 0, 0))
    K.box('solar_face', (1.02, 0.7, 0.01), (0, cy + 0.04, z0 + 1.05), C['solar'], rot=(math.radians(-22), 0, 0), bevel=0)
    # the mast and its head
    K.cyl('mast', 0.06, 3.3, (0.38, cy + 0.15, z0 + 1.65), paint)
    K.cyl('mast_top', 0.045, 0.6, (0.38, cy + 0.15, z0 + 3.6), paint)
    for i in range(9):   # the cable spiralling down the mast
        a = i * 1.3; z = z0 + 0.9 + i * 0.32
    K.tube('mast_cable', [(0.38 + 0.08 * math.cos(i * 1.4), cy + 0.15 - 0.08 * math.sin(i * 1.4), z0 + 0.9 + i * 0.3) for i in range(10)], 0.015, C['black'])
    hz = z0 + 3.55
    K.box('pod', (0.36, 0.3, 0.26), (0.38, cy - 0.05, hz), paint, bevel=0.03)
    K.cyl('pod_lens', 0.08, 0.05, (0.38, cy - 0.22, hz), C['glass'], rot=(math.radians(90), 0, 0))
    K.cyl('pod_ir', 0.11, 0.02, (0.38, cy - 0.205, hz), K.mat('ir_ring', (0.08, 0.01, 0.01), emit=(0.8, 0.05, 0.03), day=0.2, night=2.5), rot=(math.radians(90), 0, 0))
    K.led((0.38, cy - 0.25, hz), [255, 60, 40], 'rec', phase=0.2)
    # two floodlights, one dead
    for k, sx in enumerate((-1, 1)):
        on = k == 0
        K.box('flood', (0.4, 0.12, 0.26), (0.38 + sx * 0.38, cy - 0.02, hz + 0.32), paint)
        K.box('flood_face', (0.34, 0.01, 0.2), (0.38 + sx * 0.38, cy - 0.085, hz + 0.32),
              K.mat('flood_on', (0.6, 0.6, 0.55), emit=(1, 0.97, 0.88), day=0.4, night=9.0) if on else K.mat('flood_dead', (0.06, 0.06, 0.06), rough=0.4), bevel=0)
        if on: K.glow((0.38 + sx * 0.38, cy - 0.1, hz + 0.32), [255, 245, 220], 3.2, beam=True)
    K.box('flood_bar', (1.0, 0.05, 0.05), (0.38, cy + 0.02, hz + 0.32), C['steeld'])
    # the light bar: the blue half dead, the red half going round
    K.box('bar_base', (0.7, 0.16, 0.06), (-0.1, cy - 0.05, z0 + 0.93), C['black'])
    K.box('bar_red', (0.3, 0.14, 0.08), (-0.27, cy - 0.05, z0 + 1.0), K.mat('lens_red', (0.3, 0.02, 0.02), emit=(1, 0.05, 0.04), day=0.3, night=4.0), bevel=0.01)
    K.box('bar_blue', (0.3, 0.14, 0.08), (0.07, cy - 0.05, z0 + 1.0), K.mat('lens_blue_dead', (0.03, 0.05, 0.14), rough=0.3), bevel=0.01)
    K.led((-0.27, cy - 0.13, z0 + 1.0), [255, 40, 30], 'police')
    K.catcher('floor', -1.6, 2.2, 0.5, 4.0, at=z0)


def b_network_eyes(K, C):
    paint = paint_of(K, 'Network', 0.0); teal = K.mat('ring_teal', (0.02, 0.2, 0.17), emit=(0.15, 1.0, 0.85), day=0.8, night=5.0)
    z = 6.8
    K.box('bracket_plate', (0.36, 0.03, 0.5), (0, -0.015, z), C['steeld'])
    K.box('bracket_arm', (0.06, 0.55, 0.06), (0, -0.3, z), C['steeld'])
    K.box('bracket_bar', (0.9, 0.06, 0.06), (0, -0.55, z), C['steeld'])
    for k, (dx, yaw) in enumerate(((-0.42, -40), (0.0, 0), (0.42, 40))):
        x = dx; y = -0.55; a = math.radians(yaw)
        K.box('cam_mount', (0.05, 0.05, 0.12), (x, y, z + 0.08), C['steeld'])
        body = K.box('cam', (0.14, 0.34, 0.14), (x, y - 0.1, z + 0.2), paint, rot=(math.radians(-14), 0, a), bevel=0.015)
        K.box('cam_hood', (0.18, 0.38, 0.02), (x, y - 0.12, z + 0.285), paint, rot=(math.radians(-14), 0, a), bevel=0)
        fx = x + math.sin(a) * -0.27; fy = y - 0.1 - math.cos(a) * 0.17
        K.cyl('cam_ring', 0.06, 0.02, (fx, fy, z + 0.17), teal, rot=(math.radians(76), 0, a))
        K.cyl('cam_lens', 0.042, 0.03, (fx, fy - 0.005, z + 0.17), C['glass'], rot=(math.radians(76), 0, a))
        K.led((fx + 0.07, fy - 0.01, z + 0.25), [255, 40, 30], 'rec', phase=k * 0.31)
        K.glow((fx, fy - 0.02, z + 0.17), [40, 255, 210], 0.5, faint=True)
    K.cyl('dome_base', 0.13, 0.05, (0, -0.55, z - 0.06), paint)
    K.sphere('dome', 0.11, (0, -0.55, z - 0.12), K.mat('dome_smoke', (0.02, 0.025, 0.03), rough=0.15))
    K.led((0.03, -0.66, z - 0.15), [255, 40, 30], 'rec', phase=0.6)
    # the junction box low on the wall, the bundle up to the cameras and down to the ground
    junction_box(K, C, paint, (0.25, 0.0, 2.4), lit=(teal, [40, 255, 210], 'slow'))
    for i, dx in enumerate((-0.04, -0.012, 0.016, 0.044)):
        K.tube('bundle', [(0.2 + dx, -0.03, 2.66), (0.2 + dx, -0.03, 6.4), (0.06 + dx, -0.04, 6.62), (0.0 + dx, -0.3, z - 0.02)], 0.014, C['black'] if i != 2 else C['yellow'])
        K.tube('bundle_dn', [(0.3 + dx, -0.03, 2.14), (0.3 + dx, -0.03, 0.25), (0.34 + dx, -0.12, 0.02), (0.9 + dx * 2, -0.18, 0.02)], 0.014, C['black'] if i != 2 else C['yellow'])
    for zz in (3.2, 4.0, 4.8, 5.6, 1.4, 0.7):
        K.box('cable_clip', (0.14, 0.03, 0.03), (0.21 if zz > 2.5 else 0.31, -0.05, zz), C['steel'], bevel=0)
    K.catcher('wall', -1.2, 1.4, 0, 7.6, at=0.0)
    K.catcher('floor', -1.2, 1.6, -1.0, 0.0, at=0.0)


def b_network_holo(K, C):
    paint = paint_of(K, 'Network', 0.0); z0 = 8.35; cy = 1.3
    for sx in (-1, 1):
        K.box('proj_leg', (0.05, 0.05, 0.35), (sx * 0.28, cy, z0 + 0.17), C['steeld'])
    K.box('projector', (0.75, 0.42, 0.28), (0, cy, z0 + 0.48), paint, bevel=0.03)
    K.box('proj_vent', (0.4, 0.01, 0.12), (-0.1, cy - 0.215, z0 + 0.48), C['steeld'], bevel=0)
    K.cyl('proj_lens', 0.09, 0.08, (0.2, cy - 0.05, z0 + 0.65), K.mat('proj_lens', (0.03, 0.25, 0.22), emit=(0.2, 1, 0.9), day=1.0, night=8.0))
    K.led((0.2, cy - 0.05, z0 + 0.7), [60, 255, 220], 'on')
    K.tube('proj_cable', K.sag((-0.38, cy, z0 + 0.4), (-1.1, cy - 0.6, z0 + 0.02), 0.05, 6), 0.02, C['black'])
    # the pane is light, not a thing: only its rectangle, drawn live (static, scanlines, the eye rolling through it)
    K.screen('holo', (0.2, cy - 0.05, z0 + 0.8 + 1.15), 3.0, 2.1, rgb=[60, 255, 220])
    K.catcher('floor', -1.6, 1.4, 0.4, 2.6, at=z0)


def b_mob_blade(K, C):
    paint = paint_of(K, 'Mob', 0.04); W, H = 3.0, 2.0
    for sx in (-1, 1):
        for sz in (-1, 1):
            K.box('bracket', (0.08, 0.18, 0.08), (sx * (W / 2 - 0.2), -0.09, sz * (H / 2 - 0.2)), C['steeld'])
    K.box('frame', (W + 0.3, 0.14, H + 0.3), (0, -0.25, 0), paint, bevel=0.02)
    K.plane('face', W, H, (0, -0.325, 0), C['glass'])
    K.screen('mobstatic', (0, -0.33, 0), W - 0.08, H - 0.08, rgb=[255, 230, 200], dead=[0.62, 0.0, 1.0, 0.38])
    bulb_on = K.mat('bulb_warm', (0.6, 0.5, 0.3), emit=(1, 0.78, 0.45), day=0.5, night=4.0)
    bulb_off = K.mat('bulb_dead', (0.12, 0.1, 0.08), rough=0.3)
    n = 0
    for i in range(12):
        x = -W / 2 - 0.05 + i * (W + 0.1) / 11
        for z in (H / 2 + 0.11, -H / 2 - 0.11):
            dead = (i * 7 + (3 if z > 0 else 0)) % 5 in (0, 3)
            K.sphere('bulb', 0.045, (x, -0.33, z), bulb_off if dead else bulb_on, n=5)
            if not dead: K.led((x, -0.38, z), [255, 205, 130], 'chase', i=n, of=24)
            n += 1
    K.tube('blade_cable', [(W / 2 + 0.1, -0.2, -0.2), (W / 2 + 0.25, -0.06, -0.6), (W / 2 + 0.3, -0.04, -2.5)], 0.02, C['black'])
    K.catcher('wall', -W, W, -H - 1.2, H, at=0.0)
    K.glow((0, -0.4, 0), [255, 220, 190], 2.4)


def b_church_screen(K, C):
    W, H = 2.0, 1.3
    frame = K.mat('frame_black', (0.03, 0.03, 0.03), rough=0.7)
    for sx in (-1, 1):
        K.box('bracket', (0.06, 0.14, 0.06), (sx * 0.7, -0.07, 0.2), C['steeld'])
    K.box('frame', (W + 0.16, 0.1, H + 0.16), (0, -0.19, 0), frame, bevel=0.015)
    K.plane('face', W, H, (0, -0.245, 0), C['glass'])
    K.screen('cross', (0, -0.25, 0), W - 0.06, H - 0.06, rgb=[248, 213, 101], dead=[0.0, 0.62, 0.28, 0.38])
    K.box('crack', (0.9, 0.005, 0.008), (0.25, -0.25, 0.12), K.mat('crack_pale', (0.25, 0.25, 0.25), rough=0.3), rot=(0, math.radians(-31), 0), bevel=0)
    K.box('crack', (0.5, 0.005, 0.008), (0.5, -0.25, -0.1), K.mat('crack_pale', (0.25, 0.25, 0.25), rough=0.3), rot=(0, math.radians(52), 0), bevel=0)
    # the shelf under it: a plank on two brackets, a car battery on it, candles all along
    sz = -H / 2 - 0.2
    K.box('shelf', (W + 0.3, 0.3, 0.045), (0, -0.16, sz), C['wood'])
    for sx in (-1, 1): K.box('shelf_bracket', (0.04, 0.28, 0.2), (sx * 0.85, -0.14, sz - 0.12), C['steeld'])
    K.box('battery', (0.3, 0.18, 0.2), (0.82, -0.16, sz + 0.12), C['battery'])
    K.tube('lead', K.sag((0.75, -0.16, sz + 0.23), (0.55, -0.22, -H / 2 + 0.02), 0.05, 5), 0.011, C['red'])
    K.tube('lead', K.sag((0.88, -0.16, sz + 0.23), (0.7, -0.2, -H / 2 + 0.02), 0.07, 5), 0.011, C['black'])
    wax = K.mat('wax', (0.75, 0.68, 0.55), rough=0.6)
    import random
    rnd = random.Random(5)
    for i in range(8):
        x = -1.05 + i * 0.22 + rnd.uniform(-0.03, 0.03)
        if 0.62 < x < 1.0: continue
        h = rnd.uniform(0.06, 0.2); r = rnd.uniform(0.022, 0.035)
        K.cyl('candle', r, h, (x, -0.17 + rnd.uniform(-0.05, 0.05), sz + 0.022 + h / 2), wax, n=8)
        K.box('drip', (r * 2.6, r * 2.6, 0.01), (x, -0.17, sz + 0.027), wax, bevel=0)
        K.flame((x, -0.17, sz + 0.03 + h + 0.03), i=i)
    K.catcher('wall', -1.6, 1.6, -1.4, 1.0, at=0.0)
    K.glow((0, -0.3, 0), [248, 213, 101], 1.6)
    K.glow((-0.3, -0.2, sz + 0.2), [255, 170, 70], 1.3, candles=True)


def b_reds_ticker(K, C):
    paint = paint_of(K, 'Reds', 0.08); W, H = 8.4, 0.46
    for i in range(6):
        K.box('bracket', (0.06, 0.12, 0.06), (-W / 2 + 0.4 + i * (W - 0.8) / 5, -0.06, 0.12), C['steeld'])
    K.box('housing', (W + 0.12, 0.16, H + 0.1), (0, -0.2, 0), paint, bevel=0.015)
    K.plane('face', W, H, (0, -0.285, 0), C['glass'])
    deads = [[0.12, 0.17], [0.47, 0.55], [0.81, 0.84]]
    for a, b in deads:   # the dead sections: a grey panel with its louvres, nothing behind it
        K.box('dead_panel', ((b - a) * W, 0.005, H - 0.04), (-W / 2 + (a + b) / 2 * W, -0.29, 0), K.mat('led_dead', (0.045, 0.04, 0.04), rough=0.5), bevel=0)
    K.screen('ticker', (0, -0.29, 0), W - 0.04, H - 0.06, words='neon.reds.ticker', rgb=[255, 64, 40], dead=deads)
    K.tube('ticker_cable', [(W / 2 + 0.06, -0.2, -0.1), (W / 2 + 0.2, -0.05, -0.3), (W / 2 + 0.22, -0.04, -2.0)], 0.02, C['black'])
    K.catcher('wall', -W / 2 - 0.6, W / 2 + 0.6, -1.2, 0.6, at=0.0)
    K.glow((0, -0.35, 0), [255, 60, 40], 2.0, strip=W)


def b_blues_water(K, C):
    paint = paint_of(K, 'Blues', 0.05); W, D, H = 1.7, 1.3, 2.45; cy = -0.7
    K.box('kiosk', (W, D, H), (0, cy, H / 2), paint, bevel=0.02)
    K.box('kiosk_roof', (W + 0.2, D + 0.2, 0.1), (0, cy, H + 0.05), K.mat('roof_white', (0.5, 0.52, 0.52), rough=0.8))
    K.box('sign_box', (W - 0.2, 0.12, 0.55), (0, cy - D / 2 - 0.06, H - 0.4), K.mat('sign_white', (0.55, 0.6, 0.65), emit=(0.7, 0.85, 1.0), day=0.4, night=3.0))
    drop = K.mat('drop_blue', (0.05, 0.2, 0.6), emit=(0.25, 0.55, 1.0), day=0.6, night=5.0)
    K.cyl('drop', 0.12, 0.02, (0, cy - D / 2 - 0.125, H - 0.45), drop, rot=(math.radians(90), 0, 0), n=14)
    K.cyl('drop_tip', 0.0, 0.2, (0, cy - D / 2 - 0.125, H - 0.24), drop, rot=(0, 0, 0), n=10, r2=0.0)
    K.box('drop_tip2', (0.12, 0.015, 0.16), (0, cy - D / 2 - 0.125, H - 0.29), drop, rot=(0, math.radians(45), 0), bevel=0)
    K.box('nook', (0.62, 0.3, 0.8), (-0.32, cy - D / 2 + 0.1, 1.05), K.mat('nook_dark', (0.02, 0.025, 0.03), rough=0.6))
    K.box('nook_drip', (0.62, 0.32, 0.04), (-0.32, cy - D / 2 + 0.08, 0.66), C['steel'])
    K.cyl('nozzle', 0.025, 0.16, (-0.32, cy - D / 2 + 0.05, 1.33), C['steel'])
    K.cyl('jug', 0.12, 0.3, (-0.32, cy - D / 2 + 0.06, 0.83), K.mat('jug', (0.45, 0.55, 0.6), rough=0.3), n=12)
    K.box('slot_panel', (0.4, 0.04, 0.55), (0.45, cy - D / 2 - 0.02, 1.25), C['steeld'])
    K.box('slot_screen', (0.28, 0.01, 0.16), (0.45, cy - D / 2 - 0.045, 1.4), C['glass'], bevel=0)
    K.box('slot_led', (0.03, 0.01, 0.03), (0.35, cy - D / 2 - 0.05, 1.15), K.mat('led_green', (0.02, 0.2, 0.05), emit=(0.2, 1, 0.3), day=0.8, night=4.0), bevel=0)
    K.led((0.35, cy - D / 2 - 0.055, 1.15), [80, 255, 120], 'slow')
    K.screen('kiosk_lcd', (0.45, cy - D / 2 - 0.05, 1.4), 0.26, 0.14, rgb=[120, 200, 255])
    K.tube('hose', K.sag((0.85, cy - 0.2, 0.3), (1.1, cy - 0.8, 0.02), 0.05, 6), 0.02, C['black'])
    solar_patch(K, C, -0.75, cy - 0.5, H + 0.1, 4, 2, cell=0.36, seed=17, cracked=(0, 1))
    K.catcher('wall', -2.0, 2.2, 0, 3.2, at=0.0)
    K.catcher('floor', -2.0, 2.4, -2.0, 0.0, at=0.0)
    K.glow((0, cy - D / 2 - 0.2, H - 0.4), [120, 190, 255], 1.6)


def b_anarchists_wall(K, C):
    crate = paint_of(K, 'Anarchists', 0.1, name='crate_brown'); z0 = 1.3; cy = 2.4
    plast = K.mat('tv_plastic', (0.06, 0.055, 0.05), rough=0.8); beige = K.mat('crt_beige', (0.36, 0.32, 0.26), rough=0.85)
    for i, x in enumerate((-0.75, -0.25, 0.25, 0.75)):
        K.box('crate', (0.44, 0.34, 0.3), (x, cy, z0 + 0.15), crate, bevel=0.01)
        K.box('crate_slot', (0.3, 0.01, 0.08), (x, cy - 0.175, z0 + 0.2), C['black'], bevel=0)
    sets = [   # (x, z bottom, w, h, depth, body, screen kind)
        (-0.75, z0 + 0.3, 0.52, 0.42, 0.45, beige, 'static'), (-0.18, z0 + 0.3, 0.62, 0.42, 0.12, plast, 'bars'),
        (0.5, z0 + 0.3, 0.9, 0.56, 0.1, plast, 'roll'), (-0.6, z0 + 0.74, 0.7, 0.45, 0.1, plast, 'dead'),
        (0.05, z0 + 0.74, 0.5, 0.4, 0.42, beige, 'static'), (0.55, z0 + 0.88, 0.56, 0.38, 0.1, plast, 'bars')]
    for k, (x, zb, w, h, d, body, kind) in enumerate(sets):
        K.box('tv', (w, d, h), (x, cy - 0.05, zb + h / 2), body, bevel=0.02)
        K.plane('tv_face', w - 0.08, h - 0.08, (x, cy - 0.05 - d / 2 - 0.003, zb + h / 2), C['glass'])
        if kind != 'dead': K.screen('channel', (x, cy - 0.05 - d / 2 - 0.006, zb + h / 2), w - 0.1, h - 0.1, mode=kind, n=k)
    for sx in (-1, 1):
        K.box('speaker', (0.4, 0.36, 0.6), (sx * 1.25, cy - 0.05, z0 + 0.3), C['black'])
        K.cyl('cone', 0.13, 0.02, (sx * 1.25, cy - 0.235, z0 + 0.32), C['steeld'], rot=(math.radians(90), 0, 0))
    K.tube('gen_cable', K.sag((1.1, cy + 0.15, z0 + 0.05), (1.9, cy - 0.6, z0 + 0.02), 0.04, 6), 0.02, C['black'])
    K.tube('gen_cable2', K.sag((-1.0, cy + 0.15, z0 + 0.6), (0.2, cy + 0.2, z0 + 0.5), 0.12, 8), 0.015, C['yellow'])
    K.catcher('floor', -1.8, 2.2, 1.4, 3.6, at=z0)
    K.glow((0, cy - 0.35, z0 + 0.8), [200, 220, 255], 1.8)


def b_anarchists_mast(K, C):
    paint = paint_of(K, 'Anarchists', 0.12, name='paint_anarchists')
    spray = K.mat('spray_black', (0.02, 0.02, 0.02), rough=0.9)
    K.cyl('mast', 0.045, 7.4, (0, -0.12, 3.9), C['steeld'])
    for z in (1.2, 2.6, 3.9):
        K.box('clamp', (0.12, 0.14, 0.05), (0, -0.06, z), C['steel'], bevel=0)
    for z in (1.6, 3.0, 4.4, 5.6):
        K.box('mast_tape', (0.11, 0.11, 0.1), (0, -0.12, z), C['tape'], bevel=0)
    # the box half way up, its on-air lamp lit, sprayed
    K.box('air_box', (0.42, 0.2, 0.5), (0.32, -0.1, 2.0), paint)
    K.box('air_spray', (0.3, 0.005, 0.04), (0.32, -0.205, 2.12), spray, rot=(0, math.radians(-12), 0), bevel=0)
    K.box('air_spray', (0.04, 0.005, 0.3), (0.26, -0.205, 1.95), spray, rot=(0, math.radians(8), 0), bevel=0)
    K.cyl('air_lamp', 0.06, 0.04, (0.42, -0.215, 1.86), K.mat('lamp_red', (0.35, 0.02, 0.02), emit=(1, 0.08, 0.05), day=0.8, night=6.0), rot=(math.radians(90), 0, 0), n=12)
    K.led((0.42, -0.24, 1.86), [255, 50, 40], 'on')
    K.glow((0.42, -0.3, 1.86), [255, 50, 40], 0.9)
    # the top: a salvaged dish, two whips, a beacon
    K.box('dish_arm', (0.06, 0.4, 0.06), (0, -0.32, 6.9), C['steeld'])
    # a dish turned to the sky, its feed arm and its horn out front, so it reads as a dish and never a clock face
    K.cyl('dish', 0.42, 0.05, (0, -0.55, 6.95), K.mat('dish_grey', (0.26, 0.26, 0.25), rough=0.85), rot=(math.radians(38), 0, math.radians(-25)), n=20, r2=0.33)
    K.box('dish_feed_arm', (0.025, 0.55, 0.025), (0.08, -0.72, 6.88), C['steeld'], rot=(math.radians(-30), 0, math.radians(-25)), bevel=0)
    K.box('dish_horn', (0.08, 0.1, 0.08), (0.17, -0.95, 6.76), C['black'], bevel=0.01)
    K.cyl('whip', 0.008, 1.6, (0.12, -0.12, 8.3), C['steeld'])
    K.cyl('whip', 0.008, 1.2, (-0.1, -0.12, 8.1), C['steeld'])
    K.cyl('beacon', 0.05, 0.08, (0, -0.12, 7.64), K.mat('beacon_red', (0.35, 0.02, 0.02), emit=(1, 0.05, 0.03), day=0.4, night=5.0), n=10)
    K.led((0, -0.18, 7.66), [255, 40, 30], 'slow')
    # the feed, down to a car battery at the foot
    K.tube('mast_feed', [(0.06, -0.08, 6.8), (0.06, -0.08, 2.3)], 0.014, C['black'])
    K.tube('box_feed', [(0.4, -0.1, 1.74), (0.42, -0.12, 0.6), (0.5, -0.35, 0.25)], 0.014, C['black'])
    K.box('battery', (0.3, 0.19, 0.21), (0.52, -0.45, 0.105), C['battery'])
    K.catcher('wall', -1.0, 1.4, 0, 8.6, at=0.0)
    K.catcher('floor', -1.0, 1.4, -1.0, 0.0, at=0.0)


def b_colorful_neon(K, C):
    green = lin('#7ee05a')
    tube_on = K.mat('neon_green', mix(green, (1, 1, 1), 0.3), rough=0.3, emit=green, day=1.2, night=9.0)
    tube_off = K.mat('neon_dead', (0.16, 0.2, 0.15), rough=0.25)
    K.box('rail', (1.5, 0.05, 0.05), (0, -0.03, -0.55), C['steeld'])
    K.box('rail', (1.5, 0.05, 0.05), (0, -0.03, 0.5), C['steeld'])
    K.box('transformer', (0.3, 0.14, 0.2), (0.62, -0.08, -0.72), C['steeld'])
    # one heart in bent tube, its lower right run dead, the broken end hanging (a shape, never a letter or a number)
    hp = []
    for i in range(49):
        t = math.pi * 2 * i / 48
        x = 16 * math.sin(t) ** 3; z = 13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)
        hp.append((x * 0.042, -0.12, 0.05 + z * 0.042))
    a, b = 13, 22
    K.tube('heart_on', hp[:a + 1], 0.024, tube_on, res=4)
    K.tube('heart_dead', hp[a:b + 1], 0.024, tube_off, res=4)
    K.tube('heart_on2', hp[b + 2:], 0.024, tube_on, res=4)
    K.tube('heart_broken', [hp[b + 1], (hp[b + 1][0] + 0.03, -0.14, hp[b + 1][2] - 0.12)], 0.024, tube_off, res=4)
    K.neon.append(dict(pts=hp[:a + 1], rgb=[126, 224, 90], buzz=0))
    K.neon.append(dict(pts=hp[b + 2:], rgb=[126, 224, 90], buzz=1))
    for p in (hp[4], hp[18], hp[30], hp[44]):
        K.box('standoff', (0.02, 0.1, 0.02), (p[0], -0.06, p[2]), C['steel'], bevel=0)
    K.tube('neon_wire', K.sag((0.62, -0.08, -0.62), (0.2, -0.1, -0.5), 0.04, 4), 0.008, C['black'])
    K.catcher('wall', -1.2, 1.3, -1.1, 1.0, at=0.0)
    K.glow((0.0, -0.2, 0.05), [126, 224, 90], 1.6)


def b_trades_roof(K, C):
    paint = paint_of(K, 'Trades', 0.12); z0 = 2.95
    solar_patch(K, C, -1.75, 1.25, z0, 8, 5, cell=0.4, seed=29, cracked=(5, 2), missing={(7, 4), (0, 4)})
    for i in range(3):
        K.tube('seam_cable', [(-1.7, 1.5 + i * 0.55, z0 + 0.07), (1.6, 1.5 + i * 0.55, z0 + 0.07)], 0.01, C['black'] if i != 1 else C['red'])
        K.box('seam_tape', (0.12, 0.05, 0.01), (-0.6 + i * 0.7, 1.5 + i * 0.55, z0 + 0.08), C['tape'], bevel=0)
    junction_box(K, C, paint, (1.55, 1.1, z0 + 0.3), w=0.34, d=0.14, h=0.4)
    K.tube('drop_cable', [(1.6, 1.0, z0 + 0.1), (1.65, 0.4, z0 + 0.08), (1.7, 0.05, z0 + 0.05), (1.75, -0.03, z0 - 0.3), (1.75, -0.03, 0.3)], 0.016, C['black'])
    # the work drone on its perch: brown and orange, its rotors folded up, its light blinking
    K.cyl('perch', 0.04, 0.9, (-1.4, 3.75, z0 + 0.45), C['steeld'])
    K.box('perch_pad', (0.55, 0.55, 0.04), (-1.4, 3.75, z0 + 0.92), paint)
    orange = K.mat('drone_orange', (0.5, 0.17, 0.03), rough=0.75)
    K.box('drone_body', (0.38, 0.28, 0.12), (-1.4, 3.75, z0 + 1.02), orange, bevel=0.03)
    for sx in (-1, 1):
        for sy in (-1, 1):
            K.box('drone_arm', (0.06, 0.24, 0.03), (-1.4 + sx * 0.2, 3.75 + sy * 0.18, z0 + 1.05), paint, rot=(0, 0, math.radians(sx * sy * 30)), bevel=0)
            K.cyl('drone_rotor', 0.12, 0.008, (-1.4 + sx * 0.26, 3.75 + sy * 0.26, z0 + 1.08), C['black'], n=14)
    K.led((-1.4, 3.6, z0 + 1.04), [255, 150, 40], 'slow')
    K.catcher('floor', -2.2, 2.2, 0.2, 4.6, at=z0)


def b_homeless_grate(K, C):
    paint = K.mat('box_grey', lin('#6f6a66'), rough=0.8); iron = K.mat('grate_iron', (0.03, 0.028, 0.026), rough=0.8, metal=0.4)
    gy = -0.9
    K.box('grate_frame', (1.2, 0.7, 0.03), (0, gy, 0.0), iron)
    K.box('grate_hole', (1.08, 0.58, 0.02), (0, gy, 0.006), K.mat('drain_black', (0.004, 0.004, 0.004), rough=1.0), bevel=0)
    for i in range(9):
        K.box('slat', (0.05, 0.62, 0.035), (-0.5 + i * 0.125, gy, 0.012), iron, bevel=0)
    K.screen('leak', (0, gy, 0.02), 1.08, 0.58, face='top', rgb=[40, 255, 210])
    # the bundle: up out of the grate, along the ground, up the pillar into the box
    for i, dx in enumerate((-0.05, -0.015, 0.02, 0.055)):
        K.tube('bundle', [(0.25 + dx, gy + 0.05, -0.2), (0.27 + dx, gy + 0.05, 0.03), (0.3 + dx, -0.25, 0.04), (0.3 + dx, -0.04, 0.2), (0.3 + dx, -0.04, 0.95)],
               0.017, C['black'] if i != 1 else C['red'])
    junction_box(K, C, paint, (0.3, 0.0, 1.25), w=0.5, d=0.2, h=0.62)
    K.box('padlock', (0.06, 0.04, 0.08), (0.52, -0.23, 1.18), C['steel'], bevel=0)
    K.box('hum_led', (0.025, 0.01, 0.025), (0.12, -0.21, 1.45), K.mat('led_teal_dim', (0.01, 0.12, 0.1), emit=(0.15, 1.0, 0.85), day=0.2, night=2.5), bevel=0)
    K.led((0.12, -0.215, 1.45), [40, 255, 210], 'slow')
    K.catcher('wall', -1.0, 1.4, 0, 2.2, at=0.0)
    K.catcher('floor', -1.0, 1.4, -1.6, 0.0, at=0.0)
    K.glow((0, gy, 0.05), [40, 255, 210], 1.4, leak=True)


def b_volunteers_cold(K, C):
    paint = paint_of(K, 'Volunteers', 0.25); W, D, H = 0.72, 0.6, 1.05; cy = -0.42
    K.box('fridge', (W, D, H), (0, cy, H / 2), paint, bevel=0.03)
    K.box('fridge_lid', (W + 0.04, D + 0.04, 0.12), (0, cy, H + 0.04), paint, bevel=0.025)
    K.box('fridge_handle', (0.3, 0.04, 0.04), (0, cy - D / 2 - 0.03, H - 0.04), C['steeld'], bevel=0)
    K.box('fridge_panel', (0.36, 0.01, 0.18), (0, cy - D / 2 - 0.005, H - 0.3), C['black'], bevel=0)
    K.screen('temp', (0, cy - D / 2 - 0.012, H - 0.3), 0.3, 0.12, words='neon.volunteers.temp', rgb=[140, 210, 255])
    K.box('fridge_sticker', (0.18, 0.005, 0.18), (-0.18, cy - D / 2 - 0.004, 0.45), K.mat('sticker_white', (0.6, 0.6, 0.58), rough=0.8), bevel=0)
    K.box('fridge_sticker_mark', (0.1, 0.006, 0.03), (-0.18, cy - D / 2 - 0.008, 0.45), C['red'], bevel=0)
    K.box('fridge_sticker_mark', (0.03, 0.006, 0.1), (-0.18, cy - D / 2 - 0.008, 0.45), C['red'], bevel=0)
    K.box('led_ok', (0.025, 0.01, 0.025), (0.24, cy - D / 2 - 0.01, H - 0.18), K.mat('led_green', (0.02, 0.2, 0.05), emit=(0.2, 1, 0.3), day=0.8, night=4.0), bevel=0)
    K.led((0.24, cy - D / 2 - 0.015, H - 0.18), [80, 255, 120], 'slow')
    # its panel on a pole above it, the cable down
    K.cyl('pole', 0.035, 2.3, (0.48, cy + 0.1, 1.15), C['steeld'])
    K.box('panel_frame', (1.15, 0.75, 0.04), (0.48, cy + 0.0, 2.32), C['steeld'], rot=(math.radians(-25), 0, 0))
    K.box('panel_face', (1.08, 0.68, 0.01), (0.48, cy - 0.01, 2.35), C['solar'], rot=(math.radians(-25), 0, 0), bevel=0)
    K.tube('panel_cable', [(0.48, cy + 0.12, 2.15), (0.52, cy + 0.15, 1.2), (0.38, cy + 0.05, 0.8), (0.36, cy, 0.7)], 0.014, C['black'])
    K.box('batt', (0.32, 0.2, 0.22), (-0.6, cy - 0.05, 0.11), C['battery'])
    K.tube('batt_lead', K.sag((-0.5, cy - 0.05, 0.22), (-0.36, cy - 0.05, 0.4), 0.06, 4), 0.012, C['red'])
    K.catcher('wall', -1.2, 1.4, 0, 2.8, at=0.0)
    K.catcher('floor', -1.2, 1.6, -1.6, 0.0, at=0.0)
    K.glow((0, cy - D / 2 - 0.1, H - 0.3), [140, 210, 255], 0.7)


BUILD = {'caravans_rack': b_caravans_rack, 'cartel_dock': b_cartel_dock, 'remnants_watch': b_remnants_watch,
         'network_eyes': b_network_eyes, 'network_holo': b_network_holo, 'mob_blade': b_mob_blade, 'church_screen': b_church_screen,
         'reds_ticker': b_reds_ticker, 'blues_water': b_blues_water, 'anarchists_wall': b_anarchists_wall, 'anarchists_mast': b_anarchists_mast,
         'colorful_neon': b_colorful_neon, 'trades_roof': b_trades_roof, 'homeless_grate': b_homeless_grate,
         'volunteers_cold': b_volunteers_cold}


# =================================================================================================================== THE RENDER
def render(pid, quick=False):
    import bpy, mathutils
    import bohemia_direction_master_rig as RIG
    import numpy as np
    from PIL import Image
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    t = math.radians(TILT); zs = 1.0 / math.cos(t)
    root = bpy.data.objects.new('stretch', None); sc.collection.objects.link(root); root.scale = (1, 1, zs)
    K = Kit(bpy, root, zs); C = common(K)
    BUILD[pid](K, C)
    bpy.context.view_layer.update()
    CLEAN = ('screen_glass', 'solar', 'crack', 'dome_smoke', 'jug', 'nook_dark', 'drain_black', 'rotor')   # glass and cells keep their gloss: dust would read them as concrete
    lit = set(e[0].name for e in K.emit)
    plain = [o for o in K.objs if o.type == 'MESH' and not any(m.name in lit or m.name.startswith(CLEAN) for m in o.data.materials)]
    RIG.source_pass(plain, float(RIG.G['wear']), 1.0, hash(pid) % 5)
    RIG.dent_pass([o for o in plain if len(o.data.vertices) <= 64], 1.0)
    sun = RIG.light_and_film(sc, dict(sun_rot=list(RIG.G['sun_rot_deg'])))
    sc.render.film_transparent = True
    bpy.context.view_layer.update()
    up = mathutils.Vector((0, math.cos(t), math.sin(t)))
    M = root.matrix_world

    def uv(p):   # a point in the piece's metres -> (u, v) on the camera's plane, metres
        w = M @ mathutils.Vector(p); return w.x, w.dot(up)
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
    pad = 3; sh = 0.55   # the shadow falls down and right: room for it
    left = int(math.ceil(-min(us) * PPM)) + pad; right = int(math.ceil(max(us) * PPM + sh * PPM)) + pad
    top = int(math.ceil(max(vs) * PPM)) + pad; bot = int(math.ceil(-min(vs) * PPM + sh * PPM * 0.7)) + pad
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
    sc.cycles.samples = 16 if quick else 64; sc.cycles.use_denoising = True; sc.cycles.use_adaptive_sampling = True
    sc.cycles.max_bounces = 4; sc.cycles.diffuse_bounces = 2; sc.cycles.glossy_bounces = 1; sc.cycles.transmission_bounces = 0

    def px(p):
        u, v = uv(p); return [round((u - x_left) * PPM, 1), round((v_top - v) * PPM, 1)]
    os.makedirs(OUT, exist_ok=True)
    tmp = os.environ.get('NEON_TMP') or '/tmp/neon_one'; os.makedirs(tmp, exist_ok=True)   # the raw renders: local, never shipped
    files = {}
    bg = sc.world.node_tree.nodes['Background']
    day = (sun.data.energy, tuple(sun.data.color), tuple(bg.inputs[0].default_value), bg.inputs[1].default_value)
    for when in ('day', 'night'):
        lights = []
        if when == 'night':   # COOK EIGHT's night, and the lit parts burning
            sun.data.energy = day[0] * 0.045; sun.data.color = (0.55, 0.66, 1.0)
            c = day[2]; bg.inputs[0].default_value = (c[0] * 0.45, c[1] * 0.55, c[2] * 1.0, 1); bg.inputs[1].default_value = day[3] * 0.08
            for m, d0, n0 in K.emit: m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = n0
            for g in K.glows:   # the piece lit by its own light
                L_ = bpy.data.lights.new('own', 'POINT'); rgb = [x / 255.0 for x in g['rgb']]; L_.color = rgb; L_.energy = 3 + 9 * g['r_m']
                L_.shadow_soft_size = 0.2; o = bpy.data.objects.new('own', L_); sc.collection.objects.link(o)
                p = g['pts'][0]; o.location = M @ mathutils.Vector((p[0], p[1] - 0.25, p[2])); lights.append(o)
            for f in K.flames:
                L_ = bpy.data.lights.new('candle', 'POINT'); L_.color = (1.0, 0.6, 0.25); L_.energy = 2.5; L_.shadow_soft_size = 0.05
                o = bpy.data.objects.new('candle', L_); sc.collection.objects.link(o); p = f['pts'][0]; o.location = M @ mathutils.Vector(p); lights.append(o)
        fn = os.path.join(tmp, '%s_%s.png' % (pid, when)); sc.render.filepath = fn
        bpy.ops.render.render(write_still=True)
        im = Image.open(fn).convert('RGBA'); a = np.asarray(im).copy()
        a[..., 3] = np.where(a[..., 3] < 10, 0, a[..., 3])   # no dust of alpha round the edge
        out = os.path.join(OUT, '%s_%s.webp' % (pid, when)); Image.fromarray(a).save(out, 'WEBP', lossless=True, quality=100, method=6)
        files[when] = os.path.basename(out)
        for o in lights: bpy.data.objects.remove(o, do_unlink=True)
        if when == 'night':
            sun.data.energy, sun.data.color = day[0], day[1]; bg.inputs[0].default_value = day[2]; bg.inputs[1].default_value = day[3]
            for m, d0, n0 in K.emit: m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = d0

    def rect(s):
        a, b = px(s['pts'][0]), px(s['pts'][1]); x0, x1 = sorted([a[0], b[0]]); y0, y1 = sorted([a[1], b[1]])
        d = {k: v for k, v in s.items() if k != 'pts'}; d['rect'] = [round(x0, 1), round(y0, 1), round(x1 - x0, 1), round(y1 - y0, 1)]; return d

    def pt(s, key='at'):
        d = {k: v for k, v in s.items() if k != 'pts'}; d[key] = px(s['pts'][0]); return d
    rec = dict(id=pid, size=[Wp, Hp], origin=[left, top], files=files, ppm=PPM, tilt=TILT,
               screens=[rect(s) for s in K.screens], leds=[pt(s) for s in K.leds], glows=[dict(pt(g), r_px=round(g['r_m'] * PPM, 1)) for g in K.glows],
               flames=[pt(f) for f in K.flames], neon=[dict({k: v for k, v in n.items() if k != 'pts'}, line=[px(p) for p in n['pts']]) for n in K.neon],
               materials=K.matlog, parts=sorted(set(o.name.split('.')[0] for o in K.objs)))
    os.makedirs(MEAS, exist_ok=True); json.dump(rec, open(os.path.join(MEAS, pid + '.json'), 'w'), indent=1)
    print('drawn', pid, Wp, Hp, flush=True)
    return rec


# =================================================================================================================== THE PLACING
def place():
    """every piece's origin on every picture of its town: the building's foot plus the measured offset; a picture whose
    composition cleared the building (the phone's corner) carries none"""
    G = json.load(open(GROUND)); T = G['towns']
    data = dict(version=1, lane='NEON ONE 12/15/26', rule='VAMILY rule 651, ask row 1189', draft=True,
                note='Every main town wears one or two pieces of 2050 hardware the crash left half working, in its faction colour, '
                     'for its own reason. Drawn by slices/bohemia_neon_pieces.js over the town picture, live parts on the beat. '
                     'at[<picture src>] is the piece origin in that picture\'s pixels. Made by tools/bohemia_neon_one_the_towns_'
                     'get_a_little_cyberpunk_12_15_26.py.', words={'en': WORDS}, towns={}, pieces={})
    for pid, P in PIECES.items():
        rec = json.load(open(os.path.join(MEAS, pid + '.json')))
        town = P['town']; t = T[town]; bid, dx, dy = PLACE[pid]
        gp = next(p for p in t['glide']['pieces'] if p['id'].split('.', 1)[1] == bid)
        slug = t['src'].split('.')[0]; ext = (t['wide'].get('whole') or {}).get('ext', EXT)
        at = {}
        fw = gp['wide']['foot']; at[t['wide']['src']] = [fw[0] + ext + dx, fw[1] + dy]
        ft = gp['tall']['foot']
        for comp in ('tall', 'tall_left', 'tall_right'):
            c = t.get(comp)
            if not c: continue
            side = {'tall': 'plain', 'tall_left': 'left', 'tall_right': 'right'}[comp]
            mp = os.path.join(R, 'records/target/cook_town_screens/cook8/tall/%s_%s.json' % (slug, side))
            cleared = json.load(open(mp)).get('cleared', []) if os.path.exists(mp) else []
            if bid in cleared: continue
            pg = c.get('phone_ground')
            x, y = ft[0] + dx, ft[1] + dy
            if pg and y > pg['top'] and ((pg['side'] == 'left' and x < pg['width']) or (pg['side'] == 'right' and x > c['px'][0] - pg['width'])):
                continue   # under the phone's own ground: it would never be seen
            at[c['src']] = [x, y]
        rec.update(town=town, name=P['name'], why=P['why'], mount=P['mount'], building=bid, offset=[dx, dy], colour=FACTION[town], at=at)
        data['pieces'][pid] = rec
        data['towns'].setdefault(town, []).append(pid)
    json.dump(data, open(DATA, 'w'), separators=(',', ':'))   # one line: the town screen fetches it
    print('placed', len(data['pieces']), 'pieces in', len(data['towns']), 'towns')


def sheet():
    """the proof: every town's wide and plain upright picture, day and night, the pieces laid on where the screen lays them"""
    from PIL import Image
    D = json.load(open(DATA)); G = json.load(open(GROUND)); T = G['towns']
    od = os.path.join(os.environ.get('NEON_TMP') or '/tmp/neon_one', 'sheet'); os.makedirs(od, exist_ok=True)   # full size, local
    for town, ids in D['towns'].items():
        t = T[town]
        for comp in ('wide', 'tall'):
            for when in ('day', 'night'):
                src = t[comp]['src'] if when == 'day' else t[comp]['night_src']
                im = Image.open(os.path.join(R, 'slices/settlement_ground_towns', src)).convert('RGBA')
                for pid in ids:
                    p = D['pieces'][pid]; a = p['at'].get(t[comp]['src'])
                    if not a: continue
                    sp = Image.open(os.path.join(OUT, p['files'][when])).convert('RGBA')
                    im.alpha_composite(sp, (int(round(a[0] - p['origin'][0])), int(round(a[1] - p['origin'][1]))))
                im.convert('RGB').save(os.path.join(od, '%s_%s_%s.png' % (t['src'].split('.')[0], comp, when)))
    print('sheet ->', od)


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'render'
    if cmd == 'render':
        want = [a for a in sys.argv[2:] if not a.startswith('--')] or list(PIECES)
        for pid in want: render(pid, '--quick' in sys.argv)
    elif cmd == 'place': place()
    elif cmd == 'sheet': sheet()
