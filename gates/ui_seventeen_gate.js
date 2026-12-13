#!/usr/bin/env node
/* ============================================================================
   UI SEVENTEEN: ONE LOOK, THE PHONE IN SIGHT (12/13/26; VAMILY rules 607, 597(f), 565, 238, 609; screen laws 2, 3, 16; SWEEP ONE #10 and
   #11; HUNT ONE #12). Paolo 12/12: 'organize things, clean things up, make the aesthetic of many things very similar... full VHS UI on my
   phone... smaller buttons... old text from past UI updates'. Paolo 12/13: 'these inconsistencies is really breaking my heart.'
   What a machine can see of this round, each leg planted so it is known to bite:
   ON DISK
     S1 THE WORKSHOP'S DOORS: the demo carries no VOTE door ('VOTE ON WHAT IS NEW', #setvote, #votewrap; the 9/20 law: the vote is in the
        alpha only) and the alpha does, inside the __ALPHA_ONLY__ marks the cutter removes; the late game's test door never builds in the
        demo (bohemia_crisis.js door()). Planted: the check run on a copy with the door left in.
     S2 ONE NAME, ONE SPEAKER: the town screen declares campSay once (a second declaration of the name ate every camp sheet's speaker and
        stood an empty YOU card over the camp). Planted: the check on a copy with the old name put back.
   ON THE GLASS (the demo through the door, his iPhone upright 390 x 844 with the island's safe area, and on its side 844 x 390)
     R1 THE TITLE: CONTINUE pressed while the valley loads: its line under it is one line, in the menu's light ink, clear of CONTINUE.
     R2 THE PHONE'S PAGES (the feed, relations, what is next, the main quest, his place): ONE FONT SET (the game's three faces), no word on
        the phone's glass under 8 px, no bone tin or paper (a light, colourless box) on a page.
     R3 THE SETTINGS: no test door and no VOTE door; THE PHONE in sight with the card open, the card clear of it and under the top bar;
        every key drawn no taller than THE KEY (32) and pressed by 44 on the glass; one font set; no bone paper. Planted: a bone key and a
        VOTE line put into the card.
     R4 THE CAMP: with each camp sheet open (the fire, a tent, the cart, the retinue) THE PHONE stays in its corner (never sent away), the
        sheet clear of it, the sheet speaks (its own face and line), and no empty speaker card. Planted: the phone sent away at camp
        (window.__PHONE_AWAY_AT_CAMP, the old way).
   node gates/ui_seventeen_gate.js [--static]
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.dirname(__dirname);
let pass = 0, fail = 0;
const ok = (m, g, why) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (!g && why ? '\n         ' + String(why).slice(0, 600) : '')); };
const done = () => { console.log('\nUI SEVENTEEN: ' + pass + ' ok, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const strip = (s) => s.replace(/<!--[\s\S]*?-->/g, '').replace(/\/\*[\s\S]*?\*\//g, '');
const FONTS = ['BohemiaCasing', 'BohemiaROM', 'BohemiaBody'];   /* THE STANDARD's three faces (label, number, say) */

/* ---------------- ON DISK ---------------- */
const voteDoorIn = (demo) => /id="setvote"/.test(demo) || /id="votewrap"/.test(demo) || /VOTE ON WHAT IS NEW/.test(strip(demo));
const DEMO = read('slices/BOHEMIA_DEMO.html'), ALPHA = read('slices/BOHEMIA_ALPHA_0_9.html'), CUT = read('tools/bohemia_cut_the_demo.js'), CRISIS = read('slices/bohemia_crisis.js');
const ao = ALPHA.match(/<!-- __ALPHA_ONLY__[\s\S]*?<!-- \/__ALPHA_ONLY__ -->/g) || [];
ok('S1 THE DEMO HAS NO VOTE DOOR (the 9/20 law: the vote is in the alpha only)', !voteDoorIn(DEMO));
ok('S1 the alpha keeps it, inside the __ALPHA_ONLY__ marks, and the cutter cuts those marks', ao.some(b => /id="setvote"/.test(b)) && ao.some(b => /id="votewrap"/.test(b)) && /__ALPHA_ONLY__/.test(CUT) && /src = src\.replace\(AO, ''\)/.test(CUT));
ok('S1 the late game\'s test door never builds in the demo (bohemia_crisis.js door())', /function door\(\)[\s\S]{0,900}__BOHEMIA_DEMO_BUILD[\s\S]{0,80}return;/.test(CRISIS));
ok('S1 PLANTED: a demo with the door left in is caught', voteDoorIn(DEMO.replace('</body>', '<div id="setvote" class="setbtn">VOTE ON WHAT IS NEW</div></body>')));
const SETTLE = read('slices/BOHEMIA_SETTLEMENT_SCREEN.html');
const decl = (s, name) => (s.match(new RegExp('^function\\s+' + name + '\\s*\\(', 'gm')) || []).length;
ok('S2 ONE NAME, ONE SPEAKER: campSay is declared once in the town screen (and the sheet\'s own speaker is campSheetSay)', decl(SETTLE, 'campSay') === 1 && decl(SETTLE, 'campSheetSay') === 1, 'campSay ' + decl(SETTLE, 'campSay'));
ok('S2 PLANTED: the old name put back is caught', decl(SETTLE.replace('function campSheetSay(body, line){', 'function campSay(body, line){'), 'campSay') === 2);
if (process.argv.includes('--static')) done();

