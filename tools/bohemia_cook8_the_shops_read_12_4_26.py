#!/usr/bin/env python3
"""BOHEMIA -- COOK EIGHT [the shops read] (12/4/26): THE FOURTEEN TOWNS REDRAWN SO EVERY SHOP READS WHAT IT IS, WITH THE KENNEL AND
THE YARD. COOK SEVEN's NEXT (handoffs/COOK_FIVE.md, 12/2, 'RULE 503, THE SHOPS', work item (1)); VAMILY rules 503 (Paolo 12/1: 'Not
all of them have armory. Not all of them have weapons. There's a mix... That's why you want to go explore'), 480(b), 482, 495, and
510(g) (Paolo 12/4: 'add more scientific cyber punk vibes... of course Bohemian style': more science and salvaged tech in what is
drawn, inside the analog horror law; the art is made once).

WHAT WAS WRONG (measured on the shipped pictures, 12/4): every shop in a town was the same storefront. The gun shop, the armour shop,
the doctor, the barber and the bar of Church are five copies of one concrete block with a fascia of fallen letters; in a fortress the
gun shop is the barber's ground floor with nothing to say so; a camp's doctor and barber are two tents. Rule 503 makes a town's mix
the reason to travel, and a shop he cannot tell apart from its neighbour is a mix he cannot see. No town had a kennel or a yard.

WHAT THIS BUILDS, BY SHAPE, NEVER BY TEXT (his phone at a town's fitted size is 15 points a metre; every sign is 2 to 4 m):
  GUNS     a rifle's silhouette, black on a bone board, a red dot on its scope that lights at night; ammo cans stacked at one end
           of the front, a rack of rifles leaned at the other.
  ARMOUR   a plate carrier and a helmet, black on bone; a dummy in a vest by the door, riot shields leaned on the wall.
  DOCTOR   a cross in a lightbox (pharmacy green, never the red cross), lit at night; a gurney and green oxygen bottles; out front a
           salvaged scanner's ring on a pallet, its cable run to a bank of car batteries (510(g)).
  BARBER   the striped pole with its glass caps, a pair of scissors on a board; a barber's chair out on the walk, its leather gone
           oxblood, a mirror on the wall.
  BAR      a cocktail glass in neon tube, half of it dead, that lights at night; kegs stacked, stools out front.
  KENNEL   (dogs) chain-link runs on a slab, a doghouse in each, bowls, dogs lying in two of them; a dog's silhouette on the gate
           post; a salvaged camera on a pole watching the runs, its red eye lit at night.
  YARD     (train) a sand square in a post-and-rail fence open to the street, tyre dummies with arms, a tyre run, a pull-up frame,
           a man-shaped target on its stand, a rack of practice poles; one dummy wears a dead television for a head that shows
           snow at night (analog horror, 510(g)).
  SALVAGE  every shop's roof (510(g)): a solar panel or two on a frame, a whip antenna, a hubcap dish, a cable dropped down the
           corner to a box of car batteries at the foot (batteries are the money).
  WHO GETS A KENNEL AND A YARD: the yard where the town can roll a training hall (engine/bohemia_town_mix.js with
  records/target/bb/town_mix.json, counted over 400 seeds: Cartel, Mob and Remnants always, Network 39%, Caravans 10%); a kennel where
  the people would keep dogs (Battle Brothers keeps them in small and medium forts and none of ours is one: WORLD's call to roll them
  here): the Cartel's storage yard, the Trades' scrap yard, the Homeless in the wash, the Anarchists. Their taps are BOX keys the
  screen does not open yet ('train' is the screen's own half-built YARD, 'dogs' the mix's shop): RUN TWO wires them.

HOW (rule 495, one thing one place): the scenes are the towns' own (tools/bohemia_cook_every_town_its_own_screen_10_25_26.py with
the wide re-lay and the upright layout), rendered by RUN FIVE's whole-town renders (tools/bohemia_run5_the_town_drawn_whole_11_6_26.py);
this file adds one step after the layout (dress), one placement (the kennel and the yard, measured against every walk check before a
render), and one upright render that builds the scene ONCE and draws its three pictures (the plain upright, the phone right, the phone
left: the corner cleared reversibly), where the old way built it three times.

  /tmp/v/bin/python tools/bohemia_cook8_the_shops_read_12_4_26.py spots [Town ...]     the kennel's and the yard's spots, checked
  /tmp/v/bin/python tools/bohemia_cook8_the_shops_read_12_4_26.py wide [Town ...] [--quick]
  /tmp/v/bin/python tools/bohemia_cook8_the_shops_read_12_4_26.py tall [Town ...] [--quick]
  python3 tools/bohemia_cook8_the_shops_read_12_4_26.py ship [Town ...]
  python3 tools/bohemia_cook8_the_shops_read_12_4_26.py sheet
  -> records/target/cook_town_screens/cook8/{wide,tall}/... (renders local, the .json measures committed)
  -> slices/settlement_ground_towns/<slug>.webp, _night, _tall, _tall_night, _tall_left(_night), _tall_right(_night);
     settlement_ground.json towns[name].wide / .tall / .tall_left / .tall_right / .glide; settlement_walk.json

REFERENCE CHECK (the 9/4 standing duty): Battle Brothers' town screen draws each building so its trade reads at a glance (the
weaponsmith's racks, the armourer's mannequins, the temple's steeple, the tavern's sign; its kennel is runs and dogs; its training
hall a yard of dummies). Real Las Vegas: the gun stores on Boulder Highway and West Sahara with a rifle on the sign, the plate
carriers on mannequins in the surplus stores, the pharmacy cross, the barber poles of East Fremont, the neon cocktail glasses of the
old motels and bars (the Neon Museum's boneyard keeps them), the chain-link runs of the county's animal shelter. No reference game
added. REUSE CHECK: every builder, the plans, the moves, the fills, the checks, the light and the night are COOK's, the wide re-lay's,
the four layouts' and RUN FIVE's, imported untouched; new here only the fronts, the two places and the render that builds once.
ANALOG HORROR: a red dot on the rifle's scope, still on at night with nobody holding it; the doctor's cross buzzing green over a
scanner nobody can run; half a cocktail glass alight; a dummy with a television for a head, snow on its screen; a camera on a pole
whose red eye watches empty runs.
"""
import os, sys, json, math, re, hashlib, random, copy
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'tools'))
import numpy as np

OUT8 = os.path.join(R, 'records/target/cook_town_screens/cook8')
SPOTS = os.path.join(R, 'records/target/cook_town_screens/cook8/spots.json')
KENNEL_IN = ('Cartel', 'Trades', 'Homeless', 'Anarchists', 'Remnants')
YARD_IN = ('Cartel', 'Mob', 'Remnants', 'Network', 'Caravans')
# the two new places: (box key, thing name, width m, depth m, fence height m)
EXTRA = {'dogs': ('kennel', ((5.6, 3.0), (3.8, 2.2)), 1.5), 'train': ('yard_train', ((6.4, 4.0), (4.6, 3.2), (4.0, 2.6), (3.3, 2.4)), 4.0)}   # the last a training corner: it fits between the phone's two corners
# WORLD 29 12/6 (rule 546(d)): the yard's height is its container gym's (2.6 m) and the sign on its roof (to 4.4 m); the tap box and the
# walk checks read it (it was the pen's 2.2 m fence)
# the scenery a placed kennel or yard may stand in place of: what the gates call props (THE SAME BUILDINGS leaves them out), never a
# tap, a building, a landmark, a tent or shed (a camp's shops), a lamp or a fire (their lights)
# THE PIT (ARENA THREE 12/6, VAMILY rule 548(a), records/BOHEMIA_ARENA_THREE_THE_PIT_ON_ITS_GROUND_AND_THE_CROWD_12_6_26.md; Paolo 12/6:
# 'the pool arena is like overlapping on top of a car'): the pit is a place of its town's plan like the kennel and the yard, found
# FIRST (the biggest), so its ground is clear in the picture itself; the screen lays the pit's own picture on the box this writes
# (the composition's boxes['arena']). Its town and its size are the pit's own data, one place: slices/arena/arena_town.json's town,
# slices/arena/pit.json's ground_m (the whole picture as ground: the reserve's drawn box IS the pit's picture)
def _pit_spec():
    a = json.load(open(os.path.join(R, 'slices/arena/arena_town.json'))); g = json.load(open(os.path.join(R, 'slices/arena/pit.json')))['ground_m']
    c = math.cos(math.radians(45.0))
    return a['town'], g, (round(g['x1'] - g['x0'], 3), round(g['y1'] - g['y0'], 3), round(g['top'] - c * g['y1'], 3))
PIT_TOWN, PIT_G, PIT_SIZE = _pit_spec()
EXTRA['arena'] = ('the_pit', (PIT_SIZE[:2],), PIT_SIZE[2])
ARENA_IN = (PIT_TOWN,)
# its picture is its ground to the pixel (the deck and its edge's shadow): no margin round it beyond what the others keep from it
MARGIN = {'arena': (0.0, 0.0, 0.0, 0.0, 0.0)}
MARGIN0 = (0.5, 0.9, 0.2, 0.2, 0.6)
# UPRIGHT, THE PIT STANDS IN THE CORNER THE PHONE LEAVES OPEN (the place ARENA gave it 11/3, opposite the phone; his screenshot): the
# three uprights share one scene, so both corners keep its ground: 'arena_l' for the phone on the right, 'arena_r' for the phone on
# the left; each drawing's box 'arena' is its own one (the taps below); the plain upright carries the phone-right one (the screen's
# default side, townComp) and every upright composition says so in settlement_ground.json 'sided' {tap: the phone's side}, which the
# under-the-phone checks read. No 9-metre pool fits upright both ways
SIDED = {'arena': (('arena_l', 'right'), ('arena_r', 'left'))}
def base_key(k): return 'arena' if k in ('arena_l', 'arena_r') else k
def _sided_taps():                                     # the composer's tap check reads which drawing shows each (one place)
    import bohemia_cook_every_town_tall_and_wide_10_26_26 as T
    for sk in SIDED.values():
        for key, phone in sk: T.SIDED_TAPS[key] = phone
EVICT = re.compile(r'^(wreck|rubble|cart|dumpster|tyres|drums|heap|crates|barrier|cover_jersey|cover_pump|rolled|sandbags|bales|palm\d*|patrol|'
                   r'propane|corral|mattresses|blocks.*|tarp\d+|semi\d+|dozer|trailer|reels|jugs|generator|welding|mural2|squat_mural|cinder)$')
# the pit may also stand in place of the Mob's motel pylon: a sign on a pole in the upright's front corner, cleared from the phone-right
# drawing already (the four layouts clear the phone's corner), so upright it was only ever seen with the phone on the left
EVICT_BY = {'arena': re.compile(EVICT.pattern[:-2] + r'|bld_motel_sign)$')}
COMP = None          # 'wide' or 'tall', set by the driver before a layout


# ---- materials --------------------------------------------------------------------------------------------------------------
def _lin(c):
    c = c / 255.0
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


class Mats:
    """the fronts' own colours, faded the way the towns wear colour (rule 159), and the night lights (dark by day, lit by RUN FIVE's
    night with the windows: K.night_win)"""
    def __init__(s, K):
        import bohemia_cook_every_town_its_own_screen_10_25_26 as V
        s.K = K; bpy = K.bpy; h = lambda n, c: V.hexmat(bpy, 'c8_' + n, c)
        s.board = h('board', (196, 188, 168)); s.ink = h('ink', (30, 28, 27)); s.olive = h('olive', V.faded('#5b6b3a', 0.35))
        s.oxblood = h('oxblood', V.faded('#7a2e2a', 0.35)); s.pole_red = h('pole_red', V.faded('#a8352c', 0.35))
        s.pole_blue = h('pole_blue', V.faded('#2f4f8f', 0.35)); s.cream = h('cream', (214, 208, 190)); s.green = h('green', V.faded('#3f8f5a', 0.4))
        s.sand = h('sand', (170, 152, 120)); s.fur = h('fur', (124, 102, 78)); s.fur_dk = h('fur_dk', (54, 48, 44)); s.steelb = h('steelb', (120, 124, 126))
        s.panel = h('panel', (40, 52, 66)); s.glass = h('glass', (58, 64, 66)); s.shield = h('shield', (92, 96, 98)); s.keg = h('keg', (140, 142, 140))
        s.cardboard = h('cardboard', (150, 120, 84))
        s.cross_lit = s.night('cross', (63, 143, 90), (90, 255, 150)); s.neon = s.night('neon', (120, 70, 80), (232, 120, 146))
        s.laser = s.night('laser', (70, 30, 28), (255, 40, 30)); s.snow = s.night('snow', (40, 44, 46), (170, 200, 210)); s.eye = s.night('eye', (40, 30, 30), (255, 50, 40))

    def night(s, n, base, glow):
        bpy = s.K.bpy; m = bpy.data.materials.new('c8_night_' + n); m.use_nodes = True
        b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = tuple(_lin(c) for c in base) + (1,)
        b.inputs['Roughness'].default_value = 1.0; b.inputs['Emission Color'].default_value = tuple(_lin(c) for c in glow) + (1,)
        b.inputs['Emission Strength'].default_value = 0.0
        for sp in ('Specular IOR Level', 'Specular'):
            if sp in b.inputs: b.inputs[sp].default_value = 0.0
        m['palette_role'] = 'glass_eye'; m['palette_step'] = 0
        s.K.night_win.append(m); return m


