/* THE TAKE IS THE HOURS, THE HEAT AND THE ROOM (HARVEST THREE, 12/15/26; VAMILY rule 655 with (b)(c)(e)(f), ask row 1218).
   PAOLO 12/15: 'how come i can harvest some people but not all'. MEASURED BEFORE on his late save, ten men down: THEM TOO put three
   40 kg sacks in the bag (120 of their 245 kg); the rest went nowhere and nothing said so (carcass.json people.stash.most = 3; a beast's
   meat_stash.most = 3 the same). Record: records/BOHEMIA_HARVEST_THREE_NO_FLAT_CAP_12_15_26.md.
   THE NUMBERS (node, the files a modder edits read through the engine the end screen reads):
     N1 NO FLAT CAP IN THE DATA: carcass.json's meat_stash and people.stash carry no 'most', harvest.json's work no 'most_cuts'
     N2 NO FLAT CAP IN THE CODE: the harvest's engine and the map's carcass read none of them (comments aside)
     N3 TEN MEN GIVE TEN MEN'S MEAT when the hours and the room allow: a company with a butcher, a hunter and a roll, room to spare, a
        night: all ten opened, every kilo of them (ten times a man's meat) in sacks of about the sack's kilos; a bison the same, every cut
        its meat makes, every kilo in one
     N4 THE HOURS GROW WITH EVERY BODY: the same men on one, five and ten bodies take longer each time; one man alone on ten far longer
        than twelve men
     N5 THE TAKE SHRINKS ONLY BY THE HOURS, THE HEAT AND THE ROOM, AND SAYS WHY: one man alone by day (the heat turns what he cannot
        reach), a bag with room for three sacks, his own FEWER: each time what he takes plus what the heat took plus what the room left
        plus what he chose to leave is every one of them (nothing vanishes unsaid), each count has its own line in the words file
     N6 A BODY THAT GIVES NOTHING IS SAID WHY: every kind the bestiary says gives no meat has a reason, and every reason a man's line
   ON THE END SCREEN ALONE (the three glasses: the phone upright, sideways, the 1920 x 1080 laptop; screen law 17):
     N7 THE BUTTON AND THE CARD: ten men and a kid and a machine dead: HARVEST says the bodies, the kilos (the engine's), the hours and
        what fits, every line whole; the card asks 'And them?' from a face, THEM TOO and LEAVE THEM, the count and the kilos; NO MEAT and
        WHY? makes a man say why; START and every row inside the glass, the man's line clear of the faces
   HIS LATE SAVE (the phone upright, a road fight against ten men won, HARVEST tapped where it is drawn):
     N8 TEN MEN, ROOM FOR ALL: the bag gets every sack the card said, ten men's meat to the kilo; the clock moved the fight and the hours
     N9 TEN MEN, A BAG WITH ROOM FOR THREE: the card's man says 'We leave 6 of them. No room in the cart.' (the count his); three sacks
        go in the bag; the six he left stay under the tarp on the map, their kilos, never gone
     N10 THE MEAT HE CARRIES RIDES THROUGH THE NEXT FIGHT: the first fight's sacks are all in the bag after the second, each its minutes
        less the clock (MEASURED BEFORE: the end screen's LEAVE deleted every 'fresh', its new-loot mark, which is a cut's clock, so the
        map threw all his meat in the ditch at its next hour)
     R  nothing threw
   PLANTED (--plant=X, each must turn its leg red): cap (the engine holds the sacks at three: N3), data (meat_stash.most back in
   the file: N1), flat (the hours do not grow with the bodies: N4), silent (what is left is not counted: N5), why (a reason line taken out:
   N6), tarp (the map takes the tarp off whole: N9), leave (the end screen's LEAVE wipes the meat's clock: N10).
   node gates/the_take_is_the_hours_the_heat_and_the_room_gate.js [--plant=cap|data|flat|silent|why|tarp|leave] [--quick] [--game]   (--quick: N1 to N7; --game: N8 to N10) */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = path.dirname(__dirname);
