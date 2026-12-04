#!/usr/bin/env python3
"""
THE RAIN, THE RAFT AND THE LAKE BOAT, HEARD (SOUNDS FOUR, 12/4/26; VAMILY rule 501, SOUNDS THREE's NEXT).

PAOLO 11/30 (rule 501): 'Vegas has a huge wash and sewer system... if it's raining in the city, maybe that allows people to fast
travel between the settlements, and it's this creepy sewage boat thing, hop on some makeshift ass economic apocalypse raft... A
little more rain in our Bohemia than regular... we could play with Lake Mead a little bit'. WORLD 18 built it
(slices/bohemia_rain_raft.js): the rain, the washes running for three hours after it, the raft down the open wash and under the
street through the storm trunks, the pontoon across the lake. MEASURED 12/4 BEFORE THIS: all of it was silent. The map played its
desert wind in a storm, the raft rode a flood in silence, the boat crossed Lake Mead in silence.

WHAT THIS MAKES, every file from a real CC0 recording (the bank in reference/library/sound_bank/esc50_cc0/, the stages of
tools/bohemia_from_a_recording.py, imported, never copied: rule 495(b)), through the game's worn tape (rule 108b's chain):
  - THE RAIN on the valley: rain on a plastic roof (the shanties), a steady rain, near drops. A loop of eight bars.
  - THE WASHES RUNNING, FAR: a real rush slowed into a big concrete channel, heard across the city, the low end only. While the
    washes run (the rain and three hours after it) it is the sound that tells him the raft is there.
  - FAR THUNDER, three strikes, the valley's monsoon (real: the summer storms come with lightning).
  - THE RAFT IN THE OPEN WASH: the flood under him, close; the barrels knocking the channel wall on the beat, its timbers
    creaking once every two bars.
  - THE RAFT UNDER THE STREET: the same flood in a concrete box culvert (a modelled tunnel, ten feet by eight, 2.4 s of tail),
    the knocks coming back off the dark, water dripping from the roof on the beat.
  - THE BOAT ON THE LAKE: WORLD's boat is 'a pontoon under a bedsheet sail or two oars' (records/target/BOHEMIA_RAIN_RAFT.json),
    not a motor, so it is heard as one: the oars dip on the bar's first beat and creak in their locks, the lake laps the
    pontoon's drums, the wind in the sheet. Thirty strokes a minute, a real rowing rate, on the 120 beat.
  - FOUR MOMENTS: the raft pushed off, the raft hitting its landing, the pontoon pushed off the dock, the pontoon bumping in.
ANALOG HORROR AT THE SOURCE (laws/BOHEMIA_LAW_ANALOG_HORROR_FOR_EVERY_PIXEL_AND_EVERY_SOUND_9_20_26.md): no filter on the
game's output. The subjects are the horror: a flood under a dead city in the dark, the raft's own knocks coming back from a
tunnel nobody can see the end of, water dripping where people used to sleep, thunder the tape cannot hold.
REALISM FIRST: the valley's washes are real (the Las Vegas Wash, the Flamingo Wash; the Clark County flood district's 600 miles
of channels and tunnels), they run only in and after rain, and flash floods there kill people; the tunnels under the Strip are
real and people really lived in them.
ON THE BEAT (rule 7): every loop is eight whole bars at 120 BPM (a 17 s file, the engine overlaps two copies by one second, a
step of 16 s), every knock, drip, oar and creak sits on a beat of that grid, and the engine starts each loop and each moment
on the shell's beat (window.__beatNext).

  python3 tools/bohemia_water_heard.py            render everything into slices/vote/water_heard/, write the manifest
  python3 tools/bohemia_water_heard.py --check    re-read the files and check them against the manifest and the beat
"""
import json, os, sys, math, hashlib
import numpy as np
import soundfile as sf
from scipy import signal

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bohemia_from_a_recording as FR   # the bank, the licences, the stages and the rooms: one place (rule 495(b))

