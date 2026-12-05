#!/usr/bin/env node
/* ARMORY 6's VOTE cards (12/5/26; VAMILY rule 515(a), ARMORY FIVE B's NEXT (1) to (3); rule 499(h) Battle Brothers first, 482, 495, 512).
   Card A, EVERY WEAPON SAYS WHAT HIT: the six kinds (club, blade, pistol, rifle, shotgun, heavy), each its shake ('big' the heavy one's
   alone), each with the armory's own weapons of that kind as the game draws them (slices/bohemia_ui_materials.js itemIcon), and how many
   rows of weapons.json say it.
   Card B, THE CHAMPION WEARS HIS PRIZE: the shipped fight page at his phone's size, three Keeper champions who rolled a named coat or
   helmet, each cut out at fight size BEFORE (his named piece only numbers, nothing on him) and NOW (BohemiaWear draws it on him); then the
   named pieces' own icons, BEFORE (the plain piece with its glint) and NOW (in its own finish, its feats on a helmet); then the nine new
   pieces, Battle Brothers' barbarian, orc and undead named armours, helmets and shields in our skin.
   Writes records/target/ARMORY6_EVERY_WEAPON_SAYS_WHAT_HIT_12_5.webp, records/target/ARMORY6_THE_CHAMPION_WEARS_HIS_PRIZE_12_5.webp and
   their vote_first pictures. Run: node tools/bohemia_armory6_card_12_5_26.js */
'use strict';
const path = require('path'), fs = require('fs'), { spawnSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'records', 'target', 'armory6');
const SCR = process.env.ARMORY6_SCRATCH || OUT;   /* the frames are folded into the cards and deleted */
const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const { engine } = require(path.join(ROOT, 'tools', 'bohemia_fight_headless.js'));
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function until(p, fn, arg, ms) { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { if (await p.evaluate(fn, arg)) return true; } catch (e) {} await sleep(250); } return false; }
const man = (id, i) => ({ name: ['YOU', 'DESI', 'RAMON'][i], main: i === 0, background: 'sellsword', level: 4, perks: [], marks: [], gear: { main: id, off: null, body: 'riot_gear_jacket', head: 'football_helmet', bag: [null, null] } });

/* Keeper bands whose rolled champion wears a named coat or helmet (the band's own die: the same band, the same piece) */
function bands() {
  const ctx = engine(), F = ctx.FIGHT, out = [], seen = {};
  for (let d = 1; d <= 90 && out.length < 2; d++) for (const c of [4, 5, 6]) {
    const seed = d * 13 + c; ctx.setSeed(seed);
    F.setup({ seed, kind: 'strip', auto: false, formation: null, company: [man('kalash', 0), man('fighting_axe', 1)], party: { faction: 'keepers', count: c, days: d * 2, skulls: 3 } });
    F.S.units.filter(x => x.champion).forEach(u => { const p = u.prize.named; if (p && (p.part === 'head' || p.part === 'body') && !seen[p.id] && out.length < 2 && !out.some(o => o.part === p.part) && (p.part === 'head' || p.id === 'champ_body_short_face')) { seen[p.id] = 1; out.push({ seed, count: c, days: d * 2, part: p.part, id: p.id }); } });
  }
  return out;
}