const PLANT = ((process.argv.find(a => a.startsWith('--plant=')) || '').split('=')[1]) || '';
const QUICK = process.argv.includes('--quick');
let pass = 0, fail = 0; const errs = [];
function ok(name, good, why) { if (good) pass++; else fail++; console.log('  ' + (good ? 'ok  ' : 'FAIL') + ' ' + name + (why ? '  [' + String(why).slice(0, 700) + ']' : '')); }
const wait = (ms) => new Promise(r => setTimeout(r, ms));
async function waitFor(fn, ms, every) { const t = Date.now(); while (Date.now() - t < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await wait(every || 200); } return null; }
const J = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const V = (o) => (o && typeof o === 'object' && 'value' in o && !Array.isArray(o)) ? o.value : o;
const strip = (t) => t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"\\])\/\/[^\n]*/g, '$1');

/* the engine with a planted fault, when asked */
function engine() {
  const key = require.resolve(path.join(ROOT, 'engine/bohemia_harvest.js')); delete require.cache[key];
  const HV = require(key);
  if (PLANT === 'cap') { const W0 = HV.work; HV.work = function () { const r = W0.apply(this, arguments); if (r && r.themSacks > 3) { r.themSacks = 3; r.sackKgs = r.sackKgs.slice(0, 3); r.themKg = r.sackKgs.reduce((a, b) => a + b, 0); } return r; };
    const B0 = HV.beastGoods; HV.beastGoods = function () { const g = B0.apply(this, arguments); g.cuts = g.cuts.slice(0, 3); return g; }; }
  if (PLANT === 'flat') { const W0 = HV.work; HV.work = function () { const r = W0.apply(this, arguments); if (r && r.mins > 0) r.mins = 60; return r; }; }
  if (PLANT === 'silent') { const W0 = HV.work; HV.work = function () { const r = W0.apply(this, arguments); if (r && r.left) r.left = { cuts: { room: 0, heat: 0, chose: 0 }, them: { room: 0, heat: 0, chose: 0 } }; return r; }; }
  return HV;
}

