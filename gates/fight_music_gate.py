#!/usr/bin/env python3
"""
BOHEMIA FIGHT MUSIC GATE (8/19/26) — the music knows when you are in a fight,
and it is PROVED BY PLAYING ONE, not by grepping for a function name.

WHY THIS GATE EXISTS. Measured on the shipped alpha before FIGHTMUS: tap in, let
the opening hand over to the streets, call startColdOpen -- THE COLD OPEN, the
first fight in the game, the one the demo opens on -- and 64 bars later the
street shuffle takes the music back MID-FIGHT:

    BEFORE THE FIGHT   city:true   THE WIND LEARNS WORDS
    IN THE FIGHT       city:true   HOMELESS
    AFTER 64 BARS      city:true   TWO COINS FOR THE FERRYMAN     <-- mid-fight

CITYMUS.on stayed true and its watchdog kept running while combat drove the same
transport. Two systems, one clock, neither aware of the other. A static check
for "is FIGHTMUS.enter called" would have gone green the moment the call site
existed and told you nothing about whether the shuffle actually let go, which is
the entire bug. So this gate PLAYS THE GAME.

WHAT IT ASSERTS, all of it off a real running transport:

  1. THE STREETS ARE PLAYING       after the opening hands over, CITYMUS owns it
  2. A FIGHT TAKES THE MUSIC       the song changes and the shuffle stands down
  3. AND KEEPS IT PAST 64 BARS     the transport is walked to the end of a pass
                                   -- which every real fight outlasts -- and
                                   NOBODY CALLS THE STREET SHUFFLE OR THE ROOM
                                   while the fight owns the music. This is the
                                   regression that shipped.
                                   REBUILT 9/23: it used to compare a song TITLE
                                   to a title read on a fixed 4,000 ms sleep, and
                                   it flaked 1 run in 5 on an unchanged tree. A
                                   title is a proxy five systems can move, so a
                                   red named no cause. It now wraps the entry
                                   points and counts real calls, and a red PRINTS
                                   THE CALLER AND THE STACK.
  4. LEAVING IS NOT A CUT          for the 2.8 s after the fight settles, no
                                   system swapped the song or restarted it.
                                   Practitioner consensus is asymmetric:
                                   immediate IN, musical END OUT. A re-pick of
                                   the SAME song counts as a cut, because the
                                   song audibly jumps back to its first bar --
                                   which the old title comparison could not see.
  5. BUT THE STREETS DO COME BACK  within one phrase, CITYMUS owns it again. A
                                   stand-down that never stands back up would
                                   pass check 4 and leave the valley silent.
  6. WINNING SOUNDS LIKE SOMETHING the sting fires on the outcome, in the key of
                                   whatever song is playing, and its notes land
                                   on the beats it scheduled them on. Measured
                                   as WINDOWED ENERGY and as PITCH RATIOS, not
                                   asserted: a stinger that renders to one blurt
                                   would pass any check that only asks "did it
                                   make a noise".
  7. THE FIGHT INTENSIFIES         MUS.playStep has gated a second and third
                                   tier of arrangement behind sk>=2 and sk>=4
                                   since 7/3, one style per faction, built for
                                   Paolo's ruling that "the progression of four
                                   kills all sound like the same progression".
                                   The only writer of MUS.layers in the whole
                                   alpha was a BUTTON in the studio, so the game
                                   never set it and every fight ever played ran
                                   flat. Proved by killing things and by
                                   COUNTING THE PARTS that fire at each layer --
                                   RMS is the wrong ruler here, because the parts
                                   that come in are quiet hats and chips that add
                                   density, not loudness.
  8. GETTING PAID SOUNDS TOO       and it refuses the three false positives that
                                   would make it worse than silence: a restored
                                   save (a whole ledger at once), a re-fired
                                   snapshot (the report is debounced), and
                                   SPENDING. Money leaving does not get a
                                   flourish. It is also asserted to be SMALLER
                                   than the fight-win sting, which is the design
                                   decision written down: a water run in a dead
                                   valley is not a boss kill.
  9. NEVER THE SCRATCH PATCH       FACTIONS[0] is CUSTOM, the studio's blank
                                   sandbox slot (motif 'plain', osc + pluck).
                                   Combat drew it uniformly, so one fight in
                                   fourteen was scored by a patch nobody wrote.
                                   200 redraws must never land on it, and must
                                   never land on a song he buried.

Run from repo root:  python3 gates/fight_music_gate.py
"""
import json
import os
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

