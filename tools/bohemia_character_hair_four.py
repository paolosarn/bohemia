#!/usr/bin/env python3
"""BOHEMIA -- CHARACTER [hair four]: THE FAUXHAWK WOLF CUT AND HER CUTS (VAMILY rules 595, 596; Paolo 12/7: 'Bro, I need a
fauxhawk shag wolf cut immediately in this bitch'; 'do research on emo side part for girls and stuff... I need all my fiance's
hairstyles. There's one like that, you got bangs too and shit').

RESEARCH FIRST (rule 556): records/BOHEMIA_CHARACTER_HAIR_FOUR_RESEARCH_12_7_26.md, written and pushed before this file. It says
how a barber cuts each one, how it falls from all eight facings, and why each is new against the graveyard.

HAIR 1's method and HAIR 2's and HAIR 3's hands, unchanged: CLUMPS of three sizes combed one way on a shell, LOCKS that hang and
rest, never one size of bump on a pitch; every cut on PORTRAIT's starred head on the barber's mannequin, through DIRECTION's
master rig unedited, so the walk, the maker and the portrait are the same head wearing the same cut (ONE ID, ONE WHOLE PERSON;
THE PORTRAIT WEARS THE HAIRCUT THE BODY IS WEARING). One new hand: THE BLADE, a lock whose thin side is told where to face
(the fauxhawk's fins are thin ACROSS the head and wide along the ridge; a lens faces out from the head's axis, which on top of
the head is up, so a lens there is a flat plate, and a row of plates from the front is the dead mohawk's rectangle).

    FAUXHAWK WOLF CUT  the wolf cut's choppy layers all round (the sides KEPT: scissor layers over the ears, flicked out; the
                       back longer, to the collar, blended into the sides), and on top a fauxhawk: the middle strip left long
                       and pushed up and forward into a ridge of pointed pieces that pinch to the middle, tallest over the
                       front of the top, lower to the crown. Never shaved, never a rectangle, never a mullet.
    EMO SIDE PART      a deep side part over the left eyebrow's outer end; the long bang swept from it across the forehead and
                       down over the right eye to the cheek; straight hair to the shoulders, the tips point-cut; the crown flat.
    SIDE SWOOP         short and choppy at the back and the sides (the nape, the tops of the ears), and the same long side
                       fringe swooped across over one eye to the cheekbone: the short cut with the long fringe.
    SCENE CHOP         the emo side part's bang, with the crown cut short and stacked so it stands up (the teased top), and
                       razor-choppy layers stepping down to past the shoulders.
    STRAIGHT CURTAIN   long, straight and heavy to the chest, no part to see, a blunt heavy fringe cut straight across at the
                       brows: a curtain all round.

THE GRAVEYARD (A DEAD SHAPE DOES NOT COME BACK UNDER A NEW NAME; the post-mortems in the research record, s4):
  MOHAWK ('a rectangle on someone's head', the sides shaved): the fauxhawk keeps its sides (a cap and scissor layers over the
    ears, measured on the mesh: hair on every side face) and its ridge is pointed pieces that pinch to the middle and rise and
    fall from front to crown, so no facing draws a slab.
  MULLET (the fall down the middle in profile; short sides, a long back): the wolf's sides are layered long over the ears and
    the back stops at the collar, blended (the longest back lock under 2.2 times the longest side lock), and hangs behind the
    head.
  DUSK SHAG, ASH SWEEP, WOLF CUT, FRINGE (round 4: one render defect, the east and west facings, judged thirteen times; a
    fresh cook is legal once E/W render right): these are 3D, on the rig that fixed E/W (HAIR 1's eight facings).
  SIDE PART (never lateral enough, then killed on the sideways views): the emo part sits two thirds of the way to the ear and
    its bang crosses the whole face; its first ruling is his rule 596 (12/7), dated after the kill.
  POMPADOUR ('a skinny beanie': the volume read as headwear): no lifted front: the fauxhawk's front pieces are separate pointed
    blades with skin-coloured gaps between them at the hairline, the scene chop's height is stacked pieces at the crown.
  CHIN BOB (a curtain to the jaw all round): the straight curtain falls to the chest; the side swoop is short at the back.

Run (Blender's Python, bpy 4.2): <venv>/bin/python tools/bohemia_character_the_barber_on_the_skull.py build HAIR4
"""
import math
import random