async function champion(b, i) {
  const arm = 'window.FIGHT_OPTS = ' + JSON.stringify({ seed: b.seed, speed: 1, auto: false, deploy: false, teach: false, company: [man('kalash', 0), man('fighting_axe', 1)], party: { faction: 'keepers', count: b.count, days: b.days, skulls: 3 } }) + ';';
  const d = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: 'phone_portrait', arm }), p = d.page, out = Object.assign({}, b);
  await until(p, () => typeof FIGHT !== 'undefined' && FIGHT.S && FIGHT.S.units && FIGHT.S.units.length > 1 && !FIGHT.S.deploy && window.BohemiaWear && BohemiaWear.ready(), null, 60000);
  await sleep(2500);
  const fig = async () => p.evaluate(() => { const c = FIGHT.S.units.find(u => u.champion && FIGHT.onField(u)); if (!c) return null; c._face = 1;
    camMine(); UI.zoom = Math.max(UI.zoom, UI.far * 3); const q = aimAt(c.x, c.y); UI.cx = q[0]; UI.cy = q[1]; clampCam();   /* his own camera (a held pinch): no glide, no follow */
    const M = manBox(c.x, c.y), h = manH();
    return { name: c.name, kind: c.kind, named: c.prize && c.prize.named, seen: c.seenWearing || null, wear: BohemiaWear.of(c), night: !!FIGHT.S.night,
      clip: { x: Math.max(0, Math.round(M.x - h * 0.75)), y: Math.max(0, Math.round(M.head - h * 0.3)), width: Math.round(h * 1.5), height: Math.round(h * 1.45) } }; });
  const settle = async () => { let a = null; for (let k = 0; k < 6; k++) { const b2 = await fig(); await sleep(900); if (a && b2 && Math.abs(a.clip.x - b2.clip.x) < 2 && Math.abs(a.clip.y - b2.clip.y) < 2) return b2; a = b2; } return a; };
  out.now = await settle();
  if (!out.now) { out.err = 'no champion on the field'; await d.close(); return out; }
  out.nowFile = path.join(SCR, 'a6_now_' + i + '.png'); await p.screenshot({ path: out.nowFile, clip: out.now.clip });
  out.drawn = await p.evaluate(() => { const s = BohemiaWear.seen.fight || {}; return Object.keys(s).filter(k => s[k] > 0); });
  await p.evaluate(() => { const c = FIGHT.S.units.find(u => u.champion && FIGHT.onField(u)); c._seenWas = c.seenWearing; c.seenWearing = null; });   /* BEFORE: his named piece was numbers only */
  await sleep(150);   /* the next frames, the same camera and the same man: only what he wears differs */
  out.beforeFile = path.join(SCR, 'a6_before_' + i + '.png'); await p.screenshot({ path: out.beforeFile, clip: out.now.clip });
  await p.evaluate(() => { const c = FIGHT.S.units.find(u => u.champion && FIGHT.onField(u)); c.seenWearing = c._seenWas; });
  if (i === 0) {   /* the icons, drawn by the page's own materials */
    out.icons = await p.evaluate(() => {
      const M = window.BohemiaMaterials, W = DB.weapons.rows, D = DB.armor, pic = it => M.itemIcon(it, 44).toDataURL('image/png');
      const kinds = {}; ['club', 'blade', 'pistol', 'rifle', 'shotgun', 'heavy'].forEach(k => { kinds[k] = { rows: W.filter(r => r.hits_as === k).length, pics: [] }; });
      W.filter(r => r.armory && !(r.armory.named) && !r.armory.worn_of).forEach(r => { const k = kinds[r.hits_as]; if (k && k.pics.length < 9) k.pics.push({ id: r.id, name: r.armory.name, url: pic(M.itemFromRow('weapon', r, W)) }); });
      ['champ_sword_2', 'champ_hammer_2', 'champ_polearm'].forEach(id => { const r = W.find(x => x.id === id); if (r && kinds.heavy.pics.length < 9) kinds.heavy.pics.push({ id, name: r.armory.name, url: pic(M.itemFromRow('weapon', r, W)) }); });
      const named = ['champ_sword_2', 'champ_ar', 'champ_flail_1', 'champ_spear_1', 'champ_body_vault_door', 'champ_head_drum_major', 'champ_head_desert_inn', 'champ_shield_spinner'].map(id => {
        const w = W.find(r => r.id === id); let it, k;
        if (w) { it = M.itemFromRow('weapon', w, W); k = 'weapon'; } else { const ks = id.indexOf('champ_body') === 0 ? 'body' : id.indexOf('champ_head') === 0 ? 'head' : 'shields'; it = M.itemFromRow(ks, D[ks].find(r => r.id === id)); k = ks; }
        return { id, kind: k, name: it.name, finish: it.finish, feats: it.feats || null, now: pic(it), before: pic(Object.assign({}, it, { finish: null, feats: null })) }; });
      const fresh = [['body', 'champ_body_short_face'], ['body', 'champ_body_dire_chain'], ['body', 'champ_body_containment'], ['head', 'champ_head_dire_skull'], ['head', 'champ_head_sloth_claw'], ['head', 'champ_head_latifrons'],
        ['shields', 'champ_shield_push_bar'], ['shields', 'champ_shield_server_door'], ['shields', 'champ_shield_hatchback']].map(([k, id]) => { const r = D[k].find(x => x.id === id), it = M.itemFromRow(k, r);
        return { id, kind: k, name: r.armory.name.split(',')[0], holds: r.durability, weighs: -(r.fatigue || 0), md: r.melee_defense, rd: r.ranged_defense, bb: r.armory.bb, only: (r.armory.named.only_for || []).join(' '), url: pic(it) }; });
      return { kinds, named, fresh }; });
  }
  out.errs = (d.errs || []).slice(0, 5); await d.close(); return out;
}

function dump(u, f) { fs.writeFileSync(f, Buffer.from(u.split(',')[1], 'base64')); return f; }

