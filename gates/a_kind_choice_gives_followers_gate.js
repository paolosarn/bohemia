#!/usr/bin/env node
/* ============================================================================
   A KIND CHOICE GIVES FOLLOWERS (JOBS 8 12/6, VAMILY rule 538, Paolo 12/6: 'there's some options like, if you let people not give the
   stuff that they want to give you or something, it says they will hear it or something. What an awkward fucking way to phrase it. We
   need to change that. But even then, when it's they will hear it, and then I click it, I don't get more followers. Like that, I thought
   that was the whole fucking point.'). Research and design: records/BOHEMIA_JOBS_EIGHT_A_KIND_CHOICE_GIVES_FOLLOWERS_12_6_26.md.

   NODE ONLY (seconds): the road's own module (slices/bohemia_road_events.js), the places' (slices/bohemia_place_visits.js) and the renown
   engine (engine/bohemia_renown.js) run whole in a sandbox; every road event is fired and EVERY choice on its card is pressed (the card's
   own button, its own chip read off the button), every place visit's every choice is chosen.
     K1 NO CHIP SAYS 'THEY WILL HEAR': not one chip the bench drew, and not one line of the game's code or data
     K2 THE ROAD: every choice whose chip names FOLLOWERS moves the company's count by exactly that number, and the result line carries
        the chip's own words ('+12 FOLLOWERS · CARAVANS LIKE YOU'); every press that moved the count says so in its result
     K3 THE PLACES: the same for every place visit's choice
     K4 KIND GIVES, CRUEL TAKES: a favor's chip and a small help's are +, a cruel act's are -, walking on names no followers and says LESS
     K5 THE ROAD IS NOT A JOB: no mood reaches the job's settle (carrying the sick man cost a poorly done job's -25); the town's bar moves
        through the relations-only door, once a mood
     K6 THE SIZE: renown.json heard is Battle Brothers' relation acts x0.8, walking on 0, an attack 0; a favor between a tenth and a half
        of a job done (rule 523(g)); the engine's first-frame copy is the file's
     K7 THE MINSTREL: with the camp's 15 percent the chip and the press still agree (the paid number on both)
     K8 A SIDE QUEST'S GOOD ENDING pays a job done's followers; a cruel ending its row
     K9 A JOB'S OWN STEP pays no heard followers (the town still moves); a talk choice inside a job says them on its chip (the job module)
     K10 KEYED ONCE A PRESS: the same press twice pays once
     K11 PLANTED: the pay stripped, the old chip back, the road back on the job's settle: each turns its leg red

     node gates/a_kind_choice_gives_followers_gate.js
   ============================================================================ */
'use strict';
const path = require('path');
const fs = require('fs');
const vm = require('vm');
const ROOT = path.dirname(__dirname);
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 700) + ']' : '')); };
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const EVD = JSON.parse(read('records/target/BOHEMIA_ROAD_EVENTS.json'));
const RP = JSON.parse(read('records/target/bb/real_places.json'));
const RN = JSON.parse(read('records/target/bb/renown.json'));
const REL = JSON.parse(read('records/target/bb/relations.json'));
const SRC = { road: read('slices/bohemia_road_events.js'), visits: read('slices/bohemia_place_visits.js'), renown: read('engine/bohemia_renown.js') };
const CITY = read('slices/BOHEMIA_CITY_WORLD.html');
const BASES = JSON.parse((/var CT_BASES_BAKED = (\{[^\n]*\});/.exec(CITY) || [0, '{}'])[1]);
const FOLLOW = /([+-]\d+) FOLLOWERS/;
const unesc = (s) => String(s).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');

