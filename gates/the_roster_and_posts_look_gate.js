/* THE ROSTER AND THE POSTS LOOK  (UI lane 11, [the roster and the posts look], 10/10/26)

   PAOLO 10/10, the seventh votes: 'THIS UI IS ASS' (climbing), 'the UI is so dog shit I can't even judge this' (the
   posts). The row: RUN TWO's company screen (the two lines, the man's card: face, stats, stars, perks, the pain line, the
   wage) and the posts (the hire cards) dressed in the materials (cardboard, receipt, tape, cracked glass, the game's type,
   44 pt, left-read), RUN TWO's files untouched, the four screen classes. Drawn by slices/bohemia_ui_materials.js
   (dressRoster, dressPosts, drawStars).

   WHAT THIS HOLDS, through the one driver:
     THE COMPANY SCREEN (slices/BOHEMIA_ROSTER_SCREEN.html), on the four screen classes (phone upright, phone on its
     side, tablet, computer):
       - it wears the materials (the cardboard card, the stats on a receipt, the glass, the receipt DONE) and the
         game's faces are loaded
       - nothing runs off the side of the screen (the line scrolls inside itself, as it was built to)
       - every pressed thing is 44 points: DONE, every cell, every gear slot, every bag slot
     on his phone, upright:
       - no typed star is left on his page; the drawn stars are exactly the man's own stars
       - his gear wears its icons; a real finger takes his weapon off and the bag slot wears the same icon
       - every word passes 4.5 to 1 on what it sits on, plain and in the sun (the name, the line under it, the pain
         line, the stats, the gear labels, DONE, the heads)
       - CLIMBING: with a point to spend the pick is lit amber, read from the left; a real finger opens the perks as
         receipt tags, 44 points, read from the left, and their words pass in the sun
     THE POSTS (the settlement's hall, a town with men for hire):
       - every hire card is a taped cardboard card, the stats on a receipt, the name stamped, the stars drawn (none
         typed), the Hire line 44 points, and its words pass 4.5 to 1 plain and in the sun
     - no page error

   node gates/the_roster_and_posts_look_gate.js */
const path = require('path');
const ROOT = path.dirname(__dirname);
const { open } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
let pass = 0, fail = 0;
const ok = (m, g, extra) => { if (g) { pass++; console.log('  ok   ' + m + (extra ? '  [' + extra + ']' : '')); } else { fail++; console.log('  FAIL ' + m + (extra ? '  [' + extra + ']' : '')); } };
const done = () => { console.log('\nTHE ROSTER AND THE POSTS LOOK: ' + pass + ' ok, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };

/* each job: {k, box:[x,y,w,h] of ground with no words, ink: css color, dark: ground is dark} */
async function contrasts(page, jobs) {
  const png = (await page.screenshot()).toString('base64');
  return page.evaluate(async ({ png, jobs }) => {
    const im = new Image(); im.src = 'data:image/png;base64,' + png; await im.decode();
    const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0);
    const sc = im.width / innerWidth;
    const LUM = (r, gg, b) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(gg) + 0.0722 * f(b); };
    const CR = (x, y) => (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05), SUN = q => q.map(v => v + (255 - v) * 0.25);
    return jobs.map(j => {
      const b = j.box, d = g.getImageData(Math.round(b[0] * sc), Math.round(b[1] * sc), Math.max(1, Math.round(b[2] * sc)), Math.max(1, Math.round(b[3] * sc))).data;
      const S = []; for (let i = 0; i < d.length; i += 4) S.push([d[i], d[i + 1], d[i + 2]]);
      S.sort((p, q) => LUM(...p) - LUM(...q));
      const bg = S[Math.floor(S.length * (j.dark ? 0.75 : 0.25))], t = j.ink.match(/\d+/g).slice(0, 3).map(Number);
      return { k: j.k, plain: +CR(LUM(...t), LUM(...bg)).toFixed(2), sun: +CR(LUM(...SUN(t)), LUM(...SUN(bg))).toFixed(2) };
    });
  }, { png, jobs });
}
const passes = cs => cs.every(c => c.plain >= 4.5 && c.sun >= 4.5);
const show = cs => cs.map(c => c.k + ' ' + c.plain + '/' + c.sun).join(', ');
const worst = cs => cs.filter(c => !(c.plain >= 4.5 && c.sun >= 4.5)).map(c => c.k + ' ' + c.plain + '/' + c.sun).join(', ') || ('worst in the sun ' + Math.min(...cs.map(c => c.sun)));

