#!/usr/bin/env node
/* THE HEALER IS MET (BESTIARY 5, 11/30/26, VAMILY rule 499(i)).
   Paolo 11/30: 'Battle Brothers has unholds, that regenerate a lot of health every turn, enough to notice, especially for a
   one-man lone wolf playstyle until I find good bros. We don't even have any enemies like that, bro.' RULED: a beast on paper
   he never meets does not exist; BESTIARY makes every Battle Brothers beast's special real, seen and met in play, the healer first.

   MEASURED BEFORE (tools/bohemia_bestiary_five_the_healer_met.js --before): the bear and the sloth healed 15% a turn in the rules
   and nothing on the glass said so (the fallback 'uses' line in the kept feed); 0.6 to 1.6 road parties in 100 were one, so by his
   12th road fight 10 to 11 in 100 runs had met one.

   Legs, the rules headless (tools/bohemia_fight_headless.js), the page in a phone-sized browser:
   H1 THE DATA: bohemia_enemies.json road.until_met names the bear and the sloth (mult over 1, from his third fight), act one
      carries them at 0.2 or more each, every word draft
   H2 UNTIL HE MEETS ONE: of the road parties of act one TOLD BEASTS (rule 554, BESTIARY ELEVEN 12/6: a road told people never deals
      one, and the 'brigands' road this leg read before was the lie that rule ended) over every district of the valley, by day and by
      night, at least 20 in 100 are a healer while he has met none (twice the met share); with both met, between 5 and 15 in 100; a
      roll that keeps no list rolls as with both met and the mountain lion (Battle Brothers' serpent: it waits unseen, springs and
      holds) at least 10 in 100 until met, under 10 after
   H3 THE FIRST TWO FIGHTS ARE NOT PUSHED: fight 0 is brigands (the lesson fight), fight 1 rolls the act's weight only (from_met)
   H4 THE HEAL IN THE RULES: a hurt bear's turn begins and it is 15% of its health back (Battle Brothers' Regeneration), the event says how much
   H5 THE ROLL KNOWS WHAT HE MET: the map's roll (bohemia_job_danger.js) hands the list to the fight's rules; NEW GAME forgets it
      (the alpha's and the demo's forget lists)
   B1 THE PAGE KEEPS WHAT HE MET: a fight begun against a bear writes 'bears' to bohemia.fight.met_kinds.v1
   B2 THE HEAL ON THE GLASS: the hurt bear's turn on the real page fills its face's health row green (RE-AIMED 12/12 by FIGHT SCREEN 14,
      rule 605(i): the green +N over it is off the board; N the rules' own heal, kept in the heal log), its bar is held
      and fills (healShown between what it had and what it has), the whisper is heard, the line is in the kept feed; the frame is kept
   B3 THE THROW ON THE GLASS: the unhold's Fling Back plays its own picture (THROWN, the body landing), never the 'uses' line
   B4 nothing threw
   P1 PLANTED: until_met at x1 reads under H2's 10 in 100 (the leg can go red)
   About 60 s. Run: node gates/the_healer_is_met_gate.js */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.resolve(__dirname, '..'), PORT = 8893;
const { engine } = require(path.join(ROOT, 'tools/bohemia_fight_headless.js'));
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + x + ']' : '')); };
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const N = JSON.parse(read('records/target/bb/bohemia_enemies.json'));
const HEAL = ['bears', 'sloths'];   /* the factions a share counts (the lion's leg swaps it) */

