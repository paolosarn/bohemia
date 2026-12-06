#!/usr/bin/env node
/* __BOHEMIA_SOLO__ -- THIS GATE READS THE BROWSER'S MEMORY, SO IT RUNS WITH THE BOX TO ITSELF (gates/bohemia_gates.py reads the marker).
   ============================================================================
   THE BIG FIGHT NEVER CRASHES (PLUMBER 18, 12/6/26; VAMILY rule 529(a), Paolo 12/6, a fresh game: 'the number of enemies I've been
   fighting... impact the game crashing too, I do want to see it crash less'; FIXES TEN's ask row 951: the 33-man fight peaked at 836
   MB of live pictures (the iPhone's budget 768) and 322 MB of canvases (256); rule 484(a) as amended: on his iPhone a crash is Safari
   ending the tab for memory; records/BOHEMIA_PLUMBER_EIGHTEEN_THE_BIG_FIGHT_12_6_26.md).
   MEASURED BEFORE (main 8989e679e, the 33-man fight at 4x, the iPhone's count): every live picture 759 to 926 MB, canvases 261 to 418.
   Two holders, both fixed where they live: (1) the face module made a 384 x 384 glass on EVERY drawing of a bare head's face (a false
   answer never kept): 93 to 288 of them alive, 52 to 162 MB (slices/bohemia_fight_face.js, A BARE HEAD IS ASKED ONCE); (2) the camera
   opens close, the twelve whole ground blocks are asked, and they stayed for the rest of the fight after AUTO framed all 33 far out:
   232 MB (slices/BOHEMIA_FIGHT.html, groundFullCheck: THE WHOLE GOES BACK WHEN THE CAMERA DOES); and pinched in to the near stop all
   thirteen came (838 MB) where his glass shows two to four (AND ONLY THE BLOCKS THE GLASS SHOWS). And three scratch glasses read once
   and left for a collector (the outlines, a sheet's light, the face anchor) are emptied the moment they are read.
   THE WALK (tools/bohemia_the_big_fight_walk.js): the demo upright (his phone), the CPU slowed 4x, the iPhone's count every 400 ms with
   nothing collected; his twelve killers against 12, 20 and 33 of theirs, one fight after another, AUTO at 4x for 45 s each, the spoils,
   home; in the 33 fight the camera pinched in past the ground's half (the wholes asked) and let go again.
     B1 THE THREE FIGHTS CAME AND CAME HOME, each bigger than the last, the biggest 30 or more of theirs on the board
     B2 BY ENEMY COUNT, THE CANVASES: every phase of every fight at most 256 MB (the iPhone's canvas budget)
     B3 BY ENEMY COUNT, EVERY LIVE PICTURE: every phase of every fight at most 768 MB (canvases + bitmaps + drawn pictures)
     B4 THE RATCHET: each fight's most at most its line in gates/BOHEMIA_BIG_FIGHT_BUDGET.json (only down: a lane whose change grows the
        big fight past its line does not ship it, rule 512(c))
     F1 A BARE HEAD MAKES NO GLASS: the face module's glasses alive at most 2 MB at any phase
     G1 THE WHOLE IS ONLY WHAT THE GLASS SHOWS, AND IT GOES BACK: the camera pinched in, every ground block on the glass whole and no
        block off it; let go, every block back at its half, no whole left
     E1 nothing threw
     P1 PLANT the old ways (window.__BARE_ASKED_EVERY_DRAW, window.__GROUND_WHOLE_KEPT), a second boot, the 33 fight alone: F1's and G1's
        tests read red
   About 14 minutes. node gates/the_big_fight_never_crashes_gate.js
   ============================================================================ */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = path.dirname(__dirname);
const W = require(path.join(ROOT, 'tools', 'bohemia_the_big_fight_walk.js'));
const BUD = JSON.parse(fs.readFileSync(path.join(ROOT, 'gates', 'BOHEMIA_BIG_FIGHT_BUDGET.json'), 'utf8'));
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };
const fightPhases = (o, n) => Object.keys(o.peak || {}).filter(k => k.indexOf(n + ' of theirs:') === 0);
const most = (o, n, k) => fightPhases(o, n).reduce((a, ph) => Math.max(a, o.peak[ph][k] || 0), 0);
/* in: every block the glass shows whole, and no more wholes than it shows; out: none whole, every block at its half, the halves landed */
const groundBack = (g) => !!g && !g.err && g.before && g.in && g.out && g.in.blocks > 0 && g.in.onGlass > 0 && g.in.wholeOnGlass === g.in.onGlass && g.in.whole <= g.in.onGlass
  && g.out.whole === 0 && g.out.halves === g.out.blocks && g.out.backLanded > 0;

