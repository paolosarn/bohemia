#!/usr/bin/env node
/* THE ALPHA OPENS ON VOTE (RUN EIGHT 12/7, VAMILY rule 579, ask row 1005).
   PAOLO 12/7: 'I'm trying to open the alpha so I can do some of the voting shit, and it keeps opening up the game. Why is it
   loading the game? If I want to play the game, I'll play the fucking demo, bro. Why is the game in the alpha?'
   MEASURED BEFORE (main 1afbfcc0): on every open, a phone 390 x 844 and a laptop 1366 x 768, fresh and with a save, the alpha built
   the game's city frame within 0.7 to 1.6 s, pulled 14 of the game's files, and held the game's own door on the glass for 15 s and
   more (fresh: the picks and BEGIN; a save: the title's CONTINUE / NEW GAME); VOTE came only after BEGIN.
   NOW (engine/bohemia_workshop.js, the one owner of the alpha's landing, loaded first in its <body>): it opens on VOTE at once and
   boots no game until RUN is tapped. This gate opens the real alpha four ways (phone and laptop, fresh and over a save), through the
   one driver (tools/bohemia_drive_the_demo.js, bare: the page as it opens, no door pressed), like he does:
     V1  VOTE FIRST: from the first look (0.5, 1.5, 4 and 10 s after the page starts, read inside the page on its own clock) the VOTE
         tab is lit, its panel is up and its frame is the one queue (BOHEMIA_VOTE_TAB.html)
     V2  NO GAME BEHIND IT: no game frame (the city, the fight), not one of the game's files on the wire, the game's load never started
     V3  NO TITLE, NO DOOR: no title built, the door (#front: its picks, BEGIN, the loading log) not drawn, no NEW GAME, CONTINUE or
         BEGIN on the glass, and the game's gear (save, quit) not over the bench
     V4  THE VOTE PAGE IS REALLY THERE: its cards are drawn inside the frame
     V5  THE PICTURE (rule 565(d), nothing claimed that is not seen): a real screenshot of the glass at 4 s is the VOTE page's light
         paper, not the door's dark (its light share read off the picture's own pixels); kept with --pictures <dir>
     V6  RUN, TAPPED BY A FINGER: the game is asked, its door comes (fresh: the picks and BEGIN; a save: the title with CONTINUE), the
         city frame is built
     V7  THROUGH THE DOOR (BEGIN fresh, CONTINUE over a save) he stays where he asked to be: RUN, the city, play begun
     V8  no page error
   D   THE DEMO IS UNTOUCHED: the demo (phone, fresh) still opens on its own title over its door, with no vote tab and no workshop
   P   PLANT: the owner switched off (BOH_WORKSHOP.on false: the old boot) is served in its place; V1, V2 and V3 go red
   node gates/the_alpha_opens_on_vote_gate.js [--pictures <dir>] [--quick]   (--quick: the phone, fresh and save, and the plant) */
