#!/usr/bin/env python3
"""
BOHEMIA -- THE 25TH SONG, NEVER A CIRCUS (NEW SONG ONE 12/16/26; ask row 1279; VAMILY rules 488(b), 576, 664).

Paolo 12/16, on a fight's success screen after a harvest: 'my sister says this song sounds too circus shit so yeah just know that'.
THE BUFFET STILL LAYS OUT THE TRAYS (an accordion polka with a laugh for its snare) went to quarantine (BUILD 12/16a) and left the
street 24 songs, one under the hour that never repeats. Its answer: THE MAID STILL MAKES UP THE EMPTY ROOMS, made the way the
more songs were (tools/bohemia_sounds_more_songs.js). Record: records/BOHEMIA_NEW_SONG_ONE_THE_MAID_12_16_26.md.

  N1 IN EVERY PLACE: the more songs' list, the alpha's and the demo's book (its own recordings' hash), its VOTE card and the card's page
  N2 NEVER A CIRCUS, BY ITS RECIPE: no circus, toy, party or bellows lead (accordion, calliope, music box, toy piano, honky-tonk,
     kalimba, steel drum, banjo, chip...), no jug or oom-pah bass, no laugh, clap or firework among its hits, no swing, a minor key
     (the minor third, never the major third)
  N3 HEARD MINOR THROUGH A PHONE: each level's own audio, over 350 Hz, reads its own minor key first (at least 0.7), every major key
     at least 0.1 behind (the circus test is a major-key bounce; this reads what a phone plays, not what the tool says it wrote)
  N4 HEARD DARK: its reading in the dark measure (records/sounds_seven_12_07/song_readings_recorded.json) is a fresh read of its level 1
     (44.1 kHz, the first 40 s, 8192-point windows; a stale reading cannot pass it), it reads dark in
     tools/bohemia_sounds_every_song_is_dark.py, and it does not push the street brighter: its centre and its share over 2 kHz at or
     under the brightest of the other more songs still playing (the new song never widens the batch's bright edge)
  N5 THE END SCREEN PLAYS IT, HEARD (the demo, his phone upright): off the town, on the open road (no part of town asking for its own
     song, rule 237(b): the part of town cleared in the instant of the call), the rotation seeded as his phone after a long save
     (every other street song heard, this one never), the fight's own end call: the street has 25 songs or more, the transport takes
     this one from its first bar on the bar, the book switches to its level 1, and an ear on the music bus hears it: cross-correlation
     with its level 1 at least 0.6, every other street song's under 0.35, never a quarter second silent
  N6 THE PLANT: the same with this song heard last: the end screen takes another song (N5 reads the real choice)
  python3 gates/the_25th_song_never_a_circus_gate.py [--no-demo]
"""
import hashlib, json, os, re, subprocess, sys
import numpy as np
from scipy import signal

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SL = os.path.join(ROOT, 'slices')
NAME, SLUG = 'THE MAID STILL MAKES UP THE EMPTY ROOMS', 'the_maid_still_makes_up_the_empty_rooms'
DIR = os.path.join(SL, 'vote', 'songs', 'more_songs', SLUG)
CIRCUS_LEADS = {'accordion', 'accordionpush', 'concertina', 'calliope', 'musicbox', 'musicboxhi', 'toypiano', 'honkytonk', 'saloonpiano', 'countrypiano',
                'kalimba', 'kalimba2', 'steelpan', 'steeldrum', 'chip', 'gameboy', 'banjo', 'banjo5', 'banjoroll', 'banjopluck', 'popbell', 'popsynth',
                'confettipop', 'kindlingchime', 'slotwin', 'pinball', 'jugblow', 'sousaphone', 'washboard', 'washboard2', 'spoons', 'jawharp', 'mouthharp',
                'kazoo', 'whistle', 'pennywhistle', 'tinwhistle', 'piccolo', 'ocarina', 'arcade', 'skaguitar', 'skabrass', 'hurdygurdy', 'hurdy', 'marimba'}
