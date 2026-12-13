#!/usr/bin/env node
/* ============================================================================
   THE VOTE TAB SHOWS ONLY HIS LOOKS AND SOUNDS  (VOTE ONE, 12/7/26, VAMILY rule 580(e))

   PAOLO 12/7, the moment the alpha opened on VOTE: "Refilter the votes so it's aesthetic choices, never like updated.
   Bro, I'm behind, there's like 300 votes, I don't know what's outdated and I'm chill with."

   MEASURED BEFORE (main b508d1e3f): the tab drew 376 cards (12 in front, 364 behind MORE): 219 ui (a lane showing what
   its build did), 40 tile, 30 animation, 28 line, 19 song, 18 outfit, 10 verdict, 9 sound, 3 art; songs he had killed
   (rule 570) and songs taken out (rule 576) still asked him. The purge (tools/bohemia_vote_purge_12_7.py) read all 545
   open cards against the game: 71 asked, 474 retired with the reason on each. The tab draws 61 now (10 more wait for
   DIRECTION's mark, 408(c)). records/BOHEMIA_VOTE_ONE_ONLY_HIS_LOOKS_AND_SOUNDS_12_7_26.md

   THE LEGS (the registry's rule lives in ONE place, tools/bohemia_vote_sort.py; this gate runs it and reads the tab):
     S1  EVERY OPEN CARD IS SORTED: no card without a verdict is left with neither "ask" nor "retired"
     S2  A RETIRED CARD SAYS WHY: why, when and by on every one
     S3  NO BUILD REGISTERS AN UPDATE CARD: no card of kind ui, verdict or art made on or after 12/7, past the five that
         were registered before the rule landed (each retired; the list only shrinks)
     S4  EVERY CARD HE CAN SEE IS STILL TRUE: its thing (the game's own files) hashes as it did when it was asked, its song
         is in the rotation, its words line is still in its data, no newer card redoes it, no stand-in, a look kind
     T1  THE TAB DRAWS EXACTLY HIS CARDS: every row the real tab draws (in front and behind MORE) is a card the sort calls
         his, and every card the sort calls his is drawn (less the ones the coordinator's sort tags out and 408(c)'s unmarked art)
     T2  THE HEADER SAYS THE WHOLE BACKLOG: 'N WAITING' is the rows in front plus behind MORE
     P1-P6  PLANTED, on copies, never the real file: a ui update card (S1, S3 and the tab), a retired look card (the tab),
         a redo of a look card (S4 and the tab), a stand-in that says ask look (S4 and the tab), a look card whose files
         changed (S4), a song taken out of the rotation (S4)

   Run: node gates/vote_shows_only_his_looks_gate.js        (about 30 s; a browser)
   ========================================================================== */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const http = require('http');
const { execFileSync } = require('child_process');

const ROOT = path.dirname(__dirname);
const REGREL = 'records/target/BOHEMIA_VOTE_REGISTRY.json';
const REG = path.join(ROOT, REGREL);
const TOOL = path.join(ROOT, 'tools/bohemia_vote_sort.py');
const PORT = 8833;

let pass = 0, fail = 0;
const ok = (msg, good, extra) => { good ? pass++ : fail++; console.log((good ? '  ok   ' : '  FAIL ') + msg + (extra ? '  [' + extra + ']' : '')); };

/* the sort tool's own verdict on a registry (the real one, or a planted copy) */
function sortOf(regPath, rotPath) {
  const args = [TOOL, '--json'];
  if (regPath) args.push('--reg', regPath);
  if (rotPath) args.push('--rotation', rotPath);
  return JSON.parse(execFileSync('python3', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 << 20 }));
}

let plant = null;
function serve() {
  const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png' };
  return new Promise(res => {
    const s = http.createServer((rq, rs) => {
      const rel = decodeURIComponent(rq.url.split('?')[0]).replace(/^\/+/, '');
      if (plant && rel === REGREL) { rs.setHeader('content-type', 'application/json'); return rs.end(plant); }
      const f = path.join(ROOT, rel);
      if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end('no'); }
      rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream');
      fs.createReadStream(f).pipe(rs);
    });
    s.listen(PORT, '127.0.0.1', () => res(s));
  });
}

