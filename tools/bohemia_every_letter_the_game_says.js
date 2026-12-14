#!/usr/bin/env node
/* ============================================================================
   EVERY LETTER THE GAME SAYS (FONT ONE, 12/14/26) -- ask row 1165, VAMILY rule 644(f).

   Paolo 12/13: 'if you wanted to translate the languages would that be easy to do?' Measured the same turn: the
   game's three fonts carried 116 letters each, English only, while the people already speak Spanglish
   ('Inspección', 'señor'). Every one of those accents fell through to whatever face the browser had, a second
   typeface sitting inside a sentence. This tool is the ONE measurement of what the game can put in front of him:
   every letter in every string of every file the demo can load. The gate (gates/every_letter_has_our_face_gate.js)
   and the proof sheet REQUIRE it rather than copy it, so the two can never count different things.

   WHAT COUNTS AS THE GAME'S TEXT, said plainly so nobody has to guess:
     THE FILES: a crawl from slices/BOHEMIA_DEMO.html (the thing in his hands). Every string in a file that names
       another published .js / .json / .html / .css file pulls that file in, resolved the way the browser resolves
       it (from slices/, where every page lives). Every engine/*.js and slices/bohemia_*.js module is in as well,
       because some are named by a list and joined at run time, and a crawl cannot see a name it has to build.
     THE STRINGS: in JavaScript, every string and template literal, with its escapes decoded (an n-tilde written as
       a backslash-u escape is an n-tilde); comments and regular expressions are NOT text (a regex's range of letters is a rule, not a word).
       In JSON, every string value. In HTML, the words between tags and every attribute value (a title, a
       placeholder), with entities decoded, and the scripts and styles inside it as above. In CSS, every quoted
       string (a ::before's content is a word on screen).
   It is a superset on purpose: a string a player never sees costs one glyph to cover, a word he sees in the wrong
   face costs the look of the whole line, and only one of those two is cheap.

     node tools/bohemia_every_letter_the_game_says.js            # every letter outside plain ASCII, where it lives
     node tools/bohemia_every_letter_the_game_says.js --files    # the files the crawl reached
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.dirname(__dirname);
let PUBLISHED = null;
try { PUBLISHED = require(path.join(ROOT, 'tools', 'bohemia_publish_list.js')).ROOTS; } catch (e) { PUBLISHED = ['slices', 'engine', 'records/target']; }
const isPublished = rel => PUBLISHED.some(r => rel === r || rel.indexOf(r + '/') === 0);

/* ---- the JavaScript lexer: strings out, comments and regexes skipped ----------------------------- */
const REGEX_AFTER_WORD = new Set(['return', 'typeof', 'instanceof', 'in', 'of', 'new', 'delete', 'void', 'throw',
  'case', 'do', 'else', 'yield', 'await']);
