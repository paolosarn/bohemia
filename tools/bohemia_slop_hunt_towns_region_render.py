#!/usr/bin/env python3
"""BOHEMIA -- SLOP HUNT TOWNS (12/15/26; ask row 1226, Paolo 12/15: 'HUNT DOWN ALL THE DOGSHIT AI SLOP IN THE GAME TO CLEAN IT UP').
THE TOWNS' BAKED SLOP, MENDED AT THE SOURCE AND RENDERED ONLY WHERE IT CHANGED.

The town pictures (slices/settlement_ground_towns/) are renders of each town's 3-D scene (COOK EIGHT's tools/bohemia_cook8_the_shops_read
_12_4_26.py over the towns' own builders). Three things in those scenes could not physically be, or were the look he said never again:
  CRANE   Trades: the scrap yard's gantry crane hangs its engine block from 1.2 to 2.4 m, and the clinic's tent (2.3 m) stands under it:
          the hook's chain and the block come down through the canvas (records/BOHEMIA_SLOP_HUNT_TOWNS_12_15_26.md find 3).
  SIGNS   every tent, shed and shack shop, and every bar and gun patch of bare ground, had its sign on its own post (pole_sign): the
          clinic's cross on a black board on a black stick, the barber's scissors on a stick, the cocktail glass on a post behind the
          bar (find 5; screen law 13, rule 634: 'a black sign with a black stick underneath... never again'). The shop stays what it is
          by its own things (the barber's chair and pole, the gurney and the oxygen, the bar's plank and bottles, the anvil).
A whole town is eight pictures (wide, the upright plain, the phone's right and left; day and night) and a full render of a town is hours
on this box. So the scene is built EXACTLY as COOK EIGHT builds it (the same plan, seeds, layout, light, camera; the post signs are
still built, so every walk check and every move is the same), the mended things are hidden or moved, and Cycles renders only a border
round each change (and its shadow); the region is laid into the shipped picture with a feathered edge, after checking that the ring
round it matches the shipped pixels (the same scene, the same seed: a ring that does not match means a frame that is not this one, and
nothing is laid).

  <venv>/bin/python tools/bohemia_slop_hunt_towns_region_render.py <Town> [tall|wide] [--signs] [--crane] [--quick]
     renders into $SLOP_OUT (a scratch folder, never the repo's records), then lays the regions into slices/settlement_ground_towns/.
Blender 4.2 in a python3.11 venv: python3.11 -m venv v && v/bin/pip install bpy==4.2.0 numpy pillow
"""
import os, sys, json, math
HERE = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(HERE)
sys.path.insert(0, HERE)
SCR = os.environ.get('SLOP_OUT') or '/tmp/slop_hunt_towns_render'
os.makedirs(SCR, exist_ok=True)
SHIP = os.path.join(R, 'slices/settlement_ground_towns')
COOK8 = os.path.join(R, 'records/target/cook_town_screens/cook8')
MARGIN = int(([a.split('=')[1] for a in sys.argv if a.startswith('--margin=')] or ['70'])[0])   # a sign's post and board throw their shadow this far on the picture's ground (12/16: Remnants' day sun throws it farther, --margin=150)
TOP = int(([a.split('=')[1] for a in sys.argv if a.startswith('--top=')] or ['30'])[0])   # 12/16: by night a lit board bounced the lamp onto the wall over it (Blues' scissors); --top=160 reaches it

args = [a for a in sys.argv[1:] if not a.startswith('--')]
TOWN = args[0] if args else None
COMPS = [a for a in args[1:] if a in ('tall', 'wide')] or ['tall', 'wide']
DO_SIGNS, DO_CRANE, QUICK = '--signs' in sys.argv, '--crane' in sys.argv, False   # always full size: only the regions are drawn


def regions_of(meta, crane_too, dx=0):
    """the rectangles that change on one picture: every post sign (its board, post and shadow) and the crane's hook and block. dx: the
    wide picture is the 2060 frame opened EXT px on both sides (settlement_ground.json towns[name].wide.whole.ext, RUN FIVE's rule 383),
    and its outlines are measured in the 2060 frame"""
    out = []
    for o in meta.get('outlines', []):
        if DO_SIGNS and o['name'].startswith('sign_'):
            b = o['box']; out.append([b[0] - MARGIN + dx, b[1] - TOP, b[2] + MARGIN + dx, b[3] + MARGIN])
        if crane_too and o['name'] == 'crane':
            b = o['box']; out.append([b[0] - 20 + dx, b[1] - 20, b[2] + 40 + dx, b[3] + 40])
    return out


PIN = 'a597c08a8'   # the town tools as the shipped pictures were drawn (before SLOP HUNT TOWNS mended them at the source): the scene is
                    # rebuilt THEIR way (the post signs built, so every walk check and move is the shipped one), then mended here
