/* ============================================================================
   SETTINGS AND PAUSE (9/5/26, UI lane) -- board row [settings pause].
   "volume, mute, quit, save; nothing exists"

   MEASURED BEFORE BUILDING, and the row was right: ZERO settings surfaces in the
   walked city, no volume control anywhere in the shell or the city, no mute. The SAVE
   does exist (the city's own #savepanel behind its floppy chip), so the screen REACHES
   it rather than building a second one -- two save doors is two save bugs.

   IT LIVES IN THE SHELL, NOT THE CITY, for two measured reasons: the shell owns the
   one AudioContext (the city's own comment says "ONE AUDIOCONTEXT, THE PARENT'S"), and
   quitting means leaving the game, which only the shell can do. Being in the shell also
   means it reaches the walked surface AND the demo from one place, which rule 7 asks for.

   THERE IS NO PAUSE BUTTON AND THAT IS THE GAME'S OWN RULE. This valley runs on
   I-MOVE-YOU-MOVE -- "time moves when you move" -- so there is no clock to stop.
   Opening this screen already is the pause. A PAUSE button next to it would be a
   control that does nothing, which is worse than no control, so this gate does not
   look for one and would be wrong to.

   VOLUME AND MUTE RIDE MUS.OUT, WHICH IS ALREADY THE ONE PLACE EVERYTHING MEETS: every
   path to the speakers in the shell ends `sfxBus() || MUS.OUT || MUS.MAST ||
   AC.destination`, and MUS.OUT is the output bus the 8/2 note created exactly so the
   SFX bus would stop plugging into the music master. So the gate asserts the bus moves,
   not that some sound got quieter -- the bus is the claim.
   MUS.MAST is the MUSIC master and is deliberately untouched: a volume control that
   only moved the music would be a lie on its own label.
   ============================================================================ */
'use strict';
const { throughTheTitle } = require(require('path').join(__dirname, '..', 'tools/bohemia_through_the_title.js'));   /* rule 66: the title is in front of the door now */
const path = require('path'), http = require('http'), fs = require('fs');
const ROOT = path.dirname(__dirname), SLICES = path.join(ROOT, 'slices'), PORT = 8799;
let pass = 0, fail = 0;
const ok = (m, g) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m); };
const done = () => { console.log('\nSETTINGS AND PAUSE: ' + pass + ' ok, ' + fail + ' failed');
                     process.exit(fail ? 1 : 0); };
const TYPE = { '.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.json':'application/json','.webp':'image/webp',
               '.woff2':'font/woff2','.webmanifest':'application/manifest+json','.mp3':'audio/mpeg','.ogg':'audio/ogg','.wav':'audio/wav','.jpg':'image/jpeg' };
/* RE-AIMED 12/13 by UI SEVENTEEN: the game loads from ../engine/ and ../records/target/ too (the published folders, _config.yml), so this
   served slices/ alone and the game never came up whole (MEASURED: 'BohemiaMoneyWords is not defined', engine/bohemia_money_words.js a
   404, and no phone). It serves the published folders from the repo's root now, as the deploy does */
const PUBLISHED = ['slices/', 'engine/', 'records/target/'];
function serve(){ return new Promise(r=>{ const s=http.createServer((rq,rs)=>{
  const rel=decodeURIComponent(rq.url.split('?')[0]).replace(/^\/+/,''); const f=path.join(ROOT,rel);
  if(!PUBLISHED.some(x=>rel.startsWith(x))||!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){rs.statusCode=404;return rs.end('no');}
  rs.setHeader('content-type',TYPE[path.extname(f)]||'application/octet-stream');
  fs.createReadStream(f).pipe(rs); }); s.listen(PORT,'127.0.0.1',()=>r(s)); }); }
const MIN = 44;

