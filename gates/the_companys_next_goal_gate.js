/* ==========================================================================
   THE COMPANY'S NEXT GOAL  (JOBS 6, 12/5/26; VAMILY rule 493(c), 499(h), 506(e))

   Rule 493(c): 'the company's next goal on the phone (Battle Brothers' ambitions; a face says it, never a pop-up)'. Rule 499(h), his
   words: 'we need to always think about how battle brothers did it and then we add to it'. Battle Brothers' ambitions (bb_all/0053 and
   each ambition's page): a short list when the company has none, it picks one, every one pays 100 renown (a few 250), most open after
   earlier ones are kept, one already true when the list comes up is marked done unpaid, a dropped one waits a day and is not on the
   next list; 'Make Nobles Aware' (1,050) needs two kept and 800 first.
   MEASURED BEFORE: PEOPLE's 9/30 goals were said by a man walking beside him on the street (the walk died 9/28); on the map nobody walks
   beside him, so the bark returned at its first line and he never heard a goal (its gate stubbed the companion; retired 12/5,
   graveyard/POSTMORTEM_AMBITIONS_WALK_ERA_12_5_26.txt).
     G1 THE TABLE: records/target/bb/ambitions.json: every row names a Battle Brothers ambition whose page is in the wiki dump and pays
        what that page pays (100 from renown.json gains.ambition, the row's own 250 where the page says 250); every fact is one the map
        hands (slices/bohemia_company_goals.js facts); Make Nobles Aware asks two kept and 800 and ends at the big houses' 1,050
        (job_clout.json); words draft
     G2 THE RULES (node, engine/bohemia_ambitions.js): nothing before first_day; the first list is Battle Brothers' first screen (a
        town on our side, a place found and put down); a goal already true is passed unpaid; a pick holds it and a 'more' goal counts
        from the pick; kept pays once (+100, a second check nothing); a wait after; the next list opens what needs one kept; a dropped
        goal is not on the next list and the list comes a day later; Make Nobles Aware only after two kept and 800
     G3 THE FILES: the map loads the engine and the goals file by name, its old pasted copy and the walk's bark are gone; the renown
        engine counts a place put down in the camp book by whose fight it was; the phone draws the goal from the goals file
     G4 ON HIS PHONE (the demo upright, a new crew): day 1 quiet; day 2 his best man says the ask on the map (a name and a face) and the
        phone's FEED lists the first two; a real tap on one makes it the company's: the phone says OUR GOAL and how far, the best man
        says its line; a place put down in a fight of his own (the renown engine's own fight end, the map's call): the best man says the
        kept line with +100 FOLLOWERS and FOLLOWERS rose 100 for it; no list the same day, the next day a new one
     G5 nothing threw
     P1 PLANTED: an engine whose kept goal pays nothing, and one that offers before first_day: G2 red
   node gates/the_companys_next_goal_gate.js      GOAL_FILES=1 the node legs only     GOAL_SHOT=dir the three pictures (list, held, kept)
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 700) + ']' : '')); return c; };
const done = () => { console.log('\nTHE COMPANY\'S NEXT GOAL: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const T = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const TAB = JSON.parse(T('records/target/bb/ambitions.json')), REN = JSON.parse(T('records/target/bb/renown.json')), CLOUT = JSON.parse(T('records/target/bb/job_clout.json'));
const ENG = T('engine/bohemia_ambitions.js'), GOALS = T('slices/bohemia_company_goals.js'), CW = T('slices/BOHEMIA_CITY_WORLD.html'), PH = T('slices/bohemia_phone.js'), RN = T('engine/bohemia_renown.js');

/* G1 */
{
  let titles = '';
  try { titles = cp.execSync('tar -tzf ' + JSON.stringify(path.join(ROOT, 'reference/library/grok/wiki/PAGES_ALL.tar.gz')), { encoding: 'utf8', maxBuffer: 64 << 20 }); } catch (e) { titles = ''; }
  const pageOf = bb => (titles.match(new RegExp('bb_all/\\d+_' + bb.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\.txt', 'm')) || [])[0];
  const pays = {}; const bad = [];
  TAB.goals.forEach(g => { const p = pageOf(g.bb || ''); if (!p) { bad.push(g.id + ': no page ' + g.bb); return; }
    let t = ''; try { t = cp.execSync('tar -xzOf ' + JSON.stringify(path.join(ROOT, 'reference/library/grok/wiki/PAGES_ALL.tar.gz')) + ' ' + JSON.stringify(p), { encoding: 'utf8' }); } catch (e) { t = ''; }
    const m = /center\|Rewards\]\]<ul class="arrow">\s*<li>(\d+)/.exec(t); pays[g.id] = m ? +m[1] : null;
    const want = +g.renown || +REN.gains.value.ambition; if (pays[g.id] !== want) bad.push(g.id + ': pays ' + want + ', the page ' + pays[g.id]); });
  const FACTS = (GOALS.match(/f = \{ ([^}]+) \}/) || [, ''])[1].split(',').map(x => x.split(':')[0].trim()).filter(Boolean).concat((GOALS.match(/\bf\.(\w+) = 0;/g) || []).map(x => x.slice(2, -5)));   /* the purse is set apart (the battery table reads a 'purse: 0' as typed money) */
  const facts = TAB.goals.filter(g => FACTS.indexOf(g.fact) < 0 || (typeof g.n === 'string' && FACTS.indexOf(g.n) < 0)).map(g => g.id);
  const nob = TAB.goals.find(g => g.id === 'make-nobles-aware') || {};
  ok('G1 THE TABLE: ' + TAB.goals.length + ' goals, each a Battle Brothers ambition whose page is in the dump and pays what it pays (' + Object.keys(pays).map(k => k + ' ' + pays[k]).join(', ') + '); every fact the map hands (' + FACTS.join(' ') + '); Make Nobles Aware: two kept, 800, ends at the big houses\' ' + CLOUT.needs.value.fortress['1'],
    TAB.goals.length >= 10 && !bad.length && !facts.length && nob.n === +CLOUT.needs.value.fortress['1'] && (nob.needs || {}).done === 2 && (nob.needs || {}).clout === 800 && TAB.draft === true && REN.gains.value.ambition === 100,
    bad.concat(facts.map(x => 'fact: ' + x)).join(' | '));
}

