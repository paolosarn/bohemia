#!/usr/bin/env node
/* THE TOWNS GET A LITTLE CYBERPUNK (NEON ONE 12/15/26, VAMILY rule 651, ask row 1189).
   Paolo 12/15: 'give like the buildings like cyberpunk like accessories... That would make sense in our world... I don't want it to look
   like steampunk shit, but like, you know, Cyberpunk 2077... 1 or 2 building accessories or like... floor accessories... each different
   main settlement'.
   A  THE PIECES (slices/neon_pieces/neon_pieces.json): every main town (the faction seats of settlement_ground.json; Custom is his own
      place, YOUR PLACE's) carries one or two pieces; each has its two pictures, a name, a reason, its faction's own colour (the
      wardrobe's hex, BOHEMIA_FACTION_COLOURS) painted on it, and a place on its town's side-on and upright pictures, inside them.
   S  NEVER STEAMPUNK (rule 651(c)): no gear, cog, show pipe, valve wheel, gauge, rivet band, clockwork, nothing Victorian in any part or
      material; no metal whose colour reads as brass, bronze or copper; and in the pictures themselves, under a hair of brass-coloured
      pixels. *** PLANTED RED *** a piece with a brass gear (the same checks, fed a plant) must fail both the material and the pixel test.
   B  ON THE GLASS (the real town screen, three glasses: a phone upright 390x844, on its side 844x390, a laptop 1920x1080, standing
      screen law 17; by day and by night): every main town draws every piece its picture carries, each with its live parts moving
      (__NEON), and the glass with the pieces differs from the glass with BohemiaNeonPieces.on = false where each piece stands.
   C  the record, the tool, the stamp, the suite.
   Run: node gates/the_towns_get_a_little_cyberpunk_gate.js [--quick] (quick: one glass) */
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.resolve(__dirname, '..'), QUICK = process.argv.includes('--quick');
const read = p => { try { return fs.readFileSync(path.join(ROOT, p), 'utf8'); } catch (e) { return ''; } };
const json = p => { try { return JSON.parse(read(p)); } catch (e) { return null; } };
let pass = 0, fail = 0;
const ok = (what, c, why) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + what + (why !== undefined && why !== '' ? '  [' + why + ']' : '')); };

const D = json('slices/neon_pieces/neon_pieces.json'), G = json('slices/settlement_ground_towns/settlement_ground.json');
const CW = read('slices/BOHEMIA_CITY_WORLD.html'), m = CW.match(/window\.BOHEMIA_FACTION_COLOURS=(\{.*?\});\n/);
const FC = m ? JSON.parse(m[1]).factions : {};
const MAIN = G ? Object.keys(G.towns).filter(n => n !== 'Custom') : [];

function hsv(r, g, b) { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; let h = 0;
  if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h = (h * 60 + 360) % 360; return [h, mx ? d / mx : 0, mx]; }
const toS = x => Math.round(255 * (x <= 0.0031308 ? x * 12.92 : 1.055 * Math.pow(x, 1 / 2.4) - 0.055));
const hexRgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const hueOff = (a, b) => Math.abs(((a - b) + 540) % 360 - 180);

/* THE STEAMPUNK TEST: one function, the real pieces and the plant go through the same door */
const BANNED = /gear|cog|brass|bronze|copper|valve|gauge|rivet|steam|clockwork|victorian|filigree|pipe_show|show_pipe|dial/i;
function steampunk(P) {
  const why = [];
  (P.parts || []).forEach(n => { if (BANNED.test(n)) why.push('part ' + n); });
  (P.materials || []).forEach(M => {
    if (BANNED.test(M.name)) why.push('material ' + M.name);
    const c = M.rgb.map(toS), h = hsv(c[0], c[1], c[2]);
    if (M.metal >= 0.3 && h[0] >= 20 && h[0] <= 60 && h[1] >= 0.3 && h[2] >= 0.25) why.push('brass-coloured metal ' + M.name);
  });
  return why;
}
/* the pixel half, in the browser: opaque pixels of a day picture whose colour is brass's (warm yellow, saturated, bright) */
const BRASS_MAX = 0.015;