function decodeEscapes(s) {
  return s.replace(/\\(u\{([0-9a-fA-F]+)\}|u([0-9a-fA-F]{4})|x([0-9a-fA-F]{2})|([0-7]{1,3})|\r\n|[\s\S])/g,
    (m, all, cp, u4, x2, oct) => {
      if (cp) return String.fromCodePoint(parseInt(cp, 16));
      if (u4) return String.fromCharCode(parseInt(u4, 16));
      if (x2) return String.fromCharCode(parseInt(x2, 16));
      if (oct) return oct === '0' ? '\0' : String.fromCharCode(parseInt(oct, 8));
      const c = all;
      if (c === 'n') return '\n'; if (c === 't') return '\t'; if (c === 'r') return '\r';
      if (c === 'b') return '\b'; if (c === 'f') return '\f'; if (c === 'v') return '\v';
      if (c === '\n' || c === '\r\n' || c === ' ' || c === ' ') return '';
      return c;
    });
}
/* returns the string literals of a script, decoded; never throws on odd input (a gate must not die on one file) */
function jsStrings(src) {
  const out = [];
  const n = src.length;
  let i = 0, prev = '';          // prev: the kind of the last significant token: 'word:<w>', 'num', 'str', ')', ']', '}', 'op'
  const tmpl = [];               // a stack of brace depths, one per open ${ inside a template
  const isIdStart = c => /[A-Za-z_$À-￿]/.test(c);
  const isId = c => /[A-Za-z0-9_$À-￿]/.test(c);
  function readTemplate() {      // at the char after ` or after the } that closes a ${
    let buf = '';
    while (i < n) {
      const c = src[i];
      if (c === '\\') { buf += src.substr(i, 2); i += 2; continue; }
      if (c === '`') { i++; out.push(decodeEscapes(buf)); prev = 'str'; return; }
      if (c === '$' && src[i + 1] === '{') { i += 2; out.push(decodeEscapes(buf)); tmpl.push(0); prev = 'op'; return; }
      buf += c; i++;
    }
    out.push(decodeEscapes(buf));
  }
  while (i < n) {
    const c = src[i], d = src[i + 1];
    if (c === '/' && d === '/') { const e = src.indexOf('\n', i); i = e < 0 ? n : e; continue; }
    if (c === '/' && d === '*') { const e = src.indexOf('*/', i + 2); i = e < 0 ? n : e + 2; continue; }
    if (c === '<' && src.startsWith('<!--', i)) { const e = src.indexOf('\n', i); i = e < 0 ? n : e; continue; }
    if (c === "'" || c === '"') {
      let j = i + 1, buf = '';
      while (j < n && src[j] !== c && src[j] !== '\n') { if (src[j] === '\\') { buf += src.substr(j, 2); j += 2; } else buf += src[j++]; }
      out.push(decodeEscapes(buf)); i = j + 1; prev = 'str'; continue;
    }
    if (c === '`') { i++; readTemplate(); continue; }
    if (c === '{') { if (tmpl.length) tmpl[tmpl.length - 1]++; i++; prev = 'op'; continue; }
    if (c === '}') {
      if (tmpl.length && tmpl[tmpl.length - 1] === 0) { tmpl.pop(); i++; readTemplate(); continue; }
      if (tmpl.length) tmpl[tmpl.length - 1]--;
      i++; prev = '}'; continue;
    }
    if (c === '/') {
      const w = prev.indexOf('word:') === 0 ? prev.slice(5) : null;
      const division = prev === 'num' || prev === 'str' || prev === ')' || prev === ']' || prev === '}' ||
                       (w !== null && !REGEX_AFTER_WORD.has(w));
      if (division) { i++; prev = 'op'; continue; }
      let j = i + 1, cls = false;
      while (j < n && src[j] !== '\n') {
        const r = src[j];
        if (r === '\\') { j += 2; continue; }
        if (r === '[') cls = true; else if (r === ']') cls = false; else if (r === '/' && !cls) break;
        j++;
      }
      j++; while (j < n && /[a-z]/.test(src[j])) j++;
      i = j; prev = 'num'; continue;
    }
    if (isIdStart(c)) { let j = i + 1; while (j < n && isId(src[j])) j++; prev = 'word:' + src.slice(i, j); i = j; continue; }
    if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(d))) { let j = i + 1; while (j < n && /[0-9A-Za-z_.]/.test(src[j])) j++; i = j; prev = 'num'; continue; }
    if (c === ')' || c === ']') { prev = c; i++; continue; }
    if (/\s/.test(c)) { i++; continue; }
    prev = 'op'; i++;
  }
  return out;
}

