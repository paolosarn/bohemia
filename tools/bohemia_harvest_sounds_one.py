#!/usr/bin/env python3
"""THE HARVEST IS HEARD (HARVEST SOUNDS ONE, 12/15/26; VAMILY rule 648(f), ask row 1207).

PAOLO 12/15: 'during the harvesting shit i need 2 hear like 2 of the uglist most uncomfortable meat harvesting sounds possible please'.
Research and design first (rule 556): records/BOHEMIA_HARVEST_SOUNDS_ONE_THE_RESEARCH_12_15_26.md.

TWO SOUNDS, RENDERED FROM PHYSICAL MODELS OF THE REAL MATERIAL, never the dead noise recipe (the second votes, 32e: white noise
through a filter is the sound of sand). THERE IS NO NOISE GENERATOR IN THIS FILE. The seeded random numbers only ever place and size
discrete physical EVENTS (when a bubble forms and how big it is, how strong a fibre is, how rough the steel is at one slip); every
sample of audio is a sum of those events ringing through the material's own resonances:
  BUBBLES   (wet: blood, fat, the fluid in a body) van den Doel 2005: a damped sine at the Minnaert frequency (f x d = 6.52 kHz mm),
            damping 0.043 f + 0.0014 f^1.5 per second (raised for a thick liquid), its pitch rising (xi) as it nears the surface.
  FRACTURE  (hide, connective tissue, cartilage, the stiff fibre of a joint: the celery) a fibre-bundle model: fibres with Weibull
            strengths share the load equally; when the load per fibre passes the weakest, it breaks and its load moves on, so
            breaks come in avalanches; each break is an impulse whose size is the fibre's strength, ringing the material's modes.
  FRICTION  (the blade dragged through wet hide, the ligament under the lever: green wood) stick-slip: the blade holds until the
            spring force passes static friction, slips, holds again. The stick time is the force drop over (spring x hand speed),
            so as the load climbs the creak slows and each slip hits harder.
  CAVITY    (the belly wall falling open, the ball leaving its socket) a Helmholtz resonator whose frequency moves with its opening
            and its volume, rung by the pressure let go and the wet film across it rupturing.
  CAVITATION (the joint's pop) one cavity forming in the joint's fluid: one hard, low pop with the bone's stiff ring under it.
  MODES     (the meat, the hide, the bone, the steel) two-pole resonators, each mode its frequency, its ring time and its gain.
Then THE CAMCORDER, at the source (the scene is a camcorder by a lantern): its electret mic an inch from the work (the band, the
proximity's swollen low end, a presence bump), its automatic gain riding the level (leaning in during the quiet, so its own mains
hum swells; slammed by the give), the tape transport's wow and flutter bending every pitch, the tape's soft saturation. No reverb,
no hiss.

THE BEATS (120 BPM, 500 ms): each sound starts on its step's first beat (OPEN on beat 2, QUARTER on beat 6) and THE GIVE lands at
exactly +500 ms, on the next beat; the pause before it is one beat the ear can count.
  harvest_open   the knife's first opening: the point on the hide, the hide resisting (the pause), THE GIVE (the point through, the
                 release), the knife running fibre by fibre, the two fingers in under the skin, the belly wall falling open on the
                 next beat, the drip.
  harvest_joint  a joint parting: the blade into the hip, the scrape on cartilage, the ligament creaking slower and slower (the
                 pause), THE GIVE (the snap, the pop, the limb's weight), the ball sucked out of its socket, the last tendon fibres.

OUT: slices/harvest_heard/open.mp3, joint.mp3 (mono 44.1 kHz, 96 kbps), slices/harvest_heard/manifest.json (each sound's start in
its file, its give, its length, the models and their numbers). The gains that land them in the game's own chain are written into
index.json by tools/bohemia_harvest_sounds_one_level.js.
  python3 tools/bohemia_harvest_sounds_one.py [--wav DIR] [--plant-sand]   (--plant-sand: the dead recipe, for the gate's planted red)
"""
import json
import os
import subprocess
import sys
import tempfile

import numpy as np
from scipy.signal import lfilter, butter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'slices', 'harvest_heard')
SR = 44100
BEAT = 0.5           # 120 BPM
LEAD = 0.040         # s of quiet before the sound's own 0 in the file (an mp3's encoder delay never eats the press)
GIVE = BEAT          # the give, one beat after the start


