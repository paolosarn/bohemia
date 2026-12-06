#!/usr/bin/env python3
"""BOHEMIA -- BOSSES [what a kill does] (11/3/26, rule 338, ask line 346). Paolo 11/3: 'we still don't know what killing them does,
like wtf, and the map effects where their shit is... I don't like the map icons after I kill a boss too, like wtf.'

The moment a boss falls, the power he hands over flies into the phone AS A THING: THE POT's copper stock pot, THE TAP's pipe wrench,
THE FILTER's water filter. This tool makes the three things the way every icon in the game is made since 11/2: a small model in
real metres put through DIRECTION's master rig (one sun, one wear pass, one snap toward his prop family), cut down 3x with a real
filter and one dark pixel round the silhouette.

REUSE CHECK (REUSE-FIRST): DIRECTION's icon tool (tools/bohemia_direction_every_icon_through_the_rig_11_2_26.py) is imported and
never edited: its model(), rig() and cutimg() run here with this file's builder and this file's folders put in their place; the
props modeller's helpers (bohemia_cook_model_props: mat, box, cyl, rod, dims) and COOK's lathe (bohemia_cook_the_icons_through_the_rig).
REFERENCE CHECK (the 9/4 duty): real things at real sizes. A 20-quart restaurant stock pot is about 30 cm across and 28 cm tall with
two riveted loop handles and a flat lid with a knob; an 18-inch cast iron pipe wrench is 46 cm long with a hook jaw, a knurled nut
and a red-painted I-beam handle (the classic Ridgid colour); a whole-house water filter housing is a 12 cm canister about 32 cm tall
under a grey cap with an in and an out port. The twins are the rig's own props on the map (slices/boss_places/fire, main_after,
clean: the same sun) and the three places he took them from. No reference game.
TASTE CHECK: a thing is what its name says; each silhouette reads alone at 44 points.

  /tmp/v/bin/python tools/bohemia_bosses_what_they_hand_you_11_3_26.py [pot wrench filter]   model + rig + cut
  python3 tools/bohemia_bosses_what_they_hand_you_11_3_26.py cut [...]                       the cut only

SHIPS: slices/boss_places/hand_<verb>.png (96 x 96; the card shows it at 56 points, the flight at 44, the phone's button at 18).
"""
import os, sys, json, math, subprocess
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'tools'))
import bohemia_direction_every_icon_through_the_rig_11_2_26 as D

OUT = os.path.join(R, 'records/target/bosses_hand_rig')
THINGS = {'pot': 'cook', 'wrench': 'open', 'filter': 'purify',
          'fuel': 'burn', 'map': 'survey', 'hook': 'climb',   # the thing -> the verb it is (BOSSES 4 11/3: THE BURN's, THE SURVEYOR's, THE CLIMB's)
          'picks': 'pick', 'charge': 'blow', 'pipegun': 'weld',   # BOSSES 11/11: THE LOCKSMITH's, THE CHARGE's, THE MACHINIST's
          'mallet': 'press', 'forceps': 'fix', 'spyglass': 'look',   # BOSSES 11/14: THE PLATE's, THE TOOTH's, THE LENS's
          'razor': 'fade', 'needles': 'mark', 'dog': 'track',   # BOSSES 11/17: THE BARBER's, THE INK's, THE DOGS'
          'medbag': 'treat', 'tarp': 'catch', 'crucible': 'smelt',   # BOSSES 11/18: THE WARD's, THE CISTERN's, THE SMITH's
          'midbag': 'deliver',   # BOSSES 11/21: THE MIDWIFE's
          'seedbag': 'sow',   # BOSSES 11/29: THE SOIL's
          'drawer': 'seed',   # BOSSES TWO 12/4: THE SEED's
          'starter': 'culture',   # BOSSES THREE 12/5: THE VAT's
          'thermometer': 'chill'}   # BOSSES FOUR 12/6: THE COLD's


def ship_of(n):
    return os.path.join(R, 'slices/boss_places', 'hand_' + THINGS[n] + '.png'), (96, 96)


