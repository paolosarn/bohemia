#!/usr/bin/env node
/* ============================================================================
   THE STARS IN PLAY (PERKS SEVEN, 12/6/26; VAMILY rule 541(a)(b)(e), Paolo 12/6: 'do you even have the code set up to where the
   amount of stars next to a certain skill, you get more, right?... for the most part the skills with no stars go up by like 1
   or 2, or not as much as if they were starred... you have this completely broken').
   Research and design first (rule 556): records/BOHEMIA_PERKS_SEVEN_THE_STARS_LEAD_THE_LEVEL_UP_12_6_26.md.

   THE MEASUREMENT, ON THE GAME'S OWN PAGES, NEVER A COPY OF THEIR RULES. Every man comes through the door a player uses:
     ORIGIN  the once-a-game roll the new-game door calls (engine/bohemia_origin_start.js company(), BOH_START.picks()'s source),
             handed to the crew screen through the crew door (engine/bohemia_crew_door.js), every origin in origins.json
     HIRED   the settlement screen's hall (slices/BOHEMIA_SETTLEMENT_SCREEN.html), each card's stars read off its own rows,
             a real tap on its Hire button
     ROAD    a road event's man joining (slices/bohemia_road_events.js apply({man}), the one path every 'a man joins' row takes)
     RELOAD  the same phone, the tab closed and the link opened again (same storage), the crew door opened again
   Every level comes the way a fight's recap brings it (the crew screen's afterFight, the BOHEMIA_FIGHT_OVER path): the XP for the
   next level, then the LEVEL UP view is read off the glass (each pick's stars, data-stars, and its rolled amount, data-delta),
   then four picks and RAISE THEM are pressed. Nothing is set by hand.
   WHAT IT ANSWERS:
     shown   the stars beside each pick on the level-up equal the stars the roll read (his record's) and the stars his door gave
             him (the origin's roll, the hall card, the road's def); after a reload, the same stars
     inside  every rolled amount lies inside the column of the stars shown beside it (the one table, rules.json
             experience.stat_gains_by_stars; Battle Brothers' own until 12/7, one footing since, PERKS NINE, VAMILY rule 577):
             a roll made on other stars shows up here
     means   the mean gain per stat by star count, every door pooled
     sheets  ON ONE SHEET (rule 577, Paolo 12/7: 'I can have 3 stars next to my stats, and it's the same increase compared to the
             other shits'): every starred row against every unstarred row of the same level-up, as the glass shows them, won,
             tied or lost; and how often the biggest number on the sheet sits on a starred row
   USE:  node tools/bohemia_perks7_the_stars_in_play.js [--json out.json]
         const T = require('./tools/bohemia_perks7_the_stars_in_play.js'); const r = await T.measure({ quick: true });
   The gate (gates/the_stars_lead_the_level_up_gate.js) runs measure() and holds what it says.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.dirname(__dirname);
const { chromium } = (function () { try { return require('/opt/node22/lib/node_modules/playwright'); } catch (e) { return require('playwright'); } })();
const J = p => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const RULES = J('records/target/bb/rules.json').experience;
const COLS = RULES.stat_gains_by_stars.value;
const STAT_KEY = { hp: 'HP', fatigue: 'Fatigue', resolve: 'Resolve', initiative: 'Initiative', melee_skill: 'Melee Skill',
  ranged_skill: 'Ranged Skill', melee_defense: 'Melee Defense', ranged_defense: 'Ranged Defense' };
const STATS = Object.keys(STAT_KEY);
function colOf(k, n) { const m = String(COLS[STAT_KEY[k]][n | 0]).split('-').map(Number); return [m[0], m.length > 1 ? m[1] : m[0]]; }
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp',
  '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.css': 'text/css' };
/* the crew door over a page, the way the game lays it (BOH_START.picks() is what the new-game door hands every screen) */
const HOST = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
  + '<style>html,body{margin:0;height:100%;background:#120e0a}</style></head><body>'
  + '<script>window.BOH_START={picks:function(){return window.__PICKS;}};window.__PICKS=null;</script>'
  + '<script src="engine/bohemia_origin_start.js"></script><script src="engine/bohemia_crew_door.js"></script></body></html>';
