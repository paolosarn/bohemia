#!/usr/bin/env node
/* ============================================================================
   AN INJURY IS A SMALL MARK  (UI THIRTEEN, 12/7/26; VAMILY rule 582(c); rules 569, 542, 556, 495)

   PAOLO 12/7, his screenshot of TOBIAS PIKE's crew screen: 'Why is this hurt shit so fucking large, why does it take any UI, wtf,
   no one gives a fuck.' MEASURED BEFORE (the demo as published, 390 x 844): the HURT, STILL FIGHTING card 366 x 248 px, 29% of the
   glass (records/BOHEMIA_UI_THIRTEEN_AN_INJURY_IS_A_SMALL_MARK_12_7_26.md).

   THE REAL SURFACE: the demo on the published tree (tools/bohemia_eyes_stranger_kit.js), a new game to the first town, the second
   man struck down twice through the fight's own end call (engine/bohemia_condition.js afterFight: a wiki mark and its days, a
   second mark), the crew screen from the phone's CREW, at a phone upright (390 x 844), HIS GLASS (390 x 664) and a cheap laptop
   (1366 x 768):
     M1 no injury panel on the glass (no HURT, STILL FIGHTING card, no injury plate) on STATS, nor on INVENTORY
     M2 his wound is one mark on his HITPOINTS row with its days left, each scar one mark, and no mark bigger than his stat icon
     M3 one real tap on the wound's mark says one plain line (its name and its days) in the screen's line, on the glass and not
        under the phone; the tap is the mark's alone (no stat picked); a tap on a scar says it is for life
     M4 no dev text in those lines or on the marks (rule 569: no 'rule', ranges, formulas, clinic sales, 'NEXT ONE', 'FOR GOOD')
     M5 his face on the line: no knockdown beads on it (rule 624(b), 12/12), his name clear, one mark at most
     M6 nothing threw
   PLANTED (upright): the old card put back in his STATS (the injury module's own build, as the card drew it) turns M1 red.
   node gates/an_injury_is_a_small_mark_gate.js [--shots DIR] [--no-laptop] [--no-plant]
   ============================================================================ */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os');
const ROOT = path.join(__dirname, '..');
const K = require(path.join(ROOT, 'tools', 'bohemia_eyes_stranger_kit.js'));
const ARGS = process.argv.slice(2);
const SHOTS = ARGS.includes('--shots') ? ARGS[ARGS.indexOf('--shots') + 1] : null;
const TMP = SHOTS || fs.mkdtempSync(path.join(os.tmpdir(), 'injury_mark_'));
let pass = 0, fail = 0;
const ok = (n, c, w) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null && w !== '' ? '  [' + String(w).slice(0, 500) + ']' : '')); return c; };
const DEV = /\brule\b|\d+\s*(TO|-)\s*\d+\s*(DAYS?)?\s*$|NEXT ONE|FOR GOOD|MAX HP|CLINIC|STILL FIGHTING|SCARS FOR LIFE|cost nothing|formula|draft/i;

const rosterReady = async (k, ms) => k.until(async () => { for (const f of k.page.frames()) if (/ROSTER_SCREEN/.test(f.url()) && await f.evaluate(() => !!window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready).catch(() => false)) {
  const fe = await f.frameElement().catch(() => null); const bb = fe && await fe.boundingBox().catch(() => null); if (bb && bb.width > 50) return f; } return null; }, ms || 30000);
