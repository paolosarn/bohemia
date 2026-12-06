"""THE PLAIN TALK CHECK (WORDS FOUR 12/6/26; VAMILY rules 537(c)(e), 539(a)(d), 552(b)(d), 553(c)(d); ask rows 958, 960, 974, 976).

PAOLO 12/6: 'All the broken English in this game needs to be fixed, bro. All of it.' and 'Why is there no cursing in this game?'
THE ONE PLACE that says whether a line a person says is plain, whole English (552(b)) and whether it curses (553(c)). It reads; it
writes nothing. Used by gates/the_old_words_shrink_gate.py and tools/bohemia_words_four_measure.py. No outside library: the game
ships to a cheap laptop (rule 512) and the suite runs on a bare box, so the grammar check is a word list, not a model.

faults(line, kind) -> list of fault names. kind is 'say' (a person talking: the default), 'bark' (a man shouting mid-fight: an
exclamation of up to six words may have no verb, 'Man down!'), or 'button' (the player's own choice: never Spanish, rule 9/21).

THE FAULTS (each is one of his complaints, named in his words where he gave them):
  no_verb     a sentence of four words or more with no verb in it: 'Two days no food.', 'A DOG FROM THE WATCH' (552(a): 'a sentence
              missing its verb'). A short reply ('Smart.', 'Five. Okay.') is how people talk and passes.
  shorthand   the lanes' shorthand in a mouth (552(a)): three capital words in a row ('ON A BELT. LET GO, IT FIGHTS.'), a colon,
              '+', '&', '/', or a number glued to letters ('3x').
  long        a sentence over 22 words, or a line over 60 words (eighth-grade reading, 8/24; 'overkill with the amount of texts').
  repeat      the same four words twice in one line (537(c): 'the speech that repeats itself back').
  hard        the line reads above ninth grade (Flesch-Kincaid on the whole line; plain words, short sentences, 8/24).
  it_pays     'it pays' / 'it doesn't pay' (rule 470(g): 'What do you mean it pays?').
  vegas       'Las Vegas' in a mouth (11/3: 'Bohemia is Las Vegas').
  dash        a long dash or two hyphens (CLAUDE.md: never em dashes).
  bleep       a curse with stars or dashes in it (467: in full, never bleeped).
  spanish     only for kind 'button': the player never speaks Spanish (9/21).
  riddle      a line on the hand list RIDDLES below: a line he would have to decode (539(f): 'What the fuck does that mean?').
"""
import re

CURSE = re.compile(r"\b(fuck\w*|motherfuck\w*|shit\w*|bullshit|damn\w*|goddamn\w*|ass|asses|asshole\w*|dumbass\w*|jackass\w*|"
                   r"bitch\w*|cunt\w*|bastard\w*|piss\w*|prick\w*|dick\w*|hell|pendejo\w*|cabr[oó]n\w*|chingad\w*|pinche)\b", re.I)
BLEEP = re.compile(r"\b[fs](?:\*+|-{2,})\w*|\b\w\*{2,}\w*", re.I)
SPAN = re.compile(r"\b(mijo|mija|jefe|jefa|carnal|pues|órale|orale|mira|bueno|ni modo|gracias|oye|compa|cabr[oó]n|hijo|hija|ay|s[ií]|"
                  r"ya sabes|bienvenido|todo|mano|amigo|lana|verga|d[oó]nde|qu[eé]|nada|dios|señor[a]?|senor[a]?|hermano|güey|guey|"
                  r"ándale|andale|verdad|cuidado|mucho|ahorita|vámonos|vamos|chingado|pinche|nadie|abuela|vato|pendejo|eso|ven|este|la)\b", re.I)

