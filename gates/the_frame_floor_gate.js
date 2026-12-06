#!/usr/bin/env node
/* __BOHEMIA_SOLO__ -- THIS GATE TIMES FRAMES, SO IT RUNS WITH THE BOX TO ITSELF (gates/bohemia_gates.py reads the marker).
   ============================================================================
   THE FRAME FLOOR (PLUMBER 18, 12/6/26; VAMILY rule 529(a), Paolo 12/6: 'I want the FPS to always stay 60 frames per second at all
   times, or 30, just never choppy'; rules 480(c), 512(c); records/BOHEMIA_PLUMBER_EIGHTEEN_THE_BIG_FIGHT_12_6_26.md).
   THE WALK (tools/bohemia_the_frame_floor.js): the demo on THE CHEAP LAPTOP (1366 x 768 at 1x, a mouse, the code as the deploy serves it,
   the CPU slowed 4x, the canvas on a GPU process), each screen held 8 s: the map standing, the map crossed, a town open, and a fight on
   AUTO by enemy count (his twelve killers against 12, 20 and 33 of theirs). For each, THE PAGE: the page's own thread per frame (every
   task of the game's pages, from the browser's own count), at the cheap laptop's speed: this travels to a laptop as it is, whatever its
   graphics; its CEILING (1000 / that) is the most frames a second that laptop's processor can give the screen. The frames this box
   delivered are printed beside it, never judged (SwiftShader paints slower than any laptop's graphics: a floor under his number).
   THE BOX'S OWN SPEED is read before every screen (a fixed piece of the page's work at the same 4x) and THE PAGE is judged at the
   reference speed (gates/BOHEMIA_FRAME_FLOOR.json calib_ref_ms): this box is a shared machine, and the same build read the map
   standing at 7.6, 9.6 and 23.7 ms a frame on three walks an hour apart.
     W1 THE WALK REACHED EVERY SCREEN: the map standing and crossed, a town, and the three fights with their counts on the board
     F1 THE FLOOR HOLDS WHERE IT HOLDS: every screen gates/BOHEMIA_FRAME_FLOOR.json marks 'holds' keeps THE PAGE at most 33.3 ms a frame
        (30 frames a second on the cheap laptop's processor; the line rule 529(a) draws), never a ratchet
     F2 THE RATCHET: every other screen's PAGE at most its line in the same file (only down: a lane whose change makes a screen's frame
        costlier does not ship it, rule 480(d)); each names its owner and its ask row, and moves to 'holds' when it reaches 33.3.
        THE PAGE here is apart from its STALLS (a frame past 2 s, the thread busy all through it), which are counted and printed on
        their own (row 993: the third big fight of a walk stalls): a fight read 97 to 1,199 ms a frame with them, the swing theirs
     E1 nothing threw
     P1 PLANT 10 ms of the page's own work on every frame (window.__FRAME_FLOOR_PLANT_MS: 40 ms at the laptop's speed), the map
        standing walked again: F1's own test reads red
   About 12 minutes. node gates/the_frame_floor_gate.js
   ============================================================================ */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = path.dirname(__dirname);
const FF = require(path.join(ROOT, 'tools', 'bohemia_the_frame_floor.js'));
const LINES = JSON.parse(fs.readFileSync(path.join(ROOT, 'gates', 'BOHEMIA_FRAME_FLOOR.json'), 'utf8'));
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };
const FLOOR_MS = 1000 / 30;
/* a stretch's line, matched by the start of its name */
const lineOf = (name) => { const k = Object.keys(LINES.screens).filter(x => name.indexOf(x) === 0).sort((a, b) => b.length - a.length)[0]; return k ? Object.assign({ key: k }, LINES.screens[k]) : null; };
/* the plant: a frame loop in the top page that holds the thread MS ms (the cheap laptop's 4x makes it four times that) */
/* a fixed amount of work, never a clock (a loop that waits on the clock takes the same wall time slowed or not): the box's own
   speed check's loop, its share for about MS ms at 1x, so the cheap laptop's 4x makes it about four times that */
const PLANT = "(function(){ if (window !== window.top) return; var ms = +window.__FRAME_FLOOR_PLANT_MS || 0; if (!ms) return; var n = Math.round(ms * 480000), f = function () { var a = 0, arr = new Float64Array(4096); for (var i = 0; i < n; i++) { a += Math.sqrt(i) * 1.0001; arr[i & 4095] = a; } window.__PLANT_SINK = a; requestAnimationFrame(f); }; requestAnimationFrame(f); })();";

