#!/usr/bin/env python3
"""
BOHEMIA - ONE FIGHT SONG: TOURNIQUET, HIS SLOW BLEED MADE FOR THE FIGHT (SOUNDS NINE 12/11/26; VAMILY rule 587).

PAOLO 12/7: 'in Battle Brothers they only had one combat song... they had one impressive combat track and that's all they needed...
we need one morbid sounding, realistic, like if you don't succeed you're gonna get your limbs chopped off... a variation of one of the
early songs that I liked that are kind of stressful sounding... I don't want no fucking whistles and Christmas sounding bullshit.'
Research first (rule 556): records/BOHEMIA_SOUNDS_NINE_ONE_FIGHT_SONG_12_11_26.md.

WHAT IT IS. His SLOW BLEED (10/25) measures the most tense of his nine in a fight (tools/bohemia_sounds_one_fight_song_measure.py), so
the fight song is SLOW BLEED remade: HIS OWN NOTES (read off his engine by tools/bohemia_sounds_one_fight_song_notes.js: the tune, the
counter-line of his top tier and his bass line, in his key, his form and his key moves) played on NEW, DARKER VOICES, with what rule
587(c) asks for added: low drums, a pulse like a heartbeat, scraping metal, a drone that never resolves. NO whistle, bell, chime, jingle
or bright lead: his own high voice (deadsat, a dead satellite's ping) is left out, and every voice is low-passed under 3.5 kHz.

EVERY SOUND IS MADE, NOT RECORDED, AND NONE IS NOISE (rule 587(c) 'made sounds only'; the second votes' NO SAND: band-limited noise is
dead). Each voice is a small physical model, deterministic, from a real source's physics:
  THE BOW (the tune):        a bowed string's stick-slip (Helmholtz) motion, a sawtooth whose cycles vary a hair (the rosin's grip),
                             through a wooden body's three resonances: a cello an octave under his lead.
  THE DRUMS:                 a struck membrane: its six modes (the circular drum's Bessel ratios) dropping in pitch as the skin
                             relaxes, the mallet's hard knock on the head, driven a little hot.
  THE HEART:                 two low knocks a beat (lub, dub), a chest's thump, the valve's snap on the lub.
  THE METAL:                 a blade dragged over a steel sheet: the same stick-slip, its rate the drag's speed (gliding), its cycles
                             irregular (the metal catches), through a plate's inharmonic modes, a bite as the blade meets the steel
                             (a few milliseconds); never struck, so it never rings.
  THE DRONE:                 his root and the semitone over it (G and A flat) and the tritone, held under the whole song while his
                             bass moves through his key changes: it never resolves.
  THE BASS:                  his own bass line, a driven low string.
  THE CLOCK (their turn):    a dead wall clock's tock, a damped wooden knock.
The held voices draw back before every beat and slam in on it (a breath in), and every strike has its edge on the grid: the game's own
beat reader (tools/bohemia_sounds_beat_phase.py, THE SONGS GO IN's 'THE BEAT ON THE GRID') reads every level within 15 ms (measured 12/11:
a low knock alone ripples and the reader took the ripple for the beat, 62 ms off; the edges fixed it at the source).
Then one worn tape over each level (REPO MAN's take A spec: wow 0.6 Hz, flutter 5.1 Hz, a head bump, the top rolled off at 9 kHz).

THREE TAKES OF THE ONE SONG (rule 587(d): the same notes, the same form; the arrangement differs):
  A  THE DRUMS   the low war drums lead his turn; the metal is where a snare would be.
  B  THE SAW     a blade sawing on steel carries the rhythm, push and pull on the eighths.
  C  THE HEART   the heartbeat is the drum, racing on his turn; the bow carries the tune.
THREE LEVELS EACH (rule 207, kept: 587(c)): 1 the dread (the aftermath's bar, before the next song), 2 their turn, 3 his turn, the
biggest; one 32-bar timeline (step 0 at 0.05 s, 66.5 s with the tail), level 2 3.6 dB over level 1 and level 3 11.6 dB over level 1
through a phone's speaker (L3 - L2 = 8.0 >= 6, rule 207(b), 427(a)); a true peak at -0.5 dBFS. A hit (207(c)) for the beat his turn comes.

  python3 tools/bohemia_sounds_one_fight_song.py render [a|b|c|all]   the takes into slices/vote/songs/one_fight_song/take_<x>/
  python3 tools/bohemia_sounds_one_fight_song.py index                the index the game and the card read (the best-measured take plays)
writes level_1/2/3.mp3, hit.mp3, measured.json a take, the A FIGHT preview slices/vote/songs/fight_previews/one_fight_song/take_<x>.mp3.
The game: tools/bohemia_sounds_the_songs_go_in_patch.py (BOOK.fight). Gate: gates/one_fight_song_gate.js.
"""
import hashlib, json, os, subprocess, sys, tempfile
import numpy as np
from scipy import signal

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = lambda *a: os.path.join(ROOT, *a)
SR = 44100
SD = 0.125                      # a sixteenth at 120 BPM
BAR = 16 * SD
T0 = 0.05                       # step 0 in every level file (the book's OFF)
BARS = 32
LEN = 66.5                      # 32 bars and the tail, as his nine
N = int(round(LEN * SR))
LOOP_END = T0 + BARS * BAR      # 64.05 s: the held voices stop here; the next pass starts its own
CEIL = 0.944                    # -0.5 dBFS
GAP = {1: 0.0, 2: 3.6, 3: 11.6}
L1_PHONE = -36.5                # his nine's level 1 through a phone: -36.7 to -46.5; the loud ones -36.7
NAME = 'TOURNIQUET'
OF = 'SLOW BLEED'
OUTD = P('slices', 'vote', 'songs', 'one_fight_song')
PREV = P('slices', 'vote', 'songs', 'fight_previews', 'one_fight_song')
NOTES = P('records', 'sounds_nine_12_11', 'slow_bleed_notes.json')
TAKES = {'a': 'THE DRUMS', 'b': 'THE SAW', 'c': 'THE HEART'}
RUN = {'from': 8, 'parts': [1, 2, 3, 2, 3], 'bars': 4}   # the card's A FIGHT: as his nine's (the map, theirs, yours, theirs, yours)
TAPE = {'wow': 0.0008, 'wow_hz': 0.6, 'flutter': 0.00025, 'flutter_hz': 5.1, 'top_hz': 9000, 'bump_db': 2.5, 'drive': 1.6}