ROOT = FR.ROOT
SR = FR.SR
OUT = os.path.join(ROOT, 'slices', 'vote', 'water_heard')
TOWN = os.path.join(ROOT, 'slices', 'vote', 'settlement_heard')
BPM = 120.0
BEAT = 60.0 / BPM               # 0.5 s
BAR = 4 * BEAT                  # 2.0 s
STEP_S = 16.0                   # eight bars: the engine's step
LOOP_S = STEP_S + 1.0           # the file: one more second, the overlap the engine crossfades
KBPS = 48                       # the tape stops at 9 kHz; 48 kbps mono holds it (measured: the codec's own band is 11 kHz at this rate)


def rms_db(y):
    return 20 * math.log10(float(np.sqrt((y.astype(np.float64) ** 2).mean())) + 1e-12)


def at_rms(y, db, ceiling=-2.0):
    y = FR.gain_db(y, db - rms_db(y))
    if np.abs(y).max() > 10 ** (ceiling / 20.0):
        y = FR.limit(y, ceiling)
    return y


def at_rms_or_under(y, db, ceiling=-1.5):
    """A loop with blows in it: the rms asked, or less if that would push a blow past the ceiling. Never a limiter: a limiter
    flattens exactly the knocks the loop exists to carry (measured 12/4: raft_open's planks fell from 6 dB out to 2)."""
    g = min(db - rms_db(y), ceiling - 20 * math.log10(float(np.abs(y).max()) + 1e-12))
    return FR.gain_db(y, g)


def chain(y, hi=9000.0, lo=120.0, depth=1.0):
    """The game's worn tape (rule 108b's chain, FR's stages): high-pass, the tape, low-pass."""
    y = FR.hp(y, lo) if lo else y
    y = FR.tape(y, depth)
    return FR.lp(y, hi)


def layer_loop(stem, seconds, seed, spd=1.0, win=None, hi=None, lo=None):
    """A five-second field recording made long the bank's way (FR.loop_to: segments crossfaded, every other one reversed)."""
    x = FR.load(stem)
    if win: x = FR.window(x, win[0], win[1], fi=0.05, fo=0.05)
    x = FR.speed(x, spd)
    if lo: x = FR.hp(x, lo)
    if hi: x = FR.lp(x, hi)
    return FR.loop_to(FR.norm_peak(x, -6.0), seconds + 1.0, seed=seed)[:int(seconds * SR)]


def hit(stem, win='auto', spd=1.0, hi=None, lo=None):
    """One cut of a recording (FR.render_layer: its window, its speed, peak at -3 dB)."""
    y, w = FR.render_layer(dict(stem=stem, win=win, spd=spd, db=0.0, at=0.0, lo=lo, hi=hi))
    return y, w


def on_attack(y, lead=0.01, band=None):
    """ON THE BEAT MEANS THE BLOW IS ON THE BEAT: a recording's loudest blow is often not its first sound (the big knock clip's
    blow lands 0.3 s in). Trim the cut so its main attack (the first 5 ms within 6 dB of its loudest) sits `lead` after the
    start, a 2 ms fade in front of it. With a band, the attack is the one heard in that band (the big knock clip opens on a
    bright click and its hollow blow comes 0.3 s later: the blow is the knock)."""
    w = int(0.005 * SR); z = y if band is None else signal.sosfilt(signal.butter(4, list(band), 'bandpass', fs=SR, output='sos'), y.astype(np.float64))
    n = len(z) // w
    e = 20 * np.log10(np.sqrt((z[:n * w].reshape(n, w).astype(np.float64) ** 2).mean(1)) + 1e-12)
    i = int(np.argmax(e > e.max() - 6.0)); a = max(0, i * w - int(lead * SR))
    return FR.window(y, a / SR, len(y) / SR, fi=0.002, fo=0.04)


def on_grid(rng, beats, every=None, keep=None, avoid_head=2, avoid_tail=0):
    """Beats of the 8-bar loop (0..31) to place a thing on: `every` beats apart, or `keep` beats chosen by a seeded hand.
    The first `avoid_head` beats are left clear (the engine fades the head in over its first second)."""
    pool = list(range(avoid_head, 32 - avoid_tail))
    if every: return [b for b in pool if b % every == 0]
    return sorted(rng.choice(pool, size=keep, replace=False).tolist())