function numbers() {
  console.log('\n-- the numbers --');
  const HV = engine(), K = require(path.join(ROOT, 'engine/bohemia_field_kit.js'));
  const C = J('records/target/bb/carcass.json'), H = J('records/target/bb/harvest.json'), F = J('records/target/bb/field_kit.json');
  if (PLANT === 'data') C.meat_stash.most = { value: 3 };
  if (PLANT === 'why') delete H.words.why_kids;
  /* N1 */
  const dataCaps = [];
  if (C.meat_stash && 'most' in C.meat_stash) dataCaps.push('carcass.json meat_stash.most');
  if (C.people && C.people.stash && 'most' in C.people.stash) dataCaps.push('carcass.json people.stash.most');
  if (H.work && 'most_cuts' in H.work) dataCaps.push('harvest.json work.most_cuts');
  ok('N1 NO FLAT CAP IN THE DATA: ' + (dataCaps.length ? 'FOUND ' + dataCaps.join(', ') : 'meat_stash, people.stash and work carry none'), dataCaps.length === 0);
  /* N2 */
  const codeCaps = [];
  [['engine/bohemia_harvest.js'], ['slices/bohemia_carcass.js']].forEach(([f]) => { const t = strip(fs.readFileSync(path.join(ROOT, f), 'utf8'));
    [/['"](meat_stash|people\.stash)\.most['"]/, /most_cuts/, /\bM\.most\b/, /people_each/].forEach(re => { const m = re.exec(t); if (m) codeCaps.push(f + ': ' + m[0]); }); });
  ok('N2 NO FLAT CAP IN THE CODE: ' + (codeCaps.length ? 'READS ' + codeCaps.join(', ') : 'the engine and the map read no cap'), codeCaps.length === 0);
  /* the company and the dead */
  const crew = (n, bgs) => Array.from({ length: n }, (_, i) => ({ name: i ? 'M' + i : 'YOU', main: !i, background: (bgs || [])[i] || 'daytaler' }));
  const men = (n) => Array.from({ length: n }, () => ({ kind: 'brigand_thug', dead: true }));
  const roll = () => [K.newKit(F, 'roll', { seed: 1 })];
  const each = V(C.people.kg_a_man) * V(C.people.meat_share), kgc = V(C.people.stash.kg_a_cut);
  const run = (bodies, cr, o) => { o = o || {}; const P = HV.plan(bodies, C, H, { crew: cr, seed: 11 }); const W = HV.work(P, C, H, Object.assign({ crew: cr, kits: o.kits || [], K, F, room: o.room == null ? 99 : o.room, seed: 7, night: !!o.night }, o.spoil === false ? { spoil: false } : {}, o.them != null ? { them: o.them } : {}, o.on != null ? { on: o.on } : {}));
    if (W) { P.work = W; W.fit = HV.fit(P, W.roomEff, true); } return { P, W }; };
  /* N3 */
  const big = crew(12, ['', 'butcher', 'hunter']), t10 = run(men(10), big, { kits: roll(), night: true });
  const w = t10.W, sackSum = (w.sackKgs || []).reduce((a, b) => a + b, 0), want10 = Math.round(10 * each);
  const bis = HV.plan([{ kind: 'ancient_bison', beast: true, dead: true }], C, H, { crew: big }), bisMeat = Math.round(V(C.kinds.ancient_bison.kg) * V(C.meat_share));
  const bisSum = bis.beasts.cuts.reduce((a, c) => a + c.kg, 0), bisWant = Math.ceil(bisMeat / V(C.meat_stash.kg_a_cut) - 1e-9);
  ok('N3 TEN MEN GIVE TEN MEN\'S MEAT: ten men, twelve of his with a butcher, a hunter and a roll, room to spare, a night: ' + w.them + ' of ' + w.themAll + ' opened, ' + w.themKg + ' kg (ten men\'s meat ' + want10 + ') in ' + w.themSacks + ' sacks ' + JSON.stringify(w.sackKgs) + ', ' + w.fit.sacks + ' in the bag, ' + (w.mins / 60).toFixed(1) + ' h; a bison: ' + bis.beasts.cuts.length + ' cuts (its meat ' + bisMeat + ' kg wants ' + bisWant + '), ' + bisSum + ' kg in them',
    w.them === 10 && Math.abs(w.themKg - want10) <= 1 && Math.abs(sackSum - want10) <= 1 && w.themSacks === Math.ceil(want10 / kgc - 1e-9) && w.sackKgs.every(k => k <= kgc) && w.fit.sacks === w.themSacks &&
    bis.beasts.cuts.length === bisWant && Math.abs(bisSum - bisMeat) <= 1 && bis.beasts.cuts.every(c => c.kg <= V(C.meat_stash.kg_a_cut)));
  /* N4 */
  const m1 = run(men(1), big, { night: true }).W.mins, m5 = run(men(5), big, { night: true }).W.mins, m10 = run(men(10), big, { night: true }).W.mins;
  const alone = run(men(10), crew(1), { night: true, spoil: false }).W, twelve = run(men(10), crew(12), { night: true }).W;
  ok('N4 THE HOURS GROW WITH EVERY BODY: twelve men on one body ' + m1 + ' min, five ' + m5 + ', ten ' + m10 + '; one man alone on ten (as far as the night lets him) ' + (alone.mins / 60).toFixed(1) + ' h, twelve green men ' + (twelve.mins / 60).toFixed(1) + ' h',
    m1 > 0 && m1 < m5 && m5 < m10 && alone.mins > twelve.mins);
  /* N5 */
  const sum = (x) => x.W.them + x.W.left.them.room + x.W.left.them.heat + x.W.left.them.chose;
  const solo = run(men(10), crew(1)), room3 = run(men(10), big, { kits: roll(), night: true, room: 3 }), mine = run(men(10), big, { kits: roll(), night: true, them: 4 });
  const words = H.words, lines = ['left_heat', 'left_room', 'left_chose', 'left_room_heat'].every(k => typeof words[k] === 'string' && /\{what\}/.test(words[k]));
  const hogs = run([{ kind: 'feral_hog', beast: true, dead: true }, { kind: 'feral_hog', beast: true, dead: true }, { kind: 'feral_hog', beast: true, dead: true }], crew(1)).W;
  const cutSum = hogs.take + hogs.eat + hogs.left.cuts.room + hogs.left.cuts.heat + hogs.left.cuts.chose;
  ok('N5 THE TAKE SHRINKS ONLY BY THE HOURS, THE HEAT AND THE ROOM, AND SAYS WHY: one man alone by day: ' + solo.W.them + ' opened, the heat ' + solo.W.left.them.heat + ' (' + (solo.W.limitMin / 60).toFixed(1) + ' h unopened turns one); room for three sacks: ' + room3.W.them + ' opened (' + room3.W.themSacks + ' sacks), the room left ' + room3.W.left.them.room + '; his FEWER at four: ' + mine.W.them + ', he left ' + mine.W.left.them.chose + '; each adds to ten: ' + [sum(solo), sum(room3), sum(mine)].join(', ') + '; three hogs alone: ' + hogs.take + ' cuts of ' + hogs.all + ', the heat ' + hogs.left.cuts.heat + ' (adds to ' + cutSum + '); the lines ' + lines,
    solo.W.them >= 1 && solo.W.them < 10 && solo.W.left.them.heat === 10 - solo.W.them && room3.W.themSacks <= 3 && room3.W.them < 10 && room3.W.left.them.room === 10 - room3.W.them && mine.W.them === 4 && mine.W.left.them.chose === 6 &&
    sum(solo) === 10 && sum(room3) === 10 && sum(mine) === 10 && hogs.left.cuts.heat > 0 && cutSum === hogs.all && lines);
  /* N6 */
  const noMeat = V(C.people.no_meat) || [], WHY = C.people.no_meat_why || {}, reasons = Object.keys(WHY).filter(k => k !== '_about');
  const orphan = noMeat.filter(k => !reasons.some(r => (WHY[r] || []).indexOf(k) >= 0)), mute = reasons.filter(r => !(typeof words['why_' + r] === 'string' && words['why_' + r].length > 4));
  ok('N6 A BODY THAT GIVES NOTHING IS SAID WHY: ' + noMeat.length + ' kinds give no meat, ' + reasons.length + ' reasons (' + reasons.map(r => r + ': "' + words['why_' + r] + '"').join(' ') + ')' + (orphan.length ? '; NO REASON: ' + orphan.join(', ') : '') + (mute.length ? '; NO LINE: ' + mute.join(', ') : ''),
    noMeat.length > 0 && !orphan.length && !mute.length);
}

const D = () => require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
async function bench(profile) {
  console.log('\n-- the end screen alone, ' + profile + ' --');
  const d = await D().open({ file: 'BOHEMIA_SPOILS_SCREEN.html', bare: true, profile });
  const p = d.page; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  try {
    await p.waitForFunction(() => window.BohemiaSpoilsScreen && BohemiaSpoilsScreen.state.ready && window.__HARVEST && __HARVEST.data && __HARVEST.kit, null, { timeout: 60000 });
    await p.evaluate(() => { localStorage.removeItem('bohemia.carcass.v2'); localStorage.removeItem('bohemia.bag.v1');
      const F = JSON.parse(JSON.stringify(BohemiaSpoilsScreen.SAMPLE)); F.spoils.recap.head = ''; F.spoils.recap.call = null; F.result = 'won'; F.crew.forEach(m => { m.down = false; m.dead = false; });
      F.spoils.bodies = []; for (let i = 0; i < 10; i++) F.spoils.bodies.push({ kind: 'brigand_thug', dead: true, name: 'THUG' });
      F.spoils.bodies.push({ kind: 'kids_horn', dead: true }, { kind: 'oo_patrol', dead: true, machine: true });
      BohemiaSpoilsScreen.open({ fight: F, seed: 9, seq: 4242 }); });
    await waitFor(() => p.evaluate(() => document.documentElement.classList.contains('sp-live')), 8000); await wait(900);
    const b = await p.evaluate(() => { const e = document.getElementById('harvest'), w = BohemiaSpoilsScreen.harvestState().work || {}, sm = [...e.querySelectorAll('small')].filter(x => !x.hidden);
      return { text: e.innerText.replace(/\n/g, ' | '), kg: +e.dataset.kg || 0, them: w.them, mins: w.mins, whole: sm.every(x => x.scrollWidth <= x.clientWidth + 1), inGlass: (() => { const r = e.getBoundingClientRect(); return r.bottom <= innerHeight + 1 && r.right <= innerWidth + 1 && r.top >= 0; })() }; });
    await p.click('#harvest'); await wait(700);
    const c = await p.evaluate(() => { const box = (id) => { const e = document.getElementById(id); if (!e) return null; const r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; };
      const inG = (q) => q && q.l >= -1 && q.t >= -1 && q.r <= innerWidth + 1 && q.b <= innerHeight + 1;
      const hit = (a, c) => a && c && a.l < c.r && c.l < a.r && a.t < c.b && c.t < a.b;
      const W = BohemiaSpoilsScreen.harvestState().work, w = __HARVEST.data.words, T = W.left.them, tw = (n) => n === 1 ? w.one_them : w.n_them.replace('{n}', n), cap = (t) => t.replace(/(^|[.!?] )([a-z])/g, (_, a, b) => a + b.toUpperCase());
      const want = T.room && T.heat ? null : T.heat ? cap(w.left_heat.replace('{what}', tw(T.heat))) : T.room ? cap(w.left_room.replace('{what}', tw(T.room))) : w.ask_people;   /* what is left leads; else the quiet ask */
      return { want, line: document.getElementById('hvcline').textContent, who: document.getElementById('hvcwho').textContent, face: !!document.querySelector('#hvcsay canvas'), them: !!document.getElementById('hvthem') && !!document.getElementById('hvthemleave'),
        count: (document.getElementById('hvthemrow') || {}).innerText, none: (document.getElementById('hvnone') || {}).innerText, go: inG(box('hvgo')), not: inG(box('hvnot')), card: inG(box('hvcard')),
        sayClear: !hit(box('hvcsay'), box('hvfaces')) && !hit(box('hvcsay'), box('hvrows')) && !hit(box('hvcsay'), box('hvbtns')) };
    });
    await p.click('#hvwhy'); await wait(400);
    const why = await p.evaluate(() => ({ who: document.getElementById('hvcwho').textContent, line: document.getElementById('hvcline').textContent, W: __HARVEST.data.words }));
    const shots = process.env.HARVEST_THREE_SHOTS; if (shots) { fs.mkdirSync(shots, { recursive: true }); await p.screenshot({ path: path.join(shots, 'bench_' + profile + '.png') }); }
    const kgOk = new RegExp('\\b' + b.kg + ' KG').test(b.text);
    ok('N7 ' + profile + ' THE BUTTON AND THE CARD: HARVEST "' + b.text + '" (every line whole ' + b.whole + ', on the glass ' + b.inGlass + '); the card: ' + c.who + ' "' + c.line + '" (wanted "' + c.want + '"), THEM ' + JSON.stringify(c.count) + ', NO MEAT ' + JSON.stringify(c.none) + '; START on the glass ' + c.go + ', the man\'s line clear ' + c.sayClear + '; WHY? ' + why.who + ' "' + why.line + '"',
      /10 BODIES/.test(b.text) && kgOk && b.kg > 0 && /\d+ H|MIN/.test(b.text) && /FIT/.test(b.text) && b.whole && b.inGlass && c.face && !!c.want && c.line === c.want && c.them && /OF 10/.test(c.count || '') && /2/.test(c.none || '') &&
      c.go && c.not && c.sayClear && why.line.indexOf(why.W.why_kids) >= 0 && why.line.indexOf(why.W.why_machine) >= 0 && !!why.who);
  } catch (e) { ok('BENCH ' + profile + ' ran', false, e && e.message); }
  await d.close();
}

async function game() {
  console.log('\n-- his late save, ten men on the road --');
  const L = require(path.join(ROOT, 'tools/bohemia_save_one_late_fight.js'));
  const mapRead = (d) => d.fr.evaluate(() => { const C = window.BohemiaCarcass, bag = JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]');
    return { min: (T.day | 0) * 1440 + (T.min | 0), sacks: bag.filter(x => x && x.meat === 'mystery').map(x => x.kg), keeps: bag.filter(x => x && x.meat === 'mystery').map(x => x.fresh), slots: bag.length, tarps: C ? C.state().list.filter(c => c.people).map(c => ({ id: c.id, kg: (c.goods[0] || {}).kg | 0 })) : null }; });
  const fight = async (d, fill) => {
    await d.fr.evaluate(L.D.offTheTown).catch(() => null);
    if (fill != null) await d.fr.evaluate((left) => { const cap = (window.BohemiaCamp && BohemiaCamp.stashSlots && BohemiaCamp.stashSlots()) || 36, b = JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]'); while (b.length < cap - left) b.push({ id: 'knife', kind: 'weapon', cls: 'dagger', name: 'a knife', base: 40, keep: true }); localStorage.setItem('bohemia.bag.v1', JSON.stringify(b)); }, fill);
    await d.fr.evaluate(() => { const w = roadWhere(), roster = []; for (let i = 0; i < 10; i++) roster.push({ arch: 'bandit' });
      return !!cityHandOver({ type: 'BOHEMIA_CITY_ENCOUNTER', label: 'the road crew', faction: null, draft: true, roster, party: { faction: 'brigands', count: 10, days: 1, comes: true, difficulty: 0 }, street: true, why: 'road:harvest-three-gate', at: { gx: w[0] | 0, gy: w[1] | 0 }, __met: true }); });
    const ff = await L.boardOn(d, 120000); if (!ff) throw new Error('no fight board');
    await ff.evaluate(() => { try { T && T.min != null; } catch (e) {} });
    const at = await mapRead(d);
    await L.startLine(ff); await wait(500); await L.win(ff); if (!await L.toSpoils(d)) throw new Error('no end screen');
    const sp = L.spoilsFrame(d);
    await waitFor(() => sp.evaluate(() => document.documentElement.classList.contains('sp-live') && !document.getElementById('harvest').hidden), 15000); await wait(800);
    if (PLANT === 'leave') await sp.evaluate(() => { const S0 = Storage.prototype.setItem; Storage.prototype.setItem = function (k, v) { if (k === 'bohemia.bag.v1') { try { const b = JSON.parse(v); b.forEach(it => { if (it) delete it.fresh; }); v = JSON.stringify(b); } catch (e) {} } return S0.call(this, k, v); }; });   /* the old LEAVE: the new mark wipes the meat's clock as the bag is written */
    const fh = await d.page.$('iframe[src*="SPOILS"]'), fb = await fh.boundingBox();
    const tap = async (sel) => { const r = await sp.evaluate((sel) => { const q = document.querySelector(sel).getBoundingClientRect(); return [q.x + q.width / 2, q.y + q.height / 2]; }, sel); await d.page.mouse.click(fb.x + r[0], fb.y + r[1]); };
    const btn = await sp.evaluate(() => document.getElementById('harvest').innerText.replace(/\n/g, ' | '));
    await tap('#harvest'); await waitFor(() => sp.evaluate(() => BohemiaSpoilsScreen.harvestState().planning), 5000); await wait(400);
    const card = await sp.evaluate(() => { const w = BohemiaSpoilsScreen.harvestState().work; return { line: document.getElementById('hvcline').textContent, them: w.them, all: w.themAll, kg: w.themKg, sacks: w.themSacks, kgs: w.sackKgs, mins: w.mins, left: w.left.them, each: BohemiaSpoilsScreen.harvestState().plan.men.each, words: __HARVEST.data.words }; });
    await tap('#hvgo');
    await waitFor(() => sp.evaluate(() => BohemiaSpoilsScreen.harvestState().done), 30000);
    const end = await sp.evaluate(() => { const h = BohemiaSpoilsScreen.harvestState(); return { mins: h.mins, fit: h.fit, strip: document.getElementById('said').textContent }; });
    if (PLANT === 'tarp') await d.fr.evaluate(() => { const C = window.BohemiaCarcass; window.__TARP_PLANT = setInterval(() => { try { const L0 = C.state().list; for (let i = L0.length - 1; i >= 0; i--) if (L0[i].people) L0.splice(i, 1); } catch (e) {} }, 50); });
    const hours = await d.page.evaluate(() => (NF.over && NF.over.hours) || 0);
    await L.leave(d);
    await waitFor(() => d.page.evaluate(() => !localStorage.getItem('bohemia.fight.start.v1')), 40000, 300); await wait(2500);
    if (PLANT === 'tarp') await d.fr.evaluate(() => clearInterval(window.__TARP_PLANT));
    const after = await mapRead(d);
    return { btn, card, end, at, after, hours };
  };
  const d = await L.late('phone_portrait');
  d.page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  try {
    const a = await fight(d, null), newS = a.after.sacks.slice(a.at.sacks.length), kgIn = newS.reduce((x, y) => x + y, 0), moved = a.after.min - a.at.min;
    ok('N8 TEN MEN, ROOM FOR ALL: HARVEST "' + a.btn + '"; the card ' + a.card.them + ' of ' + a.card.all + ', ' + a.card.kg + ' kg in ' + a.card.sacks + ' sacks; the bag got ' + newS.length + ' sacks, ' + kgIn + ' kg; the clock moved ' + moved + ' min (the fight ' + Math.round(a.hours * 60) + ' + the harvest ' + a.end.mins + '); the strip "' + a.end.strip + '"',
      a.card.all === 10 && newS.length === a.card.sacks && Math.abs(kgIn - a.card.kg) <= 1 && a.card.kg === Math.round(a.card.them * a.card.each) && a.card.them + a.card.left.heat === 10 && (a.card.them === 10 || a.end.strip.indexOf('sun') >= 0) && moved === Math.round(a.hours * 60) + a.end.mins);
    const b = await fight(d, 3), newB = b.after.sacks.slice(b.at.sacks.length), movedB = b.after.min - b.at.min, oldKept = b.at.keeps.filter(f => b.after.keeps.some(g => Math.abs(g - (f - movedB)) <= 1)).length, leftN = b.card.left.room, tarp = b.after.tarps.slice(-1)[0], tarpWant = Math.round(leftN * b.card.each);
    const said = b.card.words.left_room.replace('{what}', b.card.words.n_them.replace('{n}', leftN));
    ok('N9 TEN MEN, ROOM FOR THREE: the card\'s man "' + b.card.line + '"; ' + b.card.them + ' opened, ' + newB.length + ' sacks in the bag (the bag ' + b.at.slots + ' slots with ' + b.at.sacks.length + ' sacks before, ' + b.after.slots + ' with ' + b.after.sacks.length + ' after; the end screen fit ' + JSON.stringify(b.end.fit) + '); ' + leftN + ' left under the tarp on the map: ' + JSON.stringify(tarp) + ' (' + tarpWant + ' kg wanted); the strip "' + b.end.strip + '"',
      leftN > 0 && b.card.line === said && newB.length <= 3 && newB.length === b.end.fit.sacks && !!tarp && Math.abs(tarp.kg - tarpWant) <= 2 && b.end.strip.indexOf(said) >= 0);
    ok('N10 THE MEAT HE CARRIES RIDES THROUGH THE NEXT FIGHT: the ' + b.at.keeps.length + ' sacks from the first fight ' + JSON.stringify(b.at.keeps) + ' after the second (the clock moved ' + movedB + ' min): ' + oldKept + ' still in the bag, each its minutes less the clock ' + JSON.stringify(b.after.keeps),
      b.at.keeps.length >= 1 && oldKept === b.at.keeps.length && b.after.sacks.length === b.at.sacks.length + newB.length);
  } catch (e) { ok('GAME ran', false, e && e.message); }
  await d.close();
}

(async () => {
  console.log('\nTHE TAKE IS THE HOURS, THE HEAT AND THE ROOM (rule 655, ask row 1218)' + (PLANT ? ', PLANTED: ' + PLANT : ''));
  try { numbers(); } catch (e) { ok('NUMBERS ran', false, e && e.stack); }
  if ((!PLANT || PLANT === 'why') && !process.argv.includes('--game')) for (const pr of ['phone_portrait', 'phone_landscape', 'widescreen']) await bench(pr);
  if (!QUICK && (!PLANT || PLANT === 'tarp' || PLANT === 'leave')) await game();
  ok('R nothing threw', errs.length === 0, errs.slice(0, 3).join(' | '));
  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
