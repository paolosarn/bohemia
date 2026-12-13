#!/usr/bin/env node
/* ============================================================================
   ALL THE UI IS A TAPE (UI FIFTEEN, 12/8/26; VAMILY rule 597 with (f), ask rows 1037 and 1041)
   Paolo 12/7: 'make it look like it's some VHS recording bullshit, bro. Honestly I'm tired of it looking uninspiring, like on
   some bullshit cowboy shit'. 12/8: 'I don't just want the top bar VHS style, I want ALL the UI VHS style, so do your research,
   don't disappoint me.' Research: records/BOHEMIA_UI_FIFTEEN_ALL_THE_UI_IS_A_VHS_TAPE_12_8_26.md. THE STANDARD's tape section
   (slices/bohemia_ui_standard.css), worn by every screen through the kit (slices/bohemia_ui_materials.js, kit() and KIT_RULES).

   ON DISK (under a second):
     T1 THE STANDARD carries the tape: the letter (--u-osd and its edge and ghost), the lines, the surfaces (board, key, go, dim,
        plate, pocket, tray, glass, the warning plate), the pieces (the REC and PAUSE marks, the grade, the tear, the tracking
        line, the wobble, the warning) and the three takes (the camcorder, data-tape vcr, data-tape dub)
     T2 THE KIT IS THE TAPE: kit() draws every piece KIT_RULES names from a --u-tape- token, and no kit rule lays a rendered
        nine-slice picture (slices/ui_kit/<piece>/) any more
     T3 THE WORLD IS NEVER TAPED (DIRECTION's bible rule 8, DIEGETIC OR DEAD): no rule in the standard lays the tape on html,
        body, a canvas or the whole glass (position:fixed with the lines)
     T4 THE MOVING PARTS ARE RARE AND STOP: every tape animation is in the reduce-motion block; the roll asks the still switch
        (MOTION: LESS, the shell's #bohmotion, the phone's reduce-motion) before every pass, and waits 9 s or more between passes
   ON THE REAL GLASS (the demo through the door, real touches; a phone upright 390 x 844, on its side 844 x 390, a laptop 1366 x 768):
     R1 THE BAR IS THE TAPE: its board and pane wear the tape's lines, every count is the camera's white with its colour ghost,
        the props are graded, the clock carries the deck's mark (REC or PAUSE), drawn
     R2 EVERY WORD WHOLE: every word on the bar inside its box and the glass, no two of the bar's counts overlap
     R3 THE TOWN IS THE TAPE: the stall's and the smith's sheet, keys, rows and pockets wear the tape; nothing on a sheet wears a
        rendered kit picture
     R4 EVERY WORD READS: the words on the bar, the sheet's keys and rows read 4.5 to 1, plain and in the sun (rule 73)
     R5 NOTHING CHANGES A BOX: the bar's counts and the sheet's keys are the same size and place with the tape on and off
     R6 THE CREW SCREEN AND THE SETTINGS ARE THE TAPE: the perk tree a printed plate, the settings card a board, its keys
     R7 THE STILL SWITCH: with MOTION: LESS no tracking line rolls for 20 s and a tear lasts no time; with it FULL one rolls
     R8 SIXTY: the map's frame rate while a tracking line rolls (phone upright only: the box's own number, CPU unthrottled)
   PLANTED (on the phone): a rendered picture back on the sheet is caught by R3; the tape laid on the body is caught by T3's reader
   on the glass; a count with no ghost is caught by R1.
   node gates/all_the_ui_is_a_tape_gate.js [--static] [--profile phone|side|laptop]
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (m, c, more) => { if (c) { pass++; console.log('  ok   ' + m + (more ? '  [' + more + ']' : '')); } else { fail++; console.log('  FAIL ' + m + (more ? '  [' + more + ']' : '')); } };
const done = () => { console.log('\nALL THE UI IS A TAPE: ' + pass + ' ok, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

/* ------------------------------------------------------------------ ON DISK */
const STD = read('slices/bohemia_ui_standard.css'), MAT = read('slices/bohemia_ui_materials.js');
const tokens = ['--u-osd', '--u-osd-2', '--u-osd-ink', '--u-osd-red', '--u-osd-edge', '--u-osd-ghost', '--u-osd-shadow', '--u-scan', '--u-band', '--u-corners', '--u-fringe', '--u-grade',
  '--u-tape-board', '--u-tape-key', '--u-tape-go', '--u-tape-dim', '--u-tape-plate', '--u-tape-pocket', '--u-tape-pocket-full', '--u-tape-tray', '--u-tape-glass', '--u-tape-warnplate'];
