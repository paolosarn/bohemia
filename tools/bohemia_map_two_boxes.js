/* MAP TWO: every box with words over the glass, outside the phone and the top bar (run in the shell page): [frame, element, rect, words, opacity] */
/* every visible element with words over the glass, outside the phone and the top bar: [frame, id/class, rect, text] */
const out = [];
const walk = (doc, ox, oy, tag) => {
  const all = doc.querySelectorAll('body *');
  for (const e of all) {
    if (e.closest && (e.closest("#bohphone") || e.closest("#bmtb") || e.closest("#menubar"))) continue;
    if (e.tagName === 'IFRAME') continue;
    let own = '';
    for (const n of e.childNodes) if (n.nodeType === 3) own += n.nodeValue;
    own = own.replace(/\s+/g, ' ').trim();
    if (own.length < 3) continue;
    const r = e.getBoundingClientRect(); if (r.width < 4 || r.height < 4) continue;
    const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || cs.display === 'none') continue;
    let op = 1, a = e; while (a && a.nodeType === 1) { const c = getComputedStyle(a); op *= +c.opacity; if (c.display === 'none' || c.visibility === 'hidden') { op = 0; break; } a = a.parentElement; }
    if (op < 0.05) continue;
    const x = r.left + ox, y = r.top + oy; if (x > innerWidth || y > innerHeight || x + r.width < 0 || y + r.height < 0) continue;
    if (cs.clip === 'rect(0px, 0px, 0px, 0px)' || (r.width <= 1 && r.height <= 1)) continue;
    /* the card: the text's own ancestors no bigger than a fifth of the glass; a face (a picture at least 24 px) inside it */
    let faced = false; const V = innerWidth * innerHeight;
    for (let a2 = e, k = 0; a2 && a2.getBoundingClientRect && k < 6 && !faced; a2 = a2.parentElement, k++) { const ar = a2.getBoundingClientRect(); if (ar.width * ar.height > V / 5) break;
      for (const im of a2.querySelectorAll('img, canvas')) { const q = im.getBoundingClientRect(); if (q.width >= 24 && q.height >= 24 && q.left >= ar.left - 1 && q.right <= ar.right + 1 && q.top >= ar.top - 1 && q.bottom <= ar.bottom + 1) { faced = true; break; } } }
    out.push([tag, (e.id ? '#' + e.id : '') + (e.className && typeof e.className === 'string' ? '.' + e.className.split(' ').slice(0, 2).join('.') : '') + '<' + (e.parentElement && e.parentElement.id ? e.parentElement.id : (e.parentElement && e.parentElement.className || '')).toString().slice(0, 30), [Math.round(x), Math.round(y), Math.round(r.width), Math.round(r.height)], own.slice(0, 70), Math.round(op * 100) / 100, faced]);
  }
};
walk(document, 0, 0, 'shell');
for (const f of document.querySelectorAll('iframe')) {
  const r = f.getBoundingClientRect(); if (r.width < 4) continue; const cs = getComputedStyle(f); if (cs.display === 'none' || cs.visibility === 'hidden') continue;
  try { const d = f.contentDocument; if (!d) continue; walk(d, r.left, r.top, (f.id || 'iframe'));
    for (const f2 of d.querySelectorAll('iframe')) { const r2 = f2.getBoundingClientRect(); if (r2.width < 4) continue; const c2 = f2.ownerDocument.defaultView.getComputedStyle(f2); if (c2.display === 'none' || c2.visibility === 'hidden') continue; try { walk(f2.contentDocument, r.left + r2.left, r.top + r2.top, (f.id || 'iframe') + '>' + (f2.id || 'iframe')); } catch (e) {} }
  } catch (e) {}
}
return out;
