/* THE SPOILS GATE (RUN TWO [the end of the fight, the loot, the stash], VAMILY rule 156, 10/24/26).
   PAOLO 10/24: 'I've been killing enemies all this time, winning battles, but there isn't an end of battle quick summary of
   who got experience, who leveled up, and what loot I'm able to take, with a loot button; and if my inventory is full it
   loots as much as it can and stops, similar to Battle Brothers... there's a whole inventory and bag screen you're just
   missing.'
   WHY THIS WALKS THE DEMO: the fight already had a recap card with XP on it, and every gate that read the fight was green,
   while in the game that card stood two seconds and the door took him home past it. Rule 150(d): win, see it, loot, find it
   in the stash, equip it, fight with it, on the surface he plays.
     L1 the rules are Battle Brothers' own, quoted, and every count that is ours says why (records/target/bb/loot.json)
     S1 the full stash STOPS: the screen on its own sample, the stash one short of the ground, LOOT ALL takes what fits and
        says it is full; a piece put back makes room and two taps take the last one (rule 249, RE-AIMED RUN FOUR 10/26)
     T0 THE DEMO: a town first (its screen's frame stands between visits)
     D1 a road fight through the map's own door; every man of theirs falls; the fight's card comes up
     D2 *** THE SPOILS WAIT FOR HIM *** the spoils screen lies over the fight and the game does NOT go home on its own
     D3 YOUR CREW: every man of his on it with the XP the fight gave him; the one who climbed says LEVEL UP and PICK A PERK
     D4 WHAT THEY LEFT: pieces off the dead through the drop rules (none off the one who ran); LOOT ALL (a real tap) moves
        them into the stash and the batteries into the purse, once
     D5 CHOOSE YOUR LEVEL-UP (a real tap) opens the one crew screen on the man who climbed; he picks four of the eight (TUNING's four, rule 162(b))
        rolled stats and a perk (real taps, rule 162(a)); the looted
        weapon is in the bag there and goes into a man's hand (real taps on his face, his slot, the piece)
     D6 LEAVE (a real tap): the spoils are gone and he is home on the map
     D7 the game's own door hands the next fight that man holding the looted weapon, and in the next road fight he holds it
     D9 the shop sells from the stash: a town visited BEFORE the fight shows the loot in his bag after it, and buys one
     E1 *** ONE END SCREEN *** (rule 164 item 28, Paolo 10/24: 'it goes away way too quickly, I can't read it'): the end
        screen says YOU WON with the fight's own head over it, the rounds, and what each man did (YOUR kills, as the fight
        counted them), and the fight's card never takes him home on a timer
     E2 *** A LOST FIGHT WAITS TOO ***: the next road fight lost; the same one screen comes up at once with YOU LOST and no
        loot, and five beats on he is still on it; LEAVE (a real tap) takes him home
     D8 nothing threw
   node gates/the_spoils_gate.js */
'use strict';
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
let pass = 0, fail = 0;
const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (x !== undefined ? '  [' + x + ']' : '')); };
const done = () => { console.log('=== THE SPOILS GATE: ' + pass + ' passed, ' + fail + ' failed ==='); process.exit(fail ? 1 : 0); };
const L = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/loot.json'), 'utf8'));
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp' };

