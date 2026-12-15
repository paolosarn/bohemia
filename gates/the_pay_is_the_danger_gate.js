#!/usr/bin/env node
/* ==========================================================================
   THE PAY IS THE DANGER  (JOBS NINE, 12/6/26; VAMILY rule 563)

   PAOLO 12/6: 'I just did a quest for the homeless, bro, and it was like 300 batteries. So that sounds like it would be fire and fun and
   dangerous. But when I get to the quest, it's just like 2 rounds of 1 hyena each. It's not fucking making sense, bro.'

   MEASURED BEFORE (tools/bohemia_jobs9_pay_and_danger.js, the demo, 18,972 killing-job reads): pay over danger 10 to 22.5 a hundred
   Battle Brothers worth (the middle half); a kind x0.37 to x4.35 of the median; three skulls x2.4 one skull's for the same fight.
   NOW (records/BOHEMIA_JOBS_NINE_MORE_JOBS_AND_THE_PAY_IS_THE_DANGER_12_6_26.md s3): a job's pay is its walk plus the worth of the bands it
   deals him (slices/bohemia_job_danger.js danger: the stars' own read, the band he meets) at one price (job_pay.json danger, Battle
   Brothers' skull premium on it; engine/bohemia_job_pay.js fromDanger; the map's one sum loopJobPay); the offer says what the purse is for.

   LEGS
     P1 THE TABLE AND THE ENGINE (node): danger.price 0.12, the skulls 0.91/1/1.09 (Battle Brothers' multiplier to the 0.3), the words
        draft with {who}; the tunnel watch with two hyenas (400 worth) pays its walk and 48, with 900 worth its walk and 108; a walk's floor
     P2 THE DEMO, every job at every place, a new crew and twelve men, two valleys, day 10 (the tool, its JSON):
        a  every killing read is paid from the danger read (99 in 100 or more)
        b  every killing kind's median pay over danger inside one band (0.75 to 1.33 of the median); a kind above it only when its purse
           is mostly the walk (the walk half or more) and its purse under the median purse
        c  no big purse for an easy fight: a purse in the top quarter over 1.5x the median only when the walk is 40 in 100 of it (Battle
           Brothers pays a delivery's distance); no easy purse for a hard fight: a danger in the top quarter never under half the median
        d  three skulls over one skull inside Battle Brothers' premium (1.0 to 1.3)
        e  the danger paid is the danger met: the read's worth equals a fresh roll of the job's fights (99 in 100 or more)
     P3 THE CAUSE PLANTED (--plant old: the pay sized by the men, before rule 563): b and d go red
     P4 ON HIS PHONE (the demo upright, real taps): the nearest town's board, a killing job's person: RE-AIMED 12/15 by SAY LESS TWO
        (VAMILY rule 661(a)(b): the card says what he needs to decide and nothing else): the card carries NO purse line ('PAID FOR WHAT YOU
        MEET', 'THE BLOOD PRICE IS IN IT', 'PAID FOR ALL'); the danger read is made and the pay it priced is the pay in the client's mouth;
        nothing threw
   node gates/the_pay_is_the_danger_gate.js        PAY_FILES=1 the node legs only
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const T0 = Date.now();
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + String(x).slice(0, 300) + ']' : '') + '  (' + Math.round((Date.now() - T0) / 1000) + ' s)'); };
const done = () => { console.log('\nTHE PAY IS THE DANGER: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };

/* P1 */
{ const D = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/job_pay.json'), 'utf8')), Z = (D.danger || {}).value || {};
  const P = require(path.join(ROOT, 'engine/bohemia_job_pay.js'));
  const a = P.fromDanger('jb-watch-tunnel', 400, 2), b = P.fromDanger('jb-watch-tunnel', 900, 2), q = Object.keys(D.pays).filter(id => !D.pays[id].violent)[0], w = q ? P.fromDanger(q, 0, 1) : null;
  const g = [Z.price === 0.12, JSON.stringify(Z.skull) === JSON.stringify({ 1: 0.91, 2: 1, 3: 1.09 }), !!(Z.words && Z.words.draft === true && /\{who\}/.test(Z.words.say)),
    !!a && a.fight === 48 && a.pay === Math.ceil(a.time + 48), !!b && b.fight === 108, !!w && w.pay >= 10, P.dangerWord('1 HYENA, TWICE') === 'PAID FOR WHAT YOU MEET: 1 HYENA, TWICE', P.fromDanger('jb-watch-tunnel', null, 2) === null];
  ok('P1 the table and the engine: price ' + Z.price + ', skulls ' + JSON.stringify(Z.skull) + '; the tunnel watch, two hyenas: ' + (a && a.pay) + ' (walk ' + (a && a.time) + ' + ' + (a && a.fight) + '), 900 worth: ' + (b && b.pay), g.every(Boolean), g.map(x => x ? 1 : 0).join('')); }
if (process.env.PAY_FILES) done();

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'jobs9pay-'));
const survey = (plant) => { const out = path.join(tmp, (plant || 'now') + '.json');
  cp.execFileSync(process.execPath, [path.join(ROOT, 'tools/bohemia_jobs9_pay_and_danger.js'), '--companies', 'newcrew:0,newcrew:9', '--codes', 'K7QM9X,VEGAS7', '--days', '10', '--json', out].concat(plant ? ['--plant', plant] : []), { stdio: 'ignore', timeout: 900000 });
  return JSON.parse(fs.readFileSync(out, 'utf8')); };