const pieces = ['.u-osd', '.u-mark-rec', '.u-mark-pause', '.u-grade', '.u-tear', '.u-track', '.u-wob', '.u-warn'];
const miss = tokens.filter(t => !STD.includes(t + ':')).concat(pieces.filter(p => !STD.includes(p)));
ok('T1 THE STANDARD carries the tape: ' + tokens.length + ' tokens, ' + pieces.length + ' pieces, the three takes', !miss.length && /:root\[data-tape="vcr"\]/.test(STD) && /:root\[data-tape="dub"\]/.test(STD), miss.join(' '));
/* T2: the pieces KIT_RULES names, each in TAPE_OF; no rule lays slices/ui_kit/<piece>/<part>.png */
const rulesSrc = (MAT.match(/var KIT_RULES = \[([\s\S]*?)\n  \];/) || [])[1] || '';
const named = [...new Set((rulesSrc.match(/\[\s*'([a-z_]+)'\s*,/g) || []).map(s => s.match(/'([a-z_]+)'/)[1]))];
const tapeOf = (MAT.match(/var TAPE_OF = \{([\s\S]*?)\};/) || [])[1] || '';
const notTaped = named.filter(n => !new RegExp('\\b' + n + ':\\s*\\[\'[a-z-]+\'').test(tapeOf));
const kitFn = (MAT.match(/function kit\(name\) \{([\s\S]*?)\n  \}/) || [])[1] || '';
ok('T2 THE KIT IS THE TAPE: every piece the kit lays (' + named.length + ') draws from a --u-tape- token, and no nine-slice picture is laid',
  named.length >= 10 && !notTaped.length && /var\(--u-tape-/.test(kitFn) && !/ui_kit\/'\s*\+|\+ name \+ '\/'|tl\.png/.test(kitFn) && !/KIT_BASE \+ name/.test(MAT), notTaped.join(' ') || named.join(' '));
/* T3: the tape on the world: a rule whose selector is html, body, :root, *, canvas or a fixed sheet over the glass, laying --u-scan */
const onWorld = (css) => { const w = []; css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/([^{}]+)\{([^{}]*)\}/g, (m, sel, body) => { sel = sel.trim();
  if (body.split(';').some(d => !/^\s*--/.test(d) && /var\(--u-(scan|band|corners|tape-)/.test(d)) && (/(^|,)\s*(html|body|:root|\*|canvas)\s*(,|$)/.test(sel) || /position\s*:\s*fixed/.test(body))) w.push(sel); return m; }); return w; };
const world = onWorld(STD);
ok('T3 THE WORLD IS NEVER TAPED: no rule lays the tape on html, body, a canvas or a sheet fixed over the glass', !world.length, world.join(' | '));
ok('PLANTED: the tape laid on the body is caught by T3', onWorld(STD + '\nbody{background:var(--u-scan),#000}').length === 1);
/* T4: the moving parts */
const rm = (STD.match(/@media \(prefers-reduced-motion:reduce\)\{([^\n]*)\n/) || [])[1] || '';
const anims = [...new Set((STD.match(/animation:u-tape-[a-z]+/g) || []).map(a => a.slice(10)))];
const roll = (MAT.match(/function tapeRoll\(root\) \{([\s\S]*?)\n  \}/) || [])[1] || '';
const gap = +((roll.match(/setTimeout\(go, (\d+)/) || [])[1] || 0);
ok('T4 THE MOVING PARTS ARE RARE AND STOP: ' + anims.join(', ') + ' stop under reduce-motion; the roll asks the still switch every pass and waits ' + (gap / 1000) + ' s or more',
  anims.length >= 3 && /\.u-tear/.test(rm) && /\.u-wob/.test(rm) && /\.u-track/.test(rm) && /tapeStill\(\)/.test(roll) && gap >= 9000 && /BOHEMIA_SETTINGS/.test(MAT) && /bohmotion/.test(MAT));
if (process.argv.includes('--static')) done();

/* ------------------------------------------------------------------ ON THE REAL GLASS */
const K = require(path.join(ROOT, 'tools/bohemia_eyes_stranger_kit.js'));
const OSD = 'rgb(244, 243, 236)';
/* a word's ground read off a screenshot (the method of THE UI BELONGS TO THE WORLD, retired 12/8 into this gate): just beside the
   word inside its own box, the 20th percentile for light ink, the 80th for dark; plain and in the sun (a quarter of white over both) */
const READ = async ({ png, words }) => {
  const im = new Image(); im.src = 'data:image/png;base64,' + png; await im.decode();
  const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0);
  const sc = im.width / innerWidth, LUM = (r, gg, b) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(gg) + 0.0722 * f(b); };
  const CR = (x, y) => (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05), SUN = q => q.map(v => v + (255 - v) * 0.25);
  /* RE-AIMED 12/12 (UI SIXTEEN, rule 607: the words stand on a see-through ghost with their own edge and halo): beside EACH LINE's end,
     where the eye reads it, never beside the whole paragraph's box (whose right edge stands past every shorter line, on the bare picture) */
  return words.map(w => { const S = [];
    (w.lines && w.lines.length ? w.lines : [w.box]).forEach(([x, y, ww, hh]) => { const d = g.getImageData(Math.round((x + ww + 2) * sc), Math.round((y + 2) * sc), Math.max(1, Math.round(3 * sc)), Math.max(1, Math.round((hh - 4) * sc))).data;
      for (let i = 0; i < d.length; i += 4) S.push([d[i], d[i + 1], d[i + 2]]); });
    S.sort((p, q) => LUM(...p) - LUM(...q));
    const t = w.col.match(/\d+/g).slice(0, 3).map(Number), tl = LUM(...t), bg = S[Math.floor(S.length * (tl > 0.3 ? 0.8 : 0.2))] || [0, 0, 0];
    return { k: w.k, plain: +CR(tl, LUM(...bg)).toFixed(2), sun: +CR(LUM(...SUN(t)), LUM(...SUN(bg))).toFixed(2) }; });
};
/* the longest word in each element, its box in page coordinates and its ink */
const WORDS = (sels) => sels.map(s => { const e = [...document.querySelectorAll(s)].find(x => { const r = x.getBoundingClientRect(); return r.width > 4 && r.height > 4 && !x.disabled; }); if (!e) return null;
  const tw = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let n, best = null;
  while ((n = tw.nextNode())) if (n.textContent.trim().length > 1 && (!best || n.textContent.trim().length > best.textContent.trim().length)) best = n;
  if (!best) return null; const r = document.createRange(); r.selectNodeContents(best); const b = r.getBoundingClientRect(), eb = e.getBoundingClientRect();
  const fe = window.frameElement ? window.frameElement.getBoundingClientRect() : { x: 0, y: 0 }, right = b.right + 5 < eb.right - 6;
  /* RE-AIMED 12/12 (UI SIXTEEN, rule 607): a row turned like a negative (filter invert + hue-rotate 180, the paper made a slip on the
     ghost) draws its ink turned too: the ink read here is the ink on the glass */
  let col = getComputedStyle(best.parentElement).color;
  for (let a = best.parentElement; a && a.nodeType === 1; a = a.parentElement) { if (/invert\(1\)/.test(getComputedStyle(a).filter)) { const c = col.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number).map(v => 255 - v);
      const M = [[-0.574, 1.43, 0.144], [0.426, 0.43, 0.144], [0.426, 1.43, -0.856]];
      col = 'rgb(' + M.map(r => Math.max(0, Math.min(255, Math.round(r[0] * c[0] + r[1] * c[1] + r[2] * c[2])))).join(', ') + ')'; } }
  const lines = [...r.getClientRects()].filter(q => q.width > 2 && q.height > 2 && q.right + 5 < eb.right - 6).map(q => [q.x + fe.x, q.y + fe.y, q.width, q.height]);
  return { k: s, col, box: [(right ? b.x : b.x - b.width - 8) + fe.x, b.y + fe.y, b.width, b.height], lines };
}).filter(Boolean);
/* what the bar wears, read in the frame that holds it */
const BAR = () => { const root = document.getElementById('bmtb'); if (!root) return null; const host = root.parentElement, g = root.querySelector('[data-tb=g]');
  const vis = e => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1 && getComputedStyle(e).visibility !== 'hidden'; };
  const nums = [...root.querySelectorAll('[data-tb=g] .s > b, [data-tb=g] .s .ct > b')].filter(vis);
  const imgs = [...root.querySelectorAll('[data-tb=g] .s img')].filter(vis);
  const ci = root.querySelector('.s.clk .ct > i'), mk = ci ? getComputedStyle(ci, '::before') : null;
  const leaves = [...root.querySelectorAll('[data-tb=g] *')].filter(e => e.childElementCount === 0 && e.textContent.trim() && vis(e));
  const gr = g.getBoundingClientRect(), W = innerWidth;
  const outside = leaves.filter(e => { const r = e.getBoundingClientRect(); return r.left < gr.left - 0.5 || r.right > gr.right + 0.5 || r.right > W + 0.5 || e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflow !== 'visible'; }).map(e => e.textContent.trim());
  const S = [...root.querySelectorAll('[data-tb=g] > .s')].filter(vis).map(e => ({ f: e.dataset.f, r: e.getBoundingClientRect() }));
  const over = []; for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) { const a = S[i].r, b = S[j].r; if (a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5) over.push(S[i].f + '/' + S[j].f); }
  return { hostBg: getComputedStyle(host).backgroundImage, paneBg: getComputedStyle(g).backgroundImage,
    nums: nums.map(b => ({ t: b.textContent.trim(), col: getComputedStyle(b).color, ts: getComputedStyle(b).textShadow, low: b.classList.contains('low') })),
    imgs: imgs.map(i => getComputedStyle(i).filter), mark: ci ? { cls: ci.className, w: parseFloat(mk.width) || 0, bg: mk.backgroundColor + ' ' + mk.backgroundImage } : null, outside, over,
    boxes: S.map(s => [s.f, Math.round(s.r.left), Math.round(s.r.top), Math.round(s.r.width), Math.round(s.r.height)]) };
};
const TAPED = (bg) => /repeating-linear-gradient/.test(bg || '') && !/ui_kit\//.test(bg || '');
const SHEET = () => { const sh = document.getElementById('sheet'); if (!sh) return null; const vis = e => { const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2; };
  const keys = [...sh.querySelectorAll('.act')].filter(vis), slots = [...sh.querySelectorAll('.slot, .bib')].filter(vis);
  const kitPics = [...sh.querySelectorAll('*')].filter(e => vis(e) && /ui_kit\/(tin|tin_dark|tin_amber|board|board_plain|receipt|glass|well|well_full|tray)\//.test(getComputedStyle(e).backgroundImage)).map(e => e.tagName + '.' + e.className).slice(0, 6);
  return { sheet: getComputedStyle(sh).backgroundImage, keys: keys.map(k => ({ t: k.textContent.trim().slice(0, 20), bg: getComputedStyle(k).backgroundImage })), slots: slots.map(s => getComputedStyle(s).backgroundImage), kitPics,
    boxes: keys.slice(0, 12).map(k => { const r = k.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)]; }) };
};
/* the tape off, and only the tape (the standard's sizes and faces stay): every tape token made invalid, the deck's mark not drawn */
const TAPE_OFF = (on) => { let s = document.getElementById('gate-tape-off');
  if (on) { if (s) s.remove(); return true; }
  if (!s) { s = document.createElement('style'); s.id = 'gate-tape-off'; const cs = getComputedStyle(document.documentElement), names = [];
    for (let i = 0; i < cs.length; i++) if (/^--u-(tape|osd|scan|band|corner|fringe|grade)/.test(cs[i])) names.push(cs[i] + ':initial!important');
    s.textContent = ':root,:root[data-tape]{' + names.join(';') + '}.u-mark-rec::before,.u-mark-pause::before{display:none!important}'; document.head.appendChild(s); }
  return true; };

