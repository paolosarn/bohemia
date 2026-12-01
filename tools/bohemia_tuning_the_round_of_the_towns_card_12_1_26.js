#!/usr/bin/env node
/* TUNING 3, 12/1/26 -- THE TWO VOTE CARDS FOR RULES 504(b) AND 506(c) (research only: draws two pictures, changes no game file).
   Reads records/target/tuning_round_of_the_towns_12_1/probe.json (tools/bohemia_tuning_the_round_of_the_towns_12_1_26.js, the live
   demo's own path finder and clock) and numbers.json (written here: every number the cards print, with Battle Brothers' beside ours).
   Writes records/target/tuning_round_of_the_towns_12_1/{numbers.json, road.webp, castles.webp}, each one phone screen (390 x 844 at 2). */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const DIR = path.join(ROOT, 'records/target/tuning_round_of_the_towns_12_1');
const P = JSON.parse(fs.readFileSync(path.join(DIR, 'probe.json'), 'utf8'));
const BB = JSON.parse(fs.readFileSync(path.join(DIR, 'bb_inputs.json'), 'utf8'));
const GT = JSON.parse(fs.readFileSync(path.join(ROOT, 'slices/settlement_ground_towns/settlement_ground.json'), 'utf8')).towns;
const TRAVEL = JSON.parse(fs.readFileSync(path.join(ROOT, 'engine/bohemia_travel_speeds.json'), 'utf8'));

/* ---- the math ---- */
const rt = P.routes, V = rt.valley, G = rt.region;
const bases = G.map((g, k) => k).filter(k => G[k].role === 'base');
const nodes = V.map((v, i) => ['V', i]).concat(bases.map(k => ['G', k]));
const key = nd => nd[0] + nd[1], idx = new Map(nodes.map((nd, i) => [key(nd), i])), N = nodes.length;
const D = [...Array(N)].map(() => Array(N).fill(0)), BL = [...Array(N)].map(() => Array(N).fill(0));
const put = (a, b, c) => { const i = idx.get(key(a)), j = idx.get(key(b)); D[i][j] = D[j][i] = c.mins; BL[i][j] = BL[j][i] = c.blocks; };
rt.vv.forEach(([i, j, c]) => put(['V', i], ['V', j], c));
rt.vr.forEach(([i, k, c]) => put(['V', i], ['G', k], c));
rt.rr.forEach(([a, b, c]) => put(['G', a], ['G', b], c));
const nameOf = i => nodes[i][0] === 'V' ? V[nodes[i][1]].name : G[nodes[i][1]].name;
const med = a => { const s = a.slice().sort((x, y) => x - y); return s.length % 2 ? s[s.length >> 1] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2; };
/* the shortest closed round through a set (exact, Held-Karp; the sets here are 13 and 7) */
function round(sub) {
  const s0 = sub[0], rest = sub.slice(1), m = rest.length, dp = new Map();
  rest.forEach((j, a) => dp.set((1 << a) + ':' + a, { c: D[s0][j], t: [s0, j] }));
  for (let mask = 1; mask < (1 << m); mask++) for (let a = 0; a < m; a++) {
    if (!(mask & (1 << a)) || mask === (1 << a)) continue;
    const pm = mask & ~(1 << a); let best = null;
    for (let b = 0; b < m; b++) { if (!(pm & (1 << b))) continue; const v = dp.get(pm + ':' + b); if (!v) continue; const c = v.c + D[rest[b]][rest[a]]; if (!best || c < best.c) best = { c, t: v.t.concat([rest[a]]) }; }
    if (best) dp.set(mask + ':' + a, best);
  }
  let best = null; const full = (1 << m) - 1;
  for (let a = 0; a < m; a++) { const v = dp.get(full + ':' + a); const c = v.c + D[rest[a]][s0]; if (!best || c < best.c) best = { c, t: v.t }; }
  const blocks = best.t.reduce((s, x, i) => s + BL[x][best.t[(i + 1) % best.t.length]], 0);
  const legs = best.t.map((x, i) => D[x][best.t[(i + 1) % best.t.length]]);
  return { mins: best.c, days: best.c / 1440, blocks, order: best.t.map(nameOf), legsH: legs.map(x => +(x / 60).toFixed(1)) };
}
const valley = V.map((v, i) => idx.get('V' + i));
const nn = valley.map(i => Math.min(...valley.filter(j => j !== i).map(j => D[i][j])));
const pairs = []; valley.forEach((i, a) => valley.slice(a + 1).forEach(j => pairs.push(D[i][j])));
const blocksPerSec2x = 2 * TRAVEL.pick;                     /* one block a beat at 1x, 120 BPM: 2 a second; the default pick doubles it */
const realSec = blocks => blocks / blocksPerSec2x;
const VR = round(valley);
const hub = idx.get('V' + V.findIndex(v => v.name === 'Mob'));
const ringNames = ['BOULDER CITY', 'SEARCHLIGHT', 'PRIMM', 'PAHRUMP', 'INDIAN SPRINGS', 'MOAPA'];
const RING = round([hub].concat(bases.filter(k => ringNames.includes(G[k].name)).map(k => idx.get('G' + k))));
const deserts = bases.map(k => idx.get('G' + k));
const nnDesert = deserts.map(i => Math.min(...nodes.map((_, j) => j).filter(j => j !== i).map(j => D[i][j])));
/* the three strongest houses (act one's power, BOHEMIA_faction_graph.json): Remnants 14, Mob 13, Cartel 12; each other place to its nearest */
const BIG = ['Remnants', 'Mob', 'Cartel'], vi = n => idx.get('V' + V.findIndex(v => v.name === n));
const lands = {}; BIG.forEach(b => lands[b] = []);
V.forEach(v => { if (BIG.includes(v.name)) return; const i = vi(v.name); const b = BIG.slice().sort((x, y) => D[i][vi(x)] - D[i][vi(y)])[0]; lands[b].push({ name: v.name, h: +(D[i][vi(b)] / 60).toFixed(1) }); });
const bigGaps = {}; BIG.forEach((a, x) => BIG.slice(x + 1).forEach(b => bigGaps[a + '-' + b] = +(D[vi(a)][vi(b)] / 60).toFixed(1)));
const forts = V.filter(v => GT[v.name] && GT[v.name].tier === 'fortress').map(v => v.name);
const fortGaps = []; forts.forEach((a, x) => forts.slice(x + 1).forEach(b => fortGaps.push({ a, b, h: +(D[vi(a)][vi(b)] / 60).toFixed(1) })));

