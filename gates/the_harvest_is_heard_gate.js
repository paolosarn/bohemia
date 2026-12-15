/* THE HARVEST IS HEARD (HARVEST SOUNDS ONE, 12/15/26; VAMILY rule 648(f), ask row 1207).
   PAOLO 12/15: 'during the harvesting shit i need 2 hear like 2 of the uglist most uncomfortable meat harvesting sounds possible please'.
   Research: records/BOHEMIA_HARVEST_SOUNDS_ONE_THE_RESEARCH_12_15_26.md. Record: records/BOHEMIA_HARVEST_SOUNDS_ONE_THE_HARVEST_HEARD_12_15_26.md.
     S1 THE TWO SOUNDS ARE THERE: slices/harvest_heard/ holds harvest_open and harvest_joint, each 2 to 3 s decoded in a real Chromium,
        THE GIVE where it says (its sound's 0 + 500 ms, within 15 ms in the decoded file), the loudest 100 ms through the game's own
        chain (the compressor and the brickwall) within 1 dB of its mark (-16, -15: where a blow sits), the chain's peak under -1 dBFS,
        and the pause UNDER the give (the loudest 100 ms of the pause at least 6 dB under the give's)
     S2 NOT SAND (the second votes, 32e: the noise recipe is dead): each sound's median spectral flatness (400 Hz to 8 kHz, every frame
        within 20 dB of its loudest) under 0.15; white noise through a band under the same envelope measures about 0.46
     S3 THE GAME CARRIES IT: the alpha and the demo load the player and its glue, and their one BOHEMIA_SFX door asks the harvest's
        player first; the end screen posts harvest_open on OPEN and harvest_joint on QUARTER with how late it saw the beat
     S4 THE END SCREEN, ON ITS OWN (the phone upright): a harvest of two hogs posts harvest_open as OPEN starts and harvest_joint as
        QUARTER starts, 2,000 ms apart within 120, each no more than 120 ms after its beat, in that order, once each
     S5 IN THE GAME (his late save, a hog fight off the town won, HARVEST tapped where it is drawn and START): the shell's player played
        both (never silent: its two files were in before the end screen, loaded when the fight came up), each GIVE within 40 ms of the
        tape's own next beat on the one clock every frame shares (the end screen's send + the beat - how late it saw the step; the player
        starts the sound as far in as the step was seen late plus the message's own trip)
     S6 IN THE VOTE TAB (rule 580): two open sound cards, each its own file snapshotted and still true; each card's page plays the
        harvest's tape with the game's own player and both sounds start, on a phone upright and a 1920 x 1080 laptop
     R  nothing threw
   PLANTED (--plant=X, each must turn its leg red): sand (the dead recipe rendered: S2), silent (the end screen posts nothing: S4, S5),
   offbeat (the shell starts each sound 250 ms late, blind to how late it is: S5), vote (the two cards gone: S6).
   node gates/the_harvest_is_heard_gate.js [--plant=sand|silent|offbeat|vote] [--glass=phone_portrait|phone_landscape|widescreen|all]
   (about three minutes; --glass=all plays the game leg on the three glasses, screen law 17) */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');
const ROOT = path.dirname(__dirname);
const PLANT = ((process.argv.find(a => a.startsWith('--plant=')) || '').split('=')[1]) || '';
const GLASS = ((process.argv.find(a => a.startsWith('--glass=')) || '').split('=')[1]) || 'phone_portrait';
const IDS = ['harvest-sounds-one-the-knife-goes-in-12-15', 'harvest-sounds-one-a-joint-gives-12-15'];
const FILES = { 'harvest-sounds-one-the-knife-goes-in-12-15': 'slices/harvest_heard/open.mp3', 'harvest-sounds-one-a-joint-gives-12-15': 'slices/harvest_heard/joint.mp3' };
let pass = 0, fail = 0; const errs = [];
function ok(name, good, why) { if (good) pass++; else fail++; console.log('  ' + (good ? 'ok  ' : 'FAIL') + ' ' + name + (why ? '  [' + String(why).slice(0, 700) + ']' : '')); }
const wait = (ms) => new Promise(r => setTimeout(r, ms));
async function waitFor(fn, ms, every) { const t = Date.now(); while (Date.now() - t < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await wait(every || 200); } return null; }