def loop_ready(y):
    """The file the engine overlaps: LOOP_S long, its last second the same sound running on (the engine fades it out while the
    next copy fades in). A beat thing is never placed in the first second or after the sixteenth, so the overlap holds no doubled or swallowed knock."""
    n = int(LOOP_S * SR)
    if len(y) < n: y = np.concatenate([y, np.zeros(n - len(y), dtype=np.float32)])
    return y[:n].astype(np.float32)


ROOMS = os.path.join(ROOT, 'reference', 'library', 'sound_bank', 'rooms')


def frozen_ir(kind):
    """FR's room model, rendered once and kept: its ray tracer draws fresh random rays every run, so the same recipe gave a
    different tunnel each time (measured 12/4: raft_under's peak moved 0.6 dB between two runs of one recipe). The first
    render is frozen into the bank (FLAC, 24-bit) and every later run reads it, so the tool is reproducible."""
    f = os.path.join(ROOMS, kind + '.flac')
    if os.path.exists(f):
        h, sr = sf.read(f, dtype='float32'); return h
    os.makedirs(ROOMS, exist_ok=True)
    h = FR.room_ir(kind)[0]; sf.write(f, h, SR, subtype='PCM_24'); return sf.read(f, dtype='float32')[0]


def circular_room(y, kind, wet):
    """The room on a LOOP: convolve three periods and keep the middle one, so the tail of the end rings into the head (a
    culvert's 2.4 s tail never stops at the seam). The room model is FR's, one place, frozen once (frozen_ir)."""
    h = frozen_ir(kind)
    n = len(y); tiled = np.concatenate([y, y, y])
    w = signal.fftconvolve(tiled, h)[n:2 * n].astype(np.float32)
    w = w / (np.abs(w).max() + 1e-9) * (np.abs(y).max() + 1e-9)
    return ((1 - wet) * y + wet * w).astype(np.float32)


# ------------------------------------------------------------------------------------------------------------------------
# THE RECIPES (stems: ESC-50 file stems, CC0 at the source, frozen into tools/bohemia_from_a_recording_sources.json)
# ------------------------------------------------------------------------------------------------------------------------
RAIN = ['2-82367-A-10', '1-26222-A-10', '3-157487-A-10']          # a plastic roof, a steady rain, near drops
WASH = ['1-51170-A-18', '4-182613-A-11']                           # a real rush (a flush) slowed big, a shore's wash slowed
RUSH = ['1-51170-A-18', '3-112356-A-18', '4-182613-B-11']          # the flood close: two rushes slowed into a channel, the wash
KNOCK, KNOCK_BIG, CREAK, CREAK2 = '1-103999-A-30', '2-133889-A-30', '3-103401-C-33', '4-107120-A-33'
DRIP, DRIP_LOT = '3-166326-A-15', '5-262641-A-15'                  # drips echoing; drops in an underground car park
SPLASH, SPLASH2, SPLASH3 = '3-164592-A-15', '3-164594-A-15', '3-164593-A-15'
LAKE = '5-208810-A-11'                                             # waves, slowed and dulled into a lake's chop on drums
WIND = '3-117504-A-16'                                             # the wind in the sheet
THUNDER = [('4-161519-A-19', (2.6, 5.0)), ('3-144891-A-19', (0.9, 5.0)), ('4-156993-A-19', (0.1, 5.0))]


def render_rain():
    n = int(LOOP_S * SR)
    out = layer_loop(RAIN[0], LOOP_S, 21) + FR.gain_db(layer_loop(RAIN[1], LOOP_S, 22), -3.0) + FR.gain_db(layer_loop(RAIN[2], LOOP_S, 23, lo=200), -7.0)
    return chain(out[:n], hi=9000.0), dict(layers=[dict(stem=RAIN[0], db=0.0), dict(stem=RAIN[1], db=-3.0), dict(stem=RAIN[2], db=-7.0, lo=200)])