# ------------------------------------------------------------------------------------------------------------------------------
# THE MATERIAL
# ------------------------------------------------------------------------------------------------------------------------------
def bubble(out, t0, d_mm, amp, visc=1.0, xi=0.1):
    """One bubble (van den Doel 2005): Minnaert f0 = 6.52 kHz / d(mm); damping 0.043 f + 0.0014 f^1.5 (x visc for a thick
    liquid); the pitch rising f(t) = f0 (1 + xi * damping * t)."""
    f0 = 6520.0 / d_mm
    damp = (0.043 * f0 + 0.0014 * f0 ** 1.5) * visc
    dur = min(7.0 / damp, 0.4)
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = f0 * (1.0 + xi * damp * t)
    ph = 2 * np.pi * np.cumsum(f) / SR
    s = amp * np.sin(ph) * np.exp(-damp * t) * (1 - np.exp(-t / 0.00015))
    i0 = int(round(t0 * SR))
    if i0 < 0 or i0 >= len(out):
        return
    m = min(n, len(out) - i0)
    out[i0:i0 + m] += s[:m]


def pulse(out, t0, amp, tc):
    """A contact force: a half-sine of the contact's own length (a soft hit is long and dark, a stiff one short and bright)."""
    n = max(2, int(round(tc * SR)))
    i0 = int(round(t0 * SR))
    if i0 < 0 or i0 >= len(out):
        return
    w = np.sin(np.pi * (np.arange(n) + 0.5) / n)
    w /= w.sum()                 # amp is the impulse (force x time): the same blow delivered slower rings the high modes less
    m = min(n, len(out) - i0)
    out[i0:i0 + m] += amp * w[:m]


def modes(exc, table):
    """The material's body: two-pole resonators, (f Hz, ring time to -60 dB s, gain); impulse response g r^n sin(w (n+1))."""
    y = np.zeros_like(exc)
    for f, t60, g in table:
        r = np.exp(-6.9078 / (t60 * SR))
        w = 2 * np.pi * f / SR
        y += lfilter([g * np.sin(w)], [1.0, -2 * r * np.cos(w), r * r], exc)
    return y


def fibres(rng, n, load_t, load_f, k=2.2, gen_dt=0.00018):
    """A fibre bundle under a rising load (global load sharing): returns [(time s, strength)] of every break, avalanches spread
    a generation apart. load_t / load_f: the load's schedule (relative, 0..1 of the bundle's mean strength x n)."""
    thr = np.sort(rng.weibull(k, n))
    alive0 = 0               # thr[:alive0] are broken
    ev = []
    tt = np.linspace(load_t[0], load_t[-1], max(2, int((load_t[-1] - load_t[0]) * 4000)))
    ff = np.interp(tt, load_t, load_f) * n * np.mean(thr)
    for t, F in zip(tt, ff):
        g = 0
        while alive0 < n and F / (n - alive0) > thr[alive0]:
            ev.append((t + g * gen_dt, float(thr[alive0])))
            alive0 += 1
            g += 1
        if alive0 >= n:
            break
    return ev


def stick_slip(rng, t0, t1, load_of, k_hand=1.0, v_hand=1.0, rough=0.18, t_min=0.004):
    """Stick-slip friction: the stick time is the force drop 2(mu_s - mu_k) N over (k x v); N (the load) from load_of(t). Returns
    [(time, force drop)] of every slip; rough: the surface's roughness, the static friction at each slip varying this much."""
    ev = []
    t = t0
    while t < t1:
        N = max(1e-3, load_of(t))
        drop = 2 * 0.35 * N * (1 + rough * (rng.random() * 2 - 1))
        ev.append((t, drop))
        t += max(t_min, drop / (k_hand * v_hand))
    return ev


def helmholtz(n_out, t0, f_of, t60, exc):
    """A cavity whose resonance moves (the opening and the volume): a two-pole resonator with its frequency set every sample,
    rung by exc (the pressure let go, the wet film rupturing)."""
    y = np.zeros(n_out)
    i0 = int(round(t0 * SR))
    r = np.exp(-6.9078 / (t60 * SR))
    y1 = y2 = 0.0
    for i in range(i0, n_out):
        tt = (i - i0) / SR
        w = 2 * np.pi * f_of(tt) / SR
        x = exc[i]
        y0 = np.sin(w) * x + 2 * r * np.cos(w) * y1 - r * r * y2
        y[i] = y0
        y2, y1 = y1, y0
        if tt > t60 * 1.6 and abs(y0) < 1e-7 and not np.any(exc[i:i + 400]):
            break
    return y


