#!/usr/bin/env node
/* ============================================================================
   THE SLOP HUNT, SCREENS (12/15/26; ask row 1226, Paolo 12/15: 'BRO IS IT POSSIBLE YOU JUST FR HUNT DOWN ALL THE DOGSHIT AI SLOP IN THE
   GAME TO CLEAN IT UP HOLY FUCK THAT WOULD BE FUCKING NICE'). One regression leg for every class of slop SLOP HUNT SCREENS fixed on the
   menus and screens that are not the map, a town or a fight; every leg has a planted red. The scorecard:
   records/BOHEMIA_SLOP_HUNT_SCREENS_12_15_26.md.

   S1 INVISIBLE WORDS: every word on the crew screen over the camp wears the light ink (the .grow lines, 'More room: a pickup bed...',
      were the old card's dim 9 px on the dirt). Static: the camp-live rule names .grow with a light colour. Live: #baggrow on the
      bag page reads at a luminance of .7 or more.
   S2 A DASH IN AN EMPTY SLOT: an empty gear slot shows the faint shape of what goes in it (.slotghost), never '—'. Static: slotEl
      writes no dash. Live: every empty gear slot on the bag page holds a .slotghost and no dash.
   S3 A PICTURE AWAY FROM ITS ROW: the brightness test picture sits in the BRIGHT row (it floated into the hole beside MUTE). Static:
      the card's mark() puts it in the row. Live: #setcalib's row is #setbright's row, its middle inside that row.
   S4 A NAME SAID TWICE: the MAIN QUEST page says a giver and his place once ('WENDELL · WENDELL'S LINKS'). Static: mainHtml says
      them through whoAt. Live: BohemiaPhone.whoAt on four cases.
   S5 TWO TRUTHS FOR ONE SWITCH: the new company's door and the settings card say the same fights (the door promised 'one man
      smaller', a number nothing reads). Static: the door's three lines are party_math.json's .short and no line promises a man more
      or fewer. Live: the door's own buttons say the file's lines.
   P  every leg's check run again on a planted break (in the source, and on the live page) goes red
   Z  nothing threw
   node gates/slop_hunt_screens_gate.js [--static]   (about 2 min; --static 1 s)
   ============================================================================ */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.dirname(__dirname);
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const STATIC = process.argv.includes('--static');

