#!/usr/bin/env node
/* ============================================================================
   THE WEIGHT -- THE SITE AND THE FIRST DOWNLOAD STAY UNDER RULE 512'S LINES
   (PLUMBER 14, 12/4/26; VAMILY rule 512: SMALL, LIGHT, ANYWHERE)
   PAOLO 12/4: "doesn't need to be large bro and like that help helps people like
   with cheap ass like laptop, laptops or whatever like still playing stuff."
   Rule 512(c): measured budgets, owned by PLUMBER; a gate refuses any build that
   grows past a budget. The numbers live in records/BOHEMIA_THE_WEIGHT.json, in plain
   words in records/BOHEMIA_PLUMBER_FOURTEEN_THE_WEIGHT_12_4_26.md.

   NO BROWSER, about 40 s (the publish list is most of it), so every lane can run it
   before every push that adds art, a page or a script.

   LEGS
     B1  the budgets are rule 512's or lower: the site's cap at most 900 MB, its lane
         line under the cap; the door's budget at most 10 MB, its lane line under it.
         A budget is lowered when the weight comes off, never raised to fit a build.
     S1  THE SITE (the publish list, before the deploy's PNG squeeze) is under its
         lane line. The cap (PAGES PUBLISH, 900) is where deploys start failing; the
         line sits below it so a lane sees red with room still left.
     D0  THE DOOR has a reading, and it is fresh (stale_days): the demo opened fresh,
         4x CPU, every file before NEW GAME at the wire (tools/bohemia_the_weight.js
         --measure). An old reading is a number nobody should lean on.
     D1  THE DOOR, re-read from the disk now (each file of the reading at its wire
         size today: text gzipped as Pages sends it), is under its lane line; while
         the door is over the budget, under its RATCHET (ceiling_mb, today's reading
         plus a little, which only comes down).
     D2  the reading still describes the demo: under 1 MB of it names files that are
         gone from the disk (a renamed door means --measure again).
     P1  PLANTED: a door with a 20 MB picture in it is red on D1; the real door with
         the same planted reader is green. A site over its line is red on S1.
   ========================================================================== */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const T = require(path.join(ROOT, 'tools/bohemia_the_weight.js'));
let pass = 0, fail = 0;
const ok = (n, c, why) => { if (c) { pass++; console.log('  ok   ' + n); }
  else { fail++; console.log('  FAIL ' + n + (why ? '\n         ' + why : '')); } };
const f1 = (n) => (+n).toFixed(1);

console.log('='.repeat(74));
console.log('THE WEIGHT (rule 512): the site and the first download under their lines');
console.log('='.repeat(74));
let W = null; try { W = T.read(); } catch (e) {}
ok('the budgets are on the disk (records/BOHEMIA_THE_WEIGHT.json)', !!(W && W.site && W.door));
if (!W || !W.site || !W.door) { console.log('\n=== THE WEIGHT: ' + pass + ' passed, ' + fail + ' failed ==='); process.exit(1); }

/* the judgement, one function, so the planted cases go through exactly what the real ones do */
function siteOk(mb) { return mb > 0 && mb <= W.site.red_mb; }
/* THE DOOR'S ACTIVE LINE: rule 512's line (9 MB, under the 10 MB budget) once the door is under it; until then a RATCHET, the worst reading
   plus a little room (ceiling_mb), which may only come down. Measured 12/4 at the wire: the door was over the budget, so the ratchet
   holds it from growing while the cuts land (records/BOHEMIA_PLUMBER_FOURTEEN_THE_WEIGHT_12_4_26.md names them and their owners). */
const DOOR_LINE = (W.door.ceiling_mb && W.door.ceiling_mb > W.door.red_mb) ? W.door.ceiling_mb : W.door.red_mb;
function doorOk(d) { return d.rows.length > 0 && d.mb <= DOOR_LINE; }

/* ---- B1 ---------------------------------------------------------------- */
ok('B1 the budgets are rule 512\'s or lower (site: line ' + W.site.red_mb + ' under cap ' + W.site.cap_mb + ' <= 900; door: line '
   + W.door.red_mb + ' under budget ' + W.door.budget_mb + ' <= 10)',
   W.site.cap_mb <= 900 && W.site.red_mb < W.site.cap_mb && W.site.warn_mb <= W.site.red_mb
   && W.door.budget_mb <= 10 && W.door.red_mb < W.door.budget_mb
   && (!W.door.ceiling_mb || !W.door.measured || W.door.ceiling_mb <= Math.max(W.door.red_mb, Math.max.apply(null, (W.door.measured.mb_each || []).concat([W.door.measured.mb])) + 0.3)),
   'rule 512(c): a budget comes DOWN when weight comes off; it is never raised to fit a build (the door\'s ratchet sits at most 0.3 MB over its worst reading)');

