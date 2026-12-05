#!/usr/bin/env python3
"""
BOHEMIA - THE MADE VOICE (SOUNDS FIVE 12/5/26; VAMILY rule 515(a), Paolo 12/5 NOTE 14: 'I don't hear the people like moan and grunt
as they get hit'; the coordinator: 'a grunt or groan when someone is hit, a few kinds so it does not repeat, different for a man, a
woman and a beast. Make them, never record them. NEVER USE A REAL PERSON'S VOICE OR RECORDING.')

NO PERSON IS IN THIS FILE. Every grunt, groan, yelp and bellow is MADE by a model of a throat, the way speech science builds a voice
when it must not use one:
  THE FOLDS     the Liljencrants-Fant glottal pulse (Fant, Liljencrants and Lin 1985), shaped by one number Rd (Fant 1995: 0.3 pressed,
                1 modal, 2.7 breathy), one pulse per period, the period read off a pitch line, every period a little off (jitter) and
                every pulse a little louder or softer (shimmer). A strained or hurt voice breaks: SUBHARMONICS (every other pulse
                stronger and later: period doubling) and VOCAL FRY at the end (the folds let go: 40 to 70 pulses a second, ragged).
                Those three are the nonlinear phenomena that make a cry sound like pain (Anikin, Pisanski and Reby 2020: added to real
                cries they raised the pain heard), and the method is soundgen's (Anikin 2019, Behavior Research Methods 51: 778-792:
                a pitch line, a voice-quality line, an amplitude line, formants, and the nonlinear phenomena on top).
  THE BREATH    the air through the folds is real turbulence, never a random number: a sea wash recording (ESC-50 CC0, the same bank as
                every sound in the fight), high-passed, gated by the folds (louder while they are open). 'No sand' (9/23) holds.
  THE THROAT    a cascade of five resonators (Klatt 1980), each formant moving over the take: a man's /ʌ/ and /ɑ/ at Peterson and Barney's
                (1952) means (F1 640 to 730, F2 1090 to 1190, F3 2390 to 2440 Hz), a woman's at hers (760 to 850, 1220 to 1400, 2780 to
                2810 Hz), a closed-mouth grunt as a nasal murmur (F1 near 270 Hz, a zero near 750 Hz); a beast's throat from its length
                (a tube closed at the folds: F_n = (2n - 1) c / 4L): a dog's 12 cm, a big cat's 16 cm, a hog's or a bear's 30 cm.
  THE TAPE      the fight's own chain (tools/bohemia_from_a_recording.py: tape, the band, the limiter), so it sits with the blows.

A take is a function of its seed: the same seed always makes the same sound (np.random.default_rng), so the sprite is reproducible.
  import bohemia_the_made_voice as MV;  MV.grunt('man', k), MV.groan('woman', k), MV.beast('canine', k)
  python3 tools/bohemia_the_made_voice.py [outdir]    # writes every take as a wav to listen to (never shipped from here)
"""
import math, os, sys
import numpy as np
from scipy import signal
from scipy.optimize import brentq

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bohemia_from_a_recording as FR   # noqa: E402

SR = FR.SR
BREATH_SRC = '5-208810-A-11'    # a sea wash on a beach (ESC-50 CC0): turbulence, the breath's air
_LF = {}


