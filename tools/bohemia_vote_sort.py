#!/usr/bin/env python3
"""THE VOTE SORT -- what the VOTE tab may show him, and what it may not (VOTE ONE, VAMILY rule 580, Paolo 12/7).

PAOLO 12/7, the moment the alpha opened on VOTE: 'Refilter the votes so it's aesthetic choices, never like updated.
Bro, I'm behind, there's like 300 votes, I don't know what's outdated and I'm chill with.'

A CARD SHOWS ONLY IF IT IS ALL THREE (rule 580(b)):
  1. HIS LOOK OR SOUND CHOICE: the card says so itself, "ask": "look" | "sound" (how something looks or sounds: art, a
     tile, an outfit, a face, a haircut, an animation, a song, a sound, the look of a screen), or "ask": "words" for a
     card of a words homework sheet he has not finished (it carries "homework"). A build's 'here is what I did' carries
     no ask and never shows. A STAND-IN is not the look (its own band says so), so it is never his look choice.
  2. OPEN: no verdict of his in verdicts[] (A VOTE CONSUMES, 9/14).
  3. STILL TRUE: not "retired"; no newer card is a redo of it; its "thing" (the game's own files that ARE what he is
     choosing, snapshotted when it was asked) still hashes the same; a song is still in the rotation
     (slices/vote/songs/more_songs/index.json songs[], never its out[] or the quarantine); a words line is still in
     the data file it was pulled from.
A card that fails 3 is RETIRED: "retired": {"why", "when", "by"} written on the card itself, never deleted (580(c)).

ONE PLACE: the tab (slices/BOHEMIA_VOTE_TAB.html, hisChoice) reads 1 and 2 and the redo half of 3 from the card; the
file half of 3 needs git, so this tool and gates/vote_shows_only_his_looks_gate.js hold it, and a stale card is retired
here, where the tab then drops it.

THE WRITES ARE LINE EDITS: every field this tool writes is ONE line inserted under the card's "id" line (or that one
line replaced), never a rewrite of the 2.4 MB file, so a lane appending a card in the same round merges clean.

USAGE
  python3 tools/bohemia_vote_sort.py                  what shows, by kind, and every problem (exit 1 on a problem)
  python3 tools/bohemia_vote_sort.py --retire ID WHY  retire one card, the reason on it
  python3 tools/bohemia_vote_sort.py --stale          retire every asked card that is no longer true, the reason on it
  python3 tools/bohemia_vote_sort.py --ask ID look|sound|words [PATH ...]
                                                      a lane's card is his look or sound choice; PATHs are the game's
                                                      own files (git pathspecs) that are the thing, snapshotted now
  python3 tools/bohemia_vote_sort.py --snap ID        re-take the snapshot (its look did not change: a re-encode)
"""
import hashlib
import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REG = os.path.join(ROOT, 'records/target/BOHEMIA_VOTE_REGISTRY.json')
ROTATION = os.path.join(ROOT, 'slices/vote/songs/more_songs/index.json')
ASKS = ('look', 'sound', 'words')
BY = 'vote 1'
# the day the sort landed: a card made on or after it must say its ask itself, and kind 'ui' is dead for it (580(d)(e))
SORT_DAY = (12, 7)
DEAD_KINDS = ('ui', 'verdict', 'art')   # a build's update, a rule or number question, a kind the readme never had


def made_of(it):
    m = re.match(r'^(\d{1,2})/(\d{1,2})', str(it.get('made') or ''))
    return (int(m.group(1)), int(m.group(2))) if m else (0, 0)


def load_text():
    with open(REG, encoding='utf-8') as f:
        return f.read()


def load():
    return json.loads(load_text())


def judged_ids(reg):
    return {v.get('id') for v in reg.get('verdicts') or [] if isinstance(v, dict)}


def redone_ids(reg):
    """every id a newer card says it redoes: the old card is no longer the thing (580(b)3)"""
    return {it.get('redoOf') for it in reg.get('items') or [] if isinstance(it, dict) and it.get('redoOf')}


def his_choice(it, judged, redone):
    """the tab's own rule, word for word (slices/BOHEMIA_VOTE_TAB.html hisChoice)"""
    if not isinstance(it, dict) or not it.get('id'):
        return False
    if it['id'] in judged or it.get('retired') or it['id'] in redone:
        return False
    a = it.get('ask')
    if a not in ASKS:
        return False
    if it.get('stage') == 'stand_in':
        return False
    if a == 'words' and not it.get('homework'):
        return False
    return True


