#!/usr/bin/env python3
"""BOHEMIA CITY WORK -- put the player's working day on the surface he walks.

[a days work] needs engine/bohemia_work.js on the walked surface. This splices it
in, and it is RE-RUNNABLE: edit the module and run this again and the page catches
up. (bohemia_city_module_resync.py takes over once the body is in git history --
it finds a module's old body by asking git what the file used to be, which a
brand-new module has no history for, so the FIRST insertion is this tool's job.)

*** THE ANCHOR IS A MODULE BANNER, NOT A LINE INSIDE A MODULE BODY. ***
Learned the expensive way by the towns patcher (9/5): it first anchored on a line
inside bohemia_cityedit.js's canonical body, and the next module resync found that
body as a substring, replaced it, and swallowed the spliced block whole -- leaving
an unbalanced brace and a dead script, with every global in the city reading
`undefined`. Anchoring on the BANNER of an existing module puts the new block
outside every module body, where nothing can eat it.

*** 12/4 (PLUMBER 9, VAMILY rule 495(b) and (a)): THE RIDERS LOAD FROM THEIR FILES. ***
Each rider is now a <script src="../engine/<rider>"></script> tag in the city world, where its pasted copy
sat, so the module file is the only copy and an edit to it is in the game with nothing to re-run. This tool
now keeps every rider on the page ONCE: a rider loaded by its tag is left alone; a rider still pasted is
refreshed IN PLACE between its own banners; a rider that something took out is put back as its tag before
the economy's banner. It refuses a rider that is both loaded and pasted.
WHY IN PLACE (the root cause, measured 12/4): the old tool cut every rider and re-pasted them all in one
block before the economy's banner. Other lanes' tools had since landed five modules between the riders
(livingmap, homebases and lotbuild after parties; acts and heirs after cells), so one run of the old tool
moved those five above work and parties: a re-order of the page's modules nobody asked for, every time
the tool was run as this header told its owner to.

  python3 tools/bohemia_city_work_patch.py
Gates: gates/a_days_work_gate.js; the riders' presence: gates/battery_worth_gate.js, gates/fold_carries_gate.js
"""
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CITY = os.path.join(ROOT, 'slices', 'BOHEMIA_CITY_WORLD.html')
# EVERY MODULE THAT RIDES THIS SPLICE, in the order it lands on the page. Each
# one reads only modules the city already carries, and each has to land OUTSIDE
# every module body for the same reason work does (see the banner note above).
# This was six copy-pasted pairs of constants and six copy-pasted read-and-check
# blocks; a seventh would have been the seventh place to make the same typo.
#   [a days work]     work        reads bohemia_economy.js
#   [parties move]    parties     reads bohemia_towns.js, bohemia_between.js
#   [batteries mined] powerbuild  reads bohemia_purse.js, bohemia_cityedit.js
#   [century stayed]  stayed      reads bohemia_century.js, bohemia_family.js
#   [own power]       ownpower    reads bohemia_powerbuild.js, bohemia_towns.js
#   [rice clock]      hunger      reads bohemia_purse.js
#   [debt carried]    owing       reads bohemia_fold.js -- AT CALL TIME, never at
#                                 load, which is why it may land above it
#   [someone lends]   lend        reads nothing; the surface hands it what
#                                 bohemia_favour already answered
#   [back of house]   backhouse   reads bohemia_furnish.js and bohemia_economy.js,
#                                 both already in the city, AT CALL TIME
#   [water lifted]    pumps       reads bohemia_economy.js, already in the city,
#                                 AT CALL TIME
#   [two prices]      barter      reads bohemia_belonging.js and bohemia_purse.js,
#                                 both AT CALL TIME
#   [fold carries]    heir        reads bohemia_fold.js AT CALL TIME
#   [battery worth]   cells       reads bohemia_pockets.js and bohemia_purse.js AT
#                                 CALL TIME, so it does not care that pockets lands
#                                 above it
#   [every pocket]    pockets     reads bohemia_purse.js and bohemia_towns.js and
#                                 the faction graph, all three AT CALL TIME, so it
#                                 does not care that it lands above all of them
RIDERS = [
    ('bohemia_work.js', 'the work module'),
    ('bohemia_parties.js', 'the parties module'),
    ('bohemia_powerbuild.js', 'the power buildings module'),
    ('bohemia_stayed.js', 'the stayed module'),
    ('bohemia_ownpower.js', 'the own power module'),
    ('bohemia_hunger.js', 'the hunger module'),
    ('bohemia_owing.js', 'the owing module'),
    ('bohemia_lend.js', 'the lend module'),
    ('bohemia_backhouse.js', 'the back of house module'),
    ('bohemia_pumps.js', 'the pumps module'),
    ('bohemia_pockets.js', 'the pockets module'),
    ('bohemia_barter.js', 'the barter module'),
    ('bohemia_cells.js', 'the cells module'),
    ('bohemia_heir.js', 'the heir module'),
]