# ---- THE FOLDS --------------------------------------------------------------------------------------------------------------
def lf_shape(rd):
    """One period of the LF glottal flow derivative (normalised period 1, negative peak -1), from Rd (Fant 1995's regressions)."""
    rd = float(min(2.7, max(0.3, round(rd * 20) / 20)))
    if rd in _LF: return _LF[rd]
    rap = (-1 + 4.8 * rd) / 100.0
    rkp = (22.4 + 11.8 * rd) / 100.0
    rgp = 0.25 * rkp / ((0.11 * rd / (0.5 + 1.2 * rkp)) - rap)
    tp = 1.0 / (2.0 * rgp); te = min(0.97, tp * (1 + rkp)); ta = max(1e-3, rap); tc = 1.0
    # the return phase's time constant: eps * ta = 1 - exp(-eps (tc - te))
    f = lambda e: e * ta - 1 + math.exp(-e * (tc - te))
    eps = brentq(f, 1e-6 + 1.0 / ta * 0.2, 1.0 / ta * 50) if f(1.0 / ta * 50) > 0 else 1.0 / ta
    wg = math.pi / tp
    ee = 1.0
    # area balance: the flow ends where it began (the integral of its derivative over the period is zero)
    i2 = -(ee / (eps * ta)) * ((1 - math.exp(-eps * (tc - te))) / eps - (tc - te) * math.exp(-eps * (tc - te)))
    def i1(a):
        e0 = -ee / (math.exp(a * te) * math.sin(wg * te))
        g = lambda t: math.exp(a * t) * (a * math.sin(wg * t) - wg * math.cos(wg * t)) / (a * a + wg * wg)
        return e0 * (g(te) - g(0.0))
    lo, hi = -40.0, 80.0
    grid = np.linspace(lo, hi, 241); vals = [i1(a) + i2 for a in grid]
    a = 0.0
    for j in range(len(grid) - 1):
        if vals[j] == 0 or vals[j] * vals[j + 1] < 0: a = brentq(lambda z: i1(z) + i2, grid[j], grid[j + 1]); break
    e0 = -ee / (math.exp(a * te) * math.sin(wg * te))
    _LF[rd] = (te, a, wg, e0, eps, ta, tc, ee)
    return _LF[rd]


def lf_period(rd, n):
    te, a, wg, e0, eps, ta, tc, ee = lf_shape(rd)
    t = (np.arange(n) + 0.5) / n
    y = np.where(t <= te, e0 * np.exp(a * t) * np.sin(wg * t),
                 -(ee / (eps * ta)) * (np.exp(-eps * (t - te)) - math.exp(-eps * (tc - te))))
    return y.astype(np.float64), te


def line(points, n, log=False):
    """A contour over n samples from [(t_s, value)] points (log: interpolated on a log scale, a pitch line)."""
    ts = np.array([p[0] for p in points], dtype=np.float64); vs = np.array([p[1] for p in points], dtype=np.float64)
    t = np.arange(n) / SR
    if log: return np.exp(np.interp(t, ts, np.log(vs)))
    return np.interp(t, ts, vs)


