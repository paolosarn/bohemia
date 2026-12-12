/* HIS STARS, PLAINLY (CHARACTER 6, 11/30/26; VAMILY rule 499(j), note 11 of records/BOHEMIA_PAOLO_PLAYS_BATTLE_BROTHERS_FROM_THE_TOP_11_30_26.md).
   PAOLO 11/30: 'his background is a wild man. Strong stats all around. And stars in melee defense, melee offense, and health. Ideally,
   I would want him to have stars in fatigue.' Note 1: he raises 'his stamina, his confidence... and his speed in battle'. The
   coordinator: show each man's stars plainly on his card, on the level-up pick and where he hires, readable on a phone; name the stats
   in Battle Brothers' words with his beside them (FATIGUE = stamina, RESOLVE = confidence, INITIATIVE = speed).
   MEASURED BEFORE (main d100429b0, his phone upright 390 x 844): no stat was named anywhere on the three screens (an icon, its stars,
   a bar; the name only a tap away, in Battle Brothers' word alone); in the hall as the game lays it (UI 9's dense row) a man's stars
   were 5 px marks stacked in a 5 px column after the number, so two stars read as an arrow and three ran onto the bar.

   S  THE ONE TABLE: engine/bohemia_stats.js say() is Battle Brothers' word with his in brackets: FATIGUE (stamina), RESOLVE
      (confidence), INITIATIVE (speed), HITPOINTS (health); the defences carry no word of his.
   On his phone upright (390 x 844, touch), the crew screen opened the game's way (engine/bohemia_crew_door.js, the stranger's six):
   C1 THE CARD: every starred stat's bar carries its name (Battle Brothers' short word) and his word where he has one, and no
      unstarred stat is named; each name whole (nothing cut) and at least 11 px.
   C2 A TAP on a starred stat says it in both words ('RESOLVE (confidence) 42, 1 star...').
   L1 THE LEVEL-UP: all eight picks named, whole, at least 11 px; FATIGUE's says stamina, RESOLVE's confidence, INITIATIVE's speed.
   On his phone on its side (844 x 390): L2 no name is cut: each is whole or not drawn (a bar too short drops his word, then the name).
   The hall as the game lays it (the settlement screen, a tap on the hall, UI 9's fit), upright:
   H1 every man's stars are the kit's 7 px star, side by side (one top, x rising), above their stat's number (their bottom at or over
      the number's top), inside their own column, and as many as his talents hold.
   H2 a held finger names each stat in both words: what the game's own hold shows (slices/bohemia_ui_nothing_pops.js, loaded as the
      demo loads it) on each of his eight rows is say() and what the stat does, never the card's words (CHARACTER 9 12/5: MEASURED,
      it showed his trait's words on every stat; the title alone was never what a finger reads).
   H3 a held finger on the man says his stars whole: the card's own words, then starWords() of his talents (Battle Brothers' hire:
      a recruit's talents read before you pay).
   Q  THE SQUAD UP CLOSE (a new game's first look at his men; it said 'FAT ** RES * INI *'): a line a starred stat, most stars first,
      the stars and say()'s words (HITPOINTS (health), MELEE DEFENCE, MELEE SKILL (attack)), 11 px or more, no three-letter codes.
   E  nothing thrown.
   --plant: the card's name on every row; the names at 10 px; UI 9's stacked marks put back; the hall's title Battle Brothers' word
   alone; the card's words over the stat's (the nearest not answering); his stars not joined to the card's words; the close-up's
   words not from the table: each must turn its leg red.
   RE-AIMED 12/12 BY STATS ONE (VAMILY rules 615 and 616, newest date wins): the eight are the BOHEMIAN names now (BLOCK, OFFENSE,
   HEALTH, ENDURANCE, MARKSMANSHIP, INITIATIVE, AVOIDANCE, NERVE), his own words, so no second word rides in brackets: S holds say() to
   the BOHEMIAN name with none; C1, C2 and L1 keep every leg but the bracket; in the hall (616) a man's stars sit ON THEIR STAT'S ROW,
   between its letters and its number, never floating above it (H1); the close-up's lines are in the BOHEMIAN order (Q).
   Run: node gates/his_stars_plainly_gate.js [--plant] */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.dirname(__dirname);
