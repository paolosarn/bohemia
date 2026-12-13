#!/usr/bin/env node
/* TEACH BAKE (TEACH ONE 12/13/26, VAMILY rule 635): writes records/target/bb/teach_limits.json (the modder's file: every limit he can
   raise, the line his man says when he hits it, the small line under its count) into engine/bohemia_teach.js between its markers, so
   every screen has the words without a fetch. gates/every_limit_says_how_gate.js fails when the two differ.
   node tools/bohemia_teach_bake.js */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'records/target/bb/teach_limits.json'), ENG = path.join(ROOT, 'engine/bohemia_teach.js');
const data = JSON.parse(fs.readFileSync(SRC, 'utf8'));
const js = fs.readFileSync(ENG, 'utf8');
const re = /\/\* __TEACH_LIMITS__ \*\/[\s\S]*?\/\* __END_TEACH_LIMITS__ \*\//;
if (!re.test(js)) { console.error('markers not found in ' + ENG); process.exit(1); }
const out = js.replace(re, () => '/* __TEACH_LIMITS__ */ ' + JSON.stringify(data) + ' /* __END_TEACH_LIMITS__ */');
if (out !== js) { fs.writeFileSync(ENG, out); console.log('baked ' + Object.keys(data.limits || {}).length + ' limits into engine/bohemia_teach.js'); }
else console.log('engine/bohemia_teach.js already carries the file');
