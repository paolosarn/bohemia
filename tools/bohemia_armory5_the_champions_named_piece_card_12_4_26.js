#!/usr/bin/env node
/* ARMORY 5's VOTE card pictures (12/4/26; the coordinator's round 'the champion's named piece first'; VAMILY rule 499(h), Battle Brothers
   first): THE CHAMPION'S ONE NAMED PIECE. Battle Brothers' champion carries ONE named item, rolled: a named weapon, shield, armour or helmet
   (bb_all/0291). The shipped fight page at his phone's size (390 x 844), a Brigand Leader's champion in four bands (the band's own die
   picks his piece, so the card's read and the fight meet the same man), his sheet open on the glass, the line naming the prize on him:
     row 1, four phones: his named WEAPON | his named SHIELD (in his hand, its finish) | his named ARMOUR | his named HELMET
     row 2, the 32 new pieces (11 armours, 12 helmets, 9 shields) as the stash and the shop draw them, each with what it holds and weighs
   Writes records/target/ARMORY5_THE_CHAMPIONS_NAMED_PIECE_12_4.webp and records/target/vote_first/armory5-the-champions-named-piece-12-4.webp.
   Run: node tools/bohemia_armory5_the_champions_named_piece_card_12_4_26.js */
'use strict';
const path = require('path'), fs = require('fs'), { spawnSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'records', 'target', 'armory5');
const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const { engine } = require(path.join(ROOT, 'tools', 'bohemia_fight_headless.js'));
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function until(p, fn, arg, ms) { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { if (await p.evaluate(fn, arg)) return true; } catch (e) {} await sleep(250); } return false; }
const man = (id, i) => ({ name: ['YOU', 'DESI', 'RAMON'][i], main: i === 0, background: 'sellsword', level: 4, perks: [], marks: [], gear: { main: id, off: null, body: 'riot_gear_jacket', head: 'football_helmet', bag: [null, null] } });

/* the band that hands the Brigand Leader's champion each kind of named piece (his own die is the band's: the same band, the same piece) */
function bands() {
  const ctx = engine(), F = ctx.FIGHT, want = {}, fill = ['brigand_thug', 'brigand_raider', 'brigand_poacher', 'brigand_marksman'];
  for (let n = 1; n <= 3; n++) for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) {
    const band = ['brigand_leader_champion'].concat(Array(n).fill(fill[a])).concat([fill[b]]); ctx.setSeed(7);
    F.setup({ seed: 7, kind: 'strip', auto: false, formation: null, party: { faction: 'brigands', band, days: 30 } });
    const u = F.S.units.find(x => x.champion), p = u && u.prize && u.prize.named; if (p && !want[p.part]) want[p.part] = { band, id: p.id };
  }
  return want;
}