const med = a => { const s = a.slice().sort((x, y) => x - y); return s.length ? s[s.length >> 1] : null; };
const q = (a, f) => { const s = a.slice().sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(f * s.length))]; };
function judge(S) {
  const rows = S.rows.filter(r => r.violent && r.worth > 0); rows.forEach(r => { r.ratio = r.pay * 100 / r.worth; r.walk = r.time != null ? r.time / Math.max(1, r.pay) : null; });
  /* RE-AIMED 12/13 (ENDGAME ONE, ask row 1128: job_pay.json danger.by_company): the price a point of worth falls with the company's strength
     past the line (Battle Brothers: roster strength sets the difficulty, renown the reward), so rule 563 is held where it now lives, ONE DAY,
     ONE COMPANY: each company's ratios are read against that company's own median (the survey's two companies, three men and twelve,
     are paid at two prices by design), then pooled */
  const coM = {}; rows.forEach(r => { (coM[r.company || '-'] = coM[r.company || '-'] || []).push(r.ratio); });
  Object.keys(coM).forEach(k => { coM[k] = med(coM[k]); }); const all0 = med(rows.map(r => r.ratio));
  rows.forEach(r => { const c = coM[r.company || '-']; if (c > 0) r.ratio = r.ratio / c * all0; });
  const m = med(rows.map(r => r.ratio)), mp = med(rows.map(r => r.pay)), by = {};
  rows.forEach(r => { (by[r.kind] = by[r.kind] || []).push(r); });
  const kinds = Object.keys(by).map(k => ({ k, x: med(by[k].map(r => r.ratio)) / m, walk: med(by[k].map(r => r.walk || 0)), pay: med(by[k].map(r => r.pay)), n: by[k].length }));
  const offBand = kinds.filter(K => (K.x < 0.75 || K.x > 1.33) && !(K.x > 1.33 && K.walk >= 0.5 && K.pay < mp));
  const p75 = q(rows.map(r => r.pay), 0.75), w75 = q(rows.map(r => r.worth), 0.75);
  const bigEasy = rows.filter(r => r.pay >= p75 && r.ratio > 1.5 * m && !((r.walk || 0) >= 0.4)), smallHard = rows.filter(r => r.worth >= w75 && r.ratio < 0.5 * m);
  const sk = {}; rows.forEach(r => { (sk[r.skulls] = sk[r.skulls] || []).push(r.ratio); }); const sk31 = med(sk[3] || [0]) / med(sk[1] || [1]);
  const fromDanger = rows.filter(r => r.from === 'danger').length / rows.length, same = rows.filter(r => r.read != null && r.read === r.worth).length / rows.length;
  return { rows: rows.length, m, kinds, offBand, bigEasy, smallHard, sk31, fromDanger, same, mid: [q(rows.map(r => r.ratio), 0.25), q(rows.map(r => r.ratio), 0.75)] };
}
const N = judge(survey(null));
ok('P2a every killing read paid from the danger read: ' + Math.round(N.fromDanger * 1000) / 10 + ' in 100 of ' + N.rows, N.fromDanger >= 0.99);
ok('P2b every kind inside one band (0.75 to 1.33 of the median ' + N.m.toFixed(2) + ' a hundred worth; the middle half ' + N.mid.map(x => x.toFixed(1)).join(' to ') + '): ' + N.kinds.map(K => K.k + ' x' + K.x.toFixed(2)).join(', '),
  !N.offBand.length, N.offBand.map(K => K.k + ' x' + K.x.toFixed(2) + ' walk ' + K.walk.toFixed(2)).join(' | '));
ok('P2c no big purse for an easy fight (' + N.bigEasy.length + '), no small purse for a hard one (' + N.smallHard.length + ')', !N.bigEasy.length && !N.smallHard.length,
  N.bigEasy.concat(N.smallHard).slice(0, 4).map(r => r.id + ' ' + r.pay + '/' + r.worth).join(' | '));
ok('P2d three skulls over one skull: x' + N.sk31.toFixed(2) + ' (Battle Brothers\' premium 1.0 to 1.3; was x2.4)', N.sk31 >= 1.0 && N.sk31 <= 1.3);
ok('P2e the danger paid is the danger met: ' + Math.round(N.same * 1000) / 10 + ' in 100 reads the same worth as a fresh roll of the fights', N.same >= 0.99);
const O = judge(survey('old'));
ok('P3 THE CAUSE PLANTED (the pay sized by the men): kinds off the band ' + O.offBand.length + ' (' + O.offBand.slice(0, 4).map(K => K.k + ' x' + K.x.toFixed(2)).join(', ') + '), three skulls x' + O.sk31.toFixed(2) + ': red',
  O.offBand.length > 0 && O.sk31 > 1.3);
try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) {}

/* P4 */
let card = null; try { const o = cp.execFileSync(process.execPath, [path.join(ROOT, 'tools/bohemia_jobs9_pay_picture.js')].concat(process.env.PAY_SHOT ? [process.env.PAY_SHOT] : []), { encoding: 'utf8', timeout: 600000 });
  card = JSON.parse(o.trim().split('\n').filter(l => /^\{/.test(l)).pop()); } catch (e) { card = { err: String(e.message).slice(0, 200) }; }
ok('P4 on his phone (rule 661, no purse line): ' + (card && card.town) + '\'s ' + (card && card.id) + ' says "' + (card && String(card.said || '').slice(0, 90)) + '" for ' + (card && card.shown) + ' batteries; nothing threw', !!card && card.ok === true && !(card.errs || []).length, JSON.stringify(card).slice(0, 300));
done();
