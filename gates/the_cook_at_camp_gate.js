/* THE COOK AT CAMP (CAMP SEVEN, 12/6/26; VAMILY rule 522(e): 'AT CAMP the cook butchers it faster (rule 515(b)'s camp, STAFF's cook)';
   Paolo 12/6: 'maybe getting meat takes an hour or something... maybe take it to camp'). WORLD 27 built the kill, the one-hour butcher
   and the meat that turns in a day (slices/bohemia_carcass.js, records/target/bb/carcass.json); this is the camp's cook's side.
   HOW BATTLE BROTHERS DOES IT (bb_all/1952, The Cook): 'The Cook makes sure that no provisions go to waste... Makes all Provisions last 3
   extra days'. Ours: her knives cut the hour, and at the fire she smokes what is turning into the wagon's food, which never spoils.
   ON THE DEMO HE PLAYS (the phone upright, real touches on the map), off any town's ground:
     B0 WITHOUT HER, THE HOUR: no cook; a real tap on a coyote kill: 60 minutes on the map's clock, the men's line
     B1 SHE CUTS IT: the cook hired; a real tap on a kill: 20 minutes on the clock (her row's butcher number, 60 x 0.333), its cuts in the
        stash, and she says it from her own mouth with her own face ('20 minutes, jefe...')
     B3 THE STRAW TRICK, ONCE (rule 535(a)): her first butchering for him she shows him the Ziploc and the straw, in her own words with
        her face; the next one she does not say it again
     B2 THE SACK TAKES THE HOUR: with the cook, a bundle of people (mystery meat) is still the men's hour; she does not touch it
     C1 TAKE IT TO CAMP: the cook hired, his men whole (the camp's clock stops at once), a kill at his feet and in the stash a turning beast
        cut, a fresh cut and a turning sack; MAKE CAMP: the kill is butchered where it lies (her 20 minutes run, the camp's clock stopped),
        the turning cut is gone and the wagon's food is up by the data's nights a cut, the fresh cut and the sack are still in the stash
     C2 THE CAMP SCREEN SAYS IT: her line at the top of the camp, her face (her look) and her words, nothing else said over it
     C3 A HURT CAMP KEEPS IT: his men hurt (the hours run), a cut with six and a half hours left: hours later it is not spoiled, she smoked it
     C4 WITHOUT HER AT CAMP, NOTHING: no cook, a turning cut, a camp: it is still in the stash, nobody smoked it
     R  nothing of the meat or the camp threw
   PLANTED (--plant; each must turn its own leg red): the cook's butcher number gone (B1), the cook's smoke number gone (C1).
   node gates/the_cook_at_camp_gate.js [--plant]   (about 3 minutes) */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = path.dirname(__dirname);
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const DATA = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/carcass.json'), 'utf8'));
const RET = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/retinue.json'), 'utf8')).followers.value;
const PLANT = process.argv.includes('--plant');
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
async function waitFor(fn, ms, every) { const t = Date.now(); while (Date.now() - t < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await sleep(every || 250); } return null; }
let pass = 0, fail = 0, d = null;
const legs = {}, errs = [];
function ok(name, good, why) { if (good) pass++; else fail++; const id = name.split(' ')[0]; legs[id] = legs[id] === false ? false : !!good; console.log('  ' + (good ? 'ok  ' : 'FAIL') + ' ' + name + (why ? '  [' + String(why).slice(0, 900) + ']' : '')); }

