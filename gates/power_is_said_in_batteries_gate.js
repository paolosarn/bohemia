#!/usr/bin/env node
/* ============================================================================
   THE POWER IS SAID IN BATTERIES (WORDS SIX, 12/8/26; VAMILY rule 598, ask row 1038).

   PAOLO 12/7, over his screenshot of THE LAST LINEMAN on the crest road of Hoover Dam ('Two thousand megawatts when the
   river gives, mano'): 'I don't know what 2000 megawatts is, but you do, and I think people in this world, because the
   currency is now batteries, maybe you can take that 2000 megawatts and translate it to how many batteries that would
   be... and any other time you talk about electricity... they're learning about it in the game, so it's educational.'

   THE ONE CONVERSION: records/target/bb/power_in_batteries.json (one battery, the money, is one AA, about 3 Wh).
   The research and the design (rule 556): records/BOHEMIA_WORDS_SIX_POWER_IS_SAID_IN_BATTERIES_12_8_26.md.

   WHAT THIS GATE HOLDS:
     P1 THE CONVERSION: one AA is a real AA's energy (2.4 to 3.9 Wh); a car battery is its 600 Wh in AA's; every worked
        sum in the file says the number the conversion gives, rounded the way a person says it (the brief's own sums:
        2,000 MW is 185,185 a second and 666,666,667 an hour, the dam's 2,080 is 192,593, an old house 10,000 a day)
     P2 ONE PLACE: no other live data file or live script carries its own energy for one battery unless it is named
        under 'elsewhere' with why (the money table's 2.4, the charge rigs' 3.75: named and routed, never spoken)
     P3 THE SWEEP: every string in the live game (every data file the battery table sweeps, records/target, the
        region's land, the seven live pages, the demo, and every script they load) that names a watt, a kilowatt, a
        megawatt, a gigawatt or a kilowatt-hour is one of the conversion's lines, or a note named under 'not_shown'
        with why. A new one is red by its own words: no batteries beside it, or not one of the lines
     P4 EACH LINE SAYS THE CONVERSION: one battery figure, spoken in words, never digits, rounded to the figures it
        says (three at most) and equal to the conversion's number at that rounding; the stretch of time it names is
        the line's; the old unit stays at most once, only where the line names it, and its own figure is the power;
        a mouth with a face (rule 32); never a choice the player says (9/21); a whole sentence
     P5 THE TOOLS THAT WRITE THE LINES write the same words (the region generator, the places' visits writer)
     P6 PLANTED, each red by its own words: the conversion moved to 2.4 Wh; his old line put back; a new line with
        megawatts and no batteries; a second conversion in another file; the figure in digits; the old unit twice
     P7 THE REAL PAGE (the demo, a phone upright, started the way he starts it): the dam, Clark Station and Lenzie
        Station each opened on the map; the card's own words carry the batteries, the man's name and face on it,
        and nothing on the card names a power unit without its batteries
   node gates/power_is_said_in_batteries_gate.js [data] [--shots=<a folder outside the tree>]
   ============================================================================ */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.dirname(__dirname);
const CONV = 'records/target/bb/power_in_batteries.json';
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null && w !== '' ? '  [' + String(w).slice(0, 400) + ']' : '')); };
const args = process.argv.slice(2), DATA_ONLY = args.includes('data');
const SHOTDIR = (args.filter(a => /^--shots=/.test(a))[0] || '').slice(8);
const clone = o => JSON.parse(JSON.stringify(o));
const has = f => fs.existsSync(path.join(ROOT, f));

/* ---------------- reading, with planted files laid over the tree ---------------- */
function world(over) {
  const cache = {};
  const read = f => { if (over && Object.prototype.hasOwnProperty.call(over.files || {}, f)) return over.files[f];
    if (!(f in cache)) cache[f] = has(f) ? fs.readFileSync(path.join(ROOT, f), 'utf8') : null; return cache[f]; };
  const conv = over && over.conv ? over.conv : JSON.parse(read(CONV));
  return { read, conv };
}

/* ---------------- the numbers a person says ---------------- */
const SMALL = { a: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13,
  fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60,
  seventy: 70, eighty: 80, ninety: 90 };
