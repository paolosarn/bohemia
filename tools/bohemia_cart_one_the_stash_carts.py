#!/usr/bin/env python3
"""BOHEMIA -- CART ONE [the stash is the cart] (VAMILY rule 656(b), Paolo 12/15: 'if you start off someone is pushing a cart even
your main character if you are playing lone wolf throught the world map. someone has to be pushing a cart at all times bro its not
lore frienly without that. then as you recruit people or killers they will push the cart you understand?').

THE COMPANY'S STASH IS A THING ON WHEELS THAT SOMEBODY MOVES. Battle Brothers' company starts with a donkey (99 slots) and buys a
cart, a wagon and a big wagon at the campfire, +27 slots each (reference/library/grok/wiki/PAGES_ALL.tar.gz bb_all/0658_Donkey
(Upgrade), 0352_Cart (Upgrade), 2167_Wagon (Upgrade), 0236_Big Wagon (Upgrade)). In a valley with no fuel and no donkeys the start
is what a man can scrounge and push alone; every bigger step is heavier and needs more hands on it:
  shopping_cart  the start (Battle Brothers' Donkey): STAFF 2's shopping cart (tools/bohemia_staff_the_cart.py), ONE man pushes it.
                 Not rendered here; the map reads it off slices/fight_rig/staff_carts.json.
  pickup         A PICKUP BED (its Cart): a dead pickup's bed cut off behind the cab, on its own axle, a welded A-frame tow bar
                 forward to a crossbar at hip height: TWO men on the bar.
  trailer        A TRAILER (its Wagon): an open utility trailer, plank sides, a fold-up ramp, fenders, a long tongue to a wide
                 crossbar: THREE men on the bar.
  deadcar        A DEAD CAR (its Big Wagon): a sedan with no fuel and no engine worth the name, its bonnet gone, pulled on ropes off
                 the front tow points, FOUR men in two rows (the Depression's Hoover wagon, a real thing: when nobody could buy gas,
                 people pulled their cars); the car is CARS ONE's real car (tools/bohemia_cars_one_the_real_car_12_14_26.py
                 build_car, IMPORTED AND CALLED, a new entry of its CARS table), loaded through the open windows and on the roof.
THE FRAME (STAFF 2's, so the map's cart drawer reads it unchanged: 57 px a metre, 45 degrees down, the 3/4 stretch, the turntable's
eight facings, the man's 144 x 161 fight cell whose foot is FOOT): the origin is the middle of the line of men at the handles, they
face -Y, the cart TRAILS behind them (+Y) on its tow bar or its ropes, the bar 0.25 m behind their middles. Each kind carries
`hands`: where each man's feet stand, in metres in that frame, so the map stands its men there at every facing (the pack turns them).
THE LAYERS: back (the whole cart and its shadow, drawn under the men), front (what stands nearer the camera than the men's line,
drawn over them). No tip: the stash cart never falls over in a fight, it is the map's.
THE LOAD: the company's stash, what Battle Brothers' 99 slots hold, in our things: duffels, cardboard boxes, a plastic crate, water
jugs, a rolled tarp, a car door skin for armour, lashed under a rope.

Run (bpy 4.2 on python3.11: python3.11 -m venv v && v/bin/pip install bpy==4.2.0 numpy pillow scipy):
    <venv>/bin/python tools/bohemia_cart_one_the_stash_carts.py render [KIND ...]   the raws (records/target/cart_one/raw, .gitignore'd)
    python3 tools/bohemia_cart_one_the_stash_carts.py pack                          slices/fight_rig/stash_carts.webp + stash_carts.json
    python3 tools/bohemia_cart_one_the_stash_carts.py sheet                         records/target/cart_one/the_stash_carts.webp (twins:
                                                                                    each cart with its men at eight facings, 2x)
REUSE CHECK: the props modeller's primitives and materials (tools/bohemia_cook_model_props.py: mat, box, cyl, rod, blotch, sack),
CARS ONE's real car (build_car), STAFF 2's frame, layers, ring and 64-colour quantiser (tools/bohemia_staff_the_cart.py), the
master rig's wear, light and film. Nothing of a body is rendered here.
REFERENCE CHECK (the 9/4 standing duty): the twin of every cart is the company's own men at the fight's pixels beside it (the sheet);
the shopping cart beside them for scale; analog horror AH-01 (worn, never new): rust through the bed, a patched tyre, a rope frayed.
[bb] Battle Brothers' Donkey, Cart, Wagon and Big Wagon, +27 each at 5,000, 10,000 and 20,000 crowns; ours the same steps and sizes.
[analog horror] the pickup bed still wears the dealer's sticker nobody can read; the dead car's plates are blank.
"""
import json, math, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
RAW = os.path.join(ROOT, 'records/target/cart_one/raw')
OUT = os.path.join(ROOT, 'slices/fight_rig')
FACINGS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']   # the master rig's turntable order (180 - 45 i)
KINDS = ['pickup', 'trailer', 'deadcar']
PPM = 57
TILT = 45.0
RES = {'pickup': 560, 'trailer': 640, 'deadcar': 860}
LOOK_Z = 0.55
FOOT = [66, 110]
BAR_Y = 0.25              # the bar this far behind the men's middles
SAMPLES = 24
# where each man's feet stand (metres, the men's frame: they face -Y, +X is their left)
HANDS = {
    'pickup': [(-0.3, 0.0), (0.3, 0.0)],
    'trailer': [(-0.56, 0.0), (0.0, 0.0), (0.56, 0.0)],
    'deadcar': [(-0.3, -0.8), (0.3, -0.8), (-0.78, 0.0), (0.78, 0.0)],   # two rows, staggered so no man stands behind another
}
ONLY_F = []


