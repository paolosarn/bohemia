#!/usr/bin/env python3
"""
BOHEMIA - EVERY BEAST HE HITS CRIES OUT, EACH ITS OWN (SOUNDS SEVEN 12/7/26; VAMILY rule 575, Paolo 12/7: 'The enemies and the
animals that I hit also have to make noise too when I hit them, dumbass.'). Research and design first (rule 556):
records/BOHEMIA_SOUNDS_SEVEN_EVERY_BLOW_CRIES_OUT_12_7_26.md.

MEASURED BEFORE (tools/bohemia_sounds_seven_struck_probe.js, the demo through its own fight door, a phone and a laptop): every beast
he struck shared one of three MADE throats (hurt_canine, hurt_cat, hurt_big: a model of a throat, no animal recorded), a mammoth and
a goat the same bellow, a teratorn a dog's yelp; and every cry, a man's too, played 10 to 12 dB under the blow, 35 ms into it (inside
its tail), pushed 'over there' (-4 dB and the top cut at 5.2 kHz): masked under the blow and the fight's music, silent in his hands.

THIS MAKES each beast family's own cry from REAL RECORDINGS of real animals (ESC-50's CC0 clips, frozen in the repo's bank:
tools/bohemia_from_a_recording_sources.json; nothing synthesized, no noise generator), cut and shaped the tape way (the same stages as
every other fight sound: tools/bohemia_sounds_the_punch.py hit/span/glide/mix/finish, imported, never copied):
  three HURT takes by how hard it landed (0 a graze: short and higher; 1 a hit; 2 a heavy blow: longer, rough) and one DEATH take
  (the killing blow: the cry drawn out as the tape under it dies, slowing and falling, analog horror at the source, 9/20).
The real animal under each (Battle Brothers first, rule 499(h): every actor type its own DamageReceived and Death sounds; the real
animal second: what it really sounds like hurt):
  wolf      a dire wolf's 'ki-yi': a big dog's bark attack lifted into a yelp and falling, doubled on a heavy blow (dogs and wolves yelp)
  coyote    a coyote's yips: a smaller dog's bark quickened and thinned
  hyena     a hyena's giggle: a bark's attack cut into four to six grains, each higher (hyenas 'giggle' when hurt or beaten)
  dog       a war dog: a real big dog's yelp, its own pitch
  puma      a mountain lion's scream: a real cat's long yowl, slowed a little (pumas scream; they cannot roar)
  sabre     a sabre-tooth: the cat slowed to a deep snarl with a cow's chest under it
  lion      an American lion: the cat slowed to a grunting roar, a hog's grunts in its chest (lions grunt into a roar)
  cheetah   an American cheetah: a cat's short high call, a chirp (cheetahs chirp and yelp; they cannot roar)
  jaguar    a jaguar's 'saw': the cat slowed and cut into rasps, in and out
  hog       a feral hog: a real pig's squeal (pigs squeal hardest of all when hurt)
  bear      a short-faced bear: the pig's squeal slowed into a bawl, a cow's bellow under it (a bear in pain bawls)
  sloth     a ground sloth: a cow slowed and muffled with a hog's grunt, the biggest, lowest groan
  bull      a feral bull, a long-horned bison: a real cow's bellow, rough
  bison     an ancient bison: the cow lowered to a grunt, a hog's grunt in it (bison grunt more than they moo)
  ox        a shrub ox: the higher cow, short
  camel     a camelops: the cow slowed, a hog's grunts gurgling in it (camels groan and gurgle)
  horse     an Ice Age horse: a pig's squeal pinched nasal (a horse kicked squeals); its death a rooster's crow slowed into a whinny
  burro     a stilt-legged horse (a burro): a bray, the squeal and the cow in turn (hee-haw)
  llama     a large-headed llama: the cat's call pulsing (a llama's alarm)
  goat      Harrington's goat: the cat's call slowed with a goat's quaver in it (a bleat)
  mammoth   a Columbian mammoth: the rooster's crow slowed into a brass trumpet, a cow's rumble under it (elephants trumpet)
  teratorn  a teratorn, the condor's giant cousin: a crow's caw slowed into a croak, a cat's real hiss (vultures and condors have
            no song: they hiss and grunt)

  python3 tools/bohemia_sounds_the_beasts_cry.py           # renders slices/fight_cries/cries.mp3, manifest.json and index.json
  python3 tools/bohemia_sounds_the_beasts_cry.py --check   # re-reads the files: every family, every take, the levels, the kinds
"""
import json, os, subprocess, sys, tempfile
import numpy as np
import soundfile as sf

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bohemia_from_a_recording as FR          # noqa: E402  (the stages)
import bohemia_sounds_the_punch as PU          # noqa: E402  (hit, span, glide, mix, finish: one cut, one place)