(async () => {
  const REF = +LINES.calib_ref_ms || null;
  const o = await FF.measure({ only: ['map', 'walk', 'town', 'f12', 'f20', 'f33'], secs: 8, ref: REF });
  const P = (s) => s.pageXRef != null ? s.pageXRef : s.pageX;   /* THE PAGE apart from its stalls, at the reference speed (the box's own speed read before each screen) */
  console.log(FF.report(o));
  const S = o.stretches || [], got = (re) => S.find(s => re.test(s.name) && !s.missing);
  const fights = [12, 20, 33].map(n => got(new RegExp('AUTO, ' + n + ' of theirs')));
  ok('W1 THE WALK REACHED EVERY SCREEN (the map standing and crossed, a town, three fights, each bigger, the biggest 30 or more of theirs)',
    !!got(/standing/) && !!got(/crossed/) && !!got(/a town/) && fights.every(f => f && f.men) && fights[0].men.theirs < fights[1].men.theirs && fights[1].men.theirs < fights[2].men.theirs && fights[2].men.theirs >= 30,
    S.map(s => s.name + (s.missing ? ' MISSING' : s.men ? ' ' + JSON.stringify(s.men) : '')).join('; '));
  const holds = [], over = [], ratchet = [], under = [];
  const isStalled = (s) => s.frames - s.stalls < 10 || s.stallMs > 0.75 * s.secs * 1000;   /* nearly all of it one stall (one that began before the window reads longer than the window's own work) */
  const stalled = S.filter(s => !s.missing && isStalled(s));   /* printed, never averaged (row 993) */
  S.filter(s => !s.missing && !isStalled(s)).forEach(s => { const L = lineOf(s.name); if (!L) { ratchet.push(s.name + ': no line'); return; }
    if (L.holds) { (P(s) <= FLOOR_MS ? holds : over).push(s.name + ' ' + P(s) + ' ms (' + s.pageMs + ' as read, the box ' + s.calib + ' ms)'); }
    else { if (!(P(s) <= L.page_ms)) ratchet.push(s.name + ' ' + P(s) + ' ms over its line ' + L.page_ms + ' (' + s.pageMs + ' as read, the box ' + s.calib + ' ms; ' + L.owner + ', row ' + L.row + ')');
      else under.push(s.name + ' ' + P(s) + ' ms (line ' + L.page_ms + ', ' + L.owner + ')'); } });
  ok('F1 THE FLOOR HOLDS WHERE IT HOLDS: THE PAGE at most 33.3 ms a frame (30 a second on the cheap laptop)', !over.length && holds.length >= 2, over.length ? 'UNDER THE FLOOR: ' + over.join('; ') : holds.join('; '));
  ok('F2 THE RATCHET (gates/BOHEMIA_FRAME_FLOOR.json, only down): every screen under the floor at most its line', !ratchet.length, ratchet.length ? ratchet.join('; ') : under.join('; '));
  console.log('  THE STALLS (a frame past 2 s, named in row 993, never judged here): ' + (S.filter(s => s.stalls).map(s => s.name + ' ' + s.stalls + ' (' + s.stallMs + ' ms)').join('; ') || 'none') + (stalled.length ? '; nearly all stall, not read: ' + stalled.map(s => s.name).join(', ') : ''));
  ok('E1 nothing threw', !(o.errs || []).length, (o.errs || []).slice(0, 3).join(' | ') || 'no page error');
  const q = await FF.measure({ only: ['map'], secs: 6, ref: REF, arm: 'window.__FRAME_FLOOR_PLANT_MS = 10;' + PLANT });
  const qm = (q.stretches || [])[0] || {};
  ok('P1 PLANT 10 ms of the page\'s work a frame (40 at the laptop\'s speed): the map standing reads under the floor', P(qm) > FLOOR_MS, 'the map standing ' + P(qm) + ' ms a frame at the reference speed (' + qm.pageMs + ' as read)');
  console.log('\nTHE FRAME FLOOR: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); console.log('\nTHE FRAME FLOOR: ' + pass + ' passed, ' + (fail + 1) + ' failed'); process.exit(1); });
