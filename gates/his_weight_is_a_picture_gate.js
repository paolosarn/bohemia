/* HIS WEIGHT IS A PICTURE  (UI SEVEN, 12/4/26; UI SIX's NEXT (2), UI THREE's sweep 'every box a bar' (ask 406: 'the crew screen's
   ARMOUR: LIGHT, WALKS FREE is still words'); rules 377(5), 433, 482)

   The crew screen's armour weight is drawn as a row of his numbers (slices/bohemia_ui_materials.js weightRow, called by
   slices/BOHEMIA_ROSTER_SCREEN.html): a kettlebell, a bar cut in the four classes at Battle Brothers' edges (records/target/bb/ours.json
   armour_weight 15/30/45), filled to the body and helmet's weight in his class's colour, the number and the class's word on it, and a
   red boot with -1 for each tile the weight takes off his walk (engine/bohemia_roster.js weightClass, the fight's own row).
   On the DEMO upright and on its side and the ALPHA upright, the crew screen through the phone's CREW, its BAG side:
     W1 A MAN IN THE HEAVIEST (a coat of plates on a full helm): the row among his numbers, the kettlebell drawn, four zones, the fill
        full, the number his weight, the word HEAVIEST, a boot and -1, the row whole on the glass; the words still in it for a reader
        (ARMOUR: HEAVIEST, ONE LESS TILE)
     W2 A MAN IN LIGHT: the word LIGHT, the number his weight, the fill his share of 60, no boot
     W3 A TAP SAYS IT: the screen's line says his class and the weight in words
     W4 nothing threw
   PLANTED (the demo upright): weightRow answers nothing, the old line of words comes back: W1 and W2 red.
   node gates/his_weight_is_a_picture_gate.js [demo|alpha] [phone_portrait|phone_landscape] [--no-plant] */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined && x !== '' ? '  [' + String(x).slice(0, 400) + ']' : '')); return g; };
const ARGS = process.argv.slice(2);
const RUNS = [['demo', 'phone_portrait'], ['demo', 'phone_landscape'], ['alpha', 'phone_portrait']]
  .filter(r => (!ARGS.some(a => a === 'demo' || a === 'alpha') || ARGS.includes(r[0])) && (!ARGS.some(a => /^phone_/.test(a)) || ARGS.includes(r[1])));