def render_wash_far():
    n = int(LOOP_S * SR)
    a = layer_loop(WASH[0], LOOP_S, 31, spd=0.5, win=(0.4, 4.8), hi=1400)
    b = layer_loop(WASH[1], LOOP_S, 32, spd=0.8, hi=1100)
    out = a + FR.gain_db(b, -4.0)
    return chain(out[:n], hi=2200.0, lo=45.0, depth=0.8), dict(layers=[dict(stem=WASH[0], speed=0.5, hi=1400), dict(stem=WASH[1], speed=0.8, hi=1100, db=-4.0)], far_hi_hz=2200)


def rush_bed(seed0, hi=7000.0):
    n = int(LOOP_S * SR)
    a = layer_loop(RUSH[0], LOOP_S, seed0, spd=0.62, win=(0.4, 4.8))
    b = layer_loop(RUSH[1], LOOP_S, seed0 + 1, spd=0.55, win=(0.7, 5.0))
    c = layer_loop(RUSH[2], LOOP_S, seed0 + 2, spd=1.0)
    return FR.lp((a + FR.gain_db(b, -3.0) + FR.gain_db(c, -5.0))[:n], hi)


def band_db(y, band, peak=False):
    """y's level in a band: the median of its 50 ms windows (the bed), or the loudest one (a hit)."""
    z = signal.sosfilt(signal.butter(4, list(band), 'bandpass', fs=SR, output='sos'), y.astype(np.float64))
    w = int(0.05 * SR); hop = int(0.01 * SR)
    e = np.array([10 * math.log10(float((z[k:k + w] ** 2).mean()) + 1e-20) for k in range(0, max(1, len(z) - w), hop)])
    return float(e.max() if peak else np.median(e))


def place_over(out, bed, y, beats, kind, over_db, rng, jitter_db=2.0):
    """Place a hit on its beats so its loudest 50 ms in its own band stands over_db above the bed's median in that band (minus
    up to jitter_db, a hand that never hits twice the same). Returns the beats and the gain used, for the manifest."""
    band = BANDS[kind]
    g = band_db(bed, band) + over_db - band_db(y, band, peak=True)
    for b in beats: FR.place(out, y, b * BEAT, g - rng.uniform(0.0, jitter_db))
    return list(beats), round(g, 2)


def render_raft(under):
    rng = np.random.default_rng(51 if not under else 52)
    bed = FR.norm_peak(rush_bed(41 if not under else 44, hi=7000.0 if not under else 4200.0), -9.0)
    if under:
        hum = layer_loop(DRIP_LOT, LOOP_S, 47, lo=40, hi=900)             # the car park's low air: a tunnel's own hum
        bed = bed[:len(hum)] + FR.gain_db(hum, -10.0)[:len(bed)]
    out = bed.copy()
    knock, kw = hit(KNOCK_BIG, win=(0.0, 0.6), spd=0.75, hi=3200)     # a barrel's hollow knock against the concrete: ONE blow of the clip
    knock = on_attack(knock, band=BANDS['knock'])
    tick, tw = hit(KNOCK, win=(0.0, 0.11), spd=0.7, hi=3000)          # a smaller one: a plank's end on the wall
    tick = on_attack(tick, band=BANDS['tick'])
    creak, cw = hit(CREAK, win=(0.2, 1.4), spd=0.8, hi=4000)         # the raft's lashed timbers
    creak = on_attack(creak, band=BANDS['creak'])
    kb = on_grid(rng, None, keep=6, avoid_tail=2)
    tb = [b for b in on_grid(rng, None, keep=6, avoid_tail=2) if b not in kb]
    cb = [2, 10, 18, 26]                                             # beat three of every other bar: four seconds apart, across the seam too
    marks, gains = {}, {}
    for kind, y_, bs, over in (('knock', knock, kb, 10.0), ('tick', tick, tb, 9.0), ('creak', creak, [b for b in cb if b not in kb + tb], 10.0)):
        marks[kind], gains[kind] = place_over(out, bed, y_, bs, kind, over, rng)
    layers = [dict(stem=RUSH[0], speed=0.62), dict(stem=RUSH[1], speed=0.55, db=-3.0), dict(stem=RUSH[2], db=-5.0),
              dict(stem=KNOCK_BIG, speed=0.75, win=list(kw), beats=marks['knock'], gain_db=gains['knock']),
              dict(stem=KNOCK, speed=0.7, win=list(tw), beats=marks['tick'], gain_db=gains['tick']),
              dict(stem=CREAK, speed=0.8, win=list(cw), beats=marks['creak'], gain_db=gains['creak'])]
    parts = dict(layers=layers)
    if under:
        drip, dw = hit(DRIP, win=(0.0, 3.5), hi=6000)
        drip1 = on_attack(FR.window(drip, 0.0, 0.45, fi=0.002, fo=0.08))   # one drop off the roof (the clip's first)
        db_ = [b for b in on_grid(rng, None, keep=9, avoid_tail=2) if b not in marks['knock'] + marks['tick'] + marks['creak']]
        marks['drip'], gains['drip'] = place_over(out, bed, drip1, db_, 'drip', 10.0, rng)
        out = circular_room(out, 'culvert', 0.5)
        layers += [dict(stem=DRIP, win=[0.0, 0.45], beats=marks['drip'], gain_db=gains['drip']), dict(stem=DRIP_LOT, db=-10.0, hi=900)]
        parts['room'] = dict(kind='culvert', wet=0.5, circular=True)
    y = chain(FR.norm_peak(out, -12.0), hi=9000.0 if not under else 5200.0, depth=1.0)   # into the tape under its knee: the hits survive it
    return y, parts, marks


