#!/usr/bin/env node
/* FOLLOWERS ARE EARNED (STAFF 3 11/30, VAMILY rule 499, his note 3: 'in Battle Brothers, for people to join your retinue, you have to do
   certain things to unlock that type of retinue slot... the retinue guy that helps with more people that I can get at settlements,
   actually have to hire 12 people'). Every camp follower carries a Battle Brothers-style way in (records/target/bb/retinue.json 'earn'),
   judged by HOME BASE's one evaluator (engine/bohemia_home.js wayMet: no second unlock system), counted by the camp book's deeds
   (engine/bohemia_camp.js did/facts), told once the moment it opens (opened), shut in the hall until then (its how-line said).
     E1 THE DATA: all eighteen have a way of a kind the evaluator knows, a how-line with {have} and {need}, Battle Brothers' own words;
        the Recruiter's is Battle Brothers' exactly: twelve men recruited
     E2 THE BOOK: a new company has every follower shut (his how-line '0 of N'); the deeds open exactly the ones they meet; a deed counted
        twice by its key counts once; opened() tells each once
     E3 THE HALL AND THE DEEDS: the hall refuses a follower not earned and says how; the card and the tile show it; a hire, a town, a job
        and a won fight each count (and only a won fight against a beast counts for the scout)
     E4 THE RECRUITER: earned, he makes a man a tenth cheaper and puts 2 to 4 more men at the post (the hall's recruiterCut and recruiterMore)
     P1 PLANTED: a way the evaluator does not know reads as shut, never open
   No browser. The phone proof: tools/bohemia_staff_followers_earned_on_the_phone.js */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w ? '  [' + w + ']' : '')); };
