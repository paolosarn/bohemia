/* A FIGHT ON THE MAP IS KEPT (SAVE ONE 12/14/26; VAMILY rule 646 (a)(d)(e), ask row 1180).
   PAOLO 12/14: '...if i refresh or close the app and reopen it it needs to just not save my guy dying and redo the fight'. The other
   half of A FIGHT COUNTS ONLY ON THE MAP: a fight he finished and walked home from is his, and it is committed in ONE step, only once
   the map is on the glass again.
   HIS LATE SAVE (tools/bohemia_save_one_late_fight.js), a road fight through the map's one door, a man of his killed, won, LOOT ALL:
     K1 THE WAY HOME HOLDS THE SAVE: from LEAVE, every 10 ms inside the page: the hand-over's record stands while anything of the fight is on the glass
        (its page, the end screen, the way home, the held board) and goes only once the map is showing
     K2 THE ONE STEP: the record went (the fight committed) with the map on the glass and its save landed, inside 15 s of LEAVE
     K3 KEPT: the game closed and opened again on the same phone: nothing was put back, no fight handed again, the map on the glass
     K4 WHAT THE FIGHT DID STANDS: the man the fight killed is in the company's dead, LOOT ALL's take is in the stash, the wounds stand
     C1 MAKE CAMP on the end screen instead of LEAVE: the record stands until the camp is up, then goes; closed and opened again: the
        fight is not handed again
   PLANTED: P2 with window.__FIGHT_COMMITS_AT_THE_SAVE (the before: the record went the moment the map's first save answered) K1 must
   catch the record gone while the way home is still on the glass, or this gate cannot see the walk back.
   node gates/a_fight_on_the_map_is_kept_gate.js [--profile phone_portrait|phone_landscape|widescreen] [--no-planted] [--no-camp]
   Pictures (SAVE_ONE_SHOTS=1 to take them): records/target/save_one/<profile>_kept_*.jpg */
