'use strict';
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
/* SCAVENGE FOUR (ask row 1193): the late save with a made man, a camp's lot opened, one spot played on the beat; crops of the man
   searching. node records/scavenge_four/look.js <size> made|stock <outdir> [before] */
const SIZE = process.argv[2] || 'phone_portrait', MADE = process.argv[3] !== 'stock', OUT = process.argv[4] || '.';
const HIRES = [['THE ROAD KNIGHT', 'hedge_knight', 9], ['THE BLADE', 'swordmaster', 8], ['THE GUN FOR HIRE', 'sellsword', 9]];
const cityOf = P => P.frames().find(f => /BOHEMIA_CITY_WORLD/.test(f.url()));
const townOf = P => P.frames().filter(f => /SETTLEMENT_SCREEN/.test(f.url()));
(async () => {
  let arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  if (process.argv[5] === 'before') arm += "window.__SCAV_NO_MADE = true;";   /* the old way, planted: the made man asked as a file (no kit on the page) */
  if (MADE) arm += "try { localStorage.setItem('bohemia.main.v1', JSON.stringify({ look: 'main', made: true, name: 'CHUY', at: 1, parts: { outfit: 'jacket', skin: 'olive', hair: 'buzz', colour: 'black', beard: null, mark: null } })); } catch (e) {}";
  const d = await drive.open({ profile: SIZE, fog: false, engage: false, arm });
  const P = d.page;
  await d.fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
  await d.fr.evaluate(([H]) => {
    localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
    try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
    DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
    loopSettleBats(44000, 'late save');
  }, [HIRES]);
  await P.waitForTimeout(2500);
  const bases = (await cityOf(P).evaluate(() => { const bs = ctBases(); return Object.keys(bs).map(n => ({ n, t: mapTierOf(n), x: bs[n].x, y: bs[n].y })); })).filter(b => b.t === 'camp');
  const b = bases.find(x => x.n === 'Homeless') || bases[0];
  const fr = cityOf(P);
  await fr.evaluate(b => { city.x = b.x; city.y = b.y; loopOpenTown({ name: b.n, x: b.x, y: b.y, tier: b.t }); }, b);
  let sf = null;
  for (let i = 0; i < 160 && !sf; i++) { await P.waitForTimeout(250); for (const x of townOf(P)) if (await x.evaluate(n => { try { const S = BohemiaSettlement; return S.ready() && S.state.place && S.state.place.name === n && !document.getElementById('arrive') && S.picIn(); } catch (e) { return false; } }, b.n).catch(() => false)) sf = x; }
  const fb = await (await sf.frameElement()).boundingBox();
  const tap = async (x, y) => { if (SIZE === 'widescreen') await P.mouse.click(x, y); else await P.touchscreen.tap(x, y); };
  let btn = null;
  for (let k = 0; k < 6 && !btn; k++) { const q = await sf.evaluate(() => BohemiaSettlement.where('lot')); await tap(fb.x + q.x, fb.y + q.y); await P.waitForTimeout(800);
    btn = await sf.evaluate(() => { const e = [...document.querySelectorAll('#sbody .act')].find(x => /Search the lot/.test(x.textContent || '')); if (!e || e.disabled) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }); }
  await tap(fb.x + btn.x, fb.y + btn.y);
  let gf = null, st = null;
  for (let i = 0; i < 300; i++) { try { const h = await sf.$('#scavgame'); gf = h ? await h.contentFrame() : null; } catch (e) { gf = null; }
    st = gf ? await gf.evaluate(() => window.SCAV && SCAV.phase).catch(() => null) : null; if (['play', 'empty', 'failed', 'closed'].includes(st)) break; await P.waitForTimeout(250); }
  console.log('phase', st);
  await P.waitForTimeout(4000);
  const men = await gf.evaluate(() => SCAV.men.map(m => ({ name: m.name, file: m.file, pose: m.pose, drawn: !!(m._drawn && performance.now() - m._drawn.at < 800), sheet: SCAV.sheets[m.file] ? { done: SCAV.sheets[m.file].done, failed: SCAV.sheets[m.file].failed, img: !!SCAV.sheets[m.file].img } : null })));
  console.log(JSON.stringify(men, null, 0));
  await P.screenshot({ path: path.join(OUT, 'board_' + SIZE + (MADE ? '_made' : '_stock') + (process.argv[5] === 'before' ? '_before' : '') + '.png') });
  // send a man via the phone row and sample his move
  const tapRow = async () => { const row = await P.evaluate(() => { const e = [...document.querySelectorAll('#bohphone.on .scv .sr')].find(b => !b.classList.contains('hold') && !b.classList.contains('done')); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, k: e.dataset.k }; }); if (row) await tap(row.x, row.y); return row; };
  const row = await tapRow(); console.log('row', JSON.stringify(row));
  const seen = [];
  (async () => { for (let i = 0; i < 200; i++) { if (await gf.evaluate(() => !!(SCAV.act && SCAV.act.phase === 'phrase'))) break; await P.waitForTimeout(40); }
    const a = (await gf.evaluate(() => SCAV.state())).act, gb = await (await gf.frameElement()).boundingBox(); if (!a) return;
    for (const n of a.notes) { await gf.evaluate(at => new Promise(r => { const f = () => { const dd = at - performance.now(); dd <= 1 ? r() : setTimeout(f, Math.min(dd, 25)); }; f(); }), n.at);
      if (n.type === 'up') { await P.mouse.up().catch(() => {}); continue; }
      if (a.spot.kind === 'car' && n.type === 'down') { await P.mouse.move(gb.x + gb.width * 0.3, gb.y + gb.height * 0.5); await P.mouse.down(); continue; }
      await tap(gb.x + gb.width * 0.3, gb.y + gb.height * 0.5); } })();
  for (let i = 0; i < 90; i++) { const q = await gf.evaluate(() => { const A = SCAV.act; const m = A ? A.man : SCAV.men.find(x => x.pose === 'found' || x.pose === 'carry'); return m ? { n: m.name, pose: m.pose, act: m.act, move: m._drawn && m._drawn.move, kind: m._drawn && m._drawn.kind, phase: A && A.phase, beat: +((performance.now() - SCAV.clk.t0) / SCAV.clk.bm).toFixed(2) } : null; }); seen.push(q); if ([6, 10, 14, 22, 26, 40].includes(i)) { const box = await gf.evaluate(() => { const A = SCAV.act; const m = A ? A.man : SCAV.men.find(x => x.pose === 'found' || x.pose === 'carry'); return m && m._drawn ? { x: m._drawn.x, y: m._drawn.y, w: m._drawn.w, h: m._drawn.h, move: m._drawn.move } : null; }); const gb = await (await gf.frameElement()).boundingBox();
      if (box) await P.screenshot({ path: path.join(OUT, 'man_' + SIZE + '_' + i + '_' + String(box.move).replace(/[^a-zA-Z0-9_]/g, '_') + '.png'), clip: { x: Math.max(0, gb.x + box.x - 60), y: Math.max(0, gb.y + box.y - 60), width: box.w + 120, height: box.h + 100 } }); } await P.waitForTimeout(150); }
  console.log(seen.map(q => q ? [q.n, q.pose, q.phase, q.move, q.kind, q.beat].join(' ') : '-').join('\n'));
  console.log(JSON.stringify(await gf.evaluate(() => ({ made: SCAV.made, refetched: SCAV.refetched, dead: SCAV.deadCuts, err: SCAV.err, celErr: SCAV.celErr, kit: window.__MAN_KIT }))));
  await d.close();
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
