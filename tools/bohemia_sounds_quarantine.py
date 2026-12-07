#!/usr/bin/env python3
"""
BOHEMIA - THE SONGS THAT READ BRIGHT GO INTO QUARANTINE (SOUNDS SEVEN 12/7/26; VAMILY rule 576, Paolo 12/7: 'All of these songs are
supposed to be creepy, morbid vibes, like the original songs that I told you that I like, that were just dark vibes, like you keep
giving me fucking bubbly Mario tracks, bro.'; rule 570(c)(e): read every song against the ones he killed and the ones he kept).

QUARANTINE IS NOT DEATH. A song that reads bright comes OUT OF EVERY POOL at once, and everything that made it is KEPT, word for
word, in records/target/bb/songs_quarantine.json, so one command brings it back on his word (or the coordinator buries it on his
'kill'). Nothing is deleted: a recording's files stay on disk; an engine song's row, its part-of-town tag, its canon mark and its
line in the 8/2 verdict tool are cut from the alpha, the demo and the tool and kept in the quarantine file.
  a RECORDED song (slices/vote/songs/more_songs): its entry moves from the list's 'songs' to its 'quarantine', and the book is
    rebuilt the coordinator's way (tools/bohemia_sounds_the_songs_go_in_patch.py), so the street, a fight and the song after a
    battle never draw it;
  an ENGINE song (an MLOOPS row): its row leaves MLOOPS, so no pool (the street, the opening, a part of town, a room) can see it;
    a part of town left with no song plays the open road's set (rule 570(d)'s fallback, engine/bohemia_part_of_town.js).

  python3 tools/bohemia_sounds_quarantine.py --out "THE ICE CREAM TRUCK STILL PLAYS ITS SONG" --why "..."
  python3 tools/bohemia_sounds_quarantine.py --back "THE ICE CREAM TRUCK STILL PLAYS ITS SONG"     (his A: it plays again)
  python3 tools/bohemia_sounds_quarantine.py --check    (every quarantined song is out of every list, and restorable)
"""
import json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = lambda *a: os.path.join(ROOT, *a)
PAGES = [P('slices', 'BOHEMIA_ALPHA_0_9.html'), P('slices', 'BOHEMIA_DEMO.html')]
MORE = P('slices', 'vote', 'songs', 'more_songs', 'index.json')
TOOL82 = P('tools', 'bohemia_music_verdicts_8_2.py')
Q = P('records', 'target', 'bb', 'songs_quarantine.json')


def qload():
    if os.path.exists(Q): return json.load(open(Q))
    return {'_about': 'THE SONGS IN QUARANTINE (SOUNDS SEVEN 12/7/26, VAMILY rule 576). Every song that read bright, bubbly or cheerful against his originals, taken out of every pool with everything that made it kept here word for word (tools/bohemia_sounds_quarantine.py --back brings one back on his word). measured: what the measure read (records/BOHEMIA_SOUNDS_SEVEN_EVERY_SONG_IS_DARK_12_7_26.md). preview: where he hears it in the VOTE tab.',
            'draft': True, 'rule': 576, 'songs': [], 'closest': []}


def qsave(q): json.dump(q, open(Q, 'w'), indent=1, ensure_ascii=False); open(Q, 'a').write('\n')


def esc(n): return re.escape(n)


def engine_parts(s, name):
    """the four things an engine song is made of in a page: its MLOOPS row line, its part-of-town tag line, its canon marks"""
    row = re.search(r"\n( \{n:'" + esc(name) + r"',[^\n]*\},?)\n", s)
    tag = re.search(r"\n( '" + esc(name) + r"#1':\[[^\]]*\],?)\n", s)
    canon = re.findall(r"'" + esc(name) + r"#[12]':\d+,?", s[s.find('const CANON_DEFAULTS='):s.find('};', s.find('const CANON_DEFAULTS='))] if 'const CANON_DEFAULTS=' in s else '')
    return row, tag, canon


