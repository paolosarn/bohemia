/* ==== THE SOUND OF MONEY (SMALL TWO 12/12/26; VAMILY rule 619(n)) ====
   Paolo: 'simple but I want it to feel so good: economic apocalypse, realistic and morbid.' THE RULE: a heavy battery clunk when payday is
   paid, a dry empty click when he is short. PAYDAY IS THE MAP'S NIGHTFALL BILL (BOHEMIA_CITY_WORLD.html crewBillNight: the wages and the
   food the wagon cannot give, paid from the batteries at 22:00). This file wraps that one function from the outside (nothing of the
   bill's own code is touched; SMALL ONE owns the pay and the hunger this round): after the bill is reckoned, a night with something
   due asks the shell's one dispatcher for 'payday_paid' (every battery of it paid) or 'payday_short' (it came up short); a night with
   nothing due is silent. The sounds themselves are the shell's (engine/bohemia_small_sounds.js, physical models).
   Read hook: window.__MONEY_HEARD (every night it spoke). ==== */
(function (root) {
  'use strict';
  if (typeof document === 'undefined') return;
  var LOG = []; root.__MONEY_HEARD = LOG;
  function say(ev) { try { if (root.parent && root.parent !== root) root.parent.postMessage({ bohemiaCitySfx: { ev: ev } }, '*'); } catch (e) {} }
  function after(r) {
    if (!r || !(r.due > 0)) return null;
    var ev = r.short > 0 ? 'payday_short' : 'payday_paid';
    say(ev); LOG.push({ ev: ev, day: r.day, due: r.due, paid: r.paid, short: r.short, at: Date.now() }); if (LOG.length > 20) LOG.shift();
    return ev;
  }
  (function wrap(n) {
    if (typeof root.crewBillNight !== 'function') { if (n < 200) setTimeout(function () { wrap(n + 1); }, 250); return; }
    if (root.crewBillNight.__money) return;
    var base = root.crewBillNight;
    root.crewBillNight = function () { var r = base.apply(this, arguments); try { (root.BohemiaSoundOfMoney && root.BohemiaSoundOfMoney.after || after)(r); } catch (e) {} return r; };   /* through the public hook: a mod (or a gate's plant) can take it */
    root.crewBillNight.__money = true;
  })(0);
  root.BohemiaSoundOfMoney = { after: after, log: function () { return LOG.slice(); } };
})(typeof window !== 'undefined' ? window : this);
