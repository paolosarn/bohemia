#!/usr/bin/env python3
"""THE DOG AT REST (CAMP FIVE, 12/4/26; rule 499(f), CAMP FOUR's NEXT (2): 'a lie and rest clip for the dog through the rig, so it
lifts its head and sleeps').

MEASURED: the dog by the camp's fire (slices/bohemia_camp_look.js __THE_DOG_BY_THE_FIRE__) is the fight's Shepherd laid in the middle
frame of its FALL clip: flat on its side, legs out, the pose the fight uses for a dog that was killed. By the fire it read as a dead dog.

NOW the same Shepherd (reference/models/bohemia/own_body/feral_dog_shepherd.glb, the model the fight's sheet was rendered from,
BEASTS 2) is posed lying the way a working dog lies at a fire, with the fight's own posing (tools/bohemia_combat_the_fight_poses.py:
its main(), its pose() and its keys, only its beast clips swapped for these two) and rendered by DIRECTION's master rig the way a beast
is rendered for the fight (tools/bohemia_factions_five_more_beasts.py render: the same changes in memory, the same samples):
  LIE   on its belly, chest down, forelegs out in front, hind legs folded under, HEAD UP (two keys: the head turns a little)
  REST  the same body, the HEAD DOWN on its forepaws, asleep (two keys: the tail's tip moves)
Nothing drawn in code (rule 108(a)). The sheet: slices/camp_dog/<look>_rest.webp, a row per facing (the fight's eight), four
columns (lie k0 k1, rest k0 k1), the fight's one-pixel rim and 64 colours, and slices/camp_dog/camp_dog.json beside it.

Run (each step its own; pose and preview and render need the bpy 4.2 venv, the rest plain python):
  <venv with bpy 4.2>/bin/python tools/bohemia_camp5_the_dog_at_rest.py pose
  <venv with bpy 4.2>/bin/python tools/bohemia_camp5_the_dog_at_rest.py preview <out_dir>     # side views of the keys, by eye
  <venv with bpy 4.2>/bin/python tools/bohemia_camp5_the_dog_at_rest.py render
  python3 tools/bohemia_camp5_the_dog_at_rest.py pack
"""
import json, os, sys, importlib.util

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL = 'reference/models/bohemia/own_body/feral_dog_shepherd.glb'
LOOK = 'beast_feral_dog_shepherd'
POSED = 'records/combat/rig/camp_dog_rest.glb'          # ignored by git (records/combat/rig/.gitignore)
RENDERS = 'records/target/combat/rig/camp_dog_rest'      # ignored by git (records/target/combat/rig/.gitignore)
OUT = 'slices/camp_dog'
CLIPS = [('Lie', 2), ('Rest', 2)]
AUDIT = 'records/target/beasts_own_body/feral_dog_shepherd_audit.json'   # the length the fight's own render was given (BEASTS 2's fmb(): long_m)
# ONE DOG, ONE BODY (DOGS ONE 12/15, ask row 1205): --dog <beast> rests ANOTHER dog the same way, from ITS own model (his war dog:
# --dog war_dog, the model every picture of his dog is rendered from); the pack keeps every dog's row in camp_dog.json
if '--dog' in sys.argv:
    _d = sys.argv[sys.argv.index('--dog') + 1]; del sys.argv[sys.argv.index('--dog'):sys.argv.index('--dog') + 2]
    MODEL = 'reference/models/bohemia/own_body/%s.glb' % _d; LOOK = 'beast_' + _d
    POSED = 'records/combat/rig/camp_dog_rest_%s.glb' % _d; RENDERS = 'records/target/combat/rig/camp_dog_rest_%s' % _d
    AUDIT = 'records/target/beasts_own_body/%s_audit.json' % _d


def load(name, path):
    spec = importlib.util.spec_from_file_location(name, os.path.join(ROOT, path)); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); return m


