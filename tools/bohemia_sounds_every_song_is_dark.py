#!/usr/bin/env python3
"""
BOHEMIA - EVERY SONG IS DARK: THE MEASURE (SOUNDS SEVEN 12/7/26; VAMILY rule 576(b)(c)(d) and rule 570(c)(e)).
Paolo 12/7: 'All of these songs are supposed to be creepy, morbid vibes, like the original songs that I told you that I like, that
were just dark vibes, like you keep giving me fucking bubbly Mario tracks, bro.' Record: records/BOHEMIA_SOUNDS_SEVEN_EVERY_SONG_IS_DARK_12_7_26.md.

WHAT IS IN THE ROTATION (asked of the game, the demo's own pools in the page, 12/7): the street's fence (29 recorded songs: his nine,
the four he kept, the sixteen more), the opening (his nine), and the parts of town (13 engine songs). The day's and dusk's engine
songs and the extra menu songs are fenced out: they never play.

THE MEASURE, against his originals (his nine, the four he kept, and THE MARKER ON THE DOOR, 'one of my new favorite songs', 8/2):
  WHAT HE KILLED SHARES (the drive-in A flat major on a honky-tonk piano; the slot machines B major on a toy piano; HANDS THAT STILL
  BUILD a major six-note scale on a chime; FLUORESCENT DAWN a major pentatonic with its seventh on a Wurlitzer): A BRIGHT MAJOR KEY
  (the major third over the root, no minor third, no flat second) and a lead that is a toy or a party (a music box, a toy piano, a
  honky-tonk, a chime, a confetti pop, a chiptune). Brightness of sound alone does not separate them: the two killed recordings
  measure no brighter than the four he kept (a church bell is the brightest song in the game, and he kept it).
  SO A SONG READS BRIGHT when its lead is a toy or a party, OR its key is a bright major AND it sounds brighter than every major song
  of his own in its group (its centroid or its share over 2 kHz over theirs: SATELLITE PRAYER and THE MARKER ON THE DOOR are major
  and dark, which is why a major key alone is not the test). The readings are the songs' own audio: a recording's level 1, an engine
  song rendered by the engine's own scheduler (tools/bohemia_eyes_hear.js, 12 bars), frozen in records/sounds_seven_12_07/.
  The killed FLUORESCENT DAWN, measured the same way, reads bright: the measure agrees with his ear on the one it can check.

  python3 tools/bohemia_sounds_every_song_is_dark.py            # the table
  python3 tools/bohemia_sounds_every_song_is_dark.py --apply    # every bright song into quarantine, the readings into the file
  python3 tools/bohemia_sounds_every_song_is_dark.py --json     # the table, for gates/every_song_is_dark_gate.js
"""
import json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = lambda *a: os.path.join(ROOT, *a)
TOY = {'musicbox', 'toypiano', 'honkytonk', 'kindlingchime', 'confettipop', 'chip'}
ORIGINALS = ['THE VAULT', 'GHOST IN THE GRID', 'SLOW BLEED', 'SATELLITE PRAYER', 'SLOW CREEP', 'THE PIT BOSS IS GONE', 'THE ORGAN IN THE DROWNED CHAPEL',
             'CAMPFIRE CONFESSION', 'REPO MAN', 'THE CHURCH CLOCK STRIKES TWELVE', 'THE SODA MACHINE STILL TAKES COINS', 'THE HELICOPTER THAT NEVER LANDS',
             'THE PAWN COUNTER AT FOUR IN THE MORNING', 'THE MARKER ON THE DOOR']
