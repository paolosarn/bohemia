#!/usr/bin/env python3
"""
HIS PLACE, HEARD THROUGH ITS ONE CAMERA (SOUNDS THREE, 11/28/26; VAMILY rule 496, ask row 720).

PAOLO 11/28 (rule 496(a)): 'one camera angle from that angle from now on... one intimate security camera perspective'.
ASK ROW 720 (HOME BASE 3, 11/22): his place's security footage plays the hum of the 11/3 camera page he said yes to
(crashbox/feed_b.mp3, 'THE NIGHT CAMERA': crickets, a lamp's ballast ticking twice a bar, a far siren, through 'a
security camera's tiny mic', 350 Hz to 5 kHz). Nobody wired it: MEASURED 11/28, his place under the camera played the
town's own desert bed, the same bed as every settlement in the valley, and nothing that stood on his plots made a sound.

WHAT THIS MAKES, every file from a real CC0 recording (the bank in reference/library/sound_bank/esc50_cc0/, through the
stages of tools/bohemia_from_a_recording.py, imported, never copied), and EVERY ONE HEARD THROUGH THE CAMERA'S MIC:
  - THE CAMERA'S BED, DAY and NIGHT: feed b's own recipe made long (25 s, the ballast tick on keys 4 and 9 of every
    120 BPM bar at night, as feed b had it), its siren moved out of the loop into the far pool so a minute never hears
    the same siren six times; by day the lamp is off, the wind and one far dog.
  - EVERY THING HE CAN STAND ON A PLOT ANSWERS: the eight builds (garden, tank, solar, roof, wall, shed, pump, stall),
    the four places (yard, forge, lookout, grinder), the three a boss hands over (cook, open, purify) and a plot still
    being built (a saw and a hammer). The engine plays one now and then on the beat, louder the nearer its plot sits to
    the lens (the camera's real metres, from his place's own manifest), and the one he taps answers up close.
  - THE FAR POOL through the same mic: the town's far horn, helicopter and crow by day, the siren and the helicopter by
    night, the very files the town plays, heard by this mic.
THE MIC (the source, not a filter on the game's output): a security camera's electret capsule in a plastic dome: 300 Hz to
5 kHz like feed b (24 dB an octave each side), the camera's AGC (a 3:1 compressor with a slow release, the pumping every
cheap camera mic has), then the footage's tape (rule 354's PS1 tape: its saturation and head bump, its own band). Mono.

  python3 tools/bohemia_his_place_heard.py            render everything into slices/vote/his_place_heard/, write the manifest
  python3 tools/bohemia_his_place_heard.py --check    re-read the files and check them against the manifest
  python3 tools/bohemia_his_place_heard.py --only kennel,memorial [--out DIR]   render those things alone and add them to the manifest (YOUR PLACE ONE)
"""
import json, os, sys, math, hashlib
import numpy as np
import soundfile as sf
from scipy import signal
from pedalboard import Compressor

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bohemia_from_a_recording as FR   # the bank, the licences and the stages: one place (rule 495(b))

ROOT = FR.ROOT
SR = FR.SR
OUT = os.path.join(ROOT, 'slices', 'vote', 'his_place_heard')
TOWN = os.path.join(ROOT, 'slices', 'vote', 'settlement_heard')
BPM = 120.0
BAR = 4 * 60.0 / BPM            # 2.0 s
LOOP_S = 25.0                   # the engine's Loop overlaps two copies by 1 s: a step of 24 s, twelve whole bars
KBPS = 48                       # a 5 kHz band needs no more


CAPSULE = signal.butter(4, [300.0, 5000.0], btype='bandpass', fs=SR, output='sos')   # the capsule in its dome: 24 dB an octave each side
TAPE_BAND = signal.butter(2, [250.0, 6000.0], btype='bandpass', fs=SR, output='sos')  # the footage's tape, after the camera


