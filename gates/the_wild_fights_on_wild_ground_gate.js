#!/usr/bin/env node
/* THE WILD FIGHTS ON WILD GROUND (WILD ONE 12/13/26, VAMILY rule 637(a); Paolo 12/13: 'I'm battling and the map tile underneath us is like
   a bunch of like suburb houses, bro... I thought you had maps that were for the outside of Bohemia'; ask row 1122;
   records/BOHEMIA_WILD_ONE_THE_WILD_FIGHTS_ON_WILD_GROUND_12_13_26.md).

   MEASURED BEFORE (the demo at phone size, six men of level 7 on day 45): 13 fights of 13 past the valley's edge (the roads by Boulder
   City, the Hoover Dam and the Railroad Pass, Red Rock's lion, the Mt Charleston lodge's bear, Gypsum Cave's sloth, a hog band on the
   open desert) were dealt the city's blocks: the map's door read the cell off the valley's grid, which has no cell out there.

   W1 THE DATA (records/target/bb/wild_ground.json): every code of the region's land (0 open, 1 road, 2 rough, 3 water, 4 peak) names a
      district; every place it names is a real place of the region (engine/BOHEMIA_REGION_LAND.json places); every district it can name
      is on its wild list and in WORLD's one list of districts (records/target/BOHEMIA_BOARD_KINDS.json).
   W2 THE ENGINE (engine/bohemia_wild_ground.js): a valley cell is the valley's (null); a road out over the rim fights on the ground it
      was cut through; past the edge every code names its district, a place's own ground within near_place blocks, the open land past it.
   W3 THE DEAL (the live fight, slices/BOHEMIA_FIGHT.html's own setup, headless): every district the engine can name, on 16 cells each,
      handed as the map's door hands it (the district, the ground FightKinds stamps, no inside, the swaps): NO BLOCK OF THE CITY OR ITS
      SUBURBS (wild_ground.json city_kinds; a works block only on a landfill's own ground), and none of the city's concrete flood channel
      (in_the_wild_instead: the culvert, the lined channel, its bank; seen on the page in Red Rock's canyon).
   W3p PLANTED: the same cells handed with no district (the before) deal city blocks: the leg bites.
   W4 THE DOOR: the map loads the engine, names the wild ground first in its one door (before the band's roll reads the district) and in
      doorStampsTheCell, the ground stamp reads it and never a valley lane or track off a region cell; the shell hands the fight no inside
      (the wild has no drains, garages or casinos under it).
   W5 THE PAGE (--page): the demo on a phone, a road fight handed through the map's own door at four region cells and at Red Rock and the
      lodge (the place's own fight): every board wild, every one cut from the ground the door named.
   Run: node gates/the_wild_fights_on_wild_ground_gate.js [--page]   (about 40 s; the page leg about 4 min more) */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const J = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const T = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const PAGE = process.argv.indexOf('--page') > 0;
let pass = 0, fail = 0;
function ok(name, cond, said) { if (cond) pass++; else fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name + ' -- ' + said); return !!cond; }