/* ---- S1 ---------------------------------------------------------------- */
const S = T.site();
const biggest = Object.entries(S.folders).sort((x, y) => y[1] - x[1]).slice(0, 6).map(([k, v]) => f1(v / 1048576) + ' ' + k).join(', ');
ok('S1 THE SITE is ' + f1(S.mb) + ' MB in ' + S.files + ' files, under its line of ' + W.site.red_mb + ' MB (cap ' + W.site.cap_mb
   + '; ' + f1(W.site.red_mb - S.mb) + ' MB of room)', siteOk(S.mb),
   'Make room before you ship: a picture no page loads out of the list (tools/bohemia_publish_list.js, its DEAD_KINDS and NOT_LOADED, '
   + 'each with the code that proves it), a stand-in your lane drew and replaced, a sidecar a loader never reads. '
   + 'node tools/bohemia_publish_list.js prints the biggest folders; --why <path> says what publishes a file. Biggest now: ' + biggest);
if (S.mb > W.site.warn_mb && S.mb <= W.site.red_mb)
  console.log('  WARN THE SITE is past its warning line (' + W.site.warn_mb + ' MB): ' + f1(W.site.red_mb - S.mb) + ' MB before red');

/* ---- D0 to D2 ------------------------------------------------------------ */
const M = W.door.measured;
const head = execFileSync('git', ['log', '-1', '--format=%ad', '--date=short'], { cwd: ROOT, encoding: 'utf8' }).trim();
const age = M && M.on ? Math.round((Date.parse(head) - Date.parse(M.on)) / 86400000) : null;
ok('D0 THE DOOR has a reading and it is fresh (' + (M ? M.on + ', ' + M.runs + ' readings, median ' + M.mb + ' MB, sha ' + M.sha
   + ', ' + age + ' days old' : 'none') + '; at most ' + W.door.stale_days + ' days)',
   !!(M && W.door.files && W.door.files.length && age !== null && age <= W.door.stale_days),
   'node tools/bohemia_the_weight.js --measure (the demo opened fresh three times at 4x CPU, about 3 minutes) writes it');
const D = T.door(W.door.files);
ok('D1 THE DOOR is ' + f1(D.mb) + ' MB on the wire in ' + D.rows.length + ' files before NEW GAME, under its line of ' + f1(DOOR_LINE)
   + ' MB (' + (DOOR_LINE > W.door.red_mb ? 'the ratchet while the door is over its line; ' : '') + 'rule 512: line ' + W.door.red_mb + ', budget ' + W.door.budget_mb + ')', doorOk(D),
   'The biggest: ' + D.rows.slice(0, 5).map(r => Math.round(r.bytes / 1024) + ' KB ' + r.url).join(', ')
   + '. Load it after NEW GAME, or make it smaller; the first download is how fast a stranger plays (rule 512(a)).');
ok('D2 the reading still describes the demo (' + D.gone.length + ' of its files gone from the disk, ' + f1(D.goneMb) + ' MB; at most 1 MB)',
   D.goneMb <= 1, 'gone: ' + D.gone.slice(0, 4).join(', ') + '. The demo changed under the reading: node tools/bohemia_the_weight.js --measure');

/* ---- P1: planted --------------------------------------------------------- */
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'weight-'));
try {
  fs.mkdirSync(path.join(tmp, 'slices'), { recursive: true });
  fs.writeFileSync(path.join(tmp, 'slices', 'planted.webp'), require('crypto').randomBytes(20 * 1048576));
  fs.writeFileSync(path.join(tmp, 'slices', 'small.webp'), require('crypto').randomBytes(200 * 1024));
  const fat = T.door([{ url: '/slices/planted.webp', bytes: 1 }, { url: '/slices/small.webp', bytes: 1 }], tmp);
  const lean = T.door([{ url: '/slices/small.webp', bytes: 1 }], tmp);
  ok('P1 PLANTED: a door with a 20 MB picture reads ' + f1(fat.mb) + ' MB and is red; a 0.2 MB door is green; a site at '
     + (W.site.red_mb + 1) + ' MB is red, at ' + (W.site.red_mb - 1) + ' green',
     !doorOk(fat) && doorOk(lean) && !siteOk(W.site.red_mb + 1) && siteOk(W.site.red_mb - 1) && fat.mb > DOOR_LINE);
} finally { fs.rmSync(tmp, { recursive: true, force: true }); }

if (D.mb > W.door.budget_mb) console.log('  OVER THE DOOR is ' + f1(D.mb - W.door.budget_mb) + ' MB over rule 512\'s ' + W.door.budget_mb + ' MB budget (held by the ratchet; PLUMBER\'s to cut, the record names how)');
console.log('\n  THE WEIGHT: the site ' + f1(S.mb) + ' / line ' + W.site.red_mb + ' / cap ' + W.site.cap_mb + ' MB | the door '
  + f1(D.mb) + ' / line ' + f1(DOOR_LINE) + ' / budget ' + W.door.budget_mb + ' MB | memory: PLUMBER THIRTEEN, target '
  + ((W.memory && W.memory.target_mb) || '?') + ' MB');
console.log('\n=== THE WEIGHT: ' + pass + ' passed, ' + fail + ' failed ===');
process.exit(fail ? 1 : 0);