const HOUR = DATA.meat_stash.butcher_mins.value, NIGHTS = DATA.meat_stash.smoked.nights_a_cut.value, TURN = DATA.meat_stash.turning_h.value * 60;
const COOK = RET.find(r => r.id === 'cook'), HER = Math.round(HOUR * COOK.nums.butcher);
const settle = (p) => p.frames().find(x => /SETTLEMENT_SCREEN/.test(x.url()));
const CLEAN = () => { try { if (LOOP.open) loopClose(); } catch (e) {} try { if (window.CAMP && CAMP.on) campBreak('left'); } catch (e) {} try { if (window.MEET && MEET.up) MEET_DONE(false); } catch (e) {} try { contactClear(); } catch (e) {} try { HUNT = null; } catch (e) {} try { travelStop(); } catch (e) {} };
const WHOLE = () => { const KEY = 'bohemia.condition.v1', s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.men) { for (const k in s.men) { const m = s.men[k]; m.lostHp = 0; m.lostH = 0; m.lostB = 0; m.wound = null; } localStorage.setItem(KEY, JSON.stringify(s)); } };
const HURT = () => { const KEY = 'bohemia.condition.v1', s = JSON.parse(localStorage.getItem(KEY) || 'null') || { men: {}, dead: [] }; s.men = s.men || {}; s.dead = s.dead || [];
  BohemiaCondition.company().names.forEach(k => { s.men[k] = Object.assign(s.men[k] || {}, { shown: (s.men[k] && s.men[k].shown) || k, main: k === 'YOU', hpMax: 60, lostHp: 30, armHMax: 20, lostH: 10, armBMax: 80, lostB: 40, wound: null }); });
  localStorage.setItem(KEY, JSON.stringify(s)); const W = JSON.parse(localStorage.getItem('bohemia.supplies.v1') || '{}'); W.tape = 400; localStorage.setItem('bohemia.supplies.v1', JSON.stringify(W)); };
const lay = (a) => d.fr.evaluate((a) => { const b = []; for (let i = 0; i < a.n; i++) b.push(a.people ? { kind: 'brigand', beast: false } : { kind: a.kind, beast: true, hurt: 0 });
  let c = BohemiaCarcass.fightHome({ outcome: { dead: a.n, bodies: b, result: 'win', victory: true }, at: { gx: city.x, gy: city.y } });
  if (!c && a.people) { const L = BohemiaCarcass.state().list; c = L.filter(q => q.people).slice(-1)[0] || null; }   /* a fight of people only leaves the bundle and hands back nothing */
  return c ? { id: c.id, at: c.at, people: !!c.people } : null; }, a);

/* a real finger on the kill, by the box the file drew for it (WORLD's own way, gates/the_kill_goes_in_the_stash_gate.js) */
async function tapKill(id) {
  const fr = d.fr, p = d.page;
  await fr.evaluate(() => { try { camHold(); render(); } catch (e) {} }); await sleep(300);
  const box = await fr.evaluate((id) => { const H = BohemiaCarcass.hits(); for (const h of H) if (h.what.kill === id) return { x: h.x + h.w / 2, y: h.y + h.h / 2 }; return null; }, id);
  if (!box) return 'NOT DRAWN';
  const fb = await (await fr.frameElement()).boundingBox(), cr = await fr.evaluate(() => { const c = document.getElementById('cv') || document.querySelector('canvas'); const r = c.getBoundingClientRect(); return { x: r.x, y: r.y }; });
  await p.touchscreen.tap(fb.x + cr.x + box.x, fb.y + cr.y + box.y); await sleep(700);
  const t = await fr.evaluate(() => window.__CARCASS_TAP || null);
  return t && t.id === id ? 'a tap' : 'the finger did not reach it';
}
async function tapTake(kind, people) {
  const fr = d.fr;
  await fr.evaluate(CLEAN); await fr.evaluate(D.offTheTown);
  await fr.evaluate(() => { BohemiaCarcass.reset(); localStorage.setItem('bohemia.bag.v1', '[]'); });
  const c = await lay({ kind, n: 1, people });
  const t0 = await fr.evaluate(() => { const TEN = window.BohemiaMaterials && BohemiaMaterials.ten; window.__GATE_SAYS = [];
    if (TEN && !TEN.__gateSay) { const s0 = TEN.say; TEN.__gateSay = s0; TEN.say = function (o) { try { window.__GATE_SAYS.push({ id: o && o.id, look: o && o.who && o.who.look, name: o && o.who && o.who.name, tag: o && o.tag, line: o && o.line }); } catch (e) {} return s0.apply(this, arguments); }; }
    return T.day * 1440 + T.min; });
  const how = c ? await tapKill(c.id) : 'NO KILL';
  await sleep(500);
  return fr.evaluate((a) => { const L = BohemiaCarcass.last().taken.slice(-1)[0] || {}, sayer = (window.__GATE_SAYS || []).filter(x => x.id === 'cook:took:' + a.id)[0] || null;
    return { how: a.how, id: a.id, mins: L.mins, by: L.by || null, cuts: L.cuts | 0, line: L.line || '', clock: T.day * 1440 + T.min - a.t0, left: BohemiaCarcass.state().list.some(c => c.id === a.id),
      pack: (document.getElementById('packline') || {}).textContent || '', voice: sayer, says: (window.__GATE_SAYS || []).length, straw: (window.__GATE_SAYS || []).filter(x => x.id === 'cook:straw')[0] || null }; }, { id: c && c.id, how, t0 });
}
const HIRE = (on) => d.fr.evaluate((on) => { if (on) BohemiaCamp.hire('cook'); else BohemiaCamp.letGo('cook'); const p = BohemiaCamp.person('cook'); return { has: BohemiaCamp.has('cook'), look: p.look, name: p.name }; }, on);