def mic(y, agc=True, depth=0.6):
    """The camera's tiny mic, in the order the sound goes through it: the capsule's band (300 Hz to 5 kHz), the camera's AGC,
    then the footage's tape (its saturation and head bump), and the tape's own band so the saturation adds nothing outside it."""
    y = signal.sosfilt(CAPSULE, y.astype(np.float64)).astype(np.float32)
    if agc:
        y = Compressor(threshold_db=-26, ratio=3.0, attack_ms=4, release_ms=260)(y, SR).astype(np.float32)
    y = FR.tape(y, depth)
    y = signal.sosfilt(TAPE_BAND, y.astype(np.float64)).astype(np.float32)
    return y


def rms_db(y):
    return 20 * math.log10(float(np.sqrt((y.astype(np.float64) ** 2).mean())) + 1e-12)


def at_rms(y, db, ceiling=-3.0):
    y = FR.gain_db(y, db - rms_db(y))
    if np.abs(y).max() > 10 ** (ceiling / 20.0):
        y = FR.limit(y, ceiling)
    return y


def L(stem, win='auto', spd=1.0, db=0.0, at=0.0, lo=None, hi=None):
    return dict(stem=stem, win=win, spd=spd, db=db, at=at, lo=lo, hi=hi)


# EVERY THING ON HIS PLOTS (the screen's slot ids: slices/BOHEMIA_SETTLEMENT_SCREEN.html HF_PIECE and homeThingsHere).
# what = the one line on the card; realism first: what that thing really sounds like from a camera across the street.
THINGS = [
  dict(id='garden', title='THE GARDEN: SOMEONE WATERS THE BEDS', what='real steps on gravel, then real water poured out of a can onto the beds',
       layers=[L('4-117627-A-25', (0.0, 1.4), db=-6), L('5-207781-A-17', (0.2, 2.6), at=1.0)]),
  dict(id='tank', title='THE TANK: A DRIP INSIDE IT', what='real water drops, a little slower, ringing inside the steel of the tank',
       layers=[L('3-164594-A-15', 'auto', spd=0.85), L('3-164593-A-15', 'auto', spd=0.8, db=-4, at=1.6)], room='small', wet=0.5),
  dict(id='solar', title='THE PANELS: THEY TICK IN THE HEAT', what='a real clock\'s tick cut into single ticks: the metal frames ticking as the sun warms them and leaves them',
       layers=[L('1-62849-A-38', (0.03, 0.2)), L('1-62849-A-38', (0.24, 0.42), db=-3, at=0.9), L('1-62849-A-38', (0.03, 0.2), spd=0.9, db=-5, at=2.3)]),
  dict(id='roof', title='THE HOUSE: ITS DOOR', what='a real wooden door creaking on its hinge, somebody going in',
       layers=[L('3-94355-A-33', (0.15, 2.2))], room='small', wet=0.2),
  dict(id='wall', title='THE WALL: IT RATTLES IN THE WIND', what='a real drum shell\'s ticks slowed into loose tin on the wall, twice, the wind leaning on it',
       layers=[L('1-103995-A-30', 'auto', spd=0.75, lo=200), L('1-103995-A-30', 'auto', spd=0.7, db=-6, at=0.5, lo=200)]),
  dict(id='shed', title='THE SHED: ITS DOOR SWINGS', what='a real cupboard door\'s long creak, slower: the shed door the wind moves',
       layers=[L('3-103401-C-33', (0.1, 1.9), spd=0.9)]),
  dict(id='pump', title='THE PUMP: THREE STROKES AND THE WATER', what='a real hinge creak quickened into a hand pump\'s lever, three strokes, then real water',
       layers=[L('4-107120-A-33', (0.0, 0.9), spd=1.5), L('4-107120-A-33', (0.0, 0.9), spd=1.5, at=0.8), L('4-107120-A-33', (0.0, 0.9), spd=1.5, db=-1, at=1.6),
               L('5-207781-A-17', (0.0, 2.0), db=-3, at=2.1)]),
  dict(id='stall', title='THE STALL: A CAN SET DOWN', what='a real can set down on the stall\'s board',
       layers=[L('5-252248-A-34', 'auto')]),
  dict(id='yard', title='THE YARD: SOMEONE DRILLS', what='real sneakers on gravel and a man breathing hard',
       layers=[L('4-218304-A-25', (0.0, 3.0)), L('5-238492-A-23', 'auto', db=-8, at=0.6)]),
  dict(id='forge', title='THE FORGE: THE HAMMER, AND THE FIRE UNDER IT', what='a real knock quickened into a hammer on steel, three blows, over a real fire',
       layers=[L('4-181563-A-12', (0.6, 3.2), db=-10), L('5-235644-A-30', 'auto', spd=1.25), L('5-235644-A-30', 'auto', spd=1.25, db=-1, at=0.55),
               L('5-235644-A-30', 'auto', spd=1.25, db=-2, at=1.1)]),
  dict(id='lookout', title='THE LOOKOUT: IT CREAKS UP HIGH', what='the real cupboard creak slowed into timbers up high, in a real winter wind',
       layers=[L('3-103401-C-33', (2.0, 3.6), spd=0.7), L('3-117504-A-16', (0.5, 3.5), db=-10)]),
  dict(id='grinder', title='THE GRINDER', what='a real motor slowed to half, and something wet going through it',
       layers=[L('5-231551-A-36', (0.3, 2.3), spd=0.55, lo=90, hi=2400), L('2-122763-A-29', (0.0, 1.8), spd=0.8, db=-6, at=1.0)]),
  dict(id='cook', title='THE KITCHEN: A FIRE UNDER A POT', what='a real fire and a real wood knock, lower: the lid on the pot',
       layers=[L('4-182369-A-12', (0.5, 3.0), db=-2), L('1-103999-A-30', 'auto', spd=0.85, db=-6, at=1.4)]),
  dict(id='open', title='THE MAIN: WATER IN THE PIPE', what='a real knock slowed into a pipe banging, then real water running through it',
       layers=[L('2-133889-A-30', 'auto', spd=0.7, db=-4), L('5-207781-A-17', (0.0, 2.4), hi=1500, at=0.3)]),
  dict(id='purify', title='THE PURIFIER HUMS', what='a real spin cycle slowed into the purifier\'s pump, and the clean water dropping',
       layers=[L('5-207811-A-35', (0.5, 3.0), spd=0.7, hi=2000), L('3-164593-A-15', 'auto', db=-6, at=1.8)]),
  dict(id='field', title='THE FIELD: A HOE IN THE ROWS', what='a real boot on gravel slowed into a hoe chopping dry ground, twice, and the wind in the stalks (THE SOIL\'s rows, BOSSES 11/29)',
       layers=[L('4-117627-A-25', (0.2, 0.6), spd=0.7, lo=120), L('4-117627-A-25', (1.0, 1.4), spd=0.68, db=-1, at=0.9, lo=120),
               L('3-117504-A-16', (2.0, 4.6), db=-12, hi=3500)]),
  dict(id='seedstore', title='THE SEED STORE: A DRAWER OF SEED', what='a real wood creak slowed into a long drawer pulled out, real ticks run fast into seed poured into a jar, and the drawer knocked shut (THE SEED\'s store, BOSSES TWO 12/4)',
       layers=[L('3-94355-A-33', 'auto', spd=0.8, db=-3, lo=150), L('1-62849-A-38', 'auto', spd=1.8, db=-8, at=0.9, lo=1500), L('1-103995-A-30', 'auto', spd=0.9, db=-4, at=2.0)]),
  dict(id='vat', title='THE VAT: A TANK THAT HUMS AND BUBBLES', what='a real spin cycle slowed to half into the fermenter\'s stirrer, real drops quickened into air bubbling up through the culture, and a real can opened: a tin off the line (THE VAT\'s tank, BOSSES THREE 12/5)',
       layers=[L('5-207811-A-35', (0.5, 3.4), spd=0.5, lo=80, hi=1800), L('3-164594-A-15', 'auto', spd=1.4, db=-7, at=0.6, lo=400), L('5-252248-A-34', 'auto', spd=0.9, db=-5, at=2.2)]),
  dict(id='coldroom', title='THE COLD ROOM: A COMPRESSOR AND A HEAVY DOOR', what='a real spin cycle slowed far down into a compressor\'s hum, a real wooden door knocked slow into a freezer door\'s heavy seal, and the hum again (THE COLD\'s room, BOSSES FOUR 12/6)',
       layers=[L('5-207811-A-35', (0.5, 3.6), spd=0.35, lo=60, hi=900), L('1-103999-A-30', 'auto', spd=0.6, db=-3, at=1.4, lo=90, hi=2200)]),
  # YOUR PLACE ONE 12/13 (VAMILY rule 645(f), HIS PLACE HEARD D1: HOME BASE THIRTEEN's kennel and wall of names stood silent): every thing answers
  dict(id='kennel', title='THE KENNEL: A DOG IN THE RUN', what='a real dog barking twice in the run, and a real drum shell\'s ticks quickened into his chain on the fence',
       layers=[L('2-117271-A-0', (0.9, 1.6), db=-2), L('1-103995-A-30', 'auto', spd=1.4, db=-12, at=0.5, lo=400), L('2-117271-A-0', (0.9, 1.6), spd=0.96, db=-5, at=1.3)]),
  dict(id='memorial', title='THE WALL OF NAMES: THE WIND ALONG IT, A BATTERY SET DOWN', what='a real winter wind along the painted wall, and a real can set down small under a name: a dead battery left for one of them',
       layers=[L('3-117504-A-16', (0.5, 3.4), db=-4, hi=3000), L('5-252248-A-34', 'auto', spd=1.25, db=-6, at=2.2)]),
  dict(id='building', title='A PLOT BEING BUILT: A SAW AND A HAMMER', what='a real saw and real wood knocks: what he paid for going up',
       layers=[L('3-96606-A-49', (0.0, 2.4), db=-5), L('1-103999-A-30', 'auto', at=0.4), L('1-103999-A-30', 'auto', db=-2, at=1.5)]),
]

