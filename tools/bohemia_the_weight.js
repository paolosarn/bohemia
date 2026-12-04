#!/usr/bin/env node
/* THE WEIGHT (PLUMBER 14, 12/4/26, VAMILY rule 512: SMALL, LIGHT, ANYWHERE)
 * =====================================================================================================
 * PAOLO 12/4: 'doesn't need to be large bro and like that help helps people like with cheap ass like laptop, laptops or whatever
 * like still playing stuff.' Rule 512(c): measured budgets, owned by PLUMBER, and a gate refuses any build that grows past one.
 *
 * TWO BUDGETS LIVE HERE (records/BOHEMIA_THE_WEIGHT.json holds the numbers; gates/the_weight_gate.js holds every lane to them):
 *
 *   THE SITE       what GitHub Pages must hold: the publish list (tools/bohemia_publish_list.js), in MB of 1,048,576 bytes,
 *                  counted before the deploy's lossless PNG squeeze (the squeeze takes about 20 MB off; the cap is held on
 *                  the bigger number on purpose). GitHub refuses a site past 1 GB.
 *   THE DOOR       the first download: every byte a stranger's phone pulls before NEW GAME lights, on the demo, opened fresh,
 *                  counted AT THE WIRE (text gzipped as GitHub Pages sends it; a file the service worker handed the page is
 *                  counted at its wire size too, never at its unzipped size, tools/bohemia_first_load.js), and code AS THE DEPLOY
 *                  BUILDS IT: its comments stripped (tools/bohemia_strip_comments.js, the deploy's step since 12/4).
 *
 * The browser reading is slow (two minutes) and its count swings with what lazy fetches land before NEW GAME, so the gate does
 * not open a browser: --measure takes the reading and WRITES DOWN THE FILES the door needed; the gate re-reads those files from
 * the disk every run, at their wire size today. A lane that grows one of them (the city page, the cast's atlas) is red at once,
 * with no browser. A lane that adds a NEW file before the door is caught by FIRST LOAD (gates/first_load_gate.js R1, the
 * browser) and by the next --measure.
 *
 *   node tools/bohemia_the_weight.js              the budgets and today's numbers, read from the disk (no browser)
 *   node tools/bohemia_the_weight.js --measure [n] the demo opened fresh n times (default 3) at 4x CPU; the median reading's
 *                                                  door list is written into records/BOHEMIA_THE_WEIGHT.json
 *   require(...).door(list) / .site() / .read()
 * ===================================================================================================== */
'use strict';
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const ROOT = path.dirname(__dirname);
const FILE = path.join(ROOT, 'records/BOHEMIA_THE_WEIGHT.json');
const MB = 1048576;
const TEXT = /\.(html?|js|mjs|json|css|txt|svg|md|webmanifest)$/i;

function read() { return JSON.parse(fs.readFileSync(FILE, 'utf8')); }
/* the file list one line a file, so a reading is a short diff and a reader can scan it */
function write(W) {
  const files = W.door.files; W.door.files = '__FILES__';
  const body = JSON.stringify(W, null, 1).replace('"__FILES__"', '[\n' + files.map(e => '   ' + JSON.stringify(e)).join(',\n') + '\n  ]');
  W.door.files = files; fs.writeFileSync(FILE, body + '\n');
}