const T = require(path.join(ROOT, 'tools', 'bohemia_ui_company_screen_count.js'));
const { chromium } = require('playwright');
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined && x !== '' ? '  [' + String(x).slice(0, 400) + ']' : '')); return g; };
const HIS = {};   /* STATS ONE (rule 615): no word of his beside the name; the name IS his word */
const BOHEMIAN = { melee_defense: 'BLOCK', melee_skill: 'OFFENSE', hp: 'HEALTH', fatigue: 'ENDURANCE', ranged_skill: 'MARKSMANSHIP', initiative: 'INITIATIVE', ranged_defense: 'AVOIDANCE', resolve: 'NERVE' };
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav' };
const HOST = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
  + '<style>html,body{margin:0;height:100%;background:#120e0a}</style></head><body>'
  + '<script>window.BOH_START={picks:function(){return window.__PICKS;}};window.__PICKS=null;</script>'
  + '<script src="engine/bohemia_crew_door.js"></script></body></html>';
const SQUAD = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'
  + '<script src="bohemia_ui_materials.js"></script><script src="bohemia_the_squad_up_close.js"></script></body></html>';
function serve(plant) {
  const srv = http.createServer((rq, rs) => {
    const u = decodeURIComponent(rq.url.split('?')[0]);
    if (u === '/__host.html') { rs.setHeader('content-type', 'text/html'); return rs.end(HOST); }
    if (u === '/slices/__squad.html') { rs.setHeader('content-type', 'text/html'); return rs.end(SQUAD); }
    const f = path.join(ROOT, u.replace(/^\/+/, ''));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
    rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream');
    if (plant && plant[u]) { let t = fs.readFileSync(f, 'utf8'); plant[u].forEach(([a, b]) => { if (t.indexOf(a) < 0) console.log('  (plant did not find its text in ' + u + ')'); t = t.split(a).join(b); }); return rs.end(t); }
    fs.createReadStream(f).pipe(rs);
  });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r(srv)));
}
/* the names on the bars under a selector, read off the glass */
const NAMES = sel => [...document.querySelectorAll(sel)].map(r => {
  const nm = r.querySelector('.bst-nm'), st = r.querySelector('.bst-st');
  if (!nm) return { k: r.dataset.stat, stars: st ? st.querySelectorAll('.bmstar').length : 0, named: false };
  const cs = getComputedStyle(nm), shown = cs.display !== 'none' && nm.getBoundingClientRect().width > 0, after = getComputedStyle(nm, '::after');
  const his = after.display !== 'none' && after.content && after.content !== 'none' && after.content !== 'normal' ? after.content.replace(/["']/g, '') : '';
  return { k: r.dataset.stat, stars: st ? st.querySelectorAll('.bmstar').length : 0, named: shown, text: nm.textContent, his: his,
    px: parseFloat(cs.fontSize), cut: shown && nm.scrollWidth > nm.clientWidth + 1 };
});

async function crew(b, plant, L) {
  const srv = await serve(plant), port = srv.address().port, errs = [];
  /* upright */
  const ctx = await b.newContext(T.PROFILES.phone), page = await ctx.newPage(); page.on('pageerror', e => errs.push(e.message));
  try {
    const fr = await T.openCrew(page, port);
    const man = n => fr.evaluate(n => { const S = BohemiaRosterScreen.state, i = S.crew.findIndex(m => m.name === n); return '.cell[data-man="' + i + '"]'; }, n);
    const S0 = await fr.evaluate(() => { const B = BohemiaStats; return { say: B.ORDER.map(k => [k, B.say(k)]) }; });
    const sayOk = S0.say.length === 8 && S0.say.every(([k, w]) => w === BOHEMIAN[k]);
    const defs = S0.say.every(([k, w]) => !/\(/.test(w));
    L.S = ok('S the one table: say() is the BOHEMIAN name alone (rule 615), in the BOHEMIAN order, no word in brackets', sayOk && defs && S0.say.map(x => x[1].charAt(0)).join('') === 'BOHEMIAN', S0.say.map(x => x[1]).join(' | '));
    await fr.click('#views button[data-view="man"]'); await page.waitForTimeout(400);   /* RE-AIMED 12/6 BY UI TEN (rule 549): his eight are STATS, one tap on its tab */
    const c1 = [];
    for (const who of ['YOU', 'RAUL', 'OSO']) {
      await fr.click(await man(who)); await page.waitForTimeout(350);
      const rows = await fr.evaluate(NAMES, '#card .stats [data-stat]');
      rows.forEach(r => {
        if (r.stars > 0 && !r.named) c1.push(who + ' ' + r.k + ' starred, not named');
        if (r.stars === 0 && r.named) c1.push(who + ' ' + r.k + ' named, not starred');
        if (r.named && (r.cut || r.px < 11)) c1.push(who + ' ' + r.k + ' ' + (r.cut ? 'cut' : r.px + ' px'));
        if (r.named && HIS[r.k] && r.his.toLowerCase() !== '(' + HIS[r.k] + ')') c1.push(who + ' ' + r.k + ' his word ' + JSON.stringify(r.his));
      });
      c1.push.apply(c1, []);
    }
    L.C1 = ok('C1 THE CARD (upright): every starred stat named on its bar, his word beside it, no unstarred one named, whole, 11 px or more', !c1.length, c1.slice(0, 5).join('; '));
    /* C2 the tap on OSO's starred resolve */
    await fr.click(await man('OSO')); await page.waitForTimeout(350);
    const starredK = await fr.evaluate(() => { const S = BohemiaRosterScreen.state, m = S.crew[S.sel]; return Object.keys(m.stars).find(k => m.stars[k] > 0 && ['fatigue', 'resolve', 'initiative', 'hp'].indexOf(k) >= 0) || Object.keys(m.stars)[0]; });
    await fr.click('#card .stats [data-stat="' + starredK + '"]'); await page.waitForTimeout(250);
    const said = await fr.evaluate(() => { const s = document.getElementById('said'); return s ? s.innerText : ''; });
    const want = (HIS[starredK] ? '(' + HIS[starredK] + ')' : '');
    L.C2 = ok('C2 a tap on a starred stat says it in both words and its stars', (!want || said.indexOf(want) >= 0) && /\bstars?\b/.test(said), starredK + ': ' + said.slice(0, 120));
    /* L1 the level-up on BOOKIE */
    await fr.click(await man(T.THIRD)); await page.waitForTimeout(450);
    const picks = await fr.evaluate(NAMES, '#levelup [data-raise]');
    const l1 = [];
    if (picks.length !== 8) l1.push(picks.length + ' picks');
    picks.forEach(r => { if (!r.named) l1.push(r.k + ' not named'); else { if (r.cut) l1.push(r.k + ' cut'); if (r.px < 11) l1.push(r.k + ' ' + r.px + ' px');
      if (HIS[r.k] && r.his.toLowerCase() !== '(' + HIS[r.k] + ')') l1.push(r.k + ' his word ' + JSON.stringify(r.his)); } });
    L.L1 = ok('L1 THE LEVEL-UP (upright): all eight picks named, whole, 11 px or more, in the BOHEMIAN names', !l1.length, l1.slice(0, 6).join('; ') || picks.map(r => r.text + (r.his ? ' ' + r.his : '')).join(' | '));
  } catch (e) { ok('the crew screen ran (upright)', false, e && e.message); }
  await ctx.close();
  /* on its side */
  const c2 = await b.newContext({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true }), p2 = await c2.newPage(); p2.on('pageerror', e => errs.push(e.message));
  try {
    const fr = await T.openCrew(p2, port);
    const man = n => fr.evaluate(n => { const S = BohemiaRosterScreen.state, i = S.crew.findIndex(m => m.name === n); return '.cell[data-man="' + i + '"]'; }, n);
    const l2 = []; let shown = 0;
    for (const who of ['RAUL', T.THIRD]) {
      await fr.click(await man(who)); await p2.waitForTimeout(400);
      const rows = (await fr.evaluate(NAMES, '#card .stats [data-stat]')).concat(await fr.evaluate(NAMES, '#levelup [data-raise]'));
      rows.forEach(r => { if (r.named) { shown++; if (r.cut) l2.push(who + ' ' + r.k + ' cut ' + r.text); if (r.px < 11) l2.push(who + ' ' + r.k + ' ' + r.px + ' px'); } });
    }
    L.L2 = ok('L2 on its side: no name is cut (whole, or not drawn on a bar too short)', !l2.length, (shown + ' shown whole; ') + l2.slice(0, 4).join('; '));
  } catch (e) { ok('the crew screen ran (on its side)', false, e && e.message); }
  await c2.close();
  L.errs = (L.errs || []).concat(errs.filter(e => !/ResizeObserver/.test(e)));
  srv.close();
}

async function hall(b, plant, L) {
  const srv = await serve(plant), port = srv.address().port, errs = [];
  const ctx = await b.newContext(T.PROFILES.phone), p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
  try {
    await p.goto('http://127.0.0.1:' + port + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
    await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready() && window.BohemiaRoster, null, { timeout: 30000 });
    await p.addScriptTag({ url: 'bohemia_ui_no_scroll.js' });   /* the game lays the hall with UI 9's fit, as the demo and the alpha load it */
    await p.addScriptTag({ url: 'bohemia_ui_nothing_pops.js' });   /* the game's held finger, as the demo loads it */
    await p.waitForFunction(() => window.BohemiaPops && BohemiaPops.data.stats, null, { timeout: 10000 }).catch(() => {});
    await p.evaluate(() => BohemiaSettlement.open({ place: { name: 'BLUE DIAMOND', tier: 'town' }, traits: [], day: 1, batteries: 3000 })); await p.waitForTimeout(500);
    const hx = await p.evaluate(() => BohemiaSettlement.where('hall')); if (hx) await p.touchscreen.tap(hx.x, hx.y);
    await p.waitForFunction(() => document.querySelectorAll('#sheet.on .hire .hstats .bst-row').length >= 8 && /\bns-d1\b/.test(document.getElementById('sheet').className), null, { timeout: 20000 }).catch(() => {});
    await p.waitForTimeout(900);
    const H = await p.evaluate(() => {
      const S = BohemiaSettlement, R = S.recruits(), sheet = document.getElementById('sheet'), out = { cls: sheet.className, men: [] };
      [...document.querySelectorAll('#sheet.on .hire')].forEach(h => {
        const r = R.find(x => x.id === h.dataset.id) || {}, tal = S.talentsOf(r) || [], want = {}; tal.forEach(x => { if (x && x.k) want[x.k] = x.n; });
        const cells = [...h.querySelectorAll('.hstats span.bst-row')].map(c => { const q = c.getBoundingClientRect(), n = c.querySelector('.bst-n'), nq = n ? n.getBoundingClientRect() : null, ab = c.querySelector('.bst-ab'), aq = ab ? ab.getBoundingClientRect() : null;
          const st = [...c.querySelectorAll('.bst-st .bmstar')].map(s => { const z = s.getBoundingClientRect(); return [z.left, z.top, z.width, z.height, z.right, z.bottom]; });
          const tip = window.BohemiaPops ? BohemiaPops.tip(document, c, q.left + 4, q.top + 4) : null;
          return { k: c.dataset.stat, title: c.title, L: q.left, R: q.right, T: q.top, B: q.bottom, numTop: nq ? nq.top : null, numL: nq ? nq.left : null, abR: aq ? aq.right : null, st: st, tip: tip && { how: tip.how, head: tip.head, line: tip.line } }; });
        const hd = h.querySelector('.hhead') || h, hq = hd.getBoundingClientRect(), ht = window.BohemiaPops ? BohemiaPops.tip(document, hd, hq.left + 4, hq.top + 4) : null;
        out.men.push({ name: r.name, want: want, cells: cells, onHim: ht && ht.line, words: window.BohemiaStats ? BohemiaStats.starWords(want) : null });
      });
      out.say = {}; BohemiaStats.ORDER.forEach(k => { out.say[k] = BohemiaStats.say(k); });
      return out; });
    const h1 = [], h2 = [];
    H.men.forEach(m => m.cells.forEach(c => {
      const n = c.st.length, w = m.want[c.k] | 0;
      if (n !== w) h1.push(m.name + ' ' + c.k + ' ' + n + ' stars, his talents ' + w);
      if (n) {
        if (c.st.some(s => Math.abs(s[2] - 7) > 0.5 || Math.abs(s[3] - 7) > 0.5)) h1.push(m.name + ' ' + c.k + ' a star not 7 px (' + c.st.map(s => s[2].toFixed(1) + 'x' + s[3].toFixed(1)).join(',') + ')');
        if (c.st.some(s => Math.abs(s[1] - c.st[0][1]) > 0.5)) h1.push(m.name + ' ' + c.k + ' stars stacked, not side by side');
        for (let i = 1; i < n; i++) if (c.st[i][0] < c.st[i - 1][4] - 0.5) h1.push(m.name + ' ' + c.k + ' stars overlap');
        /* RE-AIMED 12/12 (rule 616): ON THEIR OWN ROW, between the stat's letters and its number, never floating above it */
        if (c.st.some(s => s[1] < c.T - 0.5 || s[5] > c.B + 0.5)) h1.push(m.name + ' ' + c.k + ' stars off their row (' + c.st.map(s => s[1].toFixed(1) + '-' + s[5].toFixed(1)).join(',') + ' row ' + c.T.toFixed(1) + '-' + c.B.toFixed(1) + ')');
        if (c.numL != null && c.st.some(s => s[4] > c.numL + 0.5)) h1.push(m.name + ' ' + c.k + ' stars over or after the number');
        if (c.abR == null || c.st.some(s => s[0] < c.abR - 0.5)) h1.push(m.name + ' ' + c.k + ' stars not after the stat\'s letters');
        if (c.st.some(s => s[0] < c.L - 0.5 || s[4] > c.R + 0.5)) h1.push(m.name + ' ' + c.k + ' stars out of their column');
      }
      if (c.title !== H.say[c.k]) h2.push(m.name + ' ' + c.k + ' title ' + JSON.stringify(c.title));
      if (!c.tip || c.tip.how !== 'stat' || c.tip.head !== H.say[c.k].toUpperCase() || !c.tip.line) h2.push(m.name + ' ' + c.k + ' a held finger shows ' + JSON.stringify(c.tip));
    }));
    const h3 = [];
    H.men.forEach(m => { if (!m.words || !m.onHim || m.onHim.indexOf(m.words) < 0 || m.onHim.indexOf(m.words) !== m.onHim.length - m.words.length) h3.push(m.name + ': ' + JSON.stringify(m.onHim)); });
    const nStars = H.men.reduce((a, m) => a + m.cells.reduce((b2, c) => b2 + c.st.length, 0), 0);
    L.H1 = ok('H1 THE HALL (upright, UI 9\'s fit: ' + H.cls + '): every man\'s stars the kit\'s 7 px star, side by side, ON THEIR STAT\'S ROW between its letters and its number (rule 616), as many as his talents', H.men.length > 0 && nStars > 0 && !h1.length, H.men.length + ' men, ' + nStars + ' stars; ' + h1.slice(0, 4).join('; '));
    L.H2 = ok('H2 a held finger names each stat in both words (the game\'s own hold on each row: say() and what it does)', H.men.length > 0 && !h2.length, h2.slice(0, 3).join('; ') || H.men[0].cells.slice(0, 2).map(c => c.tip.head + ': ' + c.tip.line).join(' | '));
    L.H3 = ok('H3 a held finger on the man says his stars whole, after the card\'s own words', H.men.length > 0 && !h3.length, h3.slice(0, 2).join('; ') || H.men[0].onHim);
  } catch (e) { ok('the hall ran', false, e && e.message); }
  await ctx.close();
  L.errs = (L.errs || []).concat(errs.filter(e => !/ResizeObserver/.test(e)));
  srv.close();
}

/* Q THE SQUAD UP CLOSE (a new game's first look at his men, slices/bohemia_the_squad_up_close.js): it said 'FAT ** RES * INI *' */
async function squad(b, plant, L) {
  const srv = await serve(plant), port = srv.address().port, errs = [];
  const ctx = await b.newContext(T.PROFILES.phone), p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
  try {
    await p.goto('http://127.0.0.1:' + port + '/slices/__squad.html', { waitUntil: 'load' });
    const STARS = { melee_defense: 2, melee_skill: 1, hp: 3 };   /* his Wildman: 'stars in melee defense, melee offense, and health' */
    await p.evaluate(st => BohemiaSquadUpClose.play({ men: [{ name: 'THE WILDMAN', look: 'you', trade: 'wildman', stars: st }], origin: 'wolf', base: '../engine/' }), STARS);
    await p.waitForFunction(() => document.querySelectorAll('#squadup .stl').length > 0, null, { timeout: 8000 }).catch(() => {});
    await p.waitForTimeout(300);
    const Q = await p.evaluate(() => ({ lines: [...document.querySelectorAll('#squadup .stl')].map(l => ({ k: l.dataset.stat, n: +l.dataset.stars, text: l.textContent.replace(/\u2605/g, '').trim(),
      px: parseFloat(getComputedStyle(l).fontSize), drawn: l.querySelectorAll('.bmstar').length })), all: (document.querySelector('#squadup .st') || {}).textContent || '',
      say: window.BohemiaStats ? BohemiaStats.ORDER.reduce((o, k) => (o[k] = BohemiaStats.say(k), o), {}) : null }));
    const q = [], want = ['melee_defense', 'melee_skill', 'hp'];   /* RE-AIMED 12/12 (rule 615): the BOHEMIAN order, like every list of the eight */
    if (!Q.say) q.push('the one table never loaded');
    if (Q.lines.map(l => l.k).join(',') !== want.join(',')) q.push('order ' + Q.lines.map(l => l.k + l.n).join(','));
    Q.lines.forEach(l => { if (Q.say && l.text !== Q.say[l.k]) q.push(l.k + ' says ' + JSON.stringify(l.text)); if (l.n !== STARS[l.k]) q.push(l.k + ' ' + l.n + ' stars');
      if (l.drawn && l.drawn !== STARS[l.k]) q.push(l.k + ' draws ' + l.drawn); if (l.px < 11) q.push(l.k + ' ' + l.px + ' px'); });
    if (/\b(FAT|RES|INI|MSK|RSK|MDF|RDF)\b/.test(Q.all)) q.push('letters: ' + Q.all);
    L.Q = ok('Q THE SQUAD UP CLOSE: a line a starred stat in the BOHEMIAN order, the stars and the BOHEMIAN name (BLOCK, OFFENSE, HEALTH), no letters', !q.length, q.join('; ') || Q.lines.map(l => l.n + ' ' + l.text).join(' | '));
  } catch (e) { ok('the squad up close ran', false, e && e.message); }
  await ctx.close();
  L.errs = (L.errs || []).concat(errs.filter(e => !/ResizeObserver/.test(e)));
  srv.close();
}

async function run(b, plant) {
  const L = {};
  await crew(b, plant, L);
  await hall(b, plant, L);
  await squad(b, plant, L);
  ok('E nothing thrown', !L.errs.length, L.errs.slice(0, 3).join(' | '));
  return L;
}

const PLANTS = [
  { name: 'the card names every row, starred or not', want: ['C1'], plant: { '/slices/BOHEMIA_ROSTER_SCREEN.html': [["label:SAYK(k), name:'starred'});", 'label:SAYK(k), name:true});']] } },
  { name: 'the names at 10 px', want: ['L1'], plant: { '/engine/bohemia_stats.js': [['font-size:11px;line-height:11px;font-weight:400;letter-spacing:.4px', 'font-size:10px;line-height:10px;font-weight:400;letter-spacing:.4px']] } },
  { name: 'the hall\'s BOHEMIAN rows taken away (the stars float over the number again)', want: ['H1'], plant: { '/slices/BOHEMIA_SETTLEMENT_SCREEN.html': [["var P = 'html body #sheet:not(#so-a)", "var P = 'html body #sheet-planted-away:not(#so-a)"]] } },
  { name: 'the hall\'s title an old word', want: ['H2'], plant: { '/slices/BOHEMIA_SETTLEMENT_SCREEN.html': [['e.title = B.say ? B.say(k) : B.NAME[k];', "e.title = ({ hp: 'HITPOINTS' })[k] || B.NAME[k];"]] } },
  { name: 'the card\'s words over the stat\'s (the nearest does not answer)', want: ['H2'], plant: { '/slices/bohemia_ui_nothing_pops.js': [['!(st && st !== c && c.contains(st) && DATA.stats', '!(false && DATA.stats']] } },
  { name: 'his stars not joined to the card\'s words', want: ['H3'], plant: { '/slices/bohemia_ui_no_scroll.js': [["said(h.querySelector('.hstarsay'));", "said(null);"]] } },   /* RE-AIMED 12/12 BY STATS ONE: the join is said(...) now; the old text was gone, so the plant had stopped biting */
  { name: 'the close-up writes the stat\'s name without the one table (its own copy an old word)', want: ['Q'], plant: { '/slices/bohemia_the_squad_up_close.js': [['B && B.say ? B.say(k) :', 'false ? 0 :'], ["hp: 'HEALTH', fatigue: 'ENDURANCE'", "hp: 'HITPOINTS', fatigue: 'FATIGUE'"]] } },   /* STATS ONE: its own copy is the BOHEMIAN names now, so the plant puts an old one in it */
  { name: 'an old word back in the one table', want: ['S'], plant: { '/engine/bohemia_stats.js': [["ranged_defense: 'AVOIDANCE', resolve: 'NERVE' };", "ranged_defense: 'AVOIDANCE', resolve: 'RESOLVE' };"]] } }
];

(async () => {
  const b = await chromium.launch();
  console.log('HIS STARS, PLAINLY (CHARACTER 6, rule 499(j)):');
  await run(b, null);
  const mainFail = fail;
  if (process.argv.includes('--plant')) {
    for (const P of PLANTS) {
      const p0 = pass, f0 = fail; console.log('\n  --plant: ' + P.name);
      const L = await run(b, P.plant);
      const red = P.want.filter(k => L[k] === false);
      pass = p0; fail = f0;
      ok('PLANT ' + P.name + ' turns ' + P.want.join(', ') + ' red', red.length === P.want.length, 'red: ' + red.join(',') + ' of ' + P.want.join(','));
    }
  }
  await b.close();
  console.log('\nHIS STARS, PLAINLY: ' + pass + ' passed, ' + fail + ' failed' + (mainFail ? ' (the real build failed ' + mainFail + ')' : ''));
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
