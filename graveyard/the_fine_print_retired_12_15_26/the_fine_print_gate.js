/* THE FINE PRINT (SMALL TWO, 12/12/26; VAMILY rule 619(k)). Paolo: 'simple but I want it to feel so good: economic apocalypse, realistic
   and morbid.' THE RULE: job cards read like real deals in a few words ('Pays 300. Half up front. No burial.'). OURS SAYS ONLY WHAT IS
   TRUE IN THIS BUILD: the pay the card pays, when it pays (the board's own COME BACK or PAID THERE, BohemiaJobKinds.comesBack), one term
   by its danger; no advance exists in the live game, so no card ever says half up front. Words engine/bohemia_small_things.js fine()
   (draft:true); the card BOHEMIA_SETTLEMENT_SCREEN.html offerSpeak __THE_FINE_PRINT__.
   LEGS:
     N1 THE WORDS: 'Pays N.' with the pay, 'Paid when you get back.' exactly when it comes back, else 'Paid out there.', one term from
        its danger's list (three skulls and up: no burial's list), never an advance, never over 70 letters; the same card the same words
     D1 ON THE DEMO (phone upright; a town through the map's door, the board opened and a job tapped, real presses): the card's fine
        print is the pay on the board's row he tapped, its own COME BACK or PAID THERE mark agrees with it, and the term fits its stars; nothing threw
   PLANTED (--plant): the words module taken out of the town's page: D1 red.
   node gates/the_fine_print_gate.js [--plant] [--no-page] */
'use strict';
const path = require('path');
const ROOT = path.join(__dirname, '..');
const PLANT = process.argv.includes('--plant'), NOPAGE = process.argv.includes('--no-page');
let pass = 0, fail = 0;
function ok(name, good, why) { if (good) pass++; else fail++; console.log('  ' + (good ? 'ok  ' : 'FAIL') + ' ' + name + (why ? '  [' + String(why).slice(0, 900) + ']' : '')); }
const SM = require(path.join(ROOT, 'engine/bohemia_small_things.js'));
const tierOf = (s) => s >= 3 ? 'hi' : s === 2 ? 'mid' : 'lo';
function termOk(line, skulls) { return SM.TERMS[tierOf(skulls | 0)].some(t => line.endsWith(t)); }

function nodeLegs() {
  const shelf = require(path.join(ROOT, 'records/target/BOHEMIA_BOARD_SHELF.json')).offers, bad = [];
  shelf.forEach(o => [true, false].forEach(back => { const p = o.pay | 0, l = SM.fine(o, p, back, o.skulls);
    const good = l.indexOf('Pays ' + p + '.') === 0 && (back ? / Paid when you get back\. / : / Paid out there\. /).test(l) && termOk(l, o.skulls) && !/up front|advance|half/i.test(l) && l.length <= 70 && l === SM.fine(o, p, back, o.skulls);
    if (!good) bad.push(o.id + ': ' + l); }));
  ok('N1 THE WORDS: ' + shelf.length + ' offers each way, e.g. "' + SM.fine(shelf[0], shelf[0].pay, true, shelf[0].skulls) + '", "' + SM.fine(shelf[1], shelf[1].pay, false, shelf[1].skulls) + '"', !bad.length && shelf.length > 0 && SM.draft === true, bad.slice(0, 3).join(' | '));
}

async function demoLegs() {
  const S = require(path.join(ROOT, 'tools/bohemia_small_two_drive.js'));
  const d = await S.demo('phone_portrait');
  try {
    const sf = await S.town(d, 'church');
    if (!sf) return ok('D1 the town opened', false, 'no town frame');
    if (PLANT) await sf.evaluate(() => { window.BohemiaSmallThings = null; });
    await sf.evaluate(() => { const c = document.getElementById('close'); if (BohemiaSettlement.state.open && c) c.click(); });
    await S.sleep(600);
    const opened = await S.openBox(d, sf, 'board');
    let card = null;
    for (let i = 0; i < 6 && !card; i++) {
      const row = await sf.evaluate((i) => { const bs = [...document.querySelectorAll('#sbody button.act:not(:disabled)')]; const b = bs[i]; if (!b) return null; b.dataset.smallFine = '1';
        const em = b.querySelector('em'), m = em && /(\d[\d,]*)/.exec(em.textContent); return { sel: '#sbody button.act[data-small-fine="1"]', pay: m ? +m[1].replace(/,/g, '') : null }; }, i);
      if (!row) break; const sel = row.sel;
      await S.pressSel(d, sf, sel); await S.sleep(900);
      card = await sf.evaluate(() => { const S0 = BohemiaSettlement.state, o = S0.offerUp, fp = document.querySelector('#sbody .say .fineprint'), mk = document.querySelector('#sbody .say .jkpay');
        document.querySelectorAll('[data-small-fine]').forEach(e => e.removeAttribute('data-small-fine'));
        if (!o || !document.querySelector('#sbody .say')) return null;
        const JK = window.parent.BohemiaJobKinds;
        return { id: o.id, title: o.title, skulls: o.skulls | 0, back: !!(JK && JK.comesBack && JK.comesBack(o)), mark: mk ? mk.dataset.pays : null, fine: fp ? fp.textContent : '' }; });
      if (card) card.pay = row.pay;
      if (!card) { await sf.evaluate(() => { const c = document.getElementById('close'); if (c && BohemiaSettlement.state.open !== 'board') c.click(); }); }
    }
    const errs = d.errs.filter(e => /fine|offer|board|small/i.test(e));
    const c = card || {}, f = c.fine || '';
    ok('D1 ON THE DEMO, THE BOARD (' + opened + '): "' + (c.title || 'no card') + '", ' + c.skulls + ' stars, pays ' + c.pay + ', mark ' + c.mark + ': "' + f + '"; errors ' + errs.length,
      !!card && f.indexOf('Pays ' + c.pay + '.') === 0 && (c.back ? / Paid when you get back\. / : / Paid out there\. /).test(f) && (!c.mark || (c.mark === 'back') === c.back) && termOk(f, c.skulls) && !errs.length,
      errs.slice(0, 2).join(' | '));
  } finally { try { await d.close(); } catch (e) {} }
}

(async () => {
  console.log('THE FINE PRINT (rule 619(k))' + (PLANT ? ' -- PLANTED' : ''));
  nodeLegs();
  if (!NOPAGE) await demoLegs();
  console.log((fail ? 'RED' : 'GREEN') + ': ' + pass + ' ok, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('FAIL threw: ' + (e && e.stack || e)); process.exit(1); });
