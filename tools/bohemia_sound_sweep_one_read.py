#!/usr/bin/env python3
"""SOUND SWEEP ONE: read what the ear heard (tools/bohemia_sound_sweep_one_ear.js wrote it) into tables (12/13/26).

   python3 tools/bohemia_sound_sweep_one_read.py records/sound_sweep_one_12_13/heard.json [--json out.json]

   Per scene: what he hears at the end of the chain (the brickwall), the effects bus and the music, in dBFS (mean square over the
   scene, the loudest 400 ms, the quietest 3 s), how hard the brickwall squashed (its gain reduction), the longest silence.
   Per sound (a file, or a made buffer by who made it): how many times, in which scenes, its level at the speaker (the buffer's
   peak times the largest gain on its path, in dBFS), its densest 10 s, the shortest gap between two of it.
   The synthesized voices (oscillators) by caller: how many, where. Every AudioContext made, per frame.
   Nothing here decides; the record does."""
import json, math, sys, collections

def db(x):
    return -120.0 if not x or x <= 0 else 20 * math.log10(x)

def main():
    src = sys.argv[1]
    H = json.load(open(src))
    out = {'scenes': {}, 'sounds': [], 'oscs': [], 'contexts': [], 'media': [], 'speech': [], 'errs': H.get('errs', [])}
    E = H.get('ears') or {}
    sr = E.get('sr') or 48000
    sc = E.get('sc') or []          # [ac time, scene]
    def scene_at(t):
        name = '-'
        for t0, n in sc:
            if t0 <= t: name = n
            else: break
        return name
    for key in ('op', 'x', 'm'):
        blocks = []
        for f0, s, p in (E.get('b') or {}).get(key, []):
            for i in range(len(s)):
                blocks.append(((f0 + i * 128) / sr, s[i], p[i]))
        per = collections.defaultdict(list)
        for t, s, p in blocks: per[scene_at(t)].append((t, s, p))
        for name, rows in per.items():
            S = out['scenes'].setdefault(name, {})
            ms = [r[1] for r in rows]
            n = len(ms)
            mean = sum(ms) / n if n else 0
            # loudest 400 ms (150 blocks of 128 at 48k ~ 400 ms)
            w = max(1, int(0.4 * sr / 128)); best = 0; acc = 0
            for i, v in enumerate(ms):
                acc += v
                if i >= w: acc -= ms[i - w]
                if i >= w - 1: best = max(best, acc / w)
            # silence: runs under -60 dBFS
            run = longest = 0
            for v in ms:
                if db(math.sqrt(v)) < -60: run += 1; longest = max(longest, run)
                else: run = 0
            S[key] = {'secs': round(n * 128 / sr, 1), 'mean_db': round(db(math.sqrt(mean)), 1), 'loud400_db': round(db(math.sqrt(best)), 1),
                      'peak_db': round(db(max(r[2] for r in rows) if rows else 0), 1), 'silent_longest_s': round(longest * 128 / sr, 2)}
    red = E.get('red') or []
    per = collections.defaultdict(list)
    for t, r, name in red: per[name].append(r)
    for name, rs in per.items():
        S = out['scenes'].setdefault(name, {})
        rs2 = sorted(rs)
        S['limiter'] = {'n': len(rs), 'worst_db': round(min(rs2), 1) if rs2 else 0, 'p10_db': round(rs2[len(rs2) // 10], 1) if rs2 else 0,
                        'share_over_3db': round(sum(1 for r in rs if r < -3) / len(rs), 3) if rs else 0}
    for F in H.get('frames', []):
        out['contexts'].append({'frame': F['frame'], 'n': F.get('ctx', 0), 'who': [c.get('who') for c in F.get('ctxAt', [])][:4]})
        out['media'] += [dict(m, frame=F['frame']) for m in F.get('els', [])]
        out['speech'] += F.get('speech', [])
        by = collections.defaultdict(list)
        for r in F.get('starts', []): by[r['key']].append(r)
        for key, rows in by.items():
            ts = sorted(r['t'] for r in rows)
            gaps = [b - a for a, b in zip(ts, ts[1:])]
            dense = 0; j = 0
            for i in range(len(ts)):
                while ts[i] - ts[j] > 10000: j += 1
                dense = max(dense, i - j + 1)
            lv = [r.get('lvl') for r in rows if r.get('lvl') is not None]
            gs = [r.get('g') for r in rows if r.get('g') is not None]
            scenes = collections.Counter(r['sc'] for r in rows)
            out['sounds'].append({'frame': F['frame'], 'key': key[:160], 'n': len(rows), 'scenes': dict(scenes), 'loop': any(r.get('loop') for r in rows),
                'dur': rows[0].get('dur'), 'peak_db': round(db(rows[0].get('peak')), 1) if rows[0].get('peak') else None,
                'chain_db_max': round(db(max(gs)), 1) if gs else None, 'level_db_max': round(db(max(lv)), 1) if lv else None,
                'level_db_med': round(db(sorted(lv)[len(lv) // 2]), 1) if lv else None,
                'dense10s': dense, 'gap_min_s': round(min(gaps) / 1000, 2) if gaps else None, 'who': rows[0].get('who'), 'unrouted': sum(1 for g in gs if g < 0)})
        for key, s in (F.get('sig') or {}).items():
            if s.get('k') == 'buf': continue
            secs = s.get('sec') or {}
            out['oscs'].append({'frame': F['frame'], 'key': key[:160], 'kind': s.get('k'), 'type': s.get('ex'), 'n': s.get('n'), 'scenes': s.get('scenes'),
                                'per_s_max': max(secs.values()) if secs else 0, 'chain_db_max': round(db(s.get('g')), 1) if s.get('g', 0) > 0 else None})
    out['sounds'].sort(key=lambda r: -r['n'])
    out['oscs'].sort(key=lambda r: -r['n'])
    if '--json' in sys.argv:
        json.dump(out, open(sys.argv[sys.argv.index('--json') + 1], 'w'), indent=1)
    print('CONTEXTS', json.dumps(out['contexts']))
    print('MEDIA', len(out['media']), json.dumps(out['media'][:6])[:600])
    print('SPEECH', len(out['speech']), json.dumps(out['speech'][:3]))
    print('\nSCENES (end of chain op / effects x / music m: mean, loudest 400 ms, peak; limiter worst and share of reads squashed over 3 dB)')
    for name, S in out['scenes'].items():
        f = lambda k: ('%s %5s/%5s/%5s sil%4.1f' % (k, S[k]['mean_db'], S[k]['loud400_db'], S[k]['peak_db'], S[k]['silent_longest_s'])) if k in S else k + ' -'
        L = S.get('limiter', {})
        print('  %-18s %6.1fs  %s | %s | %s | lim %s %s' % (name[:18], S.get('op', {}).get('secs', 0), f('op'), f('x'), f('m'), L.get('worst_db'), L.get('share_over_3db')))
    print('\nSOUNDS (buffers), most played first')
    for r in out['sounds'][:80]:
        print('  %4d %-8s %-70s lvl %6s/%6s chain %6s pk %6s dur %6s dense10 %3d gap %5s %s %s' % (r['n'], r['frame'][:8], r['key'][:70], r['level_db_med'], r['level_db_max'], r['chain_db_max'], r['peak_db'], r['dur'], r['dense10s'], r['gap_min_s'], 'LOOP' if r['loop'] else '', json.dumps(r['scenes'])[:90]))
    print('\nOSCILLATORS by caller')
    for r in out['oscs'][:50]:
        print('  %6d %-8s %-90s %s/s chain %s %s' % (r['n'], r['frame'][:8], r['key'][:90], r['per_s_max'], r['chain_db_max'], json.dumps(r['scenes'])[:100]))
    print('ERRS', out['errs'][:8])

if __name__ == '__main__':
    main()