const READ = () => { const r = document.querySelector('.stats > .wcls'); if (!r) return null; const q = r.getBoundingClientRect(), b = r.querySelector('.bst-bar'), f = r.querySelector('.bst-fill'), ic = r.querySelector('.bst-ic'), wk = r.querySelector('.bm-walk');
  return { pic: r.classList.contains('bm-wrow'), text: r.textContent, zones: r.querySelectorAll('.bm-wz').length, fill: b && f ? f.getBoundingClientRect().width / b.getBoundingClientRect().width : null,
    n: (r.querySelector('.bst-n') || {}).textContent, word: (r.querySelector('.bst-nm') || {}).textContent, icon: !!ic && /^url\("data:image\/svg/.test(ic.style.backgroundImage) && ic.getBoundingClientRect().width >= 16,
    boot: !!(wk && wk.querySelector('img')), less: wk ? wk.textContent : '', whole: q.width > 40 && q.left >= 0 && q.right <= innerWidth + 0.5 && q.top >= 0 && q.bottom <= innerHeight + 0.5 }; };
async function walk(page, profile, plant) {
  const tag = page + ' ' + (profile === 'phone_portrait' ? 'upright' : 'on its side');
  console.log('\n' + tag + (plant ? ' PLANTED' : ''));
  let d; const errs = [];
  try { d = await drive.open({ profile, alpha: page === 'alpha', noWorker: !!plant, beforeGoto: plant ? async (cdp, pg) => {
      await pg.route(/bohemia_ui_materials\.js/, async route => { const r = await route.fetch(); const b = (await r.text()).replace('function weightRow(W, o) {', 'function weightRow(W, o) { return null;'); await route.fulfill({ response: r, body: b }); }); } : null });
  } catch (e) { ok(tag + ': the page boots', false, String(e.message).slice(0, 160)); return; }
  const pg = d.page, fr = d.fr; pg.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  try {
    for (let i = 0; i < 160; i++) { if (await fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !!ctBases())) break; await pg.waitForTimeout(500); }
    await pg.waitForTimeout(2500);
    await pg.evaluate(() => BohemiaPhone.press('crew'));
    let rf = null; for (let i = 0; i < 60; i++) { rf = pg.frames().find(x => /ROSTER_SCREEN/.test(x.url())); if (rf && await rf.evaluate(() => !!window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready).catch(() => false)) break; await pg.waitForTimeout(250); }
    await pg.waitForTimeout(1500);
    /* RE-AIMED 12/6 BY UI TEN (VAMILY rule 549): his armour's weight is a row of his numbers, and his numbers are STATS */
    if (await rf.evaluate(() => BohemiaRosterScreen.state.view) !== 'man') { await rf.evaluate(() => { const v = document.querySelector('#views button[data-view="man"]'); if (v) v.click(); }); await pg.waitForTimeout(800); }
    /* W2 first: his own light gear as he starts */
    const lightW = await rf.evaluate(() => { const S = BohemiaRosterScreen.state; return BohemiaRoster.worn(S.crew[S.sel]).weight; });
    const L = await rf.evaluate(READ);
    ok(tag + ' W2 A MAN IN ' + lightW.name + ' (' + lightW.weight + '): the word, the number, the fill his share of 60, ' + (lightW.less > 0 ? 'a boot' : 'no boot'),
      !!L && L.pic && L.word === lightW.name && L.n === String(lightW.weight) && Math.abs(L.fill - Math.min(1, lightW.weight / 60)) < 0.03 && L.boot === (lightW.less > 0 || lightW.walk_ap > 0) && L.whole, JSON.stringify(L));
    /* W1 the heaviest */
    await rf.evaluate(() => { const R = BohemiaRosterScreen, S = R.state, m = S.crew[S.sel]; const it = (k, id) => (BohemiaRoster.itemOf ? BohemiaRoster.itemOf(k, id) : id) || id; m.gear.body = it('body', 'coat_of_plates'); m.gear.head = it('head', 'full_helm'); R.choose(S.sel); });
    await pg.waitForTimeout(700);
    const hw = await rf.evaluate(() => { const S = BohemiaRosterScreen.state; return BohemiaRoster.worn(S.crew[S.sel]).weight; });
    const H = await rf.evaluate(READ);
    ok(tag + ' W1 A MAN IN THE HEAVIEST (' + hw.weight + '): the kettlebell, four zones, the fill full, ' + hw.name + ', a boot and -' + hw.less + ', whole on the glass; the words for a reader',
      !!H && H.pic && H.icon && H.zones === 4 && H.fill > 0.97 && H.n === String(hw.weight) && H.word === 'HEAVIEST' && H.boot && H.less === '-' + hw.less && H.whole && H.text.indexOf('ARMOUR: ' + hw.say) === 0, JSON.stringify(H));
    if (!plant) {
      const said = await rf.evaluate(async () => { const r = document.querySelector('.stats > .wcls'); if (!r) return null; r.click(); await new Promise(x => setTimeout(x, 300)); return (document.getElementById('said') || {}).textContent || null; });
      ok(tag + ' W3 A TAP SAYS IT: "' + said + '"', !!said && /ARMOUR: HEAVIEST/.test(said) && new RegExp('weigh ' + hw.weight).test(said), said);
      ok(tag + ' W4 nothing threw', errs.length === 0, errs.slice(0, 3).join(' | '));
    }
  } catch (e) { ok(tag + ': the walk ran', false, String(e.message).slice(0, 300)); }
  try { await d.close(); } catch (e) {}
}
(async () => {
  for (const [page, prof] of RUNS) await walk(page, prof, false);
  if (!ARGS.includes('--no-plant') && RUNS.some(r => r[0] === 'demo' && r[1] === 'phone_portrait')) {
    const keep = { pass, fail }; pass = 0; fail = 0;
    await walk('demo', 'phone_portrait', true);
    const bit = fail; pass = keep.pass; fail = keep.fail;
    ok('PLANTED: weightRow answers nothing, the words come back: W1 and W2 red', bit >= 2, bit + ' red');
  }
  console.log('\nHIS WEIGHT IS A PICTURE: ' + pass + ' pass, ' + fail + ' fail');
  process.exit(fail ? 1 : 0);
})();
