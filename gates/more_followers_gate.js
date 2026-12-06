#!/usr/bin/env node
/* ==========================================================================
   MORE FOLLOWERS FOR WHAT HE DOES; THE THRESHOLDS STAY  (JOBS 7, 12/6/26, VAMILY rule 523)

   PAOLO 12/6, a fresh game: 'I appreciate the new gameplay mechanic and I appreciate the thought of the thresholds. I think you should
   probably get more followers at this rate... I feel like I could have more followers based on the stuff that I did'. His question the
   same hour ('what percentage are you trying to increase it by'), answered in 523(g); the coordinator's default A (about x3) stands
   until his letter (B about x2).

   MEASURED BEFORE: renown.json's gains were Battle Brothers' table (a job +25, a won fight +5, -3 every day), so a three-day job with
   two fights netted 26: the first 450 in 18 jobs, 1,500 in 58.
   NOW (engine/bohemia_renown.js, every number in records/target/bb/renown.json, TUNING's; the one table's rows renown.*):
     (a) a won fight pays by what stood against him: the Battle Brothers worth of every man of theirs (the wiki's XPValue the fight
         gives each, spoils.bodies[].xp) over won_fight.worth_per_follower, never under the least (10) nor over the most (40); a
         champion +15, a boss +50 on top; a place its worth and +10 on top
     (b) a job done 50, +15 a skull past the first
     (c) the day's -3 only past the first rank (SEEN AROUND, 250), never under it
     (d) every deed's gain or loss says itself: the end screen '+N FOLLOWERS' and what earned it, and the phone's feed the same
     (e) THE THRESHOLDS DO NOT MOVE: the bands, the slots, the big houses' doors are Battle Brothers' as before

     M1  THE TABLE: renown.json carries 523's numbers with their why; the thresholds are the wiki's as before (bands, slots, job_clout
         needs 250/1050, siege 1500); the engine's first-frame copy is the file; the feed's words are draft; TUNING's one table rows
     M2  THE ENGINE, run on its own storage: an easy fight (3 thugs) 10, a middling one (6 raiders) 25, a hard one (10 raiders and a
         leader) 40, a champion +15, a boss +50, no men named 10, a place +10 on top, a run -15; a job done 50 / 65 / 80 by its skulls;
         the minstrel's rate rounded where it is paid (25 -> 29)
     M3  THE FADE: a nobody at 0, 100 or 250 loses nothing to five days; 260 fades to 250 and stops; 400 loses 15
     M4  THE PACE (523(g), the pace tool on the file): +85 a three-day job before the first rank, +76 after; 450 in 6 jobs, 1,500 in 20;
         Battle Brothers' table +26; the ratio between x2.6 and x3.6 (his A)
     M5  IT SAYS ITSELF, run: each gain posts '+N FOLLOWERS' with where on the feed's mouth (a fight, a champion, a boss, a place, a
         job, a run); the day's fade posts nothing; the end screen's number (fightSays) is what fightEnd adds
     M6  THE HOOKS, in the files: the shell hands the fight's men to the map (outcome.foes from spoils.bodies) and the end screen its
         followers (fightSays); the end screen draws #fame first; a settled job hands its skulls and its town; the card sums by
         jobGain and bandWorth; the feed says where; the fight's own xpOf is what the card reads
     M7  PLANTED: the engine with Battle Brothers' flat +5 back reads a middling fight at 5, and with the fade's rank at 0 a nobody fades
     P1  ON HIS PHONE (tools/bohemia_jobs7_more_followers_on_the_phone.js), the demo and the alpha, upright: a real road fight, its band
         as dealt (a champion rolled, or planted and said); the end screen says '+N FOLLOWERS' first, N worked out by the walk from the
         fight's own men; LEAVE by his tap adds exactly N; the FEED page, opened with a finger, carries the post on the glass; a
         two-skull job done +65, said on the feed; a nobody's five days take nothing
     P2  nothing threw
   node gates/more_followers_gate.js        MORE_FILES=1 the node legs only
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), cp = require('child_process'), os = require('os');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 600) + ']' : '')); };
const done = () => { console.log('\nMORE FOLLOWERS: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const T = f => fs.readFileSync(path.join(ROOT, f), 'utf8'), J = f => JSON.parse(T(f));
const RJ = J('records/target/bb/renown.json'), ENG = T('engine/bohemia_renown.js'), JC = J('records/target/bb/job_clout.json');
const G = RJ.gains.value, W = RJ.won_fight && RJ.won_fight.value, SAID = RJ.said && RJ.said.value;
function engine(src, opt) {
  opt = opt || {}; const st = {}, said = [], Wd = { localStorage: { getItem: k => (k in st ? st[k] : null), setItem: (k, v) => { st[k] = String(v); } } };
  Wd.window = Wd; if (opt.minstrel) Wd.BohemiaCamp = { mult: w => (w === 'renown' ? 1.15 : 1) };
  Wd.BohemiaFeed = { mouth: p => { said.push(p); return p; }, where: () => 'the dry wash' };
  vm.createContext(Wd); vm.runInContext(src || ENG, Wd);
  const D = Wd.BohemiaRenown.data(); D.said = SAID;   /* the words come from the file on a page (its fetch); here, the same file */
  return { R: Wd.BohemiaRenown, said, W: Wd };
}
const thug = { xp: 150 }, raider = { xp: 250 }, leader = { xp: 375 };
const EASY = [thug, thug, thug], MID = Array(6).fill(raider), HARD = Array(10).fill(raider).concat([leader]);

