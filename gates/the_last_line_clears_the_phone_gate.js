/* THE LAST LINE CLEARS THE PHONE (HUNT ONE 12/12/26, VAMILY rule 626, ask row 1100; records/BOHEMIA_HUNT_ONE_EVERYTHING_ANNOYING_12_12_26.md
   #7; rule 279: words never under the phone; his standing screen laws 1 and 2).
   MEASURED on the demo (BUILD 12/12r), upright: the town's last line ('On your map: Clear the old TV station for the pirate radio, for
   Rook.') ran the glass's whole width and its second half sat under the phone, cut.
     L1 per screen (the demo, upright and sideways): a town is open with the phone standing
     L2 a long last line: not one letter of it is under the phone (every text box of the line clear of the phone's box)
     L3 the whole line is still read on the glass (its last letter on the glass) and it is not squeezed under 160 px wide
     L4 nothing threw
   node gates/the_last_line_clears_the_phone_gate.js */
'use strict';
const path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
let pass = 0, fail = 0;
const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (x !== undefined ? '  [' + x + ']' : '')); };
const LINE = 'On your map: Clear the old TV station for the pirate radio, for Rook. Then back to Anarchists to be paid, and the bar is open.';

(async () => {
  const errs = [];
  for (const prof of ['phone_portrait', 'phone_landscape']) {
    const name = prof === 'phone_portrait' ? 'UPRIGHT' : 'SIDEWAYS';
    let d;
    try { d = await drive.open({ profile: prof, fog: true }); }   /* the stranger's game: a new game starts in a town (a gate's default is the bench valley, on the map) */ catch (e) { ok('L1 ' + name + ': the demo boots [' + String(e.message).slice(0, 160) + ']', false); continue; }
    d.page.on('pageerror', e => errs.push(name + ': ' + String(e.message).slice(0, 160)));
    try {
      const p = d.page;
      let sf = null;
      const isTown = () => !!(window.BohemiaSettlement && BohemiaSettlement.state && BohemiaSettlement.state.place && document.getElementById('heard'));
      for (let i = 0; i < 120 && !sf; i++) {
        for (const f of p.frames().filter(f => /BOHEMIA_SETTLEMENT_SCREEN/.test(f.url()))) { if (await f.evaluate(isTown).catch(() => false)) { sf = f; break; } }
        if (!sf) await p.waitForTimeout(500); }
      const ph = await p.evaluate(() => { try { const r = window.BOH_PHONE_RECT && BOH_PHONE_RECT(); return r && r.width > 0 ? { l: r.left, t: r.top, r: r.right, b: r.bottom } : null; } catch (e) { return null; } });
      ok('L1 ' + name + ': a town is open with the phone standing', !!sf && !!ph, sf ? (ph ? 'phone ' + Math.round(ph.l) + ',' + Math.round(ph.t) + '..' + Math.round(ph.r) + ',' + Math.round(ph.b) : 'no phone') : 'no town');
      if (sf && ph) {
        await sf.evaluate(() => { try { if (BohemiaSettlement.state.open) document.getElementById('close').click(); } catch (e) {} });
        await p.waitForTimeout(300);
        await sf.evaluate((t) => { document.getElementById('heard').textContent = t; }, LINE); await p.waitForTimeout(250);   /* the screen's own code is closed over; the line's words are what the town would say */
        /* RE-AIMED 12/13 BY SWEEP ONE (ask row 1118, his screen laws 8 and 16, records/BOHEMIA_SWEEP_ONE_EVERYTHING_CONNECTED_12_13_26.md #1):
           the newer rule takes the town's last line off the glass entirely; it is the phone's post (__THE_LINE_GOES_IN_THE_PHONE__). So
           L2 holds when the line has no box on the glass at all, and L3 reads the whole line in the phone's strip. */
        const inPhone = await sf.evaluate(() => document.documentElement.classList.contains('heard-in-phone') && getComputedStyle(document.getElementById('heard')).display === 'none');
        if (inPhone) {
          ok('L2 ' + name + ': not one letter of the town\'s last line is under the phone (it is not on the glass: the phone\'s post, SWEEP ONE)', true, 'no box on the glass');
          await sf.evaluate((t) => { window.parent.ctLineToPhone(t); }, LINE);
          let st = ''; for (let i = 0; i < 16; i++) { st = await p.evaluate(() => ((document.querySelector('#bohphone .home .bpfd') || {}).textContent || '').replace(/\s+/g, ' ')); if (/Clear the old TV station/.test(st)) break; await p.waitForTimeout(250); }
          ok('L3 ' + name + ': the whole line reads in the phone\'s strip', /Clear the old TV station/.test(st), st.slice(0, 100));
        } else {
        const fo = await (await sf.frameElement()).boundingBox();
        const r = await sf.evaluate(() => { const hd = document.getElementById('heard'); const rg = document.createRange(); rg.selectNodeContents(hd);
          const rs = [].map.call(rg.getClientRects(), q => ({ l: q.left, t: q.top, r: q.right, b: q.bottom })).filter(q => q.r - q.l > 0.5);
          const cs = getComputedStyle(hd), box = hd.getBoundingClientRect();
          return { rs, w: box.width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), vh: innerHeight, vw: innerWidth }; });
        const rs = r.rs.map(q => ({ l: q.l + fo.x, t: q.t + fo.y, r: q.r + fo.x, b: q.b + fo.y }));
        const under = rs.filter(q => q.r > ph.l + 0.5 && q.l < ph.r - 0.5 && q.b > ph.t + 0.5 && q.t < ph.b - 0.5);
        ok('L2 ' + name + ': not one letter of the town\'s last line is under the phone', rs.length > 0 && under.length === 0,
          rs.length + ' text boxes, ' + under.length + ' under the phone' + (under[0] ? ' (first at ' + Math.round(under[0].l) + ',' + Math.round(under[0].t) + ')' : ''));
        const lastB = rs.length ? Math.max.apply(null, rs.map(q => q.b)) : 0, vh = await p.evaluate(() => innerHeight);
        ok('L3 ' + name + ': the whole line is on the glass and has room to read (160 px or more wide)', rs.length > 0 && lastB <= vh + 0.5 && r.w >= 160,
          'last letter at ' + Math.round(lastB) + ' of ' + vh + ', text width ' + Math.round(r.w));
        }
      }
    } catch (e) { ok(name + ': the town ran', false, e && e.message); }
    await d.close();
  }
  ok('L4 nothing threw', errs.length === 0, errs.slice(0, 2).join(' | '));
  console.log('=== THE LAST LINE CLEARS THE PHONE: ' + pass + ' passed, ' + fail + ' failed ===');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('  FAIL the gate threw: ' + (e && e.stack || e)); console.log('=== THE LAST LINE CLEARS THE PHONE: ' + pass + ' passed, ' + (fail + 1) + ' failed ==='); process.exit(1); });
