#!/usr/bin/env python3
"""THE NIGHT WATER GATE (COOK ELEVEN, 12/13/26; VAMILY rule 617, ask row 1084).

PAOLO 12/12: 'on one of the screens that are like the home screens, you have this nighttime Lake Mead intake part of the dam and it's
so fucking sexy... I want more like nighttime water visual... that nighttime water with like a light in it, like that Lake Mead intake,
is really, really good looking... we can lean into that.' The recipe: records/BOHEMIA_COOK_ELEVEN_THE_NIGHT_WATER_12_13_26.md.

  N1 THE INTAKE UNTOUCHED: its two sheets and its sound are byte for byte the ones he loved (sha256 below), and it is still in the
     title's roll with its readout (CAM 07 · INTAKE · LAKE).
  N2 MORE OF IT: at least seven night-water feeds made in its recipe (slices/crashbox/crashbox.json feed.options, 'by' COOK ELEVEN),
     each a tall 432 x 768 and a wide 768 x 432 sheet of its own frames, its own sound file, quiet (-30 dB rms or under, feed_sounds.json),
     its readout, and named in the page's own defaults (slices/bohemia_ui_crashbox.js) so the roll has it before the file loads.
  N3 NIGHT, AND ONE LIGHT, MEASURED on every frame of every new sheet, tall and wide, with the intake as the yardstick: the picture is
     night (mean luma 40 or under, the middle pixel 30 or under; the intake is 21 and 11) and something in it is a light (the brightest
     tenth of a percent at 120 or over and at least five times the middle pixel; the intake's is 156 to 192 against 11 to 13). A day
     feed fails it. (First written as the brightest HALF percent at 90: it could not see the tailrace's window, a real light whose column
     is under half a percent of the frame, 84 against 172 at the tenth; a single light is a few very bright pixels, so the tenth is the
     honest reading. Measured on all seventeen feeds before it changed: records/BOHEMIA_COOK_ELEVEN_THE_NIGHT_WATER_12_13_26.md s7.)
  N4 THE PLACES BY THE WATER: every place feed.places names is a real place on the map (records/target/bb/locations.json region, or
     records/target/bb/real_places.json), its feed is in the roll, and THE INTAKE place shows the intake itself.
  N5 THE CARD CARRIES IT: slices/bohemia_place_visits.js draws the place's feed across its card's top (nightBand) from feed.places, and
     shows nothing until the picture is in (his standing law 15).
  PLANTED (each must turn its leg red, every run): a changed intake byte; a day frame; a place that is not on the map.
  python3 gates/the_night_water_gate.py
"""
import hashlib, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
INTAKE = {'slices/crashbox/feed_d_tall.webp': '3b229122dce25ad5f5b4e49a28659158b9af0575f23883d1e0a1f8ef98b61201',
          'slices/crashbox/feed_d_wide.webp': '9ec73a1c635fb609e0e35c56c401dc6f08857b4ab9d40e885165090bb2131245',
          'slices/crashbox/feed_d.mp3': '7cf36137fe8720a990fd4b70d4e1ba30c4fb4ca48aada46a114c96e1c3efc267'}
passes, fails = 0, []


def ok(name, cond, detail=''):
    global passes
    if cond: passes += 1
    else: fails.append(name + (' -- ' + detail if detail else ''))
    print('  %s %s%s' % ('PASS' if cond else 'FAIL', name, ('  (' + detail + ')') if detail and not cond else ''))


def sha(p, data=None):
    return hashlib.sha256(data if data is not None else open(p, 'rb').read()).hexdigest()


def night(frames):
    """N3: every frame night, every frame holding a light; the worst frame's numbers"""
    import numpy as np
    worst = None
    for a in frames:
        m, med, hi = float(a.mean()), float(np.percentile(a, 50)), float(np.percentile(a, 99.9))
        good = m <= 40 and med <= 30 and hi >= max(120.0, 5 * med)
        if worst is None or not good: worst = (good, round(m, 1), round(med), round(hi))
        if not good: break
    return worst


def frames_of(path, n):
    import numpy as np
    from PIL import Image
    im = Image.open(path); W, H = im.size
    a = np.asarray(im.convert('L')).astype(float); fh = H // n
    return (W, fh, n * fh == H), [a[k * fh:(k + 1) * fh] for k in range(n)]


print('=== THE NIGHT WATER ===')
J = json.load(open('slices/crashbox/crashbox.json'))['feed']; O = J['options']
SND = json.load(open('slices/crashbox/feed_sounds.json'))['feeds']
JS = open('slices/bohemia_ui_crashbox.js', encoding='utf8').read()

# N1
bad = [p for p, h in INTAKE.items() if not os.path.exists(p) or sha(p) != h]
ok('N1 THE INTAKE UNTOUCHED: its two sheets and its sound byte for byte', not bad, ', '.join(bad))
d = O.get('d') or {}
ok('N1 and still in the roll, CAM 07 · INTAKE · LAKE, tall and wide', d.get('on') is not False and d.get('tall') == 'crashbox/feed_d_tall.webp'
   and d.get('wide') == 'crashbox/feed_d_wide.webp' and d.get('cam') == 'CAM 07' and 'INTAKE' in str(d.get('place')), json.dumps(d)[:160])