PINNED = ('tools/bohemia_cook8_the_shops_read_12_4_26.py', 'tools/bohemia_cook_every_town_its_own_screen_10_25_26.py')


def pin_sources():
    import subprocess
    d = os.path.join(SCR, 'src_' + PIN); os.makedirs(d, exist_ok=True)
    for f in PINNED:
        out = os.path.join(d, os.path.basename(f))
        if not os.path.exists(out):
            src = subprocess.run(['git', '-C', R, 'show', '%s:%s' % (PIN, f)], capture_output=True, check=True).stdout.decode('utf-8')
            src = src.replace("R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))", "R = %r   # the repo (this copy lives in scratch)" % R, 1)
            open(out, 'w', encoding='utf-8').write(src)
    sys.path.insert(0, d)


def main():
    pin_sources()
    import bpy
    import bohemia_cook8_the_shops_read_12_4_26 as C8
    import bohemia_cook_every_town_its_own_screen_10_25_26 as V
    import bohemia_cook_every_town_tall_and_wide_10_26_26 as T
    import bohemia_run5_the_town_drawn_whole_11_6_26 as R5
    C8.OUT8 = SCR; R5.OUT = SCR
    C8.signs_save = lambda name: None     # COOK EIGHT's signs record is its own; nothing here writes into the repo's records
    if '--no-check' in sys.argv:          # the layout checks have moved on since a picture was shipped (the phone's corner on the wide): the
        C8.check = lambda town, pl, comp: []   # spot it was shipped with is taken as it stands; the edge band (lay_regions) is the judge of the frame
        TW = sys.modules.get('bohemia_cook_every_town_tall_and_wide_10_26_26')   # and the walk's own door check (12/16: Remnants' wide refused by it)
        if TW is not None: TW.check_layout = lambda *a, **k: []
        import bohemia_cook_every_town_wide_relaid_10_26_26 as WRL   # the wide picture's own (check_wide: Remnants' 'door stall from the left')
        WRL.check_wide = lambda *a, **k: []
    made = []          # objects to hide at render time (the post signs)

    if DO_SIGNS:       # the post sign is still BUILT (so the walk, the checks and the moves are COOK EIGHT's own), never drawn
        orig_pole = C8.pole_sign
        def pole_sign(K, n, role, x, y, h=3.6, w=1.8):
            before = set(bpy.context.scene.objects); orig_pole(K, n, role, x, y, h=h, w=w)
            made.extend(o for o in bpy.context.scene.objects if o not in before)
            if role == 'clinic':   # the clinic says what it is with a real thing at its door: the medic's crate, its cross on the lid, two oxygen bottles
                C = C8.M8(K); yy = y - 0.15
                C8.bx(K, n + '_crate', C.cream, x - 0.45, x + 0.45, yy - 0.3, yy + 0.3, 0.0, 0.48)
                C8.bx(K, n + '_lid_v', C.cross_lit, x - 0.08, x + 0.08, yy - 0.24, yy + 0.24, 0.48, 0.5)
                C8.bx(K, n + '_lid_h', C.cross_lit, x - 0.24, x + 0.24, yy - 0.08, yy + 0.08, 0.48, 0.5)
                for k, dx in enumerate((0.62, 0.84)): C8.cyl(K, '%s_oxy%d' % (n, k), C.green, 0.1, 0.95, (x + dx, yy + 0.05, 0.475), v=10)
        C8.pole_sign = pole_sign
    if DO_CRANE:       # the scrap yard's crane holds its block up clear of anything under it (its frame, beam and trolley as they were)
        orig_crane = V.gantry_crane
        def gantry_crane(K, n, x0, x1, yf, h=7.5):
            if n != 'crane': return orig_crane(K, n, x0, x1, yf, h)
            bpy_, P = K.bpy, K.P; m = K.rust; Bx = V.Bx
            for x in (x0, x1):
                P.rod(bpy_, n + '_lega', m, (x, yf, 0), (x, yf + 1.5, h), 0.14, 8); P.rod(bpy_, n + '_legb', m, (x, yf + 3.0, 0), (x, yf + 1.5, h), 0.14, 8)
                Bx(K, n + '_foot', K.steel, x - 0.3, x + 0.3, yf - 0.2, yf + 3.2, 0, 0.3)
            Bx(K, n + '_beam', K.mustard, x0 - 0.3, x1 + 0.3, yf + 1.2, yf + 1.8, h, h + 0.7)
            xm = x0 + (x1 - x0) * 0.4
            Bx(K, n + '_trolley', K.dark, xm - 0.5, xm + 0.5, yf + 1.0, yf + 2.0, h - 0.6, h)
            lo = h - 3.4                                    # the block's bottom 3.6 m up on a 7 m crane: over a tent's 2.3 m with room
            P.rod(bpy_, n + '_chain', K.steel, (xm, yf + 1.5, h - 0.6), (xm, yf + 1.5, lo + 1.2), 0.03, 4)
            Bx(K, n + '_load', K.rust, xm - 0.7, xm + 0.7, yf + 0.9, yf + 2.1, lo, lo + 1.2)   # an engine block on the hook
        V.gantry_crane = gantry_crane; T.gantry_crane = gantry_crane

    # the render: every call renders only the border of each changed region, each to its own file
    import bohemia_cook_the_floor_not_final_10_20_26 as NF
    state = {'regions': [], 'key': None}
    orig_lf = NF.RIG.light_and_film
    def light_and_film(sc, A):
        sun = orig_lf(sc, A)
        for o in made: o.hide_render = True
        return sun
    NF.RIG.light_and_film = light_and_film
    real_render = bpy.ops.render.render
    PROBE = [a for a in sys.argv if a.startswith('--probe=')]
    class _Ops:
        def render(self, **kw):
            sc = bpy.context.scene; path = sc.render.filepath; W = sc.render.resolution_x; H = sc.render.resolution_y
            if PROBE:          # which objects land on a rectangle of the picture (picture px), for finding a wrong piece
                from bpy_extras.object_utils import world_to_camera_view
                import mathutils
                px = [float(v) for v in PROBE[0].split('=')[1].split(',')]; hits = []
                for o in sc.objects:
                    if o.type != 'MESH' or o.hide_render: continue
                    pts = [world_to_camera_view(sc, sc.camera, o.matrix_world @ mathutils.Vector(c)) for c in o.bound_box]
                    xs = [p.x * W for p in pts]; ys = [(1 - p.y) * H for p in pts]
                    if max(xs) >= px[0] and min(xs) <= px[2] and max(ys) >= px[1] and min(ys) <= px[3]:
                        hits.append((o.name, [round(min(xs)), round(min(ys)), round(max(xs)), round(max(ys))], [round(v, 2) for v in o.matrix_world.translation]))
                for h_ in sorted(hits, key=lambda q: (q[1][2] - q[1][0]) * (q[1][3] - q[1][1]))[:40]: print('    PROBE', path.split('/')[-1], h_, flush=True)
                return {'FINISHED'}
            regs = state['regions_for'](path)
            for i, r in enumerate(regs):
                x0, y0, x1, y1 = max(0, r[0]), max(0, r[1]), min(W, r[2]), min(H, r[3])
                if x1 <= x0 or y1 <= y0: continue
                sc.render.use_border = True; sc.render.use_crop_to_border = False
                sc.render.border_min_x, sc.render.border_max_x = x0 / W, x1 / W
                sc.render.border_min_y, sc.render.border_max_y = 1 - y1 / H, 1 - y0 / H
                sc.render.filepath = path.replace('.png', '_r%d.png' % i)
                real_render(write_still=True)
                print('    region', i, [x0, y0, x1, y1], '->', os.path.basename(sc.render.filepath), flush=True)
            sc.render.filepath = path; sc.render.use_border = False
            return {'FINISHED'}
    bpy.ops.render = _Ops()

    town = [t for t in V.towns() if t['name'] == TOWN or t['slug'] == TOWN][0]
    plan = {}
    for comp in COMPS:
        if comp == 'tall':
            for key in ('plain', 'right', 'left'):
                mp = os.path.join(COOK8, 'tall', '%s_%s.json' % (town['slug'], key))
                plan[os.path.join(SCR, 'tall', '%s_%s.png' % (town['slug'], key))] = regions_of(json.load(open(mp)), DO_CRANE)
                plan[os.path.join(SCR, 'tall', '%s_%s_night.png' % (town['slug'], key))] = plan[os.path.join(SCR, 'tall', '%s_%s.png' % (town['slug'], key))]
        else:
            mp = os.path.join(COOK8, 'wide', '%s.json' % town['slug'])
            man = json.load(open(os.path.join(SHIP, 'settlement_ground.json')))
            ext = ((man['towns'].get(town['name']) or {}).get('wide') or {}).get('whole', {}).get('ext', 0)
            plan[os.path.join(SCR, 'wide', '%s.png' % town['slug'])] = regions_of(json.load(open(mp)), DO_CRANE, ext)
            plan[os.path.join(SCR, 'wide', '%s_night.png' % town['slug'])] = plan[os.path.join(SCR, 'wide', '%s.png' % town['slug'])]
    state['regions_for'] = lambda p: plan.get(os.path.abspath(p), [])
    json.dump(plan, open(os.path.join(SCR, 'plan_%s.json' % town['slug']), 'w'), indent=1)
    for comp in COMPS:
        if comp == 'tall': C8.render_tall([town], quick=QUICK)
        else: C8.render_wide([town], quick=QUICK)
    print('RENDERED', town['name'], COMPS, flush=True)


if __name__ == '__main__':
    main(); sys.stdout.flush(); os._exit(0)