console.log('\nA  the pieces');
ok('A1 the pieces file loads, cites rule 651, ships draft', !!D && /651/.test(D.rule || '') && D.draft === true);
ok('A2 the wardrobe\'s colours are read (BOHEMIA_FACTION_COLOURS)', Object.keys(FC).length >= 13);
const per = {}; MAIN.forEach(t => { per[t] = (D && D.towns && D.towns[t]) || []; });
ok('A3 every main town (' + MAIN.length + ') carries one or two pieces of its own', MAIN.length === 13 && MAIN.every(t => per[t].length >= 1 && per[t].length <= 2),
  MAIN.filter(t => !(per[t].length >= 1 && per[t].length <= 2)).join(', '));
const P = D ? Object.keys(D.pieces).map(k => Object.assign({ id: k }, D.pieces[k])) : [];
ok('A4 every piece has its day and night pictures on disk, a name and a reason that says why it is in that town',
  P.length >= 13 && P.every(p => ['day', 'night'].every(w => p.files && fs.existsSync(path.join(ROOT, 'slices/neon_pieces', p.files[w]))) && (p.name || '').length > 3 && (p.why || '').length >= 60 && /^(wall|roof|ground)$/.test(p.mount)),
  P.filter(p => !(p.why || '').length).map(p => p.id).join(','));
ok('A5 every piece wears its faction\'s own colour (COLOUR IS TERRITORY): the wardrobe\'s hex', P.every(p => FC[p.town] && p.colour === FC[p.town].hex), P.filter(p => !(FC[p.town] && p.colour === FC[p.town].hex)).map(p => p.id).join(','));
const paintOK = p => {
  const F = FC[p.town]; if (!F) return false; const fh = hexRgb(F.hex), fv = hsv(fh[0], fh[1], fh[2]);
  const M = (p.materials || []).filter(x => /^paint_|^crate_/.test(x.name)); if (!M.length) return /church|colorful|homeless/.test(p.id);   /* the light is the colour: the church's gold cross, the hall's green tube, the grate's teal */
  return M.some(x => { const c = x.rgb.map(toS), h = hsv(c[0], c[1], c[2]); return F.drab ? h[1] < 0.3 : hueOff(h[0], fv[0]) <= 25; });
};
ok('A6 the paint on each piece is its faction\'s hue (a drab faction\'s paint stays drab); where a piece is light, its light is the colour', P.every(paintOK), P.filter(p => !paintOK(p)).map(p => p.id).join(','));
const lights = { church_screen: [248, 213, 101], colorful_neon: [126, 224, 90], homeless_grate: [40, 255, 210] };
ok('A7 the pieces whose colour is their light carry it (the church\'s gold cross, the hall\'s green tube; the grate\'s teal is the Network\'s, under them)',
  Object.keys(lights).every(id => { const q = P.find(p => p.id === id); return q && JSON.stringify([].concat(q.screens || [], q.neon || [], q.glows || [])).indexOf(JSON.stringify(lights[id]).slice(1, -1)) >= 0; }));
const placed = p => { const t = G && G.towns[p.town]; if (!t) return false; return ['wide', 'tall'].every(c => { const a = p.at && p.at[t[c].src]; return a && a[0] >= 0 && a[1] >= 0 && a[0] <= t[c].px[0] && a[1] <= t[c].px[1]; }); };
ok('A8 every piece stands on its town\'s side-on and upright pictures, inside them', P.every(placed), P.filter(p => !placed(p)).map(p => p.id).join(','));
const wordsOK = P.every(p => (p.screens || []).every(s => !s.words || (D.words.en[s.words] || '').length > 0));
ok('A9 what a screen spells comes from the words by id (rule 644), never baked into a picture', wordsOK && Object.keys(D.words.en).every(k => /^neon\./.test(k)));