'use strict';
const fs = require('fs'), os = require('os'), path = require('path');
const ROOT = path.join(__dirname, '..');
const { open } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { openTheGame } = require(path.join(ROOT, 'tools/bohemia_open_the_game.js'));
const { throughTheTitle, continueThroughTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
const args = process.argv.slice(2), QUICK = args.includes('--quick');
const PICS = args.includes('--pictures') ? path.resolve(args[args.indexOf('--pictures') + 1]) : fs.mkdtempSync(path.join(os.tmpdir(), 'alpha-on-vote-'));
fs.mkdirSync(PICS, { recursive: true });
let pass = 0, fail = 0;
const ok = (n, g, why) => { console.log((g ? '  ok   ' : '  FAIL ') + n + (why !== undefined ? '  [' + why + ']' : '')); g ? pass++ : fail++; };
const GAME_FILES = /BOHEMIA_CITY_WORLD|BOHEMIA_CITY_TILES|BOHEMIA_CITY_PROPS|BOHEMIA_FIGHT\.html|BOHEMIA_RUN_CURRENT/;
const SAVE = JSON.parse(fs.readFileSync(path.join(ROOT, 'gates/fixtures/old_save_11_3zd.json'), 'utf8')).storage;   /* a phone's whole storage after a real game, day 5 */

/* what is on the glass, read the way the eye reads it: a thing counts only if it is drawn (a box, not display none, not hidden).
   A plain function: its source runs inside the page, from the driver's arm (the first looks) and from evaluate (the later ones). */
function lookInPage() {
  const drawn = el => { if (!el || !el.isConnected) return false; for (let e = el; e && e.nodeType === 1; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return false; }
    const r = el.getBoundingClientRect(); return r.width > 2 && r.height > 2 && r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth; };
  const on = document.querySelector('#tabs .tab.on'), pn = document.querySelector('#stage .panel.on'), vf = document.getElementById('voteFrame');
  const fr = document.getElementById('front'), tl = document.getElementById('title');
  const words = []; if (document.body) { const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = tw.nextNode());) { const t = n.nodeValue.trim().toUpperCase(); if (!/^(NEW GAME|CONTINUE|BEGIN|START OVER\?)/.test(t)) continue; if (drawn(n.parentElement)) words.push(t.slice(0, 20)); } }
  const frames = [...document.querySelectorAll('iframe')].map(f => f.id + '=' + (f.getAttribute('src') || (f.srcdoc ? 'srcdoc' : ''))).filter(s => !/=$/.test(s));
  let cards = 0; try { cards = vf && vf.contentDocument ? vf.contentDocument.querySelectorAll('.row[data-id]').length : 0; } catch (_e) {}
  return { tab: on ? on.dataset.p : null, panel: pn ? pn.id : null, voteSrc: vf ? (vf.getAttribute('src') || '') : null, cards,
    front: drawn(fr), tap: drawn(document.getElementById('fronttap')), frontKids: fr ? [...fr.querySelectorAll('*')].filter(drawn).length : 0,
    title: !!tl, titleUp: !!(tl && drawn(tl)), words, newco: drawn(document.getElementById('newco')),
    gear: drawn(document.getElementById('gearbtn')), city: !!document.getElementById('cityFrame'), combat: !!document.getElementById('combatFrame'),
    gameFrames: frames.filter(s => /CITY_WORLD|FIGHT|RUN_CURRENT|^cityFrame|^combatFrame|^runFrame/.test(s)), loadStarted: !!window.__LOAD_STARTED,
    began: !!window.__PLAY_BEGAN, W: window.BOH_WORKSHOP ? { on: BOH_WORKSHOP.on, game: BOH_WORKSHOP.game, why: BOH_WORKSHOP.why } : null };
}
const look = p => p.evaluate('(' + lookInPage.toString() + ')()').catch(e => ({ err: String(e).slice(0, 120) }));
/* the driver's arm (every document, before its scripts): the top page plants the save once (a returning phone) and looks at the glass
   on its own clock, 0.5, 1.5, 4 and 10 s after it started, so the first look is taken while the page is still arriving */
const ARM = save => '(function(){ if (window !== window.top) return; var S = ' + JSON.stringify(save) + ';'
  + ' try { if (S && !sessionStorage.getItem("run8.planted")) { localStorage.clear(); for (var k in S) localStorage.setItem(k, S[k]); sessionStorage.setItem("run8.planted", "1"); } } catch (e) {}'
  + ' var look = ' + lookInPage.toString() + '; window.__RUN8_SEEN = [];'
  + ' [500, 1500, 4000, 10000].forEach(function(at){ setTimeout(function(){ var s; try { s = look(); } catch (e) { s = { err: String(e) }; } window.__RUN8_SEEN.push([at, s]); }, Math.max(0, at - performance.now())); });'
  + '})();';

/* the light share of a real picture, read off its own pixels in a blank page (no PNG library needed) */
async function lightShare(browser, file) {
  const pg = await browser.newPage();
  const data = 'data:image/png;base64,' + fs.readFileSync(file).toString('base64');
  const v = await pg.evaluate(src => new Promise(res => { const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
    const x = c.getContext('2d'); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, c.width, c.height).data; let light = 0, n = 0;
    for (let i = 0; i < d.length; i += 16) { n++; if ((d[i] + d[i + 1] + d[i + 2]) / 3 > 170) light++; } res(+(light / n).toFixed(3)); }; im.onerror = () => res(-1); im.src = src; }), data);
  await pg.close(); return v;
}