# the materials' bodies (f, ring s, gain): meat is soft, low and damped; hide a little tighter; bone stiff and bright; the
# blade's steel rings long in the air and short in the meat; green fibre (the celery, the ligament) between hide and bone
MEAT = [(92, 0.09, 1.0), (168, 0.07, 0.8), (290, 0.05, 0.55), (455, 0.04, 0.35), (720, 0.03, 0.2), (1150, 0.022, 0.1)]
HIDE = [(140, 0.06, 0.6), (310, 0.05, 0.8), (520, 0.04, 0.7), (880, 0.03, 0.45), (1460, 0.022, 0.25), (2300, 0.015, 0.12)]
STEEL_IN_MEAT = [(2870, 0.03, 0.22), (5310, 0.02, 0.12), (8050, 0.012, 0.06)]
BONE = [(1840, 0.05, 0.5), (3120, 0.04, 0.4), (4640, 0.03, 0.25), (6900, 0.02, 0.12)]
GREEN = [(310, 0.05, 0.5), (720, 0.045, 0.7), (1280, 0.04, 0.6), (2110, 0.03, 0.4), (3350, 0.022, 0.25), (4900, 0.015, 0.12)]
BONE_IN_MEAT = [(f, 0.016, g) for f, _t, g in BONE]
STALK = [(1310, 0.035, 0.6), (2080, 0.03, 0.7), (3270, 0.025, 0.55), (4790, 0.02, 0.35), (6480, 0.015, 0.2)]


# ------------------------------------------------------------------------------------------------------------------------------
# THE CAMCORDER (at the source)
# ------------------------------------------------------------------------------------------------------------------------------
def biquad_shelf_low(f0, gain_db, q=0.7):
    A = 10 ** (gain_db / 40)
    w = 2 * np.pi * f0 / SR
    al = np.sin(w) / (2 * q)
    c = np.cos(w)
    b = [A * ((A + 1) - (A - 1) * c + 2 * np.sqrt(A) * al), 2 * A * ((A - 1) - (A + 1) * c), A * ((A + 1) - (A - 1) * c - 2 * np.sqrt(A) * al)]
    a = [(A + 1) + (A - 1) * c + 2 * np.sqrt(A) * al, -2 * ((A - 1) + (A + 1) * c), (A + 1) + (A - 1) * c - 2 * np.sqrt(A) * al]
    return np.array(b) / a[0], np.array(a) / a[0]


def biquad_bell(f0, gain_db, q):
    A = 10 ** (gain_db / 40)
    w = 2 * np.pi * f0 / SR
    al = np.sin(w) / (2 * q)
    c = np.cos(w)
    b = [1 + al * A, -2 * c, 1 - al * A]
    a = [1 + al / A, -2 * c, 1 - al / A]
    return np.array(b) / a[0], np.array(a) / a[0]


def camcorder(x, hum_db=-50.0, seed_phase=0.0):
    x = x / (np.max(np.abs(x)) + 1e-12)          # the loudest moment of the work at the mic's full scale
    n = len(x)
    t = np.arange(n) / SR
    # the room the camcorder is in: its own mains, 60 Hz and its harmonics (THE ROOM he kept), steady under everything
    hum = sum(a * np.sin(2 * np.pi * f * t + seed_phase * f) for f, a in ((60, 1.0), (120, 0.55), (180, 0.42), (240, 0.2), (300, 0.16), (420, 0.06)))
    hum *= 10 ** (hum_db / 20) / 1.6
    y = x + hum
    # the mic: a cheap electret capsule an inch away (its band, proximity's low end, a presence bump)
    b, a = butter(2, 75 / (SR / 2), 'high'); y = lfilter(b, a, y)
    b, a = biquad_shelf_low(190, 5.0); y = lfilter(b, a, y)
    b, a = biquad_bell(3800, 2.5, 1.1); y = lfilter(b, a, y)
    b, a = butter(2, 8800 / (SR / 2), 'low'); y = lfilter(b, a, y)
    # the automatic gain: it hears the level (3 ms up, 350 ms down) and leans in on the quiet (up to +9 dB), slammed on a give
    env = np.zeros(n)
    e = 0.0
    au, ad = np.exp(-1 / (0.003 * SR)), np.exp(-1 / (0.35 * SR))
    ax = np.abs(y)
    for i in range(n):
        v = ax[i]
        e = au * e + (1 - au) * v if v > e else ad * e + (1 - ad) * v
        env[i] = e
    target = 0.30
    want = np.clip(target / np.maximum(env, 1e-6), 10 ** (-14 / 20), 10 ** (9 / 20))
    g = np.zeros(n)
    gv = 1.0
    gd, gu = np.exp(-1 / (0.004 * SR)), np.exp(-1 / (0.65 * SR))
    for i in range(n):
        w_ = want[i]
        gv = gd * gv + (1 - gd) * w_ if w_ < gv else gu * gv + (1 - gu) * w_
        g[i] = gv
    y = y * g
    # the tape: wow (0.55 Hz) and flutter (8.3 Hz) bend the pitch; the transport is a clock, not a dice
    dev = 0.0021 * np.sin(2 * np.pi * 0.55 * t + 1.3) / (2 * np.pi * 0.55) + 0.0007 * np.sin(2 * np.pi * 8.3 * t + 0.4) / (2 * np.pi * 8.3)
    src = np.clip(t + dev - dev[0], 0, t[-1])
    y = np.interp(src, t, y)
    # the tape's soft saturation: a fixed drive, so the give's overshoot (the gain was leaning in) is squashed the way tape does
    y = np.tanh(y / 0.55)
    return y, g