(async () => {
  const WG = J('records/target/bb/wild_ground.json'), LAND = J('engine/BOHEMIA_REGION_LAND.json'), BK = J('records/target/BOHEMIA_BOARD_KINDS.json');
  const E = require('../engine/bohemia_wild_ground.js');
  const own = o => Object.keys(o || {}).filter(k => k.charAt(0) !== '_');
  const wild = WG.wild_districts.list, known = new Set(BK.districts.map(r => r.district)), landNames = new Set((LAND.places || []).map(p => String(p.name).toUpperCase()));
  /* W1 */
  const codes = ['0', '1', '2', '3', '4'].filter(c => !WG.by_pass[c]);
  const named = own(WG.by_pass).map(k => WG.by_pass[k]).concat(own(WG.places).map(k => WG.places[k]));
  const notWild = named.filter(d => wild.indexOf(d) < 0 || !known.has(d)), unreal = own(WG.places).filter(n => !landNames.has(n));
  ok('W1 the data', !codes.length && !notWild.length && !unreal.length && E.ready() && E.cityKinds().length >= 10,
    'codes without a district: ' + (codes.join(',') || 'none') + '; named districts ' + Array.from(new Set(named)).join(',') + ' (not wild or unknown: ' + (notWild.join(',') || 'none') + '); places not in the region: ' + (unreal.join(',') || 'none'));
  /* W2 */
  const N = 96, passGrid = (x, y) => (x + y * 7) % 5, places = [{ name: 'RED ROCK', x: 130, y: 48 }, { name: 'HOOVER DAM', x: -53, y: 81 }];
  const W = { n: N, tile: (x, y) => (x === 0 && y === 5) ? { district: 'arterial', passWas: 'mountain' } : { district: 'suburb' }, pass: passGrid, places };
  const valley = E.at(40, 40, W), rim = E.at(0, 5, W), red = E.at(132, 50, W), redFar = E.at(140, 48, W), dam = E.at(-50, 80, W);
  const byCode = [0, 1, 2, 3, 4].map(c => { for (let x = 200; x < 260; x++) if (passGrid(x, -30) === c) return E.at(x, -30, W); return null; });
  const codeOk = byCode.every((r, c) => r && r.district === WG.by_pass[String(c)] && r.from === 'region');
  ok('W2 the engine', valley === null && rim && rim.district === 'mountain' && rim.from === 'rim' && red && red.district === 'springs' && red.place === 'RED ROCK' && redFar && redFar.from === 'region' && dam && dam.district === 'dam' && codeOk,
    'a valley cell ' + JSON.stringify(valley) + '; the rim road ' + JSON.stringify(rim && rim.district) + '; by Red Rock ' + JSON.stringify(red && red.district) + ', 10 out ' + JSON.stringify(redFar && redFar.from) + '; by the dam ' + JSON.stringify(dam && dam.district) + '; the codes ' + byCode.map(r => r && r.district).join('/'));
  /* W3 */
  const G = require('../tools/bohemia_tuning_the_whole_grid.js'), FK = require('../engine/bohemia_fight_kinds.js');
  const ctx = await G.engine(true), F = ctx.FIGHT;
  const city = new Set(E.cityKinds());
  const INSTEAD = {}; own(WG.in_the_wild_instead).forEach(k => { INSTEAD[k] = WG.in_the_wild_instead[k]; }); const poured = [];
  const groundOf = (d, cell, street) => { const a = FK.answer(d) || {}, pc = FK.piece(d) || {}, dl = pc.deal || {};
    return { cell, district: d, zone: a.zone || null, cls: a.class || null, building: a.building || null, ground: dl.ground || null, kind: dl.kind || null, families: (dl.families || []).slice(), street: street || null, zone_place: dl.zone_place && dl.zone_place !== 'beside' ? dl.zone_place : null }; };
  const deal = (d, k, plain) => { const cell = [150 + k * 11, -60 - k * 7]; ctx.setSeed(9100 + k);
    const o = plain ? { cell, auto: true, party: { count: 3, faction: 'brigands', days: 20 } }
      : { district: d, cell, ground: groundOf(d, cell, k % 3 === 0 ? { way: k % 2 ? 'ew' : 'ns', ends: 3, mouths: 0, road: 'region' } : null), inside: false, wildGround: { district: d, from: 'region', instead: INSTEAD }, auto: true, party: { count: 3, faction: 'brigands', days: 20 } };
    F.setup(o); const B = F.S.boardDef || {}; const names = [].concat.apply([], B.blocks || []).map(n => String(n).split('|')[0]); poured.push.apply(poured, plain ? [] : names.filter(n => INSTEAD[n]).map(n => d + ':' + n)); return names.map(n => n.split('.')[0]); };
  const dists = Array.from(new Set(named)), bad = [], seen = {};
  dists.forEach(d => { for (let k = 0; k < 16; k++) { const kinds = deal(d, k, false); kinds.forEach(x => { seen[x] = (seen[x] || 0) + 1; });
    const c = kinds.filter(x => city.has(x) && !(x === 'works' && d === 'landfill')); if (c.length) bad.push(d + '#' + k + ':' + Array.from(new Set(c)).join('/')); } });
  ok('W3 the deal', !bad.length && !poured.length && Object.keys(INSTEAD).length >= 3, dists.length + ' districts x 16 cells dealt by the live fight; city blocks: ' + (bad.slice(0, 6).join(' | ') || 'none') + '; the city\'s concrete channel out there: ' + (Array.from(new Set(poured)).slice(0, 6).join(' ') || 'none') + '; kinds seen ' + JSON.stringify(seen));
  /* W3p */
  let before = 0; for (let k = 0; k < 16; k++) if (deal(null, k, true).some(x => city.has(x))) before++;
  ok('W3p planted: no district (the before)', before >= 12, before + ' of 16 cells handed with no district deal the city blocks (the leg bites)');
  /* W4 */
  const MAP = T('slices/BOHEMIA_CITY_WORLD.html'), SHELL = T('slices/BOHEMIA_ALPHA_0_9.html'), DEMO = T('slices/BOHEMIA_DEMO.html');
  const hand = MAP.indexOf('function cityHandOver(msg, skin){'), firstStamp = MAP.indexOf('wildGroundStamp(msg)', hand), roll = MAP.indexOf('BohemiaJobDanger.rollInto(msg)', hand);
  const door = /function doorStampsTheCell\(msg\)\{\n  if\(!msg\) return msg;\n  try\{ wildGroundStamp\(msg\); \}catch\(_e\)\{\}/.test(MAP);
  const loads = MAP.indexOf('<script src="../engine/bohemia_wild_ground.js"></script>') > 0 && MAP.indexOf('<script src="../engine/bohemia_wild_ground.js"></script>') < MAP.indexOf('function cityHandOver');
  const reads = /_gd=\(msg\.wildGround&&msg\.wildGround\.district\)\|\|/.test(MAP) && /var _LV=_gin&&!msg\.wildGround\?vbLanesValley\(\):null/.test(MAP) && /if\(!msg\.wildGround\) _TRk=vbTracksValley\(\)/.test(MAP);
  const shell = [SHELL, DEMO].every(s => /if\(d && d\.wildGround && d\.wildGround\.district && !o\.template && !o\.boss\)\{ o\.inside = false;/.test(s));
  ok('W4 the door', loads && hand > 0 && firstStamp > hand && firstStamp < roll && door && reads && shell,
    'the engine loads before the door (' + loads + '); the door names the ground before the roll (' + (firstStamp > hand && firstStamp < roll) + '); doorStampsTheCell names it first (' + door + '); the ground stamp reads it, no valley lane or track off a region cell (' + reads + '); the alpha and the demo hand no inside (' + shell + ')');
  /* W5 */
  if (PAGE) await pageLeg(city);
  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e.stack || e); process.exit(1); });

async function pageLeg(city) {
  const { chromium } = (function () { try { return require('/opt/node22/lib/node_modules/playwright'); } catch (e) { return require('playwright'); } })();
  const BASE = 'https://paolosarn.github.io/bohemia/', PUB = ['slices/', 'engine/', 'records/target/'];
  const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.m4a': 'audio/mp4', '.webm': 'audio/webm', '.opus': 'audio/ogg', '.glb': 'model/gltf-binary', '.bin': 'application/octet-stream', '.txt': 'text/plain', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.gif': 'image/gif' };
  const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true, serviceWorkers: 'block' });
  await ctx.route('**/*', async (route) => { const u = route.request().url(); if (!u.startsWith(BASE)) return route.abort();
    const rel = decodeURIComponent(u.slice(BASE.length).split('?')[0].split('#')[0]), f = path.join(ROOT, rel);
    if (!PUB.some(p => rel.startsWith(p)) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return route.fulfill({ status: 404, body: '' });
    return route.fulfill({ status: 200, body: fs.readFileSync(f), headers: { 'Content-Type': MIME[path.extname(f).toLowerCase()] || 'application/octet-stream' } }); });
  await ctx.addInitScript({ content: 'window.__PLACE_VISITS_ON = true;' });
  const page = await ctx.newPage(), errs = []; page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  const wait = ms => page.waitForTimeout(ms);
  const until = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { if (await fn()) return true; } catch (e) {} await wait(250); } return false; };
  const fr = re => page.frames().find(f => re.test(f.url())) || null, map = () => fr(/BOHEMIA_CITY_WORLD/), fight = () => fr(/BOHEMIA_FIGHT\.html/);
  const tapText = async (re) => { for (const f of page.frames()) { try { const b = await f.evaluate((re) => { const e = [...document.querySelectorAll('div,button,span,#fronttap')].filter(x => new RegExp(re, 'i').test((x.textContent || '').trim())).filter(x => { const r = x.getBoundingClientRect(); return r.width > 2 && r.height > 2 && getComputedStyle(x).visibility !== 'hidden'; }).pop(); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, re);
      if (b) { const h = f === page.mainFrame() ? null : await f.frameElement(), o = h ? await h.boundingBox() : { x: 0, y: 0 }; await page.touchscreen.tap(o.x + b.x, o.y + b.y); return true; } } catch (e) {} } return false; };
  await page.goto(BASE + 'slices/BOHEMIA_DEMO.html', { waitUntil: 'load', timeout: 300000 });
  await until(() => tapText('^NEW GAME$'), 90000); await wait(2000); await until(() => tapText('BEGIN'), 90000); await wait(3500); await until(() => tapText('^GO$'), 30000);
  await until(async () => { const c = map(); return c && await c.evaluate(() => typeof LOOP !== 'undefined' && MODE === 'city' && !!(window.BOH_REGION && BOH_REGION.ready) && !!window.BohemiaPlaceVisits && !!(window.BohemiaJobDanger && BohemiaJobDanger.ready && BohemiaJobDanger.ready())); }, 150000);
  await wait(3000);
  const rows = [], bad = [];
  const spots = await map().evaluate(() => { const out = []; ['BOULDER CITY', 'HOOVER DAM', 'JEAN', 'PAHRUMP'].forEach(n => { const p = BOH_REGION.places.filter(q => q.name === n)[0]; if (!p) return;
    for (let r = 2; r <= 6; r++) for (let a = 0; a < 16; a++) { const x = Math.round(p.x + Math.cos(a * Math.PI / 8) * r), y = Math.round(p.y + Math.sin(a * Math.PI / 8) * r); if (!BOH_REGION.inCity(x, y) && [0, 1, 2].indexOf(BOH_REGION.passAt(x, y)) >= 0) { out.push({ n, at: [x, y] }); return; } } }); return out; });
  const jobs = spots.map(s => ({ how: 'road', why: 'road by ' + s.n, at: s.at })).concat([{ how: 'place', why: 'RED ROCK' }, { how: 'place', why: 'MT CHARLESTON LODGE' }]);
  for (const j of jobs) {
    const h = await map().evaluate((j) => { try { CITY_CONTACT_POSTED = false; } catch (e) {}
      if (j.how === 'place') { const p = BOH_REGION.places.filter(q => q.name === j.why)[0]; city.x = p.x; city.y = p.y; const t = { name: p.name, x: p.x, y: p.y }, pl = BohemiaPlaceVisits.placeOf(t), o = (BohemiaPlaceVisits.options(pl.id, t) || []).filter(q => q.fight)[0];
        return o && BohemiaPlaceVisits.choose(pl.id, o.id, t) ? 'handed' : 'refused'; }
      city.x = j.at[0]; city.y = j.at[1]; const party = partyMath('roaming', { x: city.x, y: city.y, comes: true, key: 'gate:' + j.at }); const roster = []; for (let k = 0; k < party.count; k++) roster.push({ arch: 'human' });
      return cityHandOver({ type: 'BOHEMIA_CITY_ENCOUNTER', label: 'on the road', draft: true, roster, party, street: true, why: 'road:wildgate', at: { gx: city.x, gy: city.y }, __met: true }) !== false ? 'handed' : 'refused'; }, j);
    await wait(1200); await map().evaluate(() => { const b = document.querySelector('[data-meet="go"]'); if (b) b.click(); });
    const up = h === 'handed' && await until(async () => { const f = fight(); return f && await f.evaluate(() => typeof FIGHT !== 'undefined' && FIGHT.S && FIGHT.S.units.length > 0 && !!FIGHT.S.board); }, 60000);
    if (!up) { bad.push(j.why + ': no fight (' + h + ')'); continue; }
    const o = await fight().evaluate(() => ({ names: [].concat.apply([], FIGHT.S.boardDef.blocks || []).map(n => String(n).split('|')[0]), kinds: [].concat.apply([], FIGHT.S.boardDef.blocks || []).map(n => String(n).split('|')[0].split('.')[0]), district: (window.FIGHT_OPTS || {}).district || null, inside: (window.FIGHT_OPTS || {}).inside, wg: (window.FIGHT_OPTS || {}).wildGround || null }));
    const c = o.kinds.filter(x => city.has(x) && !(x === 'works' && o.district === 'landfill')).concat(o.names.filter(n => /^wash\.[234]$/.test(n)));
    rows.push(j.why + ' -> ' + o.district + ' ' + Array.from(new Set(o.kinds)).join('+')); if (c.length || !o.wg || o.inside !== false) bad.push(j.why + ': ' + (c.join('/') || 'no wild ground handed'));
    await fight().evaluate(() => { try { FIGHT.withdraw(); } catch (e) {} });
    await until(async () => page.evaluate(() => !window.CITYFIGHT), 30000); await wait(2000);
  }
  ok('W5 the page', rows.length >= 5 && !bad.length && !errs.length, rows.join(' | ') + '; wrong: ' + (bad.join(' | ') || 'none') + '; page errors ' + errs.length);
  await browser.close();
}
