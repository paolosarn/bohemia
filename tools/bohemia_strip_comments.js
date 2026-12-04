#!/usr/bin/env node
/* THE COMMENTS STAY HOME (PLUMBER 14, 12/4/26, VAMILY rule 512(c): the first download under 10 MB)
 * =====================================================================================================
 * MEASURED: the comments in this code are the studio's memory and they are good, but every one of them rode to the phone. The city
 * page is 2.25 MB on the wire and about 1.14 without its comments; the demo 1.26 and about 0.76: about 1.6 MB of the 11.0 MB a
 * stranger pulled before NEW GAME was prose nobody on the phone reads. THE REPO KEEPS EVERY COMMENT. Only the SITE FOLDER the deploy
 * builds (tools/bohemia_publish_list.js --copy _site) is stripped, after the copy, the way the PNG squeeze works: never the repo.
 *
 * WHAT IS STRIPPED: JavaScript comments, in .js files and in the <script> blocks of .html pages (no src, a JavaScript type or none).
 * Found by TypeScript's own parser (never a regex: a regex cannot tell a comment from a '/*' in a string or a regex literal).
 * EVERY LINE BREAK STAYS (a comment over three lines becomes three empty lines), so line numbers in an error are the same, a line
 * that ended a statement still ends it, and the four places that read another page's text at run time still find what they read:
 * the job stars read the fight page's <script id="fight-data"> and 'function oddsRunValue(E) {...\n}' (slices/bohemia_job_danger.js),
 * the phone board reads the town screen's 'var OFFERS = [...\n];' (slices/bohemia_phone_board.js), the build watcher reads the
 * stamp's markup, the fight reads loadAll's string literals (loadAll.toString()). HTML comments, CSS and JSON are left as they are.
 * KEPT: '/*!' (a licence), '//#' and '//@' (a source map), '/*@' (a compiler hint).
 *
 * THE SAFETY: a file (or a page's script block) changes ONLY IF, parsed again, its syntax tree is the same, node for node, every
 * name, literal and operator, and its count of parse errors is the same. Otherwise it ships exactly as copied. It never fails a
 * deploy: no TypeScript, a file it cannot read, and the site ships as copied.
 *
 *   node tools/bohemia_strip_comments.js <site folder>          strip in place (the deploy)
 *   node tools/bohemia_strip_comments.js --check <file...>      say what it would save, write nothing
 *   require(...).stripJs(text) / .stripHtml(text) -> { out, ok, saved, why }
 * ===================================================================================================== */
'use strict';
const fs = require('fs');
const path = require('path');

