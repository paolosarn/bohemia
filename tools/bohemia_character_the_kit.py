#!/usr/bin/env python3
"""BOHEMIA -- CHARACTER [the man is parts] (VAMILY rule 518, Paolo 12/6: 'the character customization is bullshit and dog shit.
It's terrible'; records/BOHEMIA_PAOLO_THE_CHARACTER_MAKER_IS_DOG_SHIT_12_6_26.md).

THE ROOT, MEASURED: rule 263's chair picked one of 45 men rendered whole; a tap showed 'the nearest whole man who wears it', so
he could never put the hair he wanted on the face he wanted in the skin he wanted. Its own record said why: 'there is no
renderer in the game... a part can not be painted onto a body that does not carry it.'

THE FIX, AT THE SOURCE: THE MAN IS PARTS ON ONE BODY. One model, the main man's own (PORTRAIT's crew YOU: his black leather
jacket over a black longsleeve, his own body on the one master rig), carries every part at once, each part its own mesh on
the same skull bone: his own hair, the barber's 33 cuts, the beards, the marks. DIRECTION's master rig renders it ONCE per
frame and facing (unedited on disk; patched in memory the way COMBAT and RUN TWO patch it), and inside that one render call
each part is rendered as its own LAYER: the man with no part on (the BASE), then each part alone with the base as a holdout, so a
hand raised in front of the face cuts the hair, the head hides the back of the hair, and every layer lands on the same pixels
(one model, one camera, one box). A SKIN layer (the base with every cloth a holdout) says which pixels are skin.
COLOUR BY TINT AT RUN TIME (518(b)): the hair is rendered in one neutral grey and the skin in YOU's own; the rig's surfaces are
diffuse only (the guide: roughness 1, specular 0), so a pixel is albedo x light and another albedo is the same pixel times
(new / rendered), per channel in linear light. engine/bohemia_man_kit.js does that multiply in the game: any skin, any hair
colour, no render per colour.
THE FRAMES: the fight's eight columns (COMBAT's poses, unedited: stand, walk, aim, swing, hit, fall, carry, carry-walk),
ANIMATION's breathing idle (IdleBare, unedited), the eight stills, and the head at portrait size with its four speaking
mouths (ONE ID, ONE WHOLE PERSON: the face he talks with is the head the body wears).
THE FRAMING IS YOU'S: the box and the ground are read off the base plus HIS OWN HAIR, the exact model the fight's YOU was
rendered from, so a composed frame sits on YOU's pixels and YOU's gun sheet sits in his hands.

Run (Blender's Python for the bpy steps: python3.11 -m venv /tmp/v && /tmp/v/bin/pip install bpy==4.2.0 numpy pillow):
    python3 tools/bohemia_character_the_kit.py build      the base, his own hair, every part, merged, posed  (~10 min, 4 cores)
    python3 tools/bohemia_character_the_kit.py render     every layer of every frame, 4 workers              (see the record)
    python3 tools/bohemia_character_the_kit.py pack       the layers into slices/man_kit/ (atlases + kit.json)
REUSE CHECK: the body and the head are PORTRAIT's (crew YOU, imported), every cut, beard and mark is the barber's own build()
(imported, its CUTS entry pointed at YOU's body in memory), the poses COMBAT's and ANIMATION's tools, the render DIRECTION's
master rig; nothing here draws a pixel.
REFERENCE CHECK (the 9/4 duty): the compare law: the base plus his own hair must give back the fight's YOU (pack's REGISTER
check, the number in kit.json); analog horror AH-01 lives in the rig's source pass, untouched. No reference game.
"""
import json, os, re, shutil, subprocess, sys, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
BPY = os.environ.get('BOHEMIA_BPY', '/tmp/v/bin/python')
RIG = os.path.join(ROOT, 'records/character/rig')              # the models (*.glb is ignored by git)
RENDERS = os.environ.get('BOHEMIA_KIT_RENDERS') or os.path.join(ROOT, 'records/character/kit_renders')  # the raw layers (ignored by git; never published)
OUT = os.path.join(ROOT, 'slices/man_kit')                       # what the game loads
YOU_BODY = 'records/portrait/rig/crew/bodies/crew_you.glb'
YOU_SKIN = ('skin_light', 3)       # PORTRAIT's CREW['YOU']: the palest step, his own
YOU_IRIS = ('clay_teal', 2)
REF_HAIR = ('tape_grey', 2)        # #a4a39b: every hair part is rendered in this one neutral grey and tinted in the game
FIGHT_CLIPS = [('Stand', 1), ('Anim_0', 6), ('Aim', 3), ('Swing', 3), ('Hit', 2), ('Fall', 3), ('Carry', 1), ('CarryWalk', 6)]
MOUTHS = ('A', 'E', 'O', 'M')
# THE MASKS, rendered beside the base: which pixels are skin (PORTRAIT's skin and lips, CHARACTER's bodies' skin), and which are
# the scalp's buzz (PORTRAIT's bare head is a buzz cut in the hair's colour: the game tints it with the hair, or with the skin for bald)
MASKS = {'_skin': ('skin', 'lips'), '_buzz': ('buzz',)}


def book():
    return json.load(open(os.path.join(ROOT, 'records/target/character/BOHEMIA_THE_BARBERS_BOOK.json')))


def parts():
    """the kit, in the order the maker shows it: (layer, barber name, row). Held cuts stay out (the book's held: true)."""
    B = book(); out = [('own', 'OWN', 'hair')]
    out += [(c['tag'], c['name'], 'hair') for c in B['cuts'] if not c['held']]
    out += [(f['build'].split(' ', 1)[1].lower().replace(' ', '_'), f['build'], 'beard') for f in B['facial_hair']]
    out += [(m['build'].split(' ', 1)[1].lower().replace(' ', '_'), m['build'], 'mark') for m in B['marks']]
    return out


def takes():
    """HAIR 4's takes (rule 580: two or three takes of the same cut in the VOTE tab): rendered on his man like a part, for the
    card's pictures only; never in the maker's rows (the first take is the cut in the book, the one worn meanwhile)"""
    import bohemia_character_hair_four as H4
    return [(H4.CUTS[t]['tag'], t, 'take') for t in H4.TAKES]


def glb_of(layer):
    return os.path.join(RIG, 'kit_part_%s.glb' % layer)


# ---- inside Blender's Python ----------------------------------------------------------------------------------------
def _pm():
    import bohemia_portrait_the_head_from_the_model as PM
    orig = PM.build
    def build(key, out):   # YOU's own eyes on every kit head (the barber gives its people skin_deep 1); in memory only
        if key in PM.PEOPLE: PM.PEOPLE[key].setdefault('colours', {})['iris'] = YOU_IRIS
        return orig(key, out)
    PM.build = build
    return PM


def bpy_one(layer, name, body=None):
    """one part on YOU's body, built by the barber's own build(), its CUTS entry pointed at YOU in memory; a BASE on another
    body (an outfit's, CHARACTER ELEVEN) when `body` names one"""
    PM = _pm()
    if name == 'OWN':   # his own hair: PORTRAIT's build of YOU as he stands, the hair in the kit's grey
        PM.PEOPLE['YOU']['colours']['hair'] = REF_HAIR
        PM.build('YOU', glb_of(layer)); return
    import bohemia_character_the_barber_on_the_skull as BS
    if name == 'BASE':
        BS.CUTS[name] = dict(tag='base', bank=dict(kind='kit base'), hair=REF_HAIR, zcap=0.3, worn_by='the kit', as_cut='NONE')
    spec = dict(BS.CUTS[name])
    spec.update(tag='kit_part_' + layer, body=body or YOU_BODY, skin=YOU_SKIN, hair=REF_HAIR)
    if spec.get('group') in ('beard', 'mark') or name == 'BASE': spec['as_cut'] = 'NONE'   # the part alone, no taper under it
    BS.CUTS[name] = spec
    BS.build(name)
    for ext in ('.glb', '.json'):   # the barber writes barber_<tag>; the kit's name is kit_part_<layer>
        src = os.path.join(RIG, 'barber_kit_part_%s%s' % (layer, ext))
        if os.path.exists(src): shutil.move(src, os.path.join(RIG, 'kit_part_%s%s' % (layer, ext)))


def _import(path):
    import bpy
    sc = bpy.context.scene; before = set(o.name for o in sc.objects)
    bpy.ops.import_scene.gltf(filepath=path)
    new = [o for o in sc.objects if o.name not in before]
    for o in list(new):   # this bpy's glTF import drops a 42-vertex Icosphere beside every model (the master rig's note)
        if o.type == 'MESH' and o.name.startswith('Icosphere') and o.parent is None and len(o.data.vertices) == 42:
            new.remove(o); bpy.data.objects.remove(o, do_unlink=True)
    return new


def _mats(o):
    return [s.material.name if s.material else '' for s in o.material_slots]


# A PART DRAWN ON THE BASE'S OWN PIECES (the stubble and PORTRAIT's scars on the head; CHARACTER ELEVEN: FACES 1's broken nose
# and cauliflower ear move the head's own vertices, its clouded eye recolours the eyes): the part brings its copy of that piece,
# kept only where it differs from the base: a material whose own kind (its last word) is the part's, or faces it moved
DRAWN_ON = ('portrait_head', 'portrait_head_eyes')
KEEP_KINDS = ('scar', 'stubble', 'bruise', 'milk', 'moved')
MOVED_M = 0.0005   # half a millimetre: a vertex the part moved further than this is the part's