const ctx = engine(), F = ctx.FIGHT, DB = ctx.DB, ds = DB.boardKinds.districts;
function share(metKinds, met, road, told) {
  if (road) DB.newEnemies = road;
  let n = 0, h = 0;
  for (const night of [false, true]) for (const d of ds) for (let k = 0; k < 2; k++) {
    ctx.setSeed(1000 + n * 7919); n++;
    const o = { auto: true, party: { count: 4, faction: 'brigands', days: 3, difficulty: 1, act: 1, told: told === undefined ? 'beasts' : told }, met: met, roadDistrict: d.district, night: night, act: 1 };   /* rule 554 (BESTIARY ELEVEN 12/6): the healer is met on a road told beasts; a 'brigands' road that dealt a bear was the lie */
    if (metKinds) o.metKinds = metKinds;
    F.setup(o);
    if (HEAL.indexOf(F.S.roadFaction) >= 0) h++;
  }
  return +(100 * h / n).toFixed(1);
}
/* H1 */
{ const U = N.road.until_met, a1 = N.road.by_act[0];
  ok('H1 THE DATA: road.until_met names the bear and the sloth (x' + (U && U.value.mult.bears) + ', x' + (U && U.value.mult.sloths) + ', from fight ' + (U && U.value.from_met) + '), act one carries them, draft',
    !!U && U.value.mult.bears > 1 && U.value.mult.sloths > 1 && U.value.from_met >= 2 && a1.bears >= 0.2 && a1.sloths >= 0.2 && U.draft === true && U.tuned === false, 'act one bears ' + a1.bears + ', sloths ' + a1.sloths); }
/* H2, H3 */
const lionShare = (mk) => { const was = HEAL.slice(); HEAL.length = 0; HEAL.push('lions'); const v = share(mk, 3); HEAL.length = 0; HEAL.push.apply(HEAL, was); return v; };
const lionsUnmet = lionShare([]), lionsMet = lionShare(['bears', 'sloths', 'lions']);
const unmet = share([], 3), both = share(['bears', 'sloths', 'lions'], 3), none = share(null, 3), f0 = share([], 0), f1 = share([], 1), f1met = share(['bears', 'sloths'], 1), men = share([], 3, null, 'people'), said = share([], 3, null, null);
ok('H2 UNTIL HE MEETS ONE: ' + unmet + ' in 100 beast roads are a healer while he has met none (20 or more, twice the met share)', unmet >= 20 && unmet >= 2 * both);
ok('H2   A ROAD TOLD PEOPLE NEVER DEALS ONE (rule 554): told people ' + men + ' in 100, told nothing (a crew of brigands) ' + said, men === 0 && said === 0);
ok('H2   with every one met it goes back to the act\'s weight among the beasts: ' + both + ' in 100 (5 to 15); a roll with no list: ' + none, both >= 5 && both <= 15 && none === both);
ok('H2   THE SERPENT\'S GRAB too: the mountain lion ' + lionsUnmet + ' in 100 beast roads until he has fought one (10 or more), then ' + lionsMet + ' (under 10)', lionsUnmet >= 10 && lionsMet < 10 && lionsUnmet > lionsMet && N.road.until_met.value.mult.lions > 1);
ok('H3 THE FIRST TWO FIGHTS ARE NOT PUSHED: fight 0 deals no road faction (' + f0 + ' in 100), fight 1 the act\'s weight only (' + f1 + ' = ' + f1met + ')', f0 === 0 && f1 === f1met);
/* H4 */
{ ctx.setSeed(5); F.setup({ kind: 'ruin', deploy: false, formation: null, flat: true, party: { count: 2, faction: 'bears', days: 3, difficulty: 1 } });
  const S = F.S, b = S.units.filter(u => u.side === 'them' && u.kind === 'short_faced_bear')[0];
  let g = null, want = null;
  if (b) { b.hp = Math.round(b.hpMax * 0.4); want = Math.round(b.hpMax * N.numbers.regenerate.value.share); const h0 = b.hp; S.events = []; b.begun = false; b.backRound = -1;
    const m = S.units.filter(u => u.side === 'you')[0]; S.order = [m.id, b.id]; S.idx = 0; m.begun = true; try { F.endTurn(m); } catch (e) {} const ev = S.events.filter(e => e.t === 'skill' && e.skill === 'regenerates' && e.id === b.id)[0]; g = ev ? { hp: ev.hp, gained: b.hp - h0 } : null; }
  ok('H4 THE HEAL IN THE RULES: a hurt bear\'s turn begins with ' + (g ? '+' + g.hp : 'nothing') + ' (15% of ' + (b && b.hpMax) + ' = ' + want + ')', !!g && g.hp === want && g.gained === want); }
