#!/usr/bin/env python3
"""THE FIGHT'S COVER CARS IN 3-D (the coordinator 12/14, ask row 1173).

PAOLO 12/14 (his zoom on the burned-out car in a fight): 'this car doesnt fit the worlds aesthetic old ass 2d asset you want to keep
pushing on the game swap this out or fucking something make a 3d model of it like you have everything else man'.

THE OLD: the five cover cars of the fight's kit (slices/fight_ground/kit_cover/cover_car_*.webp) were cut by COOK 2 on 10/10 from a
bought 2-D sprite pack ('9. Abandoned cars'), the only cars in the game not made from our own models. The burned one is also the map's
roadside wreck (slices/bohemia_map_traffic.js) and a town spot's car (slices/bohemia_place_spots.js).

FIRST PASS, NOT SHIPPED (12/14): run on car_burned, the 10/20 rig's wreck.glb is a car of boxes (slab doors, a block cabin) and read
worse than the pack sprite it was to replace; nothing it made was committed. CARS ONE builds a real wrecked sedan model first (a body
with its own shape, arches, glass frames, the damage in the metal) and then runs this flow, the canvas and foot rule below unchanged.

THE NEW: the parking garage's recipe (tools/bohemia_combat_three_the_parking_garage_11_11_26.py), REUSED: the 10/20 rig's own dead
sedan (reference/models/bohemia/wreck.glb), each car its own paint and its own damage, through the master rig with the 10/20 grime
pass at the fight's 42.9 px a metre, his palette roles only, the same camera every fight piece wears. Each picture is laid back into
its old file's own canvas (size and bottom-centre foot unchanged), so every page that shows it (the fight, the map, the town) takes
the new car with no other change.
  car_lane    DEAD CAR, IN THE LANE: the sedan as it was left, teal, dust on it.
  car_kerb    DEAD CAR, AT THE KERB: bone white, down on a bare rim at the back, the bonnet gone.
  car_drive   DEAD PATROL CAR, ON THE DRIVE: black and white, the light bar dead on its roof.
  car_suv     DEAD SUV: the sedan's body raised on bigger tyres, its roof carried to the tail, mustard.
  car_burned  BURNED-OUT CAR: charred to the metal, no glass, no tyres, the bonnet up and two doors hanging open.
  <venv>/bin/python tools/bohemia_coordinator_the_cover_cars_3d.py all [piece ...]     (BOHEMIA_BPY=<venv python with bpy 4.2>)
[bb] Battle Brothers' cover is rocks and trees; ours is the city's dead cars (rule 59: every floor tile translated, its cost and effect).
[analog horror] the patrol car's light bar is still on the roof and still says POLICE to nobody.
REFERENCE CHECK (the 9/4 standing duty): beside the parking garage's dead cars and the drone reel's burning wreck, which are the same
model through the same camera.
REUSE CHECK (REUSE-FIRST): the garage's car() and its rig/cut flow, bohemia_cook_model_props, the master rig, the not-final grime.
No new palette, no new camera.
"""
import os, sys, json, math, subprocess
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'tools'))
KIT = os.path.join(R, 'slices/fight_ground/kit_cover')
OUT = os.path.join(R, 'records/target/coordinator_cover_cars')
MODELS = os.path.join(R, 'reference/models/bohemia')
PPM = 515 / 12.0
VENV = os.environ.get('BOHEMIA_BPY', '/home/user/v/bin/python')

# piece -> (seed, the facing the camera shows, real length m (its long side))
PIECES = {'car_lane': (311, 'SE', 4.85), 'car_kerb': (312, 'SW', 4.85), 'car_drive': (313, 'SE', 4.85),
          'car_suv': (314, 'SW', 5.1), 'car_burned': (315, 'SE', 4.85)}
W_CAR = 1.78


def glb_of(piece): return os.path.join(MODELS, 'cover_%s.glb' % piece)


