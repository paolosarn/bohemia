#!/usr/bin/env node
/* THE PAY FOLLOWS THE MEN (ECONOMY FIVE 11/28, VAMILY rule 491(b): 'the work scales with his power... at least one that his best men
   must sweat for, paid to match'; rule 493(a)). records/BOHEMIA_ECONOMY_FIVE_THE_PAY_FOLLOWS_THE_MEN_11_28_26.md.
   A killing job's fights are paid for the men it deals his company (the map's party math), never fewer than the skulls' base men; a
   walk's pay never moves; the offer is ONE sum (engine/bohemia_job_pay.js offer), the map's and the town's.
   DATA legs (engine/bohemia_job_pay.js, records/target/bb/job_pay.json size):
     Z1 a crew at or under the skulls' base is paid the base (never less, rule 303); 13 men on a two-skull job are paid the fights x 13/6;
        a one-skull job at the most is held to size.cap
     Z2 a walk (no killing) is never moved, whatever the men
     Z3 THE STRONG PURSE (tools/bohemia_economy_job_pay.js --strong): no raise while the company is at the base (days 1 to 15), a raise
        by day 30 and a bigger one by day 50, and never double the old rule on any day (a raise, not an explosion)
     Z4 the offer is the old sum, part for part (the start's add and multiplier, clout, the standing, the valley's short)
     Z5 ONE SUM (rule 495(b)): the map's loopJobPay returns the engine's offer; the town's payShown asks the map's loopJobPay and
        otherwise the engine's offer; neither page multiplies a pay of its own
     Z6 the size row has its value, its why and its source, and the words are draft:true
   PAGE legs (demo | alpha, phone_portrait | phone_landscape):
     P1 a company of twelve at level seven: the phone's board pays a two-skull killing job for the men the map deals it, more than a
        company of three is paid for the same job; a walk pays the same for both
     P2 the town's board says the same number and 'PAID FOR ALL N OF THEM'; the take carries it and the map's contract is that pay
     P3 no page error
   node gates/the_pay_follows_the_men_gate.js [data | demo | alpha] [phone_portrait | phone_landscape] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const J_BT = () => JSON.parse(require('fs').readFileSync(require('path').join(ROOT, 'records/target/bb/battery_table.json'), 'utf8'));
const JP = require(path.join(ROOT, 'engine/bohemia_job_pay.js'));
const T = require(path.join(ROOT, 'tools/bohemia_economy_job_pay.js'));
const PAY = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/job_pay.json'), 'utf8'));
const MODE = process.argv[2] || 'data', SHAPE = process.argv[3] || 'phone_portrait';
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + x + ']' : '')); };
const done = () => { console.log('\nTHE PAY FOLLOWS THE MEN ' + MODE + (MODE === 'data' ? '' : ' ' + SHAPE) + ': ' + pass + ' ok, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const strip = s => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');

if (MODE === 'data') {
  JP.set(PAY);
  const rows = Object.keys(PAY.pays).map(id => Object.assign({ id }, PAY.pays[id]));
  const two = rows.filter(r => r.violent && r.skulls === 2 && r.kind === 'clear-crew')[0] || rows.filter(r => r.violent && r.skulls === 2)[0];
  const one = rows.filter(r => r.violent && r.skulls === 1)[0], walk = rows.filter(r => !r.violent)[0], Z = PAY.size.value;
  const small = JP.sized(two.pay, two.id, 4, 2), base = JP.sized(two.pay, two.id, 6, 2), big = JP.sized(two.pay, two.id, 13, 2), top = JP.sized(one.pay, one.id, 40, 1);
  const fight2 = two.fights * PAY.per_fight.value * PAY.skull_mult.value['2'];
  ok('Z1 ' + two.id + ' (' + two.pay + '): 4 men ' + small.pay + ', 6 men ' + base.pay + ', 13 men ' + big.pay + ' (x' + big.size + ' on its fights ' + fight2 + '); a one-skull job at 40 men is held to x' + top.size,
    small.pay === two.pay && base.pay === two.pay && big.size === Math.round(13 / 6 * 1000) / 1000 && big.pay === two.pay + Math.round(fight2 * (13 / 6 - 1)) && top.size === Z.cap);
  const w = JP.sized(walk.pay, walk.id, 13, walk.skulls);
  ok('Z2 a walk (' + walk.id + ', ' + walk.pay + ') with 13 men is ' + w.pay + ': it brings no men, its pay never moves', w.pay === walk.pay && w.extra === 0);
  const S = T.strong(true).rows, at = d => S.filter(r => r.day === d)[0];
  ok('Z3 the strong purse: days 1 to 15 x' + [1, 5, 10, 15].map(d => at(d).raise).join('/') + ' (at the base), day 30 x' + at(30).raise + ', day 50 x' + at(50).raise + ' over the base; the old rule x' + S.map(r => r.ratio).join('/'),
    [1, 5, 10, 15].every(d => at(d).raise === 1) && at(30).raise > 1 && at(50).raise > at(30).raise && S.every(r => r.ratio < 2));
  /* ECONOMY SEVEN 12/4: the one sum is held at job_pay.json most (the one table's ceiling for one job); under it, part for part as before */
  const MOST = (PAY.most && PAY.most.value) || Infinity; let held = 0;
  let same = 0, n = 0, x = 11; const rnd = () => (x = (x * 1103515245 + 12345) % 2147483648) / 2147483648;
  for (let i = 0; i < 400; i++) { const b = Math.floor(rnd() * 300), add = Math.floor(rnd() * 20), mult = 1 + Math.floor(rnd() * 5) / 10, ren = 1 + rnd() * 3.5, st = 0.85 + rnd() * 0.3, sh = 1 + rnd() * 0.5;
    const old = Math.min(MOST, Math.max(1, Math.round((b + add) * mult * (ren * st * sh)))); n++; if (JP.offer(b, { add, mult, renown: ren, standing: st, short: sh }) === old) same++; if (old === MOST) held++; }
  ok('Z4 the offer is the old sum, part for part, held at the ceiling ' + MOST + ': ' + same + ' of ' + n + ' the same (' + held + ' at the ceiling)', same === n && MOST === ((J_BT().bands || {}).one_job || {}).max && MOST <= 1000);   /* RE-AIMED 12/13 (ENDGAME ONE, ask row 1128): the ceiling is Battle Brothers' dearest contract, 1,000, the one table's band */
  const cw = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_CITY_WORLD.html'), 'utf8'), ss = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_SETTLEMENT_SCREEN.html'), 'utf8');
  const body = (src, name) => { const i = src.indexOf('function ' + name + '('); if (i < 0) return ''; const j = src.indexOf('\nfunction ', i + 10); return strip(src.slice(i, j < 0 ? i + 4000 : j)); };
  const lj = body(cw, 'loopJobPay'), ps = body(ss, 'payShown');
  ok('Z5 one sum: the map\'s loopJobPay returns BohemiaJobPay.offer (' + /return BohemiaJobPay\.offer\(/.test(lj) + ', no sum of its own ' + !/Math\.round\(/.test(lj) + '); the town\'s payShown asks the map (' + /parent\.loopJobPay/.test(ps) + ') or the engine (' + /BohemiaJobPay\.offer\(/.test(ps) + ', no sum of its own ' + !/Math\.round\(/.test(ps) + ')',
    /return BohemiaJobPay\.offer\(/.test(lj) && !/Math\.round\(/.test(lj) && /parent\.loopJobPay/.test(ps) && /BohemiaJobPay\.offer\(/.test(ps) && !/Math\.round\(/.test(ps));
  ok('Z6 the size row: exp ' + Z.exp + ', cap ' + Z.cap + ', a why (' + (PAY.size.why || '').length + ' chars) and a source; the words draft:true',
    Z.exp > 0 && Z.cap >= 1 && (PAY.size.why || '').length > 200 && /bb_all/.test(PAY.size.source || '') && Z.words && Z.words.draft === true && /\{men\}/.test(Z.words.say));
  done();
}

const Dr = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const TT = MODE + ' ' + SHAPE;
(async () => {
  const d = await Dr.open({ profile: SHAPE, alpha: MODE === 'alpha', fog: false, keepCards: true, engage: true,
    arm: "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = 'newcrew'; localStorage.setItem('bohemia.start', JSON.stringify(s)); localStorage.setItem('bohemia.world.next.v1', 'K7QM9X'); } catch (e) {}" });
  const fr = d.fr, P = d.page, errs = []; P.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && typeof townTap === 'function' && window.BohemiaJobPay && BohemiaJobPay.data() && BohemiaJobPay.data().size && window.BohemiaJobKinds, null, { timeout: 300000 }); await P.waitForTimeout(3000);
    /* the same two jobs, read for a company of three (the start) and for twelve men of level seven (the crew screen's line, the test's own hand) */
    const a = await fr.evaluate(() => {
      const D = BohemiaJobPay.data(), ids = Object.keys(D.pays), kill = ids.filter(id => D.pays[id].violent && D.pays[id].skulls === 2)[0], walk = ids.filter(id => !D.pays[id].violent)[0];
      const of = id => ({ id, skulls: D.pays[id].skulls, title: id }), read = () => { const k = of(kill), w = of(walk); return { men: loopJobMen(k), kill: loopJobPay(D.pays[kill].pay, null, { mult: 1 }, k), walk: loopJobPay(D.pays[walk].pay, null, { mult: 1 }, w), s: (BohemiaJobKinds.strength() || {}).strength }; };
      const keep = localStorage.getItem('bohemia.company.v1'), small = read();
      localStorage.setItem('bohemia.company.v1', JSON.stringify(Array.from({ length: 12 }, (_, i) => ({ name: 'Gate Man ' + (i + 1), level: 7 }))));
      const strong = read(), z = BohemiaJobPay.sized(D.pays[kill].pay, kill, strong.men, 2);
      const want = BohemiaJobPay.offer(z.pay, { add: LOOP.start ? LOOP.start.pay | 0 : 0, mult: LOOP.start ? LOOP.start.mult || 1 : 1, renown: window.BohemiaRenown ? BohemiaRenown.payMult() : 1, standing: 1, short: (BohemiaJobKinds.short ? (BohemiaJobKinds.short(of(kill)) || { mult: 1 }).mult : 1) || 1 });
      if (keep == null) localStorage.removeItem('bohemia.company.v1'); else localStorage.setItem('bohemia.company.v1', keep);
      localStorage.setItem('bohemia.company.v1', JSON.stringify(Array.from({ length: 12 }, (_, i) => ({ name: 'Gate Man ' + (i + 1), level: 7 }))));
      return { kill, walk, small, strong, want, size: z.size, baseMen: z.baseMen };
    });
    ok('P1 ' + TT + ': ' + a.kill + ' for three (strength ' + a.small.s + ', ' + a.small.men + ' men dealt) pays ' + a.small.kill + '; for twelve at level 7 (strength ' + a.strong.s + ', ' + a.strong.men + ' men, x' + a.size + ' on its fights) ' + a.strong.kill + ' (the engine says ' + a.want + '); the walk ' + a.walk + ' pays ' + a.small.walk + ' and ' + a.strong.walk,
      a.strong.s > a.small.s && a.strong.men > a.baseMen && a.strong.kill > a.small.kill && a.strong.kill === a.want && a.small.walk === a.strong.walk);
    /* the town's board, the company still twelve, by real taps (the board, a person, Take it): a killing job's card says the number and
       the men, the take carries it */
    const tapAt = async (x, y) => { if (SHAPE === 'computer') await P.mouse.click(x, y); else await P.touchscreen.tap(x, y); };
    await fr.evaluate(() => { try { loopClose(); } catch (e) {} const bs = ctBases(), n = Object.keys(bs).find(k => /church/i.test(k)) || Object.keys(bs)[0], t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; travelStop(); city.x = t.x; city.y = t.y; loopOpenTown(t); });
    let sf = null; for (let k = 0; k < 90 && !sf; k++) { await P.waitForTimeout(400);
      for (const x of P.frames().filter(x => /SETTLEMENT_SCREEN/.test(x.url()))) if (await x.evaluate(() => { try { return BohemiaSettlement.ready() && !!BohemiaSettlement.state.place && !BohemiaSettlement.camp().camp; } catch (e) { return false; } }).catch(() => false)) { sf = x; break; } }
    if (!sf) throw new Error('no town through the map\'s door');
    await sf.waitForFunction(() => !document.getElementById('arrive'), null, { timeout: 8000 }).catch(() => {});
    const box = await (await sf.frameElement()).boundingBox();
    const openBoard = async () => { await sf.evaluate(() => { const c = document.getElementById('close'); if (BohemiaSettlement.state.open && c) c.click(); }); await P.waitForTimeout(300);
      for (let i = 0; i < 6; i++) { if (await sf.evaluate(() => BohemiaSettlement.state.open === 'board' && !!document.querySelector('#sbody .act.client'))) return true; const w = await sf.evaluate(() => BohemiaSettlement.where('board')); if (w) await tapAt(box.x + w.x, box.y + w.y); await P.waitForTimeout(800); } return false; };
    const tapNth = async (sel, k) => { const r = await sf.evaluate(({ sel, k }) => { const e = document.querySelectorAll(sel)[k]; if (!e) return null; e.scrollIntoView({ block: 'center' }); const q = e.getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2 }; }, { sel, k }); if (!r) return false; await tapAt(box.x + r.x, box.y + r.y); await P.waitForTimeout(700); return true; };
    let b = { none: true, n: 0 };
    for (let k = 0; k < 6 && b.none; k++) {
      if (!(await openBoard())) break;
      b.n = await sf.evaluate(() => document.querySelectorAll('#sbody .act.client:not([disabled])').length);
      if (k >= b.n || !(await tapNth('#sbody .act.client:not([disabled])', k))) break;
      const r = await sf.evaluate(() => { const o = BohemiaSettlement.state.offerUp, D = BohemiaJobPay.data(); if (!o || !D.pays[o.id] || !D.pays[o.id].violent) return null;
        const txt = (document.getElementById('sbody') || {}).innerText || '', m = txt.match(/PAID FOR ALL (\d+) OF THEM/);
        return { id: o.id, skulls: o.skulls, says: !!m, men: m ? +m[1] : 0, word: m ? m[0] : '', txt: txt.replace(/\s+/g, ' ').slice(0, 400) }; });
      if (r) b = r;
    }
    let c = null;
    if (!b.none) {
      const want = await fr.evaluate(id => { const D = BohemiaJobPay.data(), o = D.pays[id]; return { men: loopJobMen({ skulls: o.skulls }), base: BohemiaJobPay.sized(o.pay, id, loopJobMen({ skulls: o.skulls }), o.skulls) }; }, b.id);
      b.want = want; b.shownNum = ((b.txt.match(/(\d+) batter/i) || [])[1] | 0) || null;
      const n0 = await fr.evaluate(() => (LOOP.held || []).length);
      await sf.evaluate(() => { const t = Array.from(document.querySelectorAll('#sbody .acts.offer .act, #sbody .acts.offer button')).filter(x => /take/i.test(x.textContent))[0]; if (t) t.click(); });
      for (let i = 0; i < 20; i++) { c = await fr.evaluate(({ id, n0 }) => { const h = (LOOP.held || []).filter(x => x && x.id === id)[0]; return h && (LOOP.held || []).length > n0 ? { pay: h.pay } : null; }, { id: b.id, n0 }); if (c) break; await P.waitForTimeout(400); }
    }
    ok('P2 ' + TT + ': the town\'s board, ' + (b.none ? 'no killing job among ' + b.n + ' people' : b.id + ': "' + b.word + '" (the map deals ' + (b.want && b.want.men) + ', x' + (b.want && b.want.base.size) + '), the card says ' + b.shownNum + '; taken, the map\'s contract pays ' + (c && c.pay)),
      !b.none && b.want && !b.says /* SAY LESS TWO 12/15 (rule 661(b)): the card never says the bigger crew; the pay still follows the men */ && c && b.shownNum && c.pay === b.shownNum, b.none ? '' : b.txt.slice(0, 200));
  } catch (e) { ok('the walk ran', false, String(e && e.message || e).slice(0, 200)); }
  const e2 = errs.filter(e => !/ResizeObserver|favicon/.test(e));
  ok('P3 ' + TT + ': no page error', e2.length === 0, e2.slice(0, 2).join(' | '));
  await d.close().catch(() => {});
  done();
})();