def out(name, why, measured, preview):
    q = qload()
    if any(x['name'] == name for x in q['songs']): print('already in quarantine:', name); return
    rec = {'name': name, 'why': why, 'measured': measured, 'preview': preview, 'at': '12/7'}
    more = json.load(open(MORE))
    hit = [x for x in more['songs'] if x.get('name') == name]
    if hit:
        rec['kind'] = 'recorded'; rec['entry'] = hit[0]
        more['songs'] = [x for x in more['songs'] if x.get('name') != name]
        more.setdefault('quarantine', []).append({'name': name, 'entry': hit[0], 'why': 'QUARANTINED 12/7 (rule 576): ' + why})
        json.dump(more, open(MORE, 'w'), indent=1, ensure_ascii=False); open(MORE, 'a').write('\n')
        subprocess.run([sys.executable, P('tools', 'bohemia_sounds_the_songs_go_in_patch.py')], check=True, cwd=ROOT)
    else:
        rec['kind'] = 'engine'; rec['pages'] = {}
        for f in PAGES:
            s = open(f, encoding='utf-8').read()
            row, tag, canon = engine_parts(s, name)
            if not row: raise SystemExit('no MLOOPS row for ' + name + ' in ' + os.path.basename(f))
            got = {'row': row.group(1), 'tag': tag.group(1) if tag else None, 'canon': canon}
            s = s.replace('\n' + row.group(1) + '\n', '\n', 1)
            if tag: s = s.replace('\n' + tag.group(1) + '\n', '\n', 1)
            for c in canon:
                i = s.find('const CANON_DEFAULTS='); j = s.find('};', i)
                s = s[:i] + s[i:j].replace(c, '', 1) + s[j:]
            open(f, 'w', encoding='utf-8').write(s)
            rec['pages'][os.path.basename(f)] = got
        t = open(TOOL82, encoding='utf-8').read(); m = re.search(r"\n(    '" + esc(name) + r"': '[^']*',)\n", t)
        if m:
            rec['tool82'] = m.group(1); open(TOOL82, 'w', encoding='utf-8').write(t.replace('\n' + m.group(1) + '\n', '\n', 1))
    q['songs'].append(rec); qsave(q)
    print('QUARANTINED', rec['kind'], name)


def back(name):
    q = qload(); rec = [x for x in q['songs'] if x['name'] == name]
    if not rec: raise SystemExit('not in quarantine: ' + name)
    rec = rec[0]
    if rec['kind'] == 'recorded':
        more = json.load(open(MORE)); more['songs'].append(rec['entry'])
        more['quarantine'] = [x for x in more.get('quarantine', []) if x['name'] != name]
        json.dump(more, open(MORE, 'w'), indent=1, ensure_ascii=False); open(MORE, 'a').write('\n')
        subprocess.run([sys.executable, P('tools', 'bohemia_sounds_the_songs_go_in_patch.py')], check=True, cwd=ROOT)
    else:
        for f in PAGES:
            got = rec['pages'][os.path.basename(f)]; s = open(f, encoding='utf-8').read()
            i = s.find('const MLOOPS=['); j = s.find('\n', i); s = s[:j + 1] + got['row'] + '\n' + s[j + 1:]
            if got['tag']: i = s.find('const CAT_DEFAULTS={'); j = s.find('\n', i); s = s[:j + 1] + got['tag'] + '\n' + s[j + 1:]
            if got['canon']: i = s.find('const CANON_DEFAULTS={') + len('const CANON_DEFAULTS={'); s = s[:i] + ''.join(c if c.endswith(',') else c + ',' for c in got['canon']) + s[i:]
            open(f, 'w', encoding='utf-8').write(s)
        if rec.get('tool82'):
            t = open(TOOL82, encoding='utf-8').read(); i = t.find('\n    \'', t.find('{')); t = t[:i + 1] + rec['tool82'] + '\n' + t[i + 1:]; open(TOOL82, 'w', encoding='utf-8').write(t)
    q['songs'] = [x for x in q['songs'] if x['name'] != name]; qsave(q)
    print('BACK IN THE ROTATION', name)


def check():
    q = qload(); bad = []
    more = json.load(open(MORE))
    for rec in q['songs']:
        n = rec['name']
        if rec['kind'] == 'recorded':
            if any(x.get('name') == n for x in more['songs']): bad.append(n + ': still in the list')
            if not any(x['name'] == n for x in more.get('quarantine', [])): bad.append(n + ': not kept in the list\'s quarantine')
            if not os.path.exists(P('slices', 'vote', 'songs', 'more_songs', rec['entry']['slug'], 'level_1.mp3')): bad.append(n + ': its recording is gone')
            for f in PAGES:
                if ('"' + n + '":{"dir"') in open(f, encoding='utf-8').read(): bad.append(n + ': still in the book of ' + os.path.basename(f))
        else:
            for f in PAGES:
                s = open(f, encoding='utf-8').read(); row, tag, canon = engine_parts(s, n)
                if row or tag or canon: bad.append(n + ': still in ' + os.path.basename(f))
                if not rec['pages'][os.path.basename(f)]['row'].startswith(" {n:'" + n + "'"): bad.append(n + ': its row is not kept')
    print('THE QUARANTINE: %d songs out of every list, each kept to come back; %s' % (len(q['songs']), 'OK' if not bad else 'BAD ' + '; '.join(bad)))
    return not bad


if __name__ == '__main__':
    a = sys.argv
    if '--check' in a: sys.exit(0 if check() else 1)
    if '--out' in a:
        name = a[a.index('--out') + 1]; why = a[a.index('--why') + 1] if '--why' in a else ''
        measured = json.loads(a[a.index('--measured') + 1]) if '--measured' in a else {}
        preview = a[a.index('--preview') + 1] if '--preview' in a else None
        out(name, why, measured, preview)
    elif '--back' in a: back(a[a.index('--back') + 1])
    else: print(__doc__)