console.log('\nS  never steampunk');
const bad = P.map(p => [p.id, steampunk(p)]).filter(x => x[1].length);
ok('S1 no part or material is a gear, a cog, a show pipe, a valve, a gauge, clockwork or Victorian; no metal reads as brass, bronze or copper', P.length > 0 && bad.length === 0, bad.map(x => x[0] + ': ' + x[1].join('/')).join('; '));
const PLANT = { id: 'plant', parts: ['gear', 'frame'], materials: [{ name: 'gear_metal', rgb: [0.46, 0.38, 0.06], metal: 0.9, emit: false }] };
ok('S2 *** PLANTED RED *** a piece with a brass gear fails the same test', steampunk(PLANT).length >= 2, steampunk(PLANT).join('/'));

console.log('\nB  on the glass');
/* the town screen on its own page holds the phone upright and the laptop the way the game does; on a phone on its side it frames only the
   street (its own top bar and sheet), so the sideways glass is measured IN THE GAME (the demo, the town opened off the map) */
const GLASS = QUICK ? [['laptop', 1920, 1080]] : [['upright', 390, 844], ['laptop', 1920, 1080]];
const GAME_GLASS = QUICK ? [] : [['sideways', 'phone_landscape']];
let live = null;
if (process.env.NEON_NO_LIVE) ok('B skipped (NEON_NO_LIVE)', true);
else {
  const src = `
const { chromium } = require('/opt/node22/lib/node_modules/playwright'); const cp = require('child_process');
(async () => {
  const PORT = 8700 + Math.floor(Math.random() * 200); const srv = cp.spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: ${JSON.stringify(ROOT)}, stdio: 'ignore' });
  await new Promise(r => setTimeout(r, 1000)); const b = await chromium.launch(); const out = { glass: {}, errors: [], brass: null };
  try {
    for (const [gn, W, H] of ${JSON.stringify(GLASS)}) {
      const p = await b.newPage({ viewport: { width: W, height: H } }); p.on('pageerror', e => out.errors.push(gn + ': ' + String(e).slice(0, 160)));
      await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html?place=Caravans&tier=fortress');
      await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready() && window.BohemiaNeonPieces && BohemiaNeonPieces.data, { timeout: 90000 });
      if (!out.brass) out.brass = await p.evaluate(async (MAX) => {   /* S3 the pixel half, and its plant */
        const D = BohemiaNeonPieces.data, res = {};
        const load = f => new Promise(r => { const im = new Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = 'neon_pieces/' + f; });
        const share = (g, w, h) => { const a = g.getImageData(0, 0, w, h).data; let n = 0, br = 0;
          for (let i = 0; i < a.length; i += 4) { if (a[i + 3] < 128) continue; n++; const r = a[i] / 255, gg = a[i + 1] / 255, bb = a[i + 2] / 255, mx = Math.max(r, gg, bb), mn = Math.min(r, gg, bb), d = mx - mn;
            let hh = 0; if (d) hh = mx === r ? ((gg - bb) / d) % 6 : mx === gg ? (bb - r) / d + 2 : (r - gg) / d + 4; hh = (hh * 60 + 360) % 360;
            if (hh >= 36 && hh <= 56 && d / mx >= 0.45 && mx >= 0.5) br++; } return n ? br / n : 0; };
        for (const id in D.pieces) { const im = await load(D.pieces[id].files.day); if (!im) { res[id] = -1; continue; }
          const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0); res[id] = share(g, c.width, c.height); }
        /* the plant: the first piece with a brass gear laid over it, teeth and all */
        const k0 = Object.keys(D.pieces)[0], im = await load(D.pieces[k0].files.day), c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0);
        const R = Math.min(c.width, c.height) * 0.3, X = c.width / 2, Y = c.height / 2; g.fillStyle = 'rgb(181,150,40)'; g.beginPath();
        for (let t = 0; t < 24; t++) { const a = t / 24 * Math.PI * 2, rr = t % 2 ? R : R * 1.18; g.lineTo(X + Math.cos(a) * rr, Y + Math.sin(a) * rr); } g.closePath(); g.fill();
        g.fillStyle = 'rgb(214,182,70)'; g.beginPath(); g.arc(X - R * 0.2, Y - R * 0.2, R * 0.35, 0, 7); g.fill();
        return { res: res, plant: share(g, c.width, c.height), max: MAX };
      }, ${BRASS_MAX});
      const G = {};
      for (const night of [false, true]) {
        for (const t of ${JSON.stringify(MAIN)}) {
          const tier = ${JSON.stringify(Object.fromEntries(MAIN.map(t => [t, G.towns[t].tier])))}[t], slug = ${JSON.stringify(Object.fromEntries(MAIN.map(t => [t, G.towns[t].src.split('.')[0]])))}[t];
          await p.evaluate(a => BohemiaSettlement.open({ place: { name: a[0], tier: a[1] || 'town' }, traits: [], arrival: false, night: a[2] }), [t, tier, night]);
          let r = null;
          for (let k = 0; k < 40; k++) { await p.waitForTimeout(250);
            r = await p.evaluate((slug) => { const N = window.__NEON; if (!N || !N.src || N.src.indexOf(slug) !== 0 || Date.now() - N.at > 1500) return null;   /* this town's picture, drawn this second */
              const want = BohemiaNeonPieces.list(N.src); return { src: N.src, night: N.night, want: want, drew: N.drew, live: N.live }; }, slug);
            if (r && r.night === night && r.want.every(id => r.drew.indexOf(id) >= 0)) break; }
          /* the pieces are on the glass: the same frame with them and without them */
          if (r && r.drew.length) r.diff = await p.evaluate(async () => {
            const cv = document.querySelector('#scene canvas') || document.querySelector('canvas'); if (!cv) return -1;
            const raf = () => new Promise(f => requestAnimationFrame(() => f())); const grab = () => cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data;
            window.__TOWN_WATCHED_ON_FRAMES = false; await raf(); await raf(); const a = grab(); BohemiaNeonPieces.on = false; await raf(); await raf(); await raf(); const b0 = grab(); BohemiaNeonPieces.on = true; await raf(); await raf();
            let n = 0; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b0[i]) + Math.abs(a[i + 1] - b0[i + 1]) + Math.abs(a[i + 2] - b0[i + 2]) > 30) n++; return n; });
          G[t + (night ? ':night' : ':day')] = r;
        }
      }
      out.glass[gn] = G; await p.close();
    }
  } catch (e) { out.fail = String(e).slice(0, 300); } finally { await b.close(); srv.kill(); }
  console.log(JSON.stringify(out));
})();`;
  const tmp = path.join(require('os').tmpdir(), 'neon_live_' + process.pid + '.js'); fs.writeFileSync(tmp, src);
  try { live = JSON.parse(cp.execFileSync('node', [tmp], { cwd: ROOT, timeout: 900000, maxBuffer: 1 << 26 }).toString().trim().split('\n').pop()); }
  catch (e) { live = { fail: String(e).slice(0, 300) }; }
  try { fs.unlinkSync(tmp); } catch (e) {}
  const L = live || {};
  /* the sideways phone, in the game */
  for (const [gn, prof] of GAME_GLASS) {
    const gsrc = `
const path = require('path'); const drive = require(${JSON.stringify(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'))});
(async () => { const out = { G: {}, errors: [] }; let d = null;
  try {
    d = await drive.open({ profile: ${JSON.stringify(prof)}, fog: false, engage: false });
    const fr = d.fr, page = d.page; page.on('pageerror', e => out.errors.push(String(e).slice(0, 160)));
    await fr.waitForFunction(() => typeof loopOpenTown === 'function' && typeof ctBases === 'function' && ctBases(), null, { timeout: 180000 });
    const sf = () => page.frames().find(f => /SETTLEMENT_SCREEN/.test(f.url()));
    for (const night of [false, true]) for (const t of ${JSON.stringify(MAIN)}) {
      const slug = ${JSON.stringify(Object.fromEntries(MAIN.map(t => [t, G.towns[t].src.split('.')[0]])))}[t];
      await fr.evaluate(n => { try { loopClose(); } catch (e) {} const b = ctBases()[n]; loopOpenTown({ name: n, x: b.x | 0, y: b.y | 0, tier: mapTierOf(n), blocks: 0 }); }, t);
      let r = null;
      for (let k = 0; k < 60; k++) { await page.waitForTimeout(250); const f = sf(); if (!f) continue;
        if (night && k === 8) await f.evaluate(() => { try { BohemiaSettlement.open({ night: true }); } catch (e) {} });
        r = await f.evaluate(slug => { const N = window.__NEON; if (!N || !N.src || N.src.indexOf(slug) !== 0 || Date.now() - N.at > 1500) return null;
          return { src: N.src, night: N.night, want: BohemiaNeonPieces.list(N.src), drew: N.drew, live: N.live }; }, slug).catch(() => null);
        if (r && r.night === night && r.want.every(id => r.drew.indexOf(id) >= 0)) break; }
      if (r && r.drew.length) r.diff = await sf().evaluate(async () => {
        const cv = document.querySelector('#scene canvas') || document.querySelector('canvas'); if (!cv) return -1;
        const raf = () => new Promise(f => requestAnimationFrame(() => f())); const grab = () => cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data;
        await raf(); await raf(); const a = grab(); BohemiaNeonPieces.on = false; await raf(); await raf(); await raf(); const b0 = grab(); BohemiaNeonPieces.on = true; await raf();
        let n = 0; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b0[i]) + Math.abs(a[i + 1] - b0[i + 1]) + Math.abs(a[i + 2] - b0[i + 2]) > 30) n++; return n; }).catch(() => -2);
      out.G[t + (night ? ':night' : ':day')] = r;
    }
  } catch (e) { out.fail = String(e).slice(0, 300); } finally { try { await d.close(); } catch (e) {} }
  console.log(JSON.stringify(out));
})();`;
    const tmp2 = path.join(require('os').tmpdir(), 'neon_game_' + process.pid + '.js'); fs.writeFileSync(tmp2, gsrc);
    let gl = null;
    try { gl = JSON.parse(cp.execFileSync('node', [tmp2], { cwd: ROOT, timeout: 1200000, maxBuffer: 1 << 26 }).toString().trim().split('\n').pop()); }
    catch (e) { gl = { fail: String(e).slice(0, 300) }; }
    try { fs.unlinkSync(tmp2); } catch (e) {}
    L.glass = L.glass || {}; L.glass[gn + ' (in the game)'] = gl && gl.G; L.errors = (L.errors || []).concat((gl && gl.errors) || []);
    if (gl && gl.fail) L.fail = (L.fail || '') + ' ' + gn + ': ' + gl.fail;
    GLASS.push([gn + ' (in the game)']);
  }
  ok('B0 the town screen ran on every glass (the phone upright and the laptop on its own page, the phone on its side in the game)', !L.fail && GLASS.every(g => L.glass && L.glass[g[0]]), L.fail);
  GLASS.forEach(([gn]) => {
    const Gx = (L.glass && L.glass[gn]) || {};
    ['day', 'night'].forEach(w => {
      const miss = MAIN.filter(t => { const r = Gx[t + ':' + w]; return !r || !r.want.length || r.night !== (w === 'night') || !r.want.every(id => r.drew.indexOf(id) >= 0 && r.live[id] > 0); });
      ok('B1 ' + gn + ' by ' + w + ': every main town draws every piece its picture carries, live (' + (MAIN.length - miss.length) + ' of ' + MAIN.length + ')', miss.length === 0,
        miss.map(t => t + ' ' + JSON.stringify(Gx[t + ':' + w] && { want: Gx[t + ':' + w].want, drew: Gx[t + ':' + w].drew })).join('; ').slice(0, 400));
      const flat = MAIN.filter(t => { const r = Gx[t + ':' + w]; return !r || !(r.diff > 20); });
      ok('B2 ' + gn + ' by ' + w + ': the pieces are on the glass (the frame with them differs from the frame without them)', flat.length === 0, flat.map(t => t + ' ' + (Gx[t + ':' + w] || {}).diff).join(', '));
    });
  });
  const B = L.brass || {};
  const over = Object.keys(B.res || {}).filter(id => !(B.res[id] >= 0 && B.res[id] < BRASS_MAX));
  ok('S3 in the pictures themselves, under ' + (BRASS_MAX * 100) + '% brass-coloured pixels on every piece', !!B.res && Object.keys(B.res).length === P.length && over.length === 0,
    over.map(id => id + ' ' + (B.res[id] * 100).toFixed(2) + '%').join(', ') || ('worst ' + Math.max.apply(null, Object.values(B.res || { a: 0 })).toFixed(4)));
  ok('S4 *** PLANTED RED *** a brass gear laid on a piece fails the pixel test', B.plant > BRASS_MAX, B.plant != null ? (B.plant * 100).toFixed(1) + '%' : 'not run');
  ok('B3 no page error on any glass', !!L.errors && L.errors.length === 0, (L.errors || []).slice(0, 3).join('; '));
}