/* ---- CSS and HTML ------------------------------------------------------------------------------- */
function cssStrings(src) {
  const out = []; const s = src.replace(/\/\*[\s\S]*?\*\//g, '');
  const re = /(['"])((?:\\[\s\S]|(?!\1)[^\\\n])*)\1/g; let m;
  while ((m = re.exec(s))) out.push(m[2].replace(/\\([0-9a-fA-F]{1,6})\s?/g, (x, h) => String.fromCodePoint(parseInt(h, 16))).replace(/\\(.)/g, '$1'));
  return out;
}
const ENT = { nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", mdash: '—', ndash: '–', hellip: '…',
  middot: '·', times: '×', copy: '©', reg: '®', deg: '°', laquo: '«', raquo: '»', iexcl: '¡',
  iquest: '¿', ntilde: 'ñ', Ntilde: 'Ñ', aacute: 'á', eacute: 'é', iacute: 'í', oacute: 'ó',
  uacute: 'ú', uuml: 'ü', Aacute: 'Á', Eacute: 'É', Iacute: 'Í', Oacute: 'Ó', Uacute: 'Ú',
  Uuml: 'Ü', rarr: '→', larr: '←', uarr: '↑', darr: '↓', bull: '•', lsquo: '‘', rsquo: '’',
  ldquo: '“', rdquo: '”', thinsp: ' ', ensp: ' ', emsp: ' ', minus: '−', hearts: '♥', star: '☆' };
const decodeEntities = s => s.replace(/&(#x([0-9a-fA-F]+)|#([0-9]+)|([A-Za-z]+));/g, (m, all, hx, dc, nm) =>
  hx ? String.fromCodePoint(parseInt(hx, 16)) : dc ? String.fromCodePoint(parseInt(dc, 10)) : (ENT[nm] !== undefined ? ENT[nm] : m));
function htmlStrings(src) {
  const out = [];
  const blocks = /<(script|style)\b([^>]*)>([\s\S]*?)<\/\1>/gi; let m;
  while ((m = blocks.exec(src))) {
    if (m[1].toLowerCase() === 'style') out.push(...cssStrings(m[3]));
    else if (/type\s*=\s*["']?application\/(ld\+)?json/i.test(m[2])) { try { walkJSON(JSON.parse(m[3]), out); } catch (e) { out.push(...jsStrings(m[3])); } }
    else out.push(...jsStrings(m[3]));
  }
  const rest = src.replace(blocks, ' ').replace(/<!--[\s\S]*?-->/g, ' ');
  const attrs = /<[A-Za-z][^>]*>/g;
  while ((m = attrs.exec(rest))) {
    const a = /\s([\w:-]+)\s*=\s*("([^"]*)"|'([^']*)')/g; let k;
    while ((k = a.exec(m[0]))) {
      const name = k[1].toLowerCase(), v = k[3] !== undefined ? k[3] : k[4];
      if (name === 'style') out.push(...cssStrings(v));
      else if (/^on/.test(name)) out.push(...jsStrings(decodeEntities(v)));
      else out.push(decodeEntities(v));
    }
  }
  out.push(decodeEntities(rest.replace(/<[^>]*>/g, ' ')));
  return out;
}
function walkJSON(o, out) {
  if (typeof o === 'string') out.push(o);
  else if (Array.isArray(o)) o.forEach(x => walkJSON(x, out));
  else if (o && typeof o === 'object') for (const k of Object.keys(o)) { out.push(k); walkJSON(o[k], out); }
  return out;
}
function stringsOf(rel) {
  const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  const ext = path.extname(rel).toLowerCase();
  if (ext === '.json') { try { return walkJSON(JSON.parse(src), []); } catch (e) { return jsStrings(src); } }
  if (ext === '.html' || ext === '.htm') return htmlStrings(src);
  if (ext === '.css') return cssStrings(src);
  return jsStrings(src);
}

/* ---- the crawl ---------------------------------------------------------------------------------- */
const TEXT_EXT = /\.(js|json|html|css)$/i;
/* WHICH PAGES ARE THE GAME. A string naming a page pulls that page in, except three kinds that are the studio, not the
   game, and each is told by its name rather than by a list somebody has to remember:
     the WORKSHOP itself (BOHEMIA_ALPHA_0_9.html): the demo is cut FROM it, so every game word in it is already in the demo,
       and the rest of it is the sixteen tabs the demo cuts;
     a WORKSHOP TAB (a name ending _CURRENT.html, and the VOTE tab): the panels the demo keeps inert and never shows;
     a DATED SHEET (a name ending in its date, _9_21_26.html): a proof, a judge page or a vote card, made for his eyes once.
   His VOTES are not the game's words either: the registry and its triage are what HE typed into the VOTE tab. */
const STUDIO_PAGE = rel => /BOHEMIA_ALPHA_0_9\.html$/.test(rel) || /_CURRENT\.html$/.test(rel) || /BOHEMIA_VOTE_TAB\.html$/.test(rel) ||
  /_\d{1,2}_\d{1,2}_\d{2}\.html$/.test(rel) || /(^|\/)vote\//.test(rel);
const STUDIO_DATA = rel => /BOHEMIA_VOTE_(REGISTRY|TRIAGE)\.json$/.test(rel);
function resolveFrom(fromRel, ref) {
  ref = ref.split(/[?#]/)[0];
  if (!TEXT_EXT.test(ref) || /^[a-z]+:/i.test(ref) || /\s/.test(ref) || ref.length > 200) return null;
  const tries = [];
  if (ref[0] === '/') tries.push(ref.replace(/^\/+/, '').replace(/^bohemia\//, ''));
  else { tries.push(path.posix.normalize(path.posix.join('slices', ref)));
         tries.push(path.posix.normalize(path.posix.join(path.posix.dirname(fromRel), ref))); }
  for (const t of tries) {
    if (t.startsWith('..') || !isPublished(t) || STUDIO_PAGE(t) || STUDIO_DATA(t)) continue;
    if (fs.existsSync(path.join(ROOT, t)) && fs.statSync(path.join(ROOT, t)).isFile()) return t;
  }
  return null;
}
function gameFiles() {
  const seeds = ['slices/BOHEMIA_DEMO.html'];
  for (const f of fs.readdirSync(path.join(ROOT, 'engine'))) if (/\.js$/.test(f)) seeds.push('engine/' + f);
  for (const f of fs.readdirSync(path.join(ROOT, 'slices'))) if (/^bohemia_.*\.(js|css)$/.test(f)) seeds.push('slices/' + f);
  const seen = new Set(), q = seeds.slice();
  while (q.length) {
    const rel = q.shift(); if (seen.has(rel)) continue; seen.add(rel);
    let strs; try { strs = stringsOf(rel); } catch (e) { continue; }
    const refs = new Set();
    for (const s of strs) { if (s.length < 400 && TEXT_EXT.test(s.split(/[?#]/)[0])) refs.add(s); }
    if (/\.html$/i.test(rel)) { const src = fs.readFileSync(path.join(ROOT, rel), 'utf8'); const re = /\b(?:src|href)\s*=\s*["']([^"']+)["']/g; let m; while ((m = re.exec(src))) refs.add(m[1]); }
    for (const r of refs) { const t = resolveFrom(rel, r); if (t && !seen.has(t)) q.push(t); }
  }
  return [...seen].sort();
}

/* every letter outside printable ASCII, the files it lives in, and an example of each */
function letters(files) {
  files = files || gameFiles();
  const map = new Map();
  for (const rel of files) {
    let strs; try { strs = stringsOf(rel); } catch (e) { continue; }
    for (const s of strs) {
      for (const ch of s) {
        const cp = ch.codePointAt(0);
        if (cp >= 0x20 && cp <= 0x7e) continue;
        if (cp < 0x20) continue;                    /* tab and newline are layout, not letters */
        let e = map.get(ch); if (!e) { e = { ch, cp, n: 0, files: new Set(), example: '' }; map.set(ch, e); }
        e.n++; e.files.add(rel);
        if (!e.example) { const k = s.indexOf(ch); e.example = s.slice(Math.max(0, k - 40), k + 40).replace(/\s+/g, ' ').trim(); }
      }
    }
  }
  return [...map.values()].sort((a, b) => a.cp - b.cp);
}

module.exports = { gameFiles, letters, stringsOf, jsStrings, htmlStrings, cssStrings, ROOT };

if (require.main === module) {
  const files = gameFiles();
  if (process.argv.includes('--files')) { console.log(files.join('\n')); console.log(files.length + ' files'); process.exit(0); }
  const L = letters(files);
  console.log(files.length + ' files, ' + L.length + ' letters outside plain ASCII');
  for (const e of L) console.log('U+' + e.cp.toString(16).toUpperCase().padStart(4, '0') + ' ' + JSON.stringify(e.ch) + ' x' + e.n + '  ' +
    [...e.files].slice(0, 2).join(', ') + (e.files.size > 2 ? ' +' + (e.files.size - 2) : '') + '  | ' + e.example.slice(0, 90));
}
