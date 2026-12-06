#!/usr/bin/env python3
"""NO MINI SETTLEMENTS: THE REAL PLACES' VISITS BECOME THEIR ONE THING (WORLD THIRTY B, 12/6/26; VAMILY rule 559).

Paolo 12/6: 'It's either a full-on settlement or not, bro. Wasting my time. There's nothing that it offers.'
Record (rule 556, before the build): records/BOHEMIA_WORLD_30_THE_PLACES_ARE_LOCATIONS_12_6_26.md s6 and s7.

A one-time migration of records/target/bb/real_places.json, kept so the change is readable and repeatable (git is the memory):
  - 'Walk in.' is gone from every place (559(c): the card pointed at the thing he hates); the way out is the card's own 'Walk on.'
    (slices/bohemia_place_visits.js adds it to every card, so no place can lack it).
  - each place's choices are put in the order of its ONE thing (s7's table): the fight or the search first, the other way second;
    a third waits behind them and shows only when one of the two is spent (the card never shows more than two and the way out).
  - what the record named and the file lacked: the shelter's feral pack, the mast's names at Channel 8 (a boss's door), the boat ramp
    at Callville Bay, the lab's board reads the boss's sign, the museum's cases bring the lab out of the fog, the scrap mill's deal and
    its yard; a search's bad luck can cut a man ('{man}', filled from his company when he chooses).
  - THE PRIZE, ONCE A GAME (Battle Brothers' legendary reward): the first win of the place's fight pays a thing he cannot get any other
    way; THE REST: the line a spent place says while a crew moves back in.
Every visit stays draft:true. Run once: python3 tools/bohemia_world30b_no_mini_settlements_migrate.py  (--check: exit 1 if not applied)
"""
import json, re, sys, os

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
DATA = os.path.join(ROOT, 'records/target/bb/real_places.json')

ABOUT = ("THE VISIT (WORLD 14 11/8, VAMILY rule 436(b); AMENDED WORLD THIRTY B 12/6, rule 559: NO MINI SETTLEMENTS). A real place is "
         "not a settlement: arriving, ONE thing happens, Battle Brothers' way of entering a location (a picture, a few lines, two or three "
         "choices, and always the way out). 'who' talks (a face from engine/bohemia_crew_faces.js), 'says' is their line, each of 'opts' "
         "is a choice: 't' the words on the button, 'need' what it asks you to have (food, bats, men), 'fx' what it does in the road's own "
         "words (bats, food, gear, man, mood, mins, flag, chance, say, wound {name '{man}' is one of his men}, open {id}, boss {find}, "
         "home {kind, build, name}, goods {id, n, each}; 'fight' is a fight here: foe a faction of records/target/bb/bohemia_enemies.json "
         "or brigands, n a number or 'party', skulls, label (the words name who, rule 554), win and lose; 'post' a line on the feed), "
         "'once' true (gone once chosen) or 'won' (gone once the fight is won), 'every_days' (back after that many days). The card shows "
         "the first TWO choices left, in order, and 'Walk on.' (the card adds it: costs nothing, the place waits). A fight pays like a "
         "job of its size and a search walking pay for its hours, worked out by engine/bohemia_locations.js from records/target/bb/"
         "job_pay.json and added to the place's own finds (the chip shows the sum). 'prize' is paid once a game, the first time 'prize_on' "
         "(the fight, else the first choice) is won or done. When every choice is spent the place rests 'rest_days' "
         "(records/target/bb/locations.json rest_days by default) and says 'rest'; then a crew moves back in and its thing is there again. "
         "Nothing here opens a settlement screen (gates/no_mini_settlements_gate.js). 'line' is a queue: the next one at the front every "
         "'every_days', '{name}' '{says}' '{look}' '{bg}' '{yes}' read from him. slices/bohemia_place_visits.js reads this.")

WOUND = lambda hp, say: {"wound": {"name": "{man}", "hp": hp}, "say": say}

def opt(v, oid):
    for o in v['opts']:
        if o.get('id') == oid:
            return o
    raise KeyError(oid)

def order(v, ids):
    by = {o['id']: o for o in v['opts']}
    v['opts'] = [by[i] for i in ids if i in by] + [o for o in v['opts'] if o['id'] not in ids]