def rest_keys(lo, hi):
    """the two clips in the fight pose tool's own ops (a bone's turn about its head in the armature's axes, which are the world's for
    this model: X the dog's side, Y its length with the head toward -Y, Z up; 'WROOT' the whole animal). Model units (about 115 long)."""
    X = (1, 0, 0)
    h = hi[2] - lo[2]
    drop = 0.33 * h   # the chest on the ground: the elbows' height in the stand
    body = [('WROOT', (0, lo[1] + 0.3 * (hi[1] - lo[1]), 0), X, -4, (0, 0, -drop))]   # down to the chest, the rump settled a little lower
    legs = []
    for s in ('Right', 'Left'):
        up, fore, hand = 'b_%sUpperArm_%s' % (s, '06' if s == 'Right' else '09'), 'b_%sForeArm_%s' % (s, '07' if s == 'Right' else '010'), 'b_%sHand_%s' % (s, '08' if s == 'Right' else '011')
        thigh = 'b_%sLeg01_%s' % (s, '019' if s == 'Right' else '015'); shin = 'b_%sLeg02_%s' % (s, '020' if s == 'Right' else '016')
        hock = 'b_%sFoot01_%s' % (s, '021' if s == 'Right' else '017')
        legs += [(up, X, 20), (fore, X, -90), (hand, X, 10),                 # the elbow back under the shoulder, the forearm flat forward
                 (thigh, X, -40), (shin, X, 61), (hock, X, -90)]           # the thigh forward along the belly, the hock flat behind, the foot forward
    head_up = [('b_Neck_04', X, -8), ('b_Head_05', X, -6)]
    head_turn = [('b_Neck_04', (0, 0, 1), 12)]
    head_down = [('b_Neck_04', X, 38), ('b_Head_05', X, 22)]
    tail = [('b_Tail01_012', X, -62), ('b_Tail02_013', X, -28), ('b_Tail02_013', (0, 0, 1), 20), ('b_Tail03_014', (0, 0, 1), 25)]   # down behind him on the ground, curled to one side
    tail2 = tail + [('b_Tail03_014', (0, 0, 1), 16)]
    return dict(Lie=[body + legs + head_up + tail, body + legs + head_up + head_turn + tail],
                Rest=[body + legs + head_down + tail, body + legs + head_down + tail2])


def pose():
    FP = load('fight_poses', 'tools/bohemia_combat_the_fight_poses.py')
    FP.beast_keys = rest_keys   # the fight tool's beast clips, swapped for these two; its main(), its pose() and its export unchanged
    out = os.path.join(ROOT, POSED); os.makedirs(os.path.dirname(out), exist_ok=True)
    sys.argv = [sys.argv[0], os.path.join(ROOT, MODEL), out, '--beast']
    FP.main()


def preview(where):
    """side views (the dog's left, the camp's W facing mirrored) and a three-quarter of each key, a quick Cycles, for the pose by eye"""
    import bpy, mathutils, math
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=os.path.join(ROOT, POSED))
    sc = bpy.context.scene; arm = [o for o in sc.objects if o.type == 'ARMATURE'][0]; ad = arm.animation_data
    for o in list(sc.objects):
        if o.type == 'MESH' and o.name.startswith('Icosphere') and o.parent is None and len(o.data.vertices) == 42: bpy.data.objects.remove(o, do_unlink=True)
    cam_d = bpy.data.cameras.new('c'); cam_d.type = 'ORTHO'; cam_d.ortho_scale = 140; cam = bpy.data.objects.new('c', cam_d); sc.collection.objects.link(cam); sc.camera = cam
    sc.render.engine = 'CYCLES'; sc.cycles.samples = 4; sc.cycles.device = 'CPU'; sc.render.resolution_x = 280; sc.render.resolution_y = 200   # Workbench wants a GPU's EGL
    sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN')); sun.data.energy = 4; sun.rotation_euler = (math.radians(40), 0, math.radians(30)); sc.collection.objects.link(sun)
    sc.world = bpy.data.worlds.new('w'); sc.world.color = (0.5, 0.5, 0.5)
    os.makedirs(where, exist_ok=True)
    for t in ad.nla_tracks: t.mute = True
    views = {'side': ((160, 0, 30), (math.radians(90), 0, math.radians(90))), 'q': ((110, -110, 90), (math.radians(60), 0, math.radians(45)))}
    for name, k in CLIPS:
        act = bpy.data.actions.get(name) or [a for a in bpy.data.actions if a.name.startswith(name)][0]
        ad.action = act; f0, f1 = act.frame_range
        for j in range(k):
            fr = f0 + (f1 - f0) * (j + 0.5) / k; sc.frame_set(int(fr), subframe=fr - int(fr))
            for vn, (loc, rot) in views.items():
                cam.location = loc; cam.rotation_euler = rot
                sc.render.filepath = os.path.join(where, '%s_k%d_%s.png' % (name, j, vn)); bpy.ops.render.render(write_still=True)
    print('PREVIEW', where)