THING_RMS = -27.0      # every thing at one loudness; the engine sets the distance (rms, not peak: a tick and a spin cycle read as one level)

BEDS = [
  dict(id='cam_day', title='THE CAMERA, BY DAY', what='the desert wind across his lot and one dog a long way off, through the camera\'s mic; the lamp is off, so no ballast',
       layers=[dict(stem='5-179496-A-16', mode='loop', db=0.0, seed=3), dict(stem='2-117271-A-0', mode='once', win=(0.9, 1.6), at=14.0, db=-22.0, hi=900)]),
  dict(id='cam_night', title='THE CAMERA, BY NIGHT', what='feed b\'s own night: a thin wind, one far cricket (at the town bed\'s own -18, his 10/17 note: not a chorus) and the lamp\'s ballast ticking twice a bar on the beat, the siren gone to the far pool',
       layers=[dict(stem='3-117504-A-16', mode='loop', db=0.0, seed=11), dict(stem='4-202749-A-13', mode='loop', db=-18.0, seed=13, hi=6000)],
       ballast=dict(stem='2-152895-A-31', spd=0.5, keys=(4, 9), db=-8.0)),
]
FAR = ['far_horn', 'far_helicopter', 'far_crow', 'far_siren']


def render_thing(spec):
    total = 0; parts = []
    for Lr in spec['layers']:
        y, w = FR.render_layer(Lr); parts.append((y, Lr['at'], w)); total = max(total, int(Lr['at'] * SR) + len(y))
    out = np.zeros(total + int(0.3 * SR), dtype=np.float32)
    for y, at, _ in parts: FR.place(out, y, at)
    y = FR.room(out, spec.get('room'), spec.get('wet', 0.0))
    y = mic(y)
    y = at_rms(y, THING_RMS)
    y = FR.window(y, 0, len(y) / SR, fi=0.01, fo=0.06)
    return y, [p[2] for p in parts]