# a verb is any of these, any form; the list leans wide (a word that is a noun and a verb counts as a verb), so the check only
# catches a sentence that plainly has none
_BASE = """be am is are was were been being do does did done doing have has had having can could will would shall should may might must
ought let lets get gets got gotten go goes went gone come came take took taken make made say said tell told know knew known think thought
see saw seen look want need give gave given find found keep kept put pay paid owe hold held stand stood leave left feel felt bring brought
buy bought sell sold eat ate eaten drink drank drunk run ran walk talk call try ask use work help kill shoot shot hit hurt fight fought
die died live stop start turn move carry show hear heard wait watch steal stole stolen hide hid hidden sleep slept wake woke fall fell
drop break broke broken build built burn burnt send sent spend spent lose lost win won beat bite bit bitten catch caught chase follow
track hunt clear push pull throw threw thrown cut set sit sat lie lay laid smell smelt mean meant remember forget forgot forgotten trust
like love hate fear guess wonder believe swear swore sworn bet owe sing sang pray cry laugh scream yell shout care mind matter count
open close shut lock fix scrap strip charge circle root draw drew drawn wear wore worn feed fed grow grew grown teach taught learn read
write wrote written ride rode ridden drive drove driven fly flew flown swim swam climb jump crawl kneel knelt pick choose chose chosen
hand serve save spare rob loot collect earn finish quit end belong happen seem become became sound smell taste touch ring rang
hang hung shake shook bleed bled breathe sweat starve rot freeze froze frozen kick punch stab slit gut skin cook boil fry trade deal dealt
deliver guard protect defend attack ambush raid take tax charge cost owe rent own share split hire fire sell bury dig dug mark sign
answer reply thank sorry please welcome bless curse damn fuck screw piss shit suck blow blew blown cover check clean shine wash dress
waste wish hope plan promise warn threaten sound float sink sank sunk return reach touch need used listen notice wait mean worry bother
apply fit miss hold lead led meet met shall happen stay keep allow let tear tore torn sweep swept dare drag weigh last stink stank
point sniff snap tie step knock bust dump load unload haul tow ship land die kill rule pass wipe slice chop dump
pet lend borrow sell visit join leave quit nod smile grin wave lift sizes size heal heals pin aim reload duck run sit kneel bleed smoke spit roll dance sneak scout patrol camp march rest wait sniff hunt herd eat drink scare spook bury loot strip mug con cheat lie agree refuse deny admit accept offer expect forgive blame tease trick rip ruin spill fill empty pour mix spread stack pack wrap mean hit miss connect lose gain pray kiss hug fuck screw stink log ride wire tape weld solder patch sew stitch match suit
worship loop crack braid boil test drain"""
_IRREG = set(_BASE.split())
_CONTR = re.compile(r"(n't|'s|'re|'m|'ll|'ve|'d)$", re.I)
_SKIP = set('the a an and or but of to in on at by for with from up down out off over into onto this that these those my your his her its our their '
            'i you he she it we they me him us them who what where when why how no not all any some every each one two three'.split())


def _is_verb(w):
    w = w.lower().strip("'")
    if not w:
        return False
    if _CONTR.search(w):
        return True
    if w in _IRREG:
        return True
    for suf, back in (('ing', ''), ('ing', 'e'), ('ed', ''), ('ed', 'e'), ('d', ''), ('es', ''), ('s', ''), ('ies', 'y'), ('ied', 'y')):
        if w.endswith(suf):
            stem = w[:len(w) - len(suf)] + back
            if stem in _IRREG:
                return True
            if suf in ('ing', 'ed') and len(stem) > 2 and stem[-1] == stem[-2] and stem[:-1] in _IRREG:
                return True
    return False


def _words(s):
    return re.findall(r"[A-Za-zÀ-ÿ]+(?:'[A-Za-z]+)?", s)


def sentences(line):
    """split a line into sentences; a fill slot ({pay}) counts as a word"""
    s = re.sub(r"\{[a-z_]+\}", "X", str(line))
    s = re.sub(r"\([^)]*\)", " ", s)          # a stage note in brackets is not said
    parts = re.split(r"(?<=[.!?])\s+|\.\.\.\s*|(?<=[.!?])[\"']\s+", s)
    return [p.strip() for p in parts if p and _words(p)]


# words every reader knows that a syllable count calls hard: the game's money, the everybody words, the curses
_PLAIN_LONG = set('''battery batteries everybody anybody somebody nobody everything anything something motherfucker motherfuckers
motherfucking whatever whoever however everyone anyone someone'''.split())


def _syll(w):
    w = w.lower()
    if w.strip("'s") in _PLAIN_LONG or w in _PLAIN_LONG:
        return 2
    v = re.findall(r"[aeiouy]+", w)
    n = len(v)
    if w.endswith('e') and n > 1 and not w.endswith(('le', 'ee')):
        n -= 1
    return max(1, n)


def grade(line):
    S = sentences(line)
    W = [w for s in S for w in _words(s)]
    if not S or not W:
        return 0.0
    return 0.39 * (len(W) / len(S)) + 11.8 * (sum(_syll(w) for w in W) / len(W)) - 15.59


# THE HAND LIST: lines that pass every machine check and still make him decode them. Read by WORDS FOUR, line by line, 12/6.
# A line here fails until it is rewritten; the list only grows when a reader finds another, and says why beside it.
RIDDLES = {
    "They sent grown men after kids, and we still have more rocks.": "his own example (539(f)): a taunt to decode, never says why",
    "Beat the crew everyone talks about, and they talk about us.": "a saying, not a reason; who beats whom is unclear",
    "You drank from our pump, and now you owe the desert.": "'owe the desert' is a riddle",
    "Somebody wants our animals gone, so they sent you to feed them.": "'feed them' means 'you will be eaten': decode",
    "Whoever paid you should have paid for more men.": "a quip; the reason is left out",
    "Our fire showed them where the batteries sleep{boss}.": "'where the batteries sleep' is a picture to decode",
    "They came to the fire{boss}, the way the dead do.": "'the way the dead do' says nothing",
    "Somebody sold the Mob a ghost{boss}, and we are the show.": "'sold the Mob a ghost' is a riddle",
    "This is the one we came for{boss}, and it has been dead a long time.": "half a reason, half a mood",
    "His next fight teaches him half again": "552(a) his screenshot: shorthand",
}