ROOT, SR = FR.ROOT, FR.SR
OUT = os.path.join(ROOT, 'slices', 'fight_cries')
GAP = 0.12        # s of silence between takes
LEAD = 0.25       # s of digital silence at the head (the piece decoder finds the file's first sound after it)
SRC = FR.load_sources()

# ---- THE REAL RECORDINGS (ESC-50, CC0, each in the bank as FLAC; tools/bohemia_from_a_recording_sources.json) ---------------------
DOG_DEEP, DOG_CLOSE, DOG_HIGH, DOG_YARD, DOG_NEAR = '1-59513-A-0', '5-231762-A-0', '4-199261-A-0', '4-207124-A-0', '2-117271-A-0'
CAT_MEOW, CAT_YOWL, CAT_HISS = '3-146972-A-5', '4-133047-C-5', '4-133047-B-5'
SQUEAL, SQUEAL_LONG, SQUEAL_B, GRUNTS = '1-260640-A-2', '1-260640-C-2', '1-260640-B-2', '4-132383-B-2'
COW_LOW, COW_HIGH = '5-194899-B-3', '5-194899-C-3'
CROW, ROOSTER = '4-188287-A-9', '4-170078-A-1'

hit, span, glide, mix, finish = PU.hit, PU.span, PU.glide, PU.mix, PU.finish


def trem(x, hz, depth):
    """A pulse in the level (a llama's alarm, a whinny's flutter): the take times a slow wave."""
    t = np.arange(len(x)) / SR
    return (x * (1.0 - depth * 0.5 * (1.0 + np.sin(2 * np.pi * hz * t)))).astype(np.float32)


def vib(x, hz, depth):
    """A quaver in the pitch (a goat's bleat): a time-varying resample, the tape's own wow pushed until it bleats."""
    n = len(x); t = np.arange(n) / SR
    rate = 1.0 + depth * np.sin(2 * np.pi * hz * t)
    pos = np.cumsum(rate) - rate[0]; pos = pos[pos < n - 1]
    return np.interp(pos, np.arange(n), x).astype(np.float32)


def grains(src, rates, every, dur, k0=0, jump=6):
    """A run of short cuts of one real call, each at its own speed, every `every` s (a hyena's giggle, a jaguar's saw)."""
    return mix([(hit(src, k0 + i, dur, spd=r, jump=jump), i * every, -1.5 * (i % 2)) for i, r in enumerate(rates)])


def rough(x, drive): return FR.saturate(x, drive)


def cut(src, a, d, spd=1.0, fi=0.006, fo=0.06):
    """d seconds as HEARD (after the speed change) of a real call from a, so a slowed animal is never longer than its beat allows."""
    return span(src, a, a + d * spd, spd=spd, fi=fi, fo=fo)


def capped(x, d):
    """Never longer than d s: the tail faded in its last 60 ms (a cry's length is the fight's rhythm: a hurt cry inside two beats)."""
    n = int(d * SR)
    if len(x) <= n: return x
    y = x[:n].copy(); fo = int(0.06 * SR); y[-fo:] *= np.linspace(1, 0, fo, dtype=np.float32)
    return y


def dying(x, r0=1.0, r1=0.5):
    """THE KILLING BLOW: the cry drawn out as the tape under it dies (its speed falling from r0 to r1), fading out."""
    y = glide(x, r0, r1)
    n = len(y); y = y * np.linspace(1.0, 0.25, n, dtype=np.float32) ** 0.8
    return y.astype(np.float32)


# ---- THE FAMILIES: hurt(k) for k = 0 (a graze), 1 (a hit), 2 (a heavy blow); death() ------------------------------------------
def wolf_hurt(k):
    y = glide(hit([DOG_DEEP, DOG_CLOSE, DOG_DEEP][k], k, [0.12, 0.15, 0.17][k], jump=6), [1.45, 1.38, 1.3][k], 1.0)
    if k == 2: y = mix([(y, 0.0, 0), (glide(hit(DOG_DEEP, 3, 0.13, jump=6), 1.42, 0.95), 0.17, -2), (hit(DOG_DEEP, 1, 0.16, spd=0.72, jump=6), 0.0, -9)])
    return finish(y, lo=180, hi=8500)
def wolf_death(): return finish(mix([(glide(hit(DOG_DEEP, 0, 0.14, jump=6), 1.4, 1.0), 0.0, 0), (glide(hit(DOG_DEEP, 2, 0.14, jump=6), 1.35, 0.95), 0.2, -2),
                                     (dying(span(DOG_DEEP, 0.84, 1.25, spd=1.1), 1.15, 0.45), 0.42, -1)]), lo=120, hi=8000)
