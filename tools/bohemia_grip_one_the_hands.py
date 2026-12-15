#!/usr/bin/env python3
"""BOHEMIA -- GRIP ONE (12/15/26, ask row 1225; VAMILY rule 149 TWO HANDS and rule 177 WHAT YOU EQUIP IS WHAT YOU SEE IN THE
FIGHT; Paolo 12/15: 'and just like all the weapons arent connected to hands and stuff and the two handed weapons m not seeing two
handed animations man its atrocious'). THE HANDS, READ OFF THE RIG.

Every man the fight draws is the rig's man (reference/models/khronos/CesiumMan.glb's skeleton, CHARACTER's and PORTRAIT's bodies
on it), posed by COMBAT's tool (tools/bohemia_combat_the_fight_poses.py) and ANIMATION's (tools/bohemia_animation_what_a_man_holds.py
and tools/bohemia_animation_melee_in_hand.py: one skeleton, one list of keys for every look) and rendered by DIRECTION's master rig
(an orthographic camera tilted 45 degrees, facing north, never turned; 57 px a metre; the height stretched by 1/cos(tilt); the man
turned on a turntable, 45 degrees a facing). So where his two hands are on every drawn key, in every facing, is a fact of the rig,
not of a picture: this tool poses the rig's man with every clip the fight draws (the tools' own pose steps, imported and run) and
reads his wrists and fists through the master rig's own camera, in the fight sheet's pixels from the ground point under him (the
turntable's root, where a look's cell 'foot' is), for a 1.72 m man (a look of another height scales by height_m / 1.72).

    <venv>/bin/python tools/bohemia_grip_one_the_hands.py pose <outdir>      the rig's man with every clip (COMBAT's, then ANIMATION's)
    <venv>/bin/python tools/bohemia_grip_one_the_hands.py hands <posed.glb>  -> slices/rig_hold/grip_hands.json

THE TABLE (slices/rig_hold/grip_hands.json): clips[<clip>][key][fight dir] = [rx, ry, lx, ly, rd, ld]: the right fist and the left
fist (the wrist a hand's breadth along the forearm, where the props tools put a grip: fist = wrist + forearm * 0.055) in art pixels
from the ground point, x right and y down on the glass; rd and ld how far toward the glass each fist is (pixels, + nearer), so a
checker knows which hand his body hides. The fight dirs are the sheet's rows: S, SE, E, NE, N, NW, W, SW.

REUSE CHECK: the skeleton is the rig's man's; every key is COMBAT's and ANIMATION's pose step, imported and run, never copied; the
camera's numbers are the master rig's (tilt, ppm, the stretch, the turntable), read from its own constants; nothing is drawn.
REFERENCE CHECK (the 9/4 standing duty): nothing is drawn here; the compare law falls on the pictures the table measures.
"""
import json, math, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'slices/rig_hold/grip_hands.json')
FACINGS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']          # the master rig's turntable order
FIGHT_DIRS = ['S', 'SE', 'E', 'NE', 'N', 'NW', 'W', 'SW']       # the fight sheet's rows
TILT, PPM, HEIGHT = 45.0, 57.0, 1.72                            # the master rig's camera, its ruler (98 px = 1.72 m)
FIST = 0.055                                                    # the props tools' grip: a hand's breadth on from the wrist
BONES = dict(RU='Skeleton_arm_joint_R', RF='Skeleton_arm_joint_R__2_', RH='Skeleton_arm_joint_R__3_',
             LU='Skeleton_arm_joint_L__4_', LF='Skeleton_arm_joint_L__3_', LH='Skeleton_arm_joint_L__2_')
sys.path.insert(0, os.path.join(ROOT, 'tools'))


def pose(outdir):
    """COMBAT's fight clips, then ANIMATION's held and melee keys, on the rig's man"""
    import subprocess
    os.makedirs(outdir, exist_ok=True)
    p1, p2 = os.path.join(outdir, 'grip_p1.glb'), os.path.join(outdir, 'grip_p2.glb')
    subprocess.check_call([sys.executable, os.path.join(ROOT, 'tools/bohemia_combat_the_fight_poses.py'),
                           os.path.join(ROOT, 'reference/models/khronos/CesiumMan.glb'), p1])
    subprocess.check_call([sys.executable, os.path.join(ROOT, 'tools/bohemia_animation_melee_in_hand.py'), 'pose', p1, p2])
    print('POSED', p2)


