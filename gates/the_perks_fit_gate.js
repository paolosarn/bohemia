/* THE PERKS FIT  (UI FIVE, 11/21/26; ask row 655, FOUND BY EYES 11/20, records/BOHEMIA_EYES_THE_WHOLE_ENCHILADA_11_20_26.md e08;
   rules 444, 441, 402 amended 11/7: SMALLER, NEVER PAGES; 252(c): never a perk without its picture; 454(a): no line rewritten)

   EYES 11/20: 'on the crew screen after a fight, PERK: the said line (12,324 to 158,368) lies over the first perk card (12,328), and
   the nine perk cards run to y 888 on an 844 glass, so the page scrolls (900 of 844)'.
   MEASURED BEFORE (the demo, 390 x 844, a road fight won, CHOOSE HIS LEVEL-UP, three picks and RAISE THEM): the phone holds the
   stash's buttons, so the said line, which at the crew screen's third step stands in the stash's heading, lay on the first card
   (said 12,368 to 158,412, the first card at 372); the nine cards stood two to a 226-px row beside the phone and ran to y 932, the
   page 944 of 844.
   THE FIX (slices/bohemia_ui_no_scroll.js saidClear and the step ns-pk; slices/BOHEMIA_ROSTER_SCREEN.html __THE_PERKS_FIT__): the
   cards start under the said line; when the nine still run past the glass each card is its picture and its name, the first tap
   lights it and says its words in the said line, the second takes it.

   On the DEMO, through the one driver, with a finger, upright (390 x 844) and on its side (844 x 390): a road fight won, one of his
   men given a level, the end screen's CHOOSE HIS LEVEL-UP tapped, his picks tapped and RAISE THEM, the perk page:
     P0 (UI FIVE 11/21, ask row 662, EYES e01: 'MELEE SKILL +3. RAISE THEM puts them c' under the phone): picking his level, the said
        line stands clear of the phone and whole, after the first pick and the last; PLANTED upright: the line's narrowing taken away
     P1 NOTHING SCROLLS: the page is no taller than the glass; every perk card inside the glass, none under the phone; the said line
        lies on no card and not under the phone; every card's name 11 px or more; every card its picture
     P2 A PERK IS TAKEN ON PURPOSE (RE-AIMED PERKS 6 12/6, rule 531(a): never one tap): where the cards carry their words, the first tap
        lights it and says it, the second takes it; where they are pictures and names, the first
        tap lights the card and says its own words whole in the said line (the perk's name and its line from the data, letter for
        letter), nothing taken and no card moved, and the second tap takes it
     P3 nothing threw
   PLANTED (upright, on the same page before P2): the step taken away where it stands (the class off, the cards' margin off, no fit
   run after): the leg sees the cards run past the glass and the said line on a card; then the fit is woken and stands as it was.
   RE-AIMED 12/6 BY UI TEN (VAMILY rule 543, Paolo 12/6: 'you have the UI of the perks way too big. They don't need to be that
   fucking big'; rule 549: the stats and the perks one screen): the nine perk cards and the fit's card step (ns-pk) are gone; his
   perks are THE TREE on STATS under his eight, all 51 small squares in seven rows (slices/BOHEMIA_ROSTER_SCREEN.html drawTree), the
   words in the said line on the first tap. The promises stand on the tree: P1 the page no taller than the glass, every square inside
   it, none under the phone, the said line on no square, every square its picture; P2 the first tap rings a takeable square and says
   its name and its own line whole, nothing taken and nothing moved, the second takes it. PLANTED P1: the squares as big as the old
   cards (64 px): the leg sees them run past the glass or under the phone.
   node gates/the_perks_fit_gate.js [phone_portrait|phone_landscape] */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined && x !== '' ? '  [' + String(x).slice(0, 400) + ']' : '')); };
const ov = (a, b) => !!a && !!b && a[0] < b[2] - 0.5 && a[2] > b[0] + 0.5 && a[1] < b[3] - 0.5 && a[3] > b[1] + 0.5;
const SHAPES = process.argv.slice(2).filter(a => /^phone_/.test(a));
const PROFS = SHAPES.length ? SHAPES : ['phone_portrait', 'phone_landscape'];