def ix(t): return int(round(t * SR))


def add(buf, t, seg, g=1.0):
    i0 = ix(t)
    if i0 >= len(buf): return
    if i0 < 0: seg = seg[-i0:]; i0 = 0
    n = min(len(seg), len(buf) - i0)
    buf[i0:i0 + n] += g * seg[:n]


def lp(x, hz, order=2):
    b, a = signal.butter(order, min(hz, SR / 2 - 100) / (SR / 2), 'low')
    return signal.lfilter(b, a, x)


def hp(x, hz, order=2):
    b, a = signal.butter(order, hz / (SR / 2), 'high')
    return signal.lfilter(b, a, x)


def peak(x, hz, q):
    b, a = signal.iirpeak(hz / (SR / 2), q)
    return signal.lfilter(b, a, x)


class Grip:
    """the stick-slip's irregularity: a chaotic logistic map, deterministic from its seed (never noise: one value a cycle)"""
    def __init__(self, seed): self.x = 0.1 + 0.8 * ((seed * 0.6180339887) % 1.0)
    def next(self):
        self.x = 3.97 * self.x * (1 - self.x)
        return self.x - 0.5


def stick_slip(rate, grip, jitter=0.004, shape=1.0, catch=0.0):
    """a friction force: each cycle the surface sticks (a slow rise) and slips (a sudden drop), its length set by rate (Hz, an
    array a sample), each cycle a hair longer or shorter (jitter), and now and then the blade catches (catch: a cycle's drop deeper)"""
    n = len(rate)
    out = np.empty(n)
    ph = 0.0
    i = 0
    while i < n:
        r = max(5.0, rate[i]) * (1 + jitter * 2 * grip.next())
        L = max(2, int(SR / r))
        j = min(n, i + L)
        u = np.arange(j - i) / L
        amp = 1.0 + catch * max(0.0, grip.next()) * 2
        out[i:j] = amp * (u ** shape - 0.5)
        i = j
    return out


def env_adsr(n, a, d, s, r, sus_n=None):
    a_n, d_n, r_n = max(1, ix(a)), max(1, ix(d)), max(1, ix(r))
    sus_n = n - a_n - d_n - r_n if sus_n is None else sus_n
    sus_n = max(0, sus_n)
    e = np.concatenate([np.linspace(0, 1, a_n, endpoint=False), np.linspace(1, s, d_n, endpoint=False), np.full(sus_n, s),
                        np.linspace(s, 0, r_n)])
    return e[:n] if len(e) >= n else np.concatenate([e, np.zeros(n - len(e))])


# ---------------------------------------------------------------- THE VOICES
def bow(f, dur, amp, seed, vib=True, rel=0.14, att=0.05):
    """the cello: Helmholtz stick-slip at f through a wooden body (205, 420, 820 Hz), its top rolled off from 1 kHz: dark, never nasal"""
    n = ix(dur + rel)
    t = np.arange(n) / SR
    v = 1 + (0.0028 * np.sin(2 * np.pi * 5.1 * t) * np.clip((t - 0.15) / 0.2, 0, 1) if vib else np.zeros(n))
    k0 = int((seed * 0.754877666) % 1.0 * SR / f)          # each note's bow catches the string at its own point of the cycle
    x = stick_slip(np.concatenate([np.full(k0, f), f * v]), Grip(seed), jitter=0.007, shape=1.0)[k0:]
    body = 0.5 * x + peak(x, 205, 3.0) + 0.7 * peak(x, 420, 3.5) + 0.2 * peak(x, 820, 4)
    y = lp(lp(body, 1050, 2), 1400, 2) * env_adsr(n, att, 0.12, 0.8, rel, ix(dur) - ix(att) - ix(0.12))
    return amp * np.tanh(1.3 * y) / 1.3


def drum(f0, amp, decay=0.55, bend=0.45, knock=0.8):
    """the struck membrane: six modes, the pitch dropping as the skin relaxes, a felt mallet's soft contact"""
    R = [(1.0, 1.0, 1.0), (1.594, 0.55, 0.55), (2.136, 0.38, 0.38), (2.296, 0.28, 0.32), (2.653, 0.2, 0.26), (2.918, 0.15, 0.22)]
    n = ix(decay * 3.2)
    t = np.arange(n) / SR
    y = np.zeros(n)
    for r, a, dk in R:
        fr = f0 * r * (1 + bend * np.exp(-t / 0.035))
        y += a * np.exp(-t / (0.35 * decay * dk)) * np.sin(2 * np.pi * np.cumsum(fr) / SR)
    # the head's hard knock (a mallet on taut skin: one damped mode up in the mids, what a phone's speaker plays of a drum, and the
    # edge the beat is heard on)
    y += knock * np.exp(-t / 0.008) * np.sin(2 * np.pi * 7.0 * f0 * t)
    y *= 1 - np.exp(-t / 0.0015)
    return amp * np.tanh(1.8 * y) / 1.8