async function legB1(tag, her) {
  await HIRE(true);
  const b1 = await tapTake('coyote', false);
  ok('B1' + tag + ' SHE CUTS IT: a real tap with the cook: ' + b1.mins + ' minutes on the clock (' + HER + ' wanted), ' + b1.cuts + ' cut(s) in the stash, her line from her own face',
    b1.how === 'a tap' && b1.mins === HER && b1.clock === HER && b1.by === 'cook' && b1.cuts >= 1 && !b1.left && new RegExp('^' + HER + " minutes, jefe\\. That's one cut of coyote in the stash\\.").test(b1.line) && !!b1.voice && b1.voice.look === her.look && b1.voice.name === String(her.name).toUpperCase() && b1.voice.line === b1.line,
    JSON.stringify(b1));
  if (tag) return;
  /* rule 535(a): the first time she butchers for him she shows him the straw trick, once, in her own words */
  const again = await d.fr.evaluate(() => { window.__GATE_SAYS = []; const c = BohemiaCarcass.fightHome({ outcome: { dead: 1, bodies: [{ kind: 'coyote', beast: true }], result: 'win', victory: true }, at: { gx: city.x, gy: city.y } });
    const took = c ? BohemiaCarcass.take(c.id) : false, L = BohemiaCarcass.last().taken.slice(-1)[0] || {}; return { took, by: L.by, straw: L.straw, says: window.__GATE_SAYS.map(x => x.id) }; });
  ok('B3 THE STRAW TRICK, ONCE (rule 535(a)): her first butchering for him, she shows him the Ziploc and the straw from her own face; the next one, not again',
    !!b1.straw && b1.straw.look === her.look && b1.straw.line === DATA.words.cook_straw && /Ziploc and a straw/.test(b1.straw.line) && again.took && again.by === 'cook' && !again.straw && again.says.indexOf('cook:straw') < 0,
    JSON.stringify({ first: b1.straw, again }));
}
async function campWith(opts) {
  const fr = d.fr, p = d.page;
  await fr.evaluate(CLEAN); await sleep(600); await fr.evaluate(D.offTheTown);
  if (opts.hurt) await fr.evaluate(HURT); else await fr.evaluate(WHOLE);
  await fr.evaluate((o) => { BohemiaCarcass.reset(); const C = BohemiaCarcass, b = [];
    (o.bag || []).forEach(x => { const it = C.cutItem(x.kind, x.label, 40); it.fresh = x.fresh; b.push(it); }); localStorage.setItem('bohemia.bag.v1', JSON.stringify(b));
    const W = JSON.parse(localStorage.getItem('bohemia.supplies.v1') || '{}'); W.food = 10; localStorage.setItem('bohemia.supplies.v1', JSON.stringify(W)); }, opts);
  const kill = opts.kill ? await lay({ kind: opts.kill, n: 1 }) : null;
  const before = await fr.evaluate(() => ({ clock: T.day * 1440 + T.min, food: (wagonGet() || {}).food | 0, camp: (BohemiaCarcass.last().camp || {}).at || null, smoked: (BohemiaCarcass.last().smoked || []).length, spoiled: BohemiaCarcass.last().spoiled | 0 }));
  const made = await fr.evaluate(() => BohemiaMapCamp.make());
  const done = await waitFor(() => fr.evaluate((o) => { const L = BohemiaCarcass.last(); if (!CAMP.on) return 'broke'; if (o.until === 'hours') return CAMP.hours >= 3 || (CAMP.whole && CAMP.hours >= 2) ? 'hours' : null;
    if (o.until === 'camp') return L.camp && L.camp.at !== o.camp ? 'camp' : null; return CAMP.whole && window.__CAMP_WHOLE && (window.__CAMP_WHOLE.ticks | 0) > 6 ? 'still' : null; }, Object.assign({ camp: before.camp }, opts)), 45000, 300);
  await sleep(800);
  const after = await fr.evaluate((k) => { const bag = JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]') || [], L = BohemiaCarcass.last();
    return { clock: T.day * 1440 + T.min, food: (wagonGet() || {}).food | 0, on: CAMP.on, whole: !!CAMP.whole, hours: CAMP.hours, killLeft: k ? BohemiaCarcass.state().list.some(c => c.id === k) : null,
      meat: bag.filter(x => x && x.kind === 'meat').map(x => ({ meat: x.meat, label: x.label, fresh: x.fresh })), camp: L.camp || null, smoked: (L.smoked || []).length, spoiled: L.spoiled | 0 }; }, kill && kill.id);
  const sf = settle(p);
  const said = sf ? await sf.evaluate(() => { const o = document.getElementById('campwarn'), f = o && o.querySelector('canvas.face');
    return { hook: window.__CAMP_SAID || null, on: !!o, kind: o ? o.dataset.kind : null, look: f ? f.dataset.look : null, text: o ? o.textContent : '' }; }).catch(e => ({ err: String(e) })) : null;
  return { made, done, before, after, said, kill };
}
async function legC1(tag, her) {
  await HIRE(true);
  const r = await campWith({ kill: 'coyote', until: 'camp', bag: [{ kind: 'meat', label: 'bighorn', fresh: 180 }, { kind: 'meat', label: 'elk', fresh: 1200 }, { kind: 'mystery', label: 'people', fresh: 180 }] });
  const A = r.after, smokedCut = !A.meat.some(x => x.meat === 'meat' && x.label === 'bighorn'), kept = A.meat.some(x => x.meat === 'meat' && x.label === 'elk' && x.fresh >= 1200 - HER) && A.meat.some(x => x.meat === 'mystery');
  const fromKill = A.meat.filter(x => x.meat === 'meat' && x.fresh === DATA.meat_stash.keep_h.value * 60).length;
  ok('C1' + tag + ' TAKE IT TO CAMP: the kill at his feet butchered where it lies (' + fromKill + ' fresh cut(s)), her ' + HER + ' minutes on a stopped camp\'s clock, the turning bighorn smoked: the wagon +' + (A.food - r.before.food) + ' nights; the fresh elk and the sack still in the stash',
    r.made && r.done === 'camp' && A.killLeft === false && fromKill >= 1 && A.clock - r.before.clock === HER && smokedCut && kept && A.food - r.before.food === NIGHTS && !!A.camp && A.camp.smoked === 1 && A.camp.took === 1,
    JSON.stringify(r));
  return r;
}

