#!/usr/bin/env node
/* AN EVENT'S FIGHT IS THE FIGHT IT PROMISED (EVENTS ONE, 12/12/26; VAMILY rule 631, ask row 1107). Paolo 12/12: 'there was an event
   where a guy was chasing me down because he heard I fought really good in the pits. And he's like, yo, me and my brother versus 2 of
   your best men right now... and then the fight starts and it's my whole squad against 2 of his men... why weren't we able to do
   anything and choose, okay, these are the 2 best men, because that's what the event asked for?'. The sweep and every row checked:
   records/BOHEMIA_EVENTS_ONE_THE_FIGHT_IT_PROMISED_12_12_26.md.

   EVERY EVENT WITH A FIGHT (the road's records/target/BOHEMIA_ROAD_EVENTS.json, the crises' road events in records/target/bb/crises.json,
   the lake's records/target/BOHEMIA_RAIN_RAFT.json), driven in node through the real code, no browser:
     W  THE WORDS AND THE DATA AGREE, per fight: words that say how many of HIS fight ('two of ours', 'one on one', 'your best') carry
        fight.ours of that number; two named men ('me and my brother', 'X and his cousin') are n 2; a number of them the words or the
        other choice show ('three of them', five men walking off the overpass) is n; no words that promise men on HIS side the fight
        never stands ('ride with us', 'one gun short', 'you in?')
     E  THE DOOR HONOURS THE NUMBERS: slices/bohemia_road_events.js apply(), its fight sent through a recording cityHandOver: the party is
        n (a number) or the map's own count ('party'); fight.ours hands msg.only with exactly that many of his, his best by level then
        gear (slices/bohemia_man_picker.js best, off a company of six of mixed levels), and the pick counts as the meet
     F  THE BOARD STANDS IT (a foe the fight cannot deal throws at its setup, and is red here): the shell's own __ONLY_THE_MEN_IT_NAMED__ block (slices/BOHEMIA_ALPHA_0_9.html nfOpts, run as written) on
        that company, then the live fight's setup (tools/bohemia_fight_headless.js): his side is the men the event named (all six when
        it names none), theirs is n, and they are what the words name (coyotes coyotes, the lion a lion, people people)
     P  PLANTED: the pit fighter's ours taken out in memory: W and E both go red (the whole company would stand)
     D  the demo carries the shell's block and the road's pick (the demo is cut from the alpha)
   node gates/an_events_fight_is_the_fight_it_promised_gate.js   About 20 s. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null && !c ? '  [' + String(w).slice(0, 900) + ']' : '')); };
const { engine } = require(path.join(ROOT, 'tools/bohemia_fight_headless.js'));

/* ---------- every event with a fight ---------- */
function events() {
  const out = [], add = (src, e) => (e.opts || []).forEach((o, i) => { const fs0 = []; const walk = x => { if (!x || typeof x !== 'object') return; if (x.fight) fs0.push(x.fight); if (x.chance) { walk(x.chance.yes); walk(x.chance.no); } }; walk(o.fx);
    fs0.forEach(f => out.push({ src, id: e.id, i, e, o, f })); });
  JSON.parse(rd('records/target/BOHEMIA_ROAD_EVENTS.json')).events.forEach(e => add('road', e));
  const C = JSON.parse(rd('records/target/bb/crises.json')); Object.keys(C.kinds || {}).forEach(k => (C.kinds[k].road_events || []).forEach(e => add('crisis:' + k, e)));
  const walkR = x => { if (!x || typeof x !== 'object') return; if (x.says && Array.isArray(x.opts) && x.id) add('raft', x); else Object.keys(x).forEach(k => walkR(x[k])); };
  walkR(JSON.parse(rd('records/target/BOHEMIA_RAIN_RAFT.json')));
  return out;
}
const NUM = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
const numOf = w => NUM[String(w).toLowerCase()] || (+w > 0 ? +w : 0);
const KIN = '(?:brother|son|cousin|partner|wife|husband|father|dad|uncle|nephew|friend|boy|girl)';
const words = x => [x.e.who && x.e.who.name, x.e.who && x.e.who.from, x.e.says, x.o.t, x.f.label].filter(Boolean).join(' · ');
const theirsN = x => (typeof x.f.n === 'number' ? x.f.n : null);
function wordsCheck(x, mix) {
  const t = words(x), bad = [], ours = x.f.ours | 0, n = theirsN(x);
  const m1 = t.match(/\b(one|two|three|four|five|\d+) of (?:ours|yours|your (?:men|best|guys|crew))\b/i);
  if (m1 && ours !== numOf(m1[1])) bad.push('the words say ' + m1[0] + ', fight.ours is ' + (x.f.ours == null ? 'missing' : x.f.ours));
  if (/\bone on one\b/i.test(t) && !/\bcould take me one on one\b/i.test(t) && ours !== 1) bad.push('one on one, fight.ours ' + ours);
  if (/\byour best\b/i.test(t) && !ours) bad.push('the words ask for his best, the fight takes the whole company (no fight.ours)');
  if (new RegExp('\\b(?:me and my|and his|and her) ' + KIN + '\\b', 'i').test(t) && !/\bfriends\b|\bcrew\b|\bmen\b|\bboys\b/i.test(x.f.label || '') && n !== 2) bad.push('two named men, n is ' + x.f.n);
  const m3 = String(x.e.says || '').match(/\b(two|three|four|five|six|\d+) of them\b/i);
  if (m3 && n != null && numOf(m3[1]) !== n) bad.push('the words say ' + m3[0] + ', n is ' + n);
  const sib = (x.e.opts || []).map(o => o.fx && o.fx.scatter && o.fx.scatter.n).filter(v => v > 0)[0];
  if (sib && (x.e.opts || []).some(o => o.fx && o.fx.scatter) && n !== sib) bad.push('the other choice shows ' + sib + ' of them walking off, the fight is ' + x.f.n);
  if (/\bride with us\b|\bone gun short\b|\byou in\?/i.test(t)) bad.push('the words promise men on his side the fight never stands');
  return bad;
}