/* a page with the road's module on it, the city's own storage */
const ROAD = '<!doctype html><html><head><meta charset="utf-8"></head><body>'
  + '<script src="engine/bohemia_money_words.js"></script><script src="engine/bohemia_purse.js"></script>'
  + '<script src="engine/bohemia_hire_lock.js"></script><script src="engine/bohemia_roster.js"></script><script src="slices/bohemia_road_events.js"></script></body></html>';
function serve(plant) {
  const srv = http.createServer((rq, rs) => {
    const u = decodeURIComponent(rq.url.split('?')[0]);
    if (u === '/__host.html') { rs.setHeader('content-type', 'text/html'); return rs.end(HOST); }
    if (u === '/__road.html') { rs.setHeader('content-type', 'text/html'); return rs.end(ROAD); }
    const f = path.join(ROOT, u.replace(/^\/+/, ''));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
    rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream');
    if (plant && plant[u]) { let t = fs.readFileSync(f, 'utf8'); plant[u].forEach(([a, b]) => { t = t.split(a).join(b); }); return rs.end(t); }
    fs.createReadStream(f).pipe(rs);
  });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r(srv)));
}
const FRESH = () => { try { Object.keys(localStorage).filter(k => /^bohemia\./.test(k)).forEach(k => localStorage.removeItem(k)); } catch (e) {} };

/* the crew door opened on the host with these picks; returns the crew screen's frame once its men are in */
async function openCrew(page, base, picks, want) {
  await page.goto(base + '/__host.html', { waitUntil: 'load' });
  await page.waitForFunction(() => window.BohemiaOriginStart && BohemiaOriginStart.data.ready, null, { timeout: 30000 });
  await page.evaluate(p => { window.__PICKS = p; BohemiaCrewDoor.open({ base: 'slices/' }); }, picks);
  let fr = null; for (let i = 0; i < 150 && !fr; i++) { fr = page.frames().find(f => /BOHEMIA_ROSTER_SCREEN/.test(f.url())); if (!fr) await page.waitForTimeout(100); }
  await fr.waitForFunction(n => window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready && BohemiaRosterScreen.state.doorSpoke && BohemiaRosterScreen.state.crew.length >= n, want || 1, { timeout: 30000 });
  await page.waitForTimeout(400);
  return fr;
}
/* every man on the crew screen: his name and the stars his record carries (what the roll reads) */
const MEN = fr => fr.evaluate(() => BohemiaRosterScreen.state.crew.map((m, i) => ({ i, name: m.name, level: m.level, stars: Object.assign({}, m.stars || {}), hired: !!m.hired, dead: !!m.dead })));
/* level man i up once, the way a fight's recap does, read the LEVEL UP off the glass, press four picks and RAISE THEM */
const LEVEL_ONE = `(async (i) => {
  const S = BohemiaRosterScreen.state, C = BohemiaRoster, m = S.crew[i];
  if (!m || m.dead || m.level >= 11) return null;
  const rec = Object.assign({}, m.stars || {});
  const need = C.xpFor(m.level + 1) - (m.xp || 0) + 1;
  BohemiaRosterScreen.afterFight([{ name: m.name, xpGained: need }]);
  BohemiaRosterScreen.choose(i);
  await new Promise(r => setTimeout(r, 0));
  const rl = (m.rolls || [])[0]; if (!rl) return { error: 'no roll waiting', name: m.name, level: m.level };
  const btns = [...document.querySelectorAll('#levelup [data-raise]')];
  const shown = {}; btns.forEach(b => { const k = b.dataset.raise, row = b.classList.contains('bst-row') ? b : b.querySelector('.bst-row') || b,
    ch = b.querySelector('.bst-chg'); shown[k] = { stars: row.dataset.stars != null ? +row.dataset.stars : null, delta: ch ? +ch.dataset.delta : null }; });
  const out = { name: m.name, level: rl.level, rec, gains: Object.assign({}, rl.gains), shown, onGlass: btns.length };
  /* his four: the most stars first (a player raises what is starred), then his order */
  const pick = Object.keys(rl.gains).sort((a, b) => ((m.stars || {})[b] | 0) - ((m.stars || {})[a] | 0)).slice(0, rl.pick);
  pick.forEach(k => { const b = document.querySelector('#levelup [data-raise="' + k + '"]'); if (b) b.click(); });
  const go = document.getElementById('raise'); if (go) go.click();
  out.raised = (m.rolls || [])[0] !== rl; out.picked = pick;
  return out;
})`;
async function levelAll(fr, door, rows, upTo) {
  const men = await MEN(fr);
  for (const man of men) {
    if (man.dead) continue;
    for (let g = 0; g < 12; g++) {
      const r = await fr.evaluate(`${LEVEL_ONE}(${man.i})`);
      if (!r) break; if (r.error) { rows.push(Object.assign({ door }, r)); break; }
      rows.push(Object.assign({ door }, r));
      if (upTo && r.level >= upTo) break;
    }
  }
}

