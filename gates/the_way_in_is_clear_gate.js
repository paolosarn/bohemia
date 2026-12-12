#!/usr/bin/env node
/* ============================================================================
   GATE: THE WAY IN IS CLEAR (FIGHT SCREEN 4, 11/28/26; VAMILY rule 482: 'the next thing on the fight screen that is not clear and punchy
   yet: play fights on a slowed phone, upright and sideways, and fix what a new player would miss').
   MEASURED BEFORE (tools/bohemia_fight_screen_the_walk.js on main fe64954eb, the demo, a road crew through the map's own card): from 0.3
   to 3.5 s the map's dive into the board (slices/bohemia_motion.js) burned REC and its running timecode across the fight's first
   sentence, its first words under the timecode and REC on the speaker's face; on its side a hit's number over a man near the top edge
   stood 3 to 6 points off the glass (twice in one fight).
   The walk (first second to end screen, a still at every moment, the glass read), the demo upright and on its side:
     W1  THE FIRST SENTENCE ON A CLEAR TOP: read every 100 ms for the first 7 s, the fight's first sentence is never up while the dive's
         REC overlay is on the glass, and it is said once the way in is over
     W2  NO TAG OVER A MAN (RE-AIMED 12/12 by FIGHT SCREEN 14, rule 605(i)): the landed number, the breath, the wind, the hurt tags are
         never up at all (they were: never off the glass)
     W3  THE GLASS AS A WHOLE: no card cut or off the glass, no two cards on each other, none under the phone (the map's after-leave
         still not counted: the fight's page is behind the map then)
     errors  no page error, and the walk got home
     planted: the sentence not waiting for the way in (WAYIN_PLANT): W1 red
   Run: node gates/the_way_in_is_clear_gate.js      (about 7 min, one browser at a time)
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { spawnSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const check = (ok, name, msg) => { if (ok) pass++; else fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + '  ' + msg); return ok; };
const run = (way, env) => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'wayin-'));
  spawnSync('node', [path.join(ROOT, 'tools/bohemia_fight_screen_the_walk.js'), 'demo', way, out, 'road'], { env: Object.assign({}, process.env, env || {}), stdio: 'ignore', timeout: 480000 });
  let T = null; try { T = JSON.parse(fs.readFileSync(path.join(out, 'walk.json'), 'utf8')); } catch (e) {} try { fs.rmSync(out, { recursive: true, force: true }); } catch (e) {} return T; };
const FIGHT_STILLS = (T) => (T && T.stills || []).filter(s => !/after_leave|map_again/.test(s.n) && s.g);
const up = (s, id) => ((s.g && s.g.up) || []).find(c => c.id === id) || null;
const w1 = (T) => { const A = (T && T.wayIn) || []; if (A.length < 30) return { ok: false, say: 'not sampled (' + A.length + ')' };
  const under = A.filter(x => x[1] && x[2]), said = A.some(x => x[1] && !x[2]), rec = A.filter(x => x[2]);
  return { ok: !under.length && said, say: A.length + ' samples: REC up ' + (rec.length ? rec[0][0] + ' to ' + rec[rec.length - 1][0] + ' ms' : 'never') + ', the sentence under it ' + under.length + ' times' + (under.length ? ' (' + under[0][0] + ' to ' + under[under.length - 1][0] + ' ms)' : '') + ', said on a clear top ' + said }; };
const TAGS = ['num', 'breath', 'winds', 'hurts'];
/* RE-AIMED 12/12 by FIGHT SCREEN 14 (VAMILY rule 605(i), Paolo 12/12: 'Remove all the numbers and wavering bullshit ui text that's
   flooding the whole battle'): the tags over a man are off the board, so none may be up at all (off the glass or on it) */
const w2 = (T) => { const up = []; FIGHT_STILLS(T).forEach(s => ((s.g && s.g.up) || []).forEach(c => { if (TAGS.indexOf(c.id) >= 0) up.push(s.n + ' ' + c.id + ' ' + JSON.stringify([c.x, c.y, c.w, c.h])); }));
  return { ok: !!T && FIGHT_STILLS(T).length > 10 && !up.length, say: up.length ? up.join('; ') : FIGHT_STILLS(T).length + ' stills, no tag over a man' }; };
const w3 = (T) => { const bad = []; FIGHT_STILLS(T).forEach(s => { const g = s.g; ((g.up) || []).forEach(c => { if (TAGS.indexOf(c.id) < 0 && (c.off || (c.cut && c.cut.length))) bad.push(s.n + ' ' + c.id + (c.off ? ' OFF' : ' CUT')); });
    if (g.over && g.over.length) bad.push(s.n + ' OVER ' + g.over.join(';')); if (g.underPhone && g.underPhone.length) bad.push(s.n + ' UNDER PHONE ' + g.underPhone.join(',')); });
  return { ok: !!T && FIGHT_STILLS(T).length > 10 && !bad.length, say: bad.length ? bad.join('; ') : FIGHT_STILLS(T).length + ' stills clean' }; };
const W = [['upright', run('upright')], ['sideways', run('sideways')]];
const each = (fn, k) => { const R = W.map(([w, T]) => [w, T ? fn(T) : { ok: false, say: 'the walk did not run' }]); check(R.every(r => r[1].ok), k[0], k[1] + ': ' + R.map(r => r[0] + ' ' + r[1].say).join(' | ')); };
each(w1, ['W1', 'the first sentence on a clear top']);
each(w2, ['W2', 'no tag over a man']);
each(w3, ['W3', 'the glass as a whole']);
check(W.every(([, T]) => !!T && !(T.errs || []).length && !!T.home), 'errors', W.map(([w, T]) => w + ' ' + (T ? (T.errs || []).length + ' page errors, home ' + !!T.home : 'did not run')).join(' | '));
const PL = run('upright', { WAYIN_PLANT: '1' }), P1 = PL ? w1(PL) : { ok: true, say: 'did not run' };
check(!!PL && !P1.ok, 'planted', 'the sentence not waiting for the way in: W1 reads ' + P1.say + ' (red)');
console.log('\nTHE WAY IN IS CLEAR: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