(async () => {
  console.log('\nTHE COOK AT CAMP (rule 522(e)): the demo, phone upright' + (PLANT ? ', WITH PLANTS' : ''));
  d = await D.open({ profile: 'phone_portrait', door: 180000, engage: true });
  d.page.on('pageerror', e => { const st = String(e && e.stack || '') + String(e && e.message || ''); if (/carcass|camp|SETTLEMENT|campCook|smoke|atCamp/i.test(st)) errs.push(String(e && e.message || e).slice(0, 160)); });
  const fr = d.fr, p = d.page;
  await waitFor(() => fr.evaluate(() => MODE === 'city' && typeof RESTORE_ANSWERED !== 'undefined' && RESTORE_ANSWERED && window.BohemiaCarcass && BohemiaCarcass.ready() && window.BohemiaCamp && BohemiaCamp.LOADED.read), 90000);

  /* ---------------- B0: without her, the hour ---------------- */
  const her = await HIRE(false);
  const b0 = await tapTake('coyote', false);
  ok('B0 WITHOUT HER, THE HOUR: a real tap, no cook: ' + b0.mins + ' minutes on the clock, the men\'s line',
    b0.how === 'a tap' && b0.mins === HOUR && b0.clock === HOUR && !b0.by && /^An hour with the knives\./.test(b0.line) && /^An hour with the knives\./.test(b0.pack), JSON.stringify(b0));
  await legB1('', her);
  const b2 = await tapTake('brigand', true);
  ok('B2 THE SACK TAKES THE HOUR: with the cook, the bundle of people is still the men\'s hour (' + b2.mins + ' min), not hers', b2.how === 'a tap' && b2.mins === HOUR && !b2.by && b2.cuts >= 1, JSON.stringify(b2));

  /* ---------------- C1, C2: take it to camp ---------------- */
  const c1 = await legC1('', her);
  const S = c1.said || {};
  ok('C2 THE CAMP SCREEN SAYS IT: her line at the top of the camp, her face (' + S.look + '), her words',
    !!S.hook && S.on && S.kind === 'said' && S.look === her.look && S.hook.look === her.look && new RegExp(HER + ' minutes, jefe').test(S.hook.line) && new RegExp('That bighorn was turning, so I smoked it\\. ' + NIGHTS + ' more nights of food in the wagon\\.').test(S.hook.line) && S.text.indexOf(S.hook.line) >= 0,
    JSON.stringify(S));

  /* ---------------- C3: a hurt camp keeps it ---------------- */
  const c3 = await campWith({ hurt: true, until: 'hours', bag: [{ kind: 'meat', label: 'bighorn', fresh: TURN + 30 }] });
  ok('C3 A HURT CAMP KEEPS IT: the hours run (' + c3.after.hours + '), the bighorn cut that had six and a half hours is not spoiled, she smoked it into the wagon',
    c3.made && c3.done === 'hours' && !c3.after.meat.some(x => x.label === 'bighorn') && c3.after.smoked === c3.before.smoked + 1 && c3.after.spoiled === c3.before.spoiled, JSON.stringify(c3.after) + ' ' + JSON.stringify(c3.before));

  /* ---------------- C4: without her at camp, nothing ---------------- */
  await fr.evaluate(CLEAN); await HIRE(false);
  const c4 = await campWith({ until: 'still', bag: [{ kind: 'meat', label: 'coyote', fresh: 180 }] });
  ok('C4 WITHOUT HER AT CAMP, NOTHING: no cook, the turning cut is still in the stash, nobody smoked it, the wagon the same',
    c4.made && c4.done === 'still' && c4.after.meat.some(x => x.label === 'coyote') && c4.after.smoked === c4.before.smoked && c4.after.food === c4.before.food, JSON.stringify(c4.after));

  /* ---------------- PLANTED ---------------- */
  if (PLANT) {
    console.log('\n--- PLANTED (each must go red) ---');
    const keep = { pass, fail, legs: Object.assign({}, legs) };
    delete legs.B1; delete legs.C1;
    await fr.evaluate(() => { const C = BohemiaCamp; window.__GATE_UN = { mult: C.mult, plus: C.plus };
      C.mult = function (k) { return k === 'butcher' ? 1 : window.__GATE_UN.mult(k); }; C.plus = function (k) { return k === 'smoke' ? 0 : window.__GATE_UN.plus(k); }; });
    await legB1(' [planted]', her); await legC1(' [planted]', her);
    const caught = { B1: legs.B1 === false, C1: legs.C1 === false };
    pass = keep.pass; fail = keep.fail; Object.assign(legs, keep.legs);
    await fr.evaluate(() => { const C = BohemiaCamp, U = window.__GATE_UN; C.mult = U.mult; C.plus = U.plus; });
    ok('PLANTS every planted defect turned its leg red', caught.B1 && caught.C1, JSON.stringify(caught));
  }
  await fr.evaluate(CLEAN); await HIRE(false);
  ok('R nothing of the meat or the camp threw', errs.length === 0, errs.slice(0, 4).join(' | '));
  console.log('\nTHE COOK AT CAMP: ' + pass + ' passed, ' + fail + ' failed');
  try { await d.close(); } catch (e) {}
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); try { d && d.close(); } catch (x) {} process.exit(2); });
