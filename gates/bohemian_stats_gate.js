/* BOHEMIAN: THE EIGHT SPELL THE WORD, AND THE HALL SHOWS EACH STAT WITH ITS OWN STARS (STATS ONE, 12/12/26; VAMILY rules 615 and 616).
   PAOLO 12/12 (615, LOCKED: 'I like this a lot... This is what it was supposed to be'): the eight stats renamed and ordered so their
   first letters spell BOHEMIAN, the way a word made of the stats works (the idea only, never another game's names or look):
     B BLOCK (melee defense)  O OFFENSE (melee skill)  H HEALTH (hit points)  E ENDURANCE (fatigue)
     M MARKSMANSHIP (ranged skill)  I INITIATIVE  A AVOIDANCE (ranged defense)  N NERVE (resolve)
   The data keys stay (hp, fatigue, resolve, initiative, melee_skill, ranged_skill, melee_defense, ranged_defense) and so does the
   dice's order: only the words he reads and their order change. One short set everywhere a stat shows short: BLK OFF HP END MRK
   INI AVD NRV. PAOLO 12/12 (616): 'in the settlement recruitment screen the UI still sucks ass when it comes to showing the stars
   with their stat. I appreciate the logo that we have, we could keep that.' The hall shows each man's eight one clean cell each, in
   the BOHEMIAN order (two lines of four), his stars right beside the stat they belong to, small, on the tape; the best man still on
   top. (Measured first: one row a stat in two columns of four made every man 125 px and a camp's small hall scrolled; dropped.)

   THE ONE TABLE (no browser)
   S1 engine/bohemia_stats.js: ORDER is the BOHEMIAN order; NAME's first letters down ORDER spell BOHEMIAN, and so do ABBR's; ABBR
      is the one short set (two or three letters, none twice); say() is NAME alone, no word in brackets; reword() turns the data's
      old words into the BOHEMIAN ones in the line's own case.
   S2 THE DICE ARE UNTOUCHED: engine/bohemia_roster.js and engine/bohemia_origin_start.js keep Battle Brothers' order (a saved man
      never re-rolls); records/target/bb/stat_max.json's order is the one table's.
   S3 EVERY HAND-KEPT COPY IS THE ONE TABLE: the roster's STAT_NAME, the town's STAT_WORD and STAT_SHORT, the close-up's whole
      names, the injury card's words.
   S4 THE OLD WORDS ARE GONE FROM THE CODE HE READS: in every file that draws a stat for him, outside its comments, no old display
      word (HITPOINTS, FATIGUE, RESOLVE, MELEE SKILL, RANGED SKILL, MELEE DEF, RANGED DEF, MSK, RSK, MDF, RDF, FAT, RES, a word in
      brackets, BREATH for endurance, BLOOD for health).
   S5 ...AND FROM THE DATA HE READS: every perk's line and name, the stat help, the boss's health words, every VOTE card's title
      and why, carry no old stat word.
   ON HIS PHONE (upright, 390 x 844; the hall also on its side, 844 x 390)
   H1 THE HALL (the settlement screen as the game lays it, UI 9's fit and the game's held finger): every man's eight are eight cells
      in the BOHEMIAN order, each its stat's picture, its letters (ABBR) with the first one lit, its stars, its number and its bar;
      two lines of four (B O H E, then M I A N), each line one y and the cells going right, the second line under the first; every
      star inside its own cell, between the letters and the number; as many stars as his talents; the man's row the set row
      (BohemiaNoScroll.HIRE_ROW).
   H2 THE HALL'S WORDS: the hall's sheet, its titles, labels and held-finger words carry no old stat word.
   C1 THE CREW SCREEN (the crew door, his company): STATS's eight in the BOHEMIAN order; the level-up's eight picks in it too.
   C2 THE CREW SCREEN'S WORDS: the card, the picks, a tap on a starred stat, every title and label: no old stat word.
   F1 THE FIGHT'S CARD: his man's sheet lays the eight bars in the BOHEMIAN order; the sheet and the weapon's card say no old word.
   E  nothing thrown.
   --plant: the order put back to the old one; an old name back in the table; the hall's rows taken away; the hall's short set
   back to MSK; a perk line saying fatigue; the fight's row word back to Fatigue: each must turn its leg red.
   Run: node gates/bohemian_stats_gate.js [--plant] */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), vm = require('vm');
