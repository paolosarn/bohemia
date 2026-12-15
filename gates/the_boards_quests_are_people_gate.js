/* THE BOARD'S QUESTS ARE PEOPLE (RUN TWO [the board's quests are people], 10/18/26).
   His 10/17 ANYTHING ELSE: 'no more cards with quests, make an actual quest'; RUN TWO's 10/1 jump list: 'the contract
   board reading QUESTS' 96-quest shelf instead of 4 drafted offers'. QUESTS is research only (rule 35): read its bank,
   never ask it to build.
     THE SHELF   records/target/BOHEMIA_BOARD_SHELF.json is what tools/bohemia_run2_board_shelf.py bakes; every row is
                 one of QUESTS' act-one contract designs (the file is on disk, KIND contract, the client named in it, its
                 skulls), says two sentences with the pay in the second, pays its time and risk (job_pay.json: killing work never under 30 a skull, a walk never under 10), and wears a look with a fresh
                 talking portrait; each tier's pool is deep enough that three places read three boards.
     THE BOARD   on his phone's profile with real taps: a camp, a town and a fortress on the same day, the valley
                 handed to the town screen the way the map hands it (BohemiaBoardShelf.mapPlaces): the camp and the
                 town read 1 and 2 people from the shelf, none of the four drafted offers, every face fresh; a client
                 speaks two sentences with the button's pay in the second; take it and someone else steps up; a RAIDED
                 town keeps one job and it names the crew that hit it from FACTIONS' raid ledger; a SICK town asks for
                 medicine first; with the shelf blocked the four drafted offers stand (the fallback).
                 RE-AIMED 12/5 (JOBS 6) TO VAMILY RULE 506(b), NEWER THAN THIS GATE (Paolo 12/1: 'you're not getting
                 their quest because the important people don't think you're important enough to even talk to you'):
                 a fortress is a big house; a NOBODY meets its keeper saying the bosses do not talk to him and no one at
                 its board, the line under it saying the name they talk at; at that name (PROFESSIONALS, 1050
                 FOLLOWERS) its bosses post ONE job (Battle Brothers' noble house holds one contract at a time,
                 noble_faction.nut; records/target/BOHEMIA_BOARD_SHELF.json counts.fortress 1), the three boards
                 differ, and on the fortress's next morning (its own window, BohemiaBoardShelf.winOf) the job is new.
                 Was: 1, 2 and 3 people at a nobody's fortress, and a new board of 3 three days on (11/21, before 506).
     THE PHONE   the phone's list (UI's slices/bohemia_phone_board.js) in a page that loads what the map loads for it
                 (the renown engine, the towns' clock) and holds the same three places lists exactly what each place's
                 board offers that day: as a nobody (the fortress nothing) and at the bosses' name (its one job).
                 Was: a stub with no name and no clock against boards dealt alone, two different deals (red since 11/21,
                 ask row 675; the map hands the town screen its places since RUN TWO 10/25).
   Run: node gates/the_boards_quests_are_people_gate.js */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), cp = require('child_process');
const ROOT = path.dirname(__dirname), PORT = 8875;
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp' };
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + x + ']' : '')); };
const SHELF_F = path.join(ROOT, 'records/target/BOHEMIA_BOARD_SHELF.json');
const PAYS = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/job_pay.json'), 'utf8')).pays || {};

