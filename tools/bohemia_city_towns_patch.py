#!/usr/bin/env python3
"""BOHEMIA CITY TOWNS -- put the faction towns where the player walks.

FACTION-TOWNS needs two things on the walked surface that were not there:

  1. engine/bohemia_towns.js   the seat + tier rule
  2. the FACTION GRAPH          his own act1_power / act3_power numbers

The graph is HIS DATA (GDD v2 s9, engine/BOHEMIA_faction_graph.json) and there
must be exactly ONE copy of it. So this SPLICES the canonical JSON in verbatim
rather than transcribing any part of it, and it is re-runnable: run it after
editing the graph and the page catches up. A hand-typed second copy of a faction's
power number is how a fortress becomes a camp on one surface and not the other.

*** THE DRIFT THIS EXISTS TO END, MEASURED 9/5 BEFORE ANY OF IT WAS WRITTEN ***
The loop seats factions by striding over cells that pass bohemia_world.js's
isAutoDistrict: 3,919 of them. The walked surface cannot load that module at all
and its own idea of a real district is bohemia_cityedit.js's cat()=='sand': 4,009.
Same valley, same seed, NINETY CELLS APART, and therefore two different answers to
where the Mob lives. Nothing had noticed because nothing had ever asked the walked
surface the question -- its FACTION_ASSIGN table is {} and its own comment says so.

  python3 tools/bohemia_city_towns_patch.py
Gate: gates/faction_towns_gate.js
"""
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CITY = os.path.join(ROOT, 'slices', 'BOHEMIA_CITY_WORLD.html')
MODULE = os.path.join(ROOT, 'engine', 'bohemia_towns.js')
COALITION = os.path.join(ROOT, 'engine', 'bohemia_coalition.js')
GRAPH = os.path.join(ROOT, 'engine', 'BOHEMIA_faction_graph.json')

MOD_BEGIN = '/* ==== engine/bohemia_towns.js (FACTION TOWNS, 9/5) ==== */'
MOD_END = '/* ==== /engine/bohemia_towns.js (FACTION TOWNS) ==== */'
# BB-COALITION rides the same splice: it reads bohemia_between.js, which the city already
# carries, and it has to land outside every module body for the same reason towns does.
CO_BEGIN = '/* ==== engine/bohemia_coalition.js (COALITION, 9/6) ==== */'
CO_END = '/* ==== /engine/bohemia_coalition.js (COALITION) ==== */'
# *** THE GRAPH GETS A MARKER THAT IS NOT THE MODULE BANNER FORM, ON PURPOSE. ***
# bohemia_city_module_resync.py collects every `/* ==== engine/<name> ==== */` line
# whose file exists and tries to resync that file's body. engine/BOHEMIA_faction_graph.json
# EXISTS, so a banner in that shape put a .json into the module list and the resync
# reported it UNRECOGNISED. A data splice is not a module; it says so in its own marker.
GR_BEGIN = '/* ===== BOHEMIA FACTION GRAPH (generated, verbatim) ===== */'
GR_END = '/* ===== END BOHEMIA FACTION GRAPH ===== */'

# (Until 12/5 this tool cut the graph, towns and coalition and re-pasted all three before production's banner, the
# anchor chosen so the module keeper could never swallow the block; with the modules loading by tag there is no
# block to place, so there is no anchor. git log has the old way.)


# *** 12/5 (PLUMBER NINE D, VAMILY rule 495(a)(b)): THE MODULES LOAD FROM THEIR FILES; THIS TOOL KEEPS HIS GRAPH. ***
# Measured on main before the change, this tool refused on every run ("the towns module has an opening marker and no
# closing one": the towns closer had gone from the page), so it wrote nothing; and had it run, it would have cut the
# graph block whole and re-written it, dropping window.BOHEMIA_FACTION_COLOURS, which tools/bohemia_faction_colour.js
# keeps inside the same markers. Now: towns and coalition load by their tags (tools/bohemia_unpaste_module.js moved them),
# so an edit to engine/ is in the game with nothing to re-run; a module still pasted between both its markers is
# refreshed IN PLACE; a tagged module is left alone; tagged AND pasted is refused (a second copy); missing is refused
# (never guessed back). The graph line is refreshed in place and nothing else in its block is touched.
TAG = '<script src="../engine/%s"></script>'
MODS = (('bohemia_towns.js', MOD_BEGIN, MOD_END, MODULE), ('bohemia_coalition.js', CO_BEGIN, CO_END, COALITION))
GRAPH_LINE = 'window.BOHEMIA_FACTION_GRAPH='


def keep_module(s, name, begin, end, path):
    tagged = s.count(TAG % name)
    pasted = s.count(begin)
    if tagged and pasted:
        sys.exit('REFUSING TO WRITE: %s is loaded by its tag AND pasted; one copy, one place.' % name)
    if tagged == 1:
        return s, '%s loads from its file' % name
    if tagged > 1:
        sys.exit('REFUSING TO WRITE: %s is tagged %d times.' % (name, tagged))
    if pasted != 1:
        sys.exit('REFUSING TO WRITE: %s is not on the page (no tag, no banner); put it back with '
                 'tools/bohemia_unpaste_module.js or by hand, never by a guess here.' % name)
    i = s.index(begin) + len(begin) + 1
    j = s.find(end, i)
    if j < 0:
        return s, '%s pasted without its closer: the module keeper (tools/bohemia_city_module_resync.py) refreshes it' % name
    body = open(path, encoding='utf8').read().rstrip('\n') + '\n'
    return s[:i] + body + s[j:], '%s refreshed in place' % name


def main():
    if not os.path.exists(CITY):
        sys.exit('FAIL: %s not found' % CITY)
    for p in (MODULE, GRAPH, COALITION):
        if not os.path.exists(p):
            sys.exit('FAIL: %s not found' % p)

    s = open(CITY, encoding='utf8').read()
    before = s

    # HIS DATA, PARSED AND RE-EMITTED AS JSON so it lands as one expression that
    # cannot terminate the script tag. Never edited, never summarised: json.dumps of
    # what json.load read is the same document.
    graph = json.load(open(GRAPH, encoding='utf8'))
    graph_js = json.dumps(graph, ensure_ascii=True)
    if '</' in graph_js:
        sys.exit('REFUSING TO WRITE: the graph contains a sequence that would close the script tag.')
    if s.count(GR_BEGIN) != 1 or s.count(GR_END) != 1:
        sys.exit('REFUSING TO WRITE: the faction graph block is on the page %d times, not once.' % s.count(GR_BEGIN))
    g0 = s.index(GR_BEGIN)
    g1 = s.index(GR_END, g0)
    k = s.find('\n' + GRAPH_LINE, g0, g1)
    if k < 0:
        sys.exit('REFUSING TO WRITE: the graph block has no %s line.' % GRAPH_LINE)
    k += 1
    e = s.index('\n', k)
    s = s[:k] + GRAPH_LINE + graph_js + ';' + s[e:]

    said = []
    for name, begin, end, path in MODS:
        s, note = keep_module(s, name, begin, end, path)
        said.append(note)

    for n in said:
        print('  ' + n)
    if s == before:
        print('  -> nothing to do')
        return
    open(CITY, 'w', encoding='utf8').write(s)
    print('CITY TOWNS: the faction graph refreshed in place')
    print('  city : %.1f MB' % (len(s) / 1e6))


if __name__ == '__main__':
    main()