def M8(K):
    if not hasattr(K, '_c8'): K._c8 = Mats(K)
    return K._c8


# ---- small geometry ---------------------------------------------------------------------------------------------------------
def bx(K, n, m, x0, x1, y0, y1, z0, z1, rot=0.0):
    return K.BLD.B(K.bpy, n, m, x0, x1, y0, y1, z0, z1, rot=rot)


def slab(K, n, m, cx, cz, w, h, y, t=0.06, a=0.0):
    """a flat piece in the facade's plane (x, z), t thick toward the street from y, turned a radians in that plane"""
    K.P.box(K.bpy, n, m, (w, t, h), (cx, y - t / 2, cz), rot=(0, -a, 0))


def poly(K, n, m, pts, y, t=0.06):
    """a silhouette in the facade's plane: the outline pts [(x, z)] extruded t toward the street from y"""
    import bmesh
    bpy = K.bpy; me = bpy.data.meshes.new(n); bm = bmesh.new()
    vs = [bm.verts.new((x, y - t, z)) for x, z in pts]; f = bm.faces.new(vs)
    r = bmesh.ops.extrude_face_region(bm, geom=[f]); vv = [e for e in r['geom'] if isinstance(e, bmesh.types.BMVert)]
    bmesh.ops.translate(bm, verts=vv, vec=(0, t, 0)); bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(n, me); bpy.context.scene.collection.objects.link(o); o.data.materials.append(m)
    return o


def cyl(K, n, m, r, h, loc, rot=(0, 0, 0), v=12):
    K.P.cyl(K.bpy, n, m, r, h, loc, rot=rot, verts=v)


def rod(K, n, m, a, b, r=0.03, v=6):
    K.P.rod(K.bpy, n, m, a, b, r, v)


# ---- the signs: a silhouette on a board, in the facade's plane, centred at (cx, cz), w wide ----------------------------------
def sign_guns(K, n, cx, cz, w, y):
    C = M8(K); s = w / 3.4
    slab(K, n + '_board', C.board, cx, cz, w, 1.05 * s, y, 0.05)
    yy = y - 0.05; Z = lambda z: cz + z * s; X = lambda x: cx + x * s
    poly(K, n + '_rifle', C.ink, [(X(-1.55), Z(-0.12)), (X(-1.0), Z(0.0)), (X(-0.55), Z(0.06)), (X(0.55), Z(0.06)), (X(0.55), Z(0.02)), (X(1.55), Z(0.02)),
                                  (X(1.55), Z(-0.04)), (X(0.35), Z(-0.04)), (X(0.35), Z(-0.08)), (X(0.05), Z(-0.08)), (X(0.0), Z(-0.38)), (X(-0.16), Z(-0.38)),
                                  (X(-0.12), Z(-0.08)), (X(-0.32), Z(-0.08)), (X(-0.42), Z(-0.3)), (X(-0.56), Z(-0.3)), (X(-0.52), Z(-0.08)), (X(-1.0), Z(-0.2)),
                                  (X(-1.55), Z(-0.36))], yy, 0.04)
    slab(K, n + '_scope', C.ink, X(-0.05), Z(0.2), 0.62 * s, 0.1 * s, yy, 0.04)
    for k in (-0.22, 0.12): slab(K, n + '_mount', C.ink, X(k), Z(0.11), 0.05 * s, 0.1 * s, yy, 0.04)
    slab(K, n + '_dot', C.laser, X(0.27), Z(0.2), 0.07 * s, 0.07 * s, yy - 0.04, 0.03)          # the red dot, lit at night


def sign_armour(K, n, cx, cz, w, y):
    C = M8(K); s = w / 2.4
    slab(K, n + '_board', C.board, cx, cz, w, 1.25 * s, y, 0.05)
    yy = y - 0.05; Z = lambda z: cz + z * s; X = lambda x: cx + x * s
    poly(K, n + '_vest', C.ink, [(X(-0.5), Z(0.18)), (X(-0.3), Z(0.32)), (X(-0.16), Z(0.32)), (X(-0.1), Z(0.18)), (X(0.1), Z(0.18)), (X(0.16), Z(0.32)),
                                 (X(0.3), Z(0.32)), (X(0.5), Z(0.18)), (X(0.48), Z(-0.5)), (X(-0.48), Z(-0.5))], yy, 0.04)
    for k in (-0.24, 0.0, 0.24): slab(K, n + '_pouch%d' % int(k * 100), C.board, X(k), Z(-0.32), 0.17 * s, 0.2 * s, yy - 0.04, 0.02)
    poly(K, n + '_helmet', C.ink, [(X(-0.36), Z(0.36)), (X(-0.3), Z(0.5)), (X(-0.14), Z(0.6)), (X(0.14), Z(0.6)), (X(0.3), Z(0.5)), (X(0.36), Z(0.36))], yy, 0.04)


def sign_doctor(K, n, cx, cz, w, y):
    C = M8(K); s = w / 1.6
    slab(K, n + '_box', C.ink, cx, cz, 1.6 * s, 1.6 * s, y, 0.08)                  # flush: a sign never moves its shop's foot
    slab(K, n + '_v', C.cross_lit, cx, cz, 0.46 * s, 1.36 * s, y - 0.08, 0.03)
    slab(K, n + '_h', C.cross_lit, cx, cz, 1.36 * s, 0.46 * s, y - 0.08, 0.03)


def sign_barber(K, n, cx, cz, w, y):
    C = M8(K); s = w / 2.2
    slab(K, n + '_board', C.board, cx, cz, w, 1.1 * s, y, 0.05)
    yy = y - 0.05; Z = lambda z: cz + z * s; X = lambda x: cx + x * s
    for sg in (-1, 1):                                      # two pointed blades crossed in an X, open at the top
        poly(K, n + '_blade%d' % sg, C.ink, [(X(-0.1 * sg), Z(-0.12)), (X(0.02 * sg), Z(-0.16)), (X(0.42 * sg), Z(0.46)), (X(0.34 * sg), Z(0.47))], yy, 0.04)
        for k in range(10):                                 # its ring handle below the pivot
            t = k / 10 * 2 * math.pi
            slab(K, n + '_ring%d_%d' % (sg, k), C.ink, X(-0.2 * sg + 0.15 * math.cos(t)), Z(-0.32 + 0.12 * math.sin(t)), 0.1 * s, 0.06 * s, yy, 0.04, a=t + math.pi / 2)
    slab(K, n + '_pin', C.board, X(0.0), Z(-0.12), 0.07 * s, 0.07 * s, yy - 0.04, 0.02)


def sign_bar(K, n, cx, cz, w, y):
    C = M8(K); s = w / 1.8
    slab(K, n + '_back', C.ink, cx, cz, w, 1.5 * s, y, 0.06)
    yy = y - 0.06; X = lambda x: cx + x * s; Z = lambda z: cz + z * s
    pts = [(X(-0.62), Z(0.5)), (X(0.62), Z(0.5)), (X(0.02), Z(-0.05)), (X(0.02), Z(-0.5)), (X(0.32), Z(-0.6)), (X(-0.32), Z(-0.6)), (X(-0.02), Z(-0.5)), (X(-0.02), Z(-0.05))]
    for i in range(len(pts)):                               # the glass in tube: half of it dead
        a, b = pts[i], pts[(i + 1) % len(pts)]
        rod(K, n + '_tube%d' % i, C.neon if i in (0, 1, 2, 7) else C.steelb, (a[0], yy - 0.03, a[1]), (b[0], yy - 0.03, b[1]), 0.035 * s, 6)
    rod(K, n + '_stick', C.neon, (X(-0.1), yy - 0.03, Z(0.28)), (X(0.42), yy - 0.03, Z(0.72)), 0.03 * s, 6)
    cyl(K, n + '_olive', C.neon, 0.07 * s, 0.04, (X(-0.08), yy - 0.04, Z(0.3)), rot=(math.pi / 2, 0, 0), v=10)


def sign_dog(K, n, cx, cz, w, y):
    C = M8(K); s = w / 1.6
    slab(K, n + '_board', C.board, cx, cz, w, 0.95 * s, y, 0.05)
    yy = y - 0.05; X = lambda x: cx + x * s; Z = lambda z: cz + z * s
    poly(K, n + '_dog', C.ink, [(X(-0.6), Z(0.1)), (X(-0.72), Z(0.3)), (X(-0.66), Z(0.32)), (X(-0.52), Z(0.14)), (X(0.3), Z(0.14)), (X(0.42), Z(0.3)),
                                (X(0.48), Z(0.36)), (X(0.52), Z(0.32)), (X(0.66), Z(0.24)), (X(0.66), Z(0.16)), (X(0.5), Z(0.12)), (X(0.42), Z(-0.02)),
                                (X(0.38), Z(-0.36)), (X(0.3), Z(-0.36)), (X(0.3), Z(-0.06)), (X(-0.36), Z(-0.06)), (X(-0.4), Z(-0.36)), (X(-0.48), Z(-0.36)),
                                (X(-0.5), Z(0.0))], yy, 0.04)


def sign_train(K, n, cx, cz, w, y):
    """the man-shaped target (a head and shoulders on a board, its rings)"""
    C = M8(K); s = w / 1.2
    slab(K, n + '_board', C.cardboard, cx, cz, w, 1.6 * s, y, 0.04)
    yy = y - 0.04; X = lambda x: cx + x * s; Z = lambda z: cz + z * s
    poly(K, n + '_man', C.ink, [(X(-0.5), Z(-0.78)), (X(-0.46), Z(0.05)), (X(-0.2), Z(0.22)), (X(-0.14), Z(0.3)), (X(-0.16), Z(0.52)), (X(-0.06), Z(0.64)),
                                (X(0.06), Z(0.64)), (X(0.16), Z(0.52)), (X(0.14), Z(0.3)), (X(0.2), Z(0.22)), (X(0.46), Z(0.05)), (X(0.5), Z(-0.78))], yy, 0.02)
    for k, (rr, m) in enumerate(((0.26, C.cardboard), (0.17, C.ink), (0.08, C.cardboard))):
        cyl(K, n + '_ring%d' % k, m, rr * s, 0.02, (X(0.0), yy - 0.03 - k * 0.006, Z(-0.2)), rot=(math.pi / 2, 0, 0), v=20)


SH = {'smith': 0.31, 'arms': 0.31, 'armourer': 0.52, 'clinic': 1.0, 'barber': 0.5, 'bar': 0.83, 'dogs': 0.6, 'train': 1.33}   # each sign's height for its width
SIGNS = {'smith': sign_guns, 'arms': sign_guns, 'armourer': sign_armour, 'clinic': sign_doctor, 'barber': sign_barber, 'bar': sign_bar,
         'dogs': sign_dog, 'train': sign_train}


def medic_crate(K, n, x, y):
    """SLOP HUNT TOWNS 12/15 (rule 634): the clinic of a tent or a shack says what it is with a real thing at its door, never a sign on
    a stick: the medic's crate, the pharmacy cross on its lid (lit at night like the lightbox), two oxygen bottles beside it"""
    C = M8(K); yy = y - 0.15
    bx(K, n + '_crate', C.cream, x - 0.45, x + 0.45, yy - 0.3, yy + 0.3, 0.0, 0.48)
    bx(K, n + '_lid_v', C.cross_lit, x - 0.08, x + 0.08, yy - 0.24, yy + 0.24, 0.48, 0.5)
    bx(K, n + '_lid_h', C.cross_lit, x - 0.24, x + 0.24, yy - 0.08, yy + 0.08, 0.48, 0.5)
    for k, dx in enumerate((0.62, 0.84)): cyl(K, '%s_oxy%d' % (n, k), C.green, 0.1, 0.95, (x + dx, yy + 0.05, 0.475), v=10)