/* ---------- THE SHELF ---------- */
const before = fs.readFileSync(SHELF_F, 'utf8');
const bake = cp.spawnSync('python3', [path.join(ROOT, 'tools/bohemia_run2_board_shelf.py')], { cwd: ROOT, encoding: 'utf8' });
const after = fs.readFileSync(SHELF_F, 'utf8');
if (after !== before) fs.writeFileSync(SHELF_F, before);
ok('the shelf is what the bake tool makes from QUESTS\' designs, byte for byte', bake.status === 0 && after === before, (bake.stderr || '').trim().slice(0, 120) || (after === before ? 'same' : 'DRIFTED'));
const shelf = JSON.parse(before), rows = shelf.offers || [];
const crewLooks = ((fs.readFileSync(path.join(ROOT, 'engine/bohemia_crew_faces.js'), 'utf8').match(/var LOOKS = \[([^\]]+)\]/) || [, ''])[1].match(/'[^']+'/g) || []).map(s => s.slice(1, -1));
const bad = [];
rows.forEach(r => {
  const f = path.join(ROOT, r.design || '');
  if (!/^questbook\/designs\/act1\/QD_/.test(r.design || '') || !fs.existsSync(f)) return bad.push(r.id + ': no design file');
  const t = fs.readFileSync(f, 'utf8');
  if (!/^KIND:\s*contract/m.test(t)) bad.push(r.id + ': not a contract');
  if (t.toLowerCase().indexOf(String(r.client && r.client.name).toLowerCase()) < 0) bad.push(r.id + ': client not in the design');
  const sk = (t.match(/SKULLS:\s*(\d)/) || [])[1]; if (sk && +sk !== r.skulls) bad.push(r.id + ': skulls ' + r.skulls + ' vs ' + sk);
  const ss = String(r.says).trim().split(/(?<=[.!?])\s+/);
  if (ss.length !== 2 || ss[1].indexOf('{pay}') < 0 || ss[0].indexOf('{pay}') >= 0) bad.push(r.id + ': not two sentences with the pay in the second');
  /* ECONOMY 2 (rule 323 and its amendment): the pay is the job's time and risk, records/target/bb/job_pay.json's row; killing work
     never under 30 a skull, a job with no killing never under 10 */
  const JR = PAYS[r.id] || {}, JP = JR.pay; if (r.pay !== JP || r.pay < (JR.violent ? 30 : 10) * r.skulls) bad.push(r.id + ': pay ' + r.pay + ' vs ' + JP);
  if (crewLooks.indexOf(r.client && r.client.look) < 0) bad.push(r.id + ': no fresh portrait for ' + (r.client && r.client.look));
  if (r.draft !== true || !r.client || r.client.draft !== true) bad.push(r.id + ': not draft');
});
ok('every row is one of QUESTS\' act-one contracts, its client and skulls, two sentences with the pay in the second, a fresh talking face (' + rows.length + ' rows)', rows.length >= 30 && bad.length === 0, bad.slice(0, 3).join(' | '));
ok('  every id is its own', new Set(rows.map(r => r.id)).size === rows.length);
const pool = w => rows.filter(r => w(r)).length;
const deep = { camp: pool(r => !r.when && r.tiers.includes('camp')), town: pool(r => !r.when && r.tiers.includes('town')), fortress: pool(r => !r.when && r.tiers.includes('fortress')),
  raided: pool(r => r.when === 'raided'), sickness: pool(r => r.when === 'sickness'), market_day: pool(r => r.when === 'market_day') };
ok('  each pool is deep enough for boards to differ (three times its count; two of each kind of trouble)', deep.camp >= 3 && deep.town >= 6 && deep.fortress >= 9 && deep.raided >= 2 && deep.sickness >= 2 && deep.market_day >= 2, JSON.stringify(deep));

/* FIXES 11/3 (EYES row 300): WORDS FOLLOW THE CARD. A job the card calls PAID THERE (its kind not in the job kinds' BACK list) has a
   client who never promises 'there and back', 'back here' or 'at the board'; a job done in the feed never says the crew came back
   or got paid at the board (a PAID THERE job is paid where it ends) */