def _kind(m):
    return m.split('.')[0].rsplit('_', 1)[-1]


def _moved(o, b):
    """the faces of the part's copy that moved off the base's own (the broken nose, the swollen ear) take a '<material>_moved'
    copy of their material, so the render keeps them and holds out the rest; the same topology or nothing"""
    if b is None: return 0
    from mathutils.bvhtree import BVHTree
    # MEASURED (12/6): the part's head and the base's do not share an order (53,102 and 66,648 vertices: the glTF splits at
    # different seams), so a moved vertex is one that sits off the base's own surface, not one whose index moved
    Wo, Wb = o.matrix_world, b.matrix_world
    tree = BVHTree.FromPolygons([tuple(Wb @ v.co) for v in b.data.vertices], [tuple(p.vertices) for p in b.data.polygons])
    mv = set()
    for i, v in enumerate(o.data.vertices):
        hit = tree.find_nearest(Wo @ v.co)
        if hit[0] is None or hit[3] > MOVED_M: mv.add(i)
    if not mv: return 0
    copies, n = {}, 0
    for f in o.data.polygons:
        if not any(v in mv for v in f.vertices): continue
        m = o.material_slots[f.material_index].material if f.material_index < len(o.material_slots) else None
        if not m or _kind(m.name) in KEEP_KINDS: continue
        if m.name not in copies:
            c = m.copy(); c.name = m.name.split('.')[0] + '_moved'; o.data.materials.append(c); copies[m.name] = len(o.data.materials) - 1
        f.material_index = copies[m.name]; n += 1
    print('MOVED', o.name, len(mv), 'vertices', n, 'faces', flush=True)
    return n


def bpy_merge(out, only):
    """the posed base (the fight's clips and the breathing idle are bones only: COMBAT's and ANIMATION's tools pose the small
    base once, and every part skinned to the same bones moves with it), then every part's own meshes (what its model has that the base has not), each bound to the base's skeleton
    and named kit_<layer>__<mesh>; a part that is drawn on the head itself (the stubble, PORTRAIT's scars) brings its head,
    kept only where its own material is (the rig's patch makes the rest a holdout)"""
    import bpy
    bpy.ops.wm.read_factory_settings(use_empty=True)
    base = _import(os.path.join(RIG, 'kit_base_posed.glb'))
    arm = next(o for o in base if o.type == 'ARMATURE')
    names = set(o.name for o in base)
    bobj = dict((o.name, o) for o in base if o.type == 'MESH')
    made = {}
    for layer, name, row in parts() + takes():
        if layer != 'own' and layer not in only: continue
        p = glb_of(layer)
        if not os.path.exists(p): print('MISSING', layer); continue
        new = _import(p)
        take = []
        for o in new:
            if o.type != 'MESH': continue
            orig = re.sub(r'\.\d{3}$', '', o.name)
            if orig not in names: take.append((o, orig, None))
            elif orig in DRAWN_ON:
                _moved(o, bobj.get(orig))
                used = set()
                for f in o.data.polygons: used.add(f.material_index)
                keep = [o.material_slots[i].material.name for i in used if o.material_slots[i].material and _kind(o.material_slots[i].material.name) in KEEP_KINDS]
                if keep: take.append((o, orig, keep))
        kept = []
        for o, orig, keep in take:
            for m in o.modifiers:
                if m.type == 'ARMATURE': m.object = arm
            mw = o.matrix_world.copy(); o.parent = arm; o.matrix_world = mw
            o.name = 'kit_%s__%s' % (layer, orig)
            if keep: o['kit_keep'] = ','.join(keep)
            kept.append(o.name)
        for o in new:
            if o.name not in kept: bpy.data.objects.remove(o, do_unlink=True)
        made[layer] = kept
        print('PART', layer, kept, flush=True)
    for b in (bpy.data.meshes, bpy.data.armatures, bpy.data.materials):
        for d in list(b):
            if d.users == 0: b.remove(d)
    bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', export_skins=True, export_animations=True, export_morph=True,
                              export_morph_normal=False, export_apply=False, use_selection=False, export_extras=True)
    json.dump(dict(parts=made, base=sorted(names)), open(out.replace('.glb', '.json'), 'w'), indent=1)
    print('MERGED', out, sum(len(v) for v in made.values()), 'meshes', flush=True)


# ---- CHARACTER ELEVEN: THE CLOTHES ARE PARTS (rule 518(a)): each outfit on the rail is a base of its own ---------------
RAIL = 'records/target/character/BOHEMIA_THE_MAKERS_RAIL.json'


def rail():
    """the outfits, in the maker's order; the one marked own is the kit's base (YOU's jacket), rendered already"""
    return json.load(open(os.path.join(ROOT, RAIL)))['outfits']


def outfit_body_glb(oid):
    return os.path.join(ROOT, 'records/portrait/rig/crew/bodies/crew_kit_%s.glb' % oid)


def bpy_outfit_body(oid):
    """CHARACTER's body tool builds the outfit on HIS body (PORTRAIT's crew_body, a CREW entry in memory, YOU's skin and dials:
    the body tool's dials are all 0 for a crew body, so his head, hands and feet sit where YOU's do)"""
    PM = _pm()
    O = next(o for o in rail() if o['id'] == oid)
    body = {}
    for k, v in O['body'].items():
        v = dict(v)
        if 'colour' in v: v['colour'] = tuple(v['colour'])
        body[k] = v
    who = 'KIT_' + oid.upper()
    PM.CREW[who] = dict(look='kit_' + oid, name=O['label'], skin=YOU_SKIN, hair='long', hair_c=REF_HAIR, gear=None, worn=O['worn'], body=body)
    PM.PEOPLE[who] = dict(colours=dict(skin=YOU_SKIN))
    PM.crew_body(who, PM.CREW_BODIES)


def bpy_merge_outfit(out, oid):
    """the outfit's posed base, YOU's own posed base beside it for the frame (kit_frame__, removed by the render once the frame
    is read), and his own hair (kit_own__, the frame's top); one skeleton, the outfit's"""
    import bpy
    bpy.ops.wm.read_factory_settings(use_empty=True)
    base = _import(os.path.join(RIG, 'kit_base_%s_posed.glb' % oid))
    arm = next(o for o in base if o.type == 'ARMATURE')
    names = set(o.name for o in base)
    def bind(objs, prefix, keep):
        kept = []
        for o in objs:
            if o.type != 'MESH' or not keep(o): continue
            for m in o.modifiers:
                if m.type == 'ARMATURE': m.object = arm
            mw = o.matrix_world.copy(); o.parent = arm; o.matrix_world = mw
            o.name = prefix + re.sub(r'\.\d{3}$', '', o.name); kept.append(o.name)
        for o in objs:
            if o.name not in kept: bpy.data.objects.remove(o, do_unlink=True)
        return kept
    fr = bind(_import(os.path.join(RIG, 'kit_base_posed.glb')), 'kit_frame__', lambda o: True)
    own = bind(_import(glb_of('own')), 'kit_own__', lambda o: re.sub(r'\.\d{3}$', '', o.name) not in names)
    for b in (bpy.data.meshes, bpy.data.armatures, bpy.data.materials):
        for d in list(b):
            if d.users == 0: b.remove(d)
    bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', export_skins=True, export_animations=True, export_morph=True,
                              export_morph_normal=False, export_apply=False, use_selection=False, export_extras=True)
    print('MERGED OUTFIT', oid, len(fr), 'frame meshes', len(own), 'own', flush=True)