async function measure(opts) {
  opts = opts || {};
  const srv = await serve(opts.plant), base = 'http://127.0.0.1:' + srv.address().port;
  const b = await chromium.launch(), errs = [];
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  const rows = [], doors = { origin: [], hired: [], road: [], reload: [], mended: [] }, notes = [];
  const page0 = await ctx.newPage(); page0.on('pageerror', e => errs.push('host: ' + e.message));
  try {
    await page0.goto(base + '/__host.html', { waitUntil: 'load' });
    await page0.waitForFunction(() => window.BohemiaOriginStart && BohemiaOriginStart.data.ready, null, { timeout: 30000 });
    const origins = await page0.evaluate(() => (BohemiaOriginStart.data.origins.origins || []).filter(o => o.door && o.men && o.men.length).map(o => o.id));
    const list = opts.tiny ? ['wolf'] : opts.quick ? origins.filter(id => ['wolf', 'watch', 'debt'].indexOf(id) >= 0) : origins;

    /* ---------- ORIGIN: a new game for each origin, its once-a-game roll, every man to 11 ---------- */
    for (const id of list) {
      await page0.evaluate(FRESH);
      const picks = await page0.evaluate(id => { const men = BohemiaOriginStart.company(id, 'full'); const o = BohemiaOriginStart.data.origins.origins.find(x => x.id === id);
        return { company: JSON.parse(JSON.stringify(men)), roster: o.roster_cap || 20, cap: o.field_cap || 12, origin: id }; }, id);
      const fr = await openCrew(page0, base, picks, picks.company.length);
      const men = await MEN(fr);
      picks.company.forEach((m, i) => doors.origin.push({ origin: id, i, door: m.stars || null, screen: (men[i] || {}).stars || null, name: (men[i] || {}).name }));
      await levelAll(fr, 'origin:' + id, rows);
    }

    /* ---------- HIRED: the hall at a town and a fortress, each card's stars, a real tap on Hire ---------- */
    await page0.evaluate(FRESH);
    const sp = await ctx.newPage(); sp.on('pageerror', e => errs.push('town: ' + e.message));
    await sp.goto(base + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
    await sp.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready() && window.BohemiaRoster, null, { timeout: 30000 });
    const hallAt = [['town', 'BLUE DIAMOND', 3], ['fortress', 'NELLIS GATE', 5], ['town', 'GOODSPRINGS', 9]].slice(0, opts.tiny ? 1 : opts.quick ? 2 : 3);
    for (const [tier, name, day] of hallAt) {
      for (let t = 0; t < (opts.tiny ? 2 : 6); t++) {
        await sp.evaluate(o => { const c = document.getElementById('close'); if (BohemiaSettlement.state.open && c) c.click();
          BohemiaSettlement.open({ place: { name: o.name, tier: o.tier }, traits: [], day: o.day, batteries: 99999 }); }, { name, tier, day });
        await sp.waitForTimeout(300);
        const hx = await sp.evaluate(() => BohemiaSettlement.where('hall'));
        if (hx) await sp.touchscreen.tap(hx.x, hx.y);
        await sp.waitForFunction(() => BohemiaSettlement.state.open === 'hall' && document.querySelectorAll('#sheet.on .hire').length > 0, null, { timeout: 15000 }).catch(() => {});
        await sp.waitForFunction(() => BohemiaSettlement.ceilReady && BohemiaSettlement.ceilReady(), null, { timeout: 15000 }).catch(() => {});
        await sp.waitForTimeout(250);
        /* the first card still for hire: its stars off its own rows, then a real tap on its Hire */
        const card = await sp.evaluate(() => { const c = [...document.querySelectorAll('#sheet.on .hire')].find(x => { const a = [...x.querySelectorAll('button.act')].find(b => /Hire/.test(b.textContent)); return a && !a.disabled; });
          if (!c) return null; const st = {}; c.querySelectorAll('[data-stat][data-stars]').forEach(r => { if (+r.dataset.stars) st[r.dataset.stat] = +r.dataset.stars; });
          const a = [...c.querySelectorAll('button.act')].find(b => /Hire/.test(b.textContent)); a.scrollIntoView({ block: 'center' }); const r = a.getBoundingClientRect();
          const nm = (c.querySelector('.hname, .hhead b, .hhead') || {}).textContent || ''; return { id: c.dataset.id, rare: !!c.dataset.rare, stars: st, x: r.x + r.width / 2, y: r.y + r.height / 2, name: nm.trim().slice(0, 40) }; });
        if (!card) break;
        const before = await sp.evaluate(() => { try { return JSON.parse(localStorage.getItem('bohemia.hired.v1') || '[]').length; } catch (e) { return 0; } });
        await sp.touchscreen.tap(card.x, card.y); await sp.waitForTimeout(250);
        const after = await sp.evaluate(() => { try { return JSON.parse(localStorage.getItem('bohemia.hired.v1') || '[]'); } catch (e) { return []; } });
        if (after.length > before) doors.hired.push({ at: name, card: card.stars, rare: card.rare, def: after[after.length - 1].stars, name: after[after.length - 1].name });
        else notes.push('a Hire tap at ' + name + ' hired nobody (card ' + card.id + ')');
      }
    }
    await sp.close();

    /* ---------- ROAD: men joining from the road's own rows ---------- */
    const rp = await ctx.newPage(); rp.on('pageerror', e => errs.push('road: ' + e.message));
    await rp.goto(base + '/__road.html', { waitUntil: 'load' });
    await rp.waitForFunction(() => window.BohemiaRoadEvents, null, { timeout: 20000 });
    const roadMen = [['farmhand', 'A STRANGER'], ['brawler', 'THE TOLL MAN'], ['militia', 'A RUNAWAY'], ['thief', 'THE KID']].slice(0, opts.tiny ? 2 : opts.quick ? 3 : 4);
    /* AN OLD SAVE: a man the road gave before it rolled his stars, kept as he was (stars {}), mended once at the crew screen */
    await rp.evaluate(() => { const h = JSON.parse(localStorage.getItem('bohemia.hired.v1') || '[]'); h.push({ name: 'OLD ROAD MAN', hid: 'rold1', day: 2, background: 'farmhand', jobs: [],
      stats: { hp: 55, fatigue: 95, resolve: 35, initiative: 105, melee_skill: 50, ranged_skill: 38, melee_defense: 2, ranged_defense: 3 }, base: null, traits: [], trait: null, stars: {}, look: null, kit: [], gear: {}, from: 'road' });
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(h)); });
    for (const [bg, nm] of roadMen) {
      await rp.evaluate(o => { try { BohemiaRoadEvents.apply({ man: { n: 1, name: o.nm, bg: o.bg } }, { name: 'the road', why: 'the road' }); } catch (e) { window.__roadErr = String(e); } }, { bg, nm });
      await rp.waitForTimeout(400);
    }
    const roadDefs = await rp.evaluate(() => { try { return JSON.parse(localStorage.getItem('bohemia.hired.v1') || '[]').filter(d => d.from === 'road'); } catch (e) { return []; } });
    const roadErr = await rp.evaluate(() => window.__roadErr || null); if (roadErr) notes.push('road: ' + roadErr);
    roadDefs.forEach(d => { if (d.name === 'OLD ROAD MAN') doors.mended.push({ name: d.name, def: d.stars || null }); else doors.road.push({ name: d.name, def: d.stars || null }); });
    await rp.close();

    /* the hired and the road men on the crew screen (beside a small origin's three), every man to level 6 */
    const picks2 = await page0.evaluate(() => { const men = BohemiaOriginStart.company('newcrew', 'full'); return { company: JSON.parse(JSON.stringify(men)), roster: 20, cap: 12, origin: 'newcrew' }; });
    let fr2 = await openCrew(page0, base, picks2, picks2.company.length + doors.hired.length + doors.road.length);
    const men2 = await MEN(fr2);
    doors.hired.forEach(h => { const m = men2.find(x => x.name === h.name); h.screen = m ? m.stars : null; });
    doors.road.forEach(h => { const m = men2.find(x => x.name === h.name); h.screen = m ? m.stars : null; });
    doors.mended.forEach(h => { const m = men2.find(x => x.name === h.name); h.screen = m ? m.stars : null; });
    const tag = n => { const h = doors.hired.find(x => x.name === n); if (h) return 'hired'; if (doors.road.find(x => x.name === n) || doors.mended.find(x => x.name === n)) return 'road'; return 'origin:newcrew'; };
    for (const m of men2) { for (let g = 0; g < 12; g++) { const r = await fr2.evaluate(`${LEVEL_ONE}(${m.i})`); if (!r) break; rows.push(Object.assign({ door: tag(m.name) }, r)); if (r.error || r.level >= 6) break; } }
    const beforeReload = await MEN(fr2);

    /* ---------- RELOAD: the tab gone, the link opened again on the same phone, the crew door again ---------- */
    await page0.close();
    const page1 = await ctx.newPage(); page1.on('pageerror', e => errs.push('reload: ' + e.message));
    fr2 = await openCrew(page1, base, picks2, beforeReload.length);
    const afterReload = await MEN(fr2);
    doors.mended.forEach(h => { const a = afterReload.find(x => x.name === h.name); h.again = a ? a.stars : null; });
    beforeReload.forEach(m => { const a = afterReload.find(x => x.name === m.name); doors.reload.push({ name: m.name, before: m.stars, after: a ? a.stars : null, levelBefore: m.level, level: a ? a.level : null }); });
    for (const m of afterReload) { for (let g = 0; g < 12; g++) { const r = await fr2.evaluate(`${LEVEL_ONE}(${m.i})`); if (!r) break; rows.push(Object.assign({ door: 'reload:' + tag(m.name) }, r)); if (r.error) break; } }
    await page1.close();
  } finally { await b.close(); srv.close(); }
  return summarize(rows, doors, errs, notes);
}