def folds(dur, f0pts, rdpts, amppts, rng, jitter=0.012, shimmer=0.06, sub=None, fry_from=None, fry_f0=55.0):
    """The glottal source: LF pulses on the pitch line, with jitter, shimmer, subharmonics (a line 0..1) and vocal fry from a time."""
    n = int(dur * SR)
    f0 = line(f0pts, n, log=True); rd = line(rdpts, n); amp = 10 ** (line(amppts, n) / 20.0)
    sb = line(sub, n) if sub else np.zeros(n)
    src = np.zeros(n + SR // 20); open_ = np.zeros(n + SR // 20)
    drift = 0.0; i = 0; k = 0
    while i < n:
        f = f0[i]
        if fry_from is not None and i / SR >= fry_from:
            f = fry_f0 * math.exp(0.22 * rng.standard_normal())   # fry: slow, ragged pulses
        drift = 0.97 * drift + 0.03 * rng.standard_normal()          # the pitch wanders slowly (a smoothed walk)
        f = f * math.exp(0.02 * drift)
        per = SR / max(30.0, f) * (1 + jitter * rng.standard_normal())
        s = sb[i]
        if s > 0: per *= (1 + 0.12 * s) if k % 2 == 0 else (1 - 0.12 * s)   # period doubling: long, short, long, short
        m = max(8, int(round(per)))
        p, te = lf_period(rd[i], m)
        g = amp[i] * (1 + shimmer * rng.standard_normal())
        if s > 0: g *= (1 + 0.45 * s) if k % 2 == 0 else (1 - 0.45 * s)
        if fry_from is not None and i / SR >= fry_from: g *= 0.55 + 0.45 * rng.random()
        src[i:i + m] += g * p
        open_[i:i + int(te * m)] = 1.0
        i += m; k += 1
    return src[:n], open_[:n], amp


def breath(n, rng, hp=700.0):
    """Real turbulence (a sea wash), its own place in the clip chosen by the seed, high-passed: the air through the folds."""
    x = FR.load(BREATH_SRC)
    st = int(rng.integers(0, max(1, len(x) - n - 1)))
    y = x[st:st + n].astype(np.float64)
    if len(y) < n: y = np.concatenate([y, y[::-1]])[:n]
    b, a = signal.butter(2, hp / (SR / 2), 'high'); y = signal.lfilter(b, a, y)
    return y / (np.sqrt((y ** 2).mean()) + 1e-9)


# ---- THE THROAT -------------------------------------------------------------------------------------------------------------
def tract(x, fpts, bw, zero=None, block=64):
    """A cascade of resonators (Klatt 1980), unity gain at DC, each formant moving along its own line; zero=(F, B) adds a nasal
    antiresonance. fpts: [(t_s, [F1..F5])]; bw: [B1..B5] (Hz, fixed over the take)."""
    n = len(x); y = x.astype(np.float64).copy()
    ts = [p[0] for p in fpts]; nf = len(fpts[0][1])
    for j in range(nf):
        fl = np.interp(np.arange(0, n, block) / SR, ts, [p[1][j] for p in fpts])
        zi = np.zeros(2); out = np.zeros(n)
        for bi, s in enumerate(range(0, n, block)):
            F = min(fl[bi], SR * 0.45); B = bw[j]
            r = math.exp(-math.pi * B / SR); c = -r * r; b_ = 2 * r * math.cos(2 * math.pi * F / SR); a0 = 1 - b_ - c
            seg, zi = signal.lfilter([a0], [1, -b_, -c], y[s:s + block], zi=zi)
            out[s:s + block] = seg
        y = out
    if zero:
        F, B = zero; r = math.exp(-math.pi * B / SR); c = -r * r; b_ = 2 * r * math.cos(2 * math.pi * F / SR); a0 = 1 - b_ - c
        y = signal.lfilter([1 / a0, -b_ / a0, -c / a0], [1], y)   # the antiresonator: the resonator's inverse (Klatt)
    return y


def voice(dur, f0pts, rdpts, amppts, fpts, bw, seed, asp=0.08, asppts=None, zero=None, **kw):
    """One made vocal sound: the folds through the throat, the breath with them."""
    rng = np.random.default_rng(seed)
    src, op, amp = folds(dur, f0pts, rdpts, amppts, rng, **kw)
    n = len(src)
    a = line(asppts, n) if asppts else np.full(n, asp)
    br = breath(n, rng) * (0.35 + 0.65 * signal.lfilter([0.05], [1, -0.95], op)) * amp * a
    y = tract(src + br, fpts, bw, zero=zero)
    fi = int(0.004 * SR); fo = int(0.03 * SR)
    y[:fi] *= np.linspace(0, 1, fi); y[-fo:] *= np.linspace(1, 0, fo)
    return (y / (np.abs(y).max() + 1e-9)).astype(np.float32)


# ---- WHO: a man's, a woman's, a beast's -------------------------------------------------------------------------------------
# /ʌ/ and /ɑ/ (Peterson and Barney 1952 means), F4 F5 from the same tables' range; a woman's throat is shorter (about 15 percent)
VOW = {
    'man':   {'uh': [640, 1190, 2390, 3300, 3750], 'ah': [730, 1090, 2440, 3350, 3800], 'eh': [530, 1840, 2480, 3400, 3850],
              'm': [270, 1000, 2200, 3200, 3700]},
    'woman': {'uh': [760, 1400, 2780, 3900, 4600], 'ah': [850, 1220, 2810, 3900, 4650], 'eh': [610, 2330, 2990, 4000, 4700],
              'm': [300, 1150, 2600, 3800, 4500]},
}
BW = {'man': [90, 110, 170, 250, 300], 'woman': [110, 130, 190, 280, 340]}
F0 = {'man': 1.0, 'woman': 1.85}     # a woman's cry sits near an octave over a man's; strained grunts both well over speech


def _jit(rng, v, frac):
    return v * (1 + frac * (2 * rng.random() - 1))


def grunt(who, k):
    """A short grunt on a hit (0.14 to 0.3 s): the air knocked out of him. Three shapes over the takes: 'uh!' (open), 'hnh' (closed
    mouth, the nose), 'agh' (open and rough). Seeded by who and k."""
    rng = np.random.default_rng(1000 + 97 * k + (0 if who == 'man' else 500))
    V, B, m = VOW[who], BW[who], F0[who]
    shape = ['uh', 'hnh', 'agh', 'uh', 'agh', 'hnh'][k % 6]
    if shape == 'hnh':
        d = _jit(rng, 0.16, 0.15)
        f0 = [(0, 150 * m), (0.03, _jit(rng, 175, 0.08) * m), (d, _jit(rng, 120, 0.08) * m)]
        fm = [[_jit(rng, f, 0.04) for f in V['m']]]
        return voice(d, f0, [(0, 0.55), (d, 0.9)], [(0, -40), (0.012, 0), (d * 0.6, -3), (d, -14)],
                     [(0, fm[0]), (d, fm[0])], [b * 1.3 for b in B], 7 + k, asppts=[(0, 0.05), (d * 0.7, 0.12), (d, 0.5)],
                     zero=(_jit(rng, 750, 0.1), 200), jitter=0.015, shimmer=0.08)
    vow = 'uh' if shape == 'uh' else 'ah'
    d = _jit(rng, 0.22 if shape == 'uh' else 0.28, 0.15)
    pk = _jit(rng, 215 if shape == 'uh' else 235, 0.1) * m
    f0 = [(0, pk * 0.78), (_jit(rng, 0.04, 0.3), pk), (d * 0.7, pk * 0.66), (d, pk * 0.55)]
    fa = [_jit(rng, f, 0.05) for f in V[vow]]; fb = [f * (0.88 if j == 0 else 0.97) for j, f in enumerate(fa)]   # the jaw closing
    sub = [(0, 0), (0.02, 0.25 if shape == 'uh' else 0.5), (d * 0.5, 0.15), (d, 0)]
    return voice(d, f0, [(0, 0.5), (d * 0.5, 0.8), (d, 1.4)], [(0, -40), (0.008, -6), (0.02, 0), (d * 0.55, -4), (d, -16)],
                 [(0, fa), (d, fb)], B, 11 + k, asppts=[(0, 0.04), (d * 0.6, 0.1), (d, 0.45)], sub=sub,
                 jitter=0.012 if shape == 'uh' else 0.025, shimmer=0.07)


def groan(who, k):
    """A heavy hit's cry (0.45 to 0.8 s): high at the blow, falling, the voice breaking (subharmonics), the folds letting go into
    fry at the end, breath out. Seeded."""
    rng = np.random.default_rng(2000 + 131 * k + (0 if who == 'man' else 700))
    V, B, m = VOW[who], BW[who], F0[who]
    d = _jit(rng, 0.62, 0.2)
    pk = _jit(rng, 270, 0.1) * m
    f0 = [(0, pk * 0.8), (0.05, pk), (0.14, pk * 0.92), (d * 0.6, pk * 0.55), (d, pk * 0.42)]
    va, vb = ('ah', 'uh') if k % 2 == 0 else ('eh', 'ah')
    fa = [_jit(rng, f, 0.05) for f in V[va]]; fb = [_jit(rng, f, 0.04) for f in V[vb]]; fc = [f * (0.85 if j == 0 else 0.98) for j, f in enumerate(fb)]
    sub = [(0, 0), (0.06, _jit(rng, 0.55, 0.3)), (0.25, 0.35), (d * 0.7, 0.1), (d, 0)]
    return voice(d, f0, [(0, 0.55), (0.2, 0.75), (d * 0.7, 1.4), (d, 2.2)],
                 [(0, -40), (0.01, -4), (0.04, 0), (0.25, -3), (d * 0.75, -9), (d, -22)],
                 [(0, fa), (d * 0.45, fb), (d, fc)], [b * 1.15 for b in B], 31 + k,
                 asppts=[(0, 0.05), (d * 0.5, 0.12), (d, 0.6)], sub=sub, jitter=0.03, shimmer=0.09, fry_from=d * 0.78,
                 fry_f0=_jit(rng, 55, 0.2) * (1.3 if who == 'woman' else 1.0))


def throat(length_cm, n=5):
    """A tube closed at the folds and open at the mouth: F_n = (2n - 1) c / 4L."""
    return [(2 * i - 1) * 34300.0 / (4 * length_cm) for i in range(1, n + 1)]


def beast(kind, k):
    """A struck beast: a dog's yelp (a coyote's, a wolf's), a big cat's snarl, a big beast's bellow (a hog's, a bear's, a bull's).
    Seeded; no animal recorded for it either."""
    rng = np.random.default_rng(3000 + 53 * k + {'canine': 0, 'cat': 300, 'big': 600}[kind])
    if kind == 'canine':
        d = _jit(rng, 0.2, 0.2); pk = _jit(rng, 1050, 0.12)
        F = [_jit(rng, f, 0.06) for f in throat(12)]
        y = voice(d, [(0, pk * 0.5), (0.035, pk), (d * 0.6, pk * 0.72), (d, pk * 0.5)], [(0, 0.7), (d, 1.0)],
                  [(0, -40), (0.006, 0), (d * 0.6, -4), (d, -20)], [(0, F), (d, [f * 0.92 for f in F])], [140, 180, 240, 300, 380],
                  41 + k, asp=0.05, jitter=0.008, shimmer=0.05)
        if k % 2 == 1:   # yi-yi: a second, lower and shorter, right behind it
            y2 = voice(d * 0.6, [(0, pk * 0.45), (0.02, pk * 0.8), (d * 0.6, pk * 0.45)], [(0, 0.8), (d * 0.6, 1.1)],
                       [(0, -40), (0.006, -3), (d * 0.6, -22)], [(0, F), (d * 0.6, F)], [140, 180, 240, 300, 380], 61 + k, asp=0.06)
            y = np.concatenate([y, np.zeros(int(0.03 * SR), dtype=np.float32), y2 * 0.7])
        return y
    if kind == 'cat':
        d = _jit(rng, 0.34, 0.2); pk = _jit(rng, 330, 0.15)
        F = [_jit(rng, f, 0.06) for f in throat(16)]
        return voice(d, [(0, pk * 0.7), (0.05, pk), (d, pk * 0.6)], [(0, 0.7), (d, 1.6)], [(0, -40), (0.01, 0), (d * 0.6, -5), (d, -20)],
                     [(0, F), (d, [f * 0.95 for f in F])], [200, 260, 320, 400, 480], 81 + k,
                     asppts=[(0, 0.4), (d * 0.5, 0.6), (d, 1.0)], sub=[(0, 0.6), (d, 0.4)], jitter=0.05, shimmer=0.12)
    d = _jit(rng, 0.42, 0.2); pk = _jit(rng, 95, 0.15)
    F = [_jit(rng, f, 0.06) for f in throat(30)]
    return voice(d, [(0, pk * 0.85), (0.06, pk), (d, pk * 0.62)], [(0, 0.6), (d, 1.5)], [(0, -40), (0.012, 0), (d * 0.6, -4), (d, -18)],
                 [(0, F), (d, [f * 0.93 for f in F])], [180, 220, 280, 340, 400], 101 + k,
                 asppts=[(0, 0.25), (d, 0.7)], sub=[(0, 0.7), (d * 0.5, 0.8), (d, 0.5)], jitter=0.06, shimmer=0.14)


if __name__ == '__main__':
    import soundfile as sf
    out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/claude-0/made_voice'
    os.makedirs(out, exist_ok=True)
    for who in ('man', 'woman'):
        for k in range(6): sf.write(os.path.join(out, 'grunt_%s_%d.wav' % (who, k)), grunt(who, k), SR)
        for k in range(3): sf.write(os.path.join(out, 'groan_%s_%d.wav' % (who, k)), groan(who, k), SR)
    for kind in ('canine', 'cat', 'big'):
        for k in range(3): sf.write(os.path.join(out, 'beast_%s_%d.wav' % (kind, k)), beast(kind, k), SR)
    print('wrote', out)
