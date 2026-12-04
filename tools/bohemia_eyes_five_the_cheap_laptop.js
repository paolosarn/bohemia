#!/usr/bin/env node
/* ============================================================================
   EYES 5: RULE 512 FROM HIS SEAT, ON A CHEAP LAPTOP (12/4/26; VAMILY rule 512, Paolo 12/4: 'I just like being able to quickly play
   test it... the lower quality, the more accessible... helps people with cheap ass laptops still playing stuff'). The coordinator:
   'Measure rule 512 from his seat: the first download, the memory, the frames, on a cheap laptop's browser.'
   THE CHEAP LAPTOP, said plainly so a number always says what it is about: a 1366 x 768 screen at 1x, a mouse and no touch (the driver's
   'laptop' profile), the CPU slowed 4x (this box's core is a server core; a cheap Celeron or Chromebook is about four to five times
   slower on one thread), its integrated graphics (the driver's gpu: the canvas painted off the page's thread, as a laptop does; this
   box paints in software, so frames here are a floor, not his laptop's exact number), the code exactly as the deploy serves it (comments
   stripped, text gzipped, Pages' caching), a fresh browser (nothing cached, no service worker yet: a stranger's first open).
   Rule 512's budgets (records/BOHEMIA_THE_WEIGHT.json, PLUMBER's): the first download before NEW GAME lights under 10 MB; a whole session
   about 400 MB in a cheap 4 GB laptop's browser tab; smooth.
   PARTS (EYES_PART):
     door   THE FIRST DOWNLOAD: tools/bohemia_first_load.js readOnce three times on the laptop, on two lines: a cheap home line
            (10 Mbit/s down, 60 ms) and a slow one (4 Mbit/s, 120 ms, much of the world); the title, NEW GAME lit, the megabytes
            before each, the biggest files, any file fetched twice.
     path   THE MEMORY: tools/bohemia_his_path.js walk (rule 507's path: two fights, five towns, two fights, five towns) on the laptop,
            nothing collected (a browser collects when it likes), and after every step the TAB'S WHOLE MEMORY from the operating system:
            every Chromium process's proportional share (PSS, /proc/<pid>/smaps_rollup: shared pages split fairly, nothing counted
            twice), the renderer (the page) and the GPU process (the pictures it holds) apart; the JS heap; the iPhone's count beside.
   The frames are walked by tools/bohemia_eyes_four_the_whole_game.js with EYES_LAPTOP=1 EYES_STRIPPED=1 (the stranger's mouse).
   node tools/bohemia_eyes_five_the_cheap_laptop.js <outdir>      (EYES_PART=door|path, EYES_RUNS=3, EYES_PLAN=ffTTTTTffTTTTT)
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path');
const { execSync } = require('child_process');
const OUT = process.argv[2] || '/tmp/eyes_five_laptop';
const PART = process.env.EYES_PART || 'door';
fs.mkdirSync(OUT, { recursive: true });
const LOG = path.join(OUT, 'run.log');
const log = (...a) => { const s = new Date().toISOString().slice(11, 19) + ' ' + a.join(' '); fs.appendFileSync(LOG, s + '\n'); console.log(s); };
const LINES = { home: { down: 10000, up: 2000, rtt: 60 }, slow: { down: 4000, up: 1000, rtt: 120 } };
const MB = (b) => b == null ? null : +(b / 1048576).toFixed(2);

/* the whole browser's memory as the operating system has it: PSS of every Chromium process, by kind (kB -> MB) */
function tabMem() {
  const o = { renderer: 0, gpu: 0, browser: 0, other: 0, n: 0 };
  try {
    execSync('ps -eo pid,args --no-headers', { encoding: 'utf8', maxBuffer: 64e6 }).split('\n').forEach(l => {
      const m = l.trim().match(/^(\d+)\s+(.*)$/); if (!m || !/chrom(e|ium)/i.test(m[2]) || /node /.test(m[2])) return;
      let pss = 0; try { const r = fs.readFileSync('/proc/' + m[1] + '/smaps_rollup', 'utf8').match(/^Pss:\s+(\d+)/m); pss = r ? +r[1] : 0; } catch (e) { return; }
      const kind = /--type=renderer/.test(m[2]) ? 'renderer' : /--type=gpu-process/.test(m[2]) ? 'gpu' : /--type=/.test(m[2]) ? 'other' : 'browser';
      o[kind] += pss; o.n++; });
  } catch (e) { return null; }
  Object.keys(o).forEach(k => { if (k !== 'n') o[k] = Math.round(o[k] / 1024); });
  o.tab = o.renderer + o.gpu; o.all = o.renderer + o.gpu + o.browser + o.other; return o;
}

