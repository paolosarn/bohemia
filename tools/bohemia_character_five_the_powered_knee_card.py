#!/usr/bin/env python3
"""THE POWERED KNEE: the VOTE card (CHARACTER 5, 11/28/26, rule 486; the body piece is tools/bohemia_character_implants.py).

The old guard (HIRES' rare_5, a Guard sergeant) BEFORE (main's stills and fight sheet, read out of git at BEFORE) and NOW (his
re-made stills and the fight sheet the game draws, slices/fight_rig/person_rare_5.webp): every turn at twice the fight's size, then
the fight's own frames (stand, walk, aim) at one to one on the ground's colour, and his leg up close (a plain Cycles render of the
same model, not the game's look: the card says so).

    BOHEMIA_BPY=/tmp/v/bin/python python3 tools/bohemia_character_five_the_powered_knee_card.py close   (needs his model built)
    python3 tools/bohemia_character_five_the_powered_knee_card.py card
"""
import io, json, os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = os.path.join(ROOT, 'records/target/character/the_powered_knee')
FIRST = os.path.join(ROOT, 'records/target/vote_first/character5-the-powered-knee-11-28.webp')
BEFORE = '7c4912407'          # main before the knee
TAG = 'person_rare_5'
STILLS = 'records/target/character/barber/%s/rig_%s.png'
SHEET = 'slices/fight_rig/%s.webp' % TAG
TURNS = ('S', 'SE', 'E', 'NE', 'N', 'NW', 'W', 'SW')
GLB = os.path.join(ROOT, 'records/character/rig/barber_%s.glb' % TAG)

CLOSE = r"""
import bpy, sys, math
glb, out = sys.argv[-2], sys.argv[-1]
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=glb)
arm = next(o for o in bpy.data.objects if o.type == 'ARMATURE')
arm.animation_data_create(); arm.animation_data.action = next(a for a in bpy.data.actions if a.name.startswith('Stand'))
sc = bpy.context.scene; sc.frame_set(1)
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam
cam.data.type = 'ORTHO'; cam.data.ortho_scale = 0.62
sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN')); sun.data.energy = 4; sun.rotation_euler = (0.6, 0.3, 0.2); sc.collection.objects.link(sun)
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[1].default_value = 1.0
sc.render.engine = 'CYCLES'; sc.cycles.samples = 48; sc.cycles.device = 'CPU'; sc.render.resolution_x = sc.render.resolution_y = 420
for i, (loc, rot) in enumerate((((0.04, -2.0, 0.30), (math.radians(90), 0, 0)), ((1.45, -1.45, 0.30), (math.radians(90), 0, math.radians(45))))):
    cam.location = loc; cam.rotation_euler = rot; sc.render.filepath = out + '_%d.png' % i; bpy.ops.render.render(write_still=True)
"""


