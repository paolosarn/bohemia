#!/usr/bin/env python3
"""THE PIT STANDS ON ITS OWN GROUND, AND NOTHING ON A TOWN'S SCREEN SITS ON ANYTHING ELSE (ARENA THREE 12/6/26, VAMILY rule 548(a)(c);
Paolo 12/6, his screenshot records/paolo_screens/BOHEMIA_PAOLO_THE_PIT_SITS_ON_A_CAR_12_6_26.jpg: 'the pool arena is like overlapping on
top of a car. It's so fucking strange'). The research and the design: records/BOHEMIA_ARENA_THREE_THE_PIT_ON_ITS_GROUND_AND_THE_CROWD_12_6_26.md.

MEASURED BEFORE: the pit was laid at a point written by hand per picture (slices/arena/arena_town.json 'pictures') and covered the car,
the yard and a bench upright; no picture's plan knew it was there. NOW the pit is a place of its town's plan (COOK's place_extras,
tools/bohemia_cook8_the_shops_read_12_4_26.py), the scenery under it gone, the town rendered again, and the screen lays it on the box the
plan wrote (the composition's boxes['arena']). Every town, every layout (fourteen towns, four layouts each), read from the picture's own plan:

  T1 THE PLAN IS THE PICTURE'S: every layout's plan record (records/target/cook_town_screens/cook8/{wide,tall}) draws the very walk
     blocks the shipped picture walks (settlement_walk.json), so what this gate reads is what he sees
  T2 THE PIT HAS ITS OWN GROUND IN EVERY LAYOUT OF ITS TOWN (arena_town.json's town), in no other town's, its box the pit's own picture
     (pit.json ground_m, within 2 px); every upright says which phone its pit is drawn for ('sided': the plain upright the screen's
     default side, the right)
  T3 NOTHING UNDER IT, NOTHING IT COVERS: in each of its layouts the pit's picture, laid where the screen lays it, crosses no piece of
     that picture's plan (its own reserve aside), and no piece's ground crosses its ground
  T4 NOT UNDER THE PHONE: upright, the pit stands in the corner the drawing's phone leaves open (the four layouts' pad: tools/
     bohemia_four_layouts_tall_render_10_27_26.py PADTOP, PADX)
  T5 THE SCREEN READS THE PLAN: slices/bohemia_arena_town.js takes the pit's place from the composition's box, and arena_town.json keeps
     no hand-measured place (only which town has the pit)
  T6 NO PIECE SITS ON ANOTHER, EVERY TOWN, EVERY LAYOUT: no two pieces' GROUND (the drawn box less the piece's height) cross where a placed
     place stands (the pit, the yard, the kennel: zero); the other crossings the plans already hold (measured 12/6: a lamp's arm or a
     palm's fronds over a wall reads as a crossing from boxes, which cannot tell an overhang from a foot; and a few real ones, named for
     COOK in the record) are FROZEN by name in records/target/town_pieces_frozen.json: a layout may lose them, never gain one
  T7 PLANTS: a pit laid back on the Mob's car, a crossing nobody froze, and a hand-measured place are each caught

  python3 gates/the_pit_stands_on_its_own_ground_gate.py            the gate
  python3 gates/the_pit_stands_on_its_own_ground_gate.py --freeze   write the frozen crossings from the plans as they are (once, 12/6)
"""
import os, sys, json, math, re

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PPM = 515 / 12.0
C45 = math.cos(math.radians(45.0))
G = json.load(open(os.path.join(R, 'slices/settlement_ground_towns/settlement_ground.json')))['towns']
WALK = json.load(open(os.path.join(R, 'slices/settlement_ground_towns/settlement_walk.json')))['pictures']
PIT = json.load(open(os.path.join(R, 'slices/arena/pit.json')))
AT = json.load(open(os.path.join(R, 'slices/arena/arena_town.json')))
FROZEN_P = os.path.join(R, 'records/target/town_pieces_frozen.json')
PLACED = re.compile(r'^(the_pit|arena_[lr]|yard_train|kennel)$')
PIT_NAMES = re.compile(r'^(the_pit|arena_[lr])$')
PADTOP, PADX = 1262, 410
SHAPES = (('wide', 'wide/%s.json'), ('tall', 'tall/%s_plain.json'), ('tall_left', 'tall/%s_left.json'), ('tall_right', 'tall/%s_right.json'))
FAILS = []


def ok(name, cond, detail=''):
    print(('  PASS ' if cond else '  FAIL ') + name + (('  [' + str(detail) + ']') if detail != '' else ''))
    if not cond: FAILS.append(name)


def plan(slug, rec):
    p = os.path.join(R, 'records/target/cook_town_screens/cook8', rec % slug)
    if not os.path.exists(p): return None
    j = json.load(open(p))
    return j, (j['outlines_whole'] if 'outlines_whole' in j else j['outlines'])