def coyote_hurt(k):
    y = glide(hit(DOG_HIGH, k, [0.09, 0.11, 0.12][k], jump=6), [1.75, 1.7, 1.6][k], 1.2)
    if k >= 1: y = mix([(y, 0.0, 0), (glide(hit(DOG_HIGH, k + 2, 0.09, jump=6), 1.8, 1.25), [0.12, 0.11][k - 1], -3)])
    if k == 2: y = mix([(y, 0.0, 0), (glide(hit(DOG_HIGH, 5, 0.09, jump=6), 1.85, 1.3), 0.23, -5)])
    return finish(y, lo=380, hi=9000)
def coyote_death(): return finish(mix([(glide(hit(DOG_HIGH, 0, 0.1, jump=6), 1.75, 1.2), 0.0, 0), (glide(hit(DOG_HIGH, 1, 0.1, jump=6), 1.7, 1.15), 0.13, -2),
                                       (dying(hit(DOG_HIGH, 2, 0.2, jump=6), 1.6, 0.55), 0.27, -1)]), lo=300, hi=9000)
def hyena_hurt(k):
    n = [3, 4, 6][k]
    return finish(grains(DOG_HIGH, [1.45 + 0.09 * i for i in range(n)], 0.085, 0.06, k0=k), lo=350, hi=9000)
def hyena_death(): return finish(mix([(grains(DOG_HIGH, [1.7 - 0.08 * i for i in range(7)], 0.095, 0.065), 0.0, 0),
                                      (dying(hit(DOG_HIGH, 3, 0.22, jump=6), 1.3, 0.5), 0.68, -2)]), lo=250, hi=9000)
def dog_hurt(k):
    y = glide(hit([DOG_CLOSE, DOG_YARD, DOG_CLOSE][k], k, [0.1, 0.14, 0.16][k], jump=6), [1.3, 1.25, 1.2][k], 1.0)
    if k == 2: y = mix([(y, 0.0, 0), (glide(hit(DOG_CLOSE, 2, 0.12, jump=6), 1.3, 0.95), 0.16, -2)])
    return finish(y, lo=200, hi=8500)
def dog_death(): return finish(mix([(glide(hit(DOG_CLOSE, 0, 0.14, jump=6), 1.3, 1.0), 0.0, 0), (dying(span(DOG_CLOSE, 0.31, 0.76, spd=1.05), 1.1, 0.5), 0.18, -1)]), lo=150, hi=8000)

def puma_hurt(k):
    a, b = 1.28, 1.28 + [0.28, 0.48, 0.8][k]
    y = span(CAT_YOWL, a, b, spd=[0.92, 0.85, 0.8][k], fi=0.004, fo=0.06)
    if k == 2: y = mix([(y, 0.0, 0), (span(CAT_HISS, 2.43, 2.9, spd=0.9, fi=0.01, fo=0.08), 0.05, -6)])
    return finish(y, lo=200, hi=8500)
def puma_death(): return finish(mix([(dying(span(CAT_YOWL, 1.28, 2.32, spd=0.85, fi=0.004, fo=0.1), 1.0, 0.5), 0.0, 0)]), lo=150, hi=8000)
def sabre_hurt(k):
    y = mix([(span(CAT_MEOW, 0.17, 0.17 + [0.22, 0.34, 0.54][k], spd=[0.5, 0.44, 0.4][k], fi=0.004, fo=0.06), 0.0, 0),
             (span(COW_LOW, 0.32, 0.32 + [0.25, 0.4, 0.6][k], spd=0.55, fi=0.02, fo=0.08), 0.01, -9)])
    return finish(rough(y, [1.4, 1.8, 2.4][k]), lo=55, hi=7000)
def sabre_death(): return finish(mix([(dying(span(CAT_MEOW, 0.17, 0.71, spd=0.42, fi=0.004, fo=0.1), 1.0, 0.55), 0.0, 0),
                                      (dying(span(COW_LOW, 0.32, 1.1, spd=0.5, fi=0.02, fo=0.1), 1.0, 0.6), 0.02, -8)]), lo=50, hi=7000)
def lion_hurt(k):
    y = mix([(hit(GRUNTS, k, [0.14, 0.18, 0.22][k], spd=0.5, jump=6), 0.0, -2),
             (span(CAT_YOWL, 2.98, 2.98 + [0.2, 0.32, 0.48][k], spd=0.5, fi=0.01, fo=0.06), 0.05, 0)])
    return finish(rough(y, [1.3, 1.7, 2.2][k]), lo=50, hi=6500)