let TS = null;
function ts() {
  if (TS) return TS;
  const tries = ['typescript'];
  try { tries.push(path.join(require('child_process').execSync('npm root -g', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(), 'typescript')); } catch (e) {}
  tries.push('/opt/node22/lib/node_modules/typescript', '/usr/local/lib/node_modules/typescript', '/usr/lib/node_modules/typescript');
  for (const t of tries) { try { TS = require(t); return TS; } catch (e) {} }
  return null;
}

function parse(T, text) {
  return T.createSourceFile('x.js', text, { languageVersion: T.ScriptTarget.Latest, jsDocParsingMode: T.JSDocParsingMode ? T.JSDocParsingMode.ParseNone : undefined },
    false, T.ScriptKind.JS);
}

/* the tree as one string: every node's kind, its block-scope flag, and the text of every name and literal, in order */
function shape(T, sf) {
  const out = [];
  const visit = (n) => {
    out.push(n.kind);
    if (n.flags & 7) out.push('f' + (n.flags & 7));
    if (typeof n.operator === 'number') out.push('o' + n.operator);
    if (typeof n.keywordToken === 'number') out.push('k' + n.keywordToken);
    if (typeof n.text === 'string' && n.kind !== T.SyntaxKind.SourceFile) out.push('"' + n.text);
    T.forEachChild(n, visit);
    out.push(')');
  };
  visit(sf);
  return out.join('\u0001');
}

function errorsOf(sf) { return (sf.parseDiagnostics || []).length; }

const KEEP = /^(\/\*!|\/\/[#@]|\/\*@)/;

/* every comment's [pos, end), from the trivia before every token the parser made */
function comments(T, sf, text) {
  const seen = new Map();
  const leaf = (n) => {
    const kids = n.getChildren(sf);
    if (!kids.length) {
      const r = T.getLeadingCommentRanges(text, n.getFullStart()) || [];
      for (const c of r) if (!seen.has(c.pos)) seen.set(c.pos, c);
      return;
    }
    for (const k of kids) leaf(k);
  };
  leaf(sf);
  return [...seen.values()].sort((a, b) => a.pos - b.pos);
}

function stripJs(text) {
  const T = ts();
  if (!T) return { out: text, ok: false, saved: 0, why: 'no typescript' };
  let sf;
  try { sf = parse(T, text); } catch (e) { return { out: text, ok: false, saved: 0, why: 'parse ' + e.message }; }
  const list = comments(T, sf, text);
  if (!list.length) return { out: text, ok: true, saved: 0, why: 'no comments' };
  let out = '', at = 0;
  for (const c of list) {
    const body = text.slice(c.pos, c.end);
    if (KEEP.test(body)) continue;
    out += text.slice(at, c.pos);
    const breaks = body.replace(/[^\r\n\u2028\u2029]/g, '');
    if (breaks) out += breaks;
    else {
      const before = c.pos > 0 ? text[c.pos - 1] : '\n', after = c.end < text.length ? text[c.end] : '\n';
      if (!/\s/.test(before) && !/\s/.test(after)) out += ' ';   /* a/**\/b stays two words */
    }
    at = c.end;
  }
  out += text.slice(at);
  /* THE SAFETY: the same tree and the same errors, or nothing changes */
  let sf2;
  try { sf2 = parse(T, out); } catch (e) { return { out: text, ok: false, saved: 0, why: 'reparse ' + e.message }; }
  if (errorsOf(sf2) !== errorsOf(sf)) return { out: text, ok: false, saved: 0, why: 'errors ' + errorsOf(sf) + ' -> ' + errorsOf(sf2) };
  if (shape(T, sf2) !== shape(T, sf)) return { out: text, ok: false, saved: 0, why: 'the tree changed' };
  return { out, ok: true, saved: Buffer.byteLength(text) - Buffer.byteLength(out), why: '' };
}

/* a page's script blocks: no src, and a JavaScript type (or none) */
const JS_TYPE = /^\s*(text\/javascript|application\/javascript|text\/ecmascript|application\/ecmascript|module)?\s*$/i;
function stripHtml(text) {
  let saved = 0, bad = [];
  const out = text.replace(/(<script\b)([^>]*)(>)([\s\S]*?)(<\/script\s*>)/gi, (all, a, attrs, b, body, end) => {
    if (/\bsrc\s*=/i.test(attrs)) return all;
    const tm = attrs.match(/\btype\s*=\s*(["']?)([^"'\s>]*)\1/i);
    if (tm && !JS_TYPE.test(tm[2])) return all;
    if (!/\/[*/]/.test(body)) return all;
    const r = stripJs(body);
    if (!r.ok) { if (r.why !== 'no comments') bad.push(r.why); return all; }
    saved += r.saved;
    return a + attrs + b + r.out + end;
  });
  return { out, ok: !bad.length, saved, why: bad.slice(0, 3).join('; ') };
}

function stripFile(f) {
  const text = fs.readFileSync(f, 'utf8');
  return /\.m?js$/i.test(f) ? stripJs(text) : stripHtml(text);
}

module.exports = { stripJs, stripHtml, stripFile, ts };

if (require.main === module) {
  const a = process.argv.slice(2);
  if (!a.length) { console.log('node tools/bohemia_strip_comments.js <site> | --check <file...>'); process.exit(0); }
  if (!ts()) { console.log('THE COMMENTS STAY HOME: no typescript; the site ships as copied'); process.exit(0); }
  const MB = (n) => (n / 1048576).toFixed(2);
  if (a[0] === '--check') {
    let tot = 0;
    for (const f of a.slice(1)) { const t0 = Date.now(), r = stripFile(f); tot += r.saved;
      console.log(MB(r.saved).padStart(7) + ' MB  ' + f + (r.why ? '  (' + r.why + ')' : '') + '  ' + (Date.now() - t0) + ' ms'); }
    console.log('would save ' + MB(tot) + ' MB');
    process.exit(0);
  }
  const site = path.resolve(a[0]);
  const files = [];
  (function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p); else if (/\.(m?js|html?)$/i.test(e.name)) files.push(p); } })(site);
  let saved = 0, changed = 0, kept = [];
  const t0 = Date.now();
  for (const f of files) {
    let r; try { r = stripFile(f); } catch (e) { r = { ok: false, saved: 0, why: e.message }; }
    if (r.saved > 0) { fs.writeFileSync(f, r.out); saved += r.saved; changed++; }
    if (!r.ok && r.why !== 'no comments') kept.push(path.relative(site, f) + ': ' + r.why);
  }
  console.log('THE COMMENTS STAY HOME: ' + changed + ' of ' + files.length + ' code files stripped, ' + MB(saved) + ' MB off, in '
    + ((Date.now() - t0) / 1000).toFixed(1) + ' s' + (kept.length ? '; kept as copied (or in part): ' + kept.length : ''));
  kept.slice(0, 12).forEach(k => console.log('   kept ' + k));
}