# ------------------------------------------------------------------------------------------------ the models (bpy)
def build_kind(bpy, mathutils, kind):
    """the cart in its own frame: its front +X; returns (root, parts, frame) where frame is {handle_x (the bar's x), handle_z,
    floor: (z, x0, x1, half_w)}"""
    import bohemia_cook_model_props as P
    sc = bpy.context.scene
    before = set(o.name for o in sc.objects)
    m = lambda n, role, step=2: P.mat(bpy, '%s_%s' % (kind, n), role, step)
    rub, steel, rust, rust_x = m('tyre', 'rubber', 0), m('steel', 'tape_grey', 1), m('rust', 'clay_rust', 1), m('rust_x', 'clay_rust', 0)
    grip = m('grip', 'tape_masking', 1)
    if kind == 'pickup':
        paint, liner = m('paint', 'clay_teal', 2), m('liner', 'rubber', 1)
        L, W, Z, H = 1.95, 1.52, 0.56, 0.5
        P.box(bpy, 'floor', liner, (L, W - 0.06, 0.04), (0, 0, Z), bevel=0.01)
        for s in (-1, 1):
            P.box(bpy, 'side_%d' % s, paint, (L, 0.05, H), (0, s * (W / 2 - 0.025), Z + H / 2), bevel=0.012)
            P.box(bpy, 'rail_%d' % s, paint, (L + 0.02, 0.11, 0.035), (0, s * (W / 2 - 0.05), Z + H + 0.01), bevel=0.008)
            P.box(bpy, 'well_%d' % s, liner, (0.86, 0.22, 0.22), (-0.12, s * (W / 2 - 0.16), Z + 0.12), bevel=0.04)
            P.box(bpy, 'lamp_%d' % s, m('lamp', 'blood', 2), (0.04, 0.1, 0.2), (-L / 2 - 0.01, s * (W / 2 - 0.06), Z + H - 0.14))
            P.cyl(bpy, 'tyre_%d' % s, rub, 0.37, 0.24, (-0.12, s * (W / 2 - 0.16), 0.37), rot=(math.pi / 2, 0, 0), verts=20)
            P.cyl(bpy, 'rim_%d' % s, steel, 0.2, 0.25, (-0.12, s * (W / 2 - 0.16), 0.37), rot=(math.pi / 2, 0, 0), verts=12)
        P.box(bpy, 'bulkhead', paint, (0.05, W, H + 0.04), (L / 2 - 0.025, 0, Z + H / 2 + 0.02), bevel=0.012)
        P.box(bpy, 'tailgate', paint, (0.06, W - 0.1, H - 0.04), (-L / 2 + 0.03, 0, Z + H / 2), bevel=0.012)
        P.box(bpy, 'bumper', steel, (0.12, W + 0.04, 0.12), (-L / 2 - 0.04, 0, Z - 0.08))
        P.rod(bpy, 'axle', steel, (-0.12, -W / 2 + 0.2, 0.37), (-0.12, W / 2 - 0.2, 0.37), 0.03)
        P.box(bpy, 'frame_l', steel, (L, 0.08, 0.12), (0, -0.45, Z - 0.09)); P.box(bpy, 'frame_r', steel, (L, 0.08, 0.12), (0, 0.45, Z - 0.09))
        # the tow bar: an A-frame welded to the frame rails, forward to a T at hip height, the crossbar wound with tape
        ax = L / 2 + 0.85
        for s in (-1, 1): P.rod(bpy, 'tow_%d' % s, steel, (L / 2 - 0.1, s * 0.45, Z - 0.09), (ax, 0, 0.45), 0.03)
        P.rod(bpy, 'tow_post', steel, (ax, 0, 0.45), (ax + 0.05, 0, 0.88), 0.028)
        hx, hz = ax + 0.05, 0.88
        P.cyl(bpy, 'crossbar', steel, 0.025, 0.9, (hx, 0, hz), rot=(math.pi / 2, 0, 0), verts=10)
        for s in (-1, 1): P.cyl(bpy, 'grip_%d' % s, grip, 0.031, 0.18, (hx, s * 0.3, hz), rot=(math.pi / 2, 0, 0), verts=10)
        P.blotch(bpy, 'rust_a', rust, 0.16, (0.4, -W / 2 - 0.003, Z + 0.12), (math.pi / 2, 0, 0), 5)
        P.blotch(bpy, 'rust_b', rust_x, 0.1, (-0.7, W / 2 + 0.003, Z + 0.08), (math.pi / 2, 0, 0), 9)
        P.blotch(bpy, 'rust_c', rust, 0.13, (-L / 2 - 0.035, 0.3, Z + 0.3), (0, math.pi / 2, 0), 13)
        # THE ODD THING: the dealer's sticker on the tailgate, faded past reading (no words, law 18)
        P.box(bpy, 'sticker', m('sticker', 'clay_bone', 3), (0.01, 0.34, 0.1), (-L / 2 - 0.004, -0.25, Z + H - 0.16))
        frame = dict(handle_x=hx, handle_z=hz, floor=(Z + 0.02, -L / 2 + 0.12, L / 2 - 0.12, W / 2 - 0.1))
    elif kind == 'trailer':
        black, plank, fender = m('frame', 'cloth_black', 1), m('plank', 'clay_mustard', 1), m('fender', 'metal_painted', 2)
        L, W, Z = 2.45, 1.55, 0.5
        P.box(bpy, 'deck', plank, (L, W, 0.04), (0, 0, Z), bevel=0.006)
        for i in range(7): P.box(bpy, 'deck_seam_%d' % i, black, (0.012, W, 0.042), (-L / 2 + (i + 1) * L / 8, 0, Z + 0.001))
        for s in (-1, 1):
            P.box(bpy, 'rail_%d' % s, black, (L, 0.06, 0.08), (0, s * (W / 2 - 0.03), Z - 0.04))
            for k, z in enumerate((Z + 0.12, Z + 0.3)): P.box(bpy, 'side_%d_%d' % (s, k), plank, (L, 0.035, 0.14), (0, s * (W / 2 - 0.02), z), bevel=0.004)
            for x in (-L / 2 + 0.04, -0.4, 0.4, L / 2 - 0.04): P.box(bpy, 'stake_%d_%d' % (s, int(x * 100)), black, (0.04, 0.04, 0.42), (x, s * (W / 2 - 0.02), Z + 0.21))
            P.cyl(bpy, 'tyre_%d' % s, rub, 0.3, 0.19, (0, s * (W / 2 + 0.13), 0.3), rot=(math.pi / 2, 0, 0), verts=20)
            P.cyl(bpy, 'hub_%d' % s, steel, 0.12, 0.2, (0, s * (W / 2 + 0.13), 0.3), rot=(math.pi / 2, 0, 0), verts=10)
            P.box(bpy, 'fender_%d' % s, fender, (0.8, 0.26, 0.03), (0, s * (W / 2 + 0.13), 0.66), bevel=0.01)
            P.box(bpy, 'lamp_%d' % s, m('lamp', 'blood', 2), (0.04, 0.09, 0.06), (-L / 2 - 0.02, s * (W / 2 - 0.08), Z - 0.02))
        P.box(bpy, 'front_board', plank, (0.035, W, 0.32), (L / 2 - 0.02, 0, Z + 0.2), bevel=0.004)
        # the ramp gate up at the back, mesh over a black frame
        P.box(bpy, 'ramp', m('mesh', 'tape_grey', 2), (0.04, W - 0.08, 0.62), (-L / 2 - 0.02, 0, Z + 0.33), rot=(0, math.radians(-8), 0))
        P.rod(bpy, 'axle', steel, (0, -W / 2 - 0.1, 0.3), (0, W / 2 + 0.1, 0.3), 0.03)
        # the tongue: two rails to a point, a jack wheel, then a crossbar for three
        ax = L / 2 + 1.05
        for s in (-1, 1): P.rod(bpy, 'tongue_%d' % s, black, (L / 2 - 0.05, s * (W / 2 - 0.05), Z - 0.05), (ax, 0, 0.42), 0.035)
        P.cyl(bpy, 'jack', steel, 0.03, 0.42, (L / 2 + 0.5, 0, 0.28), verts=8)
        P.cyl(bpy, 'jack_wheel', rub, 0.07, 0.05, (L / 2 + 0.5, 0, 0.07), rot=(math.pi / 2, 0, 0), verts=10)
        P.rod(bpy, 'post', steel, (ax, 0, 0.42), (ax + 0.04, 0, 0.88), 0.03)
        hx, hz = ax + 0.04, 0.88
        P.cyl(bpy, 'crossbar', steel, 0.026, 1.5, (hx, 0, hz), rot=(math.pi / 2, 0, 0), verts=10)
        for s in (-1, 0, 1): P.cyl(bpy, 'grip_%d' % s, grip, 0.032, 0.16, (hx, s * 0.56, hz), rot=(math.pi / 2, 0, 0), verts=10)
        P.blotch(bpy, 'rust_a', rust, 0.12, (0.8, W / 2 + 0.24, 0.66), (0, 0, 0), 7)
        # THE ODD THING: the left tyre patched in grey tape where it split
        P.cyl(bpy, 'tyre_patch', m('patch', 'tape_grey', 3), 0.305, 0.12, (0, -(W / 2 + 0.13), 0.3), rot=(math.pi / 2, 0, 0), verts=5)
        frame = dict(handle_x=hx, handle_z=hz, floor=(Z + 0.02, -L / 2 + 0.1, L / 2 - 0.1, W / 2 - 0.1))
    else:   # the dead car, CARS ONE's real car
        import bohemia_cars_one_the_real_car_12_14_26 as C
        C.CARS['cart_one_hoover'] = dict(body='sedan', seed=31, paint=('clay_mustard', 1), low=('clay_mustard', 0), rust=0.75, primer=0.55,
                                         holes=0.5, wheels=dict(), glass=dict(window_r_f='gone', window_l_f='gone', window_r_r='gone', screen_front='gone'),
                                         drop=('bonnet',), dents=[((-2.1, 0.7, 0.75), 0.4, 0.07, (-1, -0.4, 0)), ((0.2, 0.92, 0.6), 0.35, 0.05, (0, -1, 0))])
        car, S = C.build_car(bpy, 'cart_one_hoover')
        xf = S['xf']
        rope = m('rope', 'clay_bone', 2)
        hx, hz = xf + 1.2, 1.15
        # the ropes off the two front tow points to each man's shoulder (his frame: the men stand at x = place - hand y)
        for (mx, my) in HANDS['deadcar']:
            ex = hx - my + 0.05   # cart frame x of this man's shoulder (the bar at hx sits 0.25 m behind the back row)
            ey = mx
            P.rod(bpy, 'rope_%d_%d' % (int(mx * 100), int(my * 100)), rope, (xf - 0.05, (0.55 if mx > 0 else -0.55), 0.4), (ex, ey, hz), 0.018)
        # the load on the roof: a tarp over boxes, roped down
        Zr = 1.45
        P.box(bpy, 'roof_box_a', m('box', 'clay_mustard', 2), (0.55, 0.45, 0.3), (-0.2, -0.22, Zr + 0.15), rot=(0, 0, math.radians(6)), bevel=0.004)
        P.box(bpy, 'roof_box_b', m('box2', 'clay_bone', 2), (0.45, 0.4, 0.25), (0.25, 0.25, Zr + 0.12), rot=(0, 0, math.radians(-9)), bevel=0.004)
        P.cyl(bpy, 'roof_tarp', m('tarp', 'tape_grey', 1), 0.12, 1.1, (0.05, 0, Zr + 0.36), rot=(0, math.pi / 2, 0), verts=12)
        for x in (-0.3, 0.35): P.rod(bpy, 'roof_rope_%d' % int(x * 100), rope, (x, -0.8, 1.1), (x, 0.8, 1.1), 0.012)
        frame = dict(handle_x=hx, handle_z=hz, floor=None)
        bpy.ops.object.empty_add(location=(0, 0, 0)); root = bpy.context.active_object; root.name = 'cart'
        car.parent = root
        for o in [o for o in sc.objects if o.name not in before and o is not root and o.parent is None]: o.parent = root
        parts = [o for o in root.children_recursive if o.type == 'MESH']
        return root, parts, frame
    bpy.ops.object.empty_add(location=(0, 0, 0)); root = bpy.context.active_object; root.name = 'cart'
    for o in [o for o in sc.objects if o.name not in before and o is not root]: o.parent = root
    parts = [o for o in root.children_recursive if o.type == 'MESH']
    return root, parts, frame