# ------------------------------------------------------------------------------------------------------------------------------
# THE KNIFE'S FIRST OPENING
# ------------------------------------------------------------------------------------------------------------------------------
def harvest_open(rng):
    L = 2.45
    n = int((L + LEAD) * SR)
    o = LEAD
    wet = np.zeros(n)          # bubbles straight to the mic
    meat_x = np.zeros(n)       # forces into the meat
    hide_x = np.zeros(n)       # forces into the hide
    steel_x = np.zeros(n)      # forces into the blade
    # 0.00 the point sets on the wet hair: a few small bubbles, a light touch on the hide and the steel
    pulse(hide_x, o + 0.0, 0.25, 0.0012)
    pulse(steel_x, o + 0.0, 0.18, 0.0004)
    for k in range(5):
        bubble(wet, o + 0.004 + rng.random() * 0.05, 2.2 + rng.random() * 2.4, 0.025 + rng.random() * 0.02, visc=1.6)
    # 0.03 to 0.48 THE PAUSE: the hide resists the point, steel dragging on wet skin (stick-slip), the load climbing, slower, harder
    slips = stick_slip(rng, o + 0.035, o + 0.475, lambda tt: 0.005 + 0.014 * ((tt - o) / 0.47) ** 1.6, k_hand=1.0, v_hand=1.0, rough=0.25, t_min=0.009)
    for (tt, drop) in slips:
        pulse(hide_x, tt, 11.0 * drop, 0.0016)
        pulse(steel_x, tt, 1.8 * drop, 0.0005)
    # a tacky sound under the strain: the wet hide pulling off the steel, tiny films breaking
    for k in range(9):
        tt = o + 0.12 + 0.34 * (k / 9) ** 0.7 + rng.random() * 0.02
        bubble(wet, tt, 1.6 + rng.random() * 1.6, 0.03 + 0.04 * k / 9, visc=2.2)
    # 0.50 THE GIVE, on the beat: the point goes through (the tissue struck once, low), the skin's fibres let go in one avalanche
    g0 = o + GIVE
    pulse(meat_x, g0, 1.0, 0.0028)
    bubble(wet, g0 + 0.001, 14.0, 0.35, visc=3.0, xi=0.0)      # the hide's tension let go at once: one low wet knock
    pulse(hide_x, g0, 0.9, 0.0011)
    pulse(steel_x, g0, 0.35, 0.0004)
    for (tt, s) in fibres(rng, 70, [0.0, 0.012], [0.0, 1.25]):
        pulse(hide_x, g0 + tt, 0.16 * s, 0.0006)
    # the release: what was held under the skin comes, thick and fast, then thinning
    for k in range(46):
        tt = g0 + 0.002 + (rng.random() ** 2.2) * 0.16
        d = 3.0 + rng.random() * 8.0
        bubble(wet, tt, d, 0.05 + 0.10 * np.exp(-(tt - g0) / 0.05) * rng.random(), visc=2.4, xi=0.12)
    # 0.52 to 1.00 the knife runs, fibre by fibre, sticking and slipping: each slip cuts what it crosses, wet the whole way
    run = stick_slip(rng, g0 + 0.03, o + 0.99, lambda tt: 0.016 + 0.014 * np.sin(np.pi * (tt - g0) / 0.5), k_hand=1.0, v_hand=1.0, rough=0.4, t_min=0.011)
    for (tt, drop) in run:
        pulse(hide_x, tt, 2.4 * drop, 0.0013)
        pulse(steel_x, tt, 0.6 * drop, 0.0004)
        for (ft, s) in fibres(rng, 9 + int(rng.random() * 12), [0.0, 0.004], [0.0, 1.3]):
            pulse(hide_x, tt + ft, 0.07 * s, 0.0005)
        for b in range(4 + int(rng.random() * 5)):
            bubble(wet, tt + rng.random() * 0.016, 3.5 + rng.random() * 7.5, 0.02 + rng.random() * 0.035, visc=2.4)
    # 0.58 the two fingers in under the belly skin to hold it off the guts: a slow squeeze, the bubbles getting smaller
    for k in range(24):
        u = k / 24
        tt = o + 0.585 + 0.17 * u + rng.random() * 0.006
        bubble(wet, tt, 10.0 - 6.0 * u + rng.random() * 1.5, 0.05 + 0.03 * np.sin(np.pi * u), visc=2.8, xi=0.2)
        pulse(meat_x, tt, 0.05, 0.004)
    # 1.00 (the next beat) the belly wall falls open: the cavity's low schlup, its pitch falling as the opening widens, the settle
    c0 = o + 2 * BEAT
    cav = np.zeros(n)
    pulse(cav, c0, 1.2, 0.022)                              # the pressure let go
    for (tt, s) in fibres(rng, 40, [0.0, 0.14], [0.0, 1.2]):  # the wet film across the opening breaking
        pulse(cav, c0 + tt, 0.18 * s, 0.0009)
    wet += 0.9 * helmholtz(n, c0, lambda tt: 105 + 280 * np.exp(-tt / 0.09), 0.075, cav)
    pulse(meat_x, c0 + 0.03, 0.8, 0.007)                    # the wall's weight landing
    for k in range(30):
        tt = c0 + 0.01 + (rng.random() ** 1.7) * 0.28
        bubble(wet, tt, 6.0 + rng.random() * 9.0, 0.03 + 0.07 * rng.random() * np.exp(-(tt - c0) / 0.12), visc=2.6)
    # 1.30 to 2.40 the drip: big slow drops into the open body, spaced out, the last one late
    for tt in (1.36, 1.58, 1.93, 2.31):
        d = 4.5 + rng.random() * 2.5
        bubble(wet, o + tt, d + 2.0, 0.2 + rng.random() * 0.06, visc=3.2, xi=0.25)
        pulse(meat_x, o + tt, 0.12, 0.003)
    x = 0.7 * modes(meat_x, MEAT) + 0.55 * modes(hide_x, HIDE) + 0.35 * modes(steel_x, STEEL_IN_MEAT) + 1.0 * wet
    return x, {'length_s': L, 'give_s': GIVE, 'beats': ['0 the point on the hide', '0 to 0.5 THE PAUSE: the hide resists (stick-slip), the gain leans in',
               '0.5 THE GIVE (on the beat): the point through, the release', '0.5 to 1.0 the knife runs, fibre by fibre; 0.58 the two fingers under the skin',
               '1.0 (the next beat) the belly wall falls open', '1.3 to 2.4 the drip'],
            'events': {'slips_pause': len(slips), 'slips_run': len(run)}}