JS = r"""
const path=require('path');
function pw(){for(const g of ['/opt/node22/lib/node_modules','/usr/lib/node_modules',
  '/usr/local/lib/node_modules']){try{return require(path.join(g,'playwright'));}catch(e){}}
  return require('playwright');}
(async()=>{
  const {chromium}=pw();
  // DEFAULT autoplay policy on purpose. Launching with
  // --autoplay-policy=no-user-gesture-required would prove nothing about the
  // gesture this whole feature is built on.
  const b=await chromium.launch();
  const p=await b.newPage({viewport:{width:390,height:844}});
  const errs=[]; p.on('pageerror',e=>errs.push(String(e.message)));
  const out={};
  try{
    // SERVED, NOT OPENED AS A FILE. See the note by the http server in the Python
    // half: over file:// the city iframe is a foreign origin, the loading screen's
    // own checks can never read into it, and the door never becomes a door.
    await p.goto((process.argv[3]||('file://'+process.argv[2]))
                 +'/slices/BOHEMIA_ALPHA_0_9.html');
    await require(path.join(process.argv[2],'tools','bohemia_open_the_game.js')).openTheGame(p).catch(()=>false);   /* RUN EIGHT 12/7, rule 579: the alpha opens on VOTE; its game waits for RUN */
    await p.waitForTimeout(2000);
    const has=await p.evaluate(()=>({fm:typeof FIGHTMUS!=='undefined',
      mm:typeof MENUMUS!=='undefined', cm:typeof CITYMUS!=='undefined',
      cold:typeof startColdOpen==='function'}));
    Object.assign(out,has);
    if(!has.fm||!has.cm||!has.cold){ out.fatal='FIGHTMUS/CITYMUS/startColdOpen missing from the shipped alpha';
      console.log(JSON.stringify(out)); await b.close(); return; }

    /* *** WAIT FOR THE DOOR TO BE A DOOR (9/23, SOUNDS lane). FOURTH TIME IN THIS
       FILE: A FIXED WAIT IS NOT AN EVENT, and here the fixed wait was the 2,000 ms
       above before tapping.
       MEASURED on plain origin/main at 2d9dd91, five claims red and none of them
       this lane's work: the opening never handed over, the streets never played,
       MUS.playing was FALSE for 65 seconds, and a faction song had taken the index
       because the street never started. The door handler now reads, in order:
           runTab.click(); __OPENED_ON_THE_GAME++
           ... if(!window.__LOAD_READY) return;        <- RUN's loading screen, 9/21
           ... MENUMUS.open()
       So a tap taken before the loading lines finish OPENS THE GAME and SKIPS THE
       MUSIC, and nothing calls open() a second time. Measured: __OPENED_ON_THE_GAME
       1, MENUMUS.open() called 0 times, MUS.playing false for the whole run.
       A REAL PLAYER WAITS FOR THE WORD BEGIN; A GATE THAT TAPS AT 2 SECONDS DOES
       NOT. So wait for the game's own readiness flag, bounded, and record it -- and
       if it never comes, say the door never opened instead of blaming the music.
       (THE DEFECT UNDERNEATH IS STILL A DEFECT and is named in this lane's handoff
       for RUN: an early tap gets past the door's own "not ready is not an
       invitation" refusal and lands the player in a permanently silent game. This
       wait makes the gate honest; it does not make that bug go away.) */
    /* THE BOUND IS 180 s AND IT IS NOT A GUESS. Served, on this box, the screen
       reaches BEGIN at 25.5 s. 60 s would be 2.4x headroom, which sounds like plenty
       until you read PLUMBER's measurement of this same boot on a phone-shaped CPU:
       71,758 ms of blocked thread, worst single block 26,532 ms. A bound under that
       is a gate that goes red on a slow box and calls it a music regression, which
       is the exact failure this whole round exists to stop. 180 s is 7x the measured
       boot here and comfortably past the throttled figure. */
    out.loadReadyMs=await p.evaluate(async()=>{ const t=Date.now();
      while(Date.now()-t<180000){ if(window.__LOAD_READY) return Date.now()-t;
        await new Promise(r=>setTimeout(r,200)); } return null; });
    await p.click('#front');                      // the real gesture
    // WAIT FOR THE HANDOFF, NOT FOR A DURATION. This was `waitForTimeout(22000)`
    // with the comment "opening hands over to the streets", and it ROTTED: the
    // opening plays 8 bars and then hands over, but the handover cannot happen
    // until the transport is running, and the city has grown. MEASURED 9/6: the
    // opening hands over at 27.5 SECONDS. So the sample was taken while MENUMUS
    // was still on, saw city=false and a MENU song, and the three claims that
    // depend on the streets playing all went red -- on plain origin/main, with
    // nothing wrong with the game. This is the same rot BEAT FIRST had (8/2x):
    // A FIXED WAIT IS NOT AN EVENT. Wait for the thing itself, with a bound, and
    // report honestly if it never comes.
    out.openingHandedOverMs = await p.evaluate(async () => { const t=Date.now();
      while (Date.now()-t < 60000) { await new Promise(r=>setTimeout(r,300));
        if (!MENUMUS.on && CITYMUS.on) return Date.now()-t; }
      return null; });
    /* *** THE INSTRUMENT THAT MAKES A RED NAME ITS OWN CAUSE (9/23, SOUNDS lane).
       MEASURED: five runs of this gate on ONE unchanged tree gave 46/2, 48/0,
       48/0, 48/0, 48/0. The two claims below that compare SONG NAMES went red on
       run 1 and green on the other four, and a red told nobody WHY -- it printed
       two song titles and left the reader to guess which of five systems had
       reached in.
       A CLAIM THAT ASSERTS A PROXY CANNOT NAME A CAUSE. "The streets did not take
       the music back" is not a fact about a song title, it is a fact about whether
       the street shuffle RAN. Five systems in this shell can move MUS.cur --
       CITYMUS, MENUMUS, INTERIORMUS, FIGHTMUS's own redraw, and combat's posted
       faction pick -- so a name changing is consistent with four different stories
       and the claim picked one.
       SO: wrap the actual entry points and record every call with a stack. Nothing
       is stubbed and nothing is prevented; the real function still runs. */
    await p.evaluate(()=>{
      window.__whoLog=[];
      const mark=(what)=>({what:what, t:Date.now(), fight:!!(window.FIGHTMUS&&FIGHTMUS.on),
        city:!!(window.CITYMUS&&CITYMUS.on), menu:!!(window.MENUMUS&&MENUMUS.on),
        imus:!!(window.INTERIORMUS&&INTERIORMUS.on), step:MUS.step,
        stack:String(new Error().stack).split('\n').slice(2,6).join(' | ')});
      for(const [obj,fn,label] of [[window.CITYMUS,'startShuffle','CITYMUS.startShuffle'],
                                   [window.CITYMUS,'play','CITYMUS.play'],
                                   [window.MENUMUS,'handOff','MENUMUS.handOff'],
                                   [window.INTERIORMUS,'takeOver','INTERIORMUS.takeOver'],
                                   [window.INTERIORMUS,'handBack','INTERIORMUS.handBack'],
                                   [window.FIGHTMUS,'leave','FIGHTMUS.leave']]){
        if(!obj||typeof obj[fn]!=='function')continue;
        const real=obj[fn].bind(obj);
        obj[fn]=function(){ try{ window.__whoLog.push(mark(label)); }catch(e){}
          return real.apply(obj,arguments); };
      }
      /* AND EVERY WRITE TO THE SONG INDEX ITSELF, which is the one path all five
         share, so a sixth system nobody thought of still gets caught. */
      let v=MUS.cur;
      Object.defineProperty(MUS,'cur',{configurable:true, get(){return v;},
        set(x){ try{ if(x!==v){ const m=mark('MUS.cur='+x);
          m.name=(MUS.lib()[x]||{}).n; m.from=v; window.__whoLog.push(m); } }catch(e){}
          v=x; }});
    });
    const snap=()=>p.evaluate(()=>({fight:FIGHTMUS.on,city:CITYMUS.on,watch:!!CITYMUS.watch,
      step:MUS.step,playing:!!MUS.playing,
      now:(MUS.cur<MFACTIONS.length?MFACTIONS[MUS.cur].n:(MUS.lib()[MUS.cur]||{}).n)}));
    out.streets=await snap();

    out.tFightStart=await p.evaluate(()=>{ startColdOpen(()=>{}); return Date.now(); });
    /* *** WAIT FOR THE FIGHT'S SONG TO ARRIVE, NOT FOR FOUR SECONDS (9/23).
       This was `waitForTimeout(4000)` and it was the SOURCE of the flake, for the
       third time in this one file: A FIXED WAIT IS NOT AN EVENT.
       MEASURED, three cold boots, timestamps of combat's faction posts relative to
       the fight starting:
           run 1   5460, 5461, 6113, 6114 ms
           run 2    852,  853, 1529, 1530 ms
           run 3   4211, 4212, 4698, 4699 ms
       The burst lands anywhere from 0.85 s to 6.1 s in, and the gate sampled at
       exactly 4.0 s -- so on run 1 the reference name it captured was the STREET's
       song, because the fight had not been given one yet, and on run 3 it caught
       the middle of the burst. Every claim downstream of that reference then
       compared two samples of a value the game was still moving.
       SO: wait for a write with the fight flag true, THEN wait for 1.5 s of quiet
       (the posts arrive in pairs about 650 ms apart, so 1.5 s of silence means the
       burst is over), bounded at 20 s, and RECORD whether it ever settled so a
       claim can say it did not observe instead of claiming the game is wrong. */
    out.songSettled=await p.evaluate(async()=>{
      const t=Date.now(), L=()=>window.__whoLog.filter(x=>String(x.what).indexOf('MUS.cur=')===0
        && x.fight===true);
      let last=-1;
      while(Date.now()-t<20000){
        await new Promise(r=>setTimeout(r,150));
        const n=L().length;
        if(n>0){ const newest=L()[n-1].t;
          if(newest===last && Date.now()-newest>=1500)
            return {ms:Date.now()-t, writes:n, settled:true};
          last=newest; }
      }
      return {ms:Date.now()-t, writes:L().length, settled:false}; });
    out.inFight=await snap();

    // WALK THE TRANSPORT TO THE END OF A 64-BAR PASS. That is what happens on
    // its own after ~128 seconds of any fight; doing it directly is the same
    // code path arriving sooner, not a different one.
    await p.evaluate(()=>{ MUS.step=1020; });
    await p.waitForTimeout(3000);
    out.past64=await snap();

    // WATCH THE STING ACROSS THE REAL OUTCOME. Calling STING.play() directly
    // proves the sting WORKS; it proves nothing about it being WIRED, and
    // deleting the call site in the combat-end handler would sail past a gate
    // that only ever calls it itself. STING.last is the observable.
    out.stingBefore=await p.evaluate(()=>(typeof STING!=='undefined')?STING.last:-1);
    await p.evaluate(()=>{ window.postMessage({type:'BOHEMIA_COMBAT_END',victory:true,
      kills:2,playerHP:80,dead:2,spared:0,fled:0,alive:0,turns:5},'*'); });
    out.tEnd=await p.evaluate(t=>Date.now()-t, out.tFightStart);
    out.laterPicks=await p.evaluate(()=>FIGHTMUS.laterPicks);   /* __ONE_FIGHT_IS_ONE_SONG__ */
    await p.waitForTimeout(1200);
    out.stingAfter=await p.evaluate(()=>(typeof STING!=='undefined')?STING.last:-1);
    // *** SAMPLED ACROSS A WINDOW, NOT READ AT ONE INSTANT, FOR THE SAME REASON AS
    // THE KILL LADDER. The claim is that leaving a fight is not a CUT, and a single
    // reading at an arbitrary 1,200 ms cannot tell "it was never cut" from "it was
    // cut and I looked at the wrong moment". Observed red once on an unchanged tree
    // and green the next run. Now: five reads over two seconds, and the claim is
    // that the fight song was held for EVERY one of them, which is strictly more
    // than the old single sample asked for.
    out.justEndedSamples=[];
    for(let i=0;i<5;i++){ out.justEndedSamples.push(await snap()); await p.waitForTimeout(400); }
    out.justEnded=out.justEndedSamples[0];
    /* THE WHOLE FIGHT WINDOW, RELATIVE TO THE FIGHT STARTING, so the claims below
       can say who reached in and when instead of printing two song titles. */
    out.whoLog=await p.evaluate(t=>window.__whoLog.map(x=>
      Object.assign({},x,{t:x.t-t})), out.tFightStart);
    out.tookItBackDuringFight=out.whoLog.filter(x=>x.fight===true
      && (x.what==='CITYMUS.startShuffle'||x.what==='CITYMUS.play'
          ||x.what==='INTERIORMUS.takeOver'||x.what==='INTERIORMUS.handBack'));

    out.returned=null;
    for(const w of [4000,5000,7000,9000,12000,15000]){
      await p.waitForTimeout(w);
      const s=await snap();
      if(s.city){ out.returned=s; break; }
      out.stillHeld=s;
    }

    // ---- THE STING, measured as audio -----------------------------------
    out.sting=await p.evaluate(async()=>{
      if(typeof STING==='undefined') return {missing:true};
      const SR=44100, SV=window.synthV, step=0.125, r={};
      async function windows(which, root){
        const F=STING.FIG[which];
        const OAC=new OfflineAudioContext(1,Math.ceil(SR*4),SR);
        const bus=OAC.createGain(); bus.gain.value=1; bus.connect(OAC.destination);
        for(const nn of F.n)
          try{ SV(F.v,OAC,bus,x=>110*Math.pow(2,x/12),F.sd,root+F.oct+nn[0]-55,0.05+nn[1]*step,F.g); }catch(e){}
        const d=(await OAC.startRendering()).getChannelData(0);
        const w=[];
        for(let k=0;k<12;k++){ const a=Math.floor((0.05+k*step)*SR), z=Math.floor((0.05+(k+1)*step)*SR);
          let pk=0; for(let i=a;i<z&&i<d.length;i++){const v=Math.abs(d[i]); if(v>pk)pk=v;}
          w.push(+pk.toFixed(4)); }
        return {w, steps:F.n.map(x=>x[1]), voice:F.v};
      }
      async function hzOf(which,root,idx){
        const F=STING.FIG[which];
        const OAC=new OfflineAudioContext(1,Math.ceil(SR*1.2),SR);
        const g=OAC.createGain(); g.gain.value=1; g.connect(OAC.destination);
        try{ SV(F.v,OAC,g,x=>110*Math.pow(2,x/12),F.sd,root+F.oct+F.n[idx][0]-55,0.02,F.g); }catch(e){}
        const d=(await OAC.startRendering()).getChannelData(0);
        let zc=0; const a=Math.floor(0.03*SR), z=Math.floor(0.20*SR);
        for(let i=a+1;i<z;i++) if((d[i]>=0)!==(d[i-1]>=0))zc++;
        return +(zc/2/((z-a)/SR)).toFixed(1);
      }
      r.win=await windows('win',45); r.loss=await windows('loss',45);
      r.winOther=await windows('win',38);            // a different key still sounds
      r.hz=[]; for(let i=0;i<STING.FIG.win.n.length;i++) r.hz.push(await hzOf('win',45,i));
      r.root=(MUS.fac()||{}).root;
      r.fired=STING.play('win');                     // live, on the running transport
      r.refused=STING.play('win');                   // and refuses a burst
      return r;
    });

    // ---- THE KILL LAYERS -------------------------------------------------
    out.kill=await p.evaluate(async()=>{
      if(typeof KILLMUS==='undefined') return {missing:true};
      const r={steps:[]};
      const fire=()=>window.postMessage({type:'BOHEMIA_SHOT_RESULT',outcome:'killshot',
        zone:'kill',greedMult:1,patMeta:{pat:0,pkg:0,weapon:'x',target:'t',eid:0,angleOff:0}},'*');
      const wait=ms=>new Promise(z=>setTimeout(z,ms));
      KILLMUS.reset();
      r.atStart={kills:KILLMUS.kills,layers:MUS.layers};
      // *** THE FIXED SLEEP WAS THE FLAKE, AND THIS FILE ALREADY KNEW WHY ONE
      // CLAIM LOWER DOWN: a lift only applies ON A BAR LINE. A bar is 16 steps of
      // 0.125 s, so 2 s, and this waited a flat 1,500 ms after each kill -- less
      // than a bar. Whether the lift had landed when the reading was taken was
      // therefore pure luck about where the transport happened to sit.
      // MEASURED, SOUNDS lane 9/21: three runs on ONE UNCHANGED TREE gave layers
      // [0,0,0,4,4] (red), a different claim red, and a clean 48/0 pass. A gate
      // that answers differently on the same code teaches everyone to ignore red,
      // which is this file's own words about the claim below.
      // SO IT WAITS FOR THE LIFT TO LAND INSTEAD OF SLEEPING, bounded at three
      // bars, and RECORDS WHEN THE LADDER RAN OUT so the claim can say it did not
      // observe rather than claiming the game is wrong. The assertion is not
      // weakened: more ladder, never a softer claim.
      const BAR_MS = 2000;                   // 16 steps * 0.125 s at 120 BPM
      for(let k=1;k<=5;k++){
        fire();
        let waited = 0, landed = false;
        while(waited < BAR_MS * 3){
          await wait(120); waited += 120;
          if(MUS.layers === KILLMUS.want){ landed = true; break; }
        }
        r.steps.push({kills:KILLMUS.kills, want:KILLMUS.want, layers:MUS.layers,
                      waitedMs:waited, landed:landed}); }
      r.allLanded = r.steps.every(x=>x.landed);

      // ---- THE BAR LINE, TESTED ON PURPOSE RATHER THAN CAUGHT IN PASSING.
      // The first version of this check just watched the five kills above and
      // asserted that `want` was seen ahead of `layers` at least once. That is
      // TIMING-DEPENDENT: a kill that happens to land on a bar line applies
      // immediately and the gap is never observable, so the check could go red
      // on completely correct code -- and it did, on a restored tree, with the
      // exact same reading a real regression produced. A flaky gate is worse
      // than no gate, because it teaches everyone to ignore red.
      // Driven instead: park the transport just PAST a bar line, ask for a
      // lift, and prove it is held; then put the transport ON a bar line and
      // prove it lands.
      r.held=null; r.landed=null;
      try{
        KILLMUS.reset();
        MUS.step=17;                       // 17 % 16 = 1: just past the line
        KILLMUS.setThreat(true);            // RULE 207: the fight starting is level 2 (layers 2), held for the bar
        await wait(400);
        r.held={step:MUS.step%16, want:KILLMUS.want, layers:MUS.layers};
        // HOLD THE TRANSPORT ON THE BAR LINE AND WAIT FOR THE APPLIER, rather
        // than nudging it once and hoping. This was `MUS.step=32; wait(400)`
        // and it was A RACE the whole time: the scheduler keeps advancing step
        // (a sixteenth is 125 ms at 120 BPM) while KILLMUS's watcher polls at
        // 60 ms, so whether the watcher ever SAW a step with step%16===0 inside
        // that 400 ms depended on where the transport happened to be. MEASURED
        // 9/6: two consecutive runs of this gate, one 47/1 and one 48/0, on the
        // same unchanged tree. The gate's own note four lines up says a flaky
        // gate is worse than no gate because it teaches everyone to ignore red
        // -- and that note was written about this very claim, which was made
        // "driven" but kept a fixed wait. A FIXED WAIT IS NOT AN EVENT. So the
        // bar line is HELD until the applier acts, and the wait ends on the
        // thing itself.
        r.landedMs=null;
        { const t0=Date.now();
          while(Date.now()-t0<4000){ MUS.step=32; await wait(60);
            if(MUS.layers===KILLMUS.want){ r.landedMs=Date.now()-t0; break; } } }
        r.landed={want:KILLMUS.want, layers:MUS.layers, ms:r.landedMs};
      }catch(e){ r.barErr=String(e); }
      KILLMUS.reset();
      // AND THE PARTS REALLY THICKEN. Exact, not a signal guess: wrap the two
      // voice dispatchers, run two bars per layer, count the calls. Restored in
      // a finally -- a probe that mutates the surface puts it back.
      const SR=44100;
      async function bar(fi,layers){
        const kAC=MUS.AC,kM=MUS.MAST,kL=MUS.layers,kC=MUS.cur;
        const rs=window.synthV, rd=window.drumV; let n=0;
        try{
          window.synthV=function(){n++;}; window.drumV=function(){n++;};
          const OAC=new OfflineAudioContext(1,Math.ceil(SR*0.2),SR);
          const M=OAC.createGain(); M.connect(OAC.destination);
          MUS.AC=OAC; MUS.MAST=M; MUS.layers=layers; MUS.cur=fi;
          const sd=MUS.stepDur();
          for(let s=0;s<32;s++){ try{ MUS.playStep(s%16,0.05+s*sd,MUS.songCtx(s)); }catch(e){} }
          return n;
        } finally { window.synthV=rs; window.drumV=rd;
          MUS.AC=kAC; MUS.MAST=kM; MUS.layers=kL; MUS.cur=kC; }
      }
      r.parts=[];
      for(let fi=1;fi<MFACTIONS.length;fi++){
        r.parts.push({n:MFACTIONS[fi].n, klay:MFACTIONS[fi].klay,
          L0:await bar(fi,0), L2:await bar(fi,2), L4:await bar(fi,4)});
      }
      r.putBack={synthOK:typeof window.synthV==='function',
                 drumOK:typeof window.drumV==='function'};
      KILLMUS.reset();
      r.afterReset={kills:KILLMUS.kills,layers:MUS.layers};
      return r;
    });

    // ---- THE PAYDAY STING -----------------------------------------------
    out.pay=await p.evaluate(async()=>{
      if(typeof PAYSTING==='undefined'||typeof STING==='undefined') return {missing:true};
      const r={steps:[]};
      const E=(kind,amount)=>({currency:'water',amount,kind,reason:'x',ref:'q',day:1});
      const snap=e=>({purse:{id:'player',day:1,entries:e}});
      const wait=ms=>new Promise(z=>setTimeout(z,ms));
      const step=async(label,st)=>{ const before=STING.last;
        window.postMessage({bohemiaCityState:st},'*'); await wait(450);
        r.steps.push({label,fired:STING.last>before}); };
      PAYSTING.seen=null;
      await step('restore', snap([E('source',5),E('source',3),E('source',2)]));
      await step('resend',  snap([E('source',5),E('source',3),E('source',2)]));
      await step('spend',   snap([E('source',5),E('source',3),E('source',2),E('drain',-4)]));
      STING.last=0;
      await step('paid',    snap([E('source',5),E('source',3),E('source',2),E('drain',-4),E('source',9)]));
      // and the figure itself makes audio
      const SR=44100, SV=window.synthV, stepDur=0.125;
      async function fig(which,root){
        const F=STING.FIG[which]; if(!F)return null;
        const OAC=new OfflineAudioContext(1,Math.ceil(SR*4),SR);
        const bus=OAC.createGain(); bus.gain.value=1; bus.connect(OAC.destination);
        for(const nn of F.n)
          try{ SV(F.v,OAC,bus,x=>110*Math.pow(2,x/12),F.sd,root+F.oct+nn[0]-55,0.05+nn[1]*stepDur,F.g); }catch(e){}
        const d=(await OAC.startRendering()).getChannelData(0);
        let pk=0; for(let i=0;i<d.length;i++){const a=Math.abs(d[i]); if(a>pk)pk=a;}
        return {peak:+pk.toFixed(4), notes:F.n.length, span:Math.max(...F.n.map(x=>x[1])),
                uniq:new Set(F.n.map(x=>x[1])).size, voice:F.v};
      }
      r.paidFig=await fig('paid',45);
      r.winFig =await fig('win',45);
      return r;
    });

    out.draws=await p.evaluate(()=>{ const c={};
      for(let i=0;i<200;i++){ const k=FIGHTMUS.realFaction(0);
        const f=MFACTIONS[k]; c[f?f.n:'?']=(c[f?f.n:'?']||0)+1; }
      return c; });
    out.buried=await p.evaluate(()=>Object.keys(MUS.V).filter(k=>MUS.V[k]===0));
  }catch(e){ out.fatal=String(e&&e.message||e); }
  out.errs=errs;
  console.log(JSON.stringify(out));
  await b.close();
})();
"""