def pole_sign(K, n, role, x, y, h=3.6, w=1.8):
    """a sign on its own post at the walk's edge (Vegas' pole signs): the post, the arm, the board facing the street"""
    C = M8(K)
    cyl(K, n + '_post', C.steelb, 0.07, h, (x, y + 0.1, h / 2), v=8)
    sh = SH[role] * w
    SIGNS[role](K, n, x, h - sh / 2 - 0.1, w, y)


# ---- the props at a shop's door (each a thing on its own, at the facade's ends, never in front of its door) ------------------
def props_guns(K, n, x, yf, side):
    C = M8(K)
    if side < 0:                                            # ammo cans stacked
        for k, (dx, dy, dz) in enumerate(((0, 0, 0), (0.34, 0, 0), (0.68, 0, 0), (0.17, 0, 0.24), (0.51, 0, 0.24), (0.34, -0.3, 0))):
            bx(K, '%s_can%d' % (n, k), C.olive, x + dx, x + dx + 0.3, yf - 0.5 + dy, yf - 0.32 + dy, dz, dz + 0.22)
    else:                                                   # a rack of rifles leaned on the wall
        bx(K, n + '_rack', K.wood, x - 0.9, x, yf - 0.22, yf - 0.12, 0.2, 0.32)
        bx(K, n + '_rack2', K.wood, x - 0.9, x, yf - 0.22, yf - 0.12, 1.25, 1.35)
        for k in range(5):
            xx = x - 0.8 + k * 0.17
            bx(K, '%s_gun%d' % (n, k), C.ink, xx, xx + 0.06, yf - 0.28, yf - 0.2, 0.05, 1.5)
            bx(K, '%s_stock%d' % (n, k), K.wood, xx - 0.02, xx + 0.08, yf - 0.3, yf - 0.18, 0.0, 0.36)


def props_armour(K, n, x, yf, side):
    C = M8(K)
    if side < 0:                                            # a dummy in a vest
        cyl(K, n + '_leg', C.steelb, 0.05, 0.9, (x + 0.35, yf - 0.4, 0.45), v=8)
        bx(K, n + '_base', C.ink, x + 0.1, x + 0.6, yf - 0.6, yf - 0.2, 0.0, 0.06)
        bx(K, n + '_torso', C.cream, x + 0.15, x + 0.55, yf - 0.52, yf - 0.28, 0.9, 1.55)
        bx(K, n + '_vest', C.olive, x + 0.11, x + 0.59, yf - 0.56, yf - 0.24, 0.95, 1.5)
        K.P.box(K.bpy, n + '_head', C.cream, (0.2, 0.2, 0.24), (x + 0.35, yf - 0.4, 1.7))
        cyl(K, n + '_helm', C.olive, 0.15, 0.1, (x + 0.35, yf - 0.4, 1.84), v=12)
    else:                                                   # riot shields leaned on the wall
        for k in range(3):
            xx = x - 0.75 + k * 0.28
            bx(K, '%s_shield%d' % (n, k), C.shield, xx - 0.25, xx + 0.25, yf - 0.24 - k * 0.04, yf - 0.18 - k * 0.04, 0.0, 1.2)
            bx(K, '%s_slot%d' % (n, k), C.glass, xx - 0.17, xx + 0.17, yf - 0.26 - k * 0.04, yf - 0.24 - k * 0.04, 0.85, 1.05)


def props_doctor(K, n, x, yf, side):
    C = M8(K); bpy = K.bpy
    if side < 0:                                            # the gurney and the oxygen
        bx(K, n + '_gurney', C.steelb, x, x + 1.8, yf - 0.9, yf - 0.3, 0.7, 0.78)
        bx(K, n + '_mattress', C.cream, x + 0.05, x + 1.75, yf - 0.86, yf - 0.34, 0.78, 0.88)
        for gx in (x + 0.1, x + 1.7):
            for gy in (yf - 0.85, yf - 0.35): cyl(K, n + '_wheel', C.ink, 0.06, 0.7, (gx, gy, 0.35), v=6)
        for k in range(3): cyl(K, '%s_o2_%d' % (n, k), C.green, 0.11, 1.1, (x + 0.2 + k * 0.26, yf - 0.2, 0.55), v=10)
    else:                                                   # the scanner's ring on its pallet, its cable to the batteries (510(g))
        bx(K, n + '_pallet', K.wood, x - 1.7, x, yf - 1.2, yf - 0.2, 0.0, 0.16)
        bpy.ops.mesh.primitive_torus_add(major_radius=0.62, minor_radius=0.2, major_segments=24, minor_segments=8, location=(x - 0.85, yf - 0.7, 0.98), rotation=(math.pi / 2, 0, 0))
        K.P.put(bpy, bpy.context.active_object, n + '_ring', C.cream, smooth=True)
        cyl(K, n + '_bore', C.ink, 0.44, 0.3, (x - 0.85, yf - 0.7, 0.98), rot=(math.pi / 2, 0, 0), v=20)
        bx(K, n + '_bed', C.cream, x - 1.5, x - 0.2, yf - 0.8, yf - 0.6, 0.5, 0.62)
        batteries(K, n + '_bank', x - 2.4, yf - 0.6)
        rod(K, n + '_cable', C.ink, (x - 1.4, yf - 0.62, 0.7), (x - 2.0, yf - 0.4, 0.3), 0.025)


def props_barber(K, n, x, yf, side):
    C = M8(K)
    if side < 0:                                            # the chair out on the walk
        cx, cy = x + 0.5, yf - 0.75
        cyl(K, n + '_foot', C.steelb, 0.28, 0.06, (cx, cy, 0.03), v=14); cyl(K, n + '_post', C.steelb, 0.07, 0.42, (cx, cy, 0.27), v=8)
        bx(K, n + '_seat', C.oxblood, cx - 0.3, cx + 0.3, cy - 0.3, cy + 0.25, 0.48, 0.66)
        bx(K, n + '_back', C.oxblood, cx - 0.28, cx + 0.28, cy + 0.2, cy + 0.34, 0.66, 1.42)
        for sx in (-1, 1): bx(K, n + '_arm', C.oxblood, cx + sx * 0.3 - 0.06, cx + sx * 0.3 + 0.06, cy - 0.3, cy + 0.25, 0.66, 0.82)
        bx(K, n + '_rest', C.steelb, cx - 0.22, cx + 0.22, cy - 0.62, cy - 0.38, 0.18, 0.24)
    else:                                                   # the pole beside the door, its stripes wound round it
        pole(K, n, x - 0.3, yf - 0.32)


def pole(K, n, x, y, z0=0.9, h=1.9, r=0.2):
    """THE BARBER'S POLE: a glass cylinder on a bracket, red, bone and blue wound round it, a cap and a ball at each end"""
    import bmesh
    C = M8(K); bpy = K.bpy
    bx(K, n + '_bracket', C.steelb, x - 0.05, x + 0.05, y, y + 0.32, z0 + h * 0.5 - 0.05, z0 + h * 0.5 + 0.05)
    cyl(K, n + '_core', C.cream, r, h, (x, y, z0 + h / 2), v=16)
    for k, m in enumerate((C.pole_red, C.pole_blue)):       # two ribbons, a turn every 0.5 m
        me = bpy.data.meshes.new(n + '_stripe%d' % k); bm = bmesh.new(); prev = None; N = 48
        for i in range(N + 1):
            t = i / N; z = z0 + t * h; a = k * math.pi + t * h / 0.5 * 2 * math.pi
            p0 = bm.verts.new((x + (r + 0.004) * math.cos(a), y + (r + 0.004) * math.sin(a), z))
            p1 = bm.verts.new((x + (r + 0.004) * math.cos(a), y + (r + 0.004) * math.sin(a), z + 0.16))
            if prev: bm.faces.new((prev[0], p0, p1, prev[1]))
            prev = (p0, p1)
        bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(n + '_stripe%d' % k, me); bpy.context.scene.collection.objects.link(o); o.data.materials.append(m)
    for z in (z0 - 0.06, z0 + h + 0.06): cyl(K, n + '_cap', C.steelb, r + 0.03, 0.12, (x, y, z), v=16)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=r * 0.9, location=(x, y, z0 + h + 0.22)); K.P.put(bpy, bpy.context.active_object, n + '_ball', C.cream)


def props_bar(K, n, x, yf, side):
    C = M8(K)
    if side < 0:                                            # kegs stacked
        for k, (dx, dz) in enumerate(((0.0, 0.0), (0.52, 0.0), (1.04, 0.0), (0.26, 0.6), (0.78, 0.6))):
            cyl(K, '%s_keg%d' % (n, k), C.keg, 0.24, 0.58, (x + 0.25 + dx, yf - 0.45, dz + 0.29), v=12)
    else:                                                   # stools out front
        for k in range(3):
            sx = x - 0.4 - k * 0.6
            cyl(K, '%s_stool%d' % (n, k), C.steelb, 0.03, 0.72, (sx, yf - 0.5, 0.36), v=6)
            cyl(K, '%s_seat%d' % (n, k), C.oxblood, 0.17, 0.07, (sx, yf - 0.5, 0.75), v=12)


REACH = {'smith': (1.0, 0.95), 'arms': (1.0, 0.95), 'armourer': (0.65, 1.0), 'clinic': (1.85, 2.5), 'barber': (0.85, 0.55), 'bar': (1.35, 1.6)}   # each prop's reach in from its end (m)
PROPS = {'smith': props_guns, 'arms': props_guns, 'armourer': props_armour, 'clinic': props_doctor, 'barber': props_barber, 'bar': props_bar}


def batteries(K, n, x, y):
    """car batteries stacked in a crate, their cables (batteries are the money, 9/4)"""
    C = M8(K)
    bx(K, n + '_crate', K.wood, x, x + 0.9, y - 0.4, y, 0.0, 0.32)
    for k in range(3):
        bx(K, '%s_bat%d' % (n, k), C.ink, x + 0.05 + k * 0.28, x + 0.3 + k * 0.28, y - 0.35, y - 0.05, 0.32, 0.56)
        for t in (0.07, 0.18): cyl(K, '%s_post%d' % (n, k), C.pole_red if t < 0.1 else C.steelb, 0.025, 0.05, (x + 0.05 + k * 0.28 + t, y - 0.2, 0.59), v=6)


# ---- 510(g): the salvage on a shop's roof -------------------------------------------------------------------------------------
def salvage_roof(K, n, x0, x1, yf, D, H, rnd):
    C = M8(K); w = x1 - x0
    if w < 3.0 or D < 2.5: return
    k = 1 if w < 7 else 2
    for i in range(k):                                      # solar panels on a frame of angle iron, tilted south to the sun
        cx = x0 + w * (0.3 + 0.4 * i) + rnd.uniform(-0.4, 0.4); cy = yf + D * rnd.uniform(0.35, 0.6)
        K.P.box(K.bpy, '%s_pv%d' % (n, i), C.panel, (1.7, 1.0, 0.05), (cx, cy, H + 0.75), rot=(math.radians(-30), 0, 0))
        for sx in (-0.75, 0.75): rod(K, n + '_pvleg', C.steelb, (cx + sx, cy + 0.3, H), (cx + sx, cy + 0.3, H + 0.95), 0.025)
    ax = x0 + w * rnd.uniform(0.1, 0.25)
    rod(K, n + '_whip', C.steelb, (ax, yf + D * 0.7, H), (ax, yf + D * 0.7, H + 3.2), 0.015, 4)
    K.P.cyl(K.bpy, n + '_hubcap', C.steelb, 0.34, 0.08, (x1 - 0.9, yf + D * 0.75, H + 0.7), rot=(math.radians(60), 0, math.radians(-20)), verts=16)
    rod(K, n + '_hubarm', C.steelb, (x1 - 0.9, yf + D * 0.75, H), (x1 - 0.9, yf + D * 0.75, H + 0.62), 0.025)
    rod(K, n + '_drop', C.ink, (x0 + 0.15, yf + 0.3, H + 0.2), (x0 + 0.15, yf - 0.06, 0.9), 0.02)   # the cable down the corner


# ---- the kennel and the yard ------------------------------------------------------------------------------------------------
def doghouse(K, n, cx, cy, w=0.9, d=1.0, h=0.7):
    bx(K, n + '_box', K.ply, cx - w / 2, cx + w / 2, cy, cy + d, 0, h)
    for sx in (-1, 1): K.P.box(K.bpy, n + '_roof', K.tin_rust, (0.06 + w / 2 * 1.25, d + 0.16, 0.04), (cx + sx * w / 4.2, cy + d / 2, h + 0.17), rot=(0, sx * math.radians(-34), 0))
    bx(K, n + '_hole', M8(K).ink, cx - 0.17, cx + 0.17, cy - 0.01, cy + 0.01, 0, 0.42)


