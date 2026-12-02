#!/usr/bin/env node
/* ============================================================================
   THE NEW BUILDS, THE IPHONE'S WAY (PLUMBER 11, 12/1/26; the routine: 'the iPhone budget across the new builds (the town mix, the raft,
   the bigger fights from BESTIARY 6)'; VAMILY rule 484(a) as amended (Safari ends the tab for memory), rules 501, 502, 503, 480(c)).
   The three gates that count memory the iPhone's way (IN AND OUT, TWENTY FIGHTS, CAMP AND HIS PLACE) walk a start crew's fights, camp
   and his place; none of them walks what landed 11/30 to 12/1: a round of towns that each roll their own buildings (WORLD 19's town
   mix), the rain with the raft down the wash (WORLD 18), and a fight sized to a company of killers (BESTIARY 6: a job's band follows
   his company's strength). This walks them in one boot of the demo, upright, the CPU slowed 4x, the canvas on a GPU process, with
   THE IPHONE'S COUNT (tools/bohemia_iphone_count.js: REG armed in every page, SAMPLE every 400 ms, nothing collected, WHO at each
   phase's most) and judges each phase against the budget: the canvases at most 256 MB, every live picture at most 768 MB.
   THE PHASES: the map standing; six towns opened and left one after another (the nearest six); back on the map; the first rain at a
   raft landing and a ride to the farthest landing (BohemiaRainRaft.go, the raftman's own door), the town it lands at left; back on
   the map; his company swapped for twelve killers of level 10 in late kit (tools/bohemia_eyes_five_killers.js, BESTIARY 6's recipe),
   day 50, a three-skull job's band (partyMath('job'), the count his company draws) handed to the fight; the fight on AUTO at 4x to
   its end; the spoils and the way home; back on the map.
   USE: node tools/bohemia_the_new_builds_iphone_walk.js [--throttle 4] [--sideways] [--json out.json] [--arm 'js']
   It is the measuring half of gates/the_new_builds_the_iphones_way_gate.js.
   ============================================================================ */
'use strict';
const path = require('path');
const fs = require('fs');
const os = require('os');
const cp = require('child_process');
const ROOT = path.dirname(__dirname);
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const IC = require(path.join(ROOT, 'tools/bohemia_iphone_count.js'));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

/* twelve killers made the crew screen's own way (BESTIARY 6's gate does the same) */
function killers() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'p11walk-'));
  cp.execFileSync('node', [path.join(ROOT, 'tools/bohemia_eyes_five_killers.js'), '--men', '12', '--levels', '10', '--kit', 'late', '--n', '1', '--company-only', '1', '--company-out', path.join(tmp, 'co')], { stdio: 'ignore', timeout: 180000 });
  return JSON.parse(fs.readFileSync(path.join(tmp, 'co_L10_late.json'), 'utf8'));
}

