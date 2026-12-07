#!/usr/bin/env node
/* ==========================================================================
   THE MAN IS PARTS  (CHARACTER TEN, 12/6/26, VAMILY rule 518; Paolo 12/6: 'the character customization is bullshit and dog
   shit. It's terrible')

   THE ROOT IT GUARDS: the chair picked one of 45 men rendered whole, so a 'choice' was somebody else's body. Now the main man is
   parts on one body (tools/bohemia_character_the_kit.py rendered every part as a layer of the one master rig; engine/
   bohemia_man_kit.js lays and tints them in the game). This gate opens the kit in a real browser and holds what 518 asks:
     P1 THE KIT IS WHOLE: every part's sheet, face sheet and table on disk; the rows he picks from (30+ cuts, 10+ beards, 4+ marks,
        8+ skins, 8+ hair colours); the kit framed as the fight's YOU (the pack's own overlap 0.99+ at no shift)
     P2 *** EVERY COMBINATION IS A WHOLE MAN *** (518(a)): every cut, every beard, every mark and 24 dice men put together: his
        fight sheet (25 x 8 cells, 190+ drawn), his eight stills, his map sheet (686 x 1144), his face at rest and in the four
        mouths at 64 and 128; nothing thrown, no part missing
     P3 *** HIS OWN MAN IS YOU ***: the origin's man put together from the base and his own hair stands in the fight's YOU's stand
        cells (the shape his gun sheet was cut to): drawn pixels overlap 0.97+ in all eight facings
     P4 COLOUR BY TINT (518(b)): a darker skin darkens the skin and nothing else, a darker hair the hair and nothing else, and the
        man's outline is the same pixel for pixel (a tint, never a render per colour)
     P5 A PART CHANGES HIS HEAD, NEVER HIS BODY: two cuts give two heads and the same coat and boots below the collar
     P6 SMALL (518(e), rule 512): one made man loads under 2 MB, measured on the HEAVIEST man the shelf can make (the base, the
        biggest cut, beard and mark: HAIR FOUR 12/7, it was one light man); the whole shelf under 10 MB (it was 8: HAIR FOUR's five
        cuts took it past, and CHARACTER ELEVEN wrote that the budget be re-read as what one man loads before the shelf grew: a man
        loads only what he wears, every layer its own file); a page with no made man asks the kit for nothing at all
     P7 THE LEGS ARE PROVEN BY PLANTS: a tint that changes nothing (P4), a kit framed a pixel off (P3), a part with no table (P2),
        an outfit laid on the jacket's own sheets (P8)
     P8 *** THE CLOTHES ARE PARTS *** (CHARACTER ELEVEN, 518(a)): every outfit on the rail (5+) a whole man in every sheet; each
        changes his body below the collar and never his head; each stands where YOU stands (his feet and the top of his head on
        the jacket's rows, the frame YOU's guns were cut to)
     P9 THE MARKS FACES 1 DRAWS ON THE HEAD ITSELF (CHARACTER ELEVEN): the broken nose and the cauliflower ear change his face (100+
        pixels at 128), the clouded eye its one eye (10+), and nothing below his jaw; the clouded eye is never tinted with his skin
   node gates/the_man_is_parts_gate.js
   ========================================================================== */