const ROOT = path.dirname(__dirname);
const { chromium } = require('playwright');
const T = require(path.join(ROOT, 'tools', 'bohemia_ui_company_screen_count.js'));
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined && x !== '' ? '  [' + String(x).slice(0, 420) + ']' : '')); return g; };
const READF = (f, plant) => { let t = fs.readFileSync(path.join(ROOT, f), 'utf8'); const pl = plant && plant['/' + f]; if (pl) pl.forEach(([a, b]) => { if (t.indexOf(a) < 0) console.log('  (plant did not find its text in ' + f + ')'); t = t.split(a).join(b); }); return t; };

const WANT_ORDER = ['melee_defense', 'melee_skill', 'hp', 'fatigue', 'ranged_skill', 'initiative', 'ranged_defense', 'resolve'];
const WANT_NAME = { melee_defense: 'BLOCK', melee_skill: 'OFFENSE', hp: 'HEALTH', fatigue: 'ENDURANCE', ranged_skill: 'MARKSMANSHIP', initiative: 'INITIATIVE', ranged_defense: 'AVOIDANCE', resolve: 'NERVE' };
const BB_ORDER = "'hp', 'fatigue', 'resolve', 'initiative', 'melee_skill', 'ranged_skill', 'melee_defense', 'ranged_defense'";
/* an old word on his glass: Battle Brothers' names, the old short set, his old words in brackets, BLOOD for health */
const OLD_GLASS = /\b(HIT ?POINTS|FATIGUE|RESOLVE|MELEE SKILL|RANGED SKILL|MELEE DEF(?:EN[CS]E)?|RANGED DEF(?:EN[CS]E)?|STAMINA|MSK|RSK|MDF|RDF)\b|\b(?:FAT|RES)\b(?= ?[-+]?\d)|\d ?BLOOD\b/i;
/* an old display word in code (a string he reads), outside the comments */
const OLD_CODE = [/'(?:HITPOINTS|FATIGUE|RESOLVE|MELEE SKILL|RANGED SKILL|MSK|RSK|MDF|RDF|FAT|RES)'/, /'(?:MELEE|RANGED) DEF/, /\((?:stamina|confidence|speed)\)/i, /BREATH A BLOW|' BREATH'|BREATH HELD AT/,
  /\{hp\} BLOOD|<th>BLOOD</, /r\('(?:Fatigue|Resolve)'/, /'(?:Melee|Ranged) skill \/ defence'/, /'blood a turn'|max_fatigue: 'wind'|: 'melee defence'|: 'ranged defence'|: 'hitpoints'/];
const CODE_FILES = ['engine/bohemia_stats.js', 'engine/bohemia_roster.js', 'slices/BOHEMIA_SETTLEMENT_SCREEN.html', 'slices/BOHEMIA_ROSTER_SCREEN.html', 'slices/BOHEMIA_FIGHT.html',
  'slices/bohemia_the_squad_up_close.js', 'slices/bohemia_ui_three_items.js', 'slices/bohemia_ui_materials.js', 'slices/bohemia_injury_card.js', 'slices/bohemia_ui_weapon_card.js',
  'slices/bohemia_bosses.js', 'slices/bohemia_ui_nothing_pops.js', 'slices/bohemia_ui_no_scroll.js'];
const OLD_DATA = /\b(hit ?points|fatigue|resolve|melee skill|ranged skill|melee def(?:en[cs]e)?|ranged def(?:en[cs]e)?|stamina)\b|\bBLOOD BACK\b|\d\} BLOOD\b/i;
/* the comments out of a file's code (block comments, and // to the end of a line outside a string), so a note may still name the old words */
function code(t) {
  t = t.replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, ' '));   /* the lines kept, so a hit names its own line */
  return t.split('\n').map(l => { const i = l.search(/(^|[\s;{}()])\/\/(?!.*['"`]\s*[,;)+])/); return i >= 0 && !/https?:\/\//.test(l.slice(Math.max(0, i - 6), i + 3)) ? l.slice(0, i) : l; }).join('\n');
}

function table(plant) {
  const sb = { window: {} }; sb.self = sb.window; vm.createContext(sb);
  vm.runInContext(READF('engine/bohemia_stats.js', plant), sb);
  return sb.window.BohemiaStats;
}
function objLit(src, name) {
  const m = new RegExp('var ' + name + '\\s*=\\s*(\\{[^}]*\\})').exec(src); if (!m) return null;
  try { return vm.runInNewContext('(' + m[1] + ')'); } catch (e) { return null; }
}

function statics(plant, L) {
  const B = table(plant);
  const s1 = [];
  if (!B) s1.push('the one table did not load');
  else {
    if (B.ORDER.join(',') !== WANT_ORDER.join(',')) s1.push('ORDER ' + B.ORDER.join(','));
    if (B.ORDER.map(k => (B.NAME[k] || '?').charAt(0)).join('') !== 'BOHEMIAN') s1.push('NAME spells ' + B.ORDER.map(k => (B.NAME[k] || '?').charAt(0)).join(''));
    WANT_ORDER.forEach(k => { if (B.NAME[k] !== WANT_NAME[k]) s1.push(k + ' named ' + B.NAME[k]); if (B.say(k) !== WANT_NAME[k]) s1.push(k + ' says ' + B.say(k)); if (/\(/.test(B.say(k))) s1.push(k + ' a word in brackets'); });
    const ab = B.ORDER.map(k => B.ABBR && B.ABBR[k]);
    if (!B.ABBR || ab.map(a => (a || '?').charAt(0)).join('') !== 'BOHEMIAN') s1.push('ABBR spells ' + ab.map(a => (a || '?').charAt(0)).join(''));
    if (ab.some(a => !a || a.length < 2 || a.length > 3) || new Set(ab).size !== 8) s1.push('ABBR ' + ab.join(' '));
    const RW = [['−20% Melee Skill', '−20% Offense'], ['−40% Max Fatigue', '−40% Endurance'], ['+15% Resolve', '+15% Nerve'], ['MELEE DEFENCE 12', 'BLOCK 12'],
      ['−50% Ranged Defense', '−50% Avoidance'], ['lose 3 hitpoints each turn', 'lose 3 health each turn'], ['4 AP, 15 fatigue', '4 AP, 15 endurance'], ['Ranged Skill', 'Marksmanship']];
    if (typeof B.reword !== 'function') s1.push('no reword()'); else RW.forEach(([a, b]) => { if (B.reword(a) !== b) s1.push('reword(' + a + ') = ' + B.reword(a)); });
  }
  L.S1 = ok('S1 THE ONE TABLE: the BOHEMIAN order; NAME and ABBR spell BOHEMIAN down it; one short set; say() the name alone; reword() turns the old words', !s1.length, s1.slice(0, 5).join('; ') || (B && B.ORDER.map(k => B.ABBR[k] + ' ' + B.NAME[k]).join(' | ')));
  /* S2 */
  const s2 = [], ro = READF('engine/bohemia_roster.js', plant), os_ = READF('engine/bohemia_origin_start.js', plant), sm = JSON.parse(READF('records/target/bb/stat_max.json', plant));
  const dice = t => { const m = /var STATS = \[([^\]]*)\]/.exec(t); return m ? m[1].trim() : null; };
  if (dice(ro) !== BB_ORDER) s2.push('the roster\'s dice ' + dice(ro)); if (dice(os_) !== BB_ORDER) s2.push('the origin\'s dice ' + dice(os_));
  if ((sm.order || []).join(',') !== WANT_ORDER.join(',')) s2.push('stat_max.json order ' + (sm.order || []).join(','));
  L.S2 = ok('S2 THE DICE UNTOUCHED (Battle Brothers\' order in the roster and the origin: no saved man re-rolls); stat_max.json in the BOHEMIAN order', !s2.length, s2.join('; '));
  /* S3 */
  const s3 = [], set = READF('slices/BOHEMIA_SETTLEMENT_SCREEN.html', plant), sq = READF('slices/bohemia_the_squad_up_close.js', plant), ic = READF('slices/bohemia_injury_card.js', plant);
  const same = (who, o, want) => { if (!o) return s3.push(who + ' not found'); WANT_ORDER.forEach(k => { if (o[k] !== want[k]) s3.push(who + ' ' + k + ' ' + o[k]); }); };
  same('the roster\'s STAT_NAME', objLit(ro, 'STAT_NAME'), WANT_NAME);
  same('the town\'s STAT_WORD', objLit(set, 'STAT_WORD'), WANT_NAME);
  same('the town\'s STAT_SHORT', objLit(set, 'STAT_SHORT'), B ? B.ABBR : {});
  same('the close-up\'s names', objLit(sq, 'STAT_SHORT_WHOLE'), WANT_NAME);
  const say = objLit(ic, 'SAY'), IK = { melee_skill: 'melee_skill', ranged_skill: 'ranged_skill', melee_defense: 'melee_defense', ranged_defense: 'ranged_defense', initiative: 'initiative', resolve: 'resolve', max_fatigue: 'fatigue', hitpoints: 'hp' };
  if (!say) s3.push('the injury card\'s SAY not found'); else Object.keys(IK).forEach(k => { if (say[k] !== WANT_NAME[IK[k]].toLowerCase()) s3.push('the injury card ' + k + ' ' + say[k]); });
  L.S3 = ok('S3 EVERY HAND-KEPT COPY IS THE ONE TABLE (the roster, the town\'s whole names and short set, the close-up, the injury card)', !s3.length, s3.slice(0, 5).join('; '));
  /* S4 */
  const s4 = [];
  CODE_FILES.forEach(f => { const c = code(READF(f, plant)); OLD_CODE.forEach(rx => { const m = rx.exec(c); if (m) { const at = c.slice(0, m.index).split('\n').length; s4.push(f.replace(/^.*\//, '') + ':' + at + ' ' + JSON.stringify(m[0])); } }); });
  L.S4 = ok('S4 THE OLD WORDS ARE GONE FROM THE CODE HE READS (' + CODE_FILES.length + ' files, outside their comments)', !s4.length, s4.slice(0, 6).join('; '));
  /* S5 */
  const s5 = [], pk = JSON.parse(READF('records/target/bb/perk_translation.json', plant)), sh = JSON.parse(READF('records/target/bb/stat_help.json', plant)),
    bo = READF('records/target/bb/boss_act_one.json', plant), vr = JSON.parse(READF('records/target/BOHEMIA_VOTE_REGISTRY.json', plant));
  pk.rows.forEach(r => ['name', 'skin', 'job'].forEach(k => { if (typeof r[k] === 'string' && OLD_DATA.test(r[k])) s5.push('perk ' + r.id + ' ' + k + ': ' + r[k].slice(0, 60)); }));
  Object.keys(sh.rows || {}).forEach(k => { if (OLD_DATA.test(sh.rows[k])) s5.push('stat help ' + k); });
  (bo.match(/"(?:plate|rise|tip|line)": "[^"]*"/g) || []).forEach(x => { if (/BLOOD/.test(x) && !/BLOOD UP/.test(x)) s5.push('the boss: ' + x); });
  (vr.items || []).forEach(it => ['title', 'why', 'question', 'caption'].forEach(k => { const v = it[k]; if (typeof v === 'string' && /\b(hit ?points|fatigue|melee skill|ranged skill|melee def(?:en[cs]e)?|ranged def(?:en[cs]e)?|stamina|MSK|RSK|MDF|RDF)\b|\bRESOLVE\b|\(confidence\)/i.test(v)) s5.push('VOTE ' + it.id + ' ' + k); }));
  L.S5 = ok('S5 ...AND FROM THE DATA HE READS (every perk line, the stat help, the boss\'s health words, every VOTE card\'s title and why)', !s5.length, s5.slice(0, 6).join('; '));
  return B;
}

const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp', '.woff2': 'font/woff2', '.css': 'text/css', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav' };
const HOST = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
  + '<style>html,body{margin:0;height:100%;background:#120e0a}</style></head><body>'
  + '<script>window.BOH_START={picks:function(){return window.__PICKS;}};window.__PICKS=null;</script>'
  + '<script src="engine/bohemia_crew_door.js"></script></body></html>';
function serve(plant) {
  const srv = http.createServer((rq, rs) => {
    const u = decodeURIComponent(rq.url.split('?')[0]);
    if (u === '/__host.html') { rs.setHeader('content-type', 'text/html'); return rs.end(HOST); }
    const f = path.join(ROOT, u.replace(/^\/+/, ''));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
    rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream');
    if (plant && plant[u]) { let t = fs.readFileSync(f, 'utf8'); plant[u].forEach(([a, b]) => { if (t.indexOf(a) < 0) console.log('  (plant did not find its text in ' + u + ')'); t = t.split(a).join(b); }); return rs.end(t); }
    fs.createReadStream(f).pipe(rs);
  });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r(srv)));
}
/* every word he can read under a root: the visible text, and every title, label, held-finger word and hidden star sentence */
const WORDS = sel => { const root = document.querySelector(sel) || document.body; const out = [root.innerText || ''];
  [root].concat([...root.querySelectorAll('*')]).forEach(e => ['title', 'aria-label', 'data-tip', 'alt', 'placeholder', 'data-his', 'data-star-words'].forEach(a => { const v = e.getAttribute && e.getAttribute(a); if (v) out.push(v); }));
  root.querySelectorAll('.hstarsay').forEach(e => out.push(e.textContent)); return out.join('\n'); };
const oldIn = t => { const hits = []; t.split('\n').forEach(l => { const m = OLD_GLASS.exec(l); if (m) hits.push(JSON.stringify(l.trim().slice(0, 70))); }); return hits; };

async function hall(b, plant, L, prof) {
  const srv = await serve(plant), port = srv.address().port, errs = [];
  const ctx = await b.newContext(prof.ctx), p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
  try {
    await p.goto('http://127.0.0.1:' + port + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
    await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready() && window.BohemiaRoster, null, { timeout: 30000 });
    await p.addScriptTag({ url: 'bohemia_ui_materials.js' }); await p.addScriptTag({ url: 'bohemia_ui_no_scroll.js' }); await p.addScriptTag({ url: 'bohemia_ui_nothing_pops.js' });   /* the game's dress, fit and held finger, as the demo loads them */
    await p.evaluate(() => BohemiaSettlement.open({ place: { name: 'BLUE DIAMOND', tier: 'town' }, traits: [], day: 1, batteries: 3000 })); await p.waitForTimeout(500);
    const hx = await p.evaluate(() => BohemiaSettlement.where('hall')); if (hx) await p.touchscreen.tap(hx.x, hx.y);
    await p.waitForFunction(() => document.querySelectorAll('#sheet.on .hire .hstats .bst-row').length >= 8, null, { timeout: 20000 }).catch(() => {});
    await p.waitForTimeout(1000);
    const H = await p.evaluate(() => {
      const S = BohemiaSettlement, R = S.recruits(), B = window.BohemiaStats;
      return { set: window.BohemiaNoScroll ? BohemiaNoScroll.HIRE_ROW : null, zoom: (document.getElementById('sbody') || {}).currentCSSZoom || 1, cls: document.getElementById('sheet').className, abbr: B && B.ABBR,
        men: [...document.querySelectorAll('#sheet.on .hire')].map(h => { const r = R.find(x => x.id === h.dataset.id) || {}, want = {}; (S.talentsOf(r) || []).forEach(x => { if (x && x.k) want[x.k] = x.n; });
          const hr = h.getBoundingClientRect();
          return { name: r.name, want, h: hr.height, rows: [...h.querySelectorAll('.hstats span.bst-row')].map(c => { const q = c.getBoundingClientRect(), ab = c.querySelector('.bst-ab'), aq = ab && ab.getBoundingClientRect(), n = c.querySelector('.bst-n'), nq = n && n.getBoundingClientRect(),
            ic = getComputedStyle(c, '::before'), bar = c.querySelector('.bst-bar'), fl = ab ? getComputedStyle(ab, '::first-letter').color : null;
            return { k: c.dataset.stat, x: Math.round(q.left), y: q.top, T: q.top, B: q.bottom, ab: ab ? ab.textContent : null, abR: aq ? aq.right : null, lit: fl && ab ? fl !== getComputedStyle(ab).color : false,
              numL: nq ? nq.left : null, icon: /stat_icons\//.test(ic.backgroundImage), bar: !!bar && bar.getBoundingClientRect().width > 8,
              st: [...c.querySelectorAll('.bst-st .bmstar')].map(s => { const z = s.getBoundingClientRect(); return [z.left, z.top, z.right, z.bottom]; }) }; }) }; }) }; });
    const h1 = [];
    if (!H.men.length) h1.push('no man at the hall');
    H.men.forEach(m => {
      const ks = m.rows.map(r => r.k);
      if (ks.join(',') !== WANT_ORDER.join(',')) h1.push(m.name + ' order ' + ks.join(','));
      if (m.rows.map(r => (r.ab || '?').charAt(0)).join('') !== 'BOHEMIAN') h1.push(m.name + ' letters ' + m.rows.map(r => r.ab).join(' '));
      m.rows.forEach(r => { if (H.abbr && r.ab !== H.abbr[r.k]) h1.push(m.name + ' ' + r.k + ' says ' + r.ab); if (!r.lit) h1.push(m.name + ' ' + r.k + ' first letter not lit'); if (!r.icon) h1.push(m.name + ' ' + r.k + ' no picture');
        if (!r.bar) h1.push(m.name + ' ' + r.k + ' no bar');
        if (r.st.length !== (m.want[r.k] | 0)) h1.push(m.name + ' ' + r.k + ' ' + r.st.length + ' stars, talents ' + (m.want[r.k] | 0));
        r.st.forEach(s => { if (s[1] < r.T - 0.5 || s[3] > r.B + 0.5) h1.push(m.name + ' ' + r.k + ' a star off its row'); if (r.abR == null || s[0] < r.abR - 0.5 || r.numL == null || s[2] > r.numL + 0.5) h1.push(m.name + ' ' + r.k + ' a star not between its letters and its number'); }); });
      const l1 = m.rows.slice(0, 4), l2 = m.rows.slice(4);
      const line = c => c.every(r => Math.abs(r.y - c[0].y) <= 1) && c.every((r, i) => !i || r.x > c[i - 1].x + 20);
      if (!line(l1) || !line(l2) || !(l2[0] && l1[0] && l2[0].y > l1[0].y + 8 && Math.abs(l2[0].x - l1[0].x) <= 1)) h1.push(m.name + ' not two lines of four (' + m.rows.map(r => r.x + ',' + Math.round(r.y)).join(' ') + ')');
      if (H.set && Math.abs(m.h - H.set * H.zoom) > 1.01) h1.push(m.name + ' row ' + m.h.toFixed(1) + ' not the set row ' + H.set);
    });
    const nStars = H.men.reduce((a, m) => a + m.rows.reduce((b2, r) => b2 + r.st.length, 0), 0);
    L['H1 ' + prof.name] = ok('H1 THE HALL (' + prof.name + ', ' + H.cls + '): one cell a stat in the BOHEMIAN order, the picture, the letters (the first lit), the stars in their own cell between the letters and the number, two lines of four, the set row',
      !h1.length, h1.slice(0, 5).join('; ') || H.men.length + ' men, ' + nStars + ' stars, set row ' + H.set);
    const w = oldIn(await p.evaluate(WORDS, '#sheet'));
    L['H2 ' + prof.name] = ok('H2 THE HALL\'S WORDS (' + prof.name + '): no old stat word on the sheet, its titles, labels or held-finger words', !w.length, w.slice(0, 4).join('; '));
  } catch (e) { ok('the hall ran (' + prof.name + ')', false, e && e.message); }
  L.errs = (L.errs || []).concat(errs.filter(e => !/ResizeObserver/.test(e)));
  await ctx.close(); srv.close();
}

async function crew(b, plant, L) {
  const srv = await serve(plant), port = srv.address().port, errs = [];
  const ctx = await b.newContext(T.PROFILES.phone), page = await ctx.newPage(); page.on('pageerror', e => errs.push(e.message));
  try {
    const fr = await T.openCrew(page, port);
    const man = n => fr.evaluate(n => { const S = BohemiaRosterScreen.state, i = S.crew.findIndex(m => m.name === n); return '.cell[data-man="' + i + '"]'; }, n);
    await fr.click('#views button[data-view="man"]').catch(() => {}); await page.waitForTimeout(400);
    const c1 = [], words = [];
    for (const who of ['YOU', 'RAUL', 'OSO']) {
      await fr.click(await man(who)); await page.waitForTimeout(350);
      const ks = await fr.evaluate(() => [...document.querySelectorAll('#card .stats [data-stat]:not(.wcls)')].map(r => r.dataset.stat));
      if (ks.join(',') !== WANT_ORDER.join(',')) c1.push(who + ' ' + ks.join(','));
      const sk = await fr.evaluate(() => { const S = BohemiaRosterScreen.state, m = S.crew[S.sel]; return Object.keys(m.stars || {}).find(k => m.stars[k] > 0) || 'hp'; });
      await fr.click('#card .stats [data-stat="' + sk + '"]').catch(() => {}); await page.waitForTimeout(200);
      words.push(await fr.evaluate(WORDS, 'body'));
    }
    await fr.click(await man(T.THIRD)); await page.waitForTimeout(450);
    const picks = await fr.evaluate(() => [...document.querySelectorAll('#levelup [data-raise]')].map(r => r.dataset.raise || r.dataset.stat));
    if (picks.join(',') !== WANT_ORDER.join(',')) c1.push('the level-up ' + (picks.join(',') || 'none'));
    const pk = await fr.$('#levelup [data-raise="fatigue"]'); if (pk) { await pk.click(); await page.waitForTimeout(200); }
    words.push(await fr.evaluate(WORDS, 'body'));
    L.C1 = ok('C1 THE CREW SCREEN (upright): STATS\'s eight and the level-up\'s eight picks in the BOHEMIAN order', !c1.length, c1.slice(0, 4).join('; '));
    const w = oldIn(words.join('\n'));
    L.C2 = ok('C2 THE CREW SCREEN\'S WORDS: the card, the picks, a tap on a stat, every title and label: no old stat word', !w.length, w.slice(0, 4).join('; '));
  } catch (e) { ok('the crew screen ran', false, e && e.message); }
  L.errs = (L.errs || []).concat(errs.filter(e => !/ResizeObserver/.test(e)));
  await ctx.close(); srv.close();
}

async function fight(plant, L) {
  if (plant) { L.F1 = ok('F1 (the fight in the planted run: read through the plant file)', true); return; }
  const { open } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  let d = null;
  try {
    d = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, arm: 'window.FIGHT_OPTS={seed:21,kind:"suburb",company:[{background:"companion_2hand",name:"RAUL"},{background:"companion_1hand",name:"DESI"},{background:"companion_ranged",name:"TINA"}],cap:12,party:{count:4,days:3,difficulty:1,faction:"brigands"}}' });
    await d.page.waitForFunction(() => typeof FIGHT !== 'undefined' && FIGHT.S && FIGHT.S.units && FIGHT.S.units.length, null, { timeout: 90000 }).catch(() => {});
    const F = await d.page.evaluate(async () => { const v = FIGHT.S.units.find(u => u.side === 'you'); drawer(v); await new Promise(r => setTimeout(r, 300));
      const ks = [...document.querySelectorAll('#drawer .bst-row')].map(r => r.dataset.stat), rows = [...document.querySelectorAll('#drawer .r>span:first-child')].map(s => s.textContent.trim());
      const t1 = (function (root) { const o = [root.innerText]; root.querySelectorAll('*').forEach(e => ['title', 'aria-label'].forEach(a => { const x = e.getAttribute(a); if (x) o.push(x); })); return o.join('\n'); })(document.getElementById('drawer'));
      let t2 = ''; try { weaponCard(v); t2 = document.getElementById('drawer').innerText; } catch (e) { t2 = 'weaponCard threw ' + e.message; }
      return { ks, rows, t: t1 + '\n' + t2 }; });
    const f1 = [], want = WANT_ORDER.filter(k => F.ks.indexOf(k) >= 0);
    if (F.ks.length < 7 || F.ks.join(',') !== want.join(',')) f1.push('the bars ' + F.ks.join(','));
    oldIn(F.t).forEach(x => f1.push(x));
    L.F1 = ok('F1 THE FIGHT\'S CARD: the eight bars in the BOHEMIAN order; the sheet and the weapon\'s card say no old word', !f1.length, f1.slice(0, 4).join('; ') || F.ks.join(',') + ' | ' + F.rows.join(', '));
    L.errs = (L.errs || []).concat((d.errs || []).map(String).filter(e => !/ResizeObserver/.test(e)));
  } catch (e) { ok('the fight ran', false, e && e.message); }
  if (d) await d.close().catch(() => {});
}

const PROFS = [{ name: 'phone upright', ctx: T.PROFILES.phone }, { name: 'phone on its side', ctx: { viewport: { width: 844, height: 390 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true } }];
async function run(b, plant) {
  const L = {};
  statics(plant, L);
  for (const pr of PROFS) await hall(b, plant, L, pr);
  await crew(b, plant, L);
  await fight(plant, L);
  ok('E nothing thrown', !L.errs.length, L.errs.slice(0, 3).join(' | '));
  return L;
}

const PLANTS = [
  { name: 'the order put back to the old one', want: ['S1', 'H1 phone upright', 'C1'], plant: { '/engine/bohemia_stats.js': [["var ORDER = ['melee_defense', 'melee_skill', 'hp', 'fatigue', 'ranged_skill', 'initiative', 'ranged_defense', 'resolve'];", "var ORDER = ['hp', 'fatigue', 'ranged_skill', 'melee_skill', 'ranged_defense', 'melee_defense', 'resolve', 'initiative'];"]] } },
  { name: 'an old name back in the table', want: ['S1'], plant: { '/engine/bohemia_stats.js': [["ranged_defense: 'AVOIDANCE', resolve: 'NERVE' };", "ranged_defense: 'AVOIDANCE', resolve: 'RESOLVE' };"]] } },
  { name: 'the hall\'s rows taken away', want: ['H1 phone upright'], plant: { '/slices/BOHEMIA_SETTLEMENT_SCREEN.html': [["var P = 'html body #sheet:not(#so-a)", "var P = 'html body #sheet-planted-away:not(#so-a)"]] } },
  { name: 'the hall\'s short set back to MSK', want: ['S3', 'S4', 'H2 phone upright'], plant: { '/slices/BOHEMIA_SETTLEMENT_SCREEN.html': [["melee_skill:'OFF', ranged_skill:'MRK', melee_defense:'BLK', ranged_defense:'AVD'};", "melee_skill:'MSK', ranged_skill:'RSK', melee_defense:'MDF', ranged_defense:'RDF'};"]] } },
  { name: 'a perk line saying fatigue', want: ['S5'], plant: { '/records/target/bb/perk_translation.json': [['"Pipe: 25% less endurance."', '"Pipe: 25% less fatigue."']] } },
  { name: 'the fight\'s row word back to Fatigue', want: ['S4'], plant: { '/slices/BOHEMIA_FIGHT.html': [["rs('Endurance', Math.round(v.fat)", "r('Fatigue', Math.round(v.fat)"]] } }
];

(async () => {
  const b = await chromium.launch();
  console.log('BOHEMIAN (STATS ONE, rules 615 and 616):');
  await run(b, null);
  if (process.argv.includes('--plant')) {
    for (const P of PLANTS) {
      const before = { pass, fail }; console.log('--- PLANT: ' + P.name);
      const L = await run(b, P.plant);
      const red = P.want.filter(k => L[k] === false);
      pass = before.pass; fail = before.fail;
      ok('PLANT "' + P.name + '" turns ' + P.want.join(', ') + ' red', red.length === P.want.length, 'red: ' + red.join(', '));
    }
  }
  await b.close();
  console.log('BOHEMIAN: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('  FAIL the gate threw: ' + (e && e.stack || e)); process.exit(1); });
