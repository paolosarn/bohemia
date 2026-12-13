#!/usr/bin/env node
/* ============================================================================
   PRICES ONE: EVERY BATTLE BROTHERS PRICE, SIDE BY SIDE WITH OURS (VAMILY rule 628, 12/13/26).
   Paolo 12/12: 'compare the price of everything in Battle Brothers to their currency compared to ours... all the pricing and shit
   is fucked up. It doesn't make us feel like we're scrounging and scavenging and scrounging just to survive... when we start
   implementing some shit when it comes to prices across everything, then it will be similar to that shit.'

   RESEARCH ONLY. This writes ONE data file (records/target/bb/price_compare.json) and changes nothing the game reads.

   EVERY ROW HAS FOUR NUMBERS:
     bb      Battle Brothers' own crowns, with the wiki page it came from (the repo's copy, reference/library/grok/wiki/PAGES_ALL.tar.gz,
             through the extracts the lanes already pulled: records/target/bb/weapons.json, armor.json, backgrounds.json, ...)
     target  those crowns at TEN TO ONE (records/target/bb/price_table.json conversion: 10 crowns a battery, never under 1 for a thing
             you buy; a per-day cost keeps its decimals)
     live    what OUR game charges or pays today, derived from the SAME files and the SAME arithmetic the game runs (the shop's priceOf,
             engine/bohemia_stall_prices.js, engine/bohemia_wages.js, the hall's formula, the nightly bill, ...), never typed here
     gap     live - target, and gap_share = live / target - 1
   A row is OFF when |live - target| > share x target + 0.5 (the half battery is whole-battery rounding), share = REPORT_SHARE.

   The gate (gates/every_price_side_by_side_gate.js) requires this module, re-derives every LIVE number from the files as they are
   at that moment, compares them with the targets stored in the JSON, and REPORTS the ones off. It never fails (rule 628(c)).

   node tools/bohemia_prices_one_price_compare.js            write records/target/bb/price_compare.json
   node tools/bohemia_prices_one_price_compare.js --md       also print the full per-item tables as markdown (for the record)
   ============================================================================ */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const J = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const OUT = 'records/target/bb/price_compare.json';
const SCROUNGE = 'records/target/prices_one_12_13/scrounge_walk.json';
const REPORT_SHARE = 0.25;
const WORN = 0.55;   /* records/target/bb/armory.json worn value_pct 55, gun_street.json worn_share */
const WIKI = 'reference/library/grok/wiki/PAGES_ALL.tar.gz';

const r1 = (x) => Math.round(x * 10) / 10;
const r2 = (x) => Math.round(x * 100) / 100;
/* the game's own two conversions: the shop's priceOf (slices/BOHEMIA_SETTLEMENT_SCREEN.html: Math.max(1, Math.round(v / 10))), and the
   plain ten-to-one for a per-day number */
const priceOf = (v) => Math.max(1, Math.round((v || 0) / 10));
const tenToOne = (c) => (c == null ? null : c / 10);

function offOf(live, target, ratio) {
  if (live == null || target == null) return null;
  if (target === 0) return live !== 0;
  if (ratio) return Math.abs(live - target) > REPORT_SHARE * Math.abs(target);   /* a share or a multiplier: no rounding slack */
  return Math.abs(live - target) > REPORT_SHARE * Math.abs(target) + 0.5;
}
function row(group, o) {
  const gap = (o.live != null && o.target != null) ? r2(o.live - o.target) : null;
  const share = (o.live != null && o.target) ? r2(o.live / o.target - 1) : null;
  return Object.assign({ group }, o, { gap, gap_share: share, off: offOf(o.live, o.target, o.ratio) });
}

/* ---------------------------------------------------------------- the live files ---------------------------------------------------------------- */
function load() {
  const L = {};
  L.weapons = J('records/target/bb/weapons.json');
  L.armor = J('records/target/bb/armor.json');
  L.backgrounds = J('records/target/bb/backgrounds.json');
  L.price = J('records/target/bb/price_table.json');
  L.stall = J('records/target/bb/stall_prices.json');
  L.bill = J('records/target/bb/nightly_bill.json');
  L.retinue = J('records/target/bb/retinue.json');
  L.hounds = J('records/target/bb/hounds.json');
  L.origins = J('records/target/bb/origins.json');
  L.jobPay = J('records/target/bb/job_pay.json');
  L.renown = J('records/target/bb/renown.json');
  L.hall = J('records/target/BOHEMIA_HALL_PRICE.json');
  L.injuries = J('records/target/bb/injuries.json');
  L.training = J('records/target/bb/training_hall.json');
  L.raft = J('records/target/BOHEMIA_RAIN_RAFT.json');
  L.rare = J('records/target/bb/rare_recruits.json');
  L.shelf = J('records/target/BOHEMIA_BOARD_SHELF.json');
  L.SP = require(path.join(ROOT, 'engine/bohemia_stall_prices.js'));
  try { L.gunStreet = J('records/target/bb/gun_street.json'); } catch (e) { L.gunStreet = null; }
  /* the hall's kit (slices/BOHEMIA_SETTLEMENT_SCREEN.html var KIT), read where the game keeps it so a change there moves this */
  const scr = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_SETTLEMENT_SCREEN.html'), 'utf8');
  const km = /var KIT = (\{[\s\S]*?\});/.exec(scr);
  L.kit = km ? (new Function('return ' + km[1]))() : {};
  L.sellCut = (/var SELL_CUT = 1\/(\d+)/.exec(scr) || [0, 7])[1] | 0;
  const rp = /function roundPrice\(\)\{ return Math\.max\(1, S\.crewSize \|\| 3\); \}/.test(scr);
  L.roundPerMan = rp ? 1 : null;
  const sfood = /good:'food'[^}]*price:(\d+)/.exec(scr); L.stallFoodTyped = sfood ? +sfood[1] : null;
  return L;
}
const v = (row) => (row && typeof row === 'object' && 'value' in row) ? row.value : row;

