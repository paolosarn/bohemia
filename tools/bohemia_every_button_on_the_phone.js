/* ============================================================================
   EVERY BUTTON ON THE PHONE: THE INSTRUMENT (PHONE ONE, 12/12/26; VAMILY rule 238(a)(e)(h), ask row 1089).
   Paolo 12/12, his screenshot of the fight's opening with the line-up strip and the CAMP box beside the phone:
   'How many times have I told you anything that's a clickable button can be in the phone... you say you write these laws, but I
   don't know if you're not checking them.' Rule 238(a), his words 10/26: 'all buttons will be on the phone so we're gonna have to
   make things tinier, and that's OK, don't be scared to do that'.

   ONE QUESTION, ASKED OF THE REAL SURFACE (the shell and every same-origin frame in it): which things a finger can press right now
   lie OUTSIDE the phone's box? Read by gates/every_button_on_the_phone_gate.js and by any lane that wants to look.

   A THING HE CAN PRESS: button, a[href], input (not hidden), select, textarea, [role=button], [onclick], .act, a [tabindex] that is
   not -1, or any element the page draws with a pointing finger (cursor: pointer) that is not inside one of those.
   IT COUNTS ONLY WHEN IT IS REALLY THERE FOR A FINGER: shown (display, visibility, opacity down its ancestors and its frames), at
   least 2 x 2 points on the glass, and at one of nine points of its box on the glass it is what the glass hands a finger
   (elementFromPoint through the frames finds it or something inside it). A button behind a card, a page's copy under the phone's
   screen, a control slid off the glass: none of them count, because none of them can be pressed.
   OUTSIDE MEANS: its box on the glass is not inside the phone's box (2 points of slack for a rim). The phone's own insides never count.
   THE PHONE'S REAL BOX: the #bohphone element (its translate, shown), not its promise.

   THE ALLOW LIST (short and named; rule 238(a): 'the town's buildings and the board's tiles aside'; 238(h): 'the map and the hover
   card aside'): ALLOW below. Anything else outside the phone is a finding.

   outside(page) -> { phone: {l,t,r,b} | null, out: [{frame, tag, id, cls, text, box, why}], allowed: [{frame, what}] }
   ============================================================================ */
