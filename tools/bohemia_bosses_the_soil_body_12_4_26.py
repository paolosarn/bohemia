#!/usr/bin/env python3
"""BOHEMIA -- BOSSES [the soil's own body] (12/4/26; rules 480(b), 482, 337, 499(h); the 11/29 record's NEXT 1:
records/BOHEMIA_BOSSES_THE_SOIL_11_29_26.md 'HIS BODY: NOT MADE THIS ROUND... he fights in his kind's body and his card shows a
tradesman's face from the crowd (person_trades_1) as a stand-in. FIRST THING NEXT ROUND.').

THE SOIL (the ladder's #20, records/BOHEMIA_THE_BOSS_LADDER_v7_8_7_26.md: he holds the golf courses, irrigation already in the
ground) modelled through the same pipe as #16 to #18 (tools/bohemia_bosses_sixteen_to_eighteen_11_18_26.py: BOSSES 4's tool imported
and never edited, his weapon on his hand's bone). No new hat, no new garment: every piece of cloth is already in the wardrobe.
His pieces are made with the one kit (tools/bohemia_bosses_piece_kit.py, rule 495(b)), not re-stated helpers.

  THE SOIL     the man who keeps the greens. A heavy older man, the club's head greenkeeper who kept the course when the club
               members stopped coming: grey wraparound sunglasses, a comb-over, an OLIVE VEST over a bone mock-neck (the tan quilted
               vest was tried first: the wardrobe's contrast rule read the bone mock-neck as one with it and cut it grey), wide
               pleated storm-grey trousers, white golf shoes; THE SEVEN IRON in his fist (a black rubber grip, a chrome shaft, the
               iron's blade, its grooves and its rust), THE PIN across his back (the flagstick he pulled out of the seventh green,
               its yellow and white bands, the red flag over his shoulder), and A WHITE GOLF TOWEL with a green stripe on his belt.
               Runway: the wide pleated trouser and the golf vest are the old-money golf uniform worn like a uniform of power.
               Analog horror: the flag is the only red on him, and it is the flag a man used to aim at.

Run (BOHEMIA_BPY = a python3.11 venv with bpy 4.2, pillow, numpy, scipy; the studio's way):
    python3 tools/bohemia_bosses_the_soil_body_12_4_26.py roll
    BOHEMIA_BPY=<venv>/bin/python python3 tools/bohemia_bosses_the_soil_body_12_4_26.py look soil_0     the eight stills only
    BOHEMIA_BPY=<venv>/bin/python python3 tools/bohemia_bosses_the_soil_body_12_4_26.py batch 1         the street and fight passes
    python3 tools/bohemia_bosses_the_soil_body_12_4_26.py pack | purple | cards

REFERENCE CHECK (the 9/4 standing duty): the twins are THE SMITH and THE CISTERN at the same cell (boss_smith_0, boss_cistern_0); the
real things are a 7-iron (about 94 cm, a 34-degree loft, a rubber grip, a steel shaft, a cast head with face grooves), a golf-course
flagstick (a fibreglass pole about 2.1 m in yellow and white bands, a 50 x 35 cm flag; his is the top half, broken off to carry), a
golf towel clipped to a belt by its grommet, a golf vest, a mock-neck, pleated trousers, white spiked golf shoes, wraparound
sunglasses. No reference game (Battle Brothers is the source of how a boss fights, never of how he looks).
REUSE CHECK (REUSE-FIRST): BOSSES 4's tool and through it BOSSES', CHARACTER's tool, kit, barber, hats door and wardrobe; DIRECTION's
rig, COMBAT's poses, RUN TWO's render and faces; the sixteen-to-eighteen tool's face strip. Nothing added to the wardrobe.
"""
import json, math, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
import bohemia_bosses_four_to_six_11_3_26 as F
import bohemia_bosses_piece_kit as KIT

TE, BT = F.TE, F.BT
ME = os.path.abspath(__file__)

BOSSES = {
    'Soil': dict(
        what="THE SOIL: the man who keeps the greens; grey wraparounds, a comb-over, an olive golf vest over a bone mock-neck, wide pleated trousers, white golf shoes, the seven iron, the pin's flag across his back, a towel on his belt",
        stand_in='Trades', cell='faction_trades',
        dials=[dict(height=0.10, belly=0.50, shoulders=0.20, hips=0.30)],
        look=dict(shirt=dict(colour=(162, 154, 134), sleeve='long'), coat=None,
                  trousers=dict(colour=(70, 72, 78), wide=0.020), shoes=dict(colour=(212, 208, 200), kind='boot', top=0.10), belt=None),
        tops=['BONE TURTLENECK'], coats=['OLIVE VEST'], legs=['WIDE PLEAT TROUSER'], feet=['WHITE SNEAKERS'],
        kit=[['LEATHER BELT']], hats=[None], eyewear=['FACE GREY WRAPAROUNDS'],
        pieces=['soil_iron', 'soil_pin', 'soil_towel'], cuts=['COMB OVER', 'GREASE BACK', 'HOME CLIPPERS']),
}
ORDER = ['Soil']
POOL = {'Soil': 'soil'}
NAMES = {'soil': 'THE SOIL'}
MINE = tuple(p for t in ORDER for p in BOSSES[t]['pieces'])
CUT = {'Soil': 'COMB OVER'}