/* ---------------------------------------------------------------- the groups ---------------------------------------------------------------- */
function bbRowsById(L) {
  const m = {};
  L.weapons.rows.forEach((r) => { if (!r.armory) m['w:' + r.id] = r; });
  ['body', 'head', 'shields'].forEach((k) => L.armor[k].forEach((r) => { if (!r.armory) m[k + ':' + r.id] = r; }));
  return m;
}
const bbCrowns = (r) => (r.wiki_value != null ? r.wiki_value : r.value);
const srcPage = (s) => { const m = /bb_all\/[^|]*?\.txt/g; const all = String(s || '').match(m) || []; return all.slice(-1)[0] || null; };
const shopsOf = (r) => (r.shop && typeof r.shop === 'object') ? Object.keys(r.shop) : [];

/* a gun of ARMORY 3's is priced in real working days (gun_street.json: dollars / $243 a day x 4 AA a day), not off its two fight twins */
function streetWhy(L, id) {
  const P = L.gunStreet && v(L.gunStreet.pieces); if (!P) return null;
  const base = String(id).replace(/^worn_/, ''), p = P[base];
  if (!p) return null;
  return 'priced in real working days, not off its fight twins: ' + (p.real || base) + ' about $' + p.usd + (id !== base ? ', beat-up x' + v(L.gunStreet.worn_share) : '') + ' (records/target/bb/gun_street.json)';
}
function gearGroups(L) {
  const out = [], BB = bbRowsById(L), SP = L.SP, st = L.stall;
  const townShop = (worth, shop) => SP.gearBuy(st, worth, { tier: 'town', attached: 0, shop });
  const twinOf = (r, kind) => {
    const m = /the mean of ([a-z0-9_]+) and ([a-z0-9_]+)/.exec(r.source || '');
    if (!m) return null;
    const a = BB[kind + ':' + m[1]], b = BB[kind + ':' + m[2]];
    if (!a || !b) return { ids: [m[1], m[2]], crowns: null };
    return { ids: [m[1], m[2]], names: [a.name, b.name], crowns: (bbCrowns(a) + bbCrowns(b)) / 2 };
  };
  /* WEAPONS */
  L.weapons.rows.forEach((r) => {
    if (!r.armory) {
      out.push(row('weapon', { id: r.id, name: r.name, cls: r['class'], dlc: r.dlc || null,
        bb: { crowns: r.value, source: srcPage(r.source) || WIKI },
        target: priceOf(r.value), live: priceOf(r.value), live_where: 'its worth on our shelf (priceOf)',
        town_gun_shop: shopsOf(r).length ? { bb_crowns: Math.round(r.value * 1.02 * 1.25), target: Math.round(r.value * 1.02 * 1.25 / 10), live: townShop(priceOf(r.value), 'smith') } : null,
        sold: shopsOf(r).length > 0 }));
    } else {
      const tw = twinOf(r, 'w'), named = !!(r.armory && (r.armory.named || r.armory.tier === 'named'));
      out.push(row('weapon_ours', { id: r.id, name: r.armory.name || r.name, cls: r['class'], ours: true, named,
        twin: tw ? { of: tw.ids, names: tw.names || null, crowns: tw.crowns } : null,
        bb: tw && tw.crowns != null ? { crowns: tw.crowns, source: 'the mean of its two Battle Brothers rows (ARMORY 11/2)' } : null,
        /* a beat-up piece: Battle Brothers sells a damaged item 'at reduced prices, proportional to remaining durability' (bb_all/1763);
           ours is a flat 0.55 of the clean piece (armory.json worn value_pct 55), so its twin is the clean pair's mean at that share */
        target: (tw && tw.crowns != null && !named) ? priceOf(tw.crowns * (/^worn_/.test(r.id) ? WORN : 1)) : null, live: priceOf(r.value),
        worn: /^worn_/.test(r.id) ? WORN : undefined,
        live_where: 'its worth on our shelf (priceOf)', why: r.value_by || streetWhy(L, r.id) || null, sold: shopsOf(r).length > 0 }));
    }
  });
  /* ARMOUR, HELMETS, SHIELDS */
  [['body', 'body'], ['head', 'helmet'], ['shields', 'shield']].forEach(([k, g]) => {
    L.armor[k].forEach((r) => {
      if (!r.armory) {
        out.push(row(g, { id: r.id, name: r.name, durability: r.durability, dlc: r.dlc || null,
          bb: { crowns: bbCrowns(r), source: srcPage(r.source) || WIKI },
          target: priceOf(bbCrowns(r)), live: priceOf(r.value), live_where: 'its worth on our shelf (priceOf)',
          why: r.value_by || null, sold: shopsOf(r).length > 0 }));
      } else {
        const tw = twinOf(r, k), named = /named/i.test(String(r.armory && (r.armory.tier || r.armory.kind) || '')) || /named/i.test(r.source || '');
        out.push(row(g + '_ours', { id: r.id, name: (r.armory && r.armory.name) || r.name, durability: r.durability, ours: true, named,
          twin: tw ? { of: tw.ids, names: tw.names || null, crowns: tw.crowns } : (named ? { of: 'a Battle Brothers named piece (its worth is rolled)' } : null),
          bb: tw && tw.crowns != null ? { crowns: tw.crowns, source: 'the mean of its two Battle Brothers rows (ARMORY 11/2)' } : null,
          target: (tw && tw.crowns != null && !named) ? priceOf(tw.crowns) : null, live: priceOf(r.value),
          live_where: 'its worth on our shelf (priceOf)', why: r.value_by || null, sold: shopsOf(r).length > 0 }));
      }
    });
  });
  return out;
}

