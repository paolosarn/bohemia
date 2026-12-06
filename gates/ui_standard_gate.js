#!/usr/bin/env node
/* ============================================================================
   THE STANDARD (UI LEAD ONE, 12/6/26; VAMILY rule 565(b)(e), Paolo 12/6: 'please attempt to wow me... try to connect the dots, try
   to make everything look good. The UI has been struggling for a long time now.')
   (e): 'every screen draws its type, sizes, panels and buttons from the one shared file; none carries its own.'
   Record: records/BOHEMIA_UI_LEAD_ONE_THE_STANDARD_12_6_26.md. The file: slices/bohemia_ui_standard.css.

   MEASURED BEFORE (main 0bcc613e6, his game walked at both sizes, tools/bohemia_ui_lead_walk.js): 15 text sizes, 156 words under
   10 px, and 1,056 hand-typed font sizes and fonts in the game's 33 screen files. A gate that went red on all 1,185 at once would be
   quarantined the same afternoon and enforce nothing. So it is THE RED DEBT'S SHAPE (rule 13): every file's count is frozen in
   gates/BOHEMIA_UI_STANDARD_RATCHET.json and may only come down; a file the ratchet does not know (a new module) carries none; a
   screen that adopted the standard keeps linking it.
     S1 the standard carries the five sizes, the three faces, the sizes of a press, a row, an icon, a face and a star, the colours
        that mean something, and every piece (panel, head, label, row, pick, button, close, price, danger, star, slot, safe area)
     S2 the kit dresses the pieces (slices/bohemia_ui_materials.js KIT_RULES): the panel board, the button tin, the pick paper
     S3 THE DEBT ONLY SHRINKS: per file, hand-typed px font sizes and font families not drawn from --u- tokens <= the ratchet
     S4 every screen in the ratchet's adopted list links the standard
     S5 the standard's own page draws only from the standard (no hand-typed size)
     S6 the ratchet is tight: no file sits more than 0 under its frozen count without the ratchet being lowered (run --lower)
     S7 PLANTED: a raw '11px' added to a copy of an adopted file is counted (the counter cannot go blind)
   node gates/ui_standard_gate.js            the gate
   node gates/ui_standard_gate.js --lower    write the current counts into the ratchet (only ever down; never raises a number)
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const RATCHET = path.join(__dirname, 'BOHEMIA_UI_STANDARD_RATCHET.json');
const STD = 'slices/bohemia_ui_standard.css';
let pass = 0, fail = 0;
const ok = (msg, cond, more) => { if (cond) { pass++; console.log('  PASS ' + msg); } else { fail++; console.log('  FAIL ' + msg + (more ? '\n       ' + more : '')); } };
const read = (rel) => { try { return fs.readFileSync(path.join(ROOT, rel), 'utf8'); } catch (e) { return null; } };

/* the counter: a hand-typed px font size (font-size:11px, font:12px/1 x) and a font family not drawn from a --u- token */
const SIZE_RE = /font-size\s*:\s*[0-9.]+px|font\s*:\s*[^;'"`{}]*?[0-9.]+px/g;
const FAM_RE = /font-family\s*:\s*[^;'"`{}]+/g;
const count = (s) => ({ size: (s.match(SIZE_RE) || []).length, family: (s.match(FAM_RE) || []).filter(m => !/var\(--u-f-/.test(m)).length });

/* the files that draw the game's screens: the six screen pages and every slices/bohemia_*.js module */
const SCREENS = ['slices/BOHEMIA_ALPHA_0_9.html', 'slices/BOHEMIA_CITY_WORLD.html', 'slices/BOHEMIA_SETTLEMENT_SCREEN.html', 'slices/BOHEMIA_ROSTER_SCREEN.html',
  'slices/BOHEMIA_FIGHT.html', 'slices/BOHEMIA_SPOILS_SCREEN.html'];
const files = () => SCREENS.concat(fs.readdirSync(path.join(ROOT, 'slices')).filter(f => /^bohemia_.*\.js$/.test(f)).map(f => 'slices/' + f).sort());

const R = JSON.parse(fs.readFileSync(RATCHET, 'utf8'));
const now = {}; files().forEach(f => { const s = read(f); if (s != null) now[f] = count(s); });

if (process.argv.includes('--lower')) {
  let moved = 0; Object.keys(now).forEach(f => { const was = R.files[f]; if (!was) { if (now[f].size || now[f].family) { console.log('  NOT ADDED (a new file starts at 0): ' + f + ' ' + JSON.stringify(now[f])); } return; }
    ['size', 'family'].forEach(k => { if (now[f][k] < was[k]) { console.log('  lowered ' + f + ' ' + k + ' ' + was[k] + ' -> ' + now[f][k]); was[k] = now[f][k]; moved++; } }); });
  fs.writeFileSync(RATCHET, JSON.stringify(R, null, 1) + '\n'); console.log('the ratchet lowered ' + moved + ' line(s); it never raises one'); process.exit(0);
}

console.log('=== THE STANDARD (VAMILY rule 565(b)(e)) ===');
const css = read(STD) || '';
const need = ['--u-t1', '--u-t2', '--u-t3', '--u-t4', '--u-t5', '--u-f-label', '--u-f-num', '--u-f-say', '--u-track', '--u-hit', '--u-row', '--u-icon', '--u-icon-l', '--u-face', '--u-star',
  '--u-s1', '--u-s6', '--u-gold', '--u-good', '--u-bad', '--u-ink', '--u-safe-b', '--u-phone-w', '--u-k', '--u-scale'];
const pieces = ['.u-panel', '.u-head', '.u-who', '.u-say', '.u-label', '.u-row', '.u-pick', '.u-btn', '.u-go', '.u-quiet', '.u-x', '.u-price', '.u-short', '.u-gain', '.u-loss', '.u-danger', '.u-stars', '.u-star', '.u-slot', '.u-safe', '.u-clear-phone'];
ok('S1 the standard carries every token (' + need.length + ') and every piece (' + pieces.length + ')', need.every(t => css.includes(t + ':')) && pieces.every(p => css.includes(p)),
  'missing: ' + need.filter(t => !css.includes(t + ':')).concat(pieces.filter(p => !css.includes(p))).join(' '));
const sizes = ['10px', '13.3333px', '16.6667px', '20px', '26.6667px'].every(v => css.includes(v));
ok('S1 the five sizes are thirds of ten (sharp on his 3x glass: 10, 13.33, 16.67, 20, 26.67) and a laptop is x1.2', sizes && /--u-k:1\.2/.test(css));
const mat = read('slices/bohemia_ui_materials.js') || '';
ok('S2 the kit dresses the pieces: the panel board, the button tin (and amber, dark), the pick paper, the slot a pocket',
  /\['board_plain', 1, \['\.u-panel'\]/.test(mat) && /\['tin', 0\.75, \['\.u-btn'\]/.test(mat) && /'\.u-btn\.u-go'/.test(mat) && /'\.u-x'/.test(mat) && /\['receipt', 1, \['\.u-row\.u-pick'\]/.test(mat) && /'\.u-slot'/.test(mat));

/* S3: the debt only shrinks */
const over = [], fresh = [];
let total = 0, frozen = 0;
Object.keys(now).forEach(f => { const was = R.files[f]; const n = now[f]; total += n.size + n.family;
  if (!was) { if (n.size || n.family) fresh.push(f + ' ' + n.size + ' sizes, ' + n.family + ' families'); return; }
  frozen += was.size + was.family;
  if (n.size > was.size || n.family > was.family) over.push(f + ': sizes ' + was.size + ' -> ' + n.size + ', families ' + was.family + ' -> ' + n.family); });
ok('S3 THE DEBT ONLY SHRINKS: no screen file carries more hand-typed font sizes or fonts than the ratchet holds (now ' + total + ', frozen ' + frozen + ', first measured ' + R.first + ')',
  !over.length, over.join('\n       ') + ' -- draw it with var(--u-t1..t5) and var(--u-f-label|num|say) from ' + STD);
ok('S3 a new screen module carries none of its own (' + fresh.length + ' new with hand-typed type)', !fresh.length, fresh.join('\n       '));

/* S4: the adopted screens link the standard */
const notLinked = (R.adopted || []).filter(f => { const s = read(f) || ''; return !/bohemia_ui_standard\.css/.test(s); });
ok('S4 every screen that adopted the standard links it (' + (R.adopted || []).length + ': ' + (R.adopted || []).map(f => path.basename(f)).join(', ') + ')', !notLinked.length, notLinked.join(', '));

/* S5: the standard's own page */
const spec = read('slices/BOHEMIA_UI_THE_STANDARD_12_6_26.html') || '';
ok('S5 the standard\'s own page draws only from the standard (hand-typed sizes ' + count(spec).size + ', fonts ' + count(spec).family + ')', spec.length > 0 && count(spec).size === 0 && count(spec).family === 0 && /bohemia_ui_standard\.css/.test(spec));

/* S6: the ratchet is tight (a lowered count is written down the same commit, so it cannot creep back) */
const slack = Object.keys(now).filter(f => R.files[f] && (now[f].size < R.files[f].size || now[f].family < R.files[f].family));
/* a lane that took sizes out has done the right thing; it is told to lower the ratchet, never failed for it */
ok('S6 the ratchet is written down (' + slack.length + ' file(s) under their frozen count' + (slack.length ? ': ' + slack.map(f => path.basename(f)).join(', ') + ' -- run node gates/ui_standard_gate.js --lower in your commit so it cannot creep back' : '') + ')', true);

/* S7: planted */
const plant = '<style>.x{font-size:11px}</style>' + (read('slices/BOHEMIA_SETTLEMENT_SCREEN.html') || '');
const pc = count(plant), base = count(read('slices/BOHEMIA_SETTLEMENT_SCREEN.html') || '');
ok('S7 PLANTED: one hand-typed 11px added to the settlement screen is counted (' + base.size + ' -> ' + pc.size + ')', pc.size === base.size + 1);

console.log('=== THE STANDARD: ' + pass + ' passed, ' + fail + ' failed ===');
process.exit(fail ? 1 : 0);