def migrate(j):
    P = {p['id']: p for p in j['places']}
    for p in j['places']:
        u = p.get('use')
        if isinstance(u, dict) and 'screen' in u:
            u['screen'] = 'no settlement screen (rule 559): arriving, its one thing (the visit below)'
        v = p.get('visit')
        if not v:
            continue
        v['opts'] = [o for o in v['opts'] if not o.get('in')]

    # ---- the lab: pen four first; the board reads the boss's sign too (a boss's door)
    v = P['the_lab']['visit']; order(v, ['pens', 'board'])
    opt(v, 'board')['fx']['boss'] = {"find": True}
    v['prize'] = {"fx": {"gear": "scoped_deer_rifle"}, "name": "THE GATE GUARD'S DEER RIFLE",
                  "say": "Behind the gate hut, in a locker nobody had the key to: the guard's scoped deer rifle, oiled, wrapped in a lab coat."}
    v['rest'] = "Pen four is chained again. The tech says something always gets into an empty pen. Give it about {days} days."
    v['rest_days'] = 6

    # ---- the bank: the boxes may wake the men upstairs; the upstairs fight pays the guard's carbine
    v = P['the_bank']['visit']; order(v, ['boxes', 'upstairs'])
    opt(v, 'boxes')['fx']['chance']['no'].update(WOUND(8, "Most of them were open already. The drill carried up the stairwell: somebody threw a filing cabinet down it. {man} caught the corner of it. Two batteries in a box full of letters."))
    v['prize'] = {"fx": {"gear": "guard_carbine"}, "name": "THE BANK GUARD'S CARBINE",
                  "say": "In the guard room on the fourth floor, still in its rack, still locked: the bank guard's carbine. The teller hands you the key. He kept it in his shoe."}
    v['prize_on'] = 'upstairs'
    v['rest'] = "The upper floors are quiet. People always come back to a building with a roof, the teller says. About {days} days."

    # ---- the home centers
    v = P['the_home_center_east']['visit']; order(v, ['aisle', 'back'])
    v['prize'] = {"fx": {"gear": "splitting_maul"}, "name": "A SPLITTING MAUL", "say": "Under their bedrolls: a splitting maul with the price sticker still on it. The manager says it was the last one, and the first thing taken."}
    v['rest'] = "The lumber aisle is empty. Somebody always beds down in it. Give it about {days} days."
    v = P['the_home_center_west']['visit']
    v['rest'] = "The dock is picked clean. The key cutter says a truck nobody drives still turns up with stock some weeks. About {days} days."

    # ---- Clark Station: the plant first
    v = P['clark_station']['visit']; order(v, ['guards', 'charge'])
    v['prize'] = {"fx": {"gear": "pipe_wrench"}, "name": "THE OPERATOR'S WRENCH", "say": "The operator gives you the wrench he opened the boiler hatch with, thirty years in his hand. Somebody always holds the mint, he says. Hold it with this."}
    v['rest'] = "Nobody holds the racks right now. Somebody always does, the operator says. About {days} days."

    # ---- Lenzie: the battery room may bring the scrappers' trucks
    v = P['lenzie_station']['visit']; order(v, ['switchyard', 'battery_room'])
    opt(v, 'battery_room')['fx']['chance']['no'].update(WOUND(10, "Most of the room was dead, the acid gone to crust. A cell split in {man}'s hands and the acid went through his sleeve. Four batteries out."))
    v['prize'] = {"fx": {"home": {"kind": "build", "build": "solar", "name": "THE SWITCHYARD'S PANEL ROW"}}, "name": "THE SWITCHYARD'S PANEL ROW",
                  "say": "The watcher gives you the panel row off the switchyard roof. For your place, he says. The turbines will not need it until the gas comes back."}
    v['prize_on'] = 'switchyard'
    v['rest'] = "The switchyard is empty. The scrappers come back for the copper, they always do. About {days} days."

    # ---- Shark Reef: the glass cuts
    v = P['shark_reef']['visit']
    opt(v, 'tunnel')['fx']['chance']['no'].update(WOUND(6, "Somebody cleared the gift shop first. The tunnel glass has a crack in it now and {man} put his hand on it. One battery."))
    v['rest'] = "The aquarist says to let the tank settle. The big ones remember you. About {days} days."

    # ---- the animal shelter: the feral pack at the fence first (dogs), the keeper second, feeding them behind
    v = P['the_animal_shelter']['visit']
    v['opts'].insert(0, {"id": "pack", "t": "Drive the feral pack off the fence.", "once": "won", "fx": {"fight": {
        "foe": "dogs", "n": "party", "skulls": 1, "label": "the feral dogs at the fence",
        "win": {"food": 2, "mood": {"act": "favor", "place": "near"}, "flag": "shelter_pack",
                "say": "The pack breaks for the wash. The keeper's dogs never barked, they watched. She hands you two nights of the food she was saving for the pack."},
        "lose": {"food": -2, "say": "The pack got into the wagon on the way out. The keeper's dogs watched that too."}}}})
    order(v, ['pack', 'keeper', 'feed'])
    v['rest'] = "The fence is quiet. The ones from the washes come back when they are hungry. About {days} days."

    # ---- the Mob Museum: the debt first
    v = P['the_mob_museum']['visit']; order(v, ['debt', 'tour'])
    v['prize'] = {"fx": {"gear": "pawn_katana"}, "name": "A KATANA FROM THE FAMILY'S PAWN SHOP", "say": "The docent adds a katana from the family's pawn shop, wrapped in a newspaper from the week the dollar died. For the collector, he says."}
    v['rest'] = "Nobody owes the family anything right now. Somebody always will. About {days} days."

    # ---- the natural history museum: the cases bring the lab out of the fog
    v = P['the_natural_history_museum']['visit']
    opt(v, 'cases')['fx']['open'] = {"id": "the_lab"}
    v['rest'] = "The keeper is sleeping under the T. rex. Come back in about {days} days."

    # ---- Channel 8: a boss's door: the names on the mast
    v = P['the_tv_station']['visit']
    v['opts'].insert(0, {"id": "mast", "t": "Read the names on the mast with her.", "once": True, "boss_door": True, "fx": {
        "mins": 60, "boss": {"find": True}, "flag": "channel8_mast",
        "say": "She reads the week's names off the mast, the missing and the found. One name is not a person. It is a place, with a warning after it. She circles it on your map for you."}})
    order(v, ['mast', 'air', 'studio_b'])
    v['rest'] = "Nothing on the air until Thursday, if the generator starts. About {days} days."

    # ---- the bus yard, the cooling center, the greenhouses
    P['the_bus_yard']['visit']['rest'] = "Every dead bus here is stripped for now. The yard tows more in. About {days} days."
    P['the_cooling_center']['visit']['rest'] = "The aide is asleep on a cot by the generator. Come back in about {days} days."
    v = P['the_greenhouses']['visit']; order(v, ['doors', 'greens'])
    v['prize'] = {"fx": {"home": {"kind": "build", "build": "garden", "name": "A GROW TOWER FROM THE GREENHOUSES"}}, "name": "A GROW TOWER FOR YOUR PLACE",
                  "say": "The grower pulls one of her towers out of the row and ties it to your wagon. For your place, she says. It grows on a cup of water a plant."}
    v['rest'] = "The greens are cut. They grow back in about {days} days."

    # ---- the dome: the arcade first; the battery room may get you caught
    v = P['the_dome']['visit']; order(v, ['arcade', 'battery_room'])
    opt(v, 'battery_room')['fx']['chance']['no'].update(WOUND(8, "Three cells. The rest are swollen and hot to the touch. The crew caught {man} on the way out of the lift hill. At eleven the coaster runs anyway."))
    v['prize'] = {"fx": {"gear": "box_smg"}, "name": "THE ARCADE BOSS'S GUN", "say": "The arcade crew's boss left his gun in the prize counter, under the stuffed animals. The mechanic gives it to you with a ticket for it."}
    v['rest'] = "The arcade is empty. At eleven the coaster runs once, empty. Another crew moves in, give it about {days} days."

    # ---- the scrap mill: a deal and a fight, never a stall
    m = P['the_scrap_mill']
    m['visit'] = {
        "head": "THE SCRAP MILL · NORTH LAS VEGAS",
        "who": {"name": "THE SHREDDER MAN", "look": "cast_barearms", "from": "on the scale at THE SCRAP MILL"},
        "says": "Copper is the only money that does not lie, jefe. We pull it out of the dead houses and the dead cars and coil it. A batch a week, and I sell it at what it cost me. Carry it where they don't make it and you double your batteries. The scrappers from the wash want the yard. Every night they cut the fence, every morning I fix it.",
        "opts": [
            {"id": "wire", "t": "Buy the week's copper wire at the maker's price.", "every_days": 7, "need": {"bats": 42}, "fx": {
                "bats": -42, "goods": {"id": "copper_wire", "n": 2},
                "say": "Two coils off the scale, weighed twice, twenty-one a coil. Sell them where they don't make it, he says. Everywhere they don't make it."}},
            {"id": "yard", "t": "Hold the yard against the scrappers tonight.", "once": "won", "fx": {"fight": {
                "foe": "brigands", "n": "party", "skulls": 1, "label": "the scrappers from the wash",
                "win": {"mood": {"act": "favor", "place": "near"}, "flag": "mill_yard", "say": "They came through the fence at two and went back through it at ten past. The shredder man fixes the fence in the dark."},
                "lose": {"bats": -4, "say": "They got a coil and four of your batteries. The shredder man fixes the fence anyway."}}}}
        ],
        "prize": {"fx": {"gear": "sign_post_halberd"}, "name": "A SIGN-POST HALBERD", "say": "From the pile by the shear: a stop sign welded to a post, sharpened. A scrapper's. Yours now."},
        "prize_on": "yard",
        "rest": "The week's batch is sold. The next one comes off the scale in about {days} days.",
        "draft": True
    }
    m.setdefault('use', {})['stall'] = 'no stall (rule 559): the week\'s copper wire at the maker\'s price is its one deal'

    # ---- the ranch and the lake
    v = P['spring_mountain_ranch']['visit']; order(v, ['rustlers', 'beef'])
    v['prize'] = {"fx": {"gear": "lever_rifle"}, "name": "THE FOREMAN'S LEVER RIFLE", "say": "The foreman takes the lever rifle off the hooks over the door. It was the ranch's before it was his, he says. Now it is yours."}
    v['rest'] = "The herd is quiet. The rustlers always come back for it. About {days} days."
    v = P['callville_bay']['visit']
    v['opts'].insert(0, {"id": "ramp", "t": "Move the roamers off the boat ramp.", "once": "won", "fx": {"fight": {
        "foe": "brigands", "n": "party", "skulls": 1, "label": "the roamers on the boat ramp",
        "win": {"food": 3, "mood": {"act": "favor", "place": "near"}, "flag": "callville_ramp",
                "say": "The roamers pull their nets and go down the shore. The harbormaster gives you three nights of bass off the drying line."},
        "lose": {"food": -2, "say": "They took your bass off the line. The harbormaster says they always do, in the winter."}}}})
    order(v, ['ramp', 'bass', 'site31'])
    v['prize'] = {"fx": {"gear": "sawed_off"}, "name": "A SAWED-OFF FROM SITE 12", "say": "One roamer left a sawed-off in a motorhome on site 12. The harbormaster brings it to you on a towel."}
    v['prize_on'] = 'ramp'
    v['rest'] = "The ramp is clear. The roamers come back every winter. About {days} days."

    j['visit_about'] = ABOUT
    return j

