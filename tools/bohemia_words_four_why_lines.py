#!/usr/bin/env python3
"""THE WHY LINES, REWRITTEN (WORDS FOUR 12/6/26; VAMILY rules 449(a), 539(f), 552, 553, 554; ask rows 973, 974, 976, 977).
Research first (rule 556): records/BOHEMIA_WORDS_FOUR_HOW_PEOPLE_TALK_THE_RESEARCH_12_6_26.md. The voice: laws/BOHEMIA_LAW_THE_VOICE_11_17_26.md.

PAOLO 12/6, on job.kids: 'They sent grown men after kids, but we have more rocks. What the fuck does that mean?'
Every sentence of records/target/bb/fight_reasons.json, rule by rule, in the order the file keeps them: one plain sentence a person
would say, that tells him why they are fighting him, from their side (their leader) or his (one of his men, when a beast or the dead
cannot talk). People curse in full where a real person in that spot would (553): road crews, the kids, the heavies, his men in a
fight; the cold ones (the House) and the scared ones (the Block Watch) less. Each sentence keeps the truth it had (the 'if' facts
by its place in the list are unchanged): a line that names the road or the street still needs the sky, a line that says he was paid
to clear them still needs a clearing job.

What the fight's own checker asks of every line (gates/the_why_line_gate.js W5): one sentence ending in a full stop, 16 words at
most as said, plain letters, no Spanish word; his men's lines carry one {boss} and read right alone ('we' becomes 'I'), so none
says "we're".

   python3 tools/bohemia_words_four_why_lines.py           write the lines into the table, mark them, open the mouth
   python3 tools/bohemia_words_four_why_lines.py --check   exit 1 if the table does not hold these lines
"""
import json, os, re, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
TABLE = 'records/target/bb/fight_reasons.json'
MARKS = 'records/words_two/the_voice_marks.json'
SWITCH = 'records/words_two/the_voice_switch.json'
MOUTH = 'fight: the why line'
HIS_GO = {'mouth': MOUTH, 'said': 'All the broken English in this game needs to be fixed, bro. All of it.',
          'from': 'records/BOHEMIA_EVERYTHING_HE_ASKED_10_24_26.md', 'date': '12/6',
          'by': 'WORDS FOUR, rules 539(f), 552, 553 (553(b): rule 465\'s freeze lifted, newest wins)'}