/* B, the slower clock: the factor that puts the valley's typical trip at Battle Brothers' town-to-town (his 'a couple of days' read
   against our 'like six hours') */
const typicalH = med(pairs) / 60;
const bK = BB.slowerClockFactor;
const NUM = {
  at: new Date().toISOString(), from: 'tools/bohemia_tuning_the_round_of_the_towns_card_12_1_26.js on probe.json ' + P.at,
  ours: {
    valleyTowns: V.length, desertTowns: bases.length,
    nextTownH: { median: +(med(nn) / 60).toFixed(1), min: +(Math.min(...nn) / 60).toFixed(1), max: +(Math.max(...nn) / 60).toFixed(1) },
    typicalTripH: +typicalH.toFixed(1), farthestH: +(Math.max(...pairs) / 60).toFixed(1),
    valleyRound: Object.assign(VR, { hours: +(VR.mins / 60).toFixed(1), realSec2x: Math.round(realSec(VR.blocks)), realSec4x: Math.round(realSec(VR.blocks) / 2) }),
    desertRing: Object.assign(RING, { realSec2x: Math.round(realSec(RING.blocks)), realSec4x: Math.round(realSec(RING.blocks) / 2) }),
    desertNextTownH: { median: +(med(nnDesert) / 60).toFixed(1) },
    dayRealSec2x: { road: Math.round(1440 / 5.376 / blocksPerSec2x), open: Math.round(1440 / 10.752 / blocksPerSec2x) },
    clockStandingStill: P.stillClock && P.stillClock.before && P.stillClock.after ? (P.stillClock.after.min - P.stillClock.before.min) : null,
    foodPerManPerDay: 2,
    forts, fortGaps, bigHouses: BIG, bigGaps, lands,
  },
  bb: BB,
};
NUM.options = {
  A: { what: 'a bigger map: the round goes out to the desert towns', roundDays: +RING.days.toFixed(1), realMin2x: +(realSec(RING.blocks) / 60).toFixed(1),
       nextTownH: +med(RING.legsH).toFixed(1), refillsPerRound: +(RING.days / BB.recruitDays).toFixed(1) },
  B: { what: 'a slower clock, the same map (x' + bK + ' the hours a block)', roundDays: +(VR.days * bK).toFixed(1), realMin2x: +(realSec(VR.blocks) / 60).toFixed(1),
       nextTownH: +(med(nn) / 60 * bK).toFixed(1), refillsPerRound: +(VR.days * bK / BB.recruitDays).toFixed(1), dayRealSec2x: Math.round(1440 / 5.376 / blocksPerSec2x / bK) },
  C: { what: 'the same map, the towns refill on our road', roundDays: +VR.days.toFixed(1), realMin2x: +(realSec(VR.blocks) / 60).toFixed(1),
       nextTownH: +(med(nn) / 60).toFixed(1), refillHours: +(VR.mins / 60 / BB.refillsPerRound).toFixed(1), refillsPerRound: BB.refillsPerRound },
  now: { roundDays: +VR.days.toFixed(1), refillsPerRound: +(VR.days / BB.recruitDays).toFixed(1) },
};
fs.writeFileSync(path.join(DIR, 'numbers.json'), JSON.stringify(NUM, null, 1));

