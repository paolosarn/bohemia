#!/usr/bin/env node
/* UI EIGHT's VOTE card picture (12/5/26; UI SEVEN's NEXT (1), rule 480(c)): the settings card opened by a finger on the phone's
   SETTINGS over the first town, the demo upright (390 x 844), the CPU slowed four times, the GPU drawing the canvases. Every frame from
   the tap to 3.5 s after it is one bar (its width the time it stood, its height the same), red when it stood past 50 ms:
     BEFORE: main's files as they were (served from git, nothing on disk changed)
     NOW: the working tree
   and the card standing open over the town, now (the town paused under it).
   Writes records/target/UI_EIGHT_THE_SETTINGS_CARD_12_5.webp and records/target/vote_first/ui8-the-settings-card-12-5.webp.
   Run: node tools/bohemia_ui_eight_settings_card.js [base]   (base: the git revision for BEFORE, default origin/main) */
'use strict';
const path = require('path'), fs = require('fs'), { spawnSync, execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'records', 'target', 'ui8_settings_card');
const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const BASE = process.argv[2] || 'origin/main';
/* the files this round changed: BEFORE serves each as it was at BASE */
const FILES = ['slices/BOHEMIA_DEMO.html', 'slices/BOHEMIA_CITY_WORLD.html', 'slices/BOHEMIA_SETTLEMENT_SCREEN.html', 'slices/bohemia_motion.js', 'slices/bohemia_phone.js',
  'slices/bohemia_settings.js', 'slices/bohemia_ui_no_scroll.js', 'slices/bohemia_ui_nothing_pops.js', 'slices/bohemia_killcams.js', 'slices/bohemia_difficulty.js', 'engine/bohemia_haptics.js'];