'use strict';
/* the named allow-list: frame file (the iframe's page, or 'top') and a selector. Each line says what it is */
const ALLOW = [
  { frame: 'BOHEMIA_FIGHT.html', sel: '#cv', what: 'the board\'s tiles (the fight\'s board, one canvas)' },
  { frame: 'BOHEMIA_CITY_WORLD.html', sel: '#cv', what: 'the map itself (one canvas)' },
  { frame: 'BOHEMIA_SETTLEMENT_SCREEN.html', sel: '#cv', what: 'the town\'s buildings (the settlement\'s picture, one canvas; a tap on a building)' },
  { frame: '*', sel: '#hovercard, .hovercard, [data-hover-card]', what: 'the hover card under the finger (HOVER ONE, rule 618)' }
];
async function outside(page) {
  return page.evaluate((ALLOW) => {
    const ph = document.getElementById('bohphone');
    const shownIn = (e, win) => { for (let n = e; n && n.nodeType === 1; n = n.parentElement) { const s = win.getComputedStyle(n); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity < 0.05) return false; } return true; };
    const W = innerWidth, H = innerHeight;
    let R = null;
    if (ph && shownIn(ph, window)) { const r = ph.getBoundingClientRect(); if (r.right > 1 && r.left < W - 1 && r.bottom > 1 && r.top < H - 1 && r.width > 2) R = { l: r.left, t: r.top, r: r.right, b: r.bottom }; }
    const SEL = 'button,a[href],input:not([type=hidden]),select,textarea,[role=button],[onclick],.act,[tabindex]:not([tabindex="-1"])';
    const out = [], allowed = [];
    /* what the glass hands a finger at (x, y), through the frames */
    const hitAt = (x, y) => { let doc = document, ox = 0, oy = 0;
      for (let k = 0; k < 6; k++) { const h = doc.elementFromPoint(x - ox, y - oy); if (!h) return null;
        if (h.tagName === 'IFRAME') { let d2 = null; try { d2 = h.contentDocument; } catch (_e) { d2 = null; } if (!d2) return h; const fr = h.getBoundingClientRect(); ox += fr.left + h.clientLeft; oy += fr.top + h.clientTop; doc = d2; continue; }
        return h; }
      return null; };
    const fileOf = f => f ? ((f.getAttribute('src') || '').split('/').pop().split('?')[0] || f.id || 'frame') : 'top';
    const walk = (doc, win, ox, oy, frameEl, frameShown) => {
      if (!doc || !doc.body || !frameShown) return;
      const file = fileOf(frameEl);
      const cands = new Set(doc.querySelectorAll(SEL));
      /* a pointing finger drawn by the page, not inside a thing already counted */
      const all = doc.body.getElementsByTagName('*');
      for (let i = 0; i < all.length; i++) { const e = all[i]; if (cands.has(e)) continue; let s; try { s = win.getComputedStyle(e); } catch (_e) { continue; }
        if (s.cursor !== 'pointer') continue; if (e.parentElement && win.getComputedStyle(e.parentElement).cursor === 'pointer') continue; cands.add(e); }
      const allowSel = ALLOW.filter(a => a.frame === '*' || a.frame === file);
      for (const e of cands) {
        if (frameEl === null && ph && (e === ph || ph.contains(e))) continue;
        if (e.tagName === 'IFRAME' || e === doc.body || e === doc.documentElement) continue;
        let inPhone = false; try { inPhone = !!(e.closest && e.closest('#bohphone')); } catch (_e) {} if (inPhone) continue;
        const r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2) continue;
        const b = { l: r.left + ox, t: r.top + oy, r: r.right + ox, b: r.bottom + oy };
        if (b.r <= 1 || b.l >= W - 1 || b.b <= 1 || b.t >= H - 1) continue;   /* off the glass */
        if (!shownIn(e, win)) continue;
        if (win.getComputedStyle(e).pointerEvents === 'none') continue;
        /* really there for a finger: one of nine points on the glass finds it */
        const x0 = Math.max(b.l, 0), x1 = Math.min(b.r, W), y0 = Math.max(b.t, 0), y1 = Math.min(b.b, H);
        let there = false;
        for (const fx of [0.5, 0.15, 0.85]) { for (const fy of [0.5, 0.15, 0.85]) { const h = hitAt(x0 + (x1 - x0) * fx, y0 + (y1 - y0) * fy); if (h && (h === e || e.contains(h))) { there = true; break; } } if (there) break; }
        if (!there) continue;
        const inside = R && b.l >= R.l - 2 && b.t >= R.t - 2 && b.r <= R.r + 2 && b.b <= R.b + 2;
        if (inside) continue;
        const al = allowSel.filter(a => { try { return e.matches(a.sel) || !!e.closest(a.sel); } catch (_e) { return false; } })[0];
        const row = { frame: file, tag: e.tagName.toLowerCase(), id: e.id || '', cls: String(e.className && e.className.baseVal != null ? e.className.baseVal : e.className || '').slice(0, 40),
          text: (e.getAttribute('aria-label') || e.textContent || e.title || '').replace(/\s+/g, ' ').trim().slice(0, 40), box: [b.l, b.t, b.r, b.b].map(Math.round) };
        if (al) { allowed.push({ frame: file, what: al.what, tag: row.tag, id: row.id }); continue; }
        out.push(row);
      }
      for (const f of doc.querySelectorAll('iframe')) { let d2 = null; try { d2 = f.contentDocument; } catch (_e) { d2 = null; } if (!d2) continue;
        const fr = f.getBoundingClientRect(); walk(d2, f.contentWindow, ox + fr.left + f.clientLeft, oy + fr.top + f.clientTop, f, shownIn(f, win) && fr.width > 2 && fr.height > 2); }
    };
    walk(document, window, 0, 0, null, true);
    /* a thing and the thing it sits in are one finding: keep the outermost of a frame's nested finds */
    const contains = (v, u) => v.frame === u.frame && v.box[0] <= u.box[0] && v.box[1] <= u.box[1] && v.box[2] >= u.box[2] && v.box[3] >= u.box[3];
    const keep = out.filter(u => !out.some(v => v !== u && contains(v, u) && !contains(u, v) && /^(button|a)$/.test(v.tag)));
    return { phone: R ? { l: Math.round(R.l), t: Math.round(R.t), r: Math.round(R.r), b: Math.round(R.b) } : null, out: keep, allowed: allowed };
  }, ALLOW);
}
const say = m => m.out.length ? m.out.slice(0, 8).map(u => (u.frame === 'top' ? '' : u.frame.replace(/^BOHEMIA_|\.html$/g, '') + ' ') + u.tag + (u.id ? '#' + u.id : u.cls ? '.' + u.cls.split(' ')[0] : '') + (u.text ? ' "' + u.text.slice(0, 22) + '"' : '') + ' @' + u.box.join(',')).join('; ') + (m.out.length > 8 ? '; +' + (m.out.length - 8) + ' more' : '') : 'nothing outside';
module.exports = { outside, say, ALLOW };
