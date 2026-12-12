/* LOOT NAMED FOR WHO WORE IT (SMALL TWO, 12/12/26; VAMILY rule 619(h)). Paolo: 'the most token efficient friendly things... simple but I
   want it to feel so good: economic apocalypse, realistic and morbid.' THE RULE: gear taken off bodies is named for where it came from
   ('a lineman's boots', 'a dead courier's jacket'). Words engine/bohemia_small_things.js owner()/lootName() (draft:true); the loot keeps
   who it came off (engine/bohemia_spoils.js found(), after every die); the spoils screen names it (BOHEMIA_SPOILS_SCREEN.html itemFor).
   LEGS:
     N1 THE WORDS: every band has its trades; a man's piece reads 'a/an <trade>'s <piece>', one in DEAD_ONE_IN 'a dead <trade>'s'; a
        champion's or a boss's piece wears his own name; a child's never says dead; a beast's piece is never renamed; the same piece
        gets the same name twice (no dice)
     N2 NO DIE MOVES: found() on the same spoils and the same seeded dice gives the same pieces, the same wear and the same counts as
        found() with the owner fields stripped out; every piece knows its man's kind
     S1 ON THE SPOILS SCREEN (the game's own page, a won fight handed in): every piece on the ground off a man is named for who wore it,
        the strip says it, the tile keeps its short last word, a named prize keeps its name; nothing threw
   PLANTED (--plant): the words module taken off the screen before the fight is handed in: S1 red.
   node gates/loot_named_for_who_wore_it_gate.js [--plant] [--no-page] */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const PLANT = process.argv.includes('--plant'), NOPAGE = process.argv.includes('--no-page');
let pass = 0, fail = 0;
function ok(name, good, why) { if (good) pass++; else fail++; console.log('  ' + (good ? 'ok  ' : 'FAIL') + ' ' + name + (why ? '  [' + String(why).slice(0, 900) + ']' : '')); }
const SM = require(path.join(ROOT, 'engine/bohemia_small_things.js'));
const J = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const E = J('records/target/bb/bohemia_enemies.json');

