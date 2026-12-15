#!/usr/bin/env node
/* NO CUSTOM ON HIS SCREEN (CUSTOM ONE 12/15/26; ask rows 1214, 1215; record records/BOHEMIA_CUSTOM_ONE_NO_CUSTOM_ON_HIS_SCREEN_12_15_26.md).
   Paolo 12/15, his screen records/paolo_screens/PAOLO_CHURCH_DELIVERY_TO_CUSTOM_12_15_26.png (ON THE ROAD, A CARAVANS DRIVER: 'Hey! We're
   the Church delivery to Custom...'): 'church delivery to custom are you fucking insane' and 'think about all angles this shit happens at
   with the custom shit bro cmon'. 'Custom' is the code's key for HIS outfit (canon's player slot); it is never a word for his eyes. And a
   man who speaks for a party wears that party's people.
   MEASURED BEFORE (his late save, tools/bohemia_custom_one_measure.js): 784 road cards, 106 said 'Custom', 182 had a Caravans driver speak
   for another outfit; 1,092 party plates and lines, 104 said 'Custom' ('TO CUSTOM', 'carrying to Custom'); the valley sent a patrol of
   his own outfit walking without him; on screen, his place's map plate and the MUSIC panel's row read 'CUSTOM'.
   STATIC (node, about 1 s):
     N1 the one namer (engine BohemiaHome.sayFaction): his slot says his company's name (as a person writes it, or in capitals for a plate),
        no name says 'your place' from the words file, every other outfit says its own word; isMine knows his slot by 'Custom' and by mine()
     N2 the valley's parties (engine BohemiaParties) on the real seats with his slot among them: his seat sends nothing; no caravan is bound
        for his place; a crew coming for him is said by his company's name; no party line says 'Custom'
     N3 the road's words: every event that speaks for a party ({party} in its words, a faction's look on its speaker or on the answer's
        mouth) takes the look and name from the party ({party_look}, {party_up}); every key slot is said through the namer (KEYED)
     N4 the wiring: the plate (partyGoing, townPlateText), the hover card, the gang post, the camp map, the envoys, the jobs' towns, the
        phone's RELATIONS, the valley's day line, the rent line, the relation costs and the MUSIC row all ask the namer or refuse his slot
     PLANTED (each must turn its own leg red): --plant=namer (the namer says the key), --plant=speaker (the driver back to the Caravans
        man), --plant=caravan (caravans may go to his place again)
   LIVE (his late save, a seeded game where his slot is a town, one glass; --static skips it; about 4 min):
     L1 every road event with a party or a raid, a party of every outfit (his slot too) bound for every place (his too): no card says
        'Custom', every speaker for a party wears that party's look; an event that cannot be filled truthfully is refused, not shown
     L2 every party plate and line for the same parties, and every town's plate, round, clock and job line: none says 'Custom'; the
        valley's own parties hold none of his slot
     L3 every string that reached his screen while the walk went through the map, every town (its presses), his planted place, every phone
        page and every road event: none says 'Custom'
     L4 PLANTED LIVE: with the namer turned off in the page, the same check finds the leak (the instrument can see)
   node gates/no_custom_on_his_screen_gate.js [--static] [--profile widescreen] [--plant=namer|speaker|caravan] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const ARGS = process.argv.slice(2), STATIC = ARGS.includes('--static');
const PLANT = (ARGS.find(a => a.startsWith('--plant=')) || '').slice(8);
const PROFILE = (ARGS[ARGS.indexOf('--profile') + 1] && ARGS.includes('--profile')) ? ARGS[ARGS.indexOf('--profile') + 1] : 'widescreen';
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + x + ']' : '')); };
const RD = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const CUSTOM = /\bcustom\b/i;

/* ---------- N1 the one namer ---------- */
const HB = JSON.parse(RD('records/target/bb/home_base.json'));
const H = require(path.join(ROOT, 'engine/bohemia_home.js')); H.setData(HB);
const say = PLANT === 'namer' ? ((k) => k) : H.sayFaction;
{
  const a = say('Custom', { company: 'THE NIGHT SHIFT' }), b = say('Custom', { company: 'THE NIGHT SHIFT', how: 'up' }), c = say('Custom', {}), d = say('Custom', { how: 'up' }),
    e = say('Church', { company: 'THE NIGHT SHIFT' }), f = say('Caravans', { how: 'up' }), g = say('MyOutfit', { mine: 'MyOutfit', company: 'Los Perros' }), h = say('Custom', { company: 'Custom' });
  ok('N1 the namer: his slot with a company "' + a + '" / "' + b + '", without "' + c + '" / "' + d + '", a renamed slot "' + g + '", a company typed Custom "' + h + '"; others "' + e + '", "' + f + '"',
    a === 'the Night Shift' && b === 'THE NIGHT SHIFT' && c === HB.names.say_none && d === HB.names.say_none_up && g === 'Los Perros' && !CUSTOM.test(h) && e === 'Church' && f === 'CARAVANS');
  ok('N1b isMine: Custom ' + H.isMine('Custom') + ', custom ' + H.isMine(' custom ') + ', a renamed slot ' + H.isMine('MyOutfit', 'MyOutfit') + ', Church ' + H.isMine('Church') + ', empty ' + H.isMine(''),
    H.isMine('Custom') && H.isMine(' custom ') && H.isMine('MyOutfit', 'MyOutfit') && !H.isMine('Church') && !H.isMine(''));
}