async function openAlpha(prof, save, tag, walk, serve) {
  const d = await open({ alpha: true, bare: true, profile: prof.profile, netlog: true, arm: ARM(save ? SAVE : null), serve });
  const p = d.page;
  await p.waitForFunction(() => (window.__RUN8_SEEN || []).length >= 4, null, { timeout: 60000 }).catch(() => {});
  const seen = await p.evaluate(() => window.__RUN8_SEEN || []).catch(() => []);
  const pic = path.join(PICS, tag + '.png');
  const out = { seen, pic, reqs: d.netlog.map(n => String(n.url)).filter(u => GAME_FILES.test(u)).map(u => u.replace(/^https?:\/\/[^/]+\//, '').slice(0, 60)) };
  /* the picture of the glass at 4 s on the page's own clock (the first look's moment) */
  await p.waitForFunction(() => performance.now() >= 4000, null, { timeout: 30000 }).catch(() => {});
  await p.screenshot({ path: pic }).catch(() => {});
  out.light = await lightShare(d.browser, pic);
  if (walk) {
    /* V6: RUN, tapped by a finger */
    out.asked = await openTheGame(p, 60000).catch(e => 'threw ' + e);
    await p.waitForFunction(() => { const f = document.getElementById('front'); return f && getComputedStyle(f).display !== 'none'; }, null, { timeout: 30000 }).catch(() => {});
    await p.waitForTimeout(save ? 2500 : 800);
    out.afterRun = await look(p);
    await p.screenshot({ path: path.join(PICS, tag + '_run.png') }).catch(() => {});
    /* V7: through the door the way he goes */
    if (save) { const tEnd = Date.now() + 120000; while (Date.now() < tEnd && !(await continueThroughTitle(p))) await p.waitForTimeout(300); out.via = 'continue'; }
    else { await throughTheTitle(p, 30000); out.via = 'begin'; }
    await p.waitForFunction(() => window.__LOAD_READY === true, null, { timeout: 180000 }).catch(() => {});
    if (!save) { const bt = await p.$('#fronttap'); const bb = bt && await bt.boundingBox();
      if (bb) { if (prof.touch) await p.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); else await p.mouse.click(bb.x + bb.width / 2, bb.y + bb.height / 2); } }
    await p.waitForFunction(() => window.__PLAY_BEGAN === true, null, { timeout: 60000 }).catch(() => {});
    await p.waitForTimeout(3000);
    out.inside = await look(p);
    await p.screenshot({ path: path.join(PICS, tag + '_in.png') }).catch(() => {});
  }
  out.errs = d.errs.slice();
  await d.close();
  return out;
}

const restLegs = (name, r) => {
  const bad1 = r.seen.length < 4 ? [['?', { err: r.seen.length + ' of 4 looks taken' }]] : r.seen.filter(([, s]) => !(s.tab === 'vote' && s.panel === 'p-vote' && s.voteSrc === 'BOHEMIA_VOTE_TAB.html'));
  ok(name + ' V1 VOTE FIRST: lit, its panel up, the one queue in its frame at 0.5, 1.5, 4 and 10 s', bad1.length === 0,
     bad1.length ? bad1.map(([t, s]) => t + 'ms ' + (s.err || s.tab + '/' + s.panel + '/' + s.voteSrc)).join('; ') : 'vote/p-vote at every look');
  const bad2 = r.seen.filter(([, s]) => s.err || s.city || s.combat || s.gameFrames.length || s.loadStarted);
  ok(name + ' V2 NO GAME BEHIND IT: no game frame, none of the game\'s files on the wire, its load never started', r.seen.length >= 4 && bad2.length === 0 && r.reqs.length === 0,
     (bad2.length ? bad2.map(([t, s]) => t + 'ms ' + JSON.stringify({ city: s.city, combat: s.combat, frames: s.gameFrames, load: s.loadStarted })).join('; ') + '; ' : '') + r.reqs.length + ' game files on the wire' + (r.reqs.length ? ': ' + r.reqs.slice(0, 3).join(', ') : ''));
  const bad3 = r.seen.filter(([, s]) => s.err || s.front || s.frontKids || s.title || s.words.length || s.gear);
  ok(name + ' V3 NO TITLE, NO DOOR: no title built, the door not drawn, no NEW GAME / CONTINUE / BEGIN, no game gear', r.seen.length >= 4 && bad3.length === 0,
     bad3.length ? bad3.map(([t, s]) => t + 'ms ' + JSON.stringify({ front: s.front, drawnInDoor: s.frontKids, title: s.title, words: s.words, gear: s.gear })).join('; ') : 'nothing of the game on the glass');
  const last = (r.seen[r.seen.length - 1] || [0, {}])[1];
  ok(name + ' V4 THE VOTE PAGE IS REALLY THERE: its cards drawn in the frame', last.cards > 0, last.cards + ' cards at 10 s');
  ok(name + ' V5 THE PICTURE: the glass at 4 s is the VOTE page\'s paper, not the door\'s dark', r.light >= 0.35, 'light share ' + r.light + ' (the door reads under 0.1); ' + r.pic);
};

(async () => {
  const PROFS = [
    { name: 'phone', profile: 'phone_portrait', touch: true },
    { name: 'laptop', profile: 'laptop', touch: false },
  ].filter(x => !QUICK || x.name === 'phone');
  const allErrs = [];
  for (const prof of PROFS) for (const save of [false, true]) {
    const tag = prof.name + (save ? '_save' : '_fresh'), name = prof.name + (save ? ', a save' : ', fresh') + ':';
    console.log('-- ' + tag);
    const r = await openAlpha(prof, save, tag, true);
    restLegs(name, r);
    const a = r.afterRun || {};
    const doorOk = a.front && a.city && a.W && a.W.game && (save ? (a.titleUp && a.words.some(w => /^CONTINUE/.test(w))) : (a.newco && a.tap));
    ok(name + ' V6 RUN, TAPPED BY A FINGER: the game is asked, its door comes (' + (save ? 'the title with CONTINUE' : 'the picks and BEGIN') + '), the city frame built', !!doorOk,
       'tap ' + r.asked + '; ' + JSON.stringify({ door: a.front, title: a.titleUp, picks: a.newco, button: a.tap, words: a.words, city: a.city, why: a.W && a.W.why }));
    const i = r.inside || {};
    ok(name + ' V7 THROUGH THE DOOR (' + r.via + ') he stays on RUN: the city, play begun', i.tab === 'run' && i.panel === 'p-city' && i.began && !i.front,
       JSON.stringify({ tab: i.tab, panel: i.panel, began: i.began, door: i.front }));
    allErrs.push(...r.errs.map(e => tag + ': ' + String(e).slice(0, 140)));
  }
  ok('V8 no page error', allErrs.length === 0, allErrs.slice(0, 2).join(' | '));

  /* D: the demo is untouched (the driver's own default page) */
  if (!QUICK) {
    const d = await open({ bare: true, profile: 'phone_portrait' });
    let s = null; for (let i = 0; i < 60; i++) { s = await look(d.page); if (s.titleUp) break; await d.page.waitForTimeout(500); }
    const noVote = !(await d.page.$('.tab[data-p="vote"]'));
    ok('D  THE DEMO IS UNTOUCHED: its own title over its door, no vote tab, no workshop', !!(s && s.titleUp && s.front && (!s.W || s.W.on === false) && noVote),
       JSON.stringify({ file: d.openedFile(), title: s && s.titleUp, door: s && s.front, workshop: s && s.W, voteTab: !noVote }));
    await d.close();
  }

  /* P: the old boot, planted: the one owner (engine/bohemia_workshop.js) switched off, served in its place */
  const MOD = 'engine/bohemia_workshop.js';
  const src = fs.readFileSync(path.join(ROOT, MOD), 'utf8');
  const plant = src.replace('{ on: !root.__BOHEMIA_DEMO_BUILD,', '{ on: false,');
  if (plant === src) ok('P  PLANT: the workshop switched off is caught', false, 'the plant did not change the owner (its first line moved?)');
  else {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'alpha-plant-')), pf = path.join(tmp, 'bohemia_workshop.js');
    fs.writeFileSync(pf, plant);
    const r = await openAlpha(PROFS[0], false, 'plant_phone_fresh', false, { ['/' + MOD]: pf });
    try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (_e) {}
    const s = (r.seen[r.seen.length - 1] || [0, {}])[1];
    const v1 = r.seen.some(([, x]) => x.tab !== 'vote'), v2 = r.reqs.length > 0 || !!s.city, v3 = r.seen.some(([, x]) => x.front);
    ok('P  PLANT: the alpha with its workshop switched off (the old boot) turns V1, V2 and V3 red', v1 && v2 && v3,
       JSON.stringify({ v1red: v1, v2red: v2, v3red: v3, at10s: { tab: s.tab, door: s.front, city: s.city }, gameFiles: r.reqs.length }));
  }
  console.log('  pictures: ' + PICS);
  console.log('\n=== THE ALPHA OPENS ON VOTE: ' + pass + ' passed, ' + fail + ' failed ===');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
