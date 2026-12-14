#!/usr/bin/env python3
"""BOHEMIA -- WIDE ONE (12/14/26): THE BARBER'S MAN AT FOUR TIMES, FOR THE MIRROR ON A LAPTOP (ask row 1172).

Paolo 12/14, his laptop: 'yeh bro u have the laptop view so fuked uo why is our guy so tiny on this big ass screen fr'.
The coordinator's 12/14c made him big (whole pixels, 8 to 1 on 1920 x 1080), and said honestly: his body art is 28 x 108, so
at 8 to 1 he reads chunky. This renders the SAME PARTS (CHARACTER's kit: tools/bohemia_character_the_kit.py, PORTRAIT's body and
head, the barber's cuts, beards and marks, every outfit on the rail) through DIRECTION's master rig at FOUR TIMES its pixels
(the rig's own --ppm: 228 for 57), and packs his eight standing turns into slices/man_kit/hd/, so the mirror on a big glass draws
him at 2 to 1 of a 4x picture instead of 8 to 1 of a 1x one: as big, sixteen times the detail.

SCOPE, MEASURED (records/BOHEMIA_WIDE_ONE_EVERY_SCREEN_ON_THE_LAPTOP_12_14_26.md): a 4x pass is about 2.5 s a layer on this
box; his breathing idle at 4x (29 poses x 8 facings x 61 layers) is about eight hours of renders, so this pass is his eight
standing turns (976 passes, about 40 minutes on four cores) and the four outfits' bases; the breathing idle stays the 1x kit's.
Nothing of the kit's own files is touched: the 4x sheets are their own folder, read only by a mirror on a big glass.

Run (Blender's Python for the bpy steps: python3.11 -m venv v && v/bin/pip install bpy==4.2.0 numpy pillow; BOHEMIA_BPY=v/bin/python):
    python3 tools/bohemia_character_the_kit.py build                  the parts (once; ~5 min)
    python3 tools/bohemia_wide_one_the_mirror_at_four.py main [w]     the base, its masks and every part, eight turns at 4x
    python3 tools/bohemia_wide_one_the_mirror_at_four.py outfits [w]  every outfit's base, eight turns at 4x
    python3 tools/bohemia_wide_one_the_mirror_at_four.py pack         into slices/man_kit/hd/ (hd.json + atlases)
REUSE CHECK: every model, pose and render is CHARACTER's kit tool and DIRECTION's master rig, called as they are; the only change
is the rig's --ppm (and its hold in pixels, so a part holds at the same distance in the world). Nothing here draws a pixel.
REFERENCE CHECK: the 4x base plus his own hair, scaled back down, must land on the kit's 1x frame (pack prints the overlap).
"""
import json, os, shutil, subprocess, sys, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
import bohemia_character_the_kit as KT

SCALE = 4
PPM = 57
OUT = os.path.join(ROOT, 'slices/man_kit/hd')
MAIN = 'hd_main'


def _rig_code(glb, out, real_h, clips, portrait=True):
    """the kit's own render code, at SCALE times the rig's pixels"""
    src = KT._rig_code_1x(glb, out, real_h, clips, portrait)
    first, rest = src.split('\n', 1)
    k = "'--no-id-pass'"
    assert first.count(k) == 1, 'the kit tool changed its rig arguments: re-read it'
    first = first.replace(k, k + ", '--ppm', '%d', '--set', 'hold_px=%g'" % (PPM * SCALE, 0.5 * SCALE), 1)
    return first + '\n' + rest


KT._rig_code_1x = KT.rig_code
KT.rig_code = _rig_code


def main(workers=4):
    """the base, its two masks and every part on it: his eight standing turns (the rig's stills) at SCALE"""
    os.environ.setdefault('BOHEMIA_KIT_STAGGER', '10')
    KT.render(workers, None, [('Stand', 1)], MAIN, False)


