/* A FIGHT COUNTS ONLY ON THE MAP (SAVE ONE 12/14/26; VAMILY rule 646 (a)(b)(c)(e), ask row 1180).
   PAOLO 12/14: 'bro you gotta make sure that if i refresh the page or leave the game and come back before a fight is over like even at
   the success screen that it will redo the fight man wtf. one of my guys died during the fight i think i pressed loot all before i went
   back to the map screen if i refresh or close the app and reopen it it needs to just not save my guy dying and redo the fight do you
   undferstand'.
   HIS LATE SAVE (day 52, ten killers, 44,000 batteries; tools/bohemia_save_one_late_fight.js), one road fight handed over through the
   map's one door, and the game killed or closed and opened again on the same phone at EVERY screen of the fight. After each, read off
   the storage itself at the boot's first moment (the instant the fight's start record has run, before any other script of the game):
     B  NOTHING OF THE FIGHT SURVIVED: every game key exactly as it stood at the hand-over (none changed, none made, none gone)
     M  THE MAP FIRST: the game opened on the map (his map on the glass) before the fight was handed again
     F  THE SAME FIGHT AGAIN: round one, his line to set, the same band, his men as they walked in (the same hit points), the man the
        fight killed standing
     S  THE SAME SAVE: the hand-over's record is the one it was (never a newer save taken inside the fight)
   The screens: L the loading screen (the tab killed), N the line before turn one (closed), R mid-fight on AUTO (closed), X a man of his
   dead (killed), W the success screen (closed), A after LOOT ALL, HIS CASE (closed), H the walk back, right after LEAVE (closed).
   PLANTED: with window.__FIGHT_WON_KEPT_AT_THE_WIN (the before: COMBAT FIFTEEN's 12/13 record turned into the win) the same
   after-LOOT-ALL close must turn A red (the dead man kept, no fight again), or this gate cannot see his bug.
   node gates/a_fight_counts_only_on_the_map_gate.js [--profile phone_portrait|phone_landscape|widescreen] [--no-planted] [--only walk]
   Pictures (SAVE_ONE_SHOTS=1 to take them): records/target/save_one/<profile>_*.jpg; the record's seven are webp copies */