def heart(amp, f0=46.0):
    """lub and dub: a chest's two knocks, the second 0.17 s after, and the valve's knock a phone can play"""
    def knock(f, a, tau, att, valve):
        n = ix(0.45)
        t = np.arange(n) / SR
        fr = f * (1 + 0.6 * np.exp(-t / 0.03))
        y = np.exp(-t / tau) * np.sin(2 * np.pi * np.cumsum(fr) / SR)
        y += valve * np.exp(-t / 0.028) * np.sin(2 * np.pi * f * 5.3 * t)
        return a * np.tanh(1.3 * y * (1 - np.exp(-t / att))) / 1.3
    out = np.zeros(ix(0.7))
    # the lub is the beat: a hard, quick knock on the grid; the dub after it is softer and rounder, so the ear (and the game's beat
    # reader) takes the lub as the beat
    add(out, 0, knock(f0, 1.0, 0.055, 0.0012, 0.5))
    add(out, 0.17, knock(f0 * 1.22, 0.32, 0.05, 0.012, 0.15))
    # the valve's snap on the lub: two short damped modes (a valve closing, a few milliseconds, never a ring), the hard edge that
    # puts the beat where it is; a low knock alone ripples, and the ear and the game's beat reader both want the edge
    n = ix(0.03)
    t = np.arange(n) / SR
    snap = (np.exp(-t / 0.004) * np.sin(2 * np.pi * 620 * t) + 0.35 * np.exp(-t / 0.003) * np.sin(2 * np.pi * 1010 * t)) * (1 - np.exp(-t / 0.0003))
    add(out, 0, 1.3 * snap)
    return amp * out


def metal(dur, amp, f0, r0, r1, seed, att=0.08, rel=0.25, catch=0.6, bite=0.0, top=3200):
    """a blade dragged over a steel sheet: stick-slip at the drag's rate (r0 -> r1, gliding), the blade catching, through the
    plate's inharmonic modes; never struck, so it never rings like a bell"""
    n = ix(dur + rel)
    t = np.arange(n) / SR
    k = np.clip(t / max(dur, 1e-3), 0, 1)
    rate = r0 + (r1 - r0) * (0.5 - 0.5 * np.cos(np.pi * k)) + 6 * np.sin(2 * np.pi * 3.1 * t)
    x = stick_slip(rate, Grip(seed), jitter=0.09, shape=2.2, catch=catch)
    modes = [(1.0, 9), (1.47, 11), (2.09, 12), (2.56, 13), (3.31, 14), (4.02, 15), (4.75, 15)]
    y = 0.35 * x
    for i, (r, q) in enumerate(modes):
        y += (0.9 / (1 + 0.35 * i)) * peak(x, f0 * r, q)
    y = lp(hp(y, 90), top, 2) * env_adsr(n, att, 0.1, 0.85, rel, ix(dur) - ix(att) - ix(0.1))
    if bite:
        # the blade's bite as it first meets the steel: two of the plate's modes knocked, gone in a few milliseconds (a clank, never a
        # ring), so a drag on the beat is heard on the beat and not when the plate has woken up 20 ms later
        y += bite * (np.exp(-t / 0.006) * np.sin(2 * np.pi * f0 * 2.56 * t) + 0.5 * np.exp(-t / 0.004) * np.sin(2 * np.pi * f0 * 3.31 * t)) * (1 - np.exp(-t / 0.0003))
    return amp * np.tanh(1.6 * y) / 1.6


def bass_note(f, dur, amp):
    n = ix(dur + 0.08)
    t = np.arange(n) / SR
    y = np.sin(2 * np.pi * f * t) + 0.45 * np.sin(2 * np.pi * 2 * f * t) + 0.2 * np.sin(2 * np.pi * 3 * f * t)
    y *= env_adsr(n, 0.006, 0.18, 0.55, 0.08, ix(dur) - ix(0.006) - ix(0.18))
    return amp * np.tanh(2.4 * y) / 2.4


def tock(amp):
    n = ix(0.06)
    t = np.arange(n) / SR
    y = np.exp(-t / 0.007) * np.sin(2 * np.pi * 760 * t) + 0.5 * np.exp(-t / 0.004) * np.sin(2 * np.pi * 1310 * t)
    return amp * y * (1 - np.exp(-t / 0.0007))


def saw(f, t, cents=0.0):
    ph = (f * 2 ** (cents / 1200)) * t
    return 2 * (ph - np.floor(ph + 0.5))


def drone(amp, bright):
    """G and A flat, and the tritone, held the whole pass; a slow swell of the filter; it never moves to a resolution"""
    n = ix(LOOP_END + 0.03)
    t = np.arange(n) / SR
    G, Ab, Db = 48.999, 51.913, 69.296
    x = (saw(G, t, -4) + saw(G, t, 0) + saw(G, t, 5)) / 3 + 0.8 * (saw(Ab, t, -3) + saw(Ab, t, 3)) / 2 + 0.35 * saw(Db, t, 2)
    dark, light = lp(x, 210, 2), lp(x, 620 + 300 * bright, 2)
    sw = 0.5 - 0.5 * np.cos(2 * np.pi * t / 16.0)
    y = (1 - sw) * dark + sw * light
    y *= np.clip(t / 0.02, 0, 1) * np.clip((LOOP_END + 0.03 - t) / 0.03, 0, 1)
    return amp * np.tanh(1.4 * y) / 1.4