def outfits(workers=4, only=None):
    """every outfit on the rail but his own: its body, its base (PORTRAIT's head on it, a buzz), posed by COMBAT's and
    ANIMATION's tools, merged with YOU's frame, then two runs of the master rig (the fight's frames and the face; the idle),
    the base and its two masks only. One outfit a worker."""
    t0 = time.time()
    ids = [o['id'] for o in rail() if not o.get('own') and (not only or o['id'] in only)]
    h = json.load(open(os.path.join(ROOT, 'records/target/portrait/rig/crew/you/rig.json')))['real_dims_m'][2]
    def chain(oid):
        lay = 'base_' + oid; fight = os.path.join(RIG, 'kit_base_%s_fight.glb' % oid); posed = os.path.join(RIG, 'kit_base_%s_posed.glb' % oid)
        merged_ = os.path.join(RIG, 'kit_outfit_%s.glb' % oid)
        steps = []
        if not os.path.exists(outfit_body_glb(oid)): steps.append('%s %s outfit-body %s' % (BPY, os.path.abspath(__file__), oid))
        if not os.path.exists(glb_of(lay)): steps.append('%s %s one %s BASE %s' % (BPY, os.path.abspath(__file__), lay, outfit_body_glb(oid)))
        steps.append('%s tools/bohemia_combat_the_fight_poses.py %s %s' % (BPY, glb_of(lay), fight))
        steps.append('%s tools/bohemia_animation_everybody_idles.py pose_sets %s %s bare' % (BPY, fight, posed))
        steps.append('%s %s merge-outfit %s %s' % (BPY, os.path.abspath(__file__), merged_, oid))
        for run, clips, por in (('fight', FIGHT_CLIPS, True), ('idle', [('Stand', 1), ('IdleBare', idle_keys())], False)):
            d = os.path.join(RENDERS, 'outfit_' + oid, run); shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
            code = os.path.join(d, 'worker.py'); open(code, 'w').write(rig_code(merged_, d, h, clips, por))
            steps.append('%s %s' % (BPY, code))
        return ' ; '.join(steps)   # bpy 4.2 dies now and then as Blender exits, after its file is written (COMBAT 10/19): every step runs, rig.json decides
    todo = list(ids); procs = []
    while todo or procs:
        while todo and len(procs) < workers:
            oid = todo.pop(0); os.makedirs(os.path.join(RENDERS, 'outfit_' + oid), exist_ok=True)
            log = open(os.path.join(RENDERS, 'outfit_%s.log' % oid), 'w')
            env = dict(os.environ, BOHEMIA_KIT_LAYERS='', BOHEMIA_KIT_BASE='1', BOHEMIA_RIG_THREADS='1')
            procs.append((oid, subprocess.Popen(['bash', '-c', chain(oid)], cwd=ROOT, env=env, stdout=log, stderr=subprocess.STDOUT)))
            print('outfit %s: started' % oid, flush=True)
        time.sleep(2)
        for oid, p in list(procs):
            if p.poll() is not None:
                procs.remove((oid, p))
                ok = all(os.path.exists(os.path.join(RENDERS, 'outfit_' + oid, r, 'rig.json')) for r in ('fight', 'idle'))
                print('outfit %s: %s in %.0fs' % (oid, 'RENDERED' if ok else 'FAILED', time.time() - t0), flush=True)


def marks(workers=1, only=('broken_nose', 'cauliflower_ear', 'clouded_eye'), tag='marks'):
    """the three marks FACES 1 draws on the head itself (CHARACTER TEN could not keep them: the merge kept only a new mesh, a scar
    or the stubble): merged as parts drawn on the head (_moved, KEEP_KINDS) and rendered as layers on YOU's base, two runs"""
    for run, clips, por in ((tag + '_fight', FIGHT_CLIPS, True), (tag + '_idle', [('Stand', 1), ('IdleBare', idle_keys())], False)):
        render_layers(list(only), clips, run, por, workers)


def hair(workers=4, only=None, tag='hair4'):
    """HAIR 4 (12/7, rules 595 and 596): the new cuts as layers on YOU's base, the way the marks went in (no re-pack of the
    parts already in the kit): each part built by the barber's own build() on his body, then the fight's run with the face for
    the cuts and their takes, and the idle's run for the cuts the maker wears"""
    import bohemia_character_hair_four as H4
    cuts = [H4.CUTS[n]['tag'] for n in H4.ORDER if not only or H4.CUTS[n]['tag'] in only]
    tk = [H4.CUTS[t]['tag'] for t in H4.TAKES if not only or H4.CUTS[t]['tag'] in only]
    t0 = time.time(); procs = []
    names = dict((H4.CUTS[n]['tag'], n) for n in H4.ORDER + H4.TAKES)
    todo = [l for l in cuts + tk if not os.path.exists(glb_of(l))]
    while todo or procs:
        while todo and len(procs) < workers:
            l = todo.pop(0)
            procs.append((l, subprocess.Popen([BPY, os.path.abspath(__file__), 'one', l, names[l]], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)))
        time.sleep(0.5)
        for l, p in list(procs):
            if p.poll() is not None: procs.remove((l, p)); print('built' if os.path.exists(glb_of(l)) else 'FAILED', l, flush=True)
    print('parts %.0fs' % (time.time() - t0), flush=True)
    # first the stills and the face for every cut and take (the VOTE card's pictures, minutes), then the fight's motion and
    # the idle for the cuts the maker wears (the takes ride the card only, so they never pay for 200 frames of motion)
    if os.environ.get('BOHEMIA_HAIR_STILLS', '1') == '1': render_layers(cuts + tk, [('Stand', 1)], tag + '_stills', True, workers)
    runs_ = os.environ.get('BOHEMIA_HAIR_RUNS', 'fight,idle').split(',')   # the two can run side by side on spare cores
    if cuts and os.environ.get('BOHEMIA_HAIR_MOTION', '1') == '1':
        if 'fight' in runs_: render_layers(cuts, FIGHT_CLIPS, tag + '_fight', False, workers)   # the kit's own two runs' clip lists, Stand first (the frame)
        if 'idle' in runs_: render_layers(cuts, [('Stand', 1), ('IdleBare', idle_keys())], tag + '_idle', False, workers)


def verify(layer='shag', tag='verify'):
    """the proof that a layers-only run is framed as the kit: a cut already IN the kit, rendered again by this chain (the same
    base, his own hair for the frame), must give back the kit's own pixels for it: the share of its drawn pixels that match
    (the eight stills), and the best shift (it must be 0, 0)"""
    import base64, struct
    import numpy as np
    from PIL import Image
    if not os.path.exists(glb_of(layer)): run([BPY, os.path.abspath(__file__), 'one', layer, dict((l, n) for l, n, r in parts())[layer]], glb_of(layer))
    render_layers([layer], [('Stand', 1)], tag, False, 1)
    K = json.load(open(os.path.join(OUT, 'kit.json'))); BB = K['body_box']; L = json.load(open(os.path.join(OUT, K['layers'][layer]['json'])))
    A = np.asarray(Image.open(os.path.join(OUT, K['layers'][layer]['file'])).convert('RGBA')); cells = base64.b64decode(L['cells'])
    out = {}
    for f in FACINGS:
        i = K['body_frames'].index(f); ax, ay, w, h, ox, oy = struct.unpack('<6H', cells[i * 12:i * 12 + 12])
        kit = np.zeros((BB[3] - BB[1], BB[2] - BB[0]), bool); kit[oy:oy + h, ox:ox + w] = A[ay:ay + h, ax:ax + w, 3] > 0
        raw = np.asarray(Image.open(os.path.join(RENDERS, tag, 'L_' + layer, 'raw_%s.png' % f)).convert('RGBA'))[..., 3] > 127
        best = None
        for dx in range(-2, 3):
            for dy in range(-2, 3):
                r_ = raw[BB[1] + dy:BB[3] + dy, BB[0] + dx:BB[2] + dx]
                s_ = (r_ & kit).sum() / max(1, (r_ | kit).sum())
                if best is None or s_ > best[0]: best = (round(float(s_), 4), dx, dy)
        out[f] = best
    print('VERIFY', layer, json.dumps(out), flush=True)
    return out


def grow_face_box(K, out, top):
    """THE FACE BOX GROWS UP, NOTHING MOVES (HAIR 4, 12/7: the fauxhawk's ridge stands 7 px over the face box every part was
    cut to): the box's top goes up to `top` and every face cell already in the kit (the base's, each outfit's, each layer's,
    the tiles') moves down by the same amount in the box's own coordinates, so each piece lands on the very screen pixels it did"""
    import base64, struct
    dy = K['face_box'][1] - top
    if dy <= 0: return 0
    def shift(b64):
        b = bytearray(base64.b64decode(b64))
        for i in range(0, len(b), 12):
            c = list(struct.unpack('<6H', bytes(b[i:i + 12])))
            if c[2]: c[5] += dy
            b[i:i + 12] = struct.pack('<6H', *c)
        return base64.b64encode(bytes(b)).decode()
    K['base']['face_cells'] = shift(K['base']['face_cells'])
    for o in K.get('outfits') or []:
        if o.get('face_cells'): o['face_cells'] = shift(o['face_cells'])
    if K.get('tiles'): K['tiles']['cells'] = shift(K['tiles']['cells'])
    for l, L in K['layers'].items():
        jf = os.path.join(out, L['json'])
        if not os.path.exists(jf): continue
        J = json.load(open(jf)); J['face_cells'] = shift(J['face_cells']); json.dump(J, open(jf, 'w'))
    K['face_box'] = [K['face_box'][0], top, K['face_box'][2], K['face_box'][3]]
    K['face_box_grown'] = dict(by=dy, why="HAIR 4's fauxhawk ridge stands over the old box's top; every face cell moved down by the same, so nothing on screen moved")
    print('FACE BOX grown up by %d px: %s' % (dy, K['face_box']), flush=True)
    return dy


