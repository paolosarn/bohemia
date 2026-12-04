/* ============================================================================
   THE WATER HEARD GATE  (SOUNDS FOUR, 12/4/26; VAMILY rule 501, SOUNDS THREE's NEXT)

   PAOLO 11/30 (rule 501): 'if it's raining in the city, maybe that allows people to fast travel between the settlements, and
   it's this creepy sewage boat thing'. WORLD built the rain, the washes, the raft and the lake boat; MEASURED 12/4 they were
   all silent. This proves:
     W1 THE FILES: the tool's own check (every loop eight bars and its overlap, its seam within 3 dB as the engine plays it,
        every knock, drip and oar stroke on a beat and standing 4 dB out of the water in its band, every source CC0), and
        every file the module names is on disk
     W2 THE ONE PLACE: the module is one engine file loaded by one script tag in the alpha and the same in the demo cut; the
        raft module says what the ear needs (heard()), the map's state carries it (mapState().water); nothing is copied
     W3 THE RAFT'S ANSWER, in a box: dry, raining, a ride in the open, the same ride under the street, the boat
     W4 THE RULES on the alpha, the gate the only poster: dry is silent; rain brings the rain, the washes at their flow and
        a thunder on the clock; the washes drain with the flow; a raft ride pushes off, rides open, goes under, lands; the
        boat pushes off and bumps in; the settlement screen and another tab are silent
     W5 THE REAL DEMO: the weather's own first rain on the real map reaches the shell and is heard; a real raft ride and a
        real boat ride are heard from push-off to landing; the town that opens on landing takes the sound over
     W6 ON THE BEAT: every loop and moment the real demo started began on the shell's grid (window.__beatNext)
     W7 THE SITE: the files publish (the module names their folder), and nothing threw
   Run: node gates/the_water_heard_gate.js
   ========================================================================== */
'use strict';
const fs = require('fs');
const path = require('path');
const http = require('http');
const vm = require('vm');
const { execFileSync } = require('child_process');
const ROOT = path.dirname(__dirname);
const PORT = 8893;
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.mp3': 'audio/mpeg', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.txt': 'text/plain' };
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x ? '  [' + x + ']' : '')); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const MOD = 'engine/bohemia_water_heard.js', DIR = 'slices/vote/water_heard';
const ONLY_FILES = process.argv.includes('--files');

/* ---------------- W1 THE FILES ---------------- */
function files() {
  let out = '', code = 0;
  try { out = execFileSync('python3', [path.join(ROOT, 'tools/bohemia_water_heard.py'), '--check'], { encoding: 'utf8' }); } catch (e) { out = String(e.stdout || e.message); code = 1; }
  ok('W1 the tool\'s own check: eight bars and the overlap, the seam, every blow on a beat and 4 dB out of the water, CC0', code === 0 && /CHECK: 0 bad/.test(out), out.trim().split('\n').slice(0, 4).join(' | '));
  const src = fs.readFileSync(path.join(ROOT, MOD), 'utf8'), man = JSON.parse(fs.readFileSync(path.join(ROOT, DIR, 'manifest.json'), 'utf8'));
  const named = new Set(['rain', 'wash_far', 'raft_open', 'raft_under', 'boat', 'raft_off', 'raft_in', 'boat_off', 'boat_in'].filter(id => src.indexOf("'" + id + "'") >= 0));
  (src.match(/'thunder_\d'/g) || []).forEach(t => named.add(t.slice(1, -1)));
  const missing = [...named].filter(id => !fs.existsSync(path.join(ROOT, DIR, id + '.mp3')));
  ok('W1   every file the module names is on disk (' + named.size + ' named)', named.size === 12 && !missing.length, missing.join(' '));
  const all = Object.assign({}, man.loops, man.thunder, man.moments), kb = Object.values(all).reduce((a, e) => a + e.bytes, 0) / 1024;
  ok('W1   twelve files, ' + kb.toFixed(0) + ' KB, every one under -1 dBFS', Object.keys(all).length === 12 && kb < 800 && Object.values(all).every(e => e.peak_db <= -1.0));
}

