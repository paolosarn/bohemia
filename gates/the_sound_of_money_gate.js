/* THE SOUND OF MONEY (SMALL TWO, 12/12/26; VAMILY rule 619(n)). Paolo: 'simple but I want it to feel so good: economic apocalypse,
   realistic and morbid.' THE RULE: a heavy battery clunk when payday is paid, a dry empty click when he is short. Payday is the map's
   nightfall bill (crewBillNight, wrapped from outside by slices/bohemia_sound_of_money.js); the sounds are the shell's
   (engine/bohemia_small_sounds.js: physical models, analog horror at the source, no noise bed, no recording).
   LEGS:
     N1 THE MODELS: the clunk is heavy and long (rings past 300 ms, its heart under 200 Hz, a sixth or more of it above 150 Hz where
        a phone's speaker plays), the click short and bright (gone by 200 ms,
        over 800 crossings a second), the same sound every time, and nothing random in the file (no noise: NO SAND, 9/23)
     D1 ON THE DEMO (phone upright, at the map; the clock taken to 22:00 by the map's own advance()): the wagon empty and the purse full:
        the night's bill paid in full, the shell plays the clunk ('payday_paid'), once
     D2 THE PURSE DRAINED below the bill: the next nightfall comes up short, the shell plays the click ('payday_short'), once
     D3 nothing threw
   PLANTED (--plant): the map's wrapper deaf (its public after() a no-op): D1 and D2 red.
   node gates/the_sound_of_money_gate.js [--plant] [--no-page] */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const PLANT = process.argv.includes('--plant'), NOPAGE = process.argv.includes('--no-page');
let pass = 0, fail = 0;
function ok(name, good, why) { if (good) pass++; else fail++; console.log('  ' + (good ? 'ok  ' : 'FAIL') + ' ' + name + (why ? '  [' + String(why).slice(0, 900) + ']' : '')); }
const SS = require(path.join(ROOT, 'engine/bohemia_small_sounds.js'));

function nodeLegs() {
  const sr = 48000, a = SS.features(SS.clunk(sr), sr), b = SS.features(SS.click(sr), sr), c1 = SS.clunk(sr), c2 = SS.clunk(sr), same = c1.length === c2.length && c1.every((v, i) => v === c2[i]);
  const src = fs.readFileSync(path.join(ROOT, 'engine/bohemia_small_sounds.js'), 'utf8'), rnd = /Math\.random/.test(src);
  ok('N1 THE MODELS: the clunk rings ' + a.ringMs + ' ms at ' + Math.round(a.zcPerS / 2) + ' Hz, ' + Math.round(a.phone * 100) + '% of it where a phone speaker plays; the click ' + b.ringMs + ' ms at ' + b.zcPerS + ' crossings a second; the same every time ' + same + '; random in the file ' + rnd,
    a.ringMs > 300 && a.zcPerS / 2 < 200 && a.phone >= 0.15 && b.ringMs < 200 && b.zcPerS > 800 && same && !rnd && SS.has('payday_paid') && SS.has('payday_short'));
}

async function demoLegs() {
  const S = require(path.join(ROOT, 'tools/bohemia_small_two_drive.js'));
  const d = await S.demo('phone_portrait'), fr = d.fr, P = d.page;
  try {
    await S.waitFor(() => fr.evaluate(() => !!(window.BohemiaSoundOfMoney && crewBillNight.__money)), 30000);
    await S.waitFor(() => P.evaluate(() => !!window.BohemiaSmallSounds), 10000);
    if (PLANT) await fr.evaluate(() => { BohemiaSoundOfMoney.after = function () { return null; }; });
    await fr.evaluate(() => { try { if (window.CAMP && CAMP.on) campBreak('left'); } catch (e) {} try { if (LOOP.open) loopClose(); } catch (e) {} });
    const night = () => fr.evaluate(() => { const want = (DAY.NIGHT_MIN || 1320) - DAY.min; let left = want > 0 ? want : want + 1440; while (left > 0) { const s = Math.min(left, 120); advance(s); left -= s; } advance(5); return { bill: window.__BILL && __BILL.last, day: T.day }; });
    const heard = () => Promise.all([fr.evaluate(() => window.__MONEY_HEARD.slice()), P.evaluate(() => window.__SMALL_SOUNDS.slice())]);
    /* D1: the wagon empty (the food must be bought), the purse full */
    await fr.evaluate(() => { const W = JSON.parse(localStorage.getItem('bohemia.supplies.v1') || '{}'); W.food = 0; localStorage.setItem('bohemia.supplies.v1', JSON.stringify(W));
      const p = purseGet(); if (loopBats() < 500) BohemiaPurse.credit(p, 'electricity', 500 - loopBats(), 'gate: a full purse', 'gate', loopDay()); });
    const [h0, s0] = await heard();
    const n1 = await night(); await S.sleep(900);
    const [h1, s1] = await heard();
    const m1 = h1.slice(h0.length), p1 = s1.slice(s0.length), b1 = n1.bill || {};
    ok('D1 A NIGHT PAID: the bill ' + b1.due + ', paid ' + b1.paid + ', short ' + b1.short + '; the map asked ' + JSON.stringify(m1.map(x => x.ev)) + '; the shell played ' + JSON.stringify(p1.map(x => x.ev + ' ' + (x.len || 0).toFixed(2) + ' s')),
      b1.due > 0 && b1.short === 0 && m1.length === 1 && m1[0].ev === 'payday_paid' && p1.length === 1 && p1[0].ev === 'payday_paid' && p1[0].len > 0.5);
    /* D2: the wagon empty again, the purse drained below the bill */
    await fr.evaluate(() => { const W = JSON.parse(localStorage.getItem('bohemia.supplies.v1') || '{}'); W.food = 0; localStorage.setItem('bohemia.supplies.v1', JSON.stringify(W));
      const p = purseGet(), b = loopBats(); if (b > 1) BohemiaPurse.debit(p, 'electricity', b - 1, 'gate: an empty purse', 'gate', loopDay()); });
    const [h2, s2] = await heard();
    const n2 = await night(); await S.sleep(900);
    const [h3, s3] = await heard();
    const m2 = h3.slice(h2.length), p2 = s3.slice(s2.length), b2 = n2.bill || {};
    ok('D2 A NIGHT SHORT: the bill ' + b2.due + ', paid ' + b2.paid + ', short ' + b2.short + '; the map asked ' + JSON.stringify(m2.map(x => x.ev)) + '; the shell played ' + JSON.stringify(p2.map(x => x.ev + ' ' + (x.len || 0).toFixed(2) + ' s')),
      b2.due > 0 && b2.short > 0 && m2.length === 1 && m2[0].ev === 'payday_short' && p2.length === 1 && p2[0].ev === 'payday_short' && p2[0].len < 0.4);
    const errs = d.errs.filter(e => /money|small_sounds|payday|bill/i.test(e));
    ok('D3 nothing threw', !errs.length, errs.slice(0, 2).join(' | '));
  } finally { try { await d.close(); } catch (e) {} }
}

(async () => {
  console.log('THE SOUND OF MONEY (rule 619(n))' + (PLANT ? ' -- PLANTED' : ''));
  nodeLegs();
  if (!NOPAGE) await demoLegs();
  console.log((fail ? 'RED' : 'GREEN') + ': ' + pass + ' ok, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('FAIL threw: ' + (e && e.stack || e)); process.exit(1); });