def paint(bpy, P, tag, role, step):
    """the wreck's own paint, renamed to this car's and given its colour (the garage's way)"""
    for m in list(bpy.data.materials):
        base = m.name.split('.')[0]
        if base in ('paint_teal', 'paint_teal_low'):
            m.name = '%s_%s' % (base.replace('teal', 'car'), tag)
            c = P.lin(P.PAL[role]['ramp'][max(0, step - (1 if base.endswith('low') else 0))])
            m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = c
            m['palette_role'] = role; m['palette_step'] = step


def build(piece, bpy, P):
    wreck = os.path.join(MODELS, 'wreck.glb')
    if piece == 'car_lane':
        P.import_model(bpy, wreck, (0, 0, 0), (0, 0, 0)); paint(bpy, P, 'lane', 'clay_teal', 2)
        return
    if piece == 'car_kerb':
        P.import_model(bpy, wreck, (0, 0, 0.0), (math.radians(2.5), 0, 0), drop=('bonnet',)); paint(bpy, P, 'kerb', 'clay_bone', 3)
        return
    if piece == 'car_drive':
        P.import_model(bpy, wreck, (0, 0, 0), (0, 0, 0)); paint(bpy, P, 'drive', 'cloth_black', 1)
        white = P.mat(bpy, 'patrol_white', 'clay_bone', 4)
        for sy in (-1, 1):   # the doors' white panel, both sides
            P.box(bpy, 'door_white_%d' % sy, white, (1.9, 0.02, 0.42), (0.15, sy * (W_CAR / 2 + 0.005), 0.72))
        bar = P.mat(bpy, 'bar_dead', 'tape_grey', 1)
        P.box(bpy, 'lightbar', bar, (0.28, 1.2, 0.1), (-0.1, 0, 1.58), bevel=0.02)
        P.box(bpy, 'lens_r', P.mat(bpy, 'lens_red', 'blood', 2), (0.24, 0.5, 0.07), (-0.1, 0.3, 1.66))
        P.box(bpy, 'lens_b', P.mat(bpy, 'lens_blue', 'glass_eye', 1), (0.24, 0.5, 0.07), (-0.1, -0.3, 1.66))
        return
    if piece == 'car_suv':
        h = P.import_model(bpy, wreck, (0, 0, 0.12), (0, 0, 0)); h.scale = (1.05, 1.08, 1.18); paint(bpy, P, 'suv', 'clay_mustard', 2)
        body = [m for m in bpy.data.materials if m.name.startswith('paint_car_suv')][0]
        P.box(bpy, 'roof_tail', body, (1.7, 1.86, 0.55), (-1.25, 0, 1.38), bevel=0.04)   # the roof carried to the tail
        glass = bpy.data.materials.get('glass_gone') or P.mat(bpy, 'glass_suv', 'glass_eye', 0)
        for sy in (-1, 1): P.box(bpy, 'tail_window_%d' % sy, glass, (1.2, 0.02, 0.32), (-1.25, sy * 0.94, 1.42))
        return
    if piece == 'car_burned':
        P.import_model(bpy, wreck, (0, 0, -0.08), (0, math.radians(-1.5), 0), drop=('window', 'screen', 'tyre', 'bonnet', 'lamp'))
        paint(bpy, P, 'burned', 'cloth_black', 0)
        for m in bpy.data.materials:   # the fire took the trim and the paint's low half to the same scorched metal
            if m.name.split('.')[0] in ('trim',):
                m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = P.lin(P.PAL['clay_rust']['ramp'][0])
        char = P.mat(bpy, 'char_rust', 'clay_rust', 1)
        P.box(bpy, 'bonnet_up', char, (1.3, 1.6, 0.04), (1.75, 0, 1.35), (0, math.radians(-62), 0))   # the bonnet up
        for k, x in enumerate((0.55, -0.6)):   # two doors hanging open on the near side
            P.box(bpy, 'door_open_%d' % k, char, (1.0, 0.05, 0.85), (x + 0.55, -(W_CAR / 2 + 0.38), 0.78), (0, 0, math.radians(-38)))
        return
    raise KeyError(piece)