(async () => {
  /* ---- L1 the file ---- */
  const q = L.school.drop_conditions.quote, dr = L.drop;
  ok('L1 the drop rules are Battle Brothers\' own, quoted from the library, and the file reads them as written',
    /0827_Game Guide/.test(L.school.drop_conditions.source) && /Weapon: > 11/.test(q) && /Helmet: 70%/.test(q) &&
    dr.weapon.min_durability_over === 11 && dr.weapon.roll_pct === 90 && dr.shield.roll_pct === 90 && dr.head.roll_pct === 70 &&
    dr.body.min_pct === 25 && dr.head.min_durability_over === 30 && dr.nothing_from.indexOf('beast') >= 0,
    'weapon >' + dr.weapon.min_durability_over + ' ' + dr.weapon.roll_pct + '%, helmet ' + dr.head.roll_pct + '%');
  ok('    every count that is ours says so and why', ['rounds', 'tape', 'batteries'].every(k => L.counts[k].ours === true && L.counts[k].why && L.counts[k].to) && !L.counts.scrap);   /* RE-AIMED RUN FOUR 10/26: scrap is tape (rule 276(a)) */

  /* ---- S1 the full stash stops (the screen on its own) ---- */
  const srv = http.createServer((rq, rs) => {
    const f = path.join(ROOT, decodeURIComponent(rq.url.split('?')[0]).replace(/^\/+/, ''));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
    rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(rs);
  });
  await new Promise(r => srv.listen(8894, '127.0.0.1', r));
  const { chromium } = require('/opt/node22/lib/node_modules/playwright');
  const b = await chromium.launch();
  const sp = await (await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })).newPage();
  const serrs = []; sp.on('pageerror', e => serrs.push(e.message));
  await sp.goto('http://127.0.0.1:8894/slices/BOHEMIA_SPOILS_SCREEN.html');
  await sp.waitForFunction(() => window.BohemiaSpoilsScreen && BohemiaSpoilsScreen.state.opened, null, { timeout: 30000 });
  const n = await sp.evaluate(() => { const S = BohemiaSpoilsScreen.state, fill = BohemiaRoster.itemOf('weapon', 'wooden_stick');
    localStorage.setItem('bohemia.bag.v1', JSON.stringify(Array.from({ length: S.cap - (S.ground.length - 1) }, () => fill)));
    BohemiaSpoilsScreen.open({ fight: BohemiaSpoilsScreen.SAMPLE, seed: 7 }); return { ground: S.ground.length, cap: S.cap, stash: S.stash.length }; });
  await sp.tap('#lootall'); await sp.waitForTimeout(200);
  const full = await sp.evaluate(() => { const S = BohemiaSpoilsScreen.state; return { stash: S.stash.length, left: S.ground.length, said: document.getElementById('said').textContent, red: document.getElementById('said').className }; });
  ok('S1 the stash one short of the ground: LOOT ALL takes what fits, STOPS, and says it is full',
    n.ground >= 2 && full.stash === n.cap && full.left === 1 && /full/i.test(full.said) && full.red === 'full', n.ground + ' on the ground, ' + n.stash + ' in the stash: ' + full.said);
  /* RE-AIMED RUN FOUR 10/26 (rule 249, Paolo 10/26: 'when I click something once... it should be highlighted... I just double
     click it'): one tap lights a piece, two taps put it back or take it */
  /* FIXES 11/10: the stash's first piece ON THE GLASS (a full stash fits by its last step, where the pieces already in the bag are one
     +N tile and the ones just taken stand: the end screen re-fits after LOOT ALL now; it ran 44 px past the glass before) */
  await sp.tap('#stash .slot.full:visible >> nth=0'); await sp.tap('#stash .slot.full:visible >> nth=0'); await sp.waitForTimeout(150);
  await sp.tap('#ground .slot.full >> nth=0'); await sp.tap('#ground .slot.full >> nth=0'); await sp.waitForTimeout(150);
  const after = await sp.evaluate(() => { const S = BohemiaSpoilsScreen.state; return { stash: S.stash.length, left: S.ground.length, kept: JSON.parse(localStorage.getItem('bohemia.bag.v1')).length }; });
  ok('    a piece put back makes room, and a tap takes one from the ground; the stash is kept', after.stash === n.cap && after.left === 1 && after.kept === n.cap, JSON.stringify(after));
  /* EYES [eyes: the end screen's words] (rule 150): the wipe's head is not its word twice, and the loot's head reads as English */
  await sp.goto('http://127.0.0.1:8894/slices/BOHEMIA_SPOILS_SCREEN.html?wipe');
  await sp.waitForFunction(() => window.BohemiaSpoilsScreen && BohemiaSpoilsScreen.state.opened, null, { timeout: 30000 });
  const ww = await sp.evaluate(() => ({ word: document.getElementById('word').textContent, head: document.getElementById('head').textContent, kind: document.getElementById('word').dataset.kind, who: document.getElementById('word').dataset.who || '', line: ((document.querySelector('#word q') || {}).textContent || '') }));
  await sp.goto('http://127.0.0.1:8894/slices/BOHEMIA_SPOILS_SCREEN.html');
  await sp.waitForFunction(() => window.BohemiaSpoilsScreen && BohemiaSpoilsScreen.state.opened, null, { timeout: 30000 });
  const fromn = await sp.evaluate(() => document.getElementById('fromn').textContent);
  /* EYES [eyes: the road crew ran]: who they were, RAN only when some ran, a level never 'climbed' */
  const said = await sp.evaluate(() => { const H = BohemiaSpoilsScreen.wonHead, B = (n, o) => Array.from({ length: n }, () => Object.assign({ dead: true }, o));
    return { sample: document.getElementById('head').textContent, crewn: document.getElementById('crewn').textContent,
      pack: H({ faction: 'brigands', bodies: B(3, { beast: true }) }), packRan: H({ faction: 'brigands', bodies: B(2, { beast: true }).concat([{ beast: true, fled: true }]) }),
      raiders: H({ faction: 'brigands', bodies: B(4) }), allRan: H({ faction: 'machines', bodies: B(2, { dead: false, fled: true }) }), one: H({ faction: 'kids', bodies: B(1) }) }; });
  ok('S3 [eyes: the road crew ran] the head names who they were and says RAN only when some ran; no level is \'climbed\'',
    said.sample === 'THE RAIDERS BROKE AND RAN' && said.pack === 'THE PACK IS DOWN' && said.packRan === 'THE PACK BROKE AND RAN' && said.raiders === 'THE RAIDERS ARE DOWN'
      && said.allRan === 'THE MACHINES RAN' && said.one === 'THE KID IS DOWN' && !/CLIMB/.test(said.crewn) && /LEVEL/.test(said.crewn), JSON.stringify(said));
  /* RE-AIMED 11/2 (WORDS, rule 315: one of his men says how it went in place of the word): the wipe still reads WIPED OUT once, now in the head under his line */
  ok('S2 [eyes: the end screen\'s words] a wipe reads WIPED OUT once (' + ww.who + ': "' + ww.line + '" / head "' + ww.head + '"), and the loot\'s head reads "' + fromn + '"', ww.kind === 'wipe' && (ww.word + ' ' + ww.head).split('WIPED OUT').length === 2 && /^OFF THEIR \d+ DEAD$/.test(fromn));
  await sp.close(); await b.close(); srv.close();

  /* ---- THE DEMO ---- */
  let d;
  try { d = await drive.open({ keepCards: true, engage: true, beforeTap: async (p) => { await throughTheTitle(p); } }); }
  catch (e) { ok('the demo boots [' + String(e.message).slice(0, 160) + ']', false); return done(); }
  const p = d.page, fr = d.fr, errs = [];
  p.on('pageerror', e => errs.push(e.message));
  const fightFrame = async () => { for (let i = 0; i < 200; i++) { const h = await p.$('#fightFrame'); if (h) { const c = await h.contentFrame();
    if (c && await c.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false)) return c; } await p.waitForTimeout(150); } return null; };
  /* RE-AIMED 11/6 (RUN FIVE): the map's 'a town is always a door' holds a road fight back while the party stands on a town's ground,
     and the two steps no longer take it off the town it started in, so D1 never started a fight (red on main); the nearest cell off
     any town's ground first, then the road fight, asked again each second while the map's parties load */
  const roadFight = async (seq) => {
    await fr.evaluate(() => { try { stepOnce(0); stepOnce(4); } catch (_e) {}
      const free = (x, y) => { try { return !townGround(x, y) && !townSafeAt(x, y); } catch (_e) { return true; } };
      if (free(city.x, city.y)) return;
      for (let r = 1; r < 60; r++) for (let a = 0; a < 16; a++) { const x = Math.round(city.x + Math.cos(a * Math.PI / 8) * r), y = Math.round(city.y + Math.sin(a * Math.PI / 8) * r); if (free(x, y)) { city.x = x; city.y = y; return; } } });
    for (let i = 0; i < 60; i++) { if (await fr.evaluate((seq) => { try { return !!roadContactFight({ id: 'toll_crew', name: 'the toll crew', seq: seq }); } catch (_e) { return false; } }, seq).catch(() => false)) break; await p.waitForTimeout(1000); }
    return fightFrame(); };
  /* a town on the map, the map's own way in (loopOpenTown), and its screen once it stands; the same frame every visit */
  const town = async () => {
    const n = await fr.evaluate(() => { const bs = ctBases(), n = Object.keys(bs)[0], t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; city.x = t.x; city.y = t.y; loopOpenTown(t); return n; });
    for (let k = 0; k < 60; k++) { await p.waitForTimeout(400);
      for (const x of p.frames().filter(x => /SETTLEMENT_SCREEN/.test(x.url()))) {
        const r = await x.evaluate(() => { try { return BohemiaSettlement.ready() && !!BohemiaSettlement.state.place; } catch (e) { return false; } }).catch(() => false);
        if (r) return { sf: x, name: n }; } }
    return { sf: null, name: n };
  };
  const leaveTown = async (sf) => { try { await sf.locator('#leave').first().tap({ timeout: 3000 }); } catch (_e) { await sf.evaluate(() => { const l = document.querySelector('#leave'); if (l) l.click(); }).catch(() => null); } await p.waitForTimeout(800); };
  try {
    await p.waitForTimeout(2500);
    await p.evaluate(() => { localStorage.setItem('bohemia.bag.v1', '[]'); });
    /* T0: he has been to a town before the fight (the screen's frame stands from then on, between visits) */
    const t0 = await town();
    ok('T0 a town before the fight, through the map\'s own door', !!t0.sf, t0.name);
    if (t0.sf) await leaveTown(t0.sf);
    const bat0 = await fr.evaluate(() => BohemiaPurse.balance(purseGet(), 'electricity')), res0 = await fr.evaluate(() => BohemiaPurse.balance(purseGet(), 'resources'));
    const tape0 = await p.evaluate(() => (JSON.parse(localStorage.getItem('bohemia.supplies.v1') || '{}') || {}).tape | 0);
    const f = await roadFight(11);
    ok('D1 a road fight through the map\'s own door', !!f);
    if (!f) return done();
    const ours = await f.evaluate(() => {
      const S = FIGHT.S, them = S.units.filter(u => u.side === 'them'), you = S.units.filter(u => u.side === 'you');
      them.forEach((u, i) => { if (i === them.length - 1 && them.length > 2) { u.fled = true; return; } u.dead = true; u.armB = Math.round(u.armBMax * 0.8); u.armH = u.armHMax; });
      you.forEach((u, i) => { u.xpGained = (u.xpGained || 0) + (i === 0 ? 600 : 120); u.kills = i === 0 ? them.length - 1 : 0; });
      S.over = true; S.result = 'won'; showOver('won');
      return { men: you.map(u => u.name), dead: them.filter(u => u.dead).length, ran: them.filter(u => u.fled).map(u => u.name) }; });
    ok('    every man of theirs falls (one runs) and the fight\'s card comes up', ours.dead >= 2, ours.dead + ' dead, ' + ours.ran.length + ' ran');
    /* ---- D2 the spoils wait ---- */
    let open = false; for (let i = 0; i < 40 && !open; i++) { open = await p.evaluate(() => !!(window.SPOILS && SPOILS.frame)); if (!open) await p.waitForTimeout(150); }
    await p.waitForTimeout(3000);
    const still = await p.evaluate(() => ({ fight: CITYFIGHT, spoils: !!document.getElementById('spoilsdoor'), home: !!(NF && NF.homeAt) }));
    ok('D2 *** THE SPOILS WAIT FOR HIM *** the screen lies over the fight, and five beats on the game has not gone home', open && still.fight && still.spoils && !still.home, JSON.stringify(still));
    const SF = () => p.frames().find(x => /SPOILS_SCREEN/.test(x.url()));
    for (let i = 0; i < 80 && !(SF() && await SF().evaluate(() => window.BohemiaSpoilsScreen && BohemiaSpoilsScreen.state.opened).catch(() => false)); i++) await p.waitForTimeout(200);
    /* ---- E1 one end screen: the result, the fight's own head and numbers ---- */
    const fh = await f.evaluate(() => ({ head: document.getElementById('oh').textContent, rounds: FIGHT.S.round, kills: (FIGHT.S.units.find(u => u.side === 'you' && u.main) || {}).kills | 0,
      ran: FIGHT.S.units.filter(u => u.side === 'them' && u.fled).length, beasts: FIGHT.S.units.filter(u => u.side === 'them').every(u => u.beast) }));
    /* EYES [eyes: the road crew ran] (RUN FOUR): the fight's one head for every win, 'THE ROAD CREW RAN', is said off the bodies: who
       they were (the pack when every one is a beast), RAN only when some ran; every other head of the fight's stands as it is */
    const named = h => fh.head !== 'THE ROAD CREW RAN' ? h === fh.head
      : /^THE [A-Z]+ (IS DOWN|ARE DOWN|RAN|BROKE AND RAN)$/.test(h) && (/RAN$/.test(h) === fh.ran > 0) && (/^THE (PACK|BEAST) /.test(h) === fh.beasts);
    /* RE-AIMED 11/22 (FIGHT SCREEN THREE, VAMILY rule 475(a), PAOLO 11/22: 'remnants of the old combat screen, like with the casino receipt
       shit... hanging around being awkward and goofy as fuck'): the till roll that printed the rounds and YOUR kills (RUN FIVE's 11/6 re-aim)
       is gone and in the graveyard; a man's kills are the crew screen's (his vote 11/2: 'Only in the crew menu not any other menu'). The
       one screen carries the man who says how it went, the fight's own head and the loot, and NO RECEIPT */
    for (let i = 0; i < 40 && !(await SF().evaluate(() => !!document.getElementById('word') && !!document.getElementById('word').dataset.kind).catch(() => false)); i++) await p.waitForTimeout(150);
    const e1 = await SF().evaluate(() => ({ word: document.getElementById('word').textContent, kind: document.getElementById('word').dataset.kind, who: document.getElementById('word').dataset.who || '', line: ((document.querySelector('#word q') || {}).textContent || ''), head: document.getElementById('head').textContent, receipt: !!document.querySelector('#till, #tillclip, #tillpaper, #tally'),
      loot: getComputedStyle(document.getElementById('loot')).display }));
    /* RE-AIMED 11/2 (WORDS, rule 315, Paolo 11/2: 'to replace the you won'): a man of his still standing says how it went, his face,
       his name, his line, where YOU WON stood; never YOU */
    ok('E1 *** ONE END SCREEN *** WON: one of his men says how it went, the fight\'s own head and the loot, all on the one screen that waits, and no receipt on it (rule 475)',
      e1.kind === 'won' && !!e1.who && e1.who !== 'YOU' && e1.line.length > 3 && named(e1.head) && fh.head.length > 0 && !e1.receipt && e1.loot !== 'none',
      e1.who + ': "' + e1.line + '" / ' + e1.head + ' / receipt ' + e1.receipt);
    const s0 = await SF().evaluate(() => { const S = BohemiaSpoilsScreen.state; return { men: S.men.map(m => ({ name: m.name, main: m.main, gained: m.gained, up: m.up, to: m.to })), ground: S.ground.map(i => ({ id: i.id, kind: i.kind, from: i.from })), counts: S.counts, from: S.found.from,
      rows: document.querySelectorAll('#crew .man').length, perk: document.querySelectorAll('#crew button.perk').length, heads: document.querySelectorAll('#crew .man canvas').length }; });
    /* ---- D3 your crew ---- */
    const youRow = s0.men.find(m => m.main);
    ok('D3 YOUR CREW: every man of his, each with a face and the XP the fight gave him', s0.rows === ours.men.length && s0.heads === s0.rows && s0.men.every(m => m.gained > 0), s0.men.map(m => m.name + ' +' + m.gained).join(', '));
    ok('    the one who climbed says LEVEL UP and CHOOSE YOUR LEVEL-UP', !!youRow && youRow.up && s0.perk >= 1, youRow ? 'YOU to level ' + youRow.to : 'no YOU');
    /* ---- D4 what they left, LOOT ALL ---- */
    const weapon = s0.ground.find(i => i.kind === 'weapon');
    ok('D4 WHAT THEY LEFT: pieces off the dead through the drop rules, none off the man who ran', s0.ground.length > 0 && !!weapon && s0.from === ours.dead,
      'off ' + s0.from + ' of ' + (ours.dead + ours.ran.length) + ': ' + s0.ground.map(i => i.id).join(', ') + '; counts ' + JSON.stringify(s0.counts));
    const SFL = p.frameLocator('#spoilsdoor iframe');
    /* --shoot (or BOHEMIA_SHOOT=1): the screen as he sees it, before and after LOOT ALL, into records/target/spoils/ */
    const SHOOT = process.argv.indexOf('--shoot') >= 0 || process.env.BOHEMIA_SHOOT === '1', SHOTS = path.join(ROOT, 'records/target/spoils');
    if (SHOOT) { fs.mkdirSync(SHOTS, { recursive: true }); await p.screenshot({ path: path.join(SHOTS, 'the_spoils_on_the_demo_before.png') }); }
    await SFL.locator('#lootall').tap(); await p.waitForTimeout(500);
    if (SHOOT) await p.screenshot({ path: path.join(SHOTS, 'the_spoils_on_the_demo_after_loot_all.png') });
    const s1 = await SF().evaluate(() => ({ ground: BohemiaSpoilsScreen.state.ground.length, stash: JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]').map(i => i.id), stashn: document.getElementById('stashn').textContent }));
    const bat1 = await fr.evaluate(() => BohemiaPurse.balance(purseGet(), 'electricity')), res1 = await fr.evaluate(() => BohemiaPurse.balance(purseGet(), 'resources'));
    const tape1 = await p.evaluate(() => (JSON.parse(localStorage.getItem('bohemia.supplies.v1') || '{}') || {}).tape | 0);
    ok('    LOOT ALL (a real tap): every piece is in the stash, the screen counts it', s1.ground === 0 && s0.ground.every(i => s1.stash.indexOf(i.id) >= 0) && /^\d+ \/ 36$/.test(s1.stashn), s1.stash.join(', ') + ' (' + s1.stashn + ')');
    /* RE-AIMED RUN FOUR 10/26 (rule 276(a), 'what is scrap, why am I not getting more duct tape'): what was scrap is TAPE, into the company's tape */
    ok('    the counts take no room: the batteries are in the purse, the rounds in its resources, the TAPE in the company\'s tape, once', bat1 - bat0 === (s0.counts.batteries | 0) && res1 - res0 === (s0.counts.rounds | 0) && tape1 - tape0 === (s0.counts.tape | 0) && s0.counts.scrap === undefined,
      'batteries ' + bat0 + ' -> ' + bat1 + ', resources ' + res0 + ' -> ' + res1 + ', tape ' + tape0 + ' -> ' + tape1 + ' for ' + JSON.stringify(s0.counts));
    /* ---- D5 PICK A PERK, then equip the loot on the one crew screen ---- */
    await SFL.locator('#crew button.perk').first().tap(); await p.waitForTimeout(500);
    const RF = () => p.frames().find(x => /ROSTER_SCREEN/.test(x.url()));
    for (let i = 0; i < 80 && !(RF() && await RF().evaluate(() => window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready).catch(() => false)); i++) await p.waitForTimeout(250);
    const R = RF(), RL = SFL.frameLocator('#crewdoor iframe');
    await p.waitForTimeout(600);
    const r0 = R ? await R.evaluate(() => { const S = BohemiaRosterScreen.state, m = S.crew[S.sel]; return { sel: m && m.name, main: m && m.main, points: m && m.points, level: m && m.level }; }) : null;
    ok('D5 CHOOSE YOUR LEVEL-UP (a real tap) opens the one crew screen on the man who climbed, with his levels and points waiting', !!r0 && r0.main && r0.points > 0, r0 && (r0.sel + ' level ' + r0.level + ', ' + r0.points + ' to spend'));
    /* rule 162(a): his level-up is his choice: four of the eight rolled stats (TUNING's four, one more than Battle Brothers, rule 162(b)), real taps */
    const rolls = R ? await R.evaluate(() => [].map.call(document.querySelectorAll('#levelup [data-raise]'), b => b.dataset.raise)) : [];
    const st0 = R ? await R.evaluate(() => Object.assign({}, BohemiaRosterScreen.state.crew.find(x => x.main).stats)) : {};
    for (const k of ['ranged_defense', 'melee_skill', 'hp', 'fatigue']) { await RL.locator('#levelup [data-raise="' + k + '"]').first().tap(); await p.waitForTimeout(80); }
    await RL.locator('#raise').tap(); await p.waitForTimeout(250);
    const st1 = R ? await R.evaluate(() => { const m = BohemiaRosterScreen.state.crew.find(x => x.main); return { st: Object.assign({}, m.stats), left: (m.rolls || []).length }; }) : { st: {} };
    const rose = Object.keys(st1.st).filter(k => st1.st[k] > st0[k]);
    ok('    he chooses his level-up: of the eight rolled stats he taps RANGED DEF, MELEE SKILL, HITPOINTS and FATIGUE, and only those rise', rolls.length === 8 && rose.length === 4 && ['ranged_defense', 'melee_skill', 'hp', 'fatigue'].every(k => rose.indexOf(k) >= 0),
      rose.map(k => k + ' ' + st0[k] + '->' + st1.st[k]).join(', ') + '; ' + st1.left + ' more levels waiting');
    let perk = null;
    if (r0 && r0.points > 0) {
      /* RE-AIMED 12/6 BY UI TEN (VAMILY rules 549, 543): his perk is a square on his tree on STATS, under the eight he just raised; the first
         tap rings it, the second takes it (rule 531(a)) */
      const first = RL.locator('#ptree .pk.can').first(); perk = await first.getAttribute('data-perk'); await first.tap(); await p.waitForTimeout(300); await RL.locator('#ptree .pk[data-perk="' + perk + '"]').first().tap(); await p.waitForTimeout(300);
    }
    const took = R ? await R.evaluate(() => { const S = BohemiaRosterScreen.state, m = S.crew.find(x => x.main); return m.perks.slice(); }) : [];
    ok('    he takes a perk (a real tap), and it is kept', !!perk && took.indexOf(perk) >= 0 && (JSON.parse(await p.evaluate(() => localStorage.getItem('bohemia.climb.v1')) || '{}')[(await R.evaluate(() => BohemiaRosterScreen.state.crew.find(x => x.main).name))] || {}).perks.indexOf(perk) >= 0, perk);
    const man = await R.evaluate(() => { const S = BohemiaRosterScreen.state, on = S.front.concat(S.back).filter(i => i != null).map(i => S.crew[i]); const m = on.find(x => !x.main) || on[0]; return m.name; });
    const inBag = await R.evaluate((id) => BohemiaRosterScreen.state.bag.some(i => i.id === id), weapon.id);
    await RL.locator('#lines .cell.full[aria-label="' + man + '"]').first().tap(); await p.waitForTimeout(300);
    /* RE-AIMED 12/6 BY UI TEN (rule 549): his gear is INVENTORY, one tap on its tab (the phone's, when the phone carries it) */
    { const vt = RL.locator('#views button[data-view="bag"]').first(); if (await vt.isVisible().catch(() => false)) await vt.tap(); else { const pb = p.locator('#bohphone .crewp .ctabs button', { hasText: 'INVENTORY' }).first(); if (await pb.isVisible().catch(() => false)) await pb.tap(); else await R.evaluate(() => document.querySelector('#views button[data-view="bag"]').click()); } await p.waitForTimeout(300); }
    await RL.locator('#card .gslot[data-slot="main"]').first().tap(); await p.waitForTimeout(300);
    const idx = await R.evaluate((id) => { const S = BohemiaRosterScreen.state; return S.bag.findIndex(i => i.id === id); }, weapon.id);
    /* RE-AIMED UI 10/25: his tapped slot cuts the stash beside him; one tap on the piece compares, the second puts it on */
    await RL.locator('#bag .slot[data-bag="' + idx + '"]').first().tap(); await p.waitForTimeout(250); await RL.locator('#bag .slot[data-bag="' + idx + '"]').first().tap(); await p.waitForTimeout(400);
    const worn = await R.evaluate((n) => { const m = BohemiaRosterScreen.state.crew.find(x => x.name === n); return m && m.gear.main && m.gear.main.id; }, man);
    ok('    the looted weapon is in the bag there and goes into a man\'s hand (real taps on his face, his slot, the piece)', inBag && worn === weapon.id, man + ' holds ' + worn);
    /* RE-AIMED 12/6 BY UI TEN: with the phone on the glass DONE is the phone's (its crew page's .cdone; the screen's own steps off, UI 11/2
       ask 281), so his thumb presses that one; the screen's own where there is no phone */
    { const dn = RL.locator('#done'); if (await dn.isVisible().catch(() => false)) await dn.tap(); else { const pd = p.locator('#bohphone .crewp .cdone').first(); if (await pd.isVisible().catch(() => false)) await pd.tap(); else await R.evaluate(() => document.getElementById('done').click()); } }
    await p.waitForTimeout(400);
    /* ---- D6 LEAVE ---- */
    await SFL.locator('#leave').tap();
    let home = false; for (let i = 0; i < 40 && !home; i++) { home = await p.evaluate(() => !CITYFIGHT && !document.getElementById('spoilsdoor')); if (!home) await p.waitForTimeout(200); }
    ok('D6 LEAVE (a real tap): the spoils are gone and he is home on the map', home);
    /* ---- D9 the shop sells from the stash: the town he visited before the fight has the loot in his bag, and buys it ---- */
    const t1 = await town();
    const shop = t1.sf ? await t1.sf.evaluate(() => BohemiaSettlement.state.stash.map(i => ({ id: i.id, name: i.name, looted: !!i.looted, cond: i.cond, condMax: i.condMax }))) : [];
    const kept = JSON.parse(await p.evaluate(() => localStorage.getItem('bohemia.bag.v1') || '[]')).map(i => i.id);
    ok('D9 *** THE SHOP SEES THE LOOT *** the town he visited before the fight has the stash as it is now, loot and all (it kept its first look, and its next sale wrote that over the stash)',
      !!t1.sf && shop.length === kept.length && kept.every((id, i) => shop[i] && shop[i].id === id) && shop.some(i => i.looted), shop.map(i => i.id).join(', '));
    const sell = shop.find(i => i.looted);
    if (t1.sf && sell) {
      const box = await (await t1.sf.frameElement()).boundingBox();
      for (let i = 0; i < 6; i++) { if (await t1.sf.evaluate(() => BohemiaSettlement.state.open === 'smith')) break;
        const w = await t1.sf.evaluate(() => BohemiaSettlement.where('smith')); if (w) await p.mouse.click(box.x + w.x, box.y + w.y + 30); await p.waitForTimeout(500); }
      const before = await t1.sf.evaluate(() => ({ n: BohemiaSettlement.state.stash.length, b: BohemiaPurse.balance(BohemiaSettlement.state.purse, 'electricity') }));
      await t1.sf.locator('#baggrid .slot.full[aria-label="' + sell.name + '"]').first().tap(); await p.waitForTimeout(300);
      const offer = await t1.sf.evaluate(() => (document.getElementById('sbody') || {}).textContent || '');
      await t1.sf.locator('#sbody .act:has-text("Sell it")').first().tap(); await p.waitForTimeout(400);
      const afterS = await t1.sf.evaluate(() => ({ n: BohemiaSettlement.state.stash.length, b: BohemiaPurse.balance(BohemiaSettlement.state.purse, 'electricity') }));
      const stash2 = JSON.parse(await p.evaluate(() => localStorage.getItem('bohemia.bag.v1') || '[]'));
      ok('    the smith buys a looted piece out of the stash (real taps), worn pieces for what is left of them', afterS.n === before.n - 1 && afterS.b > before.b && stash2.length === before.n - 1,
        sell.name + (sell.condMax ? ' at ' + Math.round(100 * sell.cond / sell.condMax) + '%' : '') + ': ' + (afterS.b - before.b) + ' batteries; ' + offer.replace(/\s+/g, ' ').slice(0, 80));
    } else ok('    the smith buys a looted piece out of the stash', false, 'no town or no looted piece');
    if (t1.sf) await leaveTown(t1.sf);
    /* ---- D7 the next fight ---- */
    const o = await p.evaluate(() => JSON.parse(JSON.stringify(nfOpts({ district: 'downtown', world: { night: false, day: 2 } }))));
    const row = (o.company || []).find(m => m.name === man) || (o.company || [])[0];
    ok('D7 the game\'s own door hands the next fight that man holding the looted weapon', !!row && row.gear && row.gear.main === weapon.id, row && (row.name + ' -> ' + (row.gear && row.gear.main)));
    await p.waitForTimeout(1500);
    const f2 = await roadFight(12);
    const holds = f2 ? await f2.evaluate((n) => { const u = FIGHT.S.units.find(x => x.side === 'you' && x.name === n) || FIGHT.S.units.find(x => x.side === 'you' && x.main); return u && { name: u.name, weapon: u.weapon && u.weapon.id }; }, man) : null;
    ok('    *** AND IN THE NEXT ROAD FIGHT HE HOLDS IT ***', !!holds && holds.weapon === weapon.id, holds && (holds.name + ' holds ' + holds.weapon));
    /* ---- E2 a lost fight waits on the same one screen ---- */
    if (f2) {
      await f2.evaluate(() => { const S = FIGHT.S; S.units.filter(u => u.side === 'you').forEach(u => { if (!u.main) u.dead = true; }); S.over = true; S.result = 'lost'; showOver('lost'); });
      let up = false; for (let i = 0; i < 40 && !up; i++) { up = await p.evaluate(() => !!(window.SPOILS && SPOILS.frame)); if (!up) await p.waitForTimeout(100); }
      for (let i = 0; i < 80 && !(SF() && await SF().evaluate(() => window.BohemiaSpoilsScreen && BohemiaSpoilsScreen.state.opened && BohemiaSpoilsScreen.state.won === false).catch(() => false)); i++) await p.waitForTimeout(200);
      await p.waitForTimeout(2500);
      const e2 = await SF().evaluate(() => ({ word: document.getElementById('word').textContent, kind: document.getElementById('word').dataset.kind, who: document.getElementById('word').dataset.who || '', line: ((document.querySelector('#word q') || {}).textContent || ''), loot: getComputedStyle(document.getElementById('loot')).display, ground: BohemiaSpoilsScreen.state.ground.length,
        nothing: document.getElementById('nothing').hidden ? '' : document.getElementById('nothing').textContent })).catch(() => ({}));
      const st2 = await p.evaluate(() => ({ fight: CITYFIGHT, door: !!document.getElementById('spoilsdoor'), home: !!(NF && NF.homeAt) }));
      ok('E2 *** A LOST FIGHT WAITS TOO *** the same one screen at once, LOST (whoever is left says it, else YOU LOST), no loot, and five beats on he is still on it',
        up && e2.kind === 'lost' && (e2.word === 'YOU LOST' || (!!e2.who && e2.who !== 'YOU')) && e2.loot === 'none' && e2.ground === 0 && !!e2.nothing && st2.fight && st2.door && !st2.home, JSON.stringify(e2) + ' ' + JSON.stringify(st2));
      await SFL.locator('#leave').tap();
      let home2 = false; for (let i = 0; i < 40 && !home2; i++) { home2 = await p.evaluate(() => !CITYFIGHT && !document.getElementById('spoilsdoor')); if (!home2) await p.waitForTimeout(200); }
      ok('    LEAVE (a real tap) takes him home from a loss', home2);
    } else ok('E2 a lost fight waits too', false, 'no second fight');
    ok('D8 nothing threw', errs.length === 0 && serrs.length === 0, errs.concat(serrs).slice(0, 3).join(' | '));
  } catch (e) { const m = String(e && e.message); ok('the walk ran to the end [' + m.slice(0, 200) + ((/waiting for (.*)/.exec(m) || [])[1] ? ' ... ' + /waiting for (.*)/.exec(m)[1].slice(0, 160) : '') + ']', false); }
  try { await d.close(); } catch (_e) {}
  done();
})();
