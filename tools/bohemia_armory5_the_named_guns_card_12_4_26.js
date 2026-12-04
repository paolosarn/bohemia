#!/usr/bin/env node
/* ARMORY 5's second VOTE card (12/4/26; the coordinator's round '... then the guns'; VAMILY rules 499(h) Battle Brothers first, 482, 495):
   A CHAMPION'S NAMED GUN IS HIS OWN GUN. Battle Brothers' named piece is its plain piece made better (bb_all/1403; the Named Handgonne a
   handgonne, bb_all/1357). Measured before: the champion's named weapon was matched by its family only, and a pistol is a dagger row that
   shoots (rule 120(a)), so a pistol champion was handed a melee knife, an assault rifle a bolt rifle, a launcher a shotgun, a drone thrown
   bottles; and all 29 named weapons drew as a pipe in the stash, the shop and the prize picture.
   The shipped fight page's own data and drawing (records/target/bb, slices/bohemia_ui_materials.js itemIcon):
     one row a gun: HIS GUN | BEFORE (the old family-only match, and the pipe the stash drew) | NOW (the named piece his gun gets, its own picture)
   Writes records/target/ARMORY5_THE_NAMED_GUNS_12_4.webp and records/target/vote_first/armory5-the-named-guns-12-4.webp.
   Run: node tools/bohemia_armory5_the_named_guns_card_12_4_26.js */