/* one sandbox: the renown engine, the road, the places, over a valley of the baked bases with the crew at Caravans' door */
function bench(src, opt) {
  opt = opt || {};
  const store = {}, els = [], calls = { hear: [], settle: [] };
  let perf = 0;
  function El(tag) { this.tagName = tag; this.style = {}; this.attrs = {}; this.kids = []; this.on = {}; this.innerHTML = ''; this.className = ''; this.disabled = false; this.q = {}; }
  El.prototype = { setAttribute(k, v) { this.attrs[k] = String(v); }, getAttribute(k) { return this.attrs[k]; }, appendChild(c) { this.kids.push(c); return c; }, remove() { this.gone = true; },
    addEventListener(t, f) { (this.on[t] = this.on[t] || []).push(f); }, removeEventListener() {}, querySelector(sel) { return this.q[sel] || (this.q[sel] = new El(sel)); }, querySelectorAll() { return []; },
    getContext() { return null; }, getBoundingClientRect() { return { left: 0, top: 0, width: 0, height: 0 }; } };
  const doc = { createElement: (t) => { const e = new El(t); els.push(e); return e; }, body: { appendChild() {} }, head: { appendChild() {} }, getElementById: () => null, addEventListener() {}, removeEventListener() {} };
  const win = {
    navigator: {}, document: doc, performance: { now: () => perf }, innerWidth: 390, innerHeight: 844, addEventListener() {}, setTimeout: () => 0,
    localStorage: { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: (k) => { delete store[k]; } },
    MODE: 'city', loopDay: () => 3, isNight: () => false, city: { x: 56, y: 86 }, om: { at: () => ({ district: 'arterial' }) },
    ctBases: () => BASES, loopBats: () => 999, wagonGet: () => ({ food: 999 }), wagonPut() {}, crewCount: () => 6, purseGet: () => ({}),
    BohemiaPurse: { credit() {}, debit() {} }, BohemiaMoneyWords: { bat: (n) => (n > 0 ? '+' : '') + n + ' BAT', fill: (t) => t, count: (n) => String(n) },
    advance() {}, saveNow() {}, loopOpenTown: () => true,
    BohemiaJobKinds: { hear: (p, a, id) => { calls.hear.push([p, a, id]); return true; }, settleJob: (j, a) => { calls.settle.push([j && j.from, a, j && j.id]); } },
    fetch: (u) => { const f = path.join(ROOT, 'slices', u); const has = fs.existsSync(f);
      return Promise.resolve({ ok: has, json: () => Promise.resolve(has ? JSON.parse(fs.readFileSync(f, 'utf8')) : null) }); }
  };
  if (opt.minstrel) win.BohemiaCamp = { mult: (k) => (k === 'renown' ? opt.minstrel : 1) };
  win.window = win; win.root = win; win.self = win;
  const ctx = vm.createContext(Object.assign(win, { Date, Math, JSON, Object, Array, String, Number, Promise, console, parseInt, parseFloat, isFinite, RegExp, Error }));
  vm.runInContext(src.renown, ctx);
  vm.runInContext(src.road, ctx);
  ctx.BOH_REAL_PLACES = { list: RP.places, byId: Object.fromEntries(RP.places.map((p) => [p.id, p])), loaded: true };
  vm.runInContext(src.visits, ctx);
  ctx.BohemiaRoadEvents.load();
  return { ctx, store, calls, els, tick: (ms) => { perf += ms; } };
}
const settle = () => new Promise((r) => setImmediate(r)).then(() => new Promise((r) => setImmediate(r)));