/* Battle Brothers' provisions (bb_all/1608_Provisions.txt): base worth for 25 units, the best spoil time; a man eats 2 units a day */
const PROVISIONS = [['Ground Grains', 50, 7], ['Rice', 60, 8], ['Roots and Berries', 60, 8], ['Bread', 65, 8], ['Dried Fish', 70, 8], ['Mushrooms', 70, 9],
  ['Beer', 75, 10], ['Dried Fruits', 80, 10], ['Dates', 80, 10], ['Goat Cheese', 85, 11], ['Mead', 90, 11], ['Smoked Ham', 95, 12], ['Cured Venison', 95, 12],
  ['Dried Lamb', 105, 13], ['Wine', 110, 14], ['Masterfully Cured Rations', 150, 16], ['Strange Meat (loot)', 50, 4]];

function supplyGroups(L) {
  const out = [], SP = L.SP, st = L.stall, town = { tier: 'town', attached: 0 };
  const foodNight = v(L.bill.per_man_per_night);
  const stallFood = SP.buyShown(st, 'food', town);
  PROVISIONS.forEach(([n, c, d]) => {
    const perManDay = c * 2 / 25;
    out.push(row('food', { id: 'food_' + n.toLowerCase().replace(/[^a-z]+/g, '_'), name: n + ' (a man\'s day: 2 of 25 units)',
      bb: { crowns: r2(perManDay), stack: c, units: 25, spoil_days: d, source: 'bb_all/1608_Provisions.txt' },
      target: r2(tenToOne(perManDay)), live: foodNight, live_where: 'a man\'s night of food and water: the nightly bill and the stall (nightly_bill.json per_man_per_night; the stall at a town shows ' + stallFood + ')',
      note: 'our day holds about 5.2 of Battle Brothers\' days of fights on rule 264(g)\'s trips, 2.55 on the measured walk: per fight, ours costs ' + r2(foodNight / 5.2) + ' to ' + r2(foodNight / 2.55) + ' a man against ' + r2(tenToOne(perManDay)) }));
  });
  const meds = SP.buyShown(st, 'meds', town), tape = SP.buyShown(st, 'tape', town), rounds = SP.buyShown(st, 'rounds', town);
  out.push(row('supply', { id: 'meds_dose', name: 'Medical Supplies, one point (a wound\'s day)', bb: { crowns: 10, stack: 200, units: 20, source: 'bb_all/2018_Trade.txt (200 for 20); bb_all/1253_Medical Supplies.txt' },
    target: 1, live: meds, live_where: 'the stall at a town, a dose' }));
  out.push(row('supply', { id: 'tools_point', name: 'Tools and Supplies, one point (mends 15 durability)', bb: { crowns: 10, stack: 200, units: 20, source: 'bb_all/2018_Trade.txt (200 for 20); bb_all/2014_Tools and Supplies.txt' },
    target: 1, live: tape, live_where: 'the stall at a town, a roll of tape' }));
  out.push(row('supply', { id: 'ammo_round', name: 'Ammunition, one point (an arrow or bolt; a handgonne shot is 2, a throwing weapon 3)', bb: { crowns: 2, stack: 100, units: 50, source: 'bb_all/2018_Trade.txt (100 for 50); bb_all/0055_Ammunition.txt' },
    target: 0.2, live: r2(rounds / 6), live_where: 'the stall at a town: six rounds for ' + rounds }));
  /* trade goods: ours name their twin (stall_prices.json trade.goods[].bb) */
  const BBTRADE = { 'Peat Bricks': 100, 'Cloth Rolls': 140, 'Quality Wood': 180, 'Copper Ingots': 220, 'Amber Shards': 260, 'Furs': 300, 'Spices': 320, 'Salt': 340, 'Incense': 380, 'Dyes': 400, 'Silk': 460, 'Uncut Gems': 520 };
  st.trade.goods.forEach((g) => {
    const c = BBTRADE[g.bb];
    out.push(row('trade_good', { id: g.id, name: g.name + ' (twin: ' + g.bb + ')', bb: { crowns: c, source: 'bb_all/2018_Trade.txt' },
      target: priceOf(c), live: g.worth, live_where: 'its worth (stall_prices.json trade.goods; a stall buys at 1, and a town that does not make it pays 1.1 on a calm day)' }));
  });
  return out;
}

function dogGroup(L) {
  const out = [], SP = L.SP, st = L.stall, dog = L.hounds.dogs[0], P = v(L.hounds.shops).kennel.P;
  const live = SP.gearBuy(st, dog.price.aa * P, { tier: 'town', attached: 0, shop: null });
  out.push(row('dog', { id: 'wardog', name: 'Wardog (ours: ' + dog.name + ')', bb: { crowns: 200, at_kennel: Math.round(200 * 0.75 * 1.02), source: 'bb_all/1033_Hounds.txt (worth 200); the kennel sells at 0.75 (ARMORY 4\'s read of the scripts, hounds.json)' },
    target: Math.round(200 * 0.75 * 1.02 / 10), live, live_where: 'a town\'s kennel: worth ' + dog.price.aa + ' (priced like every gun, in working days) x 0.75 x 1.02',
    why: 'ECONOMY NINE 12/6 kept it at about twice Battle Brothers\' by realism (a trained guard dog is $1,500 to $5,000)' }));
  out.push(row('dog', { id: 'warhound', name: 'Warhound (no twin yet)', bb: { crowns: 250, source: 'bb_all/1033_Hounds.txt' }, target: 25, live: null, live_where: 'not in our game' }));
  out.push(row('dog', { id: 'wardog_armor', name: 'Wardog Armor (no twin yet: hounds.json armored_later)', bb: { crowns: 50, source: 'bb_all/2175_Wardog Armor.txt (50; bb_all/1033_Hounds.txt says 200: the two pages disagree)' }, target: 5, live: null, live_where: 'not in our game' }));
  out.push(row('dog', { id: 'heavy_wardog_armor', name: 'Heavy Wardog Armor (no twin yet)', bb: { crowns: 150, source: 'bb_all/0971_Heavy Wardog Armor.txt' }, target: 15, live: null, live_where: 'not in our game' }));
  return out;
}