def build_stash(bpy, kind, floor):
    """the company's stash on the cart's floor (z, x0, x1, half width), lashed under a rope; returns its parts"""
    import random
    import bohemia_cook_model_props as P
    if not floor: return []
    sc = bpy.context.scene
    before = set(o.name for o in sc.objects)
    rnd = random.Random(hash(kind) & 0xffff)
    z, x0, x1, hw = floor
    m = lambda n, role, step=2: P.mat(bpy, 'stash_%s_%s' % (kind, n), role, step)
    duf, card, card2, tarp, jug, crate, door, rope = (m('duffel', 'cloth_black', 1), m('box', 'clay_mustard', 2), m('box2', 'clay_bone', 2),
        m('tarp', 'tape_grey', 1), m('jug', 'clay_teal', 3), m('crate', 'clay_rust', 2), m('door', 'clay_teal', 1), m('rope', 'clay_bone', 2))
    span = x1 - x0
    n = 3 if kind == 'pickup' else 4
    for i in range(n):
        x = x0 + span * (i + 0.5) / n
        P.box(bpy, 'box_%d' % i, card if i % 2 else card2, (0.42 + 0.06 * (i % 2), 0.38, 0.3), (x, -hw * 0.45, z + 0.15), rot=(0, 0, math.radians(rnd.uniform(-10, 10))), bevel=0.004)
        if i % 2 == 0: P.box(bpy, 'box_top_%d' % i, card2, (0.34, 0.3, 0.22), (x + 0.03, -hw * 0.42, z + 0.41), rot=(0, 0, math.radians(rnd.uniform(-14, 14))), bevel=0.004)
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.2, location=(x, hw * 0.45, z + 0.16), segments=12, ring_count=8)
        d = P.put(bpy, bpy.context.active_object, 'duffel_%d' % i, duf); d.scale = (1.5, 0.85, 0.75)
    P.box(bpy, 'crate', crate, (0.42, 0.32, 0.28), (x0 + span * 0.5, 0, z + 0.14), bevel=0.01)
    for k in range(2): P.cyl(bpy, 'jug_%d' % k, jug, 0.11, 0.34, (x0 + 0.16 + 0.25 * k, 0.05, z + 0.17), verts=14)
    P.cyl(bpy, 'tarp', tarp, 0.1, min(1.2, span * 0.8), (x0 + span * 0.55, 0, z + 0.62), rot=(0, math.pi / 2, 0), verts=12)
    P.box(bpy, 'door_skin', door, (0.75, 0.03, 0.5), (x0 + span * 0.35, hw + 0.02, z + 0.34), rot=(math.radians(10), 0, 0), bevel=0.006)
    for x in (x0 + span * 0.25, x0 + span * 0.75): P.rod(bpy, 'lash_%d' % int(x * 100), rope, (x, -hw - 0.02, z + 0.45), (x, hw + 0.02, z + 0.45), 0.011)
    return [o for o in sc.objects if o.name not in before and o.type == 'MESH']