'use strict';
const path = require('path'), fs = require('fs');
const S = require(path.join(__dirname, '..', 'tools', 'bohemia_save_one_late_fight.js'));
const ai = process.argv.indexOf('--profile'), P = ai > 0 ? process.argv[ai + 1] : 'phone_portrait';
const PLANT = process.argv.indexOf('--no-planted') < 0;
const WALK_ONLY = process.argv.indexOf('--only') > 0 && process.argv[process.argv.indexOf('--only') + 1] === 'walk';   /* the walk back and the planted red only */
const SHOTS = process.env.SAVE_ONE_SHOTS === '1' ? path.join(__dirname, '..', 'records', 'target', 'save_one') : null;   /* opt-in: the record keeps seven webp of them */
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (x !== undefined ? '  [' + x + ']' : '')); return c; };
const shot = async (d, name) => { if (!SHOTS) return; try { await d.page.screenshot({ path: path.join(SHOTS, P + '_' + name + '.jpg'), type: 'jpeg', quality: 72 }); } catch (e) {} };
(async () => {
  console.log('--- ' + P + ' ---');
  let d = await S.late(P), REF = null, KILLED = null, BELL = null, HIS = null;
  const errs = [];
  const collect = () => { errs.push(...d.errs); };
  /* after a reopen: the four checks, read off the boot's own copy and the fight handed again */
  async function checkBack(tag, what) {
    const boot = await S.waitFor(() => d.page.evaluate(() => window.__BOOT_KEYS || null), 20000);
    const R = await S.record(d);
    const diffs = S.againstTheBell(boot, R && R.keys, HIS);
    ok(tag + 'B ' + what + ': NOTHING OF THE FIGHT SURVIVED, every game key as it was at the hand-over', !!R && !R.won && diffs.length === 0,
      R ? (diffs.length ? diffs.length + ' off: ' + diffs.slice(0, 6).join(', ') : (R.n + ' keys as at the hand-over')) : 'NO RECORD: the fight was counted');
    const ff = await S.boardOn(d);
    const t = await d.page.evaluate(() => ({ map: window.__MAP_FIRST_AT || null, sent: window.__FIGHT_START_SENT ? window.__FIGHT_START_SENT.at : null, why: window.__FIGHT_START_SENT ? window.__FIGHT_START_SENT.why : null }));
    ok(tag + 'M ' + what + ': THE MAP FIRST, then the fight handed again', !!t.map && !!t.sent && t.map < t.sent,
      t.map && t.sent ? 'the map on the glass ' + ((t.sent - t.map) / 1000).toFixed(1) + ' s before the fight' : JSON.stringify(t));
    const f = ff ? await S.fightRead(ff) : null;
    if (f && !REF) REF = f;
    const same = !!f && !!REF && f.round === 1 && f.deploy && f.them === REF.them && JSON.stringify(f.you.map(u => u.name + ':' + u.hp + (u.dead ? 'X' : ''))) === JSON.stringify(REF.you.map(u => u.name + ':' + u.hp + (u.dead ? 'X' : '')));
    const killedUp = !KILLED || (!!f && f.you.some(u => u.name === KILLED && !u.dead && u.hp > 0));
    ok(tag + 'F ' + what + ': THE SAME FIGHT AGAIN (round one, his line, the same band, his men as they walked in' + (KILLED ? ', ' + KILLED + ' standing' : '') + ')',
      same && killedUp && t.why === (BELL && BELL.why), f ? 'round ' + f.round + (f.deploy ? ', the line' : ', NO LINE') + '; ' + f.them.split(',').length + ' of theirs' + (f.them === (REF && REF.them) ? ' (the same)' : ' (OTHERS)') + '; ' + f.you.map(u => u.name.split(' ').pop() + ':' + u.hp + (u.dead ? 'X' : '')).join(' ') : 'NO FIGHT HANDED AGAIN');
    const R2 = await S.record(d);
    ok(tag + 'S ' + what + ': THE SAME SAVE, the hand-over\'s', !!R2 && !!BELL && R2.at === BELL.at && R2.why === BELL.why, R2 ? 'record of ' + new Date(R2.at).toISOString().slice(11, 19) + ', put back ' + R2.restored + ' times' : 'none');
    collect();
    return { ff, f };
  }
  try {
    HIS = await d.page.evaluate(() => BohemiaFightStart.HIS.source);
    await d.page.evaluate(() => { window.__MAP_FIRST_AT = window.__MAP_FIRST_AT || Date.now(); });
    await shot(d, '0_map_before');
    ok('0 the hand-over through the map\'s one door', !!await S.handOver(d));
    BELL = await S.record(d);
    ok('0 THE HAND-OVER\'S SAVE: one record of the game\'s keys at the hand-over', !!BELL && BELL.n > 10 && !BELL.won, BELL ? BELL.n + ' keys, ' + BELL.why : 'none');
    let r = null;
    if (WALK_ONLY) { r = { ff: await S.boardOn(d) }; REF = r.ff ? await S.fightRead(r.ff) : null; KILLED = (REF && (REF.you.find(u => !u.main) || {}).name) || null; }
    else {
    /* L: the loading screen */
    const up = await S.waitFor(() => d.page.evaluate(() => window.BohemiaFightLoad && BohemiaFightLoad.state() !== 'off' ? BohemiaFightLoad.state() : null), 15000, 50);
    await shot(d, '1_loading');
    collect(); d = await S.reopen(d, 'crash', P);
    r = await checkBack('L', 'the tab killed on the loading screen (' + (up || 'no reel') + ')');
    await shot(d, '1b_back_on_the_line');
    /* N: the line, before turn one */
    collect(); d = await S.reopen(d, 'close', P);
    r = await checkBack('N', 'closed on the line before turn one');
    /* R: mid-fight, AUTO running */
    if (r.ff) { await S.startLine(r.ff); await S.autoOn(r.ff); await S.waitFor(() => r.ff.evaluate(() => FIGHT.S.round >= 2 || !!FIGHT.S.over), 40000, 300); }
    const mid = r.ff ? await S.fightRead(r.ff) : null;
    await shot(d, '2_mid_fight');
    collect(); d = await S.reopen(d, 'close', P);
    r = await checkBack('R', 'closed mid-fight on AUTO (round ' + (mid ? mid.round : '?') + ')');
    /* X: a man of his dead */
    KILLED = (REF && (REF.you.find(u => !u.main) || {}).name) || null;
    if (r.ff) { await S.startLine(r.ff); await S.killOne(r.ff, KILLED); }
    await shot(d, '3_a_man_dead');
    collect(); d = await S.reopen(d, 'crash', P);
    r = await checkBack('X', 'the tab killed with ' + KILLED + ' dead');
    /* W: the success screen */
    if (r.ff) { await S.startLine(r.ff); await S.killOne(r.ff, KILLED); await S.win(r.ff); }
    ok('W0 won with ' + KILLED + ' dead: the success screen up', !!await S.toSpoils(d));
    await d.page.waitForTimeout(1500); await shot(d, '4_success_screen');
    collect(); d = await S.reopen(d, 'close', P);
    r = await checkBack('W', 'closed on the success screen');
    /* A: after LOOT ALL, his case */
    if (r.ff) { await S.startLine(r.ff); await S.killOne(r.ff, KILLED); await S.win(r.ff); }
    await S.toSpoils(d); await d.page.waitForTimeout(1200);
    const la = await S.lootAll(d); await d.page.waitForTimeout(1500);
    ok('A0 won with ' + KILLED + ' dead, LOOT ALL pressed', la === 'pressed' || la === 'nothing to take', la);
    await shot(d, '5_after_loot_all');
    collect(); d = await S.reopen(d, 'close', P);
    r = await checkBack('A', '*** HIS CASE: closed after LOOT ALL ***');
    await shot(d, '5b_the_fight_again');
    }
    /* H: the walk back, right after LEAVE */
    if (r.ff) { await S.startLine(r.ff); await S.killOne(r.ff, KILLED); await S.win(r.ff); }
    await S.toSpoils(d); await d.page.waitForTimeout(1200); await S.lootAll(d); await d.page.waitForTimeout(1200);
    await shot(d, '6_before_leave');
    /* the close lands inside the walk back: nothing between LEAVE and the close but one look (measured on the phone: the map is back about
       2.5 s after LEAVE, and a picture taken here took longer than that, so the close fell after the map was back and the fight had
       rightly counted) */
    const by = await S.leave(d);
    const hw = await d.page.evaluate((K) => ({ rec: !!localStorage.getItem(K), glass: !!(window.BohemiaFightStart && BohemiaFightStart.onGlass && BohemiaFightStart.onGlass()) }), S.KEY).catch(() => ({ rec: null, glass: null }));
    collect(); d = await S.reopen(d, 'close', P);
    ok('H0 the close fell inside the walk back (the record standing, the map not yet on the glass)', hw.rec && !hw.glass, JSON.stringify(hw));
    r = await checkBack('H', 'closed on the walk back, the moment after ' + by);
    /* PLANTED: the before (the record turned into the win at the win): the same after-LOOT-ALL close must go red */
    if (PLANT && r.ff) {
      await S.startLine(r.ff); await S.killOne(r.ff, KILLED);
      await d.page.evaluate(() => { window.__FIGHT_WON_KEPT_AT_THE_WIN = true; });
      await S.win(r.ff); await S.toSpoils(d); await d.page.waitForTimeout(1200); await S.lootAll(d); await d.page.waitForTimeout(1500);
      collect(); d = await S.reopen(d, 'close', P);
      const boot = await S.waitFor(() => d.page.evaluate(() => window.__BOOT_KEYS || null), 20000);
      await d.page.waitForTimeout(12000);
      const R = await S.record(d), ff = await S.fightFrame(d), bk = boot && boot['bohemia.book.v1'];
      const kept = !!bk && new RegExp(KILLED.replace(/[^A-Z ]/g, '')).test(JSON.stringify((JSON.parse(bk) || {}).dead || []));
      ok('P1 PLANTED: with the 12/13 before (the record turned into the win) the after-LOOT-ALL close keeps ' + KILLED + ' dead and hands no fight: this gate sees his bug',
        kept && !ff, (kept ? KILLED + ' kept dead' : KILLED + ' not in the dead list') + ', ' + (ff ? 'the fight again' : 'no fight') + ', record ' + (R ? 'still there' : 'gone'));
      collect();
    }
    const known = errs.filter(e => /Failed to execute 'drawImage'/.test(e)), mine = errs.filter(e => known.indexOf(e) < 0);
    ok('C0 nothing threw', mine.length === 0, mine.length ? mine.slice(0, 2).join(' | ') : 'no errors' + (known.length ? ' (the fight\'s known drawImage red x' + known.length + ', COMBAT)' : ''));
  } catch (e) { ok('the gate ran [' + String(e && e.stack || e).slice(0, 300) + ']', false); }
  try { await d.close(); } catch (e) {}
  console.log('A FIGHT COUNTS ONLY ON THE MAP (' + P + '): ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