const same = (a, b) => { a = a || {}; b = b || {}; const ks = new Set(Object.keys(a).filter(k => a[k]).concat(Object.keys(b).filter(k => b[k]))); for (const k of ks) if ((a[k] | 0) !== (b[k] | 0)) return false; return true; };
function summarize(rows, doors, errs, notes) {
  const ups = rows.filter(r => !r.error);
  const bad = { shownVsRoll: [], outside: [], glass: [], notRaised: [] };
  const sums = {};   /* stat -> stars -> [sum, n] */
  STATS.forEach(k => { sums[k] = [0, 1, 2, 3].map(() => [0, 0]); });
  ups.forEach(r => {
    if (r.onGlass !== 8) bad.glass.push(r.name + ' L' + r.level + ': ' + r.onGlass + ' picks on the glass');
    if (!r.raised) bad.notRaised.push(r.name + ' L' + r.level);
    STATS.forEach(k => {
      const sh = r.shown[k] || {}, rec = (r.rec || {})[k] | 0, g = r.gains[k];
      if (sh.stars !== rec || sh.delta !== g) bad.shownVsRoll.push(r.door + ' ' + r.name + ' L' + r.level + ' ' + k + ': shown ' + sh.stars + ' stars +' + sh.delta + ', his record ' + rec + ' rolled +' + g);
      const [lo, hi] = colOf(k, sh.stars | 0);
      if (!(g >= lo && g <= hi)) bad.outside.push(r.door + ' ' + r.name + ' L' + r.level + ' ' + k + ': +' + g + ' outside ' + lo + '-' + hi + ' (' + sh.stars + ' stars shown)');
      const s = sums[k][rec]; s[0] += g; s[1]++;
    });
  });
  const means = {}; STATS.forEach(k => { means[k] = sums[k].map(([s, n], st) => ({ stars: st, n, mean: n ? +(s / n).toFixed(3) : null, table: (colOf(k, st)[0] + colOf(k, st)[1]) / 2 })); });
  /* ON ONE SHEET (PERKS NINE 12/7, rule 577): the glass's own stars and amounts, starred rows against unstarred rows */
  const sheets = { n: 0, pairs: 0, won: 0, tied: 0, lost: 0, topStarred: 0 };
  ups.forEach(r => {
    const ks = STATS.filter(k => r.shown[k] && r.shown[k].delta != null), st = ks.filter(k => (r.shown[k].stars | 0) > 0), un = ks.filter(k => !(r.shown[k].stars | 0));
    if (!st.length || !un.length) return;
    sheets.n++;
    st.forEach(a => un.forEach(b => { const x = r.shown[a].delta, y = r.shown[b].delta; sheets.pairs++; if (x > y) sheets.won++; else if (x === y) sheets.tied++; else sheets.lost++; }));
    const top = Math.max.apply(null, ks.map(k => r.shown[k].delta)); if (!un.some(k => r.shown[k].delta === top)) sheets.topStarred++;
  });
  /* the doors: does the screen show what the door gave him, and does a reload keep it */
  const doorBad = [];
  doors.origin.forEach(d => { if (!same(d.door, d.screen)) doorBad.push('origin ' + d.origin + ' man ' + d.i + ' (' + d.name + '): door ' + JSON.stringify(d.door) + ', screen ' + JSON.stringify(d.screen)); });
  doors.hired.forEach(d => { if (!same(d.card, d.def) || !same(d.def, d.screen)) doorBad.push('hired at ' + d.at + ' ' + d.name + ': card ' + JSON.stringify(d.card) + ', kept ' + JSON.stringify(d.def) + ', screen ' + JSON.stringify(d.screen)); });
  doors.road.forEach(d => { if (!same(d.def, d.screen)) doorBad.push('road ' + d.name + ': kept ' + JSON.stringify(d.def) + ', screen ' + JSON.stringify(d.screen)); });
  doors.reload.forEach(d => { if (!same(d.before, d.after)) doorBad.push('reload ' + d.name + ': before ' + JSON.stringify(d.before) + ', after ' + JSON.stringify(d.after));
    else if (!(d.level >= d.levelBefore)) doorBad.push('reload ' + d.name + ': level ' + d.levelBefore + ' before, ' + d.level + ' after'); });
  doors.mended.forEach(d => { if (!same(d.screen, d.again)) doorBad.push('an old road man mended twice ' + d.name + ': ' + JSON.stringify(d.screen) + ' then ' + JSON.stringify(d.again)); });
  /* every man has Battle Brothers' three talents (the Lone Wolf his three at three) */
  const starCount = s => Object.keys(s || {}).filter(k => (s[k] | 0) > 0).length;
  const noStars = [].concat(doors.origin.map(d => ({ door: 'origin ' + d.origin, name: d.name, s: d.screen })), doors.hired.map(d => ({ door: 'hired', name: d.name, s: d.screen })), doors.road.map(d => ({ door: 'road', name: d.name, s: d.screen })), doors.mended.map(d => ({ door: 'an old road man', name: d.name, s: d.screen })))
    .filter(d => starCount(d.s) !== 3).map(d => d.door + ' ' + d.name + ': ' + starCount(d.s) + ' starred stats');
  const byDoor = {}; ups.forEach(r => { const d = r.door.split(':')[0] + (r.door.indexOf('reload') === 0 ? '' : ''); byDoor[d] = (byDoor[d] || 0) + 1; });
  return { levelUps: ups.length, byDoor, errors: rows.filter(r => r.error), bad, doorBad, noStars, means, sheets, doors, pageErrors: errs, notes };
}

