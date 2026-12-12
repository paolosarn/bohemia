/* THE MORNING REPORT (SMALL TWO, 12/12/26; VAMILY rule 619(i)). Paolo: 'simple but I want it to feel so good: economic apocalypse,
   realistic and morbid.' THE RULE: at each map dawn his best man texts one line on the phone: food days, who is hurt, what payday is
   short ('Four days of food. Rafa's limping. We're 200 short for payday.'). slices/bohemia_morning_report.js (the map's advance() ticks
   it), words engine/bohemia_small_things.js morning() (draft:true), said through the camp's one voice (BohemiaCampMoments.tell: his
   face on the map when it is quiet, the phone's FEED always).
   LEGS:
     N1 THE WORDS: his example word for word; no food, one, two and many hurt, short, covered and tight; never about YOU; his best man's
        own wound in his own mouth ('I'm limping.', 'Ana and I are hurt.'); English only
        (it carries what he must know, the language gate's hard rule)
     D1 ON THE DEMO (phone upright, at the map): the clock taken from 04:00 across 06:00 by
        the map's own advance(): ONE report, from his best man, its line the words for what the map holds (the wagon's days, the
        wounded man by his mark, the next nightfall's bill against the batteries, the numbers read back), on the phone's FEED
     D2 ONCE A DAY: another hour past dawn sends nothing; three days waited (the clock walked in ten-hour steps) send one report a dawn,
        never more; nothing threw
   PLANTED (--plant): the map's tick taken out (BohemiaMorning.tick a no-op): D1 red.
   node gates/the_morning_report_gate.js [--plant] [--no-page] */
'use strict';
const path = require('path');
const ROOT = path.join(__dirname, '..');
const PLANT = process.argv.includes('--plant'), NOPAGE = process.argv.includes('--no-page');
let pass = 0, fail = 0;
function ok(name, good, why) { if (good) pass++; else fail++; console.log('  ' + (good ? 'ok  ' : 'FAIL') + ' ' + name + (why ? '  [' + String(why).slice(0, 900) + ']' : '')); }
const SM = require(path.join(ROOT, 'engine/bohemia_small_things.js'));

function nodeLegs() {
  const ex = SM.morning({ food: 4, hurt: [{ name: 'RAFA', mark: 'broken_knee' }], short: 200 });
  const a = SM.morning({ food: 0, hurt: [], short: 0 }), b = SM.morning({ food: 1, hurt: [{ name: 'Ana Ruiz', mark: 'missing_eye' }, { name: 'YOU', mark: 'cut' }], short: 0, tight: true });
  const c = SM.morning({ food: 14, hurt: [{ name: 'A' }, { name: 'B' }], short: 35 }), e = SM.morning({ food: 3, hurt: [{ name: 'A' }, { name: 'B' }, { name: 'C' }], short: 0 });
  const f = SM.morning({ food: 2, hurt: [{ name: 'DESI', mark: 'broken_knee' }], short: 0, who: 'DESI' }), g = SM.morning({ food: 2, hurt: [{ name: 'DESI', mark: 'missing_ear' }, { name: 'Ana', mark: 'cut' }], short: 0, who: 'Desi' });
  const all = [ex, a, b, c, e, f, g], es = all.filter(l => /\b(mano|mijo|mija|pues|nada|comida)\b/i.test(l));
  ok('N1 THE WORDS: "' + all.join('" | "') + '"',
    ex === 'Four days of food. Rafa’s limping. We’re 200 short for payday.' && a === 'No food left.' && b === 'One day of food. Ana’s patched over one eye. Payday’s covered. Barely.'
    && c === '14 days of food. A and B are hurt. We’re 35 short for payday.' && e === 'Three days of food. Three of us are hurt.' && !es.length && SM.draft === true);
}