async function walk(opts) {
  opts = opts || {};
  const co = killers();
  const d = await D.open({ profile: opts.sideways ? 'phone_landscape' : 'phone_portrait', door: 180000, engage: true, pages: true, throttle: opts.throttle || 4, gpu: true, fog: false, arm: IC.REG + (opts.arm || '') });
  const p = d.page, fr = d.fr, out = { shape: opts.sideways ? 'sideways' : 'upright', throttle: opts.throttle || 4, steps: {}, errs: [] };
  p.on('pageerror', e => out.errs.push(String(e && e.message || e).slice(0, 160)));
  const waitFor = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await sleep(250); } return null; };
  const townOpen = () => fr.evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block')).catch(() => false);
  const leaveTown = async () => { await fr.evaluate(() => { try { loopClose(); } catch (e) {} }).catch(() => {}); await waitFor(async () => !(await townOpen()), 15000); };
  const fightFrame = async () => { const h = await p.$('#fightFrame'); const c = h && await h.contentFrame(); return c && await c.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false) ? c : null; };
  const S = IC.sampler(p, 400, { who: true });
  const phase = (n) => { S.phase = n; };
  try {
    await waitFor(() => fr.evaluate(() => !!document.getElementById('bmtb')), 20000);
    await sleep(1500);
    if (await townOpen()) await leaveTown();
    await fr.evaluate(() => { try { HUNT = null; } catch (_e) {} try { contactClear(); } catch (_e) {} });
    phase('the map, standing'); await sleep(4000);

    /* THE TOWN MIX: the six nearest towns, each opened by the map's own door and left */
    phase('the town mix: six towns opened and left');
    const towns = await fr.evaluate(() => { const bs = ctBases(); return Object.keys(bs).map(n => ({ name: n, x: bs[n].x | 0, y: bs[n].y | 0, d: Math.abs((bs[n].x | 0) - city.x) + Math.abs((bs[n].y | 0) - city.y) })).sort((a, b) => a.d - b.d).slice(0, 6); });
    out.steps.towns = [];
    for (const t of towns) {
      const okOpen = await fr.evaluate((t) => { try { loopOpenTown({ name: t.name, x: t.x, y: t.y, tier: mapTierOf(t.name) }); return true; } catch (e) { return String(e && e.message || e); } }, t);
      const up = await waitFor(townOpen, 15000);
      await sleep(3500);
      const mix = await fr.evaluate((n) => { try { const A = townMixAll(), e = A && A[n]; return e ? Object.keys(e.shops || {}).sort().join(' ') : null; } catch (e) { return null; } }, t.name);
      out.steps.towns.push({ name: t.name, opened: okOpen === true && !!up, mix });
      await leaveTown(); await sleep(1500);
    }
    phase('back on the map after the towns'); await sleep(3000);

    /* THE RAIN AND THE RAFT: the first rain by the weather's own clock, the camera at a landing, a ride to the farthest landing */
    phase('the rain and the raft');
    const rain = await fr.evaluate(() => { try { const W = BohemiaWeather, sd = BOH_ONE_SEED() >>> 0, nf = W.nextFlow(sd, 1, 0, 60);
      DAY.day = nf.day; DAY.min = Math.round((nf.t + 0.01) * 1440); daySync();
      const RR = BohemiaRainRaft, st = RR.stops().filter(s => s.kind === 'raft'); if (!st.length) return { none: 'no landing' };
      const a = st[0], far = st.slice(1).sort((p, q) => Math.hypot(q.at[0] - a.at[0], q.at[1] - a.at[1]) - Math.hypot(p.at[0] - a.at[0], p.at[1] - a.at[1]))[0];
      city.x = a.land[0]; city.y = a.land[1]; CITY_GLIDE.tx = null; setZoomAt(2.4); camHold(); render();
      return { day: nf.day, flow: RR.flow(), landings: st.length, from: a.id, to: far ? far.id : null, toName: far ? far.name : null }; } catch (e) { return { err: String(e && e.message || e) }; } });
    await sleep(3000);
    out.steps.rain = Object.assign(rain, await fr.evaluate(() => ({ layer: BohemiaRainRaft.rainLayer(), drew: Object.assign({}, BohemiaRainRaft.drew) })).catch(() => ({})));
    if (rain.to) {
      const went = await fr.evaluate(([a, b]) => { try { BohemiaRainRaft.data.raft.event_chance = 0; return !!BohemiaRainRaft.go(a, b); } catch (e) { return String(e && e.message || e); } }, [rain.from, rain.to]);
      const t0 = Date.now(); await sleep(800);
      await waitFor(async () => !(await fr.evaluate(() => !!BohemiaRainRaft.ride).catch(() => false)), 60000);
      out.steps.rain.ride = { went, ms: Date.now() - t0 };
      await sleep(2500);
      if (await townOpen()) { out.steps.rain.landedInTown = true; await sleep(2500); await leaveTown(); }
    }
    phase('back on the map after the raft'); await sleep(3000);

    /* THE BIG FIGHT: his company swapped for twelve killers, day 50, a three-skull job's band as his strength draws it */
    await p.evaluate((co) => { localStorage.setItem('bohemia.company.v1', JSON.stringify(co)); localStorage.removeItem('bohemia.company.line.v1'); localStorage.setItem('bohemia.hired.v1', '[]'); localStorage.setItem('bohemia.fight.met.v1', '40'); }, co);
    const band = await fr.evaluate(() => { T.day = 50; if (typeof DAY !== 'undefined' && DAY) DAY.day = 50; window.__COMPANY_STRENGTH = null;
      const pm = partyMath('job', { skulls: 3 }), roster = []; for (let i = 0; i < pm.count; i++) roster.push({ arch: 'human' });
      let s = null; try { s = BohemiaJobKinds.strength(); } catch (e) {}
      const msg = { type: 'BOHEMIA_CITY_ENCOUNTER', label: 'A crew the size of his name', faction: null, draft: true, roster, party: pm, street: true, why: 'party:iphone-walk', at: { gx: city.x + 2, gy: city.y + 1 } };
      return { theirs: pm.count, strength: s && s.strength, handed: !!cityHandOver(msg) }; });
    phase('a fight sized to twelve killers: the way in');
    const f = await waitFor(fightFrame, 120000);
    out.steps.fight = Object.assign({ came: !!f }, band);
    if (f) {
      out.steps.fight.men = await f.evaluate(() => ({ mine: FIGHT.S.units.filter(u => u.side !== 'them').length, theirs: FIGHT.S.units.filter(u => u.side === 'them').length })).catch(() => null);
      await sleep(2500);
      phase('the fight on AUTO at 4x');
      await f.evaluate(() => { try { handSpeed(4); } catch (e) {} const b = document.getElementById('bauto'); if (b && !/ON|STOP/i.test(b.textContent)) b.click(); }).catch(() => {});
      const t0 = Date.now();
      await waitFor(async () => { const c = await fightFrame(); if (!c) return true; return c.evaluate(() => !!FIGHT.S.over).catch(() => true); }, 150000);
      out.steps.fight.autoMs = Date.now() - t0;
      const still = await fightFrame();
      out.steps.fight.endedByItself = !!still ? await still.evaluate(() => !!FIGHT.S.over).catch(() => null) : null;
      if (still) await still.evaluate(() => { if (FIGHT.S.over) return; FIGHT.S.units.forEach(u => { if (u.side === 'them') u.dead = true; }); FIGHT.S.over = true; FIGHT.S.result = 'won'; try { showOver('won'); } catch (e) {} }).catch(() => {});
      phase('the spoils and the way home');
      await waitFor(() => p.evaluate(() => !!(window.SPOILS && SPOILS.frame) || !document.getElementById('fightFrame')), 60000); await sleep(1500);
      await p.evaluate(() => { try { if (window.SPOILS && SPOILS.frame && typeof spoilsLeave === 'function') spoilsLeave(); else if (typeof nfHome === 'function') nfHome(); } catch (e) {} });
      out.steps.fight.home = !!(await waitFor(() => p.evaluate(() => !document.getElementById('fightFrame') && !document.body.classList.contains('nf-on')), 90000));
    }
    phase('back on the map after the fight'); await sleep(4000);
  } finally {
    const peak = await S.stop();
    out.peak = peak; out.who = S.who;
    out.most = { cv: S.most('cv'), sum: S.most('sum') };
    out.budget = { cv: IC.BUDGET_CANVAS_MB, sum: IC.BUDGET_ALL_MB };
    try { await d.close(); } catch (e) {}
  }
  return out;
}