const BIG = { thousand: 1e3, million: 1e6, billion: 1e9 };
const numWord = w => w === 'and' || w === 'hundred' || SMALL[w] != null || BIG[w] != null;
function wordsToNum(ws) {
  let total = 0, cur = 0, any = false;
  for (const w of ws) { if (w === 'and') continue;
    if (SMALL[w] != null) { cur += SMALL[w]; any = true; } else if (w === 'hundred') { cur = (cur || 1) * 100; any = true; }
    else if (BIG[w]) { total += (cur || 1) * BIG[w]; cur = 0; any = true; } else return null; }
  return any ? total + cur : null;
}
const figuresOf = n => String(Math.round(n)).replace(/0+$/, '').length || 1;
function roundTo(n, k) { if (!n) return 0; const p = Math.pow(10, Math.floor(Math.log10(Math.abs(n))) - k + 1); return Math.round(n / p) * p; }
/* the figure said right before a word: 'fills a hundred and eighty-five thousand batteries' -> 185000, in words */
function figureBefore(text, at) {
  const toks = text.slice(0, at).split(/\s+/).filter(Boolean), run = [];
  for (let i = toks.length - 1; i >= 0; i--) {
    const t = toks[i].toLowerCase().replace(/^[("']+|[)"',.;:!?]+$/g, '');
    if (/^\d[\d,]*(\.\d+)?$/.test(t)) { if (!run.length) return { n: Number(t.replace(/,/g, '')), digits: true, said: toks[i] }; break; }
    const parts = t.split('-'); if (!parts.every(numWord) || /[,.;:!?]$/.test(toks[i])) break;
    run.unshift(...parts);
  }
  while (run.length && (run[0] === 'and')) run.shift();
  if (!run.length || run.every(w => w === 'a' || w === 'and')) return null;
  const n = wordsToNum(run); return n == null ? null : { n, digits: false, said: run.join(' ') };
}
/* the conversion's number for a power over a stretch of time, or an energy */
function exact(C, row) {
  const wh = C.one.wh;
  if (row.mw != null) return row.mw * 1e6 * (C.seconds[row.per] || NaN) / 3600 / wh;
  if (row.kwh != null) return row.kwh * 1000 / wh;
  return NaN;
}

/* ---------------- the power words ---------------- */
const UNIT_WORDS = /\b(?:mega|kilo|giga|tera)-?watts?(?:-?hours?)?\b|\bwatt-?hours?\b/gi;
const UNIT_CASED = /\bwatts\b|\b\d+(?:[.,]\d+)*\s?(?:kW|MW|GW|TW|Wh|kWh|MWh|GWh)\b|\b(?:kWh|MWh|GWh)\b/g;
function units(s) { const out = []; [UNIT_WORDS, UNIT_CASED].forEach(re => { re.lastIndex = 0; let m; while ((m = re.exec(s))) out.push({ at: m.index, u: m[0] }); });
  return out.sort((a, b) => a.at - b.at).filter((x, i, A) => !i || x.at >= A[i - 1].at + A[i - 1].u.length); }
const MW_PER = { megawatt: 1, kilowatt: 1e-3, gigawatt: 1e3, watt: 1e-6 };

/* ---------------- JSON leaves with paths: key.key[id=x][name=x][n] ---------------- */
function leaves(obj) {
  const out = [];
  (function walk(o, p) {
    if (Array.isArray(o)) {
      const ids = o.map(x => x && typeof x === 'object' && typeof x.id === 'string' ? x.id : null), byId = ids.every(Boolean) && new Set(ids).size === o.length;
      const nms = o.map(x => x && typeof x === 'object' && typeof x.name === 'string' ? x.name : null), byName = !byId && nms.every(Boolean) && new Set(nms).size === o.length;
      o.forEach((x, i) => walk(x, p.concat([{ i, id: byId ? ids[i] : null, name: byName ? nms[i] : null }])));
    } else if (o && typeof o === 'object') Object.keys(o).forEach(k => walk(o[k], p.concat([k])));
    else out.push({ path: p, v: o });
  })(obj, []);
  out.forEach(l => { l.key = l.path.map((k, n) => typeof k === 'string' ? (n ? '.' : '') + k : k.id != null ? '[id=' + k.id + ']' : k.name != null ? '[name=' + k.name + ']' : '[' + k.i + ']').join(''); });
  return out;
}
/* a pattern: keys joined by dots, [*] any place in a list, * any one key, ** any run */
function patRe(p) {
  let s = ''; p.split(/(\[\*\]|\*\*|\*)/).forEach(t => { if (t === '[*]') s += '\\[[^\\]]+\\]'; else if (t === '**') s += '.*'; else if (t === '*') s += '[^.\\[]+'; else s += t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); });
  return new RegExp('^' + s + '$');
}
function at(obj, p) { const L = leaves(obj).filter(l => l.key === p)[0]; return L ? L.v : undefined; }
function objAt(obj, p) {   /* an object (a face) by the same path syntax */
  let o = obj; for (const seg of p.match(/[^.[\]]+|\[[^\]]+\]/g) || []) { if (o == null) return undefined;
    const m = seg.match(/^\[(id|name)=(.+)\]$/), n = seg.match(/^\[(\d+)\]$/);
    if (m) o = Array.isArray(o) ? o.find(x => x && x[m[1]] === m[2]) : undefined; else if (n) o = Array.isArray(o) ? o[+n[1]] : undefined; else o = o[seg]; }
  return o;
}
const SKIP_KEY = /^(_about|about|_source|source|sources|why|note|notes|quote|latlon_from|xy_why|ref|refs|reference|_comment|comment)$|_why$|_source$|_about$/;

/* ---------------- what is live: the battery table's own lists (one place for 'what is live'), and more ---------------- */
function liveFiles() {
  let T = null; try { T = require(path.join(ROOT, 'tools', 'bohemia_economy_two_the_battery_table.js')).load(); } catch (e) { T = {}; }
  const data = new Set(T.live_data || []), code = new Set(T.live_code || []), pages = new Set(T.live_pages || []);
  try { fs.readdirSync(path.join(ROOT, 'records/target/bb')).filter(f => /\.json$/.test(f)).forEach(f => data.add('records/target/bb/' + f)); } catch (e) {}
  try { fs.readdirSync(path.join(ROOT, 'records/target')).filter(f => /\.json$/.test(f)).forEach(f => data.add('records/target/' + f)); } catch (e) {}
  try { fs.readdirSync(path.join(ROOT, 'engine')).filter(f => /\.json$/.test(f)).forEach(f => data.add('engine/' + f)); } catch (e) {}
  pages.add('slices/BOHEMIA_DEMO.html');
  [...pages].forEach(pg => { if (!has(pg)) return; const t = fs.readFileSync(path.join(ROOT, pg), 'utf8'), re = /<script[^>]*\bsrc=["']([^"'?#]+\.js)["']/gi; let m;
    while ((m = re.exec(t))) { if (/^(https?:)?\/\//.test(m[1])) continue; const r = path.relative(ROOT, path.resolve(path.join(ROOT, path.dirname(pg)), m[1])).split(path.sep).join('/'); if (has(r)) code.add(r); } });
  data.delete(CONV);
  data.delete('records/target/BOHEMIA_VOTE_REGISTRY.json');   /* the VOTE tab's sheets, his surface for judging, not a line in the game */
  return { data: [...data].sort(), code: [...new Set([...code, ...pages])].sort() };
}
/* the string literals of a script, its comments skipped: a small lexer that knows strings, templates, comments and the
   usual regex literal, so a comment's apostrophes never read as a string ([{ line, s }]) */
function jsStrings(t, base) {
  const out = []; let i = 0, line = base || 1, prev = '';
  const n = t.length, push = (s, ln) => { if (s.length >= 4 && /[A-Za-z]{2,}[ ,;:.]+[A-Za-z]{2,}/.test(s)) out.push({ line: ln, s }); };
  while (i < n) {
    const c = t[i], d = t[i + 1];
    if (c === '\n') { line++; i++; continue; }
    if (c === '/' && d === '/') { while (i < n && t[i] !== '\n') i++; continue; }
    if (c === '/' && d === '*') { i += 2; while (i < n && !(t[i] === '*' && t[i + 1] === '/')) { if (t[i] === '\n') line++; i++; } i += 2; continue; }
    if (c === '"' || c === "'" || c === '`') { const q = c, ln = line; let s = ''; i++;
      while (i < n && t[i] !== q) { if (t[i] === '\\') { s += t[i + 1] || ''; i += 2; continue; } if (t[i] === '\n') { if (q !== '`') break; line++; } s += t[i]; i++; }
      i++; push(s, ln); prev = 'x'; continue; }
    if (c === '/' && /^$|[(,=:[!&|?{};+\-*%<>~^]$/.test(prev)) {   /* a regex literal */
      i++; let cls = false; while (i < n && t[i] !== '\n') { if (t[i] === '\\') { i += 2; continue; } if (t[i] === '[') cls = true; else if (t[i] === ']') cls = false; else if (t[i] === '/' && !cls) break; i++; }
      i++; prev = 'x'; continue; }
    if (!/\s/.test(c)) prev = /[A-Za-z0-9_$)\]]/.test(c) ? (/[A-Za-z_$]/.test(c) && /\b(return|typeof|case|in|of|void|throw|new|delete)$/.test(t.slice(Math.max(0, i - 8), i + 1)) ? '(' : 'x') : c;
    i++;
  }
  return out;
}
/* every string a player could read, from a live file: [{ file, key|line, s }] */
function stringsOf(W, files) {
  const out = [];
  files.data.forEach(f => { const t = W.read(f); if (t == null) return; let j; try { j = JSON.parse(t); } catch (e) { return; }
    leaves(j).forEach(l => { if (typeof l.v !== 'string') return; const last = l.path.filter(k => typeof k === 'string').slice(-1)[0] || '';
      if (SKIP_KEY.test(last) || l.path.some(k => k === '_about')) return; out.push({ file: f, key: l.key, s: l.v }); }); });
  files.code.forEach(f => { const t = W.read(f); if (t == null) return;
    if (!/\.html$/.test(f)) { jsStrings(t, 1).forEach(x => out.push({ file: f, line: x.line, s: x.s })); return; }
    /* a page: its scripts' strings, and the words between its tags outside scripts, styles and comments */
    const lineAt = k => t.slice(0, k).split('\n').length;
    const re = /<script\b[^>]*>([\s\S]*?)<\/script>/gi; let m;
    while ((m = re.exec(t))) jsStrings(m[1], lineAt(m.index)).forEach(x => out.push({ file: f, line: x.line, s: x.s }));
    const bare = t.replace(/<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>|<!--[\s\S]*?-->/gi, z => z.replace(/[^\n]/g, ' '));
    const r2 = />([^<>]{4,})</g; let k;
    while ((k = r2.exec(bare))) if (/[A-Za-z]{2,}\s+[A-Za-z]{2,}/.test(k[1])) out.push({ file: f, line: lineAt(k.index), s: k[1] });
  });
  return out;
}

/* ---------------- P2 ONE PLACE ---------------- */
function onePlace(W, files) {
  const bad = [], seen = [], E = W.conv.elsewhere || [];
  const named = (f, key, s) => E.some(e => e.file === f && ((e.path && key != null && patRe(e.path).test(key)) || (e.find && s != null && s.indexOf(e.find) >= 0)));
  files.data.forEach(f => { const t = W.read(f); if (t == null) return; let j; try { j = JSON.parse(t); } catch (e) { return; }
    leaves(j).forEach(l => { if (typeof l.v !== 'number') return; const last = l.path.filter(k => typeof k === 'string').slice(-1)[0] || '';
      if (!/^wh$|wh_?per|per_?wh|whpercell|wh_per_cell|batteries_?per_?(mw|kw|kwh|megawatt|watt)|cells_?per_?(mw|kw|kwh)|per_?(mw|kwh)$/i.test(last)) return;
      seen.push(f + ' ' + l.key + ' = ' + l.v);
      if (!named(f, l.key, null)) bad.push('A SECOND CONVERSION: ' + f + ' ' + l.key + ' = ' + l.v + ' (one battery\'s energy lives in ' + CONV + ' one.wh; name it under elsewhere with why, or read the one)'); }); });
  const scan = new Set(files.code); try { fs.readdirSync(path.join(ROOT, 'engine')).filter(f => /\.js$/.test(f)).forEach(f => scan.add('engine/' + f)); } catch (e) {}
  [...scan].forEach(f => { const t = W.read(f); if (t == null) return; const m = t.match(/\b(WH_PER_CELL|whPerCell|wattsToCells|wh_per_battery|WH_PER_BATTERY)\b/);
    if (!m) return; seen.push(f + ' ' + m[1]); if (!named(f, null, m[1])) bad.push('A SECOND CONVERSION IN CODE: ' + f + ' ' + m[1] + ' (name it under elsewhere with why, or read ' + CONV + ')'); });
  return { bad, seen };
}

/* ---------------- P3 THE SWEEP ---------------- */
function sweep(W, files) {
  const C = W.conv, all = stringsOf(W, files), hits = all.filter(x => units(x.s).length);
  const isLine = h => (C.lines || []).some(L => L.file === h.file && ((L.path && h.key === L.path) || (L.find && h.s.indexOf(L.find) >= 0)));
  const shown = h => !(C.not_shown || []).some(n => n.file === h.file && ((n.path && h.key != null && patRe(n.path).test(h.key)) || (n.find && h.s.indexOf(n.find) >= 0)));
  const bad = [], lines = [], notes = [];
  hits.forEach(h => { const where = h.file + (h.key != null ? ' ' + h.key : ':' + h.line), u = units(h.s).map(x => x.u).join(', ');
    if (isLine(h)) { lines.push(where); return; }
    if (!shown(h)) { notes.push(where); return; }
    bad.push((/\bbatter(y|ies)\b/i.test(h.s) ? 'SAYS BATTERIES BUT IS NOT ONE OF THE CONVERSION\'S LINES: ' : 'SAYS A POWER UNIT WITH NO BATTERIES BESIDE IT: ') + where + ' (' + u + ') "' + h.s.slice(0, 120) + '"'); });
  const stale = (C.not_shown || []).filter(n => !hits.some(h => n.file === h.file && ((n.path && h.key != null && patRe(n.path).test(h.key)) || (n.find && h.s.indexOf(n.find) >= 0))));
  return { bad, lines, notes, stale, strings: all.length, hits: hits.length, files: files.data.length + files.code.length };
}

/* ---------------- P4 EACH LINE ---------------- */
function lineFaults(W, L) {
  const C = W.conv, bad = [], name = L.id;
  const t = W.read(L.file); if (t == null) return ['LINE ' + name + ': its file ' + L.file + ' is gone'];
  let j; try { j = JSON.parse(t); } catch (e) { return ['LINE ' + name + ': ' + L.file + ' is not JSON']; }
  const s = at(j, L.path); if (typeof s !== 'string') return ['LINE ' + name + ': nothing at ' + L.file + ' ' + L.path];
  const figs = [], re = /\bbatteries\b/gi; let m;
  while ((m = re.exec(s))) { const f = figureBefore(s, m.index); if (f) figs.push(Object.assign(f, { at: m.index, after: s.slice(m.index + m[0].length, m.index + m[0].length + 24) })); }
  const want = exact(C, L);
  if (figs.length !== 1) bad.push('LINE ' + name + ': says ' + figs.length + ' battery figures, one is the rule (never a lecture): "' + s.slice(0, 140) + '"');
  else { const f = figs[0], k = figuresOf(f.n), r = Math.round(roundTo(want, k));
    if (f.digits) bad.push('LINE ' + name + ': the figure is in digits (' + f.said + '); a mouth says it in words');
    if (k > (C.say.figures || 3)) bad.push('LINE ' + name + ': says ' + k + ' figures (' + f.n + '); a person rounds to ' + (C.say.figures || 3) + ' at most');
    if (f.n !== r) bad.push('LINE ' + name + ': SAYS ' + f.n + ' BATTERIES, THE CONVERSION GIVES ' + Math.round(want) + ' (' + r + ' at the ' + k + ' figures it says): ' + (L.mw != null ? L.mw + ' MW a ' + L.per : L.kwh + ' kWh') + ' at ' + C.one.wh + ' Wh a battery');
    if (L.per) { const pm = f.after.match(/^\s+(?:a|an|every|each|per)\s+(second|minute|hour|day|night)\b/i); if (!pm || pm[1].toLowerCase() !== L.per) bad.push('LINE ' + name + ': the batteries are not said per ' + L.per + ' ("batteries' + f.after + '")'); } }
  const us = units(s);
  if (L.old) { const mine = us.filter(x => x.u.toLowerCase().indexOf(L.old.replace(/s$/, '')) >= 0);
    if (us.length > 1 || mine.length !== 1) bad.push('LINE ' + name + ': the old unit (' + L.old + ') is said ' + us.length + ' times; it stays once at most, beside the batteries');
    else { const f = figureBefore(s, mine[0].at), base = mine[0].u.toLowerCase().replace(/-/g, '').replace(/s$/, ''), per = MW_PER[base];
      if (f && per && f.n * per !== L.mw) bad.push('LINE ' + name + ': the old unit says ' + f.n + ' ' + mine[0].u + ', the line\'s power is ' + L.mw + ' MW'); } }
  else if (us.length) bad.push('LINE ' + name + ': names ' + us.map(x => x.u).join(', ') + ' and the line has no old unit named; only the man whose trade it was keeps it');
  let face = null; try { if (typeof L.face === 'string') face = objAt(j, L.face); else if (L.face && L.face.file) face = objAt(JSON.parse(W.read(L.face.file)), L.face.path); } catch (e) {}
  if (!(face && face.name && face.look)) bad.push('LINE ' + name + ': no face (rule 32: text from a mouth with a portrait): ' + JSON.stringify(L.face));
  if (/(^|\.)t$/.test(L.path) || /opts\[[^\]]+\]\.t$/.test(L.path)) bad.push('LINE ' + name + ': is a choice the player says; the player never says it (9/21)');
  if (!/\.what$/.test(L.path) && !/[.!?]["']?$/.test(s.trim())) bad.push('LINE ' + name + ': not a whole sentence (rule 552)');
  return bad;
}

/* ---------------- P1 THE CONVERSION ---------------- */
function convFaults(C) {
  const bad = [];
  if (C.draft !== true) bad.push('the conversion is not draft:true');
  if (!(C.one && C.one.wh >= 2.4 && C.one.wh <= 3.9)) bad.push('one battery is ' + (C.one && C.one.wh) + ' Wh; a real AA holds 2.4 to 3.9');
  if (!(C.car && C.car.aa === Math.round(C.car.wh / C.one.wh))) bad.push('a car battery is ' + (C.car && C.car.aa) + ' batteries, its ' + (C.car && C.car.wh) + ' Wh says ' + Math.round(C.car.wh / C.one.wh));
  (C.worked || []).forEach(w => { const f = figureBefore(w.says + ' batteries', (w.says + ' ').length), want = exact(C, w);
    if (!f || f.digits) { bad.push('worked ' + w.id + ': "' + w.says + '" is not a number said in words'); return; }
    const k = figuresOf(f.n), r = Math.round(roundTo(want, k));
    if (f.n !== r || k > (C.say.figures || 3)) bad.push('worked ' + w.id + ': says ' + f.n + ', the conversion gives ' + Math.round(want) + ' (' + r + ' at ' + k + ' figures)'); });
  return bad;
}

/* ---------------- the five legs on one world ---------------- */
function judge(W, files) {
  const conv = convFaults(W.conv), one = onePlace(W, files), sw = sweep(W, files), lines = [];
  (W.conv.lines || []).forEach(L => lineFaults(W, L).forEach(b => lines.push(b)));
  return { conv, one, sw, lines, all: conv.concat(one.bad, sw.bad, lines) };
}

function data() {
  console.log('\n-- the conversion and every line (' + CONV + ') --');
  const W = world(), C = W.conv, files = liveFiles(), J = judge(W, files);
  const brief = { s2000: Math.round(exact(C, { mw: 2000, per: 'second' })), h2000: Math.round(exact(C, { mw: 2000, per: 'hour' })), s2080: Math.round(exact(C, { mw: 2080, per: 'second' })), house: Math.round(exact(C, { kwh: 30 })), car: Math.round(exact(C, { kwh: 0.6 })) };
  ok('P1 THE CONVERSION: one battery is one AA at ' + C.one.wh + ' Wh, a car battery ' + C.car.aa + '; the brief\'s sums at this one number: 2,000 MW is ' + brief.s2000 + ' a second and ' + brief.h2000 + ' an hour, the dam\'s 2,080 is ' + brief.s2080 + ', an old house ' + brief.house + ' a day, a car ' + brief.car + '; ' + (C.worked || []).length + ' worked sums each say the conversion\'s number',
    !J.conv.length && brief.s2000 === 185185 && brief.h2000 === 666666667 && brief.s2080 === 192593 && brief.house === 10000 && brief.car === 200, J.conv.join(' | '));
  ok('P2 ONE PLACE: no live data file or script carries its own energy for a battery but the ' + (C.elsewhere || []).length + ' named under elsewhere (' + J.one.seen.length + ' seen: ' + J.one.seen.slice(0, 6).join('; ') + ')', !J.one.bad.length, J.one.bad.slice(0, 3).join(' | '));
  ok('P3 THE SWEEP: ' + J.sw.strings + ' readable strings in ' + J.sw.files + ' live files; ' + J.sw.hits + ' name a power unit: ' + J.sw.lines.length + ' are the conversion\'s lines, ' + J.sw.notes.length + ' are notes no screen draws (named with why), 0 anything else',
    !J.sw.bad.length && J.sw.lines.length >= 1, J.sw.bad.slice(0, 4).join(' | '));
  if (args.includes('--hits')) J.sw.lines.concat(J.sw.notes).forEach(h => console.log('  hit   ' + h));
  if (J.sw.stale.length) console.log('  note  ' + J.sw.stale.length + ' not_shown entr' + (J.sw.stale.length === 1 ? 'y matches' : 'ies match') + ' nothing now (strike it when its file moves on): ' + J.sw.stale.map(n => n.file + ' ' + (n.path || n.find)).join('; '));
  ok('P4 EACH LINE SAYS THE CONVERSION: ' + (C.lines || []).length + ' lines (' + (C.lines || []).map(L => L.id).join(', ') + '): one figure, in words, rounded the way a person says it, per its stretch of time, the old unit once at most and only where it is named, a face, never the player, a whole sentence',
    !J.lines.length && (C.lines || []).length >= 4, J.lines.slice(0, 4).join(' | '));
  /* P5 the writers */
  const joined = f => (W.read(f) || '').replace(/(["'])\s*\n\s*\1/g, '');
  const wr = (C.lines || []).filter(L => L.written_by).map(L => { const s = at(JSON.parse(W.read(L.file)), L.path); return [L.id, L.written_by, joined(L.written_by).indexOf(s) >= 0]; });
  ok('P5 THE WRITERS AGREE: ' + wr.map(w => w[0] + ' in ' + path.basename(w[1])).join(', ') + ': a re-run writes the same words, never the old ones back', wr.length >= 3 && wr.every(w => w[2]), wr.filter(w => !w[2]).map(w => w[0] + ' not in ' + w[1]).join('; '));
  /* P6 planted */
  const loc = 'records/target/bb/locations.json', rp = 'records/target/bb/real_places.json';
  const lj = JSON.parse(W.read(loc)), lineSay = lj.region['HOOVER DAM'].says;
  const withSay = (s) => { const o = clone(lj); o.region['HOOVER DAM'].says = s; return JSON.stringify(o, null, 1); };
  const plant = (name, over, re) => { const P = world(over), r = judge(P, files); const hit = r.all.some(x => re.test(x)); return [name, hit, r.all.length]; };
  const rpj = JSON.parse(W.read(rp)); const rp2 = clone(rpj); const victim = rp2.places.find(p => p.visit && p.visit.says && p.id !== 'clark_station' && p.id !== 'lenzie_station');
  victim.visit.says = victim.visit.says + ' The old panels made forty megawatts.';
  const lj2 = clone(lj); lj2.wh_per_battery = 2.4;
  const P6 = [
    plant('the conversion moved to 2.4 Wh', { conv: Object.assign(clone(C), { one: Object.assign(clone(C.one), { wh: 2.4 }), car: Object.assign(clone(C.car), { aa: 250 }) }) }, /LINE the_last_lineman: SAYS 185000 BATTERIES, THE CONVERSION GIVES 231481/),
    plant('his old line put back', { files: { [loc]: withSay('Two thousand megawatts when the river gives, mano. Most years it does not.') } }, /LINE the_last_lineman: says 0 battery figures/),
    plant('a new line with megawatts and no batteries', { files: { [rp]: JSON.stringify(rp2, null, 1) } }, new RegExp('SAYS A POWER UNIT WITH NO BATTERIES BESIDE IT: records/target/bb/real_places\\.json places\\[id=' + victim.id + '\\]')),
    plant('a second conversion in another file', { files: { [loc]: JSON.stringify(lj2, null, 1) } }, /A SECOND CONVERSION: records\/target\/bb\/locations\.json wh_per_battery = 2\.4/),
    plant('the figure in digits', { files: { [loc]: withSay(lineSay.replace('a hundred and eighty-five thousand batteries', '185,000 batteries')) } }, /LINE the_last_lineman: the figure is in digits/),
    plant('the old unit said twice', { files: { [loc]: withSay(lineSay + ' Two thousand megawatts, mano.') } }, /LINE the_last_lineman: the old unit \(megawatts\) is said 2 times/)
  ];
  ok('P6 PLANTED: ' + P6.map(p => p[0]).join('; ') + ': every one red by its own words', P6.every(p => p[1]), P6.filter(p => !p[1]).map(p => p[0] + ' (' + p[2] + ' faults, none its own)').join('; '));
}

/* ---------------- P7 the real page ---------------- */
async function glass() {
  console.log('\n-- the demo, a phone upright 390 x 844 --');
  const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
  const d = await open({ profile: 'phone_portrait', fog: true, arm: 'window.__PLACE_VISITS_ON = true;' });   /* a scripted browser meets a place's card only when it asks (the road's rule) */
  const fr = d.fr, pg = d.page, errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  try {
    for (let i = 0; i < 240; i++) {
      if (await fr.evaluate(() => !!(window.BOH_REAL_PLACES && BOH_REAL_PLACES.loaded && window.BOH_REGION && BOH_REGION.ready && window.BohemiaPlaceVisits && window.BohemiaLocations && BohemiaLocations.ready()
        && typeof om !== 'undefined' && om.n && typeof MODE !== 'undefined' && MODE === 'city' && typeof ctBases === 'function' && ctBases()))) break;
      await pg.waitForTimeout(500);
    }
    try { await d.toMap(); } catch (e) {}
    await pg.waitForTimeout(1500);
    const cards = {};
    for (const want of [{ k: 'dam', region: 'HOOVER DAM' }, { k: 'clark', real: 'clark_station' }, { k: 'lenzie', region: 'LENZIE STATION' }]) {
      cards[want.k] = await fr.evaluate(async (w) => {
        const PV = BohemiaPlaceVisits, wait = ms => new Promise(z => setTimeout(z, ms));
        try { PV.close(false); } catch (e) {} try { loopClose(); } catch (e) {}
        PV.reset();
        let t = null;
        if (w.region) { const q = (BOH_REGION.places || []).find(p => p.name === w.region); if (q) t = BOH_REGION.placeAt(q.x, q.y, 0); }
        else { const c = BOH_REAL_PLACES.cellsNow().find(p => p.id === w.real); if (c) t = { name: c.name, x: c.x, y: c.y, tier: c.tier, real: c.id, kind: c.kind, role: 'place' }; }
        if (!t) return { none: true };
        city.x = t.x; city.y = t.y; loopOpenTown(t); await wait(900);
        const pc = document.getElementById('placecard'); if (!pc) return { card: false };
        const tx = s => { const e = pc.querySelector(s); return e ? e.textContent.trim() : ''; };
        const img = pc.querySelector('img, canvas');
        return { card: true, say: tx('.u-say'), name: tx('.u-name'), who: tx('.u-who'), all: pc.textContent.replace(/\s+/g, ' ').trim(), face: !!img };
      }, want);
      if (want.k === 'dam' && SHOTDIR) { try { fs.mkdirSync(SHOTDIR, { recursive: true }); await pg.screenshot({ path: path.join(SHOTDIR, 'the_lineman_phone_portrait.png') }); } catch (e) {} }
      if (want.k === 'clark' && SHOTDIR) { try { await pg.screenshot({ path: path.join(SHOTDIR, 'the_operator_phone_portrait.png') }); } catch (e) {} }
    }
    const C = JSON.parse(fs.readFileSync(path.join(ROOT, CONV), 'utf8'));
    const lone = (s) => units(s || '').length === 0 || /\bbatteries\b/i.test(s || '');
    const D = cards.dam || {}, K = cards.clark || {}, Z = cards.lenzie || {};
    ok('P7a THE DAM ON THE MAP: THE LAST LINEMAN\'s card says it in batteries, the old word once beside it ("' + (D.say || '').slice(0, 110) + '...")',
      D.card && /THE LAST LINEMAN/.test(D.all) && /a hundred and eighty-five thousand batteries a second/.test(D.say) && units(D.all).length === 1 && lone(D.all) && D.face, JSON.stringify(D).slice(0, 300));
    ok('P7b CLARK STATION: THE LAST OPERATOR says the plant in batteries ("' + ((K.say || '').match(/[^.]*batteries a second[^.]*\./) || [''])[0].trim() + '")',
      K.card && /THE LAST OPERATOR/.test(K.all) && /a hundred thousand batteries a second/.test(K.say) && !units(K.all).length && K.face, JSON.stringify(K).slice(0, 300));
    ok('P7c LENZIE STATION: THE TURBINE WATCHER says it in batteries, his line whole ("' + ((Z.say || '').match(/[^.]*batteries a second[^.]*\./) || [''])[0].trim() + '")',
      Z.card && /THE TURBINE WATCHER/.test(Z.all) && /a hundred thousand batteries a second/.test(Z.say) && /There's been no gas for the three turbines since the dollar died, hermano\./.test(Z.say) && !units(Z.all).length && Z.face, JSON.stringify(Z).slice(0, 300));
    ok('P7d nothing threw while the three cards opened', !errs.length, errs.slice(0, 3).join(' | '));
    void C;
  } finally { try { await d.close(); } catch (e) {} }
}

(async () => {
  console.log('THE POWER IS SAID IN BATTERIES (VAMILY rule 598; ' + CONV + ')');
  try { data(); } catch (e) { ok('the data legs ran', false, e.stack); }
  if (!DATA_ONLY) { try { await glass(); } catch (e) { ok('the page legs ran', false, String(e && e.stack || e).slice(0, 400)); } }
  console.log('\nTHE POWER IS SAID IN BATTERIES: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
