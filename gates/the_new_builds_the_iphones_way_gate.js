#!/usr/bin/env node
/* __BOHEMIA_SOLO__ -- THIS GATE READS THE BROWSER'S MEMORY, SO IT RUNS WITH THE BOX TO ITSELF (gates/bohemia_gates.py reads the marker).
   ============================================================================
   THE NEW BUILDS, THE IPHONE'S WAY (PLUMBER 13, 12/4/26; VAMILY rule 507, Paolo 12/1: 'this game is crashing way too fucking much now,
   I can't do two successful battles in a row without a crash, and that includes leaving in and out of cities too'; BESTIARY 6's ask
   (3): 33 men on a phone's board; rule 484(a) as amended: on his iPhone a crash is Safari ending the tab for memory).
   PLUMBER 11 wrote the walk (tools/bohemia_the_new_builds_iphone_walk.js) and named this gate as its judging half; it was never written.
   The walk, one boot of the demo upright, the CPU slowed 4x, THE IPHONE'S COUNT every 400 ms, nothing collected: six towns opened and
   left (each its own shops, WORLD 19's town mix), the rain and a raft ride down the wash (WORLD 18), then his company swapped for
   twelve killers of level 10 in late kit against a three-skull job's band (21 men, 9 at the bell, the rest from the edge: 33 on one
   board over the fight) on AUTO at 4x to its end, the spoils and the way home.
   MEASURED (PLUMBER 12's after, 12/2): the 33-man fight's canvases 290 MB of 256, every live picture 941 of 768; six towns 939.
   PLUMBER 13 (12/4): the count reads a picture once per address; the town frees its pictures and its glass when put away; the map
   under a screen holds no idle sheet and no land past the city; a man's kept picture is used again (109 kept canvases for 33 men ->
   21): the fight 253 / 643 MB, six towns 593, the raft 566.
     N1 THE WALK WALKED: six towns opened, the raft rode, the 33-man fight came, ended on AUTO by itself, and came home
     N2 THE CANVASES: every phase at most 256 MB (the iPhone's canvas budget)
     N3 EVERY LIVE PICTURE: every phase at most 768 MB (canvases + bitmaps + pictures, nothing collected)
     E1 nothing threw
   About 6 minutes. node gates/the_new_builds_the_iphones_way_gate.js
   ============================================================================ */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const W = require(path.join(ROOT, 'tools', 'bohemia_the_new_builds_iphone_walk.js'));
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };

(async () => {
  const o = await W.walk({ throttle: 4 });
  const st = o.steps || {}, towns = st.towns || [], rain = st.rain || {}, fight = st.fight || {};
  ok('N1 THE WALK WALKED: six towns opened, the raft rode, the 33-man fight came, ended by itself on AUTO and came home',
    towns.length >= 6 && towns.every(t => t.opened) && !!rain.to && !!fight.came && fight.endedByItself === true && !!fight.home,
    towns.filter(t => t.opened).length + ' towns; raft ' + (rain.from || '?') + ' -> ' + (rain.to || '?') + '; the fight ' + JSON.stringify(fight));
  const P = o.peak || {}, ph = Object.keys(P);
  const cvOver = ph.filter(k => P[k].cv > o.budget.cv), allOver = ph.filter(k => P[k].sum > o.budget.sum);
  ok('N2 THE CANVASES: every phase at most ' + o.budget.cv + ' MB', ph.length > 5 && !cvOver.length,
    'the most ' + Math.round(o.most.cv) + ' MB' + (cvOver.length ? ', over at: ' + cvOver.map(k => k + ' ' + Math.round(P[k].cv)).join('; ') : '') + ' (' + ph.map(k => Math.round(P[k].cv)).join(' ') + ')');
  ok('N3 EVERY LIVE PICTURE: every phase at most ' + o.budget.sum + ' MB', ph.length > 5 && !allOver.length,
    'the most ' + Math.round(o.most.sum) + ' MB' + (allOver.length ? ', over at: ' + allOver.map(k => k + ' ' + Math.round(P[k].sum)).join('; ') : '') + ' (' + ph.map(k => Math.round(P[k].sum)).join(' ') + ')');
  ok('E1 nothing threw', !(o.errs || []).length, (o.errs || []).slice(0, 3).join(' | ') || 'no page error');
  if (fail) console.log(W.report(o));
  console.log('\nTHE NEW BUILDS, THE IPHONE\'S WAY: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); console.log('\nTHE NEW BUILDS, THE IPHONE\'S WAY: ' + pass + ' passed, ' + (fail + 1) + ' failed'); process.exit(1); });