def lion_death(): return finish(mix([(hit(GRUNTS, 3, 0.2, spd=0.5, jump=6), 0.0, -2), (dying(span(CAT_YOWL, 2.98, 3.49, spd=0.5, fi=0.01, fo=0.1), 1.0, 0.55), 0.08, 0),
                                     (hit(GRUNTS, 4, 0.18, spd=0.45, jump=6), 0.75, -5)]), lo=45, hi=6500)
def cheetah_hurt(k):
    y = span(CAT_HISS, 1.74, 1.74 + [0.12, 0.17, 0.22][k], spd=[1.1, 1.05, 1.0][k], fi=0.003, fo=0.04)
    if k == 2: y = mix([(y, 0.0, 0), (span(CAT_HISS, 1.74, 1.92, spd=1.12, fi=0.003, fo=0.04), 0.2, -3), (span(CAT_HISS, 2.43, 2.75, spd=1.0, fi=0.01, fo=0.06), 0.05, -9)])
    return finish(y, lo=300, hi=9000)
def cheetah_death(): return finish(mix([(span(CAT_HISS, 1.74, 1.96, spd=1.08, fi=0.003, fo=0.04), 0.0, 0), (dying(span(CAT_HISS, 1.74, 1.98, spd=1.0, fi=0.003, fo=0.06), 1.0, 0.5), 0.24, -1)]), lo=250, hi=9000)
def jaguar_hurt(k):
    n = [2, 3, 4][k]
    return finish(rough(mix([(span(CAT_MEOW, 0.2, 0.36, spd=0.48 + 0.03 * (i % 2), fi=0.01, fo=0.04), i * 0.19, -1.5 * (i % 2)) for i in range(n)]), [1.4, 1.7, 2.0][k]), lo=60, hi=7000)
def jaguar_death(): return finish(mix([(span(CAT_MEOW, 0.2, 0.36, spd=0.5, fi=0.01, fo=0.04), 0.0, 0), (span(CAT_MEOW, 0.2, 0.36, spd=0.47, fi=0.01, fo=0.04), 0.27, -1),
                                       (dying(span(CAT_MEOW, 0.17, 0.71, spd=0.46, fi=0.01, fo=0.1), 1.0, 0.55), 0.56, -1)]), lo=55, hi=7000)

def hog_hurt(k):
    a = [0.0, 0.0, 0.61][k]; src = [SQUEAL, SQUEAL, SQUEAL_LONG][k]
    y = span(src, a, a + [0.24, 0.42, 0.8][k], spd=[1.04, 1.0, 0.97][k], fi=0.005, fo=0.07)
    return finish(y, lo=200, hi=9000)
def hog_death(): return finish(dying(span(SQUEAL_LONG, 0.61, 2.2, fi=0.005, fo=0.1), 1.0, 0.6), lo=150, hi=9000)
def bear_hurt(k):
    y = mix([(span(SQUEAL, 0.0, [0.3, 0.45, 0.7][k], spd=[0.52, 0.48, 0.45][k], fi=0.01, fo=0.08), 0.0, 0),
             (span(COW_LOW, 0.32, 0.32 + [0.3, 0.45, 0.7][k], spd=0.62, fi=0.02, fo=0.08), 0.02, -6)])
    return finish(rough(y, [1.5, 1.9, 2.4][k]), lo=45, hi=6000)
def bear_death(): return finish(mix([(dying(span(SQUEAL, 0.0, 1.0, spd=0.48, fi=0.01, fo=0.1), 1.0, 0.6), 0.0, 0),
                                     (dying(span(COW_LOW, 0.32, 1.29, spd=0.6, fi=0.02, fo=0.1), 1.0, 0.65), 0.03, -6)]), lo=40, hi=6000)
def sloth_hurt(k):
    y = mix([(span(COW_LOW, 1.43, 1.43 + [0.3, 0.45, 0.7][k], spd=0.55, fi=0.02, fo=0.08), 0.0, 0), (hit(GRUNTS, k + 1, 0.2, spd=0.55, jump=6), 0.0, -4)])
    return finish(FR.lp(rough(y, [1.3, 1.6, 2.0][k]), 2600), lo=40, hi=5000)
def sloth_death(): return finish(FR.lp(mix([(dying(span(COW_LOW, 1.43, 2.46, spd=0.55, fi=0.02, fo=0.12), 1.0, 0.6), 0.0, 0), (hit(GRUNTS, 5, 0.22, spd=0.5, jump=6), 0.05, -5)]), 2600), lo=35, hi=5000)