def ground(o):
    b = o['box']; top = min(b[3], b[1] + o.get('h', 0.0) * PPM)
    return [b[0], top, b[2], b[3]]


def cross(a, b, m=0):
    return min(a[2], b[2]) - max(a[0], b[0]) > m and min(a[3], b[3]) - max(a[1], b[1]) > m


def crossings(outs):
    """every pair of pieces whose ground crosses (more than 2 px both ways), by name, sorted"""
    out = []
    for i in range(len(outs)):
        for k in range(i + 1, len(outs)):
            if cross(ground(outs[i]), ground(outs[k]), 2): out.append('|'.join(sorted((outs[i]['name'], outs[k]['name']))))
    return sorted(out)


def pit_laid(box):
    """where the screen lays the pit's picture for a composition's box (slices/bohemia_arena_town.js spot())"""
    f = PIT['footprint']; ox, oy = box[0] - f[0], box[1]
    return [ox, oy, ox + PIT['px'][0], oy + PIT['px'][1]]


def pit_box_want(box):
    """the pit's ground (ground_m) as the plan's box would draw it, sized from the box's own corner"""
    g = PIT['ground_m']; w = (g['x1'] - g['x0']) * PPM; h = ((g['y1'] - g['y0']) * C45 + g['top'] - C45 * g['y1']) * PPM
    return w, h


def t5(js, at):
    return re.search(r'VAR\.comp\.boxes[^;]*arena', js) is not None and 'A.places.pictures' not in js and 'pictures' not in at


def layouts():
    for name in sorted(G):
        slug = name.lower()
        for shape, rec in SHAPES:
            c = G[name].get(shape)
            if not c: continue
            pr = plan(slug, rec)
            yield name, shape, c, pr