/* ---- the two pictures ---- */
const css = `
:root{--surface:#191919;--panel:#222120;--ink:#efefef;--ink2:#9c9c9c;--ours:#338ced;--bb:#e76624;--rule:#3a3836}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--surface);color:var(--ink);font:13px/1.32 -apple-system,'Helvetica Neue',Arial,sans-serif;width:390px;height:844px;overflow:hidden;padding:14px 16px}
h1{font-size:19px;line-height:1.15;letter-spacing:.2px;margin-bottom:6px}
.sub{color:var(--ink2);font-size:12.5px;margin-bottom:10px}
.two{display:flex;gap:8px;margin-bottom:10px}
.tile{flex:1;background:var(--panel);border-radius:8px;padding:8px 10px}
.tile .k{font-size:11px;color:var(--ink2);letter-spacing:.4px}
.tile .v{font-size:24px;font-weight:700;line-height:1.1}
.tile .n{font-size:11.5px;color:var(--ink2)}
.sw{display:inline-block;width:9px;height:9px;border-radius:2px;margin-right:5px;vertical-align:0}
.h2{font-size:12px;letter-spacing:.5px;color:var(--ink2);margin:6px 0 4px}
.opt{background:var(--panel);border-radius:8px;padding:8px 10px;margin-bottom:6px}
.opt b{font-size:13.5px}
.opt .n{color:var(--ink2);font-size:12px}
svg text{font-family:-apple-system,'Helvetica Neue',Arial,sans-serif}
.legend{font-size:11.5px;color:var(--ink2);margin:2px 0 4px}
`;
function roadPage() {
  const rows = [
    { lab: 'BATTLE BROTHERS', d: BB.roundDays, ticks: BB.recruitDays, real: BB.roundRealLabel, bb: true },
    { lab: 'OURS NOW', d: NUM.options.now.roundDays, ticks: BB.recruitDays, real: Math.round(NUM.ours.valleyRound.realSec2x) + ' s' },
    { lab: 'A  BIGGER MAP', d: NUM.options.A.roundDays, ticks: BB.recruitDays, real: NUM.options.A.realMin2x + ' min' },
    { lab: 'B  SLOWER CLOCK', d: NUM.options.B.roundDays, ticks: BB.recruitDays, real: Math.round(NUM.ours.valleyRound.realSec2x) + ' s' },
    { lab: 'C  TOWNS ON OUR CLOCK', d: NUM.options.C.roundDays, ticks: NUM.options.C.refillHours / 24, real: Math.round(NUM.ours.valleyRound.realSec2x) + ' s' },
  ];
  const W = 358, L = 0, X0 = 6, RH = 46, max = Math.max(12, Math.ceil(Math.max(...rows.map(r => r.d)) + 1)), sx = d => X0 + d / max * (W - 70);
  let s = `<svg width="${W}" height="${rows.length * RH + 22}" viewBox="0 0 ${W} ${rows.length * RH + 22}">`;
  for (let d = 0; d <= max; d += 2) s += `<line x1="${sx(d)}" y1="0" x2="${sx(d)}" y2="${rows.length * RH}" stroke="#2c2a28" stroke-width="1"/><text x="${sx(d)}" y="${rows.length * RH + 14}" fill="#9c9c9c" font-size="10.5" text-anchor="middle">${d}${d === max - (max % 2) ? ' days' : ''}</text>`;
  rows.forEach((r, i) => {
    const y = i * RH + 14, w = Math.max(3, sx(r.d) - X0), col = r.bb ? 'var(--bb)' : 'var(--ours)';
    s += `<text x="${X0}" y="${y - 3}" fill="#efefef" font-size="11.5" font-weight="700">${r.lab}</text>`;
    s += `<rect x="${X0}" y="${y + 1}" width="${w}" height="14" rx="4" fill="${col}"/>`;
    for (let t = r.ticks; t < r.d - 1e-6; t += r.ticks) s += `<rect x="${sx(t) - 1}" y="${y - 1}" width="2" height="18" fill="#191919"/>`;
    const n = Math.max(0, Math.floor((r.d - 1e-6) / r.ticks));
    s += `<text x="${sx(r.d) + 5}" y="${y + 12}" fill="#efefef" font-size="11.5">${r.d} d</text>`;
    s += `<text x="${W}" y="${y + 12}" fill="#9c9c9c" font-size="10.5" text-anchor="end">${r.real}</text>`;
    s += `<text x="${X0}" y="${y + 28}" fill="#9c9c9c" font-size="10.5">${n === 0 ? 'no town gets new men before you are back' : 'new men ' + n + (n === 1 ? ' time' : ' times') + ' on the way round'}</text>`;
  });
  s += '</svg>';
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
<h1>THE ROAD BETWEEN TOWNS: HOURS HERE, DAYS IN BATTLE BROTHERS</h1>
<div class="sub">Measured on the demo's own map and clock. Nothing in the game was changed. You pick.</div>
<div class="two">
 <div class="tile"><div class="k"><span class="sw" style="background:var(--bb)"></span>BATTLE BROTHERS</div><div class="v">${BB.nextTownLabel}</div><div class="n">to the next town. New men every ${BB.recruitDays} days, new stock every ${BB.shopDays}.</div></div>
 <div class="tile"><div class="k"><span class="sw" style="background:var(--ours)"></span>OURS NOW</div><div class="v">${NUM.ours.nextTownH.median} h</div><div class="n">to the next town, ${NUM.ours.typicalTripH} h a usual trip. All ${V.length} towns in ${NUM.ours.valleyRound.days.toFixed(1)} days.</div></div>
</div>
<div class="h2">ONE ROUND OF THE TOWNS, IN GAME DAYS</div>
<div class="legend">Each gap in a bar is a town getting new men. Right side: real time at your speed (2x).</div>
${s}
<div class="h2" style="margin-top:4px">YOUR PICK</div>
<div class="opt"><b>A. A bigger map, more desert.</b> <span class="n">The round goes out to the real towns around Vegas (Boulder City, Searchlight, Primm, Pahrump, Indian Springs, Moapa), about ${NUM.options.A.nextTownH} h apart. Food and pay bite like Battle Brothers. Big build.</span></div>
<div class="opt"><b>B. A slower clock, same map.</b> <span class="n">Every road costs ${bK} times the hours. Still quick to play, but a whole day flies by in ${NUM.options.B.dayRealSec2x} seconds of walking.</span></div>
<div class="opt"><b>C. Same map, towns refill on our road.</b> <span class="n">New men about every ${NUM.options.C.refillHours} h, so a round still finds fresh faces. Towns still feel close.</span></div>
</body></html>`;
}
function castlePage() {
  /* the valley drawn from the live map's own coordinates: 96 x 96 blocks */
  const S = 172, sc = S / 96, col = { Remnants: '#338ced', Mob: '#e76624', Cartel: '#00a888' };
  const houseOf = {}; BIG.forEach(b => { houseOf[b] = b; lands[b].forEach(o => houseOf[o.name] = b); });
  const mapSvg = (colored) => {
    let s = `<svg width="${S}" height="${S}" viewBox="0 0 ${S} ${S}"><rect width="${S}" height="${S}" rx="6" fill="#222120"/>`;
    if (colored) V.forEach(v => { const b = houseOf[v.name]; if (BIG.includes(v.name)) return; const h = V.find(q => q.name === b); s += `<line x1="${v.x * sc}" y1="${v.y * sc}" x2="${h.x * sc}" y2="${h.y * sc}" stroke="${col[b]}" stroke-width="1.5" stroke-opacity=".7"/>`; });
    V.forEach(v => {
      const t = (GT[v.name] || {}).tier, big = BIG.includes(v.name), c = colored ? col[houseOf[v.name]] : (big ? '#efefef' : '#9c9c9c');
      const r = t === 'fortress' ? 6 : (t === 'town' ? 4.5 : 3.5);
      if (t === 'fortress') s += `<rect x="${v.x * sc - r}" y="${v.y * sc - r}" width="${2 * r}" height="${2 * r}" rx="1.5" fill="${c}" stroke="#191919" stroke-width="2"/>`;
      else s += `<circle cx="${v.x * sc}" cy="${v.y * sc}" r="${r}" fill="${c}" stroke="#191919" stroke-width="2"/>`;
      if (big) { const LBL = { Cartel: ['end', -8, -8], Remnants: ['start', 8, -8], Mob: ['middle', 0, 17] }[v.name] || ['middle', 0, -9];
        s += `<text x="${v.x * sc + LBL[1]}" y="${v.y * sc + LBL[2]}" fill="#efefef" font-size="10" font-weight="700" text-anchor="${LBL[0]}">${v.name.toUpperCase()}</text>`; }
    });
    return s + '</svg>';
  };
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
<h1>THE BIG HOUSES' CASTLES: HOW BATTLE BROTHERS PLACES THEM, AND OURS</h1>
<div class="sub">Research only. Nothing on the map moved. You pick.</div>
<div class="opt"><b><span class="sw" style="background:var(--bb)"></span>BATTLE BROTHERS</b> <span class="n">${BB.castleSummary}</span></div>
<div class="opt"><b><span class="sw" style="background:var(--ours)"></span>OURS NOW</b> <span class="n">${V.length} gangs, one place each. The three strongest (Remnants, Mob, Cartel) are fortresses, but they sit in the middle, and the Cartel and the Remnants, at war forever, are ${bigGaps['Remnants-Cartel'] || bigGaps['Cartel-Remnants'] || bigGaps['Remnants-Cartel']} h apart. Two pairs of fortresses are ${Math.min(...fortGaps.map(f => f.h))} h apart.</span></div>
<div class="two" style="align-items:flex-start">
 <div><div class="h2">OURS NOW (squares are fortresses)</div>${mapSvg(false)}</div>
 <div><div class="h2">A: THREE HOUSES, EACH ITS LAND</div>${mapSvg(true)}</div>
</div>
<div class="legend">Right: every small place joined to the nearest of the three: the Mob gets ${lands.Mob.length}, the Cartel ${lands.Cartel.length}, the Remnants ${lands.Remnants.length}. Battle Brothers is lopsided like this too (10/5/2 happens).</div>
<div class="h2">YOUR PICK</div>
<div class="opt"><b>A. Three big houses with land, Battle Brothers' way.</b> <span class="n">The Remnants, the Mob and the Cartel each hold a castle-city, and the small places nearest it fly their colours and get their patrols. Their big jobs wait on your name (already ruled).</span></div>
<div class="opt"><b>B. The castles go out into the desert.</b> <span class="n">The big houses' seats are the strongholds past the valley (Boulder City, the Dam, Pahrump), a day or more out, with the valley's towns between. Goes with A on the road card.</span></div>
<div class="opt"><b>C. Keep one gang, one place.</b> <span class="n">No lands. Only the clout gate marks the big places.</span></div>
</body></html>`;
}

(async () => {
  const { chromium } = require('playwright');
  const br = await chromium.launch(), pg = await br.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  for (const [name, html] of [['road', roadPage()], ['castles', castlePage()]]) {
    fs.writeFileSync(path.join(DIR, name + '.html'), html);
    await pg.setContent(html); await pg.waitForTimeout(150);
    const over = await pg.evaluate(() => ({ h: document.body.scrollHeight, w: document.body.scrollWidth }));
    const png = path.join(DIR, name + '.png'); await pg.screenshot({ path: png });
    require('child_process').execFileSync('python3', ['-c', 'import sys;from PIL import Image;Image.open(sys.argv[1]).save(sys.argv[2],"WEBP",quality=84)', png, path.join(DIR, name + '.webp')]);
    fs.unlinkSync(png);
    console.log(name, 'drawn', over.h > 844 || over.w > 390 ? 'OVERFLOWS ' + JSON.stringify(over) : 'fits 390 x 844');
  }
  await br.close();
  console.log(JSON.stringify(NUM.options));
})();
