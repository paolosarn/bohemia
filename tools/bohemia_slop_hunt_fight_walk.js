#!/usr/bin/env node
/* ============================================================================
   SLOP HUNT FIGHT (ask row 1226, 12/15/26; Paolo: 'HUNT DOWN ALL THE DOGSHIT AI SLOP IN THE GAME'). THE WALK.
   His late save (the coordinator's: day 52, 44,000 batteries, ten killers at level 9), then every kind of fight through the map's one
   door (cityHandOver), on one glass: a road crew (the map's own road contact), a beast pack, a boss at his door, a fight on the
   freeway, the Mob's pit, a board job. For each: the loading screen (0.8 s, 2.5 s), the line-up, his first turn, AUTO at speed with a
   still every few seconds, the fight's last breath, the end screen, LEAVE, the map again. Every still is the WHOLE screen (the phone
   included) and the glass is READ beside it: every visible word in every frame, so a slop word is found by search, not by eye only.
   node tools/bohemia_slop_hunt_fight_walk.js <phone_portrait|phone_landscape|widescreen> <outdir> [kinds, comma: road,beasts,boss,freeway,pit,job]
   Writes <outdir>/<profile>_<kind>_<nn>_<still>.png and <outdir>/<profile>_walk.json.
   ============================================================================ */
'use strict';
const path = require('path'), fs = require('fs');
const drive = require(path.join(__dirname, 'bohemia_drive_the_demo.js'));
const PROFILE = process.argv[2] || 'phone_portrait', OUT = process.argv[3] || '/tmp/slop_fight';
const KINDS = (process.argv[4] || 'road,beasts,boss,freeway,pit,job').split(',').filter(Boolean);
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];
fs.mkdirSync(OUT, { recursive: true });

/* every word on the glass, every frame: short leaves only (a word a player reads), with its box */
const WORDS = () => { const out = []; const seen = {};
  for (const el of document.querySelectorAll('div,button,span,a,b,i,p,td,label,h1,h2,h3,small,em,strong')) {
    if (el.children.length > 3) continue; const t = (el.textContent || '').replace(/\s+/g, ' ').trim(); if (!t || t.length > 160 || seen[t]) continue;
    const r = el.getBoundingClientRect(); if (r.width < 4 || r.height < 4 || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) continue;
    const st = getComputedStyle(el); if (st.display === 'none' || st.visibility === 'hidden' || +st.opacity < 0.05) continue;
    seen[t] = 1; out.push([t, Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]); }
  return out; };

