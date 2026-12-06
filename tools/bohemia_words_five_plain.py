#!/usr/bin/env python3
"""WORDS FIVE 12/6: WHOLE ENGLISH IN THE TOWNS (VAMILY rules 539, 552, 553; ask rows 960, 974, 976).

ONE PLACE THAT SAYS WHAT A FAILING LINE IS, for WORDS FIVE's half of the game (rule 552(e): the towns, the shops and
stalls, the crew screen, the phone and the help). It reads the live files, pulls every line a player reads, and checks
each one. It writes nothing unless asked (--write-old).

WHAT FAILS (552(b): 'correct, whole English a person would say or a sign would print'; 537(c): plain, one point a line;
539: no counts, nothing repeated back; 470(g): never 'it pays'):
  PAYS      'it pays' / 'it doesn't pay' (his note on card 5.12: 'who's paying the person who's talking to you?')
  LONG      a sentence over 26 words (537(c): short, one point a line)
  CLIPPED   a line of two or more sentences where one has no verb at all: shorthand with words missing
            ('ON A BELT. LET GO, IT FIGHTS.', 'Four hours. Nothing.', 'Fixed, sharpened, loaded. Pick one.')
  SAID_TWICE the same four words twice in one line (537(c): the speech that repeats itself back)
  BLEEP     a curse with stars or dashes in it (553(c): in full, never bleeped)
  HOLLOW    a line on the hand list of shorthand a machine cannot hear (HOLLOW below: his own screenshots first)
A clean short LABEL is never a fail (552(b): 'GUARD DOG: 40 BATTERIES'): one piece, no full stop, five words or fewer.

WHAT CURSES (553(d)): a line carries a curse when it has one of CURSES in full. The share is measured by who speaks.

  python3 tools/bohemia_words_five_plain.py            the count: lines, fails by kind, curse share by speaker
  python3 tools/bohemia_words_five_plain.py --fails    every failing line with where it lives
  python3 tools/bohemia_words_five_plain.py --write-old  freeze today's failing lines as the old list the gate shrinks
Gate: gates/the_town_words_are_whole_english_gate.py. Record: records/BOHEMIA_WORDS_FIVE_THE_TOWN_VOICE_12_6_26.md.
"""
import json, os, re, sys, collections

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
OLD = 'records/words_five/the_old_town_words.json'

# ---- WHERE WORDS FIVE'S LINES LIVE, AND WHO SAYS THEM ----
# code files: every complete string literal (a whole sentence or a label) is read; a fragment glued to a number at run time
# ('You are short. ' + n) cannot be judged alone and is skipped (its words are read when it is a whole sentence).
CODE = [
    ('slices/BOHEMIA_SETTLEMENT_SCREEN.html', 'the town screen'),
    ('slices/bohemia_dog_stall.js', 'the kennel'),
    ('slices/bohemia_town_yard.js', 'the yard'),
    ('slices/bohemia_phone.js', 'the phone'),
    ('slices/bohemia_phone_board.js', 'the phone'),
    ('slices/bohemia_settings.js', 'the help'),
    ('slices/bohemia_bar_news.js', 'the bar'),
]
# data files: (path, a function from the json to [(where, line, speaker)])


def _traits(j):
    out = []
    for t in j.get('traits', []):
        for k, v in (t.get('says') or {}).items():
            out.append(('traits.%s.%s' % (t.get('id'), k), v, 'a keeper' if k not in ('any', 'any_no_clinic', 'board', 'lot') else
                        ('the elder' if k in ('any', 'any_no_clinic', 'board') else 'a man on the lot')))
    return out


def _rumours(j):
    out = [('rumours.%s' % r.get('id'), r.get('says'), 'the bar') for r in j.get('rumours', [])]
    for k, L in ((j.get('news') or {}).get('lines') or {}).items():
        out += [('news.%s.%d' % (k, i), l, 'the bar') for i, l in enumerate(L)]
    return out


