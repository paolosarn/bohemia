/* HARVEST THREE 12/15 (VAMILY rule 655 with (f), ask row 1218, his 'how come i can harvest some people but not all'): HIS LATE SAVE into a
   road fight against many men, won, the end screen photographed, HARVEST pressed and its card photographed, START played and the end
   photographed, then LEAVE and the map read. One profile a run, every picture to <outdir>.
   node tools/bohemia_harvest_three_many_dead_eyes.js <profile> <outdir> [men=10] [mix=0|1] [night=0|1] [full=0|1] */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.dirname(__dirname);
const L = require(path.join(ROOT, 'tools/bohemia_save_one_late_fight.js'));
const PROFILE = process.argv[2] || 'phone_portrait', OUT = process.argv[3] || '/tmp', MEN = +(process.argv[4] || 10), MIX = process.argv[5] === '1', NIGHT = process.argv[6] === '1', FULL = process.argv[7] === '1';
const wait = (ms) => new Promise(r => setTimeout(r, ms));
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const d = await L.late(PROFILE), errs = [];
  d.page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const shot = (n) => d.page.screenshot({ path: path.join(OUT, PROFILE + '_' + n + '.png') });
  try {
    await d.fr.evaluate(L.D.offTheTown).catch(() => null);
    if (NIGHT) await d.fr.evaluate(() => { try { T.min = 23 * 60; } catch (e) {} }).catch(() => null);
    if (FULL) await d.fr.evaluate(() => { const cap = (window.BohemiaCamp && BohemiaCamp.stashSlots && BohemiaCamp.stashSlots()) || 36, b = JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]'); while (b.length < cap - 3) b.push({ id: 'knife', kind: 'weapon', cls: 'dagger', name: 'a knife', base: 40, keep: true }); localStorage.setItem('bohemia.bag.v1', JSON.stringify(b)); }).catch(() => null);
    await d.fr.evaluate((o) => { const w = roadWhere(), roster = []; for (let i = 0; i < o.men; i++) roster.push({ arch: 'bandit' });
      return !!cityHandOver({ type: 'BOHEMIA_CITY_ENCOUNTER', label: 'the road crew', faction: null, draft: true, roster, party: { faction: 'brigands', count: o.men, days: 1, comes: true, difficulty: 0 }, street: true, why: 'road:harvest-three', at: { gx: w[0] | 0, gy: w[1] | 0 }, __met: true }); }, { men: MEN });
    const ff = await L.boardOn(d, 120000); if (!ff) throw new Error('no fight board');
    console.log('them', JSON.stringify(await ff.evaluate(() => FIGHT.S.units.filter(u => u.side === 'them').map(u => u.kind || u.arch))));
    if (MIX) await ff.evaluate(() => { const t = FIGHT.S.units.filter(u => u.side === 'them'); if (t[0]) { t[0].kind = 'oo_patrol'; t[0].machine = true; } if (t[1]) t[1].kind = 'kids_horn'; });
    await L.startLine(ff); await wait(500); await L.win(ff);
    if (!await L.toSpoils(d)) throw new Error('no end screen');
    const sp = L.spoilsFrame(d);
    await L.waitFor(() => sp.evaluate(() => document.documentElement.classList.contains('sp-live') && !document.getElementById('harvest').hidden), 15000);
    await wait(1200);
    const read = () => sp.evaluate(() => { const h = BohemiaSpoilsScreen.harvestState(), b = document.getElementById('harvest'), P = h.plan || {};
      return { btn: b.innerText.replace(/\n/g, ' | '), bodies: (BohemiaSpoilsScreen.state.fight.spoils.bodies || []).map(x => x.kind + (x.dead === false ? '(alive)' : '') + (x.fled ? '(fled)' : '')),
        men: P.men, none: P.none, work: h.work && { mins: h.work.mins, on: h.work.on, watch: h.work.watch, take: h.work.take, all: h.work.all, them: h.work.them }, fit: h.fit, done: h.done, said: (h.said || []).slice(-4), strip: (document.getElementById('said') || {}).textContent }; });
    console.log('END', JSON.stringify(await read()).slice(0, 3000));
    await shot('1_end');
    const fh = await d.page.$('iframe[src*="SPOILS"]'), fb = await fh.boundingBox();
    const at = async (sel) => { const r = await sp.evaluate((sel) => { const e = document.querySelector(sel); if (!e) return null; const q = e.getBoundingClientRect(); return [q.x + q.width / 2, q.y + q.height / 2]; }, sel); if (!r) return false; await d.page.mouse.click(fb.x + r[0], fb.y + r[1]); return true; };
    await at('#harvest'); await wait(1200);
    console.log('CARD', JSON.stringify(await sp.evaluate(() => ({ rows: (document.getElementById('hvrows') || {}).innerText, btns: [...document.querySelectorAll('#hvbtns button')].map(x => x.id + ':' + x.innerText.replace(/\n/g, ' ')), line: (document.getElementById('hvline') || {}).textContent, ask: !document.getElementById('hvask').hidden }))));
    await shot('2_card');
    if (await at('#hvwhy')) { await wait(900); console.log('WHY', JSON.stringify(await sp.evaluate(() => ({ who: document.getElementById('hvwho').textContent, line: document.getElementById('hvline').textContent })))); await shot('3_why'); }
    if (await at('#hvgo')) {
      for (let i = 0; i < 40; i++) { await wait(500); const s = await sp.evaluate(() => ({ ask: !document.getElementById('hvask').hidden, done: BohemiaSpoilsScreen.harvestState().done })); if (s.ask) { await shot('4_ask'); await at('#hvtake'); } if (s.done) break; }
    } else if (await at('#hvtake')) { await L.waitFor(() => sp.evaluate(() => BohemiaSpoilsScreen.harvestState().done), 20000); }
    await wait(1200);
    console.log('DONE', JSON.stringify(await read()).slice(0, 3000));
    await shot('5_done');
    const out = await sp.evaluate(() => BohemiaSpoilsScreen.harvestOut());
    console.log('OUT', JSON.stringify(out).slice(0, 1500));
    const before = await d.fr.evaluate(() => { const C = window.BohemiaCarcass, bag = JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]'); return { min: (T.day | 0) * 1440 + (T.min | 0), sacks: bag.filter(x => x && x.meat === 'mystery').length, tarps: C ? C.state().list.filter(c => c.people).map(c => c.goods) : null }; });
    await L.leave(d);
    await L.waitFor(() => d.page.evaluate(() => !localStorage.getItem('bohemia.fight.start.v1')), 40000, 300);
    await wait(2500);
    const after = await d.fr.evaluate(() => { const C = window.BohemiaCarcass, bag = JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]'); return { min: (T.day | 0) * 1440 + (T.min | 0), sacks: bag.filter(x => x && x.meat === 'mystery').map(x => x.kg), tarps: C ? C.state().list.filter(c => c.people).map(c => c.goods) : null, last: C && C.last ? C.last().harvested : null }; });
    console.log('MAP', JSON.stringify({ before, after }).slice(0, 2000));
    await shot('6_map');
  } catch (e) { console.log('ERR', String(e && e.stack || e).slice(0, 600)); }
  console.log('errs', JSON.stringify(errs.slice(0, 5)));
  await d.close();
})();
