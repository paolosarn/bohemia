#!/usr/bin/env python3
"""HIS MEN IN A FIGHT, REWRITTEN (WORDS FOUR 12/6/26; VAMILY rules 539, 552, 553; ask rows 960, 974, 976).
Research first (rule 556): records/BOHEMIA_WORDS_FOUR_HOW_PEOPLE_TALK_THE_RESEARCH_12_6_26.md. The voice: laws/BOHEMIA_LAW_THE_VOICE_11_17_26.md.

PAOLO 10/24: 'commentary vibe that people can read like reacting to shit like if someone dies be like oh fuck they got shot'.
PAOLO 11/21: 'real people in the apocalypse are gonna curse'. His men talk in records/target/bb/crew_voices.json, by the kind of man
(the types) and the moment. HIS ANSWERS FIRST, word for word (cards 1.5, 1.8, 1.15, 3.6, 5.5, 5.11; his YES on our tries 6.6, 6.7,
7.3, 7.4, 7.5). Then the curses where a man in a fight would: a friend going down most of all, a miss, a kill, too many of them,
losing; the hothead, the bruiser, the kid, the sergeant and the hustler the most; the believer never (he prays), the quiet man
once. Lines that broke the plain talk check made whole. Only the English lines ('en' and the near/lost_one lists); the Spanglish
twins ('sp') are not touched (no new Spanish, rule 355(a)).

   python3 tools/bohemia_words_four_crew.py           write the lines, mark them, open the two fight mouths
   python3 tools/bohemia_words_four_crew.py --check   exit 1 if the file does not hold these lines
"""
import json, os, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
FILE = 'records/target/bb/crew_voices.json'
MARKS = 'records/words_two/the_voice_marks.json'
SWITCH = 'records/words_two/the_voice_switch.json'
GO = {'said': 'All the broken English in this game needs to be fixed, bro. All of it.', 'from': 'records/BOHEMIA_EVERYTHING_HE_ASKED_10_24_26.md',
      'date': '12/6', 'by': "WORDS FOUR, rules 539, 552, 553 (553(b): rule 465's freeze lifted, newest wins)"}
FIGHT_M, AFTER_M = 'fight: his men mid-fight', 'fight: the survivor after'
AFTER = ('win', 'lost', 'ran', 'wipe')