'use strict';
const path = require('path'), fs = require('fs'), { spawnSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'records', 'target', 'armory5');
const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const GUNS = ['knife', 'snub_revolver', 'box_smg', 'ranch_ar', 'kalash', 'belt_fed', 'rocket_launcher', 'charge_drone', 'pump_shotgun', 'lever_rifle'];

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const arm = 'window.FIGHT_OPTS = ' + JSON.stringify({ seed: 7, speed: 1, auto: false, deploy: false, teach: false, party: { faction: 'brigands', count: 2, days: 1 } }) + ';';
  const d = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: 'phone_portrait', arm }), p = d.page;
  for (let i = 0; i < 120; i++) { if (await p.evaluate(() => typeof FIGHT !== 'undefined' && FIGHT.S && FIGHT.S.units && FIGHT.S.units.length > 1 && window.BohemiaMaterials).catch(() => false)) break; await sleep(500); }
  await sleep(1500);
  const rows = await p.evaluate((GUNS) => {
    const T = FIGHT._t, M = window.BohemiaMaterials, W = DB.weapons.rows, row = id => W.find(r => r.id === id);
    const famOnly = w => { const b = w.of || w; return W.filter(r => r.armory && r.armory.named && r.armory.named.champion && r.class === b.class && (r.hands || 0) === (b.hands || 0) && T.isRanged(r) === T.isRanged(b))[0] || null; };
    const pic = (it) => M.itemIcon(it, 44).toDataURL('image/png');
    const kind = r => !r ? '' : (T.pistolShot(r) ? 'a pistol' : !T.isRanged(r) ? 'a melee weapon, no gun' : r.fire === 'burst' ? 'a burst gun' : r.fire === 'belt' ? 'a belt-fed' : r.fire === 'rocket' ? 'a launcher' : r.fire === 'drone' ? 'a drone' : r.class === 'firearm' ? 'a shotgun' : r.class === 'bow' ? 'a bow' : r.class === 'throwing' ? 'thrown bottles' : 'a rifle');
    return GUNS.map(id => { const r = row(id), w = T.pistolShot(r) || r, was = famOnly(w), now = T.champNamed(w);
      return { id, gun: (M.itemFromRow('weapon', r, W).name || r.name), gunPic: pic(M.itemFromRow('weapon', r, W)), gunKind: kind(r),
        was: was ? was.name : '-', wasKind: was && /^champ_dagger_/.test(was.id) ? 'a melee knife, no gun' : kind(was),   /* before 12/4 the two named daggers were the only dagger rows that did not shoot (ours.pistol_shot.by_row) */ wasPic: was ? pic({ id: was.id, kind: 'weapon', name: was.armory.name }) : null,
        now: now ? now.name : 'his armour or helmet instead', nowKind: kind(now), nowPic: now ? pic(M.itemFromRow('weapon', now, W)) : null }; });
  }, GUNS);
  rows.forEach((x, i) => ['gunPic', 'wasPic', 'nowPic'].forEach(k => { if (!x[k]) return; const f = path.join(OUT, 'g' + i + k + '.png'); fs.writeFileSync(f, Buffer.from(x[k].split(',')[1], 'base64')); x[k] = f; }));
  const errs = (d.errs || []).slice(0, 5); await d.close();
  const py = String.raw`
import json, sys
from PIL import Image, ImageDraw, ImageFont
a = json.loads(sys.argv[1])
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf', 24); f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf', 18)
R = a['rows']; RH = 120; W = 1560; H = 120 + len(R) * RH
im = Image.new('RGB', (W, H), (24, 20, 16)); d = ImageDraw.Draw(im)
d.text((16, 14), "A CHAMPION'S NAMED GUN IS HIS OWN GUN, MADE BETTER (BATTLE BROTHERS' WAY)", fill=(216, 182, 87), font=F)
cols = [(16, 'HIS GUN'), (536, 'BEFORE: WHAT HE WAS HANDED (EVERY ONE DRAWN AS A PIPE)'), (1046, 'NOW: HIS NAMED GUN')]
for x, t in cols: d.text((x, 62), t, fill=(170, 160, 140), font=f)
def cell(x, y, p, name, kind, col, bad=False):
    if p:
        ic = Image.open(p).convert('RGBA').resize((88, 88), Image.NEAREST); im.paste(ic, (x, y), ic)
    d.text((x + 100, y + 14), name.upper()[:30], fill=col, font=F)
    d.text((x + 100, y + 50), kind, fill=(224, 96, 64) if bad else (150, 190, 120), font=f)
for i, r in enumerate(R):
    y = 100 + i * RH
    d.line([(16, y - 6), (W - 16, y - 6)], fill=(60, 52, 42), width=1)
    cell(16, y, r['gunPic'], r['gun'], r['gunKind'], (232, 222, 200))
    cell(536, y, r['wasPic'], r['was'], (r['wasKind'] or ''), (200, 160, 150), bad=(r['wasKind'] != r['gunKind']))
    cell(1046, y, r['nowPic'], r['now'], r['nowKind'], (240, 200, 110))
im.save(a['out'], 'WEBP', quality=78, method=6)
im.crop((0, 0, min(W, 1560), min(H, 100 + 6 * RH))).resize((780, int(min(H, 100 + 6 * RH) / 2))).save(a['first'], 'WEBP', quality=85, method=6)
print(json.dumps({'card': [W, H]}))
`;
  const r = spawnSync('python3', ['-c', py, JSON.stringify({ rows, out: path.join(ROOT, 'records', 'target', 'ARMORY5_THE_NAMED_GUNS_12_4.webp'),
    first: path.join(ROOT, 'records', 'target', 'vote_first', 'armory5-the-named-guns-12-4.webp') })], { encoding: 'utf8' });
  console.log(r.stdout.trim(), r.stderr.trim().slice(0, 400));
  rows.forEach(x => ['gunPic', 'wasPic', 'nowPic'].forEach(k => { if (x[k]) { try { fs.unlinkSync(x[k]); } catch (e) {} delete x[k]; } }));
  fs.writeFileSync(path.join(OUT, 'named_guns.json'), JSON.stringify({ rows, errors: errs }, null, 1));
  console.log(JSON.stringify(rows.map(x => x.id + ': ' + x.was + ' -> ' + x.now)), 'errors', JSON.stringify(errs));
})().catch(e => { console.error(e); process.exit(1); });
