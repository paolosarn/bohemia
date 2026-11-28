#!/usr/bin/env python3
"""BOHEMIA -- CHARACTER 5, 11/28/26: AN IMPLANT ON THE BODY, THE ONE PLACE IT IS MADE (VAMILY rule 486; rule 495(b): one thing, one place).

Rule 486 (Paolo 11/27: 'I think it definitely would be possible to get a cybernetic implant. It would just be pretty expensive...
probably one of the most expensive things you can do... it'd be fucked up black market shit though'): (a) real tech only, salvaged,
never chrome; (b) a back-room fit; (c) among the dearest things (records/target/bb/implants.json, ECONOMY THREE's prices); (d) 'a man
who lost a limb to a debilitating injury can come back with a powered one; it changes what he can do and how he looks'.

THIS FILE OWNS HOW AN IMPLANT SITS ON A BODY. A person carries it as data, his roll's own line ('implants': ['powered_knee']), and
the barber's build (tools/bohemia_character_the_barber_on_the_skull.py, the door every person goes through: the nine enemies, the
champions, the rare men, RUN TWO's people) hands the look to dress() here LAST, after his trousers, shoes, kit and outfit, so the
implant can take away what it replaces. No caller patches another's module for it.

WHY THE LEG (CHARACTER 2's three loops on the face and CHARACTER 3's powered arm, records/BOHEMIA_CHARACTER_TWO_IMPLANTS_HOW_THEY_LOOK
_11_27_26.md, records/BOHEMIA_CHARACTER_THREE_THE_POWERED_ARM_11_27_26.md, CHARACTER 4's record section 5): at the fight's size (57 px a
metre, a man about 110 px tall) a head is ten pixels and a forearm under a sleeve is nothing; what reads is a SILHOUETTE. A shin is
about 7 px wide there; a prosthetic pylon is a 30 mm tube, 2 px. One leg that turns into a pole under a black knee reads at a glance.

THE POWERED KNEE, REAL (implants.json 'powered_knee', 1,500 batteries: 'a computer sets the knee's resistance every step'): a
microprocessor knee of the C-Leg kind (Ottobock C-Leg, about $35,600 each, VA 2006; Ossur's Power Knee 25 hours a charge), for a man
who lost his leg ABOVE the knee: a laminated SOCKET (laid up for another, paler man) on what is left of his thigh, a pyramid adapter, the KNEE UNIT (an axle head and a
long housing that holds the hydraulics, the sensors and the board), a tube adapter, a bare PYLON (a 30 mm aluminium or titanium tube)
down to a carbon foot inside his own boot. Salvaged and refitted in a back room: the socket was laminated for another man's thigh, so
its lip is packed and duct-taped where it meets his; the knee's own battery is long dead, so an outside pack in faded safety orange is
taped to the housing with its lead run into the knee's charge port: the one warm spot, the same refit as the powered arm's. His
trouser leg is cut off above it, ragged, so he can get at the knee (it is cleaned of dust and its pack swapped every night). Never
chrome: a pale laminate made for another man's skin, a graphite housing scuffed to the aluminium at its rails, a dull tube, grey tape.

WHAT IT TAKES AWAY (so the build stays one man, the rule 495 way, with nothing hidden by a flag): his own leg below the socket is
drawn in towards the pylon's axis inside the parts (the vertices kept, so every later step of the build that reads the body by index
still reads it); every garment and kit face on that leg between the trouser's cut and the boot's collar is removed (the trouser leg,
a shin guard, a leg wrap); the trouser's edge over the socket is let out so the socket never comes through the cloth. The boot stays:
the prosthetic foot wears it, and a dark sock of rubber closes its collar round the pylon.

WHO WEARS ONE: HIRES' old guard (rare_5, records/hires/BOHEMIA_HIRES_THE_RARE_ROLL.json): a Guard sergeant who came back on one.
Record: records/BOHEMIA_CHARACTER_FIVE_THE_POWERED_KNEE_11_28_26.md.

REFERENCE CHECK (the compare law): the twin is the wall's man (records/target/cook3/rig/thug/rig_S.png) at the same cell and the
wearer's own look before the implant; the real things: an Ottobock C-Leg (a graphite housing on a long shin frame, a pyramid adapter),
a laminated transfemoral socket in a skin stockinette, a 30 mm pylon and its tube clamps, a boot on a prosthetic foot. No reference
game.

    import bohemia_character_implants as IMPLANTS; IMPLANTS.dress(L, ['powered_knee'])     (inside the barber's build)
    python3 tools/bohemia_character_implants.py list                                          (who wears what, from every roll)
"""
import math, os, json

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# ---- THE COLOURS AT THE SOURCE (the rig's source pass lays the grime and the light) -------------------------------------
# loop 2 (looking, rare_5 at 1:1 and x3): a carbon socket in dark trousers was one more dark band; a laminated socket is often
# laid up in a 'skin' stockinette, and this one was laminated for ANOTHER man's thigh: a pale man's skin on a deep-skinned one
LAMINATE, LAMINATE_DK = (178, 142, 118), (138, 108, 88)  # the socket's pale laminate, its sweat-darkened trimmed lip
TAPE, TAPE_DK = (156, 156, 148), (112, 112, 106)         # duct tape, its edge (the arm's)
HOUSING, RAIL = (44, 45, 48), (112, 114, 116)            # the knee's graphite housing; its side rails scuffed to the aluminium
AXLE = (70, 72, 74)                                       # the axle head's cap
PYLON = (172, 170, 164)                                   # a bare tube, matte, dusted: never chrome (loop 2: a value up, it read as the knee's dark)
CLAMP = (30, 30, 32)                                      # the tube adapters' clamps
PACK, PACK_DK = (192, 106, 42), (120, 66, 30)            # the outside battery in faded safety orange (the arm's: one warm spot)
LEAD = (24, 24, 24)
CARBON, CARBON_LT = (34, 34, 37), (66, 66, 70)          # the powered arm's matte carbon socket, its trim
GUNMETAL, JOINT = (84, 86, 88), (42, 42, 44)             # the arm's hand shell, its knuckles and finger joints
SOCK = (22, 21, 20)                                       # the rubber sock that closes the boot's collar round the pylon
if os.environ.get('BOHEMIA_KNEE_PLANT') or os.environ.get('BOHEMIA_PARM_PLANT'): PACK = (0, 255, 0)   # a planted test colour: where a pack lands in each turn