# ------------------------------------------------------------------------------------------------------------------------------
# A JOINT PARTING
# ------------------------------------------------------------------------------------------------------------------------------
def harvest_joint(rng):
    L = 2.3
    n = int((L + LEAD) * SR)
    o = LEAD
    wet = np.zeros(n)
    meat_x = np.zeros(n)
    bone_x = np.zeros(n)
    bone_in_x = np.zeros(n)    # the bone still in the meat (the scrape): its ring held short by what is around it
    green_x = np.zeros(n)
    stalk_x = np.zeros(n)
    steel_x = np.zeros(n)
    # 0.00 the blade into the hip: a stiff scrape on cartilage, short bright slips
    scr = stick_slip(rng, o + 0.0, o + 0.16, lambda tt: 0.004 + 0.006 * (tt - o) / 0.16, rough=0.3, t_min=0.0045)
    for (tt, drop) in scr:
        pulse(bone_in_x, tt, 9.0 * drop, 0.0003)
        pulse(steel_x, tt, 3.5 * drop, 0.0003)
    for k in range(4):
        bubble(wet, o + 0.02 + rng.random() * 0.12, 2.6 + rng.random() * 2.0, 0.02, visc=2.0)
    # 0.12 to 0.49 THE PAUSE: the ligament under the lever creaks, green wood bending, slower and slower and harder
    crk = stick_slip(rng, o + 0.12, o + 0.49, lambda tt: 0.005 + 0.022 * ((tt - o - 0.12) / 0.37) ** 2.2, rough=0.22, t_min=0.007)
    for (tt, drop) in crk:
        pulse(green_x, tt, 11.0 * drop, 0.0009)
        pulse(meat_x, tt, 3.0 * drop, 0.003)
    # 0.50 THE GIVE, on the beat: the snap (a celery-fast avalanche of stiff fibre), the cells' water, the cavitation pop, the drop
    g0 = o + GIVE
    for (tt, s) in fibres(rng, 150, [0.0, 0.007], [0.0, 1.35], k=3.0, gen_dt=0.00006):
        pulse(stalk_x, g0 + tt, 0.22 * s, 0.00018)
    for (tt, s) in fibres(rng, 60, [0.006, 0.05], [0.0, 1.2], k=2.0):   # the fibres behind it, tearing on
        pulse(green_x, g0 + tt, 0.12 * s, 0.0004)
    for k in range(70):                                                 # the turgid cells bursting: tiny bubbles, fast
        bubble(wet, g0 + (rng.random() ** 2) * 0.035, 0.8 + rng.random() * 1.8, 0.012 + rng.random() * 0.018, visc=1.3)
    pop = np.zeros(n)
    pulse(pop, g0 + 0.003, 1.0, 0.0006)                                 # the joint's fluid cavitating: one cavity, one pop
    wet += 0.9 * modes(pop, [(430, 0.028, 1.0), (980, 0.018, 0.35)])
    pulse(bone_x, g0 + 0.003, 0.7, 0.00035)
    pulse(meat_x, g0 + 0.012, 1.0, 0.006)                               # the limb's weight dropping
    # 0.55 to 0.98 the ball comes out of its socket: suction, the seal's pitch rising, cut off with a wet release
    s0 = o + 0.56
    suck = np.zeros(n)
    sl = stick_slip(rng, s0, s0 + 0.33, lambda tt: 0.01 + 0.02 * (tt - s0) / 0.33, rough=0.35, t_min=0.012)
    for (tt, drop) in sl:
        pulse(suck, tt, 12.0 * drop, 0.0012)
        bubble(wet, tt + 0.002, 5.0 + rng.random() * 6.0, 0.02 + 0.03 * rng.random(), visc=2.6)
    wet += 1.2 * helmholtz(n, s0, lambda tt: 170 + 380 * min(1.0, tt / 0.34) ** 1.5, 0.06, suck)
    rel = o + 0.9
    pulse(meat_x, rel, 0.45, 0.005)
    for k in range(22):
        bubble(wet, rel + (rng.random() ** 1.8) * 0.12, 4.0 + rng.random() * 8.0, 0.03 + 0.06 * rng.random(), visc=2.5, xi=0.15)
    # 1.10 to 2.20 the stragglers: the last tendon fibres tick, apart; a drip
    for tt in (1.12, 1.29, 1.62):
        for (ft, s) in fibres(rng, 6, [0.0, 0.004], [0.0, 1.3]):
            pulse(green_x, o + tt + ft, 0.16 * s, 0.0004)
    for tt in (1.47, 2.08):
        bubble(wet, o + tt, 7.0 + rng.random() * 2.0, 0.09, visc=3.2, xi=0.25)
    x = (0.6 * modes(meat_x, MEAT) + 0.45 * modes(bone_x, BONE) + 0.45 * modes(bone_in_x, BONE_IN_MEAT) + 0.6 * modes(green_x, GREEN) + 0.5 * modes(stalk_x, STALK)
         + 0.3 * modes(steel_x, STEEL_IN_MEAT) + 1.0 * wet)
    return x, {'length_s': L, 'give_s': GIVE, 'beats': ['0 the blade into the hip: the scrape on cartilage', '0.12 to 0.5 THE PAUSE: the ligament creaks, slower and harder, the gain leans in',
               '0.5 THE GIVE (on the beat): the snap, the cells bursting, the pop, the limb drops', '0.56 to 0.98 the ball sucked out of its socket',
               '1.1 to 2.2 the last tendon fibres, a drip'],
            'events': {'slips_scrape': len(scr), 'slips_creak': len(crk), 'slips_suck': len(sl)}}


