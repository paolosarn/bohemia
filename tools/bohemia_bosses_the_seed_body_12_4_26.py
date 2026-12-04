#!/usr/bin/env python3
"""BOHEMIA -- BOSSES [the seed's own body] (12/4/26, BOSSES TWO; rules 337, 482, 495(b), 499(h)).

THE SEED (the ladder's #21, records/BOHEMIA_THE_BOSS_LADDER_v7_8_7_26.md: what was saved from before) modelled FIRST, before any word of
him ships (rule 337), through the same pipe as THE SOIL (tools/bohemia_bosses_the_soil_body_12_4_26.py: BOSSES 4's tool imported and
never edited, his weapon on his hand's bone, his pieces made with the one kit, tools/bohemia_bosses_piece_kit.py). No new hat, no new
garment: every piece of cloth is already in the wardrobe.

  THE SEED     the man who keeps the drawers. A tall gaunt old man, the branch librarian who kept the seed library when the library
               closed: a grey horseshoe of hair round a bald crown, a SAND COCOON COAT over a CHARCOAL TURTLENECK, charcoal crop trousers, ash
               slouch boots, a salvage satchel; THE PRUNING HOOK in his fist (an ash pole with an iron ferrule and a blued hooked blade
               with a back spike: the orchard's billhook, BB's Billhook), A CARD-CATALOGUE DRAWER in his other hand (oak, a brass
               label holder, the white tops of seed envelopes packed in it), and A RING OF SEED TAGS on his belt.
               Runway: the sand cocoon and the cropped charcoal trouser over slouch boots (Rick Owens' drape) on a librarian.
               TRIED AND THROWN OUT, measured on the first stills: LONG DROP grey hair over an ASH WRAP COAT read as a grey hood with
               no face and a grey man on grey; the horseshoe leaves his face open and the sand coat stands off the charcoal.
               Analog horror: the only white on him is the paper, the envelopes and the tags, the thing he kills for.

Run (BOHEMIA_BPY = a python3.11 venv with bpy 4.2, pillow, numpy, scipy):
    python3 tools/bohemia_bosses_the_seed_body_12_4_26.py roll
    BOHEMIA_BPY=<venv>/bin/python python3 tools/bohemia_bosses_the_seed_body_12_4_26.py look seed_0     the eight stills only
    BOHEMIA_BPY=<venv>/bin/python python3 tools/bohemia_bosses_the_seed_body_12_4_26.py batch 1         the street and fight passes
    python3 tools/bohemia_bosses_the_seed_body_12_4_26.py pack | purple | cards

REFERENCE CHECK (the 9/4 standing duty): the twins are THE SOIL and THE SMITH at the same cell (boss_soil_0, boss_smith_0); the real
things are an orchard billhook on a long handle (a 25 cm hooked blade, a back spike, an ash pole), a library card-catalogue drawer (about
40 x 13 x 10 cm, oak, a brass label holder and pull), paper seed envelopes, brass-eyeleted plant tags on a ring. No reference game
(Battle Brothers is the source of how he fights, its Billhook and its billmen, never of how he looks).
REUSE CHECK (REUSE-FIRST): THE SOIL's body tool's way, BOSSES 4's tool and through it BOSSES', CHARACTER's tool, kit, barber, hats door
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
    'Seed': dict(
        what="THE SEED: the man who keeps the drawers; a grey horseshoe of hair, a sand cocoon coat over a charcoal turtleneck, charcoal crop trousers, ash slouch boots, the pruning hook, a card-catalogue drawer of seed envelopes, a ring of seed tags",
        stand_in='Trades', cell='faction_trades',
        dials=[dict(height=0.55, belly=-0.45, shoulders=-0.25, hips=-0.15)],
        look=dict(shirt=dict(colour=(44, 44, 46), sleeve='long'), coat=None,
                  trousers=dict(colour=(52, 52, 54), wide=0.016), shoes=dict(colour=(120, 116, 110), kind='boot', top=0.24), belt=None),
        tops=['CHARCOAL TURTLENECK'], coats=['SAND COCOON COAT'], legs=['CHARCOAL CROP TROUSER'], feet=['ASH SLOUCH BOOT'],
        kit=[['SALVAGE SATCHEL']], hats=[None], eyewear=[None],
        pieces=['seed_hook', 'seed_drawer', 'seed_tags'], cuts=['HORSESHOE', 'TONSURE', 'DRY TAPER']),
}
ORDER = ['Seed']
POOL = {'Seed': 'seed'}
NAMES = {'seed': 'THE SEED'}
MINE = tuple(p for t in ORDER for p in BOSSES[t]['pieces'])
CUT = {'Seed': 'HORSESHOE'}

ASH, ASH_DK, FERRULE, BLUED, EDGE = (150, 128, 96), (108, 90, 64), (70, 68, 64), (84, 94, 108), (186, 192, 198)
OAK, OAK_DK, BRASS, PAPER, PAPER_DK, STRING = (138, 100, 62), (100, 72, 44), (164, 132, 66), (226, 220, 204), (190, 184, 168), (176, 160, 128)


def boss_pieces(names, X):
    if not names: return []
    K = KIT.kit(X)
    V, bmesh = K.V, K.bmesh
    made = []
    for nm in names:
        if nm == 'seed_hook':
            # THE PRUNING HOOK (BB's Billhook, ARMORY's 'The Pruning Hook'): the ash pole through his fist, the iron ferrule, the blued
            # blade up from it and curling over toward the thumb's side, its edge bright inside the curl, the back spike opposite
            hb, fc, ax, wd, th = K.hand(True)
            bm = bmesh.new(); K.cyl(bm, fc - wd * 0.16, fc + wd * 0.78, 0.0135, 0.0125, seg=10)
            g = K.solid('seed_pole', bm, ASH, hb, 0)
            K.paint(g, 'seed_pole_grain', ASH_DK, lambda q, nn: K.noise(q, 4.1) > 0.72)
            made.append(g)
            bm = bmesh.new(); K.cyl(bm, fc + wd * 0.77, fc + wd * 0.83, 0.0175, 0.0160, seg=10)
            made.append(K.solid('seed_ferrule', bm, FERRULE, hb, 0))
            nrm = wd.cross(th).normalized()
            bm = bmesh.new()
            K.box(bm, fc + wd * 0.905 + th * 0.006, wd * 0.075, th * 0.024, nrm * 0.004)                          # the straight of the blade
            cv = (wd * 0.7 - th * 0.7).normalized()
            K.box(bm, fc + wd * 0.995 - th * 0.024, cv * 0.036, cv.cross(nrm).normalized() * 0.020, nrm * 0.004)  # where it curls
            K.box(bm, fc + wd * 1.005 - th * 0.070, th * 0.030, wd * 0.016, nrm * 0.004)                           # the hook's tip
            K.box(bm, fc + wd * 0.86 + th * 0.040, th * 0.024, wd * 0.010, nrm * 0.004)                           # the back spike
            g = K.solid('seed_blade', bm, BLUED, hb, 0)
            K.paint(g, 'seed_blade_edge', EDGE, lambda q, nn: (q - fc).dot(th) < -0.012 and (q - fc).dot(wd) > 0.86)
            made.append(g)
        elif nm == 'seed_drawer':
            # A CARD-CATALOGUE DRAWER in his left hand, held by its side at his hip: oak, a brass label holder and pull on its front,
            # the white tops of the seed envelopes packed in it
            hb, fc, ax, wd, th = K.hand(False)
            c = fc - ax * 0.085
            bm = bmesh.new(); K.box(bm, c, th * 0.175, wd * 0.062, ax * 0.050)
            g = K.solid('seed_drawer', bm, OAK, hb, 0)
            K.paint(g, 'seed_drawer_dk', OAK_DK, lambda q, nn: abs(nn.dot(wd)) > 0.7)
            K.paint(g, 'seed_drawer_env', PAPER, lambda q, nn: nn.dot(ax) > 0.6 and abs((q - c).dot(th)) < 0.160)
            K.paint(g, 'seed_drawer_env_gap', PAPER_DK, lambda q, nn: nn.dot(ax) > 0.6 and abs(math.sin((q - c).dot(th) * 190)) > 0.9)
            made.append(g)
            bm = bmesh.new(); K.box(bm, c + th * 0.178, th * 0.004, wd * 0.026, ax * 0.014)
            K.cyl(bm, c + th * 0.178 - ax * 0.022, c + th * 0.190 - ax * 0.022, 0.008, seg=10)
            made.append(K.solid('seed_drawer_brass', bm, BRASS, hb, 0))
        elif nm == 'seed_tags':
            # A RING OF SEED TAGS on his belt at his left hip: a string ring, five paper tags with brass eyelets hanging off it
            top = K.hip(0.175, 0.930) + V((0.012, 0.0, 0.0))
            bm = bmesh.new(); K.pipe(bm, [top + V((0, -0.02, 0)), top + V((0.006, 0, -0.03)), top + V((0, 0.02, 0))], 0.003, seg=5)
            made.append(K.solid('seed_tag_ring', bm, STRING, 'Skeleton_torso_joint_1', 0))
            bm = bmesh.new(); bm2 = bmesh.new()
            for i in range(5):
                a = (i - 2) * 0.35; p = top + V((0.010, math.sin(a) * 0.030, -0.075 - 0.012 * abs(i - 2)))
                K.box(bm, p, V((0.002, 0, 0)), V((0, 0.018, 0)), V((0, 0, 0.034)))
                K.cyl(bm2, p + V((-0.003, 0, 0.026)), p + V((0.003, 0, 0.026)), 0.005, seg=8)
            g = K.solid('seed_tags', bm, PAPER, 'Skeleton_torso_joint_1', 0)
            K.paint(g, 'seed_tags_ink', (60, 56, 50), lambda q, nn: abs(math.sin(q.z * 900)) > 0.93)
            made.append(g)
            made.append(K.solid('seed_tag_eyelets', bm2, BRASS, 'Skeleton_torso_joint_1', 0))
    return [m for m in made if m is not None]


# ---- this file's man, put in BOSSES 4's globals (its functions read them at call time; its file is never edited) -------------
F.BOSSES = BOSSES; F.ORDER = ORDER; F.POOL = POOL; F.NAMES = NAMES; F.MINE = MINE; F.CUT = CUT
F.HATS_MINE = ()
F.ROLL = os.path.join(ROOT, 'records/character/BOHEMIA_THE_BOSS_SEED_ROLL.json')
F.STAMP = 'bosses-seed-12-4'
F.ME = ME
F.boss_pieces = boss_pieces
F.garments = lambda: None
F.CARDS = os.path.join(ROOT, 'records/target/bosses_the_seed')
F.PAINT = {'seed': ('seedlibrary', 'sprouts', 'hand_seed.png', 'HIS LIBRARIAN')}
F.HELD = {'seed': 'THE PRUNING HOOK'}
STRIP = 'faces_bosses.webp'
NOTE = 'BOSSES TWO 12/4 adds THE SEED (tools/bohemia_bosses_the_seed_body_12_4_26.py)'


def roll():
    """BOSSES 4's roll, then his hair grey (the barber's own 'grey' step): the old librarian"""
    F.roll()
    R = json.load(open(F.ROLL))
    for P in R: P['hair'] = ['tape_grey', 1]
    json.dump(R, open(F.ROLL, 'w'), indent=1)


def pack():
    """the one boss pack (tools/bohemia_bosses_piece_kit.py strip_pack): his face on the bosses' strip after THE SOIL"""
    KIT.strip_pack(F, TE, 'THE SEED', 'tools/bohemia_bosses_the_seed_body_12_4_26.py', NOTE,
                   "BOSSES TWO [the seed's own body] 12/4: his own pieces on his model (tools/bohemia_bosses_the_seed_body_12_4_26.py)")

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