(async () => {
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: PROFILE, fog: false, engage: false, arm });
  const fr = d.fr, page = d.page, errs = [], W = { profile: PROFILE, fights: [] };
  page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (fn, ms, step) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await wait(step || 250); } return null; };
  const frameOf = (re) => page.frames().find(f => re.test(f.url())) || null;
  const fightF = () => frameOf(/BOHEMIA_FIGHT\.html/);
  const glass = async () => { const o = {}; for (const f of page.frames()) { try { const r = await f.evaluate(WORDS); if (r.length) o[f.url().split('/').pop().split('?')[0].slice(0, 40) || 'top'] = r; } catch (e) {} } return o; };
  let F = null, n = 0;
  const still = async (name) => { const file = path.join(OUT, PROFILE + '_' + F.kind + '_' + String(n++).padStart(2, '0') + '_' + name + '.png');
    await page.screenshot({ path: file }); const g = await glass(); F.stills.push({ name, file: path.basename(file), glass: g }); console.log('  still', path.basename(file)); };
  const tapSel = async (f, sel) => f.evaluate((sel) => { const e = [...document.querySelectorAll(sel)].find(x => { const r = x.getBoundingClientRect(); return r.width > 3 && r.height > 3 && getComputedStyle(x).visibility !== 'hidden'; }); if (e) { e.click(); return true; } return false; }, sel).catch(() => false);
  const tapText = async (re, f0) => { for (const f of (f0 ? [f0] : page.frames())) { const ok = await f.evaluate((re) => { const e = [...document.querySelectorAll('button,a,div[role=button],.btn')].find(x => new RegExp(re, 'i').test((x.textContent || '').trim()) && x.getBoundingClientRect().width > 3 && getComputedStyle(x).visibility !== 'hidden'); if (e) { e.click(); return e.textContent.trim(); } return false; }, re).catch(() => false); if (ok) return ok; } return false; };
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    await fr.evaluate(([H]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
    }, [HIRES]);
    await wait(2500);
    for (const kind of KINDS) {
      F = { kind, stills: [], said: null }; W.fights.push(F); n = 0; console.log('FIGHT', kind);
      await fr.evaluate(() => { try { if (LOOP.open) loopClose(); } catch (e) {} try { travelStop(); } catch (e) {} try { HUNT = null; } catch (e) {} try { contactClear(); } catch (e) {} });
      await wait(1200);
      await fr.evaluate(drive.offTheTown).catch(() => null);
      const handed = await fr.evaluate((kind) => {
        const at = () => ({ gx: city.x | 0, gy: city.y | 0 });
        if (kind === 'road') return !!roadContactFight({ id: 'toll_crew', name: 'the toll crew', seq: 1 });
        if (kind === 'beasts') return !!cityHandOver({ type: 'BOHEMIA_CITY_ENCOUNTER', label: 'coyotes', faction: null, draft: true, roster: [1, 2, 3, 4].map(() => ({ arch: 'beast' })), party: { count: 4, faction: 'coyotes', days: 52, difficulty: 1 }, street: true, why: 'slop:beasts', at: at(), __met: true });
        if (kind === 'boss') { const D = window.BohemiaHisMap && BohemiaHisMap.data(); const rows = (D && (D.rows || D.ladder || D.bosses)) || []; const r0 = rows[0]; const nm = r0 && (r0.n || r0.name); const m = nm ? BohemiaHisMap.doorMsg(nm) : null; if (!m) return 'no boss ' + JSON.stringify(Object.keys(D || {})); m.__met = true; return !!cityHandOver(m); }
        if (kind === 'freeway') { let best = null; for (let r = 0; r < 120 && !best; r++) for (let a = 0; a < 48 && !best; a++) { const x = Math.round(city.x + Math.cos(a * Math.PI / 24) * r), y = Math.round(city.y + Math.sin(a * Math.PI / 24) * r); let t = null; try { t = om.at(x, y); } catch (e) {} if (t && /^(freeway|beltway|interchange)$/.test(t.district)) best = [x, y]; }
          if (!best) return 'no freeway'; city.x = best[0]; city.y = best[1];
          return !!cityHandOver({ type: 'BOHEMIA_CITY_ENCOUNTER', label: 'the toll crew', faction: null, draft: true, roster: [1, 2, 3, 4, 5].map(() => ({ arch: 'human' })), party: { count: 5, days: 52, difficulty: 1 }, street: true, why: 'road:toll_crew', at: { gx: best[0], gy: best[1] }, __met: true }); }
        if (kind === 'pit') { const A = window.BohemiaArena; const t = A && A.today('Mob', loopDay()); const c = t && t.card; if (!c) return 'no card'; const co = (LOOP.start.company || []).slice(0, Math.min(c.count || 3, 3)).map(m => m.name);
          return JSON.stringify(arenaFight({ card: c, men: co }, 'Mob')); }
        if (kind === 'job') { const party = partyMath('job', { skulls: 3 }); return !!cityHandOver({ type: 'BOHEMIA_CITY_ENCOUNTER', label: 'a job', faction: null, draft: true, roster: Array.from({ length: party.count }, () => ({ arch: 'human' })), party, street: true, why: 'contract:slop', at: at(), __met: true }); }
        return 'unknown';
      }, kind).catch(e => 'ERR ' + String(e).slice(0, 200));
      F.handed = handed; console.log('  handed', handed);
      if (handed !== true && !/applied":true/.test(String(handed))) { continue; }
      /* the meet card, if the door shows one */
      const card = await until(() => fr.evaluate(() => !!document.querySelector('#meetcard button[data-meet="go"]')), 5000);
      if (card) { await wait(1500); await still('00_meet_card'); await fr.evaluate(() => { const b = document.querySelector('#meetcard button[data-meet="go"]'); if (b) b.click(); }); }
      await wait(800); await still('01_loading_0_8s'); await wait(1700); await still('02_loading_2_5s');
      const f = await until(async () => { const c = fightF(); return c && await c.evaluate(() => typeof FIGHT !== 'undefined' && FIGHT.S && FIGHT.S.units.length > 0 && !!UI.board).catch(() => false) ? c : null; }, 90000);
      if (!f) { F.noFight = true; continue; }
      await until(() => page.evaluate(() => !window.NFC || NFC.state === 'off'), 25000); await wait(2500);
      await still('03_lineup');
      F.units = await f.evaluate(() => FIGHT.S.units.map(u => ({ s: u.side[0], name: u.name, kind: u.kind || null, beast: !!u.beast, x: u.x, y: u.y, hp: u.hp, field: FIGHT.onField(u) }))).catch(() => null);
      await tapSel(page.mainFrame(), '#bohphone .fgo'); await wait(600);
      const his = await until(() => f.evaluate(() => { const u = FIGHT.current(); return !!u && u.side === 'you' && !UI.anim.length && !FIGHT.S.deploy; }), 30000, 250);
      await wait(800); await still('04_his_turn');
      if (process.env.LOSE) await f.evaluate(() => { FIGHT.S.units.filter(v => v.side === 'you').forEach(v => { v.hp = 1; v.armB = 0; v.armH = 0; }); try { hud(); } catch (e) {} }).catch(() => null);   /* LOSE=1: his men a breath from the end, the wipe played out */
      if (!(await f.evaluate(() => !!UI.auto).catch(() => true))) { await tapSel(page.mainFrame(), '#bohphone button[data-c="auto"]'); await wait(500); }
      for (let i = 0; i < 4; i++) { const h = await f.evaluate(() => UI.hand).catch(() => 2); if (h === 2) break; await tapSel(page.mainFrame(), '#bohphone button[data-c="speed"]'); await wait(400); }
      const tA = Date.now(); let k = 0;
      while (Date.now() - tA < 150000) { const o = await f.evaluate(() => !!FIGHT.S.over).catch(() => true); if (o) break; await wait(1000); if ((Date.now() - tA) > 5000 * (k + 1) && k < 4) { k++; await still('05_auto_' + k); } }
      F.over = await f.evaluate(() => ({ over: !!FIGHT.S.over, won: FIGHT.S.won, round: FIGHT.S.round })).catch(() => null);
      F.atOver = await page.evaluate(() => { const f = document.getElementById('fightFrame'); const r = f && f.getBoundingClientRect(); let fs = null; try { const d = f.contentWindow.document; fs = { skills: !!d.getElementById('skills'), bot: !!d.getElementById('bot') }; } catch (e) {} return { body: document.body.className, frame: r ? [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)] : null, fs, phone: (document.querySelector('#bohphone') || {}).className || null, page: (document.querySelector('#bohphone .scr') || { dataset: {} }).dataset.screen || null }; }).catch(e => String(e));
      console.log('  atOver', JSON.stringify(F.atOver));
      F.faces = await f.evaluate(() => FIGHT.S.units.filter(u => FIGHT.onField(u) && u._faceBox && u._seenBox).map(u => ({ s: u.side[0], kind: u.kind, beast: !!u.beast, faceFoot: Math.round(u._faceBox.y + u._faceBox.h), feet: Math.round(u._seenBox.feet), h: Math.round(u._seenBox.h) }))).catch(() => null);
      await wait(400); await still('06_over_0_4s'); await wait(2500); await still('07_over_3s');
      await until(() => !!frameOf(/SPOILS_SCREEN/), 15000, 300); await wait(2000); await still('08_end_screen');
      F.endText = await (async () => { const sp = frameOf(/SPOILS_SCREEN/); return sp ? sp.evaluate(() => (document.body.innerText || '').replace(/\s+/g, ' ').slice(0, 1200)).catch(() => null) : null; })();
      for (let i = 0; i < 14; i++) { const sp = frameOf(/SPOILS_SCREEN/); const fo = fightF(); if (!sp && !fo) break; const t = await tapText('^(LEAVE|DONE|BACK TO THE MAP|CONTINUE)$', sp || fo); await wait(2500); if (i === 0) await still('09_after_leave'); if (!t) break; }
      await wait(2500); await still('10_map_again');
      F.home = await fr.evaluate(() => MODE === 'city').catch(() => null);
    }
  } catch (e) { console.log('ERR', String(e).slice(0, 400)); W.err = String(e).slice(0, 400); }
  W.errs = errs.slice(0, 20); console.log('errs', JSON.stringify(W.errs.slice(0, 5)));
  fs.writeFileSync(path.join(OUT, PROFILE + '_walk.json'), JSON.stringify(W, null, 1));
  await d.close();
})();