def render_boat():
    rng = np.random.default_rng(61)
    n = int(LOOP_S * SR)
    lake = layer_loop(LAKE, LOOP_S, 62, spd=0.85, hi=2600)            # the lake's chop on the pontoon's drums
    wind = layer_loop(WIND, LOOP_S, 63, hi=3000)
    bed = FR.norm_peak(lake + FR.gain_db(wind, -12.0), -8.0)[:n]
    out = bed.copy()
    dip, dw = hit(SPLASH, hi=7000); dip = on_attack(dip)               # the oars catch the water
    pull, pw = hit(SPLASH2, spd=0.85, hi=5000)                         # and come out of it
    lock, lw = hit(CREAK2, win=(0.0, 0.55), spd=1.1, hi=5000)          # the oars loaded in their locks
    release = np.zeros(max(len(pull), len(lock)), dtype=np.float32)
    FR.place(release, lock, 0.0); FR.place(release, pull, 0.0, -3.0); release = on_attack(release)
    strokes = list(range(2, 32, 4))                                    # beat three of every bar: thirty strokes a minute, two seconds apart across the seam too
    marks, gains = {}, {}
    marks['stroke'], gains['stroke'] = place_over(out, bed, dip, strokes, 'stroke', 9.0, rng)
    marks['release'], gains['release'] = place_over(out, bed, release, [b + 1 for b in strokes], 'release', 7.0, rng)   # the drive and the blade out
    y = chain(FR.norm_peak(out, -12.0), hi=8000.0)   # into the tape under its knee: the strokes survive it
    return y, dict(layers=[dict(stem=LAKE, speed=0.85, hi=2600), dict(stem=WIND, db=-12.0, hi=3000),
                           dict(stem=SPLASH, win=list(dw), beats=marks['stroke'], gain_db=gains['stroke']),
                           dict(stem=CREAK2, win=list(lw), speed=1.1, beats=marks['release'], gain_db=gains['release']),
                           dict(stem=SPLASH2, win=list(pw), speed=0.85, beats=marks['release'], gain_db=gains['release'] - 3.0)]), marks


def render_thunder(stem, win):
    x = FR.load(stem)
    y = FR.window(x, win[0], win[1], fi=0.02, fo=0.9)
    y = FR.lp(y, 1800.0)                                               # miles off: the crack is gone, the roll stays
    y = np.concatenate([y, np.zeros(int(0.3 * SR), dtype=np.float32)])
    y = chain(y, hi=2400.0, lo=35.0, depth=1.2)                        # the tape cannot hold it: the saturation blooms on the roll
    return FR.window(y, 0, len(y) / SR, fi=0.01, fo=0.6)