# ---- THE HEIGHTS (the body's own units; tools/bohemia_character_garments_legs.py: hip 0.66, knee joint 0.352, ankle 0.09) ---------
Z_TRIM = 0.478      # the trouser leg's ragged cut, a hand over the knee (loop 2: higher, so the socket shows as a band)
Z_SOCK_TOP = 0.535  # the socket's top (under the trouser, thin there so the cloth lies over it)
Z_SOCK_END = 0.405  # the socket's widest bottom ring; its cup closes 2 cm under it onto the adapter
Z_HOUSING_END = 0.245  # the housing's foot; the pylon from there into the boot
Z_PYLON_TOP = 0.262

KNEES = {'powered_knee': 1, 'powered_knee_right': -1}   # +1 his left leg (+x, the 'L' bones), -1 his right
ARMS = {'powered_arm': 1, 'powered_arm_right': -1}     # +1 his left forearm (his gun hand his own), -1 his right (CHARACTER 4: the heavies' champion)


def sstep(a, b, t):
    if a == b: return 1.0 if t >= b else 0.0
    t = max(0.0, min(1.0, (t - a) / (b - a))); return t * t * (3 - 2 * t)


def dress(L, implants):
    """the implants on a look (in memory): run LAST, after every other piece the look's extra() makes"""
    names = [n for n in (implants or []) if n in KNEES or n in ARMS]
    unknown = [n for n in (implants or []) if n not in names]
    assert not unknown, 'no body piece for implant(s) %s' % unknown
    if not names: return L
    old = L.get('extra')
    one = lambda X, n: knee_pieces(X, KNEES[n]) if n in KNEES else arm_pieces(X, ARMS[n])
    L['extra'] = lambda X, old=old, names=names: ((old(X) or []) if old else []) + sum((one(X, n) for n in names), [])
    L['implants'] = list(names)
    return L