const BB_FOLLOWERS = { cook: 2000, scout: 2500, lookout: 2500, paymaster: 3500, blacksmith: 3000, surgeon: 3500, agent: 4000, alchemist: 2500, bounty_hunter: 4000,
  brigand: 2500, cartographer: 2500, drill_sergeant: 3500, minstrel: 2000, negotiator: 3000, quartermaster: 3000, recruiter: 3000, scavenger: 3000, trader: 3500 };
function retinueGroup(L) {
  return v(L.retinue.followers).map((f) => row('retinue', { id: f.id, name: f.bb || f.id, bb: { crowns: BB_FOLLOWERS[f.id], source: 'bb_all/19xx_The ' + (f.bb || '').replace(/^The /, '') + ' (Follower).txt' },
    target: tenToOne(BB_FOLLOWERS[f.id]), live: f.price, live_where: 'retinue.json followers (bought once, never a wage)' }));
}

function hireGroup(L) {
  const out = [], W = L.weapons.rows, A = L.armor, easier = L.hall.easier, wh = L.price.wageAndHire;
  const worth = (id) => { const w = W.find((x) => x.id === id); if (w) return w.value || 0; for (const k of ['body', 'head', 'shields']) { const a = A[k].find((x) => x.id === id); if (a) return a.value || 0; } return 0; };
  Object.keys(L.kit).forEach((bg) => {
    const kit = L.kit[bg].reduce((s, id) => s + worth(id), 0);
    [['lo', wh.hiringBaseRange.min], ['hi', wh.hiringBaseRange.maxApprox]].forEach(([k, base]) => {
      const crowns = base + wh.equipmentCostMultiplier * kit;
      out.push(row('hire', { id: bg + '_' + k, name: 'Hire a ' + bg.replace(/_/g, ' ') + ', level 1, ' + (k === 'lo' ? 'cheapest roll' : 'dearest roll') + ' (kit: ' + L.kit[bg].join(', ') + ')',
        bb: { crowns: Math.round(crowns), formula: 'base ' + base + ' + 1.25 x kit ' + kit + ' + 500 x (level - 1)^1.5', source: 'bb_all/0827_Game Guide.txt (backgrounds.json hiring_and_wage_rules)' },
        target: tenToOne(crowns), live: Math.max(1, Math.floor(crowns * easier / 10)), live_where: 'the hall (BOHEMIA_HALL_PRICE.json easier ' + easier + ': four fifths of the formula, TUNING rule 117)' }));
    });
  });
  (L.rare.men || []).forEach((m, i) => {
    const lv = m.level || (m.levels && m.levels[0]) || 2, crowns = m.base_crowns + 500 * Math.pow(Math.max(0, lv - 1), 1.5);
    out.push(row('hire', { id: 'rare_' + (m.id || m.background || i), name: 'Rare man at the post: ' + (m.background || m.name || m.id || i) + ', level ' + lv + ' (before his kit)',
      bb: { crowns: Math.round(crowns), source: 'records/target/bb/rare_recruits.json base_crowns + the level cost (bb_all/0827_Game Guide.txt)' },
      target: tenToOne(crowns), live: Math.max(1, Math.floor(crowns * easier / 10)), live_where: 'the hall, the same formula x ' + easier }));
  });
  return out;
}

function wageGroup(L) {
  const out = [];
  L.backgrounds.rows.forEach((b) => {
    const w = b.daily_wage || 0;
    [1, 11].forEach((lv) => {
      const crowns = w * Math.pow(1.1, lv - 1);
      const live = w === 0 ? 0 : Math.max(1, Math.round(w / 10 * Math.pow(1.1, Math.min(11, lv) - 1)));
      out.push(row('wage', { id: b.id + '_l' + lv, name: b.name + ', level ' + lv + ', a day', bb: { crowns: r1(crowns), base: w, source: 'bb_all/0827_Game Guide.txt; ' + (b.source || '').split(';')[0] },
        target: r2(tenToOne(crowns)), live, live_where: 'engine/bohemia_wages.js (a night; the founding crew is not paid)' }));
    });
  });
  return out;
}