def render_moment(layers, room=None, wet=0.0):
    total = 0; parts = []
    for (stem, win, spd, db, at, hi) in layers:
        y, w = hit(stem, win=win, spd=spd, hi=hi); y = FR.gain_db(y, db)
        parts.append(dict(stem=stem, win=list(w), speed=spd, db=db, at=at)); total = max(total, int(at * SR) + len(y))
    out = np.zeros(total + int(0.4 * SR), dtype=np.float32)
    for (stem, win, spd, db, at, hi), p in zip(layers, parts):
        y, _ = hit(stem, win=win, spd=spd, hi=hi); FR.place(out, FR.gain_db(y, db), at)
    if room: out = FR.room(out, room, wet)
    y = chain(out, hi=8500.0)
    return FR.window(y, 0, len(y) / SR, fi=0.004, fo=0.08), parts


MOMENTS = [
  dict(id='raft_off', title='THE RAFT PUSHES OFF', what='a real timber creak and a real splash: the raft let go into the flood',
       layers=[(CREAK, (0.2, 1.4), 0.8, -3.0, 0.0, 4000), (SPLASH3, 'auto', 0.9, 0.0, 0.25, None), (KNOCK, (0.0, 0.11), 0.72, -4.0, 0.5, 3000)]),
  dict(id='raft_in', title='THE RAFT HITS ITS LANDING', what='a real heavy wood knock slowed into the raft hitting the bank, and the water slapping after',
       layers=[(KNOCK_BIG, (0.0, 0.55), 0.78, 0.0, 0.0, None), (SPLASH2, 'auto', 0.9, -5.0, 0.12, None)]),
  dict(id='boat_off', title='THE PONTOON PUSHES OFF THE DOCK', what='a pole against the dock (a real wood knock), the oars in their locks, the first stroke',
       layers=[(KNOCK, (0.0, 0.11), 0.85, -2.0, 0.0, None), (CREAK2, (0.0, 0.55), 1.1, -6.0, 0.35, 5000), (SPLASH, 'auto', 1.0, 0.0, 0.6, 7000)]),
  dict(id='boat_in', title='THE PONTOON BUMPS THE DOCK', what='the pontoon\'s drums against the pilings (a real big knock, slower), the lake slapping between them',
       layers=[(KNOCK_BIG, (0.0, 0.55), 0.7, 0.0, 0.0, None), (SPLASH3, 'auto', 0.85, -6.0, 0.15, 6000)]),
]


def write(path, y):
    pk = FR.write_mp3(path, y, KBPS, ceiling_db=-2.0)
    back, _ = sf.read(path, dtype='float32')
    return dict(file=os.path.relpath(path, ROOT), bytes=os.path.getsize(path), md5=hashlib.md5(open(path, 'rb').read()).hexdigest(),
                peak_db=round(pk, 2), rms_db=round(rms_db(back), 2), seconds=round(len(back) / SR, 3))


def played(y, copies=3):
    """The loop as the engine plays it (the shell's Loop and MAPDESERT): copies STEP_S apart, each faded in over its first
    second and out over its last, linear ramps, the same as the code."""
    n, xf, step = len(y), int(1.0 * SR), int(STEP_S * SR)
    env = np.ones(n, dtype=np.float32); env[:xf] = np.linspace(0, 1, xf); env[n - xf:] = np.linspace(1, 0, xf)
    out = np.zeros(step * (copies - 1) + n, dtype=np.float32)
    for k in range(copies): out[k * step:k * step + n] += y * env
    return out


def seam_db(y):
    """How the loop's seam sounds: in the stream the engine plays, the bar that holds a seam against the loop's middle bars
    (the median of bars 2 to 7 of the second copy), in dB. A bed whose ends do not meet dips or bumps there; a beat loop
    whose pattern skips a bar at the seam reads quieter there."""
    s = played(y); bar = int(BAR * SR); step = int(STEP_S * SR)
    seam = rms_db(s[step:step + bar])                                   # the second copy's first bar: the old tail under the new head
    body = [rms_db(s[step + k * bar:step + (k + 1) * bar]) for k in range(2, 7)]
    return round(seam - float(np.median(body)), 2)