CIRCUS_BASS = {'jugbass', 'jugblow', 'sousaphone', 'washtub', 'uprightslap', 'doghouse', 'slap'}
CIRCUS_HITS = {'22': 'clapping', '26': 'laughing', '48': 'fireworks'}
NOTES = ['A', 'A#', 'B', 'C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#']
MAJ = np.array([6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88])
MIN = np.array([6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17])
P = F = 0


def leg(ok, what, why=''):
    global P, F
    if ok: P += 1
    else: F += 1
    print(('  ok   ' if ok else '  FAIL ') + what + (('  [' + str(why)[:900] + ']') if why and not ok else ''))


def dec(p, sr):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(sr), '-f', 'f32le', 'pipe:1'], capture_output=True, check=True, stdin=subprocess.DEVNULL)
    return np.frombuffer(r.stdout, dtype=np.float32).astype(np.float64)


def key_of(x, sr, lo=350):
    n = 8192; f = np.fft.rfftfreq(n, 1 / sr); m = (f > lo) & (f < 2000)
    pc = np.round(12 * np.log2(f[m] / 440)).astype(int) % 12; c = np.zeros(12); w = np.hanning(n)
    for i in range(0, len(x) - n, n // 2): np.add.at(c, pc, np.abs(np.fft.rfft(x[i:i + n] * w))[m] ** 2)
    return sorted([(float(np.corrcoef(c, np.roll(MAJ, k))[0, 1]), NOTES[k], 'major') for k in range(12)] +
                  [(float(np.corrcoef(c, np.roll(MIN, k))[0, 1]), NOTES[k], 'minor') for k in range(12)], reverse=True)


def reading(p):
    x = dec(p, 44100)[:44100 * 40]; n = 8192; w = np.hanning(n); acc = np.zeros(n // 2 + 1)
    for i in range(0, len(x) - n, n // 2): acc += np.abs(np.fft.rfft(x[i:i + n] * w)) ** 2
    f = np.fft.rfftfreq(n, 1 / 44100); tot = acc.sum()
    return round(float((f * acc).sum() / tot)), round(float(10 * np.log10(acc[f >= 2000].sum() / tot)), 1)


def main():
    idx = json.load(open(os.path.join(SL, 'vote', 'songs', 'more_songs', 'index.json')))
    S = [s for s in idx['songs'] if s['name'] == NAME]
    # N1
    files = ('level_1.mp3', 'level_2.mp3', 'level_3.mp3', 'hit.mp3')
    v = hashlib.md5(b''.join(open(os.path.join(DIR, f), 'rb').read() for f in files)).hexdigest()[:8] if all(os.path.exists(os.path.join(DIR, f)) for f in files) else None
    books = {}
    for sh in ('BOHEMIA_ALPHA_0_9.html', 'BOHEMIA_DEMO.html'):
        t = open(os.path.join(SL, sh), encoding='utf-8').read()
        m = re.search(r'"' + re.escape(NAME) + r'":\{"dir":"[^"]*"[^}]*?"v":"([0-9a-f]{8})"', t)
        books[sh] = m.group(1) if m else None
    reg = json.load(open(os.path.join(ROOT, 'records', 'target', 'BOHEMIA_VOTE_REGISTRY.json')))
    card = next((it for it in reg['items'] if it['id'] == (S[0]['id'] if S else '')), None)
    page = os.path.join(SL, card['show']['src']) if card else ''
    pt = open(page, encoding='utf-8').read() if page and os.path.exists(page) else ''
    leg(bool(S) and v is not None and all(b == v for b in books.values()) and card is not None and card.get('kind') == 'song' and not card.get('retired')
        and ('<meta name="song" content="%s">' % SLUG) in pt and 'vote/songs/more_songs/index.json' in pt,
        '*** N1 IN EVERY PLACE *** (the list, both books at its recordings\' hash %s, its VOTE card %s and the card\'s page)' % (v, card and card['id']),
        json.dumps({'listed': bool(S), 'v': v, 'books': books, 'card': bool(card), 'page': bool(pt)}))
    # N2
    rec = json.loads(subprocess.run(['node', '-e', "const M=require(process.argv[1]);const s=M.SONGS.find(x=>x.name===process.argv[2]);console.log(JSON.stringify(s||null))",
                                     os.path.join(ROOT, 'tools', 'bohemia_sounds_more_songs.js'), NAME], capture_output=True, text=True, check=True).stdout)
    bad = []
    if rec is None: bad.append('not in the tool')
    else:
        if rec['lead'].get('voice') in CIRCUS_LEADS or rec['lead'].get('sample'): bad.append('lead ' + str(rec['lead']))
        if rec['bass'] in CIRCUS_BASS: bad.append('bass ' + rec['bass'])
        if rec.get('pad') in CIRCUS_LEADS: bad.append('pad ' + rec['pad'])
        for part, k in rec['kit'].items():
            cls = k['stem'].split('-')[-1]
            if cls in CIRCUS_HITS: bad.append(part + ' is ' + CIRCUS_HITS[cls])
        if rec.get('swing'): bad.append('swing %s' % rec['swing'])
        if 3 not in rec['mode'] or 4 in rec['mode']: bad.append('not a minor key %s' % rec['mode'])
        if re.search(r'laugh|clap|applau|polka|oom|circus|carnival|party|toy', rec['leadName'] + ' ' + rec['kitName'], re.I): bad.append('its words name a circus: ' + rec['leadName'] + ' / ' + rec['kitName'])
    leg(not bad, '*** N2 NEVER A CIRCUS, BY ITS RECIPE *** (%s; bass %s, pad %s; hits %s; swing %s; mode %s)' % (rec and rec['leadName'], rec and rec['bass'], rec and rec['pad'],
        rec and ', '.join(k['stem'] for k in rec['kit'].values()), rec and rec.get('swing', 0), rec and rec['mode']), '; '.join(bad))
    # N3
    root = NOTES[rec['root'] % 12] if rec else None
    reads = []
    for f in files[:3]:
        k = key_of(dec(os.path.join(DIR, f), 22050), 22050)
        best_major = next(x for x in k if x[2] == 'major')
        reads.append((f[:-4], k[0], best_major))
    ok3 = all(r[1][1] == root and r[1][2] == 'minor' and r[1][0] >= 0.7 and r[1][0] - r[2][0] >= 0.1 for r in reads)
    leg(ok3, '*** N3 HEARD MINOR THROUGH A PHONE *** (' + '; '.join('%s %s %s %.2f, the best major %s %.2f' % (r[0], r[1][1], r[1][2], r[1][0], r[2][1], r[2][0]) for r in reads) + ')',
        'it should read %s minor first' % root)
    # N4
    R = json.load(open(os.path.join(ROOT, 'records', 'sounds_seven_12_07', 'song_readings_recorded.json')))
    c, o = reading(os.path.join(DIR, 'level_1.mp3')); fro = R.get(NAME, {})
    others = sorted(R[s['name']]['centroid'] for s in idx['songs'] if s['name'] != NAME and s['name'] in R)
    top_c = max(others) if others else 0
    top_o = max(R[s['name']]['over2k_db'] for s in idx['songs'] if s['name'] != NAME and s['name'] in R) if others else -99
    rank = 1 + sum(1 for x in others if x < c)
    T = json.loads(subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'bohemia_sounds_every_song_is_dark.py'), '--json'], capture_output=True, text=True, check=True, cwd=ROOT).stdout)
    me = next((t for t in T if t['name'] == NAME), None)
    leg(fro and abs(fro.get('centroid', 1e9) - c) <= 2 and abs(fro.get('over2k_db', 1e9) - o) <= 0.2 and me is not None and not me['bright'] and c <= top_c and o <= top_o,
        '*** N4 HEARD DARK *** (level 1 centre %d Hz, %.1f dB over 2 kHz, the frozen reading %s / %s; the measure reads it %s; %d of %d by centre among the more songs, their brightest %d Hz and %.1f dB)' % (
            c, o, fro.get('centroid'), fro.get('over2k_db'), 'dark' if me and not me['bright'] else 'BRIGHT or missing', rank, len(others) + 1, top_c, top_o), json.dumps(me))
    if '--no-demo' in sys.argv:
        print('THE 25TH SONG, NEVER A CIRCUS (no demo): %d passed, %d failed' % (P, F)); sys.exit(1 if F else 0)
    # N5 and N6
    street = []
    for ix in ('three_levels', 'new_four', 'more_songs'):
        for s in json.load(open(os.path.join(SL, 'vote', 'songs', ix, 'index.json')))['songs']: street.append((s['name'], os.path.join(SL, s['dir'], 'level_1.mp3')))
    def run(plant):
        out = subprocess.run(['node', os.path.join(ROOT, 'tools', 'bohemia_new_song_one_end_screen.js'), '--quick'] + (['--plant'] if plant else []), capture_output=True, text=True, cwd=ROOT, timeout=600).stdout
        line = [l for l in out.splitlines() if l.startswith('{')]
        return json.loads(line[-1]) if line else {'err': out[-400:]}
    r = run(False)
    heard = {}
    if r.get('raw') and os.path.exists(r['raw']):
        x = np.fromfile(r['raw'], dtype=np.int16).astype(np.float64) / 32767
        x = signal.resample_poly(x, 12000, r['sr'])
        quiet = sum(1 for i in range(0, len(x) - 3000, 3000) if np.sqrt(np.mean(x[i:i + 3000] ** 2)) < 1e-3)
        for n, p in street:
            y = dec(p, 12000)[:12000 * 30]
            cc = signal.fftconvolve(y, x[::-1], mode='valid'); e = np.sqrt(np.convolve(y * y, np.ones(len(x)), mode='valid')) * np.sqrt(np.sum(x * x)) + 1e-12
            heard[n] = float((cc / e).max())
        mine = heard.get(NAME, 0); other = max((v2, n) for n, v2 in heard.items() if n != NAME)
    else: quiet, mine, other = None, 0, (1, '?')
    sw = (r.get('switches') or [{}])[-1]
    leg(r.get('want', 'x') is None and r.get('seed', {}).get('pool', 0) >= 25 and (r.get('swap') or {}).get('to') == NAME and (r.get('swap') or {}).get('onBar') and r.get('playing') == NAME
        and sw.get('song') == NAME and sw.get('lv') == 1 and mine >= 0.6 and other[0] < 0.35 and quiet == 0,
        '*** N5 THE END SCREEN PLAYS IT, HEARD *** (the street %s songs; after the battle %s -> %s on the bar %s; the book %s at level %s; heard %.3f like its level 1, the next closest %s %.3f; quiet quarter seconds %s)' % (
            r.get('seed', {}).get('pool'), (r.get('swap') or {}).get('from'), (r.get('swap') or {}).get('to'), (r.get('swap') or {}).get('onBar'), sw.get('song'), sw.get('lv'), mine, other[1], other[0], quiet),
        json.dumps({k: r.get(k) for k in ('err', 'errs', 'where', 'wantBefore', 'want', 'seed')}))
    p = run(True)
    leg((p.get('swap') or {}).get('to') not in (None, NAME) and p.get('playing') != NAME,
        'N6 THE PLANT: heard last, it is not the song after the battle (it took %s), so N5 reads the real choice' % ((p.get('swap') or {}).get('to')), json.dumps({k: p.get(k) for k in ('err', 'swap', 'playing')}))
    print('THE 25TH SONG, NEVER A CIRCUS: %d passed, %d failed' % (P, F))
    sys.exit(1 if F else 0)


if __name__ == '__main__':
    main()