/* a file's bytes on the wire as GitHub Pages sends it: text gzipped, pictures and sound as they are; 0 if it is gone */
function wire(url, root) {
  const f = path.join(root || ROOT, String(url).replace(/^\//, '').split('?')[0]);
  let buf; try { buf = fs.readFileSync(f); } catch (e) { return null; }
  /* a code file as the deploy publishes it: comments stripped (tools/bohemia_strip_comments.js, the same tree or as copied), then zipped */
  if (/\.(m?js|html?)$/i.test(f)) { try { const r = require(path.join(ROOT, 'tools/bohemia_strip_comments.js')).stripFile(f); if (r.saved > 0) buf = Buffer.from(r.out); } catch (e) {} }
  return TEXT.test(f) ? zlib.gzipSync(buf, { level: 6 }).length : buf.length;
}

/* the door today: the files the last reading needed before NEW GAME, each read from the disk now */
function door(list, root) {
  let bytes = 0, goneBytes = 0; const gone = [], rows = [];
  for (const e of list || []) {
    const w = wire(e.url, root);
    if (w === null) { gone.push(e.url); goneBytes += e.bytes || 0; continue; }
    bytes += w; rows.push({ url: e.url, bytes: w, was: e.bytes });
  }
  rows.sort((a, b) => b.bytes - a.bytes);
  return { bytes, mb: bytes / MB, gone, goneMb: goneBytes / MB, rows };
}

function site() {
  const r = require(path.join(ROOT, 'tools/bohemia_publish_list.js')).compute();
  return { bytes: r.size, mb: r.size / MB, files: r.files.length, folders: r.folders };
}

module.exports = { FILE, read, write, wire, door, site };

if (require.main === module) {
  const a = process.argv.slice(2);
  const W = read();
  const f1 = (n) => n.toFixed(1);
  if (a[0] === '--measure') {
    const runs = Math.max(1, +a[1] || 3);
    const { open } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
    const F = require(path.join(ROOT, 'tools/bohemia_first_load.js'));
    (async () => {
      const got = [];
      for (let i = 0; i < runs; i++) {
        const r = await F.readOnce(open, { throttle: 4, file: W.door.page, stripped: true });   /* the site as the deploy builds it */
        console.log('  reading ' + (i + 1) + ': ' + F.line(r));
        if (r.ready != null) got.push(r);
      }
      if (!got.length) { console.log('THE WEIGHT --measure: NEW GAME never lit; nothing written'); process.exit(1); }
      got.sort((x, y) => x.bytesBeforeReady - y.bytesBeforeReady);
      const m = got[(got.length - 1) >> 1];
      const sha = require('child_process').execFileSync('git', ['rev-parse', '--short=9', 'HEAD'], { cwd: ROOT, encoding: 'utf8' }).trim();
      W.door.measured = { on: new Date().toISOString().slice(0, 10), sha, runs: got.length,
        mb_each: got.map(r => +(r.bytesBeforeReady / MB).toFixed(2)), mb: +(m.bytesBeforeReady / MB).toFixed(2),
        ready_s: +(m.ready / 1000).toFixed(1), title_s: m.title == null ? null : +(m.title / 1000).toFixed(1),
        files: m.allBeforeReady.length };
      W.door.files = m.allBeforeReady.slice().sort((x, y) => y.bytes - x.bytes).map(e => e.bytes >= 20480 && e.from ? { url: e.url, bytes: e.bytes, from: e.from } : { url: e.url, bytes: e.bytes });   /* who asked, for the big ones */
      write(W);
      console.log('THE WEIGHT --measure: the door ' + f1(m.bytesBeforeReady / MB) + ' MB (median of ' + got.length + ': '
        + W.door.measured.mb_each.join(', ') + '), ' + W.door.files.length + ' files, written to ' + path.relative(ROOT, FILE));
      process.exit(0);
    })().catch(e => { console.error(e); process.exit(1); });
    return;
  }
  const S = site(), D = door(W.door.files);
  console.log('THE WEIGHT (rule 512), read from the disk:');
  console.log('  THE SITE  ' + f1(S.mb) + ' MB in ' + S.files + ' files | lane line ' + W.site.red_mb + ' MB | cap ' + W.site.cap_mb
    + ' MB | room before the line ' + f1(W.site.red_mb - S.mb) + ' MB');
  console.log('  THE DOOR  ' + f1(D.mb) + ' MB in ' + D.rows.length + ' files (the demo, before NEW GAME, at the wire) | lane line '
    + W.door.red_mb + ' MB | budget ' + W.door.budget_mb + ' MB' + (D.gone.length ? ' | ' + D.gone.length + ' files gone since the reading' : ''));
  D.rows.slice(0, 8).forEach(r => console.log('     ' + String(Math.round(r.bytes / 1024)).padStart(6) + ' KB  ' + r.url));
}