/* M1 */
{ const bands = RJ.bands.value.filter(b => b.at > 0).map(b => b.at), slots = RJ.slots.value.map(s => s[0]);
  const TABLE = T('records/BOHEMIA_TUNING_THE_ONE_TABLE_10_17_26.md'), row = id => (TABLE.split('\n').filter(l => l.indexOf('| ' + id + ' |') === 0)[0] || '');
  const first = (ENG.match(/gains: \{[^}]*\}/) || [''])[0], won0 = (ENG.match(/won: \{[^}]*\}/) || [''])[0];
  const m1 = [G.civilian_contract_done === 50 && G.fight_won === 10 && G.place_destroyed === 10 && G.day === -3 && G.retreat === -15 && G.civilian_contract_poor === -25 && G.fail_civilian_contract === -75 && G.cancel_contract === -100 && G.betray_contract === -200 && G.ambition === 100 && /rule 523/.test(RJ.gains.source),
    !!W && W.worth_per_follower === 60 && W.most === 40 && W.champion === 15 && W.boss === 50 && /523\(a\)/.test(RJ.won_fight.why) && RJ.job_skulls.value === 15 && RJ.fade_from_rank.value === 1,
    JSON.stringify(bands) === JSON.stringify([250, 500, 750, 1050, 1400, 1800, 2250, 2750, 3350, 4000, 8000, 14000]) && JSON.stringify(slots) === JSON.stringify([250, 750, 1400, 2250, 3350]) && JC.needs.value.fortress['1'] === 1050 && JC.needs.value.town['3'] === 250 && JC.kinds.value.siege === 1500,
    /civilian_contract_done: 50\b/.test(first) && /fight_won: 10\b/.test(first) && /worth_per_follower: 60, most: 40, champion: 15, boss: 50/.test(won0) && /skull: 15,/.test(ENG) && /fadeRank: 1,/.test(ENG),
    !!SAID && RJ.said.draft === true && ['fight_won', 'fight_won_champion', 'fight_won_boss', 'place_destroyed', 'retreat', 'civilian_contract_done', 'civilian_contract_poor', 'fail_civilian_contract', 'cancel_contract', 'betray_contract'].every(k => /^\{n\} \{word\}\. /.test(SAID[k] || '')),
    /\| 50 \(\+15 a skull past the first\)|job done \+50 \(\+15 a skull past the first\)/.test(row('renown.gains')) && /^\| renown\.won_fight \| 60 \/ 10 \/ 40 \/ \+15 \/ \+50 \|/.test(row('renown.won_fight')) && /^\| renown\.job_skulls \| 15 \|/.test(row('renown.job_skulls')) && /^\| renown\.fade_from_rank \| 1 \|/.test(row('renown.fade_from_rank')) && /^\| renown\.day \| -3 \|/.test(row('renown.day'))];
  ok('M1 THE TABLE: a job 50 (+15 a skull), a won fight 10 to 40 by its men (60 worth a follower, a champion +15, a boss +50), a place +10 on top, the fade past the first rank; the thresholds Battle Brothers\' as before (bands, slots, 250/1050/1500); the engine\'s first frame is the file; the feed\'s words draft; TUNING\'s rows', m1.every(Boolean), m1.map(b => b ? 1 : 0).join('')); }

