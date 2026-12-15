/* CART ONE (VAMILY rule 656(a)): writes engine/bohemia_camp.js's copy of each origin's stash start from records/target/bb/origins.json
   (the origin's 'stash', Battle Brothers' own number off its page; an origin without one starts at defaults.stash, the Donkey's 99).
   gates/the_bag_starts_at_battle_brothers_gate.js holds the copy equal to the file.   node tools/bohemia_cart_one_bake.js */
'use strict';
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
function table() {
  const j = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/origins.json'), 'utf8')), o = {};
  const base = j.defaults && j.defaults.stash && j.defaults.stash.value;
  (j.origins || []).forEach(r => { if (r && r.id && typeof r.stash === 'number' && r.stash !== base) o[r.id] = r.stash; });
  return { base, o };
}
function bake() {
  const p = path.join(ROOT, 'engine/bohemia_camp.js'), s = fs.readFileSync(p, 'utf8'), t = table();
  const re = /\/\* __STASH_BY_ORIGIN__ \*\/[\s\S]*?\/\* \/__STASH_BY_ORIGIN__ \*\//;
  if (!re.test(s)) throw new Error('no __STASH_BY_ORIGIN__ in the camp');
  const out = s.replace(re, '/* __STASH_BY_ORIGIN__ */ ' + JSON.stringify(t.o) + ' /* /__STASH_BY_ORIGIN__ */');
  if (out !== s) fs.writeFileSync(p, out);
  return t;
}
module.exports = { table, bake };
if (require.main === module) { const t = bake(); console.log('base', t.base, 'by origin', JSON.stringify(t.o)); }
