#!/usr/bin/env node
/* ============================================================================
   THE GOLDEN PAGE (PLUMBER 9, 11/28/26, VAMILY rule 495(d): "small safe steps that never break the game").

   A CHARACTERIZATION TEST (Michael Feathers, Working Effectively with Legacy Code: "document your system's actual
   behavior, not the behavior you wish it had"). It boots the same page twice in Chromium: once served from a git ref
   (the game before the change), once from the working tree (the game after), and compares what the game BUILT:

     1. every name on window, with its typeof;
     2. every Bohemia* module's API: its keys, and for every function on it the hash of its source text (a module
        moved from a pasted copy to its own file has the same source; a module whose API changed shows up);
     3. the console's errors and the page's uncaught errors, as a list;
     4. what each --probe expression returns (JSON), for the thing the change touched;
   and it prints the scripts each side asked for (a moved module shows as one new request, nothing gone).

   Everything else that varies run to run (times, random seeds) is left out on purpose: names, types and code do not
   vary, so a difference in them is the change.

   Usage:
     node tools/bohemia_golden_page.js --page slices/BOHEMIA_CITY_WORLD.html [--page ...] [--ref origin/main]
          [--probe "JSON.stringify(Object.keys(BohemiaEnding))"] [--wait 6000]
   Exit 0: THE SAME GAME on every page. Exit 1: a difference (printed). Exit 2: it could not run.
   Every request from the "before" side is answered by `git show <ref>:<path>`, so the whole tree is the ref's,
   the modules too, not only the page.
   ============================================================================ */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { spawnSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const argv = process.argv.slice(2);
const many = k => argv.reduce((a, x, i) => (x === k && argv[i + 1] ? a.concat(argv[i + 1]) : a), []);
const one = (k, d) => { const i = argv.indexOf(k); return i >= 0 && argv[i + 1] ? argv[i + 1] : d; };
const PAGES = many('--page');
const REF = one('--ref', 'HEAD');
const PROBES = many('--probe');
const WAIT = +one('--wait', 6000);
const TYPES = { '.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json', '.png': 'image/png',
  '.webp': 'image/webp', '.css': 'text/css', '.txt': 'text/plain', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav',
  '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.gif': 'image/gif', '.woff2': 'font/woff2' };

const refCache = new Map();
function fromRef(rel) {
  if (refCache.has(rel)) return refCache.get(rel);
  const r = spawnSync('git', ['show', REF + ':' + rel], { cwd: ROOT, maxBuffer: 1 << 30 });
  const b = r.status === 0 ? r.stdout : null;
  refCache.set(rel, b);
  return b;
}
function serve(port, side) {
  return new Promise(res => {
    const s = http.createServer((q, r) => {
      const rel = decodeURIComponent(q.url.split('?')[0]).replace(/^\/+/, '');
      const send = b => { if (!b) { r.writeHead(404); r.end(); return; }
        r.writeHead(200, { 'Content-Type': TYPES[path.extname(rel)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); r.end(b); };
      if (side === 'before') send(fromRef(rel));
      else fs.readFile(path.join(ROOT, rel), (e, b) => send(e ? null : b));
    }).listen(port, '127.0.0.1', () => res(s));
  });
}
async function boot(browser, port, page) {
  const p = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errs = [], asked = [];
  p.on('pageerror', e => errs.push('pageerror ' + String(e.message).slice(0, 200)));
  p.on('console', m => { if (m.type() === 'error') errs.push('console ' + m.text().slice(0, 200)); });
  p.on('request', q => { const u = q.url(); if (/\.js(\?|$)/.test(u)) asked.push(u.replace(/^http:\/\/[^/]+\//, '')); });
  await p.goto('http://127.0.0.1:' + port + '/' + page, { waitUntil: 'load', timeout: 180000 });
  await p.waitForTimeout(WAIT);
  const snap = await p.evaluate((probes) => {
    const names = Object.getOwnPropertyNames(window).filter(k => !/^(on|webkit)/.test(k)).sort();
    const shape = names.map(k => { let t; try { t = typeof window[k]; } catch (_) { t = '?'; } return k + ':' + t; });
    const apis = {};
    for (const k of names) {
      if (!/^Bohemia[A-Z0-9]/.test(k)) continue;
      let v; try { v = window[k]; } catch (_) { continue; }
      if (!v || (typeof v !== 'object' && typeof v !== 'function')) continue;
      const parts = [];
      for (const key of Object.keys(v).sort()) {
        let m; try { m = v[key]; } catch (_) { parts.push(key + ':?'); continue; }
        parts.push(key + ':' + (typeof m === 'function' ? 'fn ' + String(m).length + ' ' + String(m) : typeof m));
      }
      apis[k] = parts;
    }
    const out = [];
    for (const e of probes) { try { out.push(JSON.stringify((0, eval)(e))); } catch (x) { out.push('throws ' + x.message); } }
    return { shape, apis, probes: out };
  }, PROBES);
  await p.close();
  const h = s => crypto.createHash('sha1').update(s).digest('hex').slice(0, 10);
  const apis = {};
  for (const k of Object.keys(snap.apis)) apis[k] = snap.apis[k].map(x => x.replace(/^([^:]+):fn (\d+) ([\s\S]*)$/, (_m, a, n, src) => a + ':fn ' + n + ' ' + h(src)));
  return { errs, asked, shape: snap.shape, apis, probes: snap.probes };
}

(async () => {
  if (!PAGES.length) { console.error('give at least one --page slices/<FILE>.html'); process.exit(2); }
  let pw; try { pw = require('playwright'); } catch (_) { console.error('playwright is not installed'); process.exit(2); }
  const s1 = await serve(8761, 'before'), s2 = await serve(8762, 'after');
  const browser = await pw.chromium.launch();
  let same = true;
  for (const page of PAGES) {
    const A = await boot(browser, 8761, page), B = await boot(browser, 8762, page);
    const sa = new Set(A.shape), sb = new Set(B.shape);
    const onlyA = A.shape.filter(x => !sb.has(x)), onlyB = B.shape.filter(x => !sa.has(x));
    const apiDiff = [];
    for (const k of new Set(Object.keys(A.apis).concat(Object.keys(B.apis)))) {
      const a = JSON.stringify(A.apis[k] || null), b = JSON.stringify(B.apis[k] || null);
      if (a !== b) apiDiff.push(k);
    }
    const errSame = JSON.stringify(A.errs.slice().sort()) === JSON.stringify(B.errs.slice().sort());
    const probeSame = JSON.stringify(A.probes) === JSON.stringify(B.probes);
    const la = new Set(A.asked), lb = new Set(B.asked);
    const ok = !onlyA.length && !onlyB.length && !apiDiff.length && errSame && probeSame;
    if (!ok) same = false;
    console.log('\n' + page + '  (before: ' + REF + ', after: the working tree)');
    console.log('  window names: ' + A.shape.length + ' / ' + B.shape.length + (onlyA.length || onlyB.length ? '  ONLY BEFORE ' + JSON.stringify(onlyA.slice(0, 12)) + '  ONLY AFTER ' + JSON.stringify(onlyB.slice(0, 12)) : '  the same'));
    console.log('  Bohemia* APIs (keys and the source of every function): ' + Object.keys(A.apis).length + ' / ' + Object.keys(B.apis).length + (apiDiff.length ? '  DIFFERENT: ' + apiDiff.join(', ') : '  the same'));
    console.log('  errors: ' + A.errs.length + ' / ' + B.errs.length + (errSame ? '  the same' : '\n    before ' + JSON.stringify(A.errs.slice(0, 6)) + '\n    after  ' + JSON.stringify(B.errs.slice(0, 6))));
    if (PROBES.length) console.log('  probes: ' + (probeSame ? 'the same ' + A.probes.map(x => String(x).slice(0, 120)).join(' | ') : 'DIFFERENT\n    before ' + A.probes.join(' | ') + '\n    after  ' + B.probes.join(' | ')));
    console.log('  scripts asked for: ' + A.asked.length + ' / ' + B.asked.length + '; new after ' + JSON.stringify(B.asked.filter(x => !la.has(x))) + '; gone after ' + JSON.stringify(A.asked.filter(x => !lb.has(x))));
    console.log('  ' + (ok ? 'THE SAME GAME' : 'A DIFFERENCE (read above)'));
  }
  await browser.close(); s1.close(); s2.close();
  console.log('\nTHE GOLDEN PAGE: ' + (same ? 'THE SAME GAME on ' + PAGES.length + ' page(s)' : 'A DIFFERENCE'));
  process.exit(same ? 0 : 1);
})().catch(e => { console.error(e); process.exit(2); });
