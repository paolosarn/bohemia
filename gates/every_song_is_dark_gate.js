#!/usr/bin/env node
/* ==========================================================================
   EVERY SONG IS DARK  (SOUNDS SEVEN 12/7; VAMILY rule 576(d), Paolo 12/7: 'All of these songs are supposed to be creepy, morbid vibes,
   like the original songs that I told you that I like... you keep giving me fucking bubbly Mario tracks'; record
   records/BOHEMIA_SOUNDS_SEVEN_EVERY_SONG_IS_DARK_12_7_26.md; the measure tools/bohemia_sounds_every_song_is_dark.py, the quarantine
   tools/bohemia_sounds_quarantine.py)
   D1 THE MEASURE HOLDS ON EVERY SONG IN THE ROTATION: every recorded song in the book and every part-of-town song reads dark against
      his originals (a toy or party lead, or a bright major key brighter than his own major songs, reads bright); every song that
      reads bright is in quarantine; every song has its own reading (a new song cannot enter unmeasured)
   D2 THE MEASURE AGREES WITH HIS EAR WHERE IT CAN BE CHECKED: FLUORESCENT DAWN, killed 12/7, reads bright; none of his originals does
   D3 THE QUARANTINE IS OUT OF EVERY LIST AND KEPT TO COME BACK (the tool's own check: the book, the rows, the tags, the canon marks
      of the alpha and the demo; every recording still on disk; every engine row kept word for word); each has a preview on disk
   D4 NONE PLAYS (the demo, a phone upright, the game's own pools in the page): the street's fence, the opening, every part of town
      and the rooms draw no quarantined song; the book holds none; a part of town left without a song asks for the open road
   --plant: a quarantined row put back in the page: D3 and D4 must go red.
   Run: node gates/every_song_is_dark_gate.js
   ========================================================================== */
'use strict';
const path = require('path'), fs = require('fs'), cp = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const PLANT = process.argv.includes('--plant');
let pass = 0, fail = 0;
const leg = (ok, what, why) => { if (ok) pass++; else fail++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (why !== undefined && !ok ? '  [' + String(why).slice(0, 900) + ']' : '')); };
const done = () => { console.log('EVERY SONG IS DARK' + (PLANT ? ' (PLANTED)' : '') + ': ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const Q = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/songs_quarantine.json'), 'utf8'));
const qn = Q.songs.map(s => s.name);
let T = []; try { T = JSON.parse(cp.execFileSync('python3', [path.join(ROOT, 'tools/bohemia_sounds_every_song_is_dark.py'), '--json'], { encoding: 'utf8', cwd: ROOT })); } catch (e) { T = []; }
const live = T.filter(t => !/^(killed|fenced)/.test(t.where));
const unmeasured = live.filter(t => t.centroid == null || t.over2k_db == null).map(t => t.name);
const brightLive = live.filter(t => t.bright && qn.indexOf(t.name) < 0).map(t => t.name);
leg(live.length >= 35 && !unmeasured.length && !brightLive.length, '*** D1 THE MEASURE HOLDS ON EVERY SONG IN THE ROTATION *** (' + live.length + ' songs read: ' + live.filter(t => !t.bright).length + ' dark, ' + live.filter(t => t.bright).length + ' bright and every one in quarantine: ' + qn.join(', ') + ')',
  JSON.stringify({ unmeasured, brightLive }));
