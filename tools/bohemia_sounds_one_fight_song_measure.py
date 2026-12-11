#!/usr/bin/env python3
"""
BOHEMIA - ONE FIGHT SONG: WHICH OF HIS NINE IS THE MOST TENSE IN A FIGHT (SOUNDS NINE 12/11/26; VAMILY rule 587(c)(e)).

Paolo 12/7: 'we need one morbid sounding, realistic, like if you don't succeed you're gonna get your limbs chopped off... it's gonna be
a variation of one of the early songs that I liked that are kind of stressful sounding.' Rule 587(c): the remake is of the one of his nine
(10/25) 'whose fight level already sounds most tense'; 587(e): until it is made, that one plays every fight.

THE MEASURE, on the two levels a fight plays (level 2 their turn, level 3 his turn), each decoded whole at 44.1 kHz mono:
  DARK      the spectral centre (Hz) and the share of the energy over 2 kHz: the lower, the darker (a bright lead lifts both).
  WEIGHT    the share of the energy under 200 Hz: drums and drone down low, where the body feels it.
  KEY       read from his own row in the alpha (scale steps over the root): a flat second (one semitone over the root, the
            Phrygian/Locrian sound) +1, a tritone (six semitones) +1, a minor third +0.5, a major third -1. Never resolves = tense.
  PULSE     how hard the beat hits: the mean onset strength on the beat over the mean off it (a heartbeat reads high).
  TENSION   the sum of each song's z-score on four of them (dark centre, little over 2 kHz, low weight, pulse), plus KEY.
  The top of the table is the song rule 587 remakes. Readings frozen in records/sounds_nine_12_11/the_nine_in_a_fight.json.

  python3 tools/bohemia_sounds_one_fight_song_measure.py            # the table
  python3 tools/bohemia_sounds_one_fight_song_measure.py --write    # the table, and the readings into the file
  python3 tools/bohemia_sounds_one_fight_song_measure.py --json     # the readings, for gates/one_fight_song_gate.js
"""
import json, os, re, subprocess, sys
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = lambda *a: os.path.join(ROOT, *a)
NINE = ['THE VAULT', 'GHOST IN THE GRID', 'SLOW BLEED', 'SATELLITE PRAYER', 'SLOW CREEP', 'THE PIT BOSS IS GONE',
        'THE ORGAN IN THE DROWNED CHAPEL', 'CAMPFIRE CONFESSION', 'REPO MAN']
OUT = P('records', 'sounds_nine_12_11', 'the_nine_in_a_fight.json')
SR = 44100


def slug(n): return re.sub(r'[^a-z0-9]+', '_', n.lower()).strip('_')


def pcm(path):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', 'pipe:1'],
                       capture_output=True, stdin=subprocess.DEVNULL, check=True)
    return np.frombuffer(r.stdout, dtype=np.float32).astype(np.float64)


def spectrum(x):
    n = 8192
    w = np.hanning(n)
    acc = np.zeros(n // 2 + 1)
    for i in range(0, len(x) - n, n // 2):
        acc += np.abs(np.fft.rfft(x[i:i + n] * w)) ** 2
    f = np.fft.rfftfreq(n, 1 / SR)
    return f, acc


def pulse(x):
    """the mean onset strength on the beat (every 0.5 s from the file's own first onset) over the mean off it"""
    hop = 441  # 10 ms
    fr = np.array([np.sqrt(np.mean(x[i:i + hop] ** 2) + 1e-12) for i in range(0, len(x) - hop, hop)])
    on = np.maximum(0, np.diff(np.log(fr + 1e-9)))
    beat = 50  # 0.5 s in 10 ms frames
    # the phase: the songs are booked from 0.05 s, the encoder's delay is a few ms: fold and take the strongest phase
    fold = np.array([on[p::beat].mean() for p in range(beat)])
    p = int(np.argmax(fold))
    onb = on[p::beat].mean()
    off = np.delete(on, np.arange(p, len(on), beat)).mean()
    return float(onb / (off + 1e-9))


def row(n, alpha):
    m = re.search(r"\{n:'" + re.escape(n) + r"',[^\n]*?scale:\[([^\]]*)\]", alpha)
    return [int(v) for v in m.group(1).split(',')] if m else []


def key_score(sc):
    k = 0.0
    if 1 in sc: k += 1
    if 6 in sc: k += 1
    if 3 in sc: k += 0.5
    if 4 in sc: k -= 1
    return k


def measure():
    alpha = open(P('slices', 'BOHEMIA_ALPHA_0_9.html'), encoding='utf-8').read()
    R = []
    for n in NINE:
        d = P('slices', 'vote', 'songs', 'three_levels', slug(n))
        rd = {'name': n, 'scale': row(n, alpha)}
        cs, over, low, pu = [], [], [], []
        for lv in (2, 3):
            x = pcm(os.path.join(d, 'level_%d.mp3' % lv))
            f, S = spectrum(x)
            tot = S.sum() + 1e-30
            cs.append(float((f * S).sum() / tot))
            over.append(float(10 * np.log10(S[f >= 2000].sum() / tot + 1e-30)))
            low.append(float(S[f < 200].sum() / tot))
            pu.append(pulse(x))
        rd.update({'centre_hz': round(float(np.mean(cs)), 1), 'over_2k_db': round(float(np.mean(over)), 2),
                   'under_200': round(float(np.mean(low)), 3), 'pulse': round(float(np.mean(pu)), 3), 'key': key_score(rd['scale'])})
        R.append(rd)
    z = lambda k, sign: (lambda v: [sign * (a - np.mean(v)) / (np.std(v) + 1e-9) for a in v])([r[k] for r in R])
    zs = [z('centre_hz', -1), z('over_2k_db', -1), z('under_200', 1), z('pulse', 1)]
    for i, r in enumerate(R):
        r['tension'] = round(float(sum(zz[i] for zz in zs) + r['key']), 2)
    R.sort(key=lambda r: -r['tension'])
    return {'made': '12/11', 'rule': 587, 'levels': [2, 3], 'songs': R, 'most_tense': R[0]['name']}


def main():
    if '--json' in sys.argv and os.path.exists(OUT) and '--fresh' not in sys.argv:
        print(open(OUT).read()); return
    M = measure()
    if '--json' in sys.argv:
        print(json.dumps(M)); return
    print('%-33s %6s %8s %8s %6s %5s %8s' % ('SONG (his nine, the fight levels)', 'KEY', 'CENTRE', 'OVER 2K', 'LOW', 'PULSE', 'TENSION'))
    for r in M['songs']:
        print('%-33s %6.1f %7.0fHz %7.1fdB %6.3f %5.2f %8.2f' % (r['name'], r['key'], r['centre_hz'], r['over_2k_db'], r['under_200'], r['pulse'], r['tension']))
    print('MOST TENSE: ' + M['most_tense'])
    if '--write' in sys.argv:
        os.makedirs(os.path.dirname(OUT), exist_ok=True)
        json.dump(M, open(OUT, 'w'), indent=1)
        print('wrote ' + os.path.relpath(OUT, ROOT))


if __name__ == '__main__':
    main()