function nodeLegs() {
  const rows = E.rows.filter(r => !/^(coyote|mountain_lion|feral_hog)$/.test(r.id) && Object.keys(E.factions).indexOf(r.faction) >= 0);
  const names = [], bad = [];
  rows.forEach((r, i) => { const f = { from: r.name.toUpperCase(), fromKind: r.id, id: 'work_jacket', kind: 'body', n: i }, o = SM.owner(f, r.faction), n = SM.lootName('a work jacket', o);
    names.push(n); if (!/^(a|an) (dead )?[a-z' -]+’s work jacket$/.test(n) || SM.lootName('a work jacket', SM.owner(f, r.faction)) !== n) bad.push(r.id + ': ' + n); });
  const dead = names.filter(n => /^a dead /.test(n)).length;
  const champ = SM.lootName('a machete', SM.owner({ from: 'EL TUERTO', fromChamp: true, id: 'm', kind: 'weapon' }, 'water'));
  const boss = SM.lootName('a cleaver', SM.owner({ from: 'THE POT', fromBoss: true, id: 'c', kind: 'weapon' }, 'takers'));
  let kidDead = 0; for (let i = 0; i < 60; i++) if (/dead/.test(SM.owner({ from: 'HORN', fromKind: 'kids_horn', id: 'j' + i, kind: 'body', n: i }, 'kids'))) kidDead++;
  const beast = SM.owner({ from: 'COYOTE', fromKind: 'coyote', fromBeast: true, id: 'x', kind: 'body' }, null);
  const bands = Object.keys(E.factions).filter(k => k.charAt(0) !== '_' && !SM.WAS[k]);
  ok('N1 THE WORDS: ' + rows.length + ' kinds of men, e.g. "' + names.slice(0, 3).join('", "') + '"; ' + dead + ' say dead (one in ' + SM.DEAD_ONE_IN + '); champion "' + champ + '"; boss "' + boss + '"; a child dead ' + kidDead + ' of 60; a beast "' + beast + '"',
    !bad.length && dead > 0 && dead < rows.length && champ === 'El Tuerto’s machete' && boss === 'The Pot’s cleaver' && kidDead === 0 && beast === '' && SM.draft === true,
    (bad.length ? 'bad: ' + bad.slice(0, 4).join('; ') : '') + (bands.length ? ' bands with no trades (fall back): ' + bands.join(',') : ''));

  const SP = require(path.join(ROOT, 'engine/bohemia_spoils.js'));
  const D = J('records/target/bb/loot.json'); D.tape_income = J('records/target/bb/tape_income.json');
  const A = J('records/target/bb/armor.json'), W = J('records/target/bb/weapons.json').rows;
  const body = A.body.find(a => a.durability >= 80), head = A.head.find(a => a.durability >= 80), wp = W.find(w => w.durability >= 40 && !w.named && w['class'] === 'sword') || W.find(w => w.durability >= 40);
  const man = (name, kind, extra) => Object.assign({ name, kind, dead: true, weapon: { id: wp.id, cls: wp['class'], durability: wp.durability }, body: { id: body.id, now: body.durability, max: body.durability }, head: { id: head.id, now: head.durability, max: head.durability } }, extra || {});
  const spoils = { faction: 'house', bodies: [man('THUG', 'house_shield'), man('HOOK', 'house_hook'), man('EL TUERTO', 'house_sergeant', { champion: true }), man('CROSSBOW', 'house_crossbow')] };
  const dice = (s) => () => { s = (s * 1103515245 + 12345) >>> 0; return (s >>> 8) / 16777216; };
  const a = SP.found(JSON.parse(JSON.stringify(spoils)), D, dice(7)), b = SP.found(JSON.parse(JSON.stringify(spoils)), D, dice(7));
  const strip = (o) => JSON.stringify({ items: o.items.map(i => { const c = Object.assign({}, i); delete c.fromKind; delete c.fromChamp; delete c.fromBoss; delete c.fromBeast; delete c.who; return c; }), counts: o.counts });
  const kinds = a.items.every(i => !!i.fromKind), champ2 = a.items.filter(i => i.fromChamp).length;
  ok('N2 NO DIE MOVES: ' + a.items.length + ' pieces off ' + spoils.bodies.length + ' men, every one knows its man\'s kind ' + kinds + ' and which man (his pieces name one past), the champion\'s ' + champ2 + ' marked; the same dice give the same pieces and counts',
    a.items.length > 0 && kinds && champ2 > 0 && strip(a) === strip(b) && a.items.every(i => typeof i.who === 'number') && (function () { const by = {}; return a.items.every(i => { const o = SM.owner(i, 'house'); if (by[i.who] && by[i.who] !== o) return false; by[i.who] = o; return true; }); })(), strip(a).slice(0, 300));
  return { spoils, wp, body, head };
}

async function pageLegs(fx) {
  const S = require(path.join(ROOT, 'tools/bohemia_small_two_drive.js'));
  const s = await S.screen('slices/BOHEMIA_SPOILS_SCREEN.html');
  try {
    await S.waitFor(() => s.page.evaluate(() => !!(window.BohemiaSpoilsScreen && BohemiaSpoilsScreen.state.ready)), 30000);
    if (PLANT) await s.page.evaluate(() => { window.BohemiaSmallThings = null; });
    await s.page.evaluate((sp) => BohemiaSpoilsScreen.open({ fight: { result: 'won', rounds: 4, crew: [], spoils: sp }, seed: 7 }), fx.spoils);
    await S.sleep(1500);
    const r = await s.page.evaluate(() => { const S = BohemiaSpoilsScreen.state, g = S.ground || [];
      const tiles = [...document.querySelectorAll('.slot.full[data-where="ground"]')].map(b => ({ label: b.getAttribute('aria-label'), short: (b.querySelector('span') || {}).textContent }));
      const t = document.querySelector('.slot.full[data-where="ground"]'); if (t) t.click();
      const strip = (document.getElementById('said') || {}).textContent || '';
      return { names: g.map(i => ({ name: i.name, from: i.from, named: !!i.named, worn: i.wornBy || null })), tiles, strip }; });
    const off = r.names.filter(i => !i.named), good = off.filter(i => /’s /.test(i.name) && i.worn && i.name.indexOf(i.worn) === 0);
    const champ = r.names.filter(i => i.from === 'EL TUERTO' && !i.named), cg = champ.every(i => /^El Tuerto’s /.test(i.name));
    const shortOk = r.tiles.every(t => t.short && !/’/.test(t.short));
    ok('S1 ON THE SPOILS SCREEN: ' + good.length + ' of ' + off.length + ' pieces named for who wore it, e.g. "' + good.slice(0, 3).map(i => i.name).join('", "') + '"; El Tuerto\'s ' + champ.length + '; tiles "' + r.tiles.slice(0, 4).map(t => t.short).join('","') + '"; the strip "' + r.strip.slice(0, 80) + '"; errors ' + s.errs.length,
      off.length > 0 && good.length === off.length && cg && shortOk && /’S /.test(r.strip) && !s.errs.length, s.errs.slice(0, 2).join(' | '));
  } finally { await s.close(); }
}

(async () => {
  console.log('LOOT NAMED FOR WHO WORE IT (rule 619(h))' + (PLANT ? ' -- PLANTED' : ''));
  const fx = nodeLegs();
  if (!NOPAGE) await pageLegs(fx);
  console.log((fail ? 'RED' : 'GREEN') + ': ' + pass + ' ok, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('FAIL threw: ' + (e && e.stack || e)); process.exit(1); });
