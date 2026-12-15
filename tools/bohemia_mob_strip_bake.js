#!/usr/bin/env node
/* MOB HOME ONE 12/15/26 (VAMILY rule 653, ask rows 1187 and 1192): bakes the bench valley's answer of THE MOB ON THE STRIP.
   It opens the demo on the bench (the dark lifted, no campaign code: the checkers' valley and his late save's), works the rule out
   live (mobStripPick on the bench's own baked seats, CT_BASES_BAKED, never the baked answer itself) and writes it into
   MOB_STRIP_BENCH in slices/BOHEMIA_CITY_WORLD.html. gates/the_mob_on_the_strip_gate.js fails when the two disagree.
   node tools/bohemia_mob_strip_bake.js [--check]   (--check prints and writes nothing) */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.dirname(__dirname), PAGE = path.join(ROOT, 'slices', 'BOHEMIA_CITY_WORLD.html');
const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
(async () => {
  const d = await open({ profile: 'phone_portrait', fog: false, engage: false });
  let r = null;
  try {
    await d.fr.waitForFunction(() => typeof mobStripPick === 'function' && typeof CT_BASES_BAKED !== 'undefined' && typeof om !== 'undefined' && om && om.n, null, { timeout: 180000 });
    r = await d.fr.evaluate(() => { const s = mobStripPick(om, CT_BASES_BAKED, ''); return s ? { x: s.x, y: s.y, kind: s.kind, room: s.room, near: s.near, touch: s.touch } : null; });
  } finally { await d.close(); }
  if (!r) { console.log('NO SPOT: the bench valley has no spot touching the Strip; nothing written'); process.exit(1); }
  const line = 'var MOB_STRIP_BENCH = ' + JSON.stringify({ x: r.x, y: r.y, kind: r.kind, room: r.room }) + ';';
  console.log('the bench: the Mob at ' + r.x + ',' + r.y + ' (' + r.kind + '), ' + r.room + ' open blocks to the ' + r.near + ', touching the Strip along ' + r.touch);
  if (process.argv.includes('--check')) return;
  const s = fs.readFileSync(PAGE, 'utf8'), re = /var MOB_STRIP_BENCH = \{[^\n]*\};/;
  if (!re.test(s)) { console.log('MOB_STRIP_BENCH is not in the page; nothing written'); process.exit(1); }
  fs.writeFileSync(PAGE, s.replace(re, line));
  console.log('written: ' + line);
})().catch(e => { console.log('ERR', e && e.message || e); process.exit(1); });
