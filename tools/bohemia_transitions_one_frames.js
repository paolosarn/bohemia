#!/usr/bin/env node
/* TRANSITIONS ONE -- THE FRAMES OF EVERY POP (12/12/26, VAMILY rule 609, rule 565(d): no claim without a real picture).
   The demo at phone size (upright, or sideways with --wide), a fresh game, real taps where a finger would press. Every move is slowed
   FOR THE CAMERA ONLY (BohemiaPop.slowly(k): the game never sets it; the gate measures at 1) so a strip of frames can show it; each
   strip is the move's frames left to right, written to records/transitions_one_12_12/<move>.jpg, and the engine's own row for it is
   printed beside it (its real time, at full speed in the gate).
   Run: node tools/bohemia_transitions_one_frames.js [--wide] [--slow 16] [--take A|B|C] [--only settings_open,crew_open] */
'use strict';
const path = require('path'), fs = require('fs'), { execFileSync } = require('child_process');
const ROOT = path.dirname(__dirname);
const { open } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const WIDE = process.argv.includes('--wide');
const SLOW = +(process.argv[process.argv.indexOf('--slow') + 1] || 0) || 16;
const OUT = path.join(ROOT, 'records/transitions_one_12_12');
const TAKE = (process.argv[process.argv.indexOf('--take') + 1] || '').toUpperCase();   /* the look's take for the VOTE card: A, B or C */
const ONLY = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1].split(',') : null;
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const d = await open({ profile: WIDE ? 'phone_landscape' : 'phone_portrait', door: 120000, engage: true });
  const P = d.page, fr = d.fr, tag = (WIDE ? '_wide' : '') + (/^[ABC]$/.test(TAKE) ? '_take_' + TAKE : '');
  await P.waitForTimeout(4500);
  if (/^[ABC]$/.test(TAKE)) await P.evaluate(t => BohemiaPop.take(t), TAKE);
  const app = (a) => P.evaluate(a => { const b = [...document.querySelectorAll('#bohphone [data-app=' + a + ']')].find(x => x.getBoundingClientRect().width > 3); if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, a);
  const nlog = () => P.evaluate(() => BohemiaPop.log.length);
  /* the strip: shoot while the move runs, slowed */
  const strip = async (name, act, n = 8, every = 480) => {
    if (ONLY && !ONLY.includes(name)) { await act(); await P.waitForTimeout(900); return; }
    const n0 = await nlog(); const files = [];
    await P.evaluate(k => BohemiaPop.slowly(k), SLOW);
    await act();
    for (let i = 0; i < n; i++) { const f = path.join(OUT, '_' + name + tag + '_' + i + '.jpg'); await P.screenshot({ path: f, scale: 'css', type: 'jpeg', quality: 85 }); files.push(f); await P.waitForTimeout(every); }
    await P.evaluate(() => BohemiaPop.slowly(1));
    await P.waitForTimeout(600);
    const rows = await P.evaluate(n => BohemiaPop.log.slice(n).map(r => r.id + ' ' + r.dir + ' (' + r.how + ', from the phone at ' + r.at + ')'), n0);
    const out = path.join(OUT, name + tag + '.jpg');
    execFileSync('python3', ['-I', '-c', [
      'import sys', 'from PIL import Image, ImageDraw',
      'fs = sys.argv[2:]; ims = [Image.open(f).convert("RGB") for f in fs]',
      'k = 0.62; ims = [im.resize((int(im.width * k), int(im.height * k))) for im in ims]',
      'W = sum(im.width for im in ims) + 6 * (len(ims) - 1); H = ims[0].height',
      'S = Image.new("RGB", (W, H), (20, 16, 12)); x = 0',
      'for im in ims:', '    S.paste(im, (x, 0)); x += im.width + 6',
      'S.save(sys.argv[1], quality=80)'].join('\n'), out].concat(files));
    files.forEach(f => { try { fs.unlinkSync(f); } catch (e) {} });
    console.log('  ' + name + tag + ': ' + rows.join(' | ') + '  -> ' + path.relative(ROOT, out));
  };
  const closeCrew = async () => { for (const f of P.frames()) { const r = await f.evaluate(() => { try { if (window.BohemiaCrewDoor && BohemiaCrewDoor.isOpen()) { BohemiaCrewDoor.close(); return true; } } catch (e) {} return false; }).catch(() => false); if (r) return true; } return false; };
  try {
    const sb = await app('settings');
    await strip('settings_open', async () => { if (sb) await P.touchscreen.tap(sb.x, sb.y); });
    await strip('settings_close', async () => { await P.evaluate(() => { try { BOHEMIA_SETTINGS.close(); } catch (e) {} }); });
    const cb = await app('crew');
    await strip('crew_open', async () => { if (cb) await P.touchscreen.tap(cb.x, cb.y); }, 8);
    await P.waitForTimeout(1200);
    await strip('crew_close', closeCrew);
    const sf = P.frames().find(f => /SETTLEMENT_SCREEN/.test(f.url()));
    if (sf) {
      const k = await sf.evaluate(() => ['smith', 'hall', 'board'].find(k => BohemiaSettlement.where(k)));
      const w = await sf.evaluate(k => BohemiaSettlement.where(k), k), fb = await (await sf.frameElement()).boundingBox();
      await strip('building_sheet_open', async () => { await P.touchscreen.tap(fb.x + w.x, fb.y + w.y); });
      await P.waitForTimeout(800);
      if (!(await sf.evaluate(() => document.getElementById('sheet').classList.contains('on')))) { await P.touchscreen.tap(fb.x + w.x, fb.y + w.y); await P.waitForTimeout(1500); }
      await strip('building_sheet_close', async () => { await sf.evaluate(() => { const c = document.getElementById('close'); if (c) c.click(); }); });
    }
    await P.waitForTimeout(800);
    await strip('town_leave', async () => { await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); });
    await P.waitForTimeout(1500);
    await strip('town_open', async () => { await fr.evaluate(() => { const bs = ctBases(), k = Object.keys(bs).find(k => /church/i.test(k)) || Object.keys(bs)[0], t = { name: k, x: bs[k].x, y: bs[k].y, tier: mapTierOf(k) }; city.x = t.x; city.y = t.y; loopOpenTown(t); }); }, 9);
    await P.waitForTimeout(1500);
    await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await P.waitForTimeout(1500);
    await strip('camp_open', async () => { await fr.evaluate(() => { try { campMake(); } catch (e) {} }); }, 9);
  } catch (e) { console.log('  the walk stopped: ' + (e && e.message)); }
  await d.close();
})().catch(e => { console.error(e); process.exit(1); });