def pack_hair(tag='hair4', first=True, out=None, with_takes=False, only=None):
    """the new cuts into the kit as it is: each layer cut to the kit's own body and face boxes (what falls outside is counted
    and printed; it must be nothing), packed the kit's way, its row the hair's; with first, they stand at the head of the hair
    row after his own (his 'immediately': the first tiles he sees at the mirror)"""
    import numpy as np
    from PIL import Image
    OUT_ = out or OUT   # a copy of the kit (the VOTE card's takes are packed into a copy, never into the game's)
    K = json.load(open(os.path.join(OUT_, 'kit.json')))
    BB, FB, BODY, FACE = K['body_box'], K['face_box'], K['body_frames'], K['face_frames']
    runs = [os.path.join(RENDERS, r) for r in sorted(os.listdir(RENDERS)) if r.startswith(tag) and os.path.isdir(os.path.join(RENDERS, r))]
    # a layers-only run writes no rig.json (the base is not rendered); the frame is proved instead by `verify`: a cut already in
    # the kit, rendered by this chain, must land on the kit's own pixels
    def read(sub, fr):
        p = next((q for q in (os.path.join(r, sub, 'raw_%s.png' % fr) for r in runs) if os.path.exists(q)), None)
        if not p: return None
        a = np.asarray(Image.open(p).convert('RGBA')).copy(); op = a[..., 3] > 127; a[..., 3] = np.where(op, 255, 0); a[~op] = 0
        return a
    lost = {}
    def piece(a, box, key):
        if a is None: return (None, 0, 0)
        c = a[box[1]:box[3], box[0]:box[2]]; out_ = int((a[..., 3] > 0).sum() - (c[..., 3] > 0).sum())
        if out_: lost[key] = lost.get(key, 0) + out_
        ys, xs = np.nonzero(c[..., 3])
        if not len(ys): return (None, 0, 0)
        return (c[ys.min():ys.max() + 1, xs.min():xs.max() + 1].copy(), int(xs.min()), int(ys.min()))
    # the box's top: no new face may lose a pixel over it (a ridge, a stacked crown)
    todo_ = [l for l, n, r in parts() + (takes() if with_takes else []) if r in ('hair', 'take') and any(os.path.isdir(os.path.join(x, 'L_' + l)) for x in runs)]
    tops = []
    for l in todo_:
        for fr in FACE:
            a_ = read('L_' + l, fr)
            if a_ is not None:
                ys = np.nonzero(a_[..., 3].any(1))[0]
                if len(ys): tops.append(int(ys.min()))
    if tops and min(tops) < FB[1]:
        grow_face_box(K, OUT_, min(tops)); FB = K['face_box']
    new = []
    for l, n, r in parts() + (takes() if with_takes else []):
        r = 'hair' if r == 'take' else r
        if r != 'hair' or not any(os.path.isdir(os.path.join(x, 'L_' + l)) for x in runs): continue
        if only and l not in only: continue
        if not with_takes:   # the game's kit takes a cut whole or not at all: every body and face frame rendered
            gone = [fr for fr in BODY + FACE if not any(os.path.exists(os.path.join(x, 'L_' + l, 'raw_%s.png' % fr)) for x in runs)]
            if gone: print('NOT WHOLE, LEFT OUT', l, len(gone), 'frames missing, e.g.', gone[:3], flush=True); continue
        cl = _atlas([piece(read('L_' + l, fr), BB, l) for fr in BODY], os.path.join(OUT_, '%s.webp' % l))
        fc = _atlas([piece(read('L_' + l, fr), FB, l + ' face') for fr in FACE], os.path.join(OUT_, '%s_face.webp' % l), 512, 96)
        missing = [fr for fr, c in zip(BODY, cl) if not c[2]]
        json.dump(dict(cells=_b64(cl), face_cells=_b64(fc)), open(os.path.join(OUT_, '%s.json' % l), 'w'))
        K['layers'][l] = dict(row=r, tint=LAYER_TINT.get(l, TINT[r]), label=_label(n), file='%s.webp' % l, face_file='%s_face.webp' % l,
                              json='%s.json' % l, frames=sum(1 for c in cl if c[2]), face_frames=sum(1 for c in fc if c[2]))
        if l in K['rows'][r]: K['rows'][r].remove(l)
        new.append(l)
        print('HAIR', l, K['layers'][l]['frames'], 'body frames', K['layers'][l]['face_frames'], 'face frames', 'missing', len(missing), flush=True)
    row = K['rows']['hair']; at = (row.index('own') + 1) if (first and 'own' in row) else len(row)
    K['rows']['hair'] = row[:at] + new + row[at:]
    K['version'] = 'kit-12-7'
    K['lost_outside_the_boxes'] = dict(K.get('lost_outside_the_boxes') or {}, **lost)
    K['bytes'] = sum(os.path.getsize(os.path.join(OUT_, f)) for f in os.listdir(OUT_))
    json.dump(K, open(os.path.join(OUT_, 'kit.json'), 'w'), indent=1)
    print('PACKED HAIR: %d cuts, %.2f MB, lost outside the boxes %s' % (len(new), K['bytes'] / 1e6, lost), flush=True)


def render_layers(layers, clips, run_dir, portrait, workers=1):
    """layers on YOU's base with no base pass (the kit's base is rendered and packed): the same model, so the same frame"""
    h = json.load(open(os.path.join(ROOT, 'records/target/portrait/rig/crew/you/rig.json')))['real_dims_m'][2]
    OUTD = os.path.join(RENDERS, run_dir); shutil.rmtree(OUTD, ignore_errors=True); os.makedirs(OUTD)
    deal = [layers[i::workers] for i in range(workers)]; procs = []; t0 = time.time()
    for w in range(workers):
        if not deal[w]: continue
        glb = os.path.join(RIG, 'kit_%s_w%d.glb' % (run_dir, w)); code = os.path.join(OUTD, 'worker_%d.py' % w)
        open(code, 'w').write(rig_code(glb, OUTD, h, clips, portrait))
        env = dict(os.environ, BOHEMIA_KIT_LAYERS=','.join(deal[w]), BOHEMIA_KIT_BASE='0', BOHEMIA_RIG_THREADS=os.environ.get('BOHEMIA_KIT_THREADS', '1'))
        sh = '%s %s merge %s %s; %s %s' % (BPY, os.path.abspath(__file__), glb, ','.join(deal[w]), BPY, code)
        procs.append(subprocess.Popen(['bash', '-c', sh], cwd=ROOT, env=env, stdout=open(os.path.join(OUTD, 'worker_%d.log' % w), 'w'), stderr=subprocess.STDOUT))
    for p in procs: p.wait()
    print('RENDERED %s (%s) in %.0fs' % (run_dir, ','.join(layers), time.time() - t0), flush=True)


# ---- the render: DIRECTION's master rig, patched in memory (its file never edited) -----------------------------------
KIT_CODE = r'''
KIT_LAYERS = [x for x in os.environ.get('BOHEMIA_KIT_LAYERS', '').split(',') if x]
KIT_BASE = os.environ.get('BOHEMIA_KIT_BASE', '1') == '1'
KIT_MASKS = %r
KIT_DRAWN_ON = %r
KIT_KEEP = %r
KIT_PROPS = ('cigarette', 'smoke')
_KIT = {}
def _kit_layer(o):
    n = o.name[13:] if o.name.startswith('bohemia_hold_') else o.name
    return n[4:].split('__')[0] if n.startswith('kit_') else None
def _kit_orig(o):
    n = o.name[13:] if o.name.startswith('bohemia_hold_') else o.name
    return (n.split('__', 1)[1] if n.startswith('kit_') and '__' in n else n).split('.')[0]
def _kit_setup():
    """the holdout material; a part drawn on the base's own pieces (the head, the eyes) keeps only its own materials (the
    stubble, the scar, the bruise, the milk, the faces it moved) and the base's copy of that piece is hidden while it renders"""
    import bpy
    h = bpy.data.materials.new('kit_holdout'); h.use_nodes = True; nt = h.node_tree; nt.nodes.clear()
    a = nt.nodes.new('ShaderNodeHoldout'); b = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(a.outputs[0], b.inputs[0])
    _KIT['hold'] = h
    for o in bpy.data.objects:
        if o.type == 'MESH' and o.name.startswith('kit_') and _kit_layer(o) and _kit_orig(o) in KIT_DRAWN_ON:
            for s in o.material_slots:   # the material's own kind is its last word (the head's name holds the part's)
                if not s.material or s.material.name.split('.')[0].rsplit('_', 1)[-1] not in KIT_KEEP: s.material = h
            _KIT.setdefault('brings', {}).setdefault(_kit_layer(o), set()).add(_kit_orig(o))
    _KIT['mats'] = sorted(set(s.material.name for o in bpy.data.objects if o.type == 'MESH' and not o.name.startswith('kit_') for s in o.material_slots if s.material))
    print('KIT base materials', _KIT['mats'], flush=True)
def KIT_RENDER(sc):
    """one render call, every layer: the base (every part hidden), the skin (the base, every cloth a holdout), then each part
    alone with the base as a holdout, into L_<layer>/ beside the base's own file"""
    import bpy
    if not _KIT: _kit_setup()
    fn = sc.render.filepath
    ms = [o for o in sc.objects if o.type == 'MESH']
    hid = dict((o.name, o.hide_render) for o in ms)
    present = set(_kit_layer(o) for o in ms)
    idle = 'IdleBare' in os.path.basename(fn)   # ANIMATION's cigarette and breath live in the idle; the fight's clips never key their bones
    orig = dict(hid)
    for o in ms:
        n = o.name[13:] if o.name.startswith('bohemia_hold_') else o.name
        if n.split('.')[0] in KIT_PROPS and not idle: hid[o.name] = True
    for L in ([None] + sorted(KIT_MASKS) if KIT_BASE else []) + [x for x in KIT_LAYERS if x in present]:
        swaps = []
        for o in ms:
            l = _kit_layer(o)
            if L is None or L in KIT_MASKS:
                o.hide_render = hid[o.name] or l is not None; o.is_holdout = False
                if L in KIT_MASKS and l is None and not o.hide_render:
                    for s in o.material_slots:
                        if s.material and not any(k in s.material.name.lower() for k in KIT_MASKS[L]): swaps.append((s, s.material)); s.material = _KIT['hold']
            else:
                o.hide_render = hid[o.name] or (l is not None and l != L); o.is_holdout = l is None
                if l is None and _kit_orig(o) in _KIT.get('brings', {}).get(L, ()):
                    o.hide_render = True   # a part drawn on the head brings its own head (a holdout but for its faces): never two skins in one place
        if L is None: sc.render.filepath = fn
        else:
            d = os.path.join(os.path.dirname(fn), 'L_' + L); os.makedirs(d, exist_ok=True); sc.render.filepath = os.path.join(d, os.path.basename(fn))
        bpy.ops.render.render(write_still=True)
        for s, m in swaps: s.material = m
    for o in ms: o.hide_render = orig[o.name]; o.is_holdout = False
    sc.render.filepath = fn
def KIT_COPY(a, b):
    """A WHOLE HOLD REPEATS THE KEY BEFORE: for the base and for every layer"""
    d, fa, fb = os.path.dirname(a), os.path.basename(a), os.path.basename(b)
    for sub in [''] + ['L_' + x for x in (sorted(KIT_MASKS) if KIT_BASE else []) + KIT_LAYERS]:
        s = os.path.join(d, sub, fa)
        if os.path.exists(s): shutil.copyfile(s, os.path.join(d, sub, fb))
'''