/* ---------------- W2 THE ONE PLACE ---------------- */
function onePlace() {
  const A = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_ALPHA_0_9.html'), 'utf8'), D = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_DEMO.html'), 'utf8');
  const tag = '<script src="../engine/bohemia_water_heard.js"></script>';
  const count = (s, t) => s.split(t).length - 1;
  ok('W2 the alpha loads the module with one script tag, and the demo cut the same', count(A, tag) === 1 && count(D, tag) === 1 && count(A, 'bohemia_water_heard.js') === 1);
  ok('W2   no copy of it is pasted into either page (its own words are not in them)', A.indexOf('THE WATER HEARD (SOUNDS FOUR') < 0 && D.indexOf('THE WATER HEARD (SOUNDS FOUR') < 0);
  const C = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_CITY_WORLD.html'), 'utf8');
  const ms = C.slice(C.indexOf('function mapState(){'), C.indexOf('function mapStatePost(){'));
  ok('W2   the map\'s state carries the water, asked of the raft module (mapState().water = BohemiaRainRaft.heard())', /water: \(function\(\)\{ try\{ return window\.BohemiaRainRaft && BohemiaRainRaft\.heard \? BohemiaRainRaft\.heard\(\)/.test(ms));
  let demoCut = 1; try { execFileSync('node', [path.join(ROOT, 'tools/bohemia_cut_the_demo.js'), '--check'], { stdio: 'pipe' }); demoCut = 0; } catch (e) { demoCut = 1; }
  ok('W2   the demo is exactly the alpha\'s cut', demoCut === 0);
}

/* ---------------- W3 THE RAFT'S ANSWER, in a box ---------------- */
function raftBox() {
  const SRC = fs.readFileSync(path.join(ROOT, 'slices/bohemia_rain_raft.js'), 'utf8');
  const wx = { raining: false, flow: 0 };
  const box = { console, performance: { now: () => 0 }, setTimeout: () => 0, requestAnimationFrame: () => 0, localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    fetch: () => Promise.reject(new Error('no')), XMLHttpRequest: function () { this.open = () => {}; this.send = () => {}; }, Image: function () {},
    BohemiaWeather: { flow: () => wx.flow, at: () => ({ raining: wx.raining }) }, BOH_ONE_SEED: () => 1, T: { day: 3, min: 600 } };
  box.window = box; vm.createContext(box);
  try { vm.runInContext(SRC, box, { filename: 'bohemia_rain_raft.js' }); } catch (e) { ok('W3 the raft module loads in a box', false, e.message); return; }
  const RR = box.BohemiaRainRaft;
  ok('W3 the raft module answers the ear (heard())', !!(RR && typeof RR.heard === 'function'));
  if (!RR || !RR.heard) return;
  const dry = RR.heard(); wx.raining = true; wx.flow = 1; const wet = RR.heard();
  wx.raining = false; wx.flow = 0.37; const drain = RR.heard();
  RR.ride = { kind: 'raft', path: [[0, 0, 1], [1, 0, 1], [2, 0, 0], [3, 0, 0]], i: 1, held: false }; RR.rides = 4; const open = RR.heard();
  RR.ride.i = 2; const under = RR.heard();
  RR.ride = { kind: 'boat', path: [[0, 0, 1], [1, 0, 1]], i: 1, held: false }; RR.rides = 5; const boat = RR.heard(); RR.ride = null;
  ok('W3   dry: no rain, no flow, no ride; raining: flow 1; after it: the flow draining (' + drain.flow + ')',
    !dry.raining && dry.flow === 0 && !dry.ride && wet.raining && wet.flow === 1 && !drain.raining && drain.flow === 0.37);
  ok('W3   a raft in the open wash, the same raft under the street, the boat (never under), each ride counted',
    open.ride && open.ride.kind === 'raft' && !open.ride.under && open.ride.n === 4 && under.ride.under === true && boat.ride.kind === 'boat' && !boat.ride.under && boat.ride.n === 5,
    JSON.stringify([open.ride, under.ride, boat.ride]));
}

/* ---------------- W4 THE RULES on the alpha (the gate the only poster) ---------------- */
async function rules(chromium) {
  const srv = http.createServer((rq, rs) => {
    const rel = decodeURIComponent(rq.url.split('?')[0]).replace(/^\/+/, ''); const f = path.join(ROOT, rel);
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end('no'); }
    rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(rs);
  });
  await new Promise(r => srv.listen(PORT, '127.0.0.1', r));
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })).newPage();
  const errs = [], bad = [];
  p.on('pageerror', e => errs.push(String(e.message)));
  p.on('response', r => { if (r.status() >= 400 && /water_heard/.test(r.url())) bad.push(r.url()); });
  try {
    await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_ALPHA_0_9.html', { waitUntil: 'load' });
    await p.waitForFunction(() => !!window.BOH_WATER && !!window.__MAPDESERT && typeof MUS !== 'undefined', null, { timeout: 30000 });
    await p.evaluate(() => {
      try { MUS.audio(); } catch (e) {}
      window.__PLAY_BEGAN = true;
      document.querySelectorAll('#cityFrame,#mapFrame').forEach(f => { try { f.remove(); } catch (e) {} });
      window.__tabOn = k => document.querySelectorAll('.tab').forEach(x => x.classList.toggle('on', x.dataset.p === k));
      window.__tabOn('run');
      window.__ms = { moving: false, surface: 'road', night: false, settlement: false, stopped: true, water: { raining: false, flow: 0, ride: null } };
      window.__post = setInterval(() => window.postMessage(Object.assign({ type: 'BOHEMIA_MAP_STATE', from: 'map' }, JSON.parse(JSON.stringify(window.__ms))), '*'), 500);
    });
    const st = () => p.evaluate(() => BOH_WATER.state());
    const set = w => p.evaluate(w => { Object.assign(window.__ms.water, w); }, w);
    await sleep(1800);
    const s0 = await st();
    ok('W4 dry and still: the map hears its desert and no water', s0.want && !s0.rain && !s0.wash && !s0.ride, JSON.stringify(s0).slice(0, 200));
    await set({ raining: true, flow: 1 }); await sleep(2600);
    const s1 = await st(), dec1 = await p.evaluate(() => Object.keys(BOH_WATER.buf));
    ok('W4 it rains: the rain, the washes running at full flow, a thunder waiting on the clock', s1.rain === 'rain' && s1.wash === 'wash_far' && Math.abs(s1.washLevel - 0.45) < 1e-6 && s1.thunder, JSON.stringify(s1).slice(0, 220));
    ok('W4   and both recordings loaded and decoded', dec1.includes('rain') && dec1.includes('wash_far'), dec1.join(' '));
    await set({ raining: false, flow: 0.5 }); await sleep(1800);
    const s2 = await st();
    ok('W4 the rain stops, the washes run on at half (their level 0.45 x 0.5)', !s2.rain && s2.wash === 'wash_far' && Math.abs(s2.washLevel - 0.225) < 1e-6, JSON.stringify(s2).slice(0, 200));
    await set({ ride: { kind: 'raft', under: false, held: false, n: 1 } }); await sleep(1800);
    const s3 = await st();
    await set({ ride: { kind: 'raft', under: true, held: false, n: 1 } }); await sleep(1500);
    const s4 = await st();
    await set({ ride: null }); await sleep(1800);
    const s5 = await st();
    const onces = await p.evaluate(() => BOH_WATER.log.filter(x => x.once).map(x => x.once));
    ok('W4 a raft ride: pushed off, rides the open wash, goes under the street, lands (' + onces.join(', ') + ')',
      s3.ride === 'raft_open' && s4.ride === 'raft_under' && !s5.ride && onces.indexOf('raft_off') >= 0 && onces.indexOf('raft_in') > onces.indexOf('raft_off'), [s3.ride, s4.ride, s5.ride].join(' > '));
    await set({ flow: 0, ride: { kind: 'boat', under: false, held: false, n: 2 } }); await sleep(1800);
    const s6 = await st();
    await set({ ride: null }); await sleep(1800);
    const on2 = await p.evaluate(() => BOH_WATER.log.filter(x => x.once).map(x => x.once));
    ok('W4 the boat: pushed off the dock, rows the lake, bumps in; the washes dry went quiet', s6.ride === 'boat' && !s6.wash && on2.indexOf('boat_off') >= 0 && on2.indexOf('boat_in') > on2.indexOf('boat_off'), JSON.stringify(s6).slice(0, 160));
    await set({ raining: true, flow: 1 }); await p.evaluate(() => { window.__ms.settlement = true; }); await sleep(1800);
    const s7 = await st();
    ok('W4 the settlement screen open: no water from the map (the town\'s own bed is the town\'s)', !s7.want && !s7.rain && !s7.wash, JSON.stringify(s7).slice(0, 160));
    await p.evaluate(() => { window.__ms.settlement = false; window.__tabOn('vote'); }); await sleep(1800);
    const s8 = await st();
    ok('W4 another tab (the VOTE tab): silent', !s8.want && !s8.rain, JSON.stringify(s8).slice(0, 160));
    ok('W4 every recording the page asked for was there; nothing threw', !bad.length && !errs.filter(e => /WATER|water_heard/i.test(e)).length, bad.concat(errs).slice(0, 3).join(' | '));
  } finally { await b.close(); srv.close(); }
}