(async () => {
  let chromium;
  try { chromium = require('/opt/node22/lib/node_modules/playwright').chromium; }
  catch (e) { try { chromium = require('playwright').chromium; } catch (e2) { ok('playwright available', false); done(); } }
  const srv = await serve();
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport:{width:390,height:844}, deviceScaleFactor:2, isMobile:true, hasTouch:true });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0,130)));
  await p.goto('http://127.0.0.1:'+PORT+'/slices/BOHEMIA_DEMO.html',{waitUntil:'load',timeout:120000});
  await throughTheTitle(p);   /* __THE_START_SCREEN__: a stranger presses NEW GAME first, then meets the door as before */
  await p.waitForTimeout(1300);

  /* THE SPLASH HAS EXACTLY ONE THING TO DO. A second button on the one screen that has
     to be simple is a fork in the worst possible place. */
  const onSplash = await p.evaluate(() => { const g=document.getElementById('gearbtn');
    return g ? getComputedStyle(g).display !== 'none' : null; });
  ok('the settings gear is NOT on the front splash -- that screen has one job', onSplash === false);

  /* RE-AIMED 12/13 by UI SEVENTEEN: BEGIN is the door's own button (#fronttap), no longer at a fixed (195, 509); in, the phone comes up */
  await p.evaluate(() => { const b = document.getElementById('fronttap'); if (b) b.click(); });
  for (let i = 0; i < 120; i++) { if (await p.evaluate(() => { const a = document.querySelector('#bohphone .app[data-app=settings]'); return !!a && a.getBoundingClientRect().width > 0; })) break; await p.waitForTimeout(500); }
  try { await p.evaluate(() => { const n=document.getElementById('openNot'); if(n) n.click(); }); } catch(e) {}
  await p.waitForTimeout(1200);

  /* RE-AIMED 12/13 by UI SEVENTEEN (rule 495(a): a gate re-aimed to the newer rule, never deleted). The legs here were written for the
     9/5 floating gear on the WALKED STREET: the walk is dead (9/28, the map is Battle Brothers'), and every button lives on the phone
     (rule 238, 10/26, said again 12/12): the way in is the phone's SETTINGS app, drawn tiny and pressed with a finger's reach (238(b)).
     The thumb is measured the way UI SIXTEEN's research measures it (WCAG 2.2 2.5.8, Apple's 44 is a tappable area, not a drawing):
     the app's own cell at least 24 by 24; the card's controls DRAWN small and PRESSED by 44 on the glass (the drawing and its ring). */
  const door = await p.evaluate(() => { const a = document.querySelector('#bohphone .app[data-app=settings]'); if (!a) return null; const r = a.getBoundingClientRect(), cs = getComputedStyle(a);
    return { shown: r.width > 0 && cs.visibility !== 'hidden' && cs.display !== 'none', w: Math.round(r.width), h: Math.round(r.height) }; });
  ok('and once the game is up the way in is ON THE PHONE: its SETTINGS app (rule 238)', !!door && door.shown, JSON.stringify(door));
  ok('and the app\'s own cell takes a finger (at least 24 x 24, rule 238(b): tiny is fine) ' + (door ? door.w + 'x' + door.h : '?'),
     !!door && door.w >= 24 && door.h >= 24);

  const city = p.frames().find(f => /CITY_WORLD/.test(f.url()));
  ok('the map is up to open the card over', !!city);

  await p.evaluate(() => { const a = document.querySelector('#bohphone .app[data-app=settings]'); if (a) a.click(); else document.getElementById('gearbtn').click(); });
  await p.waitForTimeout(450);
  /* RE-AIMED 11/21 by UI FIVE (red on main, not on the red list): since rule 448 (11/14) the card grows out of the phone's spot, so at
     450 ms it was still growing (every control 0.93 of its size: 41 of 44; on main's slower fit 0.70: 31 of 44). The card is read
     once it has stopped moving: its box the same for half a second (the growth moves in stop-motion holds of a beat's fraction, so
     two frames alike is a hold, not the end; measured: 36 of 44 read in a hold), three seconds at most; the size he presses */
  await p.evaluate(async () => { const c = document.getElementById('setcard'); let last = '', same = 0;
    for (let i = 0; i < 180 && same < 30; i++) { await new Promise(r => requestAnimationFrame(r)); const q = c.getBoundingClientRect(), k = [q.left, q.top, q.width, q.height].map(v => Math.round(v)).join(',');
      same = k === last ? same + 1 : 0; last = k; } });
  /* RE-AIMED 11/7 (UI 9, rule 402 amended: 'not just do a next page bullshit'): the card is ONE card again, every row on the glass
     at once (UI 8's four tabs are gone); every control and word is read in one pass (the loop stays for one tab: T is 1) */
  const panel = await p.evaluate(() => {
    const w = document.getElementById('setwrap'), NS = window.BohemiaNoScroll && window.BohemiaNoScroll.settingsTab ? window.BohemiaNoScroll : null, T = NS && NS.TABS ? NS.TABS.length : 1;
    const card = document.getElementById('setcard'), z = parseFloat(getComputedStyle(card).getPropertyValue('--ns-z')) || 1;
    const ctrls = [], seen = new Set(); let text = '';
    for (let t = 0; t < T; t++) {
      if (NS) NS.settingsTab(t);
      [...document.querySelectorAll('#setcard [role=button],#setcard .vb,#setcard .setbtn')].forEach(n => { const r = n.getBoundingClientRect();
        if (!(r.width > 0 && r.height > 0) || seen.has(n)) return; seen.add(n);
        const a = getComputedStyle(n, '::after'), ring = a && a.content && a.content !== 'none' && a.position === 'absolute' ? [parseFloat(a.width) * z, parseFloat(a.height) * z] : [0, 0];
        ctrls.push({ id: n.id || String(n.className), w: Math.round(r.width), h: Math.round(r.height), pw: Math.round(Math.max(r.width, ring[0] || 0)), ph: Math.round(Math.max(r.height, ring[1] || 0)) }); });
      text += ' ' + (card.innerText || '');
    }
    if (NS) NS.settingsTab(0);
    /* the card leaves THE PHONE in sight (screen laws 2 and 16, SWEEP ONE #10) and the top bar's numbers (it stood over them both) */
    const cr = card.getBoundingClientRect(), ph = document.getElementById('bohphone'), pr = ph ? ph.getBoundingClientRect() : null, pcs = ph ? getComputedStyle(ph) : null;
    const cross = (a, b) => !!a && !!b && Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1;
    let bar = null; try { const f = document.getElementById('cityFrame'), b = f && f.contentDocument.getElementById('bmtb'); if (b && b.getBoundingClientRect().height > 4) { const fr = f.getBoundingClientRect(), r = b.getBoundingClientRect(); bar = { left: fr.left + r.left, top: fr.top + r.top, right: fr.left + r.right, bottom: fr.top + r.bottom }; } } catch (e) {}
    return { shown: getComputedStyle(w).display !== 'none' && w.classList.contains('on'), ctrls,
             small: ctrls.filter(c => c.pw < 44 || c.ph < 44),
             phone: pr ? { seen: +pcs.opacity > 0.5 && pcs.visibility !== 'hidden' && pcs.display !== 'none', crossed: cross(cr, pr) } : null,
             barCrossed: cross(cr, bar), card: [cr.left, cr.top, cr.right, cr.bottom].map(Math.round), place: w.getAttribute('data-u17-place'),
             text: text.replace(/\s+/g,' ').trim() };
  });
  ok('the screen opens', panel.shown);
  ok('and every control on it is pressed by a thumb: its drawing and its reach at least 44 on the glass (' + panel.ctrls.length + ' controls)'
     + (panel.small.length ? ' -- ' + panel.small.map(c=>c.id+' '+c.pw+'x'+c.ph).join(', ') : ''),
     panel.ctrls.length >= 8 && panel.small.length === 0);
  ok('and THE PHONE stays in its corner in sight, the card clear of it (screen law 16, place ' + panel.place + ', card ' + panel.card.join(',') + ')',
     !!panel.phone && panel.phone.seen && !panel.phone.crossed, JSON.stringify(panel.phone));
  ok('and the card stands under the top bar, never over its numbers', !panel.barCrossed);
  ok('and the player\'s settings carry no test door and no VOTE door (the demo; the alpha keeps both)',
     !/\(TEST\)|VOTE ON WHAT IS NEW/.test(panel.text) && !(await p.$('#setcrisisgo')) && !(await p.$('#setvote')));
  const words = panel.text.toUpperCase();
  ok('and the row\'s four things are all on it: volume, mute, save, quit',
     /* 10/20 (SOUNDS, rule 122c): the volume is the ALL row and the MUSIC, AMBIENCE and EFFECTS sliders now; the
        word SOUNDS left the card with the old five-step row */
     /SOUND|MUSIC|AMBIENCE|EFFECTS/.test(words) && /MUTE/.test(words) && /SAVE/.test(words) && /QUIT/.test(words));

  /* THE BUS IS THE CLAIM. */
  const audio = await p.evaluate(() => {
    const S = window.BOHEMIA_SETTINGS; if (!S) return null;
    const out = {};
    S.set(1, false); out.low  = S.busGain();
    S.set(5, false); out.high = S.busGain();
    S.set(5, true);  out.mute = S.busGain();
    S.set(5, false); out.back = S.busGain();
    S.set(3, false); out.mid  = S.busGain();
    return out;
  });
  ok('SOUND moves the one bus every sound in the game meets (level 1 -> '
     + (audio && audio.low) + ', level 5 -> ' + (audio && audio.high) + ')',
     !!audio && audio.low !== null && audio.high !== null && audio.low < audio.high);
  ok('MUTE takes it to silence and unmuting puts the level back rather than a default '
     + '(muted -> ' + (audio && audio.mute) + ', back -> ' + (audio && audio.back) + ')',
     !!audio && audio.mute === 0 && audio.back === audio.high);

  /* SAVE REACHES THE SAVE THAT ALREADY EXISTS. */
  await p.evaluate(() => { const w=document.getElementById('setwrap');
    if (!w.classList.contains('on')) { const a = document.querySelector('#bohphone .app[data-app=settings]'); if (a) a.click(); else document.getElementById('gearbtn').click(); } });
  await p.waitForTimeout(350);
  await p.evaluate(() => document.getElementById('setsave').click());
  await p.waitForTimeout(900);
  const saved = await city.evaluate(() => { const n = document.getElementById('savepanel');
    return n ? { shown: getComputedStyle(n).display !== 'none',
                 txt: (n.innerText||'').replace(/\s+/g,' ').slice(0,60) } : null; });
  ok('SAVE opens the save the game already has, rather than a second one'
     + (saved && saved.shown ? ' ("' + saved.txt + '")' : ''), !!saved && saved.shown);

  /* QUIT GOES BACK TO THE FRONT DOOR, and the door still opens. */
  await city.evaluate(() => { const n=document.getElementById('savepanel'); if(n) n.style.display='none'; });
  await p.evaluate(() => { const a = document.querySelector('#bohphone .app[data-app=settings]'); if (a) a.click(); else document.getElementById('gearbtn').click(); });
  await p.waitForTimeout(350);
  await p.evaluate(() => document.getElementById('setquit').click());
  await p.waitForTimeout(900);
  const quit = await p.evaluate(() => {
    const f = document.getElementById('front'), g = document.getElementById('gearbtn');
    return { front: f ? getComputedStyle(f).display !== 'none' : null,
             gear: g ? getComputedStyle(g).display === 'none' : null,
             /* RE-AIMED 12/5 by UI EIGHT: the closed card is laid out and unseen (visibility hidden, rule 480(c)); closed is not on the glass */
             closed: (function(w){ var cs = getComputedStyle(w); return cs.display === 'none' || cs.visibility === 'hidden'; })(document.getElementById('setwrap')) }; });
  ok('QUIT puts you back at the front door with the screen closed and the gear gone',
     quit.front === true && quit.gear === true && quit.closed === true);
  /* RE-AIMED 11/21 by UI FIVE: the front door now opens on the title (NEW GAME, CONTINUE, SETTINGS; RUN [the start screen]) and its
     BEGIN is no longer at a fixed (195, 509): back in the way a stranger is, the title first, then the door's own button */
  /* RE-AIMED 12/13 by UI SEVENTEEN: over a game in play the title's NEW GAME asks three times (rule 594(b)); back in is its CONTINUE */
  for (let i = 0; i < 40; i++) { const c = await p.evaluate(() => { const b = document.querySelector('#title .bm-start [data-k=continue]') || document.querySelector('#title [data-k=cont]'); if (!b || b.disabled) return false; b.click(); return true; }); if (c) break; await p.waitForTimeout(250); }
  await p.waitForTimeout(800);
  await p.evaluate(() => { const f = document.getElementById('front'); if (f && getComputedStyle(f).display !== 'none') { const b = document.getElementById('fronttap'); if (b) b.click(); } });
  for (let i = 0; i < 40; i++) { if (await p.evaluate(() => { const f = document.getElementById('front'); return !!f && getComputedStyle(f).display === 'none'; })) break; await p.waitForTimeout(250); }
  const backIn = await p.evaluate(() => { const f=document.getElementById('front');
    return f ? getComputedStyle(f).display === 'none' : null; });
  ok('and the door still opens afterwards -- QUIT is not a dead end', backIn === true);

  /* IT REMEMBERS. A phone that forgets you muted it is a phone you mute twice. */
  await p.evaluate(() => window.BOHEMIA_SETTINGS.set(2, true));
  await p.waitForTimeout(300);
  await p.reload({ waitUntil: 'load' });
  await p.waitForTimeout(1600);
  const remembered = await p.evaluate(() => window.BOHEMIA_SETTINGS
    ? window.BOHEMIA_SETTINGS.get() : null);
  ok('and it remembers across a reload (' + JSON.stringify(remembered) + ')',
     !!remembered && remembered.vol === 2 && remembered.muted === true);

  /* IT MUST NOT TOUCH SOMEBODY ELSE'S OFFLINE RENDER. Measured, not assumed: the
     menu-music checker renders a bar by parking an OfflineAudioContext node in
     MUS.OUT, rendering, and putting the real one back. This screen polls MUS.OUT,
     so it lands inside that window, and the first cut set a gain ramp on it --
     which changed the loudness of the rendered bar and failed three menu songs on
     a rule they obey. So: swap in an offline node the way that checker does, and
     the settings screen must see NO bus at all and leave the node's gain exactly
     where the render left it. */
  /* the reload above left us on the splash with no audio graph yet, and this leg
     is about the LIVE bus, so open the door and let the sound come up first --
     otherwise the swap restores an MUS.OUT that was never there. */
  await p.mouse.click(195, 509);
  await p.waitForTimeout(4000);
  const offline = await p.evaluate(async () => {
    if (typeof MUS === 'undefined' || !MUS) return { skip: 'no MUS' };
    if (!MUS.OUT) return { skip: 'no live bus to protect' };
    const OAC = new OfflineAudioContext(2, 4410, 44100);
    const fake = OAC.createGain(); fake.gain.value = 0.5; fake.connect(OAC.destination);
    const save = { AC: MUS.AC, MAST: MUS.MAST, OUT: MUS.OUT };
    MUS.AC = OAC; MUS.MAST = fake; MUS.OUT = fake;
    const sawBus = window.BOHEMIA_SETTINGS.busGain();
    window.BOHEMIA_SETTINGS.set(1, false);          /* a real change, mid-render */
    await new Promise(r => setTimeout(r, 1200));    /* longer than the 500ms poll */
    const gain = fake.gain.value;
    MUS.AC = save.AC; MUS.MAST = save.MAST; MUS.OUT = save.OUT;
    return { sawBus, gain };
  });
  ok('it does not reach into an offline render: no bus found there, and the render'
     + ' keeps its own gain (saw ' + JSON.stringify(offline.sawBus) + ', gain '
     + offline.gain + ')',
     !offline.skip && offline.sawBus === null && Math.abs(offline.gain - 0.5) < 1e-6);

  /* AND THE REAL BUS STILL MOVES AFTERWARDS -- the guard must not have turned the
     screen off, which is the cheap way to pass the leg above. */
  await p.evaluate(() => window.BOHEMIA_SETTINGS.set(5, false));
  await p.waitForTimeout(300);
  const afterGuard = await p.evaluate(() => window.BOHEMIA_SETTINGS.busGain());
  ok('and the real bus still moves once the render is over (' + afterGuard + ')',
     typeof afterGuard === 'number' && Math.abs(afterGuard - 1) < 0.02);

  ok('no page error while doing any of it' + (errs.length ? ' -- ' + errs[0] : ''), errs.length === 0);
  await b.close(); srv.close(); done();
})();