import bohemia_character_hair_one as H1
import bohemia_character_hair_two as H2

sstep, interp, hsh = H1.sstep, H1.interp, H1.hsh
grow_line = H2.grow_line

# the takes (rule 580: a look is his; the VOTE tab asks two or three takes of the same cut, the first is worn meanwhile)
RIDGE = dict(peak=0.118, crown=0.064, front=0.080, width=0.060, back_end=-0.130, side_end=-0.030, lean=0.35, pinch=1.00, flick=0.010)


def _c(tag, ramp, side, front, shape, hair, worn_by, vol=0, short=False, take=None, of=None):
    return dict(tag=tag, bank=dict(ramp=ramp, vol=vol, side=side, front=front, shape=shape), hair=hair, zcap=1.0,
                worn_by=worn_by, short=short, balding=False, take=take or {}, of=of)


CUTS = {
    'FAUXHAWK WOLF CUT': _c('fauxhawk_wolf_cut', 'H_BRN', 0.62, 0.10, 'a fauxhawk ridge on a wolf cut, the sides kept', ('clay_mustard', 0),
                            'Anarchists, Colorful, Volunteers, Blues; the runway', vol=2),
    'EMO SIDE PART': _c('emo_side_part', 'H_BLK', 0.95, 0.30, 'a deep side part, a long bang over one eye, straight to the shoulders',
                        ('cloth_black', 1), 'Colorful, Anarchists, Homeless, Volunteers; the young'),
    'SIDE SWOOP': _c('side_swoop', 'H_BLK', 0.40, 0.30, 'short and choppy, a long side fringe over one eye', ('cloth_black', 1),
                     'Colorful, Anarchists, Reds, Network; the young', short=False),
    'SCENE CHOP': _c('scene_chop', 'H_BRN', 1.10, 0.30, 'a stacked teased crown, razor layers, a long side bang', ('clay_mustard', 0),
                     'Colorful, Anarchists, Caravans; the runway', vol=1),
    'STRAIGHT CURTAIN': _c('straight_curtain', 'H_BLK', 1.20, 0.46, 'long and straight to the chest, a blunt heavy fringe', ('cloth_black', 1),
                           'Church, Caravans, Network, Homeless'),
}
# the takes of the fauxhawk wolf cut (rule 580): B the ridge lower and messier, C the back grown longer; A (above) is worn meanwhile
CUTS['FAUXHAWK WOLF CUT B'] = dict(CUTS['FAUXHAWK WOLF CUT'], tag='fauxhawk_wolf_cut_b', of='FAUXHAWK WOLF CUT',
                                   take=dict(peak=0.086, crown=0.052, front=0.060, width=0.074, pinch=0.55, lean=0.70, salt=7))
CUTS['FAUXHAWK WOLF CUT C'] = dict(CUTS['FAUXHAWK WOLF CUT'], tag='fauxhawk_wolf_cut_c', of='FAUXHAWK WOLF CUT',
                                   take=dict(back_end=-0.150, side_end=-0.062, peak=0.100, flick=0.020))
CUTS['EMO SIDE PART B'] = dict(CUTS['EMO SIDE PART'], tag='emo_side_part_b', of='EMO SIDE PART',
                               take=dict(bang_end=-0.110, length=-0.335, chop=1))
# her other three, each with a second take: the swoop longer (to the jaw), the scene chop's crown stacked higher over a shorter
# fall, the curtain's fringe down to the lashes over a shorter curtain (still past the shoulders: never the dead chin bob)
CUTS['SIDE SWOOP B'] = dict(CUTS['SIDE SWOOP'], tag='side_swoop_b', of='SIDE SWOOP', take=dict(bang_end=-0.120, back=-0.025))
CUTS['SCENE CHOP B'] = dict(CUTS['SCENE CHOP'], tag='scene_chop_b', of='SCENE CHOP', take=dict(length=-0.250, stack=1.6))
CUTS['STRAIGHT CURTAIN B'] = dict(CUTS['STRAIGHT CURTAIN'], tag='straight_curtain_b', of='STRAIGHT CURTAIN', take=dict(fringe=0.018, length=-0.270))
ORDER = ['FAUXHAWK WOLF CUT', 'EMO SIDE PART', 'SIDE SWOOP', 'SCENE CHOP', 'STRAIGHT CURTAIN']
TAKES = ['FAUXHAWK WOLF CUT B', 'FAUXHAWK WOLF CUT C', 'EMO SIDE PART B', 'SIDE SWOOP B', 'SCENE CHOP B', 'STRAIGHT CURTAIN B']
HELD = {}   # filled from the renders' own look (all eight facings and the portrait), never by hand
CARD_ORDER = [n for n in ORDER if n not in HELD]