/* S1: the files, in a real Chromium, through the game's chain */
async function sounds() {
  const { chromium } = require('playwright');
  const { PAGE_LIB } = require(path.join(ROOT, 'tools/bohemia_bullet_lands_level.js'));
  const LV = require(path.join(ROOT, 'tools/bohemia_harvest_sounds_one_level.js'));
  const srv = LV.serve(); await new Promise(r => srv.listen(0, r));
  const b = await chromium.launch(); const p = await b.newPage();
  try {
    await p.goto('http://127.0.0.1:' + srv.address().port + '/slices/harvest_heard/index.json');
    await p.addScriptTag({ content: PAGE_LIB + LV.ONSET_LIB });
    const r = await p.evaluate(async () => {
      const idx = await (await fetch('/slices/harvest_heard/index.json')).json(), out = {};
      for (const [n, v] of Object.entries(idx.voices)) {
        const buf = await dec('/slices/harvest_heard/' + v.file), d = buf.getChannelData(0);
        const heard = await voiceDb(buf, [[v.at_s, v.dur_s]], v.db, false); const peak = await peakOf(() => voiceDb(buf, [[v.at_s, v.dur_s]], v.db, false));
        const seg = (a, z) => { const w = Math.round(0.1 * SR); let best = 0; for (let i = Math.round(a * SR); i + w <= Math.round(z * SR); i += 220) { let s = 0; for (let j = i; j < i + w; j++) s += d[j] * d[j]; best = Math.max(best, s / w); } return 10 * Math.log10(best + 1e-20); };
        out[n] = { len: +(buf.length / buf.sampleRate).toFixed(3), give: +onsetAfter(d, v.at_s + v.give_s - 0.1, v.at_s + v.give_s + 0.1).toFixed(4), want: +(v.at_s + v.give_s).toFixed(4),
          heard: +heard.toFixed(2), mark: v.mark, peak: +peak.toFixed(2), pause: +seg(v.at_s + 0.05, v.at_s + 0.45).toFixed(1), at_give: +seg(v.at_s + 0.49, v.at_s + 0.65).toFixed(1) };
      }
      return out;
    });
    const both = ['harvest_open', 'harvest_joint'].every(n => r[n]);
    const good = both && Object.values(r).every(v => v.len >= 2 && v.len <= 3 && Math.abs(v.give - v.want) <= 0.015 && Math.abs(v.heard - v.mark) <= 1 && v.peak <= -1 && v.at_give - v.pause >= 6);
    ok('S1 THE TWO SOUNDS ARE THERE: ' + JSON.stringify(r), good);
  } catch (e) { ok('S1 ran', false, e && e.message); }
  await b.close(); srv.close();
}

/* S2: no sand. The ruler is python's (numpy), on the mp3 as the game decodes it (ffmpeg) */
function flatness() {
  let dir = path.join(ROOT, 'slices/harvest_heard');
  if (PLANT === 'sand') {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), 'harvest-sand-'));
    spawnSync('python3', [path.join(ROOT, 'tools/bohemia_harvest_sounds_one.py'), '--plant-sand', '--wav', dir], { encoding: 'utf8' });
  }
  const py = `
import sys, subprocess, numpy as np
from scipy.signal import stft
out = []
for p in sys.argv[1:]:
    raw = subprocess.run(['ffmpeg','-loglevel','error','-i',p,'-f','f32le','-ac','1','-ar','44100','-'],capture_output=True,check=True).stdout
    x = np.frombuffer(raw, '<f4'); f, t, Z = stft(x, 44100, nperseg=1024, noverlap=768)
    P = np.abs(Z[(f > 400) & (f < 8000)])**2 + 1e-14; e = P.mean(0); loud = e > e.max() * 1e-2
    fl = np.exp(np.mean(np.log(P), 0)) / P.mean(0); out.append('%.4f' % float(np.median(fl[loud])))
print(' '.join(out))`;
  const r = spawnSync('python3', ['-c', py, path.join(dir, 'open.mp3'), path.join(dir, 'joint.mp3')], { encoding: 'utf8' });
  const v = (r.stdout || '').trim().split(/\s+/).map(Number);
  ok('S2 NOT SAND: the median spectral flatness of the opening ' + v[0] + ' and the joint ' + v[1] + ' (under 0.15; white noise through a band reads about 0.46)' + (PLANT === 'sand' ? ' [PLANTED: the dead recipe]' : ''),
    v.length === 2 && v.every(x => Number.isFinite(x) && x < 0.15), r.stderr);
}