/* G2 */
function engine(src) { const ctx = { console }; ctx.globalThis = ctx; vm.createContext(ctx); vm.runInContext(src, ctx); ctx.BohemiaAmbitions.load(JSON.parse(JSON.stringify(TAB)));
  ctx.BohemiaRenown = { s: 0, score() { return this.s; }, add(n) { this.s += n; return this.s; }, data() { return { gains: REN.gains.value }; } }; return ctx; }
function rules(src) {
  const X = engine(src), A = X.BohemiaAmbitions, out = {};
  const f = { day: 0, bar: 45, razed: 0, men: 3, jobs: 0, beasts: 0, followers: 0, towns: 1, towns_all: 13, clout: 0, raids: 0, discovered: 0, purse: 290, named: 0 };
  out.before = A.offer(Object.assign({}, f, { day: (+TAB.first_day || 0) - 1 })).length;
  f.day = +TAB.first_day || 0;
  out.first = A.offer(f).map(o => o.id).sort().join(',');
  out.passed = (() => { const Y = engine(src); Y.BohemiaAmbitions.offer(Object.assign({}, f, { bar: 72 })); return Y.BohemiaAmbitions.record().passed.join(',') + '|' + Y.BohemiaRenown.s; })();
  out.pick = !!A.pick('razed-own', f) && A.held(f).have === 0;
  out.notTwo = !A.pick('allied-town', f);
  f.razed = 1; const k = A.check(f); out.kept = k && k.renown; out.again = A.check(f); out.score = X.BohemiaRenown.s;
  out.wait = A.offer(f).length; f.day++;
  const nx = A.offer(f).map(o => o.id); out.next = nx.join(','); out.nobles = nx.indexOf('make-nobles-aware') >= 0;
  A.pick(nx.find(id => id !== 'allied-town') || nx[0], f); const dropped = A.held(f).id; A.drop(f); out.dropSameDay = A.offer(f).length; f.day++;
  out.dropNext = A.offer(f).map(o => o.id).indexOf(dropped) < 0;
  /* two kept and 800: Make Nobles Aware */
  const g = Object.assign({}, f, { day: 5, razed: 0, bar: 45 });
  out.noblesSeen = (() => { const Q = engine(src), C = Q.BohemiaAmbitions; const h = Object.assign({}, g, { razed: 0 }); C.pick('razed-own', h); h.razed = 1; C.check(h); h.day = 7; const o2 = C.offer(h); const q = o2.find(o => o.id !== 'allied-town') || o2[0]; C.pick(q.id, h); const row = TAB.goals.find(x => x.id === q.id); h[row.fact] = (+h[row.fact] || 0) + 40; C.check(h); h.day = 9; h.clout = 800;
    let seen = false; for (let i = 0; i < 40 && !seen; i++) { const L = C.offer(h); if (L.some(o => o.id === 'make-nobles-aware')) seen = true; else if (L.length) { C.pick(L[0].id, h); C.drop(h); h.day += 2; } else h.day++; } return seen; })();
  return out;
}
const R0 = rules(ENG);
ok('G2 THE RULES: before day ' + TAB.first_day + ' ' + R0.before + ' offered; the first list "' + R0.first + '" (Battle Brothers\' first screen); a town already Friendly passed unpaid "' + R0.passed + '"; picked, a second pick refused; kept +' + R0.kept + ' once (again: ' + JSON.stringify(R0.again) + ', score ' + R0.score + '); the same day ' + R0.wait + '; next "' + R0.next + '"; dropped: the same day ' + R0.dropSameDay + ', not on the next list ' + R0.dropNext + '; Make Nobles Aware after one kept ' + R0.nobles + ', after two at 800 ' + R0.noblesSeen,
  R0.before === 0 && R0.first === 'allied-town,razed-own' && R0.passed === 'allied-town|0' && R0.pick && R0.notTwo && R0.kept === 100 && R0.again === null && R0.score === 100 && R0.wait === 0 && /roster-12|more-jobs|beast-packs/.test(R0.next) && !R0.nobles && R0.dropSameDay === 0 && R0.dropNext && R0.noblesSeen);