/* ---- the static checks, each a function on the text so a planted break can be fed to the same function ---- */
function s1(roster) {
  const m = roster.match(/html\.bm-camp-live\[data-bm-roster\]:not\(#bm-x\) body \.grow\{([^}]*)\}/);
  if (!m) return ['no camp-live rule for .grow'];
  const c = m[1].match(/color:\s*#([0-9a-f]{6})/i); if (!c) return ['the .grow rule sets no colour'];
  const v = parseInt(c[1], 16), lum = (0.2126 * (v >> 16 & 255) + 0.7152 * (v >> 8 & 255) + 0.0722 * (v & 255)) / 255;
  return lum >= 0.7 ? [] : ['the .grow ink is dark (' + lum.toFixed(2) + ')'];
}
function s2(roster) {
  const a = roster.indexOf('function slotEl('), b = roster.indexOf('\n}\n', a); if (a < 0 || b < 0) return ['no slotEl'];
  const body = roster.slice(a, b), why = [];
  if (/textContent\s*=\s*[^;]*['"][—–-]['"]/.test(body)) why.push('slotEl writes a dash');
  if ((body.match(/slotGhost\(sl\)/g) || []).length < 3) why.push('slotGhost used ' + (body.match(/slotGhost\(sl\)/g) || []).length + ' times, not 3');
  if (!/function slotGhost\(sl\)/.test(roster)) why.push('no slotGhost');
  return why;
}
function s3(noScroll) {
  return /bri\.parentNode\.appendChild\(cal\)/.test(noScroll) && /ctl\.id === 'setcalib'/.test(noScroll) ? [] : ['the brightness picture is not put in its row'];
}
function s4(phone) {
  const why = [];
  if (!/function whoAt\(name, place\)/.test(phone)) why.push('no whoAt');
  const a = phone.indexOf('function mainHtml('), b = phone.indexOf('\n  }\n', a), body = phone.slice(a, b);
  if (!/whoAt\(x\.who\.name/.test(body)) why.push('mainHtml says the giver without whoAt');
  if (/esc\(x\.who\.name\) \+ ' \\u00b7 '/.test(body)) why.push('mainHtml glues name and place');
  return why;
}
function s5(alpha, pm) {
  const why = [], lv = (pm.difficulty_levels || {}).value || [];
  const m = alpha.match(/var COMBAT = \[([\s\S]*?)\];/); if (!m) return ['no door COMBAT'];
  lv.forEach(d => {
    if (!d.short) { why.push(d.id + ' has no short line'); return; }
    const row = m[1].match(new RegExp("id:'" + d.id + "'[^}]*sub:'((?:[^'\\\\]|\\\\.)*)'"));
    const sub = row ? row[1].replace(/\\'/g, "'") : null;
    if (sub !== d.short) why.push(d.id + ': the door says "' + sub + '", the file "' + d.short + '"');
  });
  if (/one man (smaller|bigger)/i.test(m[1])) why.push('a line promises one man more or fewer');
  if (!/loadFights\(\)/.test(alpha)) why.push('the door never reads the file');
  return why;
}

const roster = rd('slices/BOHEMIA_ROSTER_SCREEN.html'), noScroll = rd('slices/bohemia_ui_no_scroll.js'), phone = rd('slices/bohemia_phone.js');
const alpha = rd('slices/BOHEMIA_ALPHA_0_9.html'), demo = rd('slices/BOHEMIA_DEMO.html'), pm = JSON.parse(rd('records/target/bb/party_math.json'));
let w;
w = s1(roster); ok('S1 every word on the crew screen over the camp wears the light ink', !w.length, w.join('; ') || null);
w = s2(roster); ok('S2 an empty gear slot shows its shape, never a dash', !w.length, w.join('; ') || null);
w = s3(noScroll); ok('S3 the brightness picture sits in the BRIGHT row', !w.length, w.join('; ') || null);
w = s4(phone); ok('S4 the MAIN QUEST page says a giver and his place once', !w.length, w.join('; ') || null);
w = s5(alpha, pm); ok('S5 the door and the settings say the same fights (alpha)', !w.length, w.join('; ') || null);
w = s5(demo, pm); ok('S5 the same in the demo cut', !w.length, w.join('; ') || null);
/* the planted reds, on the source */
ok('P1 a dim .grow ink goes red', s1(roster.replace(/(body \.grow\{color:)#f6ecd6/, '$1#6a5a3e')).length > 0);
ok('P2 a dash back in an empty slot goes red', s2(roster.replace("else { d.appendChild(slotGhost(sl)); }   /* SLOP", "else { var e = document.createElement('b'); e.textContent = '—'; d.appendChild(e); }   /* SLOP")).length > 0);
ok('P3 the picture left as the card\'s own item goes red', s3(noScroll.replace('bri.parentNode.appendChild(cal)', 'card.insertBefore(cal, bri.parentNode.nextSibling)')).length > 0);
ok('P4 the name glued before its place goes red', s4(phone.replace('esc(whoAt(x.who.name, x.place || x.town || \'\'))', "esc(x.who.name) + ' \\u00b7 ' + esc(x.place || x.town || '')")).length > 0);
ok('P5 the old promise back on the door goes red', s5(alpha.replace("sub:'your shots land more, theirs less; harder men come late'", "sub:'every enemy crew is one man smaller'"), pm).length > 0);

if (STATIC) { console.log('\nSLOP HUNT SCREENS (static): ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); }

(async () => {
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: 'phone_portrait', fog: false, engage: false, arm });
  const page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  const roster = () => page.frames().find(f => /BOHEMIA_ROSTER_SCREEN/.test(f.url()));
  try {
    await d.fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company, null, { timeout: 180000 });
    await page.waitForTimeout(1500);
    /* S5 live: the door's own buttons (built before BEGIN, still in the page) */
    const door = await page.evaluate(() => { const o = {}; document.querySelectorAll('#newco button[data-k="combat"]').forEach(b => { const s = b.querySelector('small'); o[b.dataset.v] = s ? s.textContent : null; }); return o; });
    const want = {}; (pm.difficulty_levels.value || []).forEach(x => { want[x.id] = x.short; });
    ok('S5 live: the door\'s fights buttons say the file\'s lines', Object.keys(want).every(k => door[k] === want[k]), JSON.stringify(door));
    /* S1 + S2 live: the crew screen's bag page */
    await page.evaluate(() => window.BohemiaPhone && BohemiaPhone.press('crew'));
    let rf = null; for (let i = 0; i < 40 && !rf; i++) { await page.waitForTimeout(250); rf = roster(); }
    ok('the crew screen opened', !!rf);
    if (rf) {
      await rf.waitForFunction(() => document.querySelector('.gslot'), null, { timeout: 20000 }).catch(() => {});
      await page.waitForTimeout(800);
      for (const f of page.frames()) { const L = f.getByText('INVENTORY', { exact: true }); try { if (await L.count() && await L.first().isVisible()) { await L.first().click({ timeout: 3000 }); break; } } catch (e) {} }
      await page.waitForTimeout(1500);
      const look = () => rf.evaluate(() => {
        const lum = c => { const m = String(c).match(/\d+(\.\d+)?/g); if (!m) return 0; return (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) / 255; };
        const g = document.getElementById('baggrow'), gs = g && !g.hidden && g.textContent.trim() ? getComputedStyle(g) : null;
        const slots = [].slice.call(document.querySelectorAll('.gslot')).filter(s => s.offsetWidth > 0 && !s.classList.contains('full') && !s.classList.contains('both') && !s.querySelector('.spare'));
        return { camp: document.documentElement.classList.contains('bm-camp-live'), grow: gs ? { lum: lum(gs.color), text: g.textContent.slice(0, 60) } : null,
          empty: slots.map(s => ({ slot: s.dataset.slot, ghost: !!s.querySelector('.slotghost'), dash: /[—–]|^\s*-\s*$/.test([].map.call(s.querySelectorAll('b'), b => b.textContent).join('')) })) };
      });
      const a = await look();
      ok('S1 live: the stash line reads over the camp (luminance .7 or more)', !a.grow || a.grow.lum >= 0.7, a.grow ? a.grow.lum.toFixed(2) + ' "' + a.grow.text + '"' : 'no line on this save');
      ok('S2 live: every empty gear slot holds its shape and no dash', a.empty.length > 0 && a.empty.every(e => e.ghost && !e.dash), JSON.stringify(a.empty));
      /* the planted reds on the live page */
      await rf.evaluate(() => { const g = document.getElementById('baggrow'); if (g) g.style.setProperty('color', '#4a3b2c', 'important');
        const s = [].slice.call(document.querySelectorAll('.gslot')).find(x => x.querySelector('.slotghost')); if (s) { s.querySelector('.slotghost').remove(); const b = document.createElement('b'); b.className = 'v'; b.textContent = '—'; s.appendChild(b); } });
      const p = await look();
      ok('P1 live: a dim stash line goes red', !p.grow || p.grow.lum < 0.7);
      ok('P2 live: a dash in an empty slot goes red', !(p.empty.length > 0 && p.empty.every(e => e.ghost && !e.dash)));
      await rf.evaluate(() => { const g = document.getElementById('baggrow'); if (g) g.style.removeProperty('color'); });
      for (const f of page.frames()) { const L = f.getByText('DONE', { exact: true }); try { if (await L.count() && await L.first().isVisible()) { await L.first().click({ timeout: 3000 }); break; } } catch (e) {} }
      await page.waitForTimeout(2500);
    }
    /* S3 live: the settings card */
    await page.evaluate(() => window.BohemiaPhone && BohemiaPhone.open('settings'));
    await page.waitForTimeout(2500);
    const cal = () => page.evaluate(() => { const b = document.getElementById('setbright'), c = document.getElementById('setcalib'); if (!b || !c) return null;
      const row = b.closest('.setrow'), rr = row.getBoundingClientRect(), cr = c.getBoundingClientRect(), mid = cr.top + cr.height / 2;
      return { inRow: c.closest('.setrow') === row, mid: Math.round(mid), row: [Math.round(rr.top), Math.round(rr.bottom)], shown: cr.width > 8 && cr.height > 8 }; });
    const c3 = await cal();
    ok('S3 live: the brightness picture is in the BRIGHT row, beside the slider', !!c3 && c3.inRow && c3.shown && c3.mid >= c3.row[0] && c3.mid <= c3.row[1], JSON.stringify(c3));
    await page.evaluate(() => { const c = document.getElementById('setcalib'), card = document.getElementById('setcard'); card.insertBefore(c, card.firstChild); });
    const p3 = await cal();
    ok('P3 live: the picture moved out of its row goes red', !(p3 && p3.inRow && p3.mid >= p3.row[0] && p3.mid <= p3.row[1]));
    /* S4 live: the phone's one way of saying a giver and his place */
    const s4l = await page.evaluate(() => { const W = window.BohemiaPhone && BohemiaPhone.whoAt; if (!W) return null;
      return [W('Wendell', "WENDELL'S LINKS, ON THE STEW ROW"), W('Old Ruth', 'the Church steps'), W('Marta', ''), W('', 'the dam')]; });
    ok('S4 live: a place that names him stands alone, else name · place', !!s4l && s4l[0] === "WENDELL'S LINKS, ON THE STEW ROW" && s4l[1] === 'Old Ruth · the Church steps' && s4l[2] === 'Marta' && s4l[3] === 'the dam', JSON.stringify(s4l));
  } catch (e) { ok('the walk ran', false, String(e).slice(0, 200)); }
  ok('Z nothing threw', errs.length === 0, errs.slice(0, 2).join(' | ') || null);
  await d.close();
  console.log('\nSLOP HUNT SCREENS: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