const store = {};
global.window = { localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } } };
const H = require(path.join(ROOT, 'engine/bohemia_home.js')); window.BohemiaHome = H;
const C = require(path.join(ROOT, 'engine/bohemia_camp.js'));
const RET = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/retinue.json'), 'utf8')), F = RET.followers.value;
const KINDS = ['boss', 'lives_there', 'clout', 'job', 'hired', 'found', 'recruited', 'won', 'towns', 'jobs'];
console.log('\nFOLLOWERS ARE EARNED\n');
{ const bad = F.filter(f => !(f.earn && Array.isArray(f.earn.by) && f.earn.by.length && f.earn.by.every(w => KINDS.includes(w.kind)) && /\{have\}/.test(f.earn.how) && /\{need\}/.test(f.earn.how) && f.earn.bb));
  const rc = F.find(f => f.id === 'recruiter').earn.by[0];
  ok('E1 THE DATA: ' + (F.length - bad.length) + ' of ' + F.length + ' with a way in; the Recruiter: ' + JSON.stringify(rc), !bad.length && F.length === 18 && rc.kind === 'recruited' && rc.n === 12, bad.map(f => f.id).join(',')); }
{ Object.keys(store).forEach(k => delete store[k]);
  const o0 = C.offer(), open0 = o0.filter(o => !o.soon && !o.locked).map(o => o.id), lines0 = o0.filter(o => o.locked && /\(0 of \d+/.test(o.how)).length;
  for (let i = 0; i < 12; i++) C.did('recruit', 'man' + i); C.did('recruit', 'man3');
  C.did('town', 'A'); C.did('town', 'B'); C.did('town', 'A');
  for (let i = 0; i < 4; i++) C.did('won', null, null);
  const f = C.facts(), o1 = C.offer(), open1 = o1.filter(o => !o.soon && !o.locked).map(o => o.id).sort();
  const want = F.filter(r => !r.shut && r.earn.by.some(w => (w.kind === 'recruited' && w.n <= 12) || (w.kind === 'towns' && w.n <= 2) || (w.kind === 'won' && !w.family && w.n <= 4))).map(r => r.id).sort();
  const told = C.opened(), again = C.opened();
  ok('E2 THE BOOK: a new company ' + open0.length + ' open (' + lines0 + ' saying 0 of N); after 12 hires (one twice), 2 towns (one twice), 4 fights won: ' + JSON.stringify({ recruited: f.recruited, towns: f.towns, won: f.won }) + ', open ' + open1.join(','),
    open0.length === 0 && lines0 > 0 && f.recruited === 12 && f.towns === 2 && f.won === 4 && JSON.stringify(open1) === JSON.stringify(want) && told.slice().sort().join() === want.join() && again.length === 0,
    'told ' + told.join(',') + ' then ' + again.length);
  C.did('won', null, null); const scoutBefore = C.earned('scout'); for (let i = 0; i < 5; i++) C.did('won', null, 'beasts');
  ok('E2 THE SCOUT: five fights won against no beast leave him shut, five against beasts open him (Battle Brothers: Win 5 battles against Beasts)', !scoutBefore && C.earned('scout')); }
{ const ss = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_SETTLEMENT_SCREEN.html'), 'utf8'), al = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_ALPHA_0_9.html'), 'utf8'), jk = fs.readFileSync(path.join(ROOT, 'slices/bohemia_job_kinds.js'), 'utf8');
  const take = /if\(C\.earned && !C\.earned\(f\.id\)\)\{ heard\(f\.how \|\| C\.earnLine\(f\.id\)\); return false; \}/.test(ss);
  const card = /if\(f\.locked && !f\.hired\) bt = act\('Not yet', String\(f\.price\), function\(\)\{ heard\(f\.how\); \}, true\);/.test(ss) && /d\.textContent = f\.locked && !f\.hired \? f\.how : f\.says;/.test(ss);
  const tile = /if\(f\.locked && !f\.hired\) bt = act\('Not yet', '', function\(\)\{ heard\(f\.how\); \}, true\);/.test(ss);
  const hooks = /campDeed\('recruit', def\.hid \|\| def\.name\);/.test(ss) && /campDeed\('town', S\.place\.name\);/.test(ss) && /root\.BohemiaCamp\.did\('job', job\.id, job\.plays \|\| null\)/.test(jk) &&
    /BCw\.did\('won', null, beastW \? 'beasts' : null\)/.test(al) && /NF\._campWon = 0;/.test(al);
  ok('E3 THE HALL AND THE DEEDS: refused and said, the card and the tile shut with the line; a hire, a town, a job and a won fight counted', take && card && tile && hooks, ['take ' + take, 'card ' + card, 'tile ' + tile, 'hooks ' + hooks].join(', ')); }
{ const ss = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_SETTLEMENT_SCREEN.html'), 'utf8'), r = F.find(f => f.id === 'recruiter');
  Object.keys(store).forEach(k => delete store[k]); const cut0 = C.mult('hire'); C.hire('recruiter');
  const okR = r.nums.hire === 0.9 && r.nums.postLo === 2 && r.nums.postHi === 4 && C.mult('hire') === 0.9 && cut0 === 1 && C.plus('postLo') === 2 && C.plus('postHi') === 4 &&
    /function recruiterCut\(\)\{ try\{ return window\.BohemiaCamp && BohemiaCamp\.mult \? BohemiaCamp\.mult\('hire'\) : 1;/.test(ss) && /n \+= recruiterMore\(/.test(ss);
  ok('E4 THE RECRUITER: hire x' + C.mult('hire') + ', ' + C.plus('postLo') + ' to ' + C.plus('postHi') + ' more men at the post, ' + r.price + ' batteries (Battle Brothers 3,000 crowns at ten to one)', okR); }
{ const f = C.facts(); ok('P1 PLANTED: a way of an unknown kind reads shut', H.wayMet({ kind: 'dance', n: 1 }, f) === false && H.wayMet({ kind: 'recruited', n: 1 }, { recruited: 1 }) === true); }
console.log('\nFOLLOWERS ARE EARNED: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