function contractGroup(L) {
  const out = [];
  /* Battle Brothers' own contract formula (bb_all/0827_Game Guide.txt 'How much do they pay?'): type x random 0.9-1.1 x skulls^1.3 x
     renown multiplier (never under 1.35, never over 2.7) x economic difficulty. 'return item' is 400 (the page's own example). */
  const skull = { 1: [0.63, 0.81], 2: [0.94, 1.07], 3: [1.2, 1.48] }, mean = (a) => (a[0] + a[1]) / 2;
  const P = L.jobPay.pays, shelves = { full: 1.5, thin: 1, bare: 0.75 };
  const getBack = Object.keys(P).filter((k) => /^jb-get-/.test(k)).map((k) => Object.assign({ id: k }, P[k]));
  [1, 2, 3].forEach((s) => {
    const PM = v(L.renown.pay_mult) || {}, ourTop = PM.to || 1, ourStart = PM.from || 1;   /* CLOUT, renown.json pay_mult (ENDGAME ONE 12/13: Battle Brothers' own curve up to x2.7) */
    [['renown 0 (the floor, x1.35)', 1.35, ourStart], ['renown 4,256+ (the top, x2.7)', 2.7, ourTop]].forEach(([when, rm, ourClout]) => {
      const crowns = 400 * Math.pow(mean(skull[s]), 1.3) * rm;
      const ours = getBack.filter((j) => (j.skulls | 0) === s);
      const base = ours.length ? ours.reduce((a, j) => a + j.pay, 0) / ours.length : null;
      out.push(row('contract', { id: 'return_item_' + s + 'skull_' + (rm === 1.35 ? 'start' : 'top'), name: 'Get it back (Battle Brothers\' Return Item), ' + s + ' skull' + (s > 1 ? 's' : '') + ', ' + when,
        bb: { crowns: Math.round(crowns), formula: '400 x ((' + skull[s].join(' to ') + ' mean)^1.3) x ' + rm + ', the easiest economy (each harder step pays 10% less)', source: 'bb_all/0827_Game Guide.txt; bb_all/0828_Game Mechanics.txt' },
        target: r1(tenToOne(crowns)), live: base != null ? Math.round(base * shelves.full * ourClout) : null,
        live_where: base != null ? 'our get-it-back jobs at ' + s + ' skull' + (s > 1 ? 's' : '') + ' (' + ours.map((j) => j.id + ' ' + j.pay).join(', ') + '), on FULL SHELVES x1.5 (the door\'s pick), CLOUT x' + ourClout : 'no get-it-back job at this many skulls' }));
    });
  });
  const pays = Object.values(P).map((x) => x.pay).sort((a, b) => a - b), med = pays[Math.floor(pays.length / 2)];
  out.push(row('contract', { id: 'board_median_day_one', name: 'A board job, the middle one, day one (every job kind)', bb: { crowns: 400, note: 'the developers: \'usually a bandit contract will pay around 400-600 crowns\'; the wiki\'s worked contract 610 + 10 a head (760)', source: 'bb_all/0626_Developer Posts.txt; bb_all/0441_Contracts.txt' },
    target: 40, live: Math.round(med * shelves.full), live_where: 'job_pay.json: ' + pays.length + ' jobs, ' + pays[0] + ' to ' + pays[pays.length - 1] + ', the middle ' + med + ', x1.5 FULL SHELVES' }));
  const PMx = v(L.renown.pay_mult) || {};
  out.push(row('contract', { id: 'renown_multiplier_start', name: 'The fame multiplier on a contract, a company nobody knows', bb: { crowns: null, ratio: 1.35, note: 'never lower than 1.35 (720 renown)', source: 'bb_all/0827_Game Guide.txt' },
    ratio: true, target: 1.35, live: PMx.from, live_where: 'renown.json pay_mult from x' + PMx.from + (PMx.curve ? ' (ramping to x' + PMx.curve.lo + ' at ' + PMx.curve.ramp_to + ')' : '') }));
  out.push(row('contract', { id: 'renown_multiplier_top', name: 'The fame multiplier on a contract, at the top', bb: { crowns: null, ratio: 2.7, note: 'never higher than 2.7 (4,256 renown)', source: 'bb_all/0827_Game Guide.txt' },
    ratio: true, target: 2.7, live: PMx.to, live_where: 'renown.json pay_mult to x' + PMx.to + ' at ' + PMx.at }));
  out.push(row('contract', { id: 'start_economy_multiplier', name: 'What the easiest economy pays over the posted contract', bb: { crowns: null, ratio: 1.0, note: 'harder economies pay 10% less a step', source: 'bb_all/0828_Game Mechanics.txt' },
    ratio: true, target: 1.0, live: shelves.full, live_where: 'the door opens on FULL SHELVES: every job x1.5 (the shell\'s ECON)' }));
  return out;
}

function startGroup(L) {
  const out = [], map = { full: 'high', thin: 'medium', bare: 'low' };
  L.origins.origins.forEach((o) => {
    ['full', 'thin', 'bare'].forEach((k) => {
      const c = o.crowns && o.crowns[map[k]];
      out.push(row('start_purse', { id: o.id + '_' + k, name: o.bb + ' (ours: ' + o.name + '), ' + map[k] + ' funds = our ' + k.toUpperCase() + ' SHELVES', bb: { crowns: c, source: o.source || WIKI },
        target: tenToOne(c), live: o.batteries && o.batteries[k], live_where: 'origins.json batteries' }));
    });
  });
  return out;
}