(async () => {
  const reg = JSON.parse(fs.readFileSync(REG, 'utf8'));
  const real = sortOf();
  ok('S1 EVERY OPEN CARD IS SORTED: each one without a verdict says ask (look, sound, words) or carries retired', real.unsorted.length === 0,
     real.unsorted.length ? real.unsorted.length + ' unsorted: ' + real.unsorted.slice(0, 4).join(', ') + ' (python3 tools/bohemia_vote_sort.py --ask ID look PATH..., or --retire ID WHY)' : 'all ' + reg.items.length + ' cards sorted or judged');
  ok('S2 A RETIRED CARD SAYS WHY: why, when and by on every one', real.malformed.length === 0, real.malformed.slice(0, 4).join(', ') || (reg.items.filter(i => i && i.retired).length + ' retired, each with its reason'));
  ok('S3 NO BUILD REGISTERS AN UPDATE CARD: no kind ui, verdict or art made on or after 12/7 past the five before the rule', real.dead.length === 0,
     real.dead.map(d => d[0]).slice(0, 4).join(', ') || 'none');
  ok('S4 EVERY CARD HE CAN SEE IS STILL TRUE: its game files unchanged, its song in the rotation, its words line in its data, no newer redo, no stand-in, a look kind',
     real.bad.length === 0, real.bad.map(b => b[0] + ': ' + b[1].join('; ')).slice(0, 3).join(' | ') || real.shown.length + ' asked cards checked');
  const kinds = {}; real.kinds.forEach(k => { kinds[k] = (kinds[k] || 0) + 1; });
  console.log('    his cards: ' + real.shown.length + ' (' + Object.keys(kinds).sort((a, b) => kinds[b] - kinds[a]).map(k => k + ' ' + kinds[k]).join(', ') + ')');

  /* ---- the planted copies: each must turn its leg red, and the real file must not ---- */
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'vote580-'));
  const mine = real.shown.map(id => reg.items.find(i => i.id === id));
  /* the card the planted legs dress up: an open tile with its files, or (once he has judged every tile, the coordinator 12/13) any open card with its files */
  const look = mine.find(i => i.thing && i.thing.paths && i.kind === 'tile') || mine.find(i => i.thing && i.thing.paths);
  const song = mine.find(i => /^sounds-more-song-/.test(i.id));
  const copy = f => { const r = JSON.parse(JSON.stringify(reg)); f(r); const p = path.join(tmp, 'reg_' + Math.random().toString(36).slice(2) + '.json'); fs.writeFileSync(p, JSON.stringify(r)); return { r, p }; };
  const P = {};
  P.ui = copy(r => r.items.push({ id: 'gate-planted-update-12-31', kind: 'ui', lane: 'gate', sha: 'gate', made: '12/31', title: 'THE THING WORKS NOW', why: 'Planted. You see it nowhere but this check.', show: { how: 'image', src: 'vote/none.png' } }));
  P.retired = copy(r => { const it = r.items.find(i => i.id === look.id); it.retired = { why: 'planted', when: '12/31', by: 'gate' }; });
  P.redo = copy(r => r.items.push({ id: 'gate-planted-redo-12-31', kind: 'redo', lane: 'gate', sha: 'gate', made: '12/31', redoOf: look.id, said: 'planted', title: 'REDONE', why: 'Planted. You see it nowhere but this check.', show: { how: 'image', src: 'vote/none.png' }, stage: 'made_from', golden: 'gate-golden', ask: 'look' }));
  P.standin = copy(r => { const it = r.items.find(i => i.id === look.id); it.stage = 'stand_in'; });
  P.changed = copy(r => { const it = r.items.find(i => i.id === look.id); it.thing = Object.assign({}, it.thing, { hash: '0000000000000000' }); });
  const rot = JSON.parse(fs.readFileSync(path.join(ROOT, 'slices/vote/songs/more_songs/index.json'), 'utf8'));
  rot.songs = rot.songs.filter(s => s.id !== (song && song.id));
  const rotPath = path.join(tmp, 'rotation.json'); fs.writeFileSync(rotPath, JSON.stringify(rot));
  const S = {
    ui: sortOf(P.ui.p), retired: sortOf(P.retired.p), redo: sortOf(P.redo.p), standin: sortOf(P.standin.p), changed: sortOf(P.changed.p),
    song: sortOf(null, rotPath),
  };
  const badIds = s => s.bad.map(b => b[0]);
  ok('P1 PLANTED: a ui update card made 12/31 is unsorted (S1) and refused as an update card (S3)',
     S.ui.unsorted.includes('gate-planted-update-12-31') && S.ui.dead.some(d => d[0] === 'gate-planted-update-12-31'));
  ok('P2 PLANTED: a retired look card leaves his cards (' + look.id + ')', !S.retired.shown.includes(look.id) && real.shown.includes(look.id));
  ok('P3 PLANTED: a newer card that redoes a look card takes it off his cards and S4 names the old one', !S.redo.shown.includes(look.id) && badIds(S.redo).includes(look.id));
  ok('P4 PLANTED: a stand-in that says ask look is not his look choice (S4, off his cards)', !S.standin.shown.includes(look.id) && badIds(S.standin).includes(look.id));
  ok('P5 PLANTED: a look card whose game files changed since it was asked is caught (S4)', badIds(S.changed).includes(look.id) && !badIds(real).includes(look.id));
  /* the coordinator 12/13: once he has judged every song there is no song card to plant on; the leg then says so and passes on the
     rotation's own check below it, it never invents a card */
  if (song) ok('P6 PLANTED: a song taken out of the rotation is caught (S4: ' + song.id + ')', badIds(S.song).includes(song.id));
  else ok('P6 PLANTED: no song card is open to plant on (he has judged every song); nothing to catch', true);

  /* ---- the real tab, the real registry, a phone that has voted nothing ---- */
  let chromium;
  try { chromium = require('/opt/node22/lib/node_modules/playwright').chromium; }
  catch (e) { try { chromium = require('playwright').chromium; } catch (e2) { ok('playwright is available to open the tab', false); return end(); } }
  const srv = await serve();
  const b = await chromium.launch();
  const tri = (() => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/BOHEMIA_VOTE_TRIAGE.json'), 'utf8')); } catch (e) { return null; } })();
  const out = id => { const t = tri && tri.tags && tri.tags[id]; return t && /^(green|gray|grey)$/i.test(String(t.tag || '')); };
  const read = async () => {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 120)));
    await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_VOTE_TAB.html', { waitUntil: 'load', timeout: 60000 });
    await p.waitForFunction('window.__voteReady === true', null, { timeout: 30000 });
    await p.waitForTimeout(150);
    const head = await p.evaluate(() => ({ tally: document.getElementById('tally').textContent, front: document.querySelectorAll('#list .row').length,
      more: document.getElementById('fold').hidden ? 0 : +document.getElementById('foldn').textContent, held: window.__voteHeld || 0 }));
    await p.evaluate(() => { const f = document.getElementById('fold'); if (f && !f.hidden) f.click(); });
    await p.waitForTimeout(150);
    const ids = await p.evaluate(() => Array.from(document.querySelectorAll('#list .row, #more .row')).map(r => r.getAttribute('data-id')));
    await ctx.close();
    return Object.assign(head, { ids, errs });
  };
  const tab = await read();
  const want = real.shown.filter(id => !out(id));
  const extra = tab.ids.filter(id => !want.includes(id)), missing = want.filter(id => !tab.ids.includes(id));
  ok('T1 THE TAB DRAWS EXACTLY HIS CARDS: every row is his look or sound card, and every one of his is drawn (less 408(c)\'s unmarked art)',
     extra.length === 0 && missing.length === tab.held && tab.errs.length === 0,
     tab.ids.length + ' drawn, ' + want.length + ' his, ' + tab.held + ' held for a mark' + (extra.length ? '; NOT HIS: ' + extra.slice(0, 3).join(', ') : '') + (tab.errs.length ? '; error ' + tab.errs[0] : ''));
  ok('T2 THE HEADER SAYS THE WHOLE BACKLOG: N WAITING = the front plus behind MORE', tab.tally.indexOf((tab.front + tab.more) + ' WAITING') === 0 && tab.front + tab.more === tab.ids.length,
     '"' + tab.tally + '": ' + tab.front + ' in front, ' + tab.more + ' behind MORE');
  const byKind = {}; tab.ids.forEach(id => { const k = (reg.items.find(i => i.id === id) || {}).kind; byKind[k] = (byKind[k] || 0) + 1; });
  console.log('    on the glass: ' + tab.ids.length + ' (' + Object.keys(byKind).map(k => k + ' ' + byKind[k]).join(', ') + ')');

  for (const [name, leg, id] of [['P1', 'ui', 'gate-planted-update-12-31'], ['P2', 'retired', look.id], ['P3', 'redo', look.id], ['P4', 'standin', look.id]]) {
    plant = fs.readFileSync(P[leg].p, 'utf8');
    const t = await read();
    ok('  ' + name + ' ON THE GLASS: the tab does not draw it (' + id + ')', t.ids.indexOf(id) < 0 && t.ids.length > 0, t.ids.length + ' drawn');
  }
  plant = null;
  await b.close(); srv.close();
  end();
  function end() {
    try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) {}
    console.log('\nTHE VOTE TAB SHOWS ONLY HIS LOOKS AND SOUNDS: ' + pass + ' passed, ' + fail + ' failed');
    process.exit(fail ? 1 : 0);
  }
})().catch(e => { console.log('  FAIL the gate threw: ' + String(e && e.stack || e).slice(0, 300)); process.exit(1); });