def outfits(workers=4):
    """every outfit on the rail but his own (the kit's base): its body, its base, posed and merged as CHARACTER's outfits() does
    (the same steps, the same files), then ONE run of the master rig at SCALE: the eight standing turns"""
    t0 = time.time()
    ids = [o['id'] for o in KT.rail() if not o.get('own')]
    h = json.load(open(os.path.join(ROOT, 'records/target/portrait/rig/crew/you/rig.json')))['real_dims_m'][2]
    BPY, me = KT.BPY, os.path.abspath(KT.__file__)

    def chain(oid):
        lay = 'base_' + oid; fight = os.path.join(KT.RIG, 'kit_base_%s_fight.glb' % oid); posed = os.path.join(KT.RIG, 'kit_base_%s_posed.glb' % oid)
        merged = os.path.join(KT.RIG, 'kit_outfit_%s.glb' % oid)
        steps = []
        if not os.path.exists(KT.outfit_body_glb(oid)): steps.append('%s %s outfit-body %s' % (BPY, me, oid))
        if not os.path.exists(KT.glb_of(lay)): steps.append('%s %s one %s BASE %s' % (BPY, me, lay, KT.outfit_body_glb(oid)))
        if not os.path.exists(fight): steps.append('%s tools/bohemia_combat_the_fight_poses.py %s %s' % (BPY, KT.glb_of(lay), fight))
        if not os.path.exists(posed): steps.append('%s tools/bohemia_animation_everybody_idles.py pose_sets %s %s bare' % (BPY, fight, posed))
        if not os.path.exists(merged): steps.append('%s %s merge-outfit %s %s' % (BPY, me, merged, oid))
        d = os.path.join(KT.RENDERS, 'hd_outfit_' + oid); shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
        code = os.path.join(d, 'worker.py'); open(code, 'w').write(_rig_code(merged, d, h, [('Stand', 1)], False))   # the Stand clip: the rig's stills take its pose (with no clip they are the bind pose, hands clasped, and the parts rendered on the kit's base float off the head)
        steps.append('%s %s' % (BPY, code))
        return ' ; '.join(steps)
    todo = list(ids); procs = []
    while todo or procs:
        while todo and len(procs) < workers:
            oid = todo.pop(0)
            log = open(os.path.join(KT.RENDERS, 'hd_outfit_%s.log' % oid), 'w')
            env = dict(os.environ, BOHEMIA_KIT_LAYERS='', BOHEMIA_KIT_BASE='1', BOHEMIA_RIG_THREADS='1')
            procs.append((oid, subprocess.Popen(['bash', '-c', chain(oid)], cwd=ROOT, env=env, stdout=log, stderr=subprocess.STDOUT)))
            print('outfit %s: started' % oid, flush=True)
        time.sleep(2)
        for oid, p in list(procs):
            if p.poll() is not None:
                procs.remove((oid, p))
                ok = os.path.exists(os.path.join(KT.RENDERS, 'hd_outfit_' + oid, 'rig.json'))
                print('outfit %s: %s in %.0fs' % (oid, 'RENDERED' if ok else 'FAILED', time.time() - t0), flush=True)