def hands(glb):
    import bpy, mathutils
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    bpy.ops.import_scene.gltf(filepath=os.path.abspath(glb))
    for o in list(sc.objects):
        if o.type == 'MESH' and o.name.startswith('Icosphere') and o.parent is None and len(o.data.vertices) == 42:
            bpy.data.objects.remove(o, do_unlink=True)
    objs = [o for o in sc.objects if o.type == 'MESH']
    arm = [o for o in sc.objects if o.type == 'ARMATURE'][0]
    ad = arm.animation_data or arm.animation_data_create()
    for t in ad.nla_tracks: t.mute = True
    acts = {}
    for a in bpy.data.actions:
        nm = a.name.split('_Armature')[0]
        acts.setdefault(nm, a)
    # the still and the box: the Stand, as COMBAT's render reads them (its still frame, the ground centre under the mesh)
    ad.action = acts['Stand']; f0, f1 = acts['Stand'].frame_range
    sc.frame_set(int(f0)); bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()
    lo = mathutils.Vector((1e9, 1e9, 1e9)); hi = -lo
    for o in objs:
        e = o.evaluated_get(dg); me = e.to_mesh()
        for v in me.vertices:
            w = e.matrix_world @ v.co
            lo = mathutils.Vector(map(min, lo, w)); hi = mathutils.Vector(map(max, hi, w))
        e.to_mesh_clear()
    k = HEIGHT / (hi.z - lo.z); zs = 1.0 / math.cos(math.radians(TILT))
    centre = mathutils.Vector(((lo.x + hi.x) / 2, (lo.y + hi.y) / 2, lo.z))
    t = math.radians(TILT); up = mathutils.Vector((0, math.cos(t), math.sin(t))); toward = mathutils.Vector((0, -math.sin(t), math.cos(t)))
    PB = arm.pose.bones

    def proj(p, fi):
        q = p - centre; q = mathutils.Vector((q.x * k, q.y * k, q.z * k * zs))
        q = mathutils.Matrix.Rotation(math.radians(180 - 45 * fi), 3, 'Z') @ q
        return q.x * PPM, -q.dot(up) * PPM, q.dot(toward) * PPM

    def at(b): return arm.matrix_world @ PB[BONES[b]].head

    clips = {}
    for nm, act in sorted(acts.items()):
        ad.action = act; a0, a1 = act.frame_range
        n = 6 if nm.startswith('Anim_0') else max(1, int(round((a1 - a0) / 2)))
        if nm == 'Stand': frames = [a0]
        else: frames = [a0 + (a1 - a0) * (i + 0.5) / n for i in range(n)]
        rows = []
        for fr in frames:
            sc.frame_set(int(math.floor(fr)), subframe=fr - math.floor(fr)); bpy.context.view_layer.update()
            rw, re, lw, le = at('RH'), at('RF'), at('LH'), at('LF')
            rf = rw + (rw - re).normalized() * FIST; lf = lw + (lw - le).normalized() * FIST
            row = [None] * 8
            for fi, fname in enumerate(FACINGS):
                R = proj(rf, fi); Lh = proj(lf, fi)
                row[FIGHT_DIRS.index(fname)] = [round(R[0], 1), round(R[1], 1), round(Lh[0], 1), round(Lh[1], 1), round(R[2], 1), round(Lh[2], 1)]
            rows.append(row)
        clips['walk' if nm.startswith('Anim_0') else nm] = rows
    # WHICH HAND HOLDS IT on each key (the props tools' own holds, read from their source; the guns tool's way for the gun clips):
    # 'R' the right fist alone, 'RL' both hands on it (the right the rear hand), 'L' the left fist (the bow, the shield's forearm)
    S = json.load(open(os.path.join(ROOT, 'records/target/animation/BOHEMIA_MELEE_AND_SHIELD.json')))
    BOTH = ('two', 'two_up', 'two_wind', 'lean', 'lean_half'); LEFT = ('bow_low', 'bow_up', 'bow_aim')
    grips = {c: ['RL' if h in BOTH else 'L' if h in LEFT else 'R' for h in hs] for c, hs in S['hold'].items() if isinstance(hs, list)}
    for c, hs in S['shield_hold'].items():
        if isinstance(hs, list): grips.setdefault(c, ['R'] * len(hs))
    GUN_BOTH = ('Carry', 'CarryWalk', 'Aim', 'CoverLong', 'CoverLongAim', 'LReload', 'CoverLReload')   # the guns tool: the long gun in both hands
    for c in GUN_BOTH: grips[c] = ['RL'] * len(clips.get(c, [1]))
    out = dict(lane='GRIP ONE', row='ask row 1225', rule='149, 177',
               what='the right and the left fist of the rig\'s man on every key the fight draws, in every facing: [rx, ry, lx, ly, rd, ld] in art pixels from the ground point (a look\'s cell foot), x right, y down, d toward the glass; for a 1.72 m man (scale by height_m / 1.72)',
               source='tools/bohemia_grip_one_the_hands.py: COMBAT\'s and ANIMATION\'s pose steps on reference/models/khronos/CesiumMan.glb, read through DIRECTION\'s master rig camera',
               camera=dict(tilt=TILT, ppm=PPM, height_m=HEIGHT, stretch=round(zs, 4), fist_m=FIST), dirs=FIGHT_DIRS, clips=clips, grips=grips)
    json.dump(out, open(OUT, 'w'), separators=(',', ':'))
    print('HANDS', OUT, len(clips), 'clips', sorted(clips))


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    if cmd == 'pose': pose(sys.argv[2])
    elif cmd == 'hands': hands(sys.argv[2])
    else: print(__doc__)