def render_bed(spec):
    n = int(LOOP_S * SR); out = np.zeros(n, dtype=np.float32)
    for Lr in spec['layers']:
        x = FR.load(Lr['stem'])
        if Lr['mode'] == 'loop':
            y = FR.loop_to(FR.norm_peak(x, -6.0), LOOP_S + 1.0, seed=Lr.get('seed', 1))[:n]
        else:
            a, b = Lr['win']; y = FR.norm_peak(FR.window(x, a, b), -6.0)
        if Lr.get('hi'): y = FR.lp(y, Lr['hi'])
        FR.place(out, y, Lr.get('at', 0.0), Lr['db'])
    ticks = []
    B = spec.get('ballast')
    if B:
        clk = FR.load(B['stem']); on = int(np.argmax(np.abs(clk) > 0.2 * np.abs(clk).max()))
        clk = FR.speed(clk[max(0, on - 200):on + int(0.25 * SR)], B['spd']); clk = FR.norm_peak(clk, -6.0)
        bar = 0
        while bar * BAR < LOOP_S:
            for key in B['keys']:
                t = bar * BAR + key / 6.0 * (BAR / 2.0)   # twelve keys a bar; keys 4 and 9 as feed b had them
                if t < LOOP_S: FR.place(out, clk, t, B['db']); ticks.append(round(t, 4))
            bar += 1
    y = mic(out, agc=True, depth=0.5)[:n]
    return y, ticks