def dog(K, n, x, y, lying=True, m=None):
    C = M8(K); m = m or C.fur
    if lying:
        bx(K, n + '_body', m, x - 0.36, x + 0.36, y - 0.17, y + 0.17, 0.0, 0.26)
        bx(K, n + '_head', m, x + 0.3, x + 0.56, y - 0.12, y + 0.12, 0.02, 0.26)
        bx(K, n + '_snout', C.fur_dk, x + 0.54, x + 0.68, y - 0.06, y + 0.06, 0.02, 0.12)
        for sy in (-0.08, 0.08): bx(K, n + '_ear', C.fur_dk, x + 0.34, x + 0.42, y + sy - 0.03, y + sy + 0.03, 0.24, 0.32)
        rod(K, n + '_tail', m, (x - 0.36, y, 0.12), (x - 0.7, y + 0.15, 0.04), 0.04)
    else:
        bx(K, n + '_body', m, x - 0.36, x + 0.36, y - 0.15, y + 0.15, 0.36, 0.66)
        for sx in (-0.28, 0.28):
            for sy in (-0.1, 0.1): bx(K, n + '_leg', m, x + sx - 0.04, x + sx + 0.04, y + sy - 0.04, y + sy + 0.04, 0.0, 0.38)
        bx(K, n + '_head', m, x + 0.32, x + 0.56, y - 0.11, y + 0.11, 0.6, 0.84)
        bx(K, n + '_snout', C.fur_dk, x + 0.54, x + 0.7, y - 0.06, y + 0.06, 0.62, 0.74)
        for sy in (-0.08, 0.08): bx(K, n + '_ear', C.fur_dk, x + 0.36, x + 0.44, y + sy - 0.03, y + sy + 0.03, 0.82, 0.94)
        rod(K, n + '_tail', m, (x - 0.36, y, 0.6), (x - 0.62, y, 0.86), 0.035)


def kennel(K, n, x0, yf, W, D, h):
    """THE KENNEL: chain-link runs on a slab (three, two in the smaller one), a doghouse in each, bowls, two dogs; the dog on the gate
    post; the camera"""
    import bohemia_cook_every_town_its_own_screen_10_25_26 as V
    C = M8(K); x1 = x0 + W; y1 = yf + D; N = 3 if W >= 5.0 else 2
    bx(K, n + '_slab', K.concrete, x0 - 0.1, x1 + 0.1, yf - 0.1, y1 + 0.1, 0.0, 0.08)
    V.fence_fast(K, n + '_back', x0, x1, y1, h); V.fence_fast(K, n + '_front', x0, x1, yf, h)
    for k in range(N + 1):
        x = x0 + W * k / N
        V.wires(K, '%s_div%d' % (n, k), K.mm['trim'], [((x, yf + j * 0.12, 0.08), (x, yf + j * 0.12 + 0.12, h)) for j in range(int(D / 0.12))] +
                [((x, yf + j * 0.12 + 0.12, 0.08), (x, yf + j * 0.12, h)) for j in range(int(D / 0.12))], 0.005)
        cyl(K, '%s_post%d' % (n, k), K.mm['trim'], 0.04, h + 0.05, (x, yf, (h + 0.05) / 2), v=8)
    rnd = K.rnd; rnd_state = rnd.getstate()
    for k in range(N):
        cx = x0 + W * (k + 0.5) / N
        doghouse(K, '%s_house%d' % (n, k), cx + 0.3, y1 - 1.15)
        cyl(K, '%s_bowl%d' % (n, k), C.steelb, 0.14, 0.07, (cx - 0.45, yf + 0.5, 0.11), v=12)
        if k != 1 or N == 2: dog(K, '%s_dog%d' % (n, k), cx - 0.25, yf + 1.1, lying=(k == 0), m=C.fur if k == 0 else C.fur_dk)
    rnd.setstate(rnd_state)
    for k in range(2): bx(K, '%s_sack%d' % (n, k), C.cardboard, x1 + 0.15, x1 + 0.75, yf + 0.2 + k * 0.5, yf + 0.65 + k * 0.5, 0.0, 0.3 - k * 0.05)
    pole_sign(K, n + '_sign', 'dogs', x0 - 0.35, yf - 0.05, h=2.1, w=1.2)
    cyl(K, n + '_cam_post', C.steelb, 0.05, 2.1, (x1 + 0.3, y1, 1.05), v=8)                   # the camera watching the runs (510(g)), low: nothing behind it hidden
    bx(K, n + '_cam', C.cream, x1 + 0.05, x1 + 0.45, y1 - 0.45, y1 + 0.05, 1.98, 2.2)
    slab(K, n + '_cam_eye', C.eye, x1 + 0.25, 2.09, 0.07, 0.07, y1 - 0.45, 0.03)


def yard(K, n, x0, yf, W, D, h):
    """THE YARD IS A BUILDING (WORLD 29 12/6/26, VAMILY rule 546(d), Paolo 12/6: 'this guy didn't even have a building... I didn't
    even know this was in the game'; research and design records/BOHEMIA_WORLD_29_THE_TRAINING_YARD_RESEARCH_AND_DESIGN_12_6_26.md).
    MEASURED: COOK EIGHT's yard was an open pen (sand, a post-and-rail fence, tyre dummies, targets): furniture in the square, its only
    sign a 0.8 m target on a post; seen upright on his phone it was nothing a shop.
    NOW a steel shipping container fitted out as a gym stands at the back of the ground (Las Vegas built a whole street of shops from
    them, the Downtown Container Park; Battle Brothers' training hall is a building of the town): a 20-foot box where the ground is
    wide enough, else a 10-foot; its street side cut open under a roll-up shutter left half up, a heavy bag hanging inside, a
    mirror on the back wall, a bench; on its roof the yard's sign, the man-shaped target on a board, its bullseye lit at night. Where
    the ground is deeper than the box, the drill sand in front of it with a tyre dummy and the dummy with a television for a head
    (analog horror: snow on its screen at night). The box keeps the ground's own footprint, so the found spot, its door and every walk
    check stand; its height is EXTRA's"""
    import bohemia_cook_every_town_its_own_screen_10_25_26 as V
    C = M8(K); x1 = x0 + W; y1 = yf + D; bpy = K.bpy
    paint = V.hexmat(bpy, 'w29_container', (128, 60, 44)); roofp = V.hexmat(bpy, 'w29_container_roof', (104, 54, 42))   # a container's rust red, the roof a step darker: the sun bleaches a pale roof to the concrete's white (measured on the quick render)
    shut = V.hexmat(bpy, 'w29_shutter', (128, 130, 128)); inside = V.hexmat(bpy, 'w29_inside', (34, 32, 30)); bag = V.hexmat(bpy, 'w29_bag', V.faded('#6a2a24', 0.3))
    Lc = 6.058 if W >= 6.3 else min(2.991, W - 0.1)                                # a 20-foot box, else a 10-foot (the corner's 3.3 m)
    Dc = min(2.438, D - 0.06); Hc = 2.591
    cx0 = x0 + (W - Lc) / 2 if (W >= 6.3 or W < 3.6) else x0 + 0.1                 # a 10-foot box in a wider ground stands at its left
    cx1 = cx0 + Lc; cyb = y1 - 0.03; cyf = cyb - Dc                                # its street side at cyf
    front = cyf - yf                                                               # the drill ground in front of it
    if front > 0.3 or (cx0 - x0 > 0.3) or (x1 - cx1 > 0.3): bx(K, n + '_sand', C.sand, x0, x1, yf, y1, 0.0, 0.05)
    # the box: floor, back wall, the two ends, the roof; the frame's corner posts and rails
    bx(K, n + '_floor', K.dark, cx0, cx1, cyf, cyb, 0.0, 0.16)                       # a rubber mat floor: the opening reads dark from the street
    bx(K, n + '_back', paint, cx0, cx1, cyb - 0.04, cyb, 0.16, Hc - 0.1)
    for e, xa in (('l', cx0), ('r', cx1 - 0.04)): bx(K, n + '_end' + e, paint, xa, xa + 0.04, cyf, cyb, 0.16, Hc - 0.1)
    bx(K, n + '_roof', roofp, cx0, cx1, cyf, cyb, Hc - 0.1, Hc)
    for k in range(int(Lc / 0.6)):                                                 # the roof's shallow ribs, across
        xr = cx0 + 0.3 + k * 0.6
        if xr < cx1 - 0.2: bx(K, '%s_rrib%d' % (n, k), paint, xr - 0.04, xr + 0.04, cyf + 0.08, cyb - 0.08, Hc, Hc + 0.025)
    for sx in (cx0, cx1 - 0.16):
        bx(K, n + '_post', paint, sx, sx + 0.16, cyf, cyf + 0.16, 0.0, Hc)
        bx(K, n + '_cast', C.steelb, sx, sx + 0.16, cyf - 0.01, cyf + 0.17, Hc - 0.12, Hc)
    bx(K, n + '_sill', paint, cx0, cx1, cyf, cyf + 0.12, 0.0, 0.16)
    # the street side: the roll-up shutter left half up (its slats), the header and the roll's box over it
    zs = 1.7 if Lc > 3.5 else 1.75
    bx(K, n + '_shutter', shut, cx0 + 0.16, cx1 - 0.16, cyf + 0.02, cyf + 0.06, zs, Hc - 0.2)
    for k in range(int((Hc - 0.2 - zs) / 0.11)): bx(K, '%s_slat%d' % (n, k), C.ink, cx0 + 0.16, cx1 - 0.16, cyf + 0.005, cyf + 0.02, zs + 0.1 + k * 0.11, zs + 0.115 + k * 0.11)
    bx(K, n + '_shutbar', C.steelb, cx0 + 0.16, cx1 - 0.16, cyf - 0.02, cyf + 0.03, zs - 0.05, zs)
    bx(K, n + '_header', paint, cx0, cx1, cyf, cyf + 0.12, Hc - 0.2, Hc)
    # inside, seen under the shutter: the heavy bag on its chain from the roof beam, the mirror, the bench
    bx_ = cx0 + Lc * (0.3 if Lc > 3.5 else 0.36); by_ = cyf + 0.42                 # just inside the opening, where the camera sees it under the shutter (measured: deeper in, the roof hid it)
    rod(K, n + '_chain', C.steelb, (bx_, by_, Hc - 0.12), (bx_, by_, 1.55), 0.015)
    cyl(K, n + '_bag', bag, 0.19, 0.95, (bx_, by_, 1.05), v=14)
    cyl(K, n + '_bagtop', C.ink, 0.2, 0.05, (bx_, by_, 1.54), v=14)
    slab(K, n + '_mirror', C.glass, cx0 + Lc * 0.7, 1.25, min(1.4, Lc * 0.3), 1.0, cyb - 0.06, 0.02)
    bulb = C.night('w29_bulb', (70, 64, 56), (255, 196, 120))                     # one bulb on its flex under the roof: somebody drills here at night
    rod(K, n + '_flex', C.ink, (cx0 + Lc * 0.55, cyf + 0.5, Hc - 0.1), (cx0 + Lc * 0.55, cyf + 0.5, 2.05), 0.01)
    cyl(K, n + '_bulb', bulb, 0.06, 0.1, (cx0 + Lc * 0.55, cyf + 0.5, 2.0), v=10)
    bx(K, n + '_bench', K.wood, cx0 + Lc * 0.56, cx0 + Lc * 0.86, cyb - 0.5, cyb - 0.18, 0.16, 0.5)
    # the sign on the roof: the man-shaped target on its board (COOK EIGHT's yard sign), propped on two legs, its bullseye lit at night
    sw = 1.3 if Lc > 3.5 else 0.9; sh = SH['train'] * sw; scx = (cx0 + cx1) / 2; sy = cyf + 0.35; sz = Hc + 0.12 + sh / 2
    for lx in (-0.32, 0.32): rod(K, n + '_sleg', C.steelb, (scx + lx * sw, sy + 0.6, Hc), (scx + lx * sw, sy + 0.04, sz + sh * 0.3), 0.025)
    sign_train(K, n + '_rsign', scx, sz, sw, sy)
    slab(K, n + '_eye', C.eye, scx, sz - 0.2 * sw / 1.2, 0.1 * sw, 0.1 * sw, sy - 0.08, 0.02)
    if front < 0.9: return                                                         # the corner: the box is the yard
    # the drill sand in front: a tyre dummy at one end, the dummy with a television for a head at the other, the tyre run between
    xd = x0 + 0.45; yd = yf + min(front * 0.5, 0.8)
    cyl(K, n + '_dpost', K.wood, 0.07, 1.8, (xd, yd, 0.9), v=8)
    for j in range(3): cyl(K, '%s_dtyre%d' % (n, j), K.dark, 0.28, 0.2, (xd, yd, 0.55 + j * 0.24), v=12)
    rod(K, n + '_darm', K.wood, (xd - 0.45, yd, 1.35), (xd + 0.45, yd, 1.25), 0.04)
    xt = x1 - 0.5
    cyl(K, n + '_tvpost', K.wood, 0.07, 1.4, (xt, yd, 0.7), v=8)
    bx(K, n + '_tvbody', C.cardboard, xt - 0.22, xt + 0.22, yd - 0.14, yd + 0.14, 0.8, 1.45)
    bx(K, n + '_tv', C.ink, xt - 0.27, xt + 0.27, yd - 0.25, yd + 0.2, 1.45, 1.92)
    slab(K, n + '_tvglass', C.snow, xt, 1.68, 0.4, 0.32, yd - 0.25, 0.02)
    if W >= 6.3:
        for k in range(3): cyl(K, '%s_run%d' % (n, k), K.dark, 0.3, 0.16, (x0 + 1.5 + k * 0.75, yf + 0.35 + (k % 2) * 0.4, 0.08), v=12)