def bull_hurt(k):
    y = span(COW_LOW, 0.32, 0.32 + [0.28, 0.48, 0.85][k], spd=[0.9, 0.85, 0.8][k], fi=0.01, fo=0.08)
    return finish(rough(y, [1.6, 2.0, 2.6][k]), lo=60, hi=7000)
def bull_death(): return finish(rough(dying(span(COW_LOW, 0.32, 1.29, spd=0.82, fi=0.01, fo=0.12), 1.0, 0.55), 1.8), lo=50, hi=7000)
def bison_hurt(k):
    y = mix([(span(COW_LOW, 1.43, 1.43 + [0.2, 0.32, 0.55][k], spd=0.68, fi=0.01, fo=0.06), 0.0, 0), (hit(GRUNTS, k, 0.16, spd=0.62, jump=6), 0.0, -5)])
    return finish(rough(y, [1.5, 1.8, 2.2][k]), lo=50, hi=6500)
def bison_death(): return finish(mix([(dying(span(COW_LOW, 1.43, 2.46, spd=0.68, fi=0.01, fo=0.12), 1.0, 0.55), 0.0, 0), (hit(GRUNTS, 2, 0.16, spd=0.6, jump=6), 0.0, -5)]), lo=45, hi=6500)
def ox_hurt(k):
    y = span(COW_HIGH, 0.84, 0.84 + [0.22, 0.36, 0.6][k], spd=[0.95, 0.9, 0.86][k], fi=0.01, fo=0.06)
    return finish(rough(y, [1.4, 1.7, 2.1][k]), lo=80, hi=7500)
def ox_death(): return finish(dying(span(COW_HIGH, 0.84, 2.47, spd=0.9, fi=0.01, fo=0.12), 1.0, 0.55), lo=70, hi=7500)
def camel_hurt(k):
    y = mix([(span(COW_LOW, 0.32, 0.32 + [0.28, 0.42, 0.65][k], spd=0.74, fi=0.01, fo=0.08), 0.0, 0),
             (grains(GRUNTS, [0.8, 0.85, 0.78, 0.82][:k + 2], 0.1, 0.09, k0=k), 0.04, -4)])
    return finish(rough(y, [1.4, 1.7, 2.1][k]), lo=55, hi=6500)
def camel_death(): return finish(mix([(dying(span(COW_LOW, 0.32, 1.29, spd=0.72, fi=0.01, fo=0.12), 1.0, 0.55), 0.0, 0), (grains(GRUNTS, [0.8, 0.76, 0.72, 0.68, 0.64], 0.13, 0.1), 0.1, -5)]), lo=50, hi=6500)

def horse_hurt(k):
    y = span(SQUEAL_B, 1.63, 1.63 + [0.2, 0.34, 0.55][k], spd=[0.95, 0.92, 0.88][k], fi=0.005, fo=0.06)
    return finish(FR.lp(FR.hp(rough(y, [1.3, 1.6, 2.0][k]), 450), 5200), lo=300, hi=8000)
def horse_death(): return finish(mix([(span(SQUEAL_B, 1.63, 1.9, spd=0.9, fi=0.005, fo=0.05), 0.0, -2),
                                      (dying(trem(span(ROOSTER, 0.05, 1.49, spd=0.75, fi=0.01, fo=0.1), 9.0, 0.55), 1.0, 0.65), 0.22, 0)]), lo=200, hi=8000)
def burro_hurt(k):
    n = [1, 2, 3][k]; L = []
    for i in range(n):
        L.append((cut(SQUEAL, 0.0, 0.16, spd=0.92, fi=0.01, fo=0.04), i * 0.36, 0))
        L.append((cut(COW_HIGH, 0.9, 0.17, spd=1.25, fi=0.01, fo=0.05), i * 0.36 + 0.17, -2))
    return finish(rough(mix(L), 1.5), lo=120, hi=7500)
def burro_death(): return finish(dying(mix([(span(SQUEAL, 0.0, 0.2, spd=0.92, fi=0.01, fo=0.04), 0.0, 0), (span(COW_HIGH, 0.9, 1.12, spd=1.25, fi=0.01, fo=0.05), 0.21, -2),
                                            (span(SQUEAL, 0.25, 0.45, spd=0.85, fi=0.01, fo=0.04), 0.44, -1), (span(COW_HIGH, 1.15, 1.4, spd=1.1, fi=0.01, fo=0.08), 0.65, -3)]), 1.0, 0.6), lo=100, hi=7500)
def llama_hurt(k):
    y = trem(span(CAT_MEOW, 0.17, 0.17 + [0.3, 0.42, 0.54][k], spd=[0.82, 0.78, 0.74][k], fi=0.006, fo=0.06), 11.0, [0.35, 0.45, 0.6][k])
    if k == 2: y = mix([(y, 0.0, 0), (span(SQUEAL, 0.05, 0.22, spd=1.05, fi=0.005, fo=0.04), 0.06, -9)])
    return finish(y, lo=180, hi=8500)