/* press every choice of every road event on its own card; then every place visit's choice */
async function run(src, opt) {
  const B = bench(src, opt); await settle();
  const C = B.ctx, RE = C.BohemiaRoadEvents, R = C.BohemiaRenown, PV = C.BohemiaPlaceVisits;
  const out = { road: [], place: [], err: [] };
  for (const e of EVD.events || []) {
    (e.opts || []).forEach((o, i) => {
      try {
        const n0 = B.els.length; if (!RE.fire(e.id)) { out.err.push(e.id + ' did not fire'); return; }
        const btns = B.els.slice(n0).filter((x) => x.tagName === 'button'), b = btns[i]; if (!b) { out.err.push(e.id + ' no button ' + i); return; }
        const at = b.innerHTML.indexOf('<span class="rctag"'), tag = at < 0 ? '' : unesc(b.innerHTML.slice(at).replace(/<[^>]*>/g, ''));
        const before = R.score(), h0 = B.calls.hear.length; B.tick(1000);
        (b.on.pointerup || []).forEach((f) => f({ stopPropagation() {}, preventDefault() {} }));
        const ch = (C.__ROADEV_CHOSE || []).slice(-1)[0] || {};
        out.road.push({ id: e.id, i, t: o.t, tag, act: moodAct(o.fx), delta: R.score() - before, got: ch.got || [], heard: B.calls.hear.length - h0, off: b.disabled });
        try { RE.close(false); } catch (x) {}
      } catch (x) { out.err.push(e.id + ':' + i + ' ' + (x && x.message)); }
    });
  }
  for (const p of RP.places || []) {
    if (!p.visit) continue;
    (p.visit.opts || []).forEach((o) => {
      if (o['in']) return;
      try {
        PV.reset(); const op = (PV.options(p.id) || []).filter((x) => x.id === o.id)[0]; if (!op) return;
        const before = R.score(), h0 = B.calls.hear.length;
        PV.choose(p.id, o.id, null);
        const paid = PV.paid.slice(-1)[0] || {};
        out.place.push({ id: p.id + ':' + o.id, tag: op.tag || '', act: moodAct(o.fx), delta: R.score() - before, got: (o.fx && o.fx.fight) ? null : (paid.id === p.id && paid.opt === o.id ? paid.got || [] : []), heard: B.calls.hear.length - h0, fight: !!(o.fx && o.fx.fight) });
        try { C.BohemiaRoadEvents.close(false); } catch (x) {}
      } catch (x) { out.err.push(p.id + ':' + o.id + ' ' + (x && x.message)); }
    });
  }
  out.calls = B.calls; out.B = B;
  return out;
}
function moodAct(fx) { return fx && fx.mood && !fx.chance ? fx.mood.act : null; }
/* a press keeps its chip's promise: a chip that names followers is paid exactly that and the result line has the chip's words; a press
   that moved the count says it in its result */
function broken(rows) {
  const bad = []; let named = 0;
  rows.forEach((r) => {
    const m = FOLLOW.exec(r.tag);
    if (m) { named++; const want = +m[1], part = r.tag.slice(r.tag.indexOf(m[0]));
      if (r.delta !== want) bad.push(r.id + (r.i != null ? ':' + r.i : '') + ' chip ' + want + ' paid ' + r.delta);
      else if (r.got && !r.got.some((g) => g === part)) bad.push(r.id + ' result line ' + JSON.stringify(r.got) + ' not the chip\'s "' + part + '"'); }
    else if (r.delta && r.got && !r.got.some((g) => g.indexOf((r.delta > 0 ? '+' : '') + r.delta + ' FOLLOWERS') === 0)) bad.push(r.id + ' paid ' + r.delta + ' and its result never said');
  });
  return { bad, named };
}

