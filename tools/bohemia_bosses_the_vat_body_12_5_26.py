#!/usr/bin/env python3
"""BOHEMIA -- BOSSES [the vat's own body] (12/5/26, BOSSES THREE; rules 337, 482, 495(b), 499(h), 510).

THE VAT (the ladder's #22, records/BOHEMIA_THE_BOSS_LADDER_v7_8_7_26.md: the surviving bioreactors) modelled FIRST, before any word of
him ships (rule 337), through the same pipe as THE SEED (tools/bohemia_bosses_the_seed_body_12_4_26.py: BOSSES 4's tool imported and
never edited, his weapon on his hand's bone, his pieces made with the one kit, tools/bohemia_bosses_piece_kit.py). No new hat, no new
garment: every piece of cloth is already in the wardrobe.

  THE VAT      the man who feeds the vats. A thick-necked heavy man, the last butcher on the Strip who kept the food plant's
               fermenters running when the meat ran out: a black FRENCH CROP, a BONE COCOON COAT (the plant's white
               coat, worn long) over a STORM TURTLENECK, COAL COLUMN trousers, COAL MID BOOTS, SOOT GLOVES (black rubber), a black full
               beard; THE LAST CLEAVER in his fist (BB's Military Cleaver crossed with the Butcher's: a tall square
               blade off the last real meat counter, a black handle with brass rivets), A STARTER JAR in his other hand (a glass jar
               of pale culture under a steel lid), and A RACK OF SAMPLE VIALS on his belt.
               Runway: white over black, the cocoon's drape over a column trouser (Rick Owens), on a man who works a wet floor.
               Analog horror: the only colour on him is the culture, a dull flesh pink in glass; everything else is white, black, steel.
               TRIED AND THROWN OUT on the first stills: BONE STACK BOOTS and a grey beard on a fair skin under the bone coat read as one
               pale egg (head, coat and boots one colour), and the culture at skin's pink read as a hand; the boots and beard go black,
               the culture goes a deeper rose behind clear glass, the cleaver's blade a size up (a short blade was lost in his fist).
               SECOND STILLS: the SALT SKULL takes no hair colour (salt is its colour), so the shaved head stayed a pale egg over the
               white coat; a black FRENCH CROP gives him THE SMITH's dark cap, the read that holds at the fight's size.

Run (BOHEMIA_BPY = a python3.11 venv with bpy 4.2, pillow, numpy, scipy):
    python3 tools/bohemia_bosses_the_vat_body_12_5_26.py roll
    BOHEMIA_BPY=<venv>/bin/python python3 tools/bohemia_bosses_the_vat_body_12_5_26.py look vat_0     the eight stills only
    BOHEMIA_BPY=<venv>/bin/python python3 tools/bohemia_bosses_the_vat_body_12_5_26.py batch 1         the street and fight passes
    python3 tools/bohemia_bosses_the_vat_body_12_5_26.py pack | purple | cards

REFERENCE CHECK (the 9/4 standing duty): the twins are THE SEED and THE SMITH at the same cell (boss_seed_0, boss_smith_0); the real
things are a butcher's cleaver (a 20 cm square blade, about 9 cm deep, a riveted handle), a lab culture jar (a 1 L glass media bottle,
about 14 cm, a screw lid), a tube rack of sample vials, a food plant's white coat and white rubber boots, black nitrile gloves. No
reference game (Battle Brothers is the source of how he fights, its Military Cleaver and the city states' men, never of how he looks).
REUSE CHECK (REUSE-FIRST): THE SEED's body tool's way, BOSSES 4's tool and through it BOSSES', CHARACTER's tool, kit, barber, hats door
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
    'Vat': dict(
        what="THE VAT: the man who feeds the vats; a black french crop, a bone cocoon coat over a storm turtleneck, coal column trousers, coal mid boots, soot gloves, a black beard, the last cleaver, a starter jar of pale culture, a rack of sample vials",
        stand_in='Trades', cell='faction_trades',
        dials=[dict(height=0.25, belly=0.55, shoulders=0.35, hips=0.15)],
        look=dict(shirt=dict(colour=(66, 68, 72), sleeve='long'), coat=None,
                  trousers=dict(colour=(38, 38, 40), wide=0.010), shoes=dict(colour=(40, 38, 36), kind='boot', top=0.24), belt=None),
        tops=['STORM TURTLENECK'], coats=['BONE COCOON COAT'], legs=['COAL COLUMN'], feet=['COAL MID BOOT'],
        kit=[['SOOT GLOVES']], hats=[None], eyewear=[None],
        pieces=['vat_cleaver', 'vat_jar', 'vat_vials'], cuts=['FRENCH CROP', 'HOME CLIPPERS', 'RAZOR SKULL']),
}
ORDER = ['Vat']
POOL = {'Vat': 'vat'}
NAMES = {'vat': 'THE VAT'}
MINE = tuple(p for t in ORDER for p in BOSSES[t]['pieces'])
CUT = {'Vat': 'FRENCH CROP'}

STEEL, STEEL_DK, EDGE = (132, 136, 140), (88, 92, 96), (196, 200, 204)
HANDLE, BRASS = (34, 30, 28), (164, 132, 66)
GLASS, CULTURE, CULTURE_DK, LID = (200, 212, 216), (198, 112, 118), (150, 80, 86), (150, 152, 154)


def boss_pieces(names, X):
    if not names: return []
    K = KIT.kit(X)
    V, bmesh = K.V, K.bmesh
    made = []
    for nm in names:
        if nm == 'vat_cleaver':
            # THE LAST CLEAVER (ARMORY's 'The Last Cleaver', between BB's Butcher's Cleaver and Military Cleaver): the black riveted
            # handle through his fist, the tall square blade out of it, its spine on the thumb's side and its edge bright under
            hb, fc, ax, wd, th = K.hand(True)
            bm = bmesh.new(); K.cyl(bm, fc - wd * 0.06, fc + wd * 0.075, 0.0140, 0.0130, seg=10)
            made.append(K.solid('vat_handle', bm, HANDLE, hb, 0))
            bm = bmesh.new()
            for k in (-0.03, 0.03): K.cyl(bm, fc + wd * k - th * 0.016, fc + wd * k + th * 0.016, 0.004, seg=8)
            made.append(K.solid('vat_rivets', bm, BRASS, hb, 0))
            nrm = wd.cross(th).normalized()
            bm = bmesh.new()
            c = fc + wd * 0.195 - th * 0.036
            K.box(bm, c, wd * 0.120, th * 0.056, nrm * 0.0032)                                                     # the square blade
            g = K.solid('vat_blade', bm, STEEL, hb, 0)
            K.paint(g, 'vat_blade_edge', EDGE, lambda q, nn: (q - c).dot(th) < -0.044)
            K.paint(g, 'vat_blade_patina', STEEL_DK, lambda q, nn: (q - c).dot(th) > 0.040 or K.noise(q, 3.3) > 0.86)
            made.append(g)
        elif nm == 'vat_jar':
            # A STARTER JAR in his left hand, held by its body at his hip: glass, a steel screw lid, the pale culture inside
            hb, fc, ax, wd, th = K.hand(False)
            c = fc - ax * 0.055
            bm = bmesh.new(); K.cyl(bm, c - th * 0.085, c + th * 0.070, 0.056, seg=14)
            g = K.solid('vat_jar', bm, CULTURE, hb, 0)
            K.paint(g, 'vat_jar_glass', GLASS, lambda q, nn: (q - c).dot(th) > 0.045)
            K.paint(g, 'vat_jar_culture_dk', CULTURE_DK, lambda q, nn: (q - c).dot(th) < -0.060)
            made.append(g)
            bm = bmesh.new(); K.cyl(bm, c + th * 0.070, c + th * 0.094, 0.048, seg=14)
            made.append(K.solid('vat_jar_lid', bm, LID, hb, 0))
        elif nm == 'vat_vials':
            # A RACK OF SAMPLE VIALS on his belt at his left hip: a small steel rack, five glass vials with pale culture in them
            top = K.hip(0.175, 0.930) + V((0.014, 0.0, 0.0))
            bm = bmesh.new(); K.box(bm, top + V((0.006, 0, -0.040)), V((0.010, 0, 0)), V((0, 0.045, 0)), V((0, 0, 0.006)))
            K.box(bm, top + V((0.006, 0, -0.090)), V((0.010, 0, 0)), V((0, 0.045, 0)), V((0, 0, 0.004)))
            made.append(K.solid('vat_rack', bm, STEEL_DK, 'Skeleton_torso_joint_1', 0))
            bm = bmesh.new(); bm2 = bmesh.new()
            for i in range(5):
                p = top + V((0.008, -0.034 + i * 0.017, -0.070))
                K.cyl(bm, p - V((0, 0, 0.026)), p + V((0, 0, 0.022)), 0.0060, seg=8)
                K.cyl(bm2, p + V((0, 0, 0.022)), p + V((0, 0, 0.030)), 0.0066, seg=8)
            g = K.solid('vat_vials', bm, CULTURE, 'Skeleton_torso_joint_1', 0)
            K.paint(g, 'vat_vials_glass', GLASS, lambda q, nn: q.z > top.z - 0.060)
            made.append(g)
            made.append(K.solid('vat_vial_caps', bm2, HANDLE, 'Skeleton_torso_joint_1', 0))
    return [m for m in made if m is not None]


# ---- this file's man, put in BOSSES 4's globals (its functions read them at call time; its file is never edited) -------------
F.BOSSES = BOSSES; F.ORDER = ORDER; F.POOL = POOL; F.NAMES = NAMES; F.MINE = MINE; F.CUT = CUT
F.HATS_MINE = ()
F.ROLL = os.path.join(ROOT, 'records/character/BOHEMIA_THE_BOSS_VAT_ROLL.json')
F.STAMP = 'bosses-vat-12-5'
F.ME = ME
F.boss_pieces = boss_pieces
F.garments = lambda: None
F.CARDS = os.path.join(ROOT, 'records/target/bosses_the_vat')
F.PAINT = {'vat': ('vathall', 'starter', 'hand_culture.png', 'HIS STARTER')}
F.HELD = {'vat': 'THE LAST CLEAVER'}
STRIP = 'faces_bosses.webp'
NOTE = 'BOSSES THREE 12/5 adds THE VAT (tools/bohemia_bosses_the_vat_body_12_5_26.py)'


def roll():
    """BOSSES 4's roll, then his hair and beard black (the barber's own 'black' step), so his head reads off the white coat (the
    first stills, grey on a fair skin over a bone coat, read as one pale egg)"""
    F.roll()
    R = json.load(open(F.ROLL))
    for P in R: P['hair'] = ['cloth_black', 0]; P['facial_hair'] = 'FULL BEARD'; P['beard'] = 'full'
    json.dump(R, open(F.ROLL, 'w'), indent=1)


def pack():
    """the one boss pack (tools/bohemia_bosses_piece_kit.py strip_pack): his face on the bosses' strip after THE SEED"""
    KIT.strip_pack(F, TE, 'THE VAT', 'tools/bohemia_bosses_the_vat_body_12_5_26.py', NOTE,
                   "BOSSES THREE [the vat's own body] 12/5: his own pieces on his model (tools/bohemia_bosses_the_vat_body_12_5_26.py)")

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