GRIP, CHROME, CHROME_DK, IRON, RUST = (28, 28, 28), (184, 186, 188), (96, 98, 100), (146, 146, 142), (112, 72, 46)
POLE_YEL, POLE_WHITE, FLAG, FLAG_DK, CUP = (196, 160, 44), (206, 202, 192), (150, 40, 32), (104, 30, 26), (70, 70, 70)
TOWEL, TOWEL_STRIPE, GROMMET, WEB_BLK = (214, 210, 200), (62, 104, 58), (150, 128, 70), (36, 35, 33)


def boss_pieces(names, X):
    if not names: return []
    K = KIT.kit(X)
    V, bmesh = K.V, K.bmesh
    made = []
    for nm in names:
        if nm == 'soil_iron':
            # THE SEVEN IRON (BB's Golf Club, ARMORY's 'The Seven Iron'): the rubber grip through his fist, the chrome shaft out of it,
            # the hosel and the iron's blade across its end (toe out along the hand's axis), its face grooved, its back rusted
            hb, fc, ax, wd, th = K.hand(True)
            bm = bmesh.new(); K.cyl(bm, fc - wd * 0.06, fc + wd * 0.20, 0.0125, 0.0110, seg=10)
            made.append(K.solid('soil_grip', bm, GRIP, hb, 0))
            bm = bmesh.new(); K.cyl(bm, fc + wd * 0.20, fc + wd * 0.84, 0.0062, 0.0048, seg=8)
            g = K.solid('soil_shaft', bm, CHROME, hb, 0)
            K.paint(g, 'soil_shaft_dk', CHROME_DK, lambda q, nn: nn.dot(th) < -0.4)
            made.append(g)
            bm = bmesh.new(); K.cyl(bm, fc + wd * 0.84, fc + wd * 0.885, 0.0085, 0.0095, seg=10)
            made.append(K.solid('soil_hosel', bm, CHROME_DK, hb, 0))
            c = fc + wd * 0.905 + ax * 0.044      # a real head is 7.5 x 4.5 cm; drawn half again so it reads at a fight's size
            bm = bmesh.new(); K.box(bm, c, ax * 0.052, wd * 0.030, th * 0.011)
            g = K.solid('soil_head', bm, IRON, hb, 0)
            K.paint(g, 'soil_head_grooves', CHROME_DK, lambda q, nn: abs(nn.dot(th)) > 0.7 and abs(math.sin((q - c).dot(wd) * 360)) > 0.82)
            K.paint(g, 'soil_head_rust', RUST, lambda q, nn: K.noise(q, 5.3) > 0.70)
            made.append(g)
        elif nm == 'soil_pin':
            # THE PIN across his back: the top half of the seventh green's flagstick, from his left hip up over his right shoulder,
            # yellow and white bands, the red flag hanging off its top past his shoulder, the strap across his chest
            b_ = K.back(0.98, 0.034)
            p0 = V((0.170, b_ + 0.040, 0.760)); p1 = V((-0.230, b_ + 0.060, 1.600))
            d = (p1 - p0).normalized()
            bm = bmesh.new(); K.cyl(bm, p0, p1, 0.0105, seg=10)
            g = K.solid('soil_pole', bm, POLE_YEL, 'torso_joint_3', 0)
            K.paint(g, 'soil_pole_white', POLE_WHITE, lambda q, nn: int(((q - p0).dot(d)) / 0.10) % 2 == 1)
            made.append(K.weighted(g, K.torso_w))
            bm = bmesh.new(); K.cyl(bm, p0 - d * 0.004, p0 + d * 0.040, 0.0130, seg=10)   # the ferrule that sat in the cup
            made.append(K.weighted(K.solid('soil_pole_foot', bm, CUP, 'torso_joint_3', 0), K.torso_w))
            out = V((-1.0, 0.25, 0.0)).normalized()                                         # the flag flies out past his right shoulder
            fc_ = p1 - d * 0.085 + out * 0.105
            bm = bmesh.new(); K.box(bm, fc_, out * 0.100, d * 0.070, V((0, 1, 0)).cross(out).normalized() * 0.004)
            g = K.solid('soil_flag', bm, FLAG, 'torso_joint_3', 0)
            K.paint(g, 'soil_flag_fold', FLAG_DK, lambda q, nn: math.sin((q - fc_).dot(out) * 48) > 0.55)
            made.append(K.weighted(g, K.torso_w))
            o = V((0.0, -0.004, 0.900)); u = V((0.24, 0.0, -0.44)).normalized()
            made.append(K.weighted(K.band('soil_pin_strap', [K.ring_pts(o, u, V((0, -1, 0)), n=56, off=K.over + 0.044)], 0.026, 0.009, WEB_BLK), K.torso_w))
        elif nm == 'soil_towel':
            # A WHITE GOLF TOWEL hung off his belt on his right hip by its brass grommet, a green stripe near its foot
            top = K.hip(-0.175, 0.930) + V((-0.012, 0.0, 0.0))
            c = top + V((0.0, 0.0, -0.140))
            bm = bmesh.new(); K.box(bm, c, V((0.008, 0, 0)), V((0, 0.055, 0)), V((0, 0, 0.140)))
            g = K.solid('soil_towel', bm, TOWEL, 'Skeleton_torso_joint_1', 0)
            K.paint(g, 'soil_towel_stripe', TOWEL_STRIPE, lambda q, nn: -0.105 < (q - c).z < -0.080)
            K.paint(g, 'soil_towel_dirt', (168, 160, 138), lambda q, nn: K.noise(q, 2.2) > 0.74)
            made.append(g)
            bm = bmesh.new(); K.cyl(bm, top + V((-0.012, 0, -0.012)), top + V((0.012, 0, -0.012)), 0.010, seg=10)
            made.append(K.solid('soil_grommet', bm, GROMMET, 'Skeleton_torso_joint_1', 0))
    return [m for m in made if m is not None]