/* H5 */
{ const jd = read('slices/bohemia_job_danger.js'), al = read('slices/BOHEMIA_ALPHA_0_9.html'), de = read('slices/BOHEMIA_DEMO.html');
  ok('H5 THE ROLL KNOWS WHAT HE MET: the map\'s roll hands bohemia.fight.met_kinds.v1 to the rules; NEW GAME forgets it (alpha and demo)',
    /metKinds: metKindsNow\(\)/.test(jd) && /bohemia\.fight\.met_kinds\.v1/.test(jd) && /'bohemia\.origin\.home\.v1', 'bohemia\.fight\.met_kinds\.v1'[,\]]/.test(al) && /'bohemia\.origin\.home\.v1', 'bohemia\.fight\.met_kinds\.v1'[,\]]/.test(de)); }   /* BESTIARY 7 12/4: the forget list grew past it (the town clock), the key is still in it */
/* P1 */
{ const planted = JSON.parse(JSON.stringify(N)); planted.road.until_met.value.mult = { bears: 1, sloths: 1 };
  const p = share([], 3, planted); DB.newEnemies = N;
  ok('P1 PLANTED: until_met at x1 reads ' + p + ' in 100, under H2\'s 20 (the leg can go red)', p < 20); }

const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.woff2': 'font/woff2' };
const srv = http.createServer((rq, rs) => {
  const f = path.join(ROOT, decodeURIComponent(rq.url.split('?')[0]).replace(/^\/+/, ''));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
  rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(rs);
});
(async () => {
  await new Promise(r => srv.listen(PORT, '127.0.0.1', r));
  let chromium; try { chromium = require('playwright').chromium; } catch (e) { chromium = require('/opt/node22/lib/node_modules/playwright').chromium; }
  const br = await chromium.launch();
  const errs = [];
  const open = async (opts) => {
    const c = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    const p = await c.newPage(); p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(o => { try { localStorage.clear(); } catch (e) {} window.FIGHT_OPTS = o; }, opts);
    await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_FIGHT.html');
    await p.waitForFunction(() => typeof FIGHT !== 'undefined' && FIGHT.S && FIGHT.S.units && FIGHT.S.units.length && UI.board && UI.t0, null, { timeout: 90000 });
    return { c, p };
  };
  /* B1, B2: a fight against the bear, on AUTO at the song's pace, the bear kept hurt until its turn heals it in sight */
  { const { c, p } = await open({ seed: 7, speed: 1, auto: true, teach: false, party: { count: 2, faction: 'bears', days: 3, difficulty: 1 } });
    const kept = await p.evaluate(() => { try { return JSON.parse(localStorage.getItem('bohemia.fight.met_kinds.v1') || '[]'); } catch (e) { return null; } });
    ok('B1 THE PAGE KEEPS WHAT HE MET: a fight begun against a bear writes ' + JSON.stringify(kept), Array.isArray(kept) && kept.indexOf('bears') >= 0);
    let got = null;
    const t0 = Date.now();
    while (Date.now() - t0 < 60000 && !got) {
      got = await p.evaluate(() => {
        const b = FIGHT.S.units.filter(u => u.side === 'them' && u.kind === 'short_faced_bear' && FIGHT.onField(u))[0]; if (!b) return { gone: true };
        if (b.hp >= b.hpMax && !(UI.heals && UI.heals[b.id])) b.hp = Math.round(b.hpMax * 0.45);   /* hurt, so its next turn heals */
        /* RE-AIMED 12/12 by FIGHT SCREEN 14 (VAMILY rule 605(i), Paolo 12/12: 'Remove all the numbers... no one gives a fuck about the
           numbers'): the heal is SEEN on the bear's face, its health row filling green on the beat; the green +N over it is off the board */
        const L = (UI.healLog || []).filter(h => h.id === b.id && h.seen), hs = healShown(b, performance.now());
        if (!L.length || !hs || !(hs.hp > hs.from)) return null;
        const box = document.getElementById('heals'), shown = box && getComputedStyle(box).display !== 'none' ? box.children.length : 0, f = b._faceBox;
        return { hp: L[L.length - 1].hp, shown: hs, bhp: b.hp, owed: b._healOwed || 0, heard: (UI.heard || []).indexOf('ghost_whisper') >= 0, tags: shown,
          face: !!f && performance.now() - f.at < 200 && !!f.health, feed: (UI.feedLines || []).some(f => /heals: \+\d+ health/.test(f.text)) };
      });
      if (got && got.gone) break;
      if (!got) await p.waitForTimeout(60);
    }
    if (got && !got.gone) { const dir = path.join(ROOT, 'records/target/bestiary_proof'); fs.mkdirSync(dir, { recursive: true });
      await p.screenshot({ path: path.join(dir, 'BESTIARY5_THE_HEALER_ON_THE_GLASS_11_30.png') }); }
    const g = got && !got.gone ? got : null;
    ok('B2 THE HEAL ON THE GLASS: the bear\'s face fills its health row green with its heal (+' + (g ? g.hp + ', ' + g.tags + ' words over the board' : '? never seen in 60 s') + '; RE-AIMED 12/12, rule 605(i): no +N over it)',
      !!g && g.hp > 0 && g.face && g.tags === 0);
    ok('B2   its bar fills on the beat: shown ' + (g && g.shown ? Math.round(g.shown.from) + ' -> ' + Math.round(g.shown.hp) : 'none') + ' of ' + (g ? g.bhp : '?') + '; the whisper heard; the line kept',
      !!g && !!g.shown && g.shown.from < g.shown.hp + 0.01 && g.shown.hp <= g.bhp + 0.01 && g.shown.from <= g.bhp - g.hp + 1 && g.heard && g.feed);
    await c.close(); }
  /* B3: the throw plays its own picture */
  { const { c, p } = await open({ seed: 7, speed: 1, teach: false, deploy: false, party: { count: 2, faction: 'bears', days: 3, difficulty: 1 } });
    const r = await p.evaluate(() => {
      const S = FIGHT.S, b = S.units.filter(u => u.side === 'them' && u.kind === 'short_faced_bear')[0], m = S.units.filter(u => u.side === 'you' && FIGHT.onField(u))[0];
      if (!b || !m) return null;
      const n = UI.pops.length, h0 = (UI.heard || []).length, f0 = (UI.feedLines || []).length;
      startAnim({ k: 'note', e: { t: 'skill', id: b.id, skill: 'flings', to: m.id }, dur: 0, at: performance.now() });
      const pop = UI.pops[UI.pops.length - 1], line = (UI.feedLines || []).slice(f0).map(f => f.text).join(' | ');
      return { popped: UI.pops.length > n && pop.big && pop.x === m.x && pop.y === m.y, heard: (UI.heard || []).slice(h0), line: line };
    });
    await p.waitForTimeout(400);
    const heard = r ? r.heard.concat(await p.evaluate(() => (UI.heard || []).slice(-4))) : [];
    ok('B3 THE THROW ON THE GLASS: its own big ring on the thrown man, the swing and the body landing, ' + (r ? JSON.stringify(r.line) : 'no bear'),
      !!r && r.popped && /throws .* over its back/.test(r.line) && !/ uses /.test(r.line) && heard.indexOf('swing_air') >= 0 && heard.indexOf('body_land') >= 0);
    await c.close(); }
  ok('B4 nothing threw', errs.length === 0, errs.slice(0, 2).join(' | '));
  await br.close(); srv.close();
  console.log('\nTHE HEALER IS MET: ' + pass + ' ok, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); try { srv.close(); } catch (e2) {} process.exit(1); });
