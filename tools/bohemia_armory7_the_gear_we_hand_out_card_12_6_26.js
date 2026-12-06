#!/usr/bin/env node
/* ARMORY 7's VOTE card picture (12/6/26; VAMILY rule 517, Paolo 12/5: 'if you got a good weapon and you got good armor, you can get them
   down in four or five hits maximum'; the job board's row 927; rule 499(h) Battle Brothers first): THE GEAR WE HAND OUT.
   The demo on his phone upright (390 x 844), the stranger's game (fog on), the real town screen of the first town with a gun shop and an
   armour shop, one delivery:
     row 1, the GUN SHOP: BEFORE (the old shelf: seven from one ladder of worth cut by the town's size, put back for this picture only)
            | AFTER (Battle Brothers' weaponsmith and fletcher, every piece its own roll)
     row 2, the ARMOUR SHOP the same
     row 3, the numbers under them (tools/bohemia_armory_the_gear_we_hand_out.js): how often a town's delivery holds a weapon that drops
            a Brigand Leader in his 4 to 5, and a mail coat
   Writes records/target/ARMORY7_THE_GEAR_WE_HAND_OUT_12_6.webp and records/target/vote_first/armory7-the-gear-we-hand-out-12-6.webp.
   Run: node tools/bohemia_armory7_the_gear_we_hand_out_card_12_6_26.js */
'use strict';
const path = require('path'), fs = require('fs'), { spawnSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'records', 'target', 'armory7');
const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const GEAR = require(path.join(ROOT, 'tools', 'bohemia_armory_the_gear_we_hand_out.js'));