# (type or 'enemy:<kind>', moment, sub-list or None) -> {old: new}
R = {
 ('hothead', 'hit', 'en'): {"Yeah! Feel that?": "Yeah! Feel that, motherfucker?"},
 ('hothead', 'miss', 'en'): {"Hit the man, not the air!": "Hit the fucking man, not the air!",   # his YES on our try, card 6.6
                             "Are you kidding me?": "Are you fucking kidding me?"},
 ('hothead', 'kill', 'en'): {"Stay down!": "Stay the fuck down!"},
 ('hothead', 'man_down', 'en'): {"They got {name}! Kill them all!": "Fuck! They got {name}! Kill them all!",
                                 "{name}! Oh, they're DEAD for that.": "{name}! Oh, they're fucking DEAD for that."},
 ('hothead', 'man_down', 'near'): {"I was RIGHT next to {name}! Get them!": "I was RIGHT next to {name}! Get those motherfuckers!"},
 ('hothead', 'their_turn', 'en'): {"Come on then!": "Come on then, you pieces of shit!"},
 ('hothead', 'wipe', 'en'): {"Where is my gun. Where is everybody's gun.": "Where's my fucking gun? Where's everybody's gun?"},
 ('hothead', 'ran', 'en'): {"We didn't run. We relocated. Loudly.": "We didn't run, we got the fuck out. There's a difference."},   # his YES, card 7.4
 ('deadpan', 'miss', 'en'): {"The air is dead now.": "Well, the air is dead now."},
 ('deadpan', 'man_down', 'en'): {"{name}. Great. Perfect.": "{name}'s down. Great. Fucking perfect."},
 ('deadpan', 'outnumbered', 'en'): {"Math isn't great today.": "The math is shit today."},
 ('deadpan', 'win', 'en'): {"His boots are my size. He won't mind.": "These nice boots my size. I'm surprised this retard survived this long without a bounty on his toes."},   # HIS, card 1.8
 ('deadpan', 'lost', 'en'): {"Well. That went exactly as badly as it looked.": "Well. That went exactly as shitty as it looked."},
 ('worrier', 'miss', 'en'): {"We're gonna die.": "Oh shit, we're gonna die."},
 ('worrier', 'man_down', 'en'): {"{name}! Oh no. Oh no.": "{name}! Oh fuck. Oh fuck."},
 ('worrier', 'outnumbered', 'en'): {"Too many. Way too many.": "That's too many. Way too fucking many."},
 ('worrier', 'wipe', 'en'): {"I told you. I told you that was a bad idea.": "I told you that was a bad idea. I fucking told you."},
 ('joker', 'man_down', 'en'): {"Not funny. They got {name}.": "Not funny. Fuck. They got {name}."},
 ('joker', 'outnumbered', 'en'): {"{them} on {us}? Who planned this?": "{them} on {us}? Who planned this shit?"},
 ('joker', 'lost', 'en'): {"Well. That's a story nobody's telling.": "Well, that's a story nobody's telling. Ever. Holy shit."},
 ('old_hand', 'man_down', 'en'): {"Lost {name}. Don't stop.": "Shit, we lost {name}. Don't stop."},
 ('old_hand', 'outnumbered', 'en'): {"Too many to rush. Hold.": "There's too damn many to rush. Hold."},
 ('old_hand', 'lost', 'en'): {"We lost. Get up. Count heads.": "We lost. Get up. We need to count what's left."},   # HIS, card 3.6
 ('hype', 'man_down', 'en'): {"OH NO! {name} is DOWN!": "OH FUCK! {name} is DOWN!"},
 ('hype', 'miss', 'en'): {"So close!": "So damn close!"},
 ('hustler', 'hit', 'en'): {"Ka-ching.": "Ka-ching, you piece of shit."},   # HIS, card 1.5
 ('hustler', 'miss', 'en'): {"Ugh. Money in the dirt.": "Shit. That's money in the dirt."},
 ('hustler', 'man_down', 'en'): {"{name}! We need {name}, he owes me!": "Fuck! We need {name}, he owes me!"},
 ('hustler', 'win', 'lost_one'): {"{name}'s share splits between us now. Sad. Lucrative.": "{name}'s share splits between us now. Sad."},   # his YES with 'remove lucrative', card 5.5
 ('quiet', 'man_down', 'en'): {"{name}. No.": "{name}. Fuck."},
 ('kid', 'hit', 'en'): {"I got him! Did you see that?": "I fucking got him! Did you see that?!"},   # his YES, card 7.3
 ('kid', 'miss', 'en'): {"He moved! Not fair.": "He moved! That's not fucking fair."},
 ('kid', 'man_down', 'en'): {"They shot {name}! They actually shot him!": "Oh fuck, they shot {name}! They actually shot him!"},
 ('kid', 'outnumbered', 'en'): {"Oh, this is a lot of guys.": "Oh shit, this is a lot of guys."},
 ('kid', 'lost', 'en'): {"This isn't how the movies go.": "This shit isn't how the movies go."},
 ('believer', 'win', 'en'): {"We pray for them later. Loot first.": "We pray for them later. Grab their shit first."},   # his YES on our try, card 6.7
 ('sergeant', 'miss', 'en'): {"Again! Faster!": "Again, goddamn it! Faster!"},
 ('sergeant', 'man_down', 'en'): {"Man down! {name} is down!": "Man down! Fuck! {name} is down!"},
 ('sergeant', 'outnumbered', 'en'): {"Hold together! Back to back!": "Hold together, damn it! Back to back!"},
 ('sergeant', 'wipe', 'en'): {"{by} beat us once. Once.": "{by} beat us once. Fucking once."},
 ('snob', 'outnumbered', 'en'): {"{them} of them, all in the same ugly jacket.": "There's {them} of them, all in the same ugly jacket."},
 ('snob', 'man_down', 'en'): {"They hurt {name}. Unforgivable.": "They hurt {name}. Those fucking animals."},
 ('truther', 'man_down', 'en'): {"{name}'s down. This was planned.": "{name}'s down. Fuck. This was planned."},
 ('truther', 'miss', 'en'): {"Somebody's jamming us.": "Somebody's fucking jamming us."},
 ('bruiser', 'miss', 'en'): {"Guns. I hate guns.": "Guns. I fucking hate guns."},
 ('bruiser', 'kill', 'en'): {"Sit down.": "Sit your ass down."},
 ('bruiser', 'man_down', 'en'): {"They hit {name}?! Who? WHO?": "They hit {name}?! Who the fuck did that? WHO?"},
 ('bruiser', 'wipe', 'en'): {"{by}. I'm going to find {by}.": "{by} did this. I'm gonna find that motherfucker and every one of his boys."},   # his YES on our try, card 7.5
 ('bruiser', 'lost', 'en'): {"Who hit me? I want names.": "Who the fuck hit me? I want names."},
 ('mother', 'man_down', 'en'): {"{name}! Don't you dare.": "{name}! FUCK!"},   # HIS, card 1.15
 ('mother', 'outnumbered', 'en'): {"Everyone close. Close.": "Everyone get close. Shit. Close."},
 ('gambler', 'man_down', 'en'): {"They took {name}. Bad hand.": "Fuck. They took {name}. Bad hand."},
 ('gambler', 'miss', 'en'): {"Bad beat.": "Shit. Bad beat."},
 ('shellshock', 'man_down', 'en'): {"No. Not {name}. Not again.": "No. Fuck. Not {name}. Not again."},
 ('shellshock', 'miss', 'en'): {"Not again. Not again.": "Shit, not again."},
 ('dreamer', 'outnumbered', 'en'): {"{them} of them between us and home.": "There's {them} of them between us and home."},
 ('dreamer', 'man_down', 'en'): {"Not {name}. He had plans.": "Fuck, not {name}. He had plans."},
 ('enemy:raiders', 'win', None): {"That's the toll. Paid in full.": "Looks like we paid the toll in full and then some."},   # HIS, card 5.11
}
HIS = {'Ka-ching, you piece of shit.': 'words-two-hw01-05-your-man-lands-a-shot-11-17'}   # (marks for his own typed lines are optional; THE VOICE HOLDS H7 holds any that are listed)