(async function main() {
  console.log('-- the chip and the press, every choice --');
  const A = await run(SRC);
  const chips = A.road.map((r) => r.tag).concat(A.place.map((r) => r.tag));
  const codeHits = [];
  /* the game's code and content; the VOTE registry is his voting page, whose cards quote a 'before' (this build's own card among them) */
  const scan = (dir, re) => fs.readdirSync(path.join(ROOT, dir)).filter((f) => re.test(f) && f !== 'BOHEMIA_VOTE_REGISTRY.json').forEach((f) => { const t = read(path.join(dir, f)); if (t.indexOf('THEY WILL HEAR') >= 0) codeHits.push(dir + '/' + f); });
  scan('slices', /\.(js|html)$/); scan('engine', /\.js$/); scan('records/target', /\.json$/); scan('records/target/bb', /\.json$/);
  ok('K1 NO CHIP SAYS THEY WILL HEAR: ' + chips.length + ' chips drawn, none; and no line of the game\'s code or data', !chips.some((c) => /THEY WILL HEAR/.test(c)) && !codeHits.length, codeHits.join(', ') || chips.filter((c) => /THEY WILL HEAR/.test(c)).slice(0, 3).join(' | ') || 'none');
  const rb = broken(A.road);
  ok('K2 THE ROAD: every chip that names FOLLOWERS pays exactly that, and the result line says the chip\'s words (' + rb.named + ' chips, ' + A.road.length + ' choices pressed on their cards)',
     !rb.bad.length && rb.named >= 40 && A.road.length >= 150 && !A.err.length, rb.bad.slice(0, 6).join('; ') || A.err.slice(0, 4).join('; ') || 'e.g. ' + (A.road.find((r) => FOLLOW.test(r.tag) && /favor/.test(r.act)) || {}).t + ' -> ' + (A.road.find((r) => FOLLOW.test(r.tag) && /favor/.test(r.act)) || {}).tag);
  const pb = broken(A.place);
  ok('K3 THE PLACES: the same at every place visit (' + pb.named + ' chips, ' + A.place.length + ' choices chosen)', !pb.bad.length && pb.named >= 4, pb.bad.slice(0, 6).join('; ') || A.place.filter((r) => FOLLOW.test(r.tag)).map((r) => r.id + ' ' + r.tag).slice(0, 2).join(' | '));
  const all = A.road.concat(A.place), byAct = {};
  all.forEach((r) => { if (!r.act) return; const m = FOLLOW.exec(r.tag); (byAct[r.act] = byAct[r.act] || []).push(m ? +m[1] : 0); });
  const kind = ['favor', 'civilian_contract_done', 'civilian_contract_poor'].every((a) => !(byAct[a] || []).length || byAct[a].every((n) => n > 0));
  const cruel = ['minor_offensive_action', 'offensive_action'].every((a) => !(byAct[a] || []).length || byAct[a].every((n) => n < 0));
  const walk = all.filter((r) => r.act === 'negotiation_fail');
  ok('K4 KIND GIVES, CRUEL TAKES: ' + Object.keys(byAct).map((a) => a + ' ' + Array.from(new Set(byAct[a])).join('/')).join(', ') + '; walking on names no followers and says LESS',
     kind && cruel && (byAct.favor || []).length >= 30 && walk.every((r) => !FOLLOW.test(r.tag) && / LESS\b/.test(r.tag)), walk.filter((r) => FOLLOW.test(r.tag) || !/ LESS\b/.test(r.tag)).map((r) => r.id + ' ' + r.tag).join('; ') || walk.slice(0, 1).map((r) => r.t + ' -> ' + r.tag).join(''));
  const moods = all.filter((r) => r.act && !r.fight).length, heardN = all.reduce((s, r) => s + (r.act && !r.fight ? r.heard : 0), 0);
  ok('K5 THE ROAD IS NOT A JOB: no mood reached the job\'s settle (' + A.calls.settle.length + ' calls); the town moved through the relations-only door once a mood (' + heardN + ' for ' + moods + ')',
     A.calls.settle.length === 0 && heardN === moods && moods >= 50 && !/settleJob\(/.test(SRC.road), JSON.stringify(A.calls.settle.slice(0, 3)));
  const H = (RN.heard || {}).value || {}, acts = (REL.acts || {}), job = ((RN.gains || {}).value || {}).civilian_contract_done;
  const want = { favor: 12, civilian_contract_done: 8, civilian_contract_poor: 4, minor_offensive_action: -8, offensive_action: -16 };
  const x08 = Object.keys(want).every((a) => H[a] === Math.round(+acts[a].value * 0.8)) && H.negotiation_fail === 0 && H.attack_them === 0;
  const D = A.B.ctx.BohemiaRenown.data().heard, first = /heard: \{([^}]*)\}/.exec(SRC.renown), firstOk = first && Object.keys(H).every((a) => new RegExp('\\b' + a + ': ' + H[a] + '\\b').test(first[1]));
  ok('K6 THE SIZE: Battle Brothers\' relation acts x0.8 (' + Object.keys(H).map((a) => a + ' ' + H[a]).join(', ') + '); a favor is ' + Math.round(H.favor / job * 100) + '% of a job done (' + job + '); the engine\'s first frame is the file\'s',
     x08 && H.favor / job >= 0.1 && H.favor / job <= 0.5 && firstOk && JSON.stringify(D) === JSON.stringify(H), JSON.stringify({ x08, firstOk, D }));
  /* K7: the minstrel's 15 percent */
  const M = await run(SRC, { minstrel: 1.15 }), mb = broken(M.road.concat(M.place)), fav = M.road.find((r) => r.act === 'favor' && FOLLOW.test(r.tag));
  ok('K7 THE MINSTREL: at 15 percent more the chip and the press still agree (' + mb.named + ' chips; a favor reads ' + (fav ? FOLLOW.exec(fav.tag)[0] : '?') + ')', !mb.bad.length && fav && FOLLOW.exec(fav.tag)[1] === '+' + Math.round(H.favor * 1.15), mb.bad.slice(0, 4).join('; '));
  /* K8 to K10 on the road's own apply */
  const B = bench(SRC); await settle();
  const RE = B.ctx.BohemiaRoadEvents, R = B.ctx.BohemiaRenown, near = { place: 'near' };
  const d = (fx, c) => { const s0 = R.score(); const o = RE.apply(fx, c); return { n: R.score() - s0, got: o.got }; };
  const end1 = d({ mood: Object.assign({ act: 'favor' }, near) }, { id: 'quest:gate_good', ending: true }), end2 = d({ mood: Object.assign({ act: 'minor_offensive_action' }, near) }, { id: 'quest:gate_cruel', ending: true });
  ok('K8 A SIDE QUEST\'S GOOD ENDING pays a job done (' + end1.n + ', ' + end1.got.join(' ') + '); a cruel ending its row (' + end2.n + ')', end1.n === job && end2.n === H.minor_offensive_action, JSON.stringify([end1, end2]));
  const h0 = B.calls.hear.length, step = d({ mood: Object.assign({ act: 'favor' }, near) }, { id: 'jb-gate', unheard: true });
  const JK = read('slices/bohemia_job_kinds.js');
  const jkWired = /function hear\(place, act, id, nameAct\)/.test(JK) && /function settle\(job, act, nameAct\) \{\s*if \(!job \|\| !hear\(job\.from, act, job\.id, nameAct\)\) return;/.test(JK)
    && /legsFx\(job, L\.fx, null, \{ unheard: true \}\)/.test(JK) && /function talkTag\(RE, o\)[\s\S]{0,400}RE\.heardTag/.test(JK) && /tag: talkTag\(RE, o\)/.test(JK) && /settleJob: settle, hear: hear/.test(JK);
  ok('K9 A JOB\'S OWN STEP pays no heard followers (' + step.n + ') and the town still moves (' + (B.calls.hear.length - h0) + '); a talk choice\'s chip says them; the job\'s settle is hear() and the job\'s own pay',
     step.n === 0 && B.calls.hear.length - h0 === 1 && jkWired, 'job module wired ' + jkWired);
  const once1 = d({ mood: Object.assign({ act: 'favor' }, near) }, { id: 'gate_once', opt: 0 }), once2 = d({ mood: Object.assign({ act: 'favor' }, near) }, { id: 'gate_once', opt: 0 });
  ok('K10 KEYED ONCE A PRESS: the same press twice pays ' + once1.n + ' then ' + once2.n, once1.n === H.favor && once2.n === 0, JSON.stringify([once1, once2]));
  /* K11 PLANTED */
  const plant = async (name, from, to, legOk) => { if (SRC.road.indexOf(from) < 0) return [name, false, 'the seam moved']; const P = await run(Object.assign({}, SRC, { road: SRC.road.split(from).join(to) })); return [name, !legOk(P)]; };
  const legK2 = (P) => { const b = broken(P.road); return !b.bad.length && b.named >= 40; };
  const legK1 = (P) => !P.road.some((r) => /THEY WILL HEAR/.test(r.tag));
  const legK5 = (P) => P.calls.settle.length === 0;
  const plants = await Promise.all([
    plant('the pay stripped', 'root.BohemiaRenown.heard(hm.act', '(function () { return 0; })(hm.act', legK2),
    plant('the old chip back', "var h = fx.chance ? '' : heardTag(fx.moods || fx.mood)", "var h = fx.mood && !fx.chance ? 'THEY ' + 'WILL HEAR' : ''", legK1),
    plant('the road on the job\'s settle', "J.hear(town, m.act, 'road:' + id)", "J.settleJob({ from: town, id: 'road:' + id }, m.act)", legK5)]);
  ok('K11 PLANTED: each turns its leg red (' + plants.filter((p) => p[1]).length + '/' + plants.length + ')', plants.every((p) => p[1]), plants.filter((p) => !p[1]).map((p) => p[0] + (p[2] ? ' (' + p[2] + ')' : '')).join(', ') || 'all caught');
  console.log('\nA KIND CHOICE GIVES FOLLOWERS: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.log('  FAIL the gate threw: ' + (e && e.stack || e)); process.exit(1); });