def llama_death(): return finish(dying(trem(span(CAT_MEOW, 0.17, 0.71, spd=0.74, fi=0.006, fo=0.08), 11.0, 0.55), 1.0, 0.55), lo=150, hi=8500)
def goat_hurt(k):
    y = trem(vib(span(CAT_MEOW, 0.17, 0.17 + [0.3, 0.42, 0.54][k], spd=[0.66, 0.62, 0.58][k], fi=0.006, fo=0.06), 7.0, 0.035), 7.0, 0.35)
    return finish(rough(y, [1.2, 1.4, 1.8][k]), lo=150, hi=8000)
def goat_death(): return finish(dying(trem(vib(span(CAT_MEOW, 0.17, 0.71, spd=0.6, fi=0.006, fo=0.08), 6.5, 0.04), 6.5, 0.4), 1.0, 0.55), lo=120, hi=8000)
def mammoth_hurt(k):
    y = mix([(span(ROOSTER, 0.05, 0.05 + [0.32, 0.55, 0.85][k], spd=[0.6, 0.56, 0.52][k], fi=0.01, fo=0.08), 0.0, 0),
             (span(COW_LOW, 0.32, 0.32 + [0.35, 0.6, 0.9][k], spd=0.45, fi=0.03, fo=0.1), 0.02, -6)])
    return finish(rough(y, [1.4, 1.8, 2.3][k]), lo=35, hi=7000)
def mammoth_death(): return finish(mix([(dying(span(ROOSTER, 0.05, 1.49, spd=0.55, fi=0.01, fo=0.12), 1.0, 0.55), 0.0, 0),
                                        (dying(span(COW_LOW, 0.32, 1.29, spd=0.45, fi=0.03, fo=0.12), 1.0, 0.6), 0.05, -5)]), lo=30, hi=7000)
def teratorn_hurt(k):
    y = mix([(hit(CROW, k, [0.16, 0.2, 0.22][k], spd=[0.62, 0.57, 0.52][k], jump=6), 0.0, 0),
             (span(CAT_HISS, 2.43, 2.43 + [0.18, 0.28, 0.5][k], spd=0.82, fi=0.01, fo=0.06), [0.08, 0.1, 0.12][k], -3)])
    return finish(rough(y, [1.3, 1.6, 2.0][k]), lo=120, hi=8500)
def teratorn_death(): return finish(mix([(hit(CROW, 3, 0.2, spd=0.55, jump=6), 0.0, 0), (dying(span(CAT_HISS, 2.43, 3.14, spd=0.8, fi=0.01, fo=0.1), 1.0, 0.6), 0.12, -2),
                                         (dying(hit(CROW, 4, 0.22, spd=0.5, jump=6), 1.0, 0.6), 0.55, -3)]), lo=100, hi=8500)

# family -> (hurt(k), death(), the recordings it is cut from)
FAMILIES = [
    ('wolf', wolf_hurt, wolf_death, [DOG_DEEP, DOG_CLOSE]),
    ('coyote', coyote_hurt, coyote_death, [DOG_HIGH]),
    ('hyena', hyena_hurt, hyena_death, [DOG_HIGH]),
    ('dog', dog_hurt, dog_death, [DOG_CLOSE, DOG_YARD]),
    ('puma', puma_hurt, puma_death, [CAT_YOWL, CAT_HISS]),
    ('sabre', sabre_hurt, sabre_death, [CAT_MEOW, COW_LOW]),
    ('lion', lion_hurt, lion_death, [CAT_YOWL, GRUNTS]),
    ('cheetah', cheetah_hurt, cheetah_death, [CAT_HISS]),
    ('jaguar', jaguar_hurt, jaguar_death, [CAT_MEOW]),
    ('hog', hog_hurt, hog_death, [SQUEAL, SQUEAL_LONG]),
    ('bear', bear_hurt, bear_death, [SQUEAL, COW_LOW]),
    ('sloth', sloth_hurt, sloth_death, [COW_LOW, GRUNTS]),
    ('bull', bull_hurt, bull_death, [COW_LOW]),
    ('bison', bison_hurt, bison_death, [COW_LOW, GRUNTS]),
    ('ox', ox_hurt, ox_death, [COW_HIGH]),
    ('camel', camel_hurt, camel_death, [COW_LOW, GRUNTS]),
    ('horse', horse_hurt, horse_death, [SQUEAL_B, ROOSTER]),
    ('burro', burro_hurt, burro_death, [SQUEAL, COW_HIGH]),
    ('llama', llama_hurt, llama_death, [CAT_MEOW, SQUEAL]),
    ('goat', goat_hurt, goat_death, [CAT_MEOW]),
    ('mammoth', mammoth_hurt, mammoth_death, [ROOSTER, COW_LOW]),
    ('teratorn', teratorn_hurt, teratorn_death, [CROW, CAT_HISS]),
]