async function phone(part, band) {
  const arm = 'window.FIGHT_OPTS = ' + JSON.stringify({ seed: 7, speed: 1, auto: false, deploy: false, teach: false, company: [man('kalash', 0), man('fighting_axe', 1)], party: { faction: 'brigands', band, days: 30 } }) + ';';
  const d = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: 'phone_portrait', arm }), p = d.page, out = { part, band };
  await until(p, () => typeof FIGHT !== 'undefined' && FIGHT.S && FIGHT.S.units && FIGHT.S.units.length > 1 && !FIGHT.S.deploy, null, 60000);
  await sleep(2500);
  await p.evaluate(() => { for (let g = 0; g < 400 && FIGHT.current() && FIGHT.current().side !== 'you' && !FIGHT.S.over; g++) FIGHT.aiStep(FIGHT.current()); try { take(); } catch (e) {} });
  await until(p, () => !(UI.anim && UI.anim.length), null, 20000); await sleep(2000);
  out.champ = await p.evaluate(() => { const b = FIGHT.S.units.find(u => u.champion && FIGHT.onField(u)); if (!b) return null; b._face = 2;
    UI.zoom = Math.max(UI.zoom, UI.far * 2.2); const q = aimAt(b.x, b.y); UI.cx = q[0]; UI.cy = q[1];
    UI.pend = { target: b }; UI.drawer = true; try { hud(); } catch (e) {}   /* his card, then his sheet: the fight's own tap on the card (UI.drawer) */
    const M = manBox(b.x, b.y), h = manH();
    return { name: b.name, named: b.prize && b.prize.named, weapon: b.weapon && b.weapon.name, shield: b.shield && b.shield.name, armB: b.armBMax, armH: b.armHMax,
      line: b.champRead && b.champRead.prizeLine, finish: typeof finishOf === 'function' ? finishOf(b, 'shield') : null,
      fig: { x: Math.max(0, Math.round(M.x - h * 0.9)), y: Math.max(0, Math.round(M.head - h * 0.35)), width: Math.round(h * 1.8), height: Math.round(h * 1.5) } }; });
  await sleep(4000);
  out.sheet = await p.evaluate(() => { const d = document.getElementById('drawer'), z = d && d.querySelector('.sh-prize'); return { shown: !!d && getComputedStyle(d).display !== 'none', prize: z ? z.textContent : null, pic: !!(z && z.querySelector('canvas')) }; });
  out.file = path.join(OUT, 'armory5_' + part + '_phone.png');
  await p.screenshot({ path: out.file });
  if (part === 'shield' && out.champ) {   /* his named shield on his arm, its finish: his own frame, cut out */
    await p.evaluate(() => { UI.drawer = false; const d = document.getElementById('drawer'); if (d) d.style.display = 'none'; try { hud(); } catch (e) {} }); await sleep(2500);
    out.figFile = path.join(OUT, 'armory5_shield_held.png'); await p.screenshot({ path: out.figFile, clip: out.champ.fig }); }
  if (part === 'head') out.icons = await p.evaluate(() => { const M = window.BohemiaMaterials, D = DB.armor, rows = [];
    [['body', D.body], ['head', D.head], ['shields', D.shields]].forEach(([k, L]) => L.filter(r => r.armory && r.armory.named && r.armory.named.champion).forEach(r => rows.push([k, r])));
    return rows.map(([k, r]) => { const it = M.itemFromRow(k, r), c = M.itemIcon(it, 44);
      return { kind: k, id: r.id, name: r.name, obj: it.name, holds: r.durability, weighs: -(r.fatigue || 0), md: r.melee_defense, rd: r.ranged_defense, bb: r.armory.bb, url: c.toDataURL('image/png') }; }); });
  out.errs = (d.errs || []).slice(0, 5); await d.close(); return out;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const B = bands(), shots = [];
  console.log('bands', JSON.stringify(B));
  for (const part of ['weapon', 'shield', 'body', 'head']) { if (!B[part]) { console.log('no band hands a ' + part); continue; } shots.push(await phone(part, B[part].band)); console.log(part, JSON.stringify(Object.assign({}, shots[shots.length - 1], { icons: undefined }))); }
  const icons = (shots.find(s => s.icons) || {}).icons || [];
  icons.forEach((x, i) => { x.file = path.join(OUT, 'icon_' + i + '.png'); fs.writeFileSync(x.file, Buffer.from(x.url.split(',')[1], 'base64')); delete x.url; });
  const py = String.raw`
import json, sys
from PIL import Image, ImageDraw, ImageFont
a = json.loads(sys.argv[1])
try:
    F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf', 22); f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf', 15)
except Exception:
    F = ImageFont.load_default(); f = F
W, H, G, T = 390, 844, 14, 44
shots = a['shots']; n = len(shots)
cols = 4; cw = (n * (W + G) - G) // cols; rows = (len(a['icons']) + cols - 1) // cols
IH = 64 + rows * 96
sheet = Image.new('RGB', (n * (W + G) - G, T + H + IH), (24, 20, 16)); d = ImageDraw.Draw(sheet)
LBL = {'weapon': 'HIS NAMED WEAPON', 'shield': 'HIS NAMED SHIELD', 'body': 'HIS NAMED ARMOUR', 'head': 'HIS NAMED HELMET'}
for k, s in enumerate(shots):
    X = k * (W + G); d.text((X + 6, 10), LBL[s['part']], fill=(216, 182, 87), font=F)
    im = Image.open(s['file']).convert('RGB').resize((W, H)); sheet.paste(im, (X, T))
    if s.get('figFile'):
        fg = Image.open(s['figFile']).convert('RGB'); sc = 150.0 / max(fg.width, fg.height); fg = fg.resize((max(1, int(fg.width * sc)), max(1, int(fg.height * sc))))
        sheet.paste(fg, (X + W - fg.width - 8, T + 8)); d.rectangle([X + W - fg.width - 9, T + 7, X + W - 7, T + 8 + fg.height], outline=(224, 160, 64), width=2)
Y0 = T + H + 10
d.text((6, Y0 + 6), "THE 32 NEW PIECES: BATTLE BROTHERS' NAMED ARMOURS, HELMETS, SHIELDS. NEVER SOLD, ALWAYS DROPPED", fill=(216, 182, 87), font=F)
for i, x in enumerate(a['icons']):
    c, r = i % cols, i // cols; X = c * cw + 10; Y = Y0 + 50 + r * 96
    im = Image.open(x['file']).convert('RGBA'); im = im.resize((88, 88), Image.NEAREST); sheet.paste(im, (X, Y), im)
    kind = {'body': 'ARMOUR', 'head': 'HELMET', 'shields': 'SHIELD'}[x['kind']]
    nums = ('HOLDS %d, WEIGHS %d' % (x['holds'], x['weighs'])) if x['kind'] != 'shields' else ('DEFENCE %d / %d, HOLDS %d' % (x['md'], x['rd'], x['holds']))
    d.text((X + 100, Y + 4), x['name'].upper(), fill=(232, 222, 200), font=F)
    d.text((X + 100, Y + 34), kind + '  ' + nums, fill=(224, 160, 64), font=f)
    d.text((X + 100, Y + 56), "BB: " + (x['bb'] or '').upper()[:28], fill=(140, 130, 112), font=f)
sheet = sheet.resize((1200, int(sheet.height * 1200 / sheet.width)), Image.LANCZOS)   # the published site is at its ceiling: 1200 wide reads on his phone
sheet.save(a['out'], 'WEBP', quality=72, method=6)
first = Image.open(shots[2]['file'] if n > 2 else shots[0]['file']).convert('RGB').resize((W, H))
first.save(a['first'], 'WEBP', quality=88, method=6)
print(json.dumps({'sheet': [sheet.width, sheet.height]}))
`;
  const r = spawnSync('python3', ['-c', py, JSON.stringify({ shots: shots.map(s => ({ part: s.part, file: s.file, figFile: s.figFile || null })), icons,
    out: path.join(ROOT, 'records', 'target', 'ARMORY5_THE_CHAMPIONS_NAMED_PIECE_12_4.webp'),
    first: path.join(ROOT, 'records', 'target', 'vote_first', 'armory5-the-champions-named-piece-12-4.webp') })], { encoding: 'utf8' });
  console.log(r.stdout.trim(), r.stderr.trim().slice(0, 400));
  /* the phones and the held shield are kept small (a third of a phone's pixels) for the record; the icons are folded into the card */
  for (const s of shots) { if (s.file) { try { fs.unlinkSync(s.file); } catch (e) {} s.file = 'in the card (row 1)'; }   /* the phones live in the card only: the published site is at its ceiling */
    for (const k of ['figFile']) { if (!s[k]) continue; const q = spawnSync('python3', ['-c', "import sys\nfrom PIL import Image\nim=Image.open(sys.argv[1]).convert('RGB'); im.save(sys.argv[2], 'JPEG', quality=72)", s[k], s[k].replace(/\.png$/, '.jpg')]); if (q.status === 0) { fs.unlinkSync(s[k]); s[k] = path.basename(s[k].replace(/\.png$/, '.jpg')); } } delete s.icons; }
  icons.forEach(x => { try { fs.unlinkSync(x.file); } catch (e) {} delete x.file; });
  fs.writeFileSync(path.join(OUT, 'shots.json'), JSON.stringify({ bands: B, shots, icons }, null, 1));
})().catch(e => { console.error(e); process.exit(1); });