/* ---------------- ON THE GLASS ---------------- */
/* light, colourless and solid: bone tin and receipt paper (amber, the one thing to do, is saturated and passes) */
const PAPER = `(e) => { const cs = getComputedStyle(e), out = []; const src = (cs.backgroundColor || '') + ' ' + (cs.backgroundImage || '');
  const re = /rgba?\\(([^)]+)\\)/g; let m; while ((m = re.exec(src))) { const v = m[1].split(',').map(x => parseFloat(x)); const a = v.length > 3 ? v[3] : 1; if (a < 0.5) continue;
    const [r, g, b] = v.map(x => x / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, sat = mx === mn ? 0 : (mx - mn) / (1 - Math.abs(2 * l - 1));
    if (l > 0.62 && sat < 0.35) out.push(m[0]); } return out; }`;
const LOOKS = `(scope) => { const PAPER = ${PAPER}; const root = document.querySelector(scope); if (!root) return null; const W = innerWidth, H = innerHeight;
  const vis = (x) => { const r = x.getBoundingClientRect(), st = getComputedStyle(x); return r.width > 1 && r.height > 1 && r.bottom > 0 && r.top < H && st.visibility !== 'hidden' && st.display !== 'none' && +st.opacity > 0.05; };
  const fonts = {}, small = [], paper = [], tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
  while ((n = tw.nextNode())) { const t = (n.textContent || '').trim(); const e = n.parentElement; if (!t || t.length < 2 || !e || !vis(e) || e.closest('[aria-hidden=true]')) continue;
    const cs = getComputedStyle(e), f = cs.fontFamily.split(',')[0].replace(/["']/g, '').trim(); fonts[f] = (fonts[f] || 0) + 1;
    /* in the phone's own pixels: the phone is one size per device and the way it is held (0.9 on its side, rule 238(b)), its words are
       measured before that one scale */
    const px = parseFloat(cs.fontSize); if (px < 7.95) small.push(t.slice(0, 24) + ' ' + px + 'px'); }
  [...root.querySelectorAll('button,[role=button],.act,.setbtn,.co,.tkr,.po,.rel,.gol,.u-row,.slot')].filter(vis).forEach(e => { const p = PAPER(e); if (p.length) paper.push((e.id || e.className || e.tagName).toString().slice(0, 30) + ' ' + p[0]); });
  return { fonts, small, paper }; }`;