# ---------------------------------------------------------------- the thing: the game's own files, hashed
def expand(paths):
    if not paths:
        return []
    out = subprocess.run(['git', 'ls-files', '-z', '--'] + list(paths), cwd=ROOT, capture_output=True)
    return sorted(p for p in out.stdout.decode('utf-8', 'replace').split('\0') if p)


def thing_hash(paths):
    files = expand(paths)
    if not files:
        return 0, ''
    have = [f for f in files if os.path.exists(os.path.join(ROOT, f))]
    out = subprocess.run(['git', 'hash-object', '--stdin-paths'], cwd=ROOT, input='\n'.join(have).encode(), capture_output=True)
    blobs = out.stdout.decode().split()
    h = hashlib.sha1()
    for f, b in zip(have, blobs):
        h.update((f + ' ' + b + '\n').encode())
    for f in sorted(set(files) - set(have)):
        h.update((f + ' gone\n').encode())
    return len(files), h.hexdigest()[:16]


def rotation():
    try:
        with open(ROTATION, encoding='utf-8') as f:
            ix = json.load(f)
    except (OSError, ValueError):
        return None, {}, {}
    inn = {s.get('id') for s in ix.get('songs') or [] if isinstance(s, dict)}
    out = {o.get('slug'): o.get('why', '') for o in ix.get('out') or [] if isinstance(o, dict)}
    quar = {}
    for q in ix.get('quarantine') or []:
        if isinstance(q, dict):
            quar[q.get('id') or q.get('slug') or q.get('name')] = q.get('why', '')
        elif isinstance(q, str):
            quar[q] = ''
    return inn, out, quar


SONG_ID = re.compile(r'^sounds-more-song-')


def problems(it, reg=None, rot=None):
    """why this asked card is no longer true, [] when it still is (580(b)3)"""
    out = []
    th = it.get('thing')
    if isinstance(th, dict) and th.get('paths'):
        n, h = thing_hash(th['paths'])
        if not n:
            out.append('the game files it shows are gone (' + ', '.join(th['paths'][:3]) + ')')
        elif h != th.get('hash'):
            out.append('the game files it shows changed since it was asked (' + str(n) + ' files under ' + ', '.join(th['paths'][:2]) + ')')
    if SONG_ID.match(it.get('id', '')):
        inn, _, _ = rot if rot else rotation()
        if inn is not None and it['id'] not in inn:
            out.append('the song is not in the rotation any more (slices/vote/songs/more_songs/index.json)')
    if it.get('ask') == 'words':
        hw = it.get('homework') or {}
        m = re.match(r'NOW: “(.{20,60}?)[\.,!?”]', it.get('title', ''))
        src = hw.get('pulled_from')
        if m and src:
            try:
                with open(os.path.join(ROOT, src), encoding='utf-8') as f:
                    body = f.read()
                if m.group(1) not in body and json.dumps(m.group(1))[1:-1] not in body:
                    out.append('its line is no longer in ' + src)
            except OSError:
                out.append('the file its line came from is gone (' + src + ')')
    return out


# ---------------------------------------------------------------- line edits, never a rewrite
def card_span(text, cid):
    """the exact [start, end) of the card's object inside items[], read by the JSON decoder itself (string-safe)"""
    dec = json.JSONDecoder()
    i = text.index('"items"')
    i = text.index('[', i) + 1
    n = len(text)
    while i < n:
        while i < n and text[i] in ' \t\r\n,':
            i += 1
        if i >= n or text[i] == ']':
            break
        obj, j = dec.raw_decode(text, i)
        if isinstance(obj, dict) and obj.get('id') == cid:
            return i, j
        i = j
    raise SystemExit('no card with id ' + cid + ' in items[]')