'use strict';
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.dirname(__dirname);
const KIT = path.join(ROOT, 'slices/man_kit');
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + x + ']' : '')); };
const done = () => { console.log('THE MAN IS PARTS: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };

const K = JSON.parse(fs.readFileSync(path.join(KIT, 'kit.json'), 'utf8'));
/* P1 */
const files = [K.base.file, K.base.face_file, K.tiles.file].concat(...Object.values(K.layers).map(l => [l.file, l.face_file, l.json]));
const missing = files.filter(f => !fs.existsSync(path.join(KIT, f)) || !fs.statSync(path.join(KIT, f)).size);
ok('P1 THE KIT IS WHOLE: every part\'s sheet, face sheet and table on disk (' + files.length + ' files)', !missing.length, missing.slice(0, 5).join(', '));
ok('P1 the rows he picks from: ' + K.rows.hair.length + ' cuts, ' + K.rows.beard.length + ' beards, ' + K.rows.mark.length + ' marks, ' + K.skins.length + ' skins, ' + K.hair_colours.length + ' hair colours',
  K.rows.hair.length >= 30 && K.rows.beard.length >= 10 && K.rows.mark.length >= 4 && K.skins.length >= 8 && K.hair_colours.length >= 8);
ok('P1 the kit is framed as the fight\'s YOU (the pack\'s overlap ' + K.fight.iou + ' at shift ' + K.fight.shift + ')', K.fight.iou >= 0.99 && K.fight.shift[0] === 0 && K.fight.shift[1] === 0);
const bytes = fs.readdirSync(KIT).reduce((s, f) => s + fs.statSync(path.join(KIT, f)).size, 0);

const MIME = { '.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); const f = path.join(ROOT, u);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });

(async () => {
  let chromium; try { ({ chromium } = require('playwright')); } catch (e) { ok('playwright is here to open the kit', false); return done(); }
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const port = srv.address().port, B = 'http://127.0.0.1:' + port;
  const b = await chromium.launch(); const errs = [];
  try {
    /* P6 a page with no made man asks the kit for nothing */
    { const p = await b.newPage(); const asked = [];
      await p.goto(B + '/engine/bohemia_man_kit.js').catch(() => {}); await p.setContent('<html><body></body></html>');
      p.on('request', q => { if (/man_kit\//.test(q.url())) asked.push(q.url()); });
      await p.evaluate(() => { try { localStorage.removeItem('bohemia.main.v1'); } catch (e) {} });
      await p.addScriptTag({ url: B + '/engine/bohemia_man_kit.js' }); await p.waitForTimeout(800);
      const r = await p.evaluate(() => ({ ready: BohemiaManKit.ready(), has: !!window.BohemiaManKit }));
      await p.waitForTimeout(500);
      ok('P6 a page with no made man asks the kit for nothing (' + asked.length + ' requests to man_kit/)', r.has && !r.ready && asked.length === 0, asked.slice(0, 2).join(', '));
      await p.close(); }
    const p = await b.newPage(); p.on('pageerror', e => errs.push(String(e)));
    const loaded = []; p.on('request', q => { if (/man_kit\//.test(q.url())) loaded.push(q.url()); });
    await p.goto(B + '/slices/man_kit/kit.json').catch(() => {}); await p.setContent('<html><body></body></html>');
    await p.addScriptTag({ url: B + '/engine/bohemia_man_kit.js' });
    await p.evaluate((u) => { window.BOHEMIA_MAN_KIT_BASE = u; }, B + '/slices/man_kit/');
    /* every product of one made man, measured in the page */
    const R = await p.evaluate(() => new Promise(res => {
      const MK = BohemiaManKit, out = { men: [], own: null, tint: null, part: null, errs: [] };
      const dataOf = (c) => c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
      const measure = (M) => { const F = M.fight, t = F.meta.t; let drawn = 0; for (let i = 0; i < 200; i++) if (t[i * 6 + 4]) drawn++;
        const st = Object.keys(M.stills).length, fc = ['rest', 'A', 'E', 'O', 'M'].every(k => M.faces[k + '_64'] && M.faces[k + '_128']);
        const fd = dataOf(M.faces.rest_128); let face = 0; for (let i = 3; i < fd.length; i += 4) if (fd[i]) face++;
        return { cells: F.meta.cols * F.meta.rows, drawn, stills: st, map: [M.map.img.width, M.map.img.height], faces: fc, facePx: face }; };
      /* a fight cell of a made man, whole (cw x ch), from his atlas through his table */
      const cellOf = (M, c, r) => { const F = M.fight, t = F.meta.t, i = (r * F.meta.cols + c) * 6, cv = document.createElement('canvas'); cv.width = F.meta.cw; cv.height = F.meta.ch;
        if (t[i + 4]) cv.getContext('2d').drawImage(F.atlas, t[i], t[i + 1], t[i + 4], t[i + 5], t[i + 2], t[i + 3], t[i + 4], t[i + 5]); return dataOf(cv); };
      MK.load(ok => {
        if (!ok) { res({ failed: 'no kit' }); return; }
        const rows = MK.rows(), K = MK.loaded();
        const men = [];
        rows.hair.forEach(h => men.push({ skin: 'tan', hair: h.id, colour: 'brown', beard: null, mark: null }));
        rows.beard.forEach(h => men.push({ skin: 'deep', hair: 'temple_taper', colour: 'black', beard: h.id, mark: null }));
        rows.mark.forEach(h => men.push({ skin: 'pale', hair: 'buzz', colour: 'auburn', beard: 'goatee', mark: h.id }));
        for (let i = 0; i < 24; i++) men.push(MK.random(7919 * i + 17));
        let i = 0;
        const next = () => {
          if (i >= men.length) return own();
          const m = men[i++]; const t0 = performance.now();
          MK.make(m, (ok2) => { const M = MK.made(); out.men.push(Object.assign({ parts: m, ok: ok2, ms: Math.round(performance.now() - t0) }, ok2 && M ? measure(M) : {})); next(); });
        };
        /* P3: his own man in YOU's stand cells; the kit's own stand cells of YOU drawn from YOU's sheet by the page */
        const own = () => MK.make(MK.own(), () => {
          const M = MK.made(), you = new Image(); you.onload = () => {
            const F = K.fight, per = [];
            for (let r = 0; r < 8; r++) { const cv = document.createElement('canvas'); cv.width = F.w; cv.height = F.h; const x = cv.getContext('2d'); x.drawImage(you, 0, r * F.h, F.w, F.h, 0, 0, F.w, F.h);
              const Y = x.getImageData(0, 0, F.w, F.h).data, Mi = cellOf(M, 0, r); let both = 0, any = 0;
              for (let q = 0; q < Y.length; q += 4) {   /* the fight's rim is the one pixel at its own alpha (230): a canvas hands its colour back a shade off */
                const a = Y[q + 3] === 255, b2 = Mi[q + 3] === 255; if (a && b2) both++; if (a || b2) any++; }
              per.push(+(both / Math.max(1, any)).toFixed(4)); }
            out.own = per;
            /* P7 plant: the kit framed a pixel off */
            const keep = K.fight.origin.slice(); K.fight.origin[0] += 1;
            MK.make(MK.own(), () => { const M2 = MK.made(), Mi2 = cellOf(M2, 0, 0), cv = document.createElement('canvas'); cv.width = F.w; cv.height = F.h; const x = cv.getContext('2d'); x.drawImage(you, 0, 0, F.w, F.h, 0, 0, F.w, F.h);
              const Y = x.getImageData(0, 0, F.w, F.h).data; let both = 0, any = 0;
              for (let q = 0; q < Y.length; q += 4) { const a = Y[q + 3] === 255, b2 = Mi2[q + 3] === 255; if (a && b2) both++; if (a || b2) any++; }
              out.ownPlant = +(both / Math.max(1, any)).toFixed(4); K.fight.origin = keep; tint(); }); };
          you.src = window.BOHEMIA_MAN_KIT_BASE.replace(/man_kit\/$/, '') + 'fight_rig/you.webp'; });
        /* P4 + P5: the same man in two skins, two hair colours, two cuts; the stills compared pixel by pixel */
        const still = (p, cb) => MK.make(p, () => { const c = MK.made().stills.S; cb({ w: c.width, h: c.height, d: Array.from(dataOf(c)) }); });
        const lum = (d, i) => 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
        const cmp = (A, B) => { if (A.w !== B.w || A.h !== B.h) return { shape: false };
          let shape = true, top = 0, low = 0, dl = 0, n = 0, rows = {}; for (let q = 0; q < A.d.length; q += 4) { if ((A.d[q + 3] > 0) !== (B.d[q + 3] > 0)) shape = false;
            if (A.d[q + 3] && B.d[q + 3] && (A.d[q] !== B.d[q] || A.d[q + 1] !== B.d[q + 1] || A.d[q + 2] !== B.d[q + 2])) { const y = (q / 4 / A.w) | 0; rows[y] = 1; dl += lum(B.d, q) - lum(A.d, q); n++; } }
          const ys = Object.keys(rows).map(Number); return { shape, n, dl: n ? dl / n : 0, lowest: ys.length ? Math.max(...ys) / A.h : 0, highest: ys.length ? Math.min(...ys) / A.h : 0 }; };
        const tint = () => {
          const base = { skin: 'chalk', hair: 'coil_crown', colour: 'platinum', beard: null, mark: null };
          still(base, (A) => still(Object.assign({}, base, { skin: 'onyx' }), (Bk) => still(Object.assign({}, base, { colour: 'black' }), (Hb) => {
            out.tint = { skin: cmp(A, Bk), hair: cmp(A, Hb) };
            /* P7 plant: a tint that changes nothing (the target colour made the rendered one) */
            const sk = K.skins.find(s => s.id === 'onyx'), was = sk.hex; sk.hex = K.refs.skin;
            still(Object.assign({}, base, { skin: 'onyx' }), (P1) => { out.tintPlant = cmp(A, P1); sk.hex = was;
              still(Object.assign({}, base, { hair: 'temple_taper' }), (T) => still(Object.assign({}, base, { hair: 'wild_mane' }), (W) => { out.part = cmp(T, W);
                /* P7 plant: a part whose sheet is not there: he is never made half */
                const L = K.layers.shag, keep = [L.file, L.face_file]; L.file = 'no_such.webp'; L.face_file = 'no_such_face.webp';
                MK.make({ skin: 'tan', hair: 'shag', colour: 'brown' }, (ok3) => { out.partPlant = { ok: ok3 }; L.file = keep[0]; L.face_file = keep[1]; out.T = window.__MAN_KIT; res(out); });
              }));
            });
          })));
        };
        next();
      });
    }));
    if (R.failed) { ok('the kit loads in a browser', false, R.failed); return; }
    const real = (R.T.errors || []).filter(e => !/no_such/.test(e));   /* the plant's own missing sheet is not the kit's error */
    const men = R.men, bad = men.filter(m => !m.ok || m.cells !== 200 || m.drawn < 190 || m.stills !== 8 || m.map[0] !== 686 || m.map[1] !== 1144 || !m.faces || m.facePx < 4000);
    const ms = men.map(m => m.ms).sort((a, b) => a - b);
    ok('*** P2 EVERY COMBINATION IS A WHOLE MAN *** (' + men.length + ' men: every cut, beard and mark and 24 dice men): his fight sheet, eight stills, map sheet and five faces at two sizes; '
      + 'median ' + ms[ms.length >> 1] + ' ms a man', men.length >= 50 && !bad.length && !real.length, bad.slice(0, 3).map(m => JSON.stringify(m)).join(' | ') + real.slice(0, 2).join(' | '));
    ok('*** P3 HIS OWN MAN IS YOU *** (the base and his own hair in YOU\'s stand cells, all eight facings: ' + R.own.join(', ') + ')', R.own.length === 8 && R.own.every(v => v >= 0.97));
    ok('P7 plant: framed a pixel off, the same check reads ' + R.ownPlant + ' (under 0.97)', R.ownPlant < 0.97);
    const t = R.tint;
    ok('P4 COLOUR BY TINT: a darker skin darkens ' + t.skin.n + ' pixels (by ' + t.skin.dl.toFixed(1) + ') and keeps his outline; black hair darkens ' + t.hair.n + ' pixels (by ' + t.hair.dl.toFixed(1) + '), the outline the same',
      t.skin.shape && t.hair.shape && t.skin.n > 150 && t.skin.dl < -40 && t.hair.n > 60 && t.hair.dl < -40 && t.hair.lowest < 0.35);
    ok('P7 plant: a tint that changes nothing reads ' + R.tintPlant.n + ' pixels changed (P4 asks 150+)', R.tintPlant.n <= 150);
    ok('P5 A PART CHANGES HIS HEAD, NEVER HIS BODY: a taper and a wild mane differ only in the top ' + Math.round(R.part.lowest * 100) + '% of him (' + R.part.n + ' pixels)', R.part.n > 30 && R.part.lowest < 0.45);
    ok('P7 plant: a part whose sheet is not there, and he is not made at all (' + R.partPlant.ok + '), never half a man', R.partPlant.ok === false);
    /* CHARACTER ELEVEN (rule 518(a)): P8 THE CLOTHES ARE PARTS, P9 THE MARKS FACES 1 DRAWS ON THE HEAD ITSELF */
    const O = await p.evaluate(() => new Promise(res => {
      const MK = BohemiaManKit, K = MK.loaded(), out = { outfits: [], marks: [] };
      const make = (m) => new Promise(r => MK.make(m, ok => r(ok ? MK.made() : null)));
      const dataOf = (c) => c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
      /* his standing front in the fight's fixed cell (the stills are trimmed to what is drawn, so two outfits are compared here) */
      const stand = (M) => { const F = M.fight, t = F.meta.t, cv = document.createElement('canvas'); cv.width = F.meta.cw; cv.height = F.meta.ch;
        if (t[4]) cv.getContext('2d').drawImage(F.atlas, t[0], t[1], t[4], t[5], t[2], t[3], t[4], t[5]); return cv; };
      const body = (c) => { const d = dataOf(c); let top = -1, bot = -1; for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) if (d[(y * c.width + x) * 4 + 3]) { if (top < 0) top = y; bot = y; } return { w: c.width, h: c.height, d, top, bot }; };
      const diff = (A, Bb) => { if (A.w !== Bb.w || A.h !== Bb.h) return { n: -1 }; let n = 0, hi = -1; for (let q = 0; q < A.d.length; q += 4) if (A.d[q] !== Bb.d[q] || A.d[q + 1] !== Bb.d[q + 1] || A.d[q + 2] !== Bb.d[q + 2] || A.d[q + 3] !== Bb.d[q + 3]) { n++; const y = (q / 4 / A.w) | 0; if (hi < 0 || y < hi) hi = y; } return { n, at: A.bot > A.top ? (hi - A.top) / (A.bot - A.top) : 0 }; };
      (async () => {
        const head = { skin: 'deep', hair: 'temple_taper', colour: 'black', beard: 'goatee', mark: null };
        const ref = await make(Object.assign({ outfit: K.own.outfit }, head)); const R0 = body(stand(ref)), F0 = body(MK.faceCanvas(128));
        for (const o of (K.outfits || [])) {
          const M = await make(Object.assign({ outfit: o.id }, head)); if (!M) { out.outfits.push({ id: o.id, ok: false }); continue; }
          const t = M.fight.meta.t; let drawn = 0; for (let i = 0; i < 200; i++) if (t[i * 6 + 4]) drawn++;
          const S = body(stand(M)), fc = ['rest', 'A', 'E', 'O', 'M'].every(k => M.faces[k + '_64'] && M.faces[k + '_128']);
          out.outfits.push({ id: o.id, own: !!o.own, ok: true, drawn, stills: Object.keys(M.stills).length, map: [M.map.img.width, M.map.img.height], faces: fc,
            feet: S.bot - R0.bot, top: S.top - R0.top, body: diff(R0, S) });
        }
        /* P8 plant: an outfit laid on the jacket's own sheets changes nothing, and the leg reads it */
        const pl = (K.outfits || []).find(o => !o.own);
        if (pl) { const keep = [pl.file, pl.face_file, pl.t, pl.ft]; pl.file = K.base.file; pl.face_file = K.base.face_file; pl.t = K.base.t; pl.ft = K.base.ft;
          const M = await make(Object.assign({ outfit: pl.id }, head)); out.plant = M ? diff(R0, body(stand(M))).n : null; pl.file = keep[0]; pl.face_file = keep[1]; pl.t = keep[2]; pl.ft = keep[3]; }
        for (const m of ['broken_nose', 'cauliflower_ear', 'clouded_eye']) {
          if (!K.layers[m]) { out.marks.push({ id: m, there: false }); continue; }
          const M = await make(Object.assign({ outfit: K.own.outfit }, head, { mark: m })); if (!M) { out.marks.push({ id: m, there: true, ok: false }); continue; }
          out.marks.push({ id: m, there: true, ok: true, face: diff(F0, body(MK.faceCanvas(128))).n, body: diff(R0, body(stand(M))), tint: K.layers[m].tint });
        }
        res(out);
      })().catch(e => res({ err: String(e && e.stack || e) }));
    }));
    if (O.err) ok('P8 the clothes leg ran', false, O.err.slice(0, 300));
    else {
      const ofs = O.outfits, whole = ofs.filter(o => o.ok && o.drawn >= 190 && o.stills === 8 && o.map[0] === 686 && o.map[1] === 1144 && o.faces);
      ok('*** P8 THE CLOTHES ARE PARTS *** (rule 518(a)): ' + ofs.length + ' outfits on the rail, each a whole man in every sheet (fight ' + ofs.map(o => o.drawn).join('/') + ' cells drawn, eight stills, the map, five faces at two sizes)',
        ofs.length >= 5 && whole.length === ofs.length, JSON.stringify(ofs.filter(o => whole.indexOf(o) < 0)).slice(0, 300));
      const others = ofs.filter(o => o.ok && !o.own);
      ok('P8 AN OUTFIT CHANGES HIS BODY, NEVER HIS HEAD: against his jacket each changes ' + others.map(o => o.id + ' ' + o.body.n + ' px from ' + Math.round(o.body.at * 100) + '% down').join(', '),
        others.length >= 4 && others.every(o => o.body.n > 400 && o.body.at > 0.12));
      ok('P8 EVERY OUTFIT STANDS WHERE YOU STANDS (the frame YOU\'s guns were cut to): his feet ' + others.map(o => o.feet).join('/') + ' rows and the top of his head ' + others.map(o => o.top).join('/') + ' rows off the jacket\'s',
        others.length >= 4 && others.every(o => o.feet === 0 && o.top === 0));
      ok('P7 plant: an outfit laid on the jacket\'s own sheets reads ' + O.plant + ' pixels changed (P8 asks 400+)', O.plant !== null && O.plant <= 400);
      const mk = O.marks;
      ok('*** P9 THE MARKS FACES 1 DRAWS ON THE HEAD ITSELF *** (the broken nose, the cauliflower ear, the clouded eye): each changes his face at 128 (' + mk.map(m => m.id + ' ' + m.face + ' px').join(', ') + ') and nothing below his jaw (' + mk.map(m => m.body && m.body.n > 0 ? Math.round(m.body.at * 100) + '%' : '-').join(', ') + '); the clouded eye is never tinted with his skin (' + (mk[2] && mk[2].tint) + ')',
        mk.every(m => m.there && m.ok && m.face > (m.id === 'clouded_eye' ? 10 : 100) && (m.body.n === 0 || m.body.at < 0.22)) && mk[2].tint === 'none', JSON.stringify(mk));
    }
    const sz = f => (fs.existsSync(path.join(KIT, f)) ? fs.statSync(path.join(KIT, f)).size : 0);
    const lay = l => [K.layers[l].file, K.layers[l].face_file, K.layers[l].json].reduce((s, f) => s + sz(f), 0);
    const heaviest = row => (K.rows[row] || []).filter(l => K.layers[l]).sort((a, b2) => lay(b2) - lay(a))[0];
    const big = ['hair', 'beard', 'mark'].map(heaviest).filter(Boolean);
    const one = sz('base.webp') + sz('base_face.webp') + big.reduce((s, l) => s + lay(l), 0);
    ok('P6 SMALL: the heaviest made man (' + big.join(', ') + ') loads ' + (one / 1e6).toFixed(2) + ' MB (under 2); the whole shelf ' + (bytes / 1e6).toFixed(2) + ' MB (under 10)', bytes < 10e6 && one < 2e6);
    ok('nothing threw in the page', !errs.length, errs.slice(0, 2).join(' | '));
  } catch (e) { ok('the gate ran', false, String(e && e.stack || e).slice(0, 300)); }
  await b.close(); srv.close(); done();
})();