/* the old shelf, put back inside the page for the BEFORE picture only (the same band the measure's --before replays) */
function oldShelfInPage() {
  const SO = window.BohemiaShelfOdds, A = BohemiaSettlement && window.BB_ARMOR_FOR_CARD;
  window.__SO_SHELF = window.__SO_SHELF || SO.shelf;
  SO.shelf = function (rows, opts) {
    const at = Array.isArray(opts.at) ? opts.at[0] : opts.at, tier = opts.tier, rnd = opts.rnd;
    const b = tier === 'camp' ? [0, .4] : tier === 'town' ? [.15, .75] : [.3, 1];
    const band = (list, n) => { const so = list.filter(r => r.value != null && !(r.armory && r.armory.named) && r.id !== 'greatsword').sort((x, y) => x.value - y.value);
      const lo = Math.floor(so.length * b[0]), hi = Math.max(lo + 1, Math.floor(so.length * b[1])), o = [], seen = {};
      for (let t = 0; t < 60 && o.length < n * 3; t++) { const r = so[lo + Math.floor(rnd() * (hi - lo))]; if (r && !seen[r.id]) { seen[r.id] = 1; o.push(r); } } return o; };
    if (at === 'smith' || (at === 'arms' && rows.some(r => r.damage_min != null))) return band(rows, at === 'arms' ? 4 : 7).slice(0, at === 'arms' ? 4 : 7);
    const kinds = { body: [], head: [], shields: [] }, isK = {};
    ['body', 'head', 'shields'].forEach(k => (window.__ARMOR_ROWS[k] || []).forEach(r => { isK[r.id] = k; }));
    rows.forEach(r => { if (isK[r.id]) kinds[isK[r.id]].push(r); });
    const n = at === 'arms' ? 3 : 6;
    return band(kinds.body, Math.ceil(n / 2)).slice(0, Math.ceil(n / 2)).concat(band(kinds.head, Math.floor(n / 2)).slice(0, Math.floor(n / 2))).concat(at === 'armourer' ? band(kinds.shields, 2).slice(0, 2) : []);
  };
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const d = await open({ profile: 'phone_portrait', fog: true });
  const fr = d.fr, pg = d.page, errs = [], shots = [], facts = {};
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const shoot = async (name) => { const file = path.join(OUT, name + '.png'); await pg.screenshot({ path: file, clip: { x: 0, y: 34, width: 390, height: 780 } }); return file; };
  try {
    for (let i = 0; i < 200; i++) { if (await fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !!window.TOWN_MIX && !!TOWN_MIX.data && typeof ctBases === 'function' && !!ctBases())) break; await pg.waitForTimeout(500); }
    const all = await fr.evaluate(() => { const A = townMixAll(), o = {}; for (const n in A) o[n] = { tier: A[n].tier, shops: Object.keys(A[n].shops), open: A[n].open }; return o; });
    const both = n => all[n].open.indexOf('smith') >= 0 && all[n].open.indexOf('armourer') >= 0;
    const town = Object.keys(all).find(n => all[n].tier === 'town' && both(n)) || Object.keys(all).find(n => all[n].tier !== 'camp' && both(n))
      || Object.keys(all).find(n => all[n].open.indexOf('smith') >= 0);
    facts.town = town; facts.tier = town && all[town].tier;
    const visit = async (nm, shop, before) => {
      await fr.evaluate((nm) => { try { loopClose(); } catch (e) {} const bs = ctBases(), b = bs[nm]; loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) }); }, nm);
      let sf = null; for (let k = 0; k < 80 && !sf; k++) { await pg.waitForTimeout(300);
        for (const x of pg.frames().filter(x => /SETTLEMENT_SCREEN/.test(x.url()))) if (await x.evaluate((nm) => { try { return BohemiaSettlement.ready() && BohemiaSettlement.state.place && BohemiaSettlement.state.place.name === nm; } catch (e) { return false; } }, nm)) sf = x; }
      if (!sf) return { stock: [], failed: true };
      await pg.waitForTimeout(1500);
      await sf.evaluate(() => { try { document.querySelectorAll('#arrive, .talk, #talk').forEach(el => { el.remove(); }); } catch (e) {} });
      const armour = await sf.evaluate(() => fetch('../records/target/bb/armor.json').then(r => r.json()));
      await sf.evaluate(({ before, armour, src }) => { window.__ARMOR_ROWS = armour; if (before) { (0, eval)('(' + src + ')')(); } else if (window.__SO_SHELF) window.BohemiaShelfOdds.shelf = window.__SO_SHELF; BohemiaSettlement.restock(); },
        { before, armour, src: oldShelfInPage.toString() });
      const box = async () => (await sf.frameElement()).boundingBox();
      for (let i = 0; i < 8; i++) { if (await sf.evaluate(k => BohemiaSettlement.state.open === k && !!document.querySelector('#shelfgrid'), shop)) break;
        const w = await sf.evaluate(k => BohemiaSettlement.where(k), shop), b = await box(); if (w) await pg.touchscreen.tap(b.x + w.x, b.y + w.y); await pg.waitForTimeout(900); }
      await sf.evaluate(() => BohemiaSettlement.restock());
      await pg.waitForTimeout(500);
      return await sf.evaluate((shop) => { const st = BohemiaSettlement.state.stock[shop] || []; return { open: BohemiaSettlement.state.open, n: st.length, stock: st.map(x => x.name + ' ' + x.price) }; }, shop);
    };
    if (town) {
      for (const [shop, label] of [['smith', 'GUN SHOP'], ['armourer', 'ARMOUR SHOP']]) {
        if (all[town].open.indexOf(shop) < 0) continue;
        const b = await visit(town, shop, true), f0 = await shoot(shop + '_before');
        const a = await visit(town, shop, false), f1 = await shoot(shop + '_after');
        facts[shop] = { before: b, after: a };
        shots.push({ label: 'BEFORE: ' + label + ', ' + b.n + ' PIECES', file: f0 });
        shots.push({ label: 'NOW: ' + label + ', ' + a.n + ' PIECES', file: f1 });
      }
    }
  } finally { await d.close(); }
  /* the numbers under the pictures: the measure, both ways */
  const B = GEAR.measure({ before: true, deliveries: 300 }), N = GEAR.measure({ deliveries: 300 });
  const on = (M, st, en) => M.stages.find(s => s.stage === st).on[en];
  const AB = GEAR.measureArmour(true).find(a => a.tier === 'town'), AN = GEAR.measureArmour(false).find(a => a.tier === 'town');
  const lines = [
    ['A TOWN\'S GUN SHOP HAS A WEAPON THAT DROPS A BRIGAND LEADER IN 5 HITS', pc(on(B, 'tenth', 'brigand_leader').shelf.withGood), pc(on(N, 'tenth', 'brigand_leader').shelf.withGood), 'OF DELIVERIES'],
    ['THE BEST WEAPON ON THE SHELF, HITS TO DROP HIM', on(B, 'tenth', 'brigand_leader').shelf.bestMean.toFixed(1), on(N, 'tenth', 'brigand_leader').shelf.bestMean.toFixed(1), 'BATTLE BROTHERS ' + on(N, 'tenth', 'brigand_leader').bbShelf.bestMean.toFixed(1)],
    ['A TOWN\'S ARMOUR SHOP HOLDS A MAIL COAT (150 AND UP)', pc(AB.ours.withMail), pc(AN.ours.withMail), 'OF DELIVERIES'],
    ['THE BEST BODY ARMOUR ON THE SHELF', AB.ours.bodyBest.toFixed(0), AN.ours.bodyBest.toFixed(0), 'BATTLE BROTHERS ' + AN.bb.bodyBest.toFixed(0)]
  ];
  function pc(x) { return (100 * x).toFixed(0) + '%'; }
  facts.numbers = lines;
  const py = `
import json, sys
from PIL import Image, ImageDraw, ImageFont
a = json.loads(sys.argv[1]); s = a['shots']; L = a['lines']
try:
    F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf', 22); f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf', 17); B = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf', 30)
except Exception:
    F = f = B = ImageFont.load_default()
ims = [(x, Image.open(x['file']).convert('RGB')) for x in s]
W = 390; H = 780; G = 16; T = 40; R = (len(ims) + 1) // 2; NH = 70 + len(L) * 92
sheet = Image.new('RGB', (W * 2 + G, R * (H + T + G) + NH), (14, 12, 10)); d = ImageDraw.Draw(sheet)
for k, (x, im) in enumerate(ims):
    col, row = k % 2, k // 2; X = col * (W + G); Y = row * (H + T + G)
    d.text((X + 6, Y + 8), x['label'], fill=(216, 182, 87) if col else (150, 140, 120), font=F); sheet.paste(im.resize((W, H)), (X, Y + T))
Y0 = R * (H + T + G); d.text((6, Y0 + 16), 'BEFORE  ->  NOW   (300 deliveries each)', fill=(216, 182, 87), font=F)
for i, (what, b, n, tail) in enumerate(L):
    y = Y0 + 60 + i * 92
    d.text((8, y), what, fill=(232, 222, 200), font=f)
    d.text((8, y + 30), str(b), fill=(170, 90, 70), font=B); d.text((150, y + 30), '->', fill=(150, 140, 120), font=B); d.text((230, y + 30), str(n), fill=(120, 190, 110), font=B)
    d.text((420, y + 40), tail, fill=(150, 140, 120), font=f)
sheet.save(a['out'], 'WEBP', quality=78, method=6)
first = ims[1][1] if len(ims) > 1 else ims[0][1]
first.save(a['first'], 'WEBP', quality=86, method=6)
print(json.dumps({'sheet': [sheet.width, sheet.height]}))
`;
  const r = spawnSync('python3', ['-c', py, JSON.stringify({ shots, lines, out: path.join(ROOT, 'records', 'target', 'ARMORY7_THE_GEAR_WE_HAND_OUT_12_6.webp'),
    first: path.join(ROOT, 'records', 'target', 'vote_first', 'armory7-the-gear-we-hand-out-12-6.webp') })], { encoding: 'utf8' });
  console.log(r.stdout.trim(), r.stderr.trim().slice(0, 400));
  for (const x of shots) { try { fs.unlinkSync(x.file); } catch (e) {} x.file = path.basename(x.file); }
  fs.writeFileSync(path.join(OUT, 'shots.json'), JSON.stringify({ facts, shots, errors: errs }, null, 1));
  console.log('town', facts.town, facts.tier, 'gun shop', facts.smith && [facts.smith.before.n, facts.smith.after.n], 'armour', facts.armourer && [facts.armourer.before.n, facts.armourer.after.n], 'errors', JSON.stringify(errs));
})();