# the recorded songs' own leads (records/BOHEMIA_SOUNDS_THREE_MORE_SONGS_THE_SAME_WAY_11_27_26.md, records/BOHEMIA_FOUR_NEW_SONGS_SOUNDS_10_25_26.md;
# the book's rows carry a stand-in 'pad' for a recording)
LEADS = {'THE CHURCH CLOCK STRIKES TWELVE': 'church bell', 'THE SODA MACHINE STILL TAKES COINS': 'drawbarmorph', 'THE HELICOPTER THAT NEVER LANDS': 'ghostflute',
         'THE PAWN COUNTER AT FOUR IN THE MORNING': 'drownedpiano', 'THE ICE CREAM TRUCK STILL PLAYS ITS SONG': 'musicbox', 'THE WEDDING CHAPEL TAKES ONE MORE BOOKING': 'pumporgan',
         'THE LOUNGE SINGER STILL TAKES REQUESTS': 'ondes', 'ONE SIGN IN THE BONEYARD STILL BUZZES': 'vibraphone', 'LAKE MEAD GIVES BACK WHAT IT TOOK': 'shakuhachi',
         'THE MONORAIL RUNS WITH NOBODY ON IT': 'clarinet', 'THE MOTEL SIGN SAYS VACANCY': 'lapsteel', 'THE WATER TOWER READS OUT NUMBERS': 'whistle',
         'THE BUFFET STILL LAYS OUT THE TRAYS': 'accordion', 'THE IMPERSONATOR DOES TWO SHOWS A NIGHT': 'telecaster', 'THE HOSPITAL KEEPS ONE LIGHT ON': 'celesta',
         'THE BUS TO BARSTOW NEVER COMES': 'harmonica', 'THE POOL ON THE STRIP HAS GONE GREEN': 'kalimba', 'THE NIGHT SHIFT AT THE DAM': 'frenchhorn',
         'THE BINGO HALL CALLS ONE MORE NUMBER': 'mutetrumpet', 'THE LAST CAB ON THE STRIP': 'jazzsax', 'TOURNIQUET': 'bow',
         'THE MAID STILL MAKES UP THE EMPTY ROOMS': 'duduk'}   # NEW SONG ONE 12/16, the 25th (ask row 1279), read the same way
FACTION_SONGS = ['BROKEN WINDOW ANTHEM', 'DEAD MANS SLIDE', 'SERVER FARM', 'DELTA BLUES', 'HIGHWAY 15 SOUTH', 'PARADE OF LOST BALLOONS', 'THE BOSS TAKES HIS CUT',
                 'THE COUNTING ROOM', 'THE FORECLOSURE NOTICE', 'THE LAST GOOD CHECK', 'THRONE OF STATIC', 'WHAT THE APPRENTICE BUILDS', 'A NAME NOT YET CHOSEN']
TOWN = {'HIGHWAY 15 SOUTH': "the Caravans'", 'PARADE OF LOST BALLOONS': "the Colorful gang's", 'BROKEN WINDOW ANTHEM': "the Anarchists'"}
REC_R = P('records', 'sounds_seven_12_07', 'song_readings_recorded.json')
ENG_R = P('records', 'sounds_seven_12_07', 'song_readings_engine.json')
PLAIN = {'musicbox': 'a music box', 'confettipop': 'a party pop', 'telecaster': 'a twangy guitar', 'harmonica': 'a harmonica', 'wanderlead': 'a road-trip lead',
         'vibraphone': 'a vibraphone', 'whistle': 'a whistle', 'mutetrumpet': 'a muted trumpet', 'jazzsax': 'a jazz sax', 'celesta': 'a celesta (a bell keyboard)',
         'shatterspark': 'a sparking punk lead', 'duduk': 'a duduk (a mournful reed)'}


def slug(n): return re.sub(r'_+', '_', re.sub(r'[^a-z0-9]+', '_', n.lower().replace('menu — ', 'menu_'))).strip('_')


def bright_mode(sc): return 4 in sc and 3 not in sc and 1 not in sc


def mode_word(sc):
    if bright_mode(sc): return 'a bright major key'
    if 4 in sc and 1 in sc: return 'a dark Spanish-style key (major third with a flat second)'
    return 'a minor key'