/* M2 */
{ const { R } = engine(), win = f => ({ result: 'win', victory: true, alive: 0, foes: f });
  const got = { easy: R.fightGain(win(EASY)), mid: R.fightGain(win(MID)), hard: R.fightGain(win(HARD)), champ: R.fightGain(win(MID.concat([{ xp: 675, champion: true, name: 'EL GUERO' }]))),
    boss: R.fightGain(win(EASY.concat([{ xp: 750, boss: true, name: 'THE BOSS' }]))), none: R.fightGain({ result: 'win', victory: true, alive: 0 }), place: R.fightGain(win(MID), { place: true }),
    run: R.fightGain({ result: 'retreat', retreated: true, alive: 3 }), walked: R.fightGain({ result: 'win', victory: true, alive: 2, foes: MID }), pulled: R.fightGain({ result: 'withdrew', withdrew: true }),
    job1: R.jobGain('civilian_contract_done', 1), job2: R.jobGain('civilian_contract_done', 2), job3: R.jobGain('civilian_contract_done', 3), job0: R.jobGain('civilian_contract_done'), poor3: R.jobGain('civilian_contract_poor', 3) };
  const M = engine(null, { minstrel: true }).R; const m0 = M.score(); M.fightEnd(win(MID), 'm'); const mn = M.score() - m0;
  const want = { easy: 10, mid: 25, hard: 40, champ: 51, boss: 70, none: 10, place: 35, run: -15, walked: -15, pulled: 0, job1: 50, job2: 65, job3: 80, job0: 50, poor3: -25 };
  ok('M2 THE ENGINE, run: ' + JSON.stringify(got) + '; with the minstrel a middling fight pays ' + mn + ' (25 x 1.15, a whole person)', JSON.stringify(got) === JSON.stringify(want) && mn === 29, 'want ' + JSON.stringify(want)); }

/* M3 */
{ const at = (v, n) => { const { R } = engine(); if (v) R.add(v, 'g', 'g'); const t = R.fade(n); return [t, R.score()]; };
  const got = { 0: at(0, 15), 100: at(100, 15), 250: at(250, 15), 260: at(260, 15), 400: at(400, 15) };
  ok('M3 THE FADE (523(c)): five days\' 15 from 0, 100, 250, 260, 400 -> ' + JSON.stringify(got) + ' (taken, left); the floor is the first rank, ' + engine().R.fadeFloor(),
    JSON.stringify(got) === JSON.stringify({ 0: [0, 0], 100: [0, 100], 250: [0, 250], 260: [10, 250], 400: [15, 385] }) && engine().R.fadeFloor() === 250); }

