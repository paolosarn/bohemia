/* CUSTOM ONE 12/15 (ask rows 1214, 1215; Paolo: 'church delivery to custom are you fucking insane' and 'think about all angles this
   shit happens at with the custom shit bro cmon'). THE MEASURE, run before the fix and after it, and the gate's live legs read it.
   His late save (day 52, the coordinator's loader), one screen size per run, and three legs:
     R  every road event that takes a party or a raid, with a party of EVERY faction (his own slot 'Custom' included) heading to EVERY
        place (his included) planted beside him on the map: the card he would read, its speaker, its words; an event that refuses a
        context it cannot fill truthfully (the director picks another) is counted as refused, never as a leak
     P  every party plate and party line on the map (the plate's TO ..., the hover card, BohemiaParties.say) for the same parties
     S  EVERY STRING THAT REACHES HIS SCREEN while the run walks the map, every town, his own place and every phone app: a recorder in
        every frame (text nodes, title/aria/placeholder/alt, and every canvas fillText) greps each one for 'custom' as a word
   node tools/bohemia_custom_one_measure.js <profile> <outdir>   (profiles: phone_portrait, phone_landscape, widescreen)
   Writes <outdir>/custom_one_<profile>.json and prints the counts. */
'use strict';
const path = require('path'), fs = require('fs'), ROOT = path.join(__dirname, '..');
const drive = require(path.join(__dirname, 'bohemia_drive_the_demo.js'));
const KEYS = ['Anarchists', 'Blues', 'Caravans', 'Cartel', 'Church', 'Colorful', 'Custom', 'Homeless', 'Mob', 'Network', 'Reds', 'Remnants', 'Trades', 'Volunteers'];
const HIRES = [['THE ROAD KNIGHT', 'hedge_knight', 9], ['THE BLADE', 'swordmaster', 8], ['OLD SARGE', 'retired_soldier', 8], ['THE HUNTER', 'hunter', 8]];
/* the recorder: every frame, from its first node */
const REC = `(function () { if (window.__CUSTOM_REC) return; var seen = {}, hits = [], n = 0, RX = /\\bcustom\\b/i;
  window.__CUSTOM_REC = { hits: hits, count: function () { return n; } };
  function rec(s, where) { if (s == null) return; s = String(s).replace(/\\s+/g, ' ').trim(); if (!s || s.length > 3000 || seen[s]) return; seen[s] = 1; n++;
    if (RX.test(s)) hits.push({ s: s.slice(0, 240), where: where, page: String(location.pathname).split('/').pop(), phase: window.__CUSTOM_PHASE || '', plate: (function () { try { if (where !== 'canvas' || typeof MAP_PLATES === 'undefined') return ''; var P = MAP_PLATES.filter(function (q) { return q && q.t === s; })[0]; if (!P) return ''; var o = {}; for (var k in P) if (typeof P[k] !== 'object' && typeof P[k] !== 'function') o[k] = P[k]; return JSON.stringify(o).slice(0, 200); } catch (e) { return ''; } })(), at: ctx || (where === 'canvas' ? String(new Error().stack || '').split('\\n').slice(2, 5).map(function (l) { return l.trim().replace(/\\(.*\\//, '(').slice(0, 90); }).join(' < ') : '') }); }
  var ctx = null; function pathOf(x) { var o = []; for (var e = x && x.nodeType === 3 ? x.parentNode : x, i = 0; e && e.nodeType === 1 && i < 5; e = e.parentNode, i++) o.push(e.nodeName.toLowerCase() + (e.id ? '#' + e.id : '') + (e.className && typeof e.className === 'string' ? '.' + e.className.split(' ')[0] : '')); return o.join(' < '); }
  var ATTR = ['title', 'aria-label', 'placeholder', 'alt', 'data-tip', 'value'];
  function walk(x) { if (!x) return; if (x.nodeType === 3) { var p = x.parentNode; if (p && /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(p.nodeName)) return; ctx = pathOf(x); rec(x.nodeValue, 'text'); ctx = null; return; }
    if (x.nodeType !== 1 || /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(x.nodeName)) return;
    for (var i = 0; i < ATTR.length; i++) { var v = x.getAttribute(ATTR[i]); if (v && !(ATTR[i] === 'value' && x.type === 'hidden')) rec(v, 'attr:' + ATTR[i]); }
    for (var c = x.firstChild; c; c = c.nextSibling) walk(c); }
  try { new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) { var m = ms[i];
      if (m.type === 'characterData') { ctx = pathOf(m.target); rec(m.target.nodeValue, 'text'); ctx = null; } else if (m.type === 'attributes') { var v = m.target.getAttribute(m.attributeName); if (v) rec(v, 'attr:' + m.attributeName); }
      else for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]); } })
    .observe(document, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR }); } catch (e) {}
  try { var P = CanvasRenderingContext2D.prototype, ft = P.fillText, st = P.strokeText;
    P.fillText = function (t) { rec(t, 'canvas'); return ft.apply(this, arguments); }; P.strokeText = function (t) { rec(t, 'canvas'); return st.apply(this, arguments); }; } catch (e) {}
})();`;