def render():
    """DIRECTION's master rig with the fight's two changes in memory, as tools/bohemia_factions_five_more_beasts.py renders a beast"""
    import subprocess
    FB = load('five_more', 'tools/bohemia_factions_five_more_beasts.py')
    src = open(os.path.join(ROOT, 'tools/bohemia_direction_master_rig.py')).read()
    a, b = 'lights.append(light_footprint(', "sc.render.engine = G['engine'];"
    assert src.count(a) == 1 and src.count(b) == 1, 'the master rig changed: re-read it before patching in memory'
    src = src.replace(a, 'False and lights.append(light_footprint(').replace(b, 'sc.render.use_persistent_data = True; ' + b)
    out = os.path.join(ROOT, RENDERS)
    real = json.load(open(os.path.join(ROOT, AUDIT)))['long_m']   # the same metres to the pixel as the fight's dog: one size in camp and fight
    argv = ['bohemia_direction_master_rig.py', os.path.join(ROOT, POSED), out, '--real-length', str(real), '--family', 'none',
            '--set', 'samples=%d' % FB.SAMPLES, '--no-calibration', '--no-id-pass', '--set', 'dent_m=0']
    for c, k in CLIPS: argv += ['--clip', '%s:%d' % (c, k)]
    code = ('import sys; sys.argv = %r; __file__ = %r\n' % (argv, os.path.join(ROOT, 'tools/bohemia_direction_master_rig.py'))) + src
    FB.run([sys.executable, '-c', code], os.path.join(out, 'rig.json'))
    print('RENDERED', os.path.relpath(out, ROOT))


def pack():
    """the camp's sheet, the fight's way (tools/bohemia_factions_five_more_beasts.py pack): a row per facing, the one-pixel rim, 64
    colours, lossless; the frame the same size as the fight's own Shepherd so the camp draws it at the fight's scale"""
    import numpy as np
    from PIL import Image
    WR = load('wears', 'tools/bohemia_combat_the_fight_wears_the_rig.py')
    d = os.path.join(ROOT, RENDERS); r = json.load(open(os.path.join(d, 'rig.json')))
    x0, y0, x1, y1 = r['crop_box_px']; w, h = x1 - x0 + 2, y1 - y0 + 2
    cols = [(c, k) for c, k in CLIPS for k in range(k)]
    sheet = Image.new('RGBA', (w * len(cols), h * len(WR.FIGHT_DIRS)), (0, 0, 0, 0))
    for row, f in enumerate(WR.FIGHT_DIRS):
        for col, (c, k) in enumerate(cols):
            a = np.pad(np.asarray(Image.open(os.path.join(d, 'rig_%s_%s_k%02d.png' % (c, f, k))).convert('RGBA')).copy(), ((1, 1), (1, 1), (0, 0)))
            op = a[..., 3] > 0; near = np.zeros_like(op)
            near[1:, :] |= op[:-1, :]; near[:-1, :] |= op[1:, :]; near[:, 1:] |= op[:, :-1]; near[:, :-1] |= op[:, 1:]
            a[near & ~op] = WR.RIM
            sheet.paste(Image.fromarray(a, 'RGBA'), (col * w, row * h))
    a = np.asarray(sheet)
    q = np.asarray(Image.fromarray(a[..., :3]).quantize(WR.SHEET_COLOURS, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).convert('RGB')).copy()
    sheet = Image.fromarray(np.dstack([q, a[..., 3]]), 'RGBA')
    os.makedirs(os.path.join(ROOT, OUT), exist_ok=True)
    file = LOOK + '_rest.webp'
    sheet.save(os.path.join(ROOT, OUT, file), 'WEBP', lossless=True, quality=100, method=6)
    clips, i = {}, 0
    for c, k in CLIPS: clips[c.lower()] = list(range(i, i + k)); i += k
    was = json.load(open(os.path.join(ROOT, OUT, 'camp_dog.json'))) if os.path.exists(os.path.join(ROOT, OUT, 'camp_dog.json')) else {}
    meta = {'_about': "CAMP FIVE 12/4 (rule 499(f)): the guard dog at rest by the camp's fire, the fight's own Shepherd posed lying (head up) and asleep (head down) and rendered by DIRECTION's master rig; tools/bohemia_camp5_the_dog_at_rest.py",
            'dirs': list(WR.FIGHT_DIRS),
            'looks': {LOOK: dict(file=file, w=w, h=h, foot=[r['ground_px'][0] + 1, r['ground_px'][1] + 1], clips=clips, rig=os.path.relpath(os.path.join(d, 'rig.json'), ROOT),
                                 model=MODEL, by='tools/bohemia_camp5_the_dog_at_rest.py')}}
    for k, v in (was.get('looks') or {}).items(): meta['looks'].setdefault(k, v)   # every other dog's rest kept (DOGS ONE 12/15)
    json.dump(meta, open(os.path.join(ROOT, OUT, 'camp_dog.json'), 'w'), indent=1)
    print('PACKED', file, sheet.size, os.path.getsize(os.path.join(ROOT, OUT, file)))


if __name__ == '__main__':
    step = sys.argv[1] if len(sys.argv) > 1 else ''
    if step == 'pose': pose()
    elif step == 'preview': preview(sys.argv[2])
    elif step == 'render': render()
    elif step == 'pack': pack()
    else: print(__doc__)