# ---------------------------------------------------------------- HIS NOTES
def his_notes():
    d = json.load(open(NOTES))
    pick = lambda L, v, g=None: [x for x in L if x.get('v') == v and (g is None or x.get('g') == g)]
    return {'tune': pick(d['bed']['log'], 'rustlead', 0.07), 'line': pick(d['top']['log'], 'rustlead', 0.06),
            'bass': pick(d['bed']['log'], 'powergrid'), 'kick': [x for x in d['bed']['log'] if x.get('d') == 'boom'],
            'form': d['form'], 'row': d['row']}


def legato(notes, maxd=1.0):
    out = []
    for i, x in enumerate(notes):
        nxt = notes[i + 1]['t'] if i + 1 < len(notes) else x['t'] + 1.0
        out.append((x['t'], x['hz'], max(x['dur'], min(maxd, nxt - x['t'] - 0.02))))
    return out


# ---------------------------------------------------------------- ONE LEVEL OF ONE TAKE
def render(take, lv, H):
    # TWO BUSES: what is held (the drone, his bass, the bow) and what strikes (the heart, the drums, the metal, the clock). The held
    # bus breathes with the heart: before every beat it draws back (a breath in, 80 ms) and on the beat it slams back in with the
    # strike, so each beat lands out of a hole and the whole bed pulses like the heartbeat under it (587(c) 'a pulse like a
    # heartbeat'; the game's beat reader finds the beat on the grid, THE BEAT ON THE GRID; his turn the deepest)
    bed, b = np.zeros(N), np.zeros(N)
    st = lambda bar, step: T0 + bar * BAR + step * SD
    seed = {'a': 11, 'b': 23, 'c': 37}[take] * 100 + lv
    # the drone: under everything, a little brighter on his turn
    add(bed, 0, drone({1: 0.34, 2: 0.4, 3: 0.42}[lv], 1.0 if lv == 3 else 0.0))
    # his bass line, his notes (the bed's 96)
    for x in H['bass']:
        add(bed, T0 + x['t'], bass_note(x['hz'], 0.42, {1: 0.42, 2: 0.55, 3: 0.62}[lv]))
    # his tune on the bow, an octave under his lead (from bar 5, as his song)
    for k, (t, f, d) in enumerate(legato(H['tune'])):
        att = 0.022 if lv == 3 else 0.05                                           # his turn: the bow digs in (marcato)
        add(bed, T0 + t, bow(f / 2, d, {1: 0.42, 2: 0.48, 3: 0.62}[lv], seed + k, att=att))
        if lv == 3:
            add(bed, T0 + t + 0.012, bow(f / 2 * 1.003, d, 0.38, seed + 500 + k, att=att))   # a second desk, a hair sharp
    # his top tier's line on his turn: the bow played short and hard, an octave under (spiccato)
    if lv == 3:
        for k, x in enumerate(H['line']):
            add(b, T0 + x['t'], bow(x['hz'] / 2, 0.09, 0.17 if take != 'c' else 0.21, seed + 900 + k, vib=False, rel=0.06, att=0.008))
    # the heart: every beat from bar 1
    hb = {1: 0.42, 2: 0.78, 3: 0.7}[lv]
    for bar in range(BARS):
        for beat in range(4):
            if take == 'c' and lv == 3:
                add(b, st(bar, beat * 4), heart(0.95))                     # racing: lub-dub on every eighth
                add(b, st(bar, beat * 4 + 2), heart(0.4))
            else:
                add(b, st(bar, beat * 4), heart(hb))
        if take == 'c' and lv == 2 and bar % 4 == 3:
            add(b, st(bar, 14), heart(0.6))                               # the skipped beat: once a phrase the heart stumbles
    # their turn's clock: a dead wall clock, the eighths
    if lv == 2 and take != 'b':
        for bar in range(BARS):
            for s in range(0, 16, 2):
                add(b, st(bar, s), tock(0.16 if s % 4 == 0 else 0.05))
    # THE METAL
    if take == 'a':
        if lv == 1:
            for bar in range(3, BARS, 4): add(b, st(bar, 4), metal(2.4, 0.22, 170, 32, 55, seed + bar))
        if lv == 2:
            for bar in range(1, BARS, 2): add(b, st(bar, 0), metal(1.9, 0.34, 160, 30, 70, seed + bar, att=1.2, rel=0.12))
        if lv == 3:
            for bar in range(BARS):
                for s in (4, 12):                                         # where a snare would be: a short hard drag
                    add(b, st(bar, s), metal(0.16, 0.62, 190, 95, 60, seed + bar * 16 + s, att=0.004, rel=0.12, catch=0.9, bite=0.9))
    if take == 'b':
        if lv >= 1:
            for bar in range(1, BARS, 2):
                add(b, st(bar, 0), metal(3.4, {1: 0.2, 2: 0.24, 3: 0.24}[lv], 140, 24, 40, seed + bar, att=0.9, rel=0.4))
        if lv >= 2:
            sts = range(0, 16, 4) if lv == 2 else range(0, 16, 2)
            for bar in range(BARS):
                for s in sts:                                             # the saw: push on the beat, pull on the and
                    push = (s // 2) % 2 == 0
                    add(b, st(bar, s), metal(0.21, {2: 0.32, 3: 0.55}[lv] * (1.0 if push else 0.55), 205 if push else 178,
                                             120 if push else 70, 60 if push else 110, seed + bar * 16 + s, att=0.02, rel=0.05, catch=0.8, bite=1.4 if push else 0.9, top=2200))
    if take == 'c' and lv == 3:
        for bar in range(3, BARS, 4): add(b, st(bar, 8), metal(0.9, 0.42, 165, 50, 110, seed + bar, att=0.3, rel=0.1))
    # THE DRUMS
    if lv == 2:
        for bar in range(BARS):
            add(b, st(bar, 0), drum(58, 0.55 if take != 'c' else 0.45, decay=0.7))
            if take == 'a' and bar % 2 == 1: add(b, st(bar, 10), drum(66, 0.35, decay=0.5))
    if lv == 3:
        for bar in range(BARS):
            if take == 'a':
                for s, f, a in ((0, 52, 1.0), (3, 74, 0.28), (4, 62, 0.7), (6, 74, 0.34), (8, 58, 0.9), (10, 66, 0.34), (11, 74, 0.24), (12, 62, 0.7), (14, 66, 0.38)):
                    add(b, st(bar, s), drum(f, a, decay=0.6 if f < 60 else 0.42))
                if bar % 4 == 3:
                    for s in (13, 14, 15): add(b, st(bar, s), drum(70 + 3 * (s - 12), 0.34, decay=0.3))
            elif take == 'b':
                for s, f, a in ((0, 52, 1.0), (4, 60, 0.6), (8, 52, 0.88), (10, 58, 0.36), (12, 60, 0.6)):
                    add(b, st(bar, s), drum(f, a, decay=0.6))
            else:
                for s, f, a in ((0, 50, 1.0), (4, 58, 0.6), (8, 54, 0.88), (12, 58, 0.6)):
                    add(b, st(bar, s), drum(f, a, decay=0.7))
            if bar % 4 == 0:
                add(b, st(bar, 0), drum(36, 0.8, decay=1.1, bend=0.25, knock=0.5))   # the phrase's floor
    t = np.arange(N) / SR
    ph = np.mod(t - T0, 0.5)
    depth = {1: 0.25, 2: 0.5, 3: 0.7}[lv]
    # the held bus draws back over the last 80 ms before each beat (a breath in) and slams back in on the beat with the strike
    suck = np.where(ph >= 0.42, 0.5 - 0.5 * np.cos(np.pi * (ph - 0.42) / 0.08), np.where(ph < 0.006, 1 - ph / 0.006, 0.0))
    pump = 1 - depth * np.where(t < T0, 0.0, suck)
    return bed * pump + b


def hit_render(take):
    """the beat his turn comes (207(c)): the big drum, the floor under it, the blade slammed and dragged, the cluster stabbed"""
    b = np.zeros(ix(2.5))
    add(b, T0, drum(50, 1.0, decay=0.9, bend=0.55))
    add(b, T0, drum(34, 0.85, decay=1.2, bend=0.3, knock=0.0))
    add(b, T0, metal(0.65, 0.75, 180, 150, 35, {'a': 1, 'b': 2, 'c': 3}[take], att=0.003, rel=0.3, catch=1.0))
    n = ix(0.6)
    t = np.arange(n) / SR
    stab = (saw(97.999, t) + saw(103.826, t) + 0.6 * saw(138.591, t)) * np.exp(-t / 0.18)
    add(b, T0, lp(stab, 900), 0.35)
    return b


# ---------------------------------------------------------------- THE TAPE, THE PHONE, THE LEVEL
def tape(x):
    n = len(x)
    t = np.arange(n) / SR
    d = TAPE['wow'] * (1 + np.sin(2 * np.pi * TAPE['wow_hz'] * t)) / 2 + TAPE['flutter'] * (1 + np.sin(2 * np.pi * TAPE['flutter_hz'] * t)) / 2
    y = np.interp(t - d, t, x, left=0.0)
    b, a = signal.iirpeak(105 / (SR / 2), 1.2)
    y = y + (10 ** (TAPE['bump_db'] / 20) - 1) * signal.lfilter(b, a, y)
    y = np.tanh(TAPE['drive'] * y) / TAPE['drive']
    return lp(y, TAPE['top_hz'], 2)


def phone_db(x):
    """the level through a phone's speaker: two second-order high-passes at 350 Hz on the averaged power spectrum (the measure
    tool's own, tools/bohemia_sounds_his_machine_measure.py)"""
    n = 4096
    win = np.hanning(n)
    fr = max(1, (len(x) - n) // (n // 2))
    Pw = np.zeros(n // 2 + 1)
    for i in range(fr):
        s = x[i * n // 2:i * n // 2 + n]
        if len(s) < n: break
        Pw += np.abs(np.fft.rfft(s * win)) ** 2
    f = np.fft.rfftfreq(n, 1 / SR)
    w = 2 * np.pi * f / SR
    k = np.tan(np.pi * 350 / SR)
    q = 1 / np.sqrt(2)
    nm = 1 / (1 + k / q + k * k)
    z = np.exp(-1j * w)
    Hh = (nm - 2 * nm * z + nm * z * z) / (1 + 2 * (k * k - 1) * nm * z + (1 - k / q + k * k) * nm * z * z)
    ratio = float((Pw * np.abs(Hh) ** 4).sum()) / (float(Pw.sum()) or 1e-30)
    rms = float(np.sqrt(np.mean(x * x)))
    return 20 * np.log10(max(rms * np.sqrt(ratio), 1e-12))


def limit(x):
    """a true-peak ceiling: 5 ms look-ahead, 80 ms release (the three-levels tool's own)"""
    from scipy.ndimage import minimum_filter1d
    a = np.abs(x)
    need = np.where(a > CEIL, CEIL / np.maximum(a, 1e-12), 1.0)
    AH = ix(0.005)
    hold = minimum_filter1d(need, size=2 * AH + 1, mode='nearest')      # the look-ahead: the gain is down before the peak
    rel = np.exp(-1 / (SR * 0.08))
    g = np.ones_like(hold)
    idx = np.nonzero(hold < 1.0)[0]
    gv, last = 1.0, -1
    # instant down, one pole back up: between two limited samples the recovery is closed form (1 - (1 - g) rel^k), so only the
    # limited samples are walked one by one
    for i in idx:
        k = i - last
        if last >= 0 and k > 1:
            g[last + 1:i] = 1 - (1 - gv) * rel ** np.arange(1, k)
        gv = 1 - (1 - gv) * rel ** k if last >= 0 else 1.0
        w = hold[i]
        gv = w if w < gv else w - (w - gv) * rel
        g[i] = gv
        last = i
    if last >= 0 and last + 1 < len(g):
        g[last + 1:] = 1 - (1 - gv) * rel ** np.arange(1, len(g) - last)
    y = x * g
    return y, float(20 * np.log10(g.min())), float(20 * np.log10(1 - np.mean(1 - g)))


def fit(x, target):
    """one gain and the ceiling, iterated until the phone number lands within 0.1 dB"""
    g = 10 ** ((target - phone_db(x)) / 20)
    for _ in range(6):
        y, worst, mean = limit(x * g)
        d = target - phone_db(y)
        if abs(d) < 0.1: return y, g, worst, mean
        g *= 10 ** (d / 20)
    return y, g, worst, mean


def mp3(x, out):
    raw = tempfile.NamedTemporaryFile(suffix='.raw', delete=False).name
    (np.clip(x, -1, 1) * 32767).astype('<i2').tofile(raw)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', raw, '-c:a', 'libmp3lame',
                    '-b:a', '96k', out], check=True, stdin=subprocess.DEVNULL)
    os.unlink(raw)


def decoded(path):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', 'pipe:1'], capture_output=True,
                       check=True, stdin=subprocess.DEVNULL)
    return np.frombuffer(r.stdout, dtype=np.float32).astype(np.float64)


def numbers(x):
    n = 8192
    w = np.hanning(n)
    acc = np.zeros(n // 2 + 1)
    for i in range(0, len(x) - n, n // 2):
        acc += np.abs(np.fft.rfft(x[i:i + n] * w)) ** 2
    f = np.fft.rfftfreq(n, 1 / SR)
    tot = acc.sum() + 1e-30
    return {'phone_rms_db': round(phone_db(x), 2), 'rms_db': round(float(20 * np.log10(np.sqrt(np.mean(x * x)) + 1e-12)), 2),
            'peak_db': round(float(20 * np.log10(np.abs(x).max() + 1e-12)), 2), 'centre_hz': round(float((f * acc).sum() / tot), 1),
            'over_2k_db': round(float(10 * np.log10(acc[f >= 2000].sum() / tot + 1e-30)), 2),
            'over_5k_pct': round(float(100 * acc[f > 5000].sum() / tot), 4), 'under_200': round(float(acc[f < 200].sum() / tot), 3)}


def fight_run(lv, hit):
    bar, off = ix(BAR), ix(T0)
    seg = RUN['bars'] * bar
    out = np.zeros(len(RUN['parts']) * seg)
    for i, L in enumerate(RUN['parts']):
        prev = RUN['parts'][i - 1] if i else 0
        nxt = RUN['parts'][i + 1] if i + 1 < len(RUN['parts']) else 0
        xin = ix(0.015 if prev == 3 and L != 3 else 0.04) if i else 0
        xout = ix(0.015 if L == 3 and nxt != 3 else 0.04) if nxt else 0
        s0, o0 = off + (RUN['from'] + i * RUN['bars']) * bar, i * seg
        for k0, k1, w in ((-xin, 0, 'in'), (0, seg, 1), (seg, seg + xout, 'out')):
            if k1 <= k0: continue
            ks = np.arange(k0, k1)
            ww = (ks + xin) / max(xin, 1) if w == 'in' else (1 - (ks - seg) / max(xout, 1) if w == 'out' else np.ones(len(ks)))
            o = o0 + ks
            m = (o >= 0) & (o < len(out))
            out[o[m]] += lv[L][s0 + ks[m]] * ww[m]
        if L == 3 and prev != 3:
            add(out, i * seg / SR - T0, hit)
    fade = 2 * bar
    out[-fade:] *= np.linspace(1, 0, fade)
    return limit(out)[0]


def md5f(p): return hashlib.md5(open(p, 'rb').read()).hexdigest()


def record(take):
    H = his_notes()
    d = os.path.join(OUTD, 'take_' + take)
    os.makedirs(d, exist_ok=True)
    os.makedirs(PREV, exist_ok=True)
    lv, meta = {}, {}
    base = None
    for L in (1, 2, 3):
        x = tape(render(take, L, H))
        target = L1_PHONE + GAP[L]
        y, g, worst, mean = fit(x, target)
        lv[L] = y
        meta[L] = {'gain_db': round(20 * np.log10(g), 2), 'limiter_worst_db': round(worst, 2), 'limiter_mean_db': round(mean, 3)}
        print('take %s level %d: phone %.2f dB (target %.2f), gain %+.2f dB, limiter worst %.2f dB' % (take, L, phone_db(y), target, meta[L]['gain_db'], worst))
    h = tape(hit_render(take))
    h = h * 10 ** (meta[3]['gain_db'] / 20)
    h, hw, _ = limit(h)
    files = {}
    for L in (1, 2, 3):
        f = os.path.join(d, 'level_%d.mp3' % L)
        mp3(lv[L], f)
        files[L] = f
    hf = os.path.join(d, 'hit.mp3')
    mp3(h, hf)
    pf = os.path.join(PREV, 'take_' + take + '.mp3')
    mp3(fight_run(lv, h), pf)
    # the numbers are the files he hears, decoded
    levels = []
    for L in (1, 2, 3):
        a = numbers(decoded(files[L]))
        levels.append({'level': L, 'file': os.path.relpath(files[L], ROOT), 'bytes': os.path.getsize(files[L]), 'mp3_md5': md5f(files[L]),
                       'fit': meta[L], 'audio': a})
    hn = numbers(decoded(hf))
    out = {'name': NAME, 'take': take.upper(), 'take_name': TAKES[take], 'remake_of': OF, 'made': '12/11', 'rule': [587, 207, 556],
           'tool': 'tools/bohemia_sounds_one_fight_song.py', 'notes': os.path.relpath(NOTES, ROOT), 'bars': BARS, 'steps': BARS * 16, 'bpm': 120,
           'key': {'root': H['row']['root'], 'scale': H['row']['scale']}, 'form': {'arr': H['form']['arr'], 'rt': H['form']['rt']},
           'his_notes_kept': {'tune': len(H['tune']), 'line': len(H['line']), 'bass': len(H['bass'])},
           'left_out': ['deadsat (his high ping: no bells, rule 587(c))', 'tight (his hat, made metal: the drag)'],
           'voices': ['bow (stick-slip, a wooden body)', 'drum (a struck membrane)', 'heart (lub, dub)', 'metal (a blade dragged on steel)',
                      'drone (G, A flat, D flat: never resolves)', 'bass (his line, a driven low string)', 'tock (their turn, a dead clock)'],
           'made_from': 'physical models only: no recording, no noise (587(c) made sounds; NO SAND)', 'tape': TAPE,
           'gap': {'target_over_level_1_db': {'2': GAP[2], '3': GAP[3]}, 'phone_db': [x['audio']['phone_rms_db'] for x in levels]},
           'play_gain_db': 0, 'levels': levels,
           'hit': {'file': os.path.relpath(hf, ROOT), 'bytes': os.path.getsize(hf), 'mp3_md5': md5f(hf), 'limiter_worst_db': round(hw, 2), 'audio': hn},
           'a_fight': {'file': os.path.relpath(pf, ROOT), 'bytes': os.path.getsize(pf), 'mp3_md5': md5f(pf),
                       'run': {'from_bar': RUN['from'] + 1, 'bars_each': RUN['bars'], 'levels': RUN['parts']}}}
    json.dump(out, open(os.path.join(d, 'measured.json'), 'w'), indent=1)
    print(json.dumps({'take': take, 'phone': out['gap']['phone_db'], 'centre': [x['audio']['centre_hz'] for x in levels],
                      'over2k': [x['audio']['over_2k_db'] for x in levels]}))
    return out


def tension(take):
    """the same measure as his nine (tools/bohemia_sounds_one_fight_song_measure.py), on the take's fight levels"""
    sys.path.insert(0, os.path.join(ROOT, 'tools'))
    import bohemia_sounds_one_fight_song_measure as M
    d = os.path.join(OUTD, 'take_' + take)
    cs, ov, lo, pu = [], [], [], []
    for L in (2, 3):
        x = M.pcm(os.path.join(d, 'level_%d.mp3' % L))
        f, S = M.spectrum(x)
        tot = S.sum() + 1e-30
        cs.append(float((f * S).sum() / tot)); ov.append(float(10 * np.log10(S[f >= 2000].sum() / tot + 1e-30)))
        lo.append(float(S[f < 200].sum() / tot)); pu.append(M.pulse(x))
    return {'centre_hz': round(float(np.mean(cs)), 1), 'over_2k_db': round(float(np.mean(ov)), 2), 'under_200': round(float(np.mean(lo)), 3),
            'pulse': round(float(np.mean(pu)), 3)}


def index():
    """the index: every take, its numbers, the tension measured as his nine were (z-scores against the nine and the takes together,
    so a take reads against his originals), and the take that plays: the most tense, until his vote swaps it"""
    sys.path.insert(0, os.path.join(ROOT, 'tools'))
    nine = json.load(open(P('records', 'sounds_nine_12_11', 'the_nine_in_a_fight.json')))
    rows = [dict(r, who='his') for r in nine['songs']]
    key = 2.0   # the remake keeps SLOW BLEED's key: the flat second and the tritone
    takes = []
    for t in sorted(TAKES):
        m = json.load(open(os.path.join(OUTD, 'take_' + t, 'measured.json')))
        r = dict(tension(t), name=NAME + ' (' + TAKES[t] + ')', key=key, who='take', take=t.upper())
        rows.append(r)
        takes.append((t, m, r))
    z = lambda k, sign: (lambda v: [sign * (a - np.mean(v)) / (np.std(v) + 1e-9) for a in v])([r[k] for r in rows])
    zs = [z('centre_hz', -1), z('over_2k_db', -1), z('under_200', 1), z('pulse', 1)]
    for i, r in enumerate(rows):
        r['tension'] = round(float(sum(zz[i] for zz in zs) + r['key']), 2)
    slow = next(r for r in rows if r['name'] == OF)
    best = max((r for r in rows if r['who'] == 'take'), key=lambda r: r['tension'])
    plays = best['take'].lower()
    keep = json.load(open(os.path.join(OUTD, 'index.json'))) if os.path.exists(os.path.join(OUTD, 'index.json')) else {}
    if keep.get('his_pick'): plays = keep['his_pick'].lower()       # his vote swaps it (587(d)); the tool never overrules him
    I = {'made': '12/11', 'rule': [587, 556, 580, 207], 'tool': 'tools/bohemia_sounds_one_fight_song.py', 'name': NAME, 'remake_of': OF,
         'why_this_song': 'the most tense of his nine in a fight (records/sounds_nine_12_11/the_nine_in_a_fight.json)',
         'plays': plays.upper(), 'his_pick': keep.get('his_pick'), 'best_measured': best['take'], 'fallback': OF,
         'takes': [{'take': t.upper(), 'take_name': TAKES[t], 'name': NAME, 'dir': 'vote/songs/one_fight_song/take_' + t + '/',
                    'levels_db': m['gap']['phone_db'], 'tension': r['tension'], 'centre_hz': r['centre_hz'], 'over_2k_db': r['over_2k_db'],
                    'under_200': r['under_200'], 'pulse': r['pulse'], 'a_fight': 'vote/songs/fight_previews/one_fight_song/take_' + t + '.mp3'}
                   for t, m, r in takes],
         'beside': {'slow_bleed_tension_with_the_takes': slow['tension'],
                    'table': [{k: r[k] for k in ('name', 'who', 'tension', 'centre_hz', 'over_2k_db', 'under_200', 'pulse', 'key')} for r in
                              sorted(rows, key=lambda r: -r['tension'])]}}
    # THE CARD'S LIST (slices/BOHEMIA_ONE_FIGHT_SONG_12_11_26.html reads 'songs' as his three-level card pages do): the three takes,
    # and BEFORE, his own SLOW BLEED as a fight played it (the song this one is made from)
    W = {'a': 'the low war drums lead your turn, and a blade drags on steel where a snare would be.',
         'b': 'a blade sawing on steel carries the beat, push and pull on every eighth note.',
         'c': 'the heartbeat is the drum, racing on your turn, and the low strings carry your tune.'}
    I['songs'] = [{'name': NAME + ', TAKE ' + t.upper() + ': ' + TAKES[t], 'slug': 'take_' + t, 'dir': 'vote/songs/one_fight_song/take_' + t + '/',
                   'a_fight': 'vote/songs/fight_previews/one_fight_song/take_' + t + '.mp3', 'bars': BARS,
                   'sub': 'Take ' + t.upper() + ' of the one fight song, your SLOW BLEED made darker: ' + W[t] + (' This is the take in every fight now.' if t == plays else ''),
                   'what': {'1': '1. THE DREAD: the drone that never resolves, the heart, your tune on a low string. It plays for a bar when a fight ends.',
                            '2': '2. THEIR TURN: the heart louder, a dead clock ticking, a drum on the one, metal dragged, your bass.',
                            '3': '3. YOUR TURN: everything. ' + W[t][0].upper() + W[t][1:]}} for t in sorted(TAKES)]
    I['songs'].append({'name': 'BEFORE: YOUR SLOW BLEED, AS A FIGHT PLAYED IT', 'slug': 'slow_bleed', 'dir': 'vote/songs/three_levels/slow_bleed/',
                       'a_fight': 'vote/songs/fight_previews/three_levels/slow_bleed.mp3', 'bars': 32,
                       'sub': 'BEFORE: a fight played whatever song you walked in on. This is your SLOW BLEED, the one the fight song is made from.',
                       'what': {'1': '1. THE MAP: your SLOW BLEED as you approved it.', '2': '2. THEIR TURN: your song with a heartbeat kick and the clock.',
                                '3': '3. YOUR TURN: your song with full drums and its own lead.'}})
    json.dump(I, open(os.path.join(OUTD, 'index.json'), 'w'), indent=1)
    for r in sorted(rows, key=lambda r: -r['tension']):
        print('%-34s %-5s %6.2f  %6.0f Hz %7.1f dB %6.3f %5.2f' % (r['name'], r['who'], r['tension'], r['centre_hz'], r['over_2k_db'], r['under_200'], r['pulse']))
    print('PLAYS: take ' + plays.upper() + (' (his pick)' if keep.get('his_pick') else ' (the most tense)'))


def main():
    a = sys.argv[1:]
    if not a: print(__doc__); return
    if a[0] == 'render':
        w = a[1] if len(a) > 1 else 'all'
        for t in (sorted(TAKES) if w == 'all' else [w]): record(t)
    elif a[0] == 'index':
        index()


if __name__ == '__main__':
    main()