function report(o) {
  const L = ['THE NEW BUILDS, THE IPHONE\'S WAY: the demo ' + o.shape + ', CPU ' + o.throttle + 'x; the budget: canvases ' + o.budget.cv + ' MB, every live picture ' + o.budget.sum + ' MB'];
  Object.keys(o.peak || {}).forEach(ph => { const P = o.peak[ph]; L.push('  ' + (P.cv > o.budget.cv || P.sum > o.budget.sum ? 'OVER ' : '     ') + ph + ': canvases ' + Math.round(P.cv) + ', bitmaps ' + Math.round(P.bm) + ', pictures ' + Math.round(P.im) + ', all ' + Math.round(P.sum) + ' MB'); });
  L.push('  the most: canvases ' + Math.round(o.most.cv) + ' MB, all ' + Math.round(o.most.sum) + ' MB');
  L.push('  towns: ' + JSON.stringify(o.steps.towns || []));
  L.push('  rain: ' + JSON.stringify(o.steps.rain || null));
  L.push('  fight: ' + JSON.stringify(o.steps.fight || null));
  Object.keys(o.who || {}).forEach(ph => { const w = o.who[ph]; if (w && (w.cvMB > o.budget.cv * 0.8 || w.sum > o.budget.sum * 0.8)) L.push('  WHO at the most of "' + ph + '":\n' + IC.whoLines(w, 5)); });
  if (o.errs.length) L.push('  page errors: ' + o.errs.slice(0, 4).join(' | '));
  return L.join('\n');
}

module.exports = { walk, report };

if (require.main === module) {
  const a = process.argv.slice(2), arg = (k) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : null; };
  walk({ throttle: +(arg('--throttle') || 4), sideways: a.includes('--sideways'), arm: arg('--arm') || '' }).then(o => {
    const j = arg('--json'); if (j) fs.writeFileSync(j, JSON.stringify(o, null, 1)); console.log(report(o)); process.exit(0);
  }).catch(e => { console.error(e); process.exit(1); });
}