let R0 = null;
async function measure(profile, out, opts) {
  opts = opts || {};
  /* SEEDED (his kind of game: a campaign seed puts his outfit's slot among the valley's bases, so 'Custom' is a TOWN to every list that
     reads ctBases; the bench save has no seed and hides it). CUSTOM_ONE_SEED=<code> or the default; CUSTOM_ONE_SEED=none for the bench */
  const SEED = process.env.CUSTOM_ONE_SEED === 'none' ? '' : (process.env.CUSTOM_ONE_SEED || 'K7QM9X');
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}\n"
    + (SEED ? "try { localStorage.setItem('bohemia.world.bench.v1', '" + SEED + "'); } catch (e) {}\n" : '') + REC;

  const d = await drive.open({ profile, fog: false, engage: false, arm, alpha: process.env.CUSTOM_ONE_ALPHA === '1' });
  const fr = d.fr, page = d.page, errs = [], R = { profile, road: null, plates: null, screen: null, errs };
  R0 = R; R.seed = SEED || 'bench';
  page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function' && window.BohemiaRoadEvents && BohemiaRoadEvents.ready(), null, { timeout: 180000 });
    await fr.evaluate(([H]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
    }, [HIRES]);
    await page.waitForTimeout(2500);
    if (out) await d.shot(path.join(out, 'custom_one_' + profile + '_map.png'));

    /* ---- R: every road event with a party or a raid, every faction to every place ---- */
    await fr.evaluate(() => { window.__CUSTOM_PHASE = 'R'; });
    R.road = await fr.evaluate((KEYS) => {
      const RE = window.BohemiaRoadEvents, EV = RE.data().events, E = (EV && EV.events) || [], real = window.partiesAll, out = { cards: 0, refused: 0, leaks: [], mismatch: [], rows: [] };
      const lookOf = f => 'faction_' + String(f).toLowerCase();
      const FLOOK = /^faction_([a-z]+)$/;
      const here = () => [city.x | 0, city.y | 0];
      const plant = (agenda, F, T, arrived) => { const w = here(); window.partiesAll = () => [{ id: F + ':' + agenda + ':t', agenda, from: { faction: F, x: w[0] + 6, y: w[1] }, toward: T, to: { x: w[0] - 6, y: w[1] }, at: { x: w[0] + 1, y: w[1] }, arrived: !!arrived, left: false }]; };
      try {
        E.forEach(e => {
          const n = e.needs || {}, kind = n.party ? 'party' : n.raided ? 'raid' : null; if (!kind) return;
          KEYS.forEach(F => [null].concat(KEYS).forEach(T => {
            if (T === F) return;
            plant(kind === 'party' ? (n.party.agenda || 'caravan') : 'crew', F, T, kind === 'raid');
            try { RE.close(); } catch (er) {}
            let would = true; try { if (typeof RE.would === 'function') would = !!RE.would(e.id); } catch (er) { would = true; }
            if (!would) { out.refused++; return; }
            RE.fire(e.id);
            const el = document.querySelector('.rc'), C = window.__ROADEV_CARD || {};
            const text = el ? el.innerText.replace(/\s+/g, ' ').trim() : '';
            out.cards++;
            const row = { id: e.id, F, T, name: C.name, look: C.look, text: text.slice(0, 400) };
            if (/\bcustom\b/i.test(text) || /\bcustom\b/i.test(String(C.name)) || /custom/i.test(String(C.look))) out.leaks.push(row);
            /* the speaker speaks FOR the party when he wears a faction's look on a party event: that look must be the party's own */
            const m = FLOOK.exec(String(C.look || '')); if (kind === 'party' && m && m[1] !== String(F).toLowerCase()) out.mismatch.push(row);
            if (out.rows.length < 40 && (F === 'Church' || T === 'Custom')) out.rows.push(row);
          }));
        });
      } finally { window.partiesAll = real; try { RE.close(); } catch (er) {} }
      return out;
    }, KEYS);

    /* the card he met, as it reads now: a Church caravan bound for the Mob, beside him on the road (his screenshot's own event) */
    if (out) {
      await fr.evaluate(() => { const w = [city.x | 0, city.y | 0], real = window.partiesAll; window.__CUSTOM_ONE_REAL = real;
        window.partiesAll = () => [{ id: 'Church:caravan:shot', agenda: 'caravan', from: { faction: 'Church', x: w[0] + 6, y: w[1] }, toward: 'Mob', to: { x: w[0] - 6, y: w[1] }, at: { x: w[0] + 1, y: w[1] }, arrived: false, left: false }];
        try { BohemiaRoadEvents.close(); } catch (e) {} BohemiaRoadEvents.fire('ev_the_broken_delivery'); });
      await page.waitForTimeout(1800);
      await page.screenshot({ path: path.join(out, 'custom_one_' + profile + '_card.png') });
      R.card = await fr.evaluate(() => { const el = document.querySelector('.rc'), C = window.__ROADEV_CARD || {}; const t = el ? el.innerText.replace(/\s+/g, ' ').trim() : ''; try { BohemiaRoadEvents.close(); } catch (e) {} window.partiesAll = window.__CUSTOM_ONE_REAL; return { name: C.name, look: C.look, text: t.slice(0, 300) }; });
    }
    /* ---- P: the party plates and lines on the map ---- */
    await fr.evaluate(() => { window.__CUSTOM_PHASE = 'P'; });
    R.plates = await fr.evaluate((KEYS) => {
      const out = { lines: 0, leaks: [] };
      KEYS.forEach(F => KEYS.forEach(T => { if (F === T) return; ['caravan', 'crew', 'patrol'].forEach(a => {
        const p = { id: F + ':' + a + ':p', agenda: a, from: { faction: F, x: 10, y: 10 }, toward: T, to: { x: 30, y: 30 }, at: { x: 12, y: 12 }, arrived: false, left: false };
        const said = [];
        try { said.push(['plate', partyGoing(p)]); } catch (e) {}
        try { said.push(['say', BohemiaParties.say(p)]); } catch (e) {}
        try { if (window.BohemiaGangPosts && BohemiaGangPosts.patrolWord) said.push(['patrol', BohemiaGangPosts.patrolWord(p)]); } catch (e) {}
        said.forEach(([k, s]) => { if (s == null) return; out.lines++; if (/\bcustom\b/i.test(String(s))) out.leaks.push({ k, F, T, a, s: String(s).slice(0, 160) }); });
      }); }));
      /* the real valley's own parties as the map holds them */
      out.valley = []; try { (partiesAll() || []).forEach(p => { if (/custom/i.test(String(p.from && p.from.faction)) || /custom/i.test(String(p.toward))) out.valley.push(p.agenda + ':' + p.from.faction + '>' + p.toward); }); } catch (e) {}
      return out;
    }, KEYS);

    /* ---- S: walk the screens, the recorder hears every word ---- */
    const walk = [];
    await page.waitForTimeout(600); await fr.evaluate(() => { window.__CUSTOM_PHASE = 'S'; });
    const towns = await fr.evaluate(() => Object.keys(ctBases() || {}));
    for (const t of towns.slice(0, 14)) {
      const ok = await fr.evaluate((t) => { try { const b = ctBases()[t]; loopOpenTown({ name: t, x: b.x, y: b.y }); return true; } catch (e) { return String(e).slice(0, 80); } }, t);
      await page.waitForTimeout(700); walk.push(['town', t, ok]);
      /* every press the town offers that does not spend, sell, hire, leave or fight: tapped once, the recorder hears what it opens */
      let taps = 0;
      for (const f of page.frames()) { try { taps += await f.evaluate(async () => { const RISK = /LEAVE|SELL|BUY|HIRE|FIRE|PUNCH|NEW GAME|DELETE|QUIT|REST|TRAVEL|ATTACK|FIGHT|CONFIRM|YES|TAKE|DROP|PAY|GIVE|BUILD|PLANT|RENAME|SAVE|LOAD|VOTE|NOTES/i;
        const els = [...document.querySelectorAll('button,[role=button],.bld,[data-bld],[data-act]')].filter(e => { const r = e.getBoundingClientRect(); const t = (e.innerText || e.getAttribute('aria-label') || '').trim(); return r.width > 4 && r.height > 4 && t && t.length < 40 && !RISK.test(t); }).slice(0, 10);
        let n = 0; for (const e of els) { try { e.click(); n++; await new Promise(r => setTimeout(r, 160)); } catch (er) {} } return n; }); } catch (e) {} }
      walk.push(['taps', t, taps]);
      await fr.evaluate(() => { try { if (typeof loopCloseTown === 'function') loopCloseTown(); else if (typeof loopLeaveTown === 'function') loopLeaveTown(); } catch (e) {} });
      await page.waitForTimeout(250);
    }
    /* the town words' own makers, for every base the valley lists (a seeded game lists his slot too) */
    R.townWords = await fr.evaluate(() => { const out = { lines: 0, leaks: [] }, put = (k, t, v) => { if (v == null) return; const s = typeof v === 'string' ? v : JSON.stringify(v); out.lines++; if (/\bcustom\b/i.test(s.replace(/"(id|key|faction|base|town|name|from|to|seat|place|k)":"Custom"/g, ''))) out.leaks.push({ k, t, s: s.slice(0, 200) }); };
      const bs = ctBases() || {}; out.bases = Object.keys(bs);
      Object.keys(bs).forEach(t => { [['plate', () => townPlateText(t)], ['round', () => townRound(t)], ['clock', () => townClockLine(t)], ['jobs', () => townJobsLine(t)], ['new', () => townNewSince(t)], ['going', () => partyGoing({ agenda: 'caravan', toward: t, from: { faction: 'Church' } })]].forEach(([k, f]) => { try { put(k, t, f()); } catch (e) {} }); });
      return out; });
    /* his own place: planted at the seed's own seat for his outfit (the checker's door, homePlantAt), then opened like a town */
    walk.push(['home', await fr.evaluate(() => { try { const H = window.BohemiaHomeMap, s = H.rawSeat(); if (!s) return 'no seat'; H.plantAt(s.x, s.y);
      const m = BohemiaBetween.mine(); loopOpenTown({ name: m, x: s.x, y: s.y }); return JSON.stringify(H.title()); } catch (e) { return String(e).slice(0, 80); } })]);
    await page.waitForTimeout(1200);
    if (out) await d.shot(path.join(out, 'custom_one_' + profile + '_home.png'));
    /* every phone app, opened the phone's own way */
    const apps = ['crew', 'relations', 'notes', 'settings', 'feed', 'home', 'main', 'track'];   /* the phone's pages (bohemia_phone.js LABEL) */
    for (const a of apps) { await page.evaluate((a) => { try { BohemiaPhone.open(a); } catch (e) {} }, a); await page.waitForTimeout(600); walk.push(['app', a]); }
    /* the road: every event in the book fired once with the map as it is, and its first answer that is not a fight */
    walk.push(['road', await fr.evaluate(async () => { const RE = window.BohemiaRoadEvents, E = (RE.data().events || {}).events || []; let n = 0;
      for (const e of E) { try { RE.close(); RE.fire(e.id); n++; const i = (e.opts || []).findIndex(o => !(o.fx && o.fx.fight)); const b = i >= 0 ? document.querySelectorAll('.rc button, .rc .opt, .rc [data-i]')[i] : null; if (b) { b.click(); await new Promise(r => setTimeout(r, 40)); } RE.close(); } catch (er) {} }
      return n; })]);
    await page.waitForTimeout(800);
    let hits = [], heard = 0;
    for (const f of page.frames()) { try { const h = await f.evaluate(() => window.__CUSTOM_REC ? { h: window.__CUSTOM_REC.hits, n: window.__CUSTOM_REC.count() } : null); if (h) { hits = hits.concat(h.h); heard += h.n; } } catch (e) {} }
    R.screen = { heard, hits, walk };
    /* PLANTED LIVE (the gate's L4): the namer off in the page, a Church caravan bound for his slot: the same check must find the leak */
    if (opts.plantLive) R.planted = await fr.evaluate(() => { const HM = window.BohemiaHomeMap, s0 = HM.say, i0 = HM.isMine, real = window.partiesAll, w = [city.x | 0, city.y | 0]; let n = 0;
      try { HM.say = k => k; HM.isMine = () => false;
        window.partiesAll = () => [{ id: 'Church:caravan:plant', agenda: 'caravan', from: { faction: 'Church', x: w[0] + 6, y: w[1] }, toward: 'Custom', to: { x: w[0] - 6, y: w[1] }, at: { x: w[0] + 1, y: w[1] }, arrived: false, left: false }];
        try { BohemiaRoadEvents.close(); } catch (e) {} BohemiaRoadEvents.fire('ev_the_broken_delivery'); const el = document.querySelector('.rc'); if (el && /\bcustom\b/i.test(el.innerText)) n++;
        if (/\bcustom\b/i.test(String(partyGoing({ agenda: 'caravan', toward: 'Custom', from: { faction: 'Church' } })))) n++;
      } finally { HM.say = s0; HM.isMine = i0; window.partiesAll = real; try { BohemiaRoadEvents.close(); } catch (e) {} }
      return n; });
  } catch (e) { R.err = String(e).slice(0, 400); }
  await d.close();
  return R;
}
module.exports = { measure, KEYS, REC };