def set_fields(text, cid, fields):
    """write each field as ONE line under the card's id line; an existing one-line field of that name is replaced"""
    for k, v in fields.items():
        a, b = card_span(text, cid)
        span = text[a:b]
        own = re.search(r'^[ \t]*"id": ' + re.escape(json.dumps(cid)) + r',?[ \t]*$', span, re.M)
        if not own and json.dumps(k) + ':' not in span:   # the id shares its line: the field goes in right after it
            i = span.index('"id": ' + json.dumps(cid)) + len('"id": ' + json.dumps(cid))
            if span[i:i + 1] == ',':
                piece = ' ' + json.dumps(k) + ': ' + json.dumps(v, ensure_ascii='\\u' in span) + ','
                text = text[:a] + span[:i + 1] + piece + span[i + 1:] + text[b:]
                continue
        if not own:   # a card written on one line (or a field already inline): the card becomes one line, the field after its id
            obj = json.loads(span)
            new = {}
            for key, val in obj.items():
                if key != k:
                    new[key] = val
                if key == 'id':
                    new[k] = v
            text = text[:a] + json.dumps(new, ensure_ascii='\\u' in span) + text[b:]
            continue
        m = re.search(r'^([ \t]*)"id": ' + re.escape(json.dumps(cid)) + r'(,?)[ \t]*$', span, re.M)
        if not m:
            raise SystemExit(cid + ': its id is not on a line of its own; edit it by hand')
        ind = m.group(1)
        line = ind + json.dumps(k) + ': ' + json.dumps(v, ensure_ascii=False, separators=(', ', ': '))
        old = re.search(r'^' + re.escape(ind) + re.escape(json.dumps(k)) + r': (.*?)(,?)$', span, re.M)
        if old:
            if old.group(1).endswith(('{', '[')):
                raise SystemExit(cid + ': field ' + k + ' spans many lines; edit it by hand')
            span = span[:old.start()] + line + old.group(2) + span[old.end():]
        elif m.group(2) == ',':
            span = span[:m.end()] + '\n' + line + ',' + span[m.end():]
        else:   # the id was the card's last field
            span = span[:m.end()] + ',\n' + line + span[m.end():]
        text = text[:a] + span + text[b:]
    return text


def save(text, before, expect):
    reg = json.loads(text)   # it must still parse
    got = {it['id']: it for it in reg['items'] if isinstance(it, dict) and it.get('id')}
    for cid, fields in expect.items():
        for k, v in fields.items():
            if got[cid].get(k) != v:
                raise SystemExit('write check failed on ' + cid + ' ' + k)
    if len(reg['items']) != len(before['items']) or len(reg['verdicts']) != len(before['verdicts']):
        raise SystemExit('write check failed: the card or verdict count moved')
    with open(REG, 'w', encoding='utf-8') as f:
        f.write(text)
    return reg


def today():
    import datetime
    d = datetime.date.today()
    return str(d.month) + '/' + str(d.day)


def retire_many(pairs):
    """pairs: [(id, why)] -> one write"""
    text = load_text()
    before = json.loads(text)
    expect = {}
    for cid, why in pairs:
        r = {'why': why, 'when': today(), 'by': BY}
        text = set_fields(text, cid, {'retired': r})
        expect[cid] = {'retired': r}
    return save(text, before, expect)


def ask_many(rows):
    """rows: [(id, ask, paths)] -> one write; paths [] means nothing in the game to hash (a card-only drawing, a rule)"""
    text = load_text()
    before = json.loads(text)
    expect = {}
    for cid, a, paths in rows:
        f = {'ask': a}
        if paths:
            n, h = thing_hash(paths)
            if not n:
                raise SystemExit(cid + ': no tracked files under ' + ' '.join(paths))
            f['thing'] = {'paths': list(paths), 'files': n, 'hash': h, 'at': today()}
        text = set_fields(text, cid, f)
        expect[cid] = f
    return save(text, before, expect)


# the five build-update cards of 12/7 registered before this rule landed (each retired by the purge): the baseline that
# only shrinks. Any other card of a dead kind made on or after the sort day is a build registering an update: refused.
BEFORE_THE_RULE = ('rig1-the-dead-fall-with-their-armour-on-12-7', 'run8-the-alpha-opens-on-vote-12-7',
                   'perks9-the-stars-double-12-7', 'fight-screen-who-the-swing-hits-12-7', 'camp10-back-on-their-feet-12-7')
LOOK_KINDS = ('song', 'sound', 'face', 'haircut', 'outfit', 'tile', 'animation', 'screen', 'redo', 'line')