const fl = T.filter(t => t.name === 'FLUORESCENT DAWN')[0], origBright = T.filter(t => t.original && t.bright).map(t => t.name);
leg(!!fl && fl.bright && !origBright.length, 'D2 THE MEASURE AGREES WITH HIS EAR: FLUORESCENT DAWN (killed 12/7) reads bright; none of his ' + T.filter(t => t.original).length + ' originals does', JSON.stringify({ fl, origBright }));
const ALPHA = path.join(ROOT, 'slices/BOHEMIA_ALPHA_0_9.html'), DEMO = path.join(ROOT, 'slices/BOHEMIA_DEMO.html');
let restore = null;
if (PLANT) { const r = Q.songs.filter(s => s.kind === 'engine')[0]; const s = fs.readFileSync(DEMO, 'utf8'); restore = s; const i = s.indexOf('const MLOOPS=['), j = s.indexOf('\n', i); fs.writeFileSync(DEMO, s.slice(0, j + 1) + r.pages['BOHEMIA_DEMO.html'].row + '\n' + s.slice(j + 1)); }
let chk = ''; try { chk = cp.execFileSync('python3', [path.join(ROOT, 'tools/bohemia_sounds_quarantine.py'), '--check'], { encoding: 'utf8', cwd: ROOT }).trim(); } catch (e) { chk = String(e.stdout || e.message).trim(); }
const noPrev = Q.songs.filter(s => !s.preview || !fs.existsSync(path.join(ROOT, 'slices', s.preview))).map(s => s.name);
leg(/OK$/.test(chk) && !noPrev.length && Q.songs.length >= 1, '*** D3 THE QUARANTINE IS OUT OF EVERY LIST AND KEPT TO COME BACK *** (' + chk + '; every one with a preview he can play)', JSON.stringify({ chk, noPrev }));
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
(async () => {
  let d = null;
  try {
    d = await D.open({ fog: false });
    const r = await d.page.evaluate((qn) => {
      const G = n => { try { return Function('return typeof ' + n + " !== 'undefined' ? " + n + ' : undefined;')(); } catch (e) { return undefined; } };
      const MUS = G('MUS'), lib = MUS.lib(), nm = c => (lib[c.fi] || {}).n;
      const F = G('SONGFENCE'), M = G('MENUMUS'), C = G('CITYMUS'), P = window.PARTOFTOWN, I = G('INTERIORMUS'), ML = G('MLOOPS') || [];
      const got = {};
      got.lib = lib.map(x => x && x.n).filter(n => qn.indexOf(n) >= 0);
      got.mloops = ML.map(x => x.n).filter(n => qn.indexOf(n) >= 0);
      got.book = window.SONGBOOK ? Object.keys(SONGBOOK.book.songs).filter(n => qn.indexOf(n) >= 0) : ['no book'];
      got.fence = F.pool().map(nm).filter(n => qn.indexOf(n) >= 0);
      got.menu = M.candidates().map(nm).filter(n => qn.indexOf(n) >= 0);
      got.street = ['NIGHT', 'DAY', 'DUSK'].map(ph => { const o = C.phase; C.phase = ph; const cs = C.candidates().map(nm); C.phase = o; return cs; }).reduce((a, b) => a.concat(b), []).filter(n => qn.indexOf(n) >= 0);
      try { got.rooms = I.candidates().map(nm).filter(n => qn.indexOf(n) >= 0); } catch (e) { got.rooms = []; }
      const fs = ['ANARCHISTS', 'HOMELESS', 'NETWORK', 'CHURCH', 'CARAVANS', 'COLORFUL', 'MOB', 'CARTEL', 'REDS', 'BLUES', 'REMNANTS', 'TRADES', 'CUSTOM', 'VOLUNTEERS'];
      got.towns = fs.map(f => P.songsOf(f).map(nm)).reduce((a, b) => a.concat(b), []).filter(n => qn.indexOf(n) >= 0);
      const keep = P.faction; P.faction = 'COLORFUL'; const wantC = P.want(); P.faction = 'CARAVANS'; const wantV = P.want(); P.faction = keep;
      got.openRoad = [wantC, wantV];
      return { got, bookSize: window.SONGBOOK ? Object.keys(SONGBOOK.book.songs).length : 0, fence: F.pool().length };
    }, qn);
    const G = r.got, any = ['lib', 'mloops', 'book', 'fence', 'menu', 'street', 'rooms', 'towns'].filter(k => G[k].length);
    leg(!any.length && G.openRoad.every(w => w === null), '*** D4 NONE PLAYS *** (the demo, his phone: the street\'s fence ' + r.fence + ' songs, the book ' + r.bookSize + ', the opening, every part of town and the rooms draw none of the ' + qn.length + '; COLORFUL and CARAVANS ask for the open road)',
      JSON.stringify(G));
  } catch (e) { leg(false, 'the demo ran', e && e.stack); }
  finally { if (d) await d.close(); if (restore !== null) fs.writeFileSync(DEMO, restore); done(); }
})();