const sheetOf = async (k) => { const s = await k.settle(); if (!s) return null; return s.f.evaluate(() => { const e = document.getElementById('sheet'); return e && e.classList.contains('on') ? e : null; }).then(x => x ? s : null).catch(() => null); };
/* the phone's box in the crew frame's own pixels */
const phoneIn = async (k, rf) => {
  const p = await k.page.evaluate(() => { const e = document.getElementById('bohphone'); if (!e || !e.classList.contains('on') || e.classList.contains('away')) return null; const s = getComputedStyle(e);
    if (s.display === 'none' || s.visibility === 'hidden') return null; const r = e.getBoundingClientRect(); return r.width > 4 ? [r.left, r.top, r.right, r.bottom] : null; }).catch(() => null);
  if (!p) return null; const fe = await rf.frameElement().catch(() => null), bb = fe && await fe.boundingBox().catch(() => null); if (!bb) return null;
  const sc = await rf.evaluate(() => innerWidth).then(w => w / bb.width).catch(() => 1);
  return [(p[0] - bb.x) * sc, (p[1] - bb.y) * sc, (p[2] - bb.x) * sc, (p[3] - bb.y) * sc].map(Math.round);
};
/* what the crew screen shows of his injury, in its own pixels */
const READ = (a) => {
  const R = e => { if (!e) return null; const r = e.getBoundingClientRect(); return r.width < 1 || r.height < 1 ? null : [r.left, r.top, r.right, r.bottom].map(Math.round); };
  const ov = (x, y) => !!x && !!y && x[0] < y[2] - 0.5 && x[2] > y[0] + 0.5 && x[1] < y[3] - 0.5 && x[3] > y[1] + 0.5;
  const vis = e => { const r = R(e); if (!r) return false; for (let n = e; n && n.nodeType === 1; n = n.parentElement) { const s = getComputedStyle(n); if (s.display === 'none' || s.visibility === 'hidden') return false; } return r[2] > 0 && r[3] > 0 && r[0] < innerWidth && r[1] < innerHeight; };
  const S = BohemiaRosterScreen.state, m = S.crew[S.sel];
  const panels = [...document.querySelectorAll('#card .hurtbox, #card .injc, .hurtbox, .injc')].filter(vis).map(e => ({ cls: e.className, box: R(e), text: (e.textContent || '').trim().slice(0, 40) }));
  const words = [...document.querySelectorAll('#card *')].filter(e => vis(e) && /HURT, STILL FIGHTING|SCARS FOR LIFE|HEALED, SCARRED/.test(e.textContent || '') && !e.children.length).map(e => e.textContent.trim().slice(0, 40));
  const hp = document.querySelector('#card [data-stat="hp"], #card [data-raise="hp"]'), icon = hp && hp.querySelector('.bst-ic, span:first-child');
  const marks = [...document.querySelectorAll('#card .injmark')].filter(vis).map(k => ({ kind: k.dataset.kind, id: k.dataset.id, days: k.dataset.days == null ? null : +k.dataset.days, say: k.dataset.say, text: k.textContent.trim(), box: R(k), onHp: !!(hp && hp.contains(k)) }));
  const ib = R(icon), iconMax = ib ? Math.max(ib[2] - ib[0], ib[3] - ib[1]) : 24;
  /* his face on the line: the beads' box against his name's box */
  const cell = [...document.querySelectorAll('.cell[data-man]')].find(c => S.crew[+c.dataset.man] === m), tag = cell && cell.querySelector('.injtag'), nm = cell && cell.querySelector(':scope > b');
  const said = document.getElementById('said');
  return { view: S.view, man: m && m.name, panels, words, marks, iconMax, raise: S.raise ? S.raise.keys.slice() : null,
    beads: tag ? { box: R(tag), name: R(nm), over: ov(R(tag), R(nm)) } : null,
    tile: cell ? { marks: cell.querySelectorAll(':scope > i').length, name: !!(nm && nm.textContent.trim()) } : null,
    said: said ? { text: (said.textContent || '').trim(), box: R(said), shown: vis(said), under: a && a.ph ? ov(R(said), a.ph) : false, off: !!R(said) && (R(said)[3] > innerHeight + 1 || R(said)[1] < -1) } : null };
};

