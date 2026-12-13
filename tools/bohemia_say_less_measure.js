/* SAY LESS ONE (VAMILY rule 643, Paolo 12/13: 'so much description for nothing a bunch of icons and UI garbage for nothing when in
   doubt allow me to scroll down'). MEASURE FIRST: his late save (day 52, 44,000 batteries, ten killers, tools/bohemia_coordinator_late_save_eyes.js),
   three of his men struck down (a wound each, scars from before, knockdowns that cost), then every screen a settlement opens, in
   towns of every size, his camp: for each, every word on the sheet, every box, every button, every picture, every line cut with '...',
   the smallest letter, what scrolls and what is lost off the glass; and a picture.
     node tools/bohemia_say_less_measure.js <profile> <outdir> [towns=6] [only=clinic,hall]
   profiles: phone_portrait (390x844), phone_landscape (844x390), widescreen (1920x1080) -- standing screen law 17.
   Writes <outdir>/<profile>.json and <outdir>/<profile>_<town>_<k>.png (pictures only with --shots or when no gate calls it).
   SAY_LESS_PLANT=1: the old squeeze planted back (the sheet locked, the keeper's line clamped to one line) so the gate can bite.
   Gate: gates/say_less_and_let_him_scroll_gate.js. */
'use strict';
const path = require('path'), fs = require('fs');
const drive = require(path.join(__dirname, 'bohemia_drive_the_demo.js'));
const PROFILE = process.argv[2] || 'phone_portrait', OUT = process.argv[3] || '/tmp/say_less', NTOWN = +(process.argv[4] || 6);
const ONLY = process.argv[5] && process.argv[5] !== '-' ? process.argv[5].split(',') : null;
const SHOTS = process.argv.indexOf('--shots') >= 0 || !process.env.SAY_LESS_GATE, PLANT = !!process.env.SAY_LESS_PLANT;
const PLANT_CSS = '#sheet{overflow:hidden!important}#sheet #sbody>.who .say p{display:-webkit-box!important;-webkit-line-clamp:1!important;-webkit-box-orient:vertical!important;overflow:hidden!important}';
fs.mkdirSync(OUT, { recursive: true });
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];
/* the sheet as he sees it: read in the settlement frame */
const MEASURE = () => {
  const sh = document.getElementById('sheet'); if (!sh || !sh.classList.contains('on')) return null;
  const vis = (el) => { const s = getComputedStyle(el); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0) return false; const b = el.getBoundingClientRect(); return b.width > 1 && b.height > 1; };
  const all = [...sh.querySelectorAll('*')].filter(vis);
  const own = (el) => [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
  const text = (sh.innerText || '').replace(/\n{2,}/g, '\n').trim();
  const words = text.split(/\s+/).filter(w => /[A-Za-z0-9]/.test(w));
  const boxes = all.filter(el => { if (/^(IMG|CANVAS|SVG|BUTTON|B|I|EM|STRONG)$/.test(el.tagName)) return false; const s = getComputedStyle(el), b = el.getBoundingClientRect();
    const bg = (s.backgroundColor !== 'rgba(0, 0, 0, 0)' && s.backgroundColor !== 'transparent') || s.backgroundImage !== 'none';
    const bd = parseFloat(s.borderTopWidth) > 0 && s.borderTopStyle !== 'none' && s.borderTopColor !== 'rgba(0, 0, 0, 0)';
    return (bg || bd || s.boxShadow !== 'none') && b.width >= 24 && b.height >= 14; });
  const buttons = all.filter(el => el.tagName === 'BUTTON' || el.getAttribute('role') === 'button');
  const pics = all.filter(el => /^(IMG|CANVAS|SVG|svg)$/.test(el.tagName));
  const cut = all.filter(el => { const s = getComputedStyle(el); if (!own(el) && !(el.children.length === 0 && (el.innerText || '').trim())) return false;
    const ell = s.textOverflow === 'ellipsis' && el.scrollWidth > el.clientWidth + 1;
    const clamp = (s.webkitLineClamp && s.webkitLineClamp !== 'none') && el.scrollHeight > el.clientHeight + 1;
    const dots = /(\.\.\.|…)$/.test((el.innerText || '').trim());
    return ell || clamp || dots; }).map(el => (el.innerText || '').trim().slice(0, 80));
  const scrollers = [sh, ...all].filter(el => { const s = getComputedStyle(el); return /(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight + 2; })
    .map(el => ({ id: el.id || String(el.className).slice(0, 30), scroll: el.scrollHeight, shown: el.clientHeight }));
  /* words a finger can never reach: off the glass and inside nothing that scrolls */
  const inScroll = (el) => { for (let p = el.parentElement; p; p = p.parentElement) { const s = getComputedStyle(p); if (/(auto|scroll)/.test(s.overflowY) && p.scrollHeight > p.clientHeight + 2) return true; } return false; };
  const lost = all.filter(el => own(el)).filter(el => { const b = el.getBoundingClientRect(); return (b.bottom > innerHeight + 1 || b.top < -1) && !inScroll(el); }).map(el => el.textContent.trim().slice(0, 40));
  const fonts = all.filter(own).map(el => parseFloat(getComputedStyle(el).fontSize));
  const say = sh.querySelector('.say p'); const sayCut = say ? (say.scrollHeight > say.clientHeight + 1 || /(\.\.\.|…)$/.test(say.textContent.trim())) : null;
  const sentences = say ? (say.textContent.trim().match(/[.!?](\s|$)/g) || []).length : 0;
  const r = sh.getBoundingClientRect(), ss = getComputedStyle(sh);
  return { overflowY: ss.overflowY, maxH: ss.maxHeight, scrollH: sh.scrollHeight, clientH: sh.clientHeight, sheetCls: String(sh.className).slice(0, 80), words: words.length, boxes: boxes.length, buttons: buttons.length, pictures: pics.length, cut, scrollers, lost: lost.slice(0, 12), lostN: lost.length,
    minFont: fonts.length ? Math.min(...fonts) : null, keeper: say ? say.textContent.trim() : null, keeperWords: say ? say.textContent.trim().split(/\s+/).length : 0, keeperCut: sayCut, keeperSentences: sentences,
    sheet: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }, text };
};
(async () => {
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: PROFILE, fog: false, engage: false, arm });
  const fr = d.fr, page = d.page, errs = [], out = { profile: PROFILE, at: new Date().toISOString(), places: [] };
  page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const town = () => page.frames().find(f => /BOHEMIA_SETTLEMENT_SCREEN/.test(f.url()));
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    await fr.evaluate(([H]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
      /* three of his men struck down: scars from two old fights, a fresh wound each, knockdowns that cost (his screenshot's shape) */
      const C = window.BohemiaCondition; if (C) {
        const row = (name, id, nm, days) => ({ name, hp: 0, hpMax: 60, down: true, laidUpDays: days, injury: { id, name: nm, days }, armH: 0, armHMax: 0, armB: 0, armBMax: 0 });
        C.afterFight([row('THE ROAD KNIGHT', 'cut_arm', 'Cut Arm', 3), row('THE BLADE', 'broken_nose', 'Broken Nose', 3)], { day: 40 });
        C.afterFight([row('THE ROAD KNIGHT', 'fractured_ribs', 'Fractured Ribs', 3), row('OLD SARGE', 'sprained_ankle', 'Sprained Ankle', 2)], { day: 46 });
        C.afterFight([{ name: 'YOU', main: true, hp: 50, hpMax: 60, armH: 0, armHMax: 0, armB: 0, armBMax: 0 }, row('THE ROAD KNIGHT', 'pierced_chest', 'Pierced Chest', 4), row('THE BLADE', 'cut_leg_muscles', 'Cut Leg Muscles', 6), row('OLD SARGE', 'deep_face_cut', 'Deep Face Cut', 5)], { day: 52 });
      }
    }, [HIRES]);
    await page.waitForTimeout(2000);
    /* towns of every size, nearest first: the start town, then one of each tier the map has */
    const towns = await fr.evaluate((N) => { const bs = ctBases() || {}, out = [], tiers = {}; const st = startTownPick(); if (st) { out.push(st); tiers[st.tier] = 1; }
      const all = Object.keys(bs).map(n => { let t = 'camp'; try { t = mapTierOf(n) || 'camp'; } catch (e) {} return { name: n, x: bs[n].x | 0, y: bs[n].y | 0, tier: t }; });
      all.forEach(t => { if (out.length < N && !tiers[t.tier] && loopIsSettlement(t)) { tiers[t.tier] = 1; out.push(t); } });
      all.forEach(t => { if (out.length < N && !out.some(o => o.name === t.name) && loopIsSettlement(t)) out.push(t); });
      return out; }, NTOWN);
    console.log('towns', JSON.stringify(towns.map(t => t.name + '/' + t.tier)));
    const seen = {};
    for (const t of towns) {
      await fr.evaluate((t) => { try { loopClose(); } catch (e) {} loopOpenTown(t); }, t);
      let ok = false; for (let i = 0; i < 60 && !ok; i++) { await page.waitForTimeout(500); const f = town(); try { ok = !!(f && await f.evaluate((n) => window.BohemiaSettlement && BohemiaSettlement.ready() && BohemiaSettlement.state.place && BohemiaSettlement.state.place.name === n, t.name)); } catch (e) {} }
      if (!ok) { console.log('NOT OPEN', t.name); continue; }
      await page.waitForTimeout(1500);
      const f = town(); const order = await f.evaluate(() => BohemiaSettlement.order());
      console.log(t.name, t.tier, JSON.stringify(order));
      const place = { name: t.name, tier: t.tier, order, sheets: {} };
      for (const k of order) {
        if (k === 'build') continue;
        if (ONLY && ONLY.indexOf(k) < 0) continue;
        try { await f.evaluate((k) => { BohemiaSettlement._hide(); BohemiaSettlement._sheet(k); }, k); } catch (e) { console.log('OPENERR', k, String(e).slice(0, 120)); continue; }
        if (PLANT) await f.evaluate((c) => { if (!document.getElementById('sayless-plant')) { const st = document.createElement('style'); st.id = 'sayless-plant'; st.textContent = c; document.head.appendChild(st); } }, PLANT_CSS);
        await page.waitForTimeout(1200);
        const m = await f.evaluate(MEASURE);
        if (!m) { console.log('no sheet', k); continue; }
        place.sheets[k] = m;
        const shot = PROFILE + '_' + t.name.replace(/[^A-Za-z0-9]+/g, '_') + '_' + k + '.png';
        if (SHOTS && (!seen[k] || k === 'clinic' || k === 'hall')) await d.shot(path.join(OUT, shot));
        seen[k] = (seen[k] | 0) + 1; m.shot = shot;
        console.log('  ', k, 'words', m.words, 'boxes', m.boxes, 'buttons', m.buttons, 'pics', m.pictures, 'cut', m.cut.length, 'lost', m.lostN, 'minFont', m.minFont, 'keeper', m.keeperWords, m.keeperCut ? 'KEEPER CUT' : '');
        await f.evaluate(() => BohemiaSettlement._hide());
      }
      out.places.push(place);
    }
    /* his camp, made where his crew stands (off any town), every tent of it */
    if (!ONLY || ONLY.indexOf('camp') >= 0) {
      await fr.evaluate(() => { try { loopClose(); } catch (e) {} try { campMake(); } catch (e) {} });
      let ok = false; for (let i = 0; i < 60 && !ok; i++) { await page.waitForTimeout(500); const f = town(); try { ok = !!(f && await f.evaluate(() => window.BohemiaSettlement && BohemiaSettlement.state.camp && BohemiaSettlement.ready() && BohemiaSettlement.order().length));   /* the tents come a few seconds after ready() */ } catch (e) {} }
      if (ok) {
        await page.waitForTimeout(2500);
        const f = town(); const order = await f.evaluate(() => BohemiaSettlement.order());
        const place = { name: 'YOUR CAMP', tier: 'camp', camp: true, order, sheets: {} };
        console.log('camp order', JSON.stringify(order));
        if (SHOTS) await d.shot(path.join(OUT, PROFILE + '_CAMP_ground.png'));
        place.ground = await f.evaluate(() => { const out = []; for (const el of document.querySelectorAll('body *')) { if (el.closest('#sheet')) continue; const s = getComputedStyle(el); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0) continue; if (![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue; const b = el.getBoundingClientRect(); if (b.width < 2 || b.bottom < 0 || b.top > innerHeight) continue; out.push(el.textContent.trim().slice(0, 40)); } return out; });
        for (const k of order) {
          if (k === 'build') continue;
          try { await f.evaluate((k) => { BohemiaSettlement._hide(); BohemiaSettlement._sheet(k); }, k); } catch (e) { console.log('  camp', k, 'threw', String(e).slice(0, 200)); continue; }
          if (PLANT) await f.evaluate((c) => { if (!document.getElementById('sayless-plant')) { const st = document.createElement('style'); st.id = 'sayless-plant'; st.textContent = c; document.head.appendChild(st); } }, PLANT_CSS);
          await page.waitForTimeout(1200);
          const m = await f.evaluate(MEASURE); if (!m) { console.log('  camp', k, 'measured nothing'); continue; }
          place.sheets[k] = m; m.shot = PROFILE + '_CAMP_' + k + '.png'; if (SHOTS) await d.shot(path.join(OUT, m.shot));
          console.log('  camp', k, 'words', m.words, 'boxes', m.boxes, 'buttons', m.buttons, 'cut', m.cut.length, 'lost', m.lostN);
          await f.evaluate(() => BohemiaSettlement._hide());
        }
        out.places.push(place);
      } else console.log('NO CAMP');
    }
  } catch (e) { console.log('ERR', String(e).slice(0, 400)); }
  out.errors = errs.slice(0, 10);
  fs.writeFileSync(path.join(OUT, PROFILE + '.json'), JSON.stringify(out, null, 1));
  console.log('errs', JSON.stringify(errs.slice(0, 5)));
  await d.close();
})();