def faults(line, kind='say'):
    out = []
    s = str(line)
    if not s.strip():
        return out
    S = sentences(s)
    W = _words(re.sub(r"\{[a-z_]+\}", "X", re.sub(r"\([^)]*\)", " ", s)))
    for sen in S:
        ws = [w for w in _words(sen)]
        if kind == 'button' or (kind == 'bark' and len(ws) <= 6):
            continue
        if len(ws) >= 4 and not any(_is_verb(w) for w in ws):
            out.append('no_verb')
            break
    said = re.sub(r"\([^)]*\)", " ", s)
    ww = _words(said)
    cw = [w for w in ww if len(w) >= 2 and w.isupper() and w not in ('OK', 'TV', 'ID', 'SOS')]
    caps = (re.search(r"\b[A-Z]{2,}(?:'[A-Z]+)?\s+[A-Z]{2,}(?:'[A-Z]+)?\s+[A-Z]{2,}\b", said) or (len(cw) >= 3 and len(cw) * 2 >= len(ww))) \
        and not (kind == 'bark' and '!' in said)
    glyph = re.search(r"\s[+&/]\s|\b\d+[a-z]{1,2}\b", said) or (kind != 'button' and ':' in said)
    if caps or glyph:
        out.append('shorthand')
    if any(len(_words(x)) > 22 for x in S) or len(W) > 60:
        out.append('long')
    toks = [w.lower() for w in W]
    seen = set()
    for i in range(len(toks) - 3 if kind != 'bark' else 0):
        g = tuple(toks[i:i + 4])
        if g in seen:
            out.append('repeat')
            break
        seen.add(g)
    if len(W) >= 8 and grade(s) > 9.0:
        out.append('hard')
    if re.search(r"\bit (?:still )?(?:pays|doesn't pay|does not pay|won't pay|will pay)\b", s, re.I):
        out.append('it_pays')
    if re.search(r"las vegas", s, re.I):
        out.append('vegas')
    if '—' in s or '–' in s or '--' in s:
        out.append('dash')
    if BLEEP.search(s):
        out.append('bleep')
    if kind == 'button' and SPAN.search(s):
        out.append('spanish')
    if s.strip() in RIDDLES:
        out.append('riddle')
    return out


def curses(line):
    """does the line carry a real curse, in full (553(c))? 'hell' counts only as a curse ('the hell', 'go to hell', 'hell of')"""
    s = str(line)
    for m in CURSE.finditer(s):
        w = m.group(0).lower()
        if w == 'hell' and not re.search(r"\b(the hell|to hell|hell of|hell out|hell no|hell yes|bloody hell|what the hell|like hell|as hell)\b", s, re.I):
            continue
        if w.startswith('dick') and re.search(r"\bdickens\b", s, re.I):
            continue
        return True
    return False


def letters(x):
    """a line by its letters only, for matching his words across his voice-to-text slips (an apostrophe, a comma)"""
    return re.sub(r'\s+', ' ', re.sub(r'[^a-z ]+', '', str(x or '').lower().replace('{boss}', ', boss'))).strip()


def his_lines(J):
    """every line he wrote or said YES to in the VOTE tab's homework (his own line, the game's line, our try, our fix from his note),
       by letters: his voice by definition, so the check never refuses it. J reads a JSON file by its repo path."""
    reg = J('records/target/BOHEMIA_VOTE_REGISTRY.json')
    up = {}
    for v in reg.get('verdicts') or []:
        if v.get('vote') == 'up':
            up.setdefault(v.get('id'), []).append(v.get('said') or '')
    out = set()
    for it in reg.get('items') or []:
        hw = it.get('homework')
        if not hw or it.get('id') not in up:
            continue
        fixed = None
        try:
            f = J('records/target/words_two/homework_%02d.json' % int(hw.get('sheet')))
            fixed = next((c.get('fixed') for c in (f.get('cards') or f) if c.get('id') == it['id']), None)
        except (OSError, ValueError, TypeError, KeyError):
            pass
        for w in [hw.get('line'), hw.get('try'), fixed] + up[it['id']]:
            if w:
                out.add(letters(w))
    return out