def write(path, y):
    pk = FR.write_mp3(path, y, KBPS, ceiling_db=-3.0)
    back, _ = sf.read(path, dtype='float32')
    return dict(file=os.path.relpath(path, ROOT), bytes=os.path.getsize(path), md5=hashlib.md5(open(path, 'rb').read()).hexdigest(),
                peak_db=round(pk, 2), rms_db=round(rms_db(back), 2), seconds=round(len(back) / SR, 3))


def main():
    os.makedirs(OUT, exist_ok=True)
    stems = sorted({Lr['stem'] for s in THINGS for Lr in s['layers']} | {Lr['stem'] for s in BEDS for Lr in s['layers']} | {s['ballast']['stem'] for s in BEDS if s.get('ballast')})
    src = FR.freeze_sources(stems)
    town_bed = {}
    for b in ('bed_day', 'bed_night'):
        y, _ = sf.read(os.path.join(TOWN, b + '.mp3'), dtype='float32'); town_bed[b] = round(rms_db(y), 2)
    man = dict(_readme=__doc__.strip().split('\n\n')[0], made='11/28/26', lane='SOUNDS THREE', rule=[496, 720], draft=True,
               mic=dict(band_hz=[300, 5000], order=4, tape_band_hz=[250, 6000], tape_depth=0.6, agc=dict(threshold_db=-26, ratio=3.0, attack_ms=4, release_ms=260), mono=True),
               bpm=BPM, loop_seconds=LOOP_S, loop_step_seconds=LOOP_S - 1.0, kbps=KBPS, thing_rms_db=THING_RMS, beds={}, things={}, far={}, sources={})
    for spec in BEDS:
        y, ticks = render_bed(spec)
        # THE SAME FELT LEVEL AS THE TOWN'S BED on the same bus (his AMBIENCE slider holds): rms matched to the town bed of that hour
        want = town_bed['bed_night' if spec['id'] == 'cam_night' else 'bed_day']
        y = at_rms(y, want)
        e = write(os.path.join(OUT, spec['id'] + '.mp3'), y)
        e.update(title=spec['title'], what=spec['what'], rms_asked_db=want, ballast_ticks_s=ticks,
                 layers=[dict(stem=Lr['stem'], mode=Lr['mode'], db=Lr['db']) for Lr in spec['layers']] + ([dict(stem=spec['ballast']['stem'], mode='ballast', db=spec['ballast']['db'], keys=list(spec['ballast']['keys']))] if spec.get('ballast') else []))
        man['beds'][spec['id']] = e
    for spec in THINGS:
        y, wins = render_thing(spec)
        e = write(os.path.join(OUT, spec['id'] + '.mp3'), y)
        e.update(title=spec['title'], what=spec['what'], room=spec.get('room'), wet=spec.get('wet', 0.0),
                 layers=[dict(stem=Lr['stem'], win=list(w), speed=Lr['spd'], db=Lr['db'], at=Lr['at']) for Lr, w in zip(spec['layers'], wins)])
        man['things'][spec['id']] = e
    for f in FAR:
        y, sr = sf.read(os.path.join(TOWN, f + '.mp3'), dtype='float32')
        if y.ndim > 1: y = y.mean(axis=1)
        y = mic(np.concatenate([y, np.zeros(int(0.2 * SR), dtype=np.float32)]), agc=False)
        y = FR.gain_db(y, -2.0)
        e = write(os.path.join(OUT, 'cam_' + f + '.mp3'), y)
        e.update(heard_from=os.path.relpath(os.path.join(TOWN, f + '.mp3'), ROOT))
        man['far']['cam_' + f] = e
    for s in stems: man['sources'][s] = src[s]
    man['far_sources'] = 'the town\'s own far files, their recordings and licences in ' + os.path.relpath(os.path.join(TOWN, 'manifest.json'), ROOT)
    json.dump(man, open(os.path.join(OUT, 'manifest.json'), 'w'), indent=1)
    tot = sum(e['bytes'] for grp in ('beds', 'things', 'far') for e in man[grp].values())
    print('HIS PLACE HEARD: %d beds, %d things, %d far, %.1f KB' % (len(man['beds']), len(man['things']), len(man['far']), tot / 1024.0))
    for grp in ('beds', 'things', 'far'):
        for k, e in man[grp].items(): print('  %-18s %5.2f s  rms %6.2f  peak %6.2f  %6d B' % (k, e['seconds'], e['rms_db'], e['peak_db'], e['bytes']))