(async () => {
  const o = await W.walk({ counts: [12, 20, 33], auto: 45 });
  console.log(W.report(o));
  const F = o.fights || [];
  /* the game deals the band (a faction's rungs, its champions: 12 asked of brigands stand as 7 since BESTIARY ELEVEN's one budget, 20 as
     19, 33 as 31): the fights grow, and the biggest has 30 or more of theirs on the board */
  ok('B1 THE THREE FIGHTS CAME AND CAME HOME, EACH BIGGER, THE BIGGEST 30 OR MORE OF THEIRS',
    F.length === 3 && F.every(f => f.came && f.home && f.men) && F[0].men.theirs < F[1].men.theirs && F[1].men.theirs < F[2].men.theirs && F[2].men.theirs >= 30,
    F.map(f => f.asked + ' asked: ' + JSON.stringify(f.men) + (f.home ? ' home' : ' NOT HOME')).join('; '));
  const cvOver = [], allOver = [], ratchet = [];
  [12, 20, 33].forEach(n => {
    const cv = most(o, n, 'cv'), all = most(o, n, 'sum'), line = BUD.fights[String(n)] || {};
    if (cv > o.budget.cv) cvOver.push(n + ': ' + Math.round(cv)); if (all > o.budget.sum) allOver.push(n + ': ' + Math.round(all));
    if (!(cv <= line.cv_mb && all <= line.all_mb)) ratchet.push(n + ': canvases ' + Math.round(cv) + ' (line ' + line.cv_mb + '), all ' + Math.round(all) + ' (line ' + line.all_mb + ')');
  });
  const by = [12, 20, 33].map(n => n + ' of theirs ' + Math.round(most(o, n, 'cv')) + ' / ' + Math.round(most(o, n, 'sum'))).join('; ');
  ok('B2 BY ENEMY COUNT, THE CANVASES AT MOST ' + o.budget.cv + ' MB', !cvOver.length && F.length === 3, cvOver.length ? 'over: ' + cvOver.join('; ') : by + ' MB (canvases / all)');
  ok('B3 BY ENEMY COUNT, EVERY LIVE PICTURE AT MOST ' + o.budget.sum + ' MB', !allOver.length && F.length === 3, allOver.length ? 'over: ' + allOver.join('; ') : by);
  ok('B4 THE RATCHET (gates/BOHEMIA_BIG_FIGHT_BUDGET.json, only down)', !ratchet.length && F.length === 3, ratchet.join('; ') || 'every fight under its line');
  const faceMost = Math.max(0, ...Object.values(o.face || {}));
  ok('F1 A BARE HEAD MAKES NO GLASS: the face module\'s glasses at most 2 MB at any phase', faceMost <= 2, Math.round(faceMost) + ' MB at the most');
  const g = (F[2] || {}).ground;
  ok('G1 THE WHOLE IS ONLY WHAT THE GLASS SHOWS, AND IT GOES BACK: pinched in, the blocks on the glass whole and no more; let go, every block at its half', groundBack(g), JSON.stringify(g));
  ok('E1 nothing threw', !(o.errs || []).length, (o.errs || []).slice(0, 3).join(' | ') || 'no page error');
  /* the old ways planted, a second boot, the 33 fight alone */
  const q = await W.walk({ counts: [33], auto: 30, arm: 'window.__BARE_ASKED_EVERY_DRAW = true; window.__GROUND_WHOLE_KEPT = true;' });
  const qFace = Math.max(0, ...Object.values(q.face || {})), qg = ((q.fights || [])[0] || {}).ground;
  ok('P1 PLANT THE OLD WAYS (__BARE_ASKED_EVERY_DRAW, __GROUND_WHOLE_KEPT): F1 and G1 read red', qFace > 2 && !groundBack(qg),
    'the face module\'s glasses ' + Math.round(qFace) + ' MB; the ground ' + JSON.stringify(qg));
  console.log('\nTHE BIG FIGHT NEVER CRASHES: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); console.log('\nTHE BIG FIGHT NEVER CRASHES: ' + pass + ' passed, ' + (fail + 1) + ' failed'); process.exit(1); });