HOLD_OLD = """                    for o in skinned:
                        e = o.evaluated_get(dgk); me = e.to_mesh(); co = np.empty(len(me.vertices) * 3); me.vertices.foreach_get('co', co); e.to_mesh_clear()
                        W = carry.get(o.name, np.eye(4)) @ np.array(o.matrix_world); v = co.reshape(-1, 3); sc_ = px(W, v[::max(1, len(v) // 600)])
                        L = slast.get(o.name)
                        if L is not None and L[0].shape == sc_.shape and np.sqrt(((sc_ - L[0]) ** 2).sum(1)).max() < hold_px: skhold[o.name] = (L[1], L[2]); sk[o.name] = L[0]
                        else: slast[o.name] = (sc_, j, W); sk[o.name] = sc_
"""
# THE HEAD HOLDS AS ONE: the head, its eyes, lids and neck and every part on it hold or move together, so a cut never slides a
# fraction of a pixel off the skull it was built on (each part alone would hold on its own furthest vertex); the base's head
# decides, so the workers that each render a few parts all hold the same keys
HOLD_NEW = """                    cur = {}
                    for o in skinned:
                        e = o.evaluated_get(dgk); me = e.to_mesh(); co = np.empty(len(me.vertices) * 3); me.vertices.foreach_get('co', co); e.to_mesh_clear()
                        W = carry.get(o.name, np.eye(4)) @ np.array(o.matrix_world); v = co.reshape(-1, 3); cur[o.name] = (px(W, v[::max(1, len(v) // 600)]), W)
                    grp = [n for n in cur if n.startswith(('portrait_', 'kit_'))]
                    def _still(n):
                        L = slast.get(n); s_ = cur[n][0]
                        return L is not None and L[0].shape == s_.shape and np.sqrt(((s_ - L[0]) ** 2).sum(1)).max() < hold_px
                    gs = all(_still(n) for n in grp if not n.startswith('kit_'))   # decided by the base's head alone: every worker, one answer
                    for n in cur:
                        if (gs if n in grp else _still(n)): L = slast[n]; skhold[n] = (L[1], L[2]); sk[n] = L[0]
                        else: slast[n] = (cur[n][0], j, cur[n][1]); sk[n] = cur[n][0]
"""


def rig_code(glb, out, real_h, clips, portrait=True):
    src = open(os.path.join(ROOT, 'tools/bohemia_direction_master_rig.py')).read()
    subs = [
        ('lights.append(light_footprint(', 'False and lights.append(light_footprint('),   # the movers' light pass off (COMBAT's)
        ("sc.render.engine = G['engine'];", "sc.render.use_persistent_data = True; " + (
            "sc.render.threads_mode = 'FIXED'; sc.render.threads = %d; " % int(os.environ['BOHEMIA_RIG_THREADS']) if os.environ.get('BOHEMIA_RIG_THREADS') else '') + "sc.render.engine = G['engine'];"),
        ('    lo, hi = bounds(sc, objs)\n    size = hi - lo\n',   # YOU's framing: the base and his own hair, never the other parts;
         # an outfit (CHARACTER ELEVEN) is framed by YOU's own base and hair riding beside it (kit_frame__), then they go, so
         # every outfit lands on the very pixels, the ground and the scale of YOU (his guns in his hands)
         "    _fr = [o for o in objs if o.name.startswith('kit_frame__')]\n"
         "    lo, hi = bounds(sc, (_fr + [o for o in objs if o.name.startswith('kit_own__')]) if _fr else [o for o in objs if not o.name.startswith('kit_') or o.name.startswith('kit_own__')])\n"
         "    for _o in _fr: objs.remove(_o); bpy.data.objects.remove(_o, do_unlink=True)\n    size = hi - lo\n"),
        ('sc.render.filepath = fn; bpy.ops.render.render(write_still=True); return fn', 'sc.render.filepath = fn; KIT_RENDER(sc); return fn'),
        ('undo = pose_key(sc, root, i, fr, pins[f][j]); sc.render.filepath = fn; bpy.ops.render.render(write_still=True); unpose(undo)',
         'undo = pose_key(sc, root, i, fr, pins[f][j]); sc.render.filepath = fn; KIT_RENDER(sc); unpose(undo)'),
        ("shutil.copyfile(os.path.join(out, 'raw_%s_%s_k%02d.png' % (name, f, (j - 1) % keys)), os.path.join(out, 'raw_%s_%s_k%02d.png' % (name, f, j)))",
         "KIT_COPY(os.path.join(out, 'raw_%s_%s_k%02d.png' % (name, f, (j - 1) % keys)), os.path.join(out, 'raw_%s_%s_k%02d.png' % (name, f, j)))"),
        (HOLD_OLD, HOLD_NEW),
        ("head_objs = [o for o in objs if 'head' in o.name.lower()]", "head_objs = [o for o in objs if 'head' in o.name.lower() and not o.name.startswith('kit_')]"),
        ('    meta, stills, clips, portrait = render(A)\n', "    meta, stills, clips, portrait = render(A)\n    if not KIT_BASE: print('KIT WORKER DONE', flush=True); sys.exit(0)\n"),
        ('\ndef args():', KIT_CODE % (MASKS, DRAWN_ON, KEEP_KINDS) + '\n\ndef args():'),
        ("    objs = [o for o in sc.objects if o.type == 'MESH']\n    arms = [o for o in sc.objects if o.type == 'ARMATURE']\n",   # a worker keeps its own parts
         "    for o in [o for o in sc.objects if o.type == 'MESH' and o.name.startswith('kit_') and not o.name.startswith(('kit_own__', 'kit_frame__')) and _kit_layer(o) not in KIT_LAYERS]:\n"
         "        me = o.data; bpy.data.objects.remove(o, do_unlink=True)\n        if me.users == 0: bpy.data.meshes.remove(me)\n"
         "    objs = [o for o in sc.objects if o.type == 'MESH']\n    arms = [o for o in sc.objects if o.type == 'ARMATURE']\n"),
    ]
    for a, b in subs:
        assert src.count(a) == 1, 'the master rig changed (%r): re-read it before patching in memory' % a[:60]
        src = src.replace(a, b)
    argv = ['bohemia_direction_master_rig.py', glb, out, '--real-height', str(real_h), '--family', 'none', '--set', 'samples=24',
            '--set', 'dent_m=0', '--no-calibration', '--no-id-pass']
    for c, k in clips: argv += ['--clip', '%s:%d' % (c, k)]
    if portrait:
        argv += ['--portrait', '128']
        for e in MOUTHS: argv += ['--expression', e]
    return ('import sys; sys.argv = %r; __file__ = %r\n' % (argv, os.path.join(ROOT, 'tools/bohemia_direction_master_rig.py'))) + src


def idle_keys():
    import bohemia_animation_everybody_idles as AE
    return len(AE.source()['sets']['bare']['poses'])