def model(piece):
    import bpy
    import bohemia_cook_model_props as P
    bpy.ops.wm.read_factory_settings(use_empty=True)
    build(piece, bpy, P)
    bpy.context.view_layer.update()
    d = P.dims(bpy)
    bpy.ops.export_scene.gltf(filepath=glb_of(piece), export_format='GLB', use_selection=False)
    print('  model', piece, d, '->', os.path.relpath(glb_of(piece), R), flush=True)


def rig(piece):
    import bohemia_cook_the_floor_not_final_10_20_26 as NF
    RIG = NF.RIG
    out = os.path.join(OUT, piece); os.makedirs(out, exist_ok=True)
    sys.argv = ['rig', glb_of(piece), out, '--ppm', repr(PPM), '--no-calibration', '--no-id-pass', '--seed', str(PIECES[piece][0]), '--real-length', str(PIECES[piece][2])]
    A = RIG.args()
    NF.LEDGER.clear(); NF.LEDGER.update(fires=[], seed=PIECES[piece][0] % 97, bid=piece)
    meta, stills, clips, portrait = RIG.render(A)
    pop, bins, ntiles = RIG.population(A['fam'])
    outs, box = RIG.post(list(stills), out, A, pop, shadow=A['shadow'])
    meta.update(model=os.path.relpath(glb_of(piece), R), ppm=A['ppm'], files=[os.path.relpath(o, R) for o in outs], crop_box_px=box, grime=NF.LEDGER.get('grime'))
    json.dump(meta, open(os.path.join(out, 'rig.json'), 'w'), indent=1, default=str)
    print('  rig', piece, 'box', box, flush=True)


def cut(piece, facing=None):
    """the body over its contact shadow, trimmed; laid into the old file's own canvas, its foot on the bottom centre (the kit's
    anchor), scaled down only if it would not fit"""
    from PIL import Image
    f = facing or PIECES[piece][1]
    body = Image.open(os.path.join(OUT, piece, 'rig_%s.png' % f)).convert('RGBA')
    shp = os.path.join(OUT, piece, 'shadow_%s.png' % f)
    layer = Image.open(shp).convert('RGBA') if os.path.exists(shp) else Image.new('RGBA', body.size)
    layer.alpha_composite(body)
    pic = layer.crop(layer.getbbox())
    J = json.load(open(os.path.join(KIT, 'kit_cover.json')))
    rec = J['pieces']['cover_' + piece]
    W, H = rec['size_px']
    k = min(1.0, (W - 2) / pic.width, (H - 1) / pic.height)
    if k < 1.0: pic = pic.resize((max(1, round(pic.width * k)), max(1, round(pic.height * k))), Image.LANCZOS)
    can = Image.new('RGBA', (W, H)); can.alpha_composite(pic, ((W - pic.width) // 2, H - pic.height))
    dst = os.path.join(KIT, rec['src'])
    can.save(dst, quality=88, method=6)
    rec['made'] = {'by': 'tools/bohemia_coordinator_the_cover_cars_3d.py', 'model': os.path.relpath(glb_of(piece), R), 'facing': f,
                   'scale': round(k, 3), 'ask_row': 1173, 'was': 'the 2-D pack sprite (9. Abandoned cars)'}
    json.dump(J, open(os.path.join(KIT, 'kit_cover.json'), 'w'), indent=1)
    print('  cut', piece, f, 'into', W, 'x', H, 'at', round(k, 3), flush=True)


def sub(cmd, piece):
    r = subprocess.run([VENV, os.path.abspath(__file__), cmd, piece], cwd=R, capture_output=True, text=True)
    lines = [l for l in (r.stdout + r.stderr).splitlines() if l.startswith('  ') or 'Error' in l or 'Traceback' in l]
    print('\n'.join(lines[-8:]), flush=True)


if __name__ == '__main__':
    a = sys.argv[1:]
    cmd, names = a[0], a[1:]
    if cmd == 'model': model(names[0])
    elif cmd == 'rig': rig(names[0])
    elif cmd == 'cut':
        for p in names or list(PIECES): cut(p)
    elif cmd == 'all':
        for p in names or list(PIECES):
            sub('model', p); sub('rig', p)
            try: cut(p)
            except Exception as e: print('  cut failed', p, e, flush=True)
    sys.stdout.flush(); os._exit(0)