NEW = {
 'job.brigands': {'them': ["Somebody paid you to clear us off this road, so come do it, motherfucker.",
                           "You took a job on us, so come and earn your pay."]},
 'job.watch': {'them': ["Somebody paid you to come down our street, and we live here, asshole.",
                        "You took batteries to push us out of our own damn houses."]},
 'job.house': {'them': ["You took a contract on our family, and we don't forget a fucking thing.",
                        "Whoever hired you to hit us can't protect you now."]},
 'job.keepers': {'them': ["You came to kill our animals for some batteries, you son of a bitch.",
                          "Somebody paid you to run us off, and our animals are fucking hungry."]},
 'job.water': {'them': ["They hired you to take our pump, and nobody takes our fucking water.",
                        "Somebody paid you for our water, and you're not walking out with a drop."]},
 'job.kids': {'them': ["Some asshole paid you to run us off, so come catch us, old man.",
                       "You took batteries to come after a bunch of kids, you sick fuck."]},
 'job.heavies': {'them': ["You got paid to move us, and nobody moves us, motherfucker.",
                          "You took a job against us, and whoever paid you just got you fucking killed."]},
 'job.machines': {'them': ["They paid you to break my machines, and I only just fixed the damn things.",
                           "Somebody paid you to scrap my machines, so my machines will tear you apart."],
                  'ours': ["Somebody paid us to scrap these machines{boss}, and they're built to fight back.",
                           "These fucking machines are the job{boss}, and they don't quit."]},
 'job.dead': {'ours': ["We got paid to put the dead back in the ground{boss}, and they're fighting it.",
                       "Somebody paid us to clear out these dead{boss}, so here they fucking come."]},
 'job.beasts': {'ours': ["We got paid to hunt these animals{boss}, and they're fighting for their lives.",
                         "This is the hunt somebody paid us for{boss}, so let's kill these fuckers."]},
 'job.men': {'them': ["Somebody paid you to come for us, so come earn it, motherfucker.",
                      "You took batteries to move us out, and we're not fucking moving."],
             'ours': ["These are the assholes we got paid to clear out{boss}.",
                      "We took the batteries for this job{boss}, so here they come."]},
 'hunted.men.known': {'them': ["There's a price on your name, and we came to fucking collect.",
                               "Your name's worth a lot of batteries now, so we came for your head."],
                      'ours': ["Somebody put a price on us{boss}, and these assholes came to collect it.",
                               "They came for the bounty on our name{boss}, not the cart."]},
 'hunted.men': {'them': ["We've followed your fucking cart all day, and this is where it stops.",
                         "We tracked you for miles for that cart, so hand it over."],
                'ours': ["These fuckers followed the cart all day{boss}, and now they want it.",
                         "They tracked us here for what's in the cart{boss}."]},
 'hunted.beasts': {'ours': ["They've tracked us all day{boss}, and now they're hungry enough to come in.",
                            "Shit, these animals followed us for miles{boss}, and they're starving."]},
 'hunted.dead': {'ours': ["Fuck, the dead have followed us since dark{boss}, and now they've caught up.",
                          "The dead followed us here{boss}, and nobody knows what the hell they want."]},
 'road.men.known': {'them': ["Everybody's heard of your crew, so whoever kills you gets famous, motherfucker.",
                             "If we kill the crew everybody talks about, they'll talk about us instead."]},
 'road.watch.ground': {'them': ["This is our block, and strangers with guns don't walk through it, asshole.",
                                "Nobody walks guns down our street, so you picked the wrong fucking block."]},
 'road.house.ground': {'them': ["We were told to be on the lookout for a rag tag bunch of fuck faces who didn't want to pay their battery tax. After we clean your body, we'll turn you to mystery meat.",
                                "Only our carts use this road, and yours isn't one of ours."]},
 'road.keepers.ground': {'them': ["This is where our herd eats, and you walked right onto it, dumbass.",
                                  "You're standing where our animals eat, so now they'll eat you."]},
 'road.water.ground': {'them': ["All the water out here is ours, and you didn't fucking ask.",
                                "You're on our water line without paying, and out here that gets you killed."]},
 'road.brigands': {'them': ["This is our fucking road, and the toll is your whole cart.",
                            "We want your batteries and your guns, so we'll take them off your fucking bodies.",
                            "A cart that full doesn't get past us, motherfucker."]},
 'road.watch': {'them': ["Armed crews burned our street once, so now we stop every one of you out here.",
                         "We don't know you, and strangers with guns are always bad news."]},
 'road.house': {'them': ["Our family wants what's in that cart, and we always get what we want.",
                         "Your cart is on our road, so we take our cut, and the cut is everything."]},
 'road.keepers': {'them': ["Our herd is fucking starving, and you're the only meat on this road.",
                           "The herd's starving, and you dumb fucks are dinner."]},
 'road.water': {'them': ["You're carrying water you didn't buy from us, so we're taking it back.",
                         "Out here all the water is ours, and now your cart is too, asshole."]},
 'road.kids': {'them': ["That's a nice cart, old man, and it's ours now.",
                        "You've got batteries and we've got shit, so we're taking yours."]},
 'road.heavies': {'them': ["We came for your batteries, and we'll break every bone you've got to get them.",
                           "We're bigger than you, so that fucking cart is ours now."]},
 'road.machines': {'them': ["My machines run on batteries, and you're carrying a whole damn cart of them.",
                            "My machines need your batteries more than you do, so they're taking them."],
                   'ours': ["Somebody sent those fucking machines for our batteries{boss}, and they don't stop.",
                            "Somebody built these things to strip carts{boss}, and ours is next."]},
 'road.dead': {'ours': ["Nobody knows why the dead get up{boss}, but they always come for the living.",
                        "Shit, we walked over where they're buried{boss}, and they want us gone."]},
 'road.scavengers.food': {'ours': ["They smell the food in our cart{boss}, and they're fucking starving.",
                                   "They want the food in the cart{boss}, not us, but they'll go through us."]},
 'road.scavengers': {'ours': ["They're starving{boss}, and we are the only meat on this road.",
                              "There's not a damn thing left out here to eat{boss}, so they're coming for us."]},
 'road.packs': {'ours': ["This pack is hungry enough to hunt people{boss}, and it fucking picked us.",
                         "They've been circling us for a while{boss}, and now they're hungry enough to come in."]},
 'road.stalkers.home': {'ours': ["Shit, this is its hunting ground{boss}, and we walked right into it.",
                                 "It lives here{boss}, and we got way too close to its den."]},
 'road.stalkers': {'ours': ["That fucking thing has been watching us for miles{boss}, and now it's hungry.",
                            "It was waiting for something to eat{boss}, and we walked right up to it."]},
 'road.herds': {'ours': ["Shit, we walked right into the herd{boss}, and now they won't let us out.",
                         "We got too close to their young{boss}, so they're coming at us."]},
 'road.chargers': {'ours': ["This is its ground{boss}, and that big fucker charges anything that stands on it.",
                            "We got too close{boss}, and that animal doesn't know how to back down."]},
 'road.hogs.home': {'ours': ["We got between these fucking hogs and their water{boss}, so they're coming through us.",
                             "This mud hole is theirs{boss}, and we are standing in it."]},
 'road.hogs': {'ours': ["Hogs don't go around anything{boss}, and we are right in their way.",
                        "They'll eat any damn thing that smells like food{boss}, and our cart reeks of it."]},
 'road.giants.home': {'ours': ["We are standing on its den{boss}, and it woke up hungry as hell.",
                               "We walked right into where it sleeps{boss}, and now it's awake."]},
 'road.giants': {'ours': ["That fucking thing needs a ton of meat{boss}, and we are walking meat.",
                          "It came out of a lab and never learned to fear people{boss}, and it's hungry."]},
 'road.beasts.food': {'ours': ["They smell the food in our cart{boss}, and those hungry fuckers want it.",
                               "The food in the cart brought these fuckers in{boss}, and now they've seen us."]},
 'road.beasts': {'ours': ["They're hungry{boss}, and we are the only thing on this road worth eating.",
                          "Lab animals never learned to fear people{boss}, so they just come."]},
 'road.men': {'them': ["We want that cart and every battery on it, motherfucker.",
                       "That cart's worth more than all of you put together, so we're taking it."],
              'ours': ["These assholes want the cart{boss}, and they won't ask twice.",
                       "They're after our batteries{boss}, same as everybody else."]},
 'chase.men': {'them': ["You chased us down, so don't fucking ask why we fight.",
                        "You hunted us down, so now we have nothing left to lose."],
               'ours': ["We ran them down{boss}, so they've got no choice but to fight.",
                        "We came for these assholes{boss}, and they know it."]},
 'chase.beasts': {'ours': ["We ran them down{boss}, and a cornered animal fights like hell.",
                           "We came after them{boss}, so the only way out is through us."]},
 'chase.dead': {'ours': ["Shit, we walked right up on the dead{boss}, and now they've seen us.",
                         "We came looking for the dead{boss}, and they were already waiting for us."]},
 'raid.men': {'them': ["Open the fucking gate. We want your water and your food, and we're taking it either way. How many of yours bleed for it is up to you.",
                       "You built yourself a nice place, so we came to take it, asshole."],
              'ours': ["These fuckers came for what we keep here{boss}, the batteries and the food.",
                       "They want our place{boss}, and everything in it."]},
 'raid.beasts': {'ours': ["They smell the food we keep here{boss}, and they came in after it.",
                          "Our whole place smells like food{boss}, and these things are fucking starving."]},
 'raid.dead': {'ours': ["The dead walked right into our place{boss}, and nobody knows what the hell they want.",
                        "They came to our gate in the dark{boss}, and they won't turn back."]},
 'take.men': {'them': ["This is our home, and you came to take it, you son of a bitch.",
                       "You walked up to our gate with guns, so we'll fight you for every inch."],
              'ours': ["We came to take their place{boss}, so they are fighting for their home.",
                       "This is their home{boss}, so they're going to fight like hell for it."]},
 'take.beasts': {'ours': ["This is their den{boss}, and we walked right into it.",
                          "We came right into where they sleep{boss}, so they're fighting like hell."]},
 'take.dead': {'ours': ["This place belongs to the dead{boss}, and we came to take it.",
                        "The dead were here first{boss}, and they're not fucking leaving."]},
 'pit.men': {'them': ["Nothing personal, but the Mob only pays whoever is still standing.",
                      "The crowd paid to watch somebody die, and it sure as shit won't be me."],
             'ours': ["They want the same purse we do{boss}, and only one side gets paid.",
                      "The Mob put these assholes in here to beat us{boss}, and the crowd's watching."]},
 'pit.beasts': {'ours': ["The Mob starved these animals for the show{boss}, so they'll come straight at us.",
                         "They starved them for the crowd{boss}, and we are the fucking meal."]},
 'pit.dead': {'ours': ["The Mob put the dead in the pit{boss}, and the crowd paid to see it.",
                       "The Mob threw a dead man in here for the crowd{boss}, and it wants us."]},
 'boss.men': {'them': ["You came into my place to kill me, so let's see you fucking try.",
                       "You came all this way to bleed on my floor, so come get it over with."],   # BOSSES EIGHT 12/12 (rule 623(a)): his line is THE POT's own, records/target/bb/boss_lines.json
              'ours': ["We came here to kill him{boss}, and he knows it.",
                       "This is his place{boss}, and the son of a bitch has been waiting for us."]},
 'boss.beasts': {'ours': ["This is the animal we came to kill{boss}, and it's killed better crews than us.",
                          "We tracked it to its own ground{boss}, so now the fucker has to fight."]},
 'boss.dead': {'ours': ["This is the dead thing we came here to destroy{boss}, and it knows it.",
                        "We came looking for it{boss}, and the damn thing was waiting for us."]},
 'guard.men': {'them': ["The boss said nobody gets past here, and that means you, motherfucker.",
                        "We don't know you, but the boss said to stop anybody who walks in."],
               'ours': ["Somebody set these guards on his street{boss}, and we walked right into them.",
                        "They've got one fucking order{boss}, and it's to stop anybody who walks in."]},
 'guard.beasts': {'ours': ["He keeps these animals to guard his place{boss}, and somebody let them loose.",
                           "These are his guard animals{boss}, and we are standing on his fucking ground."]},
 'guard.dead': {'ours': ["Somebody left the fucking dead to guard this place{boss}, and we walked in.",
                         "The dead guard this street for him{boss}, and we are standing on it."]},
 'place.men': {'them': ["You walked into our place looking for trouble, and you found it, asshole.",
                        "Whatever you came in here for, you're not walking out with it."],
               'ours': ["We walked into their place{boss}, so they're throwing us out.",
                        "We came in here on business{boss}, and they don't like our fucking business."]},
 'place.beasts': {'ours': ["They live in here{boss}, and we just walked into their home.",
                           "This is where they nest{boss}, and we just woke the fuckers up."]},
 'place.dead': {'ours': ["This place was theirs when they were alive{boss}, and they never left.",
                         "Shit, the dead still live in here{boss}, and we walked right in on them."]},
 'camp.men': {'them': ["We saw your fucking fire a mile off, and a fire that big means batteries.",
                       "You camped where anybody could see you, dumbass, so we came for your shit."],
              'ours': ["These assholes saw our fire{boss}, and they came for the cart.",
                       "Our fire showed them where we camped{boss}, and they want our batteries."]},
 'camp.beasts': {'ours': ["They smelled the food on our fire{boss}, and they came in out of the dark.",
                          "The smell of our cooking brought these fuckers in{boss}."]},
 'camp.dead': {'ours': ["The dead walk at night{boss}, and our fire showed them where we are.",
                        "The dead came straight to our fire{boss}, and nobody knows what the hell they want."]},
}