def check():
    man = json.load(open(os.path.join(OUT, 'manifest.json'))); bad = []
    for grp in ('beds', 'things', 'far'):
        for k, e in man[grp].items():
            p = os.path.join(ROOT, e['file'])
            if not os.path.exists(p) or hashlib.md5(open(p, 'rb').read()).hexdigest() != e['md5']: bad.append(k + ': not the file measured')
    for s, d in man['sources'].items():
        if d.get('licence') != 'CC0': bad.append(s + ' is not CC0')
    print('CHECK: %d bad' % len(bad)); [print('  ' + b) for b in bad]
    sys.exit(1 if bad else 0)


def only(ids, out_dir):
    """YOUR PLACE ONE 12/13: render the named things alone (the rest of the bank's files stay byte for byte) and write their manifest rows."""
    man_p = os.path.join(OUT, 'manifest.json'); man = json.load(open(man_p))
    specs = [s for s in THINGS if s['id'] in ids]
    stems = sorted({Lr['stem'] for s in specs for Lr in s['layers']}); src = FR.freeze_sources(stems)
    os.makedirs(out_dir, exist_ok=True)
    for spec in specs:
        y, wins = render_thing(spec)
        e = write(os.path.join(out_dir, spec['id'] + '.mp3'), y)
        e['file'] = os.path.relpath(os.path.join(OUT, spec['id'] + '.mp3'), ROOT)
        e.update(title=spec['title'], what=spec['what'], room=spec.get('room'), wet=spec.get('wet', 0.0),
                 layers=[dict(stem=Lr['stem'], win=list(w), speed=Lr['spd'], db=Lr['db'], at=Lr['at']) for Lr, w in zip(spec['layers'], wins)])
        man['things'][spec['id']] = e
        print('  %-10s %5.2f s  rms %6.2f  peak %6.2f  %6d B' % (spec['id'], e['seconds'], e['rms_db'], e['peak_db'], e['bytes']))
    for s in stems: man['sources'][s] = src[s]
    json.dump(man, open(os.path.join(out_dir, 'manifest.json'), 'w'), indent=1)


if __name__ == '__main__':
    if '--only' in sys.argv:
        o = sys.argv[sys.argv.index('--only') + 1].split(',')
        only(o, sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else OUT)
    else:
        check() if '--check' in sys.argv else main()
