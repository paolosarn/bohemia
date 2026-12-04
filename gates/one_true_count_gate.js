/* ==========================================================================
   ONE TRUE COUNT  (JOBS 5, 12/4/26; EYES 4 ask row 865, records/BOHEMIA_EYES_FOUR_THE_WHOLE_GAME_12_04_26.md s8)

   EYES 4: 'THE DOG HUNT COUNTS THREE WAYS (the first town's Clear the dogs off the back wall, one skull): the client says Eleven dogs
   come over the back wall; the board lists A pack: 2 dogs four times (8); after the first pack the map says HUNT 2/8: THE DOGS. 2 PACKS
   STILL OUT THERE.' THE CAUSE (slices/bohemia_job_kinds.js __ONE_TRUE_COUNT__): the count a hunt asks and the packs it puts on the
   ground were rolled apart and never added up, and the client's words typed a number of their own. Battle Brothers' hunts send him
   after the beasts that are there. NOW one count: the packs on the ground are what is left to kill, the card lists them, the map's line
   says it, and the client's words read it from the job ({N}).
     N1  THE FILES: the two rows that typed a count read {N} (the baker too); no hunt row's words open on a typed count unless the row
         fixes its own animals (pack_size) and the number is its need; the words fill from the job (the town screen's one filler,
         BohemiaMoneyWords.count); the freeze lets the two lines go with a why
     N2  THE GROUND ADDS UP, on the demo: every hunt on the shelf planned at every town over eight days: the packs it puts down add up to
         the count it asks, every time, and the card's packs (the danger reader's own fights) add up to it too
     N3  THE CLIENT SAYS IT: the dogs' client at a town, his line on the town screen as it is spoken: the number in his mouth is the
         count the card asks
     N4  PLAYED: the dogs taken at the map's contract door, the nearest pack fought and won; the map's line says what is left and how
         many packs, and the packs out there add up to it; a hunt saved before this fix (packs short of the count) is made whole on its
         next step
     N5  nothing threw
   node gates/one_true_count_gate.js      COUNT_FILES=1 the files only     COUNT_SHOT=file.png the client's line on a phone upright
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 600) + ']' : '')); };
const done = () => { console.log('\nONE TRUE COUNT: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const T = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const K = JSON.parse(T('records/target/BOHEMIA_JOB_KINDS.json')), SH = JSON.parse(T('records/target/BOHEMIA_BOARD_SHELF.json'));
const NUM = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
const rowsOf = o => { const out = []; const w = x => { if (Array.isArray(x)) x.forEach(w); else if (x && typeof x === 'object') { if (x.id && x.says) out.push(x); Object.values(x).forEach(w); } }; w(o); return out; };
{
  const hunts = Object.keys(K.offers || {}).filter(id => (K.offers[id] || {}).kind === 'hunt-kind');
  const rows = rowsOf(SH).concat(rowsOf((K.board_people || {}).rows || [])).filter(r => hunts.indexOf(r.id) >= 0);
  /* a count typed into the words (a sentence that opens on one, or 'kill N'): only a row that keeps its own count (pack_size: the job
     never grows it, slices/bohemia_job_kinds.js MAKE) may type it, and it must be the row's need */
  const typed = rows.filter(r => { const s = String(r.says).split(/(?<=[.!?])\s+/); return s.some(x => { const m = /^(\w+)\b/.exec(x) || [], k = /\bkill (\w+)/i.exec(x) || [];
    return [m[1], k[1]].some(w => { const i = w ? NUM.indexOf(w.toLowerCase()) : -1; if (i < 0) return false; const off = K.offers[r.id]; return !(off.pack_size && (i + 1) === off.need); }); }); });
  const dogs = rows.find(r => r.id === 'qd-aa01'), wolves = rows.find(r => r.id === 'qd-ae10');
  const baker = T('tools/bohemia_run2_board_shelf.py'), scr = T('slices/BOHEMIA_SETTLEMENT_SCREEN.html'), mw = require(path.join(ROOT, 'engine/bohemia_money_words.js'));
  const sw = JSON.parse(T('records/words_two/the_voice_switch.json')), lg = (sw.let_go || []).filter(x => /ONE_TRUE_COUNT/.test(x.why || ''));
  const JKS = T('slices/bohemia_job_kinds.js');
  const filler = /function offerWords\(o\)\{ var JK = jobsK\(\), v = \{pay: payShown\(o\.pay, o\)\}; try\{ if\(JK && JK\.says\) return JK\.says\(o, S\.place\.name, v\);/.test(scr) && (scr.match(/offerWords\(o\)/g) || []).length >= 4 && scr.indexOf('BohemiaMoneyWords.fill(o.says, {pay: payShown(o.pay, o)})') < 0
    && /function says\(c, place, vals\)[\s\S]{0,400}asksCard\(c, place\)[\s\S]{0,300}MW\.count\(n, true\)/.test(JKS) && /says: says,/.test(JKS);
  ok('N1 the files: ' + rows.length + ' hunt rows, ' + typed.length + ' open on a typed count (' + typed.map(r => r.id).join(', ') + '); the dogs "' + String(dogs && dogs.says).slice(0, 28) + '", the wolves "' + String(wolves && wolves.says).slice(0, 26) + '"; the baker ' + (/\{N\} dogs come/.test(baker) && /\{N\} of them, big as ponies/.test(baker)) + '; one filler ' + filler + ' (count(8, caps) "' + mw.count(8, true) + '"); ' + lg.length + ' lines let go with the why',
    rows.length >= 9 && !typed.length && /^\{N\} dogs/.test(dogs.says) && /^\{N\} of them/.test(wolves.says) && /\{N\} dogs come/.test(baker) && /\{N\} of them, big as ponies/.test(baker) && filler && mw.count(8, true) === 'Eight' && mw.count(23) === '23' && lg.length === 2);
}
if (process.env.COUNT_FILES) done();
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
(async () => {
  let d; const errs = [];
  try { d = await drive.open(Object.assign(process.env.COUNT_SHOT ? { profile: 'phone_portrait' } : {}, { alpha: false, fog: false, keepCards: true, engage: true, arm: "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = 'newcrew'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}" })); }
  catch (e) { ok('the demo boots [' + String(e.message).slice(0, 120) + ']', false); return done(); }
  const fr = d.fr, page = d.page; page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  const waitFor = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await fn().catch(() => false)) return true; await page.waitForTimeout(300); } return false; };
  const fightUp = () => page.evaluate(() => !!CITYFIGHT);
  try {
    await fr.waitForFunction(() => window.BohemiaJobKinds && BohemiaJobKinds.ready() && window.BohemiaBoardShelf && BohemiaBoardShelf.ready() && window.LOOP && LOOP.start && typeof crewCount === 'function', null, { timeout: 240000 });
    await page.waitForTimeout(3000);
    /* N2 every hunt, every town, eight days: the ground and the card */
    const n2 = await fr.evaluate(() => { const bs = ctBases(), all = BohemiaBoardShelf.shelf().offers.filter(o => BohemiaJobKinds.kindOf(o) === 'hunt-kind'), out = { plans: 0, bad: [], cards: 0, cardBad: [] };
      const sum = j => (j.packs || []).reduce((t, p) => t + (p.n | 0), 0);
      for (let day = 1; day <= 8; day++) Object.keys(bs).forEach(n => all.forEach(o => { const j = BohemiaJobKinds.plan(o, { name: n, x: bs[n].x, y: bs[n].y }, day); if (!j || j.plays !== 'hunt-kind') return; out.plans++;
        if (sum(j) !== j.need) out.bad.push(o.id + '@' + n + ' d' + day + ': asks ' + j.need + ', ground ' + sum(j));
        if (day === 1) { let fs = null; try { fs = BohemiaJobDanger.fightsFor(o, n); } catch (e) { fs = null; } if (!fs) return; out.cards++;
          const packs = fs.filter(f => f.what === 'pack' && !f.road).reduce((t, f) => t + (f.band ? f.band.length : f.n), 0);
          if (packs !== j.need) out.cardBad.push(o.id + '@' + n + ': card ' + packs + ', asks ' + j.need); } }));
      return out; });
    ok('N2 the ground adds up: ' + n2.plans + ' hunts planned (every hunt, every town, eight days), ' + n2.bad.length + ' put down a count other than they ask; ' + n2.cards + ' cards, ' + n2.cardBad.length + ' list packs that do not add up',
      n2.plans >= 100 && !n2.bad.length && n2.cards >= 20 && !n2.cardBad.length, (n2.bad.concat(n2.cardBad)).slice(0, 5).join('; '));
    /* N3 the client says it: the dogs' client at a town's screen */
    const town = await fr.evaluate(() => { const bs = ctBases(); const n = Object.keys(bs).filter(k => !/caravan/i.test(k))[0]; return n ? { name: n, x: bs[n].x, y: bs[n].y } : null; });
    await fr.evaluate((t) => { try { loopClose(); } catch (e) {} travelStop(); city.x = t.x; city.y = t.y; loopOpenTown(Object.assign({}, (ctBases() || {})[t.name], { name: t.name })); }, town);
    let sf = null;
    await waitFor(async () => { const h = await fr.$('#settleFrame') || await page.$('#settleFrame'); sf = h ? await h.contentFrame() : null; return !!sf && await sf.evaluate((n) => !!(window.BohemiaSettlement && BohemiaSettlement.state.place && BohemiaSettlement.state.place.name === n && typeof BohemiaSettlement._offer === 'function' && window.BohemiaBoardShelf && BohemiaBoardShelf.ready()), town.name); }, 90000);
    await page.waitForTimeout(4500);   /* the town's own name card on arrival clears first (it sits over the sheet) */
    const n3 = sf ? await sf.evaluate(() => BohemiaSettlement._offer('qd-aa01')) : null;
    await page.waitForTimeout(900);
    const word = n3 ? (/^(\w+) dogs come/.exec(n3.said) || [])[1] : null, NUMW = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
    const said = word ? (NUMW.indexOf(word.toLowerCase()) >= 0 ? NUMW.indexOf(word.toLowerCase()) : +word) : null;
    const cardDogs = n3 ? n3.asks.filter(l => /^A pack/i.test(l)).reduce((t, l) => t + (+(/(\d+)/.exec(l) || [0, 0])[1]), 0) : 0;
    if (process.env.COUNT_SHOT) await page.screenshot({ path: process.env.COUNT_SHOT });
    ok('N3 the client says it, at ' + (town && town.name) + ': "' + (n3 ? n3.said.slice(0, 60) : 'no screen') + '"; the card: ' + (n3 ? n3.asks.join(' | ').slice(0, 160) : '-') + ' (the count ' + (n3 && n3.need) + ')',
      !!n3 && said != null && said === n3.need && cardDogs === n3.need && !/\{N\}/.test(n3.said));
    await fr.evaluate(() => { try { loopClose(); } catch (e) {} });
    /* N4 played: taken, the nearest pack fought and won; the map's line and the ground */
    const t4 = await fr.evaluate((t) => { LOOP.held = []; LOOP.open = null; travelStop(); city.x = t.x; city.y = t.y; window.__SAID = []; const h = DAY.happened; DAY.happened = function (l) { window.__SAID.push(String(l)); return h.apply(this, arguments); };
      const o = BohemiaBoardShelf.shelf().offers.filter(x => x.id === 'qd-aa01')[0]; loopTakeContract(Object.assign({}, o, { says: String(o.says).replace(/\{pay\}/g, o.pay) }));
      const j = LOOP.held.filter(x => x.id === 'qd-aa01')[0]; return j ? { need: j.need, packs: j.packs.map(p => p.n) } : null; }, town);
    let fought = null;
    if (t4) {
      const st = await fr.evaluate(() => { const j = LOOP.held.filter(x => x.id === 'qd-aa01')[0], p = j.packs[0]; j.chase = p.id; travelStop(); city.x = p.x; city.y = p.y; return !!(BohemiaJobKinds.arrived(p.x, p.y) || BohemiaJobKinds.step()); });
      if (await waitFor(fightUp, st ? 20000 : 4000)) {
        let cf = null; for (let i = 0; i < 150 && !cf; i++) { const h = await page.$('#fightFrame'); if (h) { const f = await h.contentFrame(); if (f && await f.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && typeof showOver === 'function').catch(() => false)) cf = f; } if (!cf) await page.waitForTimeout(200); }
        if (cf) { fought = await cf.evaluate(() => FIGHT.S.units.filter(u => u.side === 'them').length);
          await cf.evaluate(() => { FIGHT.S.units.forEach(u => { if (u.side === 'them') u.dead = true; }); FIGHT.S.over = true; FIGHT.S.result = 'won'; showOver('won'); });
          /* the spoils screen answers LEAVE once its sequence has run (get_it_back_gate's spoilsLeave: a click before it is lost) */
          await waitFor(() => page.evaluate(() => !!(window.SPOILS && SPOILS.frame) || !CITYFIGHT), 15000);
          const sh = await page.$('#spoilsdoor iframe'), spf = sh ? await sh.contentFrame() : null;
          if (spf) await spf.waitForFunction(() => !!(window.BohemiaSpoilsScreen && (BohemiaSpoilsScreen.state.seq || BohemiaSpoilsScreen.state.failed)), null, { timeout: 20000 }).catch(() => null);
          for (let k = 0; k < 4 && spf; k++) { if (!(await page.evaluate(() => !!window.CITYFIGHT && !!(window.SPOILS && SPOILS.frame)).catch(() => false))) break;
            await spf.evaluate(() => { const e = document.getElementById('leave'); if (e) e.click(); }).catch(() => null);
            await waitFor(() => page.evaluate(() => !window.CITYFIGHT || !(window.SPOILS && SPOILS.frame)), 5000); }
          await waitFor(async () => !(await fightUp()), 20000);
          /* the hunt's end lands when the map takes the fight back (its end message), a beat after the fight frame goes: wait for the line, not a clock */
          await waitFor(() => fr.evaluate(() => (window.__SAID || []).some(l => /^(You pulled back\. )?Hunt \d+\/\d+/.test(l))), 20000); await page.waitForTimeout(800); }
      }
    }
    const why4 = await page.evaluate(() => { let f = null; try { f = document.getElementById('cityFrame').contentWindow; } catch (e) {} const j = f && f.LOOP ? f.LOOP.held.filter(x => x.id === 'qd-aa01')[0] : null;
      return { cityfight: typeof CITYFIGHT !== 'undefined' ? !!CITYFIGHT : null, spoils: !!(window.SPOILS && SPOILS.frame), fighting: f && f.LOOP ? f.LOOP.fighting : '?', jobFight: j ? j.fight : null, open: f && f.LOOP && f.LOOP.open ? f.LOOP.open.name : null }; }).catch(e => String(e));
    const a4 = await fr.evaluate(() => { const j = LOOP.held.filter(x => x.id === 'qd-aa01')[0]; const line = (window.__SAID || []).filter(l => /^(You pulled back\. )?Hunt \d+\/\d+/.test(l)).slice(-1)[0] || null;
      return j ? { got: j.got, need: j.need, packs: j.packs.map(p => p.n), line } : { line, gone: true }; });
    const m = a4.line ? /Hunt (\d+)\/(\d+): .*?\. (\d+) more out there(?:, in (\d+) packs)?\./.exec(a4.line) : null;
    const standing = (a4.packs || []).reduce((t, n) => t + n, 0);
    if (!a4.line) console.log('  (N4: the map after the fight ' + JSON.stringify(why4) + ')');
    ok('N4 played: taken asking ' + (t4 && t4.need) + ' in packs ' + JSON.stringify(t4 && t4.packs) + '; a pack of ' + fought + ' fought and won; the map: "' + a4.line + '"; out there now ' + JSON.stringify(a4.packs),
      !!t4 && t4.packs.reduce((t, n) => t + n, 0) === t4.need && fought > 0 && !!m && +m[1] === a4.got && +m[2] === a4.need && +m[3] === a4.need - a4.got && standing === a4.need - a4.got && (+(m[4] || 1)) === a4.packs.length);
    /* N4b an old save: packs short of the count, made whole on its next step */
    const old = await fr.evaluate(() => { const j = LOOP.held.filter(x => x.id === 'qd-aa01')[0]; if (!j || j.stage !== 'hunt') return null; j.packs = j.packs.slice(0, 1); delete j.counted; const before = j.packs.reduce((t, p) => t + p.n, 0);
      travelStop(); const far = ctBases(); BohemiaJobKinds.step(); return { before, left: j.need - j.got, after: j.packs.reduce((t, p) => t + p.n, 0) }; });
    ok('N4 an old save made whole: ' + JSON.stringify(old), !!old && old.before < old.left && old.after === old.left);
  } catch (e) { ok('the run [' + String(e && e.stack || e).slice(0, 300) + ']', false); }
  ok('N5 nothing threw', !errs.length, errs.slice(0, 3).join(' | '));
  try { await d.close(); } catch (e) {}
  done();
})();