def build(n, bpy, P, IC):
    M = lambda nm, role, step: P.mat(bpy, nm, role, step)
    if n == 'pot':                     # THE POT's copper stock pot, the lid on, soot round the foot
        copper, soot, steel, dark = M('copper', 'clay_rust', 3), M('soot', 'rubber', 1), M('steel', 'tape_grey', 2), M('dark', 'rubber', 2)
        r, h = 0.15, 0.27
        IC.lathe(bpy, 'pot', copper, [(0, 0.0), (r * 0.93, 0.0), (r, 0.012), (r, h - 0.01), (r * 1.03, h - 0.004), (r * 1.03, h), (r * 0.97, h), (0, h - 0.004)], n=28)
        IC.lathe(bpy, 'soot', soot, [(r * 1.003, 0.004), (r * 1.006, 0.004), (r * 1.006, 0.07), (r * 1.003, 0.07)], n=28)
        IC.lathe(bpy, 'band', copper, [(r * 1.004, 0.18), (r * 1.012, 0.18), (r * 1.012, 0.2), (r * 1.004, 0.2)], n=28)
        IC.lathe(bpy, 'lid', steel, [(0, h + 0.03), (0.03, h + 0.028), (0.11, h + 0.016), (r * 1.02, h + 0.002), (r * 1.0, h), (0, h)], n=28)
        IC.lathe(bpy, 'knob', dark, [(0, h + 0.028), (0.016, h + 0.028), (0.02, h + 0.04), (0.02, h + 0.052), (0, h + 0.056)], n=16)
        for s in (-1, 1):              # two riveted loop handles
            bpy.ops.mesh.primitive_torus_add(major_segments=20, minor_segments=8, major_radius=0.034, minor_radius=0.008,
                                             location=(s * (r + 0.026), 0, h - 0.05), rotation=(math.radians(90), 0, 0))
            o = bpy.context.active_object; o.name = 'handle'; o.data.materials.append(steel)
            for p in o.data.polygons: p.use_smooth = True
    elif n == 'wrench':                # THE TAP's 18-inch pipe wrench, standing on its jaw, leaning
        iron, red, steel = M('iron', 'tape_grey', 1), M('red', 'blood', 1), M('steel', 'tape_grey', 3)
        P.box(bpy, 'handle', red, (0.034, 0.022, 0.3), (0, 0, 0.17), bevel=0.006)          # the red I-beam
        P.box(bpy, 'end', iron, (0.04, 0.026, 0.022), (0, 0, 0.02), bevel=0.004)
        P.box(bpy, 'head', iron, (0.05, 0.03, 0.06), (0.004, 0, 0.345), bevel=0.005)        # the frame the heel jaw is cast on
        P.box(bpy, 'heel', steel, (0.06, 0.03, 0.022), (0.04, 0, 0.37), bevel=0.003)        # the lower jaw, teeth up
        P.box(bpy, 'shank', iron, (0.018, 0.024, 0.11), (-0.012, 0, 0.42), bevel=0.003)     # the hook jaw's shank, through the nut
        P.box(bpy, 'hook', steel, (0.07, 0.03, 0.026), (0.02, 0, 0.462), bevel=0.003)       # the upper jaw, teeth down
        P.cyl(bpy, 'nut', iron, 0.021, 0.03, (-0.012, 0, 0.405), verts=16)                  # the knurled nut on the shank
        for i in range(3):
            P.cyl(bpy, 'knurl', steel, 0.0225, 0.004, (-0.012, 0, 0.395 + i * 0.01), verts=16)
        for o in bpy.context.scene.objects: o.rotation_euler[1] += math.radians(-16)
    elif n == 'filter':                # THE FILTER's whole-house water filter: the clear-blue housing, the grey cap, in and out
        body, grey, white, dark = M('body', 'clay_teal', 4), M('grey', 'tape_grey', 2), M('white', 'clay_bone', 4), M('dark', 'rubber', 2)
        r, h = 0.06, 0.32
        IC.lathe(bpy, 'housing', body, [(0, 0.0), (r * 0.8, 0.0), (r * 0.97, 0.01), (r, 0.03), (r, h - 0.06), (r * 1.06, h - 0.05), (0, h - 0.05)], n=24)
        IC.lathe(bpy, 'cartridge', white, [(r * 1.002, 0.06), (r * 1.004, 0.06), (r * 1.004, h - 0.09), (r * 1.002, h - 0.09)], n=24)
        for i in range(4):
            IC.lathe(bpy, 'rib', grey, [(r * 1.004, 0.08 + i * 0.045), (r * 1.01, 0.08 + i * 0.045), (r * 1.01, 0.085 + i * 0.045), (r * 1.004, 0.085 + i * 0.045)], n=24)
        P.box(bpy, 'cap', grey, (0.17, 0.12, 0.05), (0, 0, h - 0.025), bevel=0.01)
        for s in (-1, 1):              # the in and the out
            P.cyl(bpy, 'port', grey, 0.017, 0.05, (s * 0.1, 0, h - 0.025), rot=(0, math.radians(90), 0), verts=14)
            P.cyl(bpy, 'hose', dark, 0.014, 0.05, (s * 0.14, 0, h - 0.025), rot=(0, math.radians(90), 0), verts=14)
        P.cyl(bpy, 'valve', dark, 0.012, 0.02, (0, 0, h + 0.008), verts=12)
    elif n == 'fuel':                  # BOSSES 4: THE BURN's 20-litre steel jerrycan, fuel red, its three handles and its spout cap
        red, dark, steel = M('red', 'blood', 1), M('dark', 'rubber', 2), M('steel', 'tape_grey', 2)
        P.box(bpy, 'can', red, (0.165, 0.34, 0.47), (0, 0, 0.235), bevel=0.012)
        for s in (-1, 1):              # the pressed X on each face
            for a in (-1, 1):
                P.box(bpy, 'x', dark, (0.006, 0.36, 0.035), (s * 0.085, 0, 0.23), rot=(math.radians(a * 34), 0, 0), bevel=0.002)
        for y in (-0.07, 0.0, 0.07):   # the three handles
            P.box(bpy, 'handle', red, (0.03, 0.022, 0.05), (0, y, 0.49), bevel=0.004)
        P.box(bpy, 'grip', red, (0.03, 0.18, 0.02), (0, 0, 0.515), bevel=0.004)
        P.cyl(bpy, 'spout', steel, 0.022, 0.05, (0, 0.13, 0.49), verts=14)
        P.cyl(bpy, 'cap', dark, 0.024, 0.02, (0, 0.13, 0.52), verts=14)
    elif n == 'map':                   # BOSSES 4: THE SURVEYOR's map, the county sheet folded in three, standing open, its roads and a red route
        paper, ink, red, tube = M('paper', 'clay_bone', 3), M('ink', 'rubber', 2), M('red', 'blood', 1), M('tube', 'rubber', 1)
        for i, (x, a) in enumerate(((-0.13, 18), (0.0, -18), (0.13, 18))):   # three panels, zig-zag, like a map opened in a hand
            P.box(bpy, 'panel', paper, (0.135, 0.004, 0.34), (x, 0.0, 0.2), rot=(0, 0, math.radians(a)), bevel=0.0)
            for z in (0.1, 0.19, 0.27):
                P.box(bpy, 'road', ink, (0.13, 0.006, 0.006), (x, -0.003, z), rot=(0, 0, math.radians(a)))
            P.box(bpy, 'street', ink, (0.005, 0.006, 0.3), (x + 0.03, -0.003, 0.2), rot=(0, 0, math.radians(a)))
        P.box(bpy, 'route', red, (0.2, 0.007, 0.012), (0.0, -0.006, 0.15), rot=(0, 0, math.radians(-18)))
        P.box(bpy, 'route2', red, (0.012, 0.007, 0.12), (0.07, -0.006, 0.21), rot=(0, 0, math.radians(-18)))
        P.cyl(bpy, 'tube', tube, 0.035, 0.36, (0.24, 0.07, 0.18), verts=16)
    elif n == 'hook':                  # BOSSES 4: THE CLIMB's crane hook, safety yellow, its eye, its latch, a short chain
        yel, dark, steel = M('yel', 'clay_mustard', 3), M('dark', 'rubber', 2), M('steel', 'tape_grey', 2)
        bpy.ops.mesh.primitive_torus_add(major_segments=24, minor_segments=10, major_radius=0.05, minor_radius=0.016, location=(0, 0, 0.36), rotation=(math.radians(90), 0, 0))
        o = bpy.context.active_object; o.name = 'eye'; o.data.materials.append(yel)
        P.box(bpy, 'shank', yel, (0.05, 0.035, 0.11), (0, 0, 0.27), bevel=0.01)
        pts = []
        for k in range(15):            # the J: round from the shank's foot and up to its point
            a = math.radians(-20 + 220 * k / 14); pts.append((0.075 - 0.075 * math.cos(a) - 0.075, 0, 0.13 - 0.075 * math.sin(a)))
        for a_, b_ in zip(pts, pts[1:]): P.rod(bpy, 'j', yel, a_, b_, 0.026, verts=12)
        P.rod(bpy, 'latch', steel, (-0.0, 0, 0.21), (pts[-1][0], 0, pts[-1][2] + 0.01), 0.006, verts=6)
        for i in range(3):             # the chain over it
            bpy.ops.mesh.primitive_torus_add(major_segments=16, minor_segments=8, major_radius=0.03, minor_radius=0.008, location=(0, 0, 0.44 + i * 0.05),
                                             rotation=(math.radians(90), 0, math.radians(90 * (i % 2))))
            o = bpy.context.active_object; o.name = 'link'; o.data.materials.append(dark); o.scale = (1, 1.6, 1)
    elif n == 'picks':                 # BOSSES 11/11: THE LOCKSMITH's picks: a brass padlock hung open, its shackle up, a tension wrench
        brass, steel, dark = M('brass', 'clay_mustard', 2), M('steel', 'tape_grey', 3), M('dark', 'rubber', 2)   # and two hook picks in its keyway, a key ring
        P.box(bpy, 'body', brass, (0.2, 0.08, 0.17), (0, 0, 0.12), bevel=0.02)                 # a 50 mm laminated padlock at four times (it reads at 44 points)
        for z in (0.06, 0.1, 0.14, 0.18): P.box(bpy, 'lam', dark, (0.204, 0.084, 0.004), (0, 0, z))
        P.cyl(bpy, 'keyway', dark, 0.018, 0.01, (0, -0.042, 0.1), rot=(math.radians(90), 0, 0), verts=12)
        pts = [(-0.06, 0, 0.2), (-0.06, 0, 0.32), (-0.03, 0, 0.37), (0.03, 0, 0.37), (0.06, 0, 0.32), (0.06, 0, 0.26)]   # the shackle, popped
        for a_, b_ in zip(pts, pts[1:]): P.rod(bpy, 'shackle', steel, a_, b_, 0.016, verts=10)
        P.rod(bpy, 'wrench', steel, (0.0, -0.05, 0.08), (0.0, -0.05, -0.01), 0.005, verts=6)     # the tension wrench, its foot in the keyway
        P.rod(bpy, 'wrench2', steel, (0.0, -0.05, -0.01), (0.09, -0.05, -0.01), 0.005, verts=6)
        for k, (x, z) in enumerate(((-0.004, 0.1), (0.006, 0.106))):                           # two hook picks, their handles out to the left
            P.rod(bpy, 'pick', steel, (x, -0.05, z), (-0.2, -0.06, z + 0.03 + 0.03 * k), 0.004, verts=6)
            P.box(bpy, 'grip', dark, (0.06, 0.012, 0.016), (-0.21, -0.06, z + 0.034 + 0.03 * k), bevel=0.003)
        bpy.ops.mesh.primitive_torus_add(major_segments=22, minor_segments=8, major_radius=0.06, minor_radius=0.006, location=(0.14, 0.02, 0.36), rotation=(math.radians(90), 0, math.radians(20)))
        o = bpy.context.active_object; o.name = 'ring'; o.data.materials.append(steel)
        for i in range(3): P.box(bpy, 'key', brass, (0.018, 0.006, 0.08), (0.13 + i * 0.025, 0.02, 0.28), rot=(0, math.radians(-12 + 12 * i), 0), bevel=0.002)
    elif n == 'charge':                # BOSSES 11/11: THE CHARGE's charge: three sticks taped together, the blasting cap in the middle one,
        tan, tape, red, dark = M('tan', 'clay_bone', 2), M('tape', 'tape_grey', 2), M('red', 'blood', 1), M('dark', 'rubber', 2)   # its wire to a clacker
        for x in (-0.045, 0.0, 0.045): P.cyl(bpy, 'stick', tan, 0.024, 0.22, (x, 0, 0.13), verts=14)   # three 32 mm sticks, 20 cm long at real size
        for z in (0.07, 0.19): P.box(bpy, 'band', tape, (0.146, 0.054, 0.028), (0, 0, z), bevel=0.012)   # the tape, wrapped tight round the three
        P.cyl(bpy, 'cap', dark, 0.006, 0.05, (0, 0, 0.26), verts=8)
        pts = [(0, 0, 0.28), (0.02, 0, 0.34), (0.1, 0, 0.36), (0.17, 0, 0.3), (0.2, 0, 0.18)]   # the leg wire, red, to the clacker
        for a_, b_ in zip(pts, pts[1:]): P.rod(bpy, 'wire', red, a_, b_, 0.006, verts=6)
        P.box(bpy, 'clacker', dark, (0.08, 0.05, 0.12), (0.2, 0, 0.1), bevel=0.01)              # the hand detonator, its red trigger
        P.box(bpy, 'trigger', red, (0.03, 0.054, 0.04), (0.2, 0, 0.17), bevel=0.006)
    elif n == 'pipegun':               # BOSSES 11/11: THE MACHINIST's pipe gun: a steel water pipe for a barrel, an end cap breech, a wood grip
        steel, dark, wood, brass = M('steel', 'tape_grey', 2), M('dark', 'rubber', 2), M('wood', 'clay_rust', 2), M('brass', 'clay_mustard', 2)   # bolted on with a hose clamp, a nail for a striker
        P.cyl(bpy, 'barrel', steel, 0.021, 0.42, (0.03, 0, 0.24), rot=(0, math.radians(90), 0), verts=16)
        P.cyl(bpy, 'muzzle', dark, 0.013, 0.01, (0.245, 0, 0.24), rot=(0, math.radians(90), 0), verts=12)
        P.cyl(bpy, 'cap', steel, 0.03, 0.06, (-0.2, 0, 0.24), rot=(0, math.radians(90), 0), verts=6)   # the hex end cap, the breech
        P.box(bpy, 'grip', wood, (0.06, 0.035, 0.16), (-0.17, 0, 0.14), rot=(0, math.radians(-14), 0), bevel=0.01)
        P.cyl(bpy, 'clamp', dark, 0.026, 0.02, (-0.1, 0, 0.24), rot=(0, math.radians(90), 0), verts=16)
        P.box(bpy, 'trigger', dark, (0.012, 0.012, 0.05), (-0.13, 0, 0.19), bevel=0.002)
        P.rod(bpy, 'nail', steel, (-0.27, 0, 0.26), (-0.23, 0, 0.245), 0.004, verts=6)           # the striker, a nail on a band of inner tube
        P.cyl(bpy, 'shell', brass, 0.016, 0.05, (-0.02, 0.06, 0.03), verts=12)                  # one shell lying by it
    elif n == 'mallet':                # BOSSES 11/14: THE PLATE's mallet standing on its head, a pressed plate leaning on it
        wood, steel, plate = M('wood', 'clay_rust', 2), M('steel', 'tape_grey', 2), M('plate', 'tape_grey', 3)
        P.cyl(bpy, 'head', steel, 0.07, 0.22, (0, 0, 0.07), rot=(0, math.radians(90), 0), verts=16)
        P.cyl(bpy, 'handle', wood, 0.018, 0.42, (0, 0, 0.35), verts=10)
        P.box(bpy, 'plate', plate, (0.2, 0.012, 0.24), (0.16, 0.06, 0.12), rot=(math.radians(-14), 0, 0), bevel=0.004)
        for (x, z) in ((0.08, 0.03), (0.24, 0.03), (0.08, 0.21), (0.24, 0.21)): P.cyl(bpy, 'rivet', steel, 0.008, 0.01, (x, 0.05, z), rot=(math.radians(90), 0, 0), verts=8)
    elif n == 'forceps':               # BOSSES 11/14: THE TOOTH's extraction forceps, open, a pulled tooth in their beak
        steel, tooth = M('steel', 'tape_grey', 3), M('tooth', 'clay_bone', 4)
        for s_ in (-1, 1):
            P.rod(bpy, 'arm', steel, (s_ * 0.06, 0, 0.02), (s_ * 0.012, 0, 0.26), 0.008, verts=8)
            P.rod(bpy, 'beak', steel, (s_ * 0.012, 0, 0.26), (s_ * 0.02, 0, 0.34), 0.007, verts=8)
        P.cyl(bpy, 'hinge', steel, 0.016, 0.012, (0, 0, 0.255), rot=(math.radians(90), 0, 0), verts=12)
        P.box(bpy, 'tooth', tooth, (0.03, 0.026, 0.04), (0, 0, 0.36), bevel=0.008)
        P.box(bpy, 'root', tooth, (0.012, 0.02, 0.03), (0.0, 0, 0.39), bevel=0.004)
    elif n == 'spyglass':              # BOSSES 11/14: THE LENS's spyglass, three draws pulled out, its glass bright
        brass, dark, glass = M('brass', 'clay_mustard', 2), M('dark', 'rubber', 2), M('glass', 'clay_teal', 4)
        for i, (r_, x0, L_) in enumerate(((0.034, -0.16, 0.16), (0.028, 0.0, 0.14), (0.022, 0.13, 0.12))):
            P.cyl(bpy, 'draw', dark if i == 0 else brass, r_, L_, (x0, 0, 0.12 + 0.03 * i), rot=(0, math.radians(80), 0), verts=16)
        P.cyl(bpy, 'glass', glass, 0.031, 0.006, (-0.245, 0, 0.105), rot=(0, math.radians(80), 0), verts=16)
    elif n == 'razor':                 # BOSSES 11/17: THE BARBER's straight razor, open, leaning on his white bleach jug
        steel, scales, jug, cap, red = M('steel', 'tape_grey', 3), M('scales', 'rubber', 2), M('jug', 'clay_bone', 4), M('cap', 'clay_teal', 2), M('red', 'blood', 1)
        P.box(bpy, 'jug', jug, (0.11, 0.07, 0.2), (0.04, 0, 0.1), bevel=0.014)
        P.cyl(bpy, 'cap', cap, 0.018, 0.03, (0.07, 0, 0.215), verts=12)
        P.box(bpy, 'label', red, (0.112, 0.072, 0.04), (0.04, 0, 0.1), bevel=0.002)
        P.box(bpy, 'scales', scales, (0.13, 0.012, 0.018), (-0.08, 0.05, 0.1), rot=(0, math.radians(-62), 0), bevel=0.004)
        P.box(bpy, 'blade', steel, (0.09, 0.004, 0.026), (-0.06, 0.05, 0.2), rot=(0, math.radians(-118), 0), bevel=0.001)
        P.cyl(bpy, 'pivot', steel, 0.007, 0.016, (-0.05, 0.05, 0.155), rot=(math.radians(90), 0, 0), verts=8)
    elif n == 'needles':               # BOSSES 11/17: THE INK's coil machine, its two coils, the grip and the needle, a pot of ink by it
        steel, dark, copper, ink = M('steel', 'tape_grey', 3), M('dark', 'rubber', 2), M('copper', 'clay_rust', 3), M('ink', 'rubber', 1)
        P.box(bpy, 'frame', steel, (0.09, 0.02, 0.07), (0.0, 0, 0.17), bevel=0.006)
        for x in (-0.025, 0.02): P.cyl(bpy, 'coil', copper, 0.018, 0.06, (x, 0, 0.11), verts=12)
        P.rod(bpy, 'grip', dark, (0.06, 0, 0.2), (0.07, 0, 0.02), 0.012, verts=10)
        P.rod(bpy, 'needle', steel, (0.07, 0, 0.02), (0.072, 0, -0.01), 0.002, verts=6)
        P.cyl(bpy, 'pot', ink, 0.035, 0.05, (-0.12, 0, 0.025), verts=14)
        P.cyl(bpy, 'potlip', steel, 0.036, 0.006, (-0.12, 0, 0.052), verts=14)
    elif n == 'dog':                   # BOSSES 11/17: THE DOGS' dog, standing low and deep-chested, head out, its collar and a short chain
        fur, dark, chain, eye = M('fur', 'clay_rust', 2), M('dark', 'rubber', 2), M('chain', 'tape_grey', 2), M('eye', 'rubber', 1)
        P.box(bpy, 'body', fur, (0.30, 0.12, 0.13), (0.0, 0, 0.17), bevel=0.045)
        P.box(bpy, 'chest', fur, (0.11, 0.12, 0.17), (0.12, 0, 0.17), bevel=0.045)
        P.rod(bpy, 'neck', fur, (0.15, 0, 0.21), (0.21, 0, 0.27), 0.042, verts=10)
        P.box(bpy, 'head', fur, (0.09, 0.085, 0.075), (0.235, 0, 0.29), bevel=0.028)
        P.box(bpy, 'snout', dark, (0.1, 0.05, 0.045), (0.31, 0, 0.27), bevel=0.014)
        for s_ in (-1, 1):
            P.box(bpy, 'ear', dark, (0.03, 0.02, 0.055), (0.215, s_ * 0.03, 0.345), rot=(0, math.radians(-25), 0), bevel=0.006)
            P.cyl(bpy, 'eye', eye, 0.008, 0.004, (0.265, s_ * 0.04, 0.3), rot=(math.radians(90), 0, 0), verts=8)
            for x in (-0.11, 0.12): P.rod(bpy, 'leg', fur, (x, s_ * 0.045, 0.12), (x + 0.012, s_ * 0.045, 0.0), 0.022, verts=8)
        P.rod(bpy, 'tail', fur, (-0.15, 0, 0.2), (-0.24, 0, 0.27), 0.014, verts=8)
        P.cyl(bpy, 'collar', dark, 0.048, 0.02, (0.19, 0, 0.245), rot=(0, math.radians(-45), 0), verts=14)
        P.rod(bpy, 'chain', chain, (0.19, 0.0, 0.225), (0.18, 0.0, 0.09), 0.005, verts=6)
    elif n == 'medbag':                # BOSSES 11/18: THE WARD's bag, a red trauma bag open, a roll of gauze and a syringe on its lid
        red, dark, gauze, steel, blood = M('red', 'blood', 1), M('dark', 'rubber', 2), M('gauze', 'clay_bone', 4), M('steel', 'tape_grey', 3), M('blood2', 'rubber', 1)
        P.box(bpy, 'bag', red, (0.26, 0.14, 0.12), (0, 0, 0.06), bevel=0.025)
        P.box(bpy, 'zip', dark, (0.262, 0.012, 0.012), (0, -0.065, 0.11), bevel=0.003)
        P.box(bpy, 'crossh', gauze, (0.08, 0.142, 0.022), (0, 0, 0.122), bevel=0.003)
        P.box(bpy, 'crossv', gauze, (0.022, 0.142, 0.08), (0, 0, 0.122), bevel=0.003)
        P.cyl(bpy, 'roll', gauze, 0.035, 0.05, (0.17, 0.0, 0.035), rot=(math.radians(90), 0, 0), verts=16)
        P.box(bpy, 'tail', gauze, (0.09, 0.05, 0.004), (0.22, 0.0, 0.002), bevel=0.001)
        P.box(bpy, 'stain', blood, (0.03, 0.05, 0.005), (0.25, 0.0, 0.003), bevel=0.001)
        P.rod(bpy, 'barrel', steel, (-0.08, 0.02, 0.135), (0.02, 0.02, 0.135), 0.008, verts=10)
        P.rod(bpy, 'needle', steel, (0.02, 0.02, 0.135), (0.06, 0.02, 0.135), 0.0015, verts=6)
    elif n == 'tarp':                  # BOSSES 11/18: THE CISTERN's catch, a blue tarp pulled into a funnel over a blue barrel
        blue, dkblue, pole = M('blue', 'clay_teal', 2), M('dkblue', 'clay_teal', 1), M('pole', 'clay_rust', 2)
        P.cyl(bpy, 'barrel', dkblue, 0.09, 0.2, (0, 0, 0.1), verts=18)
        for z in (0.06, 0.14): P.cyl(bpy, 'rib', blue, 0.092, 0.012, (0, 0, z), verts=18)
        IC.lathe(bpy, 'funnel', blue, [(0.015, 0.205), (0.05, 0.215), (0.14, 0.27), (0.19, 0.3), (0.192, 0.305), (0.14, 0.278), (0.05, 0.222), (0.015, 0.21)], n=4)
        for s_ in (-1, 1):
            for t_ in (-1, 1): P.rod(bpy, 'pole', pole, (s_ * 0.13, t_ * 0.13, 0.0), (s_ * 0.13, t_ * 0.13, 0.3), 0.007, verts=6)
    elif n == 'crucible':              # BOSSES 11/18: THE SMITH's fire, a crucible in its tongs over the coals, an ingot cooling by it
        iron, dark, ember, lead = M('iron', 'tape_grey', 1), M('dark', 'rubber', 2), M('ember', 'clay_rust', 3), M('lead', 'tape_grey', 3)
        P.cyl(bpy, 'coals', dark, 0.12, 0.04, (0, 0, 0.02), verts=16)
        for (x, y) in ((0.04, 0.02), (-0.05, -0.03), (0.0, -0.06), (-0.02, 0.06)): P.box(bpy, 'ember', ember, (0.03, 0.03, 0.02), (x, y, 0.045), bevel=0.006)
        IC.lathe(bpy, 'crucible', iron, [(0, 0.05), (0.04, 0.05), (0.06, 0.08), (0.065, 0.16), (0.06, 0.165), (0.055, 0.1), (0, 0.095)], n=18)
        P.cyl(bpy, 'melt', ember, 0.056, 0.005, (0, 0, 0.155), verts=16)
        P.rod(bpy, 'tong1', dark, (0.06, 0.0, 0.13), (0.24, 0.02, 0.2), 0.006, verts=6)
        P.rod(bpy, 'tong2', dark, (0.06, 0.0, 0.11), (0.24, -0.02, 0.18), 0.006, verts=6)
        P.box(bpy, 'ingot', lead, (0.09, 0.04, 0.025), (0.16, -0.1, 0.0125), bevel=0.006)
    elif n == 'midbag':                # BOSSES 11/21: THE MIDWIFE's bag, an old doctor's bag of brown leather open at its mouth, a towel out of it
        leather, dark, brass, towel = M('leather', 'clay_rust', 2), M('dark', 'rubber', 2), M('brass', 'clay_rust', 4), M('towel', 'clay_bone', 4)
        P.box(bpy, 'bag', leather, (0.30, 0.15, 0.16), (0, 0, 0.08), bevel=0.04)
        P.box(bpy, 'mouth', dark, (0.28, 0.06, 0.02), (0, 0, 0.165), bevel=0.006)
        for x in (-0.13, 0.13): P.box(bpy, 'clasp', brass, (0.02, 0.155, 0.02), (x, 0, 0.165), bevel=0.004)
        P.rod(bpy, 'handle1', dark, (-0.06, 0, 0.17), (-0.02, 0, 0.24), 0.008, verts=8)
        P.rod(bpy, 'handle2', dark, (0.06, 0, 0.17), (0.02, 0, 0.24), 0.008, verts=8)
        P.rod(bpy, 'handle3', dark, (-0.02, 0, 0.24), (0.02, 0, 0.24), 0.008, verts=8)
        P.box(bpy, 'towel', towel, (0.10, 0.12, 0.05), (0.08, 0.0, 0.19), bevel=0.02)
    elif n == 'seedbag':               # BOSSES 11/29: THE SOIL's seed, a burlap sack open at its mouth, seed showing, a hand trowel by it
        burlap, dark, seed, steel, wood = M('burlap', 'clay_bone', 2), M('dark', 'rubber', 2), M('seed', 'clay_rust', 4), M('steel', 'tape_grey', 3), M('wood', 'clay_rust', 2)
        IC.lathe(bpy, 'sack', burlap, [(0, 0.0), (0.10, 0.0), (0.12, 0.03), (0.125, 0.14), (0.11, 0.2), (0.115, 0.23), (0.09, 0.235), (0, 0.22)], n=20)
        P.cyl(bpy, 'seed', seed, 0.09, 0.01, (0, 0, 0.225), verts=18)
        P.cyl(bpy, 'tie', dark, 0.118, 0.012, (0, 0, 0.195), verts=20)
        P.box(bpy, 'blade', steel, (0.05, 0.11, 0.008), (0.18, -0.06, 0.004), bevel=0.003)
        P.rod(bpy, 'grip', wood, (0.18, 0.0, 0.008), (0.19, 0.09, 0.03), 0.012, verts=8)
    elif n == 'drawer':                # BOSSES TWO 12/4: THE SEED's, a card-catalogue drawer out of the library, packed with seed envelopes
        oak, oak_dk, brass, paper, ink = M('oak', 'clay_rust', 3), M('oak_dk', 'clay_rust', 2), M('brass', 'clay_rust', 4), M('paper', 'clay_bone', 4), M('ink', 'rubber', 2)
        L_, W_, H_ = 0.34, 0.13, 0.10
        P.box(bpy, 'floor', oak_dk, (L_, W_, 0.012), (0, 0, 0.006), bevel=0.002)
        for y in (-W_ / 2 + 0.006, W_ / 2 - 0.006): P.box(bpy, 'side', oak, (L_, 0.012, H_), (0, y, H_ / 2), bevel=0.002)
        P.box(bpy, 'back', oak, (0.012, W_, H_ * 0.8), (-L_ / 2 + 0.006, 0, H_ * 0.4), bevel=0.002)
        P.box(bpy, 'front', oak, (0.016, W_ + 0.012, H_ + 0.012), (L_ / 2, 0, H_ / 2 + 0.004), bevel=0.003)
        P.box(bpy, 'label', brass, (0.004, 0.05, 0.026), (L_ / 2 + 0.01, 0, H_ * 0.72), bevel=0.001)
        P.box(bpy, 'card', paper, (0.002, 0.04, 0.018), (L_ / 2 + 0.012, 0, H_ * 0.72), bevel=0.0)
        P.cyl(bpy, 'pull', brass, 0.012, 0.012, (L_ / 2 + 0.014, 0, H_ * 0.38), verts=14)
        for i in range(9):             # the seed envelopes on end, their tops ragged, one pulled up
            x = -L_ / 2 + 0.03 + i * 0.033; up = 0.05 if i == 5 else 0.012 * (i % 3)
            P.box(bpy, 'env', paper, (0.006, W_ - 0.03, 0.10 + up), (x, 0, 0.012 + (0.10 + up) / 2), bevel=0.001)
        P.box(bpy, 'writing', ink, (0.007, 0.05, 0.008), (-L_ / 2 + 0.03 + 5 * 0.033, 0, 0.012 + 0.135), bevel=0.0)
    elif n == 'starter':               # BOSSES THREE 12/5: THE VAT's starter, a 1 L glass media bottle two-thirds full of pale flesh culture,
                                       # a steel screw cap, a strip of masking tape round it with the batch written on it
        culture, glass, cap, tape, ink = M('culture', 'skin_light', 2), M('glass', 'tape_grey', 4), M('cap', 'chrome', 1), M('tape', 'tape_masking', 3), M('ink', 'rubber', 2)
        r, h = 0.085, 0.24
        IC.lathe(bpy, 'culture', culture, [(0, 0.0), (r * 0.95, 0.0), (r, 0.01), (r, h * 0.62), (0, h * 0.62)], n=28)
        IC.lathe(bpy, 'glass', glass, [(0, h * 0.62), (r, h * 0.62), (r, h * 0.80), (r * 0.62, h * 0.93), (r * 0.42, h * 0.97), (r * 0.42, h), (0, h)], n=28)
        IC.lathe(bpy, 'cap', cap, [(0, h), (r * 0.47, h), (r * 0.47, h + 0.05), (r * 0.44, h + 0.056), (0, h + 0.056)], n=24)
        IC.lathe(bpy, 'tape', tape, [(r * 1.004, h * 0.30), (r * 1.012, h * 0.30), (r * 1.012, h * 0.44), (r * 1.004, h * 0.44)], n=28)
        P.box(bpy, 'writing', ink, (0.002, 0.07, 0.012), (r * 1.014, 0, h * 0.37), bevel=0.0)
    elif n == 'thermometer':           # BOSSES FOUR 12/6: THE COLD's, a cold room's dial thermometer: a steel case, a white face with a
                                       # blue band where the cold is, a black needle in it, a long steel probe down out of its foot
        case, face, band, needle, probe = M('case', 'chrome', 1), M('face', 'clay_bone', 4), M('band', 'clay_teal', 3), M('needle', 'rubber', 2), M('probe', 'tape_grey', 3)
        r = 0.11
        P.cyl(bpy, 'case', case, r, 0.05, (0, 0, 0.25), rot=(math.radians(90), 0, 0), verts=28)
        P.cyl(bpy, 'face', face, r * 0.86, 0.006, (0, -0.026, 0.25), rot=(math.radians(90), 0, 0), verts=28)
        P.box(bpy, 'band', band, (r * 0.75, 0.004, 0.05), (-0.02, -0.03, 0.29), bevel=0.0)
        P.box(bpy, 'needle', needle, (0.008, 0.004, r * 0.7), (-0.03, -0.033, 0.27), rot=(0, math.radians(-35), 0), bevel=0.0)
        P.cyl(bpy, 'hub', needle, 0.012, 0.01, (0, -0.032, 0.25), rot=(math.radians(90), 0, 0), verts=12)
        P.cyl(bpy, 'probe', probe, 0.008, 0.16, (0, 0, 0.08), verts=12)
    else:
        raise KeyError(n)