def pit_ground(K, n, x0, yf, W, D, h):
    """THE PIT'S GROUND (ARENA THREE, rule 548(a)): the whole of the pit's picture as one box nobody else stands in, measured like every
    thing (its box is the walk's block and the screen's place for the pit) and never drawn: the town under it renders as clear ground,
    and the screen lays the pit there (slices/bohemia_arena_town.js)"""
    bpy = K.bpy; before = set(bpy.context.scene.objects)
    bx(K, n + '_ground', K.concrete, x0, x0 + W, yf, yf + D, 0.0, h)
    for o in bpy.context.scene.objects:
        if o not in before: o.hide_render = True


BUILD = {'dogs': kennel, 'train': yard, 'arena': pit_ground}


# ---- where a role is in a scene ---------------------------------------------------------------------------------------------
def role_things(town, pl, comp):
    """role -> (thing name, root) for the buildings and tents that ARE a shop in this composition (the composers' own names)"""
    import bohemia_cook_every_town_tall_and_wide_10_26_26 as T
    import bohemia_cook_every_town_wide_relaid_10_26_26 as WR
    tier, name = town['tier'], town['name']
    TH = (WR.THING_W if comp == 'wide' else T.THING).get(name, {})
    want = {'clinic': (23.0, 39.5) if comp == 'wide' else (23.0, 43.5), 'barber': (34.2, 25.6) if comp == 'wide' else (34.2, 29.6)}
    roles = {'town': ('bar', 'smith', 'armourer', 'barber', 'clinic'), 'fortress': ('barber', 'clinic'), 'camp': ('barber', 'clinic')}[tier]
    out = {}
    for r in roles:
        nm = TH.get(r, r); c = [(n_, root) for n_, root, w in pl.things if n_ == nm]
        if not c: continue
        if len(c) > 1 and r in want:
            c.sort(key=lambda t: (lambda b: abs((b[0][0] + b[1][0]) / 2 - want[r][0]) + abs(b[0][1] - want[r][1]))(bounds(pl, t[1])))
        out[r] = c[0]
    return out


def bounds(pl, root):
    objs = [o for o in root.children_recursive if o.type == 'MESH']
    return pl._bounds(objs) if objs else ([0, 0, 0], [-1, -1, -1])


SIGNS_SEEN = os.path.join(R, 'records/target/cook_town_screens/cook8/signs.json')
_SIGNS = {}
def sign_seen(town, comp, job, cx, cz, sw, sh, yf):
    """WORLD 29 12/6 (WORLD 26's NEXT (2), rule 545): where a wall sign hangs on the picture, in the composition's own frame (the wide
    town without its EXT, the upright as shipped), so the town screen's dead-signs tool knows a shut shop's sign exactly (a fortress's
    barber shares its front with the gun shop: its board was guessed, and missed)"""
    import bohemia_cook_every_town_tall_and_wide_10_26_26 as T
    W, H = frame(comp if comp in ('wide', 'tall') else 'wide')
    a = T.proj(cx - sw / 2, yf, cz + sh / 2, W, H); b = T.proj(cx + sw / 2, yf, cz - sh / 2, W, H)
    _SIGNS.setdefault(town['name'], {}).setdefault(comp, {})[job] = [int(a[0]), int(a[1]), int(math.ceil(b[0])), int(math.ceil(b[1]))]


def signs_save(name):
    """the signs this run hung in this town, both compositions it laid, into the one record (each town and shape its own entry)"""
    got = _SIGNS.get(name)
    if not got: return
    s = json.load(open(SIGNS_SEEN)) if os.path.exists(SIGNS_SEEN) else {'_about': 'WORLD 29 12/6: every wall sign COOK EIGHT\'s dress() hung, as a box on the picture in the composition\'s own frame (wide: the town frame, add whole.ext; tall: as shipped). Written by tools/bohemia_cook8_the_shops_read_12_4_26.py at each render, read by tools/bohemia_world26_the_dead_signs.py'}
    for comp, v in got.items(): s.setdefault(name, {})[comp] = v
    json.dump(s, open(SIGNS_SEEN, 'w'), indent=1, sort_keys=True)


def dress(town, pl, K, comp):
    """every shop's front: its sign on its wall and its salvage on its roof (pieces of the picture the walk never measures: a sign
    4 cm proud of a wall moved Church's upright gun shop's step one pixel under the phone, 12/4), and its two props at the facade's
    ends (each a thing the walk goes round)"""
    import bohemia_cook_every_town_its_own_screen_10_25_26 as V
    tier, rnd = town['tier'], random.Random('cook8:' + town['name'] + ':' + comp)
    RT = role_things(town, pl, comp); done = set()
    for r, (nm, root) in RT.items():
        lo, hi = bounds(pl, root)
        if hi[0] < lo[0]: continue
        x0, x1, yf, H, D = lo[0], hi[0], lo[1], hi[2], hi[1] - lo[1]
        if town['name'] == 'Blues' and nm == 'bld_warehouse':          # the co-op's hall is the barber and the doctor, its two halves
            mx = (x0 + x1) / 2; x0, x1 = (x0, mx) if r == 'barber' else (mx, x1)
        w = x1 - x0; key = id(root)
        body = [o for o in root.children_recursive if o.type == 'MESH' and o.name.split('.')[0].endswith('_body')]
        hb = pl._bounds(body)[1][2] if body else None                 # a block's own wall top (its parapet and plant above it)
        tall = H >= 6.5 and nm not in ('tent', 'shed', 'container', 'bld_warehouse', 'hoop_a') and not nm.startswith('bld_ranch')
        walled = tall or (hb is not None and hb >= 3.6)                # a sign hangs on the wall; never on a roof (it would hide what stands behind)
        jobs = [r]
        if tier == 'fortress': jobs = [r, 'smith' if r == 'barber' else 'armourer']
        for j, job in enumerate(jobs):
            sw = min({'smith': 4.0, 'arms': 4.0, 'barber': 3.0, 'bar': 2.4, 'armourer': 3.0}.get(job, 1.9), 0.46 * w) if job != 'clinic' else min(1.9, 0.34 * w)
            sh = SH[job] * sw
            if walled:                                     # on the facade: the shop's own floor (a fortress: the upper trade high, its ground-floor trade low)
                if tier == 'fortress' and j == 0: cz = min(H - 1.6, 7.2); cx = x0 + w * 0.5
                elif tier == 'fortress': cz = 4.6; cx = x0 + w * (0.28 if job == 'smith' else 0.72)
                else: cz = 4.7; cx = x0 + w * 0.5
                if hb is not None: cz = min(cz, hb - 0.15 - sh / 2)   # under its own wall's top, over its door
                pl.here('sign_' + job, SIGNS[job], K, '%s_sign_%s' % (nm, job), cx, cz, sw, yf - 0.01, walk=False)
                sign_seen(town, comp, job, cx, cz, sw, sh, yf)
            else:                                          # tents, sheds, shacks, the ranch houses: NO SIGN ON A POST (SLOP HUNT TOWNS 12/15, rule 634,
                # screen law 13: the clinic's cross on a black board on a black stick was the look he said never again); the shop reads by its
                # own things (the barber's chair and pole, PROPS below), and the clinic by the medic's crate at its door (medic_crate)
                px = (x0 + 0.35) if j == 0 else (x1 - 0.35)
                if job == 'clinic': pl.here('crate_' + job, medic_crate, K, 'crate_' + job, px, yf - 0.35)
            if key not in done and tall and D > 2.5 and tier != 'camp':
                pl.here('salvage_' + nm, salvage_roof, K, nm + '_salvage', x0, x1, yf, D, H - 0.7 if H > 5 else H, rnd, walk=False); done.add(key)
            if j == 0 or tier == 'fortress':
                fn = PROPS[job]
                for sd in ((-1, 1) if j == 0 else (1,)):
                    if REACH[job][0 if sd < 0 else 1] > 0.3 * w: continue    # a prop stays in its end of the front, never before the door
                    x = x0 + 0.15 if sd < 0 else x1 - 0.15
                    pl.here('front_%s_%s' % (job, 'l' if sd < 0 else 'r'), fn, K, 'front_' + job, x, yf, sd)
    for gr in ('bar', 'arms'):                                          # a tapped patch of ground: its sign on a post at its back, its props at the sides
        b = pl.boxes.get(gr)
        if not b or gr in RT: continue
        x0, x1, y0, y1 = b[0], b[1], b[2], b[3]
        # SLOP HUNT TOWNS 12/15: no sign on a post at its back (the bar is its plank, drums and bottles, slices/bohemia_place_spots.js; the gun
        # patch its props)
        pl.here('front_%s_r' % gr, PROPS['smith' if gr == 'arms' else 'bar'], K, 'front_' + gr, x1 + 0.3, y1 + 0.9, -1)


# ---- the kennel's and the yard's spots ----------------------------------------------------------------------------------------
def frame(comp):
    import bohemia_cook_every_town_its_own_screen_10_25_26 as V
    import bohemia_cook_every_town_tall_and_wide_10_26_26 as T
    return (V.PW, V.PH) if comp == 'wide' else (T.TW, T.TH)


def pbox(comp, x0, x1, y0, y1, h):
    import bohemia_cook_every_town_tall_and_wide_10_26_26 as T
    W, H = frame(comp); return T.gbox(x0, x1, y0, y1, h, W, H)


def hit(a, b, m=0):
    return not (a[2] + m < b[0] or a[0] - m > b[2] or a[3] + m < b[1] or a[1] - m > b[3])


def check(town, pl, comp):
    """the composer's own checks on the scene as it stands (doors from both ends, the phone's corner, the step), plus the screen's
    own townOk (every door within 120 px of ground he can stand on, slices/BOHEMIA_SETTLEMENT_SCREEN.html townOk)"""
    import bohemia_cook_every_town_tall_and_wide_10_26_26 as T
    import bohemia_cook_every_town_wide_relaid_10_26_26 as WR
    outs = T.TallTown.outlines(pl); meta = {'outlines': outs, 'boxes': pl.boxes}
    bad = WR.check_wide(town, meta) if comp == 'wide' else T.check_layout(town, meta)   # a sided place keeps off its own drawing's corner (T.SIDED_TAPS)
    if comp == 'tall':
        import bohemia_four_layouts_tall_render_10_27_26 as T4
        for k in pl.boxes:
            if k in EXTRA and T4.in_pad_any(pbox(comp, *pl.boxes[k])): bad.append('pad ' + k)
    hot, boxes = (WR.taps_wide if comp == 'wide' else T.taps_tall)(town, meta)
    doors = T.doors_of(hot, boxes, town['tier']); W, H = frame(comp)
    bad += ['townOk ' + k for k in town_ok(W, H, [o['box'] for o in outs if o['h'] >= 0.45], doors)]
    return bad


def town_ok(W, H, bl, doors):
    def hitp(x, y):
        if x < 12 or y < 12 or x > W - 12 or y > H - 6: return True
        return any(x > b[0] - 16 and x < b[2] + 16 and y > b[1] and y < b[3] + 6 for b in bl)
    def near(x, y):
        if not hitp(x, y): return 0
        for r in range(8, 121, 8):
            for a in range(32):
                t = a / 32 * math.pi * 2
                if not hitp(x + math.cos(t) * r, y + math.sin(t) * r * .7): return r
        return 999
    return [k for k, p in doors.items() if k not in ('lot', 'build') and near(p[0], p[1]) > 120]