function serviceGroup(L) {
  const out = [], SP = L.SP, st = L.stall;
  out.push(row('tavern', { id: 'tavern_rumour', name: 'Drinks for the patrons, one rumour (a medium town)', bb: { crowns: Math.round(20 * 1.02), source: 'bb_all/1931_Tavern Rumors.txt (\'20 x buying price multiplicator\')' },
    target: r1(20 * 1.02 / 10), live: 3, live_where: 'the bar: a round for the crew is a battery a man (roundPrice), three men 3; it buys the rumour and the round in one' }));
  out.push(row('tavern', { id: 'tavern_round_12', name: 'A round for a company of 12 (Battle Brothers: the rumour drink is 20 whatever the size)', bb: { crowns: Math.round(20 * 1.02), source: 'bb_all/1931_Tavern Rumors.txt; bb_all/1763_Settlement buildings.txt (the company\'s round scales with the men; no per-man figure in the library)' },
    target: r1(20 * 1.02 / 10), live: 12, live_where: 'the bar, 12 men' }));
  const tf = L.injuries.rules.temporary_healing;
  [[3, 1], [7, 5]].forEach(([d, lv]) => {
    const c = tf.base_wound_treatment_price * tf.treatment_price_multiplier * 1.02 * d * (1 + (lv - 1) * tf.per_level_price_factor);
    const live = Math.max(1, Math.round(20 * 1 * 1 * d * (1 + (lv - 1) * 0.2) / 10));
    out.push(row('temple', { id: 'temple_' + d + 'd_l' + lv, name: 'Temple: treat a ' + d + '-day wound on a level ' + lv + ' man', bb: { crowns: Math.round(c), formula: tf.temple_price_formula, source: 'bb_all/1936_Temporary Injuries.txt' },
      target: r1(c / 10), live, live_where: 'the clinic (clinicPrice: the same formula / 10, the town\'s card, the sick bay at home)' }));
  });
  const tc = L.training.course_crowns || {};
  [['l1', 253], ['l10', 1106]].forEach(([k, c]) => {
    out.push(row('training', { id: 'training_' + k, name: 'Training Hall, Veteran\'s Lessons, a ' + k.toUpperCase().replace('L', 'level ') + ' man', bb: { crowns: c, source: 'bb_all/1763_Settlement buildings.txt' },
      target: tenToOne(c), live: Math.round(((tc[k] && (tc[k].value || tc[k])) || c) / 10), live_where: 'the town yard (training_hall.json course_crowns at ten to one, times the town)' }));
  });
  const raft = L.raft.price || {};
  const lake = raft.lake || { batteries: 1, blocks: 40 };
  out.push(row('harbor', { id: 'harbor_12_men', name: 'Harbor: a company of 12 to the next port', bb: { crowns: 300, note: '\'Prices of a few hundred crowns are typical\'', source: 'bb_all/1763_Settlement buildings.txt' },
    target: 30, live: Math.max(12, Math.round(12 * lake.batteries * 40 / lake.blocks)), live_where: 'the boat (BOHEMIA_RAIN_RAFT.json: ' + lake.batteries + ' a man per ' + lake.blocks + ' blocks), 40 blocks' }));
  /* selling back */
  const bbSell = L.price.sellCutByRelationAndSize;
  out.push(row('sell_back', { id: 'gear_sell_share', name: 'A shop pays for your gear (a share of its worth)', bb: { crowns: null, share: r2((bbSell.town.relation50 + bbSell.city.relation50) / 2), note: 'expert 0.136 (a village) to 0.177 (a city) at neutral; veteran about 0.15', source: 'bb_all/1244_Market prices for various items.txt' },
    ratio: true, target: 0.15, live: r2(1 / L.sellCut), live_where: 'SELL_CUT 1/' + L.sellCut + ' (the town screen and the spoils)' }));
  out.push(row('sell_back', { id: 'supply_sell_share', name: 'The stall pays for your supplies (food, meds, rounds, tape)', bb: { crowns: null, share: 0, note: 'Battle Brothers never buys tools, medicine or ammo back; only food', source: 'bb_all/1244_Market prices for various items.txt; stall_prices.json sell_share.bb_supplies' },
    ratio: true, target: 0, live: v(st.sell_share), live_where: 'stall_prices.json sell_share (his rule 242: every supply sells)' }));
  return out;
}

/* THE DAILY COST OF 6, 12 AND 20 MEN. Battle Brothers: wages (a hired man's base x 1.1 a level) + 2 units of food a man (bread, 2.6 crowns a
   unit). Ours: the nightly bill (2 a man) + the hired men's wage; the founding three are not paid. The same company on both sides:
   3 founders (companions, base 14, level 2) + the rest hired militia (base 10) at the level named. */
function upkeepGroup(L) {
  const out = [], foodUnit = 65 / 25, per = v(L.bill.per_man_per_night);
  const oursWage = (w, lv) => Math.max(1, Math.round(w / 10 * Math.pow(1.1, Math.min(11, lv) - 1)));
  [[6, 1], [12, 3], [20, 5]].forEach(([n, lv]) => {
    const hired = n - 3;
    const bbWages = 3 * 14 * 1.1 + hired * 10 * Math.pow(1.1, lv - 1), bbFood = n * 2 * foodUnit, bb = bbWages + bbFood;
    const live = n * per + hired * oursWage(10, lv);
    out.push(row('upkeep', { id: 'upkeep_' + n, name: n + ' men a day (3 founders + ' + hired + ' hired at level ' + lv + '), wages and food',
      bb: { crowns: Math.round(bb), wages: Math.round(bbWages), food: Math.round(bbFood), source: 'bb_all/0827_Game Guide.txt (wages), bb_all/1608_Provisions.txt (2 units a man, bread 65 for 25)' },
      target: r1(tenToOne(bb)), live, live_where: 'the nightly bill (2 a man) + engine/bohemia_wages.js for the hired (the founders are not paid)',
      per_fight: { bb_target: r1(tenToOne(bb)), live_at_5_2: r1(live / 5.2), live_at_2_55: r1(live / 2.55), note: 'Battle Brothers runs about one fight a map day; ours about 5.2 on rule 264(g)\'s trips and 2.55 on the measured walk (51 fights in 20 days): per fight ours costs a fifth to two fifths of its day' } }));
  });
  return out;
}