/* ---------- N2 the valley's parties ---------- */
{
  const P = require(path.join(ROOT, 'engine/bohemia_parties.js')), B = require(path.join(ROOT, 'engine/bohemia_between.js'));
  const isMine = P.isMine;
  /* the seats as the map hands them (fourteen outfits, his slot among them, on a 64 grid; Battle Brothers' map has ONE player party) */
  const keys = B.keys ? B.keys() : ['Anarchists', 'Blues', 'Caravans', 'Cartel', 'Church', 'Colorful', 'Custom', 'Homeless', 'Mob', 'Network', 'Reds', 'Remnants', 'Trades', 'Volunteers'];
  const seats = keys.map((k, i) => ({ faction: k, tier: i % 3 === 0 ? 'fortress' : i % 3 === 1 ? 'town' : 'camp', power: 5, x: 6 + (i % 5) * 12, y: 6 + Math.floor(i / 5) * 18 }));
  let all = []; try { all = P.all(seats, { n: 64 }); } catch (e) { all = []; }
  if (PLANT === 'caravan') all = all.concat([{ id: 'Church:caravan:x', agenda: 'caravan', from: { faction: 'Church' }, toward: 'Custom' }]);
  const fromMine = all.filter(p => isMine(p.from && p.from.faction)), toMine = all.filter(p => p.agenda === 'caravan' && isMine(p.toward));
  ok('N2 the valley sends ' + all.length + ' parties on ' + seats.length + ' seats: ' + fromMine.length + ' of his own outfit, ' + toMine.length + ' caravans bound for his place',
    all.length > 10 && fromMine.length === 0 && toMine.length === 0, toMine.slice(0, 2).map(p => p.id).join(' '));
  const lines = []; keys.forEach(F => keys.forEach(T => { if (F === T) return; ['caravan', 'crew', 'patrol'].forEach(a => { const s = P.say({ agenda: a, from: { faction: F, x: 0, y: 0 }, toward: T, to: { x: 9, y: 9 }, at: { x: 3, y: 3 } }); lines.push(PLANT === 'namer' ? s.replace(/your place/g, 'Custom') : s); }); }));
  const bad = lines.filter(s => CUSTOM.test(s));
  ok('N2b ' + lines.length + ' party lines (every outfit to every place), ' + bad.length + ' say Custom; a crew for him: "' + P.say({ agenda: 'crew', from: { faction: 'Cartel', x: 0, y: 0 }, toward: 'Custom', to: { x: 9, y: 9 }, at: { x: 3, y: 3 } }) + '"', bad.length === 0, bad.slice(0, 2).join(' | '));
}