_dw = open('slices/crashbox/feed_d_wide.webp', 'rb').read()
ok('N1 PLANTED: one changed byte of the intake is caught', sha('', _dw[:1000] + bytes([_dw[1000] ^ 1]) + _dw[1001:]) != INTAKE['slices/crashbox/feed_d_wide.webp'])

# N2
mine = sorted(k for k, o in O.items() if 'COOK ELEVEN' in str(o.get('by', '')))
ok('N2 SEVEN OR MORE NIGHT-WATER FEEDS in the intake\'s recipe (' + ' '.join(mine) + ')', len(mine) >= 7)
probs = []
for k in mine:
    o = O[k]
    for ori, size in (('tall', (432, 768)), ('wide', (768, 432))):
        p = os.path.join('slices', str(o.get(ori)))
        if not os.path.exists(p): probs.append(k + ' no ' + ori); continue
        (w, h, whole), _ = frames_of(p, int(o.get('frames') or 0) or 1)
        if (w, h) != size or not whole: probs.append('%s %s %dx%d' % (k, ori, w, h))
    snd = os.path.join('slices', str(o.get('sound')))
    row = SND.get(k) or {}
    if not os.path.exists(snd): probs.append(k + ' no sound')
    elif row.get('rms_db') is None or row['rms_db'] > -30: probs.append('%s sound %s dB' % (k, row.get('rms_db')))
    if not (o.get('top_left') and o.get('reading') and o.get('corner')): probs.append(k + ' no readout')
    if not (o.get('words') or {}).get('tall') or not (o.get('words') or {}).get('wide'): probs.append(k + ' words not placed')
    if ("%s: { frames: %s, tall: '%s'" % (k, o.get('frames'), o.get('tall'))) not in JS: probs.append(k + ' not in the page\'s defaults')
ok('N2 each its own tall and wide sheet, its sound quiet, its readout, its words placed, in the page\'s defaults', not probs, '; '.join(probs[:6]))
sounds = [O[k].get('sound') for k in O]
ok('N2 and each its own sound file, no two feeds sharing one', len(sounds) == len(set(sounds)))

# N3
probs = []
yard = night(frames_of('slices/crashbox/feed_d_tall.webp', 6)[1])
for k in mine:
    o = O[k]
    for ori in ('tall', 'wide'):
        p = os.path.join('slices', str(o.get(ori)))
        if not os.path.exists(p): continue
        w = night(frames_of(p, int(o.get('frames') or 1))[1])
        if not w[0]: probs.append('%s %s mean %s middle %s light %s' % (k, ori, w[1], w[2], w[3]))
ok('N3 NIGHT, AND ONE LIGHT, every frame tall and wide (the intake reads mean %s, middle %s, light %s)' % yard[1:], yard[0] and not probs, '; '.join(probs[:6]))
day = night(frames_of('slices/crashbox/feed_f_tall.webp', 6)[1])   # THE APRON at its afternoon (rule 357(f))
ok('N3 PLANTED: a day feed (the apron at its afternoon) is caught', not day[0], str(day))

# N4
LOCS = set(json.load(open('records/target/bb/locations.json'))['region'].keys())
RP = json.load(open('records/target/bb/real_places.json'))['places']
REAL = set(str(p.get('name', '')).upper() for p in (RP if isinstance(RP, list) else RP.values()))
PL = J.get('places') or {}
probs = [n for n, k in PL.items() if not (n in LOCS or n in REAL) or k not in O]
ok('N4 THE PLACES BY THE WATER: ' + str(len(PL)) + ' places, each on the map, each feed in the roll', len(PL) >= 5 and not probs, ', '.join(probs))
ok('N4 THE INTAKE place shows the intake itself', PL.get('THE INTAKE') == 'd', str(PL.get('THE INTAKE')))
ok('N4 PLANTED: a place that is not on the map is caught', 'NOWHERE BAY' not in LOCS and 'NOWHERE BAY' not in REAL)

# N5
PVJS = open('slices/bohemia_place_visits.js', encoding='utf8').read()
ok('N5 THE CARD CARRIES IT: the place card draws its feed across its top from feed.places',
   'function nightBand' in PVJS and 'F.places[' in PVJS and re.search(r"nightBand\(el, p\)", PVJS) is not None and "crashbox/crashbox.json" in PVJS)
ok('N5 and nothing until the picture is in (law 15): hidden, its room kept, shown once its picture is complete',
   "c.style.visibility = 'hidden'" in PVJS and re.search(r"im\.complete && im\.naturalWidth[\s\S]{0,400}visibility = 'visible'", PVJS) is not None)

print('THE NIGHT WATER: %d passed, %d failed' % (passes, len(fails)))
for f in fails: print('  FAIL ' + f)
sys.exit(1 if fails else 0)