/* ---------------- W5, W6 THE REAL DEMO ---------------- */
async function real() {
  const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const d = await D.open({ keepCards: true, profile: 'phone_portrait', fog: false });
  const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 240)));
  try {
    for (let i = 0; i < 160; i++) { if (await fr.evaluate(() => !!(window.BohemiaRainRaft && BohemiaRainRaft.data && window.BOH_REGION && BOH_REGION.lakePainted === om.seed && window.BohemiaRoadEvents)).catch(() => false)) break; await sleep(500); }
    for (let i = 0; i < 20; i++) { const t = await fr.evaluate(() => !!(window.LOOP && LOOP.frame && LOOP.frame.style.display === 'block')).catch(() => false); if (!t && i > 6) break; if (t) await fr.evaluate(() => loopClose()).catch(() => {}); await sleep(300); }
    await page.evaluate(() => { try { MUS.audio(); } catch (e) {} });
    const shell = () => page.evaluate(() => ({ w: BOH_WATER.state(), water: window.BOH_MAP_STATE && BOH_MAP_STATE.water, ac: MUS.AC && MUS.AC.state }));
    /* dry first: day 1, morning */
    await fr.evaluate(() => { DAY.day = 1; DAY.min = 7 * 60; daySync(); render(); });
    await sleep(2200);
    const r0 = await shell();
    ok('W5 THE REAL DEMO, dry: the map posts its water (no rain, no flow) and none plays', r0.water && r0.water.raining === false && r0.water.flow === 0 && !r0.w.rain && !r0.w.wash, JSON.stringify(r0).slice(0, 240));
    /* the weather's own first rain */
    const l3 = await fr.evaluate(() => { const W = BohemiaWeather, sd = BOH_ONE_SEED() >>> 0, nf = W.nextFlow(sd, 1, 0, 60);
      DAY.day = nf.day; DAY.min = Math.round((nf.t + 0.01) * 1440); daySync();
      const st = BohemiaRainRaft.stops().filter(s => s.kind === 'raft'); city.x = st[0].land[0]; city.y = st[0].land[1]; CITY_GLIDE.tx = null; render();
      return { day: nf.day, raining: BohemiaRainRaft.raining(), flow: BohemiaRainRaft.flow(), n: st.length }; });
    await sleep(3200);
    const r1 = await shell(), dec = await page.evaluate(() => Object.keys(BOH_WATER.buf));
    ok('W5 THE REAL DEMO, the first rain (day ' + l3.day + '): the shell is told and plays the rain and the washes, decoded (' + dec.join(' ') + ')',
      r1.water && r1.water.raining === l3.raining && r1.water.flow === 1 && (l3.raining ? r1.w.rain === 'rain' : true) && r1.w.wash === 'wash_far' && dec.includes('wash_far'), JSON.stringify(r1.w).slice(0, 240));
    /* a real raft ride, the longest */
    const go = await fr.evaluate(() => { const RR = BohemiaRainRaft; RR.data.raft.event_chance = 0; const st = RR.stops().filter(s => s.kind === 'raft');
      /* the route with the most of BOTH: open wash and street over it, so the crossfade is met (the longest under-the-street one in this valley is all under) */
      let best = null; st.forEach(a => st.forEach(b => { if (a === b) return; const r = RR.route(a, b); if (!r) return; const u = r.filter(c => !c[2]).length, o = r.length - u;
        if (!best || Math.min(u, o) > Math.min(best.u, best.n - best.u)) best = { a, b, u, n: r.length }; }));
      city.x = best.a.land[0]; city.y = best.a.land[1]; CITY_GLIDE.tx = null; return { ok: RR.go(best.a.id, best.b.id), under: best.u, cells: best.n, to: best.b.name }; });
    const rides = new Set(); let unders = 0;
    for (let i = 0; i < 120; i++) { const s = await page.evaluate(() => ({ ride: BOH_WATER.state().ride, w: window.BOH_MAP_STATE && BOH_MAP_STATE.water })); if (s.ride) rides.add(s.ride); if (s.w && s.w.ride && s.w.ride.under) unders++;
      const on = await fr.evaluate(() => !!BohemiaRainRaft.ride); if (!on && i > 4) break; await sleep(150); }
    await sleep(1600);
    const o1 = await page.evaluate(() => BOH_WATER.log.filter(x => x.once).map(x => x.once));
    ok('W5 THE REAL DEMO, a raft to ' + go.to + ' (' + go.cells + ' blocks, ' + go.under + ' under the street): pushed off, heard ' + [...rides].join(' then ') + ', landed (' + o1.join(', ') + ')',
      go.ok && go.under > 0 && go.under < go.cells && rides.has('raft_open') && rides.has('raft_under') && o1.indexOf('raft_off') >= 0 && o1.lastIndexOf('raft_in') > o1.indexOf('raft_off'), 'states under ' + unders);
    const r2 = await shell(), town = await fr.evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block'));
    ok('W5   the town that opens on landing takes the sound over: no rain, no washes, no ride from the map', town && !r2.w.want && !r2.w.ride && !r2.w.rain, JSON.stringify(r2.w).slice(0, 200));
    /* the town closed, and the map heard again before the boat leaves (the town opens 650 ms after a landing) */
    for (let i = 0; i < 30; i++) { await fr.evaluate(() => { try { if (LOOP.frame && LOOP.frame.style.display === 'block') loopClose(); } catch (e) {} }); await sleep(300);
      if (await page.evaluate(() => BOH_WATER.state().want)) break; }
    /* a real boat ride */
    const g2 = await fr.evaluate(() => { const RR = BohemiaRainRaft; RR.data.lake.event_chance = 0; const b = RR.stops().find(s => s.name === 'BOULDER BEACH'), e = RR.stops().find(s => s.name === 'ECHO BAY');
      city.x = b.land[0]; city.y = b.land[1]; CITY_GLIDE.tx = null; return { ok: RR.go(b.id, e.id) }; });
    let boat = 0, looks = 0, deaf = 0;
    for (let i = 0; i < 120; i++) { const s = await page.evaluate(() => BOH_WATER.state()); looks++; if (s.ride === 'boat') boat++; if (!s.want) deaf++; const on = await fr.evaluate(() => !!BohemiaRainRaft.ride); if (!on && i > 4) break; await sleep(150); }
    await sleep(1600);
    const o2 = await page.evaluate(() => BOH_WATER.log.filter(x => x.once).map(x => x.once));
    ok('W5 THE REAL DEMO, the boat Boulder Beach to Echo Bay: pushed off, rowed (' + boat + ' looks), bumped in', g2.ok && boat > 3 && o2.indexOf('boat_off') >= 0 && o2.lastIndexOf('boat_in') > o2.indexOf('boat_off'), o2.join(', ') + '; ' + looks + ' looks, ' + deaf + ' with the map not heard');
    /* W6 on the beat */
    const grid = await page.evaluate(() => { const ats = BOH_WATER.log.filter(x => x.at != null).map(x => x.at);
      return { n: ats.length, off: ats.map(a => Math.round((window.__beatNext(a - 0.004) - a) * 1000)).filter(ms => Math.abs(ms) > 2), song: !!(MUS && MUS.playing) }; });
    ok('W6 ON THE BEAT: every loop and moment the real demo started (' + grid.n + ') began on the shell\'s grid' + (grid.song ? ' (a song playing)' : ''), grid.n >= 6 && grid.off.length === 0, JSON.stringify(grid));
    const mine = errs.filter(e => /WATER|water_heard|RainRaft/i.test(e));
    ok('W7 nothing threw on the real demo', mine.length === 0, mine.slice(0, 3).join(' | '));
  } finally { await d.close(); }
}

(async () => {
  files(); onePlace(); raftBox();
  const L = require(path.join(ROOT, 'tools/bohemia_publish_list.js'));
  try { const c = L.compute(), pub = new Set(c.files);
    const want = ['rain', 'raft_under', 'boat_in', 'thunder_3'].map(id => DIR + '/' + id + '.mp3');
    ok('W7 the site publishes the files (the module names their folder) and the module', want.every(f => pub.has(f)) && pub.has(MOD), want.filter(f => !pub.has(f)).join(' '));
  } catch (e) { ok('W7 the publish list ran', false, e.message); }
  if (!ONLY_FILES) {
    let chromium; try { ({ chromium } = require('playwright')); } catch (e) { ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); }
    try { await rules(chromium); } catch (e) { ok('W4 the rules ran', false, String(e && e.stack || e).slice(0, 300)); }
    try { await real(); } catch (e) { ok('W5 the real demo ran', false, String(e && e.stack || e).slice(0, 300)); }
  }
  console.log('\nTHE WATER HEARD: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
