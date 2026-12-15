(() => { /* ONE DOG, ONE BODY (gates/one_dog_one_body_gate.js, DOGS ONE 12/15): evaluated in the fight's frame. The first call starts
  the fight, puts the guard dog on a man and lets it go through the fight's own Unleash; every later call reports every draw of the dog
  by the sheet it came from (the fight's own lookOf, the idle look BohemiaIdles was asked for). PLANT is a sheet his row is put on
  (a planted red) or null; the gate writes it in. */
  if (typeof FIGHT === 'undefined' || !FIGHT.S || !FIGHT.S.units || typeof lookOf !== 'function') return null;
  const S = FIGHT.S, PLANT = __PLANT__;
  if (!window.__DOGLOG) {
    window.__DOGLOG = {};
    const oI = window.idleDraw, oP = window.poseOf, B = window.BohemiaIdles, oF = B && B.frame;
    let cur = null;
    window.poseOf = function (v) { const p = oP.apply(this, arguments); if (v && v.dog) cur = { clip: p.clip }; return p; };
    if (oF) B.frame = function (look) { if (cur) cur.idle = look; return oF.apply(this, arguments); };
    window.idleDraw = function (v) {
      const r = oI.apply(this, arguments);
      if (v && v.dog && cur) { const k = (r ? 'stand (idle)' : cur.clip) + ' <- ' + (r ? 'slices/rig_idles/' + cur.idle + '_beast.webp' : 'slices/fight_rig/' + lookOf(v).file);
        window.__DOGLOG[k] = (window.__DOGLOG[k] || 0) + 1; cur = null; }
      return r;
    };
  }
  const where = function (d) { try { const c = cx.canvas.getBoundingClientRect(); let X = c.left + sx(dx(d)), Y = c.top + sy(dy(d)), w = window;
    while (w.frameElement) { const r = w.frameElement.getBoundingClientRect(); X += r.left; Y += r.top; w = w.parent; } return [Math.round(X), Math.round(Y)]; } catch (e) { return null; } };
  if (!S.units.some(v => v.dog)) {
    if (S.deploy && FIGHT.startFight) FIGHT.startFight();
    if (PLANT) { const row = FIGHT.dogRow('guard_dog'); if (row && row.look) row.look.fight = PLANT; }
    const W = cx.canvas.getBoundingClientRect().width;
    const men = S.units.filter(v => v.side === 'you' && !v.staff && !v.dog && !v.dead && !v.down);
    const onGlass = q => { const X = sx((q.x + .5 + stagger(q.y)) * UI.tw); return X > 30 && X < W - 30; };
    /* only the man whose turn it is can let a dog go (Unleash is his skill on his turn): the dog goes on his belt */
    const u = men.filter(v => v === FIGHT.current())[0] || null;
    if (!u) return { let: false, why: 'not his turn', current: FIGHT.current() && FIGHT.current().name };
    u.belt = FIGHT.dogRow('guard_dog'); u.ap = Math.max(u.ap, 9);
    const ts = FIGHT.skillTargets(u, 'unleash'), t = ts.filter(onGlass)[0] || ts[0];
    const done = t ? FIGHT.useSkill(u, 'unleash', t) : false;
    const d = S.units.filter(v => v.dog)[0];
    return { let: true, man: u && u.name, used: !!done, dog: d ? { kind: d.kind, sheet: 'slices/fight_rig/' + lookOf(d).file, at: [d.x, d.y], page: where(d) } : null };
  }
  const d = S.units.filter(v => v.dog)[0];
  return { tally: window.__DOGLOG || {}, dog: d ? { at: [d.x, d.y], page: where(d), dead: !!d.dead, hp: d.hp } : null };
})()