async function run(prof) {
  const out = path.join('/tmp', 'all_the_ui_is_a_tape_' + prof + '_' + process.pid);
  const k = await K.open({ out, page: 'demo', cpu: 1, world: 'K7QM9X', dpr: 1, laptop: prof === 'laptop', side: prof === 'side' });
  const { page, wait, until, city, settle, tap, where, findText } = k;
  const tag = prof === 'phone' ? 'PHONE UPRIGHT' : prof === 'side' ? 'ON ITS SIDE' : 'LAPTOP';
  try {
    const d = await k.door(); if (!d.inGame) throw new Error('the door never reached the first town');
    await wait(5000);
    const C = city();
    /* R1, R2: the bar */
    let B = await C.evaluate(BAR);
    ok(tag + ' R1 THE BAR IS THE TAPE: the board and the pane wear the lines; every count the camera\'s white with its ghost; the props graded; the clock carries the deck\'s mark',
      !!B && TAPED(B.hostBg) && (TAPED(B.paneBg) || B.paneBg === 'none') && B.nums.length >= 5 && B.nums.every(n => n.low || (n.col === OSD && /255, 46, 72/.test(n.ts))) && B.imgs.length >= 4 && B.imgs.every(f => /saturate/.test(f) && /drop-shadow/.test(f)) && !!B.mark && /u-mark-(rec|pause)/.test(B.mark.cls) && B.mark.w > 2,
      B ? B.nums.map(n => n.t + ' ' + (n.col === OSD ? 'osd' : n.col)).join(', ') + ' | mark ' + (B.mark && B.mark.cls) + ' ' + (B.mark && B.mark.w) : 'no bar');
    ok(tag + ' R2 EVERY WORD WHOLE: every word on the bar inside its pane and the glass, no two counts overlap', !!B && !B.outside.length && !B.over.length, B ? (B.outside.concat(B.over).join(', ') || B.boxes.length + ' counts') : 'no bar');
    /* R5 (the bar): the same boxes with the tape off */
    await C.evaluate(TAPE_OFF, false); await wait(400); const Boff = await C.evaluate(BAR); await C.evaluate(TAPE_OFF, true); await wait(400);
    const grewBar = B && Boff ? B.boxes.filter((b, i) => !Boff.boxes[i] || b.slice(1).some((v, j) => Math.abs(v - Boff.boxes[i][j + 1]) > 1)) : ['no bar'];
    /* PLANTED R1: a count with no ghost */
    if (prof === 'phone') { const pl = await C.evaluate(() => { const s = document.createElement('style'); s.id = 'gate-plant'; s.textContent = '#bmtb [data-tb=g] .s > b{text-shadow:none!important}'; document.head.appendChild(s); return true; });
      const Bp = await C.evaluate(BAR); await C.evaluate(() => document.getElementById('gate-plant').remove());
      ok('PLANTED: a count with no colour ghost is caught by R1', pl && Bp && !Bp.nums.every(n => n.low || (n.col === OSD && /255, 46, 72/.test(n.ts)))); }
    /* R3, R4, R5: the stall and the smith */
    const open = async (key) => { const s = await settle(); if (!s) return null; const q = await s.f.evaluate((key) => { try { return BohemiaSettlement.where(key); } catch (e) { return null; } }, key).catch(() => null);
      if (!q) return null; await tap({ x: s.b.x + q.x, y: s.b.y + q.y }); await until(async () => s.f.evaluate(() => { const e = document.getElementById('sheet'); return e && e.classList.contains('on'); }).catch(() => false), 10000); await wait(1500); return s; };
    const close = async () => { const s = await settle(); if (s) await k.tapIn(s.f, '#close'); await wait(1500); };
    for (const key of ['stall', 'smith']) {
      const s = await open(key); if (!s) { ok(tag + ' R3 the ' + key + ' opened', false); continue; }
      const S = await s.f.evaluate(SHEET);
      ok(tag + ' R3 THE ' + key.toUpperCase() + ' IS THE TAPE: the sheet, its keys and its pockets wear the lines; no rendered kit picture on it',
        !!S && TAPED(S.sheet) && S.keys.length >= 1 && S.keys.every(x => TAPED(x.bg)) && S.slots.every(b => /repeating-linear-gradient/.test(b)) && !S.kitPics.length,
        S ? S.keys.length + ' keys, ' + S.slots.length + ' pockets' + (S.kitPics.length ? ' | kit pictures: ' + S.kitPics.join(' ') : '') : 'no sheet');
      if (prof === 'phone' && key === 'stall') { await s.f.evaluate(() => { const st = document.createElement('style'); st.id = 'gate-plant'; st.textContent = 'html[data-kit]:not(#gp1):not(#gp2):not(#gp3):not(#gp4):not(#gp5):not(#gp6):not(#gp7):not(#gp8) body #sheet .act{background:url(ui_kit/receipt/c.png)!important}'; document.head.appendChild(st); });
        const Sp = await s.f.evaluate(SHEET); await s.f.evaluate(() => document.getElementById('gate-plant').remove());
        ok('PLANTED: a rendered kit picture back on the sheet is caught by R3', !(Sp.keys.every(x => TAPED(x.bg)) && !Sp.kitPics.length)); }
      const ws = (await C.evaluate(WORDS, ['#bmtb [data-tb=g] .s.bats > b', '#bmtb .s.clk .ct > b'])).concat(await s.f.evaluate(WORDS, ['#sheet .act', '#sheet .who, #sheet .nm, #sheet b']));
      const png = (await page.screenshot()).toString('base64'); const cr = await page.evaluate(READ, { png, words: ws });
      ok(tag + ' R4 EVERY WORD READS on the bar and the ' + key + ': 4.5 to 1, plain and in the sun', cr.length >= 3 && cr.every(c => c.plain >= 4.5 && c.sun >= 4.5), cr.map(c => c.k.split(' ').pop() + ' ' + c.plain + '/' + c.sun).join(', '));
      await s.f.evaluate(TAPE_OFF, false); await wait(400); const Soff = await s.f.evaluate(SHEET); await s.f.evaluate(TAPE_OFF, true); await wait(400);
      const grew = S && Soff ? S.boxes.filter((b, i) => !Soff.boxes[i] || b.some((v, j) => Math.abs(v - Soff.boxes[i][j]) > 1)) : ['no sheet'];
      ok(tag + ' R5 NOTHING CHANGES A BOX: the bar\'s counts and the ' + key + '\'s keys, the same size and place with the tape on and off', !grewBar.length && !grew.length, grewBar.concat(grew).map(String).join('; ') || (S.boxes.length + B.boxes.length) + ' boxes');
      await close();
    }
    /* R6: the crew screen and the settings */
    const crew = await where(page.mainFrame(), '#bohphone .app[data-app=crew]');
    if (crew) { await tap(crew); await until(async () => { const f = k.roster(); return f && await f.evaluate(() => !!window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready).catch(() => false); }, 30000); await wait(2000);
      /* his card floats over the world on purpose (the crew screen's own look since UI TEN): what is drawn on it is held, not the card */
      /* RE-AIMED 12/13 BY PERKS ONE (ask row 1117): the tree is no printed plate any more; each of its rows floats on its own strip of the
         tape's ghost (slices/bohemia_perk_tree.js, rule 607: data over a VHS backing, never a box), so the tape is read on a row */
      const rf = k.roster(); const R = rf ? await rf.evaluate(() => { const t = document.querySelector('#ptree .prow') || document.querySelector('.ptree'); return { tree: t ? getComputedStyle(t).backgroundImage : null,
        kit: [...document.querySelectorAll('*')].filter(e => /ui_kit\/(tin|tin_dark|tin_amber|board|board_plain|receipt|glass|well|well_full|tray)\//.test(getComputedStyle(e).backgroundImage)).length }; }) : null;
      ok(tag + ' R6 THE CREW SCREEN IS THE TAPE: the perk tree rows on the tape lines, no rendered kit picture on the screen', !!R && TAPED(R.tree) && R.kit === 0, R ? (R.kit + ' kit pictures') : 'no crew screen');
      const dn = (rf && await where(rf, 'button,.act,div', '^DONE$')) || await findText('button,.act', '^DONE$'); if (dn) { await tap(dn); await wait(2500); } }
    else ok(tag + ' R6 the phone\'s CREW is on the glass', false);
    const gear = await where(page.mainFrame(), '#bohphone .app[data-app=settings]');
    if (gear) { await tap(gear); await until(async () => !!(await findText('.seth,div', '^SETTINGS$')), 8000); await wait(1200);
      const ST = await page.evaluate(() => { const c = document.getElementById('setcard'); return c ? { card: getComputedStyle(c).backgroundImage, keys: [...c.querySelectorAll('.setbtn')].map(b => getComputedStyle(b).backgroundImage) } : null; });
      ok(tag + ' R6 THE SETTINGS ARE THE TAPE: the card a board with the lines, every key a tape key', !!ST && TAPED(ST.card) && ST.keys.length >= 3 && ST.keys.every(TAPED), ST ? ST.keys.length + ' keys' : 'no card');
      /* R7: the still switch, from the card's own MOTION key */
      const still = async (on) => page.evaluate((on) => { try { BOHEMIA_SETTINGS.setMotion(on); return BOHEMIA_SETTINGS.motion() === on; } catch (e) { return false; } }, on);
      const x = await findText('button,.act,div', '^(CLOSE|BACK|RESUME|DONE|X|×|BACK TO THE GAME)$'); if (x) await tap(x); else await tap(gear); await wait(1200);
      if (prof === 'phone') {
        const set = await still(true); await wait(1200); let rolled = 0, tearMs = null;   /* a line already rolling when the switch is thrown finishes its 0.9 s */
        for (let i = 0; i < 100; i++) { const r = await C.evaluate(() => { const t = document.querySelector('#bmtb .u-track'); return t && t.classList.contains('on'); }).catch(() => false); if (r) rolled++; await wait(200); }
        tearMs = await C.evaluate(() => { const b = document.querySelector('#bmtb [data-tb=g] .s > b'); if (!b) return null; b.classList.add('u-tear'); const d = getComputedStyle(b).animationDuration; b.classList.remove('u-tear'); return d; });
        ok('R7 THE STILL SWITCH: MOTION LESS, no tracking line for 20 s and a tear lasts no time', set && rolled === 0 && /^0\.001s|^0s|^1e-03s/.test(String(tearMs)), 'rolled ' + rolled + ', a tear ' + tearMs);
        await still(false); let rolled2 = 0; for (let i = 0; i < 100 && !rolled2; i++) { const r = await C.evaluate(() => { const t = document.querySelector('#bmtb .u-track'); return t && t.classList.contains('on'); }).catch(() => false); if (r) rolled2++; await wait(200); }
        ok('R7 and with MOTION FULL a tracking line rolls inside 20 s', rolled2 > 0);
      }
    } else ok(tag + ' R6 the phone\'s SETTINGS is on the glass', false);
    /* R8: sixty, on the map, while a line rolls */
    if (prof === 'phone') {
      const lv = await findText('button,div,.act', '^LEAVE$'); if (lv) { await tap(lv); await until(async () => C.evaluate(() => !LOOP.open).catch(() => false), 20000); await wait(4000); }
      /* the same map, a second and a half still and then a second and a half with a line rolling: the line costs nothing measurable */
      const roll = () => C.evaluate(() => { const t = document.querySelector('#bmtb .u-track'), g = document.querySelector('#bmtb [data-tb=g]'); if (t) { t.classList.add('on'); g && g.classList.add('u-wob'); setTimeout(() => { t.classList.remove('on'); g && g.classList.remove('u-wob'); }, 950); } });
      const t0 = await k.meter(); await wait(1500); const a0 = await k.span(t0);
      const t1 = await k.meter(); await roll(); await wait(1500); const m = await k.span(t1);
      ok('R8 SIXTY: the map holds ' + m.fps + ' fps with a tracking line rolling (' + a0.fps + ' without; worst frame ' + m.worst + ' ms)', (m.fps >= 50 || m.fps >= a0.fps - 3) && m.worst < Math.max(120, 1.5 * a0.worst), JSON.stringify({ roll: m, still: a0 }));
    }
    const errs = k.errs;
    ok(tag + ' nothing thrown', errs.length === 0, errs.slice(0, 2).map(e => e.e).join(' | '));
  } catch (e) { ok(tag + ' the walk ran', false, String(e && e.message || e).slice(0, 200)); }
  await k.finish();
}

(async () => {
  const pi = process.argv.indexOf('--profile'), only = pi > 0 ? process.argv[pi + 1] : null;
  for (const p of ['phone', 'side', 'laptop']) if (!only || only === p) await run(p);
  done();
})();
