#!/usr/bin/env node
/* BESTIARY TEN 12/6 -- THE MEAT, ON THE GLASS (VAMILY rule 522(d)(f)): the demo on a phone held upright, no fog, WORLD 27's own way of
   handing a won fight home (BohemiaCarcass.fightHome with the outcome's bodies, tools/bohemia_world_twenty_seven_the_meat_sells_fresh_
   picture.js). Two fights at the same spot: two men and a bison (the bison by the road, the men under a tarp) and three of the KIDS and a
   bison (the bison only: a child gives no meat, carcass.json people.no_meat). Then one tap on everything: what the stash holds. Writes two
   frames and a side-by-side sheet for the VOTE card. Nothing saved.   node tools/bohemia_bestiary_ten_the_meat_frames.js */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const DIR = path.join(os.tmpdir(), 'bestiary10_meat'); fs.mkdirSync(DIR, { recursive: true });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
(async () => {
  const d = await drive.open({ profile: 'phone_portrait', fog: false, keepCards: true, engage: true });
  const fr = d.fr, page = d.page, out = {};
  await fr.waitForFunction(() => window.BohemiaCarcass && BohemiaCarcass.ready && BohemiaCarcass.ready(), null, { timeout: 300000 });
  await fr.evaluate(drive.offTheTown).catch(() => null); await sleep(1500);
  for (const [tag, bodies] of [['men', [{ kind: 'brigand_thug', beast: false }, { kind: 'brigand_raider', beast: false }, { kind: 'ancient_bison', beast: true }]],
                               ['kids', [{ kind: 'goblin_skirmisher', beast: false }, { kind: 'lower_goblin_skirmisher', beast: false }, { kind: 'goblin_wolfrider', beast: false }, { kind: 'ancient_bison', beast: true }]]]) {
    const r = await fr.evaluate((B) => { BohemiaCarcass.reset(); localStorage.setItem('bohemia.bag.v1', '[]'); DAY.min = 10 * 60; try { daySync(); } catch (e) {}
      BohemiaCarcass.fightHome({ outcome: { victory: true, bodies: B }, at: { gx: city.x, gy: city.y } });
      setZoomAt(2.6); try { camHold(); } catch (e) {} render();
      return { list: BohemiaCarcass.state().list.map(c => ({ kind: c.kind, people: !!c.people, goods: c.goods })) }; }, bodies);
    await sleep(2500); await fr.evaluate(() => render()); await sleep(500);
    const f = path.join(DIR, 'MEAT_' + tag.toUpperCase() + '.png'); await page.screenshot({ path: f });
    const t = await fr.evaluate(() => { BohemiaCarcass.state().list.slice().forEach(c => BohemiaCarcass.take(c.id));
      return JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]').map(i => i.name); });
    out[tag] = Object.assign(r, { stash: t, shot: f });
  }
  await d.close();
  const sheet = path.join(ROOT, 'records/target/BESTIARY10_THE_MEAT_12_6.webp');
  cp.execFileSync('python3', ['-c', [
    'import sys', 'from PIL import Image, ImageDraw, ImageFont',
    'a=Image.open(sys.argv[1]).convert("RGB"); b=Image.open(sys.argv[2]).convert("RGB")',
    'W,H=a.size; box=(0,int(H*0.22),W,int(H*0.62)); a=a.crop(box); b=b.crop(box); s=0.42; a=a.resize((int(a.width*s),int(a.height*s))); b=b.resize((int(b.width*s),int(b.height*s)))',
    'f=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf",16)',
    'for im,t in ((a,"TWO MEN AND A BISON"),(b,"THREE KIDS AND A BISON")):', '  d=ImageDraw.Draw(im); d.rectangle((0,0,im.width,26),fill=(12,10,9)); d.text((8,4),t,fill=(230,200,140),font=f)',
    'im=Image.new("RGB",(a.width*2+12,a.height),(12,10,9)); im.paste(a,(0,0)); im.paste(b,(a.width+12,0)); im.save(sys.argv[3],"WEBP",quality=78)'].join('\n'), out.men.shot, out.kids.shot, sheet]);
  console.log(JSON.stringify(out, null, 1)); console.log('wrote ' + path.relative(ROOT, sheet));
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