def place_extras(town, pl, K, comp, spots, finding):
    """the kennel and the yard where this town has them. FINDING (the spots pass): the best free spot that passes every check, the
    full size first and then the smaller one, the scenery it stands in place of counted against it; a place that fits nowhere is named
    and left out. RENDERING: only a place found in BOTH compositions, at its own spot and size (rule 220: the same town both ways)"""
    mine = spots.get(town['name'], {})
    # the pit first, the biggest (the yard is found after it: sideways the Mob's cars go for it); upright the yard keeps the strip
    # between the phone's corners COOK NINE gave it and the pit takes the corner each drawing's phone leaves open
    order = (('train', YARD_IN), ('arena', ARENA_IN), ('dogs', KENNEL_IN)) if comp == 'tall' else (('arena', ARENA_IN), ('train', YARD_IN), ('dogs', KENNEL_IN))
    if finding: want = [k for k, ins in order if town['name'] in ins]
    else:
        has = lambda c, b: any(base_key(k) == b for k in (mine.get(c) or {}))
        want = [k for k, _ in order if has('wide', k) and has('tall', k)]
    want = [kk for k in want for kk in ((SIDED[k] if comp == 'tall' and k in SIDED else ((k, None),)))]   # (key, the phone's side it keeps off) 
    got = {}
    if not want: return got
    base = set(check(town, pl, comp))                    # what already failed before the kennel or the yard (never the new place's to fix)
    if base: print('  %s %s: before the kennel and the yard: %s' % (town['name'], comp, sorted(base)[:4]), flush=True)
    for key, phone in want:
        bk = base_key(key); nm, sizes, h = EXTRA[bk]; mg = MARGIN.get(bk, MARGIN0); ev_re = EVICT_BY.get(bk, EVICT)
        cands = [tuple((mine.get(comp) or {})[key])] if not finding else [c for wd in sizes for c in candidates(town, pl, comp, wd[0], wd[1], h, mg, ev_re, phone)[:12]]
        placed = None
        for (x0, yf, w, d, _ev) in cands:
            b = pbox(comp, x0 - mg[0], x0 + w + mg[1], yf - mg[2], yf + d + mg[3], h + mg[4])
            evict = [t for t in pl.things if ev_re.match(t[0]) and (lambda bb: bb is not None and hit(bb, b, 6))(thing_px(pl, t[1], comp))]
            hidden = []
            for t in evict:
                for o in [t[1]] + list(t[1].children_recursive): o.hide_render = True; hidden.append(o)
                pl.things.remove(t)
            n0 = len(pl.things)
            pl.here(nm, BUILD[bk], K, nm, x0, yf, w, d, h)   # upright both corners' ground is 'the_pit', the wide's name (THE SAME BUILDINGS)
            pl.boxes[key] = (round(x0, 2), round(x0 + w, 2), round(yf, 2), round(yf + d, 2), h)
            bad = sorted(set(check(town, pl, comp)) - base)
            if not bad:
                placed = (x0, yf, w, d); got[key] = [round(x0, 2), round(yf, 2), w, d, [t[0] for t in evict]]
                for o in hidden: delete(pl, o)
                break
            if not finding or os.environ.get('COOK8_WHY'): print('  %s %s: the %s spot (%.2f, %.2f) fails: %s' % (town['name'], comp, key, x0, yf, bad[:3]), flush=True)
            for t in pl.things[n0:]: remove_thing(pl, t)
            del pl.things[n0:]; pl.boxes.pop(key, None)
            for t in evict: pl.things.append(t)
            for o in hidden: o.hide_render = False
        if placed is None:
            if not finding:                                  # named and not drawn; the batch goes on to the next town
                import bohemia_cook_every_town_tall_and_wide_10_26_26 as T
                raise T.LayoutBad('COOK8 %s %s: the %s fails where it was found' % (town['name'], comp, key))
            print('  %s %s: NO SPOT for the %s (%d tried)' % (town['name'], comp, nm, len(cands)), flush=True); continue
        print('  %s %s: the %s at %s, in place of %s' % (town['name'], comp, nm, placed, got[key][4] or 'nothing'), flush=True)
    return got


def delete(pl, o):
    if o in pl.meshes: pl.meshes.remove(o)
    try: pl.bpy.data.objects.remove(o, do_unlink=True)
    except Exception: pass


def remove_thing(pl, t):
    for o in list(t[1].children_recursive) + [t[1]]: delete(pl, o)
    if t[1] in pl.roots: pl.roots.remove(t[1])


def thing_px(pl, root, comp):
    lo, hi = bounds(pl, root)
    if hi[0] < lo[0]: return None
    return pbox(comp, lo[0], hi[0], lo[1], hi[1], hi[2])


def candidates(town, pl, comp, w, d, h, mg=MARGIN0, ev_re=EVICT, phone=None):
    """free spots, best first: clear of every thing (the scenery it may stand in place of aside, each counted against the spot), of
    every tap's ground and the walk in front of every shop, of both phone corners, inside the town's own frame; the best is nearest
    the open middle and moves the least scenery"""
    import bohemia_cook_every_town_tall_and_wide_10_26_26 as T
    import bohemia_cook_every_town_its_own_screen_10_25_26 as V
    W, H = frame(comp)
    occ, soft = [], []
    taps = {'stall', 'posts', 'board', 'barber', 'clinic', 'smith', 'armourer', 'bar'} | set(T.THING.get(town['name'], {}).values())
    for n_, root, walk in pl.things:
        b = thing_px(pl, root, comp)
        if b is None or not walk: continue
        if ev_re.match(n_): soft.append(b); continue
        occ.append([b[0] - 8, b[1] - 4, b[2] + 8, b[3] + 10])
        if n_ in taps: occ.append([b[0], b[3] - 20, b[2], b[3] + 40])           # the walk in front of a shop (the real check walks it)
    for k, v in pl.boxes.items(): b = pbox(comp, *v); occ.append([b[0] - 6, b[1] - 6, b[2] + 6, b[3] + 6])
    st = 0.5 if mg == MARGIN0 else 0.25                    # a place with no margin of its own (the pit) is tried on a finer step, a tenth across
    xl = 30.0 - W / 2 / V.PPM; xs = np.arange(xl + mg[0] + 0.1, xl + W / V.PPM - w - mg[1] - 0.3, st if mg == MARGIN0 else 0.1)   # 0.6 and 1.2 in from the frame for the kennel and the yard, as before
    y_lo = 12.5 if comp == 'wide' else 1.0; y_hi = 46.0 if comp == 'wide' else 57.0
    ys = np.arange(y_lo, y_hi - d, st)
    mid = (30.0, {'town': 27.0, 'fortress': 30.0, 'camp': 28.0}[town['tier']] if comp == 'wide' else 30.0)
    out = []
    for x0 in xs:
        for yf in ys:
            b = pbox(comp, x0 - mg[0], x0 + w + mg[1], yf - mg[2], yf + d + mg[3], h + mg[4])
            if b[0] < 8 or b[2] > W - 8 or b[1] < 4 or b[3] > H - 8: continue
            door = ((b[0] + b[2]) / 2, b[3] + 10)
            if phone:                                          # a sided place keeps off the one corner its drawing's phone covers
                import bohemia_four_layouts_tall_render_10_27_26 as T4
                top, sh = T.ZONE[comp]; mid = ((b[0] + b[2]) / 2, (b[1] + b[3]) / 2)
                under = lambda p: p[1] > top * H and (p[0] < sh * W if phone == 'left' else p[0] > (1 - sh) * W)
                if under(mid) or under(door): continue
                if b[3] > T4.PADTOP and ((phone == 'left' and b[0] < T4.PADX) or (phone == 'right' and b[2] > W - T4.PADX)): continue
            else:
                if not T.corner_clear(b, W, H, comp): continue
                if T.in_zone(door, comp, W, H): continue
                if comp == 'tall':
                    import bohemia_four_layouts_tall_render_10_27_26 as T4
                    if T4.in_pad_any(b): continue
            if any(hit(b, o) for o in occ): continue
            ev = sum(1 for o in soft if hit(b, o, 6))
            out.append((math.hypot(x0 + w / 2 - mid[0], (yf - mid[1]) * 1.4) + 6.0 * ev, round(float(x0), 2), round(float(yf), 2), ev))
    out.sort()
    if os.environ.get('COOK8_WHY'): print('  candidates %s %.1f x %.1f (phone %s): %d' % (comp, w, d, phone, len(out)), flush=True)
    return [(x, y, w, d, ev) for _, x, y, ev in out]


# ---- the hooks: one step after the composers' layout, the taps that carry the new boxes ---------------------------------------
_SPOTS = {}
_PLACED = {}
FINDING = [False]


def patch(comp):
    """after the wide re-lay (WR.patch_wide) or the upright layout (T.patch_tall): V.layout dresses and places; the taps carry the
    kennel's and the yard's boxes (the screen does not open them yet: ORDER and RL leave them out, RUN TWO wires them)"""
    global COMP
    COMP = comp
    _sided_taps()
    import bohemia_cook_every_town_its_own_screen_10_25_26 as V
    import bohemia_cook_every_town_tall_and_wide_10_26_26 as T
    import bohemia_cook_every_town_wide_relaid_10_26_26 as WR
    lay = V.layout
    if getattr(lay, '_cook8', False): return
    def layout(town, pl, K):
        lay(town, pl, K)
        dress(town, pl, K, COMP)
        _PLACED[town['name']] = place_extras(town, pl, K, COMP, _SPOTS, FINDING[0])
    layout._cook8 = True; V.layout = layout
    for mod, fn, conv in ((WR, 'taps_wide', 'wide'), (T, 'taps_tall', 'tall')):
        f0 = getattr(mod, fn)
        if getattr(f0, '_cook8', False): continue
        def taps(town, meta, _f0=f0, _conv=conv):
            hot, boxes = _f0(town, meta)
            sd = meta.get('side')                          # an upright drawing's phone side
            for k, v in (meta.get('boxes') or {}).items():
                if base_key(k) in EXTRA:
                    W, H = (V.PW, V.PH) if _conv == 'wide' else (T.TW, T.TH)
                    kk = k
                    if k in ('arena_l', 'arena_r') and sd:     # the drawing's own pit, opposite its phone; the other corner's ground is the phone's
                        if (k == 'arena_l') != (sd in ('right', 'plain')): continue   # the plain upright is the screen's default side's (right: townComp)
                        kk = 'arena'
                    boxes[kk] = T.gbox(*v, W=W, H=H) if _conv == 'tall' else T.gbox(*v, W=WR.WW, H=WR.WH)
            return hot, boxes
        taps._cook8 = True; setattr(mod, fn, taps)


# ---- the drivers --------------------------------------------------------------------------------------------------------------
def towns_wanted(args):
    import bohemia_cook_every_town_its_own_screen_10_25_26 as V
    want = [x for x in args if not x.startswith('--')]
    return [t for t in V.towns() if not want or t['name'] in want or t['slug'] in want]


def seed_of(town): return int(hashlib.sha1(('town:' + town['name']).encode()).hexdigest()[:6], 16) % 9973


def load_spots():
    _SPOTS.clear()
    if os.path.exists(SPOTS): _SPOTS.update(json.load(open(SPOTS)))
    return _SPOTS


def save_spots(name, comp, got):
    import fcntl                                             # the two compositions are found side by side: one writer at a time
    os.makedirs(os.path.dirname(SPOTS), exist_ok=True)
    with open('/tmp/bohemia_cook8_spots.lock', 'w') as lk:
        fcntl.flock(lk, fcntl.LOCK_EX)
        s = json.load(open(SPOTS)) if os.path.exists(SPOTS) else {}
        s.setdefault(name, {})[comp] = got
        json.dump(s, open(SPOTS, 'w'), indent=1, sort_keys=True)