# ---- this file's man, put in BOSSES 4's globals (its functions read them at call time; its file is never edited) -------------
F.BOSSES = BOSSES; F.ORDER = ORDER; F.POOL = POOL; F.NAMES = NAMES; F.MINE = MINE; F.CUT = CUT
F.HATS_MINE = ()
F.ROLL = os.path.join(ROOT, 'records/character/BOHEMIA_THE_BOSS_SOIL_ROLL.json')
F.STAMP = 'bosses-soil-12-4'
F.ME = ME
F.boss_pieces = boss_pieces
F.garments = lambda: None
F.CARDS = os.path.join(ROOT, 'records/target/bosses_the_soil')
F.PAINT = {'soil': ('clubhouse', 'seedtray', 'hand_sow.png', 'HIS GREENKEEPER')}
F.HELD = {'soil': 'THE SEVEN IRON'}
STRIP = 'faces_bosses.webp'


def roll():
    """BOSSES 4's roll, then his hair grey (the barber's own 'grey' step): the comb-over is an old man's, and he is the oldest
    man on the ladder so far"""
    F.roll()
    R = json.load(open(F.ROLL))
    for P in R: P['hair'] = ['tape_grey', 1]
    json.dump(R, open(F.ROLL, 'w'), indent=1)
NOTE = 'BOSSES 12/4 adds THE SOIL (tools/bohemia_bosses_the_soil_body_12_4_26.py)'


def pack():
    """BOSSES 4's pack with his face on the bosses' strip after THE SMITH (the sixteen-to-eighteen tool's way: the fight's first face
    strip is full at the WebP limit, measured 11/17)"""
    from PIL import Image
    ip = os.path.join(ROOT, 'slices/fight_rig/fight_rig.json'); I0 = json.load(open(ip))
    faces0, bosses0 = I0['faces'], I0['bosses']
    mine = [m for m in (faces0.get('more') or []) if m.get('file') == STRIP]
    assert mine, 'the bosses face strip is gone: read fight_rig.json faces.more before packing'
    I0['faces'] = dict(file=STRIP, size=faces0['size'], order=list(mine[0]['order']))
    with open(ip, 'w') as f: f.write(json.dumps(I0, indent=1))
    try:
        F.pack()
    finally:
        I = json.load(open(ip)); tmp = I['faces']
        fz = dict(faces0); more = []
        for m in (fz.get('more') or []):
            if m.get('file') == STRIP:
                m = dict(m, order=tmp['order'] if tmp.get('file') == STRIP else m['order'])
                if NOTE not in m.get('by', ''): m['by'] = m.get('by', '') + '; ' + NOTE
            more.append(m)
        fz['more'] = more; I['faces'] = fz
        I['bosses'] = bosses0 if 'THE SOIL' in bosses0 else bosses0.replace(', kind', ', THE SOIL (tools/bohemia_bosses_the_soil_body_12_4_26.py), kind', 1)
        for p in json.load(open(F.ROLL)):
            lk = TE.look_of(p['id'])
            if lk in I['looks']: I['looks'][lk]['dressed'] = "BOSSES [the soil's own body] 12/4: his own pieces on his model (tools/bohemia_bosses_the_soil_body_12_4_26.py)"
        with open(ip, 'w') as f: f.write(json.dumps(I, indent=1))
        print('faces on', STRIP, [m for m in fz['more'] if m.get('file') == STRIP][0]['order'])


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