def pack():
    """the eight turns of the base (his jacket), of every outfit's base and of every part into small sheets, the kit's own way
    (one box over everything, each frame cut to what is drawn, the base's alpha carrying the skin and the buzz, 254 and 253)"""
    import numpy as np
    from PIL import Image
    R = os.path.join(KT.RENDERS, MAIN)
    # the main run writes its rig.json only when every frame of its clip is done; its stills come first, so a pack may run once they are
    # in, with the camera read off an outfit's run (the same model's frame, the same rig: res and ground are checked equal below)
    rj = [os.path.join(R, 'rig.json')] + [os.path.join(KT.RENDERS, 'hd_outfit_' + o['id'], 'rig.json') for o in KT.rail() if not o.get('own')]
    rig = json.load(open(next(p for p in rj if os.path.exists(p))))
    kit = json.load(open(os.path.join(ROOT, 'slices/man_kit/kit.json')))
    FRAMES = list(KT.FACINGS)   # the rig's stills, by facing
    runs = {None: R}
    for o in KT.rail():
        if o.get('own'): continue
        d = os.path.join(KT.RENDERS, 'hd_outfit_' + o['id'])
        if os.path.exists(os.path.join(d, 'rig.json')):
            x = json.load(open(os.path.join(d, 'rig.json')))
            assert x['res'] == rig['res'] and x['ground_screen'] == rig['ground_screen'], 'outfit %s framed apart from the kit' % o['id']
            runs[o['id']] = d
        else: print('NO 4x RUN for outfit', o['id'], '(it keeps the 1x mirror)', flush=True)

    def read(run, sub, fr):
        p = os.path.join(run, sub, 'raw_%s.png' % fr)
        if not os.path.exists(p): return None
        a = np.asarray(Image.open(p).convert('RGBA')).copy(); op = a[..., 3] > 127; a[..., 3] = np.where(op, 255, 0); a[~op] = 0
        return a

    def base_frame(run, fr):
        a = read(run, '', fr)
        if a is None: return None
        for sub, code in (('L__skin', KT.SKIN_CODE), ('L__buzz', KT.BUZZ_CODE)):
            m = read(run, sub, fr)
            if m is not None: a[..., 3][(m[..., 3] > 0) & (a[..., 3] > 0)] = code
        return a
    layers = [l for l in kit['layers'] if os.path.isdir(os.path.join(R, 'L_' + l))]
    b = [1 << 30, 1 << 30, -1, -1]
    for run in runs.values():
        for sub in [''] + ['L_' + l for l in (layers if run == R else [])]:
            for fr in FRAMES:
                a = read(run, sub, fr)
                if a is None: continue
                ys, xs = np.nonzero(a[..., 3])
                if len(ys): b = [min(b[0], xs.min()), min(b[1], ys.min()), max(b[2], xs.max() + 1), max(b[3], ys.max() + 1)]
    BB = [int(v) for v in b]
    print('4x body box', BB, flush=True)

    def piece(a):
        if a is None: return (None, 0, 0)
        c = a[BB[1]:BB[3], BB[0]:BB[2]]; ys, xs = np.nonzero(c[..., 3])
        if not len(ys): return (None, 0, 0)
        return (c[ys.min():ys.max() + 1, xs.min():xs.max() + 1].copy(), int(xs.min()), int(ys.min()))
    shutil.rmtree(OUT, ignore_errors=True); os.makedirs(OUT)
    t0 = time.time()
    hd = dict(version='hd-12-14', lane='wide one', ask=1172, draft=True, scale=SCALE,
              what="his eight standing turns at four times the kit's pixels, for the barber's mirror on a big glass (engine/bohemia_man_kit.js frameHD)",
              res=rig['res'], ground_screen=rig['ground_screen'], body_box=BB, frames=FRAMES,
              foot=[round(rig['ground_screen'][0] - BB[0], 2), round(rig['ground_screen'][1] - BB[1], 2)], outfits={}, layers={})
    cells = KT._atlas([piece(base_frame(R, fr)) for fr in FRAMES], os.path.join(OUT, 'base.webp'), 2048, 160)
    hd['base'] = dict(file='base.webp', cells=KT._b64(cells))
    for oid, run in runs.items():
        if oid is None: continue
        c = KT._atlas([piece(base_frame(run, fr)) for fr in FRAMES], os.path.join(OUT, 'base_%s.webp' % oid), 2048, 160)
        hd['outfits'][oid] = dict(file='base_%s.webp' % oid, cells=KT._b64(c))
    for l in layers:
        c = KT._atlas([piece(read(R, 'L_' + l, fr)) for fr in FRAMES], os.path.join(OUT, '%s.webp' % l), 1024, 96)
        hd['layers'][l] = dict(file='%s.webp' % l, cells=KT._b64(c))
    # THE REFERENCE CHECK: the 4x base plus his own hair, brought down to the kit's pixels, against the kit's own 1x still
    try:
        import base64, struct
        k1 = Image.open(os.path.join(ROOT, 'slices/man_kit', kit['base']['file'])).convert('RGBA'); t1 = base64.b64decode(kit['base']['cells'])
        i = kit['body_frames'].index('S'); ax, ay, w, h, ox, oy = struct.unpack('<6H', t1[i * 12:i * 12 + 12])
        one = np.zeros((kit['body_box'][3] - kit['body_box'][1], kit['body_box'][2] - kit['body_box'][0]), bool)
        one[oy:oy + h, ox:ox + w] = np.asarray(k1.crop((ax, ay, ax + w, ay + h)))[..., 3] > 0
        four = read(R, '', 'S'); four = four[..., 3] > 0
        down = np.asarray(Image.fromarray((four * 255).astype(np.uint8)).resize((rig['res'] // SCALE + 1, rig['res'] // SCALE + 1), Image.BOX)) > 127
        gx = int(round(rig['ground_screen'][0] / SCALE)) - int(round(kit['ground_screen'][0])); gy = int(round(rig['ground_screen'][1] / SCALE)) - int(round(kit['ground_screen'][1]))
        bb = kit['body_box']; sub = down[bb[1] + gy:bb[3] + gy, bb[0] + gx:bb[2] + gx]
        hd['register'] = round(float((sub & one[:sub.shape[0], :sub.shape[1]]).sum()) / max(1, float((sub | one[:sub.shape[0], :sub.shape[1]]).sum())), 4)
        print('REGISTER: the 4x base brought down overlaps the kit\'s 1x base by', hd['register'], flush=True)
    except Exception as e:
        print('register not measured:', e, flush=True)
    hd['bytes'] = sum(os.path.getsize(os.path.join(OUT, f)) for f in os.listdir(OUT))
    json.dump(hd, open(os.path.join(OUT, 'hd.json'), 'w'), indent=1)
    print('PACKED 4x: base, %d outfits, %d parts, %.2f MB, %.0fs' % (len(hd['outfits']), len(layers), hd['bytes'] / 1e6, time.time() - t0), flush=True)


if __name__ == '__main__':
    c = sys.argv[1] if len(sys.argv) > 1 else 'pack'
    if c == 'main': main(int(sys.argv[2]) if len(sys.argv) > 2 else 4)
    elif c == 'outfits': outfits(int(sys.argv[2]) if len(sys.argv) > 2 else 4)
    elif c == 'pack': pack()
    else: print(__doc__)