function table(r) {
  const L = [];
  L.push('level-ups read off the glass: ' + r.levelUps + ' (' + Object.keys(r.byDoor).map(k => k + ' ' + r.byDoor[k]).join(', ') + ')');
  L.push('stat            no star        1 star         2 stars        3 stars   (mean rolled, n, the table\'s middle)');
  STATS.forEach(k => L.push((k + '               ').slice(0, 16) + r.means[k].map(c => ((c.mean == null ? '  -  ' : c.mean.toFixed(2)) + ' n' + c.n + ' (' + c.table + ')          ').slice(0, 15)).join('')));
  if (r.sheets && r.sheets.pairs) L.push('on one sheet (' + r.sheets.n + ' sheets): a starred row against an unstarred row won ' + (100 * r.sheets.won / r.sheets.pairs).toFixed(1) + '%, tied ' + (100 * r.sheets.tied / r.sheets.pairs).toFixed(1) + '%, lost ' + (100 * r.sheets.lost / r.sheets.pairs).toFixed(1) + '%; the biggest number sat only on starred rows on ' + (100 * r.sheets.topStarred / r.sheets.n).toFixed(1) + '% of sheets');
  L.push('shown != rolled: ' + r.bad.shownVsRoll.length + '; a roll outside its shown column: ' + r.bad.outside.length + '; a door that changed his stars: ' + r.doorBad.length + '; a man without three stars: ' + r.noStars.length);
  r.doorBad.slice(0, 12).forEach(x => L.push('  DOOR ' + x));
  r.noStars.slice(0, 12).forEach(x => L.push('  STARS ' + x));
  r.bad.shownVsRoll.slice(0, 6).forEach(x => L.push('  SHOWN ' + x));
  r.bad.outside.slice(0, 6).forEach(x => L.push('  OUTSIDE ' + x));
  if (r.errors.length) L.push('  errors: ' + JSON.stringify(r.errors.slice(0, 3)));
  if (r.pageErrors.length) L.push('  page errors: ' + r.pageErrors.slice(0, 4).join(' | '));
  if (r.notes.length) L.push('  notes: ' + r.notes.slice(0, 4).join(' | '));
  return L.join('\n');
}
module.exports = { measure, summarize, table, colOf, STATS, COLS, serve, openCrew, MEN, LEVEL_ONE, FRESH };
if (require.main === module) {
  const a = process.argv.slice(2), out = a.indexOf('--json') >= 0 ? a[a.indexOf('--json') + 1] : null;
  measure({ quick: a.indexOf('--quick') >= 0 }).then(r => { console.log(table(r)); if (out) fs.writeFileSync(out, JSON.stringify(r, null, 1)); })
    .catch(e => { console.error(e); process.exit(1); });
}