# HEARD ON THE BEAT: every thing placed on a beat must stand out of the water it sits in, in the band where it lives (a knock
# is low and hollow, a drip and an oar coming out are bright): its loudest 50 ms within 200 ms of its beat, against the median
# of that band over the loop's sixteen seconds. 4 dB is a thing an ear picks out of a steady bed without trying.
BANDS = dict(knock=(150, 1200), tick=(1200, 6000), creak=(600, 4000), drip=(1500, 6000), stroke=(500, 4000), release=(1000, 6000))
STANDS_DB = 4.0


def stands(y, beats, band):
    z = signal.sosfilt(signal.butter(4, list(band), 'bandpass', fs=SR, output='sos'), y.astype(np.float64))
    w = int(0.05 * SR); hop = int(0.01 * SR)
    e = np.array([10 * math.log10(float((z[i:i + w] ** 2).mean()) + 1e-20) for i in range(0, int(STEP_S * SR) - w, hop)])
    med = float(np.median(e))
    return [round(float(e[int(b * BEAT / 0.01):int((b * BEAT + 0.2) / 0.01)].max()) - med, 1) for b in beats]


def main():
    os.makedirs(OUT, exist_ok=True)
    stems = sorted(set(RAIN + WASH + RUSH + [KNOCK, KNOCK_BIG, CREAK, CREAK2, DRIP, DRIP_LOT, SPLASH, SPLASH2, SPLASH3, LAKE, WIND] + [t[0] for t in THUNDER]))
    src = FR.freeze_sources(stems)
    bed, _ = sf.read(os.path.join(TOWN, 'bed_day.mp3'), dtype='float32'); bed_db = round(rms_db(bed), 2)
    man = dict(_readme=__doc__.strip().split('\n\n')[0], made='12/4/26', lane='SOUNDS FOUR', rule=[501], draft=True,
               chain='window > speed > high-pass > tape (shelf, saturation, wow and flutter, 2:1) > low-pass (tools/bohemia_from_a_recording.py)',
               bpm=BPM, loop_seconds=LOOP_S, loop_step_seconds=STEP_S, kbps=KBPS, desert_bed_rms_db=bed_db,
               levels_why='the rain sits 2 dB over the map\'s desert bed on the same bus (it is a storm, it is heard over the wind); the washes far 8 dB under it (a thing across the city); the rides 4 dB over it (he is on the water), or under that where a knock would pass -1.5 dBFS: the loops with blows are never limited',
               loops={}, thunder={}, moments={}, sources={})
    # THE LOOPS
    y, p = render_rain(); y = at_rms(loop_ready(y), bed_db + 2.0)
    e = write(os.path.join(OUT, 'rain.mp3'), y); e.update(title='THE RAIN ON THE VALLEY', what='rain on a plastic roof, a steady rain, near drops: the storm over the shanties', bus='ambience', **p)
    man['loops']['rain'] = e
    y, p = render_wash_far(); y = at_rms(loop_ready(y), bed_db - 8.0)
    e = write(os.path.join(OUT, 'wash_far.mp3'), y); e.update(title='THE WASHES RUN, FAR OFF', what='a real rush slowed into a big concrete channel, across the city, the low end only: the raft is there while this plays', bus='ambience', **p)
    man['loops']['wash_far'] = e
    for k, under in (('raft_open', False), ('raft_under', True)):
        y, p, marks = render_raft(under); y = at_rms_or_under(loop_ready(y), bed_db + 4.0)
        e = write(os.path.join(OUT, k + '.mp3'), y)
        e.update(title='THE RAFT UNDER THE STREET' if under else 'THE RAFT IN THE OPEN WASH',
                 what=('the flood in a concrete box culvert: the barrels\' knocks come back off the dark, water drips from the roof on the beat'
                       if under else 'the flood under him, close: the barrels knock the channel wall on the beat, the timbers creak every other bar'),
                 bus='effects', beats=marks, **p)
        man['loops'][k] = e
    y, p, marks = render_boat(); y = at_rms_or_under(loop_ready(y), bed_db + 3.0)
    e = write(os.path.join(OUT, 'boat.mp3'), y); e.update(title='THE PONTOON ON THE LAKE', what='two oars, thirty strokes a minute on the beat, creaking in their locks; the lake lapping the drums; the wind in the sheet', bus='effects', beats=marks, **p)
    man['loops']['boat'] = e
    for k, e in man['loops'].items():
        back, _ = sf.read(os.path.join(ROOT, e['file']), dtype='float32'); e['seam_db'] = seam_db(back)
        if e.get('beats'): e['stands_db'] = {kind: stands(back, bs, BANDS[kind]) for kind, bs in e['beats'].items()}
    # THE THUNDER
    for i, (stem, win) in enumerate(THUNDER):
        y = at_rms(render_thunder(stem, win), bed_db + 4.0, ceiling=-2.0)
        e = write(os.path.join(OUT, 'thunder_%d.mp3' % (i + 1)), y); e.update(stem=stem, win=list(win), far_hi_hz=1800, bus='ambience')
        man['thunder']['thunder_%d' % (i + 1)] = e
    # THE MOMENTS
    for spec in MOMENTS:
        y, parts = render_moment(spec['layers']); y = at_rms(y, bed_db + 6.0, ceiling=-2.0)
        e = write(os.path.join(OUT, spec['id'] + '.mp3'), y); e.update(title=spec['title'], what=spec['what'], layers=parts, bus='effects')
        man['moments'][spec['id']] = e
    for s in stems: man['sources'][s] = src[s]
    json.dump(man, open(os.path.join(OUT, 'manifest.json'), 'w'), indent=1)
    tot = sum(e['bytes'] for grp in ('loops', 'thunder', 'moments') for e in man[grp].values())
    print('THE WATER HEARD: %d loops, %d thunder, %d moments, %.1f KB (the desert bed %.2f dB rms)' % (len(man['loops']), len(man['thunder']), len(man['moments']), tot / 1024.0, bed_db))
    for grp in ('loops', 'thunder', 'moments'):
        for k, e in man[grp].items(): print('  %-12s %5.2f s  rms %6.2f  peak %6.2f  %6d B  %s %s' % (k, e['seconds'], e['rms_db'], e['peak_db'], e['bytes'], ('seam %+.2f dB' % e['seam_db']) if 'seam_db' in e else '', ' '.join('%s>=%.1f' % (kk, min(v)) for kk, v in (e.get('stands_db') or {}).items())))