# HIS ANSWERS IN THE VOTE TAB ARE THE LINE (notes are rulings, 7/19; rule 553(b): 'his VOTE-tab answers so far are the voice it
# follows'): where he wrote the line himself, said YES to the game's line, or YES to our try, that is the line, word for word, with
# only his voice-to-text slips fixed ('well' for we'll, a comma; CLAUDE.md: never take a garbled word literally). Two of his run past
# one sentence and sixteen words; rule 449(a) asked for one sentence on 11/14, his own lines came after (11/17, 11/25), newest wins.
HIS = [
 {'rule': 'road.house.ground', 'side': 'them', 'i': 0, 'card': 'words-two-hw01-02-the-enemy-says-why-11-17', 'as': 'his own line'},
 {'file': 'records/target/bb/boss_lines.json', 'boss': 'THE POT', 'side': 'them', 'i': 0, 'card': 'words-two-hw01-12-a-boss-meets-you-11-17', 'as': "his own line, THE POT's alone: moved out of the shared boss.men pool (them[1]) to THE POT's own mouth in boss_lines.json (BOSSES EIGHT 12/12, VAMILY rule 623(a)); gates/every_boss_his_own_mouth_gate.js holds it there, verbatim"},
 {'rule': 'raid.men', 'side': 'them', 'i': 0, 'card': 'words-two-hw08-01-raiders-curse-11-22', 'as': 'his YES on our try'},
 {'rule': 'road.keepers', 'side': 'them', 'i': 1, 'card': 'words-two-hw06-05-curse-the-herds-why-11-22', 'as': 'our fix from his note'},
 {'rule': 'road.beasts.food', 'side': 'ours', 'i': 0, 'card': 'words-two-hw07-10-curse-why-the-animals-come-11-22', 'as': 'his YES on our try'},
 {'rule': 'road.beasts', 'side': 'ours', 'i': 1, 'card': 'words-two-hw03-02-why-the-animals-come-11-20', 'as': 'his YES on the line'},
]