/* the perk page as it stands: the page, the cards, the said line, the phone (in the roster frame's own points: it covers the glass) */
const READ = () => {
  const R = e => { if (!e) return null; const r = e.getBoundingClientRect(); return r.width < 1 || r.height < 1 ? null : [r.left, r.top, r.right, r.bottom].map(v => Math.round(v)); };
  const de = document.scrollingElement || document.documentElement, sd = document.getElementById('said');
  const cs = getComputedStyle(document.documentElement), v = k => parseFloat(cs.getPropertyValue(k)) || 0;
  const phone = document.documentElement.classList.contains('boh-phone-on') && v('--boh-phone-w') > 0 ? [v('--boh-phone-left'), v('--boh-phone-top'), v('--boh-phone-left') + v('--boh-phone-w'), v('--boh-phone-top') + v('--boh-phone-h')].map(Math.round) : null;
  /* RE-AIMED 12/13 BY PERKS ONE (ask row 1117): a perk's picture is its drawing on a canvas (slices/bohemia_perk_tree.js, the 51 icons of
     slices/perk_icons_tape/), drawn once its 16 pixels are in; the old img of a clay render is gone from the tree */
  const cards = [].map.call(document.querySelectorAll('#ptree .pk'), b => { const im = b.querySelector('img'), cv = b.querySelector('canvas');
    return { id: b.dataset.perk, r: R(b), can: b.classList.contains('can'), pic: (!!im && im.complete && im.naturalWidth > 0) || (!!cv && cv.dataset.drawn === '1') }; });
  return { vw: innerWidth, vh: innerHeight, sh: de.scrollHeight, said: R(sd), saidTxt: sd ? sd.textContent : '', cards, phone };
};

