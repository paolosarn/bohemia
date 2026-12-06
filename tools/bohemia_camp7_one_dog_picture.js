#!/usr/bin/env node
/* ONE DOG, the picture for its VOTE card (CAMP SEVEN, 12/6/26; VAMILY rule 519, the dog's camp side; the gate gates/the_one_dog_gate.js
   walks the same). The demo upright: the Cartel's watch sells the Guard Dog onto YOUR belt and the crew screen opens on you (UI NINE's
   12/6j); DONE; MAKE CAMP: the dog lies beside you. A second dog on DESI's belt: two dogs, each by its own man. DESI falls: his dog comes
   home to the stash and lies by the fire on its own. Panels from the game's own camera. Nothing saved.
   node tools/bohemia_camp7_one_dog_picture.js [--out file.png] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { chromium } = require('playwright');
const arg = (k, dd) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : dd; };
const OUT = path.resolve(ROOT, arg('--out', path.join(require('os').tmpdir(), 'one_dog.png')));
const DIR = path.join(require('os').tmpdir(), 'camp7_dog'); fs.mkdirSync(DIR, { recursive: true });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
let d = null;
/* the camp off a town, made the way his HEAL makes it, read when its set-up has played and the dogs have been read (once a second) */
async function camp() {
  const fr = d.fr;
  await fr.evaluate(() => { try { if (CAMP.on) BohemiaMapCamp.break(); } catch (e) {} try { if (LOOP.open) loopClose(); } catch (e) {} try { HUNT = null; } catch (e) {} }); await sleep(1500);
  await fr.evaluate(D.offTheTown); await sleep(500);
  await fr.evaluate(() => BohemiaMapCamp.make());
  for (let i = 0; i < 120; i++) { const up = await fr.evaluate(() => { const w = LOOP.frame && LOOP.frame.contentWindow, B = w && w.BohemiaCampBoard, C = w && w.BohemiaCampLook; return !!(B && C && B.state().state === 'in' && !(C.state().pitch && C.state().pitch.on)); }); if (up) break; await sleep(500); }
  await sleep(3000);
  return fr.evaluate(() => { const w = LOOP.frame.contentWindow, C = w.BohemiaCampLook, st = C.state(), dn = C.dogNow();
    return { rows: dn.rows, all: (dn.all || []).filter(Boolean).map(q => ({ id: q.id, owner: q.owner, by: q.by, was: q.was, sx: q.sx, sy: q.sy, x: q.x, y: q.y, manH: q.manH, mirror: q.mirror })), vw: w.innerWidth, vh: w.innerHeight, fire: st.fire,
      spots: (st.spots || []).map(q => ({ name: q.name, x: q.x, y: q.y, act: q.act })), men: (st.drawnPos || []).filter(m => m.x != null).map(m => ({ x: m.x, y: m.y, name: m.name })),
      belts: (JSON.parse(localStorage.getItem('bohemia.company.v1') || '[]') || []).map(m => ({ name: m.name, main: !!m.main, belt: m.gear ? (m.gear.belt && (m.gear.belt.id || m.gear.belt)) || null : null })),
      stash: (JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]') || []).filter(i => i && i.kind === 'dog').map(i => ({ id: i.id, was: i.was || null })) }; });
}
const spotOf = (r, name) => r.spots.find(q => String(q.name).toUpperCase() === String(name).toUpperCase()) || null;
const besideHim = (r, dog) => { const sp = spotOf(r, dog.owner), ph = dog.manH || 100; return !!sp && Math.hypot(dog.sx - sp.x, dog.sy - sp.y) <= ph; };
const offFeet = (r, dog) => { const ph = dog.manH || 100; return r.men.every(m => Math.hypot(m.x - dog.sx, m.y - dog.sy) > 0.5 * ph); };
const faces = (r, dog) => r.fire ? (dog.mirror ? dog.sx < r.fire.x : dog.sx >= r.fire.x - 1) : false;

async function buyAtTheWatch() {
  const fr = d.fr;
  /* RE-AIMED by ECONOMY ELEVEN 12/6 (VAMILY rule 550): the dog is bought at THE KENNEL, the only door (it was the watch's, at the stall) */
  const all = await fr.evaluate(() => { const A = townMixAll() || {}, o = {}; for (const n in A) o[n] = A[n].open || []; return o; });
  const nm = Object.keys(all).find(n => (all[n] || []).indexOf('dogs') >= 0);
  if (!nm) return { none: true };
  const r = await fr.evaluate(async (nm) => { try { loopClose(); } catch (e) {} const b = ctBases()[nm]; loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) }); let W = null, h = null;
    for (let i = 0; i < 160; i++) { await new Promise(r => setTimeout(r, 250)); W = LOOP.frame.contentWindow; try { h = W.__THE_DOG_FOR_SALE && W.__THE_DOG_FOR_SALE(); } catch (e) {} if (h && h.place === nm && h.kennel && W.BohemiaDogStall.ready()) break; }
    if (!h || !h.kennel) return { nm, nokennel: true };
    let n = 0; while (!h.dogs.length && n < 20) { h = W.__THE_DOG_FOR_SALE({ day: (h.day | 0) + 3 }); n++; }
    h = W.__THE_DOG_FOR_SALE({ cash: 300, kennel: true }); await new Promise(r => setTimeout(r, 300));
    const btn = W.document.querySelector('#kenneldogs .sb.buy'); if (!btn) return { nm, nobtn: true };
    btn.click(); await new Promise(r => setTimeout(r, 120)); btn.click(); await new Promise(r => setTimeout(r, 800));
    const bb = W.__DOG_BOUGHT; return { nm, man: bb && bb.man, main: !!(bb && bb.main), said: bb && bb.said, id: h.dogs[0] && h.dogs[0].id }; }, nm);
  await sleep(1500); await d.page.screenshot({ path: path.join(DIR, 'crew.png') });
  await sleep(200);
  /* DONE on the crew screen the buy opened on him (his tap) */
  r.crewOpen = await d.page.evaluate(() => { const ws = [window]; document.querySelectorAll('iframe').forEach(f => { try { ws.push(f.contentWindow); f.contentWindow.document.querySelectorAll('iframe').forEach(g => { try { ws.push(g.contentWindow); } catch (e) {} }); } catch (e) {} });
    let n = 0; ws.forEach(w => { try { if (w.BohemiaCrewDoor && w.BohemiaCrewDoor.isOpen()) { w.BohemiaCrewDoor.close(); n++; } } catch (e) {} }); return n; });
  await sleep(1200); await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await sleep(800);
  return r;
}
const putBelt = (name, id) => d.fr.evaluate((a) => { const c = JSON.parse(localStorage.getItem('bohemia.company.v1') || '[]') || []; const m = c.find(x => x && String(x.name).toUpperCase() === a.name); if (!m) return false; m.gear = m.gear || {}; m.gear.belt = a.id; localStorage.setItem('bohemia.company.v1', JSON.stringify(c)); return true; }, { name, id });


