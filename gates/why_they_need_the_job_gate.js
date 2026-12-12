/* WHY THEY NEED THE JOB (SMALL TWO, 12/12/26; VAMILY rule 619(j)). Paolo: 'simple but I want it to feel so good: economic apocalypse,
   realistic and morbid.' THE RULE: every recruit in the hire hall says one line of why ('My kid needs insulin.' 'Bank took the house.'),
   drawn from his background. Words engine/bohemia_small_things.js why() (draft:true); the hall's card (BOHEMIA_SETTLEMENT_SCREEN.html
   __WHY_THEY_NEED_THE_JOB__, a marked block over hireCard): his line on the card (.hsays, which the hall's row puts on the held finger,
   rule 558: the row never scrunches) and a tap on his face and he says it from his own mouth, heard under the hall (rule 9/20).
   LEGS:
     N1 THE WORDS: each of the hall's six trades (engine/bohemia_goodbros.js CANDIDATES) has lines of its own, each a breath (at most 60
        letters, a full stop), the same man says the same line twice, a trade with none draws the common ones, and no line lectures
     D1 ON THE DEMO (phone upright; a town through the map's door, the hall opened with a real press): every man on the hall has his
        line (a rare man his own), on the held finger with the rest of his words, and every row is still the one shape
     D2 A TAP ON HIS FACE (a real tap): he says it, heard under the hall as 'NAME: line'; nothing threw
   PLANTED (--plant): the words module taken out of the town's page before the hall opens: D1 red (a rare man still says his own line, so D2 may hold).
   node gates/why_they_need_the_job_gate.js [--plant] [--no-page] */
'use strict';
const path = require('path');
const ROOT = path.join(__dirname, '..');
const PLANT = process.argv.includes('--plant'), NOPAGE = process.argv.includes('--no-page');
let pass = 0, fail = 0;
function ok(name, good, why) { if (good) pass++; else fail++; console.log('  ' + (good ? 'ok  ' : 'FAIL') + ' ' + name + (why ? '  [' + String(why).slice(0, 900) + ']' : '')); }
const SM = require(path.join(ROOT, 'engine/bohemia_small_things.js'));

function nodeLegs() {
  const src = require('fs').readFileSync(path.join(ROOT, 'engine/bohemia_goodbros.js'), 'utf8');
  const ids = [...src.matchAll(/\{ id: '([a-z_]+)', name: '[A-Za-z ]+', wage:/g)].map(m => m[1]);
  const all = [].concat(...Object.values(SM.WHY)), bad = all.filter(l => l.length > 60 || !/[.!?]$/.test(l) || /\b(should|must|remember|lesson|society|capitalism)\b/i.test(l));
  const own = ids.filter(id => (SM.WHY[id] || []).length >= 2), same = ids.every(id => SM.why({ backgroundId: id, name: 'RAFA', id: 'r1' }) === SM.why({ backgroundId: id, name: 'RAFA', id: 'r1' }));
  const spread = new Set(ids.map((id, i) => SM.why({ backgroundId: id, name: 'M' + i, id: 'x' + i }))).size;
  const none = SM.why({ backgroundId: 'casino_heir', name: 'Q', id: 'q' });
  ok('N1 THE WORDS: the hall\'s ' + ids.length + ' trades (' + ids.join(', ') + '), ' + own.length + ' with lines of their own, ' + all.length + ' lines, ' + spread + ' different across the six; a trade with none says "' + none + '"',
    ids.length === 6 && own.length === 6 && !bad.length && same && spread >= 4 && SM.WHY._.indexOf(none) >= 0 && SM.draft === true, bad.slice(0, 3).join(' | '));
}

async function demoLegs() {
  const S = require(path.join(ROOT, 'tools/bohemia_small_two_drive.js'));
  const d = await S.demo('phone_portrait');
  try {
    const sf = await S.town(d, 'church');
    if (!sf) return ok('D1 the town opened', false, 'no town frame');
    if (PLANT) await sf.evaluate(() => { window.BohemiaSmallThings = null; });
    await sf.evaluate(() => { const c = document.getElementById('close'); if (BohemiaSettlement.state.open && c) c.click(); });
    await sf.evaluate(() => { let best = 1, most = -1; for (let k = 1; k <= 10; k++) { BohemiaSettlement.open({ place: { name: 'NELLIS GATE', tier: 'fortress' }, traits: [], day: k, batteries: 600 }); const n = BohemiaSettlement.recruits().length; if (n > most) { most = n; best = k; } }
      BohemiaSettlement.open({ place: { name: 'NELLIS GATE', tier: 'fortress' }, traits: [], day: best, batteries: 600 }); });
    await S.sleep(1500);
    const opened = await S.openBox(d, sf, 'hall');
    await S.sleep(1200);
    const r = await sf.evaluate(() => [...document.querySelectorAll('#sheet .hire')].map(h => ({ name: ((h.querySelector('.nm') || {}).textContent || '').split('  ')[0], rare: h.classList.contains('rare'), why: h.dataset.why || '', tip: h.dataset.tip || '',
      mine: !!h.querySelector('.hwhyjob'), h: Math.round(h.getBoundingClientRect().height), face: !!h.querySelector('.saysWhy') })));
    const lined = r.filter(x => x.why && x.tip.indexOf(x.why) >= 0 && x.face && (x.rare || x.mine)), hs = new Set(r.map(x => x.h));
    ok('D1 ON THE DEMO, THE HALL (' + opened + '): ' + lined.length + ' of ' + r.length + ' men have their line, on the held finger, e.g. ' + r.slice(0, 3).map(x => x.name + ': "' + x.why + '"').join('; ') + '; row heights ' + [...hs].join(','),
      opened === 'hall' && r.length > 0 && lined.length === r.length && hs.size === 1);
    let said = null, heard = '';
    if (r.length) { await S.pressSel(d, sf, '#sheet .hire .saysWhy'); await S.sleep(900);
      said = await sf.evaluate(() => window.__HIRE_WHY_SAID || null); heard = await sf.evaluate(() => (document.getElementById('heard') || {}).textContent || ''); }
    const errs = d.errs.filter(e => /why|hire|small|mouth/i.test(e));
    ok('D2 A TAP ON HIS FACE: ' + (said ? said.name + ' says "' + said.line + '"' : 'nobody spoke') + '; heard "' + heard.slice(0, 90) + '"; errors ' + errs.length,
      !!said && !!said.line && heard.indexOf(said.line) >= 0 && !errs.length, errs.slice(0, 2).join(' | '));
  } finally { try { await d.close(); } catch (e) {} }
}

(async () => {
  console.log('WHY THEY NEED THE JOB (rule 619(j))' + (PLANT ? ' -- PLANTED' : ''));
  nodeLegs();
  if (!NOPAGE) await demoLegs();
  console.log((fail ? 'RED' : 'GREEN') + ': ' + pass + ' ok, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('FAIL threw: ' + (e && e.stack || e)); process.exit(1); });