def render(workers=4, only=None, clips=None, run_dir=None, portrait=True):
    """four workers, each its own small model (the posed base, his own hair for the framing, and its share of the parts, merged
    first), so no worker holds the 570 MB of every part at once; the base and its two masks in worker 0, with fewer parts"""
    layers = [l for l, n, r in parts()]
    if only: layers = [l for l in layers if l in only]
    # YOU's height as COMBAT reads it (body_height: PORTRAIT's rig of the same whole person, his hair in it), so the kit's
    # base plus his own hair is framed exactly as the fight's YOU was
    h = json.load(open(os.path.join(ROOT, 'records/target/portrait/rig/crew/you/rig.json')))['real_dims_m'][2]
    clips = clips or FIGHT_CLIPS + [('IdleBare', idle_keys())]
    OUTD = os.path.join(RENDERS, run_dir) if run_dir else RENDERS
    shutil.rmtree(OUTD, ignore_errors=True); os.makedirs(OUTD)
    deal = [[] for _ in range(workers)]
    for i, l in enumerate(layers): deal[(i + 1) % workers].append(l)   # worker 0 last in the round: the base is its extra
    t0 = time.time(); procs = []
    for w in range(workers):
        glb = os.path.join(RIG, 'kit_posed_w%d.glb' % w)
        code = os.path.join(OUTD, 'worker_%d.py' % w)
        open(code, 'w').write(rig_code(glb, OUTD, h, clips, portrait))
        env = dict(os.environ, BOHEMIA_KIT_LAYERS=','.join(deal[w]), BOHEMIA_KIT_BASE='1' if w == 0 else '0', BOHEMIA_RIG_THREADS='1')
        sh = '%s %s merge %s %s; %s %s' % (BPY, os.path.abspath(__file__), glb, ','.join(deal[w]) or '""', BPY, code)
        log = open(os.path.join(OUTD, 'worker_%d.log' % w), 'w')
        procs.append(subprocess.Popen(['bash', '-c', sh], cwd=ROOT, env=env, stdout=log, stderr=subprocess.STDOUT))
        print('worker %d: %s%s' % (w, 'BASE + MASKS + ' if w == 0 else '', ', '.join(deal[w])), flush=True)
        if w < workers - 1: time.sleep(int(os.environ.get('BOHEMIA_KIT_STAGGER', '20')))
    for p in procs: p.wait()
    ok = os.path.exists(os.path.join(OUTD, 'rig.json'))
    print('RENDERED %d layers in %.0fs, rig.json %s' % (len(layers), time.time() - t0, 'written' if ok else 'MISSING'), flush=True)


def merged():
    """which layer is which meshes: every worker's merge"""
    out = {}
    for f in sorted(os.listdir(RIG)):
        if f.startswith('kit_posed_w') and f.endswith('.json'): out.update(json.load(open(os.path.join(RIG, f)))['parts'])
    return dict(parts=out)


# ---- the pack: the layers into small sheets the game composes (plain python3) ----------------------------------------
FACINGS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']        # the rig's order
DIRS = ['S', 'SE', 'E', 'NE', 'N', 'NW', 'W', 'SW']           # the game's order (the fight's rows, the idles' cells)
FACE_FRAMES = ['portrait_S', 'portrait_SE', 'portrait_SW'] + ['portrait_S_' + m for m in MOUTHS]
TINT = dict(hair='hair', beard='hair', mark='skin')
SKIN_CODE, BUZZ_CODE = 254, 253   # the base's alpha says what a pixel is: 255 cloth and eyes, 254 skin, 253 the scalp's buzz


def body_frames(clips):
    out = list(FACINGS)
    for c, k in clips:
        for f in FACINGS:
            for j in range(k): out.append('%s_%s_k%02d' % (c, f, j))
    return out