async function walk(o, errsAll) {
  const tag = o.tag; console.log('\n' + tag);
  const k = await K.open({ out: path.join(TMP, tag.replace(/[^a-z0-9]+/gi, '_')), page: 'demo', laptop: !!o.laptop, vp: o.vp || null, cpu: 1, world: 'K7QM9X', dpr: 2 });
  try {
    const d = await k.door(); if (!ok(tag + ': the door reaches the first town', d.inGame)) return;
    await k.wait(2500);
    /* SEEDED, said: the fight's own end call strikes the second man down twice (a wiki mark and its days, then a second mark) */
    const man = await k.city().evaluate(() => { const C = window.BohemiaCondition, co = (LOOP.start && LOOP.start.company) || [], m = co[1]; if (!C || !m) return null;
      C.afterFight([{ name: m.name, hp: 1, hpMax: 60, down: true, injury: { id: 'broken_elbow_joint', name: 'Broken Elbow Joint', days: 7 }, laidUpDays: 7 }], { day: 1 });
      C.afterFight([{ name: m.name, hp: 1, hpMax: 60, down: true, injury: { id: 'weakened_heart', name: 'Weakened Heart', days: 6 }, laidUpDays: 6 }], { day: 1 });
      return m.name; }).catch(() => null);
    if (!ok(tag + ': the second man is struck down twice by the fight\'s own end call (' + man + ')', !!man)) return;
    const s1 = await sheetOf(k); if (s1) { await k.tapIn(s1.f, '#close'); await k.wait(1500); }
    let a = null; for (let i = 0; i < 30 && !a; i++) { a = await k.where(k.page.mainFrame(), '#bohphone .app[data-app=crew]'); if (!a) await k.wait(1000); }
    if (!a) a = await k.findText('button,div', '^CREW$');
    await k.tap(a); const rf = await rosterReady(k, 30000);
    if (!ok(tag + ': the phone\'s CREW opens the crew screen', !!rf)) return;
    await k.wait(2000);
    await rf.evaluate((n) => { const S = BohemiaRosterScreen.state, i = S.crew.findIndex(m => BohemiaCondition.canon(m.name, m.main) === BohemiaCondition.canon(n)); if (i >= 0) BohemiaRosterScreen.open({ select: S.crew[i].name, view: 'man' }); }, man);
    await k.wait(1500);
    const ph = await phoneIn(k, rf);
    const r = await rf.evaluate(READ, { ph });
    const shot = await k.shot('STATS ' + tag);
    ok(tag + ' M1 STATS (' + r.view + ', ' + r.man + '): no injury panel on the glass (' + r.panels.length + ' plates, words ' + JSON.stringify(r.words) + ')', r.view === 'man' && r.panels.length === 0 && r.words.length === 0, shot);
    const wound = r.marks.find(x => x.kind === 'wound'), scars = r.marks.filter(x => x.kind === 'scar'), big = r.marks.filter(x => Math.max(x.box[2] - x.box[0], x.box[3] - x.box[1]) > r.iconMax);
    ok(tag + ' M2 his HITPOINTS row: the wound a mark with its days (' + (wound && wound.text) + '), ' + scars.length + ' scars a mark each, every mark on the row and no bigger than his stat icon (' + r.iconMax + ' px; the marks ' + r.marks.map(x => (x.box[2] - x.box[0]) + 'x' + (x.box[3] - x.box[1])).join(', ') + ')',
      !!wound && wound.days > 0 && wound.text === String(wound.days) && scars.length === 2 && r.marks.every(x => x.onHp) && big.length === 0, JSON.stringify(r.marks.map(x => x.kind + ':' + x.id)));
    /* M3: a real tap on the wound's mark, then on a scar */
    const raise0 = r.raise;
    await k.tapIn(rf, '#card .injmark[data-kind="wound"]'); await k.wait(700);
    const t1 = await rf.evaluate(READ, { ph });
    const wantW = wound ? new RegExp('^' + wound.say.split(':')[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ': ' + wound.days + (wound.days === 1 ? ' day' : ' days')) : /^$/;
    const shot2 = await k.shot('TAPPED ' + tag);
    ok(tag + ' M3 one tap on the wound says one plain line ("' + (t1.said && t1.said.text) + '"), on the glass, not under the phone, and picks no stat',
      !!t1.said && wantW.test(t1.said.text) && t1.said.shown && !t1.said.off && !t1.said.under && JSON.stringify(t1.raise) === JSON.stringify(raise0) && t1.said.text.split(/[.!?]\s/).length <= 2, shot2);
    const sc = await k.where(rf, '#card .injmark[data-kind="scar"]'); if (sc) { await k.tap(sc); await k.wait(600); }
    const t2 = await rf.evaluate(READ, { ph });
    ok(tag + ' M3 a tap on a scar says it is his for life ("' + (t2.said && t2.said.text) + '")', !!t2.said && /: a scar for life\.$/.test(t2.said.text));
    const lines = r.marks.map(x => x.say).concat([t1.said && t1.said.text, t2.said && t2.said.text]).filter(Boolean);
    ok(tag + ' M4 no dev text on the marks or in their lines (' + lines.length + ' lines)', lines.every(l => !DEV.test(l)) && r.marks.every(x => !DEV.test(x.text)), lines.filter(l => DEV.test(l)).join(' | '));
    /* RE-AIMED 12/12 BY ROSTER TWO (VAMILY rule 624(b), Paolo 12/12: 'ugly and cluttered'): the beads left his tile; it carries his face,
       his name and at most one mark (his wound's days); the knockdowns are his HITPOINTS bar's mark (M1 to M4) */
    ok(tag + ' M5 his face on the line: no beads on it, his name clear, at most one mark', r.tile && !r.beads && r.tile.marks <= 1 && r.tile.name, JSON.stringify(r.tile));
    /* INVENTORY: no panel there either */
    await rf.evaluate(() => { const b = [...document.querySelectorAll('[data-view]')].find(x => x.dataset.view === 'bag' && x.tagName === 'BUTTON'); if (b) b.click(); }); await k.wait(1200);
    const inv = await rf.evaluate(READ, { ph });
    ok(tag + ' M1 INVENTORY (' + inv.view + '): no injury panel there either', inv.view === 'bag' && inv.panels.length === 0 && inv.words.length === 0, JSON.stringify(inv.panels));
    if (o.plant) {
      await rf.evaluate(() => { BohemiaRosterScreen.open({ view: 'man' }); });
      await k.wait(1000);
      await rf.evaluate(() => { const S = BohemiaRosterScreen.state, m = S.crew[S.sel], inj = BohemiaCondition.injuryOf(m.name, m.main); const hb = document.createElement('div'); hb.className = 'hurtbox';
        const h = document.createElement('b'); h.textContent = 'HURT, STILL FIGHTING'; hb.appendChild(h); hb.appendChild(BohemiaInjuryCard.build(document, inj, { clinic: true })); document.getElementById('card').appendChild(hb); });
      const pl = await rf.evaluate(READ, { ph });
      ok(tag + ' PLANTED: the old card put back, M1 goes red (' + pl.panels.length + ' plates)', pl.panels.length > 0);
    }
  } catch (e) { ok(tag + ': the walk ran', false, String(e && e.stack || e).slice(0, 400)); }
  const fin = await k.finish(); errsAll.push(...fin.errs.map(e => tag + ': ' + (e.e || e)));
}

(async () => {
  const errs = [];
  await walk({ tag: 'a phone upright (390 x 844)', plant: !ARGS.includes('--no-plant') }, errs);
  await walk({ tag: 'his glass (390 x 664)', vp: { width: 390, height: 664 } }, errs);
  if (!ARGS.includes('--no-laptop')) await walk({ tag: 'a cheap laptop (1366 x 768)', laptop: true }, errs);
  ok('M6 nothing threw', errs.length === 0, errs.slice(0, 3).join(' | '));
  console.log('\nAN INJURY IS A SMALL MARK: ' + pass + ' ok, ' + fail + ' failed  (pictures: ' + TMP + ')');
  process.exit(fail ? 1 : 0);
})();