def rows():
    """every song in the rotation with its scale and its lead, read from the alpha as it is (and the quarantine's kept rows)"""
    s = open(P('slices', 'BOHEMIA_ALPHA_0_9.html'), encoding='utf-8').read()
    i = s.index('var BOOK=/*BOOK*/') + len('var BOOK=/*BOOK*/'); B, _ = json.JSONDecoder().raw_decode(s[i:])
    q = json.load(open(P('records', 'target', 'bb', 'songs_quarantine.json'))) if os.path.exists(P('records', 'target', 'bb', 'songs_quarantine.json')) else {'songs': []}
    out = {}
    def row_of(n, text):
        m = re.search(r"\n \{n:'" + re.escape(n) + r"',([^\n]*)", text)
        if not m: return None
        sc = re.search(r"scale:\[([^\]]*)\]", m.group(1)); l = re.search(r"inst:\{[^}]*l:'([^']*)'", m.group(1))
        return [int(x) for x in sc.group(1).split(',')], (l.group(1) if l else None)
    for n, b in B['songs'].items():
        sc = b['row']['scale'] if b.get('row') else (row_of(n, s) or ([], None))[0]
        lead = LEADS.get(n) or (row_of(n, s) or (None, None))[1]
        out[n] = {'group': 'recorded', 'scale': sc, 'lead': lead, 'where': 'every fight, never the road (rule 587)' if b.get('fight') else 'the street, fights and the song after a battle', 'dir': b['dir']}
    for n in FACTION_SONGS:
        r = row_of(n, s)
        if not r:
            kept = [x for x in q['songs'] if x['name'] == n]
            if kept: r = row_of(n, '\n' + kept[0]['pages']['BOHEMIA_ALPHA_0_9.html']['row'])
        if r: out[n] = {'group': 'engine', 'scale': r[0], 'lead': r[1], 'where': TOWN.get(n, 'its') + ' part of town'}
    for n in ['THE MARKER ON THE DOOR', 'FLUORESCENT DAWN']:
        out.setdefault(n, {'group': 'engine', 'scale': [0, 2, 4, 7, 9] if n == 'THE MARKER ON THE DOOR' else [0, 2, 4, 7, 11], 'lead': 'brokenrosary' if n == 'THE MARKER ON THE DOOR' else 'wurli', 'where': 'fenced out (a reference)' if n == 'THE MARKER ON THE DOOR' else 'killed 12/7 (the check)'})
    return out


def read_all():
    R = json.load(open(REC_R)); E = json.load(open(ENG_R)); songs = rows(); table = []
    for n, v in songs.items():
        m = R.get(n) if v['group'] == 'recorded' else E.get(slug(n))
        table.append(dict(v, name=n, centroid=m and m.get('centroid'), over2k_db=m and round(float(m.get('over2k_db')), 1), original=n in ORIGINALS))
    for g in ('recorded', 'engine'):
        ref = [t for t in table if t['group'] == g and t['original'] and bright_mode(t['scale']) and t['centroid'] is not None]
        cmax = max(t['centroid'] for t in ref); omax = max(t['over2k_db'] for t in ref)
        for t in table:
            if t['group'] != g: continue
            t['line'] = {'centroid': cmax, 'over2k_db': omax, 'from': [x['name'] for x in ref]}
            toy = (t['lead'] or '') in TOY; bm = bright_mode(t['scale'])
            over = t['centroid'] is not None and (t['centroid'] > cmax or t['over2k_db'] > omax)
            t['bright'] = (not t['original']) and (toy or (bm and over))
            t['why'] = ('its lead is a toy or a party (' + t['lead'] + ')' if toy else '') + ('; ' if toy and bm and over else '') + \
                ('a bright major key and brighter than your own major songs (centroid %s Hz, %s dB over 2 kHz; yours at most %s Hz, %s dB)' % (t['centroid'], t['over2k_db'], cmax, omax) if bm and over else '')
    return table


