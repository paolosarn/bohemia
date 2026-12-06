/* ============================================================================
   WHAT IS UNDER THE PHONE (UI ELEVEN, 12/6/26; VAMILY rule 542(c), Paolo 12/6 with his screenshot of a level-up under the phone:
   'Do you see how the phone is like in the way of the UI and shit?'). One instrument, read by gates/the_phone_never_covers_the_screen_
   gate.js and by any lane that wants to look: on the REAL surface (the shell and every same-origin frame in it), every button, choice
   and number whose box the phone's box overlaps AND that the phone really paints over.

   THE PHONE'S REAL BOX, NOT ITS PROMISE: BOH_PHONE_RECT() answers where the phone stands even while it has stepped away under a
   building's sheet (translated off the glass, opacity 0: slices/bohemia_phone.js away), so the instrument reads the #bohphone element
   itself: its box with its translate, shown (display, visibility, opacity down its ancestors) and on the glass.
   COVERED MEANS BOTH: at a point of the overlap the phone is the topmost thing on the glass (it is not behind a card), and with the
   phone lifted the thing itself is what a finger would find there (it is not behind another layer of its own screen).
   A thing is: button, a[href], input, select, textarea, [role=button], .act, [onclick], and any element whose own text holds a digit
   (a number he reads). The phone's own insides never count.
   measure(page) -> { phone: {l,t,r,b} | null, under: [{frame, tag, id, cls, text, box, over}] }
   ============================================================================ */
'use strict';
async function measure(page) {
  return page.evaluate(() => {
    const ph = document.getElementById('bohphone');
    const shown = (e, win) => { for (let n = e; n && n.nodeType === 1; n = n.parentElement) { const s = win.getComputedStyle(n); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity < 0.05) return false; } return true; };
    if (!ph || !shown(ph, window)) return { phone: null, under: [] };
    const R0 = ph.getBoundingClientRect(), W = innerWidth, H = innerHeight;
    const R = { l: Math.max(0, R0.left), t: Math.max(0, R0.top), r: Math.min(W, R0.right), b: Math.min(H, R0.bottom) };
    if (R.r - R.l < 2 || R.b - R.t < 2) return { phone: null, under: [] };
    const SEL = 'button,a[href],input,select,textarea,[role=button],.act,[onclick]';
    const cands = [];
    const walk = (doc, win, ox, oy, frame) => {
      if (!doc || !doc.body) return;
      const set = new Set(doc.querySelectorAll(SEL));
      const tw = doc.createTreeWalker(doc.body, 4); let t;
      while ((t = tw.nextNode())) if (/\d/.test(t.nodeValue) && t.parentElement && !/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(t.parentElement.tagName)) set.add(t.parentElement);
      for (const e of set) {
        if (frame === null && (e === ph || ph.contains(e))) continue;
        const r = e.getBoundingClientRect(); if (r.width < 1 || r.height < 1) continue;
        const b = { l: r.left + ox, t: r.top + oy, r: r.right + ox, b: r.bottom + oy };
        const x0 = Math.max(b.l, R.l), x1 = Math.min(b.r, R.r), y0 = Math.max(b.t, R.t), y1 = Math.min(b.b, R.b);
        if (x1 - x0 <= 1 || y1 - y0 <= 1) continue;
        if (!shown(e, win)) continue;
        const pts = []; for (const fx of [0.15, 0.5, 0.85]) for (const fy of [0.15, 0.5, 0.85]) pts.push([x0 + (x1 - x0) * fx, y0 + (y1 - y0) * fy]);
        cands.push({ e, frame, b, pts, over: [x1 - x0, y1 - y0] });
      }
      for (const f of doc.querySelectorAll('iframe')) { let d2 = null; try { d2 = f.contentDocument; } catch (_e) { d2 = null; } if (!d2 || !shown(f, win)) continue;
        const fr = f.getBoundingClientRect(); walk(d2, f.contentWindow, ox + fr.left + f.clientLeft, oy + fr.top + f.clientTop, f); }
    };
    walk(document, window, 0, 0, null);
    /* pass 1, the phone as it is: is it the topmost thing at the point (a card over it leaves it behind) */
    const pe = ph.style.pointerEvents; ph.style.setProperty('pointer-events', 'auto', 'important');
    const phoneTop = (x, y) => { const h = document.elementFromPoint(x, y); return !!h && (h === ph || ph.contains(h)); };
    cands.forEach(c => { c.ptsPhone = c.pts.filter(p => phoneTop(p[0], p[1])); });
    ph.style.pointerEvents = pe;
    /* pass 2, the phone lifted: is the thing itself what is there (not another layer of its own screen) */
    const vis = ph.style.visibility; ph.style.setProperty('visibility', 'hidden', 'important');
    const thingAt = (x, y, e) => { let doc = document;
      for (let k = 0; k < 6; k++) { const h = doc.elementFromPoint(x, y); if (!h) return false;
        if (h.tagName === 'IFRAME' && !(h === e)) { const fr = h.getBoundingClientRect(); x -= fr.left + h.clientLeft; y -= fr.top + h.clientTop; try { doc = h.contentDocument; } catch (_e) { return false; } if (!doc) return false; continue; }
        return h === e || e.contains(h) || (h.contains(e) && h !== doc.body && h !== doc.documentElement); }
      return false; };
    const under = [];
    cands.forEach(c => { if (!c.ptsPhone.length) return; if (!c.ptsPhone.some(p => thingAt(p[0], p[1], c.e))) return;
      under.push({ frame: c.frame ? (c.frame.id || (c.frame.getAttribute('src') || '').split('/').pop().split('?')[0]) : 'top', tag: c.e.tagName.toLowerCase(), id: c.e.id || '', cls: String(c.e.className && c.e.className.baseVal != null ? c.e.className.baseVal : c.e.className || '').slice(0, 48),
        text: (c.e.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 36), box: [c.b.l, c.b.t, c.b.r, c.b.b].map(Math.round), over: c.over.map(Math.round) }); });
    ph.style.visibility = vis;
    /* a thing and its own label are one finding: keep the outermost */
    const btn = v => /^(button|a|input|select|textarea)$/.test(v.tag) || /(^| )act( |$)/.test(v.cls);
    const inside = (v, u) => v.box[0] <= u.box[0] && v.box[1] <= u.box[1] && v.box[2] >= u.box[2] && v.box[3] >= u.box[3];
    const keep = under.filter(u => !under.some(v => v !== u && v.frame === u.frame && btn(v) && inside(v, u) && !(btn(u) && inside(u, v))));
    return { phone: { l: Math.round(R.l), t: Math.round(R.t), r: Math.round(R.r), b: Math.round(R.b), cls: ph.className }, under: keep };
  });
}
module.exports = { measure };