/* ---------- the road's door, in a sandbox ---------- */
const COMPANY = [
  { name: 'YOU', main: true, level: 2, gear: { main: 'knife' } },
  { name: 'ROSA', main: false, level: 5, gear: { main: 'rifle', body: 'vest', head: 'cap' } },
  { name: 'TITO', main: false, level: 3, gear: { main: 'pipe' } },
  { name: 'DUKE', main: false, level: 5, gear: { main: 'bat' } },
  { name: 'LUZ', main: false, level: 1, gear: {} },
  { name: 'BEAU', main: false, level: 4, gear: { main: 'axe', belt: 'guard_dog' } }
];
const BEST2 = ['ROSA', 'DUKE'];
const HELD = (() => { const m = (JSON.parse(rd('records/target/bb/bohemia_enemies.json')).road || {}).holds_mirror || {}, o = {}; Object.keys(m).forEach(k => { if (m[k] && m[k] !== k) o[m[k]] = k; }); return o; })();   /* level 5 twice; ROSA wears more */
async function door(evs, planted) {
  const store = { 'bohemia.company.v1': JSON.stringify(COMPANY) }, handed = [];
  const sb = {
    console, Math, JSON, Date, Object, Array, String, Number, Promise, setTimeout: (f) => f && 0,
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } },
    fetch: (u) => Promise.resolve({ ok: true, json: () => Promise.resolve(planted && /ROAD_EVENTS/.test(u) ? planted : JSON.parse(rd(String(u).replace(/^\.\.\//, '')))) }),
    city: { x: 10, y: 10 }, LOOP: { start: { pkg: 1 } },
    partyMath: () => ({ count: 4, days: 20, difficulty: 1 }), partyWord: () => 'FOUR',
    cityHandOver: (msg) => { handed.push(JSON.parse(JSON.stringify(msg))); return true; },
    crewCount: () => COMPANY.length
  };
  sb.window = sb; vm.createContext(sb);
  vm.runInContext(rd('slices/bohemia_man_picker.js'), sb);
  vm.runInContext(rd('slices/bohemia_road_events.js'), sb);
  for (let k = 0; k < 50 && !sb.BohemiaRoadEvents.ready(); k++) await new Promise(r => setImmediate(r));
  const RE = sb.BohemiaRoadEvents, got = {};
  evs.forEach(x => { handed.length = 0; let r = null;
    try { r = RE.apply(JSON.parse(JSON.stringify({ fight: x.f })), { id: x.id, name: 'gate', opt: x.i }); } catch (e) { r = { err: String(e && e.message || e) }; }
    got[x.id + ':' + x.i] = { r, msg: handed[0] || null, n: handed.length }; });
  return { got, best: sb.BohemiaManPicker.best(sb.BohemiaManPicker.company(), 2) };
}

/* ---------- the shell's own block, as written ---------- */
function shellOnly() {
  const s = rd('slices/BOHEMIA_ALPHA_0_9.html'), a = s.indexOf('/* ==== __ONLY_THE_MEN_IT_NAMED__'), b = s.indexOf('/* ==== end __ONLY_THE_MEN_IT_NAMED__ ==== */');
  if (a < 0 || b < a) return null;
  const body = s.slice(a, b);
  return (d, o) => { const w = {}; new Function('d', 'o', 'window', body)(d, o, w); return w.__NF_ONLY || null; };
}

(async () => {
  const EVS = events();
  const mix = null;
  console.log('THE EVENTS WITH A FIGHT: ' + EVS.length + ' (' + EVS.map(x => x.id + (x.f.ours ? '[ours ' + x.f.ours + ']' : '')).join(', ') + ')');
  ok('W0 every event fight found (20 or more on the road, the crisis and the lake)', EVS.length >= 20 && EVS.some(x => x.src.indexOf('crisis') === 0) && EVS.some(x => x.src === 'raft'), EVS.length);

  /* W */
  const wBad = []; EVS.forEach(x => { const b = wordsCheck(x, mix); if (b.length) wBad.push(x.src + ' ' + x.id + ' opt' + x.i + ': ' + b.join('; ')); });
  ok('W1 THE WORDS AND THE DATA AGREE in all ' + EVS.length + ' (who fights, how many each side, nobody promised who never stands)', !wBad.length, wBad.join(' || '));
  const pit = EVS.filter(x => x.id === 'ev_the_pit_fighter')[0];
  ok('W2 THE PIT FIGHTER: his brother and him (n 2) against two of yours (ours 2), the win and the loss his own words', !!pit && pit.f.n === 2 && pit.f.ours === 2 && !!pit.f.win && !!pit.f.lose, pit && JSON.stringify(pit.f).slice(0, 200));

  /* E */
  const D = await door(EVS.filter(x => x.src !== 'raft' || true));
  ok('E0 THE BEST TWO of a mixed company (level, then gear): ' + JSON.stringify(D.best), JSON.stringify(D.best) === JSON.stringify(BEST2), JSON.stringify(D.best));
  const eBad = [];
  EVS.forEach(x => { const g = D.got[x.id + ':' + x.i] || {}, m = g.msg, n = theirsN(x);
    if (!m) { eBad.push(x.id + ': no hand-over (' + JSON.stringify(g.r).slice(0, 120) + ')'); return; }
    const want = n != null ? n : 4;
    if (!m.party || m.party.count !== want) eBad.push(x.id + ': party ' + (m.party && m.party.count) + ' not ' + want);
    const side = HELD[x.f.foe || 'brigands'] || x.f.foe || 'brigands';   /* a Battle Brothers name is the side of ours that holds it */
    if ((m.party && m.party.faction) !== side) eBad.push(x.id + ': faction ' + (m.party && m.party.faction) + ' not ' + side);
    if (x.f.ours) { if (!m.only || (m.only.n | 0) !== x.f.ours || (m.only.men || []).length !== x.f.ours) eBad.push(x.id + ': only ' + JSON.stringify(m.only) + ', the event says ' + x.f.ours);
      else if (JSON.stringify(m.only.men) !== JSON.stringify(BEST2.slice(0, x.f.ours))) eBad.push(x.id + ': his best not first ' + JSON.stringify(m.only.men));
      if (!m.__met) eBad.push(x.id + ': a pick is the meet, no second card'); }
    else if (m.only) eBad.push(x.id + ': hands only ' + JSON.stringify(m.only) + ' though the event names none'); });
  ok('E1 THE DOOR HONOURS THE NUMBERS in all ' + EVS.length + ': their count is n, his is the event\'s ours (his best first) or the whole company', !eBad.length, eBad.join(' || '));

  /* F */
  const only = shellOnly();
  ok('F0 the shell\'s __ONLY_THE_MEN_IT_NAMED__ block found and runs', !!only);
  const fBad = [], seen = [];
  const BEAST = { coyotes: /coyote/, prides: /lion/ };
  EVS.forEach((x, k) => { const g = D.got[x.id + ':' + x.i] || {}, m = g.msg; if (!m || !only) return;
    const o = { company: JSON.parse(JSON.stringify(COMPANY)), formation: { front: [0, 1, 2], back: [3, 4, 5] } };
    let said = null; try { said = only(m, o); } catch (e) { fBad.push(x.id + ': the block threw ' + e.message); return; }
    const ctx = engine(); ctx.setSeed(11 + k); const F = ctx.FIGHT, P = m.party || {};
    try { F.setup({ kind: 'ruin', deploy: false, formation: o.formation || null, flat: true, company: o.company, party: { count: P.count, days: 80, difficulty: 1, faction: P.faction, told: m.told || undefined } }); }
    catch (e) { fBad.push(x.id + ': the fight would not set up (' + e.message + ')'); return; }
    const you = F.S.units.filter(u => u.side === 'you' && !u.dog && !u.staff), them = F.S.units.filter(u => u.side === 'them'), dogs = F.S.units.filter(u => u.side === 'you' && u.dog);
    const wantYou = x.f.ours ? x.f.ours : COMPANY.length, n = theirsN(x);
    if (you.length !== wantYou) fBad.push(x.id + ': his side ' + you.length + ' not ' + wantYou);
    if (x.f.ours && JSON.stringify(you.map(u => u.name).sort()) !== JSON.stringify(m.only.men.slice().sort())) fBad.push(x.id + ': the men standing ' + you.map(u => u.name) + ' not the picked ' + m.only.men);
    if (x.f.ours && dogs.length) fBad.push(x.id + ': a dog stands with the picked men');
    if (n != null && them.length !== n) fBad.push(x.id + ': their side ' + them.length + ' not ' + n + ' (' + them.map(u => u.kind) + ')');
    const kinds = them.map(u => String(u.kind));
    if (BEAST[x.f.foe] && !kinds.every(kd => BEAST[x.f.foe].test(kd))) fBad.push(x.id + ': ' + x.f.foe + ' stood as ' + kinds);
    if ((x.f.foe || 'brigands') === 'brigands' && them.some(u => u.beast)) fBad.push(x.id + ': people stood as animals ' + kinds);
    seen.push(x.id + ' ' + you.length + 'v' + them.length); });
  ok('F1 THE BOARD STANDS IT in all ' + EVS.length + ': his side the men the event named, theirs n, and what the words name', !fBad.length && seen.length === EVS.length, fBad.join(' || ') + ' seen ' + seen.length);
  console.log('       ' + seen.join(', '));

  /* P */
  const planted = JSON.parse(rd('records/target/BOHEMIA_ROAD_EVENTS.json'));
  planted.events.forEach(e => (e.opts || []).forEach(o => { if (o.fx && o.fx.fight && e.id === 'ev_the_pit_fighter') delete o.fx.fight.ours; }));
  const pp = []; planted.events.filter(e => e.id === 'ev_the_pit_fighter').forEach(e => e.opts.forEach((o, i) => { if (o.fx && o.fx.fight) pp.push({ src: 'road', id: e.id, i, e, o, f: o.fx.fight }); }));
  const Dp = await door(pp, planted), gp = Dp.got['ev_the_pit_fighter:0'] || {};
  ok('P1 PLANTED: the pit fighter without ours: the words check goes red and the door hands the whole company', pp.length === 1 && wordsCheck(pp[0], mix).length > 0 && !!gp.msg && !gp.msg.only, JSON.stringify(gp.msg && gp.msg.only));

  /* D */
  const demo = (() => { try { return rd('slices/BOHEMIA_DEMO.html'); } catch (e) { return ''; } })();
  ok('D1 the demo carries the shell\'s block (cut from the alpha)', /__ONLY_THE_MEN_IT_NAMED__/.test(demo), demo ? 'missing' : 'no demo file');
  const ph = rd('slices/bohemia_phone.js');
  ok('D2 the pick lives on the phone (rule 238): WHO FIGHTS is a phone page through the one picker', /pickMen: function/.test(ph) && /H\.page === 'pick'/.test(ph) && /BohemiaManPicker/.test(ph));

  console.log('\nAN EVENT\'S FIGHT IS THE FIGHT IT PROMISED: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