if (require.main === module) {
  (async () => {
    const profile = process.argv[2] || 'widescreen', out = process.argv[3] || path.join(ROOT, '..', 'custom_one_out');
    fs.mkdirSync(out, { recursive: true });
    const R = await measure(profile, out);
    fs.writeFileSync(path.join(out, 'custom_one_' + profile + '.json'), JSON.stringify(R, null, 1));
    const r = R.road || {}, p = R.plates || {}, s = R.screen || {};
    console.log('PROFILE', profile, R.err ? 'ERR ' + R.err : '');
    console.log('R road cards', r.cards, 'refused', r.refused, 'CUSTOM LEAKS', (r.leaks || []).length, 'SPEAKER MISMATCH', (r.mismatch || []).length);
    (r.leaks || []).slice(0, 4).forEach(x => console.log('  leak', x.id, x.F, '>', x.T, '|', x.name, '|', x.text.slice(0, 140)));
    (r.mismatch || []).slice(0, 4).forEach(x => console.log('  mismatch', x.id, x.F, '>', x.T, '|', x.name, x.look, '|', x.text.slice(0, 100)));
    console.log('P plate lines', p.lines, 'CUSTOM LEAKS', (p.leaks || []).length, 'valley parties with Custom', JSON.stringify(p.valley || []));
    (p.leaks || []).slice(0, 4).forEach(x => console.log('  leak', x.k, x.a, x.F, '>', x.T, '|', x.s));
    const tw = R.townWords || {}; console.log('T town words', tw.lines, 'CUSTOM LEAKS', (tw.leaks || []).length, 'bases', JSON.stringify(tw.bases || []));
    (tw.leaks || []).slice(0, 6).forEach(x => console.log('  leak', x.k, x.t, '|', x.s));
    console.log('seed', R.seed, 'card', JSON.stringify(R.card || null));
    console.log('S strings heard', s.heard, 'CUSTOM ON SCREEN', (s.hits || []).length);
    (s.hits || []).slice(0, 30).forEach(x => console.log('  screen', x.page, x.where, x.phase, '|', x.s, '|', x.at, '|', x.plate));
    console.log('walk', JSON.stringify(s.walk || []).slice(0, 600));
    console.log('errs', JSON.stringify(R.errs.slice(0, 4)));
  })();
}