/* ============================================================================================================================================
   THE SCROUNGE CURVE, BATTLE BROTHERS' SIDE: A MODEL FROM THE WIKI'S OWN RATES (this box cannot run Battle Brothers; nothing here is felt).
   The same careful plan as our walk: A New Company, three men, no hires, one contract at a time, get-it-back work, every fight won.
     start       2,900 crowns (high funds, = our FULL SHELVES the door opens on), 50 provisions, 40 tools, 80 ammo, 30 medicine
                 (records/target/bb/origins.json 'A New Company'; bb_all/0828_Game Mechanics.txt starting funds)
     wages       3 companions, base 14 (backgrounds.json companion rows), level 2: 14 x 1.1 = 15.4 each, paid every noon (bb_all/0827, 0828)
     food        2 units a man a day (bb_all/1608); bread 65 for 25 at a medium town x1.02 = 2.65 a unit; bought when under 3 days, up to 8
     contracts   'a contract 3 to 5 days there and back' (VAMILY rule 264(f)): one every 4 days, paid on day 4, 8, 12, 16, 20; get-it-back
                 (Return Item, type 400) at the renown floor x1.35 (720 renown is not reached in 20 days: 5 contracts x 25 + 20 battles x 5
                 = 225, bb_all/0827 renown table): the first two at one skull (352), then two skulls (544) (bb_all/0827 'How much do they pay?')
     fights      about one a map day (rule 264(g): 'Battle Brothers' about 24' game hours between fights)
     loot        sold at a shop for about 15% of worth: about 110 crowns a won fight, three tier-one pieces at the Game Guide's own example
                 ('an extra Hatchet... would net you 37G', bb_all/0827): an ESTIMATE, marked so
     wear        a won fight's tools: TUNING's measured mean, 9.1 points (stall_prices.json tape_shelf: 'a won fight eats about 6 rolls (mean
                 9.1)'), at 10.2 crowns a point; medicine 1.5 points a fight; ammo 10 bolts a fight for the one crossbow (2 crowns each)
   ============================================================================================================================================ */
function bbModel(L) {
  const days = [], wageDay = 3 * 14 * 1.1, foodUnit = 65 / 25 * 1.02, toolPt = 200 / 20 * 1.02, medPt = 200 / 20 * 1.02, ammoPt = 100 / 50 * 1.02;
  let crowns = 2900, food = 50, tools = 40, meds = 30, ammo = 80, contracts = 0, fights = 0;
  const pays = [352, 352, 544, 544, 544];
  for (let day = 1; day <= 20; day++) {
    const row = { day, start: Math.round(crowns), in: {}, out: {} };
    /* a town every 4 days (the contract's client) restocks: food to 8 days, tools to 40, meds to 30, ammo to 80 */
    if (day === 1 || day % 4 === 0) {
      if (food <= 3 * 2 * 3) { const u = 3 * 2 * 8 - food; row.out.food = Math.round(u * foodUnit); crowns -= u * foodUnit; food += u; }
      if (tools < 20) { const u = 40 - tools; row.out.tools = Math.round(u * toolPt); crowns -= u * toolPt; tools += u; }
      if (meds < 15) { const u = 30 - meds; row.out.meds = Math.round(u * medPt); crowns -= u * medPt; meds += u; }
      if (ammo < 40) { const u = 80 - ammo; row.out.ammo = Math.round(u * ammoPt); crowns -= u * ammoPt; ammo += u; }
    }
    /* the day's fight and its loot (sold at the next town) */
    fights++; row.in.loot = 110; crowns += 110;
    tools = Math.max(0, tools - 9.1); meds = Math.max(0, meds - 1.5); ammo = Math.max(0, ammo - 10);
    if (day % 4 === 0) { const p = pays[contracts] || 544; contracts++; row.in.contract = p; crowns += p; }
    row.out.wages = Math.round(wageDay); crowns -= wageDay;
    food -= 6; if (food < 0) { row.hungry = true; food = 0; }
    row.end = Math.round(crowns); row.batteries = Math.round(crowns / 10);
    row.stock = { food: Math.round(food), tools: r1(tools), meds: r1(meds), ammo: Math.round(ammo) };
    days.push(row);
  }
  return { about: 'Battle Brothers\' New Company, 3 men, no hires, every fight won: a MODEL from the wiki\'s rates (see the comment above bbModel), not a played save', contracts, fights, days };
}
/* OURS, FROM THE WALK: the purse at each nightfall, the jobs and fights, and the same purse less the wear a real won fight costs, which the
   walk's forced wins never charged: 9.1 rolls of tape (TUNING's mean, stall_prices.json tape_shelf) + 12 rounds a man (battery_table.json
   sums.a_fight_of_rounds: a gunline that each fire 12; every man of A NEW CREW carries a gun) at six for one + 1 dose, in batteries */
const wearAFight = (crew) => Math.round(9.1 + (crew || 3) * 12 / 6 + 1);
function oursFromWalk(walk) {
  if (!walk || !walk.byDay) return null;
  const fightsBy = {}; (walk.events || []).filter((e) => e.t === 'fight').forEach((e) => { fightsBy[e.day] = (fightsBy[e.day] || 0) + 1; });
  let cum = 0, lastDay = 0;
  const rows = walk.byDay.map((b) => { for (let dd = lastDay + 1; dd < b.day; dd++) cum += fightsBy[dd] || 0; lastDay = Math.max(lastDay, b.day - 1);
    return { day: b.day, nights: b.nights, bats: b.bats, food: b.food, crew: b.crew, bill: b.bill ? b.bill.due : null, jobsDone: b.jobsDone, fights: cum, less_wear: b.bats - wearAFight(b.crew) * cum }; });
  return { wear_a_fight: wearAFight(3), rows };
}

/* THE FIRST GEAR IT CAN AFFORD: the best body armour (by durability) a careful player can put on EVERY man, keeping five days of the bill
   in hand, at a medium town's armour shop (x1.02, the specialist x1.25: Battle Brothers' armorer, our armour shop). The same Battle Brothers
   rows on both sides (the ones our armour shop stocks), so only the money differs. */
function affordBody(L, batteries, crew, keep) {
  const spend = Math.max(0, batteries - keep), each = spend / Math.max(1, crew);
  const rows = L.armor.body.filter((r) => !r.armory && r.shop && (r.shop.armourer || r.shop.arms)).map((r) => ({ id: r.id, name: r.name, durability: r.durability, price: Math.max(1, Math.round(priceOf(r.value) * 1.02 * 1.25)) }));
  const can = rows.filter((r) => r.price <= each).sort((a, b) => b.durability - a.durability || a.price - b.price);
  return can[0] ? Object.assign({ each: Math.floor(each) }, can[0]) : { each: Math.floor(each), name: 'nothing on the shelf', durability: 0, price: null };
}

