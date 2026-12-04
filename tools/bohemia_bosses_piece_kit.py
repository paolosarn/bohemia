#!/usr/bin/env python3
"""BOHEMIA -- BOSSES: the one kit a boss's own pieces are modelled with (12/4/26, rule 495(b): shared logic lives once).

Every boss tool from THE SOIL on builds his pieces with kit(X) instead of re-stating these helpers inside its own boss_pieces().
They are the helpers tools/bohemia_bosses_sixteen_to_eighteen_11_18_26.py states inside its boss_pieces (COOK ARMOUR's shapes, re-stated
there because closures cannot be imported), lifted out verbatim so the next boss imports them. The older tools keep their own copies:
they made pictures that already ship and are not re-run, so moving them would change nothing a player sees and risk what does.

Use, inside a boss tool's boss_pieces(names, X):
    K = kit(X)
    hb, fc, ax, wd, th = K.hand(True)                     # his right fist: its bone, centre, the hand's axis, the way a held thing
    bm = K.bmesh.new(); K.cyl(bm, fc, fc + wd * 0.5, 0.01)    # points out of the fist (wd) and the thumb's side (th)
    made.append(K.solid('name', bm, (r, g, b), hb, 0))
"""
import math
from types import SimpleNamespace


def kit(X):
    import bohemia_character_garments_base as BASE
    K_ = BASE.kit(X)
    V, M = K_['V'], K_['M']
    band, ring_pts, finish, new_obj, front = K_['band'], K_['ring_pts'], K_['finish'], K_['new_obj'], K_['front']
    bmesh = X['bmesh']; arm = X['arm']; section = X['section']; L = X['L']; mat = X['mat']
    full = lambda bn: next(b.name for b in arm.data.bones if b.name.endswith(bn) or b.name == bn)
    over = (0.022 if (L.get('worn') or {}).get('outer') or isinstance(L.get('coat'), dict) else 0.0)

    def solid(key, bm, colour, bone, subdiv=1):
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
        o = new_obj(bm, key)
        for vg in list(o.vertex_groups): o.vertex_groups.remove(vg)
        vg = o.vertex_groups.new(name=full(bone)); vg.add(list(range(len(o.data.vertices))), 1.0, 'REPLACE')
        return finish(o, colour, key, subdiv, 0)

    def weighted(o, wfn):
        if o is None: return None
        for vg in list(o.vertex_groups): o.vertex_groups.remove(vg)
        groups = {}
        for v in o.data.vertices:
            for bn, w in wfn(M @ v.co).items():
                if w <= 1e-4: continue
                if bn not in groups: groups[bn] = o.vertex_groups.new(name=full(bn))
                groups[bn].add([v.index], w, 'REPLACE')
        return o

    def torso_w(p):
        a3 = BASE.sstep(0.90, 1.00, p.z); a1 = BASE.sstep(0.80, 0.70, p.z)
        return {'torso_joint_3': a3, 'Skeleton_torso_joint_1': a1, 'Skeleton_torso_joint_2': max(0.0, 1.0 - a3 - a1)}

    def paint(o, key, colour, pick):
        o.data.materials.append(mat(key, colour)); k = len(o.data.materials) - 1
        R3 = M.to_3x3()
        for f in o.data.polygons:
            if pick(M @ f.center, (R3 @ f.normal).normalized()): f.material_index = k
        return o

    def box(bm, c, ax, ay, az):
        r = bmesh.ops.create_cube(bm, size=2.0)
        for v in r['verts']:
            x, y, z = v.co; v.co = c + ax * x + ay * y + az * z

    def cyl(bm, p0, p1, r0, r1=None, seg=12):
        d = p1 - p0; q = d.normalized().to_track_quat('Z', 'Y')
        res = bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=seg, radius1=r0, radius2=r0 if r1 is None else r1, depth=d.length)
        for v in res['verts']: v.co = (p0 + p1) * 0.5 + q @ v.co

    def ball(bm, c, r, seg=10, ring=6, sq=(1, 1, 1)):
        res = bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=ring, radius=r)
        for v in res['verts']: v.co = c + V((v.co.x * sq[0], v.co.y * sq[1], v.co.z * sq[2]))

    def pipe(bm, pts, r, seg=10):
        for a, b in zip(pts, pts[1:]): cyl(bm, a, b, r, seg=seg)
        for p in pts[1:-1]: ball(bm, p, r, seg=seg, ring=5)

    def hand(right=True):
        hb, wr, ax, wd, th, ln, width = next(h for h in X['hands'] if (h[1].x < 0) == right)
        return hb, wr + ax * (ln * 0.42), ax, wd, th

    def torso_ring(z, off):
        s = section(z, ('torso',)); return ring_pts(V((0.0, s['cy'], z)), V((1, 0, 0)), V((0, -1, 0)), n=56, off=off)

    def noise(c, s):
        return 0.5 + 0.5 * math.sin(23 * c.x + 9 * c.z + s) * math.cos(17 * c.y - 13 * c.z + 2.1 * c.x + s * 0.7)

    def hip(x, z):
        """a point on his hip, out to the side of the belt line (x > 0 his left, x < 0 his right)"""
        s_ = section(z, ('torso',)); return V((x, s_['cy'] - 0.02, z))

    def back(z, out=0.030):
        """how far behind him his back is at height z, over whatever he wears (the map tube's way)"""
        s_ = section(z, ('torso',)); return s_['cy'] + s_['back'] + over + out

    return SimpleNamespace(V=V, M=M, bmesh=bmesh, band=band, ring_pts=ring_pts, front=front, section=section, over=over,
                           solid=solid, weighted=weighted, torso_w=torso_w, paint=paint, box=box, cyl=cyl, ball=ball, pipe=pipe,
                           hand=hand, torso_ring=torso_ring, noise=noise, hip=hip, back=back)


