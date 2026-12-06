#!/usr/bin/env python3
"""BOHEMIA -- BOSSES [the cold's own body] (12/6/26, BOSSES FOUR; rules 337, 482, 495(b), 499(h), 510).

THE COLD (the ladder's #23, records/BOHEMIA_THE_BOSS_LADDER_v7_8_7_26.md: the last compressor) modelled FIRST, before any word of him
ships (rule 337), through THE VAT's pipe (tools/bohemia_bosses_the_vat_body_12_5_26.py: BOSSES 4's tool imported and never edited, his
weapon on his hand's bone, his pieces made with the one kit, tools/bohemia_bosses_piece_kit.py). No new garment: every piece of cloth is
already in the wardrobe and the hats door.

  THE COLD     the man who keeps the cold. A lean, long man, the last engineer of a cold-storage warehouse who kept its compressor
               running when the grid went: a CHARCOAL WATCH CAP over a RAZOR SKULL, a SLATE COCOON COAT (a freezer coat, worn long)
               over a BONE TURTLENECK, COAL COLUMN trousers, STACKED SOLE BOOTS (the freezer floor's), SOOT GLOVES; THE ICE PICK in his
               fist (between Battle Brothers' Pickaxe and its Military Pick: a long square steel spike off an ice-harvest pick, a
               taped ash handle) and A RING OF PADLOCK KEYS on his belt (every cold room is his).
               Runway: slate over bone, a cocoon's volume over a column (Rick Owens), on a man who works in minus twenty.
               Analog horror: no colour on him at all; the cold is the colour: slate, bone, steel.

Run (BOHEMIA_BPY = a python3.11 venv with bpy 4.2, pillow, numpy, scipy):
    python3 tools/bohemia_bosses_the_cold_body_12_6_26.py roll
    BOHEMIA_BPY=<venv>/bin/python python3 tools/bohemia_bosses_the_cold_body_12_6_26.py look cold_0     the eight stills only
    BOHEMIA_BPY=<venv>/bin/python python3 tools/bohemia_bosses_the_cold_body_12_6_26.py batch 1         the street and fight passes
    python3 tools/bohemia_bosses_the_cold_body_12_6_26.py pack | purple | cards

REFERENCE CHECK (the 9/4 standing duty): the twins are THE VAT and THE SMITH at the same cell (boss_vat_0, boss_smith_0); the real
things are an ice-harvest pick (a 25 to 35 cm square steel spike on a 40 cm wooden handle), a ring of brass padlock keys on a steel
ring, a cold-store engineer's padded freezer coat and insulated boots, a knit watch cap. No reference game (Battle Brothers is the source
of how he fights, its Pickaxe and Military Pick, never of how he looks).
REUSE CHECK (REUSE-FIRST): THE VAT's body tool's way, BOSSES 4's tool and through it BOSSES', CHARACTER's tool, kit, barber, hats door
and wardrobe; DIRECTION's rig, COMBAT's poses, RUN TWO's render and faces; the one piece kit. Nothing added to the wardrobe.
"""
import json, math, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
import bohemia_bosses_four_to_six_11_3_26 as F
import bohemia_bosses_piece_kit as KIT

TE, BT = F.TE, F.BT
ME = os.path.abspath(__file__)

BOSSES = {
    'Cold': dict(
        what="THE COLD: the man who keeps the cold; a charcoal watch cap over a razor skull, a slate cocoon coat over a bone turtleneck, coal column trousers, stacked sole boots, soot gloves, the ice pick, a ring of padlock keys",
        stand_in='Trades', cell='faction_trades',
        dials=[dict(height=0.55, belly=0.05, shoulders=0.20, hips=0.05)],
        look=dict(shirt=dict(colour=(212, 206, 194), sleeve='long'), coat=None,
                  trousers=dict(colour=(38, 38, 40), wide=0.010), shoes=dict(colour=(36, 34, 34), kind='boot', top=0.24), belt=None),
        tops=['BONE TURTLENECK'], coats=['SLATE COCOON COAT'], legs=['COAL COLUMN'], feet=['STACKED SOLE BOOT'],
        kit=[['SOOT GLOVES']], hats=['HAT CHARCOAL WATCH CAP'], eyewear=[None],
        pieces=['cold_pick', 'cold_keys'], cuts=['RAZOR SKULL', 'HOME CLIPPERS', 'FRENCH CROP']),
}
ORDER = ['Cold']
POOL = {'Cold': 'cold'}
NAMES = {'cold': 'THE COLD'}
MINE = tuple(p for t in ORDER for p in BOSSES[t]['pieces'])
CUT = {'Cold': 'RAZOR SKULL'}

STEEL, STEEL_DK, EDGE = (132, 136, 140), (88, 92, 96), (204, 210, 216)
ASH, TAPE, BRASS, RING = (150, 128, 96), (40, 40, 42), (164, 132, 66), (110, 112, 114)


