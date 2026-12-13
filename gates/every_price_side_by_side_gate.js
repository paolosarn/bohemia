#!/usr/bin/env node
/* ============================================================================
   EVERY PRICE SIDE BY SIDE (PRICES ONE gate, 12/13/26, VAMILY rule 628(c)). IT REPORTS. IT NEVER FAILS.

   Paolo 12/12: 'all the pricing and shit is fucked up. It doesn't make us feel like we're scrounging... when we start implementing
   some shit when it comes to prices across everything, then it will be similar to that shit.'
   Rule 628(c): 'a gate leg that lists every live price off the target by more than a set share (it reports, it does not fail yet).'

   WHAT IT DOES: records/target/bb/price_compare.json holds every Battle Brothers price we know (its crowns, its page) and its TARGET
   at ten to one. This gate re-derives every LIVE number from the game's files as they are right now, through the same module that wrote
   the file (tools/bohemia_prices_one_price_compare.js: the shop's priceOf, engine/bohemia_stall_prices.js, the wage rule, the hall's
   formula, the nightly bill, the retinue, the kennel, the origins), and lists:
     R1  the file is there, carries the ten-to-one rule and the share, and every row names where its Battle Brothers number came from
     R2  OFF TARGET: every live price off its target by more than the share (|live - target| > share x target + 0.5; a share or a
         multiplier with no rounding slack), grouped, the worst first
     R3  MOVED: every live price that is no longer the number the file was written with (somebody changed a price: read the file first,
         then run the tool again so the next change reads the new side by side)
   Exit 0 always (a report, not a ship gate). --strict exits 1 when R1 cannot read the file, for a lane that wants it to bite.

   node gates/every_price_side_by_side_gate.js [--all] [--strict]
   ============================================================================ */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const FILE = path.join(ROOT, 'records/target/bb/price_compare.json');
const ALL = process.argv.includes('--all'), STRICT = process.argv.includes('--strict');
const say = (s) => console.log(s);

let doc = null;
try { doc = JSON.parse(fs.readFileSync(FILE, 'utf8')); } catch (e) { doc = null; }
if (!doc || !Array.isArray(doc.rows)) {
  say('  REPORT R1 the side-by-side file is missing or unreadable: records/target/bb/price_compare.json (run node tools/bohemia_prices_one_price_compare.js)');
  say('=== EVERY PRICE SIDE BY SIDE: REPORT ONLY, the file could not be read ===');
  process.exit(STRICT ? 1 : 0);
}
const share = (doc.report_share && doc.report_share.value) || 0.25;
const okConv = doc.conversion && doc.conversion.crowns_per_battery === 10 && doc.conversion.floor === 1;
const noSource = doc.rows.filter((r) => !(r.bb && (r.bb.source || r.bb.note)) && !(r.twin && r.twin.of) && !r.ours);
say('  R1 the file: ' + doc.rows.length + ' rows, ten to one ' + (okConv ? 'yes' : 'NO') + ', share ' + share + ', rows with no Battle Brothers source ' + noSource.length);

let fresh = null;
try { fresh = require(path.join(ROOT, 'tools/bohemia_prices_one_price_compare.js')).build().rows; } catch (e) { say('  REPORT the live numbers could not be derived: ' + String(e && e.message || e).slice(0, 200)); }
const off = (live, target, ratio) => {
  if (live == null || target == null) return false;
  if (target === 0) return live !== 0;
  if (ratio) return Math.abs(live - target) > share * Math.abs(target);
  return Math.abs(live - target) > share * Math.abs(target) + 0.5;
};
const key = (r) => r.group + ':' + r.id;
const now = {};
(fresh || []).forEach((r) => { now[key(r)] = r; });

const offRows = [], moved = [];
doc.rows.forEach((r) => {
  if (r.target == null) return;
  const f = now[key(r)];
  const live = f ? f.live : r.live;
  if (f && f.live !== r.live) moved.push({ r, was: r.live, now: f.live });
  if (r.sold === false && !ALL) return;   /* a piece no shelf sells: its price is never paid (--all lists it too) */
  if (off(live, r.target, r.ratio)) offRows.push({ r, live, gs: r.target ? live / r.target - 1 : null });
});
const groups = {};
offRows.forEach((x) => { (groups[x.r.group] = groups[x.r.group] || []).push(x); });
say('  R2 OFF TARGET by more than ' + Math.round(share * 100) + '%: ' + offRows.length + ' rows in ' + Object.keys(groups).length + ' groups');
Object.keys(groups).sort((a, b) => groups[b].length - groups[a].length).forEach((g) => {
  const L = groups[g].sort((a, b) => Math.abs(b.gs || 0) - Math.abs(a.gs || 0));
  say('    ' + g + ' (' + L.length + ')');
  L.slice(0, ALL ? L.length : 8).forEach((x) => say('      REPORT ' + String(x.r.name).slice(0, 70) + ': target ' + x.r.target + ', live ' + x.live +
    (x.gs != null ? ' (' + (x.gs >= 0 ? '+' : '') + Math.round(x.gs * 100) + '%)' : '') + (x.r.why ? '  [why: ' + String(x.r.why).slice(0, 80) + ']' : '')));
  if (!ALL && L.length > 8) say('      ... and ' + (L.length - 8) + ' more (--all)');
});
say('  R3 MOVED since the file was written: ' + moved.length + (moved.length ? ' (run node tools/bohemia_prices_one_price_compare.js after reading it)' : ''));
moved.slice(0, 20).forEach((m) => say('      MOVED ' + m.r.group + ' ' + String(m.r.name).slice(0, 60) + ': ' + m.was + ' -> ' + m.now));
say('=== EVERY PRICE SIDE BY SIDE: REPORT ONLY, ' + doc.rows.length + ' rows, ' + offRows.length + ' off target, ' + moved.length + ' moved (it never fails) ===');
process.exit(0);
