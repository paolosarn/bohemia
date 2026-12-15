#!/usr/bin/env python3
"""A NEW VALLEY EVERY GAME (WORLD 6, 11/2/26, rule 318, ask line 315).

Inlines the campaign seed into the map page: records/target/bb/world_seed.json as BOHEMIA_WORLD_SEED_DATA, the
placer engine/bohemia_world_seed.js as-is, and the boot's one decision (which code this game is). Re-run it after
editing either source; it replaces its own block and nothing else, so it is the same bytes every run.
gates/a_new_valley_every_game_gate.js refuses a page whose inline copy drifted from the two files.

    python3 tools/bohemia_world_seed_patch.py
"""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGE = os.path.join(ROOT, 'slices', 'BOHEMIA_CITY_WORLD.html')
DATA = os.path.join(ROOT, 'records', 'target', 'bb', 'world_seed.json')
MOD = os.path.join(ROOT, 'engine', 'bohemia_world_seed.js')
BEGIN = '<!-- __A_NEW_VALLEY_EVERY_GAME__ BEGIN (tools/bohemia_world_seed_patch.py writes this block; edit the two sources, not here) -->'
END = '<!-- __A_NEW_VALLEY_EVERY_GAME__ END -->'
ANCHOR = '<script>\n/* ==== engine/bohemia_overmap.js ==== */'