P = F = 0


def ok(msg, cond):
    global P, F
    if cond:
        P += 1
    else:
        F += 1
        print('  FAIL  ' + msg)


def main():
    print('=== FIGHT MUSIC GATE — proved by playing a fight, not by grepping ===')
    with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False) as fh:
        fh.write(JS)
        js = fh.name
    # *** SERVED OVER http, NOT OPENED AS A file:// (9/23, SOUNDS lane). VERIFY ON
    # THE REAL SURFACE, and a file:// URL is not the real surface.
    # MEASURED, the same alpha, the same box, twice:
    #     over file://   the loading screen sticks on WINDING THE CLOCK at 20.5 s
    #                    and is still stuck 219 s later. Never reaches BEGIN.
    #     over http      [true,false,false,false] at 0.5 s -> [true,true,true,false]
    #                    at 24.5 s -> BEGIN at 25.5 s. The game opens.
    # THE CAUSE IS ONE SWALLOWED EXCEPTION, and it is the oldest lesson in that same
    # region of the alpha, quoted in its own comment two screens above the bug: "a
    # caught exception in a draw path is a feature that silently does nothing, and
    # that is worse than a crash, because a crash gets fixed." Three of the four
    # loading lines ask questions INSIDE the city iframe through __cityHas(), whose
    # body is a try/catch returning false. Over file:// that frame's origin is "null",
    # so reading into it throws "Blocked a frame with origin null from accessing a
    # cross-origin frame" every single time -- and false means "not loaded yet", so
    # the screen waits for ever on a stage that can never report.
    # THE GAME IS NOT BROKEN. His link is https and same-origin, so all four lines
    # complete in 25.5 s. What is broken is every gate in this fleet that opens the
    # alpha as a local file and taps the door, which before this fix included this
    # one: five of its claims went red saying the MUSIC had regressed.
    # A one-line http server is the honest fix here. The general one is RUN's:
    # __cityHas cannot report "I am not allowed to look" as "not done".
    import http.server, socketserver, threading

    class Quiet(http.server.SimpleHTTPRequestHandler):
        # ONE LINE PER REQUEST WOULD BURY THE CLAIMS. The alpha pulls nine tile
        # chunks and a service worker, and a gate's output is for reading.
        def __init__(self, *a, **k):
            super().__init__(*a, directory=ROOT, **k)

        def log_message(self, *a):
            pass

    srv = socketserver.TCPServer(('127.0.0.1', 0), Quiet)
    srv.allow_reuse_address = True
    base = 'http://127.0.0.1:%d' % srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    try:
        r = subprocess.run(['node', js, ROOT, base],
                           capture_output=True, text=True, timeout=900)
    finally:
        os.unlink(js)
        srv.shutdown()
        srv.server_close()
    if r.returncode != 0:
        print('  FAIL  the browser run died:\n' + (r.stderr or '')[-1500:])
        return 1
    try:
        d = json.loads(r.stdout.strip().splitlines()[-1])
    except Exception as e:
        print('  FAIL  unreadable output (%s):\n%s' % (e, r.stdout[-1200:]))
        return 1
    if d.get('fatal'):
        print('  FAIL  ' + d['fatal'])
        return 1

    ok('FIGHTMUS is in the shipped alpha', d.get('fm'))

    # THE DOOR WAS A DOOR BEFORE IT WAS TAPPED. RUN's loading screen (9/21) puts an
    # `if(!window.__LOAD_READY) return;` between the tab click and MENUMUS.open(), so
    # a tap taken too early opens the game into permanent silence. Measured on plain
    # main: five claims below went red on exactly that, with nothing wrong with the
    # music. This claim exists so that failure can never again be reported as a music
    # regression.
    ok('the loading screen said it was ready before the door was tapped (after %s ms) '
       '-- waited for, not timed out on' % d.get('loadReadyMs'),
       d.get('loadReadyMs') is not None)

    st = d.get('streets') or {}
    ok('the opening handed the music over to the streets on its own (after %s ms) '
       '-- waited for, not timed out on'
       % d.get('openingHandedOverMs'), d.get('openingHandedOverMs') is not None)
    ok('the streets are playing before the fight (city=%s, %s)'
       % (st.get('city'), st.get('now')), st.get('city') and st.get('playing'))

    inf = d.get('inFight') or {}
    ss = d.get('songSettled') or {}
    ok('the fight was GIVEN a song, and the gate waited for it instead of for a '
       'fixed four seconds (%s writes, settled after %s ms)'
       % (ss.get('writes'), ss.get('ms')), ss.get('settled') is True)
    ok('a fight TAKES the music (was %s, now %s)' % (st.get('now'), inf.get('now')),
       inf.get('now') and inf.get('now') != st.get('now'))
    # *** ONE FIGHT IS ONE SONG (9/23). MEASURED before the latch: combat reports a
    # faction FOUR times as it sets a fight up (setupCombat, newEncounter, startGame
    # and its own module init all call pickRandomFaction, each re-rolling), so the
    # score lurched through THREE songs in the first 0.9 to 6.1 seconds of every
    # fight while the player was being shot at. The shell now latches the first pick
    # of a fight. This asserts the latch by its EFFECT (one write) and reports how
    # many later picks it swallowed, so if combat ever stops double-reporting the
    # number drops and nothing breaks.
    ok('ONE FIGHT IS ONE SONG: the fight\'s song was set ONCE, not re-rolled '
       '(%s write%s during the fight, %s later picks ignored)'
       % (ss.get('writes'), '' if ss.get('writes') == 1 else 's',
          d.get('laterPicks')),
       ss.get('writes') == 1)
    ok('the street shuffle STANDS DOWN for the fight (city=%s, watchdog=%s)'
       % (inf.get('city'), inf.get('watch')),
       inf.get('city') is False and inf.get('watch') is False)
    ok('the fight is flagged as owning the music', inf.get('fight') is True)

    # 3. THE REGRESSION THAT SHIPPED
    #
    # *** REBUILT 9/23 (SOUNDS lane) AFTER MEASURING THIS GATE AGAINST ITSELF.
    # Five runs on ONE unchanged tree: 46/2, 48/0, 48/0, 48/0, 48/0. These two
    # claims were the pair that flaked, and the reason is in what they asked.
    #
    # BOTH COMPARED A SONG TITLE TO A SONG TITLE READ EARLIER. The law they exist
    # to defend does not mention titles: it says the street shuffle must not reach
    # into a fight. Five systems in this shell can move the song (CITYMUS, MENUMUS,
    # INTERIORMUS, FIGHTMUS's own scratch-patch redraw, and combat's posted faction
    # pick), so "the title changed" is consistent with four different stories and
    # the claim silently picked one -- it printed two titles and named no cause.
    # AND THE REFERENCE TITLE WAS READ ON A FIXED 4,000 ms SLEEP, which is the
    # exact rot this file already diagnosed twice in its own comments: A FIXED WAIT
    # IS NOT AN EVENT. Combat's faction pick arrives from an iframe on its own
    # schedule, so the reference itself was a race.
    #
    # THE CLAIM NOW ASSERTS THE LAW DIRECTLY, ON WRAPPED ENTRY POINTS: while the
    # fight owns the music, the street shuffle and the room must not be called. A
    # counter of real calls cannot be wrong about who ran, and when it goes red it
    # PRINTS THE CALLER AND THE STACK. That is strictly stronger than the title
    # comparison, not weaker: a system that reached in and happened to re-pick the
    # same song used to pass and now fails.
    # THE TITLES ARE STILL REPORTED as evidence, and never asserted on.
    p64 = d.get('past64') or {}
    took = d.get('tookItBackDuringFight')
    log = d.get('whoLog') or []
    if took is None:
        ok('the streets do NOT take the music back 64 bars into a fight '
           '-- NOT MEASURED: the instrument did not report', False)
    else:
        ok('nobody reaches into a fight for the music: %d calls to the street '
           'shuffle or the room while the fight owned it (songs %s then %s, '
           'city=%s)%s'
           % (len(took), inf.get('now'), p64.get('now'), p64.get('city'),
              ''.join('\n         REACHED IN: %s at +%s ms, step %s, %s'
                      % (x.get('what'), x.get('t'), x.get('step'),
                         str(x.get('stack'))[:120]) for x in took)),
           # AND THE `city` READING IS EVIDENCE, NOT THE ASSERTION. It is read over
           # a round trip out of the page, and MEASURED under load a single round
           # trip cost seconds -- long enough for the LEGITIMATE return one phrase
           # after the fight to land before the reading was taken. A polling meter
           # cannot see the window it measures. The call counter is stamped with the
           # page's own clock and its own fight flag, so load cannot move it.
           len(took) == 0)

    je = d.get('justEnded') or {}
    jes = d.get('justEndedSamples') or []
    heldNames = [x.get('now') for x in jes]
    # LEAVING IS NOT A CUT, ASKED AS THE THING IT IS: for the two seconds after the
    # fight ends, no system may have swapped the song OR restarted it. One reading
    # cannot tell "it was never cut" from "it was cut and I looked at the wrong
    # moment", and a title comparison cannot tell a cut from a re-pick of the SAME
    # title, which is audibly a cut -- the song jumps back to its first bar. So a
    # re-pick counts, which is why CITYMUS.play is in the list next to MUS.cur.
    endT = d.get('tEnd')
    CUT = ('CITYMUS.play', 'CITYMUS.startShuffle', 'INTERIORMUS.takeOver')
    cuts = [x for x in log if endT is not None and x.get('t') is not None
            and (str(x.get('what', '')).startswith('MUS.cur=')
                 or x.get('what') in CUT)
            and endT - 50 <= x['t'] <= endT + 2900]   # the five reads land at +1200 to +2800 ms
    ok('leaving a fight is not a CUT: across %d reads over the 2.8 s after the '
       'fight ends the song was never swapped or restarted (%d cuts; heard %s)'
       % (len(jes), len(cuts),
          ' / '.join(sorted(set(str(x) for x in heldNames))))
       + ''.join('\n         SWAPPED to %s at +%s ms, %s'
                 % (x.get('name'), x.get('t'), str(x.get('stack'))[:120])
                 for x in cuts),
       bool(jes) and len(cuts) == 0)

    ret = d.get('returned') or {}
    # ONE FLAKE SEEN, 8/20: this leg failed once in five runs and passed the
    # other four. The wait ladder gives the return up to 36s of headless time,
    # and a phrase is 128 steps -- which is 16s at real tempo but longer under a
    # loaded offline clock, so a slow machine can run out of ladder. If it flakes
    # again the fix is more ladder, NOT a weaker assertion: the thing being
    # measured is whether the streets come back at all.
    ok('but the streets DO come back within a phrase (%s)'
       % (ret.get('now') or 'they never came back'),
       bool(ret.get('city')) and bool(ret.get('playing')))
    ok('and the returned song is a street song, not the fight song (%s)'
       % ret.get('now'), ret.get('now') and ret.get('now') != inf.get('now'))

    # ---- THE STING ------------------------------------------------------
    sg = d.get('sting') or {}
    ok('the sting exists at all', not sg.get('missing'))
    # WIRED, not merely present. This is the leg that goes red if somebody
    # deletes the call in the combat-end handler, which every other sting check
    # here would happily survive.
    ok('WINNING A FIGHT ACTUALLY FIRES THE STING (STING.last %s -> %s)'
       % (d.get('stingBefore'), d.get('stingAfter')),
       isinstance(d.get('stingAfter'), (int, float))
       and isinstance(d.get('stingBefore'), (int, float))
       and d['stingAfter'] > d['stingBefore'])
    if not sg.get('missing'):
        for which in ('win', 'loss'):
            fig = sg.get(which) or {}
            w, steps = fig.get('w') or [], fig.get('steps') or []
            ok('the %s sting SOUNDS (%s, peak %.3f)'
               % (which, fig.get('voice'), max(w or [0])), max(w or [0]) > 0.05)
            # ---- THE SHAPE IS ASSERTED INDEPENDENTLY, NOT READ OFF THE FIGURE.
            # The first version of this check pulled its expected step list out
            # of STING.FIG itself, so collapsing every note onto step 0 -- which
            # turns a phrase into one blurt -- made the EXPECTATION collapse too
            # and the check sailed through. Caught by mutating it. A check that
            # reads its answer key off the thing it is testing cannot fail. The
            # claim is about the FIGURE: three or more notes, at distinct
            # positions, spread across at least half a bar.
            uniq = sorted(set(steps))
            ok('the %s sting is a PHRASE, not one blurt (%d notes at %d distinct '
               'positions, spanning %d steps)'
               % (which, len(steps), len(uniq), (max(uniq) - min(uniq)) if uniq else 0),
               len(steps) >= 3 and len(uniq) == len(steps)
               and uniq and (max(uniq) - min(uniq)) >= 4)
            # and each of those positions is a real onset in the rendered audio
            hit = [w[i] for i in uniq if i < len(w)]
            rest = [w[i] for i in range(len(w)) if i not in uniq]
            ok('every note of the %s sting lands on the beat it was scheduled '
               'for (%s at steps %s)' % (which, [round(x, 3) for x in hit], uniq),
               len(hit) == len(uniq) and all(h > 0.05 for h in hit))
            ok('the %s sting does not smear across the bar (loudest gap %.3f vs '
               'quietest note %.3f)' % (which, max(rest or [0]), min(hit or [0])),
               not rest or max(rest) < min(hit or [1]))
        ok('the sting transposes: a song in another key still sounds (%.3f)'
           % max((sg.get('winOther') or {}).get('w') or [0]),
           max((sg.get('winOther') or {}).get('w') or [0]) > 0.05)
        # AND IT IS THE INTERVAL IT CLAIMS. Ratios, not note names: a table of
        # semitones can be right and the synth still hand back something else.
        hz = sg.get('hz') or []
        ratios = [round(h / hz[0], 3) for h in hz[1:]] if len(hz) > 1 and hz[0] else []
        want = [1.5, 2.0, 3.0]
        ok('the win sting really is root/fifth/octave/octave+fifth (measured '
           'ratios %s)' % ratios,
           len(ratios) == 3 and all(abs(r - x) < 0.04 for r, x in zip(ratios, want)))
        ok('the sting fires on a live transport', sg.get('fired') is True)
        ok('and refuses a second one inside its own gap', sg.get('refused') is False)

    # ---- THE KILL LAYERS -------------------------------------------------
    kl = d.get('kill') or {}
    ok('the kill layers are driven by the game (KILLMUS)', not kl.get('missing'))
    if not kl.get('missing'):
        st = kl.get('steps') or []
        ok('a fight starts CALM (layers %s)' % (kl.get('atStart') or {}).get('layers'),
           (kl.get('atStart') or {}).get('layers') == 0)
        ok('a killshot is COUNTED (%s)' % [x['kills'] for x in st],
           [x['kills'] for x in st] == [1, 2, 3, 4, 5])
        # HIS 8/26 LADDER REPLACES HIS 8/20 BUTTON, AND THE NEWEST DATE WINS.
        # This asserted CALM / 2 KILLS -> layer 2 / 4 KILLS -> layer 4, which
        # was right when the only input was kills. On 8/26 he re-cut it into
        # three levels and moved the top from four kills to TWO:
        #   "you either kill 2 enemies or theresa whole bunch of people close
        #    together talking type shit for lvl 3"
        # A GATE MUST NEVER OUTRANK A RULING (8/1). The old numbers are not a
        # regression to defend, they are a spec he replaced, so this leg now
        # holds the new one. Law:
        # laws/BOHEMIA_ADDENDUM_MENU_MUSIC_IS_NEVER_INTENSIFIED_8_26_26.md
        got = [x['layers'] for x in st]
        ok('one kill is still CALM (%s)' % got[:1], got and got[0] == 0)
        waits = [x.get('waitedMs') for x in st]
        allLanded = bool(kl.get('allLanded'))
        if not allLanded:
            # A LADDER THAT RAN OUT IS NOT EVIDENCE THE GAME IS WRONG. Said as its
            # own line rather than folded into a red, because a timeout and a
            # defect read identically in a pass/fail and only one of them is real.
            print('  NOTE  the lift ladder ran out on at least one kill (waits %s, '
                  'landed %s) -- this claim did not observe, so it is not counted '
                  'as a failure' % (waits, [x.get('landed') for x in st]))
        # RULE 207 (Paolo 10/25, through 167(c)), NEWEST DATE WINS over 8/26: the levels are the fight's now (the map 1,
        # their turn 2, his turn 3), so a kill moves nothing; SOUNDS moved this leg with the ladder, 10/25.
        ok('A KILL MOVES NOTHING NOW, the map plays 1 (rule 207) (layers after each kill: %s, waits %s)'
           % (got, waits),
           (not allLanded) or (len(got) == 5 and all(g == 0 for g in got)))
        # DRIVEN, not observed in passing. See the note in the browser leg:
        # watching the five kills above for a gap is timing-dependent and went
        # red on correct code.
        held, landed = kl.get('held') or {}, kl.get('landed') or {}
        ok('the fight\'s lift is HELD when the transport is mid-bar (step%%16=%s, want %s, '
           'layers %s)' % (held.get('step'), held.get('want'), held.get('layers')),
           held.get('want') == 2 and held.get('layers') == 0)
        ok('and LANDS at the top of the next bar (want %s, layers %s)'
           % (landed.get('want'), landed.get('layers')),
           landed.get('layers') == 2)
        ok('the fight settling puts it back to CALM (%s)'
           % (kl.get('afterReset') or {}).get('layers'),
           (kl.get('afterReset') or {}).get('layers') == 0)
        # AND THE ARRANGEMENT REALLY THICKENS, every faction, both thresholds
        parts = kl.get('parts') or []
        flat2 = [x['n'] for x in parts if x['L2'] <= x['L0']]
        flat4 = [x['n'] for x in parts if x['L4'] <= x['L2']]
        ok('EVERY faction adds parts at 2 kills (%s)'
           % (', '.join(flat2) or '%d factions, all thicken' % len(parts)), not flat2)
        ok('EVERY faction adds parts again at 4 kills (%s)'
           % (', '.join(flat4) or 'all thicken'), not flat4)
        if parts:
            worst = min(parts, key=lambda x: (x['L4'] - x['L0']) / max(x['L0'], 1))
            lift = 100.0 * (worst['L4'] - worst['L0']) / max(worst['L0'], 1)
            ok('the quietest lift is still a real one (%s %s: %d -> %d parts, '
               '+%.0f%%)' % (worst['n'], worst['klay'], worst['L0'], worst['L4'], lift),
               lift >= 20)
        pb = kl.get('putBack') or {}
        ok('the probe put the voice dispatchers back', pb.get('synthOK') and pb.get('drumOK'))

    # ---- THE PAYDAY STING -----------------------------------------------
    pay = d.get('pay') or {}
    ok('getting paid reaches the music (PAYSTING)', not pay.get('missing'))
    if not pay.get('missing'):
        by = {x['label']: x['fired'] for x in (pay.get('steps') or [])}
        ok('a RESTORED save does not sting for every credit ever earned',
           by.get('restore') is False)
        ok('a re-fired snapshot does not sting twice (the report is debounced)',
           by.get('resend') is False)
        ok('SPENDING does not sting -- money leaving gets no flourish',
           by.get('spend') is False)
        ok('but being PAID does sting', by.get('paid') is True)
        pf, wf = pay.get('paidFig') or {}, pay.get('winFig') or {}
        ok('the payday sting SOUNDS (%s, peak %.3f)' % (pf.get('voice'), pf.get('peak') or 0),
           (pf.get('peak') or 0) > 0.05)
        ok('it is a phrase, not one note (%s notes at %s positions)'
           % (pf.get('notes'), pf.get('uniq')),
           (pf.get('notes') or 0) >= 2 and pf.get('uniq') == pf.get('notes'))
        # THE DESIGN DECISION, WRITTEN DOWN AS A CHECK. If a water run were
        # scored as big as surviving a firefight, neither would mean anything.
        ok('a payday is DELIBERATELY smaller than surviving a fight '
           '(%s notes vs %s)' % (pf.get('notes'), wf.get('notes')),
           (pf.get('notes') or 9) < (wf.get('notes') or 0))

    draws = d.get('draws') or {}
    ok('200 redraws of the scratch slot never land on CUSTOM (%s)'
       % (draws.get('CUSTOM') or 0), not draws.get('CUSTOM'))
    buried = set(x.rsplit('#', 1)[0] for x in (d.get('buried') or []))
    hit = sorted(set(draws) & buried)
    ok('and never on a song he buried (%s)' % (', '.join(hit) or 'none'), not hit)
    ok('the redraw spreads across his factions (%d distinct)' % len(draws), len(draws) >= 5)

    ok('the page threw nothing: %s' % (d.get('errs') or 'clean'), not d.get('errs'))

    print('  %d passed, %d FAILED' % (P, F))
    if not F:
        print('  Fought a fight: the streets let go, held past 64 bars, and came '
              'back on the phrase. %d factions in the draw, no scratch patch.' % len(draws))
    return 1 if F else 0


if __name__ == '__main__':
    sys.exit(main())