async function side(profile) {
  const UP = profile === 'phone_portrait', name = UP ? 'UPRIGHT' : 'ON ITS SIDE';
  console.log('\n' + profile);
  let d;
  try { d = await drive.open({ profile, keepCards: true, engage: true, beforeTap: async (pg) => { await throughTheTitle(pg); } }); }
  catch (e) { ok(name + ' the demo boots', false, String(e.message).slice(0, 160)); return; }
  const p = d.page, fr = d.fr, errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
  try {
    await p.waitForTimeout(2500);
    /* out of the town the demo opens in, off its safe ground, and a road fight through the map's own door (THE CREW SCREEN SEES THE FIGHT's walk) */
    const sf0 = p.frames().find(x => /SETTLEMENT_SCREEN/.test(x.url())); if (sf0) { await sf0.evaluate(() => { const b = document.getElementById('leave'); if (b) b.click(); }).catch(() => {}); await p.waitForTimeout(4000); }
    const road = await fr.evaluate(() => { const clear = (x, y) => { try { return !townSafeAt(x, y) && !townGround(x, y); } catch (_e) { return true; } };
      if (!clear(city.x, city.y)) { outer: for (let r = 4; r < 80; r += 2) for (let a = 0; a < 8; a++) { const x = Math.round(city.x + r * Math.cos(a * Math.PI / 4)), y = Math.round(city.y + r * Math.sin(a * Math.PI / 4)); if (clear(x, y)) { city.x = x + 0.5; city.y = y + 0.5; break outer; } } }
      try { stepOnce(0); stepOnce(4); } catch (_e) {}
      return { went: roadContactFight({ id: 'toll_crew', name: 'the toll crew', seq: 51 }) }; });
    let f = null;
    for (let i = 0; i < 200 && !f; i++) { const h = await p.$('#fightFrame'); if (h) { const c = await h.contentFrame(); if (c && await c.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false)) f = c; } if (!f) await p.waitForTimeout(150); }
    if (!f) { ok(name + ' a road fight through the map\'s door', false, JSON.stringify(road)); return; }
    await p.waitForTimeout(1200);
    /* won, the second of his given a level, so the end screen offers CHOOSE HIS LEVEL-UP */
    await f.evaluate(() => { const S = FIGHT.S, now = performance.now(); S.units.filter(u => u.side === 'them').forEach(u => { u.dead = true; u._fallAt = now - 4000; });
      const you = S.units.filter(u => u.side === 'you'); you[1].xpGained = 400; S.over = true; S.result = 'won'; showOver('won'); });
    const SF = () => p.frames().find(x => /SPOILS_SCREEN/.test(x.url()));
    for (let i = 0; i < 100 && !(SF() && await SF().evaluate(() => window.BohemiaAftermath && BohemiaAftermath.state().on).catch(() => false)); i++) await p.waitForTimeout(200);
    await p.waitForTimeout(1200);
    const sf = SF(); if (!sf) { ok(name + ' the end screen came up', false); return; }
    const at = await sf.evaluate(() => { const b = document.querySelector('button.perk'); if (!b) return null; b.scrollIntoView({ block: 'center' }); const r = b.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, b.textContent]; });
    if (!at) { ok(name + ' the end screen offers CHOOSE HIS LEVEL-UP', false); return; }
    const fb = await (await sf.frameElement()).boundingBox(); await p.touchscreen.tap(fb.x + at[0], fb.y + at[1]);
    let rf = null; for (let i = 0; i < 80; i++) { rf = p.frames().find(x => /ROSTER_SCREEN/.test(x.url())); if (rf && await rf.evaluate(() => { const R = window.BohemiaRosterScreen; return !!R && !!R.camp.c && +R.camp.c.style.opacity === 1; }).catch(() => false)) break; rf = null; await p.waitForTimeout(250); }
    if (!rf) { ok(name + ' the company screen opened', false); return; }
    await p.waitForTimeout(1500);
    const rb = await (await rf.frameElement()).boundingBox();
    const tap = async sel => { const el = await rf.$(sel); if (!el) return false; const bb = await el.boundingBox(); if (!bb) return false; await p.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.waitForTimeout(400); return true; };
    const ks = await rf.evaluate(() => [].map.call(document.querySelectorAll('#levelup [data-raise]'), b => b.dataset.raise));
    const picks = await rf.evaluate(() => { const m = BohemiaRosterScreen.state.crew[BohemiaRosterScreen.state.sel]; return (m.rolls && m.rolls[0] && m.rolls[0].pick) || 3; });
    /* P0 (ask row 662, FOUND BY EYES 11/21 e01: 'MELEE SKILL +3. RAISE THEM puts them c' under the phone): each pick says itself in the
       said line; the line stands clear of the phone and its words are whole, after the first pick and after the last (the sentence that
       says what RAISE THEM does) */
    const SAID = () => { const sd = document.getElementById('said'), r = sd.getBoundingClientRect(), cs = getComputedStyle(document.documentElement), v = k => parseFloat(cs.getPropertyValue(k)) || 0;
      const ph = document.documentElement.classList.contains('boh-phone-on') && v('--boh-phone-w') > 0 ? [v('--boh-phone-left'), v('--boh-phone-top'), v('--boh-phone-left') + v('--boh-phone-w'), v('--boh-phone-top') + v('--boh-phone-h')] : null;
      return { txt: sd.textContent, r: [r.left, r.top, r.right, r.bottom].map(Math.round), ph: ph && ph.map(Math.round), cut: sd.scrollHeight > sd.clientHeight + 1 || sd.scrollWidth > sd.clientWidth + 1 }; };
    const said0 = [];
    for (let i = 0; i < Math.min(picks, ks.length); i++) { await tap('#levelup [data-raise="' + ks[i] + '"]'); await p.waitForTimeout(250); if (i === 0 || i === Math.min(picks, ks.length) - 1) said0.push(await rf.evaluate(SAID)); }
    const badSaid = said0.filter(x => (x.ph && ov(x.r, x.ph)) || x.cut || !x.txt.trim());
    ok('P0 ' + name + ': picking his level, the said line stands clear of the phone and whole ("' + (said0[said0.length - 1] || {}).txt + '")', said0.length > 0 && !badSaid.length, JSON.stringify(said0));
    if (UP) {
      /* PLANTED: the line's narrowing taken away where it stands (no fit after it): the leg sees it under the phone */
      await rf.evaluate(() => { const sd = document.getElementById('said'); sd.style.removeProperty('width'); sd.style.removeProperty('margin-left'); });
      const pl0 = await rf.evaluate(SAID);
      ok('P0 ' + name + ' PLANTED (the narrowing taken away): the leg sees the said line run under the phone', !!pl0.ph && ov(pl0.r, pl0.ph), JSON.stringify(pl0));
      await rf.evaluate(() => window.dispatchEvent(new Event('resize'))); await p.waitForTimeout(500);
    }
    await tap('#raise'); await p.waitForTimeout(1300);
    const A = await rf.evaluate(READ);
    if (!A.cards.length) { ok(name + ' his tree stands under his eight after RAISE THEM', false, JSON.stringify(A).slice(0, 300)); return; }
    const past = A.cards.filter(c => !c.r || c.r[0] < -0.5 || c.r[1] < -0.5 || c.r[2] > A.vw + 0.5 || c.r[3] > A.vh + 0.5).map(c => c.id + '@' + (c.r && c.r[3]));
    const under = A.phone ? A.cards.filter(c => ov(c.r, A.phone)).map(c => c.id) : [];
    const onCard = A.cards.filter(c => ov(A.said, c.r)).map(c => c.id);
    const nopic = A.cards.filter(c => !c.pic).map(c => c.id);
    ok('P1 ' + name + ': HIS TREE FITS (' + A.cards.length + ' perks, small squares): the page ' + A.sh + ' of ' + A.vh + ', the last square at ' + Math.max(...A.cards.map(c => c.r ? c.r[3] : 9999))
      + '; past the glass ' + past.length + ', under the phone ' + under.length + ', the said line on a square ' + onCard.length + (A.phone && A.said ? ', under the phone ' + (ov(A.said, A.phone) ? 1 : 0) : '') + '; without a picture ' + nopic.length,
      A.cards.length === 51 && A.sh <= A.vh + 1 && !past.length && !under.length && !onCard.length && !(A.phone && ov(A.said, A.phone)) && !nopic.length, past.concat(under, onCard, nopic).join(', '));
    if (UP) {
      /* PLANTED: the squares as big as the old cards (64 px; no fit run after), read, then put back */
      await rf.evaluate(() => { const t = document.querySelector('.ptree'); if (t) t.style.setProperty('--pk', '64px', 'important'); });
      await p.waitForTimeout(300);
      const B = await rf.evaluate(READ);
      const past2 = B.cards.filter(c => !c.r || c.r[3] > B.vh + 0.5 || c.r[2] > B.vw + 0.5).length, under2 = B.phone ? B.cards.filter(c => ov(c.r, B.phone)).length : 0;
      ok('P1 ' + name + ' PLANTED (the squares as big as the old cards): the leg sees them run past the glass or under the phone (' + past2 + ' past, ' + under2 + ' under, the page ' + B.sh + ' of ' + B.vh + ')', past2 > 0 || under2 > 0 || B.sh > B.vh + 1);
      await rf.evaluate(() => { const t = document.querySelector('.ptree'); if (t) t.style.removeProperty('--pk'); window.dispatchEvent(new Event('resize')); }); await p.waitForTimeout(600);
      const C = await rf.evaluate(READ);
      if (JSON.stringify(C.cards.map(c => c.r)) !== JSON.stringify(A.cards.map(c => c.r))) ok('P1 ' + name + ' the fit comes back after the plant', false, JSON.stringify(C.cards.map(c => c.r)).slice(0, 200));
    }
    /* P2: a perk taken on purpose */
    const pick = (A.cards.filter(c => c.can)[Math.min(3, A.cards.filter(c => c.can).length - 1)] || {}).id;
    const rowOf = await rf.evaluate(id => { const r = BohemiaRoster.data.perkRows.find(x => x.id === id); return r ? { name: r.name, skin: r.short || r.skin } : null; }, pick);
    const before = await rf.evaluate(() => { const m = BohemiaRosterScreen.state.crew[BohemiaRosterScreen.state.sel]; return { perks: m.perks.slice(), pts: m.points }; });
    await tap('#ptree .pk[data-perk="' + pick + '"]');
    /* RE-AIMED 12/13 BY PERKS ONE (ask row 1117, rule 238): the perk's card is the PHONE's (its crew page, with TAKE IT) when the phone is
       on the glass, and the screen's own line only without one; its words are the perk's short line (ten words, its number), not the skin */
    const t1 = await rf.evaluate(id => { const m = BohemiaRosterScreen.state.crew[BohemiaRosterScreen.state.sel], b = document.querySelector('#ptree .pk[data-perk="' + id + '"]');
      let card = ''; try { const c = window.top.document.querySelector('#bohphone .cperk'); if (c && getComputedStyle(c).display !== 'none') card = c.innerText.replace(/\s+/g, ' ').trim(); } catch (e) {}
      return { took: m.perks.indexOf(id) >= 0, pts: m.points, lit: !!b && b.classList.contains('lit'), said: card || document.getElementById('said').innerText.replace(/\s+/g, ' ').trim() }; }, pick);
    const A1 = await rf.evaluate(READ), moved = A1.cards.some((c, i) => JSON.stringify(c.r) !== JSON.stringify(A.cards[i].r)), on1 = A1.cards.filter(c => ov(A1.said, c.r)).length;
    const whole = !!rowOf && t1.said.indexOf(String(rowOf.name).toUpperCase()) === 0 && t1.said.indexOf(rowOf.skin) > 0;
    await tap('#ptree .pk[data-perk="' + pick + '"]');
    const t2 = await rf.evaluate(id => { const m = BohemiaRosterScreen.state.crew[BohemiaRosterScreen.state.sel]; return { took: m.perks.indexOf(id) >= 0, pts: m.points, said: document.getElementById('said').textContent }; }, pick);
    ok('P2 ' + name + ': the first tap on ' + pick + ' rings it and says its own words whole ("' + t1.said.slice(0, 90) + '..."), nothing taken, no square moved, the line on no square; the second tap takes it ("' + t2.said + '")',
      !!pick && !t1.took && t1.pts === before.pts && t1.lit && whole && /TAP AGAIN/i.test(t1.said) && !moved && !on1 && t2.took && t2.pts === before.pts - 1, JSON.stringify({ t1, moved, on1, t2 }));
    ok('P3 ' + name + ': nothing threw', !errs.length, errs.slice(0, 2).join(' | '));
  } catch (e) { ok(name + ': the walk ran', false, String(e && e.stack || e).slice(0, 400)); }
  finally { try { await d.close(); } catch (_e) {} }
}

(async () => {
  console.log('THE PERKS FIT (UI FIVE, ask row 655; rules 444, 441, 402, 252(c))');
  for (const pr of PROFS) await side(pr);
  console.log('\nTHE PERKS FIT: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