# every beast row the fight can field -> its family (data, not code: a new beast is given its voice here, and the gate refuses a
# beast row with none). The wiki's four the road deals, the war dogs (the goblins' and his own), bohemia_enemies.json's twenty.
KINDS = {
    'direwolf': 'wolf', 'frenzied_direwolf': 'wolf', 'wolf': 'wolf', 'goblin_wolf': 'wolf',
    'coyote': 'coyote', 'hyena': 'hyena', 'frenzied_hyena': 'hyena',
    'wardog': 'dog', 'armored_wardog': 'dog', 'warhound': 'dog', 'dog': 'dog',
    'mountain_lion': 'puma', 'sabre_tooth': 'sabre', 'american_lion': 'lion', 'american_cheetah': 'cheetah', 'pleistocene_jaguar': 'jaguar',
    'feral_hog': 'hog', 'short_faced_bear': 'bear', 'ground_sloth': 'sloth',
    'feral_bull': 'bull', 'long_horned_bison': 'bull', 'ancient_bison': 'bison', 'shrub_ox': 'ox', 'camelops': 'camel',
    'ice_age_horse': 'horse', 'stilt_legged_horse': 'burro', 'large_headed_llama': 'llama', 'harringtons_goat': 'goat',
    'columbian_mammoth': 'mammoth', 'teratorn': 'teratorn',
}
# a beast row not in KINDS (a new one, a wiki beast not fielded yet) still cries: the nearest animal by its name, read in order
GUESS = [['bear|unhold|sloth|schrat', 'bear'], ['mammoth|lindwurm|kraken', 'mammoth'], ['bull|bison|ox\\b|cow', 'bull'],
         ['camel|llama', 'camel'], ['horse|burro|donkey|stilt', 'horse'], ['hog|boar|pig', 'hog'], ['goat|sheep', 'goat'],
         ['lion|sabre|tiger', 'lion'], ['cheetah', 'cheetah'], ['jaguar|leopard', 'jaguar'], ['cat|puma|cougar|ghoul|nachzehrer|alp', 'puma'],
         ['bird|teratorn|condor|vulture|crow|serpent|spider|webknecht', 'teratorn'], ['hyena', 'hyena'], ['coyote|jackal', 'coyote'],
         ['dog|hound', 'dog'], ['.', 'wolf']]

# THE LEVEL each take is set to (its loudest 50 ms, dBFS, the gain in index.json): the blows he hears are -19 to -21 by the same
# measure (club_hit -19.5, blade -19.4, a beast's bite -20.2: tools/bohemia_sounds_seven_struck_probe.js's reading), so a graze cries
# 2.5 dB under the blow, a hit at it, a heavy blow 2 over (and the blow's tail steps back 8 dB as the cry comes: the punch player's
# NUM.DUCK_DB; level with that tail a cry was not heard, gates/every_blow_cries_out_gate.js B6); the killing blow's cry 2 dB over the old animal deaths (-19.5 by the same measure), both pushed over there by the deaths' player.
LEVEL = {0: -22.0, 1: -20.0, 2: -17.5, 'death': -17.5}
# THE LENGTH each is held to (s): a graze inside a beat's three quarters, a hit inside a beat and a half, a heavy blow two beats, the
# killing blow's cry four and a half (120 BPM: a beat is 0.5 s)
CAP = {0: 0.35, 1: 0.6, 2: 1.0, 'death': 2.2}