(async () => {
  fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(SCR, { recursive: true });
  const B = bands(); console.log('bands', JSON.stringify(B));
  const shots = []; for (let i = 0; i < B.length; i++) { shots.push(await champion(B[i], i)); console.log(JSON.stringify(Object.assign({}, shots[i], { icons: undefined }))); }
  const ic = shots[0].icons; let n = 0;
  Object.values(ic.kinds).forEach(k => k.pics.forEach(x => { x.file = dump(x.url, path.join(SCR, 'k' + (n++) + '.png')); delete x.url; }));
  ic.named.forEach(x => { x.nowF = dump(x.now, path.join(SCR, 'n' + (n++) + '.png')); x.beforeF = dump(x.before, path.join(SCR, 'n' + (n++) + '.png')); delete x.now; delete x.before; });
  ic.fresh.forEach(x => { x.file = dump(x.url, path.join(SCR, 'f' + (n++) + '.png')); delete x.url; });
  const py = String.raw`
import json, sys
from PIL import Image, ImageDraw, ImageFont
a = json.loads(sys.argv[1])
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf', 24); f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf', 17)
GOLD, INK, DIM, RED = (216, 182, 87), (232, 222, 200), (150, 140, 120), (224, 96, 64)
def icon(p, s=72):
    im = Image.open(p).convert('RGBA').resize((s, s), Image.NEAREST); return im
# ---- card A: the six kinds ----
K = a['kinds']; order = ['club', 'blade', 'pistol', 'rifle', 'shotgun', 'heavy']
SAYS = {'club': 'A THUD (pipe, bat, chain, whip, bottle, fists)', 'blade': 'A SWISH AND A CUT (knife, machete, katana, spear)', 'pistol': 'A SHORT SHARP CRACK (one hand)',
        'rifle': 'A LONG CRACK THAT CARRIES (long guns, bows)', 'shotgun': 'ONE DEEP BOOM AND THE SPREAD', 'heavy': 'THE BIG ONE (two-handers, belt-fed, rockets, drones)'}
RH = 132; W = 1500; H = 110 + len(order) * RH
im = Image.new('RGB', (W, H), (24, 20, 16)); d = ImageDraw.Draw(im)
d.text((16, 14), 'EVERY WEAPON SAYS WHAT HIT HIM: SIX KINDS, SO EACH CAN SOUND AND SHAKE LIKE ITSELF', fill=GOLD, font=F)
d.text((16, 52), 'Every one of the %d weapons in the game carries its kind. SHAKE: small on every hit, big on a heavy one.' % sum(K[k]['rows'] for k in order), fill=DIM, font=f)
for i, k in enumerate(order):
    y = 96 + i * RH; d.line([(16, y - 6), (W - 16, y - 6)], fill=(60, 52, 42), width=1)
    d.text((16, y + 6), k.upper(), fill=INK, font=F)
    d.text((16, y + 40), '%d weapons' % K[k]['rows'], fill=DIM, font=f)
    d.text((16, y + 64), 'SHAKE: ' + ('BIG' if k == 'heavy' else 'small'), fill=RED if k == 'heavy' else (150, 190, 120), font=f)
    d.text((200, y + 2), SAYS[k], fill=GOLD, font=f)
    for j, x in enumerate(K[k]['pics']):
        im.paste(icon(x['file'], 80), (200 + j * 140, y + 26), icon(x['file'], 80))
        d.text((200 + j * 140, y + 106), x['name'][:15], fill=DIM, font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf', 12))
im.save(a['outA'], 'WEBP', quality=72, method=6)
im.crop((0, 0, W, min(H, 96 + 3 * RH))).resize((750, int(min(H, 96 + 3 * RH) / 2))).save(a['firstA'], 'WEBP', quality=82, method=6)
# ---- card B: the champion wears his prize; the named icons; the nine new pieces ----
S = a['shots']; CW = 340
W2 = 1500; rowsF = 3
H2 = 70 + 360 + 60 + 2 * 120 + 60 + rowsF * 120 + 20
im = Image.new('RGB', (W2, H2), (24, 20, 16)); d = ImageDraw.Draw(im)
d.text((16, 14), "A CHAMPION NOW WEARS HIS NAMED COAT OR HELMET IN THE FIGHT", fill=GOLD, font=F)
for i, s in enumerate(S):
    X = 16 + i * (2 * CW + 60)
    for j, (lab, fk) in enumerate([('BEFORE', 'beforeFile'), ('NOW', 'nowFile')]):
        if not s.get(fk): continue
        fr = Image.open(s[fk]).convert('RGB'); sc = min(CW / fr.width, 300 / fr.height); fr = fr.resize((int(fr.width * sc), int(fr.height * sc)), Image.LANCZOS)
        im.paste(fr, (X + j * (CW + 10), 90)); d.text((X + j * (CW + 10), 64), lab, fill=GOLD if j else DIM, font=f)
    nm = (s.get('now') or {}).get('named') or {}
    d.text((X, 400), (s.get('pieceName') or nm.get('id', '')).upper()[:62], fill=INK, font=f)
Y = 440
d.text((16, Y), "EACH NAMED PIECE ITS OWN ICON: ITS PLAIN PIECE IN ITS OWN FINISH (THE LOOK IT HAS IN HIS HAND)", fill=GOLD, font=F)
for i, x in enumerate(a['named']):
    c, r = i % 4, i // 4; X = 16 + c * 370; yy = Y + 46 + r * 120
    im.paste(icon(x['beforeF'], 80), (X, yy), icon(x['beforeF'], 80)); d.text((X + 86, yy + 30), '->', fill=DIM, font=F)
    im.paste(icon(x['nowF'], 80), (X + 126, yy), icon(x['nowF'], 80))
    d.text((X + 214, yy + 8), x['name'].split(',')[0].upper()[:14], fill=INK, font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf', 14))
    d.text((X + 214, yy + 32), (x['finish'] or '').upper() + (' +' + '+'.join(x['feats']) if x.get('feats') else ''), fill=GOLD, font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf', 14))
Y = Y + 46 + 2 * 120 + 10
d.text((16, Y), "NINE NEW: BATTLE BROTHERS' BARBARIAN, ORC AND UNDEAD NAMED PIECES, OURS (KEEPERS, HEAVIES, THE MECHANIC)", fill=GOLD, font=F)
for i, x in enumerate(a['fresh']):
    c, r = i % 3, i // 3; X = 16 + c * 495; yy = Y + 46 + r * 120
    im.paste(icon(x['file'], 88), (X, yy), icon(x['file'], 88))
    kind = {'body': 'ARMOUR', 'head': 'HELMET', 'shields': 'SHIELD'}[x['kind']]
    nums = ('HOLDS %d, WEIGHS %d' % (x['holds'], x['weighs'])) if x['kind'] != 'shields' else ('DEF %d/%d, HOLDS %d' % (x['md'], x['rd'], x['holds']))
    d.text((X + 98, yy + 4), x['name'].upper(), fill=INK, font=F)
    d.text((X + 98, yy + 36), kind + '  ' + nums, fill=(224, 160, 64), font=f)
    d.text((X + 98, yy + 60), 'BB: ' + (x['bb'] or '').upper()[:30], fill=DIM, font=f)
im.save(a['outB'], 'WEBP', quality=72, method=6)
im.crop((0, 0, W2, 430)).resize((750, 215)).save(a['firstB'], 'WEBP', quality=82, method=6)
print(json.dumps({'A': [W, H], 'B': [W2, H2]}))
`;
  const P = x => path.join(ROOT, 'records', 'target', x), A = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/armor.json'), 'utf8'));
  const r = spawnSync('python3', ['-c', py, JSON.stringify({ kinds: ic.kinds, named: ic.named, fresh: ic.fresh,
    shots: shots.map(s => ({ beforeFile: s.beforeFile, nowFile: s.nowFile, now: s.now, pieceName: ((s.now && s.now.name) || '') + ' WEARS ' + (((A[s.part] || []).find(r => r.id === s.id) || { armory: { name: s.id } }).armory.name) })),
    outA: P('ARMORY6_EVERY_WEAPON_SAYS_WHAT_HIT_12_5.webp'), firstA: P('vote_first/armory6-every-weapon-says-what-hit-12-5.webp'),
    outB: P('ARMORY6_THE_CHAMPION_WEARS_HIS_PRIZE_12_5.webp'), firstB: P('vote_first/armory6-the-champion-wears-his-prize-12-5.webp') })], { encoding: 'utf8' });
  console.log(r.stdout.trim(), r.stderr.trim().slice(0, 600));
  const keep = shots.map(s => ({ seed: s.seed, count: s.count, days: s.days, part: s.part, id: s.id, champion: s.now && { name: s.now.name, kind: s.now.kind, named: s.now.named, seen: s.now.seen, wear: s.now.wear, night: s.now.night }, drawn: s.drawn, errs: s.errs }));
  [].concat(...shots.map(s => [s.nowFile, s.beforeFile])).concat(...Object.values(ic.kinds).map(k => k.pics.map(x => x.file)), ic.named.map(x => x.nowF), ic.named.map(x => x.beforeF), ic.fresh.map(x => x.file))
    .forEach(fl => { if (fl) try { fs.unlinkSync(fl); } catch (e) {} });
  fs.writeFileSync(path.join(OUT, 'armory6_card.json'), JSON.stringify({ shots: keep, kinds: Object.fromEntries(Object.entries(ic.kinds).map(([k, v]) => [k, { rows: v.rows, shown: v.pics.map(x => x.id) }])) }, null, 1));
  console.log(JSON.stringify(keep));
})().catch(e => { console.error(e); process.exit(1); });