def boss_pieces(names, X):
    if not names: return []
    K = KIT.kit(X)
    V, bmesh = K.V, K.bmesh
    made = []
    for nm in names:
        if nm == 'cold_pick':
            # THE ICE PICK (ARMORY's 'The Ice Pick', between BB's Pickaxe and Military Pick): a taped ash handle through his fist, a
            # long square steel spike off its head at a right angle, its point bright
            hb, fc, ax, wd, th = K.hand(True)
            bm = bmesh.new(); K.cyl(bm, fc - wd * 0.10, fc + wd * 0.26, 0.0150, 0.0140, seg=10)
            g = K.solid('cold_handle', bm, ASH, hb, 0)
            K.paint(g, 'cold_handle_tape', TAPE, lambda q, nn: (q - fc).dot(wd) < 0.05)
            made.append(g)
            nrm = wd.cross(th).normalized()
            head = fc + wd * 0.25
            bm = bmesh.new(); K.box(bm, head, wd * 0.028, th * 0.030, nrm * 0.030)                                  # the head's collar
            made.append(K.solid('cold_collar', bm, STEEL_DK, hb, 0))
            bm = bmesh.new(); K.box(bm, head - th * 0.150, wd * 0.012, th * 0.150, nrm * 0.012)                       # the spike
            g = K.solid('cold_spike', bm, STEEL, hb, 0)
            K.paint(g, 'cold_spike_point', EDGE, lambda q, nn: (q - head).dot(th) < -0.24)
            made.append(g)
        elif nm == 'cold_keys':
            # A RING OF PADLOCK KEYS on his belt at his right hip: a steel ring, eight brass keys hanging off it
            top = K.hip(-0.175, 0.930) + V((0.014, 0.0, 0.0))
            bm = bmesh.new(); K.cyl(bm, top + V((0, -0.004, -0.030)), top + V((0, 0.004, -0.030)), 0.032, seg=14)
            made.append(K.solid('cold_ring', bm, RING, 'Skeleton_torso_joint_1', 0))
            bm = bmesh.new()
            for i in range(8):
                a = -0.9 + i * 0.26
                p = top + V((0.006, math.sin(a) * 0.030, -0.062 - abs(math.cos(a)) * 0.010))
                K.box(bm, p, V((0.002, 0, 0)), V((0, 0.006, 0)), V((0, 0, 0.022)))
            made.append(K.solid('cold_keys', bm, BRASS, 'Skeleton_torso_joint_1', 0))
    return [m for m in made if m is not None]


# ---- this file's man, put in BOSSES 4's globals (its functions read them at call time; its file is never edited) -------------
F.BOSSES = BOSSES; F.ORDER = ORDER; F.POOL = POOL; F.NAMES = NAMES; F.MINE = MINE; F.CUT = CUT
F.HATS_MINE = ()
F.ROLL = os.path.join(ROOT, 'records/character/BOHEMIA_THE_BOSS_COLD_ROLL.json')
F.STAMP = 'bosses-cold-12-6'
F.ME = ME
F.boss_pieces = boss_pieces
F.garments = lambda: None
F.CARDS = os.path.join(ROOT, 'records/target/bosses_the_cold')
F.PAINT = {'cold': ('icehouse', 'coldbox', 'hand_chill.png', 'HIS THERMOMETER')}
F.HELD = {'cold': 'THE ICE PICK'}
STRIP = 'faces_bosses.webp'
NOTE = 'BOSSES FOUR 12/6 adds THE COLD (tools/bohemia_bosses_the_cold_body_12_6_26.py)'


def roll():
    """BOSSES 4's roll, then a grey stubble (the barber's own step) under the cap on a razor skull"""
    F.roll()
    R = json.load(open(F.ROLL))
    for P in R: P['facial_hair'] = 'STUBBLE'; P['beard'] = 'stubble'
    json.dump(R, open(F.ROLL, 'w'), indent=1)


def pack():
    """the one boss pack (tools/bohemia_bosses_piece_kit.py strip_pack): his face on the bosses' strip after THE VAT"""
    KIT.strip_pack(F, TE, 'THE COLD', 'tools/bohemia_bosses_the_cold_body_12_6_26.py', NOTE,
                   "BOSSES FOUR [the cold's own body] 12/6: his own pieces on his model (tools/bohemia_bosses_the_cold_body_12_6_26.py)")

if __name__ == '__main__':
    F.patch()
    a = [x for x in sys.argv[1:] if x != '--keep']
    cmd = a[0] if a else 'roll'
    if cmd == 'roll': roll()
    elif cmd == 'build-one': TE.build_one(a[1])
    elif cmd == 'look':
        for pid in a[1:]:
            g = os.path.join(ROOT, 'records/character/rig/barber_%s.glb' % TE.tag_of(pid))
            if os.path.exists(g) and '--keep' not in sys.argv: os.remove(g)
            TE.look(pid)
    elif cmd == 'batch': F.batch(int(a[1]) if len(a) > 1 else 1)
    elif cmd == 'worker': TE.worker(int(a[1]), int(a[2]))
    elif cmd == 'pack': pack()
    elif cmd == 'purple': F.purple()
    elif cmd == 'cards': F.cards()