/* P1 */
{ const noPay = ENG.replace("amt = +g.renown || (gains && +gains.ambition) || 100", "amt = 0"), early = ENG.replace("day < (+D.first_day || 0) ||", "");
  let a = null, b = null; try { a = rules(noPay); } catch (e) { a = null; } try { b = rules(early); } catch (e) { b = null; }
  ok('P1 PLANTED: a kept goal that pays nothing (kept ' + (a && a.kept) + ') and a list before first_day (' + (b && b.before) + ' offered) both read red in G2', noPay !== ENG && early !== ENG && (!a || a.kept !== 100) && (!b || b.before > 0)); }

/* G3 */
{ const r = [/<script src="\.\.\/engine\/bohemia_ambitions\.js"><\/script>\s*<script src="bohemia_company_goals\.js"><\/script>/.test(CW),
    CW.indexOf('/* ==== engine/bohemia_ambitions.js ==== */') < 0 && !/function ctAmbitionBark|CT_AMBITION\b|ctAmbitionBark\(now\)/.test(CW),
    /CB\.did\('razed', key, \/\^contract:\/\.test\(String\(key\)\) \? 'job' : 'own'\)/.test(RN) && /f\.razed = N\['razed:own'\]/.test(GOALS),
    /function goalHtml\(GV\)/.test(PH) && /cw\.BohemiaCompanyGoals \? cw\.BohemiaCompanyGoals\.view\(\)/.test(PH) && /fetch\(base \+ 'ambitions\.json'\)/.test(ENG)];
  ok('G3 THE FILES: the map loads the engine and the goals file; the pasted copy and the walk\'s bark gone; a place put down counted by whose fight; the phone reads the goals file  [' + r.map(Number).join('') + ']', r.every(Boolean)); }
if (process.env.GOAL_FILES) done();

