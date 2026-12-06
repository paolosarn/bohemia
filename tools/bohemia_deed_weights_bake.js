#!/usr/bin/env node
/* ============================================================================
   THE DEED SCALE, BAKED (QUEST LINES TWO, 12/6/26; VAMILY rule 537(b), 495(b), 512)

   Rule 537 (Paolo 12/6, his screenshot of THE LAST GOOD DOCTOR): the 27 side quests S01 to S27 never fire again; the files stay in
   quests/bq as history, never as live content; and 'the deed weights that loadCorpus normalises from them keep their scale (measure
   the rungs before and after; nothing he has earned moves)'.

   Until this tool the city page carried all 37 old quests (S01 to S27, A01 to A07, D001, D002, D013) as 356 KB of inlined text,
   DEMO_BQ, and read its deed weights out of that text at every boot. The text goes; the 83 numbers it set stay:

     records/target/BOHEMIA_DEED_WEIGHTS.json   every faction deed those quests wrote, as numbers only (quest, stage, faction,
                                                delta, clout; no words), with the scale they set (rung step, largest deed,
                                                divisor, the push-the-price cost) and the list of files it was read from
     slices/BOHEMIA_CITY_WORLD.html             the same object inlined as CT_DEED_TABLE (the city reads it at boot, the same
                                                moment it used to read DEMO_BQ, so nothing about when a weight exists moves)

   engine/bohemia_deeds.js loadWeights(table) puts them in his table through the SAME formula loadCorpus uses (one function, weigh).

     node tools/bohemia_deed_weights_bake.js          # re-read quests/bq, write the file and the page's copy
     node tools/bohemia_deed_weights_bake.js --check  # exit 1 if either differs from what quests/bq says
   ============================================================================ */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'records/target/BOHEMIA_DEED_WEIGHTS.json');
const CITY = path.join(ROOT, 'slices/BOHEMIA_CITY_WORLD.html');
const CHECK = process.argv.includes('--check');

global.window = global;
const S = require(path.join(ROOT, 'engine/bohemia_standing.js')); global.BohemiaStanding = S;
const D = require(path.join(ROOT, 'engine/bohemia_deeds.js'));
const H = require(path.join(ROOT, 'engine/bohemia_haggle.js'));

/* the files it is read from: the file's own list once it exists; the first bake read the stems DEMO_BQ carried */
function stems() {
  if (fs.existsSync(OUT)) return JSON.parse(fs.readFileSync(OUT, 'utf8')).from;
  const line = fs.readFileSync(CITY, 'utf8').split('\n').find(l => l.startsWith('const DEMO_BQ='));
  if (!line) throw new Error('no table and no DEMO_BQ to learn the list from');
  return Object.keys(JSON.parse(line.slice('const DEMO_BQ='.length).replace(/;\s*$/, '')));
}
function bake() {
  const from = stems();
  const sources = from.map(k => ({ id: k, src: fs.readFileSync(path.join(ROOT, 'quests/bq', k + '.bq'), 'utf8') }));
  for (const k in S.DEED_WEIGHT) delete S.DEED_WEIGHT[k];
  const r = D.loadCorpus(sources);
  return {
    _about: 'THE DEED SCALE, BAKED (QUEST LINES TWO, 12/6/26, VAMILY rule 537(b)): the 37 old side quests in quests/bq (S01 to S27, '
      + 'A01 to A07, D001, D002, D013) no longer play and the game no longer carries their words; these are the faction deeds they '
      + 'wrote, as numbers only, so the scale they set keeps (nothing he has earned moves). Baked by tools/bohemia_deed_weights_bake.js '
      + 'from quests/bq; read by engine/bohemia_deeds.js loadWeights (the same formula as loadCorpus: weight = delta / divisor, '
      + 'divisor = max_abs / rung_step); inlined in slices/BOHEMIA_CITY_WORLD.html as CT_DEED_TABLE; held by gates/the_popup_quests_go_gate.js.',
    version: 'deed-weights-12-6a',
    rung_step: r.rungStep, max_abs: r.maxAbs, divisor: r.divisor, push_cost: H.pushCost(r.deeds), count: r.count,
    from: from,
    deeds: r.deeds.map(d => ({ quest: d.quest, stage: d.stage, faction: d.faction, delta: d.delta, clout: d.clout }))
  };
}
const MARK = 'const CT_DEED_TABLE=';
function inline(t) { return MARK + JSON.stringify(t) + ';'; }

const T = bake();
const file = JSON.stringify(T, null, 1) + '\n';
const city = fs.readFileSync(CITY, 'utf8');
const lines = city.split('\n');
const at = lines.findIndex(l => l.startsWith(MARK));
if (CHECK) {
  const why = [];
  if (!fs.existsSync(OUT) || fs.readFileSync(OUT, 'utf8') !== file) why.push('records/target/BOHEMIA_DEED_WEIGHTS.json is not what quests/bq says');
  if (at < 0 || lines[at] !== inline(T)) why.push('the city page\'s CT_DEED_TABLE is not the file');
  console.log(why.length ? 'DEED SCALE STALE: ' + why.join('; ') : 'DEED SCALE FRESH: ' + T.count + ' deeds, divisor ' + T.divisor + ', push cost ' + T.push_cost);
  process.exit(why.length ? 1 : 0);
}
fs.writeFileSync(OUT, file);
if (at >= 0) { lines[at] = inline(T); fs.writeFileSync(CITY, lines.join('\n')); console.log('wrote the file and the city page\'s copy'); }
else console.log('wrote the file; the city page has no ' + MARK + ' line yet (place one where DEMO_BQ was)');
console.log(T.count + ' deeds from ' + T.from.length + ' files: largest ' + T.max_abs + ', rung step ' + T.rung_step + ', divisor ' + T.divisor + ', push cost ' + T.push_cost);
