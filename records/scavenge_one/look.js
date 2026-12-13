#!/usr/bin/env node
/* SCAVENGE ONE (12/13/26, VAMILY rule 634(e), screen law 16): play the scavenge game on the real demo (or the alpha) at phone size,
   upright and sideways, and photograph every state. Run: node records/scavenge_one/look.js <before|after> [--alpha] [--shape phone_portrait|phone_landscape]
   Shots land in records/target/scavenge_one/<tag>_<shape>_<n>_<what>.png */
'use strict';
const path = require('path');
const ROOT = path.resolve(__dirname, '../..');
const TAG = process.argv[2] || 'look', ALPHA = process.argv.includes('--alpha');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const SHAPES = arg('--shape', null) ? [arg('--shape')] : ['phone_portrait', 'phone_landscape'];
const OUT = path.join(ROOT, 'records/target/scavenge_one');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
const cityOf = P => P.frames().find(f => /BOHEMIA_CITY_WORLD/.test(f.url())), townOf = P => P.frames().filter(f => /SETTLEMENT_SCREEN/.test(f.url())), gameOf = P => P.frames().find(f => /BOHEMIA_SCAVENGE\.html/.test(f.url()));
(async () => {
  for (const prof of SHAPES) {
    let d = null, n = 0; const short = prof === 'phone_portrait' ? 'upright' : 'sideways';
    const shot = async (P, what) => { const f = path.join(OUT, TAG + '_' + short + '_' + String(++n).padStart(2, '0') + '_' + what + '.png'); await P.screenshot({ path: f, scale: 'css' }); console.log('  shot', path.relative(ROOT, f)); };
    try {
      d = await drive.open({ profile: prof, alpha: ALPHA, keepCards: true, beforeTap: async (pg) => {
        for (let i = 0; i < 400; i++) { if (await pg.evaluate(() => !!window.__LOAD_READY && !!document.getElementById('title')).catch(() => false)) break; await pg.waitForTimeout(250); }
        await pg.waitForTimeout(1500); await throughTheTitle(pg); await pg.waitForTimeout(1800); } });
      const P = d.page; await P.waitForTimeout(3000); await d.clearCards().catch(() => {}); await P.waitForTimeout(1200);
      const bases = await cityOf(P).evaluate(() => { const bs = ctBases(); return Object.keys(bs).map(n => ({ n, t: mapTierOf(n), x: bs[n].x, y: bs[n].y })); });
      const want = arg('--town', 'Homeless'); const b = bases.find(q => q.n === want) || bases.find(q => q.t === 'camp') || bases[0];   /* scavenging is camp ground's (rule 634(c)) */
      await cityOf(P).evaluate(b => { city.x = b.x; city.y = b.y; loopOpenTown({ name: b.n, x: b.x, y: b.y, tier: b.t }); }, b);
      let sf = null; for (let i = 0; i < 160 && !sf; i++) { await P.waitForTimeout(250);
        for (const x of townOf(P)) if (await x.evaluate(n => { try { const S = BohemiaSettlement; return S.ready() && S.state.place && S.state.place.name === n && !document.getElementById('arrive') && S.picIn(); } catch (e) { return false; } }, b.n).catch(() => false)) sf = x;
        if (i === 40) await cityOf(P).evaluate(() => { try { btwFrameRest(); } catch (e) {} }).catch(() => {}); }
      if (!sf) throw new Error('the town did not come up');
      await P.waitForTimeout(800); await shot(P, 'town');
      const fb = await (await sf.frameElement()).boundingBox(); let btn = null;
      for (let k = 0; k < 6 && !btn; k++) { const q = await sf.evaluate(() => BohemiaSettlement.where('lot')).catch(() => null); if (q) await P.touchscreen.tap(fb.x + q.x, fb.y + q.y); await P.waitForTimeout(700);
        btn = await sf.evaluate(() => { if (BohemiaSettlement.state.open !== 'lot') return null; const e = [...document.querySelectorAll('#sbody .act')].find(x => /Search the lot/.test(x.textContent || '')); if (!e || e.disabled) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }).catch(() => null); }
      if (!btn) throw new Error('no Search the lot button');
      await shot(P, 'lot_sheet');
      await P.touchscreen.tap(fb.x + btn.x, fb.y + btn.y);
      await P.waitForTimeout(250); await shot(P, 'opening');
      let gf = null, st = null; for (let i = 0; i < 240; i++) { gf = gameOf(P); st = gf ? await gf.evaluate(() => window.SCAV && SCAV.state ? SCAV.state() : null).catch(() => null) : null; if (st && ['play', 'empty', 'failed'].includes(st.phase)) break; await P.waitForTimeout(250); }
      if (!st || st.phase !== 'play') throw new Error('game did not start: ' + (st ? st.phase + ' ' + st.err + ' ' + JSON.stringify({ t: st.startT, view: st.view, board: st.board }) : 'no page'));
      await P.waitForTimeout(600); await shot(P, 'board');
      const gb = await (await gf.frameElement()).boundingBox();
      console.log('  spots', st.spots.map(s => s.kind + '@' + s.px + ',' + s.py).join(' '), 'board', st.board && st.board.name, st.board && st.board.laid ? 'laid' : 'template');
      /* play two spots: tap the spot, then tap each note on its beat */
      for (let k = 0; k < Math.min(2, st.spots.length); k++) {
        const s = (await gf.evaluate(() => SCAV.state())).spots.filter(q => q.state === 'open')[0]; if (!s) break;
        await P.touchscreen.tap(gb.x + s.px, gb.y + s.py);
        for (let i = 0; i < 200; i++) { if (await gf.evaluate(() => !!(SCAV.act && SCAV.act.phase === 'phrase'))) break; await P.waitForTimeout(40); }
        const a = (await gf.evaluate(() => SCAV.state())).act; if (!a) break;
        let shotMid = false;
        for (const nt of a.notes) {
          await gf.evaluate(at => new Promise(r => { const f = () => { const dd = at - performance.now(); dd <= 1 ? r() : setTimeout(f, Math.min(dd, 30)); }; f(); }), nt.at);
          if (nt.type === 'up') await P.touchscreen.tap(gb.x + gb.width * 0.42, gb.y + gb.height * 0.55).catch(() => {});
          else await P.touchscreen.tap(gb.x + gb.width * 0.42, gb.y + gb.height * 0.55);
          if (!shotMid && nt.i >= 1) { shotMid = true; await shot(P, 'phrase_' + a.kind); }
        }
        for (let i = 0; i < 200; i++) { if (await gf.evaluate(() => !SCAV.act)) break; await P.waitForTimeout(40); }
        await P.waitForTimeout(120); await shot(P, 'found_' + (k + 1));
      }
      const fin = await gf.evaluate(() => SCAV.state().finds.map(f => f.zone + ':' + f.got)); console.log('  finds', fin.join(' '));
      /* LEAVE: the game's own button (before) or the phone's (after) */
      const lv = await gf.evaluate(() => { const e = document.getElementById('leave'); if (!e || e.offsetParent === null) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }).catch(() => null);
      if (lv) await P.touchscreen.tap(gb.x + lv.x, gb.y + lv.y);
      else {
        const go = async () => P.evaluate(() => { const e = document.querySelector('#bohphone .scv .sgo'); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, t: e.textContent }; });
        const pl = await go(); if (pl) await P.touchscreen.tap(pl.x, pl.y); else await gf.evaluate(() => SCAV.finish('left'));
        await P.waitForTimeout(1700); await shot(P, 'the_haul');
        const tk = await go(); console.log('  phone button now', tk && tk.t); if (tk && /TAKE/.test(tk.t)) { await P.touchscreen.tap(tk.x, tk.y); await P.waitForTimeout(450); await shot(P, 'taking'); }
      }
      for (let i = 0; i < 14; i++) { await P.waitForTimeout(250); if (i === 2) await shot(P, 'leaving'); }
      await shot(P, 'back_in_town');
    } catch (e) { console.log('  FAILED', prof, String(e && e.stack || e).slice(0, 600)); }
    finally { if (d) { await d.browser.close().catch(() => {}); try { d.server.close(); } catch (e) {} } }
  }
  /* the shots as small webp (records/target is published) */
  require('child_process').execFileSync('python3', ['-c', "import glob,os\nfrom PIL import Image\nfor f in glob.glob(os.path.join(" + JSON.stringify(OUT) + ",'" + TAG + "_*.png')):\n  Image.open(f).convert('RGB').save(f[:-4]+'.webp','WEBP',quality=78,method=5); os.remove(f)"]);
})();
