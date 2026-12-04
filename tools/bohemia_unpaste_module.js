#!/usr/bin/env node
/* ============================================================================
   UNPASTE A MODULE (PLUMBER 9, 11/28/26, VAMILY rule 495(b) and the road's R1).

   A module pasted whole into a page is the same code in two places. This tool takes ONE such copy out and puts a plain
   <script src> in its place, cutting the page's script element in two around it, so the module still runs in the same
   place and order. It is the method of round 1 (engine/bohemia_ending.js, records/BOHEMIA_PLUMBER_NINE_THE_PUBLISHERS_
   READ_11_27_26.md s5) made into one command, so every move is checked the same way. It refuses unless ALL of these hold:

     F  FRESH: the module's file appears in the page byte for byte, once (a copy that differs is its owner's call first:
        which body is right), with its banner on the line before (and its closer after, when it has one), and no other
        banner for it is left, so the module keeper (tools/bohemia_city_module_resync.py) can never paste it back.
     D  DEPTH: the cut is at depth 0 of its script element, outside any string, template or regex.
     S  STRICT: the element has no 'use strict' prologue of its own (if it had, the half after the cut would lose it).
     H  HOISTING: nothing in the element above the cut, and nothing in the module, NAMES a function or var declared at
        the top level below the cut in code that runs while the page loads (a top-level statement or a self-running
        function). Inside a function that runs later is fine: by then the whole page has run.

   It then LISTS, never edits, what else may hold the copy: the tools that wrote it (a "self-healing" paste tool puts a
   missing copy back; teach it the tag, as tools/bohemia_city_ending_patch.py was taught) and the gates that name the
   module. Prove the move with tools/bohemia_golden_page.js before and after.

     node tools/bohemia_unpaste_module.js --page slices/BOHEMIA_CITY_WORLD.html --module engine/bohemia_blackbox.js
     node tools/bohemia_unpaste_module.js ... --write          (make the cut)
     node tools/bohemia_unpaste_module.js --page slices/BOHEMIA_CITY_WORLD.html --scan   (every pasted module, checked)
   ============================================================================ */
'use strict';
const fs = require('fs');
const path = require('path');
const R = require('./bohemia_publisher_read.js');
const ROOT = path.resolve(__dirname, '..');

const argv = process.argv.slice(2);
const opt = k => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : null; };