def marks(fname):
    return ('/* ==== engine/%s ==== */' % fname,
            '/* ==== /engine/%s ==== */' % fname)


# The economy's banner: bohemia_work.js reads YIELD off that module, so landing
# beside it keeps the two things a reader has to hold together in one place.
ANCHOR = '/* ==== engine/bohemia_economy.js ==== */'


def tag(fname):
    return '<script src="../engine/%s"></script>' % fname


def main():
    paths = [os.path.join(ROOT, 'engine', f) for f, _ in RIDERS]
    for p in [CITY] + paths:
        if not os.path.exists(p):
            sys.exit('FAIL: %s not found' % p)

    s = open(CITY, encoding='utf8').read()
    before = s
    loaded, refreshed, healed = [], [], []

    for (fname, label), path in zip(RIDERS, paths):
        begin, end = marks(fname)
        t = tag(fname)
        if s.count(t) > 1:
            sys.exit('REFUSING TO WRITE: %s is loaded from its file %d times.' % (label, s.count(t)))
        if t in s and begin in s:
            sys.exit('REFUSING TO WRITE: %s is loaded from its file AND pasted. One copy only: '
                     'take the paste out (tools/bohemia_unpaste_module.js) rather than letting this guess.' % label)
        if t in s:
            # THE PAGE LOADS IT FROM ITS FILE: the file is the only copy, so an edit to the module is already in the game.
            loaded.append(fname)
            continue
        body = open(path, encoding='utf8').read().rstrip('\n')
        if begin in s:
            # STILL PASTED: refresh the body IN PLACE, between its own banners, wherever the page has it.
            i = s.find(begin)
            j = s.find(end, i)
            if j < 0:
                sys.exit('REFUSING TO WRITE: %s has an opening marker and no closing one. '
                         'Fix the page by hand rather than letting this guess.' % label)
            if '</' in body:
                sys.exit('REFUSING TO WRITE: %s contains a sequence that would close '
                         'the script tag.' % label)
            block = begin + '\n' + body + '\n' + end
            if s[i:j + len(end)] != block:
                s = s[:i] + block + s[j + len(end):]
                refreshed.append(fname)
            continue
        # MISSING (something took it out): put it back as its file's tag, before the economy's banner, in RIDERS order.
        if s.count(ANCHOR) != 1:
            sys.exit('REFUSING TO WRITE: the anchor resolves %d times, not 1.' % s.count(ANCHOR))
        s = s.replace(ANCHOR, '</script>\n' + t + '\n<script>\n' + ANCHOR, 1)
        healed.append(fname)

    short = lambda fs: ', '.join(f.replace('bohemia_', '').replace('.js', '') for f in fs) or 'none'
    print('CITY WORK: %d riders loaded from their files (%s)' % (len(loaded), short(loaded)))
    print('  pasted and refreshed in place: %s' % short(refreshed))
    print('  missing, put back as their tags: %s' % short(healed))
    if s == before:
        print('  -> nothing to do')
        return
    open(CITY, 'w', encoding='utf8').write(s)
    print('  city : %.1f MB' % (len(s) / 1e6))


if __name__ == '__main__':
    main()