(async () => {
  if (PART === 'door') {
    const FL = require('./bohemia_first_load.js'); const { open } = require('./bohemia_drive_the_demo.js');
    const runs = +(process.env.EYES_RUNS || 3), rows = [];
    for (const ln of (process.env.EYES_LINES || 'home,slow').split(',')) for (let i = 0; i < runs; i++) {
      const r = await FL.readOnce(open, { profile: 'laptop', gpu: true, stripped: true, throttle: +(process.env.EYES_CPU || 4), net: LINES[ln], wait: 300000 });
      const row = { line: ln, net: LINES[ln], run: i + 1, title_s: r.title == null ? null : +(r.title / 1000).toFixed(1), ready_s: r.ready == null ? null : +(r.ready / 1000).toFixed(1),
        mb_before_title: MB(r.bytesBeforeTitle), mb_before_ready: MB(r.bytesBeforeReady), mb_all: MB(r.bytesAll), files_before_ready: r.filesBeforeReady, files_all: r.filesAll,
        biggest: r.biggestBeforeReady.slice(0, 10), twice: r.twice, errs: r.errs };
      rows.push(row); log('THE DOOR on the laptop,', ln, 'line, run', i + 1, ': title', row.title_s, 's, NEW GAME', row.ready_s, 's,', row.mb_before_title, 'MB before the title,', row.mb_before_ready, 'MB before NEW GAME (' + row.files_before_ready + ' files),', row.mb_all, 'MB all; twice', JSON.stringify(r.twice).slice(0, 200), 'errors', r.errs);
      fs.writeFileSync(path.join(OUT, 'door.json'), JSON.stringify(rows, null, 1));
    }
    process.exit(0);
  }
  if (PART === 'path') {
    const HP = require('./bohemia_his_path.js');
    const plan = process.env.EYES_PLAN || 'ffTTTTTffTTTTT', steps = HP.planSteps(plan, 1), t0 = Date.now();
    const per = [];
    log('HIS PATH on the ' + (process.env.EYES_PROFILE || 'laptop') + ':', plan, '(' + steps.length + ' steps), the way in at 4x, nothing collected; the tab read from the operating system after each');
    const rows = await HP.walk({ steps, profile: process.env.EYES_PROFILE || 'laptop', stripped: true, throttle: +(process.env.EYES_CPU || 4), collect: false, label: 'laptop', log: true,
      onStep: async (kind, k, M) => { const tm = tabMem(); let heap = null; try { heap = await M(() => performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null); } catch (e) {}
        per.push({ kind, k, secs: Math.round((Date.now() - t0) / 1000), tab: tm, heapTop: heap }); log('  after', kind, k, ': THE TAB', tm && tm.tab, 'MB (the page', tm && tm.renderer, '+ its pictures in the GPU', tm && tm.gpu, '), the whole browser', tm && tm.all, 'MB; the top page\'s heap', heap, 'MB');
        fs.writeFileSync(path.join(OUT, 'path_tab.json'), JSON.stringify(per, null, 1)); } });
    const slim = rows.map(r => ({ kind: r.kind, k: r.k, err: r.err, town: r.town, crashed: r.crashed, loads: r.loads, heap: r.heap, docs: r.docs, pages: r.pages, iphoneMost: r.pk && Math.round(r.pk.all), canvasMost: r.pk && Math.round(r.pk.cv), proc: r.proc, rawAll: r.rawAll }));
    fs.writeFileSync(path.join(OUT, 'path_rows.json'), JSON.stringify({ plan, rows: slim, tab: per, errs: rows.errs, crashed: rows.crash && rows.crash(), loads: rows.loads && rows.loads() }, null, 1));
    const most = per.reduce((a, x) => Math.max(a, x.tab ? x.tab.tab : 0), 0), mostAll = per.reduce((a, x) => Math.max(a, x.tab ? x.tab.all : 0), 0);
    log('DONE: steps', rows.length, 'errors', (rows.errs || []).length, 'crashed', rows.crash && rows.crash(), 'reloads', rows.loads && rows.loads(), '| THE TAB at its most after a step', most, 'MB, the whole browser', mostAll, 'MB (the budget: about 400 MB, rule 512(c))');
    process.exit(0);
  }
  if (PART === 'where') {
    /* WHERE THE TAB GOES: Chromium's own memory dump (memory-infra, the same numbers chrome://tracing shows), by allocator, for the
       page and the GPU process, at the first town, after two fights and after five towns, on the laptop with nothing collected */
    const HP = require('./bohemia_his_path.js'); let D = null; const dumps = [];
    const dump = async (label) => { if (!D) return; const bc = await D.browser.newBrowserCDPSession();
      const chunks = []; bc.on('Tracing.dataCollected', e => { chunks.push(...e.value); });
      const done = new Promise(r => bc.once('Tracing.tracingComplete', r));
      await bc.send('Tracing.start', { traceConfig: { includedCategories: ['disabled-by-default-memory-infra'], memoryDumpConfig: { triggers: [] } }, transferMode: 'ReportEvents' });
      await new Promise(r => setTimeout(r, 500));
      const ok = await bc.send('Tracing.requestMemoryDump', { deterministic: false, levelOfDetail: 'detailed' }).catch(e => ({ error: String(e) }));
      await bc.send('Tracing.end'); await done; await bc.detach().catch(() => {});
      const names = {}; chunks.filter(e => e.ph === 'M' && e.name === 'process_name').forEach(e => { names[e.pid] = e.args.name; });
      const per = {};
      chunks.filter(e => e.ph === 'v' && e.args && e.args.dumps).forEach(e => { const A = e.args.dumps.allocators || {}, o = per[e.pid] = per[e.pid] || { name: names[e.pid] || '?', rss: null, top: {} };
        const tot = e.args.dumps.process_totals; if (tot && tot.resident_set_bytes) o.rss = Math.round(parseInt(tot.resident_set_bytes, 16) / 1048576);
        Object.keys(A).forEach(k => { if (k.split('/').length > 4) return; const at = A[k].attrs || {}; const v = at.effective_size || at.size; if (!v) return; const mb = parseInt(v.value, 16) / 1048576; if (mb < (k.split('/').length > 2 ? 4 : 1)) return; o.top[k] = Math.round(mb * 10) / 10; }); });
      const out = { label, ok, procs: Object.keys(per).map(pid => ({ pid, name: per[pid].name, rss: per[pid].rss, top: Object.entries(per[pid].top).sort((a, b) => b[1] - a[1]).slice(0, 60) })) };
      dumps.push(out); fs.writeFileSync(path.join(OUT, 'where.json'), JSON.stringify({ tab: tabMem(), dumps }, null, 1));
      out.procs.filter(x => /Renderer|GPU/i.test(x.name)).forEach(x => log('  ' + label + ' | ' + x.name + ' rss ' + x.rss + ' MB | ' + x.top.filter(t => t[0].split('/').length === 1).slice(0, 14).map(t => t[0] + ' ' + t[1]).join(', ')));
      log('  ' + label + ' | THE TAB from the system', JSON.stringify(tabMem())); };
    const plan = HP.planSteps(process.env.EYES_PLAN || 'ffTTTTT', 1);
    await HP.walk({ steps: plan, profile: 'laptop', stripped: true, throttle: 1, collect: false, label: 'where', log: false,
      onOpen: async (d) => { D = d; await new Promise(r => setTimeout(r, 4000)); await dump('the first town (after the door)'); },
      onStep: async (kind, kk) => { if ((kind === 'fight' && kk === 2) || (kind === 'town' && kk === 5)) await dump('after ' + kind + ' ' + kk); } });
    process.exit(0);
  }
  log('EYES_PART is door, path or where'); process.exit(2);
})().catch(e => { log('THREW', String(e && e.stack || e).slice(0, 600)); process.exit(1); });