# ------------------------------------------------------------------------------------------------ the render (bpy)
def render(kinds):
    import bpy, mathutils
    import bohemia_direction_master_rig as MR
    MR.bpy = bpy
    from bpy_extras.object_utils import world_to_camera_view
    os.makedirs(RAW, exist_ok=True)
    zs = 1.0 / math.cos(math.radians(TILT))
    mp = os.path.join(RAW, 'meta.json')
    meta = json.load(open(mp)) if os.path.exists(mp) else {}
    for kind in kinds:
        res = RES[kind]
        bpy.ops.wm.read_factory_settings(use_empty=True)
        sc = bpy.context.scene
        cart, parts, fr = build_kind(bpy, mathutils, kind)
        lp = build_stash(bpy, kind, fr['floor'])
        for o in lp: o.parent = cart
        things = parts + lp
        MR.source_pass(things, float(MR.G['wear']), 1.0, 0)
        place = bpy.data.objects.new('place', None); sc.collection.objects.link(place)
        turn = bpy.data.objects.new('turn', None); sc.collection.objects.link(turn)
        stretch = bpy.data.objects.new('stretch', None); sc.collection.objects.link(stretch); stretch.scale = (1, 1, zs)
        turn.parent = stretch; place.parent = turn; cart.parent = place
        place.rotation_euler = (0, 0, math.radians(-90))            # its +X (front, the bar) to their -Y
        place.location = (0, BAR_Y + fr['handle_x'], 0)              # the bar (cart x = handle_x) lands BAR_Y behind their middles
        cd = bpy.data.cameras.new('cam'); cd.type = 'ORTHO'; cd.ortho_scale = res / PPM
        cam = bpy.data.objects.new('cam', cd); sc.collection.objects.link(cam); sc.camera = cam
        t = math.radians(TILT); cam.rotation_euler = (t, 0, 0)
        look = mathutils.Vector((0, 0, LOOK_Z)); dv = mathutils.Vector((0, math.sin(t), -math.cos(t)))
        cam.location = look - dv * 40; cd.clip_end = 200; sc.render.resolution_x = sc.render.resolution_y = res
        MR.light_and_film(sc, dict(sun_rot=list(MR.G['sun_rot_deg'])))
        sc.cycles.samples = SAMPLES; sc.render.film_transparent = True
        bpy.ops.mesh.primitive_plane_add(size=30, location=(0, 0, 0)); ground = bpy.context.active_object; ground.name = 'ground'; ground.is_shadow_catcher = True
        bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 20, 0)); hold = bpy.context.active_object; hold.name = 'behind'; hold.scale = (40, 40, 40); hold.is_holdout = True
        bpy.context.view_layer.update()
        o0 = world_to_camera_view(sc, cam, mathutils.Vector((0, 0, 0)))
        meta.setdefault('origin_px', {})[kind] = [o0.x * res, (1 - o0.y) * res]
        meta.setdefault('frames', {})[kind] = dict(handle_x=fr['handle_x'], handle_z=fr['handle_z'])

        def shot(name, show_cart, show_ground, show_hold):
            for o in things: o.visible_camera = show_cart
            ground.hide_render = not show_ground; hold.hide_render = not show_hold
            sc.render.filepath = os.path.join(RAW, name); bpy.ops.render.render(write_still=True)
        for fi, f in enumerate(FACINGS):
            if ONLY_F and f not in ONLY_F: continue
            turn.rotation_euler = (0, 0, math.radians(180 - 45 * fi))
            bpy.context.view_layer.update()
            tag = '%s_stash_%s' % (kind, f)
            shot('cart_%s.png' % tag, True, False, False)
            shot('front_%s.png' % tag, True, False, True)
            shot('shadow_%s.png' % tag, False, True, False)
            print('CART', kind, f, flush=True)
    meta.update(dict(res=RES, ppm=PPM, tilt=TILT, look_z=LOOK_Z, bar_y=BAR_Y, samples=SAMPLES, facings=FACINGS))
    json.dump(meta, open(mp, 'w'), indent=1)