def close():
    """his leg up close, from the front and the front's left (his own model, Stand, flat light)"""
    os.makedirs(D, exist_ok=True)
    base = os.path.join(D, 'close')
    py = os.environ.get('BOHEMIA_BPY') or 'python3.11'
    subprocess.call([py, '-c', CLOSE, '--', GLB, base], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    for i in (0, 1):
        f = '%s_%d.png' % (base, i)
        if os.path.exists(f): Image.open(f).convert('RGB').save(f[:-4] + '.webp', 'WEBP', quality=86); os.remove(f)
    print('close', [f for f in os.listdir(D) if f.startswith('close')])


def git_image(path, sha=BEFORE):
    return Image.open(io.BytesIO(subprocess.check_output(['git', 'show', '%s:%s' % (sha, path)], cwd=ROOT))).convert('RGBA')


def fight_cells(sheet, idx, wants, tag=TAG):
    """cells (column name, turn) of a look's fight sheet, cut to their pixels' box, foot kept at the cell's bottom"""
    L = idx['looks'][tag]; w, h = L['w'], L['h']; cols = idx['cols']
    out = []
    for col, turn in wants:
        x, y = cols.index(col) * w, TURNS.index(turn) * h
        out.append(sheet.crop((x, y, x + w, y + h)))
    return out


def font(sz, bold=False):
    p = '/usr/share/fonts/truetype/dejavu/DejaVuSansMono%s.ttf' % ('-Bold' if bold else '')
    return ImageFont.truetype(p, sz) if os.path.exists(p) else ImageFont.load_default()


def card():
    W = 1000
    BG, INK, DIM, GROUND = (24, 21, 18), (226, 214, 190), (150, 138, 116), (74, 66, 54)
    before = [git_image(STILLS % (TAG, t)) for t in TURNS]
    now = [Image.open(os.path.join(ROOT, STILLS % (TAG, t))).convert('RGBA') for t in TURNS]
    idx = json.load(open(os.path.join(ROOT, 'slices/fight_rig/fight_rig.json')))
    wants = [('stand', 'S'), ('walk@2', 'SE'), ('walk@5', 'SW'), ('aim@1', 'NE'), ('stand', 'N')]
    fb = fight_cells(git_image(SHEET), idx, wants)
    fn = fight_cells(Image.open(os.path.join(ROOT, SHEET)).convert('RGBA'), idx, wants)
    close = [Image.open(os.path.join(D, 'close_%d.webp' % k)).convert('RGB') for k in (0, 1)]
    H = 150 + 330 + 2 * 270 + 260
    c = Image.new('RGB', (W, H), BG); g = ImageDraw.Draw(c)
    g.text((20, 16), 'THE POWERED KNEE: THE OLD GUARD CAME BACK ON ONE', font=font(28, True), fill=INK)
    g.text((20, 58), 'The rare sergeant at the hall lost his left leg above the knee. A back room fitted', font=font(17), fill=DIM)
    g.text((20, 80), 'a dead man\'s computer knee: a socket made for a paler man, a bare pole into his boot,', font=font(17), fill=DIM)
    g.text((20, 102), 'tape, and a battery that is not its own. Never chrome.', font=font(17), fill=DIM)
    g.text((20, 126), 'UP CLOSE (his model, plain light, not the game\'s look):', font=font(16, True), fill=DIM)
    x = 20
    for im in close:
        im = im.resize((310, 310), Image.LANCZOS); c.paste(im, (x, 150)); x += 322
    tx = 20 + 2 * 322 + 6
    for i, line in enumerate(('THE SOCKET: laminated', 'for another man\'s thigh,', 'taped where it met his.', '',
                              'THE KNEE: a computer sets', 'how stiff it is each step.', '',
                              'THE PACK: faded orange,', 'taped on, its lead run', 'into the knee\'s port.')):
        g.text((tx, 160 + i * 24), line, font=font(16), fill=INK)
    y = 150 + 310 + 24
    for name, row in (('BEFORE', before), ('NOW', now)):
        g.text((20, y), '%s, EVERY TURN, TWICE THE FIGHT\'S SIZE' % name, font=font(16, True), fill=DIM)
        x = 20
        for im in row:
            bb = im.getbbox(); im = im.crop(bb) if bb else im
            big = im.resize((im.size[0] * 2, im.size[1] * 2), Image.NEAREST)
            c.paste(big, (x, y + 24 + 238 - big.size[1]), big); x += 122
        y += 270
    g.text((20, y + 4), 'IN THE FIGHT, ONE TO ONE (stand, walk, walk, aim, his back): before | now', font=font(16, True), fill=DIM)
    g.rectangle((20, y + 30, W - 20, y + 30 + 200), fill=GROUND)
    x = 40
    for row in (fb, fn):
        for im in row:
            bb = im.getbbox(); im = im.crop(bb) if bb else im
            c.paste(im, (x, y + 30 + 180 - im.size[1]), im); x += im.size[0] + 26
        x += 70
    c.save(os.path.join(D, 'CHARACTER_FIVE_THE_POWERED_KNEE.webp'), 'WEBP', quality=90)
    os.makedirs(os.path.dirname(FIRST), exist_ok=True)
    c.crop((0, 0, W, 472)).resize((480, 227), Image.LANCZOS).save(FIRST, 'WEBP', quality=86)
    print('card', c.size, os.path.getsize(os.path.join(D, 'CHARACTER_FIVE_THE_POWERED_KNEE.webp')) // 1024, 'KB')


if __name__ == '__main__':
    {'close': close, 'card': card}[sys.argv[1]]()
