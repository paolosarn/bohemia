#!/usr/bin/env node
/* ============================================================================
   HIS PATH, THE IPHONE'S WAY (PLUMBER 11, 12/1/26; VAMILY rule 507, Paolo 12/1: 'this game is crashing way too fucking much now, I
   can't do two successful battles in a row without a crash, and that includes leaving in and out of cities too'; rule 484(a) as
   amended: on his iPhone a crash is Safari ending the tab for memory).
   ONE WALKER FOR HIS PATH (rule 495(b)): the loop TWENTY FIGHTS HOLD MEMORY FLAT walked (PLUMBER 8 and 10: a road fight from the map,
   won, the spoils, the way home, the count after each) lifted out of that gate into this one place and given the step he named too:
   IN AND OUT OF A TOWN (the map's own door, loopOpenTown, the town's screen up, then LEAVE). A walk is a PLAN of steps, 'fight' and
   'town', in his order; every step is counted twice:
     THE IPHONE'S COUNT AT ITS MOST (tools/bohemia_iphone_count.js SAMPLE every 400 ms, nothing collected: the canvases, and every live
       picture: canvases + bitmaps + pictures), with WHO read when the canvases pass 240 MB
     WHAT IT LEAVES BEHIND (after two collections): the canvases alive (count, megapixels; the dive's own pictures among them), the
       documents, the JS heap, the box's renderer and GPU processes (printed: this box's Chromium is not an iPhone)
   and the page watched for a crash or a load of its own (a reload is what his phone does after it kills the tab).
   AND (PLUMBER 13, 12/4) the count reads a picture once per address (the browser's one decoded copy); pk.each is the old count (every
   element its own copy) and pk.at the split at the step's most (canvases, bitmaps, pictures, addresses of elements).
   AND (PLUMBER 15, 12/4) a picture counts unpacked only once drawn or shown (tools/bohemia_iphone_count.js); pk.all13 is PLUMBER 13's
   count (every picture unpacked) at the step's most, so a reading says what that count would have printed.
   AND (PLUMBER 12, 12/2) a step's most per page (pk.pg: the live bitmaps by the page that made them) and, with --no-collect, a walk
   as a phone walks it: nothing collected for the count, so what a page let go without freeing is still counted.
   USE: node tools/bohemia_his_path.js [--plan ffT] [--rounds 5] [--throttle 4] [--alpha] [--sideways] [--no-collect] [--night] [--who-at MB] [--world K7QM9X] [--bench] [--json out.json]
        --bench: the bench's valley with the dark lifted, the whole valley lit (what a gate walks; a late game's map), --world is then not read
        --who-at: read WHO at a step's most once everything alive passes this many MB (default 740; PLUMBER 15: 0 reads it at every step)
        --plan: one round's steps, f a fight, T a town, H a town whose hall he opens (PLUMBER 15), N night falls (default ffT: a fight, back to the map, a second fight, in and out of a town)
   The gates that read it: TWENTY FIGHTS HOLD MEMORY FLAT, TWO FIGHTS AND TEN TOWNS (rule 507(c)).
   ============================================================================ */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = path.dirname(__dirname);
const D = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const IC = require(path.join(ROOT, 'tools', 'bohemia_iphone_count.js'));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

/* every canvas any page makes, kept as a WeakRef by the top page (made in the top page's own context, so the registry never keeps a
   page alive itself) with the function that made it */
const REG = "(function(){ var T = window.top; if (window === T) { T.__CVREG = { list: [] }; T.__cvAdd = function (e, w, p) { T.__CVREG.list.push({ r: new WeakRef(e), w: w, p: p }); }; } var ce = Document.prototype.createElement;"
  + " var who = function () { try { return String(new Error().stack || '').split('\\n').slice(2, 4).map(function (l) { return l.trim().replace(/^at /, '').replace(/\\(?(https?|file):[^ )]*\\//, '(').replace(/:\\d+\\)?$/, ')'); }).join(' < ').slice(0, 120); } catch (e) { return '?'; } };"
  + " Document.prototype.createElement = function (n) { var e = ce.apply(this, arguments); try { if (String(n).toLowerCase() === 'canvas' && T.__cvAdd) T.__cvAdd(e, who(), String(location.pathname).split('/').pop()); } catch (x) {} return e; };"
  + " })();";