def main():
    freeze = '--freeze' in sys.argv
    print('THE PIT STANDS ON ITS OWN GROUND, AND NOTHING SITS ON ANYTHING ELSE (ARENA THREE 12/6, rule 548(a)(c))')
    rows = list(layouts())
    # T1
    bad = []
    for name, shape, c, pr in rows:
        if not pr: bad.append('%s %s no plan' % (name, shape)); continue
        j, outs = pr
        ob = {tuple(o['box']) for o in outs if o.get('h', 1) >= 0.45}
        # WIDE TWO 12/15 (ask row 1220): a wide town's opened sides carry the town going on (tools/bohemia_wide_two_the_town_goes_on.py),
        # its things measured into the walk beside the plan's; the walk is the plan's AND that layer's, nothing else
        gj = os.path.join(R, 'records/target/wide_two/goes_on', name.lower() + '.json')
        if shape == 'wide' and os.path.exists(gj): ob |= {tuple(int(v) for v in b) for b in json.load(open(gj)).get('outlines', [])}
        ob = sorted(ob); wb = sorted({tuple(b) for b in (WALK.get(c['src']) or {}).get('blocks', [])})
        if ob != wb: bad.append('%s %s (%d plan blocks, %d walked)' % (name, shape, len(ob), len(wb)))
    ok('T1 the plan is the picture\'s: %d layouts, each plan draws the walk its picture walks' % len(rows), not bad and len(rows) == 4 * len(G), '; '.join(bad[:4]) or '%d of %d' % (len(rows), 4 * len(G)))
    # T2 .. T4
    town = AT.get('town'); mine = [r for r in rows if r[0] == town]; others = [r for r in rows if r[0] != town and 'arena' in (r[2].get('boxes') or {})]
    want_w, want_h = pit_box_want(None)
    t2 = []
    for name, shape, c, pr in mine:
        b = (c.get('boxes') or {}).get('arena')
        if not b: t2.append('%s %s has no pit' % (name, shape)); continue
        if abs((b[2] - b[0]) - want_w) > 2 or abs((b[3] - b[1]) - want_h) > 2: t2.append('%s %s box %s is not the pit (%.0f x %.0f)' % (name, shape, b, want_w, want_h))
    for name, shape, c, pr in mine:
        if shape.startswith('tall') and (c.get('sided') or {}).get('arena') != ('left' if shape == 'tall_left' else 'right'): t2.append('%s %s does not say its phone side' % (name, shape))
    ok('T2 the pit has its own ground in every layout of %s (%d), in no other town\'s, the size of its picture, each upright saying its phone side' % (town, len(mine)), len(mine) == 4 and not t2 and not others,
       '; '.join(t2 + ['%s %s has a pit' % (o[0], o[1]) for o in others]) or ', '.join('%s %s' % (m[1], m[2]['boxes']['arena']) for m in mine))
    t3, t4, seen = [], [], 0
    for name, shape, c, pr in mine:
        b = (c.get('boxes') or {}).get('arena')
        if not b or not pr: continue
        seen += 1
        j, outs = pr; laid = pit_laid(b); gbox = [b[0], b[1] + (PIT['ground_m']['top'] - C45 * PIT['ground_m']['y1']) * PPM, b[2], b[3]]
        for o in outs:
            if PIT_NAMES.match(o['name']): continue
            if cross(laid, o['box'], 1): t3.append('%s %s: the pit covers %s %s' % (name, shape, o['name'], o['box']))
            elif cross(gbox, ground(o), 1): t3.append('%s %s: %s stands on the pit\'s ground' % (name, shape, o['name']))
        if shape.startswith('tall'):
            phone = 'left' if shape == 'tall_left' else 'right'
            under = laid[3] > PADTOP and ((phone == 'left' and laid[0] < PADX) or (phone == 'right' and laid[2] > c['px'][0] - PADX))
            if under: t4.append('%s %s: under the phone (%s) %s' % (name, shape, phone, laid))
    ok('T3 nothing under it, nothing it covers: in each layout the pit crosses no piece of that picture\'s plan', not t3 and seen == 4, '; '.join(t3[:4]) or 'clear in %d layouts' % seen)
    ok('T4 upright, the pit stands in the corner the drawing\'s phone leaves open', not t4 and seen == 4, '; '.join(t4) or 'phone right (and the plain): the left corner; phone left: the right')
    # T5
    js = open(os.path.join(R, 'slices/bohemia_arena_town.js')).read()
    ok('T5 the screen reads the plan: the pit\'s place is the composition\'s box, arena_town.json keeps no hand-measured place', t5(js, AT),
       'bohemia_arena_town.js reads VAR.comp.boxes.arena' if t5(js, AT) else 'the screen still reads a hand-measured place')
    # T6
    now = {'%s %s' % (n, s): crossings(pr[1]) for n, s, c, pr in rows if pr}
    if freeze:
        json.dump({'_what': 'THE CROSSINGS THE TOWNS\' PLANS HELD WHEN rule 548(c) WAS GATED (ARENA THREE 12/6): pairs of pieces whose ground '
                   'boxes cross, by layout. Most are a lamp\'s arm or a palm\'s fronds over a wall (a box cannot tell an overhang from a foot); '
                   'a few are real (named for COOK in records/BOHEMIA_ARENA_THREE_THE_PIT_ON_ITS_GROUND_AND_THE_CROWD_12_6_26.md). A layout '
                   'may lose these, never gain one (gates/the_pit_stands_on_its_own_ground_gate.py T6).', 'layouts': now}, open(FROZEN_P, 'w'), indent=0)
        print('  froze %d crossings in %d layouts' % (sum(len(v) for v in now.values()), len(now)))
    frozen = json.load(open(FROZEN_P))['layouts'] if os.path.exists(FROZEN_P) else {}
    placed, new = [], []
    for k, v in now.items():
        for p in v:
            if any(PLACED.match(x) for x in p.split('|')): placed.append('%s: %s' % (k, p))
        left = list(frozen.get(k, []))
        for p in v:
            if p in left: left.remove(p)
            elif not any(PLACED.match(x) for x in p.split('|')): new.append('%s: %s' % (k, p))
    tot = sum(len(v) for v in now.values()); was = sum(len(v) for v in frozen.values())
    ok('T6 no piece sits on another where a placed place stands (the pit, the yard, the kennel), every town, every layout', not placed, '; '.join(placed[:4]) or '0 in %d layouts' % len(now))
    ok('T6b no layout gains a crossing (the plans\' old ones frozen by name, %d then, %d now: they may only go)' % (was, tot), bool(frozen) and not new and tot <= was, '; '.join(new[:4]) or '%d of %d' % (tot, was))
    # T7 plants
    mob = [r for r in mine if r[1] == 'tall_right']
    if mob and mob[0][3]:
        name, shape, c, (j, outs) = mob[0]; car = [o for o in outs if o['name'] == 'wreck'] or [o for o in outs if not PIT_NAMES.match(o['name'])]
        cb = car[0]['box']; planted = [cb[0] - 20, cb[1] - 60, cb[0] - 20 + PIT['footprint'][2] - PIT['footprint'][0], cb[1] - 60 + PIT['px'][1]]
        caught = any(cross(pit_laid(planted), o['box'], 1) for o in outs if not PIT_NAMES.match(o['name']))
    else: caught = False
    nf = crossings([{'name': 'plant_a', 'box': [10, 10, 60, 60], 'h': 0}, {'name': 'plant_b', 'box': [30, 30, 90, 90], 'h': 0}])
    ok('T7 plants: the pit laid back on a car is caught (T3); a crossing nobody froze is caught (T6b); a hand-measured place is caught (T5)',
       caught and nf == ['plant_a|plant_b'] and not t5('var p = A.places.pictures[VAR.comp.src];', {'town': 'Mob', 'pictures': {'mob.webp': {'at': [1, 2]}}}),
       'car %s, crossing %s' % (caught, nf))
    print('%d FAILED' % len(FAILS) if FAILS else 'ALL PASS')
    sys.exit(1 if FAILS else 0)


if __name__ == '__main__':
    main()