/* S3: the files the game is made of carry it */
function carried() {
  const A = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_ALPHA_0_9.html'), 'utf8'), Dm = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_DEMO.html'), 'utf8');
  const SP = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_SPOILS_SCREEN.html'), 'utf8');
  const shell = (s) => s.includes('<script src="../engine/bohemia_harvest_heard.js"></script>') && s.includes('<script src="bohemia_harvest_heard.js"></script>')
    && /if\(d\.type==='BOHEMIA_SFX'\)\{[\s\S]{0,400}HARVEST_HEARD\.heard\(d\)/.test(s);
  const end = /HV\.heard = \{ open: 'harvest_open', quarter: 'harvest_joint' \};/.test(SP) && /sfx\(hs, \{ late: hvLate\(i\)/.test(SP) && /sfx\('harvest_stop'\)/.test(SP);
  ok('S3 THE GAME CARRIES IT: the alpha ' + shell(A) + ', the demo ' + shell(Dm) + ', the end screen posts on OPEN and QUARTER ' + end, shell(A) && shell(Dm) && end);
}

/* S4: the end screen on its own */
async function bench() {
  const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const d = await D.open({ file: 'BOHEMIA_SPOILS_SCREEN.html', bare: true, profile: 'phone_portrait' });
  const p = d.page; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  try {
    await p.waitForFunction(() => window.BohemiaSpoilsScreen && BohemiaSpoilsScreen.state.ready && BohemiaSpoilsScreen.state.fight && window.__HARVEST && __HARVEST.data, null, { timeout: 60000 });
    await p.evaluate(() => { try { localStorage.removeItem('bohemia.carcass.v2'); localStorage.removeItem('bohemia.bag.v1'); } catch (e) {} });
    if (PLANT === 'silent') await p.evaluate(() => { __HARVEST.heard = {}; });
    await p.evaluate(() => { const F = JSON.parse(JSON.stringify(BohemiaSpoilsScreen.SAMPLE)); F.spoils.recap.head = ''; F.spoils.recap.call = null; F.result = 'won';
      const HOG = { kind: 'feral_hog', beast: true, dead: true, name: 'HOG' }; F.spoils.bodies = [HOG, HOG]; BohemiaSpoilsScreen.open({ fight: F, seed: 9, seq: Date.now() }); });
    await waitFor(() => p.evaluate(() => document.documentElement.classList.contains('sp-live') && !document.getElementById('harvest').hidden), 8000);
    await p.click('#harvest'); await wait(500); await p.click('#hvgo');
    await waitFor(() => p.evaluate(() => BohemiaSpoilsScreen.harvestState().done), 15000);
    const r = await p.evaluate(() => ({ log: BohemiaSpoilsScreen.state.log.filter(m => /^harvest_/.test(m.ev)), at: (BohemiaSpoilsScreen.harvestState().scene || {}).stepAt }));
    const o = r.log.filter(m => m.ev === 'harvest_open'), j = r.log.filter(m => m.ev === 'harvest_joint');
    const good = o.length === 1 && j.length === 1 && r.log.indexOf(o[0]) < r.log.indexOf(j[0]) && [o[0], j[0]].every(m => m.late >= 0 && m.late <= 120 && m.sent > 0)
      && Math.abs((j[0].sent - j[0].late) - (o[0].sent - o[0].late) - 2000) <= 120;
    ok('S4 THE END SCREEN, ON ITS OWN: posted ' + JSON.stringify(r.log) + '; the tape\'s steps at ' + JSON.stringify(r.at) + (PLANT === 'silent' ? ' [PLANTED: posts nothing]' : ''), good);
  } catch (e) { ok('S4 ran', false, e && e.message); }
  await d.close();
}

/* S5: his late save, a hog fight, the harvest, the shell's own player */
async function game(profile) {
  const L = require(path.join(ROOT, 'tools/bohemia_save_one_late_fight.js'));
  const d = await L.late(profile);
  d.page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  try {
    if (PLANT === 'offbeat') await d.page.evaluate(() => { const H = window.HARVEST_HEARD, h0 = H.heard.bind(H); H.heard = function (m) { if (m && /^harvest_(open|joint)$/.test(m.ev)) { var q = { type: m.type, ev: m.ev }; setTimeout(function () { h0(q); }, 250); return 'done'; } return h0(m); }; });   /* 250 ms late and blind to how late: the give off the beat */
    await d.fr.evaluate(L.D.offTheTown).catch(() => null);
    await d.fr.evaluate(() => { const w = roadWhere(); return !!cityHandOver({ type: 'BOHEMIA_CITY_ENCOUNTER', label: 'the hogs', faction: null, draft: true, roster: [{ arch: 'beast' }, { arch: 'beast' }], party: { faction: 'hogs', count: 2, days: 1, comes: true }, street: true, why: 'road:harvest-heard-gate', at: { gx: w[0] | 0, gy: w[1] | 0 } }); });
    const ff = await L.boardOn(d, 120000); if (!ff) throw new Error('no fight board');
    await L.startLine(ff); await wait(500);
    await L.win(ff); if (!await L.toSpoils(d)) throw new Error('no end screen');
    const sp = L.spoilsFrame(d);
    const ready0 = await d.page.evaluate(() => !!(window.HARVEST_HEARD && HARVEST_HEARD.ready()));
    await waitFor(() => sp.evaluate(() => document.documentElement.classList.contains('sp-live') && !document.getElementById('harvest').hidden), 15000);
    await waitFor(() => sp.evaluate(() => { const h = BohemiaSpoilsScreen.harvestState(); return !!(h.beast && h.beast.src); }), 5000);
    if (PLANT === 'silent') await sp.evaluate(() => { __HARVEST.heard = {}; });
    const fh = await d.page.$('iframe[src*="SPOILS"]'), fb = await fh.boundingBox();
    const r0 = await sp.evaluate(() => { const q = document.getElementById('harvest').getBoundingClientRect(); return [q.x + q.width / 2, q.y + q.height / 2]; });
    await d.page.mouse.click(fb.x + r0[0], fb.y + r0[1]);   /* a real tap where it is drawn */
    await waitFor(() => sp.evaluate(() => BohemiaSpoilsScreen.harvestState().planning), 5000);
    const g = await sp.evaluate(() => { const q = document.getElementById('hvgo').getBoundingClientRect(); return [q.x + q.width / 2, q.y + q.height / 2]; });
    await d.page.mouse.click(fb.x + g[0], fb.y + g[1]);   /* START where it is drawn */
    await wait(2600);
    const shotDir = process.env.HARVEST_HEARD_SHOTS;
    if (shotDir) { fs.mkdirSync(shotDir, { recursive: true }); await d.page.screenshot({ path: path.join(shotDir, 'harvest_open_' + profile + '.png') }); }
    await waitFor(() => sp.evaluate(() => BohemiaSpoilsScreen.harvestState().done), 15000);
    await wait(PLANT === 'offbeat' ? 600 : 300);
    const sent = await sp.evaluate(() => BohemiaSpoilsScreen.state.log.filter(m => /^harvest_(open|joint)$/.test(m.ev)));
    const heard = await d.page.evaluate(() => (window.HARVEST_HEARD ? HARVEST_HEARD.log.filter(m => /^harvest_(open|joint)$/.test(m.ev)) : null));
    const ac = await d.page.evaluate(() => { try { return MUS.AC ? MUS.AC.state : null; } catch (e) { return null; } });
    const pair = ['harvest_open', 'harvest_joint'].map(ev => { const s = sent.find(m => m.ev === ev), h = (heard || []).find(m => m.ev === ev && !m.silent);
      return { ev, played: !!h, silent: (heard || []).some(m => m.ev === ev && m.silent), off: s && h ? Math.round(h.abs - (s.sent + 500 - s.late)) : null, late: s ? s.late : null, trip: h ? h.trip : null }; });
    ok('S5 IN THE GAME (' + profile + '): the player ready before the end screen ' + ready0 + '; ' + JSON.stringify(pair) + ' (off: the give against the tape\'s next beat, ms); the shell\'s audio ' + ac + (PLANT ? ' [PLANTED: ' + PLANT + ']' : ''),
      ready0 && pair.every(x => x.played && !x.silent && x.off !== null && Math.abs(x.off) <= 40));
  } catch (e) { ok('S5 ran (' + profile + ')', false, e && e.message); }
  await d.close();
}

/* S6: the VOTE tab */
async function vote() {
  const R = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/BOHEMIA_VOTE_REGISTRY.json'), 'utf8'));
  let items = R.items; if (PLANT === 'vote') items = items.filter(c => IDS.indexOf(c.id) < 0);
  const judged = new Set((R.verdicts || []).map(v => v.id));
  const cards = IDS.map(id => items.find(c => c.id === id) || null);
  const shape = cards.every(c => c && c.ask === 'sound' && c.kind === 'sound' && !c.retired && c.show && c.show.how === 'page' && fs.existsSync(path.join(ROOT, 'slices', c.show.src))
    && c.thing && Array.isArray(c.thing.paths) && c.thing.paths.length === 1 && c.thing.paths[0] === FILES[c.id]);
  const open = cards.every(c => c && (judged.has(c.id) || !c.retired));
  /* still true: the thing hashes as it was snapshotted (the sort's own ruler) */
  const truth = spawnSync('python3', ['-c', 'import sys, json; sys.path.insert(0, "tools"); import bohemia_vote_sort as V; R = json.load(open("records/target/BOHEMIA_VOTE_REGISTRY.json")); ' +
    'print(json.dumps({c["id"]: V.problems(c) == [] for c in R["items"] if c["id"] in ' + JSON.stringify(IDS) + '}))'], { cwd: ROOT, encoding: 'utf8' });
  let still = null; try { still = JSON.parse(truth.stdout.trim()); } catch (e) {}
  const stillOk = still ? IDS.every(id => still[id] === true) : null;
  let plays = [];
  if (cards.every(Boolean)) {
    const { chromium } = require('playwright'); const LV = require(path.join(ROOT, 'tools/bohemia_harvest_sounds_one_level.js'));
    const srv = LV.serve(); await new Promise(r => srv.listen(0, r)); const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
    for (const [c, vp] of [[cards[0], { width: 390, height: 844 }], [cards[1], { width: 1920, height: 1080 }]]) {
      const p = await b.newPage({ viewport: vp }); p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
      await p.goto('http://127.0.0.1:' + srv.address().port + '/slices/' + c.show.src); await p.click('button[data-play="all"]');
      await p.waitForFunction(() => window.__CARD && __CARD.state().scene && __CARD.state().scene.done, null, { timeout: 20000 }).catch(() => null);
      const s = await p.evaluate(() => __CARD.state());
      const fit = await p.evaluate(() => { const t = document.getElementById('tape').getBoundingClientRect(); return { w: Math.round(t.width), over: document.scrollingElement.scrollWidth > innerWidth }; });
      plays.push({ card: c.id, vp: vp.width + 'x' + vp.height, played: s.log.filter(e => !e.silent).map(e => e.ev), tape: fit });
      await p.close();
    }
    await b.close(); srv.close();
  }
  const played = plays.length === 2 && plays.every(x => x.played.join() === 'harvest_open,harvest_joint' && !x.tape.over && x.tape.w >= 300);
  ok('S6 IN THE VOTE TAB: the two cards ' + (shape ? 'there, sound, each its own file' : 'MISSING OR WRONG') + ', open ' + open + ', still true ' + JSON.stringify(still) + '; their pages ' + JSON.stringify(plays) + (PLANT === 'vote' ? ' [PLANTED: the cards gone]' : ''),
    shape && open && stillOk && played, truth.stderr);
}

(async () => {
  console.log('\nTHE HARVEST IS HEARD (rule 648(f))' + (PLANT ? ', PLANTED: ' + PLANT : ''));
  await sounds();
  flatness();
  carried();
  await bench();
  const glasses = GLASS === 'all' ? ['phone_portrait', 'phone_landscape', 'widescreen'] : [GLASS];
  for (const g of glasses) await game(g);
  await vote();
  ok('R nothing threw', errs.length === 0, errs.slice(0, 3).join(' | '));
  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