/* ---------- N3 the road's words ---------- */
{
  const EVJ = JSON.parse(RD('records/target/BOHEMIA_ROAD_EVENTS.json')), E = (EVJ.events || []).slice();
  try { const C = JSON.parse(RD('records/target/bb/crises.json')); (C.kinds || []).forEach(k => (k.road_events || []).forEach(e => E.push(e))); } catch (e) {}   /* the crises' road events ride the same director */
  if (PLANT === 'speaker') { const e = E.find(x => x.id === 'ev_the_broken_delivery'); e.who.name = 'A CARAVANS DRIVER'; e.who.look = 'faction_caravans'; }
  const FL = /^faction_[a-z]+$/, wrong = [], forParty = [];
  E.forEach(e => {
    const n = e.needs || {}, s = JSON.stringify(e);
    if (!(n.party || /\{party[_a-z]*(\|[^}]*)?\}/.test(e.says || ''))) return;
    const speaksFor = /\bwe('| a)re the \{party\}|our \{party\}|\{party\} (delivery|drivers?)\b/i.test(e.says || '');
    if (speaksFor) forParty.push(e.id);
    /* a speaker who speaks FOR the party, or any faction-faced mouth on a party event, wears the party's look */
    if (speaksFor && !/^\{party_look(\|[^}]*)?\}$/.test(String((e.who || {}).look))) wrong.push(e.id + ' who ' + (e.who || {}).look);
    if (speaksFor && !/\{party_up(\|[^}]*)?\}|\{party\}/.test(String((e.who || {}).name))) wrong.push(e.id + ' name ' + (e.who || {}).name);
    (e.opts || []).forEach(o => { const by = o.fx && o.fx.by; if (by && typeof by === 'object' && FL.test(String(by.look)) && n.party) wrong.push(e.id + ' by ' + by.look); });
  });
  ok('N3 the road\'s ' + E.length + ' events: ' + forParty.length + ' speak for a party (' + forParty.join(', ') + '), every one and every answer\'s mouth wears the party\'s own people', forParty.length >= 1 && wrong.length === 0, wrong.slice(0, 3).join(' | '));
  const RE = RD('slices/bohemia_road_events.js');
  const keyed = /var KEYED = \{ party: 1, toward: 1, raided: 1, raider: 1, town: 1 \}/.test(RE) && /KEYED\[k\]\) v = keyWord\(v\)/.test(RE);
  const used = new Set(); E.forEach(e => (JSON.stringify(e).match(/\{(party|toward|raided|raider|town)(\|[^}]*)?\}/g) || []).forEach(m => used.add(m.replace(/\|.*\}/, '}').slice(1, -1))));
  ok('N3b every key slot the words use (' + [...used].join(', ') + ') is said through the namer; the director refuses a card it cannot fill truthfully; his outfit never rides the road; no caravan bound for his place',
    keyed && [...used].every(k => ['party', 'toward', 'raided', 'raider', 'town'].includes(k)) && /!truthful\(e, ctxOf\(n, s\)/.test(RE) && /if \(mineKey\(p\.from\.faction\)\) return;/.test(RE) && /p\.agenda === 'caravan' && mineKey\(p\.toward\)/.test(RE) && /mineKey\(p\.toward\) \|\| mineKey\(p\.from && p\.from\.faction\)/.test(RE));
}