(async () => {
  d = await D.open({ profile: 'phone_portrait', fog: true, engage: true });
  const fr = d.fr;
  for (let i = 0; i < 240; i++) { if (await fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !!window.TOWN_MIX && !!TOWN_MIX.data && typeof ctBases === 'function' && !!ctBases() && !!window.BohemiaMapCamp)) break; await sleep(500); }
  const buy = await buyAtTheWatch();
  const c1 = await camp(); await d.page.screenshot({ path: path.join(DIR, 'one.png') });
  const desi = await fr.evaluate(() => { const c = JSON.parse(localStorage.getItem('bohemia.company.v1') || '[]') || []; const m = c.find(x => x && !x.main && !x.dead && String(x.name).toUpperCase() !== 'YOU'); return m ? m.name : null; });
  await putBelt(String(desi).toUpperCase(), 'guard_dog');
  const c2 = await camp(); await d.page.screenshot({ path: path.join(DIR, 'two.png') });
  await fr.evaluate((a) => { const B = window.BohemiaDogBelt || window.parent.BohemiaDogBelt; const r = B.after([{ id: 'guard_dog', owner: a, dead: false }], [{ name: a, dead: true }], 36);
    const c = JSON.parse(localStorage.getItem('bohemia.company.v1') || '[]') || []; c.forEach(m => { if (m && m.name === a) m.dead = true; }); localStorage.setItem('bohemia.company.v1', JSON.stringify(c)); return r; }, desi);   /* the shell marks him dead in the save */
  const c3 = await camp(); await d.page.screenshot({ path: path.join(DIR, 'alone.png') });
  await fr.evaluate(() => { try { if (CAMP.on) BohemiaMapCamp.break(); } catch (e) {} });
  await d.close();
  const br = await chromium.launch(); const p = await br.newPage({ viewport: { width: 1100, height: 900 }, deviceScaleFactor: 1 });
  const esc = (s) => String(s || '').replace(/</g, '&lt;');
  /* a camp panel: cropped round its dogs on the glass (css px of the phone), padded, so every dog is in the picture */
  const crop = (c) => { if (!c || !c.all.length) return ''; const xs = c.all.map(q => q.x), ys = c.all.map(q => q.y), pad = 120, W = 260, H = 470;
    let x0 = Math.max(0, Math.min.apply(null, xs) - pad), x1 = Math.min(c.vw, Math.max.apply(null, xs) + pad), y0 = Math.max(0, Math.min.apply(null, ys) - pad * 1.4), y1 = Math.min(c.vh, Math.max.apply(null, ys) + pad);
    const k = Math.min(W / (x1 - x0), H / (y1 - y0)); return 'width:' + Math.round(c.vw * k) + 'px;left:' + Math.round(-x0 * k + (W - (x1 - x0) * k) / 2) + 'px;top:' + Math.round(-y0 * k + (H - (y1 - y0) * k) / 2) + 'px'; };
  const CROP = { 'one.png': crop(c1), 'two.png': crop(c2), 'alone.png': crop(c3) };
  const shot = (f, cap) => '<figure><div class="c ' + (f === 'crew.png' ? 'full' : 'zoom') + '"><img style="' + (CROP[f] || '') + '" src="data:image/png;base64,' + fs.readFileSync(path.join(DIR, f)).toString('base64') + '"></div><figcaption>' + cap + '</figcaption></figure>';
  const who = (c) => c.all.map(q => q.owner ? q.owner + '\'s dog, beside ' + q.owner : 'a dog by nobody (it was ' + q.was + '\'s)').join('; ');
  await p.setContent('<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#16130f;color:#e8dcc4;font:13px ui-monospace,Menlo,monospace;padding:16px;width:1100px;box-sizing:border-box}' +
    'h1{font-size:24px;color:#f0e2c2;letter-spacing:2px;margin:0 0 4px}p{margin:0 0 12px;color:#bfae8e}.row{display:flex;gap:12px}figure{margin:0;flex:1}' +
    '.c{border:2px solid #3a2f22;height:470px;overflow:hidden;position:relative}.c img{display:block;position:absolute}.c.full img{width:100%;top:-60px;left:0}.c.zoom img{width:150%;left:-4%;top:-60px;image-rendering:pixelated}figcaption{margin-top:7px;color:#f0b44c;line-height:1.35}</style>' +
    '<h1>ONE DOG</h1><p>The dog you buy is the dog on that man\'s belt and the dog at your fire. At camp each dog lies beside the man who carries it. A dog whose man died waits in your stash and lies by the fire on its own.</p>' +
    '<div class="row">' + shot('crew.png', 'THE BUY: "' + esc(buy.said) + '" The crew screen opens on him: BELT (DOG).') +
    shot('one.png', 'MAKE CAMP: ' + esc(who(c1)) + '.') + shot('two.png', 'A SECOND DOG ON ' + esc(String(desi).toUpperCase()) + '\'S BELT: ' + esc(who(c2)) + '.') +
    shot('alone.png', String(desi).toUpperCase() + ' FELL: ' + esc(who(c3)) + '.') + '</div>');
  await p.waitForTimeout(300); const h = await p.evaluate(() => document.body.scrollHeight); await p.setViewportSize({ width: 1100, height: h });
  await p.screenshot({ path: OUT, fullPage: true }); console.log('wrote ' + OUT + ' ' + JSON.stringify({ buy, c1: c1.all, c2: c2.all, c3: c3.all }));
  await br.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