/* M4 */
{ let P = null; try { const log = console.log; console.log = () => {}; try { delete require.cache[require.resolve(path.join(ROOT, 'tools/bohemia_jobs_renown_pace.js'))]; P = require(path.join(ROOT, 'tools/bohemia_jobs_renown_pace.js')); } finally { console.log = log; } } catch (e) { P = null; }
  const g = P && P.case_g;
  ok('M4 THE PACE (523(g)): a three-day job, an easy fight and a middling one: +' + (g && g.before_rank) + ' before the first rank, +' + (g && g.after_rank) + ' after (Battle Brothers\' table +' + (g && g.bb_job) + '); 450 in ' + (g && g.now[450]) + ' jobs (was ' + (g && g.bb[450]) + '), 1,050 in ' + (g && g.now[1050]) + ', 1,500 in ' + (g && g.now[1500]) + ' (was ' + (g && g.bb[1500]) + ')',
    !!g && g.before_rank === 85 && g.after_rank === 76 && g.bb_job === 26 && g.now[450] === 6 && g.now[1500] === 20 && g.before_rank / g.bb_job >= 2.6 && g.before_rank / g.bb_job <= 3.6); }

/* M5 */
{ const { R, said } = engine(), win = f => ({ result: 'win', victory: true, alive: 0, foes: f, dead: f.length });
  R.fightEnd(win(EASY), 'a'); R.fightEnd(win(MID.concat([{ xp: 675, champion: true, name: 'EL GUERO' }])), 'b'); R.fightEnd(win(EASY.concat([{ xp: 750, boss: true, name: 'THE BOSS' }])), 'c');
  R.fightEnd(win(MID), 'd', { place: true }); R.fromAct('civilian_contract_done', 'j', { skulls: 3, town: 'Church' }); R.fightEnd({ result: 'retreat', retreated: true, alive: 3 }, 'e');
  const n0 = said.length; R.add(400, 'x', 'x'); const n1 = said.length; R.fade(9); const faded = said.length - n1;
  const lines = said.slice(0, n0).map(p => p.txt), says = R.fightSays(win(MID.concat([{ xp: 675, champion: true, name: 'EL GUERO' }])), { where: 'the Strip' });
  const want = ['+10 FOLLOWERS. 3 of them put down at the dry wash. People saw it.', '+51 FOLLOWERS. 7 of them put down at the dry wash, and EL GUERO, their champion.', '+70 FOLLOWERS. THE BOSS is dead at the dry wash. The whole valley heard.',
    '+35 FOLLOWERS. Their place at the dry wash is gone.', '+80 FOLLOWERS. The job for Church is done.', '-15 FOLLOWERS. We ran at the dry wash.'];
  ok('M5 IT SAYS ITSELF: ' + JSON.stringify(lines) + '; the fade posts ' + faded + '; the end screen: ' + JSON.stringify(says),
    JSON.stringify(lines) === JSON.stringify(want) && said.slice(0, n0).every(p => p.kind === 'mine' && p.who === '@thecrew') && n1 === n0 && faded === 0 && says.n === 51 && says.head === '+51 FOLLOWERS' && says.line === '7 of them put down at the Strip, and EL GUERO, their champion.'); }