def _leaders(j):   # the town leaders' lines at the stall, the bar, the hall and the board, the gossip the bar carries, the shop that a deal opened
    out = []
    WHO = {'stall': 'a keeper', 'bar': 'the bar', 'hall': 'a keeper', 'board': 'the elder'}   # the board's keeper is THE ELDER
    for sid, sit in (j.get('situations') or {}).items():
        if not isinstance(sit, dict):
            continue
        for k, v in (sit.get('says') or {}).items():
            out.append(('situations.%s.%s' % (sid, k), v, WHO.get(k, 'a keeper')))
    for k, L in (j.get('gossip') or {}).items():
        if isinstance(L, list):
            out += [('gossip.%s.%d' % (k, i), l, 'the bar') for i, l in enumerate(L)]
    for k, v in (j.get('shop_says') or {}).items():
        if not k.startswith('_'):
            out.append(('shop_says.%s' % k, v, 'a keeper'))
    for i, l in enumerate(((j.get('bosses') or {}).get('gossip')) or []):
        out.append(('bosses.gossip.%d' % i, l, 'the bar'))
    return out


def _origins(j):   # the first hour: what each start says at NEW GAME, and its rule
    out = []
    for o in j.get('origins', []):
        out.append(('origins.%s.line' % o.get('id'), o.get('line'), 'the start'))
        r = ((o.get('personal') or {}).get('rule') or {})
        if r.get('says'):
            out.append(('origins.%s.rule' % o.get('id'), r['says'], 'the start'))
    return out


def _first_posts(j):   # the phone's first posts: the company's own page at game start (the feed's rows; the feed file is built from them)
    for k in (j.get('kinds_extra') or []):
        if k.get('id') == 'game_start':
            return [('kinds_extra.game_start.%d' % i, w.get('en'), 'the phone') for i, w in enumerate(k.get('words') or [])]
    return []


def _yard(j):   # the training yard's keeper and his sign (WORLD 29's yard, 12/6zzp)
    out = [('lessons.%d.line' % i, l.get('line'), 'a keeper') for i, l in enumerate(j.get('lessons') or [])]
    for k, v in (j.get('words') or {}).items():
        if isinstance(v, str) and not k.endswith('_row') and k != 'title':
            out.append(('words.%s' % k, v, 'a keeper'))
    return out


DATA = [
    ('records/target/bb/training_hall.json', _yard),
    ('records/target/settlement_traits.json', _traits),
    ('records/target/settlement_rumours.json', _rumours),
    ('records/target/bb/leaders.json', _leaders),
    ('records/target/bb/origins.json', _origins),
    ('tools/feed/BOHEMIA_FEED_ROWS.json', _first_posts),
]

STR = re.compile(r"'(?:[^'\\\n]|\\.)*'|\"(?:[^\"\\\n]|\\.)*\"")


def strip_comments(src):
    out, i, n, q = [], 0, len(src), None
    while i < n:
        c = src[i]
        if q:
            out.append(c)
            if c == '\\' and i + 1 < n:
                out.append(src[i + 1]); i += 2; continue
            if c == q or (c == '\n' and q != '`'):
                q = None
            i += 1; continue
        if c in '\'"`':
            q = c; out.append(c); i += 1; continue
        if src.startswith('/*', i):
            j = src.find('*/', i + 2); j = n if j < 0 else j + 2
            out.append('\n' * src.count('\n', i, j)); i = j; continue
        if src.startswith('//', i) and (i == 0 or src[i - 1] not in ':\\'):
            j = src.find('\n', i); i = n if j < 0 else j; continue
        if src.startswith('<!--', i):
            j = src.find('-->', i); j = n if j < 0 else j + 3
            out.append('\n' * src.count('\n', i, j)); i = j; continue
        out.append(c); i += 1
    return ''.join(out)


def _unesc(s):
    return s.replace("\\'", "'").replace('\\"', '"').replace('\\u00b7', '·').replace('\\n', ' ')