def build(cut, L):
    """the cut's pieces, built into the barber's live scene; returns the barber's `made` items"""
    bpy, bmesh = L['bpy'], L['bmesh']
    Vector, PM = L['Vector'], L['PM']
    C, sc, az_of = L['C'], L['sc'], L['az_of']
    skull_bm, finish, shell, paint_scalp, hair_mat = L['skull_bm'], L['finish'], L['shell'], L['paint_scalp'], L['hair_mat']
    EAR = L['EAR']
    spec = CUTS[cut]; tag = spec['tag']; kind = spec.get('of') or cut
    made = []
    k = H1.kit(L, stretch=(2.2, 1.4) if kind in ('EMO SIDE PART', 'STRAIGHT CURTAIN') else (1.6, 1.2))
    bvh_head, darts, three, drape, frame, lens, piece, hang_w, tangent, from_crown, front_to_back = (k[n] for n in (
        'bvh_head', 'darts', 'three', 'drape', 'frame', 'lens', 'piece', 'hang_w', 'tangent', 'from_crown', 'front_to_back'))

    def grows(q): return q.z > grow_line(abs(az_of(q)))

    def direction(az, el): return Vector((math.sin(az) * math.cos(el), -math.cos(az) * math.cos(el), math.sin(el)))

    def el_of(q): return math.atan2(q.z, math.hypot(q.x, q.y))

    def scalp_points(keep):
        bm_s = skull_bm()
        pts = [v.co.copy() for v in bm_s.verts if v.index not in EAR and keep(v.co - C)]
        bm_s.free()
        return pts

    def arc(az0, el0, az1, el1, off, n=24, lift=0.0):
        """over the head from one direction to another, stood off the surface (HAIR 2's)"""
        d0, d1 = direction(az0, el0), direction(az1, el1)
        out = []
        for i in range(n + 1):
            t = i / n; d = d0.slerp(d1, t) if d0.angle(d1) > 1e-4 else d0
            hit = bvh_head.ray_cast(C, d.normalized(), 0.5)
            p = hit[0] if hit[0] else C + d * 0.17
            out.append(p + d.normalized() * (off + lift * math.sin(math.pi * t)))
        return out

    def smooth(path, times=2):
        for _ in range(times):
            if len(path) > 2: path = [path[0]] + [(path[j - 1] + path[j] * 2 + path[j + 1]) / 4 for j in range(1, len(path) - 1)] + [path[-1]]
        return path

    def blade(bm, path, w0, th0, across, seg=8, point=0.85):
        """THE BLADE (HAIR 4's one new hand): a lock that is thin along `across` and wide in the plane the path and the other
        axis make, wide at the root, sharp at the tip (point-cut); a fauxhawk fin is thin across the head"""
        n_ = len(path)
        if n_ < 3: return
        rings = []
        for i, p in enumerate(path):
            t = (path[min(n_ - 1, i + 1)] - path[max(0, i - 1)]).normalized()
            ac = across(p) if callable(across) else across
            a = ac - t * ac.dot(t); a = a.normalized() if a.length > 1e-6 else Vector((1, 0, 0))
            bb = t.cross(a).normalized(); s_ = i / (n_ - 1)
            w = w0 * (0.80 + 0.20 * sstep(0.0, 0.15, s_)) * (1.0 - point * sstep(0.35, 1.0, s_))
            th = th0 * (1.0 - 0.6 * sstep(0.3, 1.0, s_))
            rings.append([bm.verts.new(p + bb * (0.5 * w * math.cos(2 * math.pi * j / seg)) + a * (0.5 * th * math.sin(2 * math.pi * j / seg)))
                          for j in range(seg)])
        for i in range(n_ - 1):
            for j in range(seg):
                bm.faces.new((rings[i][j], rings[i][(j + 1) % seg], rings[i + 1][(j + 1) % seg], rings[i + 1][j]))
        for ring, p in ((rings[0], path[0]), (rings[-1], path[-1])):
            c = bm.verts.new(p)
            for j in range(seg): bm.faces.new((ring[j], ring[(j + 1) % seg], c))

    def on_line(x0, psi):
        """the skull's surface on the plane x = x0 at the angle psi from the front (0) over the top (90) to the back (180)"""
        d = Vector((x0 / 0.17, -math.cos(math.radians(psi)), math.sin(math.radians(psi)))).normalized()
        hit = bvh_head.ray_cast(C, d, 0.5)
        return hit[0] if hit[0] else C + d * 0.175

    def flat(p): return (p - C).normalized()   # thin out from the head's centre: a lock lying ON the head and the face, never a fin

    def side_bang(bm, XP, sgn, n, bang_end, salt, w=(0.034, 0.010), th=0.010, reach=0.80):
        """THE LONG SIDE BANG (the emo family): locks rooted along a deep part at x = XP, swept over the forehead to the other
        side (sgn -1: onto the person's right) and down over that eye to the cheek; the front-most lock is the longest and
        the one over the eye, the ones behind it lie higher and fall to the temple. Stood off the face so it never sinks in."""
        rng = random.Random(salt)
        for i in range(n):
            u = (i + 0.5) / n
            R = on_line(XP + 0.004 * (rng.random() - 0.5), 36 + 40 * u)
            q0 = R - C
            az1 = sgn * (0.22 + reach * (0.35 + 0.65 * u) + 0.06 * (rng.random() - 0.5))   # how far round the face it lands
            el1 = math.radians(4 + 36 * u + 6 * (rng.random() - 0.5))                     # the front locks land lowest (the eye)
            top_ = arc(az_of(q0), el_of(q0), az1, el1, 0.011 + 0.005 * u, n=20, lift=0.006 + 0.004 * (1 - u))
            q1 = top_[-1] - C
            z_end = bang_end + (0.10 + 0.04 * rng.random()) * u   # the front lock to the cheek, the back ones to the temple
            fall = drape(az_of(q1), q1.z, min(z_end, q1.z - 0.02), 0.020 + 0.004 * rng.random()) if q1.z - 0.02 > z_end else []
            path = smooth(top_ + fall[1:], 2)
            blade(bm, path, w[0] + w[1] * rng.random(), th, flat, point=0.80)

    def hanging(bm, roots, z_end_of, off, w, th, flip, salt, jit=0.03):
        """locks from each root, hanging to z_end_of(|az|) give or take jit (choppy), flicked out at the tips by flip"""
        rng = random.Random(salt)
        for R in roots:
            q = R - C; az = az_of(q); ab = abs(az)
            path = drape(az, q.z, z_end_of(ab) + jit * (rng.random() - 0.5), off + 0.005 * rng.random())
            if len(path) < 4: continue
            lens(bm, path, w + 0.010 * rng.random(), th, flip * (0.5 + rng.random()))

    # ================================================================== FAUXHAWK WOLF CUT (and its takes)
    if kind == 'FAUXHAWK WOLF CUT':
        T = dict(RIDGE); T.update(spec.get('take') or {}); salt = T.get('salt', 0)
        W = T['width']
        def line(q):
            ab = abs(az_of(q)); return grow_line(ab) + 0.004 * math.sin(9 * az_of(q) + salt)
        def keep(q): return q.z > line(q) - 0.003
        def strip(q): return abs(q.x) < W and q.z > 0.085 and q.y < 0.10
        paint_scalp(keep)
        # THE CAP: the sides KEPT (scissor length, 7 to 9 mm of clay and clumped, combed back and up toward the ridge: the way
        # a barber pushes a fauxhawk's sides to the middle), fuller in the strip so the ridge grows out of hair, not out of skin
        def toward_ridge(q, n):
            if strip(q): return tangent(Vector((0.0, -0.4, 1.0)), n)
            return tangent(Vector((-0.55 if q.x > 0 else 0.55, 0.65, 0.55)), n) if q.z > 0.0 else tangent(Vector((0.0, 0.3, -1.0)), n)
        def thick(pos, nor):
            rel = three(pos, nor, toward_ridge, 401 + salt)
            out = []
            for p, n, c in zip(pos, nor, rel):
                q = p - C; above = q.z - line(q)
                t = 0.0060 + 0.0015 * sstep(0.0, 0.12, q.z)                                   # the sides kept (scissor length)
                t += 0.0180 * sstep(W, W * 0.40, abs(q.x)) * sstep(0.080, 0.115, q.z) * sstep(0.12, 0.05, q.y)   # the strip's own body: the ridge grows out of hair
                t *= 0.40 + 0.60 * sstep(0.0, 0.015, above)
                out.append(max(0.0015, t + 0.0040 * c - 0.0012))
            return out
        made.append(shell('barber_%s_cap' % tag, keep, thick, subdiv=2, rim=0.0016))

        # THE RIDGE: pointed blades rooted down the strip, thin across the head, pushed up and forward and pinched to the
        # middle; tallest over the front of the top, lower to the crown, the front row lifted off the forehead (never over it)
        bm = bmesh.new(); rng = random.Random(409 + salt)
        roots = darts(scalp_points(lambda q: abs(q.x) < W * 0.92 and q.z > 0.092 and q.y < 0.075), 0.0175, 411 + salt)
        for R in roots:
            q = R - C; n = q.normalized()
            psi = math.degrees(math.atan2(q.z, -q.y))                 # 35 at the front hairline, 90 on top, past 110 to the crown
            Lp = interp(psi, [(30, T['front']), (48, T['peak']), (70, T['peak']), (95, (T['peak'] + T['crown']) / 2), (118, T['crown']), (135, T['crown'] * 0.7)])
            xu = abs(q.x) / W
            Lp *= (1.0 - 0.45 * xu * xu) * (0.88 + 0.22 * rng.random())        # choppy, and the middle tallest: a peak, not a slab
            fwd = tangent(Vector((0.0, -1.0, 0.0)), n)
            mid = Vector((-q.x / max(1e-6, abs(q.x)), 0.0, 0.0)) if abs(q.x) > 0.004 else Vector((0, 0, 0))
            dirv = (n + fwd * T['lean'] * (0.6 + 0.6 * sstep(110, 50, psi)) + mid * T['pinch'] * xu).normalized()
            bend = fwd * 0.30 + mid * 0.45 * xu                                   # the tips lean in and meet: one fin, not quills
            path = [R - dirv * 0.004 + dirv * (Lp * i / 8) + bend * (Lp * (i / 8) ** 2) for i in range(9)]
            across = Vector((1.0, 0.0, 0.0))
            blade(bm, path, 0.040 + 0.012 * rng.random(), 0.0130, across, point=0.78)
        made.append(piece(bm, 'barber_%s_ridge' % tag, subdiv=1))

        # THE WOLF'S LAYERS: the sides kept long over the ears and flicked out at the tips; the back to the collar, blended
        # (side 0.62 of a head down at the ear, the back longer, never a separate tail: the dead mullet)
        bs = bmesh.new()
        side_roots = darts(scalp_points(lambda q: 0.85 < abs(az_of(q)) < 2.05 and line(q) + 0.012 < q.z < 0.105 and abs(q.x) > W * 0.85), 0.022, 421 + salt)
        hanging(bs, side_roots, lambda ab: interp(ab, [(0.85, 0.020), (1.2, T['side_end'] + 0.035), (1.7, T['side_end']), (2.05, T['side_end'] - 0.025)]),
                0.006, 0.028, 0.0095, T['flick'] * 0.6, 423 + salt)
        back_roots = darts(scalp_points(lambda q: abs(az_of(q)) >= 2.05 and line(q) + 0.012 < q.z < 0.130 and not strip(q)), 0.022, 431 + salt)
        # the back in a soft V (the middle lowest) and choppy (each lock its own length, flicked out): never a bowl's hem
        hanging(bs, back_roots, lambda ab: interp(ab, [(2.05, T['side_end'] - 0.020), (2.5, (T['side_end'] + T['back_end']) / 2 - 0.01), (math.pi, T['back_end'])]),
                0.009, 0.036, 0.0105, T['flick'], 433 + salt, jit=0.055)
        # the crown's short choppy layer, standing off the back of the head where the ridge ends (the wolf's crown)
        rng2 = random.Random(437 + salt)
        for i in range(9):
            az = math.pi + (i - 4) * 0.22 + 0.08 * (rng2.random() - 0.5)
            az = az if az <= math.pi else az - 2 * math.pi
            path = drape(az, 0.155 - 0.012 * abs(i - 4) / 4, 0.060 + 0.030 * rng2.random(), 0.020)
            if len(path) >= 4: lens(bs, path, 0.032 + 0.010 * rng2.random(), 0.011, 0.006)
        # the face-framing wisps at the temples, in front of the ears to the cheekbone (never over the eyes)
        for sgn in (-1, 1):
            for j in range(2):
                drift = (lambda z, s=sgn, j=j: s * interp(z, [(-0.02, 0.86 + 0.08 * j), (0.07, 0.76 + 0.08 * j)]))
                path = drape(sgn * (0.76 + 0.08 * j), 0.080, -0.005 - 0.015 * j, 0.012, drift, dz=0.006)
                if len(path) >= 4: lens(bs, path, 0.020, 0.008, 0.004)
        made.append(('weighted', piece(bs, 'barber_%s_layers' % tag, subdiv=1), hang_w))

    # ================================================================== THE EMO FAMILY (the long side bang)
    elif kind in ('EMO SIDE PART', 'SIDE SWOOP', 'SCENE CHOP'):
        T = dict(bang_end=-0.060, length=-0.270, chop=0, back=-0.065, stack=1.0)
        XP = 0.068        # the deep part: two thirds of the way from the middle to the person's left ear
        short_ = kind == 'SIDE SWOOP'; scene = kind == 'SCENE CHOP'
        if scene: T.update(length=-0.310, chop=1)
        T.update(spec.get('take') or {})
        def line(q):
            ab = abs(az_of(q)); return grow_line(ab) + 0.003 * math.sin(8 * az_of(q) + 1.7)
        def keep(q): return q.z > line(q) - 0.003
        paint_scalp(keep)
        def part(q): return math.exp(-((q.x - XP) / 0.0050) ** 2) * sstep(0.06, -0.04, q.y) * sstep(0.09, 0.12, q.z)
        def away(q, n):   # combed away from the part: the big side over the top to the right and down, the small side down
            return tangent(Vector((-1.0 if q.x < XP else 1.0, 0.25, -0.30 if q.z > 0.10 else -1.0)), n)
        def thick(pos, nor):
            rel = three(pos, nor, away, 451)
            out = []
            for p, n, c in zip(pos, nor, rel):
                q = p - C; above = q.z - line(q)
                if short_: t = 0.0060 + 0.0040 * sstep(0.04, 0.14, q.z)
                elif scene: t = 0.0060 + 0.0080 * T['stack'] * sstep(0.10, 0.16, q.z) * sstep(-0.02, 0.06, q.y)   # the stacked crown
                else: t = 0.0055 + 0.0020 * sstep(0.0, 0.16, q.z)                                     # flat, ironed
                t *= 0.35 + 0.65 * sstep(0.0, 0.020, above)
                out.append(max(0.0015, t - 0.0035 * part(q) + 0.0025 * c - 0.0009))
            return out
        made.append(shell('barber_%s_cap' % tag, keep, thick, subdiv=2, rim=0.0018))
        bb = bmesh.new()
        side_bang(bb, XP, -1, 9 if not short_ else 8, T['bang_end'] + (0.030 if short_ else 0.0), 461,
                  reach=0.72 if short_ else 0.80)
        made.append(('weighted', piece(bb, 'barber_%s_bang' % tag, subdiv=1), hang_w))
        bm = bmesh.new()
        if short_:
            # SHORT AND CHOPPY: pieces to the nape and the tops of the ears, flicked out (the swoop's back)
            roots = darts(scalp_points(lambda q: abs(az_of(q)) > 0.95 and line(q) + 0.010 < q.z < 0.150 and not (q.x > XP - 0.01 and q.y < 0.0 and q.z > 0.08)), 0.020, 471)
            hanging(bm, roots, lambda ab: interp(ab, [(0.95, 0.050), (1.5, 0.010), (2.3, T['back'] + 0.025), (math.pi, T['back'])]), 0.010, 0.030, 0.0100, 0.010, 473)
            # the small side over the left ear, short
            made.append(piece(bm, 'barber_%s_back' % tag, subdiv=1))
        else:
            # THE STRAIGHT FALL to the shoulders (or past, scene): locks from behind the cheek line round the back, point-cut
            # tips; the small side (the left, past the part) hangs straight over the ear
            roots = darts(scalp_points(lambda q: abs(az_of(q)) > 0.92 and line(q) + 0.012 < q.z < 0.140 and not (abs(q.x - XP) < 0.012 and q.y < 0.03)), 0.022, 481)
            L_ = T['length']
            hanging(bm, roots, lambda ab: interp(ab, [(0.92, L_ + 0.040), (1.6, L_ + 0.010), (math.pi, L_ - 0.010)]), 0.012, 0.040, 0.0095, 0.0, 483)
            if T['chop'] or scene:
                # the razor's steps: shorter layers over the long ones, each a step higher, flipped (the scene's choppiness)
                roots2 = darts(scalp_points(lambda q: abs(az_of(q)) > 1.0 and 0.06 < q.z < 0.150 and not (abs(q.x - XP) < 0.012 and q.y < 0.03)), 0.026, 487)
                hanging(bm, roots2, lambda ab: interp(ab, [(1.0, -0.060), (math.pi, -0.120)]), 0.020, 0.034, 0.0100, 0.012, 489)
            if scene:
                # the stacked crown: short pieces standing out round the crown, the teased top
                rng = random.Random(491)
                for i in range(13):
                    az = math.pi + (i - 6) * 0.20 + 0.08 * (rng.random() - 0.5); az = az if az <= math.pi else az - 2 * math.pi
                    path = drape(az, 0.165 - 0.010 * abs(i - 6) / 6, 0.090 + 0.025 * rng.random(), 0.026 * T['stack'])
                    if len(path) >= 4: lens(bm, path, 0.036 + 0.010 * rng.random(), 0.012, 0.016)
            made.append(('weighted', piece(bm, 'barber_%s_fall' % tag, subdiv=1), hang_w))

    # ================================================================== STRAIGHT CURTAIN
    elif kind == 'STRAIGHT CURTAIN':
        T = dict(fringe=0.040, length=-0.320); T.update(spec.get('take') or {})
        FR = T['fringe']    # the blunt fringe, straight across at the brows
        def line(q):
            ab = abs(az_of(q)); return grow_line(ab) + 0.003 * math.sin(7 * az_of(q))
        def keep(q): return q.z > line(q) - 0.003
        paint_scalp(keep)
        def down_out(q, n): return tangent(Vector((q.x * 2.0, -0.6 if q.y < -0.05 else 0.4, -1.0)), n)
        def thick(pos, nor):
            rel = three(pos, nor, down_out, 501)
            out = []
            for p, n, c in zip(pos, nor, rel):
                q = p - C; above = q.z - line(q)
                t = (0.0060 + 0.0025 * sstep(0.0, 0.16, q.z)) * (0.40 + 0.60 * sstep(0.0, 0.020, above))
                out.append(max(0.0015, t + 0.0045 * c - 0.0016))   # the clumps deeper: strands, not a hood
            return out
        made.append(shell('barber_%s_cap' % tag, keep, thick, subdiv=2, rim=0.0018))
        bm = bmesh.new(); rng = random.Random(503)
        # the fringe: blunt locks from the front of the top down over the forehead to the brows, cut on one line
        for i in range(17):
            az = -0.64 + 1.28 * (i + 0.5) / 17 + 0.03 * (rng.random() - 0.5)
            path = drape(az, 0.140, FR + 0.008 * (rng.random() - 0.5) + 0.012 * sstep(0.45, 0.62, abs(az)), 0.014 + 0.005 * (i % 2))
            if len(path) >= 4: blade(bm, path, 0.030 + 0.006 * rng.random(), 0.010, flat, point=0.25)   # lying on the brow, a piecey blunt edge
        made.append(piece(bm, 'barber_%s_fringe' % tag, subdiv=1))
        bc = bmesh.new()
        roots = darts(scalp_points(lambda q: abs(az_of(q)) > 0.66 and line(q) + 0.010 < q.z < 0.150), 0.018, 507)
        rng = random.Random(509)
        for R in roots:
            q = R - C; az = az_of(q); ab = abs(az)
            z_end = interp(ab, [(0.66, T['length'] + 0.020), (1.5, T['length']), (math.pi, T['length'] - 0.020)]) + 0.014 * (rng.random() - 0.5)   # blunt, one line, cut by hand
            path = drape(az, q.z, z_end, 0.010 + 0.010 * rng.random())   # two depths: the pieces lie over each other and shade
            if len(path) < 4: continue
            m_ = path[len(path) // 2] - C; across = Vector((m_.x, m_.y, 0.0)).normalized()   # thin out from the head: a flat curtain
            blade(bc, path, 0.030 + 0.008 * rng.random(), 0.010, across, point=0.30)
        made.append(('weighted', piece(bc, 'barber_%s_curtain' % tag, subdiv=1), hang_w))

    return made