// ---- what runs while the page loads: a name used in code that is not inside any function that waits to be called,
// and not declared by one of the self-running functions around it (its parameters, vars, lets, consts, functions, catches)
function bodies(view) {
  const out = []; let m;
  const re = /\bfunction\b\s*\*?\s*([A-Za-z_$][\w$]*)?\s*\(/g;
  while ((m = re.exec(view))) {
    const p0 = m.index + m[0].length - 1;
    let i = p0, d = 0;
    for (; i < view.length; i++) { if (view[i] === '(') d++; else if (view[i] === ')') { d--; if (d === 0) break; } }
    const params = view.slice(p0 + 1, i);
    let b = i + 1; while (b < view.length && /\s/.test(view[b])) b++;
    if (view[b] !== '{') continue;
    let e = b, dd = 0; for (; e < view.length; e++) { if (view[e] === '{') dd++; else if (view[e] === '}') { dd--; if (dd === 0) break; } }
    const tail = view.slice(e + 1, e + 8).replace(/\s/g, '');
    const pre = view.slice(Math.max(0, m.index - 3), m.index).replace(/\s/g, '');
    const runsNow = /^\)?\(|^\)?\.call\(|^\)?\.apply\(/.test(tail) && (/[(!+~;,=]$/.test(pre) || pre === '');
    out.push({ s: p0, e, runsNow, params });          // from its '(': a parameter's name belongs to the function
  }
  const ar = /=>\s*\{/g;
  while ((m = ar.exec(view))) {
    const b = m.index + m[0].length - 1; let e = b, dd = 0;
    for (; e < view.length; e++) { if (view[e] === '{') dd++; else if (view[e] === '}') { dd--; if (dd === 0) break; } }
    out.push({ s: b, e, runsNow: false, params: '' });
  }
  return out;
}
function declaredIn(view, f) {
  if (f.declared) return f.declared;
  const body = view.slice(f.s, f.e), set = new Set();
  for (const mm of (f.params || '').matchAll(/[A-Za-z_$][\w$]*/g)) set.add(mm[0]);
  for (const mm of body.matchAll(/\b(?:var|let|const)\s+([^;=]+?)(?:=|;|\bin\b|\bof\b|$)/gm)) for (const nn of mm[1].matchAll(/[A-Za-z_$][\w$]*/g)) set.add(nn[0]);
  for (const mm of body.matchAll(/\b(?:var|let|const)\s+[A-Za-z_$][\w$]*\s*=[^,;]*(?:,\s*([A-Za-z_$][\w$]*)\s*=?)+/g)) if (mm[1]) set.add(mm[1]);
  for (const mm of body.matchAll(/,\s*([A-Za-z_$][\w$]*)\s*=(?!=)/g)) set.add(mm[1]);
  for (const mm of body.matchAll(/\bfunction\s*\*?\s*([A-Za-z_$][\w$]*)/g)) set.add(mm[1]);
  for (const mm of body.matchAll(/\bcatch\s*\(\s*([A-Za-z_$][\w$]*)/g)) set.add(mm[1]);
  for (const mm of body.matchAll(/\bclass\s+([A-Za-z_$][\w$]*)/g)) set.add(mm[1]);
  return (f.declared = set);
}
function loadTimeUses(src, names) {
  const kind = R.lexJS(src), view = R.codeView(src, kind);
  const fb = bodies(view); const hits = [];
  if (!names.size) return hits;
  const re = /(^|[^\w$.])([A-Za-z_$][\w$]*)/g; let m;
  while ((m = re.exec(view))) {
    const nm = m[2]; if (!names.has(nm)) continue;
    const at = m.index + m[1].length;
    // an object key ({ x: 1 } or , x: 1) is not a use
    const nx = view.slice(at + nm.length).match(/^\s*(\S)/), pv = view.slice(0, at).match(/(\S)\s*$/);
    if (nx && nx[1] === ':' && pv && (pv[1] === '{' || pv[1] === ',')) continue;
    const enclosing = fb.filter(f => f.s < at && at < f.e);
    if (!enclosing.every(f => f.runsNow)) continue;                 // inside a function that waits: it runs after the page
    if (enclosing.some(f => declaredIn(view, f).has(nm))) continue;   // its own local
    hits.push({ name: nm, at });
  }
  return hits;
}
function topLevelNames(src) {
  const kind = R.lexJS(src), view = R.codeView(src, kind);
  const names = new Set();
  for (const f of R.functionsOf({ view, src, kind })) if (f.depth === 0) names.add(f.name);
  let d = 0;
  for (let i = 0; i < view.length; i++) {
    const c = view[i];
    if (c === '{' || c === '(' || c === '[') d++; else if (c === '}' || c === ')' || c === ']') d--;
    else if (d === 0 && c === 'v' && view.startsWith('var ', i) && !/[\w$.]/.test(view[i - 1] || '')) {
      let j = i + 4, piece = '';
      while (j < view.length && view[j] !== ';' && view[j] !== '\n') piece += view[j++];
      for (const mm of piece.matchAll(/(?:^|,)\s*([A-Za-z_$][\w$]*)/g)) names.add(mm[1]);
    }
  }
  return names;
}
function depthAt(view, o) { let d = 0; for (let i = 0; i < o; i++) { const c = view[i]; if (c === '{' || c === '(' || c === '[') d++; else if (c === '}' || c === ')' || c === ']') d--; } return d; }

function plan(pageRel, modRel) {
  const page = fs.readFileSync(path.join(ROOT, pageRel), 'utf8');
  const mod = fs.readFileSync(path.join(ROOT, modRel), 'utf8');
  const base = path.basename(modRel);
  const fails = [], notes = [];
  // F
  const n = page.split(mod).length - 1;
  if (n !== 1) return { ok: false, fails: ['F the module is in the page byte for byte ' + n + ' times (needs once: a copy that differs is its owner\'s call first)'] };
  const ms = page.indexOf(mod), me = ms + mod.length;
  const lineStart = o => page.lastIndexOf('\n', o - 1) + 1;
  const prevLineS = lineStart(ms - 1), prevLine = page.slice(prevLineS, ms - 1);
  const bannerRe = new RegExp('^/\\* ={4} (?:end |/)?' + modRel.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&') + '\\b.*={4} \\*/\\s*$');
  if (!bannerRe.test(prevLine)) fails.push('F the line before the module is not its banner: ' + JSON.stringify(prevLine.slice(0, 80)));
  let cutS = prevLineS, cutE = me;
  // the closer is the next line that is not blank (the module keeper pastes some bodies with a blank line before it)
  let nl = me;
  while (true) {
    const e = page.indexOf('\n', nl), line = page.slice(nl, e < 0 ? page.length : e);
    if (bannerRe.test(line)) { cutE = (e < 0 ? page.length : e + 1); break; }
    if (line.trim() !== '' || e < 0) break;
    nl = e + 1;
  }
  const rest = page.slice(0, cutS) + page.slice(cutE);
  const left = rest.split('\n').filter(l => bannerRe.test(l));
  if (left.length) fails.push('F another banner for it is left in the page: ' + left.length);
  // the element
  const elOpen = page.lastIndexOf('<script', cutS), elClose = page.indexOf('</script', cutE);
  const openTagEnd = page.indexOf('>', elOpen) + 1;
  if (elOpen < 0 || elClose < 0 || /\bsrc\s*=/.test(page.slice(elOpen, openTagEnd)) || page.lastIndexOf('</script', cutS) > elOpen)
    return { ok: false, fails: fails.concat(['D the copy is not inside one inline script element']) };
  const el = page.slice(openTagEnd, elClose);
  const a = cutS - openTagEnd, b = cutE - openTagEnd;
  const kind = R.lexJS(el), view = R.codeView(el, kind);
  // D
  const dA = depthAt(view, a), dB = depthAt(view, b);
  if (dA !== 0 || dB !== 0) fails.push('D the cut is at depth ' + dA + ' and ' + dB + ' (needs 0 and 0)');
  if ((kind[a] === 2 || kind[a] === 3) || (kind[b - 1] === 2 || kind[b - 1] === 3)) fails.push('D the cut is inside a string or regex');
  // S
  const firstCode = view.search(/\S/);
  if (firstCode >= 0 && /^['"]use strict['"]/.test(el.slice(firstCode))) fails.push('S the element starts with a use-strict prologue');
  // H
  const before = el.slice(0, a), modTxt = el.slice(a, b), after = el.slice(b);
  const below = topLevelNames(after);
  const hA = loadTimeUses(before, below), hM = loadTimeUses(modTxt, below);
  const lineOfEl = o => page.slice(0, openTagEnd + o).split('\n').length;
  if (hA.length) fails.push('H above the cut, code that runs at load names ' + hA.length + ' thing(s) declared below: ' + hA.slice(0, 6).map(h => h.name + ' (line ' + lineOfEl(h.at) + ')').join(', '));
  if (hM.length) fails.push('H the module, at load, names ' + hM.length + ' thing(s) declared below: ' + hM.slice(0, 6).map(h => h.name).join(', '));
  notes.push('the element: lines ' + lineOfEl(0) + ' to ' + lineOfEl(el.length) + '; the cut: lines ' + lineOfEl(a) + ' to ' + lineOfEl(b) + '; ' + below.size + ' top-level names below it');
  // what else holds the copy
  const tools = [], gates = [];
  for (const [dir, arr] of [['tools', tools], ['gates', gates]]) for (const f of fs.readdirSync(path.join(ROOT, dir))) {
    if (!/\.(py|js)$/.test(f) || f === 'bohemia_unpaste_module.js') continue;
    let t; try { t = fs.readFileSync(path.join(ROOT, dir, f), 'utf8'); } catch (_) { continue; }
    if (t.includes(base)) arr.push(dir + '/' + f);
  }
  const rel = path.relative(path.dirname(pageRel), modRel).replace(/\\/g, '/');
  const tag = '<script src="' + rel + '"></script>';
  // THE TAGS STAY ONE RUN (12/4): a cut that leaves its element holding nothing but this tool's own note joins the tag run
  // above it, and a cut that leaves nothing after it closes no empty element, so modules side by side become tags side by
  // side, never a ladder of empty script elements (the publisher's read, rule 495(d)).
  const preEmpty = view.slice(0, a).trim() === '' && (el.slice(0, a).trim() === '' || OUR_NOTE.test(el.slice(0, a).trim()));
  const runAbove = /<script src="[^"]*"><\/script>\n$/.test(page.slice(Math.max(0, elOpen - 300), elOpen));
  const postEmpty = el.slice(b).trim() === '';
  return { ok: !fails.length, fails, notes, cutS, cutE, tag, tools, gates, page,
    join: preEmpty && runAbove, elOpen, elClose, postEmpty };
}

// the note this tool writes above a run of tags (and the older one-module notes it wrote before 12/4, read so it can join them)
const NOTE = '/* THE TAGS BELOW LOAD THEIR MODULES FROM THEIR FILES (PLUMBER 9, VAMILY rule 495(b): one thing, one place). Each module sat\n' +
  '   pasted here byte for byte; this script element is cut around them, so each runs in the same place and order.\n' +
  '   tools/bohemia_unpaste_module.js checked every cut (fresh, depth 0, no strict prologue, nothing above calls below while the\n' +
  '   page loads); records/BOHEMIA_PLUMBER_NINE_THE_PUBLISHERS_READ_11_27_26.md. */\n';
const OUR_NOTE = /^\/\* (?:THE TAGS BELOW LOAD THEIR MODULES FROM THEIR FILES|THE ENDING LOADS FROM ITS FILE|(?:engine|slices)\/[\w.\/]+ LOADS FROM ITS FILE) \(PLUMBER 9(?:(?!\*\/)[\s\S])*\*\/$/;

// the note above the run that ends just before `at` becomes the run's note (one note for the run, never one per tag)
function renoteRun(page, at) {
  let s = at;
  while (true) { const p = page.lastIndexOf('\n', s - 2) + 1; if (/^<script src="[^"]*"><\/script>\n$/.test(page.slice(p, s))) s = p; else break; }
  if (!page.slice(0, s).endsWith('</script>\n')) return page;
  const closeAt = s - '</script>\n'.length, cs = page.lastIndexOf('/*', closeAt);
  if (cs < 0 || !OUR_NOTE.test(page.slice(cs, closeAt).trim()) || page.slice(cs, closeAt) === NOTE) return page;
  return page.slice(0, cs) + NOTE + page.slice(closeAt);
}

// JOIN THE RUNS THIS TOOL LEFT BEFORE 12/4: an element holding only its note between two tags goes, the run keeps one note
function tidy(page) {
  const re = /(<script src="[^"]*"><\/script>\n)<script>\n((?:(?!<\/script>)[\s\S])*?)<\/script>\n(?=<script src=")/g;
  let out = '', last = 0, m, n = 0;
  while ((m = re.exec(page))) {
    if (m[2].trim() !== '' && !OUR_NOTE.test(m[2].trim())) continue;
    out += page.slice(last, m.index) + m[1]; last = m.index + m[0].length; n++;
  }
  out += page.slice(last);
  let at = 0;
  while ((at = out.indexOf('</script>\n<script src="', at)) >= 0) {
    const nextLine = out.indexOf('\n', at + 10) + 1;
    if (out.startsWith('<script src="', nextLine)) { const before = out; out = renoteRun(out, at + '</script>\n'.length); at += out.length - before.length; }
    at += 10;
  }
  return { out, n };
}

function cut(p) {
  // what the page becomes: the tag where the copy was, joined to the run above it when the element above held nothing else
  let head, tail;
  if (p.join) head = p.page.slice(0, p.elOpen);
  else head = p.page.slice(0, p.cutS) + NOTE + '</script>\n';
  if (p.postEmpty) tail = p.page.slice(p.elClose + '</script>'.length).replace(/^\n/, '');
  else tail = '<script>\n' + p.page.slice(p.cutE);
  let out = head + p.tag + '\n' + tail;
  if (p.join) out = renoteRun(out, head.length);
  return out;
}

function main() {
  const pageRel = opt('--page');
  if (!pageRel) { console.error('--page slices/<PAGE>.html is needed'); process.exit(2); }
  if (argv.includes('--tidy')) {
    const page = fs.readFileSync(path.join(ROOT, pageRel), 'utf8');
    const t = tidy(page);
    console.log('TIDY ' + pageRel + ': ' + t.n + ' empty element(s) between tags joined; ' + (page.length - t.out.length) + ' bytes'
      + (argv.includes('--write') ? ' WRITTEN' : ' (dry run: --write)'));
    if (argv.includes('--write') && t.out !== page) fs.writeFileSync(path.join(ROOT, pageRel), t.out);
    return;
  }
  if (argv.includes('--scan')) {
    const page = fs.readFileSync(path.join(ROOT, pageRel), 'utf8');
    const mods = [...new Set([...page.matchAll(/^\/\* ={4} ((?:engine|slices)\/[A-Za-z0-9_]+\.js)\b.*={4} \*\/\s*$/gm)].map(m => m[1]))];
    let ready = 0;
    for (const m of mods) {
      if (!fs.existsSync(path.join(ROOT, m))) continue;
      const p = plan(pageRel, m);
      if (p.ok) ready++;
      console.log((p.ok ? 'READY  ' : 'NOT    ') + m + (p.ok ? '  tools ' + p.tools.length + ', gates ' + p.gates.length : '  ' + p.fails[0]));
    }
    console.log('\n' + ready + ' of ' + mods.length + ' pasted modules in ' + pageRel + ' pass F, D, S and H');
    return;
  }
  const modRel = opt('--module');
  const p = plan(pageRel, modRel);
  console.log('UNPASTE ' + modRel + ' FROM ' + pageRel);
  for (const n of p.notes || []) console.log('  ' + n);
  for (const f of p.fails) console.log('  REFUSED: ' + f);
  if (!p.ok) process.exit(1);
  console.log('  F D S H: all hold');
  console.log('  tools that name it (a paste tool that self-heals must learn the tag): ' + (p.tools.join(', ') || 'none'));
  console.log('  gates that name it (read them): ' + (p.gates.join(', ') || 'none'));
  const out = cut(p);
  if (p.join) console.log('  the element above held only the note: the tag joins the run of tags above it');
  if (!argv.includes('--write')) { console.log('  (dry run: --write makes the cut, ' + (p.cutE - p.cutS) + ' bytes become a tag)'); return; }
  fs.writeFileSync(path.join(ROOT, pageRel), out);
  console.log('  WRITTEN: ' + (p.cutE - p.cutS) + ' bytes became ' + p.tag + '. Now: node tools/bohemia_golden_page.js --page ' + pageRel);
}
main();