def is_words(t):
    """a string a person reads: words, not code, not a key, not a path"""
    if len(t) < 3 or re.search(r'[{}<>;=|\\]|https?:|/\w|\.(png|js|json|webp|html|ogg|mp3|jpg)\b|^[#.\[]|px\b|\brgba?\(|var\(|:\w+:|^\w+:\w', t):
        return False
    w = re.findall(r"[A-Za-zÁÉÍÓÚÑáéíóúñ][A-Za-zÁÉÍÓÚÑáéíóúñ'’]*", t)
    if len(w) < 2:
        return False
    if sum(ch.isalpha() for ch in t) / len(t) < 0.6:
        return False
    if re.fullmatch(r"[a-z0-9_\-]+(?: [a-z0-9_\-]+)*", t) and not re.search(r"\b(the|a|an|is|are|you|your|it|of|to|on|in|and|for|with|what|who|nobody|room|back|men)\b", t):
        return False   # css classes, ids, keys
    if re.fullmatch(r'[A-Z_]{3,}(:[a-z_:]+)?', t) or re.fullmatch(r'BOHEMIA_\w+', t):
        return False
    return True


def whole(t):
    """a string that can be judged on its own: it starts like a line and ends like one (a fragment joined at run time does not)"""
    if t != t.lstrip():
        return False
    if not re.match(r"[A-Z0-9¿¡'‘\"(]", t):
        return False
    return True


def lines():
    out = []
    for f, who in CODE:
        p = os.path.join(ROOT, f)
        if not os.path.exists(p):
            continue
        src = strip_comments(open(p, encoding='utf-8').read())
        for m in STR.finditer(src):
            t = _unesc(m.group(0)[1:-1])
            if is_words(t) and whole(t):
                out.append({'file': f, 'where': 'line %d' % (src.count('\n', 0, m.start()) + 1), 'line': t.strip(), 'who': who})
    for f, fn in DATA:
        p = os.path.join(ROOT, f)
        if not os.path.exists(p):
            continue
        for where, t, who in fn(json.load(open(p, encoding='utf-8'))):
            if isinstance(t, str) and t.strip():
                out.append({'file': f, 'where': where, 'line': t, 'who': who})
    return out


# ---- THE CHECK ----
CURSES = re.compile(r"\b(fuck\w*|motherfuck\w*|shit\w*|bullshit|damn\w*|goddamn\w*|ass|asses|asshole\w*|jackass|dumbass|badass|bitch\w*|"
                    r"cunt\w*|bastard\w*|hell|piss\w*|dick\w*|pendej\w*|cabr[oó]n\w*|chingad\w*|ching[ao]\w*|pinche|puta\w*|mierda|culero\w*)\b", re.I)
BLEEP = re.compile(r"\b(f[\*\-#@]{2,}k?|s[\*\-#@]{2,}t|f\*+|sh\*+t|b[\*\-]{3,}h|d[\*\-]{2,}n)\b|\b\w+\*\*\w*", re.I)
PAYS = re.compile(r"\b(it|that|this|job|work)\s+(still\s+|only\s+|really\s+)?(pays|doesn't pay|does not pay|don't pay|won't pay)\b", re.I)
SPANISH = re.compile(r"\b(mijo|mija|pues|bueno|órale|orale|carnal|compa|ni modo|ya sabes|gracias|dios|señor|señora|doña|jefe|hijo|"
                     r"bienvenido|mira|oye|ándale|andale|qué|que onda|vato|chale|neta|aquí|ahorita)\b", re.I)