function build() {
  const L = load();
  const rows = [].concat(gearGroups(L), supplyGroups(L), dogGroup(L), retinueGroup(L), hireGroup(L), wageGroup(L), contractGroup(L), startGroup(L), serviceGroup(L), upkeepGroup(L));
  return { L, rows };
}
function summary(rows) {
  const by = {};
  rows.forEach((x) => {
    const g = by[x.group] = by[x.group] || { rows: 0, compared: 0, off: 0, over: 0, under: 0, live_sum: 0, target_sum: 0 };
    g.rows++;
    if (x.live != null && x.target != null && x.sold !== false) { g.compared++; g.live_sum += x.live; g.target_sum += x.target; if (x.off) { g.off++; if (x.live > x.target) g.over++; else g.under++; } }
  });
  Object.values(by).forEach((g) => { g.live_over_target = g.target_sum ? r2(g.live_sum / g.target_sum) : null; g.live_sum = r1(g.live_sum); g.target_sum = r1(g.target_sum); });
  return by;
}

function write() {
  const { rows } = build();
  let scrounge = null;
  try { scrounge = J(SCROUNGE); } catch (e) { scrounge = null; }
  const doc = {
    _about: 'PRICES ONE (VAMILY rule 628, Paolo 12/12: \'compare the price of everything in Battle Brothers to their currency compared to ours... when we start implementing some shit when it comes to prices across everything, then it will be similar to that shit\'). EVERY BATTLE BROTHERS PRICE, SIDE BY SIDE WITH OURS: its crowns (the wiki page in the repo\'s copy), the ten-to-one target, our live number derived from the same files and arithmetic the game runs, and the gap. RESEARCH ONLY: the game reads nothing here. Every later price change reads this file first (TUNING owns the numbers when they are changed). Written by tools/bohemia_prices_one_price_compare.js; the gate gates/every_price_side_by_side_gate.js re-derives every live number and REPORTS the ones off target (it never fails). Record: records/BOHEMIA_PRICES_ONE_EVERY_PRICE_SIDE_BY_SIDE_12_13_26.md.',
    draft: true,
    rule: 'VAMILY rule 628 (ask row 1103); rules 74, 459, 242, 499(h), 264(g)',
    conversion: { crowns_per_battery: 10, floor: 1, rounding: 'nearest, a half up, never under 1 for a thing you buy; a per-day cost keeps its decimals', source: 'records/target/bb/price_table.json conversion (GROK_31, GROK_33)' },
    report_share: { value: REPORT_SHARE, rule: 'a row is OFF when |live - target| > share x target + 0.5 (the half battery is whole-battery rounding)' },
    reference_place: 'a medium town (Battle Brothers x1.02, ours tier town x1.02), no attached places working, neutral standing, no situation; a specialist shop (the weaponsmith, the armorer; ours the gun shop and the armour shop) x1.25',
    pace: { ours_fights_a_day: 5.2, bb_fights_a_day: 1, source: 'VAMILY rule 264(g), TUNING e41a6bbe: 4.6 game hours between fights against Battle Brothers\' about 24' },
    summary: summary(rows),
    scrounge: { file: SCROUNGE, bb_model: bbModel(), ours_walk: scrounge ? Object.assign({ stamp: scrounge.stamp || null, door: scrounge.door || null, real_minutes: scrounge.realMinutes || null, towns: (scrounge.towns || []).length, stuck: (scrounge.stuck || []).length }, oursFromWalk(scrounge)) : null },
    rows,
  };
  fs.writeFileSync(path.join(ROOT, OUT), JSON.stringify(doc, null, 1) + '\n');
  return doc;
}

function mdTables(rows) {
  const groups = {};
  rows.forEach((x) => { (groups[x.group] = groups[x.group] || []).push(x); });
  const fmt = (n) => (n == null ? '-' : (typeof n === 'number' ? String(r2(n)) : String(n)));
  let s = '';
  Object.keys(groups).forEach((g) => {
    s += '\n### ' + g + ' (' + groups[g].length + ')\n\n| item | BB crowns | target | ours live | gap | off |\n|---|---|---|---|---|---|\n';
    groups[g].forEach((x) => {
      s += '| ' + String(x.name).replace(/\|/g, '/') + (x.ours && x.twin && x.twin.names ? ' (twin: ' + x.twin.names.join(' / ') + ')' : '') + (x.sold === false ? ' (not on a shelf)' : '') +
        ' | ' + fmt(x.bb && (x.bb.crowns != null ? x.bb.crowns : (x.bb.share != null ? x.bb.share : x.bb.ratio))) + ' | ' + fmt(x.target) + ' | ' + fmt(x.live) + ' | ' + fmt(x.gap) + ' | ' + (x.off ? 'OFF' : (x.off === false ? '' : 'n/a')) + ' |\n';
    });
  });
  return s;
}

module.exports = { build, summary, write, REPORT_SHARE, OUT, offOf, mdTables, bbModel, oursFromWalk, affordBody, load };
if (require.main === module) {
  const doc = write();
  console.log('wrote ' + OUT + ': ' + doc.rows.length + ' rows');
  Object.entries(doc.summary).forEach(([g, s]) => console.log('  ' + g.padEnd(14) + ' rows ' + String(s.rows).padStart(3) + '  compared ' + String(s.compared).padStart(3) + '  OFF ' + String(s.off).padStart(3) + ' (over ' + s.over + ', under ' + s.under + ')  live/target ' + s.live_over_target));
  if (process.argv.includes('--md')) console.log(mdTables(doc.rows));
}