def report(reg):
    """shown: what the tab may draw; bad: (id, why) an asked card no longer true; unsorted: an open card with no ask and
    not retired; dead: a build's update card registered after the rule; malformed: a retired card with no reason"""
    judged, redone = judged_ids(reg), redone_ids(reg)
    rot = rotation()
    shown, bad, unsorted, dead, malformed = [], [], [], [], []
    for it in reg.get('items') or []:
        if not isinstance(it, dict) or not it.get('id'):
            continue
        cid, kind = it['id'], it.get('kind')
        if kind in DEAD_KINDS and made_of(it) >= SORT_DAY and cid not in BEFORE_THE_RULE:
            dead.append((cid, 'kind ' + str(kind) + ' made ' + str(it.get('made')) + ': a build registers no update card (580(d)); the look of a screen is kind screen'))
        if cid in judged:
            continue
        r = it.get('retired')
        if r:
            if not (isinstance(r, dict) and r.get('why') and r.get('when') and r.get('by')):
                malformed.append(cid)
            continue
        a = it.get('ask')
        if a not in ASKS:
            unsorted.append(cid)
            continue
        p = []
        if cid in redone:
            p.append('a newer card redoes it (' + ', '.join(i['id'] for i in reg['items'] if isinstance(i, dict) and i.get('redoOf') == cid) + ')')
        if it.get('stage') == 'stand_in':
            p.append('a stand-in is not the look, so it is not his look choice')
        if a == 'words' and not it.get('homework'):
            p.append('ask words is only for a line of a words homework sheet')
        if kind not in LOOK_KINDS and not (kind in DEAD_KINDS and made_of(it) < SORT_DAY):
            p.append('kind ' + str(kind) + ' is not a look or sound kind')
        p += problems(it, reg, rot)
        if his_choice(it, judged, redone):
            shown.append(it)
        if p:
            bad.append((cid, p))
    return shown, bad, unsorted, dead, malformed


def main(argv):
    global REG, ROTATION
    if '--reg' in argv:   # a planted copy (the gate's plants), never the real file
        i = argv.index('--reg'); REG = argv[i + 1]; argv = argv[:i] + argv[i + 2:]
    if '--rotation' in argv:
        i = argv.index('--rotation'); ROTATION = argv[i + 1]; argv = argv[:i] + argv[i + 2:]
    if len(argv) >= 3 and argv[0] == '--retire':
        retire_many([(argv[1], ' '.join(argv[2:]))])
        print('retired', argv[1])
        return 0
    if len(argv) >= 3 and argv[0] == '--ask':
        if argv[2] not in ASKS:
            raise SystemExit('ask is one of ' + ', '.join(ASKS))
        ask_many([(argv[1], argv[2], argv[3:])])
        print('asked', argv[1], argv[2])
        return 0
    if len(argv) == 2 and argv[0] == '--snap':
        reg = load()
        it = next((i for i in reg['items'] if i.get('id') == argv[1]), None)
        if not it or not isinstance(it.get('thing'), dict):
            raise SystemExit(argv[1] + ' has no thing to snap')
        ask_many([(argv[1], it.get('ask'), it['thing']['paths'])])
        print('snapped', argv[1])
        return 0
    reg = load()
    shown, bad, unsorted, dead, malformed = report(reg)
    if argv[:1] == ['--stale'] and (bad or unsorted):
        retire_many([(cid, 'no longer true: ' + '; '.join(p)) for cid, p in bad] +
                    [(cid, 'not a look or sound choice (no ask); a build shows itself in its record, the build stamp and the feed (rule 580)') for cid in unsorted])
        print('retired', len(bad) + len(unsorted), 'cards')
        reg = load()
        shown, bad, unsorted, dead, malformed = report(reg)
    if '--json' in argv:
        print(json.dumps({'shown': [i['id'] for i in shown], 'kinds': [i.get('kind') for i in shown], 'bad': bad,
                          'unsorted': unsorted, 'dead': dead, 'malformed': malformed}))
        return 0
    kinds = {}
    for it in shown:
        kinds[it.get('kind')] = kinds.get(it.get('kind'), 0) + 1
    print('SHOWS', len(shown), 'cards:', ', '.join(k + ' ' + str(n) for k, n in sorted(kinds.items(), key=lambda x: -x[1])))
    for cid, p in bad:
        print('  NOT TRUE ANY MORE', cid, '|', '; '.join(p))
    for cid in unsorted:
        print('  UNSORTED (no ask, not retired: it shows nowhere; --ask it if it is his look or sound, else --retire it)', cid)
    for cid, why in dead:
        print('  AN UPDATE CARD', cid, '|', why)
    for cid in malformed:
        print('  RETIRED WITH NO REASON', cid)
    return 1 if (bad or unsorted or dead or malformed) else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