# the verbs a whole sentence leans on; a sentence with none of them (or their -s/-ed/-ing forms, or an n't) has no verb
_V = """be is are was were am been being 's 're 'm 'd 'll 've have has had having do does did done doing can could will would shall should may might must
go goes went gone going come came get got gotten give gave given take took taken make made say said tell told know knew known think thought see saw seen
look want need keep kept let put run ran sell sold buy bought pay paid find found leave left bring brought hold held stand stood sit sat sleep slept eat ate eaten
drink drank drunk feel felt fight fought hit hurt cut lose lost win won wear wore worn walk wait work try ask talk call help show stop start open close shut
use fix mend heal rest hire fire shoot shot kill die died live move turn hear heard read write wrote written owe own steal stole burn burnt burned break broke
broken spend spent cost choose chose send sent throw threw thrown carry bite bit bitten bleed bled build built drop pick fill trade charge sign learn teach
taught train grow grew mean meant seem become became begin began beat lie lay set hang hung meet met pass pull push rob save stay sing tap watch smell
care matter count catch caught drive drove ride rode hide hid hunt mind ring rang wake woke bet deal dealt forgive forgot forget gotta gonna wanna lemme
lend lent load reload sharpen sweep ruin clear search scavenge plant name rename travel follow lead led join swap pack equip unequip remember happen belong
blast drag board check cough scrape bury sign cry dig wash hate love wish guess swear trust kick roll slip beg shine clean cook feed fed starve rot shake
pray miss lie bleed smoke cover close fall fell fallen hurry rush grab tie wrap dump sell rent borrow kneel crawl hunt shove fix aim reach load scream
finish truck haul drag snap punch stab sleep breathe chew spit hurt limp rest lock nail smash swing
respect climb track fear worry stuff matter tremble panic flee charge collect mark drill
"""
# a short sentence a person really says with no verb: a word of feeling, a curse, or a short question ('The kennel?', 'Okay.', 'Fucking animals.')
INTERJ = set("""okay ok fine sorry yes yeah yep no nah nope hey look listen thanks thank done sold sure alright right good great well please
damn shit fuck fucking hell god jesus christ bueno órale orale ni mira oye wow huh man bro boss more""".split())
VERBS = set(_V.split())


def _is_verb(w):
    w = w.lower().strip("'’")
    if w.endswith("n't") or w.endswith("n’t"):
        return True
    if w in VERBS or re.search(r"(’|')(s|re|m|ll|ve|d)$", w):
        return True
    for suf, back in (('ing', ''), ('ing', 'e'), ('ed', ''), ('ed', 'e'), ('d', ''), ('es', ''), ('s', ''), ('ies', 'y'), ('ied', 'y')):
        if w.endswith(suf) and (w[:-len(suf)] + back) in VERBS:
            return True
        if suf in ('ing', 'ed') and w.endswith(suf) and len(w) > len(suf) + 2 and w[-len(suf) - 1] == w[-len(suf) - 2] and w[:-len(suf) - 1] in VERBS:
            return True
    return False


def sentences(t):
    t = re.sub(r'\{[^}]*\}', 'X', t)
    parts = re.split(r'(?<=[.!?])\s+|(?<=[.!?]["”’])\s+', t.strip())
    return [p for p in parts if re.search(r'[A-Za-z]', p)]


def is_label(t):
    s = t.strip()
    return not re.search(r'[.!?]$', s) and len(re.findall(r"[A-Za-z0-9][\w'’]*", s)) <= 5 and len(sentences(s)) <= 1


# HOLLOW: shorthand a machine cannot hear, by hand (his own screenshots first, 552(a)); a line is HOLLOW when it holds one of these
HOLLOW = [
    'ON A BELT. LET GO, IT FIGHTS.', 'THEY TAKE ANY OF IT', 'A SMALL PLACE PAYS LESS', 'A DOG FROM THE WATCH', 'THEY WILL HEAR',
    'Drink, and I tell you', 'Count heads', 'rounds-free', 'spends rounds', 'spends nothing',
]