# ------------------------------------------------------------------------------------------------ the pack (plain python3)
def hands_px(kind, fi):
    """each man's feet at facing fi, in px from the frame's foot (the turntable's turn, the camera's 45 degrees)"""
    a = math.radians(180 - 45 * fi); c45 = math.cos(math.radians(TILT)); out = []
    for (x, y) in HANDS[kind]:
        X = x * math.cos(a) - y * math.sin(a); Y = x * math.sin(a) + y * math.cos(a)
        out.append([round(X * PPM, 1), round(-Y * c45 * PPM, 1)])
    return out


def pack():
    import numpy as np
    from PIL import Image
    import bohemia_staff_the_cart as ST
    ST.RAW = RAW
    meta = json.load(open(os.path.join(RAW, 'meta.json')))
    index = dict(version='stash-carts-12-15', lane='CART ONE', rule='656(b)', foot=FOOT, ppm=PPM, tilt=TILT, man_px=98,
                 source='tools/bohemia_cart_one_the_stash_carts.py (the props modeller\'s primitives, CARS ONE\'s real car, STAFF 2\'s frame, layers and quantiser, the master rig\'s wear, light and film)',
                 how='a cell is [x, y, w, h, dx, dy] on the sheet; dx, dy from the top left of a man\'s 144 x 161 fight cell whose foot is foot, the foot '
                     'standing at the middle of the line of men at the handles; back under the men (the cart and its shadow), front over them (what stands nearer '
                     'the camera than their line); hands[f]: each man\'s feet in px from that foot at that facing, front row first',
                 start=dict(id='shopping_cart', from_='staff_carts.json', note='the start is STAFF 2\'s shopping cart, one man pushes it'),
                 bar_y_m=BAR_Y, hands_m={k: HANDS[k] for k in KINDS}, frames=meta.get('frames', {}), file='stash_carts.webp', kinds={})
    cells, keys = [], []
    for kind in KINDS:
        for f in FACINGS:
            b, fr = layers2(ST, kind, f)
            cells += [b, fr]; keys += [(kind, f, 'back'), (kind, f, 'front')]
    cells = ST.quant(cells)
    crops = []
    for (kind, f, nm), arr in zip(keys, cells):
        if arr is None: crops.append(None); continue
        ox, oy = meta['origin_px'][kind]
        ys, xs = np.nonzero(arr[..., 3] > 0)
        if not len(ys): crops.append(None); continue
        x0, y0, x1, y1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
        crops.append((arr[y0:y1, x0:x1], int(round(x0 - ox + FOOT[0])), int(round(y0 - oy + FOOT[1]))))
    order = sorted([i for i, c in enumerate(crops) if c], key=lambda i: -crops[i][0].shape[0])
    W, x, y, sh, at = 2048, 0, 0, 0, {}
    for i in order:
        h, w = crops[i][0].shape[:2]
        if x + w > W: x, y, sh = 0, y + sh + 1, 0
        at[i] = (x, y); x += w + 1; sh = max(sh, h)
    H = y + sh
    sheet = np.zeros((H, W, 4), np.uint8)
    for i, (kind, f, nm) in enumerate(keys):
        K = index['kinds'].setdefault(kind, dict(men=len(HANDS[kind]), cells={}, hands={}))
        K['hands'][f] = hands_px(kind, FACINGS.index(f))
        slot = K['cells'].setdefault(f, {})
        c = crops[i]
        if not c: slot[nm] = None; continue
        px, py = at[i]; h, w = c[0].shape[:2]
        sheet[py:py + h, px:px + w] = c[0].astype(np.uint8)
        slot[nm] = [int(px), int(py), int(w), int(h), c[1], c[2]]
    Image.fromarray(sheet, 'RGBA').save(os.path.join(OUT, 'stash_carts.webp'), 'WEBP', lossless=True, quality=100, method=6)
    print('PACKED', W, H, os.path.getsize(os.path.join(OUT, 'stash_carts.webp')), 'bytes', flush=True)
    json.dump(index, open(os.path.join(OUT, 'stash_carts.json'), 'w'), separators=(',', ':'))


