/* WORDS FOUR 12/6/26: THE ROAD, BEFORE AND AFTER, FROM THE GAME'S CAMERA (VAMILY rules 539, 552, 553; second votes 9/23).
   Boots the demo on a phone upright the way he starts it (tools/bohemia_drive_the_demo.js), goes to the map, fires road events by
   id (BohemiaRoadEvents.fire, the director's own door), shoots the card each time, and lays each shot under the line the game said
   before (read from main at BEFORE).   node tools/bohemia_words_four_road_shots.js [BEFORE_SHA]
   -> slices/vote/words_four/road_before_after.webp */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(ROOT, 'slices/vote/words_four'), TMP = path.join(OUT, '_shots');
const BEFORE = process.argv[2] || '8989e679e';
const IDS = [['ev_the_hungry_kid', 'THE KID WHO BEGS (your own line, card 1.1)'], ['ev_the_cartel_checkpoint', 'THE CHECKPOINT (your own line, card 1.6)'],
  ['ev_the_convoy_robbers', 'A ROBBER IN THE BUSHES'], ['ev_the_stuck_child', 'THE GIRL IN THE DRAIN (your own line, card 5.4)']];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
(async () => {
  fs.mkdirSync(TMP, { recursive: true });
  const old = JSON.parse(cp.execSync('git show ' + BEFORE + ':records/target/BOHEMIA_ROAD_EVENTS.json', { cwd: ROOT, maxBuffer: 1 << 26 }).toString());
  const now = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/BOHEMIA_ROAD_EVENTS.json'), 'utf8'));
  const O = {}, N = {}; old.events.forEach(e => { O[e.id] = e.says; }); now.events.forEach(e => { N[e.id] = e.says; });
  const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
  const d = await open({ profile: 'phone_portrait', fog: true });
  const fr = d.fr, pg = d.page;
  for (let i = 0; i < 180; i++) { if (await fr.evaluate(() => !!(window.BohemiaRoadEvents && BohemiaRoadEvents.ready() && typeof MODE !== 'undefined' && MODE === 'city'))) break; await pg.waitForTimeout(500); }
  try { await d.toMap(); } catch (e) {}
  const shots = [];
  for (const [id, tag] of IDS) {
    await fr.evaluate(async (id) => { const RE = BohemiaRoadEvents; try { RE.close(false); } catch (e) {}
      try { const w = wagonGet() || {}; w.food = 30; wagonPut(w); } catch (e) {} RE.fire(id); await new Promise(r => setTimeout(r, 1400)); }, id);
    const f = path.join(TMP, id + '.png'); await pg.screenshot({ path: f }); shots.push({ id, tag, f });
  }
  await fr.evaluate(() => { try { BohemiaRoadEvents.close(false); } catch (e) {} });
  try { await d.close(); } catch (e) { try { await d.browser.close(); } catch (e2) {} }
  const html = '<!doctype html><meta charset=utf-8><style>body{margin:0;background:#0d0c0b;color:#e9e2d4;font:15px/1.35 -apple-system,Helvetica,Arial,sans-serif;width:1640px}' +
    'h1{font-size:22px;margin:16px 20px 4px;letter-spacing:.04em}p.s{margin:0 20px 10px;color:#b9ae98}.row{display:flex;gap:14px;margin:10px 20px 16px;align-items:flex-start}' +
    '.col{width:390px}.col img{width:390px;border:1px solid #3a352c}.b{background:#2a1714;border:1px solid #6b2a20;padding:10px;margin:0 0 8px;min-height:120px}' +
    '.k{font-size:12px;letter-spacing:.12em;color:#c9b98f;margin-bottom:4px}</style><h1>THE ROAD, BEFORE AND AFTER</h1>' +
    '<p class=s>Four people who stop you on the road, on the real game on a phone. Red is what they said before; the picture is what they say now.</p>' +
    '<div class=row>' + shots.map(s => '<div class=col><div class=k>' + esc(s.tag) + '</div><div class=b><div class=k>BEFORE</div>"' + esc(O[s.id]) + '"</div><img src="_shots/' + s.id + '.png"></div>').join('') + '</div>';
  fs.writeFileSync(path.join(OUT, 'road_before_after.html'), html);
  const { chromium } = (function () { try { return require('/opt/node22/lib/node_modules/playwright'); } catch (e) { return require('playwright'); } })();
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1640, height: 800 } });
  await p.goto('file://' + path.join(OUT, 'road_before_after.html')); await p.waitForTimeout(400);
  const png = path.join(TMP, 'all.png'); await p.screenshot({ path: png, fullPage: true }); await b.close();
  cp.execFileSync('python3', ['-c', 'import sys\nfrom PIL import Image\nImage.open(sys.argv[1]).convert("RGB").save(sys.argv[2],"WEBP",quality=74,method=6)', png, path.join(OUT, 'road_before_after.webp')]);
  fs.rmSync(TMP, { recursive: true, force: true }); fs.rmSync(path.join(OUT, 'road_before_after.html'));
  shots.forEach(s => console.log(s.id + ' NOW: ' + N[s.id]));
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
