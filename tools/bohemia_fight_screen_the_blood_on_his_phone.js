#!/usr/bin/env node
/* ============================================================================
   FIGHT SCREEN 7: HOW MUCH BLOOD SHOWS, MEASURED ON HIS PHONE (12/5/26; FIGHT SCREEN 6's NEXT; VAMILY rule 145, Paolo 10/24: 'when an
   enemy gets hurt, or even your own player, I want them to turn slightly faint red opacity, and then I wanna see blood come out,
   maybe blood splatters too... if an enemy gets down he might fall on the ground, a pile of blood underneath him').
   FIGHT SCREEN 6 measured the stain on the fight page on its own at two zooms it chose. This reads it where he plays: the real demo on a
   phone upright (390 x 844, three device pixels a point), a road crew met through the map's own contact, FIGHT pressed, at the zoom
   the fight holds by itself:
     MEN   on his first turn, every man on the field set whole, then bloodied (40%), then soaked (20%): the blood-red device pixels inside
           each man's box, against himself whole; his height in points at that zoom
     GROUND AUTO at 2x until the fight is over or 40 s: every 4 s the share of the glass that is blood (the board's own gore palette,
           the drops that stay, the pools under the fallen), the men's own stains left out (their boxes masked), with a still
   node tools/bohemia_fight_screen_the_blood_on_his_phone.js <out>      Writes <out>/blood.json and <out>/shots/*.png.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const OUT = process.argv[2] || '/tmp/blood_on_his_phone';
for (const d of ['', 'shots']) fs.mkdirSync(path.join(OUT, d), { recursive: true });
const { open, roadFightOffTheTown } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), a.join(' '));
(async () => {
  const d = await open({ profile: 'phone_portrait' }), p = d.page, errs = []; p.on('pageerror', e => errs.push(String(e && e.message || e)));
  const f = await roadFightOffTheTown(d); const W = { errs };
  if (!f) { W.noFight = true; fs.writeFileSync(path.join(OUT, 'blood.json'), JSON.stringify(W, null, 1)); await d.close(); return; }
  for (let i = 0; i < 80; i++) { const s = await f.evaluate(() => ({ dep: !!FIGHT.S.deploy, round: FIGHT.S.round })); if (!s.dep && s.round) break; if (s.dep) await f.evaluate(() => { try { fightNow(); } catch (e) {} }); await p.waitForTimeout(400); }
  for (let i = 0; i < 120; i++) { if (await f.evaluate(() => { const u = FIGHT.current(); return !!u && crewControlled(u) && !UI.anim.length; })) break; await p.waitForTimeout(250); }
  await p.waitForTimeout(1200);
  /* the blood a man shows: dark-red device pixels in his box (the fight's own canvas) */
  const menBlood = () => f.evaluate(() => {
    const cv = document.getElementById('cv'), g = cv.getContext('2d'), Rr = cv.width / cv.getBoundingClientRect().width, out = [];
    FIGHT.S.units.filter(v => FIGHT.onField(v) && FIGHT.shown(v)).forEach(v => { const b = manBox(v.x, v.y), tall = b.feet - b.head, hw = tall * 0.42;
      const x0 = Math.max(0, Math.round((b.x - hw) * Rr)), y0 = Math.max(0, Math.round(b.head * Rr)), w = Math.max(1, Math.min(cv.width - x0, Math.round(hw * 2 * Rr))), h = Math.max(1, Math.min(cv.height - y0, Math.round(tall * Rr)));
      let red = 0, tot = 0; try { const px = g.getImageData(x0, y0, w, h).data; for (let i = 0; i < px.length; i += 4) { if (!px[i + 3]) continue; tot++; const r = px[i], gr = px[i + 1], bl = px[i + 2]; if (r > 70 && r > gr * 2.1 && r > bl * 2.1) red++; } } catch (e) {}
      out.push({ id: v.id, n: v.name, s: v.side, lv: hurtLevel(v), red, tot, tallPt: +tall.toFixed(1) }); });
    return { z: +UI.zoom.toFixed(3), man: +manH().toFixed(1), men: out };
  });
  const setAll = (fr) => f.evaluate((fr) => { FIGHT.S.units.filter(v => FIGHT.onField(v)).forEach(v => { v.hp = Math.max(1, Math.round(v.hpMax * fr)); }); UI.faceKey = null; }, fr);
  const frames = (n) => f.evaluate((n) => new Promise(r => { let k = 0; const g = () => (++k >= n ? r() : requestAnimationFrame(g)); requestAnimationFrame(g); }), n);
  const hp0 = await f.evaluate(() => FIGHT.S.units.filter(v => FIGHT.onField(v)).map(v => [v.id, v.hp]));
  W.men = {};
  for (const [tag, fr] of [['whole', 1], ['bloodied', 0.4], ['soaked', 0.2]]) { await setAll(fr); await frames(10); W.men[tag] = await menBlood(); await p.screenshot({ path: path.join(OUT, 'shots', 'men_' + tag + '.png') }); }
  await f.evaluate((hp0) => { hp0.forEach(([id, hp]) => { const v = FIGHT.byId(id); if (v) v.hp = hp; }); UI.faceKey = null; }, hp0);
  const byMan = (tag) => (W.men[tag] ? W.men[tag].men : []);
  W.menSay = byMan('whole').map(m0 => { const b = byMan('bloodied').find(x => x.id === m0.id), s = byMan('soaked').find(x => x.id === m0.id);
    return { n: m0.n, s: m0.s, tallPt: m0.tallPt, box: m0.tot, whole: m0.red, bloodied: b ? b.red - m0.red : null, soaked: s ? s.red - m0.red : null, bloodiedShare: b ? +((b.red - m0.red) / Math.max(1, m0.tot)).toFixed(3) : null, soakedShare: s ? +((s.red - m0.red) / Math.max(1, m0.tot)).toFixed(3) : null }; });
  log('zoom', W.men.whole.z, 'man', W.men.whole.man, 'pt;', JSON.stringify(W.menSay));
  /* THE GROUND: AUTO at 2x, the blood on the board with the men masked out */
  await f.evaluate(() => { UI.auto = true; handSpeed(2); });
  W.ground = []; const t0 = Date.now();
  while (Date.now() - t0 < 40000) {
    await p.waitForTimeout(4000);
    const r = await f.evaluate(() => {
      const cv = document.getElementById('cv'), g = cv.getContext('2d'), Rr = cv.width / cv.getBoundingClientRect().width, Wd = cv.width, Hd = cv.height;
      const mask = new Uint8Array(Wd * Hd); FIGHT.S.units.filter(v => FIGHT.onField(v)).forEach(v => { const b = manBox(v.x, v.y), tall = b.feet - b.head, hw = tall * 0.42;
        for (let y = Math.max(0, Math.round(b.head * Rr)); y < Math.min(Hd, Math.round(b.feet * Rr)); y++) for (let x = Math.max(0, Math.round((b.x - hw) * Rr)); x < Math.min(Wd, Math.round((b.x + hw) * Rr)); x++) mask[y * Wd + x] = 1; });
      const px = g.getImageData(0, 0, Wd, Hd).data; let blood = 0, tot = 0;
      for (let i = 0, j = 0; i < px.length; i += 4, j++) { if (mask[j]) continue; tot++; const r = px[i], gr = px[i + 1], bl = px[i + 2]; if (r >= 45 && r <= 150 && r > gr * 2.4 && r > bl * 2.4) blood++; }
      const down = FIGHT.S.units.filter(v => (v.dead || v.down) && v.side).length;
      return { blood, share: +(blood / Math.max(1, tot)).toFixed(5), down, drops: (UI.drops || []).length, round: FIGHT.S.round, over: !!FIGHT.S.over, z: +UI.zoom.toFixed(3) };
    });
    r.t = Math.round((Date.now() - t0) / 1000); W.ground.push(r); log('ground', JSON.stringify(r));
    await p.screenshot({ path: path.join(OUT, 'shots', 'ground_' + String(r.t).padStart(2, '0') + '.png') });
    if (r.over) break;
  }
  fs.writeFileSync(path.join(OUT, 'blood.json'), JSON.stringify(W, null, 1));
  log('errors', errs.length, errs.slice(0, 2).join(' | '));
  await d.close();
})().catch(e => { console.error('FAILED', e && e.stack || e); process.exit(1); });