def knee_pieces(X, side=1):
    import bohemia_character_garments_base as BASE
    K_ = BASE.kit(X)
    V, M, Mi, R = K_['V'], X['M'], X['Mi'], X['R']
    new_obj, finish, ring_pts, surf = K_['new_obj'], K_['finish'], K_['ring_pts'], K_['surf']
    bmesh, mat, body, arm, sc, tag, fam_v = X['bmesh'], X['mat'], X['body'], X['arm'], X['sc'], X['tag'], X['fam_v']
    top_ = X.get('top_', 0.07)     # the boot's collar (the body build's own shoe top)
    assert top_ < Z_HOUSING_END - 0.04, 'a %.2f boot shaft covers the knee: the powered knee is for a man in low boots' % top_
    s = 'L' if side == 1 else 'R'
    full = lambda bn: next(b.name for b in arm.data.bones if b.name.endswith(bn) or b.name == bn)
    joint = lambda bn: arm.matrix_world @ arm.data.bones[full(bn)].head_local
    HIP, KNEE, ANKLE = joint('leg_joint_%s_1' % s), joint('leg_joint_%s_2' % s), joint('leg_joint_%s_3' % s)
    THIGH, SHIN = full('leg_joint_%s_1' % s), full('leg_joint_%s_2' % s)

    def axis(z):
        """the leg's own axis at height z: hip to knee above the knee joint, knee to ankle under it"""
        a, b = (HIP, KNEE) if z >= KNEE.z else (KNEE, ANKLE)
        t = (z - a.z) / (b.z - a.z) if abs(b.z - a.z) > 1e-6 else 0.0
        return a.lerp(b, t)

    def on_leg(p, margin=0.05):
        """a point on this leg's column (not the other leg, not a hand at his side)"""
        if p.x * side <= 0.012: return False
        c = axis(p.z); return math.hypot(p.x - c.x, p.y - c.y) < 0.075 + margin

    def rigid(o, w):
        """the whole piece on one bone (w a bone name) or by height (w a function of the world point to {bone: weight})"""
        for vg in list(o.vertex_groups): o.vertex_groups.remove(vg)
        groups = {}
        for v in o.data.vertices:
            ws = {w: 1.0} if isinstance(w, str) else w(M @ v.co)
            for bn, wt in ws.items():
                if wt <= 1e-4: continue
                if bn not in groups: groups[bn] = o.vertex_groups.new(name=bn)
                groups[bn].add([v.index], wt, 'REPLACE')
        return o

    def paint(o, rules):
        idx = []
        for k, (col, _) in enumerate(rules):
            o.data.materials.append(mat('%s_m%d' % (o.name, k), col)); idx.append(len(o.data.materials) - 1)
        for f in o.data.polygons:
            c = M @ f.center
            for k, (_, test) in enumerate(rules):
                if test(c, f): f.material_index = idx[k]; break
        return o

    def cyl(bm, p0, p1, r0, r1=None, seg=14):
        d = p1 - p0; q = d.normalized().to_track_quat('Z', 'Y')
        res = bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=seg, radius1=r0, radius2=r0 if r1 is None else r1, depth=d.length)
        for v in res['verts']: v.co = (p0 + p1) * 0.5 + q @ v.co

    made = []
    U, W = V((1, 0, 0)), V((0, -1, 0))

    # 1. THE SOCKET'S RINGS, measured off his thigh BEFORE the leg is taken in (the kit's surface is his whole body as built)
    def sock_off(z): return 0.004 + 0.011 * sstep(Z_SOCK_TOP, Z_SOCK_TOP - 0.06, z)
    zs = []; z = Z_SOCK_TOP
    while z > Z_SOCK_END + 1e-6: zs.append(z); z -= 0.016
    zs.append(Z_SOCK_END)
    rings = [ring_pts(axis(z), U, W, n=32, off=sock_off(z)) for z in zs]
    # the cup: the bottom ring drawn in to the pyramid adapter over 2 cm (a socket's distal end is round, not cut)
    c_end = axis(Z_SOCK_END); bottom = rings[len(zs) - 1]
    for dz, f in ((0.008, 0.80), (0.015, 0.56), (0.020, 0.34)):
        cz = axis(Z_SOCK_END - dz)
        rings.append([(cz + (p - c_end) * f, d) for p, d in bottom])
    r_end = sum((p - c_end).length for p, _ in rings[len(zs) - 1]) / 32
    bm = bmesh.new(); grid = [[bm.verts.new(p) for p, _ in rg] for rg in rings]
    for a, b in zip(grid, grid[1:]):
        for j in range(32): bm.faces.new((a[j], a[(j + 1) % 32], b[(j + 1) % 32], b[j]))
    bm.faces.new(grid[-1][::-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    sock = finish(new_obj(bm, 'knee_socket'), LAMINATE, 'knee_socket', 1, 0)
    paint(sock, [(LAMINATE_DK, lambda c, f: c.z > Z_SOCK_TOP - 0.012 or c.z < Z_SOCK_END - 0.008)])
    made.append(rigid(sock, THIGH))
    # the TAPE where it was refitted: round the socket just under the trouser's cut, and a second wrap at its bottom
    for i, (zt, w) in enumerate(((Z_TRIM - 0.016, 0.024), (Z_SOCK_END + 0.012, 0.018))):
        tp = ring_pts(axis(zt), U, W, n=32, off=sock_off(zt) + 0.002)
        made.append(rigid(K_['band']('knee_tape_%d' % i, [tp], w, 0.005, TAPE if i == 0 else TAPE_DK), THIGH))

    # 2. THE KNEE UNIT: the pyramid adapter under the cup, the axle head at his knee joint, the long housing down the shin
    k0 = axis(KNEE.z)
    sh = (ANKLE - KNEE).normalized()                 # down the shin
    bm = bmesh.new(); cyl(bm, axis(Z_SOCK_END - 0.020), axis(KNEE.z + 0.020), 0.019, 0.024, seg=12)
    made.append(rigid(finish(new_obj(bm, 'knee_adapter'), CLAMP, 'knee_adapter', 0, 0), THIGH))
    # (never a piece named 'head': DIRECTION's master rig frames the portrait on every object whose name holds 'head', and the
    # first build named this 'knee_head': the face was framed from his knee to his crown, 1.33 m, measured in portrait.json)
    bm = bmesh.new(); cyl(bm, k0 - U * 0.040, k0 + U * 0.040, 0.034, seg=16)
    axle = finish(new_obj(bm, 'knee_axle'), HOUSING, 'knee_axle', 0, 0)
    paint(axle, [(AXLE, lambda c, f: abs((c - k0).dot(U)) > 0.034)])
    made.append(rigid(axle, THIGH))
    # the housing: a rounded box from the axle down the shin, 64 x 70 mm under the head narrowing to 50 x 46 mm at its foot
    hz0, hz1 = KNEE.z - 0.006, Z_HOUSING_END
    bm = bmesh.new(); r = bmesh.ops.create_cube(bm, size=2.0)
    bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=3, use_grid_fill=True)
    c0, c1 = axis(hz0), axis(hz1); fw = sh.cross(U).normalized()   # fw: the housing's front-back direction
    if fw.y > 0: fw = -fw                                            # -y is his front
    for v in bm.verts:
        x, y, zz = v.co; t = (1 - zz) / 2                            # 0 at the top, 1 at the foot
        cc = c0.lerp(c1, t)
        hx = 0.032 - 0.007 * t; hy = 0.035 - 0.012 * t
        rr = 1.0 - 0.18 * (abs(x) * abs(y)) ** 2                     # the box's corners rounded in
        v.co = cc + U * (x * hx * rr) + fw * (y * hy * rr - 0.004)
    hous = finish(new_obj(bm, 'knee_housing'), HOUSING, 'knee_housing', 1, 0)
    paint(hous, [(RAIL, lambda c, f: abs((c - axis(c.z)).dot(U)) > 0.024 and (c - axis(c.z)).dot(fw) < 0.010)])
    made.append(rigid(hous, SHIN))

    # 3. THE PYLON: a bare tube from the housing's foot into his boot, a clamp at each end, tape round the top clamp
    p_top, p_bot = axis(Z_PYLON_TOP), axis(top_ - 0.035)
    bm = bmesh.new(); cyl(bm, p_top, p_bot, 0.0155, seg=12)
    made.append(rigid(finish(new_obj(bm, 'knee_pylon'), PYLON, 'knee_pylon', 0, 0), SHIN))
    bm = bmesh.new()
    cyl(bm, axis(Z_HOUSING_END + 0.004), axis(Z_HOUSING_END - 0.022), 0.022, seg=12)
    cyl(bm, axis(top_ + 0.030), axis(top_ + 0.006), 0.021, seg=12)
    made.append(rigid(finish(new_obj(bm, 'knee_clamps'), CLAMP, 'knee_clamps', 0, 0), SHIN))
    tp = [(axis(Z_HOUSING_END - 0.009) + (U * math.cos(2 * math.pi * i / 24) + W * math.sin(2 * math.pi * i / 24)) * 0.0225,
           U * math.cos(2 * math.pi * i / 24) + W * math.sin(2 * math.pi * i / 24)) for i in range(24)]
    made.append(rigid(K_['band']('knee_tape_2', [tp], 0.020, 0.004, TAPE), SHIN))
    # the boot's collar closed round the pylon by a rubber sock (the prosthetic foot is in his boot)
    cb = axis(top_ - 0.004); cr = ring_pts(cb, U, W, n=24, off=0.010)
    bm = bmesh.new(); outer = [bm.verts.new(p) for p, _ in cr]
    inner = [bm.verts.new(cb + (p - cb).normalized() * 0.017) for p, _ in cr]
    for j in range(24): bm.faces.new((outer[j], outer[(j + 1) % 24], inner[(j + 1) % 24], inner[j]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    made.append(rigid(finish(new_obj(bm, 'knee_sock'), SOCK, 'knee_sock', 0, 0), SHIN))

    # 4. THE BATTERY: an outside pack taped to the housing's outer front, black tape across it, its lead up into the knee's port
    pz = KNEE.z - 0.055; pc0 = axis(pz)
    out = (U * side * 0.62 + fw * 0.78).normalized()
    hx_at = 0.032 - 0.007 * ((hz0 - pz) / (hz0 - hz1)); hy_at = 0.035 - 0.012 * ((hz0 - pz) / (hz0 - hz1))
    reach = min(hx_at / max(1e-6, abs(out.dot(U))), hy_at / max(1e-6, abs(out.dot(fw))))   # the housing's box face along `out`
    pc = pc0 + out * (reach + 0.017 + 0.002)
    across = sh.cross(out).normalized()
    bm = bmesh.new(); r = bmesh.ops.create_cube(bm, size=2.0)
    for v in r['verts']:
        x, y, zz = v.co; v.co = pc + out * (x * 0.017) + across * (y * 0.0275) + (-sh) * (zz * 0.045)
    bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=5, use_grid_fill=True)
    pack = finish(new_obj(bm, 'knee_pack'), PACK, 'knee_pack', 1, 0)
    paint(pack, [(LEAD, lambda c, f: abs((c - pc).dot(sh)) < 0.008), (PACK_DK, lambda c, f: (c - pc).dot(out) < -0.012)])
    made.append(rigid(pack, SHIN))
    p0 = pc - sh * 0.045; p1 = k0 + fw * 0.030 + U * side * 0.018; mid = (p0 + p1) * 0.5 + out * 0.016
    bm = bmesh.new()
    for a, b in ((p0, mid), (mid, p1)): cyl(bm, a, b, 0.0045, seg=8)
    made.append(rigid(finish(new_obj(bm, 'knee_lead'), LEAD, 'knee_lead', 0, 0), SHIN))

    # 5. WHAT IT REPLACES. His own leg under the socket drawn in to the pylon's axis (inside the parts), the vertices kept
    lo, hi = top_ - 0.035, Z_SOCK_END + 0.012
    def envelope(z):
        """how far from the axis his own leg may stand at z: the socket's cup from its bottom ring to the adapter, a thread under it"""
        if z >= hi: return None
        if z >= Z_SOCK_END - 0.020: return 0.010 + (r_end - 0.018) * sstep(Z_SOCK_END - 0.020, hi, z)
        return 0.010
    taken = 0
    for v, fm in zip(body.data.vertices, fam_v):
        if fm not in ('thigh', 'shin', 'foot'): continue
        p = M @ v.co
        if not (lo < p.z < hi) or not on_leg(p): continue
        e = envelope(p.z); c = axis(p.z); d = V((p.x - c.x, p.y - c.y, 0.0))
        k = sstep(lo, lo + 0.022, p.z)          # inside the boot it eases back to his own ankle
        lim = e * k + d.length * (1 - k)
        if d.length > lim and d.length > 1e-6:
            v.co = Mi @ (V((c.x, c.y, p.z)) + d * (lim / d.length)); taken += 1
    body.data.update()
    # every garment and kit face on this leg between the boot's collar and the trouser's ragged cut goes; the cloth over the socket
    # is let out so the socket never comes through it
    mine = set(id(o) for o in made)
    def cut_at(c): return Z_TRIM + 0.009 * (0.5 + 0.5 * math.sin(53 * c.x + 2.0) * math.cos(47 * c.y + 1.0))
    cut_faces = 0
    for o in list(sc.objects):
        if o.type != 'MESH' or o is body or id(o) in mine or not o.data.polygons: continue
        Mo = o.matrix_world; Moi = Mo.inverted()
        bm = bmesh.new(); bm.from_mesh(o.data)
        # loop 3 (looking, rare_5 x6): a shin guard's last row stood blue at the boot's collar; a piece of the boot (the shoe,
        # its collar, soles, eyelets) lies wholly under the collar and keeps every face, anything that reaches above it goes
        # down into the boot, where the boot hides the cut
        low = top_ + 0.012 if max((Mo @ v.co).z for v in bm.verts) <= top_ + 0.03 else top_ - 0.03
        kill = [f for f in bm.faces if (lambda c: low < c.z < cut_at(c) and on_leg(c))(Mo @ f.calc_center_median())]
        if kill:
            bmesh.ops.delete(bm, geom=kill, context='FACES'); cut_faces += len(kill)
            bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
        for v in bm.verts:
            p = Mo @ v.co
            if not (Z_TRIM - 0.02 < p.z < Z_SOCK_TOP + 0.03) or not on_leg(p): continue
            c = axis(p.z); d = V((p.x - c.x, p.y - c.y, 0.0))
            if d.length < 1e-6: continue
            v.co = Moi @ (p + d.normalized() * (sock_off(min(p.z, Z_SOCK_TOP)) + 0.002) * sstep(Z_SOCK_TOP + 0.03, Z_SOCK_TOP - 0.01, p.z))
        bm.to_mesh(o.data); bm.free(); o.data.update()
    assert not [o.name for o in made if 'head' in o.name.lower()], 'a piece named head: the portrait would frame it'
    print('IMPLANT powered knee (%s leg): hip %.3f knee %.3f ankle %.3f, boot top %.3f; %d of his own leg drawn in, %d garment faces cut'
          % (s, HIP.z, KNEE.z, ANKLE.z, top_, taken, cut_faces), flush=True)
    return made


def arm_pieces(X, side=1):
    """THE POWERED ARM (CHARACTER 3, 11/27, records/BOHEMIA_CHARACTER_THREE_THE_POWERED_ARM_11_27_26.md; moved here by CHARACTER 5, 11/28,
    from tools/bohemia_character_three_the_powered_arm.py, where it was patched into the nine enemies' body_pieces): a myoelectric hand
    in a carbon socket below the elbow, salvaged: the socket taped where it did not fit, a gunmetal hand, an outside battery taped on.
    Side 1 his left forearm (+x, garments_base arm_s and arm_ring), -1 his right."""
    import bohemia_character_garments_base as BASE
    K_ = BASE.kit(X)
    V, M, cloth, band, arm_ring, arm_s, new_obj, finish = (K_[n] for n in ('V', 'M', 'cloth', 'band', 'arm_ring', 'arm_s', 'new_obj', 'finish'))
    EL, WR = K_['EL'], K_['WR']
    bmesh, mat, bpy = X['bmesh'], X['mat'], K_['bpy']
    ring_i = 0 if side == 1 else 1
    made = []

    def paint(o, rules):
        idx = []
        for k, (col, _) in enumerate(rules):
            o.data.materials.append(mat('%s_m%d' % (o.name, k), col)); idx.append(len(o.data.materials) - 1)
        for f in o.data.polygons:
            c = M @ f.center
            for k, (_, test) in enumerate(rules):
                if test(c, f): f.material_index = idx[k]; break
        return o

    def at(s):   # the left arm's axis point at arm parameter s (1 the elbow, 2 the wrist), mirrored to this side
        a, b = EL, WR; p = a.lerp(b, max(0.0, min(1.5, s - 1.0)))
        return V((p.x * side, p.y, p.z))

    # the SOCKET: a rigid shell on the forearm, under the elbow to the wrist
    keep = lambda fm, c: fm == 'fore' and c.x * side > 0 and 1.07 < arm_s(fm, c) < 1.97
    sock = cloth('parm_socket', keep, lambda p: 0.016, CARBON, rim=0.007, fams=('fore',))
    if sock is not None:
        paint(sock, [(CARBON_LT, lambda c, f: arm_s('fore', c) < 1.12)])
        made.append(sock)
    # the TAPE where it was refitted: at the trim and round the middle
    for i, (s_, w) in enumerate(((1.13, 0.034), (1.55, 0.026))):
        made.append(band('parm_tape_%d' % i, [arm_ring(s_, 0.020)[ring_i]], w, 0.007, TAPE if i == 0 else TAPE_DK))
    # the HAND: his own hand's shape 5 mm out, gunmetal, the joints darker
    ax = (at(2.0) - at(1.0)).normalized()
    for h in X['hands']:
        g = X['hand_mesh'](*h)
        xs = [(M @ v.co).x for v in g.data.vertices]
        if not xs or (sum(xs) / len(xs)) * side <= 0:
            bpy.data.objects.remove(g, do_unlink=True); continue
        g.name = 'parm_hand'
        for v in g.data.vertices: v.co = v.co + v.normal * 0.008   # loop 3: at 5 mm his own knuckles came through the shell
        finish(g, GUNMETAL, 'parm_hand', 0, 0)
        wr = at(2.0)
        def joint(c, f, wr=wr):
            d = (c - wr).dot(ax)                                    # along the hand from the wrist: the knuckles and two finger joints
            return any(abs(d - k) < 0.007 for k in (0.088, 0.118, 0.142))
        paint(g, [(JOINT, joint)])
        made.append(g)
    # the BATTERY: an outside pack on the socket's outer side near the elbow, black tape across it, its lead into the rim
    # loop 1 (looking, powered_arm_0 x8): 2.4 x 5.6 x 6.6 cm sat inside the socket's own surface and drew nothing; the render is
    # 57 px a metre (1.75 cm a pixel), so the pack is 9 cm long, 5.5 cm wide and 3.4 cm proud, on the front of his forearm's
    # outer side, where the front three turns see it
    # loop 3 (a flat render of the posed arm): placed off the ring's widest point it sat inside the socket; now off the forearm's
    # own surface under a point 12 cm out to the front and side, along that surface's normal, past the socket and the tape
    c0 = at(1.36); want = V((side * 0.72, -0.70, 0.0)).normalized()
    loc, nrm = K_['surf'](c0 + want * 0.12)
    out = (nrm - ax * nrm.dot(ax)).normalized()
    pc = loc + out * (0.016 + 0.008 + 0.017)
    r_out = (loc - c0).dot(out)
    up = ax; across = up.cross(out).normalized()
    bm = bmesh.new(); r = bmesh.ops.create_cube(bm, size=2.0)
    for v in r['verts']:
        x, y, z = v.co; v.co = pc + out * (x * 0.017) + across * (y * 0.0275) + up * (z * 0.045)
    # loop 2 (a planted green, 0 pixels in eight turns): its four sides' centres sat on the tape's line, so the whole box took the
    # tape's black; cut finer, the tape is a stripe
    bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=5, use_grid_fill=True)
    pack = finish(new_obj(bm, 'parm_pack'), PACK, 'parm_pack', 1, 0)
    paint(pack, [(LEAD, lambda c, f: abs((c - pc).dot(up)) < 0.008), (PACK_DK, lambda c, f: (c - pc).dot(out) < -0.012)])
    made.append(pack)
    p0 = pc + up * 0.045; p1 = at(1.10) + out * (r_out + 0.022); mid = (p0 + p1) * 0.5 + out * 0.018
    bm = bmesh.new()
    for a, b in ((p0, mid), (mid, p1)):
        d = b - a; q = d.normalized().to_track_quat('Z', 'Y')
        res = bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=8, radius1=0.0045, radius2=0.0045, depth=d.length)
        for v in res['verts']: v.co = (a + b) * 0.5 + q @ v.co
    made.append(finish(new_obj(bm, 'parm_lead'), LEAD, 'parm_lead', 0, 0))
    return [m for m in made if m is not None]


def worn():
    """who wears an implant, from every roll a person is built from (a roll line's 'implants')"""
    out = []
    for d, _, fs in os.walk(os.path.join(ROOT, 'records')):
        for f in fs:
            if not (f.endswith('.json') and 'ROLL' in f): continue
            try: R = json.load(open(os.path.join(d, f)))
            except (ValueError, OSError): continue
            if not isinstance(R, list): continue
            for p in R:
                if isinstance(p, dict) and p.get('implants'): out.append((os.path.relpath(os.path.join(d, f), ROOT), p.get('id'), p['implants']))
    return out


if __name__ == '__main__':
    import sys
    if sys.argv[1:] == ['list']:
        for row in worn(): print(*row)
