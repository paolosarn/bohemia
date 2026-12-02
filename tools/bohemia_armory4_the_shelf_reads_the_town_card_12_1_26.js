#!/usr/bin/env node
/* ARMORY 4's VOTE card pictures (12/1/26; VAMILY rule 503, Paolo 12/1: 'Not all of them have armory. Not all of them have weapons.
   There's a mix.'; rule 499(h) Battle Brothers first): THE SHELF READS THE TOWN. The demo on his phone upright (390 x 844), the
   stranger's game (fog on), the real town screen:
     row 1, a camp whose one stall rolled one trade: BEFORE (the shelf ignored the town's roll: guns and armour) | AFTER (its own half)
     row 2, the gun shop of a fort with the greatsword on the shelf (Battle Brothers' weaponsmith roll, R 60) | its card held
     row 3, the seven guns that had one version, each beside its new beat-up one (the icons the shop and the bag draw)
   Writes records/target/ARMORY4_THE_SHELF_READS_THE_TOWN_12_1.webp and records/target/vote_first/armory4-the-shelf-reads-the-town-12-1.webp.
   Run: node tools/bohemia_armory4_the_shelf_reads_the_town_card_12_1_26.js */
'use strict';
const path = require('path'), fs = require('fs'), { spawnSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'records', 'target', 'armory4');
const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const PAIRS = [['snub_revolver', 'worn_snub_revolver'], ['lever_rifle', 'worn_lever_rifle'], ['night_sight_ar', 'worn_night_sight_ar'], ['scoped_deer_rifle', 'worn_scoped_deer_rifle'],
  ['double_shotgun', 'worn_double_shotgun'], ['sawed_off', 'worn_sawed_off'], ['pump_shotgun', 'worn_pump_shotgun']];

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const d = await open({ profile: 'phone_portrait', fog: true });
  const fr = d.fr, pg = d.page, errs = [], shots = [], facts = {};
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const shoot = async (name) => { const file = path.join(OUT, name + '.png'); await pg.screenshot({ path: file, clip: { x: 0, y: 34, width: 390, height: 780 } }); return file; };
  try {
    for (let i = 0; i < 200; i++) { if (await fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !!window.TOWN_MIX && !!TOWN_MIX.data && typeof ctBases === 'function' && !!ctBases())) break; await pg.waitForTimeout(500); }
    const all = await fr.evaluate(() => { const A = townMixAll(), o = {}; for (const n in A) o[n] = { tier: A[n].tier, shops: Object.keys(A[n].shops), open: A[n].open }; return o; });
    const one = n => { const s = all[n].shops, g = s.indexOf('smith') >= 0, a = s.indexOf('armourer') >= 0; return g !== a; };
    const camp = Object.keys(all).find(n => all[n].tier === 'camp' && all[n].open.indexOf('arms') >= 0 && one(n));
    const fortGuns = Object.keys(all).filter(n => all[n].open.indexOf('smith') >= 0);
    facts.camp = camp; facts.all = all;
    /* walk into a town (the map's own loopOpenTown) and open one shop with his finger: a real tap on its door (the shop gate's way) */
    const visit = async (nm, shop, before, pickId) => {
      await fr.evaluate((nm) => { try { loopClose(); } catch (e) {} const bs = ctBases(), b = bs[nm]; loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) }); }, nm);
      let sf = null; for (let k = 0; k < 80 && !sf; k++) { await pg.waitForTimeout(300);
        for (const x of pg.frames().filter(x => /SETTLEMENT_SCREEN/.test(x.url()))) if (await x.evaluate((nm) => { try { return BohemiaSettlement.ready() && BohemiaSettlement.state.place && BohemiaSettlement.state.place.name === nm && !!BohemiaSettlement.state.stock && window.__TOWN_MIX_HERE && __TOWN_MIX_HERE.place === nm; } catch (e) { return false; } }, nm).catch(() => false)) { sf = x; break; } }
      if (!sf) return { stock: [], rolled: null, failed: true };
      await pg.waitForTimeout(1500);
      await sf.evaluate(() => { try { document.querySelectorAll('#arrive, .talk, #talk').forEach(el => { el.remove(); }); } catch (e) {} });
      /* BEFORE: the screen without the shelf's odds for the whole visit (the shelf, the sign and the keeper as on main); AFTER: put back */
      await sf.evaluate((before) => { if (before) { window.__SO = window.__SO || window.BohemiaShelfOdds; window.BohemiaShelfOdds = undefined; } else if (window.__SO) window.BohemiaShelfOdds = window.__SO; BohemiaSettlement.restock(); }, before);
      const box = async () => (await sf.frameElement()).boundingBox();
      for (let i = 0; i < 8; i++) { if (await sf.evaluate(k => BohemiaSettlement.state.open === k && !!document.querySelector('#shelfgrid'), shop)) break;
        const w = await sf.evaluate(k => BohemiaSettlement.where(k), shop), b = await box(); if (w) await pg.touchscreen.tap(b.x + w.x, b.y + w.y); await pg.waitForTimeout(900); }
      await sf.evaluate(() => BohemiaSettlement.restock());   /* the shelf rolled again once the sheet is open (the town's ground arriving late), as his tap meets it */
      if (pickId) { const r = await sf.evaluate((id) => { const e = document.querySelector('#shelfgrid .slot[data-id="' + id + '"]'); if (!e) return null; e.scrollIntoView({ block: 'center' }); const q = e.getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2 }; }, pickId);
        if (r) { const b = await box(); await pg.touchscreen.tap(b.x + r.x, b.y + r.y); await pg.waitForTimeout(800); } }
      await pg.waitForTimeout(400);
      return await sf.evaluate((shop) => { const st = BohemiaSettlement.state.stock[shop] || []; return { open: BohemiaSettlement.state.open, stock: st.map(x => x.kind + ':' + x.name + (x.rare ? ' (RARE ROLL)' : '')), rolled: BohemiaSettlement.state.place.shops }; }, shop);
    };
    if (camp) {
      const b0 = await visit(camp, 'arms', true), f0 = await shoot('camp_before');
      const b1 = await visit(camp, 'arms', false), f1 = await shoot('camp_after');
      facts.campBefore = b0; facts.campAfter = b1;
      const half = all[camp].shops.indexOf('smith') >= 0 ? 'GUNS ONLY' : 'ARMOUR ONLY';
      shots.push({ label: 'BEFORE: ' + camp.toUpperCase() + ' SOLD BOTH', file: f0 });
      shots.push({ label: 'AFTER: ' + half, file: f1 });
    }
    /* the first gun shop of this game with the greatsword on its shelf this delivery (the roll, never placed by hand) */
    let gsAt = null;
    for (const nm of fortGuns) { const r = await visit(nm, 'smith', false); if (r.stock.some(s => /RARE ROLL/.test(s))) { gsAt = nm; facts.gunShop = r; break; } }
    if (gsAt) {
      const f2 = await shoot('gunshop_greatsword');
      shots.push({ label: gsAt.toUpperCase() + ' GUN SHOP', file: f2 });
      const r3 = await visit(gsAt, 'smith', false, 'greatsword'); facts.held = r3;
      const f3 = await shoot('gunshop_greatsword_held');
      shots.push({ label: 'A GREATSWORD CAME', file: f3 });
    }
    /* the icons: each gun with one version beside its beat-up one, drawn by the game's own icon code */
    const icons = await fr.evaluate(async (pairs) => { const Wn = LOOP.frame.contentWindow, M = Wn.BohemiaMaterials, out = [];
      for (const [a, b] of pairs) { const ia = Wn.BohemiaSettlement.weaponItem(a), ib = Wn.BohemiaSettlement.weaponItem(b);
        const ca = M.itemIcon(ia, 96), cb = M.itemIcon(ib, 96); out.push({ a: ia.name, b: ib.name, pa: ia.price, pb: ib.price, da: ca.toDataURL('image/png'), db: cb.toDataURL('image/png') }); }
      return out; }, PAIRS);
    icons.forEach((x, i) => { ['a', 'b'].forEach(k => { const f = path.join(OUT, 'icon_' + i + '_' + k + '.png'); fs.writeFileSync(f, Buffer.from(x['d' + k].split(',')[1], 'base64')); x['f' + k] = f; delete x['d' + k]; }); });
    facts.icons = icons;
  } finally { await d.close(); }
  const py = `
import json, sys
from PIL import Image, ImageDraw, ImageFont
a = json.loads(sys.argv[1]); s = a['shots']; ic = a['icons']
try:
    F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf', 22); f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf', 18)
except Exception:
    F = f = ImageFont.load_default()
ims = [(x, Image.open(x['file']).convert('RGB')) for x in s]
W = 390; H = 780; G = 16; T = 40; R = (len(ims) + 1) // 2
IH = 64 + len(ic) * 128
sheet = Image.new('RGB', (W * 2 + G, R * (H + T + G) + IH), (14, 12, 10)); d = ImageDraw.Draw(sheet)
for k, (x, im) in enumerate(ims):
    col, row = k % 2, k // 2; X = col * (W + G); Y = row * (H + T + G)
    d.text((X + 6, Y + 8), x['label'], fill=(216, 182, 87), font=F); sheet.paste(im.resize((W, H)), (X, Y + T))
Y0 = R * (H + T + G); d.text((6, Y0 + 16), 'THE SEVEN GUNS THAT HAD ONE VERSION, AND THEIR BEAT-UP ONE', fill=(216, 182, 87), font=F)
for i, x in enumerate(ic):
    y = Y0 + 64 + i * 128
    for j, k in enumerate(['a', 'b']):
        X = j * (W + G); im = Image.open(x['f' + k]).convert('RGBA'); sheet.paste(im, (X + 8, y), im)
        d.text((X + 8 + im.width + 12, y + 30), x[k].upper(), fill=(232, 222, 200), font=f); d.text((X + 8 + im.width + 12, y + 58), str(x['p' + k]) + ' BATTERIES', fill=(170, 160, 140), font=f)
sheet.save(a['out'], 'WEBP', quality=80, method=6)
first = ims[1][1] if len(ims) > 1 else ims[0][1]
first.save(a['first'], 'WEBP', quality=88, method=6)
print(json.dumps({'sheet': [sheet.width, sheet.height]}))
`;
  const r = spawnSync('python3', ['-c', py, JSON.stringify({ shots, icons: facts.icons || [], out: path.join(ROOT, 'records', 'target', 'ARMORY4_THE_SHELF_READS_THE_TOWN_12_1.webp'),
    first: path.join(ROOT, 'records', 'target', 'vote_first', 'armory4-the-shelf-reads-the-town-12-1.webp') })], { encoding: 'utf8' });
  console.log(r.stdout.trim(), r.stderr.trim().slice(0, 400));
  for (const x of shots) { try { fs.unlinkSync(x.file); } catch (e) {} x.file = path.basename(x.file); }
  (facts.icons || []).forEach(x => { ['fa', 'fb'].forEach(k => { try { fs.unlinkSync(x[k]); } catch (e) {} delete x[k]; }); });
  fs.writeFileSync(path.join(OUT, 'shots.json'), JSON.stringify({ facts, shots, errors: errs }, null, 1));
  console.log('camp', facts.camp, 'gun shop', facts.gunShop && facts.gunShop.stock.slice(0, 3), 'errors', JSON.stringify(errs));
})();