def layers2(ST, kind, f):
    """(back, front) RGBA arrays: STAFF 2's layers() without its tip"""
    import numpy as np
    from PIL import Image
    rd = lambda n: np.asarray(Image.open(os.path.join(RAW, '%s_%s_stash_%s.png' % (n, kind, f))).convert('RGBA')).astype(float)
    G = json.load(open(os.path.join(ROOT, 'records/target/BOHEMIA_STYLE_GUIDE.json')))['rig']
    thr, smax = G['alpha_threshold'], float(G['shadow_alpha_max'])
    a = rd('cart'); op = a[..., 3] > thr; a[..., 3] = np.where(op, 255, 0); a[..., :3] = np.round(a[..., :3]); cart = ST.ring(a, op, int(G['ring']))
    s = rd('shadow'); al = np.clip(s[..., 3] / 255.0, 0, 1); al = np.minimum(al * smax / 0.6, smax); al[op] = 0; al[al < 0.03] = 0
    sh = np.zeros_like(s); sh[..., 3] = np.round(al * 255)
    front_op = rd('front')[..., 3] > thr
    back = sh.copy(); back[op] = cart[op]
    front = np.zeros_like(cart); fo = op & front_op; front[fo] = cart[fo]
    return back, (front if fo.any() else None)


def sheet():
    """the twins: each cart with its men (the company's own fight cells) at eight facings, the shopping cart's man beside, 2x"""
    from PIL import Image
    I = json.load(open(os.path.join(OUT, 'stash_carts.json'))); R = json.load(open(os.path.join(OUT, 'fight_rig.json')))
    looks = [k for k in R['looks'] if k.startswith('person_town_')][:4] or list(R['looks'])[:4]
    DIR8 = ['S', 'SE', 'E', 'NE', 'N', 'NW', 'W', 'SW']   # the fight sheet's row order
    sh = Image.open(os.path.join(OUT, I['file'])).convert('RGBA')
    cw, ch, fx, fy = 360, 330, 180, 210
    out = Image.new('RGBA', (cw * 8, ch * len(KINDS)), (58, 54, 48, 255))
    bodies = {}
    for lk in looks:
        L = R['looks'][lk]; bodies[lk] = (Image.open(os.path.join(OUT, L['file'])).convert('RGBA'), L)
    for r, kind in enumerate(KINDS):
        K = I['kinds'][kind]
        for c, d in enumerate(FACINGS):
            canvas = Image.new('RGBA', (cw, ch), (0, 0, 0, 0))
            q = K['cells'][d]; ox, oy = fx - FOOT[0], fy - FOOT[1]
            def lay(k):
                g = q.get(k)
                if g: canvas.alpha_composite(sh.crop((g[0], g[1], g[0] + g[2], g[1] + g[3])), (ox + g[4], oy + g[5]))
            lay('back')
            men = sorted(enumerate(K['hands'][d]), key=lambda e: e[1][1])
            for (i, (hx, hy)) in men:
                body, L = bodies[looks[i % len(looks)]]
                row = DIR8.index(d)
                cell = body.crop((0, row * L['h'], L['w'], (row + 1) * L['h']))
                canvas.alpha_composite(cell, (int(round(fx + hx - L['foot'][0])), int(round(fy + hy - L['foot'][1]))))
            lay('front')
            out.alpha_composite(canvas, (c * cw, r * ch))
    out = out.resize((out.width * 2 // 2, out.height * 2 // 2), Image.NEAREST)
    d = os.path.join(ROOT, 'records/target/cart_one'); os.makedirs(d, exist_ok=True)
    out.save(os.path.join(d, 'the_stash_carts.webp'), 'WEBP', quality=88, method=6); print('SHEET', os.path.join(d, 'the_stash_carts.webp'))


if __name__ == '__main__':
    a = sys.argv[1:]
    if not a: print(__doc__); sys.exit(0)
    if '--facings' in a: ONLY_F = a[a.index('--facings') + 1].split(','); del a[a.index('--facings'):a.index('--facings') + 2]
    if a[0] == 'render': render(a[1:] or KINDS)
    elif a[0] == 'pack': pack()
    elif a[0] == 'sheet': sheet()
    else: print(__doc__)