/* M6 */
{ const AL = T('slices/BOHEMIA_ALPHA_0_9.html'), DM = T('slices/BOHEMIA_DEMO.html'), SP = T('slices/BOHEMIA_SPOILS_SCREEN.html'), JK = T('slices/bohemia_job_kinds.js'), DG = T('slices/bohemia_job_danger.js'),
    CW = T('slices/BOHEMIA_CITY_WORLD.html'), FT = T('slices/BOHEMIA_FIGHT.html');
  const shell = s => /outcome\.foes = nfShellList\(\(d && d\.spoils && d\.spoils\.bodies\) \|\| \[\]/.test(s) && /followers: spoilsFollowers\(\)/.test(s) && /R\.fightSays\(NF\.over, \{ place: !!w\.FIGHT_AT_PLACE \}\)/.test(s);
  const m6 = [shell(AL), shell(DM),
    /S\.followers = o\.followers && typeof o\.followers\.n === 'number'/.test(SP) && /pf\.id = 'fame'/.test(SP) && SP.indexOf("pf.id = 'fame'") < SP.indexOf("(rc.lines || []).forEach(function(x){ var p = document.createElement('p')"),
    /BohemiaRenown\.fromAct\(nameAct \|\| act, job\.id, \{ skulls: job\.skulls \| 0, town: job\.from/.test(JK) && /jobGain\('civilian_contract_done', job\.skulls\)/.test(JK) && /BohemiaJobDanger\.bandWorth\(f\.band\)/.test(JK) && /RNc\.paidOf\(cl\)/.test(JK),
    /function bandWorth\(band\)/.test(DG) && /bandWorth: bandWorth/.test(DG) && /F\.xpOf\(k\)/.test(DG) && /\n    xpOf: xpOf,/.test(FT),
    /where: function\(\)\{ try \{ var c = ctx\(\); return c\.town \|\| c\.district \|\| null; \}/.test(CW) && /BohemiaRenown\.fightEnd\(oc, FIGHT_STAMP/.test(CW)];
  ok('M6 THE HOOKS: the shell hands the fight\'s men and the end screen its followers (alpha and demo); the end screen draws them first; a settled job hands its skulls; the card sums by skulls and band; the fight\'s own worth; the feed says where', m6.every(Boolean), m6.map(b => b ? 1 : 0).join('')); }

/* M7 PLANTED */
{ let flat = null, fade = null;
  try { const src = ENG.replace('var n = Math.max(least, Math.min(+W.most || least, base))', 'var n = 5'); const { R } = engine(src); flat = R.fightGain({ result: 'win', victory: true, alive: 0, foes: MID }); } catch (e) { flat = 'ERR ' + e.message; }
  try { const src = ENG.replace('fadeRank: 1,', 'fadeRank: 0,'); const { R } = engine(src); R.add(100, 'g', 'g'); fade = R.fade(15); } catch (e) { fade = 'ERR ' + e.message; }
  ok('M7 PLANTED: Battle Brothers\' flat 5 back reads a middling fight at ' + flat + '; the fade\'s rank at 0 takes ' + fade + ' from a nobody of 100 (the gate bites both)', flat === 5 && fade === 15); }

if (process.env.MORE_FILES) done();

/* P1, P2 */
function walk(args, tag) {
  const out = path.join(os.tmpdir(), 'mf_' + tag + '_' + process.pid);
  try { cp.execFileSync('node', [path.join(ROOT, 'tools/bohemia_jobs7_more_followers_on_the_phone.js'), '--out', out].concat(args), { stdio: ['ignore', 'inherit', 'inherit'], timeout: 540000 }); } catch (e) {}
  return JSON.parse(fs.readFileSync(path.join(out, 'more_followers_' + (args.indexOf('--alpha') >= 0 ? 'alpha' : 'demo') + '.json'), 'utf8'));
}
try {
  const runs = [walk([], 'demo'), walk(['--alpha'], 'alpha')], errs = [];
  runs.forEach(r => (r.errs || []).forEach(e => errs.push(e)));
  ok('P1 ON HIS PHONE, the demo and the alpha, upright: a real road fight (' + runs.map(r => r.tag + ' ' + (r.band ? r.band.men.length + ' men, worth ' + r.xp + ', champion ' + r.band.how : '?')).join('; ') + '); the end screen says ' + runs.map(r => JSON.stringify(r.screen && r.screen.head)).join(' / ') + ' first, worked out from the fight\'s own men (' + runs.map(r => r.want).join(' / ') + '); LEAVE adds ' + runs.map(r => (r.s1 - r.s0)).join(' / ') + '; the FEED page carries ' + runs.map(r => JSON.stringify(r.onPhone && r.onPhone.hit)).join(' / ') + '; a two-skull job ' + runs.map(r => r.job && r.job.gain).join(' / ') + '; a nobody\'s five days ' + runs.map(r => r.nobody).join(' / '),
    runs.every(r => r.F1 && r.F2 && r.F3 && r.F4), runs.map(r => r.err || '').join(' | '));
  ok('P2 nothing threw', runs.every(r => r.P) && !errs.length, errs.slice(0, 3).join(' | '));
} catch (e) { ok('the phone legs ran', false, String(e && e.message || e).slice(0, 300)); }
done();