def strip_pack(F, TE, name, tool, note, dressed, strip='faces_bosses.webp'):
    """BOSSES 4's pack (F.pack) with the man's face on the bosses' own strip (the sixteen-to-eighteen tool's way: the fight's first face
    strip is full at the WebP limit, measured 11/17); his look marked dressed, his name and tool in the sheet's 'bosses' line. One pack
    for every boss tool from THE SOIL on (rule 495(b)); F is BOSSES 4's module with the tool's man already put in its globals."""
    import json, os
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    ip = os.path.join(root, 'slices/fight_rig/fight_rig.json'); I0 = json.load(open(ip))
    faces0, bosses0 = I0['faces'], I0['bosses']
    mine = [m for m in (faces0.get('more') or []) if m.get('file') == strip]
    assert mine, 'the bosses face strip is gone: read fight_rig.json faces.more before packing'
    I0['faces'] = dict(file=strip, size=faces0['size'], order=list(mine[0]['order']))
    with open(ip, 'w') as f: f.write(json.dumps(I0, indent=1))
    try:
        F.pack()
    finally:
        I = json.load(open(ip)); tmp = I['faces']
        fz = dict(faces0); more = []
        for m in (fz.get('more') or []):
            if m.get('file') == strip:
                m = dict(m, order=tmp['order'] if tmp.get('file') == strip else m['order'])
                if note not in m.get('by', ''): m['by'] = m.get('by', '') + '; ' + note
            more.append(m)
        fz['more'] = more; I['faces'] = fz
        I['bosses'] = bosses0 if name in bosses0 else bosses0.replace(', kind', ', %s (%s), kind' % (name, tool), 1)
        for p in json.load(open(F.ROLL)):
            lk = TE.look_of(p['id'])
            if lk in I['looks']: I['looks'][lk]['dressed'] = dressed
        with open(ip, 'w') as f: f.write(json.dumps(I, indent=1))
        print('faces on', strip, [m for m in fz['more'] if m.get('file') == strip][0]['order'])