def _shelf(sizes, width):
    """shelf packing, tallest first, two clear pixels between pieces (BohemiaSheets' PAD): [(x, y)] in the input's order, height"""
    order = sorted(range(len(sizes)), key=lambda i: -sizes[i][1]); at = [None] * len(sizes)
    x = y = shelf = 0; P = 2
    for i in order:
        w, h = sizes[i]
        if not w: at[i] = (0, 0); continue
        if x + w + P > width: x = 0; y += shelf + P; shelf = 0
        at[i] = (x + P // 2, y + P // 2); x += w + P; shelf = max(shelf, h)
    return at, y + shelf + P


def _atlas(pieces, out_png, width=1024, colours=64):
    """pieces: [(rgba array or None, ox, oy)] -> the atlas file, cells [ax, ay, w, h, ox, oy] (w 0: nothing there). COLOURS a
    sheet, no dither, lossless, the alpha untouched (the fight's own rule, COMBAT 10/19: the render's grain is thousands of colours
    a man and at 64 the two read the same at the fight's pixels; a hair part is one grey the game tints, so it loses nothing)"""
    import numpy as np
    from PIL import Image
    sizes = [((p.shape[1], p.shape[0]) if p is not None else (0, 0)) for p, ox, oy in pieces]
    width = max(width, max([s[0] for s in sizes] + [1]) + 4)
    at, H = _shelf(sizes, width)
    A = np.zeros((max(H, 4), width, 4), np.uint8)
    cells = []
    for (p, ox, oy), (x, y), (w, h) in zip(pieces, at, sizes):
        if p is None: cells.append([0, 0, 0, 0, 0, 0]); continue
        A[y:y + h, x:x + w] = p; cells.append([x, y, w, h, ox, oy])
    used = max([c[0] + c[2] for c in cells] + [4]) + 2
    A = A[:, :used]
    if colours:
        op = A[..., 3] > 0
        if op.any():
            q = Image.fromarray(A[..., :3][op].reshape(1, -1, 3)).quantize(colours, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).convert('RGB')
            A = A.copy(); A[..., :3][op] = np.asarray(q).reshape(-1, 3)
    Image.fromarray(A, 'RGBA').save(out_png, 'WEBP', lossless=True, quality=100, method=6)
    return cells


def _b64(cells):
    import base64, struct
    return base64.b64encode(b''.join(struct.pack('<6H', *c) for c in cells)).decode()


def pack():
    import numpy as np
    from PIL import Image
    RUNS = [os.path.join(RENDERS, d) for d in ('fight', 'idle') if os.path.exists(os.path.join(RENDERS, d, 'rig.json'))] or [RENDERS]
    R = RUNS[0]; rig = json.load(open(os.path.join(R, 'rig.json'))); por = json.load(open(os.path.join(R, 'portrait.json')))
    for r2 in RUNS[1:]:   # a second run (the idle) of the same model, the same camera and ground: its clips join the first's
        x = json.load(open(os.path.join(r2, 'rig.json'))); assert x['res'] == rig['res'] and x['ground_screen'] == rig['ground_screen'], r2
        rig['clips'].update(x['clips'])
    M = merged()
    clips = [(n, c['keys']) for n, c in rig['clips'].items()]
    BODY = body_frames(clips); layers = [(l, n, r) for l, n, r in parts() if M['parts'].get(l) and os.path.isdir(os.path.join(R, 'L_' + l))]
    def read(sub, fr):
        p = next((q for q in (os.path.join(r2, sub, 'raw_%s.png' % fr) for r2 in RUNS) if os.path.exists(q)), None)
        if not p: return None
        a = np.asarray(Image.open(p).convert('RGBA')).copy(); op = a[..., 3] > 127; a[..., 3] = np.where(op, 255, 0); a[~op] = 0
        return a
    # ONE BOX for the body frames and one for the face, over every layer, so every part fits whatever it is worn with
    def union(frames, subs):
        b = [1 << 30, 1 << 30, -1, -1]
        for s in subs:
            for fr in frames:
                a = read(s, fr)
                if a is None: continue
                ys, xs = np.nonzero(a[..., 3])
                if len(ys): b = [min(b[0], xs.min()), min(b[1], ys.min()), max(b[2], xs.max() + 1), max(b[3], ys.max() + 1)]
        return [int(v) for v in b]
    subs = [''] + ['L_' + l for l, n, r in layers]
    BB = union(BODY, subs); FB = union(FACE_FRAMES, subs)
    print('body box', BB, 'face box', FB, flush=True)
    os.makedirs(OUT, exist_ok=True)
    for f in os.listdir(OUT): os.remove(os.path.join(OUT, f))

    def piece(a, box):
        """the frame cut to the kit's box, then to what is drawn in it: (pixels, ox, oy) in the box's own coordinates"""
        if a is None: return (None, 0, 0)
        c = a[box[1]:box[3], box[0]:box[2]]; ys, xs = np.nonzero(c[..., 3])
        if not len(ys): return (None, 0, 0)
        return (c[ys.min():ys.max() + 1, xs.min():xs.max() + 1].copy(), int(xs.min()), int(ys.min()))

    def base_frame(fr):
        a = read('', fr)
        if a is None: return None
        for sub, code in (('L__skin', SKIN_CODE), ('L__buzz', BUZZ_CODE)):
            m = read(sub, fr)
            if m is not None: a[..., 3][(m[..., 3] > 0) & (a[..., 3] > 0)] = code
        return a
    kit = dict(version='kit-12-6', lane='character', rule='518', draft=True,
               what='THE MAN IS PARTS: the base (the man with nothing on his head but a buzz), his own hair and the barber\'s cuts, beards and marks as layers on the one rig; engine/bohemia_man_kit.js composes them',
               res=rig['res'], ground_screen=rig['ground_screen'], body_box=BB, face_box=FB, facings=FACINGS, dirs=DIRS,
               clips=dict(clips), body_frames=BODY, face_frames=FACE_FRAMES, face=dict(head_px=por['head_px'], res=por['res']),
               codes=dict(skin=SKIN_CODE, buzz=BUZZ_CODE), refs=dict(skin=_hex(YOU_SKIN), hair=_hex(REF_HAIR)),
               layers={}, rows=dict(hair=[], beard=[], mark=[]))
    t0 = time.time()
    cells = _atlas([piece(base_frame(fr), BB) for fr in BODY], os.path.join(OUT, 'base.webp'), 2048, 96)
    fcells = _atlas([piece(base_frame(fr), FB) for fr in FACE_FRAMES], os.path.join(OUT, 'base_face.webp'), 512, 160)
    kit['base'] = dict(file='base.webp', face_file='base_face.webp', cells=_b64(cells), face_cells=_b64(fcells))
    tiles = []
    for l, n, r in layers:
        cl = _atlas([piece(read('L_' + l, fr), BB) for fr in BODY], os.path.join(OUT, '%s.webp' % l))
        fc = _atlas([piece(read('L_' + l, fr), FB) for fr in FACE_FRAMES], os.path.join(OUT, '%s_face.webp' % l), 512, 96)
        json.dump(dict(cells=_b64(cl), face_cells=_b64(fc)), open(os.path.join(OUT, '%s.json' % l), 'w'))
        kit['layers'][l] = dict(row=r, tint=TINT[r], label=_label(n), file='%s.webp' % l, face_file='%s_face.webp' % l, json='%s.json' % l,
                                frames=sum(1 for c in cl if c[2]))
        kit['rows'][r].append(l)
        tiles.append(piece(read('L_' + l, 'portrait_S'), FB))
    tc = _atlas(tiles, os.path.join(OUT, 'tiles.webp'), 1024, 128)
    kit['tiles'] = dict(file='tiles.webp', order=[l for l, n, r in layers], cells=_b64(tc))
    kit['skins'], kit['hair_colours'], kit['own'] = palettes()
    kit['fight'] = register(BB)
    kit['idles'] = idle_poses() if 'IdleBare' in dict(clips) else []   # the idle's own run, when it has been rendered
    kit['bytes'] = sum(os.path.getsize(os.path.join(OUT, f)) for f in os.listdir(OUT))
    json.dump(kit, open(os.path.join(OUT, 'kit.json'), 'w'), indent=1)
    print('PACKED %d layers, %.2f MB, %.0fs' % (len(layers), kit['bytes'] / 1e6, time.time() - t0), flush=True)


LAYER_TINT = dict(clouded_eye='none')   # the milk of a clouded eye is the eye's, never the skin's


def pack_more():
    """CHARACTER ELEVEN: the outfits' bases and the three marks into the kit as it is (its boxes, its frames, its tables), with
    no re-pack of the parts already in it: each outfit run is checked to be framed as the kit (the same render size and ground),
    cut to the kit's own body and face boxes (what falls outside is counted and must be nothing), and packed the kit's way"""
    import base64, struct
    import numpy as np
    from PIL import Image
    K = json.load(open(os.path.join(OUT, 'kit.json')))
    BB, FB, BODY, FACE = K['body_box'], K['face_box'], K['body_frames'], K['face_frames']
    def read(runs, sub, fr):
        p = next((q for q in (os.path.join(r, sub, 'raw_%s.png' % fr) for r in runs) if os.path.exists(q)), None)
        if not p: return None
        a = np.asarray(Image.open(p).convert('RGBA')).copy(); op = a[..., 3] > 127; a[..., 3] = np.where(op, 255, 0); a[~op] = 0
        return a
    lost = {}
    def piece(a, box, key):
        if a is None: return (None, 0, 0)
        c = a[box[1]:box[3], box[0]:box[2]]; out_ = int((a[..., 3] > 0).sum() - (c[..., 3] > 0).sum())
        if out_: lost[key] = lost.get(key, 0) + out_
        ys, xs = np.nonzero(c[..., 3])
        if not len(ys): return (None, 0, 0)
        return (c[ys.min():ys.max() + 1, xs.min():xs.max() + 1].copy(), int(xs.min()), int(ys.min()))
    def base_frame(runs, fr):
        a = read(runs, '', fr)
        if a is None: return None
        for sub, code in (('L__skin', SKIN_CODE), ('L__buzz', BUZZ_CODE)):
            m = read(runs, sub, fr)
            if m is not None: a[..., 3][(m[..., 3] > 0) & (a[..., 3] > 0)] = code
        return a
    def kit_piece(file, cells_b64, i):   # a frame already in the kit, back out of its atlas
        A = np.asarray(Image.open(os.path.join(OUT, file)).convert('RGBA')); b = base64.b64decode(cells_b64)
        ax, ay, w, h, ox, oy = struct.unpack('<6H', b[i * 12:i * 12 + 12])
        return (A[ay:ay + h, ax:ax + w].copy(), ox, oy) if w else (None, 0, 0)
    t0 = time.time(); S = BODY.index('S')
    outs, rail_pieces = [], []
    for O in rail():
        if O.get('own'):
            outs.append(dict(id=O['id'], label=O['label'], own=True, worn=O['worn']))
            rail_pieces.append(kit_piece(K['base']['file'], K['base']['cells'], S)); continue
        runs = [os.path.join(RENDERS, 'outfit_' + O['id'], r) for r in ('fight', 'idle')]
        if not all(os.path.exists(os.path.join(r, 'rig.json')) for r in runs): print('NOT RENDERED', O['id'], flush=True); continue
        for r in runs:
            x = json.load(open(os.path.join(r, 'rig.json')))
            assert x['res'] == K['res'] and all(abs(a - b) < 1e-6 for a, b in zip(x['ground_screen'], K['ground_screen'])), \
                'outfit %s is not framed as the kit (%s %s)' % (O['id'], x['res'], x['ground_screen'])
        f = 'base_%s.webp' % O['id']; ff = 'base_%s_face.webp' % O['id']
        cl = _atlas([piece(base_frame(runs, fr), BB, O['id']) for fr in BODY], os.path.join(OUT, f), 2048, 96)
        fc = _atlas([piece(base_frame(runs, fr), FB, O['id'] + ' face') for fr in FACE], os.path.join(OUT, ff), 512, 160)
        missing = [fr for fr, c in zip(BODY, cl) if not c[2]]
        assert not missing, 'outfit %s lacks frames %s' % (O['id'], missing[:5])
        outs.append(dict(id=O['id'], label=O['label'], worn=O['worn'], file=f, face_file=ff, cells=_b64(cl), face_cells=_b64(fc)))
        rail_pieces.append(piece(base_frame(runs, 'S'), BB, O['id']))
        print('OUTFIT', O['id'], '%.0f KB' % ((os.path.getsize(os.path.join(OUT, f)) + os.path.getsize(os.path.join(OUT, ff))) / 1e3), flush=True)
    K['outfits'] = outs
    rc = _atlas(rail_pieces, os.path.join(OUT, 'rail.webp'), 1024, 96)
    K['rail'] = dict(file='rail.webp', order=[o['id'] for o in outs], cells=_b64(rc), frame='S')
    K['own']['outfit'] = next(o['id'] for o in outs if o.get('own'))
    # THE THREE MARKS drawn on the head itself (FACES 1's): layers on YOU's base, like every part
    runs = [os.path.join(RENDERS, r) for r in sorted(os.listdir(RENDERS)) if r.startswith('marks') and os.path.isdir(os.path.join(RENDERS, r))]
    for l, n, r in parts():
        if r != 'mark' or l in K['layers'] or not any(os.path.isdir(os.path.join(x, 'L_' + l)) for x in runs): continue
        cl = _atlas([piece(read(runs, 'L_' + l, fr), BB, l) for fr in BODY], os.path.join(OUT, '%s.webp' % l))
        fc = _atlas([piece(read(runs, 'L_' + l, fr), FB, l + ' face') for fr in FACE], os.path.join(OUT, '%s_face.webp' % l), 512, 96)
        json.dump(dict(cells=_b64(cl), face_cells=_b64(fc)), open(os.path.join(OUT, '%s.json' % l), 'w'))
        K['layers'][l] = dict(row=r, tint=LAYER_TINT.get(l, TINT[r]), label=_label(n), file='%s.webp' % l, face_file='%s_face.webp' % l,
                              json='%s.json' % l, frames=sum(1 for c in cl if c[2]), face_frames=sum(1 for c in fc if c[2]))
        if l not in K['rows'][r]: K['rows'][r].append(l)
        print('MARK', l, K['layers'][l]['frames'], 'body frames', K['layers'][l]['face_frames'], 'face frames', flush=True)
    K['version'] = 'kit-12-6b'
    K['lost_outside_the_boxes'] = lost
    K['bytes'] = sum(os.path.getsize(os.path.join(OUT, f)) for f in os.listdir(OUT))
    json.dump(K, open(os.path.join(OUT, 'kit.json'), 'w'), indent=1)
    print('PACKED MORE: %d outfits, %.2f MB, lost outside the boxes %s, %.0fs' % (len(outs), K['bytes'] / 1e6, lost, time.time() - t0), flush=True)


def palettes():
    """what he can pick, from the barber's book (its census skins and its eight hair colours) plus YOU's own platinum; every
    colour a step of the style palette, light to dark"""
    import bohemia_portrait_the_head_from_the_model as PM
    B = book(); lum = lambda h: sum(int(h[i:i + 2], 16) * w for i, w in ((1, .2126), (3, .7152), (5, .0722)))
    skins, seen = [], set()
    for name, step in B['skins']['rig_table'].items():
        h = _hex(tuple(step))
        if h in seen: continue
        seen.add(h); skins.append(dict(id=name, label=name.upper(), hex=h, step=list(step)))
    skins.sort(key=lambda x: -lum(x['hex']))
    hair = [dict(id=c['name'].replace(' ', '_'), label=c['name'].upper(), hex=_hex(tuple(c['step'])), step=list(c['step'])) for c in B['hair_colours']]
    hair.append(dict(id='platinum', label='PLATINUM', hex=_hex(('clay_bone', 4)), step=['clay_bone', 4]))   # YOU's own (PORTRAIT's CREW YOU)
    hair.sort(key=lambda x: lum(x['hex']))
    you = next(x['id'] for x in skins if x['hex'] == _hex(YOU_SKIN))
    return skins, hair, dict(skin=you, colour='platinum', hair='own')


def _hex(step):
    import bohemia_portrait_the_head_from_the_model as PM
    return '#%02x%02x%02x' % tuple(PM.palette_step(*step))


def _label(n):
    return 'HIS OWN' if n == 'OWN' else re.sub(r'^(BEARD|MARK) ', '', n)


def idle_poses():
    import bohemia_animation_everybody_idles as AE
    return list(AE.source()['sets']['bare']['poses'].keys())


def register(BB):
    """WHERE YOU'S FIGHT CELL SITS ON THE KIT: the fight's YOU is a 144 x 161 cell per frame (the rig's box plus a one-pixel rim)
    with his feet at foot; the kit is framed as he was, so his cell's box is at round(ground) - (foot - 1) on the render. Read,
    then CHECKED against his own sheet: the base plus his own hair laid in his stand cells, the share of his drawn pixels the
    kit's drawn pixels cover (the rim excluded), best over a few pixels of shift (it must be 0, 0)"""
    import numpy as np
    from PIL import Image
    F = json.load(open(os.path.join(ROOT, 'slices/fight_rig/fight_rig.json'))); L = F['looks']['you']
    R0 = os.path.join(RENDERS, 'fight') if os.path.exists(os.path.join(RENDERS, 'fight', 'rig.json')) else RENDERS
    rig = json.load(open(os.path.join(R0, 'rig.json'))); gs = rig['ground_screen']
    ox = int(round(gs[0])) - (L['foot'][0] - 1); oy = int(round(gs[1])) - (L['foot'][1] - 1)
    sheet = np.asarray(Image.open(os.path.join(ROOT, 'slices/fight_rig', L['file'])).convert('RGBA'))
    best = None
    for dx in range(-3, 4):
        for dy in range(-3, 4):
            hit = tot = 0
            for row, d in enumerate(DIRS):
                cell = sheet[row * L['h']:(row + 1) * L['h'], 0:L['w']]
                rim = (cell[..., :3] == np.array(F['rim'][:3])).all(-1)
                mine = cell[..., 3] > 0
                mine &= ~rim
                a = np.zeros(mine.shape, bool)
                for sub in ('', 'L_own'):
                    p = os.path.join(R0, sub, 'raw_%s.png' % d)
                    r = np.asarray(Image.open(p).convert('RGBA'))[..., 3] > 127
                    x0, y0 = ox + dx - 1, oy + dy - 1
                    seg = r[max(0, y0):y0 + L['h'], max(0, x0):x0 + L['w']]
                    a[max(0, -y0):max(0, -y0) + seg.shape[0], max(0, -x0):max(0, -x0) + seg.shape[1]] |= seg
                hit += (a & mine).sum(); tot += (a | mine).sum()
            s = hit / max(1, tot)
            if best is None or s > best[0]: best = (s, dx, dy)
    print('REGISTER: YOU\'s stand cells against the kit: IoU %.3f at shift %d, %d' % best, flush=True)
    return dict(look='you', w=L['w'], h=L['h'], foot=L['foot'], cols=F['cols'], dirs=F['dirs'], rim=F['rim'],
                origin=[ox + best[1] - 1 - BB[0], oy + best[2] - 1 - BB[1]], iou=round(float(best[0]), 4), shift=[best[1], best[2]],
                how='a fight cell pixel (cx, cy) is the kit body box pixel (cx + origin[0], cy + origin[1])')


# ---- orchestration (plain python3) ----------------------------------------------------------------------------------
def run(cmd, out=None, tries=3):
    """bpy 4.2 headless dies now and then as Blender exits, after the file is written (COMBAT 10/19): a run that wrote its
    output worked"""
    for i in range(tries):
        t0 = time.time()
        r = subprocess.call(cmd, cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        if r == 0 or (out and os.path.exists(out) and os.path.getmtime(out) >= t0 - 1): return True
    print('FAILED', cmd[:4], flush=True); return False


def build(workers=4):
    t0 = time.time()
    if not os.path.exists(os.path.join(ROOT, YOU_BODY)):
        run([BPY, 'tools/bohemia_portrait_the_head_from_the_model.py', '--crew-body', 'YOU'], os.path.join(ROOT, YOU_BODY))
    todo = [('base', 'BASE')] + [(l, n) for l, n, r in parts()]
    todo = [(l, n) for l, n in todo if not os.path.exists(glb_of(l))]
    procs = []
    while todo or procs:
        while todo and len(procs) < workers:
            l, n = todo.pop(0)
            procs.append((l, subprocess.Popen([BPY, os.path.abspath(__file__), 'one', l, n], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)))
        time.sleep(0.5)
        for l, p in list(procs):
            if p.poll() is not None:
                procs.remove((l, p)); print('built' if os.path.exists(glb_of(l)) else 'FAILED', l, flush=True)
    print('parts %.0fs' % (time.time() - t0), flush=True)
    fight = os.path.join(RIG, 'kit_base_fight.glb'); posed = os.path.join(RIG, 'kit_base_posed.glb')
    run([BPY, 'tools/bohemia_combat_the_fight_poses.py', glb_of('base'), fight], fight)
    run([BPY, 'tools/bohemia_animation_everybody_idles.py', 'pose_sets', fight, posed, 'bare'], posed)
    print('BUILT the kit in %.0fs: the base posed, %s' % (time.time() - t0, os.path.relpath(posed, ROOT)), flush=True)


if __name__ == '__main__':
    cmd = sys.argv[1]
    if cmd == 'one': bpy_one(sys.argv[2], sys.argv[3], sys.argv[4] if len(sys.argv) > 4 else None)
    elif cmd == 'outfit-body': bpy_outfit_body(sys.argv[2])
    elif cmd == 'merge-outfit': bpy_merge_outfit(sys.argv[2], sys.argv[3])
    elif cmd == 'outfits': outfits(int(sys.argv[2]) if len(sys.argv) > 2 else 4, sys.argv[3].split(',') if len(sys.argv) > 3 else None)
    elif cmd == 'marks': marks(int(sys.argv[2]) if len(sys.argv) > 2 else 1, *([sys.argv[3].split(','), sys.argv[4]] if len(sys.argv) > 4 else []))
    elif cmd == 'pack-more': pack_more()
    elif cmd == 'hair': hair(int(sys.argv[2]) if len(sys.argv) > 2 else 4, sys.argv[3].split(',') if len(sys.argv) > 3 else None)
    elif cmd == 'pack-hair': pack_hair(only=sys.argv[2].split(',') if len(sys.argv) > 2 else None)
    elif cmd == 'verify': verify(*sys.argv[2:3])
    elif cmd == 'layers':   # layers <run_dir> <layer,layer> <Clip:k,Clip:k> [portrait]: one job of a split render (12/7, HAIR 4)
        render_layers(sys.argv[3].split(','), [(c.split(':')[0], int(c.split(':')[1])) for c in sys.argv[4].split(',')], sys.argv[2], len(sys.argv) > 5, 1)
    elif cmd == 'pack-takes': pack_hair(out=sys.argv[2], with_takes=True)   # into a COPY of the kit: the VOTE card's pictures
    elif cmd == 'merge': bpy_merge(sys.argv[2], sys.argv[3].split(',') if len(sys.argv) > 3 and sys.argv[3] else [])
    elif cmd == 'build': build(int(sys.argv[2]) if len(sys.argv) > 2 else 4)
    elif cmd == 'parts': print('\n'.join('%-22s %-28s %s' % p for p in parts()))
    elif cmd == 'pack': pack()
    elif cmd == 'render':   # render [workers] [layer,layer] [Clip:k,Clip:k]
        render(int(sys.argv[2]) if len(sys.argv) > 2 else 4, sys.argv[3].split(',') if len(sys.argv) > 3 and sys.argv[3] != 'ALL' else None,
               [(c.split(':')[0], int(c.split(':')[1])) for c in sys.argv[4].split(',')] if len(sys.argv) > 4 and sys.argv[4] != 'ALL' else None)
    elif cmd == 'render-all':   # the two runs: the fight's frames and the face first, then the idle (the same model and framing)
        w = int(sys.argv[2]) if len(sys.argv) > 2 else 4
        render(w, None, FIGHT_CLIPS, 'fight', True)
        render(w, None, [('Stand', 1), ('IdleBare', idle_keys())], 'idle', False)