def spots(comp, TT):
    """the scene laid as the render lays it (the same seed, plan, layout, dress and fill), nothing rendered: the kennel's and the
    yard's spots found and checked, and every check of the composition named, before the long render"""
    import bpy
    import bohemia_cook_every_town_its_own_screen_10_25_26 as V
    import bohemia_cook_every_town_tall_and_wide_10_26_26 as T
    import bohemia_cook_every_town_wide_relaid_10_26_26 as WR
    import bohemia_cook_model_props as P
    import bohemia_cook_model_buildings as BLD
    import bohemia_cook_the_floor_not_final_10_20_26 as NF
    if comp == 'wide': WR.patch_wide(); Place = WR.WideTown
    else: T.patch_tall(); Place = T.TallTown
    patch(comp); FINDING[0] = True
    for town in TT:
        seed = seed_of(town); rnd = random.Random(seed)
        bpy.ops.wm.read_factory_settings(use_empty=True)
        NF.LEDGER.clear(); NF.LEDGER.update(bid='settle.' + town['slug'], seed=seed % 97)
        V.plan(town, rnd)
        K = V.Kit(bpy, P, BLD, town, rnd); pl = Place(bpy, P, rnd)
        if comp == 'tall':
            import bohemia_four_layouts_tall_render_10_27_26 as T4
            T4.LOT[0] = 0
        V.layout(town, pl, K)
        V.fill(town, pl, K, 14 if town['tier'] != 'camp' else 18)
        bad = check(town, pl, comp)
        save_spots(town['name'], comp, _PLACED.get(town['name'], {}))
        print('  SPOTS %-11s %s %s | %s' % (town['name'], comp, _PLACED.get(town['name'], {}), bad or 'every check green'), flush=True)


def render_wide(TT, quick=False):
    import bohemia_run5_the_town_drawn_whole_11_6_26 as R5
    import bohemia_cook_every_town_wide_relaid_10_26_26 as WR
    R5.OUT = OUT8; load_spots(); WR.patch_wide(); patch('wide'); json.dump = WR._dumpw
    for town in TT:
        WR._LASTW['town'] = town
        try: d, nn = R5.render_wide(town, quick=quick); print('  rendered wide', town['name'], d, nn, flush=True); signs_save(town['name']) if not quick else None
        except WR.T.LayoutBad as ex: print('  NOT RENDERED', town['name'], str(ex), flush=True)
    WR._LASTW['town'] = None; json.dump = WR._orig_dump


class _Gone:
    """clear_corners' bpy for a dry run: what it would delete is written down, never deleted (the scene is built once)"""
    def __init__(s): s.gone = []; s.data = s; s.objects = s
    def remove(s, o, do_unlink=True): s.gone.append(o)


def render_tall3(town, quick=False, nights_only=False):
    """THE UPRIGHT TOWN BUILT ONCE, DRAWN THREE WAYS: RUN FIVE's render_tall line for line (the plan, the ground continued south,
    the layout, the fill, the light, the camera), but the corners are cleared as a dry run per side before the ground is built
    (what goes is hidden, what moves is moved, each its own render) instead of the whole scene being built again per side"""
    import bpy, mathutils
    import bohemia_run5_the_town_drawn_whole_11_6_26 as R5
    import bohemia_cook_every_town_its_own_screen_10_25_26 as V
    import bohemia_cook_every_town_tall_and_wide_10_26_26 as T
    import bohemia_four_layouts_tall_render_10_27_26 as T4
    import bohemia_cook_model_props as P
    import bohemia_cook_model_buildings as BLD
    import bohemia_cook_the_floor_not_final_10_20_26 as NF
    F = NF.F; RIG = NF.RIG; EXT4 = T4.EXT
    seed = seed_of(town)
    g0, rec = R5.bands_of(V.plan, town, seed)
    rnd = random.Random(seed)
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
    NF.LEDGER.clear(); NF.LEDGER.update(bid='settle.' + town['slug'], seed=seed % 97)
    g = V.plan(town, rnd)
    assert np.array_equal(np.asarray(g), g0), 'the plan read twice must be the same plan'
    g2 = R5.go_on(np.asarray(g), rec, 'south', seed + 6060, F)
    keep_m = EXT4 / (V.PPM * math.cos(math.radians(45.0))) + 3.0
    g2[int((keep_m + 2.0) / 60.0 * g2.shape[0]):, :] = F.ID['concrete']
    T4.LOT[0] = 0
    K = V.Kit(bpy, P, BLD, town, rnd)
    pl = V.Town(bpy, P, rnd)
    V.layout(town, pl, K)
    filled = V.fill(town, pl, K, 14 if town['tier'] != 'camp' else 18)
    T._LAST['town'] = town
    var = {'plain': dict(outlines=pl.outlines(), gone=[], moves={}, lamps=list(pl.lamps), fires=list(pl.fires), cleared=[], moved=[], tip=[], stuck=[])}
    for sd in ('right', 'left'):
        T4.SIDE = sd
        snap = dict(things=list(pl.things), meshes=list(pl.meshes), roots=list(pl.roots), lamps=list(pl.lamps), fires=list(pl.fires),
                    loc={t[1].name: tuple(t[1].location) for t in pl.things})
        rec_ = _Gone(); cleared = T4.clear_corners(rec_, pl, town)
        moves = {}
        for t in snap['things']:
            l0 = snap['loc'][t[1].name]; l1 = tuple(t[1].location)
            if (abs(l1[0] - l0[0]) + abs(l1[1] - l0[1])) > 1e-6: moves[t[1].name] = (l1[0] - l0[0], l1[1] - l0[1])
        var[sd] = dict(outlines=pl.outlines(), gone=list(rec_.gone), moves=moves, lamps=list(pl.lamps), fires=list(pl.fires), cleared=list(cleared),
                       moved=list(T4.MOVED), tip=list(T4.TAPS_IN_PAD), stuck=list(T4.STUCK))
        for t in snap['things']:
            if t[1].name in moves: t[1].location.x -= moves[t[1].name][0]; t[1].location.y -= moves[t[1].name][1]
        pl.things[:] = snap['things']; pl.meshes[:] = snap['meshes']; pl.roots[:] = snap['roots']; pl.lamps[:] = snap['lamps']; pl.fires[:] = snap['fires']
        bpy.context.view_layer.update()
    # the ground after the town (RUN FIVE says why); the same ground from the same seeds
    objs, gg = F.build(bpy, g, 2020 + seed, quick)
    objs2, _ = F.build(bpy, g2, 3030 + seed, quick)
    R5.trim(bpy, objs2, lambda x, y: y > 60.0 - keep_m)
    SIDE_M = float(getattr(NF.F, 'SIDE', 60.0))
    for o in objs2:
        if o.parent is None: o.location.y -= SIDE_M
    objs = objs + objs2
    F.scene(bpy, objs)
    meshes = [o for o in bpy.context.scene.objects if o.type == 'MESH' and o not in objs]
    RIG.source_pass(meshes, float(RIG.G['wear']), 1.0, seed % 5); RIG.dent_pass(meshes, 1.0)
    zs = 1.0 / math.cos(math.radians(float(RIG.G['tilt_deg'])))
    stretch = bpy.data.objects.new('stretch', None); sc.collection.objects.link(stretch); stretch.scale = (1, 1, zs)
    for o in bpy.context.scene.objects:
        if o.parent is None and o not in objs and o is not stretch and o.type in ('MESH', 'EMPTY'): o.parent = stretch
    NF.LEDGER['fires'] = NF.LEDGER.get('fires', []) + [(x, y, r) for (x, y, r) in pl.fires]
    sun = RIG.light_and_film(sc, dict(sun_rot=list(RIG.G['sun_rot_deg'])))
    sc.render.film_transparent = False
    cd = bpy.data.cameras.new('cam'); cd.type = 'ORTHO'; cd.sensor_fit = 'HORIZONTAL'; cd.ortho_scale = V.PW / V.PPM
    cd.shift_y = -(EXT4 / 2.0) / V.PW
    cam = bpy.data.objects.new('cam', cd); sc.collection.objects.link(cam); sc.camera = cam
    t = math.radians(float(RIG.G['tilt_deg'])); cam.rotation_euler = (t, 0, 0)
    look = mathutils.Vector((30.0, 30.0, 0)); dvec = mathutils.Vector((0, math.sin(t), -math.cos(t)))
    cam.location = look - dvec * 80; cd.clip_end = 400
    sc.render.resolution_x, sc.render.resolution_y = V.PW, V.PH + EXT4; sc.render.resolution_percentage = 25 if quick else 100
    nd = '--no-denoise' in sys.argv                           # RUN FIVE's two settings for a town too heavy for the box (the Cartel: 13.6 GB and killed)
    if '--simplify' in sys.argv: sc.render.use_simplify = True; sc.render.simplify_subdivision_render = 1
    sc.cycles.samples = 8 if quick else (32 if nd else 16); sc.cycles.use_denoising = not nd; sc.cycles.use_adaptive_sampling = True; sc.cycles.adaptive_threshold = 0.02
    sc.cycles.max_bounces = 3; sc.cycles.diffuse_bounces = 1; sc.cycles.glossy_bounces = 0; sc.cycles.transmission_bounces = 0
    for m in bpy.data.materials:
        if m.use_nodes:
            for nd_ in m.node_tree.nodes:
                if nd_.type in ('AMBIENT_OCCLUSION', 'BEVEL'): nd_.samples = 1
    od = os.path.join(OUT8, 'quick' if quick else 'tall'); os.makedirs(od, exist_ok=True)
    bg = sc.world.node_tree.nodes['Background']
    day_light = (sun.data.energy, tuple(sun.data.color), tuple(bg.inputs[0].default_value), bg.inputs[1].default_value)
    byname = {o.name: o for o in bpy.context.scene.objects}
    out = {}
    for key in ('plain', 'right', 'left'):
        v = var[key]
        for o in v['gone']: o.hide_render = True
        for nm, (dx, dy) in v['moves'].items(): byname[nm].location.x += dx; byname[nm].location.y += dy
        bpy.context.view_layer.update()
        day = os.path.join(od, '%s_%s.png' % (town['slug'], key))
        if key == 'plain' and nights_only: continue        # every night is rendered (rule 356(g), no fade; gate N7 reads night_drawn 'rendered')
        if not nights_only: sc.render.filepath = day; bpy.ops.render.render(write_still=True)
        sun.data.energy = day_light[0] * 0.045; sun.data.color = (0.55, 0.66, 1.0)
        c = day_light[2]; bg.inputs[0].default_value = (c[0] * 0.45, c[1] * 0.55, c[2] * 1.0, 1); bg.inputs[1].default_value = day_light[3] * 0.08
        for m in K.night_win: m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 2.4
        lights = []
        for (x, y, h) in v['lamps']:
            L_ = bpy.data.lights.new('lamp', 'POINT'); L_.energy = 1600 if h < 5 else 3200; L_.color = (1.0, 0.62, 0.28); L_.shadow_soft_size = 0.3
            o = bpy.data.objects.new('lamp_light', L_); sc.collection.objects.link(o); o.location = (x, y, min(h, 8.0) * zs); lights.append(o)
        for (x, y, r) in v['fires']:
            L_ = bpy.data.lights.new('fire', 'POINT'); L_.energy = 900; L_.color = (1.0, 0.5, 0.18); L_.shadow_soft_size = 0.4
            o = bpy.data.objects.new('fire_light', L_); sc.collection.objects.link(o); o.location = (x, y, 1.6 * zs); lights.append(o)
        night = os.path.join(od, '%s_%s_night.png' % (town['slug'], key)); sc.render.filepath = night; bpy.ops.render.render(write_still=True)
        for o in lights: bpy.data.objects.remove(o, do_unlink=True)
        sun.data.energy, sun.data.color = day_light[0], day_light[1]; bg.inputs[0].default_value = day_light[2]; bg.inputs[1].default_value = day_light[3]
        for m in K.night_win: m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 0.0
        for o in v['gone']: o.hide_render = False
        for nm, (dx, dy) in v['moves'].items(): byname[nm].location.x -= dx; byname[nm].location.y -= dy
        T._orig_render_dump(meta_of(town, v, key, filled, seed, pl, rec, V, EXT4), open(os.path.join(od, '%s_%s.json' % (town['slug'], key)), 'w'), indent=0)
        out[key] = (day, night)
        print('  drawn', town['name'], key, flush=True)
    return out


def meta_of(town, v, key, filled, seed, pl, rec, V, EXT4):
    return dict(name=town['name'], tier=town['tier'], stands=town['stands'], trade=town['trade'], lamps=v['lamps'], fires=v['fires'],
                outlines=v['outlines'], filled=filled, seed=seed, boxes=pl.boxes, comp='tall', px=[V.PW, V.PH + EXT4], side=key,
                cleared=v['cleared'], taps_in_pad=v['tip'], lot_cells=0, moved=v['moved'], landmark_in_pad=v['stuck'],
                ground_south='continued (rule 383), never mirrored', bands=len(rec), cook8=_PLACED.get(town['name'], {}))