def sand_like(x, rng):
    """THE PLANTED RED ONLY (--plant-sand): the dead recipe, white noise under the same envelope through a band. Never shipped."""
    env = np.convolve(np.abs(x), np.ones(441) / 441, 'same')
    nz = rng.standard_normal(len(x)) * env * 3
    b, a = butter(2, [300 / (SR / 2), 6000 / (SR / 2)], 'band')
    return lfilter(b, a, nz)


def render(name, fn, seed, plant_sand=False):
    rng = np.random.default_rng(seed)
    x, info = fn(rng)
    if plant_sand:
        x = sand_like(x, np.random.default_rng(seed + 1))
    y, g = camcorder(x, seed_phase=seed * 0.37)
    y = 10 ** (-1.0 / 20) * y / (np.max(np.abs(y)) + 1e-9)
    gi = int((LEAD + GIVE) * SR)
    info['agc_db'] = {'pause': round(float(20 * np.log10(np.mean(g[int((LEAD + 0.30) * SR):gi]))), 1),
                      'after_give': round(float(20 * np.log10(np.min(g[gi:gi + int(0.25 * SR)]))), 1)}
    return y, info


def write_wav(path, y):
    import wave
    a = np.clip(np.round(y * 32767), -32768, 32767).astype('<i2')
    with wave.open(path, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(a.tobytes())


def main():
    args = sys.argv[1:]
    wav_dir = args[args.index('--wav') + 1] if '--wav' in args else None
    plant = '--plant-sand' in args
    out_dir = OUT if not plant else (wav_dir or tempfile.mkdtemp())
    os.makedirs(out_dir, exist_ok=True)
    man = {'_readme': 'THE HARVEST IS HEARD (HARVEST SOUNDS ONE 12/15/26, VAMILY rule 648(f), ask row 1207): two sounds rendered from '
                      'physical models of the real material by tools/bohemia_harvest_sounds_one.py (bubbles, fracture, stick-slip, a moving '
                      'cavity, cavitation, the materials\' modes; NO noise generator, no recording, no voice). at_s: where the sound\'s own 0 '
                      'is in its file (the quiet before it); give_s: the give, one beat (500 ms at 120 BPM) after its 0. The game\'s gains: '
                      'index.json (tools/bohemia_harvest_sounds_one_level.js).',
           'made': '12/15/26', 'sr': SR, 'beat_s': BEAT, 'licence': 'made by this tool from physical models; no third-party material',
           'research': 'records/BOHEMIA_HARVEST_SOUNDS_ONE_THE_RESEARCH_12_15_26.md', 'voices': {}}
    for name, fn, seed, fname in (('harvest_open', harvest_open, 1207, 'open'), ('harvest_joint', harvest_joint, 648, 'joint')):
        y, info = render(name, fn, seed, plant)
        tmp = os.path.join(wav_dir or tempfile.mkdtemp(), fname + '.wav')
        os.makedirs(os.path.dirname(tmp), exist_ok=True)
        write_wav(tmp, y)
        mp3 = os.path.join(out_dir, fname + '.mp3')
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', tmp, '-ac', '1', '-ar', str(SR), '-codec:a', 'libmp3lame', '-b:a', '96k', mp3], check=True)
        man['voices'][name] = dict(file=fname + '.mp3', at_s=LEAD, dur_s=round(len(y) / SR - LEAD, 3), seed=seed, **info)
        print('  %-14s %s  %.2f s, give at +%.3f s, the gain leaned in %+.1f dB in the pause, slammed to %+.1f dB after the give  %s'
              % (name, fname + '.mp3', len(y) / SR - LEAD, GIVE, info['agc_db']['pause'], info['agc_db']['after_give'], json.dumps(info['events'])))
    if not plant:
        with open(os.path.join(OUT, 'manifest.json'), 'w') as f:
            json.dump(man, f, indent=1)
    else:
        print('  PLANTED: the dead recipe written to ' + out_dir)


if __name__ == '__main__':
    main()