/* ---------- N4 the wiring ---------- */
{
  const CITY = RD('slices/BOHEMIA_CITY_WORLD.html'), legs = {
    'the plate (partyGoing)': /'TO ' \+ \(__tw \? homeSay\(__tw, 'up'\)/.test(CITY),
    'the town plate': /function townPlateText\(name\)\{[^]*?homeIsMine\(name\)/.test(CITY),
    'the namer on the map': /say: homeSay, isMine: homeIsMine,/.test(CITY) && /function homeSay\(k, how\)/.test(CITY),
    'the hover card': /root\.homeSay \? root\.homeSay\(p\.from\.faction\)/.test(RD('slices/bohemia_hover_map.js')),
    'the gang post': /enemy: root\.homeSay \? root\.homeSay\(c\.from\.faction, 'up'\)/.test(RD('slices/bohemia_gang_posts.js')),
    'the camp map': /root\.homeSay\(fw\)/.test(RD('slices/bohemia_camp_map.js')),
    'the envoys': /root\.BohemiaHomeMap\.isMine\(p\.from\) \|\| root\.BohemiaHomeMap\.isMine\(p\.to\)/.test(RD('slices/bohemia_envoys.js')),
    'the jobs\' towns': /if \(bs\[n\] && !mineTown\(n\)\)/.test(RD('slices/bohemia_job_kinds.js')),
    'the MUSIC row, its tags and its list': /nm\.textContent=MUS\.facName\(f\.n\)/.test(RD('slices/BOHEMIA_ALPHA_0_9.html')) && /cs\.map\(c=>MUS\.facName\(c\)\)/.test(RD('slices/BOHEMIA_ALPHA_0_9.html')),
    'the phone\'s RELATIONS': /names = names\.filter\(function \(n\) \{ try \{ var cw = cityWin\(\); if \(cw && typeof cw\.homeIsMine === 'function'\) return !cw\.homeIsMine\(n\);/.test(RD('slices/bohemia_phone.js')),
    'the valley\'s day line, the rent line, the relation costs': /var __bf = homeSay\(best\.faction\)/.test(RD('slices/BOHEMIA_CITY_WORLD.html')) && /if\(homeIsMine\(r\.faction\)\) return null;/.test(RD('slices/BOHEMIA_CITY_WORLD.html')) && /return homeSay\(c\.faction\) \+ ' -'/.test(RD('slices/BOHEMIA_CITY_WORLD.html')),
    'the parties': /if \(town && isMineKey\(town\.faction\)\) return \[\];/.test(RD('engine/bohemia_parties.js')) && /if \(isMineKey\(o\.faction\)\) continue;/.test(RD('engine/bohemia_parties.js'))
  };
  ok('N4 the wiring: ' + Object.keys(legs).map(k => k + (legs[k] ? '' : ' MISSING')).join(', '), Object.values(legs).every(Boolean));
}

if (STATIC || PLANT) { console.log((fail ? 'FAIL' : 'PASS') + ' ' + pass + '/' + (pass + fail) + (PLANT ? ' (planted ' + PLANT + ')' : '')); process.exit(fail ? 1 : 0); }

/* ---------- LIVE ---------- */
(async () => {
  const M = require(path.join(ROOT, 'tools/bohemia_custom_one_measure.js'));
  let R = null; try { R = await M.measure(PROFILE, null, { plantLive: true }); } catch (e) { R = { err: String(e).slice(0, 200) }; }
  const r = R.road || {}, p = R.plates || {}, t = R.townWords || {}, s = R.screen || {};
  ok('L0 his late save opened (' + PROFILE + ', seed ' + R.seed + ')' + (R.err ? ' ' + R.err : ''), !R.err && !!R.road);
  ok('L1 road: ' + r.cards + ' cards shown, ' + r.refused + ' refused (another event plays), ' + (r.leaks || []).length + ' say Custom, ' + (r.mismatch || []).length + ' speakers for a party not of it',
    r.cards > 100 && (r.leaks || []).length === 0 && (r.mismatch || []).length === 0, ((r.leaks || [])[0] || (r.mismatch || [])[0] || {}).text);
  ok('L2 map: ' + p.lines + ' party plates and lines, ' + (p.leaks || []).length + ' say Custom; the valley\'s parties of his slot: ' + JSON.stringify(p.valley || []) + '; ' + t.lines + ' town words for ' + (t.bases || []).length + ' bases, ' + (t.leaks || []).length + ' say Custom',
    p.lines > 500 && (p.leaks || []).length === 0 && (p.valley || []).length === 0 && t.lines > 20 && (t.leaks || []).length === 0, JSON.stringify((p.leaks || [])[0] || (t.leaks || [])[0] || ''));
  ok('L3 his screen: ' + s.heard + ' strings heard across the map, ' + ((s.walk || []).filter(w => w[0] === 'town').length) + ' towns, his place, ' + ((s.walk || []).filter(w => w[0] === 'app').length) + ' phone pages and the road; ' + (s.hits || []).length + ' say Custom',
    s.heard > 800 && (s.hits || []).length === 0, (s.hits || []).slice(0, 2).map(h => h.s + ' @ ' + h.at).join(' | '));
  ok('L4 planted live: the namer off in the page, the same check finds ' + (R.planted == null ? 'NOTHING RAN' : R.planted + ' leaks'), R.planted > 0);
  ok('L5 no error from the page (' + (R.errs || []).length + ')', (R.errs || []).length === 0, (R.errs || []).slice(0, 2).join(' | '));
  console.log((fail ? 'FAIL' : 'PASS') + ' ' + pass + '/' + (pass + fail));
  process.exit(fail ? 1 : 0);
})();