def mark_of(rule, side):
    """the reading of each line (rule 455): theirs are a threat said with confidence; his men's are serious, scared of a beast
       (desperate) or of the dead (eerie), cold about men"""
    rid = rule['id']
    if side == 'them':
        return 'a threat', 'confident'
    if '.dead' in rid:
        return 'eerie', 'serious'
    if '.men' in rid or rid.startswith('job.machines') or rid.startswith('road.machines'):
        return 'cold', 'serious'
    return 'desperate', 'serious'


def J(p):
    with open(os.path.join(ROOT, p), encoding='utf-8') as f:
        return json.load(f)


def main():
    D = J(TABLE)
    ids = [r['id'] for r in D['rules']]
    miss = [i for i in ids if i not in NEW] + [i for i in NEW if i not in ids]
    if miss:
        print('rules out of step with the table:', miss)
        return 1
    if '--check' in sys.argv:
        bad = [r['id'] for r in D['rules'] for s in ('them', 'ours') if (r.get(s) or None) != (NEW[r['id']].get(s) or None)]
        print('the table holds the rewrite' if not bad else 'NOT the rewrite: ' + ', '.join(bad))
        return 1 if bad else 0
    raw = open(os.path.join(ROOT, TABLE), encoding='utf-8').read()
    marks = []
    for r in D['rules']:
        a = raw.index('"id": "%s"' % r['id'])
        b = raw.find('"id": "', a + 8)
        b = len(raw) if b < 0 else b
        seg = raw[a:b]
        for side in ('them', 'ours'):
            old, new = r.get(side) or [], NEW[r['id']].get(side) or []
            if len(old) != len(new):
                print(r['id'], side, 'has', len(old), 'lines, the rewrite', len(new))
                return 1
            for o, n in zip(old, new):
                jo, jn = json.dumps(o, ensure_ascii=False), json.dumps(n, ensure_ascii=False)
                if seg.count(jo) != 1 and o != n:
                    print('not found once:', r['id'], o)
                    return 1
                seg = seg.replace(jo, jn, 1)
                sc, se = mark_of(r, side)
                marks.append({'line': n, 'scary': sc, 'second': se, 'by': 'WORDS FOUR 12/6'})
        raw = raw[:a] + seg + raw[b:]
    raw = raw.replace("No sentence is rewritten here (rule 454(a)); a start", "A start")
    if '"his":' not in raw:   # inserted as text after words_max, so every other byte of the table stays as its owners wrote it
        why = ('WORDS FOUR 12/6: where a sentence is his (his own line, his YES on the line or on our try, our fix from his note, in the '
               'VOTE tab), it is listed here with its card; the fight\'s checker holds it to his card and lets it run past one sentence '
               'and words_max (rule 449(a) is 11/14, his answers came after; newest wins). His voice-to-text slips are fixed, nothing else.')
        add = ('  "words_max_his": 40,\n  "his_why": ' + json.dumps(why, ensure_ascii=False) + ',\n  "his": [\n' +
               ',\n'.join('    ' + json.dumps(h, ensure_ascii=False) for h in HIS) + '\n  ],\n')
        k = raw.index('"words_max":')
        k = raw.index('\n', k) + 1
        raw = raw[:k] + add + raw[k:]
    json.loads(raw)
    with open(os.path.join(ROOT, TABLE), 'w', encoding='utf-8') as f:
        f.write(raw)
    M = J(MARKS)
    seen, rows = set(), []
    for m in marks:
        if m['line'] not in seen:
            seen.add(m['line'])
            rows.append(m)
    M[MOUTH] = rows
    with open(os.path.join(ROOT, MARKS), 'w', encoding='utf-8') as f:
        json.dump(M, f, indent=1, ensure_ascii=False)
        f.write('\n')
    S = J(SWITCH)
    S['open'] = [g for g in S.get('open') or [] if g.get('mouth') != MOUTH] + [HIS_GO]
    with open(os.path.join(ROOT, SWITCH), 'w', encoding='utf-8') as f:
        json.dump(S, f, indent=1, ensure_ascii=False)
        f.write('\n')
    print('the why line: %d sentences rewritten, %d marked; the mouth is open on his word (%s)' % (len(marks), len(rows), HIS_GO['from']))
    return 0


if __name__ == '__main__':
    sys.exit(main())
