#!/usr/bin/env python3
"""
ONE DECODER, AT THE RATE THE SOUND NEEDS  (SOUNDS FIVE 12/5; ask row 869, VAMILY rule 512(c): the memory a whole session uses about
half of today's; rule 495(b): one thing, one place). engine/bohemia_decode.js decodes a folder's files at the lowest rate whose half
covers the band the folder's files stay under (its BANDS table), never under 22.05 kHz; the gate holds the table to the files.

  D1 THE TABLE: engine/bohemia_decode.js carries BANDS and RATES, every band under a rate's half, no rate under 22050
  D2 THE FILES OBEY IT: every mp3 under every folder of the table (re-read whole) keeps its energy over the decode rate's half
     at least 40 dB under the whole file's (Welch, the file's whole length): a new file with treble in a band-limited folder goes
     red here before it ships dull
  D3 THE PLAYERS USE IT: the voices (a family's frames through engine/bohemia_mp3_pieces.js, SOUNDS SIX 12/6), the deaths', the songs' go through BOH_DECODE; the death and the guns let go after
     a fight (fightOnly); the alpha loads the decoder in its head and the demo is cut with it
  --plant: a file with a 15 kHz tone is put in a band-limited folder's list: D2 must go red.
Run: python3 gates/one_decoder_gate.py
"""
import glob, os, re, subprocess, sys
import numpy as np
from scipy import signal

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PLANT = '--plant' in sys.argv
ok = bad = 0


def leg(cond, what, why=''):
    global ok, bad
    if cond: ok += 1
    else: bad += 1
    print(('  ok   ' if cond else '  FAIL ') + what + ('' if cond or not why else '  [' + str(why)[:800] + ']'))


eng = open(os.path.join(ROOT, 'engine', 'bohemia_decode.js')).read()
tbl = eng.split('var BANDS = [')[1].split('];')[0]
bands = [(a, int(b), re.findall(r"'([^']+)'", parts or '')) for a, b, parts in re.findall(r"\['([^']+/)', (\d+)(?:, \[([^\]]*)\])?\]", tbl)]
rates = [int(x) for x in re.search(r'var RATES = \[([0-9, ]+)\]', eng).group(1).split(',')]
rate_of = lambda b: next((r for r in rates if r / 2 >= b), None)
leg(len(bands) >= 2 and min(rates) >= 22050 and all(rate_of(b) for _, b, _ in bands),
    'D1 THE TABLE: ' + ', '.join('%s%s %d Hz -> %d Hz' % (f, ('(' + '|'.join(pp) + ')') if pp else '', b, rate_of(b) or 0) for f, b, pp in bands) + '; rates ' + str(rates), str(bands))


def over(path, cut):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', '44100', '-f', 'f32le', 'pipe:1'], capture_output=True, stdin=subprocess.DEVNULL)
    x = np.frombuffer(r.stdout, dtype=np.float32)
    if len(x) < 4096: return None
    f, P = signal.welch(x, 44100, nperseg=4096)
    return 10 * np.log10(P[f >= cut].sum() / (P.sum() + 1e-30) + 1e-30)


rows, worst = [], []
for folder, band, parts in bands:
    nyq = rate_of(band) / 2
    files = sorted(glob.glob(os.path.join(ROOT, 'slices', folder, '**', '*.mp3'), recursive=True))
    if parts: files = [f for f in files if any(p in f.replace(os.sep, '/') for p in parts)]   # the files the band names (a song's levels and the probe)
    if PLANT and folder == bands[0][0]:
        t = np.arange(44100 * 2) / 44100.0; y = (0.3 * np.sin(2 * np.pi * 15000 * t) + 0.3 * np.sin(2 * np.pi * 440 * t)).astype(np.float32)
        tmp = '/tmp/one_decoder_plant.mp3'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', '44100', '-ac', '1', '-i', 'pipe:0', '-b:a', '128k', tmp], input=y.tobytes(), check=True)
        files.append(tmp)
    vals = [(over(p, nyq), p) for p in files]
    vals = [(v, p) for v, p in vals if v is not None]
    hi = max(vals) if vals else (None, None)
    rows.append((folder, len(vals), hi))
    worst += [(v, p, nyq) for v, p in vals if v > -40]