async function roster(profile) {
  const d = await open({ file: 'BOHEMIA_ROSTER_SCREEN.html', bare: true, profile });
  const p = d.page;
  const t0 = Date.now(); while (Date.now() - t0 < 15000) { if (await p.evaluate(() => document.querySelectorAll('.cell.full').length > 0 && !!document.querySelector('#card .stats'))) break; await p.waitForTimeout(250); }
  await p.waitForTimeout(1500);
  return { d, p };
}

(async () => {
  console.log('\nTHE ROSTER AND THE POSTS LOOK  (UI [the roster and the posts look])\n');

  /* ---------- the four screen classes ---------- */
  for (const prof of ['phone_portrait', 'phone_landscape', 'tablet', 'computer']) {
    const { d, p } = await roster(prof);
    /* RE-AIMED 12/6 BY UI TEN (VAMILY rule 549): his page is two screens; his card and his eight are read on STATS (where it opens), his
       slots' glass and every press of his gear on INVENTORY (one tap on its tab), and nothing may run off the side of either */
    const M = () => p.evaluate(() => {
      const R = e => { const r = e.getBoundingClientRect(); return { w: r.width, h: r.height }; };
      const fam = n => Array.from(document.fonts).some(f => f.family.replace(/["']/g, '') === n && f.status === 'loaded');
      const bg = s => { const e = document.querySelector(s); return e ? getComputedStyle(e).backgroundImage : ''; };
      return { vw: innerWidth, sw: document.scrollingElement.scrollWidth, dressed: document.documentElement.hasAttribute('data-bm-roster') && !!document.getElementById('bm-roster'),
        faces: fam('BohemiaCasing') && fam('BohemiaROM'), card: /url\(/.test(bg('#card')), stats: /url\(/.test(bg('#card .stats')), glass: /url\(/.test(bg('#card .gslot')), done: /url\(/.test(bg('#done')),
        pressed: [['DONE', R(document.getElementById('done'))]].concat([...document.querySelectorAll('.cell.full')].map((e, i) => ['cell ' + i, R(e)])   /* RE-AIMED UI 10/25: an empty place in the line is a drop spot, narrower, never a tap */, [...document.querySelectorAll('#card .gslot')].map((e, i) => ['gear ' + i, R(e)]), [...document.querySelectorAll('#bag .slot')].map((e, i) => ['bag ' + i, R(e)])) };
    });
    await p.evaluate(() => { const b = document.querySelector('#views button[data-view="man"]'); if (b) b.click(); }); await p.waitForTimeout(600);
    const m1 = await M(); await p.evaluate(() => { const b = document.querySelector('#views button[data-view="bag"]'); if (b) b.click(); }); await p.waitForTimeout(600);
    const m2 = await M(), m = Object.assign({}, m1, { glass: m2.glass, pressed: m2.pressed, sw: Math.max(m1.sw, m2.sw) });
    console.log('\n  -- ' + prof + ' ' + m.vw + ' wide\n');
    ok('THE COMPANY SCREEN WEARS THE MATERIALS (the card, the receipt, the glass, DONE on a receipt), the faces loaded', m.dressed && m.faces && m.card && m.stats && m.glass && m.done, JSON.stringify({ dressed: m.dressed, faces: m.faces, card: m.card, stats: m.stats, glass: m.glass, done: m.done }));
    ok('  nothing runs off the side of the screen', m.sw <= m.vw + 1, 'page ' + m.sw + ' on ' + m.vw);
    const small = m.pressed.filter(([, r]) => r.w < 44 || r.h < 44);
    ok('  every pressed thing is 44 points (DONE, ' + m.pressed.filter(x => /cell/.test(x[0])).length + ' cells, the gear, the bag)', small.length === 0, small.slice(0, 4).map(([k, r]) => k + ' ' + Math.round(r.w) + 'x' + Math.round(r.h)).join(', '));
    ok('  no page error', !(d.errs && d.errs.length), (d.errs || []).slice(0, 2).join(' | '));
    await d.close();
  }

  /* ---------- his page, upright, in detail ---------- */
  console.log('\n  -- his page, on his phone upright\n');
  {
    const { d, p } = await roster('phone_portrait');
    await p.evaluate(() => { const b = document.querySelector('#views button[data-view="man"]'); if (b) b.click(); }); await p.waitForTimeout(600);   /* his stars on STATS */
    const st = await p.evaluate(() => { const S = BohemiaRosterScreen.state, m = S.crew[S.sel];
      return { typed: (document.getElementById('card').textContent.match(/★/g) || []).length, drawn: document.querySelectorAll('#card .bmstar').length,
        drawnW: [...document.querySelectorAll('#card .bmstar')].every(e => Math.round(e.getBoundingClientRect().width) === 7),   /* AMENDED 10/24 (RUN TWO, rule 146(e): 'the stars are a little too big... make the stars smaller'): the seven-point star at the words' capital height; it was >= 9 */
        own: Object.values(m.stars || {}).reduce((a, b) => a + (b | 0), 0), name: m.name,
        gear: [] }; });
    /* RE-AIMED 12/6 BY UI TEN (rule 549): his stars on STATS above, his gear on INVENTORY (one tap on its tab) */
    await p.evaluate(() => { const b = document.querySelector('#views button[data-view="bag"]'); if (b) b.click(); }); await p.waitForTimeout(600);
    st.gear = await p.evaluate(() => { const S = BohemiaRosterScreen.state, m = S.crew[S.sel];
      return [...document.querySelectorAll('#card .gslot')].map(g => ({ slot: g.dataset.slot, full: g.classList.contains('full'), icon: g.querySelector('.bm-icon') ? g.querySelector('.bm-icon').dataset.id : null, want: m.gear[g.dataset.slot] ? m.gear[g.dataset.slot].id : null })); });
    ok('NO TYPED STAR IS LEFT ON HIS PAGE; THE DRAWN STARS ARE EXACTLY HIS OWN', st.typed === 0 && st.drawn === st.own && st.own > 0 && st.drawnW, st.name + ': ' + st.drawn + ' drawn, ' + st.own + ' his, ' + st.typed + ' typed');
    ok('HIS GEAR WEARS ITS ICONS, EACH THE ITEM IN THAT SLOT', st.gear.filter(g => g.full).length > 0 && st.gear.every(g => g.full ? g.icon === g.want : !g.icon), st.gear.map(g => g.slot + ' ' + (g.icon || '-')).join(', '));
    /* a real finger takes the weapon off; the bag's slot wears the same icon */
    const main = await p.evaluate(() => { const g = document.querySelector('#card .gslot[data-slot=main]'); g.scrollIntoView({ block: 'center' }); const r = g.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, id: BohemiaRosterScreen.state.crew[BohemiaRosterScreen.state.sel].gear.main.id }; });
    await p.touchscreen.tap(main.x, main.y); await p.waitForTimeout(400);
    /* ONE CREW SCREEN (RUN TWO, rule 147(b), 10/24): a tap on a slot opens the bag cut to it on his page; TAKE OFF is a real tap too */
    /* RE-AIMED UI 10/25 ([the company screen, Battle Brothers simple]): the tapped slot cuts the stash beside him, TAKE OFF first */
    const offB = await p.evaluate(() => { const b = document.querySelector('#bag .slot.off'); if (!b) return null; b.scrollIntoView({ block: 'center' }); const r = b.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
    if (offB) await p.touchscreen.tap(offB.x, offB.y); await p.waitForTimeout(900);
    const bag = await p.evaluate(() => { const S = BohemiaRosterScreen.state, i = S.bag.length - 1, sl = document.querySelector('#bag .slot[data-bag="' + i + '"]'); return { n: S.bag.length, id: S.bag[i] && S.bag[i].id, icon: sl && sl.querySelector('.bm-icon') ? sl.querySelector('.bm-icon').dataset.id : null }; });
    ok('  a real finger takes his weapon off, and the bag\'s slot wears the same icon', bag.id === main.id && bag.icon === main.id, 'bag ' + bag.n + ', slot icon ' + bag.icon + ', item ' + bag.id);
    /* put it back so the page reads as he left it */
    await p.evaluate(() => { const q = () => document.querySelector('#bag .slot[data-bag="' + (BohemiaRosterScreen.state.bag.length - 1) + '"]'); q().click(); q().click(); }); await p.waitForTimeout(700);   /* one tap compares, the second puts it back on */

    /* ONE CREW SCREEN (RUN TWO, rule 147(b), 10/24): his page opens right under the line, so the words are measured where he
       reads them: the page just under the sticky bar (it sat under it after the slot was scrolled to the middle), and the
       screen's head at the top, each on its own picture */
    await p.evaluate(() => { const c = document.getElementById('card'), b = document.getElementById('bar'); window.scrollTo(0, c.getBoundingClientRect().top + scrollY - b.getBoundingClientRect().height - 8); }); await p.waitForTimeout(300);
    const jobs = await p.evaluate(() => {
      const r = s => { const e = typeof s === 'string' ? document.querySelector(s) : s; return e && e.getBoundingClientRect(); }, c = r('#card'), col = s => getComputedStyle(typeof s === 'string' ? document.querySelector(s) : s).color;
      const J = [];
      ['.nm', '.sub', '.pain'].forEach(s => { const q = r('#card ' + s); if (q) J.push({ k: s.slice(1), box: [c.right - 9, q.top + 2, 5, Math.max(2, q.height - 4)], ink: col('#card ' + s), dark: true }); });
      const st = r('#card .stats'); document.querySelectorAll('#card .stats div > span:first-child').forEach((e, i) => { if (i >= 2) return;
        /* RE-AIMED 10/26 (UI THREE, rules 223 and 247): a stat's number is printed on its bar, on a see-through tag of the receipt's
           paper; the ground it sits on is that tag (its bottom row, under the glyphs), read where the number is */
        const n = e.parentNode.querySelector('.bst-n'), q = n && n.getBoundingClientRect();
        if (q) J.push({ k: 'stat ' + e.parentNode.dataset.stat, box: [q.left + 1, q.bottom - 2, Math.max(1, q.width - 2), 1], ink: getComputedStyle(n).color, dark: false });
        else J.push({ k: 'stat ' + e.textContent.trim().toLowerCase(), box: [st.left + 12, st.bottom - 11, st.width - 24, 3], ink: getComputedStyle(e).color, dark: false }); });
      document.querySelectorAll('#card .gslot').forEach((g, i) => { if (i > 1) return; const q = g.getBoundingClientRect(), lab = g.querySelector('i'); J.push({ k: 'gear label ' + i, box: [q.right - 8, q.top + 3, 4, 10], ink: getComputedStyle(lab).color, dark: true }); });
      const dn = r('#done'); J.push({ k: 'DONE', box: [dn.right - 9, dn.top + 8, 4, dn.height - 16], ink: col('#done'), dark: false });
      return J;
    });
    const cr1 = await contrasts(p, jobs);
    /* RE-AIMED 12/6 BY UI TEN (rule 549): his eight are read on STATS (one tap on its tab), on the screen they live on; then back */
    await p.evaluate(() => document.querySelector('#views button[data-view="man"]').click()); await p.waitForTimeout(600);
    const crS = await contrasts(p, await p.evaluate(() => { const J = [];
      document.querySelectorAll('#card .stats div > span:first-child').forEach((e, i) => { if (i >= 2) return; const n = e.parentNode.querySelector('.bst-n'), q = n && n.getBoundingClientRect();
        if (q) J.push({ k: 'stat ' + e.parentNode.dataset.stat, box: [q.left + 1, q.bottom - 2, Math.max(1, q.width - 2), 1], ink: getComputedStyle(n).color, dark: false }); });
      return J; }));
    await p.evaluate(() => document.querySelector('#views button[data-view="bag"]').click()); await p.waitForTimeout(600);
    await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(300);
    /* RE-AIMED 12/6 BY UI TEN: the stash's head is read just right of its words (its text's own box), as every press here is; its element
       runs the row's whole width (flex 1), so its right end sat on the camp, nowhere near a letter (1.13 to 1 on main 4f105f022 too) */
    const jobs2 = await p.evaluate(() => { const e = document.querySelector('#tabs .n'), rg = document.createRange(); rg.selectNodeContents(e); const h = rg.getBoundingClientRect();
      if (h.width < 1 || getComputedStyle(e).display === 'none') return [];   /* the phone says STASH n/36 while it is up (the camp's sheet hides this one): a word not on the glass is not read */
      return [{ k: 'the stash\'s head', box: [h.right + 2, h.top + 2, 3, Math.max(2, h.height - 4)], ink: getComputedStyle(e).color, dark: true }]; });   /* RE-AIMED UI 10/25: the old line head is gone; the stash's head reads on the same ground */
    const cr = cr1.concat(crS, await contrasts(p, jobs2));
    ok('EVERY WORD ON HIS PAGE PASSES 4.5 TO 1 ON WHAT IT SITS ON, PLAIN AND IN THE SUN', cr.length >= 8 && passes(cr), worst(cr) + ' | ' + show(cr));

    /* CLIMBING: a point to spend (the screen's own state, as a level-up leaves it), then a real finger */
    const sel = await p.evaluate(() => { const S = BohemiaRosterScreen.state; S.crew[S.sel].points = 1; S.view = 'bag';   /* RE-AIMED 12/2 BY UI SIX (rule 508), 12/6 BY UI TEN (rule 549): on INVENTORY, the STATS tab is the pick (gold while a point waits) */ const c = document.querySelector('.cell.sel'); c.scrollIntoView({ block: 'center' }); const r = c.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
    await p.touchscreen.tap(sel.x, sel.y); await p.waitForTimeout(900);   /* the cells take a finger, not a click: the tap redraws his page */
    /* UI 10/23 [the UI the Crashbox way]: a press is now a tin slab lit from the left, its right bevel in shade, so a word is read
       against the ground just right of the word itself (its text's own box), not against the bevel (tb, in both reads below) */
    const pk = await p.evaluate(() => { const tb = el => { const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n, best = null; while ((n = tw.nextNode())) if (n.textContent.trim() && (!best || n.textContent.trim().length > best.textContent.trim().length)) best = n; const r = el.getBoundingClientRect(); if (!best) return [r.right - 7, r.top + 4, 3, r.height - 12]; const rg = document.createRange(); rg.selectNodeContents(best); const t = rg.getBoundingClientRect(); return [t.right + 2, t.top + 2, 3, Math.max(2, t.height - 4)]; }; const b = document.querySelector('#views button[data-view="man"].perk'); if (!b) return null; b.scrollIntoView({ block: 'center' }); const r = b.getBoundingClientRect(), cs = getComputedStyle(b);
      return { x: r.x + r.width / 2, y: r.y + r.height / 2, w: r.width, h: r.height, bg: cs.backgroundImage, align: cs.textAlign, fam: cs.fontFamily.split(',')[0].replace(/["']/g, ''), ink: cs.color, box: tb(b) }; });
    ok('CLIMBING: WITH A POINT TO SPEND THE PICK IS LIT AMBER, STAMPED, READ FROM THE LEFT', !!pk && (/rgb\(244, 207, 124\)/.test(pk.bg) || /ui_kit\/tin_amber/.test(pk.bg)) && pk.align === 'left' && pk.fam === 'BohemiaCasing' && pk.h >= 44, pk ? pk.bg.slice(0, 40) + ' ' + pk.align + ' ' + pk.fam + ' ' + Math.round(pk.w) + 'x' + Math.round(pk.h) : 'no pick');
    /* RE-AIMED 12/6 BY UI TEN: the pick's words are read while it is the pick (before the finger turns it into the tab he is on); the
       leg read them after the tap, against the pressed tab's own ground (1.23 to 1 on main 4f105f022 too) */
    const cPick = pk ? await contrasts(p, [{ k: 'the pick', box: pk.box, ink: pk.ink, dark: false }]) : [];
    if (pk) {
      await p.touchscreen.tap(pk.x, pk.y); await p.waitForTimeout(800);
      const pl = await p.evaluate(() => { const tb = el => { const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n, best = null; while ((n = tw.nextNode())) if (n.textContent.trim() && (!best || n.textContent.trim().length > best.textContent.trim().length)) best = n; const r = el.getBoundingClientRect(); if (!best) return [r.right - 7, r.top + 4, 3, r.height - 12]; const rg = document.createRange(); rg.selectNodeContents(best); const t = rg.getBoundingClientRect(); return [t.right + 2, t.top + 2, 3, Math.max(2, t.height - 4)]; }; /* RE-AIMED 12/6 BY UI TEN (VAMILY rule 543, Paolo 12/6: 'you have the UI of the perks way too big. They don't need to be that fucking big'):
           the perks are his tree on STATS, every one a small square with its picture on the county form, the words in the said line on the first
           tap; what is read on the form are its words (the row names, the form's head), each on the paper */
        /* RE-AIMED 12/13 BY PERKS ONE (ask row 1117): the tree is the tape now (slices/bohemia_perk_tree.js), each perk its drawing on a canvas
           (slices/perk_icons_tape/), its words light on the ghost with the camera's halo: a word's ground is read on the side of its own ink */
        const sq = [...document.querySelectorAll('#ptree .pk')].filter(b => b.getBoundingClientRect().height > 0).map(b => { const r = b.getBoundingClientRect(), im = b.querySelector('img'), cv = b.querySelector('canvas'); return { t: b.dataset.perk, w: r.width, h: r.height, pic: (!!im && im.complete && im.naturalWidth > 0) || (!!cv && cv.dataset.drawn === '1') }; });
        const words = [...document.querySelectorAll('#ptree .prow>i, #ptree .phd b, #ptree .phd em')].filter(e => e.getBoundingClientRect().height > 0).slice(0, 6).map(e => {   /* RE-AIMED 12/12 (UI SIXTEEN, rule 607): the tree is turned like a negative (filter invert + hue-rotate 180): the ink on the glass is the turned ink */
          let ink = getComputedStyle(e).color;
          for (let a = e; a && a.nodeType === 1; a = a.parentElement) if (/invert\(1\)/.test(getComputedStyle(a).filter)) { const c = ink.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number).map(v => 255 - v), M = [[-0.574, 1.43, 0.144], [0.426, 0.43, 0.144], [0.426, 1.43, -0.856]];
            ink = 'rgb(' + M.map(r => Math.max(0, Math.min(255, Math.round(r[0] * c[0] + r[1] * c[1] + r[2] * c[2])))).join(', ') + ')'; }
          return { t: e.textContent, ink, box: tb(e) }; });
        return { sq, words }; });
      ok('  a real finger opens his tree: all 51 perks small squares with their pictures, none bigger than 30 points (rule 543)', pl.sq.length === 51 && pl.sq.every(b => b.pic && b.h <= 30 && b.w <= 30), pl.sq.length + ' perks: ' + pl.sq.slice(0, 3).map(b => b.t + ' ' + Math.round(b.w)).join(', '));
      const inkDark = ink => { const c = (ink.match(/\d+(\.\d+)?/g) || [0, 0, 0]).slice(0, 3).map(Number); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] < 128; };   /* dark ink on paper: its ground the light side; light ink on the tape: the dark side */
      const c2 = cPick.concat(await contrasts(p, [].concat(pl.words.map((w, i) => ({ k: 'the form ' + i + ' ' + w.t.slice(0, 12), box: w.box, ink: w.ink, dark: inkDark(w.ink) })))));
      ok('  and the pick\'s and the tree\'s words pass 4.5 to 1 plain and in the sun', passes(c2), worst(c2));
    } else { ok('  a real finger opens the perks', false, 'no pick'); ok('  and the words pass', false); }
    ok('  no page error', !(d.errs && d.errs.length), (d.errs || []).slice(0, 2).join(' | '));
    await d.close();
  }

  /* ---------- the posts ---------- */
  console.log('\n  -- the posts, at a town\'s hall\n');
  {
    const d = await open({ file: 'BOHEMIA_SETTLEMENT_SCREEN.html', bare: true });
    const q = d.page;
    const t0 = Date.now(); while (Date.now() - t0 < 20000) { if (await q.evaluate(() => window.BohemiaSettlement && BohemiaSettlement.where('hall'))) break; await q.waitForTimeout(200); }
    await q.waitForTimeout(1200);
    await q.evaluate(() => BohemiaSettlement.open({ place: { name: 'Church', tier: 'town', district: 'commercial' }, traits: [], batteries: 200, day: 3 })); await q.waitForTimeout(1200);
    const xy = await q.evaluate(() => BohemiaSettlement.where('hall')); await q.mouse.click(xy.x, xy.y); await q.waitForTimeout(1200);
    /* RE-AIMED 10/26 (UI THREE): a card's eight are one column of bars now (rule 247(c)), so a card is taller; the first card is
       brought onto the glass before its words are read, as a thumb would */
    await q.evaluate(() => { const h = document.querySelector('#sbody .hire'); if (h) h.scrollIntoView({ block: 'center' }); }); await q.waitForTimeout(400);
    const H = await q.evaluate(() => [...document.querySelectorAll('#sbody .hire')].map(h => { const r = h.getBoundingClientRect(), hs = h.querySelector('.hstats'), sr = hs.getBoundingClientRect(), nm = h.querySelector('.nm'), a = h.querySelector('.act');
      return { y: r.top, bg: getComputedStyle(h).backgroundImage, tape: getComputedStyle(h, '::before').backgroundImage, receipt: getComputedStyle(hs).backgroundImage, nmFam: getComputedStyle(nm).fontFamily.split(',')[0].replace(/["']/g, ''),
        typed: (h.textContent.match(/★/g) || []).length, drawn: h.querySelectorAll('.bmstar').length, drawnW: [...h.querySelectorAll('.bmstar')].every(e => Math.round(e.getBoundingClientRect().width) === 7),   /* rule 146(e), was >= 9 */
        actH: a ? a.getBoundingClientRect().height : 0, onScreen: r.top >= 0 && r.bottom <= innerHeight,
        jobs: [{ k: 'name', box: [r.right - 10, nm.getBoundingClientRect().top + 2, 5, nm.getBoundingClientRect().height - 4], ink: getComputedStyle(nm).color, dark: true },
               (() => { const n = hs.querySelector('.bst-n'), qn = n && n.getBoundingClientRect();   /* RE-AIMED 10/26 (UI THREE): the number's own tag */
                 return qn ? { k: 'stats', box: [qn.left + 1, qn.bottom - 2, Math.max(1, qn.width - 2), 1], ink: getComputedStyle(n).color, dark: false }
                   : { k: 'stats', box: [sr.left + 10, sr.bottom - 10, sr.width - 20, 3], ink: getComputedStyle(hs.querySelector('span')).color, dark: false }; })()] }; }));
    ok('THE POSTS: EVERY HIRE CARD IS A TAPED CARDBOARD CARD, THE STATS ON A RECEIPT, THE NAME STAMPED', H.length >= 2 && H.every(h => /url\(/.test(h.bg) && /url\(/.test(h.tape) && /url\(/.test(h.receipt) && h.nmFam === 'BohemiaCasing'), H.length + ' cards');
    ok('  the stars drawn, none typed, and the Hire line 44 points', H.every(h => h.typed === 0 && h.drawnW && h.actH >= 44) && H.some(h => h.drawn > 0), H.map(h => h.drawn + ' drawn ' + Math.round(h.actH)).join(', '));
    const vis = H.filter(h => h.onScreen);
    const c3 = await contrasts(q, [].concat(...vis.map((h, i) => h.jobs.map(j => Object.assign({}, j, { k: 'card ' + i + ' ' + j.k })))));
    ok('  and its words pass 4.5 to 1 plain and in the sun', c3.length >= 2 && passes(c3), worst(c3));
    ok('  no page error', !(d.errs && d.errs.length), (d.errs || []).slice(0, 2).join(' | '));
    await d.close();
  }
  done();
})().catch(e => { console.error(e); process.exit(1); });
