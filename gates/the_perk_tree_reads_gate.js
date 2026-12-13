#!/usr/bin/env node
/* ============================================================================
   THE PERK TREE READS (PERKS ONE, 12/13/26; ask row 1117; Paolo 12/13: 'The perk tree is still ugly as fuck... Did you come up with
   any solutions, bro?'; the design records/BOHEMIA_PERKS_ONE_THE_PERK_TREE_12_13_26.md, its section 11).

   THE DATA (no browser):
     D1 every perk has its drawn icon: slices/perk_icons_tape/<id>.png, 16 x 16, 40+ drawn pixels, a black edge, 3+ colours (no
        silhouette, no blank), no two the same drawing
     D2 every perk's words fit: its 'short' 10 words or fewer and 60 characters or fewer, its name 22 characters or fewer
     D3 BOHEMIAN (rule 615): no old stat word in a short line (speed, defense, hitpoints, fatigue, resolve, melee/ranged skill)
     D4 the tree draws no panel of its own: its head, its rows and its teach line stand on THE STANDARD's ghost (var(--u-tape-ghost)),
        the box itself has no background, and no colour is typed outside a var() fallback but the three looks' inks
     D5 the old paper is gone for real: the crew screen has no '.ptree' rule and loads the renderer; drawTree hands the engine's tree to
        BohemiaPerkTree.draw; the look file's invert list has no '.ptree'
   THE GLASS (the demo through its own door, the stranger's kit; a phone upright 390 x 844, on its side 844 x 390, a cheap laptop):
     G1 the crew screen came out of the phone (BohemiaPop's log: id crew, from phone)
     G2 51 squares, 7 rows, row 4 two lines; every square a drawn canvas at a whole multiple of 16; none under the phone, none past
        the glass, nothing scrolls
     G3 colour is his: a taken perk's drawing is in colour, a can-take one in black and white (read off the canvases)
     G4 one tap reads: nothing taken, it is lit, the phone's card says its name and its ten words
     G5 a held finger reads and takes nothing (the phone a mouse cannot hold: the laptop skips it)
     G6 the phone's TAKE IT takes the lit perk (one point spent)
     G7 a double tap on another takes it
     G8 no old stat word on the card; nothing threw
     G9 upright at the biggest UI SIZE (LARGEST): the tree still clears the phone and the glass, nothing scrolls (rule 607(b))
   PLANTS: --plant P1 (an icon missing) | P2 (an eleven-word line) | P3 (the old paper rule back): each goes red.
   node gates/the_perk_tree_reads_gate.js [--data] [--plant P1|P2|P3] [--out dir]
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
const ARG = process.argv.slice(2), PLANT = ARG.includes('--plant') ? (ARG[ARG.indexOf('--plant') + 1] || '').toUpperCase() : '', DATA_ONLY = ARG.includes('--data') || !!PLANT;
const OUT = ARG.includes('--out') ? ARG[ARG.indexOf('--out') + 1] : path.join(require('os').tmpdir(), 'perk_tree_reads');
let ok_n = 0, bad_n = 0;
const ok = (c, what, why) => { if (c) ok_n++; else bad_n++; console.log((c ? '  ok   ' : '  FAIL ') + what + (why !== undefined && why !== '' ? '  [' + String(why).slice(0, 300) + ']' : '')); };
const OLD_STAT = /\b(speed|defen[cs]e|hit ?points?|fatigue|resolve|melee skill|ranged skill|skills)\b/i;

function data() {
  const T = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/perk_translation.json'), 'utf8')).rows;
  const ids = T.map(r => r.id);
  if (PLANT === 'P1') ids.push('a_perk_nobody_drew');
  /* D1: the icons, read by the same python the icons are made with (PIL) */
  const py = "import json,sys,os\nfrom PIL import Image\nout={}\nfor id in json.loads(sys.argv[1]):\n  f=os.path.join(sys.argv[2],id+'.png')\n  if not os.path.exists(f): out[id]=None; continue\n  im=Image.open(f).convert('RGBA'); b=im.tobytes(); px=[tuple(b[i:i+4]) for i in range(0,len(b),4)]\n  drawn=[p for p in px if p[3]>0]\n  out[id]={'w':im.size[0],'h':im.size[1],'drawn':len(drawn),'edge':sum(1 for p in drawn if p[0]+p[1]+p[2]<90),'colours':len(set(p[:3] for p in drawn)),'key':''.join('%02x%02x%02x%02x'%p for p in px)}\nprint(json.dumps(out))";
  let S = {};
  try { S = JSON.parse(cp.execFileSync('python3', ['-c', py, JSON.stringify(ids), path.join(ROOT, 'slices/perk_icons_tape')], { encoding: 'utf8', maxBuffer: 1 << 24 })); }
  catch (e) { ok(false, 'D1 the icons could be read', String(e).slice(0, 200)); return; }
  const miss = ids.filter(id => !S[id]), small = ids.filter(id => S[id] && (S[id].w !== 16 || S[id].h !== 16)),
    thin = ids.filter(id => S[id] && (S[id].drawn < 40 || S[id].edge < 8 || S[id].colours < 3)), seen = {}, same = [];
  ids.forEach(id => { if (!S[id]) return; if (seen[S[id].key]) same.push(id + '=' + seen[S[id].key]); seen[S[id].key] = id; });
  ok(!miss.length && !small.length && !thin.length && !same.length, 'D1 EVERY PERK HAS ITS DRAWN ICON: ' + ids.length + ' perks, each slices/perk_icons_tape/<id>.png, 16 x 16, a real drawing (40+ pixels, a black edge, 3+ colours), no two alike',
    [miss.length ? 'missing ' + miss.join(',') : '', small.length ? 'not 16x16 ' + small.join(',') : '', thin.length ? 'blank or a silhouette ' + thin.join(',') : '', same.length ? 'the same ' + same.join(',') : ''].filter(Boolean).join('; '));
  /* D2, D3: the words */
  const rows = T.map(r => Object.assign({}, r));
  if (PLANT === 'P2') rows[0].short = 'One two three four five six seven eight nine ten eleven.';
  const long = rows.filter(r => !r.short || r.short.split(/\s+/).filter(Boolean).length > 10 || r.short.length > 60).map(r => r.id + ' (' + (r.short || 'none') + ')');
  const nm = rows.filter(r => !r.name || r.name.length > 22).map(r => r.id);
  ok(!long.length && !nm.length, 'D2 EVERY PERK\'S WORDS FIT: a short line of 10 words or fewer (60 characters) and a name of 22 characters or fewer, all ' + rows.length, (long.concat(nm)).join('; '));
  const old = rows.filter(r => OLD_STAT.test(r.short || '')).map(r => r.id + ': ' + r.short);
  ok(!old.length, 'D3 BOHEMIAN: no old stat word in any short line (rule 615)', old.join('; '));
  /* D4: the renderer's own look */
  const R = fs.readFileSync(path.join(ROOT, 'slices/bohemia_perk_tree.js'), 'utf8');
  const ghost = /\.bpt \.phd,\.bpt \.prow,\.bpt \.grow\{background:var\(--u-tape-ghost\)/.test(R), bare = /'\.bpt\{[^']*background:none!important/.test(R);
  const css = (R.match(/var CSS = ''([\s\S]*?);\n/) || [])[1] || '';
  const typed = (css.replace(/var\(--[a-z0-9-]+,[^()]*(\([^()]*\)[^()]*)*\)/gi, '').match(/#[0-9a-f]{3,8}\b|rgba?\([^)]*\)/gi) || []);
  const INKS = /^(#0f2a14|#030a05|#4a4d52|#0b0c0e|#c9c6bb|#141518|#0a0b0d|#1c1d21|#08090a|#000|rgba\(0,0,0,0\)|rgba\(0,0,0,\.35\)|rgba\(248,203,94,\.\d+\)|rgba\(14,15,19,\.55\)|rgba\(255,46,72,\.45\)|rgba\(40,200,255,\.32\)|rgba\(141,224,127,\.55\))$/i;
  const stray = typed.filter(c => !INKS.test(c.replace(/\s+/g, '')));
  ok(ghost && bare && !stray.length, 'D4 THE TREE DRAWS NO PANEL OF ITS OWN: its head, rows and teach line on THE STANDARD\'s ghost, the box bare, no colour typed but the looks\' inks', (ghost ? '' : 'no ghost rule; ') + (bare ? '' : 'the box has a background; ') + stray.join(' '));
  /* D5: the old paper gone */
  let RS = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_ROSTER_SCREEN.html'), 'utf8');
  if (PLANT === 'P3') RS = RS.replace('</style>', '.ptree .pk.can{border-color:#b8861c;box-shadow:0 0 0 1px #e6c475;background:#f4ead2}\n</style>');
  const styles = (RS.match(/<style[\s\S]*?<\/style>/gi) || []).join('\n');
  const M = fs.readFileSync(path.join(ROOT, 'slices/bohemia_ui_materials.js'), 'utf8'), U16 = (M.match(/var U16_ROWS = \[([^\]]*)\]/) || [])[1] || '';
  ok(!/\.ptree\b[^{]*\{/.test(styles) && /<script src="bohemia_perk_tree\.js">/.test(RS) && /BohemiaPerkTree\.draw\(el, \{ rows: T\.rows/.test(RS) && /C\.perkTree\(m, S\.today\)/.test(RS) && !/\.ptree/.test(U16),
    'D5 THE OLD PAPER IS GONE FOR REAL: no .ptree rule on the crew screen, the renderer loaded and handed the engine\'s tree, no .ptree in the look file\'s invert list',
    [/\.ptree\b[^{]*\{/.test(styles) ? 'a .ptree rule: ' + (styles.match(/\.ptree\b[^{]*\{[^}]*\}/) || [''])[0].slice(0, 80) : '', /\.ptree/.test(U16) ? 'U16_ROWS has .ptree' : ''].filter(Boolean).join('; '));
}

async function glass(size) {
  const K = require('../tools/bohemia_eyes_stranger_kit.js');
  const out = path.join(OUT, size); const k = await K.open({ out, page: 'demo', cpu: 1, dpr: 2, side: size === 'side', laptop: size === 'laptop' });
  const tag = size === 'side' ? 'ON ITS SIDE 844x390' : size === 'laptop' ? 'A LAPTOP 1366x768' : 'UPRIGHT 390x844';
  const ERR = []; k.page.on('pageerror', e => ERR.push(String(e && e.stack || e)));
  try {
    await k.door(); const S0 = await k.settle();
    const cb = await k.where(k.page.mainFrame(), '#bohphone .app[data-app=crew]') || (S0 && await k.where(S0.f, '#crew'));
    if (cb) await k.tap(cb);
    const RF = await k.until(async () => { const f = k.roster(); return f && await f.evaluate(() => !!(window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready && BohemiaRosterScreen.state.crew.length)).catch(() => false) ? f : null; }, 40000);
    if (!RF) { ok(false, tag + ' the crew screen opened from the phone', 'never opened'); return; }
    await k.wait(1500);
    const pop = await k.page.evaluate(() => { const rows = []; const walk = w => { try { (w.BohemiaPop && w.BohemiaPop.log || []).forEach(r => rows.push(r)); } catch (e) {} for (let i = 0; i < w.frames.length; i++) walk(w.frames[i]); }; walk(window);
      return rows.filter(r => r && r.id === 'crew').map(r => ({ dir: r.dir, from: r.from, how: r.how })); });
    ok(pop.some(r => r.from === 'phone'), tag + ' G1 THE CREW SCREEN CAME OUT OF THE PHONE (rule 609)', JSON.stringify(pop.slice(0, 3)));
    /* the man: three levels the recap's way, two perks the engine's way (leaves points, a row open, rows shut) */
    const man = await RF.evaluate(async () => {
      const S = BohemiaRosterScreen.state, C = BohemiaRoster; let i = S.crew.findIndex(m => !m.main && !m.dead && m.level < 9); if (i < 0) i = 0; const m = S.crew[i];
      for (let n = 0; n < 5; n++) { const need = C.xpFor(m.level + 1) - (m.xp || 0) + 1; BohemiaRosterScreen.afterFight([{ name: m.name, xpGained: need }]);
        const rl = (m.rolls || [])[0]; if (!rl) break; C.raise(m, Object.keys(rl.gains).slice(0, rl.pick)); }
      for (let n = 0; n < 2; n++) { const ch = C.perkChoices(m); if (ch && ch.length && m.points > 0) C.takePerk(m, ch[0].id); }
      S.view = 'man'; BohemiaRosterScreen.choose(i); await new Promise(r => setTimeout(r, 900));
      return { i, name: m.name, points: m.points, perks: m.perks.slice() };
    });
    await k.wait(900);
    const G = await RF.evaluate(() => {
      const t = document.getElementById('ptree'), cs = getComputedStyle(document.documentElement), v = k => parseFloat(cs.getPropertyValue(k)) || 0;
      const P = document.documentElement.classList.contains('boh-phone-on') && v('--boh-phone-w') > 0 ? { l: v('--boh-phone-left'), t: v('--boh-phone-top'), r: v('--boh-phone-left') + v('--boh-phone-w'), b: v('--boh-phone-top') + v('--boh-phone-h') } : null;
      const sq = [...document.querySelectorAll('#ptree .pk')].map(b => { const r = b.getBoundingClientRect(), c = b.querySelector('canvas');
        let col = 0, n = 0; if (c && c.dataset.drawn) { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 200) continue; n++; if (Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]) > 40) col++; } }
        return { id: b.dataset.perk, st: b.dataset.state, tier: +b.parentNode.dataset.tier, r: [r.left, r.top, r.right, r.bottom].map(Math.round), cw: c ? c.width : 0, drawn: !!(c && c.dataset.drawn), col, n }; });
      const under = P ? sq.filter(s => s.r[0] < P.r && s.r[2] > P.l && s.r[1] < P.b && s.r[3] > P.t).map(s => s.id) : [];
      const past = sq.filter(s => s.r[2] > innerWidth || s.r[3] > innerHeight || s.r[0] < 0 || s.r[1] < 0).map(s => s.id);
      const se = document.scrollingElement || document.documentElement;
      return { n: sq.length, tiers: [...new Set(sq.map(s => s.tier))].length, row4: document.querySelectorAll('#ptree .prow[data-tier="4"]').length, look: t && t.dataset.look, pk: t && t.dataset.pk,
        notDrawn: sq.filter(s => !s.drawn).map(s => s.id), odd: sq.filter(s => s.cw % 16).map(s => s.id + ':' + s.cw), under, past, scroll: se.scrollHeight - innerHeight,
        had: sq.filter(s => s.st === 'had').map(s => ({ id: s.id, col: s.col, n: s.n })), can: sq.filter(s => s.st === 'can').map(s => ({ id: s.id, col: s.col, n: s.n })), phone: !!P };
    });
    ok(G.n === 51 && G.tiers === 7 && G.row4 === 2 && !G.notDrawn.length && !G.odd.length && !G.under.length && !G.past.length && G.scroll <= 1,
      tag + ' G2 51 SQUARES, 7 ROWS (ROW 4 TWO LINES), EVERY ONE DRAWN AT A WHOLE MULTIPLE, NONE UNDER THE PHONE, NONE PAST THE GLASS, NO SCROLL (look ' + G.look + ', ' + G.pk + ' px)',
      JSON.stringify({ n: G.n, tiers: G.tiers, row4: G.row4, notDrawn: G.notDrawn.slice(0, 4), odd: G.odd.slice(0, 4), under: G.under, past: G.past, scroll: G.scroll }));
    ok(G.look !== 'B' || (G.had.length >= 1 && G.had.every(h => h.col >= 10) && G.can.length >= 3 && G.can.every(c => c.col === 0)), tag + ' G3 COLOUR IS HIS: his taken perks drawn in colour, the ones he can take in black and white',
      JSON.stringify({ had: G.had.slice(0, 3), can: G.can.slice(0, 3) }));
    await k.shot('after tree ' + size);
    const cards = async () => k.page.evaluate(() => { const c = document.querySelector('#bohphone .cperk'); return c && getComputedStyle(c).display !== 'none' ? { id: c.dataset.perk, txt: c.innerText.replace(/\s+/g, ' ').trim(), take: !!c.querySelector('.ctake') } : null; });
    const state = async () => RF.evaluate(() => { const S = BohemiaRosterScreen.state, m = S.crew[S.sel], l = document.querySelector('#ptree .pk.lit'); return { points: m.points, perks: m.perks.slice(), lit: l ? l.dataset.perk : null, said: (document.getElementById('said') || {}).innerText || '' }; });
    const cans = (await RF.evaluate(() => [...document.querySelectorAll('#ptree .pk.can')].map(b => b.dataset.perk))).slice(0, 3);
    const short = await RF.evaluate(() => { const o = {}; (BohemiaRoster.data.perkRows || []).forEach(r => { o[r.id] = { name: r.name, short: r.short }; }); return o; });
    /* G4 one tap reads */
    const s0 = await state(); await k.tap(await k.where(RF, '#ptree .pk[data-perk="' + cans[0] + '"]')); await k.wait(900);
    const s1 = await state(), c1 = await cards();
    const said1 = (c1 && c1.txt) || s1.said;
    /* one read in one place: the shell's held-finger and resting-mouse tooltip (#bptip) never stands over the tree too */
    const TIP = () => { const t = document.getElementById('bptip'); if (!t) return false; const cs = getComputedStyle(t), r = t.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && +cs.opacity > 0.05 && r.height > 0; };
    await k.wait(400); const tip = (await RF.evaluate(TIP).catch(() => false)) || (await k.page.evaluate(TIP).catch(() => false));
    ok(s1.points === s0.points && s1.perks.length === s0.perks.length && s1.lit === cans[0] && said1.indexOf(String(short[cans[0]].name).toUpperCase()) >= 0 && said1.indexOf(short[cans[0]].short) >= 0 && !tip,
      tag + ' G4 ONE TAP READS: nothing taken, it is lit, its card (' + (c1 ? 'on the phone' : 'in the screen\'s line') + ') says its name and its ten words, no second box over the tree', JSON.stringify({ lit: s1.lit, pts: [s0.points, s1.points], tip, card: said1.slice(0, 120) }));
    await k.shot('after one perk read ' + size);
    /* G5 a held finger reads, takes nothing */
    if (size !== 'laptop') {
      const p = await k.where(RF, '#ptree .pk[data-perk="' + cans[1] + '"]');
      const cdp = k.cdp;
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: p.x, y: p.y }] }); await k.wait(800);
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await k.wait(700);
      const s2 = await state(), c2 = await cards();
      ok(s2.points === s0.points && s2.perks.length === s0.perks.length && s2.lit === cans[1] && (!c2 || c2.id === cans[1]), tag + ' G5 A HELD FINGER READS AND TAKES NOTHING (rule 626(d))', JSON.stringify({ lit: s2.lit, pts: s2.points, card: c2 && c2.id }));
    } else { await k.tap(await k.where(RF, '#ptree .pk[data-perk="' + cans[1] + '"]')); await k.wait(700); }
    /* G6 the phone's TAKE IT */
    const tk = await k.where(k.page.mainFrame(), '#bohphone .cperk .ctake');
    let s3 = null;
    if (tk) { await k.tap(tk); await k.wait(1000); s3 = await state(); }
    else { const p = await k.where(RF, '#ptree .pk[data-perk="' + cans[1] + '"]'); await k.tap(p); await k.wait(900); s3 = await state(); }
    ok(!!s3 && s3.perks.indexOf(cans[1]) >= 0 && s3.points === s0.points - 1, tag + ' G6 ' + (tk ? 'THE PHONE\'S TAKE IT TAKES THE LIT PERK (rule 238)' : 'NO PHONE: THE SECOND TAP TAKES THE LIT PERK'), JSON.stringify({ key: !!tk, perks: s3 && s3.perks, pts: s3 && s3.points }));
    /* G7 a double tap takes another */
    const after6 = await RF.evaluate(() => [...document.querySelectorAll('#ptree .pk.can')].map(b => b.dataset.perk));
    const third = after6.filter(id => id !== cans[0])[0] || after6[0];
    if (third) { const p = await k.where(RF, '#ptree .pk[data-perk="' + third + '"]'); await k.tap(p); await k.wait(160); await k.tap(p); await k.wait(1000); }
    const s4 = await state();
    ok(!!third && s4.perks.indexOf(third) >= 0 && s4.points === s0.points - 2, tag + ' G7 A DOUBLE TAP TAKES IT (rule 626(d), two touches, never one)', JSON.stringify({ third, perks: s4.perks, pts: s4.points }));
    await k.shot('after two taken ' + size);
    /* G8 the card's words, and nothing threw */
    const w = (c1 && c1.txt) || s1.said;
    const errs = ERR.filter(e => /ROSTER|perk_tree|bohemia_phone/i.test(e));
    ok(!OLD_STAT.test(w) && !errs.length, tag + ' G8 BOHEMIAN ON THE CARD, NOTHING THREW', OLD_STAT.test(w) ? w : errs.join(' | ').slice(0, 300));
    /* G9 the biggest UI SIZE (bohemia.uisize.v1 = LARGEST): the screen zooms and steps down until it fits; the tree still clears the
       phone and the glass, nothing scrolls (rule 607(b): everything fits at every step of the UI size setting) */
    let G9 = null;
    if (size === 'up') {
      G9 = await RF.evaluate(async () => { try { localStorage.setItem('bohemia.uisize.v1', '3'); } catch (e) {}
        const S = BohemiaRosterScreen.state; BohemiaRosterScreen.choose(S.sel); window.dispatchEvent(new Event('resize')); await new Promise(r => setTimeout(r, 1500));
        const cs = getComputedStyle(document.documentElement), v = k => parseFloat(cs.getPropertyValue(k)) || 0;
        const P = v('--boh-phone-w') > 0 ? { l: v('--boh-phone-left'), t: v('--boh-phone-top'), r: v('--boh-phone-left') + v('--boh-phone-w'), b: v('--boh-phone-top') + v('--boh-phone-h') } : null;
        const sq = [...document.querySelectorAll('#ptree .pk')].map(b => { const r = b.getBoundingClientRect(); return { id: b.dataset.perk, r: [r.left, r.top, r.right, r.bottom] }; });
        const se = document.scrollingElement || document.documentElement;
        const o = { n: sq.length, zoom: document.body.style.zoom || '1', under: P ? sq.filter(q => q.r[0] < P.r && q.r[2] > P.l && q.r[1] < P.b && q.r[3] > P.t).map(q => q.id) : [],
          past: sq.filter(q => q.r[2] > innerWidth + 0.5 || q.r[3] > innerHeight + 0.5).map(q => q.id), scroll: se.scrollHeight - innerHeight };
        try { localStorage.setItem('bohemia.uisize.v1', '1'); } catch (e) {} BohemiaRosterScreen.choose(S.sel); window.dispatchEvent(new Event('resize')); return o; });
      ok(G9.n === 51 && !G9.under.length && !G9.past.length && G9.scroll <= 1, tag + ' G9 THE BIGGEST UI SIZE: the tree still clears the phone and the glass, nothing scrolls (rule 607(b))', JSON.stringify(G9));
    }
    fs.writeFileSync(path.join(out, 'glass.json'), JSON.stringify({ man, G, s0, s1, s3, s4, cans, third, pop, G9 }, null, 1));
  } catch (e) { ok(false, tag + ' the walk ran', String(e && e.stack || e).slice(0, 300)); }
  finally { await k.finish(); }
}

(async () => {
  console.log('THE PERK TREE READS (PERKS ONE, ask row 1117)' + (PLANT ? '  PLANT ' + PLANT : ''));
  data();
  if (!DATA_ONLY) {
    const sizes = (process.env.PERK_TREE_SIZES || 'up,side,laptop').split(',');
    for (const s of sizes) await glass(s);
  }
  console.log('THE PERK TREE READS: ' + ok_n + ' passed, ' + bad_n + ' failed');
  process.exit(bad_n ? 1 : 0);
})();