def J(p):
    with open(os.path.join(ROOT, p), encoding='utf-8') as f:
        return json.load(f)


def where(cv, key):
    t, m, sub = key
    if t.startswith('enemy:'):
        return cv['enemy'][t[6:]][m]
    x = cv['types'][t]['lines'][m]
    if sub == 'lost_one':
        return x['lost_one']['en']
    return x[sub]


def main():
    cv = J(FILE)
    if '--check' in sys.argv:
        bad = [str(k) + ' ' + n for k, ch in R.items() for o, n in ch.items() if n not in where(cv, k)]
        print('his men hold the rewrite' if not bad else 'NOT the rewrite: ' + '; '.join(bad[:6]))
        return 1 if bad else 0
    marks = {FIGHT_M: [], AFTER_M: []}
    for k, ch in R.items():
        L = where(cv, k)
        for o, n in ch.items():
            if n in L:
                pass
            elif o in L:
                L[L.index(o)] = n
            else:
                print('not found:', k, o)
                return 1
            m = AFTER_M if k[1] in AFTER else FIGHT_M
            sc = 'desperate' if k[1] in ('man_down', 'outnumbered', 'miss', 'lost', 'wipe', 'ran') else 'a threat'
            marks[m].append({'line': n, 'scary': sc, 'second': 'funny' if k[0] in ('joker', 'deadpan', 'hustler', 'snob', 'gambler') else 'serious', 'by': 'WORDS FOUR 12/6'})
    raw = json.dumps(cv, indent=1, ensure_ascii=False) + '\n'
    with open(os.path.join(ROOT, FILE), 'w', encoding='utf-8') as f:
        f.write(raw)
    M = J(MARKS)
    for m, rows in marks.items():
        have = {x['line'] for x in M.get(m) or []}
        M[m] = (M.get(m) or []) + [x for x in rows if x['line'] not in have]
    with open(os.path.join(ROOT, MARKS), 'w', encoding='utf-8') as f:
        json.dump(M, f, indent=1, ensure_ascii=False)
        f.write('\n')
    S = J(SWITCH)
    S['open'] = [g for g in S.get('open') or [] if g.get('mouth') not in (FIGHT_M, AFTER_M)] + [dict(GO, mouth=FIGHT_M), dict(GO, mouth=AFTER_M)]
    with open(os.path.join(ROOT, SWITCH), 'w', encoding='utf-8') as f:
        json.dump(S, f, indent=1, ensure_ascii=False)
        f.write('\n')
    print('his men: %d mid-fight and %d after-fight lines rewritten and marked; both mouths open on his word' % (len(marks[FIGHT_M]), len(marks[AFTER_M])))
    return 0


if __name__ == '__main__':
    sys.exit(main())