/* G4 */
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
(async () => {
  let d; const errs = [];
  try { d = await drive.open({ profile: 'phone_portrait', alpha: false, fog: false, keepCards: true, engage: true, arm: "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = 'newcrew'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}" }); }
  catch (e) { ok('the demo boots [' + String(e.message).slice(0, 120) + ']', false); return done(); }
  const fr = d.fr, page = d.page; page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  const SHOT = process.env.GOAL_SHOT || null; if (SHOT) fs.mkdirSync(SHOT, { recursive: true });
  try {
    await fr.waitForFunction(() => window.BohemiaCompanyGoals && window.BohemiaAmbitions && BohemiaAmbitions.ready() && window.BohemiaCampMoments && window.LOOP && LOOP.start, null, { timeout: 240000 });
    await page.waitForTimeout(2500);
    let host = null; for (const f of page.frames()) { try { if (await f.evaluate(() => !!(window.BohemiaPhone && BohemiaPhone.isHost))) { host = f; break; } } catch (e) {} }
    const day1 = await fr.evaluate(() => { BohemiaCompanyGoals.tick(); return { day: DAY.day, offer: BohemiaCompanyGoals.view().offer.length, log: BohemiaCompanyGoals.log().length }; });
    const s2 = await fr.evaluate(() => { while ((DAY.day | 0) < 2) DAY.nextDay(); daySync(); BohemiaCompanyGoals.tick(); const L = BohemiaCampMoments.log().filter(x => x.kind === 'goal'); return { day: DAY.day, said: L[L.length - 1] || null }; });
    await host.evaluate(() => BohemiaPhone.open('feed')); await page.waitForTimeout(1500);
    const list = await host.evaluate(() => [].slice.call(document.querySelectorAll('#bohphone .gol.ask .gpick')).map(b => ({ id: b.dataset.goal, txt: b.textContent })));
    if (SHOT) await page.screenshot({ path: path.join(SHOT, 'list.png') });
    ok('G4 day ' + day1.day + ' quiet (' + day1.offer + ' offered, ' + day1.log + ' said); day ' + s2.day + ' ' + (s2.said ? s2.said.who + ' (' + s2.said.look + ')' : 'nobody') + ' says "' + (s2.said ? s2.said.line : '') + '" on the map; the phone lists ' + list.map(x => x.txt).join(' / '),
      day1.offer === 0 && day1.log === 0 && !!(s2.said && s2.said.said && s2.said.who && s2.said.look && s2.said.line === TAB.words.ask) && list.map(x => x.id).sort().join() === 'allied-town,razed-own');
    await host.locator('#bohphone .gol.ask .gpick[data-goal="razed-own"]').click(); await page.waitForTimeout(1200);
    const held = await host.evaluate(() => { const g = document.querySelector('#bohphone .gol.held'); return g ? g.textContent : null; });
    const pickSaid = await fr.evaluate(() => { const L = BohemiaCampMoments.log().filter(x => x.kind === 'goal'); return L[L.length - 1] || null; });
    if (SHOT) await page.screenshot({ path: path.join(SHOT, 'held.png') });
    const row = TAB.goals.find(g => g.id === 'razed-own');
    ok('G4 a real tap on A PLACE FOUND AND PUT DOWN: the phone "' + held + '"; ' + (pickSaid && pickSaid.who) + ' says "' + (pickSaid && pickSaid.line) + '"',
      !!held && held.indexOf('OUR GOAL') === 0 && held.indexOf(row.goal) > 0 && /0 OF 1/.test(held) && !!(pickSaid && pickSaid.line === row.says && pickSaid.who));
    /* the one shortcut, said: the fight is not played; the map's own call at a fight's end over a place he went for himself (a seat taken) */
    const k = await fr.evaluate(() => { const b0 = BohemiaRenown.score(); BohemiaRenown.fightEnd({ victory: true, alive: 0 }, 'take:Gate@' + Date.now(), { place: true }); const b1 = BohemiaRenown.score();
      BohemiaCompanyGoals.tick(); const b2 = BohemiaRenown.score(); const L = BohemiaCampMoments.log().filter(x => x.kind === 'goal'); return { place: b1 - b0, kept: b2 - b1, said: L[L.length - 1] || null, offer: BohemiaCompanyGoals.view().offer.length, held: BohemiaCompanyGoals.view().held }; });
    await page.waitForTimeout(1500);
    if (SHOT) await page.screenshot({ path: path.join(SHOT, 'kept.png') });
    const nx = await fr.evaluate(() => { DAY.nextDay(); daySync(); return BohemiaCompanyGoals.view().offer.map(o => o.id); });
    ok('G4 a place put down in a fight of his own: +' + k.place + ' for the place, then the goal kept +' + k.kept + '; ' + (k.said && k.said.who) + ' says "' + (k.said && k.said.line) + '" (' + (k.said && k.said.tag) + '); the same day ' + k.offer + ' offered; the next day: ' + nx.join(', '),
      k.place === 20 /* JOBS 7 12/6 (rule 523(a)): a won fight naming no men pays its least, 10, and the place's 10 on top */ && k.kept === 100 && !!(k.said && k.said.tag === TAB.words.tag_kept && k.said.line.indexOf(row.kept) === 0 && /\+100 FOLLOWERS/.test(k.said.line)) && k.offer === 0 && !k.held && nx.length > 0 && nx.indexOf('razed-own') < 0);
  } catch (e) { ok('the run [' + String(e && e.stack || e).slice(0, 300) + ']', false); }
  ok('G5 nothing threw', !errs.length, errs.slice(0, 3).join(' | '));
  try { await d.close(); } catch (e) {}
  done();
})();