const JKS = fs.readFileSync(path.join(ROOT, 'slices/bohemia_job_kinds.js'), 'utf8');
const BACKK = Object.keys(JSON.parse(((JKS.match(/var BACK = (\{[^}]+\})/) || [, '{}'])[1]).replace(/'/g, '"')));
const JK = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/BOHEMIA_JOB_KINDS.json'), 'utf8'));
const kindOf = r => { const o = JK.offers && JK.offers[r.id]; if (o && o.kind) return o.kind; const g = (JK.guess || []).filter(x => new RegExp(x.re, 'i').test(r.title || ''))[0]; return g ? g.kind : JK.default; };
const RETURN = /there and back|back here|at the board|come back to (me|us|the board)|bring (it|them) back/i;
const lies = rows.filter(r => BACKK.indexOf(kindOf(r)) < 0 && RETURN.test(r.says)).map(r => r.id + ' (' + kindOf(r) + '): ' + r.says.slice(0, 60));
const FK = fs.readFileSync(path.join(ROOT, 'records/target/bb/feed_kinds.json'), 'utf8');
const doneW = []; (function walk(o) { if (Array.isArray(o)) return o.forEach(walk); if (!o || typeof o !== 'object') return;
  if (o.trigger === 'job.done') (o.words || []).forEach(w => { [w.en, w.es].forEach(t => { if (t && /at the board,|paid at the board|came back (in)?to \{town\}|walked back into|brought it back/i.test(t)) doneW.push(t.slice(0, 60)); }); });
  Object.keys(o).forEach(k => walk(o[k])); })(JSON.parse(FK));
ok('WORDS FOLLOW THE CARD: no PAID THERE client says there and back, back here or at the board (' + BACKK.length + ' kinds come back); no job-done post says they came back or got paid at the board',
  BACKK.length >= 3 && !lies.length && !doneW.length, lies.concat(doneW).slice(0, 3).join(' | ') || 'clean');

/* ---------- LIVE ---------- */
const PHONE_PAGE = '<!doctype html><meta charset=utf-8><body><div id=cityfeed class=on><div id=cityfeedlist></div></div>' +
  '<script>var T={day:4,min:600}; var city={x:0,y:0}; var LOOP={held:[]}; var PL={"COPPER SHEDS":{x:10,y:0,tier:"camp"},"THE WASH, NORTH LAS VEGAS":{x:0,y:5,tier:"town"},"THE FORT":{x:20,y:20,tier:"fortress"}};' +
  'function ctBases(){ return PL; } function mapTierOf(n){ return PL[n].tier; }</script>' +
  '<script src="../engine/bohemia_money_words.js"></script><script src="../engine/bohemia_renown.js"></script><script src="../engine/bohemia_town_clock.js"></script><script src="bohemia_phone_board.js"></script>';   /* JOBS 6 12/5: what the map loads for the phone (BOHEMIA_CITY_WORLD.html loads all three before it; the phone's job post says its pay in BohemiaMoneyWords) */
let block = false;
const srv = http.createServer((rq, rs) => {
  const u = decodeURIComponent(rq.url.split('?')[0]);
  if (u === '/slices/__phone_board_test.html') { rs.setHeader('content-type', 'text/html'); return rs.end(PHONE_PAGE); }
  if (block && /BOHEMIA_BOARD_SHELF\.json$/.test(u)) { rs.statusCode = 404; return rs.end(); }
  const f = path.join(ROOT, u.replace(/^\/+/, ''));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
  rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(rs);
});
(async () => {
  await new Promise(r => srv.listen(PORT, '127.0.0.1', r));
  const { chromium } = require('playwright');
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
  const errs = [];
  const p = await ctx.newPage();
  p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
  await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready() && window.BohemiaBoardShelf && BohemiaBoardShelf.ready(), null, { timeout: 30000 });
  await p.waitForTimeout(300);
  const tapBoard = async () => {
    if (await p.evaluate(() => document.getElementById('sheet').classList.contains('on'))) { await p.click('#close'); await p.waitForTimeout(300); }
    const xy = await p.evaluate(() => BohemiaSettlement.where('board')); await p.mouse.click(xy.x, xy.y); await p.waitForTimeout(500);
  };
  const board = () => p.evaluate(() => [].slice.call(document.querySelectorAll('#sheet .act.client')).map(b => ({ id: b.dataset.id,
    name: (b.querySelector('.cn') || {}).textContent || '', face: (b.querySelector('canvas.face') || { dataset: {} }).dataset.face, pay: (b.querySelector('em') || {}).textContent || '' })));
  const visit = async (o) => { await p.evaluate(o => BohemiaSettlement.open(o), o); await p.waitForTimeout(250); await tapBoard(); return board(); };
  const PLACES = [{ name: 'COPPER SHEDS', tier: 'camp' }, { name: 'THE WASH, NORTH LAS VEGAS', tier: 'town' }, { name: 'THE FORT', tier: 'fortress' }];
  /* JOBS 6 12/5: the valley as the map hands it to the town screen it opens (BohemiaBoardShelf.mapPlaces: name, tier, traits), so the
     town's board and the phone deal from one list, as in the game */
  const VALLEY = PLACES.map(pl => ({ name: pl.name, tier: pl.tier, traits: [] }));
  const NAME = 1100;   /* PROFESSIONALS (1050), the big house's bosses' floor (records/target/bb/job_clout.json big_houses), short of a siege's 1500 */
  const setName = n => p.evaluate(n => { localStorage.setItem('bohemia.renown.v1', JSON.stringify({ score: n, keys: [], log: [] })); }, n);
  const lines = () => p.evaluate(() => ({ keeper: (document.querySelector('#sbody .who .say p') || document.querySelector('#sheet .who .say p') || {}).textContent || '',
    waits: (document.querySelector('#sheet .slots.waits') || {}).textContent || '' }));
  /* the first deal of a fresh page waits for the shelf's own readers (the town's bar, the job kinds, the danger reader) to land, the way
     a player's first tap comes a moment after the screen (one run in three on 12/5 read the camp empty on a tap 300 ms after load) */
  await p.waitForFunction(() => !!(window.BohemiaJobPay && window.BohemiaRenown && window.BohemiaTownClock), null, { timeout: 20000 }).catch(() => {});
  await p.waitForTimeout(700);
  const boards = [], said = [];
  for (const pl of PLACES) { boards.push(await visit({ place: pl, traits: [], day: 4, contracts: [], places: VALLEY })); said.push(await lines()); }
  const ids = new Set(rows.map(r => r.id));
  /* WORLD 10/25: the people the job kinds' file adds for a kind no act-one design carries (the patrols, jk-*), appended to the shelf
     at load the way a modder adds a row (slices/bohemia_board_shelf.js withMore, WORLD [every job kind] 10/24): the shelf's own too */
  try { (JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/BOHEMIA_JOB_KINDS.json'), 'utf8')).board_people.rows || []).forEach(r => { if (r && r.id && /\{pay\}/.test(r.says || '')) ids.add(r.id); }); } catch (_e) {}
  const CLOUT = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/job_clout.json'), 'utf8'));
  /* the keeper's shut words in his mouth (a lead-in like 'Ándale.' may come first: the voice's own, 12/5) */
  const SHUT_SAY = String((CLOUT.words || {}).keeper_shut || '').slice(0, 30), BIG_NEED = +(((CLOUT.needs || {}).value || {}).fortress || {})['1'] || 1050;
  ok('a camp, a town and a fortress on the same day, as a nobody: 1 and 2 people at the camp and the town; the fortress\'s bosses do not talk to him (rule 506(b)): nobody at its board, its keeper says it, the line says the name they talk at',
    boards.map(x => x.length).join() === '1,2,0' && !!SHUT_SAY && said[2].keeper.indexOf(SHUT_SAY) >= 0 && said[2].waits.indexOf(String(BIG_NEED)) >= 0,
    boards.map(x => x.map(c => c.name).join(' + ')).join(' | ') + ' | the fortress: "' + said[2].keeper.slice(0, 60) + '" / ' + said[2].waits);
  const sig = boards.map(x => x.map(c => c.id).sort().join());
  ok('  the camp\'s and the town\'s boards differ', sig[0] !== sig[1] && !!sig[0] && !!sig[1]);
  ok('  every one from QUESTS\' shelf, none of the four drafted offers', boards.flat().every(c => ids.has(c.id)) && !boards.flat().some(c => /^ct-/.test(c.id)), boards.flat().map(c => c.id).join(' '));
  ok('  and every face at the board is a fresh portrait', boards.flat().every(c => c.face === 'fresh'), boards.flat().map(c => c.face).join(' '));

  /* the phone lists what each place's board offers, from the same three places (the map's), as a nobody, right after he read them (a board he read stays what he read for its window, so the legs after this one,
     which read the town again with a raid and a sick spell, would add to it) */
  const ph = await ctx.newPage(); ph.on('pageerror', e => errs.push('phone: ' + e.message));
  await ph.goto('http://127.0.0.1:' + PORT + '/slices/__phone_board_test.html', { waitUntil: 'load' });
  await ph.waitForFunction(() => window.BohemiaPhoneBoard && BohemiaPhoneBoard.loaded() && window.BohemiaBoardShelf && BohemiaBoardShelf.ready(), null, { timeout: 20000 });
  const phoneNow = () => ph.evaluate(() => { const by = {}; BohemiaPhoneBoard.asks().forEach(a => { (by[a.place] = by[a.place] || []).push(a.id); }); return by; });
  const agreeWith = (phone, sigs) => PLACES.every((pl, i) => (phone[pl.name] || []).slice().sort().join() === sigs[i]);
  const showPh = phone => PLACES.map(pl => pl.name.slice(0, 9) + ': ' + (phone[pl.name] || []).join(',')).join(' | ');
  const phone = await phoneNow();
  ok('THE PHONE lists exactly what each place\'s board offers that day (three places, a nobody: the fortress nothing)', agreeWith(phone, sig), showPh(phone) + '  vs the boards ' + sig.join(' | '));

  /* he speaks it, the pay in the second sentence */
  await visit({ place: PLACES[1], traits: [], day: 4, contracts: [] });
  const first = (await board())[0];
  await p.click('#sheet .act.client'); await p.waitForTimeout(250);
  const spoke = await p.evaluate(() => ({ nm: (document.querySelector('#sbody .who .nm') || {}).textContent || '', p: (document.querySelector('#sbody .who .say p') || {}).textContent || '',
    face: (document.querySelector('#sbody .who canvas.face') || { dataset: {} }).dataset.face }));
  const ss = spoke.p.split(/(?<=[.!?])\s+/), pay = (first.pay.match(/(\d+)\s*batt/) || [])[1];
  ok('tap one and the client speaks the job in two sentences, the button\'s pay in the second, under a fresh face', ss.length === 2 && !!pay && ss[1].indexOf(pay + ' batteries') >= 0 && ss[0].indexOf(pay) < 0 && spoke.face === 'fresh' && spoke.nm.indexOf(first.name) === 0, spoke.nm + ': ' + spoke.p);   /* SAY LESS TWO 12/15 (rule 661(c)): the row names the person, the card adds who they are */
  const take = await p.evaluate(() => { const b = [].slice.call(document.querySelectorAll('#sheet .act')).filter(x => /Take it/.test(x.textContent))[0]; return !!b; });
  if (take) { await p.locator('#sheet .act', { hasText: 'Take it' }).click(); await p.waitForTimeout(350); }
  if (await p.evaluate(() => document.getElementById('sheet').classList.contains('on'))) { await p.click('#close'); await p.waitForTimeout(300); }
  await tapBoard();
  const after1 = await board();
  ok('take it and someone else steps up to the board, the taken job gone', take && after1.length === 2 && !after1.some(c => c.id === first.id), after1.map(c => c.name).join(' + '));

  /* a raided town keeps one job: the crew that hit it */
  const raid = await visit({ place: PLACES[1], traits: null, day: 5, contracts: [], ledger: { marks: [{ place: 'THE WASH', trait: 'raided', by: 'Cartel', party: 'p1', from: 2, until: 9 }] }, ledgerPlace: 'THE WASH' });
  const traitsNow = await p.evaluate(() => BohemiaSettlement.state ? (BohemiaSettlement.state.traits || []).map(t => t.id) : []);
  let raidLine = '';
  if (raid.length) { await p.click('#sheet .act.client'); await p.waitForTimeout(250); raidLine = await p.evaluate(() => (document.querySelector('#sbody .who .say p') || {}).textContent || ''); }
  const raidIds = new Set(rows.filter(r => r.when === 'raided').map(r => r.id));
  ok('a RAIDED town keeps one job, and it is the crew that hit it, named from the raid ledger', raid.length === 1 && raidIds.has(raid[0].id) && /\bthe Cartel\b/i.test(raidLine), traitsNow.join(',') + ' | ' + (raid[0] || {}).name + ': ' + raidLine);

  /* a sick town asks for medicine first */
  const sick = await visit({ place: PLACES[1], traits: ['sickness'], day: 4, contracts: [] });
  const sickIds = new Set(rows.filter(r => r.when === 'sickness').map(r => r.id));
  ok('a SICK town asks for medicine first, then its own people', sick.length === 2 && sickIds.has(sick[0].id) && !sickIds.has(sick[1].id), sick.map(c => c.id).join(' '));

  /* the fallback: the shelf blocked, the four drafted offers stand */
  block = true;
  const q = await ctx.newPage(); q.on('pageerror', e => errs.push(e.message));
  await q.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
  await q.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready(), null, { timeout: 30000 });
  await q.waitForTimeout(500);
  await q.evaluate(() => BohemiaSettlement.open({ place: { name: 'THE WASH, NORTH LAS VEGAS', tier: 'town' }, traits: [], day: 4, contracts: [] }));
  await q.waitForTimeout(250);
  const xy = await q.evaluate(() => BohemiaSettlement.where('board')); await q.mouse.click(xy.x, xy.y); await q.waitForTimeout(400);
  const fb = await q.evaluate(() => [].slice.call(document.querySelectorAll('#sheet .act.client')).map(b => b.dataset.id));
  ok('with the shelf blocked, the four drafted offers stand (the fallback)', fb.length === 2 && fb.every(id => /^ct-/.test(id)), fb.join(' '));
  block = false;


  /* AT THE BOSSES' NAME (rule 506(b)): the big house posts its one job (Battle Brothers' noble house holds one at a time); a fresh
     company with the name walks in on the same day; the phone agrees; on the fortress's next morning its job is new */
  await p.evaluate(() => { try { ['bohemia.board.read.v1'].forEach(k => localStorage.removeItem(k)); } catch (e) {} });
  await setName(NAME);
  const named = [];
  for (const pl of PLACES) named.push(await visit({ place: pl, traits: [], day: 4, contracts: [], places: VALLEY }));
  const nsaid = await lines();
  const nsig = named.map(x => x.map(c => c.id).sort().join());
  ok('at ' + NAME + ' FOLLOWERS (PROFESSIONALS) the fortress\'s bosses post their ONE job, the keeper\'s shut words gone, and the three boards differ',
    named[2].length === 1 && ids.has(named[2][0].id) && nsaid.keeper.indexOf(SHUT_SAY) < 0 && new Set(nsig).size === 3 && named[0].length === 1 && named[1].length >= 1,
    named.map(x => x.map(c => c.id).join(' + ')).join(' | ') + ' | the keeper: "' + nsaid.keeper.slice(0, 50) + '"');
  const phoneN = await phoneNow();
  ok('THE PHONE at the name lists the fortress\'s one job too, exactly what each board offers', agreeWith(phoneN, nsig), showPh(phoneN) + '  vs the boards ' + nsig.join(' | '));
  const nextDay = await p.evaluate(() => { const S = BohemiaBoardShelf, w = S.winOf('THE FORT', 4); for (let d = 5; d < 30; d++) if (S.winOf('THE FORT', d) !== w) return d; return null; });
  const later = nextDay != null ? await visit({ place: PLACES[2], traits: [], day: nextDay, contracts: [], places: VALLEY }) : [];
  ok('on the fortress\'s next morning (day ' + nextDay + ', its own window) its one job is new', later.length === 1 && later[0].id !== (named[2][0] || {}).id && ids.has(later[0].id),
    later.map(c => c.id).join(' ') + ' (was ' + ((named[2][0] || {}).id || '-') + ')');
  await setName(0);
  ok('no page errors', errs.length === 0, errs.slice(0, 2).join(' | '));
  await b.close(); srv.close();
  console.log('\nTHE BOARD\'S QUESTS ARE PEOPLE: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