def render_tall(TT, quick=False):
    import bohemia_cook_every_town_its_own_screen_10_25_26 as V
    import bohemia_cook_every_town_tall_and_wide_10_26_26 as T
    load_spots(); T.patch_tall(); V.Town = T._Hook; patch('tall')
    for town in TT:
        try: render_tall3(town, quick=quick, nights_only='--side-nights' in sys.argv); signs_save(town['name']) if not quick else None
        except T.LayoutBad as ex: print('  NOT RENDERED', town['name'], str(ex), flush=True)
    T._LAST['town'] = None


PLACED_DOORS = ('train', 'dogs')
def place_doors(names=None):
    """WORLD 29 12/6 (rule 545, 'every shop is where it looks like it is'): the kennel's and the yard's doors follow their boxes in every
    shape. MEASURED: ARENA THREE's re-lay of the Mob (12/6zzzl) re-found the yard where the two cars stood, but the ship kept every door
    already shipped, so the yard's keeper stood at its old door 400 px away in the open. The ship now always writes a placed place's door
    from its box; this pass mends a picture shipped before (no render needed): python3 <this> doors [Town ...]"""
    import bohemia_cook_every_town_tall_and_wide_10_26_26 as T
    import bohemia_cook_every_town_its_own_screen_10_25_26 as V
    manp = os.path.join(V.SHIP, 'settlement_ground.json'); man = json.load(open(manp)); moved = []
    for n, e in man['towns'].items():
        if names and n not in names: continue
        for sh in ('wide', 'tall', 'tall_left', 'tall_right'):
            w = e.get(sh)
            if not w or not w.get('boxes') or not w.get('doors'): continue
            d = T.doors_of(w.get('hotspots') or {}, w['boxes'], e.get('tier') or 'town')
            for k in PLACED_DOORS:
                if k in d and w['doors'].get(k) != d[k]: moved.append('%s %s %s %s -> %s' % (n, sh, k, w['doors'].get(k), d[k])); w['doors'][k] = d[k]
    json.dump(man, open(manp, 'w'), indent=1)
    print('  the placed places\' doors:', moved or 'all at their boxes', flush=True)


def ship(TT):
    """the pictures and their measures into the screen's files: the wide by RUN FIVE's ship (its doors kept, the new boxes' doors
    added), the two phone sides by RUN FIVE's and the four layouts' ship, the plain upright cut from the plain drawing at the plan's
    south edge (1820 rows, the 10/26 frame, its top anchored), the scene records the gates and the glide read, and the glide"""
    from PIL import Image
    import shutil
    import bohemia_run5_the_town_drawn_whole_11_6_26 as R5
    import bohemia_cook_every_town_its_own_screen_10_25_26 as V
    import bohemia_cook_every_town_tall_and_wide_10_26_26 as T
    import bohemia_four_layouts_tall_render_10_27_26 as T4
    import bohemia_cook_every_town_the_glide_10_26_26 as GL
    R5.OUT = OUT8; patch('ship')
    SHIP = V.SHIP; manp = os.path.join(SHIP, 'settlement_ground.json'); walkp = os.path.join(SHIP, 'settlement_walk.json')
    wide = [t for t in TT if os.path.exists(os.path.join(OUT8, 'wide', t['slug'] + '_night.png'))]
    tall = [t for t in TT if os.path.exists(os.path.join(OUT8, 'tall', '%s_plain_night.png' % t['slug'])) and
            all(os.path.exists(os.path.join(OUT8, 'tall', '%s_%s.png' % (t['slug'], k))) for k in ('right', 'left'))]
    if wide:
        R5.ship_wide(wide)
        man = json.load(open(manp))
        for t in wide:
            w = man['towns'][t['name']]['wide']; d = T.doors_of(w['hotspots'], w['boxes'], t['tier'])
            for k, p in d.items():
                if k not in w['doors'] or k in PLACED_DOORS: w['doors'][k] = p   # the new places' doors (the shops' kept as shipped); WORLD 29: a placed place's door follows its box
            meta = json.load(open(os.path.join(OUT8, 'wide', t['slug'] + '.json')))
            json.dump(meta, open(os.path.join(R, 'records/target/cook_town_screens/wide/render', t['slug'] + '.json'), 'w'), indent=0)   # the scene the gates and the glide read
        json.dump(man, open(manp, 'w'), indent=1)
    if tall:                                                 # the plain upright first: a phone side's night is made from its night (T4.night_from)
        man = json.load(open(manp)); walk = json.load(open(walkp))
        for t in tall:
            s_ = t['slug']; meta = json.load(open(os.path.join(OUT8, 'tall', s_ + '_plain.json')))
            for suf in ('', '_night'):
                a = Image.open(os.path.join(OUT8, 'tall', '%s_plain%s.png' % (s_, suf))).convert('RGB')
                assert a.size == (T.TW, T.TH + T4.EXT), a.size
                a.crop((0, 0, T.TW, T.TH)).save(os.path.join(SHIP, s_ + '_tall' + suf + '.webp'), quality=82, method=6)
            hot, boxes = T.taps_tall(t, meta)
            e = man['towns'][t['name']]
            e['tall'] = dict(src=s_ + '_tall.webp', night_src=s_ + '_tall_night.webp', px=[T.TW, T.TH], hotspots=hot, boxes=boxes,
                             doors=T.doors_of(hot, boxes, t['tier']), entrance=T.entrance_of(t, T.TW, T.TH), zoom_max=T.ZOOM[t['tier']],
                             cook8='the plain upright: the drawing for neither phone side cut at the plan\'s south edge (COOK EIGHT 12/4, one scene drawn three ways)')
            bl = sorted({tuple(o['box']) for o in meta['outlines']})
            for suf in ('', '_night'): walk['pictures'][s_ + '_tall' + suf + '.webp'] = {'blocks': [list(b) for b in bl]}
            m2 = dict(meta); m2['px'] = [T.TW, T.TH]
            json.dump(m2, open(os.path.join(R, 'records/target/cook_town_screens/tall/render', s_ + '.json'), 'w'), indent=0)
            print('  shipped tall plain', s_, len(bl), 'outlines', flush=True)
        json.dump(man, open(manp, 'w'), indent=1); json.dump(walk, open(walkp, 'w'), indent=1)
        R5.ship_tall(tall, ['left', 'right'], T4)
    if tall:                                                 # ARENA THREE 12/6 (rule 548(a)): which phone each upright's sided tap is drawn for
        man = json.load(open(manp))
        for t in tall:
            e = man['towns'][t['name']]
            for shape, phone in (('tall', 'right'), ('tall_right', 'right'), ('tall_left', 'left')):
                c = e.get(shape)
                if not c: continue
                sided = {base_key(k): phone for sk in SIDED.values() for k, ph in sk if base_key(k) in (c.get('boxes') or {})}
                if sided: c['sided'] = sided
                else: c.pop('sided', None)
        json.dump(man, open(manp, 'w'), indent=1)
    import subprocess                                        # the flip's pairs follow the scenes (rule 289(b))
    subprocess.run(['python3', os.path.join(R, 'tools/bohemia_cook_every_town_the_glide_10_26_26.py')], check=True)



CARDS = {'cook8-the-shops-read-12-4': ('COOK8_THE_SHOPS_READ_12_04', [('church', 'Church: the bar, the barber, the doctor; the gun shop and the armour shop in front'),
                                       ('reds', 'Reds: the bank is the doctor; the barber and the gun shop'), ('volunteers', 'Volunteers: the camp, its signs on posts'),
                                       ('colorful', 'Colorful: the camp, its signs on posts')], 'church'),
         'cook8-the-kennel-and-the-yard-12-4': ('COOK8_THE_KENNEL_AND_THE_YARD_12_04', [('trades', 'Trades: the kennel by the works'), ('homeless', 'Homeless: the kennel in the wash'),
                                       ('caravans', 'Caravans: the yard'), ('remnants', 'Remnants: the yard (a training corner upright)')], 'trades'),
         # COOK NINE 12/5 (COOK EIGHT's NEXT (1)): the three forts' uprights re-laid (tools/bohemia_cook_every_town_tall_and_wide_10_26_26.py
         # lay_fortress: the Cartel's wall opens a mouth, the Mob's fountain comes forward inside the phone's two corners, the Network's
         # container moves right), so the yard they always roll stands in both pictures; Mob upright first: its fountain on the phone again
         'cook9-the-forts-get-their-yards-12-5': ('COOK9_THE_FORTS_GET_THEIR_YARDS_12_05', [('mob', 'Mob: the yard on the casino plaza'), ('network', 'Network: the yard by the dishes'),
                                       ('cartel', 'Cartel: the yard in the storage rows')], 'mob')}


def sheet(base, card):
    """THE CARD'S SHEET: four towns side on, the shipped picture before (git at base) and now, the town's own frame; then one town upright
    for the phone on the right, before and now. The first picture is that town upright now (what he meets on his phone)"""
    import subprocess, io
    from PIL import Image, ImageDraw
    SHIP = os.path.join(R, 'slices/settlement_ground_towns')
    def old(f): return Image.open(io.BytesIO(subprocess.run(['git', 'show', '%s:slices/settlement_ground_towns/%s' % (base, f)], cwd=R, capture_output=True, check=True).stdout)).convert('RGB')
    def new(f): return Image.open(os.path.join(SHIP, f)).convert('RGB')
    man = json.load(open(os.path.join(SHIP, 'settlement_ground.json')))['towns']
    name, rows, up = CARDS[card]
    W, G, L = 1600, 40, 30; cw = (W - G) // 2
    parts = []
    for slug, say in rows:
        e = man[[n for n in man if n.lower() == slug][0]]['wide']; t = e['whole']['town']
        a_, b_ = old(slug + '.webp').crop(tuple(t)), new(slug + '.webp').crop(tuple(t))
        ch = round(cw * a_.size[1] / a_.size[0]); parts.append((say, a_.resize((cw, ch), Image.LANCZOS), b_.resize((cw, ch), Image.LANCZOS)))
    tw = 390; th = round(tw * 2080 / 1024)
    up_old, up_new = old(up + '_tall_right.webp').resize((tw, th), Image.LANCZOS), new(up + '_tall_right.webp').resize((tw, th), Image.LANCZOS)
    H = sum(L + p[1].size[1] + 16 for p in parts) + L + th + 16
    S = Image.new('RGB', (W, H), (24, 22, 21)); d = ImageDraw.Draw(S); y = 0
    for say, a_, b_ in parts:
        d.text((8, y + 8), 'BEFORE   ' + say.upper(), fill=(200, 192, 170)); d.text((cw + G + 8, y + 8), 'NOW', fill=(200, 192, 170)); y += L
        S.paste(a_, (0, y)); S.paste(b_, (cw + G, y)); y += a_.size[1] + 16
    d.text((8, y + 8), 'BEFORE   %s ON HIS PHONE, UPRIGHT' % up.upper(), fill=(200, 192, 170)); d.text((W // 2 + 8, y + 8), 'NOW', fill=(200, 192, 170)); y += L
    S.paste(up_old, (W // 2 - tw - 20, y)); first_at = [W // 2 + 20, y, tw, th]; S.paste(up_new, (first_at[0], y))
    src = os.path.join(R, 'records/target/%s.webp' % name); S.save(src, quality=84, method=6)
    fd = os.path.join(R, 'records/target/vote_first'); os.makedirs(fd, exist_ok=True)
    up_new.save(os.path.join(fd, card + '.webp'), quality=86, method=6)
    print('  sheet', S.size, 'first at', first_at, flush=True)
    return first_at


if __name__ == '__main__':
    a = sys.argv[1:]
    cmd = a[0] if a else 'help'; rest = a[1:]
    if cmd == 'spots': spots(rest[0], towns_wanted(rest[1:]))
    elif cmd == 'wide':
        import fcntl; _lock = open('/tmp/bohemia_cook_render_v2.lock', 'w'); fcntl.flock(_lock, fcntl.LOCK_EX)
        render_wide(towns_wanted(rest), quick='--quick' in rest)
    elif cmd == 'tall':
        import fcntl; _lock = open('/tmp/bohemia_cook_render_v2.lock', 'w'); fcntl.flock(_lock, fcntl.LOCK_EX)
        render_tall(towns_wanted(rest), quick='--quick' in rest)
    elif cmd == 'ship': ship(towns_wanted(rest))
    elif cmd == 'doors': place_doors(set(r for r in rest if not r.startswith('--')) or None)
    elif cmd == 'sheet': sheet(rest[0], rest[1])
    else: print(__doc__)
    sys.stdout.flush(); os._exit(0)