const DIVE_PICS = /\b(picOf|turnIn|diveUp)\b/;

/* opts: steps (['fight', 'town', ...]), arm, label, side (true: the phone on its side), throttle (the way IN runs at it; the rest at
   1x: memory does not care how fast the CPU is), alpha (walk the alpha instead of the demo), log (print a line a step) */
async function walk(opts) {
  opts = opts || {};
  const steps = opts.steps || [], throttle = opts.throttle || 1, label = opts.label || '';
  /* EYES 5, 12/4 (rule 512(c)): opts.profile walks his path on another screen (the driver's 'laptop': 1366 x 768, a mouse), opts.stripped
     on the code the deploy serves; unset, the phone as before */
  /* opts.world (PLUMBER 15): the same valley every walk (EYES' way: the next new game's seed, set once before the page boots), so two
     walks, a before and an after, visit the same towns; opts.fog (PLUMBER 15): false walks the bench's valley with the dark lifted (a
     gate's default, the driver's FROM_GATE); --bench from the command line */
  const WORLD = opts.world ? "try { if (window === window.top && !sessionStorage.getItem('his.path.seeded')) { localStorage.setItem('bohemia.world.next.v1', " + JSON.stringify(String(opts.world)) + "); sessionStorage.setItem('his.path.seeded', '1'); } } catch (e) {}" : '';
  const d = await D.open(Object.assign({ profile: opts.profile || (opts.side ? 'phone_landscape' : 'phone_portrait'), door: 180000, engage: true, pages: true, gpu: true, throttle, alpha: !!opts.alpha, fog: opts.fog, arm: WORLD + REG + IC.REG + (opts.arm || '') }, opts.stripped ? { stripped: true } : {}));
  const p = d.page, fr = d.fr, M = (fn, a) => p.evaluate(fn, a), rows = [];
  if (opts.onOpen) { try { await opts.onOpen(d); } catch (e) {} }   /* EYES 5 12/4: a probe that needs the browser itself (a memory dump) */
  let crashed = 0, loads = 0; p.on('crash', () => { crashed++; }); p.on('load', () => { loads++; }); rows.crash = () => crashed; rows.loads = () => loads;
  const errs = []; p.on('pageerror', e => errs.push(String(e && e.message || e).slice(0, 160))); rows.errs = errs;
  const waitFor = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await sleep(250); } return null; };
  const fightFrame = async () => { const h = await p.$('#fightFrame'); const c = h && await h.contentFrame(); return c && await c.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false) ? c : null; };
  const townOpen = () => fr.evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block')).catch(() => false);
  /* the count is the measurement's own work, not the game's: the slowed CPU is lifted for the collection and the count and put back
     (a collection at 4x took up to 11 s a fight and would push twenty fights past the suite's ten minutes) */
  const slow = async (r) => { if (throttle > 1) await d.cdp.send('Emulation.setCPUThrottlingRate', { rate: r }).catch(() => {}); };
  const census = async () => {
    await slow(1);
    /* what a phone carries: each page's live bitmaps BEFORE anything is collected (PLUMBER 12: a sheet let go but not freed is still
       here until the phone's own collection, which comes when it likes); collect: false walks with nothing collected at all */
    let raw = null, rawIm = null, rawCv = null, rawAll = null, rawTownPics = null; try { const s0 = await M(IC.SAMPLE); raw = s0 ? s0.bmPage || {} : null; rawIm = s0 ? s0.imPage || {} : null; rawCv = s0 ? s0.cvPage || {} : null; rawAll = s0 ? Math.round(s0.cv + s0.im + s0.bm) : null;
      if (s0 && s0.imPage && (s0.imPage['BOHEMIA_SETTLEMENT_SCREEN.html'] || [0])[0] > 8) rawTownPics = await M(IC.PICS_OF, ['BOHEMIA_SETTLEMENT_SCREEN.html', 8]); } catch (e) {}
    if (opts.collect !== false) { await d.cdp.send('HeapProfiler.enable').catch(() => {}); for (let i = 0; i < 2; i++) { await d.cdp.send('HeapProfiler.collectGarbage').catch(() => {}); await sleep(300); } }
    const c = await M((re) => { const R = window.__CVREG, RE = new RegExp(re); if (!R) return null; let mp = 0, dive = 0, n = 0;
      R.list = R.list.filter(x => !!x.r.deref());
      R.list.forEach(x => { const e = x.r.deref(); n++; mp += (e.width | 0) * (e.height | 0); if (RE.test(x.w)) dive++; });
      let lg = null; try { lg = BohemiaMotion.dive.letGo ? BohemiaMotion.dive.letGo() : null; } catch (e) {}
      /* who made what is left (the page and the function that made each canvas), megapixels and count */
      const by = {}; R.list.forEach(x => { const e = x.r.deref(); if (!e) return; const k = (x.p || '') + ' | ' + (x.w || '?'); by[k] = by[k] || [0, 0]; by[k][0] += (e.width | 0) * (e.height | 0) / 1e6; by[k][1]++; });
      return { n, mp: +(mp / 1e6).toFixed(1), dive, letGo: lg, by: Object.keys(by).map(k => [k, +by[k][0].toFixed(2), by[k][1]]).sort((a, b) => b[1] - a[1]).slice(0, 40) }; }, DIVE_PICS.source);
    try { const s = await M(IC.SAMPLE); if (s) { c.after = { cv: Math.round(s.cv), all: Math.round(s.cv + s.im + s.bm) }; c.bmPage = s.bmPage || {}; } } catch (e) {}
    c.bmPageRaw = raw; c.imPageRaw = rawIm; c.cvPageRaw = rawCv; c.rawAll = rawAll; c.townPicsRaw = rawTownPics;   /* the town's pictures by address when it holds over 8 MB put away */   /* PLUMBER 13: the pictures and canvases by page, before the collection */
    try { c.heap = Math.round((await d.cdp.send('Runtime.getHeapUsage')).usedSize / 1048576); } catch (e) {}
    try { c.docs = (await d.cdp.send('Memory.getDOMCounters')).documents; } catch (e) {}
    try { const pg = await M(IC.PAGES); c.pages = pg.n; c.pagesBy = pg.by; } catch (e) {}
    try { c.mapHold = await fr.evaluate(() => window.MAP_HOLD ? { letGo: MAP_HOLD.letGo, again: MAP_HOLD.again, place: MAP_HOLD.place, fight: MAP_HOLD.fight } : null); } catch (e) {}   /* PLUMBER 13: the map under a screen */   /* PLUMBER 13: pages alive, not documents (an SVG picture is a document) */
    c.proc = IC.procMem(); return c; };
  const t0 = Date.now(), T = () => Math.round((Date.now() - t0) / 1000) + ' s';
  /* every 400 ms, nothing collected: the most alive this step (canvases, and every live picture) */
  let PK = { cv: 0, all: 0 }, run = true, hold = false;
  const sampler = (async () => { while (run) { if (!hold) { try { const x = await M(IC.SAMPLE); if (x) { if (x.cv > PK.cv && x.cv >= 240) { try { PK.who = await M(IC.WHO); PK.who.cvMB = x.cv; } catch (e) {} }
          if (x.cv + x.im + x.bm > PK.all && x.cv + x.im + x.bm >= (opts.whoAt != null ? opts.whoAt : 740)) { try { PK.whoAll = await M(IC.WHO); PK.whoAll.sum = x.cv + x.im + x.bm; } catch (e) {} }
          if (x.cv + x.im + x.bm > PK.all) PK.at = { cv: x.cv, im: x.im, bm: x.bm, imN: x.imN, imAddr: x.imAddr, imLoaded: x.imLoaded };
          PK.all13 = Math.max(PK.all13 || 0, x.cv + (x.imAll == null ? x.im : x.imAll) + x.bm);   /* PLUMBER 15: PLUMBER 13's count (every address unpacked, drawn or not) */
          PK.cv = Math.max(PK.cv, x.cv); PK.all = Math.max(PK.all, x.cv + x.im + x.bm); PK.each = Math.max(PK.each || 0, x.cv + (x.imEach == null ? x.im : x.imEach) + x.bm);
          PK.pg = PK.pg || {}; Object.keys(x.bmPage || {}).forEach(k => { if (!PK.pg[k] || x.bmPage[k][0] > PK.pg[k][0]) PK.pg[k] = x.bmPage[k]; });
          /* PLUMBER 15: the map's sheets alive WHILE the fight's are (the way in's overlap, rule 512(c)): the most of the map's bitmaps in
             any one reading where the fight's page holds 20 MB of its own */
          const bp = x.bmPage || {}, mapBm = (bp['BOHEMIA_CITY_WORLD.html'] || [0])[0], fightBm = (bp['BOHEMIA_FIGHT.html'] || [0])[0];
          if (fightBm >= 20) PK.ovl = Math.max(PK.ovl || 0, mapBm); } } catch (e) {} } await sleep(400); } })();
  const done = async (kind, k, extra) => { hold = true; const c = await census(); await slow(throttle); c.pk = PK; PK = { cv: 0, all: 0 }; hold = false; c.crashed = crashed; c.loads = loads; c.kind = kind; c.k = k; Object.assign(c, extra || {}); rows.push(c);
    if (opts.log !== false) console.log('  ' + label + ' ' + kind + ' ' + k + ' (' + T() + '): the iPhone\'s count at its most ' + Math.round(c.pk.all) + ' MB (' + Math.round(c.pk.cv) + ' of canvas' + (c.pk.at ? '; at the most ' + c.pk.at.cv + ' canvas, ' + c.pk.at.bm + ' bitmaps, ' + c.pk.at.im + ' pictures drawn (' + (c.pk.at.imLoaded || 0) + ' more loaded, never drawn) in ' + c.pk.at.imAddr + ' addresses of ' + c.pk.at.imN + ' elements' : '') + '; PLUMBER 13\'s count (every picture unpacked): ' + Math.round(c.pk.all13 || 0) + '; every element its own copy, the old count: ' + Math.round(c.pk.each || 0) + '); left behind ' + (c.after ? c.after.all + ' MB (' + c.after.cv + ' of canvas)' : '?') + ', canvases ' + c.n + ' (' + c.mp + ' Mpx; the dive\'s ' + c.dive + '), documents ' + c.docs + ', pages ' + c.pages + ', JS heap ' + c.heap + ' MB; renderer ' + c.proc.ren + ' MB, gpu ' + c.proc.gpu + ' MB' + (extra && extra.town ? '; ' + extra.town : '')); };
  try {
    await sleep(3000); await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await sleep(3000);
    /* --night (PLUMBER 13): the map's clock set to half past ten at night, so every town opens dark and every fight is a night fight */
    if (opts.night) await fr.evaluate(() => { try { T.min = 22 * 60 + 30; } catch (e) {} });
    const towns = await fr.evaluate(() => { const bs = ctBases(); return Object.keys(bs).map(n => ({ name: n, x: bs[n].x | 0, y: bs[n].y | 0, d: Math.abs((bs[n].x | 0) - city.x) + Math.abs((bs[n].y | 0) - city.y) })).sort((a, b) => a.d - b.d).slice(0, 4); });
    let nf = 0, nt = 0;
    for (const st of steps) {
      /* 'night' (PLUMBER 13): not a step, the map's clock set to half past ten at night from here on (a dark town, a night fight) */
      if (st === 'night') { await fr.evaluate(() => { try { T.min = 22 * 60 + 30; } catch (e) {} }); continue; }
      if (st === 'fight') {
        nf++;
        await fr.evaluate(() => { try { HUNT = null; } catch (_e) {} try { contactClear(); } catch (_e) {} }); await sleep(500);
        await fr.evaluate(() => { const pm = partyMath('job', { skulls: 1 }), roster = []; for (let i = 0; i < pm.count; i++) roster.push({ arch: 'human' });
          cityHandOver({ type: 'BOHEMIA_CITY_ENCOUNTER', label: 'A road crew', faction: null, draft: true, roster, party: pm, street: true, why: 'party:memflat', at: { gx: city.x + 2, gy: city.y + 1 }, __deal: 424242 }); });
        const f = await waitFor(fightFrame, 120000); if (!f) { rows.push({ err: 'fight ' + nf + ' never came', kind: 'fight', k: nf }); break; }
        await waitFor(() => M(() => !window.NFC || NFC.state === 'off'), 15000); await sleep(800);
        /* the way IN is on the slowed phone (rule 484(a): 'going from the map into a fight never crashes'); the win, the loot and the
           way home run unslowed. The slowed CPU goes back on before the next step */
        await slow(1);
        await f.evaluate(() => { FIGHT.S.units.forEach(u => { if (u.side === 'them') u.dead = true; }); FIGHT.S.over = true; FIGHT.S.result = 'won'; try { showOver('won'); } catch (e) {} });
        await waitFor(() => M(() => !!(window.SPOILS && SPOILS.frame) || !document.getElementById('fightFrame')), 60000); await sleep(800);
        await M(() => { try { if (window.SPOILS && SPOILS.frame && typeof spoilsLeave === 'function') spoilsLeave(); else if (typeof nfHome === 'function') nfHome(); } catch (e) {} });
        const home = await waitFor(() => M(() => !document.getElementById('fightFrame') && !document.body.classList.contains('nf-on') && (!window.BohemiaMotion || BohemiaMotion.dive.state() === 'off')), 90000); await sleep(800);
        if (!home) { rows.push({ err: 'fight ' + nf + ': the way home never landed', kind: 'fight', k: nf }); break; }
        if (opts.onStep) { try { await opts.onStep('fight', nf, M, d); } catch (e) {} }   /* a probe's look before the count (PLUMBER 13) */
        await done('fight', nf);
      } else if (st === 'town' || st === 'hall') {
        nt++;
        const t = towns[(nt - 1) % Math.max(1, towns.length)];
        if (!t) { rows.push({ err: 'no town to visit', kind: 'town', k: nt }); break; }
        await fr.evaluate((t) => { try { loopOpenTown({ name: t.name, x: t.x, y: t.y, tier: mapTierOf(t.name) }); } catch (e) {} }, t);
        const up = await waitFor(townOpen, 30000);
        if (!up) { rows.push({ err: 'town ' + nt + ' (' + t.name + ') never opened', kind: 'town', k: nt }); break; }
        await sleep(3500);
        /* 'hall' (PLUMBER 15): the hall tapped where he taps it (BohemiaSettlement.where, a real click on the glass), its men drawn,
           the sheet closed, then LEAVE: the town as he uses it (the hall's stills were the session's most, ask row 866) */
        let hall = null;
        if (st === 'hall') { hall = { opened: false };
          const sf = await waitFor(async () => { for (const c of fr.childFrames()) { if (/SETTLEMENT/.test(c.url()) && await c.evaluate(() => typeof BohemiaSettlement !== 'undefined' && !!BohemiaSettlement.where && !!BohemiaSettlement.where('hall')).catch(() => false)) return c; } return null; }, 15000);
          if (sf) { try {
            /* a real tap where the hall stands, again if the sheet did not open (the town still laying itself out), at most three */
            for (let k = 0; k < 3 && !hall.opened; k++) { const fb = await (await sf.frameElement()).boundingBox(), q = await sf.evaluate(() => BohemiaSettlement.where('hall'));
              await p.mouse.click(fb.x + q.x, fb.y + q.y);
              hall.opened = !!(await waitFor(() => sf.evaluate(() => { const e = document.getElementById('sheet'); return !!(e && e.classList.contains('on') && document.querySelector('#sbody .hire')); }), 8000)); hall.taps = k + 1; }
            await sleep(4000);
            hall.figs = await sf.evaluate(() => [...document.querySelectorAll('canvas.hfig')].map(c => c.dataset.drawn ? (c.dataset.idle || 'drawn') : 'undrawn'));
            /* the whole fight sheets the town screen has loaded over the session (PLUMBER 14 B's reader, slices/bohemia_sheets.js: a
               sheet whose atlas is fresh is never loaded whole) and the atlases it read */
            hall.sheets = await sf.evaluate(() => window.BohemiaSheets ? Object.assign({}, BohemiaSheets.stats) : null); hall.wholes = hall.sheets ? hall.sheets.whole : null;
            await sf.evaluate(() => { const c = document.getElementById('close'); if (c) c.click(); }); await sleep(1500); } catch (e) { hall.err = String(e && e.message || e).slice(0, 120); } } }
        await fr.evaluate(() => { try { loopClose(); } catch (e) {} });
        const out = await waitFor(async () => !(await townOpen()), 30000); await sleep(1500);
        if (!out) { rows.push({ err: 'town ' + nt + ' (' + t.name + ') never closed', kind: 'town', k: nt }); break; }
        if (opts.onStep) { try { await opts.onStep('town', nt, M, d); } catch (e) {} }
        await done(st === 'hall' ? 'hall' : 'town', nt, { town: t.name + (hall ? (hall.opened ? ', the hall open: ' + (hall.figs || []).length + ' men drawn' : ', the hall did not open' + (hall.err ? ' (' + hall.err + ')' : '')) : ''), hall });
      }
    }
  } finally { run = false; try { await sampler; } catch (e) {} try { await d.close(); } catch (e) {} }
  return rows;
}