def loud50(y):
    w = int(0.05 * SR)
    if len(y) <= w: return 20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9)
    r = [np.sqrt((y[i:i + w] ** 2).mean()) for i in range(0, len(y) - w, w // 2)]
    return float(20 * np.log10(max(r) + 1e-9))


def onset(x, line_db=-40.0):
    a = np.where(np.abs(x) > 10 ** (line_db / 20.0))[0]
    return float(a[0] / SR) if len(a) else 0.0


def main():
    os.makedirs(OUT, exist_ok=True)
    parts = [np.zeros(int(LEAD * SR), dtype=np.float32)]; at = LEAD
    man = {'_readme': 'EVERY BEAST HE HITS CRIES OUT (SOUNDS SEVEN 12/7/26): every family\'s takes in cries.mp3 and the CC0 recordings each is cut from (tools/bohemia_sounds_the_beasts_cry.py). The game reads index.json.',
           'file': 'cries.mp3', 'families': {}, 'sources': {}}
    idx = {'_readme': 'THE BEASTS CRY (SOUNDS SEVEN 12/7/26, VAMILY rule 575): read by engine/bohemia_beast_cries.js. families[f].hurt: three takes [at_s, dur_s, db] by how hard the blow landed (a graze: the fight\'s severity under graze_under; a hit; a heavy blow: the fight\'s own heavy, ours.punch.heavy_sev); death: the killing blow\'s cry. kinds: every beast row the fight fields -> its family; guess: the nearest animal by name for a row not listed. span: the family\'s seconds in the file (it is decoded alone, only when its beast is on the board).',
           'file': 'cries.mp3', 'onset': None, 'graze_under': 0.2, 'level': {str(k): v for k, v in LEVEL.items()}, 'families': {}, 'kinds': KINDS, 'guess': GUESS}
    for fam, hurt, death, srcs in FAMILIES:
        f0 = at; takes = {'hurt': [], 'death': []}
        for k, what in [(0, 'hurt'), (1, 'hurt'), (2, 'hurt'), ('death', 'death')]:
            y = capped(hurt(k) if what == 'hurt' else death(), CAP[k])
            db = round(LEVEL[k] - loud50(y), 2)
            parts.append(y); takes[what].append([round(at, 4), round(len(y) / SR, 4), db])
            parts.append(np.zeros(int(GAP * SR), dtype=np.float32)); at += (len(y) + int(GAP * SR)) / SR
        idx['families'][fam] = dict(takes, span=[round(f0, 4), round(at - GAP, 4)])
        man['families'][fam] = {'takes': takes, 'sources': sorted(set(srcs)), 'kinds': sorted(k for k, v in KINDS.items() if v == fam)}
        for s in srcs:
            d = SRC.get(s)
            if not d or d.get('licence') != 'CC0': raise SystemExit(s + ' is not a frozen CC0 source: refused')
            man['sources'][s] = {k: d[k] for k in ('category', 'source', 'author', 'url', 'licence')}
        print('  %-9s hurt %s  death %.2f s' % (fam, ' '.join('%.2f' % t[1] for t in takes['hurt']), takes['death'][0][1]))
    allx = np.concatenate(parts)
    idx['onset'] = round(onset(allx), 4)
    with tempfile.TemporaryDirectory() as td:
        wav = os.path.join(td, 'cries.wav'); sf.write(wav, allx, SR, subtype='PCM_16')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-ac', '1', '-ar', '44100', '-b:a', '64k', os.path.join(OUT, 'cries.mp3')], check=True)
    json.dump(man, open(os.path.join(OUT, 'manifest.json'), 'w'), indent=1)
    json.dump(idx, open(os.path.join(OUT, 'index.json'), 'w'), indent=1)
    print('cries.mp3 %.1f s, %d KB, %d families' % (at, os.path.getsize(os.path.join(OUT, 'cries.mp3')) // 1024, len(FAMILIES)))


def check():
    idx = json.load(open(os.path.join(OUT, 'index.json'))); man = json.load(open(os.path.join(OUT, 'manifest.json')))
    bad = []
    with tempfile.TemporaryDirectory() as td:
        wav = os.path.join(td, 'c.wav'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(OUT, idx['file']), '-ac', '1', '-ar', str(SR), wav], check=True)
        x, _ = sf.read(wav, dtype='float32')
    for fam, F in idx['families'].items():
        if len(F['hurt']) != 3 or len(F['death']) != 1: bad.append(fam + ': takes'); continue
        for what in ('hurt', 'death'):
            for i, (t, d, db) in enumerate(F[what]):
                y = x[int(t * SR):int((t + d) * SR)] * 10 ** (db / 20.0)
                want = LEVEL['death'] if what == 'death' else LEVEL[i]
                if abs(loud50(y) - want) > 1.5: bad.append('%s %s %d at %.1f dB, wants %.1f' % (fam, what, i, loud50(y), want))
        for s in man['families'][fam]['sources']:
            if SRC.get(s, {}).get('licence') != 'CC0': bad.append(fam + ': ' + s + ' not CC0')
    missing = [k for k, f in idx['kinds'].items() if f not in idx['families']]
    print('the beasts cry: %d families, %d kinds, %s' % (len(idx['families']), len(idx['kinds']), 'OK' if not bad and not missing else 'BAD ' + '; '.join(bad + missing)))
    return not bad and not missing


if __name__ == '__main__':
    if '--check' in sys.argv: sys.exit(0 if check() else 1)
    main()