D.OUT = OUT
D.FACE['wrench'] = 'S'   # a flat tool reads side-on (DIRECTION's flat signs' way)
D.FACE['map'] = 'S'; D.FACE['hook'] = 'S'
D.FACE['picks'] = 'S'; D.FACE['pipegun'] = 'S'
D.FACE['forceps'] = 'S'; D.FACE['spyglass'] = 'S'   # BOSSES 11/14
D.FACE['razor'] = 'S'; D.FACE['needles'] = 'S'; D.FACE['dog'] = 'S'   # BOSSES 11/17
D.FACE['medbag'] = 'S'; D.FACE['tarp'] = 'S'; D.FACE['crucible'] = 'S'   # BOSSES 11/18
D.FACE['midbag'] = 'S'; D.FACE['thermometer'] = 'S'   # BOSSES 11/21; BOSSES FOUR 12/6   # BOSSES 11/11: flat things side-on
D.VENV = os.environ.get('BOHEMIA_BPY') or D.VENV
D.ship_of = ship_of
D.build = build


def cut(n):
    dst, (W, H) = ship_of(n)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    D.cutimg(n, W, H).save(dst, optimize=True)
    print('  cut', n, dst, flush=True)


if __name__ == '__main__':
    a = sys.argv[1:]
    cmd = a[0] if a and a[0] in ('model', 'rig', 'cut') else 'all'
    want = [x for x in a if x not in ('model', 'rig', 'cut')] or list(THINGS)
    if cmd == 'model': D.model(want[0])
    elif cmd == 'rig': D.rig(want[0])
    elif cmd == 'cut': [cut(n) for n in want]
    else:
        for n in want:
            for step in ('model', 'rig'):
                r = subprocess.run([D.VENV, os.path.abspath(__file__), step, n], cwd=R, capture_output=True, text=True)
                print('\n'.join(l for l in (r.stdout + r.stderr).splitlines() if l.startswith('  ') or 'Error' in l or 'Traceback' in l)[-900:], flush=True)
            try: cut(n)
            except Exception as e: print('  cut failed', n, e, flush=True)
    sys.stdout.flush(); os._exit(0)