/* a plan string into steps: 'ffT' x rounds */
const planSteps = (plan, rounds) => { const one = String(plan || 'ffT').split('').map(c => c === 'T' || c === 't' ? 'town' : c === 'H' || c === 'h' ? 'hall' : c === 'N' || c === 'n' ? 'night' : 'fight'); let s = []; for (let i = 0; i < (rounds || 1); i++) s = s.concat(one); return s; };

module.exports = { walk, planSteps, REG, DIVE_PICS };

if (require.main === module) {
  const a = process.argv.slice(2), arg = (k) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : null; };
  walk({ steps: planSteps(arg('--plan') || 'ffT', +(arg('--rounds') || 5)), throttle: +(arg('--throttle') || 1), alpha: a.includes('--alpha'), side: a.includes('--sideways'), collect: !a.includes('--no-collect'), night: a.includes('--night'), whoAt: +(arg('--who-at') || 740), world: arg('--world'), fog: a.includes('--bench') ? false : undefined, label: a.includes('--alpha') ? 'alpha' : 'demo' }).then(R => {
    const j = arg('--json'); if (j) fs.writeFileSync(j, JSON.stringify({ rows: R, crashed: R.crash(), loads: R.loads(), errs: R.errs }, null, 1));
    console.log('crashed ' + R.crash() + ', page loads ' + R.loads() + (R.errs.length ? ', page errors: ' + R.errs.slice(0, 3).join(' | ') : '') + (R.filter(r => r.err).length ? ', ' + R.filter(r => r.err).map(r => r.err).join('; ') : ''));
    process.exit(0);
  }).catch(e => { console.error(e); process.exit(1); });
}