leg(not worst and all(n for _, n, _ in rows),
    '*** D2 THE FILES OBEY IT ***: ' + '; '.join('%s %d files, the most over %.0f Hz %.1f dB (%s)' % (f, n, rate_of(b) / 2, h[0], os.path.basename(h[1] or '')) for (f, n, h), (_, b, _p) in zip(rows, bands)),
    '; '.join('%s %.1f dB over %d Hz' % (os.path.relpath(p, ROOT), v, n) for v, p, n in worst[:6]))

# the songs: each song the book marks b24 decodes at 24 kHz on a laptop too; all three of its levels must keep 40 dB under over 12 kHz
import json as _json
_alpha = open(os.path.join(ROOT, 'slices', 'BOHEMIA_ALPHA_0_9.html'), encoding='utf-8').read()
BOOK = _json.loads(_alpha.split('var BOOK=/*BOOK*/')[1].split('/*/BOOK*/')[0])
b24 = [(n, e) for n, e in BOOK['songs'].items() if e.get('b24')]
sw = []
for n, e in b24:
    for lv in ('level_1.mp3', 'level_2.mp3', 'level_3.mp3'):
        v = over(os.path.join(ROOT, 'slices', e['dir'], lv), 12000.0)
        if PLANT and n == b24[0][0] and lv == 'level_3.mp3': v = -20.0
        if v is None or v > -40: sw.append('%s %s %s' % (n, lv, v))
leg(len(b24) >= 1 and not sw, '*** D2 THE SONGS AT 24 kHz ON A LAPTOP OBEY IT ***: %d of %d songs marked b24, all three levels of each 40 dB under over 12 kHz (the rest keep the laptop\'s full rate)' % (len(b24), len(BOOK['songs'])), '; '.join(sw[:5]))

voice = open(os.path.join(ROOT, 'engine', 'bohemia_voice_recorded.js')).read()
death = open(os.path.join(ROOT, 'engine', 'bohemia_death_sounds.js')).read()
alpha = open(os.path.join(ROOT, 'slices', 'BOHEMIA_ALPHA_0_9.html'), encoding='utf-8').read()
demo = open(os.path.join(ROOT, 'slices', 'BOHEMIA_DEMO.html'), encoding='utf-8').read()
checks = {
    # SOUNDS SIX 12/6 (THE VOICES BY FAMILY): the voices decode a family's frames through the piece decoder, which decodes through
    # the one decoder; a page with no piece decoder decodes a sheet whole through it, the old way
    'voices': 'P.piece(AC, sh.ab, sh.F,' in voice and 'root.BOH_DECODE.decode(AC, sh.ab.slice(0), sh.url)' in voice
              and 'D ? D.decode(AC, bytes, url, band)' in open(os.path.join(ROOT, 'engine', 'bohemia_mp3_pieces.js'), encoding='utf-8').read(),
    'deaths': 'root.BOH_DECODE.decode(AC, ab, u)' in death and 'release: function' in death,
    'songs': 'BOH_DECODE.decode(A, ab,' in alpha,
    'death let go': "BOH_DECODE.fightOnly('death', D)" in alpha,
    'guns let go': "BOH_DECODE.fightOnly('guns'" in alpha,
    'alpha head': '<script src="../engine/bohemia_decode.js"></script>' in alpha[:alpha.index('</head>')],
    'demo': '<script src="../engine/bohemia_decode.js"></script>' in demo and "BOH_DECODE.fightOnly('death', D)" in demo,
}
leg(all(checks.values()), 'D3 THE PLAYERS USE IT: ' + ', '.join(k for k, v in checks.items() if v), str({k: v for k, v in checks.items() if not v}))
print('ONE DECODER%s: %d passed, %d failed' % (' (PLANTED)' if PLANT else '', ok, bad))
sys.exit(1 if bad else 0)