const OLD = {}; FILES.forEach(f => { try { OLD[f] = execFileSync('git', ['show', BASE + ':' + f], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 << 20 }); } catch (e) {} });
async function run(before) {
  const d = await open({ profile: 'phone_portrait', throttle: 4, gpu: true, noWorker: true, beforeGoto: before ? async (cdp, pg) => {
    for (const f of Object.keys(OLD)) await pg.route(new RegExp('/' + f.replace(/\./g, '\\.') + '$'), r => r.fulfill({ status: 200, contentType: /\.js$/.test(f) ? 'text/javascript' : 'text/html', body: OLD[f] })); } : null });
  const P = d.page, out = {};
  try {
    await P.waitForTimeout(4000);
    out.screen = await P.evaluate(() => BohemiaPhone.state().screen);
    /* the board's jobs are planned in a town's first seconds (JOBS' danger): after them */
    for (let i = 0; i < 50; i++) { let q = 0; for (const fx of P.frames()) q += await fx.evaluate(() => { try { return window.BohemiaJobDanger ? BohemiaJobDanger.state().queue | 0 : 0; } catch (e) { return 0; } }).catch(() => 0); if (!q) break; await P.waitForTimeout(400); }
    await P.waitForTimeout(1500);
    await P.evaluate(() => { window.__gaps = []; let last = performance.now(); const f = t => { window.__gaps.push([t, t - last]); last = t; requestAnimationFrame(f); }; requestAnimationFrame(f); });
    let app = null; for (const fx of P.frames()) { const e = await fx.$('#bohphone .app[data-app=settings]').catch(() => null); if (e && await e.boundingBox()) { app = e; break; } }
    await P.evaluate(() => { const w = document.getElementById('setwrap'); window.__onAt = 0; const mo = new MutationObserver(() => { if (w.classList.contains('on') && !window.__onAt) { window.__onAt = performance.now(); mo.disconnect(); } }); mo.observe(w, { attributes: true }); });
    const q = await app.boundingBox(), t0 = await P.evaluate(() => performance.now());
    await P.touchscreen.tap(q.x + q.width / 2, q.y + q.height / 2);
    await P.waitForTimeout(3500);
    out.frames = await P.evaluate(a => window.__gaps.filter(x => x[0] > a && x[0] <= a + 3500).map(x => [Math.round(x[0] - a), Math.round(x[1])]), t0);
    out.onAt = await P.evaluate(a => window.__onAt ? Math.round(window.__onAt - a) : null, t0);
    if (!before) { fs.mkdirSync(OUT, { recursive: true }); out.shot = path.join(OUT, 'open.png'); await P.screenshot({ path: out.shot }); }
  } finally { await d.close(); }
  return out;
}
(async () => {
  const B = await run(true), A = await run(false);
  const say = r => { const n = r.frames.length, slow = r.frames.filter(f => f[1] > 50).length, worst = Math.max(0, ...r.frames.map(f => f[1])); return { n, fps: +(n / 3.5).toFixed(0), slow, worst }; };
  const sb = say(B), sa = say(A);
  sb.onAt = B.onAt; sa.onAt = A.onAt;
  console.log(JSON.stringify({ screen: [B.screen, A.screen], before: sb, now: sa }));
  const py = `
import json, sys
from PIL import Image, ImageDraw, ImageFont
a = json.loads(sys.argv[1])
def font(sz, bold=True):
    for f in (['/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf'] if bold else ['/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf']):
        try: return ImageFont.truetype(f, sz)
        except Exception: pass
    return ImageFont.load_default()
BG=(20,17,13); INK=(230,220,196); INK2=(141,129,104); BAR=(185,171,138); RED=(208,69,58); RULE=(90,78,58)
W=1170; PAD=40; SPAN=3500.0; ROWH=300; CAP=300.0
shot = Image.open(a['shot']).convert('RGB'); sh = shot.resize((W//2, shot.height*(W//2)//shot.width))
H = 160 + 2*(ROWH+190) + 40
img = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(img)
d.text((PAD, 30), 'OPENING SETTINGS OVER A TOWN', fill=INK, font=font(40))
d.text((PAD, 80), 'a phone slowed 4x. one bar is one frame: its width and height', fill=INK2, font=font(22, False))
d.text((PAD, 108), 'are the time it stood. red stood past 50 ms', fill=INK2, font=font(22, False))
def strip(y, label, fr, s):
    d.text((PAD, y), label, fill=INK, font=font(34))
    d.text((PAD, y+44), '%d frames a second   %d frames over 50 ms   the worst %d ms' % (s['fps'], s['slow'], s['worst']), fill=INK2, font=font(24, False))
    top = y + 130; base = top + ROWH; x0 = PAD; x1 = W - PAD; k = (x1-x0)/SPAN
    d.line([(x0, base), (x1, base)], fill=RULE, width=2)
    yl = base - 50/CAP*ROWH
    for t, g in fr:
        h = min(g, CAP)/CAP*ROWH; xa = x0 + max(0, t-g)*k; xb = x0 + t*k - 2
        if xb - xa < 1: xb = xa + 1
        d.rounded_rectangle([xa, base-h, xb, base], radius=2 if xb-xa > 5 else 0, fill=RED if g > 50 else BAR)
    for xx in range(int(x0), int(x1), 18): d.line([(xx, yl), (min(xx+9, x1), yl)], fill=INK, width=2)
    d.rectangle([x1-104, yl-34, x1, yl-6], fill=BG); d.text((x1-98, yl-32), '50 ms', fill=INK, font=font(22, False))
    if s.get('onAt'):
        xo = x0 + s['onAt']*k; d.line([(xo, top-30), (xo, base)], fill=INK, width=2)
        d.text((xo+10, top-34), 'the card is up', fill=INK, font=font(22, False))
    for s_, lab in ((0, 'the tap'), (1500, '1.5 s'), (3500, '3.5 s')):
        xx = x0 + s_*k; d.text((min(xx, x1-90), base+8), lab, fill=INK2, font=font(20, False))
strip(160, 'BEFORE', a['before'], a['sb'])
strip(160+ROWH+190, 'NOW', a['now'], a['sa'])
img.save(a['out'], 'WEBP', quality=86, method=6)
sheet = Image.new('RGB', (W, img.height + sh.height + 30), BG); sheet.paste(img, (0, 0)); sheet.paste(sh, ((W - sh.width)//2, img.height + 10))
dd = ImageDraw.Draw(sheet); dd.text((PAD, img.height + 20), 'NOW: the card open, the town paused under it', fill=INK, font=font(24))
sheet.save(a['out'], 'WEBP', quality=84, method=6)
img.save(a['first'], 'WEBP', quality=88, method=6)
print(json.dumps({'sheet': [sheet.width, sheet.height], 'first': [0, 0, img.width, img.height]}))
`;
  const r = spawnSync('python3', ['-c', py, JSON.stringify({ before: B.frames, now: A.frames, sb, sa, shot: A.shot, out: path.join(ROOT, 'records', 'target', 'UI_EIGHT_THE_SETTINGS_CARD_12_5.webp'), first: path.join(ROOT, 'records', 'target', 'vote_first', 'ui8-the-settings-card-12-5.webp') })], { encoding: 'utf8' });
  console.log(r.stdout.trim(), r.stderr.trim().slice(0, 600));
  try { fs.rmSync(OUT, { recursive: true, force: true }); } catch (e) {}
})();