def check():
    man = json.load(open(os.path.join(OUT, 'manifest.json'))); bad = []
    for grp in ('loops', 'thunder', 'moments'):
        for k, e in man[grp].items():
            p = os.path.join(ROOT, e['file'])
            if not os.path.exists(p) or hashlib.md5(open(p, 'rb').read()).hexdigest() != e['md5']: bad.append(k + ': not the file measured')
            if e['peak_db'] > -1.0: bad.append(k + ': peak over -1 dBFS')
    for k, e in man['loops'].items():
        if abs(e['seconds'] - LOOP_S) > 0.08: bad.append(k + ': not eight bars and the overlap (%.3f s)' % e['seconds'])
        if abs(e.get('seam_db', 99)) > 3.0: bad.append(k + ': the seam jumps %.2f dB' % e.get('seam_db', 99))
        for kind, beats in (e.get('beats') or {}).items():
            st = (e.get('stands_db') or {}).get(kind) or []
            if len(st) != len(beats) or min(st) < STANDS_DB: bad.append(k + ': a ' + kind + ' drowns in the water (stands ' + str(st) + ' dB, %.0f asked)' % STANDS_DB)
            if any(b < 2 or b > 31 for b in beats): bad.append(k + ': a ' + kind + ' in the overlap the engine crossfades ' + str(beats))   # beats 0, 1 fade in; 32 on is the next copy's
    for s, d in man['sources'].items():
        if d.get('licence') != 'CC0': bad.append(s + ' is not CC0')
    print('CHECK: %d bad' % len(bad)); [print('  ' + b) for b in bad]
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    check() if '--check' in sys.argv else main()