async function demoLegs() {
  const S = require(path.join(ROOT, 'tools/bohemia_small_two_drive.js'));
  const d = await S.demo('phone_portrait');
  const fr = d.fr;
  try {
    await S.waitFor(() => fr.evaluate(() => !!(window.BohemiaMorning && window.BohemiaCampMoments && window.BohemiaCondition)), 30000);
    if (PLANT) await fr.evaluate(() => { BohemiaMorning.tick = function () { return null; }; });
    /* the clock to 04:00 (crossing a dawn on the way is a report like any other, counted before the leg starts) */
    await fr.evaluate(() => { const want = 240 - DAY.min; if (want > 0) advance(want); else advance(want + 1440); });
    /* a known morning: a man with a wound, the wagon's food, the purse short of the night's bill */
    const set = await fr.evaluate(() => {
      try { if (window.CAMP && CAMP.on) campBreak('left'); } catch (e) {} try { if (LOOP.open) loopClose(); } catch (e) {}
      const names = BohemiaCondition.company(LOOP.start && LOOP.start.company).names.filter(k => k !== 'YOU'), KEY = 'bohemia.condition.v1';
      const s = JSON.parse(localStorage.getItem(KEY) || 'null') || { men: {}, dead: [] }; s.men = s.men || {};
      const w = names[0]; s.men[w] = Object.assign(s.men[w] || {}, { shown: (s.men[w] && s.men[w].shown) || w, hpMax: 60, lostHp: 0, wound: { mark: 'broken_knee', left: 6, of: 6, day: T.day } }); localStorage.setItem(KEY, JSON.stringify(s));
      const W = JSON.parse(localStorage.getItem('bohemia.supplies.v1') || '{}'); W.food = crewCount() * 4 + 1; localStorage.setItem('bohemia.supplies.v1', JSON.stringify(W));
      const bill = billPerNight(), have = loopBats(); return { man: w, bill, have, crew: crewCount() }; });
    const n0 = await fr.evaluate(() => window.__MORNING.length);
    await fr.evaluate(() => { for (let i = 0; i < 6; i++) advance(30); });   /* 04:00 to 07:00 in half hours, the way a wait walks it */
    const r = await fr.evaluate((n0) => { const L = window.__MORNING.slice(n0), rec = L[0] || null, F = (window.BOHEMIA_FEED && (BOHEMIA_FEED.list ? BOHEMIA_FEED.list() : BOHEMIA_FEED.items || BOHEMIA_FEED)) || [];
      const cm = (BohemiaCampMoments.log() || []).filter(x => x.kind === 'morning').slice(-1)[0] || null;
      const want = rec ? BohemiaSmallThings.morning(rec.read) : null;
      return { n: L.length, rec, want, cm, best: (window.BohemiaYourPlace && BohemiaYourPlace.who && BohemiaYourPlace.who() || {}).name || null, min: T.min, day: T.day }; }, n0);
    const rec = r.rec || {}, rd = rec.read || {};
    ok('D1 AT DAWN ON THE DEMO: ' + r.n + ' report, from ' + (r.cm && r.cm.who) + ' (his best man ' + r.best + '): "' + (rec.line || '') + '"; the map held ' + rd.food + ' days of food (' + rd.crew + ' men), '
      + (rd.hurt || []).length + ' hurt (' + set.man + '), the bill ' + rd.due + ' against ' + rd.have + '; on the phone\'s feed ' + !!(r.cm && r.cm.posted),
      r.n === 1 && rec.line === r.want && rd.food === 4 && (rd.hurt || []).length >= 1 && /limping/.test(rec.line) && (rd.who && (rd.hurt || []).some(x => String(x.name).toUpperCase() === String(rd.who).toUpperCase()) ? /I\u2019m limping/.test(rec.line) : true) && rd.short === Math.max(0, rd.due - rd.have) && !!r.cm && r.cm.posted && r.cm.line === rec.line && (!r.best || r.cm.who === r.best));
    const n1 = await fr.evaluate(() => window.__MORNING.length);
    await fr.evaluate(() => { advance(60); });
    const n2 = await fr.evaluate(() => window.__MORNING.length);
    const d0 = await fr.evaluate(() => DAY.day);
    await fr.evaluate(() => { const t0 = DAY.day * 1440 + DAY.min, want = (DAY.day + 3) * 1440 + 420 - t0; let left = want; while (left > 0) { const s = Math.min(left, 600); advance(s); left -= s; } });   /* three days' wait, in big steps */
    const j = await fr.evaluate((n2) => ({ L: window.__MORNING.slice(n2).map(x => x.day + ':' + x.line), day: DAY.day, min: DAY.min }), n2);
    const errs = d.errs.filter(e => /morning|small|camp_moments|feed/i.test(e));
    ok('D2 ONCE A DAY: an hour past dawn sent ' + (n2 - n1) + '; ' + (j.day - d0) + ' days waited sent ' + j.L.length + ' (' + j.L.join(' / ').slice(0, 160) + '); errors ' + errs.length,
      n2 === n1 && j.L.length >= 1 && j.L.length <= (j.day - d0) && !errs.length, errs.slice(0, 2).join(' | '));
  } finally { try { await d.close(); } catch (e) {} }
}

(async () => {
  console.log('THE MORNING REPORT (rule 619(i))' + (PLANT ? ' -- PLANTED' : ''));
  nodeLegs();
  if (!NOPAGE) await demoLegs();
  console.log((fail ? 'RED' : 'GREEN') + ': ' + pass + ' ok, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('FAIL threw: ' + (e && e.stack || e)); process.exit(1); });