BOOT = r"""
/* THE BOOT'S ONE DECISION: which campaign this page is. Decided once, before anything asks where a base is, and never
   changed while the page lives (a new code is a new page: the new-game screen reloads to it, as NEW GAME always has).
   localStorage 'bohemia.world.v1' {code} is saved with the game; 'bohemia.world.next.v1' is a code he typed on the
   new-game screen, waiting for this boot; 'bohemia.world.bench.v1' lets a checker's bench (the dark lifted) walk a
   seeded valley, else the bench keeps the old one. A game saved before the seed keeps the old valley. */
var WORLD_SEED = '', WORLD_SEED_FROM = 'bench', WORLD_BOWL = false;
(function(){
  var KEY = 'bohemia.world.v1', NEXT = 'bohemia.world.next.v1', BENCH = 'bohemia.world.bench.v1', DEAD = '{"bohemia":"DEAD"}';
  var ls = function(k){ try { return localStorage.getItem(k); } catch (_e) { return null; } };
  var bench = ls('bohemia.fog.off') === '1';
  /* a live save: the save engine's own slots, read the way it reads them (a DEAD mark is a killed save, not a save) */
  var live = false;
  ['bohemia_city_save.a', 'bohemia_city_save.b', 'bohemia_city_save'].forEach(function(k){
    if (live) return; var raw = ls(k); if (!raw || raw === DEAD) return;
    try { var e = JSON.parse(raw), d = null;
      if (e && e.v === 1 && e.data) d = e.data; else if (e && typeof e.p === 'string') { var inner = JSON.parse(e.p); d = inner && inner.data; }
      if (d && (d.day | 0) >= 1) live = true; } catch (_e) {}
  });
  var stored = null; try { stored = JSON.parse(ls(KEY) || 'null'); } catch (_e) { stored = null; }
  var r = { code: '', from: 'bench' };
  try {
    if (bench) r = { code: BohemiaWorldSeed.norm(ls(BENCH) || '') || '', from: 'bench' };
    else r = BohemiaWorldSeed.resolve({ liveSave: live, stored: stored, staged: ls(NEXT), entropy: Date.now() + ':' + Math.random() });
  } catch (_e) { r = { code: '', from: 'broken' }; }
  WORLD_SEED = r.code || ''; WORLD_SEED_FROM = r.from;
  if (r.from === 'typed' || r.from === 'rolled') {
    try { localStorage.setItem(KEY, JSON.stringify({ v: 1, code: WORLD_SEED, from: r.from, at: Date.now() })); } catch (_e) {}
  }
  /* THE CARAVANS BY THE BOWL (BOWL ONE 12/15, VAMILY rule 649(b)): a game begun from now keeps a mark with its code, and only a game
     with the mark stands its Caravans beside the valley's interchange (worldBowlPin); a game begun before keeps its seats. The bench
     walks it only when asked ('bohemia.world.bench.bowl' = '1'). */
  try { var BOWL = 'bohemia.world.bowl.v1';
    if (r.from === 'typed' || r.from === 'rolled') { localStorage.setItem(BOWL, JSON.stringify({ v: 1, code: WORLD_SEED, at: Date.now() })); WORLD_BOWL = true; }
    else if (r.from === 'saved') { var bw = JSON.parse(ls(BOWL) || 'null'); WORLD_BOWL = !!(bw && bw.code === WORLD_SEED); }
    else if (r.from === 'bench') WORLD_BOWL = !!WORLD_SEED && ls('bohemia.world.bench.bowl') === '1';
  } catch (_e) { WORLD_BOWL = false; }
  try { localStorage.removeItem(NEXT); } catch (_e) {}
  try { window.WORLD_SEED = WORLD_SEED; window.__WORLD_SEED = { code: WORLD_SEED, shown: BohemiaWorldSeed.show(WORLD_SEED), from: WORLD_SEED_FROM, live: live }; } catch (_e) {}
})();
/* THE SEEDED BASES, worked out once from the real map's town blocks (the same list the old placer read) and kept */
var WORLD_BASES = null;
function worldBases(){
  if (!WORLD_SEED) return null;
  if (WORLD_BASES && WORLD_BASES.code === WORLD_SEED) return WORLD_BASES.bases;
  try {
    var ds = BohemiaTowns.districtsOf(om, BohemiaCityEdit.cat);
    if (!ds || !ds.length) return null;
    var pin = null; try { var bp = WORLD_BOWL ? worldBowlPin(ds) : null; if (bp) pin = { Caravans: bp }; } catch (_e) { pin = null; }
    var P = BohemiaWorldSeed.place(ds, WORLD_SEED, { classic: (typeof CT_BASES_BAKED !== 'undefined') ? CT_BASES_BAKED : null, n: om.n | 0, pin: pin });
    if (!P || !P.bases) return null;
    P.bowl = !!pin; WORLD_BASES = P; window.__WORLD_BASES = P;
    return P.bases;
  } catch (_e) { return null; }
}
/* __THE_SPAGHETTI_BOWL__ (BOWL ONE 12/15, VAMILY rule 649(b): 'whatever settlement is in, I think it might lean more towards caravans... Make
   sure the generation of that shit is like decent'): where a marked game's Caravans stand: a town block beside the valley's interchange,
   one to three blocks off it (its ground under and beside the decks, never on them: the town painter never paints a freeway block), their
   own kinds first (a truck stop, a terminal, the warehouses, a yard, a swap meet: a caravan's road is the freeway), two blocks off before
   one or three, one roll of the code among the equals; null when the valley has no interchange or no town block beside it */
function worldBowlPin(ds){
  var N = om.n, x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1, x, y;
  for (y = 0; y < N; y++) for (x = 0; x < N; x++) { var t = om.at(x, y); if (t && t.district === 'interchange') { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
  if (x1 < 0) return null;
  var F = (BohemiaWorldSeed.data() || {}).factions || {}, K = (F.Caravans && F.Caravans.kinds) || {}, best = null, bs = -1;
  var fw = function (a, b){ var t = om.at(a, b); return !!(t && /^(freeway|beltway|interchange)$/.test(t.district)); };
  for (var i = 0; i < (ds || []).length; i++) { var d = ds[i]; if (!d) continue;
    var dx = d.x != null ? d.x : (d.pos && d.pos[0]), dy = d.y != null ? d.y : (d.pos && d.pos[1]); if (dx == null || dy == null || fw(dx, dy)) continue;
    var ch = Math.max(x0 - dx, dx - x1, y0 - dy, dy - y1, 0); if (ch < 1 || ch > 3) continue;
    var sc = (+K[d.kind] || 0) * 10 + (ch === 2 ? 6 : ch === 1 ? 4 : 2) + (BohemiaWorldSeed.hash(WORLD_SEED + ':bowl:' + dx + ',' + dy) >>> 0) / 4294967296;
    if (sc > bs) { bs = sc; best = { x: dx | 0, y: dy | 0, kind: d.kind || null, why: 'beside the bowl (rule 649(b)): a caravan\'s road is the freeway' }; } }
  return best;
}
"""


def main():
    page = open(PAGE, encoding='utf-8').read()
    data = json.load(open(DATA, encoding='utf-8'))
    mod = open(MOD, encoding='utf-8').read()
    block = (BEGIN + '\n<script>\n/* ==== __A_NEW_VALLEY_EVERY_GAME__ (WORLD 6, 11/2/26, rule 318, ask line 315): one campaign seed decides who '
             'stands on the real valley. Sources: records/target/bb/world_seed.json and engine/bohemia_world_seed.js. ==== */\n'
             'var BOHEMIA_WORLD_SEED_DATA = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n'
             + mod.rstrip() + '\n' + BOOT.strip('\n') + '\n</script>\n' + END + '\n')
    if BEGIN in page:
        page = re.sub(re.escape(BEGIN) + r'.*?' + re.escape(END) + r'\n', lambda m: block, page, count=1, flags=re.S)
    else:
        if page.count(ANCHOR) != 1:
            sys.exit('the anchor (the overmap script, the first that builds the valley) is not in the page exactly once; nothing written')
        page = page.replace(ANCHOR, block + ANCHOR, 1)
    open(PAGE, 'w', encoding='utf-8').write(page)
    print('A NEW VALLEY EVERY GAME: the seed block is in the map (%d bytes)' % len(block))


if __name__ == '__main__':
    main()