def check(t):
    """the reasons a line fails; [] is a pass"""
    why = []
    if BLEEP.search(t):
        why.append('BLEEP')
    if PAYS.search(t):
        why.append('PAYS')
    if any(h.lower() in t.lower() for h in HOLLOW):
        why.append('HOLLOW')
    if is_label(t):
        return why
    S = sentences(t)
    for s in S:
        if len(re.findall(r"[A-Za-z0-9][\w'’-]*", s)) > 26:
            why.append('LONG'); break
    if len(S) >= 2:
        for s in S:
            ws = re.findall(r"[A-Za-zÁÉÍÓÚÑáéíóúñ][\w'’]*", s)
            if not ws or any(_is_verb(w) for w in ws):
                continue
            if len(ws) <= 4 and s.rstrip().endswith('?'):
                continue   # 'The kennel?', 'New here?': a short question is how people talk
            if len(ws) <= 3 and (ws[0].lower() in INTERJ or CURSES.search(s)):
                continue   # 'Okay.', 'Sorry, mijo.', 'Fucking animals.'
            why.append('CLIPPED'); break
    ws = [w.lower() for w in re.findall(r"[A-Za-z']+", t)]
    grams = collections.Counter(tuple(ws[i:i + 4]) for i in range(len(ws) - 3))
    if any(n > 1 for g, n in grams.items() if not all(x in ('the', 'a', 'of', 'to', 'and', 'it', 'is', 'you') for x in g)):
        why.append('SAID_TWICE')
    return why


SPOKEN = {'a keeper', 'the elder', 'a man on the lot', 'the bar', 'the street', 'the kennel'}


def measure(L=None):
    L = L if L is not None else lines()
    fails = [dict(x, why=check(x['line'])) for x in L]
    fails = [x for x in fails if x['why']]
    kinds = collections.Counter(w for x in fails for w in x['why'])
    by = collections.OrderedDict()
    for x in L:
        b = by.setdefault(x['who'], {'lines': 0, 'curse': 0, 'spanish': 0, 'fail': 0})
        b['lines'] += 1
        b['curse'] += 1 if CURSES.search(x['line']) else 0
        b['spanish'] += 1 if SPANISH.search(x['line']) else 0
    for x in fails:
        by[x['who']]['fail'] += 1
    return {'lines': len(L), 'fail': len(fails), 'kinds': dict(kinds), 'by': by, 'fails': fails}


def main():
    M = measure()
    if '--write-old' in sys.argv:
        os.makedirs(os.path.join(ROOT, os.path.dirname(OLD)), exist_ok=True)
        old = {'draft': False, 'by': 'WORDS FIVE, tools/bohemia_words_five_plain.py --write-old',
               '_about': 'THE OLD TOWN WORDS (rule 539(d)): the lines in WORDS FIVE\'s half that still fail the plain-English check. '
                         'gates/the_town_words_are_whole_english_gate.py refuses any failing line not on this list, and refuses an entry '
                         'whose line is no longer in the game, so the list only gets shorter until it is empty. Never add a line here.',
               'count': len(M['fails']),
               'lines': sorted({x['line'] for x in M['fails']})}
        old['count'] = len(old['lines'])
        json.dump(old, open(os.path.join(ROOT, OLD), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
        open(os.path.join(ROOT, OLD), 'a').write('\n')
        print('wrote %s: %d old lines' % (OLD, old['count']))
    if '--json' in sys.argv:
        print(json.dumps({k: v for k, v in M.items() if k != 'fails'}, indent=1, ensure_ascii=False)); return 0
    print('WORDS FIVE\'S HALF: %d lines read, %d fail' % (M['lines'], M['fail']), dict(M['kinds']))
    print('%-22s %6s %6s %6s %8s %6s' % ('who', 'lines', 'fail', 'curse', 'curse%', 'spanish'))
    for w, b in M['by'].items():
        print('%-22s %6d %6d %6d %7.0f%% %6d' % (w, b['lines'], b['fail'], b['curse'], 100.0 * b['curse'] / max(1, b['lines']), b['spanish']))
    if '--fails' in sys.argv:
        for x in M['fails']:
            print('  %-8s %s %s: %s' % (','.join(x['why']), x['file'].split('/')[-1], x['where'], x['line'][:150]))
    return 0


if __name__ == '__main__':
    sys.exit(main())