'use strict';
const path = require('path'), fs = require('fs');
const S = require(path.join(__dirname, '..', 'tools', 'bohemia_save_one_late_fight.js'));
const ai = process.argv.indexOf('--profile'), P = ai > 0 ? process.argv[ai + 1] : 'widescreen';
const PLANT = process.argv.indexOf('--no-planted') < 0, CAMP = process.argv.indexOf('--no-camp') < 0;
const SHOTS = process.env.SAVE_ONE_SHOTS === '1' ? path.join(__dirname, '..', 'records', 'target', 'save_one') : null;   /* opt-in: the record keeps seven webp of them */
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (x !== undefined ? '  [' + x + ']' : '')); return c; };
const shot = async (d, name) => { if (!SHOTS) return; try { await d.page.screenshot({ path: path.join(SHOTS, P + '_kept_' + name + '.jpg'), type: 'jpeg', quality: 72 }); } catch (e) {} };
const deadIn = (book, name) => { try { return JSON.stringify((JSON.parse(book) || {}).dead || []).indexOf(name) >= 0; } catch (e) { return false; } };
/* one fight from the hand-over to the end screen: his men, the one killed, won, LOOT ALL; returns what it saw */
async function fightToSpoils(d, killIdx) {
  if (!await S.handOver(d)) return null;
  const bell = await S.record(d);
  const ff = await S.boardOn(d); if (!ff) return null;
  const f = await S.fightRead(ff), men = f.you.filter(u => !u.main && !u.dead), killed = (men[killIdx] || men[0] || {}).name;
  await S.startLine(ff); await S.killOne(ff, killed); await S.win(ff);
  if (!await S.toSpoils(d)) return null;
  await d.page.waitForTimeout(1200);
  const la = await S.lootAll(d); await d.page.waitForTimeout(1500);
  return { bell, killed, la, bag: await d.page.evaluate(() => localStorage.getItem('bohemia.bag.v1')) };
}
(async () => {
  console.log('--- ' + P + ' ---');
  let d = await S.late(P);
  const errs = [], collect = () => errs.push(...d.errs);
  try {
    const a = await fightToSpoils(d, 0);
    ok('0 his late save: a road fight handed over, ' + (a && a.killed) + ' killed, won, LOOT ALL', !!a && (a.la === 'pressed' || a.la === 'nothing to take'), a ? a.la : 'no fight');
    await S.wait(300);
    await S.homeWatchStart(d);
    const by = await S.leave(d);
    const w = await S.homeWatchRead(d, 20000);
    await shot(d, '1_home');
    ok('K1 THE WAY HOME HOLDS THE SAVE: the record stood while the fight was on the glass and went only with the map showing (' + by + ')',
      w.early === 0 && w.goneAt !== null && w.glassAt !== null && w.goneAt >= w.glassAt, w.rows + ' looks inside the page: the record held ' + w.wayHome + ' looks of the way home, the map on the glass at ' + w.glassAt + ' ms, the record gone at ' + w.goneAt + ' ms' + (w.early ? ', GONE EARLY ' + w.early + ' times' : ''));
    const cm = await d.page.evaluate(() => window.__FIGHT_COMMITTED || null);
    ok('K2 THE ONE STEP: committed with the map on the glass, its save landed, inside 15 s', !!cm && /the map on the glass/.test(cm.why || '') && w.goneAt !== null && w.goneAt < 15000, cm ? cm.why + ', ' + (cm.t - (cm.at || 0) > 0 ? 'its record from the hand-over' : '') : 'NOT COMMITTED');
    await d.page.waitForTimeout(3000);
    const keep = await d.page.evaluate(() => ({ book: localStorage.getItem('bohemia.book.v1'), bag: localStorage.getItem('bohemia.bag.v1'), cond: localStorage.getItem('bohemia.condition.v1') }));
    collect(); d = await S.reopen(d, 'close', P);
    const boot = await S.waitFor(() => d.page.evaluate(() => window.__BOOT_KEYS || null), 20000);
    await d.page.waitForTimeout(15000);
    const back = await d.page.evaluate((K) => ({ restored: window.__FIGHT_START_RESTORED || null, sent: window.__FIGHT_START_SENT || null, won: window.__FIGHT_WON_SENT || null, rec: localStorage.getItem(K), fight: !!window.CITYFIGHT || !!document.getElementById('fightFrame') }), S.KEY);
    const glass = await S.onGlass(d);
    await shot(d, '2_reopened');
    ok('K3 KEPT: closed and opened again, nothing put back, no fight handed again, the map on the glass', !back.restored && !back.sent && !back.won && !back.rec && !back.fight && glass,
      (back.restored ? 'PUT BACK ' : 'nothing put back') + ', ' + (back.sent || back.fight ? 'THE FIGHT AGAIN' : 'no fight') + ', ' + (glass ? 'the map on the glass' : 'NOT THE MAP'));
    const bootBag = boot && boot['bohemia.bag.v1'], bootBook = boot && boot['bohemia.book.v1'];
    ok('K4 WHAT THE FIGHT DID STANDS: ' + (a && a.killed) + ' in the company\'s dead, LOOT ALL\'s take in the stash, the wounds as he left them',
      !!a && deadIn(bootBook, a.killed) && !deadIn(a.bell.keys['bohemia.book.v1'], a.killed) && bootBag === keep.bag && bootBag !== a.bell.keys['bohemia.bag.v1'] && boot['bohemia.condition.v1'] === keep.cond,
      (a && deadIn(bootBook, a.killed) ? a.killed + ' dead (alive at the hand-over)' : 'NOT IN THE DEAD') + '; the stash ' + (bootBag === keep.bag ? 'as he left it' : 'CHANGED') + (a && bootBag !== a.bell.keys['bohemia.bag.v1'] ? ', the loot in it' : ', NOTHING TAKEN') + '; the wounds ' + (boot && boot['bohemia.condition.v1'] === keep.cond ? 'as he left them' : 'CHANGED'));
    collect();
    /* C1: MAKE CAMP instead of LEAVE */
    if (CAMP) {
      const c = await fightToSpoils(d, 1);
      const sp = S.spoilsFrame(d);
      await S.homeWatchStart(d, true);
      const camped = sp ? await sp.evaluate(() => { const b = document.getElementById('camp'); if (!b || b.hidden || b.disabled) return false; b.click(); return true; }).catch(() => false) : false;
      const wc = await S.homeWatchRead(d, 20000);
      await d.page.waitForTimeout(2500); await shot(d, '3_camp');
      collect(); d = await S.reopen(d, 'close', P);
      await d.page.waitForTimeout(15000);
      const cb = await d.page.evaluate((K) => ({ restored: window.__FIGHT_START_RESTORED || null, sent: window.__FIGHT_START_SENT || null, rec: localStorage.getItem(K), fight: !!document.getElementById('fightFrame') }), S.KEY);
      ok('C1 MAKE CAMP: the record stood until the camp was up, then went; opened again, no fight handed again', !!c && camped && wc.early === 0 && wc.goneAt !== null && !cb.restored && !cb.sent && !cb.rec && !cb.fight,
        (camped ? 'MAKE CAMP pressed' : 'NO MAKE CAMP') + '; the record held ' + wc.wayHome + ' looks, the camp up at ' + wc.glassAt + ' ms, gone at ' + wc.goneAt + ' ms' + (wc.early ? ', GONE EARLY' : '') + '; opened again: ' + (cb.restored || cb.sent || cb.fight ? 'THE FIGHT AGAIN' : 'no fight'));
      collect();
    }
    /* PLANTED P2: the before, the record gone the moment the map's first save answered */
    if (PLANT) {
      const p = await fightToSpoils(d, 0);
      await d.page.evaluate(() => { window.__FIGHT_COMMITS_AT_THE_SAVE = true; });
      await S.homeWatchStart(d);
      await S.leave(d);
      const wp = await S.homeWatchRead(d, 20000);
      await d.page.evaluate(() => { window.__FIGHT_COMMITS_AT_THE_SAVE = false; });
      ok('P2 PLANTED: with the before (the record gone at the map\'s first save) K1 catches the record gone while the way home is on the glass: this gate sees the walk back',
        !!p && wp.early > 0, wp.early ? 'gone ' + wp.early + ' looks before the map was on the glass (at ' + wp.goneAt + ' ms, the map at ' + wp.glassAt + ' ms)' : 'NOT CAUGHT: gone at ' + wp.goneAt + ' ms, the map at ' + wp.glassAt + ' ms');
      collect();
    }
    const known = errs.filter(e => /Failed to execute 'drawImage'/.test(e)), mine = errs.filter(e => known.indexOf(e) < 0);
    ok('C0 nothing threw', mine.length === 0, mine.length ? mine.slice(0, 2).join(' | ') : 'no errors' + (known.length ? ' (the fight\'s known drawImage red x' + known.length + ', COMBAT)' : ''));
  } catch (e) { ok('the gate ran [' + String(e && e.stack || e).slice(0, 300) + ']', false); }
  try { await d.close(); } catch (e) {}
  console.log('A FIGHT ON THE MAP IS KEPT (' + P + '): ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