(async () => {
  const K = require(path.join(ROOT, 'tools/bohemia_eyes_stranger_kit.js'));
  const OUT = fs.mkdtempSync(path.join(require('os').tmpdir(), 'ui17gate-'));
  const SIDES = { up: { w: 390, h: 844, inset: { top: 59, bottom: 34, left: 0, right: 0 } }, side: { w: 844, h: 390, inset: { top: 0, bottom: 21, left: 59, right: 59 } } };
  let k = null;
  try {
    k = await K.open({ out: OUT, page: 'demo', cpu: 1, world: 'K7QM9X', dpr: 1, vp: { width: 390, height: 844 } });
    const { page, wait, until, city, settle, where, findText, tap } = k;
    const setSide = async (sd) => { const S = SIDES[sd]; await page.setViewportSize({ width: S.w, height: S.h }); try { await k.cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: S.inset }); } catch (e) {} await wait(1600); };

    /* R1 THE TITLE */
    await page.goto('https://paolosarn.github.io/bohemia/slices/BOHEMIA_DEMO.html', { waitUntil: 'load', timeout: 300000 });
    await until(async () => !!(await findText('div,button,span', '^NEW GAME$')), 150000); await wait(1500);
    for (const sd of ['up', 'side']) { await setSide(sd);
      const t = await page.evaluate(() => { const T = window.BOH_TITLE, was = window.__LOAD_READY; window.__LOAD_READY = false; T.save = { day: 34, min: 99 }; if (T.ui) T.ui.paint(T.save); T.act('cont');
        const b = document.querySelector('#title .bm-start [data-k=continue]'); const i = b && b.querySelector('i'), w = b && b.querySelector('b');
        const out = { line: i ? i.textContent : null };
        if (i && w) { const rg = document.createRange(); rg.selectNodeContents(i); const rs = [...rg.getClientRects()].filter(r => r.width > 1); const ri = i.getBoundingClientRect(), rb = w.getBoundingClientRect();
          const c = getComputedStyle(i).color.match(/\d+(\.\d+)?/g).map(Number), lum = (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255;
          const dark = !!document.querySelector('#title .bm-start.cbx-mdark');
          out.lines = new Set(rs.map(r => Math.round(r.top))).size; out.crosses = Math.min(ri.bottom, rb.bottom) - Math.max(ri.top, rb.top) > 1 && Math.min(ri.right, rb.right) - Math.max(ri.left, rb.left) > 1; out.lum = +lum.toFixed(2); out.dark = dark; }
        T.pending = null; T.save = null; window.__LOAD_READY = was; if (T.ui) T.ui.paint(null); return out; });
      ok('R1 THE TITLE (' + sd + '): CONTINUE while the valley loads says it on ONE line, in the menu\'s ink, clear of CONTINUE ' + JSON.stringify(t),
        /loading/.test(t.line || '') && t.lines === 1 && !t.crosses && (t.dark ? t.lum < 0.3 : t.lum > 0.6)); }
    await setSide('up');

    /* into the game */
    const d = await k.door(); ok('the door reaches the first town', !!d.inGame); if (!d.inGame) throw new Error('no game');
    await wait(3000);

    /* R2 THE PHONE'S PAGES */
    for (const sd of ['up', 'side']) { await setSide(sd);
      for (const a of ['feed', 'relations', 'track', 'main', 'home']) {
        await page.evaluate((a) => { try { BohemiaPhone.open(a); } catch (e) {} }, a); await wait(1100);
        const L = await page.evaluate(eval(LOOKS), '#bohphone .page.on');
        const badFont = L ? Object.keys(L.fonts).filter(f => FONTS.indexOf(f) < 0) : ['no page'];
        ok('R2 THE PHONE · ' + a.toUpperCase() + ' (' + sd + '): one font set, nothing under 8 px, no bone tin or paper', !!L && !badFont.length && !L.small.length && !L.paper.length, JSON.stringify(L && { badFont, small: L.small.slice(0, 4), paper: L.paper.slice(0, 3) }));
        if (a === 'feed' && sd === 'up') {   /* PLANTED: the company's card back on bone paper, a 6 px line */
          await page.evaluate(() => { const st = document.createElement('style'); st.id = 'u17plant2'; st.textContent = 'html:not(#a):not(#b):not(#c):not(#d):not(#e) body #bohphone .co{background:#e2dac6!important}html:not(#a):not(#b):not(#c):not(#d):not(#e) body #bohphone .po .w{font-size:6px!important}'; document.head.appendChild(st); }); await wait(300);
          const LP = await page.evaluate(eval(LOOKS), '#bohphone .page.on');
          ok('R2 PLANTED: bone paper and a 6 px line on a page are caught', !!LP && LP.paper.length > 0 && LP.small.length > 0, JSON.stringify(LP && { paper: LP.paper.slice(0, 1), small: LP.small.slice(0, 1) }));
          await page.evaluate(() => { const e = document.getElementById('u17plant2'); if (e) e.remove(); }); await wait(300); }
        await page.evaluate(() => { const b = document.querySelector('#bohphone .page.on .ph'); if (b) b.click(); }); await wait(700);
      } }

    /* R3 THE SETTINGS */
    const SET = `() => { const PAPER = ${PAPER}; const w = document.getElementById('setwrap'), card = document.getElementById('setcard'), z = parseFloat(getComputedStyle(card).getPropertyValue('--ns-z')) || 1;
      const cr = card.getBoundingClientRect(), ph = document.getElementById('bohphone'), pr = ph.getBoundingClientRect(), pcs = getComputedStyle(ph);
      const cross = (a, b) => !!a && !!b && Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1;
      let bar = null; try { const f = document.getElementById('cityFrame'), b = f.contentDocument.getElementById('bmtb'); if (b.getBoundingClientRect().height > 4) { const fr = f.getBoundingClientRect(), r = b.getBoundingClientRect(); bar = { left: fr.left + r.left, top: fr.top + r.top, right: fr.left + r.right, bottom: fr.top + r.bottom }; } } catch (e) {}
      const keys = [...card.querySelectorAll('.setbtn,[role=button],[role=radio],.vb,button')].filter(n => { const r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(n).visibility !== 'hidden'; });
      const fat = [], thin = [], paper = [];
      keys.forEach(n => { const r = n.getBoundingClientRect(), a = getComputedStyle(n, '::after'), ring = a && a.content && a.content !== 'none' && a.position === 'absolute' ? [parseFloat(a.width) * z, parseFloat(a.height) * z] : [0, 0];
        if (r.height > 32 * 1.3 + 1.5) fat.push((n.id || n.textContent).slice(0, 20) + ' ' + Math.round(r.height));
        if (Math.max(r.width, ring[0]) < 44 || Math.max(r.height, ring[1]) < 44) thin.push((n.id || n.textContent).slice(0, 20));
        const p = PAPER(n); if (p.length) paper.push((n.id || n.textContent).slice(0, 20) + ' ' + p[0]); });
      [...card.querySelectorAll('.seth')].forEach(n => { const p = PAPER(n); if (p.length) paper.push('a heading ' + p[0]); });
      const fonts = {}; const tw = document.createTreeWalker(card, NodeFilter.SHOW_TEXT); let n; while ((n = tw.nextNode())) { const e = n.parentElement; if (!e || !(n.textContent || '').trim()) continue; const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden') continue; const f = cs.fontFamily.split(',')[0].replace(/["']/g, '').trim(); fonts[f] = (fonts[f] || 0) + 1; }
      return { on: w.classList.contains('on'), place: w.getAttribute('data-u17-place'), phoneSeen: +pcs.opacity > 0.5 && pcs.display !== 'none', phoneCrossed: cross(cr, pr), barCrossed: cross(cr, bar),
        test: !!document.getElementById('setcrisisgo') || /\\(TEST\\)/.test(card.innerText), vote: !!document.getElementById('setvote') || /VOTE ON WHAT IS NEW/.test(card.innerText), fat, thin, paper, fonts, keys: keys.length }; }`;
    const setOk = (s) => s.on && s.phoneSeen && !s.phoneCrossed && !s.barCrossed && !s.test && !s.vote && !s.fat.length && !s.thin.length && !s.paper.length && Object.keys(s.fonts).every(f => FONTS.indexOf(f) >= 0) && s.keys >= 12;
    for (const sd of ['up', 'side']) { await setSide(sd);
      await page.evaluate(() => { const a = document.querySelector('#bohphone .app[data-app=settings]'); if (a) a.click(); }); await wait(1800);
      const s = await page.evaluate(eval(SET));
      ok('R3 THE SETTINGS (' + sd + '): the phone in sight and clear, under the bar, no test or VOTE door, keys small and pressed by 44, one font set, no bone', setOk(s), JSON.stringify(s));
      if (sd === 'up') {
        await page.evaluate(() => { const st = document.createElement('style'); st.id = 'u17plant'; st.textContent = 'html body #setcard #setmute.setbtn{background:#e2dac6!important;box-shadow:none!important}'; document.head.appendChild(st);
          const v = document.createElement('div'); v.className = 'setbtn'; v.id = 'u17plantvote'; v.textContent = 'VOTE ON WHAT IS NEW'; document.getElementById('setcard').appendChild(v); });
        await wait(400);
        const sp = await page.evaluate(eval(SET));
        ok('R3 PLANTED: a bone key and a VOTE line in the card are caught', !setOk(sp) && sp.vote && sp.paper.length > 0, JSON.stringify({ vote: sp.vote, paper: sp.paper.slice(0, 2) }));
        await page.evaluate(() => { ['u17plant', 'u17plantvote'].forEach(id => { const e = document.getElementById(id); if (e) e.remove(); }); }); await wait(400);
      }
      const x = await findText('#setclose,div,button', '^BACK TO THE GAME$'); if (x) await tap(x); else await page.evaluate(() => { try { BOHEMIA_SETTINGS.close(); } catch (e) {} }); await wait(1000);
    }

    /* R4 THE CAMP */
    await setSide('up');
    const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
    const inTown = async () => city().evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block' && LOOP.open)).catch(() => false);
    for (let i = 0; i < 4 && await inTown(); i++) { const lv = await where(page.mainFrame(), '#bohphone .bpctx .lv'); if (lv) await tap(lv); await until(async () => !(await inTown()), 15000); await wait(2500); }
    await city().evaluate(D.offTheTown).catch(() => null); await wait(1500);
    await page.evaluate(() => { try { BohemiaPhone.press('heal'); } catch (e) {} });
    const camped = await until(async () => { const s = await settle(); if (!s) return false; return s.f.evaluate(() => { try { return !!window.BohemiaCampLook && (BohemiaSettlement.order() || []).some(k => /^(fire|tent|cart)/.test(typeof k === 'string' ? k : '')); } catch (e) { return false; } }).catch(() => false); }, 40000);
    ok('a camp is made on open ground (the fire, the tents, the cart)', !!camped);
    await wait(5000);
    const campRead = async (key) => { const s = await settle(); if (!s) return null;
      const q = await s.f.evaluate((key) => { try { const ks = (BohemiaSettlement.order() || []).filter(x => typeof x === 'string'); const k2 = ks.filter(x => (window.BohemiaCampLook ? BohemiaCampLook.sheetKey(x) : x) === key)[0]; return k2 ? BohemiaSettlement.where(k2) : null; } catch (e) { return null; } }, key).catch(() => null);
      if (!q) return { none: true };
      await tap({ x: s.b.x + q.x, y: s.b.y + q.y }); await wait(1700);
      const ph = await page.evaluate(() => { const p = document.getElementById('bohphone'), r = p.getBoundingClientRect(), cs = getComputedStyle(p); return { away: p.classList.contains('away'), seen: +cs.opacity > 0.5 && cs.visibility !== 'hidden' && cs.display !== 'none', r: [r.left, r.top, r.right, r.bottom] }; });
      const sh = await s.f.evaluate(() => { const e = document.getElementById('sheet'), r = e.getBoundingClientRect(), who = document.querySelector('#sbody > .who .say p'), cw = document.getElementById('campwarn'), cwp = cw && cw.querySelector('.say p');
        return { on: e.classList.contains('on'), r: [r.left, r.top, r.right, r.bottom], speaks: !!who && who.textContent.trim().length > 3, emptyCard: !!cw && (!cwp || !cwp.textContent.trim()) }; });
      const fb = s.b, g = [fb.x + sh.r[0], fb.y + sh.r[1], fb.x + sh.r[2], fb.y + sh.r[3]], P = ph.r;
      const crossed = Math.min(g[2], P[2]) - Math.max(g[0], P[0]) > 1 && Math.min(g[3], P[3]) - Math.max(g[1], P[1]) > 1;
      await s.f.evaluate(() => { try { document.getElementById('close').click(); } catch (e) {} }).catch(() => {}); await wait(900);
      return { on: sh.on, phoneAway: ph.away, phoneSeen: ph.seen, crossed, speaks: sh.speaks, emptyCard: sh.emptyCard }; };
    const campOk = (r) => !!r && r.on && !r.phoneAway && r.phoneSeen && !r.crossed && r.speaks && !r.emptyCard;
    if (camped) for (const sd of ['up', 'side']) { await setSide(sd);
      for (const key of ['fire', 'tent', 'cart', 'retinue']) { const r = await campRead(key);
        if (r && r.none) { ok('R4 THE CAMP · ' + key.toUpperCase() + ' (' + sd + '): not in this camp', true); continue; }
        ok('R4 THE CAMP · ' + key.toUpperCase() + ' (' + sd + '): the phone stays in its corner, the sheet clear of it, the sheet speaks, no empty card', campOk(r), JSON.stringify(r)); }
      if (sd === 'up') { await page.evaluate(() => { window.__PHONE_AWAY_AT_CAMP = true; }); await wait(400);
        const r = await campRead('tent'); ok('R4 PLANTED: the phone sent away at camp (the old way) is caught', !!r && !r.none && !campOk(r) && r.phoneAway, JSON.stringify(r));
        await page.evaluate(() => { window.__PHONE_AWAY_AT_CAMP = false; }); await wait(400); } }
    const res = await k.finish(); k = null;
    ok('no page error anywhere in the walk', !res.errs.length, JSON.stringify(res.errs.slice(0, 2)));
  } catch (e) { ok('the walk ran to its end', false, String(e && e.stack || e).slice(0, 400)); if (k) try { await k.finish(); } catch (e2) {} }
  done();
})();