def visit_span(text, start_at):
    """the [start, end) of the '"visit": {...}' value after start_at (brace matched, strings skipped)"""
    k = text.index('"visit": {', start_at) + len('"visit": ')
    depth, i, instr, esc = 0, k, False, False
    while True:
        c = text[i]
        if instr:
            if esc: esc = False
            elif c == '\\': esc = True
            elif c == '"': instr = False
        else:
            if c == '"': instr = True
            elif c == '{': depth += 1
            elif c == '}':
                depth -= 1
                if depth == 0: return k, i + 1
        i += 1

def dump(x, indent):
    s = json.dumps(x, indent=2, ensure_ascii=False)
    return s.replace('\n', '\n' + ' ' * indent)

def main():
    text = open(DATA, encoding='utf-8').read()
    j = json.loads(text)
    if all(not any(o.get('in') for o in (p.get('visit') or {}).get('opts', [])) for p in j['places']) and any(p['id'] == 'the_scrap_mill' and p.get('visit') for p in j['places']):
        print('already applied'); return 0
    if '--check' in sys.argv:
        print('NOT applied'); return 1
    new = migrate(json.loads(text))
    out = text
    # every place's block, in file order: replace the visit (or add one after 'licence' for the mill), the use, the about
    for p_new in new['places']:
        pid = p_new['id']
        at = out.index('"id": "' + pid + '"')
        nxt = out.find('"id": "', at + 10)
        nxt = len(out) if nxt < 0 else nxt
        block = out[at:nxt]
        if '"visit": {' in block:
            a, b = visit_span(out, at)
            out = out[:a] + dump(p_new['visit'], 6) + out[b:]
        elif p_new.get('visit'):
            li = out.index('"licence":', at)
            eol = out.index('\n', li)
            out = out[:eol] + ',\n      "visit": ' + dump(p_new['visit'], 6) + out[eol:]
        # the use block's screen/stall words
        if isinstance(p_new.get('use'), dict):
            at = out.index('"id": "' + pid + '"')
            ui = out.find('"use": {', at)
            nxt2 = out.find('"id": "', at + 10)
            if ui >= 0 and (nxt2 < 0 or ui < nxt2):
                ue = out.index('}', ui)
                out = out[:ui] + '"use": ' + dump(p_new['use'], 6) + out[ue + 1:]
    out = re.sub(r'"visit_about": "(?:[^"\\]|\\.)*"', lambda m: '"visit_about": ' + json.dumps(ABOUT, ensure_ascii=False), out, count=1)
    chk = json.loads(out)
    assert chk['places'] == new['places'], 'the surgical write differs from the migration'
    open(DATA, 'w', encoding='utf-8').write(out)
    print('real_places.json: %d visits, no Walk in, the scrap mill has its deal' % sum(1 for p in chk['places'] if p.get('visit')))
    return 0

if __name__ == '__main__':
    sys.exit(main())