console.log('\nC  the record, the tool, the screen, the stamp, the suite');
const SC = read('slices/BOHEMIA_SETTLEMENT_SCREEN.html'), NPJ = read('slices/bohemia_neon_pieces.js');
ok('C1 the town screen loads the pieces and draws them after the picture and the trait looks, before the people, and in the turn',
  /<script src="bohemia_neon_pieces\.js"><\/script>/.test(SC) && /drawTraitLooks\(s\);\n  try\{ if\(window\.BohemiaNeonPieces && !S\.camp\) BohemiaNeonPieces\.draw\(cx, view, s, VAR, view\.night\); \}catch\(e\)\{\}/.test(SC)
  && /drawTraitLooks\(s\); if\(window\.BohemiaNeonPieces && !S\.camp\) BohemiaNeonPieces\.draw\(cx, view, s, VAR, view\.night\);/.test(SC));
ok('C2 nothing is drawn until its own picture is in (standing screen law 15)', /if \(!inIm\(im\)\) return false;/.test(NPJ));
ok('C3 the tool that models and renders them is in the repo, at the towns\' camera and pixel', /PPM = 42\.916666666666664/.test(read('tools/bohemia_neon_one_the_towns_get_a_little_cyberpunk_12_15_26.py')) && /TILT = 45\.0/.test(read('tools/bohemia_neon_one_the_towns_get_a_little_cyberpunk_12_15_26.py')));
const REC = read('records/BOHEMIA_NEON_ONE_THE_TOWNS_GET_A_LITTLE_CYBERPUNK_12_15_26.md');
ok('C4 the record: every town, its piece, its reason, the never-steampunk rule, a [bb line and an [analog horror line', REC.length > 3000 && /651/.test(REC) && MAIN.every(t => REC.indexOf(t) >= 0) && /\[bb /.test(REC) && /\[analog horror/.test(REC) && /steampunk/i.test(REC));
ok('C5 the build stamp names it', /A LITTLE CYBERPUNK/.test(read('slices/BOHEMIA_ALPHA_0_9.html')));
ok('C6 this gate is in the suite', /\('THE TOWNS GET A LITTLE CYBERPUNK', \['node', 'gates\/the_towns_get_a_little_cyberpunk_gate\.js'\]/.test(read('gates/bohemia_gates.py')));

console.log('\nTHE TOWNS GET A LITTLE CYBERPUNK GATE: ' + pass + ' ok, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