def main():
    T = read_all()
    if '--json' in sys.argv: print(json.dumps(T)); return
    for t in sorted(T, key=lambda t: (t['group'], not t['bright'], t['name'])):
        print('%-9s %-5s %-44s %-34s %-14s c=%-5s o=%-6s %s' % (t['group'], 'OUT' if t['bright'] else ('ORIG' if t['original'] else 'ok'), t['name'], mode_word(t['scale'])[:34], t['lead'], t['centroid'], t['over2k_db'], t['why'] if t['bright'] else ''))
    if '--apply' not in sys.argv: return
    Q = P('records', 'target', 'bb', 'songs_quarantine.json')
    for t in T:
        if not t['bright'] or t['where'].startswith(('killed', 'fenced')): continue
        q = json.load(open(Q)) if os.path.exists(Q) else {'songs': []}
        if any(x['name'] == t['name'] for x in q['songs']): continue
        prev = (t['dir'] + 'level_1.mp3') if t['group'] == 'recorded' else 'vote/songs/quarantine/' + slug(t['name']) + '.mp3'
        subprocess.run([sys.executable, P('tools', 'bohemia_sounds_quarantine.py'), '--out', t['name'], '--why', t['why'], '--preview', prev,
                        '--measured', json.dumps({k: t[k] for k in ('scale', 'lead', 'centroid', 'over2k_db', 'line', 'group', 'where')})], check=True, cwd=ROOT)
    q = json.load(open(Q))
    for s in q['songs']:
        t = [x for x in T if x['name'] == s['name']][0]
        s['plain'] = ('Played in ' if 'part of town' in t['where'] else 'Played on ') + t['where'] + '. ' + mode_word(t['scale']).capitalize() + ' with ' + PLAIN.get(t['lead'], t['lead']) + ' on top: it sounds happy.'
    # the closest to the line: still playing, the brightest by their own audio in each group, his call
    live = [t for t in T if not t['bright'] and not t['original'] and not t['where'].startswith(('killed', 'fenced'))]
    close = sorted([t for t in live if t['group'] == 'recorded'], key=lambda t: -t['over2k_db'])[:5] + sorted([t for t in live if t['group'] == 'engine'], key=lambda t: -t['over2k_db'])[:1]
    q['closest'] = [{'name': t['name'], 'preview': (t['dir'] + 'level_1.mp3') if t['group'] == 'recorded' else 'vote/songs/quarantine/' + slug(t['name']) + '.mp3',
                     'plain': mode_word(t['scale']).capitalize() + ' with ' + PLAIN.get(t['lead'], t['lead']) + '; the brightest still playing (%s dB over 2 kHz).' % t['over2k_db'],
                     'measured': {k: t[k] for k in ('scale', 'lead', 'centroid', 'over2k_db', 'group')}} for t in close]
    q['references'] = [{'name': 'SATELLITE PRAYER', 'preview': 'vote/songs/three_levels/satellite_prayer/level_1.mp3', 'plain': 'One of your nine: a major key, and still dark. The line.'},
                       {'name': 'THE CHURCH CLOCK STRIKES TWELVE', 'preview': 'vote/songs/new_four/the_church_clock_strikes_twelve/level_1.mp3', 'plain': 'One of the four you kept: bright bells, a minor key, dark.'}]
    q['readings'] = [{k: t[k] for k in ('name', 'group', 'scale', 'lead', 'centroid', 'over2k_db', 'original', 'bright', 'where')} for t in T]
    q['measure'] = 'A song reads bright when its lead is a toy or a party (' + ', '.join(sorted(TOY)) + '), or its key is a bright major (the major third, no minor third, no flat second) AND it sounds brighter than every major song of his own in its group (centroid or share over 2 kHz); his own: ' + ', '.join(ORIGINALS) + '.'
    json.dump(q, open(Q, 'w'), indent=1, ensure_ascii=False); open(Q, 'a').write('\n')
    print('quarantine:', [s['name'] for s in q['songs']]); print('closest:', [s['name'] for s in q['closest']])


if __name__ == '__main__':
    main()
