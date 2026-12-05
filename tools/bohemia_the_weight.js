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
 *                                                  door list is written into records/BOHEMIA_THE_WEIGHT.json; then the
 *                                                  alpha the same way (door.alpha; --no-alpha skips it, --alpha-only reads only it)
 *   node tools/bohemia_the_weight.js --snapshot     the site's folders today (site.folders): THE WEIGHT S2 names what grows from it
 *   require(...).door(list[, root, pages]) / .site() / .read()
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
  const lists = [[W.door, 'files', '__FILES__'], [W.door.alpha, 'files', '__ALPHA_FILES__']].filter(l => l[0] && Array.isArray(l[0][l[1]]));
  const keep = lists.map(l => l[0][l[1]]); lists.forEach(l => { l[0][l[1]] = l[2]; });
  let body = JSON.stringify(W, null, 1);
  lists.forEach((l, i) => { body = body.replace('"' + l[2] + '"', '[\n' + keep[i].map(e => '   ' + JSON.stringify(e)).join(',\n') + '\n  ]'); });
  lists.forEach((l, i) => { l[0][l[1]] = keep[i]; }); fs.writeFileSync(FILE, body + '\n');
}

/* a file's bytes on the wire as GitHub Pages sends it: text gzipped, pictures and sound as they are; 0 if it is gone */
function wire(url, root) {
  const f = path.join(root || ROOT, String(url).replace(/^\//, '').split('?')[0]);
  let buf; try { buf = fs.readFileSync(f); } catch (e) { return null; }
  /* a code file as the deploy publishes it: comments stripped (tools/bohemia_strip_comments.js, the same tree or as copied), then zipped */
  if (/\.(m?js|html?)$/i.test(f)) { try { const r = require(path.join(ROOT, 'tools/bohemia_strip_comments.js')).stripFile(f); if (r.saved > 0) buf = Buffer.from(r.out); } catch (e) {} }
  return TEXT.test(f) ? zlib.gzipSync(buf, { level: 6 }).length : buf.length;
}

/* THE DOOR'S OWN PAGES, followed on the disk (PLUMBER 14 C 12/5): every local file a door page loads by a <script src> tag runs before
   NEW GAME can light, so a NEW one is counted at once, with no browser. MEASURED the day it was written: PLUMBER NINE D moved 16 terrain
   modules out of the city page into their own files (BUILD 12/5a); the reading's list did not name them, so the disk's door read 8.9 MB
   while the page really pulled them too. A picture or a fetch a script makes is still the browser's to see (FIRST LOAD, --measure) */
const DOOR_PAGES = ['slices/BOHEMIA_DEMO.html', 'slices/BOHEMIA_CITY_WORLD.html'];
function scriptsOf(pages, root) {
  const out = [];
  for (const pg of pages || []) {
    let html; try { html = fs.readFileSync(path.join(root || ROOT, pg), 'utf8'); } catch (e) { continue; }
    html = html.replace(/<!--[\s\S]*?-->/g, '');   /* a tag in a markup comment never runs */
    const re = /<script\b[^>]*\bsrc="([^"]+)"[^>]*>\s*<\/script>/g; let m;
    while ((m = re.exec(html))) {
      const src = m[1].split(/[?#]/)[0]; if (/^(?:[a-z]+:)?\/\//i.test(src) || /^data:/i.test(src)) continue;
      const u = '/' + path.posix.normalize(path.posix.join(path.posix.dirname(pg), src));
      if (out.indexOf(u) < 0) out.push(u);
    }
  }
  return out;
}
/* the door today: the files the last reading needed before NEW GAME, each read from the disk now, and every script the door's pages
   name that the reading did not (pages: DOOR_PAGES unless given) */
function door(list, root, pages) {
  let bytes = 0, goneBytes = 0; const gone = [], rows = [], have = new Set();
  for (const e of list || []) {
    have.add(String(e.url).split('?')[0]);
    const w = wire(e.url, root);
    if (w === null) { gone.push(e.url); goneBytes += e.bytes || 0; continue; }
    bytes += w; rows.push({ url: e.url, bytes: w, was: e.bytes });
  }
  const added = [];
  for (const u of scriptsOf(pages || DOOR_PAGES, root)) {
    if (have.has(u)) continue;
    const w = wire(u, root); if (w === null) continue;
    bytes += w; rows.push({ url: u, bytes: w, was: null, script: true }); added.push(u);
  }
  rows.sort((a, b) => b.bytes - a.bytes);
  return { bytes, mb: bytes / MB, gone, goneMb: goneBytes / MB, rows, added };
}

function site() {
  const r = require(path.join(ROOT, 'tools/bohemia_publish_list.js')).compute();
  return { bytes: r.size, mb: r.size / MB, files: r.files.length, folders: r.folders };
}

module.exports = { FILE, read, write, wire, door, site, scriptsOf, DOOR_PAGES };

if (require.main === module) {
  const a = process.argv.slice(2);
  const W = read();
  const f1 = (n) => n.toFixed(1);
  if (a[0] === '--measure') {
    const runs = Math.max(1, +a[1] || 3);
    const { open } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
    const F = require(path.join(ROOT, 'tools/bohemia_first_load.js'));
    /* THE DEMO'S DOOR (the budget's page) and, from 12/5 (PLUMBER 14 C), THE ALPHA'S: the one link he plays (the ONE-LINK LAW), its door
       the picks and BEGIN when there is no save (tools/bohemia_first_load.js reads #front there) */
    const sha = require('child_process').execFileSync('git', ['rev-parse', '--short=9', 'HEAD'], { cwd: ROOT, encoding: 'utf8' }).trim();
    const readPage = async (file, n) => {
      const got = [];
      for (let i = 0; i < n; i++) {
        const r = await F.readOnce(open, { throttle: 4, file, stripped: true });   /* the site as the deploy builds it */
        console.log('  ' + file + ' reading ' + (i + 1) + ': ' + F.line(r));
        if (r.ready != null) got.push(r);
      }
      if (!got.length) return null;
      got.sort((x, y) => x.bytesBeforeReady - y.bytesBeforeReady);
      const m = got[(got.length - 1) >> 1];
      return { measured: { on: new Date().toISOString().slice(0, 10), sha, runs: got.length,
          mb_each: got.map(r => +(r.bytesBeforeReady / MB).toFixed(2)), mb: +(m.bytesBeforeReady / MB).toFixed(2),
          ready_s: +(m.ready / 1000).toFixed(1), title_s: m.title == null ? null : +(m.title / 1000).toFixed(1),
          door: m.door || null, files: m.allBeforeReady.length },
        files: m.allBeforeReady.slice().sort((x, y) => y.bytes - x.bytes).map(e => e.bytes >= 20480 && e.from ? { url: e.url, bytes: e.bytes, from: e.from } : { url: e.url, bytes: e.bytes }) };   /* who asked, for the big ones */
    };
    (async () => {
      const only = a.indexOf('--alpha-only') >= 0;
      const demo = only ? null : await readPage(W.door.page, runs);
      if (!only && !demo) { console.log('THE WEIGHT --measure: NEW GAME never lit; nothing written'); process.exit(1); }
      const alpha = a.indexOf('--no-alpha') >= 0 ? null : await readPage((W.door.alpha && W.door.alpha.page) || 'BOHEMIA_ALPHA_0_9.html', runs);
      if (demo) { W.door.measured = demo.measured; W.door.files = demo.files; }
      if (alpha) W.door.alpha = Object.assign({ _what: "THE ALPHA'S DOOR (PLUMBER 14 C 12/5): the one link he plays, opened fresh (no save: the picks and BEGIN), 4x CPU, at the wire, the code stripped as the deploy builds it; held to the same line as the demo (gates/the_weight_gate.js D3)", page: 'BOHEMIA_ALPHA_0_9.html' }, { measured: alpha.measured, files: alpha.files });
      write(W);
      if (demo) console.log('THE WEIGHT --measure: the demo\'s door ' + f1(demo.measured.mb) + ' MB (median of ' + demo.measured.runs + ': '
        + demo.measured.mb_each.join(', ') + '), ' + demo.files.length + ' files');
      if (alpha) console.log('THE WEIGHT --measure: the alpha\'s door ' + f1(alpha.measured.mb) + ' MB (median of ' + alpha.measured.runs + ': '
        + alpha.measured.mb_each.join(', ') + '), ' + alpha.files.length + ' files');
      console.log('  written to ' + path.relative(ROOT, FILE));
      process.exit(0);
    })().catch(e => { console.error(e); process.exit(1); });
    return;
  }
  if (a[0] === '--snapshot') {   /* PLUMBER 14 C 12/5: the site's folders today, so THE WEIGHT S2 names what grows from here */
    const S = site(), sha = require('child_process').execFileSync('git', ['rev-parse', '--short=9', 'HEAD'], { cwd: ROOT, encoding: 'utf8' }).trim();
    const mb = {}; Object.entries(S.folders).sort((x, y) => y[1] - x[1]).forEach(([k, v]) => { if (v >= 262144) mb[k] = +(v / MB).toFixed(2); });
    W.site.folders = { _what: "THE SITE'S FOLDERS on the day of the snapshot (every folder of a quarter MB or more, MB): THE WEIGHT S2 prints every one that grew past 1 MB since, so a lane that grows the site is named the round it ships. --snapshot takes it again (after a cut, or once a round)",
      on: new Date().toISOString().slice(0, 10), sha, total: +S.mb.toFixed(1), mb };
    write(W); console.log('THE WEIGHT --snapshot: ' + Object.keys(mb).length + ' folders, ' + f1(S.mb) + ' MB, written'); process.exit(0);
  }
  const S = site(), D = door(W.door.files);
  console.log('THE WEIGHT (rule 512), read from the disk:');
  console.log('  THE SITE  ' + f1(S.mb) + ' MB in ' + S.files + ' files | lane line ' + W.site.red_mb + ' MB | cap ' + W.site.cap_mb
    + ' MB | room before the line ' + f1(W.site.red_mb - S.mb) + ' MB');
  console.log('  THE DOOR  ' + f1(D.mb) + ' MB in ' + D.rows.length + ' files (the demo, before NEW GAME, at the wire) | lane line '
    + W.door.red_mb + ' MB | budget ' + W.door.budget_mb + ' MB' + (D.gone.length ? ' | ' + D.gone.length + ' files gone since the reading' : ''));
  D.rows.slice(0, 8).forEach(r => console.log('     ' + String(Math.round(r.bytes / 1024)).padStart(6) + ' KB  ' + r.url));
  if (W.door.alpha && W.door.alpha.files) { const A = door(W.door.alpha.files, null, ['slices/' + (W.door.alpha.page || 'BOHEMIA_ALPHA_0_9.html'), 'slices/BOHEMIA_CITY_WORLD.html']);
    console.log('  THE ALPHA\'S DOOR  ' + f1(A.mb) + ' MB in ' + A.rows.length + ' files (the link he plays, before BEGIN lights, at the wire)'); }
}
